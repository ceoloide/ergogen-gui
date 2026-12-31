import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { theme } from '../theme/theme';
import { pruneConfigBackups } from '../configs/configsStore';
import { useConfigs } from '../configs/useConfigs';
import { useConfigContext } from '../context/ConfigContext';
import { dismiss } from '../notifications/notificationStore';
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
import GithubIcon from '../atoms/GithubIcon';
import CodebergIcon from '../atoms/CodebergIcon';
import ForgejoIcon from '../atoms/ForgejoIcon';

const Spinner = styled.div`
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top: 3px solid ${theme.colors.accent};
  width: 1.2rem;
  height: 1.2rem;
  animation: spin 1s linear infinite;
  display: inline-block;
  vertical-align: middle;
  margin-right: 0.5rem;

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
`;

const WelcomePageWrapper = styled.div<{ $isDragging?: boolean }>`
  background-color: ${theme.colors.background};
  color: ${theme.colors.white};
  flex-grow: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  position: relative;
  transition: border-color 0.2s ease;

  ${(props) =>
    props.$isDragging &&
    `
    border: 3px dashed ${theme.colors.accent};
    border-radius: 8px;
  `}
`;

const DropOverlay = styled.div<{ $isVisible: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: ${(props) => (props.$isVisible ? 'flex' : 'none')};
  align-items: center;
  justify-content: center;
  z-index: 999;
  pointer-events: none;
`;

const DropMessage = styled.div`
  background-color: ${theme.colors.backgroundLight};
  border: 3px dashed ${theme.colors.accent};
  border-radius: 8px;
  padding: 2rem;
  font-size: ${theme.fontSizes.h3};
  color: ${theme.colors.text};
  text-align: center;
`;

const WelcomeContainer = styled.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;

  @media (max-width: 640px) {
    padding: 1rem 0.5rem;
  }
`;

const Header = styled.h1`
  font-size: ${theme.fontSizes.h1};
  text-align: center;
  margin-bottom: 1rem;
`;

const SubHeader = styled.p`
  font-size: ${theme.fontSizes.lg};
  text-align: center;
  margin-bottom: 3rem;
  color: ${theme.colors.textDark};
`;

const OptionsContainer = styled.div`
  display: flex;
  gap: 2rem;
  margin-bottom: 3rem;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 900px) {
    flex-direction: column;
    gap: 1.5rem;
  }
`;

const OptionBox = styled.div`
  background-color: ${theme.colors.backgroundLight};
  padding: 2rem;
  border-radius: 8px;
  border: 1px solid ${theme.colors.border};
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  @media (max-width: 900px) {
    width: 100%;
    padding: 1.5rem 1rem;
  }

  @media (min-width: 901px) {
    max-width: 350px;
  }

  h2 {
    margin-top: 0;
    margin-bottom: 1rem;
  }

  p {
    color: ${theme.colors.textDarker};
    margin-bottom: 1.5rem;
    flex-grow: 1;
  }
`;

const RepoInputContainer = styled.div`
  display: flex;
  gap: 0.5rem;
  width: 100%;
  min-width: 0;

  button {
    flex-shrink: 0;
  }
`;

const UnifiedInputGroup = styled.div`
  display: flex;
  align-items: stretch;
  flex: 1;
  min-width: 0;
  background-color: ${theme.colors.backgroundLighter};
  border: 1px solid ${theme.colors.border};
  border-radius: 6px;
  box-sizing: border-box;
  transition: border-color 0.15s ease-in-out;

  &:focus-within {
    border-color: ${theme.colors.accent};
  }
`;

const CustomDropdownContainer = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  flex-shrink: 0;
  user-select: none;
`;

const DropdownTrigger = styled.button`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  background: transparent;
  border: none;
  padding: 0 0.5rem 0 0.75rem;
  cursor: pointer;
  height: 100%;
  color: ${theme.colors.white};

  transition: background-color 0.15s ease-in-out;
  border-top-left-radius: 5px;
  border-bottom-left-radius: 5px;

  &:hover {
    background-color: ${theme.colors.buttonHover};
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  svg {
    width: 18px;
    height: 18px;
    display: block;
  }

  .material-symbols-outlined {
    font-size: 18px;
    color: ${theme.colors.textDarker};
    display: block;
    margin-right: -0.15rem;
  }
`;

const DropdownDivider = styled.div`
  width: 1px;
  background-color: ${theme.colors.border};
  margin: 0.75rem 0;
  flex-shrink: 0;
`;

const UnifiedInput = styled.input`
  flex: 1;
  min-width: 0;
  background: transparent;
  border: none;
  padding: 1rem 1rem 1rem 0.5rem;
  color: ${theme.colors.text};
  font-family: ${theme.fonts.body};
  font-size: ${theme.fontSizes.base};
  outline: none;

  &::selection {
    background-color: ${theme.colors.accent};
    color: ${theme.colors.white};
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
`;

const DropdownMenu = styled.div`
  position: absolute;
  top: 105%;
  left: 0;
  background-color: ${theme.colors.backgroundLight};
  border: 1px solid ${theme.colors.border};
  border-radius: 6px;
  padding: 0.25rem 0;
  min-width: 130px;
  z-index: 105;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
`;

const DropdownItem = styled.div<{ $active?: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 0.75rem;
  font-size: ${theme.fontSizes.bodySmall || '13px'};
  color: ${({ $active }) =>
    $active ? theme.colors.white : theme.colors.textDark};
  background-color: ${({ $active }) =>
    $active ? theme.colors.accent : 'transparent'};
  cursor: pointer;

  &:hover,
  &:focus-visible {
    background-color: ${({ $active }) =>
      $active ? theme.colors.accent : theme.colors.backgroundLighter};
    color: ${theme.colors.white};
  }

  svg {
    width: 16px;
    height: 16px;
    color: currentColor;
    display: block;
  }
`;

const LoadButton = styled(Button)`
  aspect-ratio: 1 / 1;
  padding: 1rem;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border-radius: 0 5px 5px 0;
  height: 100%;

  &:active {
    transform: none;
    outline: none;
  }

  svg,
  .material-symbols-outlined {
    display: block;
    font-size: 18px;
  }

  ${Spinner} {
    margin-right: 0;
  }
`;

const HiddenFileInput = styled.input`
  display: none;
`;

const ExamplesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
`;

const ExampleCard = styled.div`
  background-color: ${theme.colors.backgroundLight};
  border-radius: 8px;
  border: 1px solid ${theme.colors.border};
  cursor: pointer;
  transition:
    transform 0.2s,
    box-shadow 0.2s;
  overflow: hidden;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  }
`;

const ExampleImage = styled.img`
  width: 100%;
  height: 150px;
  object-fit: contain;
  padding: 8px;
  box-sizing: border-box;
  background-color: ${theme.colors.backgroundLighter};
`;

const ExampleName = styled.div`
  padding: 1rem;
  font-weight: ${theme.fontWeights.semiBold};
  text-align: center;
`;

const ExampleSvgWrapper = styled.div`
  width: 100%;
  height: 150px;
  padding: 8px;
  box-sizing: border-box;
  background-color: ${theme.colors.backgroundLighter};
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }
`;

const FallbackIconContainer = styled.div`
  width: 100%;
  height: 150px;
  box-sizing: border-box;
  background-color: ${theme.colors.backgroundLighter};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.textDarker};

  .material-symbols-outlined {
    font-size: 4rem;
  }
