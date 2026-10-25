var l2f,
  jgl,
  $gl,
  c2f,
  Hgl = L({
    "composerClientTtftTimings.js"() {
      "use strict";

      E(), qn(), Ns(), Xn(), Ve(), l2f = 6e4, jgl = {
        preSubmitMs: "composer.submitChat.preSubmitMs",
        preSubmitInputMs: "composer.submitChat.preSubmit.inputMs",
        preSubmitLockWaitMs: "composer.submitChat.preSubmit.lockWaitMs",
        preSubmitModelDetailsMs: "composer.submitChat.preSubmit.modelDetailsMs",
        preSubmitComposerLoadMs: "composer.submitChat.preSubmit.composerLoadMs",
        preSubmitAgentGuardMs: "composer.submitChat.preSubmit.agentGuardMs",
        queueWaitMs: "composer.submitChat.queueWaitMs",
        postPhaseStartClientMs: "composer.submitChat.postPhaseStartClientMs",
        transportPreSendMs: "composer.submitChat.transportPreSendMs",
        authReadyWaitMs: "composer.submitChat.authReadyWaitMs",
        headerInjectionMs: "composer.submitChat.headerInjectionMs",
        firstOutputReceivedMs: "composer.submitChat.firstOutputReceivedMs",
        postFirstOutputClientMs: "composer.submitChat.postFirstOutputClientMs",
        firstPaintMs: "composer.submitChat.firstPaintMs",
        firstTokenToPaintMs: "composer.submitChat.firstTokenToPaintMs"
      }, $gl = -2e4, c2f = 5e3;
    }
  });
function xt0(t, e, n) {
  return t ?? {
    breakdown: e,
    attempt: n
  };
}
function At0(t) {
  if (t.validationFailure !== void 0) return t.validationFailure;
  if (t.providerTtftMs === void 0) return "missingProviderTtft";
  if (t.preNetworkMs === void 0) return "missingPreNetwork";
}
function Rt0(t) {
  if (t.clock === "server") return GHm(t) ? void 0 : "invalidServerTimings";
  const e = Vtl(t);
  return e === void 0 || qHm(e) ? void 0 : "invalidLocalLoopTimings";
}
function Pt0(t) {
  const {
      ttftMs: e,
      preNetworkMs: n,
      captured: {
        breakdown: i,
        attempt: r
      }
    } = t,
    s = {
      ...t.tags,
      breakdownVersion: d2f,
      clock: i.clock,
      ...(r > 0 ? {
        retried: "true"
      } : void 0)
    },
    o = At0({
      validationFailure: Rt0(i),
      providerTtftMs: i.providerTtftMs,
      preNetworkMs: n
    });
  if (o !== void 0) return [{
    kind: "increment",
    stat: "composer.submitChat.ttftBreakdownIncomplete",
    tags: {
      ...s,
      reason: o
    }
  }];
  if (n === void 0) return [];
  if (i.clock === "client") {
    const h = Vtl(i);
    if (h === void 0) return [];
    const p = _yk({
        ttftMs: e,
        preNetworkMs: n,
        breakdown: h
      }),
      f = zHm({
        ttftMs: e,
        preNetworkMs: n,
        breakdown: h
      }),
      g = {
        ...s,
        ...(f.residualClamped ? {
          residualClamped: "true"
        } : void 0)
      };
    return [...ids("composer.submitChat.localLoopTtftLegMs", "leg", {
      client: p.clientMs,
      residual: p.residualMs,
      loop_setup: p.loopSetupMs,
      loop_prep: p.loopPrepMs,
      model_call: p.modelCallMs
    }, g), ...ids("composer.submitChat.ttftSegmentMs", "segment", {
      client: f.clientMs,
      residual: f.residualMs,
      server: f.serverMs,
      inference: f.inferenceMs
    }, g)];
  }
  const a = VHm({
    ttftMs: e,
    preNetworkMs: n,
    breakdown: i
  });
  if (a === void 0) return [];
  const l = i.slowPoolWaitMs >= u2f,
    c = {
      ...s,
      ...(a.residualClamped ? {
        residualClamped: "true"
      } : void 0),
      ...(l ? {
        slowPool: "true"
      } : void 0)
    },
    u = ids("composer.submitChat.ttftSegmentMs", "segment", {
      client: a.clientMs,
      residual: a.residualMs,
      server: a.serverMs,
      inference: a.inferenceMs
    }, c),
    d = t.firstOutputReceivedMs === void 0 ? void 0 : Et0({
      ttftMs: e,
      preNetworkMs: n,
      firstOutputReceivedMs: t.firstOutputReceivedMs,
      serverFirstTokenMs: i.serverFirstTokenMs,
      serverWaitForFirstEventMs: i.waitForFirstEventMs
    });
  return d !== void 0 && u.push(...ids("composer.submitChat.residualPartMs", "part", d, c)), u;
}
function ids(t, e, n, i) {
  return Object.entries(n).map(([r, s]) => ({
    kind: "distribution",
    stat: t,
    value: s,
    tags: {
      [e]: r,
      ...i
    }
  }));
}
var u2f,
  d2f,
  Mt0 = L({
    "composerTtftBreakdown.js"() {
      "use strict";

      E(), dV(), zo(), Hgl(), u2f = 1e3, d2f = "v1";
    }
  });
function Dt0(t, e) {
  if (e.scheme === "file") return async n => {
    await t.createFolder(e);
    const i = st.joinPath(e, `${xi()}.txt`);
    return await t.createFile(i, Ar.fromString(n), {
      overwrite: !1
    }), i.fsPath;
  };
}
var Nt0 = L({
    "hookSpillFs.js"() {
      "use strict";

      E(), za(), Sn(), ta();
    }
  }),
  rds,
  Wgl = L({
    "extensionHostExitAlertServiceTypes.js"() {
      "use strict";

      E(), kt(), rds = gl("extensionHostExitAlertService");
    }
  });
