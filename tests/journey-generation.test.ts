import type { Page } from '@playwright/test';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { waitForGenerationEnd } from '../e2e/utils/generation';

// A page that runs the function in this document, as a browser does in its own.
const page = {
  evaluate: (run: (argument: unknown) => unknown, argument: unknown) =>
    Promise.resolve(run(argument)),
} as unknown as Page;

const showLoadingBar = () => {
  document.body.innerHTML = '<div role="progressbar" aria-label="Loading">';
};
const hideLoadingBar = () => {
  document.body.innerHTML = '';
};

/** Starts the wait, and keeps when it ended or the message of its error. */
function startWait() {
  const started = Date.now();
  const wait: { endedAfter?: number; error?: string } = {};
  waitForGenerationEnd(page).then(
    () => (wait.endedAfter = Date.now() - started),
    (error: Error) => (wait.error = error.message)
  );
  return wait;
}

describe('the wait for the end of a generation', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    hideLoadingBar();
  });

  it('waits for a generation that starts only after the debounces of the app', async () => {
    // Arrange: the editor passes the change on after 500 ms, the app
    // generates 300 ms later, and the generation takes 2 seconds.
    setTimeout(() => {
      setTimeout(showLoadingBar, 300);
      setTimeout(hideLoadingBar, 2300);
    }, 500);

    // Act
    const wait = startWait();
    await vi.advanceTimersByTimeAsync(10_000);

    // Assert
    expect(wait.endedAfter).toBeGreaterThanOrEqual(2800);
  });

  it('ends when no generation starts', async () => {
    // Act
    const wait = startWait();
    await vi.advanceTimersByTimeAsync(1500);

    // Assert
    expect(wait.endedAfter).toBeGreaterThan(800);
  });

  it('fails when a generation does not end', async () => {
    // Arrange
    showLoadingBar();

    // Act
    const wait = startWait();
    await vi.advanceTimersByTimeAsync(31_000);

    // Assert
    expect(wait).toEqual({
      error: 'The generation did not end within 30 seconds.',
    });
  });
});
