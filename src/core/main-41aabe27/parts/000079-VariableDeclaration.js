var lH,
  dH,
  hy,
  uH,
  mH,
  lze = g({
    "watcherStallMonitor.js"() {
      "use strict";

      p(), re(), j(), ya(), tH(), nze(), qM(), lH = 6e4, dH = class extends Y {
        constructor(e, t, n) {
          super(), this.applicationStorageMainService = e, this.storageMainService = t, this.logService = n, this._config = gi, this._active = this._register(new Ot()), this._anchorExpectedAt = 0, this._skipAnchorRound = !1, this._win1s = new hy(1e3), this._win2s = new hy(2e3), this._win60s = new hy(6e4), this._sessionEmits = 0, this._suppressedSinceLast = 0, this._lastEmitAt = 0, this.applicationStorageMainService.whenReady.then(() => {
            this._store.isDisposed || (this._reconfigure(), this._register(this.storageMainService.applicationStorage.onDidChangeStorage(r => {
              r.key === JM && this._reconfigure();
            })));
          }).catch(r => this.logService.warn("[MainWatcherStall] Failed to initialize", r));
        }
        get active() {
          return this._active.value !== void 0;
        }
        onFlush(e) {
          const t = Date.now();
          this._win1s.bumpFlush(t, e.flushMs), this._win2s.bumpFlush(t, e.flushMs), e.flushMs >= this._config.flushThresholdMs && this._emitFlushStall(e, t);
        }
        onRawEvent() {
          this._win2s.bumpRawEvent(Date.now());
        }
        onProbeScheduled() {
          const e = Date.now();
          this._win1s.bumpProbe(e), this._win2s.bumpProbe(e);
        }
        onProbeCompleted(e) {
          this._win2s.addProbeMs(Date.now(), e);
        }
        onWatcherStart() {
          this._win60s.bumpChurn(Date.now());
        }
        onWatcherStop() {
          this._win60s.bumpChurn(Date.now());
        }
        _reconfigure() {
          if (this._config = this._readConfig(), !this._config.enabled) {
            this._stop();
            return;
          }
          this._active.value || this._start();
        }
        _start() {
          const e = new Te();
          this._active.value = e, qj(this), e.add(ge(() => qj(void 0)));
          for (const t of ["suspend", "resume", "lock-screen", "unlock-screen"]) e.add(O.fromNodeEventEmitter(rze, t)(() => this._rebaselineAnchor()));
          this._armAnchor(), this.logService.info(`[MainWatcherStall] enabled (flushThresholdMs=${this._config.flushThresholdMs}, anchorIntervalMs=${this._config.anchorIntervalMs}, anchorLagMs=${this._config.anchorLagMs})`);
        }
        _stop() {
          this._anchorTimer && (clearTimeout(this._anchorTimer), this._anchorTimer = void 0), this._active.clear();
        }
        _armAnchor() {
          this._anchorExpectedAt = Date.now() + this._config.anchorIntervalMs, this._anchorTimer = setTimeout(() => {
            try {
              this._anchorTick();
            } catch (e) {
              this.logService.warn(`[MainWatcherStall] anchor tick failed: ${e}`);
            } finally {
              this._active.value && this._armAnchor();
            }
          }, this._config.anchorIntervalMs), this._anchorTimer.unref?.();
        }
        _anchorTick() {
          const e = Date.now(),
            t = e - this._anchorExpectedAt;
          if (this._skipAnchorRound) {
            this._skipAnchorRound = !1;
            return;
          }
          t > lH || t >= this._config.anchorLagMs && this._emitTimersStall(t, e);
        }
        _rebaselineAnchor() {
          this._anchorExpectedAt = Date.now() + this._config.anchorIntervalMs, this._skipAnchorRound = !0;
        }
        _passEmissionGate(e) {
          return this._sessionEmits >= this._config.sessionCap || e - this._lastEmitAt < this._config.cooldownMs ? (this._suppressedSinceLast++, !1) : (this._sessionEmits++, this._lastEmitAt = e, !0);
        }
        _isSharedSession() {
          return this.applicationStorageMainService.getBoolean(YM, -1, !1);
        }
        _emitFlushStall(e, t) {
          if (this._passEmissionGate(t)) try {
            let n = 0;
            for (const o of e.fileChanges) o.type === 2 && n++;
            const r = this._suppressedSinceLast;
            this._suppressedSinceLast = 0;
            const s = Kj(),
              i = ize(e.flushMs),
              a = new uH(`main-process watcher flush stall: ${i}`);
            Ts(a, {
              captureContext: {
                level: "warning",
                tags: {
                  client_error_type: "main_watcher_flush_stall",
                  "event.process": "main",
                  dur_bucket: i,
                  coalesce_share: sH(e.coalesceMs, e.flushMs),
                  emit_share: sH(e.emitMs, e.flushMs),
                  in_events_bucket: xh(e.inEvents),
                  out_events_bucket: xh(e.outEvents),
                  in_deletes_bucket: xh(n),
                  entry: e.entry,
                  target_kind: e.targetKind,
                  path_class: sze(e.request.path),
                  children_bucket: oze(e.folderChildren),
                  flushes_1s: aH(this._win1s.flushes(t)),
                  probes_1s: oH(this._win1s.probes(t)),
                  pending_bucket: xh(e.pending),
                  emitted: e.emitted ? "1" : "0",
                  shared_session: this._isSharedSession() ? "1" : "0",
                  live_reqs_bucket: iH(s),
                  suppressed_since_last: cH(r)
                },
                extra: {
                  flush_ms: e.flushMs,
                  coalesce_ms: e.coalesceMs,
                  emit_ms: e.emitMs,
                  in_events: e.inEvents,
                  out_events: e.outEvents,
                  in_deletes: n,
                  pending: e.pending,
                  folder_children: e.folderChildren,
                  probe_ms_2s: this._win2s.probeMs(t),
                  raw_events_2s: this._win2s.rawEvents(t),
                  churn_60s: this._win60s.churn(t),
                  live_requests: s,
                  session_emits: this._sessionEmits,
                  suppressed_since_last: r,
                  flush_threshold_ms: this._config.flushThresholdMs,
                  anchor_interval_ms: this._config.anchorIntervalMs,
                  anchor_lag_ms: this._config.anchorLagMs,
                  cooldown_ms: this._config.cooldownMs,
                  session_cap: this._config.sessionCap
                },
                fingerprint: ["main_watcher_flush_stall"]
              }
            });
          } catch (n) {
            this.logService.warn(`[MainWatcherStall] Failed to emit flush stall: ${n}`);
          }
        }
        _emitTimersStall(e, t) {
          if (this._passEmissionGate(t)) try {
            const n = this._suppressedSinceLast;
            this._suppressedSinceLast = 0;
            const r = Kj(),
              s = this._win2s.flushes(t),
              i = this._win2s.probes(t),
              a = this._win2s.rawEvents(t),
              o = this._win2s.maxFlushMs(t),
              l = aze(e),
              d = new mH(`main-process timers stall: ${l}`);
            Ts(d, {
              captureContext: {
                level: "warning",
                tags: {
                  client_error_type: "main_timers_stall",
                  "event.process": "main",
                  lag_bucket: l,
                  max_flush_bucket: cze(o),
                  flushes_2s: aH(s),
                  probes_2s: oH(i),
                  events_2s: xh(a),
                  watcher_quiet: s === 0 && i === 0 && a === 0 ? "1" : "0",
                  shared_session: this._isSharedSession() ? "1" : "0",
                  live_reqs_bucket: iH(r),
                  suppressed_since_last: cH(n)
                },
                extra: {
                  lag_ms: e,
                  max_flush_ms_2s: o,
                  flushes_2s: s,
                  probes_2s: i,
                  probe_ms_2s: this._win2s.probeMs(t),
                  raw_events_2s: a,
                  churn_60s: this._win60s.churn(t),
                  live_requests: r,
                  session_emits: this._sessionEmits,
                  suppressed_since_last: n,
                  flush_threshold_ms: this._config.flushThresholdMs,
                  anchor_interval_ms: this._config.anchorIntervalMs,
                  anchor_lag_ms: this._config.anchorLagMs,
                  cooldown_ms: this._config.cooldownMs,
                  session_cap: this._config.sessionCap
                },
                fingerprint: ["main_timers_stall"]
              }
            });
          } catch (n) {
            this.logService.warn(`[MainWatcherStall] Failed to emit timers stall: ${n}`);
          }
        }
        _readConfig() {
          const e = this.applicationStorageMainService.get(JM, -1);
          if (typeof e != "string" || e.length === 0) return gi;
          try {
            const t = JSON.parse(e);
            return !t || typeof t != "object" ? gi : {
              enabled: typeof t.enabled == "boolean" ? t.enabled : gi.enabled,
              flushThresholdMs: Uh(t.flushThresholdMs, {
                fallback: gi.flushThresholdMs,
                min: 100,
                max: 5e3
              }),
              anchorIntervalMs: Uh(t.anchorIntervalMs, {
                fallback: gi.anchorIntervalMs,
                min: 500,
                max: 5e3
              }),
              anchorLagMs: Uh(t.anchorLagMs, {
                fallback: gi.anchorLagMs,
                min: 250,
                max: 5e3
              }),
              cooldownMs: Uh(t.cooldownMs, {
                fallback: gi.cooldownMs,
                min: 3e4,
                max: 6e5
              }),
              sessionCap: Uh(t.sessionCap, {
                fallback: gi.sessionCap,
                min: 1,
                max: 50
              })
            };
          } catch (t) {
            return this.logService.warn("[MainWatcherStall] Failed to parse mirrored config, using defaults", t), gi;
          }
        }
        dispose() {
          this._stop(), super.dispose();
        }
      }, hy = class {
        constructor(e) {
          this._widthMs = e, this._slotStart = Date.now(), this._curFlushes = 0, this._curProbes = 0, this._curProbeMs = 0, this._curRawEvents = 0, this._curMaxFlushMs = 0, this._curChurn = 0, this._prevFlushes = 0, this._prevProbes = 0, this._prevProbeMs = 0, this._prevRawEvents = 0, this._prevMaxFlushMs = 0, this._prevChurn = 0;
        }
        _rotate(e) {
          const t = e - this._slotStart;
          t < this._widthMs || (t >= 2 * this._widthMs ? (this._prevFlushes = 0, this._prevProbes = 0, this._prevProbeMs = 0, this._prevRawEvents = 0, this._prevMaxFlushMs = 0, this._prevChurn = 0, this._slotStart = e) : (this._prevFlushes = this._curFlushes, this._prevProbes = this._curProbes, this._prevProbeMs = this._curProbeMs, this._prevRawEvents = this._curRawEvents, this._prevMaxFlushMs = this._curMaxFlushMs, this._prevChurn = this._curChurn, this._slotStart += this._widthMs), this._curFlushes = 0, this._curProbes = 0, this._curProbeMs = 0, this._curRawEvents = 0, this._curMaxFlushMs = 0, this._curChurn = 0);
        }
        bumpFlush(e, t) {
          this._rotate(e), this._curFlushes++, t > this._curMaxFlushMs && (this._curMaxFlushMs = t);
        }
        bumpProbe(e) {
          this._rotate(e), this._curProbes++;
        }
        addProbeMs(e, t) {
          this._rotate(e), this._curProbeMs += t;
        }
        bumpRawEvent(e) {
          this._rotate(e), this._curRawEvents++;
        }
        bumpChurn(e) {
          this._rotate(e), this._curChurn++;
        }
        flushes(e) {
          return this._rotate(e), this._curFlushes + this._prevFlushes;
        }
        probes(e) {
          return this._rotate(e), this._curProbes + this._prevProbes;
        }
        probeMs(e) {
          return this._rotate(e), this._curProbeMs + this._prevProbeMs;
        }
        rawEvents(e) {
          return this._rotate(e), this._curRawEvents + this._prevRawEvents;
        }
        maxFlushMs(e) {
          return this._rotate(e), Math.max(this._curMaxFlushMs, this._prevMaxFlushMs);
        }
        churn(e) {
          return this._rotate(e), this._curChurn + this._prevChurn;
        }
      }, uH = class extends Error {
        constructor(e) {
          const t = Error.stackTraceLimit;
          Error.stackTraceLimit = 0, super(e), Error.stackTraceLimit = t, this.name = "MainWatcherFlushStall";
        }
      }, mH = class extends Error {
        constructor(e) {
          const t = Error.stackTraceLimit;
          Error.stackTraceLimit = 0, super(e), Error.stackTraceLimit = t, this.name = "MainTimersStall";
        }
      };
    }
  }),
  me,
  au = g({
    "descriptors.js"() {
      "use strict";

      p(), me = class {
        constructor(e, t = [], n = !1, r = !1) {
          this.ctor = e, this.staticArguments = t, this.supportsDelayedInstantiation = n, this.supportsLazyInstantiation = r;
        }
      };
    }
  }),
  gy,
  XM = g({
    "serviceCollection.js"() {
      "use strict";

      p(), gy = class {
        constructor(...e) {
          this._entries = new Map();
          for (const [t, n] of e) this.set(t, n);
        }
        set(e, t) {
          const n = this._entries.get(e);
          return this._entries.set(e, t), n;
        }
        has(e) {
          return this._entries.has(e);
        }
        get(e) {
          return this._entries.get(e);
        }
      };
    }
  }),
  QM,
  fy,
  dze = g({
    "mcpOAuthStore.js"() {
      "use strict";

      p(), ne(), QM = "mcpOAuthStore", fy = Q("mcpOAuthStoreMainService");
    }
  });
