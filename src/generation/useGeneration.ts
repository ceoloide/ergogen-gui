import { useSyncExternalStore } from 'react';
import type { GenerationState } from './generationReducer';
import { getGeneration, subscribeToGeneration } from './generationStore';

/**
 * A part of the generation state, as in `useGeneration(({ results }) => results)`.
 * The component renders again only when the selected value changes, so select a
 * member, not a new object.
 */
export const useGeneration = <T>(selector: (state: GenerationState) => T): T =>
  useSyncExternalStore(subscribeToGeneration, () => selector(getGeneration()));
