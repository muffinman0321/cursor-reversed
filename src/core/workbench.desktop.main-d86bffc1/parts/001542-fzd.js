function fzd(e) {
  return new Set([new URL(e.portalBaseUrl).hostname, new URL(e.portalWwwBaseUrl).hostname]);
}
var uzi,
  vzd = W({
    "cursor-web-base-urls.ts"() {
      "use strict";

      I(), uzi = {
        portalBaseUrl: "https://cursor.com",
        portalWwwBaseUrl: "https://www.cursor.com"
      };
    }
  });
function _zd(e) {
  return Szd.test(e);
}
function X8e(e) {
  return e.startsWith("bc-") && _zd(e.slice(3));
}
function opo(e) {
  return e === "changes" || e === "desktop";
}
function DWv(e) {
  return e.startsWith("/") && e.slice(1).split("/").every(t => t !== "" && t !== "." && t !== "..");
}
function apo({
  path: e,
  startLine: t,
  endLine: n
}) {
  if (!DWv(e)) return "invalid";
  if (t === void 0) return n === void 0 ? {
    path: e
  } : "invalid";
  const i = lpo.test(t) ? Number(t) : NaN,
    r = n === void 0 ? void 0 : lpo.test(n) ? Number(n) : NaN;
  return !Number.isSafeInteger(i) || i < 1 || r !== void 0 && (!Number.isSafeInteger(r) || r < i) ? "invalid" : r === void 0 ? {
    path: e,
    startLine: i
  } : {
    path: e,
    startLine: i,
    endLine: r
  };
}
function PWv(e) {
  const t = e.split("&").map(c => {
      const l = c.indexOf("=");
      return l < 0 ? {
        key: c,
        value: void 0
      } : {
        key: c.slice(0, l),
        value: c.slice(l + 1)
      };
    }),
    n = t.filter(({
      key: c
    }) => c === "file"),
    i = t.filter(({
      key: c
    }) => c === "L"),
    [r] = n,
    [s] = i;
  if (r === void 0) return;
  if (n.length > 1 || i.length > 1 || n.length + i.length < t.length || r.value === void 0) return "invalid";
  let o;
  try {
    o = decodeURIComponent(r.value);
  } catch {
    return "invalid";
  }
  if (s === void 0) return apo({
    path: o
  });
  const a = kzd.exec(s.value ?? "");
  return a?.[1] === void 0 ? "invalid" : apo({
    path: o,
    startLine: a[1],
    endLine: a[2]
  });
}
function LWv(e) {
  if (e.get("app") !== "files" || !e.has("path")) return;
  const [t, ...n] = e.getAll("path"),
    [i, ...r] = e.getAll("startLine"),
    [s, ...o] = e.getAll("endLine");
  return t === void 0 || n.length + r.length + o.length > 0 ? "invalid" : apo({
    path: t,
    startLine: i,
    endLine: s
  });
}
function bzd(e, t) {
  const n = LWv(t);
  return n !== void 0 ? n === "invalid" ? {
    kind: "cloud",
    id: e
  } : {
    kind: "cloud",
    id: e,
    file: n
  } : yzd(e, t);
}
function yzd(e, t) {
  const n = t.get("app");
  return n === "code" ? {
    kind: "cloud",
    id: e,
    view: "changes"
  } : n === "desktop" ? {
    kind: "cloud",
    id: e,
    view: "desktop"
  } : {
    kind: "cloud",
    id: e
  };
}
function NWv(e) {
  for (const t of ["selectedBcId", "id"]) {
    const n = e.get(t);
    if (n !== null && X8e(n)) return n;
  }
}
function OWv(e) {
  try {
    const t = new URL(e.trim(), cpo);
    if (t.origin !== new URL(cpo).origin || t.search.length > 0) return;
    const n = t.pathname.split("/").filter(Boolean);
    if (n.length !== 1 && n.length !== 2 || t.pathname !== `/${n.join("/")}`) return;
    const [i, r] = n,
      s = t.hash.startsWith("#") ? t.hash.slice(1) : t.hash;
    if (i === void 0 || r !== void 0 && s.length > 0) return;
    const o = PWv(s);
    if (o !== void 0) return {
      id: i,
      file: o
    };
    const a = r || s || void 0;
    return a !== void 0 && !opo(a) ? void 0 : a === void 0 ? {
      id: i
    } : {
      id: i,
      view: a
    };
  } catch {
    return;
  }
}
function FWv(e, t) {
  try {
    const n = e.trim(),
      i = n.startsWith("/agents") ? `${t.portalBaseUrl}${n}` : n,
      r = new URL(i);
    if (r.protocol !== "https:" || !fzd(t).has(r.hostname) || r.port.length > 0) return;
    const s = r.pathname.split("/").filter(Boolean);
    if (s.length === 1 && s[0] === "agents") {
      if (r.pathname !== "/agents") return;
      const c = NWv(r.searchParams);
      return c === void 0 ? void 0 : bzd(c, r.searchParams);
    }
    if (s.length !== 2 || s[0] !== "agents" || r.pathname !== `/${s.join("/")}`) return;
    const o = s[1];
    if (o === void 0 || !X8e(o)) return;
    const a = r.searchParams.get("child-id");
    return a !== null && X8e(a) ? yzd(a, r.searchParams) : bzd(o, r.searchParams);
  } catch {
    return;
  }
}
function gTe(e, t = uzi) {
  const n = FWv(e, t);
  if (n !== void 0) return n;
  const i = OWv(e);
  if (i === void 0) return;
  const {
    id: r,
    view: s,
    file: o
  } = i;
  if (X8e(r)) return o !== void 0 ? o === "invalid" ? {
    kind: "cloud",
    id: r
  } : {
    kind: "cloud",
    id: r,
    file: o
  } : s === void 0 ? {
    kind: "cloud",
    id: r
  } : opo(s) ? {
    kind: "cloud",
    id: r,
    view: s
  } : void 0;
  if (_zd(r) && s === void 0 && o === void 0) return {
    kind: "local",
    id: r
  };
}
var Szd,
  cpo,
  kzd,
  lpo,
  BWv = W({
    "agent-links.ts"() {
      "use strict";

      I(), vzd(), Szd = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, cpo = "https://agent-link.invalid/", kzd = /^(\d+)(?:-(\d+))?$/, lpo = /^\d+$/;
    }
  });
