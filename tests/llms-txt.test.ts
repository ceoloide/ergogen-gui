// @vitest-environment node
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { check, resolveConfig } from 'prettier';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  ENGINE_HEADING,
  withEngineLink,
} from '../scripts/llms/engine-link.mts';
import {
  REFERENCE_HEADING,
  renderFootprintReference,
  withFootprintReference,
} from '../scripts/llms/footprint-reference.mts';
import { loadYaml } from '../src/utils/yaml';
import { defined } from './defined';
import {
  canonicalEngineLink,
  engineOverridden,
  installedEngineVersion,
} from './llms-engine';
import { withoutCodeBlocks, yamlBlocksOf } from './markdown';

/**
 * Checks public/llms.txt and public/llms-full.txt, which the site serves for
 * language models, and the generator of the footprint reference at the end of
 * llms-full.txt. Only the link to the canonical engine reads the version of
 * the installed engine: the engine contract test
 * tests/engine-contract/llms-examples.test.ts generates the examples.
 */

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (file: string) => readFileSync(join(root, file), 'utf8');
const script = join(root, 'scripts/llms/footprint-reference.mts');
const llmsFull = join(root, 'public/llms-full.txt');

// Whether Prettier, with the options that `pnpm format:check` uses for
// public/llms-full.txt, leaves the text unchanged.
const isFormatted = async (text: string) =>
  check(text, {
    ...(await resolveConfig(llmsFull, { editorconfig: true })),
    filepath: llmsFull,
  });

const TARGET_ENGINE = '4.3.1';

// The canonical engine of package.json, with the version of the installed
// engine unless an engine override installed another engine.
const canonicalEngine = canonicalEngineLink({
  document: read('public/llms.txt'),
  specifier: JSON.parse(read('package.json')).dependencies.ergogen,
  installedVersion: installedEngineVersion(),
  overridden: engineOverridden(),
});

describe('public/llms.txt', () => {
  const lines = read('public/llms.txt').trimEnd().split('\n');

  it('starts with a title and a one-paragraph summary', () => {
    // Assert
    expect(lines[0]).toMatch(/^# \S/);
    expect(lines[1]).toBe('');
    expect(lines[2]).toMatch(/^> \S/);
  });

  it('holds only H2 sections of link items after the summary', () => {
    // Arrange: the title, a blank line, and the one-line summary come first
    const afterSummary = lines.slice(3);

    // Act
    const unexpected = afterSummary.filter(
      (line) =>
        line !== '' &&
        !/^## \S/.test(line) &&
        !/^- \[[^\]]+\]\([^)\s]+\)(: \S.*)?$/.test(line)
    );

    // Assert
    expect(afterSummary.some((line) => line.startsWith('## '))).toBe(true);
    expect(unexpected).toEqual([]);
  });

  it('links only to llms-full.txt, the Ergogen docs, the engine, and the footprint library', () => {
    // Act
    const targets = lines.flatMap((line) =>
      [...line.matchAll(/\]\(([^)\s]+)\)/g)].map((match) =>
        defined(match[1], 'a link target')
      )
    );

    // Assert
    expect(targets).toContain('llms-full.txt');
    expect(targets).toContain('https://docs.ergogen.xyz/');
    expect(targets).toContain(canonicalEngine.url);
    expect(targets).toContain('https://github.com/ceoloide/ergogen-footprints');
    expect(
      targets.filter(
        (target) =>
          target !== 'llms-full.txt' &&
          !target.startsWith('https://docs.ergogen.xyz/') &&
          target !== canonicalEngine.url &&
          target !== 'https://github.com/ceoloide/ergogen-footprints'
      )
    ).toEqual([]);
  });

  it('links the canonical engine of package.json in the engine section', () => {
    // Arrange
    const text = read('public/llms.txt');

    // Act
    const canonical = withEngineLink(text, canonicalEngine);

    // Assert: builds rewrite this section for another engine
    expect(lines.filter((line) => line === ENGINE_HEADING)).toHaveLength(1);
    expect(canonical).toBe(text);
  });
});

