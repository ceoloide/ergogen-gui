import type {
  MultiConfigContainer,
  SavedConfig,
} from '../storage/configStorage';

/** The saved configurations and the document in the editor. */
interface Workspace {
  configs: SavedConfig[];
  /**
   * The saved configuration in the editor, or null when there is none. During a
   * preview, the one that was open before it.
   */
  activeConfigId: string | null;
  /** The text of the document, which generation and storage use. */
  configInput: string;
  /** The text in the editor, which can be ahead of `configInput`. */
  realtimeConfigInput: string;
  /**
   * Goes up when another document opens, so that a delayed edit of the earlier
   * one can be dropped.
   */
  documentVersion: number;
}

/** The preview of a shared configuration, which is not saved, or its absence. */
type Preview =
  | { isPreview: false; previewConfig: null }
  | { isPreview: true; previewConfig: string };

/**
 * The state of `docs/state-machines.md`, section 2: a shared preview, else a
 * saved configuration when `activeConfigId` is set, else empty.
 */
export type ConfigsState = Workspace & Preview;

export type ConfigsAction =
  | { type: 'selectConfig'; id: string | null }
  | { type: 'createNewConfig'; config: string; name?: string | undefined }
  | { type: 'renameConfig'; id: string; name: string }
  | { type: 'duplicateConfig'; id: string }
  | { type: 'deleteConfig'; id: string }
  | { type: 'loadPreview'; config: string }
  | { type: 'savePreviewConfig' }
  | { type: 'setConfigInput'; config: string }
  | { type: 'updateRealtimeConfigInput'; config: string }
  | { type: 'updatePreviewSvg'; id: string; previewSvg: string };

/** What a transition needs from outside. */
export interface ConfigsEnvironment {
  /** The time of the action, as an ISO string. */
  now: string;
  newId: () => string;
}

/** The next state, and what the caller must do in storage and other slices. */
export interface ConfigsTransition {
  /** The same object when the action changed nothing. */
  state: ConfigsState;
  /** Store `configs` and `activeConfigId`. */
  shouldPersist: boolean;
  /** Reset the lineage of the generated outputs. */
  shouldResetLineage: boolean;
  /** Clear the results, because another document opened. */
  shouldClearResults: boolean;
  /** The configuration that the action added. */
  createdId?: string;
  /** The added configuration was the preview, so its routed boards are kept. */
  isSavedPreview?: true;
  /** The configuration that the action deleted, to back up. */
  deletedConfig?: SavedConfig;
  /** Why the action was refused. */
  rejection?: 'notFound' | 'emptyName' | 'duplicateName';
}

const NO_PREVIEW = { isPreview: false, previewConfig: null } as const;

const UNTITLED = { prefix: 'Untitled', pattern: /^Untitled\s+(\d+)$/ };
const SHARED = {
  prefix: 'Shared Config',
  pattern: /^Shared\s+Config\s+(\d+)$/,
};

/** The prefix with the number after the highest one in use. */
const nextName = (
  configs: SavedConfig[],
  { prefix, pattern }: typeof UNTITLED
) => {
  const numbers = configs.map(({ name }) =>
    Number(pattern.exec(name)?.[1] ?? 0)
  );
  return `${prefix} ${Math.max(0, ...numbers) + 1}`;
};

const findConfig = (configs: SavedConfig[], id: string | null) =>
  configs.find((config) => config.id === id);

const updateConfig = (
  configs: SavedConfig[],
  id: string,
  change: Partial<SavedConfig>
) =>
  configs.map((config) =>
    config.id === id ? { ...config, ...change } : config
  );

/** A transition that asks for nothing. */
const noEffects = (
  state: ConfigsState,
  rejection?: ConfigsTransition['rejection']
): ConfigsTransition => ({
  state,
  shouldPersist: false,
  shouldResetLineage: false,
  shouldClearResults: false,
  ...(rejection && { rejection }),
});

/** A change that keeps the document open. */
const updated = (state: ConfigsState): ConfigsTransition => ({
  ...noEffects(state),
  shouldPersist: true,
});

/** Opens another document. A null `activeConfigId` leaves the editor empty. */
const opened = (
  { documentVersion }: ConfigsState,
  configs: SavedConfig[],
  activeConfigId: string | null
): ConfigsTransition => {
  const config = findConfig(configs, activeConfigId)?.config ?? '';
  return {
    state: {
      configs,
      activeConfigId,
      configInput: config,
      realtimeConfigInput: config,
      documentVersion: documentVersion + 1,
      ...NO_PREVIEW,
    },
    shouldPersist: true,
    shouldResetLineage: true,
    shouldClearResults: true,
  };
};

const withNewConfig = (
  configs: SavedConfig[],
  name: string,
  config: string,
  { now, newId }: ConfigsEnvironment
) => {
  const id = newId();
  const added = { id, name, config, createdAt: now, updatedAt: now };
  return { id, configs: [...configs, added] };
};

/** Adds a configuration and opens it. */
const openedNew = (
  state: ConfigsState,
  name: string,
  config: string,
  environment: ConfigsEnvironment
): ConfigsTransition => {
  const { id, configs } = withNewConfig(
    state.configs,
    name,
    config,
    environment
  );
  return { ...opened(state, configs, id), createdId: id };
};

