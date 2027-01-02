// @vitest-environment node
import { previewKind, resolvePreview } from './preview';
import { Results } from '../../shared/types/results';

describe('resolvePreview', () => {
  it('resolves svg and kicad_pcb strings directly', () => {
    const results: Results = {
      demo: { svg: '<svg>demo</svg>' },
      pcbs: { board: '(kicad_pcb)' },
    };

    expect(resolvePreview(results, 'demo.svg', 'svg')).toEqual({
      key: 'demo.svg',
      extension: 'svg',
      content: '<svg>demo</svg>',
    });
    expect(resolvePreview(results, 'pcbs.board', 'kicad_pcb')).toEqual({
      key: 'pcbs.board',
      extension: 'kicad_pcb',
      content: '(kicad_pcb)',
    });
  });

  it('resolves stl string and binary buffers, jscad code, yaml objects, and txt config', () => {
    const stlBytes = new Uint8Array([1, 2, 3]);
    const stlBuffer = new ArrayBuffer(4);
    const results: Results = {
      points: { p1: { x: 1, y: 2 } },
      cases: {
        left: { jscad: 'function main() {}', stl: stlBytes },
        right: { stl: stlBuffer },
      },
    };

    expect(resolvePreview(results, 'cases.left.stl', 'stl').content).toBe(
      stlBytes
    );
    expect(resolvePreview(results, 'cases.right.stl', 'stl').content).toBe(
      stlBuffer
    );
    expect(resolvePreview(results, 'cases.left', 'jscad').content).toBe(
      'function main() {}'
    );
    expect(resolvePreview(results, 'points', 'yaml').content).toContain('p1:');
    expect(
      resolvePreview(results, 'config.txt', 'txt', 'points: { latest: {} }')
    ).toEqual({
      key: 'demo.svg',
      extension: 'svg',
      content: '',
    });
  });

  it('resolves the DSN and the SES of a routed board', () => {
    // Arrange
    const results: Results = {
      pcbDsns: { board: '(pcb board.dsn)' },
      pcbSess: { board: '(session board.ses)' },
    };

    // Act
    const dsn = resolvePreview(results, 'pcbDsns.board', 'dsn');
    const ses = resolvePreview(results, 'pcbSess.board', 'ses');

    // Assert
    expect(dsn).toEqual({
      key: 'pcbDsns.board',
      extension: 'dsn',
      content: '(pcb board.dsn)',
    });
    expect(ses.content).toBe('(session board.ses)');
  });

  it('falls back to demo.svg when a routed board and its DSN are deleted', () => {
    // Arrange
    const results: Results = { demo: { svg: '<svg>demo</svg>' }, pcbs: {} };

    // Act
    const preview = resolvePreview(results, 'pcbDsns.board', 'dsn');

    // Assert
    expect(preview).toEqual({
      key: 'demo.svg',
      extension: 'svg',
      content: '<svg>demo</svg>',
    });
  });

  it.each([
    ['pcbs.board_routed', 'kicad_pcb'],
    ['pcbDsns.board', 'dsn'],
    ['pcbSess.board', 'ses'],
  ])(
    'falls back when deleting %s leaves no results before generation',
    (key, extension) => {
      expect(resolvePreview(null, key, extension)).toEqual({
        key: 'demo.svg',
        extension: 'svg',
        content: '',
      });
    }
  );

  it('keeps txt extension when results are null and uses provided config text', () => {
    expect(resolvePreview(null, 'config.txt', 'txt', 'realtime yaml')).toEqual({
      key: 'config.txt',
      extension: 'txt',
      content: 'realtime yaml',
    });
  });

  it('falls back to demo.svg cleanly without mutating an external state object', () => {
    const state = {
      key: 'outlines.removed_plate.svg',
      extension: 'svg',
      content: '',
    };
    const results: Results = {
      demo: { svg: '<svg>fallback</svg>' },
    };

    const resolved = resolvePreview(results, state.key, state.extension);

    expect(resolved).toEqual({
      key: 'demo.svg',
      extension: 'svg',
      content: '<svg>fallback</svg>',
    });
    expect(state).toEqual({
      key: 'outlines.removed_plate.svg',
      extension: 'svg',
      content: '',
    });
  });
});

describe('previewKind', () => {
  it('names the kind of each preview key that the downloads panel builds', () => {
    // Arrange
    const keys = [
      'raw',
      'canonical',
      'demo.svg',
      'points',
      'units',
      'outlines.board.svg',
      'cases.bottom',
      'cases.bottom.stl',
      'pcbs.board',
    ];

    // Act
    const kinds = keys.map(previewKind);

    // Assert
    expect(kinds).toEqual([
      'raw',
      'canonical',
      'demo',
      'points',
      'units',
      'outline',
      'case',
      'case',
      'pcb',
    ]);
  });

  it('never returns a name from the key', () => {
    // A name that matches a kind still reports the kind of its output.
    expect(previewKind('outlines.pcb.svg')).toBe('outline');
    expect(previewKind('MarkerKey')).toBe('other');
    expect(previewKind('constructor')).toBe('other');
  });
});
