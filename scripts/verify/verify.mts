// Proves that features of Ergogen Web UI work, the way a user reaches them:
//
//   pnpm verify [<feature>...]
//   pnpm verify --gallery [--base <ref> | --base-proof <folder>] [<feature>...]
//   pnpm verify --list
//   pnpm verify --doctor
//   pnpm verify --help
//
// A feature has a journey: a file e2e/journeys/<feature>.journey.ts with one
// Playwright test that drives one user path through the feature. Without a
// feature, the script runs every journey.
//
// The script removes the old proof of the features that it runs, then runs
// Playwright with scripts/verify/playwright.config.mts. Playwright builds the
// app with a new build ID into a new folder in the temporary folder of the
// system, serves the build on a free loopback port, checks that the server
// answers with that build ID, runs the journeys in Chromium one at a time,
// and stops the server. The script then removes the build.
//
// Each journey writes its proof to reports/verify/<feature>/: a screenshot
// and an ARIA snapshot after each step, a screenshot and an ARIA snapshot of
// the page when the journey fails, and result.json (see proof.mts).
// When a journey writes no result, such as when the build fails, the script
// writes a failed result.json for it. reports/verify/playwright.log holds the
// output of Playwright, and reports/verify/traces/ the trace of each failed
// journey. The script keeps all proof after it stops.
//
// --gallery also writes reports/gallery/index.html, which shows each
// screenshot of this checkout beside the screenshot of the same step from a
// base (see gallery.mts). After the run of this checkout, it checks out the
// base, `main` or the commit that --base names, as a Git worktree in the
// temporary folder of the system, runs the same journeys there with the
// dependencies of this checkout, and removes the worktree, also when the run
// fails or stops. It stops with exit status 2 before any run when the base has
// other dependencies than this checkout. --base-proof takes the proof of the
// base from a folder instead, such as reports/verify/ of a run of the base,
// and runs no base.
//
// --list prints the features. --doctor checks, without a change, that this
// checkout can run the journeys: the Node.js version, the Chromium of
// Playwright, and the journeys.
//
// Exit status: 0 when every journey of this checkout passed, 1 when one
// failed or did not run, with --gallery also when the run stopped before the
// gallery, or with --doctor when a check failed, 2 when the arguments are
// wrong. A changed screenshot and a failed journey of the base do not change
// the exit status.
import { execFileSync, spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import {
  createWriteStream,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  symlinkSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { chromium } from '@playwright/test';
import { GALLERY_PATH, isMarked, writeGallery } from './gallery.mts';
import {
  gitState,
  JOURNEY_SUFFIX,
  PROOF_PATH,
  readResult,
  writeResult,
  type JourneyResult,
} from './proof.mts';

const USAGE = `Usage: pnpm verify [<feature>...]
       pnpm verify --gallery [--base <ref> | --base-proof <folder>] [<feature>...]
       pnpm verify --list
       pnpm verify --doctor`;

/** The folder of the journeys, from the root of the repository. */
const JOURNEYS_PATH = join('e2e', 'journeys');

/**
 * The files that decide what node_modules holds. The base runs with the
 * node_modules of this checkout, which fits the base only when these match.
 */
const DEPENDENCY_INPUTS = ['pnpm-lock.yaml', 'pnpm-workspace.yaml', 'patch'];

/** Where the gallery takes the proof of the base from. */
type Base = { ref: string; commit: string } | { proofDir: string };

/** Runs Playwright with the variables and returns its exit status. */
export type RunPlaywright = (options: {
  root: string;
  env: Record<string, string>;
  log: string;
}) => Promise<number>;

export interface Context {
  root: string;
  runPlaywright: RunPlaywright;
  print: (line: string) => void;
}

/** The features that have a journey, in alphabetical order. */
export function features(root: string): string[] {
  const folder = join(root, JOURNEYS_PATH);
  if (!existsSync(folder)) return [];
  return readdirSync(folder)
    .filter((file) => file.endsWith(JOURNEY_SUFFIX))
    .map((file) => file.slice(0, -JOURNEY_SUFFIX.length))
    .sort();
}

// Runs Playwright, prints its output, and copies the output to the log.
const runPlaywright: RunPlaywright = ({ root, env, log }) =>
  new Promise((resolve, reject) => {
    const output = createWriteStream(log);
    const child = spawn(
      'pnpm',
      [
        'exec',
        'playwright',
        'test',
        '--config',
        join('scripts', 'verify', 'playwright.config.mts'),
      ],
      { cwd: root, env: { ...process.env, ...env } }
    );
    child.stdout.on('data', (chunk) => {
      process.stdout.write(chunk);
      output.write(chunk);
    });
    child.stderr.on('data', (chunk) => {
      process.stderr.write(chunk);
      output.write(chunk);
    });
    // A Ctrl+C in the terminal reaches Playwright too, and Playwright stops
    // its server. Pass on a termination so that Playwright stops it too.
    const ignoreInterrupt = () => {};
    const passTermination = () => child.kill('SIGTERM');
    process.on('SIGINT', ignoreInterrupt);
    process.on('SIGTERM', passTermination);
    child.on('error', reject);
    child.on('close', (code, signal) => {
      process.off('SIGINT', ignoreInterrupt);
      process.off('SIGTERM', passTermination);
      output.end(() => resolve(code ?? (signal ? 1 : 0)));
    });
  });

// The result of a journey that wrote none.
function missingResult(
  feature: string,
  status: number,
  context: Context,
  buildId: string,
  log: string
): JourneyResult {
  const now = new Date().toISOString();
  return {
    feature,
    journey: '',
    status: 'failed',
    error:
      `The journey wrote no result. Playwright exited with status ${status}.` +
      ` Read ${relative(context.root, log)}, which can show a failed build.`,
    ...gitState(context.root),
    buildId,
    baseURL: '',
    startedAt: now,
    finishedAt: now,
    steps: [],
    observed: {},
    pageErrors: [],
    readiness: '',
  };
}

async function verify(chosen: string[], context: Context): Promise<number> {
  const { root, print } = context;
  const proofDir = join(root, PROOF_PATH);
  for (const feature of chosen) {
    rmSync(join(proofDir, feature), { recursive: true, force: true });
  }
  mkdirSync(proofDir, { recursive: true });
  const log = join(proofDir, 'playwright.log');
  const buildId = randomUUID();
  const buildDir = join(tmpdir(), `ergogen-gui-verify-${buildId}`);

  let status: number;
  try {
    status = await context.runPlaywright({
      root,
      env: {
        VERIFY_BUILD_ID: buildId,
        VERIFY_BUILD_DIR: buildDir,
        VERIFY_FEATURES: chosen.join(','),
      },
      log,
    });
  } finally {
    rmSync(buildDir, { recursive: true, force: true });
  }

  let failed = 0;
  for (const feature of chosen) {
    const folder = join(proofDir, feature);
    let result = readResult(folder);
    if (!result) {
      result = missingResult(feature, status, context, buildId, log);
      writeResult(folder, result);
    }
    if (result.status !== 'passed') failed += 1;
    print(`${feature}: ${result.status}. Proof in ${relative(root, folder)}/.`);
  }
  if (failed > 0) return 1;
  if (status !== 0) {
    print(
      `Every journey passed, but Playwright exited with status ${status}. Read ${relative(root, log)}.`
    );
    return 1;
  }
  return 0;
}

const git = (root: string, ...args: string[]) =>
  execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: 'pipe' });

