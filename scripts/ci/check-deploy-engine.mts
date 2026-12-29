// Checks that a deploy installs and builds the engine that it selects:
//
//   node scripts/ci/check-deploy-engine.mts [commit]
//
// The script clones this repository at the commit, HEAD by default, into two
// temporary folders. In each it runs the `run` steps of the build job of that
// commit's deploy.yaml, with CI=true and the files that GitHub Actions gives a
// step:
//
// - With an engine override, it runs every step up to and including
//   `pnpm validate`, and the site must report the engine of the override.
// - Without one, it runs the steps before `pnpm validate`, because CI already
//   validates the canonical engine. The engine must be the one of the
//   committed lockfile, and pnpm's dependency check must stay on.
//
// In both, pnpm must not install again after the install step, and the only
// file that may change is the lockfile of the override. Each flow stops at its
// first failed step or second install. The script then exits 1 and keeps the
// temporary folder, which holds the log of each flow.
//
// It needs network access. VALIDATE_MAX_PARALLEL limits the stages of
// `pnpm validate`, as it does for that command.
import { execFileSync, spawn } from 'node:child_process';
import {
  createWriteStream,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, join } from 'node:path';
import yaml from 'js-yaml';
import { readInstalledEngine } from './deploy-engine.mts';

const OVERRIDE = 'github:ergogen/ergogen#v4.2.1';
const OVERRIDE_VERSION = '4.2.1';
const INSTALL = 'Install dependencies';
const VALIDATE = 'Validate production build';

interface Step {
  name: string;
  id?: string;
  run?: string;
  env?: Record<string, string>;
}

const print = (line: string) =>
  process.stdout.write(`[check-deploy-engine] ${line}\n`);

const git = (folder: string, ...args: string[]) =>
  execFileSync('git', ['-C', folder, ...args], { encoding: 'utf8' }).trim();

/** Reads the `NAME=value` lines that a step wrote to GITHUB_ENV or GITHUB_OUTPUT. */
const readAssignments = (file: string) =>
  readFileSync(file, 'utf8')
    .split('\n')
    .filter((line) => line !== '')
    .map((line) => {
      const separator = line.indexOf('=');
      return [line.slice(0, separator), line.slice(separator + 1)] as const;
    });

/** Runs a step as GitHub Actions does and returns its output. */
function runStep(script: string, cwd: string, env: NodeJS.ProcessEnv) {
  return new Promise<{ status: number | null; output: string }>(
    (resolve, reject) => {
      const child = spawn('bash', ['-e', '-c', script], {
        cwd,
        env,
        stdio: ['ignore', 'pipe', 'pipe'],
      });
      const chunks: Buffer[] = [];
      child.stdout.on('data', (chunk: Buffer) => chunks.push(chunk));
      child.stderr.on('data', (chunk: Buffer) => chunks.push(chunk));
      child.once('error', reject);
      child.once('close', (status) =>
        resolve({ status, output: Buffer.concat(chunks).toString() })
      );
    }
  );
}

