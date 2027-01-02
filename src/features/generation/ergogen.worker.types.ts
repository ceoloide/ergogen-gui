/**
 * Type definitions for messages between the Ergogen worker and main thread.
 */
import type { DiagnosticCode } from '../../shared/diagnostics/catalog';

export type WorkerRequest = {
  type: 'generate';
  inputConfig: string | object;
  injectionInput?: string[][] | undefined;
  /** Unique id to correlate requests and responses */
  requestId: string;
  options: {
    debug: boolean;
  };
};

export type WorkerResponse =
  | {
      type: 'success';
      results: unknown;
      warnings: string[];
      /** Echo of the originating request id */
      requestId: string;
    }
  | {
      type: 'error';
      error: string;
      /** The worker cannot post a DiagnosticError, so it sends the code here. */
      code: DiagnosticCode;
      /** Echo of the originating request id */
      requestId: string;
    };
