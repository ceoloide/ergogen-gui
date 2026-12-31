import {
  readStoredInjections,
  saveStoredInjections,
} from '../storage/injectionStorage';

/** The custom footprints, outlines and templates, each as `[type, name, content]`. */
type Injections = string[][] | undefined;

let loaded: { injections: Injections } | undefined;
const listeners = new Set<() => void>();

/**
 * Loads the stored injections, or `initial` when there are none or storage is
 * damaged. The app calls this before its first render, so it tells no listener.
 */
export const loadInjections = (initial?: Injections) => {
  const stored = readStoredInjections();
  loaded = { injections: (stored.ok && stored.value) || initial };
  return loaded;
};

/** The injections, as they are now: the same array until they change. */
export const getInjections = (): Injections =>
  (loaded ?? loadInjections()).injections;

/** Calls `listener` after each change until the returned function is called. */
export const subscribeToInjections = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

/** Stores the injections. Changes nothing when the browser refuses to. */
export const setInjections = (injections: string[][]) => {
  if (!saveStoredInjections(injections).ok) return;
  loaded = { injections };
  for (const listener of listeners) listener();
};

/** Forgets the injections, so that the next read loads what is stored. */
export const resetInjections = () => {
  loaded = undefined;
};
