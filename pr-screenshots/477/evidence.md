# Evidence for the move to the released Ergogen 4.3.0

Read on 2026-12-02 for the pull request that closes #477. `main` is
`81f4947`, which installs `github:ceoloide/ergogen#v4.3.0` at `ecbb2a8`. The
head installs `github:ergogen/ergogen#v4.3.0` at `a154acd`.

## Installed engine

```text
$ pnpm install --frozen-lockfile && node scripts/ci/deploy-engine.mts verify
Installed Ergogen 4.3.0 from `github:ergogen/ergogen` at commit
`a154acd6765a64e3cbf2f733da1942ef5cb34341` (specifier `github:ergogen/ergogen#v4.3.0`).
```

`deploy-engine.mts verify` reads `node_modules/.pnpm/lock.yaml`, the record of
what pnpm installed, and the `build` job of `deploy.yaml` runs it on every
deployment. The `src` folder of `node_modules/ergogen` matches
`git archive a154acd src` file by file (SHA-1 of every file).

## Specifier

| Candidate                                | Lockfile holds `a154acd`                           | Files that `patch/patch_ergogen.sh` reads                                                         | Identity without a code change                               |
| ---------------------------------------- | -------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| `github:ergogen/ergogen#v4.3.0` (chosen) | yes, in the codeload URL                           | all, the layout of the repository                                                                 | custom chip, so `src/utils/version.ts` changes               |
| `4.3.0` from npm                         | no, only an integrity hash; `gitHead` is `a154acd` | all: the tarball has `package.json`, `src/ergogen.js`, `src/io.js` and the 19 built-in footprints | official, because Vite keeps no identity for a version range |

`scripts/preinstall.js` and `scripts/postinstall.js` act only when
`ERGOGEN_VERSION` is set. `scripts/ci/deploy-engine.mts` and the shell
function `installed_ergogen_specifier` in `patch/patch_ergogen.sh` read the
specifier from the lockfile, and `vite.config.mts` keeps a specifier that names
a repository as the identity. None needed a change.

## Lockfile

Only the entry of `ergogen` changes: specifier, tarball URL, integrity, and
`engines.node` (`^20.19.0 || ^22.12.0 || >=23` to `>=24`; the app pins Node
24). The engine's `dependencies` are the same in both commits, so no package
is added, removed, or moved to another version.

## Changed outputs

None. `node dump-outputs.cjs` (a scratch script, not in the pull request)
wrote every output of the 14 examples with each engine: `canonical`, points,
the demo, 56 DXF and SVG pairs of outlines, 4 JSCAD cases and 6 KiCad PCBs
(KiCad 8 date stripped), 153 files in all. `diff -r` found no difference.
`pnpm generate-previews` changed one of the 13 tracked previews,
`corney_island.svg`, and `ecbb2a8` writes the same bytes: the tracked file
draws the same 33 paths in the opposite direction, which the preview
consistency test ignores. No engine commit explains it, so the pull request
does not take it. The 41 engine contract tests pass on both engines with
unchanged fixtures.

The 21 engine commits after `2c6f400` (same `src` tree as `ecbb2a8`):
`77af805` `6729a68` `9526fde` `977a818` `ac92445` `f44e472` `1dd0be1`
`a99b743` `a858ddd` `d0e9489` `0cce1a7` `514bcc5` `b87ec76` `651ad54`
`ad51814` `dda8c3c` `8d0f120` `675bf9a` `0874ea5` `0ba341d` `a154acd`. No
example uses `resist`, `$extends`, `$concat`, `$unset`, or a bundle, and each
placeholder of an example resolves to a non-empty string.

## A browser test that the release broke

`e2e/github-loading.spec.ts` "should accumulate footprints from sequential
loads" failed on the head with `Outline
"original/ergogen/footprints/unspecworks/pico_oneside" should be a function!`.
The GitHub mock answered the listings of `original/ergogen/outlines` and
`original/ergogen/templates`, folders that the repository does not have, with
its footprint file, so the app injected a footprint module as an outline.
`ecbb2a8` stored it unused; `dda8c3c` rejects an outline that is not a
function. The mock now answers those listings with 404, as GitHub does.

## A configuration that only the release generates

```yaml
points:
  zones:
    matrix:
  mirror:
    distance: 40
outlines:
  flag:
    - what: svg
      where: true
      resist: true
      paths: M 0 0 L 0 -2.5 L -2.5 -2.5 L -2.5 5 Z
```

`ecbb2a8` fails with `Unexpected key "resist" within field
"outlines.flag.0"!`. `a154acd` (engine pull request 68, commit `1dd0be1`)
draws the flag as drawn on both keys. The engine contract test "keeps an SVG
outline with resist as drawn on the mirrored key" holds it.

## Screenshots

Built with `pnpm build` from `main` and from the head, served with
`vite preview`, at 1280 by 800.

|                                                  | `main`                                            | head                                              |
| ------------------------------------------------ | ------------------------------------------------- | ------------------------------------------------- |
| Header                                           | ![main header](main-header.png)                   | ![head header](head-header.png)                   |
| Side navigation                                  | ![main side navigation](main-side-navigation.png) | ![head side navigation](head-side-navigation.png) |
| Share link made by the build                     | ![main share dialog](main-share-dialog.png)       | ![head share dialog](head-share-dialog.png)       |
| Link that names `github:ceoloide/ergogen#v4.3.0` | no dialog                                         | ![head old link dialog](head-old-link-dialog.png) |
| After the old link                               | ![main old link loaded](main-old-link-loaded.png) | ![head old link loaded](head-old-link-loaded.png) |
| `resist` configuration                           | ![main resist](main-resist.png)                   | ![head resist](head-resist.png)                   |
