import { IDBFactory } from 'fake-indexeddb';
import * as routedStorage from '../utils/routedStorage';
import type { RoutedEntry } from '../utils/autorouting';
import { assert, type Mock } from 'vitest';
import React from 'react';
import { render, waitFor } from '@testing-library/react';

import { act } from 'react';
import { useConfigContext } from './ConfigContext';
import {
  getConfigs,
  pruneConfigBackups,
  renameConfig,
  resetConfigs,
  updateRealtimeConfigInput,
} from '../configs/configsStore';
import { useConfigs } from '../configs/useConfigs';
import { setPanels } from '../panels/panelStore';
import { getSetting, setSetting } from '../settings/settingsStore';

// Mock the worker factory to prevent worker creation in tests
const mockErgogenWorker = {
  postMessage: vi.fn(),
  terminate: vi.fn(),
  onmessage: (_e: any) => {},
  onerror: (_e: any) => {},
};

const mockJscadWorker = {
  postMessage: vi.fn(),
  terminate: vi.fn(),
  onmessage: (_e: any) => {},
  onerror: (_e: any) => {},
};

const mockCreateErgogenWorker = vi.fn(
  () => mockErgogenWorker as unknown as Worker | null
);
const mockCreateJscadWorker = vi.fn(
  () => mockJscadWorker as unknown as Worker | null
);

import { isFeatureEnabled } from '../utils/featureFlags';

vi.mock('../utils/featureFlags', () => ({
  isFeatureEnabled: vi.fn(() => true),
}));

vi.mock('../workers/workerFactory', () => ({
  createErgogenWorker: () => mockCreateErgogenWorker(),
  createJscadWorker: () => mockCreateJscadWorker(),
  createAutorouterWorker: () => null,
}));

import {
  trackEvent,
  trackError,
  initAnalytics,
  setSendUsageMetricsEnabled,
} from '../utils/analytics';
vi.mock('../utils/analytics', () => ({
  trackEvent: vi.fn(),
  trackError: vi.fn(),
  initAnalytics: vi.fn(),
  setSendUsageMetricsEnabled: vi.fn(),
  getSendUsageMetricsEnabled: () => true,
  checkIsPWA: () => false,
}));

// Mock ergogen globally
global.window.ergogen = {
  process: vi.fn(),
  inject: vi.fn(),
};

import { ConfigContextProvider } from './ConfigContext';
import { AutorouteFailure, type createAutorouter } from '../workers/autorouter';
import { DEFAULT_AUTOROUTING_SETTINGS } from '../utils/jlcpcbRules';

const mockConfig = 'points: {}';

