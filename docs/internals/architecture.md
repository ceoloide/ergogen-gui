# Architecture and source layout

Part of the [Development guide](../../DEVELOPMENT.md).

## Source layout

`src/` has three strict layers: `src/shared` (cross-feature primitives),
`src/features` (one folder per feature), and `src/app` (page composition).

- **Layer & purity rules.** ESLint enforces `src/shared` → `src/features` →
  `src/app` (`import/no-restricted-paths`) and bans runtime cycles
  (`import/no-cycle`, ignoring `import type`). `src/shared/lib` is strictly
  pure: no DOM, React, or runtime imports. Check feature ordering with
  `node scripts/codemods/move-feature.mts --check <feature>` (defined in
  `scripts/codemods/layout.mts`).
- **Feature public boundary.** Production code outside a feature imports it only
  through its `index.ts` entry; tests may import internal files.
- **External stores & cross-feature actions.** Shared state lives in stores
  outside React (`src/shared/notifications/notificationStore.ts`,
  `src/shared/panels/panelStore.ts`, `src/features/settings`,
  `src/features/configurations`, `src/features/generation`,
  `src/features/autorouting`, `src/features/injections/injectionStore.ts`).
  Actions that coordinate multiple features live in
  `src/app/workspaceActions.ts` — always toggle `autorouting` through
  `setAutorouting` there so the router stops. Add analytics-reported settings to
  `AppSettings` in `src/app/useAppLifecycle.ts`, which `src/app/App.tsx` mounts
  once for app-long lifecycles.
- **Required wrappers & diagnostics.** Handle unawaited async work with
  `.catch(reportRejection(...))` from `src/shared/analytics/reportRejection.ts`.
  Build served asset URLs with `assetUrl` (`src/shared/platform/assetUrl.ts`,
  required for subpath deploys; use `src/shared/ui/Logo.tsx` for the logo).
  Create and revoke object URLs only via `downloadBlob` / `useObjectUrl`
  (`src/shared/platform/download.ts`). See [Diagnostics](../diagnostics.md) for
  error codes (`src/shared/diagnostics`).
- **Vendored bundles.** `public/dependencies` holds KiCanvas (`index.html`) and
  OpenJSCAD (`jscad.worker.ts`). Their source, version, bytes, and SHA-256 are
  pinned in [`SOURCES.json`](../../public/dependencies/SOURCES.json) (enforced
  by `tests/agent-rules.test.ts`). Ergogen dependencies (Maker.js, Bezier, hull,
  KLE) bundle directly into the worker from npm — no browser-global scripts.

### Timers

Avoid timers whenever a deterministic mechanism fits; choose the earliest option
that works:

1. Compute synchronously in the event handler or render.
2. CSS transitions, animations, or `transition-delay`.
3. `ResizeObserver` / `IntersectionObserver`.
4. Native events (`transitionend`, `visibilitychange`, worker messages).
5. `AbortSignal.timeout(ms)` for request timeouts.
6. `src/shared/platform/timers.ts` (`openFilePicker` — must run synchronously in
   a user gesture; `useTransientFlag(ms)` — clears on unmount; `startTimer(ms,
fn)` — returns cancel function for effect cleanup).

ESLint bans raw `setTimeout`/`setInterval` outside `timers.ts`. Every new
`startTimer` or `useTransientFlag` call must comment why steps 1–5 do not fit;
justify any `timer_helper_calls` increase in `budgets.json` in the PR.

### Logs

Use `logger` from `src/shared/platform/logger.ts` (the only module allowed to
call `console`):

- `error` / `warn`: always print (failures and skipped input).
- `info` / `debug`: print only when the URL has `?debug` or
  `VITE_DEBUG_LOGS=true` (Chrome hides `debug` unless Verbose is enabled).

