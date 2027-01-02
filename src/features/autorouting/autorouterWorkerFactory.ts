import { debugWorkerName } from '../../shared/platform/logger';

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
