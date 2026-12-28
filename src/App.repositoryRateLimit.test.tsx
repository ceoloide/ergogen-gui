import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

// src/setupTests.tsx mocks the router, and the app needs real routes.
vi.unmock('react-router-dom');

const renderApp = (url: string) => {
  window.history.replaceState({}, '', url);
  render(
    <MemoryRouter initialEntries={[url]}>
      <App />
    </MemoryRouter>
  );
};

describe('App loading a repository from a host that limits its requests', () => {
  let fetch: ReturnType<typeof vi.fn>;
  beforeEach(() => {
    localStorage.clear();
    vi.spyOn(console, 'error').mockImplementation(() => {});
    fetch = vi.fn(
      async () =>
        new Response('Too Many Requests', {
          status: 429,
          headers: { 'Retry-After': '120' },
        })
    );
    vi.stubGlobal('fetch', fetch);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    window.history.replaceState({}, '', '/');
  });

  it('tells the user which host to wait for, and how long, for a link in the address', async () => {
    // Act
    renderApp('/?codeberg=owner/keyboard');

    // Assert
    expect(
      await screen.findByText(
        'Failed to load from remote repository: Too many requests to codeberg.org. Please wait 2 minutes and try again.'
      )
    ).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('tells the user which host to wait for, and how long, for a repository on the Welcome page', async () => {
    // Arrange
    renderApp('/new');
    fireEvent.click(
      screen.getByRole('button', {
        name: 'Repository provider source: GitHub',
      })
    );
    fireEvent.click(screen.getByRole('option', { name: 'Forgejo' }));
    fireEvent.change(
      screen.getByRole('textbox', { name: 'Repository URL or path' }),
      { target: { value: 'git.example.com/owner/keyboard' } }
    );

    // Act
    fireEvent.click(
      screen.getByRole('button', { name: 'Load configuration from repository' })
    );

    // Assert
    expect(
      await screen.findByText(
        'Failed to load from Forgejo/Gitea repository: Too many requests to git.example.com. Please wait 2 minutes and try again.'
      )
    ).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledTimes(1);
  });
});
