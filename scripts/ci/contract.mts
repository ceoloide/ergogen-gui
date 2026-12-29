// The pull request validation contract. CI's report check, the read-only
// assessor and the proposed ruleset all read it, and
// tests/workflow-security.test.ts checks that ci.yaml, playwright.config.mts
// and the ruleset proposal agree with it. Change them together.

/** The only workflow whose runs count as pull request validation. */
export const workflowPath = '.github/workflows/ci.yaml';

/**
 * The job, and therefore the check run name, that branch rules require. It is
 * not a validation job: it passes only when every validation job succeeded.
 */
export const requiredJob = 'lint-and-test';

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
