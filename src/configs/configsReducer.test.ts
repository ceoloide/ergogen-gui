// @vitest-environment node
import type { SavedConfig } from '../storage/configStorage';
import {
  documentName,
  configsReducer,
  hydrateConfigs,
  type ConfigsAction,
  type ConfigsEnvironment,
  type ConfigsState,
} from './configsReducer';

const EARLIER = '2026-01-01T00:00:00.000Z';
const NOW = '2026-02-02T00:00:00.000Z';

const saved = (id: string, name = id): SavedConfig => ({
  id,
  name,
  config: `text of ${id}`,
  createdAt: EARLIER,
  updatedAt: EARLIER,
});

const hydrate = (activeConfigId: string | null, configs: SavedConfig[]) =>
  hydrateConfigs({ version: 2, activeConfigId, configs });

const environment = (): ConfigsEnvironment => {
  let count = 0;
  return { now: NOW, newId: () => `new-${++count}` };
};

/** Freezes the state, so that an action that writes to it throws. */
const freeze = (state: ConfigsState) => {
  state.configs.forEach((config) => Object.freeze(config));
  Object.freeze(state.configs);
  return Object.freeze(state);
};

const apply = (state: ConfigsState, action: ConfigsAction) =>
  configsReducer(freeze(state), action, environment());

const previewOver = (state: ConfigsState, config = 'shared text') =>
  apply(state, { type: 'loadPreview', config }).state;

const A = saved('a');
const B = saved('b');

const emptyState = hydrate(null, [A, B]);
const savedState = hydrate('a', [A, B]);
const previewState = previewOver(savedState);

const NO_EFFECTS = {
  shouldPersist: false,
  shouldResetLineage: false,
  shouldClearResults: false,
};
const EDITED = { ...NO_EFFECTS, shouldPersist: true };
const OPENED = {
  shouldPersist: true,
  shouldResetLineage: true,
  shouldClearResults: true,
};

const STATES: [string, ConfigsState][] = [
  ['Empty', emptyState],
  ['SavedConfig', savedState],
  ['SharedPreview', previewState],
];

describe('hydrateConfigs', () => {
  it('opens the active configuration', () => {
    expect(savedState).toEqual({
      configs: [A, B],
      activeConfigId: 'a',
      configInput: A.config,
      realtimeConfigInput: A.config,
      documentVersion: 0,
      isPreview: false,
      previewConfig: null,
    });
  });

  it.each([null, 'missing'])('is empty when the active id is %s', (id) => {
    expect(hydrate(id, [A])).toEqual({
      configs: [A],
      activeConfigId: null,
      configInput: '',
      realtimeConfigInput: '',
      documentVersion: 0,
      isPreview: false,
      previewConfig: null,
    });
  });
});

