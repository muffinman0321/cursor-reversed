function g8f(t, e, n, i) {
  const r = e.maxDrainLagMs;
  return {
    reason: f8f(e.reasonCounts),
    duration_bucket: Wms(n),
    max_drain_lag_bucket: Wms(r),
    is_subagent: Hms(t.isSubagent),
    bubble_count_bucket: t.bubbleCountBucket ?? "unknown",
    visible_checkpoint_hydration_enabled: Hms(t.visibleCheckpointHydrationEnabled),
    terminal_state: i,
    host: t.host,
    agent_kind: t.agentKind,
    lag_kind: Tkl(t)
  };
}
function Ekl(t) {
  t.activeStallHeartbeatTimer !== void 0 && (globalThis.clearTimeout(t.activeStallHeartbeatTimer), t.activeStallHeartbeatTimer = void 0);
}
function v8f(t, e) {
  const n = t.activeStallHeartbeatBuckets;
  if (n) {
    t.activeStallHeartbeatBuckets = void 0;
    for (const i of n.values()) uTe(e, "glass.cloud_agent.stream_ui.active_stall_heartbeat", i.tags, i.count), Gms(e, "glass.cloud_agent.stream_ui.active_stall_heartbeat.elapsed_ms", i.elapsedMs, i.tags), Gms(e, "glass.cloud_agent.stream_ui.active_stall_heartbeat.stream_progress_age_ms", i.streamProgressAgeMs, i.tags), Gms(e, "glass.cloud_agent.stream_ui.active_stall_heartbeat.adapter_processed_age_ms", i.adapterProcessedAgeMs, i.tags), Gms(e, "glass.cloud_agent.stream_ui.active_stall_heartbeat.ui_progress_age_ms", i.uiProgressAgeMs, i.tags);
  }
}
function _8f(t, e, n, i) {
  const r = e.episode;
  if (!r) return;
  const s = Math.max(0, i - r.startedAtMs);
  if (s < Akl || r.lastActiveStallHeartbeatAtMs !== void 0 && i - r.lastActiveStallHeartbeatAtMs < Rkl) return;
  r.lastActiveStallHeartbeatAtMs = i;
  const o = wkl(i, e.lastStreamProgressAtMs),
    a = wkl(i, e.lastAdapterProcessedAtMs),
    l = wkl(i, e.lastUiProgressAtMs),
    c = {
      ...g8f(e, r, s, "active"),
      last_update_case: vPn(e.lastStreamUpdateCase),
      listener_count_zero: Hms(e.lastStreamListenerCount === 0),
      stream_progress_age_bucket: Ckl(o),
      adapter_processed_age_bucket: Ckl(a),
      ui_progress_age_bucket: Ckl(l)
    },
    u = r.activeStallHeartbeatBuckets ??= new Map(),
    d = Object.values(c).join("\0");
  let h = u.get(d);
  h || (h = {
    tags: c,
    count: 0,
    elapsedMs: [],
    streamProgressAgeMs: [],
    adapterProcessedAgeMs: [],
    uiProgressAgeMs: []
  }, u.set(d, h)), h.count++, h.elapsedMs.push(s), o !== void 0 && h.streamProgressAgeMs.push(o), a !== void 0 && h.adapterProcessedAgeMs.push(a), l !== void 0 && h.uiProgressAgeMs.push(l), i - (r.lastActiveStallHeartbeatFlushAtMs ?? r.startedAtMs) >= E8f && (r.lastActiveStallHeartbeatFlushAtMs = i, v8f(r, n)), ePi.get(t)?.({
    agentId: t,
    stalledForMs: s,
    uiProgressAgeMs: l,
    host: e.host,
    agentKind: e.agentKind,
    lagKind: Tkl(e)
  });
}
function b8f(t, e, n, i) {
  const r = e.episode;
  if (!r || r.activeStallHeartbeatTimer !== void 0) return;
  const s = r.lastActiveStallHeartbeatAtMs !== void 0 ? r.lastActiveStallHeartbeatAtMs + Rkl : r.startedAtMs + Akl,
    o = Math.max(0, s - i);
  r.activeStallHeartbeatTimer = globalThis.setTimeout(() => {
    const a = NYt.get(t),
      l = a?.episode;
    if (!a || !l) return;
    l.activeStallHeartbeatTimer = void 0;
    const c = Xbe();
    _8f(t, a, n, c), b8f(t, a, n, c);
  }, o);
}
function bIt(t, e, n, i, r) {
  e.episode && (_8f(t, e, n, i), r && b8f(t, e, n, i));
}
function DYt(t, e, n, i) {
  if (!t.uiMounted || i === void 0) return;
  const r = t.lastUiProgressAtMs;
  r !== void 0 && i <= r || e - i < Vms || r !== void 0 && e - r < Vms || t.episode || (t.episode = {
    startedAtMs: e,
    streamUpdateCount: 0,
    adapterProcessedCount: 0,
    droppedOrSuppressedCount: 0,
    checkpointHydrationCount: 0,
    uiObservedProgressCount: 0,
    maxDrainLagMs: 0,
    maxQueueDepth: 0,
    reasonCounts: {},
    activeStallHeartbeatTimer: void 0,
    lastActiveStallHeartbeatAtMs: void 0,
    activeStallHeartbeatBuckets: void 0,
    lastActiveStallHeartbeatFlushAtMs: void 0
  }, hm0(t.episode, n));
}
function mm0(t) {
  return t !== void 0 && T8f.has(t);
}
function fm0(t, e) {
  if (e === void 0 || e <= 0) return !1;
  const n = t.lastUiSnapshot?.headerCount;
  return n === void 0 || e > n;
}
function Ikl(t, e, n, i, r) {
  const s = e.episode;
  if (!s) return;
  v8f(s, n), s.lastActiveStallHeartbeatFlushAtMs = i;
  const o = Math.max(0, i - s.startedAtMs),
    a = s.maxDrainLagMs,
    l = f8f(s.reasonCounts),
    c = g8f(e, s, o, r);
  if (!pm0(i)) {
    Ekl(s), uTe(n, "glass.cloud_agent.stream_ui.discrepancy_episode.rate_limited", c);
    return;
  }
  Ekl(s), e.episode = void 0, uTe(n, "glass.cloud_agent.stream_ui.discrepancy_episode", c), NJ(n, "glass.cloud_agent.stream_ui.discrepancy_episode.duration_ms", o, c), NJ(n, "glass.cloud_agent.stream_ui.discrepancy_episode.stream_update_count", s.streamUpdateCount, c), NJ(n, "glass.cloud_agent.stream_ui.discrepancy_episode.adapter_processed_count", s.adapterProcessedCount, c), NJ(n, "glass.cloud_agent.stream_ui.discrepancy_episode.dropped_or_suppressed_count", s.droppedOrSuppressedCount, c), NJ(n, "glass.cloud_agent.stream_ui.discrepancy_episode.checkpoint_hydration_count", s.checkpointHydrationCount, c), NJ(n, "glass.cloud_agent.stream_ui.discrepancy_episode.ui_observed_progress_count", s.uiObservedProgressCount, c), NJ(n, "glass.cloud_agent.stream_ui.discrepancy_episode.max_drain_lag_ms", a, c), NJ(n, "glass.cloud_agent.stream_ui.discrepancy_episode.max_queue_depth", s.maxQueueDepth, c), e.diagnosticLogger?.({
    agentId: t,
    durationMs: o,
    terminalState: r,
    dominantReason: l,
    streamUpdateCount: s.streamUpdateCount,
    adapterProcessedCount: s.adapterProcessedCount,
    droppedOrSuppressedCount: s.droppedOrSuppressedCount,
    checkpointHydrationCount: s.checkpointHydrationCount,
    uiObservedProgressCount: s.uiObservedProgressCount,
    maxDrainLagMs: s.maxDrainLagMs,
    maxQueueDepth: s.maxQueueDepth,
    isSubagent: e.isSubagent,
    bubbleCountBucket: e.bubbleCountBucket,
    visibleCheckpointHydrationEnabled: e.visibleCheckpointHydrationEnabled,
    lastStreamUpdateCase: e.lastStreamUpdateCase,
    lastStreamListenerCount: e.lastStreamListenerCount,
    lastCheckpointTurnCount: e.lastCheckpointTurnCount,
    lastUiSnapshot: e.lastUiSnapshot,
    host: e.host,
    agentKind: e.agentKind,
    lagKind: Tkl(e)
  });
}
function y8f(t) {
  return t === void 0 ? "unknown" : t < 10 ? "lt10" : t < 50 ? "10-50" : t < 200 ? "50-200" : "gte200";
}
function gm0(t) {
  const e = gMe(t.agentId);
  vMe(e, t.diagnosticLogger), e.uiMounted = !0, e.isSubagent = t.isSubagent, e.bubbleCountBucket = t.bubbleCountBucket, e.host = t.host ?? e.host, e.agentKind = t.agentKind ?? e.agentKind;
  const n = t.nowMs ?? Xbe();
  e.lastUiProgressAtMs === void 0 && (e.lastUiProgressAtMs = n), uTe(t.metricsService, "glass.cloud_agent.stream_ui.ui_mount", {
    host: e.host,
    agent_kind: e.agentKind
  });
}
function vm0(t) {
  const e = gMe(t.agentId);
  e.storeProgressTracked = !0, e.lastStoreProgressAtMs = t.nowMs ?? Xbe();
}
function _m0(t) {
  const e = NYt.get(t.agentId);
  e && (vMe(e, t.diagnosticLogger), e.uiMounted = !1, Ikl(t.agentId, e, t.metricsService, t.nowMs ?? Xbe(), "ui_unmounted"), C8f(t.agentId));
}
function bm0(t) {
  const e = gMe(t.agentId);
  vMe(e, t.diagnosticLogger);
  const n = t.nowMs ?? Xbe();
  e.uiMounted = !0, e.lastUiProgressAtMs = n, e.isSubagent = t.isSubagent, e.host = t.host ?? e.host, e.agentKind = t.agentKind ?? e.agentKind, e.lastUiSnapshot = t.snapshot, e.bubbleCountBucket = y8f(t.snapshot.headerCount), e.episode && (e.episode.uiObservedProgressCount++, Ikl(t.agentId, e, t.metricsService, n, "ui_caught_up")), e.firstUnobservedUiRelevantStreamProgressAtMs = void 0, e.firstUnobservedCheckpointProgressAtMs = void 0, ym0(e, t.snapshot, t.metricsService, n);
}
function ym0(t, e, n, i) {
  t.lastUiProgressMetricsEmittedAtMs !== void 0 && i - t.lastUiProgressMetricsEmittedAtMs < A8f || (t.lastUiProgressMetricsEmittedAtMs = i, uTe(n, "glass.cloud_agent.stream_ui.ui_observed_progress"), NJ(n, "glass.cloud_agent.stream_ui.ui.header_count", e.headerCount), NJ(n, "glass.cloud_agent.stream_ui.ui.loaded_bubble_count", e.loadedBubbleCount), NJ(n, "glass.cloud_agent.stream_ui.ui.last_bubble_text_length", e.lastBubbleTextLength), NJ(n, "glass.cloud_agent.stream_ui.ui.generating_bubble_count", e.generatingBubbleCount, {
    status: e.status
  }));
}
function Sm0(t) {
  const e = gMe(t.agentId);
  vMe(e, t.diagnosticLogger);
  const n = t.nowMs ?? Xbe();
  e.lastStreamUpdateCase = t.updateCase, e.lastStreamListenerCount = t.listenerCount, mm0(t.updateCase) && ((e.firstUnobservedUiRelevantStreamProgressAtMs === void 0 || e.lastUiProgressAtMs !== void 0 && e.firstUnobservedUiRelevantStreamProgressAtMs <= e.lastUiProgressAtMs) && (e.firstUnobservedUiRelevantStreamProgressAtMs = n), DYt(e, n, t.listenerCount === 0 ? "no_listener" : "ui_observation_lag", e.firstUnobservedUiRelevantStreamProgressAtMs)), e.lastStreamProgressAtMs = n, e.episode && e.episode.streamUpdateCount++, bIt(t.agentId, e, t.metricsService, n, t.nowMs === void 0);
  const i = {
    update_case: vPn(t.updateCase)
  };
  uTe(t.metricsService, "glass.cloud_agent.stream_ui.update", i), NJ(t.metricsService, "glass.cloud_agent.stream_ui.listener_count", t.listenerCount, i);
}
function S8f(t) {
  const e = gMe(t.agentId);
  vMe(e, t.diagnosticLogger);
  const n = t.nowMs ?? Xbe();
  DYt(e, n, t.reason === "force_submit_gate" ? "force_submit_gate" : "ui_observation_lag", e.firstUnobservedUiRelevantStreamProgressAtMs), e.episode && e.episode.droppedOrSuppressedCount++, bIt(t.agentId, e, t.metricsService, n, t.nowMs === void 0), uTe(t.metricsService, "glass.cloud_agent.stream_ui.suppressed_update", {
    reason: t.reason,
    update_case: vPn(t.updateCase)
  });
}
function km0(t) {
  const e = {
    stall_bucket: Wms(t.stalledForMs),
    host: t.host ?? "unknown",
    agent_kind: t.agentKind ?? "unknown",
    lag_kind: t.lagKind ?? "unknown"
  };
  uTe(t.metricsService, "glass.cloud_agent.stream_ui.stall_repair.attempted", e), NJ(t.metricsService, "glass.cloud_agent.stream_ui.stall_repair.pending_depth", t.pendingDepth, e);
}
function wm0(t) {
  const e = gMe(t.agentId);
  vMe(e, t.diagnosticLogger);
  const n = t.nowMs ?? Xbe();
  DYt(e, n, "adapter_generation_drop", e.firstUnobservedUiRelevantStreamProgressAtMs), e.episode && e.episode.droppedOrSuppressedCount++, bIt(t.agentId, e, t.metricsService, n, t.nowMs === void 0), uTe(t.metricsService, "glass.cloud_agent.stream_ui.adapter_drop", {
    reason: "generation_uuid_mismatch",
    update_case: vPn(t.updateCase)
  });
}
function k8f(t) {
  const e = gMe(t.agentId);
  vMe(e, t.diagnosticLogger);
  const n = t.nowMs ?? Xbe();
  e.lastAdapterProcessedAtMs = n, t.lagMs >= Vms && DYt(e, n, "adapter_lag", e.firstUnobservedUiRelevantStreamProgressAtMs), e.episode && (e.episode.adapterProcessedCount++, e.episode.maxDrainLagMs = Math.max(e.episode.maxDrainLagMs, t.lagMs)), bIt(t.agentId, e, t.metricsService, n, t.nowMs === void 0);
  const i = {
    update_case: vPn(t.updateCase)
  };
  uTe(t.metricsService, "glass.cloud_agent.stream_ui.adapter_processed", i), NJ(t.metricsService, "glass.cloud_agent.stream_ui.update_lag_ms", t.lagMs, i);
}
function qms(t) {
  const e = gMe(t.agentId);
  vMe(e, t.diagnosticLogger);
  const n = t.nowMs ?? Xbe();
  DYt(e, n, "adapter_error", e.firstUnobservedUiRelevantStreamProgressAtMs), bIt(t.agentId, e, t.metricsService, n, t.nowMs === void 0), uTe(t.metricsService, "glass.cloud_agent.stream_ui.adapter_error", {
    update_case: vPn(t.updateCase)
  });
}
function w8f(t) {
  const e = gMe(t.agentId);
  vMe(e, t.diagnosticLogger), e.episode && (e.episode.maxQueueDepth = Math.max(e.episode.maxQueueDepth, t.depth)), bIt(t.agentId, e, t.metricsService, Xbe(), !0), NJ(t.metricsService, "glass.cloud_agent.stream_ui.queue_depth", t.depth);
}
function Cm0(t) {
  const e = gMe(t.agentId);
  vMe(e, t.diagnosticLogger);
  const n = t.nowMs ?? Xbe();
  e.visibleCheckpointHydrationEnabled = t.visibleHydrationEnabled, e.lastCheckpointTurnCount = t.stateTurnCount, t.visibleHydrationEnabled && fm0(e, t.stateTurnCount) ? (e.firstUnobservedCheckpointProgressAtMs === void 0 && (e.firstUnobservedCheckpointProgressAtMs = n), DYt(e, n, "checkpoint_hydration_lag", e.firstUnobservedCheckpointProgressAtMs)) : e.firstUnobservedCheckpointProgressAtMs = void 0, e.lastStreamProgressAtMs = n, bIt(t.agentId, e, t.metricsService, n, t.nowMs === void 0), uTe(t.metricsService, "glass.cloud_agent.stream_ui.checkpoint", {
    visible_hydration_enabled: Hms(t.visibleHydrationEnabled)
  }), t.stateTurnCount !== void 0 && NJ(t.metricsService, "glass.cloud_agent.stream_ui.checkpoint.turn_count", t.stateTurnCount);
}
function zms(t) {
  const e = gMe(t.agentId);
  vMe(e, t.diagnosticLogger);
  const n = t.nowMs ?? Xbe();
  t.outcome === "applied" ? e.episode && e.episode.checkpointHydrationCount++ : t.outcome === "error" && DYt(e, n, "checkpoint_hydration_lag", e.firstUnobservedCheckpointProgressAtMs), bIt(t.agentId, e, t.metricsService, n, t.nowMs === void 0), uTe(t.metricsService, "glass.cloud_agent.stream_ui.checkpoint_hydration", {
    outcome: t.outcome
  }), t.elapsedMs !== void 0 && NJ(t.metricsService, "glass.cloud_agent.stream_ui.checkpoint_hydration_ms", t.elapsedMs, {
    outcome: t.outcome
  });
}
function xkl(t) {
  const e = gMe(t.agentId);
  vMe(e, t.diagnosticLogger), Ikl(t.agentId, e, t.metricsService, t.nowMs ?? Xbe(), t.terminalState);
}
function C8f(t) {
  const e = NYt.get(t);
  e?.episode && Ekl(e.episode), NYt.delete(t);
}
var T8f,
  Vms,
  Akl,
  Rkl,
  E8f,
  I8f,
  x8f,
  A8f,
  NYt,
  _Pn,
  ePi,
  R8f = L({
    "cloudAgentStreamUiTelemetry.js"() {
      "use strict";

      E(), T8f = new Set(["textDelta", "thinkingDelta", "thinkingCompleted", "partialToolCall", "toolCallStarted", "toolCallCompleted", "userMessageAppended", "turnEnded"]), Vms = 2e3, Akl = 15e3, Rkl = 15e3, E8f = 6e4, I8f = 30, x8f = 6e4, A8f = 1e3, NYt = new Map(), _Pn = [], ePi = new Map();
    }
  });
