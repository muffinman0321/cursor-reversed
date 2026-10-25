var EOh,
  jMo,
  VMo,
  IOh,
  qMo = W({
    "composerClientTtftTimings.js"() {
      "use strict";

      I(), Jt(), ro(), gn(), we(), EOh = 6e4, jMo = {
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
      }, VMo = -2e4, IOh = 5e3;
    }
  });
function eR_(e, t, n) {
  return e ?? {
    breakdown: t,
    attempt: n
  };
}
function tR_(e) {
  if (e.validationFailure !== void 0) return e.validationFailure;
  if (e.providerTtftMs === void 0) return "missingProviderTtft";
  if (e.preNetworkMs === void 0) return "missingPreNetwork";
}
function nR_(e) {
  if (e.clock === "server") return Czd(e) ? void 0 : "invalidServerTimings";
  const t = ayo(e);
  return t === void 0 || Tzd(t) ? void 0 : "invalidLocalLoopTimings";
}
function iR_(e) {
  const {
      ttftMs: t,
      preNetworkMs: n,
      captured: {
        breakdown: i,
        attempt: r
      }
    } = e,
    s = {
      ...e.tags,
      breakdownVersion: AOh,
      clock: i.clock,
      ...(r > 0 ? {
        retried: "true"
      } : void 0)
    },
    o = tR_({
      validationFailure: nR_(i),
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
    const p = ayo(i);
    if (p === void 0) return [];
    const g = HWv({
        ttftMs: t,
        preNetworkMs: n,
        breakdown: p
      }),
      f = Ezd({
        ttftMs: t,
        preNetworkMs: n,
        breakdown: p
      }),
      v = {
        ...s,
        ...(f.residualClamped ? {
          residualClamped: "true"
        } : void 0)
      };
    return [...mir("composer.submitChat.localLoopTtftLegMs", "leg", {
      client: g.clientMs,
      residual: g.residualMs,
      loop_setup: g.loopSetupMs,
      loop_prep: g.loopPrepMs,
      model_call: g.modelCallMs
    }, v), ...mir("composer.submitChat.ttftSegmentMs", "segment", {
      client: f.clientMs,
      residual: f.residualMs,
      server: f.serverMs,
      inference: f.inferenceMs
    }, v)];
  }
  const a = Izd({
    ttftMs: t,
    preNetworkMs: n,
    breakdown: i
  });
  if (a === void 0) return [];
  const c = i.slowPoolWaitMs >= xOh,
    l = {
      ...s,
      ...(a.residualClamped ? {
        residualClamped: "true"
      } : void 0),
      ...(c ? {
        slowPool: "true"
      } : void 0)
    },
    u = mir("composer.submitChat.ttftSegmentMs", "segment", {
      client: a.clientMs,
      residual: a.residualMs,
      server: a.serverMs,
      inference: a.inferenceMs
    }, l),
    h = e.firstOutputReceivedMs === void 0 ? void 0 : QA_({
      ttftMs: t,
      preNetworkMs: n,
      firstOutputReceivedMs: e.firstOutputReceivedMs,
      serverFirstTokenMs: i.serverFirstTokenMs,
      serverWaitForFirstEventMs: i.waitForFirstEventMs
    });
  return h !== void 0 && u.push(...mir("composer.submitChat.residualPartMs", "part", h, l)), u;
}
function mir(e, t, n, i) {
  return Object.entries(n).map(([r, s]) => ({
    kind: "distribution",
    stat: e,
    value: s,
    tags: {
      [t]: r,
      ...i
    }
  }));
}
var xOh,
  AOh,
  rR_ = W({
    "composerTtftBreakdown.js"() {
      "use strict";

      I(), iH(), Il(), qMo(), xOh = 1e3, AOh = "v1";
    }
  });
function sR_(e, t) {
  if (t.scheme === "file") return async n => {
    await e.createFolder(t);
    const i = Ae.joinPath(t, `${zn()}.txt`);
    return await e.createFile(i, Ai.fromString(n), {
      overwrite: !1
    }), i.fsPath;
  };
}
var oR_ = W({
    "hookSpillFs.js"() {
      "use strict";

      I(), Fo(), Qt(), eo();
    }
  }),
  gir,
  zMo = W({
    "extensionHostExitAlertServiceTypes.js"() {
      "use strict";

      I(), nt(), gir = Zu("extensionHostExitAlertService");
    }
  });
function ROh(e) {
  if (!(!e || typeof e != "string")) {
    if (e.includes(",")) {
      const t = e.split(",").map(n => n.trim()).filter(n => n.length > 0)[0];
      return t && t.length > 0 ? t : void 0;
    }
    return e;
  }
}
var MOh = W({
  "modelNameUtils.js"() {
    "use strict";

    I();
  }
});
function aR_(e, t, n) {
  const i = e.getAgent(t);
  if (i !== void 0) try {
    return n(i);
  } finally {
    i.dispose();
  }
}
function S6n(e, t, n) {
  const i = e.getAgent(t);
  if (i !== void 0) try {
    return Promise.resolve(n(i)).finally(() => {
      i.dispose();
    });
  } catch (r) {
    throw i.dispose(), r;
  }
}
async function cR_(e, t, n) {
  const i = e.getAgent(t) ?? (await e.loadAgent(t));
  try {
    return await n(i);
  } finally {
    i.dispose();
  }
}
function lR_(e, t, n) {
  return aR_(e, t, i => n(i.composerDataHandle));
}
var k6n = W({
  "agentReferenceLifetime.js"() {
    "use strict";

    I();
  }
});
function KMo(e) {
  return e.composer === void 0 || !hOh(e.composer) ? "ineligible" : "enabled";
}
var DOh = W({
  "composerSendMessageCapability.js"() {
    "use strict";

    I(), uir();
  }
});
function POh(e) {
  return e === "active" ? "sentMessage" : "markdown";
}
function uR_(e) {
  const t = e.getRootComposerId(e.transcriptAgentId),
    n = e.getAgentHeader(t);
  return n !== void 0 && Kte(n) ? t : e.transcriptAgentId;
}
function dR_(e) {
  return async (t, n) => {
    const i = e.getTranscriptAgentReference();
    if (i === void 0) return;
    const r = uR_({
      transcriptAgentId: i.header.id,
      getRootComposerId: e.getRootComposerId,
      getAgentHeader: s => e.agentRepository.getAgentHeader(s)
    });
    await cR_(e.agentRepository, r, s => s.submitMessage(t, {
      simulatedMsgReason: Jp.MARKDOWN_PROMPT_BUTTON,
      simulatedMessageMetadata: {
        title: n
      }
    }));
  };
}
function hR_(e, t) {
  return t && e.some(n => n.grouping?.simulatedMsgReason === Jp.PROJECT_KICKOFF && v6n(BNe(n)));
}
function LOh(e) {
  return new Set(e.filter(t => t.grouping?.hasSentMessage === !0).map(t => t.bubbleId));
}
function pR_(e, t) {
  if (t) for (let n = e.length - 1; n >= 0; n -= 1) {
    const i = e[n];
    if (i !== void 0) {
      if (i.grouping?.hasSentMessage === !0) return i.bubbleId;
      if (YMo(i)) return;
    }
  }
}
function YMo(e) {
  if (e.type !== kr.HUMAN) return !1;
  const t = BNe(e);
  return _Te(t) ? !1 : !(e.grouping?.isSimulatedMsg === !0 && e.grouping?.isRenderable === !1 || v6n(t));
}
function mR_(e) {
  return KMo({
    composer: e
  }) === "enabled";
}
function NOh(e, t) {
  return t === !0 || mR_(e);
}
function OOh(e) {
  const n = KMo({
    composer: e.composer
  }) === "enabled" ? "active" : "off";
  return {
    normalizationMode: n,
    useProjectWorkGrouping: n === "active"
  };
}
var Dit = W({
  "composerSendMessageTranscript.js"() {
    "use strict";

    I(), Md(), Nu(), h9(), Jhe(), k6n(), DOh(), kFn();
  }
});
function gR_(e, t) {
  return fR_(e, t)?.runId;
}
function FOh(e, t) {
  const n = e.grouping;
  if (n?.toolDisplayComputed === !0 && n.toolFormerTool !== void 0 && n.toolFormerTool !== ct.TASK_V2) return;
  const i = e.bubbleId,
    r = t(i)?.toolFormerData;
  if (r === void 0) return n?.toolFormerTool !== ct.TASK_V2 || n.toolFormerStatus !== "loading" && !mNe(n.taskStatus) ? void 0 : {
    kind: "unloaded-active",
    runId: n.toolCallId ?? i,
    parentTaskToolCallId: n.toolCallId
  };
  if (r.tool === ct.TASK_V2) return {
    kind: "loaded",
    bubbleData: r
  };
}
function fR_(e, t) {
  const n = FOh(e, t.getBubble);
  if (n === void 0) return;
  if (n.kind === "unloaded-active") return {
    runId: n.runId,
    parentTaskToolCallId: n.parentTaskToolCallId,
    taskComposerHandle: void 0
  };
  const i = n.bubbleData,
    r = gNe(t.parentConversationState, i),
    s = r !== void 0,
    o = r ? t.getTaskComposerHandle(r) : void 0;
  if ($b_({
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
function vR_(e) {
  let t = -1;
  for (let i = e.headers.length - 1; i >= 0; i--) {
    const r = e.headers[i];
    if (r !== void 0 && YMo(r) && r.grouping?.isSteer !== !0) {
      t = i;
      break;
    }
  }
  const n = new Set();
  for (let i = Math.max(0, t + 1); i < e.headers.length; i++) {
    const r = gR_(e.headers[i], e);
    r !== void 0 && n.add(r);
  }
  return n.size;
}
function _R_(e, t) {
  if (!t.checkFeatureGate("long_running_jobs", {
    disableExposureLog: !1
  }) || !e || e.isNAL !== !0) return !1;
  const n = e.unifiedMode ?? "agent";
  return !(n === "chat" || n === "triage");
}
function bR_(e) {
  if (e.hasBlockingPendingActions || e.isBlockingUserDecision || !_R_(e.composer, e.experimentService) || e.composer?.status === "generating" || !!e.composer?.chatGenerationUUID || !!e.composer?.conversationActionManager) return !1;
  const n = e.backgroundWorkService.hasPendingCompletions(e.composerId);
  return e.backgroundWorkService.getComposerBackgroundWork(e.composerId).length > 0 || n;
}
function yR_(e, t) {
  return e.getComposerBackgroundWork(t).some(n => n.kind === "subagent");
}
var fir = W({
  "composerBackgroundResumeUi.js"() {
    "use strict";

    I(), ti(), uu(), s1t(), Dit(), W7e();
  }
});
function BOh(e) {
  return wR_?.(e);
}
function UOh(e) {
  const t = e?.selectedSubComposerId?.trim();
  if (!(!t || t === e?.composerId)) return t;
}
function $Oh(e) {
  const {
    parentAgentId: t,
    panesActiveConversationId: n,
    inPlaceSelectedSubagentId: i
  } = e;
  return n !== void 0 ? n === t ? void 0 : n : i;
}
function SR_(e) {
  const {
    composerId: t,
    activeGlassAgentId: n,
    getComposerData: i
  } = e;
  if (n === void 0) return !1;
  const r = $Oh({
    parentAgentId: n,
    panesActiveConversationId: BOh(n),
    inPlaceSelectedSubagentId: UOh(i(n))
  });
  return r === void 0 ? n === t : r === t;
}
function kR_(e, t) {
  if (e !== void 0) return $Oh({
    parentAgentId: e,
    panesActiveConversationId: BOh(e),
    inPlaceSelectedSubagentId: UOh(t(e))
  }) ?? e;
}
var wR_,
  HOh = W({
    "glassDisplayedConversation.js"() {
      "use strict";

      I();
    }
  });
function tKt(e) {
  return e?.subagentInfo !== void 0 && e.isBestOfNSubcomposer !== !0;
}
function CR_(e, t) {
  if (tKt(t)) {
    const n = t?.subagentInfo?.parentComposerId?.trim();
    if (n) return n;
  }
  return e;
}
function TR_(e) {
  if (!e.hostHasFocus) return !1;
  const t = e.selectedComposerId;
  return t ? t === e.composerId ? !0 : tKt(e.composer) ? t === e.composer?.subagentInfo?.parentComposerId?.trim() : !1 : !1;
}
var w6n = W({
  "pendingActionNotificationRouting.js"() {
    "use strict";

    I();
  }
});
function WOh(e) {
  const {
      composerHandle: t,
      composer: n,
      composerDataService: i
    } = e,
    r = t.composerId;
  if (n.status !== "completed") return "turn-not-completed";
  if (tKt(n)) return "subagent-turn";
  if (i.allComposersData.allComposers.find(o => o.composerId === r)?.isArchived === !0) return "composer-archived";
  if ((n.queueItems?.length ?? 0) > 0) return "queued-messages";
  if (aOh({
    composerDataHandle: t,
    composerDataService: i
  })) return "foreground-tools-running";
  if (yR_(e.backgroundWorkService, r)) return "background-subagents-running";
  if (e.composerAgentService.willContinueGoalAfterTurn(r)) return "goal-continuing";
}
function vir(e) {
  const {
      composerHandle: t,
      composerDataService: n
    } = e,
    i = t.composerId;
  (e.isGlass ? SR_({
    composerId: i,
    activeGlassAgentId: e.glassActiveAgentService.getActiveAgentId(),
    getComposerData: s => n.getComposerDataIfLoaded(s)
  }) : e.composerViewsService.isShowing(i) && i === n.selectedComposerId) || n.updateComposerDataSetStore(t, s => {
    s("hasUnreadMessages", !0);
  });
}
var _ir = W({
  "turnCompletionAnnouncement.js"() {
    "use strict";

    I(), fir(), lir(), HOh(), w6n();
  }
});
function GOh(e) {
  if (!(e.originatingRequestId === void 0 || e.currentRequestId === void 0)) return e.originatingRequestId === e.currentRequestId;
}
function ER_(e) {
  return GOh(e) !== !1;
}
function IR_(e) {
  return e.currentRequestId !== void 0 && e.currentRequestId !== e.callbackGenerationId;
}
function xR_(e) {
  return e === void 0 ? !1 : e.errorCode === uo.RESOURCE_EXHAUSTED || e.connectCode === ps.ResourceExhausted;
}
function AR_(e) {
  return e.isReconnectingForCurrentRequest && !e.killSwitchEnabled && xR_(e.trigger);
}
function RR_(e) {
  const {
      flavor: t,
      composerId: n,
      composerDataService: i
    } = e,
    r = i.getComposerDataIfLoaded(n),
    s = r?.latestChatGenerationUUID ?? r?.chatGenerationUUID,
    o = r?.connectionState,
    a = r?.reconnectTrigger,
    c = a?.originatingRequestId,
    l = GOh({
      originatingRequestId: c,
      currentRequestId: s
    });
  Jm(new Error(`Composer reconnecting: ${t}`), {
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
        reconnect_origin_is_current: l
      },
      extra: {
        requestId: s,
        connectionState: o,
        reconnectOriginatingRequestId: c,
        reconnectAttemptRequestId: a?.attemptRequestId,
        reconnectErrorCode: a?.errorCode,
        reconnectCountAsServerError: a?.countAsServerError
      }
    }
  });
}
function MR_(e) {
  return e <= jOh ? String(e) : "17+";
}
function DR_(e, t, n = {}) {
  const i = {};
  if (!e) return i;
  e.errorClass !== void 0 && (i.triggerErrorClass = e.errorClass), e.connectCodeName !== void 0 && (i.connectCodeName = e.connectCodeName), e.countAsTransportError !== void 0 && (i.countAsTransport = e.countAsTransportError ? "true" : "false"), e.countAsServerError !== void 0 && (i.countAsServerError = e.countAsServerError ? "true" : "false"), e.stallAborted !== void 0 && (i.stallAborted = e.stallAborted ? "true" : "false"), e.transportFailureKind !== void 0 && (i.transportFailureKind = e.transportFailureKind);
  const r = e.transportMode ?? n.latestTransportMode;
  return r !== void 0 && (i.transportMode = r), e.originatingRequestId !== void 0 && (i.originIsCurrent = e.originatingRequestId === t ? "true" : "false"), i;
}
var jOh,
  VOh = W({
    "reconnectingObservability.js"() {
      "use strict";

      I(), fm(), Su(), Lk(), jOh = 16;
    }
  });
function PR_(e) {
  if (e instanceof ECt) return e.turnErrorInfo;
  if (e instanceof Error && e.message === XMo) return {
    errorType: "retriable",
    errorCode: "connect_transport_provider_missing",
    errorText: XMo
  };
}
var XMo,
  LR_ = W({
    "agentTurnErrorClassification.js"() {
      "use strict";

      I(), Il(), XMo = "No Connect transport provider registered.";
    }
  });
function qOh(e, t) {
  return e.isCursorAgentHostEnabled() ? t.checkFeatureGate("agent_host_local_loop", {
    disableExposureLog: !0
  }) ? "agent_host_local_loop" : "agent_host" : "legacy";
}
function NR_(e) {
  switch (Ial(e.runtime)) {
    case "managed-local":
      return "agent_host_local_loop";
    case "connect":
      return "agent_host";
    case void 0:
      return;
  }
}
function OR_(e) {
  return e === "agent_host_local_loop" ? "local_loop" : "oal";
}
var zOh = W({
  "agentRuntimeMetricTag.js"() {
    "use strict";

    I(), Sc();
  }
});
async function C6n(e) {
  const t = performance.now(),
    n = Date.now();
  let i;
  try {
    return await e.operation();
  } catch (r) {
    throw i = r instanceof Error ? r : new Error(String(r)), r;
  } finally {
    const r = performance.now() - t;
    r > e.thresholdMs && eYe({
      parentSpanContext: e.traceParent,
      name: e.name,
      startTimeMs: n,
      endTimeMs: n + r,
      attributes: {
        durationMs: r,
        slowThresholdMs: e.thresholdMs
      },
      error: i
    });
  }
}
var ZMo = W({
  "composerSlowSpanUtils.js"() {
    "use strict";

    I(), fv();
  }
});
function T6n(e) {
  const t = e?.trim();
  if (!(!t || t === "HEAD" || t === "main" || t === "master")) return t;
}
function FR_(e) {
  return !(e.createdFromBackgroundAgent?.bcId || e.isBestOfNSubcomposer || e.subagentInfo?.parentComposerId);
}
function BR_(e) {
  const t = new Set(),
    n = [],
    i = r => {
      const s = r?.trim();
      !s || t.has(s) || (t.add(s), n.push(s));
    };
  i(e.composer.gitWorktree?.worktreePath);
  for (const r of e.composer.trackedGitRepos ?? []) i(r.repoPath);
  if (n.length === 0) for (const r of e.workspaceRoots) i(r);
  return n;
}
function bir(e) {
  const t = e?.trim();
  if (!t) return;
  const n = QVv(t);
  if (n) return {
    prUrl: t,
    prNumber: n.prNumber,
    codeForge: "origin"
  };
  const i = Ozi(t);
  if (i) return {
    prUrl: t,
    prNumber: i.prNumber,
    codeForge: "github"
  };
}
async function UR_(e) {
  const {
      branchMetadataService: t,
      repoUrl: n,
      branchName: i
    } = e,
    r = bir(t.peekBranch(n, i));
  if (r) return r.prUrl;
  const s = t.resolveBranch(n, i, {
      forceRefresh: !0
    }),
    o = a => bir(a)?.prUrl;
  return await new Promise(a => {
    let c = !1,
      l;
    const u = f => {
        c || (c = !0, rn.clearTimeout(g), l !== void 0 && rn.clearTimeout(l), p.dispose(), a(f));
      },
      h = f => {
        if (c) return;
        if (!Ob.isResolved(f)) {
          l !== void 0 && (rn.clearTimeout(l), l = void 0);
          return;
        }
        const v = o(f.value);
        if (v) {
          u(v);
          return;
        }
        l === void 0 && (l = rn.setTimeout(() => u(void 0), ZOh));
      },
      p = s.onChange(h),
      g = rn.setTimeout(() => u(void 0), XOh);
    h(s.value);
  });
}
async function $R_(e) {
  try {
    const {
        cwd: t,
        composer: n,
        gitContextService: i
      } = e,
      r = n.gitWorktree?.worktreePath?.trim(),
      s = n.gitWorktree?.branchName,
      o = n.trackedGitRepos?.find(h => h.repoPath?.trim() === t)?.branches?.[0]?.branchName,
      [a, c] = await Promise.all([i.getCurrentBranch({
        cwd: t
      }).catch(() => {}), i.getGitUpstreamURL(t).catch(() => {})]),
      l = T6n(a) ?? (r && t === r ? T6n(s) : void 0) ?? T6n(o);
    if (!l) return;
    const u = c ? a0(c) : void 0;
    return u ? {
      repoUrl: u,
      branchName: l
    } : void 0;
  } catch {
    return;
  }
}
async function HR_(e) {
  try {
    const {
      composerId: t,
      composer: n
    } = e;
    if (!t || !FR_(n)) return;
    const i = (s, o) => {
        const a = `${t}\0${s.prUrl}`;
        QMo.has(a) || e.analyticsService.gitTelemetryAllowedInAnalytics() && (QMo.add(a), e.analyticsService.trackEvent("glass.scm.pr_opened", {
          pr_url: s.prUrl,
          pr_number: s.prNumber,
          branch: o,
          code_forge: s.codeForge,
          conversationId: t
        }));
      },
      r = (await Promise.all(BR_(e).map(s => $R_({
        cwd: s,
        composer: n,
        gitContextService: e.gitContextService
      })))).filter(s => s !== void 0);
    if (r.length === 0) {
      const s = bir(n.prUrl),
        o = T6n(n.gitWorktree?.branchName) ?? T6n(n.trackedGitRepos?.[0]?.branches?.[0]?.branchName);
      s && o && i(s, o);
      return;
    }
    await Promise.all(r.map(async s => {
      const o = await UR_({
          branchMetadataService: e.branchMetadataService,
          repoUrl: s.repoUrl,
          branchName: s.branchName
        }),
        a = bir(o);
      a && i(a, s.branchName);
    }));
  } catch {}
}
var QMo,
  KOh,
  YOh,
  XOh,
  ZOh,
  WR_ = W({
    "composerLocalAgentPrAttribution.js"() {
      "use strict";

      I(), Q8e(), ro(), L1(), N2(), QMo = new Set(), KOh = 8e3, YOh = 2e3, XOh = KOh, ZOh = YOh;
    }
  });
function QOh(e) {
  return e !== Rc.LOCAL && e !== Rc.AS_SUBAGENT_FROM_LOCAL && e !== Rc.AS_SUBAGENT_FROM_CLOUD && e !== Rc.CLOUD_META_AGENT && e !== Rc.MAIN_BOT;
}
function GR_(e) {
  return (e.source === Rc.SAND_CODING_SUBAGENT || e.source === Rc.GROK_BOT || (e.owningServiceAccount?.trim().length ?? 0) === 0) && QOh(e.source);
}
var jR_ = W({
  "trayCloudVisibility.js"() {
    "use strict";

    I(), Rp();
  }
});
function FC(e) {
  const t = e?.trim();
  if (!(!t || t === "HEAD")) return t;
}
function VR_(e, t) {
  return FC(xmo({
    trackedGitRepos: e?.trackedGitRepos,
    repoPath: IXd(e?.workspaceIdentifier)
  })?.branchName) ?? FC(t);
}
function JOh(e, t) {
  return VR_(e, t);
}
var E6n = W({
  "agentBranchAffinity.js"() {
    "use strict";

    I(), If();
  }
});
function JMo(e) {
  const t = e.sideChatInfo?.parentBcId;
  return t ? {
    kind: "guest",
    hostAgentId: t
  } : e.cloudSubagentParent?.parentToolCallId ? {
    kind: "unknown"
  } : {
    kind: "owner"
  };
}
function gB(e) {
  return qhe({
    orderedRepoUrls: e
  }).map(t => t.identity);
}
function Z1t(e) {
  return qhe({
    orderedRepoUrls: e
  }).map(t => t.transportUrl);
}
function eFh({
  currentTransportUrl: e,
  candidateTransportUrl: t
}) {
  return Sc_({
    currentTransportUrl: e,
    candidateTransportUrl: t
  });
}
function tFh(e) {
  const t = e.composerRepoUrls && e.composerRepoUrls.length > 0 ? e.composerRepoUrls : e.composerRepoUrl ? [e.composerRepoUrl] : [],
    n = e.fallbackTransportRepoUrls && e.fallbackTransportRepoUrls.length > 0 ? e.fallbackTransportRepoUrls : e.fallbackRepoUrls && e.fallbackRepoUrls.length > 0 ? e.fallbackRepoUrls : e.fallbackRepoUrl ? [e.fallbackRepoUrl] : [],
    i = qhe({
      orderedRepoUrls: t
    }),
    r = qhe({
      orderedRepoUrls: n
    });
  let s;
  r.length > i.length ? s = r : i.length > r.length ? s = i : e.fallbackTransportRepoUrls?.length ? s = r : i.length > 0 ? s = i : s = r;
  const o = new Map();
  for (const l of r) o.set(l.comparisonKey, l.transportUrl);
  const a = s.map(l => {
      const u = o.get(l.comparisonKey);
      return u === void 0 ? l : {
        ...l,
        transportUrl: eFh({
          currentTransportUrl: l.transportUrl,
          candidateTransportUrl: u
        })
      };
    }),
    c = qhe({
      orderedRepoUrls: a.map(l => l.transportUrl),
      preferredTransportUrls: [...(e.composerRepoUrls ?? []), ...(e.composerRepoUrl ? [e.composerRepoUrl] : [])]
    });
  return {
    repoUrls: c.map(l => l.identity),
    transportRepoUrls: c.map(l => l.transportUrl)
  };
}
function qR_(e, t) {
  if (!t) return e;
  const n = gB(e.repoUrls ?? (e.repoUrl ? [e.repoUrl] : [])),
    i = gB(t.repoUrls ?? (t.repoUrl ? [t.repoUrl] : [])),
    r = new Set(n.map(BM)),
    s = new Set(i.map(BM)),
    o = r.size > 0 && s.size > r.size && [...r].every(f => s.has(f)),
    a = mT(e.status) && o && t.transportRepoUrls !== void 0 && t.transportRepoUrls.length > 0,
    c = e.transportRepoUrls,
    l = t.transportRepoUrls;
  if (!c || c.length === 0) return a && l ? {
    ...e,
    repoUrls: i,
    transportRepoUrls: [...l]
  } : e;
  if (!l || l.length === 0) return e;
  const u = new Map();
  for (const f of c) {
    const v = BM(f);
    v.length > 0 && !u.has(v) && u.set(v, f);
  }
  const h = new Map();
  for (const f of l) {
    const v = BM(f);
    v.length > 0 && !h.has(v) && h.set(v, f);
  }
  const g = (a ? l : c).map(f => {
    const v = BM(f),
      b = u.get(v);
    if (b === void 0) return f;
    const y = h.get(v);
    return y === void 0 ? b : eFh({
      currentTransportUrl: b,
      candidateTransportUrl: y
    });
  });
  return a ? {
    ...e,
    repoUrls: i,
    transportRepoUrls: g
  } : {
    ...e,
    transportRepoUrls: g
  };
}
function yir(e) {
  return e.replace(/\/+$/, "") || e;
}
function eDo(e) {
  return `${yir(e.workspaceRootPath)}/repos/${e.repoName}`;
}
function zR_(e) {
  const {
      source: t
    } = e,
    n = o => ({
      apply: !1,
      liveChangeToRecord: o
    }),
    i = FC(e.activeBranchName);
  if (!i) return n(void 0);
  if (e.repoUrls.length > 1) {
    if (t.kind === "checkpoint") return n(void 0);
    const o = yir(e.workspaceRootPath),
      a = yir(t.repoPath),
      c = eDo({
        workspaceRootPath: o,
        repoName: rll(e.repoUrls)(e.repoUrls[0])
      });
    if (!(a === o || a.toLowerCase() === c.toLowerCase())) return n(void 0);
  }
  const r = t.kind === "live_update" ? {
    offsetKey: t.offsetKey
  } : void 0;
  if (t.kind === "checkpoint") {
    const o = e.lastLiveChange;
    if (!(o === void 0 || o.offsetKey !== void 0 && t.stateCursor !== void 0 && MZ(t.stateCursor, o.offsetKey) >= 0)) return n(void 0);
  }
  const s = e.trackedGitRepos?.find(o => o.repoPath === e.workspaceRootPath)?.branches[0]?.branchName;
  return s === i ? n(r) : {
    apply: !0,
    branchName: i,
    previousBranchName: s,
    liveChangeToRecord: r
  };
}
function nFh(e) {
  switch (e) {
    case "environment":
      return Ejt.ENVIRONMENT;
    case "repos":
      return Ejt.REPOS;
    case "existingAgent":
      return Ejt.EXISTING_AGENT;
    default:
      return;
  }
}
function KR_(e) {
  return nFh(e) ?? Ejt.EXISTING_AGENT;
}
function YR_(e) {
  return `env|${e}`;
}
function XR_({
  environment: e,
  explicitOwnerFilter: t,
  dashboardUserId: n
}) {
  if (t !== void 0) return t;
  const i = e.environment.selectedPrivateWorkerId?.trim();
  if (!(i === void 0 || i.length === 0 || n === void 0 || n <= 0)) return {
    ownerCursorUserId: n
  };
}
function iFh(e) {
  const t = qhe({
    orderedRepoUrls: e
  });
  if (!(t.length <= 1)) return new dZ({
    repos: t.map(n => ({
      repoUrl: n.transportUrl,
      scmRepoNodeId: ""
    }))
  });
}
function rFh(e) {
  return (e?.repos.length ?? 0) > 1;
}
function ZR_(e) {
  const t = qhe({
    orderedRepoUrls: e
  });
  if (t.length !== 0) return new dZ({
    repos: t.map(n => ({
      repoUrl: n.transportUrl,
      scmRepoNodeId: ""
    }))
  });
}
function sFh(e, t, n) {
  const i = BM(t),
    r = e.repoPath.trim();
  return e.repoUrl !== void 0 ? BM(e.repoUrl) === i : n && r === m6n || BM(r) === i;
}
function oFh(e, t, n, i) {
  if (!e || e.length === 0) return;
  const r = e.find(s => sFh(s, t, n));
  return FC(r ? i(r) : void 0);
}
function tDo(e, t, n) {
  return oFh(e, t, n, i => i.branchName);
}
function QR_(e, t, n) {
  return oFh(e, t, n, i => i.defaultBranch);
}
function aFh(e) {
  const t = tDo(e.branchesByRepo, e.repoUrl, !0);
  if (t) return t;
  if (!rFh(e.repoConfig)) return FC(e.fallbackBranch);
}
function cFh(e, t) {
  if (!e || !t || t.length === 0) return [];
  const n = [];
  return e.repos.forEach((i, r) => {
    const s = tDo(t, i.repoUrl, r === 0);
    s && n.push(new Djt({
      repoUrl: i.repoUrl,
      ref: s
    }));
  }), n;
}
function lFh(e) {
  const t = e.repoConfig?.repos ?? [],
    n = [];
  return t.forEach((i, r) => {
    const s = r === 0,
      o = tDo(e.branchesByRepo, i.repoUrl, s) ?? (s ? FC(e.fallbackBranch) : void 0);
    o && n.push(new Djt({
      repoUrl: i.repoUrl,
      ref: o
    }));
  }), n;
}
function JR_(e, t, n) {
  let i = !1;
  return e.map(s => !i && sFh(s, t, !0) ? (i = !0, {
    ...s,
    branchName: n
  }) : s);
}
function eM_(e) {
  return e.sharedProjectRootId !== void 0 && e.sharedProjectRootId !== e.bcId && !e.isOwnedByDifferentTeamMember;
}
function tM_(e) {
  const t = e.environmentName?.trim();
  return t || (gB(e.repoUrls ?? (e.repoUrl ? [e.repoUrl] : [])).length > 1 ? "Untitled" : e.name?.trim() || "Untitled");
}
function nM_(e, t) {
  const n = e?.trim();
  if (!n) return !1;
  const i = a0(n).toLowerCase(),
    r = i.includes("/") ? i.replace(/^github\.com\//, "") : void 0;
  return !r || !/^[^/]+\/[^/]+$/.test(r) ? !1 : !t || t.length === 0 ? !0 : t.some(s => {
    const o = a0(s).toLowerCase(),
      a = o.replace(/^github\.com\//, "");
    return o === i || a === r || o.endsWith(`/${r}`);
  });
}
function nDo(e) {
  const t = n => {
    const i = typeof n == "string" && n.trim() || void 0;
    if (!(!i || nM_(i, e.repoUrls))) return i;
  };
  return t(e.incoming) ?? t(e.fallback);
}
function I6n(e) {
  const t = n => {
    const i = typeof n == "string" && n.trim() || void 0;
    if (!(!i || /^\d+$/.test(i))) return i;
  };
  return t(e.incoming) ?? t(e.fallback);
}
function uFh(e, t) {
  const n = e?.appearance;
  return n === void 0 || n.icon.length === 0 || n.colorId.length === 0 ? t : {
    icon: n.icon,
    colorId: n.colorId
  };
}
function iDo(e) {
  return e === void 0 || e === _d.UNSPECIFIED ? void 0 : e;
}
function iM_(e, t) {
  const {
      fallbackCloudTargetKey: n,
      fallbackUsePrivateWorker: i,
      fallbackExternalSourceMetadata: r,
      fallbackPoolName: s,
      fallbackSelectedPrivateWorker: o,
      fallbackEnvironmentName: a,
      fallbackEnvironmentPublicId: c,
      fallbackEnvironmentRepoConfig: l
    } = t ?? {},
    u = e.repoUrl ? a0(e.repoUrl) : void 0,
    h = e.repoUrls ?? [],
    p = qhe({
      orderedRepoUrls: h,
      preferredTransportUrls: e.repoUrl ? [e.repoUrl] : []
    }),
    g = p.length > 0 ? p : qhe({
      orderedRepoUrls: e.repoUrl ? [e.repoUrl] : []
    }),
    f = g.map(M => M.identity),
    v = g.map(M => M.transportUrl),
    b = rDo(e.workspaceBinding),
    y = e.cloudSubagentParent?.parentAgentId?.trim() ? e.cloudSubagentParent : void 0,
    w = e.sideChatInfo?.parentBcId?.trim(),
    E = w ? {
      parentBcId: w,
      seedTurnCount: e.sideChatInfo?.seedTurnCount ?? 0
    } : void 0,
    x = e.managerAgentId?.trim() || void 0,
    A = e.usePrivateWorker ?? i;
  return {
    bcId: e.bcId,
    createdAt: e.createdAtMs ?? 0,
    updatedAt: e.lastMessageActivityAtMs ?? e.updatedAtMs,
    lastMessageActivityAtMs: e.lastMessageActivityAtMs,
    rowUpdatedAtMs: e.updatedAtMs,
    workspaceRootPath: e.workspaceRootPath,
    name: e.name || void 0,
    branchName: e.branchName || void 0,
    latestCommitSha: k0e(e.latestCommitSha),
    repoUrl: u,
    repoUrls: f.length > 0 ? f : void 0,
    transportRepoUrls: v.length > 0 ? v : void 0,
    environmentName: nDo({
      incoming: e.environmentName,
      fallback: a,
      repoUrls: f
    }),
    environmentPublicId: I6n({
      incoming: e.environmentPublicId,
      fallback: c
    }),
    ...(l !== void 0 ? {
      environmentRepoConfig: l
    } : {}),
    cloudTargetKey: ogh({
      fallbackCloudTargetKey: n,
      repoUrls: f
    }),
    status: e.status,
    workflowStatus: iDo(e.workflowStatus),
    isUnread: e.isUnread,
    lastReadAtMs: e.lastReadAtMs === void 0 ? void 0 : Number(e.lastReadAtMs),
    hasPendingInteraction: e.hasPendingInteraction,
    isArchived: e.isArchived ?? !1,
    hasStartedVm: e.hasStartedVm ?? !1,
    isOwnedByDifferentTeamMember: e.isOwnedByDifferentTeamMember ?? !1,
    modelDetails: e.modelDetails,
    isKilled: e.isKilled,
    source: e.source,
    startedAsNewProject: e.startedAsNewProject === !0 ? !0 : void 0,
    publishButtonHidden: e.publishButtonHidden,
    publishButtonReconnect: e.publishButtonReconnect === !0 ? !0 : void 0,
    initiatedEnvSetup: e.initiatedEnvSetup === !0 ? !0 : void 0,
    promptGroupId: e.promptGroupId || void 0,
    githubIssueId: e.githubIssueId || void 0,
    linearIssueId: e.linearIssueId || void 0,
    prUrl: e.prUrl || void 0,
    externalSourceMetadata: e.externalSourceMetadata ?? r?.externalSourceMetadata,
    projectMetadata: e.projectMetadata,
    isProject: e.projectMetadata !== void 0 ? !0 : r?.isProject,
    projectAppearance: uFh(e.projectMetadata, r?.projectAppearance),
    sharedProjectRootId: e.sharedProjectRootBcId || void 0,
    readOnlyForViewer: e.readOnlyForViewer || void 0,
    isPrMerged: e.isPrMerged || void 0,
    prStatus: e.prStatus ?? void 0,
    usePrivateWorker: A,
    poolName: A === !0 ? s : void 0,
    selectedPrivateWorker: A === !0 ? o : void 0,
    workspaceBinding: b,
    privateWorkerDisplayName: e.privateWorkerDisplayName?.trim() || void 0,
    privateWorkerId: e.workerId?.trim() || void 0,
    privateWorkspaceIdentifier: b?.privateWorkspaceIdentifier ?? Sir(e.privateWorkspaceIdentifier),
    filesChanged: e.filesChanged ?? void 0,
    linesAdded: e.linesAdded ?? void 0,
    linesRemoved: e.linesRemoved ?? void 0,
    requestedModel: e.requestedModel,
    useExperimentalModelOptOut: e.useExperimentalModelOptOut === !0 ? !0 : void 0,
    managerAgentId: x,
    subagentParentId: y?.parentAgentId?.trim() || E?.parentBcId || x || void 0,
    cloudSubagentParent: y,
    sideChatInfo: E
  };
}
function rDo(e) {
  if (e === void 0) return;
  const t = e.id.trim(),
    n = e.displayName.trim();
  if (!(!t || !n)) return {
    id: t,
    displayName: n,
    privateWorkspaceIdentifier: Sir(e.privateWorkspaceIdentifier)
  };
}
function dFh(e) {
  if (e === void 0) return;
  const t = e.id.trim(),
    n = e.displayName.trim();
  if (!(!t || !n)) return new zqi({
    id: t,
    displayName: n,
    privateWorkspaceIdentifier: oDo(e.privateWorkspaceIdentifier)
  });
}
function sDo({
  usePrivateWorker: e,
  explicitLabels: t,
  repoUrl: n,
  poolName: i,
  selectedMachineName: r,
  includeSharedAssignmentAllowedLabel: s
}) {
  if (e !== !0) return [];
  if (t !== void 0) return t.map(c => new The(c));
  const o = i?.trim(),
    a = n?.trim() ?? "";
  return a.length === 0 && o !== void 0 && o.length > 0 && !r?.trim() ? [new The({
    key: "pool",
    value: o
  })] : MYd({
    repoUrl: a,
    poolName: i,
    selectedMachineName: r,
    includeSharedAssignmentAllowedLabel: s
  });
}
function Sir(e) {
  const t = e?.id.trim(),
    n = e?.uri.trim();
  if (!t || !n) return;
  const i = Ae.parse(n);
  return i.path.endsWith(".code-workspace") ? {
    id: t,
    configPath: i
  } : {
    id: t,
    uri: i
  };
}
function oDo(e) {
  if (hp(e)) return new Utt({
    id: e.id,
    uri: e.uri.toString()
  });
  if (mk(e)) return new Utt({
    id: e.id,
    uri: e.configPath.toString()
  });
}
function rM_(e) {
  const t = new Set(),
    n = [],
    i = r => {
      for (const s of r) t.has(s.bubbleId) || (t.add(s.bubbleId), n.push(s));
    };
  return e.preserveExistingHeaders && e.existingHeaders.length > 0 ? (i(e.existingHeaders), i(e.loadedHeaders), n) : (i(e.loadedHeaders), i(e.prunedOptimisticHeaders), n);
}
function sM_(e, t) {
  const n = {};
  for (const i of Object.keys(t)) {
    const r = t[i];
    e[i] !== r && (n[i] = r);
  }
  return n;
}
function Q1t(e) {
  return QOh(e.source);
}
function aDo(e) {
  return GR_(e);
}
function oM_(e, t) {
  return e.source === Rc.CLOUD_META_AGENT || e.source === Rc.MAIN_BOT ? !1 : t.has(e.bcId) || Q1t(e);
}
function J1t(e) {
  const t = gB(e.repoUrls ?? (e.repoUrl ? [e.repoUrl] : [])),
    n = ogh({
      fallbackCloudTargetKey: e.cloudTargetKey,
      repoUrls: t
    });
  return n === e.cloudTargetKey ? e : {
    ...e,
    cloudTargetKey: n
  };
}
function hFh(e, t, n) {
  return hp(e) && e.uri.scheme === "vscode-remote" && e.uri.authority === `background-composer+${t}` && e.uri.path === (n || XU);
}
function aM_(e, t) {
  const n = e.selectedPrivateWorkerId?.trim();
  if (t !== !0 || !n) return;
  const i = e.selectedPrivateWorkerCanonicalName?.trim(),
    r = e.selectedPrivateWorkerDisplayName?.trim();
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
function pFh(e) {
  const t = e.selectedPrivateWorker;
  return t === void 0 ? {} : {
    selectedPrivateWorkerId: t.id,
    ...(t.canonicalName ? {
      selectedPrivateWorkerCanonicalName: t.canonicalName
    } : {}),
    ...(t.displayName ? {
      selectedPrivateWorkerDisplayName: t.displayName
    } : {})
  };
}