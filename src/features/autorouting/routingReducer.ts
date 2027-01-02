import type { RouteProgress } from '@ceoloide/ergogen-autorouter';
import {
  computeRoutedName,
  isAutoroutable,
  type RoutedEntry,
  type RoutingJob,
} from './autorouting';
import {
  serializeAutoroutingSettings,
  type AutoroutingSettings,
} from '../../shared/lib/jlcpcbRules';

/** The boards routed on demand, and the jobs that wait or route. */
export interface RoutingState {
  /** The routed boards by routed name, with at most one for each source. */
  routedPcbs: Record<string, RoutedEntry>;
  /** The jobs by routed name. At most one has the state `routing`. */
  routingJobs: Record<string, RoutingJob>;
  /** The routed names of the queued jobs, first in, first out. */
  queue: readonly string[];
  /**
   * Goes up on each reset. Asynchronous work keeps the epoch in which it began
   * and gives it back with its result, which a later epoch ignores.
   */
  epoch: number;
}

export type RoutingAction =
  | {
      type: 'enqueue';
      sourceName: string;
      /** The generated boards by name. */
      rawPcbs: Record<string, string>;
      settings: AutoroutingSettings;
    }
  /** Starts the job that `nextJob` returns. */
  | { type: 'start'; routedName: string }
  | {
      type: 'progress';
      epoch: number;
      routedName: string;
      progress: RouteProgress;
    }
  /** The router finished a board, in full or in part. */
  | { type: 'complete'; epoch: number; entry: RoutedEntry }
  /** The router failed, or the board had no connections to route. */
  | { type: 'fail'; epoch: number; routedName: string }
  | { type: 'cancel'; routedName: string }
  | { type: 'delete'; routedName: string }
  | {
      type: 'hydrate';
      epoch: number;
      /** The `routedPcbs` of the state in which the read of storage began. */
      before: Record<string, RoutedEntry>;
      entries: Record<string, RoutedEntry>;
    }
  /** Forgets everything. The caller must also stop the running job. */
  | { type: 'reset' };

export const initialRoutingState: RoutingState = {
  routedPcbs: {},
  routingJobs: {},
  queue: [],
  epoch: 0,
};

const isEmpty = (record: Record<string, unknown>) =>
  Object.keys(record).length === 0;

const without = <T>(record: Record<string, T>, name: string) => {
  const { [name]: _removed, ...rest } = record;
  return rest;
};

/** The job to start now, or undefined while a board routes or none waits. */
export const nextJob = ({
  routingJobs,
  queue,
}: RoutingState): RoutingJob | undefined => {
  const [routedName] = queue;
  const isRouting = Object.values(routingJobs).some(
    ({ state }) => state === 'routing'
  );
  return routedName === undefined || isRouting
    ? undefined
    : routingJobs[routedName];
};

/**
 * The running job that a report of the router is about, or undefined when the
 * report is late: after a reset, or after the user cancelled the job.
 */
const reportedJob = (
  state: RoutingState,
  { epoch, routedName }: { epoch: number; routedName: string }
) => {
  const job = state.routingJobs[routedName];
  return epoch === state.epoch && job?.state === 'routing' ? job : undefined;
};

const enqueued = (
  state: RoutingState,
  { sourceName, rawPcbs, settings }: Extract<RoutingAction, { type: 'enqueue' }>
): RoutingState => {
  const { routedPcbs, routingJobs, queue } = state;
  const sourcePcb = rawPcbs[sourceName];
  if (
    typeof sourcePcb !== 'string' ||
    !isAutoroutable(sourceName, routedPcbs, sourcePcb) ||
    Object.values(routingJobs).some((job) => job.sourceName === sourceName)
  ) {
    return state;
  }
  const routedName = computeRoutedName(
    sourceName,
    Object.keys(rawPcbs),
    routedPcbs,
    routingJobs
  );
  const job: RoutingJob = {
    sourceName,
    routedName,
    sourcePcb,
    settings,
    settingsKey: serializeAutoroutingSettings(settings),
    state: 'queued',
  };
  return {
    ...state,
    routingJobs: { ...routingJobs, [routedName]: job },
    queue: [...queue, routedName],
  };
};

const progressed = (
  state: RoutingState,
  action: Extract<RoutingAction, { type: 'progress' }>
): RoutingState => {
  const job = reportedJob(state, action);
  if (!job) return state;
  const { phase, pass, conflicts, netsRouted, netsTotal } = action.progress;
  // A report that only counts more expanded nodes, which no label shows, keeps
  // the state, so that the Outputs panel does not render again.
  if (
    job.phase === phase &&
    job.pass === pass &&
    job.conflicts === conflicts &&
    job.netsRouted === netsRouted &&
    job.netsTotal === netsTotal
  ) {
    return state;
  }
  const next = { ...job, phase, pass, conflicts, netsRouted, netsTotal };
  return {
    ...state,
    routingJobs: { ...state.routingJobs, [job.routedName]: next },
  };
};

const completed = (
  state: RoutingState,
  { epoch, entry }: Extract<RoutingAction, { type: 'complete' }>
): RoutingState => {
  const { sourceName, routedName } = entry;
  if (!reportedJob(state, { epoch, routedName })) return state;
  // The stored boards can hold this source under an older name, when they
  // loaded after the job got its name.
  const others = Object.entries(state.routedPcbs).filter(
    ([, existing]) => existing.sourceName !== sourceName
  );
  return {
    ...state,
    routedPcbs: { ...Object.fromEntries(others), [routedName]: entry },
    routingJobs: without(state.routingJobs, routedName),
  };
};

/**
 * Applies an action to the routed boards and the jobs. Returns the same object
 * when the action changed nothing, such as a late result. It runs, stops, and
 * stores nothing: the caller does, and starts a job only after the work of the
 * job before it ended.
 */
export const routingReducer = (
  state: RoutingState,
  action: RoutingAction
): RoutingState => {
  switch (action.type) {
    case 'enqueue':
      return enqueued(state, action);
    case 'start': {
      const job = nextJob(state);
      if (job?.routedName !== action.routedName) return state;
      return {
        ...state,
        routingJobs: {
          ...state.routingJobs,
          [job.routedName]: { ...job, state: 'routing' },
        },
        queue: state.queue.slice(1),
      };
    }
    case 'progress':
      return progressed(state, action);
    case 'complete':
      return completed(state, action);
    case 'fail':
      return reportedJob(state, action)
        ? {
            ...state,
            routingJobs: without(state.routingJobs, action.routedName),
          }
        : state;
    case 'cancel':
      // A routed board that the job would have replaced stays.
      return Object.hasOwn(state.routingJobs, action.routedName)
        ? {
            ...state,
            routingJobs: without(state.routingJobs, action.routedName),
            queue: state.queue.filter((name) => name !== action.routedName),
          }
        : state;
    case 'delete':
      return Object.hasOwn(state.routedPcbs, action.routedName)
        ? { ...state, routedPcbs: without(state.routedPcbs, action.routedName) }
        : state;
    case 'hydrate': {
      const { epoch, before, entries } = action;
      // `before` also tells that a board was added and deleted since.
      const isLate = epoch !== state.epoch || before !== state.routedPcbs;
      return isLate || !isEmpty(before) || isEmpty(entries)
        ? state
        : { ...state, routedPcbs: entries };
    }
    case 'reset':
      return { ...initialRoutingState, epoch: state.epoch + 1 };
  }
};
