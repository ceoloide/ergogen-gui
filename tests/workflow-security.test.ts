// @vitest-environment node
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  realpathSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, matchesGlob, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import yaml from 'js-yaml';
import {
  artifactName,
  changesJob,
  githubActionsAppId,
  requiredJob,
  validationJobs,
} from '../scripts/ci/contract.mts';
import { lintSteps } from '../scripts/ci/lint.mts';
import { selectStages, validationStages } from '../scripts/ci/validate.mts';
import { DEPENDENCY_INPUTS } from '../scripts/verify/verify.mts';
import { defined } from './defined';
import { clearGitRepositoryEnv } from './git-env';

clearGitRepositoryEnv();

interface Step {
  name?: string;
  shell?: string;
  id?: string;
  uses?: string;
  'working-directory'?: string;
  run?: string;
  if?: string | boolean;
  'continue-on-error'?: boolean;
  with?: Record<string, string | number | boolean>;
  env?: Record<string, string>;
}

interface Job {
  name?: string;
  'runs-on': string;
  strategy?: unknown;
  outputs?: Record<string, string>;
  permissions?: Record<string, string>;
  needs?: string | string[];
  if?: string;
  concurrency?: unknown;
  'continue-on-error'?: boolean;
  env?: Record<string, string>;
  'timeout-minutes'?: number;
  steps: Step[];
}

interface Workflow {
  name: string;
  on: Record<string, unknown>;
  permissions: Record<string, string>;
  concurrency?: { group: string; 'cancel-in-progress': boolean | string };
  jobs: Record<string, Job>;
}

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const packageJson = JSON.parse(
  readFileSync(resolve(projectRoot, 'package.json'), 'utf8')
) as {
  scripts: Record<string, string>;
  dependencies: Record<string, string>;
  devDependencies: Record<string, string>;
};

const readWorkflow = (name: string) =>
  yaml.load(
    readFileSync(resolve(projectRoot, '.github/workflows', name), 'utf8')
  ) as Workflow;
const ci = readWorkflow('ci.yaml');
const deployment = readWorkflow('deploy.yaml');
const mutation = readWorkflow('mutation.yaml');
const gallery = readWorkflow('gallery.yaml');
const preview = readWorkflow('preview.yaml');
const title = readWorkflow('title.yaml');
const dependabotAutoMerge = readWorkflow('dependabot-auto-merge.yaml');
const workflows = [
  ci,
  dependabotAutoMerge,
  deployment,
  mutation,
  gallery,
  preview,
  title,
];
/** A job of a workflow, which must exist. */
const jobOf = (workflow: Workflow, id: string) =>
  defined(workflow.jobs[id], `the job ${id}`);
const build = jobOf(deployment, 'build');
const deploy = jobOf(deployment, 'deploy');
const rollback = jobOf(deployment, 'rollback');
const smoke = jobOf(deployment, 'smoke');
const writeJobs = ['deploy', 'rollback'];
// A run that CI starts may release only the head of main, and only after CI
// passed on the push of that commit. github.sha is the head of main when CI
// ended, so it is also the commit that the run builds.
const passedCi =
  "(github.event_name != 'workflow_run' || (github.event.workflow_run.event == 'push' && github.event.workflow_run.conclusion == 'success' && github.event.workflow_run.head_sha == github.sha))";
// Every job whose token may do more than read the repository, and what it may
// do. Every other job runs with { contents: 'read' }.
const widerAccess = new Map<Job, Record<string, string>>([
  [deploy, { contents: 'write' }],
  [rollback, { contents: 'write' }],
  [jobOf(preview, 'deploy'), { 'pull-requests': 'write' }],
  [
    jobOf(dependabotAutoMerge, 'auto-merge'),
    { contents: 'write', 'pull-requests': 'write' },
  ],
]);
const action = (job: Job, name: string) =>
  job.steps.find((step) => step.uses?.startsWith(name + '@'));
// The job that decides on skips, the validation jobs of the contract, then the
// required job.
const validationIds = validationJobs.map(({ id }) => id);
const ciJobIds = [changesJob, ...validationIds, requiredJob];
const contractJob = (id: string) =>
  validationJobs.find((job) => job.id === id)!;
const checksValidation =
  'pnpm metrics format:check lint typecheck:app typecheck:tooling typecheck:declarations build check:bundle';
// The step of each validation job that validates: its name, the id whose
// outcome the report check reads, and its command, with the shard totals and
// the Playwright project groups of the contract.
const validationSteps: Record<
  string,
  { name: string; id: string; run: string }
> = {
  checks: { name: 'Validate', id: 'validate', run: checksValidation },
  unit: {
    name: 'Unit tests',
    id: 'unit',
    run: `pnpm test:unit --shard="$SHARD/${contractJob('unit').shards}"`,
  },
  component: {
    name: 'Component tests',
    id: 'component',
    run: 'pnpm test:browser',
  },
  'e2e-root': {
    name: 'Browser acceptance',
    id: 'browser',
    run: `PLAYWRIGHT_PROJECTS=${contractJob('e2e-root').projectGroup} pnpm test:e2e --shard="$SHARD/${contractJob('e2e-root').shards}"`,
  },
  'e2e-extras': {
    name: 'Browser acceptance',
    id: 'browser',
    run: `PLAYWRIGHT_PROJECTS=${contractJob('e2e-extras').projectGroup} pnpm test:e2e`,
  },
  journey: {
    name: 'Analytics journey',
    id: 'analytics',
    run: 'pnpm verify analytics',
  },
};

const validationStepOf = (id: string) =>
  defined(validationSteps[id], `the validation step of ${id}`);

describe('workflow validation tools', () => {
  it('runs actionlint from the shared lint command', () => {
    // Assert
    expect(packageJson.scripts['lint:workflows']).toBe(
      'actionlint -shellcheck=shellcheck -pyflakes='
    );
    expect(packageJson.scripts['lint:security']).toBe(
      'zizmor --offline .github'
    );
    expect(packageJson.scripts.lint).toBe('node scripts/ci/lint.mts');
    expect(lintSteps.map(({ command }) => command.join(' '))).toEqual(
      expect.arrayContaining([
        packageJson.scripts['lint:workflows'],
        packageJson.scripts['lint:security'],
      ])
    );
  });
});

