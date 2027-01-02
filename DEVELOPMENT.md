# Development guide

This file documents how Ergogen GUI works and how to change it safely. Read
[README.md](README.md) for installation, local development, and self-hosting,
and [AGENTS.md](AGENTS.md) for the rules that apply to every change.
[docs/rule-checks.md](docs/rule-checks.md) names the checks for each rule (the
[context-window ablation record](docs/records/context-window-ablation.md)
documents which agent-facing prose was replaced with executable checks and
which rules earn their context window). Track future work in
[GitHub issues](https://github.com/ceoloide/ergogen-gui/issues), not in this
file. Put records of past events, measurements, and the reasons behind these
rules in [docs/records/](docs/records/), and link to them from here. See [docs/state-machines.md](docs/state-machines.md) for the app's
explicit and implicit state machines, invariants, and transition tables.

## Validation

Install dependencies as [Run locally](README.md#run-locally) describes and the
native validation tools on your `PATH` as [Contributing](README.md#contributing)
describes. CI runs the same installer and commands. The
[acceptance record](docs/records/acceptance-hc-001-to-hc-004.md) shows how this
validation was checked.

These commands run validation and tests:

- `pnpm validate:fast`, alias `pnpm precommit`, runs Prettier, markdownlint,
  ESLint, Knip, actionlint, zizmor, ShellCheck, the budget check, both
  TypeScript projects, our declaration check, and all Vitest tests except the
  [component tests in a browser](#component-tests-in-a-browser). It never
  modifies files.
- `pnpm validate` also runs the production build, then checks its size with
  `pnpm check:bundle`. Deployment requires it.
  Both run `scripts/ci/validate.mts`, which runs independent checks at once.
  Each of the three type checks, `typecheck:app`, `typecheck:tooling`, and
  `typecheck:declarations`, is a stage of its own.
  On a machine with little memory, cap the stages and test workers as
  [Limits for small machines](#limits-for-small-machines) describes.
- `pnpm validate:changed` runs the stages of `pnpm validate:fast` on the files
  that differ from `origin/main`, as the paragraph after this list describes.
  Run it before every commit.
- `pnpm metrics` runs the same checks and writes their times, test counts,
  bundle size, and pattern counts to `reports/metrics.json`, with the
  [mutation score](#mutation-testing) when a mutation report exists. The
  file has schema 3, which times each type check as a stage of its own.
  `pnpm metrics <stage>...` times only the named stages and the stages they
  wait for, as `scripts/ci/validate.mts` selects them, and fails on an unknown
  name. The test counts are `null` unless `test:unit` runs, and the bundle
  size is `null` unless `build` runs. `--repeat <n>` runs the stages `n` times
  and keeps the median time of each.
- `pnpm validate:extended` runs `pnpm validate:fast`, the
  [component tests in a browser](#component-tests-in-a-browser), all Playwright
  tests against production builds, which can come from the
  [local build cache](#local-build-cache), and `pnpm test:reports`.
- `pnpm test:reports` checks the JUnit reports against the
  [pull request evidence contract](#pull-request-evidence).
- `pnpm test:e2e` runs Playwright across root, subpath, and service-worker
  update builds, and against the dev server. Install Chromium once with
  `pnpm exec playwright install chromium`.
- `pnpm test:e2e:root` sets `PLAYWRIGHT_PROJECTS=root`, so only the root
  `dist/` builds and runs, as [Browser tests](#browser-tests) describes.
- `pnpm test:browser` runs only the
  [component tests in a browser](#component-tests-in-a-browser) and writes
  `reports/component.xml`.
- `pnpm test:contract` runs only the
  [engine contract tests](#engine-contract-tests) with the installed engine and
  writes `reports/contract.xml`.
- `pnpm test:mutation` runs [mutation testing](#mutation-testing) and writes
  `reports/mutation/`.
- `pnpm verify [<feature>...]` builds and serves the app, drives the journey
  of each feature in Chromium, and keeps screenshots and a JSON result in
  `reports/verify/`, as [Verification](#verification) describes.
- `pnpm check:reproducible-build` runs ten production builds and fails when a
  file differs between them, as [Reproducible build](#reproducible-build)
  describes.
- `pnpm fix` applies Prettier and supported ESLint and markdownlint fixes.
- `pnpm exec vitest run <path> --reporter=verbose` runs one test file with
  per-test output. `pnpm test:unit --verbose` is not a valid form.

`pnpm validate:changed` gives a faster answer while you work. It compares the
working tree with the merge base of `HEAD` and your local `origin/main`, so the
changed files include your commits, your staged and unstaged changes, and your
untracked files. Without `origin/main`, the command fails. Run
`git fetch origin main` to create or update it. Prettier and ESLint check only
the changed files. knip and the budget check run in full. markdownlint,
actionlint, zizmor, and ShellCheck run only when a file that they read changed.
`pnpm typecheck:app` and `pnpm typecheck:tooling` check both TypeScript
projects in full. They pass `--incremental` to `tsc` and keep its results in
`node_modules/.cache/tsc`, so a later run checks again only the files that
changed and the files that depend on them. Git ignores that folder. To check
from scratch, delete it with `rm -rf node_modules/.cache/tsc`. The scripts of
`package.json`, such as `pnpm typecheck`, and CI keep no such results and always
check from scratch.
The declaration check, `pnpm typecheck:declarations`, runs only when a
declaration file, a `tsconfig*.json`, a package file, a `.gitignore`, or the
check itself changed, or when a changed module is gone, or when it has no import
or export, declares a global or a module, or has a triple-slash directive, in
the working tree or at the merge base. `vitest related` runs the test files that
import a changed file, directly or through other modules. A test that reads
modules of `src/` without importing them, such as the check of analytics
parameters, runs when one of those modules changes. A stage runs in full
when a change can affect files that did not change, such as a change to
`package.json`, to a Prettier or ESLint configuration, or to
`src/setupTests.tsx`. Every test runs when a file is deleted or renamed, and
when a changed file is neither a TypeScript module in `src/` nor a test file.
The output says why each stage or step runs in full, runs on the changed files,
or does not run. `scripts/ci/validate-changed.mts` lists these rules.

When a run passes, `pnpm validate:changed` stores a hash of what it checked in
`node_modules/.cache/validate-changed.json`, and a later run with the same hash
passes without running a check. The hash covers the merge base, the path, mode,
and content of each changed file, the `.env*` files and declaration files that
Git ignores, `pnpm-lock.yaml`, `node_modules/.modules.yaml`, the Node version,
and `ERGOGEN_VERSION`. Staging or committing files does not change it. A run
stores nothing when it fails or when the hash changed while it ran. To run the
checks again, delete the file. When the `CI` environment variable is set, the
command does not use the file. `pnpm validate:fast` and `pnpm validate` never
use it.

`pnpm validate:changed --compact` leaves out the output of each stage that
passed, and prints at most 40 lines of any other, around its first diagnostic.
`pnpm validate`, `pnpm validate:fast`, and `pnpm precommit` take `--compact`
too.

`pnpm validate:changed` runs no
[component test in a browser](#component-tests-in-a-browser). When you change a
module that one covers, also run `pnpm test:browser`.

A pass of `pnpm validate:changed` is not a pass of `pnpm validate:fast`. It
checks only what the changed files can break, so it assumes that the merge base
passes `pnpm validate:fast`. It misses a test that reaches a changed file other
than through an import that Vite resolves, such as a worker that `new URL()`
names or an import with a computed path, when the script does not list that
test as one that reads the file. It misses an error in a declaration
file that a changed module causes when the declaration file imports that module.
No declaration file imports a module of the repository today. It misses an error
of an ESLint rule that reads types, in a file that did not change, when a
changed type causes it. It also misses a changed file that a tool reads for
every file it checks, when the rules in the script do not list that file. CI
catches what the command misses: on each pull request, the validation jobs run
every check in full in about two minutes, except for browser jobs that the
change cannot affect, and the required `lint-and-test` check fails unless they
all pass, as [CI and deployment](#ci-and-deployment) describes. So run
`pnpm validate:changed` before every commit, as `AGENTS.md` requires, and run
`pnpm precommit` when you want every check of `pnpm validate:fast` locally.

A Vite build does not check types. Only the three steps of `pnpm typecheck`
check types, and `pnpm validate:fast` runs each of them as a stage. Husky and
`lint-staged` run quick fixes on staged files before a commit, Husky checks the
commit message as [Commit messages](#commit-messages) describes, and GitHub
enforces full validation on pull requests.

Git sets variables such as `GIT_DIR` and `GIT_INDEX_FILE` for a hook, and they
outrank the working directory. So `.lintstagedrc.json` starts each test command
through `scripts/ci/without-git-env.sh`, and a test file that runs Git calls
`clearGitRepositoryEnv()` from `tests/git-env.ts`, unless it gives Git an
environment of its own.

Prettier checks every file it can parse, except those that `.gitignore` and
`.prettierignore` list. ESLint checks every JavaScript and TypeScript file,
except those in the `ignores` of `eslint.config.mjs`.
[Validation background](docs/records/background.md#validation) lists the other
checks for each file group. `tests/checked-files.test.ts` fails when Git lists a
file, tracked or untracked, that neither Prettier, ESLint nor ShellCheck checks.
Make a check cover the file, or add it to `UNCHECKED` in that test with the
reason.

The budget check, `pnpm lint:budgets`, is the last step of `pnpm lint`. It
computes twelve of the counts that `pnpm metrics` prints, with the same code. In
the `.ts` and `.tsx` files of `src/` that are not tests, it counts files over
600 lines outside `src/examples`, `useEffect(` calls, `setTimeout(` and
`setInterval(` calls and calls of the [timer helpers](#timers) outside
`src/utils/timers.ts`, `localStorage.` uses, `console` calls outside
`src/utils/logger.ts`, `eslint-disable` comments, `as unknown as` casts,
`data-testid` attributes, and hex colors outside `src/theme` and
`src/examples`. In test files, it counts `ByTestId` queries in `src/` and
`e2e/`, and `vi.mock(` calls in `src/`, `tests/`, and `scripts/`.
It matches text, so a match inside a comment or a string counts. Each count has
a ceiling and a message in `budgets.json`. A count above its ceiling fails with
the message, which names what to write instead. Replace the pattern instead of
raising the ceiling. A count below its ceiling also fails and prints the new
ceiling. After you remove a match, set that ceiling in `budgets.json` to the
printed count in the same commit.

The bundle check, `pnpm check:bundle`, reads the build in `dist/`, so run
`pnpm build` first. It prints five measurements and fails when one is above its
ceiling in `bundle-budgets.json`:

- `entryBytes` is the size of the entry script of `dist/index.html`.
- `eagerJsBytes` is the size of the JavaScript modules that load before the app
  starts: the entry script and each chunk that a `modulepreload` link names.
- `totalBytes` is the size of all files in `dist/`.
- `precacheEntries` and `precacheBytes` are the number and the size of the files
  that the [service worker](#service-worker) precaches on the first visit.

Sizes are in bytes, before compression. Each ceiling was set about 10% above a
build of `main`, and a measurement below its ceiling passes. When the check
fails, make the build smaller or load the new code on demand. Raise a ceiling
only on purpose, and give the reason in the pull request. The check also fails
when it cannot measure the build, such as when `dist/index.html` has no
`modulepreload` link.

Vitest writes `reports/unit.xml`, `pnpm test:browser` writes
`reports/component.xml` and a screenshot of each failed test in
`reports/component/`, and `pnpm test:reports` writes `reports/evidence.json`.
Playwright runs without retries and writes
`reports/browser.xml`, an HTML report, failure traces and screenshots, and a
[readiness summary](#browser-tests) for each failed test. `E2E_SCREENSHOTS=1`
also saves a full-page screenshot at each test step in `e2e/screenshots/`. Git
ignores all report and screenshot outputs. When you report a failure, attach
the relevant reports and traces with the commit SHA and exact command.

### Local iteration loop

Follow this sequence while you develop and before handoff:

1. Run a targeted unit test while you change logic:
   `pnpm exec vitest run <path> --reporter=verbose`.
2. Before every commit, run `pnpm validate:changed` to check formatting,
   linting, Knip, types, and the unit tests that your changes can break. Run
   `pnpm precommit` to check every file and run every unit test.
3. For root UI changes, run a targeted browser test with
   `pnpm test:e2e:root e2e/<name>.spec.ts`.
   To prove a change that a user sees, run `pnpm verify <feature>` and read its
   proof.
4. Before handoff, run `pnpm validate` to check the production build. Run
   `pnpm validate:extended` or `pnpm test:e2e` to check the root, subpath,
   service-worker update, and dev server browser tests.

### Limits for small machines

By default `pnpm validate`, `pnpm precommit`, and `pnpm validate:changed` run at
most one stage at once for each core and for each 2 GiB of available memory,
whichever is fewer, and at least one. Vitest runs one worker process for each
core but one, and at most 8, as `test.maxWorkers` of `vitest.config.mts` sets.
On a machine with little memory, these processes can run out of memory together.
These environment variables set the limits, and CI sets none of them:

- `VALIDATE_MAX_PARALLEL=<N>` runs at most `N` stages at once, from 1 to 64. A
  ready stage waits for a free slot, and ready stages start in the order that
  `scripts/ci/validate.mts` lists them. Any other value fails the run before a
  stage starts. An empty value keeps the default. `pnpm lint` also reads it, and
  sets no limit without it.
- `VALIDATE_TIMEOUT_SECONDS=<N>` ends a stage and every process of its group
  after `N` seconds, from 1 to 7200. The default is 900. The table shows such a
  stage as `TIMEOUT` and a stage that failed by itself as `FAILED`.
- `VITEST_MAX_WORKERS=<N>` runs at most `N` Vitest workers. It replaces the
  limit of 8, so a larger `N` also uses more of a large machine.

For example, on a machine with 4 cores and 5 GB of memory:

```sh
VALIDATE_MAX_PARALLEL=2 VITEST_MAX_WORKERS=2 pnpm validate:changed
VALIDATE_MAX_PARALLEL=2 VITEST_MAX_WORKERS=2 pnpm validate
```

### Test keep bar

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

### Browser tests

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
[Browser tests background](docs/records/background.md#browser-tests) explains
these rules and records timings.

A failed test's `readiness` attachment,
from `e2e/utils/readiness.ts`, records how busy the CPUs were, how many
generation requests the Ergogen worker received and finished, and the app's
worker milestones. It helps separate CPU starvation from an app fault but does
not prove the cause. A request still
running near 100% CPU fits a starved machine. A finished generation without the
expected outputs points to an app fault, even at 100% CPU. The console prints
its first 300 characters, and the HTML report includes all of it. The fixture
turns on the debug [logs](#logs) of the workers, which print the milestones, and
leaves those of the page off.

#### Local build cache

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

### Other test suites

These suites in `tests/` check workflows, releases, documentation, and
build-time settings:

- `tests/workflow-security.test.ts` checks workflow security policy.
- `tests/release-publication.test.ts` runs the release and rollback steps of
  `deploy.yaml` against local Git repositories and a loopback server that
  answers like GitHub Pages, as
  [Release tests](docs/records/background.md#release-tests) details.
- `tests/build-version.test.ts` checks build-time engine identity and that the
  build gets the app version from `scripts/ci/gui-version.mts`.
- `tests/gui-version.test.ts` checks how that script counts the commits of
  temporary Git repositories.
- `tests/analytics-tag-id.test.ts` checks the build-time analytics tag ID.
- `tests/markdown-links.test.ts` checks that every relative link in Markdown
  files reaches an existing file and heading.
- `tests/feature-map.test.ts` checks that the
  [feature map](.agents/skills/verify-ergogen-gui/features/README.md#feature-entry-contract)
  names each route of `src/App.tsx` and each spec and journey in `e2e/`, that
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

### Reproducible build

Two runs of `pnpm build` on one commit in one checkout give the same bytes.
`pnpm check:reproducible-build` checks this. It prepares the engine once and
then runs `vite build` ten times, up to five at the same time, each into a
folder of its own, so `dist` stays as it is. It computes the SHA-256 of every
file of each build, and fails when a file differs between two builds or exists
in only some of them. The files include `service-worker.js` and the precache
list inside it. `--runs <n>` sets the number of builds. Five builds at the same
time use about 2.5 GB of memory, and ten builds still take longer than most
checks, so neither `pnpm validate` nor CI runs the command. Run it after you
change the build configuration or a package that the build bundles.

The command writes the hashes of every build to
`reports/reproducible-build/hashes.json`, with the log of each build. Of each
file that differs, it keeps one copy of each version in
`reports/reproducible-build/files/<sha256>/<path>`. It keeps no other copy of
a build, also when a build fails or you stop the command.

Rolldown, the bundler of Vite 8, puts each CommonJS module that it bundles in a
function that runs on its first `require`, as Node.js does. This needs no
option, and Vite 8 ignores `build.commonjsOptions`. Rollup, the bundler of
Vite 7 and earlier, wrapped a module only when it found the module in a cycle or
behind a conditional `require`, and that finding depended on the order in which
modules finished loading. Builds of one commit then bundled mathjs in the
Ergogen worker in different ways
([#383](https://github.com/ceoloide/ergogen-gui/issues/383)).

### Mutation testing

`pnpm test:mutation` runs Stryker with `stryker.config.json`. Stryker changes
`src/features/sharing/share.ts`, `src/features/downloads/zip.ts`,
`src/utils/injections.ts`, and `src/features/generation/configAnalyzer.ts` in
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

#### Incremental runs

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

### Component tests in a browser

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

### Engine contract tests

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
  `installedEngineVersion` in `src/utils/engineRequirements.ts` to the version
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

### Semantic regression corpus

The corpus checks generated geometry and structure instead of byte snapshots.
Its suites run the prepared engine offline and read only their fixtures. In
`tests/engine-contract/`, `engine-corpus.test.ts` covers generation,
`export-corpus.test.ts` covers archive export, and
`preview-consistency.test.ts` covers the tracked previews.
The [corpus record](docs/records/semantic-regression-corpus.md) lists what each
suite and fixture checks. Follow these rules when you change the corpus:

- Calculate expected values in `tests/engine-contract/corpus/corpus.ts`
  manually. Never copy them from generated output.
- Ignore only documented volatile data. The corpus ignores the KiCad 8
  title-block date, which `withoutPcbGenerationDate` strips, and the date in
  archive names, which tests match by pattern.
- Bulk export tests use the probe pad under its own name,
  `bulkProbePadInjection`, so they fail if bulk export does not pass its
  injections to the worker.

#### Updating corpus expectations

When a change intentionally alters generated output, such as an engine or
footprint pin update, follow these steps:

1. Inspect the new output yourself in Ergogen GUI or KiCad.
2. Update the manual expected values in
   `tests/engine-contract/corpus/corpus.ts` or the affected assertion.
3. Explain the output change in your pull request.
4. For a stale preview SVG, run `pnpm generate-previews` and review the SVG
   diff.

## Source layout

UI components follow atomic design in `src/atoms`, `src/molecules`,
`src/organisms`, and `src/pages`. State that several components share is in
stores outside React, one folder for each, as described below. `src/storage`
reads and writes `localStorage`, `src/utils` holds pure logic, and
`src/theme/theme.ts` defines theme tokens.
`src/notifications` holds the messages that the banners show, in a store outside
React. Show one with `notify` from
`src/notifications/notificationStore.ts`, and read them with `useNotifications`.
`src/panels` holds which panels are open, also in a store outside React. Open or
close one with `setPanels` from `src/panels/panelStore.ts`, and read one with
`usePanels((panels) => panels.showSettings)`, so that a component renders again
only when that panel changes.
`src/features/settings` holds the settings of the user, in a store outside React
that `ergogen:settings` keeps, and `GenOption`, the switch for one of them.
`src/features/settings/settingsRegistry.ts` defines each setting in one entry,
with its default and the check of a stored value. Read and change one with
`const [debug, setDebug] = useSetting('debug')`, or outside a component with
`getSetting` and `setSetting`, all from `src/features/settings`. Change
`autorouting` only with `setAutorouting` from `src/hooks/workspaceActions.ts`,
which also stops the router. To report a new setting to analytics, add it to
`AppSettings` in `src/hooks/useAppLifecycle.ts`.
`src/features/configurations` holds the saved configurations and the document in
the editor, which can be a shared preview, in a store outside React that
`ergogen:multi-config` keeps, and `SideNavigation`, the list of saved
configurations. `src/features/configurations/configsReducer.ts` is a pure
reducer with every transition, and
`src/features/configurations/configsStore.ts` applies them and stores the
result. Read a part of the state with `useConfigs(({ configs }) => configs)`, or
outside a render with `getConfigs()`, both from `src/features/configurations`.
`getConfigs()` is up to date as soon as an action returns. A component changes
the state with the functions of `src/hooks/workspaceActions.ts`, such as
`selectConfig`, which also clear the outputs and keep the routed boards.
`ConfigEditor`, `Injections`, `SideNavigation`, and `Welcome` get these
functions as props. Only `renameConfig` and `updateRealtimeConfigInput`, which
affect nothing else, come from the store.
`src/features/generation` holds the current [generation](#generation) and its results, in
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
[autorouter](#autorouter), in a store outside React.
`src/features/autorouting/routingReducer.ts` is a pure reducer with every transition, and
`src/features/autorouting/routingStore.ts` runs the queue, stores the boards, and shows the
messages. Read a part of the state with
`useRouting(({ routedPcbs }) => routedPcbs)`, or outside a render with
`getRouting()`, and change it with `startAutoroute`, `cancelAutoroute`, and
`deleteRoutedPcb`. `src/hooks/workspaceActions.ts` does what also changes other
folders: it resets the routing when the outputs are cleared or **Autorouting**
is turned off, and saves or deletes the stored boards with their configuration.
`src/hooks` holds what connects these stores.
`src/features/injections/injectionStore.ts` holds the injections, and
`src/hooks/useAppLifecycle.ts` runs what lives as long as the app: the workers,
the autorouter, the settings analytics, and the load of a repository in the page
address. `src/App.tsx` calls it once, beside the page.
`src/diagnostics` gives each error that the app reports a code. The
[diagnostics page](docs/diagnostics.md) lists the codes and how to add one.

The code moves from these folders into feature folders, one feature at a time.
`src/features/settings` and `src/features/sharing` are the first. Two more
folders of `src` follow with later moves: `shared` for what several features
use, and `app` for what puts the features together.
`scripts/codemods/layout.mts` gives the new path of each file and the order of
the features, and `node scripts/codemods/move-feature.mts <feature>` moves one.
Production code outside a feature imports it only through its entry, such as
`src/features/sharing/index.ts`, which names each export that other code uses. A
test may import any file of a feature.

ESLint enforces the layer order `types`, `theme`, `diagnostics`, `storage`,
`utils`, `notifications`, `features/settings`, `panels`,
`features/configurations`, `features/injections`, `features/generation`,
`features/autorouting`, `features/preview`, `features/offline`,
`features/local-files`, `features/repository`, `features/downloads`,
`features/editor`, `hooks`, `atoms`, `molecules`, `organisms`, and `pages`.
`import/no-restricted-paths` checks that a folder in `src` imports only from the
folders before it. When code in two layers needs the same thing, move it to the
earlier layer, such as a shared type to `src/types`. `LAYER_EXCEPTIONS` in
`eslint.config.mjs` lists each import that still breaks the order, with one
file, one import, and an expiry date. After that date, the import fails lint.
The same rule keeps the order `shared`, `features`, and `app`. It does not check
the order of the features or the import through an entry, which the codemod takes
care of.
`import/no-cycle` rejects import cycles in `src`. It skips `import type`
declarations, because the build removes them.

Three more rules for `src` read types from the project of `tsconfig.json`:
`no-floating-promises`, `no-misused-promises`, and
`switch-exhaustiveness-check` of `@typescript-eslint`. An event handler or an
effect that starts asynchronous work must handle its failure. Await the work
where an error is already caught, or add `.catch(reportRejection(...))` from
`src/utils/reportRejection.ts`, which shows the error to the user and reports
it.

Build the URL of a file that the app serves, such as `ergogen.png`, with
`assetUrl` from `src/utils/assetUrl.ts`, so that it also works below a base
path. ESLint rejects `BASE_URL` in other production code. Show the logo with
`src/atoms/Logo.tsx`.

Download a file with `downloadBlob(blob, filename)` from
`src/utils/download.ts`. For a link that stays on the page, get its URL from
`useObjectUrl(blob)` in the same file. Both revoke the URL that they create.
ESLint rejects `createObjectURL` in other production code.

`public/dependencies` contains KiCanvas, which `index.html` loads for PCB
previews, and OpenJSCAD, which `jscad.worker.ts` uses for case previews and STL
conversion. [`SOURCES.json`](public/dependencies/SOURCES.json) records the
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
6. Use `src/utils/timers.ts` when only the time itself marks the moment.

`src/utils/timers.ts` has three helpers:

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

Print with `logger` from `src/utils/logger.ts`, the only module of the page and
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
[Diagnostics](docs/diagnostics.md) describes.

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

## Generation

Configuration generation and preview updates work as follows:

- `ergogen.worker.ts` runs Ergogen, and `jscad.worker.ts` converts its output
  into 3D previews and STL files. `src/features/generation/workerFactory.ts` creates these
  workers, and `src/features/autorouting/autorouterWorkerFactory.ts` creates the autorouter
  worker (see [Autorouter](#autorouter)), so tests can mock `Worker`.
- `src/features/generation` matches worker replies to the active generation, by request
  for `ergogen.worker.ts` and by `configVersion` for `jscad.worker.ts`. It drops
  late replies from older requests or other configurations. Background preview
  replies carry a `background-preview-<configId>` request ID and update only
  their own saved configuration.
- The app generates a configuration as soon as you open it. Auto-generation
  debounces edits by 300 ms and skips any request whose configuration,
  injections, points-only flag, and debug flag match the current or pending
  results, so a duplicate request cannot clear a finished STL conversion. During
  render, `resolvePreview` in `src/features/preview/preview.ts` selects the active preview
  payload and uses `demo.svg` when the selected output is absent.
- When `ergogen.worker.ts` fails to load or start, `src/features/generation` terminates it
  and shows the error. Auto-generation leaves the error in place, and the next
  **Generate**, or any other `generateNow` call, starts a new worker.
- Ergogen keeps injected footprints, templates, and outlines in a module-level
  registry. Closing the settings panel therefore invalidates the generation
  session, terminates and recreates `ergogen.worker.ts`, and regenerates.
  Toggling settings such as STL
  preview restarts neither worker. Auto-generation pauses while settings are
  open.
- `src/features/generation/injectionEvaluator.ts` evaluates injection code with `new Function`
  inside the worker, with a `require` function that resolves only `makerjs` and
  Ergogen internals. It is not a sandbox. Injected code from share links or
  imported repositories runs in a same-origin worker with no further isolation,
  so load only injections that you trust.
- The Monaco editor is uncontrolled. Each keystroke sets `realtimeConfigInput`
  in `src/features/configurations`, which renders nothing. `configInput` and the
  saved configuration follow after a 500 ms debounce, and editor blur flushes
  pending edits. **Share**, **Archive**, **Generate**, the `Ctrl+Enter` or
  `Cmd+Enter` shortcut, and the single-file YAML download read `realtimeConfigInput`. A
  component reads it with `useLatestConfigInput()`. Inside Monaco, the shortcut
  reads `editor.getValue()` and flushes immediately.
- After downloads, `src/features/downloads/DownloadRow.tsx` revokes blob URLs and removes
  temporary anchors. `src/features/injections/InjectionRow.tsx` revokes its blob URLs on
  content change or unmount. `src/features/preview/StlPreview.tsx` disposes replaced
  geometries on update or unmount.

### Autorouter

`autorouter.worker.ts` routes one `.kicad_pcb` with
[`@ceoloide/ergogen-autorouter`](https://github.com/ceoloide/ergogen-autorouter),
which `package.json` installs from the tarball of its GitHub release. The
worker exports the board to Specctra DSN, routes the DSN, and adds the routed
tracks and vias to the board text, so the main thread does none of that work.
The app starts it only when a user chooses **Autoroute** beside a PCB, with
the experimental setting **Autorouting** on.

- `createAutorouter` in `src/features/autorouting/autorouter.ts` starts a fresh worker for
  each board and terminates it when the job succeeds, fails, is cancelled, or
  times out. Cancelling therefore stops the router at once, and the next job
  never waits for the last one. A watchdog terminates a worker that runs 20
  seconds past the router's time limit. Each failure has one reason from a
  fixed list, such as `parse_error` or `timeout`, and only that reason may go
  to analytics.
- `src/utils/jlcpcbRules.ts` holds the autorouting settings, in millimetres,
  with JLCPCB's two-layer rules as defaults, and turns them into the router's
  rule options in micrometres. The app never reads or writes `.kicad_dru`
  files.
- Only `autorouter.worker.ts` may import the package's code.
  `@typescript-eslint/no-restricted-imports` allows other files only
  `import type`, so the router stays in the worker's chunk,
  `assets/autorouter.worker-<hash>.js`, and out of the main bundle. The service
  worker does not precache that chunk (see [Service worker](#service-worker)).
- The autorouter adds its tracks before the closing parenthesis of the board
  and changes nothing else. With nothing to route, it does not fail: for a
  board with no nets, and for a board that it routed before, it reports
  `complete` with `stoppedBy: 'converged'`, no unrouted connections, and
  `netsTotal` 0, and returns the board text unchanged.
  `src/features/autorouting/autorouter.worker.test.ts` routes boards that the prepared
  engine generates and checks both cases.

`src/features/autorouting` routes on demand and never on its own:

- **Queue.** `startAutoroute` adds a job and shows its row at once.
  `src/features/autorouting/routingStore.ts` routes the jobs one at a time, in order, with
  the settings of the moment the user chose **Autoroute**, and creates the
  autorouter client on the first job. Each job has its own `AbortController`,
  so **Cancel** stops only its job. The next job starts only when the work of
  the job before it has ended. A new configuration, a turned-off setting, and
  an unmount reset the queue: they abort the running job, whose reply then
  changes nothing, and start a new routing epoch.
- **Storage.** `src/features/autorouting/routedStorage.ts` stores each configuration's routed
  boards under its ID in the `byConfig` store of the IndexedDB database
  `ergogen:routed-pcbs`. A completed job or a deletion updates that record.
  Deleting the last board or the configuration removes it, even while
  a shared preview is open. A preview keeps its routes in memory until
  saving or editing it creates a configuration with its own ID. Turning off
  **Autorouting** clears that copy. Turning it on or selecting a configuration
  loads its boards. The routing epoch and configuration ID guard against
  late reads. Jobs that finish during a read wait for the other boards before
  saving the updated set. Reads skip invalid entries. The app waits up to
  three seconds for storage before continuing with in-memory boards.
- **Results.** `mergeRoutedPcbs` in `src/features/autorouting/autorouting.ts` adds boards to
  `results.pcbs` as `<name>_routed`, or `<name>_routed_2` when a PCB of the
  configuration has that name. `results.pcbDsns` and `results.pcbSess` hold
  the `.dsn` and `.ses` of each source board, which Outputs and the archive
  show only with **Debug** on. A new generation keeps the routed boards, and
  `routedFreshness` marks one `stale` when its source board or settings
  changed, ignoring regenerated KiCad `uuid`, `tstamp` and title block date
  values. It caches the last comparison per routed board. Before the first
  generation, stored boards appear with only their settings checked.
  After generation a missing source means `orphaned`, including when
  **Auto-generate PCB & 3D** omitted PCBs. **Generate** checks them again.
- **Eligibility.** `autorouteEligibility` accepts a `.kicad_pcb` whose
  `(version` is 20240108 or later, which the template `kicad8` writes, and
  never a routed board or a private PCB whose name starts with `_`.
- **Settings.** `ergogen:settings` stores the switch `autorouting` and, beside
  it, `autoroutingSettings`, which `sanitizeAutoroutingSettings` cleans on
  read. `src/features/autorouting/AutoroutingSettingsPanel.tsx` stores a change only when
  every field is valid.
- **Notices.** A partial routing, a board with nothing to route, and a failure
  each show one line in a warning banner. A failure leaves the other outputs
  and any earlier routed board as they were.

Bulk export in `src/features/downloads/bulkExport.ts` adds routed boards too, while
**Only download configs** is off:

- **Routed boards.** With **Autorouting** on, `BulkDownloadDialog` reads
  the boards of all selected configurations in one transaction. The active
  configuration's in-memory boards take precedence. Each configuration
  gets only its own boards. A shared preview skips this read and passes no
  boards to the export.
- **Autoroute PCBs.** With the switch on, each eligible board of each selected
  configuration that has no `fresh` routed board routes with one
  `createAutorouter`, one board at a time across the worker pool, under the
  router's own time limit rather than the 30-second compile timeout. A `fresh`
  routed board is kept as it is. A failure writes
  `outputs/pcbs/<name>_routed.error.txt`, and the configuration still counts
  as exported. **Cancel** aborts the signal of the export, which terminates
  the running autorouter worker at once.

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
  `src/utils/svgOutline.ts` tells it from JavaScript by its first character,
  `<`, so the mark survives a reload, a share link, and the conflict dialog.
  The generation worker loads it with `svg.outline(svg.extract(text, name))`
  of the engine, as the engine loads `outlines/<name>.svg` of a bundle, and an
  archive export writes it back as `<name>.svg`. An outline that does not
  load, SVG or JavaScript, is skipped with a warning that names it and gives
  the reason of the engine. A configuration that uses it fails with that
  reason.
- **Name conflicts.** Repositories, archives, and share links all merge through
  `src/utils/injections.ts`. On a name conflict, you choose to skip, overwrite,
  or keep both as `name_1`, and you can apply that choice to all remaining
  conflicts.

## Sharing

`src/features/sharing/share.ts` encodes
`{ config, injections?, guiVersion, ergogenVersion }` into the URL hash with
`lz-string`.
[Share links in README.md](README.md#share-links) states the public contract.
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

`src/utils/featureFlags.ts` gates custom templates and custom outlines, which
require Ergogen 4.3.0 or later. It uses the first match among these sources:

1. URL parameters `?ff_templates=` and `?ff_outlines=` set to literal `true` or
   `false`.
2. Build variables `VITE_FEATURE_*` set to literal `true` or `false`.
3. Engine support, which is on when the installed engine version is at least the
   feature's minimum version.

`src/utils/engineRequirements.ts` is the single registry for the engine version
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
   `src/utils/engineRequirements.ts`.
2. Add its build-variable override to `featureEnvOverrides` in
   `src/utils/featureFlags.ts`. TypeScript rejects any feature that lacks an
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

Only `src/storage` uses `localStorage`, and ESLint rejects it in other
production code. `src/storage/keys.ts` names each key. Browsers of existing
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

## Engine and footprints

The installed `ergogen` package is read-only. `pnpm build-ergogen` runs
`patch/patch_ergogen.sh`, which also runs from `postinstall`, `predev`,
`prestart`, `prebuild`, `pretest:unit`, `pretest:browser`, and
`pretest:contract`. The script copies `ergogen` to `node_modules/.ergogen-engine`, links its installed
dependencies, fetches both footprint libraries at pinned full commit SHAs, and
verifies that the engine and every community footprint load. It leaves the
footprint index of the engine as it is. It never runs a nested install or build
and never changes Git configuration. An input stamp skips repeat runs when
inputs are unchanged, and changed inputs clear the Vite cache. Vite and Vitest
alias `ergogen` and its subpaths to `node_modules/.ergogen-engine`.

`src/features/generation/communityFootprints.ts` is the registry of the community
footprints. The Ergogen worker adds them to the engine once, with
`ergogen.inject`, before it injects the footprints of a user, so a footprint of
a user replaces a community footprint with the same name. Scripts that run in
Node load the registry through `scripts/community-footprints.js`. To bundle
another footprint of either library, add it to the registry.

`patch/patch_ergogen.sh` defines the default footprint pins and repository URLs.
To override them for a single run, set `CEOLOIDE_FOOTPRINTS_COMMIT` or
`INFUSED_KIM_FOOTPRINTS_COMMIT` to another full 40-character SHA, or set
`CEOLOIDE_FOOTPRINTS_URL` or `INFUSED_KIM_FOOTPRINTS_URL` to a mirror of the
same repository. Change the defaults only in a reviewed pull request with full
validation, including browser tests. Engine preparation tests use local Git
fixtures and need no network access.

### Engine experiments

Canonical installs, pull request CI, and default deployments use the
`package.json` specifier and the frozen `pnpm-lock.yaml`. To change the
canonical engine, update both files in a reviewed pull request.

Use a separate checkout to test another engine locally. Never commit an
experiment's `package.json`, `pnpm-lock.yaml`, or preview SVGs. Run
`node scripts/preinstall.js` before `pnpm install`:

```shell
export ERGOGEN_VERSION=github:ceoloide/ergogen#develop   # or ergogen@<version>
export pnpm_config_verify_deps_before_run=false
node scripts/preinstall.js
pnpm install --no-frozen-lockfile
pnpm dev
```

`scripts/preinstall.js` backs up `package.json`, and `postinstall` restores it.
`package.json` then names the canonical engine and the lockfile names the
experiment. By default, pnpm 11 installs again before a script when the two
differ, which brings back the canonical engine, so
`pnpm_config_verify_deps_before_run=false` turns that check off. Keep both
variables exported while you work in that checkout, and unset both before you go
back to the canonical engine.

Engine preparation fails if `ERGOGEN_VERSION` differs from the installed
specifier, and Vite also reads it as the displayed engine identity. While
`ERGOGEN_VERSION` is set, Vitest excludes the engine contract tests, so
validation does not run them. [Run them explicitly](#engine-contract-tests). Before you report canonical test
results, restore canonical inputs and reinstall with `--frozen-lockfile`.

### Deployment engine

The `ERGOGEN_VERSION` repository variable (**Settings > Secrets and variables >
Actions > Variables**) selects the engine that `deploy.yaml` builds for that
repository only. Pull request CI ignores it and always validates the canonical
engine. It accepts these values:

- Unset or empty uses the canonical `package.json` specifier and frozen
  lockfile.
- `github:<owner>/<repo>#<branch>` installs the branch's commit when the build
  starts.
- `github:<owner>/<repo>#<tag>` installs the tag's commit and peels annotated
  tags.
- `github:<owner>/<repo>#<40-character SHA>` installs that exact commit. Use a
  full SHA when a name matches both a branch and a tag.

The override accepts public GitHub repositories only. The resolver normalizes
uppercase hex to lowercase and ignores surrounding whitespace. Validate a
non-canonical engine in a separate checkout before you select it.

On every run, `node scripts/ci/deploy-engine.mts resolve` in the `build` job
pins a branch or tag to one commit. The install step runs the
[engine experiments](#engine-experiments) procedure with that pinned specifier,
and `deploy-engine.mts verify` and `pnpm validate` use it too. With an override
only, `resolve` also sets `pnpm_config_verify_deps_before_run=false` for the
later steps, for the reason that
[engine experiments](#engine-experiments) gives. A canonical deploy keeps the
check. The deploy workflow itself runs no browser tests or `pnpm test:reports`.
The CI run that it waits for runs them, but with the canonical engine only.
[Deployment engine background](docs/records/background.md#deployment-engine)
describes each step.

After you change how a deploy installs or builds its engine, commit and run
`node scripts/ci/check-deploy-engine.mts`. In temporary clones of `HEAD`, it runs
the steps of the `build` job in `deploy.yaml` through `pnpm validate` with
Ergogen 4.2.1, and the steps before `pnpm validate` with the canonical engine.
It fails when a step fails, when pnpm installs again after the install step,
when the site does not report Ergogen 4.2.1, or when a step changes
`package.json` or leaves a file behind. It needs network access and takes one
to two minutes, so neither `pnpm validate` nor CI runs it. Pass a commit to check that
commit instead of `HEAD`.

The override may select an engine older than the canonical engine. The site then
hides examples whose `meta.engine` requirement that engine does not meet, along
with features disabled by the registry in [Feature flags](#feature-flags).
Every example asks for the canonical engine, so such a site shows no example,
and **Empty Configuration** starts the empty configuration with that engine's
version in `meta.engine`. Tracked preview SVGs for hidden examples still
deploy, but the UI does not show them. Leave `ERGOGEN_VERSION` unset on any
repository that deploys the canonical engine so its deployment also runs the
[engine contract tests](#engine-contract-tests). The `llms.txt` of the site
links the engine that it runs, as
[Reference for language models](#reference-for-language-models) describes.

Version checks read the engine's `package.json` version, so a development branch
reports whatever version its `package.json` holds. Bump an engine development
branch to the next version, such as `4.4.0-develop`, in the same change that
lands the first feature gated on that version. From that commit onward, Ergogen
GUI treats the branch as supporting every feature registered for that version.

Git tracks the example preview SVGs in `public/images/previews`. Regenerate them
only with `pnpm generate-previews` and review the diff. Builds never rewrite
them.

### Reference for language models

`public/llms.txt` follows the [llms.txt](https://llmstxt.org) format and links
to `public/llms-full.txt`. Vite copies both files to the root of the build, so
the site serves them at its base path. Write the text of `llms-full.txt` above
the heading `## Bundled footprint reference` by hand. `pnpm generate-llms`
writes everything from that heading to the end of the file, from the registry
of the community footprints, the footprint index of the prepared engine, and
the default commit of @ceoloide's footprint library in
`patch/patch_ergogen.sh`. Run it, and commit the result, whenever you change
`src/features/generation/communityFootprints.ts` or a footprint pin. It formats what it
writes with Prettier, fails when the heading is missing, and a second run
changes nothing:

```shell
pnpm generate-llms
git diff --exit-code public/llms-full.txt
```

An override in `.prettierrc` makes `pnpm format:check` check both files as
Markdown. `tests/llms-txt.test.ts` checks the format of both files, that each
YAML example parses, and that each example with `meta.engine` asks for the
engine that the text describes. The engine contract test
`tests/engine-contract/llms-examples.test.ts` generates each such example.

The section `## Ergogen engine` of `public/llms.txt` links the canonical engine
of `package.json`. The plugin `llms-engine-link` of `vite.config.mts` serves
`llms.txt` in the dev server, and writes it in the build, with the link of the
engine that the site runs instead: the engine identity that the UI shows, which
`VITE_ERGOGEN_VERSION` or `ERGOGEN_VERSION` selects, and the version of the
prepared engine. `scripts/llms/engine-link.mts` makes the link. A release tag of
`ergogen/ergogen` links its release, a full commit SHA links the commit, another
branch or tag links its tree, a repository without a ref links the repository,
and an npm specifier links the release of the installed version, or its npm page
for another package. A canonical build writes `llms.txt` unchanged, so keep the committed file canonical.
`tests/llms-txt.test.ts` checks that it links the canonical engine, and
`tests/llms-engine-link.test.ts` checks the link of each kind of specifier and
that the dev server and the build link the engine of an override.

## Worktree setup

[`t3.json`](t3.json) gives [T3 Code](https://t3.codes) two scripts: `Dev`, which
runs `pnpm dev`, and `Setup Worktree`, which T3 Code runs in each worktree that
it creates, before work starts there. If your T3 Code project has not picked
them up yet, import them from `t3.json` in **Settings → Projects → Actions**
(**Import from t3.json**). To set up a worktree that you made with
`git worktree add`, run the same command from its root:

```sh
node scripts/ci/setup-worktree.mts
```

`scripts/ci/setup-worktree.mts` takes these steps, and you can run it again at
any time:

1. It links `.env` to the `.env` of the project checkout that
   `T3CODE_PROJECT_ROOT` names. It skips this step when the variable is not set,
   when that file does not exist, or when the worktree already has a `.env`.
2. It warns when the pnpm store is on another filesystem than the worktree,
   because pnpm then copies each package instead of linking it.
3. It runs `pnpm install --frozen-lockfile`.

Git ignores `.env` and the marker files in `.t3/`, which show the state of the
setup:

| File                | Meaning                                                   |
| ------------------- | --------------------------------------------------------- |
| `.t3/setup-running` | The setup runs. The file holds its process ID.            |
| `.t3/setup-done`    | The last setup succeeded.                                 |
| `.t3/setup-failed`  | The last setup failed or was stopped. The file holds why. |

The command exits with a status other than 0 when the install fails or when
`SIGINT`, `SIGTERM`, or `SIGHUP` stops it.

## CI and deployment

GitHub Actions runs validation and deployment under these rules:

- `ci.yaml` runs on every pull request, including stacked ones, and on every
  push to `main`, with a read-only token and unpersisted checkout credentials.
  Its `lint-and-test` job, which branch rules require, waits for the validation
  jobs, checks out nothing, and fails unless each one succeeded, also when the
  run was cancelled. It accepts a skipped browser job only when the `changes`
  job allowed it, as [Skipped browser jobs](#skipped-browser-jobs) describes, and
  fails when the `changes` job was cancelled. A newer push to the pull request
  cancels the run of the older push, so a failed `lint-and-test` check on an
  older commit is expected. A run on `main` is never
  cancelled and does not wait for another one. It skips the `changes` job and
  runs every validation job. It tests the merged commit, because a pull request
  may merge after CI tested it against an older `main`. If it fails, fix `main`
  or revert the merge first. The validation jobs run at the same time, each on a
  fresh checkout and install, and each runs `pnpm test:reports --job <id>` and
  uploads `reports/` and Playwright output, as [Pull request
  evidence](#pull-request-evidence) describes. The browser jobs install only the
  headless Chromium shell.
  - `checks` runs `pnpm check:version` as [Version](#version) describes, then
    `pnpm metrics` with every stage of `pnpm validate` except `test:unit`.
  - `unit (1)` and `unit (2)` each run half of the Vitest files with
    `pnpm test:unit --shard`.
  - `component` runs `pnpm test:browser`.
  - `e2e-root (1)` and `e2e-root (2)` each run half of the tests of the
    `chromium` project with `PLAYWRIGHT_PROJECTS=root` and `--shard`.
  - `e2e-extras` runs the other three Playwright projects with
    `PLAYWRIGHT_PROJECTS=extras`.
  - `journey` runs `pnpm verify analytics` as [Verification](#verification)
    describes.
- `deploy.yaml` runs when `ci.yaml` passes on a push to `main`, on manual
  dispatch, and on `repository_dispatch`, and never releases a pull request. Its
  `build`, `deploy`, and `smoke` jobs build once and publish that exact build, as
  [Releases and rollback](#releases-and-rollback) describes.
- `dependabot-auto-merge.yaml` runs on every pull request to `main`. Its
  `auto-merge` job, the only one that merges a pull request, runs only for
  Dependabot, as [Dependabot updates](#dependabot-updates) describes. It is not
  a required check.
- `gallery.yaml` runs on every pull request with a read-only token and no
  secret. Its `gallery` job is not a required check. It builds the screenshot
  gallery as [Screenshot gallery in CI](#screenshot-gallery-in-ci) describes.
- `preview.yaml` runs on every pull request. Its `decide` job checks that the
  Cloudflare secrets exist, its `build` job has a read-only token and no
  secret, its `deploy` job deploys a preview, and its `journey`
  job, with a read-only token and no secret, runs a journey against the
  preview, as [Pull request previews](#pull-request-previews) describes. None
  of its jobs is a required check.
- `mutation.yaml` runs each night where the variable `ENABLE_MUTATION_TESTING`
  is `true`, and on manual dispatch, with a read-only token, as
  [Mutation testing](#mutation-testing) describes.
- `title.yaml` runs on every pull request, and again when its title, body, or
  base changes, with a read-only token and no secret. Its
  `conventional-commits` job checks the title, as
  [Commit messages](#commit-messages) describes. [Branch rules](#branch-rules)
  makes it a required check.
- Build variables come from repository variables as listed in
  [Configuration in README.md](README.md#configuration). `ci.yaml`,
  `deploy.yaml`, and `vite.config.mts` read the analytics tag ID only from
  `VITE_GTAG_ID`.
- Every job that runs Vite or Vitest checks out the full history with
  `fetch-depth: 0`, because `scripts/ci/gui-version.mts` counts commits for the
  app version. It fails in CI when the history does not reach the last change of
  the version. Elsewhere, it warns and uses the version of `package.json`.
- Actions are pinned by commit SHA and updated by Dependabot with a seven-day
  cooldown. Update `tests/workflow-security.test.ts` with any workflow change.
  [CI background](docs/records/background.md#ci-and-deployment) lists what it
  checks.

### Skipped browser jobs

In a pull request to `main`, the browser jobs `component`, `e2e-root`,
`e2e-extras`, and `journey` skip when every changed file is one that they never
read, such as documentation. The `checks` and `unit` jobs always run.
`skippableJobs` in `scripts/ci/contract.mts` holds the allowlist. Add a path only
with proof that no browser job reads it.

The `changes` job lists changed files and their Git modes in two comparisons, and
both must allow a skip. One compares the tip of the base branch with the merge
commit that CI tests. The other compares the merge base with the head of the pull
request, as `pnpm assess:pr` does, and so includes a change that `main` made too.
The job runs the classifier of the base branch, so a pull request cannot change
how it is classified, and it runs no file of the pull request. Its output
`browser` is `false` only when the browser jobs may skip. They run in every other
case:

- A changed path is not on the allowlist. A renamed file counts with both of its
  paths.
- A changed file is not a regular file before or after the change. A symbolic
  link, Git mode `120000`, can have the allowed name of a Markdown file and lead
  the dependency scan of the dev server to HTML files.
- A comparison holds no file, or 300 or more.
- The pull request has no merge base with the base branch, or more than one.
- The classifier does not recognize the list of files, for example because an
  object ID is not a full SHA-1, or a status is unknown or contradicts the file
  modes.
- The pull request targets another branch than `main`. GitHub keeps its checks
  when it is retargeted to `main`, where its change also holds the other branch.
- The `changes` job fails, or does not run, as on a push to `main`.

`pnpm assess:pr` decides again from the files and modes that GitHub lists, and
rejects a skipped job that its own answer does not allow.

### Releases and rollback

GitHub Pages serves the `gh-pages` branch using a legacy build from `/ (root)`
under **Settings > Pages**. Only `deploy.yaml` commits to `gh-pages`.

A push to `main` is released only after `ci.yaml`, with its browser tests,
passes on that exact commit. Each run of `ci.yaml` on `main` starts `deploy.yaml`
when it ends, and GitHub skips every job unless that run passed and its commit
is still the head of `main`. When a CI run on `main` fails for a reason outside
the code, re-run its failed jobs. If they pass, the release starts. A
`rollback_to` run, a manual run, and a `repository_dispatch` run do not wait for
CI, so the owner can release while CI is broken.

Every release or rollback runs through these jobs:

1. **Build (`build`, read-only token).** This job validates and builds once with
   `VITE_BUILD_ID=<commit>.<run id>.<run attempt>`, which the site serves in
   `build-id.txt` and the `ergogen-build-id` meta tag. It adds `404.html`,
   `.nojekyll`, and on `main` when `CNAME_DOMAIN` is set, `CNAME`. It sets every
   file to mode `0644`, records the Git tree ID of `dist` to pin every path and
   byte, and uploads `dist` as a one-day artifact.
2. **Deploy (`deploy`, write token).** This job runs no checkout, install, or
   repository code, only the artifact download and fixed shell commands in
   `deploy.yaml`. It downloads the artifact by the ID that `build` reported, and
   the download action fails on a digest mismatch. It publishes nothing unless
   all these checks pass:
   - If a CI run started this run, CI passed on the push of this run's commit to
     `main`.
   - The downloaded files match the recorded Git tree ID and build ID.
   - This run's commit is still the head of `main`. Otherwise, the job reports
     "Not published", succeeds, and leaves publishing to the newer run.
   - The push is a fast-forward of the `gh-pages` commit that `deploy` read.

   `deploy` then creates a commit with the validated tree, the previous release
   as its parent, and trailers `Source-Commit`, `Build-Id`, `Artifact-Id`,
   `Artifact-Digest`, and `Workflow-Run`, and checks that `gh-pages` points to
   that commit. [Release checks](docs/records/background.md#release-checks)
   explains what each check prevents.

3. **Smoke (`smoke`, read-only token).** This job runs
   `scripts/ci/smoke-site.mts` against the public URL, which uses the custom
   domain from the release's `CNAME`, or `https://<owner>.github.io` below
   `PUBLIC_URL`. The script polls until `build-id.txt` names the release, then
   checks that the base path, the client route `new` through `404.html`, and
   every local file that `index.html` loads serve the bytes of the published
   commit. Each poll adds a unique query string to every request to bypass the
   [Pages CDN cache](docs/records/background.md#release-smoke-check).
   The whole check has a hard ten-minute deadline, and any request or download
   still running then is aborted and fails the check. A smoke failure means the
   release is on `gh-pages` but is not served correctly. Roll back or fix
   forward.

Production runs share the `pages` concurrency group without cancelling
in-progress runs, and manual runs on other branches build in their own group and
never publish. Concurrency groups cannot order runs. GitHub keeps only one
pending run per group, so any run that joins `pages`, including a re-run or
manual run, replaces the pending run, even a newer one, which then shows as
cancelled. The site stays at the last release until the next push to `main` or
a [fresh release of its head](#releasing-main-again).

Run these commands to inspect what is served and where it came from:

```shell
curl -fsS https://<site>/build-id.txt     # <commit>.<run id>.<run attempt>
git fetch origin gh-pages
git log --format='%H %s%n%(trailers)' origin/gh-pages
```

`gh-pages` keeps every release, so it only grows. Shallow or single-branch
clones such as `git clone --single-branch` skip it. See
[Release history size](docs/records/background.md#release-history-size).

#### Release health

`pnpm release:health <site-or-url>` runs the editor and generation journey of
[`pnpm verify`](#verification) against a public site, prints whether it passed,
and keeps the proof in `reports/verify/generate/`:

```shell
pnpm release:health qa
pnpm release:health production --metrics-file metrics.json
pnpm release:health https://<owner>.github.io/ergogen-gui/
```

The browser blocks each request to another origin, so the run adds no session
to the analytics of the site. The journey fails when a request to Google
Analytics or Google Tag Manager is not blocked. A fork sets these variables to
check its own sites by name:

| Site         | Variable                        | Default                        |
| ------------ | ------------------------------- | ------------------------------ |
| `qa`         | `RELEASE_HEALTH_QA_URL`         | `https://ergogen.ceoloide.com` |
| `production` | `RELEASE_HEALTH_PRODUCTION_URL` | `https://ergogen.xyz`          |

`--metrics-file` also compares the exceptions of the two newest versions in a
JSON file, which you export from any analytics backend:

```json
{
  "site": "ergogen.example.com",
  "versions": [
    {
      "version": "1.2.0",
      "sessions": 400,
      "exceptions": [
        { "error_code": "STL_WORKER_FAILED", "kind": "app", "sessions": 6 },
        { "error_code": "CONFIG_INVALID", "kind": "config", "sessions": 90 }
      ]
    },
    {
      "version": "1.1.9",
      "sessions": 900,
      "exceptions": [{ "message": "Worker crash", "sessions": 9 }]
    }
  ]
}
```

- `site` is the hostname that every row comes from, and must be the hostname of
  the checked site, because two sites have different visitors.
- `versions` holds the versions in any order, each once. `version` is the
  `gui_version` of the events, three numbers separated by dots. `sessions`
  counts all sessions of the version, also those without an exception.
- Each row of `exceptions` has `sessions`, the number of sessions that sent the
  exception, not the number of events. It also has an `error_code`, a
  `message`, or both. A row with an `error_code` needs the `kind` of the code,
  `app` or `config` (see [Diagnostics](docs/diagnostics.md#analytics-parameters),
  where the event calls it `error_kind`).

The script ignores rows of the kind `config`, and groups the others by
`error_code`, or by `message` when a row has no code. The measure is the sum of
their `sessions` as a share of the sessions of the version, at most 100%. A
session that sent two different exceptions counts in both rows. The script
lists each code or message that only the newest version has, and prints one
result:

- `worse` when the share of the newest version is higher than the share of the
  previous version, by any amount. Read the printed counts, because a small
  difference can be chance.
- `same` when it is equal or lower.
- `unknown` when the newest version has fewer than 100 sessions, when the file
  has fewer than two versions, or when the previous version has no session.

The exit status is 0 when the journey passed and the result is not `worse`, 1
when the journey failed or the result is `worse`, and 2 when an argument or the
file is wrong.

#### Rolling back a release

A rollback is a production release that serves an earlier release again. Only
the owner can run it on `main`. Choose a `gh-pages` commit that `deploy.yaml`
published, identified by a `Source-Commit` trailer. You cannot restore the
single commit left by the earlier publisher with this workflow. If the base path
has changed since that release, fix forward instead of rolling back.

Run these commands to roll back to an earlier release:

```shell
gh workflow run deploy.yaml --ref main -f rollback_to=<gh-pages commit SHA>
gh run watch    # rollback, then smoke
```

The `rollback` job runs with a write token and fixed shell commands only. It
checks that the target commit is in `gh-pages` history and was published by
`deploy.yaml`, then fast-forwards `gh-pages` to a new commit with that exact
tree and trailers `Source-Commit`, `Build-Id`, `Rollback-To`, `Requested-By`,
and `Workflow-Run`. It changes nothing if that tree is already served. The
`smoke` job then verifies the restored build below today's `PUBLIC_URL`. The
next push to `main` that passes CI replaces the rollback, and so does a passing
re-run of CI on the head of `main`.

#### Releasing main again

To release the head of `main` again without a new commit, such as after a
rollback or a cancelled run, start a fresh workflow run on `main` without
`rollback_to`:

```shell
gh workflow run deploy.yaml --ref main
gh run watch    # build, deploy, then smoke
```

This run validates, builds, and publishes like a push with a new build ID, but
it does not wait for CI. First check that `ci.yaml` passed on the head of `main`.
Re-running all jobs of the latest run of `main` does the same, with two limits.
GitHub allows re-runs for only 30 days after a run, and re-running only the
failed or `deploy` job requires the build's one-day artifact, which may have
expired.

### Pull request evidence

`scripts/ci/contract.mts` defines a passing pull request run as a list of
jobs, `validationJobs`, with the shards, steps, and reports of each, and the
required `lint-and-test` job, which passes only when they all succeeded, apart
from [skipped browser jobs](#skipped-browser-jobs). Every shard of a job must
pass its named steps. Each unit shard must write `reports/unit.xml`, `component`
must write `reports/component.xml`, and each browser shard
`reports/browser.xml`, that holds at least one test and no failures, errors, or
skipped tests. The browser reports of `e2e-root` must include the `chromium`
project, and the browser report of `e2e-extras` each of the other three
projects.

In CI, `pnpm test:reports` runs even after a failed step. It fails the job when
the reports break the contract or when the validation, browser, or analytics
journey step did not succeed, and it writes the identities, step outcomes,
counts, and failed tests to the job summary and `reports/evidence.json`. It
counts the analytics journey by the outcome of its step and does not read
`reports/verify/`. Without an argument it checks every report of the contract,
as after `pnpm validate:extended`. `pnpm test:reports --job <id>` checks only
the reports of that job, records the job in the evidence, and fails at once for
an id that the contract does not name. Each job and shard uploads an artifact
named `validation-<PR head>-attempt-<n>-<job>`, or
`validation-<PR head>-attempt-<n>-<job>-<shard>`, that holds that proof too. A
run on a push to `main` has no pull request, so its evidence names none, and its
artifacts carry the pushed commit in place of the PR head.

Always assess a pull request from an up-to-date `main` checkout, never from the
pull request branch:

```shell
pnpm assess:pr <number> [--json]
```

The assessor makes read-only `gh api` calls. It exits 0 only if the pull
request is open, targets `main`, and did not change during the assessment, and
the newest `ci.yaml` run for its exact head passed with intact evidence that
names it. When `main` has moved since CI tested the pull request, it also passes
only if the tested base is an ancestor of `main` and `main` has since changed no
file that the pull request changes. Otherwise, it names the overlapping files,
or says why it cannot compare them. Then update the branch. It exits 1 with a
list of problems, or 2 if it cannot run because of a GitHub API error or an
unexpected response shape. [Pull request evidence
background](docs/records/background.md#pull-request-evidence) lists every
condition. To triage a failure, open the printed run and job links, read the job
summary, and download the artifact for the JUnit reports, Playwright HTML
report, and traces. Artifacts expire after seven days, after which you must
re-run the workflow to assess again. Pass `--allow-closed` only to audit a
merged pull request. A pass describes only the moment it finished and does not
stop later pushes or merges.

### Branch rules

GitHub enforces the ruleset `main: require CI` (ID 27290096), the merge
settings of the repository, and read-only Actions token defaults, defined in
`scripts/ci/ruleset-proposal.json`, `scripts/ci/merge-settings-proposal.json`,
and `scripts/ci/workflow-permissions-proposal.json`. Nobody can push to `main`,
including the owner. A pull request merges only when all of these hold:

- Its conversations are resolved.
- The checks `conventional-commits` and `lint-and-test` from the GitHub Actions
  app pass on its head. The branch may be behind `main`.
- It merges by squash. With `PR_TITLE`, the title of the pull request is the
  default subject of the commit on `main`, and the person who merges can still
  change it. The default body holds the messages of the squashed commits.

The owner applied
[Title check and squash merges](docs/records/branch-rules.md#title-check-and-squash-merges)
on 2026-12-04 (UTC), and applied
[Merged branches](docs/records/branch-rules.md#merged-branches) and
[Branches behind main](docs/records/branch-rules.md#branches-behind-main) on
2026-12-30 (UTC); `pnpm check:settings` reported `ENFORCED` and exited 0 after
each change.

GitHub accepts the conclusions `success`, `skipped`, or `neutral` for a
required check, so a mergeable pull request may not have run its validation.
[Pull request evidence](#pull-request-evidence) shows how to assess one. The
ruleset does not cover `gh-pages`.

A revert pull request that GitHub's **Revert** button opens has the title
`Revert "<title>"` and one commit with the subject `Revert "<subject>"`. Both
fail `conventional-commits`, so rename both as
[Commit messages](#commit-messages) describes. A Dependabot pull request has a
title such as `chore(deps): bump ...` from the prefix in
`.github/dependabot.yml`, and one commit with the same subject, so both pass.
`title.yaml` needs no secret, so it also runs for Dependabot.
[Dependabot updates](#dependabot-updates) describes how to bring a Dependabot
pull request up to date.

The ruleset checks only the names and conclusions of the required checks, so
review every change to workflows and scripts. As the owner, run
`pnpm check:settings` to confirm that GitHub still enforces all three settings.
[Branch rules in docs/records](docs/records/branch-rules.md) holds their limits,
the cutover record, and the procedures to change the required checks and to
apply, re-apply, or roll back the settings.

### Dependabot updates

Each week, Dependabot opens pull requests for the npm packages and the GitHub
Actions that have a newer version, at least seven days old, as
`.github/dependabot.yml` configures. It groups the npm updates:

| Group                               | Updates                                          | Merged by  |
| ----------------------------------- | ------------------------------------------------ | ---------- |
| `development`                       | Minor and patch, of all development dependencies | Auto-merge |
| `vite`, `vitest`, `eslint`, `react` | Major, of the packages of that family            | A person   |

Every other npm update gets a pull request of its own, which a person merges.
An entry under `ignore` holds a package back, and its comment says when to
remove it.

Both entries set `rebase-strategy: disabled`, so Dependabot rebases no pull
request on its own, and a push to `main` causes no new CI run on the open ones.
Ask for a rebase only when a pull request needs it, such as to resolve a conflict
with `main`: comment `@dependabot rebase` on it. Do not use **Update branch**,
which adds a commit by someone else, after which Dependabot no longer rebases
that pull request.

`dependabot-auto-merge.yaml` turns on auto-merge, with squash, for a pull
request that Dependabot opened and last pushed, when `dependabot/fetch-metadata`
reports only minor and patch updates of npm development dependencies. It never
does so for a production dependency, a major update, or a GitHub Action. GitHub
then merges the pull request when it meets the [branch rules](#branch-rules), so
a failed required check blocks it. Note these limits:

- A minor update of a `0.x` version, such as `0.21` to `0.22`, counts as minor,
  although it can break its users.
- Development dependencies such as `vite` build the site, so an update can
  change what users get.
- GitHub starts no workflow for a push that the token of a workflow causes, so
  this merge starts neither `deploy.yaml` nor `ci.yaml` on `main`. The next merge
  by a person tests and releases it, or
  [release main again](#releasing-main-again).
- Auto-merge stays on when someone with write access pushes to the pull request.
  To stop it, run `gh pr merge --disable-auto <number>`. The next push by
  Dependabot, such as a rebase, turns it on again. To hold an update, close the
  pull request or leave a review conversation on it unresolved.
- `gh pr merge --auto` merges at once when no check is required. Disable the
  workflow before you roll back the ruleset. The workflow runs only in
  `ceoloide/ergogen-gui`, because another repository may have no ruleset.

The owner sets up two things once. Under **Settings > Advanced Security**,
enable Dependabot version updates, which GitHub leaves off in a fork such as
this repository. Then allow auto-merge, without which the `auto-merge` job
fails:

```shell
gh api --method PATCH repos/ceoloide/ergogen-gui -F allow_auto_merge=true
```

### Pull request previews

`preview.yaml` deploys each pull request from a branch of this repository to
the Cloudflare Pages project `ergogen-gui-preview`, when the repository has the
secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`. The QA and
production sites stay on GitHub Pages. The workflow has four jobs:

1. **Decide (`decide`, read-only token).** This job checks out nothing. A
   job-level `if` cannot read secrets, so its one step gets `HAS_SECRETS`, which
   is `true` only when both Cloudflare secrets are set, and never the value of a
   secret. It writes whether `deploy` runs as an output.
2. **Build (`build`, read-only token, no secret).** This job builds the merge
   commit that GitHub makes of the pull request with `pnpm build`, at the base
   path `/` and without `VITE_GTAG_ID`, and fails when a file of the build holds
   an analytics tag ID. It uploads the build and the two files of
   `.github/preview` as artifacts.
3. **Deploy (`deploy`, `pull-requests: write`).** This job checks out nothing.
   It refuses an artifact ID that is not one decimal number, so each artifact
   lands only in its own folder. It installs Wrangler with
   `npm ci --ignore-scripts` from the two files of `.github/preview`, only
   when their hashes match the **Install Wrangler** step. It runs
   `wrangler pages deploy` from a new empty folder, so Wrangler reads no
   configuration file that the build job wrote. The repository secrets
   `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` are in the environment
   of that one step. The job then writes the address in a comment.
4. **Journey (`journey`, read-only token, no secret).** This job runs after
   `deploy` and reads the address from an output of that job. It refuses any
   value that is not
   `https://<8 hex digits>.ergogen-gui-preview[-<suffix>].pages.dev`,
   and waits until the address answers with HTTP 200, for at most 7 tries in
   about a minute. It checks out the commit that `build` built and runs
   `pnpm verify --url <address> generate`, the editor and generation journey,
   which also fails when the browser sends a request to Google Analytics or
   Google Tag Manager (see [Verification](#verification)). It uploads
   `reports/verify/` as the artifact `preview-journey-<PR head>-attempt-<n>`,
   also when the journey fails. The artifact expires after seven days.

Each push gets a deployment on a hostname of its own,
`https://<deployment ID>.ergogen-gui-preview.pages.dev`. Saved configurations
and the service worker belong to one hostname, so previews never share them.
The pull request has one comment that starts with `<!-- ergogen-gui-preview -->`,
and each push edits it to show the newest address. Cloudflare deletes a
deployment after 30 days and keeps the 100 newest.

A pull request from a fork and a run that Dependabot starts get no preview, no
comment, and no journey, because GitHub gives them no secret of Actions. Neither
does any pull request in a repository without both secrets, such as
`ergogen/ergogen-gui` today. The `decide` job passes and says why in its
summary, and GitHub skips `deploy` and `journey`. The `build` job still builds
the pull request.

To get previews in a fork, create a Cloudflare Pages project named
`ergogen-gui-preview` for direct upload in your Cloudflare account. Then add
the repository secrets `CLOUDFLARE_API_TOKEN`, a token with the permission
**Cloudflare Pages: Edit**, and `CLOUDFLARE_ACCOUNT_ID`. pages.dev subdomains
are global, so a project in another account can get the subdomain
`ergogen-gui-preview-<suffix>.pages.dev`, which both URL checks accept.

Dependabot does not update Wrangler. To update it, set the version in
`.github/preview/package.json`, then run:

```shell
npm install --package-lock-only --ignore-scripts --prefix .github/preview
sha256sum .github/preview/package.json .github/preview/package-lock.json
```

Replace the two hashes in the **Install Wrangler** step of `preview.yaml` with
the output. `tests/workflow-security.test.ts` fails until they match.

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
  [Service worker precache](docs/records/background.md#service-worker-precache)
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

## Analytics and privacy

`src/utils/analytics.ts` manages analytics consent and transport.
`src/index.tsx` calls `initAnalytics()` before rendering, and the settings
switch calls it again when toggled. Analytics follow these rules:

- **No tag ID disables analytics.** Without `VITE_GTAG_ID`, the app never loads
  the analytics script, and minification removes the loader. `src/ErgogenSettings.tsx`
  then shows **Send Usage Metrics** off and disabled with an explanation,
  regardless of stored consent.
- **Consent resolution.** The app uses the first match among these sources:
  1. A choice made in the current session whose storage write failed.
  2. The explicit key `ergogen:consent:sendUsageMetrics`.
  3. A stored `false` in the legacy `ergogen:config:sendUsageMetrics` or
     `ergogen:settings` keys. A stored `true` in either legacy key is ignored.
  4. The default, which is on in a browser tab and off in standalone PWA mode.

  Unreadable storage means off.

- **Environment block.** Analytics send no hits from Vite development builds or
  from `localhost`, `127.0.0.1`, `[::1]`, or `*.localhost` unless
  `VITE_FORCE_ANALYTICS=true`, `window.__FORCE_ANALYTICS__ = true` is set before
  load, or the tag ID matches `G-TEST*`. Tests (`MODE === 'test'`) are never
  blocked. No override bypasses consent. To check hits without sending them,
  intercept `/g/collect` in the browser.
- **Mid-session opt-out.** Turning off metrics sets `ga-disable-<ID>`, expires
  `_ga*` cookies, and removes error listeners. Opting back in resumes without a
  reload.
- **Data minimization.** Automatic page views, Google Signals, and ad
  personalization are off. `App.tsx` sends one `page_view` per route, and
  `page_location` drops the query string and hash. gtag.js sends
  `document.referrer` unless the app sets `page_referrer`, so the app sets it
  with each `page_location` and in the `config` call. A referrer on the origin
  of the app drops its query string and hash in the same way. A referrer on
  another origin is sent as the browser gives it, and a page without a referrer
  sets none. No event carries a name or text from a configuration, such as the
  name of a configuration, zone, column, row, outline, case, PCB, or injection,
  an author, a filename, or a repository URL. `preview_loaded` sends the kind of
  the preview, such as `outline` or `pcb`, from the fixed list in
  `previewKind()` in `src/features/preview/preview.ts`. An injection type other than
  `footprint`, `outline`, or `template` is sent as `other`. `keyboard_generated`
  sends numbers derived from the layout, such as key and zone counts, and
  `config_id`, the first 12 characters of a SHA-256 hash of the key positions
  only. No event carries
  the text of an error message. An error is sent by its code, kind, location,
  and stack frames, as
  [Analytics parameters in the diagnostics page](docs/diagnostics.md#analytics-parameters)
  lists. `src/analyticsPrivacy.test.tsx` records every gtag call of a session
  whose names and error messages hold a marker, and fails when a call holds the
  marker. The [analytics journey](.agents/skills/verify-ergogen-gui/features/analytics.md)
  checks `page_referrer` in the browser.
- **Autorouting events.** `autorouting_completed` sends the `status`,
  `stopped_by`, `nets_total`, `unrouted`, and `duration_ms` of a routing.
  `autorouting_failed` sends only a `reason` from the fixed list of
  `src/features/autorouting/autorouter.ts`. Neither sends the name of a board or the rules
  of the router, and `setting_changed` reports the switch `autorouting` but
  not the rules.
- **Generation events.** `generationAnalytics.ts` and `configAnalyzer.ts` send
  `generation_completed`, `generation_failed`, and `keyboard_generated`. During
  auto-generation, these events wait for a 5-second quiet period. Manual runs
  send them immediately. The `exception` event of a failed generation never
  waits. The tracker skips unchanged `config_id` values, resets
  lineage when you switch configurations, and flushes pending events on
  `pagehide` or when the page is hidden.

### Google Analytics property setup

Only maintainers of a GA4 property need this setup. Self-hosting needs no Google
account. Google Analytics reports only custom parameters registered on the
property. `scripts/ga/ga-config.mjs` declares those parameters, and
`scripts/ga/ga-config.test.mjs` fails when the app sends an unregistered
parameter. Register new parameters in `scripts/ga/ga-config.mjs` in the same
change, and move parameters that are no longer sent to `retired` instead of
deleting them.

`scripts/ga/ga-admin.mjs` applies the configuration through the Google Analytics
Admin API. Without `--apply`, both commands print only the plan, but they still
authenticate and read the property. Teardown archives managed dimensions and
metrics irreversibly, so `pnpm ga:teardown` requires `--confirm <id>` with
`--apply`:

```shell
pnpm ga:setup -- --property <id> [--stream <id>] [--prune-retired] [--apply]
pnpm ga:teardown -- --property <id> [--apply --confirm <id>]
```

`GA_PROPERTY_ID` can replace `--property`. Setup never changes a registration's
type and touches only event-scoped registrations. The admin script checks
credentials in this order:

1. `GA_ACCESS_TOKEN`, a token with the `analytics.edit` scope.
2. `GA_SERVICE_ACCOUNT`, a service account with Editor access that the script
   impersonates through the IAM Credentials API using your `gcloud` login.
3. `gcloud auth application-default print-access-token` as the default fallback.

## Commit messages

Each pull request title and each commit subject follows
[Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/),
`type(scope)!: description`:

- The type is one of `feat`, `fix`, `docs`, `style`, `refactor`, `perf`,
  `test`, `build`, `ci`, `chore`, and `revert`, in lower case. The
  specification lets a reader take a type in any case. The check asks for lower
  case, which every recent commit on `main` uses.
- The scope is optional. It names a folder, a file, or a module, such as
  `share`, `gitProvider`, or `scripts/ci`, in letters, digits, `-`, `_`, `.`,
  and `/`, with no space. Empty parentheses fail.
- An optional `!` before the colon marks a breaking change.
- One colon and one space follow, then a description that does not end in
  whitespace.
- The body of a commit message starts after one blank line.

GitHub squashes each pull request into one commit on `main`. With the
repository setting `PR_TITLE` that [Branch rules](#branch-rules) sets, the
title of the pull request is the default subject of that commit, and the person
who merges can still change it. With the setting it replaced,
`COMMIT_OR_PR_TITLE`, the commit takes the subject of the only commit of a
pull request that has one. The `conventional-commits` job of `title.yaml` runs
`scripts/ci/check-title.mts`, the script of `pnpm check:title`, on the title
and, for a pull request with one commit, on the message of that commit. It runs
again when the title is edited, with no new push. To try a title, run
`TITLE='fix(share): keep the config in the link' pnpm check:title`.

The Husky hook `.husky/commit-msg` runs the same script on each local commit,
on the message as Git will store it, without comments or the diff that
`git commit --verbose` adds. It needs only Node.js. It lets these commits pass:

- A merge commit while Git makes it, in `git merge`, `git pull`, or
  `git commit` after a merge with conflicts.
- A commit whose subject starts with `fixup!`, `squash!`, or `amend!`, as
  `git commit --fixup` writes it. `git rebase --autosquash` folds these commits
  into others. CI fails them as the message of a pull request with one commit,
  since GitHub would name the commit on `main` after them.

`git revert` writes the subject `Revert "<subject>"`, and GitHub names a revert
pull request `Revert "<title>"`. Both fail. Write `revert:`, a space, and the
subject of the reverted commit instead, such as
`revert: feat(engine): install the released Ergogen 4.3.0 (#478)`. `git revert`
runs no commit-msg hook, so change its subject with `git commit --amend` before
you push. A revert pull request from GitHub has one commit, so edit its title
and also amend the subject of that commit.

## Version

The app shows a version of three numbers, such as `0.23.4`, writes it to share
links, and sends it with analytics events. The build computes it:
`readGuiVersion` in `scripts/ci/gui-version.mts` starts from `version` in
`package.json` and raises the patch number by one for each commit that changed
the web app since the last commit that changed `version`. It follows only the
first parent of each commit, so a merged pull request counts once. For example,
when `package.json` has `0.23.0` and three pull requests that change the web app
have merged since that version was set, the app shows `0.23.3`.

So only a release changes `version` in `package.json`:

- A pull request that changes the web app (a feature, a fix, or any other change
  under `src/`, `public/`, or `index.html`) keeps `version`. The app shows the
  next patch number when it merges.
- A pull request that changes only CI, tests, tooling, docs, or agent skills
  also keeps `version`, and the app shows the same version as before.
- A release pull request changes no web app file. It raises the minor number by
  one and sets the patch number to 0, or raises the major number by one and sets
  the minor and patch numbers to 0. The name of the milestone is the version of
  the release.

A file under `src/` that holds only tests does not change the web app. These
files are the `*.test.ts` and `*.test.tsx` files and `src/setupTests.tsx`.

A change that users notice also gets a [changelog](#changelog) entry. A raise
creates no tag and no release.

`pnpm check:version` checks this rule. The `checks` job of `ci.yaml`
runs it for every pull request against the base branch of that pull request, and
for every push to `main` against the commit before the merge. The check merges
the pull request into its base, as GitHub does, and compares the `version` of
the result with the `version` of the base:

- A pull request that changes the web app passes only when both are equal.
- Any other pull request passes when both are equal, or when its `version` is
  one step above the version that the app shows at the base. One step is the
  patch number plus one, the minor number plus one with the patch number 0, or
  the major number plus one with the minor and patch numbers 0.

A raise starts from the version that the app shows, not from `package.json`, so
the app never shows a lower version or the same version again. When
`package.json` has `0.23.0` and the app shows `0.23.3`, a raise to `0.23.1`,
`0.23.2`, or `0.23.3` fails, and `0.23.4`, `0.24.0`, and `1.0.0` pass. To check a
raise, the script needs the Git history back to the last change of `version`.
The check also fails when a version is not three numbers separated by dots.

To check your commits before a push, run `git fetch origin`, then
`pnpm check:version`. It compares `HEAD` with `origin/main`, or with the base
that you name, such as `pnpm check:version origin/my-parent-branch`. It reads
commits only, not uncommitted changes.

## Changelog

`CHANGELOG.md` holds user-facing changes, newest first. Follow the conventions
in the [changelog skill](.agents/skills/ergogen-gui-changelog/SKILL.md).

## Verification

`pnpm verify <feature>` proves that a feature works the way a user reaches it.
It builds the production app, serves it on a free loopback port, and runs the
journey of the feature, `e2e/journeys/<feature>.journey.ts`, in Chromium. It
keeps a screenshot and an ARIA snapshot after each step and a `result.json`
in `reports/verify/<feature>/`, also after it stops the server. The
[verify skill](.agents/skills/verify-ergogen-gui/SKILL.md) tells an agent how
to run a journey, read its proof, and add a journey, and its
[feature map](.agents/skills/verify-ergogen-gui/features/README.md) describes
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
[gallery section of the verify skill](.agents/skills/verify-ergogen-gui/SKILL.md#gallery)
says how to make and read the gallery.

The gallery builds the base with the [version](#version) that this checkout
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
the URL, such as the [preview of a pull request](#pull-request-previews), and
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

The [gallery section of the verify skill](.agents/skills/verify-ergogen-gui/SKILL.md#gallery)
says how to read the page.

A pull request that changes `pnpm-lock.yaml`, `pnpm-workspace.yaml`, or
`patch/` gets no gallery, because the base would run with the dependencies of
the pull request. The job passes, and its summary says why. To compare such a
pull request, run `pnpm verify` in a checkout of the base, then run
`pnpm verify --gallery --base-proof <folder>` in a checkout of the pull request
with a copy of the `reports/verify` folder of the base.
