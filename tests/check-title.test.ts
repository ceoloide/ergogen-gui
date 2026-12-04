// @vitest-environment node
import { spawnSync } from 'node:child_process';
import {
  chmodSync,
  copyFileSync,
  existsSync,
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
  TYPES,
  cleanMessage,
  messageProblem,
  titleProblem,
} from '../scripts/ci/check-title.mts';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const scriptPath = 'scripts/ci/check-title.mts';
const hookPath = '.husky/commit-msg';

describe('titleProblem', () => {
  it.each([
    ...TYPES.map((type) => `${type}: update stuff`),
    'fix(scope): update stuff',
    'fix(gitProvider): read a submodule at its commit',
    'fix(scripts/ci): read the base',
    'fix(vite.config): keep the .mts file',
    'chore(deps-dev): bump the development group with 3 updates',
    'feat!: drop the old link format',
    'feat(share)!: drop the old link format',
    'revert: feat(engine): install Ergogen 4.3.0 (#478)',
    'fix: quote `$(rm -rf ~)` and "$HOME" and \'single\' as text',
  ])('passes %j', (title) => {
    // Act
    const problem = titleProblem(title);

    // Assert
    expect(problem).toBeUndefined();
  });

  it.each([
    ['Update stuff', 'Update is not a type.'],
    ['update stuff', 'update is not a type.'],
    ['feature: update stuff', 'feature is not a type.'],
    [': update stuff', 'Start with a type'],
    ['', 'Start with a type'],
    ['Fix: update stuff', 'Write the type in lower case: fix.'],
    ['FEAT(scope): update stuff', 'Write the type in lower case: feat.'],
    ['fix : update stuff', 'Put a colon right after fix.'],
    ['fix(scope) update stuff', 'Put a colon right after fix(scope).'],
    ['fix(scope)! update stuff', 'Put a colon right after fix(scope)!.'],
    ['fix:update stuff', 'Put a space after fix:.'],
    ['fix:\tupdate stuff', 'Put one space after fix:, not "\\t".'],
    ['fix:  update stuff', 'Put one space after fix:, not "  ".'],
    ['fix:', 'Write a description after the colon.'],
    ['fix: ', 'Write a description after the colon.'],
    ['fix:    ', 'Write a description after the colon.'],
    ['fix(): update stuff', 'Write a scope between the parentheses.'],
    ['fix(my scope): update stuff', 'Write the scope (my scope) as one word'],
    ['fix(a,b): update stuff', 'Write the scope (a,b) as one word'],
    ['fix(a(b)): update stuff', 'Put a colon right after fix.'],
    ['fix: update stuff ', 'Remove the whitespace at the end.'],
    ['fix: update\nstuff', 'Write the title on one line.'],
    ['fix: update stuff\r\n', 'Write the title on one line.'],
    ['Revert "fix: update stuff"', 'Write revert: and the subject'],
    ['fixup! fix: update stuff', 'fixup is not a type.'],
    ['Merge branch main', 'Merge is not a type.'],
  ])('fails %j: %s', (title, expected) => {
    // Act
    const problem = titleProblem(title);

    // Assert
    expect(problem).toContain(expected);
  });
});

describe('messageProblem', () => {
  it.each([
    'fix: update stuff',
    'fix: update stuff\n',
    'fix: update stuff\n\nThe body explains why.\n',
  ])('passes the message %j', (message) => {
    // Act
    const problem = messageProblem(message, { allowAutosquash: false });

    // Assert
    expect(problem).toBeUndefined();
  });

  it('fails a body that starts on the line after the subject', () => {
    // Act
    const problem = messageProblem('fix: update stuff\nThe body.', {
      allowAutosquash: false,
    });

    // Assert
    expect(problem).toBe('Leave a blank line after the subject.');
  });

  it('checks the subject as a title', () => {
    // Act
    const problem = messageProblem('Update stuff\n\nThe body.', {
      allowAutosquash: false,
    });

    // Assert
    expect(problem).toContain('Update is not a type.');
  });

  it.each([
    'fixup! fix: update stuff',
    'squash! fix: update stuff',
    'amend! fix: update stuff\n\nfix: update the stuff',
  ])(
    'passes %j on a branch, and fails it as the message that main gets',
    (message) => {
      // Act
      const onBranch = messageProblem(message, { allowAutosquash: true });
      const onMain = messageProblem(message, { allowAutosquash: false });

      // Assert
      expect(onBranch).toBeUndefined();
      expect(onMain).toContain('is not a type.');
    }
  );

  it('fails the subject that git revert writes, also on a branch', () => {
    // Arrange
    const message =
      'Revert "fix: update stuff"\n\nThis reverts commit 0a1b2c3.';

    // Act
    const problem = messageProblem(message, { allowAutosquash: true });

    // Assert
    expect(problem).toContain('Write revert: and the subject');
  });
});

