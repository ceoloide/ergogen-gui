// @vitest-environment node
import type { RouteProgress } from '@ceoloide/ergogen-autorouter';
import type { RoutedEntry } from './autorouting';
import {
  DEFAULT_AUTOROUTING_SETTINGS,
  serializeAutoroutingSettings,
} from '../../shared/lib/jlcpcbRules';
import {
  initialRoutingState,
  nextJob,
  routingReducer,
  type RoutingAction,
  type RoutingState,
} from './routingReducer';

const BOARD = '(kicad_pcb (version 20240108) (net 1 "GND"))';
const OTHER_BOARD = '(kicad_pcb (version 20240108) (net 1 "ROW"))';
const KICAD5_BOARD = '(kicad_pcb (version 20171130))';
const rawPcbs = { board: BOARD, other: OTHER_BOARD, third: BOARD };
const settings = { ...DEFAULT_AUTOROUTING_SETTINGS };

/** Freezes the state, so that an action that writes to it throws. */
const freeze = <T extends object>(value: T): T => {
  for (const child of Object.values(value)) {
    if (typeof child === 'object' && child !== null) freeze(child);
  }
  return Object.freeze(value);
};

const apply = (state: RoutingState, ...actions: RoutingAction[]) =>
  actions.reduce(
    (current, action) => freeze(routingReducer(current, action)),
    freeze(state)
  );

const enqueue = (sourceName: string, pcbs = rawPcbs): RoutingAction => ({
  type: 'enqueue',
  sourceName,
  rawPcbs: pcbs,
  settings,
});

const start = (routedName: string): RoutingAction => ({
  type: 'start',
  routedName,
});

const entry = (
  sourceName: string,
  overrides: Partial<RoutedEntry> = {}
): RoutedEntry => ({
  sourceName,
  routedName: `${sourceName}_routed`,
  pcb: `tracks of ${sourceName}`,
  dsn: 'dsn',
  ses: 'ses',
  sourcePcb: BOARD,
  settingsKey: serializeAutoroutingSettings(settings),
  status: 'complete',
  unrouted: 0,
  stoppedBy: 'converged',
  durationMs: 10,
  ...overrides,
});

const complete = (routed: RoutedEntry, epoch = 0): RoutingAction => ({
  type: 'complete',
  epoch,
  entry: routed,
});

const PROGRESS: RouteProgress = {
  phase: 'route',
  pass: 2,
  conflicts: 3,
  netsRouted: 4,
  netsTotal: 5,
  expansions: 6,
};

const progress = (
  change: Partial<RouteProgress> = {},
  epoch = 0
): RoutingAction => ({
  type: 'progress',
  epoch,
  routedName: 'board_routed',
  progress: { ...PROGRESS, ...change },
});

const fail: RoutingAction = {
  type: 'fail',
  epoch: 0,
  routedName: 'board_routed',
};
const cancel = (routedName: string): RoutingAction => ({
  type: 'cancel',
  routedName,
});
const remove = (routedName: string): RoutingAction => ({
  type: 'delete',
  routedName,
});

const queued = apply(initialRoutingState, enqueue('board'), enqueue('other'));
const routing = apply(queued, start('board_routed'));
const routed = apply(routing, complete(entry('board')));

/** The late reports of a job, none of which may change the state. */
const REPORTS: [string, RoutingAction][] = [
  ['progress', progress()],
  ['complete', complete(entry('board'))],
  ['fail', fail],
];

it('starts empty, with only the state that is not kept elsewhere', () => {
  expect(initialRoutingState).toEqual({
    routedPcbs: {},
    routingJobs: {},
    queue: [],
    epoch: 0,
  });
});

