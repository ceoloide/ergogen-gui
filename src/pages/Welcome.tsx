import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { pruneConfigBackups } from '../configs/configsStore';
import { useConfigs } from '../configs/useConfigs';
import { generateNow, setGenerating } from '../generation/generationStore';
import { getInjections, setInjections } from '../hooks/injectionStore';
import { dismiss, showError } from '../notifications/notificationStore';
import { ConfigOption } from '../examples';
import {
  startingConfiguration,
  supportedExampleOptions,
} from '../examples/supported';
import { installedEngineVersion } from '../utils/engineRequirements';
import { fetchConfigFromUrl, GitInjection } from '../utils/github';
import { RepositoryProvider, repositoryUrl } from '../utils/repositoryUrl';
import { ConflictResolutionStrategy } from '../utils/injections';
import { loadLocalFile } from '../utils/localFiles';
import { mapSeparateToInjectionsArray } from '../utils/ergogenBundleLoader';
import Button from '../atoms/Button';
import ConflictResolutionDialog from '../molecules/ConflictResolutionDialog';
import { trackError, trackEvent, classifyFileType } from '../utils/analytics';
import { reportRejection } from '../utils/reportRejection';
import { useInjectionConflictResolution } from '../hooks/useInjectionConflictResolution';
import WelcomeConfigurationCards from './WelcomeConfigurationCards';
import WelcomeRepositoryOption from './WelcomeRepositoryOption';
import {
  DropMessage,
  DropOverlay,
  Header,
  HiddenFileInput,
  OptionBox,
  OptionsContainer,
  Spinner,
  SubHeader,
  WelcomeContainer,
  WelcomePageWrapper,
} from './Welcome.styles';

type WelcomeProps = {
  createNewConfig: (config: string) => void;
  selectConfig: (id: string) => void;
};

