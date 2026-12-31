import React, {
  createContext,
  Dispatch,
  SetStateAction,
  useCallback,
  useContext,
  useEffect,
  useState,
  useMemo,
  useRef,
} from 'react';
import yaml from 'js-yaml';
import debounce from 'lodash.debounce';
import {
  createErgogenWorker,
  createJscadWorker,
} from '../workers/workerFactory';
import { trackEvent, initAnalytics, trackError } from '../utils/analytics';
import { reportRejection } from '../utils/reportRejection';
import { diagnosticCatalog, type DiagnosticCode } from '../diagnostics/catalog';
import {
  analyzeConfiguration,
  KeyboardAnalyticsPayload,
} from '../utils/configAnalyzer';
import { useInjectionConflictResolution } from '../hooks/useInjectionConflictResolution';
import { useConfigLoader } from '../hooks/useConfigLoader';
import { messageOf } from '../notifications/notificationQueue';
import {
  clearGenerationNotifications,
  dismiss,
  notify,
} from '../notifications/notificationStore';
import { useNotifications } from '../notifications/useNotifications';
import { usePanels } from '../panels/usePanels';
import { getSetting, setSetting } from '../settings/settingsStore';
import { useSetting } from '../settings/useSetting';
import type { ConfigsAction } from '../configs/configsReducer';
import {
  dispatchConfigs,
  getConfigs,
  pruneConfigBackups,
  savePreviewSvg,
  upgradeStoredConfigs,
} from '../configs/configsStore';
import { useConfigs } from '../configs/useConfigs';
import { repositoryParameter } from '../utils/repositoryUrl';
import type {
  WorkerRequest as ErgogenWorkerRequest,
  WorkerResponse as ErgogenWorkerResponse,
} from '../workers/ergogen.worker.types';
import {
  beginGeneration,
  buildRequestKey,
  createGenerationSession,
  failActiveGeneration,
  invalidateSession,
  isActiveJscadVersion,
  settleGeneration,
  shouldSkipRequest,
  type ActiveGeneration,
} from '../utils/generationSession';
import type {
  JscadWorkerRequest,
  JscadWorkerResponse,
} from '../workers/jscad.worker.types';
import {
  createVersionedWorkerClient,
  createWorkerClient,
  WorkerRequestError,
} from '../workers/workerClient';
import {
  AutorouteFailure,
  autorouteFailureCode,
  createAutorouter,
} from '../workers/autorouter';
import {
  computeRoutedName,
  failedRoutingNotice,
  isAutoroutable,
  mergeRoutedPcbs,
  noConnectionsNotice,
  partialRoutingNotice,
  type RoutedEntry,
  type RoutingJob,
} from '../utils/autorouting';
import {
  deleteConfigRoutedPcbs,
  loadRoutedPcbs,
  saveRoutedPcbs,
} from '../utils/routedStorage';
import { serializeAutoroutingSettings } from '../utils/jlcpcbRules';

import { ANALYTICS_DEBOUNCE_DELAY } from './constants';
import {
  filterInjectionsByFeatureFlags,
  getSkippedInjectionsWarning,
  checkForDeprecationWarnings,
  preparePreviewConfig,
} from '../utils/generationHelpers';
import type { ConflictResolutionStrategy } from '../utils/injections';
import { valueOrThrow } from '../storage/browserStorage';
import {
  readStoredInjections,
  saveStoredInjections,
} from '../storage/injectionStorage';

import { Results } from '../types/results';

type GenerationEventName = 'generation_completed' | 'generation_failed';

type GenerationEventPayload = Record<
  string,
  string | number | boolean | undefined
>;

/** The settings that analytics reports, never the user's own values. */
interface AppSettings {
  debug: boolean;
  autoGen: boolean;
  autoGen3D: boolean;
  kicanvasPreview: boolean;
  stlPreview: boolean;
  autorouting: boolean;
  sendUsageMetrics: boolean;
}

type Autorouter = ReturnType<typeof createAutorouter>;

declare global {
  interface Window {
    ergogen: {
      process: (
        config: unknown,
        debug: boolean,
        logger: (m: string) => void
      ) => unknown;
      inject: (type: string, name: string, value: unknown) => void;
    };
  }
}

/**
 * Props for the ConfigContextProvider component.
 */
type Props = {
  initialInjectionInput?: string[][];
  hashError?: string | null;
  /** Creates the client that routes boards. Tests pass a fake. */
  autorouterFactory?: () => Autorouter;
  children: React.ReactNode[] | React.ReactNode;
};

/**
 * Defines the shape of the data and functions provided by the ConfigContext.
 */
type ContextProps = {
  // Each of these changes the configurations of src/configs, and then the
  // outputs, the routed boards and the analytics that belong to them.
  setConfigInput: (config: string) => void;
  selectConfig: (id: string | null) => void;
  createNewConfig: (content: string, name?: string) => void;
  duplicateConfig: (id: string) => void;
  deleteConfig: (id: string) => void;
  loadPreview: (config: string) => void;
  savePreviewConfig: () => void;
  injectionInput: string[][] | undefined;
  setInjectionInput: (injections: string[][]) => void;
  processInput: ReturnType<
    typeof debounce<
      (
        textInput: string | undefined,
        injectionInput: string[][] | undefined,
        options?: ProcessOptions
      ) => void
    >
  >;
  generateNow: (
    textInput: string | undefined,
    injectionInput: string[][] | undefined,
    options?: ProcessOptions
  ) => Promise<void>;
  error: string | null;
  setError: (message: string | null) => void;
  clearError: () => void;
  deprecationWarning: string | null;
  clearWarning: () => void;
  skippedWarning: string | null;
  clearSkippedWarning: () => void;
  info: string | null;
  setInfo: (message: string | null) => void;
  clearInfo: () => void;
  /** The generated results, with the routed boards among the PCBs. */
  results: Results | null;
  hasRawResults: boolean;
  resultsVersion: number;
  setResultsVersion: Dispatch<SetStateAction<number>>;
  /** Changes the setting. Turning it off stops every job and hides the routed boards. */
  setAutorouting: (enabled: boolean) => void;
  /** The routed boards, by the name each was routed under. */
  routedPcbs: Record<string, RoutedEntry>;
  /** Maps the name of each routed board to the name that `results` shows it under. */
  routedExposedNames: Record<string, string>;
  /** The boards waiting for the router or being routed, by routed name. */
  routingJobs: Record<string, RoutingJob>;
  /** The latest message about routing each source board. */
  routingNotices: Record<string, string>;
  routingWarning: string | null;
  clearRoutingWarning: () => void;
  isRouting: boolean;
  startAutoroute: (sourceName: string) => void;
  cancelAutoroute: (routedName: string) => void;
  deleteRoutedPcb: (routedName: string) => void;
  isGenerating: boolean;
  setIsGenerating: Dispatch<SetStateAction<boolean>>;
  isJscadConverting: boolean;
  /** An injection from a repository named in the URL that has the name of a saved one. */
  currentConflict: { name: string; type: string } | null;
  handleConflictResolution: (
    action: ConflictResolutionStrategy,
    applyToAllConflicts: boolean
  ) => Promise<void>;
  handleConflictCancel: () => void;
};

