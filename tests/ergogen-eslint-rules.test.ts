// @vitest-environment node
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ESLint } from 'eslint';
import { beforeAll, describe, expect, it } from 'vitest';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

describe('custom Ergogen ESLint rules', () => {
  let eslint: ESLint;

  beforeAll(() => {
    eslint = new ESLint({ cwd: root });
  });

  const lintRuleIds = async (code: string, relativePath: string) => {
    const [result] = await eslint.lintText(code, {
      filePath: join(root, relativePath),
    });
    return result.messages.map((message) => message.ruleId);
  };

  it('rejects hardcoded hex colors outside src/theme/ and allows theme tokens', async () => {
    const badTemplate = await lintRuleIds(
      [
        "import styled from 'styled-components';",
        'export const Box = styled.div`',
        '  color: #ff00aa;',
        '`;',
      ].join('\n'),
      'src/atoms/Probe.tsx'
    );
    const badInterpolation = await lintRuleIds(
      [
        "import styled from 'styled-components';",
        'export const Box = styled.div<{ $ok: boolean }>`',
        "  color: ${({ $ok }) => ($ok ? '#00ff00' : '#ff0000')};",
        '`;',
      ].join('\n'),
      'src/atoms/Probe.tsx'
    );
    const badJsxProp = await lintRuleIds(
      'export const Dot = () => <circle stroke="#123456" />;\n',
      'src/atoms/Probe.tsx'
    );
    const badPaletteObj = await lintRuleIds(
      "export const COLORS = { ready: { bg: '#ecfdf5' } };\n",
      'src/atoms/Probe.tsx'
    );
    const goodThemeFile = await lintRuleIds(
      "export const t = { colors: { accent: '#28a745' } };\n",
      'src/theme/probeTheme.ts'
    );
    const goodConsumer = await lintRuleIds(
      [
        "import styled from 'styled-components';",
        'declare const theme: { colors: { text: string } };',
        'export const Box = styled.div`',
        '  color: ${theme.colors.text};',
        '`;',
      ].join('\n'),
      'src/atoms/Probe.tsx'
    );

    expect(badTemplate).toContain('ergogen/no-hardcoded-hex-colors');
    expect(badInterpolation).toContain('ergogen/no-hardcoded-hex-colors');
    expect(badJsxProp).toContain('ergogen/no-hardcoded-hex-colors');
    expect(badPaletteObj).toContain('ergogen/no-hardcoded-hex-colors');
    expect(goodThemeFile).not.toContain('ergogen/no-hardcoded-hex-colors');
    expect(goodConsumer).not.toContain('ergogen/no-hardcoded-hex-colors');
  });

  it('requires styled-only props to start with $ while allowing standard HTML attributes', async () => {
    const bad = await lintRuleIds(
      [
        "import styled from 'styled-components';",
        'export const Box = styled.div<{ active: boolean }>`',
        '  opacity: ${({ active }) => (active ? 1 : 0.5)};',
        '`;',
      ].join('\n'),
      'src/atoms/Probe.tsx'
    );
    const good = await lintRuleIds(
      [
        "import styled from 'styled-components';",
        "export const Box = styled.button<{ $active: boolean; 'aria-label'?: string; disabled?: boolean }>`",
        '  opacity: ${({ $active }) => ($active ? 1 : 0.5)};',
        '`;',
      ].join('\n'),
      'src/atoms/Probe.tsx'
    );

    expect(bad).toContain('ergogen/styled-transient-props');
    expect(good).not.toContain('ergogen/styled-transient-props');
  });

  it('requires accessible labels on interactive controls in src/', async () => {
    const bad = await lintRuleIds(
      'export const Upload = () => <input type="file" />;\n',
      'src/atoms/Probe.tsx'
    );
    const good = await lintRuleIds(
      'export const Upload = () => <input type="file" aria-label="Upload file" />;\n',
      'src/atoms/Probe.tsx'
    );

    expect(bad).toContain('jsx-a11y/control-has-associated-label');
    expect(good).not.toContain('jsx-a11y/control-has-associated-label');
  });
});
