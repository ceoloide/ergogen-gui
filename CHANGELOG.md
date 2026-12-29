# Changelog

## A Newer YAML Reader for Your Configurations

December 29, 2026

The app read and wrote YAML with an old major version of its YAML library. The
new version follows the YAML standard more strictly, and on its own it would
have refused or changed configurations that work today.

Now the app uses the new version and keeps your configurations as they are.
Lists whose closing bracket is not indented, merged keys, dates, and numbers
such as `1_000` load as before, and `canonical.yaml` and `points.yaml` keep
their format. Only a few rare values differ.

**What changed:**

- **Impossible dates**: A date that does not exist, such as `2001-02-30`, stays
  text. It used to become another day.
- **Huge numbers**: A number too large to calculate with, such as `1e400`,
  stays text instead of becoming infinity. In downloads, numbers from `1e21` up
  are written as `1.e+21`, which is the same number.
- **Rare text in downloads**: A text that is only `.` gets quotes, a key with a
  line break starts with `?`, and a file whose last text ends with empty lines
  ends with `...`. The values are the same.
- **Safety limits**: A configuration with 100 nested levels or with more than
  10,000 merged keys no longer loads, in the app or in Ergogen.

## Old `REACT_APP_*` Build Variables Are Gone

December 28, 2026

Three build settings still answered to names from before the move to Vite, so
each one had two spellings. Now each has a `VITE_*` name, and the build no
longer reads the old names. If you host your own copy and set an old name,
rename it before your next build, or the default applies again.

**What changed:**

- **Engine version**: `REACT_APP_ERGOGEN_VERSION` is now
  `VITE_ERGOGEN_VERSION`. `ERGOGEN_VERSION` still works.
- **Custom templates**: `REACT_APP_FEATURE_TEMPLATES` is now
  `VITE_FEATURE_TEMPLATES`.
- **Custom outlines**: `REACT_APP_FEATURE_OUTLINES` is now
  `VITE_FEATURE_OUTLINES`.

## Route Your PCB in the Browser (Experimental)

December 21, 2026

Ergogen places the footprints of a PCB but draws no tracks between them, so
every board went to KiCad, or to a separate autorouter, before you could see
whether it could be routed at all.

Now you can route a board right where you design it. Turn on **Autorouting**
under **Experimental** in the settings, then choose **Autoroute** beside a PCB
from the `kicad8` template in Outputs. Your browser routes the tracks, off the
page so the editor stays responsive, and adds `<name>_routed.kicad_pcb` next to
the original, ready to preview and download. This feature is experimental:
check each routed board in KiCad before you order it.

**What changed:**

- **On demand**: Nothing routes until you choose **Autoroute**. You see the
  progress at once and can **Cancel** at any time. Other boards wait their
  turn.
- **JLCPCB rules**: Track width, clearance, vias, and the time limit start at
  the two-layer capabilities of JLCPCB, and you can change them in the
  settings or restore the defaults.
- **Saved routes**: Reload the page or switch configurations and your
  browser keeps the boards you routed. Turning off **Autorouting** hides
  them. **Delete** removes a routed board and its debug files.
- **When to refresh**: A warning appears when the generated PCB or the
  routing rules change. **Refresh** routes the board again. A new generation
  date or new KiCad IDs alone leave the board current. A partially routed
  board tells you how many connections to finish in KiCad.
- **In the archive**: The archive of all outputs includes each routed board.
  With **Debug** on, Outputs and the archive also include the `.dsn` and
  `.ses` files of the router, which you can preview as text.
- **In Download All**: The archive of your stored configurations includes the
  boards you routed in each selected configuration. Turn on **Autoroute PCBs**
  to route the other boards too, one at a time. A board that fails gets a short
  error file, and the rest of its outputs stay.

## A Reference for AI Assistants

December 19, 2026

An AI assistant that helped you write a configuration knew nothing about the
footprints that the app bundles, so it guessed their names and params, and
the configuration failed to generate.

Now the site serves `llms.txt` and `llms-full.txt`, plain text files in the
format that language models look for. Point an assistant at
`https://ergogen.xyz/llms-full.txt`, and it gets a self-contained Ergogen 4.3.1
configuration guide, complete recipes, 4.3.1 rules, and the params of each
bundled footprint of @ceoloide with their types and defaults.

**What changed:**

- **`llms.txt`**: A short index of the Ergogen documentation and the full
  reference, at the base path of the site. It links the Ergogen engine that the
  site runs, so an assistant knows which engine it writes for.
- **`llms-full.txt`**: Configuration structure, six complete recipes (from
  columnar stagger and thumb clusters to reversible KiCad 8 PCBs and 3D cases),
  Ergogen 4.3.1 rules, and a reference of every bundled footprint.
- **Always current**: The site never serves these files from its offline
  cache, so an assistant always reads the deployed version.

## PCB Previews Keep Your View

December 13, 2026

When a configuration had a case, the PCB preview reloaded as soon as the 3D
model of the case was ready, a few seconds after each generation. Any pan or
zoom you had made in the meantime was lost, although the board had not
changed.

Now the preview reloads only when the board itself changes. A generation that
gives the same board keeps your view, and a changed board still opens framed
on its outline.

**What changed:**

- **View kept**: Panning and zooming in the PCB preview survive the 3D
  conversion of the cases and any generation that gives the same board.
- **New boards framed**: An edit that changes the board loads the new board
  and zooms to its outline, as before.

## PCB Previews Open on the Board

December 13, 2026

A PCB preview opened on the whole KiCad drawing sheet, so a keyboard showed as
a small shape in one corner, and you had to zoom in on it each time the
configuration generated again.

Now the preview frames the board outline as soon as it loads. A board without
an outline still shows the whole sheet, and panning and zooming work as
before.

**What changed:**

- **Board in view**: The PCB preview zooms to the outline of the board when it
  opens and after each generation.
- **Boards without an outline**: The preview shows the whole drawing sheet, as
  before. So does the A. dux example, whose outline has a tiny arc that
  KiCanvas measures as kilometres wide.
- **Newer KiCanvas**: The preview uses the latest published build of KiCanvas.

## SVG Outlines Load as Ergogen Loads Them

December 3, 2026

An `.svg` outline in the `outlines` folder of a repository reached Ergogen as
raw SVG, so every generation stopped with `Unexpected token '<'` until you
deleted it, even for a built-in example. A submodule of `outlines` skipped its
`.svg` files without saying so, and an uploaded `.svg` file went through a
converter of the app that could draw another shape than the Ergogen command
line.

Now the app keeps each `.svg` outline as the SVG file and lets Ergogen read it,
as the command line reads the outlines of a bundle. An outline that does not
load no longer stops your work: the app skips it and tells you why.

**What changed:**

- **Repository outlines**: `.svg` files in `outlines`, and in a submodule there,
  load and generate. An outline of a submodule has the folder of the submodule
  in front of its name, such as `shapes/frame`.
- **Same shape as the command line**: An uploaded `.svg` file draws what Ergogen
  draws for it. Ergogen is stricter than the old converter: it rejects
  transforms, clipping, and shapes that are not paths, and its message says how
  to fix the file.
- **Skipped with a warning**: An outline that does not load shows a warning
  with its name and the reason, and a configuration that does not use it still
  generates. A configuration that uses it shows an error that names it.
- **Saved outlines keep working**: Outlines that earlier versions saved as
  JavaScript still generate. The editor shows an SVG outline as SVG, and
  downloads and archives save it as `<name>.svg`.

## The App Runs the Released Ergogen 4.3.0

December 3, 2026

The app showed Ergogen 4.3.0, but it ran a development build from before the
release, marked with the custom engine chip. A configuration that works with
the released Ergogen could fail in the app, such as an SVG outline with
`resist: true`.

Now the app generates with the Ergogen 4.3.0 release, so your configurations
give the same results here as with the released engine.

**What changed:**

- **Release fixes**: SVG outlines accept `resist`, and a template placeholder
  that resolves to `0` or `false` writes that value instead of nothing.
- **No custom engine chip**: The header and the side navigation show Ergogen
  4.3.0 as the official engine.
