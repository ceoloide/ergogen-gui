// @vitest-environment node
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import {
  cpSync,
  existsSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  realpathSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { constants, tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const projectRoot = resolve(import.meta.dirname, '..');
const script = 'scripts/ci/setup-worktree.mts';

let directory: string;
let worktree: string;
let projectCheckout: string;

const inWorktree = (path: string) => join(worktree, path);
const read = (path: string) => readFileSync(inWorktree(path), 'utf8');
const markers = () => readdirSync(inWorktree('.t3')).sort();

/** Puts a `pnpm` on the PATH that runs these shell commands and no install. */
function fakePnpm({
  install = '',
  storePath = 'echo "$PWD/store"',
}: { install?: string; storePath?: string } = {}) {
  writeFileSync(
    join(directory, 'bin/pnpm'),
    [
      '#!/bin/sh',
      'case "$*" in',
      `  "store path") ${storePath} ;;`,
      '  "install --frozen-lockfile")',
      '    cp .t3/setup-running seen-running',
      '    ls .t3 > seen-markers',
      `    ${install}`,
      '    ;;',
      '  *) echo "unexpected: pnpm $*" >&2; exit 64 ;;',
      'esac',
      '',
    ].join('\n'),
    { mode: 0o755 }
  );
}

/** Starts the copy of the script in the worktree, with only this environment. */
function startSetup(environment: NodeJS.ProcessEnv = {}) {
  const child = spawn(process.execPath, [script], {
    cwd: worktree,
    env: { PATH: `${join(directory, 'bin')}:/usr/bin:/bin`, ...environment },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let output = '';
  child.stdout.on('data', (chunk: Buffer) => (output += chunk.toString()));
  child.stderr.on('data', (chunk: Buffer) => (output += chunk.toString()));
  const ended = once(child, 'close').then(([code]) => ({
    code: code as number | null,
    output,
    pid: child.pid,
  }));
  return { child, ended };
}

const setup = (environment?: NodeJS.ProcessEnv) =>
  startSetup(environment).ended;

const isRunning = (pid: number) => {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
};

beforeEach(() => {
  directory = realpathSync(mkdtempSync(join(tmpdir(), 'setup-worktree-')));
  worktree = join(directory, 'worktree');
  projectCheckout = join(directory, 'project');
  for (const folder of ['bin', 'worktree', 'project']) {
    mkdirSync(join(directory, folder));
  }
  cpSync(join(projectRoot, script), inWorktree(script));
  fakePnpm();
});

afterEach(() => {
  rmSync(directory, { recursive: true, force: true });
});

describe('the lifecycle markers', () => {
  it('hold the PID during the install and setup-done after it', async () => {
    // Act
    const { code, pid } = await setup();

    // Assert
    expect(code).toBe(0);
    expect(read('seen-running').trim()).toBe(String(pid));
    expect(markers()).toEqual(['setup-done']);
  });

  it('end with setup-failed when the install fails', async () => {
    // Arrange
    fakePnpm({ install: 'exit 3' });

    // Act
    const { code } = await setup();

    // Assert
    expect(code).toBe(1);
    expect(markers()).toEqual(['setup-failed']);
    expect(read('.t3/setup-failed')).toContain('exit code 3');
  });

  it('end with setup-failed when pnpm is missing', async () => {
    // Arrange
    const emptyPath = join(directory, 'empty');

    // Act
    const { code } = await setup({ PATH: emptyPath });

    // Assert
    expect(code).toBe(1);
    expect(markers()).toEqual(['setup-failed']);
    expect(read('.t3/setup-failed')).toContain('ENOENT');
  });

  it('of an earlier run are gone when the next install starts', async () => {
    // Arrange
    fakePnpm({ install: 'exit 3' });
    await setup();
    fakePnpm();

    // Act
    const { code } = await setup();

    // Assert
    expect(code).toBe(0);
    expect(read('seen-markers').trim()).toBe('setup-running');
    expect(markers()).toEqual(['setup-done']);
  });

  it.each(['SIGINT', 'SIGTERM', 'SIGHUP'] as const)(
    'end with setup-failed and no install process on %s',
    async (signal) => {
      // Arrange: the install waits for a process of its own.
      fakePnpm({
        install: 'sleep 60 & echo $! > pid.tmp; mv pid.tmp pid; wait',
      });
      const { child, ended } = startSetup();
      await vi.waitFor(() => expect(existsSync(inWorktree('pid'))).toBe(true), {
        timeout: 4000,
      });

      // Act
      child.kill(signal);
      const { code } = await ended;

      // Assert
      expect(code).toBe(128 + constants.signals[signal]);
      expect(markers()).toEqual(['setup-failed']);
      expect(read('.t3/setup-failed')).toContain(signal);
      await vi.waitFor(
        () => expect(isRunning(Number(read('pid')))).toBe(false),
        { timeout: 4000 }
      );
    }
  );
});

describe('the pnpm store', () => {
  it('on another filesystem gives a warning and does not fail', async () => {
    // Arrange: /dev is a filesystem of its own on Linux and macOS. pnpm also
    // prints the path of a store that it has not created yet.
    fakePnpm({ storePath: 'echo /dev/missing/store' });

    // Act
    const { code, output } = await setup();

    // Assert
    expect(code).toBe(0);
    expect(output).toContain('Warning: the pnpm store /dev/missing/store');
    expect(markers()).toEqual(['setup-done']);
  });

  it('on the same filesystem gives no warning', async () => {
    // Act
    const { code, output } = await setup();

    // Assert
    expect(code).toBe(0);
    expect(output).not.toContain('Warning');
  });

  it('does not fail the setup when pnpm cannot name it', async () => {
    // Arrange
    fakePnpm({ storePath: 'exit 1' });

    // Act
    const { code } = await setup();

    // Assert
    expect(code).toBe(0);
    expect(markers()).toEqual(['setup-done']);
  });
});

describe('the .env link', () => {
  it('points to the .env of the project checkout', async () => {
    // Arrange
    writeFileSync(join(projectCheckout, '.env'), 'FROM=project\n');

    // Act
    const { code } = await setup({ T3CODE_PROJECT_ROOT: projectCheckout });

    // Assert
    expect(code).toBe(0);
    expect(lstatSync(inWorktree('.env')).isSymbolicLink()).toBe(true);
    expect(realpathSync(inWorktree('.env'))).toBe(
      join(projectCheckout, '.env')
    );
  });

  it('does not replace the .env of the worktree', async () => {
    // Arrange
    writeFileSync(join(projectCheckout, '.env'), 'FROM=project\n');
    writeFileSync(inWorktree('.env'), 'FROM=worktree\n');

    // Act
    const { code } = await setup({ T3CODE_PROJECT_ROOT: projectCheckout });

    // Assert
    expect(code).toBe(0);
    expect(lstatSync(inWorktree('.env')).isFile()).toBe(true);
    expect(read('.env')).toBe('FROM=worktree\n');
  });

  it.each([
    ['the project checkout has no .env', () => projectCheckout],
    ['the project checkout is the worktree', () => worktree],
    ['T3CODE_PROJECT_ROOT is empty', () => ''],
  ])('is not made when %s', async (_case, projectPath) => {
    // Act
    const { code } = await setup({ T3CODE_PROJECT_ROOT: projectPath() });

    // Assert
    expect(code).toBe(0);
    expect(lstatSync(inWorktree('.env'), { throwIfNoEntry: false })).toBe(
      undefined
    );
  });

  it('leaves the .env alone when the project checkout is the worktree', async () => {
    // Arrange
    writeFileSync(inWorktree('.env'), 'FROM=worktree\n');

    // Act
    const { code } = await setup({ T3CODE_PROJECT_ROOT: worktree });

    // Assert
    expect(code).toBe(0);
    expect(lstatSync(inWorktree('.env')).isFile()).toBe(true);
    expect(read('.env')).toBe('FROM=worktree\n');
  });
});

describe('t3.json', () => {
  it('sets up each new worktree before work starts, and offers the dev server', () => {
    // Act
    const project = JSON.parse(
      readFileSync(join(projectRoot, 't3.json'), 'utf8')
    ) as unknown;

    // Assert
    expect(project).toEqual({
      scripts: [
        {
          id: 'dev',
          name: 'Dev',
          command: 'pnpm dev',
          icon: 'play',
          runOnWorktreeCreate: false,
        },
        {
          id: 'setup-worktree',
          name: 'Setup Worktree',
          command: `node ${script}`,
          icon: 'configure',
          runOnWorktreeCreate: true,
          async: false,
        },
      ],
    });
  });
});
