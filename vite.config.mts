import packageJson from './package.json' with { type: 'json' };
import { viteStaticCopy } from 'vite-plugin-static-copy';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { readGuiVersion } from './scripts/ci/gui-version.mts';
import { engineLinkOf, withEngineLink } from './scripts/llms/engine-link.mts';

/**
 * Engine modules that the app imports and that Ergogen 4.2.1, the release
 * before 4.3.0, lacks. A deployment may build with such an engine (see
 * DEVELOPMENT.md, "Deployment engine").
 */
export const optionalEngineModules = ['svg'];

const engineFolder = fileURLToPath(
  new URL('./node_modules/.ergogen-engine', import.meta.url)
);
const emptyModule = fileURLToPath(
  new URL('./src/emptyEngineModule.ts', import.meta.url)
);

/**
 * Resolves `ergogen/...` to the engine that patch/patch_ergogen.sh prepares,
 * and each optional module that the engine lacks to a module that exports
 * nothing. The app imports engine modules by name, so the dev server
 * pre-bundles them from CommonJS. vitest.config.mts uses the same aliases.
 */
export const engineAliases = [
  ...optionalEngineModules.map((name) => {
    const file = `${engineFolder}/src/${name}.js`;
    return {
      find: new RegExp(`^ergogen/src/${name}$`),
      replacement: existsSync(file) ? file : emptyModule,
    };
  }),
  { find: /^ergogen(?=\/|$)/, replacement: engineFolder },
];

/**
 * Serves the pinned prebuilt editor, and copies it into the build, instead of
 * rebuilding its compiler. The plugin keeps the path of each file below `dest`,
 * so strip the three folders above `vs`. vitest.config.mts serves it too.
 */
export const monacoFiles = () =>
  viteStaticCopy({
    targets: [
      {
        src: 'node_modules/monaco-editor/min/vs',
        dest: 'monaco',
        rename: { stripBase: 3 },
      },
    ],
  });

/**
 * The version that `pnpm verify --gallery` gives to the builds of its base, or
 * undefined for every other build. It reads process.env, which holds no
 * variable of a .env file, and only in a run of `pnpm verify`, which sets
 * VERIFY_BUILD_ID.
 */
function galleryVersion(): string | undefined {
  const { VERIFY_BUILD_ID, VERIFY_GUI_VERSION } = process.env;
  if (!VERIFY_BUILD_ID || VERIFY_GUI_VERSION === undefined) return undefined;
  if (!/^\d+\.\d+\.\d+$/.test(VERIFY_GUI_VERSION)) {
    throw new Error(
      `VERIFY_GUI_VERSION must be three numbers separated by dots, got "${VERIFY_GUI_VERSION}"`
    );
  }
  return VERIFY_GUI_VERSION;
}

/** Gives the app its own version. vitest.config.mts gives it to the tests. */
export const guiVersionDefine = () => ({
  'import.meta.env.VITE_GUI_VERSION': JSON.stringify(
    galleryVersion() ?? readGuiVersion(import.meta.dirname)
  ),
});

/**
 * Serves and builds llms.txt with the link of the engine that the site runs.
 * public/llms.txt links the canonical engine; this plugin links `specifier`
 * and the version of the prepared engine instead (see DEVELOPMENT.md,
 * "Reference for language models"). The dev server answers for the file
 * before it serves the public folder, and the build writes it over the copy
 * of the public folder.
 */
const llmsEngineLink = (specifier: string): Plugin => {
  let publicDir = '';
  const render = () => {
    const engine = JSON.parse(
      readFileSync(join(engineFolder, 'package.json'), 'utf8')
    ) as { version: string };
    return withEngineLink(
      readFileSync(join(publicDir, 'llms.txt'), 'utf8'),
      engineLinkOf(specifier, engine.version)
    );
  };
  return {
    name: 'llms-engine-link',
    configResolved(config) {
      publicDir = config.publicDir;
    },
    configureServer(server) {
      const path = `${server.config.base}llms.txt`;
      server.middlewares.use((request, response, next) => {
        if (request.url?.split('?')[0] !== path) return next();
        response.setHeader('Content-Type', 'text/plain; charset=utf-8');
        response.end(render());
      });
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: render() });
    },
  };
};

/**
 * Marks the vendored OpenJSCAD bundle as an ES module in the worker build. The
 * bundle sets the global that src/features/generation/openjscad.ts reads only when it finds
 * no CommonJS `exports`, and Rolldown gives `exports` to each file that names
 * it and has no ES module syntax.
 */
const openJscadModule: Plugin = {
  name: 'openjscad-module',
  transform: {
    filter: { id: /\/public\/dependencies\/openjscad\.js$/ },
    handler: (code) => ({ code: `${code}\nexport {};\n`, map: null }),
  },
};

/**
 * Packages that get a chunk of their own. Each name also matches the packages
 * whose path holds it, such as `@react-three/fiber` and `three-stdlib`.
 */
const ownChunks = ['three', 'makerjs', 'jszip', 'js-yaml'];

