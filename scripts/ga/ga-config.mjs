/**
 * Declared GA4 configuration for Ergogen Web UI.
 *
 * This is the single source of truth for what the GA4 property must register
 * so the events sent by `src/shared/analytics/analytics.ts` show up in reports.
 * Run `pnpm ga:setup` to apply it and `pnpm ga:teardown` to remove it (see
 * DEVELOPMENT.md, "Google Analytics property setup").
 *
 * When the app starts sending a new event parameter, add it here. When it
 * stops sending one, move it to `retired` rather than deleting the line, so
 * setup can warn about (or prune) the stale registration.
 *
 * `events` is also the source of `src/shared/analytics/events.ts`. After you
 * change it, run `node scripts/ga/generate-event-types.mjs`.
 */
export const gaConfig = {
  /**
   * Every event the app sends, with the parameters its call sites pass.
   * Setup does not read this list, because GA4 needs no registration for an
   * event name. The parameters that trackEvent() attaches to every event are
   * left out.
   */
  events: {
    page_view: ['page_path', 'stored_configs_count'],
    exception: [
      'description',
      'fatal',
      'error_stack',
      'error_code',
      'error_kind',
      'error_location',
    ],
    generation_completed: [
      'duration_ms',
      'points_count',
      'pcbs_count',
      'cases_count',
      'has_outlines',
      'stored_configs_count',
      'trigger',
    ],
    generation_failed: [
      'error_code',
      'error_kind',
      'stored_configs_count',
      'trigger',
    ],
    keyboard_generated: [
      'total_generation_time_ms',
      'count_outlines',
      'count_raw_outlines',
      'count_pcbs',
      'count_cases',
      'is_reversible',
      'is_mirrored',
      'count_zones',
      'matrix_zones',
      'has_matrix',
      'matrix_col_counts',
      'matrix_row_counts',
      'matrix_key_counts',
      'matrix_keys',
      'keyboard_keys',
      'config_id',
      'previous_config_id',
    ],
    autorouting_completed: [
      'duration_ms',
      'status',
      'nets_total',
      'unrouted',
      'stopped_by',
    ],
    autorouting_failed: ['reason'],
    settings_loaded: [
      'debug',
      'autoGen',
      'autoGen3D',
      'kicanvasPreview',
      'stlPreview',
      'autorouting',
    ],
    setting_changed: [
      'setting_name',
      'setting_value',
      'debug',
      'autoGen',
      'autoGen3D',
      'kicanvasPreview',
      'stlPreview',
      'autorouting',
    ],
    shortcut_used: ['action'],
    preview_loaded: ['preview_type', 'preview_kind'],
    config_selected: ['stored_configs_count'],
    config_created: ['stored_configs_count'],
    config_duplicated: ['stored_configs_count'],
    config_deleted: ['stored_configs_count'],
    config_renamed: ['stored_configs_count'],
    search_performed: ['query_length'],
    example_loaded: ['example_name', 'is_empty'],
    saved_config_loaded: ['stored_configs_count'],
    repo_loaded: ['provider'],
    local_file_loaded: ['file_type', 'file_size'],
    injection_created: ['injection_type'],
    injection_uploaded: ['injection_type', 'source', 'file_count'],
    injection_editor_opened: ['injection_type'],
    injection_deleted: ['injection_type'],
    conflict_encountered: ['conflict_count'],
    conflict_resolved: ['strategy', 'apply_to_all', 'remaining_count'],
    conflict_cancelled: ['remaining_count'],
    share_button_clicked: ['has_injections', 'injections_count', 'source'],
    share_link_copied: ['has_injections', 'injections_count', 'source'],
    shared_config_accepted: ['has_injections', 'injections_count'],
    shared_config_declined: ['has_injections', 'injections_count'],
    download_button_clicked: ['download_type', 'source'],
    archive_single_downloaded: [
      'has_injections',
      'injections_count',
      'stored_configs_count',
      'source',
    ],
    bulk_download_dialog_opened: ['stored_configs_count'],
    bulk_download_started: ['selected_configs_count', 'only_configs'],
    bulk_download_completed: ['selected_configs_count', 'only_configs'],
    bulk_download_partial: [
      'selected_configs_count',
      'failed_configs_count',
      'only_configs',
    ],
    bulk_download_failed: [
      'selected_configs_count',
      'failed_configs_count',
      'only_configs',
      'failure_reason',
      'error_code',
    ],
    bulk_download_cancelled: [
      'selected_configs_count',
      'completed_configs_count',
      'only_configs',
    ],
    pwa_install_click: [],
    pwa_install_accepted: [],
    pwa_install_dismissed: [],
  },

  /** Event-scoped custom dimensions (text values). */
  customDimensions: [
    // Attached to every event by trackEvent()
    { parameterName: 'gui_version', displayName: 'GUI Version' },
    { parameterName: 'ergogen_version', displayName: 'Ergogen Version' },
    { parameterName: 'is_pwa', displayName: 'Is PWA Standalone' },

    // Generation
    { parameterName: 'trigger', displayName: 'Generation Trigger' },
    { parameterName: 'has_outlines', displayName: 'Has Outlines' },

    // keyboard_generated (src/features/generation/configAnalyzer.ts)
    { parameterName: 'config_id', displayName: 'Config ID' },
    { parameterName: 'previous_config_id', displayName: 'Previous Config ID' },
    { parameterName: 'is_reversible', displayName: 'Is Reversible' },
    { parameterName: 'is_mirrored', displayName: 'Is Mirrored' },
    { parameterName: 'has_matrix', displayName: 'Has Matrix' },
    { parameterName: 'matrix_col_counts', displayName: 'Matrix Col Counts' },
    { parameterName: 'matrix_row_counts', displayName: 'Matrix Row Counts' },
    { parameterName: 'matrix_key_counts', displayName: 'Matrix Key Counts' },

    // Exceptions (trackError)
    { parameterName: 'description', displayName: 'Exception Description' },
    { parameterName: 'fatal', displayName: 'Exception Fatal' },
    { parameterName: 'error_stack', displayName: 'Error Stack' },
    { parameterName: 'error_code', displayName: 'Error Code' },
    { parameterName: 'error_kind', displayName: 'Error Kind' },
    { parameterName: 'error_location', displayName: 'Error Location' },

    // Settings (settings_loaded, setting_changed)
    { parameterName: 'setting_name', displayName: 'Setting Name' },
    { parameterName: 'setting_value', displayName: 'Setting Value' },
    { parameterName: 'debug', displayName: 'Setting Debug' },
    { parameterName: 'autoGen', displayName: 'Setting Auto Generate' },
    { parameterName: 'autoGen3D', displayName: 'Setting Auto Generate 3D' },
    {
      parameterName: 'kicanvasPreview',
      displayName: 'Setting KiCanvas Preview',
    },
    { parameterName: 'stlPreview', displayName: 'Setting STL Preview' },
    { parameterName: 'autorouting', displayName: 'Setting Autorouting' },

    // Loading, sharing and downloading
    { parameterName: 'source', displayName: 'Event Source' },
    { parameterName: 'file_type', displayName: 'File Type' },
    { parameterName: 'provider', displayName: 'Git Provider' },
    { parameterName: 'example_name', displayName: 'Example Name' },
    { parameterName: 'is_empty', displayName: 'Is Empty Config' },
    { parameterName: 'has_injections', displayName: 'Has Injections' },
    { parameterName: 'injection_type', displayName: 'Injection Type' },
    { parameterName: 'download_type', displayName: 'Download Type' },
    { parameterName: 'only_configs', displayName: 'Only Configs' },
    { parameterName: 'failure_reason', displayName: 'Failure Reason' },
    { parameterName: 'preview_type', displayName: 'Preview Type' },
    { parameterName: 'preview_kind', displayName: 'Preview Kind' },
    { parameterName: 'strategy', displayName: 'Conflict Strategy' },
    { parameterName: 'apply_to_all', displayName: 'Apply To All' },
    { parameterName: 'action', displayName: 'Action Name' },

    // Autorouting (autorouting_completed, autorouting_failed)
    { parameterName: 'status', displayName: 'Autorouting Status' },
    { parameterName: 'stopped_by', displayName: 'Autorouting Stopped By' },
    { parameterName: 'reason', displayName: 'Autorouting Failure Reason' },
  ],

  /** Event-scoped custom metrics (numeric values). */
  customMetrics: [
    {
      parameterName: 'duration_ms',
      displayName: 'Generation Duration MS',
      measurementUnit: 'MILLISECONDS',
    },
    {
      parameterName: 'total_generation_time_ms',
      displayName: 'Total Gen Time MS',
      measurementUnit: 'MILLISECONDS',
    },
    {
      parameterName: 'points_count',
      displayName: 'Points Count',
      measurementUnit: 'STANDARD',
    },
    {
      parameterName: 'pcbs_count',
      displayName: 'PCBs Count',
      measurementUnit: 'STANDARD',
    },
    {
      parameterName: 'cases_count',
      displayName: 'Cases Count',
      measurementUnit: 'STANDARD',
    },
    {
      parameterName: 'stored_configs_count',
      displayName: 'Stored Configs Count',
      measurementUnit: 'STANDARD',
    },
    {
      parameterName: 'count_outlines',
      displayName: 'Exported Outlines Count',
      measurementUnit: 'STANDARD',
    },
    {
      parameterName: 'count_raw_outlines',
      displayName: 'Raw Outlines Count',
      measurementUnit: 'STANDARD',
    },
    {
      parameterName: 'count_pcbs',
      displayName: 'Config PCBs Count',
      measurementUnit: 'STANDARD',
    },
    {
      parameterName: 'count_cases',
      displayName: 'Config Cases Count',
      measurementUnit: 'STANDARD',
    },
    {
      parameterName: 'count_zones',
      displayName: 'Zones Count',
      measurementUnit: 'STANDARD',
    },
    {
      parameterName: 'matrix_zones',
      displayName: 'Matrix Zones Count',
      measurementUnit: 'STANDARD',
    },
    {
      parameterName: 'matrix_keys',
      displayName: 'Matrix Keys Count',
      measurementUnit: 'STANDARD',
    },
    {
      parameterName: 'keyboard_keys',
      displayName: 'Keyboard Keys Count',
      measurementUnit: 'STANDARD',
    },
    {
      parameterName: 'selected_configs_count',
      displayName: 'Selected Configs Count',
      measurementUnit: 'STANDARD',
    },
    {
      parameterName: 'completed_configs_count',
      displayName: 'Completed Configs Count',
      measurementUnit: 'STANDARD',
    },
    {
      parameterName: 'failed_configs_count',
      displayName: 'Failed Configs Count',
      measurementUnit: 'STANDARD',
    },
    {
      parameterName: 'injections_count',
      displayName: 'Injections Count',
      measurementUnit: 'STANDARD',
    },
    {
      parameterName: 'file_count',
      displayName: 'Uploaded File Count',
      measurementUnit: 'STANDARD',
    },
    {
      parameterName: 'file_size',
      displayName: 'File Size Bytes',
      measurementUnit: 'STANDARD',
    },
    {
      parameterName: 'query_length',
      displayName: 'Search Query Length',
      measurementUnit: 'STANDARD',
    },
    {
      parameterName: 'conflict_count',
      displayName: 'Conflict Count',
      measurementUnit: 'STANDARD',
    },
    {
      parameterName: 'remaining_count',
      displayName: 'Remaining Conflict Count',
      measurementUnit: 'STANDARD',
    },
    {
      parameterName: 'nets_total',
      displayName: 'Autorouting Nets Total',
      measurementUnit: 'STANDARD',
    },
    {
      parameterName: 'unrouted',
      displayName: 'Autorouting Unrouted Connections',
      measurementUnit: 'STANDARD',
    },
  ],

  /**
   * Events counted as key events (conversions): results, not clicks.
   * GA's built-in `purchase` key event is left alone.
   */
  keyEvents: [
    'keyboard_generated',
    'archive_single_downloaded',
    'download_button_clicked',
    'share_link_copied',
    'bulk_download_completed',
  ],

  /**
   * Registrations the app no longer sends. Setup warns while they are still
   * registered and archives or deletes them with --prune-retired. Archiving
   * removes a dimension or metric from reports, including its history.
   */
  retired: {
    customDimensions: [
      'matrix_zone_names',
      'matrix_col_names',
      'matrix_row_names',
      'sendUsageMetrics',
      'event_category',
      'preview_key',
      'error_message',
    ],
    customMetrics: [],
    keyEvents: ['share_button_clicked', 'bulk_download_started'],
  },

  /**
   * Web stream Enhanced Measurement. History-based page views stay off
   * because App.tsx sends its own page_view on every route change.
   */
  enhancedMeasurement: {
    streamEnabled: true,
    pageChangesEnabled: false,
    scrollsEnabled: true,
    outboundClicksEnabled: true,
    siteSearchEnabled: true,
    videoEngagementEnabled: true,
    fileDownloadsEnabled: true,
    formInteractionsEnabled: true,
  },

  /** Property data retention. */
  dataRetention: {
    eventDataRetention: 'FOURTEEN_MONTHS',
    resetUserDataOnNewActivity: true,
  },
};
