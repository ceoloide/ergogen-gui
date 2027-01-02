// @vitest-environment node
import {
  autorouteEligibility,
  computeRoutedName,
  failedRoutingNotice,
  isAutoroutable,
  mergeRoutedPcbs,
  noConnectionsNotice,
  partialRoutingNotice,
  routedFreshness,
  type RoutedEntry,
  type RoutingJob,
} from './autorouting';
import { DEFAULT_AUTOROUTING_SETTINGS } from '../../shared/lib/jlcpcbRules';
import type { Results } from '../../shared/types/results';

const KICAD8_PCB = '(kicad_pcb (version 20240108) (generator "pcbnew"))';
const KICAD5_PCB = '(kicad_pcb (version 20171130) (host pcbnew 5.1.6))';

const entry = (overrides: Partial<RoutedEntry> = {}): RoutedEntry => ({
  sourceName: 'board',
  routedName: 'board_routed',
  pcb: '(kicad_pcb routed)',
  dsn: '(pcb board.dsn)',
  ses: '(session board.ses)',
  sourcePcb: KICAD8_PCB,
  settingsKey: 'settings-1',
  status: 'complete',
  unrouted: 0,
  stoppedBy: 'converged',
  durationMs: 1200,
  ...overrides,
});

const job = (overrides: Partial<RoutingJob> = {}): RoutingJob => ({
  sourceName: 'board',
  routedName: 'board_routed',
  sourcePcb: KICAD8_PCB,
  settings: { ...DEFAULT_AUTOROUTING_SETTINGS },
  settingsKey: 'settings-1',
  state: 'queued',
  ...overrides,
});

describe('autorouteEligibility', () => {
  it('lets a KiCad 8 board route', () => {
    // Act
    const eligibility = autorouteEligibility('board', {}, KICAD8_PCB);

    // Assert
    expect(eligibility).toBe('eligible');
    expect(isAutoroutable('board', {}, KICAD8_PCB)).toBe(true);
  });

  it('accepts a quoted version and a newer KiCad version', () => {
    // Act
    const quoted = autorouteEligibility(
      'board',
      {},
      '(kicad_pcb (version "20241229"))'
    );

    // Assert
    expect(quoted).toBe('eligible');
  });

  it('marks a board older than KiCad 8 as unsupported', () => {
    // Act
    const kicad5 = autorouteEligibility('board', {}, KICAD5_PCB);
    const lastBeforeKicad8 = autorouteEligibility(
      'board',
      {},
      '(kicad_pcb (version 20240107))'
    );

    // Assert
    expect(kicad5).toBe('unsupported');
    expect(lastBeforeKicad8).toBe('unsupported');
    expect(isAutoroutable('board', {}, KICAD5_PCB)).toBe(false);
  });

  it('marks a board without a version as unsupported', () => {
    // Act
    const eligibility = autorouteEligibility('board', {}, '(kicad_pcb)');

    // Assert
    expect(eligibility).toBe('unsupported');
  });

  it('gives no button to a debug board, even a KiCad 8 one', () => {
    // Act
    const eligibility = autorouteEligibility('_board', {}, KICAD8_PCB);

    // Assert
    expect(eligibility).toBe('none');
  });

  it('gives no button to a board whose name ends with _routed', () => {
    // Act
    const eligibility = autorouteEligibility('board_routed', {}, KICAD8_PCB);

    // Assert
    expect(eligibility).toBe('none');
  });

  it('gives no button to a routed board', () => {
    // Arrange
    const routedPcbs = {
      board_routed_2: entry({ routedName: 'board_routed_2' }),
    };

    // Act
    const eligibility = autorouteEligibility(
      'board_routed_2',
      routedPcbs,
      KICAD8_PCB
    );

    // Assert
    expect(eligibility).toBe('none');
    expect(isAutoroutable('board_routed_2', routedPcbs, KICAD8_PCB)).toBe(
      false
    );
  });
});

describe('computeRoutedName', () => {
  it('names the routed board after its source', () => {
    // Act
    const name = computeRoutedName('board', ['board'], {}, {});

    // Assert
    expect(name).toBe('board_routed');
  });

  it('skips the names of generated boards, routed boards and jobs', () => {
    // Arrange
    const rawNames = ['board', 'board_routed'];
    const entries = {
      board_routed_2: entry({
        sourceName: 'other',
        routedName: 'board_routed_2',
      }),
    };
    const jobs = {
      board_routed_3: job({
        sourceName: 'third',
        routedName: 'board_routed_3',
      }),
    };

    // Act
    const name = computeRoutedName('board', rawNames, entries, jobs);

    // Assert
    expect(name).toBe('board_routed_4');
  });

  it('keeps the name of the routed board of the same source', () => {
    // Arrange
    const entries = {
      board_routed_2: entry({ routedName: 'board_routed_2' }),
    };

    // Act
    const name = computeRoutedName('board', ['board'], entries, {});

    // Assert
    expect(name).toBe('board_routed_2');
  });

  it('keeps the name of the job of the same source', () => {
    // Arrange
    const jobs = { board_routed_5: job({ routedName: 'board_routed_5' }) };

    // Act
    const name = computeRoutedName('board', ['board'], {}, jobs);

    // Assert
    expect(name).toBe('board_routed_5');
  });

  it('frees the name of a deleted routed board', () => {
    // Act
    const name = computeRoutedName('board', ['board'], {}, {});

    // Assert
    expect(name).toBe('board_routed');
  });
});

