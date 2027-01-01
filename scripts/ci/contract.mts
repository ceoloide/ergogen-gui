// The pull request validation contract. CI's report check, the read-only
// assessor and the proposed ruleset all read it, and
// tests/workflow-security.test.ts checks that ci.yaml, playwright.config.mts
// and the ruleset proposal agree with it. Change them together.
//
// As a script, it says whether a change needs the browser jobs:
//
//   git diff --raw --no-abbrev --no-renames -z <base> <head> |
//     node scripts/ci/contract.mts
//
// It prints `browser=true` or `browser=false`. Only `browser=false` lets the
// jobs skip: after an error it prints nothing. --raw lists the file modes,
// --no-abbrev full object IDs, and --no-renames both paths of a renamed file.
import { text } from 'node:stream/consumers';
import { pathToFileURL } from 'node:url';

/** The only workflow whose runs count as pull request validation. */
export const workflowPath = '.github/workflows/ci.yaml';

/**
 * The job, and therefore the check run name, that branch rules require. It is
 * not a validation job: it passes only when every validation job succeeded, or
 * is a browser job that skipped because changesJob said that it may.
 */
export const requiredJob = 'lint-and-test';

/** The job that decides whether the browser jobs of a pull request may skip. */
export const changesJob = 'changes';

/** The GitHub Actions app, which creates the check run for each job. */
export const githubActionsAppId = 15368;

/** Written by scripts/ci/check-reports.mts into each artifact. */
export const evidencePath = 'reports/evidence.json';

export interface RequiredReport {
  name: string;
  path: string;
  /** Playwright projects (JUnit `hostname`) that must each contribute tests. */
  projects: readonly string[];
}

/** One job of ci.yaml that must pass for a pull request to pass. */
export interface ValidationJob {
  /** The job id in ci.yaml, and its check run name when it has no shards. */
  id: string;
  /** Runs the job as a matrix of this many shards, numbered from 1. */
  shards?: number;
  /** Named steps of the job that must each conclude with success. */
  steps: readonly string[];
  /**
   * The reports the job writes. Each must exist, hold at least one test, and
   * have no failures, errors or skipped tests. Counts are deliberately not
   * pinned.
   */
  reports: readonly RequiredReport[];
  /** The PLAYWRIGHT_PROJECTS group that the job's browser tests run. */
  projectGroup?: 'root' | 'extras';
  /** Runs the app in a browser, so a change that it cannot read may skip it. */
  browser?: true;
}

/** The validation jobs of ci.yaml, which run at the same time. */
export const validationJobs: readonly ValidationJob[] = [
  {
    id: 'checks',
    steps: [
      'Check version',
      'Validate',
      'Check test reports',
      'Upload validation reports',
    ],
    reports: [],
  },
  {
    id: 'unit',
    shards: 2,
    steps: ['Unit tests', 'Check test reports', 'Upload validation reports'],
    reports: [{ name: 'unit', path: 'reports/unit.xml', projects: [] }],
  },
  {
    id: 'component',
    browser: true,
    steps: [
      'Component tests',
      'Check test reports',
      'Upload validation reports',
    ],
    reports: [
      { name: 'component', path: 'reports/component.xml', projects: [] },
    ],
  },
  {
    id: 'e2e-root',
    browser: true,
    shards: 2,
    steps: [
      'Browser acceptance',
      'Check test reports',
      'Upload validation reports',
    ],
    reports: [
      { name: 'browser', path: 'reports/browser.xml', projects: ['chromium'] },
    ],
    projectGroup: 'root',
  },
  {
    id: 'e2e-extras',
    browser: true,
    steps: [
      'Browser acceptance',
      'Check test reports',
      'Upload validation reports',
    ],
    reports: [
      {
        name: 'browser',
        path: 'reports/browser.xml',
        projects: [
          'chromium-subpath',
          'chromium-subpath-update',
          'chromium-dev',
        ],
      },
    ],
    projectGroup: 'extras',
  },
  {
    id: 'journey',
    browser: true,
    steps: [
      'Analytics journey',
      'Check test reports',
      'Upload validation reports',
    ],
    reports: [],
  },
];