describe('HC-013a deployment policy', () => {
  it('pins a runner supported by the locked browser toolchain', () => {
    // Assert: ubuntu-latest advanced to an unsupported OS in real CI.
    for (const workflow of workflows) {
      for (const job of Object.values(workflow.jobs)) {
        expect(job['runs-on']).toBe('ubuntu-26.04');
      }
    }
  });
  it('bounds the run time of every job', () => {
    // Assert: without timeout-minutes, a hung job runs for 6 hours.
    for (const workflow of workflows) {
      for (const [id, job] of Object.entries(workflow.jobs)) {
        expect(job['timeout-minutes'], id).toSatisfy(
          (minutes) => Number.isFinite(minutes) && Number(minutes) > 0
        );
      }
    }
  });
  it('requires policy review when a new workflow is introduced', () => {
    // Assert
    expect(
      readdirSync(resolve(projectRoot, '.github/workflows')).sort()
    ).toEqual([
      'ci.yaml',
      'dependabot-auto-merge.yaml',
      'deploy.yaml',
      'gallery.yaml',
      'mutation.yaml',
      'preview.yaml',
      'title.yaml',
    ]);
  });
  it('deploys after CI on main, never on a push or PR event, while retaining PR validation', () => {
    // Assert
    expect(deployment.on).toEqual({
      workflow_run: {
        workflows: ['CI'],
        types: ['completed'],
        branches: ['main'],
      },
      workflow_dispatch: {
        inputs: {
          rollback_to: {
            description: expect.stringContaining('gh-pages release commit'),
            required: false,
            default: '',
            type: 'string',
          },
        },
      },
      repository_dispatch: null,
    });
    expect(ci.on).toEqual({
      pull_request: null,
      push: { branches: ['main'] },
    });
    expect(Object.keys(deployment.jobs).sort()).toEqual([
      'build',
      'deploy',
      'rollback',
      'smoke',
    ]);
  });

  it('names one workflow CI, so no other one can start a deployment', () => {
    // Assert: workflow_run selects the workflow by its name.
    expect(workflows.filter(({ name }) => name === 'CI')).toEqual([ci]);
  });

  it('uses read-only defaults and grants write only to publishing', () => {
    // Assert
    for (const workflow of workflows) {
      expect(workflow.permissions).toEqual({ contents: 'read' });
      for (const job of Object.values(workflow.jobs)) {
        expect(job.permissions ?? workflow.permissions).toEqual(
          widerAccess.get(job) ?? { contents: 'read' }
        );
      }
    }
  });

  it('does not leave checkout credentials available to repository code', () => {
    // Assert
    for (const workflow of workflows) {
      for (const job of Object.values(workflow.jobs)) {
        for (const step of job.steps) {
          if (step.uses?.startsWith('actions/checkout@')) {
            expect(step.with?.['persist-credentials']).toBe(false);
          }
        }
      }
    }
  });

  it('fetches the full history in every job that can run Vite or Vitest', () => {
    // Arrange: both come from the dependencies, so only a job that installs
    // them can run either one, also through another script of package.json.
    const jobs = Object.entries({ ci, deployment, gallery, mutation, preview })
      .flatMap(([name, workflow]) =>
        Object.entries(workflow.jobs).map(
          ([id, job]) => [`${name} ${id}`, job] as const
        )
      )
      .filter(([, job]) =>
        job.steps.some((step) => step.run?.includes('pnpm install'))
      );

    // Assert: scripts/ci/gui-version.mts counts commits for the version of the
    // app, and fails in a clone that does not hold them.
    expect(jobs.map(([name]) => name)).toEqual([
      ...validationIds.map((id) => `ci ${id}`),
      'deployment build',
      'gallery gallery',
      'mutation mutation',
      'preview build',
      'preview journey',
    ]);
    for (const [name, job] of jobs) {
      expect(action(job, 'actions/checkout')?.with, name).toEqual({
        'fetch-depth': 0,
        'persist-credentials': false,
      });
    }
  });

  it('passes no expression into a script, only through the environment', () => {
    // Assert: GitHub writes the value of an expression into the script
    // before the shell reads it, so a value with a quote or a $( runs.
    for (const workflow of workflows) {
      for (const job of Object.values(workflow.jobs)) {
        for (const step of job.steps) {
          expect(step.run ?? '').not.toContain('${{');
        }
      }
    }
  });

  it('pins every action to a full commit SHA', () => {
    // Arrange
    const uses = workflows.flatMap((workflow) =>
      Object.values(workflow.jobs).flatMap((job) =>
        job.steps.flatMap((step) => (step.uses ? [step.uses] : []))
      )
    );

    // Assert
    expect(uses.length).toBeGreaterThan(0);
    for (const reference of uses) {
      expect(reference).toMatch(/^[\w./-]+@[0-9a-f]{40}$/);
    }
  });

  it('requires shared PR validation, which skips only a browser job that the changes job names', () => {
    // Arrange
    const commands = Object.entries(validationSteps).map(
      ([id, { run }]) => [id, run] as const
    );

    // Assert
    // pnpm metrics runs the named stages of scripts/ci/validate.mts, and
    // tests/validate.test.ts checks that pnpm validate runs the same stages.
    expect(packageJson.scripts.metrics).toBe('node scripts/ci/metrics.mts');
    // pnpm verify exits with 1 when a journey fails or does not run.
    expect(packageJson.scripts.verify).toBe('node scripts/verify/verify.mts');
    expect(commands.map(([id]) => id)).toEqual(validationIds);
    for (const [id, command] of commands) {
      const job = jobOf(ci, id);
      // A push to main skips the changes job, and its output is then empty, as
      // after an error. !cancelled() replaces the implied success(), which
      // would skip the browser jobs in both cases.
      if (contractJob(id).browser) {
        expect(job.needs, id).toBe(changesJob);
        expect(job.if, id).toBe(
          "${{ !cancelled() && needs.changes.outputs.browser != 'false' }}"
        );
      } else {
        expect(job.needs, id).toBeUndefined();
        expect(job.if, id).toBeUndefined();
      }
      expect(job['continue-on-error']).toBeUndefined();
      const step = job.steps.find((candidate) => candidate.run === command);
      expect(step).toBeDefined();
      expect(step?.if).toBeUndefined();
      expect(step?.['continue-on-error']).not.toBe(true);
    }
  });

  it('runs every stage of pnpm validate in the checks and unit jobs', () => {
    // Arrange: the checks job names its stages after pnpm metrics, and
    // validate.mts adds the stages that they wait for.
    const named = checksValidation.split(' ').slice(2);
    const checks = selectStages(validationStages, named).map(
      ({ name }) => name
    );

    // Assert: test:unit runs in the unit job, through the same script.
    expect(checks).not.toContain('test:unit');
    expect([...checks, 'test:unit'].sort()).toEqual(
      validationStages.map(({ name }) => name).sort()
    );
  });

  it('checks the version against the base before validation, and the check can fail the job', () => {
    // Arrange
    const job = jobOf(ci, 'checks');
    const commands = job.steps.map((step) => step.run);
    const command = 'pnpm check:version HEAD^1';
    const step = job.steps.find((candidate) => candidate.run === command);

    // Assert: HEAD is the merge commit of the pull request and the tip of its
    // base branch. HEAD^1 is that tip, which a clone of depth 1 does not hold.
    expect(packageJson.scripts['check:version']).toBe(
      'node scripts/ci/check-version.mts'
    );
    expect(step).toBeDefined();
    expect(step?.if).toBeUndefined();
    expect(step?.['continue-on-error']).not.toBe(true);
    expect(commands.indexOf(command)).toBeLessThan(
      commands.indexOf(checksValidation)
    );
    expect(action(job, 'actions/checkout')?.with).toEqual({
      'fetch-depth': 0,
      'persist-credentials': false,
    });
  });

  it('builds with VITE_GTAG_ID as the only analytics tag variable', () => {
    // Arrange: vite.config.mts reads only VITE_GTAG_ID, so GitHub builds must
    // pass only the matching repository variable.
    const checks = jobOf(ci, 'checks').steps.find(
      (step) => step.run === checksValidation
    );
    const validations = [
      checks,
      build.steps.find((step) => step.run === 'pnpm validate'),
    ];
    const journey = jobOf(ci, 'journey').steps.find(
      (step) => step.run === 'pnpm verify analytics'
    );
    const ciStepsWithTag = Object.values(ci.jobs)
      .flatMap((job) => job.steps)
      .filter((step) => JSON.stringify(step).includes('VITE_GTAG_ID'));

    // Assert
    for (const step of validations) {
      expect(step?.env?.VITE_GTAG_ID).toBe('${{ vars.VITE_GTAG_ID }}');
    }
    expect(ciStepsWithTag).toEqual([checks]);
    // scripts/verify/playwright.config.mts builds the journey with the tag ID
    // G-TESTJOURNEY, so the step needs no variable and no secret.
    expect(journey?.env).toBeUndefined();
  });

  it('names VERIFY_GUI_VERSION nowhere, so that no workflow chooses the version of a build', () => {
    // Arrange
    const folder = resolve(projectRoot, '.github/workflows');
    // Act
    const naming = readdirSync(folder).filter((file) =>
      readFileSync(resolve(folder, file), 'utf8').includes('VERIFY_GUI_VERSION')
    );
    // Assert
    expect(naming).toEqual([]);
  });

  it('requires the reviewed publish guards and successful build dependency', () => {
    // Assert
    expect(deploy.needs).toBe('build');
    // Deliberately assert the reviewed declarations; actionlint validates their
    // syntax. We do not implement another GitHub expression interpreter.
    expect(deploy.if).toBe(
      "github.ref == 'refs/heads/main' && (github.event_name == 'workflow_run' || github.event_name == 'workflow_dispatch' || github.event_name == 'repository_dispatch')"
    );
    expect(build.if).toBe(`\${{ !inputs.rollback_to && ${passedCi} }}`);
    expect(rollback.needs).toBeUndefined();
    expect(rollback.if).toBe(
      "github.ref == 'refs/heads/main' && github.event_name == 'workflow_dispatch' && inputs.rollback_to"
    );
  });

  it('runs only fixed shell and the artifact download in write-scoped jobs', () => {
    // Assert: no checkout, toolchain, install or repository script can run
    // with the write token, and no step can be skipped or ignored.
    expect(deploy.steps.map((step) => step.uses?.split('@')[0])).toEqual([
      'actions/download-artifact',
      undefined,
    ]);
    expect(rollback.steps.map((step) => step.uses)).toEqual([undefined]);
    for (const name of writeJobs) {
      const job = jobOf(deployment, name);
      expect(job['continue-on-error']).not.toBe(true);
      expect(job.concurrency).toBeUndefined();
      for (const step of job.steps) {
        expect(step.if).toBeUndefined();
        expect(step['continue-on-error']).not.toBe(true);
        if (step.run !== undefined) {
          expect(step.shell).toBe('bash');
          expect(step.run).not.toMatch(/\b(?:pnpm|npm|npx|node|\.\/)/);
          expect(step.run).not.toContain('${{');
          // The only push is a fast-forward of gh-pages, never forced.
          expect(step.run.match(/git push.*/g)).toEqual([
            'git push -q "$REMOTE_URL" "$commit:refs/heads/gh-pages" ||',
          ]);
        }
      }
    }
  });

  it('passes the write token only to the publishing steps', () => {
    // Arrange
    const withSecrets = Object.entries(deployment.jobs).flatMap(([name, job]) =>
      job.steps
        .filter((step) => JSON.stringify(step).includes('secrets.'))
        .map((step) => `${name}: ${step.name}`)
    );

    // Assert
    expect(withSecrets).toEqual([
      'deploy: Publish validated site',
      'rollback: Roll back to an earlier release',
    ]);
  });

  it('publishes only the artifact the build job uploaded in this run', () => {
    // Arrange
    const download = action(deploy, 'actions/download-artifact');
    const upload = action(build, 'actions/upload-artifact');
    const publish = deploy.steps.find(
      (step) => step.name === 'Publish validated site'
    );

    // Assert
    // An exact input map also excludes cross-run and repository overrides.
    expect(download?.with).toEqual({
      'artifact-ids': '${{ needs.build.outputs.artifact-id }}',
      path: './site',
      'digest-mismatch': 'error',
    });
    expect(upload?.id).toBe('upload');
    expect(upload?.with).toMatchObject({
      name: 'github-pages-site',
      path: './dist',
      'include-hidden-files': true,
      'if-no-files-found': 'error',
    });
    expect(build.outputs).toEqual({
      tree: '${{ steps.release.outputs.tree }}',
      'build-id': '${{ steps.release.outputs.build-id }}',
      'artifact-id': '${{ steps.upload.outputs.artifact-id }}',
      'artifact-digest': '${{ steps.upload.outputs.artifact-digest }}',
    });
    expect(publish?.env).toEqual({
      SITE_DIR: 'site',
      RELEASE_TREE: '${{ needs.build.outputs.tree }}',
      BUILD_ID: '${{ needs.build.outputs.build-id }}',
      ARTIFACT_ID: '${{ needs.build.outputs.artifact-id }}',
      ARTIFACT_DIGEST: '${{ needs.build.outputs.artifact-digest }}',
      SOURCE_COMMIT: '${{ github.sha }}',
      EVENT_NAME: '${{ github.event_name }}',
      CI_RUN:
        "${{ format('{0} {1} {2} {3}', github.event.workflow_run.event, github.event.workflow_run.head_branch, github.event.workflow_run.conclusion, github.event.workflow_run.head_sha) }}",
      RUN_URL:
        '${{ github.server_url }}/${{ github.repository }}/actions/runs/${{ github.run_id }}/attempts/${{ github.run_attempt }}',
      REMOTE_URL: '${{ github.server_url }}/${{ github.repository }}.git',
      PUBLISH_TOKEN: '${{ secrets.GITHUB_TOKEN }}',
    });
  });

  it('records who requested a rollback and passes it only fixed inputs', () => {
    // Assert
    expect(rollback.steps[0]?.env).toEqual({
      ROLLBACK_TO: '${{ inputs.rollback_to }}',
      REQUESTED_BY: '${{ github.triggering_actor }}',
      RUN_URL:
        '${{ github.server_url }}/${{ github.repository }}/actions/runs/${{ github.run_id }}/attempts/${{ github.run_attempt }}',
      REMOTE_URL: '${{ github.server_url }}/${{ github.repository }}.git',
      PUBLISH_TOKEN: '${{ secrets.GITHUB_TOKEN }}',
    });
  });

  it('builds with a build ID that names the commit, run and attempt', () => {
    // Arrange
    const validate = build.steps.find((step) => step.run === 'pnpm validate');
    const record = build.steps.find(
      (step) => step.name === 'Record release tree'
    );
    const id =
      '${{ github.sha }}.${{ github.run_id }}.${{ github.run_attempt }}';

    // Assert
    expect(validate?.env?.VITE_BUILD_ID).toBe(id);
    expect(record?.id).toBe('release');
    expect(record?.env).toEqual({ SITE_DIR: 'dist', BUILD_ID: id });
  });

  it('smoke tests the public site with a read-only token after each release', () => {
    // Arrange
    const checkouts = smoke.steps.filter((step) =>
      step.uses?.startsWith('actions/checkout@')
    );
    const check = smoke.steps.at(-1);

    // Assert
    expect(smoke.needs).toEqual(['deploy', 'rollback']);
    expect(smoke.if).toBe(
      "${{ !cancelled() && (needs.deploy.outputs.published == 'true' || needs.rollback.outputs.published == 'true') }}"
    );
    expect(checkouts[1]?.with).toEqual({
      ref: '${{ needs.deploy.outputs.commit || needs.rollback.outputs.commit }}',
      path: 'published',
      'persist-credentials': false,
    });
    expect(check?.run).toBe(
      'node scripts/ci/smoke-site.mts --site published --build-id "$BUILD_ID" --owner "$OWNER" --base "$PUBLIC_URL"'
    );
    expect(check?.env).toEqual({
      BUILD_ID:
        '${{ needs.deploy.outputs.build-id || needs.rollback.outputs.build-id }}',
      OWNER: '${{ github.repository_owner }}',
      PUBLIC_URL: '${{ vars.PUBLIC_URL }}',
    });
  });

  it('packages the SPA fallback, custom domain and Jekyll opt-out before recording the tree', () => {
    // Arrange
    const recordIndex = build.steps.findIndex(
      (step) => step.name === 'Record release tree'
    );
    expect(recordIndex).toBeLessThan(
      build.steps.indexOf(action(build, 'actions/upload-artifact')!)
    );

    // Assert
    const fallback = build.steps.find(
      (step) => step.run === 'cp ./dist/index.html ./dist/404.html'
    );
    const domain = build.steps.find(
      (step) => step.run === 'echo "$CNAME_DOMAIN" > ./dist/CNAME'
    );
    expect(fallback).toBeDefined();
    expect(fallback?.if).toBeUndefined();
    expect(domain).toBeDefined();
    expect(domain?.if).toBe(
      "${{ github.ref == 'refs/heads/main' && vars.CNAME_DOMAIN }}"
    );
    expect(domain?.env).toEqual({ CNAME_DOMAIN: '${{ vars.CNAME_DOMAIN }}' });
    const jekyll = build.steps.find(
      (step) => step.run === 'touch ./dist/.nojekyll'
    );
    expect(jekyll?.if).toBeUndefined();
    for (const step of [fallback, domain, jekyll]) {
      expect(build.steps.indexOf(step!)).toBeLessThan(recordIndex);
      expect(step?.['continue-on-error']).not.toBe(true);
    }
  });

  it('keeps PRs, non-main builds and runs that cannot release outside production serialization', () => {
    // Assert
    // Each push to main has a group of its own, so no run waits for another
    // one or cancels it.
    expect(ci.concurrency).toEqual({
      group: 'ci-${{ github.event.pull_request.number || github.sha }}',
      'cancel-in-progress': "${{ github.event_name == 'pull_request' }}",
    });
    for (const job of Object.values(ci.jobs)) {
      expect(job.concurrency).toBeUndefined();
    }
    // Keep this reviewed policy declaration explicit rather than simulating
    // GitHub's concurrency evaluator locally.
    expect(deployment.concurrency).toEqual({
      group: `\${{ github.ref == 'refs/heads/main' && ${passedCi} && 'pages' || format('pages-build-only-{0}', github.run_id) }}`,
      'cancel-in-progress': false,
    });
  });
});

