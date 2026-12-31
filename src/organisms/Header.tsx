import { useState, useMemo, type JSX } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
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

import { theme } from '../theme/theme';
import { createZip } from '../utils/zip';
import { trackEvent } from '../utils/analytics';
import { reportRejection } from '../utils/reportRejection';
import ShareDialog from '../molecules/ShareDialog';

/**
 * A styled container for the entire header.
 */
const HeaderContainer = styled.header`
  width: 100%;
  height: 3em;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem;
  background-color: ${theme.colors.background};
  flex-shrink: 0;
  position: relative;
  z-index: 100;
  border-bottom: 1px solid ${theme.colors.border};

  @media (max-width: 639px) {
    padding: 0 0.5rem;
    border-bottom: none;
  }
`;

/**
 * A styled container for the left section of the header.
 */
const LeftContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-direction: row;
  flex-grow: 1;
  min-width: 0;
  width: 100%;
`;

/**
 * A styled container for the right section of the header.
 */
const RightContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

/**
 * A styled container for the Ergogen logo and name.
 */
const ErgogenLogo = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

/**
 * A styled div for the application name.
 */
const AppName = styled.div`
  font-size: ${theme.fontSizes.base};
  font-weight: ${theme.fontWeights.semiBold};
  color: ${theme.colors.white};
  display: flex;
  align-items: center;
  @media (max-width: 639px) {
    display: none;
  }
`;

/**
 * A styled anchor tag for displaying the version number.
 */

/**
 * A styled button with an outline style, typically for icons.
 */
const OutlineIconButton = styled.button`
  background-color: transparent;
  transition:
    color 0.15s ease-in-out,
    background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out,
    box-shadow 0.15s ease-in-out;
  border: 1px solid ${theme.colors.border};
  border-radius: 6px;
  color: ${theme.colors.white};
  display: flex;
  align-items: center;
  padding: 8px 12px;
  text-decoration: none;
  cursor: pointer;
  font-size: ${theme.fontSizes.bodySmall};
  line-height: 16px;
  gap: 6px;
  height: 34px;

  .material-symbols-outlined {
    font-size: ${theme.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${theme.colors.buttonHover};
  }
`;

/**
 * A styled button for toggling the side navigation panel.
 */
const SideNavButton = styled(OutlineIconButton)`
  flex-shrink: 0;
`;

const AccentIconButton = styled(OutlineIconButton)`
  background-color: ${theme.colors.accent};
  border-color: ${theme.colors.accent};

  &:hover {
    background-color: ${theme.colors.accentDark};
    border-color: ${theme.colors.accentDarker};
  }

  @media (max-width: 375px) {
    display: none;
  }
`;

const NewButtonText = styled.span`
  @media (max-width: 510px) {
    display: none;
  }
`;

const ArchiveIconButton = styled(OutlineIconButton)`
  @media (max-width: 475px) {
    display: none;
  }
`;

/**
 * A responsive button that is only visible on smaller screens.
 * Note: This component is defined but not currently used in the Header.
 */
const LogoButton = styled(Link)`
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  flex-shrink: 0;
`;

const LogoImage = styled.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
`;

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

const ActiveConfigNameSection = styled.div<{ $isEditing?: boolean }>`
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  overflow: hidden;
  height: 34px;
  border-radius: 6px;
  padding: 0 8px;
  transition:
    background-color 0.15s ease-in-out,
    border-color 0.15s ease-in-out;
  cursor: ${(props) => (props.$isEditing ? 'default' : 'pointer')};
  border: 1px solid
    ${(props) => (props.$isEditing ? theme.colors.accent : 'transparent')};
  background-color: ${(props) =>
    props.$isEditing ? theme.colors.backgroundLight : 'transparent'};
  width: 220px;
  box-sizing: border-box;

  &:hover {
    background-color: ${(props) =>
      props.$isEditing
        ? theme.colors.backgroundLight
        : theme.colors.buttonHover};
    .header-actions-hover {
      opacity: 1;
    }
  }

  @media (max-width: 767px) {
    width: 160px;
    border-color: ${(props) =>
      props.$isEditing ? theme.colors.accent : theme.colors.border};
  }
`;

const HeaderItemActions = styled.div`
  display: flex;
  gap: 4px;
  opacity: 0;
  transition: opacity 0.15s ease-in-out;
  margin-left: 4px;

  &.header-actions-always-visible {
    opacity: 1;
  }

  @media (max-width: 1023px) {
    opacity: 1;
  }
`;

const HeaderActionIconBtn = styled.button`
  background: none;
  border: none;
  color: ${theme.colors.textDark};
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;

  .material-symbols-outlined {
    font-size: 16px !important;
  }

  &:hover {
    background-color: ${theme.colors.buttonHover};
    color: ${theme.colors.white};
  }
`;

const HeaderActionSecondaryBtn = styled(HeaderActionIconBtn)`
  @media (max-width: 767px) {
    display: none;
  }
`;

const ConfigDivider = styled.span`
  color: ${theme.colors.textDark};
  font-size: ${theme.fontSizes.sm};
  font-weight: ${theme.fontWeights.semiBold};
  user-select: none;
  @media (max-width: 639px) {
    display: none;
  }
`;

const ConfigNameText = styled.span`
  font-size: ${theme.fontSizes.bodySmall};
  font-weight: ${theme.fontWeights.semiBold};
  color: ${theme.colors.text};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  user-select: none;
`;

const ConfigNameInput = styled.input`
  background: transparent;
  border: none;
  color: ${theme.colors.white};
  font-size: ${theme.fontSizes.bodySmall};
  font-weight: ${theme.fontWeights.semiBold};
  padding: 0;
  flex: 1;
  outline: none;
  height: 100%;
  min-width: 0;
`;

const SharedLinkIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${theme.colors.accent};
  color: ${theme.colors.white};
  padding: 4px;
  border-radius: 4px;
  flex-shrink: 0;
  user-select: none;

  .material-symbols-outlined {
    font-size: 16px !important;
  }
`;

export default Header;