function Kms(t) {
  const e = Object.entries(t.subagentStates ?? {}).sort(([n], [i]) => n.localeCompare(i)).map(([n, i]) => [n, i?.conversationState ? Kms(i.conversationState) : void 0]);
  return {
    turns: t.turns,
    todos: t.todos,
    subagents: e
  };
}
function Yms(t, e) {
  if (t === e) return !0;
  if (!P8f(t.turns, e.turns) || !P8f(t.todos, e.todos) || t.subagents.length !== e.subagents.length) return !1;
  for (let n = 0; n < t.subagents.length; n++) {
    const [i, r] = t.subagents[n],
      [s, o] = e.subagents[n];
    if (i !== s) return !1;
    if (r === void 0 || o === void 0) {
      if (r !== o) return !1;
      continue;
    }
    if (!Yms(r, o)) return !1;
  }
  return !0;
}
function Tm0(t, e) {
  const n = Math.min(t.turns.length, e.length);
  for (let i = 0; i < n; i++) if (!M8f(t.turns[i], e[i])) return i;
  return n;
}
function P8f(t, e) {
  if (t === e) return !0;
  if (t.length !== e.length) return !1;
  for (let n = t.length - 1; n >= 0; n--) if (!M8f(t[n], e[n])) return !1;
  return !0;
}
function M8f(t, e) {
  if (t === e) return !0;
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n++) if (t[n] !== e[n]) return !1;
  return !0;
}
var Em0 = L({
  "conversationTranscriptIdentity.js"() {
    "use strict";

    E();
  }
});
function Pkl(t) {
  return L8f(t).endsWith(B8f);
}
function D8f(t) {
  const e = L8f(t);
  return e === O8f || e === F8f;
}
function N8f(t) {
  const e = [t.filename, t.fullPath, t.rule?.fullPath].filter(i => i !== void 0 && i.length > 0);
  return e.some(i => Pkl(i)) ? !0 : e.some(i => !D8f(i)) ? !1 : (e.length > 0 ? e : [t.name ?? ""]).some(i => D8f(i) || Pkl(i));
}
function L8f(t) {
  return t.trim().replaceAll("\\", "/");
}
var O8f,
  F8f,
  B8f,
  Im0 = L({
    "managedCanvasSkill.js"() {
      "use strict";

      E(), O8f = "canvas", F8f = "canvas/SKILL.md", B8f = "/.cursor/skills-cursor/canvas/SKILL.md";
    }
  });