Trap: in-app navigation can drop `?debug`; use `VITE_DEBUG_LOGS=true pnpm dev`
to keep logs on. Worker factories (`src/features/generation/workerFactory.ts`,
`src/features/autorouting/autorouterWorkerFactory.ts`) pass the debug flag once
in the worker's `name`, so a worker keeps its initial log level until
terminated. To report coded errors to analytics as well, use `trackError`
([Diagnostics](../diagnostics.md)).

### KiCanvas

`public/dependencies/kicanvas.js` is an unmodified byte-for-byte copy of
<https://kicanvas.org/kicanvas/kicanvas.js> (license in
`public/dependencies/kicanvas.LICENSE.md`) because KiCanvas has no npm package
or release tag and the upstream URL can change at any time.

Never edit the vendored file; customize only from outside:

- `src/index.tsx` overrides `<kicanvas-embed>`'s `:host` aqua background to
  transparent.
- `src/features/preview/PcbPreview.tsx` calls `zoom_to_board()` (or
  `zoom_to_page()` for empty/oversized `Edge.Cuts`) on load and resize until the
  user moves the camera (`e2e/pcb-preview.spec.ts` asserts camera state).

Update runbook:

1. Download <https://kicanvas.org/kicanvas/kicanvas.js> to
   `public/dependencies/kicanvas.js` and `LICENSE.md` from `theacodes/kicanvas`
   `main` HEAD to `public/dependencies/kicanvas.LICENSE.md`.
2. Record commit, date, `wc -c`, and `sha256sum` in
   `public/dependencies/SOURCES.json`.
3. Run `pnpm validate`, `pnpm test:e2e`, and `pnpm verify preview`.

### OpenJSCAD

Only `src/features/generation/openjscad.ts` may import
`public/dependencies/openjscad.js` (enforced by ESLint). The `openjscad-module`
plugin in `vite.config.mts` marks the bundle as ESM in the worker build; without
it, Rolldown treats it as CommonJS and fails to populate the expected global.
Update that module and `SOURCES.json` together if replacing the bundle.

## Loading and injections

