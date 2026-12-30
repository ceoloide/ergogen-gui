// @vitest-environment node
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  defaultMaxParallel,
  parseMaxParallel,
  parseTimeout,
  passed,
  renderTable,
  runStages,
  selectStages,
  validationStages,
  type Stage,
} from '../scripts/ci/validate.mts';
import { defined } from './defined';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');

let directory: string;

beforeEach(() => {
  directory = mkdtempSync(join(tmpdir(), 'validate-test-'));
});

afterEach(() => {
  rmSync(directory, { recursive: true, force: true });
});

const file = (name: string) => join(directory, name);

/**
 * A stage that runs `script` in Node. The script can call `touch(name)`,
 * `print(text)` and `waitFor(name)`, which resolves once the file exists and
 * exits with 3 when it does not appear within 4 seconds.
 */
const stage = (name: string, script: string, after: string[] = []): Stage => ({
  name,
  command: [
    process.execPath,
    '-e',
    `
    const fs = require('node:fs');
    const path = require('node:path');
    const at = (name) => path.join(${JSON.stringify(directory)}, name);
    const touch = (name) => fs.writeFileSync(at(name), '');
    const print = (text) => process.stdout.write(text + '\\n');
    const waitFor = (name) => new Promise((done) => {
      const deadline = Date.now() + 4000;
      const poll = () => {
        if (fs.existsSync(at(name))) done();
        else if (Date.now() > deadline) process.exit(3);
        else setTimeout(poll, 10);
      };
      poll();
    });
    (async () => { ${script} })();
    `,
  ],
  after,
});

/** Runs the stages and keeps what the runner writes. */
async function run(
  stages: Stage[],
  stop?: AbortSignal,
  maxParallel?: number,
  options: { compact?: boolean; timeoutMilliseconds?: number } = {}
) {
  let output = '';
  const result = await runStages(stages, {
    ...options,
    write: (text) => {
      output += text;
    },
    stop,
    maxParallel,
  });
  return { result, output };
}

/** The stages in the order the runner started them. */
const startOrder = (output: string) =>
  [...output.matchAll(/^\[validate\] (\S+) started$/gm)].map(
    ([, name]) => name
  );

/** The most stages that the runner had running at once. */
function mostRunningAtOnce(output: string) {
  let running = 0;
  let most = 0;
  for (const [, event] of output.matchAll(
    /^\[validate\] \S+ (started|passed|FAILED)/gm
  )) {
    running += event === 'started' ? 1 : -1;
    most = Math.max(most, running);
  }
  return most;
}

const resultOf = ({ result }: Awaited<ReturnType<typeof run>>, name: string) =>
  result.stages.find((stage) => stage.name === name)?.result;

const isRunning = (pid: number) => {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
};

/** Waits until `check` holds, for at most 4 seconds. */
async function eventually(check: () => boolean) {
  const deadline = Date.now() + 4000;
  while (!check() && Date.now() < deadline) {
    await new Promise((done) => setTimeout(done, 20));
  }
  return check();
}

