// Runs the stages of `pnpm validate:fast` on the files that differ from
// origin/main, for a faster answer while you work:
//
//   node scripts/ci/validate-changed.mts [--compact]
//
// The changed files are the files of the working tree that differ from the
// merge base of HEAD and origin/main. They hold the commits since the merge
// base, the staged and unstaged changes, and the untracked files that Git does
// not ignore. A renamed file counts as a deleted file and an added file. The
// command compares with the local origin/main and fails with exit status 2
// when origin/main or the merge base is missing. When no file changed, it says
// so and passes. --compact, VALIDATE_MAX_PARALLEL and VALIDATE_TIMEOUT_SECONDS
// work as they do for `scripts/ci/validate.mts`.
//
// A run that passed stores a hash of what it checked, which `fingerprint`
// lists, in node_modules/.cache/validate-changed.json. The next run with the
// same hash passes at once, for example after `git add` or `git commit`. A run
// stores nothing when the hash changed while it ran. When the environment
// variable CI is set, the script neither reads nor writes the file.
//
// scripts/ci/validate.mts runs the stages. They have the names and the order
// of the stages of `pnpm validate:fast`, except that each check of `pnpm lint`
// is a stage of its own when lint does not run in full:
//
// - build-ergogen runs as in `pnpm validate:fast`.
// - format:check runs Prettier on the changed files that exist.
// - lint runs ESLint on the changed files that exist, and knip and
//   lint:budgets on the whole repository. `scopedLintSteps` lists the files
//   that each other step of `lintSteps` in scripts/ci/lint.mts reads. Such a
//   step runs when one of its files changed and is skipped otherwise.
// - typecheck:app and typecheck:tooling run in full, because a change in one
//   file can break the types of every file that uses it. Each passes
//   --incremental to tsc with a build info file in node_modules/.cache/tsc,
//   so tsc reuses the results of the last run for the files that did not
//   change. The scripts of package.json, and so CI, always check from scratch.
// - typecheck:declarations runs when a change can alter its result, as
//   `declarationCheckInputs` and `touchesGlobalScope` say, and is skipped
//   otherwise.
// - test:unit runs `vitest related` on the changed files, which runs the test
//   files that import them, directly or through other modules. It adds each
//   test of `sourceReadingTests` that reads a changed module of src/ from
//   disk instead of importing it.
//
// Every scoped or skipped stage assumes that the merge base passes
// `pnpm validate:fast`. A stage runs in full when a changed file can change
// its result for files that did not change. `fullRunTriggers` lists these
// files for each tool, from what the tool reads for every file it checks.
// vitest related follows only imports, and a test can also read a file, list
// the files that Git lists, or run a script. So test:unit also runs in full
// when a file was deleted, because no import leads to a file that is gone,
// and when a changed file is neither a TypeScript module in src/ nor a test
// file.
//
// Some ESLint rules for src/ read types, such as no-floating-promises. A
// changed type can break such a rule in a file that did not change, which
// this command and lint-staged do not lint. `pnpm lint` in CI lints every file
// and catches it.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  lstatSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  readlinkSync,
  renameSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, matchesGlob } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import ts from 'typescript';
import { isShellScript } from './lint-shell.mts';
import { lintSteps, type LintStepName } from './lint.mts';
import {
  passed,
  readLimits,
  runStages,
  validationStages,
  type Stage,
} from './validate.mts';

export interface ChangedFile {
  /** From the root of the repository, with forward slashes. */
  path: string;
  status: 'added' | 'modified' | 'deleted';
}

/** origin/main or the merge base is missing, so nothing can be compared. */
export class ComparisonError extends Error {}

/** The merge base with origin/main and the files that differ from it. */
export interface Comparison {
  base: string;
  changes: ChangedFile[];
}

