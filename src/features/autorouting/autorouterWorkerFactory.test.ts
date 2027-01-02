// @vitest-environment node
import { createAutorouterWorker } from './autorouterWorkerFactory';

vi.unmock('./autorouterWorkerFactory');

// autorouterWorkerFactory.browser.test.ts starts the worker in a browser.
describe('createAutorouterWorker', () => {
  it('should return null when window is undefined', () => {
    // Act
    const result = createAutorouterWorker();

    // Assert
    expect(result).toBeNull();
  });
});
