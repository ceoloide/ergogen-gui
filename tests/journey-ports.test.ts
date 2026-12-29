// @vitest-environment node
import { syncBuiltinESMExports } from 'node:module';
import net from 'node:net';
import { afterEach, describe, expect, it, vi } from 'vitest';

// Offers these ports, in this order, to servers that ask for any free port.
function offerPorts(...ports: number[]) {
  vi.spyOn(net, 'createServer').mockImplementation(() => {
    const port = ports.shift();
    return {
      on: () => {},
      listen: (_port: number, _host: string, listening: () => void) =>
        listening(),
      address: () => ({ port }),
      close: (closed: () => void) => closed(),
    } as unknown as net.Server;
  });
  // Gives the spy to `import { createServer } from 'node:net'` too.
  syncBuiltinESMExports();
}

describe('the ports of pnpm verify', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    syncBuiltinESMExports();
    vi.unstubAllEnvs();
  });

  it('skip each port with the digits 11, which make the share link narrower', async () => {
    // Arrange
    vi.stubEnv('VERIFY_PORT', undefined);
    vi.stubEnv('VERIFY_OFFLINE_PORT', undefined);
    vi.stubEnv('VERIFY_FEATURES', 'share,offline');
    offerPorts(41111, 40001, 51123, 40002);

    // Act
    const { default: config } =
      await import('../scripts/verify/playwright.config.mts');

    // Assert
    expect(config.projects?.map(({ use }) => use?.baseURL)).toEqual([
      'http://127.0.0.1:40001',
      'http://127.0.0.1:40002',
    ]);
  });
});
