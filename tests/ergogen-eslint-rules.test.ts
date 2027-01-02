// @vitest-environment node
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ESLint, type Linter } from 'eslint';
import { beforeAll, describe, expect, it } from 'vitest';
import { defined } from './defined';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

describe('custom Ergogen ESLint rules', () => {
  let eslint: ESLint;

  // The first lint of a .ts and of a .tsx file in src/ loads the TypeScript
  // project, which takes longer than the default timeout on a busy machine.
  beforeAll(async () => {
    eslint = new ESLint({ cwd: root });
    await eslint.lintFiles([
      'src/shared/platform/platform.ts',
      'src/shared/ui/DevChip.tsx',
    ]);
  }, 60_000);

  // A file in src/ must exist, because ESLint reads its types from the project
  // of tsconfig.json. The test lints `code` in place of the file's content.
  const lintRuleIds = async (code: string, relativePath: string) => {
    const [result] = await eslint.lintText(code, {
      filePath: join(root, relativePath),
    });
    return defined(result, 'a lint result').messages.map(
      (message) => message.ruleId
    );
  };

  it('rejects hardcoded hex colors outside src/shared/theme/ and allows theme tokens', async () => {
    const badTemplate = await lintRuleIds(
      [
        "import styled from 'styled-components';",
        'export const Box = styled.div`',
        '  color: #ff00aa;',
        '`;',
      ].join('\n'),
      'src/shared/ui/DevChip.tsx'
    );
    const badInterpolation = await lintRuleIds(
      [
        "import styled from 'styled-components';",
        'export const Box = styled.div<{ $ok: boolean }>`',
        "  color: ${({ $ok }) => ($ok ? '#00ff00' : '#ff0000')};",
        '`;',
      ].join('\n'),
      'src/shared/ui/DevChip.tsx'
    );
    const badJsxProp = await lintRuleIds(
      'export const Dot = () => <circle stroke="#123456" />;\n',
      'src/shared/ui/DevChip.tsx'
    );
    const badPaletteObj = await lintRuleIds(
      "export const COLORS = { ready: { bg: '#ecfdf5' } };\n",
      'src/shared/ui/DevChip.tsx'
    );
    const goodThemeFile = await lintRuleIds(
      "export const t = { colors: { accent: '#28a745' } };\n",
      'src/shared/theme/theme.ts'
    );
    const goodConsumer = await lintRuleIds(
      [
        "import styled from 'styled-components';",
        'declare const theme: { colors: { text: string } };',
        'export const Box = styled.div`',
        '  color: ${theme.colors.text};',
        '`;',
      ].join('\n'),
      'src/shared/ui/DevChip.tsx'
    );

    expect(badTemplate).toContain('ergogen/no-hardcoded-hex-colors');
    expect(badInterpolation).toContain('ergogen/no-hardcoded-hex-colors');
    expect(badJsxProp).toContain('ergogen/no-hardcoded-hex-colors');
    expect(badPaletteObj).toContain('ergogen/no-hardcoded-hex-colors');
    expect(goodThemeFile).not.toContain('ergogen/no-hardcoded-hex-colors');
    expect(goodConsumer).not.toContain('ergogen/no-hardcoded-hex-colors');
  });

  it('requires styled-only props to start with $ across inline, named, intersection, and attrs forms', async () => {
    const badInline = await lintRuleIds(
      [
        "import styled from 'styled-components';",
        'export const Box = styled.div<{ active: boolean }>`',
        '  opacity: ${({ active }) => (active ? 1 : 0.5)};',
        '`;',
      ].join('\n'),
      'src/shared/ui/DevChip.tsx'
    );
    const badTypeAlias = await lintRuleIds(
      [
        "import styled from 'styled-components';",
        'type Props = { active: boolean };',
        'export const Box = styled.div<Props>`',
        '  opacity: ${({ active }) => (active ? 1 : 0.5)};',
        '`;',
      ].join('\n'),
      'src/shared/ui/DevChip.tsx'
    );
    const badInterfaceAndAttrs = await lintRuleIds(
      [
        "import styled from 'styled-components';",
        'interface Props { active: boolean }',
        'export const Box = styled.div.attrs<Props>({})`',
        '  opacity: ${({ active }) => (active ? 1 : 0.5)};',
        '`;',
      ].join('\n'),
      'src/shared/ui/DevChip.tsx'
    );
    const badIntersection = await lintRuleIds(
      [
        "import styled from 'styled-components';",
        'export const Box = styled.div<{ $ok: boolean } & { active: boolean }>`',
        '  opacity: ${({ $ok, active }) => ($ok && active ? 1 : 0.5)};',
        '`;',
      ].join('\n'),
      'src/shared/ui/DevChip.tsx'
    );
    const badCallForm = await lintRuleIds(
      [
        "import styled from 'styled-components';",
        'export const Box = styled.div<{ active: boolean }>(({ active }) => ({',
        '  opacity: active ? 1 : 0.5,',
        '}));',
      ].join('\n'),
      'src/shared/ui/DevChip.tsx'
    );
    const good = await lintRuleIds(
      [
        "import styled from 'styled-components';",
        "type ButtonProps = { $active: boolean; type?: 'button'; 'aria-label'?: string; disabled?: boolean };",
        'export const Box = styled.button<ButtonProps>`',
        '  opacity: ${({ $active }) => ($active ? 1 : 0.5)};',
        '`;',
        'const Custom = ({ active }: { active: boolean }) => <div>{String(active)}</div>;',
        'export const Wrapped = styled(Custom)<{ active: boolean }>`',
        '  display: block;',
        '`;',
      ].join('\n'),
      'src/shared/ui/DevChip.tsx'
    );

    expect(badInline).toContain('ergogen/styled-transient-props');
    expect(badTypeAlias).toContain('ergogen/styled-transient-props');
    expect(badInterfaceAndAttrs).toContain('ergogen/styled-transient-props');
    expect(badIntersection).toContain('ergogen/styled-transient-props');
    expect(badCallForm).toContain('ergogen/styled-transient-props');
    expect(good).not.toContain('ergogen/styled-transient-props');
  });

  it('requires accessible labels on interactive controls in src/', async () => {
    const bad = await lintRuleIds(
      'export const Upload = () => <input type="file" />;\n',
      'src/shared/ui/DevChip.tsx'
    );
    const good = await lintRuleIds(
      'export const Upload = () => <input type="file" aria-label="Upload file" />;\n',
      'src/shared/ui/DevChip.tsx'
    );

    expect(bad).toContain('jsx-a11y/control-has-associated-label');
    expect(good).not.toContain('jsx-a11y/control-has-associated-label');
  });

  it('rejects CSS imports in src/ and allows styled-components', async () => {
    const bad = await lintRuleIds(
      "import './styles.css';\nexport const x = 1;\n",
      'src/shared/ui/DevChip.tsx'
    );
    const badDynamic = await lintRuleIds(
      "export const load = () => import('./styles.scss');\n",
      'src/shared/ui/DevChip.tsx'
    );
    const badReExport = await lintRuleIds(
      "export * from './styles.css';\n",
      'src/shared/ui/DevChip.tsx'
    );
    const good = await lintRuleIds(
      "import styled from 'styled-components';\nexport const Box = styled.div``;\n",
      'src/shared/ui/DevChip.tsx'
    );

    expect(bad).toContain('ergogen/no-css-imports');
    expect(badDynamic).toContain('ergogen/no-css-imports');
    expect(badReExport).toContain('ergogen/no-css-imports');
    expect(good).not.toContain('ergogen/no-css-imports');
  });

  it('rejects inline /* eslint ... */ and /* eslint-env ... */ rule configuration comments', async () => {
    const badRule = await lintRuleIds(
      '/* eslint no-console: "off" */\nexport const x = 1;\n',
      'src/shared/platform/platform.ts'
    );
    const badEnv = await lintRuleIds(
      '/* eslint-env browser */\nexport const x = 1;\n',
      'src/shared/platform/platform.ts'
    );
    const allowedDisable = await lintRuleIds(
      '// eslint-disable-next-line no-console\nconsole.log(1);\n',
      'src/shared/platform/platform.ts'
    );

    expect(badRule).toContain('ergogen/no-inline-eslint-config');
    expect(badEnv).toContain('ergogen/no-inline-eslint-config');
    expect(allowedDisable).not.toContain('ergogen/no-inline-eslint-config');
  });

  describe('ergogen/require-suppression-reason', () => {
    const rule = 'ergogen/require-suppression-reason';
    const directives = [
      '/* eslint-disable */',
      '/* eslint-disable no-console */',
      '// eslint-disable-line',
      '// eslint-disable-line no-console',
      '// eslint-disable-next-line',
      '// eslint-disable-next-line no-console',
      '// @ts-expect-error',
      '// @ts-ignore',
      '// @ts-nocheck',
      '/* @ts-expect-error */',
    ];
    const withText = (directive: string, text: string) =>
      directive.endsWith(' */')
        ? directive.replace(/ \*\/$/, `${text} */`)
        : directive + text;
    const lintBefore = (comments: string) =>
      lintRuleIds(
        `${comments}\nconsole.log(1);\n`,
        'src/shared/platform/platform.ts'
      );

    it.each(directives)('rejects %s without a reason', async (directive) => {
      const bare = await lintBefore(directive);
      const emptyReason = await lintBefore(withText(directive, ' -- '));
      const noSeparator = await lintBefore(withText(directive, ' because'));

      expect(bare).toContain(rule);
      expect(emptyReason).toContain(rule);
      expect(noSeparator).toContain(rule);
    });

    it.each(directives)('accepts %s with a reason', async (directive) => {
      const inline = await lintBefore(
        withText(directive, ' -- The CLI prints here.')
      );
      const lineAbove = await lintBefore(
        `// The CLI prints here.\n${directive}`
      );
      const blockAbove = await lintBefore(
        `/*\n * The CLI prints here.\n */\n${directive}`
      );

      expect(inline).not.toContain(rule);
      expect(lineAbove).not.toContain(rule);
      expect(blockAbove).not.toContain(rule);
    });

    it.each([
      ['a comment two lines above', '// The CLI prints here.\n'],
      ['a comment after code', 'const x = 1; // The first number.'],
      ['a separator line', '// ----------'],
      ['another directive', '// @ts-expect-error -- The types are wrong.'],
      ['an eslint-enable comment', '/* eslint-enable no-alert */'],
      ['a prettier-ignore comment', '// prettier-ignore'],
    ])('does not take %s as the reason', async (_name, above) => {
      const ruleIds = await lintBefore(
        `${above}\n// eslint-disable-next-line no-console`
      );

      expect(ruleIds).toContain(rule);
    });

    it('checks directives in JSX comments', async () => {
      const lintJsx = (comments: string) =>
        lintRuleIds(
          `export const Box = () => (\n  <p>\n${comments}\n    <b />\n  </p>\n);\n`,
          'src/shared/ui/DevChip.tsx'
        );
      const directive = '{/* eslint-disable-next-line react/jsx-key */}';

      const bare = await lintJsx(directive);
      const above = await lintJsx(`{/* The list is static. */}\n${directive}`);

      expect(bare).toContain(rule);
      expect(above).not.toContain(rule);
    });

    it('ignores prose that names a directive', async () => {
      const ruleIds = await lintBefore(
        [
          '// pnpm typecheck fails when a line under @ts-expect-error compiles.',
          '',
          '/* Do not add eslint-disable or @ts-ignore here. */',
        ].join('\n')
      );

      expect(ruleIds).not.toContain(rule);
    });
  });

  it('allows three.js element props in StlPreview.tsx and rejects unknown props', async () => {
    const threeProps = await lintRuleIds(
      'export const Light = () => <ambientLight intensity={1} position={[0, 0, 0]} />;\n',
      'src/features/preview/StlPreview.tsx'
    );
    const typo = await lintRuleIds(
      'export const Box = () => <div class="box" />;\n',
      'src/features/preview/StlPreview.tsx'
    );
    const otherFile = await lintRuleIds(
      'export const Light = () => <div intensity={1} />;\n',
      'src/shared/ui/DevChip.tsx'
    );

    expect(threeProps).not.toContain('react/no-unknown-property');
    expect(typo).toContain('react/no-unknown-property');
    expect(otherFile).toContain('react/no-unknown-property');
  });

  it('rejects skipped or focused tests in unit, node, and e2e test suites', async () => {
    const badSkip = await lintRuleIds(
      "test.skip('ignored', () => {});\n",
      'tests/probe.test.ts'
    );
    const badOnly = await lintRuleIds(
      "it.only('focused', () => {});\n",
      'src/shared/platform/platform.test.ts'
    );
    const badFixme = await lintRuleIds(
      "test.fixme('later', async () => {});\n",
      'e2e/probe.spec.ts'
    );
    const badXit = await lintRuleIds(
      "xit('disabled', () => {});\n",
      'src/shared/platform/platform.test.ts'
    );
    const badSkipEach = await lintRuleIds(
      "it.skip.each([1])('case %i', () => {});\n",
      'tests/probe.test.ts'
    );
    const badOnlyEach = await lintRuleIds(
      "describe.only.each([1])('suite %i', () => {});\n",
      'tests/probe.test.ts'
    );

    expect(badSkip).toContain('ergogen/no-skipped-or-focused-tests');
    expect(badOnly).toContain('ergogen/no-skipped-or-focused-tests');
    expect(badFixme).toContain('ergogen/no-skipped-or-focused-tests');
    expect(badXit).toContain('ergogen/no-skipped-or-focused-tests');
    expect(badSkipEach).toContain('ergogen/no-skipped-or-focused-tests');
    expect(badOnlyEach).toContain('ergogen/no-skipped-or-focused-tests');
  });

  it('rejects window and document globals inside web workers', async () => {
    const badWindow = await lintRuleIds(
      'export const href = window.location.href;\n',
      'src/features/generation/ergogen.worker.ts'
    );
    const badDocument = await lintRuleIds(
      'export const title = document.title;\n',
      'src/features/generation/ergogen.worker.ts'
    );

    expect(badWindow).toContain('no-restricted-globals');
    expect(badDocument).toContain('no-restricted-globals');
  });

  it('restricts localStorage in production code to src/shared/storage/', async () => {
    const wayPastStorage = [
      ["localStorage.getItem('key');", 'no-restricted-globals'],
      ["window.localStorage.setItem('key', '');", 'no-restricted-properties'],
      [
        'export const { localStorage: store } = window;',
        'no-restricted-properties',
      ],
      [
        "import { useLocalStorage } from 'react-use';\nexport const use = useLocalStorage;",
        'no-restricted-imports',
      ],
    ] as const;
    const direct = wayPastStorage
      .slice(0, 2)
      .map(([code]) => code)
      .join('\n');

    for (const [code, rule] of wayPastStorage) {
      expect(await lintRuleIds(code, 'src/shared/ui/DevChip.tsx')).toEqual([
        rule,
      ]);
    }
    const [[bare, bareRule]] = wayPastStorage;
    for (const worker of [
      'src/features/generation/ergogen.worker.ts',
      'src/service-worker.ts',
    ]) {
      // The worker options also reject `window`, so only the bare name proves
      // that they repeat localStorage.
      expect(await lintRuleIds(bare, worker)).toEqual([bareRule]);
    }
    expect(
      await lintRuleIds(direct, 'src/features/generation/ergogen.worker.ts')
    ).toEqual(
      expect.arrayContaining([
        'no-restricted-globals',
        'no-restricted-properties',
      ])
    );
    for (const allowed of [
      'src/shared/storage/browserStorage.ts',
      'src/shared/analytics/analytics.test.ts',
    ]) {
      expect(await lintRuleIds(direct, allowed)).toEqual([]);
    }
  });

  it('restricts setTimeout and setInterval in production code to src/shared/platform/timers.ts', async () => {
    const bare = ['setTimeout(() => {}, 1);', 'setInterval(() => {}, 1);'];
    const onObject = [
      'window.setTimeout(() => {}, 1);',
      'window.setInterval(() => {}, 1);',
    ];
    const production = [
      'src/shared/ui/DevChip.tsx',
      'src/shared/storage/browserStorage.ts',
      'src/shared/platform/assetUrl.ts',
    ];
    const workers = [
      'src/features/generation/ergogen.worker.ts',
      'src/service-worker.ts',
    ];

    for (const path of [...production, ...workers]) {
      for (const code of bare) {
        expect(await lintRuleIds(code, path)).toEqual([
          'no-restricted-globals',
        ]);
      }
    }
    for (const code of onObject) {
      for (const path of production) {
        expect(await lintRuleIds(code, path)).toEqual([
          'no-restricted-properties',
        ]);
      }
      for (const path of workers) {
        // The worker options also reject `window` itself.
        expect((await lintRuleIds(code, path)).sort()).toEqual([
          'no-restricted-globals',
          'no-restricted-properties',
        ]);
      }
    }
    expect(
      await lintRuleIds(
        'export const { setTimeout: later } = globalThis;',
        'src/shared/ui/DevChip.tsx'
      )
    ).toEqual(['no-restricted-properties']);
    for (const allowed of [
      'src/shared/platform/timers.ts',
      'src/shared/platform/platform.test.ts',
    ]) {
      expect(
        await lintRuleIds([...bare, ...onObject].join('\n'), allowed)
      ).toEqual([]);
    }
    expect(
      await lintRuleIds(
        "localStorage.getItem('key');\nwindow.localStorage.getItem('key');",
        'src/shared/platform/timers.ts'
      )
    ).toEqual(['no-restricted-globals', 'no-restricted-properties']);
  });

  it('restricts console in production code to src/shared/platform/logger.ts', async () => {
    const levels = ['log', 'debug', 'info', 'warn', 'error'];
    const code = levels.map((level) => `console.${level}(1);`).join('\n');

    for (const restricted of [
      'src/shared/ui/DevChip.tsx',
      'src/shared/storage/browserStorage.ts',
      'src/shared/platform/platform.ts',
      'src/features/generation/workerFactory.ts',
      'src/features/autorouting/autorouter.worker.ts',
      'src/features/generation/ergogen.worker.ts',
      'src/features/generation/jscad.worker.ts',
      'src/service-worker.ts',
    ]) {
      expect(await lintRuleIds(code, restricted)).toEqual(
        levels.map(() => 'no-console')
      );
    }
    for (const allowed of [
      'src/shared/platform/logger.ts',
      'src/shared/platform/platform.test.ts',
      'scripts/probe.mjs',
    ]) {
      expect(await lintRuleIds(code, allowed)).toEqual([]);
    }
  });

  it('restricts BASE_URL in production code to src/shared/platform/assetUrl.ts', async () => {
    const readsBaseUrl = [
      'export const logo = `${import.meta.env.BASE_URL}ergogen.png`;',
      "export const logo = import.meta.env.BASE_URL + 'ergogen.png';",
      "export const base = import.meta.env['BASE_URL'];",
      'export const { BASE_URL: base } = import.meta.env;',
    ];
    const [templateString] = readsBaseUrl;
    const code = defined(templateString, 'a template string');

    for (const read of readsBaseUrl) {
      expect(await lintRuleIds(read, 'src/shared/ui/DevChip.tsx')).toEqual([
        'no-restricted-properties',
      ]);
    }
    for (const restricted of [
      'src/service-worker.ts',
      'src/shared/storage/browserStorage.ts',
      'src/features/generation/ergogen.worker.ts',
    ]) {
      expect(await lintRuleIds(code, restricted)).toEqual([
        'no-restricted-properties',
      ]);
    }
    for (const allowed of [
      'src/shared/platform/assetUrl.ts',
      'src/shared/analytics/analytics.test.ts',
    ]) {
      expect(await lintRuleIds(code, allowed)).toEqual([]);
    }
    expect(
      await lintRuleIds(
        "window.localStorage.getItem('key');",
        'src/shared/platform/assetUrl.ts'
      )
    ).toEqual(['no-restricted-properties']);

    const [result] = await eslint.lintText(code, {
      filePath: join(root, 'src/shared/ui/DevChip.tsx'),
    });
    expect(defined(result, 'a lint result').messages[0]?.message).toContain(
      'assetUrl'
    );
  });

  it('restricts createObjectURL in production code to src/shared/platform/download.ts', async () => {
    const createsUrl = [
      'URL.createObjectURL(new Blob([]));',
      'window.URL.createObjectURL(new Blob([]));',
      'export const { createObjectURL: create } = URL;',
    ];
    const [direct] = createsUrl;
    const code = defined(direct, 'a direct call');

    for (const create of createsUrl) {
      expect(await lintRuleIds(create, 'src/shared/ui/DevChip.tsx')).toEqual([
        'no-restricted-properties',
      ]);
    }
    for (const restricted of [
      'src/service-worker.ts',
      'src/shared/storage/browserStorage.ts',
      'src/shared/platform/assetUrl.ts',
      'src/shared/platform/timers.ts',
      'src/features/generation/ergogen.worker.ts',
    ]) {
      expect(await lintRuleIds(code, restricted)).toEqual([
        'no-restricted-properties',
      ]);
    }
    for (const allowed of [
      'src/shared/platform/download.ts',
      'src/shared/analytics/analytics.test.ts',
    ]) {
      expect(await lintRuleIds(code, allowed)).toEqual([]);
    }
    for (const otherName of [
      "window.localStorage.getItem('key');",
      'export const base = import.meta.env.BASE_URL;',
      'window.setTimeout(() => {}, 1);',
    ]) {
      expect(
        await lintRuleIds(otherName, 'src/shared/platform/download.ts')
      ).toEqual(['no-restricted-properties']);
    }
  });

  it('restricts the autorouter and the vendored bundles to the modules that wrap them', async () => {
    const autorouter =
      "import { route } from '@ceoloide/ergogen-autorouter';\nroute();\n";
    const autorouterType =
      "import type { RouteProgress } from '@ceoloide/ergogen-autorouter';\nexport type P = RouteProgress;\n";
    const openjscad = "import '../../public/dependencies/openjscad.js';\n";
    const kicanvas = "import '../../public/dependencies/kicanvas.js';\n";

    const both = await lintRuleIds(
      autorouter + openjscad,
      'src/features/generation/jscad.worker.ts'
    );
    const typeOnly = await lintRuleIds(
      autorouterType,
      'src/features/generation/ergogen.worker.ts'
    );
    const badKicanvas = await lintRuleIds(
      kicanvas,
      'src/shared/ui/DevChip.tsx'
    );
    const badReExport = await lintRuleIds(
      "export * from '../public/dependencies/openjscad.js';\n",
      'tests/probe.test.ts'
    );
    const badScript = await lintRuleIds(
      "import '../public/dependencies/openjscad.js';\n",
      'scripts/probe.mjs'
    );
    const wrapper = await lintRuleIds(
      openjscad,
      'src/features/generation/openjscad.ts'
    );

    expect(both).toContain('@typescript-eslint/no-restricted-imports');
    expect(both).toContain('no-restricted-imports');
    expect(typeOnly).not.toContain('@typescript-eslint/no-restricted-imports');
    expect(badKicanvas).toContain('no-restricted-imports');
    expect(badReExport).toContain('no-restricted-imports');
    expect(badScript).toContain('no-restricted-imports');
    expect(wrapper).not.toContain('no-restricted-imports');
  });

  it('keeps src/shared/lib pure, src/shared and src/examples below src/features, and src/features below src/app', async () => {
    // The rule skips an import that leads to no file. So lint a folder that has
    // a file for each import, with the same zones.
    const folders = ['shared/lib', 'shared/ui', 'examples', 'features', 'app'];
    const config: Linter.Config = await eslint.calculateConfigForFile(
      join(root, 'src/shared/platform/platform.ts')
    );
    const [, options] = config.rules?.['import/no-restricted-paths'] as [
      number,
      object,
    ];
    const copy = mkdtempSync(join(tmpdir(), 'ergogen-zones-'));
    try {
      for (const folder of folders) {
        mkdirSync(join(copy, 'src', folder, 'part'), { recursive: true });
        writeFileSync(join(copy, 'src', folder, 'part/index.ts'), '');
      }
      const copyEslint = new ESLint({
        cwd: copy,
        overrideConfigFile: true,
        overrideConfig: {
          files: ['**/*.ts'],
          plugins: { import: defined(config.plugins?.import, 'the plugin') },
          settings: config.settings ?? {},
          rules: {
            'import/no-restricted-paths': [
              'error',
              { ...options, basePath: copy },
            ],
          },
        },
      });

      const rejected: string[] = [];
      for (const importer of folders) {
        for (const imported of folders) {
          const [result] = await copyEslint.lintText(
            `import '${relative(join('src', importer, 'part'), join('src', imported, 'part'))}';\n`,
            { filePath: join(copy, 'src', importer, 'part/index.ts') }
          );
          if (defined(result, 'a lint result').errorCount > 0) {
            rejected.push(`${importer} -> ${imported}`);
          }
        }
      }

      expect(rejected).toEqual([
        'shared/lib -> shared/ui',
        'shared/lib -> examples',
        'shared/lib -> features',
        'shared/lib -> app',
        'shared/ui -> features',
        'shared/ui -> app',
        'examples -> features',
        'examples -> app',
        'features -> app',
      ]);
    } finally {
      rmSync(copy, { recursive: true });
    }
  });

  it.each([
    ["import 'react';", '@typescript-eslint/no-restricted-imports'],
    [
      "import type { FC } from 'react';\nexport type A = FC;",
      '@typescript-eslint/no-restricted-imports',
    ],
    [
      "export { createPortal } from 'react-dom';",
      '@typescript-eslint/no-restricted-imports',
    ],
    ["import 'styled-components';", '@typescript-eslint/no-restricted-imports'],
    [
      "import '@ceoloide/ergogen-autorouter';",
      '@typescript-eslint/no-restricted-imports',
    ],
    ["export const a = () => import('react');", 'no-restricted-syntax'],
    ["import '../platform/logger';", 'import/no-restricted-paths'],
    ["import '../ui/Logo';", 'import/no-restricted-paths'],
    ['export const a = window.innerWidth;', 'no-restricted-globals'],
    ['export const a = document.title;', 'no-restricted-globals'],
    ["localStorage.getItem('key');", 'no-restricted-globals'],
    ['setTimeout(() => {}, 1);', 'no-restricted-globals'],
  ])('rejects in src/shared/lib: %s', async (code, rule) => {
    const ruleIds = await lintRuleIds(code, 'src/shared/lib/svgOutline.ts');

    expect(ruleIds).toEqual([rule]);
  });

  it('accepts in src/shared/lib its own files and the types of the autorouter', async () => {
    const ruleIds = await lintRuleIds(
      [
        "import type { RuleOptions } from '@ceoloide/ergogen-autorouter';",
        "export { isValidInjection } from './injections';",
        'export type Rules = RuleOptions;',
      ].join('\n'),
      'src/shared/lib/svgOutline.ts'
    );

    expect(ruleIds).toEqual([]);
  });

  it('rejects unhandled promises and incomplete switches in src/', async () => {
    const declarations = [
      'declare const save: () => Promise<void>;',
      "declare const kind: 'pcb' | 'case';",
    ];
    const floating = await lintRuleIds(
      [...declarations, 'export const run = () => {', '  save();', '};'].join(
        '\n'
      ),
      'src/shared/platform/platform.ts'
    );
    const misused = await lintRuleIds(
      [
        ...declarations,
        'export const Save = () => <button onClick={save}>Save</button>;',
      ].join('\n'),
      'src/shared/ui/DevChip.tsx'
    );
    const incompleteSwitch = await lintRuleIds(
      [
        ...declarations,
        'export const run = () => {',
        '  switch (kind) {',
        "    case 'pcb':",
        '      return 1;',
        '  }',
        '};',
      ].join('\n'),
      'src/shared/platform/platform.ts'
    );
    const handled = await lintRuleIds(
      [
        ...declarations,
        'export const run = () => {',
        '  save().catch(console.error);',
        '};',
      ].join('\n'),
      'src/shared/platform/platform.ts'
    );

    expect(floating).toContain('@typescript-eslint/no-floating-promises');
    expect(misused).toContain('@typescript-eslint/no-misused-promises');
    expect(incompleteSwitch).toContain(
      '@typescript-eslint/switch-exhaustiveness-check'
    );
    expect(handled).not.toContain('@typescript-eslint/no-floating-promises');
  });

  it.each([
    [
      'the props of a component',
      'type Props = { set: Dispatch<SetStateAction<string>> };',
    ],
    [
      'an exported interface',
      'export interface Store { set: (next: SetStateAction<string>) => void }',
    ],
    [
      'the signature of an exported function',
      'export const use = (set: Dispatch<SetStateAction<string>>) => { set(""); };',
    ],
    [
      'a type under the namespace of React',
      'export type Set = React.Dispatch<React.SetStateAction<string>>;',
    ],
    [
      'a type under another name',
      'export type Set = (next: Action<string>) => void;',
    ],
  ])('rejects SetStateAction in %s', async (_, declaration) => {
    const ruleIds = await lintRuleIds(
      [
        "import React, { type Dispatch, type SetStateAction } from 'react';",
        "import type { SetStateAction as Action } from 'react';",
        declaration,
      ].join('\n'),
      'src/shared/ui/DevChip.tsx'
    );

    expect(ruleIds).toContain('ergogen/no-set-state-action-types');
  });

  it('allows a setter typed by its value, and SetStateAction inside a function', async () => {
    const ruleIds = await lintRuleIds(
      [
        "import { useState, type Dispatch, type SetStateAction } from 'react';",
        'export type Props = { set: (value: string) => void };',
        'export const useText = () => {',
        "  const [text, setText] = useState('');",
        '  const set: Dispatch<SetStateAction<string>> = setText;',
        '  return { text, clear: () => set("") };',
        '};',
      ].join('\n'),
      'src/shared/ui/DevChip.tsx'
    );

    expect(ruleIds).not.toContain('ergogen/no-set-state-action-types');
  });

  it('enforces Playwright journey invariants', async () => {
    const badJourney = await lintRuleIds(
      [
        "import { test } from './journey';",
        "test('one', async ({ page }) => {",
        '  await page.waitForTimeout(500);',
        "  await page.evaluate(() => self.localStorage.setItem('a', 'b'));",
        "  await page.evaluate(() => { localStorage.foo = 'bar'; });",
        '});',
        "test('two', async () => {});",
      ].join('\n'),
      'e2e/journeys/phone.journey.ts'
    );
    const loopJourney = await lintRuleIds(
      [
        "import { test } from './journey';",
        "for (const size of ['desktop', 'phone']) {",
        "  test(size, async ({ journey }) => { await journey.step('Open', async () => {}); });",
        '}',
      ].join('\n'),
      'e2e/journeys/probe.journey.ts'
    );
    const forEachJourney = await lintRuleIds(
      [
        "import { test } from './journey';",
        "['desktop', 'phone'].forEach((size) => {",
        "  test(size, async ({ journey }) => { await journey.step('Open', async () => {}); });",
        '});',
      ].join('\n'),
      'e2e/journeys/probe.journey.ts'
    );
    const goodJourney = await lintRuleIds(
      [
        "import { test, expect } from './journey';",
        "test('drives one path', async ({ page, journey }) => {",
        "  await journey.step('Open', async () => {",
        "    await page.goto('/');",
        '    await expect(page).toHaveURL(/.*/);',
        '  });',
        '});',
      ].join('\n'),
      'e2e/journeys/probe.journey.ts'
    );

    expect(
      badJourney.filter((id) => id === 'ergogen/journey-rules').length
    ).toBe(6);
    expect(loopJourney).toContain('ergogen/journey-rules');
    expect(forEachJourney).toContain('ergogen/journey-rules');
    expect(goodJourney).not.toContain('ergogen/journey-rules');
  });
}, 30_000);

