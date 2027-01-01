import { useState, useEffect, useRef } from 'react';
import { trackError } from '../utils/analytics';
import { fetchConfigFromUrl } from '../utils/github';
import { mapSeparateToInjectionsArray } from '../utils/ergogenBundleLoader';
import { logger } from '../utils/logger';
import { repositoryParameter, repositoryUrl } from '../utils/repositoryUrl';
import '../utils/codeberg';
import '../utils/forgejo';

interface UseConfigLoaderProps {
  processInjectionsWithConflictResolution: (
    newInjections: string[][],
    config: string
  ) => Promise<void>;
  setError: (error: string) => void;
  /** Shows an error about the address that a generation does not clear. */
  showAddressError: (error: string) => void;
}

export const useConfigLoader = ({
  processInjectionsWithConflictResolution,
  setError,
  showAddressError,
}: UseConfigLoaderProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const hasLoadedRef = useRef(false);

  useEffect(() => {
    const reportLoadFailure = (e: unknown) => {
      trackError(
        e instanceof Error ? e : String(e),
        false,
        'repository_load',
        'REPOSITORY_LOAD_FAILED'
      );
      showAddressError(
        `Failed to load from remote repository: ${e instanceof Error ? e.message : String(e)}`
      );
    };

    const loadInitialConfig = async () => {
      // Check for GitHub/Codeberg URL parameter
      const queryParameters = new URLSearchParams(window.location.search);
      const githubUrl = queryParameters.get('github');
      const codebergUrl = queryParameters.get('codeberg');

      let remoteUrl = repositoryParameter(queryParameters);

      if (remoteUrl) {
        if (codebergUrl && !codebergUrl.includes('codeberg.org')) {
          remoteUrl = `https://codeberg.org/${codebergUrl}`;
        } else if (githubUrl && !githubUrl.includes('github.com')) {
          remoteUrl = `https://github.com/${githubUrl}`;
        } else if (!githubUrl && !codebergUrl) {
          const target = repositoryUrl('forgejo', remoteUrl);
          if ('error' in target) {
            showAddressError(target.error);
            trackError(
              target.error,
              false,
              'repository_load',
              'REPOSITORY_LOAD_FAILED'
            );
            return;
          }
          remoteUrl = target.url;
        }

        setIsLoading(true);
        logger.info('[useConfigLoader] Loading from URL parameter:', remoteUrl);

        try {
          const result = await fetchConfigFromUrl(remoteUrl);
          logger.debug('[useConfigLoader] Fetch result:', {
            configLength: result.config.length,
            footprintsCount: result.footprints.length,
            outlinesCount: result.outlines.length,
            configPath: result.configPath,
            rateLimitWarning: result.rateLimitWarning,
          });

          // Show rate limit warning if present
          if (result.rateLimitWarning) {
            setError(result.rateLimitWarning);
          }

          // Convert footprints, outlines, and templates to injection array format
          const newInjections = mapSeparateToInjectionsArray(
            result.footprints,
            result.outlines,
            result.templates
          );

          // Process injections with conflict resolution
          await processInjectionsWithConflictResolution(
            newInjections,
            result.config
          );
        } catch (e) {
          reportLoadFailure(e);
        } finally {
          setIsLoading(false);
        }
      }
    };

    if (!hasLoadedRef.current) {
      hasLoadedRef.current = true;
      loadInitialConfig().catch(reportLoadFailure);
    }
  }, [processInjectionsWithConflictResolution, setError, showAddressError]); // Run once on mount

  return { isLoading };
};