/** The reports of the jobs, merged by path with the projects of all of them. */
export const mergeReports = (
  jobs: readonly ValidationJob[]
): RequiredReport[] => {
  const byPath = new Map<string, RequiredReport>();
  for (const report of jobs.flatMap((job) => job.reports)) {
    const earlier = byPath.get(report.path);
    byPath.set(report.path, {
      name: earlier?.name ?? report.name,
      path: report.path,
      projects: [
        ...new Set([...(earlier?.projects ?? []), ...report.projects]),
      ],
    });
  }
  return [...byPath.values()];
};

/** Every report of the contract: what `pnpm validate:extended` produces. */
export const requiredReports: readonly RequiredReport[] =
  mergeReports(validationJobs);

/**
 * Names a reports artifact after the PR head that was tested and the run
 * attempt that produced it, so a rerun never reuses an older attempt's files,
 * and after the job and, if it has one, the shard that uploaded it.
 */
export const artifactName = (
  headSha: string,
  runAttempt: number | string,
  job: string,
  shard?: number | string
) =>
  [`validation-${headSha}-attempt-${runAttempt}`, job, shard]
    .filter((part) => part !== undefined)
    .join('-');

/** One check run of a validation job: the job itself, or one of its shards. */
export interface ValidationRun {
  job: ValidationJob;
  shard?: number;
  /** The check run name: `<id>`, or `<id> (<n>)` for shard n. */
  name: string;
  /** The reports artifact that this check run uploads. */
  artifact: string;
}

/** Every check run that validation must produce for a PR head and attempt. */
export const validationRuns = (
  headSha: string,
  runAttempt: number | string,
  jobs: readonly ValidationJob[] = validationJobs
): ValidationRun[] =>
  jobs.flatMap((job) =>
    job.shards === undefined
      ? [
          {
            job,
            name: job.id,
            artifact: artifactName(headSha, runAttempt, job.id),
          },
        ]
      : Array.from({ length: job.shards }, (_, index) => ({
          job,
          shard: index + 1,
          name: `${job.id} (${index + 1})`,
          artifact: artifactName(headSha, runAttempt, job.id, index + 1),
        }))
  );

/** GitHub lists at most this many changed files of a comparison. */
export const maxComparedFiles = 300;

/**
 * The files that no browser job reads. Add a path only with proof:
 * tests/pr-assessment.test.ts follows what the browser jobs load and fails when
 * they reach a path that matches. Every other path, also a new one, runs them.
 */
const unreadByBrowserJobs: readonly RegExp[] = [
  // Documentation. The app and the browser tests only link to it. Only Markdown
  // files match. The dev server of e2e-extras scans every HTML file in the
  // repository for dependencies, a glob that the test cannot follow, and
  // .agents/ holds the background.png that e2e/release-image.spec.ts draws.
  /^[^/]+\.md$/,
  /^docs\/.+\.md$/,
  /^\.agents\/.+\.md$/,
  // Tests that only the unit job runs. `pnpm test:browser` includes only
  // src/**/*.browser.test.*, and Playwright reads its tests from e2e/. The
  // helpers and the setup files beside these tests do not match.
  /^tests\/.+\.test\.ts$/,
  /^scripts\/ga\/[\w-]+\.test\.mjs$/,
  // Scripts of `pnpm validate`, `pnpm lint` and `pnpm metrics`, which only the
  // checks job runs. ESLint alone loads the rules, and only that job installs
  // the tools.
  /^scripts\/ci\/(?:check-budgets|check-bundle|check-declarations|lint|lint-shell|metrics|validate)\.mts$/,
  /^scripts\/eslint\/ergogen-rules\.mjs$/,
  /^scripts\/install-ci-tools\.sh$/,
  // Scripts that no job of ci.yaml runs: people, Git hooks, and the deployment,
  // mutation and title workflows do.
  /^scripts\/ci\/(?:assess-pr|check-deploy-engine|check-settings|check-survivors|check-title|deploy-engine|setup-worktree|smoke-site|validate-changed)\.mts$/,
  /^scripts\/ci\/without-git-env\.sh$/,
  /^scripts\/ga\/(?:collect-event-parameters|ga-admin|ga-config|plan)\.mjs$/,
  /^scripts\/generate-previews\.js$/,
  /^scripts\/release\/health\.mts$/,
];

