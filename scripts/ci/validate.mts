// Runs the stages of validation, the independent ones at the same time:
//
//   node scripts/ci/validate.mts [--compact] [stage...]
//
// Without stage names it runs every stage, as `pnpm validate` does. With stage
// names it runs those stages and the stages they wait for. At most N stages
// run at once, and a stage that is ready waits for a free slot; ready stages
// start in their listed order. The environment variable VALIDATE_MAX_PARALLEL
// sets N, and `defaultMaxParallel` chooses it from the cores and the available
// memory of the machine otherwise. Each stage runs `pnpm run <stage>`. The runner keeps the output of each stage and prints it
// whole when the stage ends, so the output of two stages never mixes. Then it
// prints a table of start times, durations and results. The exit status is 0
// only when every stage passed and nothing stopped the run. A stage that a
// signal ends has failed, and a stage that waits for a stage that did not pass
// does not run.
//
// With --compact, the runner leaves out the output of a stage that passed, and
// prints at most 40 lines of any other, around its first diagnostic.
//
// A stage that runs longer than VALIDATE_TIMEOUT_SECONDS, or 15 minutes, is
// ended, and its result is TIMEOUT instead of FAILED.
//
// Stages run at the same time only when no stage writes a file that another
// stage reads or writes. strace showed these files for each stage:
//
// - build-ergogen replaces node_modules/.ergogen-engine and deletes
//   node_modules/.vite when the engine is out of date. test:unit and build
//   load the engine, and lint reads its package.json, so the three wait for
//   build-ergogen. test:unit and build also run build-ergogen first, as
//   pretest:unit and prebuild, and then find the engine up to date, so two
//   copies never replace the folder at once.
// - test:unit writes reports/unit.xml and node_modules/.vite/vitest, build
//   writes dist, and lint writes node_modules/.cache/jiti. Only check:bundle
//   reads one of them, dist, so it waits for build.
// - Vite and Vitest load their configuration through a temporary file next to
//   it, named *.timestamp-<time>-<random>.mjs. Prettier and ESLint skip those
//   files without opening them, and the TypeScript projects do not include
//   them.
// - Every stage writes pnpm's lock files and Node's compile cache. Both are
//   made for processes that run at the same time.
//
// Each stage runs in its own process group. When a stage's process exits, the
// runner sends SIGTERM to that group, so nothing the stage started keeps
// running or keeps the stage's output open. A stage that reaches its timeout
// gets SIGTERM in the same way, and SIGKILL 5 seconds later if it still runs.
// When the runner gets SIGINT or SIGTERM, it sends SIGTERM to the group of
// every running stage, waits for each stage to end and fails.
import { spawn, type ChildProcess } from 'node:child_process';
import { availableParallelism } from 'node:os';
import { pathToFileURL } from 'node:url';
import { parseArgs, stripVTControlCharacters } from 'node:util';

export interface Stage {
  name: string;
  /** The program and its arguments. */
  command: readonly [program: string, ...args: string[]];
  /** Stages that must pass before this one starts. Each comes earlier. */
  after: readonly string[];
}

const pnpmRun = (name: string, after: readonly string[] = []): Stage => ({
  name,
  command: ['pnpm', 'run', name],
  after,
});

/** The stages of `pnpm validate`. */
export const validationStages: readonly Stage[] = [
  pnpmRun('build-ergogen'),
  pnpmRun('format:check'),
  pnpmRun('lint', ['build-ergogen']),
  pnpmRun('typecheck:app'),
  pnpmRun('typecheck:tooling'),
  pnpmRun('typecheck:declarations'),
  pnpmRun('test:unit', ['build-ergogen']),
  pnpmRun('build', ['build-ergogen']),
  pnpmRun('check:bundle', ['build']),
];

interface Timing {
  /** From the start of the run. */
  startMilliseconds: number;
  milliseconds: number;
}

export type StageRun = { name: string } & (
  | ({ result: 'passed' } & Timing)
  | ({ result: 'failed' | 'timed out'; reason: string } & Timing)
  | { result: 'not run'; reason: string }
);

export interface ValidationRun {
  /** In the order of the stages. */
  stages: StageRun[];
  /** From the start of the run to the end of the last stage. */
  milliseconds: number;
  /** True when a signal or the stop option ended the run early. */
  stopped: boolean;
}

