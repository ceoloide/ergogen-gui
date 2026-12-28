---
name: ergogen-gui-changelog
description: Decide whether an Ergogen Web UI change needs a CHANGELOG.md entry and write it in the repository's blog-post style. Use when finishing or describing a user-facing change in ceoloide/ergogen-gui or when asked to edit its changelog; not for release notes or changelogs of other projects.
---

# Ergogen Web UI changelog

`tests/changelog.test.ts` enforces the structure of `CHANGELOG.md` (H1
`# Changelog`, H2 entry titles, newest-first `Month D, YYYY` unpadded dates,
`**What changed:**` with `- **Label**:` bullets, and existing
`./public/images/changelog/` image links). This skill covers editorial judgment
and voice.

## When to add an entry

- **Add**: new features, major enhancements, bug fixes users notice, or changes
  to how people work with the app.
- **Skip**: internal refactoring, dependency updates, minor fixes, and
  docs/tooling/CI-only changes. When unsure, ask the owner rather than adding a
  marginal entry.

## Voice and content

- Keep each entry under **300 words**, written for end users rather than
  contributors.
- Start with 1–2 sentences on what was difficult or broken before, then 2–3
  sentences on how it works now and why it is better.
- Bold UI labels (`**Autoroute**`) and backtick code, files, and option names.
- Include a screenshot only when a real image exists in
  `public/images/changelog/YYYY-MM-DD.png` (never placeholder/generated art);
  use [ergogen-gui-release-image](../ergogen-gui-release-image/SKILL.md) to
  capture it.
- Ask for the ship date if unknown instead of guessing.
- Writing an entry does not authorize committing, pushing, or publishing it.
