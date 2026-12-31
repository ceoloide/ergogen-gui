import yaml from 'js-yaml';
import { getConfigs, savePreviewSvg } from '../configs/configsStore';
import type { DiagnosticCode } from '../diagnostics/catalog';
import {
  clearGenerationNotifications,
  notify,
} from '../notifications/notificationStore';
import type { Results } from '../types/results';
import { trackError } from '../utils/analytics';
import {
  checkForDeprecationWarnings,
  filterInjectionsByFeatureFlags,
  getSkippedInjectionsWarning,
  preparePreviewConfig,
} from '../utils/generationHelpers';
import {
  buildRequestKey,
  shouldSkipRequest,
  type ActiveGeneration,
} from '../utils/generationSession';
import type {
  WorkerRequest as ErgogenWorkerRequest,
  WorkerResponse as ErgogenWorkerResponse,
} from '../workers/ergogen.worker.types';
import {
  createWorkerClient,
  WorkerRequestError,
} from '../workers/workerClient';
import { createErgogenWorker } from '../workers/workerFactory';
import {
  generationReducer,
  initialGenerationState,
  type GenerationAction,
  type GenerationState,
} from './generationReducer';

type ErgogenClient = ReturnType<
  typeof createWorkerClient<ErgogenWorkerRequest, ErgogenWorkerResponse>
>;

interface GenerationOptions {
  /** Leaves out the boards and the cases. */
  pointsonly: boolean;
  isManual?: boolean;
  /** Skips the request if it repeats the one behind the current results. */
  skipIfCurrent?: boolean;
  debug: boolean;
}

/** What the caller does with the outcome of a generation that still counts. */
interface GenerationHandlers {
  onCompleted: (
    generation: ActiveGeneration,
    results: Results,
    durationMs: number
  ) => void;
  onFailed: (generation: ActiveGeneration, code: DiagnosticCode) => void;
}

let state = initialGenerationState;
const listeners = new Set<() => void>();

/** The client of the worker that runs, if `isWorkerReady`. */
let client: ErgogenClient | null = null;
/**
 * Stops the wait for the answer that the current generation needs next, which
 * holds its outputs or their STL files.
 */
let cancelRequest: (() => void) | undefined;

/** The generation and its results, as they are now. */
export const getGeneration = (): GenerationState => state;

/** Calls `listener` after each change until the returned function is called. */
export const subscribeToGeneration = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

/** Applies an action, and returns whether it changed anything. */
const dispatch = (action: GenerationAction): boolean => {
  const next = generationReducer(state, action);
  if (next === state) return false;
  state = next;
  for (const listener of listeners) listener();
  return true;
};

/** Applies an action that drops the current generation, and its request. */
const dropGeneration = (
  action: Extract<
    GenerationAction,
    { type: 'workerFailed' | 'start' | 'cancel' | 'clear' | 'reset' }
  >
) => {
  cancelRequest?.();
  cancelRequest = undefined;
  dispatch(action);
};

const disposeClient = () => {
  client?.dispose();
  client = null;
};

/** Starts a worker in place of the one that runs, or reports why it cannot. */
const startWorker = (): ErgogenClient | null => {
  disposeClient();
  const worker = createErgogenWorker();
  if (!worker) {
    dropGeneration({ type: 'workerFailed' });
    trackError(
      'The browser cannot start a worker',
      false,
      'ergogen_worker',
      'GENERATION_WORKER_FAILED'
    );
    return null;
  }
  // The worker's own onerror handles errors once its script has started, so
  // this fires only when the script failed to load or start. Such a worker
  // never answers, so drop it and let startGeneration start another.
  client = createWorkerClient(worker, 'ergogen-generate-', (message) => {
    disposeClient();
    dropGeneration({ type: 'workerFailed' });
    notify('error', message || 'Ergogen worker error');
    trackError(
      message || 'Worker crash',
      false,
      'ergogen_worker',
      'GENERATION_WORKER_FAILED'
    );
  });
  dispatch({ type: 'workerStarted' });
  return client;
};

/** The client of the worker that runs, or null before it starts or after it failed. */
export const getErgogenClient = (): ErgogenClient | null => client;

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
export const saveImageOf = (configId: string, results: Results) => {
  const formattedSvg = formatPreviewSvg(
    results.outlines?.preview?.svg || results.demo?.svg
  );
  if (formattedSvg) savePreviewSvg(configId, formattedSvg);
};

/** Parses text as YAML or JSON. Returns null for text that is neither. */
const parseConfig = (text: string): unknown => {
  try {
    return yaml.load(text);
  } catch {
    // Some JSON is not valid YAML, such as an object that repeats a key.
  }
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
};

