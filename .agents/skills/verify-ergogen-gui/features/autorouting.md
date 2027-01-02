# Autorouting

With the experimental setting `Autorouting` on, a PCB from the template
`kicad8` gets an Autoroute button in Outputs. The browser routes its tracks
with the rules of JLCPCB, which the user can change in the settings, and adds
the routed board beside the PCB that Ergogen generated. The app never routes
on its own. IndexedDB keeps the routed boards of each saved configuration
across reloads and configuration switches.

## Sub-features

- `autorouting-flag` shows the rules of the router in the settings and the
  Autoroute buttons in Outputs only while `Autorouting` is on, which is off by
  default. Turning it off cancels running jobs and hides saved boards.
- `autorouting-settings` shows the JLCPCB defaults, such as `Track width`
  `0.15` and `Via diameter` `0.56`, checks each value, and stores the values
  that pass. `Reset to JLCPCB Defaults` restores them, and
  `Advanced rules (JSON)` lays rule options of the router over them.
- `autorouting-route` routes a PCB when the user chooses
  `Autoroute <name>.kicad_pcb`. The row `<name>_routed.kicad_pcb` shows at
  once, with its progress, `Routing <name>_routed.kicad_pcb`, and
  `Cancel autorouting <name>_routed.kicad_pcb`, until the routed board is
  ready. The progress reads `Queued`, `Preparing`, the nets routed in the
  first pass, such as `12/65 nets`, the pass and the conflicts left in each
  later pass, such as `Pass 3 · 4 conflicts`, with the nets while some are
  unrouted, and then `Finalizing`. More boards wait in a queue, one routing at
  a time.
- `autorouting-cancel` removes the row of a routing that the user cancels, and
  keeps the routed board of an earlier routing.
- `autorouting-ineligible` disables Autoroute, with the title
  `Requires the kicad8 template`, for a PCB from an older template.
- `autorouting-notices` shows a banner when the router leaves connections
  unrouted, stops at the time limit, finds no connection to route, or fails.
  The other outputs stay.
- `autorouting-freshness` marks a routed board out of date, with
  `Why <name>_routed.kicad_pcb is out of date` and `Refresh`, when the PCB or
  the rules changed after routing. Changes to KiCad UUIDs, timestamps or the
  title block date alone leave the board current. Before generation the app
  checks only the rules. Refresh requires a generated source board. Every finished
  board has `Delete`, which also removes its debug files.
- `autorouting-debug` adds the files `<name>.dsn` and `<name>.ses` that the
  router read and wrote, while `Debug` is on. The preview shows them as text.
- `autorouting-archive` puts each routed board, and with `Debug` on its
  `.dsn` and `.ses`, in `outputs/pcbs/` of the archive of all outputs.
- `autorouting-bulk` puts the routed boards of each selected configuration in its
  folder of the archive of `Download All` while `Only download configs` is
  off. The switch `Autoroute PCBs`, off by default, shows below it then, and
  routes each board of each selected configuration that has no current routed
  board, one board at a time. A board that fails gets
  `outputs/pcbs/<name>_routed.error.txt` with the reason, and the other files
  of its configuration stay. `Cancel` stops the routing at once. The routed
  boards of an open shared configuration go in no folder, because it is not
  stored.
- `autorouting-bundle` keeps the code of the router in the chunk of its worker,
  which the browser downloads the first time the user routes a board.

## How to get to it (user POV)

- Choose `Show settings panel` in the header of the editor page, then the
  title `Autorouting` under `Experimental`. The rules of the router show below
  it.
- In Outputs, choose `Autoroute <name>.kicad_pcb` beside a PCB.
- Choose the text of a routed board, or with `Debug` on of a `.dsn` or `.ses`
  file, in Outputs to preview it.
- Choose `Download archive of all generated files` for the archive.
- Choose `Download All` in the navigation, turn off `Only download configs`,
  and turn on `Autoroute PCBs` for the archive of the stored configurations.

## Driving it with pnpm verify

Journey: `pnpm verify autorouting` runs
`e2e/journeys/autorouting.journey.ts`.

Preconditions:

- A new browser context with empty storage at `/`, so `Autorouting` is off and
  `Auto-generate PCB & 3D` and `KiCad Preview` are on.