function xm0(t) {
  return {
    stat: U8f,
    value: t,
    tags: {
      at_limit: t >= sEn ? "true" : "false"
    }
  };
}
var U8f,
  j8f,
  Am0 = L({
    "pinnedAgentCountMetric.js"() {
      "use strict";

      E(), TFe(), U8f = "agent.pinned.count", j8f = 900 * 1e3;
    }
  });
function tPi(t, e) {
  return {
    atMs: t,
    message: new LFe({
      message: {
        case: "transientErrorWithOffset",
        value: new bKa({
          offsetKey: "",
          transientError: new mYa({
            errorMessage: e
          })
        })
      }
    })
  };
}
function yIt(t, e) {
  return {
    atMs: t,
    message: new LFe({
      message: {
        case: "workflowStatusWithOffset",
        value: new _Ka({
          offsetKey: "",
          workflowStatus: e
        })
      }
    })
  };
}
function $8f(t) {
  return {
    atMs: t,
    message: new LFe({
      message: {
        case: "interactionUpdateWithOffset",
        value: new aes({
          offsetKey: "",
          interactionUpdate: new Ik({
            message: {
              case: "heartbeat",
              value: new VTr()
            }
          })
        })
      }
    })
  };
}
function H8f({
  atMs: t,
  errorMessage: e,
  errorCode: n
}) {
  return {
    atMs: t,
    message: new LFe({
      message: {
        case: "cloudAgentStateWithIdAndOffset",
        value: new vKa({
          offsetKey: "",
          cloudAgentState: new Aqe({
            userFacingErrorDetails: new fYa({
              errorMessage: e,
              errorCode: n
            })
          }),
          preFetchedBlobs: []
        })
      }
    })
  };
}
function Rm0() {
  return [yIt(0, Oh.RUNNING), tPi(500, Xms), tPi(5e3, W8f), $8f(1e4), yIt(11e3, Oh.IDLE)];
}
function Pm0() {
  return [yIt(0, Oh.RUNNING), tPi(500, Xms), tPi(5e3, Xms), H8f({
    atMs: 1e4,
    errorMessage: G8f,
    errorCode: "UNAVAILABLE"
  }), yIt(10100, Oh.ERROR)];
}
function Mm0() {
  return [yIt(0, Oh.RUNNING), H8f({
    atMs: 2e3,
    errorMessage: CNo,
    errorCode: "FAILED_PRECONDITION"
  }), yIt(2100, Oh.ERROR)];
}
function Dm0() {
  return [yIt(0, Oh.RUNNING), tPi(500, q8f), $8f(8e3), yIt(9e3, Oh.IDLE)];
}
function Nm0(t) {
  return z8f[t]();
}
var Xms,
  W8f,
  G8f,
  q8f,
  z8f,
  Lm0 = L({
    "cloudAgentStreamErrorFixtures.js"() {
      "use strict";

      E(), _a(), Su(), Hu(), Xms = "We are having difficulties reaching the AI provider.", W8f = "The AI provider is rate-limiting requests or is temporarily at capacity.", G8f = "We failed to reach the AI provider despite multiple retry attempts.", q8f = "We are having difficulties reaching the execution environment.", z8f = {
        transientProviderErrorThenRecovers: Rm0,
        transientErrorsThenPermanentError: Pm0,
        environmentSetupFailedPermanently: Mm0,
        environmentUnreachableThenRecovers: Dm0
      };
    }
  });
