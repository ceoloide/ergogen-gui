# Repository loading

The user names a repository on GitHub, Codeberg, or a Forgejo host, or links
to a YAML file in one. The app reads the configuration and the footprints,
outlines, and templates next to it, opens the configuration in the editor,
adds the injections to Custom Libraries, and generates.

## Sub-features

- `repo-github` loads `user/repo` or a GitHub URL that the user types in the
  field `Repository URL or path` of the Welcome page, with GitHub chosen in
  `Repository provider source`, which is the default.
- `repo-codeberg` and `repo-forgejo` load from Codeberg, or from the Forgejo
  or Gitea host that the address names, when the user chooses that provider.
- `repo-config-search` reads `config.yaml` or `config.yml` at the root, then
  in the folder `ergogen`, and then searches the repository for a YAML file. It
  searches the branch `main`, and the branch `master` when `main` fails.
- `repo-file` loads the YAML file that a link to a file names.
- `repo-injections` loads each `.js` file of the folder `footprints` next to
  the configuration as a footprint, named by its path in that folder without
  `.js`. While the feature flags are on, it loads the folders `outlines`, which
  can also hold `.svg` files, and `templates` the same way. A submodule below
  `outlines` loads its `.svg` files too.
- `repo-submodules` loads the footprints of each submodule in `.gitmodules`
  whose path is below the folder `footprints`, from the host that the URL of
  the submodule names. It reads the branch `main`, and the branch `master`
  only when the submodule has no branch `main`. It skips a submodule with a
  relative URL.
- `repo-address` loads the repository that `?github=`, `?codeberg=`,
  `?forgejo=`, or `?gitea=` in the address names, when the app opens. A
  `forgejo` or `gitea` value without a host, such as `owner/repo`, sends no
  request and shows the error of the Welcome page. With a saved configuration,
  the app opens it, and the error of a failed load from the address stays
  until the user closes it.
- `repo-conflict` asks the user to skip, overwrite, or keep both when an
  injection has the name of a stored one.
- `repo-error` shows an error banner that starts with
  `Failed to load from GitHub repository:`, or the name of the other
  provider, and a warning when GitHub limits the requests.

## How to get to it (user POV)

- On the Welcome page, type `user/repo` or a link in `Repository URL or path`
  under `From Repo`, and choose `Load configuration from repository` or press
  Enter.
- Choose another provider in `Repository provider source` first.
- Type or paste a link to a repository on Codeberg or a Forgejo host, which
  chooses that provider.
- Open the address of the app with `?github=user/repo`, or with
  `?forgejo=host/user/repo`.

## Driving it with pnpm verify

Journey: `pnpm verify repository` runs
`e2e/journeys/repository.journey.ts`.

Preconditions:

- A new browser context with empty storage at `/`, so Custom Libraries is
  empty and no conflict dialog shows.
- The repository `journey-owner/journey-keyboard`, which the journey serves
  through routes for `raw.githubusercontent.com` and `api.github.com` before it
  opens the app. Its branch `main` holds `config.yaml`, which places the
  footprint `journey_marker` at each of four keys of the PCB `board`, and
  `footprints/journey_marker.js`, whose designator is `JM`. Every other path
  answers 404.
- The same files on `codeberg.org` and on the Forgejo host
  `forgejo.journey.test`, which exists only in the journey. The journey serves
  each host through a route for its API, `/api/v1/repos/<owner>/<repo>/raw/`
  and `/contents/`, on the branch `main`. It loads each host in a new browser
  context with empty storage, which reaches no other host.

- **Open the app.** Go to `/`. The heading `Ergogen Web UI` is visible.
- **Open the provider menu with the keyboard.** Focus the button
  `Repository provider source: GitHub` and press Enter, then ArrowDown. The
  focus moves to the option `GitHub`, then to `Codeberg`.
- **Choose Codeberg with the keyboard.** Press Enter. The menu closes, and the
  button, now `Repository provider source: Codeberg`, has the focus.
- **Choose GitHub again with the keyboard.** Press Space, ArrowUp, and Space.
  The button `Repository provider source: GitHub` has the focus.
- **Leave the provider menu with Tab.** Press Enter, then Tab. The menu closes,
  and the textbox `Repository URL or path` has the focus.
- **Load journey-owner/journey-keyboard From Repo.** Fill the textbox
  `Repository URL or path` and choose the button
  `Load configuration from repository`. The editor shows
  `what: journey_marker` within 30 seconds. `observed.read` lists the files
  that the app read.
