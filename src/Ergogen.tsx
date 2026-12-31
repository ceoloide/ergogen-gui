import {
  memo,
  useEffect,
  useRef,
  useState,
  ChangeEvent,
  SetStateAction,
  Dispatch,
} from 'react';
import styled from 'styled-components';
import { useHotkeys } from 'react-hotkeys-hook';

import ConfigEditor from './molecules/ConfigEditor';
import InjectionEditor from './molecules/InjectionEditor';
import Downloads from './molecules/Downloads';
import Injections from './molecules/Injections';
import FilePreview from './molecules/FilePreview';
import ResizablePanel from './molecules/ResizablePanel';
import { Preview } from './types/preview';

import { useConfigContext } from './context/ConfigContext';
import { setPanels } from './panels/panelStore';
import { usePanels } from './panels/usePanels';
import { useSetting } from './settings/useSetting';
import { getLatestConfigInput } from './utils/generationHelpers';
import { previewKind, resolvePreview } from './utils/preview';
import { isMacOS } from './utils/platform';
import Input from './atoms/Input';
import { Injection } from './atoms/InjectionRow';
import GenOption from './atoms/GenOption';
import OutlineIconButton from './atoms/OutlineIconButton';
import GrowButton from './atoms/GrowButton';
import Title from './atoms/Title';
import { theme } from './theme/theme';
import { SettingsCard, SettingsGroupTitle } from './atoms/SettingsLayout';
import OfflineOption from './atoms/OfflineOption';
import type { PwaState } from './App';

import { classifyInjectionType, trackEvent } from './utils/analytics';
import { DEFAULT_AUTOROUTING_SETTINGS } from './utils/jlcpcbRules';
import { reportRejection } from './utils/reportRejection';
import ShareDialog from './molecules/ShareDialog';
import AutoroutingSettingsPanel from './molecules/AutoroutingSettingsPanel';
import { createZip } from './utils/zip';

// Shortcut key sub-label styled component
const ShortcutKey = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${theme.colors.accentSecondary};
  border-radius: 6px;
  padding: 0 0.5em;
  margin-left: 1em;
  font-family: ${theme.fonts.body};
  font-size: ${theme.fontSizes.bodySmall};
  height: 1.7em;
  min-width: 2.2em;
  color: ${theme.colors.white};
  box-sizing: border-box;
  user-select: none;
`;

// Utility to get the correct shortcut for the user's OS
function getShortcutLabel() {
  return (
    <>
      <span>{isMacOS() ? '⌘' : 'Ctrl'}&nbsp;⏎</span>
    </>
  );
}

/**
 * A container for a sub-header, designed to be displayed on smaller screens.
 */
const SubHeaderContainer = styled.div`
  width: 100%;
  height: 3em;
  display: none;
  align-items: center;
  border-bottom: 1px solid ${theme.colors.border};
  flex-direction: row;
  gap: 10px;
  padding: 0 1rem;
  flex-shrink: 0;

  @media (max-width: 639px) {
    display: flex;
    padding: 0 0.5rem;
  }
`;

/**
 * A spacer component that grows to fill available space in a flex container.
 */
const Spacer = styled.div`
  flex-grow: 1;
`;

const SubHeaderResponsiveIconButton = styled(OutlineIconButton)`
  display: none;

  @media (max-width: 475px) {
    display: flex;
  }