function V8f(t) {
  return t.map(e => e.id).join("");
}
function Om0(t) {
  const e = new K8f(t.allAgents, t.id, t.source);
  return {
    id: t.id,
    name: t.name,
    createdAt: t.createdAt,
    lastUpdatedAt: t.lastUpdatedAt,
    workspaceIdentifier: t.workspaceIdentifier,
    source: t.source,
    isArchived: t.isArchived,
    agents: e,
    branchNames: new Y8f(e)
  };
}
function Fm0(t, e) {
  return new I4e([e], n => n.map(i => Om0({
    id: i.id,
    name: i.name,
    createdAt: i.createdAt,
    lastUpdatedAt: i.lastUpdatedAt,
    workspaceIdentifier: i.workspaceIdentifier,
    source: i.source,
    isArchived: i.isArchived,
    allAgents: t
  })));
}
var K8f,
  Y8f,
  Bm0 = L({
    "agentProjectReactive.js"() {
      "use strict";

      E(), Ug(), K8f = class {
        constructor(t, e, n) {
          this.allAgents = t, this.projectId = e, this.source = n;
        }
        get value() {
          return this.allAgents.value.filter(t => t.source === this.source && t.projectId === this.projectId);
        }
        onChange(t) {
          let e = V8f(this.value);
          return this.allAgents.onChange(() => {
            const n = this.value,
              i = V8f(n);
            i !== e && (e = i, t(n));
          });
        }
      }, Y8f = class {
        constructor(t) {
          this.agents = t;
        }
        get value() {
          const t = new Set();
          for (const e of this.agents.value) for (const n of e.trackedGitRepos.value) {
            const i = n.activeBranchName.value;
            i && t.add(i);
          }
          return [...t];
        }
        onChange(t) {
          let e = this.value.join("\0");
          return this.agents.onChange(() => {
            const n = this.value,
              i = n.join("\0");
            i !== e && (e = i, t(n));
          });
        }
      };
    }
  });
