import React, { useCallback, useEffect, useState, useRef } from 'react';
import {
  createShareableUri,
  extractUsedInjectionsFromCanonical,
} from '../utils/share';
import { isValidInjection } from '../utils/injections';
import type { Results } from '../types/results';
import type {
  WorkerRequest,
  WorkerResponse,
} from '../workers/ergogen.worker.types';
import {
  createWorkerClient,
  WorkerRequestError,
} from '../workers/workerClient';
import { createErgogenWorker } from '../workers/workerFactory';
import { trackError, trackEvent } from '../utils/analytics';
import {
  Badge,
  ButtonWrapper,
  CheckboxInput,
  CloseButton,
  CopyButton,
  DialogBox,
  ErrorText,
  InfoText,
  InjectionItem,
  InjectionLabel,
  InjectionListContainer,
  InputContainer,
  LoadingContainer,
  Message,
  Overlay,
  PrimaryButton,
  ShareInput,
  Spinner,
  SwitchContainer,
  SwitchInput,
  SwitchRow,
  SwitchSlider,
  Title,
} from './ShareDialog.styles';

/**
 * Props for the ShareDialog component.
 */
type ShareDialogProps = {
  config: string;
  injections?: string[][];
  onClose: () => void;
  'data-testid'?: string;
};

/**
 * Copies text to the clipboard with fallback support.
 * Sets the copied state and manages timeout for resetting it.
 * It reports a failed copy itself, so its promise never rejects.
 *
 * @param text - The text to copy to the clipboard
 * @param setCopied - State setter function to update copied status
 * @param timeoutRef - Ref to store the timeout ID for cleanup
 */
const copyToClipboardWithFallback = async (
  text: string,
  setCopied: (value: boolean) => void,
  timeoutRef: React.MutableRefObject<NodeJS.Timeout | null>,
  onSuccess?: () => void
): Promise<void> => {
  try {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    onSuccess?.();
    // Clear any existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    // Reset after 2.5 seconds
    timeoutRef.current = setTimeout(() => {
      setCopied(false);
    }, 2500);
  } catch (error) {
    console.error('Failed to copy shareable URI to clipboard:', error);
    // Fallback: try using the older execCommand API
    try {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.opacity = '0';
      document.body.appendChild(textArea);
      textArea.select();
      // execCommand returns false when copying is unsupported or blocked
      const didCopy = document.execCommand('copy');
      document.body.removeChild(textArea);
      if (!didCopy) {
        trackError(
          'The browser rejected the copy command',
          false,
          'share_dialog',
          'SHARE_LINK_COPY_FAILED'
        );
        return;
      }
      setCopied(true);
      onSuccess?.();
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => {
        setCopied(false);
      }, 2500);
    } catch (fallbackError) {
      trackError(
        fallbackError instanceof Error ? fallbackError : String(fallbackError),
        false,
        'share_dialog',
        'SHARE_LINK_COPY_FAILED'
      );
    }
  }
};

/**
 * A dialog component that allows selecting custom footprints/libraries, runs analysis,
 * and displays a shareable link.
 */