function h2f(t) {
  if (!(!t || typeof t != "string")) {
    if (t.includes(",")) {
      const e = t.split(",").map(n => n.trim()).filter(n => n.length > 0)[0];
      return e && e.length > 0 ? e : void 0;
    }
    return t;
  }
}
var p2f = L({
  "modelNameUtils.js"() {
    "use strict";

    E();
  }
});
function ult(t, e, n) {
  const i = t.getAgent(e);
  if (i !== void 0) try {
    return n(i);
  } finally {
    i.dispose();
  }
}
function fle(t, e, n) {
  const i = t.getAgent(e);
  if (i !== void 0) try {
    return Promise.resolve(n(i)).finally(() => {
      i.dispose();
    });
  } catch (r) {
    throw i.dispose(), r;
  }
}
async function dlt(t, e, n) {
  const i = t.getAgent(e) ?? (await t.loadAgent(e));
  try {
    return await n(i);
  } finally {
    i.dispose();
  }
}
function FKt(t, e, n) {
  return ult(t, e, i => n(i.composerDataHandle));
}
function Lt0(t, e, n) {
  return fle(t, e, i => n(i.composerDataHandle));
}
var OM = L({
  "agentReferenceLifetime.js"() {
    "use strict";

    E();
  }
});
function Ggl(t) {
  return t.composer === void 0 || !Ogl(t.composer) ? "ineligible" : "enabled";
}
var m2f = L({
  "composerSendMessageCapability.js"() {
    "use strict";

    E(), sRi();
  }
});
function f2f(t) {
  return t === "active" ? "sentMessage" : "markdown";
}
function Ot0(t) {
  const e = t.getRootComposerId(t.transcriptAgentId),
    n = t.getAgentHeader(e);
  return n !== void 0 && jf(n) ? e : t.transcriptAgentId;
}
function Ft0(t) {
  return async (e, n) => {
    const i = t.getTranscriptAgentReference();
    if (i === void 0) return;
    const r = Ot0({
      transcriptAgentId: i.header.id,
      getRootComposerId: t.getRootComposerId,
      getAgentHeader: s => t.agentRepository.getAgentHeader(s)
    });
    await dlt(t.agentRepository, r, s => s.submitMessage(e, {
      simulatedMsgReason: Ou.MARKDOWN_PROMPT_BUTTON,
      simulatedMessageMetadata: {
        title: n
      }
    }));
  };
}
function Bt0(t, e) {
  return e && t.some(n => n.grouping?.simulatedMsgReason === Ou.PROJECT_KICKOFF && QRn(JPe(n)));
}
function g2f(t) {
  return new Set(t.filter(e => e.grouping?.hasSentMessage === !0).map(e => e.bubbleId));
}
function Ut0(t, e) {
  if (e) for (let n = t.length - 1; n >= 0; n -= 1) {
    const i = t[n];
    if (i !== void 0) {
      if (i.grouping?.hasSentMessage === !0) return i.bubbleId;
      if (qgl(i)) return;
    }
  }
}
function qgl(t) {
  if (t.type !== qr.HUMAN) return !1;
  const e = JPe(t);
  return dPe(e) ? !1 : !(t.grouping?.isSimulatedMsg === !0 && t.grouping?.isRenderable === !1 || QRn(e));
}
function jt0(t) {
  return Ggl({
    composer: t
  }) === "enabled";
}
function v2f(t, e) {
  return e === !0 || jt0(t);
}
function zgl(t) {
  const n = Ggl({
    composer: t.composer
  }) === "enabled" ? "active" : "off";
  return {
    normalizationMode: n,
    useProjectWorkGrouping: n === "active"
  };
}
var hlt = L({
  "composerSendMessageTranscript.js"() {
    "use strict";

    E(), Su(), ju(), e7(), ZB(), OM(), m2f(), QCi();
  }
});
function $t0(t, e) {
  return Ht0(t, e)?.runId;
}
function _2f(t, e) {
  const n = t.grouping;
  if (n?.toolDisplayComputed === !0 && n.toolFormerTool !== void 0 && n.toolFormerTool !== St.TASK_V2) return;
  const i = t.bubbleId,
    r = e(i)?.toolFormerData;
  if (r === void 0) return n?.toolFormerTool !== St.TASK_V2 || n.toolFormerStatus !== "loading" && !FPe(n.taskStatus) ? void 0 : {
    kind: "unloaded-active",
    runId: n.toolCallId ?? i,
    parentTaskToolCallId: n.toolCallId
  };
  if (r.tool === St.TASK_V2) return {
    kind: "loaded",
    bubbleData: r
  };
}
function Ht0(t, e) {
  const n = _2f(t, e.getBubble);
  if (n === void 0) return;
  if (n.kind === "unloaded-active") return {
    runId: n.runId,
    parentTaskToolCallId: n.parentTaskToolCallId,
    taskComposerHandle: void 0
  };
  const i = n.bubbleData,
    r = dze(e.parentConversationState, i),
    s = r !== void 0,
    o = r ? e.getTaskComposerHandle(r) : void 0;
  if (TWk({
    handle: o,
    parentTaskToolCallId: i.toolCallId,
    toolStatus: i.status,
    taskStatus: i.additionalData?.status,
    hasLinkedSubagentComposer: s
  })) return {
    runId: r ?? i.toolCallId,
    parentTaskToolCallId: i.toolCallId,
    taskComposerHandle: o
  };
}
function Wt0(t) {
  let e = -1;
  for (let i = t.headers.length - 1; i >= 0; i--) {
    const r = t.headers[i];
    if (r !== void 0 && qgl(r) && r.grouping?.isSteer !== !0) {
      e = i;
      break;
    }
  }
  const n = new Set();
  for (let i = Math.max(0, e + 1); i < t.headers.length; i++) {
    const r = $t0(t.headers[i], t);
    r !== void 0 && n.add(r);
  }
  return n.size;
}
function Gt0(t, e) {
  if (!e.checkFeatureGate("long_running_jobs", {
    disableExposureLog: !1
  }) || !t || t.isNAL !== !0) return !1;
  const n = t.unifiedMode ?? "agent";
  return !(n === "chat" || n === "triage");
}
function qt0(t) {
  if (t.hasBlockingPendingActions || t.isBlockingUserDecision || !Gt0(t.composer, t.experimentService) || t.composer?.status === "generating" || !!t.composer?.chatGenerationUUID || !!t.composer?.conversationActionManager) return !1;
  const n = t.backgroundWorkService.hasPendingCompletions(t.composerId);
  return t.backgroundWorkService.getComposerBackgroundWork(t.composerId).length > 0 || n;
}
function zt0(t, e) {
  return t.getComposerBackgroundWork(e).some(n => n.kind === "subagent");
}
var sds = L({
  "composerBackgroundResumeUi.js"() {
    "use strict";

    E(), _i(), Lu(), pEt(), hlt(), Fbe();
  }
});
function Vt0(t) {
  S2f = t;
}
function dRi(t) {
  return S2f?.(t);
}
function Vgl(t) {
  const e = t?.selectedSubComposerId?.trim();
  if (!(!e || e === t?.composerId)) return e;
}
function Kgl(t) {
  const {
    parentAgentId: e,
    panesActiveConversationId: n,
    inPlaceSelectedSubagentId: i
  } = t;
  return n !== void 0 ? n === e ? void 0 : n : i;
}
function b2f(t) {
  const {
    composerId: e,
    activeGlassAgentId: n,
    getComposerData: i
  } = t;
  if (n === void 0) return !1;
  const r = Kgl({
    parentAgentId: n,
    panesActiveConversationId: dRi(n),
    inPlaceSelectedSubagentId: Vgl(i(n))
  });
  return r === void 0 ? n === e : r === e;
}
function y2f(t, e) {
  if (t !== void 0) return Kgl({
    parentAgentId: t,
    panesActiveConversationId: dRi(t),
    inPlaceSelectedSubagentId: Vgl(e(t))
  }) ?? t;
}
var S2f,
  BKt = L({
    "glassDisplayedConversation.js"() {
      "use strict";

      E();
    }
  });