/** Runs one flow in its own clone and returns what is wrong with it. */
async function checkFlow(
  folder: string,
  commit: string,
  configured: string
): Promise<string[]> {
  const flow = configured === '' ? 'canonical' : 'override';
  const root = join(folder, flow);
  execFileSync('git', ['clone', '-q', '--no-checkout', '.', root], {
    stdio: 'pipe',
  });
  git(root, '-c', 'advice.detachedHead=false', 'checkout', '-q', commit);

  const { steps } = (
    yaml.load(
      readFileSync(join(root, '.github/workflows/deploy.yaml'), 'utf8')
    ) as { jobs: { build: { steps: Step[] } } }
  ).jobs.build;
  const validateIndex = steps.findIndex(({ name }) => name === VALIDATE);
  if (validateIndex < 0 || !steps.some(({ name }) => name === INSTALL)) {
    throw new Error(`deploy.yaml has no "${INSTALL}" or "${VALIDATE}" step.`);
  }

  const files = join(folder, `${flow}-files`);
  mkdirSync(files);
  const log = createWriteStream(join(folder, `${flow}.log`));
  const contexts = new Map([
    ['vars.ERGOGEN_VERSION', configured],
    ['vars.VITE_GTAG_ID', ''],
    ['vars.PUBLIC_URL', ''],
    ['github.sha', commit],
    ['github.run_id', '1'],
    ['github.run_attempt', '1'],
  ]);
  const evaluate = (text: string) =>
    text.replace(/\$\{\{\s*(.+?)\s*\}\}/g, (_, expression: string) => {
      const value = contexts.get(expression);
      if (value === undefined) {
        throw new Error(`This script does not know \${{ ${expression} }}.`);
      }
      return value;
    });
  // Only what a runner also has, so no setting of this shell reaches a step.
  const { PATH = '', HOME, VALIDATE_MAX_PARALLEL } = process.env;
  let jobEnv: NodeJS.ProcessEnv = {
    PATH,
    HOME,
    CI: 'true',
    ...(VALIDATE_MAX_PARALLEL ? { VALIDATE_MAX_PARALLEL } : {}),
  };

  const problems: string[] = [];
  let installed = false;
  for (const [index, step] of steps.slice(0, validateIndex + 1).entries()) {
    if (step.run === undefined) continue;
    const env: NodeJS.ProcessEnv = { ...jobEnv };
    for (const [name, value] of Object.entries(step.env ?? {})) {
      env[name] = evaluate(value);
    }
    if (
      configured === '' &&
      Object.keys(env).some((name) => /verify_deps_before_run/i.test(name))
    ) {
      problems.push(`"${step.name}" changes pnpm's dependency check.`);
    }
    if (configured === '' && index === validateIndex) break;

    const file = (name: string) => {
      const path = join(files, `${index}-${name}`);
      writeFileSync(path, '');
      return path;
    };
    const output = file('output');
    const environment = file('env');
    const path = file('path');
    const start = performance.now();
    const result = await runStep(evaluate(step.run), root, {
      ...env,
      GITHUB_OUTPUT: output,
      GITHUB_ENV: environment,
      GITHUB_PATH: path,
      GITHUB_STEP_SUMMARY: file('summary'),
    });
    log.write(`\n##### ${step.name}\n${result.output}`);
    const seconds = ((performance.now() - start) / 1000).toFixed(1);
    print(`${flow}: ${step.name}: exit ${result.status} after ${seconds} s`);
    if (result.status !== 0) {
      problems.push(`"${step.name}" failed with exit ${result.status}.`);
      break;
    }
    // pnpm runs the preinstall script of the project on each install.
    if (installed && result.output.includes('preinstall$ ')) {
      problems.push(`pnpm installed again before "${step.name}".`);
      break;
    }
    installed ||= step.name === INSTALL;

    for (const [name, value] of readAssignments(output)) {
      contexts.set(`steps.${step.id}.outputs.${name}`, value);
    }
    const added = readFileSync(path, 'utf8').split('\n').filter(Boolean);
    jobEnv = {
      ...jobEnv,
      ...Object.fromEntries(readAssignments(environment)),
      PATH: [...added.reverse(), jobEnv.PATH].join(delimiter),
    };
  }
  await new Promise<void>((resolve) => log.end(resolve));

  const changes = git(root, 'status', '--porcelain', '--untracked-files=all')
    .split('\n')
    .filter((line) => line !== '')
    .map((line) => line.trim())
    .filter((line) => configured === '' || line !== 'M pnpm-lock.yaml');
  if (changes.length > 0) {
    problems.push(`The checkout changed: ${changes.join(', ')}.`);
  }
  if (problems.length > 0) return problems;

  if (configured === '') {
    const engine = (lockfile: string) =>
      readInstalledEngine(readFileSync(join(root, lockfile), 'utf8')).version;
    const locked = engine('pnpm-lock.yaml');
    const actual = engine('node_modules/.pnpm/lock.yaml');
    if (actual !== locked) {
      problems.push(
        `pnpm installed ${actual}, but the lockfile has ${locked}.`
      );
    }
    return problems;
  }

  // The app compares versions with the one in its worker, and llms.txt names
  // the engine for readers of the site.
  const assets = join(root, 'dist/assets');
  const worker = readdirSync(assets).find((name) =>
    /^ergogen\.worker-.*\.js$/.test(name)
  );
  // The minifier chooses the quotes of the version in the worker.
  const version = OVERRIDE_VERSION.replaceAll('.', '\\.');
  const reports: [string, RegExp][] = [
    [join(root, 'dist/llms.txt'), new RegExp(`\\[Ergogen ${version} from `)],
    [
      join(assets, worker ?? 'ergogen.worker-*.js'),
      new RegExp(`(["'\`])${version}\\1`),
    ],
  ];
  for (const [path, text] of reports) {
    if (!text.test(readFileSync(path, 'utf8'))) {
      problems.push(`${path} does not contain ${text}.`);
    }
  }
  return problems;
}

const commit = git('.', 'rev-parse', `${process.argv[2] ?? 'HEAD'}^{commit}`);
const folder = mkdtempSync(join(tmpdir(), 'check-deploy-engine-'));
print(`Checking ${commit.slice(0, 12)} in ${folder}.`);
// The flows share no file, so they run at the same time.
const problems = (
  await Promise.all(
    [OVERRIDE, ''].map(async (configured) => {
      const label = configured || 'canonical engine';
      try {
        const found = await checkFlow(folder, commit, configured);
        return found.map((problem) => `${label}: ${problem}`);
      } catch (error) {
        return [`${label}: ${(error as Error).message}`];
      }
    })
  )
).flat();
if (problems.length > 0) {
  problems.forEach((problem) => print(`FAILED: ${problem}`));
  print(`The logs are in ${folder}.`);
  process.exitCode = 1;
} else {
  rmSync(folder, { recursive: true, force: true });
  print(
    `Passed: the override builds a site with Ergogen ${OVERRIDE_VERSION}, and the canonical engine comes from the frozen lockfile.`
  );
}