describe('cleanMessage', () => {
  it('drops the comments, the diff below the scissors line, and the blank lines at the start', () => {
    // Arrange
    const text = [
      '',
      'fix: update stuff   ',
      '# Please enter the commit message for your changes.',
      '',
      'The body.\r',
      '# ------------------------ >8 ------------------------',
      'diff --git a/a b/a',
      'Not part of the message.',
    ].join('\n');

    // Act
    const message = cleanMessage(text);

    // Assert
    expect(message).toBe('fix: update stuff\n\nThe body.');
  });
});

/** A temporary folder with a Git repository in it, and Git without the user's configuration. */
function temporaryRepository() {
  const directory = mkdtempSync(join(tmpdir(), 'check-title-'));
  const repository = join(directory, 'repository');
  mkdirSync(repository);
  writeFileSync(join(directory, '.gitconfig'), '');
  const environment: NodeJS.ProcessEnv = {
    PATH: process.env.PATH,
    HOME: directory,
    GIT_CONFIG_NOSYSTEM: '1',
    GIT_CONFIG_GLOBAL: join(directory, '.gitconfig'),
    GIT_AUTHOR_NAME: 'Test',
    GIT_AUTHOR_EMAIL: 'test@example.com',
    GIT_COMMITTER_NAME: 'Test',
    GIT_COMMITTER_EMAIL: 'test@example.com',
  };
  const run = (
    command: string,
    args: string[],
    extra: NodeJS.ProcessEnv = {}
  ) =>
    spawnSync(command, args, {
      cwd: repository,
      env: { ...environment, ...extra },
      encoding: 'utf8',
    });
  const git = (...args: string[]) => {
    const result = run('git', args);
    if (result.status !== 0) {
      throw new Error(`git ${args.join(' ')}: ${result.stderr}`);
    }
    return result.stdout.trim();
  };
  const write = (path: string, text: string) =>
    writeFileSync(join(repository, path), text);
  git('init', '-q', '-b', 'main');
  return {
    directory,
    repository,
    run,
    git,
    write,
    remove: () => rmSync(directory, { recursive: true, force: true }),
  };
}

type Repository = ReturnType<typeof temporaryRepository>;

describe('the script in CI', () => {
  let repository: Repository;

  beforeEach(() => {
    repository = temporaryRepository();
    repository.write('a', 'a\n');
    repository.git('add', 'a');
  });

  afterEach(() => repository.remove());

  const check = (env: NodeJS.ProcessEnv) =>
    repository.run(process.execPath, [join(projectRoot, scriptPath)], env);

  it('fails without a title to check', () => {
    // Act
    const result = check({});

    // Assert
    expect(result.status).toBe(2);
    expect(result.stderr).toContain('Set TITLE');
  });

  it('fails a title that breaks the format and passes one that follows it', () => {
    // Act
    const failed = check({ TITLE: 'Update stuff' });
    const passed = check({ TITLE: 'fix(scope): update stuff' });

    // Assert
    expect(failed.status).toBe(1);
    expect(failed.stderr).toContain(
      '[check:title] The title "Update stuff" fails. Update is not a type.'
    );
    expect(passed.status).toBe(0);
    expect(passed.stdout).toContain(
      '[check:title] The title "fix(scope): update stuff" passes.'
    );
  });

  it('prints a title with a line break and shell syntax as data on one line', () => {
    // Arrange
    const marker = join(repository.directory, 'ran');
    const title = `fix: x\n::error::$(touch ${marker}) \`touch ${marker}\` "'`;

    // Act
    const result = check({ TITLE: title });

    // Assert
    expect(result.status).toBe(1);
    expect(result.stderr).toContain(JSON.stringify(title));
    expect(
      result.stderr.split('\n').some((line) => line.startsWith('::'))
    ).toBe(false);
    expect(existsSync(marker)).toBe(false);
  });

  it('checks the message of HEAD when the pull request has one commit', () => {
    // Arrange
    repository.git('commit', '-q', '-m', 'Update stuff');

    // Act
    const oneCommit = check({ TITLE: 'fix: update stuff', COMMITS: '1' });
    const twoCommits = check({ TITLE: 'fix: update stuff', COMMITS: '2' });

    // Assert
    expect(oneCommit.status).toBe(1);
    expect(oneCommit.stdout).toContain('The title "fix: update stuff" passes.');
    expect(oneCommit.stderr).toContain(
      'The message of the one commit "Update stuff" fails.'
    );
    expect(twoCommits.status).toBe(0);
    expect(twoCommits.stdout).not.toContain('one commit');
  });

  it('passes one commit whose message follows the format', () => {
    // Arrange
    repository.git('commit', '-q', '-m', 'fix: update stuff', '-m', 'Body.');

    // Act
    const result = check({ TITLE: 'fix: update stuff', COMMITS: '1' });

    // Assert
    expect(result.status).toBe(0);
    expect(result.stdout).toContain(
      'The message of the one commit "fix: update stuff" passes.'
    );
  });

  it('fails a fixup! commit, which would name the commit on main', () => {
    // Arrange
    repository.git('commit', '-q', '-m', 'fixup! fix: update stuff');

    // Act
    const result = check({ TITLE: 'fix: update stuff', COMMITS: '1' });

    // Assert
    expect(result.status).toBe(1);
  });
});