- Clipboard permissions, which the journey grants itself, for the paste.
- A board from the template `kicad8` with two diodes whose pads share the net
  `A`, so the router has one connection to route.

- **Open the app.** Go to `/`. The heading `Ergogen Web UI` is visible.
- **Choose Empty Configuration.** The textbox `Editor content` appears.
- **Paste a board with one connection.** `Download board.kicad_pcb` appears
  within 30 seconds, and `Autoroute board.kicad_pcb` is not there.
- **Turn on Autorouting in the settings.** The checkbox
  `Enable autorouting (experimental)` is not checked, and `Track width` is not
  there. Choose the text `Autorouting`. The checkbox is checked, and the
  fields show the JLCPCB defaults. `observed.defaults` keeps them.
- **See Autoroute beside the PCB.** `Autoroute board.kicad_pcb` is enabled, and
  no `board_routed.kicad_pcb` shows.
- **Choose Autoroute, then Cancel.** The journey holds the download of the
  router. The row `board_routed.kicad_pcb` shows at once with
  `Routing board_routed.kicad_pcb`, and Autoroute is disabled. Choose
  `Cancel autorouting board_routed.kicad_pcb`, and the row goes.
- **Choose Autoroute and wait for the routed PCB.**
  `Download board_routed.kicad_pcb` appears. `observed.routingMs` keeps the
  time from the click.
- **Reload and reopen the routed PCB.** Both boards appear in Outputs
  without a warning. No one has to route the board again.
- **Download the routed PCB.** The routed board has tracks, and
  `board.kicad_pcb` has none. `observed.routed` counts them.
- **Choose board_routed.kicad_pcb in Outputs.** The PCB preview shows the
  routed board, with its tracks.
- **Turn on Debug in the settings.** `Download board.dsn` and
  `Download board.ses` appear.
- **Choose board.dsn and board.ses in Outputs.** Their text previews show
  `(pcb` and `(session`.
- **Move the second diode.** Paste the board with the second diode moved.
  `Why board_routed.kicad_pcb is out of date` and
  `Refresh board_routed.kicad_pcb` appear, and the routed board stays.
  `observed.outOfDate` keeps the reason.
- **Choose Refresh.** The warning goes and the routed board is current.
  `observed.refreshMs` keeps the time.
- **Download the archive of all outputs.** `outputs/pcbs/` holds
  `board.kicad_pcb`, `board_routed.kicad_pcb` with tracks, `board.dsn`, and
  `board.ses`. `observed.archive` lists them.
- **Turn off Auto-generate PCB & 3D.** The source board goes away. The
  saved board shows a warning without Refresh.
- **Generate the changed board manually.** Move the diode again and choose
  Generate. The source board returns and the warning has Refresh.
- **Delete the stale board and its debug files.** Preview the routed board
  and choose Delete. The source remains, the routed board and both debug
  files disappear, and the SVG preview returns.
- **Proof.** `reports/verify/autorouting/` holds a screenshot and an ARIA
  snapshot after each step, and `result.json` with the observed values.

The journey does not drive `autorouting-ineligible`, `autorouting-notices`,
`autorouting-bulk`, a queue of two
boards, `Reset to JLCPCB Defaults`, or `Advanced rules (JSON)`. Do not report
them as verified by this journey. Unit tests of
`src/features/autorouting/routingStore.test.ts`, `src/features/downloads/Downloads.test.tsx`,
`src/features/autorouting/AutoroutingSettingsPanel.test.tsx`,
`src/features/downloads/bulkExport.test.ts`, and
`src/features/downloads/BulkDownloadDialog.test.tsx` cover them without a browser.

`pnpm test:e2e` covers `autorouting-bundle`: `e2e/service-worker.spec.ts`
checks that the service worker leaves the chunk of the router out of the
precache, and that no precached script holds the code of the router.

## Gotchas

- A small board routes in less than a second, so a journey cannot cancel it in
  time. The journey holds the request for the chunk of the router until the
  cancel, as a slow connection does.
- The preview of a `.dsn` or `.ses` file is an editor whose textbox also has
  the name `Editor content`. Choose another output before a paste into the
  configuration.
- The fixture blocks the icon font, so the screenshots show the icons as
  words, which make the rows wider. A row with routing controls moves its
  buttons to a second line when the name has no room.
- The routed board stays until the user refreshes or deletes it. A new
  generation only marks it out of date.
