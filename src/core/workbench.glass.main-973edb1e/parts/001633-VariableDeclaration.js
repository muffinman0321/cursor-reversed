var uzt,
  Rqe,
  UYa,
  KHm,
  YHm,
  Syk = L({
    "agent-turn-tracker.ts"() {
      "use strict";

      E(), vyk(), uzt = class extends Error {
        constructor(t, e) {
          super(t), Object.setPrototypeOf(this, new.target.prototype), this.name = "AgentTurnClassifiedError", this.turnErrorInfo = {
            ...e,
            errorText: t
          };
        }
      }, Rqe = t => t === void 0 || Number.isFinite(t) && t >= 0, UYa = {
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
      }, KHm = [["gatherPrependedMessagesMs", "pre_network_gather_prepended_messages_ms"], ["requestContextProviderWaitMs", "pre_network_request_context_provider_wait_ms"], ["requestContextMs", "pre_network_request_context_ms"], ["agentStoreRemindersMs", "pre_network_agent_store_reminders_ms"], ["selectedContextMs", "pre_network_selected_context_ms"], ["runAgentLoopBuildMs", "pre_network_run_agent_loop_build_ms"], ["agentClientRunToPhaseStartMs", "pre_network_agent_client_run_to_phase_start_ms"]], YHm = class {
        constructor(t) {
          this.options = t, this.finalized = !1, this.started = !1, this.simulatedThinkingTimedOut = !1, this.clientTtftTimings = {}, this.dimensions = {}, this.servedRouteIsLatest = !1;
        }
        setModel(t) {
          this.modelName = t;
        }
        setConversationId(t) {
          t.length !== 0 && (this.conversationId = t);
        }
        setTurnNumber(t) {
          !Number.isInteger(t) || t < 1 || (this.turnNumber = t);
        }
        setTtftMs(t) {
          !Number.isFinite(t) || t < 0 || (this.ttftMs = t);
        }
        setTtftTransportMode(t) {
          this.ttftTransportMode = t;
        }
        setServedRoute(t) {
          if (this.servedRoute === void 0 || t.replacesEarlierRoute === !0 && this.servedRouteIsLatest) {
            this.servedRoute = t, this.servedRouteIsLatest = !0;
            return;
          }
          this.servedRouteIsLatest = !1;
        }
        markSubmitStarted() {
          this.submitStartedAtEpochMs === void 0 && (this.submitStartedAtEpochMs = Date.now(), this.submitStartedAtMonotonicMs = performance.now());
        }
        setDurationMs(t) {
          !Number.isFinite(t) || t < 0 || (this.durationMs = t);
        }
        markTurnEnded() {
          this.durationMs !== void 0 || this.submitStartedAtMonotonicMs === void 0 || (this.durationMs = performance.now() - this.submitStartedAtMonotonicMs);
        }
        setRetryCount(t) {
          this.retriesAttempted = t;
        }
        recordRetry() {
          this.retriesAttempted = (this.retriesAttempted ?? 0) + 1;
        }
        get retryCount() {
          return this.retriesAttempted ?? 0;
        }
        setTokenUsage(t) {
          this.tokenUsage = t;
        }
        setExtraTags(t) {
          this.extraTags = t;
        }
        setPreNetworkMs(t) {
          !Number.isFinite(t) || t < 0 || (this.preNetworkMs = t);
        }
        setPreNetworkBreakdown(t) {
          const e = n => n !== void 0 && Number.isFinite(n) && n >= 0 ? n : void 0;
          this.preNetworkToAbortMs = e(t.toAbortPhaseMs) ?? this.preNetworkToAbortMs, this.preNetworkAbortWaitMs = e(t.abortWaitMs) ?? this.preNetworkAbortWaitMs, this.preNetworkHooksReadyWaitMs = e(t.hooksReadyWaitMs) ?? this.preNetworkHooksReadyWaitMs, this.preNetworkHooksReadyTimedOut = t.hooksReadyTimedOut ?? this.preNetworkHooksReadyTimedOut, this.preNetworkHookMs = e(t.beforeSubmitHookMs) ?? this.preNetworkHookMs, this.preNetworkPrepMs = e(t.prepMs) ?? this.preNetworkPrepMs, this.preNetworkStreamSetupMs = e(t.streamSetupMs) ?? this.preNetworkStreamSetupMs, this.preNetworkHostBridgeWaitMs = e(t.hostBridgeWaitMs) ?? this.preNetworkHostBridgeWaitMs, this.preNetworkHostEnsureSessionMs = e(t.hostEnsureSessionMs) ?? this.preNetworkHostEnsureSessionMs, this.preNetworkHostLifecycleReadyMs = e(t.hostLifecycleReadyMs) ?? this.preNetworkHostLifecycleReadyMs, this.preNetworkHostSendActionMs = e(t.hostSendActionMs) ?? this.preNetworkHostSendActionMs, this.preNetworkHostAcceptToNetworkMs = e(t.hostAcceptToNetworkMs) ?? this.preNetworkHostAcceptToNetworkMs;
        }
        setStreamSetupBreakdown(t) {
          this.streamSetupBreakdown = t;
        }
        setRequestContextOutcome(t) {
          this.requestContextOutcome = t;
        }
        appendTtftBreakdown(t) {
          const e = this.ttftBreakdown;
          if (e === void 0) return;
          if (t.ttft_breakdown_clock = e.clock, e.clock === "client") {
            const s = e.value;
            if (s.prepMs !== void 0 && (t.client_prep_ms = String(s.prepMs)), this.ttftMs === void 0 || this.preNetworkMs === void 0) return;
            this.writeTtftSegments(t, zHm({
              ttftMs: this.ttftMs,
              preNetworkMs: this.preNetworkMs,
              breakdown: s
            }));
            return;
          }
          const n = e.value;
          t.server_first_token_ms = String(n.serverFirstTokenMs), t.server_pre_stream_setup_ms = String(n.preStreamSetupMs), t.server_wait_for_first_event_ms = String(n.waitForFirstEventMs), n.providerTtftMs !== void 0 && (t.server_provider_ttft_ms = String(n.providerTtftMs)), n.slowPoolWaitMs !== void 0 && (t.server_slow_pool_wait_ms = String(n.slowPoolWaitMs));
          const i = this.clientTtftTimings.firstOutputReceivedMs;
          if (i !== void 0 && this.preNetworkMs !== void 0 && (t.ttft_residual_transit_ms = String(Math.max(0, i - this.preNetworkMs - n.serverFirstTokenMs))), this.ttftMs === void 0 || this.preNetworkMs === void 0) return;
          const r = VHm({
            ttftMs: this.ttftMs,
            preNetworkMs: this.preNetworkMs,
            breakdown: n
          });
          r !== void 0 && this.writeTtftSegments(t, r);
        }
        writeTtftSegments(t, e) {
          t.ttft_client_ms = String(e.clientMs), t.ttft_residual_ms = String(e.residualMs), t.ttft_server_ms = String(e.serverMs), t.ttft_inference_ms = String(e.inferenceMs), t.ttft_residual_clamped = String(e.residualClamped);
        }
        appendStreamSetupBreakdown(t) {
          const e = this.streamSetupBreakdown;
          if (e !== void 0) {
            e.parallel !== void 0 && (t.pre_network_stream_setup_parallel = String(e.parallel)), e.requestContextStale !== void 0 && (t.pre_network_request_context_stale = String(e.requestContextStale));
            for (const [n, i] of KHm) {
              const r = e[n];
              r !== void 0 && Number.isFinite(r) && r >= 0 && (t[i] = String(r));
            }
          }
        }
        setClientTtftTimings(t) {
          for (const e of Object.keys(UYa)) {
            const n = t[e];
            n !== void 0 && Number.isFinite(n) && n >= 0 && (this.clientTtftTimings[e] = n);
          }
        }
        setHeaderInjectionTimedOut(t) {
          this.headerInjectionTimedOut = t;
        }
        setDimensions(t) {
          this.dimensions = {
            ...this.dimensions,
            ...t
          };
        }
        setFirstMessageMs(t) {
          !Number.isFinite(t) || t < 0 || (this.firstMessageMs = t);
        }
        setFirstMessageNetworkMs(t) {
          !Number.isFinite(t) || t < 0 || (this.firstMessageNetworkMs = t);
        }
        setHandshakeMs(t) {
          !Number.isFinite(t) || t < 0 || (this.handshakeMs = t);
        }
        setPostFirstNonHeartbeatResponseClientMs(t) {
          !Number.isFinite(t) || t < 0 || (this.postFirstNonHeartbeatResponseClientMs = t);
        }
        setServerTtftBreakdown(t) {
          GHm(t) && (this.ttftBreakdown = {
            clock: "server",
            value: t
          });
        }
        setLocalLoopTtftBreakdown(t) {
          qHm(t) && (this.ttftBreakdown = {
            clock: "client",
            value: t
          });
        }
        setGatewayRequestBreakdown(t) {
          this.gatewayRequestBreakdown = t;
        }
        setServerRegion(t) {
          t.length !== 0 && (this.serverRegion = t);
        }
        setColdStartMarkers(t) {
          this.coldStartMarkers = t;
        }
        setTraceContext(t) {
          this.traceId = t.traceId, this.spanId = t.spanId;
        }
        markSimulatedThinkingTimedOut(t) {
          this.simulatedThinkingTimedOut = !0, this.simulatedThinkingThresholdMs = t, this.options.logger.info(this.options.logKey, this.options.simulatedThinkingTimeoutEventName, {
            ...this.getBaseMetricTags(),
            threshold_ms: String(t)
          });
        }
        getBaseMetricTags() {
          const t = {
            turn_type: this.options.turnType,
            bring_your_own_key: this.options.bringYourOwnKey ? "true" : "false"
          };
          if (this.options.workspaceTag && (t.workspace = this.options.workspaceTag), this.modelName && (t.model_intent = this.modelName), this.requestId && (t.request_id = this.requestId), this.conversationId && (t.conversation_id = this.conversationId), this.traceId && (t.trace_id = this.traceId), this.spanId && (t.span_id = this.spanId), this.extraTags) for (const [e, n] of Object.entries(this.extraTags)) n !== void 0 && (t[e] = n);
          return t;
        }
        start(t, e) {
          this.traceId = e.traceId, this.spanId = e.spanId, this._doStart(t);
        }
        startUntraced(t) {
          this._doStart(t);
        }
        _doStart(t) {
          if (this.started) {
            this.options.logger.warn(this.options.logKey, "Called start on a started turn tracker", this.getBaseMetricTags());
            return;
          }
          if (this.finalized) {
            this.options.logger.warn(this.options.logKey, "Called start on a finalized turn tracker", this.getBaseMetricTags());
            return;
          }
          this.requestId = t, this.started = !0, this.options.logger.info(this.options.logKey, this.options.startEventName, this.getBaseMetricTags());
        }
        finalize(t, e, n) {
          if (this.finalized) return;
          if (!this.started) {
            this.finalized = !0;
            return;
          }
          const i = this.forcedError ?? e,
            r = i ? "error" : t,
            s = this.getBaseMetricTags();
          s.outcome = r, r === "error" && (s.error_type = i?.errorType ?? "unknown", s.error_code = i?.errorCode ?? "unknown", i?.errorText && (s.error_text = i.errorText)), n && Object.assign(s, n), this.turnNumber !== void 0 && (s.turn_number = String(this.turnNumber)), this.ttftMs !== void 0 && (s.ttft_ms = String(this.ttftMs), this.ttftTransportMode !== void 0 && (s.transport_mode = this.ttftTransportMode)), this.submitStartedAtEpochMs !== void 0 && (s.submit_started_at = String(this.submitStartedAtEpochMs));
          const o = this.durationMs ?? (this.submitStartedAtMonotonicMs !== void 0 ? performance.now() - this.submitStartedAtMonotonicMs : void 0);
          o !== void 0 && (s.duration_ms = String(o)), this.servedRoute !== void 0 && (this.servedRoute.runtime !== void 0 && (s.served_runtime = this.servedRoute.runtime), s.route_reason = this.servedRoute.reason), this.retriesAttempted !== void 0 && (s.retries_attempted = String(this.retriesAttempted)), this.tokenUsage && (s.input_tokens = String(this.tokenUsage.inputTokens), s.output_tokens = String(this.tokenUsage.outputTokens), s.cache_read_tokens = String(this.tokenUsage.cacheReadTokens), s.cache_write_tokens = String(this.tokenUsage.cacheWriteTokens)), this.preNetworkMs !== void 0 && (s.pre_network_ms = String(this.preNetworkMs)), this.preNetworkToAbortMs !== void 0 && (s.pre_network_to_abort_ms = String(this.preNetworkToAbortMs)), this.preNetworkAbortWaitMs !== void 0 && (s.pre_network_abort_wait_ms = String(this.preNetworkAbortWaitMs)), this.preNetworkHooksReadyWaitMs !== void 0 && (s.pre_network_hooks_ready_wait_ms = String(this.preNetworkHooksReadyWaitMs)), this.preNetworkHooksReadyTimedOut !== void 0 && (s.pre_network_hooks_ready_timed_out = String(this.preNetworkHooksReadyTimedOut)), this.preNetworkHookMs !== void 0 && (s.pre_network_hook_ms = String(this.preNetworkHookMs)), this.preNetworkPrepMs !== void 0 && (s.pre_network_prep_ms = String(this.preNetworkPrepMs)), this.preNetworkStreamSetupMs !== void 0 && (s.pre_network_stream_setup_ms = String(this.preNetworkStreamSetupMs)), this.preNetworkHostBridgeWaitMs !== void 0 && (s.pre_network_host_bridge_wait_ms = String(this.preNetworkHostBridgeWaitMs)), this.preNetworkHostEnsureSessionMs !== void 0 && (s.pre_network_host_ensure_session_ms = String(this.preNetworkHostEnsureSessionMs)), this.preNetworkHostLifecycleReadyMs !== void 0 && (s.pre_network_host_lifecycle_ready_ms = String(this.preNetworkHostLifecycleReadyMs)), this.preNetworkHostSendActionMs !== void 0 && (s.pre_network_host_send_action_ms = String(this.preNetworkHostSendActionMs)), this.preNetworkHostAcceptToNetworkMs !== void 0 && (s.pre_network_host_accept_to_network_ms = String(this.preNetworkHostAcceptToNetworkMs)), this.appendStreamSetupBreakdown(s), this.firstMessageMs !== void 0 && (s.first_message_ms = String(this.firstMessageMs)), this.firstMessageNetworkMs !== void 0 && (s.first_message_network_ms = String(this.firstMessageNetworkMs)), this.handshakeMs !== void 0 && (s.handshake_ms = String(this.handshakeMs)), this.postFirstNonHeartbeatResponseClientMs !== void 0 && (s.post_first_non_heartbeat_response_client_ms = String(this.postFirstNonHeartbeatResponseClientMs)), this.serverRegion !== void 0 && (s.server_region = this.serverRegion), this.appendTtftBreakdown(s);
          for (const [l, c] of Object.entries(UYa)) {
            const u = this.clientTtftTimings[l];
            u !== void 0 && (s[c] = String(u));
          }
          if (this.headerInjectionTimedOut !== void 0 && (s.header_injection_timed_out = String(this.headerInjectionTimedOut)), this.dimensions.mode !== void 0 && (s.mode = this.dimensions.mode), this.dimensions.isNewConversation !== void 0 && (s.is_new_conversation = String(this.dimensions.isNewConversation)), this.dimensions.submitRequestSource !== void 0 && (s.submit_request_source = this.dimensions.submitRequestSource), this.gatewayRequestBreakdown !== void 0 && Object.assign(s, yyk(this.gatewayRequestBreakdown)), this.coldStartMarkers !== void 0) {
            const l = this.coldStartMarkers;
            s.first_send_in_window = String(l.firstSendInWindow), s.composer_loaded_during_submit = String(l.composerLoadedDuringSubmit), s.send_prewarm_state = l.sendPrewarmState, l.msSinceWindowStart !== void 0 && Number.isFinite(l.msSinceWindowStart) && l.msSinceWindowStart >= 0 && (s.ms_since_window_start = String(Math.round(l.msSinceWindowStart))), l.execRuntimeState !== void 0 && (s.exec_runtime_state = l.execRuntimeState);
          }
          this.simulatedThinkingThresholdMs !== void 0 && (s.simulated_thinking_threshold_ms = String(this.simulatedThinkingThresholdMs)), s.hit_simulated_thinking_threshold = String(this.simulatedThinkingTimedOut), this.requestContextOutcome !== void 0 && (s.request_context = this.requestContextOutcome);
          const a = s;
          this.options.logger.info(this.options.logKey, this.options.outcomeEventName, a), this.options.onOutcome?.(a), this.finalized = !0;
        }
        finalizeErrored(t) {
          this.finalized || (this.forcedError = t, this.finalize("error", t));
        }
        isFinalized() {
          return this.finalized;
        }
      };
    }
  });
