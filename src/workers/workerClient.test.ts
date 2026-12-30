// @vitest-environment node
import { getEventListeners } from 'node:events';
import { assert } from 'vitest';
import {
  createVersionedWorkerClient,
  createWorkerClient,
} from './workerClient';

type TestRequest = { type: 'double'; value: number; requestId: string };
type TestResponse =
  | { type: 'success'; result: number; requestId: string }
  | { type: 'error'; error: string; requestId: string };

/** A fake worker, which answers only when a test makes it. */
const createFakeWorker = <Message>() => ({
  postMessage: vi.fn<(message: Message) => void>(),
  terminate: vi.fn<() => void>(),
  onmessage: null as ((event: { data: unknown }) => void) | null,
  onerror: null as ((event: { message: string }) => void) | null,
});

/** A client of a fake worker. */
const setup = () => {
  const worker = createFakeWorker<TestRequest>();
  const onCrash = vi.fn<(message: string) => void>();
  const client = createWorkerClient<TestRequest, TestResponse>(
    worker as unknown as Worker,
    'test-double-',
    onCrash
  );
  return {
    client,
    onCrash,
    worker,
    /** The ID of the request that the worker got at `index`. */
    requestIdAt: (index: number): string => {
      const [message] = worker.postMessage.mock.calls.at(index) ?? [];
      assert(message, `The worker got no request ${index}`);
      return message.requestId;
    },
    reply: (data: object) => worker.onmessage?.({ data }),
    crash: (message: string) => worker.onerror?.({ message }),
  };
};

describe('createWorkerClient', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('posts the request with a prefixed ID and resolves with its answer', async () => {
    // Arrange
    const { client, worker, requestIdAt, reply } = setup();

    // Act
    const { response } = client.request({ type: 'double', value: 2 });
    const answer = {
      type: 'success',
      result: 4,
      requestId: requestIdAt(0),
    };
    reply(answer);

    // Assert
    expect(worker.postMessage).toHaveBeenCalledExactlyOnceWith({
      type: 'double',
      value: 2,
      requestId: expect.stringMatching(/^test-double-/),
    });
    await expect(response).resolves.toEqual(answer);
    expect(worker.terminate).not.toHaveBeenCalled();
  });

  it('replaces the ID prefix for a request that gives its own', async () => {
    // Arrange
    const { client, requestIdAt, reply } = setup();

    // Act
    const { response } = client.request(
      { type: 'double', value: 2 },
      { requestIdPrefix: 'test-manual-' }
    );
    reply({ type: 'success', result: 4, requestId: requestIdAt(0) });

    // Assert
    expect(requestIdAt(0)).toMatch(/^test-manual-/);
    await expect(response).resolves.toMatchObject({ result: 4 });
  });

  it('resolves with an answer that reports an error', async () => {
    // Arrange
    const { client, requestIdAt, reply } = setup();
    const { response } = client.request({ type: 'double', value: 2 });

    // Act
    const answer = {
      type: 'error',
      error: 'Not a number',
      requestId: requestIdAt(0),
    };
    reply(answer);

    // Assert
    await expect(response).resolves.toEqual(answer);
  });

  it('matches answers that arrive out of order to their requests', async () => {
    // Arrange
    const { client, requestIdAt, reply } = setup();
    const first = client.request({ type: 'double', value: 1 });
    const second = client.request({ type: 'double', value: 2 });

    // Act
    reply({ type: 'success', result: 4, requestId: requestIdAt(1) });
    reply({ type: 'success', result: 2, requestId: requestIdAt(0) });

    // Assert
    await expect(first.response).resolves.toMatchObject({ result: 2 });
    await expect(second.response).resolves.toMatchObject({ result: 4 });
  });

  it('ignores answers to a cancelled or unknown request', async () => {
    // Arrange
    const { client, requestIdAt, reply } = setup();
    const cancelled = client.request({ type: 'double', value: 1 });
    const current = client.request({ type: 'double', value: 2 });

    // Act
    cancelled.cancel();
    reply({ type: 'success', result: 2, requestId: requestIdAt(0) });
    reply({ type: 'success', result: 99, requestId: 'test-double-unknown' });
    reply({ type: 'success', result: 98 });
    reply({ type: 'success', result: 4, requestId: requestIdAt(1) });

    // Assert
    await expect(cancelled.response).rejects.toMatchObject({
      name: 'WorkerRequestError',
      reason: 'cancelled',
    });
    await expect(current.response).resolves.toMatchObject({ result: 4 });
  });

  it('answers every pending request with an error that names no request', async () => {
    // Arrange
    const { client, reply } = setup();
    const first = client.request({ type: 'double', value: 1 });
    const second = client.request({ type: 'double', value: 2 });

    // Act
    const failure = { type: 'error', error: 'The worker failed to start' };
    reply(failure);

    // Assert
    await expect(first.response).resolves.toEqual(failure);
    await expect(second.response).resolves.toEqual(failure);
  });

  it('rejects a request that times out and ignores its late answer', async () => {
    // Arrange
    const timer = new AbortController();
    const timeout = vi
      .spyOn(AbortSignal, 'timeout')
      .mockReturnValue(timer.signal);
    const { client, requestIdAt, reply } = setup();
    const slow = client.request(
      { type: 'double', value: 1 },
      { timeoutMs: 5000 }
    );
    const patient = client.request({ type: 'double', value: 2 });

    // Act
    timer.abort();
    reply({ type: 'success', result: 2, requestId: requestIdAt(0) });
    reply({ type: 'success', result: 4, requestId: requestIdAt(1) });

    // Assert
    expect(timeout).toHaveBeenCalledExactlyOnceWith(5000);
    await expect(slow.response).rejects.toMatchObject({
      name: 'WorkerRequestError',
      reason: 'timeout',
    });
    await expect(patient.response).resolves.toMatchObject({ result: 4 });
  });

  it.each(['answered', 'cancelled', 'disposed'])(
    'stops listening for the timeout when a request is %s',
    async (outcome) => {
      // Arrange
      const { signal } = new AbortController();
      vi.spyOn(AbortSignal, 'timeout').mockReturnValue(signal);
      const { client, requestIdAt, reply } = setup();
      const { response, cancel } = client.request(
        { type: 'double', value: 1 },
        { timeoutMs: 5000 }
      );
      const listenersWhilePending = getEventListeners(signal, 'abort');

      // Act
      if (outcome === 'answered') {
        reply({ type: 'success', result: 2, requestId: requestIdAt(0) });
      } else if (outcome === 'cancelled') {
        cancel();
      } else {
        client.dispose();
      }
      await Promise.allSettled([response]);

      // Assert
      expect(listenersWhilePending).toHaveLength(1);
      expect(getEventListeners(signal, 'abort')).toHaveLength(0);
    }
  );

  it.each([
    ['Script error', 'Script error'],
    ['', 'Worker crash'],
  ])(
    'rejects every pending request when the worker crashes with "%s"',
    async (eventMessage, message) => {
      // Arrange
      const { client, crash } = setup();
      const first = client.request({ type: 'double', value: 1 });
      const second = client.request({ type: 'double', value: 2 });

      // Act
      crash(eventMessage);

      // Assert
      const failure = { reason: 'crashed', message };
      await expect(first.response).rejects.toMatchObject(failure);
      await expect(second.response).rejects.toMatchObject(failure);
    }
  );

  it('reports a crash while no request is pending', () => {
    // Arrange
    const { onCrash, crash } = setup();

    // Act
    crash('The script did not load');

    // Assert
    expect(onCrash).toHaveBeenCalledExactlyOnceWith('The script did not load');
  });

  it('reports no crash of a disposed worker', () => {
    // Arrange
    const { client, onCrash, crash } = setup();
    client.dispose();

    // Act
    crash('Script error');

    // Assert
    expect(onCrash).not.toHaveBeenCalled();
  });

  it('rejects with the error of a message that cannot be posted', async () => {
    // Arrange
    const { client, worker } = setup();
    const error = new Error('could not be cloned');
    worker.postMessage.mockImplementation(() => {
      throw error;
    });

    // Act
    const { response } = client.request({ type: 'double', value: 1 });

    // Assert
    await expect(response).rejects.toBe(error);
  });

  it('terminates the worker and cancels its requests when disposed', async () => {
    // Arrange
    const { client, worker } = setup();
    const pending = client.request({ type: 'double', value: 1 });

    // Act
    client.dispose();
    const late = client.request({ type: 'double', value: 2 });

    // Assert
    expect(worker.terminate).toHaveBeenCalledOnce();
    expect(worker.postMessage).toHaveBeenCalledOnce();
    await expect(pending.response).rejects.toMatchObject({
      reason: 'cancelled',
    });
    await expect(late.response).rejects.toMatchObject({ reason: 'cancelled' });
  });
});