/** Shows the outputs of a generation, or why it failed. */
const handleAnswer = (
  generation: ActiveGeneration,
  response: ErgogenWorkerResponse,
  startedAt: number,
  { onCompleted, onFailed }: GenerationHandlers
) => {
  if (response.type === 'error') {
    if (!dispatch({ type: 'fail', generation })) return;
    const message = response.error || 'Unknown worker error';
    trackError(message, false, 'ergogen_worker', response.code);
    notify('error', message);
    onFailed(generation, response.code);
    return;
  }

  const results = (response.results as Results | null) ?? undefined;
  if (!dispatch({ type: 'succeed', generation, results })) return;
  if (response.warnings?.length) {
    // Shown below the warning about the configuration, if it has one.
    notify('deprecationWarning', response.warnings.join('\n'), {
      topic: 'engine',
    });
  }
  if (!results) return;
  // Saving the image stores every configuration, which is no part of the
  // generation.
  const durationMs = performance.now() - startedAt;
  if (generation.targetConfigId) {
    saveImageOf(generation.targetConfigId, results);
  }
  onCompleted(generation, results, durationMs);
};

/**
 * Generates `textInput`, or the text in the editor when `textInput` is the
 * saved text of it. The new generation replaces the current one, whose answer
 * then changes nothing. Starts a worker if none runs.
 */
export const startGeneration = (
  textInput: string | undefined,
  injectionInput: string[][] | undefined,
  { pointsonly, isManual = false, skipIfCurrent, debug }: GenerationOptions,
  handlers: GenerationHandlers
) => {
  const { configInput, realtimeConfigInput, isPreview, activeConfigId } =
    getConfigs();
  const targetInput =
    textInput === undefined || textInput === configInput
      ? realtimeConfigInput
      : textInput;
  if (!targetInput) return;

  const injections = filterInjectionsByFeatureFlags(injectionInput);
  const requestKey = buildRequestKey(
    targetInput,
    injections,
    pointsonly,
    debug
  );
  const fullRequestKey = pointsonly
    ? buildRequestKey(targetInput, injections, false, debug)
    : undefined;
  if (shouldSkipRequest(state, requestKey, skipIfCurrent, fullRequestKey)) {
    return;
  }

  const parsedConfig = parseConfig(targetInput);
  clearGenerationNotifications();
  const startedAt = performance.now();
  notify('deprecationWarning', checkForDeprecationWarnings(parsedConfig));
  notify('skippedWarning', getSkippedInjectionsWarning(injectionInput));

  const activeClient = client ?? startWorker();
  if (!activeClient) {
    // startWorker reported the diagnostic.
    notify('error', 'Worker not available for processing request.');
    return;
  }

  dropGeneration({
    type: 'start',
    requestKey,
    isManual,
    isPreview,
    activeConfigId,
  });
  const generation = state.active;
  if (!generation) return;
  const { response, cancel } = activeClient.request(
    {
      type: 'generate',
      inputConfig:
        preparePreviewConfig(parsedConfig, pointsonly) || targetInput,
      injectionInput: injections,
      options: { debug },
    },
    isManual ? { requestIdPrefix: 'ergogen-manual-' } : {}
  );
  cancelRequest = cancel;

  // The worker cannot take the request, such as when the browser cannot copy
  // one of its values.
  const handleUnsent = (error: unknown) => {
    if (error instanceof WorkerRequestError) return;
    if (!dispatch({ type: 'fail', generation })) return;
    const message = String(error);
    notify('error', message);
    trackError(message, false, 'ergogen_worker');
    handlers.onFailed(generation, 'UNCLASSIFIED');
  };
  void response.then(
    (answer) => handleAnswer(generation, answer, startedAt, handlers),
    handleUnsent
  );
};

/** Drops the current generation, and starts a new worker. */
export const restartGenerationWorker = () => {
  dropGeneration({ type: 'cancel' });
  startWorker();
};

/** Drops the current generation and the results. */
export const clearGeneration = () => dropGeneration({ type: 'clear' });

/**
 * Shows that the STL worker converts the cases of the generation `version`.
 * `cancel` stops the wait for its answer, once another generation starts.
 */
export const startConversion = (version: number, cancel: () => void) => {
  cancelRequest = cancel;
  dispatch({ type: 'convert', version });
};

/** Ends the conversion of `version`. Without `results`, it failed. */
export const finishConversion = (version: number, results?: Results) => {
  dispatch({ type: 'converted', version, results });
};

/** Ends any conversion, because the STL worker crashed. */
export const failConverter = () => {
  dispatch({ type: 'converterFailed' });
};

/** Shows or hides the progress bar, while a page loads the file to generate. */
export const setGenerating = (isGenerating: boolean) => {
  dispatch({ type: 'setGenerating', isGenerating });
};

export const setResultsVersion = (resultsVersion: number) => {
  dispatch({ type: 'setResultsVersion', resultsVersion });
};

/** Terminates the worker, and forgets the generation and its results. */
export const disconnectGeneration = () => {
  disposeClient();
  dropGeneration({ type: 'reset' });
};

/** Starts the worker, which runs until the returned function is called. */
export const connectGeneration = () => {
  if (!client) startWorker();
  return disconnectGeneration;
};
