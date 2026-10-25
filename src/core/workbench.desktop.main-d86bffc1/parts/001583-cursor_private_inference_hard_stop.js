cursor_private_inference_hard_stop: Pe.object({
          enabled: Pe.boolean(),
          instructionsUrl: Pe.string().nullish()
        }),
        mobile_iap_products: Pe.object({
          products: Pe.record(Pe.string(), Pe.enum(["pro", "pro_plus", "ultra"]))
        }),
        codebase_protection_reporting_config: Pe.object({
          report_interval_ms: Pe.number().int().positive(),
          jitter_fraction: Pe.number().min(0).max(1)
        }),
        agent_host_bridge_wait: Pe.object({
          initial_timeout_ms: Pe.number(),
          retry_timeout_ms: Pe.number(),
          max_attempts: Pe.number()
        }),
        agent_host_updater_timing: Pe.object({
          pollIntervalMs: Pe.number().nullable(),
          requestIdleTimeoutMs: Pe.number().nullable()
        }),
        composer_request_context_deadline: Pe.object({
          deadline_ms: Pe.number(),
          max_stale_age_ms: Pe.number()
        }),
        sand_working_state_warming_config: Pe.object({
          maxClosureBytes: Pe.number().int().positive(),
          maxClosureBlobs: Pe.number().int().positive(),
          putConcurrency: Pe.number().int().min(1).max(32),
          parallelListing: Pe.boolean(),
          migrationAgentConcurrency: Pe.number().int().min(1).max(32),
          migrationReadBatchBlobs: Pe.number().int().min(1).max(64),
          migrationPutConcurrency: Pe.number().int().min(1).max(32),
          migrationCopyConcurrency: Pe.number().int().min(1).max(64),
          migrationExportCommandTimeoutMs: Pe.number().int().min(6e4).max(10 * 6e4),
          migrationHostWindowMs: Pe.number().int().min(6e4).max(45 * 6e4),
          migrationExportActivityTimeoutMs: Pe.number().int().min(6e4).max(30 * 6e4)
        }),
        grok_bot_temporal_harness_rollout: Pe.object({
          autoReviewEnforce: Pe.boolean()
        }),
        grok_bot_loop_detection: Pe.object({
          mode: Pe.enum(["off", "shadow", "on"])
        }),
        grok_bot_external_send_labeling_config: Pe.object({
          sampleRate: Pe.number().min(0).max(1),
          connectors: Pe.array(Pe.object({
            name: Pe.string().min(1),
            hosts: Pe.array(Pe.string().min(1)),
            sendTools: Pe.array(Pe.string().min(1)),
            participants: Pe.object({
              args: Pe.array(Pe.string().min(1)).min(1),
              ownerArgs: Pe.array(Pe.string().min(1)).optional()
            }).optional()
          })),
          firstPartySendTools: Pe.array(Pe.object({
            name: Pe.string().min(1),
            toolName: Pe.string().min(1)
          })).optional(),
          labelAutoReviewSends: Pe.boolean().optional(),
          autoReviewSendsSampleRate: Pe.number().min(0).max(1).optional(),
          subagentCommitOutcomeSampleRate: Pe.number().min(0).max(1).optional(),
          unsentSampleRate: Pe.number().min(0).max(1).optional(),
          skipSubagentDelegation: Pe.boolean().optional(),
          lowStakesReviewedSampleRate: Pe.number().min(0).max(1).optional()
        }),
        grok_bot_system_prompt_override: Pe.object({
          basePrompt: Pe.string()
        }),
        remote_workspace_readiness_config: Pe.object({
          healthcheck_timeout_ms: Pe.number().int().positive(),
          remote_extension_host_startup_grace_ms: Pe.number().int().nonnegative()
        }),
        ai_code_tracking_poll: Pe.object({
          interval_ms: Pe.number().int().positive()
        }),
        solidjs_stack_trace_limit: Pe.object({
          stackTraceLimitFloor: Pe.number().int().nonnegative()
        }),
        glass_remote_connection_dormancy_config: Pe.object({
          windowIdleMinutesToSuspend: Pe.number().int().nonnegative(),
          hiddenAgentMinutesToSuspend: Pe.number().int().nonnegative(),
          suspendWhileWindowFocused: Pe.boolean(),
          maxDormantQueuedMessages: Pe.number().int().positive(),
          maxDormantQueuedBytes: Pe.number().int().positive(),
          hardMaxDormantQueuedMessages: Pe.number().int().positive(),
          hardMaxDormantQueuedBytes: Pe.number().int().positive()
        }),
        idle_extension_host_killer_config: Pe.object({
          idleMinutesToKillExtensionHost: Pe.number().int().nonnegative(),
          freeMemoryPercentageToKillExtensionHost: Pe.number().min(0).max(100),
          killUserExtensionHost: Pe.boolean()
        }),
        marketplace_listing_config: Pe.object({
          rpcTimeoutMs: Pe.number().int().positive()
        }),
        shell_exec_output_backpressure_config: Pe.object({
          outputSuppressionWindowMs: Pe.number().int().positive(),
          outputSuppressionThresholdCharsPerSecond: Pe.number().int().positive(),
          outputSuppressionMinChars: Pe.number().int().positive(),
          outputLimiterFlushIntervalMs: Pe.number().int().positive(),
          outputLimiterMaxBufferedBytes: Pe.number().int().positive(),
          extHostMinBatchIntervalMs: Pe.number().int().positive(),
          extHostMaxBatchIntervalMs: Pe.number().int().positive(),
          extHostBytesPerIntervalStep: Pe.number().int().positive()
        }),
        editor_bugbot_config: Pe.object({
          model: Pe.string(),
          iterations: Pe.number(),
          agentic_iterations: Pe.number(),
          agentic_model: Pe.string(),
          deep_review_model: Pe.string(),
          context_lines: Pe.number()
        }),
        client_speculative_summarization_config: Pe.object({
          tokenUsageThresholdPercentage: Pe.number(),
          tolerancePercentage: Pe.number(),
          inflightMaxAgeMinutes: Pe.number(),
          speculativeStreamTimeoutMinutes: Pe.number()
        }),
        rate_limited_reconnect_message_config: Pe.object({
          message: Pe.string()
        }),
        new_conversation_ux_config: Pe.object({
          enable: Pe.boolean(),
          enabled_models: Pe.array(Pe.string()),
          force_enable_on_all_models: Pe.boolean(),
          group_text: Pe.boolean(),
          group_thinking: Pe.boolean(),
          group_todos: Pe.boolean(),
          group_edits: Pe.boolean(),
          smooth_stream_enable: Pe.boolean(),
          grouped_text_max_length: Pe.number(),
          grouped_text_max_length_composer_family: Pe.number(),
          tool_summary_mode: Pe.string(),
          nest_tool_blocks: Pe.boolean()
        }),
        meta_agent_config: Pe.object({
          meta_parent_model: Pe.string(),
          allow_subagent_followups: Pe.boolean(),
          enable_notes: Pe.boolean()
        }),
        task_card_tips: Pe.object({
          startup_tips: Pe.array(Pe.object({
            id: Pe.string(),
            text: Pe.string(),
            enabled: Pe.boolean().optional()
          }))
        }),
        product_tips_config: Pe.object({
          tips: Pe.array(Pe.object({
            id: Pe.string(),
            text: Pe.string(),
            targetSurfaces: Pe.array(Pe.enum(["editor", "glass"])).min(1)
          }).strict()),
          config: Pe.object({
            intervalMs: Pe.number().positive(),
            devIntervalMs: Pe.number().positive().optional(),
            minClientVersion: Pe.string()
          }).strict()
        }).strict(),
        agent_layout_migration: Pe.object({
          showSettings: Pe.boolean(),
          keepIsland: Pe.boolean(),
          sidebarLocation: Pe.enum(["left", "right", "user", "noop"])
        }),
        default_diff_mode: Pe.object({
          default_diff_mode: Pe.enum(["unified", "diffs"])
        }),
        switch_mode_tool_config: Pe.object({
          enabledForNal: Pe.boolean(),
          enabledForOal: Pe.boolean(),
          fromModes: Pe.array(Pe.string()),
          targetModes: Pe.array(Pe.string())
        }),
        mcp_auth_status_copy_config: Pe.object({
          authToolDescription: Pe.string(),
          errorStatusMessage: Pe.string(),
          needsAuthStatusMessageWithAuthTool: Pe.string()
        }),
        mcp_reconnect_config: Pnh,
        mcp_oauth_sweep_config: Pe.object({
          oauthAttemptTtlMs: Pe.number().min(6e4).max(10080 * 6e4),
          refreshLockTtlMs: Pe.number().min(2e3).max(12e4).nullish(),
          refreshLockMaxHoldMs: Pe.number().min(3e4).max(36e5).optional(),
          registrationLockTtlMs: Pe.number().min(2e3).max(12e4).nullish()
        }),
        mcp_oauth_refresh_policy: Pe.object({
          classifyBeforeWipe: Pe.boolean()
        }),
        mcp_oauth_loopback_redirect: Pe.object({
          enabled: Pe.boolean(),
          denylist: Pe.array(Pe.string()),
          ipv4Hosts: Pe.array(Pe.string()).optional()
        }),
        mcp_oauth_backend_redis_lock_config: Pe.object({
          operations: Pe.array(Pe.enum(["refresh", "registration"])),
          executorKinds: Pe.array(Pe.enum(["backendHttpMcp", "cloudAgent", "agentHost", "localIde", "remoteExtensionHost"])),
          providerAllowlist: Pe.array(Pe.string()),
          fallbackMode: Pe.enum(["fail_open", "fail_closed"]),
          refreshLockTtlMs: Pe.number().min(2e3).max(12e4),
          registrationLockTtlMs: Pe.number().min(2e3).max(12e4),
          waitPollIntervalMs: Pe.number().min(25).max(5e3),
          waitJitterMs: Pe.number().min(0).max(5e3),
          maxWaitMs: Pe.number().min(0).max(12e4)
        }),
        sand_pressure_cpu_profiler_config: Pe.object({
          sustainedPressureWindowMs: Pe.number(),
          profileDurationMs: Pe.number(),
          minIntervalMs: Pe.number(),
          maxRetainedProfiles: Pe.number()
        }),
        sand_stream_deadline_config: Pe.object({
          firstTokenDeadlineMs: Pe.number(),
          idleDeadlineMs: Pe.number()
        }),
        inline_diff_performance_config: Pe.object({
          maxDecorations: Pe.number()
        }),
        tray_refresh_config: Pe.object({
          enableMainProcessCloudRefresh: Pe.boolean().default(!1),
          activeIntervalMs: Pe.number().int().min(5e3).max(36e5),
          idleIntervalMs: Pe.number().int().min(5e3).max(36e5),
          emptyIntervalMs: Pe.number().int().min(5e3).max(36e5),
          engagementThrottleMs: Pe.number().int().min(1e3).max(6e4),
          menuCap: Pe.number().int().min(1).max(100),
          enablePoll: Pe.boolean(),
          enableEngagement: Pe.boolean(),
          enablePower: Pe.boolean()
        }),
        performance_events_config: Pe.object({
          enabled: Pe.boolean(),
          flushIntervalMs: Pe.number(),
          sampleRate: Pe.number(),
          maxScriptsPerLoaf: Pe.number(),
          maxBatchBytes: Pe.number(),
          loafThresholdMs: Pe.number(),
          maxEventsPerFlush: Pe.number()
        }),
        composer_sandboxing_promo: Pe.object({
          version: Pe.number()
        }),
        sandbox_default_network_allowlist: Pe.object({
          allowlist: Pe.array(Pe.string())
        }),
        playwright_log_configs: Pe.object({
          logSizeThreshold: Pe.number(),
          logPreviewLines: Pe.number(),
          logPreviewChars: Pe.number()
        }),
        privacy_mode_acknowledgement_onboarding: Pe.object({
          mode: Pe.enum(["off", "on_logged_in", "on"])
        }),
        tools_concurrency_config: Pe.object({
          tools: Pe.record(Pe.string(), Pe.object({
            ttl: Pe.number().optional(),
            maxConcurrent: Pe.number().optional()
          })),
          defaultTtl: Pe.number(),
          defaultMaxConcurrent: Pe.number()
        }),
        client_rg: Pe.object({
          num_threads: Pe.number(),
          fallback_num_threads: Pe.number(),
          use_batch_executor: Pe.boolean(),
          batch_executor_wait_ms: Pe.number()
        }),
        http2_ping_config: Pe.object({
          enabled: Pe.array(Pe.string()),
          pingIdleConnection: Pe.boolean().nullable(),
          pingIntervalMs: Pe.number().nullable(),
          pingTimeoutMs: Pe.number().nullable(),
          idleConnectionTimeoutMs: Pe.number().nullable()
        }),
        http2_agent_connection_pool_config: Pe.object({
          poolSize: Pe.number()
        }),
        http1_keepalive_config: Pe.object({
          keepAliveInitialDelayMs: Pe.number().nullable()
        }),
        nal_websocket_client_pool: Pe.object({
          maxConnections: Pe.number()
        }),
        ws_dark_durability_probe_config: Pe.object({
          idleHoldMs: Pe.number(),
          echoTimeoutMs: Pe.number(),
          concurrency: Pe.number()
        }),
        abort_controller_logging_config: Pe.object({
          sampling_rate: Pe.number()
        }),
        hooks_client_config: Pe.object({
          hooks_ready_timeout_ms: Pe.number()
        }),
        composer_hang_detection_config: Pe.object({
          thresholds_ms: Pe.array(Pe.number())
        }),
        composer_errors_without_button_support: Pe.object({
          error_type_denylist: Pe.array(Pe.string())
        }),
        nal_stall_detector_timeout_config: Pe.object({
          advisoryTimeoutMs: Pe.number(),
          failTimeoutMs: Pe.number()
        }),
        nal_request_context_blob_transport_config: Pe.object({
          mode: Pe.enum(["legacy", "dual", "ref_only"]),
          max_blob_bytes: Pe.number().int().positive(),
          max_inline_dynamic_bytes: Pe.number().int().positive()
        }),
        simulated_thinking_error_timeout: Pe.object({
          timeout_ms: Pe.number()
        }),
        agent_loop_phase_display: Pe.object({
          enabled: Pe.boolean(),
          min_display_threshold_ms: Pe.number()
        }),
        in_app_ads_dev_override_config: Pe.object({
          ad_id_to_show: Pe.string()
        }),
        in_app_ads_quiet_period_config: Pe.object({
          quiet_period_ms: Pe.number(),
          first_launch_quiet_period_ms: Pe.number()
        }),
        environment_setup_resume_config: Pe.object({
          max_resume_age_ms: Pe.number().int().min(vll).max(_ll)
        }),
        perf_monitor_control: Pe.object({
          enabled: Pe.boolean(),
          subsample_polling_rate_sec: Pe.number(),
          sample_polling_rate_min: Pe.number()
        }),
        glass_reactivated_user_routing_config: Pe.object({
          user_routing_enabled: Pe.boolean(),
          inactive_days: Pe.number(),
          ch_timeout_ms: Pe.number(),
          ch_cache_ttl_seconds: Pe.number(),
          local_routing_enabled: Pe.boolean()
        }),
        retry_interceptor_config: Pe.object({
          retriableErrors: Pe.array(Pe.object({
            code: Pe.string(),
            errorMessage: Pe.string().optional(),
            method: Pe.string().optional()
          }))
        }),
        retry_interceptor_params_config: Pe.object({
          maxRetries: Pe.number().nullish(),
          baseDelayMs: Pe.number().nullish(),
          maxDelayMs: Pe.number().nullish()
        }),
        text_delta_pacing_config: Pe.object({
          targetCharsPerFrame: Pe.number(),
          maxLagFrames: Pe.number(),
          barrierMaxWaitMs: Pe.number()
        }),
        extension_monitor_control: Pe.object({
          local_enabled: Pe.boolean(),
          backend_reporting_enabled: Pe.boolean(),
          network_diagnostics_reporting_enabled: Pe.boolean().optional(),
          subsample_polling_rate_sec: Pe.number(),
          sample_polling_rate_min: Pe.number()
        }),
        agent_memory_pressure_monitor: Pe.object({
          monitor_enabled: Pe.boolean(),
          low_memory_sustained_sec: Pe.number(),
          min_agent_process_age_sec: Pe.number(),
          low_memory_available_pct: Pe.number(),
          low_memory_available_abs_gb: Pe.number(),
          cpu_high_pct: Pe.number(),
          cpu_high_sustained_sec: Pe.number(),
          min_reported_cpu_pct: Pe.number()
        }),
        sand_process_metrics: Pe.object({
          local_enabled: Pe.boolean(),
          backend_reporting_enabled: Pe.boolean(),
          subsample_polling_rate_sec: Pe.number(),
          sample_polling_rate_min: Pe.number()
        }),
        sand_rpc_tracing: Pe.object({
          enabled: Pe.boolean(),
          sample_ratio: Pe.number()
        }),
        gc_trace_control: Pe.object({
          enabled: Pe.boolean(),
          drain_interval_sec: Pe.number()
        }),
        disable_infinite_cloud_agent_stream_retries: Pe.object({
          enabled: Pe.boolean()
        }),
        cloud_agent_shared_blob_cache: Pe.object({
          max_bytes: Pe.number()
        }),
        local_subagent_limits: Pe.object({
          maxRunning: Pe.number().int().positive()
        }),
        sand_min_client_version: Pe.object({
          min_version: Pe.string(),
          backend_min_version: Pe.string(),
          novnc_port_token_min_version: Pe.string(),
          hosted_mcp_oauth_callback_min_version: Pe.string(),
          max_age_days: Pe.number().int().min(0).catch(0)
        }),
        sand_mobile_version_support: Pe.object({
          min_recommended_build: Pe.number(),
          min_allowed_build: Pe.number(),
          update_url: Pe.string()
        }),
        sand_computer_use_playwright_config: Pe.object({
          modelId: Pe.string().min(1),
          maxMode: Pe.boolean(),
          parameters: Pe.array(Pe.object({
            id: Pe.string().min(1),
            value: Pe.string()
          }))
        }),
        grok_bot_conversation_size_limits: Pe.object({
          soft_limit_mb: Pe.number(),
          hard_limit_mb: Pe.number()
        }),
        sand_default_model: Pe.object({
          modelId: Pe.string(),
          maxMode: Pe.boolean(),
          parameters: Pe.array(Pe.object({
            id: Pe.string().min(1),
            value: Pe.string()
          }))
        }),
        sand_automations_model: Pe.object({
          modelId: Pe.string(),
          maxMode: Pe.boolean(),
          parameters: Pe.array(Pe.object({
            id: Pe.string().min(1),
            value: Pe.string()
          }))
        }),
        sand_feedback_prompt_config: Pe.object({
          enabled: Pe.boolean(),
          sample_rate_denominator: Pe.number(),
          cooldown_seconds: Pe.number(),
          signup_grace_seconds: Pe.number()
        }),
        agent_store_sync_client_config: Pe.object({
          sync_debounce_ms: Pe.number().int().min(250).max(36e5),
          idle_backoff_factor: Pe.number().min(1).max(4).optional(),
          sync_idle_max_ms: Pe.number().int().min(250).max(36e5).optional(),
          idle_quiesce_ms: Pe.number().int().min(0).max(36e5).optional(),
          large_target_ttl_ms: Pe.number().int().min(60 * 1e3).max(1440 * 60 * 1e3).optional(),
          sync_backoff_base_ms: Pe.number().int().min(100).max(36e5),
          sync_backoff_max_ms: Pe.number().int().min(100).max(36e5),
          project_sync_debounce_ms: Pe.number().int().min(250).max(36e5),
          project_sync_idle_max_ms: Pe.number().int().min(250).max(36e5).optional(),
          project_sync_backoff_base_ms: Pe.number().int().min(100).max(36e5),
          project_sync_backoff_max_ms: Pe.number().int().min(100).max(36e5),
          passive_retry_interval_ms: Pe.number().int().min(0).max(36e5),
          passive_index_poll_interval_ms: Pe.number().int().min(0).max(36e5),
          project_store_poll_interval_ms: Pe.number().int().min(250).max(36e5),
          path_refresh_min_interval_ms: Pe.number().int().min(0).max(36e5).optional(),
          project_notes_poll_interval_ms: Pe.number().int().min(1e3).max(36e5).optional(),
          max_file_size_bytes: Pe.number().int().min(1024).max(1024 * 1024 * 1024),
          token_refresh_buffer_ms: Pe.number().int().min(0).max(10 * 6e4),
          mint_terminal_denial_cache_ms: Pe.union([Pe.literal(0), Pe.number().int().min(6e4).max(1440 * 60 * 1e3)]).optional(),
          mint_honor_hint_on_backoff_codes: Pe.boolean().optional(),
          skip_denied_mount_sync: Pe.union([Pe.literal(0), Pe.literal(1)]).optional(),
          rpc_retry_max_attempts: Pe.number().int().min(1).max(10),
          rpc_retry_base_delay_ms: Pe.number().int().min(1).max(6e4),
          rpc_retry_max_delay_ms: Pe.number().int().min(1).max(5 * 6e4),
          rpc_retry_multiplier: Pe.number().min(1).max(10),
          token_refresh_jitter_ratio: Pe.union([Pe.literal(0), Pe.number().min(.05).max(.9)]).optional(),
          min_token_slack_ms: Pe.number().int().min(0).max(6e4).optional(),
          mint_retry_policy_version: Pe.union([Pe.literal(0), Pe.literal(1)]).optional(),
          mint_retry_max_attempts: Pe.number().int().min(1).max(5).optional(),
          mint_retry_base_delay_ms: Pe.number().int().min(1).max(1e4).optional(),
          mint_retry_max_delay_ms: Pe.number().int().min(1).max(6e4).optional(),
          mint_retry_budget_ratio: Pe.number().min(0).max(1).optional(),
          mint_retry_budget_floor: Pe.number().int().min(0).max(100).optional(),
          mint_transient_negative_cache_base_ms: Pe.number().int().min(100).max(10 * 6e4).optional(),
          mint_transient_negative_cache_max_ms: Pe.number().int().min(100).max(60 * 6e4).optional(),
          mint_gate_open_threshold: Pe.number().int().min(1).max(1e3).optional(),
          mint_gate_window_ms: Pe.number().int().min(1e3).max(10 * 6e4).optional(),
          mint_gate_open_base_ms: Pe.number().int().min(100).max(10 * 6e4).optional(),
          mint_gate_open_max_ms: Pe.number().int().min(100).max(60 * 6e4).optional(),
          rpc_timeout_ms: Pe.number().int().min(1e3).max(6e5),
          blob_idle_timeout_ms: Pe.union([Pe.literal(0), Pe.number().int().min(1e3).max(6e5)]),
          blob_connect_timeout_ms: Pe.union([Pe.literal(0), Pe.number().int().min(1e3).max(3e5)]).optional(),
          sync_round_timeout_ms: Pe.union([Pe.literal(0), Pe.number().int().min(3e4).max(36e5)]),
          sync_round_progress_timeout_ms: Pe.union([Pe.literal(0), Pe.number().int().min(3e4).max(36e5)]).optional(),
          sync_round_hard_cap_ms: Pe.union([Pe.literal(0), Pe.number().int().min(6e4).max(72e5)]).optional(),
          orphan_max_age_ms: Pe.union([Pe.literal(0), Pe.number().int().min(6e5).max(864e5)]).optional(),
          sync_round_unwind_timeout_ms: Pe.number().int().min(1e3).max(6e5),
          lock_release_failure_threshold: Pe.number().int().min(1).max(20),
          lock_release_failure_streak_threshold: Pe.number().int().min(0).max(100).optional(),
          lock_release_failure_streak_passive_ms: Pe.number().int().min(5e3).max(36e5).optional(),
          resume_gap_threshold_ms: Pe.union([Pe.literal(0), Pe.number().int().min(3e4).max(36e5)]),
          resume_detection_mode: Pe.enum(["mono_gap", "timer_lateness"]).optional(),
          dirty_passive_stalled_threshold_ms: Pe.union([Pe.literal(0), Pe.number().int().min(3e4).max(36e5)]),
          s3_concurrency: Pe.number().int().min(1).max(64),
          list_concurrency: Pe.number().int().min(1).max(64),
          list_walk_concurrency: Pe.number().int().min(1).max(64).optional(),
          hash_concurrency: Pe.number().int().min(1).max(64),
          presign_concurrency: Pe.number().int().min(1).max(64),
          queue_abort_releases_slot: Pe.boolean().optional(),
          abort_yielded_path_rounds: Pe.boolean().optional(),
          multipart_upload_threshold_bytes: Pe.number().int().min(5 * 1024 * 1024).max(1024 * 1024 * 1024),
          multipart_part_size_bytes: Pe.number().int().min(5 * 1024 * 1024).max(512 * 1024 * 1024),
          multipart_presign_window_size: Pe.number().int().min(1).max(32),
          pull_presign_window_size: Pe.number().int().min(1).max(1e3),
          multipart_complete_max_attempts: Pe.number().int().min(1).max(5),
          multipart_max_restarts: Pe.number().int().min(0).max(2),
          multipart_max_conflict_renames: Pe.number().int().min(0).max(2),
          multipart_max_expiry_refreshes: Pe.number().int().min(0).max(3),
          write_barrier_timeout_ms: Pe.number().int().min(0).max(6e4),
          scoped_reserved_slots: Pe.number().int().min(0).max(8),
          path_sync_request_poll_ms: Pe.number().int().min(0).max(6e4),
          path_sync_request_wait_poll_ms: Pe.number().int().min(1).max(6e4),
          exclusive_mutation_claim_poll_ms: Pe.number().int().min(50).max(6e4),
          shared_scheduler: Pe.boolean().optional(),
          periodic_coalesce_ms: Pe.number().int().min(250).max(3e4).optional(),
          remote_version_enabled: Pe.boolean().optional(),
          version_full_list_interval_ms: Pe.number().int().min(3600 * 1e3).max(10080 * 60 * 1e3).optional(),
          version_audit_sample_rate: Pe.number().min(0).max(1).optional(),
          version_probe_enabled: Pe.boolean().optional(),
          version_probe_max_entries: Pe.number().int().min(1).max(100).optional(),
          stale_store_root_max_idle_ms: Pe.number().int().min(0),
          store_root_id_fence: Pe.boolean().optional(),
          accept_same_volume_files_root_dev_renumber: Pe.boolean().optional(),
          index_closed_invalidates_session: Pe.boolean().optional(),
          store_eviction_mode: Pe.enum(["legacy_sweep", "off", "dry_run", "quarantine", "on"]).optional(),
          store_eviction_quarantine_ms: Pe.number().int().min(0).optional(),
          store_eviction_max_roots_per_run: Pe.number().int().min(1).optional(),
          store_eviction_max_hash_bytes_per_run: Pe.number().int().min(1).optional(),
          store_eviction_mark_ttl_ms: Pe.number().int().min(1e3).max(600 * 1e3).optional(),
          store_eviction_min_interval_ms: Pe.number().int().min(0).optional(),
          tombstone_full_refresh_rounds: Pe.number().int().min(1),
          tombstone_full_refresh_interval_ms: Pe.number().int().min(0),
          tombstone_prune_slack_ms: Pe.number().int().min(0),
          local_stat_fast_path: Pe.enum(["off", "posix", "all"]).optional(),
          push_order: Pe.enum(["scan", "size_asc"]).optional(),
          local_stat_fast_path_audit_rate: Pe.number().min(0).max(1).optional(),
          local_stat_racy_margin_ms: Pe.number().int().min(0).max(6e4).optional(),
          harness_recovery_policy: Pe.enum(["latch", "recover"]).optional(),
          harness_recovery_start_jitter_ms: Pe.number().int().min(0).max(3e5).optional(),
          harness_recovery_probe_base_ms: Pe.number().int().min(1e3).max(36e5).optional(),
          harness_recovery_probe_max_ms: Pe.number().int().min(1e3).max(36e5).optional(),
          harness_remembered_mounts_max: Pe.number().int().min(0).max(64).optional(),
          mount_policy: Pe.enum(["eager", "lazy"]).nullable().optional(),
          surfaces: Pe.record(Pe.string(), Pe.object({
            sync_debounce_ms: Pe.number().int().min(250).max(36e5).optional(),
            idle_backoff_factor: Pe.number().min(1).max(4).optional(),
            sync_idle_max_ms: Pe.number().int().min(250).max(36e5).optional(),
            idle_quiesce_ms: Pe.number().int().min(0).max(36e5).optional(),
            large_target_ttl_ms: Pe.number().int().min(60 * 1e3).max(1440 * 60 * 1e3).optional(),
            sync_backoff_base_ms: Pe.number().int().min(100).max(36e5).optional(),
            sync_backoff_max_ms: Pe.number().int().min(100).max(36e5).optional(),
            project_sync_debounce_ms: Pe.number().int().min(250).max(36e5).optional(),
            project_sync_idle_max_ms: Pe.number().int().min(250).max(36e5).optional(),
            project_sync_backoff_base_ms: Pe.number().int().min(100).max(36e5).optional(),
            project_sync_backoff_max_ms: Pe.number().int().min(100).max(36e5).optional(),
            passive_retry_interval_ms: Pe.number().int().min(0).max(36e5).optional(),
            passive_index_poll_interval_ms: Pe.number().int().min(0).max(36e5).optional(),
            project_store_poll_interval_ms: Pe.number().int().min(250).max(36e5).optional(),
            path_refresh_min_interval_ms: Pe.number().int().min(0).max(36e5).optional(),
            project_notes_poll_interval_ms: Pe.number().int().min(1e3).max(36e5).optional(),
            max_file_size_bytes: Pe.number().int().min(1024).max(1024 * 1024 * 1024).optional(),
            token_refresh_buffer_ms: Pe.number().int().min(0).max(10 * 6e4).optional(),
            mint_terminal_denial_cache_ms: Pe.union([Pe.literal(0), Pe.number().int().min(6e4).max(1440 * 60 * 1e3)]).optional(),
            mint_honor_hint_on_backoff_codes: Pe.boolean().optional(),
            skip_denied_mount_sync: Pe.union([Pe.literal(0), Pe.literal(1)]).optional(),
            rpc_retry_max_attempts: Pe.number().int().min(1).max(10).optional(),
            rpc_retry_base_delay_ms: Pe.number().int().min(1).max(6e4).optional(),
            rpc_retry_max_delay_ms: Pe.number().int().min(1).max(5 * 6e4).optional(),
            rpc_retry_multiplier: Pe.number().min(1).max(10).optional(),
            token_refresh_jitter_ratio: Pe.union([Pe.literal(0), Pe.number().min(.05).max(.9)]).optional(),
            min_token_slack_ms: Pe.number().int().min(0).max(6e4).optional(),
            mint_retry_policy_version: Pe.union([Pe.literal(0), Pe.literal(1)]).optional(),
            mint_retry_max_attempts: Pe.number().int().min(1).max(5).optional(),
            mint_retry_base_delay_ms: Pe.number().int().min(1).max(1e4).optional(),
            mint_retry_max_delay_ms: Pe.number().int().min(1).max(6e4).optional(),
            mint_retry_budget_ratio: Pe.number().min(0).max(1).optional(),
            mint_retry_budget_floor: Pe.number().int().min(0).max(100).optional(),
            mint_transient_negative_cache_base_ms: Pe.number().int().min(100).max(10 * 6e4).optional(),
            mint_transient_negative_cache_max_ms: Pe.number().int().min(100).max(60 * 6e4).optional(),
            mint_gate_open_threshold: Pe.number().int().min(1).max(1e3).optional(),
            mint_gate_window_ms: Pe.number().int().min(1e3).max(10 * 6e4).optional(),
            mint_gate_open_base_ms: Pe.number().int().min(100).max(10 * 6e4).optional(),
            mint_gate_open_max_ms: Pe.number().int().min(100).max(60 * 6e4).optional(),
            rpc_timeout_ms: Pe.number().int().min(1e3).max(6e5).optional(),
            blob_idle_timeout_ms: Pe.union([Pe.literal(0), Pe.number().int().min(1e3).max(6e5)]).optional(),
            blob_connect_timeout_ms: Pe.union([Pe.literal(0), Pe.number().int().min(1e3).max(3e5)]).optional(),
            sync_round_timeout_ms: Pe.union([Pe.literal(0), Pe.number().int().min(3e4).max(36e5)]).optional(),
            sync_round_progress_timeout_ms: Pe.union([Pe.literal(0), Pe.number().int().min(3e4).max(36e5)]).optional(),
            sync_round_hard_cap_ms: Pe.union([Pe.literal(0), Pe.number().int().min(6e4).max(72e5)]).optional(),
            orphan_max_age_ms: Pe.union([Pe.literal(0), Pe.number().int().min(6e5).max(864e5)]).optional(),
            sync_round_unwind_timeout_ms: Pe.number().int().min(1e3).max(6e5).optional(),
            lock_release_failure_threshold: Pe.number().int().min(1).max(20).optional(),
            lock_release_failure_streak_threshold: Pe.number().int().min(0).max(100).optional(),
            lock_release_failure_streak_passive_ms: Pe.number().int().min(5e3).max(36e5).optional(),
            resume_gap_threshold_ms: Pe.union([Pe.literal(0), Pe.number().int().min(3e4).max(36e5)]).optional(),
            resume_detection_mode: Pe.enum(["mono_gap", "timer_lateness"]).optional(),
            dirty_passive_stalled_threshold_ms: Pe.union([Pe.literal(0), Pe.number().int().min(3e4).max(36e5)]).optional(),
            s3_concurrency: Pe.number().int().min(1).max(64).optional(),
            list_concurrency: Pe.number().int().min(1).max(64).optional(),
            list_walk_concurrency: Pe.number().int().min(1).max(64).optional(),
            hash_concurrency: Pe.number().int().min(1).max(64).optional(),
            presign_concurrency: Pe.number().int().min(1).max(64).optional(),
            queue_abort_releases_slot: Pe.boolean().optional(),
            abort_yielded_path_rounds: Pe.boolean().optional(),
            multipart_upload_threshold_bytes: Pe.number().int().min(5 * 1024 * 1024).max(1024 * 1024 * 1024).optional(),
            multipart_part_size_bytes: Pe.number().int().min(5 * 1024 * 1024).max(512 * 1024 * 1024).optional(),
            multipart_presign_window_size: Pe.number().int().min(1).max(32).optional(),
            pull_presign_window_size: Pe.number().int().min(1).max(1e3).optional(),
            multipart_complete_max_attempts: Pe.number().int().min(1).max(5).optional(),
            multipart_max_restarts: Pe.number().int().min(0).max(2).optional(),
            multipart_max_conflict_renames: Pe.number().int().min(0).max(2).optional(),
            multipart_max_expiry_refreshes: Pe.number().int().min(0).max(3).optional(),
            write_barrier_timeout_ms: Pe.number().int().min(0).max(6e4).optional(),
            scoped_reserved_slots: Pe.number().int().min(0).max(8).optional(),
            path_sync_request_poll_ms: Pe.number().int().min(0).max(6e4).optional(),
            path_sync_request_wait_poll_ms: Pe.number().int().min(1).max(6e4).optional(),
            exclusive_mutation_claim_poll_ms: Pe.number().int().min(50).max(6e4).optional(),
            shared_scheduler: Pe.boolean().optional(),
            periodic_coalesce_ms: Pe.number().int().min(250).max(3e4).optional(),
            remote_version_enabled: Pe.boolean().optional(),
            version_full_list_interval_ms: Pe.number().int().min(3600 * 1e3).max(10080 * 60 * 1e3).optional(),
            version_audit_sample_rate: Pe.number().min(0).max(1).optional(),
            version_probe_enabled: Pe.boolean().optional(),
            version_probe_max_entries: Pe.number().int().min(1).max(100).optional(),
            stale_store_root_max_idle_ms: Pe.number().int().min(0).optional(),
            store_root_id_fence: Pe.boolean().optional(),
            accept_same_volume_files_root_dev_renumber: Pe.boolean().optional(),
            index_closed_invalidates_session: Pe.boolean().optional(),
            store_eviction_mode: Pe.enum(["legacy_sweep", "off", "dry_run", "quarantine", "on"]).optional(),
            store_eviction_quarantine_ms: Pe.number().int().min(0).optional(),
            store_eviction_max_roots_per_run: Pe.number().int().min(1).optional(),
            store_eviction_max_hash_bytes_per_run: Pe.number().int().min(1).optional(),
            store_eviction_mark_ttl_ms: Pe.number().int().min(1e3).max(600 * 1e3).optional(),
            store_eviction_min_interval_ms: Pe.number().int().min(0).optional(),
            tombstone_full_refresh_rounds: Pe.number().int().min(1).optional(),
            tombstone_full_refresh_interval_ms: Pe.number().int().min(0).optional(),
            tombstone_prune_slack_ms: Pe.number().int().min(0).optional(),
            local_stat_fast_path: Pe.enum(["off", "posix", "all"]).optional(),
            push_order: Pe.enum(["scan", "size_asc"]).optional(),
            local_stat_fast_path_audit_rate: Pe.number().min(0).max(1).optional(),
            local_stat_racy_margin_ms: Pe.number().int().min(0).max(6e4).optional(),
            harness_recovery_policy: Pe.enum(["latch", "recover"]).optional(),
            harness_recovery_start_jitter_ms: Pe.number().int().min(0).max(3e5).optional(),
            harness_recovery_probe_base_ms: Pe.number().int().min(1e3).max(36e5).optional(),
            harness_recovery_probe_max_ms: Pe.number().int().min(1e3).max(36e5).optional(),
            harness_remembered_mounts_max: Pe.number().int().min(0).max(64).optional(),
            mount_policy: Pe.enum(["eager", "lazy"]).nullable().optional()
          }).strict()).default({})
        }).strict(),
        local_subscription_mint_cache_config: Pe.object({
          mint_refresh_slack_ms: Pe.number().int().min(0).max(10 * 6e4),
          mint_failure_base_ms: Pe.number().int().min(100).max(6e4),
          mint_failure_max_ms: Pe.number().int().min(1e3).max(10 * 6e4),
          mint_failure_jitter: Pe.number().min(0).max(.5),
          mint_cache_max_conversations: Pe.number().int().min(16).max(4096)
        }),
        gemini_video_attachment_config: Pe.object({
          maxBytes: Pe.number().int().positive(),
          inlineMaxBytes: Pe.number().int().positive(),
          signedUrlMaxBytes: Pe.number().int().positive(),
          cloudMaxVideoAttachmentsPerRequest: Pe.number().int().nonnegative(),
          cloudMaxDocumentAttachmentsPerRequest: Pe.number().int().nonnegative(),
          localMaxVideoAttachmentsPerRequest: Pe.number().int().positive(),
          localMaxTotalInlineVideoBytesPerRequest: Pe.number().int().positive()
        }),
        background_composer_list_limit: Pe.object({
          limit: Pe.number()
        })