/** A changed path, with its Git file mode before and after the change. */
export interface ChangedFile {
  path: string;
  /** Six octal digits each, or absentMode on the side without the file. */
  modes: readonly [before: string, after: string];
}

/** The mode that Git lists for a file on the side where it does not exist. */
export const absentMode = '000000';

/**
 * Whether the path is a regular file on each side that has it. A symbolic link
 * (120000) named docs/a.md can lead the scan of the dev server to HTML files,
 * so it skips nothing, and neither does any other mode.
 */
const isRegularFile = ({ modes }: ChangedFile) => {
  const present = modes.filter((mode) => mode !== absentMode);
  return (
    present.length > 0 &&
    present.every((mode) => mode === '100644' || mode === '100755')
  );
};

/**
 * Whether this is one path as Git lists it. The patterns read only its start
 * or its end, so they would match a list of paths, or one that leaves docs/.
 */
const isPlainPath = (path: string) =>
  !/[\p{Cc}\\]/u.test(path) &&
  path.split('/').every((part) => !['', '.', '..'].includes(part));

/**
 * The ids of the validation jobs that a change of exactly these files may skip:
 * every browser job, or none. An empty list, or one as long as a comparison
 * that GitHub cuts off, may hide a file, so it skips none.
 */
export const skippableJobs = (changed: readonly ChangedFile[]): string[] =>
  changed.length > 0 &&
  changed.length < maxComparedFiles &&
  changed.every(
    (file) =>
      isRegularFile(file) &&
      isPlainPath(file.path) &&
      unreadByBrowserJobs.some((pattern) => pattern.test(file.path))
  )
    ? validationJobs.filter((job) => job.browser).map((job) => job.id)
    : [];

/** The object ID that Git lists for a file that is absent or not stored. */
const nullId = '0'.repeat(40);

/**
 * The files that `git diff --raw --no-abbrev --no-renames -z` lists, as pairs
 * of `:<mode> <mode> <object> <object> <status>` and a path that each end with
 * a NUL. Returns none when any part of the input is not such a pair, when an
 * object ID is not a full SHA-1 of 40 digits, or is null on a side that has the
 * file or the reverse, or when a status is not the one that its modes call for:
 * A for an added file, D for a deleted one and M for a modified one. T, a
 * changed file type, also returns none, because one of its sides is not a
 * regular file.
 */
const parseRawDiff = (input: string): ChangedFile[] => {
  const parts = input.split('\0');
  // What follows the last NUL. It is not empty when the input is cut off.
  if (parts.pop() !== '' || parts.length % 2 !== 0) return [];
  const files: ChangedFile[] = [];
  for (let index = 0; index < parts.length; index += 2) {
    const [, before, after, oldId, newId, status] =
      /^:([0-7]{6}) ([0-7]{6}) ([0-9a-f]{40}) ([0-9a-f]{40}) ([ADM])$/.exec(
        parts[index] ?? ''
      ) ?? [];
    const path = parts[index + 1];
    if (!before || !after || path === undefined) return [];
    if ((before === absentMode) !== (oldId === nullId)) return [];
    if ((after === absentMode) !== (newId === nullId)) return [];
    const expected =
      before === absentMode ? 'A' : after === absentMode ? 'D' : 'M';
    if (status !== expected) return [];
    files.push({ path, modes: [before, after] });
  }
  return files;
};

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const files = parseRawDiff(await text(process.stdin));
  process.stdout.write(`browser=${skippableJobs(files).length === 0}\n`);
}
