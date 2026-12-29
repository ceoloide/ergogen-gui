import JSZip from 'jszip';
import { Results } from '../types/results';
import {
  computeRoutedName,
  isAutoroutable,
  mergeRoutedPcbs,
  routedFreshness,
  type RoutedEntry,
} from '../utils/autorouting';
import { filterInjectionsByFeatureFlags } from '../utils/generationHelpers';
import {
  sanitizeAutoroutingSettings,
  serializeAutoroutingSettings,
  type AutoroutingSettings,
} from '../utils/jlcpcbRules';
import {
  addResultsToZip,
  generateAndSaveZip,
  getUniqueName,
  writeInjections,
} from '../utils/zip';
import { loadYaml } from '../utils/yaml';
import { DiagnosticError, diagnosticDetail } from '../diagnostics/diagnostic';
import { trackError } from '../utils/analytics';
import {
  AutorouteFailure,
  autorouteFailureCode,
  createAutorouter,
} from './autorouter';
import { WorkerRequest } from './ergogen.worker.types';
import { createErgogenWorker, createJscadWorker } from './workerFactory';

const WORKER_TIMEOUT_MS = 30000;

const parseConfigForWorker = (config: string): string | object => {
  try {
    const parsed = JSON.parse(config);
    if (parsed && typeof parsed === 'object') {
      return parsed as object;
    }
  } catch {
    try {
      const parsed = loadYaml(config);
      if (parsed && typeof parsed === 'object') {
        return parsed as object;
      }
    } catch {
      return config;
    }
  }
  return config;
};

const compileConfigAbortable = (
  config: string,
  injections: string[][] | undefined,
  debug: boolean,
  activeWorkers: Set<Worker>,
  isAborted: () => boolean,
  signal?: AbortSignal
): Promise<Results> => {
  return new Promise((resolve, reject) => {
    if (isAborted()) {
      reject(new Error('Aborted'));
      return;
    }
    const worker = createErgogenWorker();
    if (!worker) {
      reject(
        new DiagnosticError('GENERATION_WORKER_FAILED', {
          cause: 'Failed to create Ergogen worker',
        })
      );
      return;
    }
    activeWorkers.add(worker);

    let settled = false;
    const onAbort = () => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(new Error('Aborted'));
    };

    const cleanup = () => {
      clearTimeout(timeout);
      signal?.removeEventListener('abort', onAbort);
      worker.terminate();
      activeWorkers.delete(worker);
    };

    signal?.addEventListener('abort', onAbort, { once: true });

    const timeout = setTimeout(() => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(
        new DiagnosticError('GENERATION_WORKER_TIMEOUT', {
          cause: 'Compilation timed out',
        })
      );
    }, WORKER_TIMEOUT_MS);

    worker.onmessage = (event) => {
      if (settled) return;
      const response = event.data;
      if (response.type === 'error') {
        settled = true;
        cleanup();
        reject(new DiagnosticError(response.code, { cause: response.error }));
      } else if (response.type === 'success') {
        settled = true;
        cleanup();
        resolve(response.results as Results);
      }
    };

    worker.onerror = (error) => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(
        new DiagnosticError('GENERATION_WORKER_FAILED', {
          cause: error.message || 'Worker crash',
        })
      );
    };

    const request: WorkerRequest = {
      type: 'generate',
      inputConfig: parseConfigForWorker(config),
      injectionInput: injections,
      requestId: `export-compile-${Date.now()}`,
      options: {
        debug,
      },
    };
    worker.postMessage(request);
  });
};

/** Reports that the archive holds the cases of a configuration without STL. */
const reportStlFailure = (
  code: 'STL_WORKER_FAILED' | 'STL_CONVERSION_FAILED',
  detail: string
) => trackError(detail, false, 'bulk_download', code);

const compileJscadToStlAbortable = (
  results: Results,
  activeWorkers: Set<Worker>,
  isAborted: () => boolean,
  signal?: AbortSignal
): Promise<Results> => {
  return new Promise((resolve) => {
    if (
      isAborted() ||
      !results.cases ||
      Object.keys(results.cases).length === 0
    ) {
      resolve(results);
      return;
    }
    const jscadWorker = createJscadWorker();
    if (!jscadWorker) {
      reportStlFailure('STL_WORKER_FAILED', 'Failed to create JSCAD worker');
      resolve(results);
      return;
    }
    activeWorkers.add(jscadWorker);

    let settled = false;
    const onAbort = () => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve(results);
    };

    const cleanup = () => {
      clearTimeout(timeout);
      signal?.removeEventListener('abort', onAbort);
      jscadWorker.terminate();
      activeWorkers.delete(jscadWorker);
    };

    signal?.addEventListener('abort', onAbort, { once: true });

    const timeout = setTimeout(() => {
      if (settled) return;
      settled = true;
      cleanup();
      reportStlFailure('STL_CONVERSION_FAILED', 'Conversion timed out');
      resolve(results);
    }, WORKER_TIMEOUT_MS);

    jscadWorker.onmessage = (event) => {
      if (settled) return;
      const response = event.data;
      if (response.type === 'success') {
        settled = true;
        cleanup();
        resolve(response.results as Results);
      } else if (response.type === 'error') {
        settled = true;
        cleanup();
        reportStlFailure('STL_CONVERSION_FAILED', response.error);
        resolve(results);
      }
    };
    jscadWorker.onerror = (error) => {
      if (settled) return;
      settled = true;
      cleanup();
      reportStlFailure('STL_WORKER_FAILED', error.message || 'Worker crash');
      resolve(results);
    };
    jscadWorker.postMessage({
      type: 'batch_jscad_to_stl',
      results: results,
      configVersion: 0,
    });
  });
};