// We will use standard React plugin and PWA plugin in injectManifest mode
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  // Keep fork/repository identity for canonical builds. Plain npm ranges retain
  // the existing installed-version fallback in the application's helpers.
  const engineSpecifier = packageJson.dependencies.ergogen;
  const defaultEngineVersion = /^(?:github:)?[\w.-]+\/[\w.-]+(?:#.+)?$/.test(
    engineSpecifier
  )
    ? engineSpecifier
    : '';
  const engineVersion =
    env.VITE_ERGOGEN_VERSION || env.ERGOGEN_VERSION || defaultEngineVersion;

  return {
    resolve: { alias: engineAliases },
    plugins: [
      {
        name: 'validation-build-identity',
        // Browser tests tell builds apart, including after a service worker
        // update, and the deploy workflow names each release with one (see
        // DEVELOPMENT.md). Builds without an ID are unchanged.
        transformIndexHtml() {
          return env.VITE_BUILD_ID
            ? [
                {
                  tag: 'meta',
                  attrs: {
                    name: 'ergogen-build-id',
                    content: env.VITE_BUILD_ID,
                  },
                  injectTo: 'head' as const,
                },
              ]
            : [];
        },
        // The dev server builds no bundle, so it serves the ID itself.
        configureServer(server) {
          if (env.VITE_BUILD_ID) {
            server.middlewares.use('/build-id.txt', (_request, response) => {
              response.end(env.VITE_BUILD_ID);
            });
          }
        },
        generateBundle() {
          if (env.VITE_BUILD_ID) {
            this.emitFile({
              type: 'asset',
              fileName: 'build-id.txt',
              source: env.VITE_BUILD_ID,
            });
          }
        },
      },
      llmsEngineLink(engineVersion || engineSpecifier),
      monacoFiles(),
      // React support
      react(),

      // PWA / Service Worker support
      VitePWA({
        strategies: 'injectManifest',
        srcDir: 'src',
        filename: 'service-worker.ts',
        injectRegister: false, // We register manually in serviceWorkerRegistration.ts
        manifest: false, // We use the existing public/manifest.json
        // The header can load before the worker controls the first visit.
        includeAssets: ['ergogen.png'],
        injectManifest: {
          injectionPoint: 'self.__WB_MANIFEST',
          // Monaco's pinned TypeScript worker is about 7 MB. Keep all editor
          // assets precached so offline startup and language support work.
          maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
          // The autorouter worker runs only for users who turn autorouting on,
          // so it is not precached: the service worker caches it on first use
          // (see src/service-worker.ts). The first pattern is Workbox's
          // default, which this option replaces.
          globIgnores: ['**/node_modules/**/*', '**/autorouter.worker-*.js'],
        },
      }),

      // Prefetch plugin for dynamic build chunks
      {
        name: 'vite-plugin-prefetch',
        transformIndexHtml(html, ctx) {
          if (!ctx.bundle) return html;
          const baseUrl = env.VITE_PUBLIC_URL || env.PUBLIC_URL || '/';
          const normalizeUrl = (path: string) => {
            const cleanBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
            const cleanPath = path.startsWith('/') ? path.slice(1) : path;
            return `${cleanBase}${cleanPath}`;
          };

          const prefetchLinks = Object.values(ctx.bundle)
            .filter(
              (chunk) =>
                chunk.type === 'chunk' &&
                (chunk.fileName.includes('three-') ||
                  chunk.fileName.includes('PcbPreview-'))
            )
            .map(
              (chunk) =>
                `  <link rel="prefetch" href="${normalizeUrl(chunk.fileName)}" as="script">`
            )
            .join('\n');

          return html.replace('</head>', `${prefetchLinks}\n</head>`);
        },
      } as Plugin,
    ],
    base: env.VITE_PUBLIC_URL || env.PUBLIC_URL || '/',
    define: {
      ...guiVersionDefine(),
      'import.meta.env.VITE_ERGOGEN_VERSION': JSON.stringify(engineVersion),
      'import.meta.env.VITE_GTAG_ID': JSON.stringify(env.VITE_GTAG_ID || ''),
      'import.meta.env.VITE_FEATURE_TEMPLATES': JSON.stringify(
        env.VITE_FEATURE_TEMPLATES || ''
      ),
      'import.meta.env.VITE_FEATURE_OUTLINES': JSON.stringify(
        env.VITE_FEATURE_OUTLINES || ''
      ),
    },
    server: {
      port: 3000,
      open: true,
    },
    build: {
      outDir: 'dist',
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              // A group also takes the packages that its modules import, unless
              // an earlier group has them. Keep this one first, or the chunk
              // `three` takes React.
              {
                name: 'vendor',
                test: (id) =>
                  id.includes('node_modules') &&
                  !ownChunks.some((name) => id.includes(name)),
              },
              ...ownChunks.map((name) => ({
                name,
                test: (id: string) =>
                  id.includes('node_modules') && id.includes(name),
              })),
            ],
          },
        },
      },
    },
    worker: {
      format: 'iife',
      plugins: () => [openJscadModule],
    },
  };
});
