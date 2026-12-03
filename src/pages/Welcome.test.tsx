import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import EmptyYAML from '../examples/empty_yaml';
import { installedEngineVersion } from '../utils/engineRequirements';
import Welcome from './Welcome';

const { createNewConfig, generateNow } = vi.hoisted(() => ({
  createNewConfig: vi.fn(),
  generateNow: vi.fn(),
}));

vi.mock('../context/ConfigContext', () => ({
  useConfigContext: () => ({
    configInput: '',
    injectionInput: [],
    pruneDeletedConfigs: vi.fn(),
    createNewConfig,
    generateNow,
    setConfigInput: vi.fn(),
    setInjectionInput: vi.fn(),
    setError: vi.fn(),
  }),
}));

vi.mock('../utils/analytics', () => ({
  trackEvent: vi.fn(),
  classifyFileType: vi.fn(),
}));

// The example cards are labelled cards (aria-label), not buttons, so they are
// found by their accessible name.
describe('Welcome examples', () => {
  afterEach(() => {
    vi.mocked(installedEngineVersion).mockRestore();
    createNewConfig.mockClear();
    generateNow.mockClear();
  });

  it('offers every example on the canonical engine', () => {
    // Act
    render(<Welcome />);

    // Assert
    expect(screen.getByLabelText('Load Willy 50 example')).toBeInTheDocument();
    expect(screen.getByLabelText('Load Briefs 56 example')).toBeInTheDocument();
  });

  it('shows no example section on an engine that meets no example', () => {
    // Arrange
    vi.mocked(installedEngineVersion).mockReturnValue('4.2.1');

    // Act
    render(<Welcome />);

    // Assert
    expect(
      screen.queryByLabelText(/^Load .+ example$/)
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: 'Or start from an example' })
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Start with empty configuration' })
    ).toBeInTheDocument();
  });

  it('starts the empty configuration on the canonical engine', async () => {
    // Act
    render(<Welcome />);
    fireEvent.click(
      screen.getByRole('button', { name: 'Start with empty configuration' })
    );

    // Assert
    await waitFor(() =>
      expect(createNewConfig).toHaveBeenCalledWith(EmptyYAML.value)
    );
  });

  it('starts an empty configuration that an older engine accepts', async () => {
    // Arrange
    vi.mocked(installedEngineVersion).mockReturnValue('4.2.1');

    // Act
    render(<Welcome />);
    fireEvent.click(
      screen.getByRole('button', { name: 'Start with empty configuration' })
    );

    // Assert
    await waitFor(() => expect(generateNow).toHaveBeenCalledTimes(1));
    const [config] = generateNow.mock.calls[0];
    expect(createNewConfig).toHaveBeenCalledWith(config);
    expect(config).toContain('\n  engine: 4.2.1\n');
  });
});
