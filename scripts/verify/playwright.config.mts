// The Playwright configuration of `pnpm verify`. Run the script
// scripts/verify/verify.mts, which sets the VERIFY_ variables, chooses the
// journeys, and keeps the proof of a journey that could not run.
//
// The configuration builds the app with its own build ID into its own folder
// and serves it with `vite preview` on a free loopback port. When the offline
// journey runs, it also builds the next version of the app with another build
// ID, and serves a copy of the first build on a second port, because that
// journey deploys the next version over the files of its server.
// e2e/global-setup.ts stops the run unless each server answers with the build
// ID of the first build. Chromium then runs the journeys of e2e/journeys/ one
// at a time, or four at a time when CI is set, without retries. VERIFY_WORKERS
// sets another number of journeys at a time. The steps of one journey always
// run in order. The offline journey starts first, because its own project comes
// first and Playwright starts the journeys in the order of the projects.
//
// The builds go to VERIFY_BUILDS_DIR, which `pnpm verify --gallery` sets to
// one folder for every size of one side, or else to VERIFY_BUILD_DIR, the
// folder of the run. A build that exits with status 0 leaves a marker beside
// its folder, and a run leaves out each build whose marker exists, so a later
// size serves the same build. The copy that the offline journey writes to is
// always in the folder of the run.
//
// The servers mark in the folder of the run when each build starts and ends and
// when the servers answer (see readServerTimings in proof.mts).
//
// With VERIFY_URL, which `pnpm verify --url` sets, the journeys run against
// the app at that URL, such as the preview of a pull request. The
// configuration then builds and serves nothing and checks no build ID, and
// the offline journey does not run. VERIFY_TAGGED, which `pnpm release:health`
// sets with VERIFY_URL, says that the app can have an analytics tag.
//
// VERIFY_SIZE, which `pnpm verify --gallery` sets, names the size of SIZES in
// proof.mts that the browser emulates, with the options of that size. The
// proof goes to the folder of that size. Without it, the journeys run at the
// desktop size.
//
// VERIFY_GUI_VERSION, which `pnpm verify --gallery` sets for the runs of its
// base, is the version that the builds show. vite.config.mts reads it.
//
// VERIFY_RENDERS, which `pnpm verify --renders` sets, runs no journey. It counts
// the renders of the app (see e2e/journeys/typing.renders.ts) on the dev
// server of Vite, because a production build shortens the component names.
import { randomUUID } from 'node:crypto';
import { existsSync } from 'node:fs';
import { createServer, type Server } from 'node:net';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from '@playwright/test';
import { reachNoHostName } from '../../e2e/utils/hostNames';
import {
  gitState,
  JOURNEY_SUFFIX,
  markFile,
  proofPath,
  RENDERS_PATH,
  SIZES,
  type Size,
} from './proof.mts';

const root = fileURLToPath(new URL('../..', import.meta.url));

// Chooses free loopback ports. Each socket stays open until every port is
// chosen, so no port repeats. The share journey shows a link that holds the
// port. The fonts of the app draw each digit with the same width, except the
// pair 11, whose digits stand closer. So no port holds that pair, and the link
// has the same width in every run.
async function freeLoopbackPorts(count: number): Promise<string[]> {
  const servers = await Promise.all(
    Array.from(
      { length: count },
      () =>
        new Promise<Server>((resolve, reject) => {
          const server = createServer();
          server.on('error', reject);
          server.listen(0, '127.0.0.1', () => resolve(server));
        })
    )
  );
  const ports = servers.map((server) => {
    const address = server.address();
    if (!address || typeof address === 'string') {
      throw new Error('Could not choose a port for pnpm verify');
    }
    return String(address.port);
  });
  // Ports that are still open cannot come back from the next call.
  const even = ports.filter((port) => !port.includes('11'));
  const others =
    even.length < count ? await freeLoopbackPorts(count - even.length) : [];
  await Promise.all(
    servers.map((server) => new Promise((resolve) => server.close(resolve)))
  );
  return [...even, ...others];
}

