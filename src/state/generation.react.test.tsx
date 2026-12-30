import { act, render } from '@testing-library/react';
import {
  ConfigContextProvider,
  useConfigContext,
} from '../context/ConfigContext';
import * as workerFactory from '../workers/workerFactory';
import { useGenerationMessages, useGenerationStatus } from './generation';

// The provider holds the request behind the state in a ref, and its worker
// handlers decide whether a reply still counts. Only a render reaches both.

const createFakeWorker = () => ({
  postMessage: vi.fn(),
  terminate: vi.fn(),
  onmessage: null as ((event: { data: unknown }) => void) | null,
  onerror: null as ((event: { message: string }) => void) | null,
});

const boardA = { demo: { svg: 'a' }, cases: { a: { jscad: 'a' } } };
const boardB = { demo: { svg: 'b' }, cases: { b: { jscad: 'b' } } };

let ergogenWorkers: ReturnType<typeof createFakeWorker>[];
let jscadWorker: ReturnType<typeof createFakeWorker>;
let current: ReturnType<typeof useEverything>;

const useEverything = () => ({
  ...useConfigContext()!,
  ...useGenerationStatus(),
  ...useGenerationMessages(),
});
const Probe = () => {
  current = useEverything();
  return null;
};

const requests = () =>
  ergogenWorkers.flatMap((worker) =>
    worker.postMessage.mock.calls.map(([message]) => message.requestId)
  );
const generate = (config: string) =>
  act(() => current.generateNow(config, [], { pointsonly: false }));
const autoGenerate = (config: string, pointsonly: boolean) =>
  act(() => {
    current.processInput(config, [], { pointsonly });
    current.processInput.flush();
  });
const reply = (requestId: string, results: object) =>
  act(() =>
    ergogenWorkers.at(-1)?.onmessage?.({
      data: { type: 'success', requestId, results, warnings: [] },
    })
  );
const replyWithStl = (call: number, results: object) =>
  act(() => {
    const configVersion =
      jscadWorker.postMessage.mock.calls[call]?.[0].configVersion;
    jscadWorker.onmessage?.({
      data: { type: 'success', configVersion, results },
    });
  });

describe('generation in the provider', () => {
  beforeEach(() => {
    localStorage.clear();
    ergogenWorkers = [];
    jscadWorker = createFakeWorker();
    vi.spyOn(workerFactory, 'createErgogenWorker').mockImplementation(() => {
      const worker = createFakeWorker();
      ergogenWorkers.push(worker);
      return worker as unknown as Worker;
    });
    vi.spyOn(workerFactory, 'createJscadWorker').mockImplementation(
      () => jscadWorker as unknown as Worker
    );
    render(
      <ConfigContextProvider>
        <Probe />
      </ConfigContextProvider>
    );
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('skips an automatic request that repeats the current one or a full one', async () => {
    await generate('a: 1');

    autoGenerate('a: 1', false);
    autoGenerate('a: 1', true);

    expect(requests()).toHaveLength(1);
    autoGenerate('b: 1', true);
    expect(requests()).toHaveLength(2);
  });

  it('drops a reply to a request older than the current one', async () => {
    await generate('a: 1');
    await generate('b: 1');

    reply(requests()[0], boardA);

    expect(current).toMatchObject({ isGenerating: true, results: null });
  });

  it('drops an STL conversion that a newer request superseded', async () => {
    await generate('a: 1');
    reply(requests()[0], boardA);
    await generate('b: 1');
    expect(current).toMatchObject({
      isGenerating: true,
      isJscadConverting: false,
    });

    replyWithStl(0, boardB);

    expect(current).toMatchObject({ isGenerating: true, results: boardA });
  });

  it('drops an STL conversion of an older version of the results', async () => {
    await generate('a: 1');
    reply(requests()[0], boardA);
    await generate('b: 1');
    reply(requests()[1], boardB);

    replyWithStl(0, boardA);

    expect(current).toMatchObject({ isJscadConverting: true, results: boardB });
  });

  it('ends the run when a worker crashes, and drops a late reply to it', async () => {
    await generate('a: 1');

    act(() => ergogenWorkers[0]?.onerror?.({ message: 'Crashed' }));
    reply(requests()[0], boardA);

    expect(current).toMatchObject({
      isGenerating: false,
      error: 'Crashed',
      results: null,
    });
  });

  it('drops the results and the request in flight when the results are cleared', async () => {
    await generate('a: 1');
    reply(requests()[0], boardA);
    await generate('b: 1');

    act(() => current.selectConfig(null));
    reply(requests()[1], boardB);

    expect(current).toMatchObject({ isGenerating: false, results: null });
  });
});