describe('mergeRoutedPcbs', () => {
  it('shows stored boards and debug files before the first generation', () => {
    // Act
    const merged = mergeRoutedPcbs(null, { board_routed: entry() });

    // Assert
    expect(merged).toEqual({
      results: {
        pcbs: { board_routed: entry().pcb },
        pcbDsns: { board: entry().dsn },
        pcbSess: { board: entry().ses },
      },
      routedExposedNames: { board_routed: 'board_routed' },
    });
    expect(mergeRoutedPcbs(null, {}).results).toBeNull();
  });

  it('returns the generated results themselves without routed boards', () => {
    // Arrange
    const rawResults: Results = { pcbs: { board: KICAD8_PCB } };

    // Act
    const merged = mergeRoutedPcbs(rawResults, {});

    // Assert
    expect(merged.results).toBe(rawResults);
    expect(merged.routedExposedNames).toEqual({});
  });

  it('puts each routed board right after its source and keeps the rest', () => {
    // Arrange
    const rawResults: Results = {
      demo: { svg: '<svg />' },
      pcbs: { first: 'first pcb', board: KICAD8_PCB, last: 'last pcb' },
    };

    // Act
    const { results, routedExposedNames } = mergeRoutedPcbs(rawResults, {
      board_routed: entry(),
    });

    // Assert
    expect(Object.keys(results?.pcbs ?? {})).toEqual([
      'first',
      'board',
      'board_routed',
      'last',
    ]);
    expect(results?.pcbs?.board_routed).toBe('(kicad_pcb routed)');
    expect(results?.demo).toEqual({ svg: '<svg />' });
    expect(routedExposedNames).toEqual({ board_routed: 'board_routed' });
    expect(rawResults.pcbs).toEqual({
      first: 'first pcb',
      board: KICAD8_PCB,
      last: 'last pcb',
    });
  });

  it('puts a routed board whose source is gone last', () => {
    // Arrange
    const rawResults: Results = { pcbs: { other: 'other pcb' } };

    // Act
    const { results } = mergeRoutedPcbs(rawResults, {
      board_routed: entry(),
    });

    // Assert
    expect(Object.keys(results?.pcbs ?? {})).toEqual(['other', 'board_routed']);
  });

  it('keeps routed boards when the generated results have no PCBs', () => {
    // Arrange
    const rawResults: Results = { points: {} };

    // Act
    const { results } = mergeRoutedPcbs(rawResults, {
      board_routed: entry(),
    });

    // Assert
    expect(results?.pcbs).toEqual({ board_routed: '(kicad_pcb routed)' });
  });

  it('shows a routed board under the next free name when a generated board takes its name', () => {
    // Arrange
    const rawResults: Results = {
      pcbs: { board: KICAD8_PCB, board_routed: 'generated pcb' },
    };

    // Act
    const { results, routedExposedNames } = mergeRoutedPcbs(rawResults, {
      board_routed: entry(),
    });

    // Assert
    expect(routedExposedNames).toEqual({ board_routed: 'board_routed_2' });
    expect(results?.pcbs?.board_routed).toBe('generated pcb');
    expect(results?.pcbs?.board_routed_2).toBe('(kicad_pcb routed)');
  });

  it('gives a renamed routed board a name that no other routed board has', () => {
    // Arrange
    const rawResults: Results = {
      pcbs: { board: KICAD8_PCB, board_routed: 'generated pcb', other: 'o' },
    };
    const routedPcbs = {
      board_routed: entry(),
      board_routed_2: entry({
        sourceName: 'other',
        routedName: 'board_routed_2',
      }),
    };

    // Act
    const { routedExposedNames } = mergeRoutedPcbs(rawResults, routedPcbs);

    // Assert
    expect(routedExposedNames).toEqual({
      board_routed: 'board_routed_3',
      board_routed_2: 'board_routed_2',
    });
  });

  it('keeps the DSN and the SES of each routed board under the name of its source', () => {
    // Arrange
    const rawResults: Results = { pcbs: { board: KICAD8_PCB } };

    // Act
    const { results } = mergeRoutedPcbs(rawResults, {
      board_routed: entry(),
    });

    // Assert
    expect(results?.pcbDsns).toEqual({ board: '(pcb board.dsn)' });
    expect(results?.pcbSess).toEqual({ board: '(session board.ses)' });
  });
});

