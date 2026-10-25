tool_limits_config: {
          client: !0,
          fallbackValues: {
            readFilesToolMaxFileSizeInBytes: 2e6,
            editFileToolMaxFileSizeInChars: 15e4,
            fileSearchToolMaxResults: 10,
            listDirV2ClientSideCharacterBudget: 1e3,
            readFileV2ToolMaxFileSizeInBytes: 2e8,
            composerDiffMaxComputationTimeMs: 2e3
          }
        },
        update_prompt_config: {
          client: !0,
          fallbackValues: {
            min_hours_between_prompts: 48,
            max_prompts_per_version: 3,
            max_prompts_per_day: 1,
            snooze_duration_hours: 72
          }
        },
        internal_release_track_override: {
          client: !0,
          fallbackValues: {
            releaseTrack: "",
            statsigUrl: "",
            unlockInternalTracks: !1
          }
        },
        sand_internal_release_track_override: {
          client: !0,
          fallbackValues: {
            releaseTrack: "",
            unlockInternalTracks: !1
          }
        },
        sand_host_bundle_channel: {
          client: !0,
          fallbackValues: {
            channel: "",
            watchIntervalMs: null
          }
        },
        giant_json_stringify_config: {
          client: !0,
          fallbackValues: {
            sentry_threshold_bytes: 1e7,
            attach_content: !1
          }
        },
        giant_buffer_retention_config: {
          client: !0,
          fallbackValues: {
            allocation_threshold_bytes: 33554432,
            blob_url_threshold_bytes: 33554432,
            retention_age_ms: 3e5,
            sweep_interval_ms: 6e4
          }
        },
        giant_json_parse_config: {
          client: !0,
          fallbackValues: {
            sentry_threshold_bytes: 1e9
          }
        },
        giant_vsbuffer_decode_config: {
          client: !0,
          fallbackValues: {
            sentry_threshold_bytes: 2e7
          }
        },
        mcp_ipc_timeouts: {
          client: !0,
          fallbackValues: {
            metadata_timeout_ms: 1e4,
            lifecycle_timeout_ms: 1e4,
            dashboard_timeout_ms: 1e4,
            recovery_per_retry_timeout_ms: 1e4
          }
        },
        sentry_session_recording_config: {
          client: !0,
          fallbackValues: {
            replays_session_sample_rate: 0
          }
        },
        extension_signature_verification_bypass_list: {
          client: !0,
          fallbackValues: {
            extensionIds: ["nromanov.dotrush", "ms-python.python", "typescriptteam.native-preview", "typespec.typespec-vscode", "ms-toolsai.jupyter", "k3ndr1ckfu.tcl-language-support-for-vscode", "amiq.dvt"],
            remoteVerificationMinVersion: "2.25.0"
          }
        },
        sandbox_default_network_allowlist: {
          client: !0,
          fallbackValues: {
            allowlist: []
          }
        },
        auto_spillover_ui_config: {
          client: !0,
          fallbackValues: Jor
        },
        glass_perf_vote_config: {
          client: !0,
          fallbackValues: {
            enabled: !1,
            tagLabel: "Perf vibe check",
            yellowTooltip: "Report slow perf experience",
            redTooltip: "Report disruptive perf experience",
            yellowTitle: "Slow perf",
            redTitle: "Disruptive perf",
            noteSubtitle: "Add a note? (optional)",
            notePlaceholder: "What happened? e.g. switching chats took ~5s"
          }
        },
        portal_outage_alert: {
          client: !0,
          fallbackValues: {
            enabled: !1,
            title: "",
            description: ""
          }
        },
        slack_mcp_client_id: {
          client: !0,
          fallbackValues: {
            clientId: "3660753192626.8903469228982"
          }
        },
        shopify_mcp_client_id: {
          client: !0,
          fallbackValues: {
            clientId: "2a457b21c946d5bc8d1675d1b3b8c2d6"
          }
        },
        file_watcher_metrics_config: {
          client: !0,
          fallbackValues: {
            flush_delay_ms: 3e4
          }
        },
        file_watcher_forwarded_storm_config: {
          client: !0,
          fallbackValues: {
            window_ms: 1e4,
            min_events: 2500,
            report_throttle_ms: 3e5,
            top_buckets: 8
          }
        },
        cloud_agent_list_stream_config: {
          client: !0,
          fallbackValues: {
            enabled_platforms: [],
            safety_poll_interval_ms: 6e4,
            inactivity_timeout_ms: 45e3,
            max_consecutive_failures: 5,
            reconnect_base_delay_ms: 1e3,
            reconnect_max_delay_ms: 6e4,
            reconcile_delay_ms: 1e3,
            use_list_page_tokens: !0,
            split_project_list: !1,
            exclude_archived_default: !1,
            projects_only_owner_lookup: !1,
            projects_only_owner_lookup_max_projects: 5e3,
            membership_poll_interval_ms: 0,
            membership_safety_poll_interval_ms: 0
          }
        },
        statsig_dummy_gauge_config: {
          client: !0,
          fallbackValues: {
            dummy: 0
          }
        },
        memory_monitor_user_toast_config: {
          client: !0,
          fallbackValues: {
            heap_percent: 80
          }
        },
        cpu_monitor_config: {
          client: !0,
          fallbackValues: {
            total_cpu_percent: 250,
            process_cpu_percent: 95,
            sustained_seconds: 60,
            check_interval_seconds: 15,
            cooldown_seconds: 1800,
            include_system_processes: !0
          }
        },
        memory_pressure_profiling_config: {
          client: !0,
          fallbackValues: {
            trigger_heap_percent: 70,
            duration_seconds: 30,
            sampling_interval_bytes: 4096,
            cooldown_seconds: 300
          }
        },
        webview_inventory_config: {
          client: !0,
          fallbackValues: {
            enabled: !1,
            metrics_interval_seconds: 30,
            sample_interval_minutes: 5
          }
        },
        memory_monitor_config: {
          client: !0,
          fallbackValues: {
            base_threshold_mb: 1536,
            critical_offset_mb: 512,
            show_status_entry: !1,
            show_internal_warning_popup: !1,
            show_user_toast: !0,
            user_toast_heap_percent: 80,
            user_toast_live_heap_percent: 50,
            emit_heap_usage_metric: !1,
            emergency_profiling_enabled: !0,
            emergency_profiling_trigger_heap_percent: 70,
            emergency_profiling_duration_seconds: 30,
            emergency_profiling_sampling_interval_bytes: 4096,
            emergency_profiling_cooldown_seconds: 300
          }
        },
        plugin_onboarding_by_job_role: {
          client: !0,
          fallbackValues: {
            byJobRole: {},
            recommendedPluginNamesByJobRole: {}
          }
        },
        leaked_disposables_tracker: {
          client: !0,
          fallbackValues: {
            enabled: !1,
            reportIntervalMs: 6e4
          }
        },
        gc_disposable_leak_reporting: {
          client: !0,
          fallbackValues: {
            enabled: !1,
            sessionSampleRate: 0
          }
        },
        solidjs_memo_audit_config: {
          client: !0,
          fallbackValues: {
            enabled: !1,
            sampleRate: 1,
            maxEventsPerFlush: 5e4,
            reportIntervalMs: 6e4,
            deepProbe: !1,
            deepProbeSampleRate: .01,
            deepProbeMaxBytes: 16384,
            stackAttribution: !1,
            stackCreationSampleRate: .02,
            stackRedundantThreshold: 2,
            maxTrackedCreationStacks: 500,
            maxStackReportsPerSession: 10,
            maxStackBytes: 4e3
          }
        },
        solidjs_listener_stacks_config: {
          client: !0,
          fallbackValues: {
            enabled: !1,
            sampleRate: 1,
            observerThreshold: 2e3,
            maxTrackedSources: 500,
            maxReportsPerSession: 10,
            maxStackBytes: 4e3,
            totalObserverThreshold: 0,
            totalTriggeredSourceFloor: 200,
            totalTriggeredMaxReports: 20
          }
        },
        shell_exec_output_backpressure_config: {
          client: !0,
          fallbackValues: {
            outputSuppressionWindowMs: 6e4,
            outputSuppressionThresholdCharsPerSecond: 65536,
            outputSuppressionMinChars: 262144,
            outputLimiterFlushIntervalMs: 50,
            outputLimiterMaxBufferedBytes: 262144,
            extHostMinBatchIntervalMs: 50,
            extHostMaxBatchIntervalMs: 500,
            extHostBytesPerIntervalStep: 1e4
          }
        },
        canvas_prompt_text_config: {
          client: !0,
          fallbackValues: {
            skillDescription: "A Cursor Canvas is a live React app that the user can open beside the chat. You MUST use a canvas when the agent produces a standalone analytical artifact — quantitative analyses, billing investigations, security audits, architecture reviews, data-heavy content, timelines, charts, tables, interactive explorations, repeatable tools, or any response that benefits from visual layout. Especially prefer a canvas when presenting results from MCP tools (Datadog, Databricks, Linear, Sentry, Slack, etc.) where the data is the deliverable — render it in a rich canvas rather than dumping it into a markdown table or code block. If you catch yourself about to write a markdown table, stop and use a canvas instead. You MUST also read this skill whenever you create, edit, or debug any .canvas.tsx file.",
            errorFixPromptTemplate: ["The canvas at `{canvasPath}` has the following error:", "", '"""', "{errorMessage}", '"""', "", "Check if the canvas SDK has changed since this canvas was created.", "Update the canvas to use the latest SDK components according to the supplied documentation in the canvas skill."].join("\n"),
            welcomePageEnabled: !0,
            marketplaceCategoryKey: "canvas-featured",
            marketplaceMaxCards: 4
          }
        },
        glass_ftux_first_action_config: {
          client: !0,
          fallbackValues: {
            byJobRole: {}
          }
        },
        shutdown_hang_watchdog_config: {
          client: !0,
          fallbackValues: {
            per_joiner_warn_ms: 2e3,
            fire_on_will_shutdown_total_ms: 3e3,
            process_exit_total_ms: 5e3
          }
        },
        update_diagnostics: {
          client: !0,
          fallbackValues: {
            enabled: !1,
            restart_time_threshold_seconds: 30,
            attach_ship_it_log: !0,
            max_attachment_bytes: 5e6
          }
        },
        startup_diagnostics: {
          client: !0,
          fallbackValues: {
            enabled: !1,
            timer_name: "ellapsedLoadMainBundle",
            threshold_ms: 3e4
          }
        },
        renderer_ping_config: {
          client: !0,
          fallbackValues: {
            enabled: !1,
            ping_interval_ms: 5e3,
            block_threshold_ms: 15e3,
            collect_stack_traces: !0,
            report_rpc_drain: !1
          }
        },
        main_watcher_stall_probe_config: {
          client: !0,
          fallbackValues: {
            enabled: !1,
            flush_threshold_ms: 250,
            anchor_interval_ms: 1e3,
            anchor_lag_ms: 500,
            cooldown_ms: 6e4,
            session_cap: 10
          }
        },
        editor_input_latency_metrics_config: {
          client: !0,
          fallbackValues: {
            enabled: !1,
            sample_rate: .01,
            window_duration_ms: 6e4
          }
        },
        editor_tokenization_metrics_config: {
          client: !0,
          fallbackValues: {
            enabled: !1,
            sample_rate: .01,
            time_limit_ms: 500
          }
        },
        ripgrep_invocation_monitor_config: {
          client: !0,
          fallbackValues: {
            window_ms: 1e4,
            threshold: 50,
            max_records: 100,
            cooldown_ms: 3e5,
            report_to_sentry: !0,
            report_initialize_caches: !1
          }
        },
        grep_fallback_monitor_config: {
          client: !0,
          fallbackValues: {
            window_ms: 6e4,
            min_samples: 20,
            fallback_ratio_threshold: .5,
            cooldown_ms: 3e5,
            report_to_sentry: !0
          }
        },
        instant_grep_indexing_config: {
          client: !0,
          fallbackValues: {
            max_in_memory_documents: null
          }
        },
        git_diff_reply_limit_config: {
          client: !0,
          fallbackValues: {
            enabled: !0,
            max_reply_bytes: 31457280
          }
        },
        renderer_slow_interaction_sentry_config: {
          client: !0,
          fallbackValues: {
            enabled: !1,
            threshold_ms: 1e3,
            commit_attribution: !1
          }
        },
        glass_fps_monitor_config: {
          client: !0,
          fallbackValues: {
            enabled: !1,
            min_fps: 30,
            max_drops_per_interval: 3,
            interval_sec: 60,
            baseline_interval_sec: null,
            baseline_sample_rate: null
          }
        },
        mac_computer_use_sidecar_manifest: {
          client: !0,
          fallbackValues: {
            sidecarManifestUrl: ""
          }
        },
        windows_computer_use_sidecar_manifest: {
          client: !0,
          fallbackValues: {
            x64: "",
            arm64: ""
          }
        },
        computer_use_mcp_instructions: {
          client: !0,
          fallbackValues: {
            darwin: {
              companion: "",
              remote: ""
            },
            win32: ""
          }
        },
        change_monitor_enrollment: {
          client: !0,
          fallbackValues: {
            enrolled: !1,
            enableUI: !1,
            orgs: ["*"]
          }
        }