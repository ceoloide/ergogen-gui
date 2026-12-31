import type { Mock } from 'vitest';
import { userEvent } from 'vitest/browser';
import { render, screen } from '@testing-library/react';
import { loader } from '@monaco-editor/react';
import styled from 'styled-components';
import ConfigEditor from './ConfigEditor';
import {
  dispatchConfigs,
  getConfigs,
  resetConfigs,
} from '../configs/configsStore';
import { useConfigContext } from '../context/ConfigContext';
import { saveStoredConfigs } from '../storage/configStorage';
import { trackEvent } from '../utils/analytics';

vi.mock('../context/ConfigContext', () => ({
  useConfigContext: vi.fn(),
}));

vi.mock('../utils/analytics', () => ({
  trackEvent: vi.fn(),
  trackError: vi.fn(),
}));

/** Monaco fills its container, which the app gives a size. */
const Editor = styled(ConfigEditor)`
  width: 600px;
  height: 200px;
`;

const setConfigInput = vi.fn((config: string) => {
  dispatchConfigs({ type: 'setConfigInput', config });
});

/** Makes the editor read these values from its context when it next renders. */
const setContext = (values: Record<string, unknown> = {}) => {
  (useConfigContext as Mock).mockReturnValue({
    setConfigInput,
    injectionInput: [],
    generateNow: vi.fn().mockResolvedValue(undefined),
    ...values,
  });
};

const A = 'points: { a: {} }';
const B = 'points: { b: {} }';

/** The text of each saved configuration. */
const savedTexts = () => getConfigs().configs.map(({ config }) => config);

const openPreview = (config: string) =>
  dispatchConfigs({ type: 'loadPreview', config });

/** Types `text` at the end of `line`, the only line that the editor shows. */
const typeAfter = async (line: string, text: string) => {
  const shown = await screen.findByText(
    (_, element) =>
      element?.className === 'view-line' &&
      element.textContent?.replaceAll('\u00a0', ' ') === line
  );
  await userEvent.click(shown);
  await userEvent.keyboard(text);
  expect(getConfigs().realtimeConfigInput).toBe(line + text);
};

/** Waits longer than the editor waits after an edit before it saves it. */
const passDebounce = () => new Promise((resolve) => setTimeout(resolve, 600));

describe('ConfigEditor', () => {
  beforeAll(() => {
    loader.config({ paths: { vs: '/monaco/vs' } });
  });

  beforeEach(() => {
    const savedAt = '2026-01-01T00:00:00.000Z';
    const dates = { createdAt: savedAt, updatedAt: savedAt };
    saveStoredConfigs({
      version: 2,
      activeConfigId: 'cfg-a',
      configs: [
        { id: 'cfg-a', name: 'Board A', config: A, ...dates },
        { id: 'cfg-b', name: 'Board B', config: B, ...dates },
      ],
    });
    resetConfigs();
    setConfigInput.mockClear();
    setContext();
  });

  afterEach(() => localStorage.clear());

  it('uses the latest injectionInput and generateNow in the Monaco Ctrl/Cmd+Enter action after prop updates', async () => {
    // Arrange
    const initialGenerateNow = vi.fn().mockResolvedValue(undefined);
    const updatedGenerateNow = vi.fn().mockResolvedValue(undefined);
    const updatedInjections = [
      ['footprint', 'custom_sw', 'module.exports = {}'],
    ];
    setContext({ generateNow: initialGenerateNow });
    const { rerender } = render(<Editor />);
    await typeAfter(A, ' # edited');
    setContext({
      generateNow: updatedGenerateNow,
      injectionInput: updatedInjections,
    });
    rerender(<Editor />);

    // Act
    await userEvent.keyboard('{ControlOrMeta>}{Enter}{/ControlOrMeta}');

    // Assert
    expect(savedTexts()).toEqual([`${A} # edited`, B]);
    expect(initialGenerateNow).not.toHaveBeenCalled();
    expect(updatedGenerateNow).toHaveBeenCalledWith(
      `${A} # edited`,
      updatedInjections,
      { pointsonly: false, isManual: true }
    );
    expect(trackEvent).toHaveBeenCalledWith('shortcut_used', {
      action: 'generate',
    });
  });

  it('cancels a pending debounced edit when switching configurations so the old text cannot overwrite the new config', async () => {
    // Arrange
    render(<Editor />);

    // Act: type in cfg-a, then switch to cfg-b before the 500ms debounce fires
    await typeAfter(A, ' # edited');
    dispatchConfigs({ type: 'selectConfig', id: 'cfg-b' });
    await passDebounce();

    // Assert
    expect(setConfigInput).not.toHaveBeenCalled();
    expect(savedTexts()).toEqual([A, B]);
  });

  it('drops a blur-flushed edit when the document version advances before Monaco unmounts', async () => {
    // Arrange: a blur saves the edit at once, without the 500ms debounce
    render(<Editor />);
    const blur = () => (document.activeElement as HTMLElement).blur();
    await typeAfter(A, ' # one');
    blur();
    expect(savedTexts()).toEqual([`${A} # one`, B]);

    // Act: the user types, then a share link synchronously opens another
    // document and unmounting the editor triggers a blur flush.
    await typeAfter(`${A} # one`, ' two');
    openPreview('points: { shared: {} }');
    blur();
    await passDebounce();

    // Assert: stale edit is dropped instead of being flushed into the new preview
    expect(setConfigInput).toHaveBeenCalledTimes(1);
    expect(getConfigs()).toMatchObject({
      isPreview: true,
      configInput: 'points: { shared: {} }',
    });
  });

  it('drops a pending debounced edit when switching from one shared preview to another', async () => {
    // Arrange: both share links are previews, with no configuration of their own
    openPreview('points: { link1: {} }');
    render(<Editor />);

    // Act: user types in link 1, then link 2 loads before the 500ms timer fires
    await typeAfter('points: { link1: {} }', ' # edited');
    openPreview('points: { link2: {} }');
    await passDebounce();

    // Assert
    expect(setConfigInput).not.toHaveBeenCalled();
    expect(getConfigs()).toMatchObject({
      isPreview: true,
      configInput: 'points: { link2: {} }',
    });
  });
});
