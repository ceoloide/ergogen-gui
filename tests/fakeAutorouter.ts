import { assert, vi } from 'vitest';
import type { createAutorouter } from '../src/features/autorouting/autorouter';

type Autorouter = ReturnType<typeof createAutorouter>;
type RouteOptions = Parameters<Autorouter['routePcb']>[1];
type RoutedPcb = Awaited<ReturnType<Autorouter['routePcb']>>;
type RouteCall = {
  pcb: string;
  options: RouteOptions;
  resolve: (result: RoutedPcb) => void;
  reject: (error: unknown) => void;
};

export const BOARD = '(kicad_pcb (version 20240108) (net 1 "GND"))';
export const OTHER_BOARD = '(kicad_pcb (version 20240108) (net 1 "ROW"))';

/** What the router answers for a board that it routed in full. */
export const routed = (overrides: Partial<RoutedPcb> = {}): RoutedPcb => ({
  pcb: '(kicad_pcb (version 20240108) (segment))',
  dsn: '(pcb board.dsn)',
  ses: '(session board.ses)',
  status: 'complete',
  unrouted: 0,
  stoppedBy: 'converged',
  netsTotal: 2,
  durationMs: 1234.4,
  ...overrides,
});

/** An autorouter whose jobs settle when the test says so. */
export const createFakeAutorouter = () => {
  const calls: RouteCall[] = [];
  const routePcb = (pcb: string, options: RouteOptions) =>
    new Promise<RoutedPcb>((resolve, reject) => {
      options.signal?.addEventListener('abort', () =>
        reject(options.signal?.reason)
      );
      calls.push({ pcb, options, resolve, reject });
    });
  const factory = vi.fn((): Autorouter => ({ routePcb, dispose: vi.fn() }));
  const callAt = (index: number): RouteCall => {
    const call = calls[index];
    assert(call, `The autorouter got no call ${index}`);
    return call;
  };
  return { calls, callAt, factory };
};
