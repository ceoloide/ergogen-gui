---
name: ergogen-gui-release-image
description: Make the picture of an Ergogen Web UI release, a screenshot of the app in a rounded frame on the release background, 960 by 540 pixels, with `pnpm release:image`, from a screenshot file or from the running app. Use in ceoloide/ergogen-gui when a changelog entry or a release needs its picture; not for other screenshots or other projects.
---

# Release picture

`pnpm release:image` puts a screenshot of the app in a rounded frame on
[background.png](background.png), as the pictures of past releases in
`public/images/changelog/` show. The
[changelog skill](../ergogen-gui-changelog/SKILL.md) says when an entry has a
picture and how to link it.

Run the commands from the root of the checkout. When Chromium is missing, run
`pnpm exec playwright install chromium` once.

## Bring the app into the state to show

1. Choose the app to capture: a local build, the preview of a pull request at
   the address that its preview comment gives, or the QA site at
   <https://ergogen.ceoloide.com/>. For a local build, run
   `pnpm build && pnpm exec vite preview`, which serves it at
   `http://localhost:4173/`.
2. Write the steps. The capture opens the address in a new browser with empty
   storage, in a window of 1280 by 657 CSS pixels. It sends no usage metrics,
   because the script blocks the hosts of Google Analytics and Google Tag
   Manager, and it leaves the app's own **Send Usage Metrics** setting as it
   is. A module of steps clicks from there to the state to show. Copy
   [example-steps.mts](../../../scripts/release/example-steps.mts), which loads
   the Corney Island example, and find elements by role, label or text, as the
   journeys in `e2e/journeys/` do. End the steps by waiting for the last thing
   that must show.

A [share link](../../../README.md#share-links) as the address opens a
configuration without steps.

## Make the picture

From the app:

```sh
pnpm release:image --url http://localhost:4173/ --steps <steps.mts> --out public/images/changelog/YYYY-MM-DD.png
```

From a screenshot that you already have:

```sh
pnpm release:image --screenshot <screenshot.png> --out public/images/changelog/YYYY-MM-DD.png
```

The screenshot fills the width of the frame, and the frame cuts off the bottom
of a taller screenshot.

- `--anchor center` or `--anchor bottom` keeps the middle or the bottom
  instead.
- `--zoom x,y,width,height` fills the frame with a region of the screenshot,
  in its pixels. A capture is 2560 by 1314 pixels.
- `--scale 2` makes a picture of 1920 by 1080 pixels.

## Where the picture goes

`public/images/changelog/YYYY-MM-DD.png`, with the date of the changelog entry.

## Check the picture

Open the PNG and look at it. It shows the state you wanted, with no error
banner, no loading indicator and no cut-off dialog. When it does not, change
the steps, `--anchor` or `--zoom`, and make it again.

After a change to `scripts/release/release-image.mts` or to `background.png`,
run `pnpm test:e2e`. `e2e/release-image.spec.ts` compares a picture of the
script with the slide of the release of 2026-07-16.
