# CI, releases, and repository workflows

Part of the [Development guide](../../DEVELOPMENT.md).

## CI and deployment

All workflows use read-only tokens and unpersisted checkout credentials unless
explicitly noted below; Actions are pinned by commit SHA (7-day Dependabot
cooldown). Update `tests/workflow-security.test.ts` on any workflow change
([CI background](../records/background.md#ci-and-deployment)). Build variables
come from repository variables
([README configuration](../../README.md#configuration)); the analytics tag ID is
read only from `VITE_GTAG_ID`.

| Workflow                     | Trigger & gate                                             | Jobs                                                                                                                                                                                                                                                  |
| ---------------------------- | ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ci.yaml`                    | Every PR + push to `main`; required `lint-and-test`        | `changes` (PRs only), `checks` (`pnpm check:version` + `pnpm metrics` minus `test:unit`), `unit` (2 shards), `component` (`pnpm test:browser`), `e2e-root` (2 shards, `PLAYWRIGHT_PROJECTS=root`), `e2e-extras`, `journey` (`pnpm verify analytics`). |
| `title.yaml`                 | PR open/edit/base change; required `conventional-commits`  | Validates PR title + single-commit subject ([Commit messages](#commit-messages)).                                                                                                                                                                     |
| `deploy.yaml`                | Passing `ci.yaml` on `main`, manual, `repository_dispatch` | `build` → `deploy` → `smoke` ([Releases and rollback](#releases-and-rollback)).                                                                                                                                                                       |
| `dependabot-auto-merge.yaml` | PRs to `main` (not required)                               | Enables squash auto-merge for eligible Dependabot PRs ([Dependabot updates](#dependabot-updates)).                                                                                                                                                    |
| `gallery.yaml`               | PRs (not required)                                         | [Screenshot gallery in CI](testing.md#screenshot-gallery-in-ci).                                                                                                                                                                                      |
| `preview.yaml`               | PRs (not required)                                         | Cloudflare Pages [PR preview](#pull-request-previews) + `generate` journey.                                                                                                                                                                           |
| `mutation.yaml`              | Nightly (`ENABLE_MUTATION_TESTING=true`) + manual          | [Mutation testing](testing.md#mutation-testing).                                                                                                                                                                                                      |

Key CI invariants:

- `lint-and-test` fails unless every validation job succeeded (or was
  legitimately skipped by `changes`), including on cancellation. Newer PR pushes
  cancel older runs; pushes to `main` never cancel, skip `changes`, and run
  every job on the merged commit. If `main` fails, fix or revert first.
- Every validation job runs `pnpm test:reports --job <id>` and uploads proof
  artifacts ([Pull request evidence](#pull-request-evidence)). Browser jobs
  install only the headless Chromium shell.
- **Full history trap:** every Vite/Vitest job requires `fetch-depth: 0` so
  `scripts/ci/gui-version.mts` can count commits back to the last
  `package.json` version change (fails in CI on shallow clones; warns locally).

### Skipped browser jobs

On PRs to `main`, `component`, `e2e-root`, `e2e-extras`, and `journey` skip only
when every changed path is on `skippableJobs` in `scripts/ci/contract.mts`
(`checks` and `unit` always run). Add a path only with proof no browser job
reads it.

Security boundary: the `changes` job runs the **base branch's** classifier
(never PR code) on **both** the base-tip-vs-merge-commit diff and the
merge-base-vs-PR-head diff. It fails closed (`browser=true`) whenever:

- Any path (both old and new paths on rename) is not allowlisted.
- Any file is non-regular before or after (blocks mode `120000` symlink traps
  disguised as `.md` files).
- Either diff has 0 or ≥ 300 files, no unique merge base, or malformed SHAs /
  status / modes.
- The PR targets a branch other than `main` (prevents stale checks after
  retargeting to `main`), or `changes` fails/skips.

`pnpm assess:pr` independently re-runs the classifier and rejects disallowed
skips.

### Releases and rollback

GitHub Pages serves `gh-pages` from `/ (root)`; only `deploy.yaml` commits to
`gh-pages`. A push to `main` deploys only after `ci.yaml` passes on that exact
commit and it is still `main` HEAD. Manual, `rollback_to`, and
`repository_dispatch` runs bypass the CI wait so the owner can recover when CI
is broken.

Three-job trust boundary:

1. **`build` (read-only).** Validates and builds once with
   `VITE_BUILD_ID=<commit>.<run id>.<run attempt>` (`build-id.txt` and
   `ergogen-build-id`), adds `404.html`, `.nojekyll`, and `CNAME` (on `main`
   when `CNAME_DOMAIN` is set), normalizes file mode `0644`, records the Git
   tree ID of `dist`, and uploads a 1-day artifact.
2. **`deploy` (write token; zero checkout/install/repo code).** Downloads the
   artifact by ID (digest-verified) and refuses to publish unless: triggering CI
   passed on that `main` push (if CI-triggered), files match the recorded Git
   tree ID and build ID, commit is still `main` HEAD (else exits 0 with
   "Not published"), and `gh-pages` update is a fast-forward. Commits with
   trailers `Source-Commit`, `Build-Id`, `Artifact-Id`, `Artifact-Digest`, and
   `Workflow-Run` ([Release checks](../records/background.md#release-checks)).
3. **`smoke` (read-only).** Runs `scripts/ci/smoke-site.mts` with a hard 10-min
   deadline and cache-busting query strings
   ([Pages CDN cache](../records/background.md#release-smoke-check)) against the
   base path, `new` (`404.html` SPA route), and every local asset in
   `index.html`. A smoke failure means `gh-pages` is live-broken — roll back or
   fix forward.

**Concurrency trap:** production deploys share the `pages` group without
cancelling in-progress runs, and GitHub keeps only one pending run without
ordering — a re-run or manual run can cancel a newer pending run, leaving the
site on the older build until the next push or
[fresh release](#releasing-main-again).

Inspect what is served (`gh-pages` grows monotonically; use
`git clone --single-branch` to skip it; see
[Release history size](../records/background.md#release-history-size)):

```shell
curl -fsS https://<site>/build-id.txt     # <commit>.<run id>.<run attempt>
git fetch origin gh-pages
git log --format='%H %s%n%(trailers)' origin/gh-pages
```

#### Release health

`pnpm release:health <site-or-url> [--metrics-file metrics.json]` runs the
`generate` [verify](testing.md#verification) journey against a live site
(proof in `reports/verify/generate/`), blocking all cross-origin requests and
failing if any GA/GTM hit leaks:

```shell
pnpm release:health qa
pnpm release:health production --metrics-file metrics.json
pnpm release:health https://<owner>.github.io/ergogen-gui/
```

Forks can override `qa` / `production` via `RELEASE_HEALTH_QA_URL` (default
`https://ergogen.ceoloide.com`) and `RELEASE_HEALTH_PRODUCTION_URL` (default
`https://ergogen.xyz`).

`--metrics-file` compares app exception rates across the two newest
`gui_version`s in JSON (`{ site, versions: [{ version, sessions, exceptions: [{ error_code?, kind?: 'app'|'config', message?, sessions }] }] }`;
see [Diagnostics](../diagnostics.md#analytics-parameters)): `site` must match
the checked hostname, `config` errors are ignored, and remaining rows are summed
as a share of version sessions (capped at 100%). Results: `worse` (newest >
previous), `same` (≤), or `unknown` (newest < 100 sessions, < 2 versions, or
previous has 0 sessions). Exit codes: `0` pass & not worse, `1` journey failed
or `worse`, `2` bad args/file.

#### Rolling back a release

Owner-only on `main`. Pick a `gh-pages` commit published by `deploy.yaml` (has a
`Source-Commit` trailer); if the base path changed since then, fix forward
instead:

```shell
gh workflow run deploy.yaml --ref main -f rollback_to=<gh-pages commit SHA>
gh run watch    # rollback, then smoke
```

`rollback` (write token, fixed shell commands only) verifies the commit is in
`gh-pages` history and `deploy.yaml`-published, fast-forwards a new commit with
that exact tree and trailers (`Source-Commit`, `Build-Id`, `Rollback-To`,
`Requested-By`, `Workflow-Run`), and runs `smoke`. The next passing `main` CI
run replaces the rollback.

#### Releasing main again

Rebuild and publish `main` HEAD without a new commit (confirm `ci.yaml` passed
on `main` HEAD first — manual runs do not wait for CI):

```shell
gh workflow run deploy.yaml --ref main
gh run watch    # build, deploy, then smoke
```

Re-running an earlier workflow run has two limits: GitHub allows re-runs for 30
days only, and re-running only `deploy` fails after the 1-day build artifact
expires.

### Pull request evidence

`scripts/ci/contract.mts` defines `validationJobs` (shards, required steps,
non-empty zero-failure/zero-skip JUnit reports `reports/unit.xml`,
`reports/component.xml`, `reports/browser.xml`, and Playwright project coverage)
plus the required `lint-and-test` gate.

In CI, `pnpm test:reports --job <id>` runs even after step failures (bare
`pnpm test:reports` checks all contract reports locally), writes
`reports/evidence.json` + job summary (`journey` checked by step outcome), and
uploads 7-day artifacts `validation-<PR head>-attempt-<n>-<job>[-<shard>]`.

**Always run from an up-to-date `main` checkout, never from the PR branch:**

```shell
pnpm assess:pr <number> [--json]
```

Makes read-only `gh api` calls. Exits `0` only if the PR is open against `main`,
unchanged during assessment, has a passing `ci.yaml` run for its exact head with
intact evidence, and (if `main` moved) the tested base is an ancestor of `main`
with zero overlapping changed files (otherwise update the branch). Exits `1` on
assessment failure, `2` on API/shape error. Artifacts expire after 7 days (re-run
CI to re-assess). Use `--allow-closed` only to audit merged PRs; a pass is
point-in-time only
([Pull request evidence background](../records/background.md#pull-request-evidence)).

### Branch rules

Enforced via ruleset `main: require CI` (ID 27290096), merge settings, and
read-only Actions defaults (`scripts/ci/ruleset-proposal.json`,
`scripts/ci/merge-settings-proposal.json`,
`scripts/ci/workflow-permissions-proposal.json`). No direct pushes to `main`
(including owner). Merging requires resolved conversations, passing
`conventional-commits` and `lint-and-test` checks (branch may be behind `main`),
and squash merge using `PR_TITLE`.

Critical traps:

- GitHub treats `skipped` and `neutral` as passing for required checks — verify
  with `pnpm assess:pr`.
- Ruleset checks only check names/conclusions (not script contents), so review
  workflow/script edits carefully. Does not cover `gh-pages`.
- GitHub's **Revert** button creates `Revert "<title>"` (fails
  `conventional-commits`); rename both title and commit subject.
- Owner verification: `pnpm check:settings` (must report `ENFORCED` and exit 0).
  Cutover history and apply/rollback procedures live in
  [Branch rules record](../records/branch-rules.md).

### Dependabot updates

Weekly updates with a 7-day cooldown (`.github/dependabot.yml`):

| Group                               | Updates                               | Merged by  |
| ----------------------------------- | ------------------------------------- | ---------- |
| `development`                       | Minor & patch of all dev dependencies | Auto-merge |
| `vite`, `vitest`, `eslint`, `react` | Major of that package family          | Human      |
| All other npm & Actions             | Individual PRs                        | Human      |

- **Rebase trap:** `rebase-strategy: disabled` prevents CI storms on `main`
  pushes. Comment `@dependabot rebase` when needed — **never** click **Update
  branch** (adds a non-Dependabot commit and stops Dependabot from rebasing).
- **`dependabot-auto-merge.yaml` limits:** enables squash auto-merge only for
  Dependabot-authored minor/patch dev-dep PRs in `ceoloide/ergogen-gui`. Caveats:
  `0.x` minors can break; dev deps like `vite` affect production builds;
  workflow-token merges do **not** trigger `ci.yaml` or `deploy.yaml` on `main`
  (next human merge or [fresh release](#releasing-main-again) releases it);
  `gh pr merge --disable-auto <number>` stays off only until Dependabot pushes
  again (close or leave an unresolved review thread to hold); disable workflow
  before rolling back branch rulesets.
- **One-time fork setup:** enable Dependabot version updates under **Settings >
  Advanced Security** and enable auto-merge:

```shell
gh api --method PATCH repos/ceoloide/ergogen-gui -F allow_auto_merge=true
```

### Pull request previews

`preview.yaml` deploys non-fork, non-Dependabot PRs to Cloudflare Pages project
`ergogen-gui-preview` when `CLOUDFLARE_API_TOKEN` (**Cloudflare Pages: Edit**)
and `CLOUDFLARE_ACCOUNT_ID` secrets exist (QA/prod remain on GitHub Pages):

1. **`decide` (read-only, no checkout):** checks both secrets exist without
   exposing values.
2. **`build` (read-only, no secrets):** builds PR merge commit at base `/`
   without `VITE_GTAG_ID` (fails if any tag ID leaks into output); uploads `dist`
   and `.github/preview/*`.
3. **`deploy` (`pull-requests: write`, no checkout):** validates decimal
   artifact ID, verifies `.github/preview` SHA-256 hashes, installs Wrangler via
   `npm ci --ignore-scripts`, runs `wrangler pages deploy` from a fresh empty
   directory (secrets scoped to this step only), and updates the single
   `<!-- ergogen-gui-preview -->` PR comment.
4. **`journey` (read-only, no secrets):** validates URL matches
   `https://<8 hex digits>.ergogen-gui-preview[-<suffix>].pages.dev`, waits for
   HTTP 200, runs `pnpm verify --url <address> generate`
   ([Verification](testing.md#verification), fails on any GA/GTM request), and
   uploads 7-day artifact `preview-journey-<PR head>-attempt-<n>`.

Each push gets an isolated hostname (separate storage/SW; Cloudflare retains 100
newest / 30 days). Dependabot does not update Wrangler — to update it, bump
`.github/preview/package.json`, run the commands below, and update both hashes
in `preview.yaml`'s **Install Wrangler** step (`tests/workflow-security.test.ts`
enforces them):

```shell
npm install --package-lock-only --ignore-scripts --prefix .github/preview
sha256sum .github/preview/package.json .github/preview/package-lock.json
```

## Commit messages

PR titles and commit subjects must follow
[Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/)
(`type(scope)!: description`):

- Lowercase `type`: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`,
  `build`, `ci`, `chore`, `revert`.
- Optional `scope`: `[a-zA-Z0-9._/-]+` (no spaces or empty `()`).
- Optional `!`, then a colon and a space, then a description with no trailing
  whitespace; blank line before body.

Checked by `title.yaml` (`conventional-commits`) and `.husky/commit-msg` via
`scripts/ci/check-title.mts`. Test locally:
`TITLE='fix(share): keep the config in the link' pnpm check:title`.

Traps:

- The local hook allows merge commits and `fixup!`/`squash!`/`amend!`, but CI
  rejects them on single-commit PRs.
- `git revert` and GitHub's Revert PR emit `Revert "<subject>"` (which fails)
  and `git revert` skips hooks — amend to `revert: <original subject>` and edit
  the PR title.

## Version

`scripts/ci/gui-version.mts` computes the displayed app version (`X.Y.Z`, used
in UI, share links, and analytics) as `package.json` `version` plus one patch
step per first-parent commit touching the web app (`src/` excluding
`*.test.ts(x)` and `src/setupTests.tsx`, `public/`, `index.html`) since the last
`package.json` `version` change.

- **Regular PRs** (web app, CI, tests, tooling, docs, skills): **never** change
  `package.json` `version`.
- **Release PRs** (zero web-app file changes): bump `version` one step (next
  patch, next minor `.0`, or next major `.0.0`) above the **displayed** version
  at base — never from raw `package.json` `version`, so the displayed version
  never goes backwards or repeats.

`pnpm check:version [base]` enforces this (CI runs it on PRs and `main` pushes).
It inspects commits only, not uncommitted edits:

```shell
git fetch origin
pnpm check:version
```

## Changelog

`CHANGELOG.md` holds user-facing changes, newest first. Follow the conventions
in the [changelog skill](../../.agents/skills/ergogen-gui-changelog/SKILL.md).
