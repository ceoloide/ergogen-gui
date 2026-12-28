import { availableParallelism } from 'node:os';
import { defineConfig, type ViteUserConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { engineAliases } from './vite.config.mts';

// Tests that assert what the canonical engine generates. They run unless
// ERGOGEN_VERSION selects another engine, as a deployment override does; that
// run keeps the GUI tests and tests/engine-smoke.test.ts. `pnpm test:contract`
// (mode "contract") runs them with any engine. See DEVELOPMENT.md, "Engine
// contract tests".
const contractTests = 'tests/engine-contract/**';

// At most 8 workers. Each one loads jsdom, and one per core of a large machine
// exhausts it while other checks run. A machine with 9 cores or fewer keeps
// Vitest's own count for a single run: one worker per core but one.
const maxWorkers = Math.max(1, Math.min(8, availableParallelism() - 1));

export default defineConfig(({ mode }) => {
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
    // Vitest 2 depends on its own Vite 5, whose plugin type differs from the
    // type of the Vite 7 that builds the app. The plugin supports both.
    plugins: [react()] as ViteUserConfig['plugins'],
    test: {
      globals: true,
      maxWorkers,
      // Vitest 2 otherwise keeps its default minimum, one per core but one, and
      // fails to start when that is above the maximum.
      minWorkers: 1,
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
        ...(excludeContract ? [contractTests] : []),
      ],
    },
  };
});