/**
 * Options for the `processInput` function.
 */
type ProcessOptions = {
  pointsonly: boolean;
  isManual?: boolean;
  /** Skips the request if it repeats the one behind the current results. */
  skipIfCurrent?: boolean;
};

/**
 * The main React context for managing Ergogen configuration and results.
 */
const ConfigContext = createContext<ContextProps | null>(null);

type ErgogenClient = ReturnType<
  typeof createWorkerClient<ErgogenWorkerRequest, ErgogenWorkerResponse>
>;
type JscadClient = ReturnType<
  typeof createVersionedWorkerClient<JscadWorkerRequest, JscadWorkerResponse>
>;

/**
 * Handles a request that got no answer. A cancelled request changes nothing,
 * and the crash handler of the client reports a crash once for the worker.
 */
const ignoreUnanswered = (error: unknown) => {
  if (!(error instanceof WorkerRequestError)) throw error;
};

// The setters and clear functions of the context, which change the queue of
// src/notifications.
const setError = (message: string | null) => notify('error', message);
const clearError = () => dismiss('error');
const clearWarning = () => dismiss('deprecationWarning');
const clearSkippedWarning = () => dismiss('skippedWarning');
const setInfo = (message: string | null) => notify('info', message);
const clearInfo = () => dismiss('info');
const clearRoutingWarning = () => dismiss('routingWarning');

/** Sets the message about routing `sourceName`, or clears it with `null`. */
const setRoutingNotice = (sourceName: string, message: string | null) =>
  notify('routingWarning', message, { topic: sourceName });

/**
 * Shows an error about a repository in the page address that the app cannot
 * load. A generation cannot fix the address, so the message stays on screen
 * until the user closes it.
 */
const showAddressError = (message: string) =>
  notify('error', message, { sticky: true });

