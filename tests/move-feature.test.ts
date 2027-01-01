// @vitest-environment node
import { execFileSync } from 'node:child_process';
import {
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import type { Layout } from '../scripts/codemods/layout.mts';
import {
  findResidue,
  moveFeature,
  planMove,
  type Files,
} from '../scripts/codemods/move-feature.mts';
import { clearGitRepositoryEnv } from './git-env';
import { createFiles, importForms, layout } from './move-feature.fixture.mts';

clearGitRepositoryEnv();

const ENTRY = 'src/features/sharing/index.ts';

/** The files after a move of `sharing`, which must find no problem. */
const moveSharing = (files: Files): Files => {
  const plan = planMove(files, layout, ['sharing']);
  expect(plan.problems).toEqual([]);
  return plan.files;
};

describe('imports', () => {
  it.each(importForms)(
    'handles $form: $before',
    ({ path, movedPath = path, before, after }) => {
      // Arrange
      const files = createFiles({ [path]: before });

      // Act
      const moved = moveSharing(files);

      // Assert
      expect(moved.get(movedPath)).toBe(after);
    }
  );

  it('moves a file, its tests and the paths inside it', () => {
    // Act
    const moved = moveSharing(createFiles());

    // Assert
    expect([...moved.keys()].filter((path) => /lens/i.test(path))).toEqual([
      'src/features/sharing/lens.ts',
      'src/features/sharing/LensPanel.tsx',
      'src/features/sharing/HeavyLens.tsx',
      'src/features/sharing/lens.zoom.test.ts',
      'src/features/sharing/lensKinds.ts',
    ]);
    expect(moved.get('src/features/sharing/lens.ts')).toContain(
      [
        "import { dial } from '../../widgets/dial';",
        "import { knob } from '../../widgets/knob';",
        "import type { LensKind } from './lensKinds';",
      ].join('\n')
    );
  });
});

describe('the entry of a feature', () => {
  it('exports by name only what later features and the app import', () => {
    // Act
    const moved = moveSharing(createFiles());

    // Assert
    expect(moved.get(ENTRY)).toBe(
      [
        "export { focus } from './lens';",
        "export type { LensOptions } from './lens';",
        "export type { LensKind } from './lensKinds';",
        "export { default as LensPanel } from './LensPanel';",
        '',
      ].join('\n')
    );
  });

  it('is what they import, except for a file that loads on demand', () => {
    // Act
    const moved = moveSharing(createFiles());

    // Assert
    expect(moved.get('src/Desk.tsx')).toMatch(
      [
        "import { lazy } from 'react';",
        "import { LensPanel, focus, LensOptions } from './features/sharing';",
        "import { knob } from './widgets/knob';",
        "import type { Weight } from './features/sharing/HeavyLens';",
        "const HeavyLens = lazy(() => import('./features/sharing/HeavyLens'));",
        'const prism = new Worker(',
        "  new URL('./features/sharing/prism.worker.ts', import.meta.url)",
        '',
      ].join('\n')
    );
    expect(moved.get('src/screens/Porch.tsx')).toMatch(
      [
        "import type { LensKind } from '../features/sharing';",
        "import { focus as focusLens } from '../features/sharing';",
        '',
      ].join('\n')
    );
  });

  it('follows its importers when they change or move', () => {
    // Arrange
    const moved = new Map(moveSharing(createFiles()));
    moved.set(
      'src/Desk.tsx',
      [
        "import { focus as focusLens } from './features/sharing';",
        "import { unusedOutside } from './features/sharing/lens';",
        'export default [focusLens, unusedOutside];',
        '',
      ].join('\n')
    );

    // Act
    const plan = planMove(moved, layout, ['sharing', 'welcome', 'app']);

    // Assert
    expect(plan.files.get(ENTRY)).toBe(
      [
        "export { focus, unusedOutside } from './lens';",
        "export type { LensKind } from './lensKinds';",
        '',
      ].join('\n')
    );
    expect(plan.files.get('src/app/Desk.tsx')).toContain(
      [
        "import { focus as focusLens } from '../features/sharing';",
        "import { unusedOutside } from '../features/sharing';",
      ].join('\n')
    );
    expect(plan.files.get('src/features/welcome/Porch.tsx')).toContain(
      "import type { LensKind } from '../sharing';"
    );
  });

  it('stops for an import that names nothing, and for two exports of one name', () => {
    // Arrange
    const files = createFiles({
      'src/Desk.tsx': [
        "import * as lens from './gizmos/lens';",
        "import { LensPanel } from './gizmos/prism.worker';",
        "import Panel from './gizmos/LensPanel';",
        'export default [lens, LensPanel, Panel];',
      ].join('\n'),
    });

    // Act
    const plan = planMove(files, layout, ['sharing']);

    // Assert
    expect(plan.problems).toEqual([
      `src/Desk.tsx imports src/gizmos/lens.ts without naming what it uses. Name it, so that ${ENTRY} can export it.`,
      `${ENTRY} cannot export LensPanel of both src/features/sharing/prism.worker.ts and src/features/sharing/LensPanel.tsx. Rename one.`,
    ]);
  });
});

describe('paths in text', () => {
  it.each([
    [
      'stryker.config.json',
      '["src/gizmos/lens.ts"]',
      '["src/features/sharing/lens.ts"]',
    ],
    ['.gitignore', '/src/gizmos/lens.ts', '/src/features/sharing/lens.ts'],
    [
      'patch/apply.sh',
      '"$DIR/../src/gizmos/lens.ts"',
      '"$DIR/../src/features/sharing/lens.ts"',
    ],
    [
      'docs/guide.md',
      'See `src/kinds/lens.ts:3`.',
      'See `src/features/sharing/lensKinds.ts:3`.',
    ],
    [
      'docs/guide.md',
      'It is in src/gizmos/lens.',
      'It is in src/features/sharing/lens.',
    ],
    [
      'docs/guide.md',
      '[lens](../src/gizmos/lens.zoom.test.ts)',
      '[lens](../src/features/sharing/lens.zoom.test.ts)',
    ],
    [
      'docs/records/mutation-survivors.md',
      '- `src/gizmos/lens.ts:1:2-1:3`',
      '- `src/features/sharing/lens.ts:1:2-1:3`',
    ],
    [
      'docs/records/history.md',
      '[src/gizmos/lens.ts](../../src/gizmos/lens.ts)',
      '[src/gizmos/lens.ts](../../src/features/sharing/lens.ts)',
    ],
    [
      'src/widgets/dial.ts',
      '// As in src/gizmos/lens.ts',
      '// As in src/features/sharing/lens.ts',
    ],
  ])('rewrites %s: %s', (path, before, after) => {
    // Act
    const moved = moveSharing(createFiles({ [path]: before }));

    // Assert
    expect(moved.get(path)).toBe(after);
  });

  it.each([
    ['docs/guide.md', 'ergogen/src/gizmos/lens.ts and src/gizmos/lens.ts.bak'],
    ['docs/guide.md', 'src/widgets/dial.ts, which has not moved'],
    ['docs/records/history.md', 'src/gizmos/lens.ts'],
    ['tests/ci/reports/unit.xml', 'src/gizmos/lens.ts'],
    ['scripts/codemods/layout.mts', "'src/gizmos/lens.ts'"],
  ])('keeps %s: %s', (path, text) => {
    // Act
    const moved = moveSharing(createFiles({ [path]: text }));

    // Assert
    expect(moved.get(path)).toBe(text);
  });
});

describe('the checks before a move', () => {
  const settingsUseSharing = {
    'src/widgets/dial.ts':
      "import type { LensKind } from '../kinds/lens';\nexport const dial: LensKind = 'wide';\n",
  };

  it.each<[string, Record<string, string>, Layout, string, string[]]>([
    [
      'a file without an entry',
      { 'src/gizmos/stray.ts': '' },
      layout,
      'sharing',
      ['src/gizmos/stray.ts has no entry in scripts/codemods/layout.mts.'],
    ],
    [
      'an entry without a file',
      {},
      { ...layout, 'src/gizmos/gone.ts': 'src/features/sharing/gone.ts' },
      'sharing',
      [
        'src/gizmos/gone.ts is in scripts/codemods/layout.mts, but does not exist.',
      ],
    ],
    [
      'one destination for two files',
      {},
      { ...layout, 'src/kinds/lens.ts': 'src/features/sharing/lens.ts' },
      'sharing',
      [
        'src/kinds/lens.ts goes to src/features/sharing/lens.ts, the same path as src/gizmos/lens.ts.',
      ],
    ],
    [
      'destinations that differ only in case',
      {},
      { ...layout, 'src/kinds/lens.ts': 'src/features/sharing/Lens.ts' },
      'sharing',
      [
        'src/kinds/lens.ts goes to src/features/sharing/Lens.ts, the same path as src/gizmos/lens.ts.',
      ],
    ],
    [
      'destinations that differ only in their extension',
      {},
      { ...layout, 'src/kinds/lens.ts': 'src/features/sharing/lens.tsx' },
      'sharing',
      [
        'src/kinds/lens.ts goes to src/features/sharing/lens.tsx, the same path as src/gizmos/lens.ts.',
      ],
    ],
    [
      'a destination that is the entry',
      {},
      { ...layout, 'src/kinds/lens.ts': ENTRY },
      'sharing',
      [
        `src/kinds/lens.ts goes to ${ENTRY}, the same path as the entry of sharing.`,
      ],
    ],
    [
      'a destination that exists',
      { 'src/features/sharing/lens.ts': '' },
      layout,
      'sharing',
      [
        'src/gizmos/lens.ts goes to src/features/sharing/lens.ts, but src/features/sharing/lens.ts exists.',
      ],
    ],
    [
      'an import from a later feature that has not moved',
      settingsUseSharing,
      layout,
      'settings',
      [
        'src/widgets/dial.ts goes to settings, which must not import src/kinds/lens.ts of sharing. scripts/codemods/layout.mts has the order.',
      ],
    ],
    [
      'an import from a feature in src/shared',
      { 'src/widgets/knob.ts': "export { dial as knob } from './dial';" },
      layout,
      'shared',
      [
        'src/widgets/knob.ts goes to shared, which must not import src/widgets/dial.ts of settings. scripts/codemods/layout.mts has the order.',
      ],
    ],
  ])('stop for %s', (_, extra, changedLayout, group, problems) => {
    // Arrange
    const files = createFiles(extra);

    // Act
    const plan = planMove(files, changedLayout, [group]);

    // Assert
    expect(plan.problems).toEqual(problems);
    expect(plan.files).toBe(files);
  });

  it('let another group move, and let a test import from a later feature', () => {
    // Arrange
    const files = createFiles({
      ...settingsUseSharing,
      'src/gizmos/lens.test.ts': "import Desk from '../Desk';\nDesk;\n",
    });

    // Act
    const plan = planMove(files, layout, ['sharing']);

    // Assert
    expect(plan.problems).toEqual([]);
  });
});

describe('what is left of the old paths', () => {
  const residueOf = (path: string, text: string) => {
    const moved = new Map(moveSharing(createFiles()));
    moved.set(path, text);
    return findResidue(moved, layout);
  };
  const movedLens = 'src/gizmos/lens.ts moved to src/features/sharing/lens.ts';
  const emptied = 'src/gizmos has no files left';

  it.each([
    ["join('src', 'gizmos', 'lens.ts')", movedLens],
    ["join(\n  '../src',\n  'gizmos/lens.ts'\n)", movedLens],
    ["join('src', 'gizmos', name)", emptied],
    ['/^src\\/gizmos\\/lens\\.ts$/', movedLens],
    ['all of src/gizmos.', emptied],
    ["'src/gizmos/'", emptied],
    ["['src/gizmos/*.worker.ts']", emptied],
    ["['src/gizmos/**']", emptied],
    ['`src/gizmos/${name}.ts`', emptied],
  ])('lists %s', (text, message) => {
    // Act
    const residue = residueOf('tests/other.ts', `\n${text}\n`);

    // Assert
    expect(residue).toEqual([
      expect.stringMatching(/^tests\/other\.ts:[23]: /),
    ]);
    expect(residue[0]).toContain(message);
  });

  it('lists the old path of a file in docs/records/mutation-survivors.md', () => {
    // Act
    const residue = residueOf(
      'docs/records/mutation-survivors.md',
      '- `src/gizmos/lens.ts:1:2-1:3`'
    );

    // Assert
    expect(residue).toEqual([
      `docs/records/mutation-survivors.md:1: ${movedLens}`,
    ]);
  });

  it.each([
    ['tests/other.ts', 'ergogen/src/gizmos and ergogen/src/gizmos/*.js'],
    ['tests/other.ts', "join(engine, 'ergogen', 'src/gizmos.js')"],
    ['tests/other.ts', 'src/widgets/** and src/gizmos-of-others/'],
    ['docs/records/history.md', 'src/gizmos/lens.ts in src/gizmos/'],
    ['tests/ci/reports/unit.xml', 'src/gizmos/lens.ts in src/gizmos/'],
  ])('ignores %s: %s', (path, text) => {
    // Act
    const residue = residueOf(path, text);

    // Assert
    expect(residue).toEqual([]);
  });
});

describe('the command', () => {
  let root = '';

  const createRepository = (extra: Record<string, string> = {}) => {
    root = mkdtempSync(join(tmpdir(), 'move-feature-'));
    execFileSync('git', ['init', '--quiet'], { cwd: root });
    const files = createFiles({
      '.prettierrc': '{ "singleQuote": true }\n',
      ...extra,
    });
    for (const [path, text] of files) {
      mkdirSync(dirname(join(root, path)), { recursive: true });
      writeFileSync(join(root, path), text);
    }
  };

  /** The path and text of each file, and each folder, outside .git. */
  const readRepository = () =>
    readdirSync(root, { recursive: true, withFileTypes: true })
      .map((entry) => ({ entry, path: join(entry.parentPath, entry.name) }))
      .filter(({ path }) => !path.startsWith(join(root, '.git')))
      .map(({ entry, path }) =>
        entry.isFile() ? [path, readFileSync(path, 'utf8')] : [path]
      )
      .sort();

  afterEach(() => rmSync(root, { recursive: true, force: true }));

  it('moves and formats the files, and changes nothing the second time', async () => {
    // Arrange
    createRepository();

    // Act
    const first = await moveFeature(root, layout, ['sharing']);
    const moved = readRepository();
    const second = await moveFeature(root, layout, ['sharing']);

    // Assert
    expect(first).toEqual({
      status: 0,
      output: 'Moved 6 files and changed 4.\n',
    });
    expect(Object.fromEntries(moved)).toMatchObject({
      [join(root, ENTRY)]: expect.stringContaining('export { focus }'),
      [join(root, 'src/screens/Porch.tsx')]: expect.stringContaining("'wide'"),
    });
    expect(moved).not.toContainEqual([join(root, 'src/gizmos')]);
    expect(second).toEqual({
      status: 0,
      output: 'Moved 0 files and changed 0.\n',
    });
    expect(readRepository()).toEqual(moved);
  });

  it('fails after the move when an old path is left', async () => {
    // Arrange
    createRepository({ 'knip.jsonc': '{ "entry": ["src/gizmos/*.ts"] }\n' });

    // Act
    const { status, output } = await moveFeature(root, layout, ['sharing']);

    // Assert
    expect(status).toBe(1);
    expect(output).toContain('- knip.jsonc:1: src/gizmos has no files left');
  });

  it('writes nothing when a check fails, with --check, or for an unknown group', async () => {
    // Arrange
    createRepository({ 'src/gizmos/stray.ts': '' });
    const before = readRepository();

    // Act
    const failed = await moveFeature(root, layout, ['sharing']);
    rmSync(join(root, 'src/gizmos/stray.ts'));
    const checked = await moveFeature(root, layout, ['--check', 'sharing']);
    writeFileSync(join(root, 'src/gizmos/stray.ts'), '');
    const unknown = await moveFeature(root, layout, ['gizmos']);

    // Assert
    expect([failed.status, checked.status, unknown.status]).toEqual([1, 0, 2]);
    expect(readRepository()).toEqual(before);
  });
});
