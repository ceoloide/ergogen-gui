// Proves that features of Ergogen Web UI work, the way a user reaches them:
//
//   pnpm verify [<feature>...]
//   pnpm verify --url <url> <feature>...
//   pnpm verify --gallery [--base <ref> | --base-proof <folder>] [<feature>...]
//   pnpm verify --renders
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
// or four at a time when CI is set, and stops the server. The variable
// VERIFY_WORKERS sets another number of journeys at a time, such as
// `VERIFY_WORKERS=4 pnpm verify`. The script then removes the build.
//
// Each journey writes its proof to reports/verify/<feature>/: a screenshot
// and an ARIA snapshot after each step, a screenshot and an ARIA snapshot of
// the page when the journey fails, and result.json (see proof.mts).
// When a journey writes no result, such as when the build fails, the script
// writes a failed result.json for it. reports/verify/playwright.log holds the
// output of Playwright, and reports/verify/traces/ the trace of each failed
// journey. The script keeps all proof after it stops.
//
// result.json holds how long each phase of each step took: the action, the
// wait for a generation, the screenshot, and the ARIA snapshot.
// reports/verify/timings.json holds how long the builds and the servers of the
// run took, and the phases of each journey (see RunTimings in proof.mts).
// With --gallery, reports/gallery/timings.json holds the timings of every run
// and of the work around them (see GalleryTimings).
//
// --url runs the journeys of the features against the app at the URL, such
// as the preview of a pull request, and builds and serves nothing. That app
// has no analytics tag, so a journey there also fails when the browser sends
// a request to Google Analytics or Google Tag Manager. The offline journey
// serves builds of its own, so it cannot run with --url.
//
// --gallery runs the journeys at each size of SIZES in proof.mts: first at
// the desktop size, then in a second run, with its own server, at the phone
// size, which keeps its proof in reports/verify/phone/<feature>/. Every size
// of one side serves the same builds, which the first size makes in a folder
// of their own and the gallery removes after the last size. A base whose
// Playwright configuration predates that folder builds again at each size.
// It then writes reports/gallery/index.html, which shows each screenshot of
// this checkout beside the screenshot of the same step at the same size from
// a base (see gallery.mts). After the runs of this checkout, it checks out the
// base, `main` or the commit that --base names, as a Git worktree in the
// temporary folder of the system, runs the same journeys there at each size
// with the dependencies of this checkout, and removes the worktree, also when
// the run fails or stops. A base from before the phone size runs only at the
// desktop size. The base builds with the version that this checkout shows, so
// that a different number of commits marks no step, unless package.json has
// another version there. It stops with exit status 2 before any run when the
// base has other dependencies than this checkout. --base-proof takes the proof
// of the base from a folder instead, such as a copy of reports/verify/ from a
// run of the base, and runs no base. It stops with exit status 2 when that
// folder overlaps reports/verify/ or reports/gallery/, which the run replaces,
// or holds a link at any depth into one.
//
// --renders counts how often React renders each component while a user types
// 20 characters in the editor, and until the generation after it ends. It
// runs no journey. It drives the dev server in Chromium, prints the commits
// and the renders of each component, and keeps them in
// reports/renders/result.json (see e2e/journeys/typing.renders.ts).
// docs/records/render-count-baseline.md holds the counts to compare with.
//
// --list prints the features. --doctor checks, without a change, that this
// checkout can run the journeys: the Node.js version, the Chromium of
// Playwright, and the journeys.
//
// Exit status: 0 when every journey of this checkout passed, 1 when one
// failed or did not run, with --gallery also when one failed at the phone size
// or the run stopped before the gallery, with --renders when the count failed,
// or with --doctor when a check failed, 2 when the arguments are wrong or a
// journey has the name of the proof folder of a size, such as phone. A changed
// screenshot and a failed journey of the base do not change the exit status.
import { execFileSync, spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import {
  createWriteStream,
  existsSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  readlinkSync,
  realpathSync,
  rmSync,
  statSync,
  symlinkSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import {
  basename,
  dirname,
  isAbsolute,
  join,
  relative,
  resolve,
  sep,
} from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { chromium } from '@playwright/test';
import { readGuiVersion } from '../ci/gui-version.mts';
import {
  GALLERY_PATH,
  isMarked,
  markedBySize,
  sizeLabel,
  writeGallery,
} from './gallery.mts';
import {
  gitState,
  JOURNEY_SUFFIX,
  PROOF_PATH,
  proofPath,
  RENDERS_PATH,
  readResult,
  readServerTimings,
  readTimings,
  SIZE_NAMES,
  SIZES,
  TIMINGS_FILE,
  writeResult,
  writeTimings,
  type JourneyResult,
  type RunTimings,
  type ServerTimings,
  type Size,
} from './proof.mts';
import type { RenderCountResult } from '../../e2e/journeys/renderCounter';

const USAGE = `Usage: pnpm verify [<feature>...]
       pnpm verify --url <url> <feature>...
       pnpm verify --gallery [--base <ref> | --base-proof <folder>] [<feature>...]
       pnpm verify --renders
       pnpm verify --list
       pnpm verify --doctor`;

/** The folder of the journeys, from the root of the repository. */
const JOURNEYS_PATH = join('e2e', 'journeys');

/** The Playwright configuration of a run, from the root of the repository. */
const CONFIG_PATH = join('scripts', 'verify', 'playwright.config.mts');

/**
 * The files that decide what node_modules holds. The base runs with the
 * node_modules of this checkout, which fits the base only when these match.
 */
export const DEPENDENCY_INPUTS = [
  'pnpm-lock.yaml',
  'pnpm-workspace.yaml',
  'patch',
];

/** Where the gallery takes the proof of the base from. */
type Base =
  | {
      ref: string;
      commit: string;
      dependencyCheckMs: number;
      /** The version that its builds show instead of their own. */
      guiVersion: string | undefined;
    }
  | { proofDir: string };

/**
 * The content of reports/gallery/timings.json, in milliseconds. With
 * --base-proof, no base is checked or set up.
 */
export interface GalleryTimings {
  /** The comparison of DEPENDENCY_INPUTS with the base. */
  dependencyCheckMs?: number | undefined;
  /** The checkout of the base as a worktree, and the links to its packages. */
  worktreeSetupMs?: number | undefined;
  /** The comparison and the copies of the pictures, and index.html. */
  galleryMs: number;
  /** The runs whose proof the gallery shows. */
  runs: ({ side: 'head' | 'base'; size: Size } & RunTimings)[];
}

/**
 * The builds that every size of one side of a gallery serves: their build IDs
 * and the folder that holds them.
 */
interface SideBuilds {
  buildId: string;
  nextBuildId: string;
  buildsDir: string;
}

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
      ['exec', 'playwright', 'test', '--config', CONFIG_PATH],
      // Only `env` gives a run the version of its builds, not the shell.
      {
        cwd: root,
        env: { ...process.env, VERIFY_GUI_VERSION: undefined, ...env },
      }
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

/**
 * Runs the journeys of the features and returns the exit status. `tagged` says
 * that the app at `url` can have an analytics tag. Its requests to analytics
 * are blocked, and a journey fails only when one is not. The builds show
 * `guiVersion` instead of the version that they compute.
 */
export async function verify(
  chosen: string[],
  context: Context,
  {
    url,
    tagged = false,
    size = 'desktop',
    builds,
    guiVersion,
  }: {
    url?: string | undefined;
    tagged?: boolean;
    size?: Size;
    builds?: SideBuilds;
    guiVersion?: string | undefined;
  } = {}
): Promise<number> {
  const { root, print } = context;
  const proofDir = join(root, proofPath(size));
  for (const feature of chosen) {
    rmSync(join(proofDir, feature), { recursive: true, force: true });
  }
  mkdirSync(proofDir, { recursive: true });
  rmSync(join(proofDir, TIMINGS_FILE), { force: true });
  const log = join(proofDir, 'playwright.log');
  const buildId = builds?.buildId ?? randomUUID();
  // The folder of the run is new for each run, also when the builds are not.
  const buildDir = join(tmpdir(), `ergogen-gui-verify-${randomUUID()}`);

  let status: number;
  let servers: ServerTimings;
  try {
    status = await context.runPlaywright({
      root,
      env: {
        // A pnpm command checks the dependencies first and installs them when
        // they look out of date, unless `pnpm run` started it. In the worktree
        // of the base, which links to the node_modules of this checkout, such
        // an install rewrites this checkout's shims. Turn the check off, as
        // `pnpm verify` does, also when node starts this script.
        pnpm_config_verify_deps_before_run: 'false',
        VERIFY_BUILD_ID: buildId,
        VERIFY_BUILD_DIR: buildDir,
        ...(builds === undefined
          ? {}
          : {
              VERIFY_NEXT_BUILD_ID: builds.nextBuildId,
              VERIFY_BUILDS_DIR: builds.buildsDir,
            }),
        ...(guiVersion === undefined ? {} : { VERIFY_GUI_VERSION: guiVersion }),
        VERIFY_FEATURES: chosen.join(','),
        VERIFY_SIZE: size,
        ...(url === undefined ? {} : { VERIFY_URL: url }),
        ...(tagged ? { VERIFY_TAGGED: 'true' } : {}),
      },
      log,
    });
    servers = readServerTimings(buildDir);
  } finally {
    rmSync(buildDir, { recursive: true, force: true });
  }

  let failed = 0;
  const journeys: RunTimings['journeys'] = {};
  for (const feature of chosen) {
    const folder = join(proofDir, feature);
    let result = readResult(folder);
    if (!result) {
      result = missingResult(feature, status, context, buildId, log);
      writeResult(folder, result);
    }
    if (result.status !== 'passed') failed += 1;
    if (result.timings) journeys[feature] = result.timings;
    print(`${feature}: ${result.status}. Proof in ${relative(root, folder)}/.`);
  }
  writeTimings(proofDir, { ...servers, journeys } satisfies RunTimings);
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

/**
 * The entries of node_modules, other than the packages, that a run of the base
 * reads: the shims, the virtual store of pnpm, and the engine that `pnpm build`
 * prepares. Each other entry that starts with a dot holds the state of pnpm or
 * a cache of this checkout, such as .pnpm-workspace-state-v1.json and .vite.
 */
const SHARED_DOT_ENTRIES = new Set(['.bin', '.pnpm', '.ergogen-engine']);

// Gives the base worktree the dependencies of this checkout. Each entry of
// node_modules is a link of its own, so a file that the base writes there,
// such as a cache of Vite, stays in the worktree.
function linkDependencies(root: string, checkout: string) {
  const from = join(root, 'node_modules');
  const to = join(checkout, 'node_modules');
  mkdirSync(to);
  for (const entry of readdirSync(from)) {
    if (entry.startsWith('.') && !SHARED_DOT_ENTRIES.has(entry)) continue;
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

// Passes new builds for one side to `use`, and then removes their folder,
// also when `use` throws.
async function withSideBuilds<T>(
  use: (builds: SideBuilds) => Promise<T>
): Promise<T> {
  const builds = {
    buildId: randomUUID(),
    nextBuildId: randomUUID(),
    buildsDir: join(tmpdir(), `ergogen-gui-verify-builds-${randomUUID()}`),
  };
  try {
    return await use(builds);
  } finally {
    rmSync(builds.buildsDir, { recursive: true, force: true });
  }
}

// The sizes that the Playwright configuration of the checkout can run. A
// checkout from before the phone size ignores VERIFY_SIZE and writes the
// proof of every run to the folder of the desktop size.
function sizesOf(checkout: string): Size[] {
  const config = join(checkout, CONFIG_PATH);
  return existsSync(config) &&
    readFileSync(config, 'utf8').includes('VERIFY_SIZE')
    ? SIZE_NAMES
    : ['desktop'];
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
    // A journey that fails at one size still runs, and keeps its proof, at
    // the other sizes.
    let failed = false;
    await withSideBuilds(async (builds) => {
      for (const size of SIZE_NAMES) {
        if (stopped) break;
        if ((await verify(chosen, context, { size, builds })) !== 0) {
          failed = true;
        }
      }
    });
    const write = (
      baseDir: string,
      baseName: string,
      setup: Pick<GalleryTimings, 'dependencyCheckMs' | 'worktreeSetupMs'> = {}
    ) => {
      const headDir = join(root, PROOF_PATH);
      const started = Date.now();
      const galleries = writeGallery({
        headDir,
        baseDir,
        baseName,
        features: chosen,
        outDir,
      });
      const galleryMs = Date.now() - started;
      const runs = (
        [
          ['head', headDir],
          ['base', baseDir],
        ] as const
      ).flatMap(([side, dir]) =>
        SIZE_NAMES.flatMap((size) => {
          const timings = readTimings(join(dir, SIZES[size].folder));
          return timings ? [{ side, size, ...timings }] : [];
        })
      );
      writeTimings(outDir, {
        ...setup,
        galleryMs,
        runs,
      } satisfies GalleryTimings);
      return galleries;
    };
    const runBase = ({
      ref,
      commit,
      dependencyCheckMs,
      guiVersion,
    }: Exclude<Base, { proofDir: string }>) => {
      const setupStarted = Date.now();
      return withCheckout(root, commit, async (checkout) => {
        const worktreeSetupMs = Date.now() - setupStarted;
        const shared = features(checkout).filter((feature) =>
          chosen.includes(feature)
        );
        await withSideBuilds(async (builds) => {
          for (const size of shared.length > 0 ? sizesOf(checkout) : []) {
            if (stopped) break;
            await verify(
              shared,
              { ...context, root: checkout, print: () => {} },
              { size, builds, guiVersion }
            );
          }
        });
        return stopped
          ? null
          : write(join(checkout, PROOF_PATH), ref, {
              dependencyCheckMs,
              worktreeSetupMs,
            });
      });
    };
    let galleries = null;
    if (!stopped) {
      galleries =
        'proofDir' in base
          ? write(base.proofDir, relative(root, base.proofDir))
          : await runBase(base);
    }
    if (!galleries) {
      print('The run stopped before the gallery.');
      return 1;
    }
    const all = galleries.flatMap(({ feature, sizes }) =>
      sizes.map((entry) => ({ feature, ...entry }))
    );
    for (const { feature, size, rows } of all) {
      const marked = rows.filter(isMarked).length;
      if (marked > 0) {
        print(
          `${feature}, ${sizeLabel(size)}: ${marked} of ${rows.length} steps marked.`
        );
      }
    }
    for (const line of markedBySize(galleries)) print(line);
    print(`Gallery in ${relative(root, join(outDir, 'index.html'))}.`);
    return failed ? 1 : 0;
  } finally {
    process.off('SIGINT', stop);
    process.off('SIGTERM', stop);
  }
}

// The real path of a path that need not exist yet. A link leads to its
// target, also when the target does not exist yet, and a loop of links leads
// nowhere. Otherwise it is the real path of the nearest folder that exists,
// followed by the rest.
function realPath(path: string): string {
  try {
    return realpathSync(path);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ELOOP') return path;
  }
  if (lstatSync(path, { throwIfNoEntry: false })?.isSymbolicLink()) {
    return realPath(resolve(dirname(path), readlinkSync(path)));
  }
  return join(realPath(dirname(path)), basename(path));
}

// Whether the folder is the parent or inside it.
function holds(parent: string, folder: string): boolean {
  const path = relative(parent, folder);
  return path !== '..' && !path.startsWith(`..${sep}`) && !isAbsolute(path);
}

// Whether the path, or a path that it holds at any depth, lies in one of the
// folders or holds one. It follows each link.
function overlaps(
  path: string,
  folders: string[],
  seen = new Set<string>()
): boolean {
  const real = realPath(path);
  if (folders.some((folder) => holds(folder, real) || holds(real, folder))) {
    return true;
  }
  if (
    seen.has(real) ||
    !lstatSync(real, { throwIfNoEntry: false })?.isDirectory()
  ) {
    return false;
  }
  seen.add(real);
  return readdirSync(real).some((entry) =>
    overlaps(join(real, entry), folders, seen)
  );
}

// The version that this checkout shows, for the builds of the base, or undefined
// when package.json has another version there, as for a release.
function versionForBase(root: string, commit: string): string | undefined {
  const versionIn = (packageJson: string) =>
    (JSON.parse(packageJson) as { version?: unknown }).version;
  const here = readFileSync(join(root, 'package.json'), 'utf8');
  const there = git(root, 'show', `${commit}:package.json`);
  return versionIn(here) === versionIn(there)
    ? readGuiVersion(root)
    : undefined;
}

// The base that the options name, or an error message.
function chooseBase(
  root: string,
  ref: string | undefined,
  proof: string | undefined
): Base | string {
  if (proof !== undefined) {
    const proofDir = resolve(proof);
    if (!existsSync(proofDir) || !statSync(proofDir).isDirectory()) {
      return `No folder ${proof} for --base-proof.`;
    }
    // The run replaces the proof of this checkout and the gallery before it
    // reads the proof of the base, so that proof must be in neither folder,
    // also through a link.
    const replaced = [PROOF_PATH, GALLERY_PATH].map((path) =>
      realPath(join(root, path))
    );
    if (overlaps(proofDir, replaced)) {
      return (
        `The folder ${proof} of --base-proof overlaps ${PROOF_PATH}/ or ${GALLERY_PATH}/, which the run replaces, or links into one.` +
        ` Copy the proof of the base to another folder, and pass that folder.`
      );
    }
    return { proofDir };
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
  const checkStarted = Date.now();
  try {
    git(root, 'diff', '--quiet', commit, '--', ...DEPENDENCY_INPUTS);
  } catch {
    return (
      `The base ${name} has other dependencies than this checkout: ${DEPENDENCY_INPUTS.join(', ')} differ.` +
      ` Run pnpm verify in a checkout of the base, and pass its reports/verify folder with --base-proof.`
    );
  }
  const dependencyCheckMs = Date.now() - checkStarted;
  const guiVersion = versionForBase(root, commit);
  return { ref: name, commit, dependencyCheckMs, guiVersion };
}

// Why the features cannot run against the URL of --url, or null.
function urlProblem(url: string, chosen: string[]): string | null {
  const protocol = URL.parse(url)?.protocol;
  if (protocol !== 'https:' && protocol !== 'http:') {
    return `--url needs an http or https URL, not ${url}.`;
  }
  if (chosen.length === 0) return '--url needs the features to run.';
  if (chosen.includes('offline')) {
    return 'The offline journey serves builds of its own, so it cannot run with --url.';
  }
  return null;
}

/** The render counts as a Markdown table, the most settled renders first. */
function rendersTable({ typing, settled }: RenderCountResult): string {
  const rows = Object.entries(settled.renders)
    .sort(([a, x], [b, y]) => y - x || (a < b ? -1 : 1))
    .map(([name, count]) => [name, typing.renders[name] ?? 0, count]);
  return [
    ['Component', 'Typing', 'Settled'],
    ['---', '---:', '---:'],
    ['Commits', typing.commits, settled.commits],
    ...rows,
  ]
    .map((cells) => `| ${cells.join(' | ')} |`)
    .join('\n');
}

async function countRenders({
  root,
  runPlaywright,
  print,
}: Context): Promise<number> {
  const folder = join(root, RENDERS_PATH);
  rmSync(folder, { recursive: true, force: true });
  mkdirSync(folder, { recursive: true });
  const log = join(folder, 'playwright.log');
  const status = await runPlaywright({
    root,
    env: { VERIFY_RENDERS: 'true' },
    log,
  });
  const file = join(folder, 'result.json');
  if (status !== 0 || !existsSync(file)) {
    print(`The render count failed. Read ${relative(root, log)}.`);
    return 1;
  }
  const result = JSON.parse(readFileSync(file, 'utf8')) as RenderCountResult;
  print(`React ${result.reactVersion}\n\n${rendersTable(result)}\n`);
  print(`Render counts in ${relative(root, file)}.`);
  return 0;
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

/** Runs Playwright in this checkout. */
export const checkoutContext: Context = {
  root: fileURLToPath(new URL('../..', import.meta.url)),
  runPlaywright,
  print: (line) => console.log(line),
};

export async function main(
  args: string[],
  context: Context = checkoutContext
): Promise<number> {
  let parsed;
  try {
    parsed = parseArgs({
      args,
      allowPositionals: true,
      options: {
        renders: { type: 'boolean' },
        list: { type: 'boolean' },
        doctor: { type: 'boolean' },
        help: { type: 'boolean', short: 'h' },
        gallery: { type: 'boolean' },
        base: { type: 'string' },
        'base-proof': { type: 'string' },
        url: { type: 'string' },
      },
    });
  } catch (error) {
    console.error(`${(error as Error).message}\n${USAGE}`);
    return 2;
  }
  const { values, positionals } = parsed;
  const modes = [
    values.renders,
    values.list,
    values.doctor,
    values.help,
  ].filter(Boolean);
  const galleryOptions = [
    values.gallery,
    values.base !== undefined,
    values['base-proof'] !== undefined,
  ];
  if (
    modes.length > 1 ||
    (modes.length === 1 &&
      (positionals.length > 0 ||
        galleryOptions.some(Boolean) ||
        values.url !== undefined))
  ) {
    console.error(
      `--renders, --list, --doctor, and --help take no feature and no other option.\n${USAGE}`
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
  if (values.url !== undefined && values.gallery) {
    console.error(`Choose --url or --gallery, not both.\n${USAGE}`);
    return 2;
  }
  if (values.help) {
    context.print(USAGE);
    return 0;
  }
  if (values.doctor) return doctor(context);
  if (values.renders) return countRenders(context);

  const available = features(context.root);
  if (values.list) {
    for (const feature of available) context.print(feature);
    return 0;
  }
  // The proof of a feature at the desktop size goes to
  // reports/verify/<feature>/, beside the proof folder of each other size,
  // so a run of a journey with the name of such a folder would remove that
  // proof.
  const clashes = SIZE_NAMES.map((size) => SIZES[size].folder).filter(
    (folder) => available.includes(folder)
  );
  if (clashes.length > 0) {
    for (const folder of clashes) {
      console.error(
        `${join(JOURNEYS_PATH, `${folder}${JOURNEY_SUFFIX}`)} has the name of the folder ${join(PROOF_PATH, folder)}/, which holds the proof of another size. Rename the journey.`
      );
    }
    return 2;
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
  if (values.url !== undefined) {
    const problem = urlProblem(values.url, positionals);
    if (problem) {
      console.error(`${problem}\n${USAGE}`);
      return 2;
    }
  }
  const chosen = positionals.length > 0 ? [...new Set(positionals)] : available;
  if (!values.gallery) return verify(chosen, context, { url: values.url });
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
