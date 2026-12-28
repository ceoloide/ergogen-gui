# Ergogen Web UI: rules for every change

Ergogen Web UI is a React and Vite web interface for
[Ergogen](https://github.com/ergogen/ergogen). Read [README.md](README.md) for
setup and hosting, and see [DEVELOPMENT.md](DEVELOPMENT.md) for architecture,
validation, and procedures. These rules apply to people and coding agents.

## Dependencies and inputs

- Use only pnpm, matching the Node.js version in `.node-version` and the pnpm
  version in `packageManager`. Install dependencies with
  `pnpm install --frozen-lockfile`.
- Declare every directly imported package in `package.json`. Never rely on
  transitive hoisting.
- Canonical work uses the committed `package.json`, `pnpm-lock.yaml`, engine
  specifier, and footprint pins. Change them only on purpose, in review. Never
  commit inputs or generated previews from an engine experiment. See
  [Engine experiments](DEVELOPMENT.md#engine-experiments).

## Validation

- Run `pnpm validate:changed` before every commit and fix what it reports. It
  checks what your changes can break, and CI checks everything again on each
  pull request. Run `pnpm precommit` to check everything locally. When your
  change affects the build, run `pnpm validate`. For behavior visible in the
  browser, run `pnpm validate:extended` or `pnpm test:e2e`. See
  [Validation in DEVELOPMENT.md](DEVELOPMENT.md#validation) for all validation
  commands.
- Never skip, disable, or silently ignore a failing check. Fix failures that
  your change introduces. Report pre-existing failures and warnings separately
  with the command and output.
- A Vite build is not a type check.
- Where practical, write a failing test before you fix a bug or add behavior.
  Follow the arrange, act, assert pattern. Mock heavy work and keep global setup
  in `src/setupTests.tsx`. Run one test file with
  `pnpm exec vitest run <path> --reporter=verbose`.
- Select elements in tests by role, accessible name, or text. Use `data-testid`
  only as a fallback.

## Commits and pull requests

- Write each pull request title and each commit subject in the format of
  Conventional Commits 1.0.0, `type(scope): description`, with an optional
  scope and an optional `!` before the colon. The job `conventional-commits` of
  `title.yaml` checks the title, and the Husky hook `commit-msg` checks each
  local commit. See
  [Commit messages in DEVELOPMENT.md](DEVELOPMENT.md#commit-messages) for the
  types.

## Code style

- Prefer clear code over short code.
- Style components and global styles with `styled-components`. Do not use CSS
  files. Read colors and spacing from `src/theme/theme.ts`, and add a token
  instead of hardcoding values.
- Prefix styled-only props with `$`. Use inline `style` for values that change
  often, such as widths while dragging.
- Use semantic HTML and ARIA labels.
- Put ESLint rules only in `eslint.config.mjs`. Keep `vite.config.mts` as an
  `.mts` file.

## Documentation

- When behavior, configuration, or procedures change, keep `README.md` accurate
  for users and self-hosters and `DEVELOPMENT.md` accurate for contributors.
  Describe each procedure in one file and link to it from other files.

## Checks for each rule

Each row names the checks that fail when a change breaks the rule. A check ID is
`script:<name>` for a script in `package.json`, `eslint:<rule>` for a rule that
`eslint.config.mjs` turns on, `budget:<key>` for a key of `budgets.json`, or
`test:<path>` for a test file. `tests/rule-checks.test.ts` fails when a check ID
names nothing.

| Rule                                                         | Check                                                                                               | Status                                                                      |
| ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Use only pnpm at the pinned versions, with a frozen lockfile | `test:tests/workflow-security.test.ts`, `test:tests/agent-rules.test.ts`                            | enforced. CI install, root lockfiles, version pins, and scripts checked.    |
| Declare every directly imported package                      | `script:lint`                                                                                       | enforced. Knip reports an unlisted dependency.                              |
| Change the canonical inputs only on purpose, in review       | `test:tests/workflow-security.test.ts`                                                              | partly. CI must install them. Nothing flags a changed pin.                  |
| Commit no inputs or previews from an engine experiment       | `test:tests/engine-contract/preview-consistency.test.ts`                                            | partly. It checks only previews. Nothing flags a changed pin.               |
| Run `pnpm validate:changed`, `pnpm validate`, browser tests  | `script:metrics`, `script:test:e2e`                                                                 | partly. CI runs them per pull request, not per commit. No check is planned. |
| Never skip, disable, or silently ignore a failing check      | `eslint:ergogen/no-skipped-or-focused-tests`, `script:test:reports`, `budget:eslint_disable`        | partly. Skips, focus, and disables blocked; a deleted test passes.          |
| Fix new failures, and report old ones with their output      | `script:metrics`                                                                                    | partly. Nothing checks the report. No check is planned.                     |
| Do not count a Vite build as a type check                    | `script:typecheck`                                                                                  | enforced.                                                                   |
| Write titles and commit subjects as Conventional Commits     | `script:check:title`                                                                                | partly. It blocks a merge only once the ruleset of `main` requires it.      |
| Write a failing test first, in arrange, act, assert          | none                                                                                                | unenforced. No check is planned.                                            |
| Mock heavy work, with global setup in `src/setupTests.tsx`   | none                                                                                                | unenforced. No check is planned.                                            |
| Select by role, name, or text before `data-testid`           | `budget:by_test_id`, `budget:data_testid_attributes`                                                | partly. Budgets stop growth of both queries and attributes. #349 converts.  |
| Prefer clear code over short code                            | none                                                                                                | unenforced. No check is planned.                                            |
| Style with `styled-components`, with no CSS files            | `eslint:ergogen/no-css-imports`, `test:tests/agent-rules.test.ts`                                   | enforced. CSS files and CSS imports fail lint and tests.                    |
| Read colors and spacing from `src/theme/theme.ts`            | `eslint:ergogen/no-hardcoded-hex-colors`, `budget:hex_colors_outside_theme`                         | partly. Hex colors enforced; spacing remains prose.                         |
| Prefix styled-only props with `$`                            | `eslint:ergogen/styled-transient-props`                                                             | enforced. Checks inline, named, intersection, and `.attrs` prop types.      |
| Use inline `style` for values that change often              | none                                                                                                | unenforced. No check is planned.                                            |
| Use semantic HTML                                            | `eslint:jsx-a11y/no-static-element-interactions`                                                    | partly. Lint reads only JSX source. #372 runs axe in every journey.         |
| Use ARIA labels                                              | `eslint:jsx-a11y/control-has-associated-label`                                                      | partly. Native JSX controls checked. #372 runs axe in every journey.        |
| Put ESLint rules only in `eslint.config.mjs`                 | `eslint:ergogen/no-inline-eslint-config`, `test:tests/agent-rules.test.ts`, `budget:eslint_disable` | enforced. No extra configs or inline rules; disables capped.                |
| Keep `vite.config.mts` as an `.mts` file                     | `test:tests/build-version.test.ts`                                                                  | enforced.                                                                   |
| Keep README.md and DEVELOPMENT.md accurate                   | `test:tests/markdown-links.test.ts`, `test:tests/agent-rules.test.ts`                               | partly. Links, scripts, paths, feature flags, and KiCanvas hash checked.    |
| Describe each procedure in one file, and link to it          | none                                                                                                | unenforced. No check is planned.                                            |
