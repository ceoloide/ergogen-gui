import { isFeatureEnabled } from '../../shared/platform/featureFlags';
import { NotFoundError, RateLimitError } from './gitErrors';
import type { GitInjection } from './gitProviderTypes';
import type { GitRepositoryReader } from './gitRepositoryReader';
import { logger } from '../../shared/platform/logger';

/**
 * A repository and the provider and host that serve its files.
 */
export interface RepositoryLocation {
  provider: GitRepositoryReader;
  owner: string;
  repo: string;
  host: string | undefined;
}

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

export const createBundleState = () => ({
  footprints: [] as GitInjection[],
  outlines: [] as GitInjection[],
  templates: [] as GitInjection[],
  // The commit that the repository pins for each submodule path, as the
  // listings of its footprints, outlines, and templates folders give it.
  pinnedCommits: new Map<string, string>(),
});

/**
 * Adds the files of each submodule of `holder` to `bundle`. The caller passes
 * `locateSubmodule`, because it needs the registry of providers, which this
 * module cannot import without a cycle.
 */
export const processSubmodules = async (
  holder: RepositoryLocation,
  locateSubmodule: (
    holder: RepositoryLocation,
    url: string
  ) => RepositoryLocation | null,
  bundle: ReturnType<typeof createBundleState>,
  targetBranch: string,
  footprintsPath: string,
  outlinesPath: string,
  templatesPath: string
) => {
  const { provider, owner, repo, host } = holder;
  const { footprints, outlines, templates, pinnedCommits } = bundle;
  try {
    const gitmodulesContent = await provider.fetchFileContent(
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

        const source = locateSubmodule(holder, submodule.url);
        if (!source) {
          logger.warn(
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
        let branchReason = 'the listing of its folder gives no pinned commit';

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
                logger.warn(
                  `Failed to fetch submodule footprints of ${submodule.path}`
                );
                break;
              }
            }
          }
        }
        if (readFrom) {
          logger.info(`[GitHub] Read submodule ${submodule.path} ${readFrom}`);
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
