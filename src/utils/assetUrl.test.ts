// @vitest-environment node
describe.each([
  { base: '/', expected: '/ergogen.png' },
  { base: '/ergogen-gui/', expected: '/ergogen-gui/ergogen.png' },
  { base: './', expected: './ergogen.png' },
])('assetUrl with the base $base', ({ base, expected }) => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('puts the base path before the path of the asset, without a window', async () => {
    // Arrange
    vi.resetModules();
    vi.stubEnv('BASE_URL', base);

    // Act
    const { assetUrl, BASE_PATH } = await import('./assetUrl');

    // Assert
    expect(typeof window).toBe('undefined');
    expect(BASE_PATH).toBe(base);
    expect(assetUrl('ergogen.png')).toBe(expected);
  });
});
