import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { stripVTControlCharacters } from 'node:util';
import type { Page, Request } from '@playwright/test';
import { test as base, expect } from '../fixtures';
import { waitForGenerationEnd } from '../utils/generation';
import { ReadinessLog } from '../utils/readiness';
import { isAnalyticsHost } from './app';
import { undoHiddenScroll } from './hiddenScroll';
import { PhaseTimer, totalTimings } from './phaseTimer';
import type {
  JourneyResult,
  StepProof,
  StepTimings,
} from '../../scripts/verify/proof.mts';

/** What scripts/verify/playwright.config.mts gives each journey. */
interface JourneyMetadata {
  buildId: string;
  baseURL: string;
  proofDir: string;
  commit: string;
  dirty: boolean;
  /**
   * True when `pnpm verify --url` runs the journey against a deployed app,
   * such as the preview of a pull request, which has no analytics tag.
   */
  deployed: boolean;
  /**
   * True when `pnpm release:health` runs the journey against a deployed app
   * that can have an analytics tag.
   */
  tagged: boolean;
}

export interface Journey {
  /**
   * Runs one user action and the check of its result, waits until no
   * generation runs or is due, then saves a screenshot and an ARIA snapshot of
   * the page as the proof of the step.
   */
  step(name: string, body: () => Promise<void>): Promise<void>;
  /** Keeps a value that the journey read from the page in result.json. */
  observe(name: string, value: unknown): void;
  /**
   * Makes the steps after this call save the proof of another page, such as
   * a page in a new browser context, and records its console and errors.
   */
  follow(page: Page): void;
}

// A file name for a step, such as `04-choose-generate`.
function stepFileName(index: number, name: string) {
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 60);
  return `${String(index).padStart(2, '0')}-${slug}`;
}

// The page can still change after the check of a step passes and its generation
// ends: a panel slides, the code editor colors its text. So a screenshot
// counts once the next one, SETTLE_INTERVAL_MS later, has the same bytes, and
// after SETTLE_TIMEOUT_MS the last one counts. Each screenshot hides what the
// code editor draws on its own schedule, which no step waits for: the blinking
// cursor, the scrollbars that fade after a scroll, the overview ruler, and the
// hints of its language worker.
const SETTLE_INTERVAL_MS = 100;
const SETTLE_TIMEOUT_MS = 5000;
const HIDE_EDITOR_TIMERS =
  '.monaco-editor :is(.cursors-layer, .decorationsOverviewRuler, .squiggly-hint),' +
  ' .monaco-scrollable-element > .scrollbar { visibility: hidden !important; }';

async function settledScreenshot(page: Page, attemptsMs: number[]) {
  const attempt = async () => {
    const started = Date.now();
    const picture = await page.screenshot({ style: HIDE_EDITOR_TIMERS });
    attemptsMs.push(Date.now() - started);
    return picture;
  };
  await undoHiddenScroll(page);
  const deadline = Date.now() + SETTLE_TIMEOUT_MS;
  let previous = await attempt();
  for (;;) {
    await page.waitForTimeout(SETTLE_INTERVAL_MS);
    const next = await attempt();
    if (next.equals(previous) || Date.now() >= deadline) return next;
    previous = next;
  }
}

// Saves `<name>.png` and `<name>.aria.yml` in the folder, and keeps in
// `timings` how long each took.
export async function capture(
  page: Page,
  folder: string,
  name: string,
  timer: PhaseTimer,
  timings: StepTimings
) {
  const screenshot = `${name}.png`;
  const aria = `${name}.aria.yml`;
  const attemptsMs: number[] = [];
  timings.screenshotAttemptsMs = attemptsMs;
  writeFileSync(
    join(folder, screenshot),
    await timer.time(timings, 'screenshotMs', () =>
      settledScreenshot(page, attemptsMs)
    )
  );
  writeFileSync(
    join(folder, aria),
    await timer.time(timings, 'ariaMs', () =>
      page.locator('body').ariaSnapshot({ timeout: 5000 })
    )
  );
  return { screenshot, aria };
}

/**
 * A journey is a file e2e/journeys/<feature>.journey.ts with one test that
 * drives one user path through the feature. The `journey` fixture writes the
 * proof of the test to reports/verify/<feature>/, also when the test fails.
 */
