# Generation

Part of the [Development guide](../../DEVELOPMENT.md).

Configuration generation and preview updates work as follows:

- `ergogen.worker.ts` runs Ergogen, and `jscad.worker.ts` converts its output
  into 3D previews and STL files. `src/features/generation/workerFactory.ts` creates these
  workers, and `src/features/autorouting/autorouterWorkerFactory.ts` creates the autorouter
  worker (see [Autorouter](autorouter.md)), so tests can mock `Worker`.
- `src/features/generation` matches worker replies to the active generation, by request
  for `ergogen.worker.ts` and by `configVersion` for `jscad.worker.ts`. It drops
  late replies from older requests or other configurations. Background preview
  replies carry a `background-preview-<configId>` request ID and update only
  their own saved configuration.
- The app generates a configuration as soon as you open it. Auto-generation
  debounces edits by 300 ms and skips any request whose configuration,
  injections, points-only flag, and debug flag match the current or pending
  results, so a duplicate request cannot clear a finished STL conversion. During
  render, `resolvePreview` in `src/features/preview/preview.ts` selects the active preview
  payload and uses `demo.svg` when the selected output is absent.
- When `ergogen.worker.ts` fails to load or start, `src/features/generation` terminates it
  and shows the error. Auto-generation leaves the error in place, and the next
  **Generate**, or any other `generateNow` call, starts a new worker.
- Ergogen keeps injected footprints, templates, and outlines in a module-level
  registry. Closing the settings panel therefore invalidates the generation
  session, terminates and recreates `ergogen.worker.ts`, and regenerates.
  Toggling settings such as STL
  preview restarts neither worker. Auto-generation pauses while settings are
  open.
- `src/features/generation/injectionEvaluator.ts` evaluates injection code with `new Function`
  inside the worker, with a `require` function that resolves only `makerjs` and
  Ergogen internals. It is not a sandbox. Injected code from share links or
  imported repositories runs in a same-origin worker with no further isolation,
  so load only injections that you trust.
- The Monaco editor is uncontrolled. Each keystroke sets `realtimeConfigInput`
  in `src/features/configurations`, which renders nothing. `configInput` and the
  saved configuration follow after a 500 ms debounce, and editor blur flushes
  pending edits. **Share**, **Archive**, **Generate**, the `Ctrl+Enter` or
  `Cmd+Enter` shortcut, and the single-file YAML download read `realtimeConfigInput`. A
  component reads it with `useLatestConfigInput()`. Inside Monaco, the shortcut
  reads `editor.getValue()` and flushes immediately.
- After downloads, `src/features/downloads/DownloadRow.tsx` revokes blob URLs and removes
  temporary anchors. `src/features/injections/InjectionRow.tsx` revokes its blob URLs on
  content change or unmount. `src/features/preview/StlPreview.tsx` disposes replaced
  geometries on update or unmount.
