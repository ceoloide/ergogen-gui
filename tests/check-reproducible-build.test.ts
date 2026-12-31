// @vitest-environment node
import { execFileSync, spawn, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  checkReproducibleBuild,
  describeDifference,
} from '../scripts/ci/check-reproducible-build.mts';
import { defined } from './defined';
import { clearGitRepositoryEnv } from './git-env';

clearGitRepositoryEnv();

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const script = join(projectRoot, 'scripts/ci/check-reproducible-build.mts');

describe('checkReproducibleBuild', () => {
  let directory: string;
  let report: string;

  beforeEach(() => {
    directory = mkdtempSync(join(tmpdir(), 'reproducible-build-'));
    report = join(directory, 'report');
  });

  afterEach(() => {
    rmSync(directory, { recursive: true, force: true });
  });

  /** Writes the output folder as a build does, from paths and contents. */
  const writeBuild = (output: string, files: Record<string, string>) => {
    for (const [path, text] of Object.entries(files)) {
      mkdirSync(dirname(join(output, path)), { recursive: true });
      writeFileSync(join(output, path), text);
    }
  };

  const filesIn = (folder: string): string[] =>
    existsSync(folder)
      ? readdirSync(folder, { recursive: true, withFileTypes: true })
          .filter((entry) => entry.isFile())
          .map((entry) =>
            join(entry.parentPath, entry.name).slice(folder.length + 1)
          )
          .sort()
      : [];

  it('passes when every build writes the same bytes', async () => {
    // Arrange
    const build = async (_run: number, output: string) =>
      writeBuild(output, {
        'index.html': '<script src="assets/index-A.js"></script>',
        'assets/index-A.js': 'new Worker("worker-A.js")',
        'assets/worker-A.js': 'self.onmessage = () => {}',
      });

    // Act
    const check = await checkReproducibleBuild({
      runs: 3,
      maxParallel: 2,
      build,
      report,
      print: () => {},
    });

    // Assert
    expect(check.differences).toEqual([]);
    expect(check.builds).toHaveLength(3);
    expect(filesIn(join(report, 'files'))).toEqual([]);
    expect(existsSync(join(report, 'builds'))).toBe(false);
  });

  it('fails on a file that changes, and keeps one copy of each version', async () => {
    // Arrange: the worker alternates, so its name and its referrer change,
    // as the Ergogen worker did.
    const workers = ['A', 'B', 'A', 'B'];
    const build = async (run: number, output: string) => {
      const worker = workers[run - 1];
      writeBuild(output, {
        'index.html': '<p>same</p>',
        'assets/index.js': `new Worker("worker-${worker}.js")`,
        [`assets/worker-${worker}.js`]: `worker ${worker}`,
      });
    };

    // Act
    const check = await checkReproducibleBuild({
      runs: 4,
      maxParallel: 2,
      build,
      report,
      print: () => {},
    });

    // Assert
    expect(check.differences.map(({ path }) => path)).toEqual([
      'assets/index.js',
      'assets/worker-A.js',
      'assets/worker-B.js',
    ]);
    const workerB = defined(check.differences[2], 'the third difference');
    expect(workerB.hashes.map((hash) => hash !== null)).toEqual([
      false,
      true,
      false,
      true,
    ]);
    const kept = filesIn(join(report, 'files'));
    expect(kept).toHaveLength(4);
    expect(
      kept.filter((path) => path.endsWith('assets/index.js'))
    ).toHaveLength(2);
    expect(kept.some((path) => path.endsWith('index.html'))).toBe(false);
    expect(
      kept.map((path) => readFileSync(join(report, 'files', path), 'utf8'))
    ).toEqual(
      expect.arrayContaining([
        'new Worker("worker-A.js")',
        'new Worker("worker-B.js")',
        'worker A',
        'worker B',
      ])
    );
    expect(existsSync(join(report, 'builds'))).toBe(false);
  });

  it('writes the hashes of every build in the order of the builds, not of their ends', async () => {
    // Arrange
    const secondEnded = Promise.withResolvers<void>();
    const build = async (run: number, output: string) => {
      if (run === 1) await secondEnded.promise;
      writeBuild(output, { 'service-worker.js': `precache revision ${run}` });
      if (run === 2) secondEnded.resolve();
    };

    // Act
    await checkReproducibleBuild({
      runs: 2,
      maxParallel: 2,
      build,
      report,
      print: () => {},
    });

    // Assert
    const written = JSON.parse(
      readFileSync(join(report, 'hashes.json'), 'utf8')
    ) as { builds: Record<string, string>[] };
    expect(written.builds).toEqual(
      ['precache revision 1', 'precache revision 2'].map((text) => ({
        'service-worker.js': createHash('sha256').update(text).digest('hex'),
      }))
    );
  });

  it('runs at most maxParallel builds at the same time, each into its own folder', async () => {
    // Arrange
    const running = new Set<string>();
    const outputs = new Set<string>();
    let most = 0;
    const build = async (_run: number, output: string) => {
      running.add(output);
      outputs.add(output);
      most = Math.max(most, running.size);
      await new Promise((done) => setTimeout(done, 5));
      writeBuild(output, { 'index.html': 'same' });
      running.delete(output);
    };

    // Act
    await checkReproducibleBuild({
      runs: 7,
      maxParallel: 3,
      build,
      report,
      print: () => {},
    });

    // Assert
    expect(most).toBe(3);
    expect(outputs.size).toBe(7);
  });

  it('removes the copy of the first build when a later build fails', async () => {
    // Arrange
    const build = async (run: number, output: string) => {
      if (run === 2) throw new Error('Build 2 failed.');
      writeBuild(output, { 'index.html': 'same' });
    };

    // Act and assert
    await expect(
      checkReproducibleBuild({
        runs: 2,
        maxParallel: 1,
        build,
        report,
        print: () => {},
      })
    ).rejects.toThrow('Build 2 failed.');
    expect(existsSync(join(report, 'builds'))).toBe(false);
  });

  /** A build that writes a file, and ends only when the check stops it. */
  const buildUntilStopped = async (output: string, stop: AbortSignal) => {
    writeBuild(output, { 'index.html': 'part of a build' });
    if (!stop.aborted) {
      await new Promise((stopped) =>
        stop.addEventListener('abort', stopped, { once: true })
      );
    }
    // The last write of a process that is about to end.
    await new Promise((done) => setTimeout(done, 5));
    writeBuild(output, { 'late.js': 'part of a build' });
    throw new Error('A stopped build failed.');
  };

  it('stops the other builds and removes every build when one fails', async () => {
    // Arrange
    const started: number[] = [];
    const build = async (run: number, output: string, stop: AbortSignal) => {
      started.push(run);
      if (run === 2) throw new Error('Build 2 failed.');
      await buildUntilStopped(output, stop);
    };

    // Act and assert
    await expect(
      checkReproducibleBuild({
        runs: 5,
        maxParallel: 3,
        build,
        report,
        print: () => {},
      })
    ).rejects.toThrow('Build 2 failed.');
    expect(started).toEqual([1, 2, 3]);
    expect(existsSync(join(report, 'builds'))).toBe(false);
  });
});

