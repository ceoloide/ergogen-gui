import {
  gitProviderRegistry,
  ErgogenWorkspaceBundle,
  BaseGitProvider,
  GitFileItem,
  NotFoundError,
  parseLink,
  RateLimitError,
  tooManyRequestsMessage,
} from './gitProvider';
import { logger } from '../../shared/platform/logger';

export type { GitInjection } from './gitProvider';

/**
 * Checks GitHub API rate limit headers and logs usage information.
 * Returns an error object if rate limit is exceeded or threshold is crossed.
 * Also handles rate limits of HTTP 429, from the API and from
 * raw.githubusercontent.com.
 * @param {Response} response - The fetch response object.
 * @param {string} url - The URL being fetched (to determine if it's API or raw content).
 * @returns {{isLimitExceeded: boolean, error: string | null}} Rate limit status.
 */
export const checkRateLimit = (
  response: Response,
  url: string
): { isLimitExceeded: boolean; error: string | null } => {
  if (!response) {
    return { isLimitExceeded: false, error: null };
  }

  const isRawContent = url.includes('raw.githubusercontent.com');

  if (isRawContent) {
    if (response.status === 429) {
      logger.warn(
        '[GitHub] Raw content rate limit exceeded (429). Please wait 30 minutes and try again.'
      );
      return {
        isLimitExceeded: true,
        error:
          "You've reached your hourly request allowance for loading content from GitHub. Please wait 30 minutes and try again.",
      };
    }
    return { isLimitExceeded: false, error: null };
  }

  const limit = response.headers?.get('X-RateLimit-Limit') || 'unknown';
  const remaining = response.headers?.get('X-RateLimit-Remaining') || 'unknown';
  const used = response.headers?.get('X-RateLimit-Used') || 'unknown';
  const reset = response.headers?.get('X-RateLimit-Reset') || 'unknown';

  logger.debug(
    `[GitHub Rate Limit] Limit: ${limit}, Remaining: ${remaining}, Used: ${used}, Reset: ${reset}`
  );

  if (response.status === 429) {
    return {
      isLimitExceeded: true,
      error: tooManyRequestsMessage('api.github.com', response),
    };
  }

  if (response.status === 403 && remaining === '0') {
    logger.warn(
      '[GitHub] Rate limit exceeded. Please wait and try again in about an hour.'
    );
    return {
      isLimitExceeded: true,
      error:
        "Cannot load from GitHub right now. You've used your hourly request allowance. Please wait about an hour and try again.",
    };
  }

  if (remaining !== 'unknown' && limit !== 'unknown') {
    const limitNum = parseInt(limit);
    const remainingNum = parseInt(remaining);
    const percentUsed = ((limitNum - remainingNum) / limitNum) * 100;

    if (percentUsed >= 80 && remainingNum > 0) {
      logger.warn(
        `[GitHub] Approaching rate limit: ${percentUsed.toFixed(1)}% used`
      );
      return {
        isLimitExceeded: false,
        error:
          "Loading from GitHub may become unavailable soon. You've used most of your hourly request allowance. This will reset within an hour.",
      };
    }
  }

  return { isLimitExceeded: false, error: null };
};

class GitHubProvider extends BaseGitProvider {
  private rateLimitWarning: string | null = null;

  public parseUrl(url: string) {
    let branch = 'main';
    let filePath: string | undefined;
    const pathSegments = parseLink(url).pathname.split('/').filter(Boolean);

    const [owner, repoSegment] = pathSegments;
    if (!owner || !repoSegment) {
      throw new Error('Invalid GitHub URL. Must contain owner and repository.');
    }
    let repo = repoSegment;

    const isRepoRoot =
      pathSegments.length === 2 ||
      (pathSegments.length === 4 && pathSegments[2] === 'tree');
    if (!isRepoRoot) {
      if (pathSegments[2] === 'blob' || pathSegments[2] === 'tree') {
        branch = pathSegments[3] ?? branch;
        filePath = pathSegments.slice(4).join('/');
      } else {
        filePath = pathSegments.slice(2).join('/');
      }
    } else if (pathSegments.length === 4) {
      branch = pathSegments[3] ?? branch;
    }

    if (repo.endsWith('.git')) {
      repo = repo.slice(0, -4);
    }

    return { owner, repo, branch, filePath, isRepoRoot };
  }

  public async fetchFileContent(
    owner: string,
    repo: string,
    path: string,
    ref: string
  ): Promise<string> {
    const rawUrl = `https://raw.githubusercontent.com/${owner}/${repo}/${ref}/${path}`;
    const res = await fetch(rawUrl);
    this.checkRateLimits(res, rawUrl);
    if (!res.ok) {
      throw new Error(
        `Failed to fetch file content from GitHub: ${res.status}`
      );
    }
    return await res.text();
  }

  async listDirectory(
    owner: string,
    repo: string,
    path: string,
    ref: string
  ): Promise<GitFileItem[]> {
    const apiUrl = `https://api.github.com/repos/${owner}/${repo}/contents/${path}?ref=${ref}`;
    const res = await fetch(apiUrl);
    this.checkRateLimits(res, apiUrl);
    if (!res.ok) {
      const message = `Failed to list directory from GitHub: ${res.status}`;
      throw res.status === 404
        ? new NotFoundError(message)
        : new Error(message);
    }
    const data = await res.json();
    type Item = {
      name?: string;
      path: string;
      type: string;
      sha: string;
      download_url?: string | null;
    };
    let itemsArray: Item[] = [];
    if (Array.isArray(data)) {
      itemsArray = data as Item[];
    } else if (
      data &&
      typeof data === 'object' &&
      'tree' in data &&
      Array.isArray((data as { tree: unknown }).tree)
    ) {
      itemsArray = (data as { tree: Item[] }).tree;
    } else {
      throw new Error('Target path is not a directory');
    }
    return itemsArray.map((item: Item): GitFileItem => {
      const name = item.name || item.path.split('/').pop() || '';
      // A listing gives a submodule the type file and no download URL. Its
      // sha is the commit that the repository pins.
      if (item.type === 'file' && item.download_url === null) {
        return { name, path: item.path, type: 'submodule', commit: item.sha };
      }
      return {
        name,
        path: item.path,
        type:
          item.type === 'tree'
            ? 'dir'
            : item.type === 'blob'
              ? 'file'
              : (item.type as 'file' | 'dir'),
      };
    });
  }

  private checkRateLimits(response: Response, url: string) {
    const result = checkRateLimit(response, url);
    if (result.error && !this.rateLimitWarning) {
      this.rateLimitWarning = result.error;
    }
    if (result.isLimitExceeded) {
      throw new RateLimitError(result.error || 'Rate limit exceeded');
    }
  }

  async fetchConfig(url: string): Promise<ErgogenWorkspaceBundle> {
    this.rateLimitWarning = null;
    const bundle = await super.fetchConfig(url);
    if (this.rateLimitWarning) {
      bundle.rateLimitWarning = this.rateLimitWarning;
    }
    return bundle;
  }
}

gitProviderRegistry.register(new GitHubProvider(), [
  'github.com',
  'www.github.com',
]);

export const fetchConfigFromUrl = async (
  url: string
): Promise<ErgogenWorkspaceBundle> => {
  const provider = gitProviderRegistry.resolve(url);
  if (!provider) {
    throw new Error('Unsupported repository provider URL');
  }
  return provider.fetchConfig(url);
};
