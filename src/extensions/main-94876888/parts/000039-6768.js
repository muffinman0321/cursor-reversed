6768(e, t, r) {
      "use strict";

      r.d(t, {
        Tr: () => u,
        dg: () => s,
        eZ: () => a,
        qA: () => i,
        sv: () => o,
        wW: () => c
      });
      var n = r(496);
      function s(e) {
        const t = (0, n.v)("stabilityThresholdMs", e) ?? 3e4;
        return Math.max(5e3, Math.min(Math.trunc(t), 6e5));
      }
      function o(e) {
        const t = (0, n.v)("degradedProbeDelayMs", e) ?? 3e4;
        return Math.max(1e3, Math.min(Math.trunc(t), 36e5));
      }
      function i(e) {
        const t = (0, n.v)("healthProbeTimeoutMs", e) ?? 1e4;
        return Math.max(1e3, Math.min(Math.trunc(t), 12e4));
      }
      function a(e) {
        const t = (0, n.v)("maxDegradedProbeFailures", e) ?? 3;
        return Math.max(1, Math.min(Math.trunc(t), 20));
      }
      function c(e) {
        const t = (0, n.v)("keepaliveProbeDelayMs", e) ?? 3e5;
        return Math.max(1e4, Math.min(Math.trunc(t), 36e5));
      }
      function u(e) {
        const t = (0, n.v)("keepaliveJitterMs", e) ?? 3e4;
        return Math.max(0, Math.min(Math.trunc(t), 36e5));
      }
    },
    3309(e, t, r) {
      "use strict";

      r.d(t, {
        C: () => s
      });
      var n = r(496);
      function s(e) {
        const t = (0, n.v)("inlineReconnectCooldownMs", e) ?? 3e5;
        return Math.max(1e3, Math.min(t, 36e5));
      }
    },
    4152(e, t, r) {
      "use strict";

      r.d(t, {
        J_: () => a,
        MB: () => i,
        X1: () => o,
        qh: () => c
      });
      var n = r(2573),
        s = r(496);
      function o(e) {
        return "connected" === e?.type;
      }
      function i(e) {
        return ("failed" === e.type || "closed" === e.type) && !1 === e.automaticRetry;
      }
      function a(e, t, r) {
        return ("failed" === e.type || "closed" === e.type) && (!1 !== e.automaticRetry || !0 === (0, s.v)("retryNonRetryableOnWake", r)) && "needsUserAuth" !== t.type && "expired" !== t.type;
      }
      function c(e, t) {
        return i(e) ? (0, s.v)("nonRetryableWakeRetryCooldownMs", t) ?? 3e5 : (0, n.e)(t);
      }
    },
    496(e, t, r) {
      "use strict";

      r.d(t, {
        l: () => p,
        v: () => f
      });
      var n = r(768);
      const s = ["fastRetryBaseDelayMs", "fastRetryMaxDelayMs", "fastRetryMaxAttempts", "periodicRetryBaseDelayMs", "periodicRetryMaxDelayMs", "maxPeriodicCycles", "focusRetryCooldownMs", "inlineReconnectCooldownMs", "streamableHttpSession404TombstoneThreshold", "healthProbeTimeoutMs", "toolCallIdleTimeoutMs", "toolCallMaxTotalTimeoutMs", "degradedProbeDelayMs", "maxDegradedProbeFailures", "keepaliveProbeDelayMs", "keepaliveJitterMs", "stabilityThresholdMs", "nonRetryableWakeRetryCooldownMs", "networkResumeReconnectDebounceMs"],
        o = ["stdioConnectFailuresAreNonRetryable", "retryNonRetryableOnWake", "retryNonRetryableAutomatically", "networkResumeReconnectEnabled", "toolCallBoundedTimeoutEnabled"];
      let i = {};
      function a(e, t) {
        const r = e[t];
        return "number" == typeof r && Number.isFinite(r) ? r : void 0;
      }
      function c(e, t) {
        const r = e[t];
        return "boolean" == typeof r ? r : void 0;
      }
      function u(e) {
        const t = {};
        for (const r of s) {
          const n = a(e, r);
          void 0 !== n && (t[r] = n);
        }
        for (const r of o) {
          const n = c(e, r);
          void 0 !== n && (t[r] = n);
        }
        return t;
      }
      function l(e) {
        if (!e || "object" != typeof e) return;
        const t = e,
          r = "string" == typeof t.identifier && t.identifier.length > 0 ? t.identifier : void 0,
          n = "string" == typeof t.hostname && t.hostname.length > 0 ? t.hostname.toLowerCase() : void 0;
        return void 0 !== r || void 0 !== n ? {
          ...u(t),
          ...(void 0 !== r ? {
            identifier: r
          } : {}),
          ...(void 0 !== n ? {
            hostname: n
          } : {})
        } : void 0;
      }
      function d(e, t) {
        if (!t) return !1;
        if (void 0 !== e.identifier && e.identifier !== t.identifier) return !1;
        if (void 0 !== e.hostname) {
          const r = function (e) {
            if (e && "stdio" !== e.type) return (0, n.si)(e.serverUrl);
          }(t.serverInfo);
          if (!r || r !== e.hostname) return !1;
        }
        return !0;
      }
      function p(e) {
        if (!e || "object" != typeof e) return void (i = {});
        const t = e,
          r = Array.isArray(t.overrides) ? t.overrides.map(l).filter(e => void 0 !== e) : void 0;
        i = {
          ...u(t),
          ...(void 0 !== r ? {
            overrides: r
          } : {})
        };
      }
      function f(e, t) {
        let r = i[e];
        for (const n of i.overrides ?? []) {
          if (!d(n, t)) continue;
          const s = n[e];
          void 0 !== s && (r = s);
        }
        return r;
      }
    },
    7223(e, t, r) {
      "use strict";

      r.d(t, {
        VO: () => c,
        Zo: () => o,
        pt: () => s
      });
      var n = r(496);
      function s(e) {
        const t = (0, n.v)("fastRetryMaxAttempts", e) ?? 5;
        return Math.max(1, Math.min(Math.trunc(t), 20));
      }
      function o(e) {
        const t = (0, n.v)("maxPeriodicCycles", e);
        if (void 0 !== t) return Math.max(0, Math.min(Math.trunc(t), 1e4));
      }
      function i(e, t) {
        return function (e) {
          const t = (0, n.v)("networkResumeReconnectDebounceMs", e) ?? 5e3;
          return Math.max(0, Math.min(Math.trunc(t), 18e5));
        }(t);
      }
      function a(e, t) {
        switch (e) {
          case "power_monitor_resume":
          case "unlock_screen":
            return function (e) {
              return (0, n.v)("networkResumeReconnectEnabled", e) ?? !1;
            }(t);
          default:
            return e;
        }
      }
      function c(e, t) {
        return {
          enabled: a(e, t),
          debounceMs: i(0, t)
        };
      }
    },
    7030(e, t, r) {
      "use strict";

      r.d(t, {
        Dk: () => s,
        Vi: () => o
      });
      var n = r(496);
      function s(e) {
        if (!e.sawSession404) return {
          nextCount: 0,
          shouldTombstone: !1
        };
        const t = e.currentCount + 1;
        return t >= e.threshold ? {
          nextCount: 0,
          shouldTombstone: !0
        } : {
          nextCount: t,
          shouldTombstone: !1
        };
      }
      function o(e) {
        const t = (0, n.v)("streamableHttpSession404TombstoneThreshold", e) ?? 5,
          r = Math.trunc(t);
        return Math.max(1, Math.min(r, 50));
      }
    },
    9175(e, t, r) {
      "use strict";

      r.d(t, {
        Gv: () => u,
        WQ: () => l,
        fh: () => a,
        tz: () => i,
        yD: () => c
      });
      var n = r(3168),
        s = r(496);
      function o(e) {
        const t = (0, s.v)("toolCallIdleTimeoutMs", e) ?? 12e4;
        return Math.max(5e3, Math.min(Math.trunc(t), 18e5));
      }
      function i(e, t, r) {
        const n = t?.enabled ?? function (e) {
          return (0, s.v)("toolCallBoundedTimeoutEnabled", e) ?? !0;
        }(r);
        if (!n) return {
          timeout: 36e5,
          ...(void 0 !== e ? {
            onprogress: e
          } : {})
        };
        const i = Math.max(5e3, Math.min(Math.trunc(t?.timeoutMs ?? o(r)), 18e5)),
          a = Math.max(i, Math.min(Math.trunc(t?.maxTotalTimeoutMs ?? function (e) {
            const t = o(e),
              r = (0, s.v)("toolCallMaxTotalTimeoutMs", e) ?? 36e5;
            return Math.max(t, Math.min(Math.trunc(r), 36e5));
          }(r)), 36e5));
        return {
          timeout: i,
          resetTimeoutOnProgress: !0,
          maxTotalTimeout: a,
          ...(void 0 !== e ? {
            onprogress: e
          } : {})
        };
      }
      function a(e, t, r = Date.now()) {
        if (void 0 === e.maxTotalTimeout) return e;
        const n = e.maxTotalTimeout - (r - t);
        return n <= 0 ? null : {
          ...e,
          timeout: Math.min(e.timeout, n),
          maxTotalTimeout: n
        };
      }
      function c() {
        return new Error("MCP error -32001: Request timed out");
      }
      function u(e) {
        const t = e instanceof Error ? e.message : String(e);
        return (0, n.v)(t);
      }
      function l(e, t, r) {
        return void 0 === r ? "legacy" : r > t && e >= r - 5e3 ? "max_total" : "idle";
      }
    }