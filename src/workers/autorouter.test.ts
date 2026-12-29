// @vitest-environment node
import { assert } from 'vitest';
import {
  AUTOROUTE_FAILURE_REASONS,
  AutorouteFailure,
  autorouteFailureCode,
  createAutorouter,
} from './autorouter';
import type {
  AutorouterWorkerRequest,
  AutorouterWorkerResponse,
  AutorouterWorkerResult,
} from './autorouter.worker.types';
import { DEFAULT_AUTOROUTING_SETTINGS } from '../utils/jlcpcbRules';

/** A worker response without its id, which the fake worker adds. */
type Reply<Response = AutorouterWorkerResponse> = Response extends unknown
  ? Omit<Response, 'id'>
  : never;

/** A worker that records requests and answers only when a test makes it. */
class FakeWorker extends EventTarget {
  requests: AutorouterWorkerRequest[] = [];
  postMessage = vi.fn((request: AutorouterWorkerRequest) => {
    this.requests.push(request);
  });
  terminate = vi.fn();

  reply(response: Reply) {
    const [request] = this.requests;
    assert(request, 'The worker got no request');
    this.dispatchEvent(
      new MessageEvent('message', { data: { ...response, id: request.id } })
    );
  }
}

const ROUTED: AutorouterWorkerResult = {
  pcb: '(kicad_pcb (segment))',
  dsn: '(pcb board)',
  ses: '(session board)',
  status: 'complete',
  unrouted: 0,
  stoppedBy: 'converged',
  netsTotal: 1,
};

const settings = DEFAULT_AUTOROUTING_SETTINGS;

/** An autorouter whose workers are fakes and whose watchdog a test fires. */
const setup = () => {
  const workers: FakeWorker[] = [];
  const watchdog = new AbortController();
  const watchdogDelays: number[] = [];
  const createWorker = vi.fn(() => {
    const worker = new FakeWorker();
    workers.push(worker);
    return worker as unknown as Worker;
  });
  const autorouter = createAutorouter({
    createWorker,
    watchdog: (milliseconds) => {
      watchdogDelays.push(milliseconds);
      return watchdog.signal;
    },
  });
  const workerAt = (index: number): FakeWorker => {
    const worker = workers.at(index);
    assert(worker, `The autorouter started no worker ${index}`);
    return worker;
  };
  return {
    autorouter,
    createWorker,
    workers,
    workerAt,
    watchdog,
    watchdogDelays,
  };
};

const failureOf = (promise: Promise<unknown>) =>
  promise.then(
    () => {
      throw new Error('Expected routing to fail');
    },
    (error: unknown) => error
  );