describe('the stages of pnpm validate', () => {
  it('run every check of the old chain with the same command, and the bundle check', () => {
    // Arrange: before the runner, pnpm validate ran "pnpm validate:fast &&
    // pnpm build", and pnpm validate:fast ran "pnpm format:check && pnpm lint
    // && pnpm typecheck && pnpm test:unit". test:unit and build ran
    // build-ergogen first, as pretest:unit and prebuild.
    const { scripts } = JSON.parse(
      readFileSync(join(projectRoot, 'package.json'), 'utf8')
    ) as { scripts: Record<string, string> };
    const runner = 'node scripts/ci/validate.mts';
    const stagesOf = (script: string) => {
      const command = defined(scripts[script], `the script ${script}`);
      expect(command.startsWith(runner)).toBe(true);
      const names = command.slice(runner.length).split(' ');
      return selectStages(validationStages, names.filter(Boolean));
    };

    // Act
    const validate = stagesOf('validate');
    const fast = stagesOf('validate:fast');

    // Assert
    expect(validate.map(({ command }) => command.join(' '))).toEqual([
      'pnpm run build-ergogen',
      'pnpm run format:check',
      'pnpm run lint',
      'pnpm run typecheck:app',
      'pnpm run typecheck:tooling',
      'pnpm run typecheck:declarations',
      'pnpm run test:unit',
      'pnpm run build',
      'pnpm run check:bundle',
    ]);
    expect(fast.map(({ name }) => name)).toEqual([
      'build-ergogen',
      'format:check',
      'lint',
      'typecheck:app',
      'typecheck:tooling',
      'typecheck:declarations',
      'test:unit',
    ]);
    expect(scripts.precommit).toBe('pnpm validate:fast');
    expect(scripts.typecheck).toBe(
      'node scripts/ci/validate.mts typecheck:app typecheck:tooling typecheck:declarations'
    );
    expect(scripts['typecheck:app']).toBe('tsc --project tsconfig.json');
  });

  it('make a stage wait for the stage that writes what it reads', () => {
    // Act
    const after = Object.fromEntries(
      validationStages.map(({ name, after }) => [name, after])
    );

    // Assert
    expect(after).toEqual({
      'build-ergogen': [],
      'format:check': [],
      lint: ['build-ergogen'],
      'typecheck:app': [],
      'typecheck:tooling': [],
      'typecheck:declarations': [],
      'test:unit': ['build-ergogen'],
      build: ['build-ergogen'],
      'check:bundle': ['build'],
    });
  });

  it('reject a name that is not a stage', () => {
    // Act
    const select = () => selectStages(validationStages, ['lint', 'tests']);

    // Assert
    expect(select).toThrow(/Unknown stage "tests"/);
  });

  it('fail the runner from the command line on an invalid VALIDATE_MAX_PARALLEL before any stage starts', () => {
    // Act
    const result = spawnSync(
      process.execPath,
      [join(projectRoot, 'scripts/ci/validate.mts')],
      {
        encoding: 'utf8',
        env: { ...process.env, VALIDATE_MAX_PARALLEL: '0' },
      }
    );

    // Assert
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain(
      'VALIDATE_MAX_PARALLEL must be a whole number from 1 to 64, such as 2, not "0".'
    );
    expect(result.stdout).not.toContain('started');
  });

  it('fail the runner from the command line on an unknown stage', () => {
    // Act
    const result = spawnSync(
      process.execPath,
      [join(projectRoot, 'scripts/ci/validate.mts'), 'tests'],
      { encoding: 'utf8' }
    );

    // Assert
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain('Unknown stage "tests"');
  });
});

describe('parseMaxParallel', () => {
  it('gives no number when VALIDATE_MAX_PARALLEL is unset or empty', () => {
    // Act and assert
    expect(parseMaxParallel(undefined)).toBeUndefined();
    expect(parseMaxParallel('')).toBeUndefined();
  });

  it('reads a whole number from 1 to 64', () => {
    // Act and assert
    expect(parseMaxParallel('1')).toBe(1);
    expect(parseMaxParallel('2')).toBe(2);
    expect(parseMaxParallel('64')).toBe(64);
  });

  it.each(['0', '-1', '1.5', '2e0', ' 2', 'two', '65', '9'.repeat(20)])(
    'rejects %j',
    (value) => {
      // Act
      const parse = () => parseMaxParallel(value);

      // Assert
      expect(parse).toThrow(
        `VALIDATE_MAX_PARALLEL must be a whole number from 1 to 64, such as 2, not "${value}".`
      );
    }
  );
});

