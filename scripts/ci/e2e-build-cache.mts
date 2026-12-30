// Prepares the production builds that the browser tests serve on a developer's
// machine:
//
//   E2E_BUILDS='[{"outDir":"dist","env":{"VITE_BUILD_ID":"..."}}]' \
//     node scripts/ci/e2e-build-cache.mts
//
// The script does what `pnpm build` does: it prepares the engine, and then runs
// `vite build` for each build of E2E_BUILDS, all at the same time. It keeps a
// copy of each build in node_modules/.cache/e2e-builds with a hash of what the
// build read. When the hash is the same in a later run, the script gives the
// copy the build ID of that run, as stamp-build-id.mts describes, and does not
// run `vite build`. PLAYWRIGHT_FORCE_BUILD=1 builds again and replaces the
// copy. playwright.config.mts does not use this script when CI is set.
import { execFile, execFileSync, spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { once } from 'node:events';
import {
  existsSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { cp } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { promisify } from 'node:util';
import { hashFiles } from './check-reproducible-build.mts';
import { readGuiVersion } from './gui-version.mts';

export interface E2eBuild {
  /** The folder that the build writes, relative to the repository. */
  outDir: string;
  /** The variables of the build, with its VITE_BUILD_ID. */
  env: Record<string, string>;
}

/**
 * The files and folders that `vite build` reads. The engine is the one that
 * patch/patch_ergogen.sh prepared, and the lockfile in node_modules is that of
 * the installed packages.
 */
const inputs = [
  '.browserslistrc',
  '.env',
  '.env.local',
  '.env.production',
  '.env.production.local',
  'index.html',
  'node_modules/.ergogen-engine/package.json',
  'node_modules/.ergogen-engine/src',
  'node_modules/.pnpm/lock.yaml',
  'package.json',
  'pnpm-lock.yaml',
  'public',
  'scripts/ci/e2e-build-cache.mts',
  'scripts/llms',
  'src',
  'tsconfig.json',
  'vite.config.mts',
];

/**
 * The environment variables that change a build. Playwright sets another one,
 * BROWSERSLIST_IGNORE_OLD_DATA, only in a run that compiles a changed test.
 */
const inputVariable =
  /^(VITE_.*|BROWSERSLIST|BROWSERSLIST_ENV|ERGOGEN_VERSION|NODE_ENV|PUBLIC_URL)$/;

function hashInputs(
  root: string,
  env: NodeJS.ProcessEnv,
  guiVersion: string
): string {
  const variables = Object.entries(env)
    // Each run has its own build ID, which stamp-build-id.mts replaces.
    .filter(([name]) => inputVariable.test(name) && name !== 'VITE_BUILD_ID')
    .sort(([a], [b]) => (a < b ? -1 : 1));
  const files = inputs
    .filter((input) => existsSync(join(root, input)))
    .map((input) => [input, hashInput(join(root, input))]);
  return createHash('sha256')
    .update(JSON.stringify([process.version, guiVersion, variables, files]))
    .digest('hex');
}

function hashInput(path: string): string | [string, string][] {
  if (statSync(path).isDirectory()) return [...hashFiles(path)];
  return createHash('sha256').update(readFileSync(path)).digest('hex');
}

/**
 * Writes the build to its folder, from the copy of an earlier run when nothing
 * that the build reads changed since, and otherwise with `runBuild`.
 */
export async function prepareBuild(
  { outDir, env }: E2eBuild,
  {
    root,
    baseEnv,
    guiVersion,
    runBuild,
  }: {
    root: string;
    baseEnv: NodeJS.ProcessEnv;
    /** Reads the version of the app, which a new commit can change. */
    guiVersion: () => string;
    runBuild: (outDir: string, env: NodeJS.ProcessEnv) => Promise<void>;
  }
): Promise<'reused' | 'built'> {
  const buildEnv = { ...baseEnv, ...env };
  const output = join(root, outDir);
  const entry = join(root, 'node_modules/.cache/e2e-builds', outDir);
  const copy = join(entry, 'build');
  const hashFile = join(entry, 'inputs.sha256');
  const hash = hashInputs(root, buildEnv, guiVersion());

  if (
    baseEnv.PLAYWRIGHT_FORCE_BUILD !== '1' &&
    existsSync(hashFile) &&
    readFileSync(hashFile, 'utf8') === hash
  ) {
    await promisify(execFile)(process.execPath, [
      join(import.meta.dirname, 'stamp-build-id.mts'),
      copy,
      output,
      env.VITE_BUILD_ID!,
    ]);
    return 'reused';
  }

  await runBuild(outDir, buildEnv);
  rmSync(entry, { recursive: true, force: true });
  // A file or a version that changed during the build may be in it or not.
  if (hashInputs(root, buildEnv, guiVersion()) === hash) {
    await cp(output, copy, { recursive: true });
    // The hash comes last, so a copy that was interrupted is never reused.
    writeFileSync(hashFile, hash);
  }
  return 'built';
}

async function viteBuild(outDir: string, env: NodeJS.ProcessEnv) {
  // Vite refuses a second build of a project at the same time unless it gets
  // --bypass-lock.
  const child = spawn(
    process.execPath,
    [
      'node_modules/vite/bin/vite.js',
      'build',
      '--outDir',
      outDir,
      '--bypass-lock',
    ],
    { env, stdio: 'inherit' }
  );
  const [code] = await once(child, 'close');
  if (code !== 0) throw new Error(`The build of ${outDir} failed.`);
}

async function main() {
  const builds = JSON.parse(process.env.E2E_BUILDS ?? '[]') as E2eBuild[];
  // The script `build-ergogen` of package.json, without the seconds that pnpm
  // takes to start.
  execFileSync('sh', ['patch/patch_ergogen.sh'], { stdio: 'inherit' });
  const root = resolve('.');
  const results = await Promise.allSettled(
    builds.map(async (build) => {
      const result = await prepareBuild(build, {
        root,
        baseEnv: process.env,
        guiVersion: () => readGuiVersion(root),
        runBuild: viteBuild,
      });
      // Playwright prints only the errors stream of a server.
      process.stderr.write(`[e2e-build-cache] ${build.outDir}: ${result}\n`);
    })
  );
  for (const result of results) {
    if (result.status === 'rejected') throw result.reason;
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) await main();
