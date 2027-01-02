// @vitest-environment node
import { assert } from 'vitest';
import * as ergogen from 'ergogen';
import {
  DEFAULT_AUTOROUTING_SETTINGS,
  type AutoroutingSettings,
} from '../utils/jlcpcbRules';
import type {
  AutorouterWorkerResponse,
  AutorouterWorkerResult,
} from './autorouter.worker.types';
import { registerCommunityFootprints } from '../features/generation/communityFootprints';

/**
 * Runs the real autorouter worker module, with the real autorouter, in the
 * test process: Node has no Web Worker, so only the transport is replaced.
 * The boards come from the prepared engine, as the app generates them.
 */

registerCommunityFootprints(ergogen);

let replies: AutorouterWorkerResponse[] = [];

beforeAll(async () => {
  vi.stubGlobal('self', {
    postMessage: (response: AutorouterWorkerResponse) => replies.push(response),
  });
  await import('./autorouter.worker');
});

afterAll(() => {
  vi.unstubAllGlobals();
});

/** Routes `pcb` through the worker's message handler and returns its replies. */
const route = async (
  pcb: string,
  settings: AutoroutingSettings = DEFAULT_AUTOROUTING_SETTINGS
): Promise<AutorouterWorkerResponse[]> => {
  replies = [];
  await self.onmessage!(
    new MessageEvent('message', {
      data: { type: 'route', id: 7, pcb, settings },
    })
  );
  return replies;
};

/** The result of the last reply, failing with the worker's error otherwise. */
const resultOf = (responses: AutorouterWorkerResponse[]) => {
  const last = responses.at(-1);
  if (last?.type !== 'success') {
    throw new Error(`Routing failed: ${JSON.stringify(last)}`);
  }
  return last.result;
};

/** The `.kicad_pcb` of a 40 mm board with `footprints`, from the engine. */
const generateBoard = async (
  footprints: Record<string, unknown>,
  template = 'kicad8'
): Promise<string> => {
  const results = await ergogen.process(
    {
      points: { zones: { matrix: {} } },
      outlines: {
        board: [{ what: 'rectangle', where: true, size: [40, 40] }],
      },
      pcbs: {
        board: {
          template,
          outlines: { edge: { outline: 'board' } },
          footprints,
        },
      },
    },
    false,
    () => undefined
  );
  const { board } = (results as { pcbs: Record<string, string> }).pcbs;
  assert(board, 'Ergogen generated no board');
  return board;
};

/** Two diodes whose `from` pads share net A: one net of two pins to route. */
const twoPinNet = {
  first: {
    what: 'ceoloide/diode_tht_sod123',
    where: true,
    params: { from: 'A', to: 'B' },
    adjust: { shift: [-8, 0] },
  },
  second: {
    what: 'ceoloide/diode_tht_sod123',
    where: true,
    params: { from: 'A', to: 'C' },
    adjust: { shift: [8, 5] },
  },
};

/** The text of `routed` without what routing inserted before the closing parenthesis. */
const expectAppendOnly = (source: string, routed: string) => {
  const close = source.lastIndexOf(')');
  expect(routed.startsWith(source.slice(0, close))).toBe(true);
  expect(routed.endsWith(source.slice(close))).toBe(true);
};

describe('autorouter worker', () => {
  it('routes a net of two pins and adds only tracks to the board', async () => {
    // Arrange
    const source = await generateBoard(twoPinNet);

    // Act
    const responses = await route(source);

    // Assert
    const result: AutorouterWorkerResult = resultOf(responses);
    expect(responses.every(({ id }) => id === 7)).toBe(true);
    expect(responses.some(({ type }) => type === 'progress')).toBe(true);
    expect(result).toMatchObject({
      status: 'complete',
      unrouted: 0,
      netsTotal: 1,
    });
    expectAppendOnly(source, result.pcb);
    expect(result.pcb.length).toBeGreaterThan(source.length);
    expect(result.pcb).toContain('(segment');
    expect(result.pcb).toContain('(version 20240108)');
    expect(result.dsn.startsWith('(pcb ')).toBe(true);
    expect(result.ses).toContain('(session ');
  }, 30_000);

  it('routes with the advanced rules laid over the settings', async () => {
    // Arrange
    const source = await generateBoard(twoPinNet);
    const settings = {
      ...DEFAULT_AUTOROUTING_SETTINGS,
      extraRulesJson: '{"allNetClasses": {"width": 250}}',
    };

    // Act
    const result = resultOf(await route(source, settings));

    // Assert
    const routing = result.pcb.slice(source.lastIndexOf(')'));
    expect(routing).toMatch(/\(segment [^\n]*\(width 0\.25\)/);
    expect(routing).not.toMatch(/\(width 0\.15\)/);
  }, 30_000);

  // The autorouter does not document what it does with nothing to route.
  // DEVELOPMENT.md records the outcome that these tests pin down.
  it('returns a board with no nets unchanged, as complete', async () => {
    // Arrange
    const source = await generateBoard({
      hole: { what: 'ceoloide/mounting_hole_npth', where: true },
    });

    // Act
    const result = resultOf(await route(source));

    // Assert
    expect(result).toMatchObject({
      status: 'complete',
      stoppedBy: 'converged',
      unrouted: 0,
      netsTotal: 0,
    });
    expect(result.pcb).toBe(source);
  }, 30_000);

  it('returns a routed board routed again unchanged, as complete', async () => {
    // Arrange
    const routed = resultOf(await route(await generateBoard(twoPinNet))).pcb;

    // Act
    const result = resultOf(await route(routed));

    // Assert
    expect(result).toMatchObject({
      status: 'complete',
      stoppedBy: 'converged',
      unrouted: 0,
      netsTotal: 0,
    });
    expect(result.pcb).toBe(routed);
  }, 30_000);

  it('reports a KiCad 5 board with the code of its unsupported version', async () => {
    // Arrange
    const source = await generateBoard(twoPinNet, 'kicad5');

    // Act
    const responses = await route(source);

    // Assert
    expect(responses).toEqual([
      {
        type: 'error',
        id: 7,
        error: {
          name: 'KicadPcbError',
          message: expect.any(String),
          code: 'kicad-version-unsupported',
        },
      },
    ]);
  }, 30_000);

  it('reports advanced rules that are not JSON before it routes', async () => {
    // Arrange
    const settings = { ...DEFAULT_AUTOROUTING_SETTINGS, extraRulesJson: '{' };

    // Act
    const responses = await route('(kicad_pcb)', settings);

    // Assert
    expect(responses).toEqual([
      {
        type: 'error',
        id: 7,
        error: {
          name: 'ExtraRulesError',
          message: expect.stringContaining('not valid JSON'),
        },
      },
    ]);
  });
});
