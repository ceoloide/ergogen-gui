# Testing and verification

Part of the [Development guide](../../DEVELOPMENT.md).

## Test keep bar

Proving a change works is always required in the PR; committing a permanent CI
test is a separate bar because every permanent test adds ongoing runtime and
maintenance cost:

- **Keep bar.** Commit a permanent test only if it catches a realistic
  regression that `pnpm typecheck`, `pnpm lint`, and existing tests miss **and**
  guards user-impacting behavior or a high-consequence area (releases, security
  and credentials, data persistence, [engine contracts](#engine-contract-tests),
  or documented budgets).
- **Extend before adding.** Prefer adding a case/table row to an existing test
  over creating a new file.
- **Right layer.** Keep pure logic and mocked-worker tests in fast `.test.ts(x)`
  unit tests. Reserve [browser tests](#browser-tests),
  [component tests in a browser](#component-tests-in-a-browser), and
  [verification journeys](#verification) for real layout, WebGL, Monaco, real
  workers, production builds, or the dev server.
- **Match tooling risk.** Keep script/CI tests proportional to release and
  security risk (`tests/release-publication.test.ts`,
  `tests/workflow-security.test.ts`); skip sprawling suites for low-risk dev
  helpers.
- **Do not commit** one-off fix proofs/repros (report command + output in the PR
  instead) or tests already guaranteed by types/lint/existing suites.

## Browser tests

`playwright.config.mts` builds each target with a unique `VITE_BUILD_ID` and
serves it via `vite preview --strictPort --bypass-lock` (plus `pnpm dev`);
`e2e/global-setup.ts` fails if any server's `build-id.txt` mismatches.

- **Projects:** `chromium` (`dist/` at `/`, tag `G-TESTE2E` blocked by fixture),
  `chromium-subpath` (`dist-subpath/` at `/ergogen-gui/`),
  `chromium-subpath-update` (`dist-subpath-served/`, runs
  `service-worker-update.spec.ts`), and `chromium-dev` (`dev-server.spec.ts`).
- **Project filter:** `PLAYWRIGHT_PROJECTS` accepts `root` (`chromium` only),
  `extras` (the other three; runs `pnpm run build-ergogen` directly since it
  skips `dist/`), or unset/empty (all four). Other values fail on config load.
- **Service worker traps:** All projects block service workers by default (logs
  `SERVICE_WORKER_FAILED`); opt in with `test.use({ serviceWorkers: 'allow' })`.
  `service-worker-update.spec.ts` mutates `dist-subpath-served/` (using
  `scripts/ci/stamp-build-id.mts`), so run it in a fresh `pnpm test:e2e` without
  `--repeat-each` or retries. In the update drill, DNS and proxies are disabled
  and Google Fonts pass through to fail at DNS — never abort them via DevTools.
  Check SW images by natural width because missing paths fall back to
  `index.html` (HTTP 200). See
  [Browser tests background](../records/background.md#browser-tests).
- **Network & CI rules:** CI forbids `.only` and runs 4 workers. Shared fixtures
  block all external requests (`e2e/utils/githubMocks.ts` mocks GitHub
  completely). Routes do **not** intercept WebSockets — explicitly block any new
  WebSocket usage.
- **Failure triage (`readiness`).** `e2e/utils/readiness.ts` attaches CPU load
  and worker milestones (fixtures enable worker debug [logs](architecture.md#logs)
  only): unfinished generation near 100% CPU suggests starvation; finished
  generation missing outputs points to an app bug even at 100% CPU.

### Local build cache

When `CI` is unset, `scripts/ci/e2e-build-cache.mts` caches `dist/` and
`dist-subpath/` in `node_modules/.cache/e2e-builds` keyed by build inputs,
re-stamping `VITE_BUILD_ID` on reuse. It hashes the lockfile, so it misses
manual edits inside `node_modules` — bypass with:

```sh
PLAYWRIGHT_FORCE_BUILD=1 pnpm test:e2e
```

CI never uses the cache. If the build starts reading a new path, add it to
`inputs` in `scripts/ci/e2e-build-cache.mts`.

## Other test suites

Contract and repository-policy suites in `tests/`:

- `tests/workflow-security.test.ts` — GitHub Actions security policy.
- `tests/release-publication.test.ts` — `deploy.yaml` release/rollback steps
  against local repos and a loopback server
  ([Release tests](../records/background.md#release-tests)).
- `tests/build-version.test.ts` & `tests/gui-version.test.ts` — build-time
  engine identity and commit-counted app version.
- `tests/analytics-tag-id.test.ts` — build-time `VITE_GTAG_ID` wiring.
- `tests/markdown-links.test.ts` — relative Markdown file and heading links.
- `tests/feature-map.test.ts` — 1:1 pairing between routes, `e2e/` specs,
  journeys, and the
  [feature map](../../.agents/skills/verify-ergogen-gui/features/README.md#feature-entry-contract).
- `tests/agent-rules.test.ts` — repo rules from `AGENTS.md`/`DEVELOPMENT.md`
  (doc byte ceilings, valid `pnpm` commands and paths, `SOURCES.json` hashes,
  feature-flag exposure, no CSS in `src/`, pinned Node/pnpm).
- `tests/changelog.test.ts` — `CHANGELOG.md` format, date order, and images.
- `tests/ergogen-eslint-rules.test.ts` — custom ESLint rules in
  `scripts/eslint/ergogen-rules.mjs` and import/promise/switch restrictions.

## Mutation testing

`pnpm test:mutation` runs Stryker (`stryker.config.json`) against
`src/features/sharing/share.ts`, `src/features/downloads/zip.ts`,
`src/shared/lib/injections.ts`, and `src/features/generation/configAnalyzer.ts`,
writing `reports/mutation/mutation.{html,json}` (temp copy in
`reports/stryker-tmp/`).

`pnpm metrics` reads `reports/mutation/mutation.json` without verifying its
commit — re-run `pnpm test:mutation` or delete `reports/mutation/` before
measuring. Because a full run takes ~25 min on 4 cores, PR CI skips it;
`mutation.yaml` runs nightly on `main` only when repository variable
`ENABLE_MUTATION_TESTING=true` (manual dispatch needs no variable; 30-day
artifact).

### Incremental runs

```bash
pnpm test:mutation --incremental
```

**Trap:** do **not** pass `--` before `--incremental`, or pnpm forwards `--` to
Stryker and it fails looking for a config file named `"--incremental"`.

Incremental state lives in gitignored `reports/stryker-incremental.json` (while
still writing full `reports/mutation/` for `pnpm check:survivors` and
`pnpm metrics`). Stryker tracks only the 4 target files and test bodies — it
misses changes to imported modules, `src/setupTests.tsx`, `vitest.config.mts`,
`stryker.config.json`, dependencies, top-of-file `vi.mock`, or static mutants.
Force a clean refresh (keep `--incremental` so the cache updates):

```bash
pnpm test:mutation --incremental --force
```

## Component tests in a browser

Tests needing real WebGL, layout, workers, or Monaco end in `.browser.test.ts`
or `.browser.test.tsx` and run **only** via `pnpm test:browser` (never in
`test:unit`, `validate`, `deploy.yaml`, or `mutation.yaml`):

```bash
pnpm exec playwright install --only-shell chromium
pnpm test:browser src/features/preview/StlPreview.browser.test.tsx
```

`tests/browser-setup.ts` mocks nothing (real workers run). Keep pure logic and
mocked-worker tests in `.test.ts` beside them.

## Engine contract tests

Put every test asserting real engine output in `tests/engine-contract/` (never
in `src/` or elsewhere in `tests/`). When `ERGOGEN_VERSION` is non-empty,
`vitest.config.mts` excludes `tests/engine-contract/` from `pnpm test:unit` and
`pnpm validate` even when named on the CLI. Run them explicitly with
`pnpm test:contract` or
`pnpm exec vitest run --mode contract tests/engine-contract/<file>`.

Cross-engine testing invariants:

- `src/setupTests.tsx` pins `installedEngineVersion` to the version in the
  `package.json` engine specifier (even inside `^`/`~`). Keep a version or tag
  in the specifier while any deployment targets an older engine, or its GUI
  tests fail. Override per test via
  `vi.mocked(installedEngineVersion).mockReturnValue(...)`.
- `tests/engine-smoke.test.ts` uses the real installed engine and verifies every
  example enabled by `src/examples/supported.ts`.
- `src/examples/supported.test.ts` requires every example (including empty) to
  pin `meta.engine` to the canonical engine version.

## Semantic regression corpus

`tests/engine-contract/` checks generated geometry and structure offline
(`engine-corpus.test.ts`, `export-corpus.test.ts`,
`preview-consistency.test.ts`; details in
[corpus record](../records/semantic-regression-corpus.md)):

- Compute expected values in `tests/engine-contract/corpus/corpus.ts` manually —
  never copy from generated output.
- Strip only documented volatile data (`withoutPcbGenerationDate` for KiCad 8
  title-block dates; pattern-matched archive dates).
- Bulk export tests use `bulkProbePadInjection` so missing injection wiring
  fails.

### Updating corpus expectations

When an intentional change (e.g. engine or footprint pin update) alters output:

1. Inspect the new output yourself in Ergogen GUI or KiCad.
2. Update manual expectations in `tests/engine-contract/corpus/corpus.ts`.
3. Explain the geometry/output change in the PR.
4. For stale preview SVGs, run `pnpm generate-previews` and review the diff.

## Verification

`pnpm verify <feature>` builds and serves the production app on a free loopback
port and runs `e2e/journeys/<feature>.journey.ts` in Chromium, saving
screenshots, ARIA snapshots, `result.json`, and `timings.json`
(`scripts/verify/proof.mts`) in `reports/verify/<feature>/`. `pnpm test:e2e`
does not run journeys. See the
[verify skill](../../.agents/skills/verify-ergogen-gui/SKILL.md) and
[feature map](../../.agents/skills/verify-ergogen-gui/features/README.md).

- **Gallery (`pnpm verify --gallery`).** Runs journeys at desktop (1280×720) and
  phone (`devices['Pixel 10']`, 360×732@3x, stored in `reports/verify/phone/`)
  and writes `reports/gallery/index.html` (plus `reports/gallery/timings.json`)
  comparing against `main` (or `--base <ref>` / `--base-proof <folder>`). Fails
  with exit 1 if any checkout journey fails at either size. See
  [verify skill gallery](../../.agents/skills/verify-ergogen-gui/SKILL.md#gallery).
- **Version-matching trap.** When `package.json` `version` matches on both
  sides, the gallery passes `VERIFY_GUI_VERSION` to the base build so commit
  count drift causes no false visual diffs (release PRs still show old vs new
  [version](ci-and-releases.md#version)). Consequently, galleries cannot verify
  version-counting changes — `tests/gui-version.test.ts` covers that.
- **Live URL (`pnpm verify --url <url> <feature>...`).** Runs against an
  already-served URL (e.g. a
  [PR preview](ci-and-releases.md#pull-request-previews)) with no build or
  build-ID check. Fails if the browser contacts Google Analytics/GTM
  (`observed.analyticsHosts`). Incompatible with `offline` (which serves its own
  builds).
- **CI `journey` job.** Runs `pnpm verify analytics` (`G-TESTJOURNEY`, mocked
  locally) and gates required `lint-and-test`.

### Screenshot gallery in CI

`gallery.yaml` (non-required; 7-day artifact `gallery-<PR head>-attempt-<n>`)
runs `pnpm verify --gallery --base HEAD^1` on the PR merge commit (default 4
workers in CI, 1 locally; override via `VERIFY_WORKERS=<1..64>`). Newer pushes
cancel older runs.

- **`paths-ignore` boundary.** Skips PRs touching only `tests/**`, `docs/**`,
  `.agents/**`, `*.md` (root-only, so `public/dependencies/kicanvas.LICENSE.md`
  still triggers), `src/**/*.test.ts(x)`, `src/setupTests.tsx`, or
  `e2e/*.spec.ts`. Pinned by `tests/workflow-security.test.ts` — only add paths
  no build or journey reads.
- **Dependency-change skip.** PRs editing `pnpm-lock.yaml`,
  `pnpm-workspace.yaml`, or `patch/` skip the gallery (base would run with PR
  deps). Compare locally by running `pnpm verify` on base and
  `pnpm verify --gallery --base-proof <folder>` on the PR.

Download and open a PR gallery:

```shell
gh run list -R ceoloide/ergogen-gui --workflow gallery.yaml --branch <PR branch>
gh run download <run ID> -R ceoloide/ergogen-gui --dir <folder>
# Open <folder>/gallery-<PR head>-attempt-<n>/index.html
```

See [verify skill gallery](../../.agents/skills/verify-ergogen-gui/SKILL.md#gallery)
for reading the gallery.
