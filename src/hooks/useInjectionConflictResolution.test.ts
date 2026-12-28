import { renderHook, act } from '@testing-library/react';
import { useInjectionConflictResolution } from './useInjectionConflictResolution';

describe('useInjectionConflictResolution', () => {
  const mockSetInjectionInput = vi.fn();
  const mockSetConfigInput = vi.fn();
  const mockGenerateNow = vi.fn();
  const mockGetCurrentInjections = vi.fn();

  const defaultCallbacks = {
    setInjectionInput: mockSetInjectionInput,
    setConfigInput: mockSetConfigInput,
    generateNow: mockGenerateNow,
    getCurrentInjections: mockGetCurrentInjections,
  };

  beforeEach(() => {
    vi.clearAllMocks();
    mockGetCurrentInjections.mockReturnValue([]);
  });

  it('should rename the new injection when keep-both is selected', async () => {
    // Arrange
    const existingInjections = [['footprint', 'fp1', 'content1']];
    mockGetCurrentInjections.mockReturnValue(existingInjections);

    const newInjections = [['footprint', 'fp1', 'content2']];
    const config = 'some: config';

    const { result } = renderHook(() =>
      useInjectionConflictResolution(defaultCallbacks)
    );

    // Act - Process injections
    await act(async () => {
      await result.current.processInjectionsWithConflictResolution(
        newInjections,
        config
      );
    });

    // Assert - Conflict detected
    expect(result.current.currentConflict).toEqual({
      name: 'fp1',
      type: 'footprint',
    });

    // Act - Resolve with keep-both
    await act(async () => {
      await result.current.handleConflictResolution('keep-both', false);
    });

    // Assert - Result should have renamed injection
    // Expected: [['footprint', 'fp1', 'content1'], ['footprint', 'fp1_1', 'content2']]
    // Buggy: [['footprint', 'fp1', 'content1'], ['footprint', 'fp1', 'content2']]
    const expectedInjections = [
      ['footprint', 'fp1', 'content1'],
      ['footprint', 'fp1_1', 'content2'],
    ];

    expect(mockSetInjectionInput).toHaveBeenCalledWith(expectedInjections);
  });

  it('resolves conflicts cleanly when pendingConfig is an empty string instead of deadlocking', async () => {
    // Arrange
    mockGetCurrentInjections.mockReturnValue([['footprint', 'fp1', 'old']]);
    const { result } = renderHook(() =>
      useInjectionConflictResolution(defaultCallbacks)
    );

    await act(async () => {
      await result.current.processInjectionsWithConflictResolution(
        [['footprint', 'fp1', 'new']],
        ''
      );
    });
    expect(result.current.currentConflict).toEqual({
      name: 'fp1',
      type: 'footprint',
    });

    // Act
    await act(async () => {
      await result.current.handleConflictResolution('overwrite', false);
    });

    // Assert
    expect(result.current.currentConflict).toBeNull();
    expect(mockSetInjectionInput).toHaveBeenCalledWith([
      ['footprint', 'fp1', 'new'],
    ]);
    expect(mockSetConfigInput).toHaveBeenCalledWith('');
  });

  it('ignores re-entrant double resolution while generateNow is pending', async () => {
    // Arrange
    let resolveGenerate!: () => void;
    mockGenerateNow.mockImplementation(
      () =>
        new Promise<void>((resolve) => {
          resolveGenerate = resolve;
        })
    );
    mockGetCurrentInjections.mockReturnValue([['footprint', 'fp1', 'old']]);
    const { result } = renderHook(() =>
      useInjectionConflictResolution(defaultCallbacks)
    );

    await act(async () => {
      await result.current.processInjectionsWithConflictResolution(
        [['footprint', 'fp1', 'new']],
        'points: {}'
      );
    });

    // Act: click overwrite twice in the same tick before generateNow settles
    let first!: Promise<void>;
    let second!: Promise<void>;
    act(() => {
      first = result.current.handleConflictResolution('overwrite', true);
      second = result.current.handleConflictResolution('overwrite', true);
    });
    resolveGenerate();
    await act(async () => {
      await Promise.all([first, second]);
    });

    // Assert
    expect(mockGenerateNow).toHaveBeenCalledTimes(1);
    expect(result.current.currentConflict).toBeNull();
  });
});
