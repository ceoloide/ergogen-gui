# Engine and footprints

Part of the [Development guide](../../DEVELOPMENT.md).

The installed `ergogen` package is read-only. `pnpm build-ergogen` runs
`patch/patch_ergogen.sh` (invoked by `postinstall`, `predev`, `prestart`,
`prebuild`, and `pretest:*`): it copies `ergogen` to
`node_modules/.ergogen-engine` (aliased by Vite and Vitest), links dependencies,
fetches both footprint libraries at pinned 40-char SHAs, and verifies loading.
It never runs a nested install or modifies Git config; an input stamp skips
unchanged runs and clears the Vite cache when inputs change.

`src/features/generation/communityFootprints.ts` (loaded in Node via
`scripts/community-footprints.js`) is the registry of bundled community
footprints. The worker injects them once before user footprints so user
footprints override community ones with the same name.

Default footprint pins and URLs live in `patch/patch_ergogen.sh`. Override for a
single run with `CEOLOIDE_FOOTPRINTS_COMMIT`, `INFUSED_KIM_FOOTPRINTS_COMMIT`
(full 40-char SHAs), `CEOLOIDE_FOOTPRINTS_URL`, or `INFUSED_KIM_FOOTPRINTS_URL`.
Change defaults only in a reviewed PR with full validation (including browser
tests).

## Engine experiments

Canonical installs, PR CI, and default deployments use the `package.json`
specifier and frozen `pnpm-lock.yaml`. Test another engine in a separate
checkout only, and never commit experiment changes to `package.json`,
`pnpm-lock.yaml`, or preview SVGs:

```shell
export ERGOGEN_VERSION=github:ceoloide/ergogen#develop   # or ergogen@<version>
export pnpm_config_verify_deps_before_run=false
node scripts/preinstall.js
pnpm install --no-frozen-lockfile
pnpm dev
```

`scripts/preinstall.js` backs up `package.json` and `postinstall` restores it,
leaving `package.json` canonical while `pnpm-lock.yaml` holds the experiment.
`pnpm_config_verify_deps_before_run=false` stops pnpm 11 from reinstalling the
canonical engine on every script run when the two differ. Keep both variables
exported while experimenting, and unset both (then `pnpm install --frozen-lockfile`)
before reporting canonical results.

Engine preparation fails if `ERGOGEN_VERSION` differs from the installed
specifier. While `ERGOGEN_VERSION` is set, Vitest excludes
[engine contract tests](testing.md#engine-contract-tests) — run them explicitly
when needed.

## Deployment engine

The repository variable `ERGOGEN_VERSION` (**Settings > Secrets and variables >
Actions > Variables**) selects the engine built by `deploy.yaml` only; PR CI
always ignores it and tests the canonical engine. Accepted values (public GitHub
repos only):

- Unset/empty: canonical `package.json` specifier and frozen lockfile.
- `github:<owner>/<repo>#<branch>`, `#<tag>` (annotated tags peeled), or
  `#<40-char SHA>` (use a full SHA if a branch and tag share a name).

`node scripts/ci/deploy-engine.mts resolve` pins branches/tags to one commit,
sets `pnpm_config_verify_deps_before_run=false` on overrides only, and runs the
[engine experiments](#engine-experiments) flow; `deploy-engine.mts verify` and
`pnpm validate` run against that pin. `deploy.yaml` runs no browser tests or
`pnpm test:reports` (see
[Deployment engine background](../records/background.md#deployment-engine)).

After changing deploy-engine install/build logic, commit and verify locally
(requires network, 1–2 min, not run in CI):

```shell
node scripts/ci/check-deploy-engine.mts [commit]
```

Overrides may target an older engine: the UI hides unsupported examples and
[feature-flagged](architecture.md#feature-flags) controls, and **Empty
Configuration** stamps the installed engine version in `meta.engine`. Leave
`ERGOGEN_VERSION` unset on canonical deployments so
[engine contract tests](testing.md#engine-contract-tests) run. On an engine
development branch, bump its `package.json` version (e.g. `4.4.0-develop`) in
the same change that lands the first feature gated on that version.

Example preview SVGs in `public/images/previews` are tracked in Git; regenerate
only with `pnpm generate-previews` and review the diff.

## Reference for language models

`public/llms.txt` ([llms.txt](https://llmstxt.org)) links to
`public/llms-full.txt`; Vite copies both to the build root. Hand-edit
`llms-full.txt` above `## Bundled footprint reference`. Regenerate and commit
everything below that heading whenever `communityFootprints.ts` or footprint
pins change (idempotent and Prettier-formatted):

```shell
pnpm generate-llms
git diff --exit-code public/llms-full.txt
```

Keep committed `public/llms.txt` linked to the canonical engine in
`package.json`. At dev/build time, the `llms-engine-link` Vite plugin
(`scripts/llms/engine-link.mts`) rewrites `## Ergogen engine` to match the
running engine override (`VITE_ERGOGEN_VERSION` / `ERGOGEN_VERSION`). Checked by
`tests/llms-txt.test.ts`, `tests/llms-engine-link.test.ts`, and
`tests/engine-contract/llms-examples.test.ts`.
