const { registerHooks } = require('node:module');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

/**
 * Loads src/features/generation/communityFootprints.ts, the registry of the community
 * footprints, in Node. The registry imports the footprints from `ergogen/...`,
 * which Node would look up in the installed package. While the registry loads,
 * a hook looks them up in `engineDir` instead, an engine that
 * patch/patch_ergogen.sh prepared, as `engineAliases` in vite.config.mts does
 * for the app. Node loads the registry once, so use one engine per process.
 */
exports.loadCommunityFootprints = (engineDir) => {
  const hooks = registerHooks({
    resolve: (specifier, context, nextResolve) =>
      nextResolve(
        specifier.startsWith('ergogen/')
          ? pathToFileURL(
              path.join(engineDir, specifier.slice('ergogen/'.length))
            ).href
          : specifier,
        context
      ),
  });
  try {
    return require('../src/features/generation/communityFootprints.ts');
  } finally {
    hooks.deregister();
  }
};
