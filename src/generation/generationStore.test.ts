// @vitest-environment node
import yaml from 'js-yaml';
import type { Mock } from 'vitest';
import {
  dispatchConfigs,
  getConfigs,
  resetConfigs,
} from '../configs/configsStore';
import { getNotifications, notify } from '../notifications/notificationStore';
import { getSetting, setSetting } from '../settings/settingsStore';
import * as analytics from '../utils/analytics';
import * as workerFactory from '../workers/workerFactory';
import * as generationAnalytics from './generationAnalytics';
import { isConverting, isGenerating } from './generationReducer';
import {
  clearGeneration,
  connectGeneration,
  disconnectGeneration,
  generateNow,
  getGeneration,
  processInput,
  setGenerating,
  setResultsVersion,
  subscribeToGeneration,
  updateGenerationInputs,
} from './generationStore';
import type { GenerationInputs } from './generationTriggers';

const TEXT = 'points: {}';
const outputs = {
  points: { a: 1 },
  demo: { svg: '<svg width="1mm" height="2mm" stroke="#000"></svg>' },
};

const createFakeWorker = () => ({
  postMessage: vi.fn(),
  terminate: vi.fn(),
  onmessage: (_event: { data: unknown }) => {},
  onerror: (_event: { message: string }) => {},
});

const storage = new Map<string, string>();
let workers: ReturnType<typeof createFakeWorker>[];
let stlWorkers: ReturnType<typeof createFakeWorker>[];
let reportCompleted: Mock<typeof generationAnalytics.reportCompleted>;
let reportFailed: Mock<typeof generationAnalytics.reportFailed>;

const workerAt = (index: number) => {
  const worker = workers.at(index);
  assert(worker, 'The store created no such worker');
  return worker;
};

/** Generates, and returns the ID of the request that the worker got. */
const generate = (
  text = TEXT,
  options: Partial<Parameters<typeof generateNow>[2]> = {}
): string => {
  void generateNow(text, undefined, { pointsonly: false, ...options });
  return workerAt(-1).postMessage.mock.lastCall?.[0].requestId;
};

/** Lets the promise callbacks of an answer run. */
const settle = () => new Promise((resolve) => setImmediate(resolve));

const reply = (requestId: string, answer: object) => {
  workerAt(-1).onmessage({ data: { requestId, ...answer } });
  return settle();
};

const succeed = (requestId: string, results: unknown = outputs) =>
  reply(requestId, { type: 'success', warnings: [], results });

const stlWorkerAt = (index: number) => {
  const worker = stlWorkers.at(index);
  assert(worker, 'The store created no such STL worker');
  return worker;
};

/** Answers the conversion of the generation `configVersion`. */
const replyWithStl = (configVersion: number, answer: object) => {
  stlWorkerAt(-1).onmessage({ data: { configVersion, ...answer } });
  return settle();
};

/** Changes the inputs of an app that opened with the configuration `a`. */
const update = (change: Partial<GenerationInputs> = {}) => {
  updateGenerationInputs({
    configInput: 'text of a',
    injectionInput: undefined,
    autoGen: true,
    autoGen3D: true,
    debug: false,
    showSettings: false,
    isConfigLoading: false,
    generatesOnLoad: false,
    isWorkerReady: false,
    ...change,
  });
};

const closeSettings = (change: Partial<GenerationInputs> = {}) => {
  update({ ...change, showSettings: true });
  update(change);
};

/** The IDs of the requests that a worker got. */
const requestIds = (index = -1): string[] =>
  workerAt(index).postMessage.mock.calls.map(([{ requestId }]) => requestId);

const messages = () =>
  getNotifications().map(({ source, message }) => [source, message]);

const imageOf = (id: string) =>
  getConfigs().configs.find((config) => config.id === id)?.previewSvg;

