import type { RouteProgress } from '@ceoloide/ergogen-autorouter';
import { createAutorouter } from './autorouter';
import { DEFAULT_AUTOROUTING_SETTINGS } from '../../shared/lib/jlcpcbRules';

const pad = (reference: string, x: number) => `
  (footprint "pad" (layer "F.Cu") (at ${x} 10)
    (property "Reference" "${reference}" (at 0 0) (layer "F.SilkS"))
    (pad "1" thru_hole circle (at 0 0) (size 1.6 1.6) (drill 0.8)
      (layers "*.Cu" "*.Mask") (net 1 "A")))`;

/** A board of 30 by 20 mm with two pads of one net and no track. */
const BOARD = `(kicad_pcb (version 20240108) (generator "test")
  (general (thickness 1.6))
  (paper "A4")
  (layers (0 "F.Cu" signal) (31 "B.Cu" signal) (44 "Edge.Cuts" user))
  (net 0 "")
  (net 1 "A")${pad('P1', 5)}${pad('P2', 25)}
  (gr_rect (start 0 0) (end 30 20) (stroke (width 0.15) (type solid)) (fill none) (layer "Edge.Cuts"))
)`;

describe('createAutorouter in a browser', () => {
  const settings = DEFAULT_AUTOROUTING_SETTINGS;

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('posts the board and settings to a fresh worker and returns its result', async () => {
    // Arrange
    const terminate = vi.spyOn(Worker.prototype, 'terminate');

    // Act
    const routed = await createAutorouter().routePcb(BOARD, { settings });

    // Assert
    expect(routed).toMatchObject({
      status: 'complete',
      unrouted: 0,
      netsTotal: 1,
      durationMs: expect.any(Number),
    });
    expect(routed.pcb).toContain('(segment');
    expect(terminate).toHaveBeenCalledTimes(1);
  });

  it('reports progress', async () => {
    // Arrange
    const onProgress = vi.fn<(progress: RouteProgress) => void>();

    // Act
    await createAutorouter().routePcb(BOARD, { settings, onProgress });

    // Assert
    expect(onProgress).toHaveBeenCalledWith(
      expect.objectContaining({ phase: 'route', netsTotal: 1 })
    );
  });
});