describe('the commit-msg hook', () => {
  let repository: Repository;

  beforeEach(() => {
    // Arrange: Husky installs its hooks in the repository, as pnpm install
    // does, and the repository holds the hook and the script that it runs.
    repository = temporaryRepository();
    for (const path of [hookPath, scriptPath]) {
      mkdirSync(dirname(join(repository.repository, path)), {
        recursive: true,
      });
      copyFileSync(join(projectRoot, path), join(repository.repository, path));
    }
    chmodSync(join(repository.repository, hookPath), 0o755);
    const husky = repository.run(process.execPath, [
      join(projectRoot, 'node_modules/husky/bin.js'),
    ]);
    expect(husky.status).toBe(0);
    repository.write('a', 'a\n');
    repository.git('add', '--all');
    repository.git('commit', '-q', '-m', 'feat: add the hook');
  });

  afterEach(() => repository.remove());

  const change = (path: string) => {
    repository.write(path, `${path} ${Math.random()}\n`);
    repository.git('add', path);
  };
  const commit = (...args: string[]) =>
    repository.run('git', ['commit', '-q', ...args]);
  const subject = () => repository.git('log', '-1', '--format=%s');

  it('rejects a commit whose subject breaks the format', () => {
    // Arrange
    change('b');

    // Act
    const result = commit('-m', 'Update stuff');

    // Assert
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain(
      'The commit message "Update stuff" fails. Update is not a type.'
    );
    expect(subject()).toBe('feat: add the hook');
  });

  it('accepts a commit whose subject follows the format', () => {
    // Arrange
    change('b');

    // Act
    const result = commit('-m', 'fix(scope): update stuff');

    // Assert
    expect(result.status).toBe(0);
    expect(subject()).toBe('fix(scope): update stuff');
  });

  it('reads the message that Git stores from the editor, without its comments and diff', () => {
    // Arrange: the editor writes the subject over the empty first line of the
    // template, right above the comments.
    change('b');
    const editor = join(repository.directory, 'editor.sh');
    writeFileSync(
      editor,
      '#!/bin/sh\nsed -i.bak "1s/^$/fix: write in the editor/" "$1"\n'
    );
    chmodSync(editor, 0o755);

    // Act
    const result = repository.run('git', ['commit', '-q', '--verbose'], {
      GIT_EDITOR: editor,
    });

    // Assert
    expect(result.status).toBe(0);
    expect(result.stderr).toContain(
      'The commit message "fix: write in the editor" passes.'
    );
    expect(subject()).toBe('fix: write in the editor');
  });

  it('accepts the merge commit that git merge writes', () => {
    // Arrange
    repository.git('checkout', '-q', '-b', 'side');
    change('b');
    commit('-m', 'feat: add b');
    repository.git('checkout', '-q', 'main');
    change('c');
    commit('-m', 'feat: add c');

    // Act
    const result = repository.run('git', [
      'merge',
      '--no-ff',
      '--no-edit',
      'side',
    ]);

    // Assert
    expect(result.status).toBe(0);
    expect(subject()).toBe("Merge branch 'side'");
  });

  it('accepts a merge commit after a conflict', () => {
    // Arrange
    repository.git('checkout', '-q', '-b', 'side');
    repository.write('a', 'side\n');
    commit('-am', 'feat: change a on side');
    repository.git('checkout', '-q', 'main');
    repository.write('a', 'main\n');
    commit('-am', 'feat: change a on main');
    expect(repository.run('git', ['merge', 'side']).status).toBe(1);
    repository.write('a', 'both\n');
    repository.git('add', 'a');

    // Act
    const result = commit('--no-edit');

    // Assert
    expect(result.status).toBe(0);
    expect(subject()).toBe("Merge branch 'side'");
  });

  it('accepts fixup! and squash! commits, which git rebase --autosquash folds', () => {
    // Arrange
    change('b');

    // Act
    const fixup = commit('--fixup', 'HEAD');
    change('c');
    const squash = commit('--squash', 'HEAD~1', '-m', 'Add c too');

    // Assert
    expect(fixup.status).toBe(0);
    expect(squash.status).toBe(0);
    expect(subject()).toBe('squash! feat: add the hook');
  });

  it('rejects a commit with the subject that git revert writes', () => {
    // Arrange
    change('b');

    // Act
    const result = commit('-m', 'Revert "feat: add the hook"');

    // Assert
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain('Write revert: and the subject');
  });
});
