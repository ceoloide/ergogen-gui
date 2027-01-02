import { act, renderHook } from '@testing-library/react';
import { DEFAULT_AUTOROUTING_SETTINGS } from '../../shared/lib/jlcpcbRules';
import { getSetting, setSetting } from './settingsStore';
import { useSetting } from './useSetting';

describe('useSetting', () => {
  afterEach(() => localStorage.clear());

  it('gives a setting and changes it for every component that reads it', () => {
    // Arrange
    const first = renderHook(() => useSetting('debug'));
    const second = renderHook(() => useSetting('debug'));

    // Act
    act(() => first.result.current[1](true));

    // Assert
    expect(first.result.current[0]).toBe(true);
    expect(second.result.current[0]).toBe(true);
    expect(getSetting('debug')).toBe(true);
  });

  it('renders again only when its own setting changes', () => {
    // Arrange
    let renders = 0;
    const { result, unmount } = renderHook(() => {
      renders += 1;
      return useSetting('autoroutingSettings');
    });
    const [initial, setInitial] = result.current;

    // Act
    act(() => setSetting('debug', true));
    const rendersAfterAnother = renders;
    act(() => setInitial({ ...DEFAULT_AUTOROUTING_SETTINGS, seed: 7 }));
    const rendersAfterOwn = renders;
    unmount();
    act(() => setSetting('autoroutingSettings', initial));

    // Assert
    expect(rendersAfterAnother).toBe(1);
    expect(rendersAfterOwn).toBe(2);
    expect(renders).toBe(2);
    expect(result.current[0].seed).toBe(7);
    expect(result.current[1]).toBe(setInitial);
  });
});