describe('public/llms-full.txt', () => {
  const text = read('public/llms-full.txt');
  const lines = text.split('\n');

  it('starts with a title and a summary that names the engine and the docs', () => {
    // Assert
    expect(lines[0]).toMatch(/^# \S/);
    expect(lines[1]).toBe('');
    expect(lines[2]).toMatch(/^> \S/);
    expect(lines[2]).toContain(`Ergogen ${TARGET_ENGINE}`);
    expect(lines[2]).toContain('https://docs.ergogen.xyz');
  });

  it('explains how to place a bundled footprint on a KiCad 8 PCB', () => {
    // Assert
    expect(text).toContain('what: ceoloide/');
    expect(text).toContain('template: kicad8');
  });

  it('ends with the generated footprint reference', () => {
    // Assert
    expect(lines.filter((line) => line === REFERENCE_HEADING)).toHaveLength(1);
    expect(text).toMatch(/\n### ceoloide\/switch_choc_v1_v2\n/);
  });

  it('places the guide, recipes, 4.3.1 rules, and footprint reference H2 sections in order', () => {
    // Arrange
    const required = [
      '## Configuration structure',
      '## Recipes',
      `## Ergogen ${TARGET_ENGINE} rules`,
      REFERENCE_HEADING,
    ];

    // Act
    const headings = withoutCodeBlocks(text)
      .split('\n')
      .filter((line) => line.startsWith('## '));

    // Assert
    expect(headings.filter((heading) => required.includes(heading))).toEqual(
      required
    );
  });

  it(`has at least six complete YAML examples that parse and ask for engine ${TARGET_ENGINE}`, () => {
    // Arrange
    const blocks = yamlBlocksOf(text);

    // Act
    const configs = blocks.map(({ text: block, line }) => {
      try {
        return loadYaml(block) as { meta?: { engine?: unknown } } | undefined;
      } catch (error) {
        throw new Error(`The YAML block at line ${line} does not parse`, {
          cause: error,
        });
      }
    });

    // Assert
    expect(blocks.length).toBeGreaterThan(0);
    const engines = configs
      .filter((config) => config?.meta?.engine !== undefined)
      .map((config) => config?.meta?.engine);
    expect(engines.length).toBeGreaterThanOrEqual(6);
    expect(engines.every((engine) => engine === TARGET_ENGINE)).toBe(true);
  });
});

describe('renderFootprintReference', () => {
  const commit = 'a'.repeat(40);
  const render = async (
    params: Record<string, unknown>,
    source = '// Description:\n//   A part.\n'
  ) =>
    renderFootprintReference({
      commit,
      ceoloide: [{ name: 'ceoloide/part', params, source }],
      builtIn: ['mx', 'diode'],
      infusedKim: ['infused-kim/choc'],
    });
  // The cells of the table row of a param, without the padding that aligns
  // the columns. A cell ends at a pipe that no backslash escapes.
  const cellsOf = (output: string, param: string) =>
    output
      .split('\n')
      .map((line) =>
        line
          .split(/(?<!\\)\|/)
          .slice(1, -1)
          .map((cell) => cell.trim())
      )
      .find((cells) => cells[0] === `\`${param}\``);

  it('starts with the reference heading and ends with a newline', async () => {
    // Act
    const output = await render({});

    // Assert
    expect(output.startsWith(`${REFERENCE_HEADING}\n`)).toBe(true);
    expect(output.endsWith('\n')).toBe(true);
    expect(output.endsWith('\n\n')).toBe(false);
  });

  it('gives each footprint of @ceoloide a heading and a link to its file at the pinned commit', async () => {
    // Act
    const output = await render({});

    // Assert
    expect(output).toContain('\n### ceoloide/part\n');
    expect(output).toContain(
      `https://github.com/ceoloide/ergogen-footprints/blob/${commit}/part.js`
    );
  });

  it.each([
    ['a string', 'F', 'string', '`F`'],
    ['an empty string', '', 'string', "`''`"],
    ['a number', 0.8, 'number', '`0.8`'],
    ['a string that holds a number', '2.2', 'number', '`2.2`'],
    ['a boolean', false, 'boolean', '`false`'],
    ['an array', [0, 0, 0], 'array', '`[0, 0, 0]`'],
    ['an object', { a: 1 }, 'object', '`{a: 1}`'],
    ['an expanded net', { type: 'net', value: 'GND' }, 'net', '`GND`'],
    ['an expanded number', { type: 'number', value: 1.2 }, 'number', '`1.2`'],
    ['undefined', undefined, 'net', 'required'],
    [
      'an expanded net without a value',
      { type: 'net', value: undefined },
      'net',
      'required',
    ],
  ])(
    'types a default of %s the way the engine reads it',
    async (_label, definition, type, shown) => {
      // Act
      const output = await render({ param: definition });

      // Assert
      expect(cellsOf(output, 'param')).toEqual(['`param`', type, shown]);
    }
  );

  it('lists every param in the order the footprint declares them', async () => {
    // Act
    const output = await render({
      side: 'F',
      from: undefined,
      reversible: false,
    });

    // Assert
    const params = output
      .split('\n')
      .filter((line) => line.startsWith('| `'))
      .map((line) => line.split('`')[1]);
    expect(params).toEqual(['side', 'from', 'reversible']);
  });

  it('escapes a pipe in a default, which would end the table cell', async () => {
    // Act
    const output = await render({ route: 'a|b' });

    // Assert
    expect(cellsOf(output, 'route')).toEqual(['`route`', 'string', '`a\\|b`']);
  });

  it('formats the reference the way Prettier formats public/llms-full.txt', async () => {
    // Act
    const output = await render({
      side: 'F',
      from: undefined,
      route: 'a|b',
      battery_connector_3dmodel_xyz_rotation: [0, 0, 0],
    });

    // Assert
    expect(await isFormatted(output)).toBe(true);
  });

  it('quotes the header comment of a line-comment footprint from Description: on', async () => {
    // Arrange
    const source = [
      '// Copyright (c) 2023',
      '//',
      '// Description:',
      '//   Does one thing.  ',
      '//',
      '// Params:',
      '//    side: default is F',
      '//',
      'module.exports = {}',
    ].join('\n');

    // Act
    const output = await render({}, source);

    // Assert
    expect(output).toContain(
      [
        '```text',
        'Description:',
        '  Does one thing.',
        '',
        'Params:',
        '   side: default is F',
        '```',
      ].join('\n')
    );
    expect(output).not.toContain('Copyright');
    expect(output).not.toMatch(/^\s*\/\//m);
  });

  it('quotes the header comment of a block-comment footprint and fences code in it safely', async () => {
    // Arrange
    const source = [
      '/*',
      'Copyright (c) 2023',
      '',
      'Description:',
      '  Shows arrows.',
      '',
      '  ```js',
      '  settings: {}',
      '  ```',
      '*/',
      'module.exports = {}',
    ].join('\n');

    // Act
    const output = await render({}, source);

    // Assert
    expect(output).toContain(
      [
        '````text',
        'Description:',
        '  Shows arrows.',
        '',
        '  ```js',
        '  settings: {}',
        '  ```',
        '````',
      ].join('\n')
    );
    expect(output).not.toContain('*/');
  });

  it('fails when a header comment has no Description: line', async () => {
    // Act / Assert
    await expect(
      render({}, '// Copyright\nmodule.exports = {}')
    ).rejects.toThrow(/ceoloide\/part.*Description:/);
  });

  it('lists the built-in and @infused-kim footprints by name only', async () => {
    // Act
    const output = await render({});

    // Assert
    expect(output).toContain('- `mx`\n- `diode`\n');
    expect(output).toContain('- `infused-kim/choc`\n');
    expect(output).not.toContain('### mx');
    expect(output).not.toContain('### infused-kim/choc');
  });
});

describe('withFootprintReference', () => {
  const reference = `${REFERENCE_HEADING}\n\nNew reference.\n`;

  it('replaces only the text from the reference heading to the end', () => {
    // Arrange
    const document = `# Title\n\nKept.\n\n${REFERENCE_HEADING}\n\nOld reference.\n`;

    // Act
    const updated = withFootprintReference(document, reference);

    // Assert
    expect(updated).toBe(`# Title\n\nKept.\n\n${reference}`);
    expect(withFootprintReference(updated, reference)).toBe(updated);
  });

  it('fails when the document has no reference heading', () => {
    // Act / Assert
    expect(() => withFootprintReference('# Title\n', reference)).toThrow(
      REFERENCE_HEADING
    );
  });
});

describe('pnpm generate-llms', () => {
  let directory: string;
  const run = (file: string) =>
    spawnSync(process.execPath, [script, file], {
      cwd: root,
      encoding: 'utf8',
    });

  beforeEach(() => {
    directory = mkdtempSync(join(tmpdir(), 'generate-llms-'));
  });

  afterEach(() => {
    rmSync(directory, { recursive: true, force: true });
  });

  it('rewrites the reference of a file, keeps the text above it, and changes nothing on a second run', async () => {
    // Arrange
    const file = join(directory, 'llms-full.txt');
    writeFileSync(file, `# Title\n\nKept.\n\n${REFERENCE_HEADING}\n\nStale.\n`);

    // Act
    const first = run(file);
    const once = readFileSync(file, 'utf8');
    const second = run(file);

    // Assert
    expect(first.status, first.stderr).toBe(0);
    expect(once.startsWith(`# Title\n\nKept.\n\n${REFERENCE_HEADING}\n`)).toBe(
      true
    );
    expect(once).not.toContain('Stale.');
    expect(once).toContain('\n### ceoloide/switch_mx\n');
    expect(await isFormatted(once)).toBe(true);
    expect(second.status, second.stderr).toBe(0);
    expect(readFileSync(file, 'utf8')).toBe(once);
  });

  it('fails without changing a file that has no reference heading', () => {
    // Arrange
    const file = join(directory, 'llms-full.txt');
    writeFileSync(file, '# Title\n');

    // Act
    const result = run(file);

    // Assert
    expect(result.status).toBe(1);
    expect(result.stderr).toContain(REFERENCE_HEADING);
    expect(readFileSync(file, 'utf8')).toBe('# Title\n');
  });
});