`;

/** The providers of the menu `Repository provider source`, in its order. */
const providerOptions: {
  value: RepositoryProvider;
  name: string;
  Icon: React.ComponentType;
}[] = [
  { value: 'github', name: 'GitHub', Icon: GithubIcon },
  { value: 'codeberg', name: 'Codeberg', Icon: CodebergIcon },
  { value: 'forgejo', name: 'Forgejo', Icon: ForgejoIcon },
];

/**
 * A ref that focuses its element when the element mounts. It stays outside the
 * component because React calls a ref again when its identity changes.
 */
const focusOnMount = (element: HTMLElement | null) => element?.focus();

const Welcome = () => {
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
  const configContext = useConfigContext();
  const configs = useConfigs((state) => state.configs);
  const configInput = useConfigs((state) => state.configInput);
  const [repoInput, setRepoInput] = useState('');
  const [provider, setProvider] = useState<RepositoryProvider>('github');
  const [isLocalLoading, setIsLocalLoading] = useState(false);
  const [isRepoLoading, setIsRepoLoading] = useState(false);
  const isLoading = isLocalLoading || isRepoLoading;
  const [shouldNavigate, setShouldNavigate] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownTriggerRef = useRef<HTMLButtonElement>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const { name: selectedProviderName, Icon: SelectedProviderIcon } =
    providerOptions.find(({ value }) => value === provider)!;

  const closeDropdown = () => {
    dropdownTriggerRef.current?.focus();
    setIsDropdownOpen(false);
  };

  const chooseProvider = (value: RepositoryProvider) => {
    setProvider(value);
    closeDropdown();
  };

  const handleTriggerKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      setIsDropdownOpen(true);
    }
  };

  const handleOptionKeyDown = (
    e: React.KeyboardEvent<HTMLElement>,
    value: RepositoryProvider
  ) => {
    // The browser then moves the focus from the trigger to the next control.
    if (e.key === 'Tab') {
      closeDropdown();
      return;
    }
    const { previousElementSibling, nextElementSibling } = e.currentTarget;
    switch (e.key) {
      case 'ArrowDown':
        (nextElementSibling as HTMLElement | null)?.focus();
        break;
      case 'ArrowUp':
        (previousElementSibling as HTMLElement | null)?.focus();
        break;
      case 'Enter':
      case ' ':
        chooseProvider(value);
        break;
      case 'Escape':
        closeDropdown();
        break;
      default:
        return;
    }
    // Keeps the page from scrolling, and the key from pressing the trigger,
    // which now has the focus.
    e.preventDefault();
  };

  const isMountedRef = useRef(true);
  const importRequestIdRef = useRef(0);
  const hasPendingImportRef = useRef(false);
  const configContextRef = useRef(configContext);
  configContextRef.current = configContext;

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
        configContextRef.current?.setIsGenerating(false);
      }
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  const [isDragging, setIsDragging] = useState(false);

  const handleRepoInputChange = (val: string) => {
    setRepoInput(val);
    if (val.includes('github.com/')) {
      setProvider('github');
    } else if (val.includes('codeberg.org/')) {
      setProvider('codeberg');
    } else if (val.startsWith('http://') || val.startsWith('https://')) {
      setProvider('forgejo');
    } else if (
      val.includes('/') &&
      !val.includes('github.com/') &&
      !val.includes('codeberg.org/') &&
      val.split('/')[0]?.includes('.')
    ) {
      setProvider('forgejo');
    }
  };

  // Use the injection conflict resolution hook
  const {
    currentConflict,
    processInjectionsWithConflictResolution,
    handleConflictResolution: handleConflictResolutionBase,
    handleConflictCancel: handleConflictCancelBase,
    clearConflicts,
  } = useInjectionConflictResolution({
    setInjectionInput: (injections) =>
      configContext?.setInjectionInput(injections),
    // Defer creating the saved configuration until conflicts are resolved
    // so cancelling the dialog leaves no orphaned config in storage.
    setConfigInput: (config) => {
      configContext?.createNewConfig(config);
    },
    generateNow: async (config, injections, options) => {
      hasPendingImportRef.current = false;
      if (configContext) {
        if (!config) {
          configContext.setIsGenerating(false);
        }
        await configContext.generateNow(config, injections, options);
      }
    },
    getCurrentInjections: () => configContext?.injectionInput || [],
    onConflictPause: () => {
      hasPendingImportRef.current = false;
      configContext?.setIsGenerating(false);
    },
    onComplete: async () => {
      setShouldNavigate(true);
    },
    setError: (error) => configContext?.setError(error),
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
    if (configContext) {
      importRequestIdRef.current += 1;
      clearConflicts();
      setIsRepoLoading(false);
      setIsLocalLoading(false);
      if (hasPendingImportRef.current) {
        hasPendingImportRef.current = false;
        configContext.setIsGenerating(false);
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
      configContext.createNewConfig(configValue);
      await configContext.generateNow(
        configValue,
        configContext.injectionInput,
        { pointsonly: false }
      );
      setShouldNavigate(true);
    }
  };

  const handleSelectSavedConfig = async (id: string) => {
    if (configContext) {
      const cfg = configs.find((c) => c.id === id);
      if (cfg) {
        importRequestIdRef.current += 1;
        clearConflicts();
        setIsRepoLoading(false);
        setIsLocalLoading(false);
        if (hasPendingImportRef.current) {
          hasPendingImportRef.current = false;
          configContext.setIsGenerating(false);
        }
        configContext.selectConfig(id);
        trackEvent('saved_config_loaded', {
          stored_configs_count: configs.length,
        });
        await configContext.generateNow(
          cfg.config,
          configContext.injectionInput,
          { pointsonly: false }
        );
        setShouldNavigate(true);
      }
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
    if (!configContext) {
      throw new Error('Configuration context not available');
    }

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
    configContext?.setIsGenerating(false);
  };

  const handleGitProvider = () => {
    if (!repoInput || !configContext) return;
    const { setError, setIsGenerating } = configContext;
    const requestId = ++importRequestIdRef.current;
    clearConflicts();
    setIsLocalLoading(false);
    setIsRepoLoading(true);
    setIsGenerating(true); // Show progress bar during loading
    dismiss('error');

    // Track repository import provider without transmitting raw user URLs
    trackEvent('repo_loaded', {
      provider,
    });

    const target = repositoryUrl(provider, repoInput);
    if ('error' in target) {
      hasPendingImportRef.current = false;
      setError(target.error);
      trackError(
        target.error,
        false,
        'repository_load',
        'REPOSITORY_LOAD_FAILED'
      );
      setIsRepoLoading(false);
      setIsGenerating(false);
      return;
    }

    hasPendingImportRef.current = true;
    fetchConfigFromUrl(target.url)
      .then(async (result) => {
        if (!isMountedRef.current || requestId !== importRequestIdRef.current) {
          return;
        }
        if (configContext) {
          // Show rate limit warning if present
          if (result.rateLimitWarning) {
            setError(result.rateLimitWarning);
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
        setError(
          `Failed to load from ${providerName} repository: ${e.message}`
        );
        trackError(e, false, 'repository_load', 'REPOSITORY_LOAD_FAILED');
        dismiss('info');
        // Ensure we reset loading state and don't navigate
        setIsRepoLoading(false);
        setIsGenerating(false);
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
    if (!configContext) return;

    const { setError, setIsGenerating } = configContext;
    const requestId = ++importRequestIdRef.current;
    clearConflicts();
    setIsRepoLoading(false);
    setIsLocalLoading(true);
    setIsGenerating(true); // Show progress bar during file loading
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
      setError(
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
      setIsGenerating(false);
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
      if (configContext) {
        const message =
          'Invalid file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb';
        configContext.setError(message);
        trackError(message, false, 'local_file', 'LOCAL_FILE_LOAD_FAILED');
      }
    }
  };

  const reportLoadFailure = reportRejection(
    configContext?.setError,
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
          <OptionBox>
            <h2>From Repo</h2>
            <p>
              Link to a YAML config file on a Git provider (e.g. GitHub,
              Codeberg, Forgejo), or simply a repository name like
              &quot;user/repo&quot;.
            </p>
            <RepoInputContainer>
              <UnifiedInputGroup>
                <CustomDropdownContainer ref={dropdownRef}>
                  <DropdownTrigger
                    ref={dropdownTriggerRef}
                    type="button"
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    onKeyDown={handleTriggerKeyDown}
                    disabled={isLoading}
                    aria-label={`Repository provider source: ${selectedProviderName}`}
                    aria-haspopup="listbox"
                    aria-expanded={isDropdownOpen}
                  >
                    <SelectedProviderIcon />
                    <span className="material-symbols-outlined">
                      arrow_drop_down
                    </span>
                  </DropdownTrigger>
                  {isDropdownOpen && (
                    <DropdownMenu
                      role="listbox"
                      aria-label="Repository provider source"
                    >
                      {providerOptions.map(({ value, name, Icon }) => (
                        <DropdownItem
                          key={value}
                          ref={value === provider ? focusOnMount : undefined}
                          role="option"
                          aria-selected={value === provider}
                          tabIndex={-1}
                          $active={value === provider}
                          onClick={() => chooseProvider(value)}
                          onKeyDown={(e) => handleOptionKeyDown(e, value)}
                        >
                          <Icon />
                          {name}
                        </DropdownItem>
                      ))}
                    </DropdownMenu>
                  )}
                </CustomDropdownContainer>
                <DropdownDivider />
                <UnifiedInput
                  placeholder={
                    provider === 'forgejo' ? 'host/user/repo' : 'user/repo'
                  }
                  value={repoInput}
                  onChange={(e) => handleRepoInputChange(e.target.value)}
                  onKeyDown={(e) => {
                    if (
                      e.key === 'Enter' &&
                      !isLoading &&
                      repoInput.trim() !== ''
                    ) {
                      e.preventDefault();
                      handleGitProvider();
                    }
                  }}
                  disabled={isLoading}
                  aria-label="Repository URL or path"
                  data-testid="repo-input"
                />
                <LoadButton
                  onClick={handleGitProvider}
                  disabled={isLoading || !repoInput}
                  aria-label="Load configuration from repository"
                  data-testid="repo-load-button"
                >
                  {isRepoLoading ? (
                    <Spinner />
                  ) : (
                    <span
                      className="material-symbols-outlined"
                      style={{ display: 'block' }}
                    >
                      cloud_download
                    </span>
                  )}
                </LoadButton>
              </UnifiedInputGroup>
            </RepoInputContainer>
          </OptionBox>
        </OptionsContainer>

        {latestConfigs.length > 0 && (
          <>
            <h2
              style={{
                textAlign: 'center',
                marginBottom: '2rem',
                fontSize: theme.fontSizes.h2,
              }}
            >
              Pick up where you left
            </h2>
            <ExamplesGrid style={{ marginBottom: '3rem' }}>
              {latestConfigs.map((cfg) => (
                <ExampleCard
                  key={cfg.id}
                  onClick={() => {
                    handleSelectSavedConfig(cfg.id).catch(reportLoadFailure);
                  }}
                  aria-label={`Load ${cfg.name} configuration`}
                  data-testid={`saved-config-${cfg.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {cfg.previewSvg ? (
                    <ExampleSvgWrapper
                      dangerouslySetInnerHTML={{ __html: cfg.previewSvg }}
                    />
                  ) : (
                    <FallbackIconContainer>
                      <span className="material-symbols-outlined">
                        keyboard_off
                      </span>
                    </FallbackIconContainer>
                  )}
                  <ExampleName>{cfg.name}</ExampleName>
                </ExampleCard>
              ))}
            </ExamplesGrid>
          </>
        )}

        {allExamples.length > 0 && (
          <>
            <h2
              style={{
                textAlign: 'center',
                marginBottom: '2rem',
                fontSize: theme.fontSizes.h2,
              }}
            >
              Or start from an example
            </h2>

            <ExamplesGrid>
              {allExamples.map((example) => (
                <ExampleCard
                  key={example.label}
                  onClick={() => {
                    handleSelectExample(example.value).catch(reportLoadFailure);
                  }}
                  aria-label={`Load ${example.label} example`}
                  data-testid={`example-${example.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <ExampleImage
                    src={`${import.meta.env.BASE_URL}images/previews/${example.label.toLowerCase().replace(/[\s()]/g, '_')}.svg`}
                    alt={`${example.label} preview`}
                  />
                  <ExampleName>{example.label}</ExampleName>
                </ExampleCard>
              ))}
            </ExamplesGrid>
          </>
        )}
      </WelcomeContainer>
    </WelcomePageWrapper>
  );
};

export default Welcome;
