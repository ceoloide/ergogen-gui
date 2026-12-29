// @vitest-environment node
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Runs the declaration check and the real TypeScript compiler against a small
 * temporary Git project. Its node_modules folder holds a synthetic dependency
 * whose declarations have type errors, so the repository's own dependencies
 * are never touched. Git runs with a temporary HOME and without the
 * environment of a surrounding Git hook.
 */

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const checkScript = join(projectRoot, 'scripts/ci/check-declarations.mts');
const tscScript = join(projectRoot, 'node_modules/typescript/bin/tsc');

// Each test starts Node with the TypeScript compiler several times.
const processTimeout = 60_000;

let workspace: string;
let environment: NodeJS.ProcessEnv;

const run = (command: string, args: string[]) => {
  const result = spawnSync(command, args, {
    cwd: workspace,
    env: environment,
    encoding: 'utf8',
  });
  return { status: result.status, output: result.stdout + result.stderr };
};
const check = (...projects: string[]) =>
  run(process.execPath, [
    checkScript,
    ...(projects.length > 0 ? projects : ['tsconfig.json']),
  ]);
const tsc = (...args: string[]) =>
  run(process.execPath, [tscScript, '--project', 'tsconfig.json', ...args]);

const write = (path: string, content: string) => {
  mkdirSync(dirname(join(workspace, path)), { recursive: true });
  writeFileSync(join(workspace, path), content);
};

beforeEach(() => {
  workspace = mkdtempSync(join(tmpdir(), 'declaration-check-'));
  const home = join(workspace, '.home');
  mkdirSync(home);
  environment = {
    PATH: process.env.PATH,
    HOME: home,
    LANG: 'C',
    GIT_CONFIG_NOSYSTEM: '1',
    GIT_CONFIG_GLOBAL: join(home, '.gitconfig'),
  };
  expect(run('git', ['init', '-q']).status).toBe(0);
  write(
    'tsconfig.json',
    JSON.stringify({
      compilerOptions: {
        strict: true,
        skipLibCheck: true,
        noEmit: true,
        module: 'esnext',
        moduleResolution: 'bundler',
        lib: ['es2022'],
        types: [],
      },
      include: ['types'],
    })
  );
  write(
    'node_modules/fake-dependency/package.json',
    JSON.stringify({ name: 'fake-dependency', types: 'index.d.ts' })
  );
  write(
    'node_modules/fake-dependency/index.d.ts',
    'export declare const version: string = "1.0.0";\n' +
      'export interface Options { level: MissingLevel }\n' +
      'export interface Base { level: string }\n' +
      'export interface Broken extends Base { level: number }\n'
  );
  write(
    'types/own.d.ts',
    "import type { Options } from 'fake-dependency';\n" +
      'export interface Settings { options: Options }\n'
  );
});
afterEach(() => rmSync(workspace, { recursive: true, force: true }));

