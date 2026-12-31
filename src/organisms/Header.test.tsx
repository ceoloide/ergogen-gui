import type { Mock } from 'vitest';
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Header from './Header';
import { useConfigContext } from '../context/ConfigContext';
import {
  dispatchConfigs,
  getConfigs,
  updateRealtimeConfigInput,
} from '../configs/configsStore';
import { getPanels } from '../panels/panelStore';
import { saveStoredConfigs } from '../storage/configStorage';

// Mock ConfigContext
vi.mock('../context/ConfigContext', () => ({
  useConfigContext: vi.fn(),
}));

const mockCreateZip = vi.fn().mockResolvedValue(undefined);
vi.mock('../utils/zip', () => ({
  createZip: (...args: any[]) => mockCreateZip(...args),
}));

const mockCreateShareableUri = vi.fn().mockReturnValue('https://share.link');
vi.mock('../utils/share', () => ({
  createShareableUri: (...args: any[]) => mockCreateShareableUri(...args),
}));

const mockTrackEvent = vi.fn();
vi.mock('../utils/analytics', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../utils/analytics')>()),
  trackEvent: (...args: any[]) => mockTrackEvent(...args),
  trackError: vi.fn(),
}));

const mockNavigate = vi.fn();
const mockLocation = { pathname: '/' };
vi.mock('react-router-dom', () => ({
  Link: ({ children, to, onClick, ...props }: any) => (
    <a href={to} onClick={onClick} {...props}>
      {children}
    </a>
  ),
  useNavigate: () => mockNavigate,
  useLocation: () => mockLocation,
}));

/** Stores a configuration, which the app opens. */
const saveConfig = () =>
  saveStoredConfigs({
    version: 2,
    activeConfigId: '1',
    configs: [
      {
        id: '1',
        name: 'My Awesome Board',
        config: 'points: {}',
        createdAt: '2026-01-01T00:00:00.000Z',
        updatedAt: '2026-01-01T00:00:00.000Z',
      },
    ],
  });

const openPreview = () =>
  dispatchConfigs({ type: 'loadPreview', config: 'points: {}' });

/** The name of the only saved configuration. */
const savedName = () => getConfigs().configs[0]?.name;

