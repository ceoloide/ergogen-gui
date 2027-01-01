// Read-only assessment of a pull request's CI evidence:
//
//   pnpm assess:pr <number> [--repo owner/name] [--json] [--allow-closed]
//
// Run it from a trusted checkout (main), never from the PR branch: the PR can
// change its own workflow and scripts, so everything its run produced is
// checked against the GitHub API here. It only reads, through `gh api`.
// Exit status: 0 when every check passes, 1 when any fails, 2 when the
// assessment could not run.
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { promisify } from 'node:util';
import JSZip from 'jszip';
import {
  absentMode,
  evidencePath,
  githubActionsAppId,
  maxComparedFiles,
  requiredJob,
  skippableJobs,
  validationJobs,
  validationRuns,
  workflowPath,
} from './contract.mts';
import { checkReport, type JUnitSummary } from './junit.mts';

/** The network boundary: GitHub REST paths in, parsed JSON or bytes out. */
export interface GitHubReader {
  json(path: string): Promise<unknown>;
  bytes(path: string): Promise<Uint8Array>;
}

export interface AssessmentOptions {
  repo: string;
  pullRequest: number;
  /** Assess a closed or merged PR for audit. Never use for a merge decision. */
  allowClosed?: boolean;
}

export interface Assessment {
  passed: boolean;
  repo: string;
  pullRequest: number;
  headSha?: string;
  /** The tip of main; for a closed PR, the base commit GitHub recorded. */
  baseSha?: string;
  testedSha?: string;
  testedBaseSha?: string;
  run?: { id: number; attempt: number; url: string };
  /** The jobs of the contract, by check run name. */
  jobs: { name: string; id: number; url: string }[];
  /** The ids of the jobs that skipped because the PR cannot affect them. */
  skippedJobs: string[];
  artifacts: { id: number; name: string; digest: string }[];
  /** The reports of each job, by check run name. */
  reports: { job: string; path: string; summary?: JUnitSummary | undefined }[];
  problems: string[];
}

/** Artifacts beyond this size are refused rather than downloaded. */
export const maxArtifactBytes = 100 * 1024 * 1024;

// Small typed views of the REST responses. `read` rejects a response whose
// fields have unexpected types, so a changed API fails closed.
type Json = Record<string, unknown>;
class ApiShapeError extends Error {}
const object = (value: unknown, where: string): Json => {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new ApiShapeError(`${where} is not an object`);
  }
  return value as Json;
};
const field = <T extends 'string' | 'number' | 'boolean'>(
  source: Json,
  key: string,
  type: T,
  where: string
) => {
  const value = source[key];
  if (typeof value !== type) {
    throw new ApiShapeError(`${where}.${key} is not a ${type}`);
  }
  return value as T extends 'string'
    ? string
    : T extends 'number'
      ? number
      : boolean;
};
const optionalString = (source: Json, key: string) =>
  typeof source[key] === 'string' ? (source[key] as string) : null;
const list = (value: unknown, key: string, where: string) => {
  const items = object(value, where)[key];
  if (!Array.isArray(items)) {
    throw new ApiShapeError(`${where}.${key} is not an array`);
  }
  return items.map((item, index) => object(item, `${where}.${key}[${index}]`));
};

interface PullRequest {
  state: string;
  headSha: string;
  headRepo: string | null;
  baseSha: string;
  baseRef: string;
}
const readPullRequest = (value: unknown): PullRequest => {
  const pr = object(value, 'pull request');
  const head = object(pr.head, 'pull request.head');
  const base = object(pr.base, 'pull request.base');
  const repo = head.repo === null ? null : object(head.repo, 'head.repo');
  return {
    state: field(pr, 'state', 'string', 'pull request'),
    headSha: field(head, 'sha', 'string', 'head'),
    headRepo: repo && field(repo, 'full_name', 'string', 'head.repo'),
    baseSha: field(base, 'sha', 'string', 'base'),
    baseRef: field(base, 'ref', 'string', 'base'),
  };
};