const localStorageMock = (() => {
  let store: { [key: string]: string } = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = String(value);
    },
    clear: () => {
      store = {};
    },
    removeItem: (key: string) => {
      delete store[key];
    },
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

const TestComponent = () => {
  const context = useConfigContext();
  const configInput = useConfigs((state) => state.configInput);
  return (
    <div>
      <div data-testid="context-results">
        {JSON.stringify(context?.results)}
      </div>
      <div data-testid="context-config">{configInput}</div>
    </div>
  );
};

type Context = NonNullable<ReturnType<typeof useConfigContext>>;

/** Creates a configuration, which opens it, and returns its id. */
const createConfig = (context: Context, config: string, name?: string) => {
  context.createNewConfig(config, name);
  return getConfigs().activeConfigId ?? '';
};

const mockInitialConfig = (config: string) => {
  localStorage.setItem(
    'ergogen:multi-config',
    JSON.stringify({
      version: 2,
      activeConfigId: 'test-active-id',
      configs: [
        {
          id: 'test-active-id',
          name: 'Test Config',
          config: config,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ],
    })
  );
};

const getLatestErgogenRequestId = (): string => {
  const foregroundCalls = mockErgogenWorker.postMessage.mock.calls.filter(
    (call) =>
      call[0]?.type === 'generate' &&
      typeof call[0]?.requestId === 'string' &&
      !call[0].requestId.startsWith('background-preview-')
  );
  const latest = foregroundCalls.at(-1)?.[0];
  if (!latest?.requestId) {
    throw new Error('Expected a foreground Ergogen worker request');
  }
  return latest.requestId;
};

describe('ConfigContextProvider', () => {
  beforeEach(() => {
    // Clear the URL for each test
    window.history.replaceState({}, 'Test page', '/');
    mockErgogenWorker.postMessage.mockClear();
    mockErgogenWorker.terminate.mockClear();
    mockJscadWorker.postMessage.mockClear();
    mockJscadWorker.terminate.mockClear();
    mockCreateErgogenWorker
      .mockReset()
      .mockReturnValue(mockErgogenWorker as unknown as Worker);
    mockCreateJscadWorker
      .mockReset()
      .mockReturnValue(mockJscadWorker as unknown as Worker);
    (isFeatureEnabled as Mock).mockReturnValue(true);
    localStorage.clear();
  });

  it('should fetch config from github url parameter and update the config', async () => {
    const fetchSpy = vi.spyOn(window, 'fetch').mockImplementation((url) => {
      if (
        url ===
        'https://raw.githubusercontent.com/ceoloide/corney-island/main/ergogen/config.yaml'
      ) {
        return Promise.resolve(new Response(mockConfig, { status: 200 }));
      }
      if (
        typeof url === 'string' &&
        url.includes('api.github.com/repos') &&
        url.includes('footprints')
      ) {
        return Promise.resolve(new Response('[]', { status: 404 }));
      }
      return Promise.resolve(new Response('', { status: 404 }));
    });

    // Set the URL for the test
    window.history.pushState(
      {},
      'Test page',
      '/?github=https://github.com/ceoloide/corney-island/blob/main/ergogen/config.yaml'
    );

    const { getByTestId } = render(
      <ConfigContextProvider>
        <TestComponent />
      </ConfigContextProvider>
    );

    await waitFor(() => {
      expect(getByTestId('context-config').textContent).toBe(mockConfig);
    });

    expect(fetchSpy).toHaveBeenCalledWith(
      'https://raw.githubusercontent.com/ceoloide/corney-island/main/ergogen/config.yaml'
    );

    fetchSpy.mockRestore();
  });

  it('should fetch config from github url parameter without protocol and update the config', async () => {
    const fetchSpy = vi.spyOn(window, 'fetch').mockImplementation((url) => {
      if (
        url ===
        'https://raw.githubusercontent.com/ceoloide/corney-island/main/ergogen/config.yaml'
      ) {
        return Promise.resolve(new Response(mockConfig, { status: 200 }));
      }
      if (
        typeof url === 'string' &&
        url.includes('api.github.com/repos') &&
        url.includes('footprints')
      ) {
        return Promise.resolve(new Response('[]', { status: 404 }));
      }
      return Promise.resolve(new Response('', { status: 404 }));
    });

    // Set the URL for the test
    window.history.pushState(
      {},
      'Test page',
      '/?github=github.com/ceoloide/corney-island/blob/main/ergogen/config.yaml'
    );

    const { getByTestId } = render(
      <ConfigContextProvider>
        <TestComponent />
      </ConfigContextProvider>
    );

    await waitFor(() => {
      expect(getByTestId('context-config').textContent).toBe(mockConfig);
    });

    expect(fetchSpy).toHaveBeenCalledWith(
      'https://raw.githubusercontent.com/ceoloide/corney-island/main/ergogen/config.yaml'
    );

    fetchSpy.mockRestore();
  });

  it('should load footprints from github url parameter and merge them', async () => {
    const fetchSpy = vi.spyOn(window, 'fetch').mockImplementation((url) => {
      if (
        url ===
        'https://raw.githubusercontent.com/ceoloide/test-repo/main/config.yaml'
      ) {
        return Promise.resolve(new Response(mockConfig, { status: 200 }));
      }
      if (
        typeof url === 'string' &&
        url.includes('api.github.com/repos') &&
        url.includes('footprints')
      ) {
        // Return a footprint
        return Promise.resolve(
          new Response(
            JSON.stringify([
              {
                type: 'file',
                name: 'test_footprint.js',
                path: 'footprints/test_footprint.js',
                download_url:
                  'https://raw.githubusercontent.com/ceoloide/test-repo/main/footprints/test_footprint.js',
              },
            ]),
            { status: 200 }
          )
        );
      }
      if (
        url ===
        'https://raw.githubusercontent.com/ceoloide/test-repo/main/footprints/test_footprint.js'
      ) {
        return Promise.resolve(
          new Response('module.exports = {}', { status: 200 })
        );
      }
      if (typeof url === 'string' && url.includes('.gitmodules')) {
        return Promise.resolve(new Response('', { status: 404 }));
      }
      return Promise.resolve(new Response('', { status: 404 }));
    });

    // Set the URL for the test
    window.history.pushState({}, 'Test page', '/?github=ceoloide/test-repo');

    const { getByTestId } = render(
      <ConfigContextProvider>
        <TestComponent />
      </ConfigContextProvider>
    );

    // Wait for config to be set
    await waitFor(() => {
      expect(getByTestId('context-config').textContent).toBe(mockConfig);
    });

    // Verify that the footprint was loaded by checking localStorage
    await waitFor(() => {
      const injections = localStorage.getItem('ergogen:injection');
      expect(injections).toBeTruthy();
      const parsed = JSON.parse(injections as string);
      expect(parsed).toEqual([
        ['footprint', 'test_footprint', 'module.exports = {}'],
      ]);
    });

    fetchSpy.mockRestore();
  });

  describe('STL Conversion', () => {
    it('should batch convert JSCAD to STL when stlPreview is true', async () => {
      localStorage.setItem('ergogen:config:stlPreview', 'true');
      mockInitialConfig(mockConfig);
      const { getByTestId } = render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );

      // 1. Simulate Ergogen worker returning results with a JSCAD case
      const ergogenResults = {
        cases: {
          left: { jscad: 'mock_jscad_code' },
        },
      };

      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'success',
            requestId: getLatestErgogenRequestId(),
            results: ergogenResults,
          },
        } as MessageEvent);
      });

      // 2. Verify that the JSCAD worker was called with batch request containing full results
      await waitFor(() => {
        expect(mockJscadWorker.postMessage).toHaveBeenCalledWith(
          expect.objectContaining({
            type: 'batch_jscad_to_stl',
            results: expect.objectContaining({
              cases: expect.objectContaining({
                left: { jscad: 'mock_jscad_code', stl: undefined },
              }),
            }),
            configVersion: 1,
          })
        );
      });

      // 3. Simulate JSCAD worker returning the batch converted STL
      const stlContent = 'solid mock_stl';
      await act(async () => {
        mockJscadWorker.onmessage({
          data: {
            type: 'success',
            results: {
              cases: {
                left: {
                  jscad: 'mock_jscad_code',
                  stl: stlContent,
                },
              },
            },
            configVersion: 1,
          },
        } as MessageEvent);
      });

      // 4. Verify that the results were updated with the new STL
      await waitFor(() => {
        const results = JSON.parse(
          getByTestId('context-results').textContent || '{}'
        );
        expect(results.cases.left.stl).toBe(stlContent);
      });
    });

    it('should discard stale STL results from old config versions', async () => {
      localStorage.setItem('ergogen:config:stlPreview', 'true');
      let generation: Promise<void> | undefined;
      const TestComponentWithTrigger = () => {
        const ctx = useConfigContext();
        return (
          <>
            <div data-testid="context-results">
              {JSON.stringify(ctx?.results)}
            </div>
            <button
              data-testid="trigger-generate"
              onClick={() => {
                generation = ctx?.generateNow(mockConfig, undefined, {
                  pointsonly: false,
                });
              }}
            >
              Generate
            </button>
          </>
        );
      };

      mockInitialConfig(mockConfig);
      const { getByTestId } = render(
        <ConfigContextProvider>
          <TestComponentWithTrigger />
        </ConfigContextProvider>
      );

      // 1. Trigger first generation (will set version to 2 since initial load is version 1)
      await act(async () => {
        getByTestId('trigger-generate').click();
        await generation;
      });

      // 2. Simulate first Ergogen worker response
      const ergogenResults1 = {
        cases: {
          left: { jscad: 'mock_jscad_code_v1' },
        },
      };

      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'success',
            requestId: getLatestErgogenRequestId(),
            results: ergogenResults1,
          },
        } as MessageEvent);
      });

      // 3. Verify JSCAD worker was called with version 2
      await waitFor(() => {
        expect(mockJscadWorker.postMessage).toHaveBeenCalledWith(
          expect.objectContaining({
            configVersion: 2,
          })
        );
      });

      // 4. Trigger second generation (will set version to 3)
      await act(async () => {
        getByTestId('trigger-generate').click();
        await generation;
      });

      // 5. Simulate second Ergogen worker response
      const ergogenResults2 = {
        cases: {
          left: { jscad: 'mock_jscad_code_v2' },
        },
      };

      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'success',
            requestId: getLatestErgogenRequestId(),
            results: ergogenResults2,
          },
        } as MessageEvent);
      });

      // 6. Simulate JSCAD worker returning stale results from version 2
      const staleStlContent = 'solid stale_stl';
      await act(async () => {
        mockJscadWorker.onmessage({
          data: {
            type: 'success',
            results: {
              cases: {
                left: {
                  jscad: 'mock_jscad_code_v1',
                  stl: staleStlContent,
                },
              },
            },
            configVersion: 2, // Old version
          },
        } as MessageEvent);
      });

      // 7. Verify that stale results were NOT applied
      await waitFor(() => {
        const results = JSON.parse(
          getByTestId('context-results').textContent || '{}'
        );
        // STL should still be undefined because stale result was discarded
        expect(results.cases.left.stl).toBeUndefined();
        // But JSCAD should be from version 3
        expect(results.cases.left.jscad).toBe('mock_jscad_code_v2');
      });

      // 8. Now simulate fresh results from version 3
      const freshStlContent = 'solid fresh_stl';
      await act(async () => {
        mockJscadWorker.onmessage({
          data: {
            type: 'success',
            results: {
              cases: {
                left: {
                  jscad: 'mock_jscad_code_v2',
                  stl: freshStlContent,
                },
              },
            },
            configVersion: 3, // Current version
          },
        } as MessageEvent);
      });

      // 9. Verify that fresh results WERE applied
      await waitFor(() => {
        const results = JSON.parse(
          getByTestId('context-results').textContent || '{}'
        );
        expect(results.cases.left.stl).toBe(freshStlContent);
      });
    });
  });

  describe('Settings Panel Interaction', () => {
    beforeEach(() => {
      mockErgogenWorker.postMessage.mockClear();
      mockErgogenWorker.terminate.mockClear();
      mockJscadWorker.postMessage.mockClear();
      localStorage.clear();
    });

    it('should inhibit auto-generation when showSettings is true', async () => {
      const TestSettingsComponent = () => {
        const ctx = useConfigContext();
        return (
          <>
            <button
              data-testid="change-injections"
              onClick={() =>
                ctx?.setInjectionInput([['footprint', 'fp1', 'code']])
              }
            >
              Change Injections
            </button>
          </>
        );
      };

      mockInitialConfig('points: {}');
      const { getByTestId } = render(
        <ConfigContextProvider>
          <TestSettingsComponent />
        </ConfigContextProvider>
      );

      // Verify initial mount triggers generation
      expect(mockErgogenWorker.postMessage).toHaveBeenCalled();

      // Open settings
      act(() => setPanels({ showSettings: true }));

      // Change injections while settings are open
      mockErgogenWorker.postMessage.mockClear();
      act(() => {
        getByTestId('change-injections').click();
      });

      // Auto-generation should be inhibited (postMessage should NOT be called)
      expect(mockErgogenWorker.postMessage).not.toHaveBeenCalled();
    });

    it('should terminate the old worker, create a new one, and trigger generation when showSettings transitions from true to false', async () => {
      mockInitialConfig('points: {}');
      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );

      // Open settings panel
      act(() => setPanels({ showSettings: true }));

      mockErgogenWorker.postMessage.mockClear();
      mockErgogenWorker.terminate.mockClear();

      // Close settings panel
      act(() => setPanels({ showSettings: false }));

      // Old worker should be terminated
      expect(mockErgogenWorker.terminate).toHaveBeenCalledTimes(1);

      // Fresh generation should be kicked off
      expect(mockErgogenWorker.postMessage).toHaveBeenCalledTimes(1);
    });
  });

  describe('multi-configuration management actions', () => {
    it('should switch between configurations and update values correctly without cross-contamination', () => {
      let contextValue: any = null;

      const TestComponent = () => {
        contextValue = useConfigContext();
        return null;
      };

      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );

      // Initially, there should be 0 configs on clean storage
      expect(getConfigs().configs.length).toBe(0);

      // Create Config B
      let idB: string = '';
      act(() => {
        idB = createConfig(contextValue, 'points: {B: {}}', 'Config B');
      });

      // Create Config C
      let idC: string = '';
      act(() => {
        idC = createConfig(contextValue, 'points: {C: {}}', 'Config C');
      });

      // Verify they are added
      expect(getConfigs().configs.find((c) => c.id === idB)?.config).toBe(
        'points: {B: {}}'
      );
      expect(getConfigs().configs.find((c) => c.id === idC)?.config).toBe(
        'points: {C: {}}'
      );

      // Verify metadata fields exist and match ISO 8601 UTC format
      const configB = getConfigs().configs.find((c) => c.id === idB);
      assert(configB);
      expect(configB.createdAt).toMatch(
        /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/
      );
      expect(configB.updatedAt).toMatch(
        /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/
      );

      // Switch to B
      act(() => {
        contextValue.selectConfig(idB);
      });
      expect(getConfigs().activeConfigId).toBe(idB);
      expect(getConfigs().configInput).toBe('points: {B: {}}');

      // Update B's config
      act(() => {
        contextValue.setConfigInput('points: {B: {updated: true}}');
      });
      expect(getConfigs().configs.find((c) => c.id === idB)?.config).toBe(
        'points: {B: {updated: true}}'
      );

      // Switch to C
      act(() => {
        contextValue.selectConfig(idC);
      });
      expect(getConfigs().activeConfigId).toBe(idC);
      expect(getConfigs().configInput).toBe('points: {C: {}}');

      // Verify B's config remains updated and was not overwritten by C's config
      expect(getConfigs().configs.find((c) => c.id === idB)?.config).toBe(
        'points: {B: {updated: true}}'
      );
      expect(getConfigs().configs.find((c) => c.id === idC)?.config).toBe(
        'points: {C: {}}'
      );

      // Verify that renaming to the same name does not update updatedAt timestamp
      const configBeforeRename = getConfigs().configs.find((c) => c.id === idB);
      const originalUpdatedAt = configBeforeRename?.updatedAt;

      // Wait a moment so Date milliseconds would have advanced
      act(() => {
        renameConfig(idB, 'Config B');
      });

      const configAfterRename = getConfigs().configs.find((c) => c.id === idB);
      expect(configAfterRename?.updatedAt).toBe(originalUpdatedAt);
    });

    it('should not allow renaming a configuration to an existing name and should set error', () => {
      let contextValue: any = null;

      const TestComponent = () => {
        contextValue = useConfigContext();
        return null;
      };

      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );

      let _id1: string = '';
      let id2: string = '';
      act(() => {
        _id1 = createConfig(contextValue, 'points: {}', 'Keyboard Alpha');
        id2 = createConfig(contextValue, 'points: {}', 'Keyboard Beta');
      });

      expect(contextValue.error).toBeNull();

      // Try renaming Beta to Alpha (should fail and set error)
      let renameResult = false;
      act(() => {
        renameResult = renameConfig(id2, 'Keyboard Alpha');
      });

      expect(renameResult).toBe(false);
      expect(contextValue.error).toBe(
        'A configuration named "Keyboard Alpha" already exists.'
      );
      expect(getConfigs().configs.find((c) => c.id === id2)?.name).toBe(
        'Keyboard Beta'
      );

      // Clear error
      act(() => {
        contextValue.setError(null);
      });
      expect(contextValue.error).toBeNull();

      // Try renaming Beta to Gamma (should succeed)
      act(() => {
        renameResult = renameConfig(id2, 'Keyboard Gamma');
      });

      expect(renameResult).toBe(true);
      expect(contextValue.error).toBeNull();
      expect(getConfigs().configs.find((c) => c.id === id2)?.name).toBe(
        'Keyboard Gamma'
      );
    });

    it('should convert a preview configuration into a saved configuration when savePreviewConfig is called', () => {
      let contextValue: any = null;

      const TestComponent = () => {
        contextValue = useConfigContext();
        return null;
      };

      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );

      // Verify initially empty
      expect(getConfigs().configs.length).toBe(0);
      expect(getConfigs().isPreview).toBe(false);

      // Load preview config
      act(() => {
        contextValue.loadPreview('points: {A: {}}');
      });

      expect(getConfigs().isPreview).toBe(true);
      expect(getConfigs().configInput).toBe('points: {A: {}}');
      expect(getConfigs().configs.length).toBe(0);

      // Trigger savePreviewConfig
      act(() => {
        contextValue.savePreviewConfig();
      });

      // Verify it is converted
      expect(getConfigs().isPreview).toBe(false);
      expect(getConfigs().configs).toEqual([
        expect.objectContaining({
          id: getConfigs().activeConfigId,
          name: 'Shared Config 1',
          config: 'points: {A: {}}',
        }),
      ]);
    });

    it('should backup deleted configurations in ergogen:deleted-config and prune them correctly', () => {
      let contextValue: any = null;

      const TestComponent = () => {
        contextValue = useConfigContext();
        return null;
      };

      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );

      // Create a configuration to delete
      let idToDelete: string = '';
      act(() => {
        idToDelete = createConfig(
          contextValue,
          'points: {D: {}}',
          'To Be Deleted'
        );
      });

      // Confirm deleted storage is empty first
      expect(localStorage.getItem('ergogen:deleted-config')).toBeNull();

      // Delete the configuration
      act(() => {
        contextValue.deleteConfig(idToDelete);
      });

      // Verify it is backed up in local storage
      const backupRaw = localStorage.getItem('ergogen:deleted-config');
      expect(backupRaw).not.toBeNull();
      const backupData = JSON.parse(backupRaw!);
      expect(backupData.version).toBe(1);
      expect(backupData.configs.length).toBe(1);
      expect(backupData.configs[0].name).toBe('To Be Deleted');
      expect(backupData.configs[0].config).toBe('points: {D: {}}');
      expect(backupData.configs[0].deletedAt).toBeDefined();

      // Test pruning 1: prune configs older than 90 days
      const ninetyFiveDaysAgo = new Date(
        Date.now() - 95 * 24 * 60 * 60 * 1000
      ).toISOString();
      const oldConfig = {
        id: 'old-id',
        name: 'Old Config',
        config: 'points: {}',
        createdAt: ninetyFiveDaysAgo,
        updatedAt: ninetyFiveDaysAgo,
        deletedAt: ninetyFiveDaysAgo,
      };

      const freshDeletedData = {
        version: 1,
        configs: [
          backupData.configs[0], // fresh config
          oldConfig, // 95 days old config
        ],
      };
      localStorage.setItem(
        'ergogen:deleted-config',
        JSON.stringify(freshDeletedData)
      );

      // Trigger pruning
      act(() => {
        pruneConfigBackups();
      });

      // Verify the old config is pruned, leaving only the fresh one
      const backupAfterPruningRaw1 = localStorage.getItem(
        'ergogen:deleted-config'
      );
      const backupAfterPruningData1 = JSON.parse(backupAfterPruningRaw1!);
      expect(backupAfterPruningData1.configs.length).toBe(1);
      expect(backupAfterPruningData1.configs[0].id).toBe(idToDelete);

      // Test pruning 2: limit to 100 configs, removing the oldest by modified date (updatedAt) first
      const largeConfigsList: any[] = [];
      // Let's create 105 configs
      for (let i = 0; i < 105; i++) {
        // Increment updatedAt date by i hours to establish a clear chronological order
        const date = new Date(
          Date.now() - (105 - i) * 60 * 60 * 1000
        ).toISOString();
        largeConfigsList.push({
          id: `id-${i}`,
          name: `Config ${i}`,
          config: 'points: {}',
          createdAt: date,
          updatedAt: date,
          deletedAt: new Date().toISOString(), // deletedAt is fresh so they won't be pruned by the 90 days filter
        });
      }

      localStorage.setItem(
        'ergogen:deleted-config',
        JSON.stringify({ version: 1, configs: largeConfigsList })
      );

      // Trigger pruning
      act(() => {
        pruneConfigBackups();
      });

      // Verify only 100 configs remain, and the 5 oldest ones (indices 0 to 4) were deleted
      const backupAfterPruningRaw2 = localStorage.getItem(
        'ergogen:deleted-config'
      );
      const backupAfterPruningData2 = JSON.parse(backupAfterPruningRaw2!);
      expect(backupAfterPruningData2.configs.length).toBe(100);

      // The oldest remaining should be index 5, meaning `Config 5`
      expect(backupAfterPruningData2.configs[0].name).toBe('Config 5');
      // The newest remaining should be `Config 104`
      expect(backupAfterPruningData2.configs[99].name).toBe('Config 104');
    });

    // Ergogen worker requests posted so far, in order.
    const ergogenRequests = () =>
      mockErgogenWorker.postMessage.mock.calls
        .map(([message]) => message)
        .filter((message) => message?.type === 'generate');

    // The load-time generation already makes the active configuration's
    // preview; a background request for it ran the same generation again,
    // alongside the STL conversion of the first (#222).
    it('generates a migrated legacy configuration once on load', () => {
      // Arrange: a configuration saved before multiple configurations existed
      localStorage.setItem(
        'ergogen:config',
        JSON.stringify('points: {legacy: {}}')
      );
      const TestComponent = () => {
        useConfigContext();
        return null;
      };

      // Act
      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );

      // Assert
      expect(ergogenRequests()).toHaveLength(1);
      expect(ergogenRequests()[0].requestId).toMatch(/^ergogen-generate-/);
      expect(ergogenRequests()[0].inputConfig).toEqual({
        points: { legacy: {} },
      });
    });

    it('should upgrade version 1 to version 2 on load and trigger background generation for configurations missing preview SVG', async () => {
      // Setup version 1 container in localStorage with configurations that lack previewSvg
      const initialConfigs = [
        {
          id: 'cfg-v1-1',
          name: 'V1 Config',
          config: 'points: {A: {}}',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: 'cfg-v1-2',
          name: 'Other V1 Config',
          config: 'points: {B: {}}',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ];
      const containerV1 = {
        version: 1,
        activeConfigId: 'cfg-v1-1',
        configs: initialConfigs,
      };
      localStorage.setItem('ergogen:multi-config', JSON.stringify(containerV1));

      const TestComponent = () => {
        useConfigContext();
        return null;
      };

      mockErgogenWorker.postMessage.mockClear();

      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );

      // Verify it updates key in local storage to version 2
      const storedRaw = localStorage.getItem('ergogen:multi-config');
      expect(storedRaw).not.toBeNull();
      const parsed = JSON.parse(storedRaw!);
      expect(parsed.version).toBe(2);

      // The active configuration is generated once, in the foreground; the
      // other one gets a background preview.
      expect(ergogenRequests().map((message) => message.requestId)).toEqual([
        expect.stringMatching(/^ergogen-generate-/),
        expect.stringMatching(/^background-preview-cfg-v1-2-/),
      ]);
      expect(ergogenRequests()[0].inputConfig).toEqual({ points: { A: {} } });
      expect(ergogenRequests()[1]).toEqual(
        expect.objectContaining({ inputConfig: 'points: {B: {}}' })
      );
    });

    it('keeps the background preview of the active configuration when nothing generates it on load', () => {
      // Arrange: a share link that failed to load skips the load-time generation
      localStorage.setItem(
        'ergogen:config',
        JSON.stringify('points: {legacy: {}}')
      );
      const TestComponent = () => {
        useConfigContext();
        return null;
      };

      // Act
      render(
        <ConfigContextProvider hashError="Invalid share link">
          <TestComponent />
        </ConfigContextProvider>
      );

      // Assert
      expect(ergogenRequests()).toEqual([
        expect.objectContaining({
          inputConfig: 'points: {legacy: {}}',
          requestId: expect.stringMatching(/^background-preview-/),
        }),
      ]);
    });

    it('should process background generation worker success message and update previewSvg in local storage without triggering STL conversion', async () => {
      const TestComponent = () => {
        useConfigContext();
        return null;
      };

      // A version 1 container gets previews for its inactive configurations
      const initialConfigs = [
        {
          id: 'cfg-active',
          name: 'Active Config',
          config: 'points: {}',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: 'cfg-bg-1',
          name: 'BG Config',
          config: 'points: {A: {}}',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ];
      const containerV1 = {
        version: 1,
        activeConfigId: 'cfg-active',
        configs: initialConfigs,
      };
      localStorage.setItem('ergogen:multi-config', JSON.stringify(containerV1));

      mockJscadWorker.postMessage.mockClear();

      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );

      // Simulate worker success callback for background preview
      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'success',
            requestId: ergogenRequests().at(-1)?.requestId,
            results: {
              demo: {
                svg: '<svg><path stroke="#000" /></svg>',
              },
            },
            warnings: [],
          },
        } as MessageEvent);
      });

      // Verify that previewSvg was formatted and stored
      const stored = JSON.parse(localStorage.getItem('ergogen:multi-config')!);
      expect(stored.configs[1].previewSvg).toContain(
        'style="background-color: rgb(51,51,51);"'
      );
      expect(stored.configs[1].previewSvg).toContain('stroke="#AAA"');

      // Verify that JSCAD/STL converter was NOT called
      expect(mockJscadWorker.postMessage).not.toHaveBeenCalled();
    });

    it.each([
      [
        'a shared preview is open',
        (context: Context) => context.loadPreview('points: {shared: {}}'),
      ],
      [
        'no configuration is open',
        (context: Context) => context.selectConfig(null),
      ],
    ])(
      'keeps a background image that arrives while %s, and only for its own configuration',
      async (_case, open) => {
        // Arrange: an older release stored two configurations without an image
        const savedAt = '2026-01-01T00:00:00.000Z';
        const saved = ['open', 'other'].map((id) => ({
          id,
          name: `Board ${id}`,
          config: `points: {${id}: {}}`,
          createdAt: savedAt,
          updatedAt: savedAt,
        }));
        localStorage.setItem(
          'ergogen:multi-config',
          JSON.stringify({ version: 1, activeConfigId: 'open', configs: saved })
        );
        let context!: Context;
        const Capture = () => {
          const value = useConfigContext();
          if (value) context = value;
          return null;
        };
        render(
          <ConfigContextProvider>
            <Capture />
          </ConfigContextProvider>
        );
        const answer = (requestId: string, svg: string) =>
          act(async () => {
            mockErgogenWorker.onmessage({
              data: { type: 'success', requestId, results: { demo: { svg } } },
            } as MessageEvent);
          });
        const background = ergogenRequests().at(-1)?.requestId;
        act(() => open(context));
        await act(() =>
          context.generateNow('points: {shared: {}}', [], { pointsonly: false })
        );

        // Act: the outputs of the open document arrive, and then the image
        await answer(getLatestErgogenRequestId(), '<svg>open document</svg>');
        await answer(background, '<svg>other board</svg>');

        // Assert
        const { configs } = JSON.parse(
          localStorage.getItem('ergogen:multi-config')!
        );
        expect(configs).toEqual([
          saved[0],
          {
            ...saved[1],
            previewSvg: expect.stringContaining('other board'),
          },
        ]);
        expect(context.results?.demo?.svg).toBe('<svg>open document</svg>');
      }
    );

    it('should save formatted previewSvg to the active configuration when user-initiated generation completes successfully', async () => {
      const TestComponent = () => {
        useConfigContext();
        return null;
      };

      // Pre-populate multi-config with active config
      const initialConfigs = [
        {
          id: 'cfg-user-1',
          name: 'User Config',
          config: 'points: {A: {}}',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ];
      const containerV2 = {
        version: 2,
        activeConfigId: 'cfg-user-1',
        configs: initialConfigs,
      };
      localStorage.setItem('ergogen:multi-config', JSON.stringify(containerV2));

      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );

      // Simulate worker success callback for normal generation
      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'success',
            requestId: getLatestErgogenRequestId(),
            results: {
              demo: {
                svg: '<svg><path stroke="#000" /></svg>',
              },
            },
            warnings: [],
          },
        } as MessageEvent);
      });

      // Verify that previewSvg was formatted and stored for user config
      const stored = JSON.parse(localStorage.getItem('ergogen:multi-config')!);
      expect(stored.configs[0].previewSvg).toContain(
        'style="background-color: rgb(51,51,51);"'
      );
      expect(stored.configs[0].previewSvg).toContain('stroke="#AAA"');
    });
  });

  describe('realtime config input functions', () => {
    it('should retrieve and update the realtime config input value', () => {
      mockInitialConfig('points: {}');
      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );

      expect(getConfigs().realtimeConfigInput).toBe('points: {}');

      act(() => {
        updateRealtimeConfigInput('points: { modified: true }');
      });

      // It should update the realtime value
      expect(getConfigs().realtimeConfigInput).toBe(
        'points: { modified: true }'
      );

      // But configInput state should remain the old value (no re-render update to state yet)
      expect(getConfigs().configInput).toBe('points: {}');
    });
  });

  describe('generation injection filtering based on feature flags', () => {
    it('should filter out outlines and templates from the worker payload when feature flags are disabled', async () => {
      let capturedContext: any = null;
      const TestComponent = () => {
        capturedContext = useConfigContext();
        return null;
      };

      // Disable outlines and templates
      (isFeatureEnabled as Mock).mockImplementation((feature) => {
        if (feature === 'outlines' || feature === 'templates') return false;
        return true;
      });

      mockInitialConfig('points: {}');
      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );

      // Trigger a generation run with all types of injections
      mockErgogenWorker.postMessage.mockClear();
      const testInjections = [
        ['footprint', 'mfootprint', 'fcontent'],
        ['outline', 'moutline', 'ocontent'],
        ['template', 'mtemplate', 'tcontent'],
      ];

      await act(async () => {
        await capturedContext.generateNow('points: {}', testInjections);
      });

      // It should trigger postMessage, but only with footprint injection
      expect(mockErgogenWorker.postMessage).toHaveBeenCalledWith(
        expect.objectContaining({
          type: 'generate',
          injectionInput: [['footprint', 'mfootprint', 'fcontent']],
        })
      );
    });
  });

  describe('auto-generation', () => {
    // Requests for the active configuration; background preview requests for
    // other saved configurations are left out.
    const generationRequests = () =>
      mockErgogenWorker.postMessage.mock.calls
        .map(([message]) => message)
        .filter(
          (message) =>
            message?.type === 'generate' &&
            !String(message.requestId).startsWith('background-preview-')
        );

    let capturedContext: any = null;
    const CaptureContext = () => {
      capturedContext = useConfigContext();
      return null;
    };

    beforeEach(() => {
      vi.useFakeTimers();
      mockInitialConfig('points: {}');
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    // A second, identical generation replaced the results of the first and
    // marked their STL files pending again, so an STL preview opened in
    // between fell back to the demo outline (#222).
    it('generates once on load instead of repeating the initial request', () => {
      // Arrange and act
      render(
        <ConfigContextProvider>
          <CaptureContext />
        </ConfigContextProvider>
      );
      act(() => {
        vi.advanceTimersByTime(1000);
      });

      // Assert
      expect(generationRequests()).toHaveLength(1);
      expect(generationRequests()[0]).toEqual(
        expect.objectContaining({ inputConfig: { points: {} } })
      );
    });

    it('generates again after the configuration changes', () => {
      // Arrange
      render(
        <ConfigContextProvider>
          <CaptureContext />
        </ConfigContextProvider>
      );
      act(() => {
        vi.advanceTimersByTime(1000);
      });

      // Act
      act(() => {
        capturedContext.setConfigInput('points: {zones: {}}');
      });
      act(() => {
        vi.advanceTimersByTime(1000);
      });

      // Assert
      expect(generationRequests()).toHaveLength(2);
      expect(generationRequests()[1]).toEqual(
        expect.objectContaining({
          inputConfig: { points: { zones: {} } },
        })
      );
    });

    it('generates again when debug output is switched on', () => {
      // Arrange
      render(
        <ConfigContextProvider>
          <CaptureContext />
        </ConfigContextProvider>
      );
      act(() => {
        vi.advanceTimersByTime(1000);
      });

      // Act
      act(() => {
        setSetting('debug', true);
      });
      act(() => {
        vi.advanceTimersByTime(1000);
      });

      // Assert
      expect(generationRequests()).toHaveLength(2);
      expect(generationRequests()[1]).toEqual(
        expect.objectContaining({ options: { debug: true } })
      );
    });

    it('generates a configuration again after its results were cleared', () => {
      // Arrange
      render(
        <ConfigContextProvider>
          <CaptureContext />
        </ConfigContextProvider>
      );
      act(() => {
        vi.advanceTimersByTime(1000);
      });

      // Act: leave the configuration, then return to the same content.
      act(() => {
        capturedContext.selectConfig(null);
      });
      act(() => {
        vi.advanceTimersByTime(1000);
      });
      act(() => {
        capturedContext.selectConfig('test-active-id');
      });
      act(() => {
        vi.advanceTimersByTime(1000);
      });

      // Assert
      expect(generationRequests()).toHaveLength(2);
      expect(generationRequests()[1]).toEqual(
        expect.objectContaining({ inputConfig: { points: {} } })
      );
    });
  });

  // A worker whose script fails to load fires one error event and then never
  // answers, so requests posted to it after the error hung forever (#414).
  describe('Ergogen worker load failure', () => {
    const createMockWorker = () => ({
      postMessage: vi.fn(),
      terminate: vi.fn(),
      onmessage: (_e: MessageEvent) => {},
      onerror: (_e: Event) => {},
    });

    let capturedContext: any = null;
    const CaptureContext = () => {
      capturedContext = useConfigContext();
      return null;
    };

    beforeEach(() => {
      vi.useFakeTimers();
      mockInitialConfig('points: {}');
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it('keeps the load error and stops generating after the load-time auto-generation', () => {
      // Arrange
      const failedWorker = createMockWorker();
      mockCreateErgogenWorker.mockReturnValue(
        failedWorker as unknown as Worker
      );
      render(
        <ConfigContextProvider>
          <CaptureContext />
        </ConfigContextProvider>
      );

      // Act: the script fails before the debounced auto-generation runs
      act(() => {
        failedWorker.onerror(new Event('error'));
      });
      act(() => {
        vi.advanceTimersByTime(1000);
      });

      // Assert
      expect(capturedContext.error).toBe('Ergogen worker error');
      expect(capturedContext.isGenerating).toBe(false);
      expect(failedWorker.terminate).toHaveBeenCalled();
    });

    it('starts one new worker on Generate and completes the generation', async () => {
      // Arrange
      const failedWorker = createMockWorker();
      const recoveredWorker = createMockWorker();
      mockCreateErgogenWorker
        .mockReturnValueOnce(failedWorker as unknown as Worker)
        .mockReturnValue(recoveredWorker as unknown as Worker);
      render(
        <ConfigContextProvider>
          <CaptureContext />
        </ConfigContextProvider>
      );
      act(() => {
        failedWorker.onerror(new Event('error'));
      });
      act(() => {
        vi.advanceTimersByTime(1000);
      });

      // Act: two quick Generate clicks, then the new worker answers
      const generate = () =>
        capturedContext.generateNow('points: {}', undefined, {
          pointsonly: false,
          isManual: true,
        });
      await act(async () => {
        await Promise.all([generate(), generate()]);
      });
      const request = recoveredWorker.postMessage.mock.lastCall?.[0];
      await act(async () => {
        recoveredWorker.onmessage({
          data: {
            type: 'success',
            requestId: request?.requestId,
            results: { points: { recovered: { x: 0, y: 0 } } },
          },
        } as MessageEvent);
      });

      // Assert
      expect(mockCreateErgogenWorker).toHaveBeenCalledTimes(2);
      expect(failedWorker.terminate).toHaveBeenCalled();
      expect(capturedContext.results).toEqual({
        points: { recovered: { x: 0, y: 0 } },
      });
      expect(capturedContext.isGenerating).toBe(false);
      expect(capturedContext.error).toBeNull();
    });
  });

  describe('GA4 Keyboard Generation Tracking & Debouncing', () => {
    const getKeyboardGeneratedCalls = () => {
      return (trackEvent as Mock).mock.calls.filter(
        (call) => call[0] === 'keyboard_generated'
      );
    };

    beforeEach(() => {
      vi.useFakeTimers();
      (trackEvent as Mock).mockClear();
      mockInitialConfig('points: {}');
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it('should debounce tracking by 5 seconds and only send the latest event', async () => {
      let capturedContext: any = null;
      const TestComponent = () => {
        capturedContext = useConfigContext();
        return null;
      };

      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );

      // Trigger first success response (will calculate config_id A)
      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'success',
            requestId: getLatestErgogenRequestId(),
            results: {
              canonical: { meta: { name: 'Sweep', author: 'david' } },
              points: {
                p1: { x: 10, y: 20, r: 0, meta: { zone: { name: 'matrix' } } },
              },
            },
          },
        } as MessageEvent);
      });

      // Advance time slightly (e.g., 2 seconds) - event should not be tracked yet
      act(() => {
        vi.advanceTimersByTime(2000);
      });
      expect(getKeyboardGeneratedCalls().length).toBe(0);

      await act(async () => {
        await capturedContext.generateNow('points: { p2: {} }', undefined);
      });

      // Trigger second success response before debounce expires (different coordinates, config_id B)
      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'success',
            requestId: getLatestErgogenRequestId(),
            results: {
              canonical: { meta: { name: 'Sweep', author: 'david' } },
              points: {
                p1: { x: 15, y: 25, r: 0, meta: { zone: { name: 'matrix' } } },
              },
            },
          },
        } as MessageEvent);
      });

      // Advance time by 4 seconds - still shouldn't fire because timer reset
      act(() => {
        vi.advanceTimersByTime(4000);
      });
      expect(getKeyboardGeneratedCalls().length).toBe(0);

      // Advance time by 1 more second to reach 5 seconds of total delay for B
      act(() => {
        vi.advanceTimersByTime(1000);
      });

      // It should have tracked B, with previous_config_id of undefined (root), without raw config_name/config_author
      expect(getKeyboardGeneratedCalls().length).toBe(1);
      const trackedPayload = getKeyboardGeneratedCalls()[0]?.[1];
      expect(trackedPayload).toEqual(
        expect.objectContaining({
          config_id: expect.stringMatching(/^[a-f0-9]{12}$/),
          previous_config_id: undefined,
        })
      );
      expect('config_name' in trackedPayload).toBe(false);
      expect('config_author' in trackedPayload).toBe(false);
    });

    it('should correctly chain lineages across multiple distinct generations', async () => {
      let capturedContext: any = null;
      const TestComponent = () => {
        capturedContext = useConfigContext();
        return null;
      };

      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );

      // 1. First compile (config A)
      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'success',
            requestId: getLatestErgogenRequestId(),
            results: {
              canonical: { meta: { name: 'Sweep', author: 'david' } },
              points: {
                p1: { x: 10, y: 20, r: 0, meta: { zone: { name: 'matrix' } } },
              },
            },
          },
        } as MessageEvent);
      });

      // Let debounce run and complete
      act(() => {
        vi.advanceTimersByTime(5000);
      });
      expect(getKeyboardGeneratedCalls().length).toBe(1);
      const firstPayload = getKeyboardGeneratedCalls()[0]?.[1];
      const firstConfigId = firstPayload.config_id;
      expect(firstPayload.previous_config_id).toBeUndefined();

      await act(async () => {
        await capturedContext.generateNow('points: { p2: {} }', undefined);
      });

      // 2. Second compile (config B)
      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'success',
            requestId: getLatestErgogenRequestId(),
            results: {
              canonical: { meta: { name: 'Sweep', author: 'david' } },
              points: {
                p1: { x: 20, y: 30, r: 0, meta: { zone: { name: 'matrix' } } },
              },
            },
          },
        } as MessageEvent);
      });

      // Let debounce run
      act(() => {
        vi.advanceTimersByTime(5000);
      });
      expect(getKeyboardGeneratedCalls().length).toBe(2);
      const secondPayload = getKeyboardGeneratedCalls()[1]?.[1];
      expect(secondPayload.previous_config_id).toBe(firstConfigId);
    });

    it('should ignore duplicate compilation results with identical layout geometries', async () => {
      let capturedContext: any = null;
      const TestComponent = () => {
        capturedContext = useConfigContext();
        return null;
      };

      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );

      // 1. First compile
      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'success',
            requestId: getLatestErgogenRequestId(),
            results: {
              canonical: { meta: { name: 'Sweep', author: 'david' } },
              points: {
                p1: { x: 10, y: 20, r: 0, meta: { zone: { name: 'matrix' } } },
              },
            },
          },
        } as MessageEvent);
      });

      // Let debounce run
      act(() => {
        vi.advanceTimersByTime(5000);
      });
      expect(getKeyboardGeneratedCalls().length).toBe(1);

      await act(async () => {
        await capturedContext.generateNow('points: { p2: {} }', undefined);
      });

      // 2. Second compile with identical values
      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'success',
            requestId: getLatestErgogenRequestId(),
            results: {
              canonical: { meta: { name: 'Sweep', author: 'david' } },
              points: {
                p1: { x: 10, y: 20, r: 0, meta: { zone: { name: 'matrix' } } },
              },
            },
          },
        } as MessageEvent);
      });

      act(() => {
        vi.advanceTimersByTime(5000);
      });
      // Should still be called only once!
      expect(getKeyboardGeneratedCalls().length).toBe(1);
    });

    it('should reset lineage when a config lifecycle action (like selectConfig) is triggered', async () => {
      let capturedContext: any = null;
      const TestComponent = () => {
        capturedContext = useConfigContext();
        return null;
      };

      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );

      // 1. First compile
      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'success',
            requestId: getLatestErgogenRequestId(),
            results: {
              canonical: { meta: { name: 'Sweep', author: 'david' } },
              points: {
                p1: { x: 10, y: 20, r: 0, meta: { zone: { name: 'matrix' } } },
              },
            },
          },
        } as MessageEvent);
      });

      act(() => {
        vi.advanceTimersByTime(5000);
      });
      expect(getKeyboardGeneratedCalls().length).toBe(1);

      // Trigger config select to load/switch configs
      act(() => {
        capturedContext.selectConfig(null);
      });

      await act(async () => {
        await capturedContext.generateNow('points: { corne: {} }', undefined);
      });

      // 2. Second compile (different coordinates, should have previous_config_id = undefined)
      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'success',
            requestId: getLatestErgogenRequestId(),
            results: {
              canonical: { meta: { name: 'Corne', author: 'foobar' } },
              points: {
                p1: { x: 30, y: 40, r: 0, meta: { zone: { name: 'matrix' } } },
              },
            },
          },
        } as MessageEvent);
      });

      act(() => {
        vi.advanceTimersByTime(5000);
      });

      expect(getKeyboardGeneratedCalls().length).toBe(2);
      const secondPayload = getKeyboardGeneratedCalls()[1]?.[1];
      expect(secondPayload.previous_config_id).toBeUndefined();
    });

    it('should flush pending events immediately on unmount', async () => {
      const { unmount } = render(
        <ConfigContextProvider>
          <div />
        </ConfigContextProvider>
      );

      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'success',
            requestId: getLatestErgogenRequestId(),
            results: {
              canonical: { meta: { name: 'Sweep', author: 'david' } },
              points: {
                p1: { x: 10, y: 20, r: 0, meta: { zone: { name: 'matrix' } } },
              },
            },
          },
        } as MessageEvent);
      });

      expect(getKeyboardGeneratedCalls().length).toBe(0);

      // Unmount the component -> should flush immediately
      unmount();

      expect(getKeyboardGeneratedCalls().length).toBe(1);
    });
  });

  describe('Settings Lifecycle Tracking', () => {
    beforeEach(() => {
      (trackEvent as Mock).mockClear();
      localStorage.clear();
    });

    it('should fire settings_loaded strictly on initial mount and not on subsequent setting changes', () => {
      render(
        <ConfigContextProvider>
          <div />
        </ConfigContextProvider>
      );

      const settingsLoadedCalls = (trackEvent as Mock).mock.calls.filter(
        (call) => call[0] === 'settings_loaded'
      );
      const settingChangedCalls = (trackEvent as Mock).mock.calls.filter(
        (call) => call[0] === 'setting_changed'
      );

      expect(settingsLoadedCalls.length).toBe(1);
      // Always true for any event that reaches GA, so it is not sent
      const [settingsLoadedCall] = settingsLoadedCalls;
      assert(settingsLoadedCall);
      expect(settingsLoadedCall[1]).not.toHaveProperty('sendUsageMetrics');
      expect(settingChangedCalls.length).toBe(0);

      // Now toggle a setting
      act(() => {
        setSetting('debug', true);
      });

      const updatedSettingsLoadedCalls = (trackEvent as Mock).mock.calls.filter(
        (call) => call[0] === 'settings_loaded'
      );
      const updatedSettingChangedCalls = (trackEvent as Mock).mock.calls.filter(
        (call) => call[0] === 'setting_changed'
      );

      expect(updatedSettingsLoadedCalls.length).toBe(1); // STILL 1!
      expect(updatedSettingChangedCalls.length).toBe(1);
      expect(updatedSettingChangedCalls[0]?.[1]).toEqual(
        expect.objectContaining({
          setting_name: 'debug',
          setting_value: true,
          debug: true,
        })
      );
    });

    it('should not initialize analytics while rendering, leaving bootstrap to the entry point', () => {
      // Arrange
      (initAnalytics as Mock).mockClear();
      let initCallsDuringRender = -1;
      const RenderProbe = () => {
        initCallsDuringRender = (initAnalytics as Mock).mock.calls.length;
        return null;
      };

      // Act
      render(
        <ConfigContextProvider>
          <RenderProbe />
        </ConfigContextProvider>
      );

      // Assert: no render-time side effects; the consent effect runs after commit
      expect(initCallsDuringRender).toBe(0);
      expect(initAnalytics).toHaveBeenCalled();
    });

    it('should record an explicit sendUsageMetrics toggle through the analytics consent API', () => {
      // Arrange
      (setSendUsageMetricsEnabled as Mock).mockClear();
      render(
        <ConfigContextProvider>
          <div />
        </ConfigContextProvider>
      );
      expect(getSetting('sendUsageMetrics')).toBe(true);

      // Act
      act(() => {
        setSetting('sendUsageMetrics', false);
      });

      // Assert
      expect(setSendUsageMetricsEnabled).toHaveBeenCalledWith(false);
      expect(getSetting('sendUsageMetrics')).toBe(false);
    });

    describe('stored settings and injections', () => {
      const footprint = ['footprint', 'key', 'module.exports = {}'];
      let context: NonNullable<ReturnType<typeof useConfigContext>>;
      const Probe = () => {
        const value = useConfigContext();
        assert(value);
        context = value;
        return null;
      };
      const renderProvider = () =>
        render(
          <ConfigContextProvider initialInjectionInput={[]}>
            <Probe />
          </ConfigContextProvider>
        );

      it('writes the bytes of release 0.23 on the first visit and after a change', () => {
        localStorage.setItem('ergogen:config:autoGen', 'false');

        renderProvider();

        expect(localStorage.getItem('ergogen:settings')).toBe(
          '{"debug":false,"autoGen":false,"autoGen3D":true,"kicanvasPreview":true,"stlPreview":true,"autorouting":false,"sendUsageMetrics":true}'
        );
        expect(localStorage.getItem('ergogen:injection')).toBe('[]');

        act(() => {
          setSetting('debug', true);
          context.setInjectionInput([footprint]);
        });

        expect(localStorage.getItem('ergogen:settings')).toBe(
          '{"debug":true,"autoGen":false,"autoGen3D":true,"kicanvasPreview":true,"stlPreview":true,"autorouting":false,"sendUsageMetrics":true}'
        );
        expect(localStorage.getItem('ergogen:injection')).toBe(
          '[["footprint","key","module.exports = {}"]]'
        );
        expect(context.injectionInput).toEqual([footprint]);
      });

      it('uses the default of a missing or invalid setting and keeps what a later release stored', () => {
        localStorage.setItem(
          'ergogen:settings',
          '{"autoGen":false,"stlPreview":"no","newer":{"a":1}}'
        );

        renderProvider();
        expect({
          autoGen: getSetting('autoGen'),
          stlPreview: getSetting('stlPreview'),
          autorouting: getSetting('autorouting'),
        }).toEqual({ autoGen: false, stlPreview: true, autorouting: false });
        act(() => setSetting('debug', true));

        expect(JSON.parse(localStorage.getItem('ergogen:settings')!)).toEqual({
          autoGen: false,
          newer: { a: 1 },
          debug: true,
        });
      });

      it.each(['{"debug":tr', '[1, 2]'])(
        'loads the defaults for the unusable settings %s and keeps the text until a change',
        (text) => {
          localStorage.setItem('ergogen:config:autoGen', 'false');
          localStorage.setItem('ergogen:settings', text);

          renderProvider();

          expect([getSetting('debug'), getSetting('autoGen')]).toEqual([
            false,
            false,
          ]);
          expect(localStorage.getItem('ergogen:settings')).toBe(text);
          act(() => setSetting('debug', true));
          expect(localStorage.getItem('ergogen:settings')).toBe(
            '{"debug":true,"autoGen":false,"autoGen3D":true,"kicanvasPreview":true,"stlPreview":true,"autorouting":false,"sendUsageMetrics":true}'
          );
        }
      );

      it('does not bring back a change that the browser refused to store', () => {
        renderProvider();
        const setItem = vi
          .spyOn(localStorage, 'setItem')
          .mockImplementation(() => {
            throw new DOMException('Full', 'QuotaExceededError');
          });
        act(() => setSetting('debug', true));
        setItem.mockRestore();

        act(() => setSetting('autoGen', false));

        expect([getSetting('debug'), getSetting('autoGen')]).toEqual([
          false,
          false,
        ]);
        expect(
          JSON.parse(localStorage.getItem('ergogen:settings')!)
        ).toMatchObject({ debug: false, autoGen: false });
      });
    });

    it('should preserve prior settings changes across sequential setting updates without stale clobbering', () => {
      // Arrange
      render(
        <ConfigContextProvider>
          <div />
        </ConfigContextProvider>
      );

      // Act: toggle debug ON, then toggle sendUsageMetrics OFF and back ON
      act(() => {
        setSetting('debug', true);
      });
      expect(getSetting('debug')).toBe(true);

      act(() => {
        setSetting('sendUsageMetrics', false);
      });
      (trackEvent as Mock).mockClear();

      act(() => {
        setSetting('sendUsageMetrics', true);
      });

      // Assert: debug remains true and setting_changed reports sendUsageMetrics=true
      expect(getSetting('debug')).toBe(true);
      expect(getSetting('sendUsageMetrics')).toBe(true);
      expect(trackEvent).toHaveBeenCalledWith(
        'setting_changed',
        expect.objectContaining({
          setting_name: 'sendUsageMetrics',
          setting_value: true,
          debug: true,
        })
      );
    });
  });

  describe('Compilation Telemetry Debouncing (generation_completed & generation_failed)', () => {
    beforeEach(() => {
      vi.useFakeTimers();
      (trackEvent as Mock).mockClear();
      mockInitialConfig('points: {}');
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it('should debounce generation_completed by 5 seconds during auto-generation', async () => {
      let capturedContext: any = null;
      const TestComponent = () => {
        capturedContext = useConfigContext();
        return null;
      };
      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );

      // Rapid compilation completions
      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'success',
            requestId: getLatestErgogenRequestId(),
            results: { points: { p1: { x: 0, y: 0 } } },
          },
        } as MessageEvent);
      });

      act(() => {
        vi.advanceTimersByTime(2000);
      });

      let completedCalls = (trackEvent as Mock).mock.calls.filter(
        (call) => call[0] === 'generation_completed'
      );
      expect(completedCalls.length).toBe(0);

      await act(async () => {
        await capturedContext.generateNow('points: { p2: {} }', undefined);
      });

      // Another completion before debounce finishes
      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'success',
            requestId: getLatestErgogenRequestId(),
            results: { points: { p1: { x: 10, y: 10 } } },
          },
        } as MessageEvent);
      });

      act(() => {
        vi.advanceTimersByTime(4000);
      });
      completedCalls = (trackEvent as Mock).mock.calls.filter(
        (call) => call[0] === 'generation_completed'
      );
      expect(completedCalls.length).toBe(0);

      // Reach 5 seconds
      act(() => {
        vi.advanceTimersByTime(1000);
      });
      completedCalls = (trackEvent as Mock).mock.calls.filter(
        (call) => call[0] === 'generation_completed'
      );
      expect(completedCalls.length).toBe(1);
    });

    it('should debounce generation_failed by 5 seconds during auto-generation', async () => {
      let capturedContext: any = null;
      const TestComponent = () => {
        capturedContext = useConfigContext();
        return null;
      };
      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );

      // First error
      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'error',
            requestId: getLatestErgogenRequestId(),
            error: 'SyntaxError at line 1',
            code: 'CONFIG_INVALID',
          },
        } as MessageEvent);
      });

      act(() => {
        vi.advanceTimersByTime(3000);
      });
      let failedCalls = (trackEvent as Mock).mock.calls.filter(
        (call) => call[0] === 'generation_failed'
      );
      expect(failedCalls.length).toBe(0);

      await act(async () => {
        await capturedContext.generateNow('points: { p2: {} }', undefined);
      });

      // Second error
      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'error',
            requestId: getLatestErgogenRequestId(),
            error: 'Footprint corpus/broken failed to load',
            code: 'INJECTION_INVALID',
          },
        } as MessageEvent);
      });

      act(() => {
        vi.advanceTimersByTime(5000);
      });
      failedCalls = (trackEvent as Mock).mock.calls.filter(
        (call) => call[0] === 'generation_failed'
      );
      expect(failedCalls.length).toBe(1);
      expect(failedCalls[0]?.[1]).toEqual(
        expect.objectContaining({
          error_code: 'INJECTION_INVALID',
          trigger: 'auto',
        })
      );
    });

    it('should send, not drop, a pending generation event when switching configs', async () => {
      // Arrange: an auto-build finishes, then the user switches config within 5s
      let capturedContext: any = null;
      const TestComponent = () => {
        capturedContext = useConfigContext();
        return null;
      };
      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );
      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'success',
            requestId: getLatestErgogenRequestId(),
            results: { points: { p1: { x: 0, y: 0 } } },
          },
        } as MessageEvent);
      });
      const countCompleted = () =>
        (trackEvent as Mock).mock.calls.filter(
          (call) => call[0] === 'generation_completed'
        ).length;
      expect(countCompleted()).toBe(0);

      // Act
      act(() => {
        capturedContext.createNewConfig('points: {}', 'Another board');
      });

      // Assert: the compilation really happened, so it is reported once
      expect(countCompleted()).toBe(1);
      act(() => {
        vi.advanceTimersByTime(10000);
      });
      expect(countCompleted()).toBe(1);
    });

    it.each([
      [
        'an error in the configuration with its code alone',
        'CONFIG_INVALID',
        'Unknown point reference "MarkerZone" in anchor of MarkerOutline!',
        { error_code: 'CONFIG_INVALID', error_kind: 'config' },
      ],
      [
        'an error of the app with its code alone',
        'GENERATION_WORKER_FAILED',
        'Ergogen worker initialization or execution error: Uncaught Error: MarkerFootprint',
        { error_code: 'GENERATION_WORKER_FAILED', error_kind: 'app' },
      ],
    ])(
      'should report %s in generation_failed and its diagnostic',
      async (_, code, error, expected) => {
        // Arrange
        render(
          <ConfigContextProvider>
            <div />
          </ConfigContextProvider>
        );

        // Act
        await act(async () => {
          mockErgogenWorker.onmessage({
            data: {
              type: 'error',
              requestId: getLatestErgogenRequestId(),
              error,
              code,
            },
          } as MessageEvent);
        });
        act(() => {
          vi.advanceTimersByTime(5000);
        });

        // Assert
        const failedCalls = (trackEvent as Mock).mock.calls.filter(
          (call) => call[0] === 'generation_failed'
        );
        expect(failedCalls).toEqual([
          [
            'generation_failed',
            {
              ...expected,
              stored_configs_count: expect.any(Number),
              trigger: 'auto',
            },
          ],
        ]);
        expect(trackError).toHaveBeenCalledWith(
          error,
          false,
          'ergogen_worker',
          code
        );
      }
    );

    it('should report a request that the worker cannot take by a code alone', async () => {
      // Arrange: the structured clone of postMessage names the value that it
      // cannot copy.
      let capturedContext: any = null;
      const TestComponent = () => {
        capturedContext = useConfigContext();
        return null;
      };
      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );
      mockErgogenWorker.postMessage.mockImplementationOnce(() => {
        throw new DOMException(
          'MarkerValue could not be cloned.',
          'DataCloneError'
        );
      });

      // Act
      await act(async () => {
        await capturedContext.generateNow('points: {}', undefined, {
          pointsonly: false,
          isManual: true,
        });
      });

      // Assert
      const failedCalls = (trackEvent as Mock).mock.calls.filter(
        (call) => call[0] === 'generation_failed'
      );
      expect(failedCalls).toEqual([
        [
          'generation_failed',
          {
            error_code: 'UNCLASSIFIED',
            error_kind: 'app',
            stored_configs_count: expect.any(Number),
            trigger: 'manual',
          },
        ],
      ]);
    });

    it('should cancel pending generation_failed when generation succeeds', async () => {
      let capturedContext: any = null;
      const TestComponent = () => {
        capturedContext = useConfigContext();
        return null;
      };
      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );

      // Error occurs
      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'error',
            requestId: getLatestErgogenRequestId(),
            error: 'Incomplete YAML while typing',
            code: 'CONFIG_INVALID',
          },
        } as MessageEvent);
      });

      act(() => {
        vi.advanceTimersByTime(2000);
      });

      await act(async () => {
        await capturedContext.generateNow('points: { fixed: {} }', undefined);
      });

      // User fixes error and generation succeeds
      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'success',
            requestId: getLatestErgogenRequestId(),
            results: { points: { p1: { x: 0, y: 0 } } },
          },
        } as MessageEvent);
      });

      act(() => {
        vi.advanceTimersByTime(5000);
      });

      const failedCalls = (trackEvent as Mock).mock.calls.filter(
        (call) => call[0] === 'generation_failed'
      );
      const completedCalls = (trackEvent as Mock).mock.calls.filter(
        (call) => call[0] === 'generation_completed'
      );

      expect(failedCalls.length).toBe(0);
      expect(completedCalls.length).toBe(1);
    });

    it('should fire immediately when autoGen is false', async () => {
      localStorage.setItem(
        'ergogen:settings',
        JSON.stringify({ autoGen: false })
      );

      render(
        <ConfigContextProvider>
          <div />
        </ConfigContextProvider>
      );

      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'success',
            requestId: getLatestErgogenRequestId(),
            results: { points: { p1: { x: 0, y: 0 } } },
          },
        } as MessageEvent);
      });

      // Fired immediately without waiting for timers
      const completedCalls = (trackEvent as Mock).mock.calls.filter(
        (call) => call[0] === 'generation_completed'
      );
      expect(completedCalls.length).toBe(1);
    });

    it('should honor mid-session autoGen toggles immediately without stale closures', async () => {
      // Arrange: start with autoGen = false
      localStorage.setItem(
        'ergogen:settings',
        JSON.stringify({ autoGen: false })
      );
      let capturedContext: any = null;
      const TestComponent = () => {
        capturedContext = useConfigContext();
        return null;
      };

      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );
      (trackEvent as Mock).mockClear();

      // Act 1: turn autoGen ON mid-session and trigger 3 quick successes
      act(() => {
        setSetting('autoGen', true);
      });
      for (let i = 0; i < 3; i++) {
        await act(async () => {
          await capturedContext.generateNow(`points: { i${i}: {} }`, undefined);
        });
        await act(async () => {
          mockErgogenWorker.onmessage({
            data: {
              type: 'success',
              requestId: getLatestErgogenRequestId(),
              results: { points: { p1: { x: i, y: i } } },
            },
          } as MessageEvent);
        });
      }

      // Assert 1: 0 emitted before 5s debounce expires, then 1 after timer fires
      let completedCalls = (trackEvent as Mock).mock.calls.filter(
        (call) => call[0] === 'generation_completed'
      );
      expect(completedCalls.length).toBe(0);

      act(() => {
        vi.advanceTimersByTime(5000);
      });
      completedCalls = (trackEvent as Mock).mock.calls.filter(
        (call) => call[0] === 'generation_completed'
      );
      expect(completedCalls.length).toBe(1);

      // Act 2: turn autoGen OFF mid-session and trigger 1 manual generation
      (trackEvent as Mock).mockClear();
      act(() => {
        setSetting('autoGen', false);
      });
      await act(async () => {
        await capturedContext.generateNow('points: { final: {} }', undefined);
      });
      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'success',
            requestId: getLatestErgogenRequestId(),
            results: { points: { p1: { x: 99, y: 99 } } },
          },
        } as MessageEvent);
      });

      // Assert 2: fires immediately without waiting for debounce timer
      completedCalls = (trackEvent as Mock).mock.calls.filter(
        (call) => call[0] === 'generation_completed'
      );
      expect(completedCalls.length).toBe(1);
    });

    it('should bypass debounce for explicit manual generateNow requests even when autoGen is true', async () => {
      // Arrange
      let capturedContext: any = null;
      const TestComponent = () => {
        capturedContext = useConfigContext();
        return null;
      };

      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );
      (trackEvent as Mock).mockClear();
      mockErgogenWorker.postMessage.mockClear();

      // Act: trigger manual generateNow and echo worker requestId
      await act(async () => {
        await capturedContext.generateNow('points: {}', [], {
          pointsonly: false,
          isManual: true,
        });
      });

      const postedMessage =
        mockErgogenWorker.postMessage.mock.calls.at(-1)?.[0];
      expect(postedMessage?.requestId).toMatch(/^ergogen-manual-/);

      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'success',
            requestId: postedMessage.requestId,
            results: { points: { p1: { x: 1, y: 2 } } },
          },
        } as MessageEvent);
      });

      // Assert: fires immediately even though autoGen is true
      const completedCalls = (trackEvent as Mock).mock.calls.filter(
        (call) => call[0] === 'generation_completed'
      );
      expect(completedCalls.length).toBe(1);
      expect(completedCalls[0]?.[1]).toEqual(
        expect.objectContaining({ trigger: 'manual' })
      );
    });
  });

  describe('KiCad 5 deprecation warning detection', () => {
    it('should set deprecationWarning when a PCB uses kicad5 template and ceoloide footprint', async () => {
      let capturedContext: any = null;
      const TestComponent = () => {
        capturedContext = useConfigContext();
        return null;
      };

      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );

      const kicad5Config = `
pcbs:
  my_pcb:
    template: kicad5
    footprints:
      f1:
        what: ceoloide/key
`;

      await act(async () => {
        await capturedContext.generateNow(kicad5Config, undefined);
      });

      expect(capturedContext.deprecationWarning).toContain(
        'KiCad 5 is deprecated'
      );
    });

    it('should NOT set deprecationWarning when a PCB uses kicad8 template and ceoloide footprint', async () => {
      let capturedContext: any = null;
      const TestComponent = () => {
        capturedContext = useConfigContext();
        return null;
      };

      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );

      const kicad8Config = `
pcbs:
  my_pcb:
    template: kicad8
    footprints:
      f1:
        what: ceoloide/key
`;

      await act(async () => {
        await capturedContext.generateNow(kicad8Config, undefined);
      });

      expect(capturedContext.deprecationWarning).toBeNull();
    });
  });

  describe('Generation session correlation, worker lifecycle, and deleteConfig', () => {
    it('ignores stale Ergogen success and error responses after a newer request starts', async () => {
      let capturedContext: any = null;
      const TestComponent = () => {
        capturedContext = useConfigContext();
        return null;
      };

      mockInitialConfig('points: { initial: {} }');
      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );

      await act(async () => {
        await capturedContext.generateNow('points: { req1: {} }', undefined);
      });
      const req1Id = getLatestErgogenRequestId();

      await act(async () => {
        await capturedContext.generateNow('points: { req2: {} }', undefined);
      });
      const req2Id = getLatestErgogenRequestId();
      expect(req1Id).not.toBe(req2Id);

      // Stale error for request 1 must not clear isGenerating or surface error
      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'error',
            requestId: req1Id,
            error: 'Stale syntax error',
            code: 'CONFIG_INVALID',
          },
        } as MessageEvent);
      });
      expect(capturedContext.error).toBeNull();
      expect(capturedContext.isGenerating).toBe(true);

      // Stale success for request 1 must not overwrite results or clear isGenerating
      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'success',
            requestId: req1Id,
            results: { points: { stale: { x: 1, y: 1 } } },
          },
        } as MessageEvent);
      });
      expect(capturedContext.results).toBeNull();
      expect(capturedContext.isGenerating).toBe(true);

      // Fresh success for request 2 applies cleanly
      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'success',
            requestId: req2Id,
            results: { points: { fresh: { x: 2, y: 2 } } },
          },
        } as MessageEvent);
      });
      expect(capturedContext.results).toEqual({
        points: { fresh: { x: 2, y: 2 } },
      });
      expect(capturedContext.isGenerating).toBe(false);
    });

    it('discards late worker results after switching configs and does not overwrite the new config previewSvg', async () => {
      const now = new Date().toISOString();
      localStorage.setItem(
        'ergogen:multi-config',
        JSON.stringify({
          version: 2,
          activeConfigId: 'cfg-1',
          configs: [
            {
              id: 'cfg-1',
              name: 'Board One',
              config: 'points: { one: {} }',
              createdAt: now,
              updatedAt: now,
            },
            {
              id: 'cfg-2',
              name: 'Board Two',
              config: 'points: { two: {} }',
              createdAt: now,
              updatedAt: now,
            },
          ],
        })
      );

      let capturedContext: any = null;
      const TestComponent = () => {
        capturedContext = useConfigContext();
        return null;
      };

      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );

      await act(async () => {
        await capturedContext.generateNow('points: { one: {} }', undefined);
      });
      const cfg1RequestId = getLatestErgogenRequestId();

      // Switch to cfg-2 before cfg-1 completes
      act(() => {
        capturedContext.selectConfig('cfg-2');
      });

      // Late reply from cfg-1 arrives
      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'success',
            requestId: cfg1RequestId,
            results: {
              points: { fromOne: { x: 5, y: 5 } },
              demo: { svg: '<svg><path stroke="#000" /></svg>' },
            },
          },
        } as MessageEvent);
      });

      expect(getConfigs().activeConfigId).toBe('cfg-2');
      expect(capturedContext.results).toBeNull();
      const stored = JSON.parse(localStorage.getItem('ergogen:multi-config')!);
      const storedCfg2 = stored.configs.find((c: any) => c.id === 'cfg-2');
      expect(storedCfg2.previewSvg).toBeUndefined();
    });

    it('does not terminate or recreate workers when toggling stlPreview', async () => {
      let capturedContext: any = null;
      const TestComponent = () => {
        capturedContext = useConfigContext();
        return null;
      };

      mockInitialConfig('points: {}');
      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );

      mockErgogenWorker.terminate.mockClear();
      mockJscadWorker.terminate.mockClear();

      act(() => {
        setSetting('stlPreview', false);
      });
      act(() => {
        setSetting('stlPreview', true);
      });

      expect(mockErgogenWorker.terminate).not.toHaveBeenCalled();
      expect(mockJscadWorker.terminate).not.toHaveBeenCalled();

      // Toggling stlPreview back to true still routes cases to JSCAD worker via ref
      await act(async () => {
        await capturedContext.generateNow('cases: {}', undefined);
      });
      mockJscadWorker.postMessage.mockClear();

      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'success',
            requestId: getLatestErgogenRequestId(),
            results: { cases: { left: { jscad: 'code' } } },
          },
        } as MessageEvent);
      });

      expect(mockJscadWorker.postMessage).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'batch_jscad_to_stl' })
      );
    });

    it('reports a failed STL conversion and stored configurations that it cannot read', async () => {
      // Arrange: the stored configurations are not JSON
      localStorage.clear();
      localStorage.setItem('ergogen:multi-config', '{"configs": [');
      let capturedContext: any = null;
      const TestComponent = () => {
        capturedContext = useConfigContext();
        return null;
      };
      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );
      act(() => {
        setSetting('stlPreview', true);
      });
      await act(async () => {
        await capturedContext.generateNow('points: { p1: {} }', undefined);
      });
      const { requestId } = mockErgogenWorker.postMessage.mock.calls.at(-1)![0];
      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'success',
            requestId,
            results: { cases: { case1: { jscad: 'code' } } },
          },
        } as MessageEvent);
      });
      const { configVersion } =
        mockJscadWorker.postMessage.mock.calls.at(-1)![0];

      // Act
      await act(async () => {
        mockJscadWorker.onmessage({
          data: { type: 'error', error: 'out of memory', configVersion },
        } as MessageEvent);
      });

      // Assert
      expect(trackError).toHaveBeenCalledWith(
        expect.any(SyntaxError),
        false,
        'config_storage',
        'CONFIG_STORAGE_FAILED'
      );
      expect(trackError).toHaveBeenCalledWith(
        'out of memory',
        false,
        'jscad_worker',
        'STL_CONVERSION_FAILED'
      );
      expect(capturedContext.isGenerating).toBe(false);
    });

    it('recovers from worker crash (onerror) and missing worker without leaving isGenerating stuck', async () => {
      let capturedContext: any = null;
      const TestComponent = () => {
        capturedContext = useConfigContext();
        return null;
      };

      mockInitialConfig('points: { p1: {} }');
      const { unmount } = render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );

      await act(async () => {
        await capturedContext.generateNow('points: { crash: {} }', undefined);
      });
      expect(capturedContext.isGenerating).toBe(true);

      act(() => {
        mockErgogenWorker.onerror(
          new ErrorEvent('error', { message: 'Worker crashed' })
        );
      });

      expect(capturedContext.isGenerating).toBe(false);
      expect(capturedContext.isJscadConverting).toBe(false);
      expect(capturedContext.error).toContain('Worker crashed');
      expect(trackError).toHaveBeenCalledWith(
        'Worker crashed',
        false,
        'ergogen_worker',
        'GENERATION_WORKER_FAILED'
      );

      // Same config can be retried after a worker crash even with skipIfCurrent
      mockErgogenWorker.postMessage.mockClear();
      await act(async () => {
        await capturedContext.generateNow('points: { crash: {} }', undefined, {
          skipIfCurrent: true,
        });
      });
      expect(mockErgogenWorker.postMessage).toHaveBeenCalled();

      unmount();

      // Missing worker on mount surfaces error and never leaves isGenerating stuck
      mockCreateErgogenWorker.mockReturnValue(null);
      localStorage.clear();
      resetConfigs();
      mockInitialConfig('points: { missing: {} }');
      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );

      await act(async () => {
        await capturedContext.generateNow('points: { missing: {} }', undefined);
      });
      expect(capturedContext.isGenerating).toBe(false);
      expect(capturedContext.error).toMatch(/worker/i);
    });

    it('ends the generation when the worker fails without naming a request', async () => {
      // Arrange
      let capturedContext: any = null;
      const TestComponent = () => {
        capturedContext = useConfigContext();
        return null;
      };
      mockInitialConfig('points: { p1: {} }');
      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );
      expect(capturedContext.isGenerating).toBe(true);

      // Act
      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'error',
            error: 'Ergogen worker initialization failed',
            code: 'GENERATION_WORKER_FAILED',
          },
        });
      });

      // Assert
      expect(capturedContext.isGenerating).toBe(false);
      expect(capturedContext.error).toBe(
        'Ergogen worker initialization failed'
      );
    });

    it('reports no failure when the app unmounts during a generation', async () => {
      // Arrange
      mockInitialConfig('points: { p1: {} }');
      const { unmount } = render(
        <ConfigContextProvider>
          <div />
        </ConfigContextProvider>
      );
      expect(getLatestErgogenRequestId()).toMatch(/^ergogen-generate-/);
      (trackError as Mock).mockClear();

      // Act
      await act(async () => unmount());

      // Assert
      expect(mockErgogenWorker.terminate).toHaveBeenCalled();
      expect(trackError).not.toHaveBeenCalled();
    });

    it('synchronizes realtimeConfigInputRef across selectConfig(null) and createNewConfig + immediate generateNow', async () => {
      // Arrange
      let capturedContext: any = null;
      const TestComponent = () => {
        capturedContext = useConfigContext();
        return null;
      };

      mockInitialConfig('points: { old: {} }');
      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );

      // Act: simulate clicking New (selectConfig(null)) then choosing an example
      act(() => {
        capturedContext.selectConfig(null);
      });
      mockErgogenWorker.postMessage.mockClear();

      const nextConfig = 'points: { example: {} }';
      await act(async () => {
        capturedContext.createNewConfig(nextConfig);
        await capturedContext.generateNow(nextConfig, [], {
          pointsonly: false,
        });
      });

      // Assert: generateNow posts the newly created config instead of reading stale ''
      expect(mockErgogenWorker.postMessage).toHaveBeenCalledWith(
        expect.objectContaining({
          type: 'generate',
          inputConfig: { points: { example: {} } },
        })
      );
    });

    it('does not overwrite a saved config previewSvg when generating a shared preview, and keeps the preview open when deleting a saved config', async () => {
      // Arrange
      const now = new Date().toISOString();
      localStorage.setItem(
        'ergogen:multi-config',
        JSON.stringify({
          version: 2,
          activeConfigId: 'cfg-1',
          configs: [
            {
              id: 'cfg-1',
              name: 'Board One',
              config: 'points: { one: {} }',
              previewSvg: '<svg>saved-one</svg>',
              createdAt: now,
              updatedAt: now,
            },
          ],
        })
      );

      let capturedContext: any = null;
      const TestComponent = () => {
        capturedContext = useConfigContext();
        return null;
      };

      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );

      // Act: open shared preview and generate immediately in the same tick
      await act(async () => {
        capturedContext.loadPreview('points: { shared: {} }');
        await capturedContext.generateNow('points: { shared: {} }', [], {
          pointsonly: false,
        });
      });
      const previewRequestId = getLatestErgogenRequestId();

      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'success',
            requestId: previewRequestId,
            results: {
              points: { shared: { x: 0, y: 0 } },
              demo: { svg: '<svg>shared-preview</svg>' },
            },
          },
        } as MessageEvent);
      });

      // Assert: saved config thumbnail stays untouched
      const storedAfterPreview = JSON.parse(
        localStorage.getItem('ergogen:multi-config')!
      );
      expect(storedAfterPreview.configs[0].previewSvg).toBe(
        '<svg>saved-one</svg>'
      );

      // Act: delete the saved config while shared preview is open
      act(() => {
        capturedContext.deleteConfig('cfg-1');
      });

      // Assert: shared preview and its results remain active
      expect(getConfigs().isPreview).toBe(true);
      expect(getConfigs().configInput).toBe('points: { shared: {} }');
      expect(capturedContext.results).toEqual(
        expect.objectContaining({ points: { shared: { x: 0, y: 0 } } })
      );
    });

    it('clears isJscadConverting when a newer generation without STL supersedes an in-flight JSCAD conversion', async () => {
      // Arrange
      let capturedContext: any = null;
      const TestComponent = () => {
        capturedContext = useConfigContext();
        return null;
      };

      mockInitialConfig('points: { initial: {} }');
      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );

      // Generation 1 finishes Ergogen with a 3D case and starts JSCAD conversion
      await act(async () => {
        await capturedContext.generateNow('cases: { bottom: {} }', []);
      });
      const gen1Id = getLatestErgogenRequestId();
      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'success',
            requestId: gen1Id,
            results: { cases: { bottom: { jscad: 'code' } } },
          },
        } as MessageEvent);
      });
      expect(capturedContext.isJscadConverting).toBe(true);
      const gen1JscadVersion =
        mockJscadWorker.postMessage.mock.calls.at(-1)?.[0]?.configVersion;

      // Act: Generation 2 has no cases and finishes Ergogen before Gen 1 JSCAD returns
      await act(async () => {
        await capturedContext.generateNow('points: { only_points: {} }', []);
      });
      const gen2Id = getLatestErgogenRequestId();
      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'success',
            requestId: gen2Id,
            results: { points: { only_points: { x: 0, y: 0 } } },
          },
        } as MessageEvent);
      });

      // Assert: both flags are false and late Gen 1 JSCAD reply is ignored
      expect(capturedContext.isGenerating).toBe(false);
      expect(capturedContext.isJscadConverting).toBe(false);

      await act(async () => {
        mockJscadWorker.onmessage({
          data: {
            type: 'success',
            configVersion: gen1JscadVersion,
            results: {
              cases: { bottom: { jscad: 'code', stl: 'stale-stl' } },
            },
          },
        } as MessageEvent);
      });
      expect(capturedContext.results).toEqual({
        points: { only_points: { x: 0, y: 0 } },
      });
    });

    it('restarts the JSCAD worker after a crash so subsequent STL conversions succeed', async () => {
      // Arrange
      const jscadWorkers: Array<typeof mockJscadWorker> = [];
      mockCreateJscadWorker.mockImplementation(() => {
        const worker = {
          postMessage: vi.fn(),
          terminate: vi.fn(),
          onmessage: null as any,
          onerror: null as any,
        };
        jscadWorkers.push(worker);
        return worker as unknown as Worker;
      });

      let capturedContext: any = null;
      const TestComponent = () => {
        capturedContext = useConfigContext();
        return null;
      };

      mockInitialConfig('cases: { c1: {} }');
      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );

      // Act 1: first JSCAD worker crashes
      const firstWorker = jscadWorkers[0];
      assert(firstWorker, 'The app created no JSCAD worker');
      act(() => {
        firstWorker.onerror(
          new ErrorEvent('error', { message: 'JSCAD crash' })
        );
      });
      expect(firstWorker.terminate).toHaveBeenCalledTimes(1);
      expect(capturedContext.isJscadConverting).toBe(false);
      expect(capturedContext.isGenerating).toBe(false);

      // Act 2: next generation with cases lazily starts a fresh JSCAD worker
      await act(async () => {
        await capturedContext.generateNow('cases: { c2: {} }', []);
      });
      await act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'success',
            requestId: getLatestErgogenRequestId(),
            results: { cases: { c2: { jscad: 'code2' } } },
          },
        } as MessageEvent);
      });

      expect(jscadWorkers).toHaveLength(2);
      const secondWorker = jscadWorkers[1];
      assert(secondWorker, 'The app created no second JSCAD worker');
      const version =
        secondWorker.postMessage.mock.calls[0]?.[0]?.configVersion;

      await act(async () => {
        secondWorker.onmessage({
          data: {
            type: 'success',
            configVersion: version,
            results: { cases: { c2: { jscad: 'code2', stl: 'fresh-stl' } } },
          },
        } as MessageEvent);
      });

      // Assert
      expect(capturedContext.isJscadConverting).toBe(false);
      expect(capturedContext.isGenerating).toBe(false);
      expect(capturedContext.results.cases.c2.stl).toBe('fresh-stl');
    });

    it('cancels pending debounced auto-generation when settings open or autoGen is turned off', async () => {
      // Arrange
      vi.useFakeTimers();
      try {
        let capturedContext: any = null;
        const TestComponent = () => {
          capturedContext = useConfigContext();
          return null;
        };

        mockInitialConfig('points: { a: {} }');
        render(
          <ConfigContextProvider>
            <TestComponent />
          </ConfigContextProvider>
        );
        act(() => {
          vi.advanceTimersByTime(400);
        });
        mockErgogenWorker.postMessage.mockClear();

        // Act: edit config (schedules 300ms debounce), then open settings before it fires
        act(() => {
          capturedContext.setConfigInput('points: { b: {} }');
        });
        act(() => {
          setPanels({ showSettings: true });
        });
        act(() => {
          vi.advanceTimersByTime(500);
        });

        // Assert: debounced auto-generation was cancelled while settings are open
        expect(mockErgogenWorker.postMessage).not.toHaveBeenCalled();

        // Close settings (triggers regenerate), then test autoGen=false cancel
        act(() => {
          setPanels({ showSettings: false });
        });
        mockErgogenWorker.postMessage.mockClear();

        act(() => {
          capturedContext.setConfigInput('points: { c: {} }');
        });
        act(() => {
          setSetting('autoGen', false);
        });
        act(() => {
          vi.advanceTimersByTime(500);
        });

        expect(mockErgogenWorker.postMessage).not.toHaveBeenCalled();
      } finally {
        vi.useRealTimers();
      }
    });

    it('preserves remaining active config when deleting an inactive config and only clears when deleting the last config', () => {
      const now = new Date().toISOString();
      localStorage.setItem(
        'ergogen:multi-config',
        JSON.stringify({
          version: 2,
          activeConfigId: 'cfg-1',
          configs: [
            {
              id: 'cfg-1',
              name: 'Active Board',
              config: 'points: { one: {} }',
              createdAt: now,
              updatedAt: now,
            },
            {
              id: 'cfg-2',
              name: 'Inactive Board',
              config: 'points: { two: {} }',
              createdAt: now,
              updatedAt: now,
            },
          ],
        })
      );

      let capturedContext: any = null;
      const TestComponent = () => {
        capturedContext = useConfigContext();
        return null;
      };

      render(
        <ConfigContextProvider>
          <TestComponent />
        </ConfigContextProvider>
      );

      // Delete the inactive config while 2 configs exist -> active config must stay intact
      act(() => {
        capturedContext.deleteConfig('cfg-2');
      });

      expect(getConfigs().configs.map((c) => c.id)).toEqual(['cfg-1']);
      expect(getConfigs().activeConfigId).toBe('cfg-1');
      expect(getConfigs().configInput).toBe('points: { one: {} }');

      const storedAfterFirst = JSON.parse(
        localStorage.getItem('ergogen:multi-config')!
      );
      expect(storedAfterFirst.activeConfigId).toBe('cfg-1');

      // Delete the last remaining config -> clears active state
      act(() => {
        capturedContext.deleteConfig('cfg-1');
      });

      expect(getConfigs().configs).toEqual([]);
      expect(getConfigs().activeConfigId).toBeNull();
      expect(getConfigs().configInput).toBe('');
      expect(capturedContext.results).toBeNull();
    });
  });

  describe('Autorouting', () => {
    type Autorouter = ReturnType<typeof createAutorouter>;
    type RouteOptions = Parameters<Autorouter['routePcb']>[1];
    type RoutedPcb = Awaited<ReturnType<Autorouter['routePcb']>>;
    type RouteCall = {
      pcb: string;
      options: RouteOptions;
      resolve: (result: RoutedPcb) => void;
      reject: (error: unknown) => void;
    };

    const BOARD = '(kicad_pcb (version 20240108) (net 1 "GND"))';
    const CHANGED_BOARD = '(kicad_pcb (version 20240108) (net 1 "VCC"))';
    const OTHER_BOARD = '(kicad_pcb (version 20240108) (net 1 "ROW"))';
    const KICAD5_BOARD = '(kicad_pcb (version 20171130))';

    const routed = (overrides: Partial<RoutedPcb> = {}): RoutedPcb => ({
      pcb: '(kicad_pcb (version 20240108) (segment))',
      dsn: '(pcb board.dsn)',
      ses: '(session board.ses)',
      status: 'complete',
      unrouted: 0,
      stoppedBy: 'converged',
      netsTotal: 2,
      durationMs: 1234.4,
      ...overrides,
    });

    /** An autorouter whose jobs settle when the test says so. */
    const createFakeAutorouter = () => {
      const calls: RouteCall[] = [];
      const routePcb = vi.fn(
        (pcb: string, options: RouteOptions) =>
          new Promise<RoutedPcb>((resolve, reject) => {
            options.signal?.addEventListener('abort', () =>
              reject(options.signal?.reason)
            );
            calls.push({ pcb, options, resolve, reject });
          })
      );
      const dispose = vi.fn();
      const factory = vi.fn((): Autorouter => ({ routePcb, dispose }));
      const callAt = (index: number): RouteCall => {
        const call = calls[index];
        assert(call, `The autorouter got no call ${index}`);
        return call;
      };
      return { calls, callAt, routePcb, factory };
    };

    const renderRouting = () => {
      mockInitialConfig(mockConfig);
      const autorouter = createFakeAutorouter();
      let context: any = null;
      const Capture = () => {
        context = useConfigContext();
        return null;
      };
      const view = render(
        <ConfigContextProvider autorouterFactory={autorouter.factory}>
          <Capture />
        </ConfigContextProvider>
      );
      return { autorouter, view, current: () => context };
    };

    const replyWithPcbs = (pcbs: Record<string, string>) =>
      act(async () => {
        mockErgogenWorker.onmessage({
          data: {
            type: 'success',
            requestId: getLatestErgogenRequestId(),
            results: { demo: { svg: '<svg />' }, pcbs },
          },
        } as MessageEvent);
      });

    /** Lets the promise callbacks of the context run. */
    const settle = () => act(async () => {});

    beforeEach(() => {
      (trackEvent as Mock).mockClear();
    });

    describe('stored boards', () => {
      beforeEach(() => {
        vi.stubGlobal('indexedDB', new IDBFactory());
      });

      afterEach(() => {
        vi.unstubAllGlobals();
        vi.restoreAllMocks();
      });

      const routeBoard = async () => {
        const routing = renderRouting();
        const { current, autorouter } = routing;
        act(() => {
          current().setAutorouting(true);
        });
        await replyWithPcbs({ board: BOARD });
        act(() => {
          current().startAutoroute('board');
        });
        act(() => autorouter.callAt(0).resolve(routed()));
        await waitFor(() =>
          expect(current().routedPcbs.board_routed).toBeDefined()
        );
        return routing;
      };

      it('restores a board and its debug files before generation and persists its deletion', async () => {
        const first = await routeBoard();
        first.view.unmount();

        const { current } = renderRouting();
        await waitFor(() =>
          expect(current().results?.pcbs).toEqual({
            board_routed: routed().pcb,
          })
        );
        expect(current().hasRawResults).toBe(false);
        expect(current().results.pcbDsns.board).toBe(routed().dsn);
        expect(current().results.pcbSess.board).toBe(routed().ses);
        await replyWithPcbs({});
        expect(current().hasRawResults).toBe(true);

        act(() => {
          current().deleteRoutedPcb('board_routed');
        });

        expect(current().results.pcbs).toEqual({});
        expect(current().results.pcbDsns).toBeUndefined();
        expect(current().results.pcbSess).toBeUndefined();
        expect(await routedStorage.loadRoutedPcbs('test-active-id')).toEqual(
          {}
        );
      });

      it('keeps boards across switches and clears storage for a deleted inactive config', async () => {
        const { current } = await routeBoard();
        const original = current().routedPcbs;
        act(() => {
          current().createNewConfig('points: {other: {}}');
        });
        const otherId = getConfigs().activeConfigId;
        expect(current().routedPcbs).toEqual({});

        act(() => {
          current().selectConfig('test-active-id');
        });
        await waitFor(() => expect(current().routedPcbs).toEqual(original));
        act(() => {
          current().selectConfig(otherId);
        });
        act(() => {
          current().deleteConfig('test-active-id');
        });

        expect(await routedStorage.loadRoutedPcbs('test-active-id')).toEqual(
          {}
        );
        expect(current().routedPcbs).toEqual({});
      });

      it('hides routed boards while autorouting is off without erasing them', async () => {
        const { current } = await routeBoard();
        const original = current().routedPcbs;

        act(() => {
          current().setAutorouting(false);
        });
        expect(current().routedPcbs).toEqual({});
        expect(await routedStorage.loadRoutedPcbs('test-active-id')).toEqual(
          original
        );
        act(() => {
          current().setAutorouting(true);
        });

        await waitFor(() => expect(current().routedPcbs).toEqual(original));
      });

      it('discards a late read even after switching back to the same config and deleting a board', async () => {
        const { current } = await routeBoard();
        const original = current().routedPcbs;
        act(() => {
          current().setAutorouting(false);
        });
        let finish!: (boards: typeof original) => void;
        vi.spyOn(routedStorage, 'loadRoutedPcbs').mockReturnValueOnce(
          new Promise((resolve) => {
            finish = resolve;
          })
        );
        act(() => {
          current().setAutorouting(true);
        });
        act(() => {
          current().selectConfig(null);
        });
        act(() => {
          current().selectConfig('test-active-id');
        });
        await waitFor(() => expect(current().routedPcbs).toEqual(original));

        act(() => {
          current().deleteRoutedPcb('board_routed');
        });
        await act(async () => finish(original));

        expect(current().routedPcbs).toEqual({});
      });

      it('continues the queue when opening the saved boards times out', async () => {
        const { current, autorouter } = renderRouting();
        const timeout = new AbortController();
        vi.spyOn(AbortSignal, 'timeout').mockReturnValueOnce(timeout.signal);
        vi.stubGlobal('indexedDB', { open: () => new EventTarget() });
        act(() => {
          current().setAutorouting(true);
        });
        await replyWithPcbs({ board: BOARD, other: OTHER_BOARD });
        act(() => {
          current().startAutoroute('board');
        });
        act(() => {
          current().startAutoroute('other');
        });
        act(() => autorouter.callAt(0).resolve(routed()));
        await settle();
        expect(autorouter.calls).toHaveLength(1);

        await act(async () => timeout.abort());

        expect(current().routedPcbs.board_routed.pcb).toBe(routed().pcb);
        expect(autorouter.callAt(1).pcb).toBe(OTHER_BOARD);
      });

      it('keeps other saved boards when a routing finishes during a read', async () => {
        const { current, autorouter } = await routeBoard();
        const saved = current().routedPcbs;
        act(() => {
          current().setAutorouting(false);
        });
        let finish!: (boards: typeof saved) => void;
        vi.spyOn(routedStorage, 'loadRoutedPcbs').mockReturnValueOnce(
          new Promise((resolve) => {
            finish = resolve;
          })
        );
        act(() => {
          current().setAutorouting(true);
        });
        act(() => {
          current().generateNow(mockConfig, [], {
            pointsonly: false,
            isManual: true,
          });
        });
        await replyWithPcbs({ board: BOARD, other: OTHER_BOARD });

        act(() => {
          current().startAutoroute('other');
        });
        act(() =>
          autorouter.callAt(1).resolve(routed({ pcb: 'other tracks' }))
        );
        await settle();
        await act(async () => finish(saved));

        expect(current().routedPcbs).toMatchObject({
          board_routed: saved.board_routed,
          other_routed: { pcb: 'other tracks' },
        });
        act(() => {
          current().deleteRoutedPcb('other_routed');
        });
        expect(await routedStorage.loadRoutedPcbs('test-active-id')).toEqual(
          saved
        );
      });

      it('deletes the saved configuration’s boards while a shared preview is open', async () => {
        const { current } = await routeBoard();
        expect(await routedStorage.loadRoutedPcbs('test-active-id')).toEqual(
          current().routedPcbs
        );

        act(() => {
          current().loadPreview('points: {shared: {}}');
        });
        act(() => {
          current().deleteConfig('test-active-id');
        });

        expect(await routedStorage.loadRoutedPcbs('test-active-id')).toEqual(
          {}
        );
      });

      const routePreview = async () => {
        const { current, autorouter } = renderRouting();
        act(() => {
          current().loadPreview(mockConfig);
        });
        act(() => {
          current().setAutorouting(true);
        });
        act(() => {
          current().generateNow(mockConfig, [], {
            pointsonly: false,
            isManual: true,
          });
        });
        await replyWithPcbs({ board: BOARD });

        act(() => {
          current().startAutoroute('board');
        });
        act(() => autorouter.callAt(0).resolve(routed()));
        await settle();
        expect(current().routedPcbs.board_routed).toBeDefined();
        return current;
      };

      it.each(['save', 'edit'])(
        'keeps routes under the new ID after a shared preview %s',
        async (action) => {
          const current = await routePreview();
          const routedPcbs = current().routedPcbs;

          act(() => {
            if (action === 'save') current().savePreviewConfig();
            else current().setConfigInput(mockConfig + '\n# changed');
          });

          const newId = getConfigs().activeConfigId ?? '';
          expect(newId).not.toBe('test-active-id');
          expect(await routedStorage.loadRoutedPcbs(newId)).toEqual(routedPcbs);
          expect(await routedStorage.loadRoutedPcbs('test-active-id')).toEqual(
            {}
          );
        }
      );

      it('neither reads nor writes boards while routing a shared preview', async () => {
        const open = vi.spyOn(indexedDB, 'open');
        const current = await routePreview();
        act(() => {
          current().deleteRoutedPcb('board_routed');
        });

        expect(open).not.toHaveBeenCalled();
      });

      it('deduplicates by sourceName when a job started before hydration replaces an older routedName', async () => {
        // Arrange: storage holds board under an older suffixed name board_routed_2
        const olderEntry: RoutedEntry = {
          sourceName: 'board',
          routedName: 'board_routed_2',
          pcb: 'older tracks',
          dsn: 'older dsn',
          ses: 'older ses',
          sourcePcb: BOARD,
          settingsKey: 'old-rules',
          status: 'complete',
          stoppedBy: 'converged',
          unrouted: 0,
          durationMs: 10,
        };
        let finishHydration!: (boards: Record<string, RoutedEntry>) => void;
        vi.spyOn(routedStorage, 'loadRoutedPcbs').mockReturnValueOnce(
          new Promise((resolve) => {
            finishHydration = resolve;
          })
        );

        const { current, autorouter } = renderRouting();
        act(() => {
          current().setAutorouting(true);
        });
        await replyWithPcbs({ board: BOARD });

        // Act: startAutoroute runs while hydration is still in flight
        act(() => {
          current().startAutoroute('board');
        });
        await settle();
        act(() => autorouter.callAt(0).resolve(routed({ pcb: 'new tracks' })));
        await settle();
        await act(async () => finishHydration({ board_routed_2: olderEntry }));
        await settle();

        // Assert: only one RoutedEntry exists for sourceName 'board'
        expect(Object.keys(current().routedPcbs)).toEqual(['board_routed']);
        expect(current().routedPcbs.board_routed.pcb).toBe('new tracks');
      });
    });

    it('is off by default, and then starts nothing and creates no autorouter', async () => {
      // Arrange
      const { autorouter, current } = renderRouting();
      await replyWithPcbs({ board: BOARD });

      // Act
      act(() => {
        current().startAutoroute('board');
      });
      await settle();

      // Assert
      expect(getSetting('autorouting')).toBe(false);
      expect(current().routingJobs).toEqual({});
      expect(autorouter.factory).not.toHaveBeenCalled();
      expect(current().results.pcbs).toEqual({ board: BOARD });
    });

    it('reads the legacy autorouting key', () => {
      // Arrange
      localStorage.setItem('ergogen:config:autorouting', 'true');

      // Act
      renderRouting();

      // Assert
      expect(getSetting('autorouting')).toBe(true);
    });

    it('reports the switch like the other settings, but never the autorouting settings', () => {
      // Arrange
      const { current } = renderRouting();
      expect(trackEvent).toHaveBeenCalledWith(
        'settings_loaded',
        expect.objectContaining({ autorouting: false })
      );

      // Act
      act(() => {
        current().setAutorouting(true);
      });
      act(() => {
        setSetting('autoroutingSettings', {
          ...DEFAULT_AUTOROUTING_SETTINGS,
          trackWidthMm: 0.25,
        });
      });

      // Assert
      expect(trackEvent).toHaveBeenCalledWith(
        'setting_changed',
        expect.objectContaining({
          setting_name: 'autorouting',
          setting_value: true,
          autorouting: true,
        })
      );
      for (const [, payload] of (trackEvent as Mock).mock.calls) {
        expect(payload).not.toHaveProperty('autoroutingSettings');
      }
    });

    it('stores the autorouting settings, sanitized, and resets them to the JLCPCB defaults', () => {
      // Arrange
      renderRouting();
      expect(getSetting('autoroutingSettings')).toEqual(
        DEFAULT_AUTOROUTING_SETTINGS
      );

      // Act
      act(() => {
        setSetting('autoroutingSettings', {
          ...DEFAULT_AUTOROUTING_SETTINGS,
          trackWidthMm: 0.25,
          maxPasses: 5000,
        });
      });
      const stored = JSON.parse(localStorage.getItem('ergogen:settings')!);
      act(() => {
        setSetting('autoroutingSettings', DEFAULT_AUTOROUTING_SETTINGS);
      });

      // Assert
      expect(stored.autoroutingSettings).toEqual({
        ...DEFAULT_AUTOROUTING_SETTINGS,
        trackWidthMm: 0.25,
        maxPasses: 2000,
      });
      expect(getSetting('autoroutingSettings')).toEqual(
        DEFAULT_AUTOROUTING_SETTINGS
      );
    });

    it('routes nothing on its own after a generation', async () => {
      // Arrange
      const { autorouter, current } = renderRouting();
      act(() => {
        current().setAutorouting(true);
      });

      // Act
      await replyWithPcbs({ board: BOARD });
      act(() => {
        current().generateNow(mockConfig, [], {
          pointsonly: false,
          isManual: true,
        });
      });
      await replyWithPcbs({ board: BOARD });
      await settle();

      // Assert
      expect(autorouter.factory).not.toHaveBeenCalled();
      expect(current().routingJobs).toEqual({});
    });

    it('starts a board at once, routes it with the settings of that moment and keeps the routed board', async () => {
      // Arrange
      const { autorouter, current } = renderRouting();
      act(() => {
        current().setAutorouting(true);
      });
      await replyWithPcbs({ board: BOARD, other: OTHER_BOARD });

      // Act
      act(() => {
        current().startAutoroute('board');
      });
      const queued = current().routingJobs.board_routed;
      act(() => {
        setSetting('autoroutingSettings', {
          ...DEFAULT_AUTOROUTING_SETTINGS,
          seed: 7,
        });
      });
      await settle();
      act(() =>
        autorouter.callAt(0).options.onProgress?.({
          phase: 'route',
          pass: 1,
          netsTotal: 2,
          netsRouted: 1,
          conflicts: 0,
          expansions: 10,
        })
      );
      const routing = current().routingJobs.board_routed;
      act(() => autorouter.callAt(0).resolve(routed()));
      await settle();

      // Assert
      expect(queued).toMatchObject({
        sourceName: 'board',
        routedName: 'board_routed',
        sourcePcb: BOARD,
        state: 'routing',
      });
      expect(autorouter.factory).toHaveBeenCalledTimes(1);
      expect(autorouter.callAt(0).pcb).toBe(BOARD);
      expect(autorouter.callAt(0).options.settings).toEqual(
        DEFAULT_AUTOROUTING_SETTINGS
      );
      expect(routing).toMatchObject({
        state: 'routing',
        netsRouted: 1,
        netsTotal: 2,
      });
      expect(current().routingJobs).toEqual({});
      expect(current().isRouting).toBe(false);
      expect(current().routedPcbs.board_routed).toMatchObject({
        sourceName: 'board',
        sourcePcb: BOARD,
        settingsKey: queued.settingsKey,
        status: 'complete',
      });
      expect(Object.keys(current().results.pcbs)).toEqual([
        'board',
        'board_routed',
        'other',
      ]);
      expect(current().results.pcbDsns).toEqual({ board: '(pcb board.dsn)' });
      expect(current().results.pcbSess).toEqual({
        board: '(session board.ses)',
      });
      expect(trackEvent).toHaveBeenCalledWith('autorouting_completed', {
        duration_ms: 1234,
        status: 'complete',
        nets_total: 2,
        unrouted: 0,
        stopped_by: 'converged',
      });
      expect(current().routingWarning).toBeNull();
    });

    it('keeps the phase, pass and conflicts of a job, and skips progress that only expands more nodes', async () => {
      // Arrange
      const { autorouter, current } = renderRouting();
      act(() => {
        current().setAutorouting(true);
      });
      await replyWithPcbs({ board: BOARD });
      act(() => {
        current().startAutoroute('board');
      });
      await settle();
      const report = (progress: {
        phase: 'prepare' | 'route' | 'finalize';
        pass: number;
        netsRouted: number;
        conflicts: number;
        expansions: number;
      }) =>
        act(() =>
          autorouter.callAt(0).options.onProgress?.({
            netsTotal: 65,
            ...progress,
          })
        );
      const job = () => current().routingJobs.board_routed;

      // Act
      report({
        phase: 'route',
        pass: 1,
        netsRouted: 65,
        conflicts: 0,
        expansions: 10,
      });
      const firstPass = job();
      report({
        phase: 'route',
        pass: 1,
        netsRouted: 65,
        conflicts: 0,
        expansions: 20,
      });
      const moreExpansions = job();
      report({
        phase: 'route',
        pass: 2,
        netsRouted: 65,
        conflicts: 0,
        expansions: 30,
      });
      const secondPass = job();
      report({
        phase: 'route',
        pass: 2,
        netsRouted: 65,
        conflicts: 3,
        expansions: 40,
      });
      const conflicts = job();
      report({
        phase: 'finalize',
        pass: 2,
        netsRouted: 65,
        conflicts: 0,
        expansions: 40,
      });
      const finalize = job();

      // Assert
      expect(firstPass).toMatchObject({
        state: 'routing',
        phase: 'route',
        pass: 1,
        netsRouted: 65,
        netsTotal: 65,
        conflicts: 0,
      });
      expect(firstPass).not.toHaveProperty('expansions');
      expect(moreExpansions).toBe(firstPass);
      expect(secondPass).toMatchObject({ phase: 'route', pass: 2 });
      expect(conflicts).toMatchObject({ pass: 2, conflicts: 3 });
      expect(finalize).toMatchObject({
        phase: 'finalize',
        pass: 2,
        conflicts: 0,
      });
    });

    it('routes one board at a time, first in first out, and ignores a board that is already queued', async () => {
      // Arrange
      const { autorouter, current } = renderRouting();
      act(() => {
        current().setAutorouting(true);
      });
      await replyWithPcbs({ board: BOARD, other: OTHER_BOARD });

      // Act
      act(() => {
        current().startAutoroute('board');
        current().startAutoroute('other');
        current().startAutoroute('board');
      });
      await settle();
      const callsWhileFirstRuns = autorouter.calls.length;
      const otherState = current().routingJobs.other_routed.state;
      act(() => autorouter.callAt(0).resolve(routed()));
      await settle();

      // Assert
      expect(callsWhileFirstRuns).toBe(1);
      expect(otherState).toBe('queued');
      expect(autorouter.calls).toHaveLength(2);
      expect(autorouter.callAt(1).pcb).toBe(OTHER_BOARD);
      expect(current().routingJobs.other_routed.state).toBe('routing');
    });

    it('cancels a queued board before it routes', async () => {
      // Arrange
      const { autorouter, current } = renderRouting();
      act(() => {
        current().setAutorouting(true);
      });
      await replyWithPcbs({ board: BOARD, other: OTHER_BOARD });
      act(() => {
        current().startAutoroute('board');
        current().startAutoroute('other');
      });
      await settle();

      // Act
      act(() => {
        current().cancelAutoroute('other_routed');
      });
      act(() => autorouter.callAt(0).resolve(routed()));
      await settle();

      // Assert
      expect(autorouter.calls).toHaveLength(1);
      expect(current().routingJobs).toEqual({});
    });

    it('cancels a running board at once, with no message or analytics, and routes the next', async () => {
      // Arrange
      const { autorouter, current } = renderRouting();
      act(() => {
        current().setAutorouting(true);
      });
      await replyWithPcbs({ board: BOARD, other: OTHER_BOARD });
      act(() => {
        current().startAutoroute('board');
        current().startAutoroute('other');
      });
      await settle();

      // Act
      act(() => {
        current().cancelAutoroute('board_routed');
      });
      const jobsRightAfterCancel = Object.keys(current().routingJobs);
      await settle();

      // Assert
      expect(autorouter.callAt(0).options.signal?.aborted).toBe(true);
      expect(jobsRightAfterCancel).toEqual(['other_routed']);
      expect(current().routedPcbs).toEqual({});
      expect(current().routingWarning).toBeNull();
      expect(trackEvent).not.toHaveBeenCalledWith(
        'autorouting_failed',
        expect.anything()
      );
      expect(autorouter.calls).toHaveLength(2);
    });

    it('keeps the routed board when a new routing of it is cancelled', async () => {
      // Arrange
      const { autorouter, current } = renderRouting();
      act(() => {
        current().setAutorouting(true);
      });
      await replyWithPcbs({ board: BOARD });
      act(() => {
        current().startAutoroute('board');
      });
      await settle();
      act(() => autorouter.callAt(0).resolve(routed()));
      await settle();
      const first = current().routedPcbs.board_routed;

      // Act
      act(() => {
        current().startAutoroute('board');
      });
      const rerouteName = Object.keys(current().routingJobs)[0];
      await settle();
      act(() => {
        current().cancelAutoroute('board_routed');
      });
      await settle();

      // Assert
      expect(rerouteName).toBe('board_routed');
      expect(current().routedPcbs).toEqual({ board_routed: first });
    });

    it('keeps no board that the router returned unchanged, and says why', async () => {
      // Arrange
      const { autorouter, current } = renderRouting();
      act(() => {
        current().setAutorouting(true);
      });
      await replyWithPcbs({ board: BOARD });
      act(() => {
        current().startAutoroute('board');
      });
      await settle();

      // Act
      act(() => autorouter.callAt(0).resolve(routed({ pcb: BOARD })));
      await settle();

      // Assert
      expect(current().routedPcbs).toEqual({});
      expect(current().routingJobs).toEqual({});
      expect(current().routingWarning).toBe(
        'board has no connections left to route.'
      );
    });

    it('keeps a partial board and names the connections that it misses', async () => {
      // Arrange
      const { autorouter, current } = renderRouting();
      act(() => {
        current().setAutorouting(true);
      });
      await replyWithPcbs({ board: BOARD });
      act(() => {
        current().startAutoroute('board');
      });
      await settle();

      // Act
      act(() =>
        autorouter
          .callAt(0)
          .resolve(
            routed({ status: 'partial', unrouted: 3, stoppedBy: 'passes' })
          )
      );
      await settle();

      // Assert
      expect(current().routedPcbs.board_routed.status).toBe('partial');
      expect(current().routingNotices).toEqual({
        board:
          'board_routed.kicad_pcb is partially routed: 3 connections are still unrouted. Finish them in KiCad.',
      });
    });

    it('reports a failure as a warning with its reason and keeps the earlier routed board', async () => {
      // Arrange
      const { autorouter, current } = renderRouting();
      act(() => {
        current().setAutorouting(true);
      });
      await replyWithPcbs({ board: BOARD });
      act(() => {
        current().startAutoroute('board');
      });
      await settle();
      act(() => autorouter.callAt(0).resolve(routed()));
      await settle();
      const first = current().routedPcbs.board_routed;
      act(() => {
        current().startAutoroute('board');
      });
      await settle();

      // Act
      act(() =>
        autorouter
          .callAt(1)
          .reject(
            new AutorouteFailure('parse_error', 'The board cannot be read.')
          )
      );
      await settle();

      // Assert
      expect(current().routingWarning).toBe(
        'Autorouting of board failed: The board cannot be read. Your other outputs are unaffected.'
      );
      expect(current().error).toBeNull();
      expect(current().routedPcbs).toEqual({ board_routed: first });
      expect(trackEvent).toHaveBeenCalledWith('autorouting_failed', {
        reason: 'parse_error',
      });
      expect(trackError).toHaveBeenCalledWith(
        'The board cannot be read.',
        false,
        'autorouter',
        'AUTOROUTING_BOARD_INVALID'
      );
    });

    it('suggests a connection when the worker stops while the browser is offline', async () => {
      // Arrange
      const onLine = vi
        .spyOn(navigator, 'onLine', 'get')
        .mockReturnValue(false);
      const { autorouter, current } = renderRouting();
      act(() => {
        current().setAutorouting(true);
      });
      await replyWithPcbs({ board: BOARD });
      act(() => {
        current().startAutoroute('board');
      });
      await settle();

      // Act
      act(() =>
        autorouter
          .callAt(0)
          .reject(
            new AutorouteFailure(
              'worker_crash',
              'The autorouter stopped unexpectedly.'
            )
          )
      );
      await settle();
      onLine.mockRestore();

      // Assert
      expect(current().routingWarning).toContain(
        'You appear to be offline, and the autorouter needs a connection the first time it runs.'
      );
    });

    it('says that a board without nets has nothing to route', async () => {
      // Arrange
      const { autorouter, current } = renderRouting();
      act(() => {
        current().setAutorouting(true);
      });
      await replyWithPcbs({ board: BOARD });
      act(() => {
        current().startAutoroute('board');
      });
      await settle();
      (trackError as Mock).mockClear();

      // Act
      act(() =>
        autorouter
          .callAt(0)
          .reject(new AutorouteFailure('no_nets', 'The board has no nets.'))
      );
      await settle();

      // Assert
      expect(current().routingWarning).toBe(
        'board has no connections left to route.'
      );
      expect(trackEvent).toHaveBeenCalledWith('autorouting_failed', {
        reason: 'no_nets',
      });
      expect(trackError).not.toHaveBeenCalledWith(
        expect.anything(),
        false,
        'autorouter',
        expect.anything()
      );
    });

    it('clears the warning when the user closes it, and when the board routes again', async () => {
      // Arrange
      const { autorouter, current } = renderRouting();
      act(() => {
        current().setAutorouting(true);
      });
      await replyWithPcbs({ board: BOARD });
      act(() => {
        current().startAutoroute('board');
      });
      await settle();
      act(() => autorouter.callAt(0).resolve(routed({ pcb: BOARD })));
      await settle();

      // Act
      act(() => {
        current().startAutoroute('board');
      });
      const warningWhileRouting = current().routingWarning;
      act(() => autorouter.calls.at(-1)?.resolve(routed({ pcb: BOARD })));
      await settle();
      act(() => {
        current().clearRoutingWarning();
      });

      // Assert
      expect(warningWhileRouting).toBeNull();
      expect(current().routingWarning).toBeNull();
    });

    it('lets a generation run without stopping a board that is routing', async () => {
      // Arrange
      const { autorouter, current } = renderRouting();
      act(() => {
        current().setAutorouting(true);
      });
      await replyWithPcbs({ board: BOARD });
      act(() => {
        current().startAutoroute('board');
      });
      await settle();

      // Act
      act(() => {
        current().generateNow(mockConfig, [], {
          pointsonly: false,
          isManual: true,
        });
      });
      await replyWithPcbs({ board: CHANGED_BOARD });
      act(() => {
        setPanels({ showSettings: true });
      });
      act(() => {
        setPanels({ showSettings: false });
      });
      const signal = autorouter.callAt(0).options.signal;
      act(() => autorouter.callAt(0).resolve(routed()));
      await settle();

      // Assert
      expect(signal?.aborted).toBe(false);
      expect(current().routedPcbs.board_routed.sourcePcb).toBe(BOARD);
    });

    it('routes no debug board and no board older than KiCad 8', async () => {
      // Arrange
      const { autorouter, current } = renderRouting();
      act(() => {
        current().setAutorouting(true);
      });
      await replyWithPcbs({ _debug: BOARD, old: KICAD5_BOARD });

      // Act
      act(() => {
        current().startAutoroute('_debug');
        current().startAutoroute('old');
        current().startAutoroute('missing');
      });
      await settle();

      // Assert
      expect(current().routingJobs).toEqual({});
      expect(autorouter.factory).not.toHaveBeenCalled();
    });

    it('shows a routed board under a free name when a generated board takes its name', async () => {
      // Arrange
      const { autorouter, current } = renderRouting();
      act(() => {
        current().setAutorouting(true);
      });
      await replyWithPcbs({ board: BOARD });
      act(() => {
        current().startAutoroute('board');
      });
      await settle();
      act(() => autorouter.callAt(0).resolve(routed()));
      await settle();

      // Act
      act(() => {
        current().generateNow(mockConfig, [], {
          pointsonly: false,
          isManual: true,
        });
      });
      await replyWithPcbs({ board: BOARD, board_routed: OTHER_BOARD });

      // Assert
      expect(current().routedExposedNames).toEqual({
        board_routed: 'board_routed_2',
      });
      expect(current().results.pcbs.board_routed).toBe(OTHER_BOARD);
      expect(current().results.pcbs.board_routed_2).toBe(routed().pcb);
    });

    it('deletes a routed board and frees its name, without an error', async () => {
      // Arrange
      const { autorouter, current } = renderRouting();
      act(() => {
        current().setAutorouting(true);
      });
      await replyWithPcbs({ board: BOARD });
      act(() => {
        current().startAutoroute('board');
      });
      await settle();
      act(() => autorouter.callAt(0).resolve(routed()));
      await settle();

      // Act
      act(() => {
        current().deleteRoutedPcb('board_routed');
      });
      act(() => {
        current().startAutoroute('board');
      });

      // Assert
      expect(current().routedPcbs).toEqual({});
      expect(current().results.pcbs).toEqual({ board: BOARD });
      expect(Object.keys(current().routingJobs)).toEqual(['board_routed']);
      expect(current().error).toBeNull();
    });

    it('stops routing and drops the routed boards when the results are cleared', async () => {
      // Arrange
      const { autorouter, current } = renderRouting();
      act(() => {
        current().setAutorouting(true);
      });
      await replyWithPcbs({ board: BOARD, other: OTHER_BOARD });
      act(() => {
        current().startAutoroute('board');
      });
      await settle();
      act(() => autorouter.callAt(0).resolve(routed({ pcb: BOARD })));
      await settle();
      act(() => {
        current().startAutoroute('other');
      });
      await settle();
      const running = autorouter.callAt(1);

      // Act
      act(() => {
        current().createNewConfig('points: {}');
      });
      act(() => running.resolve(routed()));
      await settle();

      // Assert
      expect(running.options.signal?.aborted).toBe(true);
      expect(current().routingJobs).toEqual({});
      expect(current().routedPcbs).toEqual({});
      expect(current().routingWarning).toBeNull();
    });

    it('stops routing and drops the routed boards when autorouting is turned off', async () => {
      // Arrange
      const { autorouter, current } = renderRouting();
      act(() => {
        current().setAutorouting(true);
      });
      await replyWithPcbs({ board: BOARD, other: OTHER_BOARD });
      act(() => {
        current().startAutoroute('board');
      });
      await settle();
      act(() => autorouter.callAt(0).resolve(routed()));
      await settle();
      act(() => {
        current().startAutoroute('other');
      });
      await settle();

      // Act
      act(() => {
        current().setAutorouting(false);
      });
      act(() => {
        current().startAutoroute('other');
      });
      await settle();

      // Assert
      expect(autorouter.callAt(1).options.signal?.aborted).toBe(true);
      expect(current().routedPcbs).toEqual({});
      expect(current().routingJobs).toEqual({});
      expect(current().results.pcbs).toEqual({
        board: BOARD,
        other: OTHER_BOARD,
      });
    });

    it('starts no new Ergogen worker while boards route', async () => {
      // Arrange
      const { autorouter, current } = renderRouting();
      act(() => {
        current().setAutorouting(true);
      });
      await replyWithPcbs({ board: BOARD });
      const workersBefore = mockCreateErgogenWorker.mock.calls.length;

      // Act
      act(() => {
        current().startAutoroute('board');
      });
      await settle();
      act(() => autorouter.callAt(0).resolve(routed()));
      await settle();

      // Assert
      expect(mockCreateErgogenWorker.mock.calls.length).toBe(workersBefore);
      expect(mockErgogenWorker.terminate).not.toHaveBeenCalled();
    });

    it('stops the running board when the app unmounts', async () => {
      // Arrange
      const { autorouter, current, view } = renderRouting();
      act(() => {
        current().setAutorouting(true);
      });
      await replyWithPcbs({ board: BOARD });
      act(() => {
        current().startAutoroute('board');
      });
      await settle();

      // Act
      view.unmount();

      // Assert
      expect(autorouter.callAt(0).options.signal?.aborted).toBe(true);
    });
  });

  describe('synchronous config switch followed by generateNow', () => {
    it('generates the newly created config in the same tick when autoGen is false and another config was active', async () => {
      // Arrange
      let contextValue!: NonNullable<ReturnType<typeof useConfigContext>>;
      const Harness = () => {
        const ctx = useConfigContext();
        if (ctx) contextValue = ctx;
        return null;
      };

      render(
        <ConfigContextProvider>
          <Harness />
        </ConfigContextProvider>
      );
      act(() => {
        setSetting('autoGen', false);
        contextValue.createNewConfig('points: { mine: {} }');
      });
      mockErgogenWorker.postMessage.mockClear();

      // Act: create a new config and call generateNow in the same tick
      // (the same sequence Welcome uses after conflict resolution).
      const importedConfig = 'points: { imported: {} }';
      await act(async () => {
        contextValue.createNewConfig(importedConfig);
        await contextValue.generateNow(importedConfig, [], {
          pointsonly: false,
        });
      });

      // Assert: the worker receives the newly created config, not the stale active config
      const generateCalls = mockErgogenWorker.postMessage.mock.calls
        .map(([msg]) => msg)
        .filter((msg) => msg?.type === 'generate');
      expect(generateCalls).toHaveLength(1);
      expect(generateCalls[0].inputConfig).toEqual({
        points: { imported: {} },
      });
    });

    it('generates the newly selected saved config in the same tick when autoGen is false', async () => {
      // Arrange
      let contextValue!: NonNullable<ReturnType<typeof useConfigContext>>;
      const Harness = () => {
        const ctx = useConfigContext();
        if (ctx) contextValue = ctx;
        return null;
      };

      render(
        <ConfigContextProvider>
          <Harness />
        </ConfigContextProvider>
      );

      let firstId = '';
      let secondId = '';
      const secondConfig = 'points: { second: {} }';
      act(() => {
        setSetting('autoGen', false);
        firstId = createConfig(contextValue, 'points: { first: {} }');
        secondId = createConfig(contextValue, secondConfig);
      });
      act(() => {
        contextValue.selectConfig(firstId);
      });
      mockErgogenWorker.postMessage.mockClear();

      // Act: select secondId and generateNow in the same tick
      await act(async () => {
        contextValue.selectConfig(secondId);
        await contextValue.generateNow(secondConfig, [], {
          pointsonly: false,
        });
      });

      // Assert
      const generateCalls = mockErgogenWorker.postMessage.mock.calls
        .map(([msg]) => msg)
        .filter((msg) => msg?.type === 'generate');
      expect(generateCalls).toHaveLength(1);
      expect(generateCalls[0].inputConfig).toEqual({
        points: { second: {} },
      });
    });
  });
});
