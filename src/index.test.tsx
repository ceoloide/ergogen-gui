const callOrder: string[] = [];
let resolveMonaco: (monaco: unknown) => void = () => {};
let rejectMonaco: (error: unknown) => void = () => {};
const trackError = vi.hoisted(() => vi.fn());

vi.mock('./shared/analytics/analytics', () => ({
  initAnalytics: vi.fn(() => {
    callOrder.push('initAnalytics');
  }),
  trackError,
}));

vi.mock('@monaco-editor/react', () => ({
  loader: {
    config: vi.fn(),
    init: vi.fn(
      () =>
        new Promise((resolve, reject) => {
          resolveMonaco = resolve;
          rejectMonaco = reject;
        })
    ),
  },
}));

vi.mock('./features/editor/monaco', () => ({
  defineErgogenTheme: vi.fn(),
}));

vi.mock('./app/App', () => ({
  default: () => null,
}));

vi.mock('react-router-dom', async (importOriginal) => ({
  // The test setup loads the stores, and through the entry of the
  // configurations feature also SideNavigation, which styles Link.
  ...(await importOriginal<typeof import('react-router-dom')>()),
  BrowserRouter: ({ children }: { children: unknown }) => children,
}));

vi.mock('react-dom/client', () => ({
  createRoot: vi.fn(() => ({
    render: vi.fn(() => {
      callOrder.push('render');
    }),
  })),
}));

describe('application entry point', () => {
  beforeEach(() => {
    callOrder.length = 0;
    vi.resetModules();
  });

  it('initializes analytics before React renders, so the first page_view is never dropped', async () => {
    // Arrange
    document.body.innerHTML = '<div id="root"></div>';

    // Act
    await import('./index');
    expect(callOrder).toEqual(['initAnalytics']);
    resolveMonaco({});
    await vi.waitFor(() => expect(callOrder).toContain('render'));

    // Assert
    expect(callOrder).toEqual(['initAnalytics', 'render']);
  });

  it('reports a fatal error when the editor does not load, because the app cannot render', async () => {
    // Arrange
    const error = new Error('Failed to load vs/loader.js');
    await import('./index');

    // Act
    rejectMonaco(error);

    // Assert
    await vi.waitFor(() =>
      expect(trackError).toHaveBeenCalledWith(
        error,
        true,
        'unhandled_rejection'
      )
    );
    expect(callOrder).toEqual(['initAnalytics']);
  });
});
