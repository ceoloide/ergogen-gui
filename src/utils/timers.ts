import { useCallback, useEffect, useState } from 'react';

/**
 * Opens the file picker of a file input.
 *
 * It clicks the input at once, because a browser opens a picker only while it
 * handles an action of the user. Render what the picker depends on, such as
 * `accept`, before that action instead of waiting for a render here.
 */
export const openFilePicker = (input: HTMLInputElement | null): void => {
  input?.click();
};

/**
 * Calls `fn` once after `ms` milliseconds.
 *
 * @returns A function that cancels the call. It does nothing after the call.
 */
export const startTimer = (ms: number, fn: () => void): (() => void) => {
  const id = setTimeout(fn, ms);
  return () => clearTimeout(id);
};

/**
 * A flag that turns itself off, such as the "copied" state of a button.
 *
 * @param ms - How long the flag stays on after the last raise.
 * @returns The flag, and a stable function that raises it. Raising it again
 *   starts the time again. An unmount stops the timer.
 */
export const useTransientFlag = (ms: number): [boolean, () => void] => {
  // Each raise is a new object, so that a raise while the flag is on also
  // starts the effect again.
  const [raised, setRaised] = useState<object | null>(null);

  useEffect(() => {
    if (!raised) return;
    return startTimer(ms, () => setRaised(null));
  }, [raised, ms]);

  const raise = useCallback(() => setRaised({}), []);
  return [raised !== null, raise];
};
