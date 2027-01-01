// Where each file of src/ goes when src/ changes from technical folders, such as
// src/utils, to feature folders. scripts/codemods/move-feature.mts reads it.

/**
 * The feature folders of src/features, from low to high. A feature imports only
 * from the features before it and from src/shared and src/examples. src/app
 * puts the features together, and no feature imports from it.
 */
export const FEATURES = [
  'settings',
  'configurations',
  'injections',
  'generation',
  'autorouting',
  'preview',
  'offline',
  'local-files',
  'repository',
  'sharing',
  'downloads',
  'editor',
  'welcome',
] as const;

/** The folders of src/shared, for code that several features use. */
export const SHARED_FOLDERS = [
  'ui',
  'theme',
  'storage',
  'notifications',
  'panels',
  'diagnostics',
  'types',
  'analytics',
  'platform',
  'lib',
  'hooks',
] as const;

/** The files that stay where they are, as globs for matchesGlob of node:path. */
export const ROOT_EXCEPTIONS = [
  'src/index.tsx',
  'src/index.test.tsx',
  'src/service-worker.ts',
  'src/service-worker.test.ts',
  'src/setupTests.tsx',
  'src/emptyEngineModule.ts',
  'src/*.d.ts',
  'src/examples/**',
] as const;

type Destination =
  | `src/features/${(typeof FEATURES)[number]}/${string}`
  | `src/shared/${(typeof SHARED_FOLDERS)[number]}/${string}`
  | `src/app/${string}`;

/** A map from the path of a file before its move to its path after it. */
export type Layout = Readonly<Record<string, Destination>>;

/**
 * Each production file of src/ outside ROOT_EXCEPTIONS. A test moves with the
 * file that it is named after, so only a test without such a file has an entry.
 */