function UWv(e) {
  return wzd.test(e);
}
var wzd,
  $Wv = W({
    "gateway-request-id.ts"() {
      "use strict";

      I(), wzd = /^[0-9A-Za-z_-]{1,128}$/;
    }
  });
function Czd(e) {
  const t = ULe(e.serverFirstTokenMs) && ULe(e.preStreamSetupMs) && ULe(e.waitForFirstEventMs) && ULe(e.providerTtftMs) && ULe(e.slowPoolWaitMs),
    n = e.waitForFirstEventMs <= e.preStreamSetupMs && e.preStreamSetupMs <= e.serverFirstTokenMs && (e.providerTtftMs === void 0 || e.providerTtftMs <= e.serverFirstTokenMs);
  return t && n;
}
function Tzd(e) {
  const t = ULe(e.firstTokenMs) && ULe(e.setupMs) && ULe(e.prepMs) && ULe(e.modelCallMs),
    n = e.setupMs <= e.firstTokenMs && (e.prepMs === void 0 || e.prepMs <= e.firstTokenMs) && e.modelCallMs <= e.firstTokenMs;
  return t && n;
}
function HWv(e) {
  const {
      ttftMs: t,
      preNetworkMs: n,
      breakdown: i
    } = e,
    r = i.prepMs ?? 0,
    s = t - n - i.setupMs - r - i.modelCallMs;
  return {
    clientMs: n,
    residualMs: Math.max(0, s),
    loopSetupMs: i.setupMs,
    loopPrepMs: r,
    modelCallMs: i.modelCallMs,
    residualClamped: s < 0
  };
}
function Ezd(e) {
  const {
      ttftMs: t,
      preNetworkMs: n,
      breakdown: i
    } = e,
    r = n + (i.prepMs ?? 0),
    s = i.setupMs,
    o = i.modelCallMs,
    a = t - r - s - o;
  return {
    clientMs: r,
    residualMs: Math.max(0, a),
    serverMs: s,
    inferenceMs: o,
    residualClamped: a < 0
  };
}
function WWv(e) {
  const {
    existingUserTurnCount: t,
    isResumeOfExistingUserTurn: n = !1
  } = e;
  if (!(!Number.isInteger(t) || t < 0)) return n ? t > 0 ? t : void 0 : t + 1;
}
function Izd(e) {
  const {
    ttftMs: t,
    preNetworkMs: n,
    breakdown: i
  } = e;
  if (i.providerTtftMs === void 0) return;
  const r = i.providerTtftMs,
    s = Math.max(0, i.serverFirstTokenMs - i.waitForFirstEventMs - r),
    o = n,
    a = t - o - s - r;
  return {
    clientMs: o,
    residualMs: Math.max(0, a),
    serverMs: s,
    inferenceMs: r,
    residualClamped: a < 0
  };
}
function GWv(e) {
  const t = l => l !== void 0 && Number.isFinite(l) && l >= 0,
    n = l => t(l) ? String(Math.round(l)) : void 0,
    i = l => t(l) && Number.isInteger(l) ? String(l) : void 0,
    {
      httpStatus: r,
      modelId: s,
      gatewayRequestId: o,
      outputTokensPerSecond: a
    } = e,
    c = {
      gateway_request_sent_ms: n(e.requestSentMs),
      gateway_ttfb_ms: n(e.ttfbMs),
      gateway_first_event_ms: n(e.firstEventMs),
      gateway_first_content_ms: n(e.firstContentMs),
      gateway_stream_ms: n(e.streamMs),
      gateway_output_tokens_per_s: t(a) ? String(Math.round(a * 10) / 10) : void 0,
      gateway_http_status: r !== void 0 && Number.isInteger(r) && r >= 100 && r <= 599 ? String(r) : void 0,
      gateway_model_id: s !== void 0 && /^\S{1,149}$/.test(s) ? s : void 0,
      gateway_request_id: o !== void 0 && UWv(o) ? o : void 0,
      gateway_request_count: i(e.requestCount),
      gateway_error_count: i(e.errorCount)
    };
  return Object.fromEntries(Object.entries(c).filter(l => l[1] !== void 0));
}
var ECt,
  ULe,
  upo,
  xzd,
  Azd,
  jWv = W({
    "agent-turn-tracker.ts"() {
      "use strict";

      I(), $Wv(), ECt = class extends Error {
        constructor(e, t) {
          super(e), Object.setPrototypeOf(this, new.target.prototype), this.name = "AgentTurnClassifiedError", this.turnErrorInfo = {
            ...t,
            errorText: e
          };
        }
      }, ULe = e => e === void 0 || Number.isFinite(e) && e >= 0, upo = {
        preSubmitMs: "pre_submit_ms",
        preSubmitInputMs: "pre_submit_input_ms",
        preSubmitLockWaitMs: "pre_submit_lock_wait_ms",
        preSubmitModelDetailsMs: "pre_submit_model_details_ms",
        preSubmitComposerLoadMs: "pre_submit_composer_load_ms",
        preSubmitAgentGuardMs: "pre_submit_agent_guard_ms",
        queueWaitMs: "queue_wait_ms",
        postPhaseStartClientMs: "post_phase_start_client_ms",
        transportPreSendMs: "transport_pre_send_ms",
        authReadyWaitMs: "auth_ready_wait_ms",
        headerInjectionMs: "header_injection_ms",
        firstOutputReceivedMs: "first_output_received_ms",
        postFirstOutputClientMs: "post_first_output_client_ms",
        firstPaintMs: "first_paint_ms",
        firstTokenToPaintMs: "first_token_to_paint_ms"
      }, xzd = [["gatherPrependedMessagesMs", "pre_network_gather_prepended_messages_ms"], ["requestContextProviderWaitMs", "pre_network_request_context_provider_wait_ms"], ["requestContextMs", "pre_network_request_context_ms"], ["agentStoreRemindersMs", "pre_network_agent_store_reminders_ms"], ["selectedContextMs", "pre_network_selected_context_ms"], ["runAgentLoopBuildMs", "pre_network_run_agent_loop_build_ms"], ["agentClientRunToPhaseStartMs", "pre_network_agent_client_run_to_phase_start_ms"]], Azd = class {
        constructor(e) {
          this.options = e, this.finalized = !1, this.started = !1, this.simulatedThinkingTimedOut = !1, this.clientTtftTimings = {}, this.dimensions = {}, this.servedRouteIsLatest = !1;
        }
        setModel(e) {
          this.modelName = e;
        }
        setConversationId(e) {
          e.length !== 0 && (this.conversationId = e);
        }
        setTurnNumber(e) {
          !Number.isInteger(e) || e < 1 || (this.turnNumber = e);
        }
        setTtftMs(e) {
          !Number.isFinite(e) || e < 0 || (this.ttftMs = e);
        }
        setTtftTransportMode(e) {
          this.ttftTransportMode = e;
        }
        setServedRoute(e) {
          if (this.servedRoute === void 0 || e.replacesEarlierRoute === !0 && this.servedRouteIsLatest) {
            this.servedRoute = e, this.servedRouteIsLatest = !0;
            return;
          }
          this.servedRouteIsLatest = !1;
        }
        markSubmitStarted() {
          this.submitStartedAtEpochMs === void 0 && (this.submitStartedAtEpochMs = Date.now(), this.submitStartedAtMonotonicMs = performance.now());
        }
        setDurationMs(e) {
          !Number.isFinite(e) || e < 0 || (this.durationMs = e);
        }
        markTurnEnded() {
          this.durationMs !== void 0 || this.submitStartedAtMonotonicMs === void 0 || (this.durationMs = performance.now() - this.submitStartedAtMonotonicMs);
        }
        setRetryCount(e) {
          this.retriesAttempted = e;
        }
        recordRetry() {
          this.retriesAttempted = (this.retriesAttempted ?? 0) + 1;
        }
        get retryCount() {
          return this.retriesAttempted ?? 0;
        }
        setTokenUsage(e) {
          this.tokenUsage = e;
        }
        setExtraTags(e) {
          this.extraTags = e;
        }
        setPreNetworkMs(e) {
          !Number.isFinite(e) || e < 0 || (this.preNetworkMs = e);
        }
        setPreNetworkBreakdown(e) {
          const t = n => n !== void 0 && Number.isFinite(n) && n >= 0 ? n : void 0;
          this.preNetworkToAbortMs = t(e.toAbortPhaseMs) ?? this.preNetworkToAbortMs, this.preNetworkAbortWaitMs = t(e.abortWaitMs) ?? this.preNetworkAbortWaitMs, this.preNetworkHooksReadyWaitMs = t(e.hooksReadyWaitMs) ?? this.preNetworkHooksReadyWaitMs, this.preNetworkHooksReadyTimedOut = e.hooksReadyTimedOut ?? this.preNetworkHooksReadyTimedOut, this.preNetworkHookMs = t(e.beforeSubmitHookMs) ?? this.preNetworkHookMs, this.preNetworkPrepMs = t(e.prepMs) ?? this.preNetworkPrepMs, this.preNetworkStreamSetupMs = t(e.streamSetupMs) ?? this.preNetworkStreamSetupMs, this.preNetworkHostBridgeWaitMs = t(e.hostBridgeWaitMs) ?? this.preNetworkHostBridgeWaitMs, this.preNetworkHostEnsureSessionMs = t(e.hostEnsureSessionMs) ?? this.preNetworkHostEnsureSessionMs, this.preNetworkHostLifecycleReadyMs = t(e.hostLifecycleReadyMs) ?? this.preNetworkHostLifecycleReadyMs, this.preNetworkHostSendActionMs = t(e.hostSendActionMs) ?? this.preNetworkHostSendActionMs, this.preNetworkHostAcceptToNetworkMs = t(e.hostAcceptToNetworkMs) ?? this.preNetworkHostAcceptToNetworkMs;
        }
        setStreamSetupBreakdown(e) {
          this.streamSetupBreakdown = e;
        }
        setRequestContextOutcome(e) {
          this.requestContextOutcome = e;
        }
        appendTtftBreakdown(e) {
          const t = this.ttftBreakdown;
          if (t === void 0) return;
          if (e.ttft_breakdown_clock = t.clock, t.clock === "client") {
            const s = t.value;
            if (s.prepMs !== void 0 && (e.client_prep_ms = String(s.prepMs)), this.ttftMs === void 0 || this.preNetworkMs === void 0) return;
            this.writeTtftSegments(e, Ezd({
              ttftMs: this.ttftMs,
              preNetworkMs: this.preNetworkMs,
              breakdown: s
            }));
            return;
          }
          const n = t.value;
          e.server_first_token_ms = String(n.serverFirstTokenMs), e.server_pre_stream_setup_ms = String(n.preStreamSetupMs), e.server_wait_for_first_event_ms = String(n.waitForFirstEventMs), n.providerTtftMs !== void 0 && (e.server_provider_ttft_ms = String(n.providerTtftMs)), n.slowPoolWaitMs !== void 0 && (e.server_slow_pool_wait_ms = String(n.slowPoolWaitMs));
          const i = this.clientTtftTimings.firstOutputReceivedMs;
          if (i !== void 0 && this.preNetworkMs !== void 0 && (e.ttft_residual_transit_ms = String(Math.max(0, i - this.preNetworkMs - n.serverFirstTokenMs))), this.ttftMs === void 0 || this.preNetworkMs === void 0) return;
          const r = Izd({
            ttftMs: this.ttftMs,
            preNetworkMs: this.preNetworkMs,
            breakdown: n
          });
          r !== void 0 && this.writeTtftSegments(e, r);
        }
        writeTtftSegments(e, t) {
          e.ttft_client_ms = String(t.clientMs), e.ttft_residual_ms = String(t.residualMs), e.ttft_server_ms = String(t.serverMs), e.ttft_inference_ms = String(t.inferenceMs), e.ttft_residual_clamped = String(t.residualClamped);
        }
        appendStreamSetupBreakdown(e) {
          const t = this.streamSetupBreakdown;
          if (t !== void 0) {
            t.parallel !== void 0 && (e.pre_network_stream_setup_parallel = String(t.parallel)), t.requestContextStale !== void 0 && (e.pre_network_request_context_stale = String(t.requestContextStale));
            for (const [n, i] of xzd) {
              const r = t[n];
              r !== void 0 && Number.isFinite(r) && r >= 0 && (e[i] = String(r));
            }
          }
        }
        setClientTtftTimings(e) {
          for (const t of Object.keys(upo)) {
            const n = e[t];
            n !== void 0 && Number.isFinite(n) && n >= 0 && (this.clientTtftTimings[t] = n);
          }
        }
        setHeaderInjectionTimedOut(e) {
          this.headerInjectionTimedOut = e;
        }
        setDimensions(e) {
          this.dimensions = {
            ...this.dimensions,
            ...e
          };
        }
        setFirstMessageMs(e) {
          !Number.isFinite(e) || e < 0 || (this.firstMessageMs = e);
        }
        setFirstMessageNetworkMs(e) {
          !Number.isFinite(e) || e < 0 || (this.firstMessageNetworkMs = e);
        }
        setHandshakeMs(e) {
          !Number.isFinite(e) || e < 0 || (this.handshakeMs = e);
        }
        setPostFirstNonHeartbeatResponseClientMs(e) {
          !Number.isFinite(e) || e < 0 || (this.postFirstNonHeartbeatResponseClientMs = e);
        }
        setServerTtftBreakdown(e) {
          Czd(e) && (this.ttftBreakdown = {
            clock: "server",
            value: e
          });
        }
        setLocalLoopTtftBreakdown(e) {
          Tzd(e) && (this.ttftBreakdown = {
            clock: "client",
            value: e
          });
        }
        setGatewayRequestBreakdown(e) {
          this.gatewayRequestBreakdown = e;
        }
        setServerRegion(e) {
          e.length !== 0 && (this.serverRegion = e);
        }
        setColdStartMarkers(e) {
          this.coldStartMarkers = e;
        }
        setTraceContext(e) {
          this.traceId = e.traceId, this.spanId = e.spanId;
        }
        markSimulatedThinkingTimedOut(e) {
          this.simulatedThinkingTimedOut = !0, this.simulatedThinkingThresholdMs = e, this.options.logger.info(this.options.logKey, this.options.simulatedThinkingTimeoutEventName, {
            ...this.getBaseMetricTags(),
            threshold_ms: String(e)
          });
        }
        getBaseMetricTags() {
          const e = {
            turn_type: this.options.turnType,
            bring_your_own_key: this.options.bringYourOwnKey ? "true" : "false"
          };
          if (this.options.workspaceTag && (e.workspace = this.options.workspaceTag), this.modelName && (e.model_intent = this.modelName), this.requestId && (e.request_id = this.requestId), this.conversationId && (e.conversation_id = this.conversationId), this.traceId && (e.trace_id = this.traceId), this.spanId && (e.span_id = this.spanId), this.extraTags) for (const [t, n] of Object.entries(this.extraTags)) n !== void 0 && (e[t] = n);
          return e;
        }
        start(e, t) {
          this.traceId = t.traceId, this.spanId = t.spanId, this._doStart(e);
        }
        startUntraced(e) {
          this._doStart(e);
        }
        _doStart(e) {
          if (this.started) {
            this.options.logger.warn(this.options.logKey, "Called start on a started turn tracker", this.getBaseMetricTags());
            return;
          }
          if (this.finalized) {
            this.options.logger.warn(this.options.logKey, "Called start on a finalized turn tracker", this.getBaseMetricTags());
            return;
          }
          this.requestId = e, this.started = !0, this.options.logger.info(this.options.logKey, this.options.startEventName, this.getBaseMetricTags());
        }
        finalize(e, t, n) {
          if (this.finalized) return;
          if (!this.started) {
            this.finalized = !0;
            return;
          }
          const i = this.forcedError ?? t,
            r = i ? "error" : e,
            s = this.getBaseMetricTags();
          s.outcome = r, r === "error" && (s.error_type = i?.errorType ?? "unknown", s.error_code = i?.errorCode ?? "unknown", i?.errorText && (s.error_text = i.errorText)), n && Object.assign(s, n), this.turnNumber !== void 0 && (s.turn_number = String(this.turnNumber)), this.ttftMs !== void 0 && (s.ttft_ms = String(this.ttftMs), this.ttftTransportMode !== void 0 && (s.transport_mode = this.ttftTransportMode)), this.submitStartedAtEpochMs !== void 0 && (s.submit_started_at = String(this.submitStartedAtEpochMs));
          const o = this.durationMs ?? (this.submitStartedAtMonotonicMs !== void 0 ? performance.now() - this.submitStartedAtMonotonicMs : void 0);
          o !== void 0 && (s.duration_ms = String(o)), this.servedRoute !== void 0 && (this.servedRoute.runtime !== void 0 && (s.served_runtime = this.servedRoute.runtime), s.route_reason = this.servedRoute.reason), this.retriesAttempted !== void 0 && (s.retries_attempted = String(this.retriesAttempted)), this.tokenUsage && (s.input_tokens = String(this.tokenUsage.inputTokens), s.output_tokens = String(this.tokenUsage.outputTokens), s.cache_read_tokens = String(this.tokenUsage.cacheReadTokens), s.cache_write_tokens = String(this.tokenUsage.cacheWriteTokens)), this.preNetworkMs !== void 0 && (s.pre_network_ms = String(this.preNetworkMs)), this.preNetworkToAbortMs !== void 0 && (s.pre_network_to_abort_ms = String(this.preNetworkToAbortMs)), this.preNetworkAbortWaitMs !== void 0 && (s.pre_network_abort_wait_ms = String(this.preNetworkAbortWaitMs)), this.preNetworkHooksReadyWaitMs !== void 0 && (s.pre_network_hooks_ready_wait_ms = String(this.preNetworkHooksReadyWaitMs)), this.preNetworkHooksReadyTimedOut !== void 0 && (s.pre_network_hooks_ready_timed_out = String(this.preNetworkHooksReadyTimedOut)), this.preNetworkHookMs !== void 0 && (s.pre_network_hook_ms = String(this.preNetworkHookMs)), this.preNetworkPrepMs !== void 0 && (s.pre_network_prep_ms = String(this.preNetworkPrepMs)), this.preNetworkStreamSetupMs !== void 0 && (s.pre_network_stream_setup_ms = String(this.preNetworkStreamSetupMs)), this.preNetworkHostBridgeWaitMs !== void 0 && (s.pre_network_host_bridge_wait_ms = String(this.preNetworkHostBridgeWaitMs)), this.preNetworkHostEnsureSessionMs !== void 0 && (s.pre_network_host_ensure_session_ms = String(this.preNetworkHostEnsureSessionMs)), this.preNetworkHostLifecycleReadyMs !== void 0 && (s.pre_network_host_lifecycle_ready_ms = String(this.preNetworkHostLifecycleReadyMs)), this.preNetworkHostSendActionMs !== void 0 && (s.pre_network_host_send_action_ms = String(this.preNetworkHostSendActionMs)), this.preNetworkHostAcceptToNetworkMs !== void 0 && (s.pre_network_host_accept_to_network_ms = String(this.preNetworkHostAcceptToNetworkMs)), this.appendStreamSetupBreakdown(s), this.firstMessageMs !== void 0 && (s.first_message_ms = String(this.firstMessageMs)), this.firstMessageNetworkMs !== void 0 && (s.first_message_network_ms = String(this.firstMessageNetworkMs)), this.handshakeMs !== void 0 && (s.handshake_ms = String(this.handshakeMs)), this.postFirstNonHeartbeatResponseClientMs !== void 0 && (s.post_first_non_heartbeat_response_client_ms = String(this.postFirstNonHeartbeatResponseClientMs)), this.serverRegion !== void 0 && (s.server_region = this.serverRegion), this.appendTtftBreakdown(s);
          for (const [c, l] of Object.entries(upo)) {
            const u = this.clientTtftTimings[c];
            u !== void 0 && (s[l] = String(u));
          }
          if (this.headerInjectionTimedOut !== void 0 && (s.header_injection_timed_out = String(this.headerInjectionTimedOut)), this.dimensions.mode !== void 0 && (s.mode = this.dimensions.mode), this.dimensions.isNewConversation !== void 0 && (s.is_new_conversation = String(this.dimensions.isNewConversation)), this.dimensions.submitRequestSource !== void 0 && (s.submit_request_source = this.dimensions.submitRequestSource), this.gatewayRequestBreakdown !== void 0 && Object.assign(s, GWv(this.gatewayRequestBreakdown)), this.coldStartMarkers !== void 0) {
            const c = this.coldStartMarkers;
            s.first_send_in_window = String(c.firstSendInWindow), s.composer_loaded_during_submit = String(c.composerLoadedDuringSubmit), s.send_prewarm_state = c.sendPrewarmState, c.msSinceWindowStart !== void 0 && Number.isFinite(c.msSinceWindowStart) && c.msSinceWindowStart >= 0 && (s.ms_since_window_start = String(Math.round(c.msSinceWindowStart))), c.execRuntimeState !== void 0 && (s.exec_runtime_state = c.execRuntimeState);
          }
          this.simulatedThinkingThresholdMs !== void 0 && (s.simulated_thinking_threshold_ms = String(this.simulatedThinkingThresholdMs)), s.hit_simulated_thinking_threshold = String(this.simulatedThinkingTimedOut), this.requestContextOutcome !== void 0 && (s.request_context = this.requestContextOutcome);
          const a = s;
          this.options.logger.info(this.options.logKey, this.options.outcomeEventName, a), this.options.onOutcome?.(a), this.finalized = !0;
        }
        finalizeErrored(e) {
          this.finalized || (this.forcedError = e, this.finalize("error", e));
        }
        isFinalized() {
          return this.finalized;
        }
      };
    }
  });
