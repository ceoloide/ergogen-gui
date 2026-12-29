// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { defined } from './defined';

/**
 * Enforces the machine-checkable structure of CHANGELOG.md documented in
 * .agents/skills/ergogen-gui-changelog/SKILL.md:
 * - Starts with `# Changelog`
 * - Each entry has an H2 title, a valid `Month D, YYYY` date line (unpadded
 *   day for entries after July 9, 2026), and a `**What changed:**` section
 *   whose top-level bullets each start with `- **Label**:`
 * - Entries are ordered newest-first
 * - Every `./public/images/changelog/...` image exists on disk
 */

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const DATE_RE = new RegExp(`^(${MONTHS.join('|')}) (\\d{1,2}), (\\d{4})$`);
// Historical entries written on or before July 9, 2026 used zero-padded days.
const UNPADDED_CUTOFF_UTC = Date.UTC(2026, 6, 10);

export function validateChangelog(
  markdown: string,
  fileExists: (relativePath: string) => boolean
): string[] {
  const problems: string[] = [];
  if (!markdown.startsWith('# Changelog\n')) {
    problems.push('CHANGELOG.md must start with `# Changelog`.');
  }
  const sections = markdown.split(/\n(?=## )/).slice(1);
  if (sections.length === 0) {
    problems.push('CHANGELOG.md must contain at least one `## ` entry.');
    return problems;
  }

  let previousTimestamp = Number.POSITIVE_INFINITY;
  for (const section of sections) {
    const lines = section.split('\n');
    const title = defined(lines[0], 'a title line').trim();
    const dateLine = (lines[2] ?? '').trim();
    const [, month, dayText, yearText] = DATE_RE.exec(dateLine) ?? [];
    if (
      month === undefined ||
      dayText === undefined ||
      yearText === undefined
    ) {
      problems.push(
        `${title}: expected date line "Month D, YYYY", got "${dateLine}".`
      );
    } else {
      const monthIndex = MONTHS.indexOf(month);
      const day = Number(dayText);
      const year = Number(yearText);
      const date = new Date(Date.UTC(year, monthIndex, day));
      const isValidCalendarDate =
        date.getUTCFullYear() === year &&
        date.getUTCMonth() === monthIndex &&
        date.getUTCDate() === day;
      if (!isValidCalendarDate) {
        problems.push(`${title}: "${dateLine}" is not a valid calendar date.`);
      } else {
        const timestamp = date.getTime();
        if (timestamp >= UNPADDED_CUTOFF_UTC && dayText.startsWith('0')) {
          problems.push(
            `${title}: use an unpadded day in "${dateLine}" (e.g. "${month} ${day}, ${year}").`
          );
        }
        if (timestamp > previousTimestamp) {
          problems.push(
            `${title}: date "${dateLine}" is newer than the entry above it (keep newest first).`
          );
        }
        previousTimestamp = timestamp;
      }
    }

    if (!section.includes('**What changed:**')) {
      problems.push(`${title}: missing "**What changed:**" section.`);
    } else {
      const afterHeading = section.split('**What changed:**')[1] ?? '';
      const topLevelBullets = afterHeading
        .split('\n')
        .filter((line) => /^- /.test(line));
      if (
        topLevelBullets.length === 0 ||
        topLevelBullets.some((bullet) => !/^- \*\*[^*]+\*\*:/.test(bullet))
      ) {
        problems.push(
          `${title}: every top-level bullet under "**What changed:**" must start with "- **Label**:".`
        );
      }
    }

    for (const match of section.matchAll(/!\[[^\]]*\]\((\.\/[^)]+)\)/g)) {
      const image = defined(match[1], 'an image path');
      const target = image.replace(/^\.\//, '');
      if (!fileExists(target)) {
        problems.push(`${title}: image "${image}" does not exist.`);
      }
    }
  }
  return problems;
}

describe('CHANGELOG.md contract', () => {
  it('validates the repository CHANGELOG.md', () => {
    const markdown = readFileSync(join(root, 'CHANGELOG.md'), 'utf8');

    expect(
      validateChangelog(markdown, (relativePath) =>
        existsSync(join(root, relativePath))
      )
    ).toEqual([]);
  });

  it('rejects malformed or impossible dates, reversed order, unlabeled bullets, and missing images', () => {
    const broken = [
      '# Changelog',
      '',
      '## Older First',
      '',
      'November 03, 2026',
      '',
      '![Missing](./public/images/changelog/does-not-exist.png)',
      '',
      'Body.',
      '',
      '## Newer Second',
      '',
      'December 1, 2026',
      '',
      '**What changed:**',
      '',
      '- **Good bullet**: formatted properly.',
      '- plain bullet without bold label',
      '',
      '## Impossible Date',
      '',
      'December 45, 2026',
      '',
      '**What changed:**',
      '',
      '- **Valid**: ok.',
      '',
    ].join('\n');

    const result = validateChangelog(broken, () => false);

    expect(result).toEqual([
      '## Older First: use an unpadded day in "November 03, 2026" (e.g. "November 3, 2026").',
      '## Older First: missing "**What changed:**" section.',
      '## Older First: image "./public/images/changelog/does-not-exist.png" does not exist.',
      '## Newer Second: date "December 1, 2026" is newer than the entry above it (keep newest first).',
      '## Newer Second: every top-level bullet under "**What changed:**" must start with "- **Label**:".',
      '## Impossible Date: "December 45, 2026" is not a valid calendar date.',
    ]);
  });
});
