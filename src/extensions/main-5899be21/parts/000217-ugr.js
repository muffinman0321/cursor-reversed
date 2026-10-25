ugr = {
        fastRetryBaseDelayMs: ipr().min(1e3).max(36e5),
        fastRetryMaxDelayMs: ipr().min(1e3).max(36e5),
        fastRetryMaxAttempts: ipr().min(1).max(20).optional(),
        periodicRetryBaseDelayMs: ipr().min(3e4).max(36e5),
        periodicRetryMaxDelayMs: ipr().min(3e4).max(36e5),
        maxPeriodicCycles: ipr().min(0).max(1e4).nullish(),
        focusRetryCooldownMs: ipr().min(3e5).max(36e5),
        inlineReconnectCooldownMs: ipr().min(1e3).max(36e5).optional(),
        oauthBackendRefreshHydrationPollIntervalMs: ipr().min(200).max(5e3).optional(),
        streamableHttpSession404TombstoneThreshold: ipr().min(1).max(50).optional(),
        healthProbeTimeoutMs: ipr().min(1e3).max(12e4).optional(),
        toolCallBoundedTimeoutEnabled: fpr().optional(),
        toolCallIdleTimeoutMs: ipr().min(5e3).max(18e5).optional(),
        toolCallMaxTotalTimeoutMs: ipr().min(5e3).max(36e5).optional(),
        degradedProbeDelayMs: ipr().min(1e3).max(36e5).optional(),
        maxDegradedProbeFailures: ipr().min(1).max(20).optional(),
        keepaliveProbeDelayMs: ipr().min(1e4).max(36e5).optional(),
        keepaliveJitterMs: ipr().min(0).max(36e5).optional(),
        stabilityThresholdMs: ipr().min(5e3).max(6e5).optional(),
        stdioConnectFailuresAreNonRetryable: fpr().optional(),
        retryNonRetryableOnWake: fpr().optional(),
        nonRetryableWakeRetryCooldownMs: ipr().min(1e3).max(36e5).optional(),
        retryNonRetryableAutomatically: fpr().optional(),
        networkResumeReconnectEnabled: fpr().optional(),
        networkResumeReconnectDebounceMs: ipr().min(0).max(18e5).optional()
      },
      cgr = $pr(ugr).partial().extend({
        identifier: afr().optional(),
        hostname: afr().optional()
      }).refine(t => void 0 !== t.identifier || void 0 !== t.hostname, {
        message: "Each mcp_reconnect_config override requires identifier and/or hostname."
      }),
      lgr = ($pr({
        ...ugr,
        overrides: Opr(cgr).nullish()
      }), ["figma", "slack", "linear", "notion-workspace"]),
      mgr = Opr(Vpr("type", [$pr({
        type: lhr("app"),
        app: ahr(lgr),
        title: afr().min(1),
        description: afr().min(1),
        prompt: afr().min(1)
      }).strict(), $pr({
        type: lhr("icon"),
        icon: afr().min(1),
        title: afr().min(1),
        description: afr().min(1),
        prompt: afr().min(1)
      }).strict()])).length(lgr.length + 3).superRefine((t, r) => {
        const e = t.flatMap(t => "app" === t.type ? [t.app] : []),
          n = t.length - e.length;
        3 !== n && r.addIssue({
          code: igr,
          message: `Expected exactly 3 icon actions, got ${n}`
        });
        for (const t of lgr) {
          const n = e.filter(r => r === t).length;
          1 !== n && r.addIssue({
            code: igr,
            message: `Expected exactly one "${t}" action, got ${n}`
          });
        }
      }),
      dgr = $pr({
        coding: mgr,
        tasks: mgr
      }).strict(),
      fgr = ["software-engineer", "designer", "product-manager", "researcher", "data-scientist", "student", "marketer", "operations", "something-else"],
      pgr = Zpr(afr().max(100), dgr).superRefine((t, r) => {
        const e = new Set(fgr);
        for (const n of Object.keys(t)) e.has(n) || r.addIssue({
          code: igr,
          message: `Unknown FTUX first-action job role key: ${n}`,
          path: [n]
        });
      })