function VWv(e) {
  const t = e.state === Mzd ? "set" : "requested";
  return {
    name: e.name,
    state: t,
    synced: e.synced,
    live: e.live,
    syncError: e.syncError,
    valueUnsaved: t === "set" && e.revision > e.storedRevision,
    updatedAtMs: Number(e.updatedAtMs)
  };
}
function qWv(e) {
  switch (e) {
    case "not_owned":
    case "not_sensitive":
    case "value_not_saved":
      return e;
    default:
      return "host_error";
  }
}
function Rzd(e) {
  return {
    name: e.name,
    kind: qWv(e.kind),
    message: e.message,
    permanent: e.permanent
  };
}
function zWv(e) {
  return e === void 0 || e === "" ? [] : e.split(",");
}
function KWv(e) {
  return {
    kind: "listed",
    secrets: e.secrets.map(VWv),
    refused: (e.refused ?? []).map(Rzd),
    applyNeeded: e.applyNeeded
  };
}
function YWv(e, t) {
  const n = zWv(t?.details?.additionalInfo[qcl]);
  return {
    kind: "refused",
    message: e,
    ...(n.length === 0 ? {} : {
      refusedNames: n
    })
  };
}
function XWv(e) {
  const t = (e.refused ?? []).map(Rzd);
  switch (e.outcome) {
    case "started":
    case "publish_in_flight":
      return {
        kind: "applied",
        outcome: e.outcome,
        reason: e.reason,
        refused: t
      };
    default:
      return {
        kind: "applied",
        outcome: "failed",
        reason: e.reason === "" ? e.outcome : e.reason,
        refused: t
      };
  }
}
var Mzd,
  ZWv = W({
    "app-secrets-settings.ts"() {
      "use strict";

      I(), Sc(), Mzd = 2;
    }
  });