beforeEach(() => {
  workers = [];
  stlWorkers = [];
  reportCompleted = vi
    .spyOn(generationAnalytics, 'reportCompleted')
    .mockImplementation(() => {});
  reportFailed = vi
    .spyOn(generationAnalytics, 'reportFailed')
    .mockImplementation(() => {});
  vi.spyOn(analytics, 'trackError').mockImplementation(() => {});
  vi.spyOn(workerFactory, 'createErgogenWorker').mockImplementation(() => {
    const worker = createFakeWorker();
    workers.push(worker);
    return worker as unknown as Worker;
  });
  vi.spyOn(workerFactory, 'createJscadWorker').mockImplementation(() => {
    const worker = createFakeWorker();
    stlWorkers.push(worker);
    return worker as unknown as Worker;
  });
  vi.stubGlobal('window', Object.assign(new EventTarget(), { navigator }));
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
    removeItem: (key: string) => storage.delete(key),
  });
  const saved = (id: string) => ({ id, name: id, config: `text of ${id}` });
  storage.set(
    'ergogen:multi-config',
    JSON.stringify({
      version: 2,
      activeConfigId: 'a',
      configs: [saved('a'), saved('b')],
    })
  );
});

afterEach(() => {
  disconnectGeneration();
  resetConfigs();
  storage.clear();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('a request', () => {
  it('sends the configuration, and shows its outputs and its warnings', async () => {
    setSetting('debug', true);
    connectGeneration();
    const requestId = generate(
      'pcbs: {b: {footprints: {f: {what: ceoloide/x}}}}'
    );
    expect(isGenerating(getGeneration())).toBe(true);

    await reply(requestId, {
      type: 'success',
      warnings: ['engine warning'],
      results: outputs,
    });

    expect(requestId).toMatch(/^ergogen-generate-/);
    expect(workerAt(0).postMessage).toHaveBeenCalledExactlyOnceWith({
      type: 'generate',
      requestId,
      inputConfig: {
        pcbs: { b: { footprints: { f: { what: 'ceoloide/x' } } } },
      },
      injectionInput: undefined,
      options: { debug: true },
    });
    expect(getGeneration()).toMatchObject({
      results: outputs,
      resultsVersion: 1,
      progress: 'none',
    });
    expect(messages()).toEqual([
      ['deprecationWarning', expect.stringContaining('KiCad 5 is deprecated')],
      ['deprecationWarning', 'engine warning'],
    ]);
    expect(reportCompleted).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ isManual: false }),
      outputs,
      expect.any(Number)
    );
  });

  it('is timed without the parse of its text and the save of its image', async () => {
    getSetting('debug'); // The first read stores the defaults.
    let now = 1000;
    vi.spyOn(performance, 'now').mockImplementation(() => now);
    const { load } = yaml;
    vi.spyOn(yaml, 'load').mockImplementation((text) => {
      now += 20;
      return load(text);
    });
    vi.spyOn(localStorage, 'setItem').mockImplementation(() => {
      now += 50;
    });
    connectGeneration();

    const requestId = generate();
    now += 300;
    await succeed(requestId);

    expect(now).toBe(1370);
    expect(reportCompleted).toHaveBeenCalledExactlyOnceWith(
      expect.anything(),
      outputs,
      300
    );
  });

  it('names a manual generation, and replaces what the last one reported', () => {
    connectGeneration();
    notify('error', 'old error');

    const requestId = generate(TEXT, { isManual: true });

    expect(requestId).toMatch(/^ergogen-manual-/);
    expect(messages()).toEqual([]);
  });

  it('uses the text in the editor for the saved text of it', () => {
    connectGeneration();
    dispatchConfigs({
      type: 'updateRealtimeConfigInput',
      config: 'units: {typed: 1}',
    });

    generate('text of a');

    expect(workerAt(0).postMessage.mock.lastCall?.[0].inputConfig).toEqual({
      units: { typed: 1 },
    });
  });

  it.each([
    ['JSON that is not YAML', '{"units": 1, "units": 2}', { units: 2 }],
    ['text that is neither as it is', 'a: b: c', 'a: b: c'],
  ])('sends %s', (_, text, inputConfig) => {
    connectGeneration();

    generate(text);

    expect(workerAt(0).postMessage.mock.lastCall?.[0]).toMatchObject({
      inputConfig,
    });
  });

  it('is not sent without a text, or when it repeats the current one', async () => {
    connectGeneration();
    dispatchConfigs({ type: 'selectConfig', id: null });
    void generateNow(undefined, undefined);
    expect(workerAt(0).postMessage).not.toHaveBeenCalled();

    const requestId = generate();
    generate(TEXT, { skipIfCurrent: true });
    await succeed(requestId);
    generate(TEXT, { skipIfCurrent: true, pointsonly: true });
    expect(workerAt(0).postMessage).toHaveBeenCalledTimes(1);

    generate();
    expect(workerAt(0).postMessage).toHaveBeenCalledTimes(2);
  });

  it('changes nothing with a late answer (G-1)', async () => {
    connectGeneration();
    const first = generate('units: {a: 1}');
    const second = generate('units: {b: 1}');

    await succeed(second);
    const before = getGeneration();
    await succeed(first, { points: { late: 1 } });
    await reply(first, {
      type: 'error',
      error: 'late',
      code: 'CONFIG_INVALID',
    });

    expect(getGeneration()).toBe(before);
    expect(messages()).toEqual([]);
    expect(reportCompleted).toHaveBeenCalledTimes(1);
    expect(reportFailed).not.toHaveBeenCalled();
  });

  it('keeps the last results when it fails or has none', async () => {
    connectGeneration();
    await succeed(generate());

    await succeed(generate(), null);
    await reply(generate(), {
      type: 'error',
      error: 'bad key',
      code: 'CONFIG_INVALID',
    });

    expect(getGeneration()).toMatchObject({
      results: outputs,
      resultsVersion: 1,
      progress: 'none',
    });
    expect(messages()).toEqual([['error', 'bad key']]);
    expect(analytics.trackError).toHaveBeenCalledExactlyOnceWith(
      'bad key',
      false,
      'ergogen_worker',
      'CONFIG_INVALID'
    );
    expect(reportCompleted).toHaveBeenCalledTimes(1);
    expect(reportFailed).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ version: 3 }),
      'CONFIG_INVALID'
    );
  });

  it('fails when the browser cannot copy it to the worker', async () => {
    connectGeneration();
    workerAt(0).postMessage.mockImplementationOnce(() => {
      throw new Error('no copy');
    });

    generate();
    await settle();

    expect(isGenerating(getGeneration())).toBe(false);
    expect(messages()).toEqual([['error', 'Error: no copy']]);
    expect(reportFailed).toHaveBeenCalledExactlyOnceWith(
      expect.anything(),
      'UNCLASSIFIED'
    );
  });
});

