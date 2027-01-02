import { diagnosticDetail } from '../diagnostics/diagnostic';
import { trackError } from './analytics';

/**
 * Makes the `.catch` handler for work that an event handler or an effect
 * starts and nothing awaits. It shows the user what failed, and reports the
 * error under the location that the app gives to an uncaught rejection.
 *
 * @param setError - Shows a message, usually `showError` from
 *   src/shared/notifications.
 * @param failure - What failed, such as `Failed to generate`.
 */
export const reportRejection =
  (setError: ((message: string) => void) | undefined, failure: string) =>
  (error: unknown): void => {
    trackError(
      error instanceof Error ? error : String(error),
      false,
      'unhandled_rejection'
    );
    setError?.(`${failure}: ${diagnosticDetail(error)}`);
  };
