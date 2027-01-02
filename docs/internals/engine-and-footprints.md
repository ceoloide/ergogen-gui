# Engine and footprints

Part of the [Development guide](../../DEVELOPMENT.md).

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

## Engine experiments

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
validation does not run them. [Run them explicitly](testing.md#engine-contract-tests). Before you report canonical test
results, restore canonical inputs and reinstall with `--frozen-lockfile`.

## Deployment engine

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
[Deployment engine background](../records/background.md#deployment-engine)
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
with features disabled by the registry in [Feature flags](architecture.md#feature-flags).
Every example asks for the canonical engine, so such a site shows no example,
and **Empty Configuration** starts the empty configuration with that engine's
version in `meta.engine`. Tracked preview SVGs for hidden examples still
deploy, but the UI does not show them. Leave `ERGOGEN_VERSION` unset on any
repository that deploys the canonical engine so its deployment also runs the
[engine contract tests](testing.md#engine-contract-tests). The `llms.txt` of the site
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

## Reference for language models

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