describe('pnpm typecheck:declarations', { timeout: processTimeout }, () => {
  it('passes valid own declarations and leaves dependency errors to their packages', () => {
    // Arrange: without skipLibCheck, tsc reports the dependency's errors.
    const strict = tsc('--skipLibCheck', 'false');
    expect(strict.status).not.toBe(0);
    expect(strict.output).toContain(
      'node_modules/fake-dependency/index.d.ts(1,40): error TS1039'
    );
    expect(strict.output).toContain("Cannot find name 'MissingLevel'");
    expect(strict.output).toContain(
      "node_modules/fake-dependency/index.d.ts(4,18): error TS2430: Interface 'Broken' incorrectly extends interface 'Base'."
    );

    // Act
    const result = check();

    // Assert
    expect(result.output).toBe('tsconfig.json: types/own.d.ts\n');
    expect(result.status).toBe(0);
  });

  it('fails on a semantic error in an own declaration that tsc skips', () => {
    // Arrange: an ambient initializer and a conflicting redeclaration.
    write(
      'types/own.d.ts',
      'declare const engine: string = "4.3.0";\n' +
        'interface Settings { level: string }\n' +
        'interface Settings { level: number }\n'
    );
    expect(tsc()).toEqual({ status: 0, output: '' });

    // Act
    const result = check();

    // Assert
    expect(result.status).toBe(1);
    expect(result.output).toContain(
      'types/own.d.ts(1,32): error TS1039: Initializers are not allowed in ambient contexts.'
    );
    expect(result.output).toContain('types/own.d.ts(3,22): error TS2717');
    expect(result.output).not.toContain('fake-dependency');
  });

  describe('conflict between an own declaration and a dependency', () => {
    // TypeScript reports a conflicting redeclaration on whichever declaration
    // comes later in the program, and points to the earlier one only in the
    // diagnostic's related information.
    const conflictingDependency = () => {
      write(
        'node_modules/fake-globals/package.json',
        JSON.stringify({ name: 'fake-globals', types: 'index.d.ts' })
      );
      write(
        'node_modules/fake-globals/index.d.ts',
        'interface Settings { level: string }\n'
      );
    };

    it('fails when the dependency declaration comes later', () => {
      // Arrange: the `types` option loads the dependency after the project's
      // own files, so TypeScript reports the error in the dependency.
      conflictingDependency();
      write(
        'tsconfig.json',
        JSON.stringify({
          compilerOptions: {
            strict: true,
            skipLibCheck: true,
            noEmit: true,
            lib: ['es2022'],
            types: ['fake-globals'],
          },
          include: ['types'],
        })
      );
      write('types/own.d.ts', 'interface Settings { level: number }\n');
      expect(tsc()).toEqual({ status: 0, output: '' });
      const strict = tsc('--skipLibCheck', 'false');
      expect(strict.output).toContain(
        'node_modules/fake-globals/index.d.ts(1,22): error TS2717'
      );

      // Act
      const result = check();

      // Assert
      expect(result.status).toBe(1);
      expect(result.output).toContain(
        'node_modules/fake-globals/index.d.ts(1,22): error TS2717'
      );
      expect(result.output).toContain(
        "types/own.d.ts(1,22): message TS6203: 'level' was also declared here."
      );
    });

    it('fails when the dependency declaration comes first', () => {
      // Arrange: a reference loads the dependency before the own file, so
      // TypeScript reports the error in the own file.
      conflictingDependency();
      write(
        'types/own.d.ts',
        '/// <reference types="fake-globals" />\n' +
          'interface Settings { level: number }\n'
      );
      expect(tsc()).toEqual({ status: 0, output: '' });

      // Act
      const result = check();

      // Assert
      expect(result.status).toBe(1);
      expect(result.output).toContain('types/own.d.ts(2,22): error TS2717');
    });
  });

  describe('own declaration that breaks a dependency interface it merges with', () => {
    // TypeScript reports an interface that no longer matches the interface it
    // extends on the first declaration of the merged interface, without
    // related information. When that is the dependency's declaration, only
    // the merged interface's own declaration ties the error to our file.
    const extendingDependency = () => {
      write(
        'node_modules/fake-globals/package.json',
        JSON.stringify({ name: 'fake-globals', types: 'index.d.ts' })
      );
      write(
        'node_modules/fake-globals/index.d.ts',
        'interface Base { level: string }\n' +
          'interface Settings extends Base {}\n'
      );
    };

    it('fails when the dependency declaration comes first', () => {
      // Arrange: a reference loads the dependency before the own file, so
      // TypeScript reports the error in the dependency.
      extendingDependency();
      write(
        'types/own.d.ts',
        '/// <reference types="fake-globals" />\n' +
          'interface Settings { level: number }\n'
      );
      expect(tsc()).toEqual({ status: 0, output: '' });
      const strict = tsc('--skipLibCheck', 'false');
      expect(strict.output).toContain(
        "node_modules/fake-globals/index.d.ts(2,11): error TS2430: Interface 'Settings' incorrectly extends interface 'Base'."
      );
      expect(strict.output).not.toContain('types/own.d.ts');

      // Act
      const result = check();

      // Assert
      expect(result.status).toBe(1);
      expect(result.output).toContain(
        'node_modules/fake-globals/index.d.ts(2,11): error TS2430'
      );
      expect(result.output).toContain(
        "types/own.d.ts(2,11): own declaration of 'Settings'"
      );
    });

    it('fails when the dependency declaration comes later', () => {
      // Arrange: the `types` option loads the dependency after the project's
      // own files, so TypeScript reports the error in the own file.
      extendingDependency();
      write(
        'tsconfig.json',
        JSON.stringify({
          compilerOptions: {
            strict: true,
            skipLibCheck: true,
            noEmit: true,
            lib: ['es2022'],
            types: ['fake-globals'],
          },
          include: ['types'],
        })
      );
      write('types/own.d.ts', 'interface Settings { level: number }\n');
      expect(tsc()).toEqual({ status: 0, output: '' });

      // Act
      const result = check();

      // Assert
      expect(result.status).toBe(1);
      expect(result.output).toContain('types/own.d.ts(1,11): error TS2430');
    });
  });

  it('fails when an own declaration file belongs to no checked project', () => {
    // Arrange: an untracked file outside the project's include.
    write('other/stray.d.ts', 'declare const stray: string;\n');

    // Act
    const result = check();

    // Assert
    expect(result.status).toBe(1);
    expect(result.output).toContain(
      'other/stray.d.ts: not part of any checked project (tsconfig.json)'
    );
  });

  describe('several projects', () => {
    const writeProject = (
      name: string,
      include: string[],
      lib: string[] = ['es2022']
    ) =>
      write(
        name,
        JSON.stringify({
          compilerOptions: {
            strict: true,
            skipLibCheck: true,
            noEmit: true,
            module: 'esnext',
            moduleResolution: 'bundler',
            lib,
            types: [],
          },
          include,
        })
      );

    it('passes when the projects cover every own declaration file together', () => {
      // Arrange: each project alone leaves a file of the other uncovered.
      writeProject('tsconfig.tooling.json', ['tooling', 'types/shared.d.ts']);
      write('types/shared.d.ts', 'declare const shared: string;\n');
      write('tooling/tool.d.ts', 'declare const tool: string;\n');
      expect(check('tsconfig.json').output).toContain(
        'tooling/tool.d.ts: not part of any checked project (tsconfig.json)'
      );
      expect(check('tsconfig.tooling.json').output).toContain(
        'types/own.d.ts: not part of any checked project (tsconfig.tooling.json)'
      );

      // Act
      const result = check('tsconfig.json', 'tsconfig.tooling.json');

      // Assert
      expect(result).toEqual({
        status: 0,
        output:
          'tsconfig.json: types/own.d.ts, types/shared.d.ts\n' +
          'tsconfig.tooling.json: tooling/tool.d.ts, types/shared.d.ts\n',
      });
    });

    it('reports a file that none of the projects covers once', () => {
      // Arrange
      writeProject('tsconfig.tooling.json', ['tooling']);
      write('tooling/tool.d.ts', 'declare const tool: string;\n');
      write('other/stray.d.ts', 'declare const stray: string;\n');

      // Act
      const result = check('tsconfig.json', 'tsconfig.tooling.json');

      // Assert
      expect(result).toEqual({
        status: 1,
        output:
          'tsconfig.json: types/own.d.ts\n' +
          'tsconfig.tooling.json: tooling/tool.d.ts\n' +
          'other/stray.d.ts: not part of any checked project (tsconfig.json, tsconfig.tooling.json)\n',
      });
    });

    it('prints the results in the order of the arguments', () => {
      // Arrange: the DOM library makes one project much slower than the other,
      // so in one of the two orders the second project finishes first.
      writeProject('slow.json', ['slow'], ['es2022', 'dom']);
      writeProject('fast.json', ['fast'], ['es5']);
      rmSync(join(workspace, 'types'), { recursive: true });
      write('slow/slow.d.ts', 'declare const slow: string = "";\n');
      write('fast/fast.d.ts', 'declare const fast: string = "";\n');
      const error = (path: string, column: number) =>
        `${path}(1,${column}): error TS1039: Initializers are not allowed in ambient contexts.\n`;
      const slowError = error('slow/slow.d.ts', 30);
      const fastError = error('fast/fast.d.ts', 30);

      // Act
      const slowFirst = check('slow.json', 'fast.json');
      const fastFirst = check('fast.json', 'slow.json');

      // Assert: `output` holds standard output, then standard error.
      expect(slowFirst).toEqual({
        status: 1,
        output:
          'slow.json: slow/slow.d.ts\nfast.json: fast/fast.d.ts\n' +
          slowError +
          fastError,
      });
      expect(fastFirst).toEqual({
        status: 1,
        output:
          'fast.json: fast/fast.d.ts\nslow.json: slow/slow.d.ts\n' +
          fastError +
          slowError,
      });
    });

    it('stops with status 2 and only the first error when projects cannot be read', () => {
      // Act
      const result = check('tsconfig.json', 'missing-b.json', 'missing-a.json');

      // Assert
      expect(result.status).toBe(2);
      expect(result.output).toContain('missing-b.json');
      expect(result.output).not.toContain('missing-a.json');
      expect(result.output).not.toContain('types/own.d.ts');
    });

    it('stops with status 2 when a worker ends without a result', () => {
      // Arrange: Node loads this module in each thread before the script.
      write(
        'stop-workers.cjs',
        "if (!require('node:worker_threads').isMainThread) process.exit(3);\n"
      );

      // Act
      const result = run(process.execPath, [
        '--require',
        join(workspace, 'stop-workers.cjs'),
        checkScript,
        'tsconfig.json',
      ]);

      // Assert
      expect(result).toEqual({
        status: 2,
        output:
          'The check of tsconfig.json stopped with exit code 3 before it reported a result.\n',
      });
    });
  });
});
