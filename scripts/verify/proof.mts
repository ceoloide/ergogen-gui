// The proof that `pnpm verify` keeps for each journey. The script
// scripts/verify/verify.mts and its Playwright configuration import this
// module. The journey fixture e2e/journeys/journey.ts writes the same
// result.json, but imports only the types: Playwright loads the journeys as
// CommonJS, which cannot load this ES module.
import { execFileSync } from 'node:child_process';
import {
  existsSync,
  mkdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { devices } from '@playwright/test';

/** The folder of all proof, from the root of the repository. */
export const PROOF_PATH = join('reports', 'verify');

/** The folder of the render counts, from the root of the repository. */
export const RENDERS_PATH = join('reports', 'renders');

// When a part of the page changes, Chromium draws only that part again, over
// the old picture. That changes the soft edge of a rounded corner by 1 or 2
// of 255 color levels, depending on what changed first. With this flag it draws
// each changed tile from the start.
const DRAW_WHOLE_TILES = '--disable-partial-raster';

/**
 * The sizes of the browser window that a journey runs at, with the options of
 * Playwright for each. `pnpm verify` runs the desktop size. `pnpm verify
 * --gallery` runs each size, one run after the other, and keeps the proof of a
 * size in its folder of reports/verify/.
 */
export const SIZES = {
  desktop: {
    name: 'Desktop',
    folder: '',
    use: {
      ...devices['Desktop Chrome'],
      viewport: { width: 1280, height: 720 },
      launchOptions: { args: [DRAW_WHOLE_TILES] },
    },
  },
  phone: {
    name: 'Pixel 10',
    folder: 'phone',
    // The device of Playwright: the viewport, the pixel ratio, touch, and the
    // mobile user agent of the phone. The phone layout hides controls that
    // the desktop layout shows. Without a limit, a click on one waits until
    // the test times out after 2 minutes, with an error that names no
    // locator. An action that waits 15 seconds fails with the locator.
    //
    // At the pixel ratio of a phone, Chromium places glyphs at fractions of a
    // pixel. There, the baseline that it takes for the 16 px text of the app
    // differs by 1 px between two loads of the same page, so the text of some
    // buttons moves. With whole pixels, each load draws the same picture.
    use: {
      ...devices['Pixel 10'],
      actionTimeout: 15_000,
      launchOptions: {
        args: [DRAW_WHOLE_TILES, '--disable-font-subpixel-positioning'],
      },
    },
  },
};

export type Size = keyof typeof SIZES;

/** The sizes, desktop first. */
export const SIZE_NAMES = Object.keys(SIZES) as Size[];

/** The folder of the proof at the size, from the root of the repository. */
export const proofPath = (size: Size) => join(PROOF_PATH, SIZES[size].folder);

/** A journey file is e2e/journeys/<feature>.journey.ts. */
export const JOURNEY_SUFFIX = '.journey.ts';

/**
 * How long each phase of a step took, in milliseconds. A phase that did not
 * start is missing.
 */
export interface StepTimings {
  /** The user action and the check of its result. */
  actionMs?: number;
  /** The wait until no generation runs or is due. */
  generationWaitMs?: number;
  /** All attempts, and the waits between them, until two are the same. */
  screenshotMs?: number;
  /** Each attempt at the screenshot, without the wait before it. */
  screenshotAttemptsMs?: number[];
  ariaMs?: number;
}

/**
 * The time of each phase over all steps of a journey and the proof of its
 * failure, in milliseconds, and the number of attempts at a screenshot.
 */
export interface JourneyTimings {
  actionMs: number;
  generationWaitMs: number;
  screenshotMs: number;
  screenshotAttempts: number;
  ariaMs: number;
}

export interface StepProof {
  /** The user action and its check, as the journey names the step. */
  name: string;
  /** `failed` also when the journey ended during the step, by a timeout. */
  status: 'passed' | 'failed';
  /** The action and the generation wait, without the proof. */
  durationMs: number;
  /** Missing in the proof of a checkout from before the timings. */
  timings?: StepTimings;
  /** The screenshot of the page after the step, in the folder of the feature. */
  screenshot?: string;
  /** The ARIA snapshot of the page after the step, in the same folder. */
  aria?: string;
}

/** The content of reports/verify/<feature>/result.json. */
export interface JourneyResult {
  feature: string;
  /** The title of the test in the journey file. Empty when it did not run. */
  journey: string;
  status: 'passed' | 'failed';
  /** Why the journey failed, or null when it passed. */
  error: string | null;
  commit: string;
  /** True when the working tree differed from the commit. */
  dirty: boolean;
  buildId: string;
  baseURL: string;
  startedAt: string;
  finishedAt: string;
  steps: StepProof[];
  /** Missing when the journey did not run, or ran before the timings. */
  timings?: JourneyTimings;
  /** Values that the journey read from the page, by name. */
  observed: Record<string, unknown>;
  /** Uncaught errors of the page. */
  pageErrors: string[];
  /** The summary from e2e/utils/readiness.ts: worker milestones and CPU use. */
  readiness: string;
  /** The screenshot and ARIA snapshot of the page when the journey failed. */
  failure?: {
    screenshot?: string;
    aria?: string;
    captureError?: string;
    timings?: StepTimings;
  };
}

export interface GitState {
  commit: string;
  dirty: boolean;
}

/** The commit of HEAD, and whether the working tree differs from it. */
export function gitState(cwd: string): GitState {
  const git = (...args: string[]) =>
    execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();
  return {
    commit: git('rev-parse', 'HEAD'),
    dirty: git('status', '--porcelain') !== '',
  };
}

export const resultFile = (featureDirectory: string) =>
  join(featureDirectory, 'result.json');

export function writeResult(featureDirectory: string, result: JourneyResult) {
  mkdirSync(featureDirectory, { recursive: true });
  writeFileSync(
    resultFile(featureDirectory),
    `${JSON.stringify(result, null, 2)}\n`
  );
}

/** The result in the folder, or null when the folder has none. */
export function readResult(featureDirectory: string): JourneyResult | null {
  const file = resultFile(featureDirectory);
  if (!existsSync(file)) return null;
  return JSON.parse(readFileSync(file, 'utf8')) as JourneyResult;
}

/**
 * A moment of a run that the servers of the Playwright configuration mark:
 * when the command of a server starts, when the build of that server ends, and
 * when every server answers.
 */
type Mark =
  'app-started' | 'app-built' | 'next-started' | 'next-built' | 'servers-ready';

/** The file whose modification time is the moment, in the folder of the run. */
export const markFile = (buildDir: string, mark: Mark) =>
  join(buildDir, 'marks', mark);

export function markPhase(buildDir: string, mark: Mark) {
  mkdirSync(join(buildDir, 'marks'), { recursive: true });
  writeFileSync(markFile(buildDir, mark), '');
}

/** How long the builds and the servers of a run took, in milliseconds. */
export interface ServerTimings {
  /** `pnpm build`. Missing when the run served the build of an earlier run. */
  appBuildMs?: number | undefined;
  /** The build of the next version, which only the offline journey needs. */
  nextBuildMs?: number | undefined;
  /** From the build of the app until its server answers a poll of Playwright. */
  appServerMs?: number | undefined;
  /** The same for the server of the offline journey, with its copy of the app. */
  offlineServerMs?: number | undefined;
}

/**
 * Reads the marks in the folder of the run. A time is missing when a mark is,
 * as after a failed build. Playwright starts the second server once the first
 * one answers.
 */
export function readServerTimings(buildDir: string): ServerTimings {
  const at = (mark: Mark) =>
    statSync(markFile(buildDir, mark), { throwIfNoEntry: false })?.mtimeMs;
  const between = (from: number | undefined, to: number | undefined) =>
    from === undefined || to === undefined ? undefined : Math.round(to - from);
  const appStarted = at('app-started');
  const appBuilt = at('app-built');
  const nextStarted = at('next-started');
  const nextBuilt = at('next-built');
  const ready = at('servers-ready');
  return {
    appBuildMs: between(appStarted, appBuilt),
    nextBuildMs: between(nextStarted, nextBuilt),
    appServerMs: between(appBuilt ?? appStarted, nextStarted ?? ready),
    offlineServerMs: between(nextBuilt ?? nextStarted, ready),
  };
}

/** The content of timings.json in the proof folder of a size. */
export interface RunTimings extends ServerTimings {
  /** The timings of each journey that ran, by feature. */
  journeys: Record<string, JourneyTimings>;
}

export const TIMINGS_FILE = 'timings.json';

export function writeTimings(folder: string, timings: object) {
  writeFileSync(
    join(folder, TIMINGS_FILE),
    `${JSON.stringify(timings, null, 2)}\n`
  );
}

/** The timings of the run whose proof the folder holds, or null. */
export function readTimings(folder: string): RunTimings | null {
  const file = join(folder, TIMINGS_FILE);
  return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : null;
}
