/// <reference lib="webworker" />

/**
 * Routes a `.kicad_pcb` off the main thread: exports it to Specctra DSN, routes
 * the DSN with the autorouter, and adds the routed tracks and vias to the
 * board. This is the only module that imports the autorouter's code, so the
 * router is bundled into this worker's chunk alone. The worker answers one
 * request; the main thread starts a fresh worker for each board and
 * terminates it when the job ends.
 */

import { autoroute } from '@ceoloide/ergogen-autorouter';
import {
  KICAD_DEFAULT_RULES,
  applySesToKicadPcb,
  kicadPcbToDsn,
  mergeRuleOptions,
} from '@ceoloide/ergogen-autorouter/kicad';
import { buildRuleOptionsFromSettings } from '../../shared/lib/jlcpcbRules';
import type {
  AutorouterWorkerError,
  AutorouterWorkerRequest,
  AutorouterWorkerResponse,
} from './autorouter.worker.types';

type Diagnostic = { severity: string; code: string };

const hasDiagnostics = (
  error: Error
): error is Error & { diagnostics: readonly Diagnostic[] } =>
  'diagnostics' in error && Array.isArray(error.diagnostics);

/** An error as the main thread can receive it. */
const describeError = (error: unknown): AutorouterWorkerError => {
  if (!(error instanceof Error)) {
    return { name: 'Error', message: String(error) };
  }
  const code = hasDiagnostics(error)
    ? error.diagnostics.find(({ severity }) => severity === 'error')?.code
    : undefined;
  return code === undefined
    ? { name: error.name, message: error.message }
    : { name: error.name, message: error.message, code };
};

/** Routes the board of `request` and posts progress, then the result or the error. */
const routeBoard = async (
  request: AutorouterWorkerRequest,
  post: (response: AutorouterWorkerResponse) => void
): Promise<void> => {
  const { id, pcb, settings } = request;
  try {
    // applySesToKicadPcb must get the rules that autoroute got.
    const rules = mergeRuleOptions(
      KICAD_DEFAULT_RULES,
      ...buildRuleOptionsFromSettings(settings)
    );
    const dsn = kicadPcbToDsn(pcb);
    let netsTotal = 0;
    const result = await autoroute(dsn, {
      ...rules,
      maxPasses: settings.maxPasses,
      timeLimitMs: settings.timeLimitSeconds * 1000,
      seed: settings.seed,
      onProgress: (progress) => {
        netsTotal = progress.netsTotal;
        post({ type: 'progress', id, progress });
      },
    });
    const routed = applySesToKicadPcb(pcb, result.ses, rules);
    post({
      type: 'success',
      id,
      result: {
        pcb: routed,
        dsn,
        ses: result.ses,
        status: result.status,
        unrouted: result.report.unrouted,
        stoppedBy: result.stoppedBy,
        netsTotal,
      },
    });
  } catch (error) {
    post({ type: 'error', id, error: describeError(error) });
  }
};

self.onmessage = (event: MessageEvent<AutorouterWorkerRequest>) =>
  routeBoard(event.data, (response) => self.postMessage(response));
