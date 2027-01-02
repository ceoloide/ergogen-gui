/**
 * Writes src/shared/analytics/events.ts from the `events` catalog of
 * ga-config.mjs:
 *
 *   node scripts/ga/generate-event-types.mjs
 *
 * ga-config.test.mjs fails when the file differs from the catalog.
 */
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { gaConfig } from './ga-config.mjs';

export const EVENT_TYPES_FILE = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../../src/shared/analytics/events.ts'
);

/**
 * Renders the module, in the format that Prettier checks. Custom metrics hold
 * numbers, and every other parameter holds text or a flag. Each parameter is
 * optional, because some call sites of an event leave some out.
 *
 * @param {Pick<typeof gaConfig, 'events' | 'customMetrics'>} config
 * @returns {string}
 */
export const renderEventTypes = ({ events, customMetrics }) => {
  const metrics = new Set(customMetrics.map((m) => m.parameterName));
  const payload = (parameters) =>
    parameters.length === 0
      ? 'Record<string, never>'
      : `{\n${parameters
          .map((name) => {
            const type = metrics.has(name) ? 'number' : 'string | boolean';
            return `    ${name}?: ${type} | undefined;\n`;
          })
          .join('')}  }`;

  return `// Generated from scripts/ga/ga-config.mjs by scripts/ga/generate-event-types.mjs.
// Do not edit it by hand.

/** The parameters that each analytics event can send. */
export interface AnalyticsEventPayloads {
${Object.entries(events)
  .map(([name, parameters]) => `  ${name}: ${payload(parameters)};\n`)
  .join('')}}

export type AnalyticsEventName = keyof AnalyticsEventPayloads;
`;
};

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  writeFileSync(EVENT_TYPES_FILE, renderEventTypes(gaConfig));
}
