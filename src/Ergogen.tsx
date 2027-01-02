import { useEffect, useRef, useState, ChangeEvent } from 'react';
import { useHotkeys } from 'react-hotkeys-hook';

import InjectionEditor from './molecules/InjectionEditor';
import Downloads from './molecules/Downloads';
import Injections from './molecules/Injections';
import ResizablePanel from './molecules/ResizablePanel';
import { Preview } from './types/preview';

import { getConfigs } from './configs/configsStore';
import { useLatestConfigInput } from './configs/useConfigs';
import { isGenerating } from './generation/generationReducer';
import { generateNow } from './generation/generationStore';
import { useGeneration } from './generation/useGeneration';
import { getInjections, setInjections } from './hooks/injectionStore';
import { useInjections } from './hooks/useInjections';
import { setConfigInput } from './hooks/workspaceActions';
import { showError } from './notifications/notificationStore';
import { setPanels } from './panels/panelStore';
import { usePanels } from './panels/usePanels';
import { useRoutedResults } from './routing/useRouting';
import { useSetting } from './settings/useSetting';
import { previewKind, resolvePreview } from './utils/preview';
import { isMacOS } from './utils/platform';
import Input from './atoms/Input';
import { Injection } from './atoms/InjectionRow';
import OutlineIconButton from './atoms/OutlineIconButton';
import GrowButton from './atoms/GrowButton';
import Title from './atoms/Title';
import type { PwaState } from './App';

import { classifyInjectionType, trackEvent } from './utils/analytics';
import { downloadBlob } from './utils/download';
import { reportRejection } from './utils/reportRejection';
import { ShareDialog } from './features/sharing';
import { createZip } from './utils/zip';
import ErgogenSettings from './ErgogenSettings';
import {
  ButtonContainer,
  EditorContainer,
  ErgogenWrapper,
  FlexContainer,
  GenerateIconButton,
  MobileCloseButton,
  MobileEditorHeader,
  NestedRightPane,
  RightPane,
  ScrollablePanelContainer,
  SettingsPaneContainer,
  ShortcutKey,
  Spacer,
  StyledConfigEditor,
  StyledFilePreview,
  SubHeaderContainer,
  SubHeaderResponsiveIconButton,
} from './Ergogen.styles';

// Utility to get the correct shortcut for the user's OS
function getShortcutLabel() {
  return (
    <>
      <span>{isMacOS() ? '⌘' : 'Ctrl'}&nbsp;⏎</span>
    </>
  );
}

/**
 * The main component of the Ergogen application.
 * It orchestrates the layout, state management, and interaction between the config editor,
 * previews, download lists, and settings panels.
 *
 * @returns {JSX.Element} The rendered Ergogen application UI.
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
  const handleSetPreview = (newPreview: Preview) => {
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

  const { results } = useRoutedResults(useGeneration((state) => state.results));
  const resultsVersion = useGeneration((state) => state.resultsVersion);
  // A conversion of the cases also counts as generating.
  const isBusy = useGeneration(isGenerating);
  const injectionInput = useInjections();
  const showSettings = usePanels((panels) => panels.showSettings);
  const showConfig = usePanels((panels) => panels.showConfig);
  const showDownloads = usePanels((panels) => panels.showDownloads);
  const [debug] = useSetting('debug');
  const [stlPreview] = useSetting('stlPreview');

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
      trackEvent('shortcut_used', { action: 'generate' });
      generateNow(getConfigs().realtimeConfigInput, getInjections(), {
        pointsonly: false,
        isManual: true,
      }).catch(reportRejection(showError, 'Failed to generate'));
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
   * It updates the main injection list when an injection is created or modified.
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
    if (Array.isArray(injectionInput)) {
      injections = [...injectionInput];
    }
    const nextIndex = injections.length;
    if (nextIndex === 0 || nextIndex === injectionToEdit.key) {
      // This is a new injection to add
      injections.push(editedInjection);
      // A new object runs this effect again, which would retry without end when
      // the browser refuses to store the injections.
      if (injectionToEdit.key !== nextIndex) {
        setInjectionToEdit({ ...injectionToEdit, key: nextIndex });
      }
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
    setInjections(injections);
  }, [injectionInput, injectionToEdit]);

  // Track preview changes.
  // `results` is replaced on every (auto-)generation and STL conversion, so we
  // remember the last tracked preview and only fire when the user actually
  // switches to a different file, rather than on every regeneration.
  // Results are cleared (set to null) when a config is selected, created,
  // duplicated or loaded from a shared link, so we reset the memory then to
  // track the first preview of the newly loaded config.
  const latestConfigInput = useLatestConfigInput();
  const resolvedPreview = resolvePreview(
    results,
    preview.key,
    preview.extension,
    latestConfigInput
  );

  const lastTrackedPreviewRef = useRef<string | null>(null);
  const hasResults = Boolean(results);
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
    if (!Array.isArray(injectionInput)) return;
    trackEvent('injection_deleted', {
      injection_type: classifyInjectionType(injectionToDelete.type),
    });
    const injections = [...injectionInput].filter((e, i) => {
      return i !== injectionToDelete.key;
    });
    setInjections(injections);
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
    trackEvent('download_button_clicked', {
      download_type: 'yaml',
      source: 'editor',
    });
    const file = new Blob([getConfigs().realtimeConfigInput], {
      type: 'text/yaml',
    });
    downloadBlob(file, 'config.yaml');
  };

  const handleShare = () => {
    if (!latestConfigInput) {
      return;
    }

    trackEvent('share_button_clicked', {
      has_injections: !!injectionInput?.length,
      injections_count: injectionInput?.length || 0,
      source: 'subheader',
    });

    setShowShareDialog(true);
  };

  const handleDownloadArchive = () => {
    if (!results || !latestConfigInput || isBusy) {
      return;
    }
    trackEvent('archive_single_downloaded', {
      has_injections: !!injectionInput?.length,
      injections_count: injectionInput?.length || 0,
      stored_configs_count: getConfigs().configs.length,
      source: 'subheader',
    });
    createZip(
      results,
      latestConfigInput,
      injectionInput,
      debug,
      stlPreview
    ).catch(reportRejection(showError, 'Failed to create the archive'));
  };

  const handleGenerate = () => {
    generateNow(latestConfigInput, injectionInput, {
      pointsonly: false,
      isManual: true,
    }).catch(reportRejection(showError, 'Failed to generate'));
  };

  return (
    <>
      {showShareDialog && (
        <ShareDialog
          config={latestConfigInput}
          injections={injectionInput || []}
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
                  disabled={isBusy}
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
                    <StyledConfigEditor
                      setConfigInput={setConfigInput}
                      data-testid="config-editor"
                    />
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
                        previewKey={`${resolvedPreview.key}-${resultsVersion}`}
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
                      previewKey={`${resolvedPreview.key}-${resultsVersion}`}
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
                  <ErgogenSettings pwaState={pwaState} />
                  <Injections
                    setInjectionToEdit={setInjectionToEdit}
                    deleteInjection={handleDeleteInjection}
                    injectionToEdit={injectionToEdit}
                    setConfigInput={setConfigInput}
                    generateNow={generateNow}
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
