import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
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

describe('Welcome provider menu', () => {
  const trigger = (provider: string) =>
    screen.getByRole('button', {
      name: `Repository provider source: ${provider}`,
    });
  const option = (name: string) => screen.getByRole('option', { name });

  /** Renders the page and moves the focus to the trigger with the Tab key. */
  const tabToTrigger = async () => {
    const user = userEvent.setup();
    render(<Welcome />);
    while (document.activeElement !== trigger('GitHub')) {
      await user.tab();
      if (document.activeElement === document.body) {
        throw new Error('The Tab key does not reach the trigger');
      }
    }
    return user;
  };

  it.each(['{Enter}', ' '])(
    'chooses Codeberg with the keyboard alone, with the key "%s"',
    async (key) => {
      // Arrange
      const user = await tabToTrigger();
      expect(trigger('GitHub')).toHaveAttribute('aria-haspopup', 'listbox');
      expect(trigger('GitHub')).toHaveAttribute('aria-expanded', 'false');

      // Act
      await user.keyboard(key);

      // Assert
      expect(trigger('GitHub')).toHaveAttribute('aria-expanded', 'true');
      expect(
        screen.getByRole('listbox', { name: 'Repository provider source' })
      ).toBeInTheDocument();
      expect(option('GitHub')).toHaveFocus();
      expect(option('GitHub')).toHaveAttribute('aria-selected', 'true');
      expect(option('Codeberg')).toHaveAttribute('aria-selected', 'false');
      expect(option('Forgejo')).toHaveAttribute('aria-selected', 'false');

      // Act
      await user.keyboard('{ArrowDown}');
      expect(option('Codeberg')).toHaveFocus();
      await user.keyboard(key);

      // Assert
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
      expect(trigger('Codeberg')).toHaveFocus();
      expect(trigger('Codeberg')).toHaveAttribute('aria-expanded', 'false');
    }
  );

  it('opens with an arrow key and stops at the first and the last item', async () => {
    // Arrange
    const user = await tabToTrigger();

    // Act and assert
    await user.keyboard('{ArrowDown}');
    expect(option('GitHub')).toHaveFocus();
    await user.keyboard('{ArrowUp}');
    expect(option('GitHub')).toHaveFocus();
    await user.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}');
    expect(option('Forgejo')).toHaveFocus();
    await user.keyboard('{ArrowUp}');
    expect(option('Codeberg')).toHaveFocus();
  });

  it('closes with Escape, keeps the provider, and returns the focus', async () => {
    // Arrange
    const user = await tabToTrigger();

    // Act
    await user.keyboard('{Enter}{ArrowDown}{Escape}');

    // Assert
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(trigger('GitHub')).toHaveFocus();
  });

  // user-event leaves from the closed item, not from the trigger, so the
  // journey repository checks where a browser moves the focus.
  it('closes with Tab', async () => {
    // Arrange
    const user = await tabToTrigger();

    // Act
    await user.keyboard('{Enter}');
    await user.tab();

    // Assert
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('chooses a provider with the mouse and returns the focus', async () => {
    // Arrange
    const user = userEvent.setup();
    render(<Welcome />);

    // Act
    await user.click(trigger('GitHub'));
    await user.click(option('Forgejo'));

    // Assert
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(trigger('Forgejo')).toHaveFocus();
  });
});
