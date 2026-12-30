// Computes the version of the web app when Vite or Vitest loads its
// configuration, which defines it as `import.meta.env.VITE_GUI_VERSION`.
//
// The version starts from the `version` of package.json. Each commit since the
// newest one that changed that version raises the patch number by one when it
// changes the web app, as check-version.mts decides. Only the first parent of a
// commit counts, so the merge of a pull request is one change, whichever commits
// it holds. A version in the working tree that is not committed yet is used as
// it is.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { changesWebApp, parseVersion } from './check-version.mts';

const versionIn = (packageJson: string) =>
  (JSON.parse(packageJson) as { version?: unknown }).version;

/**
 * Counts the commits that changed the web app since the newest commit that
 * changed the version. Throws when the history does not reach that commit.
 */
function countAppCommits(root: string, version: unknown): number {
  const git = (...args: string[]) =>
    execFileSync('git', args, {
      cwd: root,
      encoding: 'utf8',
      maxBuffer: Infinity,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
  const versionAt = (commit: string) =>
    versionIn(git('show', `${commit}:package.json`));

  if (versionAt('HEAD') !== version) return 0;

  // With -z, a NUL ends each path and each commit. No path starts with a slash,
  // so the slash of the format marks where a commit starts.
  const log = git(
    'log',
    '--first-parent',
    '--diff-merges=first-parent',
    '--no-renames',
    '--name-only',
    '--no-show-signature',
    '-z',
    '--format=/%H %P'
  );
  let count = 0;
  for (const entry of `\0${log}`.split('\0/').slice(1)) {
    const [commit = '', ...lines] = entry.split('\0');
    const [, parent] = commit.split(' ');
    if (!parent) break;
    // Git writes a line break between the commit and its first path.
    const paths = lines.map((line) => line.replace(/^\n/, ''));
    if (paths.includes('package.json') && versionAt(parent) !== version) {
      return count;
    }
    if (paths.some(changesWebApp)) count += 1;
  }

  // The last commit has no parent: it is the first one of the repository, or
  // the one where a shallow clone ends. A repository is also shallow when only
  // another branch, such as gh-pages, is, so ask only here.
  if (git('rev-parse', '--is-shallow-repository').trim() === 'true') {
    throw new Error('This clone is shallow and does not hold that commit.');
  }
  return count;
}

/**
 * The version of the web app in the checkout `root`, as three numbers separated
 * by dots. Without the history to count from, it throws in CI, where a wrong
 * version could reach a release. Elsewhere, as in an unpacked source archive, it
 * warns and returns the version of package.json.
 */
export function readGuiVersion(
  root: string,
  env: NodeJS.ProcessEnv = process.env
): string {
  const version = versionIn(readFileSync(join(root, 'package.json'), 'utf8'));
  const { major, minor, patch } = parseVersion(version, 'the working tree');
  let count = 0;
  try {
    count = countAppCommits(root, version);
  } catch (error) {
    const problem = `[gui-version] Cannot count the changes to the web app since version ${version} was set. ${(error as Error).message}`;
    if (env.CI || env.GITHUB_ACTIONS) {
      throw new Error(
        `${problem}\nA build or test run in CI needs the full Git history, such as \`fetch-depth: 0\` of actions/checkout.`,
        { cause: error }
      );
    }
    console.warn(`${problem}\nThe app shows version ${version} instead.`);
  }
  return `${major}.${minor}.${patch + count}`;
}
