import React, { useEffect, useState, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { GUI_VERSION } from '../../shared/platform/guiVersion';
import { getErgogenVersionInfo } from '../../shared/platform/version';
import { DevChip } from '../../shared/ui/DevChip';
import DiscordIcon from '../../shared/ui/DiscordIcon';
import { GithubVersionButton } from '../../shared/ui/GithubVersionButton';
import { renameConfig } from './configsStore';
import { useConfigs } from './useConfigs';
import { setPanels } from '../../shared/panels/panelStore';
import { trackEvent } from '../../shared/analytics/analytics';
import { startTimer } from '../../shared/platform/timers';
import {
  ActionBar,
  ActionIconBtn,
  AppName,
  Badge,
  ButtonGroup,
  ClearSearchButton,
  CloseButton,
  ConfigItem,
  ConfigList,
  ConfigListHeader,
  ConfigNameButton,
  Content,
  DownloadAllButton,
  EmptyState,
  Footer,
  Header,
  ItemActions,
  LogoButton,
  LogoImage,
  LogoSection,
  NewConfigButton,
  OutlineButton,
  Overlay,
  Panel,
  RenameActionBtn,
  RenameForm,
  RenameInput,
  ResizeHandle,
  SearchInput,
  SearchWrapper,
} from './SideNavigation.styles';

/**
 * Props for the SideNavigation component.
 */
type SideNavigationProps = {
  isOpen: boolean;
  onClose: () => void;
  deleteConfig: (id: string) => void;
  duplicateConfig: (id: string) => void;
  /** Opens a saved configuration, or an empty editor with `null`. */
  selectConfig: (id: string | null) => void;
  'data-testid'?: string;
};

/**
 * A side navigation panel that slides in from the left.
 * On mobile, it covers 100% of the screen.
 */
const SideNavigation: React.FC<SideNavigationProps> = ({
  isOpen,
  onClose,
  deleteConfig,
  duplicateConfig,
  selectConfig,
  'data-testid': dataTestId,
}) => {
  const prevIsOpenRef = useRef(isOpen);
  const [isOpening, setIsOpening] = useState(isOpen);
  const [panelWidth, setPanelWidth] = useState(360);
  const isResizingRef = useRef(false);
  const startXRef = useRef(0);
  const startWidthRef = useRef(360);

  const navigate = useNavigate();

  const configs = useConfigs((state) => state.configs);
  const activeConfigId = useConfigs((state) => state.activeConfigId);
  const isPreview = useConfigs((state) => state.isPreview);

  const [searchQuery, setSearchQuery] = useState('');
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');

  const filteredConfigs = useMemo(() => {
    let result = configs;
    if (searchQuery.trim()) {
      const terms = searchQuery.toLowerCase().split(/\s+/).filter(Boolean);
      if (terms.length > 0) {
        result = configs.filter((cfg) => {
          const nameLower = cfg.name.toLowerCase();
          return terms.some((term) => nameLower.includes(term));
        });
      }
    }

    return [...result].sort((a, b) => {
      const timeAMod = a.updatedAt ? new Date(a.updatedAt).getTime() : 0;
      const timeBMod = b.updatedAt ? new Date(b.updatedAt).getTime() : 0;
      if (timeAMod !== timeBMod) {
        return timeBMod - timeAMod;
      }

      const timeACre = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const timeBCre = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      if (timeACre !== timeBCre) {
        return timeBCre - timeACre;
      }

      return a.name.localeCompare(b.name);
    });
  }, [configs, searchQuery]);

  const handleNewConfig = () => {
    selectConfig(null);
    void navigate('/new');
    onClose();
  };

  const handleDownloadAll = () => {
    trackEvent('bulk_download_dialog_opened', {
      stored_configs_count: configs.length,
    });
    setPanels({ isBulkDownloadOpen: true });
    onClose();
  };

  const handleSelectConfig = (id: string) => {
    selectConfig(id);
    void navigate('/');
    onClose();
  };

  const handleStartRename = (id: string, currentName: string) => {
    setRenamingId(id);
    setRenameValue(currentName);
  };

  const handleRenameSubmit = (id: string) => {
    if (renameValue.trim()) {
      const success = renameConfig(id, renameValue.trim());
      if (!success) {
        return;
      }
    }
    setRenamingId(null);
  };

  const handleDeleteConfig = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      deleteConfig(id);
      const isDeletingActive = activeConfigId === id;
      const isLastConfig = configs.length <= 1;
      if (!isPreview && (isDeletingActive || isLastConfig)) {
        void navigate('/new');
        onClose();
      }
    }
  };

  // Track whether we're opening or closing for animation speed
  useEffect(() => {
    const wasOpen = prevIsOpenRef.current;
    if (isOpen && !wasOpen) {
      // Opening: was closed, now open
      setIsOpening(true);
    } else if (!isOpen && wasOpen) {
      // Closing: was open, now closed
      setIsOpening(false);
    }
    if (!isOpen) {
      setRenamingId(null);
      if (isResizingRef.current) {
        isResizingRef.current = false;
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
      }
    }
    prevIsOpenRef.current = isOpen;
  }, [isOpen]);

  // Track search queries
  useEffect(() => {
    if (!searchQuery.trim()) return;
    // The list filters on each keystroke, so no event marks a finished query.
    // Report the query that stays for a second.
    return startTimer(1000, () => {
      trackEvent('search_performed', {
        query_length: searchQuery.trim().length,
      });
    });
  }, [searchQuery]);

  // Handle resize
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizingRef.current) return;

      const deltaX = e.clientX - startXRef.current;
      const newWidth = startWidthRef.current + deltaX;
      const maxWidth = Math.min(600, window.innerWidth * 0.9);
      const constrainedWidth = Math.max(360, Math.min(newWidth, maxWidth));
      setPanelWidth(constrainedWidth);
    };

    const handleMouseUp = () => {
      if (!isResizingRef.current) return;
      isResizingRef.current = false;
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isResizingRef.current) return;
      e.preventDefault();

      const touch = e.touches[0];
      if (!touch) return;
      const deltaX = touch.clientX - startXRef.current;
      const newWidth = startWidthRef.current + deltaX;
      const maxWidth = Math.min(600, window.innerWidth * 0.9);
      const constrainedWidth = Math.max(360, Math.min(newWidth, maxWidth));
      setPanelWidth(constrainedWidth);
    };

    const handleTouchEnd = () => {
      if (!isResizingRef.current) return;
      isResizingRef.current = false;
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('touchend', handleTouchEnd);
    window.addEventListener('touchcancel', handleTouchEnd);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('touchcancel', handleTouchEnd);
      if (isResizingRef.current) {
        isResizingRef.current = false;
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
      }
    };
  }, []);

  const handleResizeStart = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const pointer = 'touches' in e ? e.touches[0] : e;
    if (!pointer) return;
    isResizingRef.current = true;
    startWidthRef.current = panelWidth;
    startXRef.current = pointer.clientX;

    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  };

  // Handle Esc key press
  useEffect(() => {
    if (!isOpen) return;

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  const versionInfo = useMemo(
    () => getErgogenVersionInfo(import.meta.env.VITE_ERGOGEN_VERSION),
    []
  );

  // Prevent body scroll when panel is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <>
      <Overlay
        data-testid={dataTestId}
        onClick={onClose}
        $isOpen={isOpen}
        $isOpening={isOpening}
      />
      <Panel
        data-testid={dataTestId && `${dataTestId}-panel`}
        $isOpen={isOpen}
        $isOpening={isOpening}
        $width={panelWidth}
        onClick={(e) => e.stopPropagation()}
      >
        <ResizeHandle
          onMouseDown={handleResizeStart}
          onTouchStart={handleResizeStart}
          data-testid={dataTestId && `${dataTestId}-resize-handle`}
        />
        <Header>
          <LogoSection>
            <LogoButton
              to="/"
              onClick={onClose}
              aria-label="Go to home page"
              data-testid="side-nav-logo-button"
            >
              <LogoImage />
            </LogoButton>
            <AppName onClick={onClose}>
              Ergogen
              {versionInfo.isCustom && (
                <DevChip
                  versionInfo={versionInfo}
                  data-testid="sidebar-dev-chip"
                />
              )}
            </AppName>
          </LogoSection>

          <CloseButton
            onClick={onClose}
            data-testid={dataTestId && `${dataTestId}-close`}
            aria-label="Close navigation panel"
          >
            <span className="material-symbols-outlined">close</span>
          </CloseButton>
        </Header>
        <Content>
          <ActionBar>
            <NewConfigButton
              onClick={handleNewConfig}
              aria-label="New"
              data-testid="side-nav-new-config-button"
            >
              <span className="material-symbols-outlined">add</span>
              <span>New</span>
            </NewConfigButton>
            {configs.length > 0 && (
              <DownloadAllButton
                onClick={handleDownloadAll}
                aria-label="Download All"
                data-testid="side-nav-download-all-button"
              >
                <span className="material-symbols-outlined">download</span>
                <span>Download All</span>
              </DownloadAllButton>
            )}
          </ActionBar>

          <SearchWrapper>
            <span className="material-symbols-outlined search-icon">
              search
            </span>
            <SearchInput
              type="text"
              placeholder="Search configurations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search configurations"
            />
            {searchQuery && (
              <ClearSearchButton onClick={() => setSearchQuery('')}>
                <span className="material-symbols-outlined">close</span>
              </ClearSearchButton>
            )}
          </SearchWrapper>

          <ConfigListHeader>
            <span>Saved Configurations</span>
            <Badge>{filteredConfigs.length}</Badge>
          </ConfigListHeader>

          <ConfigList>
            {filteredConfigs.map((cfg) => {
              const isActive = !isPreview && cfg.id === activeConfigId;
              const isRenaming = renamingId === cfg.id;

              return (
                <ConfigItem
                  key={cfg.id}
                  $isActive={isActive}
                  data-testid={`config-item-${cfg.id}`}
                >
                  {isRenaming ? (
                    <RenameForm
                      onSubmit={(e) => {
                        e.preventDefault();
                        handleRenameSubmit(cfg.id);
                      }}
                    >
                      <RenameInput
                        type="text"
                        value={renameValue}
                        onChange={(e) => setRenameValue(e.target.value)}
                        // eslint-disable-next-line jsx-a11y/no-autofocus -- The user just chose to rename, so focus belongs here.
                        autoFocus
                        aria-label="Rename input"
                      />
                      <RenameActionBtn type="submit" aria-label="Save name">
                        <span className="material-symbols-outlined">check</span>
                      </RenameActionBtn>
                      <RenameActionBtn
                        type="button"
                        onClick={() => setRenamingId(null)}
                        aria-label="Cancel rename"
                      >
                        <span className="material-symbols-outlined">close</span>
                      </RenameActionBtn>
                    </RenameForm>
                  ) : (
                    <>
                      <ConfigNameButton
                        onClick={() => handleSelectConfig(cfg.id)}
                        $isActive={isActive}
                        title={cfg.name}
                      >
                        <span className="material-symbols-outlined">
                          description
                        </span>
                        <span className="config-title-text">{cfg.name}</span>
                      </ConfigNameButton>
                      <ItemActions $isActive={isActive}>
                        <ActionIconBtn
                          onClick={() => handleStartRename(cfg.id, cfg.name)}
                          aria-label={`Rename configuration ${cfg.name}`}
                        >
                          <span className="material-symbols-outlined">
                            edit
                          </span>
                        </ActionIconBtn>
                        <ActionIconBtn
                          onClick={() => duplicateConfig(cfg.id)}
                          aria-label={`Duplicate configuration ${cfg.name}`}
                        >
                          <span className="material-symbols-outlined">
                            content_copy
                          </span>
                        </ActionIconBtn>
                        <ActionIconBtn
                          onClick={() => handleDeleteConfig(cfg.id, cfg.name)}
                          aria-label={`Delete configuration ${cfg.name}`}
                        >
                          <span className="material-symbols-outlined">
                            delete
                          </span>
                        </ActionIconBtn>
                      </ItemActions>
                    </>
                  )}
                </ConfigItem>
              );
            })}
            {filteredConfigs.length === 0 && (
              <EmptyState>No configurations found</EmptyState>
            )}
          </ConfigList>
        </Content>
        <Footer>
          <ButtonGroup>
            <OutlineButton
              onClick={() => {
                window.open(
                  'https://docs.ergogen.xyz/',
                  '_blank',
                  'noopener,noreferrer'
                );
              }}
              aria-label="Open documentation"
              data-testid="side-nav-docs-button"
            >
              <span className="material-symbols-outlined">description</span>
              <span>Docs</span>
            </OutlineButton>
            <OutlineButton
              onClick={() => {
                window.open(
                  'https://discord.ergogen.xyz',
                  '_blank',
                  'noopener,noreferrer'
                );
              }}
              aria-label="Join the Discord community"
              data-testid="side-nav-discord-button"
            >
              <DiscordIcon />
            </OutlineButton>
            <GithubVersionButton
              label="Web UI"
              version={GUI_VERSION}
              url="https://github.com/ceoloide/ergogen-gui"
              data-testid="side-nav-gui-version-button"
            />
            <GithubVersionButton
              label="Ergogen"
              version={versionInfo.displayText}
              url={versionInfo.url}
              isCustom={versionInfo.isCustom}
              data-testid="side-nav-ergogen-version-button"
              devBadgeTestId="side-nav-ergogen-dev-badge"
            />
          </ButtonGroup>
        </Footer>
      </Panel>
    </>
  );
};

export default SideNavigation;