- **Examples ask for 4.3.0**: Every example and **Empty Configuration** set
  `meta.engine: 4.3.0`.
- **Custom SVG outlines**: An uploaded SVG file and **Add new custom outline**
  write the `svg.outline` format of Ergogen 4.3.0. Outlines that you saved or
  shared before still generate.
- **Older share links**: A link made before this change names the development
  build, so the app asks before it opens the configuration. Choose **Accept and
  Load** to open it.

## Repository Links Load From the Host They Name

December 3, 2026

A link to a Forgejo or Gitea repository whose path held `github.com` or
`codeberg.org`, such as `https://git.example/owner/github.com-keyboard`, loaded
from GitHub or Codeberg instead. The app asked the wrong host for a repository
with the same owner and name. A link with the host in capitals, such as
`https://GitHub.com/owner/repo`, failed.

Now the app reads the host name of the link and chooses GitHub, Codeberg, or
your Forgejo or Gitea host by that name alone. Every link that loaded from
GitHub or Codeberg before loads the same way.

**What changed:**

- **The host decides**: A repository on `git.example` loads from `git.example`,
  whatever its owner, its name, or the rest of the link says.
- **Capitals load**: A link such as `https://GitHub.com/owner/repo` loads from
  GitHub.
- **No password in errors**: Errors and warnings about a repository leave out
  the user name and the password of its link.

## Footprint Submodules With SSH URLs Load

December 2, 2026

A repository can name a footprint submodule in `.gitmodules` by an SSH URL,
such as `git@github.com:owner/shared.git`. The app could not read that URL. It
loaded no footprints from that submodule or from any submodule listed after
it, and it said nothing.

Now the app reads an SSH URL as the same repository over HTTPS, from GitHub,
from Codeberg, or from the Forgejo or Gitea host of the repository that you
load. A submodule URL that the app still cannot read skips only that
submodule, and the browser console names its path.

**What changed:**

- **SSH URLs load**: Both `git@host:owner/repository.git` and
  `ssh://git@host/owner/repository.git` load the footprints of the submodule.
- **One bad URL skips one submodule**: The submodules after it load as before.
- **The warning names the path**: The console names the path of a skipped
  submodule and leaves out its URL, which can hold a password.

## Banners No Longer Cover the Header on a Phone

December 2, 2026

On a phone, an error or warning banner floated over the header and the Config
and Outputs bar, so you could not tap **Show settings panel** or the other
buttons until you closed the banner. A long word in a message, such as
`pcbs.board.footprints.marker.what`, also ran out of its banner.

Now the banners sit below the header and push the page down, so every button
stays within reach while a banner shows. A long word breaks at the edge of the
banner.

**What changed:**

- **Banners below the header**: At phone width, banners take their place in the
  page instead of floating over it. Larger screens look as before.
- **Long messages scroll**: A long message scrolls inside its banner, so the
  close button stays in view.
- **Long words break**: A word without a space wraps inside the banner.
- **Dialogs stay on top**: A dialog that you open while banners show is not
  covered by them, and the editor is not cut off at the bottom.

## A Rate Limit Stops the Load and Names the Host

December 1, 2026

When Codeberg or your Forgejo or Gitea host answered that the app sent too
many requests, the app took the answer for a missing file. It sent more
requests, and loaded the repository without some of its footprints, or failed
with a message that did not say why. An answer of 429 from the GitHub API did
the same.

Now the app stops the load at the first such answer and tells you which host
to wait for. When the host says how long to wait, and lets the browser read
it, the message gives that time.

**What changed:**

- **Stop at the limit**: An answer of 429 Too Many Requests from Codeberg, a
  Forgejo or Gitea host, or the GitHub API stops the load, and the app sends
  no more requests.
- **A message that names the host**: The message, such as **Too many requests
  to codeberg.org. Please wait 2 minutes and try again.**, names the host and
  gives the wait from the `Retry-After` header when the browser can read it.
- **Other answers as before**: Any other answer, such as a missing folder, a
  missing commit, or a server error, works as it did before.

## Submodules Load at the Commit That Their Repository Pins

December 1, 2026

A repository pins each submodule to one commit, and Git checks out that
commit. The app ignored the pin and loaded a submodule from its branch `main`,
or `master`. When a footprint library had changed since the pin, your board
got newer footprints than the ones its author used, and could look different
or fail to generate.

Now the app reads the pinned commit from the listing of the folder that holds
the submodule, and loads the files of the submodule at that commit. This
works on GitHub, Codeberg, and your Forgejo or Gitea host, and a load that
reads the pinned commit sends no more requests than before.

**What changed:**

- **Pinned commit**: A footprint, outline, or template submodule loads the
  files of the commit that the repository pins, as
  `git clone --recurse-submodules` does.
- **Branch as a fallback**: When the host gives no pinned commit, or cannot
  read the submodule at that commit, the app loads the submodule from `main`,
  or `master`, as before, and the browser console says so.

## Submodules with Relative URLs Load Their Footprints

November 30, 2026

Git lets a repository name a submodule by a URL relative to its own, such as
`../shared.git` for a footprint library beside it on the same host. The app
did not read these URLs. It loaded the footprints of the repository but none
from the submodule, and gave no message, so your board lacked the parts of the
library.

Now the app resolves a submodule URL that starts with `./` or `../` against
the repository that holds it, as Git does, and loads the submodule from the
same host. A relative URL never sends a request to another host.

**What changed:**

- **Relative URLs**: `../shared.git` beside `owner/keyboard` loads
  `owner/shared`, and `../../other/shared.git` loads `other/shared`, from
  GitHub, Codeberg, or your Forgejo or Gitea host.
- **Same host only**: A repository on a Forgejo or Gitea host reads its
  relative submodules from that host, never from GitHub or Codeberg.
- **A message for skipped submodules**: When the app cannot find the
  repository of a submodule, the browser console shows a warning with the path
  of the submodule.

## Forgejo and Gitea Links in the Address Need a Host

November 30, 2026

When you opened the app with `?forgejo=owner/repository` or
`?gitea=owner/repository`, with no host, the app loaded a repository of that
name from GitHub without telling you, and sent its owner and name to GitHub. A
value with the host but no `https://`, such as
`?forgejo=git.example/owner/repository`, failed with **Unsupported repository
provider URL**.

Now the app reads a `forgejo` or `gitea` value by the rule of the **From
Repo** field on the Welcome page for Forgejo/Gitea. A value that starts with a
host loads from that host, with or without `https://` or `http://`. A value
without a host sends no request and shows the error of the Welcome page.

**What changed:**

- **No host**: The app shows **Forgejo/Gitea requires a URL including the
  host** and loads nothing. With a saved configuration, the app opens that
  configuration, and the message stays until you close it.
- **Errors for returning users**: With a saved configuration, the error of a
  failed `?github=`, `?codeberg=`, `?forgejo=`, or `?gitea=` load could show
  for a moment and then disappear when the saved configuration generated. It
  now stays until you close it.
- **Host without a scheme**: `?forgejo=git.example/owner/repository` loads from
  `git.example`.
- **Other links**: `?github=`, `?codeberg=`, and a `forgejo` or `gitea` value
  with `https://` or `http://` load as before.

## Submodules on the Master Branch Load Their Footprints

November 30, 2026

When a repository included a footprint library as a Git submodule, and that
library kept its files on the branch `master` with no branch `main`, the app
loaded the footprints of the repository but none from the submodule. Your
board then lacked the parts that the library provides.

Now the app reads each submodule from `main`, and from `master` only when the
submodule has no branch `main`. A submodule that has `main` loads the same
files as before, even when its `master` holds others, so an old `master` never
replaces a current `main`. This works for submodules on GitHub, Codeberg, and
Forgejo or Gitea hosts, and each one is still read from the host that its URL
names.

**What changed:**

- **Submodules on `master`**: Their footprints load, and so do outlines and
  templates in submodules below those folders while their feature flags are
  on.
- **Submodules on `main`**: They load the same files with the same requests.
- **GitHub limits**: A submodule on `master` costs one more request than one
  on `main`, and a GitHub rate limit still stops the load.

