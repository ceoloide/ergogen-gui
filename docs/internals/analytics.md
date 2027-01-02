# Analytics and privacy

Part of the [Development guide](../../DEVELOPMENT.md).

`src/shared/analytics/analytics.ts` manages consent and transport. Analytics
invariants:

- **Disabled without tag ID.** Without `VITE_GTAG_ID`, the loader is never
  loaded (minification strips it) and `src/app/ErgogenSettings.tsx` shows
  **Send Usage Metrics** off and disabled regardless of stored consent.
- **Consent precedence.** First match wins (unreadable storage means off):
  1. Current-session choice whose storage write failed.
  2. Explicit key `ergogen:consent:sendUsageMetrics`.
  3. Legacy `false` in `ergogen:config:sendUsageMetrics` or `ergogen:settings`
     (a legacy `true` is ignored).
  4. Default: on in a browser tab, off in standalone PWA mode.
- **Environment block.** Dev builds and loopback hosts (`localhost`,
  `127.0.0.1`, `[::1]`, `*.localhost`) send no hits unless
  `VITE_FORCE_ANALYTICS=true`, `window.__FORCE_ANALYTICS__ = true` before load,
  or a `G-TEST*` tag ID is set. `MODE === 'test'` is never blocked. No override
  bypasses consent. To inspect hits without sending them, intercept
  `/g/collect`.
- **Mid-session opt-out.** Turning off metrics sets `ga-disable-<ID>`, expires
  `_ga*` cookies, and removes error listeners; opting back in resumes without a
  reload.
- **Data minimization.** Automatic page views, Google Signals, and ad
  personalization are off. `page_location` and same-origin `page_referrer` strip
  query strings and hashes (set explicitly so `gtag.js` never falls back to raw
  `document.referrer`). Never send user-authored text or names (config, zone,
  column, row, outline, case, PCB, injection, author, filename, repo URL, or
  error messages). `preview_loaded` uses the fixed `previewKind()` list in
  `src/features/preview/preview.ts`; unknown injection types map to `other`;
  `keyboard_generated` sends layout counts and `config_id` (first 12 chars of a
  SHA-256 hash of key positions only); `autorouting_failed` sends only the fixed
  `reason` list in `src/features/autorouting/autorouter.ts` (never board names
  or router rules). Errors send only code, kind, location, and stack frames
  ([Diagnostics](../diagnostics.md#analytics-parameters)).
  `src/app/analyticsPrivacy.test.tsx` and the
  [analytics journey](../../.agents/skills/verify-ergogen-gui/features/analytics.md)
  enforce these boundaries.
- **Generation batching.** Auto-generation debounces `generation_completed`,
  `generation_failed`, and `keyboard_generated` for 5 seconds; manual runs and
  `exception` send immediately. The tracker skips unchanged `config_id`, resets
  lineage on config switch, and flushes on `pagehide` or hidden visibility.

## Google Analytics property setup

Only GA4 property maintainers need this; self-hosting needs no Google account.
`scripts/ga/ga-config.mjs` is the single source of truth for registered custom
parameters and for the typed event catalog (`events`):

- Register new parameters in `scripts/ga/ga-config.mjs` in the same change. Move
  removed parameters to `retired` instead of deleting them so setup can warn or
  prune.
- Update `events` in `scripts/ga/ga-config.mjs` whenever an event or its
  parameters change, then regenerate `src/shared/analytics/events.ts`:

```shell
node scripts/ga/generate-event-types.mjs
```

`scripts/ga/ga-config.test.mjs` fails if the app sends an unregistered parameter
or if `src/shared/analytics/events.ts` drifts from `scripts/ga/ga-config.mjs`.

`scripts/ga/ga-admin.mjs` applies registrations via the GA Admin API. Without
`--apply`, both commands authenticate, read the property, and print a dry-run
plan only. Teardown irreversibly archives managed dimensions and metrics, so
`pnpm ga:teardown` requires `--confirm <id>` with `--apply`:

```shell
pnpm ga:setup -- --property <id> [--stream <id>] [--prune-retired] [--apply]
pnpm ga:teardown -- --property <id> [--apply --confirm <id>]
```

`GA_PROPERTY_ID` can replace `--property`. Setup touches only event-scoped
registrations and never changes an existing registration's type. Credential
lookup order:

1. `GA_ACCESS_TOKEN` (needs `analytics.edit` scope).
2. `GA_SERVICE_ACCOUNT` (Editor role, impersonated via IAM Credentials API using
   your `gcloud` login).
3. `gcloud auth application-default print-access-token`.
