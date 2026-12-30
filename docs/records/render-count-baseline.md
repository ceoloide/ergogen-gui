# Render count baseline

This record holds how often React renders each component while a user types in
the configuration editor, before the refactoring of
[#337](https://github.com/ceoloide/ergogen-gui/issues/337). Run the same command
after the refactoring, and compare the counts with the table below.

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
