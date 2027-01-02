// @vitest-environment node
import JSZip from 'jszip';
import * as featureFlags from '../../shared/platform/featureFlags';
import { parseZipArchive } from '../local-files/ergogenBundleLoader';
import { addResultsToZip, getUniqueName, writeInjections } from './zip';

// JSZip lists each folder as an entry of its own, with a trailing slash, so an
// empty folder shows up in these entries as it does in the unpacked download.

const entries = (zip: JSZip) => Object.keys(zip.files).sort();

describe('archive entries', () => {
  it('writes no outlines folder when no outline has a DXF or an SVG', () => {
    // Arrange
    const zip = new JSZip();

    // Act
    addResultsToZip(zip, '', { outlines: { plate: {} } }, false, false);

    // Assert
    expect(entries(zip)).toEqual([]);
  });

  it('writes only the formats that each outline has', () => {
    // Arrange
    const zip = new JSZip();
    const outlines = {
      plate: { dxf: 'plate dxf' },
      preview: { svg: '<svg/>' },
    };

    // Act
    addResultsToZip(zip, '', { outlines }, false, false);

    // Assert
    expect(entries(zip)).toEqual([
      'outlines/',
      'outlines/plate.dxf',
      'outlines/preview.svg',
    ]);
  });

  it('writes no pcbs folder when the results have no PCB', () => {
    // Arrange
    const zip = new JSZip();

    // Act
    addResultsToZip(zip, '', { pcbs: {} }, false, false);

    // Assert
    expect(entries(zip)).toEqual([]);
  });

  it('writes a routed board with the generated boards', () => {
    // Arrange
    const zip = new JSZip();
    const results = {
      pcbs: { board: 'board pcb', board_routed: 'routed pcb' },
      pcbDsns: { board: '(pcb board.dsn)' },
      pcbSess: { board: '(session board.ses)' },
    };

    // Act
    addResultsToZip(zip, '', results, false, false);

    // Assert
    expect(entries(zip)).toEqual([
      'pcbs/',
      'pcbs/board.kicad_pcb',
      'pcbs/board_routed.kicad_pcb',
    ]);
  });

  it('writes the DSN and the SES of a routed board, named after its source, with Debug on', async () => {
    // Arrange
    const zip = new JSZip();
    const results = {
      pcbs: { board: 'board pcb', board_routed: 'routed pcb' },
      pcbDsns: { board: '(pcb board.dsn)' },
      pcbSess: { board: '(session board.ses)' },
    };

    // Act
    addResultsToZip(zip, '', results, true, false);

    // Assert
    expect(entries(zip)).toEqual([
      'debug/',
      'debug/raw.txt',
      'pcbs/',
      'pcbs/board.dsn',
      'pcbs/board.kicad_pcb',
      'pcbs/board.ses',
      'pcbs/board_routed.kicad_pcb',
    ]);
    expect(await zip.file('pcbs/board.dsn')?.async('string')).toBe(
      '(pcb board.dsn)'
    );
    expect(await zip.file('pcbs/board.ses')?.async('string')).toBe(
      '(session board.ses)'
    );
  });

  it('writes no DSN or SES with Debug on when no board was routed', () => {
    // Arrange
    const zip = new JSZip();

    // Act
    addResultsToZip(zip, '', { pcbs: { board: 'board pcb' } }, true, false);

    // Assert
    expect(entries(zip)).toEqual([
      'debug/',
      'debug/raw.txt',
      'pcbs/',
      'pcbs/board.kicad_pcb',
    ]);
  });

  it('writes no cases folder for a case that has only an STL when STL export is off', () => {
    // Arrange
    const zip = new JSZip();

    // Act
    addResultsToZip(
      zip,
      '',
      { cases: { tray: { stl: 'solid' } } },
      false,
      false
    );

    // Assert
    expect(entries(zip)).toEqual([]);
  });

  it('writes no JSCAD file for a case that has only an STL', () => {
    // Arrange
    const zip = new JSZip();

    // Act
    addResultsToZip(
      zip,
      '',
      { cases: { tray: { stl: 'solid' } } },
      false,
      true
    );

    // Assert
    expect(entries(zip)).toEqual(['cases/', 'cases/tray.stl']);
  });

  it('writes no file for an injection whose name ends in a slash', () => {
    // Arrange
    const zip = new JSZip();

    // Act
    writeInjections(zip, [['footprint', 'switches/', 'module.exports = {}']]);

    // Assert
    expect(entries(zip)).toEqual(['footprints/', 'footprints/switches/']);
  });

  it('reads back the SVG and JavaScript outlines of an archive that the app wrote', async () => {
    // Arrange: parseZipArchive skips outlines when the engine is too old.
    vi.spyOn(featureFlags, 'isFeatureEnabled').mockReturnValue(true);
    const frame = '<svg><path d="M 0 0 L 1 0 L 1 1 Z" /></svg>';
    const bracket = "module.exports = require('../svg').outline([])";
    const zip = new JSZip();
    zip.file('config.yaml', 'points: {}');
    writeInjections(zip, [
      ['outline', 'shapes/frame', frame],
      ['outline', 'bracket', bracket],
    ]);
    const arrayBuffer = await zip.generateAsync({ type: 'arraybuffer' });

    // Act
    const result = await parseZipArchive(arrayBuffer);

    // Assert
    expect(Object.keys(zip.files)).toEqual(
      expect.arrayContaining([
        'outlines/shapes/frame.svg',
        'outlines/bracket.js',
      ])
    );
    expect(
      [...result.injections].sort((a, b) => a.name.localeCompare(b.name))
    ).toEqual([
      { type: 'outline', name: 'bracket', content: bracket },
      { type: 'outline', name: 'shapes/frame', content: frame },
    ]);
  });
});

describe('archive names', () => {
  it('numbers each repeated name from 1 up', () => {
    // Arrange
    const usedNames = new Set<string>();

    // Act
    const names = ['corne', 'corne', 'corne'].map((name) =>
      getUniqueName(usedNames, name)
    );

    // Assert
    expect(names).toEqual(['corne', 'corne_1', 'corne_2']);
  });

  it('names a folder Untitled when the configuration has no name', () => {
    // Act
    const name = getUniqueName(new Set(), '');

    // Assert
    expect(name).toBe('Untitled');
  });
});
