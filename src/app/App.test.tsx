import { assert, type Mock } from 'vitest';
import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import App, { type PwaState } from './App';
import { getConfigFromHash } from '../features/sharing/share';
import { GUI_VERSION } from '../shared/platform/guiVersion';

// Parse dynamic package versions for mock matching
const [major, minor, patch] = GUI_VERSION.split('.').map(Number);
assert(minor !== undefined, 'The GUI version has no minor number');
const newerGuiVersion = `${major}.${minor + 1}.${patch}`;
const olderGuiVersion = `${major}.${minor - 1 >= 0 ? minor - 1 : 0}.${patch}`;

// Mock react-router-dom components and hooks to avoid React Router compatibility issues in Jest
vi.mock('react-router-dom', () => ({
  Routes: ({ children }: any) => <div>{children}</div>,
  Route: ({ element }: any) => element,
  Navigate: () => <div data-testid="mock-navigate" />,
  useLocation: () => ({ pathname: '/' }),
}));

let latestPwaState: PwaState | undefined;

// Mock Ergogen component
vi.mock('./Ergogen', () => {
  const MockErgogen = ({ pwaState }: { pwaState?: PwaState }) => {
    latestPwaState = pwaState;
    return <div data-testid="mock-ergogen" />;
  };
  MockErgogen.displayName = 'MockErgogen';
  return {
    __esModule: true,
    default: MockErgogen,
  };
});

// Mock Welcome component
vi.mock('../features/welcome/Welcome', () => {
  const MockWelcome = () => <div data-testid="mock-welcome" />;
  MockWelcome.displayName = 'MockWelcome';
  return {
    __esModule: true,
    default: MockWelcome,
  };
});

// Mock Header component
vi.mock('./Header', () => {
  const MockHeader = () => <div data-testid="mock-header" />;
  MockHeader.displayName = 'MockHeader';
  return {
    __esModule: true,
    default: MockHeader,
  };
});

// Mock LoadingBar component
vi.mock('./LoadingBar', () => {
  const MockLoadingBar = () => <div data-testid="mock-loading-bar" />;
  MockLoadingBar.displayName = 'MockLoadingBar';
  return {
    __esModule: true,
    default: MockLoadingBar,
  };
});

// Mock Banners component
vi.mock('./Banners', () => {
  const MockBanners = () => <div data-testid="mock-banners" />;
  MockBanners.displayName = 'MockBanners';
  return {
    __esModule: true,
    default: MockBanners,
  };
});

// Mock SideNavigation component
vi.mock('../features/configurations/SideNavigation', () => {
  const MockSideNavigation = () => <div data-testid="mock-side-navigation" />;
  MockSideNavigation.displayName = 'MockSideNavigation';
  return {
    __esModule: true,
    default: MockSideNavigation,
  };
});

// Mock worker Factory
vi.mock('../features/generation/workerFactory', () => ({
  createErgogenWorker: () => ({
    postMessage: vi.fn(),
    terminate: vi.fn(),
    onmessage: null,
  }),
  createJscadWorker: () => ({
    postMessage: vi.fn(),
    terminate: vi.fn(),
    onmessage: null,
  }),
}));

// Mock getConfigFromHash
vi.mock('../features/sharing/share', async () => {
  const originalModule = await vi.importActual<
    typeof import('../features/sharing/share')
  >('../features/sharing/share');
  return {
    ...originalModule,
    getConfigFromHash: vi.fn(),
  };
});

import { trackEvent } from '../shared/analytics/analytics';
vi.mock('../shared/analytics/analytics', () => ({
  trackEvent: vi.fn(),
  trackError: vi.fn(),
  initAnalytics: vi.fn(),
  getSendUsageMetricsEnabled: () => true,
  checkIsPWA: () => false,
}));