describe('the image of a configuration (G-6)', () => {
  it('belongs to the configuration that was open at the start', async () => {
    connectGeneration();
    const requestId = generate();
    dispatchConfigs({ type: 'selectConfig', id: 'b' });

    await succeed(requestId);

    expect(imageOf('a')).toBe(
      '<svg style="background-color: rgb(51,51,51);" width="284px" height="134px" stroke="#AAA"></svg>'
    );
    expect(imageOf('b')).toBeUndefined();
  });

  it('stays when a shared preview generates', async () => {
    connectGeneration();
    dispatchConfigs({ type: 'loadPreview', config: 'shared text' });

    await succeed(generate());

    expect([imageOf('a'), imageOf('b')]).toEqual([undefined, undefined]);
  });
});

describe('the worker', () => {
  it('ends the generation when it crashes, and the next one starts another (G-4)', async () => {
    connectGeneration();
    generate();
    workerAt(0).onerror({ message: '' });
    await settle();

    expect(getGeneration()).toMatchObject({
      isWorkerReady: false,
      active: null,
      progress: 'none',
    });
    expect(workerAt(0).terminate).toHaveBeenCalledTimes(1);
    expect(messages()).toEqual([['error', 'Ergogen worker error']]);
    expect(analytics.trackError).toHaveBeenCalledExactlyOnceWith(
      'Worker crash',
      false,
      'ergogen_worker',
      'GENERATION_WORKER_FAILED'
    );
    expect(reportFailed).not.toHaveBeenCalled();

    await succeed(generate());
    expect(workers).toHaveLength(2);
    expect(getGeneration().results).toEqual(outputs);
    expect(messages()).toEqual([]);
  });

  it('reports that the browser cannot start one', () => {
    vi.mocked(workerFactory.createErgogenWorker).mockReturnValue(null);
    connectGeneration();

    void generateNow(TEXT, undefined);

    expect(isGenerating(getGeneration())).toBe(false);
    expect(messages()).toEqual([
      ['error', 'Worker not available for processing request.'],
    ]);
    expect(analytics.trackError).toHaveBeenLastCalledWith(
      'The browser cannot start a worker',
      false,
      'ergogen_worker',
      'GENERATION_WORKER_FAILED'
    );
  });

  it('is replaced on a restart, which drops the generation and keeps the results', async () => {
    connectGeneration();
    await succeed(generate());
    generate();

    closeSettings({ configInput: '' });
    await settle();

    expect(workers).toHaveLength(2);
    expect(workerAt(0).terminate).toHaveBeenCalledTimes(1);
    expect(getGeneration()).toMatchObject({
      isWorkerReady: true,
      active: null,
      progress: 'none',
      results: outputs,
    });
    expect(messages()).toEqual([]);
  });

  it('stops with the STL worker on a disconnect, which forgets the results', async () => {
    const disconnect = connectGeneration();
    await succeed(generate());
    generate();

    disconnect();
    await settle();

    expect(workerAt(0).terminate).toHaveBeenCalledTimes(1);
    expect(stlWorkerAt(0).terminate).toHaveBeenCalledTimes(1);
    expect(getGeneration()).toMatchObject({
      isWorkerReady: false,
      active: null,
      progress: 'none',
      results: null,
    });
    expect(reportFailed).not.toHaveBeenCalled();
  });

  it.each([
    ['the page closes', () => window.dispatchEvent(new Event('pagehide'))],
    ['the app disconnects', disconnectGeneration],
  ])('sends the outcome that waits when %s', async (_, leave) => {
    const trackEvent = vi
      .spyOn(analytics, 'trackEvent')
      .mockImplementation(() => {});
    reportFailed.mockRestore();
    connectGeneration();
    await reply(generate(), {
      type: 'error',
      error: 'bad key',
      code: 'CONFIG_INVALID',
    });
    expect(trackEvent).not.toHaveBeenCalled();

    leave();

    expect(trackEvent).toHaveBeenCalledExactlyOnceWith(
      'generation_failed',
      expect.objectContaining({ error_code: 'CONFIG_INVALID', trigger: 'auto' })
    );
  });

  it('keeps the worker that a generation started before the connect', () => {
    generate();

    connectGeneration();

    expect(workers).toHaveLength(1);
  });
});