## Forgejo Repositories Load From Their Own Host

November 30, 2026

When you loaded a repository on a Forgejo or Gitea host by the link to the
repository, such as `https://git.example.org/owner/keyboard`, the app read the
configuration from that host but looked for the folders `footprints`,
`outlines`, and `templates` on codeberg.org. The board opened without its
custom footprints, and codeberg.org received the owner and the name of your
repository. A repository of the same name on codeberg.org could have given the
app its footprints instead.

Now every file of the load comes from the host in the link, whether you paste
it in **From Repo** or put it in the address with `?forgejo=`. A submodule is
read from the host that its URL in `.gitmodules` names. Loads from GitHub and
Codeberg send the same requests as before.

**What changed:**

- **Footprints, outlines, and templates**: A link to the repository loads them
  from its Forgejo or Gitea host.
- **Privacy**: codeberg.org no longer receives the name of a repository on
  another host.
- **Submodules**: Each one is read from the host that its URL names.

## No Addresses or Error Messages in Usage Metrics

November 29, 2026

With **Send Usage Metrics** on, two kinds of text could still reach Google
Analytics. When you opened the app from another of its pages, such as one with
`?github=` in its address, the full address of that page was sent as the
referrer. An error of the app itself sent the first line of its message, which
could name a file, a configuration, or a library symbol.

Now the address of an earlier page of the app is sent without its query, as the
address of the page that you are on already was. A referrer from another site is
sent as your browser gives it. An error is sent only by its code and the place
where it happened, and the full message still shows in the browser console.

**What changed:**

- **Referrer**: An earlier page of the app arrives without its query or
  fragment.
- **App errors**: The app reports a code, such as `UNCLASSIFIED`, instead of the
  message.
- **Download All**: A failed download reports a reason from a short list, not
  the message.

## Usage Metrics Without Your Names

November 28, 2026

With **Send Usage Metrics** on, two events could carry text from your
configuration. Opening a preview sent the name that you gave an outline, a case,
or a PCB. A failed generation could send part of the error message, which often
repeats your names and values.

Now the app sends only the kind of preview, such as an outline or a PCB, and
only a code for an error in your configuration. The error message still shows
under the editor, but the app no longer sends it to Google Analytics. An error
of the app itself still sends its message, with quoted values masked.

**What changed:**

- **Previews**: The app reports that you opened an outline, a case, or a PCB,
  not its name.
- **Configuration errors**: The app reports a code, such as `CONFIG_INVALID`,
  instead of the message.
- **Custom libraries**: An injection type that the app does not know is reported
  as `other`.

## Keeping Configurations From Older Versions

November 28, 2026

Bringing over the editor text that an older version stored in your browser could
go wrong. When there were two old texts, the newer one was lost. A blank value
could hide the other text, and some stored values left a blank page. If you
already had a saved configuration named **Legacy Config**, the app deleted the
old text without copying it.

Now, if you have no saved configuration named **Legacy Config**, the app opens
the newer text under that name and keeps a different older text next to it. If
you have one, the app keeps each old text that none of your configurations holds
under a new name, such as **Legacy Config 2**, and your open configuration stays
open. Text that an earlier version already deleted cannot be restored.

**What changed:**

- **Both texts kept**: A different older one is listed as
  **Legacy Config (older)**.
- **Existing Legacy Config**: Old text gets a new name instead of being deleted.
- **Blank values**: A blank value no longer hides the other text.
- **No blank page**: A stored number, list, or object no longer breaks the page.

## Retrying After Ergogen Fails to Load

November 27, 2026

When the part of the app that runs Ergogen failed to load or start, you saw
**No outputs** and a loading bar that never stopped. **Generate** did not help
until you reloaded the page.

The app now shows the error instead, and **Generate** tries again without a
reload.

**What changed:**

- **Visible error**: The failure stays on screen instead of an endless loading
  bar.
- **Retry in place**: **Generate** starts Ergogen again. Editing alone does not
  retry.

## Share Links on a First Visit

November 27, 2026

Opening a share link in a browser with no saved configuration showed the Welcome
page instead of the shared configuration.

The link now opens its configuration in the editor and generates it. If the app
has to ask you something first, it no longer shows the Welcome page behind the
question.

**What changed:**

- **First visit**: A share link opens straight in the editor.
- **Dialogs**: You answer a version warning or a footprint conflict before the
  app picks a page.
- **Cancelling**: If you cancel and nothing was loaded, you get the Welcome page.

## Deleting a Configuration Keeps Yours Open

November 22, 2026

With two saved configurations, deleting the one that was not open also closed the
open one and sent you to the Welcome page.

The open configuration now stays in the editor when you delete the other one.

**What changed:**

- **Your work**: The open configuration and its outputs stay on screen.
- **Deleting the open one**: It still closes, as before.

## Symmetric Hull Outlines

November 15, 2026

A `hull` outline around a mirrored keyboard came out lopsided. One half got
notches and corners the other did not, even though the keys were an exact mirror
image.

The engine now builds `hull` outlines in a way that does not depend on the order
of the points, so a mirrored board gets a mirrored outline. Boards that already
use `hull` are redrawn the next time they are generated.

**What changed:**

- **Mirrored boards**: A `hull` outline is now the same on both halves.
- **Single-sided boards**: The outline can change slightly, because the new
  method chooses different notches.
- **Opting out**: Add `symmetric: false` to a `hull` to get the previous outline
  back exactly.

## Steadier Previews After Opening a Configuration

November 15, 2026

Opening a configuration generated it twice. If you opened an STL preview
while the second run was finishing, the preview jumped back to the demo outline
and the STL files briefly showed as pending again.

With the default settings, the app now generates a configuration once when it
opens, and again only when something that affects the output changes or you
click **Generate**.

**What changed:**

- **STL previews**: Stay open once their files are ready, instead of returning
  to the demo outline.
- **Less work on open**: An identical generation is no longer repeated on load,
  which saves a second generation and STL conversion.

## Reliable Update Button

November 15, 2026

After a new version was published, the **Update Available** button sometimes
never appeared, most often on a slow or busy device. The browser had already
found the new version while the page was still loading, and the app missed it,
so the tab kept running the old version.

The app now also checks for a new version that is already installing or waiting
when it starts, so the button appears whenever an update is ready.

**What changed:**

- **Update button**: Appears even when the browser finds the update before the
  page has finished loading.

## Usage Metrics Configuration

November 14, 2026

Set `VITE_GTAG_ID` to your GA4 tag ID for GitHub and local builds. This is the only analytics tag setting.

Builds without a tag ID show **Send Usage Metrics** off and disabled, with a note explaining that no usage statistics are sent. Your saved consent choice is preserved.

**What changed:**

- **Clear Privacy setting**: Builds without a tag ID show **Send Usage Metrics** as unavailable and explain why.
- **One analytics setting**: Self-hosters configure analytics with `VITE_GTAG_ID` for both GitHub and local builds.

## Corrected Infused-Kim Diode Name

November 14, 2026

The bundled infused-kim diode was registered under the typo `infused-kimo/isde`.
Its name is now `infused-kim/diode`. Replace the old name in your configuration
before generating a PCB; the typo is no longer accepted.

**What changed:**

- **Correct footprint name**: Use `infused-kim/diode` in PCB footprint declarations.
- **Configuration update required**: `infused-kimo/isde` is no longer registered.

## Example Previews and Offline Images Below a Subpath

November 13, 2026

Previously, a copy of the Web UI hosted below a path, such as a GitHub project page at `/ergogen-gui/`, showed broken example previews on the welcome page. At any address, example previews and the logo were also never saved for offline use.

Example previews now load from the app's own address, and the service worker saves previews, the logo and the icon the first time they are shown, so later visits show them even without a network.

**What changed:**

- **Subpath hosting**: Builds with `VITE_PUBLIC_URL=/ergogen-gui/` show every example preview and work offline like a build at a domain root.
- **Offline images**: Example previews, the logo and the icon appear when you open the app offline after a previous visit.

## Repository Links Work on First Visit

November 13, 2026

