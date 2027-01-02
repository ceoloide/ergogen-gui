# Validation and build checks

Part of the [Development guide](../../DEVELOPMENT.md).

## Validation

Install dependencies as [Run locally](../../README.md#run-locally) describes and the
native validation tools on your `PATH` as [Contributing](../../README.md#contributing)
describes. CI runs the same installer and commands. The
[acceptance record](../records/acceptance-hc-001-to-hc-004.md) shows how this
validation was checked.

These commands run validation and tests:

- `pnpm validate:fast`, alias `pnpm precommit`, runs Prettier, markdownlint,
  ESLint, Knip, actionlint, zizmor, ShellCheck, the budget check, both
  TypeScript projects, our declaration check, and all Vitest tests except the
  [component tests in a browser](testing.md#component-tests-in-a-browser). It never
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
  [mutation score](testing.md#mutation-testing) when a mutation report exists. The
  file has schema 3, which times each type check as a stage of its own.
  `pnpm metrics <stage>...` times only the named stages and the stages they
  wait for, as `scripts/ci/validate.mts` selects them, and fails on an unknown
  name. The test counts are `null` unless `test:unit` runs, and the bundle
  size is `null` unless `build` runs. `--repeat <n>` runs the stages `n` times
  and keeps the median time of each.
- `pnpm validate:extended` runs `pnpm validate:fast`, the
  [component tests in a browser](testing.md#component-tests-in-a-browser), all Playwright
  tests against production builds, which can come from the
  [local build cache](testing.md#local-build-cache), and `pnpm test:reports`.
- `pnpm test:reports` checks the JUnit reports against the
  [pull request evidence contract](ci-and-releases.md#pull-request-evidence).
- `pnpm test:e2e` runs Playwright across root, subpath, and service-worker
  update builds, and against the dev server. Install Chromium once with
  `pnpm exec playwright install chromium`.
- `pnpm test:e2e:root` sets `PLAYWRIGHT_PROJECTS=root`, so only the root
  `dist/` builds and runs, as [Browser tests](testing.md#browser-tests) describes.
- `pnpm test:browser` runs only the
  [component tests in a browser](testing.md#component-tests-in-a-browser) and writes
  `reports/component.xml`.
- `pnpm test:contract` runs only the
  [engine contract tests](testing.md#engine-contract-tests) with the installed engine and
  writes `reports/contract.xml`.
- `pnpm test:mutation` runs [mutation testing](testing.md#mutation-testing) and writes
  `reports/mutation/`.
- `pnpm verify [<feature>...]` builds and serves the app, drives the journey
  of each feature in Chromium, and keeps screenshots and a JSON result in
  `reports/verify/`, as [Verification](testing.md#verification) describes.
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
[component test in a browser](testing.md#component-tests-in-a-browser). When you change a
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
all pass, as [CI and deployment](ci-and-releases.md#ci-and-deployment) describes. So run
`pnpm validate:changed` before every commit, as `AGENTS.md` requires, and run
`pnpm precommit` when you want every check of `pnpm validate:fast` locally.

A Vite build does not check types. Only the three steps of `pnpm typecheck`
check types, and `pnpm validate:fast` runs each of them as a stage. Husky and
`lint-staged` run quick fixes on staged files before a commit, Husky checks the
commit message as [Commit messages](ci-and-releases.md#commit-messages) describes, and GitHub
enforces full validation on pull requests.

Git sets variables such as `GIT_DIR` and `GIT_INDEX_FILE` for a hook, and they
outrank the working directory. So `.lintstagedrc.json` starts each test command
through `scripts/ci/without-git-env.sh`, and a test file that runs Git calls
`clearGitRepositoryEnv()` from `tests/git-env.ts`, unless it gives Git an
environment of its own.

Prettier checks every file it can parse, except those that `.gitignore` and
`.prettierignore` list. ESLint checks every JavaScript and TypeScript file,
except those in the `ignores` of `eslint.config.mjs`.
[Validation background](../records/background.md#validation) lists the other
checks for each file group. `tests/checked-files.test.ts` fails when Git lists a
file, tracked or untracked, that neither Prettier, ESLint nor ShellCheck checks.
Make a check cover the file, or add it to `UNCHECKED` in that test with the
reason.

The budget check, `pnpm lint:budgets`, is the last step of `pnpm lint`. It
computes twelve of the counts that `pnpm metrics` prints, with the same code. In
the `.ts` and `.tsx` files of `src/` that are not tests, it counts files over
600 lines outside `src/examples`, `useEffect(` calls, `setTimeout(` and
`setInterval(` calls and calls of the [timer helpers](architecture.md#timers) outside
`src/shared/platform/timers.ts`, `localStorage.` uses, `console` calls outside
`src/shared/platform/logger.ts`, `eslint-disable` comments, `as unknown as` casts,
`data-testid` attributes, and hex colors outside `src/shared/theme` and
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
  that the [service worker](architecture.md#service-worker) precaches on the first visit.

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
[readiness summary](testing.md#browser-tests) for each failed test. `E2E_SCREENSHOTS=1`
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

## Worktree setup

[`t3.json`](../../t3.json) gives [T3 Code](https://t3.codes) two scripts: `Dev`, which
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