describe('enqueue', () => {
  it('queues a board with the text and the settings of that moment', () => {
    expect(apply(initialRoutingState, enqueue('board'))).toEqual({
      ...initialRoutingState,
      routingJobs: {
        board_routed: {
          sourceName: 'board',
          routedName: 'board_routed',
          sourcePcb: BOARD,
          settings,
          settingsKey: serializeAutoroutingSettings(settings),
          state: 'queued',
        },
      },
      queue: ['board_routed'],
    });
  });

  it.each([
    ['queued', queued],
    ['routing', routing],
  ])('ignores a board that is already %s', (_name, state) => {
    expect(apply(state, enqueue('board'))).toBe(state);
  });

  it.each([
    ['is missing', 'missing', rawPcbs],
    ['is only a name that objects inherit', 'toString', rawPcbs],
    ['is a debug board', '_debug', { _debug: BOARD }],
    ['is older than KiCad 8', 'board', { board: KICAD5_BOARD }],
    ['is a routed board', 'board_routed', { board_routed: BOARD }],
  ])('ignores a board that %s', (_name, sourceName, pcbs) => {
    const action = {
      type: 'enqueue',
      sourceName,
      rawPcbs: pcbs as Record<string, string>,
      settings,
    } as const;
    expect(apply(initialRoutingState, action)).toBe(initialRoutingState);
  });

  it('avoids the name of a generated board', () => {
    const { queue } = apply(initialRoutingState, {
      type: 'enqueue',
      sourceName: 'board',
      rawPcbs: { board: BOARD, board_routed: BOARD },
      settings,
    });
    expect(queue).toEqual(['board_routed_2']);
  });

  it('keeps the name and the routed board of a board that routes again', () => {
    const older = entry('board', { routedName: 'board_routed_2' });
    const state = apply(
      { ...initialRoutingState, routedPcbs: { board_routed_2: older } },
      enqueue('board')
    );
    expect(state.queue).toEqual(['board_routed_2']);
    expect(state.routedPcbs).toEqual({ board_routed_2: older });
  });
});

describe('the queue', () => {
  it('has no next job when it is empty', () => {
    expect(nextJob(initialRoutingState)).toBeUndefined();
  });

  it('routes one board at a time, first in, first out', () => {
    let state = apply(queued, enqueue('third'));
    const order: string[] = [];
    for (let job = nextJob(state); job; job = nextJob(state)) {
      order.push(job.sourceName);
      state = apply(state, start(job.routedName));
      expect(state.routingJobs[job.routedName]?.state).toBe('routing');
      expect(state.queue).not.toContain(job.routedName);
      expect(nextJob(state)).toBeUndefined();
      state = apply(state, complete(entry(job.sourceName)));
    }
    expect(order).toEqual(['board', 'other', 'third']);
    expect(state.routingJobs).toEqual({});
    expect(Object.keys(state.routedPcbs)).toEqual([
      'board_routed',
      'other_routed',
      'third_routed',
    ]);
  });

  it.each([
    ['a job that is not first', queued, 'other_routed'],
    ['a second job while one routes', routing, 'other_routed'],
    ['the running job again', routing, 'board_routed'],
    ['a job that does not exist', initialRoutingState, 'board_routed'],
  ])('does not start %s', (_name, state, routedName) => {
    expect(apply(state, start(routedName))).toBe(state);
  });
});

describe('progress', () => {
  it('keeps the fields that the label shows', () => {
    const { expansions: _hidden, ...shown } = PROGRESS;
    expect(apply(routing, progress()).routingJobs).toEqual({
      ...routing.routingJobs,
      board_routed: { ...routing.routingJobs.board_routed, ...shown },
    });
  });

  it('changes nothing when only the count of expanded nodes grew', () => {
    const state = apply(routing, progress());
    expect(apply(state, progress({ expansions: 99 }))).toBe(state);
  });

  it.each([
    { phase: 'finalize' },
    { pass: 9 },
    { conflicts: 9 },
    { netsRouted: 9 },
    { netsTotal: 9 },
  ] satisfies Partial<RouteProgress>[])('follows a change of %o', (change) => {
    const state = apply(routing, progress(), progress(change));
    expect(state.routingJobs.board_routed).toMatchObject(change);
  });
});

describe('complete', () => {
  it.each([
    ['complete', entry('board')],
    [
      'partial',
      entry('board', { status: 'partial', unrouted: 2, stoppedBy: 'time' }),
    ],
  ])('replaces the job by its %s board', (_name, result) => {
    expect(apply(routing, complete(result))).toEqual({
      ...initialRoutingState,
      routedPcbs: { board_routed: result },
      routingJobs: { other_routed: queued.routingJobs.other_routed },
      queue: ['other_routed'],
    });
  });

  it('replaces an older board of the same source, also under another name', () => {
    const other = entry('other');
    const state = apply(
      routing,
      {
        type: 'hydrate',
        epoch: 0,
        before: routing.routedPcbs,
        entries: {
          board_routed_2: entry('board', { routedName: 'board_routed_2' }),
          other_routed: other,
        },
      },
      complete(entry('board', { pcb: 'new tracks' }))
    );
    expect(state.routedPcbs).toEqual({
      other_routed: other,
      board_routed: entry('board', { pcb: 'new tracks' }),
    });
  });
});

