import type { Page } from '@playwright/test';

// The bar that the app shows from the start of a generation until its outputs
// or its error are on the page.
const LOADING_BAR = '[role="progressbar"][aria-label="Loading"]';

// The app starts the generation of a change late: 500 ms after the last change
// in the editor (src/features/editor/ConfigEditor.tsx) it takes the text, and 300 ms
// after that (src/features/generation/generationStore.ts) it generates. Until then,
// nothing on the page shows that a generation is due. So a generation has ended
// only once the bar stays away for longer than both, here 1 s.
const TICK_MS = 50;
const QUIET_TICKS = 20;
const TIMEOUT_MS = 30_000;

/**
 * Waits until each generation that the actions on the page so far cause has
 * ended, also one that the app has not started yet.
 */
export async function waitForGenerationEnd(page: Page) {
  const ended = await page.evaluate(
    async ({ loadingBar, tickMs, quietTicks, timeoutMs }) => {
      const deadline = Date.now() + timeoutMs;
      // Counts timers of the page, not time: a busy page delays the timers of
      // the app and these alike, so the count cannot overtake the app.
      for (let quiet = 0; quiet < quietTicks;) {
        if (Date.now() >= deadline) return false;
        await new Promise((resolve) => setTimeout(resolve, tickMs));
        quiet = document.querySelector(loadingBar) ? 0 : quiet + 1;
      }
      return true;
    },
    {
      loadingBar: LOADING_BAR,
      tickMs: TICK_MS,
      quietTicks: QUIET_TICKS,
      timeoutMs: TIMEOUT_MS,
    }
  );
  if (!ended) {
    throw new Error(
      `The generation did not end within ${TIMEOUT_MS / 1000} seconds.`
    );
  }
}
