jg = {
        fastRetryBaseDelayMs: Uh().min(1e3).max(36e5),
        fastRetryMaxDelayMs: Uh().min(1e3).max(36e5),
        fastRetryMaxAttempts: Uh().min(1).max(20).optional(),
        periodicRetryBaseDelayMs: Uh().min(3e4).max(36e5),
        periodicRetryMaxDelayMs: Uh().min(3e4).max(36e5),
        maxPeriodicCycles: Uh().min(0).max(1e4).nullish(),
        focusRetryCooldownMs: Uh().min(3e5).max(36e5),
        inlineReconnectCooldownMs: Uh().min(1e3).max(36e5).optional(),
        oauthBackendRefreshHydrationPollIntervalMs: Uh().min(200).max(5e3).optional(),
        streamableHttpSession404TombstoneThreshold: Uh().min(1).max(50).optional(),
        healthProbeTimeoutMs: Uh().min(1e3).max(12e4).optional(),
        toolCallBoundedTimeoutEnabled: Wh().optional(),
        toolCallIdleTimeoutMs: Uh().min(5e3).max(18e5).optional(),
        toolCallMaxTotalTimeoutMs: Uh().min(5e3).max(36e5).optional(),
        degradedProbeDelayMs: Uh().min(1e3).max(36e5).optional(),
        maxDegradedProbeFailures: Uh().min(1).max(20).optional(),
        keepaliveProbeDelayMs: Uh().min(1e4).max(36e5).optional(),
        keepaliveJitterMs: Uh().min(0).max(36e5).optional(),
        stabilityThresholdMs: Uh().min(5e3).max(6e5).optional(),
        stdioConnectFailuresAreNonRetryable: Wh().optional(),
        retryNonRetryableOnWake: Wh().optional(),
        nonRetryableWakeRetryCooldownMs: Uh().min(1e3).max(36e5).optional(),
        retryNonRetryableAutomatically: Wh().optional(),
        networkResumeReconnectEnabled: Wh().optional(),
        networkResumeReconnectDebounceMs: Uh().min(0).max(18e5).optional()
      },
      Gg = _f(jg).partial().extend({
        identifier: $m().optional(),
        hostname: $m().optional()
      }).refine(e => void 0 !== e.identifier || void 0 !== e.hostname, {
        message: "Each mcp_reconnect_config override requires identifier and/or hostname."
      }),
      zg = (_f({
        ...jg,
        overrides: yf(Gg).nullish()
      }), ["figma", "slack", "linear", "notion-workspace"]),
      Hg = yf(Tf("type", [_f({
        type: zf("app"),
        app: Lf(zg),
        title: $m().min(1),
        description: $m().min(1),
        prompt: $m().min(1)
      }).strict(), _f({
        type: zf("icon"),
        icon: $m().min(1),
        title: $m().min(1),
        description: $m().min(1),
        prompt: $m().min(1)
      }).strict()])).length(zg.length + 3).superRefine((e, t) => {
        const r = e.flatMap(e => "app" === e.type ? [e.app] : []),
          n = e.length - r.length;
        3 !== n && t.addIssue({
          code: Fg,
          message: `Expected exactly 3 icon actions, got ${n}`
        });
        for (const e of zg) {
          const n = r.filter(t => t === e).length;
          1 !== n && t.addIssue({
            code: Fg,
            message: `Expected exactly one "${e}" action, got ${n}`
          });
        }
      }),
      Wg = _f({
        coding: Hg,
        tasks: Hg
      }).strict(),
      Kg = ["software-engineer", "designer", "product-manager", "researcher", "data-scientist", "student", "marketer", "operations", "something-else"],
      Vg = Mf($m().max(100), Wg).superRefine((e, t) => {
        const r = new Set(Kg);
        for (const n of Object.keys(e)) r.has(n) || t.addIssue({
          code: Fg,
          message: `Unknown FTUX first-action job role key: ${n}`,
          path: [n]
        });
      })