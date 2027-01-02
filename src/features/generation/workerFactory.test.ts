// @vitest-environment node
import { createAutorouterWorker } from '../../workers/autorouterWorkerFactory';
import { createErgogenWorker, createJscadWorker } from './workerFactory';

vi.unmock('../../workers/autorouterWorkerFactory');
vi.unmock('./workerFactory');

// workerFactory.browser.test.ts starts the workers in a browser.
describe('workerFactory', () => {
  it.each([
    ['createErgogenWorker', createErgogenWorker],
    ['createJscadWorker', createJscadWorker],
    ['createAutorouterWorker', createAutorouterWorker],
  ])('%s should return null when window is undefined', (_, createWorker) => {
    // Act
    const result = createWorker();

    // Assert
    expect(result).toBeNull();
  });
});