async function Dzd(e) {
  const t = e[Symbol.asyncIterator](),
    n = await t.next();
  if (n.done) return;
  const i = {
    async *[Symbol.asyncIterator]() {
      for (;;) {
        const r = await t.next();
        if (r.done) return;
        yield r.value;
      }
    }
  };
  return {
    firstItem: n.value,
    rest: i
  };
}
var QWv = W({
  "async-iterator.ts"() {
    "use strict";

    I();
  }
});
function dzi(e) {
  return !e.includes("<automation_") && !e.includes("</automation_") ? e : e.replace(Pzd, "").replace(Lzd, "");
}
var Pzd,
  Lzd,
  JWv = W({
    "automation-sentinel-tags.ts"() {
      "use strict";

      I(), Pzd = /<automation_(?:trigger_info|external_input|teammate_input)\b[^>]*>\n?/g, Lzd = /\n?<\/automation_(?:trigger_info|external_input|teammate_input)\b[^>]*>/g;
    }
  });
function eGv(e, t) {
  return (e[t] | e[t + 1] << 8 | e[t + 2] << 16 | e[t + 3] << 24) >>> 0;
}
function tGv(e, t) {
  return (e[t + 4] | e[t + 5] << 8 | e[t + 6] << 16 | e[t + 7] << 24) >>> 0;
}
function nGv(e, t) {
  return (t ^ e) & hpo;
}
function iGv(e, t, n) {
  const i = t & 65535,
    r = t >>> 16,
    s = e & 65535,
    o = e >>> 16;
  let a = Math.floor(i * n / 65536);
  return a = Math.floor((r * n + a) / 65536), a = Math.floor((s * n + a) / 65536), Math.floor((o * n + a) / 65536);
}
function hzi(e) {
  let t = e === 0 ? 4 : 1 << Math.floor(Math.log(e) / Math.log(3.33) + 2.25);
  t > 262144 && (t = 262144);
  const n = e <= 1 ? 0 : Math.max(1.125, .875 + .25 * Math.log(1e6) / Math.log(e)),
    i = e <= 1 ? 0 : Math.round(e * n);
  let s = (Math.ceil(i / t) - (Njt - 1) + Njt - 1) * t,
    o = Math.ceil(s / t);
  return o <= Njt - 1 ? o = 1 : o = o - (Njt - 1), s = (o + Njt - 1) * t, {
    segmentLength: t,
    segmentCount: o,
    arrayLength: s
  };
}
function Nzd(e, t) {
  return e <= Bzd && t <= ppo;
}
function dpo(e, t, n, i, r) {
  const s = iGv(e, t, i),
    o = n - 1;
  r[0] = s, r[1] = s + n ^ (t >>> 18 | (e & 15) << 14) & o, r[2] = s + 2 * n ^ t & o;
}
function Ozd(e) {
  return e > 2 ? e - 3 : e;
}
function rGv(e) {
  let t = 1;
  const n = 2 * Math.min(e.length, ppo);
  for (; t < n;) t <<= 1;
  const i = new Int32Array(t).fill(-1),
    r = t - 1,
    s = [];
  e: for (const O of e) {
    if (O.length !== XOn) continue;
    let F = 0;
    for (let j = 0; j < XOn; j += 4) F ^= O[j] | O[j + 1] << 8 | O[j + 2] << 16 | O[j + 3] << 24;
    F = Math.imul(F ^ F >>> 16, 73244475), F ^= F >>> 16;
    let H = F & r;
    for (;;) {
      const j = i[H];
      if (j === -1) break;
      const q = s[j];
      let z = !0;
      for (let Y = 0; Y < XOn; Y++) if (q[Y] !== O[Y]) {
        z = !1;
        break;
      }
      if (z) continue e;
      H = H + 1 & r;
    }
    i[H] = s.length, s.push(O);
    const {
      segmentCount: B,
      arrayLength: G
    } = hzi(s.length);
    if (!Nzd(B, G)) return;
  }
  const o = s,
    a = o.length,
    {
      segmentLength: c,
      segmentCount: l,
      arrayLength: u
    } = hzi(a);
  if (!Nzd(l, u)) return;
  const h = l * c;
  if (a === 0) return {
    seed: 0,
    segmentLength: c,
    segmentCount: l,
    fingerprints: new Uint16Array(u)
  };
  const p = u,
    g = new Uint32Array(a + 1),
    f = new Uint32Array(a + 1),
    v = new Uint32Array(p),
    b = new Uint8Array(p),
    y = new Uint8Array(a),
    w = new Uint32Array(p),
    E = new Uint32Array(p);
  let x = 1;
  for (; 1 << x < l;) x += 1;
  const A = 1 << x,
    M = new Uint32Array(A),
    D = new Uint32Array(5),
    L = new Uint32Array(3);
  f[a] = 1;
  for (let O = 0; O <= XOn - Fzd; O++) {
    for (let G = 0; G < A; G++) M[G] = Math.floor(G * a / A);
    const F = A - 1;
    for (let G = 0; G < a; G++) {
      const j = tGv(o[G], O),
        q = eGv(o[G], O);
      let z = j >>> 32 - x;
      for (; (g[M[z]] | f[M[z]]) !== 0;) z++, z &= F;
      g[M[z]] = j, f[M[z]] = q, M[z]++;
    }
    let H = !1,
      B = 0;
    for (let G = 0; G < a; G++) {
      const j = g[G],
        q = f[G];
      dpo(j, q, c, h, L);
      const z = L[0],
        Y = L[1],
        Z = L[2];
      b[z] += 4, w[z] ^= j, E[z] ^= q, b[Y] += 4, b[Y] ^= 1, w[Y] ^= j, E[Y] ^= q, b[Z] += 4, b[Z] ^= 2, w[Z] ^= j, E[Z] ^= q, (w[z] & w[Y] & w[Z] | E[z] & E[Y] & E[Z]) === 0 && ((w[z] | E[z]) === 0 && b[z] === 8 || (w[Y] | E[Y]) === 0 && b[Y] === 8 || (w[Z] | E[Z]) === 0 && b[Z] === 8) && (B += 1, b[z] -= 4, w[z] ^= j, E[z] ^= q, b[Y] -= 4, b[Y] ^= 1, w[Y] ^= j, E[Y] ^= q, b[Z] -= 4, b[Z] ^= 2, w[Z] ^= j, E[Z] ^= q), (b[z] < 4 || b[Y] < 4 || b[Z] < 4) && (H = !0);
    }
    if (!H) {
      let G = 0;
      for (let q = 0; q < p; q++) v[G] = q, G += b[q] >> 2 === 1 ? 1 : 0;
      let j = 0;
      for (; G > 0;) {
        G--;
        const q = v[G];
        if (b[q] >> 2 === 1) {
          const z = w[q],
            Y = E[q],
            Z = b[q] & 3;
          dpo(z, Y, c, h, L), D[1] = L[1], D[2] = L[2], D[3] = L[0], D[4] = L[1], y[j] = Z, g[j] = z, f[j] = Y, j++;
          const X = D[Z + 1];
          v[G] = X, G += b[X] >> 2 === 2 ? 1 : 0, b[X] -= 4, b[X] ^= Ozd(Z + 1), w[X] ^= z, E[X] ^= Y;
          const K = D[Z + 2];
          v[G] = K, G += b[K] >> 2 === 2 ? 1 : 0, b[K] -= 4, b[K] ^= Ozd(Z + 2), w[K] ^= z, E[K] ^= Y;
        }
      }
      if (j + B === a) {
        const q = j,
          z = new Uint16Array(u);
        for (let Y = q - 1; Y >= 0; Y--) {
          const Z = g[Y],
            X = f[Y],
            K = nGv(Z, X),
            Q = y[Y];
          dpo(Z, X, c, h, L), D[0] = L[0], D[1] = L[1], D[2] = L[2], D[3] = L[0], D[4] = L[1], z[D[Q]] = (K ^ z[D[Q + 1]] ^ z[D[Q + 2]]) & hpo;
        }
        return {
          seed: O,
          segmentLength: c,
          segmentCount: l,
          fingerprints: z
        };
      }
    }
    g.fill(0), f.fill(0), f[a] = 1, b.fill(0), w.fill(0), E.fill(0);
  }
}
function sGv(e, t) {
  const n = new Uint8Array(Math.ceil(e.length * t / 8));
  let i = 0,
    r = 0,
    s = 0;
  const o = (1 << t) - 1;
  for (let a = 0; a < e.length; a++) for (i |= (e[a] & o) << r, r += t; r >= 8;) n[s++] = i & 255, i >>>= 8, r -= 8;
  return r > 0 && (n[s] = i & 255), n;
}
function oGv(e) {
  return {
    seed: e.seed,
    segmentLength: e.segmentLength,
    segmentCount: e.segmentCount,
    fingerprintBits: pzi,
    slotCount: e.fingerprints.length,
    packedFingerprints: sGv(e.fingerprints, pzi)
  };
}
var pzi,
  hpo,
  Njt,
  Fzd,
  XOn,
  ppo,
  Bzd,
  aGv = W({
    "blob-prefetch-filter.ts"() {
      "use strict";

      I(), pzi = 10, hpo = (1 << pzi) - 1, Njt = 3, Fzd = 8, XOn = 32, ppo = hzi(1e6).arrayLength, Bzd = hzi(1e6).segmentCount;
    }
  });