- **Wait for the outputs.** The label `Download board.kicad_pcb` appears
  within 30 seconds, and no error banner shows.
- **Download board.kicad_pcb from Outputs.** The saved PCB holds the footprint
  `journey_marker` with the references `JM1` to `JM4`, which only the served
  footprint can give. `observed.pcb` keeps them.
- **Open the app for Codeberg.** In the new browser context, go to `/`. The
  heading `Ergogen Web UI` is visible.
- **Load the Codeberg link From Repo.** Fill the textbox
  `Repository URL or path` with
  `https://codeberg.org/journey-owner/journey-keyboard` and choose the button
  `Load configuration from repository`. The editor shows
  `what: journey_marker` within 30 seconds, and each request that names
  `journey-owner/journey-keyboard` went to the host of the link.
- **Download board.kicad_pcb of the Codeberg link.** The label
  `Download board.kicad_pcb` appears within 30 seconds, no error banner shows,
  and the saved PCB holds `journey_marker` with the references `JM1` to `JM4`.
  `observed.codeberg` keeps the link, the files that the app read, the
  requests that name the repository, and the footprints.
- **Open the app for Forgejo**, **Load the Forgejo link From Repo**, and
  **Download board.kicad_pcb of the Forgejo link** do the same with the link
  to the repository,
  `https://forgejo.journey.test/journey-owner/journey-keyboard`.
  `observed.forgejo` keeps the result.
- **Open the app for Forgejo config.yaml**, **Load the Forgejo config.yaml
  link From Repo**, and **Download board.kicad_pcb of the Forgejo config.yaml
  link** do the same with the link to the file,
  `https://forgejo.journey.test/journey-owner/journey-keyboard/src/branch/main/config.yaml`.
  `observed.forgejoConfig` keeps the result.
- **Proof.** `reports/verify/repository/` holds a screenshot and an ARIA
  snapshot after each step, and `result.json` with the observed values.

The journey loads `repo-codeberg` and `repo-forgejo` through a link. It chooses
Codeberg in the menu `Repository provider source` but loads nothing with that
choice. It loads from no Gitea host.
It loads `repo-file` only from the Forgejo host. It does not drive the
fallbacks of `repo-config-search`, outlines and templates of
`repo-injections`, `repo-submodules`, `repo-address`, `repo-conflict`, or
`repo-error`. Do not report them as verified by this journey.

`pnpm test:e2e` covers part of the feature too. `e2e/github-loading.spec.ts`
loads mocked repositories from the field and from `?github=`, with a
submodule and with a link to a file, and checks the conflict dialog of a
second load. `e2e/repository-address.spec.ts` opens the app with
`?forgejo=` and `?gitea=`, for a new user and for one with a saved
configuration. A value with the host loads from that host. A value without a
host sends no request and shows the error of the Welcome page. A value with a
host but no repository keeps its load error after the saved configuration
generates. `src/features/repository/github.test.ts` and `src/features/repository/gitProvider.test.ts`
check the parsing of the address and the order of the searches without a
browser.

## Gotchas

- The fixture of `e2e/fixtures.ts` blocks every request to another host.
  Register the routes of the repository on the page before the journey loads
  it, or the load fails with an error banner.
- The app lists a folder through the contents API of `api.github.com` and
  reads each file from `raw.githubusercontent.com`. A route must answer both.
- On Codeberg and a Forgejo host, the app lists a folder through
  `/contents/<folder>?ref=<branch>` and reads each file from
  `/raw/<path>?ref=<branch>`, both below `/api/v1/repos/<owner>/<repo>` on that
  host. A route must answer both.
- A request to a host that the journey does not serve is blocked, and the
  load goes on without that file. The step `Load the <name> link From Repo`
  fails when a request that names the repository went to another host than
  the host of the link, so a missing file shows there and not only as a
  missing footprint later.
- The name of the button `Repository provider source` ends with the chosen
  provider, such as `Repository provider source: GitHub`, so it changes with
  the choice. The items of its menu have the role `option`.
- A second load of `journey_marker` in the same browser asks the user to skip,
  overwrite, or keep both, because Custom Libraries already holds it. Load
  each host in a new browser context, or serve another footprint name.
- Each missing folder, such as `outlines`, and `.gitmodules` answer 404. The
  app treats that as an empty folder, so it shows no error.
- The editor shows the configuration before the generation ends. Wait for an
  output, and read the PCB, to prove that the footprint reached Ergogen.