describe('an STL conversion', () => {
  const caseOutputs = () => ({
    cases: { a: { jscad: 'code', stl: 'old' }, b: { stl: 'kept' } },
  });
  const stlOutputs = { cases: { a: { jscad: 'code', stl: 'solid' } } };

  /** Generates outputs with cases, and returns the version of them. */
  const convert = async () => {
    connectGeneration();
    await succeed(generate(), caseOutputs());
    return getGeneration().version;
  };

  it('sends the cases without their old STL, and shows the answer', async () => {
    const version = await convert();

    expect(isConverting(getGeneration())).toBe(true);
    expect(stlWorkerAt(0).postMessage).toHaveBeenCalledExactlyOnceWith({
      type: 'batch_jscad_to_stl',
      results: { cases: { a: { jscad: 'code' }, b: { stl: 'kept' } } },
      configVersion: version,
    });

    await replyWithStl(version, { type: 'success', results: stlOutputs });
    expect(getGeneration()).toMatchObject({
      results: stlOutputs,
      resultsVersion: 2,
      progress: 'none',
    });
  });

  it.each([
    ['the preview is off', false, caseOutputs()],
    ['the outputs have no cases', true, outputs],
    ['the list of cases is empty', true, { cases: {} }],
  ])('does not start when %s', async (_, stlPreview, results) => {
    setSetting('stlPreview', stlPreview);
    connectGeneration();

    await succeed(generate(), results);

    expect(stlWorkerAt(0).postMessage).not.toHaveBeenCalled();
    expect(isGenerating(getGeneration())).toBe(false);
  });

  it('ends without results when it fails', async () => {
    const version = await convert();
    const before = getGeneration();

    await replyWithStl(version, { type: 'error', error: 'out of memory' });

    expect(getGeneration()).toEqual({ ...before, progress: 'none' });
    expect(analytics.trackError).toHaveBeenCalledExactlyOnceWith(
      'out of memory',
      false,
      'jscad_worker',
      'STL_CONVERSION_FAILED'
    );
  });

  it('ends without results when the browser cannot copy the cases', async () => {
    connectGeneration();
    stlWorkerAt(0).postMessage.mockImplementationOnce(() => {
      throw new Error('no copy');
    });

    await succeed(generate(), caseOutputs());

    expect(getGeneration()).toMatchObject({
      results: { cases: { a: { jscad: 'code' } } },
      resultsVersion: 1,
      progress: 'none',
    });
    expect(analytics.trackError).toHaveBeenCalledExactlyOnceWith(
      'Error: no copy',
      false,
      'jscad_worker',
      'STL_CONVERSION_FAILED'
    );
  });

  it.each([
    ['a new generation', () => generate()],
    ['a clear', clearGeneration],
    [
      'a crash of the Ergogen worker',
      () => workerAt(0).onerror({ message: '' }),
    ],
  ])('is dropped by %s, with its late answer (G-2)', async (_, end) => {
    const version = await convert();

    end();
    const before = getGeneration();
    vi.mocked(analytics.trackError).mockClear();
    await replyWithStl(version, { type: 'success', results: stlOutputs });
    await replyWithStl(version, { type: 'error', error: 'late' });

    expect(isConverting(before)).toBe(false);
    expect(getGeneration()).toBe(before);
    expect(analytics.trackError).not.toHaveBeenCalled();
  });

  it('does not start for outputs that a newer generation replaced (G-1)', async () => {
    connectGeneration();
    let newer = '';
    reportCompleted.mockImplementationOnce(() => {
      newer = generate('units: {newer: 1}');
    });

    await succeed(generate(), caseOutputs());
    expect(stlWorkerAt(0).postMessage).not.toHaveBeenCalled();
    expect(isGenerating(getGeneration())).toBe(true);

    await succeed(newer);
    expect(getGeneration()).toMatchObject({
      results: outputs,
      progress: 'none',
    });
  });

  it('ends when the STL worker crashes, and the next one starts another (G-4)', async () => {
    await convert();
    const before = getGeneration();
    stlWorkerAt(0).onerror({ message: '' });
    await settle();

    expect(getGeneration()).toEqual({ ...before, progress: 'none' });
    expect(stlWorkerAt(0).terminate).toHaveBeenCalledTimes(1);
    expect(analytics.trackError).toHaveBeenCalledExactlyOnceWith(
      'Worker crash',
      false,
      'jscad_worker',
      'STL_WORKER_FAILED'
    );
    expect(stlWorkers).toHaveLength(1);

    await succeed(generate(), caseOutputs());
    expect(stlWorkers).toHaveLength(2);
    await replyWithStl(getGeneration().version, {
      type: 'success',
      results: stlOutputs,
    });
    expect(getGeneration().results).toEqual(stlOutputs);
  });

  it('is left out when the browser cannot start its worker, which is reported once', async () => {
    vi.mocked(workerFactory.createJscadWorker).mockReturnValue(null);

    await convert();
    await succeed(generate(), caseOutputs());

    expect(isGenerating(getGeneration())).toBe(false);
    expect(analytics.trackError).toHaveBeenCalledExactlyOnceWith(
      'The browser cannot start a worker',
      false,
      'jscad_worker',
      'STL_WORKER_FAILED'
    );
  });

  it('keeps its worker when the Ergogen worker restarts', () => {
    connectGeneration();

    closeSettings();

    expect(stlWorkers).toHaveLength(1);
    expect(stlWorkerAt(0).terminate).not.toHaveBeenCalled();
  });
});

