import type { Mock } from 'vitest';
import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import ConfigEditor from './ConfigEditor';
import { useConfigContext } from '../context/ConfigContext';
import { trackEvent } from '../utils/analytics';

let capturedAction: { run: () => void } | null = null;
let mockEditorValue = 'points: { initial: {} }';
const mockEditor = {
  getValue: vi.fn(() => mockEditorValue),
  setValue: vi.fn(),
  hasTextFocus: vi.fn(() => false),
  onDidBlurEditorText: vi.fn((_onBlur: () => void) => {}),
  addAction: vi.fn((action: { run: () => void }) => {
    capturedAction = action;
  }),
};

const mockMonaco = {
  KeyMod: { CtrlCmd: 2048 },
  KeyCode: { Enter: 3 },
};

vi.mock('@monaco-editor/react', () => ({
  Editor: ({
    onMount,
    onChange,
    defaultValue,
  }: {
    onMount?: (e: unknown, m: unknown) => void;
    onChange?: (value: string) => void;
    defaultValue?: string;
  }) => {
    const onMountRef = React.useRef(onMount);
    React.useEffect(() => {
      onMountRef.current?.(mockEditor, mockMonaco);
    }, []);
    // The browser blurs a focused editor when React removes it.
    React.useLayoutEffect(
      () => () => mockEditor.onDidBlurEditorText.mock.lastCall?.[0](),
      []
    );
    return (
      <textarea
        aria-label="Editor content"
        defaultValue={defaultValue}
        onChange={(event) => onChange?.(event.target.value)}
      />
    );
  },
}));

vi.mock('../context/ConfigContext', () => ({
  useConfigContext: vi.fn(),
}));

vi.mock('../utils/analytics', () => ({
  trackEvent: vi.fn(),
}));

describe('ConfigEditor', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    capturedAction = null;
    mockEditorValue = 'points: { latest: {} }';
  });

  it('uses the latest injectionInput and generateNow in the Monaco Ctrl/Cmd+Enter action after prop updates', () => {
    const initialGenerateNow = vi.fn();
    const updatedGenerateNow = vi.fn();
    const updateRealtimeConfigInput = vi.fn();
    const setConfigInput = vi.fn();
    const updatedInjections = [
      ['footprint', 'custom_sw', 'module.exports = {}'],
    ];

    (useConfigContext as Mock).mockReturnValue({
      configInput: 'points: {}',
      updateRealtimeConfigInput,
      setConfigInput,
      injectionInput: [],
      generateNow: initialGenerateNow,
      activeConfigId: 'cfg-1',
    });

    const { rerender } = render(<ConfigEditor data-testid="config-editor" />);

    (useConfigContext as Mock).mockReturnValue({
      configInput: 'points: {}',
      updateRealtimeConfigInput,
      setConfigInput,
      injectionInput: updatedInjections,
      generateNow: updatedGenerateNow,
      activeConfigId: 'cfg-1',
    });
    rerender(<ConfigEditor data-testid="config-editor" />);

    expect(capturedAction).not.toBeNull();
    capturedAction?.run();

    expect(updateRealtimeConfigInput).toHaveBeenCalledWith(mockEditorValue);
    expect(setConfigInput).toHaveBeenCalledWith(mockEditorValue);
    expect(initialGenerateNow).not.toHaveBeenCalled();
    expect(updatedGenerateNow).toHaveBeenCalledWith(
      mockEditorValue,
      updatedInjections,
      { pointsonly: false, isManual: true }
    );
    expect(trackEvent).toHaveBeenCalledWith('shortcut_used', {
      action: 'generate',
    });
  });

  describe('with an edit that is not saved yet', () => {
    const setConfigInput = vi.fn();
    let latestText: string | undefined;
    const open = (document: { configInput: string }) => {
      latestText = document.configInput;
      (useConfigContext as Mock).mockReturnValue({
        getRealtimeConfigInput: () => latestText,
        updateRealtimeConfigInput: (text: string) => {
          latestText = text;
        },
        setConfigInput,
        injectionInput: [],
        generateNow: vi.fn(),
        isPreview: false,
        previewVersion: 0,
        ...document,
      });
    };
    const editor = () =>
      screen.getByRole('textbox', { name: 'Editor content' });
    const type = (value: string) =>
      fireEvent.change(editor(), { target: { value } });
    const waitPastSave = () => act(() => vi.advanceTimersByTime(1000));

    const configA = { activeConfigId: 'cfg-a', configInput: 'a: 1' };
    const configB = { activeConfigId: 'cfg-b', configInput: 'b: 1' };
    // A preview keeps the ID of the configuration that was open before it.
    const previewB = { ...configA, isPreview: true, previewVersion: 1 };
    const previewC = { ...previewB, configInput: 'c: 1', previewVersion: 2 };

    beforeEach(() => {
      vi.useFakeTimers();
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it('saves the edit while the same configuration stays open', () => {
      open(configA);
      const { rerender } = render(<ConfigEditor />);

      type('a: 2');
      rerender(<ConfigEditor />);
      waitPastSave();

      expect(setConfigInput.mock.calls).toEqual([['a: 2']]);
    });

    it.each([
      ['another configuration', configA, configB],
      ['a shared preview', configA, { ...previewB, configInput: 'b: 1' }],
      ['a second shared preview', previewB, previewC],
    ])('drops the edit when %s opens', (_name, before, after) => {
      open(before);
      const { rerender } = render(<ConfigEditor />);

      type('a: 2');
      open(after);
      rerender(<ConfigEditor />);
      waitPastSave();

      expect(setConfigInput).not.toHaveBeenCalled();
      expect(editor()).toHaveValue(after.configInput);
    });
  });
});