// Gives the base worktree the dependencies of this checkout. Each entry of
// node_modules is a link of its own, so a file that the build of the base
// writes there, such as the bundled Vite configuration, stays in the worktree.
function linkDependencies(root: string, checkout: string) {
  const from = join(root, 'node_modules');
  const to = join(checkout, 'node_modules');
  mkdirSync(to);
  for (const entry of readdirSync(from)) {
    symlinkSync(join(from, entry), join(to, entry));
  }
}

// Checks out the commit as a worktree in the temporary folder of the system,
// passes it to `use`, and then removes it, also when `use` throws. rmSync
// removes the links of linkDependencies, not what they point to.
async function withCheckout<T>(
  root: string,
  commit: string,
  use: (checkout: string) => Promise<T>
): Promise<T> {
  const folder = mkdtempSync(join(tmpdir(), 'ergogen-gui-gallery-'));
  const checkout = join(folder, 'base');
  try {
    git(root, 'worktree', 'add', '--detach', '--quiet', checkout, commit);
    linkDependencies(root, checkout);
    return await use(checkout);
  } finally {
    try {
      rmSync(join(checkout, 'node_modules'), { recursive: true, force: true });
      if (existsSync(checkout)) {
        git(root, 'worktree', 'remove', '--force', checkout);
      }
    } finally {
      rmSync(folder, { recursive: true, force: true });
    }
  }
}

