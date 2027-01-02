# Architecture and source layout

Part of the [Development guide](../../DEVELOPMENT.md).

## Source layout

The code of the app is in three folders of `src`. `src/shared` holds what
several features use, `src/features` has one folder for each feature, and
`src/app` puts the features together in the page. State that several components
share is in stores outside React, as described below.

In `src/shared`, `ui` holds components, `theme/theme.ts` defines theme tokens,
`storage` reads and writes `localStorage`, `platform` wraps the browser, the
build, and the engine version, `analytics` reports events and errors, `types`
holds shared types, and `lib` holds pure logic, which uses neither the DOM nor
React and imports no other module when it runs.
`src/shared/notifications` holds the messages that the banners show, in a store
outside React. Show one with `notify` from
`src/shared/notifications/notificationStore.ts`, and read them with
`useNotifications`.
`src/shared/panels` holds which panels are open, also in a store outside React.
Open or close one with `setPanels` from `src/shared/panels/panelStore.ts`, and
read one with `usePanels((panels) => panels.showSettings)`, so that a component
renders again only when that panel changes.
`src/shared/diagnostics` gives each error that the app reports a code. The
[diagnostics page](../diagnostics.md) lists the codes and how to add one.

`src/features/settings` holds the settings of the user, in a store outside React
that `ergogen:settings` keeps, and `GenOption`, the switch for one of them.
`src/features/settings/settingsRegistry.ts` defines each setting in one entry,
with its default and the check of a stored value. Read and change one with
`const [debug, setDebug] = useSetting('debug')`, or outside a component with
`getSetting` and `setSetting`, all from `src/features/settings`. Change
`autorouting` only with `setAutorouting` from `src/app/workspaceActions.ts`,
which also stops the router. To report a new setting to analytics, add it to
`AppSettings` in `src/app/useAppLifecycle.ts`.
`src/features/configurations` holds the saved configurations and the document in
the editor, which can be a shared preview, in a store outside React that
`ergogen:multi-config` keeps, and `SideNavigation`, the list of saved
configurations. `src/features/configurations/configsReducer.ts` is a pure
reducer with every transition, and
`src/features/configurations/configsStore.ts` applies them and stores the
result. Read a part of the state with `useConfigs(({ configs }) => configs)`, or
outside a render with `getConfigs()`, both from `src/features/configurations`.
`getConfigs()` is up to date as soon as an action returns. A component changes
the state with the functions of `src/app/workspaceActions.ts`, such as
`selectConfig`, which also clear the outputs and keep the routed boards.
`ConfigEditor`, `Injections`, `SideNavigation`, and `Welcome` get these
functions as props. Only `renameConfig` and `updateRealtimeConfigInput`, which
affect nothing else, come from the store.
`src/features/generation` holds the current [generation](generation.md) and its results, in
a store outside React, and the workers that make them. `src/features/generation/generationReducer.ts` is a pure reducer
with every transition, and `src/features/generation/generationStore.ts` runs the Ergogen
and STL workers, sends them each request, drops late answers, and shows the
messages. Read a part of the state with
`useGeneration(({ results }) => results)`, or outside a render with
`getGeneration()`. `src/features/generation/generationTriggers.ts` decides when the app
generates on its own, in a pure function of the inputs that `useAppLifecycle`
passes to `updateGenerationInputs`. `src/features/generation/generationAnalytics.ts`
reports each outcome to analytics.
A component generates with `generateNow` from the store.
`src/features/autorouting` holds the routed boards and the queue of the
[autorouter](autorouter.md), in a store outside React.
`src/features/autorouting/routingReducer.ts` is a pure reducer with every transition, and
`src/features/autorouting/routingStore.ts` runs the queue, stores the boards, and shows the
messages. Read a part of the state with
`useRouting(({ routedPcbs }) => routedPcbs)`, or outside a render with
`getRouting()`, and change it with `startAutoroute`, `cancelAutoroute`, and
`deleteRoutedPcb`. `src/app/workspaceActions.ts` does what also changes other
folders: it resets the routing when the outputs are cleared or **Autorouting**
is turned off, and saves or deletes the stored boards with their configuration.
`src/features/injections/injectionStore.ts` holds the injections.

