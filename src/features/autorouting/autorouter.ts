/**
 * Routes `.kicad_pcb` boards in the autorouter worker. The main thread imports
 * no code of the autorouter: only its types, which the build erases.
 *
 * Each board gets a fresh worker, which is terminated when its job ends,
 * whether it succeeds, fails, is cancelled or times out. A cancelled job is
 * therefore stopped at once, and the next job never waits for the last one.
 */

import type { RouteProgress } from '@ceoloide/ergogen-autorouter';
import type { DiagnosticCode } from '../../shared/diagnostics/catalog';
import type { AutoroutingSettings } from '../../shared/lib/jlcpcbRules';
import type {
  AutorouterWorkerError,
  AutorouterWorkerRequest,
  AutorouterWorkerResponse,
  AutorouterWorkerResult,
} from './autorouter.worker.types';
import { createAutorouterWorker } from './autorouterWorkerFactory';

/**
 * Why routing failed. These fixed values are the only part of a failure that
 * analytics may record; the message is for the user.
 */
export const AUTOROUTE_FAILURE_REASONS = [
  'unsupported_board',
  'parse_error',
  'no_nets',
  'timeout',
  'worker_crash',
  'unavailable',
  'unknown',
] as const;

type AutorouteFailureReason = (typeof AUTOROUTE_FAILURE_REASONS)[number];

/** Routing failed for `reason`. A cancelled job rejects with its abort reason instead. */
export class AutorouteFailure extends Error {
  override readonly name = 'AutorouteFailure';
  readonly reason: AutorouteFailureReason;

  constructor(reason: AutorouteFailureReason, message: string) {
    super(message);
    this.reason = reason;
  }
}

/**
 * The diagnostic code of an error that `routePcb` rejects with. A board or a
 * rule that the router cannot read is an error in the configuration.
 */
export const autorouteFailureCode = (error: unknown): DiagnosticCode =>
  error instanceof AutorouteFailure &&
  (error.reason === 'unsupported_board' || error.reason === 'parse_error')
    ? 'AUTOROUTING_BOARD_INVALID'
    : 'AUTOROUTING_FAILED';

/** A routed board, and how long the job took in milliseconds. */
type RoutedPcb = AutorouterWorkerResult & { durationMs: number };

type RouteOptions = {
  settings: AutoroutingSettings;
  /** Cancels the job: the worker is terminated and the call rejects with the signal's reason. */
  signal?: AbortSignal;
  onProgress?: (progress: RouteProgress) => void;
};

type AutorouterDependencies = {
  createWorker?: () => Worker | null;
  /** A signal that aborts after the given milliseconds. */
  watchdog?: (milliseconds: number) => AbortSignal;
};

/**
 * Time the worker gets beyond the router's own time limit, in milliseconds.
 * The router returns its best result when its time is up, but exporting and
 * importing the board are not timed, and a worker could stop answering.
 */
const WATCHDOG_GRACE_MS = 20_000;

const KICAD5_MESSAGE =
  'The autorouter reads only KiCad 8 boards. Please add "template: kicad8" to your PCB definition.';

/** The failure that a worker error stands for. */
const failureOf = ({
  name,
  message,
  code,
}: AutorouterWorkerError): AutorouteFailure => {
  if (name === 'KicadPcbError' && code === 'kicad-version-unsupported') {
    return new AutorouteFailure('unsupported_board', KICAD5_MESSAGE);
  }
  if (name === 'UnsupportedBoardError') {
    return new AutorouteFailure('unsupported_board', message);
  }
  if (
    name === 'KicadPcbError' ||
    name === 'DsnParseError' ||
    name === 'ExtraRulesError'
  ) {
    return new AutorouteFailure('parse_error', message);
  }
  return new AutorouteFailure('unknown', message);
};

/**
 * Posts `request` to `worker` and settles with its answer or the first abort.
 * `onSettle` runs in the same turn as the answer or abort, before the promise
 * settles, so that a caller can start the next job at once.
 */
const runJob = (
  worker: Worker,
  request: AutorouterWorkerRequest,
  aborts: { cancel: AbortSignal[]; timeout: AbortSignal },
  onProgress: RouteOptions['onProgress'],
  onSettle: () => void
): Promise<AutorouterWorkerResult> =>
  new Promise((resolve, reject) => {
    const listening = new AbortController();
    const options = { signal: listening.signal };
    const settle = () => {
      listening.abort();
      onSettle();
    };
    const fail = (error: unknown) => {
      settle();
      reject(error);
    };
    const crash = () =>
      fail(
        new AutorouteFailure(
          'worker_crash',
          'The autorouter stopped unexpectedly.'
        )
      );

    worker.addEventListener(
      'message',
      (event: MessageEvent<AutorouterWorkerResponse>) => {
        const response = event.data;
        if (response.id !== request.id) return;
        if (response.type === 'progress') {
          onProgress?.(response.progress);
        } else if (response.type === 'success') {
          settle();
          resolve(response.result);
        } else {
          fail(failureOf(response.error));
        }
      },
      options
    );
    worker.addEventListener('error', crash, options);
    worker.addEventListener('messageerror', crash, options);
    for (const signal of aborts.cancel) {
      signal.addEventListener('abort', () => fail(signal.reason), options);
    }
    aborts.timeout.addEventListener(
      'abort',
      () =>
        fail(
          new AutorouteFailure(
            'timeout',
            `Routing did not finish within ${request.settings.timeLimitSeconds} seconds.`
          )
        ),
      options
    );
    try {
      worker.postMessage(request);
    } catch (error) {
      fail(error);
    }
  });

/**
 * Routes one board at a time. `routePcb` rejects with an `AutorouteFailure`,
 * or with the abort reason of a cancelled job. `dispose` cancels the job that
 * is running, if any.
 */
export const createAutorouter = ({
  createWorker = createAutorouterWorker,
  watchdog = (milliseconds) => AbortSignal.timeout(milliseconds),
}: AutorouterDependencies = {}) => {
  let activeJob: AbortController | undefined;
  let nextId = 1;

  const routePcb = async (
    pcb: string,
    { settings, signal, onProgress }: RouteOptions
  ): Promise<RoutedPcb> => {
    if (activeJob) {
      throw new AutorouteFailure(
        'unknown',
        'Another board is still being routed.'
      );
    }
    signal?.throwIfAborted();
    const worker = createWorker();
    if (!worker) {
      throw new AutorouteFailure(
        'unavailable',
        'This browser cannot start the autorouter.'
      );
    }
    const job = new AbortController();
    activeJob = job;
    let finished = false;
    /** Terminates the worker and frees the autorouter for the next job, once. */
    const finish = () => {
      if (finished) return;
      finished = true;
      worker.terminate();
      if (activeJob === job) activeJob = undefined;
    };
    const startedAt = performance.now();
    try {
      const result = await runJob(
        worker,
        { type: 'route', id: nextId++, pcb, settings },
        {
          cancel: signal ? [signal, job.signal] : [job.signal],
          timeout: watchdog(
            settings.timeLimitSeconds * 1000 + WATCHDOG_GRACE_MS
          ),
        },
        onProgress,
        finish
      );
      return { ...result, durationMs: performance.now() - startedAt };
    } finally {
      finish();
    }
  };

  const dispose = () => activeJob?.abort();

  return { routePcb, dispose };
};