export const passed = (run: ValidationRun) =>
  !run.stopped && run.stages.every((stage) => stage.result === 'passed');

/** The named stages and the stages they wait for, in their order. */
export function selectStages(
  stages: readonly Stage[],
  names: readonly string[]
): Stage[] {
  if (names.length === 0) return [...stages];
  const byName = new Map(stages.map((stage) => [stage.name, stage]));
  const selected = new Set<string>();
  const select = (name: string) => {
    const stage = byName.get(name);
    if (!stage) {
      throw new Error(
        `Unknown stage "${name}". The stages are ${[...byName.keys()].join(', ')}.`
      );
    }
    if (selected.has(name)) return;
    selected.add(name);
    stage.after.forEach(select);
  };
  names.forEach(select);
  return stages.filter((stage) => selected.has(stage.name));
}

/** Reads a whole number from 1 to `most`. Undefined when unset or empty. */
function parseCount(
  name: string,
  value: string | undefined,
  most: number,
  example: number
): number | undefined {
  if (value === undefined || value === '') return undefined;
  const count = /^\d+$/.test(value) ? Number(value) : Number.NaN;
  if (!(count >= 1 && count <= most)) {
    throw new Error(
      `${name} must be a whole number from 1 to ${most}, such as ${example}, not "${value}".`
    );
  }
  return count;
}

/**
 * The most stages that may run at once, read from VALIDATE_MAX_PARALLEL.
 * Undefined when the variable is unset or empty.
 */
export const parseMaxParallel = (value: string | undefined) =>
  parseCount('VALIDATE_MAX_PARALLEL', value, 64, 2);

/**
 * How long a stage may run, in milliseconds, read from
 * VALIDATE_TIMEOUT_SECONDS. The default leaves time for every unit test on a
 * small machine. The longest is 2 hours.
 */
export const parseTimeout = (value: string | undefined) =>
  1000 * (parseCount('VALIDATE_TIMEOUT_SECONDS', value, 7200, 900) ?? 900);

const memoryPerStage = 2 * 1024 ** 3;

/**
 * The most stages to run at once without VALIDATE_MAX_PARALLEL: one for each
 * core and for each 2 GiB of available memory, whichever is fewer, and at
 * least one.
 */
export const defaultMaxParallel = (cores: number, availableMemory: number) =>
  Math.max(1, Math.min(cores, Math.floor(availableMemory / memoryPerStage)));

/** The limits of a run from the command line. */
export const readLimits = () => ({
  maxParallel:
    parseMaxParallel(process.env.VALIDATE_MAX_PARALLEL) ??
    defaultMaxParallel(availableParallelism(), process.availableMemory()),
  timeoutMilliseconds: parseTimeout(process.env.VALIDATE_TIMEOUT_SECONDS),
});

const seconds = (milliseconds: number) => (milliseconds / 1000).toFixed(1);

const describe = (stage: StageRun) => {
  switch (stage.result) {
    case 'passed':
      return 'passed';
    case 'failed':
      return `FAILED, ${stage.reason}`;
    case 'timed out':
      return `TIMEOUT, ${stage.reason}`;
    case 'not run':
      return `NOT RUN, ${stage.reason}`;
  }
};

export function renderTable(run: ValidationRun): string {
  const rows = run.stages.map((stage) =>
    stage.result === 'not run'
      ? `| ${stage.name} | | | ${describe(stage)} |`
      : `| ${stage.name} | ${seconds(stage.startMilliseconds)} | ${seconds(stage.milliseconds)} | ${describe(stage)} |`
  );
  const result = passed(run) ? 'passed' : 'FAILED';
  return [
    '| Stage | Start | Seconds | Result |',
    '| ----- | ----: | ------: | ------ |',
    ...rows,
    `| Total | | ${seconds(run.milliseconds)} | ${result} |`,
  ]
    .map((line) => `${line}\n`)
    .join('');
}

const compactLines = 40;
const linesBeforeDiagnostic = 5;

/**
 * How the tools of the stages start a diagnostic, the surest patterns first. A
 * passing test can print "error", so a word alone counts only when no line has
 * the form of a diagnostic.
 */