function t2n(t) {
  return t?.subagentInfo !== void 0 && t.isBestOfNSubcomposer !== !0;
}
function Kt0(t, e) {
  if (t2n(e)) {
    const n = e?.subagentInfo?.parentComposerId?.trim();
    if (n) return n;
  }
  return t;
}
function Yt0(t) {
  if (!t.hostHasFocus) return !1;
  const e = t.selectedComposerId;
  return e ? e === t.composerId ? !0 : t2n(t.composer) ? e === t.composer?.subagentInfo?.parentComposerId?.trim() : !1 : !1;
}
var hRi = L({
  "pendingActionNotificationRouting.js"() {
    "use strict";

    E();
  }
});
function k2f(t) {
  const {
      composerHandle: e,
      composer: n,
      composerDataService: i
    } = t,
    r = e.composerId;
  if (n.status !== "completed") return "turn-not-completed";
  if (t2n(n)) return "subagent-turn";
  if (i.allComposersData.allComposers.find(o => o.composerId === r)?.isArchived === !0) return "composer-archived";
  if ((n.queueItems?.length ?? 0) > 0) return "queued-messages";
  if (qRf({
    composerDataHandle: e,
    composerDataService: i
  })) return "foreground-tools-running";
  if (zt0(t.backgroundWorkService, r)) return "background-subagents-running";
  if (t.composerAgentService.willContinueGoalAfterTurn(r)) return "goal-continuing";
}
function ods(t) {
  const {
      composerHandle: e,
      composerDataService: n
    } = t,
    i = e.composerId;
  (t.isGlass ? b2f({
    composerId: i,
    activeGlassAgentId: t.glassActiveAgentService.getActiveAgentId(),
    getComposerData: s => n.getComposerDataIfLoaded(s)
  }) : t.composerViewsService.isShowing(i) && i === n.selectedComposerId) || n.updateComposerDataSetStore(e, s => {
    s("hasUnreadMessages", !0);
  });
}
var ads = L({
  "turnCompletionAnnouncement.js"() {
    "use strict";

    E(), sds(), Zus(), BKt(), hRi();
  }
});
function w2f(t) {
  if (!(t.originatingRequestId === void 0 || t.currentRequestId === void 0)) return t.originatingRequestId === t.currentRequestId;
}
function Xt0(t) {
  return w2f(t) !== !1;
}
function Qt0(t) {
  return t.currentRequestId !== void 0 && t.currentRequestId !== t.callbackGenerationId;
}
function Zt0(t) {
  return t === void 0 ? !1 : t.errorCode === ko.RESOURCE_EXHAUSTED || t.connectCode === tr.ResourceExhausted;
}
function Jt0(t) {
  return t.isReconnectingForCurrentRequest && !t.killSwitchEnabled && Zt0(t.trigger);
}
function en0(t) {
  const {
      flavor: e,
      composerId: n,
      composerDataService: i
    } = t,
    r = i.getComposerDataIfLoaded(n),
    s = r?.latestChatGenerationUUID ?? r?.chatGenerationUUID,
    o = r?.connectionState,
    a = r?.reconnectTrigger,
    l = a?.originatingRequestId,
    c = w2f({
      originatingRequestId: l,
      currentRequestId: s
    });
  mv(new Error(`Composer reconnecting: ${e}`), {
    captureContext: {
      tags: {
        force_upload: "forced",
        reconnect_event_version: 2,
        reconnect_trigger_error_class: a?.errorClass,
        reconnect_connect_code: a?.connectCode,
        reconnect_connect_code_name: a?.connectCodeName,
        reconnect_count_as_transport: a?.countAsTransportError,
        reconnect_stall_aborted: a?.stallAborted,
        reconnect_transport_failure_kind: a?.transportFailureKind,
        reconnect_transport_mode: a?.transportMode,
        reconnect_loop: a?.loop,
        reconnect_origin_is_current: c
      },
      extra: {
        requestId: s,
        connectionState: o,
        reconnectOriginatingRequestId: l,
        reconnectAttemptRequestId: a?.attemptRequestId,
        reconnectErrorCode: a?.errorCode,
        reconnectCountAsServerError: a?.countAsServerError
      }
    }
  });
}
function tn0(t) {
  return t <= C2f ? String(t) : "17+";
}
function nn0(t, e, n = {}) {
  const i = {};
  if (!t) return i;
  t.errorClass !== void 0 && (i.triggerErrorClass = t.errorClass), t.connectCodeName !== void 0 && (i.connectCodeName = t.connectCodeName), t.countAsTransportError !== void 0 && (i.countAsTransport = t.countAsTransportError ? "true" : "false"), t.countAsServerError !== void 0 && (i.countAsServerError = t.countAsServerError ? "true" : "false"), t.stallAborted !== void 0 && (i.stallAborted = t.stallAborted ? "true" : "false"), t.transportFailureKind !== void 0 && (i.transportFailureKind = t.transportFailureKind);
  const r = t.transportMode ?? n.latestTransportMode;
  return r !== void 0 && (i.transportMode = r), t.originatingRequestId !== void 0 && (i.originIsCurrent = t.originatingRequestId === e ? "true" : "false"), i;
}
var C2f,
  T2f = L({
    "reconnectingObservability.js"() {
      "use strict";

      E(), Gd(), qu(), Zw(), C2f = 16;
    }
  });
