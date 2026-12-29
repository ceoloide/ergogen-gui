// @vitest-environment node
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Page } from '@playwright/test';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { capture } from '../e2e/journeys/journey';
import { PhaseTimer, totalTimings } from '../e2e/journeys/phaseTimer';
import type { StepTimings } from '../scripts/verify/proof.mts';

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

describe('the timings of a journey', () => {
  let folder: string;
  let timer: PhaseTimer;
  let timings: StepTimings;

  beforeEach(() => {
    vi.useFakeTimers();
    folder = mkdtempSync(join(tmpdir(), 'journey-timings-test-'));
    timer = new PhaseTimer();
    timings = {};
  });

  afterEach(() => {
    vi.useRealTimers();
    rmSync(folder, { recursive: true, force: true });
  });

  /** A page whose screenshots take 30 ms and show the pictures in turn. */
  const fakePage = (pictures: string[], ariaSnapshot: () => Promise<string>) =>
    ({
      evaluate: () => Promise.resolve(),
      waitForTimeout: wait,
      screenshot: async () => {
        await wait(30);
        return Buffer.from(pictures.shift() ?? 'no picture left');
      },
      locator: () => ({ ariaSnapshot }),
    }) as unknown as Page;

  it('keeps the time of each screenshot attempt and of the ARIA snapshot', async () => {
    // Arrange: the page still changes after the first picture
    const page = fakePage(['moving', 'settled', 'settled'], async () => {
      await wait(70);
      return '- main';
    });

    // Act
    const proof = capture(page, folder, '01-open', timer, timings);
    await vi.runAllTimersAsync();

    // Assert: 3 attempts of 30 ms, with 100 ms before each but the first
    expect(await proof).toEqual({
      screenshot: '01-open.png',
      aria: '01-open.aria.yml',
    });
    expect(timings).toEqual({
      screenshotAttemptsMs: [30, 30, 30],
      screenshotMs: 290,
      ariaMs: 70,
    });
    expect(readFileSync(join(folder, '01-open.png'), 'utf8')).toBe('settled');
    expect(readFileSync(join(folder, '01-open.aria.yml'), 'utf8')).toBe(
      '- main'
    );
  });

  it('keeps the time of an ARIA snapshot that fails, and passes on its error', async () => {
    // Arrange
    const page = fakePage(['same', 'same'], async () => {
      await wait(5000);
      throw new Error('no body');
    });

    // Act
    const proof = capture(page, folder, 'failed', timer, timings);
    const outcome = expect(proof).rejects.toThrow('no body');
    await vi.runAllTimersAsync();

    // Assert
    await outcome;
    expect(timings.ariaMs).toBe(5000);
    expect(existsSync(join(folder, 'failed.aria.yml'))).toBe(false);
  });

  it('keeps the time so far of a phase that a timeout of the test left running', async () => {
    // Arrange: an action that settles only while the failure is captured
    const failure: StepTimings = {};
    const action = timer.time(timings, 'actionMs', () => wait(1000));
    await vi.advanceTimersByTimeAsync(400);

    // Act
    timer.stop();
    const screenshot = timer.time(failure, 'screenshotMs', () => wait(2000));
    await vi.runAllTimersAsync();
    await Promise.all([action, screenshot]);

    // Assert
    expect(timings).toEqual({ actionMs: 400 });
    expect(failure).toEqual({ screenshotMs: 2000 });
  });

  it('adds up the phases of the steps, also when a step lacks one', () => {
    // Act
    const totals = totalTimings([
      {
        actionMs: 100,
        generationWaitMs: 1000,
        screenshotMs: 160,
        screenshotAttemptsMs: [30, 30],
        ariaMs: 5,
      },
      { actionMs: 200 },
      { screenshotMs: 290, screenshotAttemptsMs: [30, 30, 30], ariaMs: 7 },
    ]);

    // Assert
    expect(totals).toEqual({
      actionMs: 300,
      generationWaitMs: 1000,
      screenshotMs: 450,
      screenshotAttempts: 5,
      ariaMs: 12,
    });
  });
});