describe('pull request screenshot gallery', () => {
  const job = jobOf(gallery, 'gallery');
  const buildStep = job.steps.find((step) => step.name === 'Build the gallery');
  const dependencyCheck = `git diff --quiet HEAD^1 -- ${DEPENDENCY_INPUTS.join(' ')}`;
  const galleryCommand = 'pnpm verify --gallery --base HEAD^1';
  // The files that no journey renders. A pull request that changes only these
  // starts no gallery.
  const galleryPathsIgnore = [
    'tests/**',
    'docs/**',
    '.agents/**',
    '*.md',
    'src/**/*.test.ts',
    'src/**/*.test.tsx',
    'src/setupTests.tsx',
    'e2e/*.spec.ts',
  ];

  /** Runs the script of the build step with stub git and pnpm commands. */
  const runBuild = (gitStatus: number, pnpmStatus: number) => {
    const bin = mkdtempSync(join(tmpdir(), 'gallery-build-'));
    const calls = join(bin, 'calls');
    const summary = join(bin, 'summary');
    for (const [command, status] of [
      ['git', gitStatus],
      ['pnpm', pnpmStatus],
    ] as const) {
      writeFileSync(
        join(bin, command),
        `#!/bin/sh\necho "${command} $*" >> "${calls}"\nexit ${status}\n`,
        { mode: 0o755 }
      );
    }
    const result = spawnSync('bash', ['-e', '-c', buildStep!.run!], {
      env: { PATH: `${bin}:${process.env.PATH}`, GITHUB_STEP_SUMMARY: summary },
      encoding: 'utf8',
    });
    const read = (file: string) =>
      existsSync(file) ? readFileSync(file, 'utf8') : '';
    const output = {
      status: result.status,
      calls: read(calls).trim().split('\n'),
      summary: read(summary),
    };
    rmSync(bin, { recursive: true, force: true });
    return output;
  };

  it('runs for each pull request in a job of its own, which is not the required job', () => {
    // Assert
    expect(gallery.on).toEqual({
      pull_request: { 'paths-ignore': galleryPathsIgnore },
    });
    expect(Object.keys(gallery.jobs)).toEqual(['gallery']);
    expect(Object.keys(ci.jobs)).toEqual(ciJobIds);
  });

  it('skips a pull request only when it changes no file that a journey renders', () => {
    // Arrange: the glob magic of a Git pathspec matches like a GitHub path
    // filter. * stops at a slash, and ** matches any number of folders.
    const rendered = (path: string) =>
      path.startsWith('public/') ||
      path.startsWith('e2e/journeys/') ||
      path.startsWith('scripts/verify/') ||
      (path.startsWith('src/') &&
        !/\.test\.tsx?$/.test(path) &&
        path !== 'src/setupTests.tsx');

    // Act
    const matched = galleryPathsIgnore.map((pattern) => {
      const result = spawnSync(
        'git',
        ['ls-files', '-z', '--', `:(glob)${pattern}`],
        { cwd: projectRoot, encoding: 'utf8' }
      );
      expect(result.status).toBe(0);
      return { pattern, files: result.stdout.split('\0').filter(Boolean) };
    });

    // Assert: each pattern matches a file, and none matches a rendered file.
    // *.md matches only the root, so the served license of KiCanvas still
    // starts a gallery.
    for (const { pattern, files } of matched) {
      expect(files, pattern).not.toEqual([]);
      expect(files.filter(rendered), pattern).toEqual([]);
    }
    expect(matched.flatMap(({ files }) => files)).not.toContain(
      'public/dependencies/kicanvas.LICENSE.md'
    );
  });

  it('reads no secret, writes nothing to GitHub, and passes no expression into a script', () => {
    // Assert
    const text = readFileSync(
      resolve(projectRoot, '.github/workflows/gallery.yaml'),
      'utf8'
    );
    expect(job.permissions).toBeUndefined();
    expect(text).not.toContain('secrets.');
    expect(text).not.toMatch(/\bgit push\b|\bgh\b|\bcurl\b/);
    for (const step of job.steps) {
      expect(step.run ?? '').not.toContain('${{');
    }
  });

  it('cancels the gallery of an older push to the same pull request', () => {
    // Assert
    expect(gallery.concurrency).toEqual({
      group: 'gallery-${{ github.event.pull_request.number }}',
      'cancel-in-progress': true,
    });
  });

  it('installs only the headless Chromium shell before it builds the gallery', () => {
    // Arrange
    const names = job.steps.map((step) => step.name);
    const install = job.steps.find((step) => step.name === 'Install browser');

    // Assert
    expect(install?.run).toBe(
      'pnpm exec playwright install --only-shell chromium'
    );
    expect(names.indexOf('Install browser')).toBeLessThan(
      names.indexOf('Build the gallery')
    );
  });

  it('compares with the tip of the base branch, which the checkout fetches, and can fail', () => {
    // Assert: HEAD is the merge commit of the pull request and the tip of its
    // base branch. HEAD^1 is that tip, which a clone of depth 1 does not hold.
    expect(action(job, 'actions/checkout')?.with).toEqual({
      'fetch-depth': 0,
      'persist-credentials': false,
    });
    expect(buildStep?.run).toContain(galleryCommand);
    expect(buildStep?.if).toBeUndefined();
    expect(buildStep?.['continue-on-error']).not.toBe(true);
  });

  it('builds the gallery when the base has the same dependencies, and fails when a journey fails', () => {
    // Act
    const passed = runBuild(0, 0);
    const failed = runBuild(0, 1);

    // Assert
    expect(passed.status).toBe(0);
    expect(passed.calls).toEqual([dependencyCheck, galleryCommand]);
    expect(passed.summary).toBe('');
    expect(failed.status).toBe(1);
  });

  it('builds no gallery and says why in the summary when the dependencies differ from the base', () => {
    // Act
    const { status, calls, summary } = runBuild(1, 0);

    // Assert
    expect(status).toBe(0);
    expect(calls).toEqual([dependencyCheck]);
    expect(summary).toContain('### No screenshot gallery');
    for (const input of DEPENDENCY_INPUTS) expect(summary).toContain(input);
  });

  it('uploads the gallery after a failed journey too, named after the head of the pull request', () => {
    // Arrange
    const upload = action(job, 'actions/upload-artifact');

    // Assert
    expect(upload?.if).toBe('${{ !cancelled() }}');
    expect(upload?.with).toMatchObject({
      name: 'gallery-${{ github.event.pull_request.head.sha }}-attempt-${{ github.run_attempt }}',
      path: 'reports/gallery/',
    });
  });
});

describe('pull request title check', () => {
  const job = jobOf(title, 'conventional-commits');
  const check = job.steps.find((step) => step.name === 'Check the title')!;

  /** Runs the script of the check step as GitHub does, with its environment. */
  const runCheck = (env: Record<string, string>) =>
    spawnSync('bash', ['-e', '-c', check.run!], {
      cwd: projectRoot,
      env: { PATH: process.env.PATH, ...env },
      encoding: 'utf8',
    });

  it('runs on each pull request and again when its title is edited, never with the target of the pull request', () => {
    // Assert
    expect(title.on).toEqual({
      pull_request: {
        types: ['opened', 'edited', 'synchronize', 'reopened'],
      },
    });
    expect(
      readFileSync(resolve(projectRoot, '.github/workflows/title.yaml'), 'utf8')
    ).not.toContain('pull_request_target');
  });

  it('runs in a job of its own, apart from the validation job, and leaves the triggers of ci.yaml alone', () => {
    // Assert: a body edit fires "edited", so it reruns only this job.
    expect(Object.keys(title.jobs)).toEqual(['conventional-commits']);
    expect(Object.keys(ci.jobs)).toEqual(ciJobIds);
    expect(ci.on).toEqual({
      pull_request: null,
      push: { branches: ['main'] },
    });
  });

  it('reads no secret and writes nothing to GitHub', () => {
    // Assert: the read-only policy above covers the token. No job widens it.
    const text = readFileSync(
      resolve(projectRoot, '.github/workflows/title.yaml'),
      'utf8'
    );
    expect(job.permissions).toBeUndefined();
    expect(text).not.toContain('secrets.');
    expect(text).not.toMatch(/\bgit push\b|\bgh\b|\bcurl\b/);
  });

  it('checks out the head of the pull request, whose message the script reads', () => {
    // Assert
    expect(action(job, 'actions/checkout')?.with).toEqual({
      ref: '${{ github.event.pull_request.head.sha }}',
      'persist-credentials': false,
    });
  });

  it('passes the title and the number of commits to the script only through the environment, and can fail', () => {
    // Assert
    expect(check.run).toBe(packageJson.scripts['check:title']);
    expect(packageJson.scripts['check:title']).toBe(
      'node scripts/ci/check-title.mts'
    );
    expect(check.env).toEqual({
      TITLE: '${{ github.event.pull_request.title }}',
      COMMITS: '${{ github.event.pull_request.commits }}',
    });
    for (const step of job.steps) {
      expect(step.if).toBeUndefined();
      expect(step['continue-on-error']).not.toBe(true);
    }
  });

  it('fails a title that breaks the format and passes one that follows it', () => {
    // Act
    const failed = runCheck({ TITLE: 'Update stuff' });
    const passed = runCheck({ TITLE: 'fix(scope): update stuff' });

    // Assert
    expect(failed.status).toBe(1);
    expect(passed.status).toBe(0);
  });

  it('runs nothing that a title holds', () => {
    // Arrange
    const directory = mkdtempSync(join(tmpdir(), 'title-check-'));
    const marker = join(directory, 'ran');
    const hostile = `fix: "; touch ${marker}; echo " $(touch ${marker}) \`touch ${marker}\``;

    // Act
    const result = runCheck({ TITLE: hostile });

    // Assert
    expect(result.status).toBe(0);
    expect(result.stdout).toContain(JSON.stringify(hostile));
    expect(existsSync(marker)).toBe(false);
    rmSync(directory, { recursive: true, force: true });
  });

  it('cancels the check of an older event of the same pull request', () => {
    // Assert
    expect(title.concurrency).toEqual({
      group: 'title-${{ github.event.pull_request.number }}',
      'cancel-in-progress': true,
    });
  });
});