function in0(t) {
  if (t instanceof uzt) return t.turnErrorInfo;
  if (t instanceof Error && t.message === Ygl) return {
    errorType: "retriable",
    errorCode: "connect_transport_provider_missing",
    errorText: Ygl
  };
}
var Ygl,
  rn0 = L({
    "agentTurnErrorClassification.js"() {
      "use strict";

      E(), zo(), Ygl = "No Connect transport provider registered.";
    }
  });
function E2f(t, e) {
  return t.isCursorAgentHostEnabled() ? e.checkFeatureGate("agent_host_local_loop", {
    disableExposureLog: !0
  }) ? "agent_host_local_loop" : "agent_host" : "legacy";
}
function sn0(t) {
  switch (E_d(t.runtime)) {
    case "managed-local":
      return "agent_host_local_loop";
    case "connect":
      return "agent_host";
    case void 0:
      return;
  }
}
function on0(t) {
  return t === "agent_host_local_loop" ? "local_loop" : "oal";
}
var I2f = L({
  "agentRuntimeMetricTag.js"() {
    "use strict";

    E(), _a();
  }
});
async function pRi(t) {
  const e = performance.now(),
    n = Date.now();
  let i;
  try {
    return await t.operation();
  } catch (r) {
    throw i = r instanceof Error ? r : new Error(String(r)), r;
  } finally {
    const r = performance.now() - e;
    r > t.thresholdMs && gAe({
      parentSpanContext: t.traceParent,
      name: t.name,
      startTimeMs: n,
      endTimeMs: n + r,
      attributes: {
        durationMs: r,
        slowThresholdMs: t.thresholdMs
      },
      error: i
    });
  }
}
var Xgl = L({
  "composerSlowSpanUtils.js"() {
    "use strict";

    E(), g_();
  }
});
function mRi(t) {
  const e = t?.trim();
  if (!(!e || e === "HEAD" || e === "main" || e === "master")) return e;
}
function an0(t) {
  return !(t.createdFromBackgroundAgent?.bcId || t.isBestOfNSubcomposer || t.subagentInfo?.parentComposerId);
}
function ln0(t) {
  const e = new Set(),
    n = [],
    i = r => {
      const s = r?.trim();
      !s || e.has(s) || (e.add(s), n.push(s));
    };
  i(t.composer.gitWorktree?.worktreePath);
  for (const r of t.composer.trackedGitRepos ?? []) i(r.repoPath);
  if (n.length === 0) for (const r of t.workspaceRoots) i(r);
  return n;
}
function lds(t) {
  const e = t?.trim();
  if (!e) return;
  const n = dzm(e);
  if (n) return {
    prUrl: e,
    prNumber: n.prNumber,
    codeForge: "origin"
  };
  const i = $In(e);
  if (i) return {
    prUrl: e,
    prNumber: i.prNumber,
    codeForge: "github"
  };
}
async function cn0(t) {
  const {
      branchMetadataService: e,
      repoUrl: n,
      branchName: i
    } = t,
    r = lds(e.peekBranch(n, i));
  if (r) return r.prUrl;
  const s = e.resolveBranch(n, i, {
      forceRefresh: !0
    }),
    o = a => lds(a)?.prUrl;
  return await new Promise(a => {
    let l = !1,
      c;
    const u = f => {
        l || (l = !0, Ut.clearTimeout(p), c !== void 0 && Ut.clearTimeout(c), h.dispose(), a(f));
      },
      d = f => {
        if (l) return;
        if (!Mp.isResolved(f)) {
          c !== void 0 && (Ut.clearTimeout(c), c = void 0);
          return;
        }
        const g = o(f.value);
        if (g) {
          u(g);
          return;
        }
        c === void 0 && (c = Ut.setTimeout(() => u(void 0), P2f));
      },
      h = s.onChange(d),
      p = Ut.setTimeout(() => u(void 0), R2f);
    d(s.value);
  });
}
async function un0(t) {
  try {
    const {
        cwd: e,
        composer: n,
        gitContextService: i
      } = t,
      r = n.gitWorktree?.worktreePath?.trim(),
      s = n.gitWorktree?.branchName,
      o = n.trackedGitRepos?.find(d => d.repoPath?.trim() === e)?.branches?.[0]?.branchName,
      [a, l] = await Promise.all([i.getCurrentBranch({
        cwd: e
      }).catch(() => {}), i.getGitUpstreamURL(e).catch(() => {})]),
      c = mRi(a) ?? (r && e === r ? mRi(s) : void 0) ?? mRi(o);
    if (!c) return;
    const u = l ? cg(l) : void 0;
    return u ? {
      repoUrl: u,
      branchName: c
    } : void 0;
  } catch {
    return;
  }
}
async function dn0(t) {
  try {
    const {
      composerId: e,
      composer: n
    } = t;
    if (!e || !an0(n)) return;
    const i = (s, o) => {
        const a = `${e}\0${s.prUrl}`;
        Qgl.has(a) || t.analyticsService.gitTelemetryAllowedInAnalytics() && (Qgl.add(a), t.analyticsService.trackEvent("glass.scm.pr_opened", {
          pr_url: s.prUrl,
          pr_number: s.prNumber,
          branch: o,
          code_forge: s.codeForge,
          conversationId: e
        }));
      },
      r = (await Promise.all(ln0(t).map(s => un0({
        cwd: s,
        composer: n,
        gitContextService: t.gitContextService
      })))).filter(s => s !== void 0);
    if (r.length === 0) {
      const s = lds(n.prUrl),
        o = mRi(n.gitWorktree?.branchName) ?? mRi(n.trackedGitRepos?.[0]?.branches?.[0]?.branchName);
      s && o && i(s, o);
      return;
    }
    await Promise.all(r.map(async s => {
      const o = await cn0({
          branchMetadataService: t.branchMetadataService,
          repoUrl: s.repoUrl,
          branchName: s.branchName
        }),
        a = lds(o);
      a && i(a, s.branchName);
    }));
  } catch {}
}
var Qgl,
  x2f,
  A2f,
  R2f,
  P2f,
  hn0 = L({
    "composerLocalAgentPrAttribution.js"() {
      "use strict";

      E(), Mqe(), Ns(), Ug(), nS(), Qgl = new Set(), x2f = 8e3, A2f = 2e3, R2f = x2f, P2f = A2f;
    }
  });