const ShareDialog: React.FC<ShareDialogProps> = ({
  config,
  injections,
  onClose,
  'data-testid': dataTestId,
}) => {
  const safeInjections = React.useMemo(() => injections || [], [injections]);
  const [step, setStep] = useState<1 | 2>(1);
  const [includeCustom, setIncludeCustom] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [shareLink, setShareLink] = useState('');
  const [selectionItems, setSelectionItems] = useState<
    {
      type: string;
      name: string;
      content: string;
      checked: boolean;
    }[]
  >([]);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);

  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Background analysis effect
  useEffect(() => {
    if (
      !includeCustom ||
      hasAnalyzed ||
      safeInjections.length === 0 ||
      step !== 1
    ) {
      return;
    }

    setLoading(true);
    setError(null);

    const worker = createErgogenWorker();
    if (!worker) {
      setError('Could not initialize background worker.');
      trackError(
        'The browser cannot start a worker',
        false,
        'share_dialog',
        'GENERATION_WORKER_FAILED'
      );
      setLoading(false);
      return;
    }

    const client = createWorkerClient<WorkerRequest, WorkerResponse>(
      worker,
      'share-analysis-'
    );

    const showAnalysis = (response: WorkerResponse) => {
      if (response.type === 'success') {
        const canonical = (response.results as Results | null)?.canonical;
        const {
          footprints: usedFootprints,
          templates: usedTemplates,
          outlines: usedOutlines,
        } = extractUsedInjectionsFromCanonical(canonical);

        const eligibleItems = safeInjections
          .filter(isValidInjection)
          .map(([type, name, content]) => {
            let isEligible: boolean;
            if (type === 'footprint') {
              isEligible = usedFootprints.has(name);
            } else if (type === 'template') {
              isEligible = usedTemplates.has(name);
            } else if (type === 'outline') {
              isEligible = usedOutlines.has(name);
            } else {
              isEligible = true;
            }
            return { type, name, content, checked: isEligible, isEligible };
          })
          .filter((item) => item.isEligible)
          .map(({ type, name, content, checked }) => ({
            type,
            name,
            content,
            checked,
          }));

        setSelectionItems(eligibleItems);
        setHasAnalyzed(true);
      } else {
        const message = response.error || 'Failed to analyze configuration.';
        setError(message);
        trackError(message, false, 'share_dialog', response.code);
      }
      setLoading(false);
      client.dispose();
    };

    const showFailure = (failure: unknown) => {
      if (
        failure instanceof WorkerRequestError &&
        failure.reason === 'cancelled'
      ) {
        return;
      }
      setError('Worker encountered an error during analysis.');
      trackError(
        failure instanceof Error ? failure.message : String(failure),
        false,
        'share_dialog',
        'GENERATION_WORKER_FAILED'
      );
      setLoading(false);
      client.dispose();
    };

    const { response } = client.request({
      type: 'generate',
      inputConfig: config,
      injectionInput: safeInjections,
      options: {
        debug: true,
      },
    });
    void response.then(showAnalysis, showFailure);

    return client.dispose;
  }, [includeCustom, hasAnalyzed, safeInjections, config, step]);

  const checkedCountRef = useRef(0);
  checkedCountRef.current = includeCustom
    ? selectionItems.filter((item) => item.checked).length
    : 0;

  const trackShareCopy = useCallback((source: string) => {
    trackEvent('share_link_copied', {
      has_injections: checkedCountRef.current > 0,
      injections_count: checkedCountRef.current,
      source,
    });
  }, []);

  // Auto-copy on mount of Step 2
  useEffect(() => {
    if (step === 2 && shareLink) {
      void copyToClipboardWithFallback(shareLink, setCopied, timeoutRef, () => {
        trackShareCopy('auto');
      });
    }
  }, [shareLink, step, trackShareCopy]);

  // Handle Esc key press
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  // Focus input on step 2 mount
  useEffect(() => {
    if (step === 2 && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [step]);

  // Cleanup timeout on unmount
  useEffect(() => {
    const currentTimeoutRef = timeoutRef;
    return () => {
      if (currentTimeoutRef.current) {
        clearTimeout(currentTimeoutRef.current);
      }
    };
  }, []);

  const handleToggleItem = (index: number) => {
    setSelectionItems((prev) =>
      prev.map((item, idx) =>
        idx === index ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const handleGenerateLink = () => {
    const checkedItems = includeCustom
      ? selectionItems.filter((item) => item.checked)
      : [];
    const finalInjections =
      checkedItems.length > 0
        ? checkedItems.map((item) => [item.type, item.name, item.content])
        : undefined;

    const link = createShareableUri({
      config,
      injections: finalInjections,
    });

    setShareLink(link);
    setStep(2);
  };

  const copyToClipboard = () => {
    void copyToClipboardWithFallback(shareLink, setCopied, timeoutRef, () => {
      trackShareCopy('button');
    });
  };

  return (
    <Overlay
      data-testid={dataTestId}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <DialogBox
        data-testid={dataTestId && `${dataTestId}-box`}
        onClick={(e) => e.stopPropagation()}
      >
        <CloseButton
          onClick={onClose}
          data-testid={dataTestId && `${dataTestId}-close`}
          aria-label="Close dialog"
        >
          <span className="material-symbols-outlined">close</span>
        </CloseButton>

        {step === 1 ? (
          <>
            <Title>Share Configuration</Title>
            <Message>
              Configure what content should be included when sharing your
              keyboard design.
            </Message>

            <SwitchRow>
              <SwitchContainer htmlFor="include-libraries-toggle">
                <SwitchInput
                  id="include-libraries-toggle"
                  type="checkbox"
                  checked={includeCustom}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setIncludeCustom(checked);
                    if (!checked) {
                      setLoading(false);
                      setError(null);
                    }
                  }}
                  aria-label="Include custom libraries"
                />
                <SwitchSlider $checked={includeCustom} />
                <span>Include custom libraries</span>
              </SwitchContainer>
            </SwitchRow>

            {includeCustom && (
              <>
                {loading && (
                  <LoadingContainer>
                    <Spinner />
                    <span>Analyzing configuration...</span>
                  </LoadingContainer>
                )}

                {error && <ErrorText>{error}</ErrorText>}

                {!loading && !error && safeInjections.length === 0 && (
                  <InfoText>No custom libraries loaded.</InfoText>
                )}

                {!loading &&
                  !error &&
                  safeInjections.length > 0 &&
                  selectionItems.length === 0 && (
                    <InfoText>
                      No custom footprints or libraries are used in this
                      configuration.
                    </InfoText>
                  )}

                {!loading && !error && selectionItems.length > 0 && (
                  <InjectionListContainer>
                    {selectionItems.map((item, idx) => (
                      <InjectionItem key={`${item.type}-${item.name}`}>
                        <CheckboxInput
                          id={`injection-${item.name}`}
                          type="checkbox"
                          checked={item.checked}
                          onChange={() => handleToggleItem(idx)}
                          aria-label={item.name}
                        />
                        <Badge $type={item.type}>{item.type}</Badge>
                        <InjectionLabel htmlFor={`injection-${item.name}`}>
                          {item.name}
                        </InjectionLabel>
                      </InjectionItem>
                    ))}
                  </InjectionListContainer>
                )}
              </>
            )}

            <ButtonWrapper>
              <PrimaryButton onClick={handleGenerateLink} disabled={loading}>
                Share
              </PrimaryButton>
            </ButtonWrapper>
          </>
        ) : (
          <>
            <Title>Shareable Configuration Link</Title>
            <Message>
              Share this link with others to let them view and use your keyboard
              configuration, including all of your custom footprints.
            </Message>
            <InputContainer>
              <ShareInput
                ref={inputRef}
                type="text"
                value={shareLink}
                readOnly
                data-testid={dataTestId && `${dataTestId}-input`}
                aria-label="Share link"
              />
              <ButtonWrapper>
                <CopyButton
                  onClick={copyToClipboard}
                  data-testid={dataTestId && `${dataTestId}-copy`}
                  aria-label={copied ? 'Link copied' : 'Copy link'}
                >
                  <span className="material-symbols-outlined">
                    {copied ? 'check' : 'content_copy'}
                  </span>
                  {copied ? 'Link copied' : 'Copy link'}
                </CopyButton>
              </ButtonWrapper>
            </InputContainer>
          </>
        )}
      </DialogBox>
    </Overlay>
  );
};

export default ShareDialog;
