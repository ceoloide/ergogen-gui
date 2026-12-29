// Type-checks the repository's own declaration files (`*.d.ts`, `*.d.mts`,
// `*.d.cts`):
//
//   node scripts/ci/check-declarations.mts [--incremental] <tsconfig>...
//
// `pnpm typecheck` runs it with tsconfig.json and tsconfig.tooling.json from
// the repository root. Both projects set `skipLibCheck`, which makes tsc skip
// type checking of every declaration file, ours included, so plain tsc only
// parses them. Turning `skipLibCheck` off would instead check every dependency
// declaration too and report their errors. TypeScript has no option to check
// only some declaration files, so this script builds each project from its
// own configuration with only `skipLibCheck` turned off, checks every
// declaration file and keeps the diagnostics that involve ours. Errors inside
// dependency declarations stay out of scope; errors in our files, such as an
// initializer in an ambient context or a conflicting declaration, fail the
// check.
//
// A diagnostic involves our files in one of three ways:
//
// - it is reported in one of them;
// - its related information points into one of them: TypeScript reports a
//   conflict between two declarations on whichever comes later in the program,
//   so a conflict between our file and a dependency loaded after it is
//   reported in the dependency and names our declaration only as related
//   information;
// - it is reported on the name of a symbol that one of our files also
//   declares: an interface we merge with a dependency's interface, such as
//   `Window`, can break what the merged interface extends, and TypeScript
//   reports that on the first declaration of the interface, which may be the
//   dependency's, without related information.
//
// This is not a complete record of which errors our files cause. An error our
// declaration causes but that TypeScript reports on another symbol, with no
// related information pointing to us, is still treated as a dependency error.
//
// Our files are the declaration files Git lists, tracked or untracked but not
// ignored, outside any node_modules folder. Each must belong to at least one
// of the projects, so a new file cannot escape the check.
//
// Each project is checked in a worker thread of its own, all at the same time.
// The main thread waits for every worker and prints the results in the order of
// the arguments, so the output does not depend on which worker finishes first.
//
// With `--incremental`, as in `pnpm typecheck:declarations --incremental`, a
// worker stores its result in node_modules/.cache/check-declarations and a later
// run prints it again when nothing that the result depends on changed. The
// option is for local runs: the script ignores it when the environment variable
// `CI` is set, and never reads or writes a stored result without it.
//
// A result depends only on what the compiler reads, so a worker records each
// file it reads, each path it looks for and each folder it lists, and stores a
// fingerprint of the answers. The next run repeats these reads, which takes far
// less time than a check, and uses the stored result only when every answer is
// the same. So any edit, added or deleted file, dependency change or
// configuration change that can alter the result makes the project's check run
// in full. The compiler, this script and the lockfile count as read too. The
// incremental programs of TypeScript are not used, because they can miss an
// error: when our file augments an interface of a dependency, they do not check
// the dependency again after our file changes.
//
// Exit status: 0 when every file is covered and has no errors, 1 when a file
// has errors or belongs to no project, 2 when the check could not run.
import { execFileSync } from 'node:child_process';
import { createHash, type Hash } from 'node:crypto';
import {
  existsSync,
  mkdirSync,
  readFileSync,
  renameSync,
  writeFileSync,
} from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  isMainThread,
  parentPort,
  threadId,
  Worker,
  workerData,
} from 'node:worker_threads';
import ts from 'typescript';

const root = process.cwd();

const formatHost: ts.FormatDiagnosticsHost = {
  getCanonicalFileName: (fileName) => fileName,
  getCurrentDirectory: () => root,
  getNewLine: () => '\n',
};

// A diagnostic to report, with the locations of our declarations that tie it
// to our files when it is reported in a dependency on the name of a symbol we
// also declare.
interface Finding {
  diagnostic: ts.Diagnostic;
  ownDeclarations: string[];
}

interface CheckRequest {
  configPath: string;
  ownFiles: Set<string>;
  incremental: boolean;
}

// What a worker sends back. A `ts.Diagnostic` refers to the whole program and
// cannot be copied between threads, so the worker formats its findings.
interface CheckResult {
  checked: string[];
  report: string;
}

// The functions through which the compiler reads the file system.
const readMethods = [
  'readFile',
  'fileExists',
  'directoryExists',
  'getDirectories',
  'readDirectory',
  'realpath',
] as const;
type ReadMethod = (typeof readMethods)[number];
type FileSystem = Pick<ts.System, ReadMethod>;

// One call of a function in `readMethods`, with its arguments.
type FileRead = [method: ReadMethod, ...args: unknown[]];

interface StoredResult {
  reads: FileRead[];
  fingerprint: string;
  result: CheckResult;
}

const formatLocation = (file: ts.SourceFile, position: number) => {
  const { line, character } = file.getLineAndCharacterOfPosition(position);
  return `${relative(root, file.fileName)}(${line + 1},${character + 1})`;
};

