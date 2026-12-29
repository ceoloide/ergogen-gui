import styled, { keyframes } from 'styled-components';
import { theme } from '../theme/theme';
import { trackEvent } from '../utils/analytics';
import { Preview } from '../types/preview';
import InfoPopover from './InfoPopover';

const spin = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

/**
 * Props for the DownloadRow component.
 * @typedef {object} Props
 * @property {string} fileName - The name of the file to be downloaded.
 * @property {string} extension - The file extension.
 * @property {string | ArrayBuffer | Uint8Array} content - The content of the file.
 * @property {Preview} [preview] - An optional preview object. If provided, a preview button is shown.
 * @property {(preview: Preview) => void} setPreview - Function to set the active preview.
 * @property {boolean} [pending] - Whether the file is still being made. Without it, a pending file is an STL without content.
 * @property {'stale' | 'orphaned'} [freshness] - Why the file is out of date, if it is.
 * @property {() => void} [onAutoroute] - Routes the board. Shows the Autoroute button.
 * @property {'busy' | 'unsupported'} [autorouteDisabled] - Why the Autoroute button is disabled, if it is.
 * @property {() => void} [onRefresh] - Routes the board again. Shows the Refresh button.
 * @property {() => void} [onDelete] - Deletes the file. Shows the Delete button.
 * @property {() => void} [onCancel] - Cancels the routing of the file. Shows the Cancel button.
 * @property {string} [progressLabel] - How far the routing of the file is.
 */
type Props = {
  fileName: string;
  extension: string;
  content: string | ArrayBuffer | Uint8Array;
  preview?: Preview | undefined;
  setPreview: (preview: Preview) => void;
  previewKey: string;
  pending?: boolean;
  freshness?: 'stale' | 'orphaned' | undefined;
  onAutoroute?: () => void;
  autorouteDisabled?: 'busy' | 'unsupported' | undefined;
  onRefresh?: (() => void) | undefined;
  onDelete?: () => void;
  onCancel?: () => void;
  progressLabel?: string;
  'data-testid'?: string | undefined;
};

const FRESHNESS_MESSAGES = {
  stale:
    'This file was generated from a previous version of the output or autorouting settings. Refresh it to route the current board.',
  orphaned:
    'This file was generated from a previous version of the output, and its source board is no longer in the output (it was removed, or PCB generation is off). It can only be deleted.',
};

/**
 * A styled div for the row layout. A row with routing controls moves its
 * buttons to a second line when they leave no room for the file name.
 */
const Row = styled.div<{ $wrap: boolean }>`
  display: flex;
  flex-wrap: ${(props) => (props.$wrap ? 'wrap' : 'nowrap')};
  justify-content: space-between;
  align-items: center;
  padding-bottom: 0.75rem;

  @media (max-width: 639px) {
    padding-bottom: 0.75rem;
  }
`;

/**
 * A styled div for displaying the file name, with ellipsis for overflow.
 */
const FileName = styled.div<{
  $active: boolean;
  $hasPreview: boolean;
  $disabled: boolean;
  $stale: boolean;
}>`
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${theme.fontSizes.bodySmall};
  cursor: ${(props) => (props.$hasPreview ? 'pointer' : 'default')};
  border-bottom: ${(props) =>
    props.$active
      ? `2px solid ${theme.colors.accent}`
      : '2px solid transparent'};
  border-top: 2px solid transparent;
  opacity: ${(props) => (props.$disabled ? 0.5 : 1)};
  color: ${(props) =>
    props.$disabled || props.$stale
      ? theme.colors.textDarker
      : theme.colors.white};
`;

/**
 * A styled div to contain the action buttons.
 */
const Buttons = styled.div`
  white-space: nowrap;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  margin-left: auto;
  gap: ${theme.spacing.buttonGap};
  align-items: center;
`;

/**
 * A styled div that keeps the buttons of a row together, so that they move
 * below a long progress label as one line. They wrap among themselves only
 * when they alone are wider than the row.
 */
const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: ${theme.spacing.buttonGap};
  align-items: center;
`;

/**
 * A styled anchor tag that looks like a button.
 * Used for preview and download actions.
 */
const StyledLinkButton = styled.a`
  background-color: ${theme.colors.background};
  border: none;
  border-radius: 6px;
  color: ${theme.colors.white};
  display: flex;
  align-items: center;
  padding: 4px 6px;
  text-decoration: none;
  cursor: pointer;
  font-size: ${theme.fontSizes.bodySmall};
  line-height: 16px;
  height: 28px;

  .material-symbols-outlined {
    font-size: ${theme.fontSizes.iconMedium} !important;
  }

  &:hover {
    background-color: ${theme.colors.buttonHover};
  }
