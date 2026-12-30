// @vitest-environment node
import { execFile } from 'node:child_process';
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import {
  checkScript,
  createProject,
  processTimeout,
  projectRoot,
  type Project,
} from './declaration-check-project';

// These tests start more processes, so they run at the same time, each with a
// project of its own.
//
// They are apart from tests/declaration-check.test.ts so that CI can run both
// files in different shards. Vitest picks the shard from a hash of the path, so a
// new name can move this file.
describe.concurrent(
  'pnpm typecheck:declarations --incremental',
  { timeout: processTimeout },
  () => {
    const staleReport = 'stale stored result\n';

    // The project holds a copy of the check, so a test can change it.
    const createIncrementalProject = (
      onTestFinished: (cleanup: () => void) => void
    ) => {
      const project = createProject();
      const { workspace, environment, write } = project;
      onTestFinished(() => rmSync(workspace, { recursive: true, force: true }));
      const script = join(workspace, 'scripts/check.mts');
      mkdirSync(dirname(script));
      copyFileSync(checkScript, script);
      symlinkSync(
        join(projectRoot, 'node_modules/typescript'),
        join(workspace, 'node_modules/typescript')
      );
      writeDependency(project, 'string');
      write('types/own.d.ts', augmentation('size: number'));

      const store = join(
        workspace,
        'node_modules/.cache/check-declarations/tsconfig.json.json'
      );
      return {
        ...project,
        store,
        check: (options: string[] = [], env: NodeJS.ProcessEnv = {}) =>
          new Promise<{ status: number | null; output: string }>((done) => {
            const child = execFile(
              process.execPath,
              [script, ...options, 'tsconfig.json'],
              { cwd: workspace, env: { ...environment, ...env } },
              (_error, stdout, stderr) =>
                done({ status: child.exitCode, output: stdout + stderr })
            );
          }),
        // Replaces the report in the stored result, so output that comes from
        // the stored result differs from the output of a check.
        markStoredResult: () => {
          const stored = JSON.parse(readFileSync(store, 'utf8')) as {
            result: { report: string };
          };
          stored.result.report = staleReport;
          writeFileSync(store, JSON.stringify(stored));
        },
      };
    };

    const edit = (
      { workspace }: Project,
      path: string,
      from: string,
      to: string
    ) => {
      const file = join(workspace, path);
      const content = readFileSync(file, 'utf8');
      expect(content).toContain(from);
      writeFileSync(file, content.replace(from, to));
    };

    // An own declaration file adds a member to `Settings` of the dependency.
    // TypeScript reports a member that does not fit `Base` in the dependency.
    const writeDependency = ({ write }: Project, level: string) =>
      write(
        'node_modules/fake-dependency/index.d.ts',
        `export interface Base { level: ${level} }\n` +
          'export interface Settings extends Base {}\n'
      );
    const augmentation = (member: string) =>
      "import 'fake-dependency';\n" +
      `declare module 'fake-dependency' { interface Settings { ${member} } }\n`;
    const writeImportingDeclaration = ({ write }: Project) =>
      write(
        'types/own.d.ts',
        "import type { Size } from '../source/size';\n" +
          'export interface Large { size: Size }\n'
      );

    it.for([
      { result: 'a pass', member: 'size: number', status: 0 },
      { result: 'errors', member: 'level: number', status: 1 },
    ])(
      'repeats $result when nothing changed',
      async ({ member, status }, { onTestFinished }) => {
        // Arrange
        const project = createIncrementalProject(onTestFinished);
        project.write('types/own.d.ts', augmentation(member));
        const uncached = await project.check();
        expect(uncached.status).toBe(status);

        // Act
        const cold = await project.check(['--incremental']);
        const warm = await project.check(['--incremental']);
        project.markStoredResult();
        const marked = await project.check(['--incremental']);

        // Assert: the marked report shows that a warm run uses the stored result.
        expect(cold).toEqual(uncached);
        expect(warm).toEqual(uncached);
        expect(marked.output).toContain(staleReport);
      }
    );

    interface Change {
      change: string;
      prepare?: (project: Project) => void;
      apply: (project: Project) => void;
      // The result of a check after the change.
      status: number;
      output: string;
    }
    const passed = 'tsconfig.json: types/own.d.ts\n';

    it.for<Change>([
      {
        // The incremental programs of TypeScript miss this error, because the
        // dependency that they would report it in did not change.
        change: 'an edit of an own declaration file',
        apply: ({ write }) =>
          write('types/own.d.ts', augmentation('level: number')),
        status: 1,
        output:
          "node_modules/fake-dependency/index.d.ts(2,18): error TS2430: Interface 'Settings' incorrectly extends interface 'Base'.",
      },
      {
        change: 'an edit of a module that a declaration file imports',
        prepare: (project) => {
          project.write('source/size.ts', 'export type Size = number;\n');
          writeImportingDeclaration(project);
        },
        apply: ({ write }) =>
          write('source/size.ts', 'export type Width = number;\n'),
        status: 1,
        output: 'types/own.d.ts(1,15): error TS2305',
      },
      {
        change: 'an added declaration file',
        apply: ({ write }) =>
          write('types/added.d.ts', 'declare const added: string = "";\n'),
        status: 1,
        output: 'types/added.d.ts(1,31): error TS1039',
      },
      {
        // The project does not include the folder of the added file, which
        // takes the place of the file that the import found before.
        change: 'an added file that an import finds first',
        prepare: (project) => {
          project.write('source/size.d.ts', 'export type Size = number;\n');
          writeImportingDeclaration(project);
        },
        apply: ({ write }) =>
          write('source/size.ts', 'export type Width = number;\n'),
        status: 1,
        output: 'types/own.d.ts(1,15): error TS2305',
      },
      {
        change: 'an added declaration file outside the project',
        apply: ({ write }) =>
          write('other/stray.d.ts', 'declare const stray: string;\n'),
        status: 1,
        output: 'other/stray.d.ts: not part of any checked project',
      },
      {
        change: 'a deleted declaration file',
        prepare: ({ write }) =>
          write('types/broken.d.ts', 'declare const broken: string = "";\n'),
        apply: ({ workspace }) => rmSync(join(workspace, 'types/broken.d.ts')),
        status: 0,
        output: passed,
      },
      {
        change: 'a changed dependency',
        prepare: ({ write }) =>
          write('types/own.d.ts', augmentation('level: number')),
        apply: (project) => writeDependency(project, 'number'),
        status: 0,
        output: passed,
      },
      {
        change: 'a changed lockfile',
        apply: ({ write }) =>
          write('pnpm-lock.yaml', "lockfileVersion: '9.0'\n"),
        status: 0,
        output: passed,
      },
      {
        change: 'a changed tsconfig',
        prepare: ({ write }) =>
          write('types/own.d.ts', 'declare function untyped(value);\n'),
        apply: (project) =>
          edit(project, 'tsconfig.json', '"strict":true', '"strict":false'),
        status: 0,
        output: passed,
      },
      {
        change: 'a changed check script',
        prepare: ({ write }) =>
          write('types/own.d.ts', augmentation('level: number')),
        apply: (project) =>
          edit(
            project,
            'scripts/check.mts',
            ': own declaration of',
            ': changed label of'
          ),
        status: 1,
        output: "changed label of 'Settings'",
      },
    ])(
      'checks again after $change',
      async ({ prepare, apply, status, output }, { onTestFinished }) => {
        // Arrange
        const project = createIncrementalProject(onTestFinished);
        prepare?.(project);
        await project.check(['--incremental']);
        project.markStoredResult();
        apply(project);
        const uncached = await project.check();
        expect(uncached.status).toBe(status);
        expect(uncached.output).toContain(output);

        // Act
        const cold = await project.check(['--incremental']);
        const warm = await project.check(['--incremental']);

        // Assert
        expect(cold).toEqual(uncached);
        expect(warm).toEqual(uncached);
      }
    );

    it('checks again when the stored result cannot be read', async ({
      onTestFinished,
    }) => {
      // Arrange
      const project = createIncrementalProject(onTestFinished);
      const uncached = await project.check();
      mkdirSync(dirname(project.store), { recursive: true });
      writeFileSync(project.store, '{"reads":');

      // Act
      const result = await project.check(['--incremental']);

      // Assert
      expect(result).toEqual(uncached);
    });

    it.for([
      { run: 'with CI=true', options: ['--incremental'], env: { CI: 'true' } },
      { run: 'without the option', options: [], env: {} },
    ])(
      'neither writes nor uses a stored result $run',
      async ({ options, env }, { onTestFinished }) => {
        // Arrange
        const project = createIncrementalProject(onTestFinished);

        // Act
        const first = await project.check(options, env);
        const storedByFirst = existsSync(project.store);
        const incremental = await project.check(['--incremental']);
        project.markStoredResult();
        const marked = readFileSync(project.store, 'utf8');
        const second = await project.check(options, env);

        // Assert
        expect(storedByFirst).toBe(false);
        expect(first).toEqual(incremental);
        expect(second).toEqual(incremental);
        expect(readFileSync(project.store, 'utf8')).toBe(marked);
      }
    );
  }
);
