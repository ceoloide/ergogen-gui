import type { Files } from '../scripts/codemods/move-feature.mts';
import type { Layout } from '../scripts/codemods/layout.mts';

// A small repository with made-up paths for tests/move-feature.test.ts, which
// moves its feature `sharing`. This file holds the texts with mocks, because
// the budget `vi_mock` counts them in files with `.test.` in their name, also
// inside strings.

/**
 * `sharing` empties src/gizmos and src/kinds. `settings` comes before it, and
 * `welcome` and the app after it.
 */
export const layout: Layout = {
  'src/gizmos/lens.ts': 'src/features/sharing/lens.ts',
  'src/gizmos/LensPanel.tsx': 'src/features/sharing/LensPanel.tsx',
  'src/gizmos/HeavyLens.tsx': 'src/features/sharing/HeavyLens.tsx',
  'src/gizmos/prism.worker.ts': 'src/features/sharing/prism.worker.ts',
  'src/kinds/lens.ts': 'src/features/sharing/lensKinds.ts',
  'src/widgets/dial.ts': 'src/features/settings/dial.ts',
  'src/widgets/knob.ts': 'src/shared/lib/knob.ts',
  'src/screens/Porch.tsx': 'src/features/welcome/Porch.tsx',
  'src/Desk.tsx': 'src/app/Desk.tsx',
  'src/wholeApp.test.tsx': 'src/app/wholeApp.test.tsx',
};

/** The files before the move, with the given ones added or replaced. */
export const createFiles = (extra: Record<string, string> = {}): Files =>
  new Map(
    Object.entries({
      'src/index.tsx': "import Desk from './Desk';\nDesk();\n",
      'src/examples/plain.ts': 'export default 1;\n',
      'src/gizmos/lens.ts': [
        "import { dial } from '../widgets/dial';",
        "import { knob } from '../widgets/knob';",
        "import type { LensKind } from '../kinds/lens';",
        'export interface LensOptions {',
        '  kind: LensKind;',
        '}',
        'export const focus = () => dial + knob;',
        'export const unusedOutside = 1;',
        '',
      ].join('\n'),
      'src/gizmos/LensPanel.tsx': [
        "import { focus } from './lens';",
        'export default function LensPanel() {',
        '  return focus();',
        '}',
        '',
      ].join('\n'),
      'src/gizmos/HeavyLens.tsx':
        'export type Weight = number;\nexport default () => 1;\n',
      'src/gizmos/prism.worker.ts': 'export {};\n',
      'src/gizmos/lens.zoom.test.ts':
        "import { focus } from './lens';\nfocus();\n",
      'src/kinds/lens.ts': "export type LensKind = 'wide' | 'long';\n",
      'src/widgets/dial.ts': 'export const dial = 1;\n',
      'src/widgets/knob.ts': 'export const knob = 1;\n',
      'src/screens/Porch.tsx': [
        "import type { LensKind } from '../kinds/lens';",
        "import { focus as focusLens } from '../gizmos/lens';",
        'const kind: LensKind = "wide";',
        'export default () => [kind, focusLens()];',
        '',
      ].join('\n'),
      'src/Desk.tsx': [
        "import { lazy } from 'react';",
        "import LensPanel from './gizmos/LensPanel';",
        "import { knob } from './widgets/knob';",
        "import { focus, LensOptions } from './gizmos/lens';",
        "import type { Weight } from './gizmos/HeavyLens';",
        "const HeavyLens = lazy(() => import('./gizmos/HeavyLens'));",
        'const prism = new Worker(',
        "  new URL('./gizmos/prism.worker.ts', import.meta.url)",
        ');',
        'export default (options: LensOptions, weight: Weight) =>',
        '  [LensPanel, HeavyLens, prism, knob, focus(), options, weight];',
        '',
      ].join('\n'),
      'src/wholeApp.test.tsx': "import Desk from './Desk';\nDesk;\n",
      ...extra,
    })
  );

interface Rewrite {
  form: string;
  /** The file that holds the text, and its path after the move. */
  path: string;
  movedPath?: string;
  before: string;
  after: string;
}

const inTest = (form: string, before: string, after: string): Rewrite => ({
  form,
  path: 'src/Desk.test.tsx',
  before,
  after,
});

