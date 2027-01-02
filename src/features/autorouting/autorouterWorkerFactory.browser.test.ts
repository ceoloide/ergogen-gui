import { describeWorkerFactories } from '../../../tests/workerFactoryContract';
import { createAutorouterWorker } from './autorouterWorkerFactory';

describeWorkerFactories([
  {
    name: 'createAutorouterWorker',
    createWorker: createAutorouterWorker,
    message: { type: 'route', id: 7, pcb: '', settings: {} },
    answer: { type: 'error', id: 7 },
    // The caller reports a missing autorouter, so the factory prints nothing.
    failure: undefined,
  },
]);
