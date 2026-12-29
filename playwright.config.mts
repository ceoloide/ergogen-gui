import { defineConfig, devices, type Project } from '@playwright/test';
import { createServer, type Server } from 'node:net';
import { randomUUID } from 'node:crypto';
import { reachNoHostName } from './e2e/utils/hostNames';
import type { E2eBuild } from './scripts/ci/e2e-build-cache.mts';

// PLAYWRIGHT_PROJECTS chooses the projects to run, and so the servers to build
// and start: `root` for the root build only, `extras` for the subpath, update,
// and dev projects only, or every project when it is unset or empty.
const selection = process.env.PLAYWRIGHT_PROJECTS ?? '';
if (!['', 'root', 'extras'].includes(selection)) {
  throw new Error(
    `PLAYWRIGHT_PROJECTS must be root, extras, or empty, got '${selection}'`
  );
}
const runsRoot = selection !== 'extras';
const runsExtras = selection !== 'root';

// CI builds each app in the command of its server. Elsewhere the first server
// prepares every build at once with scripts/ci/e2e-build-cache.mts, which
// reuses a build when nothing that it reads changed since.
const buildsInServers = !!process.env.CI;

// Reserve distinct available loopback ports. strictPort makes a subsequent
// collision fail explicitly; Playwright must never silently reuse a different
// checkout. All sockets stay open until every port is chosen so none repeats.
const portVariables = [
  ...(runsRoot ? ['PLAYWRIGHT_TEST_PORT'] : []),
  ...(runsExtras
    ? [
        'PLAYWRIGHT_SUBPATH_PORT',
        'PLAYWRIGHT_UPDATE_PORT',
        'PLAYWRIGHT_DEV_PORT',
      ]
    : []),
].filter((name) => !process.env[name]);
const listen = () =>
  new Promise<Server>((resolve, reject) => {
    const server = createServer();
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
const reserved = await Promise.all(
  portVariables.map(async (name) => ({ name, server: await listen() }))
);
for (const { name, server } of reserved) {
  const address = server.address();
  if (!address || typeof address === 'string') {
    throw new Error('Could not allocate a browser-test port');
  }
  process.env[name] = String(address.port);
}
await Promise.all(
  reserved.map(
    ({ server }) =>
      new Promise<void>((resolve, reject) =>
        server.close((error) => (error ? reject(error) : resolve()))
      )
  )
);
// Playwright reloads configuration in worker processes; share only this run's
// selected ports and identities through their inherited environment.
const identity = (name: string) => (process.env[name] ??= randomUUID());
const urlOf = (variable: string, path: string) =>
  `http://127.0.0.1:${process.env[variable]}${path}`;

// The default build, served at the domain root.
const buildId = identity('PLAYWRIGHT_BUILD_ID');
const baseURL = urlOf('PLAYWRIGHT_TEST_PORT', '');

// `pnpm exec` can take seconds to start, and Playwright starts the servers one
// after the other.
const vite = 'node node_modules/vite/bin/vite.js';

// Vite otherwise starts only one preview server and one dev server for each
// project, whatever their ports and folders.
const preview = (outDir: string, variable: string) =>
  `${vite} preview --outDir ${outDir} --host 127.0.0.1 --port ${process.env[variable]} --strictPort --bypass-lock`;

const rootProject = {
  name: 'chromium',
  testIgnore: ['**/service-worker-update.spec.ts', '**/dev-server.spec.ts'],
  metadata: { buildId, baseURL },
  use: { ...devices['Desktop Chrome'], baseURL },
};

const rootBuild: E2eBuild = {
  outDir: 'dist',
  env: {
    VITE_BUILD_ID: buildId,
    // A tag ID that starts with G-TEST makes the app send usage metrics from
    // this loopback host, as a real one does from a public host. The fixture
    // of e2e/fixtures.ts blocks those requests, and release-image.spec.ts
    // checks that `pnpm release:image` blocks them too.
    VITE_GTAG_ID: 'G-TESTE2E',
    VITE_PUBLIC_URL: '',
    PUBLIC_URL: '',
  },
};

const rootServer = {
  env: rootBuild.env,
  command:
    (buildsInServers ? 'pnpm build && ' : '') +
    preview('dist', 'PLAYWRIGHT_TEST_PORT'),
  url: `${baseURL}/build-id.txt`,
  reuseExistingServer: false,
  timeout: 180 * 1000,
};

// A build below a subpath, as on a GitHub project page, and the next build of
// the same base for the update drill, a copy of the first build with another
// build ID. The drill gets its own server and copy of the first build, because
// it deploys the next build over the files it serves.
const subpathProjectsAndServers = () => {
  const subpath = '/ergogen-gui/';
  // The first server can prepare this build too, and must not pass on its tag ID.
  const subpathEnv = {
    VITE_GTAG_ID: '',
    VITE_PUBLIC_URL: subpath,
    PUBLIC_URL: '',
  };
  const subpathBuildId = identity('PLAYWRIGHT_SUBPATH_BUILD_ID');
  const nextBuildId = identity('PLAYWRIGHT_SUBPATH_NEXT_BUILD_ID');
  const subpathURL = urlOf('PLAYWRIGHT_SUBPATH_PORT', subpath);
  const updateURL = urlOf('PLAYWRIGHT_UPDATE_PORT', subpath);
  const build: E2eBuild = {
    outDir: 'dist-subpath',
    env: { ...subpathEnv, VITE_BUILD_ID: subpathBuildId },
  };

  return {
    builds: [build],
    projects: [
      {
        name: 'chromium-subpath',
        testMatch: ['**/base-path.spec.ts', '**/service-worker.spec.ts'],
        metadata: { buildId: subpathBuildId, baseURL: subpathURL },
        use: { ...devices['Desktop Chrome'], baseURL: subpathURL },
      },
      {
        name: 'chromium-subpath-update',
        testMatch: '**/service-worker-update.spec.ts',
        metadata: {
          buildId: subpathBuildId,
          baseURL: updateURL,
          nextBuildId,
          nextBuildDir: 'dist-subpath-next',
          servedDir: 'dist-subpath-served',
        },
        // Its worker's requests to other hosts fail here, not in the fixture
        // (see e2e/fixtures.ts).
        use: {
          ...devices['Desktop Chrome'],
          baseURL: updateURL,
          launchOptions: { args: reachNoHostName },
        },
      },
    ],
    webServer: [
      {
        env: build.env,
        command:
          (buildsInServers
            ? 'pnpm exec vite build --outDir dist-subpath && '
            : '') +
          `node scripts/ci/stamp-build-id.mts dist-subpath dist-subpath-next ${nextBuildId}` +
          ` && ${preview('dist-subpath', 'PLAYWRIGHT_SUBPATH_PORT')}`,
        url: `${subpathURL}build-id.txt`,
        reuseExistingServer: false,
        timeout: 240 * 1000,
      },
      {
        env: subpathEnv,
        command:
          'rm -rf dist-subpath-served && cp -R dist-subpath dist-subpath-served' +
          ` && ${preview('dist-subpath-served', 'PLAYWRIGHT_UPDATE_PORT')}`,
        url: `${updateURL}build-id.txt`,
        reuseExistingServer: false,
        timeout: 60 * 1000,
      },
    ],
  };
};

// The dev server of `pnpm dev`. Playwright starts it after the root build, or
// after the subpath build when the root build does not run, either of which
// prepares the engine that it serves.
const devProjectsAndServers = () => {
  const devBuildId = identity('PLAYWRIGHT_DEV_BUILD_ID');
  const devURL = urlOf('PLAYWRIGHT_DEV_PORT', '');
  return {
    builds: [],
    projects: [
      {
        name: 'chromium-dev',
        testMatch: '**/dev-server.spec.ts',
        metadata: { buildId: devBuildId, baseURL: devURL },
        use: { ...devices['Desktop Chrome'], baseURL: devURL },
      },
    ],
    webServer: [
      {
        // BROWSER=none keeps Vite from opening a browser (server.open).
        env: {
          VITE_BUILD_ID: devBuildId,
          VITE_PUBLIC_URL: '',
          PUBLIC_URL: '',
          BROWSER: 'none',
        },
        command: `${vite} --host 127.0.0.1 --port ${process.env.PLAYWRIGHT_DEV_PORT} --strictPort --bypass-lock`,
        url: `${devURL}/build-id.txt`,
        reuseExistingServer: false,
        timeout: 60 * 1000,
      },
    ],
  };
};

const extras = runsExtras
  ? [subpathProjectsAndServers(), devProjectsAndServers()]
  : [];
const [firstServer, ...otherServers] = [
  ...(runsRoot ? [rootServer] : []),
  ...extras.flatMap(({ webServer }) => webServer),
];
const builds = [
  ...(runsRoot ? [rootBuild] : []),
  ...extras.flatMap((extra) => extra.builds),
];
if (!buildsInServers) {
  firstServer!.command = `node scripts/ci/e2e-build-cache.mts && ${firstServer!.command}`;
  firstServer!.env = {
    ...firstServer!.env,
    E2E_BUILDS: JSON.stringify(builds),
  };
} else if (!runsRoot) {
  // Without the root build, whose `pnpm build` runs prebuild, the first subpath
  // build prepares the engine itself.
  firstServer!.command = `pnpm run build-ergogen && ${firstServer!.command}`;
}

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  timeout: 60000,
  workers: process.env.CI ? 2 : undefined,
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['junit', { outputFile: 'reports/browser.xml' }],
  ],
  globalSetup: './e2e/global-setup.ts',
  use: {
    // A service worker installs and precaches the app in every new context,
    // and serves its own copy of the worker scripts, which page.route does not
    // see. A spec that tests it sets `serviceWorkers: 'allow'`.
    serviceWorkers: 'block',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    ...(runsRoot ? [rootProject] : []),
    ...extras.flatMap(({ projects }): Project[] => projects),
  ],
  // Playwright starts these in order: the first one also prepares the engine.
  webServer: [firstServer!, ...otherServers],
});
