import globals from 'globals';
import tseslint from 'typescript-eslint';
import reactRecommended from 'eslint-plugin-react/configs/recommended.js';
import prettierConfig from 'eslint-config-prettier';
import eslint from '@eslint/js';
import reactHooks from 'eslint-plugin-react-hooks';
import vitest from '@vitest/eslint-plugin';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import importPlugin from 'eslint-plugin-import';
import path from 'node:path';
import { ergogenPlugin } from './scripts/eslint/ergogen-rules.mjs';

const LAYER_ORDER = [
  'types',
  'theme',
  'diagnostics',
  'storage',
  'utils',
  'notifications',
  'features/settings',
  'panels',
  'features/configurations',
  'features/injections',
  'features/generation',
  'features/autorouting',
  'features/preview',
  'features/offline',
  'features/local-files',
  'features/repository',
  'features/downloads',
  'features/editor',
  'features/welcome',
  'hooks',
  'atoms',
  'molecules',
  'organisms',
];

// Imports between folders that have moved to src/features and files that have
// not moved yet (#339). Remove each entry when the later moves end the import.
const LAYER_EXCEPTIONS = [
  ...[
    ['SideNavigation.styles.ts', 'src/atoms/Logo.tsx'],
    ['SideNavigation.tsx', 'src/atoms/DevChip.tsx'],
    ['SideNavigation.tsx', 'src/atoms/DiscordIcon.tsx'],
    ['SideNavigation.tsx', 'src/molecules/GithubVersionButton.tsx'],
    ['SideNavigation.test.tsx', 'src/hooks/workspaceActions.ts'],
  ].map(([file, imports]) => [`src/features/configurations/${file}`, imports]),
  ...[
    ['ConflictResolutionDialog.tsx', 'src/atoms/Button.tsx'],
    ['Injections.tsx', 'src/atoms/GrowButton.tsx'],
    ['Injections.tsx', 'src/atoms/Title.tsx'],
  ].map(([file, imports]) => [`src/features/injections/${file}`, imports]),
  ...[
    'configurations/configStorage.ts',
    'configurations/deletedConfigs.ts',
    'injections/injectionStorage.ts',
  ].map((file) => [
    'src/storage/browserStorage.test.ts',
    `src/features/${file}`,
  ]),
  [
    'src/features/autorouting/AutoroutingSettingsPanel.tsx',
    'src/atoms/SettingsLayout.tsx',
  ],
  ['src/features/preview/FilePreview.tsx', 'src/atoms/Logo.tsx'],
  ['src/features/offline/OfflineOption.tsx', 'src/atoms/Button.tsx'],
  ['src/features/downloads/BulkDownloadDialog.tsx', 'src/atoms/Button.tsx'],
  [
    'src/features/downloads/BulkDownloadDialog.styles.ts',
    'src/atoms/Button.tsx',
  ],
  // This test reads back the injections of an exported archive.
  [
    'src/features/local-files/ergogenBundleLoader.test.ts',
    'src/features/downloads/zip.ts',
  ],
  [
    'src/features/editor/ConfigEditor.browser.test.tsx',
    'src/hooks/workspaceActions.ts',
  ],
  ...[
    ['Welcome.styles.ts', 'src/atoms/Button.tsx'],
    ['Welcome.tsx', 'src/atoms/Button.tsx'],
    ['WelcomeRepositoryOption.tsx', 'src/atoms/GithubIcon.tsx'],
    ['Welcome.test.tsx', 'src/hooks/workspaceActions.ts'],
  ].map(([file, imports]) => [`src/features/welcome/${file}`, imports]),
].map(([file, imports]) => ({ file, imports, expires: '2027-03-31' }));

// src/ moves into these folders one feature at a time. Until the last move,
// these zones apply beside LAYER_ORDER. They do not check the order of the
// features, which scripts/codemods/layout.mts has.
const FEATURE_FOLDER_ZONES = [
  ['shared', 'features'],
  ['shared', 'app'],
  ['features', 'app'],
].map(([folder, laterFolder]) => ({
  target: `src/${folder}`,
  from: `src/${laterFolder}`,
  message: `src/${folder} must not import src/${laterFolder}. src/app imports from src/features, and both import from src/shared. Move what both need to the earlier folder.`,
}));

