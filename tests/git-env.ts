import { execFileSync } from 'node:child_process';

/**
 * Removes the variables that tie Git to one repository, such as GIT_DIR and
 * GIT_INDEX_FILE, from process.env. Git sets them for hooks, and they outrank
 * the working directory, so a test that runs during a commit would otherwise
 * read and write the repository being committed to instead of its own.
 */
export const clearGitRepositoryEnv = () => {
  const names = execFileSync('git', ['rev-parse', '--local-env-vars'], {
    encoding: 'utf8',
  });
  for (const name of names.split('\n')) delete process.env[name];
};