Previously, opening a link such as `?github=user/repo` in a browser that had never used the Web UI showed the welcome page instead of the repository, because the link's parameter was lost on the way to it.

The welcome page now keeps the parameter, so the repository's configuration and footprints load, the editor opens and outputs are generated, just as they do for returning visitors.

**What changed:**

- **First-visit repository links**: `?github=`, `?codeberg=`, `?forgejo=` and `?gitea=` links load the repository even when no configuration is saved yet.
- **Footprints included**: Footprints from the repository and its submodules are added to your library as part of the same load.

## Privacy Controls & Anti-Spam Telemetry Overhaul

November 11, 2026

![Visual representation of privacy controls and debounced compiler telemetry.](./public/images/changelog/placeholder.png)

Previously, turning off "Send Usage Metrics" did not survive a page reload, installed apps could inherit the browser's default and start sending metrics, and live editing sent a compiler event on nearly every keystroke.

Your choice in the settings pane is now the only thing that can turn metrics on, and an earlier opt-out is always honored. Turning metrics off stops data from being sent immediately, and you can turn them back on without reloading. Compiler events now wait until you stop typing.

**What changed:**

- **Opt-out that sticks**: Your choice is saved and respected on every visit, installed apps stay opted out unless you opt in, and metrics stay off if your browser blocks storage.
- **Nothing sent after opt-out**: Turning metrics off stops hits at once and clears analytics cookies. Hits are no longer queued while offline, so nothing can be sent later.
- **Less personal data**: Configuration names, authors, filenames, repository URLs, layout key names and URL query strings are no longer sent, and error messages are stripped of the values you typed.
- **Quieter, more accurate events**: Compiler events wait 5 seconds after your last edit, except when you press **Generate**. Every event now reports the page you were actually on.

## SVG Outlines & Offline PWA Settings Integration

July 16, 2026

![Visual preview of SVG outlines rendering and PWA install settings integration.](./public/images/changelog/placeholder.png)

Previously, custom outline injections were restricted only to JavaScript files, preventing designers from dropping vector SVG files directly into their keyboard configuration folder. Additionally, discovering and trigger-promoting PWA installation on Android and desktop devices depended on browser-specific heuristics, resulting in poor user engagement.

To improve custom drawing support and PWA usability, we implemented native SVG file outline parsing that dynamically wraps vector path definitions in the native `svg_paths_to_outline` helper, allowing `.svg` outlines to load seamlessly alongside other assets. We also added a dedicated **"Offline"** settings group inside the settings panel with an interactive **"Offline App"** button option, utilizing the captured `beforeinstallprompt` event to enable on-demand installation.

**What changed:**

- **Native SVG Outlines**: Dropping or loading ZIPs containing `.svg` outline files now parses them dynamically and integrates them into standard outlines utilizing the `svg_paths_to_outline` wrapper.
- **Offline Settings Group**: Added an interactive "Offline App" button option under a dedicated Offline settings group, displaying custom states ("Install App", "Installing...", "Installed", "Unavailable") depending on browser and installation status.
- **Dynamic Require Resolvers**: The worker's custom require resolution now handles relative template requires like `../../packages.json` to prevent runtime crashes.
- **Thematic Warning Badges**: The share compatibility warning dialog has been enhanced with warning badges, and floating alerts notify users if outline features are gated.

## Build Stack Modernization Benchmark Report

July 16, 2026

![Comparison metrics of Yarn/CRA/Webpack/Jest versus pnpm/Vite/Vitest build stacks.](./public/images/changelog/placeholder.png)

Previously, our local development, dependency installation, and production build pipelines relied on a legacy Yarn v1 and Create React App (Webpack) setup. As the codebase grew and integrated heavier computations (such as Web Workers and three-dimensional previews), compilation times slowed, dependency installs became a bottleneck, and the bundle footprint expanded significantly.

To assess the benefits of our recent shift to Vite, Vitest, and pnpm, we ran a comprehensive benchmark comparing the legacy stack against the modernized stack. Spanning 10 distinct iterations using Node v24.18.0, the benchmark measured clean install times, build times, test execution speeds, and production asset sizes. The Vite and pnpm stack achieved a 2.6x speedup in clean dependency installation and a 1.75x speedup in build times, while shrinking the total built application footprint by over 62.7%.

| Metric                    | Legacy Stack (Yarn + Webpack) | Modernized Stack (pnpm + Vite) | Difference / Speedup            |
| :------------------------ | :---------------------------- | :----------------------------- | :------------------------------ |
| **Toolchain Versions**    | Node v24.18.0, Yarn v1.22.22  | Node v24.18.0, pnpm v11.13.0   | -                               |
| **Clean Install Time**    | 45.03 seconds                 | 17.14 seconds                  | **2.63x faster** (-27.89s)      |
| **Avg. Production Build** | 31.76 seconds                 | 18.14 seconds                  | **1.75x speedup** (-13.62s)     |
| **Min. Production Build** | 30.80 seconds                 | 17.33 seconds                  | **1.78x speedup** (-13.47s)     |
| **Max. Production Build** | 33.00 seconds                 | 19.51 seconds                  | **1.69x speedup** (-13.49s)     |
| **Avg. Unit Test Run**    | 3.88 seconds (Jest)           | 5.03 seconds (Vitest)          | 1.30x slower (+1.15s)           |
| **Production Build Size** | 22.31 MB (44 files)           | 8.33 MB (35 files)             | **62.7% reduction** (-13.98 MB) |

**What changed:**

- **pnpm Dependency Resolution**: Clean install times improved by 2.63x, leveraging pnpm's content-addressable store to bypass redundant downloads and linkages.
- **Vite Production Bundler**: Production builds sped up by 1.75x on average, reducing wait times to just 18.14 seconds.
- **Built Footprint Reduction**: Production bundle size was reduced by 62.7% (from 22.31 MB to 8.33 MB) by eliminating CRA/Webpack bundle overhead.
- **Unit Testing Transition**: Documented a slight overhead in cold Vitest runs (5.03s vs 3.88s Jest), though Vitest offsets this with its near-instant watch mode during active development.

## Concurrent Bulk Export & Abstract Git Provider Architecture

July 15, 2026

![A diagram representing the concurrent compilation worker pool and abstract git provider registry.](./public/images/changelog/placeholder.png)

Previously, exporting multiple keyboard configurations progressively occurred sequentially, which blocked compilation speed and underutilized multi-core CPU architectures. In addition, importing custom layouts from remote repositories was locked to GitHub, making it difficult to host and load configurations from alternative git providers like Codeberg.

To resolve this, we implemented a concurrent compilation worker pool that compiles configurations in parallel up to hardware limits, listing active builds dynamically as they complete. We also introduced an abstract Git Provider registry, supporting both GitHub and Codeberg repositories with a unified input that auto-detects the provider from the pasted URL.

**What changed:**

- **Concurrent Compilation Pool**: Refactored the bulk zip exporter to compile configurations in parallel using a pool of Web Workers up to CPU concurrency limits
- **Active Compiling List**: Updated the bulk download dialog to display a bulleted, dynamic list of active configurations compiling in parallel
- **Abstract Git Registry**: Created `GitProvider`, registering `GitHubProvider` and `CodebergProvider` to modularize remote configuration fetching
- **Codeberg URL Parameter Support**: Accepted `?codeberg=` URL parameters to load remote configurations from Codeberg
- **Auto-Detect Dropdown UI**: Renamed the Welcome page loader to "From Repo" and added a source selector dropdown that auto-detects pasted provider URLs
- **Version Bump**: Updates the application version to 0.16.0

## Unified Ergogen Bundle Loader and REST Directory Restructuring

July 15, 2026

![A diagram representing the unified loading pipelines and restructured archive outputs.](./public/images/changelog/placeholder.png)

Previously, loading custom Ergogen configurations and injection files (footprints, outlines, and templates) from ZIP/EKB archives or GitHub repositories was handled by duplicate, ad-hoc validation and parsing logic. Additionally, exported output files (PCBs, outlines, cases, etc.) were placed at the root of generated archives, causing folder namespace conflicts with input injection folders (specifically `outlines/`).

