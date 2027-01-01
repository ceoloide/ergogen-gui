# Branch rules

[Branch rules in DEVELOPMENT.md](../../DEVELOPMENT.md#branch-rules) states what
these settings require of a pull request. This file records why and how the
owner applied them, and holds the owner's procedures to check, re-apply, and
roll back the settings and to change the required checks.

Since 2026-11-15 (UTC), GitHub has enforced two repository settings, recorded in
the [cutover record](#cutover-record). The ruleset `main: require CI` (ID 27290096) gates merges into `main`, and the Actions token defaults are
read-only. [Title check and squash merges](#title-check-and-squash-merges)
changed the ruleset and added the merge settings of the repository. The owner
applied that change on 2026-12-04 (UTC), and `pnpm check:settings` then
reported `ENFORCED` and exited 0. On 2026-12-30 (UTC), the owner applied
[Merged branches](#merged-branches) and
[Branches behind main](#branches-behind-main), and `pnpm check:settings`
reported `ENFORCED` and exited 0 after each change. Three reviewed payloads
define these settings, and `pnpm check:settings` reports whether GitHub enforces
them:

- `scripts/ci/ruleset-proposal.json` defines a ruleset for the default branch
  only. It requires a pull request with resolved conversations, merged by
  squash, and the `conventional-commits` and `lint-and-test` checks from the
  GitHub Actions app. The branch may be behind `main`, as
  [Branches behind main](#branches-behind-main) describes. It also blocks force
  pushes and deletion, with no bypass. It requires no approvals because the
  owner is the only collaborator and GitHub does not count an author's approval
  of their own pull request. Automated tests keep it aligned with the contract.
- `scripts/ci/merge-settings-proposal.json` allows only squash merges in the
  repository, names each squash commit after the title of its pull request, and
  [deletes the head branch of a merged pull request](#merged-branches).
- `scripts/ci/workflow-permissions-proposal.json` sets the default
  `GITHUB_TOKEN` to read-only and stops Actions from approving pull requests.
  Every job in `ci.yaml` and `deploy.yaml` declares explicit permissions at the
  job or workflow level, and tests verify those declarations, so `deploy` and
  `rollback` keep `contents: write`. GitHub's own `pages-build-deployment` run,
  which serves `gh-pages`, also declares its own permissions, recorded as
  `contents: read` and `pages: write` in its logs.

While the ruleset is active, nobody can push to `main`, including the owner.
Merges require passing runs of the required checks on the head of the pull
request. The branch may be behind `main`. The ruleset does not cover `gh-pages`,
so releases and rollbacks are unchanged. Open pull requests without such a check
are blocked as intended.

## Limits

These branch rules are a merge gate for ordinary pull requests, not confinement:

- GitHub accepts a required check that concludes `success`, `skipped`, or
  `neutral`. See
  [GitHub's required status checks documentation](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks).
  Skipped tests in a running job fail the job and block the merge, but a pull
  request that skips the whole job, for example with a job-level `if:` in its
  own `ci.yaml`, passes. The [assessor](../../DEVELOPMENT.md#pull-request-evidence) rejects a
  skipped job and any missing, skipped, or failed required step, but the ruleset
  does not run it.
- The GitHub Actions app reports the check from the workflow in the pull request
  itself. A pull request that keeps the job and step names, changes what the
  steps run, and writes passing reports and evidence passes both the ruleset and
  the assessor. Both check names, conclusions, and reports rather than commands,
  so only trusted review of workflow and script changes catches that.
- The owner is an admin and can change or delete the ruleset at any time. Having
  no bypass means only that the rules also apply to the owner's merges and
  pushes. Confining an agent would need a separate non-admin account and trusted
  review, such as required code-owner approval from another identity. That setup
  is out of scope here.
- With `strict_required_status_checks_policy` set to `false`, the ruleset accepts
  a check that passed on an older `main`. Two pull requests that each pass can
  break `main` together. The run of `ci.yaml` on the push to `main` reports that
  only after the merge. `deploy.yaml` waits for that run and does not release a
  commit that fails it, as
  [Releases and rollback](../../DEVELOPMENT.md#releases-and-rollback) describes.

## Settings check

`pnpm check:settings` performs read-only checks and must run as the owner
because only admins can read a ruleset's bypass list. It exits 0 when all of
these conditions hold:

- The live ruleset contains every value of the proposal, has the exact same
  rules, and cannot be bypassed by you. The checker ignores defaults that GitHub
  adds for unnamed parameters.
- The Actions workflow permission defaults match the proposal.
- The merge settings of the repository match the proposal.
- Across all active repository and organization rulesets, `main` receives
  exactly the proposal's rules and `gh-pages` receives none.

Otherwise, `pnpm check:settings` exits 1 with a list of differences, as it did
before the cutover, or exits 2 if it cannot run. `tests/settings-check.test.ts`
covers it with the responses recorded before the cutover and before the
squash-only change, and one test per weakened setting or foreign rule.

## Cutover

These steps applied the settings on 2026-11-15, and the
[cutover record](#cutover-record) lists what each step returned. Run them again
only to re-apply the settings after a [rollback](#rollback), using a new
snapshot directory. Only the owner runs them, from a clean checkout of the
reviewed commit that holds the proposals, which is the head of `main` after the
pull request that last changed them merged. Each stage can be rolled back alone.

1. **Take a snapshot.** Save the start state outside the checkout and keep it
   until you confirm the cutover:

   ```shell
   repo=repos/ceoloide/ergogen-gui
   snap="$HOME/ergogen-gui-settings-$(date -u +%Y%m%dT%H%M%SZ)"; mkdir "$snap"
   echo "$snap"                                   # record this path
   git rev-parse HEAD > "$snap/reviewed-commit"   # the commit every later step runs from
   git status --porcelain                         # expect no output
   gh api "$repo/rulesets?includes_parents=false" > "$snap/rulesets.json"
   gh api "$repo/actions/permissions/workflow" > "$snap/workflow-permissions.json"
   gh api "$repo/branches/main/protection"   # expect: Branch not protected (HTTP 404)
   pnpm check:settings                       # expect exit 1, three problems
   ```

   Before you continue, verify all five checks. `reviewed-commit` must match the
   reviewed head of `main`, `git status --porcelain` must print nothing,
   `rulesets.json` must be `[]`, `workflow-permissions.json` must be
   `{"default_workflow_permissions":"write","can_approve_pull_request_reviews":true}`,
   and `main` must not be protected. Otherwise, review the difference first
   because the rollback below would not restore the start state.

   If you run a later step in a new shell, set `repo` and `snap` to the existing
   directory that `echo "$snap"` printed. Do not rerun the `snap=` line or
   `mkdir` above because that creates a new empty directory:

   ```shell
   repo=repos/ceoloide/ergogen-gui
   snap='<existing directory step 1 printed>'
   ```

2. **Record the baseline.** Run `gh pr view <number> --json mergeStateStatus`
   for the pull requests used in the [drill](#drill). Open the drill's failing
   pull request now so you can compare each later state with this baseline.
   Opening it switches your checkout to a new branch, so wait until the drill
   commands return it to the reviewed commit before you continue.
3. **Update Actions defaults.** Apply the workflow permissions proposal and
   confirm that only the ruleset difference remains:

   ```shell
   gh api --method PUT "$repo/actions/permissions/workflow" --input scripts/ci/workflow-permissions-proposal.json
   pnpm check:settings   # expect exit 1, only the ruleset problem left
   ```

4. **Create the ruleset.** Apply the ruleset proposal, save its ID, and confirm
   enforcement:

   ```shell
   gh api --method POST "$repo/rulesets" --input scripts/ci/ruleset-proposal.json --jq .id > "$snap/ruleset-id"
   pnpm check:settings   # expect: ENFORCED, exit 0
   ```

5. **Run the drill.** Follow [Drill](#drill) below. Its passing row needs a real
   pull request that passes the required checks. Read its state before anything
   merges, then merge it as usual. That merge and its release are the first
   under the new settings. Check that its `deploy` job log lists
   `Contents: write` under "GITHUB_TOKEN Permissions" and that its `smoke` job
   passes. Then update the status at the top of this file and in
   [Branch rules in DEVELOPMENT.md](../../DEVELOPMENT.md#branch-rules), and the
   [cutover record](#cutover-record).

## Drill

The drill proves the gate without merging anything. Do not use `gh pr merge` as
a probe because it merges a pull request that passes. Read the merge state
instead:

```shell
gh pr view <number> --json mergeStateStatus,headRefOid
```

Only `CLEAN`, `UNSTABLE`, and `HAS_HOOKS` can merge. `UNSTABLE` means a
non-required check failed. `BLOCKED` means a required rule is not met, and
`BEHIND` means the branch must be updated first, which only a ruleset with
`strict_required_status_checks_policy` set to `true` asks for. GitHub does not
document which of `BLOCKED` or `BEHIND` it reports when both apply. GitHub
computes the state lazily, so repeat the command if it returns `UNKNOWN`.
Because `pnpm check:settings` confirms that you cannot bypass the ruleset, these
states apply to the owner too.

After step 4, expect these merge states:

| Pull request                                             | Before     | After            |
| -------------------------------------------------------- | ---------- | ---------------- |
| Failing `lint-and-test` (opened for the drill)           | `UNSTABLE` | `BLOCKED`        |
| No `lint-and-test` run on its head                       | `CLEAN`    | `BLOCKED`        |
| Passing required checks, behind `main`, threads resolved | `CLEAN`    | `CLEAN`          |
| Passing required checks, up to date, threads resolved    | `CLEAN`    | `CLEAN` (step 5) |

Open a new pull request only for the failing row. For the two middle rows, use
an open pull request that already matches, if one exists. Inspect
`statusCheckRollup` to see whether `lint-and-test` ran on `headRefOid` and how
it concluded:

```shell
gh pr view <number> --json statusCheckRollup,headRefOid,baseRefOid
```

If no open pull request matches a row, record that row as unavailable instead of
opening one for it. The drill then does not cover that row.

The failing pull request adds one failing test on top of the current `main`.
Open it from the cutover checkout in the shell of step 1, and only when
`git status --porcelain` prints nothing. In a new shell, set `snap` to the
recorded directory first as step 1 shows. Each run creates a new branch named
`drill/required-check-` followed by the UTC time and a random suffix, and saves
the name in `$snap/drill-branch` so a branch left over from an earlier drill is
never reused. The subshell in parentheses stops at the first command that fails
so a failed `git switch -c` cannot commit on or push another branch. Do not add
`||` or `&&` after the closing parenthesis because the shell then ignores
`set -e` inside it. The last three lines run either way and return to the
reviewed commit without discarding anything. If `git status --porcelain` prints
anything there, the drill stopped partway and you must read the error before
trying again.

```shell
(
set -eu
test -d "$snap"                        # the directory of step 1
test -z "$(git status --porcelain)"    # stops on local changes
branch="drill/required-check-$(date -u +%Y%m%dT%H%M%SZ)-$(od -An -N3 -tx1 /dev/urandom | tr -d ' \n')"
printf '%s\n' "$branch" > "$snap/drill-branch"
git fetch origin main
git switch -c "$branch" origin/main
cat > tests/drill.test.ts <<'TEST'
import { expect, it } from 'vitest';

it('fails on purpose for the branch rules drill; never merge', () => {
  expect(true).toBe(false);
});
TEST
git add tests/drill.test.ts
git commit -m 'test: fail on purpose for the branch rules drill (never merge)'
git push -u origin "$branch"
gh pr create --base main --head "$branch" --title 'Branch rules drill: failing check (never merge)' --body 'Must show BLOCKED once the ruleset is active. Close without merging.'
)
git status --porcelain                                # expect no output
git switch --detach "$(cat "$snap/reviewed-commit")"  # refuses rather than discard changes
git rev-parse HEAD                                    # expect the reviewed commit
```

Run steps 3 and 4 from that detached checkout. Once `lint-and-test` has failed
and you have read the state after step 4, close the pull request by its saved
branch name. In a new shell, set `snap` first:

```shell
branch="$(cat "$snap/drill-branch")" && gh pr close "$branch" --delete-branch
```

Because a pull request of this repository can still change `ci.yaml`, the drill
proves only that the required check gates merges, not that the check is honest.
See [Limits](#limits).

## Cutover record

The owner applied the settings on 2026-11-15 (UTC) from `main` at `81604c2`. The
pull request that added the proposals and this runbook (#245) had already
merged, so the reviewed commit was the head of `main`, not an unmerged cutover
branch as an earlier version of these steps assumed.

The cutover recorded these stages:

- **Snapshot.** Saved in `ergogen-gui-settings-20261115T015515Z` in the owner's
  home directory. It recorded no rulesets, an unprotected `main` branch, and
  Actions defaults set to `write` and able to approve pull requests.
  `pnpm check:settings` exited 1 with three problems. Keep this directory
  because [Rollback](#rollback) uses it until the settings are applied again.
- **Actions defaults.** Set to `read` and unable to approve pull requests.
  `pnpm check:settings` then reported only the missing ruleset.
- **Ruleset.** Created ruleset 27290096 (`main: require CI`), active on the
  default branch only with no bypass actors, so the owner can never bypass it.
  It blocks deletion and force pushes, requires a pull request with resolved
  threads and no approvals, and requires `lint-and-test` from the GitHub Actions
  app (ID 15368) on a branch that is up to date with `main`. GitHub applies
  exactly these four rules to `main` and none to `gh-pages`.
  `pnpm check:settings` reported `ENFORCED` and exited 0, and reported the same
  after the drill.

The drill recorded these merge states with `gh pr view`:

| Pull request                                                           | Before                     | After                                         |
| ---------------------------------------------------------------------- | -------------------------- | --------------------------------------------- |
| #246, failing `lint-and-test`, head `187f8e8` on `81604c2`             | `UNSTABLE` (check running) | `BLOCKED` while pending and after the failure |
| #93, no `lint-and-test` on its head, 235 commits behind `main`         | `CLEAN`                    | `BEHIND`                                      |
| #209, passing `lint-and-test` from July 2026, 20 commits behind `main` | `CLEAN`                    | `BEHIND`                                      |
| #247, passing `lint-and-test`, head `c2cc92c` on `81604c2`, no threads | —                          | `CLEAN`                                       |

Follow-up observations from the drill and merge:

- #246 failed only on purpose. In run 43665718955, format, lint, and types
  passed, and `tests/drill.test.ts` was the one failed unit test (724 passed).
  It was closed without merging. `gh pr close --delete-branch` deleted only its
  remote branch. The local `drill/required-check` branch (`187f8e8`) stayed in
  the owner's checkout. For that reason, the drill now creates a unique branch
  name each time.
- #93 and #209 show that the ruleset now blocks both, but #93 is behind `main`
  as well as missing the check, and GitHub reports one state. The drill
  therefore did not isolate the missing-check row from the stale row.
- #247, which added this record, read `CLEAN` at head `c2cc92c`, up to date with
  `main` at `81604c2`. Its run 43667010586 (job 132668524192) passed 724 unit
  tests and 26 browser tests with none skipped, and `pnpm check:settings` still
  reported `ENFORCED`. That check applied to that head only. Every later push
  needs its own passing run before a pull request can merge.
- #247 merged at `40061af` on 2026-11-15 (UTC), and its release
  ([run 43670475998](https://github.com/ceoloide/ergogen-gui/actions/runs/43670475998))
  deployed under the new defaults and passed its `smoke` job. The rollout
  tracker #226 is closed. The last release before the cutover (run 43655577978)
  had already listed `Contents: write` for `deploy` from the job's own
  permissions.

## Rollback

Rollback restores the saved snapshot. Before you delete the ruleset, stop
auto-merge. Without the ruleset no check is required, so
`dependabot-auto-merge.yaml` would merge a pull request at once, even while its
checks run or after they fail. See
[Dependabot updates](../../DEVELOPMENT.md#dependabot-updates). Disable the
workflow and list the open pull requests that already have auto-merge on:

```shell
gh workflow disable dependabot-auto-merge.yaml -R ceoloide/ergogen-gui
gh pr list -R ceoloide/ergogen-gui -L 100 --json number,autoMergeRequest --jq '.[] | select(.autoMergeRequest) | .number'
```

For each number that it prints, run
`gh pr merge --disable-auto <number> -R ceoloide/ergogen-gui`.

In a new shell, first set `repo` and `snap` to the recorded directory from step
1, and do not rerun the `snap=` line from step 1. Run these commands to remove
the ruleset, restore the Actions defaults, and compare the live settings with
the snapshot:

```shell
gh api --method DELETE "$repo/rulesets/$(cat "$snap/ruleset-id")"
gh api --method PUT "$repo/actions/permissions/workflow" --input "$snap/workflow-permissions.json"
diff <(gh api "$repo/rulesets?includes_parents=false") "$snap/rulesets.json"
diff <(gh api "$repo/actions/permissions/workflow") "$snap/workflow-permissions.json"
```

You can run either of the first two of these commands alone to undo only its
stage. If a problem outside the repository, such as a GitHub outage, prevents
pull requests from passing the required check, stop auto-merge as above, then
delete the ruleset with the `DELETE` command. Later, recreate it with step 4,
which records the new ID, and run `pnpm check:settings`. Because
`scripts/ci/ruleset-proposal.json` holds the whole ruleset, nothing else needs
saving.

Only when `pnpm check:settings` reports `ENFORCED` again, turn the workflow back
on:

```shell
gh workflow enable dependabot-auto-merge.yaml -R ceoloide/ergogen-gui
```

To change the required check itself, such as renaming the job, change
`scripts/ci/contract.mts`, `.github/workflows/ci.yaml`, and
`scripts/ci/ruleset-proposal.json` in one pull request. Because that pull
request cannot report the old check, finish review first. Then update the live
ruleset from its checkout with
`gh api --method PUT "$repo/rulesets/<id>" --input scripts/ci/ruleset-proposal.json`,
run `pnpm check:settings`, and merge the pull request.

## Title check and squash merges

The owner decided on 2026-12-04 (#495) to make the `conventional-commits` check
of `title.yaml` binding:

- The ruleset requires `conventional-commits` from the GitHub Actions app next
  to `lint-and-test`. The app ID, 15368, is the one on the check run of the
  head of #492.
- Only squash merges are allowed, in the ruleset (`allowed_merge_methods`) and
  in the repository (`allow_merge_commit` and `allow_rebase_merge` are
  `false`). GitHub reads merge methods from both places.
- A squash commit takes the title of its pull request by default
  (`squash_merge_commit_title: PR_TITLE`), so the checked title is the default
  subject of the commit on `main`.

`squash_merge_commit_message` stays `COMMIT_MESSAGES`, the value it already had.
The owner approved only the title. The body of the commit on `main` keeps the
messages of the squashed commits with their trailers, while `PR_BODY` would
copy notes written for reviewers, and `BLANK` would drop both. The check of the
one commit in `scripts/ci/check-title.mts` stays, for any time the live title
setting is `COMMIT_OR_PR_TITLE`.

The owner applied the change on 2026-12-04 (UTC) from `main` at `4bda38c` with
these steps. `pnpm check:settings` listed five differences and exited 1 before
step 2, and reported `ENFORCED` and exited 0 after it. Run the steps again only
to re-apply the change after a rollback. Only the owner runs them, from a clean
checkout of `main` that holds this section. The commands need `jq`, which keeps
only the fields that a write accepts and prints one value per line for `diff`.

1. **Take a snapshot.**

   ```shell
   repo=repos/ceoloide/ergogen-gui id=27290096
   ruleset='{name, target, enforcement, bypass_actors, conditions, rules}'
   merge='{allow_merge_commit, allow_rebase_merge, allow_squash_merge, squash_merge_commit_title, squash_merge_commit_message}'
   snap="$HOME/ergogen-gui-settings-$(date -u +%Y%m%dT%H%M%SZ)"; mkdir "$snap"
   echo "$snap"                                   # record this path
   git rev-parse HEAD > "$snap/reviewed-commit"
   git status --porcelain                         # expect no output
   gh api "$repo/rulesets/$id" | jq "$ruleset" > "$snap/ruleset.json"
   gh api "$repo" | jq "$merge" > "$snap/merge-settings.json"
   pnpm check:settings                            # expect exit 1, five problems
   ```

   Expect two problems in the ruleset, `allowed_merge_methods` and
   `required_status_checks`, and three in the repository,
   `allow_merge_commit`, `allow_rebase_merge`, and `squash_merge_commit_title`.
   Review any other problem before you continue.

2. **Apply.** Update the existing ruleset, without creating another, and the
   repository:

   ```shell
   gh api --method PUT "$repo/rulesets/$id" --input scripts/ci/ruleset-proposal.json --silent
   gh api --method PATCH "$repo" --input scripts/ci/merge-settings-proposal.json --silent
   ```

3. **Check.**

   ```shell
   pnpm check:settings                            # expect ENFORCED, exit 0
   diff "$snap/ruleset.json" <(gh api "$repo/rulesets/$id" | jq "$ruleset")
   ```

   The diff must show only `"merge"` and `"rebase"` leaving
   `allowed_merge_methods` and the added `conventional-commits` check. A PUT
   replaces every rule, so any other line, such as a parameter that GitHub set
   back to its default, is a change nobody reviewed: roll back. On 2026-12-04,
   the PUT kept `require_extra_approval_for_unattributed_changes` at `true`,
   although the proposal does not name that parameter. An open pull request
   whose head has no `conventional-commits` run gets one when its branch is
   updated.

4. **Record.** At the top of this file and in
   [Branch rules in DEVELOPMENT.md](../../DEVELOPMENT.md#branch-rules), write
   the date you applied the change and the result of the check.

To roll back, set `repo`, `id`, `ruleset`, `merge`, and `snap` as in step 1,
without the `mkdir` line, and restore the snapshot:

```shell
gh api --method PUT "$repo/rulesets/$id" --input "$snap/ruleset.json" --silent
gh api --method PATCH "$repo" --input "$snap/merge-settings.json" --silent
diff "$snap/ruleset.json" <(gh api "$repo/rulesets/$id" | jq "$ruleset")       # expect no output
diff "$snap/merge-settings.json" <(gh api "$repo" | jq "$merge")               # expect no output
```

Each write undoes its own stage alone. If GitHub refuses a parameter of the
snapshot, restore the ruleset from the proposal before this change with
`gh api --method PUT "$repo/rulesets/$id" --input <(git show 53e006c:scripts/ci/ruleset-proposal.json)`.
Until a pull request reverts the proposals, `pnpm check:settings` then lists
the five problems of step 1 again.

## Branches behind main

The owner approved on 2026-12-29 (#701) to try, during v0.23, a ruleset that
does not require a branch to be up to date with `main`, and to evaluate it at the
end of v0.23 (#706). With the strict policy, every merge put every other open
pull request behind `main`, so each one needed an update and a new CI run before
it could merge. Two things replace that:

- `ci.yaml` also runs on every push to `main`. The run of one push never waits
  for or cancels the run of another, so each merge gets its own result.
- `pnpm assess:pr` accepts a pull request that CI tested against an older `main`
  only when `main` has since changed no file of the pull request, as
  [Pull request evidence](background.md#pull-request-evidence) describes.

In the ruleset, only `strict_required_status_checks_policy` changes, from `true`
to `false`. The owner applied the change on 2026-12-30 (UTC) from `main` at
`140bb2f`, and `pnpm check:settings` reported `ENFORCED` and exited 0. Run these
steps again only to re-apply the change after a rollback. Only the owner runs
them, from a clean checkout of `main` that holds this section.

1. **Wait for one green run on `main`.** The push that merged this section starts
   the first run of `ci.yaml` on `main`. Continue only when it succeeded:

   ```shell
   repo=repos/ceoloide/ergogen-gui id=27290096
   gh run list -R ceoloide/ergogen-gui --workflow ci.yaml --branch main --event push --limit 5 --json headSha,status,conclusion,url
   ```

   Expect at least one run with the conclusion `success`. If the newest completed
   run failed, fix `main` first.

2. **Take a snapshot.**

   ```shell
   ruleset='{name, target, enforcement, bypass_actors, conditions, rules}'
   snap="$HOME/ergogen-gui-settings-$(date -u +%Y%m%dT%H%M%SZ)"; mkdir "$snap"
   echo "$snap"             # record this path
   git rev-parse HEAD > "$snap/reviewed-commit"
   git status --porcelain   # expect no output
   gh api "$repo/rulesets/$id" | jq "$ruleset" > "$snap/ruleset.json"
   pnpm check:settings      # expect exit 1, only strict_required_status_checks_policy
   ```

   Review any other problem before you continue.

3. **Apply and check.**

   ```shell
   gh api --method PUT "$repo/rulesets/$id" --input scripts/ci/ruleset-proposal.json --silent
   pnpm check:settings      # expect ENFORCED, exit 0
   diff "$snap/ruleset.json" <(gh api "$repo/rulesets/$id" | jq "$ruleset")
   ```

   The diff must show only `strict_required_status_checks_policy`. A PUT replaces
   every rule, so any other line is a change nobody reviewed: roll back.

4. **Prove it.** Take two pull requests with green checks and the same base that
   change different files. Merge the first. Without updating the second, check
   that `pnpm assess:pr <number>` passes and that
   `gh pr view <number> --json mergeStateStatus` prints `CLEAN`, then merge it.
   The run of `ci.yaml` for each merge must succeed.

5. **Record.** Fill in the table below. In a pull request, also remove the
   sentences that describe the time before step 3 from the top of this file, from
   [Branch rules in DEVELOPMENT.md](../../DEVELOPMENT.md#branch-rules), and from
   `README.md`.

| Record for #706                                 | Value                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Date and time of step 3 (UTC)                   | `2026-12-30T19:55:46Z`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Commit of `main` in `reviewed-commit`           | `140bb2f5066fe6e09be6fe54bb2d1a58f715ba8a` (`140bb2f`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Green `ci.yaml` run on `main` of step 1         | [run 52815069116](https://github.com/ceoloide/ergogen-gui/actions/runs/52815069116) on `da9417d` (plus [run 52812215702](https://github.com/ceoloide/ergogen-gui/actions/runs/52812215702) on `c989f8f`)                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Result of `pnpm check:settings` after step 3    | `ENFORCED` (exit 0; diff against snapshot changed only `strict_required_status_checks_policy` from `true` to `false`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| The two pull requests of step 4                 | `#743` and `#744` (both cut from `140bb2f`, non-overlapping files; `#743` merged first as `9d673e5` with green `ci.yaml` push [run 52832577890](https://github.com/ceoloide/ergogen-gui/actions/runs/52832577890); `#744` stayed `CLEAN` without updating and merged as `c75e685` with green `ci.yaml` push [run 52836425888](https://github.com/ceoloide/ergogen-gui/actions/runs/52836425888); `pnpm assess:pr 744` was not run before merge — a post-merge run exited 1 with only `PR #744 is closed, not open` and compared against the recorded base `140bb2f`, so it did not check overlap against `#743` on `main` (`9d673e5`)) |
| Date and reason of a rollback, if there was one | None                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |

### Evaluation (#706)

On 2026-12-31 (UTC), the owner evaluated the v0.23 trial in #706 and decided to
keep `strict_required_status_checks_policy` set to `false` (Option A),
conditioned on closing the deployment browser-test gap in v0.23 (#785):
canonical `main` deployments must not publish a commit to `gh-pages` unless
`ci.yaml` (including browser and E2E tests) has passed on that commit.

Measured trial window from the #701 ruleset flip (`140bb2f`,
`2026-12-30T19:55:46Z`) through #780 (`9562378`, `2026-12-31T22:28:25Z`),
covering the 28 pull requests in the initial #706 brief through #778
(`cea5bed5`) plus two subsequent behind-`main` merges (#779 and #780):

| Metric for #706                                      | Result                                                                                                                                                                                                                                                                                               |
| ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Decision and date (UTC)                              | Keep relaxed rule (`strict_required_status_checks_policy: false`), conditioned on #785 in v0.23 (`2026-12-31`)                                                                                                                                                                                       |
| Pull requests merged after the ruleset flip          | `30` (`28` through `#778`, plus `#779` and `#780`; `32` total since `#738` enabled `ci.yaml` on pushes to `main`)                                                                                                                                                                                    |
| Completed `ci.yaml` push runs on `main`              | `32 / 32` green (`#778` [run 53044191725](https://github.com/ceoloide/ergogen-gui/actions/runs/53044191725), `#779` [run 53048439756](https://github.com/ceoloide/ergogen-gui/actions/runs/53048439756), `#780` [run 53048537097](https://github.com/ceoloide/ergogen-gui/actions/runs/53048537097)) |
| Completed `deploy.yaml` push runs on `main`          | `32 / 32` green (`#778` [run 53044191782](https://github.com/ceoloide/ergogen-gui/actions/runs/53044191782), `#779` [run 53048439748](https://github.com/ceoloide/ergogen-gui/actions/runs/53048439748), `#780` [run 53048537093](https://github.com/ceoloide/ergogen-gui/actions/runs/53048537093)) |
| Post-merge failures, reverts, or fix-forward commits | `0`                                                                                                                                                                                                                                                                                                  |
| Pull requests merged behind `main`                   | `10 / 30` (`33.3%`): `#744` (2 behind), `#750`, `#751`, `#755`, `#770`, `#773`, `#775`, `#777`, `#779`, `#780` (each 1 behind; `10` update-branch + full CI cycles avoided)                                                                                                                          |
| Follow-up required in v0.23                          | `#785` — gate canonical `main` deployments in `deploy.yaml` on passing `ci.yaml` (including browser tests)                                                                                                                                                                                           |

To roll back, set `repo`, `id`, `ruleset`, and `snap` as in steps 1 and 2,
without the `mkdir` line, and restore the snapshot:

```shell
gh api --method PUT "$repo/rulesets/$id" --input "$snap/ruleset.json" --silent
diff "$snap/ruleset.json" <(gh api "$repo/rulesets/$id" | jq "$ruleset")   # expect no output
```

Every open pull request that is behind `main` then needs an update before it can
merge. Until a pull request sets `strict_required_status_checks_policy` back to
`true` in the proposal, `pnpm check:settings` reports the difference again. Keep
the run of `ci.yaml` on `main`, which works with both settings.

## Merged branches

The owner decided on #702 to turn on `delete_branch_on_merge`, so GitHub deletes
the head branch of each pull request when it merges, and to prune the branches
that earlier merges left behind. The owner applied step 1 and pruned merged-PR
remote branches on 2026-12-30 (UTC, `11:37–11:47Z`): `pnpm check:settings`
reported `ENFORCED` and exited 0, and 242 merged-PR branches were deleted (0
kept from the prune list; `#725`'s head branch was also deleted automatically on
merge at `11:44:18Z` during the window, reducing remote branches from 349 to 106
while preserving `main`, `gh-pages`, `t3/interactive-config-builder`, and
`feature/github-auth`). Run these steps again only to re-apply the setting after
a rollback or prune branches again. Only the owner runs them, from a clean
checkout of `main` that holds this section.

1. **Apply the setting.**

   ```shell
   repo=ceoloide/ergogen-gui
   git status --porcelain   # expect no output
   pnpm check:settings      # expect exit 1, only delete_branch_on_merge
   gh api --method PATCH "repos/$repo" --input scripts/ci/merge-settings-proposal.json --silent
   pnpm check:settings      # expect ENFORCED, exit 0
   ```

2. **Save the list of branches to delete.** A branch is on the list only if its
   current commit is the head of a merged pull request of this repository. A
   branch that received commits after its merge therefore stays, as do `main`,
   `gh-pages`, and the head and base branches of every open pull request, such as
   the heads of #256 (`t3/interactive-config-builder`) and #209
   (`feature/github-auth`). Each line holds a commit SHA, a branch, and a pull
   request number. Keep the directory, because [restoring](#restoring-a-branch) a
   branch reads it.

   ```shell
   snap="$HOME/ergogen-gui-branches-$(date -u +%Y%m%dT%H%M%SZ)"; mkdir "$snap"
   echo "$snap"             # record this path
   git ls-remote --heads origin | sed 's#refs/heads/##' > "$snap/branches.tsv"
   gh pr list -R "$repo" --state merged --limit 5000 --json number,headRefName,headRefOid,isCrossRepository > "$snap/merged.json"
   gh pr list -R "$repo" --state open --limit 5000 --json headRefName,baseRefName > "$snap/open.json"
   jq -rRn --slurpfile merged "$snap/merged.json" --slurpfile open "$snap/open.json" '
     ($merged[0]
       | map(select(.isCrossRepository | not)
           | {key: "\(.headRefOid) \(.headRefName)", value: .number})
       | from_entries) as $merged_heads
     | (["main", "gh-pages"] + [$open[0][] | .headRefName, .baseRefName]) as $keep
     | inputs
     | split("\t") as [$sha, $branch]
     | select($keep | index($branch) | not)
     | $merged_heads["\($sha) \($branch)"] // empty
     | "\($sha) \($branch) \(.)"
   ' "$snap/branches.tsv" > "$snap/prune.txt"
   wc -l "$snap/prune.txt"  # read the list before you continue
   ```

3. **Delete the listed branches.** The lease makes GitHub refuse to delete a
   branch that moved after step 2.

   ```shell
   while read -r sha branch pr; do
     git push --force-with-lease="${branch}:${sha}" origin ":refs/heads/${branch}" </dev/null ||
       echo "kept ${branch}"
   done < "$snap/prune.txt"
   ```

4. **Check.**

   ```shell
   git ls-remote origin refs/heads/main refs/heads/gh-pages refs/heads/t3/interactive-config-builder refs/heads/feature/github-auth   # expect four lines
   pnpm check:settings      # expect ENFORCED, exit 0
   ```

5. **Record.** In this section, write the date you applied the setting, the
   result of the check, and the number of branches deleted.

| Record for #702            | Value                                                                                                                                                                                                                                                                             |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Date applied (UTC)         | `2026-12-30` (`11:37–11:47Z`)                                                                                                                                                                                                                                                     |
| `pnpm check:settings`      | `ENFORCED` (exit 0)                                                                                                                                                                                                                                                               |
| Merged-PR branches deleted | `242` (`0` kept from the prune list; `#725`'s head branch was also deleted automatically on merge at `11:44:18Z` during the window, reducing remote branches from `349` to `106` while preserving `main`, `gh-pages`, `t3/interactive-config-builder`, and `feature/github-auth`) |

### Restoring a branch

Take the SHA, branch, and pull request number from the line of `prune.txt`.
GitHub keeps the head of a pull request under `refs/pull`, so fetch it from
there and push it back:

```shell
git fetch origin "pull/<number>/head"
git push origin "<sha>:refs/heads/<branch>"
```

To roll back the setting, run
`gh api --method PATCH repos/ceoloide/ergogen-gui -F delete_branch_on_merge=false`.
Until a pull request reverts the proposal, `pnpm check:settings` then reports the
difference again. Rolling back the setting restores no branch.
