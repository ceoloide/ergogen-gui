# Testing and verification

Part of the [Development guide](../../DEVELOPMENT.md).

## Test keep bar

Proving that a change works is always required in the pull request, whereas
committing a permanent CI test is a separate decision. Every permanent test adds
runtime and maintenance cost to CI, so run one-off reproductions and targeted
checks to prove a fix, then apply this keep bar before committing a new test:

- **Keep bar.** Commit a new permanent test only when it catches a realistic
  regression that TypeScript, lint, and existing tests would miss **and** guards
  either a user-impacting behavior or a high-consequence area: releases,
  security and credentials, data persistence,
  [engine contracts](#engine-contract-tests), or documented budgets.
- **Extend before adding.** Prefer adding a case to an existing test file or
  parameterized table over creating a standalone test file for a single bug fix.
- **Keep pure logic out of browser tests.** Test pure logic and mocked-worker
  branches in fast `.test.ts` or `.test.tsx` unit tests. Reserve
  [browser tests](#browser-tests),
  [component tests in a browser](#component-tests-in-a-browser), and
  [verification journeys](#verification) for behavior that needs real layout,
  WebGL, Monaco, a real worker, a production build, or the dev server.
- **Match tooling tests to risk.** Keep tests of development and CI scripts
  proportional to release and security risk. High-consequence release,
  workflow-security, and contract checks (such as
  `tests/release-publication.test.ts` and `tests/workflow-security.test.ts`)
  belong in CI; low-risk developer conveniences do not justify large or slow
  permanent suites.

Do not commit a permanent test when it falls into one of these non-keep
categories:

- **Already guarded.** Checks for behavior that TypeScript (`pnpm typecheck`),
  lint (`pnpm lint`), or an existing test already prevents.
- **One-off fix proof.** Temporary reproductions, ad-hoc diagnostics, or narrow
  sanity checks that verified a one-time edit; report their command and output
  in the pull request instead.
- **Wrong layer.** Browser specs in `e2e/` or `.browser.test.*` files covering
  pure logic that a fast unit test can verify directly.
- **Disproportionate tooling coverage.** Slow or sprawling suites for low-risk
  helper scripts whose failure cannot affect releases, credentials, budgets, or
  user output.

## Browser tests

`playwright.config.mts` builds production apps with unique `VITE_BUILD_ID`
values and serves each build with `vite preview --strictPort` on its own free
loopback port. It also starts the dev server of `pnpm dev`, which serves its ID
at `build-id.txt` too. Each server gets `--bypass-lock`, because Vite otherwise
starts only one preview server and one dev server for each project.
`e2e/global-setup.ts` fails the run unless every server's `build-id.txt` matches
its expected ID. Playwright runs these projects:

- `chromium` serves `dist/` at base `/` and runs all specs except the update
  drill. The build has the analytics tag ID `G-TESTE2E`, so the app asks for
  the analytics script, and the shared fixture blocks that request.
- `chromium-subpath` serves `dist-subpath/` at base `/ergogen-gui/` and runs
  `base-path.spec.ts` and `service-worker.spec.ts`.
- `chromium-subpath-update` serves `dist-subpath-served/`, a fresh copy of
  `dist-subpath/`, and runs `service-worker-update.spec.ts`.
- `chromium-dev` runs `dev-server.spec.ts` against the dev server, which
  converts the CommonJS modules of the engine only when it pre-bundles them.

Every project blocks service workers, so no test waits for one to precache the
app and `page.route` sees the requests for the worker scripts. A spec that tests
the service worker sets `test.use({ serviceWorkers: 'allow' })`. With the block,
the app logs `SERVICE_WORKER_FAILED` in the console. The journeys of
`pnpm verify` have their own configuration and keep service workers.

`scripts/ci/stamp-build-id.mts` makes `dist-subpath-next/`: it copies
`dist-subpath/` and gives the copy another build ID, with the same bytes as a
second build. The update drill copies `dist-subpath-next/` over
`dist-subpath-served/`, which `vite preview` reads on each request. It verifies that the real service worker waits, shows
**Update Available**, activates on click, and installs no other worker. Each
drill modifies `dist-subpath-served/`, so run it in a fresh `pnpm test:e2e`
invocation, without `--repeat-each` or retries.

`PLAYWRIGHT_PROJECTS` chooses the projects and so the servers that Playwright
builds and starts, also when `CI` is set:

- unset or empty runs all four projects and starts every server.
- `root` runs only `chromium` and starts only the root server.
- `extras` runs `chromium-subpath`, `chromium-subpath-update`, and
  `chromium-dev`, and starts only their servers. It never builds `dist/`, so
  the subpath server runs `pnpm run build-ergogen` first to prepare the engine.

Any other value fails when Playwright loads `playwright.config.mts`.
`pnpm exec playwright test --project chromium-subpath` runs only that project's
tests but still prepares every server that `PLAYWRIGHT_PROJECTS` selects. The
other `PLAYWRIGHT_*` variables in `playwright.config.mts` pin ports and build
IDs.

When `CI` is set, Playwright forbids `.only` and runs four workers, one for each
vCPU of the CI runner. The shared fixture blocks external network requests,
including those from service workers and dedicated workers. Provider tests route
deterministic responses, and `e2e/utils/githubMocks.ts` answers every
`api.github.com` and `raw.githubusercontent.com` request, including unknown
endpoints, so browser tests use no GitHub API quota and need no token. The app
opens no WebSockets, and routes do not intercept them, so give any new one its
own block.

In the update drill, the browser resolves no host names and ignores environment
proxies. The fixture passes that service worker's Google Fonts requests through,
so they fail at name resolution. Do not abort them through DevTools.
Service-worker tests check images by their natural width because a missing file
below the base path returns `index.html` with HTTP 200.
[Browser tests background](../records/background.md#browser-tests) explains
these rules and records timings.

A failed test's `readiness` attachment,
from `e2e/utils/readiness.ts`, records how busy the CPUs were, how many
generation requests the Ergogen worker received and finished, and the app's
worker milestones. It helps separate CPU starvation from an app fault but does
not prove the cause. A request still
running near 100% CPU fits a starved machine. A finished generation without the
expected outputs points to an app fault, even at 100% CPU. The console prints
its first 300 characters, and the HTML report includes all of it. The fixture
turns on the debug [logs](architecture.md#logs) of the workers, which print the milestones, and
leaves those of the page off.

### Local build cache

When `CI` is not set, the first server runs `scripts/ci/e2e-build-cache.mts`,
which prepares the engine and then `dist/` and `dist-subpath/` at the same time.
It keeps a copy of each build in `node_modules/.cache/e2e-builds`, with a hash of
everything that the build reads: `src/`, `public/`, `index.html`, the Vite and
TypeScript configuration, the `.env` files, the package files, the installed
packages, the prepared engine, the Node.js version, the environment variables of
the build, and the app version that `scripts/ci/gui-version.mts` computes from
the Git history. The next run reuses the copy when the hash is the same,
and gives it a new build ID as `scripts/ci/stamp-build-id.mts` does. Any other
run builds again. The output says `reused` or `built` for each build.

The hash covers installed packages by their lockfile, so it misses an edit
inside `node_modules`. To build again and replace the copies, set
`PLAYWRIGHT_FORCE_BUILD=1`:

```sh
PLAYWRIGHT_FORCE_BUILD=1 pnpm test:e2e
```

When `CI` is set, Playwright never reads or writes the cache, and each server
runs its own build. When a build starts to read another file or folder, add it to
`inputs` in the script.

## Other test suites

These suites in `tests/` check workflows, releases, documentation, and
build-time settings:

- `tests/workflow-security.test.ts` checks workflow security policy.
- `tests/release-publication.test.ts` runs the release and rollback steps of
  `deploy.yaml` against local Git repositories and a loopback server that
  answers like GitHub Pages, as
  [Release tests](../records/background.md#release-tests) details.
- `tests/build-version.test.ts` checks build-time engine identity and that the
  build gets the app version from `scripts/ci/gui-version.mts`.
- `tests/gui-version.test.ts` checks how that script counts the commits of
  temporary Git repositories.
- `tests/analytics-tag-id.test.ts` checks the build-time analytics tag ID.
- `tests/markdown-links.test.ts` checks that every relative link in Markdown
  files reaches an existing file and heading.
- `tests/feature-map.test.ts` checks that the
  [feature map](../../.agents/skills/verify-ergogen-gui/features/README.md#feature-entry-contract)
  names each route of `src/app/App.tsx` and each spec and journey in `e2e/`, that
  each file in `e2e/` that it names exists, and that every feature file pairs
  1:1 with a journey and follows the four-section contract.
- `tests/agent-rules.test.ts` checks repository rules from `AGENTS.md` and
  `DEVELOPMENT.md`: no CSS files in `src/`, ESLint config locality, pinned
  pnpm/Node versions, feature-flag exposure in `vite.config.mts` and
  `README.md`, vendored bundle sizes and SHA-256, valid script and path
  references across agent and contributor docs, and byte ceilings for
  `AGENTS.md` and for all `SKILL.md` files together.
- `tests/changelog.test.ts` checks the `CHANGELOG.md` entry structure, date
  ordering, and referenced images.
- `tests/ergogen-eslint-rules.test.ts` verifies the custom ESLint rules in
  `scripts/eslint/ergogen-rules.mjs` (no CSS imports, `$`-prefixed styled
  props, no hardcoded hex colors, no inline ESLint config comments, no skipped
  or focused tests, and Playwright journey invariants) plus worker global
  restrictions, control ARIA labels, the import bans on the autorouter and
  the vendored bundles, and the rules for promises and switches in `src/`.

## Mutation testing

`pnpm test:mutation` runs Stryker with `stryker.config.json`. Stryker changes
`src/features/sharing/share.ts`, `src/features/downloads/zip.ts`,
`src/shared/lib/injections.ts`, and `src/features/generation/configAnalyzer.ts` in
small ways, one change at a time, and runs the unit tests that import the
changed file, directly or through other modules. Stryker calls each change a
mutant. A mutant that makes a test fail or time out is detected. A mutant that
passes every test, or that no test runs, is undetected. The score is the
percentage of detected mutants. Stryker copies the project to
`reports/stryker-tmp/` and deletes the copy after a run that succeeds. It writes
`reports/mutation/mutation.html`, which shows each undetected mutant, and
`reports/mutation/mutation.json`.

`pnpm metrics` reads `reports/mutation/mutation.json` when it exists and writes
the score of each file and of all four files to `mutation` in
`reports/metrics.json`. Without the report, `mutation` is `null`. It does not
check which commit the report comes from, so run `pnpm test:mutation` again or
delete `reports/mutation/` before `pnpm metrics`.

A run takes about 25 minutes on 4 CPU cores, so pull request CI does not run
it. `mutation.yaml` runs `pnpm test:mutation` and then `pnpm metrics` each
night on `main`, and on demand from the **Actions** tab. The nightly run needs
the repository variable `ENABLE_MUTATION_TESTING` set to `true` (**Settings >
Secrets and variables > Actions > Variables**). Without it, GitHub skips the
job, so a fork such as `ergogen/ergogen-gui` runs no nightly mutation testing
unless it opts in. A manual run needs no variable. It has a read-only token and
uses no secret. It uploads `reports/metrics.json` and
`reports/mutation/` as an artifact of the run, which GitHub keeps for 30 days.

### Incremental runs

While you work on the four files or their tests, you can run Stryker in
incremental mode. It runs again only the mutants that your change can affect,
and takes the other results from your last incremental run:

```bash
pnpm test:mutation --incremental
```

Do not put `--` before `--incremental`. pnpm passes the `--` on to Stryker,
which then reads the flag as the path of a configuration file and fails with
`Invalid config file "--incremental". File does not exist!`.

The first run has no earlier result, so it runs every mutant. Each incremental
run stores its results in `reports/stryker-incremental.json`, which Git ignores.
It also writes the full reports to `reports/mutation/`, so
`pnpm check:survivors` and `pnpm metrics` work as after any run. Deleting
`reports/mutation/` keeps the stored results.

Stryker compares only the four mutated files and the test files with the stored
results. It does not see a change to anything else, such as another module that
they import, `src/setupTests.tsx`, `vitest.config.mts`, `stryker.config.json`,
or a dependency. It also misses code above the first test of a test file, such
as a `vi.mock`, and a changed test of a static mutant, which runs only while a
file loads. After such a change, run every mutant again and replace the stored
results:

```bash
pnpm test:mutation --incremental --force
```

Keep `--incremental` in that command, or Stryker leaves the stored results as
they are. A run without it, such as the one of `mutation.yaml`, neither reads
nor writes them.

On a shared machine with 24 logical CPUs, on 2026-12-29, a run without
`--incremental` took 217 s, the first incremental run 199 s, and a repeat with
no change 47 s. The repeat reused all 934 results, with the same status for
each mutant and the same score, 89.40%, as the first. Most of its time is the
initial test run, which every Stryker run does.

## Component tests in a browser

jsdom has no WebGL, no layout, and no worker, and Monaco does not run in it. A
test of `src/` that needs one of them has a name that ends in `.browser.test.ts`
or `.browser.test.tsx`. `pnpm test:browser` runs these files in headless
Chromium, with the browser mode of Vitest and the Playwright version that
`pnpm test:e2e` uses. No other command of Vitest runs them, so `pnpm test:unit`,
`pnpm validate`, the hooks, `deploy.yaml`, and `mutation.yaml` need no browser.

Install the browser once, and pass a path to run one file:

```bash
pnpm exec playwright install --only-shell chromium
pnpm test:browser src/features/preview/StlPreview.browser.test.tsx
```

`tests/browser-setup.ts` prepares each file. It mocks nothing, so a worker
starts for real. Keep a test of logic, or one that decides when a fake worker
answers, in a `.test.ts` file beside it, which starts faster.

## Engine contract tests

`tests/engine-contract/` holds the tests and fixtures that run the real engine
and assert what it generates, including the
[semantic regression corpus](#semantic-regression-corpus) and the preview
consistency check. They define the output contract of the canonical engine
pinned in `package.json`. Put every new test of engine output there, not in
`src/` or elsewhere in `tests/`.

When the `ERGOGEN_VERSION` environment variable is non-empty, as in a
deployment that selects another engine, `vitest.config.mts` excludes
`tests/engine-contract/` from `pnpm test:unit` and `pnpm validate`, even for a
contract test file named on the command line, and prints a
`[vitest] ... excluding tests/engine-contract/**` notice. To run contract tests
against the installed engine, run one file with
`pnpm exec vitest run --mode contract tests/engine-contract/<file>` or all of
them with `pnpm test:contract`.

Every other test runs with every engine:

- **GUI tests use the canonical engine version.** `src/setupTests.tsx` pins
  `installedEngineVersion` in `src/shared/platform/engineRequirements.ts` to the version
  in the `package.json` engine specifier, even inside a `^` or `~` range. If the
  specifier names no version, such as a branch or commit, GUI tests use the
  installed version. While any deployment selects an older engine, keep a
  version in the specifier, such as a `#v4.4.0` tag or a version range, or that
  deployment's GUI tests fail. To test another engine version, use
  `vi.mocked(installedEngineVersion).mockReturnValue(...)`.
- **`tests/engine-smoke.test.ts`** uses the real installed engine version. It
  verifies that the app's worker handler and prepared engine generate every
  example that `src/examples/supported.ts` enables for that engine, so new
  examples need no change in this test.
- **`src/examples/supported.test.ts`** fails if an example, the empty one
  included, asks in `meta.engine` for any version other than the canonical
  engine, or for none. The preview consistency check generates every example on
  the canonical engine.

## Semantic regression corpus

The corpus checks generated geometry and structure instead of byte snapshots.
Its suites run the prepared engine offline and read only their fixtures. In
`tests/engine-contract/`, `engine-corpus.test.ts` covers generation,
`export-corpus.test.ts` covers archive export, and
`preview-consistency.test.ts` covers the tracked previews.
The [corpus record](../records/semantic-regression-corpus.md) lists what each
suite and fixture checks. Follow these rules when you change the corpus:

- Calculate expected values in `tests/engine-contract/corpus/corpus.ts`
  manually. Never copy them from generated output.
- Ignore only documented volatile data. The corpus ignores the KiCad 8
  title-block date, which `withoutPcbGenerationDate` strips, and the date in
  archive names, which tests match by pattern.
- Bulk export tests use the probe pad under its own name,
  `bulkProbePadInjection`, so they fail if bulk export does not pass its
  injections to the worker.

### Updating corpus expectations

When a change intentionally alters generated output, such as an engine or
footprint pin update, follow these steps:

1. Inspect the new output yourself in Ergogen GUI or KiCad.
2. Update the manual expected values in
   `tests/engine-contract/corpus/corpus.ts` or the affected assertion.
3. Explain the output change in your pull request.
4. For a stale preview SVG, run `pnpm generate-previews` and review the SVG
   diff.

## Verification

`pnpm verify <feature>` proves that a feature works the way a user reaches it.
It builds the production app, serves it on a free loopback port, and runs the
journey of the feature, `e2e/journeys/<feature>.journey.ts`, in Chromium. It
keeps a screenshot and an ARIA snapshot after each step and a `result.json`
in `reports/verify/<feature>/`, also after it stops the server. The
[verify skill](../../.agents/skills/verify-ergogen-gui/SKILL.md) tells an agent how
to run a journey, read its proof, and add a journey, and its
[feature map](../../.agents/skills/verify-ergogen-gui/features/README.md) describes
each feature. `pnpm test:e2e` does not run the journeys.

Each run also keeps how long its phases took, in milliseconds. In
`result.json`, the `timings` of each step hold the action with its check, the
wait for a generation, the screenshot with each of its attempts, and the ARIA
snapshot, and the `timings` of the journey hold their totals.
`reports/verify/timings.json` holds the builds, the start of the servers, and
the totals of each journey. A run that reuses a build has no time for it, and a
base from before the timings has no times for its builds, servers, and
journeys. `ServerTimings` and `StepTimings` in `scripts/verify/proof.mts`
describe each field.

`pnpm verify --gallery` runs the journeys at two sizes and writes
`reports/gallery/index.html`. The desktop size is a window of 1280 × 720, as
`pnpm verify` runs. The phone size is the Pixel 10 of Playwright 1.66,
`devices['Pixel 10']`: a viewport of 360 × 732 at a pixel ratio of 3, with
touch and the user agent of Chrome on Android. The phone size runs second,
with a server of its own, and keeps its proof in
`reports/verify/phone/<feature>/`. Each side builds the app once and serves
that build at both sizes, so both sizes show the same bytes. A base whose
`scripts/verify/playwright.config.mts` does not read `VERIFY_BUILDS_DIR`
builds again at the phone size. The page shows each screenshot beside the
screenshot of the same step at the same size from `main`, and marks each step
whose screenshot differs. When a journey fails at the phone size, the page
names the step that failed, and the desktop proof of the feature stays. The
command exits with status 1 when a journey of this checkout fails at either
size. Open the page from the disk; it needs no server. `--base <ref>`
compares with another commit, and `--base-proof <folder>` takes the
screenshots of the base from the `reports/verify` folder of another run,
outside `reports/verify` and `reports/gallery` of this checkout. The
[gallery section of the verify skill](../../.agents/skills/verify-ergogen-gui/SKILL.md#gallery)
says how to make and read the gallery.

The gallery builds the base with the [version](ci-and-releases.md#version) that this checkout
shows, so a different number of commits marks no step. It does so only when
`version` in `package.json` is the same on both sides, so the gallery of a
release pull request still shows the new version beside the old one. With
`--base-proof`, the pictures of the base keep the version that they were taken
with. A base from before the variable `VERIFY_GUI_VERSION`, which passes the
version, ignores it and shows its own version: the gallery then marks those
steps, and nothing fails. The gallery cannot prove a change to how
the version is counted, because both sides show the count of this checkout;
`tests/gui-version.test.ts` proves it.

`reports/gallery/timings.json` holds the timings of each run of both sides, and
the time to check the dependencies of the base, set up its worktree, and write
the gallery. In CI, it is in the artifact of the gallery.

`pnpm verify --url <url> <feature>...` runs the journeys against the app at
the URL, such as the [preview of a pull request](ci-and-releases.md#pull-request-previews), and
builds and serves nothing. It checks no build ID, so the URL must name the
build that you want to prove. That app has no analytics tag, so a journey
there also fails when the browser sends a request to Google Analytics or
Google Tag Manager. `result.json` lists those hosts in
`observed.analyticsHosts`. The `offline` journey serves builds of its own, so
it cannot run with `--url`.

The `journey` job of `ci.yaml` runs one journey, `pnpm verify analytics`, and
fails when the journey fails or does not run, which fails the required
`lint-and-test` job too. The build of the journey uses the tag ID
`G-TESTJOURNEY`, and the journey answers each request to Google itself, so the
step reaches no analytics property. The `gallery` job runs every journey, as
the next section describes.

### Screenshot gallery in CI

`gallery.yaml` builds the gallery of each pull request in one job. The job
checks out the merge commit that GitHub makes of the pull request and runs
`pnpm verify --gallery --base HEAD^1`, which runs every journey at the desktop
and the phone size on both sides. By default, `pnpm verify` uses four workers
in CI and one locally. Set `VERIFY_WORKERS` to a whole number from 1 to 64
to change how many journeys can run at once. `HEAD^1` is the tip of the base
branch, so the page names the merge commit as this checkout and that tip as
the base.
The job then uploads `reports/gallery/` as the artifact
`gallery-<PR head>-attempt-<n>`, also when a journey fails. A journey that
fails at either size fails the job, but the job is not a required check. A newer push to the pull
request cancels the job of the older push. The artifact expires after seven
days.

GitHub starts no gallery for a pull request that changes only files that no
journey renders. The `paths-ignore` list of `gallery.yaml` names them:
`tests/**`, `docs/**`, `.agents/**`, `*.md`, `src/**/*.test.ts`,
`src/**/*.test.tsx`, `src/setupTests.tsx`, and `e2e/*.spec.ts`. `*.md` matches
only Markdown at the root, so a change to the served
`public/dependencies/kicanvas.LICENSE.md` still starts a gallery. A pull
request that also changes any other file gets the whole gallery.
`tests/workflow-security.test.ts` pins the list and fails when a pattern
matches a file in `public/`, `e2e/journeys/`, `scripts/verify/`, or the app
code in `src/`. Add a pattern only for files that no build and no journey
reads.

To open the gallery of a pull request:

1. Find the run of the **Gallery** workflow for the head of the pull request:

   ```shell
   gh run list -R ceoloide/ergogen-gui --workflow gallery.yaml --branch <PR branch>
   ```

2. Download the artifact into a new folder:

   ```shell
   gh run download <run ID> -R ceoloide/ergogen-gui --dir <folder>
   ```

3. Open `<folder>/gallery-<PR head>-attempt-<n>/index.html` in a browser.

The [gallery section of the verify skill](../../.agents/skills/verify-ergogen-gui/SKILL.md#gallery)
says how to read the page.

A pull request that changes `pnpm-lock.yaml`, `pnpm-workspace.yaml`, or
`patch/` gets no gallery, because the base would run with the dependencies of
the pull request. The job passes, and its summary says why. To compare such a
pull request, run `pnpm verify` in a checkout of the base, then run
`pnpm verify --gallery --base-proof <folder>` in a checkout of the pull request
with a copy of the `reports/verify` folder of the base.
