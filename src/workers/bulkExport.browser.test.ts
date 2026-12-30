import JSZip from 'jszip';
import { exportConfigsProgressively } from './bulkExport';

/** A plate and a case that extrudes it, which the engine writes as JSCAD. */
const CASE = `
points: {zones: {matrix: {}}}
outlines: {plate: [{what: rectangle, where: true, size: [10, 10]}]}
cases: {left: [{what: outline, name: plate, extrude: 2}]}
`;

/**
 * Exports with the real workers and reads the archive that the browser saves.
 * Its files are keyed by their path.
 */
const exportArchive = async (
  configs: { name: string; config: string }[],
  {
    injections,
    debug = false,
    stlPreview = false,
  }: { injections?: string[][]; debug?: boolean; stlPreview?: boolean } = {}
) => {
  const createObjectURL = vi.spyOn(URL, 'createObjectURL');
  const summary = await exportConfigsProgressively(
    configs,
    injections,
    debug,
    stlPreview,
    false,
    vi.fn(),
    () => false
  );
  const [blob] = createObjectURL.mock.lastCall ?? [];
  const { files } = await JSZip.loadAsync(blob as Blob);
  return { summary, files };
};

const textOf = (files: Record<string, JSZip.JSZipObject>, path: string) =>
  files[path]?.async('text');

describe('exportConfigsProgressively in a browser', () => {
  const originalUrl = window.location.href;

  afterEach(() => {
    vi.restoreAllMocks();
    window.history.replaceState(null, '', originalUrl);
  });

  it.each([
    {
      code: 'CONFIG_INVALID',
      config: 'points: {zones: {matrix: {anchor: {ref: p9}}}}',
      injections: [],
      message: /p9/,
    },
    {
      code: 'INJECTION_INVALID',
      config: 'points: {zones: {matrix: {}}}',
      injections: [['footprint', 'broken', 'throw new Error("No pads")']],
      message: /No pads/,
    },
  ])(
    'prints the code $code of a config that fails, and keeps its message in error.txt',
    async ({ code, config, injections, message }) => {
      // Arrange
      const consoleError = vi
        .spyOn(console, 'error')
        .mockImplementation(() => {});

      // Act
      const { summary, files } = await exportArchive(
        [{ name: 'Broken', config }],
        { injections }
      );

      // Assert
      expect(summary).toEqual({ succeededCount: 0, failedCount: 1 });
      const errorText = await textOf(files, 'Broken/error.txt');
      expect(errorText).toMatch(/^Compilation failed: /);
      expect(errorText).toMatch(message);
      const detail = errorText?.replace('Compilation failed: ', '');
      const printed = String(consoleError.mock.calls[0]?.[0]);
      expect(printed.startsWith(`${code}: `)).toBe(true);
      expect(printed).toContain(
        `\nError: Failed to compile config Broken: ${detail}\nLocation: bulk_download\n`
      );
    }
  );

  it('respects stlPreview=false and stlPreview=true in full compilation mode', async () => {
    // Arrange
    const configs = [{ name: 'BoardA', config: CASE }];
    const terminate = vi.spyOn(Worker.prototype, 'terminate');

    // Act
    const without = await exportArchive(configs);
    const withStl = await exportArchive(configs, { stlPreview: true });

    // Assert
    const cases = 'BoardA/outputs/cases/';
    const jscad = await textOf(without.files, `${cases}left.jscad`);
    expect(jscad).toContain('function main()');
    expect(without.files).not.toHaveProperty([`${cases}left.stl`]);
    expect(await textOf(withStl.files, `${cases}left.jscad`)).toBe(jscad);
    // The 12 triangles of a box, in 50 bytes each after a header of 84.
    const stl = await withStl.files[`${cases}left.stl`]?.async('uint8array');
    expect(stl).toHaveLength(84 + 12 * 50);
    // Two Ergogen workers and one JSCAD worker ran, and none stays alive.
    expect(new Set(terminate.mock.contexts).size).toBe(3);
  });

  it('filters worker injections by feature flags while keeping user injections in archive and sends debug option', async () => {
    // Arrange
    window.history.replaceState(null, '', '?ff_outlines=false');
    const postMessage = vi.spyOn(Worker.prototype, 'postMessage');
    const footprint = [
      'footprint',
      'fp1',
      'module.exports = { params: {}, body: () => "(fp1)" }',
    ];
    const outline = ['outline', 'disabled_out', 'outline-content'];

    // Act
    const { files } = await exportArchive(
      [
        {
          name: 'FlagBoard',
          config:
            'points: {zones: {matrix: {}}}\npcbs: {main: {footprints: {one: {what: fp1, where: true}}}}',
        },
      ],
      { injections: [footprint, outline], debug: true }
    );

    // Assert
    expect(postMessage.mock.calls.map(([request]) => request)).toEqual([
      expect.objectContaining({
        injectionInput: [footprint],
        options: { debug: true },
        requestId: expect.stringMatching(/^export-compile-/),
      }),
    ]);
    expect(
      await textOf(files, 'FlagBoard/outputs/pcbs/main.kicad_pcb')
    ).toContain('(fp1)');
    expect(await textOf(files, 'FlagBoard/outlines/disabled_out.js')).toBe(
      'outline-content'
    );
  });

  it('deduplicates colliding sanitized folder names in full compilation mode', async () => {
    // Arrange
    const first = 'points: {zones: {first: {}}}';
    const second = 'points: {zones: {second: {}}}';

    // Act
    const { summary, files } = await exportArchive([
      { name: 'Board/A', config: first },
      { name: 'Board_A', config: second },
    ]);

    // Assert
    expect(summary).toEqual({ succeededCount: 2, failedCount: 0 });
    expect(await textOf(files, 'Board_A/config.yaml')).toBe(first);
    expect(await textOf(files, 'Board_A_1/config.yaml')).toBe(second);
  });
});
