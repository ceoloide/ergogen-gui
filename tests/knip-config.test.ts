// @vitest-environment node
import { spawnSync } from 'node:child_process';
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

/**
 * Runs the real Knip with the repository's knip.jsonc against a small
 * temporary project.
 */

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const knipFolder = join(projectRoot, 'node_modules/knip');

// Each test starts Node with Knip, which is slow on a busy machine.
const processTimeout = 60_000;

let workspace: string;

const write = (path: string, content: string) => {
  mkdirSync(dirname(join(workspace, path)), { recursive: true });
  writeFileSync(join(workspace, path), content);
};

beforeEach(() => {
  workspace = mkdtempSync(join(tmpdir(), 'knip-config-'));
  copyFileSync(join(projectRoot, 'knip.jsonc'), join(workspace, 'knip.jsonc'));
  write('package.json', JSON.stringify({ name: 'fixture', type: 'module' }));
  // knip.jsonc makes each test file an entry.
  write('src/app.test.ts', "import { a } from './a';\n\na();\n");
});

afterEach(() => {
  rmSync(workspace, { recursive: true, force: true });
});

const knip = () => {
  const result = spawnSync(
    process.execPath,
    [join(knipFolder, 'bin/knip.js'), '--reporter', 'compact'],
    { cwd: workspace, env: { PATH: process.env.PATH }, encoding: 'utf8' }
  );
  return { status: result.status, output: result.stdout + result.stderr };
};

describe('knip.jsonc', () => {
  it(
    'fails for a cycle of static imports',
    () => {
      // Arrange
      write(
        'src/a.ts',
        "import { b } from './b';\n\nexport const a = () => b();\n"
      );
      write(
        'src/b.ts',
        "import { a } from './a';\n\nexport const b = (): unknown => a;\n"
      );

      // Act
      const { status, output } = knip();

      // Assert
      expect(output).toContain('Circular dependencies (1)');
      expect(output).toContain('src/a.ts → src/b.ts');
      expect(status).toBe(1);
    },
    processTimeout
  );

  it(
    'fails for a cycle that a dynamic import closes',
    () => {
      // Arrange
      write(
        'src/a.ts',
        "export const a = async () => (await import('./b')).b();\n"
      );
      write(
        'src/b.ts',
        "import { a } from './a';\n\nexport const b = (): unknown => a;\n"
      );

      // Act
      const { status, output } = knip();

      // Assert
      expect(output).toContain('Circular dependencies (1)');
      expect(output).toContain('src/a.ts → src/b.ts');
      expect(status).toBe(1);
    },
    processTimeout
  );

  it(
    'passes for a cycle that only a type import closes',
    () => {
      // Arrange
      write(
        'src/a.ts',
        "import { b } from './b';\n\nexport type A = string;\nexport const a = () => b('');\n"
      );
      write(
        'src/b.ts',
        "import type { A } from './a';\n\nexport const b = (value: A) => value;\n"
      );

      // Act
      const { status, output } = knip();

      // Assert
      expect(output).not.toContain('Circular dependencies');
      expect(status).toBe(0);
    },
    processTimeout
  );

  it(
    'still reports unused files, exports, and dependencies',
    () => {
      // Arrange
      write(
        'package.json',
        JSON.stringify({
          name: 'fixture',
          type: 'module',
          dependencies: { 'unused-dependency': '1.0.0' },
        })
      );
      write(
        'src/a.ts',
        'export const a = () => 1;\nexport const unusedExport = 2;\n'
      );
      write('src/unusedFile.ts', 'export {};\n');

      // Act
      const { status, output } = knip();

      // Assert
      expect(output).toContain('src/unusedFile.ts');
      expect(output).toContain('unusedExport');
      expect(output).toContain('unused-dependency');
      expect(status).toBe(1);
    },
    processTimeout
  );

  // "include" turns off each type that it does not name, also a type that a
  // later version of Knip adds.
  it('includes cycles and every issue type that Knip reports by default', () => {
    // Arrange
    const schema = JSON.parse(
      readFileSync(join(knipFolder, 'schema.json'), 'utf8')
    ) as { definitions: { issueTypes: { items: { enum: string[] } } } };
    const offByDefault = ['nsExports', 'nsTypes'];

    // Act
    const { config } = ts.parseConfigFileTextToJson(
      'knip.jsonc',
      readFileSync(join(projectRoot, 'knip.jsonc'), 'utf8')
    ) as { config: { include: string[] } };

    // Assert
    expect([...config.include].sort()).toEqual(
      schema.definitions.issueTypes.items.enum
        .filter((type) => !offByDefault.includes(type))
        .sort()
    );
  });
});
