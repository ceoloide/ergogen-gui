---
name: ergogen-gui-diagnostics
description: Repair an error that Ergogen Web UI reports with a diagnostic code, such as GENERATION_WORKER_FAILED, from its console output or from an exception event in analytics. Use when a console line or an error_code names a code of src/shared/diagnostics/catalog.ts in ceoloide/ergogen-gui; not for defects of the Ergogen engine or of other projects.
---

# Repair a diagnostic code

The app prints a block for each error that it reports. The last line of the
block names the section of this file for the code. The
[diagnostics page](../../../docs/diagnostics.md) explains the console output,
the analytics parameters, and how to add a code.

## Work through a code

1. Read the `Error` line of the block. It holds the message of the error itself,
   and it is missing when that message is the catalog message.
2. Read the `Location` line. It names the place in the app that reported the
   error. The section of the code names the file.
3. Reproduce the error with the steps in the section of the code.
4. Fix the cause where the error starts, not where the app reports it.
5. Run the checks that `AGENTS.md` asks for, and reproduce the error again to
   see that it is gone.

## `GENERATION_WORKER_FAILED`

`startWorker` in `src/features/generation/generationStore.ts` reports this code from
the `error` event of the `Worker` that `createErgogenWorker` in
`src/features/generation/workerFactory.ts` creates. The browser fires that event in two
cases:

- The worker script fails to load. Causes include a network error, an HTTP 404
  for a hashed worker file that a deploy replaced, and a wrong MIME type. The
  `Error` line is then `Worker crash`, because the event has no message.
- A module of the worker throws while it evaluates, before
  `src/features/generation/ergogen.worker.ts` sets `self.onerror`. The modules are the
  Ergogen engine and `src/features/generation/injectionEvaluator.ts`. Direct `window` and
  `document` reads inside `src/**/*.worker.ts` are blocked by ESLint
  (`no-restricted-globals`), so check imported modules and engine code.

The worker catches the errors of a generation itself and posts them as messages,
so they never reach this code.

To reproduce the error in Playwright, create the browser context with
`serviceWorkers: 'block'`, so that the service worker cannot answer the request
from its cache. Answer the request for the worker script with a module that
throws. Then load the app and read the console:

```ts
await page.route(/ergogen\.worker/, (route) =>
  route.fulfill({
    contentType: 'text/javascript',
    body: 'throw new Error("forced");',
  })
);
```

Answer with `route.abort()` instead to reproduce a load failure. To find the
cause, read the request for the worker in the network log of the browser, and
check that `pnpm build` writes the worker file to `dist/assets`.

## `GENERATION_WORKER_TIMEOUT`

`compileConfigAbortable` in `src/features/downloads/bulkExport.ts` rejects with this code
when a generation of **Download All** takes longer than `WORKER_TIMEOUT_MS`. The
editor has no such limit. The `Error` line names the configuration.

To reproduce the error, download a configuration whose generation is slow, or
lower `WORKER_TIMEOUT_MS` in a local change. If the configuration finishes in the
editor within that time, look at how many workers `exportConfigsProgressively`
runs at once.

## `STL_WORKER_FAILED`