/** Compares the working tree, or throws a `ComparisonError`. */
export function listChanges(directory: string): Comparison {
  const git = (...args: string[]) =>
    execFileSync('git', args, {
      cwd: directory,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
  try {
    git('rev-parse', '--verify', '--quiet', 'origin/main^{commit}');
  } catch {
    throw new ComparisonError(
      'origin/main does not exist in this clone, so there is nothing to compare with. Run `git fetch origin main`, or run `pnpm validate:fast`.'
    );
  }
  let base: string;
  try {
    base = git('merge-base', 'HEAD', 'origin/main').trim();
  } catch {
    throw new ComparisonError(
      'HEAD and origin/main have no merge base, so there is nothing to compare with. Run `pnpm validate:fast`.'
    );
  }

  const changes = new Map<string, ChangedFile['status']>();
  // Without a second commit, git diff compares the commit with the working
  // tree, so it holds the commits, the staged and the unstaged changes.
  const diff = git('diff', '--name-status', '--no-renames', '-z', base)
    .split('\0')
    .filter((field) => field !== '');
  for (let index = 0; index < diff.length; index += 2) {
    const [status, path] = [diff[index], diff[index + 1]];
    if (path === undefined) {
      throw new Error(`git diff gave the status ${status} without a path.`);
    }
    changes.set(
      path,
      status === 'A' ? 'added' : status === 'D' ? 'deleted' : 'modified'
    );
  }
  const untracked = git('ls-files', '--others', '--exclude-standard', '-z')
    .split('\0')
    .filter((path) => path !== '');
  // A file removed from the index but still on disk is both deleted and
  // untracked. It exists, so the checks read it.
  for (const path of untracked) {
    changes.set(path, changes.has(path) ? 'modified' : 'added');
  }

  return {
    base,
    changes: [...changes]
      .map(([path, status]) => ({ path, status }))
      .sort((a, b) => (a.path < b.path ? -1 : 1)),
  };
}

/**
 * The files that Git ignores and a check still reads: the environment files of
 * Vite, and declaration files, which TypeScript includes by folder. Git walks
 * every root entry that it gets, so it gets all but node_modules, where
 * node_modules/.modules.yaml stands for the packages.
 */
function ignoredInputs(directory: string): string[] {
  const roots = readdirSync(directory).filter(
    (name) => name !== '.git' && name !== 'node_modules'
  );
  if (roots.length === 0) return [];
  return execFileSync(
    'git',
    [
      ...['--literal-pathspecs', 'ls-files', '--others', '--ignored'],
      ...['--exclude-standard', '-z', '--', ...roots],
    ],
    { cwd: directory, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }
  )
    .split('\0')
    .filter(
      (path) =>
        /(^|\/)\.env[^/]*$|\.d\.[cm]?ts$/.test(path) &&
        !path.includes('node_modules/')
    )
    .sort();
}

/**
 * The type, the executable bit and the content of a file as one string, or
 * undefined for what is neither a file nor a link, such as a nested
 * repository.
 */
function fileState(path: string): string | undefined {
  const stats = lstatSync(path, { throwIfNoEntry: false });
  if (!stats) return 'missing';
  if (stats.isSymbolicLink()) return `link ${readlinkSync(path)}`;
  if (!stats.isFile()) return undefined;
  const mode = stats.mode & 0o100 ? 'executable' : 'file';
  return `${mode} ${createHash('sha256').update(readFileSync(path)).digest('hex')}`;
}

/**
 * A hash of what decides the result of a run: the merge base, the path, mode
 * and content of each changed file, the ignored files that a check reads, the
 * lockfile, the installed packages, the version of Node and ERGOGEN_VERSION.
 * It reads the working tree and not the index, so staging or committing a file
 * keeps the hash. Undefined when a changed path has no content to hash.
 */
export function fingerprint(
  directory: string,
  { base, changes }: Comparison
): string | undefined {
  const paths = [
    ...changes.map(({ path }) => path),
    ...ignoredInputs(directory),
    'pnpm-lock.yaml',
    'node_modules/.modules.yaml',
  ];
  const files = paths.map((path) => [path, fileState(join(directory, path))]);
  if (files.some(([, state]) => state === undefined)) return undefined;
  const inputs = [
    base,
    changes,
    files,
    process.version,
    process.env.ERGOGEN_VERSION ?? '',
  ];
  return createHash('sha256').update(JSON.stringify(inputs)).digest('hex');
}

const passedRunCache = 'node_modules/.cache/validate-changed.json';

/** The fingerprint of the last run that passed, if the file holds one. */
function readPassedRun(directory: string): string | undefined {
  try {
    const stored: unknown = JSON.parse(
      readFileSync(join(directory, passedRunCache), 'utf8')
    );
    const { fingerprint } = stored as { fingerprint?: unknown };
    return typeof fingerprint === 'string' ? fingerprint : undefined;
  } catch {
    // A missing or damaged file only means that the checks run.
    return undefined;
  }
}

function storePassedRun(directory: string, fingerprint: string) {
  const path = join(directory, passedRunCache);
  mkdirSync(dirname(path), { recursive: true });
  const temporary = `${path}.${process.pid}.tmp`;
  writeFileSync(temporary, `${JSON.stringify({ fingerprint })}\n`);
  renameSync(temporary, path);
}

/** A changed file that makes a stage or a step run, and why. */
interface Trigger {
  /** A glob matched against the path with `matches`, or a test of the path. */
  pattern: string | ((path: string) => boolean);
  because: string;
}

const withoutLeadingDots = (path: string) => path.replace(/(^|\/)\./g, '$1');

/**
 * Whether a trigger's pattern matches the path. In `path.matchesGlob`, `*`
 * and `**` skip a name that starts with a dot, such as .agents, so the path
 * and the pattern are also compared without the leading dot of each name.
 * That can only add matches, and a match only makes a stage or a step run.
 */
const matches = (path: string, pattern: string) =>
  matchesGlob(path, pattern) ||
  matchesGlob(withoutLeadingDots(path), withoutLeadingDots(pattern));

/** Why the first changed file that matches a trigger makes it run. */
function firstTrigger(
  changes: readonly ChangedFile[],
  triggers: readonly Trigger[]
): string | undefined {
  for (const { path } of changes) {
    const trigger = triggers.find(({ pattern }) =>
      typeof pattern === 'string' ? matches(path, pattern) : pattern(path)
    );
    if (trigger) return `${path} changed, and ${trigger.because}`;
  }
  return undefined;
}

// pnpm reads these files to choose the version of each tool and of every
// package that the tools load. Prettier also reads the "prettier" key of a
// package.json in the folder of a file or above it.
const packageFiles: readonly Trigger[] = [
  {
    pattern: '**/package.json',
    because: 'it sets the version and the settings of the tools',
  },
  ...['pnpm-lock.yaml', 'pnpm-workspace.yaml', '.npmrc'].map((pattern) => ({
    pattern,
    because: 'pnpm reads it to install the tools',
  })),
];

const fullRunTriggers = {
  'format:check': [
    ...packageFiles,
    ...['**/.prettierrc*', '**/prettier.config.*', '**/.editorconfig'].map(
      (pattern) => ({
        pattern,
        because:
          'Prettier reads it for every file in its folder and the folders below',
      })
    ),
    ...['.prettierignore', '.gitignore'].map((pattern) => ({
      pattern,
      because: 'Prettier reads it to choose the files it checks',
    })),
  ],
  // ESLint 9 reads no ignore file. Its ignores are in eslint.config.mjs.
  lint: [
    ...packageFiles,
    {
      pattern: 'eslint.config.*',
      because: 'ESLint reads it for every file',
    },
    {
      pattern: 'scripts/eslint/**',
      because: 'eslint.config.mjs loads custom rules from it for every file',
    },
    {
      pattern: 'scripts/codemods/layout.mts',
      because:
        'the ESLint rule ergogen/feature-imports reads the order of the features from it',
    },
    {
      pattern: 'tsconfig.json',
      because: 'the ESLint rules that read types use it for every file in src',
    },
  ],
  'test:unit': [
    ...packageFiles,
    {
      pattern: 'vitest.config.*',
      because: 'Vitest reads it for every test',
    },
    {
      pattern: 'src/setupTests.tsx',
      because: 'every test runs it first',
    },
  ],
} satisfies Record<string, readonly Trigger[]>;

const ciTools: Trigger = {
  pattern: 'scripts/install-ci-tools.sh',
  because: 'it installs actionlint, ShellCheck and zizmor',
};

/**
 * The steps of `lintSteps` that read only some files. Each runs when a changed
 * file is one of its files, and is skipped otherwise. A step that is not listed
 * always runs in full, such as knip, which follows the imports of every module,
 * or lint:budgets, which counts patterns in every source file.
 */
const scopedLintSteps: Readonly<
  Partial<Record<LintStepName, readonly Trigger[]>>
> = {
  'lint:md': [
    { pattern: '**/*.md', because: 'markdownlint checks it' },
    {
      pattern: '**/.markdownlint*',
      because: 'markdownlint reads it for every file',
    },
  ],
  'lint:workflows': [
    {
      pattern: '.github/**',
      because: 'actionlint checks the workflows and reads .github',
    },
    ciTools,
  ],
  'lint:security': [
    { pattern: '.github/**', because: 'zizmor checks .github' },
    { pattern: '**/zizmor.*', because: 'zizmor reads its configuration' },
    ciTools,
  ],
  'lint:shell': [
    { pattern: isShellScript, because: 'ShellCheck checks it' },
    {
      pattern: 'scripts/ci/lint-shell.mts',
      because: 'it chooses the files that ShellCheck checks',
    },
    { pattern: '**/.shellcheckrc', because: 'ShellCheck reads it' },
    ciTools,
  ],
};

/**
 * The files that typecheck:declarations reads besides the modules of its two
 * projects: our declaration files, the projects, the declarations of the
 * dependencies, the script itself, and the ignore file that decides which
 * declaration files are ours.
 */
const declarationCheckInputs: readonly Trigger[] = [
  ...packageFiles,
  {
    pattern: '**/*.d.{ts,mts,cts}',
    because:
      'it is a declaration file, which only the declaration check checks',
  },
  {
    pattern: '**/tsconfig*.json',
    because: 'the declaration check builds its projects from it',
  },
  {
    pattern: 'scripts/ci/check-declarations.mts',
    because: 'it is the declaration check',
  },
  {
    pattern: '**/.gitignore',
    because: 'the declaration check reads it to find our declaration files',
  },
];

/**
 * Reads a changed file that exists in the working tree, or a modified file
 * as it was at the merge base. A read at the merge base throws when Git
 * cannot read the file there.
 */
type ReadChangedFile = (
  path: string,
  at: 'working tree' | 'merge base'
) => string;

/** Reads the changed files of the repository in `directory`. */
export const changedFileReader =
  (directory: string, base: string): ReadChangedFile =>
  (path, at) =>
    at === 'working tree'
      ? readFileSync(join(directory, path), 'utf8')
      : execFileSync('git', ['cat-file', 'blob', `${base}:${path}`], {
          cwd: directory,
          encoding: 'utf8',
          stdio: ['ignore', 'pipe', 'pipe'],
        });

/** How a module reaches beyond itself into the program. */
type GlobalReach = 'augmentation' | 'script' | 'directive';

// TypeScript 6 ignores this directive and leaves it out of the parsed file.
const noDefaultLib = /^\/\/\/\s*<reference\s+no-default-lib\s*=\s*(["'])true\1/;

function globalReach(path: string, text: string): GlobalReach | undefined {
  const file = ts.createSourceFile(path, text, ts.ScriptTarget.Latest);
  const addsToAModule = file.statements.some(
    (statement) =>
      ts.isModuleDeclaration(statement) &&
      (ts.isStringLiteral(statement.name) ||
        (statement.flags & ts.NodeFlags.GlobalAugmentation) !== 0)
  );
  if (addsToAModule) return 'augmentation';
  if (!ts.isExternalModule(file) && file.statements.length > 0) return 'script';
  const hasDirective =
    file.referencedFiles.length > 0 ||
    file.typeReferenceDirectives.length > 0 ||
    file.libReferenceDirectives.length > 0 ||
    (ts.getLeadingCommentRanges(text, 0) ?? []).some(({ pos, end }) =>
      noDefaultLib.test(text.slice(pos, end))
    );
  return hasDirective ? 'directive' : undefined;
}

const conflictNow: Record<GlobalReach, string> = {
  augmentation:
    'it declares a global or adds to a module, which can conflict with a declaration file',
  script:
    'with no import or export its names are global, where they can conflict with a declaration file',
  directive:
    'it has a triple-slash directive, which changes the files, types or libraries of the program, where they can conflict with a declaration file',
};

const usedAtMergeBase: Record<GlobalReach, string> = {
  augmentation:
    'at the merge base it declared a global or added to a module, which a declaration file may use',
  script:
    'at the merge base it had no import or export, so a declaration file may use its global names',
  directive:
    'at the merge base it had a triple-slash directive, and a declaration file may use the files, types or libraries that it brought in',
};

/**
 * Why a changed module can break one of our declaration files, if it can.
 * Our declaration files declare globals and add to modules such as react.
 * A module can conflict with them when it adds to the global scope or to a
 * module, or when a triple-slash directive changes the files, types or
 * libraries of the program, and TypeScript can report that conflict in our
 * declaration file, which tsc skips under skipLibCheck. A file adds to the
 * global scope when it has statements but no import or export, and adds to a
 * module with `declare global` or `declare module 'name'`. Our declaration
 * files can also use what a module declared or brought in, so a module that
 * did so at the merge base, or that is gone, may leave them a missing name.
 * A modified module that Git cannot read at the merge base counts as one that
 * did so.
 */
function touchesGlobalScope(
  changes: readonly ChangedFile[],
  read: ReadChangedFile
): string | undefined {
  for (const { path, status } of changes) {
    if (!matches(path, '**/*.{ts,tsx,mts,cts,js,jsx,mjs,cjs}')) continue;
    if (status === 'deleted') {
      return `${path} is gone, and it may have declared a global that a declaration file uses`;
    }
    const now = globalReach(path, read(path, 'working tree'));
    if (now) return `${path} changed, and ${conflictNow[now]}`;
    if (status === 'added') continue;
    let before: string;
    try {
      before = read(path, 'merge base');
    } catch {
      return `${path} changed, and Git cannot read it at the merge base, where it may have declared a global that a declaration file uses`;
    }
    const then = globalReach(path, before);
    if (then) return `${path} changed, and ${usedAtMergeBase[then]}`;
  }
  return undefined;
}

/** The `include` of vitest.config.mts: the files that Vitest runs. */
export const testFilePatterns = [
  'src/**/*.test.{ts,tsx}',
  'tests/**/*.test.ts',
  'scripts/**/*.test.mjs',
];

/** A TypeScript module in src/, which vitest related can trace. */
const isSourceModule = (path: string) => matchesGlob(path, 'src/**/*.{ts,tsx}');

/**
 * The tests that read modules of src/ from disk instead of importing them,
 * so vitest related cannot find them. Each runs with the related tests when
 * a changed file is one that it reads. Nothing in a test or in the imports
 * says which files it reads, so this list names them.
 */
const sourceReadingTests: readonly {
  test: string;
  reads: (path: string) => boolean;
}[] = [
  // collectEventParameters reads each module of src/ that is neither a test
  // nor a declaration file, for the parameters of analytics events.
  // tests/import-graph.test.ts reads the same modules, for their imports.
  ...[
    'scripts/ga/ga-config.test.mjs',
    'scripts/ga/collect-event-parameters.test.mjs',
    'tests/import-graph.test.ts',
  ].map((test) => ({
    test,
    reads: (path: string) =>
      isSourceModule(path) &&
      !matchesGlob(path, 'src/**/*.test.{ts,tsx}') &&
      !path.endsWith('.d.ts'),
  })),
  // It reads the routes of src/app/App.tsx for the feature map.
  {
    test: 'tests/feature-map.test.ts',
    reads: (path) => path === 'src/app/App.tsx',
  },
];

/**
 * Where tsc keeps the results of typecheck:app and typecheck:tooling between
 * runs. Git ignores node_modules, so the build info files stay untracked.
 */
const typeScriptCache = 'node_modules/.cache/tsc';

export interface Plan {
  /** In the order of `pnpm validate:fast`. */
  stages: Stage[];
  /** What each stage of `pnpm validate:fast` checks in this run, and why. */
  lines: string[];
}

const validationStage = (name: string) =>
  validationStages.find((stage) => stage.name === name)!;

const changedFiles = (count: number) =>
  count === 1 ? '1 changed file' : `${count} changed files`;

/** A path that no tool reads as an option. */
const argument = (path: string) => `./${path}`;

/** Joins names as English does: "a", "a and b", "a, b and c". */
const listOf = (names: readonly string[]) =>
  names.length <= 1
    ? names.join('')
    : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;

/**
 * The steps of `lintSteps` that check these changes, as stages, and what runs
 * and what is skipped. ESLint checks the files that exist, and does not run
 * without one. A step of `scopedLintSteps` runs only when one of its files
 * changed. Every other step runs in full.
 */
function lintPlan(
  changes: readonly ChangedFile[],
  files: readonly string[]
): Plan {
  const { after } = validationStage('lint');
  const stages: Stage[] = [];
  const inFull: string[] = [];
  const skipped: string[] = [];
  const triggeredLines: string[] = [];
  for (const { name, command } of lintSteps) {
    const inputs = scopedLintSteps[name];
    if (name === 'lint:js') {
      if (files.length === 0) continue;
      // The files replace the "." of `pnpm lint:js`. --no-warn-ignored skips a
      // file that ESLint ignores or has no configuration for, as `eslint .`
      // does.
      const [eslint, ...args] = command;
      stages.push({
        name,
        command: [
          eslint,
          ...args.filter((part) => part !== '.'),
          '--no-warn-ignored',
          ...files.map(argument),
        ],
        after,
      });
    } else if (inputs === undefined) {
      stages.push({ name, command, after });
      inFull.push(name);
    } else {
      const reason = firstTrigger(changes, inputs);
      if (reason) {
        stages.push({ name, command, after });
        triggeredLines.push(`lint runs ${name}: ${reason}.`);
      } else skipped.push(name);
    }
  }
  const lines = [
    files.length > 0
      ? `lint runs ESLint on ${changedFiles(files.length)}.`
      : 'lint does not run ESLint: every changed file is gone.',
    ...(inFull.length > 0
      ? [`lint runs ${listOf(inFull)} in full: they read the whole project.`]
      : []),
    ...triggeredLines,
    ...(skipped.length > 0
      ? [
          `lint skips ${listOf(skipped)}: no changed file is one that they read.`,
        ]
      : []),
  ];
  return { stages, lines };
}

/**
 * The stages that check these changes. `read` reads a changed module, now or
 * at the merge base, for the declaration check.
 */
export function planStages(
  changes: readonly ChangedFile[],
  read: ReadChangedFile
): Plan {
  const plan: Plan = { stages: [validationStage('build-ergogen')], lines: [] };
  const runInFull = (name: string, reason: string) => {
    plan.stages.push(validationStage(name));
    plan.lines.push(`${name} runs in full: ${reason}.`);
  };
  const runOnChanges = (
    name: string,
    command: Stage['command'],
    line: string
  ) => {
    plan.stages.push({ ...validationStage(name), command });
    plan.lines.push(line);
  };
  const triggered = (triggers: readonly Trigger[]) =>
    firstTrigger(changes, triggers);
  const present = changes
    .filter(({ status }) => status !== 'deleted')
    .map(({ path }) => path);

  const format = triggered(fullRunTriggers['format:check']);
  if (format) runInFull('format:check', format);
  else if (present.length === 0) {
    plan.lines.push('format:check does not run: every changed file is gone.');
  } else {
    // The flags of `pnpm format:check`. --ignore-unknown skips a file that
    // Prettier cannot parse, as `prettier --check .` does.
    runOnChanges(
      'format:check',
      [
        'pnpm',
        ...['exec', 'prettier', '--check', '--ignore-unknown'],
        ...present.map(argument),
      ],
      `format:check runs Prettier on ${changedFiles(present.length)}.`
    );
  }

  const lint = triggered(fullRunTriggers.lint);
  if (lint) runInFull('lint', lint);
  else {
    const { stages, lines } = lintPlan(changes, present);
    plan.stages.push(...stages);
    plan.lines.push(...lines);
  }

  for (const project of ['app', 'tooling']) {
    const name = `typecheck:${project}`;
    plan.stages.push({
      ...validationStage(name),
      command: [
        'pnpm',
        ...['run', name, '--incremental', '--tsBuildInfoFile'],
        `${typeScriptCache}/${project}.tsbuildinfo`,
      ],
    });
  }
  plan.lines.push(
    `typecheck:app and typecheck:tooling run in full: a change in one file can break the types of every file that uses it. They reuse the results of their last run in ${typeScriptCache}.`
  );
  const declarations =
    triggered(declarationCheckInputs) ?? touchesGlobalScope(changes, read);
  if (declarations) runInFull('typecheck:declarations', declarations);
  else {
    plan.lines.push(
      'typecheck:declarations does not run: no changed file is a declaration file or one of its inputs, and no changed module has a triple-slash directive or adds to the global scope or to a module, now or at the merge base.'
    );
  }

  const deleted = changes.find(({ status }) => status === 'deleted');
  // Here a match scopes the stage, so `matchesGlob` keeps skipping a name that
  // starts with a dot. A file it does not match runs every test.
  const untraced = present.find(
    (path) =>
      !isSourceModule(path) &&
      !testFilePatterns.some((pattern) => matchesGlob(path, pattern))
  );
  const tests = triggered(fullRunTriggers['test:unit']);
  if (tests) runInFull('test:unit', tests);
  else if (deleted) {
    runInFull(
      'test:unit',
      `${deleted.path} is gone, and vitest related cannot find the tests that imported it`
    );
  } else if (untraced) {
    runInFull(
      'test:unit',
      `${untraced} is neither a TypeScript module in src/ nor a test file, and a test can read a file or run a script without importing it, which vitest related does not follow`
    );
  } else {
    const readers = sourceReadingTests.flatMap(({ test, reads }) => {
      const path = present.find(reads);
      return path ? [{ test, path }] : [];
    });
    // --reporter=default leaves the JUnit report of the last full run in
    // place.
    runOnChanges(
      'test:unit',
      [
        'pnpm',
        ...['exec', 'vitest', 'related', '--run', '--passWithNoTests'],
        '--reporter=default',
        ...present.map(argument),
        ...readers.map(({ test }) => argument(test)),
      ],
      `test:unit runs the tests that import ${changedFiles(present.length)}.`
    );
    plan.lines.push(
      ...readers.map(
        ({ test, path }) =>
          `test:unit runs ${test}: it reads ${path} without importing it.`
      )
    );
  }

  return plan;
}

async function main() {
  const { values } = parseArgs({ options: { compact: { type: 'boolean' } } });
  const limits = readLimits();
  const directory = process.cwd();
  const print = (text: string) =>
    process.stdout.write(`[validate:changed] ${text}\n`);
  let comparison: Comparison;
  try {
    comparison = listChanges(directory);
  } catch (error) {
    if (!(error instanceof ComparisonError)) throw error;
    process.stderr.write(`[validate:changed] ${error.message}\n`);
    process.exitCode = 2;
    return;
  }
  const { base, changes } = comparison;
  const since = `the merge base ${base.slice(0, 12)} with origin/main`;
  if (changes.length === 0) {
    print(`No file differs from ${since}, so there is nothing to check.`);
    return;
  }

  // Taken before the plan reads a file, so that an edit from here on makes it
  // differ from the fingerprint after the run.
  const before = process.env.CI
    ? undefined
    : fingerprint(directory, comparison);
  if (before !== undefined && before === readPassedRun(directory)) {
    print(
      `${changedFiles(changes.length)} since ${since} passed in an earlier run, and nothing changed since. Delete ${passedRunCache} to run the checks again.`
    );
    return;
  }

  print(`${changedFiles(changes.length)} since ${since}:`);
  changes.forEach(({ path, status }) => print(`  ${status} ${path}`));
  const plan = planStages(changes, changedFileReader(directory, base));
  plan.lines.forEach(print);
  print(
    'A pull request still runs every check in full. Run pnpm precommit to run them all here.'
  );
  const run = await runStages(plan.stages, { ...limits, ...values });
  process.exitCode = passed(run) ? 0 : 1;
  if (!passed(run) || before === undefined) return;
  if (fingerprint(directory, listChanges(directory)) === before) {
    storePassedRun(directory, before);
  } else {
    print(
      'A file changed during the run, so the next run checks everything again.'
    );
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) await main();
