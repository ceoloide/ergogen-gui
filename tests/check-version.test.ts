// @vitest-environment node
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  CannotCheckError,
  checkVersion,
  renderVerdict,
} from '../scripts/ci/check-version.mts';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const script = join(projectRoot, 'scripts/ci/check-version.mts');

describe('checkVersion', () => {
  const appChange = ['src/app/App.tsx', 'DEVELOPMENT.md'];
  const otherChange = ['DEVELOPMENT.md', 'tests/check-version.test.ts'];

  /** Three web app changes merged since the version was set to 0.23.0. */
  const checkFrom0230 = (version: unknown, changedFiles: string[]) =>
    checkVersion('0.23.0', version, changedFiles, () => '0.23.3');

  it.each([
    ['0.23.0', 'passes'],
    ['0.22.9', 'fails'],
    ['0.23.1', 'fails'],
    ['0.23.4', 'fails'],
    ['0.24.0', 'fails'],
    ['1.0.0', 'fails'],
  ])(
    'with a change to the web app and a base of 0.23.0, %s %s',
    (version, verdict) => {
      // Act
      const check = checkFrom0230(version, appChange);

      // Assert
      expect(check.passed).toBe(verdict === 'passes');
    }
  );

  it.each([
    ['0.23.0', 'passes'],
    ['0.23.4', 'passes'],
    ['0.24.0', 'passes'],
    ['1.0.0', 'passes'],
    ['0.22.9', 'fails'],
    ['0.23.1', 'fails'],
    ['0.23.2', 'fails'],
    ['0.23.3', 'fails'],
    ['0.23.5', 'fails'],
    ['0.24.1', 'fails'],
    ['0.25.0', 'fails'],
    ['1.1.0', 'fails'],
  ])(
    'without a change to the web app, and with a base of 0.23.0 that shows 0.23.3, %s %s',
    (version, verdict) => {
      // Act
      const check = checkFrom0230(version, otherChange);

      // Assert
      expect(check.passed).toBe(verdict === 'passes');
    }
  );

  it.each([
    ['src/app/App.test.tsx'],
    ['src/features/configurations/configStorage.property.test.ts'],
    ['src/setupTests.tsx'],
  ])('with a change to only the test file %s, a release passes', (path) => {
    // Act
    const check = checkFrom0230('0.24.0', [path]);

    // Assert
    expect(check).toMatchObject({ changesWebApp: false, passed: true });
  });

  it.each([
    ['src/features/downloads/zip.ts'],
    ['src/testing.ts'],
    ['public/manifest.json'],
    ['public/.well-known/security.txt'],
    ['index.html'],
  ])('counts %s as a change to the web app', (path) => {
    // Act
    const check = checkFrom0230('0.24.0', [path]);

    // Assert
    expect(check).toMatchObject({ changesWebApp: true, passed: false });
  });

  it.each([['docs/index.html'], ['scripts/src/a.ts'], ['e2e/public/a.ts']])(
    'does not count %s as a change to the web app',
    (path) => {
      // Act
      const check = checkFrom0230('0.23.0', [path]);

      // Assert
      expect(check.changesWebApp).toBe(false);
    }
  );

  it('names the one version that passes when a change to the web app raises it', () => {
    // Act
    const verdict = renderVerdict(checkFrom0230('0.23.4', appChange));

    // Assert
    expect(verdict).toBe(
      'Version 0.23.4 fails. The pull request changes the web app, so it must keep 0.23.0, the version of the base. The build raises the patch number. See the section "## Version" of DEVELOPMENT.md.'
    );
  });

  it('names every version that passes when no change is to the web app', () => {
    // Act
    const verdict = renderVerdict(checkFrom0230('0.23.1', otherChange));

    // Assert
    expect(verdict).toBe(
      'Version 0.23.1 fails. The pull request does not change the web app, so its version must be 0.23.0, the version of the base, or one step above 0.23.3, the version that the app shows at the base: 0.23.4, 0.24.0, or 1.0.0. See the section "## Version" of DEVELOPMENT.md.'
    );
  });

  it.each([
    ['1.0.0-rc.1'],
    ['0.19'],
    ['0.19.4.1'],
    ['0.019.4'],
    [' 0.19.4'],
    [19],
    [undefined],
  ])('cannot read the version %j', (version) => {
    // Act and assert
    expect(() => checkFrom0230(version, appChange)).toThrow(CannotCheckError);
    expect(() =>
      checkVersion(version, '0.23.0', otherChange, () => '0.23.0')
    ).toThrow(CannotCheckError);
  });
});