function kyk(t) {
  const e = t.state === tWm ? "set" : "requested";
  return {
    name: t.name,
    state: e,
    synced: t.synced,
    live: t.live,
    syncError: t.syncError,
    valueUnsaved: e === "set" && t.revision > t.storedRevision,
    updatedAtMs: Number(t.updatedAtMs)
  };
}
function wyk(t) {
  switch (t) {
    case "not_owned":
    case "not_sensitive":
    case "value_not_saved":
      return t;
    default:
      return "host_error";
  }
}
function XHm(t) {
  return {
    name: t.name,
    kind: wyk(t.kind),
    message: t.message,
    permanent: t.permanent
  };
}
function Cyk(t) {
  return t === void 0 || t === "" ? [] : t.split(",");
}
function Tyk(t) {
  return {
    kind: "listed",
    secrets: t.secrets.map(kyk),
    refused: (t.refused ?? []).map(XHm),
    applyNeeded: t.applyNeeded
  };
}
function Eyk(t, e) {
  const n = Cyk(e?.details?.additionalInfo[Ybd]);
  return {
    kind: "refused",
    message: t,
    ...(n.length === 0 ? {} : {
      refusedNames: n
    })
  };
}
function Iyk(t) {
  const e = (t.refused ?? []).map(XHm);
  switch (t.outcome) {
    case "started":
    case "publish_in_flight":
      return {
        kind: "applied",
        outcome: t.outcome,
        reason: t.reason,
        refused: e
      };
    default:
      return {
        kind: "applied",
        outcome: "failed",
        reason: t.reason === "" ? t.outcome : t.reason,
        refused: e
      };
  }
}
function xyk(t, e) {
  const n = new Set(e.map(i => i.name));
  return new Set(t.filter(i => i.state === "set" && !i.live && !i.valueUnsaved && !n.has(i.name)).map(i => i.name));
}
function Ayk(t, e) {
  const n = new Set(e.filter(i => i.synced && !i.live).map(i => i.name));
  return new Set([...t].filter(i => n.has(i)));
}
function QHm(t) {
  return {
    kind: "listed",
    secrets: t.secrets
  };
}
function ZHm(t) {
  return new Map(t.filter(e => e.state === "set").map(e => [e.name, e.updatedAtMs]));
}
function Ryk(t, e) {
  const n = new Set(e.filter(s => s.valueUnsaved).map(s => s.name)),
    i = new Map([...ZHm(e)].filter(([s]) => !n.has(s))),
    r = [...t].filter(([s]) => !n.has(s));
  return i.size !== r.length || r.some(([s, o]) => i.get(s) !== o);
}
function Pyk(t, e, n) {
  return e.applyNeeded ? t.deployingNames.size > 0 ? n.size === 0 : Ryk(t.appliedRows, e.secrets) : !0;
}
function JHm(t, e) {
  return e.length === 0 ? t : new Map([...t, ...e.map(n => [n.name, n])]);
}
function eWm(t, e) {
  const n = new Set(e.map(i => i.name));
  return {
    onRows: t.filter(i => n.has(i.name)),
    orphans: t.filter(i => !n.has(i.name))
  };
}
function Tes(t) {
  return t.length === 0 ? void 0 : {
    kind: "refused_rows",
    refusals: t
  };
}
function Myk(t, e, n) {
  const i = new Map(e.secrets.map(s => [s.name, s])),
    r = ([s, o]) => {
      const a = i.get(s);
      return a === void 0 || a.synced || a.syncError !== "" ? !1 : o.kind !== "value_not_saved" || a.valueUnsaved;
    };
  return JHm(new Map([...t].filter(r)), n);
}
function jYa(t, e, n = !1) {
  const i = Ayk(t.deployingNames, e.secrets),
    r = n || Pyk(t, e, i),
    {
      onRows: s,
      orphans: o
    } = eWm(e.refused, e.secrets);
  return {
    over: r,
    orphans: o,
    next: {
      ...t,
      listing: QHm(e),
      secretProblems: Myk(t.secretProblems, e, s),
      applyNeeded: e.applyNeeded,
      deployingNames: r ? new Set() : i,
      appliedRows: r ? new Map() : t.appliedRows,
      deployPoll: r ? 0 : t.deployPoll
    }
  };
}
function Dyk(t, e) {
  switch (e.type) {
    case "opened":
      return e.answer.kind === "refused" ? {
        ...t,
        listing: {
          kind: "failed",
          message: e.answer.message
        }
      } : {
        ...t,
        listing: QHm(e.answer),
        applyNeeded: e.answer.applyNeeded
      };
    case "request_started":
      return {
        ...t,
        busy: !0,
        note: void 0,
        generation: t.generation + 1
      };
    case "request_settled":
      {
        const {
          answer: n
        } = e;
        if (n.kind === "refused") return t.listing.kind === "failed" ? {
          ...t,
          busy: !1,
          listing: {
            kind: "failed",
            message: n.message
          }
        } : {
          ...t,
          busy: !1,
          note: {
            kind: e.read === !0 ? "read_failed" : "refused",
            message: n.message
          }
        };
        const {
          next: i,
          orphans: r
        } = jYa(t, n);
        return {
          ...i,
          busy: !1,
          note: Tes(r)
        };
      }
    case "apply_settled":
      {
        const {
          answer: n
        } = e;
        if (n.kind === "refused") return {
          ...t,
          busy: !1,
          note: {
            kind: "refused",
            message: n.message
          }
        };
        const i = t.listing.kind === "listed" ? t.listing.secrets : [],
          {
            onRows: r,
            orphans: s
          } = eWm(n.refused, i),
          o = JHm(t.secretProblems, r);
        return n.outcome !== "started" ? {
          ...t,
          busy: !1,
          secretProblems: o,
          note: {
            kind: "apply",
            outcome: n.outcome,
            reason: n.reason
          }
        } : {
          ...t,
          busy: !1,
          note: Tes(s),
          secretProblems: o,
          deployingNames: xyk(i, n.refused),
          appliedRows: ZHm(i),
          deployPoll: 1
        };
      }
    case "followed_up":
      {
        const {
          answer: n,
          lastAttempt: i
        } = e;
        if (e.generation !== t.generation) return t;
        if (n.kind === "refused") return i ? {
          ...t,
          deployingNames: new Set(),
          appliedRows: new Map(),
          deployPoll: 0,
          note: {
            kind: "read_failed",
            message: n.message
          }
        } : {
          ...t,
          deployPoll: t.deployPoll + 1
        };
        const {
          next: r,
          over: s,
          orphans: o
        } = jYa(t, n, i);
        return {
          ...r,
          deployPoll: s ? 0 : t.deployPoll + 1,
          note: Tes(o) ?? t.note
        };
      }
    case "reread":
      {
        const {
          answer: n
        } = e;
        if (e.generation !== t.generation) return t;
        if (n.kind === "refused") return t.listing.kind === "failed" ? {
          ...t,
          listing: {
            kind: "failed",
            message: n.message
          }
        } : {
          ...t,
          note: {
            kind: "read_failed",
            message: n.message
          }
        };
        const {
          next: i,
          orphans: r
        } = jYa(t, n);
        return {
          ...i,
          note: Tes(r) ?? t.note
        };
      }
  }
}
function Nyk(t) {
  const e = $Ya[t.deployPoll - 1];
  if (!(t.busy || t.deployPoll === 0 || e === void 0)) return e;
}
function Lyk(t) {
  return t.deployPoll === $Ya.length;
}
var tWm,
  $Ya,
  Ees,
  nWm = L({
    "app-secrets-settings.ts"() {
      "use strict";

      E(), _a(), tWm = 2, $Ya = [3e3, 5e3, 1e4, 15e3, 3e4], Ees = {
        listing: {
          kind: "loading"
        },
        busy: !1,
        note: void 0,
        secretProblems: new Map(),
        applyNeeded: !1,
        deployingNames: new Set(),
        appliedRows: new Map(),
        deployPoll: 0,
        generation: 0
      };
    }
  });
