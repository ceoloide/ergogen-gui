# Undetected mutants

`pnpm test:mutation` runs Stryker on `src/features/sharing/share.ts`,
`src/features/downloads/zip.ts`, `src/shared/lib/injections.ts`, and
`src/features/generation/configAnalyzer.ts`, as
[Mutation testing in DEVELOPMENT.md](../../DEVELOPMENT.md#mutation-testing)
describes. This file names each mutant that no unit test detects, under the
reason why it stays undetected. The mutant behaves like the original code, it
changes only console output, or it needs an input that no caller passes.

`pnpm check:survivors` reads `reports/mutation/mutation.json`. It lists each
undetected mutant that this file does not name, and each entry here that names
no undetected mutant. The nightly workflow
[mutation.yaml](../../.github/workflows/mutation.yaml) runs it after Stryker,
and a line in either list fails the run. When a change adds or moves an
undetected mutant, kill the mutant with a test that asserts behavior. If no
test can tell the mutant from the original code, add the line that
`pnpm check:survivors` prints for it under the reason that fits.

Each entry is that line. It names the file and the range of code that Stryker
replaces, in the form that `stryker run --mutate` reads, then the Stryker
mutator and the code that Stryker puts in place of the range.

[Run 46055161348](https://github.com/ceoloide/ergogen-gui/actions/runs/46055161348)
of `mutation.yaml`, on 2026-11-27 at commit 628ea11, left 226 mutants
undetected. The property tests of
[#423](https://github.com/ceoloide/ergogen-gui/pull/423) detect 16 of them. The
tests added with this file detect 107, and this file named the other 103. The
fix of [#432](https://github.com/ceoloide/ergogen-gui/issues/432) replaced the
code of 4 of them, and the fix of
[#433](https://github.com/ceoloide/ergogen-gui/issues/433) deleted the code of
3, so 96 remain. The upgrade to Stryker 10.3.0 in
[#610](https://github.com/ceoloide/ergogen-gui/pull/610) added the
`BitwiseOperator` mutator, which left 3 more, for 99. A run on 2027-01-01 at
commit 98788fa left 93. The test
`leaves out an injection without a name and writes an empty file for one without content`,
added after that run, detects 2 of them, which left 91. The change for
[#339](https://github.com/ceoloide/ergogen-gui/issues/339) that moved
`injections.ts` to `src/shared/lib` also moved a warning text out of it, to a
file that Stryker does not change, so 90 remain.

## Equivalent mutants

No input that the types of the function allow makes one of these mutants behave
differently from the original code.

### JSZip returns a folder for every name

`folder(name)` in JSZip creates the folder when it is missing and returns a
JSZip object rooted at it. For a string, it never returns `null`, as
`jszip/lib/object.js` shows. A check that the returned folder exists is always
true. A second call for the same path returns a folder at the same path, so the
folder cache in `writeInjections` saves calls but changes no entry of the
archive.

- `src/features/downloads/zip.ts:41:9-41:21` ConditionalExpression `true`
- `src/features/downloads/zip.ts:49:13-49:24` ConditionalExpression `true`
- `src/features/downloads/zip.ts:51:11-51:48` CallExpression `;`
- `src/features/downloads/zip.ts:82:15-82:30` ConditionalExpression `true`
- `src/features/downloads/zip.ts:85:15-85:29` ConditionalExpression `true`
- `src/features/downloads/zip.ts:100:9-100:19` ConditionalExpression `true`
- `src/features/downloads/zip.ts:126:13-126:25` ConditionalExpression `true`
- `src/features/downloads/zip.ts:129:13-129:24` ConditionalExpression `true`
- `src/features/downloads/zip.ts:143:9-143:20` ConditionalExpression `true`
- `src/features/downloads/zip.ts:182:7-182:20` ConditionalExpression `true`

### An empty list leads to the same result

`writeInjections` writes one file for each injection, so an empty list writes
nothing. `filterInjectionsForSharing` returns an empty list for an empty list,
and `encodeConfig` leaves an empty injection list out of the link. The test
`leaves an empty injection list out of the link` checks the last rule.

- `src/features/sharing/share.ts:220:34-220:55` ConditionalExpression `true`
- `src/features/sharing/share.ts:220:34-220:55` EqualityOperator `injections.length >= 0`
- `src/features/sharing/share.ts:227:5-227:54` ConditionalExpression `true`
- `src/features/sharing/share.ts:227:26-227:54` ConditionalExpression `true`
- `src/features/sharing/share.ts:227:26-227:54` EqualityOperator `injectionsToShare.length >= 0`
- `src/features/sharing/share.ts:380:22-380:45` ConditionalExpression `false`
- `src/features/downloads/zip.ts:186:21-186:42` ConditionalExpression `true`
- `src/features/downloads/zip.ts:186:21-186:42` EqualityOperator `injections.length >= 0`

### An injection without a type is a footprint

`writeInjections` compares the type only with `outline` and `template`, and
treats every other type as a footprint. An empty default type gives the same
folder and the same file extension as the default `footprint`.

- `src/features/downloads/zip.ts:30:19-30:30` StringLiteral `""`

### No set of used names holds undefined

`extractUsedInjectionsFromCanonical` adds only strings to the sets of used
names. Without the check for a missing name, `filterInjectionsForSharing` looks
up `undefined` in one of these sets and does not find it, so it still leaves the
injection out.

- `src/features/sharing/share.ts:387:7-387:25` ConditionalExpression `true`

### The date of an ISO timestamp has no colon or period

`generateAndSaveZip` replaces each `:` and `.` of `toISOString()` and then keeps
only the date before `T`. The date has neither character, so the replacement
text never reaches the file name.

- `src/features/downloads/zip.ts:166:23-166:26` StringLiteral `""`

### JSON has no undefined value

`decodeConfig` checks that `injections` is a key of the parsed link and that
its value is not `undefined`. An object from `JSON.parse` has no `undefined`
value and inherits no `injections` key, so each check alone gives the same
result.

- `src/features/sharing/share.ts:138:7-139:47` LogicalOperator `'injections' in shareableConfig || shareableConfig.injections !== undefined`
- `src/features/sharing/share.ts:139:7-139:47` ConditionalExpression `true`

### The hash of a URL is empty or longer than one character

`window.location.hash` is the empty string when the URL has no fragment or an
empty one. Otherwise it is `#` followed by the fragment. It is never `#` alone,
so `hash.length <= 1` is true only when `!hash` is true.

- `src/features/sharing/share.ts:243:7-243:32` LogicalOperator `!hash && hash.length <= 1`
- `src/features/sharing/share.ts:243:16-243:32` ConditionalExpression `false`
- `src/features/sharing/share.ts:243:16-243:32` EqualityOperator `hash.length < 1`

### A string, number, or boolean has nothing for the next check to keep

The canonical output reaches `extractUsedInjectionsFromCanonical` from the
engine worker through a structured clone, and `analyzeConfiguration` reads YAML.
Neither holds a function. A value that fails a check for an object is then a
string, a number, a boolean, `null`, or `undefined`, and the code around each
of these checks already handles `null` and `undefined`. Without the check, the
code reads properties of the value, and none of them changes the result.

`Object.values` of a string gives strings of one character, which the next
check skips, and `Object.values` of a number or a boolean is empty. A string, a
number, or a boolean has no `pcbs`, `outlines`, `meta`, or `zone` property.
`getPointZone` returns a zone that is a number or a boolean unchanged, and no
zone name equals it, because zone names are strings.

- `src/features/generation/configAnalyzer.ts:156:14-156:36` ConditionalExpression `false`
- `src/features/generation/configAnalyzer.ts:158:16-158:40` ConditionalExpression `false`
- `src/features/generation/configAnalyzer.ts:164:7-164:31` ConditionalExpression `true`
- `src/features/sharing/share.ts:311:21-311:50` ConditionalExpression `false`
- `src/features/sharing/share.ts:318:31-318:71` ConditionalExpression `true`
- `src/features/sharing/share.ts:320:19-320:42` ConditionalExpression `false`
- `src/features/sharing/share.ts:328:29-328:63` ConditionalExpression `true`
- `src/features/sharing/share.ts:344:5-344:49` ConditionalExpression `true`
- `src/features/sharing/share.ts:347:28-347:60` ConditionalExpression `false`

### Callers of checkForInjectionConflict read only hasConflict

`checkForInjectionConflict` is private. `mergeInjectionArraysWithResolution`
always passes it an array, and `some` on an empty array finds no conflict.
Both callers read only `hasConflict`, which is falsy in `{}` and in
`{ hasConflict: false }`. `getInjectionConflicts` returns a conflict only when
`hasConflict` is true. Without its own check for missing injections,
`getInjectionConflicts` passes `undefined` or an empty list to
`checkForInjectionConflict`, which finds no conflict, so the result is still an
empty list.

- `src/shared/lib/injections.ts:59:7-59:61` ConditionalExpression `false`
- `src/shared/lib/injections.ts:59:7-59:61` LogicalOperator `!existingInjections && existingInjections.length === 0`
- `src/shared/lib/injections.ts:59:30-59:61` ConditionalExpression `false`
- `src/shared/lib/injections.ts:59:63-61:4` BlockStatement `{}`
- `src/shared/lib/injections.ts:60:12-60:34` ObjectLiteral `{}`
- `src/shared/lib/injections.ts:71:10-71:32` ObjectLiteral `{}`
- `src/shared/lib/injections.ts:84:7-84:61` ConditionalExpression `false`
- `src/shared/lib/injections.ts:84:30-84:61` ConditionalExpression `false`
- `src/shared/lib/injections.ts:84:63-86:4` BlockStatement `{}`

### Each conflict strategy has one path

`mergeInjectionArraysWithResolution` handles each strategy of
`ConflictResolutionStrategy` in one branch. When the `skip` branch is empty or
never runs, `skip` matches no other branch, so the new injection is still left
out. The type has three strategies, and after `skip` and `overwrite` only
`keep-both` is left, so its check is always true. The `overwrite` branch finds
the injection with the same test that found the conflict, so `findIndex` never
returns -1 there.

- `src/shared/lib/injections.ts:179:11-179:32` ConditionalExpression `false`
- `src/shared/lib/injections.ts:179:26-179:32` StringLiteral `""`
- `src/shared/lib/injections.ts:179:34-182:8` BlockStatement `{}`
- `src/shared/lib/injections.ts:187:13-187:33` ConditionalExpression `true`
- `src/shared/lib/injections.ts:190:18-190:44` ConditionalExpression `true`

### SHA-256 writes each word before it reads it

`sha256` sets each word of `words` with `|=`, which turns a string into 0, and
sets `w[0]` to `w[15]` before it reads them, so an array that starts with a
string gives the same digest. One more step of the first loop reads the
character after the end. That character code is `NaN`, and `NaN << n` is 0, so
`|=` changes nothing. One more step of the copy loop sets `w[16]`, which the
next loop sets again before any read. One more step of the expansion loop sets
`w[64]`, which the compression loop never reads.

- `src/features/generation/configAnalyzer.ts:32:27-32:29` ArrayDeclaration `["Stryker was here"]`
- `src/features/generation/configAnalyzer.ts:55:21-55:38` EqualityOperator `idx <= utf8.length`
- `src/features/generation/configAnalyzer.ts:69:25-69:27` ArrayDeclaration `["Stryker was here"]`
- `src/features/generation/configAnalyzer.ts:70:21-70:27` EqualityOperator `i <= 16`
- `src/features/generation/configAnalyzer.ts:73:22-73:28` EqualityOperator `i <= 64`

### SHA-256 keeps one byte of each shifted word

`sha256` reads a byte of a hash word as `(word >>> n) & 0xff`, where `n` is 24,
16, or 8. `>>>` and `>>` differ only in the top `n` bits, which the shift fills.
The mask keeps bits 0 to 7, which none of these shifts fills, so both give the
same byte for every 32-bit word.

- `src/features/generation/configAnalyzer.ts:122:14-122:25` BitwiseOperator `word >> 24`
- `src/features/generation/configAnalyzer.ts:123:14-123:25` BitwiseOperator `word >> 16`
- `src/features/generation/configAnalyzer.ts:124:14-124:24` BitwiseOperator `word >> 8`

### An earlier line already settles the check

`getPointZone` returns early for a falsy zone, so the zone is never `null` at
the next check. Without a matrix zone, the loop over matrix zones runs zero
times, and the counts stay empty strings. That loop reads only the zones that
`matrixZonesList` kept as objects, so `zone?.mirror` never reads `undefined`.
`getPointZone` returns a zone name only for a point that is an object with an
object `meta`, so the checks of `pt` and `ptMeta` after it are always true.

- `src/features/generation/configAnalyzer.ts:161:35-161:48` ConditionalExpression `true`
- `src/features/generation/configAnalyzer.ts:247:7-247:17` ConditionalExpression `true`
- `src/features/generation/configAnalyzer.ts:266:56-266:68` OptionalChaining `zone.mirror`
- `src/features/generation/configAnalyzer.ts:273:13-273:41` ConditionalExpression `true`
- `src/features/generation/configAnalyzer.ts:273:13-273:41` LogicalOperator `pt || typeof pt === 'object'`
- `src/features/generation/configAnalyzer.ts:273:19-273:41` ConditionalExpression `true`
- `src/features/generation/configAnalyzer.ts:275:15-275:51` ConditionalExpression `true`
- `src/features/generation/configAnalyzer.ts:275:15-275:51` LogicalOperator `ptMeta || typeof ptMeta === 'object'`
- `src/features/generation/configAnalyzer.ts:275:25-275:51` ConditionalExpression `true`

## Console output only

### Error and warning text

These mutants change only the text or the data of a `logger.error` or
`logger.warn` call, or remove the call. The logger passes both to the console,
and no code reads the console.

- `src/features/sharing/share.ts:71:20-71:79` StringLiteral `""`
- `src/features/sharing/share.ts:84:20-84:77` StringLiteral `""`
- `src/features/sharing/share.ts:84:79-88:8` ObjectLiteral `{}`
- `src/features/sharing/share.ts:87:30-87:60` MethodExpression `decompressed`
- `src/features/sharing/share.ts:104:7-111:10` CallExpression `;`
- `src/features/sharing/share.ts:104:20-104:72` StringLiteral `""`
- `src/features/sharing/share.ts:104:74-111:8` ObjectLiteral `{}`
- `src/features/sharing/share.ts:106:20-106:78` ConditionalExpression `false`
- `src/features/sharing/share.ts:106:20-106:78` ConditionalExpression `true`
- `src/features/sharing/share.ts:106:48-106:56` StringLiteral `""`
- `src/features/sharing/share.ts:106:60-106:68` StringLiteral `""`
- `src/features/sharing/share.ts:108:11-108:69` ConditionalExpression `false`
- `src/features/sharing/share.ts:108:39-108:47` StringLiteral `""`
- `src/features/sharing/share.ts:108:51-108:59` StringLiteral `""`
- `src/features/sharing/share.ts:110:15-110:20` StringLiteral `""`
- `src/features/sharing/share.ts:152:22-152:78` StringLiteral `""`
- `src/features/sharing/share.ts:152:80-155:10` ObjectLiteral `{}`
- `src/features/sharing/share.ts:174:18-174:74` StringLiteral `""`
- `src/features/sharing/share.ts:174:76-178:6` ObjectLiteral `{}`

### The debug log

These mutants change only whether the `logger.info` call in `decodeConfig`
reports injections, and how many. The logger prints the call only when debug
logs are on. The test
`decodes a link without injections when the page URL has ?debug` checks that
the log appears with the decoded link and does not stop the link from loading.

- `src/features/sharing/share.ts:167:22-167:62` ConditionalExpression `false`
- `src/features/sharing/share.ts:167:22-167:62` ConditionalExpression `true`
- `src/features/sharing/share.ts:167:22-167:62` EqualityOperator `shareableConfig.injections === undefined`
- `src/features/sharing/share.ts:168:24-168:63` LogicalOperator `shareableConfig.injections?.length && 0`

## Unreachable mutants

### The engine writes every zone as an object

The engine reserves `zone` in a key and sets `meta.zone` of each point to the
zone object with its `name`, in `src/points.js` of the engine. This mutant
changes the result only for a point whose zone is the empty string, in a
configuration with a zone named with the empty string. The engine never writes
a zone as a string.

- `src/features/generation/configAnalyzer.ts:160:7-160:12` ConditionalExpression `false`