/** Saves the text in the editor as a new configuration. The document stays. */
const promoted = (
  state: ConfigsState,
  config: string,
  environment: ConfigsEnvironment
): ConfigsTransition => {
  const { id, configs } = withNewConfig(
    state.configs,
    nextName(state.configs, state.isPreview ? SHARED : UNTITLED),
    config,
    environment
  );
  return {
    ...updated({
      ...state,
      ...NO_PREVIEW,
      configs,
      activeConfigId: id,
      configInput: config,
      realtimeConfigInput: config,
    }),
    createdId: id,
    ...(state.isPreview && { isSavedPreview: true }),
  };
};

const renamed = (
  state: ConfigsState,
  id: string,
  newName: string,
  now: string
): ConfigsTransition => {
  const name = newName.trim();
  if (!name) return noEffects(state, 'emptyName');
  const existing = findConfig(state.configs, id);
  if (!existing) return noEffects(state, 'notFound');
  if (existing.name === name) return noEffects(state);

  const isDuplicate = state.configs.some(
    (config) =>
      config.id !== id &&
      config.name.trim().toLowerCase() === name.toLowerCase()
  );
  if (isDuplicate) return noEffects(state, 'duplicateName');

  const configs = updateConfig(state.configs, id, { name, updatedAt: now });
  return updated({ ...state, configs });
};

const deleted = (state: ConfigsState, id: string): ConfigsTransition => {
  const deletedConfig = findConfig(state.configs, id);
  if (!deletedConfig) return noEffects(state, 'notFound');

  const configs = state.configs.filter((config) => config.id !== id);
  const activeConfigId =
    state.activeConfigId === id ? null : state.activeConfigId;
  // The preview is not in `configs`, so it stays open with its outputs.
  if (state.isPreview) {
    return { ...updated({ ...state, configs, activeConfigId }), deletedConfig };
  }
  if (state.activeConfigId === id || configs.length === 0) {
    return { ...opened(state, configs, null), deletedConfig };
  }
  return {
    ...updated({ ...state, configs }),
    shouldResetLineage: true,
    deletedConfig,
  };
};

const edited = (
  state: ConfigsState,
  config: string,
  environment: ConfigsEnvironment
): ConfigsTransition => {
  // In a preview, `configInput` is still `previewConfig`: any edit saves it.
  if (config === state.configInput) return noEffects(state);
  if (state.isPreview || state.activeConfigId === null) {
    return promoted(state, config, environment);
  }
  return updated({
    ...state,
    configs: updateConfig(state.configs, state.activeConfigId, {
      config,
      updatedAt: environment.now,
    }),
    configInput: config,
    realtimeConfigInput: config,
  });
};

/** The name of the document in the editor, or an empty text when there is none. */
export const documentName = ({
  configs,
  activeConfigId,
  isPreview,
}: ConfigsState) =>
  isPreview
    ? 'Shared Config'
    : (findConfig(configs, activeConfigId)?.name ?? '');

/**
 * The state for what storage holds. An active id that no configuration has
 * counts as none, so that an edit creates a configuration and is not lost.
 */
export const hydrateConfigs = ({
  configs,
  activeConfigId,
}: MultiConfigContainer): ConfigsState => {
  const active = findConfig(configs, activeConfigId);
  const config = active?.config ?? '';
  return {
    configs,
    activeConfigId: active?.id ?? null,
    configInput: config,
    realtimeConfigInput: config,
    documentVersion: 0,
    ...NO_PREVIEW,
  };
};

/**
 * Applies an action to the configurations. It reads and stores nothing: the
 * caller does what the transition asks for.
 */
export const configsReducer = (
  state: ConfigsState,
  action: ConfigsAction,
  environment: ConfigsEnvironment
): ConfigsTransition => {
  switch (action.type) {
    case 'selectConfig':
      return action.id === null || findConfig(state.configs, action.id)
        ? opened(state, state.configs, action.id)
        : noEffects(state, 'notFound');
    case 'createNewConfig':
      return openedNew(
        state,
        action.name || nextName(state.configs, UNTITLED),
        action.config,
        environment
      );
    case 'renameConfig':
      return renamed(state, action.id, action.name, environment.now);
    case 'duplicateConfig': {
      const source = findConfig(state.configs, action.id);
      return source
        ? openedNew(state, `${source.name} (Copy)`, source.config, environment)
        : noEffects(state, 'notFound');
    }
    case 'deleteConfig':
      return deleted(state, action.id);
    case 'loadPreview':
      return {
        state: {
          ...state,
          configInput: action.config,
          realtimeConfigInput: action.config,
          documentVersion: state.documentVersion + 1,
          isPreview: true,
          previewConfig: action.config,
        },
        shouldPersist: false,
        shouldResetLineage: true,
        shouldClearResults: true,
      };
    case 'savePreviewConfig':
      return state.isPreview
        ? promoted(state, state.configInput, environment)
        : noEffects(state);
    case 'setConfigInput':
      return edited(state, action.config, environment);
    case 'updateRealtimeConfigInput':
      return action.config === state.realtimeConfigInput
        ? noEffects(state)
        : noEffects({ ...state, realtimeConfigInput: action.config });
    case 'updatePreviewSvg': {
      // The image belongs to the configuration `id`, whatever is in the editor:
      // the app also draws images in the background. A shared preview has no id,
      // so no action can carry its image.
      const { id, previewSvg } = action;
      const existing = findConfig(state.configs, id);
      if (!existing || existing.previewSvg === previewSvg) {
        return noEffects(state);
      }
      const configs = updateConfig(state.configs, id, { previewSvg });
      return updated({ ...state, configs });
    }
  }
};