describe('the images that an older release did not draw', () => {
  const openOlderStorage = () => {
    storage.set(
      'ergogen:multi-config',
      (storage.get('ergogen:multi-config') ?? '').replace(
        '"version":2',
        '"version":1'
      )
    );
    vi.spyOn(console, 'log').mockImplementation(() => {});
  };

  /**
   * Opens the app with `a`, which draws the image of `b`, and returns the ID of
   * the request for it.
   */
  const drawImageOfB = (): string => {
    openOlderStorage();
    connectGeneration();
    update({ generatesOnLoad: true });
    update({ generatesOnLoad: true, isWorkerReady: true });
    expect(requestIds()).toEqual([
      expect.stringMatching(/^ergogen-generate-/),
      expect.stringMatching(/^background-preview-b-/),
    ]);
    expect(workerAt(0).postMessage).toHaveBeenLastCalledWith({
      type: 'generate',
      requestId: expect.any(String),
      inputConfig: 'text of b',
      options: { debug: true },
    });
    return requestIds()[1] ?? '';
  };

  it('are drawn once beside a generation, which they do not change (G-6)', async () => {
    const requestId = drawImageOfB();
    const before = getGeneration();

    await succeed(requestId, { ...outputs, cases: { a: { jscad: 'code' } } });
    update({ isWorkerReady: false });
    update({ isWorkerReady: true });

    expect(imageOf('a')).toBeUndefined();
    expect(imageOf('b')).toContain('width="284px"');
    expect(getGeneration()).toBe(before);
    expect(stlWorkerAt(0).postMessage).not.toHaveBeenCalled();
    expect(workerAt(0).postMessage).toHaveBeenCalledTimes(2);
  });

  it('stay missing when they fail, which the user does not see', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const requestId = drawImageOfB();
    const before = getGeneration();

    await reply(requestId, { type: 'error', error: 'bad key' });

    expect(warn).toHaveBeenCalledExactlyOnceWith(
      'Background generation failed for config b:',
      'bad key'
    );
    expect(imageOf('b')).toBeUndefined();
    expect(getGeneration()).toBe(before);
    expect(messages()).toEqual([]);
    expect(analytics.trackError).not.toHaveBeenCalled();
  });

  it('stay missing when the worker stops first', async () => {
    drawImageOfB();

    disconnectGeneration();
    await settle();

    expect(imageOf('b')).toBeUndefined();
  });

  it('wait for the next worker when the last one stopped', () => {
    openOlderStorage();
    connectGeneration();
    workerAt(0).onerror({ message: '' });

    update({ isWorkerReady: true });

    expect(workerAt(0).postMessage).not.toHaveBeenCalled();
    expect(storage.get('ergogen:multi-config')).toContain('"version":1');
  });
});

