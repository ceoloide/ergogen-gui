import type { Mock } from 'vitest';
import React from 'react';
import { render } from '@testing-library/react';
import ConfigEditor from './ConfigEditor';
import { useConfigContext } from '../context/ConfigContext';
import { trackEvent } from '../utils/analytics';

let capturedOnChange: ((val: string | undefined) => void) | null = null;
let capturedOnBlur: (() => void) | null = null;
let capturedAction: { run: () => void } | null = null;
let mockEditorValue = 'points: { initial: {} }';
const mockEditor = {
  getValue: vi.fn(() => mockEditorValue),
  setValue: vi.fn(),
  hasTextFocus: vi.fn(() => false),
  onDidBlurEditorText: vi.fn((cb: () => void) => {
    capturedOnBlur = cb;
  }),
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
  }: {
    onMount?: (e: unknown, m: unknown) => void;
    onChange?: (val: string | undefined) => void;
  }) => {
    capturedOnChange = onChange ?? null;
    const onMountRef = React.useRef(onMount);
    React.useEffect(() => {
      onMountRef.current?.(mockEditor, mockMonaco);
    }, []);
    return <div data-testid="monaco-mock" />;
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
    capturedOnChange = null;
    capturedOnBlur = null;
    mockEditorValue = 'points: { latest: {} }';
  });

  it('uses the latest injectionInput and generateNow in the Monaco Ctrl/Cmd+Enter action after prop updates', () => {
    const initialGenerateNow = vi.fn().mockResolvedValue(undefined);
    const updatedGenerateNow = vi.fn().mockResolvedValue(undefined);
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

  it('cancels a pending debounced edit when switching configurations so the old text cannot overwrite the new config', () => {
    // Arrange
    vi.useFakeTimers();
    try {
      const setConfigInput = vi.fn();
      const updateRealtimeConfigInput = vi.fn();

      (useConfigContext as Mock).mockReturnValue({
        configInput: 'points: { a: {} }',
        updateRealtimeConfigInput,
        setConfigInput,
        injectionInput: [],
        generateNow: vi.fn(),
        activeConfigId: 'cfg-a',
        isPreview: false,
      });

      const { rerender } = render(<ConfigEditor />);

      // Act: type in cfg-a, then switch to cfg-b before the 500ms debounce fires
      capturedOnChange?.('points: { edited_a: {} }');
      (useConfigContext as Mock).mockReturnValue({
        configInput: 'points: { b: {} }',
        updateRealtimeConfigInput,
        setConfigInput,
        injectionInput: [],
        generateNow: vi.fn(),
        activeConfigId: 'cfg-b',
        isPreview: false,
      });
      rerender(<ConfigEditor />);
      vi.advanceTimersByTime(600);

      // Assert
      expect(setConfigInput).not.toHaveBeenCalled();
    } finally {
      vi.useRealTimers();
    }
  });

  it('drops a blur-flushed edit when the document version advances before Monaco unmounts', () => {
    // Arrange: simulate saved config A -> share link where loadPreview advances
    // documentVersion synchronously before React unmounts the focused editor
    // and Monaco fires onDidBlurEditorText -> debounced.flush().
    vi.useFakeTimers();
    try {
      const setConfigInput = vi.fn();
      const updateRealtimeConfigInput = vi.fn();
      let currentDocVersion = 1;
      const getDocumentVersion = () => currentDocVersion;

      (useConfigContext as Mock).mockReturnValue({
        configInput: 'points: { a: {} }',
        updateRealtimeConfigInput,
        setConfigInput,
        injectionInput: [],
        generateNow: vi.fn(),
        activeConfigId: 'cfg-a',
        isPreview: false,
        documentVersion: 1,
        getDocumentVersion,
      });

      render(<ConfigEditor />);

      // Act: user types in cfg-a, then a share link synchronously advances
      // documentVersion and unmounting the editor triggers a blur flush.
      capturedOnChange?.('points: { edited_a: {} }');
      currentDocVersion = 2;
      capturedOnBlur?.();

      // Assert: stale edit is dropped instead of being flushed into the new preview
      expect(setConfigInput).not.toHaveBeenCalled();
    } finally {
      vi.useRealTimers();
    }
  });

  it('drops a pending debounced edit when switching from one shared preview to another', () => {
    // Arrange: both share link 1 and share link 2 have isPreview=true and activeConfigId=null
    vi.useFakeTimers();
    try {
      const setConfigInput = vi.fn();
      const updateRealtimeConfigInput = vi.fn();
      let currentDocVersion = 2;
      const getDocumentVersion = () => currentDocVersion;

      (useConfigContext as Mock).mockReturnValue({
        configInput: 'points: { link1: {} }',
        updateRealtimeConfigInput,
        setConfigInput,
        injectionInput: [],
        generateNow: vi.fn(),
        activeConfigId: null,
        isPreview: true,
        documentVersion: 2,
        getDocumentVersion,
      });

      const { rerender } = render(<ConfigEditor />);

      // Act: user types in link 1, then link 2 loads before the 500ms timer fires
      capturedOnChange?.('points: { edited_link1: {} }');
      currentDocVersion = 3;
      (useConfigContext as Mock).mockReturnValue({
        configInput: 'points: { link2: {} }',
        updateRealtimeConfigInput,
        setConfigInput,
        injectionInput: [],
        generateNow: vi.fn(),
        activeConfigId: null,
        isPreview: true,
        documentVersion: 3,
        getDocumentVersion,
      });
      rerender(<ConfigEditor />);
      vi.advanceTimersByTime(600);

      // Assert
      expect(setConfigInput).not.toHaveBeenCalled();
    } finally {
      vi.useRealTimers();
    }
  });
});