function _y(e) {
  try {
    const t = new URL(e),
      n = new URL(t.pathname, t.origin);
    return n.search = t.search, n.pathname.endsWith("/") && n.pathname.length > 1 && (n.pathname = n.pathname.slice(0, -1)), n.pathname === "/" ? n.origin + n.search : n.toString();
  } catch {
    return e.toLowerCase().trim();
  }
}
var uze,
  mze,
  pze,
  hze,
  Fh,
  gze,
  fze,
  Wh,
  _ze,
  vze,
  qs = g({
    "mcp-url-utils.ts"() {
      "use strict";

      p(), uze = BigInt(0), mze = BigInt(8), pze = BigInt(16), hze = BigInt(65535), Fh = "[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?", gze = new RegExp(`^(?:${Fh}\\.)*${Fh}$`), fze = new RegExp(`^\\*\\.(?:${Fh}\\.)*${Fh}$`), Wh = "(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)", _ze = new RegExp(`^${Wh}(?:\\.${Wh}){3}$`), vze = new RegExp(`^(?:${Wh}(?:\\.${Wh}){3}|[0-9a-f:]+)\\/\\d{1,3}$`);
    }
  }),
  Tze = g({
    "admin-mcp-policy.ts"() {
      "use strict";

      p(), qs();
    }
  }),
  pH = g({
    "mcp-tool-annotations.ts"() {
      "use strict";

      p(), Hs();
    }
  }),
  kze = g({
    "admin-mcp-tool-allowlist.ts"() {
      "use strict";

      p(), pH(), qs();
    }
  }),
  Sze = g({
    "async-cache.ts"() {
      "use strict";

      p();
    }
  }),
  ZM = g({
    "error-message-utils.ts"() {
      "use strict";

      p();
    }
  }),
  eP = g({
    "reconnect-manager.ts"() {
      "use strict";

      p(), Hs(), ZM();
    }
  }),
  yze = g({
    "tool-call-attempt.ts"() {
      "use strict";

      p(), Hs(), eP();
    }
  }),
  wze = g({
    "collect-paginated-mcp-list.ts"() {
      "use strict";

      p();
    }
  }),
  Eze = g({
    "environment-mcp-policy.ts"() {
      "use strict";

      p(), qs();
    }
  });
