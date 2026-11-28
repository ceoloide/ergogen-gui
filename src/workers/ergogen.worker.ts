import * as ergogen from 'ergogen';
import { WorkerRequest } from './ergogen.worker.types';
import { createInjectionModule } from '../utils/injectionEvaluator';

console.log('<-> Ergogen worker module starting...');

/**
 * Error handler for uncaught errors in the worker.
 */
self.onerror = (error) => {
  console.error('>>> Uncaught error in Ergogen worker:', error);
  const errorMessage =
    error instanceof ErrorEvent ? error.message : String(error);
  self.postMessage({
    type: 'error',
    error: `Ergogen worker initialization or execution error: ${errorMessage}`,
    code: 'GENERATION_WORKER_FAILED',
  });
  return true; // Prevent default error handling
};

/**
 * Main worker message handler.
 */
self.onmessage = async (event: MessageEvent<WorkerRequest>) => {
  const { type, inputConfig, injectionInput, requestId } = event.data || {};

  console.log(
    `<<< Ergogen worker received a message: ${JSON.stringify(event.data)}`
  );

  if (type !== 'generate') {
    console.log('>>> Unknown message type:', type);
    self.postMessage({
      type: 'error',
      error: `Unknown message type: ${type}`,
      code: 'UNCLASSIFIED',
      requestId,
    });
    return;
  }

  const warnings: string[] = [];

  try {
    // Handle code injections if provided
    if (injectionInput && Array.isArray(injectionInput)) {
      for (const injection of injectionInput) {
        if (Array.isArray(injection) && injection.length === 3) {
          const [inj_type, inj_name, inj_text] = injection;
          try {
            const inj_value = createInjectionModule(inj_text);
            ergogen.inject(inj_type, inj_name, inj_value);
          } catch (injectionError: unknown) {
            self.postMessage({
              type: 'error',
              error:
                (injectionError as Error).message || String(injectionError),
              code: 'INJECTION_INVALID',
              requestId,
            });
            return true;
          }
        }
      }
    }

    // Run Ergogen generation
    console.log('<-> Running Ergogen in worker');
    const results = await ergogen.process(
      inputConfig,
      { debug: true, svg: true }, // Debug option enabled to ensure `demo.dxf` is generated
      (m: string) => console.log(m) // logger
    );
    console.log('>>> Ergogen finished in worker');

    // Post success message with results and warnings
    self.postMessage({
      type: 'success',
      results,
      warnings,
      requestId,
    });
  } catch (error: unknown) {
    console.error('>>> Ergogen encountered an error: ', error);
    const errorMessage =
      error instanceof ErrorEvent ? error.message : String(error);
    self.postMessage({
      type: 'error',
      error: errorMessage,
      code: 'CONFIG_INVALID',
      requestId,
    });
  }
};

export {};
