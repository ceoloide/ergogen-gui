import { act, renderHook } from '@testing-library/react';
import { dispatchConfigs, updateRealtimeConfigInput } from './configsStore';
import { useConfigs, useLatestConfigInput } from './useConfigs';

const type = (config: string) => act(() => updateRealtimeConfigInput(config));
const save = (config: string) =>
  act(() => {
    dispatchConfigs({ type: 'setConfigInput', config });
  });

describe('useConfigs', () => {
  afterEach(() => localStorage.clear());

  it('renders again only when the selected value changes', () => {
    // Arrange
    let renders = 0;
    const { result } = renderHook(() => {
      renders += 1;
      return useConfigs(({ configs }) => configs.length);
    });

    // Act
    type('a');
    save('a');
    save('ab');

    // Assert
    expect(result.current).toBe(1);
    expect(renders).toBe(2);
  });

  it('gives the text in the editor without a render for each key', () => {
    // Arrange
    let renders = 0;
    const { result, rerender } = renderHook(() => {
      renders += 1;
      return useLatestConfigInput();
    });
    save('a');
    renders = 0;

    // Act
    type('ab');

    // Assert
    expect(renders).toBe(0);
    rerender();
    expect(result.current).toBe('ab');
  });
});
