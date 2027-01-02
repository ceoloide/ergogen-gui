// @vitest-environment node
import { execFileSync } from 'node:child_process';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  symlinkSync,
  utimesSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { reachNoHostName } from '../e2e/utils/hostNames';
import {
  markFile,
  markPhase,
  proofPath,
  readServerTimings,
  type JourneyResult,
  type JourneyTimings,
  type RunTimings,
  type Size,
} from '../scripts/verify/proof.mts';
import serversReady from '../scripts/verify/servers-ready.mts';
import {
  type Context,
  type GalleryTimings,
  main,
  type RunPlaywright,
  verify,
} from '../scripts/verify/verify.mts';
import { defined } from './defined';
import { clearGitRepositoryEnv } from './git-env';

clearGitRepositoryEnv();

const git = (root: string, ...args: string[]) =>
  execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();

const commitAll = (root: string, message: string) => {
  git(root, 'add', '.');
  git(
    root,
    '-c',
    'user.name=Test',
    '-c',
    'user.email=test@example.com',
    'commit',
    '--quiet',
    '-m',
    message
  );
  return git(root, 'rev-parse', 'HEAD');
};

const addJourney = (root: string, feature: string) =>
  writeFileSync(join(root, 'e2e', 'journeys', `${feature}.journey.ts`), '');

const writeVersion = (root: string, version: string) =>
  writeFileSync(join(root, 'package.json'), JSON.stringify({ version }));

/** A Playwright configuration that runs the size that VERIFY_SIZE names. */
const writeConfigWithSizes = (root: string) => {
  mkdirSync(join(root, 'scripts', 'verify'), { recursive: true });
  writeFileSync(
    join(root, 'scripts', 'verify', 'playwright.config.mts'),
    'export const size = process.env.VERIFY_SIZE;\n'
  );
};

/**
 * A repository on the branch main with one commit, a journey file for each
 * feature, a Playwright configuration that runs each size, a package in
 * node_modules, and the version 0.1.0.
 */
function fakeRepository(features: string[]) {
  const root = mkdtempSync(join(tmpdir(), 'verify-test-'));
  git(root, 'init', '--quiet', '--initial-branch=main');
  writeFileSync(join(root, '.node-version'), `${process.versions.node}\n`);
  writeFileSync(join(root, '.gitignore'), 'reports/\nnode_modules/\n');
  mkdirSync(join(root, 'node_modules', 'some-package'), { recursive: true });
  writeFileSync(join(root, 'node_modules', 'some-package', 'index.js'), '');
  mkdirSync(join(root, 'e2e', 'journeys'), { recursive: true });
  writeFileSync(join(root, 'e2e', 'journeys', 'journey.ts'), '');
  for (const feature of features) addJourney(root, feature);
  writeConfigWithSizes(root);
  writeVersion(root, '0.1.0');
  return { root, commit: commitAll(root, 'journeys') };
}

const proofFolder = (root: string, feature: string, size: Size = 'desktop') =>
  join(root, proofPath(size), feature);

const readProof = (root: string, feature: string): JourneyResult =>
  JSON.parse(
    readFileSync(join(proofFolder(root, feature), 'result.json'), 'utf8')
  );

/** A variable that `verify` must set for each run. */
const envOf = (env: Record<string, string>, name: string) =>
  defined(env[name], name);

const JOURNEY_TIMINGS: JourneyTimings = {
  actionMs: 200,
  generationWaitMs: 1000,
  screenshotMs: 160,
  screenshotAttempts: 2,
  ariaMs: 5,
};

/**
 * Marks the moments of a run in its folder, in milliseconds after a fixed time,
 * as the servers do.
 */
function writeMarks(
  buildDir: string,
  marks: Partial<Record<Parameters<typeof markPhase>[1], number>>
) {
  for (const mark of Object.keys(marks) as (keyof typeof marks)[]) {
    markPhase(buildDir, mark);
    const time = 1_800_000_000 + defined(marks[mark], mark) / 1000;
    utimesSync(markFile(buildDir, mark), time, time);
  }
}

/** A result with one step and its screenshot, which holds `picture`. */
function writeStepProof(folder: string, picture: string) {
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, '01-open-the-app.png'), picture);
  writeFileSync(
    join(folder, 'result.json'),
    JSON.stringify({
      status: 'passed',
      commit: '0'.repeat(40),
      dirty: false,
      steps: [
        {
          name: 'Open the app',
          status: 'passed',
          screenshot: '01-open-the-app.png',
        },
      ],
      timings: JOURNEY_TIMINGS,
    })
  );
}

/** A result that a journey writes, with only the fields that the tests read. */
function writeJourneyResult(
  root: string,
  feature: string,
  status: 'passed' | 'failed',
  size: Size = 'desktop'
) {
  mkdirSync(proofFolder(root, feature, size), { recursive: true });
  writeFileSync(
    join(proofFolder(root, feature, size), 'result.json'),
    JSON.stringify({ feature, status, steps: [] })
  );
}

