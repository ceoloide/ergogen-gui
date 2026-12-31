import { useState, useMemo, type JSX } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { documentName } from '../configs/configsReducer';
import { getConfigs, renameConfig } from '../configs/configsStore';
import { useConfigs, useLatestConfigInput } from '../configs/useConfigs';
import { isGenerating } from '../generation/generationReducer';
import { useGeneration } from '../generation/useGeneration';
import { useInjections } from '../hooks/useInjections';
import {
  deleteConfig,
  duplicateConfig,
  savePreviewConfig,
  selectConfig,
} from '../hooks/workspaceActions';
import { showError } from '../notifications/notificationStore';
import { setPanels } from '../panels/panelStore';
import { usePanels } from '../panels/usePanels';
import { useRoutedResults } from '../routing/useRouting';
import { getSetting } from '../settings/settingsStore';
import { getErgogenVersionInfo } from '../utils/version';
import { DevChip } from '../atoms/DevChip';
import UpdateChip from '../atoms/UpdateChip';

import { createZip } from '../utils/zip';
import { trackEvent } from '../utils/analytics';
import { reportRejection } from '../utils/reportRejection';
import ShareDialog from '../molecules/ShareDialog';
import {
  AccentIconButton,
  ActiveConfigNameSection,
  AppName,
  ArchiveIconButton,
  ConfigDivider,
  ConfigNameInput,
  ConfigNameText,
  ErgogenLogo,
  HeaderActionIconBtn,
  HeaderActionSecondaryBtn,
  HeaderContainer,
  HeaderItemActions,
  LeftContainer,
  LogoButton,
  LogoImage,
  NewButtonText,
  OutlineIconButton,
  RightContainer,
  SharedLinkIcon,
  SideNavButton,
} from './Header.styles';

/**
 * The main header component for the application.
 * It displays the application logo, name, version, and navigation links.
 * It also includes a button to toggle the settings panel.
 *
 * @returns {JSX.Element} The rendered header component.
 */
type HeaderProps = {
  onUpdate?: (() => void) | undefined;
};

