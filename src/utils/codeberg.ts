import {
  gitProviderRegistry,
  BaseGitProvider,
  GitFileItem,
  NotFoundError,
  parseLink,
  RateLimitError,
  tooManyRequestsMessage,
} from './gitProvider';

class CodebergProvider extends BaseGitProvider {
  public parseUrl(url: string) {
    let branch = 'main';
    let filePath: string | undefined;
    const pathSegments = parseLink(url).pathname.split('/').filter(Boolean);

    const [owner, repoSegment] = pathSegments;
    if (!owner || !repoSegment) {
      throw new Error(
        'Invalid Codeberg URL. Must contain owner and repository name.'
      );
    }
    let repo = repoSegment;

    const isRepoRoot =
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
        branch = pathSegments[4] ?? branch;
        filePath = pathSegments.slice(5).join('/');
      } else {
        filePath = pathSegments.slice(2).join('/');
      }
    } else if (pathSegments.length === 5) {
      branch = pathSegments[4] ?? branch;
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
    const rawUrl = `https://codeberg.org/api/v1/repos/${owner}/${repo}/raw/${path}?ref=${ref}`;
    const res = await fetch(rawUrl);
    if (res.status === 429) {
      throw new RateLimitError(tooManyRequestsMessage('codeberg.org', res));
    }
    if (!res.ok) {
      throw new Error(
        `Failed to fetch file content from Codeberg API: ${res.status}`
      );
    }
    return await res.text();
  }

  public async listDirectory(
    owner: string,
    repo: string,
    path: string,
    ref: string
  ): Promise<GitFileItem[]> {
    const pathPart = path ? `/${path}` : '';
    const apiUrl = `https://codeberg.org/api/v1/repos/${owner}/${repo}/contents${pathPart}?ref=${ref}`;
    const res = await fetch(apiUrl);
    if (res.status === 429) {
      throw new RateLimitError(tooManyRequestsMessage('codeberg.org', res));
    }
    if (!res.ok) {
      const message = `Failed to list directory from Codeberg API: ${res.status}`;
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

gitProviderRegistry.register(new CodebergProvider(), [
  'codeberg.org',
  'www.codeberg.org',
]);