describe('the script on real commits', () => {
  let directory: string;
  let environment: NodeJS.ProcessEnv;

  beforeEach(() => {
    directory = mkdtempSync(join(tmpdir(), 'check-version-'));
    const home = join(directory, 'home');
    mkdirSync(home);
    environment = {
      PATH: process.env.PATH,
      HOME: home,
      LANG: 'C',
      GIT_CONFIG_NOSYSTEM: '1',
      GIT_CONFIG_GLOBAL: join(home, '.gitconfig'),
      GIT_AUTHOR_NAME: 'Test',
      GIT_AUTHOR_EMAIL: 'test@example.com',
      GIT_COMMITTER_NAME: 'Test',
      GIT_COMMITTER_EMAIL: 'test@example.com',
    };
    mkdirSync(join(directory, 'origin'));
    git('init', '-q', '-b', 'main');
    write('package.json', JSON.stringify({ version: '0.19.4' }));
    write('src/app/App.tsx', 'app\n');
    commit('main at 0.19.4');
  });

  afterEach(() => {
    rmSync(directory, { recursive: true, force: true });
  });

  const run = (command: string, args: string[], repository = 'origin') =>
    spawnSync(command, args, {
      cwd: join(directory, repository),
      env: environment,
      encoding: 'utf8',
    });

  function git(...args: string[]) {
    const result = run('git', args);
    if (result.status !== 0) {
      throw new Error(`git ${args.join(' ')}: ${result.stderr}`);
    }
    return result.stdout.trim();
  }

  const write = (path: string, text: string) => {
    mkdirSync(dirname(join(directory, 'origin', path)), { recursive: true });
    writeFileSync(join(directory, 'origin', path), text);
  };

  const commit = (message: string) => {
    git('add', '--all');
    git('commit', '-q', '-m', message);
  };

  const raise = (version: string) =>
    write('package.json', JSON.stringify({ version }));

  const check = (args: string[], repository = 'origin') =>
    run(process.execPath, [script, ...args], repository);

  /** Merges a pull request that changes the web app into main. */
  const mergeAppChange = (name: string) => {
    git('checkout', '-q', '-b', name, 'main');
    write(`src/${name}.ts`, `${name}\n`);
    commit(name);
    git('checkout', '-q', 'main');
    git('merge', '-q', '--no-ff', '-m', `merge ${name}`, name);
  };

  /** A clone of the last `depth` commits of a branch. */
  const shallowClone = (branch: string, depth: number) => {
    const name = `${branch}-${depth}`;
    const clone = run(
      'git',
      [
        'clone',
        '-q',
        `--depth=${depth}`,
        `--branch=${branch}`,
        `file://${join(directory, 'origin')}`,
        name,
      ],
      ''
    );
    expect(clone.status).toBe(0);
    return name;
  };

  it('passes two web app changes from the same base that keep the version', () => {
    // Arrange
    for (const branch of ['first', 'second']) {
      git('checkout', '-q', '-b', branch, 'main');
      write(`src/${branch}.ts`, `${branch}\n`);
      commit(branch);
    }

    // Act: the second one is checked before and after the first one merges.
    const first = check(['main', 'first']);
    const second = check(['main', 'second']);
    git('checkout', '-q', 'main');
    git('merge', '-q', '--no-ff', '-m', 'merge first', 'first');
    const secondBehind = check(['main', 'second']);

    // Assert
    expect(first.stdout).toContain('[check:version] * src/first.ts');
    for (const result of [first, second, secondBehind]) {
      expect(result.status).toBe(0);
      expect(result.stdout).toContain('Version 0.19.4 passes.');
    }
  });

  it('fails a change to the web app that raises the version', () => {
    // Arrange
    git('checkout', '-q', '-b', 'fix');
    write('src/app/App.tsx', 'fixed app\n');
    raise('0.19.5');
    commit('fix');

    // Act
    const result = check(['main', 'fix']);

    // Assert
    expect(result.status).toBe(1);
    expect(result.stdout).toContain('Version 0.19.5 fails.');
  });

  it('starts a raise above the version that the app shows at the base', () => {
    // Arrange: the app at main shows 0.19.6. The release branch is behind it.
    git('branch', 'release');
    mergeAppChange('first');
    mergeAppChange('second');
    git('checkout', '-q', 'release');

    // Act
    const statuses = ['0.19.5', '0.19.6', '0.19.7', '0.20.0', '1.0.0'].map(
      (version) => {
        raise(version);
        commit(version);
        return [version, check(['main', 'release']).status];
      }
    );

    // Assert
    expect(statuses).toEqual([
      ['0.19.5', 1],
      ['0.19.6', 1],
      ['0.19.7', 0],
      ['0.20.0', 0],
      ['1.0.0', 0],
    ]);
    // The check leaves no worktree behind.
    expect(git('worktree', 'list').split('\n')).toHaveLength(1);
  });

  it('passes a web app commit and a release commit on main against HEAD^1', () => {
    // Arrange
    mergeAppChange('first');

    // Act
    const app = check(['HEAD^1']);
    raise('0.20.0');
    commit('release');
    const release = check(['HEAD^1']);

    // Assert
    expect(app.status).toBe(0);
    expect(app.stdout).toContain('Version 0.19.4 passes.');
    expect(release.status).toBe(0);
    expect(release.stdout).toContain('Version 0.20.0 passes.');
  });

  it('counts only its own changes for a branch that is behind its base', () => {
    // Arrange: the branch changes a doc, and main gains an app change and a
    // release.
    git('checkout', '-q', '-b', 'docs');
    write('README.md', 'docs\n');
    commit('docs');
    mergeAppChange('first');
    raise('0.20.0');
    commit('release');

    // Act
    const result = check(['main', 'docs']);

    // Assert
    expect(result.status).toBe(0);
    expect(result.stdout).toContain('changes 1 file.');
    expect(result.stdout).toContain('[check:version]   README.md');
    expect(result.stdout).not.toContain('src/first.ts');
    expect(result.stdout).toContain('Version 0.20.0 passes.');
  });

  it('reads the merge commit of a shallow CI checkout against HEAD^1', () => {
    // Arrange: main moved on after the branch started, as for a branch that is
    // behind, and the clone holds only the merge commit and its parents.
    git('checkout', '-q', '-b', 'fix');
    write('src/app/App.tsx', 'fixed app\n');
    commit('fix');
    git('checkout', '-q', 'main');
    write('README.md', 'docs\n');
    commit('docs');
    git('checkout', '-q', '-b', 'merge');
    git('merge', '-q', '--no-ff', '-m', 'merge fix', 'fix');

    // Act
    const shallow = check(['HEAD^1'], shallowClone('merge', 2));
    const tooShallow = check(['HEAD^1'], shallowClone('merge', 1));

    // Assert
    expect(shallow.status).toBe(0);
    expect(shallow.stdout).toContain('changes 1 file.');
    expect(shallow.stdout).toContain('[check:version] * src/app/App.tsx');
    expect(tooShallow.status).toBe(2);
    expect(tooShallow.stderr).toContain('HEAD^1 names no commit');
  });

  it('cannot check a raise in a clone that ends before the last change of the version', () => {
    // Arrange
    mergeAppChange('first');
    raise('0.20.0');
    commit('release');

    // Act
    const result = check(['HEAD^1'], shallowClone('main', 2));

    // Assert
    expect(result.status).toBe(2);
    expect(result.stderr).toContain('This clone is shallow');
  });

  it('cannot check a branch that conflicts with its base', () => {
    // Arrange
    git('checkout', '-q', '-b', 'minor');
    raise('0.20.0');
    commit('minor');
    git('checkout', '-q', 'main');
    raise('0.19.5');
    commit('patch');

    // Act
    const result = check(['main', 'minor']);

    // Assert
    expect(result.status).toBe(2);
    expect(result.stderr).toContain('minor has conflicts with main.');
  });

  it('cannot check a base that has no version', () => {
    // Arrange
    write('package.json', JSON.stringify({ name: 'ergogen-gui' }));
    commit('no version');
    git('checkout', '-q', '-b', 'docs');
    write('README.md', 'docs\n');
    commit('docs');

    // Act
    const result = check(['main', 'docs']);

    // Assert
    expect(result.status).toBe(2);
    expect(result.stderr).toContain(
      'The package.json of the base has no version.'
    );
  });
});