function Oyk(t, e) {
  const n = yCi.get(t);
  if (n !== void 0) return n;
  const i = e().finally(() => {
    yCi.get(t) === i && yCi.delete(t);
  });
  return yCi.set(t, i), i;
}
function Ies(t) {
  return t().catch(e => ({
    kind: "refused",
    message: e instanceof Error ? e.message : String(e)
  }));
}
function Fyk(t) {
  let e = Ees;
  const n = new Set();
  let i = 0,
    r,
    s = !1,
    o = !1;
  function a(g) {
    const _ = Dyk(e, g);
    if (_ !== e) {
      e = _;
      for (const b of n) b();
      u(), c();
    }
  }
  function l(g) {
    o = !0;
    const _ = i;
    Ies(t.list).then(b => {
      o = !1, i === _ && (a(g(b)), u(), c());
    });
  }
  function c() {
    if (!s || o || e.busy || e.listing.kind === "loading") return;
    s = !1, clearTimeout(r), r = void 0;
    const {
      generation: g
    } = e;
    l(_ => ({
      type: "reread",
      answer: _,
      generation: g
    }));
  }
  function u() {
    clearTimeout(r), r = void 0;
    const g = Nyk(e);
    if (g === void 0 || o) return;
    const {
        generation: _
      } = e,
      b = Lyk(e);
    r = setTimeout(() => {
      r = void 0, l(y => ({
        type: "followed_up",
        answer: y,
        lastAttempt: b,
        generation: _
      }));
    }, g);
  }
  async function d(g, {
    read: _ = !1
  } = {}) {
    if (e.busy) return;
    const b = i;
    a({
      type: "request_started"
    });
    const y = await Ies(g);
    if (i === b) return a({
      type: "request_settled",
      answer: y,
      read: _
    }), y;
  }
  function h() {
    return d(t.list, {
      read: !0
    });
  }
  function p() {
    const g = ++i;
    if (s = !1, e !== Ees) {
      e = Ees;
      for (const _ of n) _();
    }
    Oyk(t.openingKey, () => Ies(t.list)).then(_ => {
      i === g && a({
        type: "opened",
        answer: _
      });
    });
  }
  function f() {
    i++, s = !1, clearTimeout(r), r = void 0;
  }
  return {
    getState: () => e,
    subscribe: g => (n.size === 0 && p(), n.add(g), () => {
      n.delete(g) && n.size === 0 && f();
    }),
    setSecret: async g => {
      const _ = await d(() => t.set(g));
      return _?.kind === "listed" && !_.refused.some(b => b.name === g.name && b.kind === "value_not_saved");
    },
    deleteSecret: g => {
      const {
        remove: _
      } = t;
      _ !== void 0 && d(() => _(g));
    },
    sync: () => {
      t.sync !== void 0 && d(t.sync);
    },
    apply: () => {
      const {
        apply: g
      } = t;
      if (g === void 0 || e.busy) return;
      const _ = i;
      a({
        type: "request_started"
      }), Ies(g).then(b => {
        i === _ && a({
          type: "apply_settled",
          answer: b
        });
      });
    },
    refresh: () => void h(),
    publishEnded: () => {
      s = !0, c();
    }
  };
}
var yCi,
  Byk = L({
    "app-secrets-settings-controller.ts"() {
      "use strict";

      E(), nWm(), yCi = new Map();
    }
  });
