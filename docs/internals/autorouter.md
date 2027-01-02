# Autorouter

Part of the [Development guide](../../DEVELOPMENT.md).

`autorouter.worker.ts` routes one `.kicad_pcb` via
[`@ceoloide/ergogen-autorouter`](https://github.com/ceoloide/ergogen-autorouter)
(installed from a release tarball in `package.json`), running Specctra DSN
export, routing, and track/via merge off the main thread. Routing is strictly on
demand when the experimental **Autorouting** setting is enabled.

- **Bundle boundary.** Only `autorouter.worker.ts` may import runtime code from
  `@ceoloide/ergogen-autorouter` (ESLint allows `import type` elsewhere),
  keeping it in its lazy worker chunk and out of the main bundle and service
  worker precache ([Service worker](architecture.md#service-worker)).
- **Worker isolation & watchdog.** `createAutorouter` in
  `src/features/autorouting/autorouter.ts` spawns a fresh worker per board and
  terminates it on completion, failure, cancellation, or timeout so cancellation
  is immediate. A watchdog kills workers 20 s past the router's own timeout.
  Failures map to a fixed `reason` list for analytics.
- **Units & board contract.** `src/shared/lib/jlcpcbRules.ts` stores rules in mm
  (JLCPCB 2-layer defaults) and converts to µm; the app never reads or writes
  `.kicad_dru` files. Tracks are inserted before the closing `)` with nothing
  else modified. Boards with no nets or already routed return `complete`
  (`stoppedBy: 'converged'`, `netsTotal: 0`) unchanged rather than failing
  (covered by `src/features/autorouting/autorouter.worker.test.ts`).
- **Queue & epoch guards.** `src/features/autorouting/routingStore.ts` runs jobs
  sequentially with the settings captured at start and a per-job
  `AbortController`. Config switches, disabling **Autorouting**, and unmount
  abort the active job and increment the routing epoch so late worker replies
  and late IndexedDB reads are ignored.
- **IndexedDB persistence.** `src/features/autorouting/routedStorage.ts` stores
  routed boards per config ID in `ergogen:routed-pcbs` (`byConfig`). Shared
  previews keep routes in memory until saved or edited. Deleting the last board
  or config removes its record even while a shared preview is open. Jobs
  finishing during a storage load wait before writing; storage waits time out
  after 3 s and fall back to in-memory boards.
- **Freshness & eligibility.** Routed PCBs merge as `<name>_routed` (or
  `<name>_routed_2` on collision); `.dsn`/`.ses` outputs appear only in
  **Debug** mode. `routedFreshness` ignores volatile KiCad `uuid`, `tstamp`, and
  title-block date fields. Missing sources after generation mark boards
  `orphaned` (including when **Auto-generate PCB & 3D** skips PCBs). Only
  `.kicad_pcb` files with `(version` >= `20240108` (`kicad8`), not already
  routed and not `_`-prefixed private PCBs, are eligible.
- **Bulk export.** When **Only download configs** is off and **Autorouting** is
  on, `src/features/downloads/bulkExport.ts` loads selected configs' stored
  routes in one transaction (active config's in-memory boards take precedence;
  skipped for shared previews). With **Autoroute PCBs** on, eligible boards
  without a `fresh` route run sequentially across the worker pool under the
  router's timeout (not the 30 s compile timeout). Failures write
  `outputs/pcbs/<name>_routed.error.txt` without failing the config; **Cancel**
  terminates the active worker immediately.