- **Git providers.** Registered in `src/features/repository/gitProvider.ts`:
  GitHub (`github.com` and bare `owner/repo`), Codeberg (`codeberg.org`), and
  Forgejo/Gitea fallback for other HTTP(S) hosts. All requests are
  unauthenticated and capped by `GIT_BFS_MAX_REQUESTS` / `GIT_BFS_MAX_DEPTH`
  ([#164](https://github.com/ceoloide/ergogen-gui/issues/164)).
- **Submodules & rate limits.** Submodules load at the commit pinned in their
  parent directory listing (zero extra request). Fall back to `main` (then
  `master` on 404) only if no commit was listed or the pinned read fails/loads
  zero files — if some files load at the pinned commit, never mix in branch
  files. Relative `./`/`../` URLs resolve against the parent repo on the same
  host; SSH URLs load over HTTPS ignoring the port; unreadable submodules warn
  and continue. Rate limits (HTTP 429, or GitHub 403 with
  `X-RateLimit-Remaining: 0`) abort the load immediately, surfacing
  `Retry-After` when exposed.
- **Repository & archive layout.** Expects `config.yaml` (or
  `ergogen/config.yaml`, else searches for YAML) plus optional `footprints/`,
  `outlines/`, and `templates/` folders. ZIP/`.ekb` archives follow the same
  layout within the limits in `src/features/local-files/ergogenBundleLoader.ts`.
- **SVG outlines.** Stored as raw file text and distinguished from JS by leading
  `<` (`isSvgOutline` in `src/shared/lib/svgOutline.ts`) so the type survives
  reloads, share links, and conflict dialogs. Failed JS or SVG outlines warn and
  fail configs that reference them.
- **Name conflicts.** All sources merge through `src/shared/lib/injections.ts`
  (skip, overwrite, keep both as `name_1`, optional apply-to-all).

## Sharing

`src/features/sharing/share.ts` encodes
`{ config, injections?, guiVersion, ergogenVersion }` into the URL hash via
`lz-string` (public contract in [README.md](../../README.md#share-links)). The
share dialog runs a temporary debug worker so only referenced injections are
offered.

On decode, `ShareVersionCompatibilityDialog` warns on custom engines or newer
GUI/Ergogen versions. Legacy links without versions default to GUI `0.9.0` and
`github:ergogen/ergogen#v4.2.1` for backwards compatibility. `?debug` logs the
decoded payload.

## Feature flags

`src/shared/platform/featureFlags.ts` gates features requiring newer Ergogen
versions (e.g. custom templates/outlines on 4.3.0+). Precedence:

1. URL query `?ff_templates=` / `?ff_outlines=` (`true` or `false`).
2. Build env `VITE_FEATURE_*` (`true` or `false`).
3. `installedEngineVersion >= minVersion` from
   `src/shared/platform/engineRequirements.ts`.

Trap: feature and example checks (`src/examples/supported.ts`) read
`installedEngineVersion` (actual installed package), while
`VITE_ERGOGEN_VERSION` changes only displayed identity (and share-link
compatibility when it includes a version). Gates apply in the injections panel,
local/repo loaders, main-thread pre-generation, and
`src/features/downloads/bulkExport.ts`.

### Adding a feature flag

1. Add the feature and minimum version to `ENGINE_FEATURES` in
   `src/shared/platform/engineRequirements.ts`.
2. Add its env override to `featureEnvOverrides` in
   `src/shared/platform/featureFlags.ts` (TypeScript requires exhaustiveness).
3. Expose the build variable in `vite.config.mts` (and document in `README.md`,
   enforced by `tests/agent-rules.test.ts`).
4. Gate UI/loaders with `isFeatureEnabled`.
5. If it imports an engine module absent in older engines (e.g. `src/svg.js`),
   list it in `optionalEngineModules` in `vite.config.mts` so missing modules
   resolve to an empty stub (`tests/older-engine-imports.test.ts` guards Ergogen
   4.2.1 compatibility).

## Configurations and storage

Only `src/shared/storage` may access `localStorage` (ESLint-enforced).
`src/shared/storage/keys.ts` keys and stored formats are backwards-compatibility
contracts for existing users — do not break or rename them. Storage helpers
never throw; they return `StorageError` for callers to handle.

`src/features/configurations/configsStore.ts` persists `ergogen:multi-config`
(v2 adds per-config SVG previews) and migrates legacy single-config keys. On
upgrade from legacy/v1, missing previews compile in the background without STL,
skipping the load-time target and always saving each preview under its own
config ID even if a shared preview is open.

Bulk export (`src/features/downloads/bulkExport.ts`) omits STL conversion when
STL preview is off, enforces [feature gates](#feature-flags), and deduplicates
colliding names (`Board_One`, `Board_One_1`).

## Service worker

`vite-plugin-pwa` builds `src/service-worker.ts` (`injectManifest`), registered
by `src/features/offline/serviceWorkerRegistration.ts` in production and
same-origin only:

- **Precache.** Precaches built `.js`/`.css`/`.html`, local Monaco,
  `public/dependencies`, and `ergogen.png` (8 MiB per-file limit for the TS
  worker; see
  [Service worker precache](../records/background.md#service-worker-precache)).
  Excludes the autorouter worker via `globIgnores` in `vite.config.mts` so only
  users who route boards download it (runtime-cached, max 2 builds).
- **Runtime caching & bypasses.** Navigations fall back to precached
  `index.html`; `images/`, `favicon.ico`, and unprecached `dependencies/` use
  cache-first (base-path aware); Google Fonts use SWR for CSS and cache-first
  for fonts. `llms.txt` and `llms-full.txt` match no precache or route so they
  always hit the network.
- **Analytics cleanup.** Never intercepts analytics requests; deletes legacy
  `workbox-background-sync` DB on activate.
- **Updates.** New builds wait until `UpdateChip` posts `SKIP_WAITING` and
  reloads (1 s fallback). Use `?force_update` and `?force_install` to test
  update/install UI.
