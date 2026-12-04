// Runs ShellCheck on the shell scripts of the repository: each file whose name
// ends in .sh, in any folder, and each Git hook in .husky/, such as
// .husky/pre-commit.
//
//   node scripts/ci/lint-shell.mts [file ...]
//
// Without arguments, as `pnpm lint:shell` runs it, it checks each shell script
// that Git lists, tracked or untracked and not ignored, so it skips folders
// that .gitignore lists, such as node_modules and .tools. lint-staged runs it
// on the staged files, and it checks the shell scripts among them. Both choose
// the files with `isShellScript`, so they check the same files.
//
// It passes when no file is a shell script, and otherwise exits with the
// status of ShellCheck.
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('../..', import.meta.url));

/**
 * Whether ShellCheck checks the file, given its path from the root of the
 * repository with forward slashes.
 */
export const isShellScript = (path: string) =>
  path.endsWith('.sh') || /^\.husky\/[a-z-]+$/.test(path);

function main(args: readonly string[]): number {
  const files =
    args.length > 0
      ? args.map((file) => relative(root, resolve(file)))
      : execFileSync(
          'git',
          ['ls-files', '-z', '--cached', '--others', '--exclude-standard'],
          { cwd: root, encoding: 'utf8' }
        )
          .split('\0')
          .filter((file) => file !== '');
  // Git also lists a tracked file that was deleted and not yet staged.
  const scripts = files.filter(
    (file) => isShellScript(file) && existsSync(join(root, file))
  );
  if (scripts.length === 0) return 0;

  const shellCheck = spawnSync('shellcheck', scripts, {
    cwd: root,
    stdio: 'inherit',
  });
  if (shellCheck.error) throw shellCheck.error;
  return shellCheck.status ?? 1;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  process.exitCode = main(process.argv.slice(2));
}