`;

/**
 * A button that acts on the file, styled like the download button.
 */
const ActionButton = styled.button`
  background-color: ${theme.colors.background};
  border: none;
  border-radius: 6px;
  color: ${theme.colors.white};
  display: flex;
  align-items: center;
  padding: 4px 6px;
  cursor: pointer;
  font-size: ${theme.fontSizes.bodySmall};
  line-height: 16px;
  height: 28px;

  .material-symbols-outlined {
    font-size: ${theme.fontSizes.iconMedium} !important;
  }

  &:hover:not(:disabled) {
    background-color: ${theme.colors.buttonHover};
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  &[aria-busy='true'] .material-symbols-outlined {
    animation: ${spin} 1s linear infinite;
  }
`;

// A label wider than the row wraps, while the buttons beside it do not.
const ProgressLabel = styled.span`
  font-size: ${theme.fontSizes.bodySmall};
  color: ${theme.colors.textDarker};
  white-space: normal;
  text-align: right;
`;

const LoadingButton = styled.a`
  background-color: ${theme.colors.background};
  border: none;
  border-radius: 6px;
  color: ${theme.colors.white};
  display: flex;
  align-items: center;
  padding: 4px 6px;
  text-decoration: none;
  cursor: not-allowed;
  font-size: ${theme.fontSizes.bodySmall};
  line-height: 16px;
  height: 28px;
  opacity: 0.5;

  .material-symbols-outlined {
    font-size: ${theme.fontSizes.iconMedium} !important;
    animation: ${spin} 1s linear infinite;
  }
`;

/**
 * A component that displays a file name and provides buttons for previewing and downloading.
 *
 * @param {Props} props - The props for the component.
 * @returns {JSX.Element} A row with the file name and action buttons.
 */
const DownloadRow = ({
  fileName,
  extension,
  content,
  preview,
  setPreview,
  previewKey,
  pending,
  freshness,
  onAutoroute,
  autorouteDisabled,
  onRefresh,
  onDelete,
  onCancel,
  progressLabel,
  'data-testid': dataTestId,
}: Props) => {
  const name = `${fileName}.${extension}`;
  // Pending files show a loading button: a file being routed, or an STL
  // without content. A kicad_pcb file without a preview still shows the
  // download button.
  const showLoadingButton = pending ?? (extension === 'stl' && !content);
  // Determine if this row is disabled (pending file or KiCad Preview disabled)
  const isDisabled =
    showLoadingButton || (extension === 'kicad_pcb' && !preview);

  const handleDownload = () => {
    if (showLoadingButton) return;
    trackEvent('download_button_clicked', {
      download_type: extension,
      source: 'downloads_panel',
    });
    const element = document.createElement('a');
    const file = new Blob([content as BlobPart], { type: 'octet/stream' });
    const url = URL.createObjectURL(file);
    element.href = url;
    element.download = `${fileName}.${extension}`;
    document.body.appendChild(element);
    try {
      element.click();
    } finally {
      document.body.removeChild(element);
      URL.revokeObjectURL(url);
    }
  };

  const handlePreview = () => {
    if (preview && !isDisabled) {
      setPreview(preview);
    }
  };

  const testId = dataTestId ? `${dataTestId}-${extension}` : undefined;
  const hasRoutingControls = Boolean(
    freshness ||
    progressLabel ||
    onAutoroute ||
    onRefresh ||
    onDelete ||
    onCancel
  );

  return (
    <Row data-testid={testId} $wrap={hasRoutingControls}>
      <FileName
        $active={previewKey === preview?.key}
        $hasPreview={!!preview}
        $disabled={isDisabled}
        $stale={freshness !== undefined}
        onClick={handlePreview}
        data-testid={testId && `${testId}-preview`}
      >
        {fileName}.{extension}
      </FileName>
      <Buttons>
        {progressLabel && <ProgressLabel>{progressLabel}</ProgressLabel>}
        <Actions>
          {freshness && (
            <InfoPopover
              label={`Why ${name} is out of date`}
              icon="warning"
              color={theme.colors.warningIcon}
            >
              {FRESHNESS_MESSAGES[freshness]}
            </InfoPopover>
          )}
          {onAutoroute && (
            <ActionButton
              type="button"
              onClick={onAutoroute}
              disabled={autorouteDisabled !== undefined}
              aria-busy={autorouteDisabled === 'busy' || undefined}
              title={
                autorouteDisabled === 'unsupported'
                  ? 'Requires the kicad8 template'
                  : undefined
              }
              aria-label={`Autoroute ${name}`}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                {autorouteDisabled === 'busy' ? 'progress_activity' : 'route'}
              </span>
            </ActionButton>
          )}
          {onRefresh && (
            <ActionButton
              type="button"
              onClick={onRefresh}
              aria-label={`Refresh ${name}`}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                refresh
              </span>
            </ActionButton>
          )}
          {onDelete && (
            <ActionButton
              type="button"
              onClick={onDelete}
              aria-label={`Delete ${name}`}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                delete
              </span>
            </ActionButton>
          )}
          {onCancel && (
            <ActionButton
              type="button"
              onClick={onCancel}
              aria-label={`Cancel autorouting ${name}`}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                close
              </span>
            </ActionButton>
          )}
          {showLoadingButton ? (
            <LoadingButton
              aria-label={`${pending ? 'Routing' : 'Generating'} ${name}`}
              data-testid={testId && `${testId}-loading`}
            >
              <span className="material-symbols-outlined">
                progress_activity
              </span>
            </LoadingButton>
          ) : (
            <StyledLinkButton
              onClick={handleDownload}
              aria-label={`Download ${fileName}.${extension}`}
              data-testid={testId && `${testId}-download`}
            >
              <span className="material-symbols-outlined">download</span>
            </StyledLinkButton>
          )}
        </Actions>
      </Buttons>
    </Row>
  );
};

export default DownloadRow;
