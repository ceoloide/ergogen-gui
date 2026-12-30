import { fireEvent, render, screen } from '@testing-library/react';
import { ConfigContextProvider } from '../context/ConfigContext';
import { useGenerationMessages } from '../state/generation';
import Injections from './Injections';

const ErrorMessage = () => <p role="alert">{useGenerationMessages().error}</p>;

describe('Injections', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it('lists only the libraries of damaged browser storage that have a name', () => {
    // Arrange
    localStorage.setItem(
      'ergogen:injection',
      JSON.stringify([
        null,
        ['footprint', null, 'module.exports = {}'],
        ['footprint', 'switch', 'module.exports = {}'],
      ])
    );

    // Act
    render(
      <ConfigContextProvider>
        <Injections
          setInjectionToEdit={vi.fn()}
          deleteInjection={vi.fn()}
          injectionToEdit={{ key: -1, type: '', name: '', content: '' }}
        />
      </ConfigContextProvider>
    );

    // Assert
    expect(
      screen
        .getAllByRole('link', { name: /^delete injection/ })
        .map((link) => link.getAttribute('aria-label'))
    ).toEqual(['delete injection switch']);
  });

  it.each(['Upload custom library files', 'Upload custom library folder'])(
    'shows an error when the browser cannot read a file from "%s"',
    async (label) => {
      // Arrange
      vi.spyOn(console, 'error').mockImplementation(() => {});
      const file = new File([''], 'switch.js');
      file.text = () => Promise.reject(new Error('Permission denied'));
      render(
        <ConfigContextProvider>
          <Injections
            setInjectionToEdit={vi.fn()}
            deleteInjection={vi.fn()}
            injectionToEdit={{ key: -1, type: '', name: '', content: '' }}
          />
          <ErrorMessage />
        </ConfigContextProvider>
      );

      // Act
      fireEvent.change(screen.getByLabelText(label), {
        target: { files: [file] },
      });

      // Assert
      expect(
        await screen.findByText(
          'Failed to load the custom libraries: Permission denied'
        )
      ).toBeInTheDocument();
    }
  );
});
