import { act, renderHook } from '@testing-library/react';
import { setInjections } from './injectionStore';
import { useInjections } from './useInjections';

afterEach(() => localStorage.clear());

it('gives every component the same injections, and renders again when they change', () => {
  // Arrange
  const { result: first } = renderHook(useInjections);
  const { result: second } = renderHook(useInjections);

  // Act
  act(() => setInjections([['footprint', 'switch', 'module.exports = {}']]));

  // Assert
  expect(first.current).toEqual([
    ['footprint', 'switch', 'module.exports = {}'],
  ]);
  expect(second.current).toBe(first.current);
});
