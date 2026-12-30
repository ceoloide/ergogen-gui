import { createContext, useContext } from 'react';
import { createStore, useStore } from './createStore';
import {
  initialGenerationState,
  isConverting,
  isGenerating,
  transition,
} from './generationMachine';

export const createGenerationStore = () =>
  createStore(transition, initialGenerationState);

const StoreContext = createContext(createGenerationStore());

/** Passes on the store itself, which never changes, so it renders nothing. */
export const GenerationProvider = StoreContext.Provider;

export const useGenerationStatus = () => {
  const store = useContext(StoreContext);
  return {
    isGenerating: useStore(store, isGenerating),
    isJscadConverting: useStore(store, isConverting),
  };
};

export const useGenerationMessages = () => {
  const store = useContext(StoreContext);
  return {
    error: useStore(store, (state) => state.error),
    deprecationWarning: useStore(store, (state) => state.deprecationWarning),
    skippedWarning: useStore(store, (state) => state.skippedWarning),
  };
};