function cGv(e) {
  const t = (e ?? "").trim();
  if (t.length === 0) return;
  const n = t.toLowerCase().replace(/[^a-z0-9/_-]+/gu, "-").replace(/\/+/gu, "/").split("/").map(i => i.replace(/^-+|-+$/gu, "")).filter(i => i.length > 0).join("/");
  if (n.length !== 0) return n.endsWith("/") || n.endsWith("_") || n.endsWith("-") ? n : `${n}/`;
}
var lGv = W({
  "branch-prefix.ts"() {
    "use strict";

    I();
  }
});
function uGv(e, t, n) {
  if (e === void 0 || e.length === 0) return null;
  const i = e.filter(p => p.turnNumber === t).sort((p, g) => p.timestampMs - g.timestampMs),
    r = i.find(p => p.event === n.REQUEST_RECEIVED);
  if (r === void 0) return null;
  const s = p => {
      const g = i.find(f => f.event === p);
      return g === void 0 ? void 0 : Math.max(0, g.timestampMs - r.timestampMs);
    },
    o = s(n.PREWARMED_POD_RECEIVED),
    a = s(n.STALE_SNAPSHOT_USED),
    c = s(n.POD_REQUESTED),
    l = s(n.POD_READY),
    u = s(n.FIRST_TOKEN),
    h = [o, a, c, l, u].filter(p => p !== void 0);
  return h.length === 0 ? null : {
    timeToPrewarmedPodReceivedMs: o,
    timeToStaleSnapshotUsedMs: a,
    timeToPodRequestedMs: c,
    timeToPodReadyMs: l,
    timeToFirstTokenMs: u,
    totalDurationMs: Math.max(...h)
  };
}
var dGv = W({
  "cloud-agent-turn-timings.ts"() {
    "use strict";

    I();
  }
});
function mzi(e) {
  return $zd.test(e);
}
function ZOn(e) {
  return Uzd.test(e);
}
function gzi(e, t = uzi) {
  try {
    const n = new URL(e.trim());
    if (n.protocol !== "https:" || !fzd(t).has(n.hostname) || n.port.length > 0 || n.username.length > 0 || n.password.length > 0 || n.search.length > 0 || n.hash.length > 0) return;
    const i = n.pathname.split("/").filter(Boolean);
    if (i.length !== 3 || i[0] !== "canvas" || n.pathname !== `/${i.join("/")}`) return;
    const [, r, s] = i;
    return r === void 0 || s === void 0 || !mzi(r) || !ZOn(s) ? void 0 : {
      storeId: r,
      canvasId: s.toLowerCase()
    };
  } catch {
    return;
  }
}
function mpo(e, t = uzi.portalBaseUrl) {
  return `${t}/canvas/${e.storeId}/${e.canvasId}`;
}
function hGv(e) {
  return e.canvasesRoot.startsWith("/") && mzi(e.storeId);
}
function fzi(e) {
  const t = e.trim();
  if (!t.startsWith("/cursor/stores/")) return !1;
  const n = t.slice(15).split("/");
  return n.length >= 3 && n[1] === "canvases";
}
function pGv(e) {
  return e.trim().replace(/\\/g, "/").startsWith(Hzd);
}
function mGv(e) {
  const t = e.trim();
  if (!fzi(t)) return;
  const n = t.split("/"),
    i = n.indexOf("canvases"),
    r = i >= 0 ? n[i + 1] : void 0;
  return r !== void 0 && ZOn(r) ? r.toLowerCase() : void 0;
}
function gGv(e, t) {
  const n = e.trim();
  for (const i of t) {
    if (!hGv(i) || !n.startsWith(`${i.canvasesRoot}/`)) continue;
    const [r] = n.slice(i.canvasesRoot.length + 1).split("/");
    if (r !== void 0 && ZOn(r)) return {
      storeId: i.storeId,
      canvasId: r.toLowerCase()
    };
  }
}
var Uzd,
  $zd,
  Hzd,
  fGv = W({
    "cloud-canvas-links.ts"() {
      "use strict";

      I(), vzd(), Uzd = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, $zd = /^[0-9A-Za-z][0-9A-Za-z._-]{0,199}$/, Hzd = "/cursor/stores/user/canvases/";
    }
  });