function bze(e) {
  hH = e;
}
function Rze(e) {
  return hH?.getLogger(e) ?? gH;
}
var hH,
  gH,
  fH = g({
    "logger.ts"() {
      "use strict";

      p(), gH = {
        info: () => {},
        warn: () => {},
        error: () => {},
        debug: () => {}
      };
    }
  });
function Cze(e) {
  const t = Rze(e.identifier);
  if (e.level === "error") {
    const n = e.error instanceof Error ? e.error : e.error !== void 0 ? new Error(String(e.error)) : void 0;
    t.error(e.message, n, e.metadata);
    return;
  }
  if (e.level === "warn") {
    t.warn(e.message, e.metadata);
    return;
  }
  if (e.level === "debug") {
    t.debug?.(e.message, e.metadata);
    return;
  }
  t.info(e.message, e.metadata);
}
function Ize(e) {
  return {
    mcpAuthMeta: e
  };
}
var Bh = g({
  "log-metadata.ts"() {
    "use strict";

    p(), fH();
  }
});
function Aze(e) {
  const t = new TextEncoder().encode(e);
  let n = "";
  for (const s of t) n += String.fromCharCode(s);
  return (typeof btoa == "function" ? btoa(n) : Buffer.from(t).toString("base64")).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/u, "");
}
var tP = g({
  "base64url.ts"() {
    "use strict";

    p();
  }
});
function nP({
  baseKey: e,
  identifier: t
}) {
  return `[${t}] ${e}`;
}
function rP({
  baseKey: e,
  serverUrl: t
}) {
  const n = _y(t);
  return `[url:${Aze(n)}] ${e}`;
}
function Mze(e) {
  return `[oauth-attempt:${e}] ${Mr.OAUTH_ATTEMPT_CLIENT_SECRET}`;
}
function Pze(e) {
  return `[oauth-attempt:${e}] ${Mr.CODE_VERIFIER}`;
}
var Mr,
  _H = g({
    "mcp-oauth-keys.ts"() {
      "use strict";

      p(), qs(), tP(), tP(), Mr = {
        CODE_VERIFIER: "mcp_code_verifier",
        SERVER_URL: "mcp_server_url",
        TOKENS: "mcp_tokens",
        CLIENT_INFORMATION: "mcp_client_information",
        OAUTH_RETENTION: "mcp_oauth_retention",
        OAUTH_ATTEMPT: "mcp_oauth_attempt",
        OAUTH_ATTEMPT_CLIENT_SECRET: "mcp_oauth_attempt_client_secret",
        UPDATED_AT: "mcp_oauth_updated_at_ms",
        GRANT_HOLD: "mcp_grant_hold"
      };
    }
  });
