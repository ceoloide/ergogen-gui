import { useLayoutEffect, useRef, type JSX } from 'react';

/**
 * The part of the KiCanvas `BoardViewer` that the preview uses. KiCanvas has
 * no published types, so this names only what the framing of the board reads. A
 * board whose layer table has no Edge.Cuts layer gives no layer by that name.
 */
type BoardViewer = {
  canvas: HTMLCanvasElement;
  viewport: {
    camera: { center: { x: number; y: number }; zoom: number };
  };
  layers: {
    by_name: (name: string) => { bbox: { w: number; h: number } } | undefined;
  };
  zoom_to_board: () => void;
  zoom_to_page: () => void;
  draw: () => void;
};

/**
 * Whether a viewer has every member of a `BoardViewer`. The schematic viewer
 * has no `zoom_to_board()`.
 *
 * @param {unknown} value - The viewer of the element that loaded a document.
 * @returns {boolean} Whether the viewer is a board viewer.
 */
const isBoardViewer = (value: unknown): value is BoardViewer => {
  if (typeof value !== 'object' || value === null) return false;
  const viewer = value as Partial<Record<keyof BoardViewer, unknown>>;
  const layers = viewer.layers as { by_name?: unknown } | null | undefined;
  const viewport = viewer.viewport as
    | {
        camera?: {
          center?: { x?: unknown; y?: unknown } | null;
          zoom?: unknown;
        } | null;
      }
    | null
    | undefined;
  const camera = viewport?.camera;
  return (
    viewer.canvas instanceof HTMLCanvasElement &&
    typeof camera?.center?.x === 'number' &&
    typeof camera.center.y === 'number' &&
    typeof camera.zoom === 'number' &&
    typeof viewer.zoom_to_board === 'function' &&
    typeof viewer.zoom_to_page === 'function' &&
    typeof viewer.draw === 'function' &&
    typeof layers?.by_name === 'function'
  );
};

/**
 * KiCad stores a coordinate as a 32-bit count of nanometres, so no board is
 * wider or higher than 2^32 nm, about 4.3 m.
 */
const KICAD_MAX_BOARD_SIZE_MM = 2 ** 32 / 1e6;

/**
 * Whether an Edge.Cuts outline of this size can frame the board. A board
 * without an outline has an empty one. KiCanvas also bounds an arc whose three
 * points are almost in line by a circle that can be kilometres wide, as in the
 * outline of the A. dux example. Either would leave the camera on empty space.
 *
 * @param {{ w: number; h: number }} outline - The size of the outline, in mm.
 * @returns {boolean} Whether the outline has a size that a KiCad board can have.
 */
const canFrame = ({ w, h }: { w: number; h: number }) =>
  w > 0 &&
  h > 0 &&
  w <= KICAD_MAX_BOARD_SIZE_MM &&
  h <= KICAD_MAX_BOARD_SIZE_MM;

/** The center of the camera in the world, and its zoom. */
type View = { x: number; y: number; zoom: number };

/**
 * Reads the view that the camera of a viewer shows. KiCanvas changes the
 * center in place, so the view is a copy.
 *
 * @param {BoardViewer} viewer - The viewer.
 * @returns {View} The current view.
 */
const readView = ({ viewport: { camera } }: BoardViewer): View => ({
  x: camera.center.x,
  y: camera.center.y,
  zoom: camera.zoom,
});

/**
 * Frames the board in the current size of the canvas. KiCanvas itself frames
 * the whole drawing sheet, and its `zoom_to_board()` frames the Edge.Cuts
 * outline. A board without an Edge.Cuts layer, or whose outline cannot frame
 * it, keeps the sheet.
 *
 * @param {BoardViewer} viewer - The viewer of the board.
 * @returns {View} The view that frames the board.
 */
const frame = (viewer: BoardViewer): View => {
  const outline = viewer.layers.by_name('Edge.Cuts')?.bbox;
  if (outline && canFrame(outline)) viewer.zoom_to_board();
  else viewer.zoom_to_page();
  viewer.draw();
  return readView(viewer);
};

/**
 * Frames the board now and each time its canvas changes size, for as long as
 * the camera shows the view that the last framing set. KiCanvas keeps the
 * center and the zoom of the camera when the canvas changes size, so another
 * view is one that the user chose, and it stays.
 *
 * Observers run in the order of their creation. KiCanvas observes the same
 * canvas from before the load, so the camera already has the new size here.
 *
 * @param {BoardViewer} viewer - The viewer of the board.
 * @returns {ResizeObserver} The observer of the canvas, to disconnect.
 */
const keepFramed = (viewer: BoardViewer): ResizeObserver => {
  let framed = frame(viewer);
  const observer = new ResizeObserver(() => {
    const { x, y, zoom } = readView(viewer);
    if (x === framed.x && y === framed.y && zoom === framed.zoom)
      framed = frame(viewer);
  });
  observer.observe(viewer.canvas);
  return observer;
};

/**
 * Props for the PcbPreview component.
 * @typedef {object} Props
 * @property {string} pcb - The KiCad PCB file content as a string.
 * @property {string} [aria-label] - An optional aria-label for the preview container.
 * @property {string} [data-testid] - An optional data-testid for testing purposes.
 */
type Props = {
  pcb: string;
  'aria-label'?: string;
  'data-testid'?: string | undefined;
};

/**
 * A React component that embeds a KiCad PCB preview using the `<kicanvas-embed>` custom element.
 * This component takes the PCB data as a string and renders it within an interactive canvas,
 * framed on the board outline once KiCanvas has loaded it, and again when the canvas changes
 * size, until the user moves the view.
 *
 * KiCanvas does not read a source that changes, so a new board replaces
 * `<kicanvas-embed>`. The same board keeps it, with the pan and zoom of the
 * user, when a new generation or the STL conversion gives the same text.
 *
 * @param {Props} props - The props for the component.
 * @returns {JSX.Element} A `<kicanvas-embed>` element containing the PCB source.
 */
const PcbPreview = ({
  pcb,
  'aria-label': ariaLabel,
  'data-testid': dataTestId,
}: Props): JSX.Element => {
  const embedRef = useRef<HTMLElement>(null);

  // A layout effect adds the listener before KiCanvas can load the board. A
  // new board remounts <kicanvas-embed>, so the effect listens again. The
  // viewer element inside the shadow roots of <kicanvas-embed> dispatches
  // `kicanvas:load`, a composed event that does not bubble, so it reaches a
  // listener on <kicanvas-embed>, and the first node of its path holds the
  // viewer.
  useLayoutEffect(() => {
    const embed = embedRef.current;
    if (!embed) return;
    let observer: ResizeObserver | undefined;
    const handleLoad = (event: Event) => {
      const viewer = (
        event.composedPath()[0] as { viewer?: unknown } | undefined
      )?.viewer;
      if (!isBoardViewer(viewer)) return;
      observer?.disconnect();
      observer = keepFramed(viewer);
    };
    embed.addEventListener('kicanvas:load', handleLoad);
    return () => {
      embed.removeEventListener('kicanvas:load', handleLoad);
      observer?.disconnect();
    };
  }, [pcb]);

  return (
    <kicanvas-embed
      ref={embedRef}
      key={pcb}
      controls="full"
      controlslist="nodownload nooverlay"
      theme="kicad"
      aria-label={ariaLabel}
      data-testid={dataTestId}
    >
      <kicanvas-source type="board">{pcb}</kicanvas-source>
    </kicanvas-embed>
  );
};

export default PcbPreview;
