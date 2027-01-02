// @vitest-environment node
import { createErgogenWorker, createJscadWorker } from './workerFactory';

vi.unmock('./workerFactory');

// workerFactory.browser.test.ts starts the workers in a browser.
describe('workerFactory', () => {
  it.each([
    ['createErgogenWorker', createErgogenWorker],
    ['createJscadWorker', createJscadWorker],
  ])('%s should return null when window is undefined', (_, createWorker) => {
    // Act
    const result = createWorker();

    // Assert
    expect(result).toBeNull();
  });
});