function Nze(e) {
  const n = (e.startsWith("[profile:") ? e.replace(/^\[profile:[^\]]+\] /, "") : e).match(/^\[([^\]]+)\] /);
  if (!n) return;
  const r = n[1];
  if (!(r.startsWith("url:") || r.startsWith("oauth-attempt:"))) return r;
}
function Dze(e) {
  return (e.startsWith("[profile:") ? e.replace(/^\[profile:[^\]]+\] /, "") : e).match(/^\[url:([^\]]+)\] /)?.[1];
}
function Oze(e) {
  const t = Nze(e);
  if (t) return t;
  const n = Dze(e);
  return n ? `url:${n}` : "unknown";
}
function Lze(e) {
  return e.includes(Mr.TOKENS) ? "tokens" : e.includes(Mr.CLIENT_INFORMATION) ? "client_information" : e.includes(Mr.CODE_VERIFIER) ? "verifier" : "multiple";
}
function Uze(e) {
  Cze({
    identifier: e.identifier,
    level: e.level ?? "info",
    message: e.message ?? vH[e.event],
    metadata: Ize({
      event: e.event,
      commandsVersion: e.commandsVersion ?? "process",
      mcpOAuthOwner: e.mcpOAuthOwner ?? "mcp_process",
      ...(e.fields ?? {})
    }),
    error: e.error
  });
}
function xze(e) {
  Uze({
    identifier: e.identifier,
    event: "mcp_oauth_credentials_cleared",
    level: e.level ?? "debug",
    commandsVersion: e.commandsVersion,
    mcpOAuthOwner: e.mcpOAuthOwner,
    fields: {
      reason: e.reason,
      clearScope: e.clearScope,
      storageKey: e.storageKey,
      hadRefreshToken: e.hadRefreshToken,
      ...(e.fields ?? {})
    }
  });
}
var vH,
  Fze = g({
    "oauth-log-events.ts"() {
      "use strict";

      p(), Bh(), _H(), vH = {
        mcp_oauth_callback_completion: "MCP OAuth callback exchange completed",
        mcp_oauth_token_save: "MCP OAuth tokens persisted",
        mcp_oauth_token_client_binding_mismatch: "MCP OAuth token client binding mismatch",
        mcp_oauth_tokens_returned: "MCP OAuth tokens returned to SDK",
        mcp_oauth_refresh_prepare: "MCP OAuth refresh prepared",
        mcp_oauth_refresh_error: "MCP OAuth refresh error",
        mcp_oauth_refresh_result: "MCP OAuth refresh result",
        mcp_oauth_refresh_lease_acquired: "MCP OAuth refresh lock acquired",
        mcp_oauth_refresh_lease_waiting: "MCP OAuth refresh lock held by sibling",
        mcp_oauth_refresh_lease_wait_complete: "MCP OAuth refresh lock released by sibling",
        mcp_oauth_refresh_lease_released: "MCP OAuth refresh lock released",
        mcp_oauth_refresh_lease_heartbeat_renewed: "MCP OAuth refresh lock heartbeat renewed",
        mcp_oauth_refresh_lease_heartbeat_lost: "MCP OAuth refresh lock heartbeat lost",
        mcp_oauth_sibling_refresh_detected: "MCP OAuth sibling already refreshed",
        mcp_oauth_invalidate_credentials_skipped: "MCP OAuth invalidate skipped \u2014 preserving tokens",
        mcp_oauth_sdk_refresh_catch_branch: "MCP OAuth SDK refresh catch branch",
        mcp_oauth_invalidate_credentials: "MCP OAuth credentials invalidated",
        mcp_oauth_credentials_cleared: "MCP OAuth credentials cleared (local housekeeping)",
        mcp_oauth_redirect: "MCP OAuth redirect"
      };
    }
  });
