# Validation and build checks

Part of the [Development guide](../../DEVELOPMENT.md).

## Validation

Install dependencies ([Run locally](../../README.md#run-locally)) and native
tools on `PATH` ([Contributing](../../README.md#contributing)); CI runs the same
commands ([acceptance record](../records/acceptance-hc-001-to-hc-004.md)).

| Command                                          | Scope                                                                                                                                                         |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm validate:changed`                          | Changed files vs `origin/main` (run before every commit; supports `--compact`).                                                                               |
| `pnpm validate:fast` (`pnpm precommit`)          | Full Prettier, markdownlint, ESLint, Knip, actionlint, zizmor, ShellCheck, budgets, all 3 `typecheck:*` stages, and unit tests (no browser tests; read-only). |
| `pnpm validate`                                  | `validate:fast` + production `build` + `pnpm check:bundle` (required for deploy).                                                                             |
| `pnpm validate:extended`                         | `validate:fast` + `test:browser` + `test:e2e` + `pnpm test:reports`.                                                                                          |
| `pnpm metrics [--repeat <n>] [stage...]`         | Runs/times `validate` stages and writes schema-3 `reports/metrics.json` (plus mutation score if present).                                                     |
| `pnpm test:e2e` / `pnpm test:e2e:root`           | Full Playwright matrix (root, subpath, SW update, dev) / root `dist/` only.                                                                                   |
| `pnpm test:browser`                              | Vitest [component tests in a browser](testing.md#component-tests-in-a-browser) (`reports/component.xml`).                                                     |
| `pnpm test:contract`                             | [Engine contract tests](testing.md#engine-contract-tests) (`reports/contract.xml`).                                                                           |
| `pnpm test:mutation`                             | [Mutation testing](testing.md#mutation-testing) (`reports/mutation/`).                                                                                        |
| `pnpm verify [<feature>...]`                     | Browser [verification journeys](testing.md#verification) (`reports/verify/`).                                                                                 |
| `pnpm test:reports`                              | Validates JUnit reports against [PR evidence](ci-and-releases.md#pull-request-evidence).                                                                      |
| `pnpm check:reproducible-build`                  | [Reproducible build](#reproducible-build) determinism check.                                                                                                  |
| `pnpm fix`                                       | Auto-fixes Prettier, ESLint, and markdownlint.                                                                                                                |
| `pnpm exec vitest run <path> --reporter=verbose` | Run one unit test file (`pnpm test:unit --verbose` is invalid).                                                                                               |

Key validation invariants and traps:

- **`pnpm validate:changed` prerequisites & caches.** Diffs working tree
  (commits + staged/unstaged/untracked) against the merge base of `HEAD` and
  `origin/main` (run `git fetch origin main` if missing). Uses incremental `tsc`
  cache in `node_modules/.cache/tsc` (`rm -rf node_modules/.cache/tsc` to reset)
  and pass-hash cache in `node_modules/.cache/validate-changed.json` (ignored
  when `CI` is set; delete to force rerun). See `scripts/ci/validate-changed.mts`
  for exact per-stage selection rules.
- **`pnpm validate:changed` coverage gaps.** Never runs `pnpm test:browser` (run
  it manually when touching covered modules). Assumes merge base passes
  `validate:fast` and can miss dynamic references (`new URL()`), cross-file
  type-aware ESLint errors, or global tool configs. CI runs full checks
  ([CI and deployment](ci-and-releases.md#ci-and-deployment)); run
  `pnpm precommit` for full local verification.
- **Vite does not typecheck.** Only `pnpm typecheck` (`typecheck:app`,
  `typecheck:tooling`, `typecheck:declarations`) checks types.
- **Git hook environment trap.** Git sets `GIT_DIR`/`GIT_INDEX_FILE` during
  hooks, overriding `cwd`. `.lintstagedrc.json` wraps tests with
  `scripts/ci/without-git-env.sh`, and any test invoking `git` must call
  `clearGitRepositoryEnv()` from `tests/git-env.ts`.
- **Checked-files invariant.** `tests/checked-files.test.ts` fails on any
  tracked or untracked file not covered by Prettier, ESLint, or ShellCheck
  (add intentional exceptions to `UNCHECKED` with a reason; see
  [Validation background](../records/background.md#validation)).
- **Code budgets (`pnpm lint:budgets`).** Enforces 12 ratcheting text-matched
  ceilings in `budgets.json` (comments/strings count; see
  [Timers](architecture.md#timers) for `timer_helper_calls`). Going above fails
  (replace the pattern instead of raising); going below also fails so you must
  lower the ceiling in `budgets.json` in the same commit.
- **Bundle budgets (`pnpm check:bundle`).** Run `pnpm build` first; checks 5
  uncompressed byte/entry ceilings in `bundle-budgets.json` (`entryBytes`,
  `eagerJsBytes`, `totalBytes`, `precacheEntries`, `precacheBytes`, ~10%
  headroom over `main`; see [Service worker](architecture.md#service-worker)).
  Below ceiling passes; justify any ceiling raise in the PR.
- **Reports.** JUnit/evidence outputs (`reports/unit.xml`,
  `reports/component.xml`, `reports/browser.xml`, `reports/evidence.json`,
  `reports/component/`, Playwright traces, `E2E_SCREENSHOTS=1` →
  `e2e/screenshots/`, [readiness summaries](testing.md#browser-tests)) are
  gitignored. Attach relevant artifacts with commit SHA and exact command on
  failures.

### Local iteration loop

1. Targeted unit test while editing:
   `pnpm exec vitest run <path> --reporter=verbose`.
2. Before every commit: `pnpm validate:changed` (or `pnpm precommit` for full
   local checks).
3. For UI changes: `pnpm test:e2e:root e2e/<name>.spec.ts` and
   `pnpm verify <feature>`.
4. Before handoff: `pnpm validate` (build changes) and `pnpm validate:extended`
   or `pnpm test:e2e` (browser/SW/dev-server behavior).

### Limits for small machines

Default parallelism is `min(cores, floor(availMem / 2 GiB))` (≥ 1) for
validation stages and `min(cores - 1, 8)` for Vitest. Cap them on low-memory
hosts (unset in CI):

- `VALIDATE_MAX_PARALLEL=<1..64>` (also respected by `pnpm lint`).
- `VALIDATE_TIMEOUT_SECONDS=<1..7200>` (default `900`; timed-out stages report
  `TIMEOUT`).
- `VITEST_MAX_WORKERS=<N>` (replaces the 8-worker cap).

```sh
VALIDATE_MAX_PARALLEL=2 VITEST_MAX_WORKERS=2 pnpm validate:changed
VALIDATE_MAX_PARALLEL=2 VITEST_MAX_WORKERS=2 pnpm validate
```

### Reproducible build

`pnpm check:reproducible-build [--runs <n>]` prepares the engine once and runs
`vite build` 10 times (up to 5 concurrent, ~2.5 GB RAM; not run in CI), failing
if any output file (including `service-worker.js`) differs by SHA-256. Run after
changing build config or bundled dependencies. Hashes/logs go to
`reports/reproducible-build/hashes.json`, and differing file copies to
`reports/reproducible-build/files/<sha256>/<path>`.

Trap: Vite 8's Rolldown wraps every bundled CJS module lazily and ignores
`build.commonjsOptions` (fixing Rollup's non-deterministic mathjs bundling in
[#383](https://github.com/ceoloide/ergogen-gui/issues/383)).

## Worktree setup

[`t3.json`](../../t3.json) defines `Dev` (`pnpm dev`) and `Setup Worktree`
(import via **Settings → Projects → Actions**). For manual `git worktree add`
checkouts, run from the worktree root (idempotent):

```sh
node scripts/ci/setup-worktree.mts
```

It links `.env` from `T3CODE_PROJECT_ROOT` (if set and missing locally), warns
if the pnpm store is on another filesystem (forces copies instead of links), and
runs `pnpm install --frozen-lockfile`. Progress markers live in gitignored
`.t3/setup-running` (PID), `.t3/setup-done`, and `.t3/setup-failed` (reason).
