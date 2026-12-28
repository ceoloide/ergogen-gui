import type { Mock } from 'vitest';
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import SideNavigation from './SideNavigation';
import { useConfigContext } from '../context/ConfigContext';
import { theme } from '../theme/theme';
import guiPkg from '../../package.json';
import { getSemverFromErgogenVersion } from '../utils/version';

// Mock ConfigContext
vi.mock('../context/ConfigContext', () => ({
  useConfigContext: vi.fn(),
}));

const mockNavigate = vi.fn();
vi.mock('react-router-dom', () => ({
  Link: ({ children, to, onClick, ...props }: any) => (
    <a href={to} onClick={onClick} {...props}>
      {children}
    </a>
  ),
  useNavigate: () => mockNavigate,
}));

describe('SideNavigation', () => {
  const mockConfigs = [
    {
      id: '1',
      name: 'Keyboard Alpha',
      config: 'points: {}',
      createdAt: '2026-07-06T01:00:00.000Z',
      updatedAt: '2026-07-06T02:00:00.000Z',
    },
    {
      id: '2',
      name: 'Ergonomic Board',
      config: 'points: {}',
      createdAt: '2026-07-06T01:00:00.000Z',
      updatedAt: '2026-07-06T01:00:00.000Z',
    },
  ];

  const mockContextValue = {
    configs: mockConfigs,
    activeConfigId: '1',
    selectConfig: vi.fn(),
    createNewConfig: vi.fn().mockReturnValue('3'),
    renameConfig: vi.fn().mockReturnValue(true),
    duplicateConfig: vi.fn(),
    deleteConfig: vi.fn(),
    setIsBulkDownloadOpen: vi.fn(),
    injectionInput: [],
    setInjectionInput: vi.fn(),
    setError: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
    mockContextValue.createNewConfig.mockReturnValue('3');
    mockContextValue.renameConfig.mockReturnValue(true);
    (useConfigContext as Mock).mockReturnValue(mockContextValue);
    window.confirm = vi.fn().mockReturnValue(true);
  });

  const renderComponent = () => {
    return render(<SideNavigation isOpen={true} onClose={vi.fn()} />);
  };

  it('renders list of configurations and search input', () => {
    renderComponent();
    expect(
      screen.getByPlaceholderText(/search configurations/i)
    ).toBeInTheDocument();
    expect(screen.getByText('Keyboard Alpha')).toBeInTheDocument();
    expect(screen.getByText('Ergonomic Board')).toBeInTheDocument();
  });

  it('filters configurations based on search query with OR logic', () => {
    renderComponent();
    const searchInput = screen.getByPlaceholderText(/search configurations/i);

    // Single term
    fireEvent.change(searchInput, { target: { value: 'Alpha' } });
    expect(screen.getByText('Keyboard Alpha')).toBeInTheDocument();
    expect(screen.queryByText('Ergonomic Board')).not.toBeInTheDocument();

    // Multi-term OR matching
    fireEvent.change(searchInput, { target: { value: 'Alpha Ergonomic' } });
    expect(screen.getByText('Keyboard Alpha')).toBeInTheDocument();
    expect(screen.getByText('Ergonomic Board')).toBeInTheDocument();

    // No match
    fireEvent.change(searchInput, { target: { value: 'Nonexistent' } });
    expect(screen.queryByText('Keyboard Alpha')).not.toBeInTheDocument();
    expect(screen.queryByText('Ergonomic Board')).not.toBeInTheDocument();
  });

  it('navigates to /new when clicking New button', () => {
    renderComponent();
    const newBtn = screen.getByRole('button', { name: /^new$/i });
    fireEvent.click(newBtn);

    expect(mockNavigate).toHaveBeenCalledWith('/new');
  });

  it('opens bulk download modal when clicking Download All', () => {
    renderComponent();
    const downloadBtn = screen.getByRole('button', { name: /download all/i });
    fireEvent.click(downloadBtn);

    expect(mockContextValue.setIsBulkDownloadOpen).toHaveBeenCalledWith(true);
  });

  it('selects configuration when clicking on its name', () => {
    renderComponent();
    const configItem = screen.getByText('Ergonomic Board');
    fireEvent.click(configItem);

    expect(mockContextValue.selectConfig).toHaveBeenCalledWith('2');
  });

  it('shows inline renaming and updates config name', async () => {
    renderComponent();
    const renameBtn = screen.getAllByLabelText(/rename configuration/i)[0];
    fireEvent.click(renameBtn);

    const input = screen.getByDisplayValue('Keyboard Alpha');
    fireEvent.change(input, { target: { value: 'Updated Name' } });

    const saveBtn = screen.getByLabelText(/save name/i);
    fireEvent.click(saveBtn);

    expect(mockContextValue.renameConfig).toHaveBeenCalledWith(
      '1',
      'Updated Name'
    );
  });

  it('duplicates a configuration when clicking duplicate button', () => {
    renderComponent();
    const dupBtn = screen.getAllByLabelText(/duplicate configuration/i)[0];
    fireEvent.click(dupBtn);

    expect(mockContextValue.duplicateConfig).toHaveBeenCalledWith('1');
  });

  it('deletes a configuration with confirmation', () => {
    renderComponent();
    const deleteBtn = screen.getAllByLabelText(/delete configuration/i)[0];
    fireEvent.click(deleteBtn);

    expect(window.confirm).toHaveBeenCalledWith(
      expect.stringContaining('Keyboard Alpha')
    );
    expect(mockContextValue.deleteConfig).toHaveBeenCalledWith('1');
  });

  describe('while a shared preview is open', () => {
    const openPreview = (configs = mockConfigs) =>
      (useConfigContext as Mock).mockReturnValue({
        ...mockContextValue,
        configs,
        isPreview: true,
      });

    it('highlights no saved configuration', () => {
      const { unmount } = renderComponent();
      expect(screen.getByTitle('Keyboard Alpha')).toHaveStyle({
        fontWeight: theme.fontWeights.semiBold,
      });
      unmount();

      openPreview();
      renderComponent();

      expect(screen.getByTitle('Keyboard Alpha')).toHaveStyle({
        fontWeight: theme.fontWeights.regular,
      });
    });

    it.each([
      ['the configuration that was open before', mockConfigs],
      ['the last configuration', mockConfigs.slice(0, 1)],
    ])('stays on the preview after deleting %s', (_name, configs) => {
      openPreview(configs);
      renderComponent();

      fireEvent.click(
        screen.getByRole('button', {
          name: 'Delete configuration Keyboard Alpha',
        })
      );

      expect(mockContextValue.deleteConfig).toHaveBeenCalledWith('1');
      expect(mockNavigate).not.toHaveBeenCalled();
    });
  });

  it('opens the welcome page after deleting the open configuration', () => {
    renderComponent();

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Delete configuration Keyboard Alpha',
      })
    );

    expect(mockNavigate).toHaveBeenCalledWith('/new');
  });

  it('sorts configurations by updatedAt desc, then createdAt desc, then name asc', () => {
    const customConfigs = [
      {
        id: '1',
        name: 'Config C',
        config: 'points: {}',
        createdAt: '2026-07-06T00:00:00.000Z',
        updatedAt: '2026-07-06T00:00:00.000Z',
      },
      {
        id: '2',
        name: 'Config A',
        config: 'points: {}',
        createdAt: '2026-07-06T02:00:00.000Z',
        updatedAt: '2026-07-06T02:00:00.000Z',
      },
      {
        id: '3',
        name: 'Config B',
        config: 'points: {}',
        createdAt: '2026-07-06T01:00:00.000Z',
        updatedAt: '2026-07-06T02:00:00.000Z',
      },
    ];

    (useConfigContext as Mock).mockReturnValue({
      ...mockContextValue,
      configs: customConfigs,
    });

    renderComponent();

    const configItems = screen
      .getAllByTestId(/config-item-/)
      .map((el) => el.textContent || '');

    expect(configItems[0]).toContain('Config A');
    expect(configItems[1]).toContain('Config B');
    expect(configItems[2]).toContain('Config C');
  });

  it('cancels active renaming when the side navigation is closed', () => {
    const { rerender } = render(
      <SideNavigation isOpen={true} onClose={vi.fn()} />
    );

    // Start renaming
    const renameBtn = screen.getAllByLabelText(/rename configuration/i)[0];
    fireEvent.click(renameBtn);

    expect(screen.getByLabelText('Rename input')).toBeInTheDocument();

    // Close side navigation
    rerender(<SideNavigation isOpen={false} onClose={vi.fn()} />);

    // Re-open side navigation
    rerender(<SideNavigation isOpen={true} onClose={vi.fn()} />);

    // Renaming input should be gone, showing original static name
    expect(screen.queryByLabelText('Rename input')).not.toBeInTheDocument();
    expect(screen.getByText('Keyboard Alpha')).toBeInTheDocument();
  });

  it('renders GUI and Ergogen version buttons in the footer', () => {
    renderComponent();

    // Assert GUI button and version
    const guiBtn = screen.getByTestId('side-nav-gui-version-button');
    expect(guiBtn).toBeInTheDocument();
    expect(screen.getByText('Web UI')).toBeInTheDocument();
    expect(screen.getByText(guiPkg.version)).toBeInTheDocument();

    // Assert Ergogen button and version
    const ergogenBtn = screen.getByTestId('side-nav-ergogen-version-button');
    expect(ergogenBtn).toBeInTheDocument();
    expect(screen.getAllByText('Ergogen').length).toBe(2);
  });

  describe('with the canonical Ergogen specifier', () => {
    beforeEach(() => {
      // A build without an override names the package.json specifier.
      vi.stubEnv('VITE_ERGOGEN_VERSION', guiPkg.dependencies.ergogen);
    });

    afterEach(() => {
      vi.unstubAllEnvs();
    });

    it('shows the released version without the DEV chip or badge', () => {
      // The version that the specifier names, whichever engine is installed.
      const releasedVersion = getSemverFromErgogenVersion(
        guiPkg.dependencies.ergogen
      );

      renderComponent();

      expect(
        screen.getByRole('button', {
          name: `View Ergogen ${releasedVersion} on GitHub`,
        })
      ).toBeInTheDocument();
      expect(
        screen.queryByLabelText('Custom Ergogen version indicator')
      ).not.toBeInTheDocument();
      expect(screen.queryByText('DEV')).not.toBeInTheDocument();
    });
  });

  describe('with custom Ergogen version', () => {
    beforeEach(() => {
      vi.stubEnv('VITE_ERGOGEN_VERSION', 'github:ceoloide/ergogen#v4.3.0');
    });

    afterEach(() => {
      vi.unstubAllEnvs();
    });

    it('renders the custom version green and displays the DEV marker and DEV chip', () => {
      renderComponent();

      // Assert DEV chip exists next to app name
      expect(screen.getByTestId('sidebar-dev-chip-badge')).toBeInTheDocument();

      // Assert Ergogen button has custom version and DEV badge
      const ergogenBtn = screen.getByTestId('side-nav-ergogen-version-button');
      expect(ergogenBtn).toBeInTheDocument();
      expect(screen.getByText('v4.3.0')).toBeInTheDocument();
      expect(
        screen.getByTestId('side-nav-ergogen-dev-badge')
      ).toBeInTheDocument();
    });
  });

  it('resets body drag styles if unmounted while resizing', () => {
    // Arrange
    const { unmount } = render(
      <SideNavigation isOpen={true} onClose={vi.fn()} />
    );
    const resizeHandle = screen.getByRole('button', {
      name: 'Close navigation panel',
    }).parentElement?.previousElementSibling as HTMLElement;
    expect(resizeHandle).toBeInstanceOf(HTMLElement);

    // Act: start dragging on the resize handle then unmount before mouseup
    fireEvent.mouseDown(resizeHandle, { clientX: 360 });
    expect(document.body.style.cursor).toBe('col-resize');
    expect(document.body.style.userSelect).toBe('none');
    unmount();

    // Assert
    expect(document.body.style.cursor).toBe('');
    expect(document.body.style.userSelect).toBe('');
  });
});
