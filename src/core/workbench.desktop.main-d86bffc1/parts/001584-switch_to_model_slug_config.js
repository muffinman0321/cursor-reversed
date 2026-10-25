switch_to_model_slug_config: Pe.object({
          modelSlug: Pe.string(),
          modelIdWithParams: Pe.object({
            modelId: Pe.string(),
            params: Pe.array(Pe.object({
              id: Pe.string(),
              value: Pe.string()
            }))
          })
        }),
        debug_mode_ui_instructions_config: Pe.object({
          proceed_instructions: Pe.string(),
          mark_fixed_instructions: Pe.string()
        }),
        user_intent_config: Pe.object({
          maxChatsToRead: Pe.number(),
          maxProjectsToGroup: Pe.number(),
          model: Pe.string(),
          promptTemplate: Pe.string(),
          secondStepPromptTemplate: Pe.string()
        }),
        browser_default_url_config: Pe.object({
          defaultUrl: Pe.string()
        }),
        glass_per_app_tabs_config: Pe.object({
          agentTabSelectionTTL: Pe.number()
        }),
        glass_tiling_config: Pe.object({
          showDraftsInSidebar: Pe.boolean()
        }),
        glass_apps_publish_followup_config: Pe.object({
          failedPrompt: Pe.string().min(1).max(1e3),
          publishAgainPrompt: Pe.string().min(1).max(1e3)
        }),
        grok_bot_contextual_banner_copy: Pe.object({
          title: Pe.string().min(1).max(120),
          description: Pe.string().min(1).max(240),
          downloadCtaLabel: Pe.string().min(1).max(40),
          downloadUrl: Pe.string().url(),
          openCtaLabel: Pe.string().min(1).max(40),
          openUrl: Pe.string().min(1).max(2048)
        }),
        glass_btw_side_question_prompt_config: Pe.object({
          promptTemplate: Pe.string()
        }),
        glass_loaded_agent_lru_cap: Pe.object({
          max_loaded_agents: Pe.number().int().min(2).max(10)
        }),
        composer_hidden_bubble_eviction: Pe.object({
          enabled: Pe.boolean(),
          keep_recent_hidden: Pe.number().int().min(0)
        }),
        glass_large_file_gate_config: Pe.object({
          code_gate_bytes: Pe.number().int().min(153600).max(52428800)
        }),
        glass_workspace_lifecycle_metrics: Pe.object({
          enabled: Pe.boolean(),
          sweep_interval_ms: Pe.number().int().positive(),
          retained_after_close_threshold_ms: Pe.number().int().positive()
        }),
        glass_pr_operations_polling_config: Pe.object({
          prChecksPollIntervalMs: Pe.number().int().positive(),
          prChecksPollMaxBackoffMs: Pe.number().int().positive(),
          prChecksErrorBackoffMultiplier: Pe.number().min(1).max(4),
          prChecksCacheTtlSeconds: Pe.number().int().positive(),
          scmPrMetadataCacheTtlSeconds: Pe.number().int().positive(),
          scmPrDetailedStatusCacheTtlSeconds: Pe.number().int().positive(),
          scmPrForBranchCacheTtlWhenPrsSeconds: Pe.number().int().positive(),
          scmPrForBranchCacheTtlWhenEmptySeconds: Pe.number().int().positive(),
          scmPrCodeownersCacheTtlSeconds: Pe.number().int().positive(),
          scmPrCommitsCacheTtlSeconds: Pe.number().int().positive(),
          scmPrTimelineEventsCacheTtlSeconds: Pe.number().int().positive(),
          scmPrDiscussionsCacheTtlSeconds: Pe.number().int().positive(),
          scmPrCheckLogExcerptOkTtlSeconds: Pe.number().int().positive(),
          scmPrCheckLogExcerptNegativeTtlSeconds: Pe.number().int().positive(),
          detailedPrStatusChecksScopedAuthBreakerTtlSeconds: Pe.number().int().positive(),
          scmGitlabEmojiReactionCacheTtlSeconds: Pe.number().int().positive(),
          localAgentPrHeaderBatchPollIntervalMs: Pe.number().int().positive(),
          localAgentPrStatePollIntervalMs: Pe.number().int().positive(),
          localAgentPrBurstBumpOffsetsMs: Pe.array(Pe.number().int().nonnegative()),
          cloudAgentPrStatePollIntervalMs: Pe.number().int().positive(),
          cloudAgentPrBurstBumpOffsetsMs: Pe.array(Pe.number().int().nonnegative()),
          cloudAgentPrStatePollMaxBackoffMs: Pe.number().int().positive(),
          cloudAgentPrErrorBackoffMultiplier: Pe.number().min(1).max(4)
        }),
        cloud_agent_stream_reattach: Pe.object({
          enabled: Pe.boolean(),
          rehydrateAfterMs: Pe.number().int().nonnegative()
        }),
        cloud_agent_stream_conversation_turn_window: Pe.object({
          maxTurns: Pe.number().int().positive().nullish()
        }),
        tool_limits_config: Pe.object({
          readFilesToolMaxFileSizeInBytes: Pe.number(),
          editFileToolMaxFileSizeInChars: Pe.number(),
          fileSearchToolMaxResults: Pe.number(),
          listDirV2ClientSideCharacterBudget: Pe.number(),
          readFileV2ToolMaxFileSizeInBytes: Pe.number(),
          composerDiffMaxComputationTimeMs: Pe.number()
        }),
        update_prompt_config: Pe.object({
          min_hours_between_prompts: Pe.number(),
          max_prompts_per_version: Pe.number(),
          max_prompts_per_day: Pe.number(),
          snooze_duration_hours: Pe.number()
        }),
        internal_release_track_override: Pe.object({
          releaseTrack: Pe.string(),
          statsigUrl: Pe.string(),
          unlockInternalTracks: Pe.boolean()
        }),
        sand_internal_release_track_override: Pe.object({
          releaseTrack: Pe.string(),
          unlockInternalTracks: Pe.boolean()
        }),
        sand_share_bot_export_policy: Pe.object({
          policy: Pe.enum(["all", "team_only", "none"])
        }),
        sand_usage_breakdown: Pe.object({
          enabled: Pe.boolean(),
          include_credits: Pe.boolean()
        }),
        sand_meeting_join_consent: Pe.object({
          title: Pe.string(),
          body: Pe.string(),
          accept: Pe.string(),
          reject: Pe.string()
        }),
        sand_host_bundle_channel: Pe.object({
          channel: Pe.string(),
          watchIntervalMs: Pe.number().min(10 * 6e4).max(10080 * 6e4).nullable()
        }),
        giant_json_stringify_config: Pe.object({
          sentry_threshold_bytes: Pe.number(),
          attach_content: Pe.boolean()
        }),
        giant_buffer_retention_config: Pe.object({
          allocation_threshold_bytes: Pe.number(),
          blob_url_threshold_bytes: Pe.number(),
          retention_age_ms: Pe.number(),
          sweep_interval_ms: Pe.number()
        }),
        giant_json_parse_config: Pe.object({
          sentry_threshold_bytes: Pe.number()
        }),
        giant_vsbuffer_decode_config: Pe.object({
          sentry_threshold_bytes: Pe.number()
        }),
        mcp_ipc_timeouts: Pe.object({
          metadata_timeout_ms: Pe.number(),
          lifecycle_timeout_ms: Pe.number(),
          dashboard_timeout_ms: Pe.number(),
          recovery_per_retry_timeout_ms: Pe.number()
        }),
        sentry_session_recording_config: Pe.object({
          replays_session_sample_rate: Pe.number().min(0).max(1)
        }),
        extension_signature_verification_bypass_list: Pe.object({
          extensionIds: Pe.array(Pe.string()),
          remoteVerificationMinVersion: Pe.string()
        }),
        auto_spillover_ui_config: Pe.object({
          autoTitle: Pe.string(),
          autoDescription: Pe.string(),
          apiTitle: Pe.string(),
          apiDescription: Pe.string(),
          autoBeyondLimitDescription: Pe.string(),
          autoUsageBarLabel: Pe.string(),
          apiUsageBarLabel: Pe.string()
        }),
        glass_perf_vote_config: Pe.object({
          enabled: Pe.boolean(),
          tagLabel: Pe.string(),
          yellowTooltip: Pe.string(),
          redTooltip: Pe.string(),
          yellowTitle: Pe.string(),
          redTitle: Pe.string(),
          noteSubtitle: Pe.string(),
          notePlaceholder: Pe.string()
        }),
        portal_outage_alert: Pe.object({
          enabled: Pe.boolean(),
          title: Pe.string(),
          description: Pe.string()
        }),
        file_watcher_metrics_config: Pe.object({
          flush_delay_ms: Pe.number().int().positive()
        }),
        file_watcher_forwarded_storm_config: Pe.object({
          window_ms: Pe.number().int().positive(),
          min_events: Pe.number().int().positive(),
          report_throttle_ms: Pe.number().int().positive(),
          top_buckets: Pe.number().int().positive()
        }),
        cloud_agent_list_stream_config: Pe.object({
          enabled_platforms: Pe.array(Pe.string()),
          safety_poll_interval_ms: Pe.number().int().positive(),
          inactivity_timeout_ms: Pe.number().int().positive(),
          max_consecutive_failures: Pe.number().int().positive(),
          reconnect_base_delay_ms: Pe.number().int().positive(),
          reconnect_max_delay_ms: Pe.number().int().positive(),
          reconcile_delay_ms: Pe.number().int().positive(),
          use_list_page_tokens: Pe.boolean(),
          split_project_list: Pe.boolean(),
          exclude_archived_default: Pe.boolean(),
          projects_only_owner_lookup: Pe.boolean(),
          projects_only_owner_lookup_max_projects: Pe.number().int().nonnegative(),
          membership_poll_interval_ms: Pe.number().int().nonnegative(),
          membership_safety_poll_interval_ms: Pe.number().int().nonnegative()
        }),
        statsig_dummy_gauge_config: Pe.object({
          dummy: Pe.number()
        }),
        memory_monitor_user_toast_config: Pe.object({
          heap_percent: Pe.number()
        }),
        cpu_monitor_config: Pe.object({
          total_cpu_percent: Pe.number(),
          process_cpu_percent: Pe.number(),
          sustained_seconds: Pe.number(),
          check_interval_seconds: Pe.number(),
          cooldown_seconds: Pe.number(),
          include_system_processes: Pe.boolean()
        }),
        memory_pressure_profiling_config: Pe.object({
          trigger_heap_percent: Pe.number(),
          duration_seconds: Pe.number(),
          sampling_interval_bytes: Pe.number(),
          cooldown_seconds: Pe.number()
        }),
        webview_inventory_config: Pe.object({
          enabled: Pe.boolean(),
          metrics_interval_seconds: Pe.number().positive(),
          sample_interval_minutes: Pe.number().positive()
        }),
        memory_monitor_config: Pe.object({
          base_threshold_mb: Pe.number().positive(),
          critical_offset_mb: Pe.number().positive(),
          show_status_entry: Pe.boolean(),
          show_internal_warning_popup: Pe.boolean(),
          show_user_toast: Pe.boolean(),
          user_toast_heap_percent: Pe.number().min(1).max(100),
          user_toast_live_heap_percent: Pe.number().min(1).max(100),
          emit_heap_usage_metric: Pe.boolean(),
          emergency_profiling_enabled: Pe.boolean(),
          emergency_profiling_trigger_heap_percent: Pe.number().min(1).max(100),
          emergency_profiling_duration_seconds: Pe.number().positive(),
          emergency_profiling_sampling_interval_bytes: Pe.number().positive(),
          emergency_profiling_cooldown_seconds: Pe.number().positive()
        }),
        slack_mcp_client_id: Pe.object({
          clientId: Pe.string()
        }),
        shopify_mcp_client_id: Pe.object({
          clientId: Pe.string()
        }),
        plugin_onboarding_by_job_role: Pe.object({
          byJobRole: Pe.record(Pe.string().max(100), Pe.array(Pe.object({
            pluginName: Pe.string().min(1).max(100),
            title: Pe.string().min(1),
            description: Pe.string().min(1),
            prompt: Pe.string().min(1).max(9979)
          }))),
          recommendedPluginNamesByJobRole: Pe.record(Pe.string().max(100), Pe.array(Pe.string().min(1).max(100)).max(4))
        }),
        leaked_disposables_tracker: Pe.object({
          enabled: Pe.boolean(),
          reportIntervalMs: Pe.number()
        }),
        gc_disposable_leak_reporting: Pe.object({
          enabled: Pe.boolean(),
          sessionSampleRate: Pe.number().min(0).max(1)
        }),
        solidjs_memo_audit_config: Pe.object({
          enabled: Pe.boolean(),
          sampleRate: Pe.number(),
          maxEventsPerFlush: Pe.number(),
          reportIntervalMs: Pe.number(),
          deepProbe: Pe.boolean(),
          deepProbeSampleRate: Pe.number(),
          deepProbeMaxBytes: Pe.number(),
          stackAttribution: Pe.boolean(),
          stackCreationSampleRate: Pe.number(),
          stackRedundantThreshold: Pe.number(),
          maxTrackedCreationStacks: Pe.number(),
          maxStackReportsPerSession: Pe.number(),
          maxStackBytes: Pe.number()
        }),
        solidjs_listener_stacks_config: Pe.object({
          enabled: Pe.boolean(),
          sampleRate: Pe.number(),
          observerThreshold: Pe.number(),
          maxTrackedSources: Pe.number(),
          maxReportsPerSession: Pe.number(),
          maxStackBytes: Pe.number(),
          totalObserverThreshold: Pe.number(),
          totalTriggeredSourceFloor: Pe.number(),
          totalTriggeredMaxReports: Pe.number()
        }),
        canvas_prompt_text_config: Pe.object({
          skillDescription: Pe.string(),
          errorFixPromptTemplate: Pe.string(),
          welcomePageEnabled: Pe.boolean(),
          marketplaceCategoryKey: Pe.string(),
          marketplaceMaxCards: Pe.number().int().positive()
        }),
        glass_ftux_first_action_config: Pe.object({
          byJobRole: Bnh
        }).strict(),
        shutdown_hang_watchdog_config: Pe.object({
          per_joiner_warn_ms: Pe.number().int().nonnegative(),
          fire_on_will_shutdown_total_ms: Pe.number().int().nonnegative(),
          process_exit_total_ms: Pe.number().int().nonnegative()
        }),
        update_diagnostics: Pe.object({
          enabled: Pe.boolean(),
          restart_time_threshold_seconds: Pe.number().nonnegative(),
          attach_ship_it_log: Pe.boolean(),
          max_attachment_bytes: Pe.number().int().nonnegative()
        }),
        startup_diagnostics: Pe.object({
          enabled: Pe.boolean(),
          timer_name: Pe.enum(["ellapsedLoadMainBundle", "ellapsedRunMainBundle", "ellapsedAppReady", "ellapsedExtensions", "ellapsedExtensionsReady", "ellapsedWindowLoad", "ellapsedRequire", "ellapsedEditorRestore", "ellapsedWorkbench", "ellapsedPreWorkbenchServices"]),
          threshold_ms: Pe.number().nonnegative()
        }),
        renderer_ping_config: Pe.object({
          enabled: Pe.boolean(),
          ping_interval_ms: Pe.number().int().positive(),
          block_threshold_ms: Pe.number().int().positive(),
          collect_stack_traces: Pe.boolean(),
          report_rpc_drain: Pe.boolean().optional()
        }),
        main_watcher_stall_probe_config: Pe.object({
          enabled: Pe.boolean(),
          flush_threshold_ms: Pe.number().int().positive(),
          anchor_interval_ms: Pe.number().int().positive(),
          anchor_lag_ms: Pe.number().int().positive(),
          cooldown_ms: Pe.number().int().positive(),
          session_cap: Pe.number().int().positive()
        }),
        editor_input_latency_metrics_config: Pe.object({
          enabled: Pe.boolean(),
          sample_rate: Pe.number().min(0).max(1),
          window_duration_ms: Pe.number().int().positive()
        }),
        editor_tokenization_metrics_config: Pe.object({
          enabled: Pe.boolean(),
          sample_rate: Pe.number().min(0).max(1),
          time_limit_ms: Pe.number().int().positive().optional()
        }),
        ripgrep_invocation_monitor_config: Pe.object({
          window_ms: Pe.number().int().positive(),
          threshold: Pe.number().int().positive(),
          max_records: Pe.number().int().positive(),
          cooldown_ms: Pe.number().int().nonnegative(),
          report_to_sentry: Pe.boolean(),
          report_initialize_caches: Pe.boolean()
        }),
        grep_fallback_monitor_config: Pe.object({
          window_ms: Pe.number().int().positive(),
          min_samples: Pe.number().int().positive(),
          fallback_ratio_threshold: Pe.number().min(0).max(1),
          cooldown_ms: Pe.number().int().nonnegative(),
          report_to_sentry: Pe.boolean()
        }),
        instant_grep_indexing_config: Pe.object({
          max_in_memory_documents: Pe.number().int().positive().nullish()
        }),
        git_diff_reply_limit_config: Pe.object({
          enabled: Pe.boolean(),
          max_reply_bytes: Pe.number().int().positive()
        }),
        renderer_slow_interaction_sentry_config: Pe.object({
          enabled: Pe.boolean(),
          threshold_ms: Pe.number().int().positive(),
          commit_attribution: Pe.boolean().nullish()
        }),
        glass_fps_monitor_config: Pe.object({
          enabled: Pe.boolean(),
          min_fps: Pe.number().int().positive(),
          max_drops_per_interval: Pe.number().int().nonnegative(),
          interval_sec: Pe.number().int().positive(),
          baseline_interval_sec: Pe.number().int().positive().nullish(),
          baseline_sample_rate: Pe.number().min(0).max(1).nullish()
        }),
        mac_computer_use_sidecar_manifest: Pe.strictObject({
          sidecarManifestUrl: Pe.union([Pe.literal(""), Pe.string().regex(/^https:\/\/downloads\.cursor\.com\/computer-use-sidecar\/releases\/[A-Za-z0-9][A-Za-z0-9._-]*\/[A-Za-z0-9][A-Za-z0-9._-]*\/[0-9a-f]{40}\.json$/)])
        }),
        windows_computer_use_sidecar_manifest: Pe.strictObject({
          x64: Pe.union([Pe.literal(""), Pe.string().regex(/^https:\/\/downloads\.cursor\.com\/computer-use-sidecar\/releases\/[A-Za-z0-9][A-Za-z0-9._-]*\/[A-Za-z0-9][A-Za-z0-9._-]*\/[0-9a-f]{40}-win32-x64\.json$/)]),
          arm64: Pe.union([Pe.literal(""), Pe.string().regex(/^https:\/\/downloads\.cursor\.com\/computer-use-sidecar\/releases\/[A-Za-z0-9][A-Za-z0-9._-]*\/[A-Za-z0-9][A-Za-z0-9._-]*\/[0-9a-f]{40}-win32-arm64\.json$/)])
        }),
        computer_use_mcp_instructions: Pe.strictObject({
          darwin: Pe.union([Pe.string(), Pe.strictObject({
            companion: Pe.string(),
            remote: Pe.string()
          })]),
          win32: Pe.string()
        }),
        change_monitor_enrollment: Pe.object({
          enrolled: Pe.boolean(),
          enableUI: Pe.boolean(),
          orgs: Pe.array(Pe.string()).min(1)
        })