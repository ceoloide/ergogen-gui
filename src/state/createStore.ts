import { useSyncExternalStore } from 'react';

export interface Store<State, Event> {
  /** Always the latest state, also between two dispatches in one handler. */
  getState: () => State;
  dispatch: (event: Event) => void;
  subscribe: (listener: () => void) => () => void;
}

/**
 * Holds the state of a machine outside React. `transition` returns the state
 * that follows an event, or the same object when the event changes nothing.
 */
export const createStore = <State, Event>(
  transition: (state: State, event: Event) => State,
  initialState: State
): Store<State, Event> => {
  let state = initialState;
  const listeners = new Set<() => void>();
  return {
    getState: () => state,
    dispatch: (event) => {
      const next = transition(state, event);
      if (Object.is(next, state)) return;
      state = next;
      for (const listener of [...listeners]) listener();
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
};

/**
 * Reads a part of the state, and renders the component only when that part
 * changes. `select` returns a primitive or an object that the state holds: a
 * new object on each call would render without end.
 */
export const useStore = <State, Event, Selected>(
  store: Store<State, Event>,
  select: (state: State) => Selected
): Selected =>
  useSyncExternalStore(store.subscribe, () => select(store.getState()));
