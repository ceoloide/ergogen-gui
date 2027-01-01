// Moves files of src/ to the folders that scripts/codemods/layout.mts gives
// them, and rewrites everything that names their old paths:
//
//   node scripts/codemods/move-feature.mts [--check] [<group>...]
//
// A group is a feature, such as `sharing`, or `shared` or `app`. The tests of a
// file move with it. The script reads every file that Git lists, tracked or
// untracked and not ignored. It works in this order:
//
// 1. It checks the layout against the files, and stops before it writes
//    anything when one of these is true:
//    - A file of src/ has no entry, or an entry has no file.
//    - Two files would get the same path. Paths that differ only in case, and
//      `x.ts` beside `x.tsx`, count as the same.
//    - A destination exists while its source does too.
//    - A production file of a group imports from a later feature. Files that
//      have not moved yet count as part of the feature that the layout gives
//      them. Tests may import from any feature.
//    - An entry, which step 3 describes, cannot export by name what its
//      importers use: one of them imports a whole module, such as with
//      `import * as`, or two files export the same name.
// 2. It rewrites imports and re-exports, `import()`, `typeof import()`,
//    `new URL(…, import.meta.url)`, `require()`, and the paths of module mocks.
//    It reads them from the syntax tree, so code inside a string, such as the
//    `require('../utils')` of an injection, stays as it is.
// 3. It writes the entry of the feature, `index.ts`. Production code of a later
//    feature or of the app imports from the entry, which exports only the names
//    that this code imports. Everything else imports a file by its path: code
//    of the same feature, src/shared, tests, scripts, and `import()`. The entry
//    never exports from a file that production code loads with `import()` or
//    `new URL()`, because that would load the file at the start.
// 4. It rewrites paths from the repository root, such as src/gizmos/lens.ts, in
//    the text of every file, and formats the files that changed with Prettier.
// 5. It looks for what is left of the old paths and lists it: the path of a
//    moved file, also when a call joins it from segments or a regular
//    expression escapes it, and a folder of src/ that is now empty. Correct
//    these by hand. A glob or a sentence about a folder has no single new path.
//
// Steps 4 and 5 skip the layout itself and the records of past events in
// docs/records and tests/ci/reports. They read one file of docs/records,
// mutation-survivors.md, because `pnpm check:survivors` compares it with the
// current paths. In the other records, step 4 rewrites only the targets of
// links, which must still lead to a file.
//
// A second run changes no file. With `--check`, the script writes nothing: it
// checks the layout, with the import order of the named groups, and looks for
// old paths of the files that have moved already.
//
// Exit status: 0 on success, 1 when a check of step 1 or 5 fails, 2 when the
// arguments are wrong.
import { execFileSync } from 'node:child_process';
import {
  lstatSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  renameSync,
  rmdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { join, matchesGlob, posix } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import * as prettier from 'prettier';
import ts from 'typescript';
import {
  FEATURES,
  LAYOUT,
  ROOT_EXCEPTIONS,
  SHARED_FOLDERS,
  type Layout,
} from './layout.mts';

/** The text of each file, by its path from the repository root. */
export type Files = ReadonlyMap<string, string>;

export interface Plan {
  /** Why nothing may move. When there are any, `files` has no changes. */
  problems: string[];
  /** All files after the move. */
  files: Files;
  /** The new path of each file that moves, by its old one. */
  moves: ReadonlyMap<string, string>;
}

const GROUPS: readonly string[] = [...FEATURES, 'shared', 'app'];

const LAYOUT_PATH = 'scripts/codemods/layout.mts';
const SURVIVORS_PATH = 'docs/records/mutation-survivors.md';

/** Files that keep old paths: the layout, and records of past events. */
const keepsOldPaths = (path: string) =>
  path === LAYOUT_PATH ||
  path.startsWith('tests/ci/reports/') ||
  (path.startsWith('docs/records/') && path !== SURVIVORS_PATH);

const isTest = (path: string) =>
  /\.test\.tsx?$/.test(path) || path === 'src/setupTests.tsx';

const isProduction = (path: string) => path.startsWith('src/') && !isTest(path);

/** Code that can import a file of src/. public/ holds bundles of others. */
const isCode = (path: string) =>
  /\.[cm]?[jt]sx?$/.test(path) && !path.startsWith('public/');

const withoutExtension = (path: string) => path.replace(/\.tsx?$/, '');

const entryOf = (feature: string) => `src/features/${feature}/index.ts`;

/** The group of a path in the new folders, or undefined for any other path. */
function groupOf(path: string): string | undefined {
  const [root, top, folder = ''] = path.split('/');
  if (root !== 'src') return undefined;
  if (top === 'features') {
    return FEATURES.find((feature) => feature === folder);
  }
  if (top === 'shared') {
    return SHARED_FOLDERS.some((name) => name === folder)
      ? 'shared'
      : undefined;
  }
  return top === 'app' ? 'app' : undefined;
}

const featureOf = (path: string) =>
  FEATURES.find((feature) => feature === groupOf(path));

/**
 * The place of a path in the import order: src/shared and src/examples, then
 * each feature, then src/app and the files that stay directly in src/.
 */
function rankOf(path: string): number {
  if (groupOf(path) === 'shared' || path.startsWith('src/examples/')) return -1;
  const feature = featureOf(path);
  return feature ? FEATURES.indexOf(feature) : FEATURES.length;
}

interface Relocation {
  /** The entry of the layout that decides. */
  source: string;
  to: string;
}

type Relocate = (path: string) => Relocation | undefined;

/**
 * Finds the new path of an old one: a file of the layout, a test named after
 * one, such as lens.zoom.test.ts for lens.ts, or a file without its extension.
 */
function relocator(layout: Layout): Relocate {
  const entries = Object.entries(layout);
  const files = new Map<string, Relocation>(
    entries.map(([source, to]) => [source, { source, to }])
  );
  const stems = new Map<string, Relocation>(
    entries.map(([source, to]) => [
      withoutExtension(source),
      { source, to: withoutExtension(to) },
    ])
  );
  return (path) => {
    const exact = files.get(path) ?? stems.get(path);
    if (exact || !/\.test\.tsx?$/.test(path)) return exact;
    const nameStart = path.lastIndexOf('/');
    for (
      let dot = path.lastIndexOf('.');
      dot > nameStart;
      dot = path.lastIndexOf('.', dot - 1)
    ) {
      const owner = stems.get(path.slice(0, dot));
      if (owner) {
        return { source: owner.source, to: owner.to + path.slice(dot) };
      }
    }
    return undefined;
  };
}

/** The entries of the layout whose file is at its destination. */
const movedSources = (files: Files, layout: Layout): ReadonlySet<string> =>
  new Set(
    Object.entries(layout)
      .filter(([source, to]) => files.has(to) && !files.has(source))
      .map(([source]) => source)
  );

// Imports

type ReferenceKind = 'static' | 'dynamic' | 'type' | 'url' | 'mock' | 'require';

interface Reference {
  kind: ReferenceKind;
  literal: ts.StringLiteralLike;
  /** The declaration of a static import or re-export. */
  statement?: ts.ImportDeclaration | ts.ExportDeclaration;
}

const MOCK_METHODS = [
  'mock',
  'doMock',
  'unmock',
  'doUnmock',
  'importActual',
  'importMock',
];

function callKind({
  expression,
}: ts.CallExpression): ReferenceKind | undefined {
  if (expression.kind === ts.SyntaxKind.ImportKeyword) return 'dynamic';
  if (ts.isIdentifier(expression) && expression.text === 'require') {
    return 'require';
  }
  if (
    !ts.isPropertyAccessExpression(expression) ||
    !ts.isIdentifier(expression.expression)
  ) {
    return undefined;
  }
  const object = expression.expression.text;
  const method = expression.name.text;
  if (object === 'require' && method === 'resolve') return 'require';
  return ['vi', 'vitest'].includes(object) && MOCK_METHODS.includes(method)
    ? 'mock'
    : undefined;
}

const isModuleUrl = ({ expression, arguments: args }: ts.NewExpression) =>
  ts.isIdentifier(expression) &&
  expression.text === 'URL' &&
  args?.[1] !== undefined &&
  ts.isPropertyAccessExpression(args[1]) &&
  ts.isMetaProperty(args[1].expression) &&
  args[1].name.text === 'url';

/** Each place where the syntax tree names a module or a file by its path. */
function referencesOf(source: ts.SourceFile): Reference[] {
  const references: Reference[] = [];
  const add = (
    kind: ReferenceKind | undefined,
    literal: ts.Node | undefined,
    statement?: Reference['statement']
  ) => {
    if (
      kind &&
      literal &&
      ts.isStringLiteralLike(literal) &&
      /^\.{1,2}(\/|$)/.test(literal.text)
    ) {
      references.push({ kind, literal, ...(statement && { statement }) });
    }
  };
  const visit = (node: ts.Node) => {
    if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) {
      add('static', node.moduleSpecifier, node);
    } else if (ts.isExternalModuleReference(node)) {
      add('require', node.expression);
    } else if (
      ts.isImportTypeNode(node) &&
      ts.isLiteralTypeNode(node.argument)
    ) {
      add('type', node.argument.literal);
    } else if (ts.isCallExpression(node)) {
      add(callKind(node), node.arguments[0]);
    } else if (ts.isNewExpression(node) && isModuleUrl(node)) {
      add('url', node.arguments?.[0]);
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return references;
}

const IMPLIED_ENDINGS = ['', '.ts', '.tsx', '/index.ts', '/index.tsx'];

/** The file that a relative specifier names, and the ending it leaves out. */
function resolveSpecifier(files: Files, importer: string, specifier: string) {
  const [path = ''] = specifier.split(/[?#]/);
  const base = posix.join(posix.dirname(importer), path).replace(/\/$/, '');
  const implied = IMPLIED_ENDINGS.find((ending) => files.has(base + ending));
  return { path: base + (implied ?? ''), implied: implied ?? '' };
}

/** The specifier that `from` uses for `to`, in the form of an earlier one. */
function specifierFor(
  from: string,
  to: string,
  earlier = '',
  implied = '.ts'
): string {
  const named = implied ? withoutExtension(to) : to;
  const target = implied.startsWith('/')
    ? named.replace(/\/index$/, '')
    : named;
  const relative = posix.relative(posix.dirname(from), target) || '.';
  const path = /^\.{1,2}(\/|$)/.test(relative) ? relative : `./${relative}`;
  const slash = /^[^?#]*\/(?:$|[?#])/.test(earlier) ? '/' : '';
  return path + slash + (/[?#].*$/.exec(earlier)?.[0] ?? '');
}

// Entries

/** A name that a statement takes from a module, under the name it gives it. */
interface Binding {
  name: string;
  as: string;
  /** Whether the statement or the name itself has the modifier `type`. */
  type: boolean;
}

const isTypeOnly = (statement: ts.ImportDeclaration | ts.ExportDeclaration) =>
  ts.isExportDeclaration(statement)
    ? statement.isTypeOnly
    : statement.importClause?.phaseModifier === ts.SyntaxKind.TypeKeyword;

/** The names of an import or re-export, or undefined when it names none. */
function bindingsOf(
  statement: ts.ImportDeclaration | ts.ExportDeclaration
): Binding[] | undefined {
  const typeOnly = isTypeOnly(statement);
  const fromElements = (
    elements: ts.NodeArray<ts.ImportSpecifier | ts.ExportSpecifier>
  ) =>
    elements.map((element) => ({
      name: (element.propertyName ?? element.name).text,
      as: element.name.text,
      type: typeOnly || element.isTypeOnly,
    }));
  if (ts.isExportDeclaration(statement)) {
    const clause = statement.exportClause;
    return clause && ts.isNamedExports(clause)
      ? fromElements(clause.elements)
      : undefined;
  }
  const clause = statement.importClause;
  const named = clause?.namedBindings;
  if (!clause || (named && !ts.isNamedImports(named))) return undefined;
  return [
    ...(clause.name
      ? [{ name: 'default', as: clause.name.text, type: typeOnly }]
      : []),
    ...(named ? fromElements(named.elements) : []),
  ];
}

/** The exports of a module that are only types, which need `export type`. */
function typeExportsOf(source: ts.SourceFile): ReadonlySet<string> {
  const isExported = (node: ts.Statement) =>
    ts.canHaveModifiers(node) &&
    ts
      .getModifiers(node)
      ?.some(({ kind }) => kind === ts.SyntaxKind.ExportKeyword);
  const localTypes = new Set<string>();
  const exportedTypes = new Set<string>();
  const exportedValues = new Set<string>();
  for (const node of source.statements) {
    if (ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node)) {
      localTypes.add(node.name.text);
      if (isExported(node)) exportedTypes.add(node.name.text);
    } else if (ts.isImportDeclaration(node)) {
      for (const { as, type } of bindingsOf(node) ?? []) {
        if (type) localTypes.add(as);
      }
    } else if (ts.isVariableStatement(node) && isExported(node)) {
      for (const { name } of node.declarationList.declarations) {
        if (ts.isIdentifier(name)) exportedValues.add(name.text);
      }
    }
  }
  for (const node of source.statements) {
    if (!ts.isExportDeclaration(node)) continue;
    for (const { name, as, type } of bindingsOf(node) ?? []) {
      const isLocalType = !node.moduleSpecifier && localTypes.has(name);
      if (type || isLocalType) exportedTypes.add(as);
    }
  }
  // One name can be both a type and a constant.
  return new Set(
    [...exportedTypes].filter((name) => !exportedValues.has(name))
  );
}

interface EntryExport {
  /** The file that has the export, and its name there. */
  path: string;
  name: string;
  type: boolean;
}

/** The exports of an entry, by name. */
type Entry = Map<string, EntryExport>;

const describeEntry = (entry: Entry) =>
  [...entry]
    .map(([as, { path, name, type }]) => `${as} ${path} ${name} ${type}`)
    .sort()
    .join('\n');

function renderEntry(feature: string, entry: Entry): string {
  const clauses = new Map<string, string[]>();
  for (const [as, { path, name, type }] of [...entry].sort(
    ([first, a], [second, b]) =>
      a.path.localeCompare(b.path) ||
      Number(a.type) - Number(b.type) ||
      first.localeCompare(second)
  )) {
    const from = specifierFor(entryOf(feature), path);
    const clause = `export ${type ? 'type ' : ''}{ … } from '${from}';`;
    clauses.set(clause, [
      ...(clauses.get(clause) ?? []),
      name === as ? as : `${name} as ${as}`,
    ]);
  }
  return [...clauses]
    .map(([clause, names]) => `${clause.replace('…', names.join(', '))}\n`)
    .join('');
}

/** The name that an entry gives an export. A default one is named by its file. */
const entryName = ({ path, name }: Pick<EntryExport, 'path' | 'name'>) =>
  name === 'default'
    ? posix
        .basename(withoutExtension(path))
        .replace(/\W+(\w?)/g, (_, next: string) => next.toUpperCase())
    : name;

// Paths in text

/**
 * What can precede `src/` at the start of a path from the repository root: no
 * other folder, so ergogen/src/utils does not match, but `/`, `./`, or `../`.
 */
const PATH_START =
  '(?<=(?:^|[^\\w@./})\\]-])/?|(?:^|[^\\w.])\\.{1,2}/)(?=src/)';

const ROOT_PATH = new RegExp(`${PATH_START}[\\w@./-]*[\\w@-]`, 'gm');

/** A folder alone, with a slash after it, or at the start of a glob. */
const ROOT_FOLDER = new RegExp(
  `${PATH_START}(src/[\\w-]+)` +
    '(?=$|[^\\w./-]|\\.(?!\\w)|/\\.?(?:$|[^\\w.-])|/[\\w./[\\]!,-]*(?:[*{]|\\$[\\w{]))',
  'gm'
);

/** Strings that a call joins to a path, such as 'src', 'gizmos', 'lens.ts'. */
const SEGMENTS =
  /(['"`])(?:\.{1,2}\/)*src(?:\/[\w.-]+)*\/?\1(?:\s*,\s*(['"`])[\w@./-]+\2)+/g;

const joinSegments = (segments: string) =>
  posix
    .join(...(segments.match(/[^'"`,\s]+/g) ?? []))
    .replace(/^(\.\.\/)+/, '');

const rewritePaths = (
  text: string,
  relocate: Relocate,
  moved: ReadonlySet<string>
) =>
  text.replace(ROOT_PATH, (path) => {
    const relocation = relocate(path);
    return relocation && moved.has(relocation.source) ? relocation.to : path;
  });

const LINK_TARGET = /\]\([^)\s]+/g;

/** Step 5: each place that still names a moved file or an emptied folder. */
export function findResidue(files: Files, layout: Layout): string[] {
  const relocate = relocator(layout);
  const moved = movedSources(files, layout);
  const paths = [...files.keys()];
  const emptied = new Set(
    [...moved]
      .map((source) => posix.dirname(source))
      .filter((folder) => !paths.some((path) => path.startsWith(`${folder}/`)))
  );
  const findMoved = (path: string) => {
    const relocation = relocate(path);
    return relocation && moved.has(relocation.source)
      ? `${path} moved to ${relocation.to}`
      : undefined;
  };
  const findEmptied = (folder: string) =>
    emptied.has(folder) ? `${folder} has no files left` : undefined;

  const residue = new Set<string>();
  for (const [path, original] of files) {
    if (keepsOldPaths(path) || !original.includes('src')) continue;
    // A regular expression escapes the slashes and dots of a path.
    const text = original.replace(/\\([/.])/g, '$1');
    const report = (index: number, message: string | undefined) => {
      if (!message) return;
      const line = text.slice(0, index).split('\n').length;
      residue.add(`${path}:${line}: ${message}`);
    };
    for (const match of text.matchAll(ROOT_PATH)) {
      report(match.index, findMoved(match[0]));
    }
    for (const match of text.matchAll(ROOT_FOLDER)) {
      report(match.index, findEmptied(match[1] ?? ''));
    }
    for (const match of text.matchAll(SEGMENTS)) {
      const joined = joinSegments(match[0]);
      const folder = joined.split('/', 2).join('/');
      report(match.index, findMoved(joined) ?? findEmptied(folder));
    }
  }
  return [...residue];
}

// The move

/** Step 1, except the imports: how the layout and the files disagree. */
function checkLayout(files: Files, layout: Layout): string[] {
  const relocate = relocator(layout);
  const problems: string[] = [];
  const keyOf = (path: string) => withoutExtension(path).toLowerCase();

  const destinations = new Map<string, string>(Object.entries(layout));
  const settled = new Map<string, string>();
  for (const path of files.keys()) {
    if (!path.startsWith('src/')) continue;
    const relocation = relocate(path);
    if (relocation) {
      destinations.set(path, relocation.to);
    } else if (groupOf(path)) {
      settled.set(keyOf(path), path);
    } else if (!ROOT_EXCEPTIONS.some((glob) => matchesGlob(path, glob))) {
      problems.push(`${path} has no entry in ${LAYOUT_PATH}.`);
    }
  }

  const claims = new Map<string, string>(
    FEATURES.map((name) => [keyOf(entryOf(name)), `the entry of ${name}`])
  );
  for (const [source, to] of destinations) {
    const claim = claims.get(keyOf(to));
    if (claim) {
      problems.push(`${source} goes to ${to}, the same path as ${claim}.`);
    }
    claims.set(keyOf(to), source);
    const existing = settled.get(keyOf(to));
    if (files.has(source) && existing) {
      problems.push(`${source} goes to ${to}, but ${existing} exists.`);
    }
    if (!files.has(source) && !files.has(to)) {
      problems.push(`${source} is in ${LAYOUT_PATH}, but does not exist.`);
    }
  }
  return problems;
}

interface Module {
  path: string;
  source: ts.SourceFile;
  references: (Reference & { target: ReturnType<typeof resolveSpecifier> })[];
}

const parse = (files: Files, path: string) =>
  ts.createSourceFile(path, files.get(path) ?? '', ts.ScriptTarget.Latest);

/** The code files that name another file by a relative path. */
const parseModules = (files: Files): Module[] =>
  [...files.keys()].filter(isCode).flatMap((path) => {
    const source = parse(files, path);
    const references = referencesOf(source).map((reference) => ({
      ...reference,
      target: resolveSpecifier(files, path, reference.literal.text),
    }));
    return references.length > 0 ? [{ path, source, references }] : [];
  });

/** What one run does with the paths and the entries. */
interface Run {
  files: Files;
  problems: string[];
  /** Whether a path in the new folders belongs to a group of this run. */
  inGroups: (path: string) => boolean;
  /** The path of a file after this run. */
  next: (path: string) => string;
  /** The path of a file after every group has moved. */
  final: (path: string) => string;
  /** Files that production code loads on demand or in a worker. */
  loadedLater: ReadonlySet<string>;
  /** The entries before this run, of the features that it moves. */
  entriesBefore: ReadonlyMap<string, Entry>;
  /** The entries after this run, which rewriteImports fills. */
  entries: ReadonlyMap<string, Entry>;
}

function checkOrder({ problems, inGroups, final }: Run, modules: Module[]) {
  for (const { path, references } of modules) {
    const importer = final(path);
    if (!isProduction(path) || !inGroups(importer)) continue;
    for (const { target } of references) {
      const imported = final(target.path);
      if (!imported.startsWith('src/')) continue;
      if (rankOf(imported) <= rankOf(importer)) continue;
      problems.push(
        `${path} goes to ${groupOf(importer)}, which must not import ${target.path} of ${groupOf(imported) ?? 'the app'}. ${LAYOUT_PATH} has the order.`
      );
    }
  }
}

/** Reads the entry of a feature, which has no exports before the first move. */
function readEntry(files: Files, feature: string, problems: string[]): Entry {
  const path = entryOf(feature);
  const entry: Entry = new Map();
  for (const statement of parse(files, path).statements) {
    const bindings = ts.isExportDeclaration(statement)
      ? bindingsOf(statement)
      : undefined;
    const from = ts.isExportDeclaration(statement) && statement.moduleSpecifier;
    if (!bindings || !from || !ts.isStringLiteral(from)) {
      problems.push(`${path} may hold only re-exports that name each export.`);
      continue;
    }
    const target = resolveSpecifier(files, path, from.text).path;
    for (const { name, as, type } of bindings) {
      entry.set(as, { path: target, name, type });
    }
  }
  return entry;
}

/**
 * The feature whose entry a static import goes through, if any: production code
 * of a later feature or of the app imports from a feature that this run moves.
 */
function entryFeature(
  run: Run,
  importer: string,
  { statement, target }: Module['references'][number]
): string | undefined {
  const to = run.next(target.path);
  const feature = featureOf(to);
  const isLater = rankOf(run.final(importer)) > rankOf(to);
  return statement &&
    feature &&
    run.inGroups(to) &&
    isProduction(importer) &&
    isLater &&
    !run.loadedLater.has(target.path)
    ? feature
    : undefined;
}

/** Adds an export to the entry of a feature, and returns its name there. */
function exportFromEntry(
  { files, problems, next, entries }: Run,
  feature: string,
  { path: from, name, type }: EntryExport
): string {
  const path = next(from);
  const as = entryName({ path, name });
  const entry = entries.get(feature);
  const known = entry?.get(as);
  if (known && (known.path !== path || known.name !== name)) {
    problems.push(
      `${entryOf(feature)} cannot export ${as} of both ${known.path} and ${path}. Rename one.`
    );
  }
  const isType = type || typeExportsOf(parse(files, from)).has(name);
  entry?.set(as, { path, name, type: isType && (known?.type ?? true) });
  return as;
}

interface Edit {
  start: number;
  end: number;
  text: string;
}

/** Step 2 for one file. It also collects what the entries must export. */
function rewriteImports(run: Run, { path, source, references }: Module) {
  const { files, problems, next, entriesBefore } = run;
  const text = files.get(path) ?? '';
  const edits: Edit[] = [];
  /** The statements that become one import, and the names of each. */
  const merged = new Map<string, { node: ts.Node; names: string[] }[]>();

  for (const reference of references) {
    const { literal, statement, target } = reference;
    const feature = entryFeature(run, path, reference);
    if (statement && feature) {
      const entry = entryOf(feature);
      const bindings = bindingsOf(statement);
      if (!bindings) {
        problems.push(
          `${path} imports ${target.path} without naming what it uses. Name it, so that ${entry} can export it.`
        );
        continue;
      }
      const isEntry = target.path === entry;
      const typeOnly = isTypeOnly(statement);
      const names = bindings.map(({ name, as, type }) => {
        const origin = isEntry
          ? entriesBefore.get(feature)?.get(name)
          : { path: target.path, name };
        // A name that the entry does not export is an error that tsc reports.
        const exported = origin
          ? exportFromEntry(run, feature, { ...origin, type })
          : name;
        const renamed = exported === as ? as : `${exported} as ${as}`;
        return type && !typeOnly ? `type ${renamed}` : renamed;
      });
      if (!isEntry) {
        const keyword = ts.isImportDeclaration(statement) ? 'import' : 'export';
        const type = typeOnly ? ' type' : '';
        const from = posix.dirname(specifierFor(next(path), entry, '', ''));
        const clause = `${keyword}${type} { … } from '${from}';`;
        const earlier = merged.get(clause) ?? [];
        merged.set(clause, [...earlier, { node: statement, names }]);
        continue;
      }
    }
    const to = next(target.path);
    if (to === target.path && next(path) === path) continue;
    edits.push({
      start: literal.getStart(source) + 1,
      end: literal.end - 1,
      text: specifierFor(next(path), to, literal.text, target.implied),
    });
  }

  for (const [clause, statements] of merged) {
    const names = new Set(statements.flatMap((statement) => statement.names));
    statements.forEach(({ node }, index) => {
      const lineBreak = /^\r?\n/.exec(text.slice(node.end))?.[0] ?? '';
      const isFirst = index === 0;
      edits.push({
        start: node.getStart(source),
        end: node.end + (isFirst ? 0 : lineBreak.length),
        text: isFirst ? clause.replace('…', [...names].join(', ')) : '',
      });
    });
  }
  return edits
    .sort((a, b) => b.start - a.start)
    .reduce(
      (edited, { start, end, text: replacement }) =>
        edited.slice(0, start) + replacement + edited.slice(end),
      text
    );
}

/** Steps 1 to 4, without the formatting. */
export function planMove(
  files: Files,
  layout: Layout,
  groups: readonly string[]
): Plan {
  const relocate = relocator(layout);
  const inGroups = (path: string) => groups.includes(groupOf(path) ?? '');
  const problems = checkLayout(files, layout);
  const stopped: Plan = { problems, files, moves: new Map() };
  if (problems.length > 0) return stopped;

  const moves = new Map<string, string>();
  for (const path of files.keys()) {
    const to = relocate(path)?.to;
    if (to && inGroups(to)) moves.set(path, to);
  }
  const modules = parseModules(files);
  const features = FEATURES.filter((feature) => groups.includes(feature));
  const loadedLater = new Set(
    modules
      .filter(({ path }) => isProduction(path))
      .flatMap(({ references }) => references)
      .filter(({ kind }) => kind === 'dynamic' || kind === 'url')
      .map(({ target }) => target.path)
  );
  const entriesBefore = new Map(
    features.map((name) => [name, readEntry(files, name, problems)])
  );
  const run: Run = {
    files,
    problems,
    inGroups,
    next: (path) => moves.get(path) ?? path,
    final: (path) => relocate(path)?.to ?? path,
    loadedLater,
    entriesBefore,
    // No statement names what `import()` of an entry uses, so keep it all.
    entries: new Map(
      [...entriesBefore].map(([name, entry]) => [
        name,
        new Map(loadedLater.has(entryOf(name)) ? entry : []),
      ])
    ),
  };
  checkOrder(run, modules);
  const edited = new Map(
    modules.map((module) => [module.path, rewriteImports(run, module)])
  );
  if (problems.length > 0) return stopped;

  const moved = new Set([
    ...movedSources(files, layout),
    ...Object.keys(layout).filter((source) => moves.has(source)),
  ]);
  const rewrite = (text: string) => rewritePaths(text, relocate, moved);
  const result = new Map<string, string>();
  for (const [path, original] of files) {
    const text = edited.get(path) ?? original;
    result.set(
      run.next(path),
      keepsOldPaths(path) ? text.replace(LINK_TARGET, rewrite) : rewrite(text)
    );
  }
  for (const [feature, entry] of run.entries) {
    const before = run.entriesBefore.get(feature) ?? new Map();
    if (entry.size === 0) result.delete(entryOf(feature));
    else if (describeEntry(before) !== describeEntry(entry)) {
      result.set(entryOf(feature), renderEntry(feature, entry));
    }
  }
  return { problems, files: result, moves };
}

// The command

/** Reads the files that Git lists. A binary file counts as empty. */
function readFiles(root: string): Files {
  const files = new Map<string, string>();
  const listed = execFileSync(
    'git',
    ['ls-files', '-z', '--cached', '--others', '--exclude-standard'],
    { cwd: root, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }
  );
  for (const path of listed.split('\0')) {
    const file = join(root, path);
    if (!path || !lstatSync(file, { throwIfNoEntry: false })?.isFile())
      continue;
    const bytes = readFileSync(file);
    files.set(path, bytes.includes(0) ? '' : bytes.toString('utf8'));
  }
  return files;
}

async function format(root: string, path: string, text: string) {
  const file = join(root, path);
  const ignorePath = ['.gitignore', '.prettierignore'].map((name) =>
    join(root, name)
  );
  const { ignored, inferredParser } = await prettier.getFileInfo(file, {
    ignorePath,
  });
  if (ignored || !inferredParser) return text;
  const options = await prettier.resolveConfig(file);
  return prettier.format(text, { ...options, filepath: file });
}

/** Writes a plan, and returns the number of files whose text changed. */
async function write(root: string, before: Files, { files, moves }: Plan) {
  const sources = new Map([...moves].map(([from, to]) => [to, from]));
  // Formatting can fail, so it comes before the first change on disk.
  const changed = new Map<string, string>();
  for (const [path, text] of files) {
    const earlier = before.get(sources.get(path) ?? path);
    if (text === earlier) continue;
    const formatted = await format(root, path, text);
    if (formatted !== earlier) changed.set(path, formatted);
  }

  const folderOf = (path: string) => posix.dirname(join(root, path));
  for (const [from, to] of moves) {
    mkdirSync(folderOf(to), { recursive: true });
    renameSync(join(root, from), join(root, to));
  }
  for (const [path, text] of changed) writeFileSync(join(root, path), text);
  for (const path of before.keys()) {
    if (!files.has(path) && !moves.has(path)) rmSync(join(root, path));
  }
  for (const folder of new Set([...moves.keys()].map(folderOf))) {
    if (readdirSync(folder).length === 0) rmdirSync(folder);
  }
  return changed.size;
}

const USAGE = `Usage: node scripts/codemods/move-feature.mts [--check] [<group>...]
Groups: ${GROUPS.join(', ')}. Without --check, name at least one.
`;

/** Runs the command in `root`, and returns what it prints and its status. */
export async function moveFeature(
  root: string,
  layout: Layout,
  args: string[]
): Promise<{ status: number; output: string }> {
  const check = args.includes('--check');
  const groups = args.filter((argument) => argument !== '--check');
  const isKnown = groups.every((group) => GROUPS.includes(group));
  if (!isKnown || (groups.length === 0 && !check)) {
    return { status: 2, output: USAGE };
  }

  const list = (title: string, items: string[]) =>
    `${title}\n${items.map((item) => `- ${item}\n`).join('')}`;
  const before = readFiles(root);
  const plan = planMove(before, layout, groups);
  if (plan.problems.length > 0) {
    const title = 'Nothing moved. Correct these first:';
    return { status: 1, output: list(title, plan.problems) };
  }
  const summary = check
    ? `The layout fits the files, with ${Object.keys(layout).length} entries.\n`
    : `Moved ${plan.moves.size} files and changed ${await write(root, before, plan)}.\n`;
  const residue = findResidue(check ? before : readFiles(root), layout);
  return residue.length > 0
    ? {
        status: 1,
        output: summary + list('Correct these old paths by hand:', residue),
      }
    : { status: 0, output: summary };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const root = fileURLToPath(new URL('../..', import.meta.url));
  const { status, output } = await moveFeature(
    root,
    LAYOUT,
    process.argv.slice(2)
  );
  process.stdout.write(output);
  process.exitCode = status;
}