describe.each(STATES)('configsReducer from %s', (_name, state) => {
  const nextVersion = state.documentVersion + 1;

  it('selects a saved configuration', () => {
    expect(apply(state, { type: 'selectConfig', id: 'b' })).toEqual({
      ...OPENED,
      state: {
        configs: [A, B],
        activeConfigId: 'b',
        configInput: B.config,
        realtimeConfigInput: B.config,
        documentVersion: nextVersion,
        isPreview: false,
        previewConfig: null,
      },
    });
  });

  it('selects no configuration', () => {
    expect(apply(state, { type: 'selectConfig', id: null })).toEqual({
      ...OPENED,
      state: {
        configs: [A, B],
        activeConfigId: null,
        configInput: '',
        realtimeConfigInput: '',
        documentVersion: nextVersion,
        isPreview: false,
        previewConfig: null,
      },
    });
  });

  it('creates a configuration and opens it', () => {
    const added = {
      id: 'new-1',
      name: 'Mine',
      config: 'text',
      createdAt: NOW,
      updatedAt: NOW,
    };

    expect(
      apply(state, { type: 'createNewConfig', config: 'text', name: 'Mine' })
    ).toEqual({
      ...OPENED,
      createdId: 'new-1',
      state: {
        configs: [A, B, added],
        activeConfigId: 'new-1',
        configInput: 'text',
        realtimeConfigInput: 'text',
        documentVersion: nextVersion,
        isPreview: false,
        previewConfig: null,
      },
    });
  });

  it('duplicates a saved configuration without its preview image', () => {
    const source = { ...B, previewSvg: '<svg/>' };
    const added = {
      id: 'new-1',
      name: 'b (Copy)',
      config: B.config,
      createdAt: NOW,
      updatedAt: NOW,
    };

    expect(
      apply(
        { ...state, configs: [A, source] },
        { type: 'duplicateConfig', id: 'b' }
      )
    ).toEqual({
      ...OPENED,
      createdId: 'new-1',
      state: {
        configs: [A, source, added],
        activeConfigId: 'new-1',
        configInput: B.config,
        realtimeConfigInput: B.config,
        documentVersion: nextVersion,
        isPreview: false,
        previewConfig: null,
      },
    });
  });

  it('loads a preview and leaves the saved configurations', () => {
    expect(apply(state, { type: 'loadPreview', config: 'other' })).toEqual({
      ...OPENED,
      shouldPersist: false,
      state: {
        configs: [A, B],
        activeConfigId: state.activeConfigId,
        configInput: 'other',
        realtimeConfigInput: 'other',
        documentVersion: nextVersion,
        isPreview: true,
        previewConfig: 'other',
      },
    });
  });

  it('renames a saved configuration and keeps the document', () => {
    expect(
      apply(state, { type: 'renameConfig', id: 'b', name: '  New name ' })
    ).toEqual({
      ...EDITED,
      state: {
        ...state,
        configs: [A, { ...B, name: 'New name', updatedAt: NOW }],
      },
    });
  });

  it('changes only the case of a name', () => {
    expect(
      apply(state, { type: 'renameConfig', id: 'b', name: 'B' }).state.configs
    ).toEqual([A, { ...B, name: 'B', updatedAt: NOW }]);
  });

  it('keeps what the user types apart from the document', () => {
    expect(
      apply(state, { type: 'updateRealtimeConfigInput', config: 'typing' })
    ).toEqual({
      ...NO_EFFECTS,
      state: { ...state, realtimeConfigInput: 'typing' },
    });
  });

  it.each<[string, ConfigsAction]>([
    ['the same text', { type: 'setConfigInput', config: state.configInput }],
    [
      'the text already typed',
      {
        type: 'updateRealtimeConfigInput',
        config: state.realtimeConfigInput,
      },
    ],
    ['the same name', { type: 'renameConfig', id: 'b', name: ' b ' }],
  ])('returns the same state for %s', (_case, action) => {
    const next = apply(state, action);

    expect(next).toEqual({ ...NO_EFFECTS, state });
    expect(next.state).toBe(state);
  });

  it.each<[string, string, ConfigsAction]>([
    [
      'selecting a missing id',
      'notFound',
      { type: 'selectConfig', id: 'missing' },
    ],
    [
      'duplicating a missing id',
      'notFound',
      { type: 'duplicateConfig', id: 'missing' },
    ],
    [
      'deleting a missing id',
      'notFound',
      { type: 'deleteConfig', id: 'missing' },
    ],
    [
      'renaming a missing id',
      'notFound',
      { type: 'renameConfig', id: 'missing', name: 'x' },
    ],
    [
      'an empty name',
      'emptyName',
      { type: 'renameConfig', id: 'b', name: '  ' },
    ],
    [
      'a name in use, in another case',
      'duplicateName',
      { type: 'renameConfig', id: 'b', name: ' A ' },
    ],
  ])('refuses %s', (_case, rejection, action) => {
    const next = apply(state, action);

    expect(next).toEqual({ ...NO_EFFECTS, state, rejection });
    expect(next.state).toBe(state);
  });
});