const LOCAL_STORAGE_MESSAGE =
  'Only src/storage reads and writes localStorage. Use readJson and writeJson from src/storage/browserStorage.ts, with a key from src/storage/keys.ts.';

const RESTRICTED_LOCAL_STORAGE = {
  property: 'localStorage',
  message: LOCAL_STORAGE_MESSAGE,
};

const RESTRICTED_BASE_URL = {
  property: 'BASE_URL',
  message:
    'Only src/utils/assetUrl.ts reads BASE_URL. Build the URL of a file with assetUrl(path), or read BASE_PATH, both from src/utils/assetUrl.ts.',
};

const RESTRICTED_OBJECT_URL = {
  property: 'createObjectURL',
  message:
    'Only src/utils/download.ts calls createObjectURL, so that each URL is revoked. Download a file with downloadBlob(blob, filename), or get the URL of a link with useObjectUrl(blob), both from src/utils/download.ts.',
};

// Without an object, the property rule finds the timer on window, globalThis and
// self, and in const { setTimeout } = window.
const RESTRICTED_TIMERS = ['setTimeout', 'setInterval'].map((name) => ({
  name,
  message: `Only src/utils/timers.ts calls ${name}. Wait for the event itself with CSS, an observer, a native event, or AbortSignal.timeout(ms). If nothing else marks the moment, use startTimer or useTransientFlag from src/utils/timers.ts and write the reason in a comment.`,
}));

const RESTRICTED_TIMER_PROPERTIES = RESTRICTED_TIMERS.map(
  ({ name, message }) => ({ property: name, message })
);

const today = new Date().toISOString().slice(0, 10);
const activeLayerExceptions = LAYER_EXCEPTIONS.filter(
  ({ expires }) => today <= expires
);

function layerOrderRule(exceptions) {
  const zones = LAYER_ORDER.flatMap((layer, index) =>
    LAYER_ORDER.slice(index + 1).map((laterLayer) => {
      const from = `src/${laterLayer}`;
      return {
        target: `src/${layer}`,
        from,
        except: exceptions
          .filter(({ imports }) => imports.startsWith(`${from}/`))
          .map(({ imports }) => `./${path.relative(from, imports)}`),
        message: `src/${layer} must not import ${from}. A folder imports only from the folders before it in ${LAYER_ORDER.join(', ')}. Move what both need to an earlier folder, such as a shared type to src/types.`,
      };
    })
  );
  return [
    'error',
    {
      basePath: import.meta.dirname,
      zones: [...zones, ...FEATURE_FOLDER_ZONES],
    },
  ];
}

