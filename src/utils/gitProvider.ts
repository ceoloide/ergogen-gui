import { isFeatureEnabled } from './featureFlags';
import { enforceFileSizeLimit } from './ergogenBundleLoader';

/**
 * Breadth-First Search (BFS) caps for Git Provider repository traversal
 */
const GIT_BFS_MAX_REQUESTS = 40;
const GIT_BFS_MAX_DEPTH = 3;

export class RateLimitError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'RateLimitError';
  }
}

// An HTTP date in the form that RFC 9110 requires of a sender, such as
// `Wed, 21 Oct 2015 07:28:00 GMT`.
const HTTP_DATE =
  /^[A-Z][a-z]{2}, \d{2} [A-Z][a-z]{2} \d{4} \d{2}:\d{2}:\d{2} GMT$/;

/**
 * The seconds that a Retry-After header asks the client to wait. The header
 * holds a number of seconds or an HTTP date. Returns null for any other
 * value, for a wait that is over, and for no header, which is also what a
 * page sees when the host does not expose the header to other origins.
 */
const retryAfterSeconds = (header: string | null): number | null => {
  const value = header?.trim() ?? '';
  let seconds: number;
  if (/^\d+$/.test(value)) {
    seconds = Number(value);
  } else if (HTTP_DATE.test(value)) {
    seconds = Math.ceil((Date.parse(value) - Date.now()) / 1000);
  } else {
    return null;
  }
  return seconds > 0 ? seconds : null;
};

/** A wait in seconds, as whole seconds, minutes, or hours, rounded up. */
const formatWait = (seconds: number): string => {
  const [count, unit] =
    seconds < 60
      ? [seconds, 'second']
      : seconds < 3600
        ? [Math.ceil(seconds / 60), 'minute']
        : [Math.ceil(seconds / 3600), 'hour'];
  return `${count} ${unit}${count === 1 ? '' : 's'}`;
};

/**
 * The message of an answer of HTTP 429 (Too Many Requests) from `host`. It
 * names the host and, when the answer has a Retry-After header that the page
 * can read, the wait that the header asks for.
 */
export const tooManyRequestsMessage = (
  host: string,
  response: Response
): string => {
  const seconds = retryAfterSeconds(response.headers.get('Retry-After'));
  const wait = seconds === null ? '' : ` ${formatWait(seconds)}`;
  return `Too many requests to ${host}. Please wait${wait} and try again.`;
};

/**
 * A host answered a listing with 404, because the folder or the branch does
 * not exist.
 */
export class NotFoundError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'NotFoundError';
  }
}

export interface GitInjection {
  name: string;
  content: string;
}

export interface ErgogenWorkspaceBundle {
  config: string;
  footprints: GitInjection[];
  outlines: GitInjection[];
  templates: GitInjection[];
  configPath: string;
  rateLimitWarning?: string;
}

interface GitProvider {
  fetchConfig(url: string): Promise<ErgogenWorkspaceBundle>;
}

export type GitFileItem =
  | { name: string; path: string; type: 'file' | 'dir' }
  // `commit` is the commit that the listed repository pins for the submodule.
  | { name: string; path: string; type: 'submodule'; commit: string };

const WEB_SCHEME = /^https?:\/\//i;
const OWNER_AND_REPOSITORY = /^[a-zA-Z0-9-]+\/[a-zA-Z0-9_.-]+$/;

/**
 * Reads a link to a repository as a URL. A link without a scheme, such as
 * `github.com/owner/repo`, is read as https, and `owner/repo` alone names a
 * repository on GitHub. Throws a TypeError for text that is no URL.
 */
export const parseLink = (link: string): URL => {
  const text = link.trim();
  if (OWNER_AND_REPOSITORY.test(text)) {
    return new URL(`https://github.com/${text}`);
  }
  return new URL(WEB_SCHEME.test(text) ? text : `https://${text}`);
};

// Global registry of providers
class GitProviderRegistry {
  private providersByHostname = new Map<string, GitProvider>();
  private otherHostsProvider: GitProvider | null = null;

  /**
   * Registers `provider` for the host names `hostnames`, or, with none, for a
   * link with a scheme to any host that no provider is registered for.
   */
  register(provider: GitProvider, hostnames: string[] = []) {
    if (hostnames.length === 0) this.otherHostsProvider = provider;
    for (const hostname of hostnames) {
      this.providersByHostname.set(hostname, provider);
    }
  }

