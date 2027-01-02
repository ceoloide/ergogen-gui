# Diagnostics

When the app reports an error, it gives the error a code from
`src/shared/diagnostics/catalog.ts`. The code says what failed and whether the app or
the input of the user is at fault. This page lists each code and how to add one.
Agents repair an error with the
[diagnostics skill](../.agents/skills/ergogen-gui-diagnostics/SKILL.md).

## Console output

`trackError()` in `src/shared/analytics/analytics.ts` prints one block to the console for
each error that it reports, whether or not **Send Usage Metrics** is on:

```text
GENERATION_WORKER_FAILED: The generation worker failed to load or threw an uncaught error.
Error: Worker crash
Location: ergogen_worker
Fix: Reload the page. If the error comes back, report it with this console output.
Docs: https://github.com/ceoloide/ergogen-gui/blob/main/docs/diagnostics.md#generation_worker_failed
Agents: .agents/skills/ergogen-gui-diagnostics/SKILL.md#generation_worker_failed
```

1. The code and the message of its catalog entry.
2. The message of the error itself, or of the `cause` of a `DiagnosticError`.
   The block leaves this line out when it repeats the catalog message.
3. The location, which names the place in the app that reported the error.
4. The fix from the catalog entry.
5. The section of this page for the code.
6. The section of the diagnostics skill for the code. The anchor is the code in
   lowercase, which is the anchor that GitHub gives the code's heading.

## Analytics parameters

With **Send Usage Metrics** on, `trackError()` sends an `exception` event with
these parameters:

| Parameter        | Value                                                                                                 |
| ---------------- | ----------------------------------------------------------------------------------------------------- |
| `description`    | The location and the code, such as `[ergogen_worker] GENERATION_WORKER_FAILED`.                       |
| `fatal`          | Whether the error stopped a part of the app.                                                          |
| `error_stack`    | The stack frames of an `Error`, without its name and message, cut to 100 characters.                  |
| `error_code`     | A code of the catalog, or `UNCLASSIFIED`.                                                             |
| `error_kind`     | `app` or `config`, as [Kinds](#kinds) describes.                                                      |
| `error_location` | A name from `DiagnosticLocation` in `src/shared/diagnostics/diagnostic.ts`, such as `ergogen_worker`. |

No parameter holds the message of the error. A message can repeat names and
values from a configuration, a file, or a library, and only the console block
above shows it. The types allow only fixed values for `description`,
`error_code`, `error_kind`, and `error_location`, so none of them can hold
configuration text, a share link, a URL, or a file path. `error_stack` keeps
only the lines in the form of a stack frame, after the name and the message
that V8 puts at the start of a stack. `scripts/ga/ga-config.mjs` registers each
parameter on the GA4 property.

The `generation_failed` event sends `error_code` and `error_kind`, and no
message. `bulk_download_failed` sends a `failure_reason` from the fixed list in
`src/features/downloads/BulkDownloadDialog.tsx`, `all_configs_failed` or `export_threw`,
and the `error_code` of a `DiagnosticError`.

## Kinds

- `app`: a defect of the app, or a limit of the browser that it runs in.
- `config`: an error in what the user gives the app. This is a configuration, a
  custom footprint or template, or the share link, file, or repository that
  holds them.

## How an error gets its code

`trackError(error, fatal, location, fallbackCode)` picks the first of these:

1. The `code` of a `DiagnosticError`, which app code throws with a code of the
   catalog. Its message is the catalog message.
2. `fallbackCode`, which the place that reports the error passes when it knows
   what failed.
3. `UNCLASSIFIED`.

A code that the catalog lacks fails `pnpm typecheck`, and so does a code typed
as a plain `string`.

A worker cannot send a `DiagnosticError` to the main thread. The structured
clone of `postMessage` keeps the message and drops the class and its `code`.
A worker that posts an error message must send the code as a separate field of
that message. `src/features/generation/ergogen.worker.ts` sends it in the `code` field of
each error message, and `src/features/generation/generationStore.ts`, the share dialog, and the bulk download
pass that field to `trackError()`. For a worker that does not start, the handler
of the `error` event on the `Worker` object passes the code.

These have no code, because the app works as intended or recovers: a warning, a
message about a form field such as an empty name, a cancelled load, and a
request that the app repeats in another way.

## Add a code

1. Add an entry to `diagnosticCatalog` in `src/shared/diagnostics/catalog.ts`, with the
   code in capital letters and underscores, its `kind`, a `message` without user
   data, and a `fix`.
2. Add a section for the code to this page, under [Codes](#codes).
3. Add a section for the code to the
   [diagnostics skill](../.agents/skills/ergogen-gui-diagnostics/SKILL.md).
4. Throw `new DiagnosticError(code)` where the app raises the error, or pass the
   code to `trackError()` where the app reports it.
5. Run `pnpm exec vitest run tests/diagnostics-docs.test.ts`. It fails when a
   code has no section in either file, or when a section names a code that the
   catalog lacks.

## Codes

### `GENERATION_WORKER_FAILED`

Kind `app`. Location `ergogen_worker`, `share_dialog`, or `bulk_download`.

The browser could not load the generation worker, or the worker threw while it
loaded its modules. Generation stops, and the app shows the error. An `Error`
line of `Worker crash` means that the browser gave no message, which is usual
when the worker file fails to load.

Reload the page. If the error comes back, report it with the console output.

### `GENERATION_WORKER_TIMEOUT`

Kind `app`. Location `bulk_download`.

A configuration of **Download All** did not generate within 30 seconds. Its
folder in the archive holds `error.txt` instead of the outputs.

Generate the configuration alone in the editor. If it finishes there, download
fewer configurations at once.

### `STL_WORKER_FAILED`

Kind `app`. Location `jscad_worker` or `bulk_download`.

The browser could not load the STL conversion worker, or the worker threw while
it loaded OpenJSCAD. The app cannot convert cases to STL.

Reload the page. If the error comes back, turn off **STL Preview** in the
settings and report the error with the console output.

### `STL_CONVERSION_FAILED`

Kind `app`. Location `jscad_worker` or `bulk_download`.

The STL conversion worker started, but it could not convert a case. The app
keeps the JSCAD output of the case and has no STL for it. When one case of
several fails, the worker prints the block itself and sends nothing to
analytics, and the other cases still convert.

Check that the case has a closed outline and an extrusion. If it does, report
the error with the console output.

### `STL_PREVIEW_FAILED`

Kind `app`. Location `canvas_renderer`.

The 3D preview of a case threw while it rendered, or it could not read the STL
of the case. A browser without WebGL can cause this error. The preview shows the
error message instead of the model, or stays empty for an STL that it cannot
read.

Check that the browser has WebGL turned on. If the error comes back, turn off
**STL Preview** in the settings and report the error with the console output.

### `CONFIG_INVALID`

Kind `config`. Location `ergogen_worker`, `share_dialog`, or `bulk_download`.
Also in the event `generation_failed`.

Ergogen threw while it generated the configuration. The configuration is at
fault, for example with invalid YAML, a field of the wrong type, a reference to
an outline that does not exist, or a custom outline that could not be loaded.
The app shows the message of the engine under the editor. Analytics get only
the code.

Correct the configuration as the message says, then generate again.

### `INJECTION_INVALID`

Kind `config`. Location `ergogen_worker`, `share_dialog`, or `bulk_download`.
Also in the event `generation_failed`.

A custom footprint or template threw while the generation worker loaded it, or
the engine does not know its type. The app shows the message under the editor.
Analytics get only the code. A custom outline that does not load gives no code:
the app skips it with a warning that names it, and a configuration that uses it
fails with `CONFIG_INVALID`.

Correct or delete the custom footprint or template that the message names, then
generate again.

### `SHARE_LINK_INVALID`

Kind `config`. Location `share_link`.

The part of a share link after `#` does not hold a configuration that the app
can read, for example because a chat program cut the link. The app shows the
reason and opens without the shared configuration.

Copy the whole link again, or ask its sender for a new one.

### `SHARE_LINK_COPY_FAILED`

Kind `app`. Location `share_dialog`.

The browser blocked both ways in which the app copies a share link. The dialog
still shows the link.

Select the link in the dialog and copy it by hand, or allow clipboard access for
the site.

### `REPOSITORY_LOAD_FAILED`

Kind `config`. Location `repository_load`.

The app could not load a repository from GitHub, Codeberg, or Forgejo. Causes
include a wrong address, a private repository, a repository without a
configuration, a rate limit of the host, and no connection. The app shows the
reason.

Check the address, that the repository is public, and that it holds an Ergogen
configuration, then load it again.

### `LOCAL_FILE_LOAD_FAILED`

Kind `config`. Location `local_file`.

The app could not load a file that the user chose or dropped. Causes include
another file type, a file above the size limit, and an archive without a
configuration. The app shows the reason.

Choose a YAML or JSON file, or a ZIP or EKB archive that holds a configuration.

### `AUTOROUTING_BOARD_INVALID`

Kind `config`. Location `autorouter` or `bulk_download`.

The autorouter could not read the PCB, which must use the template `kicad8`, or
the extra rules in the settings. The other outputs stay.

Set the template of the PCB to `kicad8`, and correct the extra rules as the
message says.

### `AUTOROUTING_FAILED`

Kind `app`. Location `autorouter` or `bulk_download`.

The autorouter did not start, stopped, or ran out of time before it had a
result. The other outputs stay. A PCB that the autorouter routes in part gives
no error, only a warning.

Reload the page and route the PCB again, with a longer time limit in the
settings if it ran out of time. If the error comes back, report it with the
console output.

### `BULK_DOWNLOAD_FAILED`

Kind `app`. Location `bulk_download`.

**Download All** could not write the archive, so the browser saved no file. A
configuration that does not generate gives its own code instead, and the archive
holds the rest.

Download fewer configurations at once. If the error comes back, report it with
the console output.

### `CONFIG_STORAGE_FAILED`

Kind `app`. Location `config_storage`.

The app could not read the saved configurations from the browser storage, or it
could not keep the copy of a deleted configuration. Causes include storage that
is full and saved text that is not valid JSON.

Allow the site to store data, and free space if the storage is full. Do not
clear the data of the site, because that deletes the configurations.

### `SERVICE_WORKER_FAILED`

Kind `app`. Location `service_worker`.

The browser did not register the service worker. The app works, but not offline,
and it cannot announce an update.

Allow the site to store data, then reload the page. Private windows can block
service workers.

### `UNCLASSIFIED`

Kind `app`. Location `unhandled_error`, `unhandled_rejection`, or the place that
reported an error without a code.

The app caught an error that no code describes. The app counts an error that it
cannot classify as its own defect. The global listeners for uncaught errors and
unhandled promise rejections report this code, and they run only while **Send
Usage Metrics** is on.

Report the error with the console output, so that a maintainer can give it a
code.
