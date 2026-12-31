/** Which panels and dialogs are open. */
export interface Panels {
  showSettings: boolean;
  isBulkDownloadOpen: boolean;
  showSideNav: boolean;
  /** On a phone, the configuration. When false, the outputs take its place. */
  showConfig: boolean;
  showDownloads: boolean;
}

const INITIAL_PANELS: Panels = {
  showSettings: false,
  isBulkDownloadOpen: false,
  showSideNav: false,
  showConfig: true,
  showDownloads: true,
};

let panels = INITIAL_PANELS;
const listeners = new Set<() => void>();

/** The current panels: the same object until a panel changes. */
export const getPanels = () => panels;

/** Calls `listener` after each change until the returned function is called. */
export const subscribeToPanels = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

/** Opens or closes the panels that `change` names, and leaves the others. */
export const setPanels = (change: Partial<Panels>) => {
  panels = { ...panels, ...change };
  for (const listener of listeners) listener();
};

/** Opens and closes the panels as when the app starts. */
export const resetPanels = () => setPanels(INITIAL_PANELS);
