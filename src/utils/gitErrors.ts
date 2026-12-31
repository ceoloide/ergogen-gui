export class RateLimitError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'RateLimitError';
  }
}

// An HTTP date in the form that RFC 9110 requires of a sender, such as
// `Wed, 21 Oct 2015 07:28:00 GMT`.
const HTTP_DATE =
  /^[A-Z][a-z]{2}, \d{2} [A-Z][a-z]{2} \d{4} \d{2}:\d{2}:\d{2} GMT$/;

/**
 * The seconds that a Retry-After header asks the client to wait. The header
 * holds a number of seconds or an HTTP date. Returns null for any other
 * value, for a wait that is over, and for no header, which is also what a
 * page sees when the host does not expose the header to other origins.
 */
const retryAfterSeconds = (header: string | null): number | null => {
  const value = header?.trim() ?? '';
  let seconds: number;
  if (/^\d+$/.test(value)) {
    seconds = Number(value);
  } else if (HTTP_DATE.test(value)) {
    seconds = Math.ceil((Date.parse(value) - Date.now()) / 1000);
  } else {
    return null;
  }
  return seconds > 0 ? seconds : null;
};

/** A wait in seconds, as whole seconds, minutes, or hours, rounded up. */
const formatWait = (seconds: number): string => {
  const [count, unit] =
    seconds < 60
      ? [seconds, 'second']
      : seconds < 3600
        ? [Math.ceil(seconds / 60), 'minute']
        : [Math.ceil(seconds / 3600), 'hour'];
  return `${count} ${unit}${count === 1 ? '' : 's'}`;
};

/**
 * The message of an answer of HTTP 429 (Too Many Requests) from `host`. It
 * names the host and, when the answer has a Retry-After header that the page
 * can read, the wait that the header asks for.
 */
export const tooManyRequestsMessage = (
  host: string,
  response: Response
): string => {
  const seconds = retryAfterSeconds(response.headers.get('Retry-After'));
  const wait = seconds === null ? '' : ` ${formatWait(seconds)}`;
  return `Too many requests to ${host}. Please wait${wait} and try again.`;
};

/**
 * A host answered a listing with 404, because the folder or the branch does
 * not exist.
 */
export class NotFoundError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'NotFoundError';
  }
}
