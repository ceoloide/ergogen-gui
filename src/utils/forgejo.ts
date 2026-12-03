import {
  gitProviderRegistry,
  BaseGitProvider,
  GitFileItem,
  NotFoundError,
  parseLink,
  RateLimitError,
  tooManyRequestsMessage,
} from './gitProvider';

class ForgejoProvider extends BaseGitProvider {
  public parseUrl(url: string) {
    let owner = '';
    let repo = '';
    let branch = 'main';
    let filePath: string | undefined;
    let isRepoRoot = true;

    const urlObject = parseLink(url);
    const host = urlObject.origin;
    const pathSegments = urlObject.pathname.split('/').filter(Boolean);

    if (pathSegments.length < 2) {
      throw new Error(
        'Invalid Forgejo/Gitea URL. Must contain owner and repository name.'
      );
    }
    owner = pathSegments[0];
    repo = pathSegments[1];

    isRepoRoot =
      pathSegments.length === 2 ||
      (pathSegments.length === 5 &&
        pathSegments[2] === 'src' &&
        (pathSegments[3] === 'branch' || pathSegments[3] === 'commit'));

    if (!isRepoRoot) {
      if (
        pathSegments.length >= 5 &&
        pathSegments[2] === 'src' &&
        (pathSegments[3] === 'branch' || pathSegments[3] === 'commit')
      ) {
        branch = pathSegments[4];
        filePath = pathSegments.slice(5).join('/');
      } else {
        filePath = pathSegments.slice(2).join('/');
      }
    } else if (pathSegments.length === 5) {
      branch = pathSegments[4];
    }

    if (repo.endsWith('.git')) {
      repo = repo.slice(0, -4);
    }

    return {
      owner,
      repo,
      branch,
      filePath,
      isRepoRoot,
      host,
    };
  }

  public async fetchFileContent(
    owner: string,
    repo: string,
    path: string,
    ref: string,
    host: string
  ): Promise<string> {
    const rawUrl = `${host}/api/v1/repos/${owner}/${repo}/raw/${path}?ref=${ref}`;
    const res = await fetch(rawUrl);
    if (res.status === 429) {
      throw new RateLimitError(tooManyRequestsMessage(new URL(host).host, res));
    }
    if (!res.ok) {
      throw new Error(
        `Failed to fetch file content from Gitea/Forgejo API: ${res.status}`
      );
    }
    return await res.text();
  }

  public async listDirectory(
    owner: string,
    repo: string,
    path: string,
    ref: string,
    host: string
  ): Promise<GitFileItem[]> {
    const pathPart = path ? `/${path}` : '';
    const apiUrl = `${host}/api/v1/repos/${owner}/${repo}/contents${pathPart}?ref=${ref}`;
    const res = await fetch(apiUrl);
    if (res.status === 429) {
      throw new RateLimitError(tooManyRequestsMessage(new URL(host).host, res));
    }
    if (!res.ok) {
      const message = `Failed to list directory from Gitea/Forgejo API: ${res.status}`;
      throw res.status === 404
        ? new NotFoundError(message)
        : new Error(message);
    }
    const data = await res.json();
    if (!Array.isArray(data)) {
      throw new Error('Target path is not a directory');
    }
    return data.map(
      (item: {
        name: string;
        path?: string;
        type: string;
        sha: string;
      }): GitFileItem => {
        const path = item.path || item.name;
        // The sha of a submodule is the commit that the repository pins.
        return item.type === 'submodule'
          ? { name: item.name, path, type: 'submodule', commit: item.sha }
          : { name: item.name, path, type: item.type as 'file' | 'dir' };
      }
    );
  }
}

const forgejoProvider = new ForgejoProvider();
gitProviderRegistry.register(forgejoProvider);