describe('createVersionedWorkerClient', () => {
  type VersionedRequest = {
    type: 'double';
    value: number;
    configVersion: number;
  };
  type VersionedResponse = {
    type: 'success' | 'error';
    result?: number;
    error?: string;
    configVersion: number;
  };

  const setupVersioned = () => {
    const worker = createFakeWorker<VersionedRequest>();
    const client = createVersionedWorkerClient<
      VersionedRequest,
      VersionedResponse
    >(worker as unknown as Worker);
    const first = client.request({ type: 'double', value: 1 });
    const second = client.request({ type: 'double', value: 2 });
    const versions = worker.postMessage.mock.calls.map(
      ([{ configVersion }]) => configVersion
    );
    return {
      client,
      worker,
      first,
      second,
      versions,
      reply: (data: object) => worker.onmessage?.({ data }),
    };
  };

  it('matches answers to their requests by config version', async () => {
    // Arrange
    const { first, second, versions, reply } = setupVersioned();

    // Act
    reply({ type: 'success', result: 4, configVersion: versions[1] });
    reply({ type: 'success', result: 2, configVersion: versions[0] });

    // Assert
    await expect(first.response).resolves.toMatchObject({ result: 2 });
    await expect(second.response).resolves.toMatchObject({ result: 4 });
  });

  it('sends the config version that a request gives', async () => {
    // Arrange
    const { client, worker, reply } = setupVersioned();

    // Act
    const { response } = client.request(
      { type: 'double', value: 3 },
      { configVersion: 7 }
    );
    reply({ type: 'success', result: 6, configVersion: 7 });

    // Assert
    expect(worker.postMessage).toHaveBeenLastCalledWith({
      type: 'double',
      value: 3,
      configVersion: 7,
    });
    await expect(response).resolves.toMatchObject({ result: 6 });
  });

  it('answers every pending request with an error that names no version', async () => {
    // Arrange
    const { first, second, reply } = setupVersioned();
    const failure = { type: 'error', error: 'JSCAD worker error' };

    // Act
    reply(failure);

    // Assert
    await expect(first.response).resolves.toEqual(failure);
    await expect(second.response).resolves.toEqual(failure);
  });
});
