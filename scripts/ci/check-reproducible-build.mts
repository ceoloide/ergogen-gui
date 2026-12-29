// Checks that the production build gives the same bytes each time:
//
//   node scripts/ci/check-reproducible-build.mts [--runs <n>]
//
// The script does what `pnpm build` does: it prepares the engine, once, and
// then runs `vite build` n times in this checkout, 10 by default. Up to 5
// builds run at the same time, each into a folder of its own, so `dist` stays
// as it is. The script computes the SHA-256 of every file of each build. That
// includes service-worker.js and the precache list inside it. It exits 1 when a
// file differs between two builds or exists in only some of them, and 2 when a
// build fails or SIGINT, SIGTERM or SIGHUP stops the script.
//
// It writes the hashes of every build to reports/reproducible-build/hashes.json
// and the log of each build next to it. Of a file that differs, it keeps one
// copy of each version in reports/reproducible-build/files/<sha256>/<path>, and
// it keeps no other copy of a build.
import { execFileSync, spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  closeSync,
  cpSync,
  existsSync,
  mkdirSync,
  openSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { availableParallelism } from 'node:os';
import { dirname, join, relative, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';

/** The SHA-256 of each file of one build, by its path in the build. */
export type Hashes = Map<string, string>;

export interface Difference {
  path: string;
  /** The SHA-256 of the file in each build, or null when it is missing. */
  hashes: (string | null)[];
}

export interface ReproducibilityCheck {
  builds: Hashes[];
  differences: Difference[];
}

/** Lists every file under a directory with its SHA-256, sorted by path. */
export function hashFiles(directory: string): Hashes {
  const entries = readdirSync(directory, {
    recursive: true,
    withFileTypes: true,
  })
    .filter((entry) => entry.isFile())
    .map((entry) => {
      const absolute = join(entry.parentPath, entry.name);
      return [
        relative(directory, absolute).split(sep).join('/'),
        createHash('sha256').update(readFileSync(absolute)).digest('hex'),
      ] as const;
    })
    .sort(([a], [b]) => (a < b ? -1 : 1));
  return new Map(entries);
}

/** The files whose hash is not the same in every build. */
export function findDifferences(builds: readonly Hashes[]): Difference[] {
  const paths = [...new Set(builds.flatMap((build) => [...build.keys()]))];
  return paths
    .sort()
    .map((path) => ({
      path,
      hashes: builds.map((build) => build.get(path) ?? null),
    }))
    .filter(({ hashes }) => hashes.some((hash) => hash !== hashes[0]));
}

interface Options {
  runs: number;
  /** The most builds that run at the same time. */
  maxParallel: number;
  /**
   * Writes a new build to the folder `output`. When `stop` aborts, it ends the
   * build, and it settles only when nothing writes to `output` any more.
   */
  build: (run: number, output: string, stop: AbortSignal) => Promise<void>;
  report: string;
  print: (line: string) => void;
  /** Stops the check. */
  stop?: AbortSignal;
}

/**
 * Builds `runs` times and compares the hashes. The first build to end stays in
 * the report folder until the last one ends, so that the copies of a file that
 * differs include its version. Every other build is removed when it is hashed.
 * A build that fails stops the others.
 */
export async function checkReproducibleBuild({
  runs,
  maxParallel,
  build,
  report,
  print,
  stop,
}: Options): Promise<ReproducibilityCheck> {
  const outputs = join(report, 'builds');
  const files = join(report, 'files');
  const keep = (from: string, path: string, hash: string) => {
    const destination = join(files, hash, path);
    if (existsSync(destination)) return;
    mkdirSync(dirname(destination), { recursive: true });
    cpSync(join(from, path), destination);
  };

  rmSync(report, { recursive: true, force: true });
  mkdirSync(outputs, { recursive: true });
  const failure = new AbortController();
  const stopped = AbortSignal.any([failure.signal, ...(stop ? [stop] : [])]);
  const builds = new Array<Hashes>(runs);
  let reference: { run: number; output: string; hashes: Hashes } | undefined;

  const buildOnce = async (run: number) => {
    const output = join(outputs, String(run));
    await build(run, output, stopped);
    const hashes = hashFiles(output);
    builds[run - 1] = hashes;
    if (reference === undefined) {
      reference = { run, output, hashes };
      print(`Build ${run} of ${runs}: ${hashes.size} files.`);
      return;
    }
    const changed = findDifferences([reference.hashes, hashes]);
    for (const {
      path,
      hashes: [, hash],
    } of changed) {
      if (hash) keep(output, path, hash);
    }
    rmSync(output, { recursive: true, force: true });
    print(
      `Build ${run} of ${runs}: ${hashes.size} files, ${changed.length} not the same as in build ${reference.run}.`
    );
  };

  let nextRun = 1;
  const buildInTurn = async () => {
    while (nextRun <= runs && !stopped.aborted) {
      const run = nextRun;
      nextRun += 1;
      try {
        await buildOnce(run);
      } catch (error) {
        failure.abort(error);
      }
    }
  };

  let differences: Difference[];
  try {
    await Promise.all(
      Array.from({ length: Math.min(maxParallel, runs) }, buildInTurn)
    );
    stopped.throwIfAborted();
    differences = findDifferences(builds);
    for (const { path } of differences) {
      const hash = reference?.hashes.get(path);
      if (reference && hash) keep(reference.output, path, hash);
    }
  } finally {
    rmSync(outputs, { recursive: true, force: true });
  }
  writeFileSync(
    join(report, 'hashes.json'),
    `${JSON.stringify(
      {
        builds: builds.map((hashes) => Object.fromEntries(hashes)),
        differences,
      },
      null,
      2
    )}\n`
  );
  return { builds, differences };
}

/** Which builds gave each version of a file, such as "3db059559301 in builds 1, 3". */
export function describeDifference({ hashes }: Difference): string {
  const runsByHash = new Map<string | null, number[]>();
  hashes.forEach((hash, index) => {
    runsByHash.set(hash, [...(runsByHash.get(hash) ?? []), index + 1]);
  });
  return [...runsByHash]
    .map(([hash, runs]) => {
      const builds = `${runs.length === 1 ? 'build' : 'builds'} ${runs.join(', ')}`;
      return hash === null
        ? `missing in ${builds}`
        : `${hash.slice(0, 12)} in ${builds}`;
    })
    .join('; ');
}

/** The most builds that run at the same time, on a machine with enough CPUs. */
const MAX_PARALLEL = 5;

/** Runs `vite build` into `output`, and settles when its process has ended. */
async function viteBuild(output: string, log: string, stop: AbortSignal) {
  const descriptor = openSync(log, 'w');
  // This runs Vite without pnpm in between, so that the signal reaches it and
  // 'close' means that nothing writes to `output` any more. Vite refuses a
  // second build of a project at the same time unless it gets --bypass-lock.
  const child = spawn(
    process.execPath,
    [
      'node_modules/vite/bin/vite.js',
      'build',
      '--outDir',
      output,
      '--bypass-lock',
    ],
    { stdio: ['ignore', descriptor, descriptor], signal: stop }
  );
  closeSync(descriptor);
  const { promise, resolve, reject } = Promise.withResolvers<void>();
  let startError: Error | undefined;
  child.once('error', (error) => {
    startError = error;
  });
  child.once('close', (code) => {
    if (code === 0 && startError === undefined) resolve();
    else reject(startError ?? new Error(`exit code ${code}`));
  });
  await promise;
}

async function main() {
  const print = (line: string) =>
    process.stdout.write(`[check:reproducible-build] ${line}\n`);
  const { values } = parseArgs({
    options: { runs: { type: 'string', default: '10' } },
  });
  const runs = Number(values.runs);
  if (!Number.isInteger(runs) || runs < 2) {
    process.stderr.write(
      `[check:reproducible-build] --runs must be a whole number of 2 or more, got '${values.runs}'.\n`
    );
    process.exitCode = 2;
    return;
  }

  const report = 'reports/reproducible-build';
  const commit = execFileSync('git', ['rev-parse', 'HEAD'], {
    encoding: 'utf8',
  }).trim();
  const changes = execFileSync('git', ['status', '--porcelain'], {
    encoding: 'utf8',
  }).trim();
  const maxParallel = Math.min(MAX_PARALLEL, availableParallelism());
  print(
    `${runs} builds of ${commit.slice(0, 12)}${changes ? ' with uncommitted changes' : ''}, up to ${maxParallel} at the same time.`
  );

  const fail = (message: string) => {
    process.stderr.write(`[check:reproducible-build] ${message}\n`);
    process.exitCode = 2;
  };

  try {
    execFileSync('pnpm', ['run', 'build-ergogen'], { stdio: 'inherit' });
  } catch {
    fail('The engine could not be prepared.');
    return;
  }

  const interruption = new AbortController();
  for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP'] as const) {
    process.on(signal, () =>
      interruption.abort(new Error(`${signal} stopped the check.`))
    );
  }
  const build = async (run: number, output: string, stop: AbortSignal) => {
    const log = join(report, `build-${run}.log`);
    try {
      await viteBuild(output, log, stop);
    } catch {
      throw new Error(`Build ${run} failed. Its output is in ${log}.`);
    }
  };

  let check: ReproducibilityCheck;
  try {
    check = await checkReproducibleBuild({
      runs,
      maxParallel,
      build,
      report,
      print,
      stop: interruption.signal,
    });
  } catch (error) {
    fail((error as Error).message);
    return;
  }

  print(`Hashes of every build: ${report}/hashes.json.`);
  if (check.differences.length === 0) {
    print(`Every file is the same in all ${runs} builds.`);
    return;
  }
  print(
    `${check.differences.length} files are not the same in every build. One copy of each version is in ${report}/files/<sha256>/<path>.`
  );
  for (const difference of check.differences) {
    print(`  ${difference.path}: ${describeDifference(difference)}`);
  }
  process.exitCode = 1;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) await main();
