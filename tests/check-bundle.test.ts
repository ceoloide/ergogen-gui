// @vitest-environment node
import { spawnSync } from 'node:child_process';
import {
  appendFileSync,
  mkdirSync,
  mkdtempSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  BundleInputError,
  findExceeded,
  measureBundle,
  parseCeilings,
  type BundleNumbers,
} from '../scripts/ci/check-bundle.mts';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const entryScript =
  '<script type="module" crossorigin src="/app/assets/index-A.js"></script>';
const preload = '<link rel="modulepreload" href="/app/assets/vendor-B.js">';
const indexHtml = `<!doctype html><head>${entryScript}${preload}${preload}<link rel="prefetch" href="/app/assets/three-C.js"></head>`;
const serviceWorker =
  'precache([{"revision":"0a1b","url":"index.html"},{"revision":null,"url":"assets/index-A.js"},{"revision":null,"url":"assets/vendor-B.js"}]);';

/** What the fixture measures. It is built for the base path /app/. */
const measured: BundleNumbers = {
  entryBytes: 1000,
  eagerJsBytes: 3000,
  totalBytes: 7000 + indexHtml.length + serviceWorker.length,
  precacheEntries: 3,
  precacheBytes: 3000 + indexHtml.length,
};

let directory: string;
let dist: string;

const write = (path: string, text: string) =>
  writeFileSync(join(dist, path), text);

beforeEach(() => {
  directory = mkdtempSync(join(tmpdir(), 'check-bundle-'));
  dist = join(directory, 'dist');
  mkdirSync(join(dist, 'assets'), { recursive: true });
  write('index.html', indexHtml);
  write('service-worker.js', serviceWorker);
  write('assets/index-A.js', 'a'.repeat(1000));
  write('assets/vendor-B.js', 'b'.repeat(2000));
  write('assets/three-C.js', 'c'.repeat(4000));
});

afterEach(() => {
  rmSync(directory, { recursive: true, force: true });
});

/** Runs the script as `pnpm check:bundle` does, on the fixture. */
function runCheck(ceilings: BundleNumbers) {
  writeFileSync(
    join(directory, 'bundle-budgets.json'),
    JSON.stringify(ceilings)
  );
  return spawnSync(
    process.execPath,
    [join(projectRoot, 'scripts/ci/check-bundle.mts')],
    { cwd: directory, encoding: 'utf8' }
  );
}

describe('pnpm check:bundle', () => {
  it('passes at its ceilings and prints each measurement', () => {
    // Act
    const result = runCheck(measured);

    // Assert
    expect(result.stderr).toBe('');
    expect(result.status).toBe(0);
    expect(result.stdout).toContain('| entryBytes | 1000 | 1000 | ok |');
    expect(result.stdout).toContain('| eagerJsBytes | 3000 | 3000 | ok |');
  });

  it('fails when 500 KB is added to the entry chunk', () => {
    // Arrange: the other ceilings leave room for it.
    appendFileSync(join(dist, 'assets/index-A.js'), 'a'.repeat(500_000));

    // Act
    const result = runCheck({
      entryBytes: 1100,
      eagerJsBytes: 1_000_000,
      totalBytes: 1_000_000,
      precacheEntries: 10,
      precacheBytes: 1_000_000,
    });

    // Assert
    expect(result.status).toBe(1);
    expect(result.stdout).toContain('| entryBytes | 501000 | 1100 | ABOVE |');
    expect(result.stderr).toContain('above the ceiling of entryBytes.');
  });

  it('fails when it cannot measure the build', () => {
    // Arrange
    rmSync(dist, { recursive: true });

    // Act
    const result = runCheck(measured);

    // Assert
    expect(result.status).toBe(1);
    expect(result.stderr).toBe(
      'dist has no index.html. Run `pnpm build` first.\n'
    );
  });
});

describe('the measurements of a build', () => {
  it('count each eager chunk once and leave out prefetched chunks', () => {
    expect(measureBundle(dist)).toEqual(measured);
  });

  it.each(Object.keys(measured) as (keyof BundleNumbers)[])(
    'exceed the ceiling of %s alone',
    (name) => {
      // Arrange
      const ceilings = { ...measured, [name]: measured[name] - 1 };

      // Act
      const exceeded = findExceeded(measureBundle(dist), ceilings);

      // Assert
      expect(exceeded).toEqual([name]);
    }
  );

  it.each([
    [
      'index.html has no entry script',
      () => write('index.html', preload),
      'exactly one entry script',
    ],
    [
      'the module script has no src',
      () =>
        write(
          'index.html',
          `<script type="module">import "/x.js"</script>${preload}`
        ),
      'exactly one entry script',
    ],
    [
      'index.html has no modulepreload link',
      () => write('index.html', entryScript),
      'no <link rel="modulepreload">',
    ],
    [
      'the entry script is missing',
      () => rmSync(join(dist, 'assets/index-A.js')),
      'names /app/assets/index-A.js',
    ],
    [
      'a preloaded chunk is missing',
      () => rmSync(join(dist, 'assets/vendor-B.js')),
      'names /app/assets/vendor-B.js',
    ],
    [
      'a precached file is missing',
      () =>
        write(
          'service-worker.js',
          '[{"revision":null,"url":"assets/gone.js"}]'
        ),
      'names assets/gone.js',
    ],
    [
      'the service worker has no precache list',
      () => write('service-worker.js', 'precache([]);'),
      'exactly one precache list',
    ],
    [
      'the service worker is missing',
      () => rmSync(join(dist, 'service-worker.js')),
      'has no service-worker.js',
    ],
  ])('fail when %s', (_case, change, problem) => {
    // Arrange
    change();

    // Act
    const measure = () => measureBundle(dist);

    // Assert
    expect(measure).toThrow(BundleInputError);
    expect(measure).toThrow(problem);
  });
});

describe('bundle-budgets.json', () => {
  it.each([
    ['is not JSON', '{', 'not valid JSON'],
    [
      'has no ceiling for a metric',
      JSON.stringify({ ...measured, entryBytes: undefined }),
      'exactly',
    ],
    [
      'has an unknown metric',
      JSON.stringify({ ...measured, gzipBytes: 1 }),
      'exactly',
    ],
    [
      'has a ceiling that is not a whole number',
      JSON.stringify({ ...measured, entryBytes: '1000' }),
      '"entryBytes" needs a ceiling',
    ],
  ])('is rejected when it %s', (_case, text, problem) => {
    // Act
    const parse = () => parseCeilings(text);

    // Assert
    expect(parse).toThrow(BundleInputError);
    expect(parse).toThrow(problem);
  });
});
