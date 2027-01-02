import {
  EMPTY_QUEUE,
  removeGenerationMessages,
  removeSource,
  setMessage,
  type NotificationOptions,
  type NotificationQueue,
  type NotificationSource,
} from './notificationQueue';

let queue = EMPTY_QUEUE;
const listeners = new Set<() => void>();

const update = (next: NotificationQueue) => {
  if (next === queue) return;
  queue = next;
  for (const listener of listeners) listener();
};

/** The current queue: the same array until a notification changes. */
export const getNotifications = () => queue;

/** Calls `listener` after each change until the returned function is called. */
export const subscribeToNotifications = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

/**
 * Shows a message to the user in the banner of its source, or removes it with
 * `null`. It replaces the earlier message of the same source and topic.
 */
export const notify = (
  source: NotificationSource,
  message: string | null,
  options?: NotificationOptions
) => update(setMessage(queue, source, message, options));

/** Shows an error to the user, or removes the one on screen with `null`. */
export const showError = (message: string | null) => notify('error', message);

/** Closes the banner of a source. */
export const dismiss = (source: NotificationSource) =>
  update(removeSource(queue, source));

/** Removes what the last generation reported, before the next one starts. */
export const clearGenerationNotifications = () =>
  update(removeGenerationMessages(queue));

/** Removes every notification. */
export const resetNotifications = () => update(EMPTY_QUEUE);
