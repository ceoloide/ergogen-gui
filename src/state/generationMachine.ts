import { assertEvent, assign, setup, type SnapshotFrom } from 'xstate';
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

interface GenerationContext {
  /** The request that runs, or that gave the current results. */
  request: GenerationRequest | null;
  /** Grows with each request and each cancellation. */
  version: number;
  /**
   * Whether the progress bar follows the state. A page shows it while it loads
   * the file to generate. A crash of the STL worker hides it, whatever runs.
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

/** The generation and STL pipeline in docs/state-machines.md. */
export const generationMachine = setup({
  types: {
    context: {} as GenerationContext,
    events: {} as GenerationEvent,
  },
  actions: {
    showResults: assign(({ context, event }) => {
      assertEvent(event, 'succeeded');
      return {
        progress: 'auto' as const,
        deprecationWarning:
          [context.deprecationWarning, ...event.warnings]
            .filter(Boolean)
            .join('\n') || null,
        ...(event.results && {
          results: event.results,
          resultsVersion: context.resultsVersion + 1,
        }),
      };
    }),
  },
}).createMachine({
  id: 'generation',
  context: {
    request: null,
    version: 0,
    progress: 'auto',
    error: null,
    addressError: null,
    deprecationWarning: null,
    skippedWarning: null,
    results: null,
    resultsVersion: 0,
  },
  initial: 'idle',
  states: {
    idle: {},
    running: {
      on: {
        succeeded: [
          {
            guard: ({ context, event }) =>
              event.convertsStl && event.requestId === context.request?.id,
            target: 'converting',
            actions: 'showResults',
          },
          {
            guard: ({ context, event }) =>
              event.requestId === context.request?.id,
            target: 'settled',
            actions: 'showResults',
          },
        ],
        failed: {
          guard: ({ context, event }) =>
            event.requestId === context.request?.id,
          target: 'idle',
          actions: assign(({ context, event }) => ({
            request: null,
            progress: 'auto' as const,
            error: event.error ?? context.error,
          })),
        },
      },
    },
    converting: {
      on: {
        stlSucceeded: {
          guard: ({ context, event }) =>
            event.version === context.request?.version,
          target: 'settled',
          actions: assign(({ context, event }) => ({
            progress: 'auto' as const,
            results: event.results,
            resultsVersion: context.resultsVersion + 1,
          })),
        },
        stlFailed: {
          guard: ({ context, event }) =>
            event.version === undefined ||
            event.version === context.request?.version,
          target: 'settled',
          actions: assign({ progress: 'auto' }),
        },
      },
    },
    settled: {},
  },
  on: {
    loadingChanged: {
      actions: assign({
        progress: ({ event }) => (event.isLoading ? 'shown' : 'hidden'),
      }),
    },
    requested: {
      target: '.running',
      actions: assign(({ context, event }) => ({
        request: event.request,
        version: event.request.version,
        progress: 'auto' as const,
        error: context.error === context.addressError ? context.error : null,
        deprecationWarning: event.deprecationWarning,
        skippedWarning: event.skippedWarning,
      })),
    },
    failed: {
      guard: ({ event }) => event.requestId === undefined,
      target: '.idle',
      actions: assign(({ context, event }) => ({
        request: null,
        progress: 'auto' as const,
        error: event.error ?? context.error,
      })),
    },
    stlFailed: {
      guard: ({ event }) => event.version === undefined,
      actions: assign({ progress: 'hidden' }),
    },
    cancelled: {
      target: '.idle',
      actions: assign(({ context }) => ({
        request: null,
        version: context.version + 1,
        progress: 'auto' as const,
      })),
    },
    cleared: {
      target: '.idle',
      actions: assign(({ context }) => ({
        request: null,
        version: context.version + 1,
        progress: 'auto' as const,
        results: null,
      })),
    },
    errorChanged: { actions: assign({ error: ({ event }) => event.error }) },
    addressFailed: {
      actions: assign({
        error: ({ event }) => event.error,
        addressError: ({ event }) => event.error,
      }),
    },
    errorDismissed: { actions: assign({ error: null, addressError: null }) },
    deprecationWarningDismissed: {
      actions: assign({ deprecationWarning: null }),
    },
    skippedWarningDismissed: { actions: assign({ skippedWarning: null }) },
  },
});

export type GenerationSnapshot = SnapshotFrom<typeof generationMachine>;

export const isConverting = (snapshot: GenerationSnapshot): boolean =>
  snapshot.matches('converting');

export const isGenerating = (snapshot: GenerationSnapshot): boolean =>
  snapshot.context.progress === 'auto'
    ? snapshot.matches('running') || isConverting(snapshot)
    : snapshot.context.progress === 'shown';

/** The current request if `requestId` names it: any other reply is stale. */
export const findRequest = (
  snapshot: GenerationSnapshot,
  requestId: string | undefined
): GenerationRequest | null => {
  const { request } = snapshot.context;
  return snapshot.matches('running') && request?.id === requestId
    ? request
    : null;
};

/** Whether the STL conversion that runs is of `version`. */
export const isCurrentConversion = (
  snapshot: GenerationSnapshot,
  version: number
): boolean =>
  isConverting(snapshot) && snapshot.context.request?.version === version;

export const buildRequestKey = (
  config: string,
  injections: string[][] | undefined,
  pointsonly: boolean,
  debug: boolean
): string => JSON.stringify([config, injections, pointsonly, debug]);

/** Whether the current results, or the request in flight, come from one of `keys`. */
export const isRepeated = (
  { context }: GenerationSnapshot,
  ...keys: (string | undefined)[]
): boolean => context.request !== null && keys.includes(context.request.key);

const BACKGROUND_PREVIEW_PREFIX = 'background-preview-';

/** The configuration of a background preview request, which is no generation. */
export const backgroundPreviewConfigId = (
  requestId: string | undefined
): string | null =>
  requestId?.startsWith(BACKGROUND_PREVIEW_PREFIX)
    ? requestId.slice(BACKGROUND_PREVIEW_PREFIX.length)
    : null;
