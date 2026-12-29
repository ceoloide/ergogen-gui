// Checks that the title of a pull request or the message of a commit follows
// Conventional Commits 1.0.0, as the section "Commit messages" of
// DEVELOPMENT.md says:
//
//   node scripts/ci/check-title.mts
//   node scripts/ci/check-title.mts --message-file <file>
//
// Without arguments, as title.yaml runs it, it checks the title in the
// environment variable TITLE. When the environment variable COMMITS is 1, it
// also checks the message of the commit HEAD: under the squash title setting
// COMMIT_OR_PR_TITLE, GitHub names the squashed commit on main after that
// commit. merge-settings-proposal.json sets PR_TITLE instead, and this check
// covers any time the live setting differs from it. The title is text from
// the author of the pull request, so it reaches the script only through the
// environment, never as text in a shell command.
//
// With --message-file, as the Husky hook .husky/commit-msg runs it, it checks
// the message in the file that Git gives the hook, as Git will store it. It
// lets the subjects that start with fixup!, squash!, or amend! pass, because
// `git rebase --autosquash` folds those commits into others.
//
// It exits 0 when each text follows the format, 1 when one does not, and 2
// when it cannot read a text.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

/** The types that a title or a subject may start with, in lower case. */
export const TYPES = [
  'feat',
  'fix',
  'docs',
  'style',
  'refactor',
  'perf',
  'test',
  'build',
  'ci',
  'chore',
  'revert',
] as const;

const isType = (word: string) => (TYPES as readonly string[]).includes(word);

/** A scope names a folder, a file, or a module, so it holds no space. */
const scopePattern = /^[A-Za-z0-9_./-]+$/;

/**
 * Splits a title into the parts of the format, type(scope)!: description. It
 * matches any text, so that each check of `titleProblem` can name the part
 * that is wrong.
 */
