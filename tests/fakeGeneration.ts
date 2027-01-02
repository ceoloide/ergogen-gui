import { vi } from 'vitest';
import {
  initialGenerationState,
  type GenerationState,
} from '../src/features/generation/generationReducer';
import * as generationStore from '../src/features/generation/generationStore';

/**
 * Gives the components a generation that no worker ran. It tells no component
 * about the change, so render again after a second call. A test file that calls
 * it must call `vi.restoreAllMocks` after each test.
 */
export const showGeneration = (state: Partial<GenerationState>) =>
  vi
    .spyOn(generationStore, 'getGeneration')
    .mockReturnValue({ ...initialGenerationState, ...state });
