import { DiagnosticError } from '../diagnostics/diagnostic';
import * as analytics from './analytics';
import { reportRejection } from './reportRejection';

describe('reportRejection', () => {
  beforeEach(() => {
    vi.spyOn(analytics, 'trackError').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('shows what failed and why, and reports the error', async () => {
    // Arrange
    const setError = vi.fn();
    const error = new Error('Out of memory');

    // Act
    await Promise.reject(error).catch(
      reportRejection(setError, 'Failed to create the archive')
    );

    // Assert
    expect(setError).toHaveBeenCalledWith(
      'Failed to create the archive: Out of memory'
    );
    expect(analytics.trackError).toHaveBeenCalledWith(
      error,
      false,
      'unhandled_rejection'
    );
  });

  it('shows the cause of a diagnostic error', () => {
    // Arrange
    const setError = vi.fn();
    const error = new DiagnosticError('CONFIG_STORAGE_FAILED', {
      cause: new Error('The quota has been exceeded.'),
    });

    // Act
    reportRejection(setError, 'Failed to load')(error);

    // Assert
    expect(setError).toHaveBeenCalledWith(
      'Failed to load: The quota has been exceeded.'
    );
  });

  it('reports a rejection that is not an Error when nothing can show it', () => {
    // Arrange
    const report = reportRejection(undefined, 'Failed to load');

    // Act
    report('Network lost');

    // Assert
    expect(analytics.trackError).toHaveBeenCalledWith(
      'Network lost',
      false,
      'unhandled_rejection'
    );
  });
});
