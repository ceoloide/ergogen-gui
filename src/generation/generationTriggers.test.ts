// @vitest-environment node
import {
  generationTriggers,
  type GenerationInputs,
} from './generationTriggers';

const inputs: GenerationInputs = {
  configInput: 'points: {}',
  injectionInput: undefined,
  autoGen: true,
  autoGen3D: true,
  debug: false,
  showSettings: false,
  isConfigLoading: false,
  generatesOnLoad: true,
  isWorkerReady: true,
};

type Change = Partial<GenerationInputs>;

it.each<[string, Change, string[]]>([
  ['a configuration', { isWorkerReady: false }, ['generateOnLoad', 'schedule']],
  [
    'a worker that runs already',
    {},
    ['generateOnLoad', 'schedule', 'drawMissingImages'],
  ],
  ['no configuration', { configInput: '', isWorkerReady: false }, ['schedule']],
  [
    'an address that generates later or never',
    { generatesOnLoad: false, isWorkerReady: false },
    ['schedule'],
  ],
  [
    'auto-generation off',
    { autoGen: false, isWorkerReady: false },
    ['generateOnLoad', 'cancel'],
  ],
])('opens the app with %s', (_, change, triggers) => {
  expect(generationTriggers(null, { ...inputs, ...change })).toEqual(triggers);
});

it.each<[string, Change, Change, string[]]>([
  ['nothing changes', {}, {}, []],
  ['the configuration changes', {}, { configInput: 'units: {}' }, ['schedule']],
  ['the injections change', {}, { injectionInput: [] }, ['schedule']],
  ['the 3D setting changes', {}, { autoGen3D: false }, ['schedule']],
  ['the debug setting changes', {}, { debug: true }, ['schedule']],
  ['auto-generation turns on', { autoGen: false }, {}, ['schedule']],
  ['auto-generation turns off', {}, { autoGen: false }, ['cancel']],
  ['the settings open', {}, { showSettings: true }, ['cancel']],
  ['the settings close', { showSettings: true }, {}, ['restart', 'schedule']],
  [
    'the settings close without auto-generation',
    { showSettings: true, autoGen: false },
    { autoGen: false },
    ['restart', 'cancel'],
  ],
  [
    'a setting changes while the settings are open',
    { showSettings: true },
    { showSettings: true, debug: true },
    ['cancel'],
  ],
  ['a repository starts to load', {}, { isConfigLoading: true }, []],
  ['the loading ends', { isConfigLoading: true }, {}, ['generateOnLoad']],
  [
    'the loading of a repository in the address ends',
    { isConfigLoading: true, generatesOnLoad: false },
    { generatesOnLoad: false },
    [],
  ],
  ['a worker starts', { isWorkerReady: false }, {}, ['drawMissingImages']],
  ['the worker crashes', {}, { isWorkerReady: false }, []],
])('when %s', (_, before, now, triggers) => {
  expect(
    generationTriggers({ ...inputs, ...before }, { ...inputs, ...now })
  ).toEqual(triggers);
});