describe('Header', () => {
  const mockContextValue = {
    results: null,
    injectionInput: [],
    isGenerating: false,
    isJscadConverting: false,
    duplicateConfig: vi.fn(),
    deleteConfig: vi.fn(),
    savePreviewConfig: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
    saveConfig();
    (useConfigContext as Mock).mockReturnValue(mockContextValue);
    window.confirm = vi.fn().mockReturnValue(true);
  });

  afterEach(() => localStorage.clear());

  const renderComponent = () => {
    return render(<Header />);
  };

  it('renders active configuration name', () => {
    renderComponent();
    expect(screen.getByTestId('header-active-config-name')).toBeInTheDocument();
    expect(screen.getByText('My Awesome Board')).toBeInTheDocument();
    expect(screen.queryByTestId('header-shared-icon')).not.toBeInTheDocument();
  });

  it('renders Shared icon when configuration is in preview mode', () => {
    openPreview();
    renderComponent();
    expect(screen.getByTestId('header-shared-icon')).toBeInTheDocument();
  });

  it('triggers side nav toggle', () => {
    renderComponent();
    fireEvent.click(
      screen.getByRole('button', { name: 'Show navigation panel' })
    );
    expect(getPanels().showSideNav).toBe(true);

    fireEvent.click(
      screen.getByRole('button', { name: 'Hide navigation panel' })
    );
    expect(getPanels().showSideNav).toBe(false);
  });

  it('triggers inline renaming in the header', () => {
    renderComponent();
    const textNode = screen.getByText('My Awesome Board');
    fireEvent.click(textNode);

    const inputNode = screen.getByTestId('header-config-name-input');
    fireEvent.change(inputNode, { target: { value: 'New Header Name' } });
    fireEvent.keyDown(inputNode, { key: 'Enter', code: 'Enter' });

    expect(savedName()).toBe('New Header Name');
  });

  it('submits inline rename using the confirm check button', () => {
    renderComponent();
    const textNode = screen.getByText('My Awesome Board');
    fireEvent.click(textNode);

    const inputNode = screen.getByTestId('header-config-name-input');
    fireEvent.change(inputNode, { target: { value: 'Checked Rename' } });

    const confirmBtn = screen.getByTestId('header-confirm-rename-btn');
    fireEvent.click(confirmBtn);

    expect(savedName()).toBe('Checked Rename');
    expect(
      screen.queryByTestId('header-config-name-input')
    ).not.toBeInTheDocument();
  });

  it('cancels inline rename using the cancel close button', () => {
    renderComponent();
    const textNode = screen.getByText('My Awesome Board');
    fireEvent.click(textNode);

    const cancelBtn = screen.getByTestId('header-cancel-rename-btn');
    fireEvent.click(cancelBtn);

    expect(savedName()).toBe('My Awesome Board');
    expect(
      screen.queryByTestId('header-config-name-input')
    ).not.toBeInTheDocument();
  });

  it('triggers duplicate config from the header', () => {
    renderComponent();
    const dupBtn = screen.getByTestId('header-duplicate-btn');
    fireEvent.click(dupBtn);
    expect(mockContextValue.duplicateConfig).toHaveBeenCalledWith('1');
  });

  it('triggers delete config from the header with confirmation', () => {
    renderComponent();
    const deleteBtn = screen.getByTestId('header-delete-btn');
    fireEvent.click(deleteBtn);
    expect(window.confirm).toHaveBeenCalledWith(
      expect.stringContaining('My Awesome Board')
    );
    expect(mockContextValue.deleteConfig).toHaveBeenCalledWith('1');
  });

  it('triggers savePreviewConfig when clicking the save button in preview mode', () => {
    openPreview();
    renderComponent();

    const saveBtn = screen.getByTestId('header-save-preview-btn');
    fireEvent.click(saveBtn);

    expect(mockContextValue.savePreviewConfig).toHaveBeenCalled();
  });

  it('triggers download archive on click', () => {
    (useConfigContext as Mock).mockReturnValue({
      ...mockContextValue,
      results: { canonical: 'canonical_yaml' },
    });
    renderComponent();
    const downloadOutputsBtn = screen.getByTestId(
      'header-download-outputs-button'
    );
    fireEvent.click(downloadOutputsBtn);
    expect(mockCreateZip).toHaveBeenCalledWith(
      { canonical: 'canonical_yaml' },
      'points: {}',
      [],
      false,
      true
    );
    expect(mockTrackEvent).toHaveBeenCalledWith(
      'archive_single_downloaded',
      expect.objectContaining({
        source: 'header',
      })
    );
  });

  it('shows an error when the archive cannot be created', async () => {
    // Arrange
    const setError = vi.fn();
    mockCreateZip.mockRejectedValueOnce(new Error('Out of memory'));
    (useConfigContext as Mock).mockReturnValue({
      ...mockContextValue,
      results: { canonical: 'canonical_yaml' },
      setError,
    });
    renderComponent();

    // Act
    fireEvent.click(
      screen.getByRole('button', {
        name: 'Download archive of all generated files',
      })
    );

    // Assert
    await vi.waitFor(() =>
      expect(setError).toHaveBeenCalledWith(
        'Failed to create the archive: Out of memory'
      )
    );
  });

  it('triggers share dialog on click', () => {
    renderComponent();
    const shareBtn = screen.getByTestId('header-share-button');
    fireEvent.click(shareBtn);
    expect(mockTrackEvent).toHaveBeenCalledWith(
      'share_button_clicked',
      expect.objectContaining({
        source: 'header',
      })
    );
    expect(screen.getByText('Share Configuration')).toBeInTheDocument();

    const innerShareBtn = screen.getByRole('button', { name: 'Share' });
    fireEvent.click(innerShareBtn);

    expect(mockCreateShareableUri).toHaveBeenCalledWith({
      config: 'points: {}',
      injections: undefined,
    });
    expect(
      screen.getByText('Shareable Configuration Link')
    ).toBeInTheDocument();
  });

  it('prefers the text in the editor over the saved text for download archive and share', () => {
    (useConfigContext as Mock).mockReturnValue({
      ...mockContextValue,
      results: { canonical: 'canonical_yaml' },
    });
    updateRealtimeConfigInput('points: { realtime: {} }');
    renderComponent();

    fireEvent.click(screen.getByTestId('header-download-outputs-button'));
    expect(mockCreateZip).toHaveBeenCalledWith(
      { canonical: 'canonical_yaml' },
      'points: { realtime: {} }',
      [],
      false,
      true
    );

    fireEvent.click(screen.getByTestId('header-share-button'));
    fireEvent.click(screen.getByRole('button', { name: 'Share' }));
    expect(mockCreateShareableUri).toHaveBeenCalledWith({
      config: 'points: { realtime: {} }',
      injections: undefined,
    });
  });
});