export async function assessPullRequest(
  github: GitHubReader,
  { repo, pullRequest, allowClosed = false }: AssessmentOptions
): Promise<Assessment> {
  const result: Assessment = {
    passed: false,
    repo,
    pullRequest,
    jobs: [],
    skippedJobs: [],
    artifacts: [],
    reports: [],
    problems: [],
  };
  const problem = (text: string) => result.problems.push(text);
  const api = `repos/${repo}`;
  const compare = async (from: string, to: string) => {
    const comparison = object(
      await github.json(`${api}/compare/${from}...${to}`),
      'comparison'
    );
    const files = list(comparison, 'files', 'comparison');
    const mergeBase = object(comparison.merge_base_commit, 'merge base');
    return {
      status: field(comparison, 'status', 'string', 'comparison'),
      /** The commit that GitHub compares `to` with. */
      mergeBase: field(mergeBase, 'sha', 'string', 'merge base'),
      complete: files.length < maxComparedFiles,
      // A renamed file changes both of its paths.
      paths: new Set(
        files.flatMap((file) => {
          const path = field(file, 'filename', 'string', 'file');
          const earlier = optionalString(file, 'previous_filename');
          return earlier === null ? [path] : [path, earlier];
        })
      ),
    };
  };

  /** The Git mode of each path of a commit, which a comparison leaves out. */
  const fileModes = async (sha: string) => {
    const tree = object(
      await github.json(`${api}/git/trees/${sha}?recursive=1`),
      'tree'
    );
    return {
      complete: !field(tree, 'truncated', 'boolean', 'tree'),
      modes: new Map(
        list(tree, 'tree', 'tree').map((entry) => [
          field(entry, 'path', 'string', 'tree entry'),
          field(entry, 'mode', 'string', 'tree entry'),
        ])
      ),
    };
  };
  /** The ids of the jobs that the PR may skip: none when a list is cut off. */
  const skippableByPullRequest = async (from: string, to: string) => {
    const changed = await compare(from, to);
    if (!changed.complete) return [];
    const before = await fileModes(changed.mergeBase);
    const after = await fileModes(to);
    if (!before.complete || !after.complete) return [];
    return skippableJobs(
      [...changed.paths].map((path) => ({
        path,
        modes: [
          before.modes.get(path) ?? absentMode,
          after.modes.get(path) ?? absentMode,
        ],
      }))
    );
  };

  // 1. The PR as it is now. GitHub leaves base.sha of an open PR at the tip
  // that its base branch had when the PR was last pushed to, so the current
  // base is read from the branch.
  const currentPullRequest = async () => {
    const current = readPullRequest(
      await github.json(`${api}/pulls/${pullRequest}`)
    );
    if (current.state !== 'open' || current.baseRef !== 'main') return current;
    const ref = object(await github.json(`${api}/git/ref/heads/main`), 'main');
    const tip = object(ref.object, 'main.object');
    return { ...current, baseSha: field(tip, 'sha', 'string', 'main.object') };
  };
  const pr = await currentPullRequest();
  const head = pr.headSha;
  result.headSha = head;
  result.baseSha = pr.baseSha;
  if (pr.state !== 'open' && !allowClosed) {
    problem(`PR #${pullRequest} is ${pr.state}, not open`);
  }
  if (pr.baseRef !== 'main') problem(`PR targets ${pr.baseRef}, not main`);

  // 2. The newest run of the CI workflow file for exactly this head.
  const newestRun = async () => {
    const runs = list(
      await github.json(
        `${api}/actions/workflows/${workflowPath.split('/').pop()}/runs` +
          `?head_sha=${head}&event=pull_request&per_page=100`
      ),
      'workflow_runs',
      'runs'
    ).filter(
      (run) =>
        run.path === workflowPath &&
        run.event === 'pull_request' &&
        run.head_sha === head
    );
    if (runs.length === 0) return undefined;
    return runs.reduce((newest, candidate) =>
      field(candidate, 'id', 'number', 'run') >
      field(newest, 'id', 'number', 'run')
        ? candidate
        : newest
    );
  };
  /** What a rerun or a newer run changes: id, attempt, status, conclusion. */
  const describeRun = (run: Json) =>
    [
      `run ${field(run, 'id', 'number', 'run')}`,
      `attempt ${field(run, 'run_attempt', 'number', 'run')}`,
      field(run, 'status', 'string', 'run'),
      String(optionalString(run, 'conclusion')),
    ].join(' ');
  const run = await newestRun();
  if (!run) {
    problem(`no ${workflowPath} pull_request run exists for head ${head}`);
    return finish(result);
  }
  const runId = field(run, 'id', 'number', 'run');
  const attempt = field(run, 'run_attempt', 'number', 'run');
  const runStartedAt = field(run, 'run_started_at', 'string', 'run');
  result.run = {
    id: runId,
    attempt,
    url: field(run, 'html_url', 'string', 'run'),
  };
  const runRepo = object(run.head_repository, 'run.head_repository');
  if (pr.headRepo && runRepo.full_name !== pr.headRepo) {
    problem(
      `run ${runId} built ${String(runRepo.full_name)}, not ${pr.headRepo}`
    );
  }
  const linked = list(run, 'pull_requests', 'run').map((link) => link.number);
  if (linked.length > 0 && !linked.includes(pullRequest)) {
    problem(`run ${runId} belongs to PR #${linked.join(', #')}`);
  }
  const status = field(run, 'status', 'string', 'run');
  if (status !== 'completed') {
    problem(`run ${runId} attempt ${attempt} is still ${status}`);
    return finish(result);
  }
  const conclusion = optionalString(run, 'conclusion');
  if (conclusion !== 'success') {
    problem(`run ${runId} attempt ${attempt} concluded ${conclusion}`);
  }

  // 3. Every job of that attempt, including the required one and its steps.
  const jobs = list(
    await github.json(
      `${api}/actions/runs/${runId}/attempts/${attempt}/jobs?per_page=100`
    ),
    'jobs',
    'jobs'
  );
  // A browser job may skip when the files that the PR changes, read here and
  // not from the run, cannot affect it. GitHub then lists one job for it, also
  // when it has shards, without steps, artifact or reports.
  const skipped = new Set<Json>();
  if (jobs.some((job) => job.conclusion === 'skipped')) {
    for (const id of await skippableByPullRequest(pr.baseSha, head)) {
      const found = jobs.filter(
        ({ name }) =>
          name === id ||
          (typeof name === 'string' && name.startsWith(`${id} (`))
      );
      const [job] = found;
      if (found.length === 1 && job?.conclusion === 'skipped') {
        skipped.add(job);
        result.skippedJobs.push(id);
      }
    }
  }
  for (const job of jobs) {
    const name = field(job, 'name', 'string', 'job');
    if (job.run_attempt !== attempt || job.head_sha !== head) {
      problem(`job ${name} is not from attempt ${attempt} of ${head}`);
    }
    if (job.conclusion !== 'success' && !skipped.has(job)) {
      problem(`job ${name} concluded ${String(job.conclusion ?? job.status)}`);
    }
  }
  // Exactly one job for each other check run that the contract names, with its
  // steps. Without them the run is not of this contract, so nothing else of
  // it is checked.
  const expected = validationRuns(
    head,
    attempt,
    validationJobs.filter(({ id }) => !result.skippedJobs.includes(id))
  );
  for (const contractRun of expected) {
    const found = jobs.filter((job) => job.name === contractRun.name);
    const [job] = found;
    if (job === undefined || found.length !== 1) {
      problem(
        `attempt ${attempt} has ${found.length} ${contractRun.name} jobs`
      );
      continue;
    }
    result.jobs.push({
      name: contractRun.name,
      id: field(job, 'id', 'number', 'job'),
      url: field(job, 'html_url', 'string', 'job'),
    });
    const steps = list(job, 'steps', 'job');
    for (const step of contractRun.job.steps) {
      const matching = steps.filter((candidate) => candidate.name === step);
      const [match] = matching;
      if (match === undefined || matching.length !== 1) {
        problem(`${contractRun.name} has ${matching.length} "${step}" steps`);
      } else if (match.conclusion !== 'success') {
        problem(`step "${step}" concluded ${String(match.conclusion)}`);
      }
    }
  }
  if (result.jobs.length !== expected.length) return finish(result);

  // 4. The check run that branch rules would see for this name. A job's id
  // is its check run id, so a same-named check from any other workflow,
  // app or attempt makes the result ambiguous.
  const required = jobs.filter((job) => job.name === requiredJob);
  const [onlyRequired] = required;
  if (onlyRequired === undefined || required.length !== 1) {
    problem(`attempt ${attempt} has ${required.length} ${requiredJob} jobs`);
    return finish(result);
  }
  const jobId = field(onlyRequired, 'id', 'number', 'job');
  const checks = list(
    await github.json(
      `${api}/commits/${head}/check-runs?check_name=${requiredJob}&filter=latest&per_page=100`
    ),
    'check_runs',
    'check runs'
  );
  for (const check of checks) {
    const app = object(check.app, 'check.app');
    if (check.id !== jobId || app.id !== githubActionsAppId) {
      problem(
        `another ${requiredJob} check exists on ${head}: ${String(check.details_url ?? check.id)}`
      );
    }
  }
  const check = checks.find((candidate) => candidate.id === jobId);
  if (!check) {
    problem(`${requiredJob} job ${jobId} is not the latest check on ${head}`);
  } else if (check.conclusion !== 'success' || check.head_sha !== head) {
    problem(`check ${jobId} concluded ${String(check.conclusion)}`);
  }

  // 5. Each job's reports artifact, bound by run, head, time and digest.
  const testedShas = new Set<string>();
  for (const contractRun of expected) {
    const name = contractRun.artifact;
    const artifacts = list(
      await github.json(
        `${api}/actions/runs/${runId}/artifacts?name=${name}&per_page=100`
      ),
      'artifacts',
      'artifacts'
    ).filter((artifact) => artifact.name === name);
    const [artifact] = artifacts;
    if (artifact === undefined || artifacts.length !== 1) {
      problem(`run ${runId} has ${artifacts.length} artifacts named ${name}`);
      continue;
    }
    const artifactId = field(artifact, 'id', 'number', 'artifact');
    const digest = optionalString(artifact, 'digest') ?? '';
    result.artifacts.push({ id: artifactId, name, digest });
    const origin = object(artifact.workflow_run, 'artifact.workflow_run');
    if (origin.id !== runId || origin.head_sha !== head) {
      problem(`artifact ${artifactId} is not from run ${runId} of ${head}`);
    }
    if (field(artifact, 'created_at', 'string', 'artifact') < runStartedAt) {
      problem(`artifact ${artifactId} predates attempt ${attempt}`);
    }
    if (artifact.expired !== false) {
      problem(`artifact ${artifactId} has expired; rerun the workflow`);
      continue;
    }
    if (
      field(artifact, 'size_in_bytes', 'number', 'artifact') > maxArtifactBytes
    ) {
      problem(`artifact ${artifactId} exceeds ${maxArtifactBytes} bytes`);
      continue;
    }
    const zip = await github.bytes(
      `${api}/actions/artifacts/${artifactId}/zip`
    );
    const actual = `sha256:${createHash('sha256').update(zip).digest('hex')}`;
    if (actual !== digest) {
      problem(
        `artifact ${artifactId} digest ${actual} does not match ${digest || 'none'}`
      );
      continue;
    }
    const archive = await JSZip.loadAsync(zip);
    const entry = (path: string) => archive.file(path)?.async('string');

    // 6. The job's reports, checked again with this checkout's code.
    for (const report of contractRun.job.reports) {
      const checked = checkReport(report, await entry(report.path));
      result.reports.push({
        job: contractRun.name,
        path: report.path,
        summary: checked.summary,
      });
      checked.problems.forEach(problem);
    }

    // The run's own record of what it tested. Evidence of schema 1, or of a
    // check of every report, names no job.
    const evidenceText = await entry(evidencePath);
    if (evidenceText === undefined) {
      problem(`artifact ${artifactId} has no ${evidencePath}`);
      continue;
    }
    let evidence: Json;
    try {
      evidence = object(JSON.parse(evidenceText), 'evidence');
    } catch {
      evidence = {};
      problem(`${evidencePath} is not a JSON object`);
    }
    if (
      evidence.headSha !== head ||
      evidence.runId !== runId ||
      evidence.runAttempt !== attempt ||
      evidence.pullRequest !== pullRequest
    ) {
      problem(`${evidencePath} describes another PR, head, run or attempt`);
    }
    if (
      evidence.job !== undefined &&
      evidence.job !== null &&
      evidence.job !== contractRun.job.id
    ) {
      problem(
        `${evidencePath} of ${name} describes job ${String(evidence.job)}`
      );
    }
    if (typeof evidence.testedSha === 'string') {
      testedShas.add(evidence.testedSha);
    } else {
      problem(`${evidencePath} does not name the tested commit`);
    }
  }

  // 7. The tested commit, verified as a merge of this head into the PR's base.
  // Every job must have tested the same one. The base may have moved on since,
  // but only in files that the PR does not change.
  const checkMovedBase = async (testedBase: string) => {
    const moved = await compare(testedBase, pr.baseSha);
    if (moved.status !== 'ahead') {
      problem(
        `CI tested against base ${testedBase}, which is not an ancestor of the current base ${pr.baseSha}; update the branch`
      );
      return;
    }
    const changed = await compare(testedBase, head);
    const movedText = `CI tested against base ${testedBase}, but the PR base is now ${pr.baseSha}`;
    if (!moved.complete || !changed.complete) {
      problem(
        `${movedText}, and GitHub lists at most ${maxComparedFiles} changed files of a comparison, so an overlap cannot be ruled out; update the branch`
      );
      return;
    }
    const overlap = [...changed.paths].filter((path) => moved.paths.has(path));
    if (overlap.length > 0) {
      problem(
        `${movedText}, and both changed ${overlap.join(', ')}; update the branch`
      );
    }
  };
  const [testedSha] = testedShas;
  if (testedShas.size > 1) {
    problem(`the jobs tested different commits: ${[...testedShas].join(', ')}`);
  } else if (testedSha !== undefined) {
    const tested = object(
      await github.json(`${api}/commits/${testedSha}`),
      'tested commit'
    );
    const parents = list(tested, 'parents', 'tested commit').map(
      (parent) => parent.sha
    );
    result.testedSha = testedSha;
    if (parents.length !== 2 || parents[1] !== head) {
      problem(`tested commit ${testedSha} is not a merge of ${head}`);
    } else {
      const testedBase = String(parents[0]);
      result.testedBaseSha = testedBase;
      if (testedBase !== pr.baseSha) await checkMovedBase(testedBase);
    }
  }

  // 8. Neither the newest run nor the PR may have changed while it was
  // assessed: a rerun or newer run replaces this evidence, and a push,
  // retarget or close changes what it was evidence for. With --allow-closed,
  // a PR that merges or closes meanwhile is still audited.
  const runAfter = await newestRun();
  const runBefore = describeRun(run);
  const runNow = runAfter ? describeRun(runAfter) : 'none';
  if (runNow !== runBefore) {
    problem(
      `the newest run of ${head} changed during assessment (${runNow}, was ${runBefore}); assess again`
    );
  }
  const after = await currentPullRequest();
  if (
    after.headSha !== head ||
    after.baseSha !== pr.baseSha ||
    after.baseRef !== pr.baseRef ||
    (after.state !== pr.state && !allowClosed)
  ) {
    problem(
      `PR #${pullRequest} changed during assessment (head ${after.headSha}, base ${after.baseSha}, target ${after.baseRef}, ${after.state}); assess again`
    );
  }
  return finish(result);
}

