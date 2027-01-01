# Background for DEVELOPMENT.md

This file records the reasons and measurements behind rules in
[DEVELOPMENT.md](../../DEVELOPMENT.md), and the details that moved out of it on
2026-11-23. Each section links to the rules it explains. Where a section
describes what a script, test, or configuration does, that code is the current
source, and this file shows it as of 2026-11-23.

## Validation

This section explains [Validation](../../DEVELOPMENT.md#validation).

### Checks for each file group

Prettier and ESLint cover the files that
[Validation](../../DEVELOPMENT.md#validation) describes. Validation also runs
these checks on each group of maintained files:

- `src/`: TypeScript with the strict `tsconfig.json`.
- `tests/`, `e2e/`, `scripts/ci/`, and root `*.config.mts`:
  TypeScript with `tsconfig.tooling.json`. JavaScript files are not
  type-checked.
- Every `.sh` file and each Git hook in `.husky/`: ShellCheck, through
  `scripts/ci/lint-shell.mts`, which both `pnpm lint:shell` and lint-staged run.
- `.github/` workflows and configuration: zizmor. Workflows also run
  actionlint, which runs ShellCheck on `run:` blocks.
- Markdown, including `.agents/`: markdownlint.
- Declaration files: `pnpm typecheck:declarations`, as
  [Declaration check](#declaration-check) describes. A declaration file must
  belong to one of the two TypeScript projects, or this check fails.

### Declaration check

Both TypeScript projects enable `skipLibCheck`, so `tsc` only parses declaration
files, including ours. Disabling `skipLibCheck` for a whole project reports
dozens of errors inside dependencies, such as `lib.dom` against `lib.webworker`,
workbox, and react-router declarations. To check our declarations without
dependency noise, `pnpm typecheck` also runs `pnpm typecheck:declarations`,
implemented in `scripts/ci/check-declarations.mts`. That script builds each
project from its own configuration with only `skipLibCheck` disabled, checks
every declaration file, and reports diagnostics that involve our declaration
files (`src/*.d.ts` and `scripts/ci/jsdom.d.ts`) in three cases:

- TypeScript reports the diagnostic directly in one of our declaration files.
- TypeScript reports the diagnostic in a dependency file, and the related
  information points into one of our declaration files. Because TypeScript
  reports a conflict between two declarations on whichever declaration loads
  later in the program, a conflict with a dependency loaded after our file
  appears in the dependency.
- TypeScript reports the diagnostic in a dependency file on the name of a symbol
  that our declaration files also declare. An interface that we merge with a
  dependency interface, such as `Window`, can break what the merged interface
  extends. TypeScript reports that error on the first declaration without
  related information, and the output names our declaration below the error.

This filter is a bounded rule, not a complete record of every error that our
files cause. If our declaration causes an error that TypeScript reports on
another symbol with no related information pointing to our files, the script
treats it as a dependency error and filters it out. Checking every declaration
file takes most of the command's time, about 26 seconds locally. Our files are
the tracked or untracked `*.d.ts`, `*.d.mts`, and `*.d.cts` files that Git lists
outside `node_modules`. Any declaration file that belongs to neither TypeScript
project fails the check. `tsc` still type-checks all code that uses these
declarations. The [acceptance record](acceptance-hc-001-to-hc-004.md) describes
the probes behind each case.

### Screenshots

`E2E_SCREENSHOTS=1` is off by default because those screenshots check nothing
and took 13% of traced test time under load.

## Browser tests

This section explains [Browser tests](../../DEVELOPMENT.md#browser-tests).

Each project's metadata names its server and build ID, and the build ID check
in `e2e/global-setup.ts` makes sure that tests never reach a stale or foreign
server. Setting `VITE_BUILD_ID` also adds an `ergogen-build-id` meta tag to
`index.html`.

Playwright routes cannot replace the update drill's file copy because Chromium
fetches the worker script for update checks outside the page.

### Update drill network

The drill's browser ignores environment proxies because a proxy would resolve
host names itself. The fixture lets that service worker's requests to Google
Fonts pass through so they fail at name resolution instead of being aborted
through DevTools. Once DevTools aborts a service worker request, Chromium
installs a new worker on every later navigation without comparing the script,
matching DevTools' **Update on reload** behavior. Those extra installations can
interfere with the drill, though their connection to the original second-chip
failure remains inferred. See the
[acceptance record](acceptance-hc-001-to-hc-004.md).

### Browser test timings

Waits for generated outputs begin as soon as `page.goto` resolves, before the
workers start, so those waits also cover CPU-bound worker startup.

In single-sample measurements, one A. dux page used about 8 s of browser-thread
CPU on a quiet machine and 10 to 11 s with other CPU-bound processes running.
Its STL rows appeared 2.2 s into the STL test's 10 s wait on a quiet 4-core
machine, and 5.8 to 7.1 s into that wait with four other CPU-bound processes
running. Under that load, the Ergogen and JSCAD workers stayed busy 2.3 to 2.8
times longer for 1.1 to 1.25 times their CPU time.

Two parallel tests plus background load may exceed the waits for generated
outputs without any change in the app.

## Engine contract tests

This section explains why GUI tests need a version in the `package.json` engine
specifier, as [Engine contract tests](../../DEVELOPMENT.md#engine-contract-tests)
describes.

If the specifier names no version while a deployment selects an older engine,
that deployment's GUI tests use its older engine, and tests that expect
canonical behavior fail.

Contract tests that run against an older engine fail wherever that engine lacks
canonical behavior.

## Generation

This section explains rules in [Generation](../../DEVELOPMENT.md#generation).

- Each new result marks STL files pending until `jscad.worker.ts` finishes, so
  auto-generation skips duplicate requests to avoid clearing a finished
  conversion.
- Keystrokes update `ConfigContext` only after a 500 ms debounce because context
  updates re-render widely and persist all configurations.
- Closing the settings panel recreates `ergogen.worker.ts` so renamed or deleted
  injections cannot linger in Ergogen's module-level registry.

## Feature flags

Feature gates apply in every path listed in
[Feature flags](../../DEVELOPMENT.md#feature-flags) so stale stored injections
cannot reach an engine that rejects them.

## Engine and footprints

This section explains rules in
[Engine and footprints](../../DEVELOPMENT.md#engine-and-footprints).

- The installed `ergogen` package is read-only because pnpm hard-links it from
  a shared store, so engine preparation works on a copy.
- [Engine experiments](../../DEVELOPMENT.md#engine-experiments) runs
  `node scripts/preinstall.js` before `pnpm install` because pnpm 11 reads the
  manifest before the root `preinstall` hook.

## Deployment engine

This section explains [Deployment engine](../../DEVELOPMENT.md#deployment-engine).

The `ERGOGEN_VERSION` repository variable applies to one repository so that a
staging fork and production can differ without a code change.

In the `build` job, `node scripts/ci/deploy-engine.mts resolve` reads
`ERGOGEN_VERSION` from the environment and resolves a branch or tag to
`github:<owner>/<repo>#<commit>` with `git ls-remote`. Resolving on every run is
necessary because pnpm would otherwise reuse the commit in `pnpm-lock.yaml`
whenever `ERGOGEN_VERSION` matches the manifest specifier
(`github:ceoloide/ergogen#v4.3.0`). Next, the install step runs the
[engine experiments](../../DEVELOPMENT.md#engine-experiments) procedure with
that pinned specifier and `--no-frozen-lockfile`. `deploy-engine.mts verify`
fails unless pnpm installed that specifier from that exact commit. Finally,
`pnpm validate` uses the same commit for engine preparation, the UI's GitHub
link, and share links. Because `ERGOGEN_VERSION` is set, `pnpm validate` runs
the GUI tests and `tests/engine-smoke.test.ts`, and it skips the engine contract
tests that describe the canonical engine.

The version chip shows the installed package version, and the workflow step
summary records the installed version and commit when available, including for
canonical builds. The rewritten lockfile stays on the runner and is never
committed. Engine preparation keys its cache on the installed package path,
which names the commit, so a different commit always rebuilds the engine.

## CI and deployment

This section lists what `tests/workflow-security.test.ts` checks, as
[CI and deployment](../../DEVELOPMENT.md#ci-and-deployment) mentions.

`tests/workflow-security.test.ts` checks permissions, triggers, credentials, the
artifact handoff, the shared validation steps, the version check, what the
write-scoped jobs may run, and agreement between `ci.yaml`, the ruleset
proposal, and the evidence contract: the jobs, their shards, the shard totals
and Playwright project groups in their commands, their steps, and their
artifact names. It also checks that the `checks` and `unit` jobs together run
every stage of `pnpm validate`. It runs the script of the `lint-and-test` job
with the job results `success`, `failure`, `cancelled`, `skipped`, and none,
each with and without leave of the `changes` job to skip the browser jobs, the
script of the `changes` job on pull requests in local Git repositories, the
script of the gallery step of `gallery.yaml`, and the scripts of the steps
of `preview.yaml` that decide, check, install, deploy, and comment, with pull
request events and stub commands, and the title check step of `title.yaml` with
titles that hold shell syntax. It checks the groups and the ignored versions of
`.github/dependabot.yml`, and the conditions under which
`dependabot-auto-merge.yaml` turns on auto-merge.

## Release tests

`tests/release-publication.test.ts` runs the workflow steps of
[Releases and rollback](../../DEVELOPMENT.md#releases-and-rollback) directly
from `deploy.yaml` against local Git repositories and a loopback server that
answers like GitHub Pages at both the root and a subpath. It covers
runs that CI did not pass, out-of-order runs, altered, missing, and extra files,
a concurrent `gh-pages` change, byte identity, rollback, and the smoke check.

## Release checks

This section explains what each check in
[Releases and rollback](../../DEVELOPMENT.md#releases-and-rollback) prevents.

- After a CI run, the `deploy` job publishes only the commit that CI passed on
  as a push to `main`, so a commit that fails a browser test is not released.
  `deploy.yaml` uses `workflow_run` for this instead of a job that waits for CI,
  because a waiting run would hold the `pages` group and block a rollback.
- The `deploy` job publishes only while its run's commit is still the head of
  `main`, so a late or re-run obsolete job never replaces a newer release.
- The push must fast-forward the `gh-pages` commit that `deploy` read, so a
  concurrent change makes the push fail instead of overwriting `gh-pages`.
- `deploy` checks that `gh-pages` points to the commit it created, so
  `gh-pages` holds the exact validated bytes.
- A rollback across a base path change fails because restored files keep their
  original base path while `smoke` checks the current `PUBLIC_URL`. Fix forward
  instead.

## Release smoke check

This section explains the unique query string in the `smoke` job of
[Releases and rollback](../../DEVELOPMENT.md#releases-and-rollback).

The Pages CDN caches each URL, even a 404, for ten minutes and ignores
`no-cache` request headers. Without a unique query string, a repeated URL could
keep answering with what Pages served before this release.

## Release visibility

This section explains why
[Releases and rollback](../../DEVELOPMENT.md#releases-and-rollback) shows how to
inspect a release.

Releases are public because `gh-pages` history records each one and the site
serves its build ID.

## Release history size

This section records the cost of keeping every release on `gh-pages`, as
[Releases and rollback](../../DEVELOPMENT.md#releases-and-rollback) describes.

Keeping every release means `gh-pages` only grows. The owner accepts that cost.
A full clone of the repository and the `rollback` job both fetch the whole
`gh-pages` history because `rollback` needs it to find and verify the chosen
release, whereas publishing fetches only the latest release. Git stores each
unchanged file once across releases, so a release adds roughly the files whose
bytes changed. Those files include at least `index.html`, `404.html`,
`build-id.txt`, the service worker, and the hashed bundles of changed code. At
the time of writing, one release tree was about 23 MB. Treat that figure as an
observation, not a budget.

## Pull request evidence

This section explains
[Pull request evidence](../../DEVELOPMENT.md#pull-request-evidence).

The contract checks for skipped tests explicitly because Vitest and Playwright
exit 0 when tests are skipped. It deliberately does not pin test counts.

In pull request CI, `github.sha` is not the pull request head but the merge
commit that GitHub tested, which merges the head into the base at that time.

Everything a pull request run produces comes from code that the pull request can
change, so assess a pull request from an up-to-date `main` checkout, never from
the pull request branch.

The `lint-and-test` job runs with `always()`, so a failed or cancelled
validation job makes it fail instead of skipping it, because GitHub accepts a
skipped required check. A pull request can still change that job, so the
assessor checks every validation job itself and reads the `lint-and-test`
result only as the check that branch rules see.

`pnpm assess:pr` exits 0 only if all of these conditions hold:

- The pull request is open and targets `main`, and its state, target branch,
  head, and base did not change while it was assessed.
- The newest `ci.yaml` `pull_request` run for that exact head completed with
  success, every job of its latest attempt succeeded, each job and shard that
  `validationJobs` in `scripts/ci/contract.mts` names ran exactly once with
  each of its required steps, and no newer run or re-run started during the
  assessment. A browser job may instead be skipped when `skippableJobs` of `main`
  allows it for the changed files that GitHub lists. The assessor reads their
  modes from the Git trees of the merge base and the head, because a comparison
  leaves modes out, and allows no skip when GitHub cuts off a list.
- The `lint-and-test` job is the only latest `lint-and-test` check on the head
  and was created by the GitHub Actions app (ID 15368), so a same-named check
  from another workflow or app fails the assessment.
- The artifact of each contract job and shard for that run and attempt exists,
  was created during the attempt, matches its published SHA-256 digest, and its
  reports satisfy that job's contract when checked again with `main`'s code.
- Each artifact's evidence names this pull request, head, run, and attempt, and
  either names its job or no job. Every job tested the same commit, and that
  commit is a merge of the head into a commit of `main`, the tested base.
- The tested base is the tip of `main`, or `main` has moved since in a way that
  cannot overlap with the pull request. All of these must then hold:
  - The tested base is an ancestor of the tip of `main`.
  - No file that changed between the tested base and the tip of `main` is a file
    that the pull request changes. A renamed file counts with both of its paths.
    The problem names each file that both changed.
  - Both lists of changed files hold fewer than 300 files. GitHub lists at most
    300 files of a comparison, so a longer list could hide an overlap.

  Otherwise, update the branch, so that CI tests it against the new `main`.

The assessor reads the tip of `main` from the branch itself, because GitHub
leaves the `base.sha` of an open pull request at the tip that `main` had when the
pull request was last pushed to. For a closed pull request, it uses the recorded
`base.sha`. Two pull requests that change different files can still break each
other, for example when one renames a function that the other starts to call. The
assessor cannot see that. The run of `ci.yaml` on the push to `main` reports it.

## Analytics and privacy

A stored `true` in either legacy consent key, `ergogen:config:sendUsageMetrics`
or `ergogen:settings`, is ignored because older builds wrote it automatically,
as [Analytics and privacy](../../DEVELOPMENT.md#analytics-and-privacy)
describes.

## Service worker precache

This section records the size of the precache in
[Service worker](../../DEVELOPMENT.md#service-worker).

The precache is about 21 MB, including about 16 MB for Monaco. The TypeScript
worker alone is about 7 MB, so the configuration sets an 8 MiB per-file limit.
This precache makes offline startup and editor language support work at the
cost of a large first download.