async function iWm(t) {
  const e = t[Symbol.asyncIterator](),
    n = await e.next();
  if (n.done) return;
  const i = {
    async *[Symbol.asyncIterator]() {
      for (;;) {
        const r = await e.next();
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
var Uyk = L({
  "async-iterator.ts"() {
    "use strict";

    E();
  }
});
function xes(t) {
  return !t.includes("<automation_") && !t.includes("</automation_") ? t : t.replace(rWm, "").replace(sWm, "");
}
var rWm,
  sWm,
  jyk = L({
    "automation-sentinel-tags.ts"() {
      "use strict";

      E(), rWm = /<automation_(?:trigger_info|external_input|teammate_input)\b[^>]*>\n?/g, sWm = /\n?<\/automation_(?:trigger_info|external_input|teammate_input)\b[^>]*>/g;
    }
  });
function $yk(t, e) {
  return (t[e] | t[e + 1] << 8 | t[e + 2] << 16 | t[e + 3] << 24) >>> 0;
}
function Hyk(t, e) {
  return (t[e + 4] | t[e + 5] << 8 | t[e + 6] << 16 | t[e + 7] << 24) >>> 0;
}
function Wyk(t, e) {
  return (e ^ t) & WYa;
}
function Gyk(t, e, n) {
  const i = e & 65535,
    r = e >>> 16,
    s = t & 65535,
    o = t >>> 16;
  let a = Math.floor(i * n / 65536);
  return a = Math.floor((r * n + a) / 65536), a = Math.floor((s * n + a) / 65536), Math.floor((o * n + a) / 65536);
}
function Aes(t) {
  let e = t === 0 ? 4 : 1 << Math.floor(Math.log(t) / Math.log(3.33) + 2.25);
  e > 262144 && (e = 262144);
  const n = t <= 1 ? 0 : Math.max(1.125, .875 + .25 * Math.log(1e6) / Math.log(t)),
    i = t <= 1 ? 0 : Math.round(t * n);
  let s = (Math.ceil(i / e) - (DIn - 1) + DIn - 1) * e,
    o = Math.ceil(s / e);
  return o <= DIn - 1 ? o = 1 : o = o - (DIn - 1), s = (o + DIn - 1) * e, {
    segmentLength: e,
    segmentCount: o,
    arrayLength: s
  };
}
function oWm(t, e) {
  return t <= cWm && e <= GYa;
}
function HYa(t, e, n, i, r) {
  const s = Gyk(t, e, i),
    o = n - 1;
  r[0] = s, r[1] = s + n ^ (e >>> 18 | (t & 15) << 14) & o, r[2] = s + 2 * n ^ e & o;
}
function aWm(t) {
  return t > 2 ? t - 3 : t;
}
function qyk(t) {
  let e = 1;
  const n = 2 * Math.min(t.length, GYa);
  for (; e < n;) e <<= 1;
  const i = new Int32Array(e).fill(-1),
    r = e - 1,
    s = [];
  e: for (const P of t) {
    if (P.length !== SCi) continue;
    let M = 0;
    for (let j = 0; j < SCi; j += 4) M ^= P[j] | P[j + 1] << 8 | P[j + 2] << 16 | P[j + 3] << 24;
    M = Math.imul(M ^ M >>> 16, 73244475), M ^= M >>> 16;
    let N = M & r;
    for (;;) {
      const j = i[N];
      if (j === -1) break;
      const $ = s[j];
      let H = !0;
      for (let W = 0; W < SCi; W++) if ($[W] !== P[W]) {
        H = !1;
        break;
      }
      if (H) continue e;
      N = N + 1 & r;
    }
    i[N] = s.length, s.push(P);
    const {
      segmentCount: O,
      arrayLength: U
    } = Aes(s.length);
    if (!oWm(O, U)) return;
  }
  const o = s,
    a = o.length,
    {
      segmentLength: l,
      segmentCount: c,
      arrayLength: u
    } = Aes(a);
  if (!oWm(c, u)) return;
  const d = c * l;
  if (a === 0) return {
    seed: 0,
    segmentLength: l,
    segmentCount: c,
    fingerprints: new Uint16Array(u)
  };
  const h = u,
    p = new Uint32Array(a + 1),
    f = new Uint32Array(a + 1),
    g = new Uint32Array(h),
    _ = new Uint8Array(h),
    b = new Uint8Array(a),
    y = new Uint32Array(h),
    S = new Uint32Array(h);
  let k = 1;
  for (; 1 << k < c;) k += 1;
  const w = 1 << k,
    T = new Uint32Array(w),
    I = new Uint32Array(5),
    A = new Uint32Array(3);
  f[a] = 1;
  for (let P = 0; P <= SCi - lWm; P++) {
    for (let U = 0; U < w; U++) T[U] = Math.floor(U * a / w);
    const M = w - 1;
    for (let U = 0; U < a; U++) {
      const j = Hyk(o[U], P),
        $ = $yk(o[U], P);
      let H = j >>> 32 - k;
      for (; (p[T[H]] | f[T[H]]) !== 0;) H++, H &= M;
      p[T[H]] = j, f[T[H]] = $, T[H]++;
    }
    let N = !1,
      O = 0;
    for (let U = 0; U < a; U++) {
      const j = p[U],
        $ = f[U];
      HYa(j, $, l, d, A);
      const H = A[0],
        W = A[1],
        z = A[2];
      _[H] += 4, y[H] ^= j, S[H] ^= $, _[W] += 4, _[W] ^= 1, y[W] ^= j, S[W] ^= $, _[z] += 4, _[z] ^= 2, y[z] ^= j, S[z] ^= $, (y[H] & y[W] & y[z] | S[H] & S[W] & S[z]) === 0 && ((y[H] | S[H]) === 0 && _[H] === 8 || (y[W] | S[W]) === 0 && _[W] === 8 || (y[z] | S[z]) === 0 && _[z] === 8) && (O += 1, _[H] -= 4, y[H] ^= j, S[H] ^= $, _[W] -= 4, _[W] ^= 1, y[W] ^= j, S[W] ^= $, _[z] -= 4, _[z] ^= 2, y[z] ^= j, S[z] ^= $), (_[H] < 4 || _[W] < 4 || _[z] < 4) && (N = !0);
    }
    if (!N) {
      let U = 0;
      for (let $ = 0; $ < h; $++) g[U] = $, U += _[$] >> 2 === 1 ? 1 : 0;
      let j = 0;
      for (; U > 0;) {
        U--;
        const $ = g[U];
        if (_[$] >> 2 === 1) {
          const H = y[$],
            W = S[$],
            z = _[$] & 3;
          HYa(H, W, l, d, A), I[1] = A[1], I[2] = A[2], I[3] = A[0], I[4] = A[1], b[j] = z, p[j] = H, f[j] = W, j++;
          const K = I[z + 1];
          g[U] = K, U += _[K] >> 2 === 2 ? 1 : 0, _[K] -= 4, _[K] ^= aWm(z + 1), y[K] ^= H, S[K] ^= W;
          const G = I[z + 2];
          g[U] = G, U += _[G] >> 2 === 2 ? 1 : 0, _[G] -= 4, _[G] ^= aWm(z + 2), y[G] ^= H, S[G] ^= W;
        }
      }
      if (j + O === a) {
        const $ = j,
          H = new Uint16Array(u);
        for (let W = $ - 1; W >= 0; W--) {
          const z = p[W],
            K = f[W],
            G = Wyk(z, K),
            Y = b[W];
          HYa(z, K, l, d, A), I[0] = A[0], I[1] = A[1], I[2] = A[2], I[3] = A[0], I[4] = A[1], H[I[Y]] = (G ^ H[I[Y + 1]] ^ H[I[Y + 2]]) & WYa;
        }
        return {
          seed: P,
          segmentLength: l,
          segmentCount: c,
          fingerprints: H
        };
      }
    }
    p.fill(0), f.fill(0), f[a] = 1, _.fill(0), y.fill(0), S.fill(0);
  }
}
function zyk(t, e) {
  const n = new Uint8Array(Math.ceil(t.length * e / 8));
  let i = 0,
    r = 0,
    s = 0;
  const o = (1 << e) - 1;
  for (let a = 0; a < t.length; a++) for (i |= (t[a] & o) << r, r += e; r >= 8;) n[s++] = i & 255, i >>>= 8, r -= 8;
  return r > 0 && (n[s] = i & 255), n;
}
function Vyk(t) {
  return {
    seed: t.seed,
    segmentLength: t.segmentLength,
    segmentCount: t.segmentCount,
    fingerprintBits: Res,
    slotCount: t.fingerprints.length,
    packedFingerprints: zyk(t.fingerprints, Res)
  };
}
var Res,
  WYa,
  DIn,
  lWm,
  SCi,
  GYa,
  cWm,
  Kyk = L({
    "blob-prefetch-filter.ts"() {
      "use strict";

      E(), Res = 10, WYa = (1 << Res) - 1, DIn = 3, lWm = 8, SCi = 32, GYa = Aes(1e6).arrayLength, cWm = Aes(1e6).segmentCount;
    }
  });
function Yyk(t) {
  const e = (t ?? "").trim();
  if (e.length === 0) return;
  const n = e.toLowerCase().replace(/[^a-z0-9/_-]+/gu, "-").replace(/\/+/gu, "/").split("/").map(i => i.replace(/^-+|-+$/gu, "")).filter(i => i.length > 0).join("/");
  if (n.length !== 0) return n.endsWith("/") || n.endsWith("_") || n.endsWith("-") ? n : `${n}/`;
}
var Xyk = L({
  "branch-prefix.ts"() {
    "use strict";

    E();
  }
});
function Qyk(t, e) {
  const n = t.toLowerCase();
  if (n === e) return uWm;
  const i = n.slice(n.lastIndexOf("/") + 1);
  if (n.startsWith(e) || i.startsWith(e)) return dWm;
  if (n.includes(e)) return hWm;
}
function Zyk(t, e) {
  const n = t.toLowerCase(),
    i = e.toLowerCase();
  return n !== i ? n < i ? -1 : 1 : t !== e ? t < e ? -1 : 1 : 0;
}
function Jyk(t, e, n) {
  const i = e.trim().toLowerCase();
  if (i === "") return [...t];
  const r = [];
  return t.forEach((s, o) => {
    const a = n(s),
      l = Qyk(a, i);
    l !== void 0 && r.push({
      item: s,
      name: a,
      rank: l,
      index: o
    });
  }), r.sort((s, o) => s.rank - o.rank || Zyk(s.name, o.name) || s.index - o.index), r.map(s => s.item);
}
var uWm,
  dWm,
  hWm,
  e1k = L({
    "branch-search-ranking.ts"() {
      "use strict";

      E(), uWm = 0, dWm = 1, hWm = 2;
    }
  });
function t1k(t, e, n) {
  if (t === void 0 || t.length === 0) return null;
  const i = t.filter(h => h.turnNumber === e).sort((h, p) => h.timestampMs - p.timestampMs),
    r = i.find(h => h.event === n.REQUEST_RECEIVED);
  if (r === void 0) return null;
  const s = h => {
      const p = i.find(f => f.event === h);
      return p === void 0 ? void 0 : Math.max(0, p.timestampMs - r.timestampMs);
    },
    o = s(n.PREWARMED_POD_RECEIVED),
    a = s(n.STALE_SNAPSHOT_USED),
    l = s(n.POD_REQUESTED),
    c = s(n.POD_READY),
    u = s(n.FIRST_TOKEN),
    d = [o, a, l, c, u].filter(h => h !== void 0);
  return d.length === 0 ? null : {
    timeToPrewarmedPodReceivedMs: o,
    timeToStaleSnapshotUsedMs: a,
    timeToPodRequestedMs: l,
    timeToPodReadyMs: c,
    timeToFirstTokenMs: u,
    totalDurationMs: Math.max(...d)
  };
}
var n1k = L({
  "cloud-agent-turn-timings.ts"() {
    "use strict";

    E();
  }
});
function Pes(t) {
  return mWm.test(t);
}
function kCi(t) {
  return pWm.test(t);
}
function Mes(t, e = kes) {
  try {
    const n = new URL(t.trim());
    if (n.protocol !== "https:" || !bHm(e).has(n.hostname) || n.port.length > 0 || n.username.length > 0 || n.password.length > 0 || n.search.length > 0 || n.hash.length > 0) return;
    const i = n.pathname.split("/").filter(Boolean);
    if (i.length !== 3 || i[0] !== "canvas" || n.pathname !== `/${i.join("/")}`) return;
    const [, r, s] = i;
    return r === void 0 || s === void 0 || !Pes(r) || !kCi(s) ? void 0 : {
      storeId: r,
      canvasId: s.toLowerCase()
    };
  } catch {
    return;
  }
}
function Des(t, e = kes.portalBaseUrl) {
  return `${e}/canvas/${t.storeId}/${t.canvasId}`;
}
function i1k(t) {
  return t.canvasesRoot.startsWith("/") && Pes(t.storeId);
}
function Nes(t) {
  const e = t.trim();
  if (!e.startsWith("/cursor/stores/")) return !1;
  const n = e.slice(15).split("/");
  return n.length >= 3 && n[1] === "canvases";
}
function r1k(t) {
  return t.trim().replace(/\\/g, "/").startsWith(fWm);
}
function s1k(t) {
  const e = t.trim();
  if (!Nes(e)) return;
  const n = e.split("/"),
    i = n.indexOf("canvases"),
    r = i >= 0 ? n[i + 1] : void 0;
  return r !== void 0 && kCi(r) ? r.toLowerCase() : void 0;
}