// Playwright loads this file again in its worker process. The worker inherits
// these variables, so both processes see the same run.
const env = process.env;
if (env.VERIFY_PORT === undefined || env.VERIFY_OFFLINE_PORT === undefined) {
  [env.VERIFY_OFFLINE_PORT, env.VERIFY_PORT] = await freeLoopbackPorts(2);
}
const buildId = (env.VERIFY_BUILD_ID ??= randomUUID());
const nextBuildId = (env.VERIFY_NEXT_BUILD_ID ??= randomUUID());
// verify.mts removes the folder of the run after the run, and the gallery
// removes the folder of the builds after the last size of a side.
const buildDir = (env.VERIFY_BUILD_DIR ??= join(
  tmpdir(),
  `ergogen-gui-verify-${buildId}`
));
const buildsDir = env.VERIFY_BUILDS_DIR ?? buildDir;
const appDir = join(buildsDir, 'app');
const nextBuildDir = join(buildsDir, 'next');
const servedDir = join(buildDir, 'served');
if (env.VERIFY_COMMIT === undefined) {
  const { commit, dirty } = gitState(root);
  env.VERIFY_COMMIT = commit;
  env.VERIFY_DIRTY = String(dirty);
}
const size = (env.VERIFY_SIZE ?? 'desktop') as Size;
if (!(size in SIZES)) {
  throw new Error(`No size ${size} in SIZES of scripts/verify/proof.mts`);
}
const { use } = SIZES[size];
const workerCount = env.VERIFY_WORKERS ?? (env.CI ? '4' : '1');
const workers = Number(workerCount);
if (!/^[1-9]\d*$/.test(workerCount) || workers > 64) {
  throw new Error(
    `VERIFY_WORKERS must be a whole number from 1 to 64, got "${workerCount}"`
  );
}
const countsRenders = env.VERIFY_RENDERS === 'true';
const proofDir = join(root, countsRenders ? RENDERS_PATH : proofPath(size));
const deployed = env.VERIFY_URL !== undefined;
const baseURL = env.VERIFY_URL ?? `http://127.0.0.1:${env.VERIFY_PORT}`;
const offlineURL = `http://127.0.0.1:${env.VERIFY_OFFLINE_PORT}`;
const features = env.VERIFY_FEATURES?.split(',').filter(Boolean);
const offlineJourney = `**/offline${JOURNEY_SUFFIX}`;
const runsOffline =
  !deployed && (!features?.length || features.includes('offline'));

// The tag ID starts with G-TEST, so the app sends usage metrics from this
// loopback host, as it does from a public host with a real tag ID. The fixture
// of e2e/fixtures.ts blocks those requests, and the analytics journey answers
// them itself.
const buildEnv = {
  VITE_GTAG_ID: 'G-TESTJOURNEY',
  VITE_PUBLIC_URL: '',
  PUBLIC_URL: '',
};
// Vite otherwise starts only one preview server for each project, whatever its
// port and folder.
const serve = (dir: string, port: string | undefined) =>
  `pnpm exec vite preview --outDir ${JSON.stringify(dir)}` +
  ` --host 127.0.0.1 --port ${port} --strictPort --bypass-lock`;
// Marks the start, then runs the build command, followed by the creation of its
// marker, or no build when the marker exists. `&&` creates the marker only when
// the build succeeds.
const buildOnce = (name: 'app' | 'next', dir: string, build: string) => {
  const marker = `${dir}.built`;
  const started = markFile(buildDir, `${name}-started`);
  const built = markFile(buildDir, `${name}-built`);
  return (
    `mkdir -p ${JSON.stringify(dirname(started))}` +
    ` && touch ${JSON.stringify(started)} && ` +
    (existsSync(marker)
      ? ''
      : `${build} --outDir ${JSON.stringify(dir)} --emptyOutDir` +
        ` && touch ${JSON.stringify(marker)} ${JSON.stringify(built)} && `)
  );
};
const runMetadata = {
  proofDir,
  commit: env.VERIFY_COMMIT,
  dirty: env.VERIFY_DIRTY === 'true',
};

