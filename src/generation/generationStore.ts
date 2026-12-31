import yaml from 'js-yaml';
import debounce from 'lodash.debounce';
import {
  getConfigs,
  savePreviewSvg,
  upgradeStoredConfigs,
} from '../configs/configsStore';
import type { DiagnosticCode } from '../diagnostics/catalog';
import {
  clearGenerationNotifications,
  notify,
} from '../notifications/notificationStore';
import { getSetting } from '../settings/settingsStore';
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
import { reportRejection } from '../utils/reportRejection';
import type {
  WorkerRequest as ErgogenWorkerRequest,
  WorkerResponse as ErgogenWorkerResponse,
} from '../workers/ergogen.worker.types';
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
  createErgogenWorker,
  createJscadWorker,
} from '../workers/workerFactory';
import {
  generationReducer,
  initialGenerationState,
  type GenerationAction,
  type GenerationState,
} from './generationReducer';
import {
  generationTriggers,
  type GenerationInputs,
} from './generationTriggers';

type ErgogenClient = ReturnType<
  typeof createWorkerClient<ErgogenWorkerRequest, ErgogenWorkerResponse>
>;

type JscadClient = ReturnType<
  typeof createVersionedWorkerClient<JscadWorkerRequest, JscadWorkerResponse>
>;

interface GenerationOptions {
  /** Leaves out the boards and the cases. */
  pointsonly: boolean;
  isManual?: boolean;
  /** Skips the request if it repeats the one behind the current results. */
  skipIfCurrent?: boolean;
}

/** What the app does with the outcome of a generation that still counts. */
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
/** The client of the STL worker that runs. */
let jscadClient: JscadClient | null = null;
/** Whether the STL worker crashed, so that the next conversion starts another. */
let hasJscadWorkerCrashed = false;
/**
 * Stops the wait for the answer that the current generation needs next, which
 * holds its outputs or their STL files.
 */
let cancelRequest: (() => void) | undefined;
/** Reports each outcome, from `connectGeneration` until the disconnect. */
let handlers: GenerationHandlers | null = null;
/** The inputs of the last `updateGenerationInputs`. */
let inputs: GenerationInputs | null = null;
/**
 * The configuration that the app generated when it opened. Its results set the
 * image of it, so `drawMissingImages` skips it.
 */
let loadGenerationConfigId: string | null = null;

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

const disposeJscadClient = () => {
  jscadClient?.dispose();
  jscadClient = null;
};

/** Starts the STL worker, or reports why it cannot. */
const startJscadWorker = () => {
  const worker = createJscadWorker();
  if (!worker) {
    trackError(
      'The browser cannot start a worker',
      false,
      'jscad_worker',
      'STL_WORKER_FAILED'
    );
    return;
  }
  hasJscadWorkerCrashed = false;
  jscadClient = createVersionedWorkerClient(worker, (message) => {
    disposeJscadClient();
    hasJscadWorkerCrashed = true;
    dispatch({ type: 'converterFailed' });
    trackError(
      message || 'Worker crash',
      false,
      'jscad_worker',
      'STL_WORKER_FAILED'
    );
  });
};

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

/**
 * Handles a request that got no answer. A cancelled request changes nothing,
 * and the crash handler of the client reports a crash once for the worker.
 */
const ignoreUnanswered = (error: unknown) => {
  if (!(error instanceof WorkerRequestError)) throw error;
};