  /** The provider that serves `hostname`, a host name in lower case. */
  resolveHostname(hostname: string): GitProvider | null {
    return this.providersByHostname.get(hostname) ?? null;
  }

  /**
   * The provider registered for the host name that `parseLink` reads from a
   * link to a repository. A link with a scheme to any other host goes to the
   * provider of other hosts, and any other link to none.
   */
  resolve(url: string): GitProvider | null {
    let hostname: string;
    try {
      hostname = parseLink(url).hostname;
    } catch {
      return null;
    }
    return (
      this.resolveHostname(hostname) ??
      (WEB_SCHEME.test(url.trim()) ? this.otherHostsProvider : null)
    );
  }
}

export const gitProviderRegistry = new GitProviderRegistry();

/**
 * Parses the content of a .gitmodules file and returns the list of submodules.
 */
export const parseGitmodules = (
  content: string
): Array<{ path: string; url: string }> => {
  const submodules: Array<{ path: string; url: string }> = [];
  const lines = content.split('\n');
  let currentSubmodule: { path?: string; url?: string } = {};

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('[submodule')) {
      if (currentSubmodule.path && currentSubmodule.url) {
        submodules.push({
          path: currentSubmodule.path,
          url: currentSubmodule.url,
        });
      }
      currentSubmodule = {};
    } else {
      const eqIndex = trimmed.indexOf('=');
      if (eqIndex !== -1) {
        const key = trimmed.substring(0, eqIndex).trim();
        const value = trimmed.substring(eqIndex + 1).trim();
        if (key === 'path') {
          currentSubmodule.path = value;
        } else if (key === 'url') {
          currentSubmodule.url = value;
        }
      }
    }
  }

  if (currentSubmodule.path && currentSubmodule.url) {
    submodules.push({
      path: currentSubmodule.path,
      url: currentSubmodule.url,
    });
  }

  return submodules;
};

/**
 * A repository and the provider and host that serve its files.
 */
interface RepositoryLocation {
  provider: BaseGitProvider;
  owner: string;
  repo: string;
  host: string | undefined;
}

// The characters that GitHub, Codeberg, and Forgejo allow in the name of an
// owner or a repository. Any other, such as `?`, `%`, `@`, or `\`, would change
// the address of a request.
const isRepositoryName = (name: string) =>
  /^[A-Za-z0-9_.-]+$/.test(name) && name !== '.' && name !== '..';

/**
 * The owner and the repository that the path segments `<owner>` and
 * `<repository>`, with an optional `.git`, name. Returns null for any other
 * segments.
 */
const ownerAndRepository = (segments: string[]) => {
  if (segments.length !== 2) return null;
  const [owner, repoWithSuffix] = segments;
  const repo = repoWithSuffix.replace(/\.git$/, '');
  if (!isRepositoryName(owner) || !isRepositoryName(repo)) return null;
  return { owner, repo };
};

// Git reads a URL that has `://` by its scheme, and any other URL that has a
// colon before its first slash as the SSH URL `<user>@<host>:<path>`.
const isSshUrl = (url: string) =>
  url.startsWith('ssh://') || (!url.includes('://') && /^[^/]*:/.test(url));

// The host and the path of an SSH URL in each form. The port of the form
// `ssh://` is the port of SSH, which a request over HTTPS never uses.
const SSH_URL = /^ssh:\/\/[\w.-]+@([^/:]+)(?::\d+)?\/(.*)$/;
const SCP_LIKE_SSH_URL = /^[\w.-]+@([^/:]+):(.*)$/;

/**
 * Finds the repository of the SSH URL `<user>@<host>:<owner>/<repository>` or
 * `ssh://<user>@<host>[:<port>]/<owner>/<repository>`, which the provider of
 * its host serves over HTTPS. The app knows the host of GitHub and of
 * Codeberg, and a Forgejo host only as the host of `holder`. Returns null for
 * any other host, and for an SSH URL in any other form.
 */
