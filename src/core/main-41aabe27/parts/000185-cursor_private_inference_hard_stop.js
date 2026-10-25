cursor_private_inference_hard_stop: h.object({
          enabled: h.boolean(),
          instructionsUrl: h.string().nullish()
        }),
        mobile_iap_products: h.object({
          products: h.record(h.string(), h.enum(["pro", "pro_plus", "ultra"]))
        }),
        codebase_protection_reporting_config: h.object({
          report_interval_ms: h.number().int().positive(),
          jitter_fraction: h.number().min(0).max(1)
        }),
        agent_host_bridge_wait: h.object({
          initial_timeout_ms: h.number(),
          retry_timeout_ms: h.number(),
          max_attempts: h.number()
        }),
        agent_host_updater_timing: h.object({
          pollIntervalMs: h.number().nullable(),
          requestIdleTimeoutMs: h.number().nullable()
        }),
        composer_request_context_deadline: h.object({
          deadline_ms: h.number(),
          max_stale_age_ms: h.number()
        }),
        sand_working_state_warming_config: h.object({
          maxClosureBytes: h.number().int().positive(),
          maxClosureBlobs: h.number().int().positive(),
          putConcurrency: h.number().int().min(1).max(32),
          parallelListing: h.boolean(),
          migrationAgentConcurrency: h.number().int().min(1).max(32),
          migrationReadBatchBlobs: h.number().int().min(1).max(64),
          migrationPutConcurrency: h.number().int().min(1).max(32),
          migrationCopyConcurrency: h.number().int().min(1).max(64),
          migrationExportCommandTimeoutMs: h.number().int().min(6e4).max(10 * 6e4),
          migrationHostWindowMs: h.number().int().min(6e4).max(45 * 6e4),
          migrationExportActivityTimeoutMs: h.number().int().min(6e4).max(30 * 6e4)
        }),
        grok_bot_temporal_harness_rollout: h.object({
          autoReviewEnforce: h.boolean()
        }),
        grok_bot_loop_detection: h.object({
          mode: h.enum(["off", "shadow", "on"])
        }),
        grok_bot_external_send_labeling_config: h.object({
          sampleRate: h.number().min(0).max(1),
          connectors: h.array(h.object({
            name: h.string().min(1),
            hosts: h.array(h.string().min(1)),
            sendTools: h.array(h.string().min(1)),
            participants: h.object({
              args: h.array(h.string().min(1)).min(1),
              ownerArgs: h.array(h.string().min(1)).optional()
            }).optional()
          })),
          firstPartySendTools: h.array(h.object({
            name: h.string().min(1),
            toolName: h.string().min(1)
          })).optional(),
          labelAutoReviewSends: h.boolean().optional(),
          autoReviewSendsSampleRate: h.number().min(0).max(1).optional(),
          subagentCommitOutcomeSampleRate: h.number().min(0).max(1).optional(),
          unsentSampleRate: h.number().min(0).max(1).optional(),
          skipSubagentDelegation: h.boolean().optional(),
          lowStakesReviewedSampleRate: h.number().min(0).max(1).optional()
        }),
        grok_bot_system_prompt_override: h.object({
          basePrompt: h.string()
        }),
        remote_workspace_readiness_config: h.object({
          healthcheck_timeout_ms: h.number().int().positive(),
          remote_extension_host_startup_grace_ms: h.number().int().nonnegative()
        }),
        ai_code_tracking_poll: h.object({
          interval_ms: h.number().int().positive()
        }),
        solidjs_stack_trace_limit: h.object({
          stackTraceLimitFloor: h.number().int().nonnegative()
        }),
        glass_remote_connection_dormancy_config: h.object({
          windowIdleMinutesToSuspend: h.number().int().nonnegative(),
          hiddenAgentMinutesToSuspend: h.number().int().nonnegative(),
          suspendWhileWindowFocused: h.boolean(),
          maxDormantQueuedMessages: h.number().int().positive(),
          maxDormantQueuedBytes: h.number().int().positive(),
          hardMaxDormantQueuedMessages: h.number().int().positive(),
          hardMaxDormantQueuedBytes: h.number().int().positive()
        }),
        idle_extension_host_killer_config: h.object({
          idleMinutesToKillExtensionHost: h.number().int().nonnegative(),
          freeMemoryPercentageToKillExtensionHost: h.number().min(0).max(100),
          killUserExtensionHost: h.boolean()
        }),
        marketplace_listing_config: h.object({
          rpcTimeoutMs: h.number().int().positive()
        }),
        shell_exec_output_backpressure_config: h.object({
          outputSuppressionWindowMs: h.number().int().positive(),
          outputSuppressionThresholdCharsPerSecond: h.number().int().positive(),
          outputSuppressionMinChars: h.number().int().positive(),
          outputLimiterFlushIntervalMs: h.number().int().positive(),
          outputLimiterMaxBufferedBytes: h.number().int().positive(),
          extHostMinBatchIntervalMs: h.number().int().positive(),
          extHostMaxBatchIntervalMs: h.number().int().positive(),
          extHostBytesPerIntervalStep: h.number().int().positive()
        }),
        editor_bugbot_config: h.object({
          model: h.string(),
          iterations: h.number(),
          agentic_iterations: h.number(),
          agentic_model: h.string(),
          deep_review_model: h.string(),
          context_lines: h.number()
        }),
        client_speculative_summarization_config: h.object({
          tokenUsageThresholdPercentage: h.number(),
          tolerancePercentage: h.number(),
          inflightMaxAgeMinutes: h.number(),
          speculativeStreamTimeoutMinutes: h.number()
        }),
        rate_limited_reconnect_message_config: h.object({
          message: h.string()
        }),
        new_conversation_ux_config: h.object({
          enable: h.boolean(),
          enabled_models: h.array(h.string()),
          force_enable_on_all_models: h.boolean(),
          group_text: h.boolean(),
          group_thinking: h.boolean(),
          group_todos: h.boolean(),
          group_edits: h.boolean(),
          smooth_stream_enable: h.boolean(),
          grouped_text_max_length: h.number(),
          grouped_text_max_length_composer_family: h.number(),
          tool_summary_mode: h.string(),
          nest_tool_blocks: h.boolean()
        }),
        meta_agent_config: h.object({
          meta_parent_model: h.string(),
          allow_subagent_followups: h.boolean(),
          enable_notes: h.boolean()
        }),
        task_card_tips: h.object({
          startup_tips: h.array(h.object({
            id: h.string(),
            text: h.string(),
            enabled: h.boolean().optional()
          }))
        }),
        product_tips_config: h.object({
          tips: h.array(h.object({
            id: h.string(),
            text: h.string(),
            targetSurfaces: h.array(h.enum(["editor", "glass"])).min(1)
          }).strict()),
          config: h.object({
            intervalMs: h.number().positive(),
            devIntervalMs: h.number().positive().optional(),
            minClientVersion: h.string()
          }).strict()
        }).strict(),
        agent_layout_migration: h.object({
          showSettings: h.boolean(),
          keepIsland: h.boolean(),
          sidebarLocation: h.enum(["left", "right", "user", "noop"])
        }),
        default_diff_mode: h.object({
          default_diff_mode: h.enum(["unified", "diffs"])
        }),
        switch_mode_tool_config: h.object({
          enabledForNal: h.boolean(),
          enabledForOal: h.boolean(),
          fromModes: h.array(h.string()),
          targetModes: h.array(h.string())
        }),
        mcp_auth_status_copy_config: h.object({
          authToolDescription: h.string(),
          errorStatusMessage: h.string(),
          needsAuthStatusMessageWithAuthTool: h.string()
        }),
        mcp_reconnect_config: sTe,
        mcp_oauth_sweep_config: h.object({
          oauthAttemptTtlMs: h.number().min(6e4).max(10080 * 6e4),
          refreshLockTtlMs: h.number().min(2e3).max(12e4).nullish(),
          refreshLockMaxHoldMs: h.number().min(3e4).max(36e5).optional(),
          registrationLockTtlMs: h.number().min(2e3).max(12e4).nullish()
        }),
        mcp_oauth_refresh_policy: h.object({
          classifyBeforeWipe: h.boolean()
        }),
        mcp_oauth_loopback_redirect: h.object({
          enabled: h.boolean(),
          denylist: h.array(h.string()),
          ipv4Hosts: h.array(h.string()).optional()
        }),
        mcp_oauth_backend_redis_lock_config: h.object({
          operations: h.array(h.enum(["refresh", "registration"])),
          executorKinds: h.array(h.enum(["backendHttpMcp", "cloudAgent", "agentHost", "localIde", "remoteExtensionHost"])),
          providerAllowlist: h.array(h.string()),
          fallbackMode: h.enum(["fail_open", "fail_closed"]),
          refreshLockTtlMs: h.number().min(2e3).max(12e4),
          registrationLockTtlMs: h.number().min(2e3).max(12e4),
          waitPollIntervalMs: h.number().min(25).max(5e3),
          waitJitterMs: h.number().min(0).max(5e3),
          maxWaitMs: h.number().min(0).max(12e4)
        }),
        sand_pressure_cpu_profiler_config: h.object({
          sustainedPressureWindowMs: h.number(),
          profileDurationMs: h.number(),
          minIntervalMs: h.number(),
          maxRetainedProfiles: h.number()
        }),
        sand_stream_deadline_config: h.object({
          firstTokenDeadlineMs: h.number(),
          idleDeadlineMs: h.number()
        }),
        inline_diff_performance_config: h.object({
          maxDecorations: h.number()
        }),
        tray_refresh_config: h.object({
          enableMainProcessCloudRefresh: h.boolean().default(!1),
          activeIntervalMs: h.number().int().min(5e3).max(36e5),
          idleIntervalMs: h.number().int().min(5e3).max(36e5),
          emptyIntervalMs: h.number().int().min(5e3).max(36e5),
          engagementThrottleMs: h.number().int().min(1e3).max(6e4),
          menuCap: h.number().int().min(1).max(100),
          enablePoll: h.boolean(),
          enableEngagement: h.boolean(),
          enablePower: h.boolean()
        }),
        performance_events_config: h.object({
          enabled: h.boolean(),
          flushIntervalMs: h.number(),
          sampleRate: h.number(),
          maxScriptsPerLoaf: h.number(),
          maxBatchBytes: h.number(),
          loafThresholdMs: h.number(),
          maxEventsPerFlush: h.number()
        }),
        composer_sandboxing_promo: h.object({
          version: h.number()
        }),
        sandbox_default_network_allowlist: h.object({
          allowlist: h.array(h.string())
        }),
        playwright_log_configs: h.object({
          logSizeThreshold: h.number(),
          logPreviewLines: h.number(),
          logPreviewChars: h.number()
        }),
        privacy_mode_acknowledgement_onboarding: h.object({
          mode: h.enum(["off", "on_logged_in", "on"])
        }),
        tools_concurrency_config: h.object({
          tools: h.record(h.string(), h.object({
            ttl: h.number().optional(),
            maxConcurrent: h.number().optional()
          })),
          defaultTtl: h.number(),
          defaultMaxConcurrent: h.number()
        }),
        client_rg: h.object({
          num_threads: h.number(),
          fallback_num_threads: h.number(),
          use_batch_executor: h.boolean(),
          batch_executor_wait_ms: h.number()
        }),
        http2_ping_config: h.object({
          enabled: h.array(h.string()),
          pingIdleConnection: h.boolean().nullable(),
          pingIntervalMs: h.number().nullable(),
          pingTimeoutMs: h.number().nullable(),
          idleConnectionTimeoutMs: h.number().nullable()
        }),
        http2_agent_connection_pool_config: h.object({
          poolSize: h.number()
        }),
        http1_keepalive_config: h.object({
          keepAliveInitialDelayMs: h.number().nullable()
        }),
        nal_websocket_client_pool: h.object({
          maxConnections: h.number()
        }),
        ws_dark_durability_probe_config: h.object({
          idleHoldMs: h.number(),
          echoTimeoutMs: h.number(),
          concurrency: h.number()
        }),
        abort_controller_logging_config: h.object({
          sampling_rate: h.number()
        }),
        hooks_client_config: h.object({
          hooks_ready_timeout_ms: h.number()
        }),
        composer_hang_detection_config: h.object({
          thresholds_ms: h.array(h.number())
        }),
        composer_errors_without_button_support: h.object({
          error_type_denylist: h.array(h.string())
        }),
        nal_stall_detector_timeout_config: h.object({
          advisoryTimeoutMs: h.number(),
          failTimeoutMs: h.number()
        }),
        nal_request_context_blob_transport_config: h.object({
          mode: h.enum(["legacy", "dual", "ref_only"]),
          max_blob_bytes: h.number().int().positive(),
          max_inline_dynamic_bytes: h.number().int().positive()
        }),
        simulated_thinking_error_timeout: h.object({
          timeout_ms: h.number()
        }),
        agent_loop_phase_display: h.object({
          enabled: h.boolean(),
          min_display_threshold_ms: h.number()
        }),
        in_app_ads_dev_override_config: h.object({
          ad_id_to_show: h.string()
        }),
        in_app_ads_quiet_period_config: h.object({
          quiet_period_ms: h.number(),
          first_launch_quiet_period_ms: h.number()
        }),
        environment_setup_resume_config: h.object({
          max_resume_age_ms: h.number().int().min(sV).max(iV)
        }),
        perf_monitor_control: h.object({
          enabled: h.boolean(),
          subsample_polling_rate_sec: h.number(),
          sample_polling_rate_min: h.number()
        }),
        glass_reactivated_user_routing_config: h.object({
          user_routing_enabled: h.boolean(),
          inactive_days: h.number(),
          ch_timeout_ms: h.number(),
          ch_cache_ttl_seconds: h.number(),
          local_routing_enabled: h.boolean()
        }),
        retry_interceptor_config: h.object({
          retriableErrors: h.array(h.object({
            code: h.string(),
            errorMessage: h.string().optional(),
            method: h.string().optional()
          }))
        }),
        retry_interceptor_params_config: h.object({
          maxRetries: h.number().nullish(),
          baseDelayMs: h.number().nullish(),
          maxDelayMs: h.number().nullish()
        }),
        text_delta_pacing_config: h.object({
          targetCharsPerFrame: h.number(),
          maxLagFrames: h.number(),
          barrierMaxWaitMs: h.number()
        }),
        extension_monitor_control: h.object({
          local_enabled: h.boolean(),
          backend_reporting_enabled: h.boolean(),
          network_diagnostics_reporting_enabled: h.boolean().optional(),
          subsample_polling_rate_sec: h.number(),
          sample_polling_rate_min: h.number()
        }),
        agent_memory_pressure_monitor: h.object({
          monitor_enabled: h.boolean(),
          low_memory_sustained_sec: h.number(),
          min_agent_process_age_sec: h.number(),
          low_memory_available_pct: h.number(),
          low_memory_available_abs_gb: h.number(),
          cpu_high_pct: h.number(),
          cpu_high_sustained_sec: h.number(),
          min_reported_cpu_pct: h.number()
        }),
        sand_process_metrics: h.object({
          local_enabled: h.boolean(),
          backend_reporting_enabled: h.boolean(),
          subsample_polling_rate_sec: h.number(),
          sample_polling_rate_min: h.number()
        }),
        sand_rpc_tracing: h.object({
          enabled: h.boolean(),
          sample_ratio: h.number()
        }),
        gc_trace_control: h.object({
          enabled: h.boolean(),
          drain_interval_sec: h.number()
        }),
        disable_infinite_cloud_agent_stream_retries: h.object({
          enabled: h.boolean()
        }),
        cloud_agent_shared_blob_cache: h.object({
          max_bytes: h.number()
        }),
        local_subagent_limits: h.object({
          maxRunning: h.number().int().positive()
        }),
        sand_min_client_version: h.object({
          min_version: h.string(),
          backend_min_version: h.string(),
          novnc_port_token_min_version: h.string(),
          hosted_mcp_oauth_callback_min_version: h.string(),
          max_age_days: h.number().int().min(0).catch(0)
        }),
        sand_mobile_version_support: h.object({
          min_recommended_build: h.number(),
          min_allowed_build: h.number(),
          update_url: h.string()
        }),
        sand_computer_use_playwright_config: h.object({
          modelId: h.string().min(1),
          maxMode: h.boolean(),
          parameters: h.array(h.object({
            id: h.string().min(1),
            value: h.string()
          }))
        }),
        grok_bot_conversation_size_limits: h.object({
          soft_limit_mb: h.number(),
          hard_limit_mb: h.number()
        }),
        sand_default_model: h.object({
          modelId: h.string(),
          maxMode: h.boolean(),
          parameters: h.array(h.object({
            id: h.string().min(1),
            value: h.string()
          }))
        }),
        sand_automations_model: h.object({
          modelId: h.string(),
          maxMode: h.boolean(),
          parameters: h.array(h.object({
            id: h.string().min(1),
            value: h.string()
          }))
        }),
        sand_feedback_prompt_config: h.object({
          enabled: h.boolean(),
          sample_rate_denominator: h.number(),
          cooldown_seconds: h.number(),
          signup_grace_seconds: h.number()
        }),
        agent_store_sync_client_config: h.object({
          sync_debounce_ms: h.number().int().min(250).max(36e5),
          idle_backoff_factor: h.number().min(1).max(4).optional(),
          sync_idle_max_ms: h.number().int().min(250).max(36e5).optional(),
          idle_quiesce_ms: h.number().int().min(0).max(36e5).optional(),
          large_target_ttl_ms: h.number().int().min(60 * 1e3).max(1440 * 60 * 1e3).optional(),
          sync_backoff_base_ms: h.number().int().min(100).max(36e5),
          sync_backoff_max_ms: h.number().int().min(100).max(36e5),
          project_sync_debounce_ms: h.number().int().min(250).max(36e5),
          project_sync_idle_max_ms: h.number().int().min(250).max(36e5).optional(),
          project_sync_backoff_base_ms: h.number().int().min(100).max(36e5),
          project_sync_backoff_max_ms: h.number().int().min(100).max(36e5),
          passive_retry_interval_ms: h.number().int().min(0).max(36e5),
          passive_index_poll_interval_ms: h.number().int().min(0).max(36e5),
          project_store_poll_interval_ms: h.number().int().min(250).max(36e5),
          path_refresh_min_interval_ms: h.number().int().min(0).max(36e5).optional(),
          project_notes_poll_interval_ms: h.number().int().min(1e3).max(36e5).optional(),
          max_file_size_bytes: h.number().int().min(1024).max(1024 * 1024 * 1024),
          token_refresh_buffer_ms: h.number().int().min(0).max(10 * 6e4),
          mint_terminal_denial_cache_ms: h.union([h.literal(0), h.number().int().min(6e4).max(1440 * 60 * 1e3)]).optional(),
          mint_honor_hint_on_backoff_codes: h.boolean().optional(),
          skip_denied_mount_sync: h.union([h.literal(0), h.literal(1)]).optional(),
          rpc_retry_max_attempts: h.number().int().min(1).max(10),
          rpc_retry_base_delay_ms: h.number().int().min(1).max(6e4),
          rpc_retry_max_delay_ms: h.number().int().min(1).max(5 * 6e4),
          rpc_retry_multiplier: h.number().min(1).max(10),
          token_refresh_jitter_ratio: h.union([h.literal(0), h.number().min(.05).max(.9)]).optional(),
          min_token_slack_ms: h.number().int().min(0).max(6e4).optional(),
          mint_retry_policy_version: h.union([h.literal(0), h.literal(1)]).optional(),
          mint_retry_max_attempts: h.number().int().min(1).max(5).optional(),
          mint_retry_base_delay_ms: h.number().int().min(1).max(1e4).optional(),
          mint_retry_max_delay_ms: h.number().int().min(1).max(6e4).optional(),
          mint_retry_budget_ratio: h.number().min(0).max(1).optional(),
          mint_retry_budget_floor: h.number().int().min(0).max(100).optional(),
          mint_transient_negative_cache_base_ms: h.number().int().min(100).max(10 * 6e4).optional(),
          mint_transient_negative_cache_max_ms: h.number().int().min(100).max(60 * 6e4).optional(),
          mint_gate_open_threshold: h.number().int().min(1).max(1e3).optional(),
          mint_gate_window_ms: h.number().int().min(1e3).max(10 * 6e4).optional(),
          mint_gate_open_base_ms: h.number().int().min(100).max(10 * 6e4).optional(),
          mint_gate_open_max_ms: h.number().int().min(100).max(60 * 6e4).optional(),
          rpc_timeout_ms: h.number().int().min(1e3).max(6e5),
          blob_idle_timeout_ms: h.union([h.literal(0), h.number().int().min(1e3).max(6e5)]),
          blob_connect_timeout_ms: h.union([h.literal(0), h.number().int().min(1e3).max(3e5)]).optional(),
          sync_round_timeout_ms: h.union([h.literal(0), h.number().int().min(3e4).max(36e5)]),
          sync_round_progress_timeout_ms: h.union([h.literal(0), h.number().int().min(3e4).max(36e5)]).optional(),
          sync_round_hard_cap_ms: h.union([h.literal(0), h.number().int().min(6e4).max(72e5)]).optional(),
          orphan_max_age_ms: h.union([h.literal(0), h.number().int().min(6e5).max(864e5)]).optional(),
          sync_round_unwind_timeout_ms: h.number().int().min(1e3).max(6e5),
          lock_release_failure_threshold: h.number().int().min(1).max(20),
          lock_release_failure_streak_threshold: h.number().int().min(0).max(100).optional(),
          lock_release_failure_streak_passive_ms: h.number().int().min(5e3).max(36e5).optional(),
          resume_gap_threshold_ms: h.union([h.literal(0), h.number().int().min(3e4).max(36e5)]),
          resume_detection_mode: h.enum(["mono_gap", "timer_lateness"]).optional(),
          dirty_passive_stalled_threshold_ms: h.union([h.literal(0), h.number().int().min(3e4).max(36e5)]),
          s3_concurrency: h.number().int().min(1).max(64),
          list_concurrency: h.number().int().min(1).max(64),
          list_walk_concurrency: h.number().int().min(1).max(64).optional(),
          hash_concurrency: h.number().int().min(1).max(64),
          presign_concurrency: h.number().int().min(1).max(64),
          queue_abort_releases_slot: h.boolean().optional(),
          abort_yielded_path_rounds: h.boolean().optional(),
          multipart_upload_threshold_bytes: h.number().int().min(5 * 1024 * 1024).max(1024 * 1024 * 1024),
          multipart_part_size_bytes: h.number().int().min(5 * 1024 * 1024).max(512 * 1024 * 1024),
          multipart_presign_window_size: h.number().int().min(1).max(32),
          pull_presign_window_size: h.number().int().min(1).max(1e3),
          multipart_complete_max_attempts: h.number().int().min(1).max(5),
          multipart_max_restarts: h.number().int().min(0).max(2),
          multipart_max_conflict_renames: h.number().int().min(0).max(2),
          multipart_max_expiry_refreshes: h.number().int().min(0).max(3),
          write_barrier_timeout_ms: h.number().int().min(0).max(6e4),
          scoped_reserved_slots: h.number().int().min(0).max(8),
          path_sync_request_poll_ms: h.number().int().min(0).max(6e4),
          path_sync_request_wait_poll_ms: h.number().int().min(1).max(6e4),
          exclusive_mutation_claim_poll_ms: h.number().int().min(50).max(6e4),
          shared_scheduler: h.boolean().optional(),
          periodic_coalesce_ms: h.number().int().min(250).max(3e4).optional(),
          remote_version_enabled: h.boolean().optional(),
          version_full_list_interval_ms: h.number().int().min(3600 * 1e3).max(10080 * 60 * 1e3).optional(),
          version_audit_sample_rate: h.number().min(0).max(1).optional(),
          version_probe_enabled: h.boolean().optional(),
          version_probe_max_entries: h.number().int().min(1).max(100).optional(),
          stale_store_root_max_idle_ms: h.number().int().min(0),
          store_root_id_fence: h.boolean().optional(),
          accept_same_volume_files_root_dev_renumber: h.boolean().optional(),
          index_closed_invalidates_session: h.boolean().optional(),
          store_eviction_mode: h.enum(["legacy_sweep", "off", "dry_run", "quarantine", "on"]).optional(),
          store_eviction_quarantine_ms: h.number().int().min(0).optional(),
          store_eviction_max_roots_per_run: h.number().int().min(1).optional(),
          store_eviction_max_hash_bytes_per_run: h.number().int().min(1).optional(),
          store_eviction_mark_ttl_ms: h.number().int().min(1e3).max(600 * 1e3).optional(),
          store_eviction_min_interval_ms: h.number().int().min(0).optional(),
          tombstone_full_refresh_rounds: h.number().int().min(1),
          tombstone_full_refresh_interval_ms: h.number().int().min(0),
          tombstone_prune_slack_ms: h.number().int().min(0),
          local_stat_fast_path: h.enum(["off", "posix", "all"]).optional(),
          push_order: h.enum(["scan", "size_asc"]).optional(),
          local_stat_fast_path_audit_rate: h.number().min(0).max(1).optional(),
          local_stat_racy_margin_ms: h.number().int().min(0).max(6e4).optional(),
          harness_recovery_policy: h.enum(["latch", "recover"]).optional(),
          harness_recovery_start_jitter_ms: h.number().int().min(0).max(3e5).optional(),
          harness_recovery_probe_base_ms: h.number().int().min(1e3).max(36e5).optional(),
          harness_recovery_probe_max_ms: h.number().int().min(1e3).max(36e5).optional(),
          harness_remembered_mounts_max: h.number().int().min(0).max(64).optional(),
          mount_policy: h.enum(["eager", "lazy"]).nullable().optional(),
          surfaces: h.record(h.string(), h.object({
            sync_debounce_ms: h.number().int().min(250).max(36e5).optional(),
            idle_backoff_factor: h.number().min(1).max(4).optional(),
            sync_idle_max_ms: h.number().int().min(250).max(36e5).optional(),
            idle_quiesce_ms: h.number().int().min(0).max(36e5).optional(),
            large_target_ttl_ms: h.number().int().min(60 * 1e3).max(1440 * 60 * 1e3).optional(),
            sync_backoff_base_ms: h.number().int().min(100).max(36e5).optional(),
            sync_backoff_max_ms: h.number().int().min(100).max(36e5).optional(),
            project_sync_debounce_ms: h.number().int().min(250).max(36e5).optional(),
            project_sync_idle_max_ms: h.number().int().min(250).max(36e5).optional(),
            project_sync_backoff_base_ms: h.number().int().min(100).max(36e5).optional(),
            project_sync_backoff_max_ms: h.number().int().min(100).max(36e5).optional(),
            passive_retry_interval_ms: h.number().int().min(0).max(36e5).optional(),
            passive_index_poll_interval_ms: h.number().int().min(0).max(36e5).optional(),
            project_store_poll_interval_ms: h.number().int().min(250).max(36e5).optional(),
            path_refresh_min_interval_ms: h.number().int().min(0).max(36e5).optional(),
            project_notes_poll_interval_ms: h.number().int().min(1e3).max(36e5).optional(),
            max_file_size_bytes: h.number().int().min(1024).max(1024 * 1024 * 1024).optional(),
            token_refresh_buffer_ms: h.number().int().min(0).max(10 * 6e4).optional(),
            mint_terminal_denial_cache_ms: h.union([h.literal(0), h.number().int().min(6e4).max(1440 * 60 * 1e3)]).optional(),
            mint_honor_hint_on_backoff_codes: h.boolean().optional(),
            skip_denied_mount_sync: h.union([h.literal(0), h.literal(1)]).optional(),
            rpc_retry_max_attempts: h.number().int().min(1).max(10).optional(),
            rpc_retry_base_delay_ms: h.number().int().min(1).max(6e4).optional(),
            rpc_retry_max_delay_ms: h.number().int().min(1).max(5 * 6e4).optional(),
            rpc_retry_multiplier: h.number().min(1).max(10).optional(),
            token_refresh_jitter_ratio: h.union([h.literal(0), h.number().min(.05).max(.9)]).optional(),
            min_token_slack_ms: h.number().int().min(0).max(6e4).optional(),
            mint_retry_policy_version: h.union([h.literal(0), h.literal(1)]).optional(),
            mint_retry_max_attempts: h.number().int().min(1).max(5).optional(),
            mint_retry_base_delay_ms: h.number().int().min(1).max(1e4).optional(),
            mint_retry_max_delay_ms: h.number().int().min(1).max(6e4).optional(),
            mint_retry_budget_ratio: h.number().min(0).max(1).optional(),
            mint_retry_budget_floor: h.number().int().min(0).max(100).optional(),
            mint_transient_negative_cache_base_ms: h.number().int().min(100).max(10 * 6e4).optional(),
            mint_transient_negative_cache_max_ms: h.number().int().min(100).max(60 * 6e4).optional(),
            mint_gate_open_threshold: h.number().int().min(1).max(1e3).optional(),
            mint_gate_window_ms: h.number().int().min(1e3).max(10 * 6e4).optional(),
            mint_gate_open_base_ms: h.number().int().min(100).max(10 * 6e4).optional(),
            mint_gate_open_max_ms: h.number().int().min(100).max(60 * 6e4).optional(),
            rpc_timeout_ms: h.number().int().min(1e3).max(6e5).optional(),
            blob_idle_timeout_ms: h.union([h.literal(0), h.number().int().min(1e3).max(6e5)]).optional(),
            blob_connect_timeout_ms: h.union([h.literal(0), h.number().int().min(1e3).max(3e5)]).optional(),
            sync_round_timeout_ms: h.union([h.literal(0), h.number().int().min(3e4).max(36e5)]).optional(),
            sync_round_progress_timeout_ms: h.union([h.literal(0), h.number().int().min(3e4).max(36e5)]).optional(),
            sync_round_hard_cap_ms: h.union([h.literal(0), h.number().int().min(6e4).max(72e5)]).optional(),
            orphan_max_age_ms: h.union([h.literal(0), h.number().int().min(6e5).max(864e5)]).optional(),
            sync_round_unwind_timeout_ms: h.number().int().min(1e3).max(6e5).optional(),
            lock_release_failure_threshold: h.number().int().min(1).max(20).optional(),
            lock_release_failure_streak_threshold: h.number().int().min(0).max(100).optional(),
            lock_release_failure_streak_passive_ms: h.number().int().min(5e3).max(36e5).optional(),
            resume_gap_threshold_ms: h.union([h.literal(0), h.number().int().min(3e4).max(36e5)]).optional(),
            resume_detection_mode: h.enum(["mono_gap", "timer_lateness"]).optional(),
            dirty_passive_stalled_threshold_ms: h.union([h.literal(0), h.number().int().min(3e4).max(36e5)]).optional(),
            s3_concurrency: h.number().int().min(1).max(64).optional(),
            list_concurrency: h.number().int().min(1).max(64).optional(),
            list_walk_concurrency: h.number().int().min(1).max(64).optional(),
            hash_concurrency: h.number().int().min(1).max(64).optional(),
            presign_concurrency: h.number().int().min(1).max(64).optional(),
            queue_abort_releases_slot: h.boolean().optional(),
            abort_yielded_path_rounds: h.boolean().optional(),
            multipart_upload_threshold_bytes: h.number().int().min(5 * 1024 * 1024).max(1024 * 1024 * 1024).optional(),
            multipart_part_size_bytes: h.number().int().min(5 * 1024 * 1024).max(512 * 1024 * 1024).optional(),
            multipart_presign_window_size: h.number().int().min(1).max(32).optional(),
            pull_presign_window_size: h.number().int().min(1).max(1e3).optional(),
            multipart_complete_max_attempts: h.number().int().min(1).max(5).optional(),
            multipart_max_restarts: h.number().int().min(0).max(2).optional(),
            multipart_max_conflict_renames: h.number().int().min(0).max(2).optional(),
            multipart_max_expiry_refreshes: h.number().int().min(0).max(3).optional(),
            write_barrier_timeout_ms: h.number().int().min(0).max(6e4).optional(),
            scoped_reserved_slots: h.number().int().min(0).max(8).optional(),
            path_sync_request_poll_ms: h.number().int().min(0).max(6e4).optional(),
            path_sync_request_wait_poll_ms: h.number().int().min(1).max(6e4).optional(),
            exclusive_mutation_claim_poll_ms: h.number().int().min(50).max(6e4).optional(),
            shared_scheduler: h.boolean().optional(),
            periodic_coalesce_ms: h.number().int().min(250).max(3e4).optional(),
            remote_version_enabled: h.boolean().optional(),
            version_full_list_interval_ms: h.number().int().min(3600 * 1e3).max(10080 * 60 * 1e3).optional(),
            version_audit_sample_rate: h.number().min(0).max(1).optional(),
            version_probe_enabled: h.boolean().optional(),
            version_probe_max_entries: h.number().int().min(1).max(100).optional(),
            stale_store_root_max_idle_ms: h.number().int().min(0).optional(),
            store_root_id_fence: h.boolean().optional(),
            accept_same_volume_files_root_dev_renumber: h.boolean().optional(),
            index_closed_invalidates_session: h.boolean().optional(),
            store_eviction_mode: h.enum(["legacy_sweep", "off", "dry_run", "quarantine", "on"]).optional(),
            store_eviction_quarantine_ms: h.number().int().min(0).optional(),
            store_eviction_max_roots_per_run: h.number().int().min(1).optional(),
            store_eviction_max_hash_bytes_per_run: h.number().int().min(1).optional(),
            store_eviction_mark_ttl_ms: h.number().int().min(1e3).max(600 * 1e3).optional(),
            store_eviction_min_interval_ms: h.number().int().min(0).optional(),
            tombstone_full_refresh_rounds: h.number().int().min(1).optional(),
            tombstone_full_refresh_interval_ms: h.number().int().min(0).optional(),
            tombstone_prune_slack_ms: h.number().int().min(0).optional(),
            local_stat_fast_path: h.enum(["off", "posix", "all"]).optional(),
            push_order: h.enum(["scan", "size_asc"]).optional(),
            local_stat_fast_path_audit_rate: h.number().min(0).max(1).optional(),
            local_stat_racy_margin_ms: h.number().int().min(0).max(6e4).optional(),
            harness_recovery_policy: h.enum(["latch", "recover"]).optional(),
            harness_recovery_start_jitter_ms: h.number().int().min(0).max(3e5).optional(),
            harness_recovery_probe_base_ms: h.number().int().min(1e3).max(36e5).optional(),
            harness_recovery_probe_max_ms: h.number().int().min(1e3).max(36e5).optional(),
            harness_remembered_mounts_max: h.number().int().min(0).max(64).optional(),
            mount_policy: h.enum(["eager", "lazy"]).nullable().optional()
          }).strict()).default({})
        }).strict(),
        local_subscription_mint_cache_config: h.object({
          mint_refresh_slack_ms: h.number().int().min(0).max(10 * 6e4),
          mint_failure_base_ms: h.number().int().min(100).max(6e4),
          mint_failure_max_ms: h.number().int().min(1e3).max(10 * 6e4),
          mint_failure_jitter: h.number().min(0).max(.5),
          mint_cache_max_conversations: h.number().int().min(16).max(4096)
        }),
        gemini_video_attachment_config: h.object({
          maxBytes: h.number().int().positive(),
          inlineMaxBytes: h.number().int().positive(),
          signedUrlMaxBytes: h.number().int().positive(),
          cloudMaxVideoAttachmentsPerRequest: h.number().int().nonnegative(),
          cloudMaxDocumentAttachmentsPerRequest: h.number().int().nonnegative(),
          localMaxVideoAttachmentsPerRequest: h.number().int().positive(),
          localMaxTotalInlineVideoBytesPerRequest: h.number().int().positive()
        }),
        background_composer_list_limit: h.object({
          limit: h.number()
        }),
        switch_to_model_slug_config: h.object({
          modelSlug: h.string(),
          modelIdWithParams: h.object({
            modelId: h.string(),
            params: h.array(h.object({
              id: h.string(),
              value: h.string()
            }))
          })
        }),
        debug_mode_ui_instructions_config: h.object({
          proceed_instructions: h.string(),
          mark_fixed_instructions: h.string()
        }),
        user_intent_config: h.object({
          maxChatsToRead: h.number(),
          maxProjectsToGroup: h.number(),
          model: h.string(),
          promptTemplate: h.string(),
          secondStepPromptTemplate: h.string()
        }),
        browser_default_url_config: h.object({
          defaultUrl: h.string()
        })