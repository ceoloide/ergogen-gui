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

/** A worker leaves out the ID when it fails outside of a request. */
type WorkerReply = { type: string; requestId?: string };

type RequestOptions = {
  /** Milliseconds to wait for the answer. Without it, the wait has no limit. */
  timeoutMs?: number;
};

type PendingRequest<Response> = {
  resolve: (response: Response) => void;
  reject: (error: unknown) => void;
  /** Detaches the request from its timeout, which would keep it in memory. */
  stopTimeout: () => void;
};

/**
 * Takes over `worker`, including its `onmessage` and `onerror` handlers. Each
 * request ID starts with `requestIdPrefix`.
 *
 * A timeout or `cancel` ends only the wait: the worker may still be busy, and
 * its late answer is ignored. `dispose` also terminates the worker.
 */
export const createWorkerClient = <
  Request extends { requestId: string },
  Response extends WorkerReply,
>(
  worker: Worker,
  requestIdPrefix: string
) => {
  const pending = new Map<string, PendingRequest<Response>>();
  let requestCount = 0;
  let disposed = false;

  /** Removes a request, so that only its first outcome counts. */
  const take = (requestId: string) => {
    const request = pending.get(requestId);
    pending.delete(requestId);
    request?.stopTimeout();
    return request;
  };

  const fail = (requestId: string, error: unknown) =>
    take(requestId)?.reject(error);

  const failAll = (reason: WorkerRequestFailure, message: string) => {
    for (const requestId of [...pending.keys()]) {
      fail(requestId, new WorkerRequestError(reason, message));
    }
  };

  worker.onmessage = ({ data: response }: MessageEvent<Response>) => {
    if (response.requestId !== undefined) {
      take(response.requestId)?.resolve(response);
    } else if (response.type === 'error') {
      // The worker itself failed, so no pending request gets its own answer.
      for (const requestId of [...pending.keys()]) {
        take(requestId)?.resolve(response);
      }
    }
  };

  worker.onerror = (event) =>
    failAll('crashed', event.message || 'Worker crash');

  const request = (
    message: Omit<Request, 'requestId'>,
    { timeoutMs }: RequestOptions = {}
  ) => {
    requestCount += 1;
    const requestId = `${requestIdPrefix}${requestCount}-${Date.now()}`;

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
        worker.postMessage({ ...message, requestId });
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
