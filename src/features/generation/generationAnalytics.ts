import yaml from 'js-yaml';
import { getConfigs } from '../configurations';
import {
  diagnosticCatalog,
  type DiagnosticCode,
} from '../../shared/diagnostics/catalog';
import { getSetting } from '../settings';
import type { Results } from '../../shared/types/results';
import { trackEvent } from '../../shared/analytics/analytics';
import {
  analyzeConfiguration,
  type KeyboardAnalyticsPayload,
} from './configAnalyzer';
import { logger } from '../../shared/platform/logger';
import { startTimer } from '../../shared/platform/timers';
import type { ActiveGeneration } from './generationSession';

type GenerationEventName = 'generation_completed' | 'generation_failed';

type GenerationEventPayload = Record<
  string,
  string | number | boolean | undefined
>;

/** How long an event waits for the edits to settle, in milliseconds. */
const ANALYTICS_DEBOUNCE_DELAY = 5000;

/**
 * The latest generation outcome waiting out the debounce. A newer outcome
 * replaces it, so a transient syntax error is dropped once compilation
 * succeeds again. Keyboard lineage below uses its own, separate debounce.
 */
let pendingGenerationEvent: {
  name: GenerationEventName;
  payload: GenerationEventPayload;
  cancelTimer: () => void;
} | null = null;

/** The latest keyboard_generated event waiting out the debounce. */
let pendingKeyboardEvent: {
  payload: KeyboardAnalyticsPayload;
  cancelTimer: () => void;
} | null = null;

/** The `config_id` of the last keyboard_generated event of this lineage. */
let lastTrackedConfigId: string | undefined;

const cancelPendingGenerationEvent = () => {
  if (!pendingGenerationEvent) return;
  pendingGenerationEvent.cancelTimer();
  pendingGenerationEvent = null;
};

const cancelPendingKeyboardEvent = () => {
  if (!pendingKeyboardEvent) return;
  pendingKeyboardEvent.cancelTimer();
  pendingKeyboardEvent = null;
};

/**
 * Sends a pending generation outcome right away. A compilation that already
 * happened is always reported, even when the user moves on within the
 * debounce window.
 */
const flushPendingGenerationEvent = () => {
  const pendingGeneration = pendingGenerationEvent;
  if (!pendingGeneration) return;
  cancelPendingGenerationEvent();
  trackEvent(pendingGeneration.name, pendingGeneration.payload);
};

const sendKeyboardEvent = (payload: KeyboardAnalyticsPayload) => {
  cancelPendingKeyboardEvent();
  trackEvent('keyboard_generated', payload);
  lastTrackedConfigId = payload.config_id;
};

const flushPendingEvents = () => {
  flushPendingGenerationEvent();
  if (pendingKeyboardEvent) sendKeyboardEvent(pendingKeyboardEvent.payload);
};

/**
 * Starts a new lineage when the user switches, creates, duplicates or
 * deletes a config, or opens a preview. A pending keyboard_generated event
 * belongs to the old lineage and is dropped. A pending generation outcome
 * describes a compilation that already ran, so it is sent instead.
 */
export const resetLineage = () => {
  lastTrackedConfigId = undefined;
  flushPendingGenerationEvent();
  cancelPendingKeyboardEvent();
};

/**
 * Reports a generation outcome. Explicit (manual) generations and runs with
 * auto-generate off are sent immediately. Auto-generation outcomes wait for
 * edits to settle, and each new outcome replaces the pending one.
 */
const queueGenerationEvent = (
  name: GenerationEventName,
  payload: GenerationEventPayload,
  immediate: boolean
) => {
  cancelPendingGenerationEvent();
  if (immediate || !getSetting('autoGen')) {
    trackEvent(name, payload);
    return;
  }
  // No event marks the end of a series of edits, only a pause does.
  const cancelTimer = startTimer(
    ANALYTICS_DEBOUNCE_DELAY,
    flushPendingGenerationEvent
  );
  pendingGenerationEvent = { name, payload, cancelTimer };
};

/** Reports a generation that failed. */
export const reportFailed = (
  generation: ActiveGeneration,
  code: DiagnosticCode
) => {
  queueGenerationEvent(
    'generation_failed',
    {
      error_code: code,
      error_kind: diagnosticCatalog[code].kind,
      stored_configs_count: getConfigs().configs.length,
      trigger: generation.isManual ? 'manual' : 'auto',
    },
    generation.isManual
  );
};

/** Reports the outputs of a generation, and the keyboard that they describe. */
export const reportCompleted = (
  generation: ActiveGeneration,
  results: Results,
  durationMs: number
) => {
  const duration = Math.round(durationMs);
  queueGenerationEvent(
    'generation_completed',
    {
      duration_ms: duration,
      points_count: results.points ? Object.keys(results.points).length : 0,
      pcbs_count: results.pcbs ? Object.keys(results.pcbs).length : 0,
      cases_count: results.cases ? Object.keys(results.cases).length : 0,
      has_outlines: !!results.outlines,
      stored_configs_count: getConfigs().configs.length,
      trigger: generation.isManual ? 'manual' : 'auto',
    },
    generation.isManual
  );

  try {
    const payload = analyzeConfiguration(
      yaml.dump(results.canonical || {}),
      yaml.dump(results.points || {}),
      duration,
      lastTrackedConfigId
    );
    if (payload.config_id === lastTrackedConfigId) return;
    cancelPendingKeyboardEvent();
    // No event marks the end of a series of edits, only a pause does.
    const cancelTimer = startTimer(ANALYTICS_DEBOUNCE_DELAY, () =>
      sendKeyboardEvent(payload)
    );
    pendingKeyboardEvent = { payload, cancelTimer };
  } catch (err) {
    logger.error('Failed to generate keyboard configuration analytics:', err);
  }
};

const flushWhenHidden = () => {
  if (document.visibilityState === 'hidden') flushPendingEvents();
};

let stopListening: (() => void) | undefined;

/** Sends the pending events when the user hides or leaves the page. */
export const connectGenerationAnalytics = () => {
  window.addEventListener('visibilitychange', flushWhenHidden);
  window.addEventListener('pagehide', flushPendingEvents);
  stopListening = () => {
    window.removeEventListener('visibilitychange', flushWhenHidden);
    window.removeEventListener('pagehide', flushPendingEvents);
  };
};

/** Sends the pending events, and forgets the lineage. */
export const disconnectGenerationAnalytics = () => {
  stopListening?.();
  stopListening = undefined;
  flushPendingEvents();
  lastTrackedConfigId = undefined;
};
