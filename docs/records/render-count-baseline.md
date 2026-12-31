# Render count baseline

This record holds how often React renders each component while a user types in
the configuration editor, before and after the refactoring of
[#337](https://github.com/ceoloide/ergogen-gui/issues/337) deleted
`ConfigContext`.

## Command

```shell
pnpm verify --renders
```

The command starts the dev server of Vite, because a production build shortens
the component names. It opens the app in Chromium at 1280 × 720, with default
settings and no analytics tag. The configuration is the example Tiny20. The count
starts at zero after the first generation ends and nothing commits for 1 s. The
command then types a YAML comment of 20 characters, one every 50 ms, at the end
of the configuration, and reads the counts twice:

- **Typing**: two animation frames after the last key. The editor hands its text
  to the app 500 ms after the last key, so no generation is due yet.
- **Settled**: after the generation ends and nothing commits for 1 s. These
  counts include the ones of Typing.

The command prints the table and writes `reports/renders/result.json`. It fails
when a pause between two keys lasts 500 ms or more, which a busy machine can
cause, and when the page loads again during the count.

## Baseline

- React: `react` and `react-dom` 19.3.1
- Commit of the app: `037966d4cf4805937c7117f0afbc67ccf9011824`
- Date: 2026-12-30
- Runs: three in a row. Every count was the same in all three, for Typing and for
  Settled. The first run started without the dependency cache of Vite.

| Component             | Typing | Settled |
| --------------------- | -----: | ------: |
| Commits               |      0 |       3 |
| styled.div            |      0 |     167 |
| styled.button         |      0 |      57 |
| styled.span           |      0 |      27 |
| Styled(styled.button) |      0 |      21 |
| DownloadRow           |      0 |      12 |
| styled.a              |      0 |      12 |
| styled.img            |      0 |       9 |
| GithubIcon            |      0 |       6 |
| GithubVersionButton   |      0 |       6 |
| Link                  |      0 |       6 |
| ResizablePanel        |      0 |       6 |
| Styled(Link)          |      0 |       6 |
| AppContent            |      0 |       3 |
| Banners               |      0 |       3 |
| ConfigContextProvider |      0 |       3 |
| ConfigEditor          |      0 |       3 |
| DiscordIcon           |      0 |       3 |
| Downloads             |      0 |       3 |
| Ee                    |      0 |       3 |
| Ergogen               |      0 |       3 |
| FilePreview           |      0 |       3 |
| Header                |      0 |       3 |
| LoadingBar            |      0 |       3 |
| PanZoom               |      0 |       3 |
| RenderedRoute         |      0 |       3 |
| Routes                |      0 |       3 |
| SideNavigation        |      0 |       3 |
| Styled(ConfigEditor)  |      0 |       3 |
| Styled(FilePreview)   |      0 |       3 |
| Styled(PanZoom)       |      0 |       3 |
| SvgPreview            |      0 |       3 |
| Ve                    |      0 |       3 |
| styled.h3             |      0 |       3 |
| styled.header         |      0 |       3 |
| styled.input          |      0 |       3 |

Typing commits nothing, so it renders no component. The 3 commits come after
the last key. `ConfigContextProvider`, `Header`, `Downloads`, and `ConfigEditor`
render 3 times each, once for each commit.

## After deleting ConfigContext

- React: `react` and `react-dom` 19.3.1
- Commit of the app: `1bddfebff6bdbf84d67fa8fd96475dcaca694767` (right after
  [#769](https://github.com/ceoloide/ergogen-gui/pull/769) deleted
  `ConfigContext`)
- Date: 2026-12-31
- Runs: three in a row. Every count was the same in all three, for Typing and
  for Settled. The first run started without the dependency cache of Vite.

| Component             | Typing | Settled |
| --------------------- | -----: | ------: |
| Commits               |      0 |       3 |
| styled.div            |      0 |     165 |
| styled.button         |      0 |      57 |
| styled.span           |      0 |      27 |
| Styled(styled.button) |      0 |      21 |
| DownloadRow           |      0 |      12 |
| styled.a              |      0 |      12 |
| styled.img            |      0 |       9 |
| GithubIcon            |      0 |       6 |
| GithubVersionButton   |      0 |       6 |
| Link                  |      0 |       6 |
| ResizablePanel        |      0 |       6 |
| Styled(Link)          |      0 |       6 |
| BulkDownloadPanel     |      0 |       3 |
| DiscordIcon           |      0 |       3 |
| Downloads             |      0 |       3 |
| Ergogen               |      0 |       3 |
| FilePreview           |      0 |       3 |
| Header                |      0 |       3 |
| PanZoom               |      0 |       3 |
| SideNavigation        |      0 |       3 |
| Styled(FilePreview)   |      0 |       3 |
| Styled(PanZoom)       |      0 |       3 |
| SvgPreview            |      0 |       3 |
| styled.h3             |      0 |       3 |
| styled.header         |      0 |       3 |
| styled.input          |      0 |       3 |
| AppContent            |      0 |       2 |
| Banners               |      0 |       2 |
| LoadingBar            |      0 |       2 |
| RenderedRoute         |      0 |       2 |
| Routes                |      0 |       2 |
| SideNavigationPanel   |      0 |       2 |
| AppLifecycle          |      0 |       1 |
| ConfigEditor          |      0 |       1 |
| Ee                    |      0 |       1 |
| Ve                    |      0 |       1 |

### Comparison with baseline

- **Typing and commits**: Typing still commits nothing (`0` commits, `0`
  renders). Settled stays at `3` commits (the debounced config save, generation
  start, and generation completion).
- **Total component renders**: `391` settled renders across 36 components, down
  from `404` across 35 components (`-13`, or `-3.2%`).
- **`ConfigContextProvider`**: removed (`3` to `0`, deleted in
  [#769](https://github.com/ceoloide/ergogen-gui/pull/769)); its sibling
  replacement `AppLifecycle` renders `1` time (on the debounced `configInput`
  save only).
- **`ConfigEditor`**: dropped from `3` to `1` (with Monaco wrappers `Ee` and
  `Ve` each dropping from `3` to `1`, and `Styled(ConfigEditor)` from `3` to
  `0`). `StyledConfigEditor` is wrapped in `memo`, so the editor renders once
  when `configInput` updates and skips the two generation-state commits.
- **App shell (`AppContent`, `Banners`, `LoadingBar`, `Routes`,
  `RenderedRoute`)**: each dropped from `3` to `2`. `AppContent` skips the
  debounced config save because `hasConfigInput` stays `true`, and renders only
  for the two `isGenerating` transitions of `LoadingBar`. `SideNavigationPanel`
  (`2`) and `BulkDownloadPanel` (`3`, subscribing to `configs`) are newly
  extracted wrapper components.
- **`Header` and `Downloads`**: both stay at `3` renders. `Header` subscribes to
  `configInput` via `useLatestConfigInput()` as well as `isGenerating` and
  `results`; `Downloads` subscribes to `configInput` and `results` and also
  renders inside `Ergogen`, which stays at `3`.

## How to read the counts

- A component counts once for each commit in which React rendered it. The
  second call that `StrictMode` makes in the dev server does not count.
- The number is the sum over all instances of the name. `styled.div` holds every
  `styled.div` of the app.
- `Ee` and `Ve` are components of `@monaco-editor/react`, whose published files
  have short names.
- A memo with its own comparison, or around a `forwardRef`, counts once, as the
  component inside it.

## When React changes

`e2e/journeys/renderCounter.ts` reads internals of React: the hook of the React
DevTools, and the `tag`, `flags`, `child`, and `alternate` of each fiber. An
update of React can change them. `tests/render-counter.test.ts` checks the count
against the installed React. Counts from two versions of React compare only when
the commit in this record, run with the new version, still gives this table.
