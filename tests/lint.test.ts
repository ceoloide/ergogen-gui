// @vitest-environment node
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { lintSteps } from '../scripts/ci/lint.mts';
import { defined } from './defined';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const { scripts } = JSON.parse(
  readFileSync(join(projectRoot, 'package.json'), 'utf8')
) as { scripts: Record<string, string> };

let bin: string;

beforeEach(() => {
  bin = mkdtempSync(join(tmpdir(), 'lint-test-'));
});

afterEach(() => {
  rmSync(bin, { recursive: true, force: true });
});

/**
 * Runs `pnpm lint` with a stand-in for each tool, which prints its command
 * line and exits with the status that `failing` gives for it, or else with 0.
 */
function lintWith(
  failing: Record<string, number>,
  environment: NodeJS.ProcessEnv = {}
) {
  const exits = Object.entries(failing).map(
    ([line, status]) => `[ "$*" = "${line}" ] && exit ${status}`
  );
  for (const [program] of lintSteps.map(({ command }) => command)) {
    writeFileSync(
      join(bin, program),
      [
        '#!/bin/sh',
        `set -- ${program} "$@"`,
        'echo "ran $*"',
        ...exits,
        'exit 0',
        '',
      ].join('\n'),
      { mode: 0o755 }
    );
  }
  return spawnSync(
    process.execPath,
    [join(projectRoot, 'scripts/ci/lint.mts')],
    {
      cwd: projectRoot,
      // CI selects the command of knip, so the stand-ins see the value that
      // `lintSteps` was read with here, unless a test sets another.
      env: {
        PATH: `${bin}:/usr/bin:/bin`,
        CI: process.env.CI,
        ...environment,
      },
      encoding: 'utf8',
    }
  );
}

const commandLines = lintSteps.map(({ command }) => command.join(' '));
const ranLines = (output: string) =>
  [...output.matchAll(/^ran (.*)$/gm)].map(([, line]) => line);

describe('the steps of pnpm lint', () => {
  it('are the seven checks', () => {
    // Assert
    expect(scripts.lint).toBe('node scripts/ci/lint.mts');
    expect(lintSteps.map(({ name }) => name)).toEqual([
      'lint:md',
      'lint:js',
      'knip',
      'lint:workflows',
      'lint:security',
      'lint:shell',
      'lint:budgets',
    ]);
  });

  it.each(lintSteps.filter(({ name }) => name !== 'knip'))(
    'run the same command as pnpm $name',
    ({ name, command }) => {
      // Arrange: no argument of these scripts holds a space, so the words of
      // the script without their quotes are the arguments.
      const script = defined(scripts[name], `the script ${name}`);

      // Act
      const words = script.split(' ').map((word) => word.replaceAll('"', ''));

      // Assert
      expect(words).toEqual([...command]);
    }
  );

  it('have no script for knip, so pnpm knip runs the program', () => {
    // Assert: pnpm runs the program knip when no script has its name.
    expect(scripts.knip).toBeUndefined();
  });
});

describe('pnpm lint', () => {
  it('runs every check and passes when all of them pass', () => {
    // Act
    const result = lintWith({});

    // Assert
    expect(result.status).toBe(0);
    expect(ranLines(result.stdout).sort()).toEqual([...commandLines].sort());
  });

  it.each(lintSteps)(
    'fails when only $name fails, and still runs every other check',
    ({ name, command }) => {
      // Act
      const result = lintWith({ [command.join(' ')]: 7 });

      // Assert
      expect(result.status).toBe(1);
      expect(result.stdout).toContain(`${name} FAILED, exit code 7`);
      expect(ranLines(result.stdout).sort()).toEqual([...commandLines].sort());
    }
  );

  it.each([
    {
      where: 'outside CI',
      CI: '',
      knip: 'knip --cache --cache-location node_modules/.cache/knip',
    },
    { where: 'in CI', CI: 'true', knip: 'knip' },
  ])(
    'runs the knip command for a run $where, and never caches ESLint',
    ({ CI, knip }) => {
      // Act
      const result = lintWith({}, { CI });

      // Assert
      const ran = ranLines(result.stdout);
      expect(ran.filter((line) => line?.startsWith('knip'))).toEqual([knip]);
      expect(ran.filter((line) => line?.startsWith('eslint'))).toEqual([
        'eslint --max-warnings 0 .',
      ]);
    }
  );

  it.each(['2', '4'])('benchmarks ESLint with %s workers in CI', (workers) => {
    const result = lintWith({}, { CI: 'true', ESLINT_WORKERS: workers });

    expect(ranLines(result.stdout)).toContain(
      `eslint --max-warnings 0 . --concurrency=${workers}`
    );
  });

  it('fails before it runs a check when VALIDATE_MAX_PARALLEL is invalid', () => {
    // Act
    const result = lintWith({}, { VALIDATE_MAX_PARALLEL: '0' });

    // Assert
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain('VALIDATE_MAX_PARALLEL must be');
    expect(result.stdout).toBe('');
  });

  it('runs one check at a time, in order, when VALIDATE_MAX_PARALLEL is 1', () => {
    // Act
    const result = lintWith({}, { VALIDATE_MAX_PARALLEL: '1' });

    // Assert
    expect(ranLines(result.stdout)).toEqual(commandLines);
  });
});
