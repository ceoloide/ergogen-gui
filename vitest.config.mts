import { availableParallelism } from 'node:os';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { engineAliases } from './vite.config.mts';

// Tests that assert what the canonical engine generates. They run unless
// ERGOGEN_VERSION selects another engine, as a deployment override does; that
// run keeps the GUI tests and tests/engine-smoke.test.ts. `pnpm test:contract`
// (mode "contract") runs them with any engine. See DEVELOPMENT.md, "Engine
// contract tests".
const contractTests = 'tests/engine-contract/**';

// At most 16 workers. Each one loads jsdom, so memory use grows with the count,
// and one per core of a large machine can exhaust it while other checks run.
// A machine with 17 cores or fewer keeps Vitest's own count for a single run:
// one worker per core but one. Vitest reads VITEST_MAX_WORKERS itself and uses
// it instead of this value.
const maxWorkers = Math.max(1, Math.min(16, availableParallelism() - 1));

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
        ...(excludeContract ? [contractTests] : []),
      ],
    },
  };
});
