# Generation

Part of the [Development guide](../../DEVELOPMENT.md).

Key invariants for configuration compilation and previews:

- **Mockable worker factories.** `src/features/generation/workerFactory.ts`
  (`ergogen.worker.ts`, `jscad.worker.ts`) and
  `src/features/autorouting/autorouterWorkerFactory.ts` ([Autorouter](autorouter.md))
  isolate `Worker` creation so unit tests can mock it.
- **Stale-reply & duplicate suppression.** Replies match the active generation
  by request ID (`ergogen.worker.ts`) or `configVersion` (`jscad.worker.ts`);
  late replies from older requests or other configs are dropped. Background
  preview jobs use `background-preview-<configId>` IDs so they update only their
  own saved config. Auto-generation (300 ms debounce) skips requests whose
  config, injections, points-only, and debug inputs match current or pending
  results so duplicate runs never clear a finished STL conversion.
- **Worker lifecycle & Ergogen registry trap.** Ergogen stores injected
  footprints, templates, and outlines in a module-level registry. Closing the
  settings panel therefore invalidates the session, terminates and recreates
  `ergogen.worker.ts`, and regenerates (toggling individual settings such as STL
  preview does not restart workers; auto-generation pauses while settings are
  open). If `ergogen.worker.ts` fails to start, it is terminated and left in an
  error state until the next explicit `generateNow`.
- **Untrusted injection boundary.**
  `src/features/generation/injectionEvaluator.ts` runs injection code with
  `new Function` inside the worker, providing a `require` limited to `makerjs`
  and Ergogen internals. **This is not a sandbox**: injections from share links
  or repositories execute in a same-origin worker, so only load trusted
  injections.
- **Uncontrolled Monaco input.** Keystrokes update `realtimeConfigInput` in
  `src/features/configurations` without triggering React renders; `configInput`
  and storage follow after a 500 ms debounce or blur. Actions that need the
  unflushed text (**Share**, **Archive**, **Generate**, `Ctrl/Cmd+Enter`, YAML
  download) must read `useLatestConfigInput()` (or `editor.getValue()` + flush
  inside Monaco).
- **Resource disposal.** `src/features/preview/StlPreview.tsx` disposes replaced
  Three.js geometries on update and unmount; downloads and injection rows revoke
  created blob URLs on change or unmount.
