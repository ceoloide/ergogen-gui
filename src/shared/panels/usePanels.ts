import { useSyncExternalStore } from 'react';
import { getPanels, subscribeToPanels, type Panels } from './panelStore';

/**
 * Whether a panel is open, as in `usePanels((panels) => panels.showSettings)`.
 * The component renders again only when the selected value changes.
 */
export const usePanels = (selector: (panels: Panels) => boolean) =>
  useSyncExternalStore(subscribeToPanels, () => selector(getPanels()));
