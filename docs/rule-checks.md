# Checks for each rule

Each row maps a rule to executable checks (`script:<name>` in `package.json`,
`eslint:<rule>` in `eslint.config.mjs`, `budget:<key>` in `budgets.json`, or
`test:<path>`). `tests/rule-checks.test.ts` fails when any check ID names
nothing.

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
| Keep README.md and DEVELOPMENT.md accurate                   | `test:tests/markdown-links.test.ts`, `test:tests/agent-rules.test.ts`                               | partly. Links, scripts, paths, feature flags, and bundle hashes checked.    |
| Describe each procedure in one file, and link to it          | none                                                                                                | unenforced. No check is planned.                                            |
