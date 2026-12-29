// @vitest-environment node
import { execFile } from 'node:child_process';
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { promisify } from 'node:util';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  findDifferences,
  hashFiles,
} from '../scripts/ci/check-reproducible-build.mts';

const projectRoot = resolve(import.meta.dirname, '..');
const run = promisify(execFile);
const stamp = (build: string, copy: string, buildId: string) =>
  run(
    process.execPath,
    ['scripts/ci/stamp-build-id.mts', build, copy, buildId],
    { cwd: projectRoot }
  );

const firstId = '6b0d1c5e-8a53-4c0e-9d5e-1f0a3f3c7a11';
const nextId = 'f2a94d37-05bb-4f6b-8b1c-7d2e90c4be52';

describe('stamp-build-id.mts', () => {
  let directory: string;
  let first: string;
  let stamped: string;

  beforeEach(() => {
    directory = mkdtempSync(join(tmpdir(), 'stamp-build-id-'));
    first = join(directory, 'first');
    stamped = join(directory, 'stamped');
  });

  afterEach(() => {
    rmSync(directory, { recursive: true, force: true });
  });

  // Builds the real app, because a use of the build ID in any of its files
  // must fail this test.
  it('writes the same bytes as a build with the new build ID', async () => {
    // Arrange: the subpath builds of playwright.config.mts. They run at the
    // same time, and `pnpm validate` can run `pnpm build` beside them, which
    // Vite refuses without --bypass-lock. Each writes only its own folder.
    const next = join(directory, 'next');
    const build = (outDir: string, buildId: string) =>
      run(
        'pnpm',
        ['exec', 'vite', 'build', '--outDir', outDir, '--bypass-lock'],
        {
          cwd: projectRoot,
          env: {
            ...process.env,
            NODE_ENV: 'production',
            VITE_BUILD_ID: buildId,
            VITE_PUBLIC_URL: '/ergogen-gui/',
            PUBLIC_URL: '',
          },
        }
      );
    await Promise.all([build(first, firstId), build(next, nextId)]);
    // A file of an earlier run must not stay in the copy.
    mkdirSync(stamped);
    writeFileSync(join(stamped, 'stale.js'), '');

    // Act
    await stamp(first, stamped, nextId);

    // Assert
    const [firstHashes, nextHashes, stampedHashes] = [first, next, stamped].map(
      hashFiles
    );
    expect(
      findDifferences([firstHashes!, nextHashes!]).map(({ path }) => path),
      'the files that hold the build ID'
    ).toEqual(['build-id.txt', 'index.html', 'service-worker.js']);
    expect(
      findDifferences([nextHashes!, stampedHashes!]),
      'the files of the copy that are not the same as in the build'
    ).toEqual([]);
  }, 180_000);

  it('fails when the build does not hold its build ID, and leaves the copy', async () => {
    // Arrange
    mkdirSync(first);
    writeFileSync(join(first, 'build-id.txt'), firstId);
    writeFileSync(join(first, 'index.html'), '<head></head>');
    mkdirSync(stamped);
    writeFileSync(join(stamped, 'build-id.txt'), 'earlier');

    // Act and assert
    await expect(stamp(first, stamped, nextId)).rejects.toMatchObject({
      code: 1,
      stderr: expect.stringContaining('index.html must hold <meta'),
    });
    expect(readFileSync(join(stamped, 'build-id.txt'), 'utf8')).toBe('earlier');
  });
});