// Prints each diagnostic with its related locations and our declarations of
// the symbol it is reported on indented below it, so a diagnostic reported in
// a dependency still names the declaration of ours that it involves.
const formatFindings = (findings: readonly Finding[]) =>
  findings
    .map(
      ({ diagnostic, ownDeclarations }) =>
        ts.formatDiagnostic(diagnostic, formatHost) +
        (diagnostic.relatedInformation ?? [])
          .map((related) => `  ${ts.formatDiagnostic(related, formatHost)}`)
          .join('') +
        ownDeclarations.map((declaration) => `  ${declaration}\n`).join('')
    )
    .join('');

const ownDeclarationFiles = (): Set<string> => {
  const listed = execFileSync(
    'git',
    [
      'ls-files',
      '-z',
      '--cached',
      '--others',
      '--exclude-standard',
      '--',
      '*.d.ts',
      '*.d.mts',
      '*.d.cts',
    ],
    { cwd: root, encoding: 'utf8' }
  );
  return new Set(
    listed
      .split('\0')
      .filter(
        (path) => path !== '' && !path.split('/').includes('node_modules')
      )
      .map((path) => resolve(root, path))
      // A tracked file deleted from the working tree is no longer ours to check.
      .filter((path) => existsSync(path))
  );
};

// The innermost node whose text, without leading trivia, contains `position`.
// A diagnostic about a declaration starts at the declaration's name, so this
// finds the name's identifier.
const nodeAtPosition = (file: ts.SourceFile, position: number) => {
  let found: ts.Node = file;
  const visit = (node: ts.Node) => {
    if (node.getStart(file) <= position && position < node.getEnd()) {
      found = node;
      ts.forEachChild(node, visit);
    }
  };
  ts.forEachChild(file, visit);
  return found;
};

// Checks one project. `files` replaces the functions with which the compiler
// reads the file system.
const checkProject = (
  { configPath, ownFiles }: CheckRequest,
  files: Partial<FileSystem> = {}
): CheckResult => {
  const parsed = ts.getParsedCommandLineOfConfigFile(
    configPath,
    { skipLibCheck: false },
    {
      ...ts.sys,
      ...files,
      onUnRecoverableConfigFileDiagnostic: (diagnostic) => {
        throw new Error(ts.formatDiagnostics([diagnostic], formatHost));
      },
    }
  );
  if (!parsed) throw new Error(`Cannot read ${configPath}`);
  const program = ts.createProgram({
    rootNames: parsed.fileNames,
    options: parsed.options,
    host: Object.assign(ts.createCompilerHost(parsed.options), files),
    ...(parsed.projectReferences && {
      projectReferences: parsed.projectReferences,
    }),
    configFileParsingDiagnostics: parsed.errors,
  });
  const checker = program.getTypeChecker();
  const isOwn = (file: ts.SourceFile | undefined) =>
    file !== undefined && ownFiles.has(resolve(file.fileName));
  const checked = program.getSourceFiles().filter(isOwn);

  // Our declarations of the symbol whose name the diagnostic is reported on.
  // An import alias counts as its own symbol: the declarations it refers to
  // are not followed.
  const ownDeclarationsAt = (diagnostic: ts.Diagnostic) => {
    if (diagnostic.file === undefined || diagnostic.start === undefined) {
      return [];
    }
    const node = nodeAtPosition(diagnostic.file, diagnostic.start);
    const symbol = checker.getSymbolAtLocation(node);
    if (symbol === undefined) return [];
    const name = checker.symbolToString(symbol);
    return (symbol.declarations ?? [])
      .filter((declaration) => isOwn(declaration.getSourceFile()))
      .map((declaration) => {
        const file = declaration.getSourceFile();
        const anchor = ts.getNameOfDeclaration(declaration) ?? declaration;
        return `${formatLocation(file, anchor.getStart(file))}: own declaration of '${name}'`;
      });
  };
  const toFinding = (diagnostic: ts.Diagnostic): Finding | undefined => {
    if (isOwn(diagnostic.file)) return { diagnostic, ownDeclarations: [] };
    const ownDeclarations = ownDeclarationsAt(diagnostic);
    const relatedToOwn = (diagnostic.relatedInformation ?? []).some((related) =>
      isOwn(related.file)
    );
    return relatedToOwn || ownDeclarations.length > 0
      ? { diagnostic, ownDeclarations }
      : undefined;
  };

  const findings: Finding[] = [
    ...parsed.errors,
    ...checked.flatMap((file) => program.getSyntacticDiagnostics(file)),
  ].map((diagnostic) => ({ diagnostic, ownDeclarations: [] }));
  // tsc already checks every other file, so walking the declaration files,
  // ours and those of dependencies, finds every diagnostic that involves ours.
  for (const file of program.getSourceFiles()) {
    if (!file.isDeclarationFile) continue;
    for (const diagnostic of program.getSemanticDiagnostics(file)) {
      const finding = toFinding(diagnostic);
      if (finding) findings.push(finding);
    }
  }
  return {
    checked: checked.map((file) => resolve(file.fileName)),
    report: formatFindings(findings),
  };
};

const performRead = ([method, ...args]: FileRead): unknown => {
  const read = ts.sys[method] as (...args: unknown[]) => unknown;
  // JSON stores an omitted argument as null.
  return read(...args.map((arg) => arg ?? undefined));
};