describe('parseTimeout', () => {
  it('reads seconds from 1 to 7200 as milliseconds, and 15 minutes by default', () => {
    // Act and assert
    expect(parseTimeout('1')).toBe(1000);
    expect(parseTimeout('7200')).toBe(7_200_000);
    expect(parseTimeout(undefined)).toBe(900_000);
    expect(parseTimeout('')).toBe(900_000);
  });

  it.each(['0', '-1', '1.5', '7201', 'ten'])('rejects %j', (value) => {
    // Act
    const parse = () => parseTimeout(value);

    // Assert
    expect(parse).toThrow(
      `VALIDATE_TIMEOUT_SECONDS must be a whole number from 1 to 7200, such as 900, not "${value}".`
    );
  });
});

describe('defaultMaxParallel', () => {
  const gibibyte = 1024 ** 3;

  it.each([
    { cores: 4, memory: 64, stages: 4, limit: 'the cores' },
    { cores: 16, memory: 5, stages: 2, limit: 'the memory' },
    { cores: 1, memory: 0.5, stages: 1, limit: 'the minimum' },
  ])(
    'runs $stages at once on $cores cores with $memory GiB, from $limit',
    ({ cores, memory, stages }) => {
      // Act
      const count = defaultMaxParallel(cores, memory * gibibyte);

      // Assert
      expect(count).toBe(stages);
    }
  );
});