describe('fail', () => {
  it('ends the job, and keeps the earlier routed board and the queue', () => {
    const again = apply(
      routed,
      cancel('other_routed'),
      enqueue('board'),
      start('board_routed'),
      enqueue('other')
    );
    expect(apply(again, fail)).toEqual({
      ...initialRoutingState,
      routedPcbs: routed.routedPcbs,
      routingJobs: { other_routed: queued.routingJobs.other_routed },
      queue: ['other_routed'],
    });
  });
});

describe('cancel', () => {
  it('takes a queued job out of the queue', () => {
    const state = apply(queued, cancel('board_routed'));
    expect(state).toEqual({
      ...initialRoutingState,
      routingJobs: { other_routed: queued.routingJobs.other_routed },
      queue: ['other_routed'],
    });
  });

  it('ends the running job, keeps its earlier board, and lets the next start', () => {
    const again = apply(
      routed,
      cancel('other_routed'),
      enqueue('board'),
      enqueue('other'),
      start('board_routed')
    );
    const state = apply(again, cancel('board_routed'));
    expect(state.routedPcbs).toEqual(routed.routedPcbs);
    expect(nextJob(state)?.sourceName).toBe('other');
  });

  it.each(['missing', 'toString'])('ignores the job name %s', (name) => {
    expect(apply(queued, cancel(name))).toBe(queued);
  });
});

describe('delete', () => {
  it('removes a routed board and leaves the jobs', () => {
    expect(apply(routed, remove('board_routed'))).toEqual({
      ...routed,
      routedPcbs: {},
    });
  });

  it.each(['missing', 'toString'])('ignores the board name %s', (name) => {
    expect(apply(routed, remove(name))).toBe(routed);
  });
});

describe('hydrate', () => {
  const stored = { stored_routed: entry('stored') };
  const hydrate = (
    began: RoutingState,
    entries: Record<string, RoutedEntry> = stored
  ): RoutingAction => ({
    type: 'hydrate',
    epoch: began.epoch,
    before: began.routedPcbs,
    entries,
  });

  it('takes the stored boards and keeps a job that began during the read', () => {
    const state = apply(
      initialRoutingState,
      enqueue('board'),
      hydrate(initialRoutingState)
    );
    expect(state.routedPcbs).toEqual(stored);
    expect(state.queue).toEqual(['board_routed']);
  });

  it('changes nothing when storage has no boards', () => {
    expect(apply(routing, hydrate(routing, {}))).toBe(routing);
  });

  it('never replaces boards that the state already had', () => {
    expect(apply(routed, hydrate(routed))).toBe(routed);
  });

  it('drops a read that a routed board overtook', () => {
    expect(apply(routed, hydrate(routing))).toBe(routed);
  });

  it('does not bring back a board that was deleted during the read', () => {
    const state = apply(routed, remove('board_routed'));
    expect(apply(state, hydrate(routing))).toBe(state);
  });

  it('drops a read from before a reset', () => {
    const state = apply(initialRoutingState, { type: 'reset' });
    expect(apply(state, hydrate(initialRoutingState))).toBe(state);
  });
});

describe('reset', () => {
  it('forgets the boards, the jobs, and the queue, and begins an epoch', () => {
    const state = apply(
      routed,
      start('other_routed'),
      enqueue('third'),
      { type: 'reset' },
      { type: 'reset' }
    );
    expect(state).toEqual({ ...initialRoutingState, epoch: 2 });
  });
});

describe.each(REPORTS)('a late %s report', (_name, report) => {
  it.each<[string, RoutingState]>([
    ['the job ended', routed],
    ['the job was cancelled', apply(routing, cancel('board_routed'))],
    [
      'the job was cancelled and queued again',
      apply(routing, cancel('board_routed'), enqueue('board')),
    ],
    [
      'the same board routes again after a reset',
      apply(
        routing,
        { type: 'reset' },
        enqueue('board'),
        start('board_routed')
      ),
    ],
  ])('changes nothing after %s', (_when, state) => {
    expect(apply(state, report)).toBe(state);
  });
});
