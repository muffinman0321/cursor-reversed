glass_per_app_tabs_config: h.object({
          agentTabSelectionTTL: h.number()
        }),
        glass_tiling_config: h.object({
          showDraftsInSidebar: h.boolean()
        }),
        glass_apps_publish_followup_config: h.object({
          failedPrompt: h.string().min(1).max(1e3),
          publishAgainPrompt: h.string().min(1).max(1e3)
        }),
        grok_bot_contextual_banner_copy: h.object({
          title: h.string().min(1).max(120),
          description: h.string().min(1).max(240),
          downloadCtaLabel: h.string().min(1).max(40),
          downloadUrl: h.string().url(),
          openCtaLabel: h.string().min(1).max(40),
          openUrl: h.string().min(1).max(2048)
        }),
        glass_btw_side_question_prompt_config: h.object({
          promptTemplate: h.string()
        }),
        glass_loaded_agent_lru_cap: h.object({
          max_loaded_agents: h.number().int().min(2).max(10)
        }),
        composer_hidden_bubble_eviction: h.object({
          enabled: h.boolean(),
          keep_recent_hidden: h.number().int().min(0)
        }),
        glass_large_file_gate_config: h.object({
          code_gate_bytes: h.number().int().min(153600).max(52428800)
        }),
        glass_workspace_lifecycle_metrics: h.object({
          enabled: h.boolean(),
          sweep_interval_ms: h.number().int().positive(),
          retained_after_close_threshold_ms: h.number().int().positive()
        }),
        glass_pr_operations_polling_config: h.object({
          prChecksPollIntervalMs: h.number().int().positive(),
          prChecksPollMaxBackoffMs: h.number().int().positive(),
          prChecksErrorBackoffMultiplier: h.number().min(1).max(4),
          prChecksCacheTtlSeconds: h.number().int().positive(),
          scmPrMetadataCacheTtlSeconds: h.number().int().positive(),
          scmPrDetailedStatusCacheTtlSeconds: h.number().int().positive(),
          scmPrForBranchCacheTtlWhenPrsSeconds: h.number().int().positive(),
          scmPrForBranchCacheTtlWhenEmptySeconds: h.number().int().positive(),
          scmPrCodeownersCacheTtlSeconds: h.number().int().positive(),
          scmPrCommitsCacheTtlSeconds: h.number().int().positive(),
          scmPrTimelineEventsCacheTtlSeconds: h.number().int().positive(),
          scmPrDiscussionsCacheTtlSeconds: h.number().int().positive(),
          scmPrCheckLogExcerptOkTtlSeconds: h.number().int().positive(),
          scmPrCheckLogExcerptNegativeTtlSeconds: h.number().int().positive(),
          detailedPrStatusChecksScopedAuthBreakerTtlSeconds: h.number().int().positive(),
          scmGitlabEmojiReactionCacheTtlSeconds: h.number().int().positive(),
          localAgentPrHeaderBatchPollIntervalMs: h.number().int().positive(),
          localAgentPrStatePollIntervalMs: h.number().int().positive(),
          localAgentPrBurstBumpOffsetsMs: h.array(h.number().int().nonnegative()),
          cloudAgentPrStatePollIntervalMs: h.number().int().positive(),
          cloudAgentPrBurstBumpOffsetsMs: h.array(h.number().int().nonnegative()),
          cloudAgentPrStatePollMaxBackoffMs: h.number().int().positive(),
          cloudAgentPrErrorBackoffMultiplier: h.number().min(1).max(4)
        }),
        cloud_agent_stream_reattach: h.object({
          enabled: h.boolean(),
          rehydrateAfterMs: h.number().int().nonnegative()
        }),
        cloud_agent_stream_conversation_turn_window: h.object({
          maxTurns: h.number().int().positive().nullish()
        }),
        tool_limits_config: h.object({
          readFilesToolMaxFileSizeInBytes: h.number(),
          editFileToolMaxFileSizeInChars: h.number(),
          fileSearchToolMaxResults: h.number(),
          listDirV2ClientSideCharacterBudget: h.number(),
          readFileV2ToolMaxFileSizeInBytes: h.number(),
          composerDiffMaxComputationTimeMs: h.number()
        }),
        update_prompt_config: h.object({
          min_hours_between_prompts: h.number(),
          max_prompts_per_version: h.number(),
          max_prompts_per_day: h.number(),
          snooze_duration_hours: h.number()
        }),
        internal_release_track_override: h.object({
          releaseTrack: h.string(),
          statsigUrl: h.string(),
          unlockInternalTracks: h.boolean()
        }),
        sand_internal_release_track_override: h.object({
          releaseTrack: h.string(),
          unlockInternalTracks: h.boolean()
        }),
        sand_share_bot_export_policy: h.object({
          policy: h.enum(["all", "team_only", "none"])
        }),
        sand_usage_breakdown: h.object({
          enabled: h.boolean(),
          include_credits: h.boolean()
        }),
        sand_meeting_join_consent: h.object({
          title: h.string(),
          body: h.string(),
          accept: h.string(),
          reject: h.string()
        }),
        sand_host_bundle_channel: h.object({
          channel: h.string(),
          watchIntervalMs: h.number().min(10 * 6e4).max(10080 * 6e4).nullable()
        }),
        giant_json_stringify_config: h.object({
          sentry_threshold_bytes: h.number(),
          attach_content: h.boolean()
        }),
        giant_buffer_retention_config: h.object({
          allocation_threshold_bytes: h.number(),
          blob_url_threshold_bytes: h.number(),
          retention_age_ms: h.number(),
          sweep_interval_ms: h.number()
        }),
        giant_json_parse_config: h.object({
          sentry_threshold_bytes: h.number()
        }),
        giant_vsbuffer_decode_config: h.object({
          sentry_threshold_bytes: h.number()
        }),
        mcp_ipc_timeouts: h.object({
          metadata_timeout_ms: h.number(),
          lifecycle_timeout_ms: h.number(),
          dashboard_timeout_ms: h.number(),
          recovery_per_retry_timeout_ms: h.number()
        }),
        sentry_session_recording_config: h.object({
          replays_session_sample_rate: h.number().min(0).max(1)
        }),
        extension_signature_verification_bypass_list: h.object({
          extensionIds: h.array(h.string()),
          remoteVerificationMinVersion: h.string()
        }),
        auto_spillover_ui_config: h.object({
          autoTitle: h.string(),
          autoDescription: h.string(),
          apiTitle: h.string(),
          apiDescription: h.string(),
          autoBeyondLimitDescription: h.string(),
          autoUsageBarLabel: h.string(),
          apiUsageBarLabel: h.string()
        }),
        glass_perf_vote_config: h.object({
          enabled: h.boolean(),
          tagLabel: h.string(),
          yellowTooltip: h.string(),
          redTooltip: h.string(),
          yellowTitle: h.string(),
          redTitle: h.string(),
          noteSubtitle: h.string(),
          notePlaceholder: h.string()
        }),
        portal_outage_alert: h.object({
          enabled: h.boolean(),
          title: h.string(),
          description: h.string()
        }),
        file_watcher_metrics_config: h.object({
          flush_delay_ms: h.number().int().positive()
        }),
        file_watcher_forwarded_storm_config: h.object({
          window_ms: h.number().int().positive(),
          min_events: h.number().int().positive(),
          report_throttle_ms: h.number().int().positive(),
          top_buckets: h.number().int().positive()
        }),
        cloud_agent_list_stream_config: h.object({
          enabled_platforms: h.array(h.string()),
          safety_poll_interval_ms: h.number().int().positive(),
          inactivity_timeout_ms: h.number().int().positive(),
          max_consecutive_failures: h.number().int().positive(),
          reconnect_base_delay_ms: h.number().int().positive(),
          reconnect_max_delay_ms: h.number().int().positive(),
          reconcile_delay_ms: h.number().int().positive(),
          use_list_page_tokens: h.boolean(),
          split_project_list: h.boolean(),
          exclude_archived_default: h.boolean(),
          projects_only_owner_lookup: h.boolean(),
          projects_only_owner_lookup_max_projects: h.number().int().nonnegative(),
          membership_poll_interval_ms: h.number().int().nonnegative(),
          membership_safety_poll_interval_ms: h.number().int().nonnegative()
        }),
        statsig_dummy_gauge_config: h.object({
          dummy: h.number()
        }),
        memory_monitor_user_toast_config: h.object({
          heap_percent: h.number()
        }),
        cpu_monitor_config: h.object({
          total_cpu_percent: h.number(),
          process_cpu_percent: h.number(),
          sustained_seconds: h.number(),
          check_interval_seconds: h.number(),
          cooldown_seconds: h.number(),
          include_system_processes: h.boolean()
        }),
        memory_pressure_profiling_config: h.object({
          trigger_heap_percent: h.number(),
          duration_seconds: h.number(),
          sampling_interval_bytes: h.number(),
          cooldown_seconds: h.number()
        }),
        webview_inventory_config: h.object({
          enabled: h.boolean(),
          metrics_interval_seconds: h.number().positive(),
          sample_interval_minutes: h.number().positive()
        }),
        memory_monitor_config: h.object({
          base_threshold_mb: h.number().positive(),
          critical_offset_mb: h.number().positive(),
          show_status_entry: h.boolean(),
          show_internal_warning_popup: h.boolean(),
          show_user_toast: h.boolean(),
          user_toast_heap_percent: h.number().min(1).max(100),
          user_toast_live_heap_percent: h.number().min(1).max(100),
          emit_heap_usage_metric: h.boolean(),
          emergency_profiling_enabled: h.boolean(),
          emergency_profiling_trigger_heap_percent: h.number().min(1).max(100),
          emergency_profiling_duration_seconds: h.number().positive(),
          emergency_profiling_sampling_interval_bytes: h.number().positive(),
          emergency_profiling_cooldown_seconds: h.number().positive()
        }),
        slack_mcp_client_id: h.object({
          clientId: h.string()
        }),
        shopify_mcp_client_id: h.object({
          clientId: h.string()
        }),
        plugin_onboarding_by_job_role: h.object({
          byJobRole: h.record(h.string().max(100), h.array(h.object({
            pluginName: h.string().min(1).max(100),
            title: h.string().min(1),
            description: h.string().min(1),
            prompt: h.string().min(1).max(9979)
          }))),
          recommendedPluginNamesByJobRole: h.record(h.string().max(100), h.array(h.string().min(1).max(100)).max(4))
        }),
        leaked_disposables_tracker: h.object({
          enabled: h.boolean(),
          reportIntervalMs: h.number()
        }),
        gc_disposable_leak_reporting: h.object({
          enabled: h.boolean(),
          sessionSampleRate: h.number().min(0).max(1)
        }),
        solidjs_memo_audit_config: h.object({
          enabled: h.boolean(),
          sampleRate: h.number(),
          maxEventsPerFlush: h.number(),
          reportIntervalMs: h.number(),
          deepProbe: h.boolean(),
          deepProbeSampleRate: h.number(),
          deepProbeMaxBytes: h.number(),
          stackAttribution: h.boolean(),
          stackCreationSampleRate: h.number(),
          stackRedundantThreshold: h.number(),
          maxTrackedCreationStacks: h.number(),
          maxStackReportsPerSession: h.number(),
          maxStackBytes: h.number()
        }),
        solidjs_listener_stacks_config: h.object({
          enabled: h.boolean(),
          sampleRate: h.number(),
          observerThreshold: h.number(),
          maxTrackedSources: h.number(),
          maxReportsPerSession: h.number(),
          maxStackBytes: h.number(),
          totalObserverThreshold: h.number(),
          totalTriggeredSourceFloor: h.number(),
          totalTriggeredMaxReports: h.number()
        }),
        canvas_prompt_text_config: h.object({
          skillDescription: h.string(),
          errorFixPromptTemplate: h.string(),
          welcomePageEnabled: h.boolean(),
          marketplaceCategoryKey: h.string(),
          marketplaceMaxCards: h.number().int().positive()
        }),
        glass_ftux_first_action_config: h.object({
          byJobRole: lTe
        }).strict(),
        shutdown_hang_watchdog_config: h.object({
          per_joiner_warn_ms: h.number().int().nonnegative(),
          fire_on_will_shutdown_total_ms: h.number().int().nonnegative(),
          process_exit_total_ms: h.number().int().nonnegative()
        }),
        update_diagnostics: h.object({
          enabled: h.boolean(),
          restart_time_threshold_seconds: h.number().nonnegative(),
          attach_ship_it_log: h.boolean(),
          max_attachment_bytes: h.number().int().nonnegative()
        }),
        startup_diagnostics: h.object({
          enabled: h.boolean(),
          timer_name: h.enum(["ellapsedLoadMainBundle", "ellapsedRunMainBundle", "ellapsedAppReady", "ellapsedExtensions", "ellapsedExtensionsReady", "ellapsedWindowLoad", "ellapsedRequire", "ellapsedEditorRestore", "ellapsedWorkbench", "ellapsedPreWorkbenchServices"]),
          threshold_ms: h.number().nonnegative()
        }),
        renderer_ping_config: h.object({
          enabled: h.boolean(),
          ping_interval_ms: h.number().int().positive(),
          block_threshold_ms: h.number().int().positive(),
          collect_stack_traces: h.boolean(),
          report_rpc_drain: h.boolean().optional()
        }),
        main_watcher_stall_probe_config: h.object({
          enabled: h.boolean(),
          flush_threshold_ms: h.number().int().positive(),
          anchor_interval_ms: h.number().int().positive(),
          anchor_lag_ms: h.number().int().positive(),
          cooldown_ms: h.number().int().positive(),
          session_cap: h.number().int().positive()
        }),
        editor_input_latency_metrics_config: h.object({
          enabled: h.boolean(),
          sample_rate: h.number().min(0).max(1),
          window_duration_ms: h.number().int().positive()
        }),
        editor_tokenization_metrics_config: h.object({
          enabled: h.boolean(),
          sample_rate: h.number().min(0).max(1),
          time_limit_ms: h.number().int().positive().optional()
        }),
        ripgrep_invocation_monitor_config: h.object({
          window_ms: h.number().int().positive(),
          threshold: h.number().int().positive(),
          max_records: h.number().int().positive(),
          cooldown_ms: h.number().int().nonnegative(),
          report_to_sentry: h.boolean(),
          report_initialize_caches: h.boolean()
        }),
        grep_fallback_monitor_config: h.object({
          window_ms: h.number().int().positive(),
          min_samples: h.number().int().positive(),
          fallback_ratio_threshold: h.number().min(0).max(1),
          cooldown_ms: h.number().int().nonnegative(),
          report_to_sentry: h.boolean()
        }),
        instant_grep_indexing_config: h.object({
          max_in_memory_documents: h.number().int().positive().nullish()
        }),
        git_diff_reply_limit_config: h.object({
          enabled: h.boolean(),
          max_reply_bytes: h.number().int().positive()
        }),
        renderer_slow_interaction_sentry_config: h.object({
          enabled: h.boolean(),
          threshold_ms: h.number().int().positive(),
          commit_attribution: h.boolean().nullish()
        }),
        glass_fps_monitor_config: h.object({
          enabled: h.boolean(),
          min_fps: h.number().int().positive(),
          max_drops_per_interval: h.number().int().nonnegative(),
          interval_sec: h.number().int().positive(),
          baseline_interval_sec: h.number().int().positive().nullish(),
          baseline_sample_rate: h.number().min(0).max(1).nullish()
        }),
        mac_computer_use_sidecar_manifest: h.strictObject({
          sidecarManifestUrl: h.union([h.literal(""), h.string().regex(/^https:\/\/downloads\.cursor\.com\/computer-use-sidecar\/releases\/[A-Za-z0-9][A-Za-z0-9._-]*\/[A-Za-z0-9][A-Za-z0-9._-]*\/[0-9a-f]{40}\.json$/)])
        }),
        windows_computer_use_sidecar_manifest: h.strictObject({
          x64: h.union([h.literal(""), h.string().regex(/^https:\/\/downloads\.cursor\.com\/computer-use-sidecar\/releases\/[A-Za-z0-9][A-Za-z0-9._-]*\/[A-Za-z0-9][A-Za-z0-9._-]*\/[0-9a-f]{40}-win32-x64\.json$/)]),
          arm64: h.union([h.literal(""), h.string().regex(/^https:\/\/downloads\.cursor\.com\/computer-use-sidecar\/releases\/[A-Za-z0-9][A-Za-z0-9._-]*\/[A-Za-z0-9][A-Za-z0-9._-]*\/[0-9a-f]{40}-win32-arm64\.json$/)])
        }),
        computer_use_mcp_instructions: h.strictObject({
          darwin: h.union([h.string(), h.strictObject({
            companion: h.string(),
            remote: h.string()
          })]),
          win32: h.string()
        }),
        change_monitor_enrollment: h.object({
          enrolled: h.boolean(),
          enableUI: h.boolean(),
          orgs: h.array(h.string()).min(1)
        })