import { Editor, OnMount } from '@monaco-editor/react';
import { useCallback, useEffect, useRef } from 'react';
import debounce from 'lodash.debounce';
import { getConfigs, updateRealtimeConfigInput } from '../configs/configsStore';
import { useConfigs } from '../configs/useConfigs';
import { useConfigContext } from '../context/ConfigContext';
import { trackEvent } from '../utils/analytics';
import { reportRejection } from '../utils/reportRejection';

/**
 * Props for the ConfigEditor component.
 * @typedef {object} Props
 * @property {string} [className] - An optional CSS class name for the component's container.
 * @property {string} [data-testid] - An optional data-testid attribute for testing purposes.
 */
type Props = {
  className?: string;
  'data-testid'?: string;
  'aria-label'?: string;
};

/**
 * A component that provides a YAML editor for configuring Ergogen settings.
 * It uses the Monaco Editor for a rich editing experience and shows the document
 * of src/configs, which it changes through the ConfigContext.
 *
 * @param {Props} props - The props for the component.
 * @returns {JSX.Element} A container with the Monaco Editor instance.
 */
const ConfigEditor = ({
  className,
  'data-testid': dataTestId,
  'aria-label': ariaLabel,
}: Props) => {
  const configContext = useConfigContext();
  const editorRef = useRef<Parameters<OnMount>[0] | null>(null);

  const configInput = useConfigs((state) => state.configInput);
  const activeConfigId = useConfigs((state) => state.activeConfigId);
  const isPreview = useConfigs((state) => state.isPreview);
  const documentVersion = useConfigs((state) => state.documentVersion);

  const contextRef = useRef(configContext);
  contextRef.current = configContext;

  // Create a debounced setConfigInput to avoid updating context on every keystroke.
  // Each scheduled edit carries the documentVersion active when the edit started;
  // if the workspace switched documents (including blur-on-unmount during a
  // hashchange or preview->preview load), drop the stale edit instead of writing
  // it into the new document.
  const debouncedSetConfigInput = useRef(
    debounce((val: string, editDocumentVersion: number) => {
      if (getConfigs().documentVersion !== editDocumentVersion) return;
      contextRef.current?.setConfigInput(val);
    }, 500)
  ).current;

  // Cancel pending debounced saves on unmount or when switching configs/preview
  // so edits from a previous config cannot overwrite the newly active config.
  useEffect(() => {
    return () => {
      debouncedSetConfigInput.cancel();
    };
  }, [debouncedSetConfigInput, activeConfigId, isPreview, documentVersion]);

  // Sync editor value with configInput (only when changed from outside)
  useEffect(() => {
    if (editorRef.current) {
      // If the editor currently has focus, the changes came from user typing.
      // Do not overwrite the editor as that resets the cursor position.
      if (editorRef.current.hasTextFocus()) {
        return;
      }
      const currentVal = editorRef.current.getValue();
      if (configInput !== currentVal) {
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
      const editDocumentVersion = getConfigs().documentVersion;

      // Keep the text immediately (without triggering re-renders)
      updateRealtimeConfigInput(textInput);

      // Debounce the state/localStorage update
      debouncedSetConfigInput(textInput, editDocumentVersion);
    },
    [debouncedSetConfigInput]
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
        const context = contextRef.current;
        if (!context) return;
        const currentConfig = editor.getValue();
        // Cancel pending debounces and apply immediately
        debouncedSetConfigInput.cancel();
        updateRealtimeConfigInput(currentConfig);
        context.setConfigInput(currentConfig);
        trackEvent('shortcut_used', { action: 'generate' });
        context
          .generateNow(currentConfig, context.injectionInput, {
            pointsonly: false,
            isManual: true,
          })
          .catch(reportRejection(context.setError, 'Failed to generate'));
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
      />
    </div>
  );
};

export default ConfigEditor;