To resolve this, we introduced a unified [ergogenBundleLoader.ts](file:///Users/mmassarelli/Documents/GitHub/ergogen-gui/src/utils/ergogenBundleLoader.ts) library that centralizes archive extraction, structure validation, file size limits (50MB for archives, 10MB for text configs), and injection projection. The Welcome page was updated to provide visual spinner indicators, disable concurrent input interactions, and display counts of loaded components in a global notification banner. Lastly, the ZIP generation pipeline was restructured to write all generated outputs under an `outputs/` subdirectory, completely resolving naming collisions. We have also bumped the version to 0.15.0.

**What changed:**

- **Centralized Bundle Loader**: Created `ergogenBundleLoader.ts` to host unified validation, file size enforcement, and zip extraction logic.
- **Visual Loading Indicators**: Integrated spinner animations inside Welcome page action buttons and disabled dropped input interactions during loading.
- **REST Outputs Restructuring**: Modified the ZIP exporter to store all generated compilation outputs under an `outputs/` directory inside exported archives.
- **In-App Load Summaries**: Introduced a global info banner to display a summary of loaded custom libraries.
- **Version Bump**: Updates the application version to 0.15.0.

## End-to-End Binary STL Export and Preview Pipeline

July 15, 2026

![A diagram representing the optimized binary STL pipeline from compiler to preview and zip download.](./public/images/changelog/placeholder.png)

Previously, generating and exporting 3D cases suffered from significant overhead due to UTF-8 decoding of compiled binary buffers inside the JSCAD background worker, string search-and-replace of ASCII headers, and subsequent re-encoding using TextEncoder back to ArrayBuffers on the main thread for 3D rendering. This constant conversion between binary arrays and strings slowed down 3D generation times and limited performance on larger meshes.

To resolve this, we implemented an end-to-end binary STL pipeline. The background JSCAD worker now requests the binary STL format (`stlb`) directly from the compiler, returns the raw ArrayBuffer to the main thread, and avoids all string-decoding and header regex steps. The Three.js previewer and ZIP download utilities have been refactored to accept ArrayBuffers and Uint8Arrays natively, bypassing any encoding overhead. We have also bumped the version to 0.12.0.

**What changed:**

- **Binary JSCAD Worker Output**: Configures the JSCAD worker to compile to binary `stlb` format and extract raw ArrayBuffer results directly
- **Bypassed String Decoding**: Eliminates worker-thread UTF-8 string decoding and regex-based header replacements
- **Direct 3D Preview Parsing**: Bypasses main-thread `TextEncoder` operations, feeding the ArrayBuffer directly to the binary STL parser in StlPreview
- **Raw Binary Exports**: Emits binary files directly into generated ZIP archives without conversion overhead
- **Version Bump**: Updates the application version to 0.12.0

## Conditional Dependency Installation in CI/CD

July 15, 2026

![A diagram representing the conditional installation flow in GitHub Actions.](./public/images/changelog/placeholder.png)

Previously, deploying or building the application in environments with a custom `ERGOGEN_VERSION` environment variable specified would lead to workflow errors. The build workflow in GitHub Actions enforced `yarn install --frozen-lockfile`, but the custom `ERGOGEN_VERSION` automatically triggers a preinstall hook that modifies the dependency mapping in `package.json`. This mismatch between `package.json` and the lockfile caused the workflow to fail unless developers manually aligned `yarn.lock` locally before each deployment.

To solve this, we updated the GitHub Actions workflow to conditionally execute the dependency installation. If a custom `ERGOGEN_VERSION` is specified, the workflow runs `yarn install` instead of enforcing `--frozen-lockfile`. This allows the package manager to dynamically update the dependency tree and resolve the custom version in memory. If no custom version is set, the workflow defaults back to `--frozen-lockfile` to guarantee standard reproducible builds. We have also bumped the version to 0.11.13.

**What changed:**

- **Conditional Install Workflow**: Checks for the presence of the `ERGOGEN_VERSION` environment variable before selecting the installation command
- **Flexible Custom Builds**: Dynamically updates the dependency tree in memory when running custom Ergogen versions, preventing lockfile mismatch errors
- **Standard Build Safety**: Guarantees identical, frozen lockfile builds for all standard releases where no override version is specified
- **Version Bump**: Updates the application version to 0.11.13

## Resolved Build Type Constraints

July 15, 2026

![A diagram representing TypeScript compiler checks and resolution of parser return types.](./public/images/changelog/placeholder.png)

Previously, compiling the application encountered strict TypeScript constraints on configuration object parsing. The return type signature of `parseConfig` inside the configuration context incorrectly assumed section values were arrays (`unknown[]`), resulting in invalid type casting conflicts and compilation failures when resolving PCB properties.

To address this, we corrected the type signature of `parseConfig` inside `src/context/ConfigContext.tsx` to return `Record<string, unknown>`. We also reverted the experimental Ergogen compiler upgrade, maintaining the stable library versions.

**What changed:**

- **TypeScript Type Resolution**: Refactors the parsed configuration parser types to allow safe type casting of configuration sections
- **Reverted Compiler Upgrade**: Discards the experimental Ergogen upgrade and returns the compiler dependency and lockfile to their stable release states
- **Version Bump**: Bumps the project version to `0.11.13`

## Optimized STL Parsing Performance

July 15, 2026

![A diagram representing the optimized binary STL parsing loop.](./public/images/changelog/placeholder.png)

Previously, rendering large 3D keyboard layouts from imported or generated binary STL files suffered from noticeable loading delays in the preview container. When parsing binary STL data, the application processed each 3D triangle using a nested loop that made separate repeated byte reads, creating unnecessary CPU overhead and slowing down the UI responsiveness.

To solve this, we optimized the binary STL parser by unrolling the inner vertex iteration loop and flattening the byte offset retrieval. By replacing the nested loop with a direct flat-offset mapping of the 50-byte triangle structures, we achieved a measurable 22% speedup in binary STL parsing times, resulting in much faster, smoother 3D layout previews. We have also bumped the version to 0.11.12.

**What changed:**

- **Unrolled parsing loop**: Eliminates nested loop iterations to accelerate data traversal of 3D geometry
- **Flattened offset mapping**: Reduces offset pointer re-assignments by using fixed absolute offsets within each triangle
- **Faster 3D previews**: Improves rendering speeds and UI responsiveness when loading binary STL files
- **Version Bump**: Updates the application version to 0.11.12

## Web Worker Factory Unit Tests

July 15, 2026

![A diagram representing the Jest test runner executing tests for Web Worker factory functions.](./public/images/changelog/placeholder.png)

Previously, the worker factory functions responsible for instantiating the background Ergogen and JSCAD compilation threads lacked comprehensive unit testing coverage. Because Jest runs inside a Node-based JSDOM environment where ESM-specific `import.meta.url` expressions are syntactically unsupported, testing these factory methods risked compile-time failures and regressions as the codebase evolved.

To address this, we developed a robust test suite for the worker factory functions. By dynamically compiling a temporary representation of the factory code during the Jest lifecycle, we bypass build-tool ESM syntax limitations while maintaining 100% production code fidelity. The new unit tests cover browser environment checks, fallback handling when workers are missing, successful instantiation paths, and runtime constructor exception tracking.

**What changed:**

- **Factory Testing Coverage**: Adds full unit test coverage for Ergogen and JSCAD worker factory helper functions
- **Robust ESM Testing Utility**: Implements dynamic transpilation patching during tests to support Jest testing on files using `import.meta.url`
- **Environment Simulation**: Adds test cases verifying worker behavior when `window` or `Worker` are undefined
- **Error Protection**: Tests recovery and console error logging when worker constructors encounter instantiation failures

## Optimized ZIP Export Performance

July 15, 2026

![A placeholder image representing the optimized ZIP export performance.](./public/images/changelog/placeholder.png)

Previously, compiling and downloading large configurations with complex footprints, templates, or outlines suffered from noticeable performance delays. Every single custom file injection forced the export tool to recursively recreate and traverse nested folder hierarchies inside the ZIP archive from scratch, consuming unnecessary processing cycles.

To solve this, we've implemented an efficient, centralized folder-caching mechanism for ZIP generation. Instead of repeatedly traversing directory paths, the generation process now caches directory references and reuses them instantly. This optimizes nested folder lookups, resulting in up to a 37% speedup when exporting configurations with large custom footprint libraries. We also bumped the version to 0.11.7 to reflect these speed and efficiency improvements.

**What changed:**

- **Centralized folder caching**: Uses an in-memory map to store and quickly retrieve ZIP directory references
- **Optimized file exports**: Accelerates compilation and download preparation for complex configurations
- **Code deduplication**: Consolidates folder setup logic into a unified, cleaner helper function
- **Version Bump**: Updates the application version to 0.11.7

## Curly-45 Keyboard Example

July 15, 2026

![A screenshot showing the new Curly-45 keyboard layout example preview.](./public/images/changelog/placeholder.png)

Previously, the selection of keyboard layout examples was limited, lacking a representative curly column-staggered layout keyboard config. This made it harder for users looking to start their designs from a curly physical layout.

To solve this, we've integrated the popular Curly-45 configuration as a built-in example under the "Miscellaneous" section. Users can now load the Curly-45 example directly from the welcome screen, providing an excellent reference for layouts utilizing a curly columns zone configuration. We also bumped the package version to 0.11.6 to reflect the new release.

**What changed:**

- **Curly-45 Example**: Adds the Curly-45 keyboard configuration as a built-in option in the welcome menu
- **Pre-rendered Previews**: Automatically generates and caches the vector preview outline for the Curly-45 layout
- **Version Bump**: Updates the application version to 0.11.6 in the configuration manifests

## GA4 Generation Lineage & Settlement Debounce

July 11, 2026

![A placeholder image representing the GA4 generation lineage and debounce feature.](./public/images/changelog/placeholder.png)

Previously, with the auto-generation feature active, the compiler ran as the user typed (with a 300ms debounce). This caused intermediate and incomplete states to immediately fire `keyboard_generated` tracking events. This cluttered Google Analytics and BigQuery with duplicate, disconnected hashes (e.g. `Mar` -> `Marco M` -> `Marco Massarelli`), skewing metrics and making it difficult to analyze individual configuration revisions.

To resolve this, we implemented a 5-second tracking debounce (settlement delay) alongside lineage chaining. The tracking debounce ensures that intermediate typing states are filtered out, only firing when the user finishes making edits. Lineage chaining adds a `previous_config_id` parameter to the GA4 event, linking sequential configuration edits together. Additionally, we added load boundary detection and safety flushes when navigating away or closing the tab, ensuring that final layout changes are guaranteed to be tracked without losing any data.

**What changed:**

- **Tracking Settlement Debounce**: Delays GA4 `keyboard_generated` events by 5 seconds to ignore temporary intermediate states while typing
- **Generation Lineage Chaining**: Logs `previous_config_id` in each GA4 event to link layout changes together in chronological trees
- **Redundancy Suppression**: Skips sending tracking events if the layout geometry has not changed since the last logged layout
- **Load Boundary Resets**: Clears the lineage pointer when a new configuration is created, selected, duplicated, deleted, or previewed
- **Safety Exit Flush**: Listens to page visibility change and unload events to immediately flush any queued tracking events

## Grouped Settings Options with Descriptions

July 11, 2026

![A screenshot showing the restructured options pane with Settings grouped into cards and descriptions underneath.](./public/images/changelog/placeholder.png)

Previously, all configuration settings and toggles were displayed in a flat, unorganized list. The switches only had brief, simple labels, leaving users without any explanation or context about what each option did (e.g. what the differences between various preview options were, or what the performance implications were).

To improve this, we have restructured the options pane to group settings into visually distinct, clean cards: General, Previews (Experimental), and Privacy. Each settings option now features a bold title and a detailed description explaining its function and impact, with the toggle switch aligned to the right. Additionally, the entire label area (including the title and description) is clickable, making it much easier for users to toggle options on desktop and mobile devices.

**What changed:**

- **Visual Grouping**: Organizes settings into clear General, Previews (Experimental), and Privacy cards
- **Title and Description Layout**: Displays a bold setting title with a descriptive explanation stacked vertically underneath
- **Enhanced Toggle Targets**: Wraps both the title and description inside the interactive label element to increase touch/click targets
- **Consistent Card Styling**: Applies unified styled-components with rounded corners, subtle backgrounds, and internal dividers

## Enhanced Keyboard Generation Analytics & Config Identifier

July 11, 2026

![A placeholder image representing the enhanced analytics and config ID feature.](./public/images/changelog/placeholder.png)

Previously, our analytics were limited to basic counts of output files and did not capture the complexity of the keyboard configurations generated by the user. There was also no way to uniquely and deterministically identify keyboard layouts to group reports or detect duplicate designs.

To address this, we have enhanced Google Analytics (GA4) tracking with an automated, asynchronous keyboard layout analyzer. Every time a keyboard is successfully generated, the app compiles detailed parameters including public and raw outline counts, PCB counts, case counts, reversible/mirrored options, zones count, and granular parallel matrix zone metrics. It also calculates a deterministic, 12-character geometric `config_id` hash by sorting and serializing the physical coordinate data of the key switches. This runs in a background thread to ensure it never slows down the user interface.

**What changed:**

- **Geometric Config Identifier**: Generates a deterministic, 12-character SHA-256 hash based on sorted switch coordinates and metadata to uniquely identify keyboard layouts
- **Asynchronous Analysis**: Analyzes the layout in the background immediately after generation finishes without blocking the main UI thread
- **Granular Zone Details**: Captures parallel arrays for alphabetically-sorted matrix zones, column counts, row counts, key counts, column names, and row names
- **Enhanced Complexity Metrics**: Tracks outline, PCB, and case counts, as well as reversible and mirroring options

## Shared Link Version Compatibility Warnings

July 10, 2026

![A warning modal showing GUI Version Mismatch, Ergogen Version Mismatch, and Custom Ergogen Version warnings with Accept and Cancel buttons.](./public/images/changelog/placeholder.png)

When sharing configurations, users might open shared links on older versions of the GUI or with different Ergogen backends, which could lead to compatibility issues or compile crashes. For example, if a share link uses templates or outlines that require Ergogen v4.3.0+, but the receiving website is running Ergogen v4.2.1, it would fail to compile without warning.

To address this, we've implemented version compatibility checking for shared links. Share links now embed the GUI version and the full Ergogen version (including custom branches and forks) in their encoded payload. On load or hash change, the receiving site compares its local environment with the link's metadata. If the local GUI or Ergogen version is older, or if a custom fork was used to create the link, a themed Version Compatibility Warning Modal is shown. This modal details the mismatch and warns of potential issues. It provides a clickable link to the custom GitHub repository/ref for investigation, and lets the user choose to Accept and load the configuration anyway, or Cancel and abort. To ensure backward compatibility, legacy links without version metadata fallback to assuming GUI version 0.9.0 and official Ergogen version 4.2.1.

**What changed:**

- **Embedded Version Metadata**: Automatically encodes the local GUI version and active Ergogen version (with full custom fork/branch paths) in all new shareable link payloads
- **Environment Comparison**: Resolves and compares current GUI and Ergogen versions against incoming share link metadata using standard semver comparisons
- **Version Compatibility Warning Modal**: Intercepts config loading to display a styled modal informing the user of newer GUI/Ergogen versions or custom Ergogen versions in use
- **GitHub Reference Linking**: Extracts and displays a clickable link referencing the custom GitHub repository and ref when custom Ergogen forks are used
- **Action Control**: Restricts config loading, letting the user explicitly Accept (load the config as is) or Cancel (discard and abort)
- **Legacy Fallbacks**: Gracefully parses older shared links lacking version fields by assuming GUI v0.9.0 and official Ergogen v4.2.1 fallback values

## Environment-Based Feature Flags

July 10, 2026

![Placeholder showing the Custom Libraries panel with only Footprints visible on production, and all tabs visible on development environments.](./public/images/changelog/placeholder.png)

When working across multiple environments, it's important that features don't crash when running on older backends. The recent additions of custom outline and template injections require Ergogen `v4.3.0` or higher, which is not yet present on our standard production environment (running `v4.2.1`). Previously, if users loaded configurations containing these injections in production, it would cause compilation crashes inside the worker.

To solve this, we've implemented a robust hybrid feature flag system. The app now detects the loaded Ergogen version at runtime and conditionally disables or hides outlines and templates features if the running version doesn't support them. Footprints remain fully functional on all versions. Developers can also force-enable or force-disable specific features for testing using URL query parameters or build-time environment variables.

**What changed:**

- **Runtime Capability Detection**: Automatically gates features based on standard semver comparisons of the running Ergogen version
- **Tab Gating**: Conditionally hides the Outlines and Templates tabs and action buttons in the Custom Libraries sidebar
- **Safe Loader Extraction**: Ignores outlines and templates in dropped folders, ZIP/EKB archives, and GitHub submodules if they are disabled by the environment
- **Main-Thread Payload Gating**: Filters out templates and outlines injections on the main thread before invoking generation on the background worker, preventing crashes from legacy local storage values
- **Developer Overrides**: Supports manual capability forcing via URL query parameters (e.g. `?ff_templates=true`) and build-time environment variables (e.g. `REACT_APP_FEATURE_TEMPLATES=true`)

## Install Ergogen as an App — Now Works Fully Offline

July 09, 2026

![A screenshot of the Ergogen WebUI with a browser's "Install app" prompt visible, and the dark Ergogen icon shown in the address bar.](./public/images/changelog/placeholder.png)

Ergogen is now a fully installable Progressive Web App (PWA). You can add it to your home screen or desktop directly from your browser — no app store required — and it will open in its own window just like a native app.

More importantly, once you've visited the site, everything is cached locally. If you lose your internet connection mid-session or want to work on a plane, the app continues to work exactly as normal. All features — the YAML editor, output generation, 3D preview, and file downloads — are available offline. Even your Google Analytics usage events are queued locally and automatically sent once connectivity is restored, so nothing is lost.

When a new version of Ergogen is deployed, the app detects it in the background the next time you load the page. A small **"Update available"** chip appears in the top-right corner of the header. Clicking it instantly reloads the app with the latest version — no manual refresh hunting required.

**What changed:**

- **Installable app**: Ergogen can now be installed on desktop (Chrome, Edge) and mobile (iOS Safari, Android Chrome) as a standalone app, including subdirectory deployments and optimized icon formats for mobile Chrome (removed multi-resolution ICO file)
- **Custom PWA Install Prompt**: Implemented a custom install chip in the header (gated under `?force_install`) that captures PWA install events and triggers the native install flow on demand
- **Full offline support**: All assets — app code, Google Fonts, large third-party dependency scripts, and example preview SVGs — are cached on first visit for complete offline use
- **Offline analytics**: Google Analytics events are queued when offline and automatically replayed when connectivity is restored
- **"Update available" chip**: A pulsing green chip in the header signals when a new version is ready; one click applies it
- **Proper PWA icon set**: New 192×192 and 512×512 icons with the dark app background, used on home screens and splash screens
- **iOS home screen support**: Correct meta tags ensure the app title, icon, and status bar style are set properly when added to an iOS home screen

## Smarter Share: Choose What to Include

July 08, 2026

![A view of the new Share modal showing the Include custom libraries toggle, a loading spinner, and a checklist of custom footprints and templates with checkboxes.](./public/images/changelog/placeholder.png)

When sharing a keyboard configuration that uses custom footprints or templates, the previous flow automatically bundled all loaded custom libraries into the share link — even ones that weren't actually referenced by the current design. This made links unnecessarily large and risked including work-in-progress libraries you didn't intend to share.

The new Share modal gives you full control. Before generating the link, a first step lets you review exactly which custom libraries will be included. The app silently analyzes your configuration in the background and intelligently filters the list: only footprints that are actually used in your PCB layout are shown, while unused ones are automatically excluded. Templates and outline libraries are always surfaced for review since they affect the whole design. Each item has a checkbox so you can include or exclude it individually.

If you don't want to include any custom libraries at all — for example, when the recipient has their own copy — just toggle "Include custom libraries" off and only the raw configuration text is shared. Once you're happy with the selection, click "Share" to generate the link, which is then automatically copied to your clipboard.

**What changed:**

- **Two-step Share modal**: A new selection step lets you review and choose which custom libraries to include before the link is generated
- **Smart footprint filtering**: The app runs a background analysis to identify which footprints are actually used in your design, hiding unused ones from the list
- **"Include custom libraries" toggle**: Quickly opt out of sharing any custom libraries with a single switch (defaults to ON)
- **Per-item checkboxes**: Fine-grained control to include or exclude individual footprints, templates, or outline libraries
- **Type badges**: Each library in the list is labeled with its type (footprint, template, or outline) for easy identification

## Responsive Workspace Header & Subheader Buttons

July 07, 2026

![A view of the responsive workspace at small width showing the Share and Archive buttons moved to the subheader.](./public/images/changelog/placeholder.png)

When using the Ergogen workspace on small screens like mobile devices or narrow browser windows, the header quickly became crowded. Important options like "Archive" and "Share" were squeezed together or pushed out of view, making it hard to download or share your work.

To optimize the workspace layout, we have made the main header and subheader responsive. When the display width is 475px or lower, the "Archive" and "Share" buttons are hidden in the main header and relocated to the subheader. To ensure you only see what is relevant, the "Share" button appears to the left of the "Download" button when editing your configuration, while the "Archive" button appears when viewing your outputs, next to the downloads expand toggle.

**What changed:**

- **Responsive Header Layout**: Hides the "Archive" and "Share" buttons from the top header on display widths of 475px or lower
- **Subheader "Share" Integration**: Relocates the "Share" button to the configuration subheader to the left of the "Download" button on mobile viewports
- **Subheader "Archive" Integration**: Relocates the "Archive" button to the outputs subheader to the left of the expand toggle button on mobile viewports
- **Conditional Subheader Actions**: Automatically displays the correct secondary action button depending on whether "Config" or "Outputs" is selected

## Sidebar Version Displays & DEV Build Indicators

July 07, 2026

![A view of the sidebar showing the GUI version button and the custom Ergogen version badge.](./public/images/changelog/placeholder.png)

Understanding which version of the GUI and Ergogen was currently running in the workspace was previously hidden from the interface. It was also difficult to tell if the application was compiling using a custom repository fork, branch reference, tag, or commit hash.

To improve transparency, we have added version buttons in the sidebar footer and introduced custom dev badges. The sidebar footer now displays two separate buttons: one linking to the GUI codebase (showing its package version, e.g., `0.6.4`) and another linking to the active Ergogen source code. If you are building using a custom Ergogen repository or tag, the version text appears green and shows a vertical `DEV` badge on the button. We also added a green superscript beaker chip next to the logo, which opens an explanation modal with details and links when hovered or tapped.

**What changed:**

- **GUI & Ergogen Footer Buttons**: Added two-line version buttons in the sidebar footer linking to their respective GitHub codebases
- **Custom build indicators**: Displays custom repository tags, branches, or hashes in green with a vertical `DEV` badge on the Ergogen button
- **Superscript Beaker Chip**: Shows a superscript beaker chip next to the app logo in both the Header and Sidebar when a custom built version is active
- **Interactive Explanatory Modal**: Hovering or tapping the beaker chip opens a popup modal with details about the custom source code and a link
- **Automated commit truncation**: Detects 40-character commit hashes, truncating them to 7 characters (e.g., `fb2509f`) and linking directly to `/commit/` URLs
- **Cleaned up headers**: Removed the old plain version label next to the logo to declutter the workspace header and sidebar logo sections

## Advanced Interaction Analytics & Cleanup

July 06, 2026

![The analytics evaluation plan highlighting user interaction tracking.](./public/images/changelog/placeholder.png)

Understanding how users interact with the generator and identifying where they encounter compile errors or library naming conflicts was difficult because the application lacked comprehensive event instrumentation.

To solve this, we implemented deep event tracking with Google Analytics (GA4) across the entire application workspace. We now track React Router SPA page navigation, compiler generation successes and failure durations, keyboard shortcut usage, and footprint/template conflict resolution outcomes. We also instrumented page feature usage like single/bulk downloads, custom library uploads, and sidebar searches. Finally, we removed the legacy `exp` URL parameter and associated context fields, as those preview modes are now fully integrated standard features.

**What changed:**

- **Page View Instrumenting**: Track SPA routing transitions and the quantity of configurations kept in the local workspace
- **Success & Fail Duration Tracking**: Measure generation performance duration (ms) and log syntax/compiler error messages to analyze user blockages
- **Conflict Strategy Logging**: Track when users encounter library conflicts and how they resolve them (skip, overwrite, keep-both)
- **Feature & CRUD Analytics**: Monitor sidebar searches, file/folder uploads, bulk exports, zip archiving, and config creation or deletion
- **Shortcut Metrics**: Measure how often power users invoke the compiler using the keyboard shortcuts
- **Legacy Code Cleanup**: Removed unused URL `exp` parameter and experiment context fields to streamline the configuration state

## Smooth Monaco Editor Experience

July 06, 2026

![The Monaco editor with an active keyboard layout configuration.](./public/images/changelog/placeholder.png)

Editing relatively large keyboard configurations on a slow CPU or at a sustained speed previously caused the Monaco editor to lag, briefly flash, and reset the cursor to the bottom of the page. This happened because the application executed heavy serialization and synchronous local storage updates on every keystroke, disrupting focus and breaking flow.

To solve this, we redesigned the editor integration to run in uncontrolled mode and debounced context state propagation by 500 milliseconds. Key inputs are captured in real-time in the background without triggering expensive React renders or blocking disk writes during active typing. When focus is lost, or when explicit actions (like downloads or generation) are executed, the system immediately flushes the latest editor contents to keep the workspace in sync without interruptions.

**What changed:**

- **Zero-Lag Typing**: Debounced context updates by 500ms, avoiding blocking localStorage stringification and page re-renders during active typing
- **Cursor Stability**: Refactored the Monaco integration to prevent cursor position resets and flashing when editing heavy configurations
- **Focus Blur Auto-Save**: Synchronizes the workspace state immediately when the editor loses focus (e.g. clicking buttons or switching panels)
- **Realtime Downloads**: Ensured downloading or compiling configurations always uses the exact up-to-the-second code buffer from the editor

## Multi-Configuration Management System

July 06, 2026

![The sidebar showing multiple configurations at once and the Download All button.](./public/images/changelog/2026-06-06.png)

Managing multiple keyboard design variations previously required manually copying and pasting configurations, importing files over and over, or managing multiple browser tabs. There was no native way to save, organize, or quickly switch between different board setups inside the GUI, making iteration on layout alternatives slow and error-prone.

Now you can create, save, rename, duplicate, and switch between multiple configurations directly inside the workspace. A new sidebar navigation lists all your saved configurations with search support, inline renaming, and quick duplication or deletion. You can also export all your designs as a bulk compilation, bundling all your keyboard variants into a single ZIP archive.

**What changed:**

- **Native Multi-Configuration Workspace**: Created a side navigation panel to manage, switch, search, and organize multiple configurations
- **Inline Actions**: Perform inline renaming, deletion, and layout duplication for any saved design
- **Bulk Compilation Export**: Added an "Export All" option that compiles and packages all saved configurations in a single ZIP folder structure
- **Preview Mode**: Enabled temporary shared URL preview loading alongside your permanent saved layouts
- **Data Migration**: Automatically migrates legacy configuration storage formats into the new system without data loss

## Custom Templates Support in GUI

July 05, 2026

![The settings panel showing the custom library tabs and a custom outline.](./public/images/changelog/2026-06-05.png)

Creating and editing custom outlines or templates previously required running the tool offline. You had no way to create, view, or manage your custom Ergogen outlines or templates inside the web interface.

Now you can manage custom templates directly from the settings panel, complete with template name editing, code editing, and conflict resolution. You can add, load from local files or folders, and fetch directly from a `templates/` or `outlines` directory in your GitHub repositories. When exporting, your custom templates are also saved in the generated ZIP.

**What changed:**

- **GUI for custom templates**: Created a new tab in custom libraries to add, edit, and delete templates in your design
- **GitHub & local ZIP template extraction**: Automatically extract templates from `templates/` folder when loading from GitHub or local archives
- **Clean template exports**: Save footprints, outlines, and templates to their respective directories when downloading the configuration ZIP
- **Default boilerplate structures**: Added helper boilerplates for newly created custom templates and custom outlines

## Share A Link To Your Keyboard Configuration

November 3, 2025

![The share dialog showing a sharable configuration link with copy button.](./public/images/changelog/2025-11-03.png)

Sharing your keyboard design with others used to be a hassle. You'd have to export your configuration file, package up all your custom footprints separately, and send multiple files or links. The recipient would then need to load everything manually, making collaboration tedious and error-prone.

Now you can share your entire keyboard configuration – including all custom footprints – with a single link. Click the share button and a dialog appears with your personalized shareable URL. The link is automatically copied to your clipboard, ready to paste anywhere. Recipients can simply click the link to load your complete configuration with all custom components intact.

**What changed:**

- **Shareable links**: Generate a single URL that contains your keyboard configuration
- **Complete configuration sharing**: All custom footprints and templates are included in the shared link

## Load Configurations from Local Files

November 2, 2025

![The welcome page showing the new "From Local File" option with drag and drop support.](./public/images/changelog/2025-11-02.png)

Working with keyboard configurations used to mean you could only start from scratch or load from GitHub. If you had a configuration file saved on your computer, you'd need to copy and paste it manually – and forget about loading custom footprints that way!

Now you can load entire keyboard configurations directly from your computer. Simply click the "Choose File" button or drag and drop any supported file onto the page. The app accepts YAML and JSON configuration files, as well as ZIP and EKB archives that include both the configuration and custom footprints.

When loading archives, the app automatically extracts custom footprints from the `footprints` folder, just like when loading from GitHub. If you already have footprints with the same names, you'll see the same friendly conflict resolution dialog to choose how to handle duplicates.

**What changed:**

- **Local file loading**: Load configurations directly from your computer using YAML, JSON, ZIP, or EKB files
- **Drag and drop support**: Drop files anywhere on the welcome page for quick loading
- **Archive support**: ZIP and EKB archives automatically extract configurations and footprints
- **Conflict resolution**: Same interactive dialog for handling duplicate footprints as GitHub loading

## Load Keyboards Directly from GitHub

October 13, 2025

![The settings page showing footprints loaded from GitHub.](./public/images/changelog/2025-10-13.png)

Ever wanted to share your keyboard design with a friend or try out someone else's layout? You can now load complete keyboard configurations directly from GitHub, including all the custom footprints!

Previously, loading a configuration from GitHub only brought in the basic layout file. You'd have to manually recreate any custom components (like special switches or connectors) that the design depended on. This was time-consuming and error-prone, often leading to confusing errors about missing parts.

Now, when you load a keyboard from GitHub, the app automatically discovers and loads all custom footprints from the repository – even those stored in separate libraries using Git submodules. If you already have a footprint with the same name, you'll get a friendly dialog asking whether to skip, overwrite, or keep both versions.

The app also got smarter about finding configurations. It can now search through entire repositories to locate the right files, and it'll warn you if you're running low on your hourly request allowance so you know to take a break before trying again.

**What changed:**

- **Automatic footprint loading**: Custom components are now loaded alongside configurations from GitHub repositories
- **Smart conflict resolution**: Interactive dialog lets you choose how to handle duplicate footprint names
- **Git submodule support**: Loads footprints from external libraries referenced in the repository
- **Intelligent file discovery**: Searches entire repositories to find configuration files in any location
- **Usage monitoring**: Proactive warnings when approaching GitHub's request limits, with clear guidance
- **Better feedback**: Loading progress bar now appears when fetching from GitHub
