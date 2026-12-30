# Monaco DOMPurify reachability audit

This record audits all 23 open runtime Dependabot security alerts for
`dompurify` in `ceoloide/ergogen-gui` as of 2026-12-30, tracking
[issue #698](https://github.com/ceoloide/ergogen-gui/issues/698). Every alert
enters `pnpm-lock.yaml` exclusively as a transitive dependency of
`monaco-editor@0.55.1` (`dompurify@3.2.7`), verified with `pnpm why dompurify`.

## Executive summary

- **Alerts audited:** 23 open runtime alerts on `dompurify@3.2.7` (1 high, 15
  medium, 7 low).
- **Why a `pnpm` override is rejected:** [vite.config.mts](../../vite.config.mts)
  copies `node_modules/monaco-editor/min/vs` verbatim into the built site. That
  prebuilt bundle statically inlines `DOMPurify 3.2.7` inside
  `min/vs/editor.api-CalNCsUg.js` and never imports the `dompurify` npm package.
  Overriding `dompurify` in `package.json` would silence Dependabot without
  changing a single byte shipped to browsers.
- **Why upgrading `monaco-editor` is deferred:** As of 2026-12-30, both
  `monaco-editor@0.58.0` (`latest`) and `monaco-editor@0.59.0-dev-20261230`
  (`next`) declare `"dompurify": "3.4.17"`. Neither resolves the sole high alert
  (`GHSA-hrxw-jjj6-2g2j`, fixed in `3.5.0`) or the `< 3.4.18` medium alert
  (`GHSA-qm7q-q8h9-jg8q`, fixed in `3.4.18`).
- **Reachability conclusion:** 22 of the 23 alerts are strictly unreachable
  through Monaco's inlined DOMPurify call sites. The remaining alert
  (`GHSA-v9jr-rg53-9pgp` / `CVE-2026-41238`, medium) is a secondary bypass that
  requires a prior `Object.prototype` pollution vulnerability plus untrusted
  raw HTML reaching Monaco's sanitizer; neither condition is met in this app.
- **Recommended action:** Dismiss all 23 alerts as **Vulnerable code is not
  actually used** (`not_used`) referencing this record, and track upgrading
  `monaco-editor` in a dedicated follow-up issue once a stable release bundles
  `dompurify >= 3.5.0`.

## Why neither a `pnpm` override nor a `monaco-editor` upgrade resolves this now

### Shipped bytes ignore the npm `dompurify` package

In [vite.config.mts](../../vite.config.mts), `monacoFiles()` uses
`vite-plugin-static-copy` to copy `node_modules/monaco-editor/min/vs` directly
into `dist/monaco/vs`, and [src/index.tsx](../../src/index.tsx) configures
`@monaco-editor/react` via
``loader.config({ paths: { vs: `${import.meta.env.BASE_URL}monaco/vs` } })``.

Direct inspection of `node_modules/monaco-editor` (`0.55.1`) confirms:

- Zero runtime JavaScript files under `node_modules/monaco-editor` contain an
  `import` or `require` of the `dompurify` npm package.
- Across all 121 files in `node_modules/monaco-editor/min/vs`, DOMPurify appears
  in exactly one file: `node_modules/monaco-editor/min/vs/editor.api-CalNCsUg.js`,
  which embeds the `/*! @license DOMPurify 3.2.7 ... */` source inline (matching
  `node_modules/monaco-editor/esm/vs/base/browser/dompurify/dompurify.js`).
- `pnpm why dompurify` confirms `monaco-editor@0.55.1` is the sole package
  depending on `dompurify@3.2.7` in [pnpm-lock.yaml](../../pnpm-lock.yaml).

Adding `pnpm.overrides.dompurify` would rewrite the lockfile entry that
Dependabot scans while leaving `DOMPurify 3.2.7` byte-for-byte unchanged inside
`dist/monaco/vs/editor.api-CalNCsUg.js`. That would manufacture a false sense of
remediation and is rejected.

### Upstream `monaco-editor` has not yet shipped `dompurify >= 3.5.0`

Verified against the npm registry on 2026-12-30:

| Package & dist-tag         | Version                              | Declared `dompurify` | Resolves high alert (`>= 3.5.0`)?                    |
| :------------------------- | :----------------------------------- | :------------------- | :--------------------------------------------------- |
| Installed (`package.json`) | `monaco-editor@0.55.1`               | `3.2.7`              | No                                                   |
| `monaco-editor@latest`     | `0.58.0`                             | `3.4.17`             | No (still leaves `#178` high and `#177` medium open) |
| `monaco-editor@next`       | `0.59.0-dev-20261230`                | `3.4.17`             | No (still leaves `#178` high and `#177` medium open) |
| `dompurify@latest`         | `3.5.2` (3.5.0 published 2026-11-22) | —                    | Upstream fix exists, awaiting Monaco adoption        |

Upgrading from `0.55.1` to `0.58.0` today would incur a three-minor-version
Monaco upgrade (and potential bundle/precache budget churn) while still failing
to clear the high-severity alert (`#178`). Deferring the upgrade until a stable
`monaco-editor` release bundles `dompurify >= 3.5.0` avoids a double upgrade
while carrying no exploitable exposure in the interim.

## Alert inventory (23 open alerts)

Verified via
`gh api --paginate 'repos/ceoloide/ergogen-gui/dependabot/alerts?state=open&package=dompurify&per_page=100'`
on 2026-12-30. All 23 alerts are `runtime` / `transitive` on
`pnpm-lock.yaml`: 1 high (`< 3.5.0`), 1 medium (`< 3.4.18`), and 21 medium/low
(`<= 3.4.17`).

| Alert  | GHSA                  | CVE               | Severity | Vulnerable range     | First patched | Vulnerability class & summary                                                                                              |
| :----- | :-------------------- | :---------------- | :------- | :------------------- | :------------ | :------------------------------------------------------------------------------------------------------------------------- |
| `#178` | `GHSA-hrxw-jjj6-2g2j` | `CVE-2026-144292` | High     | `< 3.5.0`            | `3.5.0`       | `SAFE_FOR_TEMPLATES` bypass via nested `<form>` reassembly on reparse                                                      |
| `#177` | `GHSA-qm7q-q8h9-jg8q` | `CVE-2026-140391` | Medium   | `< 3.4.18`           | `3.4.18`      | `SAFE_FOR_TEMPLATES` bypass via nested `<form>` and orphaned end tags                                                      |
| `#26`  | `GHSA-v2wj-7wpq-c8vv` | `CVE-2026-0540`   | Medium   | `>= 3.1.3, <= 3.3.1` | `3.3.2`       | Rawtext wrapper mXSS: missing `noscript`/`xmp`/`noembed`/`noframes`/`iframe` in `SAFE_FOR_XML` regex                       |
| `#28`  | `GHSA-h8r8-wccr-v5f2` | `CVE-2026-65914`  | Medium   | `< 3.3.2`            | `3.3.2`       | Rawtext wrapper mXSS via re-contextualization into `script`/`xmp`/`iframe`/`noembed`/`noframes`/`noscript` via `innerHTML` |
| `#30`  | `GHSA-cj63-jhhr-wcxv` | `CVE-2026-65913`  | Medium   | `<= 3.3.1`           | `3.3.2`       | `USE_PROFILES` `Array.prototype` pollution allows event handlers                                                           |
| `#31`  | `GHSA-cjmm-f4jc-qw8r` | `CVE-2026-65912`  | Medium   | `<= 3.3.1`           | `3.3.2`       | Function-based `ADD_ATTR` predicate (`EXTRA_ELEMENT_HANDLING.attributeCheck`) skips URI validation                         |
| `#33`  | `GHSA-39q2-94rc-95cp` | `CVE-2026-65903`  | Medium   | `<= 3.3.3`           | `3.4.0`       | Function-based `ADD_TAGS` (`EXTRA_ELEMENT_HANDLING.tagCheck`) bypasses `FORBID_TAGS`                                       |
| `#34`  | `GHSA-v9jr-rg53-9pgp` | `CVE-2026-41238`  | Medium   | `>= 3.0.1, < 3.4.0`  | `3.4.0`       | `Object.prototype` pollution to XSS bypass via default `CUSTOM_ELEMENT_HANDLING` fallback                                  |
| `#35`  | `GHSA-crv5-9vww-q3g8` | `CVE-2026-41239`  | Medium   | `>= 1.0.10, < 3.4.0` | `3.4.0`       | `SAFE_FOR_TEMPLATES` bypass in `RETURN_DOM` / `RETURN_DOM_FRAGMENT` mode                                                   |
| `#36`  | `GHSA-h7mw-gpvr-xq4m` | `CVE-2026-41240`  | Medium   | `< 3.4.0`            | `3.4.0`       | Function-based `ADD_TAGS` predicate bypasses `FORBID_TAGS` (asymmetry with `FORBID_ATTR`)                                  |
| `#50`  | `GHSA-r47g-fvhr-h676` | `CVE-2026-49459`  | Medium   | `<= 3.4.5`           | `3.4.6`       | `IN_PLACE` mode preserves attributes of a clobbered `<form>` root element                                                  |
| `#51`  | `GHSA-hpcv-96wg-7vj8` | `CVE-2026-49458`  | Medium   | `<= 3.4.5`           | `3.4.6`       | Cross-realm `IN_PLACE` sanitization bypass via realm-bound `instanceof` checks                                             |
| `#52`  | `GHSA-76mc-f452-cxcm` | `CVE-2026-65902`  | Medium   | `< 3.4.7`            | `3.4.7`       | Hook mutation of `data.allowedTags` / `data.allowedAttributes` pollutes global defaults                                    |
| `#53`  | `GHSA-x4vx-rjvf-j5p4` | `CVE-2026-65901`  | Low      | `<= 3.4.6`           | None listed   | `IN_PLACE` mode trusts attacker-controlled `nodeName` on live non-`form` DOM nodes                                         |
| `#54`  | `GHSA-rp9w-3fw7-7cwq` | `CVE-2026-49978`  | Medium   | `<= 3.4.6`           | `3.4.7`       | `IN_PLACE` bypass via attached shadow root inside `<template>.content`                                                     |
| `#55`  | `GHSA-gvmj-g25r-r7wr` | `CVE-2026-65900`  | Low      | `>= 3.0.0, <= 3.4.7` | `3.4.8`       | `SAFE_FOR_TEMPLATES` bypass inside `<template>` content in DOM output modes                                                |
| `#57`  | `GHSA-vxr8-fq34-vvx9` | `CVE-2026-65899`  | Low      | `< 3.4.9`            | `3.4.9`       | `TRUSTED_TYPES_POLICY` survives `clearConfig()` and poisons later `RETURN_TRUSTED_TYPE` output                             |
| `#59`  | `GHSA-cmwh-pvxp-8882` | `CVE-2026-65898`  | Medium   | `<= 3.4.10`          | `3.4.11`      | Hook mutation of `data.allowedAttributes` persists when `setConfig()` is used                                              |
| `#68`  | `GHSA-c2j3-45gr-mqc4` | `CVE-2026-66010`  | Low      | `<= 3.4.11`          | `3.4.12`      | `CUSTOM_ELEMENT_HANDLING` skips `afterSanitizeElements` for allowed custom elements                                        |
| `#91`  | `GHSA-55q2-fjhq-7xh7` | None              | Medium   | `<= 3.4.12`          | `3.4.13`      | `IN_PLACE` hook removal leaves detached subtree event handlers executable                                                  |
| `#139` | `GHSA-6688-9rhm-gjv2` | None              | Low      | `<= 3.4.15`          | `3.4.16`      | `IN_PLACE` returns force-removed rawtext root whose text re-executes on HTML reparse                                       |
| `#149` | `GHSA-c6gr-qvv4-5v3f` | None              | Low      | `<= 3.4.16`          | `3.4.17`      | SMIL `attributeName=href` guard skipped when `PARSER_MEDIA_TYPE` is `application/xhtml+xml`                                |
| `#150` | `GHSA-mrv2-3pqr-j5jr` | `CVE-2026-116803` | Low      | `<= 3.4.16`          | `3.4.17`      | `IN_PLACE` hook removing parent/sibling leaves detached subtree event handlers armed                                       |

## Primary-source audit of Monaco usage in `ceoloide/ergogen-gui`

### Every Monaco invocation surface in `src/`

Grep across `src/` confirms exactly five production files touch Monaco or
`@monaco-editor/react`:

1. **[src/index.tsx](../../src/index.tsx):** Calls
   ``loader.config({ paths: { vs: `${import.meta.env.BASE_URL}monaco/vs` } })``,
   initializes `loader.init()`, and calls `defineErgogenTheme(monaco)` before
   mounting React. Registers no language providers, hover providers, completion
   providers, or custom widgets.
2. **[src/utils/monaco.ts](../../src/utils/monaco.ts):** Calls
   `monaco.editor.defineTheme('ergogen-theme', ...)` once. Touches no other
   Monaco API.
3. **[src/molecules/ConfigEditor.tsx](../../src/molecules/ConfigEditor.tsx):**
   Mounts `<Editor language="yaml" theme="ergogen-theme" ... />` for the
   keyboard YAML configuration. In `onMount`, registers one editor action
   (`generate-config` bound to `Ctrl/Cmd+Enter`) and an `onDidBlurEditorText`
   listener. Does not register any YAML language server, schema, hover, or
   completion provider; Monaco's `yaml` support in `basic-languages/yaml` is a
   Monarch tokenizer only.
4. **[src/molecules/InjectionEditor.tsx](../../src/molecules/InjectionEditor.tsx):**
   Mounts `<Editor language={language} theme="ergogen-theme" options={options} ... />`
   where `options` only passes `{ readOnly }` and `language` is `'xml'` for SVG
   outlines (Monarch tokenizer only, `basic-languages/xml`) or `'javascript'`
   for footprint, template, and JS outline injections.
5. **[src/atoms/TextPreview.tsx](../../src/atoms/TextPreview.tsx):** Read-only
   preview wrapper rendered only by
   [src/molecules/FilePreview.tsx](../../src/molecules/FilePreview.tsx) for
   `yaml` (`language="yaml"`), `txt`/`dsn`/`ses` (`language="text"`), and
   `jscad` (`language="javascript"`).

No code in `src/` calls `monaco.languages.*`, constructs `IMarkdownString`
objects, or imports `dompurify`.

### Exact DOMPurify call sites inside the shipped `monaco-editor@0.55.1` bundle

Direct inspection of `node_modules/monaco-editor/min/vs/editor.api-CalNCsUg.js`
(cross-referenced with `node_modules/monaco-editor/esm/vs/base/browser/domSanitize.js`,
`markdownRenderer.js`, `dom.js`, and `ui/button/button.js`) shows that the
inlined DOMPurify instance (`K_` in `editor.api-CalNCsUg.js`) has exactly six
property accesses in the entire shipped bundle:

- `K_.sanitize` — **2 call sites**, both inside `doSanitizeHtml` (`Cq` in
  `editor.api-CalNCsUg.js`):
  - `K_.sanitize(untrusted, { ...resolvedConfig, RETURN_DOM_FRAGMENT: true })`
    (when called via `safeSetInnerHtml`)
  - `K_.sanitize(untrusted, { ...resolvedConfig, RETURN_TRUSTED_TYPE: true })`
    (when called via `sanitizeHtml`)
- `K_.addHook` — **3 call sites**, all inside `doSanitizeHtml` /
  `hookDomPurifyHrefAndSrcSanitizer`:
  - `afterSanitizeAttributes`: validates `href` and `src` against
    `allowedLinkProtocols` / `allowedMediaProtocols` and removes disallowed
    attributes.
  - `uponSanitizeElement`: registered only when `replaceWithPlaintext` is set;
    reads `!data.allowedTags[data.tagName]` and replaces disallowed elements
    with text nodes without mutating `data.allowedTags`.
  - `uponSanitizeAttribute`: registered only when attribute predicates are
    present (`style` and `class` on `SPAN` in `allowedMarkdownHtmlAttributes`);
    mutates only `e.keepAttr` and `e.attrValue`, never `e.allowedAttributes`.
- `K_.removeAllHooks` — **1 call site**, in a `finally` block wrapping every
  `doSanitizeHtml` invocation.

Configuration options verified at both `K_.sanitize` call sites:

| DOMPurify option / API                             | Used in shipped Monaco `0.55.1`?   | Verified behavior                                                                                                                                                                                             |
| :------------------------------------------------- | :--------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ALLOWED_TAGS`                                     | Yes (string array)                 | Explicit allowlist (`basicMarkupHtmlTags` / `allowedMarkdownHtmlTags` / `buttonSanitizerConfig`); excludes `script`, `noscript`, `xmp`, `iframe`, `noembed`, `noframes`, `form`, `template`, `animate`, `set` |
| `ALLOWED_ATTR`                                     | Yes (string array)                 | Explicit lowercase string array built via `Array.from(allowedAttrNames)`                                                                                                                                      |
| `ALLOW_UNKNOWN_PROTOCOLS`                          | Yes (`true`)                       | Paired with `afterSanitizeAttributes` hook enforcing `http`/`https` (and `mailto`/`file`/`data` per config)                                                                                                   |
| `RETURN_DOM_FRAGMENT`                              | Yes (`true` in `safeSetInnerHtml`) | Returned `DocumentFragment` is appended via `reset(node, fragment)` (`parent.textContent = ''; parent.append(...children);` in `dom.js`), never via `innerHTML`                                               |
| `RETURN_TRUSTED_TYPE`                              | Yes (`true` in `sanitizeHtml`)     | Called solely by `renderAsPlaintext` (`markdownRenderer.js`), which calls `.toString()`, unescapes entities, and passes the resulting plain string to `Button.setTitle()` (`button.js`)                       |
| `SAFE_FOR_TEMPLATES`                               | **No** (default `false`)           | Never passed                                                                                                                                                                                                  |
| `IN_PLACE`                                         | **No** (default `false`)           | Never passed; input `untrusted` is always a string, never a DOM `Node`                                                                                                                                        |
| `RETURN_DOM`                                       | **No** (default `false`)           | Never passed (`RETURN_DOM_FRAGMENT` is used instead)                                                                                                                                                          |
| `USE_PROFILES`                                     | **No** (default `false`)           | Never passed                                                                                                                                                                                                  |
| `ADD_TAGS` / `ADD_ATTR` / `EXTRA_ELEMENT_HANDLING` | **No**                             | Never passed                                                                                                                                                                                                  |
| `FORBID_TAGS` / `FORBID_ATTR`                      | **No**                             | Never passed                                                                                                                                                                                                  |
| `CUSTOM_ELEMENT_HANDLING`                          | **No** (default fallback)          | Never configured to allow custom elements; default fallback exists internally in DOMPurify `3.2.7`                                                                                                            |
| `PARSER_MEDIA_TYPE`                                | **No** (default `'text/html'`)     | Never set to `'application/xhtml+xml'`                                                                                                                                                                        |
| `TRUSTED_TYPES_POLICY`                             | **No**                             | Never passed                                                                                                                                                                                                  |
| `setConfig()` / `clearConfig()`                    | **No**                             | Zero references on `K_` in `editor.api-CalNCsUg.js`                                                                                                                                                           |

### What inputs can actually reach Monaco's Markdown/HTML renderer?

Tracing every caller of `domSanitize.js` and `markdownRenderer.js` in Monaco
against the languages active in `ergogen-gui`:

- **`yaml` (`ConfigEditor`, `TextPreview`), `xml` (`InjectionEditor` SVG
  outlines), and `text` (`TextPreview` `txt`/`dsn`/`ses`):** Use only Monarch
  syntax highlighters or plain text. No language worker, hover provider,
  completion provider, or signature-help provider runs for these models.
- **`javascript` (`InjectionEditor` JS footprints/templates/outlines,
  `TextPreview` `jscad`):** Uses Monaco's built-in `ts.worker`
  (`esm/vs/language/typescript/languageFeatures.js`), whose `QuickInfoAdapter`
  (`provideHover`), `SuggestAdapter` (`provideCompletionItems`), and
  `SignatureHelpAdapter` (`provideSignatureHelp`) render JSDoc comments from
  the open JavaScript buffer as `IMarkdownString` values.
  - All three adapters construct `{ value: ... }` **without** `supportHtml: true`
    and **without** `isTrusted: true`.
  - In `markdownRenderer.js`, `createMarkdownRenderer` checks
    `if (!markdown.supportHtml)` and installs a `marked` `renderer.html` hook
    that returns `''` for untrusted strings, stripping raw HTML tokens before
    DOMPurify is invoked.
  - Monaco's internal UI widgets (`unicodeHighlighter` hover, `button.js`
    labels, editor message banners) pass static or escaped internal strings.
- **External inputs (URL share links and GitHub imports):**
  [src/utils/share.ts](../../src/utils/share.ts) decodes lz-string hash
  fragments with `JSON.parse` and validates shallow fields (`config` string and
  `injections` `[type, name, content]` string tuples) without recursive object
  merging. Shared configs load into `ConfigEditor` (`yaml`); shared or
  imported JS injections can be viewed in `InjectionEditor` (`javascript`).

### Client-only threat model and existing trust boundary

`ceoloide/ergogen-gui` is a static, client-only SPA deployed to GitHub Pages
(no backend, no user accounts, no authentication cookies or server sessions, and
no CSP `<meta>` header in [index.html](../../index.html)).

Equally important for risk triage: as documented in
[Generation in DEVELOPMENT.md](../../DEVELOPMENT.md#generation),
[src/utils/injectionEvaluator.ts](../../src/utils/injectionEvaluator.ts)
executes JavaScript injections from share links or imported repositories via
`new Function` inside a same-origin Web Worker (explicitly not a sandbox). Any
attacker able to convince a user to load a malicious JavaScript injection
already obtains same-origin worker code execution directly, without needing a
user to open `InjectionEditor`, hover a JSDoc symbol, and trigger a DOMPurify
bypass.

## Risk conclusion by vulnerability class

| Vulnerability class                                                            | Alerts                                            | Status in `ergogen-gui`                                              | Primary-source evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| :----------------------------------------------------------------------------- | :------------------------------------------------ | :------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SAFE_FOR_TEMPLATES` bypasses                                                  | `#35`, `#55`, `#177`, **`#178` (High)**           | **Strictly unreachable**                                             | `SAFE_FOR_TEMPLATES` is never set at either `K_.sanitize` call site; React 19 compiles JSX at build time and has no client-side in-DOM template compiler (Vue/AngularJS).                                                                                                                                                                                                                                                                                                                                                                             |
| `IN_PLACE` live-DOM sanitization bypasses                                      | `#50`, `#51`, `#53`, `#54`, `#91`, `#139`, `#150` | **Strictly unreachable**                                             | `IN_PLACE` is never set; Monaco passes HTML strings only, never live DOM nodes, cross-realm nodes, `<form>` roots, or `<template>` shadow roots.                                                                                                                                                                                                                                                                                                                                                                                                      |
| Function-based `ADD_TAGS` / `ADD_ATTR` (`EXTRA_ELEMENT_HANDLING`)              | `#31`, `#33`, `#36`                               | **Strictly unreachable**                                             | Monaco never passes `ADD_TAGS`, `ADD_ATTR`, `FORBID_TAGS`, `FORBID_ATTR`, or `EXTRA_ELEMENT_HANDLING` to DOMPurify.                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `USE_PROFILES` `Array.prototype` pollution                                     | `#30`                                             | **Strictly unreachable**                                             | Monaco never sets `USE_PROFILES`; `ALLOWED_ATTR` is always set explicitly from `Array.from(allowedAttrNames)`.                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| XHTML `PARSER_MEDIA_TYPE` SMIL `<animate>` bypass                              | `#149`                                            | **Strictly unreachable**                                             | Monaco uses the default `'text/html'` parser mode and allows neither `<animate>`/`<set>` nor `attributeName`.                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `CUSTOM_ELEMENT_HANDLING` skips `afterSanitizeElements`                        | `#68`                                             | **Strictly unreachable**                                             | Monaco never configures `CUSTOM_ELEMENT_HANDLING.tagNameCheck` and never registers an `afterSanitizeElements` hook.                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Hook mutation of `data.allowedTags` / `data.allowedAttributes` & `setConfig()` | `#52`, `#59`                                      | **Strictly unreachable**                                             | `K_.setConfig` is never called; explicit `ALLOWED_TAGS` and `ALLOWED_ATTR` arrays are passed per call; Monaco's hooks never mutate `data.allowedTags` or `data.allowedAttributes`; `K_.removeAllHooks()` runs in `finally`.                                                                                                                                                                                                                                                                                                                           |
| `TRUSTED_TYPES_POLICY` survives `clearConfig()`                                | `#57`                                             | **Strictly unreachable**                                             | Monaco never calls `K_.clearConfig()` or passes `TRUSTED_TYPES_POLICY`; the only `RETURN_TRUSTED_TYPE: true` caller (`renderAsPlaintext`) immediately converts the output to a plain string via `.toString()`.                                                                                                                                                                                                                                                                                                                                        |
| Rawtext wrapper re-contextualization mXSS (`SAFE_FOR_XML`)                     | `#26`, `#28`                                      | **Strictly unreachable**                                             | `safeSetInnerHtml` uses `RETURN_DOM_FRAGMENT: true` and appends DOM nodes via `reset()` (`parent.append(...)`), not `innerHTML`, into `<div>`/`<a>` containers; `button.js` reads `.innerHTML` only from a `<p>` and re-sanitizes with `RETURN_DOM_FRAGMENT: true`; rawtext tags (`noscript`, `xmp`, `iframe`, `noembed`, `noframes`, `script`) are absent from all allowlists and sink containers.                                                                                                                                                   |
| Default `CUSTOM_ELEMENT_HANDLING` fallback via `Object.prototype` pollution    | `#34` (`CVE-2026-41238`)                          | **Unreachable without separate prerequisite (residual gadget only)** | Monaco omits `CUSTOM_ELEMENT_HANDLING`, so the vulnerable fallback code exists inside DOMPurify `3.2.7`. Exploitation still requires (1) an independent `Object.prototype` pollution gadget (none found in `src/`), and (2) attacker-controlled raw HTML surviving `marked` (`ts.worker` hover/completion sets `supportHtml: false`, so `renderer.html` drops raw HTML before DOMPurify). Even in the hypothetical hover case for JS injections, loading untrusted JS injections already executes code via `new Function` in `injectionEvaluator.ts`. |

## Disposition and revisit trigger

### Recommended Dependabot dismissal

- **Scope:** All 23 open runtime `dompurify` Dependabot alerts (`#26`, `#28`,
  `#30`, `#31`, `#33`, `#34`, `#35`, `#36`, `#50`, `#51`, `#52`, `#53`, `#54`,
  `#55`, `#57`, `#59`, `#68`, `#91`, `#139`, `#149`, `#150`, `#177`, `#178`)
  inherited from `monaco-editor@0.55.1`.
- **GitHub dismissal reason:** `not_used` ("Vulnerable code is not actually
  used").
- **Dismissal comment (template for owner use):**
  > Transitive dependency of `monaco-editor@0.55.1` (inlined `DOMPurify 3.2.7`
  > in `min/vs/editor.api-*.js`). Audited in `docs/records/monaco-dompurify-audit.md`:
  > 22/23 alerts target unused DOMPurify options/sinks (`SAFE_FOR_TEMPLATES`,
  > `IN_PLACE`, `ADD_TAGS`/`ADD_ATTR` predicates, `USE_PROFILES`, XHTML SMIL,
  > `setConfig`/`clearConfig`, rawtext `innerHTML` wrappers), and the remaining
  > alert (`GHSA-v9jr-rg53-9pgp`) requires an independent `Object.prototype`
  > pollution gadget plus raw HTML reaching Monaco's sanitizer. A `pnpm`
  > override would not alter shipped bytes, and `monaco-editor@0.58.0` still
  > bundles `dompurify@3.4.17` (`< 3.5.0`). Tracked for upgrade once a stable
  > `monaco-editor` release ships `dompurify >= 3.5.0`.

### Revisit and upgrade trigger

Revisit this disposition and open an upgrade PR for `monaco-editor` when **any**
of the following occurs:

1. **Primary trigger:** A stable `monaco-editor` release on npm declares and
   inlines `dompurify >= 3.5.0` (verified via both
   `npm view monaco-editor dependencies` and inspecting the inlined version
   string in `node_modules/monaco-editor/min/vs`), tracked in a dedicated
   follow-up GitHub issue.
2. **Scope-change trigger:** `ceoloide/ergogen-gui` adds a custom Monaco hover,
   completion, or widget provider that sets `supportHtml: true` or
   `isTrusted: true` on user- or URL-controlled input, or introduces a direct
   dependency on `dompurify`.
3. **New-advisory trigger:** A new `dompurify` advisory affects default-config
   `RETURN_DOM_FRAGMENT: true` string sanitization without requiring
   `SAFE_FOR_TEMPLATES`, `IN_PLACE`, prototype pollution, or rawtext `innerHTML`
   re-contextualization.
