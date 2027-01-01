import { debugWorkerName, logger } from '../utils/logger';

/**
 * Factory function for creating the Ergogen worker.
 * This is separated to make it easier to mock in tests.
 */

export const createErgogenWorker = (): Worker | null => {
  // Only create worker in browser environment
  if (typeof window === 'undefined' || !('Worker' in window)) {
    return null;
  }

  try {
    // Use the new URL syntax to let Webpack bundle the worker
    return new Worker(new URL('./ergogen.worker.ts', import.meta.url), {
      type: 'module',
      name: debugWorkerName(),
    });
  } catch (e) {
    logger.error('Failed to create worker:', e);
    return null;
  }
};

/**
 * Factory function for creating the JSCAD to STL worker.
 */
export const createJscadWorker = (): Worker | null => {
  // Only create worker in browser environment
  if (typeof window === 'undefined' || !('Worker' in window)) {
    return null;
  }

  try {
    // Use the new URL syntax to let Webpack bundle the worker
    return new Worker(new URL('./jscad.worker.ts', import.meta.url), {
      type: 'module',
      name: debugWorkerName(),
    });
  } catch (e) {
    logger.error('Failed to create JSCAD worker:', e);
    return null;
  }
};

/**
 * Factory function for creating a worker that routes one `.kicad_pcb`. The
 * browser fetches the worker's chunk, which holds the autorouter, only when
 * the first one starts. A worker that cannot start is `null`, which the
 * caller reports as unavailable.
 */
export const createAutorouterWorker = (): Worker | null => {
  if (typeof window === 'undefined' || !('Worker' in window)) {
    return null;
  }

  try {
    return new Worker(new URL('./autorouter.worker.ts', import.meta.url), {
      type: 'module',
      name: debugWorkerName(),
    });
  } catch {
    return null;
  }
};