`;

/**
 * A styled button with a green background, used for primary actions on mobile.
 */
const GenerateIconButton = styled.button`
  background-color: ${theme.colors.accentSecondary};
  transition: background-color 0.15s ease-in-out;
  border: none;
  border-radius: 6px;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  cursor: pointer;
  height: 34px;
  font-family: ${theme.fonts.body};
  padding: 8px 12px !important;

  .material-symbols-outlined {
    font-size: ${theme.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${theme.colors.accentDark};
  }
`;

/**
 * A container for editor components, ensuring it fills available space.
 */
const EditorContainer = styled.div`
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  width: 100%;
  flex-grow: 1;
`;

/**
 * A container for action buttons, hidden on smaller screens.
 */
const ButtonContainer = styled.div`
  display: flex;
  gap: 10px;
  align-items: stretch;
  padding: 10px;

  @media (max-width: 639px) {
    display: none;
  }
`;

/**
 * The main wrapper for the entire Ergogen application UI.
 */
const ErgogenWrapper = styled.div`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  height: 100%;
  overflow: hidden;
  padding: 0;
`;

/**
 * A styled version of the FilePreview component.
 */
const StyledFilePreview = styled(FilePreview)`
  height: 100%;
`;

const ScrollablePanelContainer = styled.div`
  height: 100%;
  overflow-y: auto;
`;

/**
 * A styled version of the ConfigEditor component. The memo keeps the editor
 * from rendering again when a panel beside it opens or closes.
 */
const StyledConfigEditor = memo(styled(ConfigEditor)`
  position: relative;
  flex-grow: 1;
  min-height: 0;
`);

const OptionContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
`;

const SettingsPaneContainer = styled.div`
  height: 100%;
  overflow-y: auto;
  padding: 0.5rem;

  @media (min-width: 640px) {
    padding: 1rem;
  }
`;

const OptionHint = styled.p`
  margin: 0;
  padding: 0 1rem 0.75rem;
  color: ${theme.colors.textDarker};
  font-size: ${theme.fontSizes.sm};
  line-height: 1.4;
`;

const MobileEditorHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (min-width: 640px) {
    display: none;
  }
`;

const MobileCloseButton = styled.button`
  background: none;
  border: none;
  color: ${theme.colors.textDark};
  cursor: pointer;
  padding: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  transition:
    background-color 0.15s ease-in-out,
    color 0.15s ease-in-out;

  .material-symbols-outlined {
    font-size: ${theme.fontSizes.iconLarge};
  }

  &:hover {
    background-color: ${theme.colors.buttonHover};
    color: ${theme.colors.text};
  }

  @media (min-width: 640px) {
    display: none;
  }
`;

/**
 * A container for the right pane that takes remaining space.
 */
const RightPane = styled.div<{ $fullWidth?: boolean }>`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: row;

  @media (max-width: 639px) {
    width: ${(props) => (props.$fullWidth ? '100%' : 'auto')};
  }
`;

/**
 * A container for nested right pane content.
 */
const NestedRightPane = styled.div`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
`;

/**
 * A flex container that allows its children to wrap and grow.
 */
const FlexContainer = styled.div`
  display: flex;
  height: 100%;
  min-height: 0;
  width: 100%;
`;

/**
 * The main component of the Ergogen application.
 * It orchestrates the layout, state management, and interaction between the config editor,
 * previews, download lists, and settings panels.
 *
 * @returns {JSX.Element | null} The rendered Ergogen application UI, or null if the config context is not available.
 */
type ErgogenProps = {
  pwaState?: PwaState;
};

const Ergogen = ({ pwaState }: ErgogenProps) => {
  // Calculate initial widths based on viewport
  const getInitialLeftWidth = () => Math.max(200, window.innerWidth * 0.33);
  const getInitialRightWidth = () => Math.max(150, window.innerWidth * 0.15);
  const getInitialSettingsWidth = () => Math.max(350, window.innerWidth * 0.15);

  /**
   * State for the currently displayed file preview.
   * @type {Preview}
   */
  const [preview, setPreviewKey] = useState<Preview>({
    key: 'demo.svg',
    extension: 'svg',
    content: '',
  });

  const [showShareDialog, setShowShareDialog] = useState(false);

  /**
   * Wrapper function to set preview and hide downloads panel.
   * Only hides downloads panel on mobile (when showConfig is false).
   */
  const handleSetPreview: Dispatch<SetStateAction<Preview>> = (newPreview) => {
    setPreviewKey(newPreview);
    if (!showConfig) {
      setPanels({ showDownloads: false });
    }
  };

  /**
   * State for the custom injection currently being edited in the settings panel.
   * @type {Injection}
   */
  const [injectionToEdit, setInjectionToEdit] = useState({
    key: -1,
    type: '',
    name: '',
    content: '',
  });

  /**
   * State to track if we're showing the injection editor on mobile.
   * Only used when showConfig is false (mobile view).
   */
  const [showMobileEditor, setShowMobileEditor] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 639);

  /**
   * State for the selected example from the dropdown menu.
   * @type {ConfigOption | null}
   */
  const configContext = useConfigContext();
  const showSettings = usePanels((panels) => panels.showSettings);
  const showConfig = usePanels((panels) => panels.showConfig);
  const showDownloads = usePanels((panels) => panels.showDownloads);
  const [debug, setDebug] = useSetting('debug');
  const [autoGen, setAutoGen] = useSetting('autoGen');
  const [autoGen3D, setAutoGen3D] = useSetting('autoGen3D');
  const [kicanvasPreview, setKicanvasPreview] = useSetting('kicanvasPreview');
  const [stlPreview, setStlPreview] = useSetting('stlPreview');
  const [autorouting] = useSetting('autorouting');
  const [autoroutingSettings, setAutoroutingSettings] = useSetting(
    'autoroutingSettings'
  );
  const [sendUsageMetrics, setSendUsageMetrics] =
    useSetting('sendUsageMetrics');
  // Without a build-time GA4 tag ID, analytics never loads, so the Privacy
  // switch would only suggest collection that cannot happen.
  const hasAnalyticsTagId = Boolean(import.meta.env.VITE_GTAG_ID);

  // Track screen size changes
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 639);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useHotkeys(
    isMacOS() ? 'meta+enter' : 'ctrl+enter',
    (event) => {
      if ((event?.target as Element | null)?.closest?.('.monaco-editor')) {
        return;
      }
      if (configContext) {
        trackEvent('shortcut_used', { action: 'generate' });
        configContext
          .generateNow(
            getLatestConfigInput(configContext),
            configContext.injectionInput,
            { pointsonly: false, isManual: true }
          )
          .catch(reportRejection(configContext.setError, 'Failed to generate'));
      }
    },
    {
      enableOnFormTags: true,
      preventDefault: true,
      ignoreEventWhen: (event) =>
        Boolean((event.target as Element | null)?.closest?.('.monaco-editor')),
    }
  );

  /**
   * Effect to handle changes to the injection being edited.
   * It updates the main injection list in the context when an injection is created or modified.
   */
  useEffect(() => {
    if (injectionToEdit.key === -1) return;
    if (injectionToEdit.name === '') return;
    if (injectionToEdit.content === '') return;
    const editedInjection = [
      injectionToEdit.type,
      injectionToEdit.name,
      injectionToEdit.content,
    ];
    let injections: string[][] = [];
    if (Array.isArray(configContext?.injectionInput)) {
      injections = [...configContext.injectionInput];
    }
    const nextIndex = injections.length;
    if (nextIndex === 0 || nextIndex === injectionToEdit.key) {
      // This is a new injection to add
      injections.push(editedInjection);
      setInjectionToEdit({ ...injectionToEdit, key: nextIndex });
    } else {
      const existingInjection = injections[injectionToEdit.key];
      if (!existingInjection) {
        return;
      }
      if (
        existingInjection[0] === injectionToEdit.type &&
        existingInjection[1] === injectionToEdit.name &&
        existingInjection[2] === injectionToEdit.content
      ) {
        // Nothing was changed
        return;
      }
      injections = injections.map((existingInjection, i) => {
        if (i === injectionToEdit.key) {
          return editedInjection;
        } else {
          return existingInjection;
        }
      });
    }
    configContext?.setInjectionInput(injections);
  }, [configContext, injectionToEdit]);

  // Track preview changes.
  // `results` is replaced on every (auto-)generation and STL conversion, so we
  // remember the last tracked preview and only fire when the user actually
  // switches to a different file, rather than on every regeneration.
  // Results are cleared (set to null) when a config is selected, created,
  // duplicated or loaded from a shared link, so we reset the memory then to
  // track the first preview of the newly loaded config.
  const latestConfigInput = getLatestConfigInput(configContext);
  const resolvedPreview = resolvePreview(
    configContext?.results,
    preview.key,
    preview.extension,
    latestConfigInput
  );

  const lastTrackedPreviewRef = useRef<string | null>(null);
  const hasResults = Boolean(configContext?.results);
  useEffect(() => {
    if (!hasResults) {
      lastTrackedPreviewRef.current = null;
      return;
    }
    if (!resolvedPreview.key || !resolvedPreview.extension) return;
    const previewId = `${resolvedPreview.key}|${resolvedPreview.extension}`;
    if (lastTrackedPreviewRef.current === previewId) return;
    lastTrackedPreviewRef.current = previewId;
    trackEvent('preview_loaded', {
      preview_type: resolvedPreview.extension,
      preview_kind: previewKind(resolvedPreview.key),
    });
  }, [resolvedPreview.key, resolvedPreview.extension, hasResults]);

  if (!configContext) return null;

  /**
   * Handles changes to the name input field for the injection being edited.
   * @param {ChangeEvent<HTMLInputElement>} e - The input change event.
   */
  const handleInjectionNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    const newInjectionToEdit = {
      ...injectionToEdit,
      name: e.target.value,
    };
    setInjectionToEdit(newInjectionToEdit);
  };

  /**
   * Handles the deletion of a custom injection from the list.
   * @param {Injection} injectionToDelete - The injection object to be deleted.
   */
  const handleDeleteInjection = (injectionToDelete: Injection) => {
    if (!Array.isArray(configContext?.injectionInput)) return;
    trackEvent('injection_deleted', {
      injection_type: classifyInjectionType(injectionToDelete.type),
    });
    const injections = [...configContext.injectionInput].filter((e, i) => {
      return i !== injectionToDelete.key;
    });
    configContext.setInjectionInput(injections);
    // Reset or re-index the currently edited injection if it was affected by the deletion.
    if (injectionToEdit.key === injectionToDelete.key) {
      const emptyInjection = { key: -1, type: '', name: '', content: '' };
      setInjectionToEdit(emptyInjection);
    } else if (injectionToEdit.key >= injectionToDelete.key) {
      const reIndexedInjection = {
        ...injectionToEdit,
        key: injectionToEdit.key - 1,
      };
      setInjectionToEdit(reIndexedInjection);
    }
  };

  /**
   * Triggers a browser download of the current configuration as a 'config.yaml' file.
   */
  const handleDownload = () => {
    const latestConfig =
      configContext.getRealtimeConfigInput?.() ?? configContext.configInput;
    if (latestConfig === undefined) {
      return;
    }
    trackEvent('download_button_clicked', {
      download_type: 'yaml',
      source: 'editor',
    });
    const element = document.createElement('a');
    const file = new Blob([latestConfig], { type: 'text/yaml' });
    element.href = URL.createObjectURL(file);
    element.download = 'config.yaml';
    document.body.appendChild(element);
    element.click();
    URL.revokeObjectURL(element.href);
    document.body.removeChild(element);
  };

  const handleShare = () => {
    if (!latestConfigInput) {
      return;
    }

    trackEvent('share_button_clicked', {
      has_injections: !!configContext.injectionInput?.length,
      injections_count: configContext.injectionInput?.length || 0,
      source: 'subheader',
    });

    setShowShareDialog(true);
  };

  const handleDownloadArchive = () => {
    if (
      !configContext.results ||
      !latestConfigInput ||
      configContext.isGenerating ||
      configContext.isJscadConverting
    ) {
      return;
    }
    trackEvent('archive_single_downloaded', {
      has_injections: !!configContext.injectionInput?.length,
      injections_count: configContext.injectionInput?.length || 0,
      stored_configs_count: configContext.configs?.length || 0,
      source: 'subheader',
    });
    createZip(
      configContext.results,
      latestConfigInput,
      configContext.injectionInput,
      debug,
      stlPreview
    ).catch(
      reportRejection(configContext.setError, 'Failed to create the archive')
    );
  };

  const handleGenerate = () => {
    configContext
      .generateNow(latestConfigInput, configContext.injectionInput, {
        pointsonly: false,
        isManual: true,
      })
      .catch(reportRejection(configContext.setError, 'Failed to generate'));
  };

  return (
    <>
      {showShareDialog && (
        <ShareDialog
          config={latestConfigInput}
          injections={configContext.injectionInput || []}
          onClose={() => setShowShareDialog(false)}
        />
      )}
      <ErgogenWrapper>
        {!showSettings && (
          <SubHeaderContainer>
            <OutlineIconButton
              className={showConfig ? 'active' : ''}
              onClick={() => setPanels({ showConfig: true })}
              aria-label="Show configuration panel"
              data-testid="mobile-config-button"
            >
              Config
            </OutlineIconButton>
            <OutlineIconButton
              className={!showConfig ? 'active' : ''}
              onClick={() => setPanels({ showConfig: false })}
              aria-label="Show outputs panel"
              data-testid="mobile-outputs-button"
            >
              Outputs
            </OutlineIconButton>
            <Spacer />
            {showConfig && (
              <>
                <GenerateIconButton
                  onClick={handleGenerate}
                  aria-label="Generate configuration"
                  data-testid="mobile-generate-button"
                >
                  <span className="material-symbols-outlined">refresh</span>
                </GenerateIconButton>
                <SubHeaderResponsiveIconButton
                  onClick={handleShare}
                  disabled={!latestConfigInput}
                  aria-label="Share configuration"
                  data-testid="mobile-share-button"
                >
                  <span className="material-symbols-outlined">share</span>
                </SubHeaderResponsiveIconButton>
                <OutlineIconButton
                  onClick={handleDownload}
                  aria-label="Download configuration"
                  data-testid="mobile-download-button"
                >
                  <span className="material-symbols-outlined">download</span>
                </OutlineIconButton>
              </>
            )}
            {!showConfig && (
              <>
                <SubHeaderResponsiveIconButton
                  onClick={handleDownloadArchive}
                  disabled={
                    configContext.isGenerating ||
                    configContext.isJscadConverting
                  }
                  aria-label="Download archive of all generated files"
                  data-testid="mobile-download-outputs-button"
                >
                  <span className="material-symbols-outlined">archive</span>
                </SubHeaderResponsiveIconButton>
                <OutlineIconButton
                  onClick={() => setPanels({ showDownloads: !showDownloads })}
                  aria-label={
                    showDownloads
                      ? 'Hide downloads panel'
                      : 'Show downloads panel'
                  }
                  data-testid="mobile-downloads-toggle-button"
                >
                  <span className="material-symbols-outlined">
                    {showDownloads ? 'expand_content' : 'collapse_content'}
                  </span>
                </OutlineIconButton>
              </>
            )}
          </SubHeaderContainer>
        )}
        <FlexContainer>
          {!showSettings ? (
            <>
              {showConfig && (
                <ResizablePanel
                  initialWidth={getInitialLeftWidth()}
                  minWidth={250}
                  maxWidth="60%"
                  side="left"
                  data-testid="config-panel"
                >
                  <EditorContainer>
                    <StyledConfigEditor data-testid="config-editor" />
                    <ButtonContainer>
                      <GrowButton
                        onClick={handleGenerate}
                        aria-label="Generate configuration"
                        data-testid="generate-button"
                      >
                        <span
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            width: '100%',
                            justifyContent: 'center',
                          }}
                        >
                          <span>Generate</span>
                          <ShortcutKey>{getShortcutLabel()}</ShortcutKey>
                        </span>
                      </GrowButton>
                      <OutlineIconButton
                        onClick={handleDownload}
                        aria-label="Download configuration"
                        data-testid="download-config-button"
                      >
                        <span className="material-symbols-outlined">
                          download
                        </span>
                      </OutlineIconButton>
                    </ButtonContainer>
                  </EditorContainer>
                </ResizablePanel>
              )}
              <RightPane $fullWidth={!showConfig}>
                {showDownloads ? (
                  <>
                    <NestedRightPane>
                      <StyledFilePreview
                        data-testid={`${resolvedPreview.key}-file-preview`}
                        previewExtension={resolvedPreview.extension}
                        previewKey={`${resolvedPreview.key}-${configContext.resultsVersion}`}
                        previewContent={resolvedPreview.content}
                      />
                    </NestedRightPane>
                    <ResizablePanel
                      initialWidth={getInitialRightWidth()}
                      minWidth={105}
                      maxWidth="30%"
                      side="right"
                      data-testid="downloads-panel"
                    >
                      <ScrollablePanelContainer>
                        <Downloads
                          setPreview={handleSetPreview}
                          previewKey={resolvedPreview.key}
                          data-testid="downloads-container"
                        />
                      </ScrollablePanelContainer>
                    </ResizablePanel>
                  </>
                ) : (
                  <NestedRightPane>
                    <StyledFilePreview
                      data-testid={`${resolvedPreview.key}-file-preview`}
                      previewExtension={resolvedPreview.extension}
                      previewKey={`${resolvedPreview.key}-${configContext.resultsVersion}`}
                      previewContent={resolvedPreview.content}
                    />
                  </NestedRightPane>
                )}
              </RightPane>
            </>
          ) : (
            <>
              <ResizablePanel
                initialWidth={getInitialSettingsWidth()}
                minWidth={150}
                maxWidth="70%"
                side="left"
                data-testid="settings-panel"
                style={{
                  display: showMobileEditor && isMobile ? 'none' : undefined,
                }}
              >
                <SettingsPaneContainer>
                  <OptionContainer>
                    <SettingsGroupTitle>General</SettingsGroupTitle>
                    <SettingsCard>
                      <GenOption
                        optionId={'autogen'}
                        label={'Auto-generate'}
                        description={
                          'Automatically generate new outputs and update previews on changes.'
                        }
                        setSelected={setAutoGen}
                        checked={autoGen}
                        aria-label="Enable auto-generate"
                      />
                      <GenOption
                        optionId={'autogen3d'}
                        label={'Auto-generate PCB & 3D'}
                        description={
                          'Build 3D models and PCB files during generation (can be slow).'
                        }
                        setSelected={setAutoGen3D}
                        checked={autoGen3D}
                        aria-label="Enable auto-generate PCB and 3D (slow)"
                      />
                      <GenOption
                        optionId={'debug'}
                        label={'Debug'}
                        description={'Include debug files in the outputs.'}
                        setSelected={setDebug}
                        checked={debug}
                        aria-label="Enable debug mode"
                      />
                    </SettingsCard>

                    <SettingsGroupTitle>
                      Previews (Experimental)
                    </SettingsGroupTitle>
                    <SettingsCard>
                      <GenOption
                        optionId={'kicanvasPreview'}
                        label={'KiCad Preview'}
                        description={
                          'Render interactive PCB layouts using KiCanvas.'
                        }
                        setSelected={setKicanvasPreview}
                        checked={kicanvasPreview}
                        aria-label="Enable KiCad preview (experimental)"
                      />
                      <GenOption
                        optionId={'stlPreview'}
                        label={'STL Preview'}
                        description={'Render 3D preview of generated cases.'}
                        setSelected={setStlPreview}
                        checked={stlPreview}
                        aria-label="Enable STL preview (experimental)"
                      />
                    </SettingsCard>

                    <SettingsGroupTitle>Experimental</SettingsGroupTitle>
                    <SettingsCard>
                      <GenOption
                        optionId={'autorouting'}
                        label={'Autorouting'}
                        description={
                          'Route the tracks of a KiCad 8 PCB in your browser, on demand, with the Autoroute button of the PCB in Outputs.'
                        }
                        setSelected={configContext.setAutorouting}
                        checked={autorouting}
                        aria-label="Enable autorouting (experimental)"
                      />
                      {autorouting && !autoGen3D && (
                        <OptionHint>
                          With Auto-generate PCB &amp; 3D off, PCBs to route
                          come only from Generate.
                        </OptionHint>
                      )}
                    </SettingsCard>
                    {autorouting && (
                      <AutoroutingSettingsPanel
                        settings={autoroutingSettings}
                        onChange={setAutoroutingSettings}
                        onReset={() =>
                          setAutoroutingSettings(DEFAULT_AUTOROUTING_SETTINGS)
                        }
                      />
                    )}

                    <SettingsGroupTitle>Privacy</SettingsGroupTitle>
                    <SettingsCard>
                      <GenOption
                        optionId={'sendUsageMetrics'}
                        label={'Send Usage Metrics'}
                        description={
                          hasAnalyticsTagId
                            ? 'Help improve Ergogen Web UI by sharing usage statistics and telemetry. Your configs are not sent.'
                            : 'Unavailable: this copy of Ergogen Web UI was built without an analytics tag ID, so no usage statistics are sent.'
                        }
                        setSelected={setSendUsageMetrics}
                        checked={hasAnalyticsTagId && sendUsageMetrics}
                        disabled={!hasAnalyticsTagId}
                        aria-label="Send usage metrics"
                      />
                    </SettingsCard>

                    {pwaState && (
                      <>
                        <SettingsGroupTitle>Offline</SettingsGroupTitle>
                        <SettingsCard>
                          <OfflineOption
                            isAvailable={pwaState.isAvailable}
                            isInstalled={pwaState.isInstalled}
                            isInstalling={pwaState.isInstalling}
                            onInstall={pwaState.onInstall}
                          />
                        </SettingsCard>
                      </>
                    )}
                  </OptionContainer>
                  <Injections
                    setInjectionToEdit={setInjectionToEdit}
                    deleteInjection={handleDeleteInjection}
                    injectionToEdit={injectionToEdit}
                    onInjectionSelect={() => setShowMobileEditor(true)}
                    data-testid="injections-container"
                  />
                </SettingsPaneContainer>
              </ResizablePanel>
              <RightPane $fullWidth={showMobileEditor && isMobile}>
                <EditorContainer>
                  {isMobile && (
                    <MobileEditorHeader>
                      <Title as="h4" style={{ marginTop: 0 }}>
                        {injectionToEdit.type
                          ? injectionToEdit.type.charAt(0).toUpperCase() +
                            injectionToEdit.type.slice(1)
                          : 'Footprint'}{' '}
                        name
                      </Title>
                      <MobileCloseButton
                        onClick={() => {
                          setShowMobileEditor(false);
                          setInjectionToEdit({
                            key: -1,
                            type: '',
                            name: '',
                            content: '',
                          });
                        }}
                        aria-label="Close editor"
                        data-testid="mobile-editor-close"
                      >
                        <span className="material-symbols-outlined">close</span>
                      </MobileCloseButton>
                    </MobileEditorHeader>
                  )}
                  {!isMobile && (
                    <Title as="h4">
                      {injectionToEdit.type
                        ? injectionToEdit.type.charAt(0).toUpperCase() +
                          injectionToEdit.type.slice(1)
                        : 'Footprint'}{' '}
                      name
                    </Title>
                  )}
                  <Input
                    value={injectionToEdit.name}
                    onChange={handleInjectionNameChange}
                    disabled={injectionToEdit.key === -1}
                    aria-label={`${injectionToEdit.type ? injectionToEdit.type.charAt(0).toUpperCase() + injectionToEdit.type.slice(1) : 'Footprint'} name`}
                    data-testid="footprint-name-input"
                  />
                  <Title as="h4">
                    {injectionToEdit.type
                      ? injectionToEdit.type.charAt(0).toUpperCase() +
                        injectionToEdit.type.slice(1)
                      : 'Footprint'}{' '}
                    code
                  </Title>
                  <InjectionEditor
                    injection={injectionToEdit}
                    setInjection={setInjectionToEdit}
                    options={{ readOnly: injectionToEdit.key === -1 }}
                  />
                </EditorContainer>
              </RightPane>
            </>
          )}
        </FlexContainer>
      </ErgogenWrapper>
    </>
  );
};

export default Ergogen;
