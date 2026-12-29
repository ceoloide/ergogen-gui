import type { Mock } from 'vitest';
import { userEvent } from 'vitest/browser';
import { render, screen } from '@testing-library/react';
import { loader } from '@monaco-editor/react';
import styled from 'styled-components';
import ConfigEditor from './ConfigEditor';
import { useConfigContext } from '../context/ConfigContext';
import { trackEvent } from '../utils/analytics';

vi.mock('../context/ConfigContext', () => ({
  useConfigContext: vi.fn(),
}));

vi.mock('../utils/analytics', () => ({
  trackEvent: vi.fn(),
}));

/** Monaco fills its container, which the app gives a size. */
const Editor = styled(ConfigEditor)`
  width: 600px;
  height: 200px;
`;

const spies = {
  updateRealtimeConfigInput: vi.fn(),
  setConfigInput: vi.fn(),
};

/** The version of the open document. The app raises it when that changes. */
let documentVersion = 0;

/** Makes the editor read these values from its context when it next renders. */
const setContext = (values: Record<string, unknown>) => {
  (useConfigContext as Mock).mockReturnValue({
    ...spies,
    configInput: 'points: {}',
    injectionInput: [],
    generateNow: vi.fn().mockResolvedValue(undefined),
    activeConfigId: 'cfg-a',
    isPreview: false,
    documentVersion,
    getDocumentVersion: () => documentVersion,
    ...values,
  });
};

/** Types `text` at the end of `line`, the only line that the editor shows. */
const typeAfter = async (line: string, text: string) => {
  const shown = await screen.findByText(
    (_, element) =>
      element?.className === 'view-line' &&
      element.textContent?.replaceAll('\u00a0', ' ') === line
  );
  await userEvent.click(shown);
  await userEvent.keyboard(text);
  expect(spies.updateRealtimeConfigInput).toHaveBeenLastCalledWith(line + text);
};

/** Waits longer than the editor waits after an edit before it saves it. */
const passDebounce = () => new Promise((resolve) => setTimeout(resolve, 600));

describe('ConfigEditor', () => {
  beforeAll(() => {
    loader.config({ paths: { vs: '/monaco/vs' } });
  });

  beforeEach(() => {
    documentVersion = 0;
  });

  it('uses the latest injectionInput and generateNow in the Monaco Ctrl/Cmd+Enter action after prop updates', async () => {
    // Arrange
    const initialGenerateNow = vi.fn().mockResolvedValue(undefined);
    const updatedGenerateNow = vi.fn().mockResolvedValue(undefined);
    const updatedInjections = [
      ['footprint', 'custom_sw', 'module.exports = {}'],
    ];
    setContext({ generateNow: initialGenerateNow });
    const { rerender } = render(<Editor />);
    await typeAfter('points: {}', ' # edited');
    setContext({
      generateNow: updatedGenerateNow,
      injectionInput: updatedInjections,
    });
    rerender(<Editor />);

    // Act
    await userEvent.keyboard('{ControlOrMeta>}{Enter}{/ControlOrMeta}');

    // Assert
    expect(spies.setConfigInput).toHaveBeenCalledWith('points: {} # edited');
    expect(initialGenerateNow).not.toHaveBeenCalled();
    expect(updatedGenerateNow).toHaveBeenCalledWith(
      'points: {} # edited',
      updatedInjections,
      { pointsonly: false, isManual: true }
    );
    expect(trackEvent).toHaveBeenCalledWith('shortcut_used', {
      action: 'generate',
    });
  });

  it('cancels a pending debounced edit when switching configurations so the old text cannot overwrite the new config', async () => {
    // Arrange
    setContext({ configInput: 'points: { a: {} }' });
    const { rerender } = render(<Editor />);

    // Act: type in cfg-a, then switch to cfg-b before the 500ms debounce fires
    await typeAfter('points: { a: {} }', ' # edited');
    documentVersion++;
    setContext({ configInput: 'points: { b: {} }', activeConfigId: 'cfg-b' });
    rerender(<Editor />);
    await passDebounce();

    // Assert
    expect(spies.setConfigInput).not.toHaveBeenCalled();
  });

  it('drops a blur-flushed edit when the document version advances before Monaco unmounts', async () => {
    // Arrange: a blur saves the edit at once, without the 500ms debounce
    setContext({});
    render(<Editor />);
    const blur = () => (document.activeElement as HTMLElement).blur();
    await typeAfter('points: {}', ' # one');
    blur();
    expect(spies.setConfigInput).toHaveBeenCalledExactlyOnceWith(
      'points: {} # one'
    );

    // Act: the user types, then a share link synchronously advances
    // documentVersion and unmounting the editor triggers a blur flush.
    await typeAfter('points: {} # one', ' two');
    documentVersion++;
    blur();
    await passDebounce();

    // Assert: stale edit is dropped instead of being flushed into the new preview
    expect(spies.setConfigInput).toHaveBeenCalledTimes(1);
  });

  it('drops a pending debounced edit when switching from one shared preview to another', async () => {
    // Arrange: both share link 1 and share link 2 have isPreview=true and activeConfigId=null
    const preview = { activeConfigId: null, isPreview: true };
    setContext({ ...preview, configInput: 'points: { link1: {} }' });
    const { rerender } = render(<Editor />);

    // Act: user types in link 1, then link 2 loads before the 500ms timer fires
    await typeAfter('points: { link1: {} }', ' # edited');
    documentVersion++;
    setContext({ ...preview, configInput: 'points: { link2: {} }' });
    rerender(<Editor />);
    await passDebounce();

    // Assert
    expect(spies.setConfigInput).not.toHaveBeenCalled();
  });
});