const diagnosticPatterns = [
  // The failure summary of Vitest, and a stage of a nested run, as in lint.
  /^\s*FAIL\s|^\[validate\] \S+ (FAILED|TIMEOUT),/,
  // tsc; ESLint; Prettier; zizmor; markdownlint and actionlint; ShellCheck;
  // Knip; Vite.
  /\berror TS\d+:|^\s+\d+:\d+\s+(error|warning)\s|^\[(warn|error)\] |^(error|warning)\[|^[^\s:]+\.\w+:\d+(:\d+)?:? |^In .+ line \d+:$|^(Unused|Unlisted|Unresolved|Duplicate) .+\(\d+\)$|^error during build/,
  /\b(error|failed)\b/i,
];

/**
 * The part of a stage's output around its first diagnostic, or its end when it
 * has none, as for a stage that hangs.
 */
function compactOutput(text: string): string {
  const lines = text.replace(/\n$/, '').split('\n');
  if (lines.length <= compactLines) return text;
  const plain = lines.map((line) => stripVTControlCharacters(line));
  const diagnostic = diagnosticPatterns
    .map((pattern) => plain.findIndex((line) => pattern.test(line)))
    .find((index) => index !== -1);
  const lastStart = lines.length - compactLines;
  const start =
    diagnostic === undefined
      ? lastStart
      : Math.min(Math.max(0, diagnostic - linesBeforeDiagnostic), lastStart);
  const omitted = (count: number) =>
    count === 0 ? [] : [`[validate] ... --compact left out ${count} lines ...`];
  return [
    ...omitted(start),
    ...lines.slice(start, start + compactLines),
    ...omitted(lastStart - start),
  ].join('\n');
}

/** Signals every process in the stage's group, including those it started. */
function signalGroup(child: ChildProcess, signal: 'SIGTERM' | 'SIGKILL') {
  if (child.pid === undefined) return;
  try {
    process.kill(-child.pid, signal);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ESRCH') throw error;
  }
}

const stopGroup = (child: ChildProcess) => signalGroup(child, 'SIGTERM');

/** How long a stage that timed out may take to end after SIGTERM. */
const killAfterMilliseconds = 5000;

interface RunOptions {
  /** Receives the output. By default it goes to standard output. */
  write?: (text: string) => void;
  /** Stops the run. By default SIGINT and SIGTERM stop it. */
  stop?: AbortSignal | undefined;
  /** The most stages that run at once. By default there is no limit. */
  maxParallel?: number | undefined;
  /** How long each stage may run. By default there is no limit. */
  timeoutMilliseconds?: number | undefined;
  /** Leaves out the output of passed stages and shortens that of the others. */
  compact?: boolean | undefined;
}

/**
 * Starts each stage as soon as the stages it waits for have passed and fewer
 * than `maxParallel` stages are running, in the order of the stages, prints
 * each stage's output when it ends and the table at the end, and resolves
 * when every stage has ended.
 */
export async function runStages(
  stages: readonly Stage[],
  {
    write = (text) => process.stdout.write(text),
    stop,
    maxParallel = Number.POSITIVE_INFINITY,
    timeoutMilliseconds,
    compact = false,
  }: RunOptions = {}
): Promise<ValidationRun> {
  if (Number.isNaN(maxParallel) || maxParallel < 1) {
    throw new Error(`maxParallel must be at least 1, not ${maxParallel}.`);
  }
  stages.forEach(({ name, after }, index) => {
    const earlier = new Set(stages.slice(0, index).map((stage) => stage.name));
    const missing = after.find((prerequisite) => !earlier.has(prerequisite));
    if (missing !== undefined) {
      throw new Error(`${name} waits for ${missing}, which is not before it.`);
    }
  });

  const signals = ['SIGINT', 'SIGTERM'] as const;
  const ownStop = new AbortController();
  const stopOnSignal = () => ownStop.abort();
  if (!stop) signals.forEach((signal) => process.on(signal, stopOnSignal));
  const stopSignal = stop ?? ownStop.signal;

  const runStart = performance.now();
  const elapsed = () => performance.now() - runStart;
  const ended = new Map<string, StageRun>();
  const running = new Map<string, ChildProcess>();
  const stopRunning = () => running.forEach(stopGroup);
  stopSignal.addEventListener('abort', stopRunning);

  try {
    await new Promise<void>((allEnded) => {
      const startReady = () => {
        for (const stage of stages) {
          if (ended.has(stage.name) || running.has(stage.name)) continue;
          const blocker = stage.after.find((name) => {
            const prerequisite = ended.get(name);
            return prerequisite && prerequisite.result !== 'passed';
          });
          const notRun = (reason: string) =>
            ended.set(stage.name, {
              name: stage.name,
              result: 'not run',
              reason,
            });
          if (stopSignal.aborted) notRun('the run was stopped');
          else if (blocker !== undefined) notRun(`${blocker} did not pass`);
          else if (
            stage.after.every((name) => ended.has(name)) &&
            running.size < maxParallel
          ) {
            start(stage);
          }
        }
        if (running.size === 0) allEnded();
      };

      const start = (stage: Stage) => {
        const startMilliseconds = elapsed();
        const output: Buffer[] = [];
        const [program, ...args] = stage.command;
        const child = spawn(program, args, {
          detached: true,
          stdio: ['ignore', 'pipe', 'pipe'],
        });
        running.set(stage.name, child);
        write(`[validate] ${stage.name} started\n`);
        child.stdout?.on('data', (chunk: Buffer) => output.push(chunk));
        child.stderr?.on('data', (chunk: Buffer) => output.push(chunk));

        let timedOut = false;
        let killTimer: NodeJS.Timeout | undefined;
        const timeoutTimer =
          timeoutMilliseconds === undefined
            ? undefined
            : setTimeout(() => {
                timedOut = true;
                stopGroup(child);
                killTimer = setTimeout(() => {
                  signalGroup(child, 'SIGKILL');
                  // A process that left the group can hold the output open.
                  child.stdout?.destroy();
                  child.stderr?.destroy();
                }, killAfterMilliseconds);
              }, timeoutMilliseconds);

        const end = (failure: string | undefined) => {
          if (!running.delete(stage.name)) return;
          clearTimeout(timeoutTimer);
          clearTimeout(killTimer);
          // What ignored SIGTERM without holding the output still runs.
          if (timedOut) signalGroup(child, 'SIGKILL');
          const timing = {
            startMilliseconds,
            milliseconds: elapsed() - startMilliseconds,
          };
          const { name } = stage;
          const run: StageRun = timedOut
            ? {
                name,
                result: 'timed out',
                reason: `ran longer than ${seconds(timeoutMilliseconds!)} s`,
                ...timing,
              }
            : failure === undefined
              ? { name, result: 'passed', ...timing }
              : { name, result: 'failed', reason: failure, ...timing };
          ended.set(name, run);
          const fullText = Buffer.concat(output).toString();
          const text = !compact
            ? fullText
            : run.result === 'passed'
              ? ''
              : compactOutput(fullText);
          write(
            `\n[validate] ${stage.name} ${describe(run)} after ${seconds(timing.milliseconds)} s\n`
          );
          write(text.endsWith('\n') || text === '' ? text : `${text}\n`);
          startReady();
        };
        child.once('error', (error) =>
          end(`could not start: ${error.message}`)
        );
        // A process that the stage left running can hold its output open, and
        // 'close' waits for every holder, so the group ends on 'exit'.
        child.once('exit', () => stopGroup(child));
        child.once('close', (code, signal) =>
          end(
            signal !== null
              ? `killed by ${signal}`
              : code === 0
                ? undefined
                : `exit code ${code}`
          )
        );
      };

      startReady();
    });
  } finally {
    stopSignal.removeEventListener('abort', stopRunning);
    signals.forEach((signal) => process.off(signal, stopOnSignal));
  }

  const run: ValidationRun = {
    stages: stages.map(({ name }) => ended.get(name)!),
    milliseconds: elapsed(),
    stopped: stopSignal.aborted,
  };
  write(`\n${renderTable(run)}`);
  return run;
}

async function main() {
  const { values, positionals } = parseArgs({
    options: { compact: { type: 'boolean' } },
    allowPositionals: true,
  });
  const limits = readLimits();
  const stages = selectStages(validationStages, positionals);
  const run = await runStages(stages, { ...limits, ...values });
  process.exitCode = passed(run) ? 0 : 1;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) await main();
