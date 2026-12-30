# State design prototypes

This record compares three designs for the state of the generation, as
[#325](https://github.com/ceoloide/ergogen-gui/issues/325) asks: the line count,
the renders per keystroke, and the test code that needs React. It chooses no
design. [#325](https://github.com/ceoloide/ergogen-gui/issues/325) recommends the
external store, and
[#328](https://github.com/ceoloide/ergogen-gui/issues/328) holds the decision.

## Prototypes

Each prototype is one commit on
`8e9c8f5cce0ea12d7d4af59c18aeb177c51d0903`. The branches are not for merging.

| Design         | Branch                     | Commit                                     | New dependencies                          |
| -------------- | -------------------------- | ------------------------------------------ | ----------------------------------------- |
| Reducer        | `proto/325-reducers`       | `051a3a8a0ac5505c6da807e34f49a19e6e5197a3` | None                                      |
| External store | `proto/325-external-store` | `3e67a9dda9cb30dd970c1ed9436c0ddb4cb7e9d4` | None                                      |
| Statechart     | `proto/325-statechart`     | `51eae143766ae50f39e27b7c4026426086f63288` | `xstate` 5.33.5 and `@xstate/react` 6.1.0 |

- **Reducer**: `useReducer` in `ConfigContextProvider` holds the state that the
  page shows. Two contexts publish it, one for the progress and one for the
  messages. The request in flight stays in a ref with
  `src/utils/generationSession.ts`, because a worker handler needs it before
  React renders.
- **External store**: a store of 44 lines, which components read with
  `useSyncExternalStore`, holds one state machine. The machine is a pure function
  and includes the request in flight, so it replaces
  `src/utils/generationSession.ts`.
- **Statechart**: an `xstate` actor holds the same machine, and also replaces
  `src/utils/generationSession.ts`.

All three move the same state out of `src/context/ConfigContext.tsx`: the
progress flags, the error, the two warnings, and the raw results. The changes to
`App`, `Ergogen`, `Header`, `Banners`, and the existing tests are the same, byte
for byte, on the three branches. In each design, a small component reads the
progress for the loading bar, and another for the archive button. `ConfigContext`
still publishes the results, because it merges them with the routed boards.

## Line count

| Lines                                   |    Reducer | External store | Statechart |
| --------------------------------------- | ---------: | -------------: | ---------: |
| Modules of the state, in total          |        306 |            296 |        301 |
| `ConfigContext.tsx`, 2,497 before       |      2,455 |          2,428 |      2,431 |
| Implementation, added and deleted       | +282, −162 |     +472, −389 | +479, −388 |
| Implementation, net                     |       +120 |            +83 |        +91 |
| Tests, added and deleted                |  +280, −12 |     +257, −244 | +260, −244 |
| Documents and package files             |     +0, −0 |         +9, −9 |   +57, −10 |
| All files, changed (added plus deleted) |        736 |          1,380 |      1,438 |

Comments and blank lines count. The modules of the state are `src/state/`
without its tests, plus the 150 lines of `src/utils/generationSession.ts` that
only the reducer keeps. Implementation is every file of `src/` that is no test.
Of it, 47 added and 41 deleted lines are the changes to components that all
three share. These commands give the implementation and the tests:

```shell
git diff --numstat --no-renames <base> <commit> -- src ':(exclude,glob)src/**/*.test.*'
git diff --numstat --no-renames <base> <commit> -- ':(glob)src/**/*.test.*'
```

## Renders per keystroke

The command is `pnpm verify --renders`, with the protocol of the
[render count baseline](render-count-baseline.md): 20 characters, one every
50 ms, counted at Typing and at Settled.

- React: `react` and `react-dom` 19.3.1, as in the baseline
- Date: 2026-12-30
- Runs: three in a row for each prototype and for the base commit. Every count
  was the same in the three runs. The base commit gave the table of the baseline.

At Typing, every design has 0 commits and 0 renders, like the baseline: a
keystroke renders nothing until the editor hands over its text. At Settled:

| Component                   | Baseline | Reducer | External store | Statechart |
| --------------------------- | -------: | ------: | -------------: | ---------: |
| Commits                     |        3 |       3 |              3 |          3 |
| **All renders**             |      404 |     282 |            278 |        278 |
| Change against the baseline |          |    −122 |           −126 |       −126 |
| Renders per typed character |     20.2 |    14.1 |           13.9 |       13.9 |
| styled.div                  |      167 |     112 |            112 |        112 |
| styled.button               |       57 |      38 |             38 |         38 |
| styled.span                 |       27 |      18 |             18 |         18 |
| Styled(styled.button)       |       21 |      15 |             15 |         15 |
| DownloadRow                 |       12 |       8 |              8 |          8 |
| styled.a                    |       12 |       8 |              8 |          8 |
| styled.img                  |        9 |       6 |              6 |          6 |
| GithubIcon                  |        6 |       4 |              4 |          4 |
| GithubVersionButton         |        6 |       4 |              4 |          4 |
| Link                        |        6 |       4 |              4 |          4 |
| ResizablePanel              |        6 |       4 |              4 |          4 |
| Styled(Link)                |        6 |       4 |              4 |          4 |
| ConfigContextProvider       |        3 |       3 |              2 |          2 |
| LoadingBar                  |        3 |       3 |              3 |          3 |
| Each other baseline row     |        3 |       2 |              2 |          2 |
| DownloadArchiveButton       |        0 |       3 |              3 |          3 |
| GenerationLoadingBar        |        0 |       3 |              3 |          3 |
| GenerationProvider          |        0 |       3 |              0 |          0 |

The three commits are the text from the editor, the start of the generation, and
its results. The prototypes change only the second one: it now renders the
loading bar and the archive button instead of the whole page. The first and the
third still change `ConfigContext`, which every panel reads. So the gain comes
from moving the state out of that context, and not from the design that holds it.
The one difference between the designs is 4 renders: a reducer lives in a
component, so `ConfigContextProvider` and `GenerationProvider` render when the
generation starts.

## Test code that needs React

The three branches test the same 12 behaviors of the slice, under the same
titles. A case is in a React test only when the design leaves no other way.

| New and replaced tests of the slice | Reducer | External store | Statechart |
| ----------------------------------- | ------: | -------------: | ---------: |
| Lines that need React               |     154 |              0 |          0 |
| Cases that need React               |       6 |              0 |          0 |
| Lines in Node only                  |     321 |            220 |        223 |
| Cases in Node only                  |      13 |             15 |         15 |
| Share of the lines that need React  |    32 % |            0 % |        0 % |

- The Node lines of the reducer include the 232 lines and 7 cases of
  `src/utils/generationSession.test.ts`, which the other two designs replace.
- The 6 React cases are the ones where the request in flight decides what the
  page shows, such as a late reply. In the reducer design, the two meet only in
  the provider.
- A reducer could hold the request too, with a ref beside it that worker handlers
  read. That would move these cases to Node, and would be a store written by hand
  inside the provider. The prototype does not do it.
- Every design still needs React for the wiring to the workers. The existing
  tests of it are the same on all three branches:
  `src/generationLifecycle.test.tsx`, with 257 lines and 6 cases, and
  `src/context/ConfigContext.test.tsx`, with 4,510 lines.

## Behavior

| Check                                             | Reducer | External store | Statechart |
| ------------------------------------------------- | ------- | -------------- | ---------- |
| `src/generationLifecycle.test.tsx`, unchanged     | 6 of 6  | 6 of 6         | 6 of 6     |
| The 6 React cases of the reducer, on every branch | 6 of 6  | 6 of 6         | 6 of 6     |
| All unit tests                                    | 2,419   | 2,415          | 2,415      |

All unit tests passed. The existing tests changed only in how they read the
state that moved. `pnpm validate:changed` passed for the reducer and the external
store. For the statechart it ran every linter, because `package.json` changed, and
failed at `actionlint`, `zizmor`, and `shellcheck`, which the machine did not
have. All its other stages passed.

One case differs from the base commit, in all three designs, and no test covers
it. When the STL worker crashes while Ergogen runs, the base commit hides the
progress bar, and keeps it hidden during an STL conversion that follows. The
prototypes show it again for that conversion, as invariant G-3 in
[State machines](../state-machines.md#12-invariants) requires.

## Tradeoffs

- **Reducer**: the smallest change, with no new concept beside React. The state
  of a generation stays in two places, the reducer and the ref, and the tests of
  both together need React.
- **External store**: the machine runs in Node, and a handler can read the state
  at any time. The repository owns the 44 lines of the store. A selector that
  returns a new object on each call renders without end, which only a comment
  warns about.
- **Statechart**: the machine runs in Node, and names its states and transitions
  in one structure that tools can draw. It adds two packages to update. The
  JavaScript of the production build, without Monaco and the service worker,
  grows by 12.7 kB with gzip, against 0.4 kB for each of the other two.

## Limits

- The counts cover one slice and one example configuration. They do not show what
  the designs do when the configurations or the settings also move.
- The line counts depend on how one author wrote each prototype. Differences of a
  few lines between the external store and the statechart mean little.
