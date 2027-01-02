// @vitest-environment node
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, matchesGlob, posix, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const appEntry = 'src/index.tsx';

/** What one module loads: files of src/, or the names of packages. */
interface ModuleImports {
  /** What loads with the module. */
  statics: string[];
  /** What the module loads later, through `lazy(() => import(...))`. */
  lazies: string[];
}

type ImportGraph = ReadonlyMap<string, ModuleImports>;

/** Whether the build removes the declaration, because it names only types. */
const isTypeOnly = (node: ts.ImportDeclaration | ts.ExportDeclaration) => {
  if (ts.isExportDeclaration(node)) {
    const names = node.exportClause;
    return (
      node.isTypeOnly ||
      (names !== undefined &&
        ts.isNamedExports(names) &&
        names.elements.length > 0 &&
        names.elements.every(({ isTypeOnly }) => isTypeOnly))
    );
  }
  const clause = node.importClause;
  if (clause === undefined) return false;
  const names = clause.namedBindings;
  return (
    clause.phaseModifier === ts.SyntaxKind.TypeKeyword ||
    (clause.name === undefined &&
      names !== undefined &&
      ts.isNamedImports(names) &&
      names.elements.length > 0 &&
      names.elements.every(({ isTypeOnly }) => isTypeOnly))
  );
};

/**
 * The imports of each module in `sources`, which maps the path of a module to
 * its text. Throws for an import that it cannot follow, because a check of the
 * graph would otherwise pass without reading it.
 */
