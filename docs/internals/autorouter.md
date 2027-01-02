# Autorouter

Part of the [Development guide](../../DEVELOPMENT.md).

`autorouter.worker.ts` routes one `.kicad_pcb` with
[`@ceoloide/ergogen-autorouter`](https://github.com/ceoloide/ergogen-autorouter),
which `package.json` installs from the tarball of its GitHub release. The
worker exports the board to Specctra DSN, routes the DSN, and adds the routed
tracks and vias to the board text, so the main thread does none of that work.
The app starts it only when a user chooses **Autoroute** beside a PCB, with
the experimental setting **Autorouting** on.

- `createAutorouter` in `src/features/autorouting/autorouter.ts` starts a fresh worker for
  each board and terminates it when the job succeeds, fails, is cancelled, or
  times out. Cancelling therefore stops the router at once, and the next job
  never waits for the last one. A watchdog terminates a worker that runs 20
  seconds past the router's time limit. Each failure has one reason from a
  fixed list, such as `parse_error` or `timeout`, and only that reason may go
  to analytics.
- `src/shared/lib/jlcpcbRules.ts` holds the autorouting settings, in millimetres,
  with JLCPCB's two-layer rules as defaults, and turns them into the router's
  rule options in micrometres. The app never reads or writes `.kicad_dru`
  files.
- Only `autorouter.worker.ts` may import the package's code.
  `@typescript-eslint/no-restricted-imports` allows other files only
  `import type`, so the router stays in the worker's chunk,
  `assets/autorouter.worker-<hash>.js`, and out of the main bundle. The service
  worker does not precache that chunk (see [Service worker](architecture.md#service-worker)).
- The autorouter adds its tracks before the closing parenthesis of the board
  and changes nothing else. With nothing to route, it does not fail: for a
  board with no nets, and for a board that it routed before, it reports
  `complete` with `stoppedBy: 'converged'`, no unrouted connections, and
  `netsTotal` 0, and returns the board text unchanged.
  `src/features/autorouting/autorouter.worker.test.ts` routes boards that the prepared
  engine generates and checks both cases.

`src/features/autorouting` routes on demand and never on its own:

- **Queue.** `startAutoroute` adds a job and shows its row at once.
  `src/features/autorouting/routingStore.ts` routes the jobs one at a time, in order, with
  the settings of the moment the user chose **Autoroute**, and creates the
  autorouter client on the first job. Each job has its own `AbortController`,
  so **Cancel** stops only its job. The next job starts only when the work of
  the job before it has ended. A new configuration, a turned-off setting, and
  an unmount reset the queue: they abort the running job, whose reply then
  changes nothing, and start a new routing epoch.
- **Storage.** `src/features/autorouting/routedStorage.ts` stores each configuration's routed
  boards under its ID in the `byConfig` store of the IndexedDB database
  `ergogen:routed-pcbs`. A completed job or a deletion updates that record.
  Deleting the last board or the configuration removes it, even while
  a shared preview is open. A preview keeps its routes in memory until
  saving or editing it creates a configuration with its own ID. Turning off
  **Autorouting** clears that copy. Turning it on or selecting a configuration
  loads its boards. The routing epoch and configuration ID guard against
  late reads. Jobs that finish during a read wait for the other boards before
  saving the updated set. Reads skip invalid entries. The app waits up to
  three seconds for storage before continuing with in-memory boards.
- **Results.** `mergeRoutedPcbs` in `src/features/autorouting/autorouting.ts` adds boards to
  `results.pcbs` as `<name>_routed`, or `<name>_routed_2` when a PCB of the
  configuration has that name. `results.pcbDsns` and `results.pcbSess` hold
  the `.dsn` and `.ses` of each source board, which Outputs and the archive
  show only with **Debug** on. A new generation keeps the routed boards, and
  `routedFreshness` marks one `stale` when its source board or settings
  changed, ignoring regenerated KiCad `uuid`, `tstamp` and title block date
  values. It caches the last comparison per routed board. Before the first
  generation, stored boards appear with only their settings checked.
  After generation a missing source means `orphaned`, including when
  **Auto-generate PCB & 3D** omitted PCBs. **Generate** checks them again.
- **Eligibility.** `autorouteEligibility` accepts a `.kicad_pcb` whose
  `(version` is 20240108 or later, which the template `kicad8` writes, and
  never a routed board or a private PCB whose name starts with `_`.
- **Settings.** `ergogen:settings` stores the switch `autorouting` and, beside
  it, `autoroutingSettings`, which `sanitizeAutoroutingSettings` cleans on
  read. `src/features/autorouting/AutoroutingSettingsPanel.tsx` stores a change only when
  every field is valid.
- **Notices.** A partial routing, a board with nothing to route, and a failure
  each show one line in a warning banner. A failure leaves the other outputs
  and any earlier routed board as they were.

Bulk export in `src/features/downloads/bulkExport.ts` adds routed boards too, while
**Only download configs** is off:

- **Routed boards.** With **Autorouting** on, `BulkDownloadDialog` reads
  the boards of all selected configurations in one transaction. The active
  configuration's in-memory boards take precedence. Each configuration
  gets only its own boards. A shared preview skips this read and passes no
  boards to the export.
- **Autoroute PCBs.** With the switch on, each eligible board of each selected
  configuration that has no `fresh` routed board routes with one
  `createAutorouter`, one board at a time across the worker pool, under the
  router's own time limit rather than the 30-second compile timeout. A `fresh`
  routed board is kept as it is. A failure writes
  `outputs/pcbs/<name>_routed.error.txt`, and the configuration still counts
  as exported. **Cancel** aborts the signal of the export, which terminates
  the running autorouter worker at once.
