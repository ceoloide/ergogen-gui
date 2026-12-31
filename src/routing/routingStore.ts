import { getConfigs } from '../configs/configsStore';
import { dismiss, notify } from '../notifications/notificationStore';
import { getSetting } from '../settings/settingsStore';
import { trackError, trackEvent } from '../utils/analytics';
import {
  failedRoutingNotice,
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
import {
  AutorouteFailure,
  autorouteFailureCode,
  createAutorouter,
} from '../workers/autorouter';
import {
  initialRoutingState,
  nextJob,
  routingReducer,
  type RoutingAction,
  type RoutingState,
} from './routingReducer';

type Autorouter = ReturnType<typeof createAutorouter>;
type RoutedPcb = Awaited<ReturnType<Autorouter['routePcb']>>;

/** Creates the client that routes boards. Tests pass a fake. */
export type AutorouterFactory = () => Autorouter;

let state = initialRoutingState;
const listeners = new Set<() => void>();

let createClient: AutorouterFactory = createAutorouter;
/** The client, which the first job creates. */
let autorouter: Autorouter | undefined;
/** Stops the board that is routing. */
let runningJob: AbortController | undefined;
/** The epoch whose queue is running. A reset leaves that queue behind. */
let queueEpoch: number | undefined;
/** The last read of the stored boards, which can still be pending. */
let storedBoards: Promise<void> | undefined;

/** The routed boards and the jobs, as they are now. */
export const getRouting = (): RoutingState => state;

/** Calls `listener` after each change until the returned function is called. */
export const subscribeToRouting = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

/** Applies an action, and returns whether it changed anything. */
const dispatch = (action: RoutingAction): boolean => {
  const next = routingReducer(state, action);
  if (next === state) return false;
  state = next;
  for (const listener of listeners) listener();
  return true;
};

/** Sets the message about routing `sourceName`, or clears it with `null`. */
const setNotice = (sourceName: string, message: string | null) =>
  notify('routingWarning', message, { topic: sourceName });

/** Stores the routed boards of a saved configuration, never of a preview. */
const storeBoards = () => {
  const { activeConfigId, isPreview } = getConfigs();
  if (!activeConfigId || isPreview) return;
  const { routedPcbs } = state;
  if (Object.keys(routedPcbs).length) {
    void saveRoutedPcbs(activeConfigId, routedPcbs);
  } else {
    void deleteConfigRoutedPcbs(activeConfigId);
  }
};

/**
 * Reads the stored boards of the open configuration, while autorouting is on
 * and no board is routed yet. The app shows them unless something changed
 * during the read.
 */
export const loadStoredBoards = () => {
  const { activeConfigId, isPreview } = getConfigs();
  const { epoch, routedPcbs: before } = state;
  if (!getSetting('autorouting') || !activeConfigId || isPreview) return;
  if (Object.keys(before).length) return;
  storedBoards = loadRoutedPcbs(activeConfigId).then((entries) => {
    if (activeConfigId !== getConfigs().activeConfigId) return;
    dispatch({ type: 'hydrate', epoch, before, entries });
  });
};

/** Keeps a routed board, or says why there is none. */
const keepResult = (job: RoutingJob, result: RoutedPcb, epoch: number) => {
  const { sourceName, routedName, sourcePcb } = job;
  // A board without connections to route comes back unchanged.
  if (result.pcb === sourcePcb) {
    dispatch({ type: 'fail', epoch, routedName });
    setNotice(sourceName, noConnectionsNotice(sourceName));
    return;
  }
  const entry: RoutedEntry = {
    sourceName,
    routedName,
    pcb: result.pcb,
    dsn: result.dsn,
    ses: result.ses,
    sourcePcb,
    settingsKey: job.settingsKey,
    status: result.status,
    unrouted: result.unrouted,
    stoppedBy: result.stoppedBy,
    durationMs: result.durationMs,
  };
  dispatch({ type: 'complete', epoch, entry });
  storeBoards();
  trackEvent('autorouting_completed', {
    duration_ms: Math.round(result.durationMs),
    status: result.status,
    nets_total: result.netsTotal,
    unrouted: result.unrouted,
    stopped_by: result.stoppedBy,
  });
  setNotice(
    sourceName,
    result.status === 'partial'
      ? partialRoutingNotice(entry, job.settings.timeLimitSeconds)
      : null
  );
};

/** Ends a job that failed. An earlier routed board of its source stays. */
const reportFailure = (
  { sourceName, routedName }: RoutingJob,
  error: unknown,
  epoch: number
) => {
  dispatch({ type: 'fail', epoch, routedName });
  const reason = error instanceof AutorouteFailure ? error.reason : 'unknown';
  trackEvent('autorouting_failed', { reason });
  if (reason === 'no_nets') {
    setNotice(sourceName, noConnectionsNotice(sourceName));
    return;
  }
  const message = error instanceof Error ? error.message : String(error);
  trackError(message, false, 'autorouter', autorouteFailureCode(error));
  const isOffline =
    typeof navigator !== 'undefined' && navigator.onLine === false;
  const crashHint = isOffline ? 'offline' : 'reload';
  setNotice(
    sourceName,
    failedRoutingNotice(
      sourceName,
      message,
      reason === 'worker_crash' ? crashHint : undefined
    )
  );
};

/**
 * Routes one job. A cancel and a reset abort its signal, and then it changes
 * nothing more.
 */
const routeJob = async (job: RoutingJob, epoch: number) => {
  const { routedName, sourcePcb, settings } = job;
  const controller = new AbortController();
  const { signal } = controller;
  runningJob = controller;
  try {
    autorouter ??= createClient();
    const result = await autorouter.routePcb(sourcePcb, {
      settings,
      signal,
      onProgress: (progress) => {
        if (signal.aborted) return;
        dispatch({ type: 'progress', epoch, routedName, progress });
      },
    });
    // Keep the other stored boards if a short job ends while they load.
    await storedBoards;
    if (!signal.aborted) keepResult(job, result, epoch);
  } catch (error) {
    if (!signal.aborted) reportFailure(job, error, epoch);
  } finally {
    if (runningJob === controller) runningJob = undefined;
  }
};

/**
 * Routes the queued jobs one at a time, until none waits or a reset. It awaits
 * a cancelled job too, so that a late result of that job cannot count for a new
 * job of the same board.
 */
const runQueue = async () => {
  const { epoch } = state;
  if (queueEpoch === epoch) return;
  queueEpoch = epoch;
  while (epoch === state.epoch) {
    const job = nextJob(state);
    if (!job) {
      queueEpoch = undefined;
      return;
    }
    dispatch({ type: 'start', routedName: job.routedName });
    await routeJob(job, epoch);
  }
};

/**
 * Queues the generated board `sourceName` for routing, with the board and the
 * settings of this moment. Does nothing while autorouting is off, for a board
 * that cannot route, or for a board that is already queued.
 */
export const startAutoroute = (
  sourceName: string,
  /** The generated boards by name, without the routed ones. */
  rawPcbs: Record<string, string>
) => {
  if (!getSetting('autorouting')) return;
  const settings = getSetting('autoroutingSettings');
  if (!dispatch({ type: 'enqueue', sourceName, rawPcbs, settings })) return;
  setNotice(sourceName, null);
  void runQueue();
};

/**
 * Cancels the job of `routedName`: a queued job leaves the queue, and the
 * worker of a running job stops at once. A routed board that the job would have
 * replaced stays.
 */
export const cancelAutoroute = (routedName: string) => {
  if (!getSetting('autorouting')) return;
  const isRunning = state.routingJobs[routedName]?.state === 'routing';
  dispatch({ type: 'cancel', routedName });
  if (isRunning) runningJob?.abort();
};

/** Deletes the routed board `routedName`, which frees its name. */
export const deleteRoutedPcb = (routedName: string) => {
  if (!getSetting('autorouting')) return;
  const deleted = state.routedPcbs[routedName];
  if (!deleted || !dispatch({ type: 'delete', routedName })) return;
  storeBoards();
  setNotice(deleted.sourceName, null);
};

/** Stops every job, and forgets the routed boards and their messages. */
const clearRouting = () => {
  runningJob?.abort();
  runningJob = undefined;
  storedBoards = undefined;
  dispatch({ type: 'reset' });
  dismiss('routingWarning');
};

/**
 * Stops every job and forgets the routed boards and their messages, when the
 * outputs are cleared or autorouting is turned off. Then loads the stored
 * boards of the configuration that is open now.
 */
export const resetRouting = () => {
  clearRouting();
  loadStoredBoards();
};

/** Stops every job, and forgets the boards and the client. */
export const disconnectRouting = () => {
  clearRouting();
  autorouter = undefined;
  createClient = createAutorouter;
};

/**
 * Loads the stored boards of the open configuration, and routes with the client
 * of `factory` until the returned function is called.
 */
export const connectRouting = (
  factory: AutorouterFactory = createAutorouter
) => {
  createClient = factory;
  loadStoredBoards();
  return disconnectRouting;
};
