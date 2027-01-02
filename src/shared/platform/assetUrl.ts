/**
 * The path that the app is served below, which ends with a slash, such as `/`
 * or `/ergogen-gui/`. A build with a relative base has `./`.
 */
export const BASE_PATH = import.meta.env.BASE_URL;

/**
 * Returns the URL of a file that the build serves.
 *
 * The service worker imports this module, so it must not use `window`.
 *
 * @param path - The path of the file in the build, without a leading slash.
 */
export const assetUrl = (path: string): string => `${BASE_PATH}${path}`;
