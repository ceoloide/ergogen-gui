import { fireEvent, render, screen } from '@testing-library/react';
import { getNotifications } from '../../shared/notifications/notificationStore';
import Injections from './Injections';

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
      <Injections
        setInjectionToEdit={vi.fn()}
        deleteInjection={vi.fn()}
        injectionToEdit={{ key: -1, type: '', name: '', content: '' }}
        setConfigInput={vi.fn()}
        generateNow={vi.fn()}
      />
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
        <Injections
          setInjectionToEdit={vi.fn()}
          deleteInjection={vi.fn()}
          injectionToEdit={{ key: -1, type: '', name: '', content: '' }}
          setConfigInput={vi.fn()}
          generateNow={vi.fn()}
        />
      );

      // Act
      fireEvent.change(screen.getByLabelText(label), {
        target: { files: [file] },
      });

      // Assert
      await vi.waitFor(() =>
        expect(getNotifications()).toMatchObject([
          {
            source: 'error',
            message: 'Failed to load the custom libraries: Permission denied',
          },
        ])
      );
    }
  );

  it.each([
    ['Footprints', 'Load custom footprint files', '.js'],
    ['Outlines', 'Load custom outline files', '.js,.svg'],
    ['Templates', 'Load custom template files', '.js'],
  ])(
    'opens the picker of "%s" at once, for the files of that tab',
    (tab, button, accept) => {
      // Arrange
      const opened: string[] = [];
      vi.spyOn(HTMLInputElement.prototype, 'click').mockImplementation(
        function (this: HTMLInputElement) {
          opened.push(this.accept);
        }
      );
      render(
        <Injections
          setInjectionToEdit={vi.fn()}
          deleteInjection={vi.fn()}
          injectionToEdit={{ key: -1, type: '', name: '', content: '' }}
          setConfigInput={vi.fn()}
          generateNow={vi.fn()}
        />
      );

      // Act
      fireEvent.click(screen.getByRole('button', { name: tab }));
      fireEvent.click(screen.getByRole('button', { name: button }));

      // Assert
      expect(opened).toEqual([accept]);
    }
  );
});
