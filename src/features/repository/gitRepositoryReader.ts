import { RateLimitError } from './gitErrors';
import type { GitFileItem, GitInjection } from './gitProviderTypes';
import { logger } from '../../shared/platform/logger';

/**
 * The part of a Git provider that reads the files of one repository. Each
 * concrete provider implements its abstract methods.
 */
export abstract class GitRepositoryReader {
  // Primitives to be implemented by each concrete provider:
  abstract parseUrl(url: string): {
    owner: string;
    repo: string;
    branch: string;
    filePath?: string | undefined;
    isRepoRoot: boolean;
    host?: string;
  };

  abstract fetchFileContent(
    owner: string,
    repo: string,
    path: string,
    ref: string,
    host: string | undefined
  ): Promise<string>;

  abstract listDirectory(
    owner: string,
    repo: string,
    path: string,
    ref: string,
    host: string | undefined
  ): Promise<GitFileItem[]>;

  // Hook for provider-specific response validation (e.g. rate limit checking)
  protected onResponse?(response: Response, url: string): void;

  /**
   * Recursively fetches footprint/outline/template files from a directory.
   * Throws when `dirPath` itself cannot be listed, such as when it or the
   * branch is missing. A subfolder that cannot be listed is skipped. Adds the
   * commit of each submodule that a listing names to `pinnedCommits`.
   */
  async fetchFootprintsFromDirectory(
    owner: string,
    repo: string,
    dirPath: string,
    branch: string,
    allowedExtensions: string[],
    host: string | undefined,
    pinnedCommits?: Map<string, string>
  ): Promise<GitInjection[]> {
    const result: GitInjection[] = [];
    const fetchRec = async (p: string) => {
      try {
        const items = await this.listDirectory(owner, repo, p, branch, host);
        for (const item of items) {
          const itemPath = item.path.startsWith(p)
            ? item.path
            : p
              ? `${p}/${item.path}`
              : item.path;

          if (item.type === 'file') {
            const hasAllowedExt = allowedExtensions.some((ext) =>
              item.name.endsWith(ext)
            );
            if (hasAllowedExt) {
              try {
                const content = await this.fetchFileContent(
                  owner,
                  repo,
                  itemPath,
                  branch,
                  host
                );
                const cleanName = dirPath
                  ? itemPath.slice(dirPath.length + 1).replace(/\.[^/.]+$/, '')
                  : itemPath.replace(/\.[^/.]+$/, '');
                logger.debug(`[GitHub] Loaded footprint: ${cleanName}`);
                result.push({ name: cleanName, content });
              } catch (err: unknown) {
                if (err instanceof RateLimitError) throw err;
                const error = err as Error;
                logger.warn(
                  `Failed to fetch file content: ${itemPath}`,
                  error.stack || error
                );
              }
            }
          } else if (item.type === 'dir') {
            await fetchRec(itemPath);
          } else if (item.type === 'submodule') {
            pinnedCommits?.set(itemPath, item.commit);
          }
        }
      } catch (_e) {
        if (_e instanceof RateLimitError) throw _e;
        // The caller handles a missing folder or branch. Subfolders are skipped.
        if (p === dirPath) throw _e;
      }
    };
    await fetchRec(dirPath);
    return result;
  }
}