const formatPreviewSvg = (svgContent: unknown): string | undefined => {
  if (!svgContent) return undefined;

  let content: string = '';
  if (typeof svgContent === 'string') {
    content = svgContent;
  } else if (Array.isArray(svgContent)) {
    content = svgContent.join('');
  } else {
    return undefined;
  }

  content = content
    .replace(/width="[^"]+"/, 'width="284px"')
    .replace(/height="[^"]+"/, 'height="134px"');
  content = content.replace(
    /<svg/,
    '<svg style="background-color: rgb(51,51,51);"'
  );
  content = content.replaceAll(/stroke="#000"/g, 'stroke="#AAA"');
  content = content.replaceAll(/stroke:#000/g, 'stroke:#AAA');
  return content;
};

/** Keeps the image of a saved configuration, if the results have one. */
const saveImageOf = (configId: string, results: Results) => {
  const formattedSvg = formatPreviewSvg(
    results.outlines?.preview?.svg || results.demo?.svg
  );
  if (formattedSvg) savePreviewSvg(configId, formattedSvg);
};

/** Reports a change of the list of configurations, with their new count. */
const trackConfigEvent = (
  name:
    | 'config_selected'
    | 'config_created'
    | 'config_duplicated'
    | 'config_deleted'
) => trackEvent(name, { stored_configs_count: getConfigs().configs.length });

/**
 * The provider component for the ConfigContext.
 * It manages all state related to configuration, injections, settings, and results.
 * It also handles fetching initial config from URL parameters and persisting settings to local storage.
 *
 * @param {Props} props - The props for the component.
 * @returns {JSX.Element} The context provider wrapping the children.
 */
const ConfigContextProvider = ({
  initialInjectionInput,
  hashError,
  autorouterFactory = createAutorouter,
  children,
}: Props) => {
  const configInput = useConfigs((state) => state.configInput);
  const activeConfigId = useConfigs((state) => state.activeConfigId);
  const isPreview = useConfigs((state) => state.isPreview);

  const lastTrackedConfigIdRef = useRef<string | undefined>(undefined);
  const pendingAnalyticsRef = useRef<{
    timeoutId: NodeJS.Timeout;
    payload: KeyboardAnalyticsPayload;
    configId: string;
  } | null>(null);

  /**
   * The latest generation outcome waiting out the debounce. A newer outcome
   * replaces it, so a transient syntax error is dropped once compilation
   * succeeds again. Keyboard lineage below uses its own, separate debounce.
   */
  const pendingGenerationEventRef = useRef<{
    name: GenerationEventName;
    payload: GenerationEventPayload;
    timeoutId: NodeJS.Timeout;
  } | null>(null);

  const cancelPendingGenerationEvent = useCallback(() => {
    if (pendingGenerationEventRef.current) {
      clearTimeout(pendingGenerationEventRef.current.timeoutId);
      pendingGenerationEventRef.current = null;
    }
  }, []);

  /**
   * Sends a pending generation outcome right away. A compilation that already
   * happened is always reported, even when the user moves on within the
   * debounce window.
   */
  const flushPendingGenerationEvent = useCallback(() => {
    const pendingGeneration = pendingGenerationEventRef.current;
    if (pendingGeneration) {
      cancelPendingGenerationEvent();
      trackEvent(pendingGeneration.name, pendingGeneration.payload);
    }
  }, [cancelPendingGenerationEvent]);

  const flushPendingAnalytics = useCallback(() => {
    flushPendingGenerationEvent();
    if (pendingAnalyticsRef.current) {
      const { timeoutId, payload, configId } = pendingAnalyticsRef.current;
      clearTimeout(timeoutId);
      trackEvent('keyboard_generated', payload);
      lastTrackedConfigIdRef.current = configId;
      pendingAnalyticsRef.current = null;
    }
  }, [flushPendingGenerationEvent]);

  /**
   * Starts a new lineage when the user switches, creates, duplicates or
   * deletes a config, or opens a preview. A pending keyboard_generated event
   * belongs to the old lineage and is dropped. A pending generation outcome
   * describes a compilation that already ran, so it is sent instead.
   */
  const resetLineage = useCallback(() => {
    lastTrackedConfigIdRef.current = undefined;
    flushPendingGenerationEvent();
    if (pendingAnalyticsRef.current) {
      clearTimeout(pendingAnalyticsRef.current.timeoutId);
      pendingAnalyticsRef.current = null;
    }
  }, [flushPendingGenerationEvent]);

  const [injectionInput, setInjectionInputState] = useState(() => {
    const stored = readStoredInjections();
    return (stored.ok && stored.value) || initialInjectionInput;
  });
  // Changes nothing when the browser refuses to store the injections.
  const setInjectionInput = useCallback((injections: string[][]) => {
    if (saveStoredInjections(injections).ok) setInjectionInputState(injections);
  }, []);
  const notifications = useNotifications();
  const error = messageOf(notifications, 'error');
  const deprecationWarning = messageOf(notifications, 'deprecationWarning');
  const skippedWarning = messageOf(notifications, 'skippedWarning');
  const info = messageOf(notifications, 'info');
  const routingWarning = messageOf(notifications, 'routingWarning');
  const routingNotices = useMemo(
    () =>
      Object.fromEntries(
        notifications
          .filter(({ source }) => source === 'routingWarning')
          .map(({ topic, message }) => [topic, message])
      ),
    [notifications]
  );
  // The results of the last generation, without routed boards.
  const [rawResults, setRawResults] = useState<Results | null>(null);
  const rawResultsRef = useRef<Results | null>(rawResults);
  rawResultsRef.current = rawResults;
  const [resultsVersion, setResultsVersion] = useState<number>(0);
  const generationSessionRef = useRef(createGenerationSession());
  const processInputRef = useRef<{ cancel: () => void } | null>(null);

  // Boards routed on demand, kept beside the generated results until the
  // results are cleared. Handlers read the refs between renders, so each
  // change sets the ref and then the state.
  const [routedPcbs, setRoutedPcbs] = useState<Record<string, RoutedEntry>>({});
  const routedPcbsRef = useRef(routedPcbs);
  const [routingJobs, setRoutingJobs] = useState<Record<string, RoutingJob>>(
    {}
  );
  const routingJobsRef = useRef(routingJobs);
  const autorouterRef = useRef<Autorouter | null>(null);
  // The routed names of the queued jobs, first in, first out.
  const routingQueueRef = useRef<string[]>([]);
  const routingControllersRef = useRef(new Map<string, AbortController>());
  const isRoutingQueueRunningRef = useRef(false);
  // Grows on each reset. A job that ends after a reset changes nothing.
  const routingEpochRef = useRef(0);
  const hydrationRef = useRef<Promise<void> | null>(null);

  /**
   * Stops every job and forgets the routed boards and their messages. Its
   * identity never changes, so the worker effect that calls it on unmount
   * never runs again because of it.
   */
  const resetRouting = useCallback(() => {
    routingEpochRef.current += 1;
    hydrationRef.current = null;
    routingQueueRef.current = [];
    isRoutingQueueRunningRef.current = false;
    for (const controller of routingControllersRef.current.values()) {
      controller.abort();
    }
    routingControllersRef.current.clear();
    routedPcbsRef.current = {};
    setRoutedPcbs({});
    routingJobsRef.current = {};
    setRoutingJobs({});
    clearRoutingWarning();
  }, []);

  const clearResults = useCallback(() => {
    processInputRef.current?.cancel();
    invalidateSession(generationSessionRef.current);
    setRawResults(null);
    setIsGenerating(false);
    setIsJscadConverting(false);
    resetRouting();
  }, [resetRouting]);

  const [debug] = useSetting('debug');
  const [autoGen] = useSetting('autoGen');
  const [autoGen3D] = useSetting('autoGen3D');
  const [kicanvasPreview] = useSetting('kicanvasPreview');
  const [stlPreview] = useSetting('stlPreview');
  const [autorouting] = useSetting('autorouting');
  const [sendUsageMetrics] = useSetting('sendUsageMetrics');

  // Reopen the store even if the user reselects the same configuration.
  const routingEpoch = routingEpochRef.current;
  useEffect(() => {
    if (!autorouting || isPreview || !activeConfigId) return;
    const beforeLoad = routedPcbsRef.current;
    // A newly saved preview already has its routes and a write in progress.
    if (Object.keys(beforeLoad).length) return;
    const loading = loadRoutedPcbs(activeConfigId).then((entries) => {
      if (
        routingEpoch !== routingEpochRef.current ||
        activeConfigId !== getConfigs().activeConfigId ||
        beforeLoad !== routedPcbsRef.current ||
        !Object.keys(entries).length
      )
        return;
      routedPcbsRef.current = entries;
      setRoutedPcbs(entries);
    });
    hydrationRef.current = loading;
    return () => {
      hydrationRef.current = null;
    };
  }, [activeConfigId, autorouting, isPreview, routingEpoch]);

  const updateRoutedPcbs = useCallback(
    (entries: Record<string, RoutedEntry>) => {
      routedPcbsRef.current = entries;
      setRoutedPcbs(entries);
      const { activeConfigId: id, isPreview: inPreview } = getConfigs();
      if (!id || inPreview) return;
      if (Object.keys(entries).length) void saveRoutedPcbs(id, entries);
      else void deleteConfigRoutedPcbs(id);
    },
    []
  );

  const setAutorouting = useCallback(
    (enabled: boolean) => {
      setSetting('autorouting', enabled);
      if (!enabled) resetRouting();
    },
    [resetRouting]
  );

  const updateRoutingJob = useCallback(
    (routedName: string, change: Partial<RoutingJob>) => {
      const job = routingJobsRef.current[routedName];
      if (!job) return;
      routingJobsRef.current = {
        ...routingJobsRef.current,
        [routedName]: { ...job, ...change },
      };
      setRoutingJobs(routingJobsRef.current);
    },
    []
  );

  const removeRoutingJob = useCallback((routedName: string) => {
    if (!Object.hasOwn(routingJobsRef.current, routedName)) return;
    const { [routedName]: _ended, ...rest } = routingJobsRef.current;
    routingJobsRef.current = rest;
    setRoutingJobs(rest);
  }, []);

  /**
   * Routes one job and keeps its routed board, or reports why it has none. A
   * cancelled job, or a job that ends after a reset, changes nothing more.
   */
  const routeJob = useCallback(
    async (job: RoutingJob, epoch: number) => {
      const { sourceName, routedName } = job;
      const controller = new AbortController();
      routingControllersRef.current.set(routedName, controller);
      updateRoutingJob(routedName, { state: 'routing' });
      const isCurrent = () =>
        epoch === routingEpochRef.current && !controller.signal.aborted;
      try {
        autorouterRef.current ??= autorouterFactory();
        const result = await autorouterRef.current.routePcb(job.sourcePcb, {
          settings: job.settings,
          signal: controller.signal,
          onProgress: ({ phase, pass, conflicts, netsRouted, netsTotal }) => {
            const progress = { phase, pass, conflicts, netsRouted, netsTotal };
            const current = routingJobsRef.current[routedName];
            // Skip a report that only counts more expanded nodes, which no
            // label shows, so that the Outputs panel does not render again.
            const changed = (
              Object.keys(progress) as Array<keyof typeof progress>
            ).some((key) => current?.[key] !== progress[key]);
            if (isCurrent() && changed) {
              updateRoutingJob(routedName, progress);
            }
          },
        });
        // Keep other saved boards if a short job finishes during hydration.
        if (hydrationRef.current) await hydrationRef.current;
        if (!isCurrent()) return;
        removeRoutingJob(routedName);
        // A board without connections to route comes back unchanged.
        if (result.pcb === job.sourcePcb) {
          setRoutingNotice(sourceName, noConnectionsNotice(sourceName));
          return;
        }
        const entry: RoutedEntry = {
          sourceName,
          routedName,
          pcb: result.pcb,
          dsn: result.dsn,
          ses: result.ses,
          sourcePcb: job.sourcePcb,
          settingsKey: job.settingsKey,
          status: result.status,
          unrouted: result.unrouted,
          stoppedBy: result.stoppedBy,
          durationMs: result.durationMs,
        };
        // Keep at most one routed entry per source board even if this job
        // started before hydration populated an older name for the same source.
        const nextRouted: Record<string, RoutedEntry> = {};
        for (const [key, existing] of Object.entries(routedPcbsRef.current)) {
          if (existing.sourceName !== sourceName) {
            nextRouted[key] = existing;
          }
        }
        nextRouted[routedName] = entry;
        updateRoutedPcbs(nextRouted);
        trackEvent('autorouting_completed', {
          duration_ms: Math.round(result.durationMs),
          status: result.status,
          nets_total: result.netsTotal,
          unrouted: result.unrouted,
          stopped_by: result.stoppedBy,
        });
        setRoutingNotice(
          sourceName,
          result.status === 'partial'
            ? partialRoutingNotice(entry, job.settings.timeLimitSeconds)
            : null
        );
      } catch (error) {
        if (!isCurrent()) return;
        removeRoutingJob(routedName);
        const reason =
          error instanceof AutorouteFailure ? error.reason : 'unknown';
        trackEvent('autorouting_failed', { reason });
        if (reason === 'no_nets') {
          setRoutingNotice(sourceName, noConnectionsNotice(sourceName));
          return;
        }
        const message = error instanceof Error ? error.message : String(error);
        trackError(message, false, 'autorouter', autorouteFailureCode(error));
        const isOffline =
          typeof navigator !== 'undefined' && navigator.onLine === false;
        const crashHint = isOffline ? 'offline' : 'reload';
        setRoutingNotice(
          sourceName,
          failedRoutingNotice(
            sourceName,
            message,
            reason === 'worker_crash' ? crashHint : undefined
          )
        );
      } finally {
        if (routingControllersRef.current.get(routedName) === controller) {
          routingControllersRef.current.delete(routedName);
        }
      }
    },
    [autorouterFactory, updateRoutingJob, removeRoutingJob, updateRoutedPcbs]
  );

  /** Routes the queued jobs one at a time, until the queue is empty or reset. */
  const runRoutingQueue = useCallback(async () => {
    if (isRoutingQueueRunningRef.current) return;
    isRoutingQueueRunningRef.current = true;
    const epoch = routingEpochRef.current;
    while (epoch === routingEpochRef.current) {
      const routedName = routingQueueRef.current.shift();
      if (routedName === undefined) break;
      const job = routingJobsRef.current[routedName];
      if (job) await routeJob(job, epoch);
    }
    if (epoch === routingEpochRef.current) {
      isRoutingQueueRunningRef.current = false;
    }
  }, [routeJob]);

  /**
   * Queues the generated board `sourceName` for routing, with the board and
   * the settings of this moment. Does nothing while autorouting is off, for a
   * board that cannot route, or for a board that is already queued.
   */
  const startAutoroute = useCallback(
    (sourceName: string) => {
      if (!getSetting('autorouting')) return;
      const rawPcbs = rawResultsRef.current?.pcbs;
      const sourcePcb = rawPcbs?.[sourceName];
      if (typeof sourcePcb !== 'string') return;
      if (!isAutoroutable(sourceName, routedPcbsRef.current, sourcePcb)) {
        return;
      }
      const jobs = routingJobsRef.current;
      if (Object.values(jobs).some((job) => job.sourceName === sourceName)) {
        return;
      }
      const jobSettings = getSetting('autoroutingSettings');
      const routedName = computeRoutedName(
        sourceName,
        Object.keys(rawPcbs ?? {}),
        routedPcbsRef.current,
        jobs
      );
      setRoutingNotice(sourceName, null);
      routingJobsRef.current = {
        ...jobs,
        [routedName]: {
          sourceName,
          routedName,
          sourcePcb,
          settings: jobSettings,
          settingsKey: serializeAutoroutingSettings(jobSettings),
          state: 'queued',
        },
      };
      setRoutingJobs(routingJobsRef.current);
      routingQueueRef.current.push(routedName);
      void runRoutingQueue();
    },
    [runRoutingQueue]
  );

  /**
   * Cancels the job of `routedName`: a queued job leaves the queue, and a
   * running job's worker stops at once. A routed board that the job would
   * have replaced stays.
   */
  const cancelAutoroute = useCallback(
    (routedName: string) => {
      if (!getSetting('autorouting')) return;
      routingQueueRef.current = routingQueueRef.current.filter(
        (name) => name !== routedName
      );
      routingControllersRef.current.get(routedName)?.abort();
      removeRoutingJob(routedName);
    },
    [removeRoutingJob]
  );

  /** Deletes the routed board `routedName`, which frees its name. */
  const deleteRoutedPcb = useCallback(
    (routedName: string) => {
      if (!getSetting('autorouting')) return;
      if (!Object.hasOwn(routedPcbsRef.current, routedName)) return;
      const { [routedName]: deleted, ...rest } = routedPcbsRef.current;
      updateRoutedPcbs(rest);
      if (deleted) setRoutingNotice(deleted.sourceName, null);
    },
    [updateRoutedPcbs]
  );

  const { results, routedExposedNames } = useMemo(
    () => mergeRoutedPcbs(rawResults, routedPcbs),
    [rawResults, routedPcbs]
  );
  const isRouting = Object.keys(routingJobs).length > 0;

  /**
   * Reports a generation outcome. Explicit (manual) generations and runs with
   * auto-generate off are sent immediately. Auto-generation outcomes wait for
   * edits to settle, and each new outcome replaces the pending one.
   */
  const queueGenerationEvent = useCallback(
    (
      name: GenerationEventName,
      payload: GenerationEventPayload,
      immediate: boolean
    ) => {
      cancelPendingGenerationEvent();
      if (immediate || !getSetting('autoGen')) {
        trackEvent(name, payload);
        return;
      }
      const timeoutId = setTimeout(() => {
        pendingGenerationEventRef.current = null;
        trackEvent(name, payload);
      }, ANALYTICS_DEBOUNCE_DELAY);
      pendingGenerationEventRef.current = { name, payload, timeoutId };
    },
    [cancelPendingGenerationEvent]
  );

  // src/index.tsx starts analytics before React renders. This applies a change
  // of the consent.
  useEffect(() => {
    initAnalytics();
  }, [sendUsageMetrics]);

  const showSettings = usePanels((panels) => panels.showSettings);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [workerReady, setWorkerReady] = useState<boolean>(false);

  // The clients of the workers that run
  const ergogenClientRef = useRef<ErgogenClient | null>(null);
  const jscadClientRef = useRef<JscadClient | null>(null);
  const jscadWorkerFailedRef = useRef<boolean>(false);

  const [isJscadConverting, setIsJscadConverting] = useState<boolean>(false);
  const isInitialMountRef = useRef<boolean>(true);
  const generationStartTimeRef = useRef<number | null>(null);

  // Effect to prune deleted configs on load
  useEffect(() => {
    pruneConfigBackups();
  }, []);

  /**
   * Effect to set error from hash fragment decoding if present.
   * This handles errors from initial page load with invalid shared configurations.
   */
  useEffect(() => {
    if (hashError) {
      setError(hashError);
    }
  }, [hashError]);

  /**
   * Handles the answer of the JSCAD worker for the outputs of a generation.
   */
  const handleJscadAnswer = useCallback(
    (configVersion: number, response: JscadWorkerResponse) => {
      if (!isActiveJscadVersion(generationSessionRef.current, configVersion)) {
        return;
      }

      if (response.type === 'error') {
        trackError(
          response.error || 'Unknown worker error',
          false,
          'jscad_worker',
          'STL_CONVERSION_FAILED'
        );
        setIsJscadConverting(false);
        setIsGenerating(false);
      } else if (response.results) {
        setRawResults(response.results);
        setResultsVersion((v) => v + 1);
        setIsJscadConverting(false);
        setIsGenerating(false);
      }
    },
    []
  );

  const startJscadWorker = useCallback((): JscadClient | null => {
    const worker = createJscadWorker();
    if (!worker) {
      trackError(
        'The browser cannot start a worker',
        false,
        'jscad_worker',
        'STL_WORKER_FAILED'
      );
      return null;
    }
    const client: JscadClient = createVersionedWorkerClient(
      worker,
      (message) => {
        client.dispose();
        jscadClientRef.current = null;
        jscadWorkerFailedRef.current = true;
        setIsJscadConverting(false);
        setIsGenerating(false);
        trackError(
          message || 'Worker crash',
          false,
          'jscad_worker',
          'STL_WORKER_FAILED'
        );
      }
    );
    jscadWorkerFailedRef.current = false;
    jscadClientRef.current = client;
    return client;
  }, []);

  /**
   * Handles the answer of the Ergogen worker for a generation: shows its
   * outputs and converts their cases to STL, or reports why it failed.
   */
  const handleErgogenAnswer = useCallback(
    (generation: ActiveGeneration, response: ErgogenWorkerResponse) => {
      const session = generationSessionRef.current;
      if (!settleGeneration(session, generation, response.type === 'success')) {
        return;
      }

      if (response.type === 'error') {
        const errorMsg = response.error || 'Unknown worker error';
        const errorCode = response.code;
        trackError(errorMsg, false, 'ergogen_worker', errorCode);
        setError(errorMsg);
        setIsGenerating(false);
        setIsJscadConverting(false);
        queueGenerationEvent(
          'generation_failed',
          {
            error_code: errorCode,
            error_kind: diagnosticCatalog[errorCode].kind,
            stored_configs_count: getConfigs().configs.length,
            trigger: generation.isManual ? 'manual' : 'auto',
          },
          generation.isManual
        );
        return;
      }

      if (response.warnings && response.warnings.length > 0) {
        // Shown below the warning about the configuration, if it has one.
        notify('deprecationWarning', response.warnings.join('\n'), {
          topic: 'engine',
        });
      }

      if (!response.results) {
        setIsJscadConverting(false);
        setIsGenerating(false);
        return;
      }

      const newResults = response.results as Results;

      const duration = generationStartTimeRef.current
        ? performance.now() - generationStartTimeRef.current
        : 0;
      queueGenerationEvent(
        'generation_completed',
        {
          duration_ms: Math.round(duration),
          points_count: newResults.points
            ? Object.keys(newResults.points).length
            : 0,
          pcbs_count: newResults.pcbs ? Object.keys(newResults.pcbs).length : 0,
          cases_count: newResults.cases
            ? Object.keys(newResults.cases).length
            : 0,
          has_outlines: !!newResults.outlines,
          stored_configs_count: getConfigs().configs.length,
          trigger: generation.isManual ? 'manual' : 'auto',
        },
        generation.isManual
      );

      try {
        const canonicalText = yaml.dump(newResults.canonical || {});
        const pointsText = yaml.dump(newResults.points || {});
        const payload: KeyboardAnalyticsPayload = analyzeConfiguration(
          canonicalText,
          pointsText,
          Math.round(duration),
          lastTrackedConfigIdRef.current
        );

        if (payload.config_id !== lastTrackedConfigIdRef.current) {
          if (pendingAnalyticsRef.current) {
            clearTimeout(pendingAnalyticsRef.current.timeoutId);
          }

          const timeoutId = setTimeout(() => {
            trackEvent('keyboard_generated', payload);
            lastTrackedConfigIdRef.current = payload.config_id;
            pendingAnalyticsRef.current = null;
          }, ANALYTICS_DEBOUNCE_DELAY);

          pendingAnalyticsRef.current = {
            timeoutId,
            payload,
            configId: payload.config_id,
          };
        }
      } catch (err) {
        console.error(
          'Failed to generate keyboard configuration analytics:',
          err
        );
      }

      if (generation.targetConfigId) {
        saveImageOf(generation.targetConfigId, newResults);
      }

      let willConvertStl = false;

      if (
        getSetting('stlPreview') &&
        newResults.cases &&
        Object.keys(newResults.cases).length > 0
      ) {
        for (const name of Object.keys(newResults.cases)) {
          const caseObj = newResults.cases[name];
          if (caseObj?.jscad) {
            caseObj.stl = undefined;
          }
        }

        const jscadClient =
          jscadClientRef.current ??
          (jscadWorkerFailedRef.current ? startJscadWorker() : null);
        if (jscadClient) {
          willConvertStl = true;
          setIsJscadConverting(true);
          const { version } = generation;
          const conversion = jscadClient.request(
            { type: 'batch_jscad_to_stl', results: newResults },
            { configVersion: version }
          );
          session.cancelRequest = conversion.cancel;
          void conversion.response.then(
            (answer) => handleJscadAnswer(version, answer),
            ignoreUnanswered
          );
        }
      }

      setRawResults(newResults);
      setResultsVersion((v) => v + 1);

      if (!willConvertStl) {
        setIsJscadConverting(false);
        setIsGenerating(false);
      }
    },
    [queueGenerationEvent, startJscadWorker, handleJscadAnswer]
  );

  const startErgogenWorker = useCallback((): ErgogenClient | null => {
    if (ergogenClientRef.current) {
      ergogenClientRef.current.dispose();
      ergogenClientRef.current = null;
      setWorkerReady(false);
    }

    const worker = createErgogenWorker();
    if (!worker) {
      setWorkerReady(false);
      trackError(
        'The browser cannot start a worker',
        false,
        'ergogen_worker',
        'GENERATION_WORKER_FAILED'
      );
      return null;
    }
    // The worker's own onerror handles errors once its script has started,
    // so this fires only when the script failed to load or start. Such a
    // worker never answers, so drop it and let runGeneration start another.
    const client: ErgogenClient = createWorkerClient(
      worker,
      'ergogen-generate-',
      (message) => {
        client.dispose();
        ergogenClientRef.current = null;
        setWorkerReady(false);
        failActiveGeneration(generationSessionRef.current);
        setError(message || 'Ergogen worker error');
        setIsGenerating(false);
        setIsJscadConverting(false);
        trackError(
          message || 'Worker crash',
          false,
          'ergogen_worker',
          'GENERATION_WORKER_FAILED'
        );
      }
    );
    ergogenClientRef.current = client;
    setWorkerReady(true);
    return client;
  }, []);

  /**
   * Effect to initialize and terminate workers.
   */
  useEffect(() => {
    if (!ergogenClientRef.current) {
      startErgogenWorker();
    }

    if (!jscadClientRef.current) {
      startJscadWorker();
    }

    return () => {
      if (ergogenClientRef.current) {
        ergogenClientRef.current.dispose();
        ergogenClientRef.current = null;
        setWorkerReady(false);
      }
      jscadClientRef.current?.dispose();
      jscadClientRef.current = null;
      resetRouting();
    };
  }, [startErgogenWorker, startJscadWorker, resetRouting]);

  // Flush pending analytics on unmount and visibility change to hidden
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        flushPendingAnalytics();
      }
    };

    window.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', flushPendingAnalytics);

    return () => {
      window.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', flushPendingAnalytics);
      flushPendingAnalytics();
    };
  }, [flushPendingAnalytics]);

  const prevSettingsRef = useRef<AppSettings>({
    debug,
    autoGen,
    autoGen3D,
    kicanvasPreview,
    stlPreview,
    autorouting,
    sendUsageMetrics,
  });

  /**
   * Effect to track settings loaded and changes.
   */
  useEffect(() => {
    const currentSettings: AppSettings = {
      debug,
      autoGen,
      autoGen3D,
      kicanvasPreview,
      stlPreview,
      autorouting,
      sendUsageMetrics,
    };

    // sendUsageMetrics is always true on any event that reaches GA, so it
    // is not sent as a parameter (setting_name still records the toggle).
    const { sendUsageMetrics: _alwaysTrue, ...reportedSettings } =
      currentSettings;

    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
      prevSettingsRef.current = currentSettings;
      trackEvent('settings_loaded', { ...reportedSettings });
    } else {
      const prev = prevSettingsRef.current;
      const changedEntry = (
        Object.keys(currentSettings) as Array<keyof AppSettings>
      ).find((key) => currentSettings[key] !== prev[key]);
      prevSettingsRef.current = currentSettings;

      trackEvent('setting_changed', {
        ...(changedEntry
          ? {
              setting_name: changedEntry,
              setting_value: currentSettings[changedEntry],
            }
          : {}),
        ...reportedSettings,
      });
    }
  }, [
    debug,
    autoGen,
    autoGen3D,
    kicanvasPreview,
    stlPreview,
    autorouting,
    sendUsageMetrics,
  ]);

  /**
   * Parses a string as either JSON or YAML.
   */
  const parseConfig = useCallback(
    (inputString: string): [string, Record<string, unknown> | null] => {
      let type = 'UNKNOWN';
      let parsedConfig = null;

      try {
        parsedConfig = JSON.parse(inputString);
        type = 'json';
      } catch (_e: unknown) {
        // Input is not valid JSON
      }

      try {
        parsedConfig = yaml.load(inputString);
        type = 'yaml';
      } catch (_e: unknown) {
        // Input is not valid YAML
      }

      return [type, parsedConfig];
    },
    []
  );

  /**
   * The core function that runs the Ergogen generation process.
   */
  const runGeneration = useCallback(
    async (
      textInput: string | undefined,
      injectionInput: string[][] | undefined,
      options: ProcessOptions = { pointsonly: true }
    ) => {
      const { configInput, realtimeConfigInput } = getConfigs();
      const targetInput =
        textInput === undefined || textInput === configInput
          ? realtimeConfigInput
          : textInput;

      if (!targetInput) {
        return;
      }
      const inputInjection = filterInjectionsByFeatureFlags(injectionInput);
      const requestKey = buildRequestKey(
        targetInput,
        inputInjection,
        Boolean(options.pointsonly),
        debug
      );
      const fullRequestKey = options.pointsonly
        ? buildRequestKey(targetInput, inputInjection, false, debug)
        : undefined;
      if (
        shouldSkipRequest(
          generationSessionRef.current,
          requestKey,
          options.skipIfCurrent,
          fullRequestKey
        )
      ) {
        return;
      }
      const [, parsedConfig] = parseConfig(targetInput);

      clearGenerationNotifications();
      setIsJscadConverting(false);
      setIsGenerating(true);
      generationStartTimeRef.current = performance.now();

      notify('deprecationWarning', checkForDeprecationWarnings(parsedConfig));
      notify('skippedWarning', getSkippedInjectionsWarning(injectionInput));

      const inputConfig =
        preparePreviewConfig(parsedConfig, options.pointsonly) || targetInput;

      const session = generationSessionRef.current;
      const client = ergogenClientRef.current ?? startErgogenWorker();
      if (!client) {
        // startErgogenWorker reported the diagnostic.
        failActiveGeneration(session);
        setIsGenerating(false);
        setIsJscadConverting(false);
        setError('Worker not available for processing request.');
        return;
      }

      const { isPreview, activeConfigId } = getConfigs();
      const generation = beginGeneration(session, {
        requestKey,
        // The outputs of a shared preview belong to no saved configuration.
        targetConfigId: isPreview ? null : activeConfigId,
        isManual: Boolean(options.isManual),
      });
      const { response, cancel } = client.request(
        {
          type: 'generate',
          inputConfig,
          injectionInput: inputInjection,
          options: { debug },
        },
        generation.isManual ? { requestIdPrefix: 'ergogen-manual-' } : {}
      );
      session.cancelRequest = cancel;

      // The worker cannot take the request, such as when the browser cannot
      // copy one of its values.
      const handleUnsent = (e: unknown) => {
        if (
          e instanceof WorkerRequestError ||
          !settleGeneration(session, generation, false)
        ) {
          return;
        }
        setIsGenerating(false);
        setIsJscadConverting(false);
        const errMsg = String(e);
        setError(errMsg);
        trackError(errMsg, false, 'ergogen_worker');
        queueGenerationEvent(
          'generation_failed',
          {
            error_code: 'UNCLASSIFIED' satisfies DiagnosticCode,
            error_kind: diagnosticCatalog.UNCLASSIFIED.kind,
            stored_configs_count: getConfigs().configs.length,
            trigger: generation.isManual ? 'manual' : 'auto',
          },
          generation.isManual
        );
      };
      void response.then(
        (answer) => handleErgogenAnswer(generation, answer),
        handleUnsent
      );
    },
    [
      parseConfig,
      setIsGenerating,
      debug,
      queueGenerationEvent,
      startErgogenWorker,
      handleErgogenAnswer,
    ]
  );

  /**
   * A debounced version of runGeneration for auto-generation. It does not
   * repeat the request behind the current results. It does not replace a
   * worker that failed to load, so that error stays until Generate does.
   */
  const processInput = useMemo(
    () =>
      debounce(
        (
          textInput: string | undefined,
          injectionInput: string[][] | undefined,
          options: ProcessOptions = { pointsonly: true }
        ) => {
          if (!ergogenClientRef.current) {
            return;
          }
          // Caught here, because a debounced call returns the promise of the
          // run before it.
          runGeneration(textInput, injectionInput, {
            ...options,
            skipIfCurrent: true,
          }).catch(reportRejection(setError, 'Failed to generate'));
        },
        300
      ),
    [runGeneration]
  );
  processInputRef.current = processInput;

  /**
   * An immediate version for the "Generate" button that cancels any pending auto-generations.
   */
  const generateNow = useCallback(
    async (
      textInput: string | undefined,
      injectionInput: string[][] | undefined,
      options: ProcessOptions = { pointsonly: true }
    ) => {
      processInput.cancel();
      await runGeneration(textInput, injectionInput, options);
    },
    [processInput, runGeneration]
  );

  /**
   * Applies an action to the configurations, and then what it changes outside
   * them: the outputs, the lineage of the analytics, and the routed boards.
   * Throws when the browser refuses to store the configurations.
   */
  const changeConfigs = useCallback(
    (action: ConfigsAction) => {
      const change = dispatchConfigs(action);
      if (change.shouldResetLineage) resetLineage();
      if (change.shouldClearResults) clearResults();
      valueOrThrow(change.stored);

      const { createdId, isSavedPreview, deletedConfig } = change;
      const routed = routedPcbsRef.current;
      if (createdId && isSavedPreview && Object.keys(routed).length) {
        void saveRoutedPcbs(createdId, routed);
      }
      if (deletedConfig) void deleteConfigRoutedPcbs(deletedConfig.id);
      return change;
    },
    [resetLineage, clearResults]
  );

  const setConfigInput = useCallback(
    (config: string) => {
      changeConfigs({ type: 'setConfigInput', config });
    },
    [changeConfigs]
  );

  const selectConfig = useCallback(
    (id: string | null) => {
      const { rejection } = changeConfigs({ type: 'selectConfig', id });
      if (id !== null && !rejection) trackConfigEvent('config_selected');
    },
    [changeConfigs]
  );

  const createNewConfig = useCallback(
    (config: string, name?: string) => {
      changeConfigs({ type: 'createNewConfig', config, name });
      trackConfigEvent('config_created');
    },
    [changeConfigs]
  );

  const duplicateConfig = useCallback(
    (id: string) => {
      const { rejection } = changeConfigs({ type: 'duplicateConfig', id });
      if (!rejection) trackConfigEvent('config_duplicated');
    },
    [changeConfigs]
  );

  const deleteConfig = useCallback(
    (id: string) => {
      const { rejection } = changeConfigs({ type: 'deleteConfig', id });
      if (!rejection) trackConfigEvent('config_deleted');
    },
    [changeConfigs]
  );

  const loadPreview = useCallback(
    (config: string) => {
      changeConfigs({ type: 'loadPreview', config });
    },
    [changeConfigs]
  );

  const savePreviewConfig = useCallback(() => {
    changeConfigs({ type: 'savePreviewConfig' });
  }, [changeConfigs]);

  // Memoize callbacks for the conflict resolution hook to prevent unnecessary re-renders
  const conflictResolutionCallbacks = useMemo(
    () => ({
      setInjectionInput,
      setConfigInput,
      generateNow,
      getCurrentInjections: () => injectionInput || [],
      setError,
    }),
    [injectionInput, generateNow, setInjectionInput, setConfigInput]
  );

  // Use the injection conflict resolution hook
  const {
    currentConflict,
    processInjectionsWithConflictResolution,
    handleConflictResolution,
    handleConflictCancel,
  } = useInjectionConflictResolution(conflictResolutionCallbacks);

  // Use the config loader hook
  const { isLoading: isConfigLoading } = useConfigLoader({
    processInjectionsWithConflictResolution,
    setError,
    showAddressError,
  });

  // The configuration the load-time generation below is for. Its results set
  // that configuration's preview, so the background preview pass skips it.
  const loadGenerationConfigIdRef = useRef<string | null>(null);

  /**
   * Effect to process the input configuration on the initial load.
   */
  useEffect(() => {
    if (hashError) {
      return;
    }

    if (isConfigLoading) {
      return;
    }

    // With a repository in the address, the loaded config generates when it
    // arrives. A generation here would clear the error of a failed load.
    const queryParameters = new URLSearchParams(window.location.search);
    if (!repositoryParameter(queryParameters) && configInput) {
      loadGenerationConfigIdRef.current = getConfigs().activeConfigId;
      generateNow(configInput, injectionInput, {
        pointsonly: false,
      }).catch(reportRejection(setError, 'Failed to generate'));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- Runs when loading ends; an edit to the config must not run it again.
  }, [isConfigLoading]);

  // Track previous showSettings value
  const prevShowSettingsRef = useRef<boolean>(showSettings);

  /**
   * Effect to handle transition of showSettings from true to false (settings closed).
   */
  useEffect(() => {
    if (prevShowSettingsRef.current && !showSettings) {
      invalidateSession(generationSessionRef.current);
      setIsGenerating(false);
      setIsJscadConverting(false);
      startErgogenWorker();

      if (configInput) {
        generateNow(configInput, injectionInput, {
          pointsonly: !autoGen3D,
        }).catch(reportRejection(setError, 'Failed to generate'));
      }
    }
    prevShowSettingsRef.current = showSettings;
  }, [
    showSettings,
    configInput,
    injectionInput,
    autoGen3D,
    generateNow,
    startErgogenWorker,
  ]);

  /**
   * Effect to process the input configuration whenever it or the auto-generation settings change.
   */
  useEffect(() => {
    if (injectionInput) valueOrThrow(saveStoredInjections(injectionInput));
    if (autoGen && !showSettings) {
      processInput(configInput, injectionInput, {
        pointsonly: !autoGen3D,
      });
    } else {
      processInput.cancel();
    }
    return () => {
      processInput.cancel();
    };
  }, [
    configInput,
    injectionInput,
    autoGen,
    autoGen3D,
    showSettings,
    processInput,
  ]);

  // Draws in the background the images that an older release did not draw. Each
  // belongs to its saved configuration, so it is kept also when a shared preview
  // or no configuration is open by then.
  useEffect(() => {
    if (!workerReady) return;

    for (const { id, name, config } of upgradeStoredConfigs()) {
      if (id === loadGenerationConfigIdRef.current) continue;
      console.log(`Triggering background preview generation for: ${name}`);
      const preview = ergogenClientRef.current?.request(
        { type: 'generate', inputConfig: config, options: { debug: true } },
        { requestIdPrefix: `background-preview-${id}-` }
      );
      void preview?.response.then((answer) => {
        if (answer.type === 'error') {
          console.warn(
            `Background generation failed for config ${id}:`,
            answer.error
          );
        } else if (answer.results) {
          saveImageOf(id, answer.results as Results);
        }
      }, ignoreUnanswered);
    }
  }, [workerReady]);

  const contextValue = useMemo(
    () => ({
      setConfigInput,
      selectConfig,
      createNewConfig,
      duplicateConfig,
      deleteConfig,
      loadPreview,
      savePreviewConfig,
      injectionInput,
      setInjectionInput,
      processInput,
      generateNow,
      error,
      setError,
      clearError,
      deprecationWarning,
      clearWarning,
      skippedWarning,
      clearSkippedWarning,
      info,
      setInfo,
      clearInfo,
      results,
      hasRawResults: rawResults !== null,
      resultsVersion,
      setResultsVersion,
      setAutorouting,
      routedPcbs,
      routedExposedNames,
      routingJobs,
      routingNotices,
      routingWarning,
      clearRoutingWarning,
      isRouting,
      startAutoroute,
      cancelAutoroute,
      deleteRoutedPcb,
      isGenerating,
      setIsGenerating,
      isJscadConverting,
      currentConflict,
      handleConflictResolution,
      handleConflictCancel,
    }),
    [
      setConfigInput,
      selectConfig,
      createNewConfig,
      duplicateConfig,
      deleteConfig,
      loadPreview,
      savePreviewConfig,
      injectionInput,
      setInjectionInput,
      processInput,
      generateNow,
      error,
      deprecationWarning,
      skippedWarning,
      info,
      results,
      rawResults,
      resultsVersion,
      setResultsVersion,
      setAutorouting,
      routedPcbs,
      routedExposedNames,
      routingJobs,
      routingNotices,
      routingWarning,
      isRouting,
      startAutoroute,
      cancelAutoroute,
      deleteRoutedPcb,
      isGenerating,
      setIsGenerating,
      isJscadConverting,
      currentConflict,
      handleConflictResolution,
      handleConflictCancel,
    ]
  );

  return (
    <ConfigContext.Provider value={contextValue}>
      {children}
    </ConfigContext.Provider>
  );
};

export { ConfigContextProvider };

/**
 * A custom hook to easily consume the ConfigContext.
 * @returns {ContextProps | null} The context value, or null if used outside a provider.
 */
export const useConfigContext = () => useContext(ConfigContext);
