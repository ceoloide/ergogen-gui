import yaml from 'js-yaml';
import { Preview } from './previewTypes';
import { Results } from '../../shared/types/results';
import { findResult } from './object';

/**
 * The kinds of preview that analytics may report. The key of an outline, a
 * case, or a PCB holds the name that the configuration gives it, so analytics
 * report the kind instead of the key.
 */
type PreviewKind =
  | 'raw'
  | 'canonical'
  | 'demo'
  | 'points'
  | 'units'
  | 'outline'
  | 'case'
  | 'pcb'
  | 'other';

const KIND_OF_FIXED_KEY = new Map<string, PreviewKind>([
  ['raw', 'raw'],
  ['canonical', 'canonical'],
  ['demo.svg', 'demo'],
  ['points', 'points'],
  ['units', 'units'],
]);

const KIND_OF_KEY_PREFIX: [prefix: string, kind: PreviewKind][] = [
  ['outlines.', 'outline'],
  ['cases.', 'case'],
  ['pcbs.', 'pcb'],
];

/**
 * Maps a preview key, as src/features/downloads/Downloads.tsx builds it, to a kind.
 */
export const previewKind = (key: string): PreviewKind =>
  KIND_OF_FIXED_KEY.get(key) ??
  KIND_OF_KEY_PREFIX.find(([prefix]) => key.startsWith(prefix))?.[1] ??
  'other';

/**
 * Resolve the preview payload for the selected output key and extension
 * without mutating caller state, falling back to `demo.svg` if missing.
 */
export const resolvePreview = (
  results: Results | null | undefined,
  previewKey: string,
  previewExtension: string,
  configText = ''
): Preview => {
  let key = previewKey;
  let extension = previewExtension;
  let result: unknown = null;

  // Deleting the last stored board before generation leaves no results at all.
  if (results || ['kicad_pcb', 'dsn', 'ses'].includes(extension)) {
    result = findResult(key, results ?? {});
    if (result === undefined && key !== 'demo.svg') {
      key = 'demo.svg';
      extension = 'svg';
      result = findResult(key, results);
    }
  }

  let content: Preview['content'] = '';
  switch (extension) {
    case 'svg':
    case 'kicad_pcb':
    case 'dsn':
    case 'ses':
      content = typeof result === 'string' ? result : '';
      break;
    case 'stl':
      content =
        typeof result === 'string' ||
        result instanceof ArrayBuffer ||
        ArrayBuffer.isView(result)
          ? (result as string | ArrayBuffer | Uint8Array)
          : '';
      break;
    case 'jscad':
      content =
        typeof (result as Record<string, unknown>)?.jscad === 'string'
          ? ((result as Record<string, unknown>).jscad as string)
          : '';
      break;
    case 'yaml':
      content = yaml.dump(result);
      break;
    case 'txt':
      content = configText;
      break;
    default:
      content = '';
  }

  return { key, extension, content };
};
