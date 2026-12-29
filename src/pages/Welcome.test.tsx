import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import EmptyYAML from '../examples/empty_yaml';
import { trackError } from '../utils/analytics';
import { installedEngineVersion } from '../utils/engineRequirements';
import * as github from '../utils/github';
import Welcome from './Welcome';

const {
  createNewConfig,
  generateNow,
  setConfigInput,
  setInjectionInput,
  setError,
  clearError,
  setIsGenerating,
  setInfo,
} = vi.hoisted(() => ({
  createNewConfig: vi.fn(),
  generateNow: vi.fn(),
  setConfigInput: vi.fn(),
  setInjectionInput: vi.fn(),
  setError: vi.fn(),
  clearError: vi.fn(),
  setIsGenerating: vi.fn(),
  setInfo: vi.fn(),
}));

let mockInjections: string[][] = [];

vi.mock('../context/ConfigContext', () => ({
  useConfigContext: () => ({
    configInput: '',
    injectionInput: mockInjections,
    pruneDeletedConfigs: vi.fn(),
    createNewConfig,
    generateNow,
    setConfigInput,
    setInjectionInput,
    setError,
    clearError,
    setIsGenerating,
    setInfo,
  }),
}));

vi.mock('../utils/analytics', () => ({
  trackEvent: vi.fn(),
  trackError: vi.fn(),
  classifyFileType: vi.fn(),
}));

