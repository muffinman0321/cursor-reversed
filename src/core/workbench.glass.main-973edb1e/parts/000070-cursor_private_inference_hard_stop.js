cursor_private_inference_hard_stop: {
          client: !0,
          fallbackValues: {
            enabled: !1,
            instructionsUrl: null
          }
        },
        mobile_iap_products: {
          client: !0,
          fallbackValues: {
            products: {
              "co.anysphere.cursor.pro.monthly": "pro",
              "co.anysphere.cursor.proplus.monthly": "pro_plus",
              "co.anysphere.cursor.ultra.monthly": "ultra",
              "co.anysphere.sand.pro.monthly": "pro",
              "co.anysphere.sand.proplus.monthly": "pro_plus",
              "co.anysphere.sand.ultra.monthly": "ultra"
            }
          }
        },
        codebase_protection_reporting_config: {
          client: !0,
          fallbackValues: {
            report_interval_ms: 18e5,
            jitter_fraction: .2
          }
        },
        agent_host_bridge_wait: {
          client: !0,
          fallbackValues: {
            initial_timeout_ms: 3e4,
            retry_timeout_ms: 5e3,
            max_attempts: 9
          }
        },
        agent_host_updater_timing: {
          client: !0,
          fallbackValues: {
            pollIntervalMs: null,
            requestIdleTimeoutMs: null
          }
        },
        composer_request_context_deadline: {
          client: !0,
          fallbackValues: {
            deadline_ms: 1500,
            max_stale_age_ms: 6e5
          }
        },
        sand_working_state_warming_config: {
          client: !0,
          fallbackValues: {
            maxClosureBytes: 1024 * 1024 * 1024,
            maxClosureBlobs: 5e4,
            putConcurrency: 16,
            parallelListing: !1,
            migrationAgentConcurrency: 8,
            migrationReadBatchBlobs: 32,
            migrationPutConcurrency: 8,
            migrationCopyConcurrency: 8,
            migrationExportCommandTimeoutMs: 15e4,
            migrationHostWindowMs: 10 * 6e4,
            migrationExportActivityTimeoutMs: 15 * 6e4
          }
        },
        grok_bot_temporal_harness_rollout: {
          client: !0,
          fallbackValues: {
            autoReviewEnforce: !0
          }
        },
        grok_bot_loop_detection: {
          client: !0,
          fallbackValues: {
            mode: "off"
          }
        },
        grok_bot_external_send_labeling_config: {
          client: !0,
          fallbackValues: {
            sampleRate: 0,
            connectors: [{
              name: "slack",
              hosts: ["mcp.slack.com"],
              sendTools: ["slack_send_message", "slack_schedule_message"]
            }, {
              name: "gmail",
              hosts: ["gmailmcp.googleapis.com", "api.cursor.com"],
              sendTools: ["send_message", "reply", "forward", "send_email", "send_draft"]
            }, {
              name: "outlook",
              hosts: ["api.cursor.com/rest-mcp/outlook"],
              sendTools: ["send_mail", "reply_to_mail_message", "forward_mail_message", "send_draft"]
            }, {
              name: "google_calendar",
              hosts: ["calendarmcp.googleapis.com", "api.cursor.com"],
              sendTools: ["create_event", "update_event"],
              participants: {
                args: ["attendees", "attendeeEmails", "addedAttendees", "addedAttendeeEmails", "addAttendees"],
                ownerArgs: ["calendarId"]
              }
            }, {
              name: "outlook_calendar",
              hosts: ["api.cursor.com"],
              sendTools: ["create_calendar_event", "update_calendar_event"],
              participants: {
                args: ["attendees"]
              }
            }, {
              name: "google_drive_share",
              hosts: ["drivemcp.googleapis.com", "api.cursor.com"],
              sendTools: ["share_file", "google_drive_share_file"]
            }, {
              name: "teams",
              hosts: ["api.cursor.com"],
              sendTools: ["send_chat_message", "send_channel_message", "reply_to_channel_message"]
            }],
            firstPartySendTools: [{
              name: "phone_call",
              toolName: "place_phone_call"
            }, {
              name: "imessage",
              toolName: "SendIMessage"
            }],
            labelAutoReviewSends: !1,
            autoReviewSendsSampleRate: 0,
            subagentCommitOutcomeSampleRate: .01,
            unsentSampleRate: 0,
            skipSubagentDelegation: !1,
            lowStakesReviewedSampleRate: 1
          }
        },
        grok_bot_system_prompt_override: {
          client: !0,
          fallbackValues: {
            basePrompt: ""
          }
        },
        remote_workspace_readiness_config: {
          client: !0,
          fallbackValues: {
            healthcheck_timeout_ms: 3e3,
            remote_extension_host_startup_grace_ms: 3e3
          }
        },
        ai_code_tracking_poll: {
          client: !0,
          fallbackValues: {
            interval_ms: 6e5
          }
        },
        solidjs_stack_trace_limit: {
          client: !0,
          fallbackValues: {
            stackTraceLimitFloor: 0
          }
        },
        glass_remote_connection_dormancy_config: {
          client: !0,
          fallbackValues: {
            windowIdleMinutesToSuspend: 20,
            hiddenAgentMinutesToSuspend: 0,
            suspendWhileWindowFocused: !1,
            maxDormantQueuedMessages: 1e3,
            maxDormantQueuedBytes: 4194304,
            hardMaxDormantQueuedMessages: 2e4,
            hardMaxDormantQueuedBytes: 67108864
          }
        },
        idle_extension_host_killer_config: {
          client: !0,
          fallbackValues: {
            idleMinutesToKillExtensionHost: 0,
            freeMemoryPercentageToKillExtensionHost: 0,
            killUserExtensionHost: !1
          }
        },
        marketplace_listing_config: {
          client: !0,
          fallbackValues: {
            rpcTimeoutMs: 15e3
          }
        },
        editor_bugbot_config: {
          client: !0,
          fallbackValues: {
            model: "claude-4-5-sonnet-20250929",
            iterations: 0,
            agentic_iterations: 1,
            agentic_model: "claude-4.5-haiku",
            deep_review_model: "",
            context_lines: 10
          }
        },
        client_speculative_summarization_config: {
          client: !0,
          fallbackValues: {
            tokenUsageThresholdPercentage: 70,
            tolerancePercentage: 5,
            inflightMaxAgeMinutes: 5,
            speculativeStreamTimeoutMinutes: 5
          }
        },
        rate_limited_reconnect_message_config: {
          client: !0,
          fallbackValues: {
            message: "Rate limited by model provider, retrying\u2026"
          }
        },
        new_conversation_ux_config: {
          client: !0,
          fallbackValues: {
            enable: !0,
            enabled_models: [],
            force_enable_on_all_models: !0,
            group_text: !0,
            group_thinking: !0,
            group_todos: !0,
            group_edits: !1,
            smooth_stream_enable: !1,
            grouped_text_max_length: 100,
            grouped_text_max_length_composer_family: 88,
            tool_summary_mode: "single_word",
            nest_tool_blocks: !1
          }
        },
        meta_agent_config: {
          client: !0,
          fallbackValues: {
            meta_parent_model: "claude-4.6-opus-high-fast",
            allow_subagent_followups: !0,
            enable_notes: !1
          }
        },
        task_card_tips: {
          client: !0,
          fallbackValues: {
            startup_tips: [{
              id: "cloud-subagents",
              text: "Use /in-cloud for cloud subagents"
            }]
          }
        },
        product_tips_config: {
          client: !0,
          fallbackValues: {
            tips: [],
            config: {
              intervalMs: 8e3,
              minClientVersion: ""
            }
          }
        },
        composer_sandboxing_promo: {
          client: !0,
          fallbackValues: {
            version: 0
          }
        },
        playwright_log_configs: {
          client: !0,
          fallbackValues: {
            logSizeThreshold: 25e3,
            logPreviewLines: 25,
            logPreviewChars: 25e3
          }
        },
        privacy_mode_acknowledgement_onboarding: {
          client: !0,
          fallbackValues: {
            mode: "on"
          }
        },
        tools_concurrency_config: {
          client: !0,
          fallbackValues: {
            tools: {
              RIPGREP_RAW_SEARCH: {
                ttl: 1e4,
                maxConcurrent: 5
              },
              RIPGREP_SEARCH: {
                ttl: 1e4,
                maxConcurrent: 5
              }
            },
            defaultTtl: 1e4,
            defaultMaxConcurrent: 999999
          }
        },
        client_rg: {
          client: !0,
          fallbackValues: {
            num_threads: 4,
            fallback_num_threads: 4,
            use_batch_executor: !1,
            batch_executor_wait_ms: 50
          }
        },
        http2_ping_config: {
          client: !0,
          fallbackValues: {
            enabled: [],
            pingIdleConnection: null,
            pingIntervalMs: null,
            pingTimeoutMs: null,
            idleConnectionTimeoutMs: null
          }
        },
        http2_agent_connection_pool_config: {
          client: !0,
          fallbackValues: {
            poolSize: 4
          }
        },
        http1_keepalive_config: {
          client: !0,
          fallbackValues: {
            keepAliveInitialDelayMs: null
          }
        },
        nal_websocket_client_pool: {
          client: !0,
          fallbackValues: {
            maxConnections: 1
          }
        },
        ws_dark_durability_probe_config: {
          client: !0,
          fallbackValues: {
            idleHoldMs: 3e4,
            echoTimeoutMs: 5e3,
            concurrency: 4
          }
        },
        abort_controller_logging_config: {
          client: !0,
          fallbackValues: {
            sampling_rate: 1
          }
        },
        hooks_client_config: {
          client: !0,
          fallbackValues: {
            hooks_ready_timeout_ms: 2e3
          }
        },
        composer_hang_detection_config: {
          client: !0,
          fallbackValues: {
            thresholds_ms: [2e3, 4e3, 6e3, 8e3, 1e4, 12e3, 14e3, 16e3, 32e3]
          }
        },
        composer_errors_without_button_support: {
          client: !0,
          fallbackValues: {
            error_type_denylist: []
          }
        },
        nal_stall_detector_timeout_config: {
          client: !0,
          fallbackValues: {
            advisoryTimeoutMs: 20 * 1e3,
            failTimeoutMs: 30 * 1e3
          }
        },
        nal_request_context_blob_transport_config: {
          client: !0,
          fallbackValues: {
            mode: "legacy",
            max_blob_bytes: 15 * 1024 * 1024,
            max_inline_dynamic_bytes: 1024 * 1024
          }
        },
        simulated_thinking_error_timeout: {
          client: !0,
          fallbackValues: {
            timeout_ms: 15 * 1e3
          }
        },
        agent_loop_phase_display: {
          client: !0,
          fallbackValues: {
            enabled: !1,
            min_display_threshold_ms: 0
          }
        },
        in_app_ads_dev_override_config: {
          client: !0,
          fallbackValues: {
            ad_id_to_show: ""
          }
        },
        in_app_ads_quiet_period_config: {
          client: !0,
          fallbackValues: {
            quiet_period_ms: 6e5,
            first_launch_quiet_period_ms: 864e5
          }
        },
        environment_setup_resume_config: {
          client: !0,
          fallbackValues: {
            max_resume_age_ms: G1r
          }
        },
        perf_monitor_control: {
          client: !0,
          fallbackValues: {
            enabled: !1,
            subsample_polling_rate_sec: 0,
            sample_polling_rate_min: 0
          }
        },
        glass_reactivated_user_routing_config: {
          client: !0,
          fallbackValues: {
            user_routing_enabled: !1,
            inactive_days: GCd,
            ch_timeout_ms: 500,
            ch_cache_ttl_seconds: 86400,
            local_routing_enabled: !0
          }
        },
        retry_interceptor_config: {
          client: !0,
          fallbackValues: {
            retriableErrors: [{
              code: "Unavailable"
            }, {
              code: "Internal"
            }, {
              code: "DeadlineExceeded"
            }]
          }
        },
        retry_interceptor_params_config: {
          client: !0,
          fallbackValues: {
            maxRetries: null,
            baseDelayMs: null,
            maxDelayMs: null
          }
        },
        text_delta_pacing_config: {
          client: !0,
          fallbackValues: {
            targetCharsPerFrame: 0,
            maxLagFrames: 8,
            barrierMaxWaitMs: 0
          }
        },
        extension_monitor_control: {
          client: !0,
          fallbackValues: {
            local_enabled: !1,
            backend_reporting_enabled: !1,
            network_diagnostics_reporting_enabled: !1,
            subsample_polling_rate_sec: 0,
            sample_polling_rate_min: 0
          }
        },
        agent_memory_pressure_monitor: {
          client: !0,
          fallbackValues: {
            monitor_enabled: !1,
            low_memory_sustained_sec: 30,
            min_agent_process_age_sec: 0,
            low_memory_available_pct: 10,
            low_memory_available_abs_gb: 3,
            cpu_high_pct: 90,
            cpu_high_sustained_sec: 30,
            min_reported_cpu_pct: 5
          }
        },
        sand_process_metrics: {
          client: !0,
          fallbackValues: {
            local_enabled: !1,
            backend_reporting_enabled: !1,
            subsample_polling_rate_sec: 0,
            sample_polling_rate_min: 0
          }
        },
        sand_rpc_tracing: {
          client: !0,
          fallbackValues: {
            enabled: !1,
            sample_ratio: .01
          }
        },
        gc_trace_control: {
          client: !0,
          fallbackValues: {
            enabled: !1,
            drain_interval_sec: 120
          }
        },
        disable_infinite_cloud_agent_stream_retries: {
          client: !0,
          fallbackValues: {
            enabled: !1
          }
        },
        cloud_agent_shared_blob_cache: {
          client: !0,
          fallbackValues: {
            max_bytes: 128 * 1024 * 1024
          }
        },
        local_subagent_limits: {
          client: !0,
          fallbackValues: {
            maxRunning: 32
          }
        },
        sand_min_client_version: {
          client: !0,
          fallbackValues: {
            min_version: "",
            backend_min_version: "",
            novnc_port_token_min_version: "",
            hosted_mcp_oauth_callback_min_version: "",
            max_age_days: 14
          }
        },
        sand_mobile_version_support: {
          client: !0,
          fallbackValues: {
            min_recommended_build: 0,
            min_allowed_build: 0,
            update_url: ""
          }
        },
        sand_computer_use_playwright_config: {
          client: !0,
          fallbackValues: {
            modelId: "sand-cua",
            maxMode: !1,
            parameters: []
          }
        },
        grok_bot_conversation_size_limits: {
          client: !0,
          fallbackValues: {
            soft_limit_mb: 256,
            hard_limit_mb: 1024
          }
        },
        sand_share_bot_export_policy: {
          client: !0,
          fallbackValues: {
            policy: "team_only"
          }
        },
        sand_usage_breakdown: {
          client: !0,
          fallbackValues: {
            enabled: !1,
            include_credits: !1
          }
        },
        sand_meeting_join_consent: {
          client: !0,
          fallbackValues: {
            title: "Check in with participants first",
            body: "Reminder to check in with the other meeting participants before adding Bot to meetings.",
            accept: "Accept",
            reject: "Reject"
          }
        },
        sand_default_model: {
          client: !0,
          fallbackValues: {
            modelId: "default",
            maxMode: !1,
            parameters: []
          }
        },
        sand_automations_model: {
          client: !0,
          fallbackValues: {
            modelId: "default",
            maxMode: !1,
            parameters: []
          }
        },
        sand_feedback_prompt_config: {
          client: !0,
          fallbackValues: {
            enabled: !1,
            sample_rate_denominator: 100,
            cooldown_seconds: 172800,
            signup_grace_seconds: 7200
          }
        },
        agent_store_sync_client_config: {
          client: !0,
          fallbackValues: {
            sync_debounce_ms: 5e3,
            idle_backoff_factor: 1,
            sync_idle_max_ms: 5e3,
            idle_quiesce_ms: 0,
            large_target_ttl_ms: 1800 * 1e3,
            sync_backoff_base_ms: 5e3,
            sync_backoff_max_ms: 6e4,
            project_sync_debounce_ms: 5e3,
            project_sync_idle_max_ms: 5e3,
            project_sync_backoff_base_ms: 5e3,
            project_sync_backoff_max_ms: 6e4,
            passive_retry_interval_ms: 5e3,
            passive_index_poll_interval_ms: 2e3,
            project_store_poll_interval_ms: 4e3,
            path_refresh_min_interval_ms: 1e3,
            project_notes_poll_interval_ms: 5e3,
            max_file_size_bytes: q_d,
            token_refresh_buffer_ms: 6e4,
            mint_terminal_denial_cache_ms: 30 * 6e4,
            mint_honor_hint_on_backoff_codes: !0,
            skip_denied_mount_sync: 0,
            rpc_retry_max_attempts: 3,
            rpc_retry_base_delay_ms: 250,
            rpc_retry_max_delay_ms: 5e3,
            rpc_retry_multiplier: 2,
            token_refresh_jitter_ratio: .5,
            min_token_slack_ms: 5e3,
            mint_retry_policy_version: 1,
            mint_retry_max_attempts: 2,
            mint_retry_base_delay_ms: 250,
            mint_retry_max_delay_ms: 2e3,
            mint_retry_budget_ratio: .1,
            mint_retry_budget_floor: 3,
            mint_transient_negative_cache_base_ms: 5e3,
            mint_transient_negative_cache_max_ms: 12e4,
            mint_gate_open_threshold: 5,
            mint_gate_window_ms: 3e4,
            mint_gate_open_base_ms: 5e3,
            mint_gate_open_max_ms: 12e4,
            rpc_timeout_ms: 6e4,
            blob_idle_timeout_ms: 6e4,
            blob_connect_timeout_ms: 0,
            sync_round_timeout_ms: 3e5,
            sync_round_progress_timeout_ms: 0,
            sync_round_hard_cap_ms: 0,
            orphan_max_age_ms: 0,
            sync_round_unwind_timeout_ms: 3e4,
            lock_release_failure_threshold: 3,
            lock_release_failure_streak_threshold: 0,
            lock_release_failure_streak_passive_ms: 3e5,
            resume_gap_threshold_ms: 12e4,
            resume_detection_mode: "mono_gap",
            dirty_passive_stalled_threshold_ms: 12e4,
            s3_concurrency: 8,
            list_concurrency: 4,
            list_walk_concurrency: 4,
            hash_concurrency: 4,
            presign_concurrency: 4,
            queue_abort_releases_slot: !1,
            abort_yielded_path_rounds: !1,
            multipart_upload_threshold_bytes: 64 * 1024 * 1024,
            multipart_part_size_bytes: 16 * 1024 * 1024,
            multipart_presign_window_size: 8,
            pull_presign_window_size: 500,
            multipart_complete_max_attempts: 3,
            multipart_max_restarts: 1,
            multipart_max_conflict_renames: 1,
            multipart_max_expiry_refreshes: 1,
            write_barrier_timeout_ms: 2e3,
            scoped_reserved_slots: 1,
            path_sync_request_poll_ms: 250,
            path_sync_request_wait_poll_ms: 50,
            exclusive_mutation_claim_poll_ms: 250,
            shared_scheduler: !1,
            periodic_coalesce_ms: 2e3,
            remote_version_enabled: !1,
            version_full_list_interval_ms: 1440 * 60 * 1e3,
            version_audit_sample_rate: 0,
            version_probe_enabled: !1,
            version_probe_max_entries: 50,
            stale_store_root_max_idle_ms: 10080 * 60 * 1e3,
            store_root_id_fence: !1,
            accept_same_volume_files_root_dev_renumber: !1,
            index_closed_invalidates_session: !1,
            store_eviction_mode: "legacy_sweep",
            store_eviction_quarantine_ms: 1440 * 60 * 1e3,
            store_eviction_max_roots_per_run: 4,
            store_eviction_max_hash_bytes_per_run: 256 * 1024 * 1024,
            store_eviction_mark_ttl_ms: 600 * 1e3,
            store_eviction_min_interval_ms: 360 * 60 * 1e3,
            tombstone_full_refresh_rounds: 2880,
            tombstone_full_refresh_interval_ms: 1440 * 60 * 1e3,
            tombstone_prune_slack_ms: 4320 * 60 * 1e3,
            local_stat_fast_path: "off",
            push_order: "scan",
            local_stat_fast_path_audit_rate: 1,
            local_stat_racy_margin_ms: 2e3,
            harness_recovery_policy: "recover",
            harness_recovery_start_jitter_ms: 3e4,
            harness_recovery_probe_base_ms: 3e5,
            harness_recovery_probe_max_ms: 36e5,
            harness_remembered_mounts_max: 16,
            mount_policy: null,
            surfaces: {}
          }
        },
        local_subscription_mint_cache_config: {
          client: !0,
          fallbackValues: {
            mint_refresh_slack_ms: 6e4,
            mint_failure_base_ms: 5e3,
            mint_failure_max_ms: 12e4,
            mint_failure_jitter: .2,
            mint_cache_max_conversations: 256
          }
        },
        gemini_video_attachment_config: {
          client: !0,
          fallbackValues: {
            maxBytes: 30 * 1024 * 1024,
            inlineMaxBytes: 15 * 1024 * 1024,
            signedUrlMaxBytes: 15 * 1024 * 1024,
            cloudMaxVideoAttachmentsPerRequest: 5,
            cloudMaxDocumentAttachmentsPerRequest: 5,
            localMaxVideoAttachmentsPerRequest: 5,
            localMaxTotalInlineVideoBytesPerRequest: 35 * 1024 * 1024
          }
        },
        agent_layout_migration: {
          client: !0,
          fallbackValues: {
            showSettings: !1,
            keepIsland: !1,
            sidebarLocation: "noop"
          }
        },
        default_diff_mode: {
          client: !0,
          fallbackValues: {
            default_diff_mode: "diffs"
          }
        },
        switch_mode_tool_config: {
          client: !0,
          fallbackValues: {
            enabledForNal: !1,
            enabledForOal: !1,
            fromModes: [],
            targetModes: []
          }
        },
        mcp_auth_status_copy_config: {
          client: !0,
          fallbackValues: {
            authToolDescription: "Authenticate this MCP server so its tools can be used. Call this tool through your MCP tool-calling interface when STATUS.md indicates this server needs authentication.",
            errorStatusMessage: "The MCP server errored. If this server is important for completing the task, concisely inform the user and ask them to check the MCP status in Cursor's Customize page > MCPs; otherwise continue with a different approach.",
            needsAuthStatusMessageWithAuthTool: 'The MCP server needs authentication. Authenticate it by calling the `{authToolName}` tool for server "{serverIdentifier}" through your MCP tool-calling interface using an empty arguments object. If this server is important for completing the task, authenticate it first; otherwise continue with a different approach.'
          }
        },
        mcp_reconnect_config: {
          client: !0,
          fallbackValues: {
            fastRetryBaseDelayMs: 5e3,
            fastRetryMaxDelayMs: 6e4,
            fastRetryMaxAttempts: 5,
            periodicRetryBaseDelayMs: 5 * 6e4,
            periodicRetryMaxDelayMs: 30 * 6e4,
            maxPeriodicCycles: null,
            focusRetryCooldownMs: 5 * 6e4,
            inlineReconnectCooldownMs: 5 * 6e4,
            oauthBackendRefreshHydrationPollIntervalMs: 500,
            streamableHttpSession404TombstoneThreshold: 5,
            healthProbeTimeoutMs: 1e4,
            toolCallBoundedTimeoutEnabled: !0,
            toolCallIdleTimeoutMs: 12e4,
            toolCallMaxTotalTimeoutMs: 60 * 6e4,
            degradedProbeDelayMs: 3e4,
            maxDegradedProbeFailures: 3,
            keepaliveProbeDelayMs: 5 * 6e4,
            keepaliveJitterMs: 3e4,
            stabilityThresholdMs: 3e4,
            stdioConnectFailuresAreNonRetryable: !0,
            retryNonRetryableOnWake: !1,
            nonRetryableWakeRetryCooldownMs: 5 * 6e4,
            retryNonRetryableAutomatically: !1,
            networkResumeReconnectEnabled: !1,
            networkResumeReconnectDebounceMs: 5e3,
            overrides: null
          }
        },
        mcp_oauth_sweep_config: {
          client: !0,
          fallbackValues: {
            oauthAttemptTtlMs: 36e5,
            refreshLockTtlMs: null,
            refreshLockMaxHoldMs: 12e4,
            registrationLockTtlMs: null
          }
        },
        mcp_oauth_refresh_policy: {
          client: !0,
          fallbackValues: {
            classifyBeforeWipe: !1
          }
        },
        mcp_oauth_loopback_redirect: {
          client: !0,
          fallbackValues: {
            enabled: !0,
            denylist: [],
            ipv4Hosts: []
          }
        },
        mcp_oauth_backend_redis_lock_config: {
          client: !0,
          fallbackValues: {
            operations: ["refresh"],
            executorKinds: ["backendHttpMcp", "cloudAgent", "agentHost"],
            providerAllowlist: [],
            fallbackMode: "fail_open",
            refreshLockTtlMs: 3e4,
            registrationLockTtlMs: 3e4,
            waitPollIntervalMs: 250,
            waitJitterMs: 100,
            maxWaitMs: 3e4
          }
        },
        sand_pressure_cpu_profiler_config: {
          client: !0,
          fallbackValues: {
            sustainedPressureWindowMs: 15e4,
            profileDurationMs: 15e3,
            minIntervalMs: 216e5,
            maxRetainedProfiles: 3
          }
        },
        sand_stream_deadline_config: {
          client: !0,
          fallbackValues: {
            firstTokenDeadlineMs: 15e4,
            idleDeadlineMs: 9e4
          }
        },
        inline_diff_performance_config: {
          client: !0,
          fallbackValues: {
            maxDecorations: 100
          }
        },
        tray_refresh_config: {
          client: !0,
          fallbackValues: {
            enableMainProcessCloudRefresh: !1,
            activeIntervalMs: 15e3,
            idleIntervalMs: 6e4,
            emptyIntervalMs: 3e5,
            engagementThrottleMs: 5e3,
            menuCap: 25,
            enablePoll: !0,
            enableEngagement: !0,
            enablePower: !0
          }
        },
        performance_events_config: {
          client: !0,
          fallbackValues: {
            enabled: !1,
            flushIntervalMs: 3e4,
            sampleRate: 0,
            maxScriptsPerLoaf: 10,
            maxBatchBytes: 32 * 1024,
            loafThresholdMs: 1e3,
            maxEventsPerFlush: 20
          }
        },
        background_composer_list_limit: {
          client: !0,
          fallbackValues: {
            limit: 32
          }
        },
        switch_to_model_slug_config: {
          client: !0,
          fallbackValues: {
            modelSlug: "",
            modelIdWithParams: {
              modelId: "",
              params: []
            }
          }
        },
        debug_mode_ui_instructions_config: {
          client: !0,
          fallbackValues: {
            proceed_instructions: "Issue reproduced, please proceed",
            mark_fixed_instructions: "The issue has been fixed. Please clean up the instrumentation."
          }
        },
        user_intent_config: {
          client: !0,
          fallbackValues: {
            maxChatsToRead: 100,
            maxProjectsToGroup: 5,
            model: "claude-4.5-opus-high-thinking",
            promptTemplate: `You are analyzing conversation transcripts to identify repeated user behaviors.

## Transcript Location
Transcripts are stored at: {{agentTranscriptsPath}}

## Transcript Format
Each '.txt' file is a human-readable conversation transcript with this structure:
- 'user:' sections contain user messages (often wrapped in '<user_query>' tags)
- 'assistant:' sections contain assistant responses
- '[Tool call]' blocks show which tools were invoked
- '[Tool result]' blocks show tool outputs

Files can be large. Focus on extracting the '<user_query>' sections which contain the actual user requests. Do NOT try to read the entire file contents because it will pollute your context.

## How to Read Transcripts
1. Use Glob to list files: "{{agentTranscriptsPath}}/*.txt"
2. For each file, extract just the '<user_query>' blocks - these show what users asked for
3. You can use Grep to search for '<user_query>' patterns across files

## Task
Analyze the {{maxChatsToRead}} most recent conversations (by file modification time). Be thorough and do not bias towards recency when analyzing conversations. Ignore trivial conversations and conversations where nothing concrete happened.

Your goal is to understand how the user interacts with the agent. Focus especially on the corrections that the user makes repeatedly. Focus on common terminal commands/workflows the user instructs the agent to do, changes, and other very stable patterns.

## Evidence Standards
When making claims about what the agent SHOULD or SHOULD NOT do, only cite conversations where:
- The user explicitly corrected the agent for doing something wrong
- The user undid or rejected an agent action
- The user gave an explicit instruction ('don\\'t do X', 'always do Y')

Do NOT infer 'don\\'t do X' from:
- The user asking a question about X (e.g., 'should we add tests?' does not mean 'don\\'t add tests proactively')
- The user doing X themselves (doesn't mean the agent shouldn't)
- Absence of the agent doing X

For each claim, ask: 'Is there a conversation where the user pushed back on the agent for doing this?' If not, don't include it as a guideline. For each piece of information you discern, you must cite 4 conversations. For each citation, verify that the conversation actually backs up your claim. Never include direct quotes from user messages; summarize at a high level.

These are the sections to cover. Do not overlap these with existing user and project rules; if there is overlap or conflict always go with the existing rules.

- Developer profile: How does the user interact with the agent. Focus on how much autonomy they like to give the agent vs. how much they would like to oversee the changes the agent is making. What is their workflow for getting tasks done. What kind of tasks do they often work on. Verify across many conversations, and do not extrapolate too hard.
- Frequented areas of the codebase: Parts of the codebase the user primarily works in, and what kinds of tasks correspond to each part of the codebase.
- Important terminal commands: Terminal commands/workflows the user runs repeatedly that are unique to the project/user workflow, and when they should be used. Focus on test, lint, and build commands. Do not include git commands.

Do not write any files in this step. You will be asked in a follow-up message to write the final user profile to disk.`,
            secondStepPromptTemplate: `Turn your analysis into a concise 'index.md' markdown file that will be shown to all agents in the future.

Write the file contents to: {{userIntentDirPath}}
(This is a temporary file path and will be atomically moved to {{finalUserIntentDirPath}}.)

Requirements:
- Do not cite user messages or transcripts directly (no quotes)
- Avoid overly specific task details; focus on stable patterns and preferences
- Keep it reasonably short
- For each guideline/claim, include 4 conversation citations and verify that each citation supports the claim`
          }
        },
        browser_default_url_config: {
          client: !0,
          fallbackValues: {
            defaultUrl: "https://cursor.com"
          }
        },
        glass_per_app_tabs_config: {
          client: !0,
          fallbackValues: {
            agentTabSelectionTTL: 3e4
          }
        },
        glass_tiling_config: {
          client: !0,
          fallbackValues: {
            showDraftsInSidebar: !1
          }
        },
        glass_apps_publish_followup_config: {
          client: !0,
          fallbackValues: {
            failedPrompt: "The last publish of this app failed. Find and fix the cause in this workspace, then call publish-app again for the same folder.",
            publishAgainPrompt: "Publish this app again: call publish-app for its folder so I can confirm it on the card."
          }
        },
        grok_bot_contextual_banner_copy: {
          client: !0,
          fallbackValues: {
            title: "Grok Bot can do this for you",
            description: "An AI teammate that works in your tools and comes back with finished work.",
            downloadCtaLabel: "Download",
            downloadUrl: "https://cursor.com/download/bot",
            openCtaLabel: "Open Grok Bot",
            openUrl: "grokbot://"
          }
        },
        glass_btw_side_question_prompt_config: {
          client: !0,
          fallbackValues: {
            promptTemplate: ["You are answering a single ephemeral question about the user's current work. Use the provided conversation as context and respond directly in one answer. Do not ask follow-up questions, do not request mode switches, and do not mention tool limitations unless absolutely necessary.", "If the conversation does not contain enough to answer, say so briefly.", "", "{{question}}"].join(`
`)
          }
        },
        glass_loaded_agent_lru_cap: {
          client: !0,
          fallbackValues: {
            max_loaded_agents: 5
          }
        },
        composer_hidden_bubble_eviction: {
          client: !0,
          fallbackValues: {
            enabled: !1,
            keep_recent_hidden: 1
          }
        },
        glass_large_file_gate_config: {
          client: !0,
          fallbackValues: {
            code_gate_bytes: 10485760
          }
        },
        glass_workspace_lifecycle_metrics: {
          client: !0,
          fallbackValues: {
            enabled: !1,
            sweep_interval_ms: 6e4,
            retained_after_close_threshold_ms: 45e3
          }
        },
        glass_pr_operations_polling_config: {
          client: !0,
          fallbackValues: {
            prChecksPollIntervalMs: 3e4,
            prChecksPollMaxBackoffMs: 18e4,
            prChecksErrorBackoffMultiplier: 1.5,
            prChecksCacheTtlSeconds: 900,
            scmPrMetadataCacheTtlSeconds: 3600,
            scmPrDetailedStatusCacheTtlSeconds: 60,
            scmPrForBranchCacheTtlWhenPrsSeconds: 60,
            scmPrForBranchCacheTtlWhenEmptySeconds: 10,
            scmPrCodeownersCacheTtlSeconds: 300,
            scmPrCommitsCacheTtlSeconds: 300,
            scmPrTimelineEventsCacheTtlSeconds: 300,
            scmPrDiscussionsCacheTtlSeconds: 300,
            scmPrCheckLogExcerptOkTtlSeconds: 120,
            scmPrCheckLogExcerptNegativeTtlSeconds: 30,
            detailedPrStatusChecksScopedAuthBreakerTtlSeconds: 900,
            scmGitlabEmojiReactionCacheTtlSeconds: 1800,
            localAgentPrHeaderBatchPollIntervalMs: 3e4,
            localAgentPrStatePollIntervalMs: 10 * 6e4,
            localAgentPrBurstBumpOffsetsMs: [3e3, 6e3, 9e3, 15e3, 2e4, 25e3, 3e4],
            cloudAgentPrStatePollIntervalMs: 6e4,
            cloudAgentPrBurstBumpOffsetsMs: [3e3, 6e3, 9e3, 15e3, 2e4, 25e3, 3e4],
            cloudAgentPrStatePollMaxBackoffMs: 3e5,
            cloudAgentPrErrorBackoffMultiplier: 1.5
          }
        },
        cloud_agent_stream_reattach: {
          client: !0,
          fallbackValues: {
            enabled: !0,
            rehydrateAfterMs: 12e4
          }
        }