function LYt(t) {
  return Kl(t) ? `folder:${t.uri.toString()}` : Eh(t) ? `config:${t.configPath.toString()}` : null;
}
var Um0,
  X8f,
  Q8f,
  Z8f,
  J8f,
  Mkl,
  Dkl,
  eUf,
  Nkl = L({
    "agentProjectService.js"() {
      "use strict";

      E(), ta(), Ve(), wr(), kt(), Ug(), Bm0(), i1(), Um0 = Qn("agentProjectServiceFacade"), X8f = "glass.localAgentProjects.v1", Q8f = "glass.localAgentProjectMembership.v1", Z8f = "glass.cloudAgentProjects.v1", J8f = "glass.cloudAgentProjectMembership.v1", Mkl = class {
        get workspaceIdentifier() {
          return this._workspaceIdentifier;
        }
        constructor(t) {
          this.id = t.id, this.name = new aa(t.name), this.createdAt = t.createdAt, this.lastUpdatedAt = new aa(t.lastUpdatedAt), this._workspaceIdentifier = t.workspaceIdentifier, this.source = t.source, this.isArchived = new aa(t.isArchived);
        }
        updateWorkspaceIdentifier(t) {
          this._workspaceIdentifier = t;
        }
      }, Dkl = class extends at {
        constructor(t) {
          super(), this._projectRows = new aa([]), this._projectRowsById = new Map(), this._projectRowIdByCanonicalKey = new Map(), this._membership = new Map(), this._projectsDirty = !1, this._membershipDirty = !1, this._storageService = t.storageService, this._storageKeys = t.storageKeys, this._source = t.source, this._allAgents = t.allAgents, this._readOnly = t.readOnly ?? !1, this._repairWorkspaceIdentifier = t.repairWorkspaceIdentifier, this._derivedAgentProjects = Fm0(this._allAgents, this._projectRows), this.agentProjects = this._derivedAgentProjects, this._register({
            dispose: () => this._derivedAgentProjects.dispose()
          }), this._loadFromStorage();
        }
        _loadFromStorage() {
          this._loadProjectsFromStorage(), this._loadMembershipFromStorage();
        }
        _loadProjectsFromStorage() {
          this._projectRowsById.clear(), this._projectRowIdByCanonicalKey.clear();
          const t = this._storageService.get(this._storageKeys.projects, -1);
          if (!t) {
            this._projectRows.set([]);
            return;
          }
          try {
            const n = JSON.parse(t).map(s => new Mkl({
              id: s.id,
              name: s.name,
              workspaceIdentifier: Y9(s.workspace) ?? eI,
              createdAt: s.createdAt,
              lastUpdatedAt: s.lastUpdatedAt,
              isArchived: s.isArchived ?? !1,
              source: this._source
            }));
            if (this._repairWorkspaceIdentifier) {
              const s = this._repairWorkspaceIdentifier;
              for (const o of n) {
                if (!bA(o.workspaceIdentifier)) continue;
                const a = s(o.workspaceIdentifier);
                a !== o.workspaceIdentifier && (o.updateWorkspaceIdentifier(a), this._projectsDirty = !0);
              }
            }
            const {
              kept: i,
              droppedToCanonical: r
            } = this._dedupeRowsByCanonicalKey(n);
            for (const s of i) {
              this._projectRowsById.set(s.id, s);
              const o = LYt(s.workspaceIdentifier);
              o !== null && this._projectRowIdByCanonicalKey.set(o, s.id);
            }
            if (this._projectRows.set(i), r.size > 0 && this._readOnly) for (const [s, o] of r) {
              const a = this._projectRowsById.get(o);
              a && this._projectRowsById.set(s, a);
            } else r.size > 0 && (this._rewriteMembershipStorageForDroppedRows(r), this._persistProjectsOnly());
          } catch {
            this._projectRows.set([]), this._projectsDirty = !0;
          }
        }
        _dedupeRowsByCanonicalKey(t) {
          const e = new Map(),
            n = new Map(),
            i = [];
          for (const r of t) {
            const s = LYt(r.workspaceIdentifier);
            if (s === null) {
              i.push(r);
              continue;
            }
            const o = e.get(s);
            if (!o) {
              e.set(s, r), i.push(r);
              continue;
            }
            const a = r.createdAt < o.createdAt ? r : r.createdAt > o.createdAt ? o : r.id < o.id ? r : o,
              l = a === r ? o : r;
            if (a !== o) {
              e.set(s, a);
              const c = i.indexOf(o);
              c >= 0 && i.splice(c, 1, a);
            }
            n.set(l.id, a.id);
          }
          return {
            kept: i,
            droppedToCanonical: n
          };
        }
        _rewriteMembershipStorageForDroppedRows(t) {
          const e = this._storageService.get(this._storageKeys.membership, -1);
          if (!e) return;
          let n;
          try {
            n = JSON.parse(e);
          } catch {
            return;
          }
          let i = !1;
          for (const [r, s] of Object.entries(n)) {
            const o = t.get(s);
            o && (n[r] = o, i = !0);
          }
          i && this._storageService.store(this._storageKeys.membership, JSON.stringify(n), -1, 0);
        }
        _loadMembershipFromStorage() {
          this._membership.clear();
          const t = this._storageService.get(this._storageKeys.membership, -1);
          if (t) try {
            const e = JSON.parse(t);
            for (const [n, i] of Object.entries(e)) this._membership.set(n, i);
          } catch {
            this._membershipDirty = !0;
          }
        }
        persistAll() {
          this._readOnly || (this._projectsDirty && this._persistProjectsOnly(), this._membershipDirty && (this._storageService.store(this._storageKeys.membership, JSON.stringify(Object.fromEntries(this._membership.entries())), -1, 0), this._membershipDirty = !1));
        }
        clearAll() {
          this._projectRowsById.clear(), this._projectRowIdByCanonicalKey.clear(), this._membership.clear(), this._projectRows.set([]), this._storageService.remove(this._storageKeys.projects, -1), this._storageService.remove(this._storageKeys.membership, -1), this._projectsDirty = !1, this._membershipDirty = !1;
        }
        _persistProjectsOnly() {
          const t = this._projectRows.value.map(e => ({
            id: e.id,
            name: e.name.value,
            workspace: e.workspaceIdentifier,
            createdAt: e.createdAt,
            lastUpdatedAt: e.lastUpdatedAt.value,
            isArchived: e.isArchived.value
          }));
          this._storageService.store(this._storageKeys.projects, JSON.stringify(t), -1, 0), this._projectsDirty = !1;
        }
        findProjectRow(t) {
          return this._projectRowsById.get(t);
        }
        getProject(t) {
          return this._derivedAgentProjects.value.find(e => e.id === t);
        }
        createProject(t, e) {
          const n = LYt(t);
          if (n !== null) {
            const o = this._projectRowIdByCanonicalKey.get(n);
            if (o !== void 0) return o;
          }
          const i = xi(),
            r = Date.now(),
            s = new Mkl({
              id: i,
              name: e,
              workspaceIdentifier: t,
              createdAt: r,
              lastUpdatedAt: r,
              isArchived: !1,
              source: this._source
            });
          return this._insertRow(s), i;
        }
        _insertRow(t) {
          this._projectsDirty = !0, this._projectRowsById.set(t.id, t);
          const e = LYt(t.workspaceIdentifier);
          if (e !== null && this._projectRowIdByCanonicalKey.set(e, t.id), this._pendingRowInserts) {
            this._pendingRowInserts.push(t);
            return;
          }
          this._projectRows.set([...this._projectRows.value, t]);
        }
        beginBatchInsert() {
          this._pendingRowInserts = [];
        }
        flushBatchInsert() {
          const t = this._pendingRowInserts;
          this._pendingRowInserts = void 0, t && t.length > 0 && (this._projectRows.set([...this._projectRows.value, ...t]), this._projectsDirty = !0);
        }
        resolveOrCreate(t, e, n) {
          const i = e.projectId;
          if (i) {
            const r = this.findProjectRow(i);
            if (r && r.workspaceIdentifier.id === t.id) return i;
          }
          return this.createProject(t, n);
        }
        setMembership(t, e) {
          this._membership.get(t) !== e && (this._membership.set(t, e), this._membershipDirty = !0);
        }
        removeMembership(t) {
          this._membership.delete(t) && (this._membershipDirty = !0);
        }
        removeProjectIfEmpty(t) {
          for (const i of this._membership.values()) if (i === t) return;
          const e = this._projectRowsById.get(t);
          if (!e) return;
          this._projectRowsById.delete(t);
          const n = LYt(e.workspaceIdentifier);
          n !== null && this._projectRowIdByCanonicalKey.get(n) === t && this._projectRowIdByCanonicalKey.delete(n), this._projectRows.set(this._projectRows.value.filter(i => i.id !== t)), this._projectsDirty = !0;
        }
        getMembership(t) {
          return this._membership.get(t);
        }
        rekeyMembership(t, e, n) {
          const i = this._membership.get(t);
          if (!i) return;
          this._membership.delete(t), this._membership.set(e, i), this._membershipDirty = !0;
          const r = this.findProjectRow(i);
          r && (r.updateWorkspaceIdentifier(n), r.lastUpdatedAt.set(Date.now()), this._projectsDirty = !0);
        }
        repairLocalWorkspaceIdentifier(t) {
          const e = t.projectId ?? this.getMembership(t.composerId);
          if (!e) return;
          const n = this.findProjectRow(e);
          n && this._alignAgentIdentifierToRow(t, n);
        }
        _alignAgentIdentifierToRow(t, e) {
          if (bA(t.workspaceIdentifier) && !bA(e.workspaceIdentifier)) {
            t.workspaceIdentifier = e.workspaceIdentifier;
            return;
          }
          const n = LYt(t.workspaceIdentifier),
            i = LYt(e.workspaceIdentifier);
          n !== null && n === i && t.workspaceIdentifier.id !== e.workspaceIdentifier.id && (t.workspaceIdentifier = e.workspaceIdentifier);
        }
        ensureCloudAssignment(t, e, n) {
          const i = this.getMembership(t),
            r = i ? this.findProjectRow(i) : void 0;
          if (i && r) return;
          const s = this.createProject(e, n);
          this.setMembership(t, s);
        }
        renameProject(t, e) {
          const n = this.findProjectRow(t);
          if (!n) throw new Error(`Unknown ${this._source} agent project: ${t}`);
          n.name.set(e), n.lastUpdatedAt.set(Date.now()), this._projectsDirty = !0, this.persistAll();
        }
        archiveProject(t) {
          const e = this.findProjectRow(t);
          if (!e) throw new Error(`Unknown ${this._source} agent project: ${t}`);
          e.isArchived.set(!0), e.lastUpdatedAt.set(Date.now()), this._projectsDirty = !0, this.persistAll();
        }
      }, eUf = class extends at {
        constructor(t, e) {
          super(), this._local = t, this._cloud = e;
          const n = new Spl([t.agentProjects, e.agentProjects]);
          this._register({
            dispose: () => n.dispose()
          }), this.agentProjects = n;
        }
        async create(t) {
          const e = _b(t.workspaceIdentifier) ? this._cloud : this._local,
            n = e.createProject(t.workspaceIdentifier, t.name ?? "New Project");
          e.persistAll();
          const i = e.getProject(n);
          if (!i) throw new Error("Failed to create agent project");
          return i;
        }
        get(t) {
          return this._local.getProject(t) ?? this._cloud.getProject(t);
        }
        async rename(t, e) {
          this._serviceOwningProject(t).renameProject(t, e);
        }
        async archive(t) {
          this._serviceOwningProject(t).archiveProject(t);
        }
        _serviceOwningProject(t) {
          if (this._local.getProject(t)) return this._local;
          if (this._cloud.getProject(t)) return this._cloud;
          throw new Error(`Unknown agent project: ${t}`);
        }
      };
    }
  });
