# Ergogen Web UI: rules for every change

React + Vite UI for [Ergogen](https://github.com/ergogen/ergogen). See [README.md](README.md), [DEVELOPMENT.md](DEVELOPMENT.md), and [docs/rule-checks.md](docs/rule-checks.md).

## Working rules

- **Dependencies**: `pnpm` only (`pnpm install --frozen-lockfile`). Edit `package.json`, `pnpm-lock.yaml`, engine, or footprint pins only in review; never commit [experiment](DEVELOPMENT.md#engine-experiments) inputs/previews.
- **Validation**: `pnpm validate:changed` before commits; `pnpm precommit` (full); `pnpm validate` (builds); `pnpm validate:extended` or `pnpm test:e2e` (browser). Single test: `pnpm exec vitest run <path> --reporter=verbose` (not `pnpm test:unit --verbose`).
- **Failures**: fix failures you introduce; report pre-existing ones separately with command and output.
- **Tests**: failing test first (arrange/act/assert) when practical; mock heavy work; setup in `src/setupTests.tsx` or `tests/browser-setup.ts` (`pnpm test:browser`). Prefer role/name/text over `data-testid`. Apply [test keep bar](DEVELOPMENT.md#test-keep-bar) before adding CI tests.
- **Code style**: clear over short; `styled-components` with `src/shared/theme/theme.ts` tokens (incl. spacing); inline `style` for frequent updates (e.g. drag widths); semantic HTML + ARIA.
- **Comments**: explain why, external limits, or non-obvious exported contracts; skip restating, history, dividers, dead code, and unlinked TODOs. Keep `Arrange`/`Act`/`Assert` test labels.
- **Commits/PRs**: Conventional Commits 1.0.0 ([format](DEVELOPMENT.md#commit-messages)).
- **Docs**: keep `README.md`, `DEVELOPMENT.md`, and `docs/internals/` accurate; document procedures once and link.

## Internals

| Area               | Page                                              |
| ------------------ | ------------------------------------------------- |
| Validation, builds | [validation](docs/internals/validation.md)        |
| Tests, `verify`    | [testing](docs/internals/testing.md)              |
| Layout, flags, SW  | [architecture](docs/internals/architecture.md)    |
| Workers, auto-gen  | [generation](docs/internals/generation.md)        |
| Autorouter         | [autorouter](docs/internals/autorouter.md)        |
| Engine, footprints | [engine](docs/internals/engine-and-footprints.md) |
| Analytics, GA4     | [analytics](docs/internals/analytics.md)          |
| CI, releases       | [ci](docs/internals/ci-and-releases.md)           |