/** One relative path of each form that the codemod rewrites or keeps. */
export const importForms: Rewrite[] = [
  inTest(
    'a static import',
    "import { focus } from './gizmos/lens';",
    "import { focus } from './features/sharing/lens';"
  ),
  inTest(
    'a re-export',
    "export * from './gizmos/lens';",
    "export * from './features/sharing/lens';"
  ),
  inTest(
    'a dynamic import',
    "await import('./gizmos/lens');",
    "await import('./features/sharing/lens');"
  ),
  inTest(
    'a typeof import',
    "let lens: typeof import('./gizmos/lens');",
    "let lens: typeof import('./features/sharing/lens');"
  ),
  inTest(
    'a URL of the module',
    "new URL('./gizmos/prism.worker.ts', import.meta.url);",
    "new URL('./features/sharing/prism.worker.ts', import.meta.url);"
  ),
  inTest(
    'a path with a query',
    "import text from './gizmos/lens.ts?raw';",
    "import text from './features/sharing/lens.ts?raw';"
  ),
  inTest(
    'a file with a new name',
    "import type { LensKind } from './kinds/lens';",
    "import type { LensKind } from './features/sharing/lensKinds';"
  ),
  inTest(
    'a mock with the original module',
    [
      "vi.mock('./gizmos/lens', async (importOriginal) => ({",
      "  ...(await importOriginal<typeof import('./gizmos/lens')>()),",
      '}));',
    ].join('\n'),
    [
      "vi.mock('./features/sharing/lens', async (importOriginal) => ({",
      "  ...(await importOriginal<typeof import('./features/sharing/lens')>()),",
      '}));',
    ].join('\n')
  ),
  inTest(
    'the actual module behind a mock',
    "await vi.importActual<typeof import('./kinds/lens')>('./kinds/lens');",
    "await vi.importActual<typeof import('./features/sharing/lensKinds')>('./features/sharing/lensKinds');"
  ),
  inTest(
    'a mock that is not hoisted',
    "vi.doMock('./gizmos/lens', () => ({}));",
    "vi.doMock('./features/sharing/lens', () => ({}));"
  ),
  inTest(
    'the end of a mock',
    "vi.unmock('./gizmos/lens');",
    "vi.unmock('./features/sharing/lens');"
  ),
  {
    form: 'a file that moves itself',
    path: 'src/gizmos/LensPanel.test.tsx',
    movedPath: 'src/features/sharing/LensPanel.test.tsx',
    before: [
      "import LensPanel from './LensPanel';",
      "import { LensKind } from '../kinds/lens';",
      "import { version } from '../../package.json';",
      "vi.mock('../widgets/knob', () => ({ knob: 2 }));",
    ].join('\n'),
    after: [
      "import LensPanel from './LensPanel';",
      "import { LensKind } from './lensKinds';",
      "import { version } from '../../../package.json';",
      "vi.mock('../../widgets/knob', () => ({ knob: 2 }));",
    ].join('\n'),
  },
  {
    form: 'an import in tests/',
    path: 'tests/lens.test.ts',
    before: "import { focus } from '../src/gizmos/lens';",
    after: "import { focus } from '../src/features/sharing/lens';",
  },
  {
    form: 'an import in e2e/',
    path: 'e2e/journeys/lens.ts',
    before: "import { focus } from '../../src/gizmos/lens';",
    after: "import { focus } from '../../src/features/sharing/lens';",
  },
  {
    form: 'an import with an extension in scripts/',
    path: 'scripts/ci/lens.mts',
    before: "import { focus } from '../../src/gizmos/lens.ts';",
    after: "import { focus } from '../../src/features/sharing/lens.ts';",
  },
  {
    form: 'a require call in scripts/',
    path: 'scripts/lens.js',
    before: "module.exports = require('../src/gizmos/lens.ts');",
    after: "module.exports = require('../src/features/sharing/lens.ts');",
  },
  ...[
    'const code = "const lens = require(\'./gizmos/lens\');";',
    "const code = `const lens = require('./gizmos/lens');\nimport './gizmos/lens';`;",
  ].map((text) => inTest('code of an injection in a string', text, text)),
];