export const test = base.extend<{ journey: Journey }>({
  journey: async ({ page }, use, testInfo) => {
    const { proofDir, buildId, baseURL, commit, dirty, deployed, tagged } =
      testInfo.project.metadata as JourneyMetadata;
    const feature = basename(testInfo.file, '.journey.ts');
    const folder = join(proofDir, feature);
    rmSync(folder, { recursive: true, force: true });
    mkdirSync(folder, { recursive: true });

    const readiness = new ReadinessLog();
    const pageErrors: string[] = [];
    // The hosts of analytics that the browser sent a request to. The browser
    // context reports the requests of its pages and service workers, also
    // those that e2e/fixtures.ts blocks.
    const analyticsHosts = new Set<string>();
    // The requests to those hosts that the browser did not block.
    const unblockedAnalytics = new Set<Request>();
    const listen = (followed: Page) => {
      followed.on('console', (message) => readiness.record(message.text()));
      followed.on('pageerror', (error) => pageErrors.push(error.message));
      followed.context().on('request', (request) => {
        const { hostname } = new URL(request.url());
        if (!isAnalyticsHost(hostname)) return;
        analyticsHosts.add(hostname);
        unblockedAnalytics.add(request);
      });
      followed.context().on('requestfailed', (request) => {
        // Chromium ends the text with `.Inspector` when Playwright blocked it.
        const error = request.failure()?.errorText ?? '';
        if (error.startsWith('net::ERR_BLOCKED_BY_CLIENT')) {
          unblockedAnalytics.delete(request);
        }
      });
    };
    let proofPage = page;
    listen(page);
    const steps: StepProof[] = [];
    // The timings of each step, and of the proof of a failure.
    const allTimings: StepTimings[] = [];
    const timer = new PhaseTimer();
    // The step that runs now. A closure sets it, so TypeScript must not narrow
    // it to null.
    let running = null as { proof: StepProof; started: number } | null;
    const observed: Record<string, unknown> = {};
    const startedAt = new Date();

    await use({
      step: (name, body) =>
        base.step(name, async () => {
          const started = Date.now();
          const timings: StepTimings = {};
          allTimings.push(timings);
          const proof: StepProof = {
            name,
            status: 'failed',
            durationMs: 0,
            timings,
          };
          steps.push(proof);
          running = { proof, started };
          try {
            await timer.time(timings, 'actionMs', body);
            await timer.time(timings, 'generationWaitMs', () =>
              waitForGenerationEnd(proofPage)
            );
          } finally {
            proof.durationMs = Date.now() - started;
            running = null;
          }
          proof.status = 'passed';
          Object.assign(
            proof,
            await capture(
              proofPage,
              folder,
              stepFileName(steps.length, name),
              timer,
              timings
            )
          );
        }),
      observe: (name, value) => {
        observed[name] = value;
      },
      follow: (followed) => {
        proofPage = followed;
        listen(followed);
      },
    });

    // A test that timed out stopped inside a step, which stays failed.
    if (running) running.proof.durationMs = Date.now() - running.started;
    timer.stop();
    // A deployed app has no analytics tag, so the browser may send no request
    // to Google Analytics or Google Tag Manager. An app that can have a tag may
    // try, but each request must be blocked, so that the run adds no session.
    // A soft assertion fails the test and adds its message, with the hosts or
    // the URLs, to the errors that result.json keeps.
    if (deployed) {
      observed.analyticsHosts = [...analyticsHosts].sort();
      if (tagged) {
        expect
          .soft(
            [...unblockedAnalytics].map((request) => request.url()),
            'Analytics requests that the browser did not block'
          )
          .toEqual([]);
      } else {
        expect
          .soft(
            observed.analyticsHosts,
            'Analytics hosts that the browser sent a request to'
          )
          .toEqual([]);
      }
    }
    const passed = testInfo.status === 'passed';
    let failure: JourneyResult['failure'];
    if (!passed) {
      const timings: StepTimings = {};
      allTimings.push(timings);
      try {
        failure = {
          ...(await capture(proofPage, folder, 'failed', timer, timings)),
          timings,
        };
      } catch (error) {
        failure = { captureError: String(error), timings };
      }
    }
    const result: JourneyResult = {
      feature,
      journey: testInfo.title,
      status: passed ? 'passed' : 'failed',
      error: passed
        ? null
        : stripVTControlCharacters(
            testInfo.errors.map((error) => error.message).join('\n\n') ||
              `The journey ended with the status ${testInfo.status}.`
          ),
      commit,
      dirty,
      buildId,
      baseURL,
      startedAt: startedAt.toISOString(),
      finishedAt: new Date().toISOString(),
      steps,
      timings: totalTimings(allTimings),
      observed,
      pageErrors,
      readiness: readiness.summary(),
      ...(failure && { failure }),
    };
    writeFileSync(
      join(folder, 'result.json'),
      `${JSON.stringify(result, null, 2)}\n`
    );
  },
});
export { expect };