const Welcome = ({ createNewConfig, selectConfig }: WelcomeProps) => {
  // Flatten the examples this build's engine can generate into a single list,
  // excluding the "Empty" one which has a dedicated button
  const engineVersion = installedEngineVersion();
  const allExamples: ConfigOption[] = useMemo(
    () =>
      supportedExampleOptions(engineVersion)
        .flatMap((group) => group.options)
        .filter((ex) => ex.label !== 'Empty YAML configuration'),
    [engineVersion]
  );
  const emptyConfig = startingConfiguration(engineVersion);
  const navigate = useNavigate();
  const configs = useConfigs((state) => state.configs);
  const configInput = useConfigs((state) => state.configInput);
  const [repoInput, setRepoInput] = useState('');
  const [provider, setProvider] = useState<RepositoryProvider>('github');
  const [isLocalLoading, setIsLocalLoading] = useState(false);
  const [isRepoLoading, setIsRepoLoading] = useState(false);
  const isLoading = isLocalLoading || isRepoLoading;
  const [shouldNavigate, setShouldNavigate] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const isMountedRef = useRef(true);
  const importRequestIdRef = useRef(0);
  const hasPendingImportRef = useRef(false);

  useEffect(() => {
    isMountedRef.current = true;
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      isMountedRef.current = false;
      if (hasPendingImportRef.current) {
        hasPendingImportRef.current = false;
        setGenerating(false);
      }
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  const [isDragging, setIsDragging] = useState(false);

  // Use the injection conflict resolution hook
  const {
    currentConflict,
    processInjectionsWithConflictResolution,
    handleConflictResolution: handleConflictResolutionBase,
    handleConflictCancel: handleConflictCancelBase,
    clearConflicts,
  } = useInjectionConflictResolution({
    setInjectionInput: setInjections,
    // Defer creating the saved configuration until conflicts are resolved
    // so cancelling the dialog leaves no orphaned config in storage.
    setConfigInput: createNewConfig,
    generateNow: async (config, injections, options) => {
      hasPendingImportRef.current = false;
      if (!config) {
        setGenerating(false);
      }
      await generateNow(config, injections, options);
    },
    getCurrentInjections: () => getInjections() ?? [],
    onConflictPause: () => {
      hasPendingImportRef.current = false;
      setGenerating(false);
    },
    onComplete: async () => {
      setShouldNavigate(true);
    },
    setError: showError,
  });

  // Navigate to home when config has been set
  useEffect(() => {
    const queryParameters = new URLSearchParams(window.location.search);
    const hasRemoteUrlParam =
      queryParameters.has('github') ||
      queryParameters.has('codeberg') ||
      queryParameters.has('forgejo') ||
      queryParameters.has('gitea');

    if (
      !currentConflict &&
      (shouldNavigate || hasRemoteUrlParam) &&
      configInput
    ) {
      void navigate('/');
      setShouldNavigate(false);
    }
  }, [shouldNavigate, currentConflict, configInput, navigate]);

  // Prune deleted configs on mount
  useEffect(() => {
    pruneConfigBackups();
  }, []);

  const handleSelectExample = async (configValue: string) => {
    importRequestIdRef.current += 1;
    clearConflicts();
    setIsRepoLoading(false);
    setIsLocalLoading(false);
    if (hasPendingImportRef.current) {
      hasPendingImportRef.current = false;
      setGenerating(false);
    }
    // Determine if this is the empty config
    const isEmptyConfig = configValue === emptyConfig;

    // Find the example name by searching through all examples
    let exampleName = 'unknown';
    if (isEmptyConfig) {
      exampleName = 'empty_configuration';
    } else {
      const foundExample = allExamples.find((ex) => ex.value === configValue);
      if (foundExample) {
        exampleName = foundExample.label.toLowerCase().replace(/\s+/g, '_');
      }
    }

    trackEvent('example_loaded', {
      example_name: exampleName,
      is_empty: isEmptyConfig,
    });
    createNewConfig(configValue);
    await generateNow(configValue, getInjections(), { pointsonly: false });
    setShouldNavigate(true);
  };

  const handleSelectSavedConfig = async (id: string) => {
    const cfg = configs.find((c) => c.id === id);
    if (cfg) {
      importRequestIdRef.current += 1;
      clearConflicts();
      setIsRepoLoading(false);
      setIsLocalLoading(false);
      if (hasPendingImportRef.current) {
        hasPendingImportRef.current = false;
        setGenerating(false);
      }
      selectConfig(id);
      trackEvent('saved_config_loaded', {
        stored_configs_count: configs.length,
      });
      await generateNow(cfg.config, getInjections(), { pointsonly: false });
      setShouldNavigate(true);
    }
  };

  const latestConfigs = [...configs]
    .sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    )
    .slice(0, 4);

  /**
   * Processes footprints (or any injections) with conflict resolution.
   * Converts GitInjection[] to string[][] and uses the conflict resolution hook.
   */
  const processInjections = async (
    footprints: GitInjection[],
    outlines: GitInjection[],
    templates: GitInjection[],
    config: string,
    resolution: ConflictResolutionStrategy | null = null,
    currentInjections?: string[][]
  ): Promise<void> => {
    // Convert footprints, outlines, and templates to injection array format
    const injections = mapSeparateToInjectionsArray(
      footprints,
      outlines,
      templates
    );

    // Use the hook's process function
    await processInjectionsWithConflictResolution(
      injections,
      config,
      resolution,
      currentInjections
    );
  };

  /**
   * Wrapper for handleConflictResolution that cleans up footprint-specific state.
   * The base handler already processes remaining injections internally.
   */
  const handleConflictResolution = async (
    action: ConflictResolutionStrategy,
    applyToAllConflicts: boolean
  ) => {
    // Call the base handler - it handles all remaining injections internally
    await handleConflictResolutionBase(action, applyToAllConflicts);

    // Clean up footprint-specific state after processing completes
    // (The hook manages its own internal state)
  };

  const handleConflictCancel = () => {
    hasPendingImportRef.current = false;
    handleConflictCancelBase();
    setIsLocalLoading(false);
    setIsRepoLoading(false);
    setGenerating(false);
  };

  const handleGitProvider = () => {
    if (!repoInput) return;
    const requestId = ++importRequestIdRef.current;
    clearConflicts();
    setIsLocalLoading(false);
    setIsRepoLoading(true);
    setGenerating(true); // Show progress bar during loading
    dismiss('error');

    // Track repository import provider without transmitting raw user URLs
    trackEvent('repo_loaded', {
      provider,
    });

    const target = repositoryUrl(provider, repoInput);
    if ('error' in target) {
      hasPendingImportRef.current = false;
      showError(target.error);
      trackError(
        target.error,
        false,
        'repository_load',
        'REPOSITORY_LOAD_FAILED'
      );
      setIsRepoLoading(false);
      setGenerating(false);
      return;
    }

    hasPendingImportRef.current = true;
    fetchConfigFromUrl(target.url)
      .then(async (result) => {
        if (!isMountedRef.current || requestId !== importRequestIdRef.current) {
          return;
        }
        // Show rate limit warning if present
        if (result.rateLimitWarning) {
          showError(result.rateLimitWarning);
        }

        try {
          // Process footprints with conflict resolution before creating config
          await processInjections(
            result.footprints,
            result.outlines,
            result.templates || [],
            result.config
          );
        } catch (error) {
          // If footprint processing fails, don't load the config
          throw new Error(
            `Failed to process footprints: ${error instanceof Error ? error.message : 'Unknown error'}`
          );
        }
      })
      .catch((e) => {
        if (!isMountedRef.current || requestId !== importRequestIdRef.current) {
          return;
        }
        hasPendingImportRef.current = false;
        const providerName =
          provider === 'github'
            ? 'GitHub'
            : provider === 'codeberg'
              ? 'Codeberg'
              : 'Forgejo/Gitea';
        showError(
          `Failed to load from ${providerName} repository: ${e.message}`
        );
        trackError(e, false, 'repository_load', 'REPOSITORY_LOAD_FAILED');
        dismiss('info');
        // Ensure we reset loading state and don't navigate
        setIsRepoLoading(false);
        setGenerating(false);
      })
      .finally(() => {
        if (isMountedRef.current && requestId === importRequestIdRef.current) {
          setIsRepoLoading(false);
        }
      });
  };

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileButtonClick = () => {
    fileInputRef.current?.click();
  };

  // Shared function to process a file
  const processFile = async (file: File) => {
    const requestId = ++importRequestIdRef.current;
    clearConflicts();
    setIsRepoLoading(false);
    setIsLocalLoading(true);
    setGenerating(true); // Show progress bar during file loading
    hasPendingImportRef.current = true;
    dismiss('error');

    // Report only a fixed file type, never any part of the local filename
    trackEvent('local_file_loaded', {
      file_type: classifyFileType(file.name),
      file_size: file.size,
    });

    try {
      const result = await loadLocalFile(file);
      if (!isMountedRef.current || requestId !== importRequestIdRef.current) {
        return;
      }

      // Process footprints with conflict resolution before creating config
      await processInjections(
        result.footprints,
        result.outlines,
        result.templates || [],
        result.config
      );
    } catch (error) {
      if (!isMountedRef.current || requestId !== importRequestIdRef.current) {
        return;
      }
      hasPendingImportRef.current = false;
      showError(
        `Failed to load local file: ${error instanceof Error ? error.message : 'Unknown error'}`
      );
      trackError(
        error instanceof Error ? error : String(error),
        false,
        'local_file',
        'LOCAL_FILE_LOAD_FAILED'
      );
      dismiss('info');
      // Ensure we reset loading state and don't navigate
      setIsLocalLoading(false);
      setGenerating(false);
    } finally {
      if (isMountedRef.current && requestId === importRequestIdRef.current) {
        setIsLocalLoading(false);
      }
    }
  };

  const handleLocalFile = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Reset the file input so the same file can be selected again
    event.target.value = '';

    await processFile(file);
  };

  // Drag and drop handlers
  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isLoading) return;
    setIsDragging(true);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isLoading) return;
    // Check if we're actually leaving the wrapper element
    const currentTarget = e.currentTarget as HTMLElement;
    const relatedTarget = e.relatedTarget as HTMLElement | null;

    // Only hide drag state if we're leaving the wrapper (not moving to a child)
    if (!relatedTarget || !currentTarget.contains(relatedTarget)) {
      setIsDragging(false);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isLoading) return;
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    const acceptedExtensions = ['.yaml', '.yml', '.json', '.zip', '.ekb'];

    // Find the first valid file
    const validFile = files.find((file) => {
      const fileName = file.name.toLowerCase();
      return acceptedExtensions.some((ext) => fileName.endsWith(ext));
    });

    if (validFile) {
      await processFile(validFile);
    } else if (files.length > 0) {
      // Show error if files were dropped but none were valid
      const message =
        'Invalid file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb';
      showError(message);
      trackError(message, false, 'local_file', 'LOCAL_FILE_LOAD_FAILED');
    }
  };

  const reportLoadFailure = reportRejection(
    showError,
    'Failed to load the configuration'
  );

  return (
    <WelcomePageWrapper
      $isDragging={isDragging}
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={(event) => {
        handleDrop(event).catch(reportLoadFailure);
      }}
      data-testid="welcome-page-wrapper"
    >
      <DropOverlay $isVisible={isDragging}>
        <DropMessage>Drop file here to load configuration</DropMessage>
      </DropOverlay>
      {currentConflict && (
        <ConflictResolutionDialog
          injectionName={currentConflict.name}
          injectionType={currentConflict.type}
          onResolve={(action, applyToAll) => {
            handleConflictResolution(action, applyToAll).catch(
              reportLoadFailure
            );
          }}
          onCancel={handleConflictCancel}
          data-testid="conflict-dialog"
        />
      )}
      <WelcomeContainer>
        <Header>Ergogen Web UI</Header>
        <SubHeader>
          A web-based interface for Ergogen, the ergonomic keyboard generator.
          <br />
          Start a new design below.
        </SubHeader>

        <OptionsContainer>
          <OptionBox>
            <h2>Start Fresh</h2>
            <p>Begin with a completely blank slate.</p>
            <Button
              onClick={() => {
                handleSelectExample(emptyConfig).catch(reportLoadFailure);
              }}
              aria-label="Start with empty configuration"
              data-testid="empty-config-button"
            >
              Empty Configuration
            </Button>
          </OptionBox>
          <OptionBox>
            <h2>From Local File</h2>
            <p>
              Load a configuration from your computer. Supports *.yaml, *.json,
              *.zip, and *.ekb files.
            </p>
            <HiddenFileInput
              ref={fileInputRef}
              type="file"
              accept=".yaml,.yml,.json,.zip,.ekb"
              onChange={(event) => {
                handleLocalFile(event).catch(reportLoadFailure);
              }}
              disabled={isLoading}
              aria-label="Select local file to load"
              data-testid="local-file-input"
            />
            <Button
              onClick={handleFileButtonClick}
              disabled={isLoading}
              aria-label="Select local file to load"
              data-testid="local-file-button"
            >
              {isLocalLoading ? (
                <>
                  <Spinner /> Loading...
                </>
              ) : (
                'Choose File'
              )}
            </Button>
          </OptionBox>
          <WelcomeRepositoryOption
            provider={provider}
            onProviderChange={setProvider}
            repoInput={repoInput}
            onRepoInputChange={setRepoInput}
            dropdownRef={dropdownRef}
            isDropdownOpen={isDropdownOpen}
            onDropdownOpenChange={setIsDropdownOpen}
            isLoading={isLoading}
            isRepoLoading={isRepoLoading}
            onLoad={handleGitProvider}
          />
        </OptionsContainer>

        <WelcomeConfigurationCards
          latestConfigs={latestConfigs}
          onSelectSavedConfig={(id) => {
            handleSelectSavedConfig(id).catch(reportLoadFailure);
          }}
          examples={allExamples}
          onSelectExample={(configValue) => {
            handleSelectExample(configValue).catch(reportLoadFailure);
          }}
        />
      </WelcomeContainer>
    </WelcomePageWrapper>
  );
};

export default Welcome;