const addAnswer = (hash: Hash, answer: unknown) =>
  hash.update(`${JSON.stringify(answer)}\n`);

// Starts a fingerprint with what the result depends on besides the files.
const startFingerprint = ({ configPath, ownFiles }: CheckRequest) =>
  createHash('sha256').update(
    JSON.stringify([root, configPath, [...ownFiles].sort()])
  );

// The stored result, unless there is none or a read has another answer now.
const reusableResult = (
  request: CheckRequest,
  storePath: string
): CheckResult | undefined => {
  try {
    const stored = JSON.parse(readFileSync(storePath, 'utf8')) as StoredResult;
    const hash = startFingerprint(request);
    for (const read of stored.reads) addAnswer(hash, performRead(read));
    return hash.digest('hex') === stored.fingerprint
      ? stored.result
      : undefined;
  } catch {
    // Without a readable stored result, the check runs in full.
    return undefined;
  }
};

const checkIncrementally = (request: CheckRequest): CheckResult => {
  const storePath = resolve(
    root,
    'node_modules/.cache/check-declarations',
    `${encodeURIComponent(relative(root, request.configPath))}.json`
  );
  const reusable = reusableResult(request, storePath);
  if (reusable) return reusable;

  // Repeating a read returns the recorded answer, so the fingerprint covers
  // exactly what the check saw, even when a file changes while it runs.
  const hash = startFingerprint(request);
  const reads: FileRead[] = [];
  const answers = new Map<string, unknown>();
  const record =
    (method: ReadMethod) =>
    (...args: unknown[]) => {
      const read: FileRead = [method, ...args];
      const key = JSON.stringify(read);
      if (!answers.has(key)) {
        const answer = performRead(read);
        answers.set(key, answer);
        reads.push(read);
        addAnswer(hash, answer);
      }
      return answers.get(key);
    };
  const files = Object.fromEntries(
    readMethods.map((method) => [method, record(method)])
  ) as FileSystem;
  files.readFile(fileURLToPath(import.meta.url));
  files.readFile(ts.sys.getExecutingFilePath());
  files.readFile(resolve(root, 'pnpm-lock.yaml'));
  const result = checkProject(request, files);

  // Renaming a complete file keeps a run that stops early, or another run at
  // the same time, from leaving a partial one.
  const stored: StoredResult = {
    reads,
    fingerprint: hash.digest('hex'),
    result,
  };
  const temporaryPath = `${storePath}.${process.pid}-${threadId}`;
  mkdirSync(dirname(storePath), { recursive: true });
  writeFileSync(temporaryPath, JSON.stringify(stored));
  renameSync(temporaryPath, storePath);
  return result;
};

// Runs the check of a project in a worker thread. An error that the check throws
// rejects the promise, and so does a worker that stops without a result.
const checkInWorker = (request: CheckRequest) =>
  new Promise<CheckResult>((resolveResult, reject) => {
    const worker = new Worker(new URL(import.meta.url), {
      workerData: request,
    });
    worker.once('message', resolveResult);
    worker.once('error', reject);
    worker.once('exit', (code) =>
      reject(
        new Error(
          `The check of ${relative(root, request.configPath)} stopped with exit code ${code} before it reported a result.`
        )
      )
    );
  });

const main = async (args: string[]): Promise<number> => {
  const projects = args.filter((arg) => arg !== '--incremental');
  const incremental = projects.length < args.length && !process.env.CI;
  if (projects.length === 0) {
    console.error(
      'Usage: check-declarations.mts [--incremental] <tsconfig>...'
    );
    return 2;
  }

  let ownFiles: Set<string>;
  const results: ({ project: string } & CheckResult)[] = [];
  try {
    ownFiles = ownDeclarationFiles();
    const outcomes = await Promise.allSettled(
      projects.map(async (project) => ({
        project,
        ...(await checkInWorker({
          configPath: resolve(root, project),
          ownFiles,
          incremental,
        })),
      }))
    );
    // When several checks fail, the first project's error is reported, not the
    // error that happened first.
    for (const outcome of outcomes) {
      if (outcome.status === 'rejected') throw outcome.reason;
      results.push(outcome.value);
    }
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    return 2;
  }

  let failed = false;
  const covered = new Set<string>();
  for (const { project, checked, report } of results) {
    checked.forEach((file) => covered.add(file));
    const names = checked.map((file) => relative(root, file)).sort();
    console.log(`${project}: ${names.join(', ') || 'no declaration files'}`);
    if (report !== '') {
      failed = true;
      process.stderr.write(report);
    }
  }
  for (const file of [...ownFiles].sort()) {
    if (!covered.has(file)) {
      failed = true;
      console.error(
        `${relative(root, file)}: not part of any checked project (${projects.join(', ')})`
      );
    }
  }
  return failed ? 1 : 0;
};

if (isMainThread) {
  // Setting the exit code instead of calling process.exit lets Node finish
  // writing to a pipe before it exits.
  process.exitCode = await main(process.argv.slice(2));
} else {
  const request = workerData as CheckRequest;
  parentPort?.postMessage(
    request.incremental ? checkIncrementally(request) : checkProject(request)
  );
}
