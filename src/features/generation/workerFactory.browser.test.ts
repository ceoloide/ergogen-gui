import { describeWorkerFactories } from '../../../tests/workerFactoryContract';
import { createErgogenWorker, createJscadWorker } from './workerFactory';

const unknownType = { type: 'error', error: 'Unknown message type: ping' };

describeWorkerFactories([
  {
    name: 'createErgogenWorker',
    createWorker: createErgogenWorker,
    message: { type: 'ping' },
    answer: unknownType,
    failure: 'Failed to create worker:',
  },
  {
    name: 'createJscadWorker',
    createWorker: createJscadWorker,
    message: { type: 'ping' },
    answer: unknownType,
    failure: 'Failed to create JSCAD worker:',
  },
]);
