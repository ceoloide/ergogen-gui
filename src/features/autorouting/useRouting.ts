import { useMemo, useSyncExternalStore } from 'react';
import type { Results } from '../../shared/types/results';
import { mergeRoutedPcbs } from './autorouting';
import type { RoutingState } from './routingReducer';
import { getRouting, subscribeToRouting } from './routingStore';

/**
 * A part of the routing state, as in `useRouting(({ routedPcbs }) => routedPcbs)`.
 * The component renders again only when the selected value changes, so select a
 * member, not a new object.
 */
export const useRouting = <T>(selector: (state: RoutingState) => T): T =>
  useSyncExternalStore(subscribeToRouting, () => selector(getRouting()));

/** The results of the last generation with the routed boards among the PCBs. */
export const useRoutedResults = (rawResults: Results | null) => {
  const routedPcbs = useRouting((state) => state.routedPcbs);
  return useMemo(
    () => mergeRoutedPcbs(rawResults, routedPcbs),
    [rawResults, routedPcbs]
  );
};
