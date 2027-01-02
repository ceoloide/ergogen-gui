# Development guide

This file indexes how Ergogen GUI works and how to change it safely; detailed
topic pages live in `docs/internals/*.md`. Read [README.md](README.md) for
installation, local development, and self-hosting, and [AGENTS.md](AGENTS.md)
for the rules that apply to every change.
[docs/rule-checks.md](docs/rule-checks.md) names the checks for each rule (the
[context-window ablation record](docs/records/context-window-ablation.md)
documents which agent-facing prose was replaced with executable checks and
which rules earn their context window). Track future work in
[GitHub issues](https://github.com/ceoloide/ergogen-gui/issues), not here. Put
records of past events, measurements, and the reasons behind these rules in
[docs/records/](docs/records/), and link to them from the relevant
`docs/internals/*.md` page. See
[docs/state-machines.md](docs/state-machines.md) for the app's explicit and
implicit state machines, invariants, and transition tables.

Topic pages:

- [Validation and build checks](docs/internals/validation.md) — validation
  commands, budgets, bundle checks, reproducible builds, and worktree setup.
- [Testing and verification](docs/internals/testing.md) — test keep bar,
  browser and component tests, mutation testing, engine contracts, corpus, and
  `pnpm verify`.
- [Architecture and source layout](docs/internals/architecture.md) — source
  layout, timers, logs, vendored bundles, loading, sharing, feature flags,
  storage, and service worker.
- [Generation](docs/internals/generation.md) — Ergogen and JSCAD workers,
  auto-generation, injection evaluation, and editor input flushing.
- [Autorouter](docs/internals/autorouter.md) — autorouter worker, queue,
  IndexedDB storage, freshness, eligibility, and bulk export routing.
- [Engine and footprints](docs/internals/engine-and-footprints.md) — engine
  preparation, community footprints, engine experiments, deployment engine,
  and `llms.txt`.
- [Analytics and privacy](docs/internals/analytics.md) — consent, data
  minimization, event catalog, and GA4 property setup.
- [CI, releases, and repository workflows](docs/internals/ci-and-releases.md) —
  GitHub Actions, releases and rollback, PR evidence, branch rules,
  Dependabot, PR previews, commit messages, versioning, and changelog.

## Validation

See [Validation](docs/internals/validation.md#validation).

### Local iteration loop

See [Local iteration loop](docs/internals/validation.md#local-iteration-loop).

### Limits for small machines

See [Limits for small machines](docs/internals/validation.md#limits-for-small-machines).

### Test keep bar

See [Test keep bar](docs/internals/testing.md#test-keep-bar).

### Browser tests

See [Browser tests](docs/internals/testing.md#browser-tests).

#### Local build cache

See [Local build cache](docs/internals/testing.md#local-build-cache).

### Other test suites

See [Other test suites](docs/internals/testing.md#other-test-suites).

### Reproducible build

See [Reproducible build](docs/internals/validation.md#reproducible-build).

### Mutation testing

See [Mutation testing](docs/internals/testing.md#mutation-testing).

#### Incremental runs

See [Incremental runs](docs/internals/testing.md#incremental-runs).

### Component tests in a browser

See [Component tests in a browser](docs/internals/testing.md#component-tests-in-a-browser).

### Engine contract tests

See [Engine contract tests](docs/internals/testing.md#engine-contract-tests).

### Semantic regression corpus

See [Semantic regression corpus](docs/internals/testing.md#semantic-regression-corpus).

#### Updating corpus expectations

See [Updating corpus expectations](docs/internals/testing.md#updating-corpus-expectations).

## Source layout

See [Source layout](docs/internals/architecture.md#source-layout).

### Timers

See [Timers](docs/internals/architecture.md#timers).

### Logs

See [Logs](docs/internals/architecture.md#logs).

### KiCanvas

See [KiCanvas](docs/internals/architecture.md#kicanvas).

### OpenJSCAD

See [OpenJSCAD](docs/internals/architecture.md#openjscad).

## Generation

See [Generation](docs/internals/generation.md).

### Autorouter

See [Autorouter](docs/internals/autorouter.md).

## Loading and injections

See [Loading and injections](docs/internals/architecture.md#loading-and-injections).

## Sharing

See [Sharing](docs/internals/architecture.md#sharing).

## Feature flags

See [Feature flags](docs/internals/architecture.md#feature-flags).

### Adding a feature flag

See [Adding a feature flag](docs/internals/architecture.md#adding-a-feature-flag).

## Configurations and storage

See [Configurations and storage](docs/internals/architecture.md#configurations-and-storage).

## Engine and footprints

See [Engine and footprints](docs/internals/engine-and-footprints.md).

### Engine experiments

See [Engine experiments](docs/internals/engine-and-footprints.md#engine-experiments).

### Deployment engine

See [Deployment engine](docs/internals/engine-and-footprints.md#deployment-engine).

### Reference for language models

See [Reference for language models](docs/internals/engine-and-footprints.md#reference-for-language-models).

## Worktree setup

See [Worktree setup](docs/internals/validation.md#worktree-setup).

## CI and deployment

See [CI and deployment](docs/internals/ci-and-releases.md#ci-and-deployment).

### Skipped browser jobs

See [Skipped browser jobs](docs/internals/ci-and-releases.md#skipped-browser-jobs).

### Releases and rollback

See [Releases and rollback](docs/internals/ci-and-releases.md#releases-and-rollback).

#### Release health

See [Release health](docs/internals/ci-and-releases.md#release-health).

#### Rolling back a release

See [Rolling back a release](docs/internals/ci-and-releases.md#rolling-back-a-release).

#### Releasing main again

See [Releasing main again](docs/internals/ci-and-releases.md#releasing-main-again).

### Pull request evidence

See [Pull request evidence](docs/internals/ci-and-releases.md#pull-request-evidence).

### Branch rules

See [Branch rules](docs/internals/ci-and-releases.md#branch-rules).

### Dependabot updates

See [Dependabot updates](docs/internals/ci-and-releases.md#dependabot-updates).

### Pull request previews

See [Pull request previews](docs/internals/ci-and-releases.md#pull-request-previews).

## Service worker

See [Service worker](docs/internals/architecture.md#service-worker).

## Analytics and privacy

See [Analytics and privacy](docs/internals/analytics.md).

### Google Analytics property setup

See [Google Analytics property setup](docs/internals/analytics.md#google-analytics-property-setup).

## Commit messages

See [Commit messages](docs/internals/ci-and-releases.md#commit-messages).

## Version

See [Version](docs/internals/ci-and-releases.md#version).

## Changelog

See [Changelog](docs/internals/ci-and-releases.md#changelog).

## Verification

See [Verification](docs/internals/testing.md#verification).

### Screenshot gallery in CI

See [Screenshot gallery in CI](docs/internals/testing.md#screenshot-gallery-in-ci).
