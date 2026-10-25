cursor_private_inference_hard_stop: Ge.object({
          enabled: Ge.boolean(),
          instructionsUrl: Ge.string().nullish()
        }),
        mobile_iap_products: Ge.object({
          products: Ge.record(Ge.string(), Ge.enum(["pro", "pro_plus", "ultra"]))
        }),
        codebase_protection_reporting_config: Ge.object({
          report_interval_ms: Ge.number().int().positive(),
          jitter_fraction: Ge.number().min(0).max(1)
        }),
        agent_host_bridge_wait: Ge.object({
          initial_timeout_ms: Ge.number(),
          retry_timeout_ms: Ge.number(),
          max_attempts: Ge.number()
        }),
        agent_host_updater_timing: Ge.object({
          pollIntervalMs: Ge.number().nullable(),
          requestIdleTimeoutMs: Ge.number().nullable()
        }),
        composer_request_context_deadline: Ge.object({
          deadline_ms: Ge.number(),
          max_stale_age_ms: Ge.number()
        }),
        sand_working_state_warming_config: Ge.object({
          maxClosureBytes: Ge.number().int().positive(),
          maxClosureBlobs: Ge.number().int().positive(),
          putConcurrency: Ge.number().int().min(1).max(32),
          parallelListing: Ge.boolean(),
          migrationAgentConcurrency: Ge.number().int().min(1).max(32),
          migrationReadBatchBlobs: Ge.number().int().min(1).max(64),
          migrationPutConcurrency: Ge.number().int().min(1).max(32),
          migrationCopyConcurrency: Ge.number().int().min(1).max(64),
          migrationExportCommandTimeoutMs: Ge.number().int().min(6e4).max(10 * 6e4),
          migrationHostWindowMs: Ge.number().int().min(6e4).max(45 * 6e4),
          migrationExportActivityTimeoutMs: Ge.number().int().min(6e4).max(30 * 6e4)
        }),
        grok_bot_temporal_harness_rollout: Ge.object({
          autoReviewEnforce: Ge.boolean()
        }),
        grok_bot_loop_detection: Ge.object({
          mode: Ge.enum(["off", "shadow", "on"])
        }),
        grok_bot_external_send_labeling_config: Ge.object({
          sampleRate: Ge.number().min(0).max(1),
          connectors: Ge.array(Ge.object({
            name: Ge.string().min(1),
            hosts: Ge.array(Ge.string().min(1)),
            sendTools: Ge.array(Ge.string().min(1)),
            participants: Ge.object({
              args: Ge.array(Ge.string().min(1)).min(1),
              ownerArgs: Ge.array(Ge.string().min(1)).optional()
            }).optional()
          })),
          firstPartySendTools: Ge.array(Ge.object({
            name: Ge.string().min(1),
            toolName: Ge.string().min(1)
          })).optional(),
          labelAutoReviewSends: Ge.boolean().optional(),
          autoReviewSendsSampleRate: Ge.number().min(0).max(1).optional(),
          subagentCommitOutcomeSampleRate: Ge.number().min(0).max(1).optional(),
          unsentSampleRate: Ge.number().min(0).max(1).optional(),
          skipSubagentDelegation: Ge.boolean().optional(),
          lowStakesReviewedSampleRate: Ge.number().min(0).max(1).optional()
        }),
        grok_bot_system_prompt_override: Ge.object({
          basePrompt: Ge.string()
        }),
        remote_workspace_readiness_config: Ge.object({
          healthcheck_timeout_ms: Ge.number().int().positive(),
          remote_extension_host_startup_grace_ms: Ge.number().int().nonnegative()
        }),
        ai_code_tracking_poll: Ge.object({
          interval_ms: Ge.number().int().positive()
        }),
        solidjs_stack_trace_limit: Ge.object({
          stackTraceLimitFloor: Ge.number().int().nonnegative()
        }),
        glass_remote_connection_dormancy_config: Ge.object({
          windowIdleMinutesToSuspend: Ge.number().int().nonnegative(),
          hiddenAgentMinutesToSuspend: Ge.number().int().nonnegative(),
          suspendWhileWindowFocused: Ge.boolean(),
          maxDormantQueuedMessages: Ge.number().int().positive(),
          maxDormantQueuedBytes: Ge.number().int().positive(),
          hardMaxDormantQueuedMessages: Ge.number().int().positive(),
          hardMaxDormantQueuedBytes: Ge.number().int().positive()
        }),
        idle_extension_host_killer_config: Ge.object({
          idleMinutesToKillExtensionHost: Ge.number().int().nonnegative(),
          freeMemoryPercentageToKillExtensionHost: Ge.number().min(0).max(100),
          killUserExtensionHost: Ge.boolean()
        }),
        marketplace_listing_config: Ge.object({
          rpcTimeoutMs: Ge.number().int().positive()
        }),
        shell_exec_output_backpressure_config: Ge.object({
          outputSuppressionWindowMs: Ge.number().int().positive(),
          outputSuppressionThresholdCharsPerSecond: Ge.number().int().positive(),
          outputSuppressionMinChars: Ge.number().int().positive(),
          outputLimiterFlushIntervalMs: Ge.number().int().positive(),
          outputLimiterMaxBufferedBytes: Ge.number().int().positive(),
          extHostMinBatchIntervalMs: Ge.number().int().positive(),
          extHostMaxBatchIntervalMs: Ge.number().int().positive(),
          extHostBytesPerIntervalStep: Ge.number().int().positive()
        }),
        editor_bugbot_config: Ge.object({
          model: Ge.string(),
          iterations: Ge.number(),
          agentic_iterations: Ge.number(),
          agentic_model: Ge.string(),
          deep_review_model: Ge.string(),
          context_lines: Ge.number()
        }),
        client_speculative_summarization_config: Ge.object({
          tokenUsageThresholdPercentage: Ge.number(),
          tolerancePercentage: Ge.number(),
          inflightMaxAgeMinutes: Ge.number(),
          speculativeStreamTimeoutMinutes: Ge.number()
        }),
        rate_limited_reconnect_message_config: Ge.object({
          message: Ge.string()
        }),
        new_conversation_ux_config: Ge.object({
          enable: Ge.boolean(),
          enabled_models: Ge.array(Ge.string()),
          force_enable_on_all_models: Ge.boolean(),
          group_text: Ge.boolean(),
          group_thinking: Ge.boolean(),
          group_todos: Ge.boolean(),
          group_edits: Ge.boolean(),
          smooth_stream_enable: Ge.boolean(),
          grouped_text_max_length: Ge.number(),
          grouped_text_max_length_composer_family: Ge.number(),
          tool_summary_mode: Ge.string(),
          nest_tool_blocks: Ge.boolean()
        }),
        meta_agent_config: Ge.object({
          meta_parent_model: Ge.string(),
          allow_subagent_followups: Ge.boolean(),
          enable_notes: Ge.boolean()
        }),
        task_card_tips: Ge.object({
          startup_tips: Ge.array(Ge.object({
            id: Ge.string(),
            text: Ge.string(),
            enabled: Ge.boolean().optional()
          }))
        }),
        product_tips_config: Ge.object({
          tips: Ge.array(Ge.object({
            id: Ge.string(),
            text: Ge.string(),
            targetSurfaces: Ge.array(Ge.enum(["editor", "glass"])).min(1)
          }).strict()),
          config: Ge.object({
            intervalMs: Ge.number().positive(),
            devIntervalMs: Ge.number().positive().optional(),
            minClientVersion: Ge.string()
          }).strict()
        }).strict(),
        agent_layout_migration: Ge.object({
          showSettings: Ge.boolean(),
          keepIsland: Ge.boolean(),
          sidebarLocation: Ge.enum(["left", "right", "user", "noop"])
        }),
        default_diff_mode: Ge.object({
          default_diff_mode: Ge.enum(["unified", "diffs"])
        }),
        switch_mode_tool_config: Ge.object({
          enabledForNal: Ge.boolean(),
          enabledForOal: Ge.boolean(),
          fromModes: Ge.array(Ge.string()),
          targetModes: Ge.array(Ge.string())
        }),
        mcp_auth_status_copy_config: Ge.object({
          authToolDescription: Ge.string(),
          errorStatusMessage: Ge.string(),
          needsAuthStatusMessageWithAuthTool: Ge.string()
        }),
        mcp_reconnect_config: WCd,
        mcp_oauth_sweep_config: Ge.object({
          oauthAttemptTtlMs: Ge.number().min(6e4).max(10080 * 6e4),
          refreshLockTtlMs: Ge.number().min(2e3).max(12e4).nullish(),
          refreshLockMaxHoldMs: Ge.number().min(3e4).max(36e5).optional(),
          registrationLockTtlMs: Ge.number().min(2e3).max(12e4).nullish()
        }),
        mcp_oauth_refresh_policy: Ge.object({
          classifyBeforeWipe: Ge.boolean()
        }),
        mcp_oauth_loopback_redirect: Ge.object({
          enabled: Ge.boolean(),
          denylist: Ge.array(Ge.string()),
          ipv4Hosts: Ge.array(Ge.string()).optional()
        }),
        mcp_oauth_backend_redis_lock_config: Ge.object({
          operations: Ge.array(Ge.enum(["refresh", "registration"])),
          executorKinds: Ge.array(Ge.enum(["backendHttpMcp", "cloudAgent", "agentHost", "localIde", "remoteExtensionHost"])),
          providerAllowlist: Ge.array(Ge.string()),
          fallbackMode: Ge.enum(["fail_open", "fail_closed"]),
          refreshLockTtlMs: Ge.number().min(2e3).max(12e4),
          registrationLockTtlMs: Ge.number().min(2e3).max(12e4),
          waitPollIntervalMs: Ge.number().min(25).max(5e3),
          waitJitterMs: Ge.number().min(0).max(5e3),
          maxWaitMs: Ge.number().min(0).max(12e4)
        }),
        sand_pressure_cpu_profiler_config: Ge.object({
          sustainedPressureWindowMs: Ge.number(),
          profileDurationMs: Ge.number(),
          minIntervalMs: Ge.number(),
          maxRetainedProfiles: Ge.number()
        }),
        sand_stream_deadline_config: Ge.object({
          firstTokenDeadlineMs: Ge.number(),
          idleDeadlineMs: Ge.number()
        }),
        inline_diff_performance_config: Ge.object({
          maxDecorations: Ge.number()
        }),
        tray_refresh_config: Ge.object({
          enableMainProcessCloudRefresh: Ge.boolean().default(!1),
          activeIntervalMs: Ge.number().int().min(5e3).max(36e5),
          idleIntervalMs: Ge.number().int().min(5e3).max(36e5),
          emptyIntervalMs: Ge.number().int().min(5e3).max(36e5),
          engagementThrottleMs: Ge.number().int().min(1e3).max(6e4),
          menuCap: Ge.number().int().min(1).max(100),
          enablePoll: Ge.boolean(),
          enableEngagement: Ge.boolean(),
          enablePower: Ge.boolean()
        }),
        performance_events_config: Ge.object({
          enabled: Ge.boolean(),
          flushIntervalMs: Ge.number(),
          sampleRate: Ge.number(),
          maxScriptsPerLoaf: Ge.number(),
          maxBatchBytes: Ge.number(),
          loafThresholdMs: Ge.number(),
          maxEventsPerFlush: Ge.number()
        }),
        composer_sandboxing_promo: Ge.object({
          version: Ge.number()
        }),
        sandbox_default_network_allowlist: Ge.object({
          allowlist: Ge.array(Ge.string())
        }),
        playwright_log_configs: Ge.object({
          logSizeThreshold: Ge.number(),
          logPreviewLines: Ge.number(),
          logPreviewChars: Ge.number()
        }),
        privacy_mode_acknowledgement_onboarding: Ge.object({
          mode: Ge.enum(["off", "on_logged_in", "on"])
        }),
        tools_concurrency_config: Ge.object({
          tools: Ge.record(Ge.string(), Ge.object({
            ttl: Ge.number().optional(),
            maxConcurrent: Ge.number().optional()
          })),
          defaultTtl: Ge.number(),
          defaultMaxConcurrent: Ge.number()
        }),
        client_rg: Ge.object({
          num_threads: Ge.number(),
          fallback_num_threads: Ge.number(),
          use_batch_executor: Ge.boolean(),
          batch_executor_wait_ms: Ge.number()
        }),
        http2_ping_config: Ge.object({
          enabled: Ge.array(Ge.string()),
          pingIdleConnection: Ge.boolean().nullable(),
          pingIntervalMs: Ge.number().nullable(),
          pingTimeoutMs: Ge.number().nullable(),
          idleConnectionTimeoutMs: Ge.number().nullable()
        }),
        http2_agent_connection_pool_config: Ge.object({
          poolSize: Ge.number()
        }),
        http1_keepalive_config: Ge.object({
          keepAliveInitialDelayMs: Ge.number().nullable()
        }),
        nal_websocket_client_pool: Ge.object({
          maxConnections: Ge.number()
        }),
        ws_dark_durability_probe_config: Ge.object({
          idleHoldMs: Ge.number(),
          echoTimeoutMs: Ge.number(),
          concurrency: Ge.number()
        }),
        abort_controller_logging_config: Ge.object({
          sampling_rate: Ge.number()
        }),
        hooks_client_config: Ge.object({
          hooks_ready_timeout_ms: Ge.number()
        }),
        composer_hang_detection_config: Ge.object({
          thresholds_ms: Ge.array(Ge.number())
        }),
        composer_errors_without_button_support: Ge.object({
          error_type_denylist: Ge.array(Ge.string())
        }),
        nal_stall_detector_timeout_config: Ge.object({
          advisoryTimeoutMs: Ge.number(),
          failTimeoutMs: Ge.number()
        }),
        nal_request_context_blob_transport_config: Ge.object({
          mode: Ge.enum(["legacy", "dual", "ref_only"]),
          max_blob_bytes: Ge.number().int().positive(),
          max_inline_dynamic_bytes: Ge.number().int().positive()
        }),
        simulated_thinking_error_timeout: Ge.object({
          timeout_ms: Ge.number()
        }),
        agent_loop_phase_display: Ge.object({
          enabled: Ge.boolean(),
          min_display_threshold_ms: Ge.number()
        }),
        in_app_ads_dev_override_config: Ge.object({
          ad_id_to_show: Ge.string()
        }),
        in_app_ads_quiet_period_config: Ge.object({
          quiet_period_ms: Ge.number(),
          first_launch_quiet_period_ms: Ge.number()
        }),
        environment_setup_resume_config: Ge.object({
          max_resume_age_ms: Ge.number().int().min(LNo).max(ONo)
        }),
        perf_monitor_control: Ge.object({
          enabled: Ge.boolean(),
          subsample_polling_rate_sec: Ge.number(),
          sample_polling_rate_min: Ge.number()
        }),
        glass_reactivated_user_routing_config: Ge.object({
          user_routing_enabled: Ge.boolean(),
          inactive_days: Ge.number(),
          ch_timeout_ms: Ge.number(),
          ch_cache_ttl_seconds: Ge.number(),
          local_routing_enabled: Ge.boolean()
        }),
        retry_interceptor_config: Ge.object({
          retriableErrors: Ge.array(Ge.object({
            code: Ge.string(),
            errorMessage: Ge.string().optional(),
            method: Ge.string().optional()
          }))
        }),
        retry_interceptor_params_config: Ge.object({
          maxRetries: Ge.number().nullish(),
          baseDelayMs: Ge.number().nullish(),
          maxDelayMs: Ge.number().nullish()
        }),
        text_delta_pacing_config: Ge.object({
          targetCharsPerFrame: Ge.number(),
          maxLagFrames: Ge.number(),
          barrierMaxWaitMs: Ge.number()
        }),
        extension_monitor_control: Ge.object({
          local_enabled: Ge.boolean(),
          backend_reporting_enabled: Ge.boolean(),
          network_diagnostics_reporting_enabled: Ge.boolean().optional(),
          subsample_polling_rate_sec: Ge.number(),
          sample_polling_rate_min: Ge.number()
        }),
        agent_memory_pressure_monitor: Ge.object({
          monitor_enabled: Ge.boolean(),
          low_memory_sustained_sec: Ge.number(),
          min_agent_process_age_sec: Ge.number(),
          low_memory_available_pct: Ge.number(),
          low_memory_available_abs_gb: Ge.number(),
          cpu_high_pct: Ge.number(),
          cpu_high_sustained_sec: Ge.number(),
          min_reported_cpu_pct: Ge.number()
        }),
        sand_process_metrics: Ge.object({
          local_enabled: Ge.boolean(),
          backend_reporting_enabled: Ge.boolean(),
          subsample_polling_rate_sec: Ge.number(),
          sample_polling_rate_min: Ge.number()
        }),
        sand_rpc_tracing: Ge.object({
          enabled: Ge.boolean(),
          sample_ratio: Ge.number()
        }),
        gc_trace_control: Ge.object({
          enabled: Ge.boolean(),
          drain_interval_sec: Ge.number()
        }),
        disable_infinite_cloud_agent_stream_retries: Ge.object({
          enabled: Ge.boolean()
        }),
        cloud_agent_shared_blob_cache: Ge.object({
          max_bytes: Ge.number()
        }),
        local_subagent_limits: Ge.object({
          maxRunning: Ge.number().int().positive()
        }),
        sand_min_client_version: Ge.object({
          min_version: Ge.string(),
          backend_min_version: Ge.string(),
          novnc_port_token_min_version: Ge.string(),
          hosted_mcp_oauth_callback_min_version: Ge.string(),
          max_age_days: Ge.number().int().min(0).catch(0)
        }),
        sand_mobile_version_support: Ge.object({
          min_recommended_build: Ge.number(),
          min_allowed_build: Ge.number(),
          update_url: Ge.string()
        }),
        sand_computer_use_playwright_config: Ge.object({
          modelId: Ge.string().min(1),
          maxMode: Ge.boolean(),
          parameters: Ge.array(Ge.object({
            id: Ge.string().min(1),
            value: Ge.string()
          }))
        }),
        grok_bot_conversation_size_limits: Ge.object({
          soft_limit_mb: Ge.number(),
          hard_limit_mb: Ge.number()
        }),
        sand_default_model: Ge.object({
          modelId: Ge.string(),
          maxMode: Ge.boolean(),
          parameters: Ge.array(Ge.object({
            id: Ge.string().min(1),
            value: Ge.string()
          }))
        }),
        sand_automations_model: Ge.object({
          modelId: Ge.string(),
          maxMode: Ge.boolean(),
          parameters: Ge.array(Ge.object({
            id: Ge.string().min(1),
            value: Ge.string()
          }))
        }),
        sand_feedback_prompt_config: Ge.object({
          enabled: Ge.boolean(),
          sample_rate_denominator: Ge.number(),
          cooldown_seconds: Ge.number(),
          signup_grace_seconds: Ge.number()
        }),
        agent_store_sync_client_config: Ge.object({
          sync_debounce_ms: Ge.number().int().min(250).max(36e5),
          idle_backoff_factor: Ge.number().min(1).max(4).optional(),
          sync_idle_max_ms: Ge.number().int().min(250).max(36e5).optional(),
          idle_quiesce_ms: Ge.number().int().min(0).max(36e5).optional(),
          large_target_ttl_ms: Ge.number().int().min(60 * 1e3).max(1440 * 60 * 1e3).optional(),
          sync_backoff_base_ms: Ge.number().int().min(100).max(36e5),
          sync_backoff_max_ms: Ge.number().int().min(100).max(36e5),
          project_sync_debounce_ms: Ge.number().int().min(250).max(36e5),
          project_sync_idle_max_ms: Ge.number().int().min(250).max(36e5).optional(),
          project_sync_backoff_base_ms: Ge.number().int().min(100).max(36e5),
          project_sync_backoff_max_ms: Ge.number().int().min(100).max(36e5),
          passive_retry_interval_ms: Ge.number().int().min(0).max(36e5),
          passive_index_poll_interval_ms: Ge.number().int().min(0).max(36e5),
          project_store_poll_interval_ms: Ge.number().int().min(250).max(36e5),
          path_refresh_min_interval_ms: Ge.number().int().min(0).max(36e5).optional(),
          project_notes_poll_interval_ms: Ge.number().int().min(1e3).max(36e5).optional(),
          max_file_size_bytes: Ge.number().int().min(1024).max(1024 * 1024 * 1024),
          token_refresh_buffer_ms: Ge.number().int().min(0).max(10 * 6e4),
          mint_terminal_denial_cache_ms: Ge.union([Ge.literal(0), Ge.number().int().min(6e4).max(1440 * 60 * 1e3)]).optional(),
          mint_honor_hint_on_backoff_codes: Ge.boolean().optional(),
          skip_denied_mount_sync: Ge.union([Ge.literal(0), Ge.literal(1)]).optional(),
          rpc_retry_max_attempts: Ge.number().int().min(1).max(10),
          rpc_retry_base_delay_ms: Ge.number().int().min(1).max(6e4),
          rpc_retry_max_delay_ms: Ge.number().int().min(1).max(5 * 6e4),
          rpc_retry_multiplier: Ge.number().min(1).max(10),
          token_refresh_jitter_ratio: Ge.union([Ge.literal(0), Ge.number().min(.05).max(.9)]).optional(),
          min_token_slack_ms: Ge.number().int().min(0).max(6e4).optional(),
          mint_retry_policy_version: Ge.union([Ge.literal(0), Ge.literal(1)]).optional(),
          mint_retry_max_attempts: Ge.number().int().min(1).max(5).optional(),
          mint_retry_base_delay_ms: Ge.number().int().min(1).max(1e4).optional(),
          mint_retry_max_delay_ms: Ge.number().int().min(1).max(6e4).optional(),
          mint_retry_budget_ratio: Ge.number().min(0).max(1).optional(),
          mint_retry_budget_floor: Ge.number().int().min(0).max(100).optional(),
          mint_transient_negative_cache_base_ms: Ge.number().int().min(100).max(10 * 6e4).optional(),
          mint_transient_negative_cache_max_ms: Ge.number().int().min(100).max(60 * 6e4).optional(),
          mint_gate_open_threshold: Ge.number().int().min(1).max(1e3).optional(),
          mint_gate_window_ms: Ge.number().int().min(1e3).max(10 * 6e4).optional(),
          mint_gate_open_base_ms: Ge.number().int().min(100).max(10 * 6e4).optional(),
          mint_gate_open_max_ms: Ge.number().int().min(100).max(60 * 6e4).optional(),
          rpc_timeout_ms: Ge.number().int().min(1e3).max(6e5),
          blob_idle_timeout_ms: Ge.union([Ge.literal(0), Ge.number().int().min(1e3).max(6e5)]),
          blob_connect_timeout_ms: Ge.union([Ge.literal(0), Ge.number().int().min(1e3).max(3e5)]).optional(),
          sync_round_timeout_ms: Ge.union([Ge.literal(0), Ge.number().int().min(3e4).max(36e5)]),
          sync_round_progress_timeout_ms: Ge.union([Ge.literal(0), Ge.number().int().min(3e4).max(36e5)]).optional(),
          sync_round_hard_cap_ms: Ge.union([Ge.literal(0), Ge.number().int().min(6e4).max(72e5)]).optional(),
          orphan_max_age_ms: Ge.union([Ge.literal(0), Ge.number().int().min(6e5).max(864e5)]).optional(),
          sync_round_unwind_timeout_ms: Ge.number().int().min(1e3).max(6e5),
          lock_release_failure_threshold: Ge.number().int().min(1).max(20),
          lock_release_failure_streak_threshold: Ge.number().int().min(0).max(100).optional(),
          lock_release_failure_streak_passive_ms: Ge.number().int().min(5e3).max(36e5).optional(),
          resume_gap_threshold_ms: Ge.union([Ge.literal(0), Ge.number().int().min(3e4).max(36e5)]),
          resume_detection_mode: Ge.enum(["mono_gap", "timer_lateness"]).optional(),
          dirty_passive_stalled_threshold_ms: Ge.union([Ge.literal(0), Ge.number().int().min(3e4).max(36e5)]),
          s3_concurrency: Ge.number().int().min(1).max(64),
          list_concurrency: Ge.number().int().min(1).max(64),
          list_walk_concurrency: Ge.number().int().min(1).max(64).optional(),
          hash_concurrency: Ge.number().int().min(1).max(64),
          presign_concurrency: Ge.number().int().min(1).max(64),
          queue_abort_releases_slot: Ge.boolean().optional(),
          abort_yielded_path_rounds: Ge.boolean().optional(),
          multipart_upload_threshold_bytes: Ge.number().int().min(5 * 1024 * 1024).max(1024 * 1024 * 1024),
          multipart_part_size_bytes: Ge.number().int().min(5 * 1024 * 1024).max(512 * 1024 * 1024),
          multipart_presign_window_size: Ge.number().int().min(1).max(32),
          pull_presign_window_size: Ge.number().int().min(1).max(1e3),
          multipart_complete_max_attempts: Ge.number().int().min(1).max(5),
          multipart_max_restarts: Ge.number().int().min(0).max(2),
          multipart_max_conflict_renames: Ge.number().int().min(0).max(2),
          multipart_max_expiry_refreshes: Ge.number().int().min(0).max(3),
          write_barrier_timeout_ms: Ge.number().int().min(0).max(6e4),
          scoped_reserved_slots: Ge.number().int().min(0).max(8),
          path_sync_request_poll_ms: Ge.number().int().min(0).max(6e4),
          path_sync_request_wait_poll_ms: Ge.number().int().min(1).max(6e4),
          exclusive_mutation_claim_poll_ms: Ge.number().int().min(50).max(6e4),
          shared_scheduler: Ge.boolean().optional(),
          periodic_coalesce_ms: Ge.number().int().min(250).max(3e4).optional(),
          remote_version_enabled: Ge.boolean().optional(),
          version_full_list_interval_ms: Ge.number().int().min(3600 * 1e3).max(10080 * 60 * 1e3).optional(),
          version_audit_sample_rate: Ge.number().min(0).max(1).optional(),
          version_probe_enabled: Ge.boolean().optional(),
          version_probe_max_entries: Ge.number().int().min(1).max(100).optional(),
          stale_store_root_max_idle_ms: Ge.number().int().min(0),
          store_root_id_fence: Ge.boolean().optional(),
          accept_same_volume_files_root_dev_renumber: Ge.boolean().optional(),
          index_closed_invalidates_session: Ge.boolean().optional(),
          store_eviction_mode: Ge.enum(["legacy_sweep", "off", "dry_run", "quarantine", "on"]).optional(),
          store_eviction_quarantine_ms: Ge.number().int().min(0).optional(),
          store_eviction_max_roots_per_run: Ge.number().int().min(1).optional(),
          store_eviction_max_hash_bytes_per_run: Ge.number().int().min(1).optional(),
          store_eviction_mark_ttl_ms: Ge.number().int().min(1e3).max(600 * 1e3).optional(),
          store_eviction_min_interval_ms: Ge.number().int().min(0).optional(),
          tombstone_full_refresh_rounds: Ge.number().int().min(1),
          tombstone_full_refresh_interval_ms: Ge.number().int().min(0),
          tombstone_prune_slack_ms: Ge.number().int().min(0),
          local_stat_fast_path: Ge.enum(["off", "posix", "all"]).optional(),
          push_order: Ge.enum(["scan", "size_asc"]).optional(),
          local_stat_fast_path_audit_rate: Ge.number().min(0).max(1).optional(),
          local_stat_racy_margin_ms: Ge.number().int().min(0).max(6e4).optional(),
          harness_recovery_policy: Ge.enum(["latch", "recover"]).optional(),
          harness_recovery_start_jitter_ms: Ge.number().int().min(0).max(3e5).optional(),
          harness_recovery_probe_base_ms: Ge.number().int().min(1e3).max(36e5).optional(),
          harness_recovery_probe_max_ms: Ge.number().int().min(1e3).max(36e5).optional(),
          harness_remembered_mounts_max: Ge.number().int().min(0).max(64).optional(),
          mount_policy: Ge.enum(["eager", "lazy"]).nullable().optional(),
          surfaces: Ge.record(Ge.string(), Ge.object({
            sync_debounce_ms: Ge.number().int().min(250).max(36e5).optional(),
            idle_backoff_factor: Ge.number().min(1).max(4).optional(),
            sync_idle_max_ms: Ge.number().int().min(250).max(36e5).optional(),
            idle_quiesce_ms: Ge.number().int().min(0).max(36e5).optional(),
            large_target_ttl_ms: Ge.number().int().min(60 * 1e3).max(1440 * 60 * 1e3).optional(),
            sync_backoff_base_ms: Ge.number().int().min(100).max(36e5).optional(),
            sync_backoff_max_ms: Ge.number().int().min(100).max(36e5).optional(),
            project_sync_debounce_ms: Ge.number().int().min(250).max(36e5).optional(),
            project_sync_idle_max_ms: Ge.number().int().min(250).max(36e5).optional(),
            project_sync_backoff_base_ms: Ge.number().int().min(100).max(36e5).optional(),
            project_sync_backoff_max_ms: Ge.number().int().min(100).max(36e5).optional(),
            passive_retry_interval_ms: Ge.number().int().min(0).max(36e5).optional(),
            passive_index_poll_interval_ms: Ge.number().int().min(0).max(36e5).optional(),
            project_store_poll_interval_ms: Ge.number().int().min(250).max(36e5).optional(),
            path_refresh_min_interval_ms: Ge.number().int().min(0).max(36e5).optional(),
            project_notes_poll_interval_ms: Ge.number().int().min(1e3).max(36e5).optional(),
            max_file_size_bytes: Ge.number().int().min(1024).max(1024 * 1024 * 1024).optional(),
            token_refresh_buffer_ms: Ge.number().int().min(0).max(10 * 6e4).optional(),
            mint_terminal_denial_cache_ms: Ge.union([Ge.literal(0), Ge.number().int().min(6e4).max(1440 * 60 * 1e3)]).optional(),
            mint_honor_hint_on_backoff_codes: Ge.boolean().optional(),
            skip_denied_mount_sync: Ge.union([Ge.literal(0), Ge.literal(1)]).optional(),
            rpc_retry_max_attempts: Ge.number().int().min(1).max(10).optional(),
            rpc_retry_base_delay_ms: Ge.number().int().min(1).max(6e4).optional(),
            rpc_retry_max_delay_ms: Ge.number().int().min(1).max(5 * 6e4).optional(),
            rpc_retry_multiplier: Ge.number().min(1).max(10).optional(),
            token_refresh_jitter_ratio: Ge.union([Ge.literal(0), Ge.number().min(.05).max(.9)]).optional(),
            min_token_slack_ms: Ge.number().int().min(0).max(6e4).optional(),
            mint_retry_policy_version: Ge.union([Ge.literal(0), Ge.literal(1)]).optional(),
            mint_retry_max_attempts: Ge.number().int().min(1).max(5).optional(),
            mint_retry_base_delay_ms: Ge.number().int().min(1).max(1e4).optional(),
            mint_retry_max_delay_ms: Ge.number().int().min(1).max(6e4).optional(),
            mint_retry_budget_ratio: Ge.number().min(0).max(1).optional(),
            mint_retry_budget_floor: Ge.number().int().min(0).max(100).optional(),
            mint_transient_negative_cache_base_ms: Ge.number().int().min(100).max(10 * 6e4).optional(),
            mint_transient_negative_cache_max_ms: Ge.number().int().min(100).max(60 * 6e4).optional(),
            mint_gate_open_threshold: Ge.number().int().min(1).max(1e3).optional(),
            mint_gate_window_ms: Ge.number().int().min(1e3).max(10 * 6e4).optional(),
            mint_gate_open_base_ms: Ge.number().int().min(100).max(10 * 6e4).optional(),
            mint_gate_open_max_ms: Ge.number().int().min(100).max(60 * 6e4).optional(),
            rpc_timeout_ms: Ge.number().int().min(1e3).max(6e5).optional(),
            blob_idle_timeout_ms: Ge.union([Ge.literal(0), Ge.number().int().min(1e3).max(6e5)]).optional(),
            blob_connect_timeout_ms: Ge.union([Ge.literal(0), Ge.number().int().min(1e3).max(3e5)]).optional(),
            sync_round_timeout_ms: Ge.union([Ge.literal(0), Ge.number().int().min(3e4).max(36e5)]).optional(),
            sync_round_progress_timeout_ms: Ge.union([Ge.literal(0), Ge.number().int().min(3e4).max(36e5)]).optional(),
            sync_round_hard_cap_ms: Ge.union([Ge.literal(0), Ge.number().int().min(6e4).max(72e5)]).optional(),
            orphan_max_age_ms: Ge.union([Ge.literal(0), Ge.number().int().min(6e5).max(864e5)]).optional(),
            sync_round_unwind_timeout_ms: Ge.number().int().min(1e3).max(6e5).optional(),
            lock_release_failure_threshold: Ge.number().int().min(1).max(20).optional(),
            lock_release_failure_streak_threshold: Ge.number().int().min(0).max(100).optional(),
            lock_release_failure_streak_passive_ms: Ge.number().int().min(5e3).max(36e5).optional(),
            resume_gap_threshold_ms: Ge.union([Ge.literal(0), Ge.number().int().min(3e4).max(36e5)]).optional(),
            resume_detection_mode: Ge.enum(["mono_gap", "timer_lateness"]).optional(),
            dirty_passive_stalled_threshold_ms: Ge.union([Ge.literal(0), Ge.number().int().min(3e4).max(36e5)]).optional(),
            s3_concurrency: Ge.number().int().min(1).max(64).optional(),
            list_concurrency: Ge.number().int().min(1).max(64).optional(),
            list_walk_concurrency: Ge.number().int().min(1).max(64).optional(),
            hash_concurrency: Ge.number().int().min(1).max(64).optional(),
            presign_concurrency: Ge.number().int().min(1).max(64).optional(),
            queue_abort_releases_slot: Ge.boolean().optional(),
            abort_yielded_path_rounds: Ge.boolean().optional(),
            multipart_upload_threshold_bytes: Ge.number().int().min(5 * 1024 * 1024).max(1024 * 1024 * 1024).optional(),
            multipart_part_size_bytes: Ge.number().int().min(5 * 1024 * 1024).max(512 * 1024 * 1024).optional(),
            multipart_presign_window_size: Ge.number().int().min(1).max(32).optional(),
            pull_presign_window_size: Ge.number().int().min(1).max(1e3).optional(),
            multipart_complete_max_attempts: Ge.number().int().min(1).max(5).optional(),
            multipart_max_restarts: Ge.number().int().min(0).max(2).optional(),
            multipart_max_conflict_renames: Ge.number().int().min(0).max(2).optional(),
            multipart_max_expiry_refreshes: Ge.number().int().min(0).max(3).optional(),
            write_barrier_timeout_ms: Ge.number().int().min(0).max(6e4).optional(),
            scoped_reserved_slots: Ge.number().int().min(0).max(8).optional(),
            path_sync_request_poll_ms: Ge.number().int().min(0).max(6e4).optional(),
            path_sync_request_wait_poll_ms: Ge.number().int().min(1).max(6e4).optional(),
            exclusive_mutation_claim_poll_ms: Ge.number().int().min(50).max(6e4).optional(),
            shared_scheduler: Ge.boolean().optional(),
            periodic_coalesce_ms: Ge.number().int().min(250).max(3e4).optional(),
            remote_version_enabled: Ge.boolean().optional(),
            version_full_list_interval_ms: Ge.number().int().min(3600 * 1e3).max(10080 * 60 * 1e3).optional(),
            version_audit_sample_rate: Ge.number().min(0).max(1).optional(),
            version_probe_enabled: Ge.boolean().optional(),
            version_probe_max_entries: Ge.number().int().min(1).max(100).optional(),
            stale_store_root_max_idle_ms: Ge.number().int().min(0).optional(),
            store_root_id_fence: Ge.boolean().optional(),
            accept_same_volume_files_root_dev_renumber: Ge.boolean().optional(),
            index_closed_invalidates_session: Ge.boolean().optional(),
            store_eviction_mode: Ge.enum(["legacy_sweep", "off", "dry_run", "quarantine", "on"]).optional(),
            store_eviction_quarantine_ms: Ge.number().int().min(0).optional(),
            store_eviction_max_roots_per_run: Ge.number().int().min(1).optional(),
            store_eviction_max_hash_bytes_per_run: Ge.number().int().min(1).optional(),
            store_eviction_mark_ttl_ms: Ge.number().int().min(1e3).max(600 * 1e3).optional(),
            store_eviction_min_interval_ms: Ge.number().int().min(0).optional(),
            tombstone_full_refresh_rounds: Ge.number().int().min(1).optional(),
            tombstone_full_refresh_interval_ms: Ge.number().int().min(0).optional(),
            tombstone_prune_slack_ms: Ge.number().int().min(0).optional(),
            local_stat_fast_path: Ge.enum(["off", "posix", "all"]).optional(),
            push_order: Ge.enum(["scan", "size_asc"]).optional(),
            local_stat_fast_path_audit_rate: Ge.number().min(0).max(1).optional(),
            local_stat_racy_margin_ms: Ge.number().int().min(0).max(6e4).optional(),
            harness_recovery_policy: Ge.enum(["latch", "recover"]).optional(),
            harness_recovery_start_jitter_ms: Ge.number().int().min(0).max(3e5).optional(),
            harness_recovery_probe_base_ms: Ge.number().int().min(1e3).max(36e5).optional(),
            harness_recovery_probe_max_ms: Ge.number().int().min(1e3).max(36e5).optional(),
            harness_remembered_mounts_max: Ge.number().int().min(0).max(64).optional(),
            mount_policy: Ge.enum(["eager", "lazy"]).nullable().optional()
          }).strict()).default({})
        }).strict(),
        local_subscription_mint_cache_config: Ge.object({
          mint_refresh_slack_ms: Ge.number().int().min(0).max(10 * 6e4),
          mint_failure_base_ms: Ge.number().int().min(100).max(6e4),
          mint_failure_max_ms: Ge.number().int().min(1e3).max(10 * 6e4),
          mint_failure_jitter: Ge.number().min(0).max(.5),
          mint_cache_max_conversations: Ge.number().int().min(16).max(4096)
        }),
        gemini_video_attachment_config: Ge.object({
          maxBytes: Ge.number().int().positive(),
          inlineMaxBytes: Ge.number().int().positive(),
          signedUrlMaxBytes: Ge.number().int().positive(),
          cloudMaxVideoAttachmentsPerRequest: Ge.number().int().nonnegative(),
          cloudMaxDocumentAttachmentsPerRequest: Ge.number().int().nonnegative(),
          localMaxVideoAttachmentsPerRequest: Ge.number().int().positive(),
          localMaxTotalInlineVideoBytesPerRequest: Ge.number().int().positive()
        }),
        background_composer_list_limit: Ge.object({
          limit: Ge.number()
        })