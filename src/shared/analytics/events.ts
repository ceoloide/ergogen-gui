// Generated from scripts/ga/ga-config.mjs by scripts/ga/generate-event-types.mjs.
// Do not edit it by hand.

/** The parameters that each analytics event can send. */
export interface AnalyticsEventPayloads {
  page_view: {
    page_path?: string | boolean | undefined;
    stored_configs_count?: number | undefined;
  };
  exception: {
    description?: string | boolean | undefined;
    fatal?: string | boolean | undefined;
    error_stack?: string | boolean | undefined;
    error_code?: string | boolean | undefined;
    error_kind?: string | boolean | undefined;
    error_location?: string | boolean | undefined;
  };
  generation_completed: {
    duration_ms?: number | undefined;
    points_count?: number | undefined;
    pcbs_count?: number | undefined;
    cases_count?: number | undefined;
    has_outlines?: string | boolean | undefined;
    stored_configs_count?: number | undefined;
    trigger?: string | boolean | undefined;
  };
  generation_failed: {
    error_code?: string | boolean | undefined;
    error_kind?: string | boolean | undefined;
    stored_configs_count?: number | undefined;
    trigger?: string | boolean | undefined;
  };
  keyboard_generated: {
    total_generation_time_ms?: number | undefined;
    count_outlines?: number | undefined;
    count_raw_outlines?: number | undefined;
    count_pcbs?: number | undefined;
    count_cases?: number | undefined;
    is_reversible?: string | boolean | undefined;
    is_mirrored?: string | boolean | undefined;
    count_zones?: number | undefined;
    matrix_zones?: number | undefined;
    has_matrix?: string | boolean | undefined;
    matrix_col_counts?: string | boolean | undefined;
    matrix_row_counts?: string | boolean | undefined;
    matrix_key_counts?: string | boolean | undefined;
    matrix_keys?: number | undefined;
    keyboard_keys?: number | undefined;
    config_id?: string | boolean | undefined;
    previous_config_id?: string | boolean | undefined;
  };
  autorouting_completed: {
    duration_ms?: number | undefined;
    status?: string | boolean | undefined;
    nets_total?: number | undefined;
    unrouted?: number | undefined;
    stopped_by?: string | boolean | undefined;
  };
  autorouting_failed: {
    reason?: string | boolean | undefined;
  };
  settings_loaded: {
    debug?: string | boolean | undefined;
    autoGen?: string | boolean | undefined;
    autoGen3D?: string | boolean | undefined;
    kicanvasPreview?: string | boolean | undefined;
    stlPreview?: string | boolean | undefined;
    autorouting?: string | boolean | undefined;
  };
  setting_changed: {
    setting_name?: string | boolean | undefined;
    setting_value?: string | boolean | undefined;
    debug?: string | boolean | undefined;
    autoGen?: string | boolean | undefined;
    autoGen3D?: string | boolean | undefined;
    kicanvasPreview?: string | boolean | undefined;
    stlPreview?: string | boolean | undefined;
    autorouting?: string | boolean | undefined;
  };
  shortcut_used: {
    action?: string | boolean | undefined;
  };
  preview_loaded: {
    preview_type?: string | boolean | undefined;
    preview_kind?: string | boolean | undefined;
  };
  config_selected: {
    stored_configs_count?: number | undefined;
  };
  config_created: {
    stored_configs_count?: number | undefined;
  };
  config_duplicated: {
    stored_configs_count?: number | undefined;
  };
  config_deleted: {
    stored_configs_count?: number | undefined;
  };
  config_renamed: {
    stored_configs_count?: number | undefined;
  };
  search_performed: {
    query_length?: number | undefined;
  };
  example_loaded: {
    example_name?: string | boolean | undefined;
    is_empty?: string | boolean | undefined;
  };
  saved_config_loaded: {
    stored_configs_count?: number | undefined;
  };
  repo_loaded: {
    provider?: string | boolean | undefined;
  };
  local_file_loaded: {
    file_type?: string | boolean | undefined;
    file_size?: number | undefined;
  };
  injection_created: {
    injection_type?: string | boolean | undefined;
  };
  injection_uploaded: {
    injection_type?: string | boolean | undefined;
    source?: string | boolean | undefined;
    file_count?: number | undefined;
  };
  injection_editor_opened: {
    injection_type?: string | boolean | undefined;
  };
  injection_deleted: {
    injection_type?: string | boolean | undefined;
  };
  conflict_encountered: {
    conflict_count?: number | undefined;
  };
  conflict_resolved: {
    strategy?: string | boolean | undefined;
    apply_to_all?: string | boolean | undefined;
    remaining_count?: number | undefined;
  };
  conflict_cancelled: {
    remaining_count?: number | undefined;
  };
  share_button_clicked: {
    has_injections?: string | boolean | undefined;
    injections_count?: number | undefined;
    source?: string | boolean | undefined;
  };
  share_link_copied: {
    has_injections?: string | boolean | undefined;
    injections_count?: number | undefined;
    source?: string | boolean | undefined;
  };
  shared_config_accepted: {
    has_injections?: string | boolean | undefined;
    injections_count?: number | undefined;
  };
  shared_config_declined: {
    has_injections?: string | boolean | undefined;
    injections_count?: number | undefined;
  };
  download_button_clicked: {
    download_type?: string | boolean | undefined;
    source?: string | boolean | undefined;
  };
  archive_single_downloaded: {
    has_injections?: string | boolean | undefined;
    injections_count?: number | undefined;
    stored_configs_count?: number | undefined;
    source?: string | boolean | undefined;
  };
  bulk_download_dialog_opened: {
    stored_configs_count?: number | undefined;
  };
  bulk_download_started: {
    selected_configs_count?: number | undefined;
    only_configs?: string | boolean | undefined;
  };
  bulk_download_completed: {
    selected_configs_count?: number | undefined;
    only_configs?: string | boolean | undefined;
  };
  bulk_download_partial: {
    selected_configs_count?: number | undefined;
    failed_configs_count?: number | undefined;
    only_configs?: string | boolean | undefined;
  };
  bulk_download_failed: {
    selected_configs_count?: number | undefined;
    failed_configs_count?: number | undefined;
    only_configs?: string | boolean | undefined;
    failure_reason?: string | boolean | undefined;
    error_code?: string | boolean | undefined;
  };
  bulk_download_cancelled: {
    selected_configs_count?: number | undefined;
    completed_configs_count?: number | undefined;
    only_configs?: string | boolean | undefined;
  };
  pwa_install_click: Record<string, never>;
  pwa_install_accepted: Record<string, never>;
  pwa_install_dismissed: Record<string, never>;
}

export type AnalyticsEventName = keyof AnalyticsEventPayloads;
