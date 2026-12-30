// Checks the version rule of the section "Version" of DEVELOPMENT.md for the
// commits of a pull request:
//
//   node scripts/ci/check-version.mts [base] [head]
//
// The base defaults to origin/main and the head to HEAD. The script merges the
// head into the base with `git merge-tree`, as GitHub merges a pull request,
// and compares the result with the base. It reads the version of package.json
// in both, and the changed files are the files that the merge changes in the
// base. So a head that is behind its base does not count the changes that the
// base gained since then as its own. The script reads commits, not the working
// tree. In CI, HEAD is the merge commit that GitHub makes of the pull request
// and the tip of its base branch, and ci.yaml passes HEAD^1, that tip, as the
// base.
//
// A version that a pull request may raise is compared with the version that the
// app shows at the base, which gui-version.mts counts from the history. So only
// that case needs the history back to the last change of the version.
//
// It exits 1 when the version breaks the rule, and 2 when it cannot read a
// commit, a version or the history, or cannot merge the head into the base.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { readGuiVersion } from './gui-version.mts';

/**
 * A change to a file that matches `files` changes the web app, unless the file
 * also matches `tests`: a file under src/ that holds only tests.
 */
const webApp = {
  files: [/^src\//, /^public\//, /^index\.html$/],
  tests: [/^src\/.+\.test\.tsx?$/, /^src\/setupTests\.tsx$/],
};

export const changesWebApp = (path: string) =>
  webApp.files.some((pattern) => pattern.test(path)) &&
  !webApp.tests.some((pattern) => pattern.test(path));

/** The check cannot read a commit, a version or the history, or cannot merge. */
export class CannotCheckError extends Error {}

interface Version {
  major: number;
  minor: number;
  patch: number;
}

/** Three numbers separated by dots, each without a leading zero. */
const versionPattern = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;

export function parseVersion(value: unknown, source: string): Version {
  const match = typeof value === 'string' ? versionPattern.exec(value) : null;
  if (!match) {
    const found =
      value === undefined
        ? 'no version'
        : `the version ${JSON.stringify(value)}`;
    throw new CannotCheckError(
      `The package.json of ${source} has ${found}. A version is three numbers separated by dots, such as 0.19.4.`
    );
  }
  return {
    major: Number(match[1]),
    minor: Number(match[2]),
    patch: Number(match[3]),
  };
}

const format = ({ major, minor, patch }: Version) =>
  `${major}.${minor}.${patch}`;

/** The next patch, the next minor and the next major version. */
const stepsAbove = ({ major, minor, patch }: Version): Version[] => [
  { major, minor, patch: patch + 1 },
  { major, minor: minor + 1, patch: 0 },
  { major: major + 1, minor: 0, patch: 0 },
];

export interface VersionCheck {
  base: string;
  pullRequest: string;
  changesWebApp: boolean;
  /**
   * The version that the app shows at the base, when the pull request may raise
   * the version and does so.
   */
  shown: string | undefined;
  /** The versions that the rule accepts for the pull request. */
  accepted: string[];
  passed: boolean;
}

/**
 * Checks the version of a pull request. `readShownVersion` returns the version
 * that the app shows at the base. A raise starts above it, because the app has
 * already shown each version up to it.
 */
export function checkVersion(
  base: unknown,
  pullRequest: unknown,
  changedFiles: readonly string[],
  readShownVersion: () => string
): VersionCheck {
  const baseVersion = format(parseVersion(base, 'the base'));
  const pullRequestVersion = format(
    parseVersion(pullRequest, 'the pull request')
  );
  const changes = changedFiles.some(changesWebApp);
  const accepted = [baseVersion];
  let shown: string | undefined;
  if (!changes && pullRequestVersion !== baseVersion) {
    shown = readShownVersion();
    accepted.push(
      ...stepsAbove(parseVersion(shown, 'the app at the base')).map(format)
    );
  }
  return {
    base: baseVersion,
    pullRequest: pullRequestVersion,
    changesWebApp: changes,
    shown,
    accepted,
    passed: accepted.includes(pullRequestVersion),
  };
}

const anyOf = (versions: string[]) =>
  new Intl.ListFormat('en', { type: 'disjunction' }).format(versions);

/** The verdict, with the versions that the rule accepts when it fails. */
export function renderVerdict(check: VersionCheck): string {
  const { base, pullRequest, shown, accepted } = check;
  if (pullRequest === base) {
    return `Version ${pullRequest} passes. It is the version of the base.`;
  }
  const rule = check.changesWebApp
    ? `The pull request changes the web app, so it must keep ${base}, the version of the base. The build raises the patch number.`
    : `The pull request does not change the web app, so its version must be ${base}, the version of the base, or one step above ${shown}, the version that the app shows at the base: ${anyOf(accepted.slice(1))}.`;
  if (check.passed) return `Version ${pullRequest} passes. ${rule}`;
  return `Version ${pullRequest} fails. ${rule} See the section "## Version" of DEVELOPMENT.md.`;
}

interface Comparison {
  baseCommit: string;
  headCommit: string;
  base: unknown;
  pullRequest: unknown;
  changedFiles: string[];
}

/** Merges the head into the base, and reads both versions and the changes. */
function readComparison(
  directory: string,
  base: string,
  head: string
): Comparison {
  const git = (...args: string[]) =>
    execFileSync('git', args, {
      cwd: directory,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
  const commitOf = (ref: string) => {
    try {
      return git('rev-parse', '--verify', '--quiet', `${ref}^{commit}`).trim();
    } catch {
      throw new CannotCheckError(
        `${ref} names no commit in this clone. Fetch it, for example with \`git fetch origin\`, and run the check again.`
      );
    }
  };
  const baseCommit = commitOf(base);
  const headCommit = commitOf(head);

  let merged: string;
  try {
    [merged = ''] = git(
      'merge-tree',
      '--write-tree',
      '--no-messages',
      baseCommit,
      headCommit
    ).split('\n');
  } catch (error) {
    const { status, stderr } = error as { status?: number; stderr?: string };
    throw new CannotCheckError(
      status === 1
        ? `${head} has conflicts with ${base}. Merge ${base} into it or rebase it, and run the check again.`
        : `Git cannot merge ${head} into ${base}: ${stderr?.trim()}`
    );
  }

  const versionIn = (tree: string, source: string): unknown => {
    let text: string;
    try {
      text = git('show', `${tree}:package.json`);
    } catch {
      throw new CannotCheckError(`There is no package.json in ${source}.`);
    }
    try {
      return (JSON.parse(text) as { version?: unknown } | null)?.version;
    } catch {
      throw new CannotCheckError(`The package.json of ${source} is not JSON.`);
    }
  };
  return {
    baseCommit,
    headCommit,
    base: versionIn(baseCommit, 'the base'),
    pullRequest: versionIn(merged, 'the pull request'),
    changedFiles: git(
      'diff',
      '--name-only',
      '--no-renames',
      '-z',
      baseCommit,
      merged
    )
      .split('\0')
      .filter((path) => path !== ''),
  };
}

/**
 * The version that the app shows at `commit`, whose package.json has `version`.
 * readGuiVersion counts from the HEAD of a checkout, so this gives it a
 * temporary worktree of the commit that holds only package.json.
 */
function readShownVersionAt(
  directory: string,
  commit: string,
  version: unknown
): string {
  const temporary = mkdtempSync(join(tmpdir(), 'check-version-base-'));
  const worktree = join(temporary, 'base');
  const gitWorktree = (...args: string[]) =>
    execFileSync('git', ['worktree', ...args], {
      cwd: directory,
      stdio: 'pipe',
    });
  try {
    gitWorktree('add', '--no-checkout', '--detach', worktree, commit);
    try {
      writeFileSync(
        join(worktree, 'package.json'),
        JSON.stringify({ version })
      );
      // As in CI, a history that is too short is an error, not a warning.
      return readGuiVersion(worktree, { CI: 'true' });
    } finally {
      gitWorktree('remove', '--force', worktree);
    }
  } catch (error) {
    throw new CannotCheckError(
      `Cannot read the version that the app shows at the base. ${(error as Error).message}`
    );
  } finally {
    rmSync(temporary, { recursive: true, force: true });
  }
}

function main() {
  const [base = 'origin/main', head = 'HEAD'] = process.argv.slice(2);
  const print = (text: string) =>
    process.stdout.write(`[check:version] ${text}\n`);
  try {
    const comparison = readComparison(process.cwd(), base, head);
    const check = checkVersion(
      comparison.base,
      comparison.pullRequest,
      comparison.changedFiles,
      () =>
        readShownVersionAt(
          process.cwd(),
          comparison.baseCommit,
          comparison.base
        )
    );
    print(
      `Base ${base} (${comparison.baseCommit.slice(0, 12)}) has version ${check.base}.`
    );
    print(
      `${head} (${comparison.headCommit.slice(0, 12)}) merged into the base has version ${check.pullRequest}.`
    );
    const count = comparison.changedFiles.length;
    print(
      `The pull request changes ${count} ${count === 1 ? 'file' : 'files'}. A star marks a change to the web app.`
    );
    for (const path of comparison.changedFiles) {
      print(`${changesWebApp(path) ? '*' : ' '} ${path}`);
    }
    print(renderVerdict(check));
    process.exitCode = check.passed ? 0 : 1;
  } catch (error) {
    if (!(error instanceof CannotCheckError)) throw error;
    process.stderr.write(`[check:version] ${error.message}\n`);
    process.exitCode = 2;
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) main();