function M2f(t) {
  return t !== Ll.LOCAL && t !== Ll.AS_SUBAGENT_FROM_LOCAL && t !== Ll.AS_SUBAGENT_FROM_CLOUD && t !== Ll.CLOUD_META_AGENT && t !== Ll.MAIN_BOT;
}
function pn0(t) {
  return (t.source === Ll.SAND_CODING_SUBAGENT || t.source === Ll.GROK_BOT || (t.owningServiceAccount?.trim().length ?? 0) === 0) && M2f(t.source);
}
var mn0 = L({
  "trayCloudVisibility.js"() {
    "use strict";

    E(), Hu();
  }
});
function n1(t) {
  const e = t?.trim();
  if (!(!e || e === "HEAD")) return e;
}
function fn0(t, e) {
  return n1(OQa({
    trackedGitRepos: t?.trackedGitRepos,
    repoPath: Ots(t?.workspaceIdentifier)
  })?.branchName) ?? n1(e);
}
function Zgl(t, e) {
  return fn0(t, e);
}
var $Et = L({
  "agentBranchAffinity.js"() {
    "use strict";

    E(), Vg();
  }
});
function Jgl(t) {
  const e = t.sideChatInfo?.parentBcId;
  return e ? {
    kind: "guest",
    hostAgentId: e
  } : t.cloudSubagentParent?.parentToolCallId ? {
    kind: "unknown"
  } : {
    kind: "owner"
  };
}
function dU(t) {
  return fG({
    orderedRepoUrls: t
  }).map(e => e.identity);
}
function UKt(t) {
  return fG({
    orderedRepoUrls: t
  }).map(e => e.transportUrl);
}
function D2f({
  currentTransportUrl: t,
  candidateTransportUrl: e
}) {
  return zLk({
    currentTransportUrl: t,
    candidateTransportUrl: e
  });
}
function N2f(t) {
  const e = t.composerRepoUrls && t.composerRepoUrls.length > 0 ? t.composerRepoUrls : t.composerRepoUrl ? [t.composerRepoUrl] : [],
    n = t.fallbackTransportRepoUrls && t.fallbackTransportRepoUrls.length > 0 ? t.fallbackTransportRepoUrls : t.fallbackRepoUrls && t.fallbackRepoUrls.length > 0 ? t.fallbackRepoUrls : t.fallbackRepoUrl ? [t.fallbackRepoUrl] : [],
    i = fG({
      orderedRepoUrls: e
    }),
    r = fG({
      orderedRepoUrls: n
    });
  let s;
  r.length > i.length ? s = r : i.length > r.length ? s = i : t.fallbackTransportRepoUrls?.length ? s = r : i.length > 0 ? s = i : s = r;
  const o = new Map();
  for (const c of r) o.set(c.comparisonKey, c.transportUrl);
  const a = s.map(c => {
      const u = o.get(c.comparisonKey);
      return u === void 0 ? c : {
        ...c,
        transportUrl: D2f({
          currentTransportUrl: c.transportUrl,
          candidateTransportUrl: u
        })
      };
    }),
    l = fG({
      orderedRepoUrls: a.map(c => c.transportUrl),
      preferredTransportUrls: [...(t.composerRepoUrls ?? []), ...(t.composerRepoUrl ? [t.composerRepoUrl] : [])]
    });
  return {
    repoUrls: l.map(c => c.identity),
    transportRepoUrls: l.map(c => c.transportUrl)
  };
}
function gn0(t, e) {
  if (!e) return t;
  const n = dU(t.repoUrls ?? (t.repoUrl ? [t.repoUrl] : [])),
    i = dU(e.repoUrls ?? (e.repoUrl ? [e.repoUrl] : [])),
    r = new Set(n.map(tf)),
    s = new Set(i.map(tf)),
    o = r.size > 0 && s.size > r.size && [...r].every(f => s.has(f)),
    a = DA(t.status) && o && e.transportRepoUrls !== void 0 && e.transportRepoUrls.length > 0,
    l = t.transportRepoUrls,
    c = e.transportRepoUrls;
  if (!l || l.length === 0) return a && c ? {
    ...t,
    repoUrls: i,
    transportRepoUrls: [...c]
  } : t;
  if (!c || c.length === 0) return t;
  const u = new Map();
  for (const f of l) {
    const g = tf(f);
    g.length > 0 && !u.has(g) && u.set(g, f);
  }
  const d = new Map();
  for (const f of c) {
    const g = tf(f);
    g.length > 0 && !d.has(g) && d.set(g, f);
  }
  const p = (a ? c : l).map(f => {
    const g = tf(f),
      _ = u.get(g);
    if (_ === void 0) return f;
    const b = d.get(g);
    return b === void 0 ? _ : D2f({
      currentTransportUrl: _,
      candidateTransportUrl: b
    });
  });
  return a ? {
    ...t,
    repoUrls: i,
    transportRepoUrls: p
  } : {
    ...t,
    transportRepoUrls: p
  };
}
function cds(t) {
  return t.replace(/\/+$/, "") || t;
}
function evl(t) {
  return `${cds(t.workspaceRootPath)}/repos/${t.repoName}`;
}
function vn0(t) {
  const {
      source: e
    } = t,
    n = o => ({
      apply: !1,
      liveChangeToRecord: o
    }),
    i = n1(t.activeBranchName);
  if (!i) return n(void 0);
  if (t.repoUrls.length > 1) {
    if (e.kind === "checkpoint") return n(void 0);
    const o = cds(t.workspaceRootPath),
      a = cds(e.repoPath),
      l = evl({
        workspaceRootPath: o,
        repoName: Eyd(t.repoUrls)(t.repoUrls[0])
      });
    if (!(a === o || a.toLowerCase() === l.toLowerCase())) return n(void 0);
  }
  const r = e.kind === "live_update" ? {
    offsetKey: e.offsetKey
  } : void 0;
  if (e.kind === "checkpoint") {
    const o = t.lastLiveChange;
    if (!(o === void 0 || o.offsetKey !== void 0 && e.stateCursor !== void 0 && ole(e.stateCursor, o.offsetKey) >= 0)) return n(void 0);
  }
  const s = t.trackedGitRepos?.find(o => o.repoPath === t.workspaceRootPath)?.branches[0]?.branchName;
  return s === i ? n(r) : {
    apply: !0,
    branchName: i,
    previousBranchName: s,
    liveChangeToRecord: r
  };
}
function L2f(t) {
  switch (t) {
    case "environment":
      return kIn.ENVIRONMENT;
    case "repos":
      return kIn.REPOS;
    case "existingAgent":
      return kIn.EXISTING_AGENT;
    default:
      return;
  }
}
function _n0(t) {
  return L2f(t) ?? kIn.EXISTING_AGENT;
}
function bn0(t) {
  return `env|${t}`;
}
function yn0({
  environment: t,
  explicitOwnerFilter: e,
  dashboardUserId: n
}) {
  if (e !== void 0) return e;
  const i = t.environment.selectedPrivateWorkerId?.trim();
  if (!(i === void 0 || i.length === 0 || n === void 0 || n <= 0)) return {
    ownerCursorUserId: n
  };
}
function O2f(t) {
  const e = fG({
    orderedRepoUrls: t
  });
  if (!(e.length <= 1)) return new lJ({
    repos: e.map(n => ({
      repoUrl: n.transportUrl,
      scmRepoNodeId: ""
    }))
  });
}
function F2f(t) {
  return (t?.repos.length ?? 0) > 1;
}
function Sn0(t) {
  const e = fG({
    orderedRepoUrls: t
  });
  if (e.length !== 0) return new lJ({
    repos: e.map(n => ({
      repoUrl: n.transportUrl,
      scmRepoNodeId: ""
    }))
  });
}
function B2f(t, e, n) {
  const i = tf(e),
    r = t.repoPath.trim();
  return t.repoUrl !== void 0 ? tf(t.repoUrl) === i : n && r === nRi || tf(r) === i;
}
function U2f(t, e, n, i) {
  if (!t || t.length === 0) return;
  const r = t.find(s => B2f(s, e, n));
  return n1(r ? i(r) : void 0);
}
function tvl(t, e, n) {
  return U2f(t, e, n, i => i.branchName);
}
function kn0(t, e, n) {
  return U2f(t, e, n, i => i.defaultBranch);
}
function j2f(t) {
  const e = tvl(t.branchesByRepo, t.repoUrl, !0);
  if (e) return e;
  if (!F2f(t.repoConfig)) return n1(t.fallbackBranch);
}
function $2f(t, e) {
  if (!t || !e || e.length === 0) return [];
  const n = [];
  return t.repos.forEach((i, r) => {
    const s = tvl(e, i.repoUrl, r === 0);
    s && n.push(new AIn({
      repoUrl: i.repoUrl,
      ref: s
    }));
  }), n;
}
function H2f(t) {
  const e = t.repoConfig?.repos ?? [],
    n = [];
  return e.forEach((i, r) => {
    const s = r === 0,
      o = tvl(t.branchesByRepo, i.repoUrl, s) ?? (s ? n1(t.fallbackBranch) : void 0);
    o && n.push(new AIn({
      repoUrl: i.repoUrl,
      ref: o
    }));
  }), n;
}
function wn0(t, e, n) {
  let i = !1;
  return t.map(s => !i && B2f(s, e, !0) ? (i = !0, {
    ...s,
    branchName: n
  }) : s);
}
function Cn0(t) {
  return t.sharedProjectRootId !== void 0 && t.sharedProjectRootId !== t.bcId && !t.isOwnedByDifferentTeamMember;
}
function Tn0(t) {
  const e = t.environmentName?.trim();
  return e || (dU(t.repoUrls ?? (t.repoUrl ? [t.repoUrl] : [])).length > 1 ? "Untitled" : t.name?.trim() || "Untitled");
}
function En0(t, e) {
  const n = t?.trim();
  if (!n) return !1;
  const i = cg(n).toLowerCase(),
    r = i.includes("/") ? i.replace(/^github\.com\//, "") : void 0;
  return !r || !/^[^/]+\/[^/]+$/.test(r) ? !1 : !e || e.length === 0 ? !0 : e.some(s => {
    const o = cg(s).toLowerCase(),
      a = o.replace(/^github\.com\//, "");
    return o === i || a === r || o.endsWith(`/${r}`);
  });
}
function nvl(t) {
  const e = n => {
    const i = typeof n == "string" && n.trim() || void 0;
    if (!(!i || En0(i, t.repoUrls))) return i;
  };
  return e(t.incoming) ?? e(t.fallback);
}
function fRi(t) {
  const e = n => {
    const i = typeof n == "string" && n.trim() || void 0;
    if (!(!i || /^\d+$/.test(i))) return i;
  };
  return e(t.incoming) ?? e(t.fallback);
}
function W2f(t, e) {
  const n = t?.appearance;
  return n === void 0 || n.icon.length === 0 || n.colorId.length === 0 ? e : {
    icon: n.icon,
    colorId: n.colorId
  };
}
function ivl(t) {
  return t === void 0 || t === Oh.UNSPECIFIED ? void 0 : t;
}
function In0(t, e) {
  const {
      fallbackCloudTargetKey: n,
      fallbackUsePrivateWorker: i,
      fallbackExternalSourceMetadata: r,
      fallbackPoolName: s,
      fallbackSelectedPrivateWorker: o,
      fallbackEnvironmentName: a,
      fallbackEnvironmentPublicId: l,
      fallbackEnvironmentRepoConfig: c
    } = e ?? {},
    u = t.repoUrl ? cg(t.repoUrl) : void 0,
    d = t.repoUrls ?? [],
    h = fG({
      orderedRepoUrls: d,
      preferredTransportUrls: t.repoUrl ? [t.repoUrl] : []
    }),
    p = h.length > 0 ? h : fG({
      orderedRepoUrls: t.repoUrl ? [t.repoUrl] : []
    }),
    f = p.map(T => T.identity),
    g = p.map(T => T.transportUrl),
    _ = rvl(t.workspaceBinding),
    b = t.cloudSubagentParent?.parentAgentId?.trim() ? t.cloudSubagentParent : void 0,
    y = t.sideChatInfo?.parentBcId?.trim(),
    S = y ? {
      parentBcId: y,
      seedTurnCount: t.sideChatInfo?.seedTurnCount ?? 0
    } : void 0,
    k = t.managerAgentId?.trim() || void 0,
    w = t.usePrivateWorker ?? i;
  return {
    bcId: t.bcId,
    createdAt: t.createdAtMs ?? 0,
    updatedAt: t.lastMessageActivityAtMs ?? t.updatedAtMs,
    lastMessageActivityAtMs: t.lastMessageActivityAtMs,
    rowUpdatedAtMs: t.updatedAtMs,
    workspaceRootPath: t.workspaceRootPath,
    name: t.name || void 0,
    branchName: t.branchName || void 0,
    latestCommitSha: $de(t.latestCommitSha),
    repoUrl: u,
    repoUrls: f.length > 0 ? f : void 0,
    transportRepoUrls: g.length > 0 ? g : void 0,
    environmentName: nvl({
      incoming: t.environmentName,
      fallback: a,
      repoUrls: f
    }),
    environmentPublicId: fRi({
      incoming: t.environmentPublicId,
      fallback: l
    }),
    ...(c !== void 0 ? {
      environmentRepoConfig: c
    } : {}),
    cloudTargetKey: alf({
      fallbackCloudTargetKey: n,
      repoUrls: f
    }),
    status: t.status,
    workflowStatus: ivl(t.workflowStatus),
    isUnread: t.isUnread,
    lastReadAtMs: t.lastReadAtMs === void 0 ? void 0 : Number(t.lastReadAtMs),
    hasPendingInteraction: t.hasPendingInteraction,
    isArchived: t.isArchived ?? !1,
    hasStartedVm: t.hasStartedVm ?? !1,
    isOwnedByDifferentTeamMember: t.isOwnedByDifferentTeamMember ?? !1,
    modelDetails: t.modelDetails,
    isKilled: t.isKilled,
    source: t.source,
    startedAsNewProject: t.startedAsNewProject === !0 ? !0 : void 0,
    publishButtonHidden: t.publishButtonHidden,
    publishButtonReconnect: t.publishButtonReconnect === !0 ? !0 : void 0,
    initiatedEnvSetup: t.initiatedEnvSetup === !0 ? !0 : void 0,
    promptGroupId: t.promptGroupId || void 0,
    githubIssueId: t.githubIssueId || void 0,
    linearIssueId: t.linearIssueId || void 0,
    prUrl: t.prUrl || void 0,
    externalSourceMetadata: t.externalSourceMetadata ?? r?.externalSourceMetadata,
    projectMetadata: t.projectMetadata,
    isProject: t.projectMetadata !== void 0 ? !0 : r?.isProject,
    projectAppearance: W2f(t.projectMetadata, r?.projectAppearance),
    sharedProjectRootId: t.sharedProjectRootBcId || void 0,
    readOnlyForViewer: t.readOnlyForViewer || void 0,
    isPrMerged: t.isPrMerged || void 0,
    prStatus: t.prStatus ?? void 0,
    usePrivateWorker: w,
    poolName: w === !0 ? s : void 0,
    selectedPrivateWorker: w === !0 ? o : void 0,
    workspaceBinding: _,
    privateWorkerDisplayName: t.privateWorkerDisplayName?.trim() || void 0,
    privateWorkerId: t.workerId?.trim() || void 0,
    privateWorkspaceIdentifier: _?.privateWorkspaceIdentifier ?? uds(t.privateWorkspaceIdentifier),
    filesChanged: t.filesChanged ?? void 0,
    linesAdded: t.linesAdded ?? void 0,
    linesRemoved: t.linesRemoved ?? void 0,
    requestedModel: t.requestedModel,
    useExperimentalModelOptOut: t.useExperimentalModelOptOut === !0 ? !0 : void 0,
    managerAgentId: k,
    subagentParentId: b?.parentAgentId?.trim() || S?.parentBcId || k || void 0,
    cloudSubagentParent: b,
    sideChatInfo: S
  };
}
function rvl(t) {
  if (t === void 0) return;
  const e = t.id.trim(),
    n = t.displayName.trim();
  if (!(!e || !n)) return {
    id: e,
    displayName: n,
    privateWorkspaceIdentifier: uds(t.privateWorkspaceIdentifier)
  };
}
function G2f(t) {
  if (t === void 0) return;
  const e = t.id.trim(),
    n = t.displayName.trim();
  if (!(!e || !n)) return new res({
    id: e,
    displayName: n,
    privateWorkspaceIdentifier: ovl(t.privateWorkspaceIdentifier)
  });
}
function svl({
  usePrivateWorker: t,
  explicitLabels: e,
  repoUrl: n,
  poolName: i,
  selectedMachineName: r,
  includeSharedAssignmentAllowedLabel: s
}) {
  if (t !== !0) return [];
  if (e !== void 0) return e.map(l => new hCe(l));
  const o = i?.trim(),
    a = n?.trim() ?? "";
  return a.length === 0 && o !== void 0 && o.length > 0 && !r?.trim() ? [new hCe({
    key: "pool",
    value: o
  })] : hQa({
    repoUrl: a,
    poolName: i,
    selectedMachineName: r,
    includeSharedAssignmentAllowedLabel: s
  });
}
function uds(t) {
  const e = t?.id.trim(),
    n = t?.uri.trim();
  if (!e || !n) return;
  const i = st.parse(n);
  return i.path.endsWith(".code-workspace") ? {
    id: e,
    configPath: i
  } : {
    id: e,
    uri: i
  };
}
function ovl(t) {
  if (Kl(t)) return new XCt({
    id: t.id,
    uri: t.uri.toString()
  });
  if (Eh(t)) return new XCt({
    id: t.id,
    uri: t.configPath.toString()
  });
}
function xn0(t) {
  const e = new Set(),
    n = [],
    i = r => {
      for (const s of r) e.has(s.bubbleId) || (e.add(s.bubbleId), n.push(s));
    };
  return t.preserveExistingHeaders && t.existingHeaders.length > 0 ? (i(t.existingHeaders), i(t.loadedHeaders), n) : (i(t.loadedHeaders), i(t.prunedOptimisticHeaders), n);
}
function An0(t, e) {
  const n = {};
  for (const i of Object.keys(e)) {
    const r = e[i];
    t[i] !== r && (n[i] = r);
  }
  return n;
}
function jKt(t) {
  return M2f(t.source);
}
function avl(t) {
  return pn0(t);
}
function Rn0(t, e) {
  return t.source === Ll.CLOUD_META_AGENT || t.source === Ll.MAIN_BOT ? !1 : e.has(t.bcId) || jKt(t);
}
function $Kt(t) {
  const e = dU(t.repoUrls ?? (t.repoUrl ? [t.repoUrl] : [])),
    n = alf({
      fallbackCloudTargetKey: t.cloudTargetKey,
      repoUrls: e
    });
  return n === t.cloudTargetKey ? t : {
    ...t,
    cloudTargetKey: n
  };
}
function q2f(t, e, n) {
  return Kl(t) && t.uri.scheme === "vscode-remote" && t.uri.authority === `background-composer+${e}` && t.uri.path === (n || k8);
}
function Pn0(t, e) {
  const n = t.selectedPrivateWorkerId?.trim();
  if (e !== !0 || !n) return;
  const i = t.selectedPrivateWorkerCanonicalName?.trim(),
    r = t.selectedPrivateWorkerDisplayName?.trim();
  return {
    id: n,
    ...(i ? {
      canonicalName: i
    } : {}),
    ...(r ? {
      displayName: r
    } : {})
  };
}
function z2f(t) {
  const e = t.selectedPrivateWorker;
  return e === void 0 ? {} : {
    selectedPrivateWorkerId: e.id,
    ...(e.canonicalName ? {
      selectedPrivateWorkerCanonicalName: e.canonicalName
    } : {}),
    ...(e.displayName ? {
      selectedPrivateWorkerDisplayName: e.displayName
    } : {})
  };
}