import { installRenderCounter } from '../../e2e/journeys/renderCounter';

// src/setupTests.tsx mocks the router, and the whole app needs real routes.
vi.unmock('react-router-dom');

// The renderer of React takes the hook when it loads, so it loads after it.
installRenderCounter();
const { act, fireEvent, render, screen } =
  await import('@testing-library/react');
const { MemoryRouter } = await import('react-router-dom');
const { default: App } = await import('./App');
const { setPanels } = await import('../shared/panels/panelStore');

const COUNTED = [
  'BulkDownloadPanel',
  'SideNavigation',
  'Ergogen',
  'Banners',
  'AppContent',
  'AppLifecycle',
  'ConfigEditor',
];

/** The components of COUNTED that render while `toggle` runs. */
const renderedBy = (toggle: () => void) => {
  renderCounter.start();
  toggle();
  const { renders } = renderCounter.read();
  return COUNTED.filter((name) => renders[name]);
};

const click = (name: string) =>
  fireEvent.click(screen.getByRole('button', { name }));

// Rendering the whole app takes seconds on a busy machine.
describe('renders when a panel opens or closes', () => {
  beforeEach(() => {
    const savedAt = '2026-01-01T00:00:00.000Z';
    localStorage.setItem(
      'ergogen:multi-config',
      JSON.stringify({
        version: 2,
        activeConfigId: 'a',
        configs: [
          {
            id: 'a',
            name: 'Board A',
            config: 'units: {a: 1}',
            createdAt: savedAt,
            updatedAt: savedAt,
          },
        ],
      })
    );
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );
  });

  afterEach(() => localStorage.clear());

  it('renders only the panel, and neither the editor nor the lifecycle of the app', () => {
    expect({
      openNavigation: renderedBy(() => click('Show navigation panel')),
      openBulkDownload: renderedBy(() => click('Download All')),
      closeBulkDownload: renderedBy(() => click('Cancel')),
      closeDownloads: renderedBy(() =>
        act(() => setPanels({ showDownloads: false }))
      ),
      openDownloads: renderedBy(() =>
        act(() => setPanels({ showDownloads: true }))
      ),
    }).toEqual({
      openNavigation: ['SideNavigation'],
      // Download All also closes the navigation it is in.
      openBulkDownload: ['BulkDownloadPanel', 'SideNavigation'],
      closeBulkDownload: ['BulkDownloadPanel'],
      closeDownloads: ['Ergogen'],
      openDownloads: ['Ergogen'],
    });
  });

  it('opens the settings without a render of the page around the editor', () => {
    // AppLifecycle pauses the automatic generation while the settings show.
    expect(renderedBy(() => click('Show settings panel'))).toEqual([
      'Ergogen',
      'AppLifecycle',
    ]);
  });
}, 20000);