// The example cards are labelled cards (aria-label), not buttons, so they are
// found by their accessible name.
describe('Welcome examples', () => {
  afterEach(() => {
    vi.mocked(installedEngineVersion).mockRestore();
    vi.restoreAllMocks();
    mockInjections = [];
    createNewConfig.mockClear();
    generateNow.mockClear();
    setConfigInput.mockClear();
    setInjectionInput.mockClear();
    setError.mockClear();
    clearError.mockClear();
    setIsGenerating.mockClear();
    setInfo.mockClear();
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

  it('reports a dropped file of a type that it cannot load', () => {
    // Arrange
    render(<Welcome />);

    // Act
    fireEvent.drop(
      screen.getByRole('button', { name: 'Start with empty configuration' }),
      { dataTransfer: { files: [new File(['x'], 'board.png')] } }
    );

    // Assert
    expect(trackError).toHaveBeenCalledWith(
      'Invalid file type. Accepted formats: *.yaml, *.json, *.zip, *.ekb',
      false,
      'local_file',
      'LOCAL_FILE_LOAD_FAILED'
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
    const config = generateNow.mock.calls[0]?.[0];
    expect(createNewConfig).toHaveBeenCalledWith(config);
    expect(config).toContain('\n  engine: 4.2.1\n');
  });

  it('defers creating a config until injection conflicts resolve, leaves no orphaned config on cancel, and resets isGenerating while paused', async () => {
    // Arrange
    mockInjections = [['footprint', 'shared/switch', 'existing code']];
    vi.spyOn(github, 'fetchConfigFromUrl').mockResolvedValueOnce({
      config: 'points: { repo: {} }',
      footprints: [{ name: 'shared/switch', content: 'incoming code' }],
      outlines: [],
      templates: [],
      configPath: 'config.yaml',
    });

    render(<Welcome />);
    fireEvent.change(screen.getByLabelText('Repository URL or path'), {
      target: { value: 'owner/repo' },
    });

    // Act: trigger repository import that hits a footprint conflict
    fireEvent.click(
      screen.getByRole('button', {
        name: 'Load configuration from repository',
      })
    );

    // Assert: conflict dialog opens, config is NOT yet created, loading bar is reset
    expect(await screen.findByText('Footprint Conflict')).toBeInTheDocument();
    expect(createNewConfig).not.toHaveBeenCalled();
    expect(setIsGenerating).toHaveBeenLastCalledWith(false);

    // Act: cancel the conflict dialog
    fireEvent.click(screen.getByRole('button', { name: 'Cancel loading' }));

    // Assert: still no config created
    expect(createNewConfig).not.toHaveBeenCalled();
  });

  it('ignores a stale repository fetch that finishes after the user selects an example', async () => {
    // Arrange
    let resolveFetch!: (
      value: Awaited<ReturnType<typeof github.fetchConfigFromUrl>>
    ) => void;
    vi.spyOn(github, 'fetchConfigFromUrl').mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolveFetch = resolve;
        })
    );

    render(<Welcome />);
    fireEvent.change(screen.getByLabelText('Repository URL or path'), {
      target: { value: 'owner/slow-repo' },
    });
    fireEvent.click(
      screen.getByRole('button', {
        name: 'Load configuration from repository',
      })
    );

    // Act: user picks empty configuration while repo fetch is still in flight
    fireEvent.click(
      screen.getByRole('button', { name: 'Start with empty configuration' })
    );
    await waitFor(() => expect(createNewConfig).toHaveBeenCalledTimes(1));

    // Late repo fetch resolves
    resolveFetch({
      config: 'points: { stale_repo: {} }',
      footprints: [],
      outlines: [],
      templates: [],
      configPath: 'config.yaml',
    });
    await new Promise((resolve) => setTimeout(resolve, 0));

    // Assert: stale repo did not overwrite the user's chosen config
    expect(createNewConfig).toHaveBeenCalledTimes(1);
    expect(createNewConfig).toHaveBeenCalledWith(EmptyYAML.value);
  });

  it('resets isGenerating if Welcome unmounts while a repository import is in flight', async () => {
    // Arrange
    let resolveFetch!: (
      value: Awaited<ReturnType<typeof github.fetchConfigFromUrl>>
    ) => void;
    vi.spyOn(github, 'fetchConfigFromUrl').mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolveFetch = resolve;
        })
    );

    const view = render(<Welcome />);
    fireEvent.change(screen.getByLabelText('Repository URL or path'), {
      target: { value: 'owner/in-flight-repo' },
    });
    fireEvent.click(
      screen.getByRole('button', {
        name: 'Load configuration from repository',
      })
    );
    expect(setIsGenerating).toHaveBeenLastCalledWith(true);

    // Act: user navigates away from /new before the fetch settles
    view.unmount();

    // Assert: global loading bar is cleared immediately on unmount
    expect(setIsGenerating).toHaveBeenLastCalledWith(false);

    // Late fetch settling after unmount does not create a config
    resolveFetch({
      config: 'points: { late: {} }',
      footprints: [],
      outlines: [],
      templates: [],
      configPath: 'config.yaml',
    });
    await Promise.resolve();
    expect(createNewConfig).not.toHaveBeenCalled();
  });

  it('dismisses an open conflict dialog cleanly when the user starts a newer selection', async () => {
    // Arrange
    mockInjections = [['footprint', 'shared/switch', 'existing code']];
    vi.spyOn(github, 'fetchConfigFromUrl').mockResolvedValueOnce({
      config: 'points: { repo: {} }',
      footprints: [{ name: 'shared/switch', content: 'incoming code' }],
      outlines: [],
      templates: [],
      configPath: 'config.yaml',
    });

    render(<Welcome />);
    fireEvent.change(screen.getByLabelText('Repository URL or path'), {
      target: { value: 'owner/conflicting-repo' },
    });
    fireEvent.click(
      screen.getByRole('button', {
        name: 'Load configuration from repository',
      })
    );
    expect(await screen.findByText('Footprint Conflict')).toBeInTheDocument();

    // Act: user triggers a newer selection while the conflict dialog is open
    fireEvent.click(
      screen.getByRole('button', { name: 'Start with empty configuration' })
    );

    // Assert: conflict dialog is dismissed silently and the new config is created
    await waitFor(() =>
      expect(screen.queryByText('Footprint Conflict')).not.toBeInTheDocument()
    );
    expect(createNewConfig).toHaveBeenCalledWith(EmptyYAML.value);
    expect(setError).not.toHaveBeenCalledWith('Loading cancelled by user');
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