async function gallery(
  chosen: string[],
  base: Base,
  context: Context
): Promise<number> {
  const { root, print } = context;
  const outDir = join(root, GALLERY_PATH);
  rmSync(outDir, { recursive: true, force: true });
  // A Ctrl+C or a termination ends the run that is running, and no step
  // after it starts.
  let stopped = false;
  const stop = () => {
    stopped = true;
  };
  process.on('SIGINT', stop);
  process.on('SIGTERM', stop);
  try {
    const status = await verify(chosen, context);
    const write = (baseDir: string, baseName: string) =>
      writeGallery({
        headDir: join(root, PROOF_PATH),
        baseDir,
        baseName,
        features: chosen,
        outDir,
      });
    const runBase = (ref: string, commit: string) =>
      withCheckout(root, commit, async (checkout) => {
        const shared = features(checkout).filter((feature) =>
          chosen.includes(feature)
        );
        if (shared.length > 0) {
          await verify(shared, { ...context, root: checkout, print: () => {} });
        }
        return stopped ? null : write(join(checkout, PROOF_PATH), ref);
      });
    let galleries = null;
    if (!stopped) {
      galleries =
        'proofDir' in base
          ? write(base.proofDir, relative(root, base.proofDir))
          : await runBase(base.ref, base.commit);
    }
    if (!galleries) {
      print('The run stopped before the gallery.');
      return 1;
    }
    for (const { feature, rows } of galleries) {
      const marked = rows.filter(isMarked).length;
      if (marked > 0) {
        print(`${feature}: ${marked} of ${rows.length} steps marked.`);
      }
    }
    const rows = galleries.flatMap((entry) => entry.rows);
    print(
      `Gallery in ${relative(root, join(outDir, 'index.html'))}: ${rows.filter(isMarked).length} of ${rows.length} steps marked.`
    );
    return status;
  } finally {
    process.off('SIGINT', stop);
    process.off('SIGTERM', stop);
  }
}

// The base that the options name, or an error message.
function chooseBase(
  root: string,
  ref: string | undefined,
  proof: string | undefined
): Base | string {
  if (proof !== undefined) {
    const proofDir = resolve(proof);
    return existsSync(proofDir) && statSync(proofDir).isDirectory()
      ? { proofDir }
      : `No folder ${proof} for --base-proof.`;
  }
  const name = ref ?? 'main';
  let commit;
  try {
    commit = git(
      root,
      'rev-parse',
      '--verify',
      '--quiet',
      `${name}^{commit}`
    ).trim();
  } catch {
    return `No commit ${name} for the base. Name another with --base <ref>.`;
  }
  try {
    git(root, 'diff', '--quiet', commit, '--', ...DEPENDENCY_INPUTS);
  } catch {
    return (
      `The base ${name} has other dependencies than this checkout: ${DEPENDENCY_INPUTS.join(', ')} differ.` +
      ` Run pnpm verify in a checkout of the base, and pass its reports/verify folder with --base-proof.`
    );
  }
  return { ref: name, commit };
}

