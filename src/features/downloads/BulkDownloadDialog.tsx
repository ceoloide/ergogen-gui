import React, { useState, useEffect, useRef } from 'react';
import Button from '../../shared/ui/Button';
import { exportConfigsProgressively } from './bulkExport';
import { trackError, trackEvent } from '../../shared/analytics/analytics';
import { DiagnosticError } from '../../shared/diagnostics/diagnostic';
import { loadRoutedPcbsForConfigs } from '../autorouting';
import type { RoutedEntry } from '../autorouting';
import type { AutoroutingSettings } from '../../shared/lib/jlcpcbRules';
import {
  AbortButton,
  ActionButton,
  ActiveConfigsList,
  ButtonGroup,
  ConfigItemLabelText,
  ConfigItemRow,
  ConfigListContainer,
  CustomCheckboxWrapper,
  DialogBox,
  GeneratingLabel,
  HiddenCheckbox,
  HiddenInput,
  Overlay,
  ProgressBarContainer,
  ProgressBarFill,
  ProgressRatio,
  ProgressTextContainer,
  ProgressWrapper,
  SecondaryButton,
  SelectionActions,
  SingleGeneratingSpan,
  StyledCheckbox,
  SwitchContainer,
  SwitchLabel,
  SwitchThumb,
  SwitchTrack,
  SwitchWrapper,
  Title,
  WarningBox,
} from './BulkDownloadDialog.styles';

/**
 * Why a bulk download failed, as `bulk_download_failed` reports it. The
 * message of an error is never sent, because it can name a configuration.
 */
type BulkDownloadFailureReason =
  /** Every selected configuration failed to compile. */
  | 'all_configs_failed'
  /** The export threw, for example while it wrote the ZIP. */
  | 'export_threw';

type BulkDownloadDialogProps = {
  isOpen: boolean;
  configs: { id: string; name: string; config: string }[];
  injections: string[][] | undefined;
  debug?: boolean;
  stlPreview: boolean;
  onClose: () => void;
  /** Whether the experimental setting Autorouting is on. */
  autorouting?: boolean;
  /**
   * Whether the editor shows a shared configuration that is not stored. Its
   * routed boards then belong to none of `configs`.
   */
  isPreview?: boolean;
  /** The configuration that `routedPcbs` belongs to. */
  activeConfigId?: string | undefined;
  /** The boards routed for the active configuration. */
  routedPcbs?: Record<string, RoutedEntry>;
  autoroutingSettings?: AutoroutingSettings;
  'data-testid'?: string;
};