`src/app/useAppLifecycle.ts` runs what lives as long as the app: the workers,
the autorouter, the settings analytics, and the load of a repository in the page
address. `src/app/App.tsx` calls it once, beside the page.

Production code outside a feature imports it only through its entry, such as
`src/features/sharing/index.ts`, which names each export that other code uses. A
test may import any file of a feature.

ESLint enforces the order `src/shared`, `src/features`, and `src/app`.
`import/no-restricted-paths` checks that each folder imports only from the
folders before it. When code in two folders needs the same thing, move it to the
earlier folder, such as a shared type to `src/shared/types`. `eslint.config.mjs`
names the few tests that may import from a later folder. The rule checks neither
the import through an entry nor the order of the features, which is in
`scripts/codemods/layout.mts`. To check that order, run
`node scripts/codemods/move-feature.mts --check <feature>`.
`import/no-cycle` rejects import cycles in `src`. It skips `import type`
declarations, because the build removes them.

Three more rules for `src` read types from the project of `tsconfig.json`:
`no-floating-promises`, `no-misused-promises`, and
`switch-exhaustiveness-check` of `@typescript-eslint`. An event handler or an
effect that starts asynchronous work must handle its failure. Await the work
where an error is already caught, or add `.catch(reportRejection(...))` from
`src/shared/analytics/reportRejection.ts`, which shows the error to the user and reports
it.

Build the URL of a file that the app serves, such as `ergogen.png`, with
`assetUrl` from `src/shared/platform/assetUrl.ts`, so that it also works below a base
path. ESLint rejects `BASE_URL` in other production code. Show the logo with
`src/shared/ui/Logo.tsx`.

Download a file with `downloadBlob(blob, filename)` from
`src/shared/platform/download.ts`. For a link that stays on the page, get its URL from
`useObjectUrl(blob)` in the same file. Both revoke the URL that they create.
ESLint rejects `createObjectURL` in other production code.

`public/dependencies` contains KiCanvas, which `index.html` loads for PCB
previews, and OpenJSCAD, which `jscad.worker.ts` uses for case previews and STL
conversion. [`SOURCES.json`](../../public/dependencies/SOURCES.json) records the
source, version, size, and SHA-256 of both bundles, and
`tests/agent-rules.test.ts` fails when a bundle differs from it. The build
bundles Ergogen's dependencies, including Maker.js, Bezier, hull, and the KLE
parser, into the Ergogen worker from installed packages. They need no separate
browser-global scripts.

### Timers

A timer guesses when something happens. It is late on a slow machine, and it
can fire after the component is gone. Use the first of these that fits:

1. Do the work at once, in the event handler or in the render that causes it. A
   zero-delay timer that waits for a render is not needed when the value is
   computed during the render.
2. Use CSS for a change of style: a transition, an animation, or a
   `transition-delay`.
3. Use an observer, such as `ResizeObserver` or `IntersectionObserver`, for a
   change of size or visibility.
4. Use a native event, such as `transitionend`, `visibilitychange`, or the
   message of a worker.
5. Pass `AbortSignal.timeout(ms)` to stop waiting for a request.
6. Use `src/shared/platform/timers.ts` when only the time itself marks the moment.

`src/shared/platform/timers.ts` has three helpers:

- `openFilePicker(input)` opens the picker of a file input at once, with no
  timer, because the browser allows it only during an action of the user.
- `useTransientFlag(ms)` returns a flag that turns itself off, and the function
  that raises it. It stops its timer on unmount.
- `startTimer(ms, fn)` calls `fn` once and returns the function that cancels it.
  Return that function from an effect, or call it on unmount.

ESLint rejects `setTimeout` and `setInterval` in other production code. For each
new call of `startTimer` or `useTransientFlag`, write a comment that says why
nothing earlier in the list fits. `timer_helper_calls` in `budgets.json` caps
the calls of all three helpers. Raise it only for such a call, and give the
reason in the pull request.

### Logs

Print with `logger` from `src/shared/platform/logger.ts`, the only module of the page and
its workers that calls `console`:

- `logger.error` and `logger.warn` always print. Use them for a failure, and for
  input that the app skips.