describe('pnpm verify', () => {
  let root: string;
  let commit: string;
  let printed: string[];
  let runs: Parameters<RunPlaywright>[0][];
  let errors: string[];

  /** The run of Playwright with this index, which must have happened. */
  const runAt = (index: number) => defined(runs[index], `run ${index}`);

  // A context whose Playwright runs `journeys` in the checkout at `runRoot`
  // and exits with `status`.
  const context = (
    status: number,
    journeys: (env: Record<string, string>, runRoot: string) => void = () => {}
  ): Context => ({
    root,
    print: (line) => printed.push(line),
    runPlaywright: async (options) => {
      runs.push(options);
      const { VERIFY_BUILD_DIR } = options.env;
      if (VERIFY_BUILD_DIR) mkdirSync(VERIFY_BUILD_DIR, { recursive: true });
      journeys(options.env, options.root);
      return status;
    },
  });

  // Journeys that keep, at the size of the run, a screenshot that differs
  // between this checkout and any other checkout.
  const picturesByCheckout = (env: Record<string, string>, runRoot: string) => {
    for (const feature of envOf(env, 'VERIFY_FEATURES').split(',')) {
      writeStepProof(
        proofFolder(runRoot, feature, env.VERIFY_SIZE as Size),
        runRoot === root ? 'this checkout' : 'base'
      );
    }
  };

  // Where each run ran, and at which size.
  const runSizes = () =>
    runs.map((run) => [
      run.root === root ? 'this checkout' : 'base',
      run.env.VERIFY_SIZE,
    ]);

  // Where each run ran, and the version that it gives to its builds.
  const runVersions = () =>
    runs.map((run) => [
      run.root === root ? 'this checkout' : 'base',
      run.env.VERIFY_GUI_VERSION,
    ]);

  const galleryPage = () => join(root, 'reports', 'gallery', 'index.html');

  const readRunTimings = (): RunTimings =>
    JSON.parse(
      readFileSync(join(root, proofPath('desktop'), 'timings.json'), 'utf8')
    );

  const readGalleryTimings = (): GalleryTimings =>
    JSON.parse(
      readFileSync(join(root, 'reports', 'gallery', 'timings.json'), 'utf8')
    );

  beforeEach(() => {
    ({ root, commit } = fakeRepository(['generate', 'share']));
    printed = [];
    runs = [];
    errors = [];
    vi.spyOn(console, 'error').mockImplementation((line: string) => {
      errors.push(line);
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    rmSync(root, { recursive: true, force: true });
  });

  it('lists the features that have a journey', async () => {
    // Act
    const status = await main(['--list'], context(0));

    // Assert
    expect(status).toBe(0);
    expect(printed).toEqual(['generate', 'share']);
    expect(runs).toHaveLength(0);
  });

  it('exits with 2 for a feature without a journey and runs nothing', async () => {
    // Act
    const status = await main(['generate', 'export'], context(0));

    // Assert
    expect(status).toBe(2);
    expect(errors.join('\n')).toContain(
      'No journey for export. The features are: generate, share.'
    );
    expect(runs).toHaveLength(0);
  });

  it.each([[['generate']], [[]], [['--gallery', '--base', 'main']]])(
    'exits with 2 for a journey named phone and keeps the phone proof, for %j',
    async (args) => {
      // Arrange
      addJourney(root, 'phone');
      writeJourneyResult(root, 'generate', 'passed', 'phone');

      // Act
      const status = await main(args, context(0));

      // Assert
      expect(status).toBe(2);
      expect(errors.join('\n')).toContain(
        'e2e/journeys/phone.journey.ts has the name of the folder reports/verify/phone/'
      );
      expect(runs).toHaveLength(0);
      expect(
        readFileSync(
          join(proofFolder(root, 'generate', 'phone'), 'result.json'),
          'utf8'
        )
      ).toContain('"passed"');
    }
  );

  it('runs the chosen journey with a new build and removes the build after', async () => {
    // Arrange: proof of an earlier run, which the new run must replace
    writeJourneyResult(root, 'generate', 'failed');
    writeFileSync(join(proofFolder(root, 'generate'), 'old.png'), '');
    let oldProofDuringRun = true;

    // Act
    const status = await main(
      ['generate'],
      context(0, () => {
        oldProofDuringRun = existsSync(proofFolder(root, 'generate'));
        writeJourneyResult(root, 'generate', 'passed');
      })
    );

    // Assert
    expect(status).toBe(0);
    expect(oldProofDuringRun).toBe(false);
    expect(runs).toHaveLength(1);
    const { env, log } = runAt(0);
    expect(env.VERIFY_FEATURES).toBe('generate');
    expect(env.VERIFY_SIZE).toBe('desktop');
    expect(env.VERIFY_URL).toBeUndefined();
    expect(dirname(envOf(env, 'VERIFY_BUILD_DIR'))).toBe(tmpdir());
    expect(existsSync(envOf(env, 'VERIFY_BUILD_DIR'))).toBe(false);
    expect(env.VERIFY_BUILDS_DIR).toBeUndefined();
    expect(env.VERIFY_NEXT_BUILD_ID).toBeUndefined();
    expect(log).toBe(join(root, 'reports', 'verify', 'playwright.log'));
    expect(readProof(root, 'generate').status).toBe('passed');
    expect(printed).toEqual([
      'generate: passed. Proof in reports/verify/generate/.',
    ]);
  });

  it('runs every journey without a feature', async () => {
    // Act
    const status = await main(
      [],
      context(0, () => {
        writeJourneyResult(root, 'generate', 'passed');
        writeJourneyResult(root, 'share', 'passed');
      })
    );

    // Assert
    expect(status).toBe(0);
    expect(runAt(0).env.VERIFY_FEATURES).toBe('generate,share');
  });

  it('runs the chosen journey against the URL of --url', async () => {
    // Arrange
    const url = 'https://0a1b2c3d.ergogen-gui-preview.pages.dev';

    // Act
    const status = await main(
      ['--url', url, 'generate'],
      context(0, () => writeJourneyResult(root, 'generate', 'passed'))
    );

    // Assert
    expect(status).toBe(0);
    expect(runAt(0).env).toMatchObject({
      VERIFY_URL: url,
      VERIFY_FEATURES: 'generate',
    });
    expect(printed).toEqual([
      'generate: passed. Proof in reports/verify/generate/.',
    ]);
  });

  it('tells the journey that the app at the URL can have an analytics tag', async () => {
    // Act
    const status = await verify(
      ['generate'],
      context(0, () => writeJourneyResult(root, 'generate', 'passed')),
      { url: 'https://example.com/', tagged: true }
    );

    // Assert
    expect(status).toBe(0);
    expect(runAt(0).env).toMatchObject({
      VERIFY_URL: 'https://example.com/',
      VERIFY_TAGGED: 'true',
    });
  });

  it.each([
    [['--url', 'https://example.com'], 'needs the features'],
    [['--url', 'example.com', 'generate'], 'needs an http or https URL'],
    [['--url', 'file:///tmp/app', 'generate'], 'needs an http or https URL'],
    [['--url', 'https://example.com', 'offline'], 'serves builds of its own'],
    [['--url', 'https://example.com', '--gallery'], 'not both'],
    [['--list', '--url', 'https://example.com'], 'take no feature'],
  ])('exits with 2 and runs nothing for %j', async (args, reason) => {
    // Arrange
    addJourney(root, 'offline');

    // Act
    const status = await main(args, context(0));

    // Assert
    expect(status).toBe(2);
    expect(errors.join('\n')).toContain(reason);
    expect(runs).toHaveLength(0);
  });

  it('exits with 1 when a journey failed', async () => {
    // Act
    const status = await main(
      [],
      context(1, () => {
        writeJourneyResult(root, 'generate', 'passed');
        writeJourneyResult(root, 'share', 'failed');
      })
    );

    // Assert
    expect(status).toBe(1);
    expect(printed).toEqual([
      'generate: passed. Proof in reports/verify/generate/.',
      'share: failed. Proof in reports/verify/share/.',
    ]);
  });

  it('writes a failed result for a journey that wrote none, as after a failed build', async () => {
    // Act
    const status = await main(['generate'], context(1));

    // Assert
    expect(status).toBe(1);
    const result = readProof(root, 'generate');
    expect(result).toMatchObject({
      feature: 'generate',
      status: 'failed',
      commit,
      dirty: false,
      buildId: runAt(0).env.VERIFY_BUILD_ID,
      steps: [],
    });
    expect(result.error).toBe(
      'The journey wrote no result. Playwright exited with status 1. Read reports/verify/playwright.log, which can show a failed build.'
    );
    expect(existsSync(envOf(runAt(0).env, 'VERIFY_BUILD_DIR'))).toBe(false);
  });

  it('exits with 1 when Playwright failed although every journey passed', async () => {
    // Act
    const status = await main(
      ['generate'],
      context(1, () => writeJourneyResult(root, 'generate', 'passed'))
    );

    // Assert
    expect(status).toBe(1);
    expect(printed.at(-1)).toBe(
      'Every journey passed, but Playwright exited with status 1. Read reports/verify/playwright.log.'
    );
  });

  it('removes the build when Playwright cannot start', async () => {
    // Arrange
    const runPlaywright: RunPlaywright = async (options) => {
      runs.push(options);
      mkdirSync(envOf(options.env, 'VERIFY_BUILD_DIR'), { recursive: true });
      throw new Error('spawn pnpm ENOENT');
    };

    // Act
    const run = main(['generate'], { ...context(0), runPlaywright });

    // Assert
    await expect(run).rejects.toThrow('spawn pnpm ENOENT');
    expect(existsSync(envOf(runAt(0).env, 'VERIFY_BUILD_DIR'))).toBe(false);
  });

  it('writes the times of the builds, the servers, and each journey that has timings', async () => {
    // Arrange: a run of both servers, and a journey from before the timings
    const journeys = (env: Record<string, string>) => {
      writeMarks(envOf(env, 'VERIFY_BUILD_DIR'), {
        'app-started': 0,
        'app-built': 20_000,
        'next-started': 21_500,
        'next-built': 33_500,
        'servers-ready': 35_750,
      });
      writeStepProof(proofFolder(root, 'generate'), 'picture');
      writeJourneyResult(root, 'share', 'passed');
    };

    // Act
    const status = await main([], context(0, journeys));

    // Assert
    expect(status).toBe(0);
    expect(readRunTimings()).toEqual({
      appBuildMs: 20_000,
      nextBuildMs: 12_000,
      appServerMs: 1500,
      offlineServerMs: 2250,
      journeys: { generate: JOURNEY_TIMINGS },
    });
  });

  it('replaces the times of an earlier run, and keeps the exit status, when the build fails', async () => {
    // Arrange
    mkdirSync(join(root, proofPath('desktop')), { recursive: true });
    writeFileSync(
      join(root, proofPath('desktop'), 'timings.json'),
      '{ "appBuildMs": 1, "journeys": {} }'
    );

    // Act
    const status = await main(
      ['generate'],
      context(1, (env) =>
        writeMarks(envOf(env, 'VERIFY_BUILD_DIR'), { 'app-started': 0 })
      )
    );

    // Assert
    expect(status).toBe(1);
    expect(readRunTimings()).toEqual({ journeys: {} });
  });

  it('writes the times of every run and of the base setup beside the gallery', async () => {
    // Arrange: only the first size of a side builds
    const journeys = (env: Record<string, string>, runRoot: string) => {
      picturesByCheckout(env, runRoot);
      writeMarks(envOf(env, 'VERIFY_BUILD_DIR'), {
        'app-started': 0,
        ...(env.VERIFY_SIZE === 'desktop' && { 'app-built': 20_000 }),
        'servers-ready': 21_000,
      });
    };

    // Act
    const status = await main(['--gallery', 'generate'], context(0, journeys));

    // Assert
    expect(status).toBe(0);
    const ms = expect.any(Number);
    const built = { appBuildMs: 20_000, appServerMs: 1000 };
    const served = { appServerMs: 21_000 };
    const proof = { journeys: { generate: JOURNEY_TIMINGS } };
    expect(readGalleryTimings()).toEqual({
      dependencyCheckMs: ms,
      worktreeSetupMs: ms,
      galleryMs: ms,
      runs: [
        { side: 'head', size: 'desktop', ...built, ...proof },
        { side: 'head', size: 'phone', ...served, ...proof },
        { side: 'base', size: 'desktop', ...built, ...proof },
        { side: 'base', size: 'phone', ...served, ...proof },
      ],
    });
  });

  it('writes no time of a base setup with --base-proof, whose proof can lack timings', async () => {
    // Act
    const status = await main(
      ['--gallery', '--base-proof', join(root, 'e2e'), 'generate'],
      context(0, picturesByCheckout)
    );

    // Assert
    expect(status).toBe(0);
    const { runs: timedRuns, ...gallery } = readGalleryTimings();
    expect(gallery).toEqual({ galleryMs: expect.any(Number) });
    expect(timedRuns.map(({ side, size }) => [side, size])).toEqual([
      ['head', 'desktop'],
      ['head', 'phone'],
    ]);
  });

  it('fails the doctor when Node.js differs from .node-version', async () => {
    // Arrange
    writeFileSync(join(root, '.node-version'), '0.0.1\n');

    // Act
    const status = await main(['--doctor'], context(0));

    // Assert
    expect(status).toBe(1);
    expect(printed).toContain(
      `fail Node.js ${process.versions.node}, and .node-version pins 0.0.1.`
    );
    expect(printed).toContain('ok   Journeys: generate, share.');
    expect(runs).toHaveLength(0);
  });

  it('writes the gallery against the proof in a base folder, and exits with the status of this checkout', async () => {
    // Arrange: the proof of the base at both sizes, as a copy of
    // reports/verify/ holds it
    const baseFolder = join(root, 'base-proof');
    writeStepProof(join(baseFolder, 'generate'), 'base');
    writeStepProof(join(baseFolder, 'phone', 'generate'), 'this checkout');
    writeStepProof(join(baseFolder, 'share'), 'this checkout');
    writeStepProof(join(baseFolder, 'phone', 'share'), 'base');

    // Act
    const status = await main(
      ['--gallery', '--base-proof', baseFolder],
      context(1, picturesByCheckout)
    );

    // Assert
    expect(status).toBe(1);
    expect(runSizes()).toEqual([
      ['this checkout', 'desktop'],
      ['this checkout', 'phone'],
    ]);
    expect(runVersions()).toEqual([
      ['this checkout', undefined],
      ['this checkout', undefined],
    ]);
    expect(existsSync(galleryPage())).toBe(true);
    expect(printed.slice(-5)).toEqual([
      'generate, Desktop, 1280 × 720: 1 of 1 steps marked.',
      'share, Pixel 10, 360 × 732: 1 of 1 steps marked.',
      'Desktop, 1280 × 720: 1 of 2 steps marked.',
      'Pixel 10, 360 × 732: 1 of 2 steps marked.',
      'Gallery in reports/gallery/index.html.',
    ]);
  });

  it('runs the phone size after a journey failed at the desktop size, and exits with 1', async () => {
    // Act
    const status = await main(
      ['--gallery', '--base-proof', join(root, 'e2e')],
      context(0, (env) => {
        const size = env.VERIFY_SIZE as Size;
        writeJourneyResult(root, 'generate', 'passed', size);
        writeJourneyResult(
          root,
          'share',
          size === 'desktop' ? 'failed' : 'passed',
          size
        );
      })
    );

    // Assert
    expect(status).toBe(1);
    expect(runSizes()).toEqual([
      ['this checkout', 'desktop'],
      ['this checkout', 'phone'],
    ]);
    expect(printed).toContain('share: failed. Proof in reports/verify/share/.');
    expect(printed).toContain(
      'share: passed. Proof in reports/verify/phone/share/.'
    );
  });

  it('keeps the desktop proof of a journey that failed only at the phone size, and exits with 1', async () => {
    // Arrange
    writeStepProof(join(root, 'base-proof', 'share'), 'base');

    // Act
    const status = await main(
      ['--gallery', '--base-proof', join(root, 'base-proof'), 'share'],
      context(0, (env) => {
        const size = env.VERIFY_SIZE as Size;
        if (size === 'desktop') {
          writeStepProof(proofFolder(root, 'share'), 'this checkout');
        } else {
          writeJourneyResult(root, 'share', 'failed', size);
        }
      })
    );

    // Assert
    expect(status).toBe(1);
    expect(printed.slice(0, 2)).toEqual([
      'share: passed. Proof in reports/verify/share/.',
      'share: failed. Proof in reports/verify/phone/share/.',
    ]);
    expect(readProof(root, 'share').status).toBe('passed');
    expect(
      existsSync(join(proofFolder(root, 'share'), '01-open-the-app.png'))
    ).toBe(true);
    expect(
      readFileSync(
        join(root, proofPath('phone'), 'share', 'result.json'),
        'utf8'
      )
    ).toContain('"failed"');
  });

  it('runs the journeys of main in a worktree with the dependencies of this checkout, and removes the worktree', async () => {
    // Arrange
    let baseHadDependencies = false;

    // Act
    const status = await main(
      ['--gallery'],
      context(0, (env, runRoot) => {
        picturesByCheckout(env, runRoot);
        if (runRoot !== root) {
          baseHadDependencies = existsSync(
            join(runRoot, 'node_modules', 'some-package', 'index.js')
          );
        }
      })
    );

    // Assert
    expect(status).toBe(0);
    expect(runSizes()).toEqual([
      ['this checkout', 'desktop'],
      ['this checkout', 'phone'],
      ['base', 'desktop'],
      ['base', 'phone'],
    ]);
    const baseRoot = runAt(2).root;
    expect(runAt(3).root).toBe(baseRoot);
    expect(baseRoot).toContain('ergogen-gui-gallery-');
    expect(baseHadDependencies).toBe(true);
    expect(existsSync(dirname(baseRoot))).toBe(false);
    expect(git(root, 'worktree', 'list', '--porcelain')).not.toContain(
      baseRoot
    );
    expect(
      existsSync(join(root, 'node_modules', 'some-package', 'index.js'))
    ).toBe(true);
    expect(existsSync(galleryPage())).toBe(true);
    expect(printed.slice(-3)).toEqual([
      'Desktop, 1280 × 720: 2 of 2 steps marked.',
      'Pixel 10, 360 × 732: 2 of 2 steps marked.',
      'Gallery in reports/gallery/index.html.',
    ]);
  });

  // Playwright that, like a configuration with a builds folder, builds into
  // VERIFY_BUILDS_DIR, serves from a copy in VERIFY_BUILD_DIR, and throws at
  // the run with the index `throwAt`.
  const buildingPlaywright =
    (runFolderExisted: boolean[], throwAt = -1): RunPlaywright =>
    async (options) => {
      const { env } = options;
      runs.push(options);
      runFolderExisted.push(existsSync(envOf(env, 'VERIFY_BUILD_DIR')));
      mkdirSync(join(envOf(env, 'VERIFY_BUILDS_DIR'), 'app'), {
        recursive: true,
      });
      mkdirSync(join(envOf(env, 'VERIFY_BUILD_DIR'), 'served'), {
        recursive: true,
      });
      writeFileSync(
        join(envOf(env, 'VERIFY_BUILD_DIR'), 'served', 'build-id.txt'),
        envOf(env, 'VERIFY_BUILD_ID')
      );
      if (runs.length - 1 === throwAt) throw new Error('Playwright crashed');
      picturesByCheckout(env, options.root);
      return 0;
    };

  it('serves the same builds at every size of one side, from a new run folder in each run, and removes them after', async () => {
    // Arrange
    const runFolderExisted: boolean[] = [];

    // Act
    const status = await main(['--gallery'], {
      ...context(0),
      runPlaywright: buildingPlaywright(runFolderExisted),
    });

    // Assert
    expect(status).toBe(0);
    expect(runSizes()).toEqual([
      ['this checkout', 'desktop'],
      ['this checkout', 'phone'],
      ['base', 'desktop'],
      ['base', 'phone'],
    ]);
    expect(runFolderExisted).toEqual([false, false, false, false]);
    const runFolders = runs.map((run) => run.env.VERIFY_BUILD_DIR);
    expect(new Set(runFolders).size).toBe(4);
    const buildsOf = (index: number) => {
      const { env } = runAt(index);
      return [
        env.VERIFY_BUILD_ID,
        env.VERIFY_NEXT_BUILD_ID,
        env.VERIFY_BUILDS_DIR,
      ];
    };
    const head = buildsOf(0);
    const base = buildsOf(2);
    expect(buildsOf(1)).toEqual(head);
    expect(buildsOf(3)).toEqual(base);
    head.forEach((value, index) => expect(base[index]).not.toBe(value));
    for (const { env } of runs) {
      expect(existsSync(envOf(env, 'VERIFY_BUILD_DIR'))).toBe(false);
      expect(existsSync(envOf(env, 'VERIFY_BUILDS_DIR'))).toBe(false);
    }
  });

  it.each([
    ['this checkout', 1],
    ['the base', 3],
  ])(
    'removes the builds of each side when a run of %s throws',
    async (_side, throwAt) => {
      // Arrange
      const runFolderExisted: boolean[] = [];

      // Act
      const run = main(['--gallery'], {
        ...context(0),
        runPlaywright: buildingPlaywright(runFolderExisted, throwAt),
      });

      // Assert
      await expect(run).rejects.toThrow('Playwright crashed');
      expect(runs).toHaveLength(throwAt + 1);
      for (const { env } of runs) {
        expect(existsSync(envOf(env, 'VERIFY_BUILD_DIR'))).toBe(false);
        expect(existsSync(envOf(env, 'VERIFY_BUILDS_DIR'))).toBe(false);
      }
    }
  );

  it('runs a base from before the phone size only at the desktop size', async () => {
    // Arrange: a base whose Playwright configuration does not read
    // VERIFY_SIZE, and so would run the desktop size again
    writeFileSync(
      join(root, 'scripts', 'verify', 'playwright.config.mts'),
      'export default {};\n'
    );
    commitAll(root, 'configuration from before the phone size');

    // Act
    const status = await main(['--gallery'], context(0, picturesByCheckout));

    // Assert
    expect(status).toBe(0);
    expect(runSizes()).toEqual([
      ['this checkout', 'desktop'],
      ['this checkout', 'phone'],
      ['base', 'desktop'],
    ]);
    expect(readFileSync(galleryPage(), 'utf8')).toContain(
      'The base has no proof for this feature at this size.'
    );
  });

  it('turns off the dependency check of pnpm in each run, so that no run installs', async () => {
    // Act
    const status = await main(['--gallery'], context(0, picturesByCheckout));

    // Assert
    expect(status).toBe(0);
    expect(
      runs.map((run) => run.env.pnpm_config_verify_deps_before_run)
    ).toEqual(['false', 'false', 'false', 'false']);
  });

  it('gives the base the packages, shims, and engine of this checkout, but not its pnpm state or caches', async () => {
    // Arrange
    const nodeModules = join(root, 'node_modules');
    for (const folder of ['.bin', '.pnpm', '.ergogen-engine', '.vite']) {
      mkdirSync(join(nodeModules, folder));
    }
    writeFileSync(join(nodeModules, '.pnpm-workspace-state-v1.json'), '{}');
    writeFileSync(join(nodeModules, '.modules.yaml'), '');
    let baseEntries: string[] = [];

    // Act: the first run of the base lists its node_modules, then writes a
    // cache as a build does
    const status = await main(
      ['--gallery', 'generate'],
      context(0, (env, runRoot) => {
        picturesByCheckout(env, runRoot);
        if (runRoot === root || env.VERIFY_SIZE !== 'desktop') return;
        const baseModules = join(runRoot, 'node_modules');
        baseEntries = readdirSync(baseModules).sort();
        mkdirSync(join(baseModules, '.vite', 'deps'), { recursive: true });
        writeFileSync(join(baseModules, '.vite', 'deps', 'base.js'), '');
      })
    );

    // Assert
    expect(status).toBe(0);
    expect(baseEntries).toEqual([
      '.bin',
      '.ergogen-engine',
      '.pnpm',
      'some-package',
    ]);
    expect(readdirSync(join(nodeModules, '.vite'))).toEqual([]);
  });

  it('runs in the base only the journeys that the base has', async () => {
    // Arrange
    addJourney(root, 'export');
    commitAll(root, 'export journey');

    // Act
    const status = await main(
      ['--gallery', '--base', commit],
      context(0, picturesByCheckout)
    );

    // Assert
    expect(status).toBe(0);
    expect(runs.map((run) => run.env.VERIFY_FEATURES)).toEqual([
      'export,generate,share',
      'export,generate,share',
      'generate,share',
      'generate,share',
    ]);
    expect(readFileSync(galleryPage(), 'utf8')).toContain(
      'The base has no proof for this feature at this size.'
    );
  });

  it('builds only the base with the version that this checkout shows', async () => {
    // Arrange: a change to the web app, which raises the version that this
    // checkout shows above that of the base
    mkdirSync(join(root, 'src/app'), { recursive: true });
    writeFileSync(join(root, 'src/app/App.tsx'), '');
    commitAll(root, 'change the web app');

    // Act
    const status = await main(
      ['--gallery', '--base', commit],
      context(0, picturesByCheckout)
    );

    // Assert
    expect(status).toBe(0);
    expect(runVersions()).toEqual([
      ['this checkout', undefined],
      ['this checkout', undefined],
      ['base', '0.1.1'],
      ['base', '0.1.1'],
    ]);
  });

  it('leaves the base its own version when package.json has another version there', async () => {
    // Arrange
    writeVersion(root, '0.2.0');
    commitAll(root, 'release');

    // Act
    const status = await main(
      ['--gallery', '--base', commit],
      context(0, picturesByCheckout)
    );

    // Assert
    expect(status).toBe(0);
    expect(runVersions()).toEqual([
      ['this checkout', undefined],
      ['this checkout', undefined],
      ['base', undefined],
      ['base', undefined],
    ]);
  });

  it('removes the worktree and writes no gallery when the run stops in the base', async () => {
    // Act
    const status = await main(
      ['--gallery', 'generate'],
      context(0, (env, runRoot) => {
        picturesByCheckout(env, runRoot);
        if (runRoot !== root) process.emit('SIGINT');
      })
    );

    // Assert
    expect(status).toBe(1);
    expect(runSizes()).toEqual([
      ['this checkout', 'desktop'],
      ['this checkout', 'phone'],
      ['base', 'desktop'],
    ]);
    expect(existsSync(dirname(runAt(2).root))).toBe(false);
    expect(git(root, 'worktree', 'list', '--porcelain')).not.toContain(
      runAt(2).root
    );
    expect(existsSync(galleryPage())).toBe(false);
    expect(printed.at(-1)).toBe('The run stopped before the gallery.');
  });

  it('exits with 2 before any run when the base has other dependencies', async () => {
    // Arrange
    writeFileSync(join(root, 'pnpm-lock.yaml'), 'lockfileVersion: 1\n');
    commitAll(root, 'lockfile');
    writeFileSync(join(root, 'pnpm-lock.yaml'), 'lockfileVersion: 2\n');

    // Act
    const status = await main(['--gallery'], context(0));

    // Assert
    expect(status).toBe(2);
    expect(errors.join('\n')).toContain(
      'The base main has other dependencies than this checkout'
    );
    expect(runs).toHaveLength(0);
  });

  it.each([
    join('reports', 'verify'),
    join('reports', 'verify', 'generate'),
    join('reports', 'gallery'),
    'reports',
    '.',
    'link-to-proof',
  ])(
    'exits with 2 and keeps the proof when --base-proof %s overlaps a folder that the run replaces',
    async (folder) => {
      // Arrange: the proof of a run of the base, kept in this checkout
      writeStepProof(proofFolder(root, 'generate'), 'base');
      mkdirSync(join(root, 'reports', 'gallery'));
      symlinkSync(join(root, 'reports', 'verify'), join(root, 'link-to-proof'));

      // Act
      const status = await main(
        ['--gallery', '--base-proof', join(root, folder)],
        context(0, picturesByCheckout)
      );

      // Assert
      expect(status).toBe(2);
      expect(runs).toHaveLength(0);
      expect(errors.join('\n')).toContain(
        'overlaps reports/verify/ or reports/gallery/'
      );
      expect(
        readFileSync(
          join(proofFolder(root, 'generate'), '01-open-the-app.png'),
          'utf8'
        )
      ).toBe('base');
    }
  );

  it.each([
    ['a feature folder', 'generate'],
    ['a picture', join('generate', '01-open-the-app.png')],
    ['a feature folder that the run has not written yet', 'share'],
  ])(
    'exits with 2 and keeps the proof when %s in --base-proof links into reports/verify',
    async (_, path) => {
      // Arrange: the proof of a run of the base, kept in this checkout, and a
      // folder outside reports/ with a link to the same path in reports/verify
      writeStepProof(proofFolder(root, 'generate'), 'base');
      const baseFolder = join(root, 'base-proof');
      mkdirSync(dirname(join(baseFolder, path)), { recursive: true });
      symlinkSync(
        join(root, 'reports', 'verify', path),
        join(baseFolder, path)
      );

      // Act
      const status = await main(
        ['--gallery', '--base-proof', baseFolder],
        context(0, picturesByCheckout)
      );

      // Assert
      expect(status).toBe(2);
      expect(runs).toHaveLength(0);
      expect(errors.join('\n')).toContain(
        'overlaps reports/verify/ or reports/gallery/'
      );
      expect(
        readFileSync(
          join(proofFolder(root, 'generate'), '01-open-the-app.png'),
          'utf8'
        )
      ).toBe('base');
    }
  );

  it.each([
    [['--base', 'main']],
    [['--gallery', '--base', 'no-such-branch']],
    [['--gallery', '--base-proof', 'no-such-folder']],
    [['--gallery', '--base', 'main', '--base-proof', '.']],
    [['--list', '--gallery']],
    [['--renders', 'generate']],
    [['--renders', '--gallery']],
    [['--renders', '--url', 'https://example.com']],
  ])('exits with 2 and runs nothing for %j', async (args) => {
    // Act
    const status = await main(args, context(0));

    // Assert
    expect(status).toBe(2);
    expect(runs).toHaveLength(0);
  });

  const writeRenderCounts = () =>
    writeFileSync(
      join(root, 'reports', 'renders', 'result.json'),
      JSON.stringify({
        reactVersion: '19.0.0',
        typing: { commits: 1, renders: { Editor: 1 } },
        settled: { commits: 4, renders: { Editor: 3, Button: 3, App: 7 } },
      })
    );

  it('counts the renders with --renders and prints them, most renders first', async () => {
    // Act
    const status = await main(['--renders'], context(0, writeRenderCounts));

    // Assert
    expect(status).toBe(0);
    expect(runs).toHaveLength(1);
    expect(runAt(0).env.VERIFY_RENDERS).toBe('true');
    expect(runAt(0).env.VERIFY_FEATURES).toBeUndefined();
    expect(printed.join('\n')).toBe(
      [
        'React 19.0.0',
        '',
        '| Component | Typing | Settled |',
        '| --- | ---: | ---: |',
        '| Commits | 1 | 4 |',
        '| App | 0 | 7 |',
        '| Button | 0 | 3 |',
        '| Editor | 1 | 3 |',
        '',
        'Render counts in reports/renders/result.json.',
      ].join('\n')
    );
  });

  it('exits with 1 when the render count fails, and shows no earlier counts', async () => {
    // Arrange
    await main(['--renders'], context(0, writeRenderCounts));
    printed = [];

    // Act
    const status = await main(['--renders'], context(0));

    // Assert
    expect(status).toBe(1);
    expect(printed).toEqual([
      'The render count failed. Read reports/renders/playwright.log.',
    ]);
  });

  it('exits with 2 for a feature after --list', async () => {
    // Act
    const status = await main(['--list', 'generate'], context(0));

    // Assert
    expect(status).toBe(2);
    expect(runs).toHaveLength(0);
  });
});

describe('pnpm verify configuration modes', () => {
  const savedEnv = { ...process.env };

  afterEach(() => {
    vi.resetModules();
    for (const key of Object.keys(process.env)) {
      if (!(key in savedEnv)) delete process.env[key];
    }
    Object.assign(process.env, savedEnv);
  });

  // The configuration that `pnpm verify generate` loads, with the variables.
  const loadConfig = async (variables: Record<string, string>) => {
    vi.resetModules();
    for (const key of Object.keys(process.env)) {
      if (key.startsWith('VERIFY_')) delete process.env[key];
    }
    Object.assign(process.env, { VERIFY_FEATURES: 'generate', ...variables });
    return (await import('../scripts/verify/playwright.config.mts')).default;
  };

  /** The first project of a loaded configuration. */
  const projectOf = ({ projects }: Awaited<ReturnType<typeof loadConfig>>) =>
    defined(projects?.[0], 'a project');

  it('emulates a desktop window of 1280 × 720 and keeps the proof in reports/verify without VERIFY_SIZE', async () => {
    // Act
    const config = await loadConfig({ VERIFY_FEATURES: 'generate,offline' });

    // Assert
    expect(config.outputDir).toMatch(/reports\/verify\/traces$/);
    for (const project of config.projects!) {
      expect(project.use).toMatchObject({
        viewport: { width: 1280, height: 720 },
        deviceScaleFactor: 1,
        isMobile: false,
        hasTouch: false,
      });
      expect(project.use?.actionTimeout).toBeUndefined();
      expect(project.metadata?.proofDir).toMatch(/reports\/verify$/);
    }
  });

  it('emulates the Pixel 10 and keeps the proof in reports/verify/phone with VERIFY_SIZE=phone', async () => {
    // Act
    const config = await loadConfig({
      VERIFY_FEATURES: 'generate,offline',
      VERIFY_SIZE: 'phone',
    });

    // Assert
    expect(config.outputDir).toMatch(/reports\/verify\/phone\/traces$/);
    expect(config.projects).toHaveLength(2);
    for (const project of config.projects!) {
      expect(project.use).toMatchObject({
        viewport: { width: 360, height: 732 },
        deviceScaleFactor: 3,
        isMobile: true,
        hasTouch: true,
        actionTimeout: 15_000,
      });
      expect(project.use?.userAgent).toContain('Pixel 10');
      expect(project.metadata?.proofDir).toMatch(/reports\/verify\/phone$/);
    }
  });

  it('stops for a size that SIZES does not name', async () => {
    // Act
    const config = loadConfig({ VERIFY_SIZE: 'tablet' });

    // Assert
    await expect(config).rejects.toThrow('No size tablet');
  });

  it('builds and serves the app, and checks its build ID, without a URL', async () => {
    // Act
    const config = await loadConfig({});

    // Assert
    const project = projectOf(config);
    expect(config.globalSetup).toEqual([
      expect.stringMatching(/servers-ready\.mts$/),
      expect.stringMatching(/global-setup\.ts$/),
    ]);
    expect(config.webServer).toHaveLength(1);
    expect(project.use?.baseURL).toMatch(/^http:\/\/127\.0\.0\.1:\d+$/);
    expect(project.metadata).toMatchObject({
      buildId: process.env.VERIFY_BUILD_ID,
      deployed: false,
    });
  });

  it('counts renders on the dev server, without a tag, a build, or a journey, with VERIFY_RENDERS', async () => {
    // Act
    const config = await loadConfig({ VERIFY_RENDERS: 'true' });

    // Assert
    expect(config.projects).toHaveLength(1);
    expect(projectOf(config)).toMatchObject({
      name: 'renders',
      testMatch: '**/typing.renders.ts',
      metadata: { buildId: process.env.VERIFY_BUILD_ID },
    });
    expect(config.outputDir).toMatch(/reports\/renders\/traces$/);
    expect(config.webServer).toEqual([
      expect.objectContaining({
        command: expect.stringMatching(/^pnpm dev /),
        env: expect.objectContaining({ VITE_GTAG_ID: '', BROWSER: 'none' }),
      }),
    ]);
  });

  it('runs four journeys at a time when CI is set, and one otherwise', async () => {
    // Act
    delete process.env.CI;
    const local = await loadConfig({});
    process.env.CI = 'true';
    const ci = await loadConfig({});

    // Assert
    expect(local.workers).toBe(1);
    expect(ci.workers).toBe(4);
    expect(ci.fullyParallel).toBe(false);
  });

  it('runs as many journeys at a time as VERIFY_WORKERS says, also when CI is set', async () => {
    // Act
    delete process.env.CI;
    const local = await loadConfig({ VERIFY_WORKERS: '4' });
    process.env.CI = 'true';
    const ci = await loadConfig({ VERIFY_WORKERS: '2' });

    // Assert
    expect(local.workers).toBe(4);
    expect(ci.workers).toBe(2);
  });

  it.each([1, 64])('accepts VERIFY_WORKERS=%i', async (workers) => {
    // Act
    const config = await loadConfig({ VERIFY_WORKERS: String(workers) });

    // Assert
    expect(config.workers).toBe(workers);
  });

  it.each(['', '0', '-1', '01', '1.5', '50%', 'four', '65', '9'.repeat(400)])(
    'stops when VERIFY_WORKERS is "%s"',
    async (workers) => {
      // Act
      const config = loadConfig({ VERIFY_WORKERS: workers });

      // Assert
      await expect(config).rejects.toThrow(
        `VERIFY_WORKERS must be a whole number from 1 to 64, got "${workers}"`
      );
    }
  );

  // Playwright starts the journeys in the order of the projects.
  it('starts the offline journey first, with its own server, deployment folder, and browser flags', async () => {
    // Act
    const config = await loadConfig({ VERIFY_FEATURES: 'generate,offline' });

    // Assert
    const [offline, others] = defined(config.projects, 'the projects');
    expect(offline).toMatchObject({
      name: 'verify-offline',
      testMatch: '**/offline.journey.ts',
      metadata: { servedDir: expect.stringMatching(/served$/) },
    });
    expect(others).toMatchObject({
      name: 'verify',
      testIgnore: '**/offline.journey.ts',
    });
    expect(others?.metadata).not.toHaveProperty('servedDir');
    expect(offline?.use?.baseURL).not.toBe(others?.use?.baseURL);
    expect(offline?.use?.launchOptions?.args).toEqual([
      ...defined(others?.use?.launchOptions?.args, 'the browser flags'),
      ...reachNoHostName,
    ]);
  });

  describe('server commands', () => {
    let folder: string;
    let pnpmLog: string;

    beforeEach(() => {
      folder = mkdtempSync(join(tmpdir(), 'verify-config-test-'));
      pnpmLog = join(folder, 'pnpm.log');
      // A pnpm that logs its arguments, builds by writing the build ID to the
      // folder of --outDir, and serves by exiting.
      mkdirSync(join(folder, 'bin'));
      writeFileSync(
        join(folder, 'bin', 'pnpm'),
        [
          '#!/bin/sh',
          'echo "$*" >> "$PNPM_LOG"',
          'case " $* " in *" preview "*) exit 0;; esac',
          'while [ $# -gt 0 ]; do',
          '  if [ "$1" = --outDir ]; then out="$2"; fi',
          '  shift',
          'done',
          'mkdir -p "$out" && echo "$VITE_BUILD_ID" > "$out/build-id.txt"',
          'exit "${PNPM_STATUS:-0}"',
          '',
        ].join('\n'),
        { mode: 0o755 }
      );
    });

    afterEach(() => {
      rmSync(folder, { recursive: true, force: true });
    });

    // Runs the command of each server in turn, as Playwright does, with the
    // pnpm above, and returns what that pnpm logged.
    const runServers = async (
      variables: Record<string, string>,
      pnpmStatus = 0
    ) => {
      const config = await loadConfig({
        VERIFY_FEATURES: 'generate,offline',
        ...variables,
      });
      const servers = [config.webServer ?? []].flat();
      for (const server of servers) {
        execFileSync('sh', ['-c', server.command], {
          cwd: server.cwd,
          stdio: 'pipe',
          env: {
            ...process.env,
            ...server.env,
            PATH: `${join(folder, 'bin')}:${process.env.PATH}`,
            PNPM_LOG: pnpmLog,
            PNPM_STATUS: String(pnpmStatus),
          },
        });
      }
      return readFileSync(pnpmLog, 'utf8').trim().split('\n');
    };

    it('builds the app and the next version into the builds folder, marks each build, and serves a copy from the run folder', async () => {
      // Arrange
      const buildsDir = join(folder, 'builds');
      const buildDir = join(folder, 'run');

      // Act
      const calls = await runServers({
        VERIFY_BUILD_ID: 'app-id',
        VERIFY_NEXT_BUILD_ID: 'next-id',
        VERIFY_BUILDS_DIR: buildsDir,
        VERIFY_BUILD_DIR: buildDir,
      });

      // Assert
      expect(calls.map((call) => call.split(' --')[0])).toEqual([
        'build',
        'exec vite preview',
        'exec vite build',
        'exec vite preview',
      ]);
      expect(existsSync(join(buildsDir, 'app.built'))).toBe(true);
      expect(existsSync(join(buildsDir, 'next.built'))).toBe(true);
      expect(
        readFileSync(join(buildsDir, 'next', 'build-id.txt'), 'utf8')
      ).toBe('next-id\n');
      expect(
        readFileSync(join(buildDir, 'served', 'build-id.txt'), 'utf8')
      ).toBe('app-id\n');
      expect(existsSync(join(buildDir, 'app'))).toBe(false);
    });

    it('builds nothing when both markers exist, and still copies the app from the builds folder to the run folder', async () => {
      // Arrange
      const buildsDir = join(folder, 'builds');
      const buildDir = join(folder, 'run');
      mkdirSync(join(buildsDir, 'app'), { recursive: true });
      writeFileSync(join(buildsDir, 'app', 'build-id.txt'), 'app-id\n');
      writeFileSync(join(buildsDir, 'app.built'), '');
      writeFileSync(join(buildsDir, 'next.built'), '');

      // Act
      const calls = await runServers({
        VERIFY_BUILD_ID: 'app-id',
        VERIFY_BUILDS_DIR: buildsDir,
        VERIFY_BUILD_DIR: buildDir,
      });

      // Assert
      expect(calls.map((call) => call.split(' --')[0])).toEqual([
        'exec vite preview',
        'exec vite preview',
      ]);
      expect(calls[0]).toContain(`--outDir ${join(buildsDir, 'app')} `);
      expect(calls[1]).toContain(`--outDir ${join(buildDir, 'served')} `);
      expect(
        readFileSync(join(buildDir, 'served', 'build-id.txt'), 'utf8')
      ).toBe('app-id\n');
    });

    it('marks no build that failed', async () => {
      // Arrange
      const buildsDir = join(folder, 'builds');

      // Act
      const run = runServers(
        { VERIFY_BUILDS_DIR: buildsDir, VERIFY_BUILD_DIR: join(folder, 'run') },
        1
      );

      // Assert
      await expect(run).rejects.toThrow();
      expect(existsSync(join(buildsDir, 'app.built'))).toBe(false);
      expect(readFileSync(pnpmLog, 'utf8').trim().split('\n')).toHaveLength(1);
    });

    it('builds and serves in the run folder without VERIFY_BUILDS_DIR', async () => {
      // Arrange
      const buildDir = join(folder, 'run');

      // Act
      await runServers({ VERIFY_BUILD_DIR: buildDir });

      // Assert
      expect(readdirSync(buildDir).sort()).toEqual([
        'app',
        'app.built',
        'marks',
        'next',
        'next.built',
        'served',
      ]);
    });

    it('marks the builds and the servers of a run, and no build that an earlier run made', async () => {
      // Arrange
      const buildsDir = join(folder, 'builds');
      const timedRun = async (buildDir: string) => {
        await runServers({
          VERIFY_BUILDS_DIR: buildsDir,
          VERIFY_BUILD_DIR: buildDir,
        });
        serversReady();
        return readServerTimings(buildDir);
      };

      // Act
      const first = await timedRun(join(folder, 'first'));
      const second = await timedRun(join(folder, 'second'));

      // Assert
      const ms = expect.any(Number);
      const servers = { appServerMs: ms, offlineServerMs: ms };
      expect(first).toEqual({ appBuildMs: ms, nextBuildMs: ms, ...servers });
      expect(second).toEqual(servers);
    });
  });

  it('runs against VERIFY_URL with no server, no build, and no build ID check', async () => {
    // Arrange
    const url = 'https://0a1b2c3d.ergogen-gui-preview.pages.dev';

    // Act
    const config = await loadConfig({ VERIFY_URL: url });

    // Assert
    expect(config.globalSetup).toBeUndefined();
    expect(config.webServer).toEqual([]);
    expect(config.projects?.map((project) => project.name)).toEqual(['verify']);
    expect(projectOf(config).use?.baseURL).toBe(url);
    expect(projectOf(config).metadata).toMatchObject({
      baseURL: url,
      buildId: '',
      deployed: true,
      tagged: false,
    });
  });

  it('tells the journeys when the app at VERIFY_URL can have an analytics tag', async () => {
    // Act
    const config = await loadConfig({
      VERIFY_URL: 'https://example.com/',
      VERIFY_TAGGED: 'true',
    });

    // Assert
    expect(projectOf(config).metadata).toMatchObject({
      deployed: true,
      tagged: true,
    });
  });
});