export default defineConfig({
  testDir: join(root, 'e2e', 'journeys'),
  testMatch: features?.length
    ? features.map((feature) => `**/${feature}${JOURNEY_SUFFIX}`)
    : `**/*${JOURNEY_SUFFIX}`,
  outputDir: join(proofDir, 'traces'),
  forbidOnly: true,
  fullyParallel: false,
  workers,
  retries: 0,
  timeout: 120_000,
  reporter: [['list']],
  ...(!deployed && {
    globalSetup: [
      ...(countsRenders
        ? []
        : [join(root, 'scripts', 'verify', 'servers-ready.mts')]),
      join(root, 'e2e', 'global-setup.ts'),
    ],
  }),
  use: { trace: 'retain-on-failure', screenshot: 'off' },
  projects: countsRenders ? [rendersProject()] : journeyProjects(),
  webServer: deployed ? [] : countsRenders ? [devServer()] : localServers(),
});

function journeyProjects() {
  return [
    ...(runsOffline
      ? [
          {
            name: 'verify-offline',
            testMatch: offlineJourney,
            metadata: {
              ...runMetadata,
              buildId,
              baseURL: offlineURL,
              nextBuildId,
              nextBuildDir,
              servedDir,
            },
            // The requests of its service worker to other hosts fail here, not
            // in the fixture (see e2e/fixtures.ts).
            use: {
              ...use,
              baseURL: offlineURL,
              launchOptions: {
                args: [...use.launchOptions.args, ...reachNoHostName],
              },
            },
          },
        ]
      : []),
    {
      name: 'verify',
      testIgnore: offlineJourney,
      metadata: {
        ...runMetadata,
        buildId: deployed ? '' : buildId,
        baseURL,
        deployed,
        tagged: env.VERIFY_TAGGED === 'true',
      },
      use: { ...use, baseURL },
    },
  ];
}

function rendersProject() {
  return {
    name: 'renders',
    testMatch: '**/typing.renders.ts',
    metadata: { proofDir, buildId, baseURL },
    use: { ...use, baseURL },
  };
}

// `pnpm dev` prepares the engine first. The app has no analytics tag.
function devServer() {
  return {
    command: `pnpm dev --host 127.0.0.1 --port ${env.VERIFY_PORT} --strictPort --bypass-lock`,
    cwd: root,
    // BROWSER=none keeps Vite from opening a browser. `--open false` does not:
    // Vite then opens the path /false.
    env: {
      ...buildEnv,
      VITE_GTAG_ID: '',
      VITE_BUILD_ID: buildId,
      BROWSER: 'none',
    },
    url: `${baseURL}/build-id.txt`,
    reuseExistingServer: false,
    timeout: 60_000,
  };
}

// Playwright starts these servers one after another, so the second one can
// copy the build of the first, which also prepared the engine, and no two
// builds run at the same time.
function localServers() {
  return [
    {
      command:
        buildOnce('app', appDir, 'pnpm build') + serve(appDir, env.VERIFY_PORT),
      cwd: root,
      env: { ...buildEnv, VITE_BUILD_ID: buildId },
      url: `${baseURL}/build-id.txt`,
      reuseExistingServer: false,
      timeout: 240_000,
    },
    ...(runsOffline
      ? [
          {
            command:
              buildOnce('next', nextBuildDir, 'pnpm exec vite build') +
              `cp -R ${JSON.stringify(appDir)} ${JSON.stringify(servedDir)}` +
              ` && ${serve(servedDir, env.VERIFY_OFFLINE_PORT)}`,
            cwd: root,
            env: { ...buildEnv, VITE_BUILD_ID: nextBuildId },
            url: `${offlineURL}/build-id.txt`,
            reuseExistingServer: false,
            timeout: 240_000,
          },
        ]
      : []),
  ];
}
