switch_to_model_slug_config: Ge.object({
          modelSlug: Ge.string(),
          modelIdWithParams: Ge.object({
            modelId: Ge.string(),
            params: Ge.array(Ge.object({
              id: Ge.string(),
              value: Ge.string()
            }))
          })
        }),
        debug_mode_ui_instructions_config: Ge.object({
          proceed_instructions: Ge.string(),
          mark_fixed_instructions: Ge.string()
        }),
        user_intent_config: Ge.object({
          maxChatsToRead: Ge.number(),
          maxProjectsToGroup: Ge.number(),
          model: Ge.string(),
          promptTemplate: Ge.string(),
          secondStepPromptTemplate: Ge.string()
        }),
        browser_default_url_config: Ge.object({
          defaultUrl: Ge.string()
        }),
        glass_per_app_tabs_config: Ge.object({
          agentTabSelectionTTL: Ge.number()
        }),
        glass_tiling_config: Ge.object({
          showDraftsInSidebar: Ge.boolean()
        }),
        glass_apps_publish_followup_config: Ge.object({
          failedPrompt: Ge.string().min(1).max(1e3),
          publishAgainPrompt: Ge.string().min(1).max(1e3)
        }),
        grok_bot_contextual_banner_copy: Ge.object({
          title: Ge.string().min(1).max(120),
          description: Ge.string().min(1).max(240),
          downloadCtaLabel: Ge.string().min(1).max(40),
          downloadUrl: Ge.string().url(),
          openCtaLabel: Ge.string().min(1).max(40),
          openUrl: Ge.string().min(1).max(2048)
        }),
        glass_btw_side_question_prompt_config: Ge.object({
          promptTemplate: Ge.string()
        }),
        glass_loaded_agent_lru_cap: Ge.object({
          max_loaded_agents: Ge.number().int().min(2).max(10)
        }),
        composer_hidden_bubble_eviction: Ge.object({
          enabled: Ge.boolean(),
          keep_recent_hidden: Ge.number().int().min(0)
        }),
        glass_large_file_gate_config: Ge.object({
          code_gate_bytes: Ge.number().int().min(153600).max(52428800)
        }),
        glass_workspace_lifecycle_metrics: Ge.object({
          enabled: Ge.boolean(),
          sweep_interval_ms: Ge.number().int().positive(),
          retained_after_close_threshold_ms: Ge.number().int().positive()
        }),
        glass_pr_operations_polling_config: Ge.object({
          prChecksPollIntervalMs: Ge.number().int().positive(),
          prChecksPollMaxBackoffMs: Ge.number().int().positive(),
          prChecksErrorBackoffMultiplier: Ge.number().min(1).max(4),
          prChecksCacheTtlSeconds: Ge.number().int().positive(),
          scmPrMetadataCacheTtlSeconds: Ge.number().int().positive(),
          scmPrDetailedStatusCacheTtlSeconds: Ge.number().int().positive(),
          scmPrForBranchCacheTtlWhenPrsSeconds: Ge.number().int().positive(),
          scmPrForBranchCacheTtlWhenEmptySeconds: Ge.number().int().positive(),
          scmPrCodeownersCacheTtlSeconds: Ge.number().int().positive(),
          scmPrCommitsCacheTtlSeconds: Ge.number().int().positive(),
          scmPrTimelineEventsCacheTtlSeconds: Ge.number().int().positive(),
          scmPrDiscussionsCacheTtlSeconds: Ge.number().int().positive(),
          scmPrCheckLogExcerptOkTtlSeconds: Ge.number().int().positive(),
          scmPrCheckLogExcerptNegativeTtlSeconds: Ge.number().int().positive(),
          detailedPrStatusChecksScopedAuthBreakerTtlSeconds: Ge.number().int().positive(),
          scmGitlabEmojiReactionCacheTtlSeconds: Ge.number().int().positive(),
          localAgentPrHeaderBatchPollIntervalMs: Ge.number().int().positive(),
          localAgentPrStatePollIntervalMs: Ge.number().int().positive(),
          localAgentPrBurstBumpOffsetsMs: Ge.array(Ge.number().int().nonnegative()),
          cloudAgentPrStatePollIntervalMs: Ge.number().int().positive(),
          cloudAgentPrBurstBumpOffsetsMs: Ge.array(Ge.number().int().nonnegative()),
          cloudAgentPrStatePollMaxBackoffMs: Ge.number().int().positive(),
          cloudAgentPrErrorBackoffMultiplier: Ge.number().min(1).max(4)
        }),
        cloud_agent_stream_reattach: Ge.object({
          enabled: Ge.boolean(),
          rehydrateAfterMs: Ge.number().int().nonnegative()
        }),
        cloud_agent_stream_conversation_turn_window: Ge.object({
          maxTurns: Ge.number().int().positive().nullish()
        }),
        tool_limits_config: Ge.object({
          readFilesToolMaxFileSizeInBytes: Ge.number(),
          editFileToolMaxFileSizeInChars: Ge.number(),
          fileSearchToolMaxResults: Ge.number(),
          listDirV2ClientSideCharacterBudget: Ge.number(),
          readFileV2ToolMaxFileSizeInBytes: Ge.number(),
          composerDiffMaxComputationTimeMs: Ge.number()
        }),
        update_prompt_config: Ge.object({
          min_hours_between_prompts: Ge.number(),
          max_prompts_per_version: Ge.number(),
          max_prompts_per_day: Ge.number(),
          snooze_duration_hours: Ge.number()
        }),
        internal_release_track_override: Ge.object({
          releaseTrack: Ge.string(),
          statsigUrl: Ge.string(),
          unlockInternalTracks: Ge.boolean()
        }),
        sand_internal_release_track_override: Ge.object({
          releaseTrack: Ge.string(),
          unlockInternalTracks: Ge.boolean()
        }),
        sand_share_bot_export_policy: Ge.object({
          policy: Ge.enum(["all", "team_only", "none"])
        }),
        sand_usage_breakdown: Ge.object({
          enabled: Ge.boolean(),
          include_credits: Ge.boolean()
        }),
        sand_meeting_join_consent: Ge.object({
          title: Ge.string(),
          body: Ge.string(),
          accept: Ge.string(),
          reject: Ge.string()
        }),
        sand_host_bundle_channel: Ge.object({
          channel: Ge.string(),
          watchIntervalMs: Ge.number().min(10 * 6e4).max(10080 * 6e4).nullable()
        }),
        giant_json_stringify_config: Ge.object({
          sentry_threshold_bytes: Ge.number(),
          attach_content: Ge.boolean()
        }),
        giant_buffer_retention_config: Ge.object({
          allocation_threshold_bytes: Ge.number(),
          blob_url_threshold_bytes: Ge.number(),
          retention_age_ms: Ge.number(),
          sweep_interval_ms: Ge.number()
        }),
        giant_json_parse_config: Ge.object({
          sentry_threshold_bytes: Ge.number()
        }),
        giant_vsbuffer_decode_config: Ge.object({
          sentry_threshold_bytes: Ge.number()
        }),
        mcp_ipc_timeouts: Ge.object({
          metadata_timeout_ms: Ge.number(),
          lifecycle_timeout_ms: Ge.number(),
          dashboard_timeout_ms: Ge.number(),
          recovery_per_retry_timeout_ms: Ge.number()
        }),
        sentry_session_recording_config: Ge.object({
          replays_session_sample_rate: Ge.number().min(0).max(1)
        }),
        extension_signature_verification_bypass_list: Ge.object({
          extensionIds: Ge.array(Ge.string()),
          remoteVerificationMinVersion: Ge.string()
        }),
        auto_spillover_ui_config: Ge.object({
          autoTitle: Ge.string(),
          autoDescription: Ge.string(),
          apiTitle: Ge.string(),
          apiDescription: Ge.string(),
          autoBeyondLimitDescription: Ge.string(),
          autoUsageBarLabel: Ge.string(),
          apiUsageBarLabel: Ge.string()
        }),
        glass_perf_vote_config: Ge.object({
          enabled: Ge.boolean(),
          tagLabel: Ge.string(),
          yellowTooltip: Ge.string(),
          redTooltip: Ge.string(),
          yellowTitle: Ge.string(),
          redTitle: Ge.string(),
          noteSubtitle: Ge.string(),
          notePlaceholder: Ge.string()
        }),
        portal_outage_alert: Ge.object({
          enabled: Ge.boolean(),
          title: Ge.string(),
          description: Ge.string()
        }),
        file_watcher_metrics_config: Ge.object({
          flush_delay_ms: Ge.number().int().positive()
        }),
        file_watcher_forwarded_storm_config: Ge.object({
          window_ms: Ge.number().int().positive(),
          min_events: Ge.number().int().positive(),
          report_throttle_ms: Ge.number().int().positive(),
          top_buckets: Ge.number().int().positive()
        }),
        cloud_agent_list_stream_config: Ge.object({
          enabled_platforms: Ge.array(Ge.string()),
          safety_poll_interval_ms: Ge.number().int().positive(),
          inactivity_timeout_ms: Ge.number().int().positive(),
          max_consecutive_failures: Ge.number().int().positive(),
          reconnect_base_delay_ms: Ge.number().int().positive(),
          reconnect_max_delay_ms: Ge.number().int().positive(),
          reconcile_delay_ms: Ge.number().int().positive(),
          use_list_page_tokens: Ge.boolean(),
          split_project_list: Ge.boolean(),
          exclude_archived_default: Ge.boolean(),
          projects_only_owner_lookup: Ge.boolean(),
          projects_only_owner_lookup_max_projects: Ge.number().int().nonnegative(),
          membership_poll_interval_ms: Ge.number().int().nonnegative(),
          membership_safety_poll_interval_ms: Ge.number().int().nonnegative()
        }),
        statsig_dummy_gauge_config: Ge.object({
          dummy: Ge.number()
        }),
        memory_monitor_user_toast_config: Ge.object({
          heap_percent: Ge.number()
        }),
        cpu_monitor_config: Ge.object({
          total_cpu_percent: Ge.number(),
          process_cpu_percent: Ge.number(),
          sustained_seconds: Ge.number(),
          check_interval_seconds: Ge.number(),
          cooldown_seconds: Ge.number(),
          include_system_processes: Ge.boolean()
        }),
        memory_pressure_profiling_config: Ge.object({
          trigger_heap_percent: Ge.number(),
          duration_seconds: Ge.number(),
          sampling_interval_bytes: Ge.number(),
          cooldown_seconds: Ge.number()
        }),
        webview_inventory_config: Ge.object({
          enabled: Ge.boolean(),
          metrics_interval_seconds: Ge.number().positive(),
          sample_interval_minutes: Ge.number().positive()
        }),
        memory_monitor_config: Ge.object({
          base_threshold_mb: Ge.number().positive(),
          critical_offset_mb: Ge.number().positive(),
          show_status_entry: Ge.boolean(),
          show_internal_warning_popup: Ge.boolean(),
          show_user_toast: Ge.boolean(),
          user_toast_heap_percent: Ge.number().min(1).max(100),
          user_toast_live_heap_percent: Ge.number().min(1).max(100),
          emit_heap_usage_metric: Ge.boolean(),
          emergency_profiling_enabled: Ge.boolean(),
          emergency_profiling_trigger_heap_percent: Ge.number().min(1).max(100),
          emergency_profiling_duration_seconds: Ge.number().positive(),
          emergency_profiling_sampling_interval_bytes: Ge.number().positive(),
          emergency_profiling_cooldown_seconds: Ge.number().positive()
        }),
        slack_mcp_client_id: Ge.object({
          clientId: Ge.string()
        }),
        shopify_mcp_client_id: Ge.object({
          clientId: Ge.string()
        }),
        plugin_onboarding_by_job_role: Ge.object({
          byJobRole: Ge.record(Ge.string().max(100), Ge.array(Ge.object({
            pluginName: Ge.string().min(1).max(100),
            title: Ge.string().min(1),
            description: Ge.string().min(1),
            prompt: Ge.string().min(1).max(9979)
          }))),
          recommendedPluginNamesByJobRole: Ge.record(Ge.string().max(100), Ge.array(Ge.string().min(1).max(100)).max(4))
        }),
        leaked_disposables_tracker: Ge.object({
          enabled: Ge.boolean(),
          reportIntervalMs: Ge.number()
        }),
        gc_disposable_leak_reporting: Ge.object({
          enabled: Ge.boolean(),
          sessionSampleRate: Ge.number().min(0).max(1)
        }),
        solidjs_memo_audit_config: Ge.object({
          enabled: Ge.boolean(),
          sampleRate: Ge.number(),
          maxEventsPerFlush: Ge.number(),
          reportIntervalMs: Ge.number(),
          deepProbe: Ge.boolean(),
          deepProbeSampleRate: Ge.number(),
          deepProbeMaxBytes: Ge.number(),
          stackAttribution: Ge.boolean(),
          stackCreationSampleRate: Ge.number(),
          stackRedundantThreshold: Ge.number(),
          maxTrackedCreationStacks: Ge.number(),
          maxStackReportsPerSession: Ge.number(),
          maxStackBytes: Ge.number()
        }),
        solidjs_listener_stacks_config: Ge.object({
          enabled: Ge.boolean(),
          sampleRate: Ge.number(),
          observerThreshold: Ge.number(),
          maxTrackedSources: Ge.number(),
          maxReportsPerSession: Ge.number(),
          maxStackBytes: Ge.number(),
          totalObserverThreshold: Ge.number(),
          totalTriggeredSourceFloor: Ge.number(),
          totalTriggeredMaxReports: Ge.number()
        }),
        canvas_prompt_text_config: Ge.object({
          skillDescription: Ge.string(),
          errorFixPromptTemplate: Ge.string(),
          welcomePageEnabled: Ge.boolean(),
          marketplaceCategoryKey: Ge.string(),
          marketplaceMaxCards: Ge.number().int().positive()
        }),
        glass_ftux_first_action_config: Ge.object({
          byJobRole: VCd
        }).strict(),
        shutdown_hang_watchdog_config: Ge.object({
          per_joiner_warn_ms: Ge.number().int().nonnegative(),
          fire_on_will_shutdown_total_ms: Ge.number().int().nonnegative(),
          process_exit_total_ms: Ge.number().int().nonnegative()
        }),
        update_diagnostics: Ge.object({
          enabled: Ge.boolean(),
          restart_time_threshold_seconds: Ge.number().nonnegative(),
          attach_ship_it_log: Ge.boolean(),
          max_attachment_bytes: Ge.number().int().nonnegative()
        }),
        startup_diagnostics: Ge.object({
          enabled: Ge.boolean(),
          timer_name: Ge.enum(["ellapsedLoadMainBundle", "ellapsedRunMainBundle", "ellapsedAppReady", "ellapsedExtensions", "ellapsedExtensionsReady", "ellapsedWindowLoad", "ellapsedRequire", "ellapsedEditorRestore", "ellapsedWorkbench", "ellapsedPreWorkbenchServices"]),
          threshold_ms: Ge.number().nonnegative()
        }),
        renderer_ping_config: Ge.object({
          enabled: Ge.boolean(),
          ping_interval_ms: Ge.number().int().positive(),
          block_threshold_ms: Ge.number().int().positive(),
          collect_stack_traces: Ge.boolean(),
          report_rpc_drain: Ge.boolean().optional()
        }),
        main_watcher_stall_probe_config: Ge.object({
          enabled: Ge.boolean(),
          flush_threshold_ms: Ge.number().int().positive(),
          anchor_interval_ms: Ge.number().int().positive(),
          anchor_lag_ms: Ge.number().int().positive(),
          cooldown_ms: Ge.number().int().positive(),
          session_cap: Ge.number().int().positive()
        }),
        editor_input_latency_metrics_config: Ge.object({
          enabled: Ge.boolean(),
          sample_rate: Ge.number().min(0).max(1),
          window_duration_ms: Ge.number().int().positive()
        }),
        editor_tokenization_metrics_config: Ge.object({
          enabled: Ge.boolean(),
          sample_rate: Ge.number().min(0).max(1),
          time_limit_ms: Ge.number().int().positive().optional()
        }),
        ripgrep_invocation_monitor_config: Ge.object({
          window_ms: Ge.number().int().positive(),
          threshold: Ge.number().int().positive(),
          max_records: Ge.number().int().positive(),
          cooldown_ms: Ge.number().int().nonnegative(),
          report_to_sentry: Ge.boolean(),
          report_initialize_caches: Ge.boolean()
        }),
        grep_fallback_monitor_config: Ge.object({
          window_ms: Ge.number().int().positive(),
          min_samples: Ge.number().int().positive(),
          fallback_ratio_threshold: Ge.number().min(0).max(1),
          cooldown_ms: Ge.number().int().nonnegative(),
          report_to_sentry: Ge.boolean()
        }),
        instant_grep_indexing_config: Ge.object({
          max_in_memory_documents: Ge.number().int().positive().nullish()
        }),
        git_diff_reply_limit_config: Ge.object({
          enabled: Ge.boolean(),
          max_reply_bytes: Ge.number().int().positive()
        }),
        renderer_slow_interaction_sentry_config: Ge.object({
          enabled: Ge.boolean(),
          threshold_ms: Ge.number().int().positive(),
          commit_attribution: Ge.boolean().nullish()
        }),
        glass_fps_monitor_config: Ge.object({
          enabled: Ge.boolean(),
          min_fps: Ge.number().int().positive(),
          max_drops_per_interval: Ge.number().int().nonnegative(),
          interval_sec: Ge.number().int().positive(),
          baseline_interval_sec: Ge.number().int().positive().nullish(),
          baseline_sample_rate: Ge.number().min(0).max(1).nullish()
        }),
        mac_computer_use_sidecar_manifest: Ge.strictObject({
          sidecarManifestUrl: Ge.union([Ge.literal(""), Ge.string().regex(/^https:\/\/downloads\.cursor\.com\/computer-use-sidecar\/releases\/[A-Za-z0-9][A-Za-z0-9._-]*\/[A-Za-z0-9][A-Za-z0-9._-]*\/[0-9a-f]{40}\.json$/)])
        }),
        windows_computer_use_sidecar_manifest: Ge.strictObject({
          x64: Ge.union([Ge.literal(""), Ge.string().regex(/^https:\/\/downloads\.cursor\.com\/computer-use-sidecar\/releases\/[A-Za-z0-9][A-Za-z0-9._-]*\/[A-Za-z0-9][A-Za-z0-9._-]*\/[0-9a-f]{40}-win32-x64\.json$/)]),
          arm64: Ge.union([Ge.literal(""), Ge.string().regex(/^https:\/\/downloads\.cursor\.com\/computer-use-sidecar\/releases\/[A-Za-z0-9][A-Za-z0-9._-]*\/[A-Za-z0-9][A-Za-z0-9._-]*\/[0-9a-f]{40}-win32-arm64\.json$/)])
        }),
        computer_use_mcp_instructions: Ge.strictObject({
          darwin: Ge.union([Ge.string(), Ge.strictObject({
            companion: Ge.string(),
            remote: Ge.string()
          })]),
          win32: Ge.string()
        }),
        change_monitor_enrollment: Ge.object({
          enrolled: Ge.boolean(),
          enableUI: Ge.boolean(),
          orgs: Ge.array(Ge.string()).min(1)
        })