function doctor(context: Context): number {
  const { root, print } = context;
  const checks: [boolean, string][] = [];

  const pinned = readFileSync(join(root, '.node-version'), 'utf8').trim();
  checks.push([
    process.versions.node === pinned,
    `Node.js ${process.versions.node}, and .node-version pins ${pinned}.`,
  ]);
  const browser = chromium.executablePath();
  checks.push([
    existsSync(browser),
    existsSync(browser)
      ? `Chromium for Playwright is at ${browser}.`
      : `Chromium for Playwright is missing. Run pnpm exec playwright install chromium.`,
  ]);
  const found = features(root);
  checks.push([
    found.length > 0,
    found.length > 0
      ? `Journeys: ${found.join(', ')}.`
      : `No journey in ${JOURNEYS_PATH}.`,
  ]);
  const { commit, dirty } = gitState(root);
  checks.push([
    true,
    `Commit ${commit}${dirty ? ', with changes that are not committed' : ''}.`,
  ]);

  for (const [passed, line] of checks) {
    print(`${passed ? 'ok  ' : 'fail'} ${line}`);
  }
  return checks.every(([passed]) => passed) ? 0 : 1;
}

export async function main(
  args: string[],
  context: Context = {
    root: fileURLToPath(new URL('../..', import.meta.url)),
    runPlaywright,
    print: (line) => console.log(line),
  }
): Promise<number> {
  let parsed;
  try {
    parsed = parseArgs({
      args,
      allowPositionals: true,
      options: {
        list: { type: 'boolean' },
        doctor: { type: 'boolean' },
        help: { type: 'boolean', short: 'h' },
        gallery: { type: 'boolean' },
        base: { type: 'string' },
        'base-proof': { type: 'string' },
      },
    });
  } catch (error) {
    console.error(`${(error as Error).message}\n${USAGE}`);
    return 2;
  }
  const { values, positionals } = parsed;
  const modes = [values.list, values.doctor, values.help].filter(Boolean);
  const galleryOptions = [
    values.gallery,
    values.base !== undefined,
    values['base-proof'] !== undefined,
  ];
  if (
    modes.length > 1 ||
    (modes.length === 1 &&
      (positionals.length > 0 || galleryOptions.some(Boolean)))
  ) {
    console.error(
      `--list, --doctor, and --help take no feature and no other option.\n${USAGE}`
    );
    return 2;
  }
  if (!values.gallery && galleryOptions.some(Boolean)) {
    console.error(`--base and --base-proof need --gallery.\n${USAGE}`);
    return 2;
  }
  if (values.base !== undefined && values['base-proof'] !== undefined) {
    console.error(`Choose --base or --base-proof, not both.\n${USAGE}`);
    return 2;
  }
  if (values.help) {
    context.print(USAGE);
    return 0;
  }
  if (values.doctor) return doctor(context);

  const available = features(context.root);
  if (values.list) {
    for (const feature of available) context.print(feature);
    return 0;
  }
  const unknown = positionals.filter((feature) => !available.includes(feature));
  if (unknown.length > 0) {
    console.error(
      `No journey for ${unknown.join(', ')}. The features are: ${available.join(', ')}.\n${USAGE}`
    );
    return 2;
  }
  if (available.length === 0) {
    console.error(`No journey in ${JOURNEYS_PATH}.`);
    return 2;
  }
  const chosen = positionals.length > 0 ? [...new Set(positionals)] : available;
  if (!values.gallery) return verify(chosen, context);
  const base = chooseBase(context.root, values.base, values['base-proof']);
  if (typeof base === 'string') {
    console.error(`${base}\n${USAGE}`);
    return 2;
  }
  return gallery(chosen, base, context);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  process.exitCode = await main(process.argv.slice(2));
}
