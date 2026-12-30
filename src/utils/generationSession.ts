export interface ActiveGeneration {
  version: number;
  targetConfigId: string | null;
  requestKey: string;
  isManual: boolean;
}

interface GenerationSessionState {
  version: number;
  active: ActiveGeneration | null;
  settledVersion: number | null;
  settledRequestKey: string | null;
  /**
   * Stops the wait for the answer that the current generation needs next,
   * which holds its outputs or their STL files.
   */
  cancelRequest: (() => void) | null;
}

export const createGenerationSession = (): GenerationSessionState => ({
  version: 0,
  active: null,
  settledVersion: null,
  settledRequestKey: null,
  cancelRequest: null,
});

export const buildRequestKey = (
  config: string,
  injections: string[][] | undefined,
  pointsonly: boolean,
  debug: boolean
): string => JSON.stringify([config, injections, pointsonly, debug]);

export const shouldSkipRequest = (
  state: GenerationSessionState,
  requestKey: string,
  skipIfCurrent?: boolean,
  supersededByFullKey?: string
): boolean => {
  if (!skipIfCurrent) {
    return false;
  }
  const currentKey = state.active?.requestKey ?? state.settledRequestKey;
  return (
    currentKey === requestKey ||
    (supersededByFullKey !== undefined && currentKey === supersededByFullKey)
  );
};

/** Forgets the current generation and stops the wait for its answer. */
export const failActiveGeneration = (state: GenerationSessionState): void => {
  state.cancelRequest?.();
  state.cancelRequest = null;
  state.active = null;
  state.settledVersion = null;
  state.settledRequestKey = null;
};

export const invalidateSession = (state: GenerationSessionState): void => {
  failActiveGeneration(state);
  state.version += 1;
};

export const beginGeneration = (
  state: GenerationSessionState,
  params: Omit<ActiveGeneration, 'version'>
): ActiveGeneration => {
  invalidateSession(state);
  const active: ActiveGeneration = { ...params, version: state.version };
  state.active = active;
  return active;
};

/**
 * Ends the wait for the outputs of `generation`. Returns whether it was still
 * the active one, because a generation that is not must change nothing.
 */
export const settleGeneration = (
  state: GenerationSessionState,
  generation: ActiveGeneration,
  succeeded: boolean
): boolean => {
  if (state.active !== generation) {
    return false;
  }
  state.active = null;
  state.settledVersion = succeeded ? generation.version : null;
  state.settledRequestKey = succeeded ? generation.requestKey : null;
  return true;
};

export const isActiveJscadVersion = (
  state: GenerationSessionState,
  configVersion: number
): boolean =>
  state.active === null &&
  state.settledVersion !== null &&
  configVersion === state.settledVersion;