/** Keeps the image of a saved configuration, if the results have one. */
const saveImageOf = (configId: string, results: Results) => {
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

/**
 * Converts the cases of the outputs of the generation `version` to STL, if the
 * preview of them is on. Starts another STL worker if the last one crashed.
 */
const convertCases = (version: number, results: Results) => {
  const cases = Object.values(results.cases ?? {});
  if (cases.length === 0 || !getSetting('stlPreview')) return;
  for (const caseOutput of cases) {
    if (caseOutput?.jscad) caseOutput.stl = undefined;
  }

  if (!jscadClient && hasJscadWorkerCrashed) startJscadWorker();
  // A generation that is no longer the current one must not replace
  // `cancelRequest`, which belongs to the one after it.
  if (!jscadClient || !dispatch({ type: 'convert', version })) return;
  const { response, cancel } = jscadClient.request(
    { type: 'batch_jscad_to_stl', results },
    { configVersion: version }
  );
  cancelRequest = cancel;

  const finish = (stlResults?: Results) =>
    dispatch({ type: 'converted', version, results: stlResults });
  const fail = (message: string) => {
    if (!finish()) return;
    trackError(message, false, 'jscad_worker', 'STL_CONVERSION_FAILED');
  };
  void response.then(
    (answer) => {
      if (answer.type === 'error') fail(answer.error || 'Unknown worker error');
      else finish(answer.results);
    },
    // The worker cannot take the request, such as when the browser cannot copy
    // one of its values.
    (error: unknown) => {
      if (!(error instanceof WorkerRequestError)) fail(String(error));
    }
  );
};

/** Shows the outputs of a generation, or why it failed. */
const handleAnswer = (
  generation: ActiveGeneration,
  response: ErgogenWorkerResponse,
  startedAt: number
) => {
  if (response.type === 'error') {
    if (!dispatch({ type: 'fail', generation })) return;
    const message = response.error || 'Unknown worker error';
    trackError(message, false, 'ergogen_worker', response.code);
    notify('error', message);
    handlers?.onFailed(generation, response.code);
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
  handlers?.onCompleted(generation, results, durationMs);
  convertCases(generation.version, results);
};

/**
 * Generates `textInput`, or the text in the editor when `textInput` is the
 * saved text of it. The new generation replaces the current one, whose answer
 * then changes nothing. Starts a worker if none runs.
 */
const startGeneration = (
  textInput: string | undefined,
  injectionInput: string[][] | undefined,
  { pointsonly, isManual = false, skipIfCurrent }: GenerationOptions
) => {
  const debug = getSetting('debug');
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
    handlers?.onFailed(generation, 'UNCLASSIFIED');
  };
  void response.then(
    (answer) => handleAnswer(generation, answer, startedAt),
    handleUnsent
  );
};

const reportFailedStart = reportRejection(
  (message) => notify('error', message),
  'Failed to generate'
);

/**
 * Generates after a pause in the edits. It does not repeat the request behind
 * the current results. It does not replace a worker that failed to load, so
 * that error stays until Generate does.
 */
export const processInput = debounce(
  (
    textInput: string | undefined,
    injectionInput: string[][] | undefined,
    options: GenerationOptions = { pointsonly: true }
  ) => {
    if (!state.isWorkerReady) return;
    try {
      startGeneration(textInput, injectionInput, {
        ...options,
        skipIfCurrent: true,
      });
    } catch (error) {
      reportFailedStart(error);
    }
  },
  300
);

/** Generates at once, and drops the generation that `processInput` scheduled. */
export const generateNow = async (
  textInput: string | undefined,
  injectionInput: string[][] | undefined,
  options: GenerationOptions = { pointsonly: true }
) => {
  processInput.cancel();
  startGeneration(textInput, injectionInput, options);
};

/** Drops the current generation, the scheduled one, and the results. */
export const clearGeneration = () => {
  processInput.cancel();
  dropGeneration({ type: 'clear' });
};

/**
 * Draws in the background the images that an older release did not draw. Each
 * belongs to its saved configuration, so it is kept also when a shared preview
 * or no configuration is open by then.
 */
const drawMissingImages = () => {
  if (!client) return;
  for (const { id, name, config } of upgradeStoredConfigs()) {
    if (id === loadGenerationConfigId) continue;
    console.log(`Triggering background preview generation for: ${name}`);
    const preview = client.request(
      { type: 'generate', inputConfig: config, options: { debug: true } },
      { requestIdPrefix: `background-preview-${id}-` }
    );
    void preview.response.then((answer) => {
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
};

/**
 * Generates, or schedules or drops a generation, if the change of the inputs
 * asks for it.
 */
export const updateGenerationInputs = (next: GenerationInputs) => {
  const triggers = generationTriggers(inputs, next);
  inputs = next;
  const { configInput, injectionInput, autoGen3D } = next;
  for (const trigger of triggers) {
    switch (trigger) {
      case 'generateOnLoad':
        loadGenerationConfigId = getConfigs().activeConfigId;
        generateNow(configInput, injectionInput, { pointsonly: false }).catch(
          reportFailedStart
        );
        break;
      case 'restart':
        dropGeneration({ type: 'cancel' });
        startWorker();
        if (configInput) {
          generateNow(configInput, injectionInput, {
            pointsonly: !autoGen3D,
          }).catch(reportFailedStart);
        }
        break;
      case 'schedule':
        processInput(configInput, injectionInput, { pointsonly: !autoGen3D });
        break;
      case 'cancel':
        processInput.cancel();
        break;
      case 'drawMissingImages':
        drawMissingImages();
        break;
    }
  }
};

/** Shows or hides the progress bar, while a page loads the file to generate. */
export const setGenerating = (isGenerating: boolean) => {
  dispatch({ type: 'setGenerating', isGenerating });
};

export const setResultsVersion = (resultsVersion: number) => {
  dispatch({ type: 'setResultsVersion', resultsVersion });
};

/** Terminates the workers, and forgets the generation and its results. */
export const disconnectGeneration = () => {
  processInput.cancel();
  handlers = null;
  inputs = null;
  loadGenerationConfigId = null;
  disposeClient();
  dropGeneration({ type: 'reset' });
  disposeJscadClient();
  hasJscadWorkerCrashed = false;
};

/**
 * Starts the workers, and reports the outcomes to `outcomeHandlers`, until the
 * returned function is called.
 */
export const connectGeneration = (outcomeHandlers: GenerationHandlers) => {
  handlers = outcomeHandlers;
  if (!client) startWorker();
  if (!jscadClient) startJscadWorker();
  return disconnectGeneration;
};