describe('createAutorouter', () => {
  it('posts the board and settings to a fresh worker and returns its result', async () => {
    // Arrange
    const { autorouter, workerAt } = setup();

    // Act
    const routing = autorouter.routePcb('(kicad_pcb)', { settings });
    workerAt(0).reply({ type: 'success', result: ROUTED });
    const routed = await routing;

    // Assert
    expect(workerAt(0).requests).toEqual([
      { type: 'route', id: expect.any(Number), pcb: '(kicad_pcb)', settings },
    ]);
    expect(routed).toEqual({ ...ROUTED, durationMs: expect.any(Number) });
    expect(workerAt(0).terminate).toHaveBeenCalledTimes(1);
  });

  it('passes a partial result through with its unrouted count', async () => {
    // Arrange
    const { autorouter, workerAt } = setup();
    const partial = {
      ...ROUTED,
      status: 'partial' as const,
      unrouted: 3,
      stoppedBy: 'time' as const,
    };

    // Act
    const routing = autorouter.routePcb('(kicad_pcb)', { settings });
    workerAt(0).reply({ type: 'success', result: partial });

    // Assert
    await expect(routing).resolves.toMatchObject({
      status: 'partial',
      unrouted: 3,
      stoppedBy: 'time',
    });
  });

  it('reports progress', async () => {
    // Arrange
    const { autorouter, workerAt } = setup();
    const onProgress = vi.fn();
    const progress = {
      phase: 'route' as const,
      pass: 1,
      netsTotal: 4,
      netsRouted: 2,
      conflicts: 0,
      expansions: 100,
    };

    // Act
    const routing = autorouter.routePcb('(kicad_pcb)', {
      settings,
      onProgress,
    });
    workerAt(0).reply({ type: 'progress', progress });
    workerAt(0).reply({ type: 'success', result: ROUTED });
    await routing;

    // Assert
    expect(onProgress).toHaveBeenCalledTimes(1);
    expect(onProgress).toHaveBeenCalledWith(progress);
  });

  it('terminates the worker once and rejects with the abort reason when cancelled', async () => {
    // Arrange
    const { autorouter, workerAt } = setup();
    const controller = new AbortController();

    // Act
    const routing = autorouter.routePcb('(kicad_pcb)', {
      settings,
      signal: controller.signal,
    });
    controller.abort();
    const error = await failureOf(routing);

    // Assert
    expect(error).toBeInstanceOf(DOMException);
    expect(error).toHaveProperty('name', 'AbortError');
    expect(workerAt(0).terminate).toHaveBeenCalledTimes(1);
    // A late answer of the terminated worker changes nothing.
    workerAt(0).reply({ type: 'success', result: ROUTED });
    expect(workerAt(0).terminate).toHaveBeenCalledTimes(1);
  });

  it('starts no worker for a signal that is already aborted', async () => {
    // Arrange
    const { autorouter, createWorker } = setup();

    // Act
    const error = await failureOf(
      autorouter.routePcb('(kicad_pcb)', {
        settings,
        signal: AbortSignal.abort(),
      })
    );

    // Assert
    expect(error).toHaveProperty('name', 'AbortError');
    expect(createWorker).not.toHaveBeenCalled();
  });

  it('terminates a cancelled worker at once and routes again in a new worker in the same turn', async () => {
    // Arrange: the first worker never answers
    const { autorouter, createWorker, workerAt } = setup();
    const controller = new AbortController();
    const first = failureOf(
      autorouter.routePcb('(kicad_pcb)', {
        settings,
        signal: controller.signal,
      })
    );

    // Act: cancel and route again without waiting for the cancelled job
    controller.abort();
    const terminationsOnCancel = workerAt(0).terminate.mock.calls.length;
    const second = autorouter.routePcb('(kicad_pcb)', { settings });
    const newestWorker = workerAt(-1);
    newestWorker.reply({ type: 'success', result: ROUTED });

    // Assert
    await expect(second).resolves.toMatchObject({ pcb: ROUTED.pcb });
    expect(terminationsOnCancel).toBe(1);
    await expect(first).resolves.toHaveProperty('name', 'AbortError');
    expect(createWorker).toHaveBeenCalledTimes(2);
    expect(workerAt(0).terminate).toHaveBeenCalledTimes(1);
    expect(workerAt(1).terminate).toHaveBeenCalledTimes(1);
  });

  it('routes again in the same turn as dispose, and a later dispose cancels the new job', async () => {
    // Arrange: the first worker never answers
    const { autorouter, workers, workerAt } = setup();
    const first = failureOf(autorouter.routePcb('(kicad_pcb)', { settings }));

    // Act: dispose and route again, let the first job settle, then dispose again
    autorouter.dispose();
    const second = failureOf(autorouter.routePcb('(kicad_pcb)', { settings }));
    const firstError = await first;
    autorouter.dispose();
    const secondError = await second;

    // Assert
    expect(firstError).toHaveProperty('name', 'AbortError');
    expect(secondError).toHaveProperty('name', 'AbortError');
    expect(workers).toHaveLength(2);
    expect(workerAt(0).terminate).toHaveBeenCalledTimes(1);
    expect(workerAt(1).terminate).toHaveBeenCalledTimes(1);
  });

  it('terminates the worker at once when it cannot take the request', async () => {
    // Arrange
    const { autorouter, createWorker } = setup();
    const unpostable = new FakeWorker();
    const cloneError = new DOMException('Cannot clone.', 'DataCloneError');
    unpostable.postMessage.mockImplementation(() => {
      throw cloneError;
    });
    createWorker.mockReturnValueOnce(unpostable as unknown as Worker);

    // Act
    const routing = failureOf(autorouter.routePcb('(kicad_pcb)', { settings }));
    const terminationsOnFailure = unpostable.terminate.mock.calls.length;
    const error = await routing;

    // Assert
    expect(terminationsOnFailure).toBe(1);
    expect(error).toBe(cloneError);
    expect(unpostable.terminate).toHaveBeenCalledTimes(1);
  });

  it('rejects a second board while one is routing, without a second worker', async () => {
    // Arrange
    const { autorouter, createWorker } = setup();
    void autorouter.routePcb('(kicad_pcb)', { settings });

    // Act
    const error = await failureOf(
      autorouter.routePcb('(kicad_pcb)', { settings })
    );

    // Assert
    expect(error).toMatchObject({ reason: 'unknown' });
    expect(createWorker).toHaveBeenCalledTimes(1);
  });

  it('times out after the time limit and a grace period, terminating a worker that hangs', async () => {
    // Arrange
    const { autorouter, workerAt, watchdog, watchdogDelays } = setup();

    // Act
    const routing = autorouter.routePcb('(kicad_pcb)', {
      settings: { ...settings, timeLimitSeconds: 60 },
    });
    watchdog.abort();
    const error = await failureOf(routing);

    // Assert
    expect(watchdogDelays).toEqual([80_000]);
    expect(error).toBeInstanceOf(AutorouteFailure);
    expect(error).toMatchObject({ reason: 'timeout' });
    expect(workerAt(0).terminate).toHaveBeenCalledTimes(1);
  });

  it('cancels the running job on dispose', async () => {
    // Arrange
    const { autorouter, workerAt } = setup();
    const routing = autorouter.routePcb('(kicad_pcb)', { settings });

    // Act
    autorouter.dispose();
    const error = await failureOf(routing);

    // Assert
    expect(error).toHaveProperty('name', 'AbortError');
    expect(workerAt(0).terminate).toHaveBeenCalledTimes(1);
  });

  it('is unavailable when no worker can start', async () => {
    // Arrange
    const autorouter = createAutorouter({ createWorker: () => null });

    // Act
    const error = await failureOf(
      autorouter.routePcb('(kicad_pcb)', { settings })
    );

    // Assert
    expect(error).toMatchObject({ reason: 'unavailable' });
  });

  it.each(['error', 'messageerror'])(
    'reports a worker crash on %s and terminates the worker',
    async (type) => {
      // Arrange
      const { autorouter, workerAt } = setup();

      // Act
      const routing = autorouter.routePcb('(kicad_pcb)', { settings });
      workerAt(0).dispatchEvent(new Event(type));
      const error = await failureOf(routing);

      // Assert
      expect(error).toMatchObject({ reason: 'worker_crash' });
      expect(workerAt(0).terminate).toHaveBeenCalledTimes(1);
    }
  );

  it.each([
    [
      {
        name: 'KicadPcbError',
        message: '1:1: too old',
        code: 'kicad-version-unsupported',
      },
      'unsupported_board',
    ],
    [
      { name: 'UnsupportedBoardError', message: 'five layers' },
      'unsupported_board',
    ],
    [
      { name: 'KicadPcbError', message: '3:7: bad pad', code: 'kicad-syntax' },
      'parse_error',
    ],
    [{ name: 'DsnParseError', message: 'bad DSN' }, 'parse_error'],
    [{ name: 'ExtraRulesError', message: 'not JSON' }, 'parse_error'],
    [{ name: 'BusyError', message: 'busy' }, 'unknown'],
    [{ name: 'RangeError', message: 'drill not below diameter' }, 'unknown'],
    [{ name: 'TypeError', message: 'x is undefined' }, 'unknown'],
  ])('maps the worker error %j to %s', async (workerError, reason) => {
    // Arrange
    const { autorouter, workerAt } = setup();

    // Act
    const routing = autorouter.routePcb('(kicad_pcb)', { settings });
    workerAt(0).reply({ type: 'error', error: workerError });
    const error = await failureOf(routing);

    // Assert
    expect(error).toBeInstanceOf(AutorouteFailure);
    expect(error).toMatchObject({ reason });
    expect(AUTOROUTE_FAILURE_REASONS).toContain(reason);
    expect(workerAt(0).terminate).toHaveBeenCalledTimes(1);
  });

  it.each([
    ['unsupported_board', 'AUTOROUTING_BOARD_INVALID'],
    ['parse_error', 'AUTOROUTING_BOARD_INVALID'],
    ['timeout', 'AUTOROUTING_FAILED'],
    ['worker_crash', 'AUTOROUTING_FAILED'],
    ['unavailable', 'AUTOROUTING_FAILED'],
    ['unknown', 'AUTOROUTING_FAILED'],
  ] as const)('gives a failure for %s the code %s', (reason, code) => {
    expect(autorouteFailureCode(new AutorouteFailure(reason, 'x'))).toBe(code);
  });

  it('tells the user to use the kicad8 template for a KiCad 5 board', async () => {
    // Arrange
    const { autorouter, workerAt } = setup();

    // Act
    const routing = autorouter.routePcb('(kicad_pcb)', { settings });
    workerAt(0).reply({
      type: 'error',
      error: {
        name: 'KicadPcbError',
        message: 'version 20171130 is not supported',
        code: 'kicad-version-unsupported',
      },
    });
    const error = await failureOf(routing);

    // Assert
    expect(error).toHaveProperty(
      'message',
      expect.stringContaining('template: kicad8')
    );
  });
});