function vGv(e) {
  return e.includeTeamDefault ? qzd : _po;
}
function _Gv(e, t) {
  return t.forcedOrigin ? _zi : e === "github" ? vzi : e === "origin" ? _zi : t.includeTeamDefault ? vpo : vzi;
}
function bGv(e) {
  return e === "team_default" ? null : e;
}
var gpo,
  Wzd,
  Gzd,
  jzd,
  fpo,
  Vzd,
  vzi,
  _zi,
  vpo,
  _po,
  qzd,
  yGv = W({
    "creation-provider-setting.ts"() {
      "use strict";

      I(), gpo = "Creation Provider", Wzd = "Choose whether pull requests are created on GitHub or Origin for repositories mirrored between the two", Gzd = "Set to Origin for internal dogfooding", jzd = "origin_dogfooding_cursor_creation_provider_override", fpo = {
        github: "GitHub",
        origin: "Origin"
      }, Vzd = "Team default", vzi = {
        id: "github",
        label: fpo.github
      }, _zi = {
        id: "origin",
        label: fpo.origin
      }, vpo = {
        id: "team_default",
        label: Vzd
      }, _po = [vzi, _zi], qzd = [vpo, ..._po];
    }
  });
function zzd(e) {
  const t = e.toLowerCase();
  return Kzd[t] ?? t;
}