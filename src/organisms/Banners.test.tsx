import { act, fireEvent, render, screen } from '@testing-library/react';
import Banners from './Banners';
import {
  getNotifications,
  notify,
  resetNotifications,
} from '../notifications/notificationStore';

describe('Banners', () => {
  beforeEach(resetNotifications);

  it('renders no banner without notifications', () => {
    // Act
    render(<Banners />);

    // Assert
    expect(screen.getByTestId('banners-container')).toBeEmptyDOMElement();
  });

  it.each([
    ['info', 'info-banner', 'Close info message'],
    ['deprecationWarning', 'warning-banner', 'Close warning message'],
    [
      'skippedWarning',
      'skipped-injections-banner',
      'Close feature warning message',
    ],
    ['error', 'error-banner', 'Close error message'],
  ] as const)(
    'shows the message of %s until the user closes it',
    (source, testId, closeLabel) => {
      // Arrange
      render(<Banners />);

      // Act
      act(() => notify(source, 'A message'));
      const text = screen.getByTestId(testId).textContent;
      fireEvent.click(screen.getByRole('button', { name: closeLabel }));

      // Assert
      expect(text).toContain('A message');
      expect(screen.queryByText('A message')).not.toBeInTheDocument();
      expect(getNotifications()).toEqual([]);
    }
  );

  it('stacks the banners in a fixed order, whichever message came first', () => {
    // Arrange
    notify('error', 'error');
    notify('routingWarning', 'routing', { topic: 'board' });
    notify('skippedWarning', 'skipped');
    notify('deprecationWarning', 'deprecated');
    notify('info', 'info');

    // Act
    render(<Banners />);

    // Assert
    expect(
      screen.getAllByRole('button').map((button) => button.ariaLabel)
    ).toEqual([
      'Close info message',
      'Close warning message',
      'Close feature warning message',
      'Close autorouting message',
      'Close error message',
    ]);
  });

  it('shows routing messages as a warning, one per line, which the user can close', () => {
    // Arrange
    notify('routingWarning', 'board has no connections left to route.', {
      topic: 'board',
    });
    notify(
      'routingWarning',
      'Autorouting of other failed: no outline. Your other outputs are unaffected.',
      { topic: 'other' }
    );
    render(<Banners />);
    const banner = screen.getByRole('status');
    const text = screen.getByText(/board has no connections left to route/);

    // Assert
    expect(text.textContent).toBe(
      'board has no connections left to route.\nAutorouting of other failed: no outline. Your other outputs are unaffected.'
    );
    expect(text).toHaveStyle({ whiteSpace: 'pre-line' });
    expect(
      screen.queryByRole('button', { name: 'Close error message' })
    ).not.toBeInTheDocument();

    // Act
    fireEvent.click(
      screen.getByRole('button', { name: 'Close autorouting message' })
    );

    // Assert
    expect(banner).not.toBeInTheDocument();
    expect(getNotifications()).toEqual([]);
  });
});
