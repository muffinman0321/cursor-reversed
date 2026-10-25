var Z2t = (0, u.QT)(a.proto3, Y2t, "ButtonType", [[0, "UNSPECIFIED"], [1, "LEADING"], [2, "PRIMARY"], [3, "SECONDARY"]], 1),
      t5t = (0, u.QT)(a.proto3, Y2t, "DisplayMode", [[0, "UNSPECIFIED"], [1, "TOAST"], [2, "MODAL"]], 1),
      r5t = (0, u.QT)(a.proto3, Y2t, "ClientUpdateLevel", [[0, "UNSPECIFIED"], [1, "NONE"], [2, "RECOMMENDED"], [3, "REQUIRED"]], 1),
      e5t = (a.proto3, (0, u.QT)(a.proto3, Y2t, "ClientSurface", [[0, "UNSPECIFIED"], [1, "EDITOR"], [2, "GLASS"]], 1)),
      n5t = (a.proto3, a.proto3, a.proto3, (0, u.QT)(a.proto3, Y2t, "Http2Config", [[0, "UNSPECIFIED"], [1, "FORCE_ALL_DISABLED"], [2, "FORCE_ALL_ENABLED"], [3, "FORCE_BIDI_DISABLED"], [4, "FORCE_BIDI_ENABLED"]], 1)),
      s5t = (0, u.QT)(a.proto3, Y2t, "RetrievalKeepAliveConfig", [[0, "UNSPECIFIED"], [1, "FORCE_DISABLED"], [2, "FORCE_ENABLED"]], 1),
      i5t = (0, u.QT)(a.proto3, Y2t, "BugbotPlanType", [[0, "UNSPECIFIED"], [1, "TEAM"], [2, "USER"]], 1),
      o5t = (0, u.QT)(a.proto3, Y2t, "NewRepoFlowProbeInterpreter", [[0, "UNSPECIFIED"], [1, "VERCEL_PROJECT_LINK_MATCH"], [2, "JSON_PATH_EQUALS"], [3, "BOOLEAN_FIELD"]], 1),
      a5t = (0, u.QT)(a.proto3, Y2t, "NewRepoFlowFact", [[0, "UNSPECIFIED"], [1, "STARTED_AS_NEW_PROJECT"], [2, "REPO_IS_STANDARD_ORIGIN"], [3, "IS_SUBAGENT_CONVERSATION"], [4, "PLUGIN_INSTALLED"], [5, "PROBE_RESULT"], [6, "STEP_LATCHED"], [7, "SERVER_FACT"], [8, "PROBE_LINKED_WITH_LATCH_FALLBACK"], [9, "MCP_NEEDS_AUTH"]], 1),
      u5t = (0, u.QT)(a.proto3, Y2t, "NewRepoFlowStepPresentation", [[0, "UNSPECIFIED"], [1, "PILL"], [2, "PLUGIN_NUDGE"], [3, "BLOCKING_TRAY"]], 1),
      c5t = (0, u.QT)(a.proto3, Y2t, "NewRepoFlowPluginAuthTarget", [[0, "UNSPECIFIED"], [1, "CLOUD"], [2, "LOCAL"]], 1),
      l5t = (0, u.QT)(a.proto3, Y2t, "InferenceProviderWarningTrigger", [[0, "UNSPECIFIED"], [1, "ON_SELECT"], [2, "ON_ERROR"]], 1);
    class m5t extends X2t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new m5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new m5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new m5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(m5t, t, r);
      }
      static $() {
        return ["ModalDisplayConfig|1 background_gradient 9?|2 description 9?|3 background_gradient_light 9?|4 background_gradient_dark 9?"];
      }
    }
    class d5t extends X2t {
      constructor(t) {
        super(), this.id = "", this.buttons = [], this.displayMode = t5t.UNSPECIFIED, this.targetSurfaces = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new d5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new d5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new d5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(d5t, t, r);
      }
      static $() {
        return ["InAppAd|1 id 9|2 header #0|3 content #1|4 buttons #2*|5 force_dark_close_button 8?|6 display_mode #3|7 analytics_variant 9?|8 modal_display_config #4?|9 target_surfaces #5*", f5t, p5t, g5t, t5t, m5t, e5t];
      }
    }
    class f5t extends X2t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new f5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new f5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new f5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(f5t, t, r);
      }
      static $() {
        return ["AdHeader|1 banner_url 9?|2 banner_url_light 9?|3 banner_url_dark 9?"];
      }
    }
    class p5t extends X2t {
      constructor(t) {
        super(), this.title = "", this.sections = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new p5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new p5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new p5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(p5t, t, r);
      }
      static $() {
        return ["AdContent|1 tag 9?|2 title 9|3 sections #0*|4 center_title 8?", h5t];
      }
    }
    class h5t extends X2t {
      constructor(t) {
        super(), this.iconSvg = "", this.title = "", this.description = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new h5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new h5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new h5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(h5t, t, r);
      }
      static $() {
        return ["AdSection|1 icon_svg 9|2 title 9|3 description 9|4 is_beta 8?"];
      }
    }
    class g5t extends X2t {
      constructor(t) {
        super(), this.text = "", this.buttonType = Z2t.UNSPECIFIED, this.action = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new g5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new g5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new g5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(g5t, t, r);
      }
      static $() {
        return ["AdButton|1 text 9|2 button_type #0|3 external_url 9 action|4 command_id 9 action|5 client_action #1 action", Z2t, Cu];
      }
    }
    class _5t extends X2t {
      constructor(t) {
        super(), this.updateLevel = r5t.UNSPECIFIED, this.currentClientVersion = "", this.minSupportedClientVersion = "", this.minAllowedClientVersion = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_5t, t, r);
      }
      static $() {
        return ["ClientVersionStatus|1 update_level #0|2 current_client_version 9|3 min_supported_client_version 9|4 min_allowed_client_version 9|5 message 9?", r5t];
      }
    }
    class y5t extends X2t {
      constructor(t) {
        super(), this.maxConcurrentUploads = 0, this.absoluteMaxNumberFiles = 0, this.maxFileRetries = 0, this.syncConcurrency = 0, this.autoIndexingMaxNumFiles = 0, this.indexingPeriodSeconds = 0, this.repo42AuthToken = "", this.copyStatusCheckPeriodSeconds = 0, this.copyTimeoutSeconds = 0, this.maxBatchBytes = 0, this.maxBatchNumRequests = 0, this.maxSyncMerkleBatchSize = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new y5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new y5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new y5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(y5t, t, r);
      }
      static $() {
        return ["IndexingConfig|1 max_concurrent_uploads 5|2 absolute_max_number_files 5|3 max_file_retries 5|4 sync_concurrency 5|5 auto_indexing_max_num_files 5|6 indexing_period_seconds 5|7 repo42_auth_token 9|8 incremental 8?|9 default_user_path_encryption_key 9?|10 default_team_path_encryption_key 9?|11 multi_root_indexing_enabled 8?|12 copy_status_check_period_seconds 1|13 copy_timeout_seconds 5|14 max_batch_bytes 5|15 max_batch_num_requests 5|16 max_sync_merkle_batch_size 5"];
      }
    }
    class w5t extends X2t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new w5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new w5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new w5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(w5t, t, r);
      }
      static $() {
        return ["GitIndexingConfig|1 enabled 8?|2 max_pr_count 5?|3 max_pr_size 5?|4 pr_embedding_context 5?|5 js_concurrency 5?|6 js_chunk_size 5?|7 cpu_concurrency 5?|8 indexing_period_seconds 5?|9 max_attempts_per_pr 5?|10 allow_index_copy_from_server 8?"];
      }
    }
    class J5t extends X2t {
      constructor(t) {
        super(), this.globalSampleRate = 0, this.tracesSampleRate = 0, this.loggerSampleRate = 0, this.minidumpSampleRate = 0, this.errorRateLimit = 0, this.performanceUnitRateLimit = 0, this.profilesSampleRate = 0, this.jsonStringifySampleRate = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new J5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new J5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new J5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(J5t, t, r);
      }
      static $() {
        return ["ClientTracingConfig|1 global_sample_rate 1|2 traces_sample_rate 1|3 logger_sample_rate 1|4 minidump_sample_rate 1|5 error_rate_limit 1|6 performance_unit_rate_limit 1|7 profiles_sample_rate 1|8 json_stringify_sample_rate 1"];
      }
    }
    class S5t extends X2t {
      constructor(t) {
        super(), this.disableUnification = !1, this.fullContextTokenLimit = 0, this.disableYoloMode = !1, this.maxRuleLength = 0, this.maxMcpTools = 0, this.warnMcpTools = 0, this.summarizationMessage = "", this.numFilesForMemoryGeneration = 0, this.memoryDefaultEnabled = !1, this.numSummarizationsBeforeWarningShown = 0, this.cursorRulesReadFileFixEnabled = !1, this.dontSendCtrlCBeforeCommand = !1, this.clientStatsigPollIntervalMs = 0, this.disableStatsig = !1, this.listDirV2PredefinedIgnoreGlobs = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new S5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new S5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new S5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(S5t, t, r);
      }
      static $() {
        return ["ChatConfig|1 disable_unification 8|2 full_context_token_limit 5|3 disable_yolo_mode 8|4 max_rule_length 5|5 max_mcp_tools 5|6 warn_mcp_tools 5|7 summarization_message 9|8 num_files_for_memory_generation 5|9 memory_default_enabled 8|10 num_summarizations_before_warning_shown 5|11 cursor_rules_read_file_fix_enabled 8|12 dont_send_ctrl_c_before_command 8|13 client_statsig_poll_interval_ms 5|14 disable_statsig 8|15 list_dir_v2_predefined_ignore_globs 9*"];
      }
    }
    class B5t extends X2t {
      constructor(t) {
        super(), this.enabledInPrivacyMode = !1, this.enabledInNonPrivacyMode = !1, this.excludedAgentHostModuleTagKeys = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new B5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new B5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new B5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(B5t, t, r);
      }
      static $() {
        return ["MetricsConfig|2 enabled_in_privacy_mode 8|3 enabled_in_non_privacy_mode 8|4 excluded_agent_host_module_tag_keys 9*"];
      }
    }
    class q5t extends X2t {
      constructor(t) {
        super(), this.enableBackgroundAgent = !1, this.showBackgroundAgentInBetaSettings = !1, this.showBackgroundAgentHistoryAction = !1, this.useModalExperience = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new q5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new q5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new q5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(q5t, t, r);
      }
      static $() {
        return ["BackgroundComposerConfig|1 enable_background_agent 8|2 show_background_agent_in_beta_settings 8|3 window_in_window_preload_count 5?|4 window_in_window_ping_interval_ms 1?|5 show_background_agent_disclaimer 8?|6 show_background_agent_slack_ad 8?|7 show_background_agent_history_action 8|8 max_window_in_windows 5?|9 use_modal_experience 8|10 max_multi_repo_environment_repos 5?"];
      }
    }
    class b5t extends X2t {
      constructor(t) {
        super(), this.enabled = !1, this.enabledFallback = !1, this.enabledGitGraph = !1, this.enabledSemSearch = !1, this.enabledV2 = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new b5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new b5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new b5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(b5t, t, r);
      }
      static $() {
        return ["AutoContextConfig|1 enabled 8|2 enabled_fallback 8|3 enabled_git_graph 8|4 enabled_sem_search 8|5 enabled_v2 8"];
      }
    }
    class v5t extends X2t {
      constructor(t) {
        super(), this.enabled = !1, this.showStatusEntry = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new v5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new v5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new v5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(v5t, t, r);
      }
      static $() {
        return ["MemoryMonitorConfig|1 enabled 8|2 show_status_entry 8|3 base_threshold_mb 5?|4 critical_offset_mb 5?|5 process_memory_interval_sec 5?"];
      }
    }
    class k5t extends X2t {
      constructor(t) {
        super(), this.releaseTrack = "", this.mode = P5t.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new k5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new k5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new k5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(k5t, t, r);
      }
      static $() {
        return ["UpdateConfig|1 release_track 9|2 mode #0|3 applied_at 5?", P5t];
      }
    }
    var P5t = (0, u.QT)(a.proto3, Y2t, "UpdateConfig.UpdateMode", [[0, "UNSPECIFIED"], [1, "ONE_TIME"]], 1);
    class I5t extends X2t {
      constructor(t) {
        super(), this.enabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new I5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new I5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new I5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(I5t, t, r);
      }
      static $() {
        return ["PerformanceEventsConfig|1 enabled 8|2 buffer_size 5?|3 flush_interval_ms 5?"];
      }
    }
    class T5t extends X2t {
      constructor(t) {
        super(), this.profilingEnabled = !1, this.metricsEnabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new T5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new T5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new T5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(T5t, t, r);
      }
      static $() {
        return ["InteractionConfig|1 profiling_enabled 8|2 metrics_enabled 8|3 profiling_interval_sec 5?|4 metrics_interval_sec 5?|5 profiling_max_buffer_size 5?|6 profiling_interaction_duration_threshold_ms 5?|7 profiling_sample_interval_ms 5?|8 metrics_min_interactions_for_loaf 5?|9 metrics_min_foreground_time_ms 5?|10 metrics_combined_inp_drop_highest_count 5?|11 metrics_click_inp_drop_highest_count 5?|12 metrics_keypress_inp_drop_highest_count 5?|13 metrics_startup_threshold_sec 5?|14 analytics_summary_every_n_windows 5?|15 ext_host_lag_summary_interval_sec 5?"];
      }
    }
    class x5t extends X2t {
      constructor(t) {
        super(), this.enabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new x5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new x5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new x5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(x5t, t, r);
      }
      static $() {
        return ["AgentTelemetryConfig|1 enabled 8"];
      }
    }
    class E5t extends X2t {
      constructor(t) {
        super(), this.enabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new E5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new E5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new E5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(E5t, t, r);
      }
      static $() {
        return ["TraceConfig|1 enabled 8|2 buffer_size 5?|3 flush_interval_ms 5?|4 sample_rate 1?|5 internal_sample_rate 1?|6 internal_ext_host_sample_rate 1?"];
      }
    }
    class R5t extends X2t {
      constructor(t) {
        super(), this.id = "", this.modelSetting = "", this.targetModel = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new R5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new R5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new R5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(R5t, t, r);
      }
      static $() {
        return ["ModelMigration|1 id 9|2 model_setting 9|3 target_model 9|4 previous_model 9?|5 migrate_mode_models 8?|6 remove_previous_model 8?|7 max_mode 8?|8 migrate_old_composers_and_current_composer 8?"];
      }
    }
    class C5t extends X2t {
      constructor(t) {
        super(), this.maxTotalBytes = 0, this.maxNumFiles = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new C5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new C5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new C5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(C5t, t, r);
      }
      static $() {
        return ["FolderSizeLimit|1 max_total_bytes 5|2 max_num_files 5"];
      }
    }
    class U5t extends X2t {
      constructor(t) {
        super(), this.compositeShellCommands = [], this.safeShellCommands = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new U5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new U5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new U5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(U5t, t, r);
      }
      static $() {
        return ["RunTerminalServerConfig|1 composite_shell_commands 9*|2 safe_shell_commands 9*"];
      }
    }
    class A5t extends X2t {
      constructor(t) {
        super(), this.allowedActionIds = [], this.deniedActionIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new A5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new A5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new A5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(A5t, t, r);
      }
      static $() {
        return ["AgentLayoutPolicy|1 allowed_action_ids 9*|2 denied_action_ids 9*"];
      }
    }
    class O5t extends X2t {
      constructor(t) {
        super(), this.message = "", this.enabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new O5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new O5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new O5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(O5t, t, r);
      }
      static $() {
        return ["TerminalTipConfig|1 message 9|2 enabled 8"];
      }
    }
    class N5t extends X2t {
      constructor(t) {
        super(), this.marketplacePluginNames = [], this.agenticOnboardingEnabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new N5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new N5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new N5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(N5t, t, r);
      }
      static $() {
        return ["OnboardingConfig|1 marketplace_plugin_names 9*|2 agentic_onboarding_enabled 8"];
      }
    }
    class M5t extends X2t {
      constructor(t) {
        super(), this.bugbotPlanEnabled = !1, this.bugbotPlanType = i5t.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new M5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new M5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new M5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(M5t, t, r);
      }
      static $() {
        return ["BugbotConfig|1 bugbot_plan_enabled 8|2 bugbot_plan_type #0", i5t];
      }
    }
    class $5t extends X2t {
      constructor(t) {
        super(), this.enabled = !1, this.resetToken = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($5t, t, r);
      }
      static $() {
        return ["CodebaseTelemetryConfig|1 enabled 8|2 reset_token 9"];
      }
    }
    class D5t extends X2t {
      constructor(t) {
        super(), this.id = "", this.mcpServerNameMatch = "", this.toolName = "", this.argsJson = "", this.interpreter = o5t.UNSPECIFIED, this.interpreterParam = "", this.interpreterExpectedValue = "", this.backendMethod = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new D5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new D5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new D5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(D5t, t, r);
      }
      static $() {
        return ["NewRepoFlowProbe|1 id 9|2 mcp_server_name_match 9|3 tool_name 9|4 args_json 9|5 interpreter #0|6 interpreter_param 9|7 interpreter_expected_value 9|8 backend_method 9", o5t];
      }
    }
    class F5t extends X2t {
      constructor(t) {
        super(), this.fact = a5t.UNSPECIFIED, this.param = "", this.expectedValue = "", this.negate = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new F5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new F5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new F5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(F5t, t, r);
      }
      static $() {
        return ["NewRepoFlowCondition|1 fact #0|2 param 9|3 expected_value 9|4 negate 8", a5t];
      }
    }
    class L5t extends X2t {
      constructor(t) {
        super(), this.pluginName = "", this.authTarget = c5t.UNSPECIFIED, this.redirectMetadata = {}, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new L5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new L5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new L5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(L5t, t, r);
      }
      static $() {
        return ["NewRepoFlowInstallPluginAction|1 plugin_name 9|2 auth_target #0|3 redirect_metadata 9,9", c5t];
      }
    }
    class G5t extends X2t {
      constructor(t) {
        super(), this.slashCommand = "", this.promptBody = "", this.compactTitle = "", this.latchKey = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new G5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new G5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new G5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(G5t, t, r);
      }
      static $() {
        return ["NewRepoFlowSubmitFollowupAction|1 slash_command 9|2 prompt_body 9|3 compact_title 9|4 latch_key 9"];
      }
    }
    class z5t extends X2t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new z5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new z5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new z5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(z5t, t, r);
      }
      static $() {
        return ["NewRepoFlowDismissAction"];
      }
    }
    class K5t extends X2t {
      constructor(t) {
        super(), this.serverNameMatch = "", this.postAuthReturnPathTemplate = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new K5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new K5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new K5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(K5t, t, r);
      }
      static $() {
        return ["NewRepoFlowMcpAuthenticateAction|1 server_name_match 9|2 post_auth_return_path_template 9"];
      }
    }
    class j5t extends X2t {
      constructor(t) {
        super(), this.label = "", this.buttonType = Z2t.UNSPECIFIED, this.action = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new j5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new j5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new j5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(j5t, t, r);
      }
      static $() {
        return ["NewRepoFlowStepButton|1 label 9|2 button_type #0|3 external_url 9 action|4 install_plugin #1 action|5 submit_followup #2 action|6 client_action #3 action|7 dismiss #4 action|8 mcp_authenticate #5 action", Z2t, L5t, G5t, Cu, z5t, K5t];
      }
    }
    class V5t extends X2t {
      constructor(t) {
        super(), this.id = "", this.presentation = u5t.UNSPECIFIED, this.title = "", this.bodyMarkdown = "", this.pillLabel = "", this.buttons = [], this.visibleWhen = [], this.dismissible = !1, this.brandPluginName = "", this.disabledWhen = [], this.disabledReason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new V5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new V5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new V5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(V5t, t, r);
      }
      static $() {
        return ["NewRepoFlowStep|1 id 9|2 presentation #0|3 title 9|4 body_markdown 9|5 pill_label 9|6 buttons #1*|7 visible_when #2*|8 dismissible 8|9 brand_plugin_name 9|10 disabled_when #2*|11 disabled_reason 9", u5t, j5t, F5t];
      }
    }
    class H5t extends X2t {
      constructor(t) {
        super(), this.configVersion = "", this.probes = [], this.steps = [], this.serverFacts = {}, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new H5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new H5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new H5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(H5t, t, r);
      }
      static $() {
        return ["NewRepoFlowConfig|1 config_version 9|2 probes #0*|3 steps #1*|4 server_facts 9,9", D5t, V5t];
      }
    }
    class W5t extends X2t {
      constructor(t) {
        super(), this.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers = !1, this.configVersion = "", this.http2Config = n5t.UNSPECIFIED, this.modelMigrations = [], this.useNlbForNal = !1, this.inferenceProviderWarnings = [], this.retrievalKeepAliveConfig = s5t.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new W5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new W5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new W5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(W5t, t, r);
      }
      static $() {
        return ["GetServerConfigResponse|1 bug_config_response #0|2 is_dev_do_not_use_for_secret_things_because_can_be_spoofed_by_users 8|3 indexing_config #1|4 client_tracing_config #2|5 chat_config #3|6 config_version 9|7 http2_config #4|8 profiling_config #5|9 metrics_config #6|10 background_composer_config #7|11 auto_context_config #8|12 model_migrations #9*|13 memory_monitor_config #10|14 folder_size_limit #11|20 online_metrics_config #12|15 git_indexing_config #13|16 performance_events_config #14|17 current_in_app_ad #15?|18 trace_config #16|19 run_terminal_server_config #17?|21 interaction_config #18|22 agent_telemetry_config #19|23 client_version_status #20?|24 update_config #21?|25 agent_layout_policy #22?|26 use_nlb_for_nal 8|27 agent_url_config #23|28 cli_sandbox_default_enabled 8?|30 terminal_tip_config #24?|31 model_picker_nudge 9?|32 inference_provider_warnings #25*|33 onboarding_config #26?|34 bugbot_config #27?|35 codebase_telemetry_config #28?|36 retrieval_keep_alive_config #29|37 google_workspace_mcp_oauth_client #30?|38 new_repo_flow_config #31?", N2t, y5t, J5t, S5t, n5t, V2t, B5t, q5t, b5t, R5t, v5t, C5t, Q2t, w5t, I5t, d5t, E5t, U5t, T5t, x5t, _5t, k5t, A5t, X5t, O5t, Y5t, N5t, M5t, $5t, s5t, Q5t, H5t];
      }
    }
    class Q5t extends X2t {
      constructor(t) {
        super(), this.clientId = "", this.clientSecret = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Q5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Q5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Q5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Q5t, t, r);
      }
      static $() {
        return ["GoogleWorkspaceMcpOAuthClient|1 client_id 9|2 client_secret 9"];
      }
    }
    class Y5t extends X2t {
      constructor(t) {
        super(), this.message = "", this.affectedModels = [], this.trigger = l5t.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Y5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Y5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Y5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Y5t, t, r);
      }
      static $() {
        return ["InferenceProviderWarning|1 message 9|2 affected_models 9*|3 fallback_model 9?|4 trigger #0", l5t];
      }
    }
    class X5t extends X2t {
      constructor(t) {
        super(), this.agentUrl = "", this.agentnUrl = "", this.localLoopInferenceUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new X5t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new X5t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new X5t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(X5t, t, r);
      }
      static $() {
        return ["AgentUrlConfig|1 agent_url 9|2 agentn_url 9|3 local_loop_inference_url 9"];
      }
    }
    const Z5t = "aiserver.v1.";
    class t4t extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return Z5t;
      }
    }
    var r4t = (0, u.QT)(a.proto3, Z5t, "UploadStatus", [[0, "UNSPECIFIED"], [1, "IN_PROGRESS"], [2, "SUCCEEDED"], [3, "FAILED"], [4, "NOT_FOUND"]], 1);
    class e4t extends t4t {
      constructor(t) {
        super(), this.docIdentifier = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new e4t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new e4t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new e4t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(e4t, t, r);
      }
      static $() {
        return ["RescrapeDocsRequest|1 doc_identifier 9|2 force_reupload 8?"];
      }
    }
    class n4t extends t4t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new n4t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new n4t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new n4t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(n4t, t, r);
      }
      static $() {
        return ["RescrapeDocsRequestV2|1 new_doc_req #0|2 force_reupload 8?", f4t];
      }
    }
    class s4t extends t4t {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new s4t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new s4t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new s4t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(s4t, t, r);
      }
      static $() {
        return ["RescrapeDocsResponse|1 success 8|2 new_doc_identifier 9?"];
      }
    }
    class i4t extends t4t {
      constructor(t) {
        super(), this.docIdentifier = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new i4t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new i4t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new i4t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(i4t, t, r);
      }
      static $() {
        return ["UploadedStatusRequest|1 doc_identifier 9"];
      }
    }
    class o4t extends t4t {
      constructor(t) {
        super(), this.docIdentifier = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new o4t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new o4t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new o4t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(o4t, t, r);
      }
      static $() {
        return ["UploadDocumentationRequest|1 doc_identifier 9"];
      }
    }