---
name: verify-ergogen-gui
description: Prove in a real browser that a feature of Ergogen Web UI works. `pnpm verify <feature>` builds and serves the app, drives the journey of the feature in Chromium, and keeps screenshots, ARIA snapshots, and a JSON result in reports/verify/. `pnpm verify --gallery` also runs each journey at a phone size and shows each screenshot beside the same step at the same size from main in reports/gallery/index.html. Use in ceoloide/ergogen-gui after a change to behavior that a user sees, before you claim that the change works, and to add a journey for a feature; not for unit tests or for engine output alone.
---

# Verify Ergogen Web UI

`pnpm verify` builds and serves the production app on a free loopback port,
drives `e2e/journeys/<feature>.journey.ts` in Chromium, and writes screenshots,
ARIA snapshots, and `result.json` under `reports/verify/<feature>/`. See
[Verification in DEVELOPMENT.md](../../../DEVELOPMENT.md#verification) for
build/server lifecycle and CI details.

## Launch and doctor

```sh
pnpm verify --doctor             # checks Node, Chromium, journeys, dirty state
pnpm verify --list               # lists available features
pnpm verify generate [share...]  # ~30 s shared build, then ~10 s per journey
pnpm verify                      # runs every journey
```

Never drive a server the run did not start (such as a user's `pnpm dev`). Do
not run the same feature twice concurrently in one checkout (they share
`reports/verify/`).

## Drive

Use the `journey` fixture from `e2e/journeys/journey.ts`. Structural rules (one
top-level `test(...)`, `journey.step(...)`, no `waitForTimeout`, no
`localStorage` mutation, feature name not `phone`) are enforced by ESLint
(`ergogen/journey-rules`). Follow these non-enforceable driving rules:

- **Drive the real user path**: never call app functions or open test-only
  routes; mock only external hosts (see `e2e/utils/githubMocks.ts`).
- **Paste YAML, never type it**: Monaco auto-indents typed lines and breaks
  YAML. Use `pasteIntoEditor` from `e2e/journeys/app.ts` (works for both the
  main editor and custom-footprint editor).
- **Phone-safe navigation**: write one script for both desktop (1280 × 720) and
  phone (Pixel 10, 360 × 732). Use `startNewConfiguration`, `openOutputs`,
  `openConfigEditor`, and `showInjectionList` from `e2e/journeys/app.ts`
  instead of branching on control visibility.
- **Screenshots**: after each step, the fixture waits until no generation runs
  or is due before it takes the screenshot. A journey needs no wait of its own
  for that. It also undoes a sideways scroll of a box with `overflow: hidden`,
  which Playwright can scroll and a user cannot.
- **Timeouts and assertions**: give generation waits a 30 s timeout. Record
  proven values with `journey.observe(name, value)`. Prove outcomes (e.g.
  generated SVG size or downloaded file content), not just control visibility.
  Never weaken checks when the app lacks a state—let it fail and document why
  in the feature's `Gotchas`.
- **Second browser context**: open via `newContextPage` from
  `e2e/journeys/app.ts` and call `journey.follow(page)` before stepping on it.
- **Element handles**: select by role, accessible name, label, or text (read
  earlier `*.aria.yml` snapshots to discover labels). Elements with `aria-label`
  but no role (example cards `Load <name> example`, output downloads
  `Download <file>`, recent configs `Load <name> configuration`) require
  `getByLabel(name, { exact: true })`.

## Evidence

A valid proof is `reports/verify/<feature>/result.json` with `status: "passed"`,
the claimed commit SHA, and `dirty: false`. Read screenshots and `*.aria.yml`
for affected steps; do not commit `reports/`. For bug fixes, run before and
after the fix. Report the command run, exit status, commit SHA, and a brief
summary of what the screenshots showed in the pull request.

On failure, check `result.json` (`error`, failed step, readiness summary) and
`failed.aria.yml`. In readiness summaries, `ergogen-manual-` came from Generate
or Ctrl/Cmd+Enter, `ergogen-generate-` from auto-generate; zero requests means
the worker did not start or was not called. Inspect traces with
`pnpm exec playwright show-trace <file>`.

## Gallery

```sh
pnpm verify --gallery [feature...]
pnpm verify --gallery --base origin/main
pnpm verify --gallery --base-proof <folder>
```

Runs desktop and Pixel 10 sizes on this checkout (`reports/verify/` and
`reports/verify/phone/`) and on the base in a temporary worktree, then writes
`reports/gallery/index.html` (open directly from disk). Exits 0 if all journeys
on this checkout pass at both sizes, 1 on failure, 2 if the lockfile,
`pnpm-workspace.yaml`, or `patch/` differs from base (use
`--base-proof <folder>` outside `reports/` instead).

Step labels: **Changed** (≥1 byte diff), **Same as the base**, **Only this
checkout / the base has a picture**, **Neither side has a picture**. Two runs of
the same code draw the same pictures: the flags in `SIZES` of
`scripts/verify/proof.mts` turn off what Chromium draws differently from run to
run. So look for the cause of each mark, also of a small one. See
[Screenshot gallery in CI](../../../DEVELOPMENT.md#screenshot-gallery-in-ci)
for CI artifact downloads and `paths-ignore`.

## Cleanup

Runs stop their own servers and clean temporary build/worktree folders even on
failure or Ctrl+C. Only after `SIGKILL`, stop only the `vite preview` process
matching the `baseURL` port in `result.json`, remove only that killed run's
temp build folder (named by that process's `--outDir`, under
`ergogen-gui-verify-<random>` or `ergogen-gui-verify-builds-<random>`), find
and remove any orphaned gallery base worktree (`ergogen-gui-gallery-<random>`)
via `git worktree list`, and run `git worktree prune`. Other worktrees may have
live runs; never glob-delete temp folders or stop processes by name.

## Feature map

Read [features/README.md](features/README.md) and the specific feature file
before driving or editing a feature. Adding or changing a journey requires
matching updates to its feature file (`tests/feature-map.test.ts` enforces
1:1 pairing, routes, specs, and the four-section contract).

Universal traps:

- Google Fonts icon font is blocked by `e2e/fixtures.ts`, so screenshots render
  icon ligature names (e.g. `download`, `settings`); accessible names are
  unaffected.
- Every journey starts with empty storage, so `/` redirects to `/new`.
- Builds inject `G-TESTJOURNEY` (`Send Usage Metrics` defaults to on; requests
  are blocked unless routed).
- Auto-generate is on by default (~1 s after edits).
