import { execFileSync, spawnSync } from 'node:child_process';
import {
  appendFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { clearGitRepositoryEnv } from './git-env';

clearGitRepositoryEnv();

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const wrapper = 'scripts/ci/without-git-env.sh';

let workspace: string;
let repository: string;
let linked: string;

const git = (cwd: string, ...args: string[]) =>
  execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();

beforeEach(() => {
  workspace = mkdtempSync(join(tmpdir(), 'git-env-'));
  repository = join(workspace, 'repository');
  linked = join(workspace, 'linked');
  vi.stubEnv('GIT_CONFIG_NOSYSTEM', '1');
  vi.stubEnv('GIT_CONFIG_GLOBAL', join(workspace, 'gitconfig'));
  writeFileSync(
    join(workspace, 'gitconfig'),
    '[user]\n\tname = Test\n\temail = test@example.com\n'
  );
  git(workspace, 'init', '-q', repository);
  writeFileSync(join(repository, 'a.txt'), 'a\n');
  git(repository, 'add', 'a.txt');
  git(repository, 'commit', '-qm', 'first');
  git(repository, 'worktree', 'add', '-q', linked);
});

afterEach(() => {
  vi.unstubAllEnvs();
  rmSync(workspace, { recursive: true, force: true });
});

describe('clearGitRepositoryEnv', () => {
  it('keeps the Git commands of a fixture out of the repository that the variables name', () => {
    const gitDirectory = join(repository, '.git', 'worktrees', 'linked');
    const state = () => [
      git(repository, 'for-each-ref'),
      git(repository, 'ls-files', '--stage'),
      git(linked, 'ls-files', '--stage'),
    ];
    const before = state();
    const fixture = join(workspace, 'fixture');
    mkdirSync(fixture);
    writeFileSync(join(fixture, 'fixture.txt'), 'fixture\n');
    vi.stubEnv('GIT_DIR', gitDirectory);
    vi.stubEnv('GIT_INDEX_FILE', join(gitDirectory, 'index'));

    clearGitRepositoryEnv();
    git(fixture, 'init', '-q');
    git(fixture, 'add', '.');
    git(fixture, 'commit', '-qm', 'fixture');

    expect(git(fixture, 'ls-files')).toBe('fixture.txt');
    expect(state()).toEqual(before);
  });
});

describe('.husky/pre-commit in a linked worktree', () => {
  it('checks the files of git commit -a, and keeps the Git commands of a test step out of the commit', () => {
    // A test step that, as a unit test does, commits in its own repository.
    const step = join(workspace, 'step.sh');
    const fixture = join(workspace, 'fixture');
    writeFileSync(
      step,
      `set -e
git init -q "${fixture}"
cd "${fixture}"
echo fixture > fixture.txt
git add fixture.txt
git commit -qm fixture
`
    );
    writeFileSync(
      join(linked, '.lintstagedrc.json'),
      JSON.stringify({
        '*.txt': `sh "${join(root, wrapper)}" sh "${step}"`,
      })
    );
    git(linked, 'add', '.lintstagedrc.json');
    git(linked, 'commit', '-qm', 'configure lint-staged');
    // The hook runs `pnpm exec lint-staged`, and the fixture has no packages.
    const bin = join(workspace, 'bin');
    mkdirSync(bin);
    writeFileSync(
      join(bin, 'pnpm'),
      `#!/bin/sh
shift 2
exec node "${join(root, 'node_modules/lint-staged/bin/lint-staged.js')}" "$@"
`,
      { mode: 0o755 }
    );
    // Husky runs the hook with `sh -e`.
    writeFileSync(
      join(repository, '.git', 'hooks', 'pre-commit'),
      `#!/bin/sh
exec sh -e "${join(root, '.husky/pre-commit')}"
`,
      { mode: 0o755 }
    );
    appendFileSync(join(linked, 'a.txt'), 'changed\n');

    const commit = spawnSync('git', ['commit', '-qam', 'change'], {
      cwd: linked,
      env: {
        ...process.env,
        PATH: `${bin}${delimiter}${process.env.PATH}`,
      },
      encoding: 'utf8',
    });

    expect(commit.status, commit.stderr).toBe(0);
    expect(existsSync(join(fixture, '.git'))).toBe(true);
    expect(git(fixture, 'ls-files')).toBe('fixture.txt');
    expect(git(linked, 'show', '--name-only', '--format=%s')).toBe(
      'change\n\na.txt'
    );
    expect(git(linked, 'status', '--porcelain')).toBe('');
  });

  it('runs every lint-staged test command without the Git variables', () => {
    const config = JSON.parse(
      readFileSync(join(root, '.lintstagedrc.json'), 'utf8')
    ) as Record<string, string[]>;

    const testCommands = Object.values(config)
      .flat()
      .filter((command) => command.includes('vitest'));

    expect(testCommands).not.toEqual([]);
    expect(
      testCommands.filter((command) => !command.startsWith(`sh ${wrapper} `))
    ).toEqual([]);
  });
});