function jm0(t) {
  const e = t.trackedGitRepos.value[0],
    n = e?.repoUrl.value?.trim(),
    i = h2n(e?.activeBranchName.value);
  if (!(!n || !i)) return {
    repoUrl: n,
    branchName: i
  };
}
function Lkl(t) {
  const e = t.trackedGitRepos.value[0],
    n = e?.repoUrl.value?.trim();
  if (!e || !n) return;
  const i = new Set(),
    r = a => {
      const l = h2n(a);
      if (!(!l || i.has(l))) return i.add(l), l;
    },
    s = r(e.activeBranchName.value),
    o = [];
  for (const a of e.branches.value) {
    const l = r(a.branchName);
    l && o.push(l);
  }
  if (s) return {
    repoUrl: n,
    resolveBranchName: s,
    peekBranchNames: o
  };
  if (o.length !== 0) return {
    repoUrl: n,
    resolveBranchName: o[0],
    peekBranchNames: o.slice(1)
  };
}
function tUf(t, e, n) {
  if (!Mp.isResolved(t)) return;
  const i = t.value?.trim();
  if (i) return i;
  for (const r of e.peekBranchNames) {
    const s = n.peekBranch(e.repoUrl, r)?.trim();
    if (s) return s;
  }
}
function Okl(t, e) {
  const n = t.prUrl.value?.trim();
  if (n) return n;
  const i = Lkl(t);
  if (i) return tUf(e.peekBranchState(i.repoUrl, i.resolveBranchName), i, e);
}
function Fkl(t, e) {
  const n = t.prUrl.value?.trim();
  if (n) return n;
  const i = Lkl(t);
  if (i) return tUf(e.resolveBranch(i.repoUrl, i.resolveBranchName).value, i, e);
}
function nUf(t, e, n) {
  let i, r;
  const s = () => {
    const o = t.prUrl.value?.trim() ? void 0 : Lkl(t),
      a = o ? `${o.repoUrl}::${o.resolveBranchName}\0${o.peekBranchNames.join("\0")}` : void 0;
    if (a === r || (r = a, i?.dispose(), i = void 0, !o)) return;
    const l = new Pt();
    l.add(e.resolveBranch(o.repoUrl, o.resolveBranchName).onChange(n)), o.peekBranchNames.length > 0 && l.add(e.onDidChangeBranchMetadata(n)), i = l;
  };
  return s(), {
    rebind: s,
    dispose: () => i?.dispose()
  };
}
function iUf(t, e, n) {
  const i = new Pt(),
    r = i.add(nUf(t, e, n)),
    s = () => {
      r.rebind(), n();
    };
  return i.add(t.prUrl.onChange(s)), i.add(t.trackedGitRepos.onChange(s)), i.add(VKt(t.trackedGitRepos, s)), i;
}
var rUf,
  bPn,
  Alt = L({
    "agentHeaderPrIdentity.js"() {
      "use strict";

      E(), Ve(), Hze(), Ug(), eme(), rUf = {
        prUrl: void 0,
        status: void 0
      }, bPn = () => rUf;
    }
  });