import "crypto";
var TH = g({
    "oauth-logging.ts"() {
      "use strict";

      p(), Bh(), Bh(), Fze();
    }
  }),
  kH,
  Wze,
  Bze = g({
    "http-logging.ts"() {
      "use strict";

      p(), Bh(), TH(), kH = ["AWS4-HMAC-SHA256", "Api-Key", "ApiKey", "Basic", "Bearer", "Bot", "DPoP", "Digest", "GNAP", "HOBA", "Key", "Mutual", "NTLM", "Negotiate", "OAuth", "PrivateToken", "SCRAM-SHA-1", "SCRAM-SHA-256", "Token", "vapid"], Wze = new Map(kH.map(e => [e.toLowerCase(), e]));
    }
  }),
  Gze = g({
    "permanent-grant-failure.ts"() {
      "use strict";

      p();
    }
  }),
  Vze = g({
    "mcp-sandbox-policy.ts"() {
      "use strict";

      p(), qs();
    }
  }),
  $ze = g({
    "mcp-sandbox-policy-fingerprint.ts"() {
      "use strict";

      p(), qs();
    }
  }),
  jze = g({
    "mcp-sandbox-unavailable-error.ts"() {
      "use strict";

      p();
    }
  }),
  Hze = g({
    "account-mcp-identifier.ts"() {
      "use strict";

      p();
    }
  }),
  qze = g({
    "mcp-config-service.ts"() {
      "use strict";

      p(), qs(), Hze();
    }
  }),
  To = g({
    "mcp-reconnect-config.ts"() {
      "use strict";

      p(), qs();
    }
  }),
  Kze,
  SH = g({
    "mcp-focus-retry-cooldown.ts"() {
      "use strict";

      p(), To(), Kze = 5 * 6e4;
    }
  }),
  zze,
  vy = g({
    "mcp-fsm-timing-config.ts"() {
      "use strict";

      p(), To(), zze = 5 * 6e4;
    }
  }),
  Yze,
  Jze = g({
    "mcp-inline-reconnect-cooldown.ts"() {
      "use strict";

      p(), To(), Yze = 5 * 6e4;
    }
  }),
  Xze = g({
    "mcp-network-resume-reconnect-policy.ts"() {
      "use strict";

      p(), SH(), To();
    }
  }),
  yH = g({
    "mcp-reconnect-runtime-policy.ts"() {
      "use strict";

      p(), To();
    }
  }),
  Qze = g({
    "mcp-session-404-tombstone-config.ts"() {
      "use strict";

      p(), To();
    }
  }),
  Zze = g({
    "mcp-supervisor-reconnect-policy.ts"() {
      "use strict";

      p();
    }
  }),
  eYe,
  tYe,
  nYe = g({
    "mcp-tool-call-timeout.ts"() {
      "use strict";

      p(), ZM(), To(), eYe = 60 * 6e4, tYe = 60 * 6e4;
    }
  }),
  wH = g({
    "active-activities.ts"() {
      "use strict";

      p(), vy();
    }
  }),
  rYe = g({
    "activity-reconciler.ts"() {
      "use strict";

      p(), wH();
    }
  }),
  EH = g({
    "auth-fsm.ts"() {
      "use strict";

      p();
    }
  }),
  sYe = g({
    "connect-flow-logic.ts"() {
      "use strict";

      p();
    }
  }),
  bH = g({
    "connection-fsm.ts"() {
      "use strict";

      p(), vy(), yH();
    }
  }),
  RH = g({
    "projection.ts"() {
      "use strict";

      p();
    }
  }),
  iYe = g({
    "coordinator.ts"() {
      "use strict";

      p(), EH(), bH(), RH();
    }
  }),
  CH = g({
    "oauth-errors.ts"() {
      "use strict";

      p();
    }
  });
