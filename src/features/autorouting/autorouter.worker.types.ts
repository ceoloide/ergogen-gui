/**
 * Type definitions for messages between the autorouter worker and the main
 * thread.
 *
 * The worker routes one `.kicad_pcb` per request. It has no cancel message:
 * the main thread cancels a job by terminating the worker.
 */

import type {
  AutorouteResult,
  RouteProgress,
} from '@ceoloide/ergogen-autorouter';
import type { AutoroutingSettings } from '../../shared/lib/jlcpcbRules';

/** Asks the worker to route the board `pcb` with `settings`. */
export type AutorouterWorkerRequest = {
  type: 'route';
  id: number;
  /** The `.kicad_pcb` text of the board. */
  pcb: string;
  settings: AutoroutingSettings;
};

/** The routed board, and what the autorouter reported. */
export type AutorouterWorkerResult = {
  /** The `.kicad_pcb` text with the router's tracks and vias added. */
  pcb: string;
  /** The Specctra DSN text that the router read. */
  dsn: string;
  /** The Specctra SES text that the router wrote. */
  ses: string;
  status: AutorouteResult['status'];
  /** Connections that are still missing. */
  unrouted: number;
  stoppedBy: AutorouteResult['stoppedBy'];
  /** Nets that needed routing, from the last progress report, or 0. */
  netsTotal: number;
};

/**
 * An error, as the worker can send it: the error's `name`, its message, and
 * the code of its first error diagnostic, if it has diagnostics.
 */
export type AutorouterWorkerError = {
  name: string;
  message: string;
  code?: string;
};

export type AutorouterWorkerResponse =
  | { type: 'progress'; id: number; progress: RouteProgress }
  | { type: 'success'; id: number; result: AutorouterWorkerResult }
  | { type: 'error'; id: number; error: AutorouterWorkerError };
