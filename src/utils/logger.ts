/**
 * Whether the address of the page has `?debug`. A worker cannot see that
 * address, so it reads its own name, which `debugWorkerName` gives it.
 */
export const hasDebugFlag = (): boolean => {
  const query =
    typeof window !== 'undefined'
      ? window.location?.search
      : typeof self !== 'undefined'
        ? self.name
        : '';
  return new URLSearchParams(query).has('debug');
};

// Only Vite sets `import.meta.env`. It is undefined in a native module worker
// or in Node.js.
const printsDebugLogs = (): boolean =>
  import.meta.env?.VITE_DEBUG_LOGS === 'true' || hasDebugFlag();

/**
 * The `name` option of a new `Worker`. It passes on whether debug logs are on,
 * and the worker can read it while it loads its modules, before any message.
 */
export const debugWorkerName = (): string =>
  printsDebugLogs() ? '?debug' : '';

/**
 * Use this instead of `console`, which ESLint rejects in production code.
 * `warn` and `error` always print. `debug` and `info` print only with `?debug`
 * in the address, or in a build with `VITE_DEBUG_LOGS=true`. Chrome hides
 * `debug` until its console shows the Verbose level, so use `debug` for
 * repeated detail and `info` for steps.
 */
export const logger = {
  debug: (...data: unknown[]): void => {
    if (printsDebugLogs()) console.debug(...data);
  },
  info: (...data: unknown[]): void => {
    if (printsDebugLogs()) console.info(...data);
  },
  warn: (...data: unknown[]): void => console.warn(...data),
  error: (...data: unknown[]): void => console.error(...data),
};
