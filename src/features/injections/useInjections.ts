import { useSyncExternalStore } from 'react';
import { getInjections, subscribeToInjections } from './injectionStore';

/** The injections. The component renders again when they change. */
export const useInjections = () =>
  useSyncExternalStore(subscribeToInjections, getInjections);