const BulkDownloadDialog: React.FC<BulkDownloadDialogProps> = ({
  isOpen,
  configs,
  injections,
  debug = false,
  stlPreview,
  onClose,
  autorouting = false,
  isPreview = false,
  activeConfigId,
  routedPcbs,
  autoroutingSettings,
  'data-testid': dataTestId,
}) => {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [onlyConfigs, setOnlyConfigs] = useState(true);
  const [autoroutePcbs, setAutoroutePcbs] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentProgress, setCurrentProgress] = useState(0);
  const [currentName, setCurrentName] = useState('');
  const abortRef = useRef(false);
  // Stops the routing of a running export at once when the user cancels.
  const cancelRef = useRef<AbortController | null>(null);

  // Keep the latest configs in a ref so background preview updates to configs
  // while the dialog is open do not reset selection or in-flight exports.
  const configsRef = useRef(configs);
  configsRef.current = configs;

  // Initialize selected IDs when the modal opens, and abort any running export
  // if the modal closes or unmounts.
  useEffect(() => {
    if (isOpen) {
      setSelectedIds(new Set(configsRef.current.map((c) => c.id)));
      setIsGenerating(false);
      setCurrentProgress(0);
      setCurrentName('');
      abortRef.current = false;
    }
    return () => {
      abortRef.current = true;
      cancelRef.current?.abort();
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleToggleSelectAll = (select: boolean) => {
    if (select) {
      setSelectedIds(new Set(configs.map((c) => c.id)));
    } else {
      setSelectedIds(new Set());
    }
  };

  const handleCheckboxChange = (id: string, checked: boolean) => {
    const next = new Set(selectedIds);
    if (checked) {
      next.add(id);
    } else {
      next.delete(id);
    }
    setSelectedIds(next);
  };

  // Reports each failure itself, so its promise never rejects.
  const handleProceed = async () => {
    if (selectedIds.size === 0) return;
    setIsGenerating(true);
    setCurrentProgress(0);
    setCurrentName('');
    abortRef.current = false;
    const controller = new AbortController();
    cancelRef.current = controller;

    const selectedConfigs = configs.filter((c) => selectedIds.has(c.id));

    trackEvent('bulk_download_started', {
      selected_configs_count: selectedIds.size,
      only_configs: onlyConfigs,
    });

    try {
      const existingRoutedByConfigId =
        autorouting && !onlyConfigs && !isPreview
          ? await loadRoutedPcbsForConfigs(selectedConfigs.map(({ id }) => id))
          : undefined;
      if (controller.signal.aborted) return;
      if (
        existingRoutedByConfigId &&
        activeConfigId &&
        selectedIds.has(activeConfigId) &&
        routedPcbs
      ) {
        // The active configuration may still be loading when the dialog opens.
        existingRoutedByConfigId[activeConfigId] = {
          ...existingRoutedByConfigId[activeConfigId],
          ...routedPcbs,
        };
      }
      const summary = await exportConfigsProgressively(
        selectedConfigs,
        injections,
        debug,
        stlPreview,
        onlyConfigs,
        (current, _total, name) => {
          if (controller.signal.aborted) return;
          setCurrentProgress(current);
          setCurrentName(name);
        },
        () => abortRef.current,
        {
          existingRoutedByConfigId,
          autorouteUnrouted: autorouting && autoroutePcbs,
          settings: autoroutingSettings,
          signal: controller.signal,
        }
      );
      if (!controller.signal.aborted) {
        if (
          summary &&
          summary.succeededCount === 0 &&
          summary.failedCount > 0
        ) {
          trackEvent('bulk_download_failed', {
            selected_configs_count: selectedIds.size,
            failed_configs_count: summary.failedCount,
            only_configs: onlyConfigs,
            failure_reason:
              'all_configs_failed' satisfies BulkDownloadFailureReason,
          });
        } else if (summary && summary.failedCount > 0) {
          // Kept separate from bulk_download_completed, which is a key event
          // and should only count exports where every config compiled.
          trackEvent('bulk_download_partial', {
            selected_configs_count: selectedIds.size,
            failed_configs_count: summary.failedCount,
            only_configs: onlyConfigs,
          });
        } else {
          trackEvent('bulk_download_completed', {
            selected_configs_count: selectedIds.size,
            only_configs: onlyConfigs,
          });
        }
      }
    } catch (err) {
      if (!controller.signal.aborted) {
        trackError(
          err instanceof Error ? err : String(err),
          false,
          'bulk_download',
          'BULK_DOWNLOAD_FAILED'
        );
        trackEvent('bulk_download_failed', {
          selected_configs_count: selectedIds.size,
          only_configs: onlyConfigs,
          failure_reason: 'export_threw' satisfies BulkDownloadFailureReason,
          ...(err instanceof DiagnosticError ? { error_code: err.code } : {}),
        });
      }
    } finally {
      // Auto-close modal if not aborted
      if (!controller.signal.aborted) {
        onClose();
      }
    }
  };

  const handleAbort = () => {
    if (isGenerating && !abortRef.current) {
      // Closes the export funnel, so a cancel isn't mistaken for a crash
      trackEvent('bulk_download_cancelled', {
        selected_configs_count: selectedIds.size,
        completed_configs_count: currentProgress,
        only_configs: onlyConfigs,
      });
    }
    abortRef.current = true;
    cancelRef.current?.abort();
    onClose();
  };

  const percent =
    selectedIds.size > 0 ? (currentProgress / selectedIds.size) * 100 : 0;

  return (
    <Overlay data-testid={dataTestId}>
      <DialogBox data-testid={dataTestId && `${dataTestId}-box`}>
        <Title>Download Configurations</Title>

        {!isGenerating ? (
          <>
            <ConfigListContainer>
              {configs.map((cfg) => {
                const isChecked = selectedIds.has(cfg.id);
                return (
                  <ConfigItemRow key={cfg.id}>
                    <CustomCheckboxWrapper htmlFor={`bulk-check-${cfg.id}`}>
                      <HiddenCheckbox
                        id={`bulk-check-${cfg.id}`}
                        checked={isChecked}
                        onChange={(e) =>
                          handleCheckboxChange(cfg.id, e.target.checked)
                        }
                      />
                      <StyledCheckbox $checked={isChecked} />
                      <ConfigItemLabelText>{cfg.name}</ConfigItemLabelText>
                    </CustomCheckboxWrapper>
                  </ConfigItemRow>
                );
              })}
            </ConfigListContainer>

            <SelectionActions>
              <ActionButton onClick={() => handleToggleSelectAll(true)}>
                Select All
              </ActionButton>
              <ActionButton onClick={() => handleToggleSelectAll(false)}>
                Deselect All
              </ActionButton>
            </SelectionActions>

            <SwitchWrapper>
              <SwitchLabel>Only download configs</SwitchLabel>
              <SwitchContainer
                $checked={onlyConfigs}
                htmlFor="only-configs-switch"
              >
                <HiddenInput
                  type="checkbox"
                  id="only-configs-switch"
                  checked={onlyConfigs}
                  onChange={(e) => setOnlyConfigs(e.target.checked)}
                />
                <SwitchTrack $checked={onlyConfigs} />
                <SwitchThumb $checked={onlyConfigs} />
              </SwitchContainer>
            </SwitchWrapper>

            {autorouting && !onlyConfigs && (
              <SwitchWrapper>
                <SwitchLabel id="autoroute-pcbs-label">
                  Autoroute PCBs
                </SwitchLabel>
                <SwitchContainer
                  $checked={autoroutePcbs}
                  htmlFor="autoroute-pcbs-switch"
                >
                  <HiddenInput
                    type="checkbox"
                    role="switch"
                    id="autoroute-pcbs-switch"
                    aria-labelledby="autoroute-pcbs-label"
                    checked={autoroutePcbs}
                    onChange={(e) => setAutoroutePcbs(e.target.checked)}
                  />
                  <SwitchTrack $checked={autoroutePcbs} />
                  <SwitchThumb $checked={autoroutePcbs} />
                </SwitchContainer>
              </SwitchWrapper>
            )}

            {!onlyConfigs && (
              <WarningBox>
                <span className="material-symbols-outlined">warning</span>
                <span>
                  Warning: Exporting generated outputs for multiple
                  configurations may take a long time depending on the number of
                  selected configurations, their complexity, and CPU speed.
                  {autorouting &&
                    autoroutePcbs &&
                    ' Autorouting can take several minutes per board.'}
                </span>
              </WarningBox>
            )}

            <ButtonGroup>
              <SecondaryButton onClick={handleAbort} size="medium">
                Cancel
              </SecondaryButton>
              <Button
                onClick={() => void handleProceed()}
                disabled={selectedIds.size === 0}
                size="medium"
              >
                Download ({selectedIds.size})
              </Button>
            </ButtonGroup>
          </>
        ) : (
          <>
            <ProgressWrapper>
              <ProgressBarContainer>
                <ProgressBarFill style={{ width: `${percent}%` }} />
              </ProgressBarContainer>
              <ProgressTextContainer>
                <GeneratingLabel>
                  {currentName ? (
                    currentName.includes(', ') ? (
                      <div>
                        Generating:
                        <ActiveConfigsList>
                          {currentName.split(', ').map((name) => (
                            <li key={name}>{name}</li>
                          ))}
                        </ActiveConfigsList>
                      </div>
                    ) : (
                      <SingleGeneratingSpan>
                        Generating {currentName}
                      </SingleGeneratingSpan>
                    )
                  ) : (
                    <SingleGeneratingSpan>Preparing...</SingleGeneratingSpan>
                  )}
                </GeneratingLabel>
                <ProgressRatio>
                  {currentProgress} / {selectedIds.size}
                </ProgressRatio>
              </ProgressTextContainer>
            </ProgressWrapper>

            <ButtonGroup>
              <AbortButton onClick={handleAbort} size="medium">
                Cancel
              </AbortButton>
            </ButtonGroup>
          </>
        )}
      </DialogBox>
    </Overlay>
  );
};

export default BulkDownloadDialog;
