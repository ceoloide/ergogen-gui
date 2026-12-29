// @vitest-environment node
import { spawnSync } from 'node:child_process';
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
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  checkReproducibleBuild,
  describeDifference,
} from '../scripts/ci/check-reproducible-build.mts';
import { defined } from './defined';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const script = join(projectRoot, 'scripts/ci/check-reproducible-build.mts');

describe('checkReproducibleBuild', () => {
  let directory: string;
  let output: string;
  let report: string;

  beforeEach(() => {
    directory = mkdtempSync(join(tmpdir(), 'reproducible-build-'));
    output = join(directory, 'dist');
    report = join(directory, 'report');
  });

  afterEach(() => {
    rmSync(directory, { recursive: true, force: true });
  });

  /** Writes a dist folder as a build does, from paths and contents. */
  const writeBuild = (files: Record<string, string>) => {
    rmSync(output, { recursive: true, force: true });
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

  it('passes when every build writes the same bytes', () => {
    // Arrange
    const build = () =>
      writeBuild({
        'index.html': '<script src="assets/index-A.js"></script>',
        'assets/index-A.js': 'new Worker("worker-A.js")',
        'assets/worker-A.js': 'self.onmessage = () => {}',
      });

    // Act
    const check = checkReproducibleBuild({
      runs: 3,
      build,
      output,
      report,
      print: () => {},
    });

    // Assert
    expect(check.differences).toEqual([]);
    expect(check.builds).toHaveLength(3);
    expect(filesIn(join(report, 'files'))).toEqual([]);
    expect(existsSync(join(report, 'first-build'))).toBe(false);
  });

  it('fails on a file that changes, and keeps one copy of each version', () => {
    // Arrange: the worker alternates, so its name and its referrer change,
    // as the Ergogen worker did.
    const workers = ['A', 'B', 'A', 'B'];
    const build = (run: number) => {
      const worker = workers[run - 1];
      writeBuild({
        'index.html': '<p>same</p>',
        'assets/index.js': `new Worker("worker-${worker}.js")`,
        [`assets/worker-${worker}.js`]: `worker ${worker}`,
      });
    };

    // Act
    const check = checkReproducibleBuild({
      runs: 4,
      build,
      output,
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
    expect(existsSync(join(report, 'first-build'))).toBe(false);
  });

  it('writes the hashes of every build', () => {
    // Arrange
    const build = (run: number) =>
      writeBuild({ 'service-worker.js': `precache revision ${run % 2}` });

    // Act
    checkReproducibleBuild({
      runs: 2,
      build,
      output,
      report,
      print: () => {},
    });

    // Assert
    const written = JSON.parse(
      readFileSync(join(report, 'hashes.json'), 'utf8')
    ) as { builds: Record<string, string>[] };
    expect(written.builds).toHaveLength(2);
    const [first, second] = written.builds.map((hashes) =>
      defined(hashes['service-worker.js'], 'a hash of service-worker.js')
    );
    expect(first).not.toBe(second);
  });

  it('removes the copy of the first build when a later build fails', () => {
    // Arrange
    const build = (run: number) => {
      if (run === 2) throw new Error('Build 2 failed.');
      writeBuild({ 'index.html': 'same' });
    };

    // Act and assert
    expect(() =>
      checkReproducibleBuild({
        runs: 2,
        build,
        output,
        report,
        print: () => {},
      })
    ).toThrow('Build 2 failed.');
    expect(existsSync(join(report, 'first-build'))).toBe(false);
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
      `${'a'.repeat(12)} after builds 1, 3; missing after build 2; ${'b'.repeat(12)} after build 4`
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
});
