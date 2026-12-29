// @vitest-environment node
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import JSZip from 'jszip';
import { describe, expect, it } from 'vitest';
import {
  assessPullRequest,
  renderAssessment,
  type GitHubReader,
} from '../scripts/ci/assess-pr.mts';
import { requiredJob, validationRuns } from '../scripts/ci/contract.mts';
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
  status: string;
  conclusion: string;
  number: number;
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
const recorded = <K extends keyof Responses>(name: K) =>
  api<Responses[K]>(name);

const repo = 'ceoloide/ergogen-gui';
const head = 'f5d30bd0ab85e91863ac259e94b3a7ce853640b9';
const base = 'c6eb0718b66629dbf27dd7f1784baeeb9931e2e1';
const tested = '8dbd3992c61ea57d564efe5f18b66d465a200960';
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
    ...contractRuns.map((run, index) =>
      job(jobId + 1 + index, run.name, run.job.steps)
    ),
    job(jobId, requiredJob, ['Require every validation job to succeed']),
  ];
  const recordedArtifact = defined(
    recorded('artifacts').artifacts[0],
    'the recorded artifact'
  );
  const uploads = contractRuns.map(
    (run, index): Upload => ({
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
    })
  );
  return {
    pull,
    pullAfter: undefined as Pull | undefined,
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
  const { github, requests } = serve(
    {
      [`${at}/pulls/238`]: [world.pull, world.pullAfter ?? world.pull],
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
    // The unit shards each write a unit report, and the browser jobs each a
    // browser report; the checks and journey jobs write none.
    expect(
      result.reports.map(({ job, path, summary }) => [
        job,
        path,
        summary?.tests,
      ])
    ).toEqual([
      ['unit (1)', 'reports/unit.xml', 11],
      ['unit (2)', 'reports/unit.xml', 11],
      ['e2e-root (1)', 'reports/browser.xml', 25],
      ['e2e-root (2)', 'reports/browser.xml', 25],
      ['e2e-root (3)', 'reports/browser.xml', 25],
      ['e2e-root (4)', 'reports/browser.xml', 25],
      ['e2e-root (5)', 'reports/browser.xml', 25],
      ['e2e-root (6)', 'reports/browser.xml', 25],
      ['e2e-extras', 'reports/browser.xml', 25],
    ]);
    // Reads only; the newest run and then the PR are read again last to
    // detect a rerun, a push, a retarget or a close during the assessment.
    expect(requests.at(0)).toBe(requests.at(-1));
    expect(requests.at(1)).toBe(requests.at(-2));
    expect(renderAssessment(result)).toContain(`PR #238 in ${repo}: PASSED`);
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
          (job) => job.name !== 'e2e-root (4)'
        );
      },
      'attempt 1 has 0 e2e-root (4) jobs',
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
        uploadOf(world, 'e2e-root (3)').artifact.expired = true;
      },
      `artifact ${artifactIdOf('e2e-root (3)')} has expired; rerun the workflow`,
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
        changeEvidence(world, 'e2e-root (4)', (evidence) => ({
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
      'a base that moved after CI tested the merge',
      (world) => {
        world.pull.base.sha = 'c'.repeat(40);
      },
      `CI tested against base ${base}, but the PR base is now ${'c'.repeat(40)}; update the branch`,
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
