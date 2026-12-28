// Checks that the production build gives the same bytes each time:
//
//   node scripts/ci/check-reproducible-build.mts [--runs <n>]
//
// The script runs `pnpm build` n times in this checkout, 10 by default, and
// computes the SHA-256 of every file in dist after each build. That includes
// service-worker.js and the precache list inside it. It exits 1 when a file
// differs between two builds or exists after only some of them, and 2 when a
// build fails.
//
// It writes the hashes of every build to reports/reproducible-build/hashes.json
// and the log of each build next to it. Of a file that differs, it keeps one
// copy of each version in reports/reproducible-build/files/<sha256>/<path>, and
// it keeps no other copy of dist.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  closeSync,
  cpSync,
  existsSync,
  mkdirSync,
  openSync,
  readFileSync,
  readdirSync,
  renameSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';

/** The SHA-256 of each file of one build, by its path relative to dist. */
export type Hashes = Map<string, string>;

export interface Difference {
  path: string;
  /** The SHA-256 of the file after each build, or null when it is missing. */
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

/** The files whose hash is not the same after every build. */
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
  /** Writes a new build to `output`. */
  build: (run: number) => void;
  output: string;
  report: string;
  print: (line: string) => void;
}

/**
 * Builds `runs` times and compares the hashes. The first build moves to the
 * report folder until the last build ends, so that the copies of a file that
 * differs include its first version.
 */
export function checkReproducibleBuild({
  runs,
  build,
  output,
  report,
  print,
}: Options): ReproducibilityCheck {
  const firstBuild = join(report, 'first-build');
  const files = join(report, 'files');
  const keep = (from: string, path: string, hash: string) => {
    const destination = join(files, hash, path);
    if (existsSync(destination)) return;
    mkdirSync(dirname(destination), { recursive: true });
    cpSync(join(from, path), destination);
  };

  rmSync(report, { recursive: true, force: true });
  mkdirSync(report, { recursive: true });
  const builds: Hashes[] = [];
  let differences: Difference[];
  try {
    for (let run = 1; run <= runs; run += 1) {
      build(run);
      const hashes = hashFiles(output);
      const [first] = builds;
      builds.push(hashes);
      if (first === undefined) {
        renameSync(output, firstBuild);
        print(`Build 1 of ${runs}: ${hashes.size} files.`);
        continue;
      }
      const changed = findDifferences([first, hashes]);
      for (const {
        path,
        hashes: [, hash],
      } of changed) {
        if (hash) keep(output, path, hash);
      }
      print(
        `Build ${run} of ${runs}: ${hashes.size} files, ${changed.length} not the same as in build 1.`
      );
    }
    differences = findDifferences(builds);
    for (const {
      path,
      hashes: [hash],
    } of differences) {
      if (hash) keep(firstBuild, path, hash);
    }
  } finally {
    rmSync(firstBuild, { recursive: true, force: true });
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

/** Which builds gave each version of a file, such as "3db059559301 after builds 1, 3". */
export function describeDifference({ hashes }: Difference): string {
  const runsByHash = new Map<string | null, number[]>();
  hashes.forEach((hash, index) => {
    runsByHash.set(hash, [...(runsByHash.get(hash) ?? []), index + 1]);
  });
  return [...runsByHash]
    .map(([hash, runs]) => {
      const builds = `${runs.length === 1 ? 'build' : 'builds'} ${runs.join(', ')}`;
      return hash === null
        ? `missing after ${builds}`
        : `${hash.slice(0, 12)} after ${builds}`;
    })
    .join('; ');
}

function main() {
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
  print(
    `${runs} builds of ${commit.slice(0, 12)}${changes ? ' with uncommitted changes' : ''}.`
  );

  const build = (run: number) => {
    const log = join(report, `build-${run}.log`);
    const descriptor = openSync(log, 'w');
    try {
      execFileSync('pnpm', ['build'], {
        stdio: ['ignore', descriptor, descriptor],
      });
    } catch {
      throw new Error(`Build ${run} failed. Its output is in ${log}.`);
    } finally {
      closeSync(descriptor);
    }
  };

  let check: ReproducibilityCheck;
  try {
    check = checkReproducibleBuild({
      runs,
      build,
      output: 'dist',
      report,
      print,
    });
  } catch (error) {
    process.stderr.write(
      `[check:reproducible-build] ${(error as Error).message}\n`
    );
    process.exitCode = 2;
    return;
  }

  print(`Hashes of every build: ${report}/hashes.json.`);
  if (check.differences.length === 0) {
    print(`Every file in dist is the same after all ${runs} builds.`);
    return;
  }
  print(
    `${check.differences.length} files are not the same after every build. One copy of each version is in ${report}/files/<sha256>/<path>.`
  );
  for (const difference of check.differences) {
    print(`  ${difference.path}: ${describeDifference(difference)}`);
  }
  process.exitCode = 1;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) main();
