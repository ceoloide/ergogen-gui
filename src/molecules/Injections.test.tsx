import { fireEvent, render, screen } from '@testing-library/react';
import {
  ConfigContextProvider,
  useConfigContext,
} from '../context/ConfigContext';
import Injections from './Injections';

const ErrorMessage = () => <p role="alert">{useConfigContext()?.error}</p>;

describe('Injections', () => {
  afterEach(() => {
    vi.restoreAllMocks();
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
