// Runs the checks of `pnpm lint` at the same time:
//
//   node scripts/ci/lint.mts
//
// `lintSteps` is the one list of these checks. `pnpm lint` runs all of it, and
// scripts/ci/validate-changed.mts runs the checks that the changed files need.
// Each check starts its tool directly, without a pnpm process of its own.
// pnpm puts node_modules/.bin on the PATH, so start this script through
// `pnpm lint`. `pnpm <name>` runs one check alone, and tests/lint.test.ts fails
// when a script of package.json with that name runs another command.
//
// No check writes a file that another check reads. scripts/ci/validate.mts
// runs the checks, prints the output of each when it ends, and says how
// VALIDATE_MAX_PARALLEL limits the checks that run at once. Every check runs,
// also when another one fails, and the exit status is 0 only when all passed.
import { availableParallelism } from 'node:os';
import { pathToFileURL } from 'node:url';
import {
  parseMaxParallel,
  passed,
  runStages,
  type Stage,
} from './validate.mts';

// Outside CI, knip reuses what it read from a file until the size or the
// modification time of the file changes, or a file of src/ is added or removed.
// So it can miss that a setting in knip.jsonc changed, or that a module outside
// src/ which the file imports is gone. `rm -rf node_modules/.cache/knip` clears
// the cache. CI keeps none. ESLint never has one, because its rules that read
// types can report an error in a file that did not change.
const knipCommand = process.env.CI
  ? (['knip'] as const)
  : ([
      'knip',
      '--cache',
      '--cache-location',
      'node_modules/.cache/knip',
    ] as const);

/** The checks of `pnpm lint`. */
export const lintSteps = [
  {
    name: 'lint:md',
    command: ['markdownlint', '**/*.md', '.agents/**/*.md'],
    after: [],
  },
  {
    name: 'lint:js',
    command: ['eslint', '--max-warnings', '0', '.'],
    after: [],
  },
  { name: 'knip', command: knipCommand, after: [] },
  {
    name: 'lint:workflows',
    command: ['actionlint', '-shellcheck=shellcheck', '-pyflakes='],
    after: [],
  },
  {
    name: 'lint:security',
    command: ['zizmor', '--offline', '.github'],
    after: [],
  },
  {
    name: 'lint:shell',
    command: ['node', 'scripts/ci/lint-shell.mts'],
    after: [],
  },
  {
    name: 'lint:budgets',
    command: ['node', 'scripts/ci/check-budgets.mts'],
    after: [],
  },
] as const satisfies readonly Stage[];

export type LintStepName = (typeof lintSteps)[number]['name'];

async function main() {
  const maxParallel = parseMaxParallel(process.env.VALIDATE_MAX_PARALLEL);
  // Only the full lint run participates. validate:changed reads lintSteps directly.
  const workers = process.env.ESLINT_WORKERS;
  const steps = lintSteps.map((step): Stage => {
    if (step.name !== 'lint:js' || !process.env.CI || !workers) return step;
    const command: Stage['command'] = step.command;
    console.log(
      `ESLint benchmark: ${workers} on ${availableParallelism()} CPUs`
    );
    if (command.includes('--cache') || (workers !== '2' && workers !== '4')) {
      return step;
    }
    return { ...step, command: [...command, `--concurrency=${workers}`] };
  });
  const run = await runStages(steps, { maxParallel });
  process.exitCode = passed(run) ? 0 : 1;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) await main();