const readImportGraph = (sources: ReadonlyMap<string, string>): ImportGraph => {
  const resolveFrom = (importer: string, specifier: string): string => {
    if (!/^[./]/.test(specifier)) return specifier;
    const path = posix.join(posix.dirname(importer), specifier);
    const file = [
      path,
      ...['.ts', '.tsx', '/index.ts', '/index.tsx'].map((end) => path + end),
    ].find((candidate) => sources.has(candidate));
    if (file !== undefined) return file;
    // Files outside src/, such as the vendored OpenJSCAD, are not in the graph.
    if (!specifier.startsWith('/') && !path.startsWith('src/')) return path;
    throw new Error(`${importer} imports ${specifier}, which is no module`);
  };

  const importsOf = (path: string, source: string): ModuleImports => {
    const file = ts.createSourceFile(
      path,
      source,
      ts.ScriptTarget.Latest,
      true,
      path.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS
    );
    const statics = new Set<string>();
    const lazies = new Set<string>();

    const readLazy = (call: ts.CallExpression) => {
      const before = lazies.size;
      const visit = (node: ts.Node) => {
        if (
          ts.isCallExpression(node) &&
          node.expression.kind === ts.SyntaxKind.ImportKeyword
        ) {
          const specifier = node.arguments[0];
          if (specifier !== undefined && ts.isStringLiteralLike(specifier)) {
            lazies.add(resolveFrom(path, specifier.text));
          }
        }
        ts.forEachChild(node, visit);
      };
      call.arguments.forEach(visit);
      if (lazies.size === before) {
        const { line } = file.getLineAndCharacterOfPosition(
          call.getStart(file)
        );
        throw new Error(
          `${path}:${line + 1}: the test cannot read what this lazy() imports. Write it as lazy(() => import('./Module')).`
        );
      }
    };

    const visit = (node: ts.Node) => {
      if (
        (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
        node.moduleSpecifier !== undefined &&
        ts.isStringLiteral(node.moduleSpecifier) &&
        !isTypeOnly(node)
      ) {
        statics.add(resolveFrom(path, node.moduleSpecifier.text));
      } else if (ts.isJsxOpeningLikeElement(node) || ts.isJsxFragment(node)) {
        // The build adds this import to each module with JSX.
        statics.add('react/jsx-runtime');
      } else if (
        ts.isCallExpression(node) &&
        /^(?:React\.)?lazy$/.test(node.expression.getText(file))
      ) {
        readLazy(node);
      }
      ts.forEachChild(node, visit);
    };
    visit(file);
    return { statics: [...statics], lazies: [...lazies] };
  };

  return new Map(
    [...sources].map(([path, source]) => [path, importsOf(path, source)])
  );
};

/**
 * Everything that loads with `entry`, each with the shortest chain of static
 * imports that leads to it.
 */
const staticClosure = (graph: ImportGraph, entry: string) => {
  const chains = new Map([[entry, [entry]]]);
  // A Map also visits the entries that the loop adds.
  for (const [path, chain] of chains) {
    for (const next of graph.get(path)?.statics ?? []) {
      if (!chains.has(next)) chains.set(next, [...chain, next]);
    }
  }
  return chains;
};

const isWorkerEntry = (path: string) =>
  path.endsWith('.worker.ts') || path === 'src/service-worker.ts';

const isInterface = (path: string) =>
  /^(?:react|styled-components)(?:\/|$)/.test(path) ||
  /^src\/shared\/ui(?:\/|\.tsx?$)/.test(path) ||
  path.startsWith('src/app/') ||
  matchesGlob(path, 'src/features/*/index.ts');

/** The chain to each interface module that loads with a worker. */
const findInterfaceInWorkers = (graph: ImportGraph): string[] =>
  [...graph.keys()]
    .filter(isWorkerEntry)
    .flatMap((worker) => [...staticClosure(graph, worker)])
    .filter(([path]) => isInterface(path))
    .map(([, chain]) => chain.join(' -> '));

/** The chain to each lazy module that loads with the app instead. */
const findLoadedLazyModules = (graph: ImportGraph): string[] => {
  const loaded = staticClosure(graph, appEntry);
  const lazies = new Set([...graph.values()].flatMap(({ lazies }) => lazies));
  return [...lazies].flatMap((path) => loaded.get(path)?.join(' -> ') ?? []);
};

/** A graph of the given modules, and of empty ones for `empty`. */
const graphOf = (
  modules: Record<string, string>,
  empty: readonly string[] = []
) =>
  readImportGraph(
    new Map([
      ...empty.map((path): [string, string] => [path, '']),
      ...Object.entries(modules),
    ])
  );

describe('findInterfaceInWorkers', () => {
  it.each([
    ['react', "import { useState } from 'react';"],
    ['react/jsx-runtime', "import { jsx } from 'react/jsx-runtime';"],
    ['styled-components', "import styled from 'styled-components';"],
    ['src/features/sharing/index.ts', "import '../features/sharing';"],
    ['src/shared/ui/Button.tsx', "export * from '../shared/ui/Button';"],
    ['src/app/routes.ts', "import { type A, b } from '../app/routes.ts';"],
  ])('rejects %s, imported directly or through a module', (target, source) => {
    const targets = [
      'src/features/sharing/index.ts',
      'src/shared/ui/Button.tsx',
      'src/app/routes.ts',
    ];

    const direct = graphOf({ 'src/workers/a.worker.ts': source }, targets);
    const transitive = graphOf(
      {
        'src/service-worker.ts': "import './utils/first';",
        'src/utils/first.ts': "export { second } from './second';",
        'src/utils/second.ts': source,
      },
      targets
    );

    expect(findInterfaceInWorkers(direct)).toEqual([
      `src/workers/a.worker.ts -> ${target}`,
    ]);
    expect(findInterfaceInWorkers(transitive)).toEqual([
      `src/service-worker.ts -> src/utils/first.ts -> src/utils/second.ts -> ${target}`,
    ]);
  });

  it('rejects a module with JSX, which imports react in the build', () => {
    const graph = graphOf({
      'src/workers/a.worker.ts': "import '../utils/icon';",
      'src/utils/icon.tsx': 'export const icon = <svg />;',
    });

    const found = findInterfaceInWorkers(graph);

    expect(found).toEqual([
      'src/workers/a.worker.ts -> src/utils/icon.tsx -> react/jsx-runtime',
    ]);
  });

  it('accepts types, dynamic imports, other packages and other parts of a feature', () => {
    const graph = graphOf(
      {
        'src/workers/a.worker.ts': `
          import type { ReactNode } from 'react';
          import { type FC } from 'react';
          export type { Route } from '../app/routes';
          export { type Link } from '../app/routes';
          import { share } from '../features/sharing/share';
          import reactive from 'reactive';
          const later = () => import('../shared/ui/Button');`,
        // The app may import what a worker may not.
        'src/index.tsx': "import 'react';",
      },
      [
        'src/app/routes.ts',
        'src/features/sharing/share.ts',
        'src/shared/ui/Button.tsx',
      ]
    );

    const found = findInterfaceInWorkers(graph);

    expect(found).toEqual([]);
  });
});

describe('findLoadedLazyModules', () => {
  const preview = 'src/atoms/Preview.tsx';

  it.each([
    "const Preview = lazy(() => import('./atoms/Preview'));",
    "const Preview = React.lazy(() => import('./atoms/Preview'));",
    `const Preview = lazy(async () => {
      const { Preview } = await import('./atoms/Preview');
      return { default: Preview };
    });`,
  ])('rejects a module that the app also imports: %s', (lazy) => {
    const direct = graphOf(
      { [appEntry]: `import { size } from './atoms/Preview';\n${lazy}` },
      [preview]
    );
    const transitive = graphOf(
      {
        [appEntry]: "import './Shell';",
        'src/Shell.tsx': `import './atoms/Toolbar';\n${lazy}`,
        'src/atoms/Toolbar.tsx': "export * from './Preview';",
      },
      [preview]
    );

    expect(findLoadedLazyModules(direct)).toEqual([
      `${appEntry} -> ${preview}`,
    ]);
    expect(findLoadedLazyModules(transitive)).toEqual([
      `${appEntry} -> src/Shell.tsx -> src/atoms/Toolbar.tsx -> ${preview}`,
    ]);
  });

  it('accepts a module that only lazy(), types and other lazy modules import', () => {
    const graph = graphOf(
      {
        [appEntry]: `
          import type { Size } from './atoms/Preview';
          const Preview = lazy(() => import('./atoms/Preview'));
          const Editor = lazy(() => import('./atoms/Editor'));`,
        'src/atoms/Editor.tsx': "import './Preview';",
      },
      [preview]
    );

    const found = findLoadedLazyModules(graph);

    expect(found).toEqual([]);
  });
});

describe('readImportGraph', () => {
  it('throws for an import that it cannot follow', () => {
    const missing = () => graphOf({ [appEntry]: "import './Gone';" });
    const indirect = () =>
      graphOf({ [appEntry]: '\nconst Preview = lazy(loadPreview);' });

    expect(missing).toThrow('src/index.tsx imports ./Gone');
    expect(indirect).toThrow(/^src\/index\.tsx:2: the test cannot read/);
  });
});

describe('The import graph of src/', () => {
  const sources = new Map(
    readdirSync(join(root, 'src'), { recursive: true, encoding: 'utf8' })
      .map((path) => posix.join('src', path.split(sep).join('/')))
      .filter(
        (path) => /\.tsx?$/.test(path) && !/\.(?:test\.tsx?|d\.ts)$/.test(path)
      )
      .map((path) => [path, readFileSync(join(root, path), 'utf8')])
  );
  const graph = readImportGraph(sources);

  it('leads from no worker to the interface', () => {
    expect([...graph.keys()].filter(isWorkerEntry)).toEqual(
      expect.arrayContaining([
        'src/service-worker.ts',
        'src/features/generation/ergogen.worker.ts',
      ])
    );
    expect(
      findInterfaceInWorkers(graph),
      'Move what the worker needs into a module without React, styles or a feature entry'
    ).toEqual([]);
  });

  it('leads from src/index.tsx to no module that lazy() loads', () => {
    expect([...graph.values()].flatMap(({ lazies }) => lazies)).not.toEqual([]);
    expect(
      findLoadedLazyModules(graph),
      'Import the module only through lazy(), and move what other modules need from it into a module of its own'
    ).toEqual([]);
  });
});
