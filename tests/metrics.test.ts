// @vitest-environment node
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import {
  countPatterns,
  parseArguments,
  readStageOutputs,
  renderTable,
  summarizeMutation,
  summarizeRounds,
  summarizeUnitTests,
  type Metrics,
  type SourceFile,
} from '../scripts/ci/metrics.mts';
import {
  selectStages,
  validationStages,
  type StageRun,
  type ValidationRun,
} from '../scripts/ci/validate.mts';
import { defined } from './defined';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const file = (path: string, text: string): SourceFile => ({
  path,
  text,
  bytes: Buffer.byteLength(text),
});

// Each file holds a case where measure.sh includes, excludes or counts twice.
const files = [
  file(
    'src/Synthetic.tsx',
    "useEffect(() => {}); useEffect(() => {});\nlocalStorage.getItem('a');\nconst color = '#fff';\n"
  ),
  file(
    'src/Synthetic.test.tsx',
    "useEffect(() => {});\nscreen.getByTestId('a'); screen.getAllByRole('button');\nconst value: any = 1;\n"
  ),
  file(
    'src/shared/theme/syntheticTheme.ts',
    "export const color = '#123456';\n"
  ),
  file('src/examples/big.ts', `${'\n'.repeat(700)}'#abcdef'`),
  file(
    'src/shared/lib/syntheticArchive.ts',
    `import worker from '../../features/downloads/zip';\n${'line\n'.repeat(600)}`
  ),
  file(
    'src/shared/platform/timers.ts',
    'setTimeout(fn, ms);\nsetInterval(fn, ms);\nstartTimer(ms, fn);\n'
  ),
  file(
    'src/app/syntheticTimers.ts',
    'setTimeout(fn, 1); window.setInterval(fn, 1);\nopenFilePicker(input); useTransientFlag(1); startTimer(1, fn); restartTimer();\n'
  ),
  file(
    'src/app/syntheticTimers.test.ts',
    'setTimeout(fn, 1); startTimer(1);\n'
  ),
  file(
    'src/shared/platform/logger.ts',
    'console.debug(data);\nconsole.info(data);\nconsole.warn(data);\n'
  ),
  file(
    'src/features/generation/synthetic.worker.ts',
    'console.log(1); console.info(2);\nconsole.debug(3);\nlogger.error(4);\nconsole.warn(5);\nconsole.error(6);\n'
  ),
  file('src/features/generation/synthetic.test.ts', 'console.log(1);\n'),
  file(
    'src/features/settings/Header.tsx',
    "import Dialog from '../../app/Dialog';\n"
  ),
  file(
    'e2e/app.spec.ts',
    "test('a', () => {});\n  test('b', () => {});\ntest.describe('c', () => {});\n"
  ),
  file('e2e/nested/other.spec.ts', "test('d', () => {});\n"),
  file('DEVELOPMENT.md', '# Development\n\nÄ\n'),
  file('docs/internals/architecture.md', '# Arch\n\nBody\n'),
  file('docs/internals/notes.txt', 'ignored non-markdown\n'),
  file('docs/records/background.md', 'ignored record\n'),
];

describe('pattern counts', () => {
  it('counts as source/measure.sh does', () => {
    // Act
    const counts = countPatterns(files);

    // Assert
    expect(counts).toMatchObject({
      production_files: 9,
      production_lines: 1319,
      files_over_600_lines: 1,
      config_context_lines: 0,
      config_context_effects: 0,
      use_effect: 2,
      set_timeout: 2,
      timer_helper_calls: 3,
      local_storage: 1,
      local_storage_files: 1,
      console: 5,
      hex_colors_outside_theme: 1,
      by_test_id: 1,
      by_role: 1,
      any_in_tests: 1,
      browser_tests: 2,
      browser_specs: 1,
      layer_inversions: 2,
      development_md_lines: 6,
      development_md_bytes: 31,
    });
  });

  it('gives the same counts whatever order the files come in', () => {
    // Act
    const forward = countPatterns(files);
    const reversed = countPatterns([...files].reverse());

    // Assert
    expect(reversed).toEqual(forward);
  });
});

