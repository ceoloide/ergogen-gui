# Analytics and privacy

Part of the [Development guide](../../DEVELOPMENT.md).

`src/shared/analytics/analytics.ts` manages analytics consent and transport.
`src/index.tsx` calls `initAnalytics()` before rendering, and the settings
switch calls it again when toggled. Analytics follow these rules:

- **No tag ID disables analytics.** Without `VITE_GTAG_ID`, the app never loads
  the analytics script, and minification removes the loader. `src/app/ErgogenSettings.tsx`
  then shows **Send Usage Metrics** off and disabled with an explanation,
  regardless of stored consent.
- **Consent resolution.** The app uses the first match among these sources:
  1. A choice made in the current session whose storage write failed.
  2. The explicit key `ergogen:consent:sendUsageMetrics`.
  3. A stored `false` in the legacy `ergogen:config:sendUsageMetrics` or
     `ergogen:settings` keys. A stored `true` in either legacy key is ignored.
  4. The default, which is on in a browser tab and off in standalone PWA mode.

  Unreadable storage means off.

- **Environment block.** Analytics send no hits from Vite development builds or
  from `localhost`, `127.0.0.1`, `[::1]`, or `*.localhost` unless
  `VITE_FORCE_ANALYTICS=true`, `window.__FORCE_ANALYTICS__ = true` is set before
  load, or the tag ID matches `G-TEST*`. Tests (`MODE === 'test'`) are never
  blocked. No override bypasses consent. To check hits without sending them,
  intercept `/g/collect` in the browser.
- **Mid-session opt-out.** Turning off metrics sets `ga-disable-<ID>`, expires
  `_ga*` cookies, and removes error listeners. Opting back in resumes without a
  reload.
- **Data minimization.** Automatic page views, Google Signals, and ad
  personalization are off. `App.tsx` sends one `page_view` per route, and
  `page_location` drops the query string and hash. gtag.js sends
  `document.referrer` unless the app sets `page_referrer`, so the app sets it
  with each `page_location` and in the `config` call. A referrer on the origin
  of the app drops its query string and hash in the same way. A referrer on
  another origin is sent as the browser gives it, and a page without a referrer
  sets none. No event carries a name or text from a configuration, such as the
  name of a configuration, zone, column, row, outline, case, PCB, or injection,
  an author, a filename, or a repository URL. `preview_loaded` sends the kind of
  the preview, such as `outline` or `pcb`, from the fixed list in
  `previewKind()` in `src/features/preview/preview.ts`. An injection type other than
  `footprint`, `outline`, or `template` is sent as `other`. `keyboard_generated`
  sends numbers derived from the layout, such as key and zone counts, and
  `config_id`, the first 12 characters of a SHA-256 hash of the key positions
  only. No event carries
  the text of an error message. An error is sent by its code, kind, location,
  and stack frames, as
  [Analytics parameters in the diagnostics page](../diagnostics.md#analytics-parameters)
  lists. `src/app/analyticsPrivacy.test.tsx` records every gtag call of a session
  whose names and error messages hold a marker, and fails when a call holds the
  marker. The [analytics journey](../../.agents/skills/verify-ergogen-gui/features/analytics.md)
  checks `page_referrer` in the browser.
- **Autorouting events.** `autorouting_completed` sends the `status`,
  `stopped_by`, `nets_total`, `unrouted`, and `duration_ms` of a routing.
  `autorouting_failed` sends only a `reason` from the fixed list of
  `src/features/autorouting/autorouter.ts`. Neither sends the name of a board or the rules
  of the router, and `setting_changed` reports the switch `autorouting` but
  not the rules.
- **Generation events.** `generationAnalytics.ts` and `configAnalyzer.ts` send
  `generation_completed`, `generation_failed`, and `keyboard_generated`. During
  auto-generation, these events wait for a 5-second quiet period. Manual runs
  send them immediately. The `exception` event of a failed generation never
  waits. The tracker skips unchanged `config_id` values, resets
  lineage when you switch configurations, and flushes pending events on
  `pagehide` or when the page is hidden.

## Google Analytics property setup

Only maintainers of a GA4 property need this setup. Self-hosting needs no Google
account. Google Analytics reports only custom parameters registered on the
property. `scripts/ga/ga-config.mjs` declares those parameters, and
`scripts/ga/ga-config.test.mjs` fails when the app sends an unregistered
parameter. Register new parameters in `scripts/ga/ga-config.mjs` in the same
change, and move parameters that are no longer sent to `retired` instead of
deleting them.

`scripts/ga/ga-admin.mjs` applies the configuration through the Google Analytics
Admin API. Without `--apply`, both commands print only the plan, but they still
authenticate and read the property. Teardown archives managed dimensions and
metrics irreversibly, so `pnpm ga:teardown` requires `--confirm <id>` with
`--apply`:

```shell
pnpm ga:setup -- --property <id> [--stream <id>] [--prune-retired] [--apply]
pnpm ga:teardown -- --property <id> [--apply --confirm <id>]
```

`GA_PROPERTY_ID` can replace `--property`. Setup never changes a registration's
type and touches only event-scoped registrations. The admin script checks
credentials in this order:

1. `GA_ACCESS_TOKEN`, a token with the `analytics.edit` scope.
2. `GA_SERVICE_ACCOUNT`, a service account with Editor access that the script
   impersonates through the IAM Credentials API using your `gcloud` login.
3. `gcloud auth application-default print-access-token` as the default fallback.