`startJscadWorker` in `src/features/generation/generationStore.ts` reports this code
from the `error` event of the `Worker` that `createJscadWorker` in
`src/features/generation/workerFactory.ts` creates. The causes are the same as for
[`GENERATION_WORKER_FAILED`](#generation_worker_failed). The module that can
throw while it evaluates is `public/dependencies/openjscad.js`, which
`src/features/generation/jscad.worker.ts` imports through `src/features/generation/openjscad.ts`.

The worker catches a missing OpenJSCAD convert function and a failed conversion
itself. Those give [`STL_CONVERSION_FAILED`](#stl_conversion_failed).

To reproduce the error, route the request for `jscad.worker` the same way as for
the generation worker, then load a configuration that has a case.

## `STL_CONVERSION_FAILED`

This code has three sources:

- `src/features/generation/jscad.worker.ts` posts an `error` message when OpenJSCAD has no
  convert function or the whole batch fails. `convertCases` in
  `src/features/generation/generationStore.ts` and `compileJscadToStlAbortable` in
  `src/features/downloads/bulkExport.ts` report it. The second also reports a conversion
  that takes longer than `WORKER_TIMEOUT_MS`.
- The worker prints the block itself when one case fails and converts the other
  cases. The `Error` line starts with `Failed to convert case` and names the
  case.
- `convertCases` also reports a request that the browser cannot send to the
  worker, such as when it cannot copy one of the values.

To reproduce the error, generate the case with **STL Preview** on. Then download
its `.jscad` output and run it in OpenJSCAD to see whether the source or the
conversion is wrong.

## `STL_PREVIEW_FAILED`

`CanvasErrorBoundary` in `src/features/preview/StlPreview.tsx` reports this code for an
error that the 3D preview throws while it renders. The `Canvas error:` line
above the block holds the React component stack. The causes include a browser
without WebGL and a defect in `SceneContent`, `CameraController`, or
`DebugDisplay`. `SceneContent` reports the same code, without a `Canvas error:`
line, for an STL that it cannot parse or that has no vertices.

To reproduce the error, open the 3D preview of a case in a browser with WebGL
turned off, or throw from `SceneContent` in a local change.

## `CONFIG_INVALID`

`src/features/generation/ergogen.worker.ts` posts this code when `ergogen.process` throws.
`src/features/generation` shows the message under the editor and reports the code. The
share dialog and `src/features/downloads/bulkExport.ts` report it for their own
generations. The configuration is at fault, not the app, so fix
the configuration as the message says. A message that starts with
`Outline "<name>" could not be loaded:` names a custom outline that the worker
skipped, with the reason of the engine. Fix or delete that outline in **Custom
Libraries**.

If the Ergogen CLI accepts the same configuration, the app changed the input on
its way to the engine. Compare the input that the worker logs with
`<<< Ergogen worker received a message:` against the editor text. Then fix
`parseConfig` or `preparePreviewConfig` in the app.

## `INJECTION_INVALID`

`src/features/generation/ergogen.worker.ts` posts this code when `createInjectionModule` in
`src/features/generation/injectionEvaluator.ts` or `ergogen.inject` throws for a custom
footprint or template. Fix or delete the injection that the message names, in
**Custom Libraries** in the settings. An injection whose type is not
`footprint`, `outline`, or `template` always fails. A share link or a file can
hold one. A custom outline that does not load never gives this code:
`injectOutline` in the worker skips it with the warning
`Skipped outline "<name>": <reason>`, and a configuration that uses it fails
with [`CONFIG_INVALID`](#config_invalid).

## `SHARE_LINK_INVALID`

`src/app/App.tsx` reports this code when `getConfigFromHash` in
`src/features/sharing/share.ts` fails, on load and on a `hashchange` event.
`decodeConfig` logs a line that starts with `[Share]` before the block, with the step that failed.

To reproduce the error, open `/#not-a-share-link`. If a link that the app itself
made fails, compare `encodeConfig` with `decodeConfig`.

## `SHARE_LINK_COPY_FAILED`

`copyToClipboardWithFallback` in `src/features/sharing/ShareDialog.tsx` reports
this code when `navigator.clipboard.writeText` and then `document.execCommand('copy')`
both fail. The line `Failed to copy shareable URI to clipboard:` above the block
holds the first failure. A page without HTTPS has no `navigator.clipboard`.

To reproduce the error, block the clipboard permission of the site and make
`document.execCommand` return `false`.

## `REPOSITORY_LOAD_FAILED`

`src/features/repository/useConfigLoader.ts` reports this code for a repository in the page
address, and `src/features/welcome/Welcome.tsx` for one that the user enters. The errors
start in `src/features/repository/github.ts`, `src/features/repository/gitProvider.ts`,
`src/features/repository/codeberg.ts`, `src/features/repository/forgejo.ts`, and
`src/features/repository/repositoryUrl.ts`. First check the address, the rate limit, and the
visibility of the repository, which are no defect of the app.

To reproduce the error, open `/?github=owner/missing`. In a test, answer the
requests as `e2e/utils/githubMocks.ts` does, so that the test uses no quota.

## `LOCAL_FILE_LOAD_FAILED`

`src/features/welcome/Welcome.tsx` reports this code when `loadLocalFile` in
`src/features/local-files/localFiles.ts` rejects, or when no dropped file has a supported
extension. `src/features/local-files/ergogenBundleLoader.ts` reads archives and holds the size
limits.

To reproduce the error, drop a `.png` file on the Welcome page, or choose a ZIP
archive without a configuration.

## `AUTOROUTING_BOARD_INVALID`

`autorouteFailureCode` in `src/features/autorouting/autorouter.ts` gives this code to an
`AutorouteFailure` with the reason `unsupported_board` or `parse_error`.
`src/features/autorouting/routingStore.ts` and `src/features/downloads/bulkExport.ts` report it. The
board or the extra rules are at fault, so read the `Error` line. If KiCad 8
opens the board without an error, the defect is in
`@ceoloide/ergogen-autorouter`.

To reproduce the error, route a PCB with the template `kicad5`, or enter extra
rules that are not JSON in the settings.

## `AUTOROUTING_FAILED`

`autorouteFailureCode` gives this code to every other failure: `timeout`,
`worker_crash`, `unavailable`, and `unknown`. The reason `no_nets` is a notice
and gives no code. The `autorouting_failed` event holds the reason.

- `worker_crash`: check that the chunk of `src/features/autorouting/autorouter.worker.ts`
  loads. The browser fetches it when the first routing starts, so it fails
  offline before that.
- `timeout`: the worker did not answer within the time limit plus
  `WATCHDOG_GRACE_MS`.
- `unknown`: the autorouter threw. The `Error` line holds its message.

To reproduce a crash, route the request for `autorouter.worker` as for
[`GENERATION_WORKER_FAILED`](#generation_worker_failed).

## `BULK_DOWNLOAD_FAILED`

`src/features/downloads/BulkDownloadDialog.tsx` reports this code when
`exportConfigsProgressively` in `src/features/downloads/bulkExport.ts` rejects, for example
when JSZip cannot create the archive. A configuration that fails does not reject
the export: it gives its own code at the location `bulk_download`.

To reproduce the error, make `JSZip.prototype.generateAsync` reject, as
`src/app/analyticsPrivacy.test.tsx` does.

## `CONFIG_STORAGE_FAILED`

`src/features/configurations/configsStore.ts` reports this code when it loads
the configurations, keeps a copy of a deleted one, drops old copies, or stores a
preview image. The saved configurations are in `ergogen:multi-config` and the
deleted ones in `ergogen:deleted-config`.

Before you test a fix, copy both values, because the app writes to them. To
reproduce the error, set `ergogen:multi-config` to text that is not JSON and
reload the page.

## `SERVICE_WORKER_FAILED`

`registerValidSW` in `src/features/offline/serviceWorkerRegistration.ts` reports this code when
`navigator.serviceWorker.register` rejects. Check that `service-worker.js` is
served from the base path as JavaScript, and that the browser allows service
workers for the site. Playwright with `serviceWorkers: 'block'` also gives this
code.

## `UNCLASSIFIED`

The listeners that `setupGlobalErrorTracking` in `src/shared/analytics/analytics.ts` adds
report this code for an uncaught error (`unhandled_error`) and for an unhandled
promise rejection (`unhandled_rejection`). They run only while **Send Usage
Metrics** is on. A reporter that passes no code also reports `UNCLASSIFIED`.

When a worker throws while it loads, the browser also fires that error on the
page. A `GENERATION_WORKER_FAILED` or `STL_WORKER_FAILED` block then comes with
an `UNCLASSIFIED` block that has the same `Error` line. Repair the worker code,
not the `UNCLASSIFIED` one.

1. Find where the error starts from the `Error` line and from the stack that the
   browser logs for the uncaught error.
2. Decide the kind. An error that a valid configuration cannot cause is `app`.
   An error that only wrong input of the user causes, such as a configuration or
   a share link, is `config`.
3. Add a code with the steps in
   [Add a code](../../../docs/diagnostics.md#add-a-code).
4. Throw `new DiagnosticError(code)` where the app raises the error. If the
   error comes from a library, pass the code to `trackError()` where the app
   reports it instead.
