import { afterEach, describe, expect, it, onTestFinished, vi } from 'vitest';

interface WorkerFactoryCase {
  name: string;
  createWorker: () => Worker | null;
  /** A request that the worker answers without doing any work. */
  message: object;
  answer: object;
  /** What the factory prints when the constructor throws, if anything. */
  failure: string | undefined;
}

/** The browser tests that every worker factory of the app passes. */
export const describeWorkerFactories = (factories: WorkerFactoryCase[]) => {
  describe.each(factories)(
    '$name',
    ({ createWorker, message, answer, failure }) => {
      afterEach(() => {
        vi.unstubAllEnvs();
        vi.unstubAllGlobals();
      });

      it('should return null when window.Worker is not defined', () => {
        // Arrange
        const worker = Object.getOwnPropertyDescriptor(window, 'Worker')!;
        Reflect.deleteProperty(window, 'Worker');
        onTestFinished(() => {
          Object.defineProperty(window, 'Worker', worker);
        });

        // Act
        const result = createWorker();

        // Assert
        expect(result).toBeNull();
      });

      it('should create a worker that loads its module and answers', async () => {
        // Act
        const worker = createWorker()!;
        onTestFinished(() => worker.terminate());
        const answered = new Promise((resolve, reject) => {
          worker.onmessage = ({ data }) => resolve(data);
          worker.onerror = reject;
        });
        worker.postMessage(message);

        // Assert
        await expect(answered).resolves.toMatchObject(answer);
      });

      it.each([
        { search: '?debug', workerName: '?debug' },
        { search: '?', workerName: '' },
      ])(
        'should name the worker "$workerName" when the address has "$search"',
        ({ search, workerName }) => {
          // Arrange
          vi.stubEnv('VITE_DEBUG_LOGS', undefined);
          const pageUrl = window.location.href;
          window.history.replaceState(null, '', search);
          onTestFinished(() => window.history.replaceState(null, '', pageUrl));
          const construct = vi.fn(class {});
          vi.stubGlobal('Worker', construct);

          // Act
          createWorker();

          // Assert
          expect(construct).toHaveBeenCalledExactlyOnceWith(expect.any(URL), {
            type: 'module',
            name: workerName,
          });
        }
      );

      it('should return null when the constructor throws', () => {
        // Arrange
        const consoleError = vi
          .spyOn(console, 'error')
          .mockImplementation(() => {});
        onTestFinished(() => consoleError.mockRestore());
        const error = new Error('Failed to instantiate Worker');
        vi.stubGlobal(
          'Worker',
          class {
            constructor() {
              throw error;
            }
          }
        );

        // Act
        const result = createWorker();

        // Assert
        expect(result).toBeNull();
        expect(consoleError.mock.calls).toEqual(
          failure ? [[failure, error]] : []
        );
      });
    }
  );
};