const finish = (result: Assessment) => ({
  ...result,
  passed: result.problems.length === 0,
});

export function renderAssessment(result: Assessment): string {
  const lines = [
    `PR #${result.pullRequest} in ${result.repo}: ${result.passed ? 'PASSED' : 'FAILED'}`,
    `  PR head:        ${result.headSha ?? '-'}`,
    `  PR base:        ${result.baseSha ?? '-'}`,
    `  Tested merge:   ${result.testedSha ?? '-'} (base ${result.testedBaseSha ?? '-'})`,
    `  Run:            ${result.run ? `${result.run.url} attempt ${result.run.attempt}` : '-'}`,
    ...result.jobs.map(({ name, url }) => `  Job:            ${name} ${url}`),
    ...result.skippedJobs.map(
      (id) => `  Skipped:        ${id} (the PR changes nothing that it reads)`
    ),
    ...result.artifacts.map(
      ({ id, name, digest }) => `  Artifact:       ${name} (${id}, ${digest})`
    ),
    ...result.reports.map(
      ({ job, path, summary }) =>
        `  ${path} (${job}): ${summary ? `${summary.tests} tests, ${summary.failures} failed, ${summary.errors} errors, ${summary.skipped} skipped` : 'unreadable'}`
    ),
  ];
  if (result.problems.length > 0) {
    lines.push('Problems:', ...result.problems.map((text) => `  - ${text}`));
  }
  return lines.join('\n') + '\n';
}

