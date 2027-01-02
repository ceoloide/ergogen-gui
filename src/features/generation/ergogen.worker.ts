import * as ergogen from 'ergogen';
import * as engineOutlines from 'ergogen/src/outlines';
import { registerCommunityFootprints } from './communityFootprints';
import { WorkerRequest } from './ergogen.worker.types';
import {
  ENGINE_FEATURES,
  installedEngineVersion,
} from '../../shared/platform/engineRequirements';
import { createInjectionModule, loadOutline } from './injectionEvaluator';
import { isValidInjection } from '../../shared/lib/injections';
import { logger } from '../../shared/platform/logger';

logger.info('<-> Ergogen worker module starting...');

// Once per worker, before any request, so that the injections of a user win.
registerCommunityFootprints(ergogen);

let activeRequestId: string | undefined;

/**
 * Error handler for uncaught errors in the worker.
 */
self.onerror = (error) => {
  logger.error('>>> Uncaught error in Ergogen worker:', error);
  const errorMessage =
    error instanceof ErrorEvent ? error.message : String(error);
  self.postMessage({
    type: 'error',
    error: `Ergogen worker initialization or execution error: ${errorMessage}`,
    code: 'GENERATION_WORKER_FAILED',
    ...(activeRequestId !== undefined ? { requestId: activeRequestId } : {}),
  });
  activeRequestId = undefined;
  return true; // Prevent default error handling
};

/**
 * Whether the engine can inject custom outlines, which Ergogen 4.3.0 added. On
 * an older engine, the settings show outlines only with the flag ff_outlines.
 */
const engineInjectsOutlines = 'inject_outline' in engineOutlines;

/**
 * Injects a custom outline. An outline that does not load, or that the engine
 * cannot inject, is skipped with a warning, so that a configuration that does
 * not use it still generates. The name of an outline that does not load then
 * stands for an outline that throws the reason, so that a configuration that
 * uses it fails with that reason, instead of drawing an outline of the same
 * name that an earlier generation of this worker loaded.
 */
const injectOutline = (name: string, text: string, warnings: string[]) => {
  if (!engineInjectsOutlines) {
    warnings.push(
      `Skipped outline "${name}": Custom outlines need Ergogen ${ENGINE_FEATURES.outlines} or later, and this site runs Ergogen ${installedEngineVersion()}`
    );
    return;
  }
  try {
    ergogen.inject('outline', name, loadOutline(name, text));
  } catch (error: unknown) {
    const reason = error instanceof Error ? error.message : String(error);
    warnings.push(`Skipped outline "${name}": ${reason}`);
    ergogen.inject('outline', name, () => {
      throw new Error(`Outline "${name}" could not be loaded: ${reason}`);
    });
  }
};

/**
 * Main worker message handler.
 */
self.onmessage = async (event: MessageEvent<WorkerRequest>) => {
  const { type, inputConfig, injectionInput, requestId } = event.data || {};

  logger.debug(
    `<<< Ergogen worker received a message: ${JSON.stringify(event.data)}`
  );

  if (type !== 'generate') {
    logger.info('>>> Unknown message type:', type);
    self.postMessage({
      type: 'error',
      error: `Unknown message type: ${type}`,
      code: 'UNCLASSIFIED',
      requestId,
    });
    return;
  }

  const warnings: string[] = [];
  activeRequestId = requestId;

  try {
    // Handle code injections if provided
    if (injectionInput && Array.isArray(injectionInput)) {
      for (const injection of injectionInput) {
        if (isValidInjection(injection)) {
          const [inj_type, inj_name, inj_text] = injection;
          if (inj_type === 'outline') {
            injectOutline(inj_name, inj_text, warnings);
            continue;
          }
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
    logger.info('<-> Running Ergogen in worker');
    const results = await ergogen.process(
      inputConfig,
      { debug: true, svg: true }, // Debug option enabled to ensure `demo.dxf` is generated
      (m: string) => logger.debug(m) // logger
    );
    logger.info('>>> Ergogen finished in worker');

    // Post success message with results and warnings
    self.postMessage({
      type: 'success',
      results,
      warnings,
      requestId,
    });
  } catch (error: unknown) {
    logger.error('>>> Ergogen encountered an error: ', error);
    const errorMessage =
      error instanceof ErrorEvent ? error.message : String(error);
    self.postMessage({
      type: 'error',
      error: errorMessage,
      code: 'CONFIG_INVALID',
      requestId,
    });
  } finally {
    if (activeRequestId === requestId) {
      activeRequestId = undefined;
    }
  }
};

export {};
