import { availableParallelism } from 'node:os';
import { defineConfig, type ViteUserConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import {
  engineAliases,
  guiVersionDefine,
  monacoFiles,
} from './vite.config.mts';

// Tests that assert what the canonical engine generates. They run unless
// ERGOGEN_VERSION selects another engine, as a deployment override does; that
// run keeps the GUI tests and tests/engine-smoke.test.ts. `pnpm test:contract`
// (mode "contract") runs them with any engine. See DEVELOPMENT.md, "Engine
// contract tests".
const contractTests = 'tests/engine-contract/**';

// Tests that need a real browser: WebGL, layout, Monaco or a worker. Only
// `pnpm test:browser` (mode "browser") runs them, in headless Chromium, so
// every other run starts no browser. See DEVELOPMENT.md, "Component tests in a
// browser".
const browserTests = 'src/**/*.browser.test.{ts,tsx}';

// At most 8 workers. Each one loads jsdom, and one per core of a large machine
// exhausts it while other checks run. A machine with 9 cores or fewer keeps
// Vitest's own count for a single run: one worker per core but one.
const maxWorkers = Math.max(1, Math.min(8, availableParallelism() - 1));

/** The configuration of `pnpm test:browser`, which alone loads Playwright. */
const browserConfig = async (): Promise<ViteUserConfig> => {
  const { playwright } = await import('@vitest/browser-playwright');
  return {
    resolve: { alias: engineAliases },
    define: guiVersionDefine(),
    plugins: [monacoFiles(), react()],
    // Vite bundles the packages that the tests import before they run, and
    // reloads a running test, which can then fail, when it finds one more. It
    // does not follow `new Worker`, so name the workers. `force` looks for
    // packages again on every run, so a new import causes no reload either.
    optimizeDeps: { entries: ['src/workers/*.worker.ts'], force: true },
    test: {
      globals: true,
      maxWorkers,
      include: [browserTests],
      reporters: ['default', 'junit'],
      outputFile: { junit: './reports/component.xml' },
      attachmentsDir: './reports/component',
      setupFiles: './tests/browser-setup.ts',
      expect: { poll: { timeout: 10_000 } },
      // Monaco rejects its own promises with this error when an editor closes
      // while it still works. Every other unhandled error fails the run.
      onUnhandledError: ({ name, stack }) =>
        !(name === 'Canceled' && stack?.includes('/monaco/vs/')),
      browser: {
        enabled: true,
        headless: true,
        provider: playwright(),
        instances: [{ browser: 'chromium' }],
      },
    },
  };
};

export default defineConfig(async ({ mode }) => {
  if (mode === 'browser') return browserConfig();
  const contractRun = mode === 'contract';
  const overrideEngine = process.env.ERGOGEN_VERSION?.trim() ?? '';
  const excludeContract = !contractRun && overrideEngine !== '';
  // Other tools, such as Knip, also load this file; only a test run says it.
  if (excludeContract && process.env.VITEST) {
    console.log(
      `[vitest] ERGOGEN_VERSION=${overrideEngine}: excluding ${contractTests} (engine contract tests); run them with pnpm test:contract.`
    );
  }

  return {
    resolve: { alias: engineAliases },
    define: guiVersionDefine(),
    plugins: [react()],
    test: {
      globals: true,
      // Vitest 5 otherwise clears every mock before each test. Tests that read
      // the calls a mock got in beforeAll or while a module loaded then fail,
      // or pass without checking anything when they loop over those calls.
      clearMocks: false,
      maxWorkers,
      include: [
        'src/**/*.test.{ts,tsx}',
        'tests/**/*.test.ts',
        'scripts/**/*.test.mjs',
      ],
      reporters: ['default', 'junit'],
      outputFile: {
        junit: contractRun ? './reports/contract.xml' : './reports/unit.xml',
      },
      environment: 'jsdom',
      // styled-components reads this when it loads. Outside a production
      // build it otherwise appends each rule as a text node of a <style> tag,
      // and jsdom then parses the whole sheet again. "false" makes it call
      // insertRule, as a production build does.
      env: { SC_DISABLE_SPEEDY: 'false' },
      setupFiles: './src/setupTests.tsx',
      css: true,
      exclude: [
        'node_modules',
        'dist',
        '.git',
        '.cache',
        'e2e',
        '.generated',
        '.tools',
        browserTests,
        ...(excludeContract ? [contractTests] : []),
      ],
    },
  };
});
