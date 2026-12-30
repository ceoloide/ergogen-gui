// @vitest-environment node
import { messageOf, type NotificationSource } from './notificationQueue';
import {
  clearGenerationNotifications,
  dismiss,
  getNotifications,
  notify,
  resetNotifications,
  subscribeToNotifications,
} from './notificationStore';

const shown = (source: NotificationSource) =>
  messageOf(getNotifications(), source);

describe('notification queue', () => {
  beforeEach(resetNotifications);

  it.each([
    ['info', 'info'],
    ['deprecationWarning', 'warning'],
    ['skippedWarning', 'warning'],
    ['routingWarning', 'warning'],
    ['error', 'error'],
  ] as const)(
    'shows the latest message of %s as %s until it is dismissed',
    (source, severity) => {
      // Arrange
      const other = source === 'info' ? 'error' : 'info';
      notify(other, 'other');

      // Act
      notify(source, 'first');
      notify(source, 'second');
      const queued = getNotifications().filter(
        (notification) => notification.source === source
      );
      dismiss(source);

      // Assert
      expect(queued).toEqual([
        expect.objectContaining({ severity, message: 'second' }),
      ]);
      expect(shown(source)).toBeNull();
      expect(shown(other)).toBe('other');
    }
  );

  it('keeps one message for each topic of a source, and dismisses them together', () => {
    // Arrange
    notify('routingWarning', 'left failed', { topic: 'left' });
    notify('routingWarning', 'right failed', { topic: 'right' });

    // Act
    notify('routingWarning', 'left is partial', { topic: 'left' });
    const both = shown('routingWarning');
    notify('routingWarning', null, { topic: 'left' });
    const right = shown('routingWarning');
    dismiss('routingWarning');

    // Assert
    expect(both).toBe('left is partial\nright failed');
    expect(right).toBe('right failed');
    expect(getNotifications()).toEqual([]);
  });

  it('removes the messages of the last generation, and keeps the others', () => {
    // Arrange
    notify('info', 'info');
    notify('deprecationWarning', 'deprecated');
    notify('deprecationWarning', 'engine warning', { topic: 'engine' });
    notify('skippedWarning', 'skipped');
    notify('routingWarning', 'routing', { topic: 'board' });
    notify('error', 'failed');

    // Act
    clearGenerationNotifications();

    // Assert
    expect(getNotifications().map(({ message }) => message)).toEqual([
      'info',
      'routing',
    ]);
  });

  it('keeps a sticky error through generations until the user dismisses it', () => {
    // Arrange
    notify('error', 'bad address', { sticky: true });

    // Act
    clearGenerationNotifications();
    notify('error', 'bad address');
    clearGenerationNotifications();
    const afterGenerations = shown('error');
    dismiss('error');

    // Assert
    expect(afterGenerations).toBe('bad address');
    expect(shown('error')).toBeNull();
  });

  it('does not bring back a sticky error that a later error replaced', () => {
    // Arrange
    notify('error', 'bad address', { sticky: true });
    notify('error', 'generation failed');

    // Act
    clearGenerationNotifications();

    // Assert
    expect(getNotifications()).toEqual([]);
  });

  it('keeps its snapshot and calls no listener when nothing changes', () => {
    // Arrange
    notify('error', 'failed');
    const snapshot = getNotifications();
    const listener = vi.fn();
    const unsubscribe = subscribeToNotifications(listener);

    // Act
    notify('error', 'failed');
    notify('info', null);
    dismiss('routingWarning');
    const unchanged = getNotifications();
    const callsWithoutChange = listener.mock.calls.length;
    resetNotifications();
    unsubscribe();
    notify('info', 'later');

    // Assert
    expect(unchanged).toBe(snapshot);
    expect(callsWithoutChange).toBe(0);
    expect(listener).toHaveBeenCalledTimes(1);
  });
});
