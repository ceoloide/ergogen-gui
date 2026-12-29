import { Editor, OnMount } from '@monaco-editor/react';
import React, { useCallback, useEffect, useRef } from 'react';
import debounce from 'lodash.debounce';
import { useConfigContext } from '../context/ConfigContext';
import { trackEvent } from '../utils/analytics';
import { reportRejection } from '../utils/reportRejection';

/**
 * Defines the options for the Monaco Editor instance.
 * @typedef {object} EditorOptions
 * @property {boolean} [readOnly] - If true, the editor will be in read-only mode.
 */
type EditorOptions = {
  readOnly?: boolean;
};

/**
 * Props for the ConfigEditor component.
 * @typedef {object} Props
 * @property {string} [className] - An optional CSS class name for the component's container.
 * @property {EditorOptions} [options] - Optional settings for the Monaco Editor.
 * @property {string} [data-testid] - An optional data-testid attribute for testing purposes.
 */
type Props = {
  className?: string;
  options?: EditorOptions;
  'data-testid'?: string;
  'aria-label'?: string;
};

/**
 * A component that provides a YAML editor for configuring Ergogen settings.
 * It uses the Monaco Editor for a rich editing experience and integrates with the ConfigContext
 * to manage the configuration state.
 *
 * @param {Props} props - The props for the component.
 * @returns {JSX.Element} A container with the Monaco Editor instance.
 */
const ConfigEditor = ({
  className,
  options,
  'data-testid': dataTestId,
  'aria-label': ariaLabel,
}: Props) => {
  const configContext = useConfigContext();
  const editorRef = useRef<Parameters<OnMount>[0] | null>(null);

  // Provide safe defaults when context is null to avoid conditional hooks
  const defaults = {
    configInput: undefined as string | undefined,
    setConfigInput: ((
      _val: string | undefined
    ) => {}) as unknown as React.Dispatch<
      React.SetStateAction<string | undefined>
    >,
    updateRealtimeConfigInput: (_val: string | undefined) => {},
    injectionInput: undefined as string[][] | undefined,
    generateNow: (async () => {}) as (
      textInput: string | undefined,
      injectionInput: string[][] | undefined,
      options?: { pointsonly?: boolean; isManual?: boolean }
    ) => Promise<void>,
    setError: (_message: string) => {},
    activeConfigId: null as string | null,
    isPreview: false,
    documentVersion: 0,
    getDocumentVersion: () => 0,
  };

  const {
    configInput,
    updateRealtimeConfigInput,
    setConfigInput,
    injectionInput,
    generateNow,
    setError,
    activeConfigId,
    isPreview,
    documentVersion = 0,
    getDocumentVersion = () => documentVersion,
  } = configContext ?? defaults;

  const latestPropsRef = useRef({
    updateRealtimeConfigInput,
    setConfigInput,
    injectionInput,
    generateNow,
    setError,
    getDocumentVersion,
  });
  latestPropsRef.current = {
    updateRealtimeConfigInput,
    setConfigInput,
    injectionInput,
    generateNow,
    setError,
    getDocumentVersion,
  };

  // Create a debounced setConfigInput to avoid updating context on every keystroke.
  // Each scheduled edit carries the documentVersion active when the edit started;
  // if the workspace switched documents (including blur-on-unmount during a
  // hashchange or preview->preview load), drop the stale edit instead of writing
  // it into the new document.
  const debouncedSetConfigInput = useRef(
    debounce((val: string, editDocumentVersion: number) => {
      if (latestPropsRef.current.getDocumentVersion() !== editDocumentVersion) {
        return;
      }
      latestPropsRef.current.setConfigInput(val);
    }, 500)
  ).current;

  // Cancel pending debounced saves on unmount or when switching configs/preview
  // so edits from a previous config cannot overwrite the newly active config.
  useEffect(() => {
    return () => {
      debouncedSetConfigInput.cancel();
    };
  }, [debouncedSetConfigInput, activeConfigId, isPreview, documentVersion]);

  // Sync editor value with context configInput (only when changed from outside)
  useEffect(() => {
    if (editorRef.current) {
      // If the editor currently has focus, the changes came from user typing.
      // Do not overwrite the editor as that resets the cursor position.
      if (editorRef.current.hasTextFocus()) {
        return;
      }
      const currentVal = editorRef.current.getValue();
      if (configInput !== undefined && configInput !== currentVal) {
        editorRef.current.setValue(configInput);
      }
    }
  }, [configInput]);

  /**
   * Handles changes in the editor's content.
   * Updates the global configuration state if the input is valid.
   * @param {string | undefined} textInput - The new text content from the editor.
   */
  const handleChange = useCallback(
    (textInput: string | undefined) => {
      if (textInput === undefined) return;
      const editDocumentVersion = latestPropsRef.current.getDocumentVersion();

      // Sync the realtime value ref immediately (without triggering re-renders)
      updateRealtimeConfigInput(textInput);

      // Debounce the state/localStorage update
      debouncedSetConfigInput(textInput, editDocumentVersion);
    },
    [debouncedSetConfigInput, updateRealtimeConfigInput]
  );

  const handleEditorDidMount: OnMount = (editor, monaco) => {
    editorRef.current = editor;

    // Flush/save changes immediately on blur to ensure download/generate buttons have the latest value
    editor.onDidBlurEditorText(() => {
      debouncedSetConfigInput.flush();
    });

    editor.addAction({
      id: 'generate-config',
      label: 'Generate',
      keybindings: [monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter],
      run: () => {
        const {
          updateRealtimeConfigInput: updateRealtime,
          setConfigInput: applyConfigInput,
          injectionInput: latestInjections,
          generateNow: runGenerateNow,
          setError: showError,
        } = latestPropsRef.current;
        const currentConfig = editor.getValue();
        // Cancel pending debounces and apply immediately
        debouncedSetConfigInput.cancel();
        updateRealtime(currentConfig);
        applyConfigInput(currentConfig);
        trackEvent('shortcut_used', { action: 'generate' });
        runGenerateNow(currentConfig, latestInjections, {
          pointsonly: false,
          isManual: true,
        }).catch(reportRejection(showError, 'Failed to generate'));
      },
    });
  };

  if (!configContext) return null;

  return (
    <div className={className} data-testid={dataTestId} aria-label={ariaLabel}>
      <Editor
        key={`${isPreview ? 'preview' : activeConfigId || 'preview'}-${documentVersion}`}
        height="100%"
        defaultLanguage="yaml"
        language="yaml"
        onChange={handleChange}
        onMount={handleEditorDidMount}
        defaultValue={configInput}
        theme={'ergogen-theme'}
        options={options || undefined}
      />
    </div>
  );
};

export default ConfigEditor;
