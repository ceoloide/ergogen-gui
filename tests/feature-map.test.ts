// @vitest-environment node
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { basename, dirname, join, posix, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';
import { JOURNEY_SUFFIX } from '../scripts/verify/proof.mts';
import { codeSpansOf, headingsOf } from './markdown';
import { clearGitRepositoryEnv } from './git-env';

clearGitRepositoryEnv();

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const mapDir = '.agents/skills/verify-ergogen-gui/features';

interface Entry {
  file: string;
  spans: { text: string; line: number }[];
}

const routesOf = (source: string, label: string): string[] => {
  const file = ts.createSourceFile(
    label,
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX
  );
  const unreadable = (node: ts.Node) => {
    const { line } = file.getLineAndCharacterOfPosition(node.getStart(file));
    return new Error(
      `${label}:${line + 1}: the test cannot read the path of this Route. Write the path as a string, such as path="/new".`
    );
  };
  const pathOf = (route: ts.JsxOpeningLikeElement): string | undefined => {
    const attributes = route.attributes.properties;
    const spread = attributes.find(ts.isJsxSpreadAttribute);
    if (spread !== undefined) throw unreadable(spread);
    const attribute = attributes.find(
      (property): property is ts.JsxAttribute =>
        ts.isJsxAttribute(property) && property.name.getText(file) === 'path'
    );
    if (attribute === undefined) return undefined;
    const value = attribute.initializer;
    const literal =
      value !== undefined && ts.isJsxExpression(value)
        ? value.expression
        : value;
    if (
      literal !== undefined &&
      (ts.isStringLiteral(literal) ||
        ts.isNoSubstitutionTemplateLiteral(literal))
    ) {
      return literal.text;
    }
    throw unreadable(attribute);
  };

  const routes: string[] = [];
  const visit = (node: ts.Node, parent: string) => {
    const opening = ts.isJsxElement(node)
      ? node.openingElement
      : ts.isJsxSelfClosingElement(node)
        ? node
        : undefined;
    let path = parent;
    if (opening?.tagName.getText(file) === 'Route') {
      const written = pathOf(opening);
      if (written !== undefined) {
        path = written.startsWith('/') ? written : posix.join(parent, written);
        routes.push(path);
      }
    }
    ts.forEachChild(node, (child) => visit(child, path));
  };
  visit(file, '/');
  return routes;
};

// A test file that `pnpm test:e2e` runs under the default `testMatch` of
// Playwright, or a journey of `pnpm verify`.
const isSpec = (path: string) =>
  /\.(spec|test)\.[cm]?[jt]sx?$/.test(path) || path.endsWith(JOURNEY_SUFFIX);

const findMapGaps = ({
  routes,
  specs,
  entries,
  exists,
}: {
  routes: string[];
  specs: string[];
  entries: Entry[];
  exists: (path: string) => boolean;
}): string[] => {
  const gaps: string[] = [];
  if (routes.length === 0) gaps.push('read no route from src/app/App.tsx');
  if (specs.length === 0) gaps.push('read no spec from e2e/');
  if (entries.length === 0) gaps.push(`read no entry from ${mapDir}/`);
  const named = new Set(
    entries.flatMap(({ spans }) => spans.map(({ text }) => text))
  );
  for (const route of routes) {
    if (!named.has(route))
      gaps.push(`the route ${route} of src/app/App.tsx has no entry`);
  }
  for (const spec of specs) {
    if (!named.has(spec)) gaps.push(`${spec} has no entry`);
  }
  for (const { file, spans } of entries) {
    for (const { text, line } of spans) {
      if (text.startsWith('e2e/') && !exists(text)) {
        gaps.push(`${file}:${line} names ${text}, which does not exist`);
      }
    }
  }
  return gaps;
};

const listedFiles = (path: string): string[] =>
  execFileSync(
    'git',
    [
      'ls-files',
      '-z',
      '--cached',
      '--others',
      '--exclude-standard',
      '--',
      path,
    ],
    { cwd: root, encoding: 'utf8' }
  )
    .split('\0')
    .filter((file) => file !== '' && existsSync(join(root, file)));

describe('routesOf', () => {
  it('reads each route as its full path, the catch-all included', () => {
    const source = `
      <Routes>
        <Route path="/" element={<Editor />} />
        <Route path="/new" element={<Welcome />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>`;

    const routes = routesOf(source, 'App.tsx');

    expect(routes).toEqual(['/', '/new', '/*']);
  });

  it('joins a nested path to its parent and skips index and layout routes', () => {
    const source = `
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Editor />} />
          <Route path="new" element={<Welcome />} />
          <Route path={'settings'}>
            <Route path={\`*\`} element={<Settings />} />
          </Route>
        </Route>
        <Route element={<Shell />}>
          <Route path="/about" element={<About />} />
        </Route>
      </Routes>`;

    const routes = routesOf(source, 'App.tsx');

    expect(routes).toEqual(['/', '/new', '/settings', '/settings/*', '/about']);
  });

  it('throws for a path built from a constant or hidden in a spread', () => {
    const constant = `<Routes>\n  <Route path={PATHS.new} element={<Welcome />} />\n</Routes>`;
    const spread = `<Routes>\n\n  <Route {...route} />\n</Routes>`;

    const readConstant = () => routesOf(constant, 'App.tsx');
    const readSpread = () => routesOf(spread, 'App.tsx');

    expect(readConstant).toThrow(/^App\.tsx:2: the test cannot read/);
    expect(readSpread).toThrow(/^App\.tsx:3: the test cannot read/);
  });
});

describe('isSpec', () => {
  it('counts specs and journeys, and no fixture or helper', () => {
    const files = [
      'e2e/routing.spec.ts',
      'e2e/journeys/routing.journey.ts',
      'e2e/fixtures.ts',
      'e2e/journeys/app.ts',
      'e2e/utils/baseAssets.ts',
    ];

    const specs = files.filter(isSpec);

    expect(specs).toEqual([
      'e2e/routing.spec.ts',
      'e2e/journeys/routing.journey.ts',
    ]);
  });
});

describe('findMapGaps', () => {
  const entry = (file: string, markdown: string): Entry => ({
    file,
    spans: codeSpansOf(markdown),
  });

  it('reports each route and spec without an entry, and each missing file', () => {
    const entries = [
      entry(
        'routing.md',
        'Go to `/new`.\n\n`e2e/routing.spec.ts` and `e2e/gone.spec.ts`.'
      ),
      entry('generate.md', 'Runs `e2e/journeys/generate.journey.ts`.'),
    ];
    const files = new Set([
      'e2e/routing.spec.ts',
      'e2e/journeys/generate.journey.ts',
      'e2e/share.spec.ts',
    ]);

    const gaps = findMapGaps({
      routes: ['/new', '/settings'],
      specs: [...files],
      entries,
      exists: (path) => files.has(path),
    });

    expect(gaps).toEqual([
      'the route /settings of src/app/App.tsx has no entry',
      'e2e/share.spec.ts has no entry',
      'routing.md:3 names e2e/gone.spec.ts, which does not exist',
    ]);
  });

  it('reports reading no route, no spec, or no entry', () => {
    const gaps = findMapGaps({
      routes: [],
      specs: [],
      entries: [],
      exists: () => true,
    });

    expect(gaps).toEqual([
      'read no route from src/app/App.tsx',
      'read no spec from e2e/',
      `read no entry from ${mapDir}/`,
    ]);
  });
});

const REQUIRED_FEATURE_HEADINGS = [
  'Sub-features',
  'How to get to it (user POV)',
  'Driving it with pnpm verify',
  'Gotchas',
];

const sectionBodyOf = (markdown: string, h2Title: string): string => {
  const lines = markdown.split('\n');
  const start = lines.findIndex((line) => line.trim() === `## ${h2Title}`);
  if (start === -1) return '';
  const body = lines.slice(start + 1);
  const end = body.findIndex((line) => /^ {0,3}##[ \t]+/.test(line));
  return (end === -1 ? body : body.slice(0, end)).join('\n');
};

const findFeatureContractProblems = (
  entries: { file: string; markdown: string }[],
  journeys: string[],
  readmeMarkdown: string
): string[] => {
  const problems: string[] = [];
  const featureNames = new Set(
    entries.map(({ file }) => basename(file, '.md'))
  );
  const journeyNames = new Set(
    journeys.map((file) => basename(file, JOURNEY_SUFFIX))
  );

  for (const name of journeyNames) {
    if (!featureNames.has(name)) {
      problems.push(
        `e2e/journeys/${name}${JOURNEY_SUFFIX} has no feature file ${mapDir}/${name}.md`
      );
    }
  }
  for (const name of featureNames) {
    if (!journeyNames.has(name)) {
      problems.push(
        `${mapDir}/${name}.md has no journey e2e/journeys/${name}${JOURNEY_SUFFIX}`
      );
    }
    if (!readmeMarkdown.includes(`./${name}.md`)) {
      problems.push(`${mapDir}/README.md does not link ./${name}.md`);
    }
  }

  for (const { file, markdown } of entries) {
    const firstNonEmptyLine = markdown
      .split('\n')
      .find((line) => line.trim() !== '');
    if (!firstNonEmptyLine || !/^# [^\s]/.test(firstNonEmptyLine)) {
      problems.push(`${file} must start with an H1 heading`);
    }
    const headings = headingsOf(markdown);
    const h2 = headings
      .filter(({ level }) => level === 2)
      .map(({ text }) => text);
    if (h2.join('|') !== REQUIRED_FEATURE_HEADINGS.join('|')) {
      problems.push(
        `${file}: H2 headings must be exactly [${REQUIRED_FEATURE_HEADINGS.join(', ')}], got [${h2.join(', ')}]`
      );
    }
    const drivingSection = sectionBodyOf(
      markdown,
      'Driving it with pnpm verify'
    );
    if (!/^Preconditions:/m.test(drivingSection)) {
      problems.push(
        `${file}: "Driving it with pnpm verify" must include "Preconditions:"`
      );
    }
  }
  return problems;
};

describe('findFeatureContractProblems', () => {
  it('rejects unpaired files, missing index links, preamble before H1, wrong H2 order, and misplaced Preconditions', () => {
    const brokenEntry = [
      'Preamble before title',
      '',
      '# Sample',
      '',
      '## Sub-features',
      '',
      '## Driving it with pnpm verify',
      '',
      'No preconditions here.',
      '',
      '## Gotchas',
      '',
      'Preconditions: wrongly placed in Gotchas.',
    ].join('\n');

    const problems = findFeatureContractProblems(
      [{ file: `${mapDir}/sample.md`, markdown: brokenEntry }],
      ['e2e/journeys/other.journey.ts'],
      '# Map\n'
    );

    expect(problems).toEqual([
      `e2e/journeys/other${JOURNEY_SUFFIX} has no feature file ${mapDir}/other.md`,
      `${mapDir}/sample.md has no journey e2e/journeys/sample${JOURNEY_SUFFIX}`,
      `${mapDir}/README.md does not link ./sample.md`,
      `${mapDir}/sample.md must start with an H1 heading`,
      `${mapDir}/sample.md: H2 headings must be exactly [Sub-features, How to get to it (user POV), Driving it with pnpm verify, Gotchas], got [Sub-features, Driving it with pnpm verify, Gotchas]`,
      `${mapDir}/sample.md: "Driving it with pnpm verify" must include "Preconditions:"`,
    ]);
  });
});

describe('Feature map', () => {
  it('names each route of src/app/App.tsx and each spec in e2e/', () => {
    const routes = routesOf(
      readFileSync(join(root, 'src/app/App.tsx'), 'utf8'),
      'src/app/App.tsx'
    );
    const specs = listedFiles('e2e').filter(isSpec);
    const entries = listedFiles(mapDir)
      .filter((file) => file.endsWith('.md') && basename(file) !== 'README.md')
      .map((file) => ({
        file,
        spans: codeSpansOf(readFileSync(join(root, file), 'utf8')),
      }));

    const gaps = findMapGaps({
      routes,
      specs,
      entries,
      exists: (path) => existsSync(join(root, path)),
    });

    expect(
      gaps,
      `Name each one in a feature file, as ${mapDir}/README.md says`
    ).toEqual([]);
  });

  it('enforces the four-section feature entry contract and 1:1 journey pairing', () => {
    const journeys = listedFiles('e2e/journeys').filter((file) =>
      file.endsWith(JOURNEY_SUFFIX)
    );
    const entries = listedFiles(mapDir)
      .filter((file) => file.endsWith('.md') && basename(file) !== 'README.md')
      .map((file) => ({
        file,
        markdown: readFileSync(join(root, file), 'utf8'),
      }));
    const readmeMarkdown = readFileSync(
      join(root, mapDir, 'README.md'),
      'utf8'
    );

    expect(
      findFeatureContractProblems(entries, journeys, readmeMarkdown)
    ).toEqual([]);
  });
});