export const LAYOUT: Layout = {
  // settings
  'src/settings/settingsRegistry.ts':
    'src/features/settings/settingsRegistry.ts',
  'src/settings/settingsStore.ts': 'src/features/settings/settingsStore.ts',
  'src/settings/useSetting.ts': 'src/features/settings/useSetting.ts',
  // configurations
  'src/configs/configsReducer.ts':
    'src/features/configurations/configsReducer.ts',
  'src/configs/configsStore.ts': 'src/features/configurations/configsStore.ts',
  'src/configs/useConfigs.ts': 'src/features/configurations/useConfigs.ts',
  'src/storage/configStorage.ts':
    'src/features/configurations/configStorage.ts',
  'src/storage/deletedConfigs.ts':
    'src/features/configurations/deletedConfigs.ts',
  // injections. Only state: the components are in editor, because the Injections
  // panel generates, and generation imports from this feature.
  'src/hooks/injectionStore.ts': 'src/features/injections/injectionStore.ts',
  'src/hooks/useInjectionConflictResolution.ts':
    'src/features/injections/useInjectionConflictResolution.ts',
  'src/hooks/useInjections.ts': 'src/features/injections/useInjections.ts',
  'src/storage/injectionStorage.ts':
    'src/features/injections/injectionStorage.ts',
  // generation. workerFactory.ts also creates the worker of the autorouter, so
  // the order check stops this move until that function has a file of its own.
  'src/generation/generationAnalytics.ts':
    'src/features/generation/generationAnalytics.ts',
  'src/generation/generationReducer.ts':
    'src/features/generation/generationReducer.ts',
  'src/generation/generationSession.ts':
    'src/features/generation/generationSession.ts',
  'src/generation/generationStore.ts':
    'src/features/generation/generationStore.ts',
  'src/generation/generationTriggers.ts':
    'src/features/generation/generationTriggers.ts',
  'src/generation/useGeneration.ts': 'src/features/generation/useGeneration.ts',
  'src/utils/configAnalyzer.ts': 'src/features/generation/configAnalyzer.ts',
  'src/utils/generationHelpers.ts':
    'src/features/generation/generationHelpers.ts',
  'src/utils/injectionEvaluator.ts':
    'src/features/generation/injectionEvaluator.ts',
  'src/workers/communityFootprints.ts':
    'src/features/generation/communityFootprints.ts',
  'src/workers/ergogen.worker.ts': 'src/features/generation/ergogen.worker.ts',
  'src/workers/ergogen.worker.types.ts':
    'src/features/generation/ergogen.worker.types.ts',
  'src/workers/jscad.worker.ts': 'src/features/generation/jscad.worker.ts',
  'src/workers/jscad.worker.types.ts':
    'src/features/generation/jscad.worker.types.ts',
  'src/workers/openjscad.ts': 'src/features/generation/openjscad.ts',
  'src/workers/workerClient.ts': 'src/features/generation/workerClient.ts',
  'src/workers/workerFactory.ts': 'src/features/generation/workerFactory.ts',
  // autorouting
  'src/molecules/AutoroutingSettingsPanel.tsx':
    'src/features/autorouting/AutoroutingSettingsPanel.tsx',
  'src/routing/routingReducer.ts': 'src/features/autorouting/routingReducer.ts',
  'src/routing/routingStore.ts': 'src/features/autorouting/routingStore.ts',
  'src/routing/useRouting.ts': 'src/features/autorouting/useRouting.ts',
  'src/utils/autorouting.ts': 'src/features/autorouting/autorouting.ts',
  'src/utils/routedStorage.ts': 'src/features/autorouting/routedStorage.ts',
  'src/workers/autorouter.ts': 'src/features/autorouting/autorouter.ts',
  'src/workers/autorouter.worker.ts':
    'src/features/autorouting/autorouter.worker.ts',
  'src/workers/autorouter.worker.types.ts':
    'src/features/autorouting/autorouter.worker.types.ts',
  // preview
  'src/atoms/PcbPreview.tsx': 'src/features/preview/PcbPreview.tsx',
  'src/atoms/StlPreview.tsx': 'src/features/preview/StlPreview.tsx',
  'src/atoms/SvgPreview.tsx': 'src/features/preview/SvgPreview.tsx',
  'src/atoms/TextPreview.tsx': 'src/features/preview/TextPreview.tsx',
  'src/molecules/FilePreview.tsx': 'src/features/preview/FilePreview.tsx',
  'src/types/preview.ts': 'src/features/preview/previewTypes.ts',
  'src/utils/preview.ts': 'src/features/preview/preview.ts',
  // offline
  'src/atoms/OfflineOption.tsx': 'src/features/offline/OfflineOption.tsx',
  'src/atoms/UpdateChip.tsx': 'src/features/offline/UpdateChip.tsx',
  'src/hooks/usePwaInstallPrompt.ts':
    'src/features/offline/usePwaInstallPrompt.ts',
  'src/hooks/useServiceWorkerUpdate.ts':
    'src/features/offline/useServiceWorkerUpdate.ts',
  'src/serviceWorkerRegistration.ts':
    'src/features/offline/serviceWorkerRegistration.ts',
  // local-files
  'src/utils/ergogenBundleLoader.ts':
    'src/features/local-files/ergogenBundleLoader.ts',
  'src/utils/localFiles.ts': 'src/features/local-files/localFiles.ts',
  // repository
  'src/hooks/useConfigLoader.ts': 'src/features/repository/useConfigLoader.ts',
  'src/utils/codeberg.ts': 'src/features/repository/codeberg.ts',
  'src/utils/forgejo.ts': 'src/features/repository/forgejo.ts',
  'src/utils/gitErrors.ts': 'src/features/repository/gitErrors.ts',
  'src/utils/gitProvider.ts': 'src/features/repository/gitProvider.ts',
  'src/utils/gitProviderRegistry.ts':
    'src/features/repository/gitProviderRegistry.ts',
  'src/utils/gitProviderTypes.ts':
    'src/features/repository/gitProviderTypes.ts',
  'src/utils/gitRepositoryReader.ts':
    'src/features/repository/gitRepositoryReader.ts',
  'src/utils/gitSubmodules.ts': 'src/features/repository/gitSubmodules.ts',
  'src/utils/github.ts': 'src/features/repository/github.ts',
  'src/utils/repositoryUrl.ts': 'src/features/repository/repositoryUrl.ts',
  // sharing
  'src/molecules/ShareDialog.styles.ts':
    'src/features/sharing/ShareDialog.styles.ts',
  'src/molecules/ShareDialog.tsx': 'src/features/sharing/ShareDialog.tsx',
  'src/molecules/ShareVersionCompatibilityDialog.tsx':
    'src/features/sharing/ShareVersionCompatibilityDialog.tsx',
  'src/utils/share.ts': 'src/features/sharing/share.ts',
  // downloads
  'src/atoms/DownloadRow.tsx': 'src/features/downloads/DownloadRow.tsx',
  'src/molecules/BulkDownloadDialog.styles.ts':
    'src/features/downloads/BulkDownloadDialog.styles.ts',
  'src/molecules/BulkDownloadDialog.tsx':
    'src/features/downloads/BulkDownloadDialog.tsx',
  'src/molecules/Downloads.tsx': 'src/features/downloads/Downloads.tsx',
  'src/utils/zip.ts': 'src/features/downloads/zip.ts',
  'src/workers/bulkExport.ts': 'src/features/downloads/bulkExport.ts',
  // editor
  'src/atoms/InjectionRow.tsx': 'src/features/editor/InjectionRow.tsx',
  'src/molecules/ConflictResolutionDialog.tsx':
    'src/features/editor/ConflictResolutionDialog.tsx',
  'src/molecules/InjectionEditor.tsx':
    'src/features/editor/InjectionEditor.tsx',
  'src/hooks/workspaceActions.ts': 'src/features/editor/workspaceActions.ts',
  'src/molecules/ConfigEditor.tsx': 'src/features/editor/ConfigEditor.tsx',
  'src/molecules/Injections.tsx': 'src/features/editor/Injections.tsx',
  // welcome
  'src/pages/Welcome.styles.ts': 'src/features/welcome/Welcome.styles.ts',
  'src/pages/Welcome.tsx': 'src/features/welcome/Welcome.tsx',
  'src/pages/WelcomeConfigurationCards.tsx':
    'src/features/welcome/WelcomeConfigurationCards.tsx',
  'src/pages/WelcomeRepositoryOption.tsx':
    'src/features/welcome/WelcomeRepositoryOption.tsx',
  // app
  'src/App.tsx': 'src/app/App.tsx',
  'src/Ergogen.styles.ts': 'src/app/Ergogen.styles.ts',
  'src/Ergogen.tsx': 'src/app/Ergogen.tsx',
  'src/ErgogenSettings.tsx': 'src/app/ErgogenSettings.tsx',
  'src/hooks/useAppLifecycle.ts': 'src/app/useAppLifecycle.ts',
  'src/molecules/GithubVersionButton.tsx': 'src/app/GithubVersionButton.tsx',
  'src/molecules/SideNavigation.styles.ts': 'src/app/SideNavigation.styles.ts',
  'src/molecules/SideNavigation.tsx': 'src/app/SideNavigation.tsx',
  'src/organisms/Header.styles.ts': 'src/app/Header.styles.ts',
  'src/organisms/Header.tsx': 'src/app/Header.tsx',
  // app: tests of the whole app, which no single file owns
  'src/analyticsPrivacy.test.tsx': 'src/app/analyticsPrivacy.test.tsx',
  'src/generationLifecycle.test.tsx': 'src/app/generationLifecycle.test.tsx',
  // shared/ui
  'src/atoms/Button.tsx': 'src/shared/ui/Button.tsx',
  'src/atoms/CodebergIcon.tsx': 'src/shared/ui/CodebergIcon.tsx',
  'src/atoms/DevChip.tsx': 'src/shared/ui/DevChip.tsx',
  'src/atoms/DiscordIcon.tsx': 'src/shared/ui/DiscordIcon.tsx',
  'src/atoms/ForgejoIcon.tsx': 'src/shared/ui/ForgejoIcon.tsx',
  'src/atoms/GenOption.tsx': 'src/shared/ui/GenOption.tsx',
  'src/atoms/GithubIcon.tsx': 'src/shared/ui/GithubIcon.tsx',
  'src/atoms/GrowButton.tsx': 'src/shared/ui/GrowButton.tsx',
  'src/atoms/InfoPopover.tsx': 'src/shared/ui/InfoPopover.tsx',
  'src/atoms/Input.tsx': 'src/shared/ui/Input.tsx',
  'src/atoms/LoadingBar.tsx': 'src/shared/ui/LoadingBar.tsx',
  'src/atoms/Logo.tsx': 'src/shared/ui/Logo.tsx',
  'src/atoms/OutlineIconButton.tsx': 'src/shared/ui/OutlineIconButton.tsx',
  'src/atoms/SettingsLayout.tsx': 'src/shared/ui/SettingsLayout.tsx',
  'src/atoms/Title.tsx': 'src/shared/ui/Title.tsx',
  'src/molecules/ResizablePanel.tsx': 'src/shared/ui/ResizablePanel.tsx',
  // shared/theme
  'src/theme/theme.ts': 'src/shared/theme/theme.ts',
  // shared/storage
  'src/storage/browserStorage.ts': 'src/shared/storage/browserStorage.ts',
  'src/storage/keys.ts': 'src/shared/storage/keys.ts',
  // shared/notifications
  'src/notifications/notificationQueue.ts':
    'src/shared/notifications/notificationQueue.ts',
  'src/notifications/notificationStore.ts':
    'src/shared/notifications/notificationStore.ts',
  'src/notifications/useNotifications.ts':
    'src/shared/notifications/useNotifications.ts',
  'src/organisms/Banners.tsx': 'src/shared/notifications/Banners.tsx',
  // shared/panels
  'src/panels/panelStore.ts': 'src/shared/panels/panelStore.ts',
  'src/panels/usePanels.ts': 'src/shared/panels/usePanels.ts',
  // shared/diagnostics
  'src/diagnostics/catalog.ts': 'src/shared/diagnostics/catalog.ts',
  'src/diagnostics/diagnostic.ts': 'src/shared/diagnostics/diagnostic.ts',
  // shared/types
  'src/types/results.ts': 'src/shared/types/results.ts',
  // shared/analytics
  'src/utils/analytics.ts': 'src/shared/analytics/analytics.ts',
  // shared/platform
  'src/utils/platform.ts': 'src/shared/platform/platform.ts',
  // shared/lib
  'src/utils/assetUrl.ts': 'src/shared/lib/assetUrl.ts',
  'src/utils/download.ts': 'src/shared/lib/download.ts',
  'src/utils/engineRequirements.ts': 'src/shared/lib/engineRequirements.ts',
  'src/utils/featureFlags.ts': 'src/shared/lib/featureFlags.ts',
  'src/utils/guiVersion.ts': 'src/shared/lib/guiVersion.ts',
  'src/utils/injections.ts': 'src/shared/lib/injections.ts',
  'src/utils/jlcpcbRules.ts': 'src/shared/lib/jlcpcbRules.ts',
  'src/utils/monaco.ts': 'src/shared/lib/monaco.ts',
  'src/utils/logger.ts': 'src/shared/lib/logger.ts',
  'src/utils/object.ts': 'src/shared/lib/object.ts',
  'src/utils/reportRejection.ts': 'src/shared/lib/reportRejection.ts',
  'src/utils/svgOutline.ts': 'src/shared/lib/svgOutline.ts',
  'src/utils/timers.ts': 'src/shared/lib/timers.ts',
  'src/utils/version.ts': 'src/shared/lib/version.ts',
};
