# State machines

This document catalogs the explicit and implicit state machines in Ergogen Web
UI, their states, invariants, and transition tables. It also records invalid
states and transitions found in the codebase (including through retries and
concurrency), prioritizes confirmed bugs by impact, groups related fixes into
issues, and tracks their resolution and regression tests.

## Summary of state machines

| #   | State machine                                                                               | Kind                | Primary modules                                                                                                                                                                                                                                                                                                                                    |
| --- | ------------------------------------------------------------------------------------------- | ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | [Generation and STL pipeline](#1-generation-and-stl-pipeline)                               | Explicit + implicit | `src/features/generation/generationReducer.ts`, `src/features/generation/generationStore.ts`, `src/features/generation/generationTriggers.ts`, `src/features/generation/generationSession.ts`, `src/app/useAppLifecycle.ts`, `src/features/generation/ergogen.worker.ts`, `src/features/generation/jscad.worker.ts`                                |
| 2   | [Configuration workspace and shared preview](#2-configuration-workspace-and-shared-preview) | Explicit            | `src/features/configurations/configsReducer.ts`, `src/features/configurations/configsStore.ts`, `src/app/workspaceActions.ts`, `src/features/configurations/configStorage.ts`, `src/features/editor/ConfigEditor.tsx`, `src/app/App.tsx`, `src/features/configurations/SideNavigation.tsx`                                                         |
| 3   | [Autorouting queue, worker, and storage](#3-autorouting-queue-worker-and-storage)           | Explicit + implicit | `src/features/autorouting/routingReducer.ts`, `src/features/autorouting/routingStore.ts`, `src/app/workspaceActions.ts`, `src/features/autorouting/autorouter.ts`, `src/features/autorouting/autorouter.worker.ts`, `src/features/autorouting/autorouting.ts`, `src/features/autorouting/routedStorage.ts`, `src/features/downloads/Downloads.tsx` |
| 4   | [Injection conflict resolution](#4-injection-conflict-resolution)                           | Implicit            | `src/features/injections/useInjectionConflictResolution.ts`, `src/features/injections/ConflictResolutionDialog.tsx`, `src/app/App.tsx`, `src/app/useAppLifecycle.ts`, `src/features/welcome/Welcome.tsx`, `src/features/injections/Injections.tsx`                                                                                                 |
| 5   | [Share link intake and ShareDialog](#5-share-link-intake-and-sharedialog)                   | Explicit + implicit | `src/app/App.tsx`, `src/features/sharing/share.ts`, `src/features/sharing/ShareDialog.tsx`, `src/features/sharing/ShareVersionCompatibilityDialog.tsx`                                                                                                                                                                                             |
| 6   | [Bulk export dialog and worker pool](#6-bulk-export-dialog-and-worker-pool)                 | Implicit            | `src/features/downloads/BulkDownloadDialog.tsx`, `src/features/downloads/bulkExport.ts`                                                                                                                                                                                                                                                            |
| 7   | [Repository and local file import](#7-repository-and-local-file-import)                     | Implicit            | `src/features/repository/useConfigLoader.ts`, `src/features/welcome/Welcome.tsx`, `src/features/repository/gitProvider.ts`                                                                                                                                                                                                                         |
| 8   | [Service worker update and PWA install](#8-service-worker-update-and-pwa-install)           | Explicit + implicit | `src/features/offline/serviceWorkerRegistration.ts`, `src/service-worker.ts`, `src/app/App.tsx`, `src/features/offline/useServiceWorkerUpdate.ts`, `src/features/offline/usePwaInstallPrompt.ts`                                                                                                                                                   |
| 9   | [Analytics consent and debounced lineage](#9-analytics-consent-and-debounced-lineage)       | Implicit            | `src/shared/analytics/analytics.ts`, `src/features/generation/generationAnalytics.ts`                                                                                                                                                                                                                                                              |
| 10  | [Interactive UI sub-machines](#10-interactive-ui-sub-machines)                              | Implicit            | `src/features/autorouting/AutoroutingSettingsPanel.tsx`, `src/shared/ui/ResizablePanel.tsx`, `src/features/configurations/SideNavigation.tsx`, `src/app/Header.tsx`, `src/features/downloads/InfoPopover.tsx`, `src/app/Ergogen.tsx`                                                                                                               |

---

## 1. Generation and STL pipeline

### 1.1 States

- **Session state (`GenerationState` in `src/features/generation/generationReducer.ts`, held by `src/features/generation/generationStore.ts`)**:
  - `Idle`: `active === null`, `settledVersion === null`, `settledRequestKey === null`.
  - `ErgogenRunning`: `active !== null` (`version`, `targetConfigId`, `requestKey`, `isManual`), `settledVersion === null`, `settledRequestKey === null`.
  - `ErgogenSettled`: `active === null`, `settledVersion === version`, `settledRequestKey === requestKey`.
- **UI and worker overlay (`GenerationState`, `src/app/useAppLifecycle.ts`, `src/app/Ergogen.tsx`)**:
  - `isWorkerReady`: whether `generationStore.ts` has a client of a live Ergogen worker.
  - `progress` (`none`, `generating`, or `converting`): two selectors of `generationReducer.ts` read it. `isGenerating` is `progress !== 'none'`, which drives `<LoadingBar />` and disables archive export. `isConverting`, named `isJscadConverting` below, is `progress === 'converting'`, an in-flight `batch_jscad_to_stl` conversion for `settledVersion`. `Welcome` also sets `isGenerating` while it loads a file.
  - `processInput`: 300 ms debounced auto-generation timer (`src/features/generation/generationStore.ts`). `generateNow`, `clearGeneration`, and `disconnectGeneration` cancel it.
  - `inputs` in `src/features/generation/generationStore.ts`: the configuration, the injections, the settings, and the panel state of the last `updateGenerationInputs`, which one effect in `src/app/useAppLifecycle.ts` calls after each change. `generationTriggers` in `src/features/generation/generationTriggers.ts` is a pure function that compares them with the new ones, and returns what to do.
  - `loadGenerationConfigId`: active configuration ID started by the load-time generation (`src/features/generation/generationStore.ts`), so the v1/legacy background preview pass (`drawMissingImages` in `src/features/generation/generationStore.ts`) skips it.
  - Background preview requests: `requestId = "background-preview-<configId>"`, bypassing active session tracking and updating only `configs[configId].previewSvg`.
  - Preview tracking (`lastTrackedPreviewRef` in `src/app/Ergogen.tsx:224-239`): remembers the last `${resolvedPreview.key}|${resolvedPreview.extension}` while `Boolean(results)` is true so `preview_loaded` fires whenever the resolved preview differs from the last tracked one (not on regeneration of the same preview), and resets to `null` when `results` is cleared.

### 1.2 Invariants

- **G-1 (Single active generation)**: At most one generation is `active`, and a new one cancels the request of the last. An answer for any other generation is stale and changes nothing.
- **G-2 (JSCAD correlation)**: A JSCAD reply is accepted only when `active === null && settledVersion !== null && response.configVersion === settledVersion`.
- **G-3 (Flag consistency)**: `isJscadConverting === true` implies `isGenerating === true` and an in-flight `batch_jscad_to_stl` request for `settledVersion`, and when `isGenerating === false`, `isJscadConverting` must also be `false`.
- **G-4 (Worker crash recovery)**: A fatal main-thread worker error (`onerror` of the Ergogen or the JSCAD worker) must terminate/clear the dead worker, settle active UI loading flags to `false`, and allow the next explicit generation to spawn a fresh worker. Worker-side `self.onerror` posts an error reply without terminating the worker.
- **G-5 (Settings pause and reset)**: While `showSettings === true` (in `src/shared/panels/panelStore.ts`) or `autoGen === false`, no debounced auto-generation may fire. Closing settings invalidates the session, recreates `ergogenWorker`, and regenerates.
- **G-6 (Preview SVG ownership)**: An active generation may update a stored `previewSvg` only when it started for a saved configuration (`!isPreview && activeConfigId !== null`), and only that configuration's. A background preview request (`G-T8`) updates only the configuration that it names, in every workspace state.

### 1.3 Transition table

| ID    | Current state                          | Event                                                                                                                                                                    | Guard                                                                                                                                            | Next state                                    | Side effects                                                                                                                                                                                                                      | Code                                                                                                                                                     |
| ----- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| G-T1  | `Idle` (initial load)                  | `generateOnLoad` (the app opens, or `isConfigLoading` ends)                                                                                                              | `generatesOnLoad` (`!hashError && !repositoryParameter(search)`) and `Boolean(configInput)`                                                      | `ErgogenRunning`                              | Record `loadGenerationConfigId = getConfigs().activeConfigId` (skipped by v1/legacy background preview pass, which upgrades storage to version 2), call `generateNow(configInput, injectionInput, { pointsonly: false })`         | `src/features/generation/generationTriggers.ts`, `src/features/generation/generationStore.ts` (`updateGenerationInputs`)                                 |
| G-T2  | Any                                    | `processInput` (debounced 300 ms)                                                                                                                                        | `autoGen && !showSettings && isWorkerReady && !shouldSkipRequest`                                                                                | `ErgogenRunning`                              | `start` (`progress = 'generating'`), post `generate`                                                                                                                                                                              | `src/features/generation/generationTriggers.ts` (`schedule`, `cancel`), `src/features/generation/generationStore.ts` (`processInput`, `startGeneration`) |
| G-T3  | `ErgogenRunning` or `ErgogenSettled`   | `processInput` (debounced 300 ms)                                                                                                                                        | `isWorkerReady && shouldSkipRequest(..., true, fullRequestKey)`                                                                                  | Unchanged                                     | Drop duplicate or superseded (`pointsonly: true` under full) request; no worker message posted                                                                                                                                    | `src/features/generation/generationStore.ts` (`startGeneration`), `src/features/generation/generationSession.ts` (`shouldSkipRequest`)                   |
| G-T4  | Any                                    | `generateNow`                                                                                                                                                            | `targetInput` non-empty                                                                                                                          | `ErgogenRunning`                              | Cancel `processInput`, start the Ergogen worker if none runs, `start` (`progress = 'generating'`), post `generate`                                                                                                                | `src/features/generation/generationStore.ts` (`generateNow`, `startGeneration`)                                                                          |
| G-T5  | `ErgogenRunning`                       | Worker `success` (matching `requestId`)                                                                                                                                  | `stlPreview && hasCases && jscadWorker`                                                                                                          | `ErgogenSettled` + `isJscadConverting = true` | `succeed` (`results`, `resultsVersion++`), update `config.previewSvg` (saved config), `convert` (`progress = 'converting'`), post `batch_jscad_to_stl(configVersion)`                                                             | `src/features/generation/generationStore.ts` (`handleAnswer`, `convertCases`)                                                                            |
| G-T6  | `ErgogenRunning`                       | Worker `success` (matching `requestId`)                                                                                                                                  | No STL conversion needed                                                                                                                         | `ErgogenSettled`                              | `succeed` (`results`, `resultsVersion++`, `progress = 'none'`), update `config.previewSvg` (saved config)                                                                                                                         | `src/features/generation/generationStore.ts` (`handleAnswer`)                                                                                            |
| G-T7  | `ErgogenRunning`                       | Worker `error` (matching `requestId`)                                                                                                                                    | —                                                                                                                                                | `Idle`                                        | `fail` (`progress = 'none'`, leaves `results` unchanged), `trackError`, show the error, queue `generation_failed`                                                                                                                 | `src/features/generation/generationStore.ts` (`handleAnswer`), `src/features/generation/generationAnalytics.ts` (`reportFailed`)                         |
| G-T8  | Any                                    | Worker `success`/`error` (`background-preview-*`)                                                                                                                        | —                                                                                                                                                | Unchanged                                     | Update matching `config.previewSvg` (on success)                                                                                                                                                                                  | `src/features/generation/generationStore.ts` (`drawMissingImages`)                                                                                       |
| G-T9  | Any                                    | Worker `success`/`error` (non-matching `requestId`)                                                                                                                      | —                                                                                                                                                | Unchanged                                     | Drop (`stale`)                                                                                                                                                                                                                    | `src/features/generation/workerClient.ts`, `src/features/generation/generationReducer.ts` (`succeed`, `fail`)                                            |
| G-T10 | `ErgogenSettled` (`isJscadConverting`) | JSCAD `success` (matching `configVersion`)                                                                                                                               | `isActiveJscadVersion`                                                                                                                           | `ErgogenSettled`                              | `converted` (`results` with STL buffers, `resultsVersion++`, `progress = 'none'`)                                                                                                                                                 | `src/features/generation/generationStore.ts` (`convertCases`)                                                                                            |
| G-T11 | `ErgogenSettled` (`isJscadConverting`) | JSCAD `error` (matching `configVersion`), or the request cannot be sent                                                                                                  | `isActiveJscadVersion`                                                                                                                           | `ErgogenSettled`                              | `converted` without results (`progress = 'none'`), `trackError`                                                                                                                                                                   | `src/features/generation/generationStore.ts` (`convertCases`)                                                                                            |
| G-T12 | Any                                    | `onerror` of the Ergogen worker                                                                                                                                          | —                                                                                                                                                | `Idle` (`isWorkerReady = false`)              | Dispose the client, cancel the pending request, `workerFailed` (`progress = 'none'`), show the error, `trackError`                                                                                                                | `src/features/generation/generationStore.ts` (`startWorker`)                                                                                             |
| G-T13 | Any                                    | `onerror` of the JSCAD worker                                                                                                                                            | —                                                                                                                                                | Session unchanged (`jscadClient = null`)      | Dispose the client, `converterFailed` (`progress = 'none'`, also while Ergogen runs), `trackError`; the next conversion starts another worker                                                                                     | `src/features/generation/generationStore.ts` (`startJscadWorker`)                                                                                        |
| G-T14 | Any                                    | `clearResults` (`selectConfig`, `createNewConfig`, `duplicateConfig`, `loadPreview`, or `deleteConfig` when deleting the active or last config outside a shared preview) | —                                                                                                                                                | `Idle`                                        | Cancel `processInput`, `clear` (`results = null`, `progress = 'none'`), `resetRouting()`                                                                                                                                          | `src/app/workspaceActions.ts` (`clearResults`), `src/features/generation/generationStore.ts` (`clearGeneration`)                                         |
| G-T15 | Any (`showSettings: true -> false`)    | `restart` (the settings close)                                                                                                                                           | `before.showSettings && !now.showSettings`                                                                                                       | `ErgogenRunning` (if non-empty) or `Idle`     | `cancel` (`progress = 'none'`), replace the Ergogen worker once (the JSCAD worker stays), then `generateNow(..., { pointsonly: !autoGen3D })` if non-empty                                                                        | `src/features/generation/generationTriggers.ts`, `src/features/generation/generationStore.ts` (`updateGenerationInputs`)                                 |
| G-T16 | Any                                    | Preview tracking effect (`results` / preview)                                                                                                                            | `!hasResults` (reset), or `hasResults && resolvedPreview.key && resolvedPreview.extension && lastTrackedPreviewRef.current !== previewId` (emit) | Unchanged (`lastTrackedPreviewRef` updated)   | Emit `trackEvent('preview_loaded', { preview_type, preview_kind })` whenever `previewId` differs from `lastTrackedPreviewRef`; skip same-preview regenerations; reset `lastTrackedPreviewRef = null` when `!hasResults` (`G-T14`) | `src/app/Ergogen.tsx:224-239`                                                                                                                            |

### 1.4 Characterization test mapping (R21-06)

Each characterization test in `src/app/generationLifecycle.test.tsx` covers a transition in the table above:

| Test (`src/app/generationLifecycle.test.tsx`)                                                      | Transition | What it verifies                                                                                                                                                              |
| -------------------------------------------------------------------------------------------------- | ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `:150` `generates the active configuration once when it loads storage that an older version saved` | `G-T1`     | Load-time generation posts a single `ergogen-generate-*` request; v1 storage upgrade skips background preview for the active config and `G-T3` skips duplicate auto-gen       |
| `:161` `skips an auto-generation identical to the request a repository link started`               | `G-T3`     | After a `?github=...` load starts `generateNow` (`G-T4`), the follow-up debounced `processInput` is dropped by `shouldSkipRequest`                                            |
| `:191` `resets the outputs when another configuration is selected, even if it fails to compile`    | `G-T14`    | `selectConfig` calls `clearResults` (`setRawResults(null)`), and a subsequent worker `error` (`G-T7`) leaves the UI showing `No outputs`                                      |
| `:205` `discards a response to a request older than the current one`                               | `G-T9`     | A late worker `success` for a superseded `requestId` is classified `stale` and dropped without overwriting the active config's outputs                                        |
| `:218` `recreates the Ergogen worker once when the settings close, not when a setting changes`     | `G-T15`    | Changing a setting while `showSettings === true` does not recreate workers; closing settings recreates `ergogenWorker` once and runs `generateNow`                            |
| `:239` `tracks preview_loaded once per loaded configuration, not per generation`                   | `G-T16`    | Manual regeneration (`G-T4`) of the same preview does not re-emit `preview_loaded`; switching configs (`G-T14`) resets `lastTrackedPreviewRef` so the next config tracks once |

---

## 2. Configuration workspace and shared preview

### 2.1 States

- `Empty`: `activeConfigId === null`, `isPreview === false`, `configInput === ''`. Route `/` redirects to `/new` unless `sharedConfigUndecided` is true.
- `SavedConfig`: `activeConfigId !== null` (points to an entry in `configs`), `isPreview === false`, `previewConfig === null`.
- `SharedPreview`: `isPreview === true`, `previewConfig !== null`. Edits are held in memory until saved (`savePreviewConfig`) or modified (`setConfigInput` with `newVal !== previewConfig`), which promotes the preview to a new `SavedConfig` (`Shared Config N`).
- **Store**: `ConfigsState` in `src/features/configurations/configsReducer.ts` is one object with `configs`, `activeConfigId`, `isPreview`, `previewConfig`, `configInput`, `realtimeConfigInput`, and `documentVersion`. `src/features/configurations/configsStore.ts` holds it outside React. `ConfigEditor` adds its 500 ms `debouncedSetConfigInput`.

### 2.2 Invariants

- **W-1 (Coherence)**: Every transition (`loadPreview`, `selectConfig`, `createNewConfig`, `duplicateConfig`, `deleteConfig`, `setConfigInput`, `savePreviewConfig`) replaces the whole state before it returns, so immediate follow-up calls (`generateNow`, `savePreviewConfig`, `renameConfig`), which read `getConfigs()`, never read stale values from the previous config.
- **W-2 (Preview isolation)**: While `isPreview === true`, generating the outputs of the preview must never modify any saved config's `previewSvg` (its `targetConfigId` is `null`; a background preview request still updates the saved config that it names), `SideNavigation` must not mark a saved config active, and deleting a saved config must not destroy the active shared preview.
- **W-3 (Editor debounce scoping)**: A debounced keystroke save from `ConfigEditor` belongs only to the configuration document active when the key was pressed (`documentVersion`); switching configs, loading a new share link, or blur-on-unmount during a document switch must drop any stale debounced write so it cannot overwrite the newly active document.
- **W-4 (Storage migration idempotence)**: `migrateConfigStorage` applied to its own output returns the same container and stored keys.

### 2.3 Transition table

| Current state   | Event                                           | Guard                                     | Next state           | Side effects                                                                                                  |
| --------------- | ----------------------------------------------- | ----------------------------------------- | -------------------- | ------------------------------------------------------------------------------------------------------------- |
| Any             | `selectConfig(id)`                              | `id` exists in `configs`                  | `SavedConfig(id)`    | `resetLineage`, `clearResults`, save `activeConfigId`                                                         |
| Any             | `selectConfig(null)`                            | —                                         | `Empty`              | `resetLineage`, `clearResults`, save `activeConfigId = null`                                                  |
| Any             | `createNewConfig(text, name?)`                  | —                                         | `SavedConfig(newId)` | `resetLineage`, `clearResults`, append config, save storage                                                   |
| Any             | `duplicateConfig(id)`                           | `id` exists                               | `SavedConfig(newId)` | `resetLineage`, `clearResults`, copy config, save storage                                                     |
| `SavedConfig`   | `deleteConfig(id)`                              | `id === activeConfigId` or last config    | `Empty`              | `resetLineage`, `clearResults`, backup to `ergogen:deleted-config`, delete routed PCBs                        |
| `SavedConfig`   | `deleteConfig(id)`                              | `id !== activeConfigId` and others remain | `SavedConfig`        | `resetLineage`, remove from `configs`, backup, delete routed PCBs                                             |
| `SharedPreview` | `deleteConfig(id)`                              | Any saved `id`                            | `SharedPreview`      | Remove from `configs`, update stored `activeConfigId` if needed, backup, delete routed PCBs; preserve preview |
| Any             | `loadPreview(text)`                             | —                                         | `SharedPreview`      | `resetLineage`, `clearResults`, set `isPreview = true` (do not touch `localStorage`)                          |
| `SharedPreview` | `savePreviewConfig()` or `setConfigInput(diff)` | `diff !== previewConfig`                  | `SavedConfig(newId)` | Create `Shared Config N`, persist config and in-memory `routedPcbs` under `newId`                             |
| `Empty`         | `setConfigInput(text)`                          | `text !== prev`                           | `SavedConfig(newId)` | Create `Untitled N`, save storage                                                                             |
| `SavedConfig`   | `setConfigInput(text)`                          | `text !== prev`                           | `SavedConfig`        | Update `config` and `updatedAt`, save storage                                                                 |

---

## 3. Autorouting queue, worker, and storage

### 3.1 States

- **Per-job (`RoutingJob.state`)**: `queued` → `routing` → removed (`complete`, `partial`, `no_nets`, `failed`, or `cancelled`).
- **State (`src/features/autorouting/routingReducer.ts`)**: `routedPcbs`, `routingJobs`, FIFO `queue`, monotonic `epoch`.
- **Queue runner (`src/features/autorouting/routingStore.ts`)**: `queueEpoch` (the epoch whose queue runs, or `undefined`), `runningJob` (the `AbortController` of the job that routes), `storedBoards` (the last read of storage).
- **Single-flight worker (`createAutorouter` in `src/features/autorouting/autorouter.ts`)**: `Idle (activeJob === undefined)` ↔ `Running (activeJob = AbortController)`, with fresh worker per board and watchdog timeout (`timeLimitSeconds * 1000 + 20_000 ms`).
- **Per-board freshness (`routedFreshness` in `src/features/autorouting/autorouting.ts`)**: `fresh` | `stale` | `orphaned`.
- **Eligibility (`autorouteEligibility`)**: `eligible` (KiCad >= `20240108`, not `_`-prefixed, not `_routed`-suffixed, not already a routed board) | `unsupported` | `none`.
- **IndexedDB (`src/features/autorouting/routedStorage.ts`)**: database `ergogen:routed-pcbs` store `byConfig`, 3 s transaction timeout.

### 3.2 Invariants

- **A-1 (Single-flight routing)**: At most one board routes in `createAutorouter` at any time; `finish()` terminates the worker and clears `activeJob` synchronously on settle or abort.
- **A-2 (Epoch isolation)**: Any job of an earlier `epoch`, or whose `AbortController` is aborted, must not change `routedPcbs`, `routingJobs`, the `routingWarning` notifications, or the queue of the current epoch. A reset aborts the running job.
- **A-3 (One routed entry per source board)**: `routedPcbs` holds at most one `RoutedEntry` for any given `sourceName`, even if a job starts while IndexedDB hydration is still in flight.
- **A-4 (Serialized storage writes)**: Successive `saveRoutedPcbs` and `deleteConfigRoutedPcbs` calls must commit in call order so an earlier save cannot overwrite a later save or resurrect a deleted record, while storage reads remain bounded to a single 3 s timeout.
- **A-5 (Preview storage isolation)**: While `isPreview === true`, routed boards stay only in memory and never read or write IndexedDB until saved/edited into a `SavedConfig`.

### 3.3 Transition table

| Current state                      | Event                                                                                   | Guard                                       | Next state                        | Side effects                                                                                                                  |
| ---------------------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------- | --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `autorouting = true`, `!isPreview` | `loadStoredBoards` (mount, `resetRouting`, `setAutorouting(true)`)                      | `routedPcbs` empty                          | Hydrating (`storedBoards`)        | `loadRoutedPcbs(activeConfigId)`; apply if epoch/config/`routedPcbs` unchanged                                                |
| Board `eligible`                   | `startAutoroute(sourceName, rawPcbs)`                                                   | `autorouting`, not already queued/routing   | Job `queued`                      | Compute `routedName`, clear notice, push to queue, start `runQueue`                                                           |
| Job `queued`                       | Queue shifts `routedName`                                                               | `epoch` is current, no job `routing`        | Job `routing`                     | Register `AbortController`, call `autorouter.routePcb`                                                                        |
| Job `routing`                      | Worker `progress`                                                                       | Not aborted, and visible fields changed     | Job `routing` (updated)           | Update progress label fields                                                                                                  |
| Job `routing`                      | Worker `success` (`pcb !== sourcePcb`)                                                  | Not aborted (after awaiting `storedBoards`) | Job removed, `RoutedEntry` stored | Deduplicate by `sourceName`, update `routedPcbs`, save to IDB, set partial notice if `partial`, track `autorouting_completed` |
| Job `routing`                      | Worker `success` (`pcb === sourcePcb`) or `no_nets`                                     | Not aborted                                 | Job removed                       | Show `noConnectionsNotice`; `no_nets` also tracks `autorouting_failed`                                                        |
| Job `routing`                      | Worker error / timeout / crash                                                          | Not aborted                                 | Job removed                       | Show `failedRoutingNotice`, track `autorouting_failed`                                                                        |
| Job `queued` or `routing`          | `cancelAutoroute(routedName)`                                                           | `autorouting`                               | Job removed                       | Remove from queue, abort controller (terminates worker), keep any existing `RoutedEntry`                                      |
| Any                                | `resetRouting` (`clearResults`, `setAutorouting(false)`), `disconnectRouting` (unmount) | —                                           | Empty, `epoch++`                  | Clear queue/jobs/entries/notices, abort `runningJob`; `resetRouting` then calls `loadStoredBoards`                            |

---

## 4. Injection conflict resolution

### 4.1 States

- `Idle`: `conflictQueue === []`, `pendingInjections === null`, `pendingConfig === null`, `pendingInjectionsAtConflict === null`.
- `Resolving`: `conflictQueue.length > 0`, `currentConflict === { name, type }` derived from `conflictQueue[0]`.
- Four separate hook instances exist in the app:
  1. `AppContent` (`src/app/App.tsx`): share link imports.
  2. `AppLifecycle` (`src/app/App.tsx`), through `useAppLifecycle` (`src/app/useAppLifecycle.ts`): URL query repository imports (`useConfigLoader`).
  3. `Welcome` (`src/features/welcome/Welcome.tsx`): interactive repository / local file / drag-and-drop imports.
  4. `Injections` (`src/features/injections/Injections.tsx`): manual file/folder uploads in Settings.

### 4.2 Invariants

- **C-1 (Non-empty/empty config safety)**: `pendingConfig` being `""` (empty string) is a valid state (e.g., uploading injections when no config is loaded or importing an empty config); resolution must guard on `pendingConfig === null`, never `!pendingConfig`.
- **C-2 (No premature commit)**: Importing a config with injections must not create/persist a saved configuration until conflicts are resolved (or none exist); cancelling leaves `configs` and `injectionInput` untouched.
- **C-3 (No re-entrant resolution)**: Clearing `conflictQueue` and pending state must happen synchronously before awaiting `generateNow` / `onComplete`, preventing double-clicks from executing two merges/generations.
- **C-4 (No post-generate invalidation)**: `onComplete` must not call `clearResults()` or `loadPreview()` after `generateNow` has already started the generation session.

### 4.3 Transition table

| Current state | Event                                                  | Guard                                                                              | Next state           | Side effects                                                                                                                               |
| ------------- | ------------------------------------------------------ | ---------------------------------------------------------------------------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `Idle`        | `processInjectionsWithConflictResolution(new, cfg)`    | No valid injections or no conflicts (or `resolution` given)                        | `Idle`               | Merge, `setInjectionInput`, `setConfigInput`, `await generateNow`, `await onComplete`                                                      |
| `Idle`        | `processInjectionsWithConflictResolution(new, cfg)`    | `conflicts.length > 0 && !resolution`                                              | `Resolving`          | Populate `conflictQueue`, `pendingInjections`, `pendingConfig`, `pendingInjectionsAtConflict`; track `conflict_encountered`                |
| `Resolving`   | `handleConflictResolution(action, applyToAll = true)`  | `pendingInjections !== null && pendingConfig !== null && conflictQueue.length > 0` | `Idle`               | Clear queue/pending synchronously, merge all with `action`, `setInjectionInput`, `setConfigInput`, `await generateNow`, `await onComplete` |
| `Resolving`   | `handleConflictResolution(action, applyToAll = false)` | `conflictQueue.length > 1`                                                         | `Resolving` (popped) | Apply `action` to head conflict, update `updatedBase`/`updatedNew`, advance queue                                                          |
| `Resolving`   | `handleConflictResolution(action, applyToAll = false)` | `conflictQueue.length === 1`                                                       | `Idle`               | Clear queue/pending synchronously, final merge, `setInjectionInput`, `setConfigInput`, `await generateNow`, `await onComplete`             |
| `Resolving`   | `handleConflictCancel()`                               | —                                                                                  | `Idle`               | Clear queue/pending, `setError('Loading cancelled by user')`, track `conflict_cancelled`                                                   |

---

## 5. Share link intake and ShareDialog

### 5.1 States

- **Incoming share link (`src/app/App.tsx`)**:
  - Module-level one-shot read (`hashHasBeenRead`, `cachedHashResult`) to survive React StrictMode remounts, plus `window` `hashchange` listener for subsequent links.
  - `PendingInitial` (`initialSharedConfigPending === true`) → `VersionConfirm` (`sharedConfigToConfirm !== null`) → `ConflictResolving` (`currentConflict !== null`) → `PreviewLoaded` / `Declined` / `Error`.
  - Route `/` holds rendering (`null`) while `sharedConfigUndecided` is true so empty browsers do not redirect to `/new`.
- **Outgoing `ShareDialog` (`src/features/sharing/ShareDialog.tsx`)**:
  - `step`: `1` (configure + worker analysis) → `2` (display and copy link).
  - Analysis sub-state: `Idle` → `Analyzing (loading = true)` → `Analyzed (hasAnalyzed = true)` | `AnalysisError (error !== null)`.
  - Clipboard sub-state: `copied: false` → `true` → `false` (2.5 s timer).

### 5.2 Invariants

- **S-1 (Hash consumed once)**: Initial hash is decoded once and cleared via `history.replaceState`; errors display a banner and do not retry on navigation.
- **S-2 (No silent generation drop)**: Accepting a compatible or confirmed share link with or without injections must complete its `generateNow(..., { pointsonly: false })` run without a subsequent `loadPreview` or points-only auto-run invalidating/downgrading the session.
- **S-3 (ShareDialog worker cleanup)**: Unmounting `ShareDialog` or turning off `includeCustom` terminates the temporary analysis worker and ignores late replies.

### 5.3 Transition table

| Current state                   | Event                          | Guard                                       | Next state                                | Side effects                                                                       |
| ------------------------------- | ------------------------------ | ------------------------------------------- | ----------------------------------------- | ---------------------------------------------------------------------------------- |
| `PendingInitial` / `hashchange` | Decoded share payload          | `!report.isCompatible`                      | `VersionConfirm`                          | Open `ShareVersionCompatibilityDialog`                                             |
| `PendingInitial` / `hashchange` | Decoded share payload          | `report.isCompatible`                       | `ConflictResolving` or `PreviewLoaded`    | `loadSharedConfig`                                                                 |
| `VersionConfirm`                | `handleAcceptShare`            | —                                           | `ConflictResolving` or `PreviewLoaded`    | Track `shared_config_accepted`, `loadSharedConfig`, clear dialog                   |
| `VersionConfirm`                | `handleCancelShare`            | —                                           | `Idle` (redirects to `/new` if no config) | Track `shared_config_declined`, clear dialog                                       |
| `ShareDialog` Step 1            | Mount / `includeCustom = true` | `safeInjections.length > 0 && !hasAnalyzed` | `Analyzing`                               | Spawn worker, post `generate(debug: true)`                                         |
| `ShareDialog` `Analyzing`       | Worker `success`               | `active`                                    | `Analyzed`                                | Extract used injections, terminate worker, `loading = false`, `hasAnalyzed = true` |
| `ShareDialog` `Analyzing`       | Worker `error` / `onerror`     | `active`                                    | `AnalysisError`                           | Set error, terminate worker, `loading = false`                                     |
| `ShareDialog` Step 1            | Click `Share`                  | `!loading`                                  | Step 2                                    | Encode URI, set `shareLink`, auto-copy to clipboard                                |

---

## 6. Bulk export dialog and worker pool

### 6.1 States

- **Dialog (`src/features/downloads/BulkDownloadDialog.tsx`)**:
  - `Closed` (`isOpen === false`)
  - `Selecting` (`isOpen === true, isGenerating === false`): user picks `selectedIds`, `onlyConfigs`, `autoroutePcbs`.
  - `Exporting` (`isOpen === true, isGenerating === true`): `abortRef`, `cancelRef` (`AbortController`), `currentProgress`, `currentName`.
- **Worker pool (`src/features/downloads/bulkExport.ts`)**:
  - `onlyConfigs === true`: sequential ZIP packaging without workers.
  - `onlyConfigs === false`: `concurrencyLimit = min(4, hardwareConcurrency || 2)` worker tasks running `compileConfigAbortable` → optional `compileJscadToStlAbortable` → optional serialized `routeOne` chain (`routingTurn`) → ZIP write → `generateAndSaveZip`.

### 6.2 Invariants

- **B-1 (Session stability while open)**: Background updates to `configs` (e.g., preview SVG generation finishing) must not reset `selectedIds`, `isGenerating`, or `abortRef` while the dialog remains open.
- **B-2 (Immediate cancellation)**: Aborting an export (via Cancel button or dialog unmount) must immediately terminate all active Ergogen, JSCAD, and autorouter workers, prevent any further ZIP generation or failure analytics (`bulk_download_failed`), and never wait for the 30 s worker timeout.
- **B-3 (Serialized autorouting)**: Across all concurrent compilation workers, at most one board routes at a time through `routingTurn`.

### 6.3 Transition table

| Current state | Event                              | Guard                  | Next state  | Side effects                                                                                                                         |
| ------------- | ---------------------------------- | ---------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `Closed`      | `isOpen` changes `false -> true`   | —                      | `Selecting` | Initialize `selectedIds` to all configs, reset progress/abort                                                                        |
| `Selecting`   | Click `Download`                   | `selectedIds.size > 0` | `Exporting` | Create `AbortController`, track `bulk_download_started`, load stored routed PCBs, call `exportConfigsProgressively`                  |
| `Exporting`   | `onProgress(current, total, name)` | `!aborted`             | `Exporting` | Update progress bar and active config names                                                                                          |
| `Exporting`   | Export completes                   | `!aborted`             | `Closed`    | Track `completed` / `partial` / `failed(all_configs_failed)`, `onClose()`                                                            |
| `Exporting`   | Export throws                      | `!aborted`             | `Closed`    | Track `bulk_download_failed(export_threw)`, `onClose()`                                                                              |
| `Exporting`   | Click `Cancel`                     | —                      | `Closed`    | Track `bulk_download_cancelled`, set `abortRef = true`, `cancelRef.abort()` (terminates all active workers immediately), `onClose()` |
| `Exporting`   | Unmount                            | —                      | `Closed`    | Set `abortRef = true`, `cancelRef.abort()` (terminates all active workers immediately)                                               |

---

## 7. Repository and local file import

### 7.1 States

- **URL loader (`src/features/repository/useConfigLoader.ts`)**: `Idle` → `Loading (isLoading = true)` → `Done` (guarded by `hasLoadedRef`, surfaces failures via `showAddressError` so subsequent generations do not erase them).
- **Welcome page (`src/features/welcome/Welcome.tsx`)**: `isLocalLoading`, `isRepoLoading`, `isDragging`, `shouldNavigate`, plus monotonic import request token.
- **Git provider fetch (`src/features/repository/gitProvider.ts`)**:
  - Direct file URL vs repository root heuristics (`config.yaml` → `config.yml` → `ergogen/config.yaml` → `ergogen/config.yml` → bounded BFS `maxDepth = 3`, `maxRequests = 40`).
  - Branch fallback: `main` → `master` (skipped on `RateLimitError`).
  - Submodule resolution: `pinnedCommit` → `main` → `master` (skipped on `RateLimitError`, never mixes commit and branch files).

### 7.2 Invariants

- **I-1 (No cross-branch contamination)**: Falling back from `main` to `master` starts with fresh `footprints`, `outlines`, `templates`, and `pinnedCommits` collections (defensive hardening).
- **I-2 (No stale import overwrite)**: If the user starts another import, selects an example, or leaves `/new` before an async repository/file load finishes, the superseded load must be ignored and any pending loading indicator cleaned up.
- **I-3 (No orphaned config or premature navigation)**: `Welcome` must not call `createNewConfig` or navigate to `/` while injection conflict resolution is pending or after it is cancelled.
- **I-4 (Fail-fast rate limit)**: Any `RateLimitError` aborts all fallbacks, BFS loops, and submodule loops immediately.

### 7.3 Transition table

| Current state        | Event                                 | Guard                         | Next state                          | Side effects                                                                                                                           |
| -------------------- | ------------------------------------- | ----------------------------- | ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `Welcome Idle`       | Submit repo URL / select or drop file | Valid URL/file                | `Loading` (`requestId++`)           | Set `isRepoLoading`/`isLocalLoading`, `setIsGenerating(true)`, clear error                                                             |
| `Welcome Loading`    | Fetch/parse succeeds                  | Token still current & mounted | `ConflictResolving` or `Navigating` | Run `processInjections`; if conflicts pause, set `isGenerating(false)`; on completion create config, generate, `shouldNavigate = true` |
| `Welcome Loading`    | Fetch/parse succeeds                  | Token superseded or unmounted | Unchanged                           | Drop stale result                                                                                                                      |
| `Welcome Loading`    | Fetch/parse fails                     | Token still current           | `Idle`                              | `setError`, `isLoading = false`, `setIsGenerating(false)`                                                                              |
| `GitProvider` `main` | Non-`RateLimitError` thrown           | `branch === 'main'`           | `master` attempt                    | Fresh collections (defensive hardening), retry `fetchWithBranch('master')`                                                             |
| `GitProvider` any    | `RateLimitError`                      | —                             | Rejected                            | Propagate immediately                                                                                                                  |

---

## 8. Service worker update and PWA install

### 8.1 States

- **SW registration (`src/features/offline/serviceWorkerRegistration.ts`)**: `Unregistered` → `WaitingForLoad` (if `document.readyState !== 'complete'`) → `Registering` → `Watching` → `UpdateReady` (`onUpdate(registration)`).
- **SW activation (`useServiceWorkerUpdate` in `src/features/offline/useServiceWorkerUpdate.ts`)**: `NoUpdate` → `Waiting (waitingRegistration !== null)` → `Updating` (`SKIP_WAITING` posted, `controllerchange` listener + 1 s fallback timer) → `Reloading`.
- **PWA install (`usePwaInstallPrompt` in `src/features/offline/usePwaInstallPrompt.ts`)**: `Unavailable` → `Available (deferredPrompt !== null || force_install)` → `Installing (isInstalling = true)` → `Installed (isInstalled = true)` | `Unavailable` (or `Available` with `?force_install`).

### 8.2 Invariants

- **P-1 (Post-load registration)**: Calling `register()` after `window` `load` has already fired (`document.readyState === 'complete'`) must still register the service worker.
- **P-2 (Idempotent update activation)**: Clicking `UpdateChip` multiple times before reload must post `SKIP_WAITING` and attach `controllerchange` at most once.
- **P-3 (Install error recovery)**: A rejected `deferredPrompt.prompt()` or `deferredPrompt.userChoice` must reset `isInstalling` to `false`, and clicking Install while `isInstalling === true` must be ignored.

### 8.3 Transition table

| Current state  | Event                                                                                    | Guard                                                              | Next state       | Side effects                                                                                                         |
| -------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------ | ---------------- | -------------------------------------------------------------------------------------------------------------------- |
| `Unregistered` | `register(config)`                                                                       | Production, same-origin, SW supported, `readyState === 'complete'` | `Registering`    | Run `registerValidSW` / `checkValidServiceWorker` immediately                                                        |
| `Unregistered` | `register(config)`                                                                       | `readyState !== 'complete'`                                        | `WaitingForLoad` | Attach `{ once: true }` `load` listener                                                                              |
| `Watching`     | `registration.waiting && controller` or installing reaches `installed` with `controller` | —                                                                  | `UpdateReady`    | Call `onUpdate(registration)`                                                                                        |
| `Waiting`      | Click `UpdateChip`                                                                       | Not already updating                                               | `Updating`       | Attach `controllerchange` listener, post `SKIP_WAITING`, start 1 s fallback reload timer                             |
| `Available`    | `onInstall()`                                                                            | `!isInstalling && deferredPrompt`                                  | `Installing`     | `prompt()`, await `userChoice`, track outcome, reset `isInstalling = false` and `deferredPrompt = null` in `finally` |

---

## 9. Analytics consent and debounced lineage

### 9.1 States

- **Transport (`src/shared/analytics/analytics.ts`)**: `Uninitialized` → `Active` (`#gtag-script` injected, `listenersAttached = true`, `wasDisabledAfterLoad = false`) ↔ `DisabledAfterLoad` (`ga-disable-<ID> = true`, cookies & legacy IDB queue cleared, listeners removed, `wasDisabledAfterLoad = true`).
- **Debounced timers (`src/features/generation/generationAnalytics.ts`)**:
  - `pendingGenerationEvent`: 5 s debounce for auto-generation `generation_completed` / `generation_failed` (newer outcome replaces older; flushed on `resetLineage`, `visibilitychange: hidden`, `pagehide`, unmount).
  - `pendingKeyboardEvent` + `lastTrackedConfigId`: 5 s debounce for `keyboard_generated` deduplicated by `config_id` (cancelled on `resetLineage`, flushed on `visibilitychange: hidden`, `pagehide`, unmount).

### 9.2 Invariants

- **AN-1 (Fail-closed consent)**: Missing `VITE_GTAG_ID`, unreadable `localStorage`, blocked dev/localhost host, or opt-out (`ergogen:consent:sendUsageMetrics === false`, legacy `false`, or PWA default) prevents all `gtag` transmission.
- **AN-2 (Data minimization)**: No event carries configuration text, filenames, repository or share URLs, or error messages. `trackEvent` attaches a sanitized `page_location` and optional `page_referrer` (with external referrers sent in full), and `exception` events include script URLs inside stack frames.

### 9.3 Transition table

| Current state       | Event                                             | Guard                                    | Next state          | Side effects                                                                                     |
| ------------------- | ------------------------------------------------- | ---------------------------------------- | ------------------- | ------------------------------------------------------------------------------------------------ |
| `Uninitialized`     | `initAnalytics()`                                 | `enabled && trackingId && !blocked`      | `Active`            | Inject gtag script, initialize `dataLayer`/`gtag`, attach global error listeners                 |
| `Active`            | `initAnalytics()`                                 | not enabled, no `trackingId`, or blocked | `DisabledAfterLoad` | Set `ga-disable-<ID>`, clear `_ga*` cookies and legacy IDB queue, remove error listeners         |
| `DisabledAfterLoad` | `initAnalytics()`                                 | `enabled && trackingId && !blocked`      | `Active`            | Delete `ga-disable-<ID>`, call `gtag('config', ...)`, re-attach error listeners                  |
| `PendingTimers`     | `visibilitychange(hidden)` / `pagehide` / unmount | —                                        | `Idle`              | Flush pending generation outcome and `keyboard_generated`                                        |
| `PendingTimers`     | `resetLineage()`                                  | —                                        | `Idle`              | Flush pending generation outcome; drop pending `keyboard_generated`; clear `lastTrackedConfigId` |

---

## 10. Interactive UI sub-machines

- **`AutoroutingSettingsPanel` (`src/features/autorouting/AutoroutingSettingsPanel.tsx`)**: Local `draft` strings validated by `readDraft(draft)`; calls `onChange` only when every field is valid; `Reset` restores defaults.
- **Panel drag-resize (`src/shared/ui/ResizablePanel.tsx`, `src/features/configurations/SideNavigation.tsx`)**: `Idle (isResizingRef = false)` ↔ `Resizing (isResizingRef = true, body.cursor = 'col-resize', body.userSelect = 'none')`. Must reset body styles on `mouseup`, `touchend`, `touchcancel`, close, and unmount.
- **Inline rename (`src/app/Header.tsx`, `src/features/configurations/SideNavigation.tsx`)**: `Viewing` ↔ `Editing` (`Enter`/confirm validates via `renameConfig`; a duplicate name stays in `Editing` with an error, while an empty name exits edit mode without renaming; `Escape`/cancel exits).
- **`InfoPopover` (`src/features/downloads/InfoPopover.tsx`)**: `Closed (placement = null)` ↔ `Open (placement = Placement)`, distinguishing mouse hover from touch tap via `pressRef`, closing on outside click, `Escape`, scroll, or resize.
- **Injection editor (`src/app/Ergogen.tsx`)**: `None (key = -1)` ↔ `Editing (key >= 0)`. Updates the injections of `src/features/injections/injectionStore.ts` in effect when `name` and `content` are non-empty; tolerates external shrinking of `injectionInput` without out-of-bounds indexing.

---

## Confirmed invalid states, transitions, and prioritized issues

All findings below were verified against the implementation. Issues are ordered
by user impact (P0 → P2), grouping closely related root causes.

The issues are a record of the code at the time of each fix. #335 later removed
`src/context/ConfigContext.tsx` and its test file, which several of them name.
The stores and `src/app/useAppLifecycle.ts` now hold that code, and their tests cover it.

### Issue 1 (P0 / Critical, #544): Shared-link and workspace ref desync drops generations and corrupts saved config state

- **Status**: Fixed (merged in PR #557)
- **Affected machines**: #1 Generation pipeline, #2 Configuration workspace, #4 Conflict resolution, #5 Share links
- **Confirmed bugs and evidence**:
  - **BUG-01 (Share link with injections invalidates its own generation; `autoGen3D: false` downgrades share-link PCBs)**:
    - _Evidence_: `src/app/App.tsx` passed `setConfigInput: (config) => configContext?.loadPreview(config)` and `onComplete: async (config, injections) => { ... configContext?.loadPreview(config); }` to `useInjectionConflictResolution`. In `src/features/injections/useInjectionConflictResolution.ts`, every completion path calls `callbacks.setConfigInput(config)`, then `await callbacks.generateNow(...)` (which posts to the worker and returns immediately), then `await callbacks.onComplete(...)`. That second `loadPreview(config)` called `clearResults()` → `invalidateSession()`, dropping the in-flight generation's reply as `stale`. Independently, when `autoGen: true` and `autoGen3D: false`, the auto-generation effect queued a `pointsonly: true` request ~300 ms after the share link's full `pointsonly: false` generation because `shouldSkipRequest` compared exact request keys including `pointsonly`.
    - _Impact_: When `autoGen` was off, opening a share link with injections produced blank outputs permanently; when `autoGen` was on and `autoGen3D` was off, the full PCB/3D generation was overwritten by a points-only run.
  - **BUG-02 (Stale `realtimeConfigInputRef` & `activeConfigIdRef` across workspace transitions)**:
    - _Evidence_: `selectConfig` and `createNewConfig` in `src/context/ConfigContext.tsx` synchronously set `configInputRef.current = newConfig` but did not update `realtimeConfigInputRef.current` (which only updated in a post-render `useEffect`). After clicking **New** (`realtimeConfigInputRef.current === ''`) and picking an example or saved config in `src/features/welcome/Welcome.tsx`, `generateNow(newConfig, ...)` evaluated `realtimeConfigInputRef.current ?? configInputRef.current` to `''` and returned early (`if (!targetInput) return`), dropping the generation (or compiling the previous config if non-empty).
    - Similarly, `loadPreview` did not synchronously update `isPreviewRef`/`previewConfigRef`/`configInputRef`/`realtimeConfigInputRef`, and `runGeneration` passed `targetConfigId: activeConfigIdRef.current` even during a shared preview — causing the shared preview's generation to overwrite the previously active saved configuration's `previewSvg` in state and `localStorage`. Deleting a saved config while `isPreview === true` also cleared the open preview and left `isPreview === true` with `configInput === ''`.
  - **BUG-03 (`ConfigEditor` 500 ms debounce outlives config and preview switches)**:
    - _Evidence_: `src/features/editor/ConfigEditor.tsx` cancelled `debouncedSetConfigInput` only on unmount, not when switching configs or share-link previews. Typing in Config A and switching to Config B (or receiving a `hashchange` share link where Monaco's unmount blur flushes the debounce before effect cleanup runs, or switching from one share link to another) within 500 ms let the pending edit overwrite the new document.
- **Resolution (merged in PR #557)**: Removed the duplicate `loadPreview` call from `App.tsx` `onComplete`; let `shouldSkipRequest` skip automatic `pointsonly: true` runs when a full (`pointsonly: false`) request for the same `(config, injections, debug)` is active or settled; synchronously maintained workspace refs and exposed a monotonic `documentVersion` token in `ConfigContext.tsx`; passed `targetConfigId: isPreviewRef.current ? null : activeConfigIdRef.current`; kept open shared previews intact when deleting saved configs (`ConfigContext.tsx` and `SideNavigation.tsx`); keyed `<Editor>` with `documentVersion` and dropped debounced or blur-flushed writes when `documentVersion` changes in `ConfigEditor.tsx`.
- **Regression tests**:
  - `src/app/App.shareLink.test.tsx`: `keeps the generation session alive for a share link with injections when auto-generate is off`, `does not overwrite share-link PCBs with a points-only auto-run when autoGen is true and autoGen3D is false`
  - `src/context/ConfigContext.test.tsx`: `synchronizes realtimeConfigInputRef across selectConfig(null) and createNewConfig + immediate generateNow`, `does not overwrite a saved config previewSvg when generating a shared preview, and keeps the preview open when deleting a saved config`
  - `src/features/editor/ConfigEditor.browser.test.tsx`: `cancels a pending debounced edit when switching configurations so the old text cannot overwrite the new config`, `drops a blur-flushed edit when the document version advances before Monaco unmounts`, `drops a pending debounced edit when switching from one shared preview to another`
  - `src/features/configurations/SideNavigation.test.tsx`: `does not navigate to /new when deleting a saved configuration while viewing a shared preview`
  - `src/features/generation/generationSession.test.ts`: `skips an automatic points-only request when a full request for the same config is active or settled`

### Issue 2 (P1 / High, #545): Generation and JSCAD worker pipeline sticks permanently in `isJscadConverting` or `isGenerating`

- **Status**: Fixed (merged in PR #558)
- **Affected machines**: #1 Generation and STL pipeline
- **Confirmed bugs and evidence**:
  - **BUG-04 (`isJscadConverting` permanently stuck `true` after supersession)**:
    - _Evidence_: In `src/context/ConfigContext.tsx`, when Generation 1 started JSCAD conversion (`isJscadConverting = true`) and Generation 2 finished Ergogen without STL conversion (`willConvertStl === false`), `handleErgogenWorkerMessage` called `setIsGenerating(false)` without calling `setIsJscadConverting(false)`. Generation 1's late JSCAD reply was dropped by `isActiveJscadVersion`, leaving `isGenerating === false && isJscadConverting === true` permanently and disabling the Archive download buttons in `Header.tsx` and `Ergogen.tsx`.
  - **BUG-05 (Dead JSCAD worker never restarts)**:
    - _Evidence_: In `src/context/ConfigContext.tsx`, `jscadWorker.onerror` neither terminated nor cleared `jscadWorkerRef.current`, so subsequent generations with cases posted to a dead worker and stayed stuck in `isGenerating === true && isJscadConverting === true`.
  - **BUG-06 (Pending auto-generation debounce fires after settings open, `autoGen` off, or `clearResults`)**:
    - _Evidence_: `src/context/ConfigContext.tsx` scheduled `processInput` (300 ms) when `autoGen && !showSettings`, but never called `processInput.cancel()` when `showSettings` became `true`, `autoGen` became `false`, `clearResults()` ran, or the provider unmounted.
- **Resolution (merged in PR #558)**: Reset `isJscadConverting(false)` in `runGeneration` and whenever `!willConvertStl`; added lazy `startJscadWorker` restart after `jscadWorker.onerror`; defensively tracked active request IDs in `ergogen.worker.ts` and `jscad.worker.ts`; cancelled `processInput` on `clearResults`, settings open, `autoGen` off, and unmount.
- **Regression tests**:
  - `src/context/ConfigContext.test.tsx`: `clears isJscadConverting when a newer generation without STL supersedes an in-flight JSCAD conversion`, `restarts the JSCAD worker after a crash so subsequent STL conversions succeed`, `cancels pending debounced auto-generation when settings open or autoGen is turned off`

### Issue 3 (P1 / High, #546): Bulk export dialog resets mid-export on `configs` updates and hangs up to 30 s on cancel

- **Status**: Fixed (merged in PR #559)
- **Affected machines**: #6 Bulk export dialog and worker pool
- **Confirmed bugs and evidence**:
  - **BUG-07 (`BulkDownloadDialog` resets state whenever `configs` reference changes)**:
    - _Evidence_: `src/features/downloads/BulkDownloadDialog.tsx` ran its reset `useEffect` on `[isOpen, configs]`. Any background preview or generation calling `setConfigs` while the dialog was open reset `selectedIds`, `isGenerating`, `currentProgress`, and `abortRef` mid-export, hiding progress and allowing overlapping concurrent exports. Unmounting while exporting also failed to abort in-flight workers.
  - **BUG-08 (Bulk export cancel leaves compile/JSCAD workers running and misreports analytics)**:
    - _Evidence_: In `src/features/downloads/bulkExport.ts`, `compileConfigAbortable` and `compileJscadToStlAbortable` did not subscribe to `signal` / abort, so cancelling waited up to 30 s (`WORKER_TIMEOUT_MS`) for running workers to finish, and `processTask`'s `catch` logged/counted failures even after abort. In `BulkDownloadDialog.tsx`, `catch` tracked `bulk_download_failed` even when `controller.signal.aborted` was true.
- **Resolution (merged in PR #559)**: Initialized `BulkDownloadDialog` via `configsRef` on `[isOpen]` only, aborted on close/unmount, guarded `bulk_download_failed` and `onProgress` against aborted exports, wired `signal` abort listeners directly into `compileConfigAbortable` and `compileJscadToStlAbortable` to terminate workers immediately, and suppressed post-abort error accounting.
- **Regression tests**:
  - `src/features/downloads/BulkDownloadDialog.test.tsx`: `preserves user selection and in-flight export state when configs update while open, and aborts on unmount`, `does not track bulk_download_failed when an aborted export rejects`
  - `src/features/downloads/bulkExport.test.ts`: `terminates in-flight compile workers immediately when aborted via signal without waiting for timeout`

### Issue 4 (P1 / High, #547): Conflict resolution deadlocks on empty config and Welcome commits configs before resolution

- **Status**: Fixed (merged in PR #560)
- **Affected machines**: #4 Injection conflict resolution, #7 Repository and local file import
- **Confirmed bugs and evidence**:
  - **BUG-09 (`useInjectionConflictResolution` deadlocks when `pendingConfig === ''` and allows double-click re-entry)**:
    - _Evidence_: `src/features/injections/useInjectionConflictResolution.ts` guarded `handleConflictResolution` with `if (!pendingInjections || !pendingConfig || conflictQueue.length === 0) return;`. When `pendingConfig` was `""` (e.g., uploading conflicting footprints while `configInput` was empty), clicking Skip, Overwrite, or Keep Both did nothing forever. Additionally, clearing `conflictQueue` happened _after_ `await generateNow` and `await onComplete`, allowing rapid double-clicks to resolve twice.
  - **BUG-10 (`Welcome.tsx` creates config before conflict resolution, leaves `isGenerating` stuck, and lacks async staleness guards)**:
    - _Evidence_: `handleGitProvider` and `processFile` in `src/features/welcome/Welcome.tsx` called `configContext.createNewConfig(result.config)` _before_ `await processInjections(...)`. Cancelling the conflict dialog left an orphaned saved config in `localStorage`; if a remote URL query param was present, setting `configInput` immediately triggered the auto-navigate `useEffect` and unmounted the conflict dialog; pausing for a conflict dialog left `isGenerating === true`; and slow concurrent fetches could complete after navigation or another selection and overwrite the active config.
- **Resolution (merged in PR #560)**: Checked `pendingConfig === null`, cleared conflict queue synchronously before awaiting callbacks (with an `isFinalizingRef` re-entry guard), and exposed `clearConflicts()` in `useInjectionConflictResolution.ts`; moved `createNewConfig` into `Welcome.tsx`'s post-resolution `setConfigInput` callback; cleared `isGenerating` via `onConflictPause` and on unmount if an import is in flight (`hasPendingImportRef`); guarded async `Welcome` loads with `importRequestIdRef` and `isMountedRef`; dismissed open conflicts silently on superseding selections; synchronized `realtimeConfigInputRef` in `createNewConfig` and `selectConfig` (`ConfigContext.tsx`) so same-tick `generateNow` uses the new config when `autoGen` is off.
- **Regression tests**:
  - `src/features/injections/useInjectionConflictResolution.test.ts`: `resolves conflicts cleanly when pendingConfig is an empty string instead of deadlocking`, `ignores re-entrant double resolution while generateNow is pending`
  - `src/features/welcome/Welcome.test.tsx`: `defers creating a config until injection conflicts resolve, leaves no orphaned config on cancel, and resets isGenerating while paused`, `ignores a stale repository fetch that finishes after the user selects an example`, `resets isGenerating if Welcome unmounts while a repository import is in flight`, `dismisses an open conflict dialog cleanly when the user starts a newer selection`
  - `src/context/ConfigContext.test.tsx`: `generates the newly created config in the same tick when autoGen is false and another config was active`, `generates the newly selected saved config in the same tick when autoGen is false`

### Issue 5 (P2 / Medium, #548): Autorouting IndexedDB write reordering and hydration-vs-start duplication

- **Status**: Fixed (merged in PR #561)
- **Affected machines**: #3 Autorouting queue, worker, and storage
- **Confirmed bugs and evidence**:
  - **BUG-11 (Unserialized IndexedDB writes can resurrect deleted routed PCBs)**:
    - _Evidence_: `saveRoutedPcbs` and `deleteConfigRoutedPcbs` in `src/features/autorouting/routedStorage.ts` opened independent unawaited transactions. A rapid save followed by delete (or two saves) could complete out of order across separate `indexedDB.open` calls.
  - **BUG-12 (`startAutoroute` during hydration can create duplicate entries for one `sourceName`)**:
    - _Evidence_: Calling `startAutoroute(sourceName)` while `hydrationRef.current` was pending computed `routedName` against empty `routedPcbsRef.current`. When `routeJob` later awaited `hydrationRef.current` and merged `[routedName]: entry`, if storage already had a different `routedName` for the same `sourceName` (e.g., `board_routed_2`), both remained in `routedPcbs`.
- **Resolution (merged in PR #561)**: Serialized `saveRoutedPcbs` and `deleteConfigRoutedPcbs` per IndexedDB factory and configuration ID in `routedStorage.ts`, bounded `loadRoutedPcbsForConfigs` queue wait plus read to a single 3 s `STORAGE_TIMEOUT_MS` deadline, checked `deadline.aborted` before `indexedDB.open()`, and guarded `indexedDB` lookups against `SecurityError`; deduplicated any prior `RoutedEntry` with the same `sourceName` in `ConfigContext.tsx` `routeJob` before saving.
- **Regression tests**:
  - `src/features/autorouting/routedStorage.test.ts`: `serializes a slow save followed by a delete so the earlier save cannot resurrect the deleted board`, `bounds load wait to one storage timeout even when several stalled writes are queued`, `does not open or corrupt the database when the deadline is already aborted`, `keeps storage operations non-throwing when reading global indexedDB throws SecurityError`
  - `src/features/autorouting/routingStore.test.ts`: `deduplicates by sourceName when a job started before hydration replaces an older routedName`

### Issue 6 (P2 / Medium, #549): Post-load SW registration miss, stuck PWA install state, drag cursor leak, and edge-case guards

- **Status**: Fixed (merged in PR #555)
- **Affected machines**: #7 Repository import, #8 Service worker & PWA, #10 Interactive UI sub-machines
- **Confirmed bugs and evidence**:
  - **BUG-13 (SW registration skipped when `readyState === 'complete'`, non-idempotent update click, stuck `isInstalling`)**:
    - _Evidence_: `src/features/offline/serviceWorkerRegistration.ts` attached `window.addEventListener('load', ...)` unconditionally even though `useServiceWorkerUpdate` calls `register()` from `useEffect` (which can run after `load`). `useServiceWorkerUpdate` registered duplicate `controllerchange` listeners and timers on double-click. `usePwaInstallPrompt` in `src/app/App.tsx` lacked `.catch()`/`.finally()` and a re-entry guard on `deferredPrompt.prompt()` / `userChoice`, leaving `isInstalling === true` permanently on rejection.
  - **BUG-14 (Stuck body drag styles and out-of-bounds injection edit crash)**:
    - _Evidence_: `src/shared/ui/ResizablePanel.tsx` and `src/features/configurations/SideNavigation.tsx` did not reset `document.body.style.cursor` and `userSelect` on unmount/close or `touchcancel`. `src/app/Ergogen.tsx` indexed `injections[injectionToEdit.key][0]` without checking bounds if `injectionInput` shrank.
  - **Defensive hardening (`src/features/repository/gitProvider.ts`)**: `fetchConfig` previously shared mutable `footprints`, `outlines`, `templates`, and `pinnedCommits` collections across the `main` → `master` fallback. This path is not reachable through `fetchConfig` today (non-`RateLimitError` errors during collection are swallowed and `RateLimitError` skips the fallback), so allocating fresh collections per branch attempt is defensive hardening rather than a confirmed reachable bug.
- **Resolution (merged in PR #555)**: Registered immediately in `serviceWorkerRegistration.ts` when `document.readyState === 'complete'` (and `{ once: true }` on `load` otherwise); guarded `useServiceWorkerUpdate` activation with `isUpdatingRef`; guarded `usePwaInstallPrompt` re-entry with `isInstallingRef` and reset `isInstalling` in `.finally()`; cleaned up drag state on unmount/close/`touchcancel` in `ResizablePanel.tsx` and `SideNavigation.tsx`; guarded out-of-bounds `existingInjection` in `Ergogen.tsx`; defensively allocated fresh collections per branch attempt in `gitProvider.ts`.
- **Regression tests**:
  - `src/features/offline/serviceWorkerRegistration.test.ts`: `registers immediately when document.readyState is already complete without waiting for a load event`, `waits for window load once when document.readyState is loading`
  - `src/features/offline/useServiceWorkerUpdate.test.ts`: `ignores duplicate update clicks so SKIP_WAITING and controllerchange are registered only once`
  - `src/app/App.test.tsx`: `recovers from a rejected prompt() without getting stuck installing`, `recovers from a rejected userChoice without getting stuck installing`, `ignores duplicate install clicks while an install prompt is already in flight`
  - `src/features/configurations/SideNavigation.test.tsx`: `resets body drag styles if unmounted while resizing`