export default tseslint.config(
  {
    ignores: [
      'build',
      'dist',
      'dist-subpath/',
      'dist-subpath-next/',
      'dist-subpath-served/',
      'node_modules',
      '.tools',
      '.generated',
      'reports',
      'coverage/',
      'test-results/',
      'playwright-report/',
      '**/*.timestamp-*.mjs',
      'public',
    ],
  },
  // ESLint lints only the extensions that a configuration names: .js, .mjs and
  // .cjs by default, and the TypeScript ones from typescript-eslint.
  { files: ['**/*.jsx'] },
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  {
    ...reactRecommended,
    files: ['src/**/*.{ts,tsx}'],
    settings: {
      react: {
        version: 'detect',
      },
    },
  },
  {
    // React Three Fiber elements take three.js properties, which are not DOM
    // attributes.
    files: ['src/features/preview/StlPreview.tsx'],
    rules: {
      'react/no-unknown-property': [
        'error',
        {
          ignore: [
            'args',
            'geometry',
            'intensity',
            'position',
            'transparent',
            'wireframe',
          ],
        },
      ],
    },
  },
  prettierConfig,
  {
    plugins: {
      ergogen: ergogenPlugin,
    },
    rules: {
      'ergogen/no-inline-eslint-config': 'error',
      'ergogen/require-suppression-reason': 'error',
    },
  },
  {
    files: [
      'scripts/**/*.{js,mjs,ts,mts}',
      '*.{js,mjs,ts,mts}',
      'tests/**/*.ts',
      'e2e/**/*.{ts,mts}',
    ],
    languageOptions: { globals: globals.node },
  },
  {
    // CommonJS: Node scripts.
    files: ['scripts/**/*.js'],
    languageOptions: { sourceType: 'commonjs' },
    rules: { '@typescript-eslint/no-require-imports': 'off' },
  },
  {
    // Ergogen injections: the app's evaluator supplies `module` and `require`.
    files: ['tests/engine-contract/corpus/footprints/**/*.js'],
    languageOptions: { sourceType: 'commonjs', globals: globals.commonjs },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    plugins: {
      'react-hooks': reactHooks,
    },
    // Use explicit react-hooks rules to avoid config shape mismatches across versions
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'error',
    },
  },
  {
    // These rules read types, so ESLint loads the TypeScript project of src/.
    // A file that tsconfig.json does not include fails lint.
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-misused-promises': 'error',
      '@typescript-eslint/switch-exhaustiveness-check': 'error',
    },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    plugins: {
      'jsx-a11y': jsxA11y,
      import: importPlugin,
      ergogen: ergogenPlugin,
    },
    rules: {
      'react/react-in-jsx-scope': 'off',
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
        },
      ],
      ...jsxA11y.configs.recommended.rules,
      'jsx-a11y/control-has-associated-label': 'error',
      'import/no-restricted-paths': layerOrderRule([]),
      'ergogen/no-css-imports': 'error',
      'ergogen/no-hardcoded-hex-colors': 'error',
      'ergogen/no-set-state-action-types': 'error',
      'ergogen/styled-transient-props': 'error',
    },
    // eslint-plugin-import skips modules it cannot resolve, and by default it
    // resolves only .js files, so without these the rule passes silently.
    settings: {
      'import/extensions': ['.ts', '.tsx'],
      'import/resolver': { node: { extensions: ['.ts', '.tsx'] } },
    },
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
  },
  ...Object.entries(
    Object.groupBy(activeLayerExceptions, ({ file }) => file)
  ).map(([file, exceptions]) => ({
    files: [file],
    rules: { 'import/no-restricted-paths': layerOrderRule(exceptions) },
  })),
  {
    // Theme definitions, example configs, and vendored SVG brand marks define
    // their own palette values.
    files: [
      'src/theme/**/*.ts',
      'src/examples/**/*.ts',
      'src/features/repository/CodebergIcon.tsx',
    ],
    rules: {
      'ergogen/no-hardcoded-hex-colors': 'off',
    },
  },
  {
    // src/utils/logger.ts prints debug and info logs only when debug logs are
    // on, also in a worker.
    files: ['src/**/*.{ts,tsx}'],
    ignores: [
      'src/utils/logger.ts',
      'src/**/*.test.{ts,tsx}',
      'src/setupTests.tsx',
    ],
    rules: { 'no-console': 'error' },
  },
  {
    // The first rule finds the global, the second finds window.localStorage and
    // const { localStorage } = window.
    files: ['src/**/*.{ts,tsx}'],
    ignores: ['src/storage/**', 'src/**/*.test.{ts,tsx}', 'src/setupTests.tsx'],
    rules: {
      'no-restricted-globals': [
        'error',
        { name: 'localStorage', message: LOCAL_STORAGE_MESSAGE },
        ...RESTRICTED_TIMERS,
      ],
      'no-restricted-properties': [
        'error',
        RESTRICTED_LOCAL_STORAGE,
        RESTRICTED_BASE_URL,
        RESTRICTED_OBJECT_URL,
        ...RESTRICTED_TIMER_PROPERTIES,
      ],
    },
  },
  {
    // src/storage may use localStorage, and is left out of the options above.
    files: ['src/storage/**/*.{ts,tsx}'],
    ignores: ['src/**/*.test.{ts,tsx}'],
    rules: {
      'no-restricted-globals': ['error', ...RESTRICTED_TIMERS],
      'no-restricted-properties': [
        'error',
        RESTRICTED_BASE_URL,
        RESTRICTED_OBJECT_URL,
        ...RESTRICTED_TIMER_PROPERTIES,
      ],
    },
  },
  {
    // These options replace those above, so they repeat the other names.
    files: ['src/utils/assetUrl.ts'],
    rules: {
      'no-restricted-properties': [
        'error',
        RESTRICTED_LOCAL_STORAGE,
        RESTRICTED_OBJECT_URL,
        ...RESTRICTED_TIMER_PROPERTIES,
      ],
    },
  },
  {
    // These options replace those above, so they repeat the other names.
    files: ['src/utils/download.ts'],
    rules: {
      'no-restricted-properties': [
        'error',
        RESTRICTED_LOCAL_STORAGE,
        RESTRICTED_BASE_URL,
        ...RESTRICTED_TIMER_PROPERTIES,
      ],
    },
  },
  {
    // These options replace those above, so they repeat the other names.
    files: ['src/utils/timers.ts'],
    rules: {
      'no-restricted-globals': [
        'error',
        { name: 'localStorage', message: LOCAL_STORAGE_MESSAGE },
      ],
      'no-restricted-properties': [
        'error',
        RESTRICTED_LOCAL_STORAGE,
        RESTRICTED_BASE_URL,
        RESTRICTED_OBJECT_URL,
      ],
    },
  },
  {
    files: [
      'src/**/*.test.{ts,tsx}',
      'tests/**/*.ts',
      'e2e/**/*.{ts,mts}',
      'scripts/**/*.test.{js,mjs,ts,mts}',
    ],
    plugins: {
      ergogen: ergogenPlugin,
    },
    rules: {
      'ergogen/no-skipped-or-focused-tests': 'error',
    },
  },
  {
    files: ['e2e/journeys/*.journey.ts'],
    plugins: {
      ergogen: ergogenPlugin,
    },
    rules: {
      'ergogen/journey-rules': 'error',
    },
  },
  {
    files: ['src/**/*.test.{ts,tsx}', 'src/setupTests.tsx'],
    ...vitest.configs.recommended,
    languageOptions: {
      globals: {
        ...globals.vitest,
        ...globals.browser,
        ...globals.node,
      },
    },
    rules: {
      ...vitest.configs.recommended.rules,
      // Not part of the recommended set
      'vitest/no-alias-methods': 'error',
      'vitest/no-test-prefixes': 'error',
      '@typescript-eslint/no-require-imports': 'off',
      // Tests often use flexible types and throwaway params
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unused-vars': 'warn',
    },
  },
  {
    // The autorouter's code belongs in the chunk of its worker alone, so that
    // users who never route a board never download it. Elsewhere, import
    // only its types, which the build erases.
    files: ['**/*.{ts,tsx,mts,cts}'],
    ignores: ['src/features/autorouting/autorouter.worker.ts'],
    rules: {
      '@typescript-eslint/no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '@ceoloide/ergogen-autorouter',
                '@ceoloide/ergogen-autorouter/*',
              ],
              allowTypeImports: true,
              message:
                'Only src/features/autorouting/autorouter.worker.ts imports the autorouter. Use `import type` here, or route the board with createAutorouter from src/features/autorouting/autorouter.ts.',
            },
          ],
        },
      ],
    },
  },
  {
    // useLocalStorage of react-use goes past src/storage. The vendored bundles
    // have no types, so one module wraps OpenJSCAD, and index.html loads
    // KiCanvas. This is the core rule on purpose: a second
    // @typescript-eslint/no-restricted-imports would replace the options of
    // the one above.
    ignores: ['src/features/generation/openjscad.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'react-use',
              importNames: ['useLocalStorage'],
              message: LOCAL_STORAGE_MESSAGE,
            },
          ],
          patterns: [
            {
              regex: '(^|/)dependencies/(kicanvas|openjscad)(\\.js)?($|\\?)',
              message:
                'Import OpenJSCAD from src/features/generation/openjscad.ts. index.html loads KiCanvas, so use its <kicanvas-embed> element.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['scripts/ga/ga-config.test.mjs'],
    languageOptions: { globals: globals.browser },
  },
  // Allow permissive typing in declaration files
  {
    files: ['src/**/*.d.ts'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
    },
  },
  // Workers and service workers configurations
  {
    files: ['src/**/*.worker.ts', 'src/service-worker.ts'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unused-vars': 'warn',
      // These options replace those above, so they repeat the other names.
      'no-restricted-globals': [
        'error',
        { name: 'localStorage', message: LOCAL_STORAGE_MESSAGE },
        ...RESTRICTED_TIMERS,
        {
          name: 'window',
          message:
            'Web workers have no window global; reading window crashes worker evaluation (GENERATION_WORKER_FAILED / STL_WORKER_FAILED). Use self instead.',
        },
        {
          name: 'document',
          message:
            'Web workers have no document global; reading document crashes worker evaluation (GENERATION_WORKER_FAILED / STL_WORKER_FAILED).',
        },
      ],
    },
    languageOptions: {
      globals: {
        ...globals.worker,
        ...globals.serviceworker,
      },
    },
  }
);
