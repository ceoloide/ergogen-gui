# CI, releases, and repository workflows

Part of the [Development guide](../../DEVELOPMENT.md).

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
  - `journey` runs `pnpm verify analytics` as [Verification](testing.md#verification)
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
  gallery as [Screenshot gallery in CI](testing.md#screenshot-gallery-in-ci) describes.
- `preview.yaml` runs on every pull request. Its `decide` job checks that the
  Cloudflare secrets exist, its `build` job has a read-only token and no
  secret, its `deploy` job deploys a preview, and its `journey`
  job, with a read-only token and no secret, runs a journey against the
  preview, as [Pull request previews](#pull-request-previews) describes. None
  of its jobs is a required check.
- `mutation.yaml` runs each night where the variable `ENABLE_MUTATION_TESTING`
  is `true`, and on manual dispatch, with a read-only token, as
  [Mutation testing](testing.md#mutation-testing) describes.
- `title.yaml` runs on every pull request, and again when its title, body, or
  base changes, with a read-only token and no secret. Its
  `conventional-commits` job checks the title, as
  [Commit messages](#commit-messages) describes. [Branch rules](#branch-rules)
  makes it a required check.
- Build variables come from repository variables as listed in
  [Configuration in README.md](../../README.md#configuration). `ci.yaml`,
  `deploy.yaml`, and `vite.config.mts` read the analytics tag ID only from
  `VITE_GTAG_ID`.
- Every job that runs Vite or Vitest checks out the full history with
  `fetch-depth: 0`, because `scripts/ci/gui-version.mts` counts commits for the
  app version. It fails in CI when the history does not reach the last change of
  the version. Elsewhere, it warns and uses the version of `package.json`.
- Actions are pinned by commit SHA and updated by Dependabot with a seven-day
  cooldown. Update `tests/workflow-security.test.ts` with any workflow change.
  [CI background](../records/background.md#ci-and-deployment) lists what it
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
   that commit. [Release checks](../records/background.md#release-checks)
   explains what each check prevents.

3. **Smoke (`smoke`, read-only token).** This job runs
   `scripts/ci/smoke-site.mts` against the public URL, which uses the custom
   domain from the release's `CNAME`, or `https://<owner>.github.io` below
   `PUBLIC_URL`. The script polls until `build-id.txt` names the release, then
   checks that the base path, the client route `new` through `404.html`, and
   every local file that `index.html` loads serve the bytes of the published
   commit. Each poll adds a unique query string to every request to bypass the
   [Pages CDN cache](../records/background.md#release-smoke-check).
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
[Release history size](../records/background.md#release-history-size).

#### Release health

`pnpm release:health <site-or-url>` runs the editor and generation journey of
[`pnpm verify`](testing.md#verification) against a public site, prints whether it passed,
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
  `app` or `config` (see [Diagnostics](../diagnostics.md#analytics-parameters),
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
background](../records/background.md#pull-request-evidence) lists every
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
[Title check and squash merges](../records/branch-rules.md#title-check-and-squash-merges)
on 2026-12-04 (UTC), and applied
[Merged branches](../records/branch-rules.md#merged-branches) and
[Branches behind main](../records/branch-rules.md#branches-behind-main) on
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
[Branch rules in docs/records](../records/branch-rules.md) holds their limits,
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
   Google Tag Manager (see [Verification](testing.md#verification)). It uploads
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
in the [changelog skill](../../.agents/skills/ergogen-gui-changelog/SKILL.md).