describe('ergogen/feature-imports', () => {
  // eslint.config.mjs enables the rule. No other rule runs, so no file needs
  // types, and a path may name a file that does not exist.
  const eslint = new ESLint({
    cwd: root,
    overrideConfig: {
      files: ['src/**/*.{ts,tsx}'],
      languageOptions: { parserOptions: { projectService: false } },
    },
    ruleFilter: ({ ruleId }) => ruleId === 'ergogen/feature-imports',
  });

  const lintMessages = async (code: string, relativePath: string) => {
    const [result] = await eslint.lintText(code, {
      filePath: join(root, relativePath),
    });
    return defined(result, 'a lint result').messages.map(
      ({ message }) => message
    );
  };

  const PREVIEW = 'src/features/preview/FilePreview.tsx';
  const WORKER = 'src/features/generation/ergogen.worker.ts';
  const SERVICE_WORKER = 'src/service-worker.ts';

  it.each([
    "import { a } from '../settings/settingsStore';",
    "import '../settings/settingsStore.ts';",
    "import type { A } from '../settings/settingsStore';",
    "type A = import('../settings/settingsStore').A;",
    "export { a } from '../settings/settingsStore';",
    "export * from '../settings/settingsStore';",
    "const a = () => import('../settings/settingsStore');",
    "const a = require('../settings/settingsStore');",
    "import a from '../settings/settingsStore?raw';",
    "import { a } from '../settings/nested/index';",
  ])(
    'rejects an internal file of another feature and names the entry: %s',
    async (code) => {
      const messages = await lintMessages(code, PREVIEW);

      expect(messages).toEqual([
        'Import src/features/settings only through its entry, src/features/settings/index.ts. Export what you need there.',
      ]);
    }
  );

  it.each([
    ['src/app/App.tsx', '../features/sharing/share', 'sharing'],
    ['src/index.tsx', './features/editor/monaco', 'editor'],
  ])(
    'rejects an internal file of a feature in %s: %s',
    async (path, source, feature) => {
      const messages = await lintMessages(`import '${source}';`, path);

      expect(messages).toEqual([
        expect.stringContaining(
          `only through its entry, src/features/${feature}/index.ts.`
        ),
      ]);
    }
  );

  it.each([
    ['src/features/settings/a.ts', '../preview', 'src/features/preview'],
    ['src/features/settings/a.ts', '../preview/a', 'src/features/preview'],
    // A test may import an internal file, but not one of a later folder.
    ['src/features/settings/a.test.ts', '../preview/a', 'src/features/preview'],
    // FEATURES does not list this folder.
    [PREVIEW, '../unlisted', 'src/features/unlisted'],
    [PREVIEW, '../../app/App', 'src/app'],
    [PREVIEW, '../../index', 'src/index.tsx'],
    ['src/examples/index.ts', '../features/settings', 'src/features/settings'],
    ['src/examples/index.ts', '../app/App', 'src/app'],
    ['src/shared/ui/a.ts', '../../features/settings', 'src/features/settings'],
    ['src/shared/ui/a.ts', '../../app/App', 'src/app'],
  ])(
    'rejects an import from a later folder in %s: %s',
    async (path, source, folder) => {
      const messages = await lintMessages(`import '${source}';`, path);

      expect(messages).toEqual([
        expect.stringContaining(
          `must not import ${folder}, which is later in the import order`
        ),
      ]);
    }
  );

  it.each([
    [WORKER, '../settings', 'src/features/settings'],
    [WORKER, '../settings/settingsStore', 'src/features/settings'],
    [WORKER, '../preview', 'src/features/preview'],
    [WORKER, '../../app/App', 'src/app'],
    [WORKER, '../../examples/index', 'src/examples'],
    [SERVICE_WORKER, './features/offline', 'src/features/offline'],
    [SERVICE_WORKER, './features/offline/UpdateChip', 'src/features/offline'],
  ])('rejects in the worker %s: %s', async (path, source, folder) => {
    const messages = await lintMessages(`import '${source}';`, path);

    expect(messages).toEqual([
      expect.stringContaining(`A worker must not import ${folder}.`),
    ]);
  });

  it.each([
    [PREVIEW, "import { a } from '../settings';"],
    [PREVIEW, "import { a } from '../settings/index';"],
    [PREVIEW, "import { a } from '../settings/index.ts';"],
    [PREVIEW, "const a = () => import('../settings');"],
    [PREVIEW, "const a = () => import('./nested/PcbPreview');"],
    [PREVIEW, "import { a } from '../../shared/theme/theme';"],
    [PREVIEW, "import { a } from '../../examples/absolem';"],
    [PREVIEW, "import { lazy } from 'react';"],
    ['src/app/App.tsx', "import { a } from '../features/welcome';"],
    ['src/app/App.tsx', "import { a } from '../shared/theme/theme';"],
    ['src/app/App.tsx', "import { a } from '../examples/index';"],
    ['src/index.tsx', "import { a } from './features/editor';"],
    ['src/index.tsx', "import App from './app/App';"],
    ['src/examples/index.ts', "import { a } from '../shared/lib/injections';"],
    ['src/examples/index.ts', "import { a } from './absolem';"],
    [WORKER, "import { a } from './injectionEvaluator';"],
    [WORKER, "import { a } from '../../shared/platform/logger';"],
    [WORKER, "import { a } from '../../emptyEngineModule';"],
    [WORKER, "import * as ergogen from 'ergogen';"],
    [SERVICE_WORKER, "import { a } from './shared/platform/assetUrl';"],
    // Tests may import an internal file of a feature.
    ['src/app/App.test.tsx', "import { a } from '../features/sharing/share';"],
    ['src/features/preview/a.spec.ts', "import { a } from '../settings/a';"],
    [
      'src/features/preview/a.browser.test.tsx',
      "import { a } from '../settings/a';",
    ],
    ['src/setupTests.tsx', "const a = import('./features/settings/a');"],
    // The rule does not check these files.
    ['src/emptyEngineModule.ts', "import { a } from './features/settings/a';"],
    ['src/ergogen.d.ts', "import { a } from './features/settings/a';"],
    ['src/features/preview/a.d.ts', "import { a } from '../settings/a';"],
  ])('accepts in %s: %s', async (path, code) => {
    const messages = await lintMessages(code, path);

    expect(messages).toEqual([]);
  });
}, 30_000);