interface ProgressiveExportSummary {
  succeededCount: number;
  failedCount: number;
}

/** How the routed boards join an export of the generated outputs. */
type AutoroutingExportOptions = {
  /** The routed boards of each configuration, by the configuration's ID. */
  existingRoutedByConfigId?: Record<string, Record<string, RoutedEntry>>;
  /** Routes each board that has no fresh routed board, one at a time. */
  autorouteUnrouted?: boolean;
  settings?: AutoroutingSettings;
  /** Cancels the export: the routing that runs stops at once. */
  signal?: AbortSignal;
};

type Autorouter = ReturnType<typeof createAutorouter>;
type RoutePcb = (pcb: string) => ReturnType<Autorouter['routePcb']>;

/** A board that the router could not route, and why. */
type RoutingFailure = { routedName: string; message: string };

/**
 * Routes the boards of `rawPcbs` that have no fresh routed board in
 * `existing`, one at a time through `routeOne`. A fresh routed board is kept
 * as it is. Returns the routed boards, new and kept, and the failures. A
 * board without connections to route gets neither.
 */
const routeUnroutedPcbs = async (
  rawPcbs: Record<string, string>,
  existing: Record<string, RoutedEntry>,
  settings: AutoroutingSettings,
  routeOne: RoutePcb,
  isAborted: () => boolean
): Promise<{
  entries: Record<string, RoutedEntry>;
  failures: RoutingFailure[];
}> => {
  const settingsKey = serializeAutoroutingSettings(settings);
  const entries = { ...existing };
  const failures: RoutingFailure[] = [];
  for (const [sourceName, sourcePcb] of Object.entries(rawPcbs)) {
    if (isAborted()) break;
    const current = Object.values(entries).find(
      (entry) => entry.sourceName === sourceName
    );
    if (current && routedFreshness(current, rawPcbs, settingsKey) === 'fresh') {
      continue;
    }
    if (!isAutoroutable(sourceName, entries, sourcePcb)) continue;
    // A stale routed board is routed again under its own name.
    const routedName = computeRoutedName(
      sourceName,
      Object.keys(rawPcbs),
      entries,
      {}
    );
    try {
      const result = await routeOne(sourcePcb);
      // A board without connections to route comes back unchanged.
      if (result.pcb === sourcePcb) continue;
      entries[routedName] = {
        sourceName,
        routedName,
        pcb: result.pcb,
        dsn: result.dsn,
        ses: result.ses,
        sourcePcb,
        settingsKey,
        status: result.status,
        unrouted: result.unrouted,
        stoppedBy: result.stoppedBy,
        durationMs: result.durationMs,
      };
    } catch (error) {
      if (isAborted()) break;
      if (error instanceof AutorouteFailure && error.reason === 'no_nets') {
        continue;
      }
      const message = error instanceof Error ? error.message : String(error);
      trackError(message, false, 'bulk_download', autorouteFailureCode(error));
      failures.push({ routedName, message });
    }
  }
  return { entries, failures };
};

