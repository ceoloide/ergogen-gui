import { useSelector } from '@xstate/react';
import { createContext, useContext } from 'react';
import { createActor } from 'xstate';
import {
  generationMachine,
  isConverting,
  isGenerating,
} from './generationMachine';

export const createGenerationActor = () =>
  createActor(generationMachine).start();

const ActorContext = createContext(createGenerationActor());

/** Passes on the actor itself, which never changes, so it renders nothing. */
export const GenerationProvider = ActorContext.Provider;

export const useGenerationStatus = () => {
  const actor = useContext(ActorContext);
  return {
    isGenerating: useSelector(actor, isGenerating),
    isJscadConverting: useSelector(actor, isConverting),
  };
};

export const useGenerationMessages = () => {
  const actor = useContext(ActorContext);
  return {
    error: useSelector(actor, ({ context }) => context.error),
    deprecationWarning: useSelector(
      actor,
      ({ context }) => context.deprecationWarning
    ),
    skippedWarning: useSelector(actor, ({ context }) => context.skippedWarning),
  };
};
