// @vitest-environment node
import yaml from 'js-yaml';
import type { Mock } from 'vitest';
import {
  dispatchConfigs,
  getConfigs,
  resetConfigs,
} from '../configs/configsStore';
import { getNotifications, notify } from '../notifications/notificationStore';
import * as analytics from '../utils/analytics';
import * as workerFactory from '../workers/workerFactory';
import { isConverting, isGenerating } from './generationReducer';
import {
  clearGeneration,
  connectGeneration,
  disconnectGeneration,
  failConverter,
  finishConversion,
  getErgogenClient,
  getGeneration,
  restartGenerationWorker,
  setGenerating,
  setResultsVersion,
  startConversion,
  startGeneration,
  subscribeToGeneration,
} from './generationStore';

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
type Handlers = Parameters<typeof startGeneration>[3];
let handlers: { [Name in keyof Handlers]: Mock<Handlers[Name]> };

const workerAt = (index: number) => {
  const worker = workers.at(index);
  assert(worker, 'The store created no such worker');
  return worker;
};

/** Generates, and returns the ID of the request that the worker got. */
const generate = (
  text = TEXT,
  options: Partial<Parameters<typeof startGeneration>[2]> = {},
  injections?: string[][]
): string => {
  startGeneration(
    text,
    injections,
    { pointsonly: false, debug: false, ...options },
    handlers
  );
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

const messages = () =>
  getNotifications().map(({ source, message }) => [source, message]);

const imageOf = (id: string) =>
  getConfigs().configs.find((config) => config.id === id)?.previewSvg;

beforeEach(() => {
  workers = [];
  handlers = { onCompleted: vi.fn(), onFailed: vi.fn() };
  vi.spyOn(analytics, 'trackError').mockImplementation(() => {});
  vi.spyOn(workerFactory, 'createErgogenWorker').mockImplementation(() => {
    const worker = createFakeWorker();
    workers.push(worker);
    return worker as unknown as Worker;
  });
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
    connectGeneration();
    const requestId = generate(
      'pcbs: {b: {footprints: {f: {what: ceoloide/x}}}}',
      { debug: true }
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
    expect(handlers.onCompleted).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ isManual: false }),
      outputs,
      expect.any(Number)
    );
  });

  it('is timed without the parse of its text and the save of its image', async () => {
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
    expect(handlers.onCompleted).toHaveBeenCalledExactlyOnceWith(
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
    startGeneration(
      undefined,
      undefined,
      { pointsonly: false, debug: false },
      handlers
    );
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
    expect(handlers.onCompleted).toHaveBeenCalledTimes(1);
    expect(handlers.onFailed).not.toHaveBeenCalled();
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
    expect(handlers.onCompleted).toHaveBeenCalledTimes(1);
    expect(handlers.onFailed).toHaveBeenCalledExactlyOnceWith(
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
    expect(handlers.onFailed).toHaveBeenCalledExactlyOnceWith(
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
    expect(getErgogenClient()).toBeNull();
    expect(workerAt(0).terminate).toHaveBeenCalledTimes(1);
    expect(messages()).toEqual([['error', 'Ergogen worker error']]);
    expect(analytics.trackError).toHaveBeenCalledExactlyOnceWith(
      'Worker crash',
      false,
      'ergogen_worker',
      'GENERATION_WORKER_FAILED'
    );
    expect(handlers.onFailed).not.toHaveBeenCalled();

    await succeed(generate());
    expect(workers).toHaveLength(2);
    expect(getGeneration().results).toEqual(outputs);
    expect(messages()).toEqual([]);
  });

  it('reports that the browser cannot start one', () => {
    vi.mocked(workerFactory.createErgogenWorker).mockReturnValue(null);
    connectGeneration();

    startGeneration(
      TEXT,
      undefined,
      { pointsonly: false, debug: false },
      handlers
    );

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

    restartGenerationWorker();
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

  it('stops on a disconnect, which forgets the results', async () => {
    const disconnect = connectGeneration();
    await succeed(generate());
    generate();

    disconnect();
    await settle();

    expect(workerAt(0).terminate).toHaveBeenCalledTimes(1);
    expect(getGeneration()).toMatchObject({
      isWorkerReady: false,
      active: null,
      progress: 'none',
      results: null,
    });
    expect(handlers.onFailed).not.toHaveBeenCalled();
  });

  it('keeps the worker that a generation started before the connect', () => {
    generate();

    connectGeneration();

    expect(workers).toHaveLength(1);
  });
});

describe('an STL conversion', () => {
  /** Generates, and starts the conversion of the outputs. */
  const convert = async () => {
    connectGeneration();
    await succeed(generate());
    const { version } = getGeneration();
    const cancel = vi.fn();
    startConversion(version, cancel);
    return { version, cancel };
  };

  it('replaces the results when it ends', async () => {
    const { version } = await convert();
    expect(isConverting(getGeneration())).toBe(true);
    const stlOutputs = { cases: {} };

    finishConversion(version, stlOutputs);

    expect(getGeneration()).toMatchObject({
      results: stlOutputs,
      resultsVersion: 2,
      progress: 'none',
    });
  });

  it.each([
    ['a new generation', () => generate()],
    ['a clear', clearGeneration],
    [
      'a crash of the Ergogen worker',
      () => workerAt(0).onerror({ message: '' }),
    ],
  ])(
    'is cancelled once by %s, and its late answer ignored (G-2)',
    async (_, end) => {
      const { version, cancel } = await convert();

      end();
      const before = getGeneration();
      finishConversion(version, { cases: {} });
      clearGeneration();

      expect(cancel).toHaveBeenCalledTimes(1);
      expect(isConverting(before)).toBe(false);
      expect(before.results).not.toEqual({ cases: {} });
      expect(getGeneration().resultsVersion).toBe(1);
    }
  );

  it('ends when the STL worker crashes', async () => {
    await convert();

    failConverter();

    expect(getGeneration()).toMatchObject({
      progress: 'none',
      results: outputs,
    });
  });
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
