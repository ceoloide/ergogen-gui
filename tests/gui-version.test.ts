// @vitest-environment node
import { spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { readGuiVersion } from '../scripts/ci/gui-version.mts';
import { clearGitRepositoryEnv } from './git-env';

clearGitRepositoryEnv();

describe('readGuiVersion', () => {
  let directory: string;
  let origin: string;

  const git = (...args: string[]) => {
    const home = join(directory, 'home');
    const result = spawnSync('git', args, {
      cwd: origin,
      env: {
        PATH: process.env.PATH,
        HOME: home,
        LANG: 'C',
        GIT_CONFIG_NOSYSTEM: '1',
        GIT_CONFIG_GLOBAL: join(home, '.gitconfig'),
        GIT_AUTHOR_NAME: 'Test',
        GIT_AUTHOR_EMAIL: 'test@example.com',
        GIT_COMMITTER_NAME: 'Test',
        GIT_COMMITTER_EMAIL: 'test@example.com',
      },
      encoding: 'utf8',
    });
    if (result.status !== 0) {
      throw new Error(`git ${args.join(' ')}: ${result.stderr}`);
    }
  };

  const write = (path: string, text: string) => {
    mkdirSync(dirname(join(origin, path)), { recursive: true });
    writeFileSync(join(origin, path), text);
  };

  const packageJson = (version: string, dependencies = {}) =>
    write('package.json', JSON.stringify({ version, dependencies }));

  /** Commits a new line in each file, and any other change. */
  let line = 0;
  const commit = (...paths: string[]) => {
    line += 1;
    for (const path of paths) write(path, `${line}\n`);
    git('add', '--all');
    git('commit', '-q', '-m', `change ${paths.join(', ')}`);
  };

  /** Merges a branch with one commit for each list of files. */
  const mergePullRequest = (...commits: string[][]) => {
    git('checkout', '-q', '-b', 'pull-request');
    for (const paths of commits) commit(...paths);
    git('checkout', '-q', 'main');
    // main moves on, so the merge has two sides.
    commit('README.md');
    git('merge', '-q', '--no-ff', '-m', 'merge', 'pull-request');
  };

  /** A clone of the last `depth` commits. */
  const shallowClone = (depth: number) => {
    const clone = join(directory, 'clone');
    git('clone', '-q', `--depth=${depth}`, `file://${origin}`, clone);
    return clone;
  };

  const local = {};
  const ci = { CI: 'true' };

  beforeEach(() => {
    directory = mkdtempSync(join(tmpdir(), 'gui-version-'));
    origin = join(directory, 'origin');
    mkdirSync(join(directory, 'home'));
    mkdirSync(origin);
    git('init', '-q', '-b', 'main');
    packageJson('0.1.0');
    commit('src/app/App.tsx');
    commit('src/app/App.tsx');
    // The commit that the tests count from.
    packageJson('0.2.0');
    commit();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    rmSync(directory, { recursive: true, force: true });
  });

  it('raises the patch number with each commit that changes the web app', () => {
    // Act
    const versions = [
      ['src/app/App.tsx'],
      ['DEVELOPMENT.md', 'tests/App.test.ts'],
      ['src/app/App.test.tsx', 'src/setupTests.tsx'],
      ['public/icône.svg'],
      ['index.html', 'src/app/App.tsx', 'README.md'],
    ].map((paths) => {
      commit(...paths);
      return readGuiVersion(origin, ci);
    });

    // Assert
    expect(versions).toEqual(['0.2.1', '0.2.1', '0.2.1', '0.2.2', '0.2.3']);
  });

  it('counts from the first commit when no later one changed the version', () => {
    // Arrange
    git('reset', '-q', '--hard', 'HEAD^');

    // Act and assert
    expect(readGuiVersion(origin, ci)).toBe('0.1.1');
  });

  it('does not count the merge of a pull request that changes only tests', () => {
    // Arrange
    mergePullRequest(['src/app/App.test.tsx'], ['tests/App.test.ts']);

    // Act and assert
    expect(readGuiVersion(origin, ci)).toBe('0.2.0');
  });

  it('counts the merge of a pull request that changes the web app once', () => {
    // Arrange
    mergePullRequest(
      ['src/app/App.tsx'],
      ['src/index.tsx'],
      ['src/app/App.test.tsx']
    );

    // Act and assert
    expect(readGuiVersion(origin, ci)).toBe('0.2.1');
  });

  it('keeps counting over a commit that changes only a dependency', () => {
    // Arrange
    commit('src/app/App.tsx');
    packageJson('0.2.0', { react: '19.3.1' });
    commit('pnpm-lock.yaml');
    commit('src/app/App.tsx');

    // Act and assert
    expect(readGuiVersion(origin, ci)).toBe('0.2.2');
  });

  it.each([
    ['a release commit', []],
    [
      'a change to the web app that also raises the version',
      ['src/app/App.tsx'],
    ],
  ])('starts again from the version of %s', (_label, paths) => {
    // Arrange
    commit('src/app/App.tsx');
    packageJson('0.3.0');
    commit(...paths);

    // Act and assert
    expect(readGuiVersion(origin, ci)).toBe('0.3.0');
  });

  it('uses a version that is not committed yet as it is', () => {
    // Arrange
    commit('src/app/App.tsx');
    packageJson('0.3.0');

    // Act and assert
    expect(readGuiVersion(origin, ci)).toBe('0.3.0');
  });

  it('reads the history of the checkout from a copy inside it', () => {
    // Arrange: Stryker runs Vitest in such a copy, without a .git of its own.
    commit('src/app/App.tsx');
    const copy = join(origin, 'reports/stryker-tmp/sandbox-1');
    cpSync(join(origin, 'package.json'), join(copy, 'package.json'));

    // Act and assert
    expect(readGuiVersion(copy, ci)).toBe('0.2.1');
  });

  it('counts in a shallow clone that holds the last change of the version', () => {
    // Arrange: a depth of 3 holds the new commit, the change of the version and
    // its parent, but not the first commit.
    commit('src/app/App.tsx');

    // Act and assert
    expect(readGuiVersion(shallowClone(3), ci)).toBe('0.2.1');
  });

  describe.each([
    [
      'a shallow clone that ends before the last change of the version',
      () => {
        commit('src/app/App.tsx');
        return shallowClone(1);
      },
    ],
    [
      'a folder without a Git repository',
      () => {
        rmSync(join(origin, '.git'), { recursive: true });
        return origin;
      },
    ],
  ])('in %s', (_label, arrange) => {
    it.each([[{ CI: 'true' }], [{ GITHUB_ACTIONS: 'true' }]])(
      'fails with %j',
      (env) => {
        // Arrange
        const root = arrange();

        // Act and assert
        expect(() => readGuiVersion(root, env)).toThrow('fetch-depth: 0');
      }
    );

    it('warns and uses the version of package.json on a local machine', () => {
      // Arrange
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
      const root = arrange();

      // Act
      const version = readGuiVersion(root, local);

      // Assert
      expect(version).toBe('0.2.0');
      expect(warn).toHaveBeenCalledOnce();
      expect(warn.mock.lastCall?.[0]).toContain('since version 0.2.0 was set');
    });
  });
});