describe('setConfigInput', () => {
  const edit: ConfigsAction = { type: 'setConfigInput', config: 'edited' };

  it('saves the first text as a new configuration', () => {
    const added = {
      id: 'new-1',
      name: 'Untitled 1',
      config: 'edited',
      createdAt: NOW,
      updatedAt: NOW,
    };

    expect(apply(emptyState, edit)).toEqual({
      ...EDITED,
      createdId: 'new-1',
      state: {
        ...emptyState,
        configs: [A, B, added],
        activeConfigId: 'new-1',
        configInput: 'edited',
        realtimeConfigInput: 'edited',
      },
    });
  });

  it('updates the active configuration', () => {
    expect(apply(savedState, edit)).toEqual({
      ...EDITED,
      state: {
        ...savedState,
        configs: [{ ...A, config: 'edited', updatedAt: NOW }, B],
        configInput: 'edited',
        realtimeConfigInput: 'edited',
      },
    });
  });
});

describe('saving a preview', () => {
  it.each<[string, string, ConfigsAction]>([
    ['as it is', 'shared text', { type: 'savePreviewConfig' }],
    ['by an edit', 'edited', { type: 'setConfigInput', config: 'edited' }],
    ['by clearing it', '', { type: 'setConfigInput', config: '' }],
  ])('adds a configuration %s, in the same document', (_case, text, action) => {
    const added = {
      id: 'new-1',
      name: 'Shared Config 1',
      config: text,
      createdAt: NOW,
      updatedAt: NOW,
    };

    expect(apply(previewState, action)).toEqual({
      ...EDITED,
      createdId: 'new-1',
      isSavedPreview: true,
      state: {
        configs: [A, B, added],
        activeConfigId: 'new-1',
        configInput: text,
        realtimeConfigInput: text,
        documentVersion: previewState.documentVersion,
        isPreview: false,
        previewConfig: null,
      },
    });
  });

  it('does nothing without a preview', () => {
    expect(apply(savedState, { type: 'savePreviewConfig' }).state).toBe(
      savedState
    );
  });
});

describe('names of new configurations', () => {
  const configs = [
    saved('1', 'Untitled 2'),
    saved('2', 'Untitled  10'),
    saved('3', 'Untitled 99 b'),
    saved('4', 'My Untitled 99'),
    saved('5', 'Shared Config 4'),
    saved('6', 'Shared  Config  12'),
    saved('7', 'Shared Config 99 b'),
    saved('8', 'My Shared Config 99'),
  ];

  it.each<[string, ConfigsState, ConfigsAction]>([
    [
      'Untitled 11',
      hydrate(null, configs),
      { type: 'createNewConfig', config: 'x' },
    ],
    [
      'Untitled 11',
      hydrate(null, configs),
      { type: 'createNewConfig', config: 'x', name: '' },
    ],
    [
      'Untitled 11',
      hydrate(null, configs),
      { type: 'setConfigInput', config: 'x' },
    ],
    [
      'Shared Config 13',
      previewOver(hydrate(null, configs)),
      { type: 'savePreviewConfig' },
    ],
  ])('uses %s after the highest number in use', (name, state, action) => {
    expect(apply(state, action).state.configs.at(-1)?.name).toBe(name);
  });
});

