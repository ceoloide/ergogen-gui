# Effects classification

This record lists every `useEffect` and `useLayoutEffect` call in the production
code of commit `a226edcb31c2ad51742186ab82db4a4c32a5b6a4`. It sorts each one
into a group and proposes what replaces it, as
[#344](https://github.com/ceoloide/ergogen-gui/issues/344) asks. It changes no
code.

Status: proposed on 2027-01-01.
[#345](https://github.com/ceoloide/ergogen-gui/issues/345) replaces the effects,
and starts after the owner approves the decisions below.

## Decisions for the owner

1. **Hooks**: add the four [shared hooks](#shared-hooks), one for each group.
2. **Scope of the count**: leave `src/shared/hooks/` out of `use_effect`, and
   move the helpers `useTransientFlag` and `useObjectUrl` there.
   [Scope of the count](#scope-of-the-count) gives the numbers for both answers.
3. **Exceptions**: keep the four effects in feature code, and the five in
   `src/shared/hooks/`, that [Exceptions](#exceptions) lists with their reasons.
4. **Ledger**: lower the ceiling in twelve slices, from 41 to 3, as the
   [ledger](#ledger) lists.

## Count

This command prints 42 lines, 41 for `useEffect` and one for `useLayoutEffect`:

```shell
git grep -nE 'use(Layout|Insertion)?Effect\(' a226edcb31c2ad51742186ab82db4a4c32a5b6a4 \
  -- 'src/*.ts' 'src/*.tsx' ':!*.test.*'
```

The 41 calls match the `use_effect` ceiling in `budgets.json`. That count
matches the text `useEffect(`, so it also finds `React.useEffect(`, but not
`useLayoutEffect(`. The lint rule of #345 must reject `useEffect`,
`useLayoutEffect`, and `useInsertionEffect`, each also as a member of `React`.

`src/atoms/InfoPopover.tsx` runs effects through `useClickAway`, `useEvent`, and
`useKey` of `react-use`. It calls no effect itself, so it is not in this record.

## Groups

| Group         | The effect runs because                                                                         | Effects | Shared hook        |
| ------------- | ----------------------------------------------------------------------------------------------- | ------: | ------------------ |
| Subscription  | something outside React calls back: a DOM event, a three.js event, or a timer                   |      11 | `useEventListener` |
| Derived state | a prop, a state, or a store changed, which the app already knows when it happens                |      13 | `useKeyedState`    |
| Load on mount | the component mounted or unmounted                                                              |      11 | `useMountEffect`   |
| DOM access    | something that React does not render must follow React: a DOM node, Monaco, or a browser object |       6 | `useDomSync`       |

The `useLayoutEffect` of `PcbPreview` is also DOM access, which makes 42.

Many effects need no shared hook. Use the first of these that fits:

1. Compute the value during the render.
2. Do the work in the event handler that causes it.
3. Give the component a `key`, so that React resets its state. To do something
   once for each value, render a component that has the value as its `key` and
   calls `useMountEffect`.
4. Read a value from outside React with `useSyncExternalStore`.
5. Pass a function as the `ref` of a node to do something when it appears.
6. Use a shared hook.
7. Ask the owner for an exception.

## Shared hooks

Each hook is a file in `src/shared/hooks/`. It imports only from React and
`src/shared/lib`, never from a feature or a store.

```ts
/** Calls the latest `listener` for each event of `target`. `null` listens to nothing. */
useEventListener(target, type, listener, options?): void;

/** State that starts again from `initial()` in the render in which `key` changes. */
useKeyedState(key, initial): readonly [value, setValue];

/** Calls `start` after the mount, and the function that it returns at the unmount. */
useMountEffect(start): void;

/**
 * Calls `sync(target, value)` after the mount and after each change of `value`.
 * Calls the function that it returns before the next call and at the unmount.
 */
useDomSync(getTarget, value, sync): void;
```

- **`useEventListener`** takes `window`, `document`, a node, or the controls of
  three.js, which have the same two methods. `options` holds `passive`, which
  the `touchmove` listeners of a drag need.
- **`useKeyedState`** contains no effect. It sets its state during the render.
  Use it only where a `key` would remount DOM that must stay, such as a panel
  that is still sliding out.
- **`useMountEffect`** takes no dependencies. StrictMode mounts twice in
  development, so `start` must return a function that undoes it, or be safe to
  run twice.
- **`useDomSync`** takes one target and one value instead of a list of
  dependencies, so that it cannot stand in for every `useEffect`.

The three hooks with an effect read their latest arguments with
`useEffectEvent`, so none of them needs an `eslint-disable`. Knip rejects an
unused export, so each hook arrives with its first use: `useKeyedState` in P32b,
and the others in P31.

## Scope of the count

Two helpers each wrap one effect, and features call them instead of `useEffect`:

- `useTransientFlag` in `src/utils/timers.ts`, from
  [#343](https://github.com/ceoloide/ergogen-gui/issues/343).
- `useObjectUrl`, which
  [#342](https://github.com/ceoloide/ergogen-gui/issues/342) takes out of
  `src/atoms/InjectionRow.tsx` for its download helper. At the commit of this
  record, the effect is still in `InjectionRow`. The move keeps the count at 41.

Proposed: P31 changes `use_effect` to skip `src/shared/hooks/`, and moves both
helpers there. The path is then the same for the count and for the lint rule,
and the ceiling counts only the exceptions in feature code.

- **Where the other parts stay**: `startTimer`, `openFilePicker`, and the code
  that saves a download hold no effect, and stay where they are.
- **Another budget changes too**: `useTransientFlag` calls `startTimer`, and
  `timer_helper_calls` skips only `src/utils/timers.ts`. P31 must also make that
  count skip `src/shared/hooks/`, or the move raises it from 12 to 13.
- **If the helpers stay counted**: both effects become exceptions, and every
  ceiling in the ledger is 2 higher, so the last one is 5.
- **If #342 merges after P31**: P33c moves `useObjectUrl` instead. The ceilings
  from P31 to P33b are then 1 higher, and the later ones stay the same.

## Effects by slice

A slice is one pull request of #345. **Replaced** means that a shared hook takes
over, **deleted** that no hook is left, **moved** that the effect goes to
`src/shared/hooks/`, and **kept** that it is an [exception](#exceptions). The
paths are those before
[#339](https://github.com/ceoloide/ergogen-gui/issues/339) moves the files.

### P31: `shared/ui` and the two helpers

`src/atoms/DevChip.tsx`, `src/molecules/ResizablePanel.tsx`,
`src/utils/timers.ts`, `src/atoms/InjectionRow.tsx`

| Effect                                                       | Group         | Result                                                                                                                                                        |
| ------------------------------------------------------------ | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `DevChip`: close the popover on a click elsewhere            | Subscription  | Replaced by `useEventListener` on `window` while the popover is open                                                                                          |
| `DevChip`: cancel the timer that closes the popover          | Load on mount | Replaced by `useMountEffect`, which cancels at the unmount                                                                                                    |
| `ResizablePanel`: follow the drag of the handle              | Subscription  | Replaced by `useEventListener`, once for each event, during a drag. `useDomSync` sets the cursor and the text selection of `document.body`, and restores them |
| `useTransientFlag`: turn the flag off after its time         | Subscription  | Moved                                                                                                                                                         |
| `InjectionRow`: create and revoke the object URL of the link | DOM access    | Moved, as `useObjectUrl`                                                                                                                                      |

### P32a: `offline`

`src/hooks/usePwaInstallPrompt.ts`, `src/hooks/useServiceWorkerUpdate.ts`

| Effect                                                             | Group         | Result                                                                                                    |
| ------------------------------------------------------------------ | ------------- | --------------------------------------------------------------------------------------------------------- |
| `usePwaInstallPrompt`: keep the install prompt and see the install | Subscription  | Replaced by `useEventListener`, once for each event. `useState` computes the first value of `isInstalled` |
| `useServiceWorkerUpdate`: register the service worker              | Load on mount | Replaced by `useMountEffect`                                                                              |

### P32b: `configurations`

`src/molecules/SideNavigation.tsx`, the panel of the saved configurations

| Effect                                                                   | Group         | Result                                                                                                                                       |
| ------------------------------------------------------------------------ | ------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `SideNavigation`: on closing, end a rename and a drag, and set the speed | Derived state | Replaced by `useKeyedState` with the key `isOpen` for the rename and the drag. The speed is a copy of `isOpen`, so the render reads `isOpen` |
| `SideNavigation`: report a search that stays for a second                | Derived state | Deleted. The handlers that change the search text restart the timer. The panel stays mounted as long as the app                              |
| `SideNavigation`: follow the drag of the handle                          | Subscription  | Replaced by `useEventListener` and `useDomSync`, as in `ResizablePanel`                                                                      |
| `SideNavigation`: close on Escape                                        | Subscription  | Replaced by `useEventListener` on `window` while the panel is open                                                                           |
| `SideNavigation`: stop the page from scrolling while the panel is open   | DOM access    | Replaced by `useDomSync` on `document.body`                                                                                                  |

### P32c: `sharing`

`src/molecules/ShareDialog.tsx`

| Effect                                                         | Group         | Result                                                                                                                                   |
| -------------------------------------------------------------- | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `ShareDialog`: find the injections that the configuration uses | Load on mount | Replaced by `useMountEffect` in a child that renders only while the dialog needs an analysis, so that its unmount disposes of the worker |
| `ShareDialog`: copy the new link                               | Derived state | Deleted. The handler of **Share** creates the link and copies it, during the click that the clipboard needs                              |
| `ShareDialog`: close on Escape                                 | Subscription  | Replaced by `useEventListener` on `window`                                                                                               |
| `ShareDialog`: focus and select the link                       | DOM access    | Deleted. The field exists only in the second step, so a function as its `ref` does this when the field appears                           |

### P33a: `preview`

`src/atoms/StlPreview.tsx`, `src/atoms/PcbPreview.tsx`

| Effect                                                         | Group         | Result                                                                                  |
| -------------------------------------------------------------- | ------------- | --------------------------------------------------------------------------------------- |
| `DebugDisplay`: show the orientation of the camera             | Subscription  | Replaced by `useEventListener` on the controls, and `useMountEffect` for the first text |
| `CameraController`: fit the camera to the model                | DOM access    | Kept                                                                                    |
| `SceneContent`: read `?debug` from the address                 | Derived state | Deleted. The render reads the address                                                   |
| `SceneContent`: parse the STL file and dispose of its geometry | DOM access    | Kept                                                                                    |
| `PcbPreview`: frame the board when KiCanvas loads it           | DOM access    | Kept. This is the `useLayoutEffect`, which `use_effect` does not count                  |

The first render of `DebugDisplay` must stay empty. Its overlay stays empty in
development when it mounts together with the scene, as its comment explains.

### P33b: `welcome`

`src/pages/Welcome.tsx`

| Effect                                                                    | Group         | Result                                                                                                                                                      |
| ------------------------------------------------------------------------- | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Welcome`: close the list of providers, and drop an import at the unmount | Subscription  | Replaced by `useEventListener` on `document` while the list is open, and `useMountEffect` for the import                                                    |
| `Welcome`: open the editor when a configuration is ready                  | Derived state | Deleted. The handler that loads the configuration navigates. For an address that names a repository, the render returns `<Navigate>`, as `src/App.tsx` does |
| `Welcome`: prune the backups of deleted configurations                    | Load on mount | Replaced by `useMountEffect`. `useAppLifecycle` prunes only when the app starts, and this also prunes on each later visit to the page                       |

### P33c: `editor`

`src/molecules/ConfigEditor.tsx`

| Effect                                                                | Group         | Result                                                                                                                                |
| --------------------------------------------------------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `ConfigEditor`: cancel a pending save when another document opens     | Load on mount | Replaced by `useMountEffect`, which cancels at the unmount. The `key` of Monaco moves up to the component that holds the pending save |
| `ConfigEditor`: write a configuration that changed outside the editor | DOM access    | Replaced by `useDomSync` on the Monaco editor, with the configuration as its value. It still skips an editor that has the focus       |

### P33d: `downloads`

`src/molecules/BulkDownloadDialog.tsx`

| Effect                                                             | Group         | Result                                                                                                                                                        |
| ------------------------------------------------------------------ | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `BulkDownloadDialog`: start fresh on opening, and abort on closing | Derived state | Replaced by `useMountEffect`, which aborts at the unmount. `src/App.tsx` mounts the dialog only while it is open, so the first state is fresh without a reset |

### P33e: `repository`

`src/hooks/useConfigLoader.ts`

| Effect                                                        | Group         | Result                       |
| ------------------------------------------------------------- | ------------- | ---------------------------- |
| `useConfigLoader`: load the repository that the address names | Load on mount | Replaced by `useMountEffect` |

### P34a: `Ergogen.tsx`

`src/Ergogen.tsx`

| Effect                                                  | Group         | Result                                                                                                                  |
| ------------------------------------------------------- | ------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `Ergogen`: follow the width of the window               | Subscription  | Deleted. `useSyncExternalStore` reads the width and subscribes to `resize`                                              |
| `Ergogen`: store the injection that the user edits      | Derived state | Deleted. The handlers that create an injection, or change its name or its code, store it                                |
| `Ergogen`: report to analytics that the preview changed | Derived state | Replaced by `useMountEffect` in a component that has the preview as its `key`, and renders only while there are results |

### P34b: `App.tsx`

`src/App.tsx`

| Effect                                                           | Group         | Result                                                                          |
| ---------------------------------------------------------------- | ------------- | ------------------------------------------------------------------------------- |
| `App`: pass on the shared configuration once the worker runs     | Derived state | Deleted. `AppLifecycle` renders before `AppContent`, so its worker starts first |
| `AppContent`: report a page view to analytics                    | Derived state | Replaced by `useMountEffect` in a component that has the path as its `key`      |
| `AppContent`: load the shared configuration of the first address | Load on mount | Replaced by `useMountEffect`                                                    |
| `AppContent`: load a shared configuration when the hash changes  | Subscription  | Replaced by `useEventListener` on `window`                                      |

In StrictMode, the second mount must load the shared configuration again,
because `disconnectGeneration` drops the generation of the first. So the ref
that allows only one load must go too.

Both loads must merge into the injections from before the import. Otherwise the
second load finds the injections that the first one stored, asks about a
conflict with them, and generates nothing. `AppContent` can read them once with
`useState(getInjections)`, because StrictMode keeps the state between the two
mounts. A configuration that the user accepts later, or that a new hash brings,
still merges into the current injections. `src/App.shareLink.test.tsx` does not
catch a second load that conflicts, because it renders without StrictMode.

### P34c: `useAppLifecycle.ts`

`src/hooks/useAppLifecycle.ts`

| Effect                                                         | Group         | Result                                                                                                                     |
| -------------------------------------------------------------- | ------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `useSettingsAnalytics`: apply a change of the consent          | Derived state | Deleted. The `write` of the setting calls `initAnalytics`, and `src/index.tsx` already calls it at the start               |
| `useSettingsAnalytics`: report the settings and each change    | Derived state | Replaced by `useMountEffect` with a function that reports the settings, and then each change through `subscribeToSettings` |
| `useAppLifecycle`: run the autorouter                          | Load on mount | Replaced by `useMountEffect`                                                                                               |
| `useAppLifecycle`: prune the backups of deleted configurations | Load on mount | Replaced by `useMountEffect`                                                                                               |
| `useAppLifecycle`: show why the share link did not load        | Load on mount | Replaced by `useMountEffect`. The message does not change while the app runs                                               |
| `useAppLifecycle`: run the workers                             | Load on mount | Replaced by `useMountEffect`                                                                                               |
| `useAppLifecycle`: pass the inputs to the generation           | Derived state | Kept                                                                                                                       |

## Exceptions

### In feature code

| Effect                                                                                      | External system                                                            | Why it stays                                                                                                                                                                                                                                | Ends when                                                                                                                                       |
| ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `CameraController`: fit the camera to the model (`src/atoms/StlPreview.tsx`)                | The three.js camera and its `OrbitControls`                                | It fits again when the model, the canvas size, or the controls change, and `useDomSync` takes one value. After each fit it listens for a move of the user, whose view then stays                                                            | No end is planned                                                                                                                               |
| `SceneContent`: parse the STL file and dispose of its geometry (`src/atoms/StlPreview.tsx`) | The WebGL buffers of a three.js geometry, which live until `dispose()`     | React Three Fiber disposes only of objects that its JSX creates, and this geometry is a prop. `useMemo` has no cleanup, and a file that does not parse must be reported once                                                                | The mesh creates its geometry in JSX                                                                                                            |
| `useAppLifecycle`: pass the inputs to the generation (`src/hooks/useAppLifecycle.ts`)       | The store in `src/generation`, which runs the Ergogen worker outside React | Nine inputs come from five stores and the React state of the repository load, so no subscription to a store sees all of them. One call for each commit also joins the changes of one action, such as new injections and their configuration | The repository load keeps its state in a store, so that a function outside React can subscribe to all inputs and join the changes of one action |
| `PcbPreview`: frame the board when KiCanvas loads it (`src/atoms/PcbPreview.tsx`)           | The `<kicanvas-embed>` element and the viewer inside it                    | It is a `useLayoutEffect`, because the listener must be in place before KiCanvas can load the board and send `kicanvas:load`                                                                                                                | [#796](https://github.com/ceoloide/ergogen-gui/issues/796) finds another way, or records what KiCanvas must change first                        |

### In `src/shared/hooks/`

Each of these files holds the one effect that its callers then do not need.

| Hook               | External system                                                                                     | Why it needs an effect                                                          |
| ------------------ | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `useEventListener` | The event target: `window`, `document`, or the three.js controls                                    | The listener must go at the unmount                                             |
| `useMountEffect`   | What `start` starts: a worker, the autorouter, the service worker, a request, or the end of a timer | A render can run more than once, or never commit, so it must not start anything |
| `useDomSync`       | `document.body` and the Monaco editor                                                               | React does not render them, so they change only after the commit                |
| `useTransientFlag` | The timer of the browser                                                                            | The timer must stop at the unmount                                              |
| `useObjectUrl`     | The object URLs of the browser, each of which keeps its `Blob` in memory until the app revokes it   | The URL must be revoked when the content changes and at the unmount             |

## Ledger

The slices merge in this order. Each pull request sets `use_effect` in
`budgets.json` to its ceiling, which must equal the count.

| Slice | Feature              | Effects | Replaced | Deleted | Moved | Kept | Drop | Ceiling |
| ----- | -------------------- | ------: | -------: | ------: | ----: | ---: | ---: | ------: |
| Start |                      |         |          |         |       |      |      |      41 |
| P31   | `shared/ui`          |       5 |        3 |       0 |     2 |    0 |    5 |      36 |
| P32a  | `offline`            |       2 |        2 |       0 |     0 |    0 |    2 |      34 |
| P32b  | `configurations`     |       5 |        4 |       1 |     0 |    0 |    5 |      29 |
| P32c  | `sharing`            |       4 |        2 |       2 |     0 |    0 |    4 |      25 |
| P33a  | `preview`            |       4 |        1 |       1 |     0 |    2 |    2 |      23 |
| P33b  | `welcome`            |       3 |        2 |       1 |     0 |    0 |    3 |      20 |
| P33c  | `editor`             |       2 |        2 |       0 |     0 |    0 |    2 |      18 |
| P33d  | `downloads`          |       1 |        1 |       0 |     0 |    0 |    1 |      17 |
| P33e  | `repository`         |       1 |        1 |       0 |     0 |    0 |    1 |      16 |
| P34a  | `Ergogen.tsx`        |       3 |        1 |       2 |     0 |    0 |    3 |      13 |
| P34b  | `App.tsx`            |       4 |        3 |       1 |     0 |    0 |    4 |       9 |
| P34c  | `useAppLifecycle.ts` |       7 |        5 |       1 |     0 |    1 |    6 |       3 |
| Total |                      |      41 |       27 |       9 |     2 |    3 |   38 |       3 |

The last 3 are the exceptions in feature code that use `useEffect`. The
`useLayoutEffect` of `PcbPreview` is not in these numbers.

- **Folding**: every slice lowers the ceiling, so none is folded. When a decision
  leaves a slice without a drop, its changes go into the pull request of the
  next slice.
- **Another decision on an exception**: each added exception raises the ceiling
  of its slice and of every later slice by 1. Each rejected one lowers them
  by 1, except `PcbPreview`, which is not in the count.