describe('routedFreshness', () => {
  it('is fresh when the source board and the settings are unchanged', () => {
    // Act
    const freshness = routedFreshness(
      entry(),
      { board: KICAD8_PCB },
      'settings-1'
    );

    // Assert
    expect(freshness).toBe('fresh');
  });

  it('is stale when the source board changed', () => {
    // Act
    const freshness = routedFreshness(
      entry(),
      { board: `${KICAD8_PCB} ` },
      'settings-1'
    );

    // Assert
    expect(freshness).toBe('stale');
  });

  it('is stale when the settings changed', () => {
    // Act
    const freshness = routedFreshness(
      entry(),
      { board: KICAD8_PCB },
      'settings-2'
    );

    // Assert
    expect(freshness).toBe('stale');
  });

  it('is orphaned when the source board is gone', () => {
    // Act
    const withoutBoard = routedFreshness(entry(), { other: 'x' }, 'settings-1');
    const withoutPcbs = routedFreshness(entry(), undefined, 'settings-1');

    // Assert
    expect(withoutBoard).toBe('orphaned');
    expect(withoutPcbs).toBe('fresh');
    expect(routedFreshness(entry(), undefined, 'new rules')).toBe('stale');
    expect(routedFreshness(entry(), {}, 'new rules')).toBe('orphaned');
  });

  it('ignores regenerated UUIDs and timestamps but detects track changes', () => {
    const source = entry({
      sourcePcb: '(segment (end 1 2) (uuid "abcd-1234") (tstamp abcd))',
    });
    const regenerated = '(segment (end 1 2) (uuid 0123-4567) (tstamp "4567"))';
    const moved = regenerated.replace('end 1 2', 'end 2 2');

    expect(routedFreshness(source, { board: regenerated }, 'settings-1')).toBe(
      'fresh'
    );
    expect(routedFreshness(source, { board: moved }, 'settings-1')).toBe(
      'stale'
    );
  });

  it('ignores the generated title block date across midnight but detects a changed board', () => {
    const yesterday =
      '(kicad_pcb (title_block (title "Demo") (date "2026-12-21")) (segment (end 1 2)))';
    const today = yesterday.replace('2026-12-21', '2026-12-22');
    const source = entry({ sourcePcb: yesterday });

    expect(routedFreshness(source, { board: today }, 'settings-1')).toBe(
      'fresh'
    );
    expect(
      routedFreshness(
        source,
        { board: today.replace('end 1 2', 'end 2 2') },
        'settings-1'
      )
    ).toBe('stale');
    expect(
      routedFreshness(
        source,
        { board: today.replace('Demo', 'New title') },
        'settings-1'
      )
    ).toBe('stale');
  });

  it('detects changes to date text on the silkscreen', () => {
    const pcb = String.raw`(gr_text "(date \"2026-12-21\")")`;
    const source = entry({ sourcePcb: pcb });
    expect(
      routedFreshness(source, { board: pcb.replace('21', '22') }, 'settings-1')
    ).toBe('stale');
  });

  it('keeps identifier-like text in a silkscreen label significant', () => {
    const source = entry({ sourcePcb: '(gr_text "(uuid abcd)")' });
    expect(
      routedFreshness(
        source,
        { board: '(gr_text "(uuid dcba)")' },
        'settings-1'
      )
    ).toBe('stale');
  });
});

describe('routing notices', () => {
  it('says that a board has nothing left to route', () => {
    // Act
    const notice = noConnectionsNotice('board');

    // Assert
    expect(notice).toBe('board has no connections left to route.');
  });

  it('names the routed file and the connections a partial result misses', () => {
    // Act
    const many = partialRoutingNotice(
      entry({ status: 'partial', unrouted: 3, stoppedBy: 'passes' }),
      300
    );
    const one = partialRoutingNotice(
      entry({ status: 'partial', unrouted: 1, stoppedBy: 'effort' }),
      300
    );

    // Assert
    expect(many).toBe(
      'board_routed.kicad_pcb is partially routed: 3 connections are still unrouted. Finish them in KiCad.'
    );
    expect(one).toBe(
      'board_routed.kicad_pcb is partially routed: 1 connection is still unrouted. Finish it in KiCad.'
    );
  });

  it('names the time limit when the router ran out of time', () => {
    // Act
    const notice = partialRoutingNotice(
      entry({ status: 'partial', unrouted: 2, stoppedBy: 'time' }),
      60
    );

    // Assert
    expect(notice).toBe(
      'Autorouting of board stopped after 60 seconds and delivered the best partial result (2 connections are still unrouted). Finish them in KiCad.'
    );
  });

  it('gives the reason of a failure and says that the other outputs are unaffected', () => {
    // Act
    const notice = failedRoutingNotice('board', 'The board has no outline.');

    // Assert
    expect(notice).toBe(
      'Autorouting of board failed: The board has no outline. Your other outputs are unaffected.'
    );
  });

  it('suggests going online or reloading after the worker stopped', () => {
    // Act
    const offline = failedRoutingNotice(
      'board',
      'The autorouter stopped unexpectedly.',
      'offline'
    );
    const reload = failedRoutingNotice(
      'board',
      'The autorouter stopped unexpectedly.',
      'reload'
    );

    // Assert
    expect(offline).toContain(
      'You appear to be offline, and the autorouter needs a connection the first time it runs.'
    );
    expect(reload).toContain('reload the page and try again.');
    expect(reload).toMatch(/Your other outputs are unaffected\.$/);
  });
});