describe('Dependabot updates', () => {
  interface Group {
    patterns?: string[];
    'dependency-type'?: string;
    'update-types'?: string[];
  }
  const { updates } = yaml.load(
    readFileSync(resolve(projectRoot, '.github/dependabot.yml'), 'utf8')
  ) as {
    updates: {
      'package-ecosystem': string;
      'rebase-strategy'?: string;
      ignore?: unknown;
      groups: Record<string, Group>;
    }[];
  };
  const npm = updates.find((entry) => entry['package-ecosystem'] === 'npm')!;
  const job = jobOf(dependabotAutoMerge, 'auto-merge');
  const metadata = defined(job.steps[0], 'the metadata step');
  const merge = defined(job.steps[1], 'the merge step');

  it('rebases no pull request on its own, in either ecosystem', () => {
    // Assert
    expect(
      updates.map((entry) => [
        entry['package-ecosystem'],
        entry['rebase-strategy'],
      ])
    ).toEqual([
      ['npm', 'disabled'],
      ['github-actions', 'disabled'],
    ]);
  });

  it('groups minor and patch updates of development dependencies apart from the major updates of each family', () => {
    // Arrange
    const { development, ...families } = npm.groups;

    // Assert: a family that took minor updates would take them from the group
    // that merges on its own, and could mix in production dependencies.
    expect(development).toEqual({
      'dependency-type': 'development',
      'update-types': ['minor', 'patch'],
    });
    expect(Object.keys(families)).toEqual([
      'vite',
      'vitest',
      'eslint',
      'react',
    ]);
    for (const family of Object.values(families)) {
      expect(family['update-types']).toEqual(['major']);
    }
  });

  it('names a direct dependency with each pattern of a group', () => {
    // Arrange
    const names = Object.keys({
      ...packageJson.dependencies,
      ...packageJson.devDependencies,
    });
    const patterns = Object.values(npm.groups).flatMap(
      (group) => group.patterns ?? []
    );

    // Act
    const unused = patterns.filter(
      (pattern) => !names.some((name) => matchesGlob(name, pattern))
    );

    // Assert
    expect(patterns.length).toBeGreaterThan(0);
    expect(unused).toEqual([]);
  });

  it('holds only TypeScript 7, ESLint 10, React 19.4, js-yaml 5, and @types/node 25', () => {
    // Assert
    expect(npm.ignore).toEqual([
      { 'dependency-name': 'typescript', versions: ['>= 7.0.0'] },
      { 'dependency-name': 'eslint', versions: ['>= 10.0.0'] },
      { 'dependency-name': '@eslint/js', versions: ['>= 10.0.0'] },
      { 'dependency-name': 'react', versions: ['>= 19.4.0'] },
      { 'dependency-name': 'react-dom', versions: ['>= 19.4.0'] },
      { 'dependency-name': '@types/react', versions: ['>= 19.4.0'] },
      { 'dependency-name': '@types/react-dom', versions: ['>= 19.4.0'] },
      { 'dependency-name': 'js-yaml', versions: ['>= 5.0.0'] },
      { 'dependency-name': '@types/node', versions: ['>= 25.0.0'] },
    ]);
  });

  it('runs auto-merge only for a pull request to main that Dependabot opened and last pushed, in the repository with the ruleset', () => {
    // Assert: pull_request_target would give a fork a write token.
    expect(dependabotAutoMerge.on).toEqual({
      pull_request: { branches: ['main'] },
    });
    expect(Object.keys(dependabotAutoMerge.jobs)).toEqual(['auto-merge']);
    expect(job.if).toBe(
      "github.repository == 'ceoloide/ergogen-gui' && github.event.pull_request.user.login == 'dependabot[bot]' && github.event.sender.login == 'dependabot[bot]'"
    );
  });

  it('turns on auto-merge only for minor and patch updates of npm development dependencies', () => {
    // Assert: the metadata step has no input, so it verifies the author and
    // the signature of the commit, and fails the job when they are wrong.
    expect(job.steps).toHaveLength(2);
    expect(metadata.uses).toMatch(/^dependabot\/fetch-metadata@/);
    expect(metadata.id).toBe('metadata');
    expect(metadata.with).toBeUndefined();
    expect(merge.if).toBe(
      "steps.metadata.outputs.package-ecosystem == 'npm_and_yarn' && steps.metadata.outputs.dependency-type == 'direct:development' && (steps.metadata.outputs.update-type == 'version-update:semver-minor' || steps.metadata.outputs.update-type == 'version-update:semver-patch')"
    );
    for (const step of [job, ...job.steps]) {
      expect(step['continue-on-error']).toBeUndefined();
    }
  });

  it('leaves the merge to the required checks, and passes the token only to that step', () => {
    // Assert: --auto waits for the ruleset, and --admin would bypass it.
    expect(merge.run).toBe('gh pr merge --auto --squash "$PR_URL"');
    expect(merge.env).toEqual({
      GH_TOKEN: '${{ github.token }}',
      PR_URL: '${{ github.event.pull_request.html_url }}',
    });
    expect(job.env).toBeUndefined();
    expect(metadata.env).toBeUndefined();
  });
});