describe('unit tests', () => {
  it('counts test files, tests and failures from the Vitest report', () => {
    // Arrange
    const xml = readFileSync(
      join(projectRoot, 'tests/ci/reports/unit-load-error.xml'),
      'utf8'
    );

    // Act
    const unitTests = summarizeUnitTests(xml);

    // Assert
    expect(unitTests).toEqual({
      files: 2,
      tests: 2,
      failures: 1,
      errors: 0,
      skipped: 0,
    });
  });
});

describe('stage times', () => {
  it('keeps the median of each stage and of the whole round', () => {
    // Arrange: lint takes 300, 100 and 200 ms, build fails in round 2, and
    // test:unit does not run in round 3.
    const round = (index: number): ValidationRun => ({
      stages: validationStages.map(({ name }): StageRun => {
        const timing = { startMilliseconds: 0, milliseconds: 50 };
        if (name === 'lint') {
          return {
            name,
            result: 'passed',
            ...timing,
            milliseconds: defined([300, 100, 200][index], 'a lint time'),
          };
        }
        if (name === 'build' && index === 1) {
          return { name, result: 'failed', reason: 'exit code 1', ...timing };
        }
        if (name === 'test:unit' && index === 2) {
          return {
            name,
            result: 'not run',
            reason: 'build-ergogen did not pass',
          };
        }
        return { name, result: 'passed', ...timing };
      }),
      milliseconds: defined([400, 500, 900][index], 'a round time'),
      stopped: false,
    });

    // Act
    const { stages, totalMilliseconds } = summarizeRounds(
      validationStages,
      [0, 1, 2].map(round)
    );

    // Assert
    const stage = (name: string) => stages.find((each) => each.name === name);
    expect(stages.map(({ name }) => name)).toEqual(
      validationStages.map(({ name }) => name)
    );
    expect(stage('lint')).toEqual({
      name: 'lint',
      milliseconds: 200,
      samples: [300, 100, 200],
      passed: true,
    });
    expect(stage('build')?.passed).toBe(false);
    expect(stage('test:unit')).toEqual({
      name: 'test:unit',
      milliseconds: 50,
      samples: [50, 50, 0],
      passed: false,
    });
    expect(totalMilliseconds).toBe(500);
  });

  it('summarizes only the stages that were selected', () => {
    // Arrange: two rounds of lint and the stage it waits for.
    const selected = selectStages(validationStages, ['lint']);
    const round = (milliseconds: number): ValidationRun => ({
      stages: selected.map(({ name }) => ({
        name,
        result: 'passed',
        startMilliseconds: 0,
        milliseconds,
      })),
      milliseconds,
      stopped: false,
    });

    // Act
    const { stages, totalMilliseconds } = summarizeRounds(selected, [
      round(100),
      round(300),
    ]);

    // Assert
    expect(stages).toEqual([
      {
        name: 'build-ergogen',
        milliseconds: 200,
        samples: [100, 300],
        passed: true,
      },
      { name: 'lint', milliseconds: 200, samples: [100, 300], passed: true },
    ]);
    expect(totalMilliseconds).toBe(200);
  });
});

describe('arguments', () => {
  it('times every stage once without arguments', () => {
    // Act
    const { rounds, stages } = parseArguments([]);

    // Assert
    expect(rounds).toBe(1);
    expect(stages).toEqual(validationStages);
  });

  it('times the named stages and the stages they wait for', () => {
    // Act
    const { rounds, stages } = parseArguments([
      'test:unit',
      '--repeat',
      '3',
      'format:check',
    ]);

    // Assert
    expect(rounds).toBe(3);
    expect(stages.map(({ name }) => name)).toEqual([
      'build-ergogen',
      'format:check',
      'test:unit',
    ]);
  });

  it('fails on a stage that does not exist', () => {
    // Act and assert
    expect(() => parseArguments(['lint', 'tests'])).toThrow(
      'Unknown stage "tests".'
    );
  });

  it('fails on a number of rounds that is not a positive integer', () => {
    // Act and assert
    expect(() => parseArguments(['--repeat', '0'])).toThrow(
      '--repeat must be a positive integer, got 0'
    );
  });
});