const Header = ({ onUpdate }: HeaderProps): JSX.Element => {
  const { results } = useRoutedResults(useGeneration((state) => state.results));
  // A conversion of the cases also counts as generating.
  const isBusy = useGeneration(isGenerating);
  const injectionInput = useInjections();
  const showSettings = usePanels((panels) => panels.showSettings);
  const showSideNav = usePanels((panels) => panels.showSideNav);
  const navigate = useNavigate();
  const location = useLocation();
  const activeConfigId = useConfigs((state) => state.activeConfigId);
  const activeConfigName = useConfigs(documentName);
  const isPreview = useConfigs((state) => state.isPreview);
  const hasConfigInput = useConfigs((state) => state.configInput !== '');
  const latestConfigInput = useLatestConfigInput();

  const [showShareDialog, setShowShareDialog] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState('');

  const handleStartEdit = () => {
    if (activeConfigName && activeConfigId) {
      setEditValue(activeConfigName);
      setIsEditing(true);
    }
  };

  const handleSaveEdit = (e?: React.MouseEvent | React.FocusEvent) => {
    if (e) {
      e.stopPropagation();
    }
    if (activeConfigId && editValue.trim()) {
      const success = renameConfig(activeConfigId, editValue.trim());
      if (!success) {
        return;
      }
    }
    setIsEditing(false);
  };

  const handleCancelEdit = (e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSaveEdit();
    } else if (e.key === 'Escape') {
      setIsEditing(false);
    }
  };

  const handleDuplicate = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeConfigId) {
      duplicateConfig(activeConfigId);
    }
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeConfigId && activeConfigName) {
      if (
        window.confirm(`Are you sure you want to delete "${activeConfigName}"?`)
      ) {
        deleteConfig(activeConfigId);
        void navigate('/new');
      }
    }
  };

  /**
   * Toggles the visibility of the settings panel.
   */
  const toggleSettings = () => {
    setPanels({ showSettings: !showSettings });
  };

  const handleNewClick = () => {
    setPanels({ showSettings: false });
    selectConfig(null);
    void navigate('/new');
  };

  const handleDownloadArchive = () => {
    if (!results || !latestConfigInput || isBusy) {
      return;
    }
    trackEvent('archive_single_downloaded', {
      has_injections: !!injectionInput?.length,
      injections_count: injectionInput?.length || 0,
      stored_configs_count: getConfigs().configs.length,
      source: 'header',
    });
    createZip(
      results,
      latestConfigInput,
      injectionInput,
      getSetting('debug'),
      getSetting('stlPreview')
    ).catch(reportRejection(showError, 'Failed to create the archive'));
  };

  /**
   * Creates a shareable URI with the current configuration and shows a dialog.
   * Only includes footprints that are actually used in the configuration (based on canonical.yaml).
   * Non-footprint injections (templates, etc.) are always included.
   */
  const handleShare = () => {
    if (!latestConfigInput) {
      return;
    }

    trackEvent('share_button_clicked', {
      has_injections: !!injectionInput?.length,
      injections_count: injectionInput?.length || 0,
      source: 'header',
    });

    setShowShareDialog(true);
  };

  const toggleSideNav = () => {
    setPanels({ showSideNav: !showSideNav });
  };

  const versionInfo = useMemo(
    () => getErgogenVersionInfo(import.meta.env.VITE_ERGOGEN_VERSION),
    []
  );

  return (
    <>
      {showShareDialog && (
        <ShareDialog
          config={latestConfigInput}
          injections={injectionInput || []}
          onClose={() => setShowShareDialog(false)}
          data-testid="share-dialog"
        />
      )}
      <HeaderContainer>
        <LeftContainer>
          <SideNavButton
            onClick={toggleSideNav}
            aria-label={
              showSideNav ? 'Hide navigation panel' : 'Show navigation panel'
            }
            data-testid="side-nav-toggle-button"
          >
            <span className="material-symbols-outlined">side_navigation</span>
          </SideNavButton>
          <ErgogenLogo>
            <LogoButton
              to="/"
              aria-label="Go to home page"
              data-testid="logo-button"
            >
              <LogoImage
                src={`${import.meta.env.BASE_URL}ergogen.png`}
                alt="Ergogen logo"
              />
            </LogoButton>
            <AppName>
              Ergogen
              {versionInfo.isCustom && (
                <DevChip
                  versionInfo={versionInfo}
                  data-testid="header-dev-chip"
                />
              )}
            </AppName>
          </ErgogenLogo>
          {activeConfigName && (
            <>
              <ConfigDivider>/</ConfigDivider>
              <ActiveConfigNameSection
                data-testid="header-active-config-name"
                $isEditing={isEditing}
                onClick={!isEditing && !isPreview ? handleStartEdit : undefined}
              >
                {isPreview && (
                  <SharedLinkIcon data-testid="header-shared-icon">
                    <span className="material-symbols-outlined">link</span>
                  </SharedLinkIcon>
                )}
                {isEditing ? (
                  <>
                    <ConfigNameInput
                      type="text"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      onBlur={handleSaveEdit}
                      onKeyDown={handleKeyDown}
                      // eslint-disable-next-line jsx-a11y/no-autofocus -- The user just chose to rename, so focus belongs here.
                      autoFocus
                      data-testid="header-config-name-input"
                      aria-label="Edit configuration name"
                    />
                    <HeaderItemActions className="header-actions-always-visible">
                      <HeaderActionIconBtn
                        onMouseDown={(e) => {
                          e.preventDefault();
                        }}
                        onClick={handleSaveEdit}
                        aria-label="Confirm rename"
                        data-testid="header-confirm-rename-btn"
                      >
                        <span className="material-symbols-outlined">check</span>
                      </HeaderActionIconBtn>
                      <HeaderActionIconBtn
                        onMouseDown={(e) => {
                          e.preventDefault();
                        }}
                        onClick={handleCancelEdit}
                        aria-label="Cancel rename"
                        data-testid="header-cancel-rename-btn"
                      >
                        <span className="material-symbols-outlined">close</span>
                      </HeaderActionIconBtn>
                    </HeaderItemActions>
                  </>
                ) : isPreview ? (
                  <>
                    <ConfigNameText data-testid="header-config-name-text">
                      {activeConfigName}
                    </ConfigNameText>
                    <HeaderItemActions className="header-actions-always-visible">
                      <HeaderActionIconBtn
                        onClick={(e) => {
                          e.stopPropagation();
                          savePreviewConfig();
                        }}
                        aria-label="Save preview configuration"
                        data-testid="header-save-preview-btn"
                      >
                        <span className="material-symbols-outlined">save</span>
                      </HeaderActionIconBtn>
                    </HeaderItemActions>
                  </>
                ) : (
                  <>
                    <ConfigNameText
                      title="Click to rename"
                      data-testid="header-config-name-text"
                    >
                      {activeConfigName}
                    </ConfigNameText>
                    <HeaderItemActions className="header-actions-hover">
                      <HeaderActionIconBtn
                        onClick={handleStartEdit}
                        aria-label="Rename configuration"
                        data-testid="header-rename-btn"
                      >
                        <span className="material-symbols-outlined">edit</span>
                      </HeaderActionIconBtn>
                      <HeaderActionSecondaryBtn
                        onClick={handleDuplicate}
                        aria-label="Duplicate configuration"
                        data-testid="header-duplicate-btn"
                      >
                        <span className="material-symbols-outlined">
                          content_copy
                        </span>
                      </HeaderActionSecondaryBtn>
                      <HeaderActionSecondaryBtn
                        onClick={handleDelete}
                        aria-label="Delete configuration"
                        data-testid="header-delete-btn"
                      >
                        <span className="material-symbols-outlined">
                          delete
                        </span>
                      </HeaderActionSecondaryBtn>
                    </HeaderItemActions>
                  </>
                )}
              </ActiveConfigNameSection>
            </>
          )}
        </LeftContainer>
        <RightContainer>
          {onUpdate && (
            <UpdateChip onClick={onUpdate} data-testid="header-update-chip" />
          )}

          {location.pathname === '/' && (
            <>
              <AccentIconButton
                onClick={handleNewClick}
                aria-label="Start new configuration"
                data-testid="new-config-button"
              >
                <span className="material-symbols-outlined">add_2</span>
                <NewButtonText>New</NewButtonText>
              </AccentIconButton>
              <ArchiveIconButton
                onClick={handleDownloadArchive}
                disabled={isBusy}
                aria-label="Download archive of all generated files"
                data-testid="header-download-outputs-button"
              >
                <span className="material-symbols-outlined">archive</span>
              </ArchiveIconButton>
              <ArchiveIconButton
                onClick={handleShare}
                disabled={!hasConfigInput}
                aria-label="Share configuration"
                data-testid="header-share-button"
              >
                <span className="material-symbols-outlined">share</span>
              </ArchiveIconButton>
            </>
          )}
          {location.pathname !== '/new' && (
            <OutlineIconButton
              onClick={toggleSettings}
              aria-label={
                showSettings ? 'Hide settings panel' : 'Show settings panel'
              }
              data-testid="settings-button"
            >
              <span className="material-symbols-outlined">
                {showSettings ? 'keyboard_alt' : 'settings'}
              </span>
            </OutlineIconButton>
          )}
        </RightContainer>
      </HeaderContainer>
    </>
  );
};

export default Header;