export const exportConfigsProgressively = async (
  configs: { id?: string; name: string; config: string }[],
  injections: string[][] | undefined,
  debug: boolean,
  stlPreview: boolean,
  onlyConfigs: boolean,
  onProgress: (current: number, total: number, name: string) => void,
  isAborted: () => boolean,
  autoroutingOptions: AutoroutingExportOptions = {}
): Promise<ProgressiveExportSummary | undefined> => {
  const zip = new JSZip();
  const usedNames = new Set<string>();
  // The caller cancels the export through `isAborted` or through the signal.
  const isExportAborted = () =>
    isAborted() || autoroutingOptions.signal?.aborted === true;

  if (onlyConfigs) {
    for (let i = 0; i < configs.length; i++) {
      if (isExportAborted()) return;
      const configRecord = configs[i];
      onProgress(i, configs.length, configRecord.name);

      const finalName = getUniqueName(usedNames, configRecord.name);
      zip.file(`${finalName}.yaml`, configRecord.config);
    }

    if (injections && injections.length > 0) {
      if (isExportAborted()) return;
      writeInjections(zip, injections);
    }

    if (isExportAborted()) return;
    onProgress(configs.length, configs.length, 'Creating ZIP...');

    await generateAndSaveZip(zip, 'ergogen-config-all');
    return { succeededCount: configs.length, failedCount: 0 };
  }

  const filteredInjections = filterInjectionsByFeatureFlags(injections);
  const tasks = configs.map((configRecord) => ({
    configRecord,
    folderName: getUniqueName(usedNames, configRecord.name),
  }));

  const activeWorkers = new Set<Worker>();
  // Cancels the routing that runs when the export is cancelled or ends.
  const routing = new AbortController();
  const stopRouting = () => routing.abort();
  autoroutingOptions.signal?.addEventListener('abort', stopRouting, {
    once: true,
  });
  const autoroutingSettings = sanitizeAutoroutingSettings(
    autoroutingOptions.settings
  );
  let autorouter: Autorouter | undefined;
  // Each board waits for the board before it, so that one board routes at a
  // time across every configuration.
  let routingTurn: Promise<unknown> = Promise.resolve();
  const routeOne: RoutePcb = (pcb) => {
    const turn = routingTurn.then(() => {
      // A board that waited for its turn starts no router once the export is
      // cancelled.
      if (isExportAborted()) throw new Error('Aborted');
      autorouter ??= createAutorouter();
      return autorouter.routePcb(pcb, {
        settings: autoroutingSettings,
        signal: routing.signal,
      });
    });
    routingTurn = turn.catch(() => undefined);
    return turn;
  };
  const activeConfigs = new Set<string>();
  let completedCount = 0;
  let succeededCount = 0;
  let failedCount = 0;
  const concurrencyLimit = Math.min(4, navigator.hardwareConcurrency || 2);

  const processTask = async ({
    configRecord,
    folderName,
  }: (typeof tasks)[number]) => {
    if (isExportAborted()) return;
    activeConfigs.add(configRecord.name);
    onProgress(
      completedCount,
      configs.length,
      Array.from(activeConfigs).join(', ')
    );

    const configFolder = zip.folder(folderName);
    if (!configFolder) {
      activeConfigs.delete(configRecord.name);
      completedCount++;
      onProgress(
        completedCount,
        configs.length,
        Array.from(activeConfigs).join(', ')
      );
      return;
    }

    try {
      const results = await compileConfigAbortable(
        configRecord.config,
        filteredInjections,
        debug,
        activeWorkers,
        isExportAborted,
        routing.signal
      );
      let finalResults = results;
      if (
        stlPreview &&
        results.cases &&
        Object.keys(results.cases).length > 0
      ) {
        finalResults = await compileJscadToStlAbortable(
          results,
          activeWorkers,
          isExportAborted,
          routing.signal
        );
      }

      if (isExportAborted()) return;

      const existing =
        (configRecord.id !== undefined &&
          autoroutingOptions.existingRoutedByConfigId?.[configRecord.id]) ||
        {};
      const { entries, failures } = autoroutingOptions.autorouteUnrouted
        ? await routeUnroutedPcbs(
            finalResults.pcbs ?? {},
            existing,
            autoroutingSettings,
            routeOne,
            isExportAborted
          )
        : { entries: existing, failures: [] };

      if (isExportAborted()) return;

      configFolder.file('config.yaml', configRecord.config);

      const outputsFolder = configFolder.folder('outputs');
      if (outputsFolder) {
        addResultsToZip(
          outputsFolder,
          configRecord.config,
          mergeRoutedPcbs(finalResults, entries).results ?? finalResults,
          debug,
          stlPreview
        );
        for (const { routedName, message } of failures) {
          outputsFolder
            .folder('pcbs')
            ?.file(`${routedName}.error.txt`, `Autorouting failed: ${message}`);
        }
      }

      if (injections && injections.length > 0) {
        writeInjections(configFolder, injections);
      }
      succeededCount++;
    } catch (e) {
      if (isExportAborted()) return;
      failedCount++;
      const detail = diagnosticDetail(e);
      trackError(
        `Failed to compile config ${configRecord.name}: ${detail}`,
        false,
        'bulk_download',
        e instanceof DiagnosticError ? e.code : undefined
      );
      configFolder.file('config.yaml', configRecord.config);
      configFolder.file('error.txt', `Compilation failed: ${detail}`);
    } finally {
      activeConfigs.delete(configRecord.name);
      completedCount++;
      if (!isExportAborted()) {
        onProgress(
          completedCount,
          configs.length,
          Array.from(activeConfigs).join(', ')
        );
      }
    }
  };

  try {
    const queue = [...tasks];
    const promises: Promise<void>[] = [];

    const next = async (): Promise<void> => {
      if (isExportAborted() || queue.length === 0) return;
      const task = queue.shift()!;
      await processTask(task);
      await next();
    };

    for (let i = 0; i < Math.min(concurrencyLimit, queue.length); i++) {
      promises.push(next());
    }

    await Promise.all(promises);

    if (isExportAborted()) {
      activeWorkers.forEach((w) => w.terminate());
      activeWorkers.clear();
      return;
    }

    onProgress(configs.length, configs.length, 'Creating ZIP...');
    await generateAndSaveZip(zip, 'ergogen-export-all');
    return { succeededCount, failedCount };
  } finally {
    stopRouting();
    autoroutingOptions.signal?.removeEventListener('abort', stopRouting);
    activeWorkers.forEach((w) => w.terminate());
    activeWorkers.clear();
  }
};
