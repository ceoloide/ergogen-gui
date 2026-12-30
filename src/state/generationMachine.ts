import type { Results } from '../types/results';

interface GenerationRequest {
  id: string;
  version: number;
  /** The input of the request, from `buildRequestKey`. */
  key: string;
  /** The configuration whose preview the results set, if it is a saved one. */
  targetConfigId: string | null;
  isManual: boolean;
}

/** The states of the generation and STL pipeline in docs/state-machines.md. */
type GenerationRun =
  | { phase: 'idle' }
  | { phase: 'running'; request: GenerationRequest }
  | { phase: 'converting' | 'settled'; version: number; key: string };

export interface GenerationState {
  run: GenerationRun;
  /** Grows with each request and each cancellation. */
  version: number;
  /**
   * Whether the progress bar follows `run`. A page shows it while it loads the
   * file to generate. A crash of the STL worker hides it, whatever runs.
   */
  progress: 'auto' | 'shown' | 'hidden';
  error: string | null;
  /**
   * The error about a repository in the page address that the app cannot load.
   * A generation cannot fix the address, so it leaves this error on screen.
   */
  addressError: string | null;
  deprecationWarning: string | null;
  skippedWarning: string | null;
  /** The results of the last generation, without routed boards. */
  results: Results | null;
  resultsVersion: number;
}

export type GenerationEvent =
  | { type: 'loadingChanged'; isLoading: boolean }
  | {
      type: 'requested';
      request: GenerationRequest;
      deprecationWarning: string | null;
      skippedWarning: string | null;
    }
  | {
      type: 'succeeded';
      requestId: string;
      results: Results | undefined;
      warnings: string[];
      convertsStl: boolean;
    }
  /** Without `requestId`, the worker failed, and any request with it. */
  | { type: 'failed'; requestId?: string; error: string | null }
  | { type: 'stlSucceeded'; version: number; results: Results }
  /** Without `version`, the worker failed, and any conversion with it. */
  | { type: 'stlFailed'; version?: number }
  | { type: 'cancelled' }
  | { type: 'cleared' }
  | { type: 'errorChanged'; error: string | null }
  | { type: 'addressFailed'; error: string }
  | { type: 'errorDismissed' }
  | { type: 'deprecationWarningDismissed' }
  | { type: 'skippedWarningDismissed' };

export const initialGenerationState: GenerationState = {
  run: { phase: 'idle' },
  version: 0,
  progress: 'auto',
  error: null,
  addressError: null,
  deprecationWarning: null,
  skippedWarning: null,
  results: null,
  resultsVersion: 0,
};

const cancel = (state: GenerationState): GenerationState => ({
  ...state,
  run: { phase: 'idle' },
  version: state.version + 1,
  progress: 'auto',
});

/** The state after `event`: `state` itself if the event no longer counts. */
export const transition = (
  state: GenerationState,
  event: GenerationEvent
): GenerationState => {
  switch (event.type) {
    case 'loadingChanged':
      return { ...state, progress: event.isLoading ? 'shown' : 'hidden' };
    case 'requested':
      return {
        ...state,
        run: { phase: 'running', request: event.request },
        version: event.request.version,
        progress: 'auto',
        error: state.error === state.addressError ? state.error : null,
        deprecationWarning: event.deprecationWarning,
        skippedWarning: event.skippedWarning,
      };
    case 'succeeded': {
      const request = findRequest(state, event.requestId);
      if (!request) return state;
      const messages = [state.deprecationWarning, ...event.warnings];
      return {
        ...state,
        run: {
          phase: event.convertsStl ? 'converting' : 'settled',
          version: request.version,
          key: request.key,
        },
        progress: 'auto',
        deprecationWarning: messages.filter(Boolean).join('\n') || null,
        ...(event.results && {
          results: event.results,
          resultsVersion: state.resultsVersion + 1,
        }),
      };
    }
    case 'failed':
      if (event.requestId && !findRequest(state, event.requestId)) return state;
      return {
        ...state,
        run: { phase: 'idle' },
        progress: 'auto',
        error: event.error ?? state.error,
      };
    case 'stlSucceeded': {
      const conversion = findConversion(state, event.version);
      if (!conversion) return state;
      return {
        ...state,
        run: { ...conversion, phase: 'settled' },
        progress: 'auto',
        results: event.results,
        resultsVersion: state.resultsVersion + 1,
      };
    }
    case 'stlFailed': {
      const conversion = findConversion(state, event.version);
      if (conversion) {
        return {
          ...state,
          run: { ...conversion, phase: 'settled' },
          progress: 'auto',
        };
      }
      return event.version === undefined
        ? { ...state, progress: 'hidden' }
        : state;
    }
    case 'cancelled':
      return cancel(state);
    case 'cleared':
      return { ...cancel(state), results: null };
    case 'errorChanged':
      return { ...state, error: event.error };
    case 'addressFailed':
      return { ...state, error: event.error, addressError: event.error };
    case 'errorDismissed':
      return { ...state, error: null, addressError: null };
    case 'deprecationWarningDismissed':
      return { ...state, deprecationWarning: null };
    case 'skippedWarningDismissed':
      return { ...state, skippedWarning: null };
  }
};

export const isConverting = ({ run }: GenerationState): boolean =>
  run.phase === 'converting';

export const isGenerating = (state: GenerationState): boolean =>
  state.progress === 'auto'
    ? state.run.phase === 'running' || isConverting(state)
    : state.progress === 'shown';

/** The current request if `requestId` names it: any other reply is stale. */
export const findRequest = (
  { run }: GenerationState,
  requestId: string | undefined
): GenerationRequest | null =>
  run.phase === 'running' && run.request.id === requestId ? run.request : null;

/** The current conversion, if it is of `version` or no version is given. */
export const findConversion = ({ run }: GenerationState, version?: number) =>
  run.phase === 'converting' && run.version === (version ?? run.version)
    ? run
    : null;

export const buildRequestKey = (
  config: string,
  injections: string[][] | undefined,
  pointsonly: boolean,
  debug: boolean
): string => JSON.stringify([config, injections, pointsonly, debug]);

/** Whether the current results, or the request in flight, come from one of `keys`. */
export const isRepeated = (
  { run }: GenerationState,
  ...keys: (string | undefined)[]
): boolean => {
  if (run.phase === 'idle') return false;
  return keys.includes(run.phase === 'running' ? run.request.key : run.key);
};

const BACKGROUND_PREVIEW_PREFIX = 'background-preview-';

/** The configuration of a background preview request, which is no generation. */
export const backgroundPreviewConfigId = (
  requestId: string | undefined
): string | null =>
  requestId?.startsWith(BACKGROUND_PREVIEW_PREFIX)
    ? requestId.slice(BACKGROUND_PREVIEW_PREFIX.length)
    : null;
