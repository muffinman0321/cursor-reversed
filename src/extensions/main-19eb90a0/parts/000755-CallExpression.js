_f({
        per_joiner_warn_ms: Uh().int().nonnegative(),
        fire_on_will_shutdown_total_ms: Uh().int().nonnegative(),
        process_exit_total_ms: Uh().int().nonnegative()
      }), _f({
        enabled: Wh(),
        restart_time_threshold_seconds: Uh().nonnegative(),
        attach_ship_it_log: Wh(),
        max_attachment_bytes: Uh().int().nonnegative()
      }), _f({
        enabled: Wh(),
        timer_name: Lf(["ellapsedLoadMainBundle", "ellapsedRunMainBundle", "ellapsedAppReady", "ellapsedExtensions", "ellapsedExtensionsReady", "ellapsedWindowLoad", "ellapsedRequire", "ellapsedEditorRestore", "ellapsedWorkbench", "ellapsedPreWorkbenchServices"]),
        threshold_ms: Uh().nonnegative()
      }), _f({
        enabled: Wh(),
        ping_interval_ms: Uh().int().positive(),
        block_threshold_ms: Uh().int().positive(),
        collect_stack_traces: Wh(),
        report_rpc_drain: Wh().optional()
      }), _f({
        enabled: Wh(),
        flush_threshold_ms: Uh().int().positive(),
        anchor_interval_ms: Uh().int().positive(),
        anchor_lag_ms: Uh().int().positive(),
        cooldown_ms: Uh().int().positive(),
        session_cap: Uh().int().positive()
      }), _f({
        enabled: Wh(),
        sample_rate: Uh().min(0).max(1),
        window_duration_ms: Uh().int().positive()
      }), _f({
        enabled: Wh(),
        sample_rate: Uh().min(0).max(1),
        time_limit_ms: Uh().int().positive().optional()
      }), _f({
        window_ms: Uh().int().positive(),
        threshold: Uh().int().positive(),
        max_records: Uh().int().positive(),
        cooldown_ms: Uh().int().nonnegative(),
        report_to_sentry: Wh(),
        report_initialize_caches: Wh()
      }), _f({
        window_ms: Uh().int().positive(),
        min_samples: Uh().int().positive(),
        fallback_ratio_threshold: Uh().min(0).max(1),
        cooldown_ms: Uh().int().nonnegative(),
        report_to_sentry: Wh()
      }), _f({
        max_in_memory_documents: Uh().int().positive().nullish()
      }), _f({
        enabled: Wh(),
        max_reply_bytes: Uh().int().positive()
      }), _f({
        enabled: Wh(),
        threshold_ms: Uh().int().positive(),
        commit_attribution: Wh().nullish()
      }), _f({
        enabled: Wh(),
        min_fps: Uh().int().positive(),
        max_drops_per_interval: Uh().int().nonnegative(),
        interval_sec: Uh().int().positive(),
        baseline_interval_sec: Uh().int().positive().nullish(),
        baseline_sample_rate: Uh().min(0).max(1).nullish()
      }), bf({
        sidecarManifestUrl: If([zf(""), $m().regex(/^https:\/\/downloads\.cursor\.com\/computer-use-sidecar\/releases\/[A-Za-z0-9][A-Za-z0-9._-]*\/[A-Za-z0-9][A-Za-z0-9._-]*\/[0-9a-f]{40}\.json$/)])
      }), bf({
        x64: If([zf(""), $m().regex(/^https:\/\/downloads\.cursor\.com\/computer-use-sidecar\/releases\/[A-Za-z0-9][A-Za-z0-9._-]*\/[A-Za-z0-9][A-Za-z0-9._-]*\/[0-9a-f]{40}-win32-x64\.json$/)]),
        arm64: If([zf(""), $m().regex(/^https:\/\/downloads\.cursor\.com\/computer-use-sidecar\/releases\/[A-Za-z0-9][A-Za-z0-9._-]*\/[A-Za-z0-9][A-Za-z0-9._-]*\/[0-9a-f]{40}-win32-arm64\.json$/)])
      }), bf({
        darwin: If([$m(), bf({
          companion: $m(),
          remote: $m()
        })]),
        win32: $m()
      }), _f({
        enrolled: Wh(),
        enableUI: Wh(),
        orgs: yf($m()).min(1)
      })