describe('a generation that starts on its own', () => {
  const PAUSE_MS = 300;

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] });
    connectGeneration();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  const edit = (configInput: string) => {
    dispatchConfigs({ type: 'setConfigInput', config: configInput });
    update({ configInput });
  };

  const sentConfigs = () =>
    workerAt(-1).postMessage.mock.calls.map(([{ inputConfig }]) => inputConfig);

  it('waits for a pause in the edits, and takes the last one', () => {
    edit('units: {a: 1}');
    vi.advanceTimersByTime(PAUSE_MS - 1);
    edit('units: {b: 1}');
    vi.advanceTimersByTime(PAUSE_MS - 1);
    expect(sentConfigs()).toEqual([]);

    vi.advanceTimersByTime(1);

    expect(sentConfigs()).toEqual([{ units: { b: 1 } }]);
  });

  it('generates once when the app opens, also after the pause', () => {
    update({ generatesOnLoad: true });
    expect(requestIds()).toHaveLength(1);

    vi.advanceTimersByTime(PAUSE_MS);

    expect(requestIds()).toHaveLength(1);
  });

  it.each([
    ['Generate', () => generate('units: {now: 1}'), 1],
    ['a clear', clearGeneration, 0],
    ['the settings that open', () => update({ showSettings: true }), 0],
    ['auto-generation that turns off', () => update({ autoGen: false }), 0],
  ])('is dropped by %s (G-5)', (_, drop, requestCount) => {
    update();

    drop();
    vi.advanceTimersByTime(PAUSE_MS);

    expect(requestIds()).toHaveLength(requestCount);
  });

  it('is dropped by a disconnect, also for the next connect', () => {
    update();

    disconnectGeneration();
    connectGeneration();
    vi.advanceTimersByTime(PAUSE_MS);

    expect(workers.flatMap((_, index) => requestIds(index))).toEqual([]);
  });

  it('starts once with a new worker when the settings close (G-5)', () => {
    update({ showSettings: true, autoGen3D: false });
    update({ autoGen3D: false });
    vi.advanceTimersByTime(PAUSE_MS);

    expect(workers).toHaveLength(2);
    expect(requestIds(0)).toEqual([]);
    expect(requestIds(1)).toHaveLength(1);
  });

  it('leaves the error of a worker that failed to load', () => {
    update();
    workerAt(0).onerror({ message: 'no script' });

    vi.advanceTimersByTime(PAUSE_MS);

    expect(workers).toHaveLength(1);
    expect(messages()).toEqual([['error', 'no script']]);
  });

  it('shows why it could not start', () => {
    const failure = new Error('no request');
    vi.spyOn(performance, 'now').mockImplementation(() => {
      throw failure;
    });

    processInput(TEXT, undefined);
    vi.advanceTimersByTime(PAUSE_MS);

    expect(messages()).toEqual([
      ['error', expect.stringContaining('Failed to generate')],
    ]);
    expect(analytics.trackError).toHaveBeenCalledExactlyOnceWith(
      failure,
      false,
      'unhandled_rejection'
    );
  });
});

it('stores the injections only when they change', () => {
  const setItem = vi.spyOn(localStorage, 'setItem');
  const savedInjections = () =>
    setItem.mock.calls.filter(([key]) => key === 'ergogen:injection');
  const injectionInput = [['footprint', 'a', 'code']];

  update({ injectionInput });
  update({ injectionInput, showSettings: true });
  expect(savedInjections()).toEqual([
    ['ergogen:injection', JSON.stringify(injectionInput)],
  ]);

  update({ injectionInput: [], showSettings: true });
  expect(savedInjections()).toHaveLength(2);
});

it('tells its listeners about a change only', () => {
  const listener = vi.fn();
  const unsubscribe = subscribeToGeneration(listener);

  setGenerating(true);
  setGenerating(true);
  setResultsVersion(3);
  unsubscribe();
  setGenerating(false);

  expect(listener).toHaveBeenCalledTimes(2);
  expect(getGeneration()).toMatchObject({
    progress: 'none',
    resultsVersion: 3,
  });
});