const execFileAsync = promisify(execFile);
const gh = async (args: string[]) =>
  (
    await execFileAsync('gh', args, {
      encoding: 'buffer',
      maxBuffer: maxArtifactBytes + 1024 * 1024,
    })
  ).stdout;

/** Reads through the GitHub CLI and its existing login. GET requests only. */
export const ghReader: GitHubReader = {
  json: async (path) =>
    JSON.parse((await gh(['api', '--method', 'GET', path])).toString('utf8')),
  bytes: async (path) => gh(['api', '--method', 'GET', path]),
};

async function main(argv: string[]) {
  const json = argv.includes('--json');
  const allowClosed = argv.includes('--allow-closed');
  const repoIndex = argv.indexOf('--repo');
  const repo =
    repoIndex >= 0
      ? argv[repoIndex + 1]
      : (
          await gh([
            'repo',
            'view',
            '--json',
            'nameWithOwner',
            '--jq',
            '.nameWithOwner',
          ])
        )
          .toString('utf8')
          .trim();
  const numbers = argv.filter(
    (arg, index) =>
      /^\d+$/.test(arg) && (repoIndex < 0 || index !== repoIndex + 1)
  );
  if (numbers.length !== 1 || !repo || !/^[\w.-]+\/[\w.-]+$/.test(repo)) {
    process.stderr.write(
      'Usage: pnpm assess:pr <number> [--repo owner/name] [--json] [--allow-closed]\n'
    );
    return 2;
  }
  const result = await assessPullRequest(ghReader, {
    repo,
    pullRequest: Number(numbers[0]),
    allowClosed,
  });
  process.stdout.write(
    json ? JSON.stringify(result, null, 2) + '\n' : renderAssessment(result)
  );
  return result.passed ? 0 : 1;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  main(process.argv.slice(2)).then(
    (code) => (process.exitCode = code),
    (error: Error) => {
      process.stderr.write(`Assessment could not run: ${error.message}\n`);
      process.exitCode = 2;
    }
  );
}