function nPi(t, e) {
  return t.hasBlockingPendingActions ? "needs_attention" : t.status === "generating" ? "in_progress" : t.hasPendingPlan ? "needs_attention" : t.isProject === !0 ? "done" : e && qt0({
    composer: t,
    backgroundWorkService: e.backgroundWorkService,
    experimentService: e.experimentService,
    composerId: e.composerId
  }) && $m0(e.backgroundWorkService, e.composerId) ? "in_progress" : "done";
}
function Qms(t) {
  const e = xC(t.backgroundWorkItems),
    n = xC(t.pendingCompletionsRevision);
  return () => {
    e(), n();
  };
}
function $m0(t, e) {
  return t.hasPendingCompletions(e) ? !0 : t.getComposerBackgroundWork(e).some(n => n.kind !== "shell");
}
function sUf(t) {
  return t.isArchived || !t.backgroundWorkService.getComposerBackgroundWork(t.composerId).some(n => n.kind !== "shell") ? "done" : t.experimentService.checkFeatureGate("long_running_jobs", {
    disableExposureLog: !1
  }) ? "in_progress" : "done";
}
function oUf(t) {
  return t.header.hasBlockingPendingActions === !0 || t.header.hasPendingPlan === !0 ? "needs_attention" : sUf(t);
}
function Hm0(t) {
  const e = Wm0(t);
  return (e === "done" || e === "error") && t.projectHasBlockedWorker ? "needs_attention" : e;
}