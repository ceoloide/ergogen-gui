// Prepares a new Git worktree for work:
//
//   node scripts/ci/setup-worktree.mts
//
// T3 Code runs it when it creates a worktree, as t3.json says. It needs only
// Node.js and pnpm, because a new worktree has no node_modules:
//
// - It links .env to the one of the project checkout, which T3 Code names in
//   T3CODE_PROJECT_ROOT, when that file exists and the worktree has no .env.
// - It warns when the pnpm store is on another filesystem than the worktree.
// - It runs `pnpm install --frozen-lockfile`.
//
// Files in .t3/, which Git ignores, tell other processes how far it is:
// setup-running holds its PID while it runs. Then setup-done or setup-failed
// takes its place, and setup-failed holds the reason. SIGKILL is the one end
// that leaves setup-running behind, with the PID of a process that is gone.
//
// It exits with 1 when a step fails, and with 128 plus the number of the
// signal when SIGINT, SIGTERM or SIGHUP stops it.
import { execFile, spawn, type ChildProcess } from 'node:child_process';
import { once } from 'node:events';
import {
  existsSync,
  lstatSync,
  mkdirSync,
  rmSync,
  statSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { constants } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const root = fileURLToPath(new URL('../..', import.meta.url));

const marker = (state: 'running' | 'done' | 'failed') =>
  join(root, '.t3', `setup-${state}`);

const print = (message: string) =>
  process.stdout.write(`[setup-worktree] ${message}\n`);

/** Replaces setup-running with the marker of the result, and exits. */
function finish(exitCode: number, message: string): never {
  print(message);
  try {
    writeFileSync(marker(exitCode === 0 ? 'done' : 'failed'), `${message}\n`);
  } finally {
    rmSync(marker('running'), { force: true });
  }
  process.exit(exitCode);
}

function linkEnvironmentFile(projectRoot: string | undefined) {
  if (!projectRoot) return;
  const source = resolve(projectRoot, '.env');
  const target = join(root, '.env');
  // When both are the same folder, an existing source is an existing target.
  // lstat also finds a link whose target is missing.
  if (!existsSync(source) || lstatSync(target, { throwIfNoEntry: false })) {
    return;
  }
  symlinkSync(source, target);
  print(`Linked .env to ${source}.`);
}

/** The filesystem of the path, or of its closest parent folder that exists. */
const deviceOf = (path: string): number =>
  statSync(path, { throwIfNoEntry: false })?.dev ?? deviceOf(dirname(path));

async function warnAboutStore() {
  try {
    const { stdout } = await promisify(execFile)('pnpm', ['store', 'path'], {
      cwd: root,
    });
    const store = stdout.trim();
    if (deviceOf(store) === deviceOf(root)) return;
    print(
      `Warning: the pnpm store ${store} is on another filesystem than this worktree. pnpm cannot link its packages from there and copies them, which takes more time and disk space.`
    );
  } catch {
    // Only the warning needs the store. The install reports a broken pnpm.
  }
}

let install: ChildProcess | undefined;

async function installDependencies() {
  // A process group of its own lets a signal end every process of the install.
  install = spawn('pnpm', ['install', '--frozen-lockfile'], {
    cwd: root,
    detached: true,
    stdio: ['ignore', 'inherit', 'inherit'],
  });
  const [code, signal] = (await once(install, 'exit')) as [
    number | null,
    NodeJS.Signals | null,
  ];
  if (code !== 0) {
    throw new Error(
      `pnpm install ended with ${signal ?? `exit code ${code}`}.`
    );
  }
}

mkdirSync(join(root, '.t3'), { recursive: true });
for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP'] as const) {
  process.once(signal, () => {
    try {
      if (install?.pid !== undefined) process.kill(-install.pid, 'SIGTERM');
    } catch {
      // The install has already ended.
    }
    finish(128 + constants.signals[signal], `${signal} stopped the setup.`);
  });
}
rmSync(marker('done'), { force: true });
rmSync(marker('failed'), { force: true });
writeFileSync(marker('running'), `${process.pid}\n`);
try {
  linkEnvironmentFile(process.env.T3CODE_PROJECT_ROOT);
  await warnAboutStore();
  await installDependencies();
} catch (error) {
  finish(1, `The setup failed: ${(error as Error).message}`);
}
finish(0, 'The worktree is ready.');