import "@modelcontextprotocol/sdk/client/auth.js";
import "@modelcontextprotocol/sdk/server/auth/errors.js";
var IH = g({
    "error-classification.ts"() {
      "use strict";

      p(), CH(), ZM(), eP();
    }
  }),
  aYe = g({
    "event-classification.ts"() {
      "use strict";

      p(), IH();
    }
  }),
  oYe = g({
    "event-log.ts"() {
      "use strict";

      p();
    }
  }),
  cYe = g({
    "types.ts"() {
      "use strict";

      p(), vy();
    }
  }),
  lYe = g({
    "v2-types.ts"() {
      "use strict";

      p();
    }
  }),
  AH = g({
    "index.ts"() {
      "use strict";

      p(), wH(), rYe(), EH(), sYe(), bH(), iYe(), IH(), aYe(), oYe(), RH(), cYe(), lYe();
    }
  }),
  dYe = g({
    "oauth-client-provider.ts"() {
      "use strict";

      p();
    }
  }),
  uYe = g({
    "observability.ts"() {
      "use strict";

      p(), AH();
    }
  }),
  mYe = g({
    "oauth-scope-override.ts"() {
      "use strict";

      p();
    }
  }),
  pYe = g({
    "refresh-error-code-capture.ts"() {
      "use strict";

      p();
    }
  }),
  hYe = g({
    "resolved-oauth-client-id.ts"() {
      "use strict";

      p();
    }
  }),
  gYe,
  fYe = g({
    "rest-mcp-provider-metadata.ts"() {
      "use strict";

      p(), Hs(), gYe = 300 * 1e3;
    }
  }),
  _Ye = g({
    "unauthorized-request-tracker.ts"() {
      "use strict";

      p();
    }
  }),
  vYe = g({
    "abort-signal.ts"() {
      "use strict";

      p();
    }
  }),
  TYe = g({
    "mcp-host-environment.ts"() {
      "use strict";

      p();
    }
  }),
  kYe = g({
    "rest-mcp-cursor-auth.ts"() {
      "use strict";

      p(), Hs();
    }
  }),
  SYe = g({
    "sse-fallback.ts"() {
      "use strict";

      p();
    }
  }),
  yYe = g({
    "index.ts"() {
      p(), Tze(), kze(), Sze(), yze(), wze(), Eze(), Bze(), Bh(), pH(), TH(), Gze(), Vze(), $ze(), jze(), qs(), qze(), SH(), vy(), Jze(), Xze(), To(), yH(), Qze(), Zze(), nYe(), AH(), fH(), dYe(), uYe(), CH(), mYe(), pYe(), hYe(), fYe(), _Ye(), vYe(), TYe(), qs(), eP(), kYe(), SYe();
    }
  }),
  MH = g({
    "mcpOAuthKeys.js"() {
      "use strict";

      p(), _H(), qs();
    }
  });
import * as ko from "fs";
import * as ou from "path";
import { randomUUID as wYe } from "crypto";
function PH(e) {
  return Buffer.from(e, "utf8").toString("base64url");
}
function NH(e) {
  try {
    return Buffer.from(e, "base64url").toString("utf8");
  } catch {
    return;
  }
}
function EYe(e) {
  if (!e || typeof e != "object") return;
  const t = e;
  if (!(typeof t.attemptId != "string" || typeof t.createdAtMs != "number" || !Number.isFinite(t.createdAtMs))) return {
    attemptId: t.attemptId,
    createdAtMs: t.createdAtMs
  };
}