describe('stage outputs', () => {
  it('records no unit tests and no bundle when test:unit and build did not run', () => {
    // Arrange: an earlier run may have left reports/unit.xml and dist behind.
    const stages = [
      { name: 'format:check', milliseconds: 10, samples: [10], passed: true },
    ];

    // Act
    const outputs = readStageOutputs(stages);

    // Assert
    expect(outputs).toEqual({ unitTests: null, bundle: null });
  });
});

describe('mutation score', () => {
  /** A Stryker JSON report with one mutant for each status. */
  const report = (files: Record<string, string[]>) =>
    JSON.stringify({
      schemaVersion: '2',
      thresholds: { high: 80, low: 60 },
      files: Object.fromEntries(
        Object.entries(files).map(([path, statuses]) => [
          path,
          {
            language: 'typescript',
            source: 'export const a = true;\n',
            mutants: statuses.map((status, index) => ({
              id: String(index),
              mutatorName: 'BooleanLiteral',
              replacement: 'false',
              location: {
                start: { line: 1, column: 18 },
                end: { line: 1, column: 22 },
              },
              status,
            })),
          },
        ])
      ),
    });

  it('scores detected mutants against detected and undetected ones, as Stryker does', () => {
    // Arrange: syntheticLink.ts has 3 detected and 1 undetected mutants, and
    // one of each status that the score leaves out. syntheticArchive.ts has 1
    // and 2.
    const json = report({
      'src/shared/lib/syntheticLink.ts': [
        'Killed',
        'Killed',
        'Timeout',
        'Survived',
        'CompileError',
        'RuntimeError',
        'Ignored',
        'Pending',
      ],
      'src/shared/lib/syntheticArchive.ts': [
        'Killed',
        'NoCoverage',
        'Survived',
      ],
    });

    // Act
    const mutation = summarizeMutation(json);

    // Assert: 4 of 7, 3 of 4 and 1 of 3 detected.
    expect(mutation).toEqual({
      score: 57.14,
      detected: 4,
      undetected: 3,
      files: {
        'src/shared/lib/syntheticLink.ts': {
          score: 75,
          detected: 3,
          undetected: 1,
        },
        'src/shared/lib/syntheticArchive.ts': {
          score: 33.33,
          detected: 1,
          undetected: 2,
        },
      },
    });
  });

  it('gives no score to a file without a detected or undetected mutant', () => {
    // Act
    const mutation = summarizeMutation(
      report({
        'src/shared/lib/syntheticLink.ts': ['Killed'],
        'src/shared/lib/syntheticArchive.ts': ['Ignored', 'CompileError'],
      })
    );

    // Assert
    expect(mutation.score).toBe(100);
    expect(mutation.files['src/shared/lib/syntheticArchive.ts']).toEqual({
      score: null,
      detected: 0,
      undetected: 0,
    });
  });

  it('fails on a status that the score does not know', () => {
    // Arrange
    const json = report({
      'src/shared/lib/syntheticLink.ts': ['Killed', 'Equivalent'],
    });

    // Act and assert
    expect(() => summarizeMutation(json)).toThrow(
      'Unknown mutant status Equivalent'
    );
  });

  it('prints the score in the table, or that none was recorded', () => {
    // Arrange
    const metrics: Metrics = {
      schema: 3,
      commit: 'a'.repeat(40),
      dirty: false,
      counts: countPatterns(files),
      unitTests: null,
      bundle: null,
      mutation: summarizeMutation(
        report({
          'src/shared/lib/syntheticLink.ts': ['Killed', 'Killed', 'Survived'],
        })
      ),
      stages: [],
      totalMilliseconds: 0,
      machine: {
        node: 'v24.0.0',
        platform: 'linux',
        cpus: 4,
        cpuModel: 'test',
        loadAverage: 0,
      },
    };

    // Act
    const withScore = renderTable(metrics);
    const withoutScore = renderTable({ ...metrics, mutation: null });

    // Assert
    expect(withScore).toContain(
      '| Mutation score | 66.67%, 1 of 3 mutants undetected |'
    );
    expect(withoutScore).toContain('| Mutation score | not recorded |');
  });
});
