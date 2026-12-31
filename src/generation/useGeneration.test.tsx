import { act, renderHook } from '@testing-library/react';
import { disconnectGeneration, setGenerating } from './generationStore';
import { isGenerating } from './generationReducer';
import { useGeneration } from './useGeneration';

it('renders again only when the selected value changes', () => {
  // Arrange
  const renders = { progress: 0, results: 0 };
  const progress = renderHook(() => {
    renders.progress += 1;
    return useGeneration(isGenerating);
  });
  renderHook(() => {
    renders.results += 1;
    return useGeneration(({ results }) => results);
  });

  // Act
  act(() => setGenerating(true));

  // Assert
  expect(progress.result.current).toBe(true);
  expect(renders).toEqual({ progress: 2, results: 1 });
  act(disconnectGeneration);
  expect(progress.result.current).toBe(false);
});
