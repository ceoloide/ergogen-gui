import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect } from 'vitest';

/**
 * The tests of the declaration check run it against a small temporary Git
 * project. Its node_modules folder holds a synthetic dependency whose
 * declarations have type errors, so the repository's own dependencies are never
 * touched. Git runs with a temporary HOME and without the environment of a
 * surrounding Git hook.
 */

export const projectRoot = resolve(
  dirname(fileURLToPath(import.meta.url)),
  '..'
);
export const checkScript = join(
  projectRoot,
  'scripts/ci/check-declarations.mts'
);

// Each test starts Node with the TypeScript compiler several times.
export const processTimeout = 60_000;

// Creates the temporary project. The caller removes its folder.
export const createProject = () => {
  const workspace = mkdtempSync(join(tmpdir(), 'declaration-check-'));
  const home = join(workspace, '.home');
  mkdirSync(home);
  const environment: NodeJS.ProcessEnv = {
    PATH: process.env.PATH,
    HOME: home,
    LANG: 'C',
    GIT_CONFIG_NOSYSTEM: '1',
    GIT_CONFIG_GLOBAL: join(home, '.gitconfig'),
  };
  const write = (path: string, content: string) => {
    mkdirSync(dirname(join(workspace, path)), { recursive: true });
    writeFileSync(join(workspace, path), content);
  };
  const git = spawnSync('git', ['init', '-q'], {
    cwd: workspace,
    env: environment,
  });
  expect(git.status).toBe(0);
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
  return { workspace, environment, write };
};
export type Project = ReturnType<typeof createProject>;
