// @vitest-environment node
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { globSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import JSZip from 'jszip';
import { describe, expect, it } from 'vitest';
import {
  assessPullRequest,
  renderAssessment,
  type GitHubReader,
} from '../scripts/ci/assess-pr.mts';
import {
  changesJob,
  maxComparedFiles,
  requiredJob,
  skippableJobs,
  validationRuns,
} from '../scripts/ci/contract.mts';
import { defined } from './defined';

// tests/ci/github holds real GitHub REST responses, reduced to the fields the
// assessor reads: PR #238, CI run 43552613099 that tested its final head
// (passed), and CI run 43472356159 from PR #217 (failed installing the
// browser). Reports come from tests/ci/reports.
const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (path: string) =>
  readFileSync(join(projectRoot, 'tests/ci', path), 'utf8');
const api = <T>(name: string) => JSON.parse(read(`github/${name}.json`)) as T;

// The recorded fields that the tests change, typed for those changes.
interface Pull {
  state: string;
  head: { sha: string };
  base: { sha: string; ref: string };
}
interface Run {
  id: number;
  path: string;
  status: string;
  conclusion: string | null;
  head_sha: string;
  run_attempt?: number;
  run_started_at: string;
}
interface Step {
  name: string;
  status?: string;
  conclusion: string;
  number?: number;
}
interface Job {
  id: number;
  name: string;
  html_url: string;
  conclusion: string;
  steps: Step[];
}
interface Check {
  id: number;
  details_url: string;
  app: { id: number; slug: string };
}
interface Artifact {
  id: number;
  name: string;
  digest: string;
  expired: boolean;
  workflow_run: { id: number };
}
interface Responses {
  pull: Pull;
  runs: { workflow_runs: Run[] };
  jobs: { jobs: Job[] };
  'check-runs': { check_runs: Check[] };
  artifacts: { artifacts: Artifact[] };
  'tested-commit': { parents: { sha: string }[] };
}
/** The fields of a comparison of two commits that the assessor reads. */
interface ChangedFile {
  filename: string;
  previous_filename?: string;
}
interface Comparison {
  status: string;
  files: ChangedFile[];
}
/** The files of a commit, as the Git trees API lists them. */
interface Tree {
  truncated: boolean;
  tree: { path: string; mode: string }[];
}
const recorded = <K extends keyof Responses>(name: K) =>
  api<Responses[K]>(name);

const repo = 'ceoloide/ergogen-gui';
const head = 'f5d30bd0ab85e91863ac259e94b3a7ce853640b9';
const base = 'c6eb0718b66629dbf27dd7f1784baeeb9931e2e1';
const tested = '8dbd3992c61ea57d564efe5f18b66d465a200960';
/** The tip of main in the scenarios where it moved after CI ran. */
const movedBase = 'c'.repeat(40);
const runId = 43552613099;
/** The recorded job, which is the required job in the scenario. */
const jobId = 132318234329;
/** The recorded artifact, which the first check run uploads. */
const artifactId = 14096694474;
const contractRuns = validationRuns(head, 1);
/** The id of the artifact that a check run uploads in the scenario. */
const artifactIdOf = (run: string) =>
  artifactId + contractRuns.findIndex(({ name }) => name === run);

/** The reports artifact of one check run, as uploaded and as listed. */
interface Upload {
  /** The check run that uploaded it. */
  run: string;
  artifact: Artifact;
  files: Record<string, string>;
  /** Replace the downloaded archive, keeping the published digest. */
  tamper?: (zip: Uint8Array) => Uint8Array;
}

const files = (...paths: string[]): ChangedFile[] =>
  paths.map((filename) => ({ filename }));
/** The tree of a commit that holds these paths, as regular files. */
const treeOf = (paths: string[], mode = '100644'): Tree => ({
  truncated: false,
  tree: paths.map((path) => ({ path, mode })),
});
const manyFiles = (count: number) =>
  files(...Array.from({ length: count }, (_, index) => `docs/${index}.md`));

/**
 * The real responses as they would read for PR #238 just before it merged,
 * under this contract. The recorded run predates the contract and ran one
 * job, so the PR is open again, the recorded job becomes the required job
 * with its one step, each check run of the contract is a copy of it with the
 * steps of its job, and each check run uploads a copy of the recorded
 * artifact with the contract's name, its job's reports and the evidence that
 * `pnpm test:reports --job <id>` writes.
 */
function scenario() {
  const pull = recorded('pull');
  pull.state = 'open';
  const recordedJob = defined(recorded('jobs').jobs[0], 'the recorded job');
  const job = (id: number, name: string, steps: readonly string[]): Job => ({
    ...structuredClone(recordedJob),
    id,
    name,
    html_url: recordedJob.html_url.replace(String(jobId), String(id)),
    steps: ['Set up job', ...steps, 'Complete job'].map((step, index) => ({
      name: step,
      status: 'completed',
      conclusion: 'success',
      number: index + 1,
    })),
  });
  const jobs = recorded('jobs');
  jobs.jobs = [
    job(jobId - 1, changesJob, ['Classify the change']),
    ...contractRuns.map((run, index) =>
      job(jobId + 1 + index, run.name, run.job.steps)
    ),
    job(jobId, requiredJob, ['Require every validation job to succeed']),
  ];
  const recordedArtifact = defined(
    recorded('artifacts').artifacts[0],
    'the recorded artifact'
  );
  const uploads = contractRuns.map((run, index): Upload => ({
    run: run.name,
    artifact: {
      ...structuredClone(recordedArtifact),
      id: artifactId + index,
      name: run.artifact,
    },
    files: {
      ...Object.fromEntries(
        run.job.reports.map((report) => [report.path, read(report.path)])
      ),
      'reports/evidence.json': JSON.stringify({
        schema: 2,
        job: run.job.id,
        pullRequest: 238,
        headSha: head,
        baseSha: base,
        testedSha: tested,
        runId,
        runAttempt: 1,
      }),
    },
  }));
  return {
    pull,
    pullAfter: undefined as Pull | undefined,
    /** The tip of main, and as read again at the end. */
    main: base,
    mainAfter: undefined as string | undefined,
    /** What main changed since the tested base, once it moved. */
    baseMove: { status: 'ahead', files: files('README.md') } as Comparison,
    /** The files that the PR changes. */
    pullFiles: files('src/a.ts'),
    /** The trees of the merge base and the head, when not of regular files. */
    baseTree: undefined as Tree | undefined,
    headTree: undefined as Tree | undefined,
    runs: recorded('runs'),
    /** The runs as read again at the end, or the error that read raises. */
    runsAfter: undefined as { workflow_runs: Run[] } | Error | undefined,
    jobs,
    checks: recorded('check-runs'),
    uploads,
    testedCommit: recorded('tested-commit'),
  };
}
type Scenario = ReturnType<typeof scenario>;

/** Moves main on after CI tested the merge, by default to other files. */
const moveBase = (world: Scenario, move: Partial<Comparison> = {}) => {
  world.main = movedBase;
  Object.assign(world.baseMove, move);
};

/** The one recorded CI run in a response that lists runs. */
const runOf = (runs: Responses['runs']) =>
  defined(runs.workflow_runs[0], 'the recorded run');
const jobOf = (world: Scenario, name: string) =>
  world.jobs.jobs.find((job) => job.name === name)!;
const uploadOf = (world: Scenario, run: string) =>
  world.uploads.find((upload) => upload.run === run)!;
/** Changes the evidence in the artifact of one check run. */
const changeEvidence = (
  world: Scenario,
  run: string,
  change: (evidence: Record<string, unknown>) => Record<string, unknown>
) => {
  const { files } = uploadOf(world, run);
  files['reports/evidence.json'] = JSON.stringify(
    change(JSON.parse(defined(files['reports/evidence.json'], 'the evidence')))
  );
};

const browserJobs = ['component', 'e2e-root', 'e2e-extras', 'journey'];
/** The job that GitHub lists for a skipped job, with or without shards. */
const skippedNames: Record<string, string> = {
  component: 'component',
  // GitHub skips a matrix job before it reads the matrix.
  'e2e-root': 'e2e-root (${{ matrix.shard }})',
  'e2e-extras': 'e2e-extras',
  journey: 'journey',
};
/**
 * Skips a job as GitHub does: one job without steps replaces its check runs,
 * and it uploads no artifact.
 */
const skipJob = (
  world: Scenario,
  id: string,
  name = skippedNames[id] ?? id
) => {
  const runs = contractRuns.filter(({ job }) => job.id === id);
  const names = runs.map((run) => run.name);
  const skipped: Job = {
    ...structuredClone(jobOf(world, defined(names[0], 'a check run'))),
    name,
    conclusion: 'skipped',
    steps: [],
  };
  world.jobs.jobs = [
    ...world.jobs.jobs.filter((job) => !names.includes(job.name)),
    skipped,
  ];
  world.uploads = world.uploads.filter(({ run }) => !names.includes(run));
  return skipped;
};
/** A PR of a document whose browser jobs CI skipped. */
const skipBrowserJobs = (world: Scenario) => {
  world.pullFiles = files('docs/state-machines.md');
  browserJobs.forEach((id) => skipJob(world, id));
};

/**
 * One job as GitHub listed it for CI run 53182009088, attempt 1, of PR #809,
 * which added only a document, reduced to the fields the assessor reads. Every
 * listed step succeeded.
 */
const listedJob = (
  id: number,
  name: string,
  conclusion: 'success' | 'skipped',
  steps: string[] = []
) => ({
  id,
  name,
  status: 'completed',
  conclusion,
  run_attempt: 1,
  head_sha: '4f5d1c0d188acb26c9475e3afebe79563a691742',
  html_url: `https://github.com/ceoloide/ergogen-gui/actions/runs/53182009088/job/${id}`,
  steps: steps.map((step) => ({ name: step, conclusion: 'success' })),
});
const unitSteps = [
  'Set up job',
  'Checkout',
  'Install pnpm',
  'Setup Node',
  'Install locked dependencies',
  'Unit tests',
  'Check test reports',
  'Upload validation reports',
  'Post Setup Node',
  'Post Install pnpm',
  'Post Checkout',
  'Complete job',
];
const listedJobs = [
  listedJob(164687655117, 'changes', 'success', [
    'Set up job',
    'Checkout the base',
    'Setup Node',
    'Classify the change',
    'Post Setup Node',
    'Post Checkout the base',
    'Complete job',
  ]),
  listedJob(164687655331, 'unit (2)', 'success', unitSteps),
  listedJob(164687655343, 'unit (1)', 'success', unitSteps),
  listedJob(164687655529, 'checks', 'success', [
    'Set up job',
    'Checkout',
    'Install pnpm',
    'Setup Node',
    'Install locked dependencies',
    'Check version',
    'Install validation tools',
    'Validate',
    'Check test reports',
    'Upload validation reports',
    'Post Setup Node',
    'Post Install pnpm',
    'Post Checkout',
    'Complete job',
  ]),
  listedJob(164687754729, 'journey', 'skipped'),
  listedJob(164687755305, 'component', 'skipped'),
  listedJob(164687755323, 'e2e-root (${{ matrix.shard }})', 'skipped'),
  listedJob(164687756216, 'e2e-extras', 'skipped'),
  listedJob(164688265147, 'lint-and-test', 'success', [
    'Set up job',
    'Require every validation job to succeed',
    'Complete job',
  ]),
];

/** Answers exactly these REST paths, in order for repeated reads. */
function serve(
  responses: Record<string, unknown[]>,
  downloads: Record<string, Uint8Array> = {}
) {
  const requests: string[] = [];
  const github: GitHubReader = {
    json: async (path) => {
      requests.push(path);
      const answers = responses[path];
      if (!answers) throw new Error(`unexpected request ${path}`);
      const answer = answers.length > 1 ? answers.shift() : answers[0];
      if (answer instanceof Error) throw answer;
      return structuredClone(answer);
    },
    bytes: async (path) => {
      requests.push(path);
      if (!downloads[path]) throw new Error(`unexpected download ${path}`);
      return downloads[path];
    },
  };
  return { github, requests };
}

async function assess(world: Scenario, allowClosed = false) {
  const at = `repos/${repo}`;
  const downloads: Record<string, Uint8Array> = {};
  for (const { artifact, files, tamper } of world.uploads) {
    const archive = new JSZip();
    for (const [path, content] of Object.entries(files)) {
      archive.file(path, content);
    }
    const zip = await archive.generateAsync({ type: 'uint8array' });
    // The published digest describes the archive as uploaded.
    artifact.digest = `sha256:${createHash('sha256').update(zip).digest('hex')}`;
    downloads[`${at}/actions/artifacts/${artifact.id}/zip`] = tamper
      ? tamper(zip)
      : zip;
  }
  const selected = world.runs.workflow_runs.reduce((newest, run) =>
    run.id > newest.id ? run : newest
  );
  const sha = world.pull.head.sha;
  const runPath = `${at}/actions/runs/${selected.id}`;
  // GitHub lists the artifacts of the run with the name asked for.
  const artifactLists = Object.fromEntries(
    validationRuns(sha, selected.run_attempt ?? 1).map(({ artifact }) => [
      `${runPath}/artifacts?name=${artifact}&per_page=100`,
      [
        {
          artifacts: world.uploads
            .map((upload) => upload.artifact)
            .filter(({ name }) => name === artifact),
        },
      ],
    ])
  );
  const mergeBase = { merge_base_commit: { sha: base } };
  const { github, requests } = serve(
    {
      [`${at}/pulls/238`]: [world.pull, world.pullAfter ?? world.pull],
      [`${at}/git/ref/heads/main`]: [world.main, world.mainAfter ?? world.main]
        // GitHub answers with the commit that the branch points to.
        .map((sha) => ({ object: { type: 'commit', sha } })),
      [`${at}/compare/${base}...${movedBase}`]: [
        { ...world.baseMove, ...mergeBase },
      ],
      ...Object.fromEntries(
        [base, movedBase].map((from) => [
          `${at}/compare/${from}...${sha}`,
          [{ status: 'diverged', files: world.pullFiles, ...mergeBase }],
        ])
      ),
      // A file that the PR renames is only in the tree of its side.
      [`${at}/git/trees/${base}?recursive=1`]: [
        world.baseTree ??
          treeOf(
            (world.pullFiles ?? []).map(
              ({ filename, previous_filename }) => previous_filename ?? filename
            )
          ),
      ],
      [`${at}/git/trees/${sha}?recursive=1`]: [
        world.headTree ??
          treeOf((world.pullFiles ?? []).map(({ filename }) => filename)),
      ],
      [`${at}/actions/workflows/ci.yaml/runs?head_sha=${sha}&event=pull_request&per_page=100`]:
        [world.runs, world.runsAfter ?? world.runs],
      [`${runPath}/attempts/${selected.run_attempt}/jobs?per_page=100`]: [
        world.jobs,
      ],
      [`${at}/commits/${sha}/check-runs?check_name=lint-and-test&filter=latest&per_page=100`]:
        [world.checks],
      ...artifactLists,
      [`${at}/commits/${tested}`]: [world.testedCommit],
    },
    downloads
  );
  const result = await assessPullRequest(github, {
    repo,
    pullRequest: 238,
    allowClosed,
  });
  return { result, requests };
}

describe('PR assessment', () => {
  it('passes the verified head with green checks and valid reports', async () => {
    // Act
    const { result, requests } = await assess(scenario());

    // Assert
    expect(result.problems).toEqual([]);
    expect(result).toMatchObject({
      passed: true,
      headSha: head,
      baseSha: base,
      testedSha: tested,
      testedBaseSha: base,
      run: { id: runId, attempt: 1 },
      jobs: contractRuns.map(({ name }) => ({ name })),
      artifacts: contractRuns.map(({ artifact }, index) => ({
        id: artifactId + index,
        name: artifact,
      })),
    });
    // The unit shards each write a unit report, the component job a component
    // report, and the e2e jobs each a browser report; the checks and journey
    // jobs write none.
    expect(
      result.reports.map(({ job, path, summary }) => [
        job,
        path,
        summary?.tests,
      ])
    ).toEqual([
      ['unit (1)', 'reports/unit.xml', 11],
      ['unit (2)', 'reports/unit.xml', 11],
      ['component', 'reports/component.xml', 4],
      ['e2e-root (1)', 'reports/browser.xml', 25],
      ['e2e-root (2)', 'reports/browser.xml', 25],
      ['e2e-extras', 'reports/browser.xml', 25],
    ]);
    // Reads only; the newest run and then the PR and the tip of main are read
    // again last to detect a rerun, a push, a retarget, a close or a merge
    // into main during the assessment.
    expect(requests.slice(-2)).toEqual(requests.slice(0, 2));
    expect(requests.at(-3)).toBe(requests.at(2));
    expect(renderAssessment(result)).toContain(`PR #238 in ${repo}: PASSED`);
  });

  it('passes when main moved on and changed no file of the PR', async () => {
    // Arrange: GitHub leaves base.sha of an open PR at the tip of main when
    // the PR was last pushed to, so only the branch shows the move.
    const world = scenario();
    moveBase(world, { files: manyFiles(299) });

    // Act
    const { result } = await assess(world);

    // Assert
    expect(result.problems).toEqual([]);
    expect(result).toMatchObject({
      passed: true,
      baseSha: movedBase,
      testedBaseSha: base,
    });
  });

  it('accepts evidence that names no job', async () => {
    // Arrange: schema 1 evidence, as pnpm test:reports wrote before --job.
    const world = scenario();
    changeEvidence(world, 'unit (1)', (evidence) => {
      delete evidence.job;
      return { ...evidence, schema: 1 };
    });

    // Act
    const { result } = await assess(world);

    // Assert
    expect(result.problems).toEqual([]);
    expect(result.passed).toBe(true);
  });

  it('reports the original merged PR as merged, not as passing', async () => {
    // Arrange
    const world = scenario();
    world.pull.state = 'closed';

    // Act
    const strict = await assess(world);
    const audit = await assess(scenario(), true);

    // Assert
    expect(strict.result.passed).toBe(false);
    expect(strict.result.problems).toContain('PR #238 is closed, not open');
    expect(audit.result.passed).toBe(true);
  });

  it.each([
    ['documentation', files('docs/rule-checks.md', 'README.md')],
    [
      'a node-only test and its script',
      files('tests/lint.test.ts', 'scripts/ci/lint.mts'),
    ],
  ])('passes when the browser jobs skipped for %s', async (_case, changed) => {
    // Arrange: main moved on, so the change is read against its current tip.
    const world = scenario();
    skipBrowserJobs(world);
    world.pullFiles = changed;
    moveBase(world, { files: files('src/a.ts') });

    // Act
    const { result } = await assess(world);

    // Assert
    expect(result.problems).toEqual([]);
    expect(result.passed).toBe(true);
    expect(result.skippedJobs).toEqual(browserJobs);
    expect(result.jobs.map(({ name }) => name)).toEqual([
      'checks',
      'unit (1)',
      'unit (2)',
    ]);
    expect(renderAssessment(result)).toContain('Skipped:        journey');
  });

  it('passes the jobs that GitHub listed for a documentation-only PR', async () => {
    // Arrange: the listed jobs, moved to the head of the scenario, with the
    // check run of their required job.
    const world = scenario();
    skipBrowserJobs(world);
    world.pullFiles = files('docs/records/ci-skip-probe.md');
    world.jobs.jobs = listedJobs.map((job) => ({ ...job, head_sha: head }));
    defined(world.checks.check_runs[0], 'the check run').id = jobOf(
      world,
      requiredJob
    ).id;

    // Act
    const { result } = await assess(world);

    // Assert
    expect(result.problems).toEqual([]);
    expect(result.passed).toBe(true);
    expect(result.skippedJobs).toEqual(browserJobs);
    expect(result.jobs.map(({ id }) => id)).toEqual([
      164687655529, 164687655343, 164687655331,
    ]);
  });

  it('passes when a browser job that could skip ran', async () => {
    // Arrange: one skipped job named as its first shard, and the rest ran.
    const world = scenario();
    world.pullFiles = files('docs/state-machines.md');
    skipJob(world, 'e2e-root', 'e2e-root (1)');

    // Act
    const { result } = await assess(world);

    // Assert
    expect(result.problems).toEqual([]);
    expect(result.skippedJobs).toEqual(['e2e-root']);
  });

  it('passes when the browser jobs skipped for added, renamed and removed documentation', async () => {
    // Arrange: each of these files is missing from one of the two trees.
    const world = scenario();
    skipBrowserJobs(world);
    world.pullFiles = [
      ...files('docs/added.md', 'docs/removed.md'),
      { filename: 'docs/new.md', previous_filename: 'docs/old.md' },
    ];
    world.baseTree = treeOf(['docs/removed.md', 'docs/old.md']);
    world.headTree = treeOf(['docs/added.md', 'docs/new.md']);

    // Act
    const { result } = await assess(world);

    // Assert
    expect(result.problems).toEqual([]);
    expect(result.skippedJobs).toEqual(browserJobs);
  });

  it('cannot run when GitHub lists no files of a PR with skipped jobs', async () => {
    // Arrange
    const world = scenario();
    skipBrowserJobs(world);
    world.pullFiles = undefined as unknown as ChangedFile[];

    // Act and assert
    await expect(assess(world)).rejects.toThrow(
      'comparison.files is not an array'
    );
  });

  type Case = [string, (world: Scenario) => void, string];
  const cases: Case[] = [
    [
      'a newer head without a CI run (stale evidence)',
      (world) => {
        world.pull.head.sha = 'a'.repeat(40);
        runOf(world.runs).head_sha = head;
      },
      `no .github/workflows/ci.yaml pull_request run exists for head ${'a'.repeat(40)}`,
    ],
    [
      'a run of another workflow file named CI',
      (world) => {
        runOf(world.runs).path = '.github/workflows/spoof.yaml';
      },
      `no .github/workflows/ci.yaml pull_request run exists for head ${head}`,
    ],
    [
      'a pending run',
      (world) => {
        runOf(world.runs).status = 'in_progress';
        runOf(world.runs).conclusion = null;
      },
      `run ${runId} attempt 1 is still in_progress`,
    ],
    [
      'a cancelled run',
      (world) => {
        runOf(world.runs).conclusion = 'cancelled';
        jobOf(world, 'e2e-root (2)').conclusion = 'cancelled';
        jobOf(world, requiredJob).conclusion = 'failure';
      },
      'job e2e-root (2) concluded cancelled',
    ],
    [
      'a skipped required job in a green run',
      (world) => {
        jobOf(world, requiredJob).conclusion = 'skipped';
      },
      'job lint-and-test concluded skipped',
    ],
    [
      'skipped browser jobs of a PR that also changes the app',
      (world) => {
        skipBrowserJobs(world);
        world.pullFiles = files('docs/state-machines.md', 'src/a.ts');
      },
      'job component concluded skipped',
    ],
    [
      'skipped browser jobs of a PR that moves an app file to the docs',
      (world) => {
        skipBrowserJobs(world);
        world.pullFiles = [
          { filename: 'docs/a.md', previous_filename: 'public/a.md' },
        ];
      },
      'job journey concluded skipped',
    ],
    [
      'skipped browser jobs of a PR without changed files',
      (world) => {
        skipBrowserJobs(world);
        world.pullFiles = [];
      },
      'job component concluded skipped',
    ],
    [
      'skipped browser jobs of a PR with as many files as GitHub lists at most',
      (world) => {
        skipBrowserJobs(world);
        world.pullFiles = manyFiles(300);
      },
      'job component concluded skipped',
    ],
    [
      'skipped browser jobs of a PR whose cut-off list repeats a file',
      (world) => {
        skipBrowserJobs(world);
        world.pullFiles = manyFiles(300).fill({ filename: 'docs/a.md' });
      },
      'job component concluded skipped',
    ],
    [
      'skipped browser jobs of a PR that adds a symbolic link to the docs',
      (world) => {
        skipBrowserJobs(world);
        world.pullFiles = files('docs/link.md');
        world.baseTree = treeOf([]);
        world.headTree = treeOf(['docs/link.md'], '120000');
      },
      'job component concluded skipped',
    ],
    [
      'skipped browser jobs of a PR that replaces a symbolic link in the docs',
      (world) => {
        skipBrowserJobs(world);
        world.pullFiles = files('docs/link.md');
        world.baseTree = treeOf(['docs/link.md'], '120000');
      },
      'job component concluded skipped',
    ],
    [
      'skipped browser jobs of a PR with a changed file in neither tree',
      (world) => {
        skipBrowserJobs(world);
        world.baseTree = treeOf(['README.md']);
        world.headTree = treeOf(['README.md']);
      },
      'job component concluded skipped',
    ],
    [
      'skipped browser jobs of a PR whose head tree GitHub cuts off',
      (world) => {
        skipBrowserJobs(world);
        world.headTree = {
          ...treeOf(['docs/state-machines.md']),
          truncated: true,
        };
      },
      'job component concluded skipped',
    ],
    [
      'skipped browser jobs of a PR whose base tree GitHub cuts off',
      (world) => {
        skipBrowserJobs(world);
        world.baseTree = { ...treeOf([]), truncated: true };
      },
      'job component concluded skipped',
    ],
    [
      'a skipped unit job of a PR that changes only documentation',
      (world) => {
        skipBrowserJobs(world);
        skipJob(world, 'unit', 'unit (${{ matrix.shard }})');
      },
      'job unit (${{ matrix.shard }}) concluded skipped',
    ],
    [
      'a skipped checks job of a PR that changes only documentation',
      (world) => {
        skipBrowserJobs(world);
        skipJob(world, 'checks');
      },
      'job checks concluded skipped',
    ],
    [
      'a skipped job that the contract does not name',
      (world) => {
        skipBrowserJobs(world);
        skipJob(world, 'journey', 'journey-extra');
      },
      'job journey-extra concluded skipped',
    ],
    [
      'a browser job that skipped twice',
      (world) => {
        skipBrowserJobs(world);
        world.jobs.jobs.push(structuredClone(jobOf(world, 'component')));
      },
      'job component concluded skipped',
    ],
    [
      'a skipped shard beside a green one',
      (world) => {
        world.pullFiles = files('docs/state-machines.md');
        jobOf(world, 'e2e-root (1)').conclusion = 'skipped';
      },
      'job e2e-root (1) concluded skipped',
    ],
    [
      'a cancelled browser job that could have skipped',
      (world) => {
        skipBrowserJobs(world);
        jobOf(world, 'component').conclusion = 'cancelled';
      },
      'job component concluded cancelled',
    ],
    [
      'a browser job that could skip and is missing',
      (world) => {
        skipBrowserJobs(world);
        world.jobs.jobs = world.jobs.jobs.filter(
          ({ name }) => name !== 'journey'
        );
      },
      'attempt 1 has 0 journey jobs',
    ],
    [
      'a failed shard behind a green required job',
      (world) => {
        jobOf(world, 'unit (2)').conclusion = 'failure';
      },
      'job unit (2) concluded failure',
    ],
    [
      'a run without one shard',
      (world) => {
        world.jobs.jobs = world.jobs.jobs.filter(
          (job) => job.name !== 'e2e-root (2)'
        );
      },
      'attempt 1 has 0 e2e-root (2) jobs',
    ],
    [
      'a green job without the browser step',
      (world) => {
        const job = jobOf(world, 'e2e-extras');
        job.steps = job.steps.filter(
          (step) => step.name !== 'Browser acceptance'
        );
      },
      'e2e-extras has 0 "Browser acceptance" steps',
    ],
    [
      'a green job without the version check',
      (world) => {
        const job = jobOf(world, 'checks');
        job.steps = job.steps.filter((step) => step.name !== 'Check version');
      },
      'checks has 0 "Check version" steps',
    ],
    [
      'a missing required check run',
      (world) => {
        world.checks.check_runs = [];
      },
      `lint-and-test job ${jobId} is not the latest check on ${head}`,
    ],
    [
      'a same-named check from another workflow',
      (world) => {
        world.checks.check_runs.push({
          ...defined(world.checks.check_runs[0], 'the recorded check'),
          id: 999,
          details_url:
            'https://github.com/ceoloide/ergogen-gui/actions/runs/1/job/999',
        });
      },
      `another lint-and-test check exists on ${head}: https://github.com/ceoloide/ergogen-gui/actions/runs/1/job/999`,
    ],
    [
      'a check with the job id from another app',
      (world) => {
        defined(world.checks.check_runs[0], 'the recorded check').app = {
          id: 1,
          slug: 'spoof',
        };
      },
      `another lint-and-test check exists on ${head}`,
    ],
    [
      'an artifact from another run',
      (world) => {
        uploadOf(world, 'journey').artifact.workflow_run.id = 1;
      },
      `artifact ${artifactIdOf('journey')} is not from run ${runId} of ${head}`,
    ],
    [
      'an artifact uploaded before the current attempt started',
      (world) => {
        runOf(world.runs).run_started_at = '2026-11-14T04:00:00Z';
      },
      'artifact 14096694474 predates attempt 1',
    ],
    [
      'a rerun whose only artifact is from the first attempt',
      (world) => {
        runOf(world.runs).run_attempt = 2;
      },
      `run ${runId} has 0 artifacts named validation-${head}-attempt-2-checks`,
    ],
    [
      'jobs listed for another attempt',
      (world) => {
        runOf(world.runs).run_attempt = 2;
      },
      `job lint-and-test is not from attempt 2 of ${head}`,
    ],
    [
      'an expired artifact',
      (world) => {
        uploadOf(world, 'e2e-root (2)').artifact.expired = true;
      },
      `artifact ${artifactIdOf('e2e-root (2)')} has expired; rerun the workflow`,
    ],
    [
      'an artifact whose content does not match its digest',
      (world) => {
        uploadOf(world, 'checks').tamper = (zip) => zip.slice(0, -1);
      },
      `artifact ${artifactId} digest`,
    ],
    [
      'a missing unit report',
      (world) => {
        delete uploadOf(world, 'unit (2)').files['reports/unit.xml'];
      },
      'reports/unit.xml is missing',
    ],
    [
      'skipped browser tests in a green job',
      (world) => {
        uploadOf(world, 'e2e-root (1)').files['reports/browser.xml'] = read(
          'reports/browser-skipped.xml'
        );
      },
      'reports/browser.xml skipped 1 tests; the contract allows no skipped tests',
    ],
    [
      'a browser report of e2e-extras without one of its projects',
      (world) => {
        uploadOf(world, 'e2e-extras').files['reports/browser.xml'] = read(
          'reports/browser-skipped.xml'
        );
      },
      'reports/browser.xml has no tests from the chromium-subpath-update project',
    ],
    [
      'an empty unit report',
      (world) => {
        uploadOf(world, 'unit (1)').files['reports/unit.xml'] = read(
          'reports/unit-empty.xml'
        );
      },
      'reports/unit.xml is empty',
    ],
    [
      'evidence written for another attempt',
      (world) => {
        changeEvidence(world, 'e2e-extras', (evidence) => ({
          ...evidence,
          runAttempt: 2,
        }));
      },
      'reports/evidence.json describes another PR, head, run or attempt',
    ],
    [
      'evidence written by another job',
      (world) => {
        changeEvidence(world, 'unit (1)', (evidence) => ({
          ...evidence,
          job: 'checks',
        }));
      },
      `reports/evidence.json of validation-${head}-attempt-1-unit-1 describes job checks`,
    ],
    [
      'a run without the required job',
      (world) => {
        world.jobs.jobs = world.jobs.jobs.filter(
          (job) => job.name !== requiredJob
        );
      },
      'attempt 1 has 0 lint-and-test jobs',
    ],
    [
      'evidence without the tested commit',
      (world) => {
        changeEvidence(world, 'journey', (evidence) => {
          delete evidence.testedSha;
          return evidence;
        });
      },
      'reports/evidence.json does not name the tested commit',
    ],
    [
      'jobs that tested different commits',
      (world) => {
        changeEvidence(world, 'e2e-root (2)', (evidence) => ({
          ...evidence,
          testedSha: 'e'.repeat(40),
        }));
      },
      `the jobs tested different commits: ${tested}, ${'e'.repeat(40)}`,
    ],
    [
      'a tested commit that does not merge this head',
      (world) => {
        defined(world.testedCommit.parents[1], 'the second parent').sha =
          'b'.repeat(40);
      },
      `tested commit ${tested} is not a merge of ${head}`,
    ],
    [
      'a base that does not descend from the tested base',
      (world) => {
        moveBase(world, { status: 'diverged' });
      },
      `CI tested against base ${base}, which is not an ancestor of the current base ${movedBase}; update the branch`,
    ],
    [
      'a base that moved back behind the tested base',
      (world) => {
        moveBase(world, { status: 'behind', files: [] });
      },
      `CI tested against base ${base}, which is not an ancestor of the current base ${movedBase}; update the branch`,
    ],
    [
      'a moved base that changed files of the PR',
      (world) => {
        moveBase(world, {
          files: files('README.md', 'src/b.ts', 'src/a.ts'),
        });
        world.pullFiles = files('src/a.ts', 'src/b.ts', 'src/c.ts');
      },
      `CI tested against base ${base}, but the PR base is now ${movedBase}, and both changed src/a.ts, src/b.ts; update the branch`,
    ],
    [
      'a moved base that renamed a file of the PR',
      (world) => {
        moveBase(world, {
          files: [{ filename: 'src/new.ts', previous_filename: 'src/a.ts' }],
        });
        world.pullFiles = files('src/a.ts');
      },
      `and both changed src/a.ts; update the branch`,
    ],
    [
      'a PR that renamed a file that the moved base changed',
      (world) => {
        moveBase(world, { files: files('src/a.ts') });
        world.pullFiles = [
          { filename: 'src/new.ts', previous_filename: 'src/a.ts' },
        ];
      },
      `and both changed src/a.ts; update the branch`,
    ],
    [
      'a moved base with as many changed files as GitHub lists at most',
      (world) => {
        moveBase(world, { files: manyFiles(300) });
      },
      `CI tested against base ${base}, but the PR base is now ${movedBase}, and GitHub lists at most 300 changed files of a comparison, so an overlap cannot be ruled out; update the branch`,
    ],
    [
      'a moved base and a PR with as many changed files as GitHub lists at most',
      (world) => {
        moveBase(world);
        world.pullFiles = manyFiles(300);
      },
      'so an overlap cannot be ruled out; update the branch',
    ],
    [
      'a base that moved during the assessment',
      (world) => {
        world.mainAfter = movedBase;
      },
      `PR #238 changed during assessment (head ${head}, base ${movedBase}`,
    ],
    [
      'a push during the assessment',
      (world) => {
        world.pullAfter = structuredClone(world.pull);
        world.pullAfter.head.sha = 'd'.repeat(40);
      },
      `PR #238 changed during assessment (head ${'d'.repeat(40)}`,
    ],
    [
      'a PR closed during the assessment',
      (world) => {
        world.pullAfter = structuredClone(world.pull);
        world.pullAfter.state = 'closed';
      },
      'PR #238 changed during assessment',
    ],
    [
      'a PR retargeted during the assessment to a branch at the same commit',
      (world) => {
        world.pullAfter = structuredClone(world.pull);
        world.pullAfter.base.ref = 'release';
      },
      'PR #238 changed during assessment',
    ],
    [
      'a rerun started during the assessment',
      (world) => {
        const runsAfter = structuredClone(world.runs);
        Object.assign(runOf(runsAfter), {
          run_attempt: 2,
          status: 'queued',
          conclusion: null,
        });
        world.runsAfter = runsAfter;
      },
      `the newest run of ${head} changed during assessment (run ${runId} attempt 2 queued null, was run ${runId} attempt 1 completed success)`,
    ],
    [
      'a newer run created during the assessment',
      (world) => {
        const runsAfter = structuredClone(world.runs);
        runsAfter.workflow_runs.push({
          ...runOf(runsAfter),
          id: runId + 1,
          status: 'in_progress',
          conclusion: null,
        });
        world.runsAfter = runsAfter;
      },
      `the newest run of ${head} changed during assessment (run ${runId + 1} attempt 1 in_progress null, was run ${runId} attempt 1 completed success)`,
    ],
  ];
  it.each(cases)('fails for %s', async (_case, change, expected) => {
    // Arrange
    const world = scenario();
    change(world);

    // Act
    const { result } = await assess(world);

    // Assert
    expect(result.passed).toBe(false);
    expect(result.problems.join('\n')).toContain(expected);
  });

  it('fails for the real failed run of PR #217', async () => {
    // Arrange: run 43472356159 and its responses as recorded, with the PR
    // head it tested. It ran the one job of the earlier ci.yaml, so it has
    // none of the check runs of this contract either.
    const failedHead = '7ee6fd1e77e952c3ad5bca921b9d0d581d8ba45f';
    const failedRun = 43472356159;
    const pull = recorded('pull');
    pull.state = 'open';
    pull.head.sha = failedHead;
    const at = `repos/${repo}`;
    const { github } = serve({
      [`${at}/pulls/238`]: [pull],
      [`${at}/git/ref/heads/main`]: [{ object: { sha: base } }],
      [`${at}/actions/workflows/ci.yaml/runs?head_sha=${failedHead}&event=pull_request&per_page=100`]:
        [api<unknown>('failed-runs')],
      [`${at}/actions/runs/${failedRun}/attempts/1/jobs?per_page=100`]: [
        api<unknown>('failed-jobs'),
      ],
    });

    // Act
    const result = await assessPullRequest(github, {
      repo,
      pullRequest: 238,
    });

    // Assert
    expect(result.passed).toBe(false);
    expect(result.problems).toEqual([
      `run ${failedRun} attempt 1 concluded failure`,
      'job lint-and-test concluded failure',
      ...validationRuns(failedHead, 1).map(
        ({ name }) => `attempt 1 has 0 ${name} jobs`
      ),
    ]);
  });

  it('judges the newest run, not an older green one', async () => {
    // Arrange: a later run of the same head (for example after reopening
    // the PR) failed.
    const world = scenario();
    world.runs.workflow_runs.push({
      ...runOf(world.runs),
      id: runId + 1,
      conclusion: 'failure',
    });

    // Act
    const { result } = await assess(world);

    // Assert
    expect(result.passed).toBe(false);
    expect(result.problems.join('\n')).toContain(
      `run ${runId + 1} attempt 1 concluded failure`
    );
  });

  it('audits a PR that merges during the assessment', async () => {
    // Arrange
    const world = scenario();
    world.pullAfter = structuredClone(world.pull);
    world.pullAfter.state = 'closed';

    // Act
    const { result } = await assess(world, true);

    // Assert
    expect(result.problems).toEqual([]);
    expect(result.passed).toBe(true);
  });

  it('cannot run when the final read of the runs fails', async () => {
    // Arrange: an API error, then a changed shape, on the second read.
    const failing = scenario();
    failing.runsAfter = new Error('HTTP 502');
    const reshaped = scenario();
    const runsAfter = structuredClone(reshaped.runs);
    delete runOf(runsAfter).run_attempt;
    reshaped.runsAfter = runsAfter;

    // Act and assert
    await expect(assess(failing)).rejects.toThrow('HTTP 502');
    await expect(assess(reshaped)).rejects.toThrow(
      'run.run_attempt is not a number'
    );
  });

  it('refuses a response whose shape changed', async () => {
    // Arrange
    const world = scenario();
    delete runOf(world.runs).run_attempt;

    // Act and assert
    await expect(assess(world)).rejects.toThrow(
      'run.run_attempt is not a number'
    );
  });
});

const isFile = (path: string) =>
  statSync(join(projectRoot, path), { throwIfNoEntry: false })?.isFile() ??
  false;

/**
 * The repository files that `entries` reach, when each file reaches every file
 * whose path its code names: from its own folder or from the root, as one
 * string or as the arguments of join().
 */
function reachedFrom(entries: string[]): Set<string> {
  const reached = new Set(entries);
  for (const file of reached) {
    if (!/\.(?:[cm]?[jt]sx?|sh|html)$/.test(file)) continue;
    const code = readFileSync(join(projectRoot, file), 'utf8')
      .replace(/^\s*(?:\/\/|\/?\*|#).*$/gm, '')
      .replace(/['"],\s*['"]/g, '/');
    for (const [path] of code.matchAll(/[\w@.-]*(?:\/[\w@.-]+)+/g)) {
      for (const folder of [dirname(file), '.']) {
        ['', '.ts', '.tsx', '.mts', '.js']
          .map((extension) => join(folder, path + extension))
          .filter((found) => !/^(?:\.\.|\/|node_modules)/.test(found))
          .filter(isFile)
          .forEach((found) => reached.add(found));
      }
    }
  }
  return reached;
}

describe('jobs that a change may skip', () => {
  const list = (pattern: string | string[]) =>
    globSync(pattern, { cwd: projectRoot }).filter(isFile).sort();
  /** The jobs that a change of these paths, as regular files, may skip. */
  const skippable = (paths: string[]) =>
    skippableJobs(paths.map((path) => ({ path, modes: ['100644', '100644'] })));
  const skips = (path: string) => skippable([path]).length > 0;

  it('skips every browser job, and never checks or unit', () => {
    expect(
      skippable([
        'README.md',
        'docs/records/background.md',
        '.agents/skills/verify-ergogen-gui/SKILL.md',
        'tests/engine-contract/engine-corpus.test.ts',
        'scripts/ci/assess-pr.mts',
      ])
    ).toEqual(browserJobs);
  });

  it('skips for exactly these scripts', () => {
    expect(list('scripts/**/*').filter(skips)).toEqual([
      'scripts/ci/assess-pr.mts',
      'scripts/ci/check-budgets.mts',
      'scripts/ci/check-bundle.mts',
      'scripts/ci/check-declarations.mts',
      'scripts/ci/check-deploy-engine.mts',
      'scripts/ci/check-settings.mts',
      'scripts/ci/check-survivors.mts',
      'scripts/ci/check-title.mts',
      'scripts/ci/deploy-engine.mts',
      'scripts/ci/lint-shell.mts',
      'scripts/ci/lint.mts',
      'scripts/ci/metrics.mts',
      'scripts/ci/setup-worktree.mts',
      'scripts/ci/smoke-site.mts',
      'scripts/ci/validate-changed.mts',
      'scripts/ci/validate.mts',
      'scripts/ci/without-git-env.sh',
      'scripts/eslint/ergogen-rules.mjs',
      'scripts/ga/collect-event-parameters.mjs',
      'scripts/ga/collect-event-parameters.test.mjs',
      'scripts/ga/ga-admin.mjs',
      'scripts/ga/ga-admin.test.mjs',
      'scripts/ga/ga-config.mjs',
      'scripts/ga/ga-config.test.mjs',
      'scripts/ga/plan.mjs',
      'scripts/ga/plan.test.mjs',
      'scripts/generate-previews.js',
      'scripts/install-ci-tools.sh',
      'scripts/release/health.mts',
    ]);
  });

  it.each([
    'src/app/App.tsx',
    'src/app/Ergogen.test.tsx',
    'src/README.md',
    'public/llms.txt',
    'e2e/app.spec.ts',
    'index.html',
    'patch/patch_ergogen.sh',
    'package.json',
    'pnpm-lock.yaml',
    'vite.config.mts',
    'vitest.config.mts',
    'playwright.config.mts',
    '.github/workflows/ci.yaml',
    '.github/README.md',
    '.agents/skills/ergogen-gui-release-image/background.png',
    // Vite's dev server scans every HTML file in the repository.
    'docs/probe.html',
    'docs/records/probe.html',
    'docs/records/a.md.html',
    'docs/a.png',
    'docs/a.mts',
    'tests/browser-setup.ts',
    'tests/fakeGeneration.ts',
    'tests/ci/reports/browser.xml',
    'scripts/ci/contract.mts',
    'scripts/ci/brand-new.mts',
    'brand-new-folder/file.ts',
  ])('skips nothing for %s', (path) => {
    expect(skippable([path])).toEqual([]);
    expect(skippable(['README.md', path])).toEqual([]);
  });

  it.each([
    'docs//a.md',
    'docs/./a.md',
    'docs/../src/README.md',
    'docs/..\\src\\README.md',
    'AGENTS.md\npackage.json\nREADME.md',
    'AGENTS.md\rpackage.json\rREADME.md',
    'docs/a.md\0src/README.md',
  ])('skips nothing for %j, which is not one plain path', (path) => {
    expect(skippable([path])).toEqual([]);
    expect(skippable(['README.md', path])).toEqual([]);
  });

  it('skips nothing for an empty list or one that may be cut off', () => {
    const paths = (count: number) =>
      manyFiles(count).map(({ filename }) => filename);

    expect(skippable([])).toEqual([]);
    expect(skippable(paths(maxComparedFiles - 1))).toEqual(browserJobs);
    expect(skippable(paths(maxComparedFiles))).toEqual([]);
  });

  it.each([
    ['an added file', '000000', '100644', browserJobs],
    ['a removed script', '100755', '000000', browserJobs],
    // Vite's scan for HTML files follows a link to a folder.
    ['an added symbolic link', '000000', '120000', []],
    ['a file that becomes a symbolic link', '100644', '120000', []],
    ['a symbolic link that becomes a file', '120000', '100644', []],
    ['a submodule', '000000', '160000', []],
    ['a folder', '040000', '040000', []],
    ['a file on neither side', '000000', '000000', []],
    ['an empty mode', '100644', '', []],
  ])('reads the modes of %s', (_case, before, after, jobs) => {
    expect(
      skippableJobs([
        { path: 'README.md', modes: ['100644', '100644'] },
        { path: 'docs/link.md', modes: [before, after] },
      ])
    ).toEqual(jobs);
  });

  it('skips for no file that a browser job reads', () => {
    // Arrange: what the steps of the browser jobs start in ci.yaml. Vite and
    // Vitest load src/, and Playwright loads e2e/.
    const { scripts } = JSON.parse(
      readFileSync(join(projectRoot, 'package.json'), 'utf8')
    ) as { scripts: Record<string, string> };
    const commands = [
      'preinstall',
      'postinstall',
      'build-ergogen',
      'verify',
      'test:reports',
      // e2e/release-image.spec.ts runs it.
      'release:image',
    ].map((name) => defined(scripts[name], name));
    const entries = [
      ...commands.join(' ').matchAll(/[\w-]+(?:\/[\w.-]+)+/g),
    ].map(([path]) => path);

    // Act
    const reached = reachedFrom([
      ...entries,
      ...list(['src/**/*', 'e2e/**/*', 'public/*', 'index.html']),
      ...list([
        '{vite,vitest,playwright}.config.mts',
        'tests/browser-setup.ts',
      ]),
    ]);

    // Assert: it finds imports, commands, URLs and the arguments of join().
    expect([...reached]).toEqual(
      expect.arrayContaining([
        '.agents/skills/ergogen-gui-release-image/background.png',
        'scripts/ci/check-version.mts',
        'scripts/ci/junit.mts',
        'scripts/ci/stamp-build-id.mts',
        'scripts/community-footprints.js',
        'scripts/llms/engine-link.mts',
        'scripts/verify/servers-ready.mts',
      ])
    );
    // The app names this file in the text of a diagnostic and never reads it.
    expect([...reached].filter(skips)).toEqual([
      '.agents/skills/ergogen-gui-diagnostics/SKILL.md',
    ]);
  });

  const oldId = '1f4d8afb'.repeat(5);
  const newId = '89df8913'.repeat(5);
  const noId = '0'.repeat(40);
  /** One file as `git diff --raw --no-abbrev --no-renames -z` lists it. */
  const raw = (
    path: string,
    modes = '100644 100644',
    status = 'M',
    ids = [
      modes.startsWith('000000') ? noId : oldId,
      modes.endsWith('000000') ? noId : newId,
    ].join(' ')
  ) => `:${modes} ${ids} ${status}\0${path}\0`;
  it.each([
    [raw('README.md') + raw('tests/lint.test.ts'), 'browser=false\n'],
    [raw('README.md') + raw('src/a b.ts'), 'browser=true\n'],
    [raw('docs/a.md', '000000 100644', 'A'), 'browser=false\n'],
    [raw('docs/a.md', '100644 000000', 'D'), 'browser=false\n'],
    [raw('docs/link.md', '000000 120000', 'A'), 'browser=true\n'],
    [raw('docs/link.md', '120000 000000', 'D'), 'browser=true\n'],
    [raw('docs/link.md', '100644 120000', 'T'), 'browser=true\n'],
    [raw('docs/link.md', '120000 100644', 'T'), 'browser=true\n'],
    // A status that Git does not define, or that two regular files cannot have.
    [raw('README.md') + raw('docs/a.md', undefined, 'Z'), 'browser=true\n'],
    [raw('docs/a.md', undefined, 'X'), 'browser=true\n'],
    [raw('docs/a.md', undefined, 'U'), 'browser=true\n'],
    [raw('docs/a.md', undefined, 'T'), 'browser=true\n'],
    // A status that contradicts the modes.
    [raw('docs/a.md', undefined, 'A'), 'browser=true\n'],
    [raw('docs/a.md', undefined, 'D'), 'browser=true\n'],
    [raw('docs/a.md', '000000 100644', 'M'), 'browser=true\n'],
    [raw('docs/a.md', '100644 000000', 'M'), 'browser=true\n'],
    [raw('docs/a.md', '000000 100644', 'D'), 'browser=true\n'],
    [raw('docs/a.md', '100644 000000', 'A'), 'browser=true\n'],
    [raw('docs/a.md', '000000 000000', 'A'), 'browser=true\n'],
    // An object ID that is not a full SHA-1: of one digit, abbreviated, one
    // digit too short or too long, and of SHA-256.
    ...['1', '1f4d8afb', oldId.slice(1), `${oldId}1`, '1'.repeat(64)].flatMap(
      (id) => [
        [raw('README.md', undefined, 'M', `${id} ${newId}`), 'browser=true\n'],
        [raw('README.md', undefined, 'M', `${oldId} ${id}`), 'browser=true\n'],
      ]
    ),
    [raw('README.md', undefined, 'M', oldId), 'browser=true\n'],
    // Zeros, which mean that Git does not know the object, for a file that is
    // there, and an object for a file that is not.
    [raw('docs/a.md', undefined, 'M', `${oldId} ${noId}`), 'browser=true\n'],
    [raw('docs/a.md', undefined, 'M', `${noId} ${newId}`), 'browser=true\n'],
    [
      raw('docs/a.md', '000000 100644', 'A', `${oldId} ${newId}`),
      'browser=true\n',
    ],
    [
      raw('docs/a.md', '100644 000000', 'D', `${oldId} ${newId}`),
      'browser=true\n',
    ],
    ['', 'browser=true\n'],
    // Without -z, without --raw, and with a renamed file as one entry.
    [`:100644 100644 ${oldId} ${newId} M\tREADME.md\n`, 'browser=true\n'],
    ['README.md\0tests/lint.test.ts\0', 'browser=true\n'],
    [
      `:100644 100644 ${oldId} ${newId} R100\0docs/a.md\0docs/b.md\0`,
      'browser=true\n',
    ],
    // Cut off inside a path, before one, and with an empty one.
    [raw('README.md') + raw('docs/a').slice(0, -1), 'browser=true\n'],
    [
      raw('README.md') + `:100644 100644 ${oldId} ${newId} M\0`,
      'browser=true\n',
    ],
    [raw('README.md') + raw(''), 'browser=true\n'],
  ])('answers a workflow that lists %j', (input, output) => {
    // Act
    const { stdout } = spawnSync('node', ['scripts/ci/contract.mts'], {
      cwd: projectRoot,
      input,
      encoding: 'utf8',
    });

    // Assert
    expect(stdout).toBe(output);
  });
});