describe('describeDifference', () => {
  it('names the builds that gave each version, and those without the file', () => {
    // Act
    const description = describeDifference({
      path: 'assets/worker-A.js',
      hashes: ['a'.repeat(64), null, 'a'.repeat(64), 'b'.repeat(64)],
    });

    // Assert
    expect(description).toBe(
      `${'a'.repeat(12)} in builds 1, 3; missing in build 2; ${'b'.repeat(12)} in build 4`
    );
  });
});

describe('the script', () => {
  it.each([['1'], ['ten'], ['2.5']])(
    'refuses --runs %s before it builds',
    (runs) => {
      // Act
      const result = spawnSync(process.execPath, [script, '--runs', runs], {
        cwd: projectRoot,
        encoding: 'utf8',
      });

      // Assert
      expect(result.status).toBe(2);
      expect(result.stderr).toContain('--runs must be a whole number of 2');
    }
  );

  describe('in a checkout with a fake Vite', () => {
    let checkout: string;
    const report = () => join(checkout, 'reports/reproducible-build');

    /** Creates a checkout whose `vite build` runs `source`. */
    const createCheckout = (source: string) => {
      const vite = join(checkout, 'node_modules/vite/bin/vite.js');
      mkdirSync(dirname(vite), { recursive: true });
      writeFileSync(
        vite,
        `const fs = require('node:fs');
        const args = process.argv.slice(2);
        const output = args[args.indexOf('--outDir') + 1];
        fs.appendFileSync('vite.log', args.join(' ') + '\\n');
        fs.mkdirSync(output, { recursive: true });
        ${source}`
      );
      writeFileSync(
        join(checkout, 'package.json'),
        JSON.stringify({
          scripts: { 'build-ergogen': 'echo prepared >> engine.log' },
        })
      );
      const git = (...args: string[]) =>
        execFileSync('git', args, { cwd: checkout });
      git('init', '--quiet');
      git(
        ...['-c', 'user.name=Test', '-c', 'user.email=test@example.com'],
        ...['commit', '--quiet', '--allow-empty', '--message', 'test']
      );
    };

    const linesOf = (name: string) => {
      const path = join(checkout, name);
      return existsSync(path)
        ? readFileSync(path, 'utf8').trim().split('\n')
        : [];
    };

    beforeEach(() => {
      checkout = mkdtempSync(join(tmpdir(), 'reproducible-checkout-'));
    });

    afterEach(() => {
      rmSync(checkout, { recursive: true, force: true });
    });

    it('prepares the engine once, and leaves dist as it is', () => {
      // Arrange
      createCheckout("fs.writeFileSync(output + '/index.html', 'same');");

      // Act
      const result = spawnSync(process.execPath, [script, '--runs', '3'], {
        cwd: checkout,
        encoding: 'utf8',
      });

      // Assert
      expect(result.status).toBe(0);
      expect(result.stdout).toContain('Every file is the same in all 3 builds');
      expect(linesOf('engine.log')).toEqual(['prepared']);
      expect(linesOf('vite.log').sort()).toEqual(
        [1, 2, 3].map(
          (run) =>
            `build --outDir reports/reproducible-build/builds/${run} --bypass-lock`
        )
      );
      expect(existsSync(join(checkout, 'dist'))).toBe(false);
      expect(existsSync(join(report(), 'builds'))).toBe(false);
    });

    it('names the log of a build that fails', () => {
      // Arrange
      createCheckout("console.error('no such module'); process.exit(1);");

      // Act
      const result = spawnSync(process.execPath, [script, '--runs', '2'], {
        cwd: checkout,
        encoding: 'utf8',
      });

      // Assert
      expect(result.status).toBe(2);
      const [, log] =
        /Build \d failed\. Its output is in (\S+\.log)\./.exec(result.stderr) ??
        [];
      expect(
        readFileSync(join(checkout, defined(log, 'the path of a log')), 'utf8')
      ).toContain('no such module');
    });

    it.each(['SIGINT', 'SIGTERM', 'SIGHUP'] as const)(
      'ends the builds and removes their folders on %s',
      async (signal) => {
        // Arrange
        createCheckout(
          "fs.appendFileSync('pids.log', process.pid + '\\n'); setInterval(() => {}, 1000);"
        );
        const child = spawn(process.execPath, [script, '--runs', '2'], {
          cwd: checkout,
          stdio: ['ignore', 'ignore', 'pipe'],
        });
        let errors = '';
        child.stderr.on('data', (chunk: Buffer) => (errors += String(chunk)));
        const ended = new Promise<number | null>((resolveCode) => {
          child.once('close', resolveCode);
        });
        await vi.waitFor(() => expect(linesOf('pids.log')).not.toEqual([]), {
          timeout: 10_000,
        });

        // Act
        child.kill(signal);
        const code = await ended;

        // Assert
        expect(code).toBe(2);
        expect(errors).toContain(`${signal} stopped the check.`);
        for (const pid of linesOf('pids.log')) {
          expect(() => process.kill(Number(pid), 0)).toThrow('ESRCH');
        }
        expect(existsSync(join(report(), 'builds'))).toBe(false);
      },
      15_000
    );
  });
});
