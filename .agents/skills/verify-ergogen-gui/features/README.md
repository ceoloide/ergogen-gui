# Ergogen Web UI verification map

Maintained index of user-facing features and their `pnpm verify` journeys. See
[SKILL.md](../SKILL.md) for running journeys, driving traps, and proof rules.

## Feature entry contract

`tests/feature-map.test.ts` enforces that every `e2e/journeys/<feature>.journey.ts`
pairs 1:1 with `<feature>.md` here and is linked from the `Features` list below,
every route of `src/app/App.tsx` and spec in `e2e/` is named in a code span (name
`*` as `/*`), every named `e2e/` file exists, and each feature file has:

- An H1 title and one user-facing intro paragraph.
- Exactly four H2 sections in order:
  1. `Sub-features` — short IDs, one line per behavior (explicitly note any
     sub-feature the journey does not yet cover; never report uncovered
     sub-features as verified).
  2. `How to get to it (user POV)` — user entry points.
  3. `Driving it with pnpm verify` — names the journey, starts with
     `Preconditions:`, and pairs each step with its checked outcome.
  4. `Gotchas` — traps or missing app states that can waste or invalidate runs.

Keep code implementation details out of feature files; name only user paths,
stable handles, required state, commands, and observable proof.

## Features

- [Generate](./generate.md): `pnpm verify generate` — editor generation via
  auto-generate, Generate button, and shortcut.
- [Preview](./preview.md): `pnpm verify preview` — SVG and Debug text previews
  with `demo.svg` fallback (feature also includes KiCanvas and 3D; see
  `preview.md` for journey coverage).
- [Downloads and bulk export](./download.md): `pnpm verify download` — single
  outputs, YAML config, and full archive downloads (bulk export coverage noted
  in `download.md`).
- [Injections](./injections.md): `pnpm verify injections` — custom footprints in
  settings (outlines and templates coverage noted in `injections.md`).
- [Share links](./share.md): `pnpm verify share` — encoding config + used
  libraries into a share URL and loading in a new context.
- [Welcome page and examples](./welcome.md): `pnpm verify welcome` — engine-
  filtered examples and previews on `/new`.
- [Configuration management](./configurations.md):
  `pnpm verify configurations` — create, rename, switch, delete, and reload
  persistence.
- [Settings and feature flags](./settings.md): `pnpm verify settings` —
  persistent settings toggles and URL `?ff_*` overrides.
- [Routing and base path](./routing.md): `pnpm verify routing` — `/`, `/new`,
  and catch-all `/*` routing (subpath base handling coverage noted in
  `routing.md`).
- [Repository loading](./repository.md): `pnpm verify repository` — GitHub,
  Codeberg, and Forgejo repo + footprint imports.
- [Local files and archives](./local-files.md): `pnpm verify local-files` —
  local YAML, KLE, and ZIP imports (JSON and `.ekb` coverage noted in
  `local-files.md`).
- [Offline use and updates](./offline.md): `pnpm verify offline` — PWA offline
  startup and `Update Available` rollout drill.
- [Autorouting](./autorouting.md): `pnpm verify autorouting` — experimental
  browser PCB autorouting, persistence, freshness, and export.
- [Analytics consent](./analytics.md): `pnpm verify analytics` — browser tab
  vs installed PWA consent defaults and opt-out persistence.
