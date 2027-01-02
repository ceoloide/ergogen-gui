/** How a notification looks and how urgent it is. */
export type NotificationSeverity = 'info' | 'warning' | 'error' | 'success';

const SEVERITIES = {
  info: 'info',
  deprecationWarning: 'warning',
  skippedWarning: 'warning',
  routingWarning: 'warning',
  error: 'error',
} as const satisfies Record<string, NotificationSeverity>;

/** What a notification is about. Each source has one banner. */
export type NotificationSource = keyof typeof SEVERITIES;

interface Notification {
  source: NotificationSource;
  severity: NotificationSeverity;
  message: string;
  /**
   * Tells the messages of one source apart, such as the board that a routing
   * message is about. A message replaces the one of its source and topic.
   */
  topic: string;
  /** Stays when a generation starts. */
  sticky: boolean;
}

export type NotificationOptions = Partial<
  Pick<Notification, 'topic' | 'sticky'>
>;

/** The messages on screen, oldest first. Each transition returns a new queue, or the same one when nothing changes. */
export type NotificationQueue = readonly Notification[];

export const EMPTY_QUEUE: NotificationQueue = [];

/** The queue without the notifications that `isRemoved` picks. */
const without = (
  queue: NotificationQueue,
  isRemoved: (notification: Notification) => boolean
): NotificationQueue =>
  queue.some(isRemoved)
    ? queue.filter((notification) => !isRemoved(notification))
    : queue;

/** Sets the message of a source and topic, or removes it with `null`. */
export const setMessage = (
  queue: NotificationQueue,
  source: NotificationSource,
  message: string | null,
  { topic = '', sticky = false }: NotificationOptions = {}
): NotificationQueue => {
  const isReplaced = (notification: Notification) =>
    notification.source === source && notification.topic === topic;
  if (!message) return without(queue, isReplaced);

  const current = queue.find(isReplaced);
  // Showing a sticky message again does not make it less sticky.
  if (current?.message === message && (current.sticky || !sticky)) {
    return queue;
  }
  const next: Notification = {
    source,
    severity: SEVERITIES[source],
    message,
    topic,
    sticky,
  };
  return current
    ? queue.map((notification) =>
        notification === current ? next : notification
      )
    : [...queue, next];
};

/** Removes every message of a source, also a sticky one. */
export const removeSource = (
  queue: NotificationQueue,
  source: NotificationSource
): NotificationQueue =>
  without(queue, (notification) => notification.source === source);

const GENERATION_SOURCES: readonly NotificationSource[] = [
  'error',
  'deprecationWarning',
  'skippedWarning',
];

/** Removes what the last generation reported, except sticky messages. */
export const removeGenerationMessages = (
  queue: NotificationQueue
): NotificationQueue =>
  without(
    queue,
    ({ source, sticky }) => !sticky && GENERATION_SOURCES.includes(source)
  );

/** The messages of a source, one per line, or null when it has none. */
export const messageOf = (
  queue: NotificationQueue,
  source: NotificationSource
): string | null =>
  queue
    .filter((notification) => notification.source === source)
    .map(({ message }) => message)
    .join('\n') || null;
