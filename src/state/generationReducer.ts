import type { Results } from '../types/results';

/**
 * What the page shows of a generation. The request behind it, which decides
 * whether a reply of a worker still counts, is in generationSession.ts.
 */
export interface GenerationState {
  isGenerating: boolean;
  /** True only together with `isGenerating`. */
  isJscadConverting: boolean;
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

export type GenerationAction =
  | { type: 'loadingChanged'; isLoading: boolean }
  | {
      type: 'requested';
      deprecationWarning: string | null;
      skippedWarning: string | null;
    }
  | {
      type: 'succeeded';
      results: Results | undefined;
      warnings: string[];
      convertsStl: boolean;
    }
  | { type: 'failed'; error: string }
  | { type: 'stlSucceeded'; results: Results }
  | { type: 'ended' }
  | { type: 'cleared' }
  | { type: 'errorChanged'; error: string | null }
  | { type: 'addressFailed'; error: string }
  | { type: 'errorDismissed' }
  | { type: 'deprecationWarningDismissed' }
  | { type: 'skippedWarningDismissed' };

const ended = { isGenerating: false, isJscadConverting: false };

export const initialGenerationState: GenerationState = {
  ...ended,
  error: null,
  addressError: null,
  deprecationWarning: null,
  skippedWarning: null,
  results: null,
  resultsVersion: 0,
};

export const generationReducer = (
  state: GenerationState,
  action: GenerationAction
): GenerationState => {
  switch (action.type) {
    case 'loadingChanged':
      return { ...state, isGenerating: action.isLoading };
    case 'requested':
      return {
        ...state,
        isGenerating: true,
        isJscadConverting: false,
        error: state.error === state.addressError ? state.error : null,
        deprecationWarning: action.deprecationWarning,
        skippedWarning: action.skippedWarning,
      };
    case 'succeeded': {
      const messages = [state.deprecationWarning, ...action.warnings];
      return {
        ...state,
        isGenerating: action.convertsStl,
        isJscadConverting: action.convertsStl,
        deprecationWarning: messages.filter(Boolean).join('\n') || null,
        ...(action.results && {
          results: action.results,
          resultsVersion: state.resultsVersion + 1,
        }),
      };
    }
    case 'failed':
      return { ...state, ...ended, error: action.error };
    case 'stlSucceeded':
      return {
        ...state,
        ...ended,
        results: action.results,
        resultsVersion: state.resultsVersion + 1,
      };
    case 'ended':
      return { ...state, ...ended };
    case 'cleared':
      return { ...state, ...ended, results: null };
    case 'errorChanged':
      return { ...state, error: action.error };
    case 'addressFailed':
      return { ...state, error: action.error, addressError: action.error };
    case 'errorDismissed':
      return { ...state, error: null, addressError: null };
    case 'deprecationWarningDismissed':
      return { ...state, deprecationWarning: null };
    case 'skippedWarningDismissed':
      return { ...state, skippedWarning: null };
  }
};
