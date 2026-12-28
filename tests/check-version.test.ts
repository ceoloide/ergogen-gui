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
  const appChange = ['src/App.tsx', 'DEVELOPMENT.md'];
  const otherChange = ['DEVELOPMENT.md', 'tests/check-version.test.ts'];

  it.each([
    ['0.19.4', 'fails'],
    ['0.19.3', 'fails'],
    ['0.19.6', 'fails'],
    ['0.20.0', 'fails'],
    ['0.20.1', 'fails'],
    ['1.0.0', 'fails'],
    ['0.19.5', 'passes'],
  ])(
    'with a change to the web app and a base of 0.19.4, %s %s',
    (version, verdict) => {
      // Act
      const check = checkVersion('0.19.4', version, appChange);

      // Assert
      expect(check.passed).toBe(verdict === 'passes');
    }
  );

  it.each([
    ['0.19.4', 'passes'],
    ['0.19.5', 'passes'],
    ['0.20.0', 'passes'],
    ['1.0.0', 'passes'],
    ['0.19.3', 'fails'],
    ['0.19.6', 'fails'],
    ['0.20.1', 'fails'],
  ])(
    'without a change to the web app and a base of 0.19.4, %s %s',
    (version, verdict) => {
      // Act
      const check = checkVersion('0.19.4', version, otherChange);

      // Assert
      expect(check.passed).toBe(verdict === 'passes');
    }
  );

  it.each([
    ['src/App.test.tsx'],
    ['src/utils/configStorage.property.test.ts'],
    ['src/setupTests.tsx'],
  ])('with a change to only the test file %s, 0.19.4 passes', (path) => {
    // Act
    const check = checkVersion('0.19.4', '0.19.4', [path]);

    // Assert
    expect(check).toMatchObject({ changesWebApp: false, passed: true });
  });

  it.each([
    ['src/utils/zip.ts'],
    ['src/testing.ts'],
    ['public/manifest.json'],
    ['public/.well-known/security.txt'],
    ['index.html'],
  ])('counts %s as a change to the web app', (path) => {
    // Act
    const check = checkVersion('0.19.4', '0.19.4', [path]);

    // Assert
    expect(check).toMatchObject({ changesWebApp: true, passed: false });
  });

  it.each([['docs/index.html'], ['scripts/src/a.ts'], ['e2e/public/a.ts']])(
    'does not count %s as a change to the web app',
    (path) => {
      // Act
      const check = checkVersion('0.19.4', '0.19.4', [path]);

      // Assert
      expect(check.changesWebApp).toBe(false);
    }
  );

  it.each([['0.19.4'], ['0.20.0'], ['1.0.0']])(
    'names the rule and the one version that passes when a change to the web app has %s',
    (version) => {
      // Act
      const verdict = renderVerdict(checkVersion('0.19.4', version, appChange));

      // Assert
      expect(verdict).toBe(
        `Version ${version} fails. The pull request changes the web app, so it must raise the patch number of 0.19.4, the version of the base, by one: 0.19.5. A pull request that falls behind its base raises the version again from the new base. See the section "## Version" of DEVELOPMENT.md.`
      );
    }
  );

  it('names every version that passes when no change is to the web app', () => {
    // Act
    const verdict = renderVerdict(
      checkVersion('0.19.4', '0.19.6', otherChange)
    );

    // Assert
    expect(verdict).toContain(
      'The pull request does not change the web app, so its version must be 0.19.4, the version of the base, or one step above it: 0.19.4, 0.19.5, 0.20.0, or 1.0.0.'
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
    expect(() => checkVersion('0.19.4', version, appChange)).toThrow(
      CannotCheckError
    );
    expect(() => checkVersion(version, '0.19.4', otherChange)).toThrow(
      CannotCheckError
    );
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
    write('src/App.tsx', 'app\n');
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

  it('fails a change to the web app without a raise and passes it with one', () => {
    // Arrange
    git('checkout', '-q', '-b', 'fix');
    write('src/App.tsx', 'fixed app\n');
    commit('fix');

    // Act
    const withoutRaise = check(['main', 'fix']);
    raise('0.19.5');
    commit('raise');
    const withRaise = check(['main', 'fix']);

    // Assert
    expect(withoutRaise.status).toBe(1);
    expect(withoutRaise.stdout).toContain('[check:version] * src/App.tsx');
    expect(withoutRaise.stdout).toContain('Version 0.19.4 fails.');
    expect(withRaise.status).toBe(0);
    expect(withRaise.stdout).toContain('Version 0.19.5 passes.');
  });

  it('fails the second of two pull requests that make the same raise', () => {
    // Arrange: both branches raise from 0.19.4, and the first one merges.
    for (const branch of ['first', 'second']) {
      git('checkout', '-q', '-b', branch, 'main');
      write(`src/${branch}.ts`, `${branch}\n`);
      raise('0.19.5');
      commit(branch);
    }
    git('checkout', '-q', 'main');
    git('merge', '-q', '--no-ff', '-m', 'merge first', 'first');

    // Act
    const result = check(['main', 'second']);

    // Assert
    expect(result.status).toBe(1);
    expect(result.stdout).toContain('Base main');
    expect(result.stdout).toContain('Version 0.19.5 fails.');
  });

  it('counts only its own changes for a branch that is behind its base', () => {
    // Arrange: the branch changes a doc, and main gains an app change and a raise.
    git('checkout', '-q', '-b', 'docs');
    write('README.md', 'docs\n');
    commit('docs');
    git('checkout', '-q', 'main');
    write('src/App.tsx', 'new app\n');
    raise('0.19.5');
    commit('app');

    // Act
    const result = check(['main', 'docs']);

    // Assert
    expect(result.status).toBe(0);
    expect(result.stdout).toContain('changes 1 file.');
    expect(result.stdout).toContain('[check:version]   README.md');
    expect(result.stdout).not.toContain('src/App.tsx');
    expect(result.stdout).toContain('Version 0.19.5 passes.');
  });

  it('reads the merge commit of a shallow CI checkout against HEAD^1', () => {
    // Arrange: main moved on after the branch started, as for a branch that is
    // behind, and the clone holds only the merge commit and its parents.
    git('checkout', '-q', '-b', 'fix');
    write('src/App.tsx', 'fixed app\n');
    commit('fix');
    git('checkout', '-q', 'main');
    write('README.md', 'docs\n');
    commit('docs');
    git('checkout', '-q', '-b', 'merge');
    git('merge', '-q', '--no-ff', '-m', 'merge fix', 'fix');
    const origin = `file://${join(directory, 'origin')}`;
    for (const depth of ['1', '2']) {
      const clone = run(
        'git',
        [
          'clone',
          '-q',
          `--depth=${depth}`,
          '--branch=merge',
          origin,
          `depth-${depth}`,
        ],
        ''
      );
      expect(clone.status).toBe(0);
    }

    // Act
    const shallow = check(['HEAD^1'], 'depth-2');
    const tooShallow = check(['HEAD^1'], 'depth-1');

    // Assert
    expect(shallow.status).toBe(1);
    expect(shallow.stdout).toContain('changes 1 file.');
    expect(shallow.stdout).toContain('[check:version] * src/App.tsx');
    expect(tooShallow.status).toBe(2);
    expect(tooShallow.stderr).toContain('HEAD^1 names no commit');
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
