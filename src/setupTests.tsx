import { afterEach, expect, vi } from 'vitest';
import type { ComponentProps } from 'react';
import type { LinkProps } from 'react-router-dom';
import { resetNotifications } from './shared/notifications/notificationStore';
import { resetPanels } from './shared/panels/panelStore';

// DOM-only setup. A test file with `@vitest-environment node` has no window,
// renders nothing, and so does not pay for loading it.
if (typeof window !== 'undefined') {
  await import('@testing-library/jest-dom/vitest');
  window.URL.createObjectURL = vi.fn();
  window.URL.revokeObjectURL = vi.fn();

  // Global mock for react-router-dom. It is vi.doMock because Vitest hoists
  // vi.mock out of this block.
  vi.doMock('react-router-dom', () => ({
    Link: ({ children, to, onClick, ...props }: LinkProps) => {
      return (
        <a
          href={typeof to === 'string' ? to : to.pathname}
          onClick={onClick}
          {...props}
        >
          {children}
        </a>
      );
    },
    useNavigate: () => vi.fn(),
    Navigate: () => null,
    Routes: ({ children }: ComponentProps<'div'>) => children,
    Route: () => null,
  }));
}

// Polyfill for TextEncoder and TextDecoder
if (typeof global.TextEncoder === 'undefined') {
  const { TextEncoder, TextDecoder } = require('util');
  global.TextEncoder = TextEncoder;
  global.TextDecoder = TextDecoder;
}

// GUI tests see the canonical engine version (the one package.json pins,
// also inside a ^ or ~ range), whichever engine is installed, so a deployment
// that builds with another engine runs them unchanged. When the pin names no
// version (a branch or a commit), they see the installed version. A test that needs another version sets it with
// vi.mocked(installedEngineVersion).mockReturnValue(...). Tests that run the
// real engine (tests/engine-contract/ and tests/engine-smoke.test.ts) see the
// real installed version.
const testPath = expect.getState().testPath ?? '';
const runsRealEngine =
  /[\\/]tests[\\/]engine-contract[\\/]/.test(testPath) ||
  /[\\/]tests[\\/]engine-smoke\.test\.ts$/.test(testPath);
if (!runsRealEngine) {
  vi.doMock('./shared/platform/engineRequirements', async (importOriginal) => {
    const actual =
      await importOriginal<
        typeof import('./shared/platform/engineRequirements')
      >();
    const { default: packageJson } = await import('../package.json');
    const { getSemverFromErgogenVersion } =
      await import('./shared/platform/version');
    const canonical =
      getSemverFromErgogenVersion(
        packageJson.dependencies.ergogen.replace(/^[\^~]/, '')
      ) ?? actual.installedEngineVersion();
    return { ...actual, installedEngineVersion: vi.fn(() => canonical) };
  });
}

// Global mock for workers to avoid import.meta syntax issues in Jest
vi.mock('./features/generation/workerFactory', () => ({
  createErgogenWorker: () => null,
  createJscadWorker: () => null,
}));
vi.mock('./features/autorouting/autorouterWorkerFactory', () => ({
  createAutorouterWorker: () => null,
}));

// These stores are modules, so they outlive the components of a test.
afterEach(resetNotifications);
afterEach(resetPanels);
// These import modules that tests mock, such as the analytics. A test cannot
// mock a module that this file has already loaded, so load them later.
afterEach(async () => {
  const { disconnectRouting } =
    await import('./features/autorouting/routingStore');
  disconnectRouting();
  const { disconnectGeneration } =
    await import('./features/generation/generationStore');
  disconnectGeneration();
  const { resetSettings } = await import('./features/settings/settingsStore');
  resetSettings();
  const { resetConfigs } =
    await import('./features/configurations/configsStore');
  resetConfigs();
  const { resetInjections } =
    await import('./features/injections/injectionStore');
  resetInjections();
});
