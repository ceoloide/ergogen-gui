// @vitest-environment node
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as ergogen from 'ergogen';
import { describe, expect, it } from 'vitest';
import { loadYaml } from '../../src/utils/yaml';
import { registerCommunityFootprints } from '../../src/workers/communityFootprints';
import { yamlBlocksOf } from '../markdown';

// Each complete configuration in public/llms-full.txt, one with meta.engine,
// must generate with the prepared engine. The example asks for the engine
// that the text describes, so the test asks for the engine under test instead.

registerCommunityFootprints(ergogen);

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const text = readFileSync(join(root, 'public/llms-full.txt'), 'utf8');
const examples = yamlBlocksOf(text).filter(
  ({ text: block }) =>
    (loadYaml(block) as { meta?: { engine?: unknown } } | undefined)?.meta
      ?.engine !== undefined
);

describe('examples of public/llms-full.txt', () => {
  it('has a complete example', () => {
    // Assert
    expect(examples.length).toBeGreaterThan(0);
  });

  it.each(examples.map(({ text: block, line }) => [line, block]))(
    'generates the example at line %i',
    async (_line, block) => {
      // Arrange
      const config = loadYaml(block) as {
        meta: { engine: string };
        pcbs?: Record<string, unknown>;
      };
      config.meta.engine = ergogen.version;

      // Act
      const output = (await ergogen.process(config, {})) as {
        pcbs?: Record<string, string>;
      };

      // Assert
      for (const name of Object.keys(config.pcbs ?? {})) {
        expect(output.pcbs?.[name]).toContain('(kicad_pcb');
      }
    },
    20000
  );
});