const locateSshRepository = (
  holder: RepositoryLocation,
  url: string
): RepositoryLocation | null => {
  const form = url.startsWith('ssh://') ? SSH_URL : SCP_LIKE_SSH_URL;
  const match = form.exec(url);
  if (!match) return null;
  const [, host, path] = match;
  const repository = ownerAndRepository(path.replace(/\/$/, '').split('/'));
  if (!repository) return null;

  const hostname = host.toLowerCase();
  const provider = gitProviderRegistry.resolveHostname(hostname);
  if (provider instanceof BaseGitProvider) {
    return { provider, host: undefined, ...repository };
  }
  if (holder.host && new URL(holder.host).hostname === hostname) {
    return { ...holder, ...repository };
  }
  return null;
};

/**
 * Finds the repository of a submodule from its URL in `.gitmodules`. A URL
 * that starts with `./` or `../` is resolved as Git does, against the
 * repository that holds the submodule as a folder, and is read from the host
 * of that repository. Neither such a URL nor an SSH URL goes through the
 * registry, which reads two plain segments as GitHub. Returns null when the
 * URL names no repository that the app can read.
 */
const locateSubmodule = (
  holder: RepositoryLocation,
  url: string
): RepositoryLocation | null => {
  if (isSshUrl(url)) return locateSshRepository(holder, url);
  if (!url.startsWith('./') && !url.startsWith('../')) {
    const provider = gitProviderRegistry.resolve(url);
    if (!(provider instanceof BaseGitProvider)) return null;
    try {
      const { owner, repo, host } = provider.parseUrl(url);
      return { provider, owner, repo, host };
    } catch {
      return null;
    }
  }

  const segments = [holder.owner, holder.repo];
  let rest = url.endsWith('/') ? url.slice(0, -1) : url;
  while (rest.startsWith('./') || rest.startsWith('../')) {
    if (rest.startsWith('./')) {
      rest = rest.slice('./'.length);
    } else {
      // A `..` beyond the owner would climb to the root of the host.
      if (segments.pop() === undefined) return null;
      rest = rest.slice('../'.length);
    }
  }
  segments.push(...rest.split('/'));
  const repository = ownerAndRepository(segments);
  return repository && { ...holder, ...repository };
};

/**
 * Abstract Base Class for Git Providers that centralizes all orchestration logic.
 */
