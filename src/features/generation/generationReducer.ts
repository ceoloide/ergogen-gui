import type { Results } from '../../shared/types/results';
import {
  isActiveJscadVersion,
  type ActiveGeneration,
  type GenerationSession,
} from './generationSession';

/**
 * The current generation, its results, and what the app shows of it. The IDs in
 * the comments are the invariants of docs/state-machines.md.
 */
export interface GenerationState extends GenerationSession {
  /** Goes up when a generation starts, and when the current one is dropped. */
  version: number;
  /** Whether the Ergogen worker runs. */
  isWorkerReady: boolean;
  /**
   * What the progress bar waits for. It is one value, so that a conversion
   * always counts as generating (G-3). A page also shows the bar while it loads
   * the file to generate.
   */
  progress: 'none' | 'generating' | 'converting';
  /** The results of the last generation, without routed boards. */
  results: Results | null;
  /** Goes up each time `results` gets new outputs. */
  resultsVersion: number;
}

export type GenerationAction =
  | { type: 'workerStarted' }
  /** The Ergogen worker crashed, or the browser cannot start one. */
  | { type: 'workerFailed' }
  | {
      type: 'start';
      requestKey: string;
      isManual: boolean;
      /** The document in the editor, which can be a shared preview. */
      isPreview: boolean;
      activeConfigId: string | null;
    }
  /** The worker answered. Without `results`, the last ones stay. */
  | {
      type: 'succeed';
      generation: ActiveGeneration;
      results?: Results | undefined;
    }
  | { type: 'fail'; generation: ActiveGeneration }
  /** The STL worker got the cases of the generation `version`. */
  | { type: 'convert'; version: number }
  /** The conversion ended. Without `results`, it failed. */
  | { type: 'converted'; version: number; results?: Results | undefined }
  | { type: 'converterFailed' }
  /** Drops the current generation, and keeps the results on screen. */
  | { type: 'cancel' }
  /** Drops the current generation and the results. */
  | { type: 'clear' }
  /** Forgets everything, when the app unmounts. */
  | { type: 'reset' }
  | { type: 'setGenerating'; isGenerating: boolean }
  | { type: 'setResultsVersion'; resultsVersion: number };

const noGeneration = {
  active: null,
  settledVersion: null,
  settledRequestKey: null,
} satisfies GenerationSession;

export const initialGenerationState: GenerationState = {
  ...noGeneration,
  version: 0,
  isWorkerReady: false,
  progress: 'none',
  results: null,
  resultsVersion: 0,
};

export const isGenerating = ({ progress }: GenerationState): boolean =>
  progress !== 'none';

export const isConverting = ({ progress }: GenerationState): boolean =>
  progress === 'converting';

const withResults = (
  state: GenerationState,
  results: Results | undefined
): GenerationState =>
  results
    ? { ...state, results, resultsVersion: state.resultsVersion + 1 }
    : state;

const cancelled = (state: GenerationState): GenerationState => ({
  ...state,
  ...noGeneration,
  version: state.version + 1,
  progress: 'none',
});

const started = (
  state: GenerationState,
  {
    requestKey,
    isManual,
    isPreview,
    activeConfigId,
  }: Extract<GenerationAction, { type: 'start' }>
): GenerationState => {
  const version = state.version + 1;
  return {
    ...state,
    ...noGeneration,
    version,
    active: {
      version,
      requestKey,
      isManual,
      // The outputs of a shared preview belong to no saved configuration (G-6).
      targetConfigId: isPreview ? null : activeConfigId,
    },
    progress: 'generating',
  };
};

/**
 * Applies an action to the generation. Returns the same object when the action
 * changed nothing, such as an answer for a generation that is no longer the
 * active one (G-1) or for an older conversion (G-2). It calls no worker: the
 * caller sends each request, and stops waiting for one that an action dropped.
 */
export const generationReducer = (
  state: GenerationState,
  action: GenerationAction
): GenerationState => {
  switch (action.type) {
    case 'workerStarted':
      return state.isWorkerReady ? state : { ...state, isWorkerReady: true };
    case 'workerFailed':
      // The next request starts another worker (G-4).
      return {
        ...state,
        ...noGeneration,
        isWorkerReady: false,
        progress: 'none',
      };
    case 'start':
      return started(state, action);
    case 'succeed': {
      const { generation, results } = action;
      if (state.active !== generation) return state;
      return {
        ...withResults(state, results),
        active: null,
        settledVersion: generation.version,
        settledRequestKey: generation.requestKey,
        progress: 'none',
      };
    }
    case 'fail':
      return state.active === action.generation
        ? { ...state, ...noGeneration, progress: 'none' }
        : state;
    case 'convert':
      return isActiveJscadVersion(state, action.version)
        ? { ...state, progress: 'converting' }
        : state;
    case 'converted':
      return isActiveJscadVersion(state, action.version)
        ? { ...withResults(state, action.results), progress: 'none' }
        : state;
    case 'converterFailed':
      // The results without STL files stay the current ones. A crash settles
      // the progress also while Ergogen still runs (G-4), so this does not
      // check for a conversion.
      return state.progress === 'none' ? state : { ...state, progress: 'none' };
    case 'cancel':
      return cancelled(state);
    case 'clear':
      return { ...cancelled(state), results: null };
    case 'reset':
      return initialGenerationState;
    case 'setGenerating': {
      const progress = action.isGenerating ? 'generating' : 'none';
      // A page cannot hide a conversion that runs (G-3).
      return isConverting(state) || state.progress === progress
        ? state
        : { ...state, progress };
    }
    case 'setResultsVersion':
      return { ...state, resultsVersion: action.resultsVersion };
  }
};
