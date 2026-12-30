import { createContext, useContext, useMemo, type ReactNode } from 'react';
import {
  initialGenerationState,
  type GenerationState,
} from './generationReducer';

type Status = Pick<GenerationState, 'isGenerating' | 'isJscadConverting'>;
type Messages = Pick<
  GenerationState,
  'error' | 'deprecationWarning' | 'skippedWarning'
>;

const StatusContext = createContext<Status>(initialGenerationState);
const MessagesContext = createContext<Messages>(initialGenerationState);

/** Splits the state, so a component renders only when the part it reads changes. */
export const GenerationProvider = ({
  state,
  children,
}: {
  state: GenerationState;
  children: ReactNode;
}) => {
  const { isGenerating, isJscadConverting } = state;
  const { error, deprecationWarning, skippedWarning } = state;
  const status = useMemo(
    () => ({ isGenerating, isJscadConverting }),
    [isGenerating, isJscadConverting]
  );
  const messages = useMemo(
    () => ({ error, deprecationWarning, skippedWarning }),
    [error, deprecationWarning, skippedWarning]
  );
  return (
    <StatusContext.Provider value={status}>
      <MessagesContext.Provider value={messages}>
        {children}
      </MessagesContext.Provider>
    </StatusContext.Provider>
  );
};

export const useGenerationStatus = () => useContext(StatusContext);
export const useGenerationMessages = () => useContext(MessagesContext);