- `logger.info` and `logger.debug` print only while the address has `?debug`, or
  in a build with `VITE_DEBUG_LOGS=true`. Use `info` for a step, and `debug` for
  detail that repeats, such as each file of a repository. Chrome shows `debug`
  only at the Verbose level of its console.

An in-app navigation can remove `?debug` from the address, and the logs of the
page then stop. `VITE_DEBUG_LOGS=true pnpm dev` keeps them on.

`src/features/generation/workerFactory.ts` and `src/features/autorouting/autorouterWorkerFactory.ts` pass
the flag to each worker in its `name`, which the worker can read before its
first message. A worker keeps its name, so it prints the same levels until it
ends.

ESLint rejects `console` in other production code. To report an error with a
code to analytics as well, call `trackError`, as
[Diagnostics](../diagnostics.md) describes.

### KiCanvas

`public/dependencies/kicanvas.js` is the build that KiCanvas publishes at
<https://kicanvas.org/kicanvas/kicanvas.js>, byte for byte, and
`public/dependencies/kicanvas.LICENSE.md` is its license. KiCanvas has no npm
package, release, or tag, and the published file can change at any time, so
the repository keeps a copy.

Do not edit the copy. The app changes KiCanvas only from outside it:

- The global style of `src/index.tsx` makes the background of
  `<kicanvas-embed>` transparent. A page style overrides the `:host` rule of
  the element, which KiCanvas sets to aqua.
- `src/features/preview/PcbPreview.tsx` calls `zoom_to_board()` of the board viewer when
  KiCanvas has loaded a board, or `zoom_to_page()` when the Edge.Cuts outline
  is empty or larger than a KiCad board can be. It does so again each time the
  canvas changes size, until the user moves the camera.
  `e2e/pcb-preview.spec.ts` reads the camera of the viewer, so an update that
  breaks this fails the browser tests.

To update KiCanvas:

1. Download <https://kicanvas.org/kicanvas/kicanvas.js> to
   `public/dependencies/kicanvas.js`, and
   `https://raw.githubusercontent.com/theacodes/kicanvas/<commit>/LICENSE.md`
   to `public/dependencies/kicanvas.LICENSE.md`, where `<commit>` is the head
   of `main` of theacodes/kicanvas.
2. Run `wc -c` and `sha256sum` on `public/dependencies/kicanvas.js`, and write
   the commit, the date, the size, and the SHA-256 to
   `public/dependencies/SOURCES.json`.
3. Run `pnpm validate` and `pnpm test:e2e`, and open a PCB preview with
   `pnpm verify preview` or `pnpm dev`.

### OpenJSCAD

`src/features/generation/openjscad.ts` is the only module that imports
`public/dependencies/openjscad.js`. It gives the bundle types, and
`no-restricted-imports` in `eslint.config.mjs` rejects any other import of it.
The plugin `openjscad-module` of `vite.config.mts` marks the bundle as an ES
module in the worker build. Without it, Rolldown reads the bundle as CommonJS,
and the bundle does not set the global that the module reads.
To replace the bundle, change that module and `SOURCES.json` with it.

## Loading and injections

The app loads configurations and custom injections from Git hosts, archives, and
share links with these rules:

- **Git providers.** Providers register in `src/features/repository/gitProvider.ts`. The
  GitHub provider handles `github.com` and bare `owner/repo` strings, the
  Codeberg provider handles `codeberg.org`, and the Forgejo provider handles any
  other HTTP or HTTPS host because Forgejo and Gitea share that API. The
  Forgejo provider reads every file of a load from the host that the link
  names. A submodule is read from the host that its URL in `.gitmodules`
  names, at the commit that the repository pins for it. That commit comes from
  the listing of the folder that holds the submodule, so it costs no request.
  When the listing gives no commit, or the read at that commit fails or loads
  no file, a [debug log](#logs) says so and the submodule is read from its
  branch `main`, or from `master` when listing its root on `main` answers 404. A
  rate limit stops the load instead. When only some files load at the commit,
  the submodule keeps them and reads no branch, so that it never mixes files of
  two commits. A submodule URL that starts with `./` or `../` resolves as in Git,
  against the repository that holds the submodule, and is read from the host
  of that repository. An SSH URL, `<user>@<host>:<owner>/<repository>` or
  `ssh://<user>@<host>[:<port>]/<owner>/<repository>`, is read over HTTPS from
  the provider of its host: GitHub, Codeberg, or the Forgejo host of the
  repository that holds the submodule. The SSH port is never used. A submodule
  that names no repository the app can read is skipped with a console warning
  that names its path, and the submodules after it still load. All
  requests are unauthenticated and bounded by the private constants
  `GIT_BFS_MAX_REQUESTS` and `GIT_BFS_MAX_DEPTH` in `src/features/repository/gitProvider.ts`.
  A rate limit stops the load at its first answer, with a message that names
  the host. That answer is HTTP 429 from any host, or a GitHub API 403 with
  `X-RateLimit-Remaining: 0`. Forgejo documents no other status for a rate
  limit. The message gives the wait from `Retry-After` when the host exposes
  that header to the page.
  [#164](https://github.com/ceoloide/ergogen-gui/issues/164) tracks
  authenticated requests.
- **Repository and archive layout.** Expect `config.yaml` at the root and
  optional `footprints/`, `outlines/`, and `templates/` folders. Repository
  imports also try `ergogen/config.yaml`, search for other YAML files if neither
  path exists, and follow matching Git submodules. Each injection name is its
  path inside the folder without its `.js` extension, or its `.svg` extension
  for an outline. ZIP and `.ekb` archives use the same layout, within the size
  limits in `src/features/local-files/ergogenBundleLoader.ts`.
- **SVG outlines.** An `.svg` outline from a repository, an archive, or an
  upload is stored as the text of its file. `isSvgOutline` in
  `src/shared/lib/svgOutline.ts` tells it from JavaScript by its first character,
  `<`, so the mark survives a reload, a share link, and the conflict dialog.
  The generation worker loads it with `svg.outline(svg.extract(text, name))`
  of the engine, as the engine loads `outlines/<name>.svg` of a bundle, and an
  archive export writes it back as `<name>.svg`. An outline that does not
  load, SVG or JavaScript, is skipped with a warning that names it and gives
  the reason of the engine. A configuration that uses it fails with that
  reason.
- **Name conflicts.** Repositories, archives, and share links all merge through
  `src/shared/lib/injections.ts`. On a name conflict, you choose to skip, overwrite,
  or keep both as `name_1`, and you can apply that choice to all remaining
  conflicts.

## Sharing

`src/features/sharing/share.ts` encodes
`{ config, injections?, guiVersion, ergogenVersion }` into the URL hash with
`lz-string`.
[Share links in README.md](../../README.md#share-links) states the public contract.
The share dialog runs a temporary worker in debug mode and offers only the
footprints, templates, and outlines that the canonical PCB or outline output
references.

On load, `App.tsx` decodes the hash and shows `ShareVersionCompatibilityDialog`
if the link names a custom engine or a newer GUI or Ergogen version than the
running app. The decoder treats links without versions as GUI `0.9.0` and
`github:ergogen/ergogen#v4.2.1` so older links still load. Decode errors and
validation errors show distinct messages, and `?debug` [logs](#logs) the decoded
payload.

## Feature flags

`src/shared/platform/featureFlags.ts` gates custom templates and custom outlines, which
require Ergogen 4.3.0 or later. It uses the first match among these sources:

1. URL parameters `?ff_templates=` and `?ff_outlines=` set to literal `true` or
   `false`.
2. Build variables `VITE_FEATURE_*` set to literal `true` or `false`.
3. Engine support, which is on when the installed engine version is at least the
   feature's minimum version.

`src/shared/platform/engineRequirements.ts` is the single registry for the engine version
and each feature's minimum version. Feature and example checks read
`installedEngineVersion`, the installed package version. `VITE_ERGOGEN_VERSION`
changes only the displayed identity. Share-link compatibility compares against
the version in that identity when it names one, and otherwise against the
installed version. The Welcome page uses the same registry in
`src/examples/supported.ts` to offer only examples whose `meta.engine`
requirement the engine satisfies, which means the same major version and a
minor and patch version at least as high.

Feature gates apply in the injections panel, in local and repository loaders, on
the main thread before generation, and during bulk export in
`src/features/downloads/bulkExport.ts`.

### Adding a feature flag

Follow these steps to gate UI for a feature from a newer engine:

1. Add the feature and its minimum version to `ENGINE_FEATURES` in
   `src/shared/platform/engineRequirements.ts`.
2. Add its build-variable override to `featureEnvOverrides` in
   `src/shared/platform/featureFlags.ts`. TypeScript rejects any feature that lacks an
   override entry.
3. Expose the build variable in `vite.config.mts`.
4. Gate the UI with `isFeatureEnabled`.
5. If the feature needs an engine module that older engines lack, add it to
   `optionalEngineModules` in `vite.config.mts`. With an engine that lacks
   it, the import resolves to a module that exports nothing, as
   `src/features/generation/injectionEvaluator.ts` expects for `src/svg.js`.
   `tests/older-engine-imports.test.ts` fails on a static import of any other
   module that Ergogen 4.2.1 lacks.

A deployment running an older engine then hides the feature.

## Configurations and storage

`src/features/configurations/configsStore.ts` stores multiple configurations in
`localStorage` under `ergogen:multi-config` and migrates older
single-configuration keys on startup.
Storage version 2 stores an SVG preview per configuration. Deleting an inactive
configuration keeps the active configuration and its results. Deleting the
active or last configuration clears them. When the app opens configurations
saved by a legacy single-configuration store or storage version 1, it compiles
each one that lacks a preview in the background, without the STL stage. It
skips the configuration that the load-time generation targets, whose results
set its preview. It keeps each preview under its own configuration, also when a
shared preview or no configuration is open by then.

Only `src/shared/storage` uses `localStorage`, and ESLint rejects it in other
production code. `src/shared/storage/keys.ts` names each key. Browsers of existing
users hold data under these names, so keep the names and the stored formats. A
function there never throws or reports an error. It returns a `StorageError`
that says whether the browser refused the call or the stored text is corrupted,
and the caller decides what to do.

`src/features/downloads/zip.ts` provides `createZip` for a single configuration, and
`src/features/downloads/bulkExport.ts` provides `exportConfigsProgressively` for bulk
export. With **Only download configs**
selected, bulk export packages only the selected configurations and their
injections. Otherwise, it compiles each selected configuration with a worker
pool. Compiled bulk exports omit STL conversion and `.stl` files when the STL
preview setting is off, apply [feature gates](#feature-flags), and deduplicate
colliding folder or file names such as `Board_One` and `Board_One_1`.

## Service worker

`vite-plugin-pwa` builds `src/service-worker.ts` in `injectManifest` mode, and
`src/features/offline/serviceWorkerRegistration.ts` registers it only in production builds and
from the same origin. The service worker handles caching and updates as
follows:

- **Precache.** It precaches every built `.js`, `.css`, and `.html` file,
  including the local Monaco copy and `public/dependencies`, except the
  autorouter worker. It also precaches `ergogen.png` so the header logo works
  offline after one visit. The 8 MiB per-file limit accommodates the TypeScript
  worker. See
  [Service worker precache](../records/background.md#service-worker-precache)
  for the download size.
- **Runtime caching.** Navigations fall back to the precached `index.html`.
  Images under `images/`, `favicon.ico`, and any file under
  `dependencies/` missing from the precache use a cache-first strategy on first
  use. So does the autorouter worker, which `globIgnores` in `vite.config.mts`
  leaves out of the precache, so that only users who route a board download
  it. Its cache keeps the two most recent builds of it. These routes match
  below the build's base path. Google Fonts use
  stale-while-revalidate for CSS and cache-first for font files. Requests for
  `llms.txt` and `llms-full.txt` match no route and no precache entry, so they
  always reach the server.
- **Analytics cleanup.** The service worker does not intercept analytics
  requests. On activation, it deletes the `workbox-background-sync` database
  that older builds used to queue hits.
- **Updates.** A changed `service-worker.js` installs in the waiting state. The
  header shows `UpdateChip`, even when the browser found the update during
  navigation before the page registered. Clicking `UpdateChip` posts
  `SKIP_WAITING` and reloads the page, with a one-second fallback reload.
  `?force_update` and `?force_install` show the update and install controls for
  testing.
