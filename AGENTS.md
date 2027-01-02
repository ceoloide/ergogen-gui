# Ergogen Web UI: rules for every change

Ergogen Web UI is a React and Vite web interface for
[Ergogen](https://github.com/ergogen/ergogen). Read [README.md](README.md) for
setup and hosting, and see [DEVELOPMENT.md](DEVELOPMENT.md) for architecture,
validation, and procedures. These rules apply to people and coding agents.

## Working rules

[docs/rule-checks.md](docs/rule-checks.md) maps each rule to its lint, type,
budget, and contract checks, which report actionable errors directly. Follow
these non-enforceable rules and workflows:

- **Dependencies and canonical inputs**: use only `pnpm` with
  `pnpm install --frozen-lockfile`. Change `package.json`, `pnpm-lock.yaml`,
  engine specifier, or footprint pins only on purpose in review, and never
  commit inputs or previews from an
  [engine experiment](DEVELOPMENT.md#engine-experiments).
- **Validation loop**: run `pnpm validate:changed` before every commit,
  `pnpm precommit` for full local checks, `pnpm validate` when changes affect
  the build, and `pnpm validate:extended` or `pnpm test:e2e` for browser
  behavior. See [Validation](DEVELOPMENT.md#validation). Run one unit test with
  `pnpm exec vitest run <path> --reporter=verbose` (`pnpm test:unit --verbose`
  is invalid).
- **Failures**: fix failures your change introduces; report pre-existing
  failures or warnings separately with the exact command and output.
- **Tests**: where practical, write a failing test first in arrange, act,
  assert order. Mock heavy work and keep global setup in
  `src/setupTests.tsx`, or in `tests/browser-setup.ts` for `pnpm test:browser`.
  Prefer role, accessible name, or text queries over `data-testid`. Apply the
  [test keep bar](DEVELOPMENT.md#test-keep-bar) before committing a permanent
  CI test.
- **Code style**: prefer clear code over short code. Use `styled-components`
  with tokens from `src/shared/theme/theme.ts` (including spacing), inline `style` for
  frequently changing values such as drag widths, and semantic HTML with ARIA
  labels.
- **Comments**: explain why, external limits, or non-obvious exported
  contracts; skip restating, history, dividers, dead code, and unlinked TODOs.
  Keep `Arrange`/`Act`/`Assert` test labels.
- **Commits and PRs**: follow Conventional Commits 1.0.0
  ([Commit messages](DEVELOPMENT.md#commit-messages)).
- **Docs**: keep `README.md` and `DEVELOPMENT.md` accurate; describe each
  procedure in one file and link to it.