describe('runStages', () => {
  it('starts every ready stage at once without a limit', async () => {
    // Arrange: each stage passes only if both others are running.
    const stages = ['a', 'b', 'c'].map((name, _, names) =>
      stage(
        name,
        `touch('${name}'); ${names
          .filter((other) => other !== name)
          .map((other) => `await waitFor('${other}');`)
          .join(' ')}`
      )
    );

    // Act
    const outcome = await run(stages);

    // Assert
    expect(passed(outcome.result)).toBe(true);
    expect(mostRunningAtOnce(outcome.output)).toBe(3);
  });

  it('runs at most maxParallel stages at once, starting ready stages in their order', async () => {
    // Arrange: a runs long, so b, c and d share the second slot.
    const stages = [
      stage('a', 'await new Promise((done) => setTimeout(done, 500));'),
      stage('b', 'await new Promise((done) => setTimeout(done, 50));'),
      stage('c', 'await new Promise((done) => setTimeout(done, 50));'),
      stage('d', 'await new Promise((done) => setTimeout(done, 50));'),
    ];

    // Act
    const outcome = await run(stages, undefined, 2);

    // Assert
    expect(passed(outcome.result)).toBe(true);
    expect(startOrder(outcome.output)).toEqual(['a', 'b', 'c', 'd']);
    expect(mostRunningAtOnce(outcome.output)).toBe(2);
  });

  it('starts the next ready stage in order when a slot frees', async () => {
    // Arrange: unit waits for engine, so the slot that lint frees goes to
    // format, and unit takes the slot that engine frees. Engine ends only
    // after format has run, so a runner that kept lint's slot for unit
    // would never start format, and engine would time out.
    const stages = [
      stage('engine', "await waitFor('format'); touch('engine');"),
      stage('lint', ''),
      stage('unit', "if (!fs.existsSync(at('engine'))) process.exit(1);", [
        'engine',
      ]),
      stage('format', "touch('format');"),
    ];

    // Act
    const outcome = await run(stages, undefined, 2);

    // Assert
    expect(passed(outcome.result)).toBe(true);
    expect(startOrder(outcome.output)).toEqual([
      'engine',
      'lint',
      'format',
      'unit',
    ]);
    expect(mostRunningAtOnce(outcome.output)).toBe(2);
  });

  it('rejects a maxParallel below 1 before any stage starts', async () => {
    // Arrange
    const stages = [stage('a', "touch('a');")];

    // Act
    const running = run(stages, undefined, 0);

    // Assert
    await expect(running).rejects.toThrow('maxParallel must be at least 1');
    expect(existsSync(file('a'))).toBe(false);
  });

  it('starts stages that wait for nothing at the same time', async () => {
    // Arrange: each stage passes only if the other is running.
    const stages = [
      stage('a', "touch('a'); await waitFor('b');"),
      stage('b', "touch('b'); await waitFor('a');"),
    ];

    // Act
    const outcome = await run(stages);

    // Assert
    expect(resultOf(outcome, 'a')).toBe('passed');
    expect(resultOf(outcome, 'b')).toBe('passed');
    expect(passed(outcome.result)).toBe(true);
  });

  it('starts a stage after the stages it waits for have passed', async () => {
    // Arrange
    const stages = [
      stage(
        'engine',
        "await new Promise((done) => setTimeout(done, 200)); touch('engine');"
      ),
      stage('unit', "if (!fs.existsSync(at('engine'))) process.exit(1);", [
        'engine',
      ]),
    ];

    // Act
    const outcome = await run(stages);

    // Assert
    expect(resultOf(outcome, 'unit')).toBe('passed');
  });

  it('does not start a stage that waits for a failed stage', async () => {
    // Arrange
    const stages = [
      stage('engine', 'process.exit(1);'),
      stage('unit', "touch('unit');", ['engine']),
      stage('build', "touch('build');", ['unit']),
    ];

    // Act
    const outcome = await run(stages);

    // Assert
    expect(resultOf(outcome, 'engine')).toBe('failed');
    expect(resultOf(outcome, 'unit')).toBe('not run');
    expect(resultOf(outcome, 'build')).toBe('not run');
    expect(existsSync(file('unit'))).toBe(false);
    expect(existsSync(file('build'))).toBe(false);
    expect(passed(outcome.result)).toBe(false);
    expect(outcome.output).toContain(
      '| unit | | | NOT RUN, engine did not pass |'
    );
  });

  it('reports every failed stage, also when a later stage passes', async () => {
    // Arrange
    const stages = [
      stage('format', "print('format error'); process.exit(1);"),
      stage('lint', "print('lint error'); process.exit(2);"),
      stage('build', 'await new Promise((done) => setTimeout(done, 300));'),
    ];

    // Act
    const outcome = await run(stages);

    // Assert
    expect(resultOf(outcome, 'format')).toBe('failed');
    expect(resultOf(outcome, 'lint')).toBe('failed');
    expect(resultOf(outcome, 'build')).toBe('passed');
    expect(passed(outcome.result)).toBe(false);
    expect(outcome.output).toContain('format error');
    expect(outcome.output).toContain('lint error');
    expect(outcome.output).toContain('| format |');
    expect(outcome.output).toMatch(
      /\| lint \| [\d.]+ \| [\d.]+ \| FAILED, exit code 2 \|/
    );
    expect(outcome.output).toContain('| Total | |');
    expect(outcome.output).toMatch(/\| Total \| \| [\d.]+ \| FAILED \|\n$/);
  });

  it('fails a stage that a signal ends', async () => {
    // Arrange
    const stages = [stage('unit', "process.kill(process.pid, 'SIGKILL');")];

    // Act
    const outcome = await run(stages);

    // Assert
    expect(resultOf(outcome, 'unit')).toBe('failed');
    expect(passed(outcome.result)).toBe(false);
    expect(outcome.output).toContain('killed by SIGKILL');
  });

  it('fails a stage whose command cannot start', async () => {
    // Arrange
    const stages: Stage[] = [
      { name: 'lint', command: [file('missing-program')], after: [] },
    ];

    // Act
    const outcome = await run(stages);

    // Assert
    expect(resultOf(outcome, 'lint')).toBe('failed');
    expect(outcome.output).toContain('could not start');
  });

  it('prints the whole output of each stage together', async () => {
    // Arrange: b prints between the two lines of a.
    const stages = [
      stage('a', "print('a1'); touch('a1'); await waitFor('b1'); print('a2');"),
      stage('b', "await waitFor('a1'); print('b1'); touch('b1');"),
    ];

    // Act
    const { output } = await run(stages);

    // Assert
    expect(output).toMatch(/\[validate\] a passed after [\d.]+ s\na1\na2\n/);
    expect(output).toMatch(/\[validate\] b passed after [\d.]+ s\nb1\n/);
  });

  it('ends what a failed stage left running', async () => {
    // Arrange: the stage starts a process that does not hold its output.
    const stages = [
      stage(
        'unit',
        `
        const { spawn } = require('node:child_process');
        const child = spawn(process.execPath, ['-e', 'setInterval(() => {}, 1000)'], { stdio: 'ignore' });
        fs.writeFileSync(at('pid'), String(child.pid));
        process.exit(1);
        `
      ),
    ];

    // Act
    const outcome = await run(stages);
    const pid = Number(readFileSync(file('pid'), 'utf8'));

    // Assert
    expect(resultOf(outcome, 'unit')).toBe('failed');
    expect(await eventually(() => !isRunning(pid))).toBe(true);
  });

  /**
   * A stage that starts a process that shares its output, writes that
   * process's id to the file pid, and then runs `end`. The process lives 30
   * seconds, longer than a test may take, and then ends by itself.
   */
  const stageThatLeavesItsOutputOpen = (end: string) =>
    stage(
      'unit',
      `
      const { spawn } = require('node:child_process');
      const child = spawn(process.execPath, ['-e', 'setTimeout(() => {}, 30000)'], { stdio: 'inherit' });
      fs.writeFileSync(at('pid'), String(child.pid));
      ${end}
      `
    );

  it('ends a process that a failed stage left holding its output', async () => {
    // Arrange
    const stages = [stageThatLeavesItsOutputOpen('process.exit(1);')];

    // Act
    const outcome = await run(stages);
    const pid = Number(readFileSync(file('pid'), 'utf8'));

    // Assert
    expect(resultOf(outcome, 'unit')).toBe('failed');
    expect(outcome.output).toContain('FAILED, exit code 1');
    expect(await eventually(() => !isRunning(pid))).toBe(true);
  });

  it('ends a process that holds the output of a stage that a signal killed', async () => {
    // Arrange
    const stages = [
      stageThatLeavesItsOutputOpen("process.kill(process.pid, 'SIGKILL');"),
    ];

    // Act
    const outcome = await run(stages);
    const pid = Number(readFileSync(file('pid'), 'utf8'));

    // Assert
    expect(resultOf(outcome, 'unit')).toBe('failed');
    expect(outcome.output).toContain('FAILED, killed by SIGKILL');
    expect(await eventually(() => !isRunning(pid))).toBe(true);
  });

  it('fails a stopped run, also when every stage exits with 0', async () => {
    // Arrange: the stage passes when the runner ends it.
    const stages = [
      stage(
        'unit',
        "process.on('SIGTERM', () => process.exit(0)); touch('ready'); setInterval(() => {}, 1000);"
      ),
    ];
    const stop = new AbortController();

    // Act
    const running = run(stages, stop.signal);
    expect(await eventually(() => existsSync(file('ready')))).toBe(true);
    stop.abort();
    const outcome = await running;

    // Assert
    expect(resultOf(outcome, 'unit')).toBe('passed');
    expect(outcome.result.stopped).toBe(true);
    expect(passed(outcome.result)).toBe(false);
    expect(outcome.output).toMatch(/\| Total \| \| [\d.]+ \| FAILED \|\n$/);
  });

  it('stops every running stage and its processes when the run is stopped', async () => {
    // Arrange
    const stages = [
      stage(
        'unit',
        `
        const { spawn } = require('node:child_process');
        const child = spawn(process.execPath, ['-e', 'setInterval(() => {}, 1000)'], { stdio: 'inherit' });
        fs.writeFileSync(at('pid'), String(child.pid));
        setInterval(() => {}, 1000);
        `
      ),
      stage('build', "touch('build');", ['unit']),
    ];
    const stop = new AbortController();

    // Act
    const running = run(stages, stop.signal);
    expect(await eventually(() => existsSync(file('pid')))).toBe(true);
    stop.abort();
    const outcome = await running;
    const pid = Number(readFileSync(file('pid'), 'utf8'));

    // Assert
    expect(outcome.result.stopped).toBe(true);
    expect(resultOf(outcome, 'unit')).toBe('failed');
    expect(resultOf(outcome, 'build')).toBe('not run');
    expect(existsSync(file('build'))).toBe(false);
    expect(await eventually(() => !isRunning(pid))).toBe(true);
  });

  it('reports a stage that runs too long as TIMEOUT, ends its processes and runs the others', async () => {
    // Arrange: unit starts a process that shares its output.
    const stages = [
      stageThatLeavesItsOutputOpen(
        "print('still working'); setInterval(() => {}, 1000);"
      ),
      stage('build', "touch('build');", ['unit']),
      stage('lint', 'process.exit(1);'),
      stage('format', ''),
    ];

    // Act
    const outcome = await run(stages, undefined, undefined, {
      timeoutMilliseconds: 1500,
    });
    const pid = Number(readFileSync(file('pid'), 'utf8'));

    // Assert
    expect(resultOf(outcome, 'unit')).toBe('timed out');
    expect(resultOf(outcome, 'build')).toBe('not run');
    expect(resultOf(outcome, 'lint')).toBe('failed');
    expect(resultOf(outcome, 'format')).toBe('passed');
    expect(passed(outcome.result)).toBe(false);
    expect(outcome.output).toContain('still working');
    expect(outcome.output).toMatch(
      /\| unit \| [\d.]+ \| [\d.]+ \| TIMEOUT, ran longer than 1\.5 s \|/
    );
    expect(outcome.output).toMatch(
      /\| lint \| [\d.]+ \| [\d.]+ \| FAILED, exit code 1 \|/
    );
    expect(await eventually(() => !isRunning(pid))).toBe(true);
  });

  it('kills a stage that timed out and ignores SIGTERM, with its processes', async () => {
    // Arrange: a process in a group of its own also holds the output open.
    const ignoring =
      "process.on('SIGTERM', () => {}); setTimeout(() => {}, 30000);";
    const stages = [
      stage(
        'unit',
        `
        const { spawn } = require('node:child_process');
        const start = (options) =>
          spawn(process.execPath, ['-e', ${JSON.stringify(ignoring)}], { stdio: 'inherit', ...options });
        const child = start({});
        const outside = start({ detached: true });
        fs.writeFileSync(at('outside'), String(outside.pid));
        fs.writeFileSync(at('pid'), String(child.pid));
        ${ignoring}
        `
      ),
    ];

    // Act
    const outcome = await run(stages, undefined, undefined, {
      timeoutMilliseconds: 1500,
    });
    const pid = Number(readFileSync(file('pid'), 'utf8'));
    process.kill(Number(readFileSync(file('outside'), 'utf8')), 'SIGKILL');

    // Assert
    expect(resultOf(outcome, 'unit')).toBe('timed out');
    expect(await eventually(() => !isRunning(pid))).toBe(true);
  }, 20_000);

  it('rejects a stage that waits for a stage after it', async () => {
    // Arrange
    const stages = [stage('unit', '', ['engine']), stage('engine', '')];

    // Act
    const running = run(stages);

    // Assert
    await expect(running).rejects.toThrow('unit waits for engine');
  });
});