describe('deleteConfig', () => {
  const deleteA: ConfigsAction = { type: 'deleteConfig', id: 'a' };

  it.each([
    ['the active configuration', savedState, [B]],
    ['the last configuration, when it is active', hydrate('a', [A]), []],
    ['the last configuration, when none is active', hydrate(null, [A]), []],
  ])('empties the editor after %s', (_case, state, configs) => {
    expect(apply(state, deleteA)).toEqual({
      ...OPENED,
      deletedConfig: A,
      state: {
        configs,
        activeConfigId: null,
        configInput: '',
        realtimeConfigInput: '',
        documentVersion: 1,
        isPreview: false,
        previewConfig: null,
      },
    });
  });

  it.each([
    ['another one is active', hydrate('b', [A, B])],
    ['none is active', emptyState],
  ])('keeps the document when %s', (_case, state) => {
    expect(apply(state, deleteA)).toEqual({
      ...EDITED,
      shouldResetLineage: true,
      deletedConfig: A,
      state: { ...state, configs: [B] },
    });
  });

  it.each([
    ['the one behind it', previewState, null, [B]],
    ['another one', previewOver(hydrate('b', [A, B])), 'b', [B]],
    ['the last one', previewOver(hydrate('a', [A])), null, []],
  ])(
    'keeps a preview open after deleting %s',
    (_case, state, activeConfigId, configs) => {
      expect(apply(state, deleteA)).toEqual({
        ...EDITED,
        deletedConfig: A,
        state: { ...state, configs, activeConfigId },
      });
    }
  );
});

describe('updatePreviewSvg', () => {
  const update = (id: string): ConfigsAction => ({
    type: 'updatePreviewSvg',
    id,
    previewSvg: '<svg/>',
  });

  it.each([
    ['the active', 'a', [{ ...A, previewSvg: '<svg/>' }, B]],
    ['another', 'b', [A, { ...B, previewSvg: '<svg/>' }]],
  ])('sets the image of %s configuration', (_case, id, configs) => {
    expect(apply(savedState, update(id))).toEqual({
      ...EDITED,
      state: { ...savedState, configs },
    });
  });

  // The app draws images in the background, whatever document is open.
  it.each([
    ['a shared preview is open', previewState],
    ['no configuration is open', emptyState],
    ['a preview is open and none is active', previewOver(emptyState)],
  ])(
    'sets only the image of a saved configuration while %s',
    (_case, state) => {
      expect(apply(state, update('b'))).toEqual({
        ...EDITED,
        state: { ...state, configs: [A, { ...B, previewSvg: '<svg/>' }] },
      });
    }
  );

  it.each([
    ['for a missing id', savedState, 'missing'],
    ['for a missing id in a preview', previewState, 'missing'],
    ['for the same image', apply(savedState, update('a')).state, 'a'],
  ])('changes nothing %s', (_case, state, id) => {
    const next = apply(state, update(id));

    expect(next).toMatchObject(NO_EFFECTS);
    expect(next.state).toBe(state);
  });
});

describe('documentName', () => {
  it.each([
    ['the active configuration', savedState, 'a'],
    ['a shared preview', previewState, 'Shared Config'],
    ['an empty editor', emptyState, ''],
  ])('names %s', (_case, state, name) => {
    expect(documentName(state)).toBe(name);
  });
});

describe('a sequence of actions', () => {
  it('uses the text of the preview that was just loaded', () => {
    // Arrange
    const env = environment();
    const actions: ConfigsAction[] = [
      { type: 'updateRealtimeConfigInput', config: 'half typed' },
      { type: 'loadPreview', config: 'first' },
      { type: 'loadPreview', config: 'second' },
      { type: 'savePreviewConfig' },
      { type: 'renameConfig', id: 'new-1', name: 'Kept' },
      { type: 'setConfigInput', config: 'second, edited' },
    ];

    // Act
    const state = actions.reduce(
      (current, action) => configsReducer(current, action, env).state,
      savedState
    );

    // Assert
    expect(state).toEqual({
      configs: [
        A,
        B,
        {
          id: 'new-1',
          name: 'Kept',
          config: 'second, edited',
          createdAt: NOW,
          updatedAt: NOW,
        },
      ],
      activeConfigId: 'new-1',
      configInput: 'second, edited',
      realtimeConfigInput: 'second, edited',
      documentVersion: 2,
      isPreview: false,
      previewConfig: null,
    });
  });
});
