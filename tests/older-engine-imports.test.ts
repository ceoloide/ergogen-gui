// @vitest-environment node
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';
import { optionalEngineModules } from '../vite.config.mts';

/**
 * A deployment may build with an engine older than the canonical one (see
 * DEVELOPMENT.md, "Deployment engine"). Its `pnpm validate` builds the app and
 * runs every test outside tests/engine-contract/ with that engine, and a static
 * import of a module that the engine lacks fails it. These are the modules in
 * `src/` of Ergogen v4.2.1 (commit 8286e18), the last release before 4.3.0. To
 * use a newer module, add it to `optionalEngineModules` in vite.config.mts,
 * which resolves it to a module that exports nothing when the engine lacks it.
 * patch/patch_ergogen.sh adds the community footprints to every engine.
 */
const ERGOGEN_4_2_1_MODULES = new Set([
  'anchor',
  'assert',
  'cases',
  'cli',
  'ergogen',
  'filter',
  'io',
  'kle',
  'operation',
  'outlines',
  'pcbs',
  'point',
  'points',
  'prepare',
  'units',
  'utils',
]);

const COMMUNITY_FOOTPRINT = /^footprints\/(?:ceoloide|infused-kim)\//;

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const engineModulePrefix = 'ergogen/src/';

/** The source files that `pnpm validate` builds or tests with any engine. */
const filesValidatedWithAnyEngine = (): string[] =>
  ['src', 'tests']
    .flatMap((folder) =>
      readdirSync(join(root, folder), {
        recursive: true,
        encoding: 'utf8',
      }).map((path) => join(folder, path))
    )
    .filter(
      (path) =>
        /\.tsx?$/.test(path) &&
        !path.endsWith('.d.ts') &&
        !path.startsWith(join('tests', 'engine-contract'))
    );

/**
 * The engine modules that a file imports or exports from in code that runs.
 * TypeScript removes type-only imports, so they are left out.
 */
const staticEngineImports = (path: string): string[] => {
  const source = ts.createSourceFile(
    path,
    readFileSync(join(root, path), 'utf8'),
    ts.ScriptTarget.Latest
  );
  return source.statements
    .flatMap((statement) => {
      if (
        ts.isImportDeclaration(statement) &&
        !statement.importClause?.isTypeOnly
      ) {
        return [statement.moduleSpecifier];
      }
      if (ts.isExportDeclaration(statement) && !statement.isTypeOnly) {
        return statement.moduleSpecifier ? [statement.moduleSpecifier] : [];
      }
      return [];
    })
    .flatMap((specifier) =>
      ts.isStringLiteral(specifier) ? [specifier.text] : []
    )
    .filter((specifier) => specifier.startsWith(engineModulePrefix));
};

const moduleName = (specifier: string): string =>
  specifier.slice(engineModulePrefix.length).replace(/\.js$/, '');

describe('imports of engine modules', () => {
  it('finds the static imports of src/features/generation/injectionEvaluator.ts', () => {
    // Act
    const imports = staticEngineImports(
      'src/features/generation/injectionEvaluator.ts'
    );

    // Assert
    expect(imports).toContain('ergogen/src/utils');
  });

  it('imports no engine module that Ergogen 4.2.1 lacks', () => {
    // Act
    const missing = filesValidatedWithAnyEngine().flatMap((path) =>
      staticEngineImports(path)
        .filter((specifier) => {
          const name = moduleName(specifier);
          return (
            !ERGOGEN_4_2_1_MODULES.has(name) &&
            !COMMUNITY_FOOTPRINT.test(name) &&
            !optionalEngineModules.includes(name)
          );
        })
        .map((specifier) => `${path} imports ${specifier}`)
    );

    // Assert
    expect(missing).toEqual([]);
  });
});
