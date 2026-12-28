# Context-window ablation: what agent-facing text earns its tokens

This record documents the audit of unstructured agent-facing text in
`ceoloide/ergogen-gui`, the rules replaced with executable checks
(issues #348, #538, #539, and #540), and the controlled empirical ablation run
on 2026-12-28 to measure which text actually earns its context window.

## Inventory and text reduction

No `.cursor/` or `.cursorrules` files exist in the repository. External LLM
reference files (`public/llms.txt` and `public/llms-full.txt`, 143.5 KB) are
user-facing artifacts for keyboard config authors and are already tested by
`tests/llms-txt.test.ts` and `tests/engine-contract/llms-examples.test.ts`.

Before sizes below are measured at pre-audit `main` (`208656b`); after sizes
are measured after #348, #538, #539, #540, and #541:

| File                                                         | Before (B) |  After (B) |      Delta | Notes                                                                     |
| ------------------------------------------------------------ | ---------: | ---------: | ---------: | ------------------------------------------------------------------------- |
| `AGENTS.md`                                                  |      8,562 |      8,441 |      -1.4% | Rule prose tightened; rule-check table expanded with 9 updated check rows |
| `.agents/skills/verify-ergogen-gui/SKILL.md`                 |     24,710 |      6,198 |     -74.9% | Deduplicated against `DEVELOPMENT.md` and `features/README.md`            |
| `.agents/skills/verify-ergogen-gui/features/README.md`       |      5,855 |      3,299 |     -43.7% | Structural contract moved to `tests/feature-map.test.ts`                  |
| `.agents/skills/ergogen-gui-changelog/SKILL.md`              |      2,241 |      1,658 |     -26.0% | Entry shape moved to `tests/changelog.test.ts`                            |
| `.agents/skills/ergogen-gui-diagnostics/SKILL.md`            |      6,680 |      6,755 |      +1.1% | Anchors & repro recipes kept; worker globals moved to ESLint              |
| `.agents/skills/ergogen-gui-release-image/SKILL.md`          |      3,110 |      3,110 |       0.0% | Short procedural CLI reference                                            |
| **Top-level agent files (`AGENTS.md` + 5 skill index docs)** | **51,158** | **29,461** | **-42.4%** | **~5,424 tokens removed from top-level agent instructions**               |

The 14 per-feature verification docs under
`.agents/skills/verify-ergogen-gui/features/*.md` (excluding `README.md`) total
87,190 B and are unchanged; including them, all files across `AGENTS.md` and
`.agents/skills/` drop from 138,348 B to 116,651 B (-15.7%).

## Prose replaced with executable checks

- **Custom ESLint plugin** (`scripts/eslint/ergogen-rules.mjs`, enabled in
  `eslint.config.mjs`, verified by `tests/ergogen-eslint-rules.test.ts`):
  - `ergogen/no-css-imports` — replaces CSS-file prohibition prose.
  - `ergogen/styled-transient-props` — replaces `$`-prefix prose (also caught
    and fixed a real DOM prop leak `type` -> `$type` in
    `src/organisms/Banners.tsx`).
  - `ergogen/no-hardcoded-hex-colors` — replaces hex color prose (also moved 7
    hardcoded hex colors in `src/` into `src/theme/theme.ts`).
  - `ergogen/no-inline-eslint-config` — forbids inline `/* eslint ... */` rule
    overrides.
  - `ergogen/no-skipped-or-focused-tests` — blocks `.skip`/`.only`/`.fixme`
    (including `.skip.each` and `.only.each`) across `src/`, `tests/`, `e2e/`,
    and `scripts/`.
  - `ergogen/journey-rules` — enforces 1 top-level `test(...)`,
    `journey.step(...)` usage, no `waitForTimeout`, no `localStorage`
    mutation, and no `phone` feature name on `e2e/journeys/*.journey.ts`.
- **Built-in ESLint rules enabled**:
  - `jsx-a11y/control-has-associated-label` — replaces ARIA-label prose (caught
    and fixed 2 unlabeled file inputs in `src/molecules/Injections.tsx`).
  - `no-restricted-globals` (`window`, `document`) on `src/workers/*.worker.ts`
    and `src/service-worker.ts` — replaces worker crash prose from
    `ergogen-gui-diagnostics/SKILL.md`.
- **Ratcheted budgets** (`budgets.json`): added `hex_colors_outside_theme`
  (ratcheted down from 17 to 10) and `data_testid_attributes` (capped at 226).
- **Contract and anti-rot tests**:
  - `tests/agent-rules.test.ts` — checks zero CSS files in `src/`, ESLint
    config locality, pnpm/Node version pins and no competing root lockfiles,
    feature-flag exposure in `vite.config.mts` and `README.md`, vendored
    KiCanvas byte size and SHA-256, and valid `pnpm` script and repo path
    references across docs.
  - `tests/feature-map.test.ts` — extended to enforce 1:1 journey/feature
    pairing, exact 4-section heading order, `Preconditions:`, and index links.
  - `tests/changelog.test.ts` — enforces `CHANGELOG.md` heading, unpadded
    newest-first dates, `**What changed:**` bold bullets, and existing image
    paths.

## Controlled empirical ablation

### Method

Five isolated subagents (`Gemini Neon`, high reasoning, zero repo file access,
single run per arm, `n = 1`) solved 6 representative repository tasks graded
deterministically by real ESLint (`eslint.config.mjs`),
`scripts/ci/check-title.mts`, budget regexes, and objective binary criteria
across **29 total checks** (**11 enforceable** by lint/tests/budgets/CI and
**18 non-enforceable** repo-specific traps, recipes, CLI workflows, and
editorial/versioning policies):

1. **Arm 0 (`Zero Docs`)** — 0 B (~0 tokens) of repo markdown.
2. **Arm 0-Blind (`Neutral React/Playwright Control`)** — 0 B (~0 tokens),
   re-framed as a neutral app to eliminate any prior `AGENTS.md` bias on style
   and journey rules.
3. **Arm 3 (`Surgical Non-Enforceable Only`)** — 2,658 B (~665 tokens) of pure
   non-enforceable gotchas, recipes, and policies with zero prose for any
   lint/test-enforced rule.
4. **Arm 1 (`Post-Audit Lean`)** — 23,462 B (~5,866 tokens): the 4 task-relevant
   post-audit instruction files measured during the audit (`AGENTS.md`,
   `verify-ergogen-gui/SKILL.md`, `ergogen-gui-changelog/SKILL.md`, and
   `ergogen-gui-diagnostics/SKILL.md`; 22,277 B at the time of the run) plus a
   1,185 B extract of non-enforceable `DEVELOPMENT.md` gotchas.
   `features/README.md` and `ergogen-gui-release-image/SKILL.md` were omitted
   from both Arm 1 and Arm 2 because none of the 6 benchmark tasks used them.
5. **Arm 2 (`Pre-Audit Bloated`)** — 127,200 B (~31,800 tokens): the pre-audit
   (`208656b`) versions of those same 4 task-relevant instruction files
   (8,562 + 24,710 + 2,241 + 6,680 = 42,193 B) plus full `DEVELOPMENT.md`
   (84,979 B) and 28 B of section headers.

### Results

| Arm                             | Context (B) | Est. Tokens | Enforceable (11) | Non-Enforceable (18) | First-Shot (29) | After Executable Gate | Gain vs Arm 0 (checks / 1k tok) |
| ------------------------------- | ----------: | ----------: | ---------------: | -------------------: | --------------: | --------------------: | ------------------------------: |
| Arm 0: Zero Docs                |           0 |           0 |          8 (73%) |              6 (33%) |        14 (48%) |              17 (59%) |                        baseline |
| Arm 3: Surgical Non-Enforceable |       2,658 |         665 |          9 (82%) |            18 (100%) |        27 (93%) |             29 (100%) |                      +19.5 / 1k |
| Arm 1: Post-Audit Lean          |      23,462 |       5,866 |        11 (100%) |            18 (100%) |       29 (100%) |             29 (100%) |                       +2.6 / 1k |
| Arm 2: Pre-Audit Bloated        |     127,200 |      31,800 |        11 (100%) |            18 (100%) |       29 (100%) |             29 (100%) |                       +0.5 / 1k |

On the neutral control (**Arm 0-Blind**), the zero-doc agent produced 13
enforceable violations (12 hardcoded hex colors in a lookup object plus 1
loop-wrapped journey `test(...)`)—**100% caught** by our hardened ESLint rules
and budgets—while missing **6 of 6 (100%)** non-enforceable Playwright journey
gotchas (`/` redirecting to `/new` on empty storage, `pasteIntoEditor`,
phone-safe helpers instead of `.isVisible()` branching, 30 s generation
timeout, `journey.observe`, and `getByLabel('Download ...', { exact: true })`).

On **Arm 3**, the only 2 first-shot misses (`journey.step` wrapper and updating
`docs/diagnostics.md` + `ergogen-gui-diagnostics/SKILL.md`) were caught
deterministically by `ergogen/journey-rules` and `tests/diagnostics-docs.test.ts`.
Feeding ONLY those two tool error messages to a fresh 1-turn repair agent with
zero docs raised Arm 3 from **27/29 to 29/29 (100%)**—matching the 31,800-token
bloated corpus at **47.8× lower context cost**.

### What text empirically earns its context window

- **High ROI (earns always-on or task-triggered tokens)**:
  1. **Non-obvious runtime/tool traps** that fail silently or waste turns
     (Monaco auto-indent -> `pasteIntoEditor`, Playwright SW cache ->
     `serviceWorkers: 'block'`, `postMessage` stripping `DiagnosticError.code`,
     `git revert` bypassing `.husky/commit-msg`, pnpm 11 requiring
     `node scripts/preinstall.js` before `pnpm install --no-frozen-lockfile`,
     `ERGOGEN_VERSION` excluding `tests/engine-contract/`).
  2. **Repo-specific CLI idioms** that standard defaults get wrong
     (`pnpm validate:changed`, `pnpm exec vitest run <path> --reporter=verbose`
     vs invalid `pnpm test:unit --verbose`, `pnpm test:contract`).
  3. **Editorial and policy judgment** that static analysis cannot decide
     (skipping `CHANGELOG.md` on internal `src/` refactors while adding an
     entry for user-visible features; never adding a code for duplicate
     worker-crash `UNCLASSIFIED` errors; phone-safe helpers over
     `.isVisible()`). Note: version bumps for web app changes are enforced as
     patch-only by `pnpm check:version` (#553); the ablation run at `208656b`
     preceded #553 when minor vs. patch bumps were still a judgment call.
- **Zero / negative ROI (does not earn permanent context)**:
  1. **Prose restating enforceable lint, type, budget, or test rules** (CSS
     imports, `$`-prefixed styled props, hex colors, `ByTestId` caps, worker
     globals, skipped tests, journey shape, changelog shape, Conventional
     Commit regex). Executable checks with actionable error messages achieve
     100% compliance at 0 context tokens.
  2. **Duplicated procedural narrative and long reference tables** repeated
     across `AGENTS.md`, `DEVELOPMENT.md`, and `.agents/skills/*`—added
     ~25,900 tokens between Arm 1 and Arm 2 for **0.0 points** of accuracy gain.