export abstract class BaseGitProvider implements GitProvider {
  // Primitives to be implemented by each concrete provider:
  abstract parseUrl(url: string): {
    owner: string;
    repo: string;
    branch: string;
    filePath?: string;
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
   * Main entry point to fetch workspace configuration.
   */
  async fetchConfig(url: string): Promise<ErgogenWorkspaceBundle> {
    const parsed = this.parseUrl(url);
    const { owner, repo, branch, filePath, isRepoRoot } = parsed;
    const host = parsed.host;
    console.log(`[GitHub] Starting fetch of ${owner}/${repo}`);

    const createBundleState = () => ({
      footprints: [] as GitInjection[],
      outlines: [] as GitInjection[],
      templates: [] as GitInjection[],
      // The commit that the repository pins for each submodule path, as the
      // listings of its footprints, outlines, and templates folders give it.
      pinnedCommits: new Map<string, string>(),
    });

    // Helper to process submodules recursively
    const processSubmodules = async (
      bundle: ReturnType<typeof createBundleState>,
      dirPath: string,
      targetBranch: string,
      footprintsPath: string,
      outlinesPath: string,
      templatesPath: string
    ) => {
      const { footprints, outlines, templates, pinnedCommits } = bundle;
      try {
        const gitmodulesContent = await this.fetchFileContent(
          owner,
          repo,
          '.gitmodules',
          targetBranch,
          host
        );
        const submodules = parseGitmodules(gitmodulesContent);

        for (const submodule of submodules) {
          if (
            submodule.path.includes(footprintsPath) ||
            (submodule.path.includes(outlinesPath) &&
              isFeatureEnabled('outlines')) ||
            (submodule.path.includes(templatesPath) &&
              isFeatureEnabled('templates'))
          ) {
            const isOutline = submodule.path.includes(outlinesPath);
            const isTemplate = submodule.path.includes(templatesPath);
            const currentPath = isOutline
              ? outlinesPath
              : isTemplate
                ? templatesPath
                : footprintsPath;
            const currentCollection = isOutline
              ? outlines
              : isTemplate
                ? templates
                : footprints;

            const relativePath = submodule.path.substring(
              submodule.path.indexOf(currentPath) + currentPath.length + 1
            );

            const source = locateSubmodule(
              { provider: this, owner, repo, host },
              submodule.url
            );
            if (!source) {
              console.warn(
                `Skipped submodule ${submodule.path}: the app cannot read its URL`
              );
              continue;
            }
            const readAt = (ref: string) =>
              source.provider.fetchFootprintsFromDirectory(
                source.owner,
                source.repo,
                '',
                ref,
                isOutline ? ['.js', '.svg'] : ['.js'],
                source.host
              );
            const pinnedCommit = pinnedCommits.get(submodule.path);
            let submoduleFootprints: GitInjection[] = [];
            let branchReason =
              'the listing of its folder gives no pinned commit';

            // Every failure at the pinned commit except a rate limit falls
            // back to the branches, so that a host that cannot read a commit
            // still loads the branch. Files of the commit and files of a
            // branch are never mixed.
            if (pinnedCommit) {
              try {
                submoduleFootprints = await readAt(pinnedCommit);
                branchReason = `no file loaded at its pinned commit ${pinnedCommit}`;
              } catch (_e) {
                if (_e instanceof RateLimitError) throw _e;
                branchReason =
                  _e instanceof NotFoundError
                    ? `its repository has no commit ${pinnedCommit}`
                    : `the read at its pinned commit ${pinnedCommit} failed with ${_e}`;
              }
            }

            let readFrom = '';
            if (submoduleFootprints.length) {
              readFrom = `at its pinned commit ${pinnedCommit}`;
            } else {
              for (const branch of ['main', 'master']) {
                try {
                  submoduleFootprints = await readAt(branch);
                  readFrom = `from its branch ${branch}, because ${branchReason}`;
                  break;
                } catch (_e) {
                  if (_e instanceof RateLimitError) throw _e;
                  // The read lists the root of the submodule, which every
                  // branch has, so only a 404 means that the branch is
                  // missing.
                  if (!(_e instanceof NotFoundError) || branch === 'master') {
                    console.warn(
                      `Failed to fetch submodule footprints of ${submodule.path}`
                    );
                    break;
                  }
                }
              }
            }
            if (readFrom) {
              console.log(
                `[GitHub] Read submodule ${submodule.path} ${readFrom}`
              );
            }

            const prefixedFootprints = submoduleFootprints.map((fp) => ({
              name: relativePath ? `${relativePath}/${fp.name}` : fp.name,
              content: fp.content,
            }));
            currentCollection.push(...prefixedFootprints);
          }
        }
      } catch (_error) {
        if (_error instanceof RateLimitError) throw _error;
        // No .gitmodules found or failed to parse (perfectly fine)
      }
    };

    // 1. If it's a direct file URL, load it directly
    if (!isRepoRoot) {
      if (!filePath) {
        throw new Error('Invalid URL. File path not specified.');
      }

      const config = await this.fetchFileContent(
        owner,
        repo,
        filePath,
        branch,
        host
      );
      enforceFileSizeLimit(config.length, false);

      const filename = filePath.split('/').pop() || '';
      const shouldLoadFootprints =
        filename === 'config.yaml' || filename === 'config.yml';

      if (!shouldLoadFootprints) {
        return {
          config,
          footprints: [],
          outlines: [],
          templates: [],
          configPath: filename,
        };
      }

      // If it's a root config.yaml/yml, load subfolder injections
      const bundle = createBundleState();
      const { footprints, outlines, templates, pinnedCommits } = bundle;
      const dirPath = filePath.substring(0, filePath.lastIndexOf('/'));
      const footprintsPath = dirPath ? `${dirPath}/footprints` : 'footprints';
      const outlinesPath = dirPath ? `${dirPath}/outlines` : 'outlines';
      const templatesPath = dirPath ? `${dirPath}/templates` : 'templates';

      try {
        const resolvedFootprints = await this.fetchFootprintsFromDirectory(
          owner,
          repo,
          footprintsPath,
          branch,
          ['.js'],
          host,
          pinnedCommits
        );
        footprints.push(...resolvedFootprints);
      } catch (_e) {
        if (_e instanceof RateLimitError) throw _e;
        // Optional folder missing
      }

      if (isFeatureEnabled('outlines')) {
        try {
          const resolvedOutlines = await this.fetchFootprintsFromDirectory(
            owner,
            repo,
            outlinesPath,
            branch,
            ['.js', '.svg'],
            host,
            pinnedCommits
          );
          outlines.push(...resolvedOutlines);
        } catch (_e) {
          if (_e instanceof RateLimitError) throw _e;
          // Optional folder missing
        }
      }
      if (isFeatureEnabled('templates')) {
        try {
          const resolvedTemplates = await this.fetchFootprintsFromDirectory(
            owner,
            repo,
            templatesPath,
            branch,
            ['.js'],
            host,
            pinnedCommits
          );
          templates.push(...resolvedTemplates);
        } catch (_e) {
          if (_e instanceof RateLimitError) throw _e;
          // Optional folder missing
        }
      }

      await processSubmodules(
        bundle,
        dirPath,
        branch,
        footprintsPath,
        outlinesPath,
        templatesPath
      );

      return {
        config,
        footprints,
        outlines,
        templates,
        configPath: filename,
      };
    }

    // 2. Otherwise, fetch config from repository root using fallbacks & BFS
    const fetchWithBranch = async (
      targetBranch: string
    ): Promise<ErgogenWorkspaceBundle> => {
      const bundle = createBundleState();
      const { footprints, outlines, templates, pinnedCommits } = bundle;
      let configText = '';
      let configPath = '';
      let shouldLoadFootprints = true;

      // Check heuristics order:
      // a. Try config.yaml in root
      try {
        configText = await this.fetchFileContent(
          owner,
          repo,
          'config.yaml',
          targetBranch,
          host
        );
        configPath = '';
      } catch (e: unknown) {
        if (e instanceof RateLimitError) throw e;
        // b. Try config.yml in root
        try {
          configText = await this.fetchFileContent(
            owner,
            repo,
            'config.yml',
            targetBranch,
            host
          );
          configPath = '';
        } catch (e2: unknown) {
          if (e2 instanceof RateLimitError) throw e2;
          // c. Try ergogen/config.yaml
          try {
            configText = await this.fetchFileContent(
              owner,
              repo,
              'ergogen/config.yaml',
              targetBranch,
              host
            );
            configPath = 'ergogen';
          } catch (e3: unknown) {
            if (e3 instanceof RateLimitError) throw e3;
            // d. Try ergogen/config.yml
            try {
              configText = await this.fetchFileContent(
                owner,
                repo,
                'ergogen/config.yml',
                targetBranch,
                host
              );
              configPath = 'ergogen';
            } catch (e4: unknown) {
              if (e4 instanceof RateLimitError) throw e4;
              // e. Run Breadth-First Search (BFS)
              const { configYamls, anyYamls } = await this.bfsForYamlFiles(
                owner,
                repo,
                targetBranch,
                host
              );

              if (configYamls.length > 0) {
                const selectedPath = configYamls[0];
                configText = await this.fetchFileContent(
                  owner,
                  repo,
                  selectedPath,
                  targetBranch,
                  host
                );
                configPath = selectedPath.includes('/')
                  ? selectedPath.substring(0, selectedPath.lastIndexOf('/'))
                  : '';
              } else if (anyYamls.length > 0) {
                const selectedPath = anyYamls[0];
                configText = await this.fetchFileContent(
                  owner,
                  repo,
                  selectedPath,
                  targetBranch,
                  host
                );
                configPath = selectedPath.includes('/')
                  ? selectedPath.substring(0, selectedPath.lastIndexOf('/'))
                  : '';
                shouldLoadFootprints = false;
              } else {
                throw new Error(
                  'No YAML configuration files found in repository'
                );
              }
            }
          }
        }
      }

      enforceFileSizeLimit(configText.length, false);

      if (!shouldLoadFootprints) {
        return {
          config: configText,
          footprints: [],
          outlines: [],
          templates: [],
          configPath,
        };
      }

      const footprintsPath = configPath
        ? `${configPath}/footprints`
        : 'footprints';
      const outlinesPath = configPath ? `${configPath}/outlines` : 'outlines';
      const templatesPath = configPath
        ? `${configPath}/templates`
        : 'templates';

      try {
        const resolvedFootprints = await this.fetchFootprintsFromDirectory(
          owner,
          repo,
          footprintsPath,
          targetBranch,
          ['.js'],
          host,
          pinnedCommits
        );
        footprints.push(...resolvedFootprints);
      } catch (_e) {
        if (_e instanceof RateLimitError) throw _e;
        // Optional folder missing
      }

      if (isFeatureEnabled('outlines')) {
        try {
          const resolvedOutlines = await this.fetchFootprintsFromDirectory(
            owner,
            repo,
            outlinesPath,
            targetBranch,
            ['.js', '.svg'],
            host,
            pinnedCommits
          );
          outlines.push(...resolvedOutlines);
        } catch (_e) {
          if (_e instanceof RateLimitError) throw _e;
          // Optional folder missing
        }
      }
      if (isFeatureEnabled('templates')) {
        try {
          const resolvedTemplates = await this.fetchFootprintsFromDirectory(
            owner,
            repo,
            templatesPath,
            targetBranch,
            ['.js'],
            host,
            pinnedCommits
          );
          templates.push(...resolvedTemplates);
        } catch (_e) {
          if (_e instanceof RateLimitError) throw _e;
          // Optional folder missing
        }
      }

      await processSubmodules(
        bundle,
        configPath,
        targetBranch,
        footprintsPath,
        outlinesPath,
        templatesPath
      );

      return {
        config: configText,
        footprints,
        outlines,
        templates,
        configPath,
      };
    };

    // Fallback branch logic: main -> master
    if (branch !== 'main') {
      return await fetchWithBranch(branch);
    }

    try {
      return await fetchWithBranch('main');
    } catch (_e) {
      if (_e instanceof RateLimitError) throw _e;
      return await fetchWithBranch('master');
    }
  }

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
                console.log(`[GitHub] Loaded footprint: ${cleanName}`);
                result.push({ name: cleanName, content });
              } catch (err: unknown) {
                if (err instanceof RateLimitError) throw err;
                const error = err as Error;
                console.warn(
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

  /**
   * Breadth-First Search (BFS) implementation with depth and request limits.
   */
  async bfsForYamlFiles(
    owner: string,
    repo: string,
    branch: string,
    host: string | undefined
  ): Promise<{
    configYamls: string[];
    anyYamls: string[];
  }> {
    const configYamls: string[] = [];
    const anyYamls: string[] = [];
    const queue: { path: string; depth: number }[] = [{ path: '', depth: 0 }];
    const visited = new Set<string>();
    let requestsCount = 0;

    while (queue.length > 0 && requestsCount < GIT_BFS_MAX_REQUESTS) {
      const { path: currentPath, depth } = queue.shift()!;
      if (visited.has(currentPath)) continue;
      visited.add(currentPath);

      try {
        requestsCount++;
        const items = await this.listDirectory(
          owner,
          repo,
          currentPath,
          branch,
          host
        );
        for (const item of items) {
          if (item.type === 'file') {
            const cleanName = item.name.toLowerCase();
            const isYaml =
              (cleanName.endsWith('.yaml') || cleanName.endsWith('.yml')) &&
              !cleanName.startsWith('.') &&
              cleanName.replace(/\.(yaml|yml)$/, '') !== 'metadata' &&
              cleanName.replace(/\.(yaml|yml)$/, '') !== 'virtual_env';
            if (isYaml) {
              if (item.name === 'config.yaml' || item.name === 'config.yml') {
                configYamls.push(item.path);
              } else {
                anyYamls.push(item.path);
              }
            }
          } else if (item.type === 'dir' && depth < GIT_BFS_MAX_DEPTH) {
            if (!item.name.startsWith('.')) {
              queue.push({ path: item.path, depth: depth + 1 });
            }
          }
        }

        // If we found any config.yaml/yml, we can stop immediately since they are preferred
        if (configYamls.length > 0) {
          break;
        }

        // If we found any yaml files at the current level, and we have no more items
        // in the queue at the same depth, we can stop to avoid unnecessary deep scanning.
        if (
          anyYamls.length > 0 &&
          (queue.length === 0 || queue[0].depth > depth)
        ) {
          break;
        }
      } catch (error: unknown) {
        if (error instanceof RateLimitError) throw error;
        continue;
      }
    }

    return { configYamls, anyYamls };
  }
}