describe('compact output', () => {
  /** A stage that prints the lines and exits with the code. */
  const printing = (name: string, lines: string[], code: number) =>
    stage(
      name,
      `print(${JSON.stringify(lines.join('\n'))}); process.exitCode = ${code};`
    );
  const numbered = (word: string, count: number) =>
    Array.from({ length: count }, (_, index) => `${word} ${index + 1}`);
  const runCompact = (...stages: Stage[]) =>
    run(stages, undefined, undefined, { compact: true });

  it('leaves out what a passed stage printed and keeps a short failure whole', async () => {
    // Act
    const { output } = await runCompact(
      printing('format', ['all good'], 0),
      printing('lint', ['one problem', 'and its fix'], 1)
    );

    // Assert
    expect(output).not.toContain('all good');
    expect(output).toMatch(/\[validate\] format passed after/);
    expect(output).toContain('one problem\nand its fix\n');
    expect(output).not.toContain('left out');
  });

  it.each([
    ['tsc', 'src/a.ts(1,15): error TS2322: Type.'],
    ['ESLint', '  3:5  error  Unexpected any  no-explicit-any'],
    ['Prettier', '[warn] src/a.ts'],
    ['markdownlint', 'README.md:3 error MD012/no-multiple-blanks Blank'],
    ['actionlint', '.github/workflows/ci.yaml:3:5: unexpected key [syntax]'],
    ['zizmor', 'error[unpinned-uses]: unpinned action reference'],
    ['ShellCheck', 'In patch/a.sh line 2:'],
    ['Knip', 'Unused exports (1)'],
    ['Vitest', ' FAIL  src/a.test.ts > adds'],
    ['Vitest in color', '\u001b[41m FAIL \u001b[49m src/a.test.ts > adds'],
    ['a nested run', '[validate] lint:js FAILED, exit code 1 after 2.0 s'],
    ['any other tool', 'The build failed.'],
  ])('keeps 40 lines around the first diagnostic of %s', async (_, line) => {
    // Arrange
    const lines = [...numbered('before', 60), line, ...numbered('after', 60)];

    // Act
    const { output } = await runCompact(printing('unit', lines, 1));

    // Assert
    const kept = output.split('\n').filter((text) => lines.includes(text));
    expect(kept).toEqual(lines.slice(55, 95));
    expect(output).toContain('--compact left out 55 lines');
    expect(output).toContain('--compact left out 26 lines');
  });

  it('prefers a reported failure over a passing test that prints an error', async () => {
    // Arrange
    const lines = [
      'error noise',
      ...numbered('passed', 60),
      ' FAIL  src/a.test.ts > adds',
      ...numbered('detail', 10),
    ];

    // Act
    const { output } = await runCompact(printing('unit', lines, 1));

    // Assert
    expect(output).not.toContain('error noise');
    expect(output).toContain(' FAIL  src/a.test.ts > adds');
    expect(output).toContain('detail 10\n');
  });

  it('keeps the last 40 lines of a stage that timed out without a diagnostic', async () => {
    // Arrange
    const lines = numbered('step', 100);
    const hanging = stage(
      'unit',
      `print(${JSON.stringify(lines.join('\n'))}); setInterval(() => {}, 1000);`
    );

    // Act
    const { output } = await run([hanging], undefined, undefined, {
      compact: true,
      timeoutMilliseconds: 1500,
    });

    // Assert
    expect(output).toContain('[validate] unit TIMEOUT');
    expect(output.split('\n').filter((text) => lines.includes(text))).toEqual(
      lines.slice(60)
    );
  });
});

describe('renderTable', () => {
  it('lists each stage with its start, time and result, then the total', () => {
    // Act
    const table = renderTable({
      stages: [
        {
          name: 'lint',
          result: 'passed',
          startMilliseconds: 0,
          milliseconds: 12_340,
        },
        {
          name: 'unit',
          result: 'failed',
          reason: 'exit code 1',
          startMilliseconds: 600,
          milliseconds: 41_000,
        },
        { name: 'build', result: 'not run', reason: 'unit did not pass' },
      ],
      milliseconds: 41_600,
      stopped: false,
    });

    // Assert
    expect(table).toBe(
      [
        '| Stage | Start | Seconds | Result |',
        '| ----- | ----: | ------: | ------ |',
        '| lint | 0.0 | 12.3 | passed |',
        '| unit | 0.6 | 41.0 | FAILED, exit code 1 |',
        '| build | | | NOT RUN, unit did not pass |',
        '| Total | | 41.6 | FAILED |',
        '',
      ].join('\n')
    );
  });
});