describe('App shared version compatibility checks', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('verifies version checking workflow during mount and subsequent hash changes', () => {
    // 1. Initial mount with compatible configuration
    (getConfigFromHash as Mock).mockReturnValue({
      success: true,
      config: {
        config: 'points: {}',
        guiVersion: olderGuiVersion, // Matches or older
        ergogenVersion: 'github:ergogen/ergogen#v4.2.1', // Official
      },
    });

    render(<App />);

    // Verify dialog is NOT shown initially
    expect(
      screen.queryByTestId('share-compatibility-dialog')
    ).not.toBeInTheDocument();

    // 2. Simulate hash change to a warning configuration (newer GUI version)
    (getConfigFromHash as Mock).mockReturnValue({
      success: true,
      config: {
        config: 'points: {}',
        guiVersion: newerGuiVersion, // Newer
        ergogenVersion: 'github:ergogen/ergogen#v4.2.1',
      },
    });

    act(() => {
      window.dispatchEvent(new Event('hashchange'));
    });

    // Verify warning dialog is displayed
    expect(
      screen.getByTestId('share-compatibility-dialog')
    ).toBeInTheDocument();
    expect(screen.getByText('GUI Version Mismatch')).toBeInTheDocument();

    // 3. Verify Cancel action (dialog disappears)
    fireEvent.click(screen.getByTestId('share-compatibility-dialog-cancel'));
    expect(
      screen.queryByTestId('share-compatibility-dialog')
    ).not.toBeInTheDocument();
    expect(trackEvent).toHaveBeenCalledWith(
      'shared_config_declined',
      expect.objectContaining({
        has_injections: false,
        injections_count: 0,
      })
    );

    // 4. Simulate another hash change to a custom Ergogen version
    (getConfigFromHash as Mock).mockReturnValue({
      success: true,
      config: {
        config: 'points: {}',
        guiVersion: GUI_VERSION,
        ergogenVersion: 'github:ceoloide/ergogen#v4.3.0', // Custom
      },
    });

    act(() => {
      window.dispatchEvent(new Event('hashchange'));
    });

    // Verify warning dialog is displayed
    expect(
      screen.getByTestId('share-compatibility-dialog')
    ).toBeInTheDocument();
    expect(screen.getByText('Custom Ergogen Version Used')).toBeInTheDocument();

    // 5. Verify Accept action (dialog disappears)
    fireEvent.click(screen.getByTestId('share-compatibility-dialog-accept'));
    expect(
      screen.queryByTestId('share-compatibility-dialog')
    ).not.toBeInTheDocument();
    expect(trackEvent).toHaveBeenCalledWith(
      'shared_config_accepted',
      expect.objectContaining({
        has_injections: false,
        injections_count: 0,
      })
    );
  });
});

describe('App PWA install lifecycle', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    latestPwaState = undefined;
    (getConfigFromHash as Mock).mockReturnValue({ success: false });
  });

  const dispatchInstallPrompt = (promptEvent: {
    prompt: ReturnType<typeof vi.fn>;
    userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
  }) => {
    const event = Object.assign(new Event('beforeinstallprompt'), promptEvent);
    act(() => {
      window.dispatchEvent(event);
    });
  };

  it('recovers from a rejected prompt() without getting stuck installing', async () => {
    // Arrange
    render(<App />);
    const prompt = vi.fn().mockRejectedValueOnce(new Error('prompt failed'));
    dispatchInstallPrompt({
      prompt,
      userChoice: Promise.resolve({ outcome: 'dismissed' }),
    });
    expect(latestPwaState?.isAvailable).toBe(true);

    // Act
    await act(async () => {
      latestPwaState?.onInstall();
    });

    // Assert
    expect(prompt).toHaveBeenCalledOnce();
    expect(latestPwaState?.isInstalling).toBe(false);
    expect(latestPwaState?.isAvailable).toBe(false);
  });

  it('recovers from a rejected userChoice without getting stuck installing', async () => {
    // Arrange
    render(<App />);
    const prompt = vi.fn().mockResolvedValueOnce(undefined);
    const userChoice = Promise.reject(new Error('choice rejected'));
    // Prevent Node unhandledRejection before the handler attaches
    userChoice.catch(() => undefined);
    dispatchInstallPrompt({ prompt, userChoice });

    // Act
    await act(async () => {
      latestPwaState?.onInstall();
    });

    // Assert
    expect(prompt).toHaveBeenCalledOnce();
    expect(latestPwaState?.isInstalling).toBe(false);
    expect(latestPwaState?.isAvailable).toBe(false);
  });

  it('ignores duplicate install clicks while an install prompt is already in flight', async () => {
    // Arrange
    render(<App />);
    let resolveChoice!: (value: { outcome: 'accepted' | 'dismissed' }) => void;
    const prompt = vi.fn().mockResolvedValue(undefined);
    const userChoice = new Promise<{ outcome: 'accepted' | 'dismissed' }>(
      (resolve) => {
        resolveChoice = resolve;
      }
    );
    dispatchInstallPrompt({ prompt, userChoice });

    // Act: two clicks in the same batch plus a third click after re-render
    act(() => {
      latestPwaState?.onInstall();
      latestPwaState?.onInstall();
    });
    expect(latestPwaState?.isInstalling).toBe(true);
    act(() => {
      latestPwaState?.onInstall();
    });

    await act(async () => {
      resolveChoice({ outcome: 'dismissed' });
    });

    // Assert
    expect(prompt).toHaveBeenCalledOnce();
    expect(latestPwaState?.isInstalling).toBe(false);
  });
});