const titleParts =
  /^(?<type>[^\s(!:]*)(?<scope>\([^()]*\))?(?<breaking>!?)(?<colon>:?)(?<space>\s*)(?<description>.*)$/s;

/**
 * The first way in which a title breaks the format, as a sentence that says
 * what to write instead, or undefined when the title follows the format.
 */
export function titleProblem(title: string): string | undefined {
  if (/[\r\n]/.test(title)) return 'Write the title on one line.';
  if (title.startsWith('Revert "')) {
    return 'Write revert: and the subject of the reverted commit, instead of Revert "...".';
  }
  // Every group but the scope takes part in each match, if only as ''.
  const {
    type = '',
    scope,
    breaking = '',
    colon = '',
    space = '',
    description = '',
  } = titleParts.exec(title)!.groups!;
  if (type === '') return `Start with a type: ${TYPES.join(', ')}.`;
  if (!isType(type)) {
    return isType(type.toLowerCase())
      ? `Write the type in lower case: ${type.toLowerCase()}.`
      : `${type} is not a type. Start with one of ${TYPES.join(', ')}.`;
  }
  if (scope !== undefined) {
    const name = scope.slice(1, -1);
    if (name === '') return 'Write a scope between the parentheses.';
    if (!scopePattern.test(name)) {
      return `Write the scope ${scope} as one word of letters, digits, and the characters - _ . /.`;
    }
  }
  const prefix = type + (scope ?? '') + breaking;
  if (colon === '') return `Put a colon right after ${prefix}.`;
  if (description === '') return 'Write a description after the colon.';
  if (space !== ' ') {
    return space === ''
      ? `Put a space after ${prefix}:.`
      : `Put one space after ${prefix}:, not ${JSON.stringify(space)}.`;
  }
  if (/\s$/.test(description)) return 'Remove the whitespace at the end.';
  return undefined;
}

/**
 * The first way in which a commit message breaks the format, or undefined. Its
 * first line, the subject, must follow the format of a title, and a body must
 * start after a blank line.
 */
export function messageProblem(
  message: string,
  { allowAutosquash }: { allowAutosquash: boolean }
): string | undefined {
  const [subject = '', secondLine = ''] = message.split('\n');
  if (allowAutosquash && /^(fixup|squash|amend)! /.test(subject)) {
    return undefined;
  }
  const problem = titleProblem(subject);
  if (problem !== undefined) return problem;
  if (secondLine !== '') return 'Leave a blank line after the subject.';
  return undefined;
}

/** The line above the diff that `git commit --verbose` adds to the message. */
const scissors = '# ------------------------ >8 ------------------------';

/**
 * The message that Git stores, from the file that Git gives a commit-msg hook.
 * Git drops the diff below the scissors line and the comment lines, removes
 * the whitespace at the end of each line, and removes the blank lines at the
 * start.
 */
export function cleanMessage(text: string): string {
  const lines = text.split('\n').map((line) => line.trimEnd());
  const diff = lines.indexOf(scissors);
  return lines
    .slice(0, diff === -1 ? undefined : diff)
    .filter((line) => !line.startsWith('#'))
    .join('\n')
    .replace(/^\n+/, '');
}

/** The first line of a commit message. */
const subjectOf = (message: string) => message.split('\n')[0] ?? '';

interface Check {
  /** What the check read, such as "The title". */
  name: string;
  /** The title, or the subject of the message. */
  text: string;
  problem: string | undefined;
}

const tag = '[check:title]';

/**
 * Prints each check and returns the exit status. The text goes through
 * JSON.stringify, so a line break in it cannot start a line of the log, where
 * GitHub Actions would read a workflow command.
 */
function report(checks: readonly Check[]): number {
  for (const { name, text, problem } of checks) {
    const quoted = JSON.stringify(text);
    if (problem === undefined) console.log(`${tag} ${name} ${quoted} passes.`);
    else console.error(`${tag} ${name} ${quoted} fails. ${problem}`);
  }
  if (checks.every(({ problem }) => problem === undefined)) return 0;
  console.error(
    `${tag} Write it as type(scope): description, with an optional scope and an optional ! before the colon, such as fix(share): keep the config in the link. DEVELOPMENT.md ("Commit messages") lists the types.`
  );
  return 1;
}

function checkMessageFile(file: string): number {
  let text: string;
  try {
    text = readFileSync(file, 'utf8');
  } catch (error) {
    console.error(`${tag} Cannot read the commit message: ${error}`);
    return 2;
  }
  const message = cleanMessage(text);
  return report([
    {
      name: 'The commit message',
      text: subjectOf(message),
      problem: messageProblem(message, { allowAutosquash: true }),
    },
  ]);
}

function checkPullRequest(): number {
  const title = process.env.TITLE;
  if (title === undefined) {
    console.error(`${tag} Set TITLE to the title of the pull request.`);
    return 2;
  }
  const checks: Check[] = [
    { name: 'The title', text: title, problem: titleProblem(title) },
  ];
  if (process.env.COMMITS === '1') {
    let message: string;
    try {
      message = execFileSync('git', ['log', '-1', '--format=%B', 'HEAD'], {
        encoding: 'utf8',
      });
    } catch (error) {
      console.error(`${tag} Cannot read the message of HEAD: ${error}`);
      return 2;
    }
    checks.push({
      name: 'The message of the one commit',
      text: subjectOf(message),
      problem: messageProblem(message, { allowAutosquash: false }),
    });
  }
  return report(checks);
}

function main(args: readonly string[]): number {
  if (args.length === 0) return checkPullRequest();
  const [option, file, ...rest] = args;
  if (option === '--message-file' && file !== undefined && rest.length === 0) {
    return checkMessageFile(file);
  }
  console.error(
    `${tag} Usage: node scripts/ci/check-title.mts [--message-file <file>]`
  );
  return 2;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  process.exitCode = main(process.argv.slice(2));
}
