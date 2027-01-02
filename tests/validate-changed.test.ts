// @vitest-environment node
import { spawnSync } from 'node:child_process';
import {
  chmodSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, matchesGlob, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import vitestConfig from '../vitest.config.mts';
import {
  ComparisonError,
  changedFileReader,
  fingerprint,
  listChanges,
  planStages,
  testFilePatterns,
  type ChangedFile,
} from '../scripts/ci/validate-changed.mts';
import { lintSteps } from '../scripts/ci/lint.mts';
import { defined } from './defined';
import { clearGitRepositoryEnv } from './git-env';

clearGitRepositoryEnv();

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const script = join(projectRoot, 'scripts/ci/validate-changed.mts');
const { scripts } = JSON.parse(
  readFileSync(join(projectRoot, 'package.json'), 'utf8')
) as { scripts: Record<string, string> };

let repository: string;
let environment: NodeJS.ProcessEnv;

beforeEach(() => {
  repository = mkdtempSync(join(tmpdir(), 'validate-changed-'));
  const home = mkdtempSync(join(tmpdir(), 'validate-changed-home-'));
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
  git('init', '-q', '-b', 'work');
});

afterEach(() => {
  rmSync(repository, { recursive: true, force: true });
  rmSync(environment.HOME!, { recursive: true, force: true });
});

function gitIn(directory: string, ...args: string[]) {
  const result = spawnSync('git', args, {
    cwd: directory,
    env: environment,
    encoding: 'utf8',
  });
  if (result.status !== 0) {
    throw new Error(`git ${args.join(' ')}: ${result.stderr}`);
  }
  return result.stdout.trim();
}

const git = (...args: string[]) => gitIn(repository, ...args);

const write = (path: string, text = `${path}\n`) => {
  mkdirSync(dirname(join(repository, path)), { recursive: true });
  writeFileSync(join(repository, path), text);
};

const commit = (message: string) => {
  git('add', '--all');
  git('commit', '-q', '--allow-empty', '-m', message);
};

/** Commits the files and makes the commit origin/main, as a fetch would. */
const publishMain = (...paths: string[]) => {
  paths.forEach((path) => write(path));
  commit('main');
  git('update-ref', 'refs/remotes/origin/main', 'HEAD');
};

const runCommand = (
  extraEnvironment: NodeJS.ProcessEnv = {},
  ...args: string[]
) =>
  spawnSync(process.execPath, [script, ...args], {
    cwd: repository,
    env: { ...environment, ...extraEnvironment },
    encoding: 'utf8',
  });

describe('listChanges', () => {
  it('holds the commits since the merge base, the staged, unstaged and untracked changes', () => {
    // Arrange
    publishMain(
      'src/committed.ts',
      'src/staged.ts',
      'src/unstaged.ts',
      'src/deleted.ts',
      'src/old name.ts',
      'src/same.ts'
    );
    write('src/committed.ts', 'changed\n');
    commit('work');
    write('src/staged.ts', 'changed\n');
    write('src/new and staged.ts');
    git('add', 'src/staged.ts', 'src/new and staged.ts');
    write('src/unstaged.ts', 'changed\n');
    write('src/untracked.ts');
    unlinkSync(join(repository, 'src/deleted.ts'));
    git('mv', 'src/old name.ts', 'src/new name.ts');
    write('.gitignore', 'ignored.ts\n');
    write('ignored.ts');

    // Act
    const { changes } = listChanges(repository);

    // Assert
    expect(changes).toEqual([
      { path: '.gitignore', status: 'added' },
      { path: 'src/committed.ts', status: 'modified' },
      { path: 'src/deleted.ts', status: 'deleted' },
      { path: 'src/new and staged.ts', status: 'added' },
      { path: 'src/new name.ts', status: 'added' },
      { path: 'src/old name.ts', status: 'deleted' },
      { path: 'src/staged.ts', status: 'modified' },
      { path: 'src/unstaged.ts', status: 'modified' },
      { path: 'src/untracked.ts', status: 'added' },
    ]);
  });

  it('leaves out the commits of origin/main after the merge base', () => {
    // Arrange: origin/main moved on after the work branched from it.
    publishMain('src/base.ts');
    write('src/work.ts');
    commit('work');
    git('checkout', '-q', '-b', 'later', 'origin/main');
    write('src/on main later.ts');
    commit('later main');
    git('update-ref', 'refs/remotes/origin/main', 'HEAD');
    git('checkout', '-q', 'work');

    // Act
    const { changes } = listChanges(repository);

    // Assert
    expect(changes).toEqual([{ path: 'src/work.ts', status: 'added' }]);
  });

  it('counts a file removed from the index but kept on disk as one that exists', () => {
    // Arrange
    publishMain('src/kept.ts');
    git('rm', '-q', '--cached', 'src/kept.ts');

    // Act
    const { changes } = listChanges(repository);

    // Assert
    expect(changes).toEqual([{ path: 'src/kept.ts', status: 'modified' }]);
  });

  it('fails when origin/main does not exist, instead of comparing nothing', () => {
    // Arrange
    write('src/work.ts');
    commit('work');

    // Act
    const list = () => listChanges(repository);

    // Assert
    expect(list).toThrow(ComparisonError);
    expect(list).toThrow('origin/main does not exist');
  });

  it('fails in a shallow clone that lacks the merge base, instead of skipping a check', () => {
    // Arrange: the work branched from a commit of main that the clone lacks.
    write('src/first.ts');
    commit('first');
    git('branch', 'main');
    write('src/work.ts');
    commit('work');
    git('checkout', '-q', 'main');
    write('src/second.ts');
    commit('second');
    git('checkout', '-q', 'work');
    const clone = mkdtempSync(join(tmpdir(), 'validate-changed-clone-'));
    try {
      const url = `file://${repository}`;
      gitIn(clone, 'clone', '-q', '--depth', '1', '--branch', 'work', url, '.');
      gitIn(
        clone,
        'fetch',
        '-q',
        '--depth',
        '1',
        'origin',
        'main:refs/remotes/origin/main'
      );

      // Act
      const list = () => listChanges(clone);

      // Assert
      expect(list).toThrow(ComparisonError);
      expect(list).toThrow('HEAD and origin/main have no merge base');
    } finally {
      rmSync(clone, { recursive: true, force: true });
    }
  });
});

describe('pnpm validate:changed', () => {
  it('says that nothing changed and passes', () => {
    // Arrange
    publishMain('src/base.ts');

    // Act
    const result = runCommand();

    // Assert
    expect(result.status).toBe(0);
    expect(result.stdout).toMatch(
      /No file differs from the merge base [0-9a-f]{12} with origin\/main, so there is nothing to check\./
    );
  });

  it('fails with a clear message when origin/main does not exist', () => {
    // Arrange
    write('src/work.ts');
    commit('work');

    // Act
    const result = runCommand();

    // Assert
    expect(result.status).toBe(2);
    expect(result.stderr).toContain(
      'origin/main does not exist in this clone, so there is nothing to compare with.'
    );
    expect(result.stdout).toBe('');
  });

  it('fails before it compares any file when VALIDATE_MAX_PARALLEL is invalid', () => {
    // Arrange
    publishMain('src/base.ts');

    // Act
    const result = runCommand({ VALIDATE_MAX_PARALLEL: '0' });

    // Assert
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain(
      'VALIDATE_MAX_PARALLEL must be a whole number from 1 to 64, such as 2, not "0".'
    );
    expect(result.stdout).toBe('');
  });
});

// Each test starts the command up to three times, which can take longer than
// the default 5 seconds while the whole suite runs.
describe('the cache of the last run that passed', { timeout: 30_000 }, () => {
  const cacheFile = 'node_modules/.cache/validate-changed.json';
  let home: string;

  /** What the stand-in for pnpm does after it logs its arguments. */
  const duringRun = (commands: string) =>
    writeFileSync(join(home, 'during-run'), commands);

  /** Runs the command and says whether it ran the stages. */
  const validate = (
    extraEnvironment: NodeJS.ProcessEnv = {},
    ...args: string[]
  ) => {
    const log = join(home, 'log');
    rmSync(log, { force: true });
    const { status, stdout, stderr } = runCommand(
      { PATH: `${join(home, 'bin')}:${process.env.PATH}`, ...extraEnvironment },
      ...args
    );
    return { status, stdout, stderr, ranStages: existsSync(log) };
  };

  // Stand-ins replace the tools, and src/work.ts differs from origin/main.
  beforeEach(() => {
    home = environment.HOME!;
    mkdirSync(join(home, 'bin'));
    for (const tool of ['pnpm', 'eslint', 'knip']) {
      writeFileSync(
        join(home, 'bin', tool),
        '#!/bin/sh\necho "$0 $*" | tee -a "$HOME/log"\n[ ! -f "$HOME/during-run" ] || . "$HOME/during-run"\n',
        { mode: 0o755 }
      );
    }
    write('.gitignore', '/node_modules\n.env.local\n*.ignored.d.ts\n');
    write('pnpm-lock.yaml');
    write('scripts/ci/check-budgets.mts', '');
    publishMain('src/base.ts', 'src/work.ts');
    write('node_modules/.modules.yaml');
    write('src/work.ts', 'export const work = 1;\n');
    write('src/untracked.ts', 'export const untracked = 1;\n');
  });

  it('passes a repeated run after git add or git commit without running a stage', () => {
    // Act
    const first = validate();
    git('add', '--all');
    const staged = validate();
    commit('work');
    const committed = validate();

    // Assert
    expect(first).toMatchObject({ status: 0, ranStages: true });
    for (const run of [staged, committed]) {
      expect(run).toMatchObject({ status: 0, ranStages: false });
      expect(run.stdout).toContain('passed in an earlier run');
    }
  });

  const fingerprintNow = () => fingerprint(repository, listChanges(repository));

  it.each<[string, () => unknown]>([
    ['a changed file is edited', () => write('src/work.ts', 'let a;\n')],
    ['an untracked file is edited', () => write('src/untracked.ts', 'let a;')],
    [
      'a changed file becomes executable',
      () => chmodSync(join(repository, 'src/work.ts'), 0o755),
    ],
    ['a file is added', () => write('src/new.ts')],
    ['a file is deleted', () => unlinkSync(join(repository, 'src/base.ts'))],
    ['an ignored .env file is added', () => write('.env.local')],
    ['an ignored declaration file is added', () => write('src/a.ignored.d.ts')],
    ['the lockfile changes', () => write('pnpm-lock.yaml', 'changed\n')],
    [
      'other packages are installed',
      () => write('node_modules/.modules.yaml', 'changed\n'),
    ],
    [
      'the merge base moves',
      () => {
        git('commit', '-q', '--allow-empty', '-m', 'main moves');
        git('update-ref', 'refs/remotes/origin/main', 'HEAD');
      },
    ],
    [
      'ERGOGEN_VERSION selects another engine',
      () => vi.stubEnv('ERGOGEN_VERSION', 'ergogen@1.0.0'),
    ],
    [
      'another version of Node runs',
      () => vi.stubGlobal('process', { ...process, version: 'v1.0.0' }),
    ],
  ])('has another fingerprint when %s', (_, change) => {
    // Arrange
    const before = fingerprintNow();
    const unchanged = fingerprintNow();

    // Act
    change();
    const after = fingerprintNow();
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();

    // Assert
    expect(before).toMatch(/^[0-9a-f]{64}$/);
    expect(unchanged).toBe(before);
    expect(after).not.toBe(before);
  });

  it('runs the stages when the cache is damaged and after an edit', () => {
    // Arrange
    write(cacheFile, '{');

    // Act
    const damaged = validate();
    write('src/work.ts', 'export const work = 2;\n');
    const edited = validate();

    // Assert
    expect(damaged).toMatchObject({ status: 0, ranStages: true });
    expect(edited).toMatchObject({ status: 0, ranStages: true });
  });

  it('stores no run that failed', () => {
    // Arrange
    duringRun('exit 1');

    // Act
    const failed = validate();
    duringRun('');
    const next = validate();

    // Assert
    expect(failed.status).toBe(1);
    expect(next).toMatchObject({ status: 0, ranStages: true });
  });

  it('stores no run during which someone edited a file', () => {
    // Arrange: src/base.ts had no change when the run started.
    duringRun("echo '// edit' >> src/base.ts");

    // Act
    const edited = validate();
    duringRun('');
    const next = validate();

    // Assert
    expect(edited.status).toBe(0);
    expect(edited.stdout).toContain('A file changed during the run');
    expect(next).toMatchObject({ status: 0, ranStages: true });
  });

  it('neither reads nor writes the cache in CI', () => {
    // Arrange: the added space stays only when no run writes the file.
    expect(validate().status).toBe(0);
    const stored = `${readFileSync(join(repository, cacheFile), 'utf8')} `;
    write(cacheFile, stored);

    // Act
    const inCi = validate({ CI: 'true' });

    // Assert
    expect(inCi).toMatchObject({ status: 0, ranStages: true });
    expect(readFileSync(join(repository, cacheFile), 'utf8')).toBe(stored);
  });

  it('leaves out what passed stages print with --compact', () => {
    // Act
    const { status, stdout } = validate({}, '--compact');

    // Assert
    expect(status).toBe(0);
    expect(stdout).toMatch(/\[validate\] knip passed after/);
    expect(stdout).not.toContain('/bin/knip');
  });
});

const modified = (path: string): ChangedFile => ({ path, status: 'modified' });
const added = (path: string): ChangedFile => ({ path, status: 'added' });
const deleted = (path: string): ChangedFile => ({ path, status: 'deleted' });

/** Each changed file that exists is a module that adds nothing global. */
const plan = (...changes: ChangedFile[]) =>
  planStages(changes, () => 'export const value = 1;\n');
const commandOf = (changes: ChangedFile[], name: string) =>
  plan(...changes).stages.find((stage) => stage.name === name)?.command;
const full = (name: string) => ['pnpm', 'run', name];
const isLintStep = (name: string) =>
  lintSteps.some((step) => step.name === name);
/** The stages of the lint steps that check these changes, without `after`. */
const lintStagesOf = (...changes: ChangedFile[]) =>
  plan(...changes)
    .stages.filter(({ name }) => isLintStep(name))
    .map(({ name, command }) => ({ name, command }));
const eslintOn = (...files: string[]) => ({
  name: 'lint:js',
  command: ['eslint', '--max-warnings', '0', '--no-warn-ignored', ...files],
});
const lintStep = (name: string) => {
  const { command } = defined(
    lintSteps.find((step) => step.name === name),
    `the lint step ${name}`
  );
  return { name, command };
};
/** A type check that reuses the results of its last run. */
const incremental = (project: string) => [
  ...full(`typecheck:${project}`),
  '--incremental',
  '--tsBuildInfoFile',
  `node_modules/.cache/tsc/${project}.tsbuildinfo`,
];

describe('planStages', () => {
  it('runs the stages of validate:fast in their order', () => {
    // Act: a changed declaration file runs the declaration check.
    const { stages } = plan(
      modified('src/features/preview/object.ts'),
      modified('src/gtag.d.ts')
    );

    // Assert
    expect(stages.map(({ name, after }) => ({ name, after }))).toEqual([
      { name: 'build-ergogen', after: [] },
      { name: 'format:check', after: [] },
      { name: 'lint:js', after: ['build-ergogen'] },
      { name: 'knip', after: ['build-ergogen'] },
      { name: 'lint:budgets', after: ['build-ergogen'] },
      { name: 'typecheck:app', after: [] },
      { name: 'typecheck:tooling', after: [] },
      { name: 'typecheck:declarations', after: [] },
      { name: 'test:unit', after: ['build-ergogen'] },
    ]);
  });

  it('checks a changed source module with each tool, runs two type checks in full and skips the declaration check', () => {
    // Arrange
    const changes = [modified('src/features/preview/object.ts')];

    // Act
    const { stages, lines } = plan(...changes);

    // Assert
    expect(commandOf(changes, 'format:check')).toEqual([
      ...['pnpm', 'exec', 'prettier', '--check', '--ignore-unknown'],
      './src/features/preview/object.ts',
    ]);
    expect(lintStagesOf(...changes)).toEqual([
      eslintOn('./src/features/preview/object.ts'),
      lintStep('knip'),
      lintStep('lint:budgets'),
    ]);
    expect(commandOf(changes, 'typecheck:app')).toEqual(incremental('app'));
    expect(commandOf(changes, 'typecheck:tooling')).toEqual(
      incremental('tooling')
    );
    expect(stages.map(({ name }) => name)).not.toContain(
      'typecheck:declarations'
    );
    expect(commandOf(changes, 'test:unit')).toEqual([
      ...['pnpm', 'exec', 'vitest', 'related', '--run', '--passWithNoTests'],
      '--reporter=default',
      './src/features/preview/object.ts',
      './scripts/ga/ga-config.test.mjs',
      './scripts/ga/collect-event-parameters.test.mjs',
      './tests/import-graph.test.ts',
    ]);
    expect(lines).toEqual([
      'format:check runs Prettier on 1 changed file.',
      'lint runs ESLint on 1 changed file.',
      'lint runs knip and lint:budgets in full: they read the whole project.',
      'lint skips lint:md, lint:workflows, lint:security and lint:shell: no changed file is one that they read.',
      'typecheck:app and typecheck:tooling run in full: a change in one file can break the types of every file that uses it. They reuse the results of their last run in node_modules/.cache/tsc.',
      'typecheck:declarations does not run: no changed file is a declaration file or one of its inputs, and no changed module has a triple-slash directive or adds to the global scope or to a module, now or at the merge base.',
      'test:unit runs the tests that import 1 changed file.',
      'test:unit runs scripts/ga/ga-config.test.mjs: it reads src/features/preview/object.ts without importing it.',
      'test:unit runs scripts/ga/collect-event-parameters.test.mjs: it reads src/features/preview/object.ts without importing it.',
      'test:unit runs tests/import-graph.test.ts: it reads src/features/preview/object.ts without importing it.',
    ]);
  });

  it('runs every step of pnpm lint in its order when each has a changed file to read', () => {
    // Arrange: a file name with a space stays one argument.
    const changes = [
      modified('src/shared/lib/a b.ts'),
      added('src/shared/lib/c.ts'),
      modified('README.md'),
      modified('.github/workflows/ci.yaml'),
      modified('scripts/install-ci-tools.sh'),
    ];

    // Act
    const stages = lintStagesOf(...changes);

    // Assert
    const eslint = eslintOn(
      './src/shared/lib/a b.ts',
      './src/shared/lib/c.ts',
      './README.md',
      './.github/workflows/ci.yaml',
      './scripts/install-ci-tools.sh'
    );
    expect(stages).toEqual(
      lintSteps.map(({ name }) =>
        name === 'lint:js' ? eslint : lintStep(name)
      )
    );
  });

  it.each([
    ['README.md', ['lint:md']],
    ['.agents/skills/a/SKILL.md', ['lint:md']],
    ['.markdownlint.json', ['lint:md']],
    ['.markdownlintignore', ['lint:md']],
    ['.github/workflows/ci.yaml', ['lint:workflows', 'lint:security']],
    ['.github/actionlint.yaml', ['lint:workflows', 'lint:security']],
    ['zizmor.yml', ['lint:security']],
    [
      'scripts/install-ci-tools.sh',
      ['lint:workflows', 'lint:security', 'lint:shell'],
    ],
    ['patch/patch_ergogen.sh', ['lint:shell']],
    ['scripts/ci/probe.sh', ['lint:shell']],
    ['.agents/skills/a/run.sh', ['lint:shell']],
    ['.husky/pre-commit', ['lint:shell']],
    ['.husky/commit-msg', ['lint:shell']],
    ['scripts/ci/lint-shell.mts', ['lint:shell']],
    ['.shellcheckrc', ['lint:shell']],
  ])('runs the lint steps that read %s and says why', (path, steps) => {
    // Arrange
    const changes = [
      modified('src/features/preview/object.ts'),
      modified(path),
    ];
    const scoped = ['lint:md', 'lint:workflows', 'lint:security', 'lint:shell'];

    // Act
    const { stages, lines } = plan(...changes);

    // Assert
    expect(
      stages.map(({ name }) => name).filter((name) => scoped.includes(name))
    ).toEqual(steps);
    steps.forEach((step) =>
      expect(
        lines.filter((line) =>
          line.startsWith(`lint runs ${step}: ${path} changed, and `)
        )
      ).toHaveLength(1)
    );
  });

  it.each([
    ['src/gtag.d.ts', 'it is a declaration file'],
    ['scripts/ci/jsdom.d.ts', 'it is a declaration file'],
    ['tsconfig.json', 'the declaration check builds its projects from it'],
    [
      'tsconfig.tooling.json',
      'the declaration check builds its projects from it',
    ],
    ['scripts/ci/check-declarations.mts', 'it is the declaration check'],
    ['package.json', 'it sets the version and the settings of the tools'],
    ['pnpm-lock.yaml', 'pnpm reads it to install the tools'],
    ['.gitignore', 'the declaration check reads it'],
  ])(
    'runs the declaration check in full and says why when %s changes',
    (path, because) => {
      // Arrange
      const changes = [
        modified('src/features/preview/object.ts'),
        modified(path),
      ];

      // Act
      const { lines } = plan(...changes);

      // Assert
      expect(commandOf(changes, 'typecheck:declarations')).toEqual(
        full('typecheck:declarations')
      );
      expect(lines).toContainEqual(
        expect.stringContaining(
          `typecheck:declarations runs in full: ${path} changed, and ${because}`
        )
      );
    }
  );

  it.each([
    [
      'declares a global',
      'declare global {\n  interface Window {\n    gtag?: number;\n  }\n}\nexport {};\n',
    ],
    [
      'adds to a module',
      "export {};\ndeclare module 'react' {\n  interface Attributes {\n    probe?: string;\n  }\n}\n",
    ],
    ['has no import or export', 'interface Window {\n  gtag?: number;\n}\n'],
  ])(
    'runs the declaration check in full when a changed module %s',
    (_, text) => {
      // Arrange: TypeScript can report such a conflict in src/gtag.d.ts,
      // which tsc skips under skipLibCheck.
      const changes = [modified('src/features/preview/object.ts')];

      // Act
      const { stages, lines } = planStages(changes, () => text);

      // Assert
      expect(stages.map(({ name }) => name)).toContain(
        'typecheck:declarations'
      );
      expect(lines).toContainEqual(
        expect.stringMatching(
          /^typecheck:declarations runs in full: src\/features\/preview\/object\.ts changed, and .* conflict with a declaration file\.$/
        )
      );
    }
  );

  it('runs the declaration check in full when a module is gone, without reading it', () => {
    // Arrange
    const changes = [deleted('src/shared/lib/gone.ts')];
    const read = (path: string): string => {
      throw new Error(`read ${path}`);
    };

    // Act
    const { lines } = planStages(changes, read);

    // Assert
    expect(lines).toContain(
      'typecheck:declarations runs in full: src/shared/lib/gone.ts is gone, and it may have declared a global that a declaration file uses.'
    );
  });

  it.each([
    ['types', '/// <reference types="node" />'],
    ['lib', '/// <reference lib="webworker" />'],
    ['path', '/// <reference path="./globals.d.ts" />'],
    ['no-default-lib', '/// <reference no-default-lib="true" />'],
  ])(
    'runs the declaration check in full when a changed module has a triple-slash %s directive',
    (_, directive) => {
      // Arrange: the directive brings types into the program that can
      // conflict with src/gtag.d.ts, which tsc skips under skipLibCheck.
      const changes = [modified('src/features/preview/object.ts')];
      const text = `${directive}\r\nexport const value = 1;\r\n`;

      // Act
      const { lines } = planStages(changes, () => text);

      // Assert
      expect(lines).toContain(
        'typecheck:declarations runs in full: src/features/preview/object.ts changed, and it has a triple-slash directive, which changes the files, types or libraries of the program, where they can conflict with a declaration file.'
      );
    }
  );

  it.each([
    [
      'declared a global',
      'declare global {\n  interface Window {\n    probe?: number;\n  }\n}\nexport {};\n',
    ],
    [
      'added to a module',
      "export {};\ndeclare module 'react' {\n  interface Attributes {\n    probe?: string;\n  }\n}\n",
    ],
    ['had no import or export', 'interface Window {\n  probe?: number;\n}\n'],
    [
      'had a triple-slash directive',
      '/// <reference types="node" />\nexport const value = 1;\n',
    ],
  ])(
    'runs the declaration check in full when a modified module %s at the merge base',
    (_, before) => {
      // Arrange: a declaration file can use what the module declared, and
      // tsc skips the declaration file under skipLibCheck.
      const changes = [modified('src/features/preview/object.ts')];
      const read = (_path: string, at?: string) =>
        at === 'merge base' ? before : 'export const value = 1;\n';

      // Act
      const { stages, lines } = planStages(changes, read);

      // Assert
      expect(stages.map(({ name }) => name)).toContain(
        'typecheck:declarations'
      );
      expect(lines).toContainEqual(
        expect.stringMatching(
          /^typecheck:declarations runs in full: src\/features\/preview\/object\.ts changed, and at the merge base .*a declaration file may use.*\.$/
        )
      );
    }
  );

  it('runs the declaration check in full when Git cannot read a modified module at the merge base', () => {
    // Arrange: a clone can lack the objects of the merge base.
    const changes = [modified('src/features/preview/object.ts')];
    const read = (path: string, at?: string) => {
      if (at === 'merge base') throw new Error(`no ${path} at the merge base`);
      return 'export const value = 1;\n';
    };

    // Act
    const { lines } = planStages(changes, read);

    // Assert
    expect(lines).toContain(
      'typecheck:declarations runs in full: src/features/preview/object.ts changed, and Git cannot read it at the merge base, where it may have declared a global that a declaration file uses.'
    );
  });

  it('does not read an added module at the merge base, where it did not exist', () => {
    // Arrange
    const changes = [added('src/shared/lib/new.ts')];
    const read = (path: string, at?: string) => {
      if (at === 'merge base') throw new Error(`no ${path} at the merge base`);
      return 'export const value = 1;\n';
    };

    // Act
    const { stages } = planStages(changes, read);

    // Assert
    expect(stages.map(({ name }) => name)).not.toContain(
      'typecheck:declarations'
    );
  });

  it('passes no deleted file to a tool and runs every test after a deletion or a rename', () => {
    // Arrange: a rename is a deletion and an addition.
    const changes = [
      deleted('src/shared/lib/old.ts'),
      added('src/shared/lib/new.ts'),
      deleted('src/shared/lib/gone.ts'),
    ];

    // Act
    const { stages, lines } = plan(...changes);

    // Assert
    stages.forEach(({ command }) => {
      expect(command.join(' ')).not.toContain('old.ts');
      expect(command.join(' ')).not.toContain('gone.ts');
    });
    expect(commandOf(changes, 'format:check')).toEqual([
      ...['pnpm', 'exec', 'prettier', '--check', '--ignore-unknown'],
      './src/shared/lib/new.ts',
    ]);
    expect(lintStagesOf(...changes)).toEqual([
      eslintOn('./src/shared/lib/new.ts'),
      lintStep('knip'),
      lintStep('lint:budgets'),
    ]);
    expect(commandOf(changes, 'test:unit')).toEqual(full('test:unit'));
    expect(lines).toContain(
      'test:unit runs in full: src/shared/lib/old.ts is gone, and vitest related cannot find the tests that imported it.'
    );
  });

  it('skips Prettier and ESLint and runs every test when every changed file is gone', () => {
    // Arrange
    const changes = [deleted('src/shared/lib/gone.ts')];

    // Act
    const { stages, lines } = plan(...changes);

    // Assert
    expect(stages.map(({ name }) => name)).not.toContain('format:check');
    expect(lintStagesOf(...changes)).toEqual([
      lintStep('knip'),
      lintStep('lint:budgets'),
    ]);
    expect(commandOf(changes, 'test:unit')).toEqual(full('test:unit'));
    expect(lines).toEqual(
      expect.arrayContaining([
        'format:check does not run: every changed file is gone.',
        'lint does not run ESLint: every changed file is gone.',
      ])
    );
  });

  it.each([
    ['package.json', ['format:check', 'lint', 'test:unit']],
    ['pnpm-lock.yaml', ['format:check', 'lint', 'test:unit']],
    ['pnpm-workspace.yaml', ['format:check', 'lint', 'test:unit']],
    ['.prettierrc', ['format:check', 'test:unit']],
    ['.prettierignore', ['format:check', 'test:unit']],
    ['.gitignore', ['format:check', 'test:unit']],
    ['src/.editorconfig', ['format:check', 'test:unit']],
    ['eslint.config.mjs', ['lint', 'test:unit']],
    ['scripts/codemods/layout.mts', ['lint', 'test:unit']],
    ['vitest.config.mts', ['test:unit']],
    ['vite.config.mts', ['test:unit']],
    ['tsconfig.json', ['lint', 'test:unit']],
    ['src/setupTests.tsx', ['test:unit']],
    // `**` in a pattern also reaches a folder whose name starts with a dot.
    ['.agents/tool/package.json', ['format:check', 'lint', 'test:unit']],
    ['.github/.prettierrc', ['format:check', 'test:unit']],
  ])(
    'runs a stage in full and says why when %s changes',
    (path, fullStages) => {
      // Arrange
      const changes = [
        modified('src/features/preview/object.ts'),
        modified(path),
      ];

      // Act
      const { stages, lines } = plan(...changes);

      // Assert
      const inFull = stages
        .filter(
          ({ name, command }) =>
            name !== 'build-ergogen' &&
            !name.startsWith('typecheck') &&
            command.join(' ') === full(name).join(' ')
        )
        .map(({ name }) => name);
      expect(inFull).toEqual(fullStages);
      fullStages.forEach((name) =>
        expect(
          lines.filter((line) =>
            line.startsWith(`${name} runs in full: ${path} `)
          )
        ).toHaveLength(1)
      );
    }
  );

  it('runs every test when a changed file is a script that tests may run without importing it', () => {
    // Arrange
    const changes = [modified('scripts/ci/check-budgets.mts')];

    // Act
    const { lines } = plan(...changes);

    // Assert
    expect(commandOf(changes, 'test:unit')).toEqual(full('test:unit'));
    expect(commandOf(changes, 'typecheck:tooling')).toEqual(
      incremental('tooling')
    );
    expect(lines).toContain(
      'test:unit runs in full: scripts/ci/check-budgets.mts is neither a TypeScript module in src/ nor a test file, and a test can read a file or run a script without importing it, which vitest related does not follow.'
    );
  });

  it.each(['src/features/preview/object.test.ts', 'tests/validate.test.ts'])(
    'runs a changed test file %s through vitest related',
    (path) => {
      // Act
      const command = commandOf([modified(path)], 'test:unit');

      // Assert
      expect(command?.slice(0, 4)).toEqual([
        'pnpm',
        'exec',
        'vitest',
        'related',
      ]);
      expect(command?.at(-1)).toBe(`./${path}`);
    }
  );

  it.each([
    [
      'src/app/Ergogen.tsx',
      [
        'scripts/ga/ga-config.test.mjs',
        'scripts/ga/collect-event-parameters.test.mjs',
        'tests/import-graph.test.ts',
      ],
    ],
    [
      'src/app/App.tsx',
      [
        'scripts/ga/ga-config.test.mjs',
        'scripts/ga/collect-event-parameters.test.mjs',
        'tests/import-graph.test.ts',
        'tests/feature-map.test.ts',
      ],
    ],
  ])('runs the tests that read %s without importing it', (path, readers) => {
    // Arrange: vitest related follows imports, and these tests read the
    // module from disk.
    const changes = [modified(path)];

    // Act
    const { lines } = plan(...changes);

    // Assert
    expect(commandOf(changes, 'test:unit')).toEqual([
      ...['pnpm', 'exec', 'vitest', 'related', '--run', '--passWithNoTests'],
      '--reporter=default',
      `./${path}`,
      ...readers.map((test) => `./${test}`),
    ]);
    readers.forEach((test) => {
      expect(existsSync(join(projectRoot, test))).toBe(true);
      expect(
        testFilePatterns.some((pattern) => matchesGlob(test, pattern))
      ).toBe(true);
      expect(lines).toContain(
        `test:unit runs ${test}: it reads ${path} without importing it.`
      );
    });
  });

  it.each([
    'src/features/preview/object.test.ts',
    'src/app/App.test.tsx',
    'src/gtag.d.ts',
    'tests/validate.test.ts',
  ])(
    'runs no test that reads src/ for %s, which no such test reads',
    (path) => {
      // Act
      const command = commandOf([modified(path)], 'test:unit');

      // Assert
      expect(command?.slice(-2)).toEqual(['--reporter=default', `./${path}`]);
    }
  );
});

describe('the declaration check for the files of a repository', () => {
  const globalModule =
    'declare global {\n  interface Window {\n    probe?: number;\n  }\n}\nexport {};\n';

  /** Commits the file and makes the commit origin/main, as a fetch would. */
  const publishMainWith = (path: string, text: string) => {
    write(path, text);
    commit('main');
    git('update-ref', 'refs/remotes/origin/main', 'HEAD');
  };

  const runsDeclarationCheck = () => {
    const { base, changes } = listChanges(repository);
    const { stages } = planStages(changes, changedFileReader(repository, base));
    return stages.some(({ name }) => name === 'typecheck:declarations');
  };

  it('runs when a modified module no longer declares a global', () => {
    // Arrange
    publishMainWith('src/probe.ts', globalModule);
    write('src/probe.ts', 'export {};\n');

    // Act
    const runs = runsDeclarationCheck();

    // Assert
    expect(runs).toBe(true);
  });

  it('runs when a module with CRLF line endings no longer declares a global', () => {
    // Arrange
    publishMainWith('src/probe.ts', globalModule.replaceAll('\n', '\r\n'));
    write('src/probe.ts', 'export {};\r\n');

    // Act
    const runs = runsDeclarationCheck();

    // Assert
    expect(runs).toBe(true);
  });

  it('runs on a detached HEAD, as in CI, when a committed change removed a global', () => {
    // Arrange
    publishMainWith('src/probe.ts', globalModule);
    write('src/probe.ts', 'export {};\n');
    commit('work');
    git('checkout', '-q', '--detach');

    // Act
    const runs = runsDeclarationCheck();

    // Assert
    expect(runs).toBe(true);
  });

  it('runs when a module that declared a global is renamed', () => {
    // Arrange
    publishMainWith('src/probe.ts', globalModule);
    git('mv', 'src/probe.ts', 'src/renamed.ts');

    // Act
    const runs = runsDeclarationCheck();

    // Assert
    expect(runs).toBe(true);
  });

  it('does not run for a new module or a modified one that never declared a global', () => {
    // Arrange
    publishMainWith('src/plain.ts', 'export const value = 1;\n');
    write('src/plain.ts', 'export const value = 2;\n');
    write('src/new.ts', 'export const value = 3;\n');

    // Act
    const runs = runsDeclarationCheck();

    // Assert
    expect(runs).toBe(false);
  });
});

describe('the commands of validate:changed', () => {
  it('pass the flags of the scripts they stand for', () => {
    // Assert: the scoped Prettier command repeats --check and omits the cache.
    expect(scripts['format:check']).toBe(
      'prettier --check --cache --cache-location node_modules/.cache/prettier/check.json .'
    );
    expect(scripts['lint:js']).toBe('eslint --max-warnings 0 .');
    expect(scripts['test:unit']).toBe('vitest run');
  });

  it('append the incremental flags to type checks that run tsc from scratch', () => {
    // Assert: pnpm passes the flags to tsc, and every other run of these
    // scripts, such as pnpm typecheck and CI, keeps no build info.
    expect(scripts['typecheck:app']).toBe('tsc --project tsconfig.json');
    expect(scripts['typecheck:tooling']).toBe(
      'tsc --project tsconfig.tooling.json'
    );
  });

  it('know the files that the scoped steps read', () => {
    // Assert: scopedLintSteps and declarationCheckInputs list these files.
    expect(scripts['lint:md']).toBe('markdownlint "**/*.md" ".agents/**/*.md"');
    expect(scripts['lint:workflows']).toBe(
      'actionlint -shellcheck=shellcheck -pyflakes='
    );
    expect(scripts['lint:security']).toBe('zizmor --offline .github');
    expect(scripts['lint:shell']).toBe('node scripts/ci/lint-shell.mts');
    expect(scripts['typecheck:declarations']).toBe(
      'node scripts/ci/check-declarations.mts tsconfig.json tsconfig.tooling.json'
    );
  });

  it('know the test files and the setup file of vitest.config.mts', async () => {
    // Act
    const config = await vitestConfig({ command: 'serve', mode: 'test' });

    // Assert
    expect(config.test?.include).toEqual(testFilePatterns);
    expect(config.test?.setupFiles).toBe('./src/setupTests.tsx');
  });

  it('leave the tests that need a browser to pnpm test:browser', async () => {
    // Act
    const config = await vitestConfig({ command: 'serve', mode: 'test' });

    // Assert: a run without --mode browser matches none, so it starts none.
    expect(scripts['test:unit']).toBe('vitest run');
    expect(scripts['test:browser']).toBe('vitest run --mode browser');
    expect(config.test?.browser).toBeUndefined();
    expect(config.test?.exclude).toContain('src/**/*.browser.test.{ts,tsx}');
  });

  it('pass when vitest related finds no test for the changed files', () => {
    // Arrange: no test imports a declaration file. The run must not see the
    // variables of the Vitest run that holds this test.
    const command = commandOf([modified('src/gtag.d.ts')], 'test:unit')!;
    const outsideVitest = Object.fromEntries(
      Object.entries(process.env).filter(([name]) => !name.startsWith('VITEST'))
    );

    // Act
    const result = spawnSync(command[0], command.slice(1), {
      cwd: projectRoot,
      env: outsideVitest,
      encoding: 'utf8',
      timeout: 120_000,
    });

    // Assert
    expect(result.error).toBeUndefined();
    expect(result.status).toBe(0);
    expect(`${result.stdout}${result.stderr}`).toContain(
      'No affected test files found, exiting with code 0'
    );
  }, 120_000);
});
