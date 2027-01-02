import { isFeatureEnabled } from '../../shared/platform/featureFlags';
import { enforceFileSizeLimit } from '../local-files';
import { RateLimitError } from './gitErrors';
import { GitProviderRegistry } from './gitProviderRegistry';
import type { ErgogenWorkspaceBundle, GitProvider } from './gitProviderTypes';
import { GitRepositoryReader } from './gitRepositoryReader';
import {
  createBundleState,
  processSubmodules,
  type RepositoryLocation,
} from './gitSubmodules';
import { logger } from '../../shared/platform/logger';

export {
  NotFoundError,
  RateLimitError,
  tooManyRequestsMessage,
} from './gitErrors';
export { parseLink } from './gitProviderRegistry';
export type {
  ErgogenWorkspaceBundle,
  GitFileItem,
  GitInjection,
} from './gitProviderTypes';
export { parseGitmodules } from './gitSubmodules';

/**
 * Breadth-First Search (BFS) caps for Git Provider repository traversal
 */
const GIT_BFS_MAX_REQUESTS = 40;
const GIT_BFS_MAX_DEPTH = 3;

// Global registry of providers
export const gitProviderRegistry = new GitProviderRegistry();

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
  const [owner, repoWithSuffix] = segments;
  if (segments.length !== 2 || !owner || !repoWithSuffix) return null;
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
  if (!host || !path) return null;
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
export abstract class BaseGitProvider
  extends GitRepositoryReader
  implements GitProvider
{
  /**
   * Main entry point to fetch workspace configuration.
   */
  async fetchConfig(url: string): Promise<ErgogenWorkspaceBundle> {
    const parsed = this.parseUrl(url);
    const { owner, repo, branch, filePath, isRepoRoot } = parsed;
    const host = parsed.host;
    logger.info(`[GitHub] Starting fetch of ${owner}/${repo}`);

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
        { provider: this, owner, repo, host },
        locateSubmodule,
        bundle,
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

              const selectedPath = configYamls[0] ?? anyYamls[0];
              if (selectedPath === undefined) {
                throw new Error(
                  'No YAML configuration files found in repository'
                );
              }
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
              shouldLoadFootprints = configYamls.length > 0;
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
        { provider: this, owner, repo, host },
        locateSubmodule,
        bundle,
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
        const nextInQueue = queue[0];
        if (
          anyYamls.length > 0 &&
          (!nextInQueue || nextInQueue.depth > depth)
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
