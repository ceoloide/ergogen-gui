/**
 * Sends requests to a worker and matches each answer to its request by ID, so
 * that no caller has to correlate messages itself.
 */

/** Why a request got no answer. */
type WorkerRequestFailure = 'timeout' | 'cancelled' | 'crashed';

/**
 * The worker gave no answer to a request. An answer that reports an error is
 * still an answer, so it resolves the request.
 */
export class WorkerRequestError extends Error {
  override readonly name = 'WorkerRequestError';
  readonly reason: WorkerRequestFailure;

  constructor(reason: WorkerRequestFailure, message: string) {
    super(message);
    this.reason = reason;
  }
}

/**
 * An answer, which holds the ID of its request in the field `IdField`. A
 * worker leaves out the ID when it fails outside of a request.
 */
type WorkerReply<IdField extends string, Id> = { type: string } & {
  [Field in IdField]?: Id;
};

type RequestOptions = {
  /** Milliseconds to wait for the answer. Without it, the wait has no limit. */
  timeoutMs?: number;
};

type CrashHandler = (message: string) => void;

type PendingRequest<Response> = {
  resolve: (response: Response) => void;
  reject: (error: unknown) => void;
  /** Detaches the request from its timeout, which would keep it in memory. */
  stopTimeout: () => void;
};

/**
 * Takes over `worker`, including its `onmessage` and `onerror` handlers. Its
 * messages hold the request ID in `idField`, and `createId` makes the ID of
 * the request with the given number, which counts from 1, from the options of
 * that request.
 *
 * `onCrash` runs when the worker crashes, even if no request waits for an
 * answer, such as when its script does not load. It gets the message of the
 * browser, which can be empty. The client does not terminate a crashed worker.
 *
 * A timeout or `cancel` ends only the wait: the worker may still be busy, and
 * its late answer is ignored. `dispose` also terminates the worker.
 */
const createClient = <
  IdField extends string,
  Id extends string | number,
  Request extends Record<IdField, Id>,
  Response extends WorkerReply<IdField, Id>,
  IdOptions extends object,
>(
  worker: Worker,
  idField: IdField,
  createId: (requestNumber: number, options: IdOptions | undefined) => Id,
  onCrash: CrashHandler | undefined
) => {
  const pending = new Map<Id, PendingRequest<Response>>();
  let requestCount = 0;
  let disposed = false;

  /** Removes a request, so that only its first outcome counts. */
  const take = (requestId: Id) => {
    const request = pending.get(requestId);
    pending.delete(requestId);
    request?.stopTimeout();
    return request;
  };

  const fail = (requestId: Id, error: unknown) =>
    take(requestId)?.reject(error);

  const failAll = (reason: WorkerRequestFailure, message: string) => {
    for (const requestId of [...pending.keys()]) {
      fail(requestId, new WorkerRequestError(reason, message));
    }
  };

  worker.onmessage = ({ data: response }: MessageEvent<Response>) => {
    const requestId: Id | undefined = response[idField];
    if (requestId !== undefined) {
      take(requestId)?.resolve(response);
    } else if (response.type === 'error') {
      // The worker itself failed, so no pending request gets its own answer.
      for (const pendingId of [...pending.keys()]) {
        take(pendingId)?.resolve(response);
      }
    }
  };

  worker.onerror = (event) => {
    if (disposed) return;
    failAll('crashed', event.message || 'Worker crash');
    onCrash?.(event.message);
  };

  const request = (
    message: Omit<Request, IdField>,
    options?: RequestOptions & IdOptions
  ) => {
    const timeoutMs = options?.timeoutMs;
    requestCount += 1;
    const requestId = createId(requestCount, options);

    const response = new Promise<Response>((resolve, reject) => {
      if (disposed) {
        reject(new WorkerRequestError('cancelled', 'The worker was disposed'));
        return;
      }
      const timeout =
        timeoutMs === undefined ? undefined : AbortSignal.timeout(timeoutMs);
      const onTimeout = () =>
        fail(
          requestId,
          new WorkerRequestError(
            'timeout',
            `The worker did not answer within ${timeoutMs} ms`
          )
        );
      timeout?.addEventListener('abort', onTimeout, { once: true });
      const stopTimeout = () =>
        timeout?.removeEventListener('abort', onTimeout);
      pending.set(requestId, { resolve, reject, stopTimeout });
      try {
        worker.postMessage({ ...message, [idField]: requestId });
      } catch (error) {
        fail(requestId, error);
      }
    });

    const cancel = () => {
      fail(
        requestId,
        new WorkerRequestError('cancelled', 'The request was cancelled')
      );
    };

    return { response, cancel };
  };

  const dispose = () => {
    disposed = true;
    worker.terminate();
    failAll('cancelled', 'The worker was disposed');
  };

  return { request, dispose };
};

/**
 * A client for a worker that matches messages by `requestId`. Each request ID
 * starts with `requestIdPrefix`, which a request can replace in its options.
 */
export const createWorkerClient = <
  Request extends { requestId: string },
  Response extends WorkerReply<'requestId', string>,
>(
  worker: Worker,
  requestIdPrefix: string,
  onCrash?: CrashHandler
) =>
  createClient<
    'requestId',
    string,
    Request,
    Response,
    { requestIdPrefix?: string }
  >(
    worker,
    'requestId',
    (requestNumber, options) =>
      `${options?.requestIdPrefix ?? requestIdPrefix}${requestNumber}-${Date.now()}`,
    onCrash
  );

/**
 * A client for a worker that matches messages by `configVersion`, as the JSCAD
 * worker does. The client numbers its requests itself, unless the caller gives
 * every request its own `configVersion` in the options.
 */
export const createVersionedWorkerClient = <
  Request extends { configVersion: number },
  Response extends WorkerReply<'configVersion', number>,
>(
  worker: Worker,
  onCrash?: CrashHandler
) =>
  createClient<
    'configVersion',
    number,
    Request,
    Response,
    { configVersion?: number }
  >(
    worker,
    'configVersion',
    (requestNumber, options) => options?.configVersion ?? requestNumber,
    onCrash
  );