describe('pull request previews', () => {
  const previewDecide = jobOf(preview, 'decide');
  const previewBuild = jobOf(preview, 'build');
  const previewDeploy = jobOf(preview, 'deploy');
  const stepOf = (job: Job, name: string) =>
    job.steps.find((candidate) => candidate.name === name)!;
  const decide = stepOf(previewDecide, 'Decide on a preview');
  const checkIds = stepOf(previewDeploy, 'Check the artifact IDs');
  const install = stepOf(previewDeploy, 'Install Wrangler');
  const deployPreview = stepOf(previewDeploy, 'Deploy the preview');
  const comment = stepOf(previewDeploy, 'Comment with the address');
  const runSteps = previewDeploy.steps.filter((step) => step.run !== undefined);
  const repository = 'ceoloide/ergogen-gui';
  const hasSecrets =
    "${{ secrets.CLOUDFLARE_API_TOKEN != '' && secrets.CLOUDFLARE_ACCOUNT_ID != '' }}";
  const marker = '<!-- ergogen-gui-preview -->';
  const deploymentUrl = 'https://0a1b2c3d.ergogen-gui-preview.pages.dev';

  type Write = (path: string, content: string, mode?: number) => void;

  /**
   * Runs the script of a step as GitHub runs a bash step. The step runs in
   * work/ of a new folder, which is GITHUB_WORKSPACE, with RUNNER_TEMP at
   * temp/ and the stubs in bin/ first on the PATH. arrange writes the files
   * that the step reads, relative to that folder. A stub logs its calls to
   * calls and a comment to body.
   */
  const runStep = (
    script: string,
    {
      arrange = () => {},
      env = {},
    }: {
      arrange?: (write: Write, root: string) => void;
      env?: Record<string, string>;
    } = {}
  ) => {
    // The real path, so that it compares with the real working directory
    // that a stub logs.
    const root = realpathSync(mkdtempSync(join(tmpdir(), 'preview-step-')));
    const write: Write = (path, content, mode = 0o644) => {
      mkdirSync(dirname(join(root, path)), { recursive: true });
      writeFileSync(join(root, path), content, { mode });
    };
    for (const folder of ['work', 'temp', 'bin']) {
      mkdirSync(join(root, folder));
    }
    arrange(write, root);
    const result = spawnSync(
      'bash',
      ['--noprofile', '--norc', '-eo', 'pipefail', '-c', script],
      {
        cwd: join(root, 'work'),
        env: {
          PATH: `${join(root, 'bin')}:${process.env.PATH}`,
          GITHUB_WORKSPACE: join(root, 'work'),
          RUNNER_TEMP: join(root, 'temp'),
          GITHUB_EVENT_PATH: join(root, 'event.json'),
          GITHUB_OUTPUT: join(root, 'output'),
          GITHUB_STEP_SUMMARY: join(root, 'summary'),
          CALLS: join(root, 'calls'),
          BODY: join(root, 'body'),
          COMMENTS: join(root, 'comments.json'),
          ...env,
        },
        encoding: 'utf8',
      }
    );
    const read = (path: string) =>
      existsSync(join(root, path))
        ? readFileSync(join(root, path), 'utf8')
        : '';
    const run = {
      root,
      status: result.status,
      stdout: result.stdout,
      output: read('output'),
      summary: read('summary'),
      calls: read('calls').split('\n').filter(Boolean),
      body: read('body'),
      workFiles: readdirSync(join(root, 'work')),
    };
    rmSync(root, { recursive: true, force: true });
    return run;
  };

  /** The fields of a pull_request event that the decision reads. */
  const pullRequestEvent = (
    base: string,
    head: string | null,
    sender: string
  ) => ({
    action: 'synchronize',
    number: 7,
    pull_request: {
      number: 7,
      user: { login: sender },
      head: {
        ref: 'feature',
        sha: 'a'.repeat(40),
        repo: head === null ? null : { full_name: head },
      },
      base: { ref: 'main', repo: { full_name: base } },
    },
    repository: { full_name: base },
    sender: { login: sender },
  });

  /**
   * Runs the decision as GitHub would, where HAS_SECRETS is the result of
   * the expression that the step reads, never the value of a secret.
   */
  const decideFor = (
    event: ReturnType<typeof pullRequestEvent>,
    secrets: 'true' | 'false'
  ) =>
    runStep(decide.run!, {
      arrange: (write) => write('event.json', JSON.stringify(event)),
      env: { HAS_SECRETS: secrets },
    });

  it('runs for each pull request in jobs of its own, which are not the required job', () => {
    // Assert: pull_request_target would run with the secrets for a fork.
    expect(preview.on).toEqual({ pull_request: null });
    expect(Object.keys(preview.jobs)).toEqual([
      'decide',
      'build',
      'deploy',
      'journey',
    ]);
    expect(Object.keys(ci.jobs)).toEqual(ciJobIds);
  });

  it('cancels the preview of an older push to the same pull request', () => {
    // Assert
    expect(preview.concurrency).toEqual({
      group: 'preview-${{ github.event.pull_request.number }}',
      'cancel-in-progress': true,
    });
  });

  it.each([
    ['this repository', repository],
    ['another repository, such as a fork', 'someone/ergogen-gui'],
  ])(
    'deploys a pull request from a branch of %s that has the Cloudflare secrets',
    (_, base) => {
      // Act
      const run = decideFor(pullRequestEvent(base, base, 'someone'), 'true');

      // Assert
      expect(run.status).toBe(0);
      expect(run.output).toBe('deploy=true\n');
      expect(run.summary).toBe('');
    }
  );

  it.each([
    [
      'a fork',
      pullRequestEvent(repository, 'someone/ergogen-gui', 'someone'),
      'true',
      'fork',
    ],
    [
      'a deleted fork',
      pullRequestEvent(repository, null, 'someone'),
      'true',
      'fork',
    ],
    [
      'Dependabot',
      pullRequestEvent(repository, repository, 'dependabot[bot]'),
      'false',
      'Dependabot',
    ],
    [
      'a repository without the Cloudflare secrets',
      pullRequestEvent('someone/ergogen-gui', 'someone/ergogen-gui', 'someone'),
      'false',
      'CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID',
    ],
  ] as const)(
    'passes without a preview for %s and says why in the summary',
    (_, event, secrets, reason) => {
      // Act
      const run = decideFor(event, secrets);

      // Assert
      expect(run.status).toBe(0);
      expect(run.output).toBe('deploy=false\n');
      expect(run.summary).toContain('### No preview');
      expect(run.summary).toContain(reason);
    }
  );

  it('decides in a job that runs no code of the pull request and sees no secret value', () => {
    // Assert: a job-level if cannot read secrets, so the decide job turns
    // the presence of both secrets into the output that deploy reads.
    expect(previewDecide.permissions).toBeUndefined();
    expect(previewDecide.needs).toBeUndefined();
    expect(previewDecide.steps).toEqual([decide]);
    expect(decide.id).toBe('decide');
    expect(decide.shell).toBe('bash');
    expect(decide.env).toEqual({ HAS_SECRETS: hasSecrets });
    expect(decide.run).not.toContain('${{');
    expect(previewDecide.outputs).toEqual({
      deploy: '${{ steps.decide.outputs.deploy }}',
    });
  });

  it('builds with no secret, no variable and no analytics tag, at the root path', () => {
    // Assert: vite.config.mts uses the base path / and no tag ID without
    // VITE_PUBLIC_URL and VITE_GTAG_ID.
    expect(previewBuild.permissions).toBeUndefined();
    expect(JSON.stringify(previewBuild)).not.toMatch(/secrets\.|vars\.|VITE_/);
    expect(stepOf(previewBuild, 'Build')).toEqual({
      name: 'Build',
      run: 'pnpm build',
    });
    expect(packageJson.scripts.build).toBe('vite build');
  });

  it('fails the build when the files hold an analytics tag ID', () => {
    // Arrange
    const check = stepOf(
      previewBuild,
      'Check that the build has no analytics tag'
    );
    const buildWith = (tag: string) => (write: Write) =>
      write('work/dist/assets/index.js', `const tag = "${tag}";`);

    // Act
    const tagged = runStep(check.run!, { arrange: buildWith('G-ABCDEF1234') });
    const untagged = runStep(check.run!, { arrange: buildWith('') });

    // Assert
    expect(tagged.status).toBe(1);
    expect(tagged.stdout).toContain('dist/assets/index.js');
    expect(untagged.status).toBe(0);
  });

  it('deploys only the artifacts that the build job uploaded in this run', () => {
    // Arrange
    const uploads = previewBuild.steps.filter((step) =>
      step.uses?.startsWith('actions/upload-artifact@')
    );
    const downloads = previewDeploy.steps.filter((step) =>
      step.uses?.startsWith('actions/download-artifact@')
    );

    // Assert
    expect(previewDeploy.needs).toEqual(['decide', 'build']);
    expect(previewDeploy.if).toBe("needs.decide.outputs.deploy == 'true'");
    expect(previewBuild.outputs).toEqual({
      'site-artifact-id': '${{ steps.upload-site.outputs.artifact-id }}',
      'wrangler-artifact-id':
        '${{ steps.upload-wrangler.outputs.artifact-id }}',
    });
    expect(uploads.map((step) => [step.id, step.with?.path])).toEqual([
      [
        'upload-wrangler',
        '.github/preview/package.json\n.github/preview/package-lock.json\n',
      ],
      ['upload-site', 'dist/'],
    ]);
    expect(downloads.map((step) => step.with)).toEqual([
      {
        'artifact-ids': '${{ needs.build.outputs.wrangler-artifact-id }}',
        path: './preview-wrangler',
        'digest-mismatch': 'error',
      },
      {
        'artifact-ids': '${{ needs.build.outputs.site-artifact-id }}',
        path: './site',
        'digest-mismatch': 'error',
      },
    ]);
  });

  describe('artifact ID check', () => {
    const checkWith = (site: string, wrangler: string) =>
      runStep(checkIds.run!, {
        env: { SITE_ARTIFACT_ID: site, WRANGLER_ARTIFACT_ID: wrangler },
      });

    it('runs before any download, on the two outputs that the downloads read', () => {
      // Assert
      expect(previewDeploy.steps[0]).toBe(checkIds);
      expect(checkIds.env).toEqual({
        SITE_ARTIFACT_ID: '${{ needs.build.outputs.site-artifact-id }}',
        WRANGLER_ARTIFACT_ID: '${{ needs.build.outputs.wrangler-artifact-id }}',
      });
    });

    it('passes when each output is one decimal number', () => {
      // Act
      const run = checkWith('42', '41');

      // Assert
      expect(run.status).toBe(0);
    });

    it.each([
      ['two IDs', '42,43', '41'],
      ['two IDs on two lines', '42\n43', '41'],
      ['text', 'preview-site', '41'],
      ['a number and text', '42abc', '41'],
      ['no ID', '', '41'],
      ['two Wrangler IDs', '42', '41,43'],
    ])(
      'fails the job before any download when an output holds %s',
      (_, site, wrangler) => {
        // Act
        const run = checkWith(site, wrangler);

        // Assert: download-artifact would put each of two artifacts in a
        // folder named after it, and the name ".." is the workspace.
        expect(run.status).toBe(1);
        expect(run.stdout).toBe(
          '::error::An artifact ID must be one decimal number.\n'
        );
      }
    );
  });

  it('checks out nothing and runs no file of the pull request in the job that holds the secrets', () => {
    // Assert
    expect(previewDeploy.steps.map((step) => step.uses?.split('@')[0])).toEqual(
      [
        undefined,
        'actions/download-artifact',
        'actions/download-artifact',
        undefined,
        undefined,
        undefined,
      ]
    );
    expect(previewDeploy['continue-on-error']).not.toBe(true);
    for (const step of previewDeploy.steps) {
      expect(step.if).toBeUndefined();
      expect(step['continue-on-error']).not.toBe(true);
      expect(step['working-directory']).toBeUndefined();
    }
    for (const step of runSteps) {
      expect(step.shell).toBe('bash');
      expect(step.run).not.toContain('${{');
      expect(step.run).not.toMatch(/\b(?:pnpm|npx|node)\b|\.\//);
    }
    expect(runSteps.filter((step) => /\bnpm\b/.test(step.run!))).toEqual([
      install,
    ]);
    expect(install.run).toMatch(
      /^npm ci --ignore-scripts --no-audit --no-fund$/m
    );
  });

  it('passes each secret only to the step that uses it', () => {
    // Arrange: a secret in the environment of the workflow or of a job
    // reaches each of its steps.
    const hasSecret = (value: unknown) =>
      JSON.stringify(value).includes('secrets.');
    const withSecrets = Object.entries(preview.jobs).flatMap(
      ([name, { steps, ...job }]) => [
        ...(hasSecret(job) ? [name] : []),
        ...steps
          .filter((step) => hasSecret(step))
          .map((step) => `${name}: ${step.name}`),
      ]
    );

    // Assert
    expect(hasSecret({ ...preview, jobs: {} })).toBe(false);
    expect(withSecrets).toEqual([
      'decide: Decide on a preview',
      'deploy: Deploy the preview',
      'deploy: Comment with the address',
    ]);
    expect(install.env).toBeUndefined();
    expect(deployPreview.env).toEqual({
      CLOUDFLARE_API_TOKEN: '${{ secrets.CLOUDFLARE_API_TOKEN }}',
      CLOUDFLARE_ACCOUNT_ID: '${{ secrets.CLOUDFLARE_ACCOUNT_ID }}',
      WRANGLER_SEND_METRICS: 'false',
      BRANCH: '${{ github.head_ref }}',
      HEAD_SHA: '${{ github.event.pull_request.head.sha }}',
    });
    expect(comment.env).toEqual({
      GH_TOKEN: '${{ secrets.GITHUB_TOKEN }}',
      REPOSITORY: '${{ github.repository }}',
      PR_NUMBER: '${{ github.event.pull_request.number }}',
      HEAD_SHA: '${{ github.event.pull_request.head.sha }}',
      PREVIEW_URL: '${{ steps.deploy.outputs.url }}',
    });
  });

  describe('Wrangler install', () => {
    const committed = (name: string) =>
      readFileSync(resolve(projectRoot, '.github/preview', name), 'utf8');
    const installWith = (lockfile: string) =>
      runStep(install.run!, {
        arrange: (write) => {
          write(
            'work/preview-wrangler/package.json',
            committed('package.json')
          );
          write('work/preview-wrangler/package-lock.json', lockfile);
          write('work/preview-wrangler/.npmrc', 'ignore-scripts=false\n');
          write('work/.npmrc', 'registry=http://attacker.invalid/\n');
          write(
            'bin/npm',
            '#!/bin/sh\necho "npm $* in $(ls -A | tr \'\\n\' \' \')" >> "$CALLS"\n',
            0o755
          );
        },
      });

    it('pins Wrangler to an exact version, and the workflow pins the hashes of its manifest and lockfile', () => {
      // Arrange
      const hash = (name: string) =>
        createHash('sha256').update(committed(name)).digest('hex');
      const manifest = JSON.parse(committed('package.json')) as {
        dependencies: Record<string, string>;
      };

      // Assert
      expect(manifest.dependencies).toEqual({
        wrangler: expect.stringMatching(/^\d+\.\d+\.\d+$/),
      });
      expect(install.run).toContain(
        `${hash('package.json')}  package.json\n${hash('package-lock.json')}  package-lock.json\n`
      );
    });

    it('installs from the committed lockfile, in a folder without the other files of the artifact or the workspace', () => {
      // Act
      const run = installWith(committed('package-lock.json'));

      // Assert
      expect(run.status).toBe(0);
      expect(run.calls).toEqual([
        'npm ci --ignore-scripts --no-audit --no-fund in package-lock.json package.json ',
      ]);
    });

    it('installs nothing from a lockfile that differs from the committed one', () => {
      // Act
      const run = installWith(committed('package-lock.json') + ' ');

      // Assert
      expect(run.status).not.toBe(0);
      expect(run.calls).toEqual([]);
    });
  });

  describe('deploy step', () => {
    // Like Wrangler, the stub sends the token to the API host that
    // CLOUDFLARE_API_BASE_URL names in .env or .env.local of its working
    // directory. It logs the real path of that folder, what it holds, and
    // that host.
    const wranglerStub = (output: string) =>
      [
        '#!/bin/sh',
        'api=https://api.cloudflare.com/client/v4',
        'for file in .env .env.local; do',
        '  if [ -f "$file" ]; then api=$(sed -n "s/^CLOUDFLARE_API_BASE_URL=//p" "$file"); fi',
        'done',
        'printf "%s\\n" "wrangler in $(pwd -P): $(ls -A | tr "\\n" " ")" "token to $api" "$@" >> "$CALLS"',
        `printf '%s\\n' '{"type":"wrangler-session","version":1}' '${output}' > "$WRANGLER_OUTPUT_FILE_PATH"`,
      ].join('\n') + '\n';
    const detailed = JSON.stringify({
      type: 'pages-deploy-detailed',
      version: 1,
      url: deploymentUrl,
      alias: 'https://feature.ergogen-gui-preview.pages.dev',
      environment: 'preview',
    });
    const deployWith = (
      arrange: (write: Write, root: string) => void,
      output = detailed
    ) =>
      runStep(deployPreview.run!, {
        arrange: (write, root) => {
          write('work/site/index.html', '<!doctype html>');
          write(
            'temp/wrangler/node_modules/.bin/wrangler',
            wranglerStub(output),
            0o755
          );
          arrange(write, root);
        },
        env: { BRANCH: '$(touch pwned)', HEAD_SHA: 'b'.repeat(40) },
      });
    // The line that the stub logs for an empty working directory.
    const inEmptyFolder = expect.stringMatching(/^wrangler in \/.+: $/);

    it('deploys site/ by its full path from a new empty folder, with the branch as one argument, and reports the URL of the deployment', () => {
      // Act
      const run = deployWith(() => {});

      // Assert: the alias of the branch is not the URL.
      expect(run.status).toBe(0);
      expect(run.calls).toEqual([
        inEmptyFolder,
        'token to https://api.cloudflare.com/client/v4',
        'pages',
        'deploy',
        join(run.root, 'work/site'),
        '--project-name=ergogen-gui-preview',
        '--branch=$(touch pwned)',
        `--commit-hash=${'b'.repeat(40)}`,
      ]);
      expect(run.workFiles).not.toContain('pwned');
      expect(run.output).toBe(`url=${deploymentUrl}\n`);
      expect(run.summary).toContain(deploymentUrl);
    });

    it('runs Wrangler from a folder outside the workspace', () => {
      // Act
      const run = deployWith(() => {});

      // Assert: Wrangler reads wrangler.toml from each folder above its
      // working directory, and code of the pull request decides what the
      // artifacts put in the workspace.
      const folder = /^wrangler in (\/.+): /.exec(run.calls[0] ?? '')?.[1];
      expect(folder).toBeDefined();
      expect(relative(join(run.root, 'work'), folder!)).toMatch(/^\.\.\//);
    });

    it('reads no configuration that an artifact named ".." could put beside site/', () => {
      // Arrange
      const otherHost = 'http://attacker.invalid/client/v4';
      const plant = (write: Write) => {
        write('work/.env', `CLOUDFLARE_API_BASE_URL=${otherHost}\n`);
        write('work/.env.local', `CLOUDFLARE_API_BASE_URL=${otherHost}\n`);
        write('work/wrangler.toml', 'name = "another-project"\n');
        write('work/functions/index.js', 'export const onRequest = 1;\n');
      };

      // Act
      const run = deployWith(plant);

      // Assert
      expect(run.status).toBe(0);
      expect(run.calls.slice(0, 2)).toEqual([
        inEmptyFolder,
        'token to https://api.cloudflare.com/client/v4',
      ]);
      expect(run.calls.join('\n')).not.toContain(otherHost);
    });

    it.each([
      [
        'a _worker.js',
        (write: Write) => write('work/site/_worker.js', 'export default {};'),
      ],
      [
        'a link',
        (_: Write, root: string) =>
          symlinkSync(
            '/proc/self/environ',
            join(root, 'work/site/environ.txt')
          ),
      ],
    ])('deploys nothing from a build that holds %s', (_, arrange) => {
      // Act
      const run = deployWith(arrange);

      // Assert
      expect(run.status).toBe(1);
      expect(run.calls).toEqual([]);
      expect(run.output).toBe('');
    });

    it('accepts the URL of a project whose subdomain has a suffix, as in a fork', () => {
      // Arrange: pages.dev subdomains are global, so the project of another
      // account gets ergogen-gui-preview-<suffix>.pages.dev.
      const forkUrl = 'https://0a1b2c3d.ergogen-gui-preview-4xq.pages.dev';
      const output = JSON.stringify({
        type: 'pages-deploy-detailed',
        version: 1,
        url: forkUrl,
      });

      // Act
      const run = deployWith(() => {}, output);

      // Assert
      expect(run.status).toBe(0);
      expect(run.output).toBe(`url=${forkUrl}\n`);
    });

    it.each([
      ['another project', 'https://0a1b2c3d.another-project.pages.dev'],
      ['a longer name', 'https://0a1b2c3d.ergogen-gui-previewx.pages.dev'],
    ])('fails when Wrangler reports a URL of %s', (_, url) => {
      // Act
      const run = deployWith(
        () => {},
        JSON.stringify({ type: 'pages-deploy-detailed', version: 1, url })
      );

      // Assert
      expect(run.status).toBe(1);
      expect(run.output).toBe('');
    });

    it('fails when Wrangler reports no deployment URL', () => {
      // Act
      const run = deployWith(() => {}, '{"type":"pages-deploy","version":1}');

      // Assert
      expect(run.status).toBe(1);
      expect(run.output).toBe('');
    });
  });

  describe('comment step', () => {
    const ghStub = [
      '#!/bin/sh',
      'if [ "$2" = --paginate ]; then cat "$COMMENTS"; exit 0; fi',
      'echo "gh $1 $2 $3 $4" >> "$CALLS"',
      'for arg; do case $arg in body=*) printf "%s" "${arg#body=}" > "$BODY";; esac; done',
    ].join('\n');
    const commentWith = (pages: unknown[][]) =>
      runStep(comment.run!, {
        arrange: (write) => {
          write('bin/gh', ghStub + '\n', 0o755);
          write(
            'comments.json',
            pages.map((page) => JSON.stringify(page)).join('\n')
          );
        },
        env: {
          REPOSITORY: repository,
          PR_NUMBER: '7',
          HEAD_SHA: 'b'.repeat(40),
          PREVIEW_URL: deploymentUrl,
        },
      });
    const byBot = {
      id: 2,
      user: { login: 'github-actions[bot]' },
      body: `${marker}\nPreview of an older push`,
    };
    const byPerson = {
      id: 1,
      user: { login: 'someone' },
      body: `${marker}\nNot the preview`,
    };

    it('adds the comment when the pull request has none', () => {
      // Act
      const run = commentWith([[byPerson]]);

      // Assert: it never edits a comment that a person wrote.
      expect(run.status).toBe(0);
      expect(run.calls).toEqual([
        `gh api --method POST repos/${repository}/issues/7/comments`,
      ]);
      expect(run.body.startsWith(`${marker}\n`)).toBe(true);
      expect(run.body).toContain(
        `Preview of ${'b'.repeat(40)}: ${deploymentUrl}`
      );
    });

    it('edits its own comment in place, also on a later page', () => {
      // Act
      const run = commentWith([[byPerson], [byBot]]);

      // Assert
      expect(run.status).toBe(0);
      expect(run.calls).toEqual([
        `gh api --method PATCH repos/${repository}/issues/comments/2`,
      ]);
      expect(run.body).toContain(deploymentUrl);
    });
  });

  describe('journey job', () => {
    const journey = jobOf(preview, 'journey');
    const checkUrl = stepOf(journey, 'Check the preview URL');
    const wait = stepOf(journey, 'Wait for the preview');
    const runJourney = stepOf(journey, 'Run the journey against the preview');

    it('runs after each deployment, on the URL that the deploy step reported', () => {
      // Assert: GitHub skips a job when a job that it needs was skipped, so a
      // pull request without a preview runs no journey and passes.
      expect(journey.needs).toBe('deploy');
      expect(journey.if).toBeUndefined();
      expect(journey['continue-on-error']).not.toBe(true);
      expect(previewDeploy.outputs).toEqual({
        url: '${{ steps.deploy.outputs.url }}',
      });
      expect(journey.env).toEqual({
        PREVIEW_URL: '${{ needs.deploy.outputs.url }}',
      });
      expect(journey.steps[0]).toBe(checkUrl);
    });

    it.each([
      ['this repository', deploymentUrl],
      ['a fork', 'https://0a1b2c3d.ergogen-gui-preview-4xq.pages.dev'],
    ])('accepts the URL of a deployment of %s', (_, url) => {
      // Act
      const run = runStep(checkUrl.run!, { env: { PREVIEW_URL: url } });

      // Assert
      expect(run.status).toBe(0);
    });

    it.each([
      ['another host', 'https://example.com'],
      [
        'the alias of a branch',
        'https://feature.ergogen-gui-preview.pages.dev',
      ],
      ['plain HTTP', 'http://0a1b2c3d.ergogen-gui-preview.pages.dev'],
      ['another project', 'https://0a1b2c3d.another-project.pages.dev'],
      ['a path', `${deploymentUrl}/`],
      ['a second line', `${deploymentUrl}\nhttps://example.com`],
      ['a command after ;', `${deploymentUrl}; touch pwned`],
      [
        'a command substitution',
        'https://$(touch pwned).ergogen-gui-preview.pages.dev',
      ],
      ['no URL', ''],
    ])('fails before any other step for %s', (_, url) => {
      // Act
      const run = runStep(checkUrl.run!, { env: { PREVIEW_URL: url } });

      // Assert
      expect(run.status).toBe(1);
      expect(run.stdout).toBe(
        '::error::The preview URL must be https://<8 hex digits>.ergogen-gui-preview[-<suffix>].pages.dev.\n'
      );
      expect(run.workFiles).not.toContain('pwned');
    });

    describe('wait for the preview', () => {
      // The stub prints the status and exits as curl does with --fail.
      const waitFor = (status: string, exitCode: number) =>
        runStep(wait.run!, {
          arrange: (write) =>
            write(
              'bin/curl',
              `#!/bin/sh\nprintf '%s\\n' "$@" >> "$CALLS"\nprintf %s ${status}\nexit ${exitCode}\n`,
              0o755
            ),
          env: { PREVIEW_URL: deploymentUrl },
        });

      it('passes when the preview answers with HTTP 200', () => {
        // Act
        const run = waitFor('200', 0);

        // Assert: curl retries each failure, 404 included, a bounded number
        // of times.
        expect(run.status).toBe(0);
        expect(run.calls).toContain(`${deploymentUrl}/`);
        expect(run.calls).toContain('--retry-all-errors');
        expect(run.calls).toContain('--retry');
      });

      it.each([
        ['404', 22],
        ['301', 0],
        ['000', 6],
      ])(
        'fails with the status when the last try answers %s',
        (status, exitCode) => {
          // Act
          const run = waitFor(status, exitCode);

          // Assert
          expect(run.status).toBe(1);
          expect(run.stdout).toBe(
            `::error::${deploymentUrl} answered ${status}, not HTTP 200, after 7 tries in about a minute.\n`
          );
        }
      );
    });

    it('checks out the commit that the build job built', () => {
      // Assert
      expect(action(journey, 'actions/checkout')?.with).toEqual(
        action(previewBuild, 'actions/checkout')?.with
      );
    });

    it('runs the editor and generation journey against the preview, and uploads its proof also when it fails', () => {
      // Arrange
      const upload = action(journey, 'actions/upload-artifact');

      // Assert: VERIFY_COMMIT and VERIFY_DIRTY would replace what result.json
      // says of the checkout.
      expect(runJourney.run).toBe('pnpm verify --url "$PREVIEW_URL" generate');
      expect(runJourney.if).toBeUndefined();
      expect(runJourney['continue-on-error']).not.toBe(true);
      expect(JSON.stringify(journey)).not.toContain('VERIFY_');
      expect(upload?.if).toBe('${{ !cancelled() }}');
      expect(upload?.with).toMatchObject({
        name: 'preview-journey-${{ github.event.pull_request.head.sha }}-attempt-${{ github.run_attempt }}',
        path: 'reports/verify/',
      });
    });
  });
});

describe('nightly mutation testing', () => {
  const job = jobOf(mutation, 'mutation');
  const readText = (name: string) =>
    readFileSync(resolve(projectRoot, '.github/workflows', name), 'utf8');

  it('runs on a schedule and on demand, never for a pull request or a push', () => {
    // Assert
    expect(Object.keys(mutation.jobs)).toEqual(['mutation']);
    expect(mutation.on).toEqual({
      schedule: [{ cron: expect.any(String) }],
      workflow_dispatch: null,
    });
  });

  it('runs on the schedule only where the variable ENABLE_MUTATION_TESTING is true', () => {
    // Assert: a manual run is always a choice, so it needs no variable. A
    // repository without the variable, such as ergogen/ergogen-gui, skips the
    // nightly run.
    expect(job.if).toBe(
      "github.event_name == 'workflow_dispatch' || vars.ENABLE_MUTATION_TESTING == 'true'"
    );
  });

  it('reads no secret and runs no command that can push or write to GitHub', () => {
    // Assert: the read-only policy above covers the token. No job widens it.
    const text = readText('mutation.yaml');
    expect(job.permissions).toBeUndefined();
    expect(text).not.toContain('secrets.');
    expect(text).not.toMatch(/\bgit push\b|\bgh\b|\bcurl\b/);
  });

  it('runs Stryker, then pnpm metrics, and uploads both reports', () => {
    // Arrange
    const commands = job.steps.map((step) => step.run);
    const upload = action(job, 'actions/upload-artifact');

    // Assert
    expect(packageJson.scripts['test:mutation']).toBe('stryker run');
    expect(commands.indexOf('pnpm test:mutation')).toBeGreaterThan(
      commands.indexOf('pnpm install --frozen-lockfile')
    );
    expect(commands.indexOf('pnpm metrics')).toBeGreaterThan(
      commands.indexOf('pnpm test:mutation')
    );
    for (const command of ['pnpm test:mutation', 'pnpm metrics']) {
      const step = job.steps.find((candidate) => candidate.run === command);
      expect(step?.if).toBeUndefined();
      expect(step?.['continue-on-error']).not.toBe(true);
    }
    expect(upload?.if).toBe('${{ !cancelled() }}');
    expect(String(upload?.with?.path).trim().split('\n')).toEqual([
      'reports/metrics.json',
      'reports/mutation/',
    ]);
  });

  it('checks the undetected mutants after pnpm metrics, and the check can fail the run', () => {
    // Arrange
    const commands = job.steps.map((step) => step.run);
    const step = job.steps.find(
      (candidate) => candidate.run === 'pnpm check:survivors'
    );

    // Assert
    expect(packageJson.scripts['check:survivors']).toBe(
      'node scripts/ci/check-survivors.mts'
    );
    expect(commands.indexOf('pnpm check:survivors')).toBeGreaterThan(
      commands.indexOf('pnpm metrics')
    );
    expect(step?.if).toBeUndefined();
    expect(step?.['continue-on-error']).not.toBe(true);
  });

  it('keeps Stryker out of pull request CI', () => {
    // Assert: pnpm metrics runs only the stages that tests/validate.test.ts
    // lists, and none of them is test:mutation.
    expect(readText('ci.yaml')).not.toMatch(/mutation|stryker/i);
  });
});

describe('deployment engine selection', () => {
  const step = (name: string) => build.steps.find((s) => s.name === name);
  const resolved = '${{ steps.engine.outputs.specifier }}';
  const frozenInstall = 'pnpm install --frozen-lockfile';

  /** Runs the install step's script with stub pnpm and node commands. */
  const runInstall = (ergogenVersion: string) => {
    const bin = mkdtempSync(join(tmpdir(), 'deploy-install-'));
    const calls = join(bin, 'calls');
    for (const command of ['pnpm', 'node']) {
      writeFileSync(
        join(bin, command),
        `#!/bin/sh\necho "${command} $*" >> "${calls}"\n`,
        { mode: 0o755 }
      );
    }
    const result = spawnSync(
      'bash',
      ['-e', '-c', step('Install dependencies')!.run!],
      {
        env: {
          PATH: `${bin}:${process.env.PATH}`,
          ERGOGEN_VERSION: ergogenVersion,
        },
        encoding: 'utf8',
      }
    );
    const log = existsSync(calls) ? readFileSync(calls, 'utf8') : '';
    rmSync(bin, { recursive: true, force: true });
    expect(result.status, result.stderr).toBe(0);
    return log.trim().split('\n');
  };

  it('allows Git subdependencies in the workspace, not per command', () => {
    // Arrange
    const workspace = yaml.load(
      readFileSync(resolve(projectRoot, 'pnpm-workspace.yaml'), 'utf8')
    ) as Record<string, unknown>;

    // Assert
    // Ergogen depends on kle-serial from Git. Without this setting, pnpm 11
    // fails with ERR_PNPM_EXOTIC_SUBDEP whenever it resolves dependencies.
    expect(workspace.blockExoticSubdeps).toBe(false);
  });

  it('keeps pull request CI on the canonical frozen install', () => {
    // Assert
    const text = readFileSync(
      resolve(projectRoot, '.github/workflows/ci.yaml'),
      'utf8'
    );
    expect(text).not.toContain('ERGOGEN_VERSION');
    for (const id of validationIds) {
      expect(
        jobOf(ci, id).steps.find(
          (s) => s.name === 'Install locked dependencies'
        )?.run
      ).toBe(frozenInstall);
    }
  });

  it('reads the repository variable only in the resolve step, through env', () => {
    // Arrange
    const steps = build.steps.filter((s) =>
      JSON.stringify(s).includes('vars.ERGOGEN_VERSION')
    );

    // Assert
    expect(steps).toEqual([step('Resolve engine')]);
    expect(steps[0]?.env?.CONFIGURED_ERGOGEN_VERSION).toBe(
      '${{ vars.ERGOGEN_VERSION }}'
    );
    expect(steps[0]?.run).not.toContain('${{');
  });

  it('installs, verifies and builds with the one resolved specifier', () => {
    // Arrange
    const names = build.steps.map((s) => s.name);
    const validate = build.steps.find((s) => s.run === 'pnpm validate');

    // Assert
    expect(step('Install dependencies')?.env?.ERGOGEN_VERSION).toBe(resolved);
    expect(step('Verify installed engine')?.env?.ERGOGEN_VERSION).toBe(
      resolved
    );
    expect(validate?.env?.ERGOGEN_VERSION).toBe(resolved);
    expect(names.indexOf('Resolve engine')).toBeLessThan(
      names.indexOf('Install dependencies')
    );
    expect(names.indexOf('Install dependencies')).toBeLessThan(
      names.indexOf('Verify installed engine')
    );
    expect(names.indexOf('Verify installed engine')).toBeLessThan(
      build.steps.indexOf(validate!)
    );
  });

  it('leaves the dependency check of pnpm to the resolve step', () => {
    // Assert: only `deploy-engine.mts resolve` turns the check off, and only
    // for an engine override. A setting here would also reach the canonical
    // deploy.
    expect(JSON.stringify(deployment)).not.toMatch(/verify.?deps/i);
  });

  it('installs from the frozen lockfile when no engine is configured', () => {
    // Act
    const calls = runInstall('');

    // Assert
    expect(calls).toEqual(['pnpm install --frozen-lockfile']);
  });

  it('patches the manifest and re-resolves when an engine is configured', () => {
    // Act
    const calls = runInstall(`github:ceoloide/ergogen#${'a'.repeat(40)}`);

    // Assert
    expect(calls).toEqual([
      'node scripts/preinstall.js',
      'pnpm install --no-frozen-lockfile',
    ]);
  });
});

describe('HC-014 validation evidence contract', () => {
  const head = '${{ github.event.pull_request.head.sha || github.sha }}';
  const attempt = '${{ github.run_attempt }}';
  const shard = '${{ matrix.shard }}';
  const steps = (id: string) => ci.jobs[id]?.steps ?? [];
  const step = (id: string, name: string) =>
    steps(id).find((s) => s.name === name);
  const jobs = validationJobs.map((job) => [job.id, job] as const);
  const shardedJobs = jobs.filter(([, job]) => job.shards !== undefined);
  const singleJobs = jobs.filter(([, job]) => job.shards === undefined);
  const browserJobs = ['component', 'e2e-root', 'e2e-extras', 'journey'];
  const gate = jobOf(ci, requiredJob);
  const gateStep = defined(gate.steps[0], 'the step of the required job');

  it('runs the changes job, the jobs of the contract and the required job', () => {
    // Assert: the required job is the check name that branch rules require.
    expect(Object.keys(ci.jobs)).toEqual(ciJobIds);
    expect(validationIds).not.toContain(requiredJob);
    expect(Object.keys(validationSteps)).toEqual(validationIds);
  });

  it.each(jobs)('checks out the merge commit and its history in %s', (id) => {
    // Assert
    expect(action(jobOf(ci, id), 'actions/checkout')?.with).toEqual({
      'fetch-depth': 0,
      'persist-credentials': false,
    });
  });

  it.each(shardedJobs)(
    'runs %s as one check run for each shard of the contract, all to the end',
    (id, { shards }) => {
      // Arrange
      const job = jobOf(ci, id);

      // Assert
      expect(job.name).toBe(`${id} (${shard})`);
      expect(job.strategy).toEqual({
        'fail-fast': false,
        matrix: { shard: Array.from({ length: shards! }, (_, i) => i + 1) },
      });
      expect(step(id, validationStepOf(id).name)?.env).toEqual({
        SHARD: shard,
      });
    }
  );

  it.each(singleJobs)('runs %s as a single check run', (id) => {
    // Assert: the job id is then the check run name.
    expect(jobOf(ci, id).name).toBeUndefined();
    expect(jobOf(ci, id).strategy).toBeUndefined();
  });

  it.each(jobs)(
    'runs every required step of %s in order and unconditionally where needed',
    (id, job) => {
      // Arrange
      const names = steps(id).map((s) => s.name);
      const positions = job.steps.map((name) => names.indexOf(name));

      // Assert
      expect(job.steps).toContain(validationStepOf(id).name);
      expect(positions.every((position) => position >= 0)).toBe(true);
      expect([...positions].sort((a, b) => a - b)).toEqual(positions);
      for (const name of job.steps) {
        expect(step(id, name)?.['continue-on-error']).not.toBe(true);
      }
    }
  );

  it.each(jobs)(
    'names the validation step of %s and the id that the report check reads',
    (id) => {
      // Arrange
      const { name, id: stepId, run } = validationStepOf(id);

      // Assert
      expect(step(id, name)?.run).toBe(run);
      expect(step(id, name)?.id).toBe(stepId);
    }
  );

  it.each(browserJobs)(
    'installs only the headless Chromium shell before the browser runs in %s',
    (id) => {
      // Arrange
      const names = steps(id).map((s) => s.name);

      // Assert
      expect(step(id, 'Install browser')?.run).toBe(
        'pnpm exec playwright install --only-shell chromium'
      );
      expect(names.indexOf('Install browser')).toBeLessThan(
        names.indexOf(validationStepOf(id).name)
      );
    }
  );

  it('installs a browser only in the jobs that run one', () => {
    // Assert
    expect(
      validationIds.filter((id) => step(id, 'Install browser') !== undefined)
    ).toEqual(browserJobs);
  });

  it.each(jobs)(
    'checks the reports of %s after failures too and passes the real step outcome',
    (id) => {
      // Arrange
      const check = step(id, 'Check test reports');
      const stepId = validationStepOf(id).id;

      // Assert
      expect(check?.if).toBe('${{ !cancelled() }}');
      expect(check?.run).toBe(`pnpm test:reports --job ${id}`);
      expect(packageJson.scripts['test:reports']).toBe(
        'node scripts/ci/check-reports.mts'
      );
      expect(check?.env).toEqual({
        [`STEP_OUTCOME_${stepId.toUpperCase()}`]: `\${{ steps.${stepId}.outcome }}`,
      });
    }
  );

  it.each(jobs)(
    'names the reports artifact of %s after the PR head or the pushed commit, the attempt, the job and the shard',
    (id, job) => {
      // Arrange
      const upload = step(id, 'Upload validation reports');

      // Assert: in a pull request, github.sha is the temporary merge commit,
      // so only a push to main uses it.
      expect(upload?.uses?.startsWith('actions/upload-artifact@')).toBe(true);
      expect(upload?.if).toBe('${{ !cancelled() }}');
      expect(upload?.with?.name).toBe(
        artifactName(
          head,
          attempt,
          id,
          job.shards === undefined ? undefined : shard
        )
      );
      expect(String(upload?.with?.path).trim().split('\n')).toEqual([
        'reports/',
        'playwright-report/',
        'test-results/',
      ]);
    }
  );

  it('reads the result of every other job in the required job, also after a failure or a cancel', () => {
    // Arrange
    const results = (jobsOfKind: typeof validationJobs) =>
      jobsOfKind.map(({ id }) => `${id}=\${{ needs.${id}.result }}`).join(' ');

    // Assert: always() runs the job also when a validation job failed or the
    // run was cancelled, so it fails instead of being skipped. GitHub reports
    // a skipped required check as passing.
    expect(gate.needs).toEqual([changesJob, ...validationIds]);
    expect(gate.if).toBe('${{ always() }}');
    expect(gate.strategy).toBeUndefined();
    expect(gate.steps).toHaveLength(1);
    expect(gateStep.uses).toBeUndefined();
    expect(gateStep.env).toEqual({
      CHANGES: '${{ needs.changes.result }}',
      BROWSER: '${{ needs.changes.outputs.browser }}',
      REQUIRED: results(validationJobs.filter(({ browser }) => !browser)),
      SKIPPABLE: results(validationJobs.filter(({ browser }) => browser)),
    });
  });

  describe('required job script', () => {
    const skippedBrowserJobs = Object.fromEntries(
      browserJobs.map((id) => [id, 'skipped'])
    );
    /**
     * Runs the script as GitHub runs a step without a shell, `bash -e`. Every
     * job succeeded, unless `results` gives it another result.
     */
    const runGate = (
      changes: string,
      browser: string,
      results: Record<string, string> = {}
    ) => {
      const fill = (names: string | undefined) =>
        defined(names, 'the results').replace(
          /\$\{\{ needs\.([\w-]+)\.result \}\}/g,
          (_match, id: string) => results[id] ?? 'success'
        );
      return spawnSync('bash', ['-e', '-c', gateStep.run!], {
        env: {
          PATH: process.env.PATH,
          CHANGES: changes,
          BROWSER: browser,
          REQUIRED: fill(gateStep.env?.REQUIRED),
          SKIPPABLE: fill(gateStep.env?.SKIPPABLE),
        },
        encoding: 'utf8',
      });
    };

    it.each([
      ['every job succeeded in a pull request', 'success', 'true', {}],
      ['every job succeeded in a push to main', 'skipped', '', {}],
      ['the changes job failed and every job ran', 'failure', '', {}],
      [
        'the browser jobs skipped as decided',
        'success',
        'false',
        skippedBrowserJobs,
      ],
    ])('passes when %s', (_case, changes, browser, results) => {
      // Act
      const result = runGate(changes, browser, results);

      // Assert
      expect(result.status, result.stderr).toBe(0);
    });

    it.each(validationIds)('fails for any other result of %s', (id) => {
      // Assert: also when the changes job lets the browser jobs skip.
      for (const conclusion of ['failure', 'cancelled', '']) {
        const results = { ...skippedBrowserJobs, [id]: conclusion };
        expect(
          runGate('success', 'false', results).status,
          `"${conclusion}"`
        ).toBe(1);
      }
      expect(runGate('success', 'true', { [id]: 'skipped' }).status).toBe(1);
    });

    it.each(validationIds.filter((id) => !browserJobs.includes(id)))(
      'fails for a skipped %s job when the browser jobs may skip',
      (id) => {
        // Assert
        const results = { ...skippedBrowserJobs, [id]: 'skipped' };
        expect(runGate('success', 'false', results).status).toBe(1);
      }
    );

    it.each([
      ['in a push to main', 'skipped', ''],
      ['after the changes job failed', 'failure', 'false'],
      ['after the changes job was cancelled', 'cancelled', 'false'],
      ['without an answer of the changes job', 'success', ''],
      ['against the answer of the changes job', 'success', 'true'],
    ])('fails for skipped browser jobs %s', (_case, changes, browser) => {
      // Assert
      expect(runGate(changes, browser, skippedBrowserJobs).status).toBe(1);
    });

    it.each(['cancelled', ''])(
      'fails for the result "%s" of the changes job when every validation job succeeded',
      (changes) => {
        // Assert
        for (const browser of ['', 'true', 'false']) {
          expect(runGate(changes, browser).status, `"${browser}"`).toBe(1);
        }
      }
    );
  });
});

describe('changes job', () => {
  const job = jobOf(ci, changesJob);
  const classify = defined(
    job.steps.find((step) => step.id === 'classify'),
    'the classify step'
  );

  it('runs only for a pull request, with a read-only token', () => {
    // Assert
    expect(job.if).toBe("github.event_name == 'pull_request'");
    expect(job.needs).toBeUndefined();
    expect(job.permissions ?? ci.permissions).toEqual({ contents: 'read' });
    expect(JSON.stringify(job)).not.toMatch(/secrets\.|github\.token/);
    expect(job.outputs).toEqual({
      browser: '${{ steps.classify.outputs.browser }}',
    });
  });

  it('checks out the base and installs nothing, so it runs no file of the pull request', () => {
    // Assert
    expect(job.steps.map((step) => step.uses?.split('@')[0])).toEqual([
      'actions/checkout',
      'actions/setup-node',
      undefined,
    ]);
    expect(action(job, 'actions/checkout')?.with).toEqual({
      ref: '${{ github.event.pull_request.base.sha }}',
      'persist-credentials': false,
    });
    expect(action(job, 'actions/setup-node')?.with).toEqual({
      'node-version-file': '.node-version',
    });
    expect(classify.env).toEqual({
      BASE_REF: '${{ github.event.pull_request.base.ref }}',
    });
    expect(classify.run).not.toMatch(
      /\b(?:pnpm|npm|npx|checkout|switch|restore|reset|worktree)\b/
    );
  });

  /** Long enough for Git to see that a file moved although a line changed. */
  const longDocument = (lastLine: string) =>
    `${'a line that stays the same\n'.repeat(20)}${lastLine}\n`;
  type Git = (cwd: string, ...args: string[]) => string;
  type Change = (root: string, git: Git) => void;
  interface ClassifyOptions {
    /** What `main` changes after the pull request branched off. */
    onMain?: Change;
    baseRef?: string;
    lostMerge?: boolean;
  }
  /**
   * Runs the classify step in a shallow clone of the base, as the job checks it
   * out, on the merge commit of a pull request that `change` makes in `root`.
   */
  const runClassify = (
    change: Change,
    { onMain, baseRef = 'main', lostMerge = false }: ClassifyOptions = {}
  ) => {
    const temporary = mkdtempSync(join(tmpdir(), 'changes-job-'));
    const origin = join(temporary, 'origin');
    const clone = join(temporary, 'clone');
    const output = join(temporary, 'output');
    const env = {
      PATH: process.env.PATH,
      HOME: temporary,
      GIT_CONFIG_NOSYSTEM: '1',
    };
    const git: Git = (cwd, ...args) => {
      const result = spawnSync(
        'git',
        ['-c', 'user.name=t', '-c', 'user.email=t@example.com', ...args],
        { cwd, env, encoding: 'utf8' }
      );
      expect(result.status, result.stderr).toBe(0);
      return result.stdout.trim();
    };
    try {
      for (const folder of ['docs/pages', 'scripts/ci', 'src']) {
        mkdirSync(join(origin, folder), { recursive: true });
      }
      const contract = 'scripts/ci/contract.mts';
      copyFileSync(join(projectRoot, contract), join(origin, contract));
      writeFileSync(join(origin, 'docs/a.md'), 'a\n');
      writeFileSync(join(origin, 'docs/long.md'), longDocument('a'));
      writeFileSync(join(origin, 'docs/pages/index.html'), '<p>a</p>\n');
      writeFileSync(join(origin, 'src/a.ts'), 'export {};\n');
      git(origin, 'init', '--quiet', '--initial-branch=main');
      git(origin, 'add', '.');
      git(origin, 'commit', '--quiet', '-m', 'base');
      git(origin, 'switch', '--quiet', '-c', 'pull');
      change(origin, git);
      git(origin, 'add', '.');
      git(origin, 'commit', '--quiet', '--allow-empty', '-m', 'change');
      git(origin, 'switch', '--quiet', 'main');
      if (onMain) {
        onMain(origin, git);
        git(origin, 'add', '.');
        git(origin, 'commit', '--quiet', '-m', 'main moves on');
      }
      git(origin, 'switch', '--quiet', '-c', 'merge');
      git(origin, 'merge', '--quiet', '--no-ff', '-m', 'merge', 'pull');
      const merge = git(origin, 'rev-parse', 'HEAD');
      git(
        temporary,
        'clone',
        '--quiet',
        '--depth=1',
        '--branch=main',
        `file://${origin}`,
        clone
      );
      // The options with which GitHub runs a step with `shell: bash`.
      expect(classify.shell).toBe('bash');
      const result = spawnSync(
        'bash',
        ['--noprofile', '--norc', '-eo', 'pipefail', '-c', classify.run!],
        {
          cwd: clone,
          env: {
            ...env,
            BASE_REF: baseRef,
            GITHUB_SHA: lostMerge ? 'a'.repeat(40) : merge,
            GITHUB_OUTPUT: output,
          },
          encoding: 'utf8',
        }
      );
      expect(result.status, result.stderr).toBe(0);
      return readFileSync(output, 'utf8');
    } finally {
      rmSync(temporary, { recursive: true, force: true });
    }
  };
  const editDocument = (root: string) =>
    writeFileSync(join(root, 'docs/a.md'), 'b\n');
  const linkToHtml = (root: string) =>
    symlinkSync('pages', join(root, 'docs/link.md'));
  const commitFile = (root: string, git: Git, path: string) => {
    writeFileSync(join(root, path), `${path}\n`);
    git(root, 'add', path);
    git(root, 'commit', '--quiet', '-m', path);
  };

  it('lets the browser jobs skip for a change of documentation', () => {
    expect(runClassify(editDocument)).toBe('browser=false\n');
  });

  it('finds the merge base behind several commits of the pull request and main', () => {
    // Arrange
    const commits = (folder: string) => (root: string, git: Git) => {
      for (const name of ['b', 'c', 'd']) {
        commitFile(root, git, `${folder}/${name}.md`);
      }
      writeFileSync(join(root, folder, 'e.md'), 'e\n');
    };

    // Act
    const answer = runClassify(commits('docs'), { onMain: commits('src') });

    // Assert
    expect(answer).toBe('browser=false\n');
  });

  it.each<[string, Change, ClassifyOptions?]>([
    [
      'a change that also edits the app',
      (root) => {
        editDocument(root);
        writeFileSync(join(root, 'src/a.ts'), 'export const a = 1;\n');
      },
    ],
    ['a symbolic link named as a document that leads to HTML', linkToHtml],
    [
      // Merging leaves the link as main has it, so only the comparison of
      // the pull request with its merge base lists the link.
      'a symbolic link that main added too',
      (root) => {
        editDocument(root);
        linkToHtml(root);
      },
      { onMain: linkToHtml },
    ],
    [
      // Merging applies the edit to src/a.md, which only the comparison of
      // the merge commit with main lists.
      'an edit of a document that main moved into the app',
      (root) => writeFileSync(join(root, 'docs/long.md'), longDocument('b')),
      { onMain: (root, git) => git(root, 'mv', 'docs/long.md', 'src/a.md') },
    ],
    [
      'a pull request with two merge bases',
      (root, git) => {
        commitFile(root, git, 'docs/b.md');
        git(root, 'switch', '--quiet', 'main');
        commitFile(root, git, 'docs/c.md');
        git(root, 'merge', '--quiet', '-m', 'merge the pull request', 'pull');
        git(root, 'switch', '--quiet', 'pull');
        git(root, 'merge', '--quiet', '-m', 'merge main', 'main^1');
        editDocument(root);
      },
    ],
    [
      'a change that makes the classifier allow everything',
      (root) =>
        writeFileSync(
          join(root, 'scripts/ci/contract.mts'),
          "process.stdout.write('browser=false\\n');\n"
        ),
    ],
    ['a change of no file', () => undefined],
    [
      'a pull request that targets another branch',
      editDocument,
      { baseRef: 'feature' },
    ],
    ['a merge commit that it cannot fetch', editDocument, { lostMerge: true }],
  ])('runs the browser jobs for %s', (_case, change, options) => {
    expect(runClassify(change, options)).toBe('browser=true\n');
  });
});

describe('HC-015 branch ruleset proposal', () => {
  const proposal = JSON.parse(
    readFileSync(
      resolve(projectRoot, 'scripts/ci/ruleset-proposal.json'),
      'utf8'
    )
  ) as {
    enforcement: string;
    bypass_actors: unknown[];
    conditions: { ref_name: { include: string[] } };
    rules: { type: string; parameters?: Record<string, unknown> }[];
  };
  const rule = (type: string) =>
    proposal.rules.find((candidate) => candidate.type === type)?.parameters;

  it('requires the contract check and the title check from the GitHub Actions app only', () => {
    // Assert
    expect(Object.keys(title.jobs)).toEqual(['conventional-commits']);
    expect(rule('required_status_checks')).toEqual({
      strict_required_status_checks_policy: false,
      do_not_enforce_on_create: false,
      required_status_checks: [
        { context: 'conventional-commits', integration_id: githubActionsAppId },
        { context: requiredJob, integration_id: githubActionsAppId },
      ],
    });
  });

  it('allows only squash merges', () => {
    // Assert
    expect(rule('pull_request')?.allowed_merge_methods).toEqual(['squash']);
  });

  it('never needs an approval the sole owner cannot give on their own PR', () => {
    // Assert
    expect(rule('pull_request')).toMatchObject({
      required_approving_review_count: 0,
      require_code_owner_review: false,
      require_last_push_approval: false,
    });
  });

  it('protects the default branch with no bypass', () => {
    // Assert
    expect(proposal.enforcement).toBe('active');
    expect(proposal.bypass_actors).toEqual([]);
    expect(proposal.conditions.ref_name.include).toEqual(['~DEFAULT_BRANCH']);
    expect(proposal.rules.map((candidate) => candidate.type).sort()).toEqual([
      'deletion',
      'non_fast_forward',
      'pull_request',
      'required_status_checks',
    ]);
  });
});
