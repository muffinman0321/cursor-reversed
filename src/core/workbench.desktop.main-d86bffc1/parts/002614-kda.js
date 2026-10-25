function kda(e, t, n) {
  if (e) {
    if (e.data.hasPendingPlan === !0) return "Awaiting plan review";
    if (n.toolCallHumanReviewService.isToolformerCurrentlyWaitingForEditReview(e)) {
      const i = n.composerDataService.getToolFormer(e);
      if (i) {
        const r = i.pendingDecisions().userInteractionBubbleIds.find(s => {
          const o = i.getBubbleData(s);
          return o && (o.tool === ct.EDIT_FILE || o.tool === ct.EDIT_FILE_V2);
        });
        if (r) {
          const s = i.getBubbleData(r);
          if (s?.params) {
            const o = s.params,
              a = eCS(o);
            if (a) return a;
          }
        }
      }
      return "Awaiting edit approval";
    }
    if (n.toolCallHumanReviewService.isToolformerCurrentlyWaitingForTerminalReview(e)) {
      const i = n.composerDataService.getToolFormer(e);
      if (i) {
        const r = i.pendingDecisions().userInteractionBubbleIds.find(s => {
          const o = i.getBubbleData(s);
          return o && o.tool === ct.RUN_TERMINAL_COMMAND_V2;
        });
        if (r) {
          const s = i.getBubbleData(r);
          if (s?.params) {
            const o = s.params,
              a = Wum(o, n.serverConfigService);
            if (a) return a;
          }
        }
      }
      return "Awaiting terminal approval";
    }
    if (t) try {
      const i = n.composerDataService.getComposerData(e),
        r = i?.fullConversationHeadersOnly ?? [],
        s = i?.conversationMap,
        o = (() => {
          for (let c = r.length - 1; c >= 0; c--) {
            const l = r[c],
              u = s?.[l.bubbleId];
            if (u?.thinking !== void 0) return Nwh;
            const h = u?.toolFormerData;
            if (h?.tool) {
              if (h.tool === ct.TODO_WRITE || h.tool === ct.TODO_READ) {
                const g = i?.todos || [],
                  f = g.filter(v => v.status === "completed").length;
                if (g.length > 0) return `${f}/${g.length} To-Dos Completed`;
              }
              const p = ZwS(h.tool, h.params, void 0, {
                verbForm: "loading",
                includeVerbWithoutDetails: !1
              });
              if (p !== void 0) return p;
            }
            if (l.type === kr.AI && u?.text) {
              const p = Uzi(u.text, 50);
              if (p !== void 0) return p;
            }
          }
        })();
      if (o !== void 0) return o;
      const a = n.composerDataService.getPendingUserDecisionGroup(e);
      if (a.length > 0) {
        const c = a[0],
          l = n.composerDataService.getToolFormer(e);
        if (c.clientSideTool === ct.RUN_TERMINAL_COMMAND_V2 && l) {
          const u = l.getBubbleDataByToolCallId(c.toolCallId);
          if (u?.params) {
            const h = u.params,
              p = Wum(h, n.serverConfigService);
            if (p) return p;
          }
          return "Awaiting terminal approval";
        }
        if (c.clientSideTool === ct.MCP && l) {
          const u = l.getBubbleDataByToolCallId(c.toolCallId);
          if (u?.params && "tools" in u.params) {
            const p = u.params.tools?.[0]?.name;
            return p ? `Awaiting approval to run ${p}` : "Awaiting MCP tool approval";
          }
          return "Awaiting MCP tool approval";
        }
        return "Awaiting approval";
      }
    } catch {}
  }
}
function tCS(e) {
  const t = xr();
  return He(() => kda(e.composerHandle(), e.isGenerating(), {
    composerDataService: t.composerDataService,
    toolCallHumanReviewService: t.toolCallHumanReviewService,
    serverConfigService: t.serverConfigService
  }));
}
cit(), I();
function wda(e) {
  const t = e?.trim();
  return t && t.length > 0 ? t : void 0;
}
function nCS(e) {
  return wda(e.bubbleDescription) ?? wda(e.liveComposerName) ?? e.loadingTitle;
}
function iCS(e) {
  return wda(e);
}
s1t(), ter(), ner(), ybe(), x4n(), I(), ti(), Rp(), uu(), KKt(), x4n();
function Gum(e) {
  if (!Dsr(e.composerDataService, e.backgroundComposerDataService, e.composerId).isBlocked) return !1;
  const n = e.reactiveHandle;
  let i = n === !1 || n === "until-loaded" ? e.composerDataService.getHandleIfLoaded(e.composerId) : e.composerDataService.getHandleIfLoadedReactive(e.composerId);
  return !i && n === "until-loaded" && (i = e.composerDataService.getHandleIfLoadedReactive(e.composerId)), i ? (vH(i, e.composerDataService)?.getPendingUserDecisionGroup()().length ?? 0) > 0 : !1;
}
var jum = new WeakMap();
function rCS(e) {
  const t = e.handle;
  return t ? (t.data.hasPendingPlan, t.data.fullConversationHeadersOnly.length, e.composerDataService.getLoadedBubbleCount(t), yr(() => {
    const n = vH(t, e.composerDataService),
      i = t.data.fullConversationHeadersOnly;
    let r = jum.get(t);
    r || (r = new Set(), jum.set(t, r));
    for (let s = i.length - 1; s >= 0; s--) {
      const o = i[s]?.bubbleId;
      if (!o || r.has(o)) continue;
      const a = n?.getBubbleData(o) ?? t.data.conversationMap[o]?.toolFormerData;
      if (!a) continue;
      if (a.tool !== ct.CREATE_PLAN) {
        r.add(o);
        continue;
      }
      const c = a.additionalData;
      if (c && "planId" in c && typeof c.planId == "string" && c.planId.trim().length > 0) return !0;
    }
    return !1;
  })) : !1;
}
function sCS(e) {
  const t = I4n(e.handle, {
    composerDataService: e.composerDataService,
    aiServerConfigService: e.aiServerConfigService,
    mcpServers: e.mcpServers
  });
  return {
    hasCreatePlanToolCall: rCS({
      handle: e.handle,
      composerDataService: e.composerDataService
    }),
    pendingApproval: t
  };
}
O0o(), lit(), W7e(), I(), I();
var oCS = "task_card_tips",
  aCS = /\/[A-Za-z0-9][A-Za-z0-9_-]*/g;
function cCS(e, t, n) {
  const i = e.filter(s => !(n.hideInCloudTip === !0 && uCS(s))).map(s => ({
    text: s.text.trim(),
    enabled: s.enabled
  })).filter(s => s.enabled !== !1 && s.text.length > 0);
  if (i.length === 0) return "";
  const r = Math.min(Math.floor(t() * i.length), i.length - 1);
  return i[r].text;
}
function lCS(e, t = Math.random, n = {}) {
  return e !== void 0 ? cCS(e, t, n) : "";
}
function uCS(e) {
  return Vum(e.text).some(t => t.isSlashCommand && t.text === "/in-cloud");
}
function dCS(e) {
  return e === void 0 || /\s/.test(e) || `([{'"`.includes(e);
}
function Vum(e) {
  const t = [];
  let n = 0;
  for (const i of e.matchAll(aCS)) {
    const r = i[0],
      s = i.index ?? 0;
    dCS(e[s - 1]) && (s > n && t.push({
      text: e.slice(n, s),
      isSlashCommand: !1
    }), t.push({
      text: r,
      isSlashCommand: !0
    }), n = s + r.length);
  }
  return n < e.length && t.push({
    text: e.slice(n),
    isSlashCommand: !1
  }), t;
}
lit(), W7e();
function hCS(e) {
  return {
    cancelledBeforeStart: e.childLifecycle.phase === "cancelled" && !(e.childComposerId?.trim().length ?? 0),
    beforeSubagentLaunch: e.childLifecycle.phase === "starting" && !e.hasLinkedSubagentComposer && !e.subagentHasViewableConversation,
    allowPendingToolApproval: e.allowPendingToolApproval,
    ownedHandleAborted: e.ownedHandleAborted,
    bubbleHasError: e.bubbleHasError
  };
}
function Cda(e, t) {
  return e.phase === "cancelled" || t.ownedHandleAborted;
}
function qum(e, t) {
  return e.phase === "failed" || t.bubbleHasError;
}
function pCS(e) {
  const {
      childLifecycle: t,
      overlays: n
    } = e,
    i = fNe(t),
    r = Cda(t, n),
    s = qum(t, n),
    o = Lwh({
      handle: e.handle,
      isActive: i,
      allowPendingToolApproval: n.allowPendingToolApproval,
      pendingApprovalSummary: e.pendingApprovalSummary,
      currentActionLabel: e.currentActionLabel,
      isCancelledBeforeStart: n.cancelledBeforeStart,
      subAgentIsAborted: r,
      subAgentWasExplicitlyCancelled: r,
      emptyActiveStatus: n.beforeSubagentLaunch ? QJi : void 0,
      taskStatus: e.taskStatus,
      taskTerminationReason: e.taskTerminationReason,
      subagentDidStart: e.subagentDidStart,
      placementApproval: e.placementApproval,
      subagentTypeName: e.subagentTypeName,
      parentTaskToolCallId: e.parentTaskToolCallId,
      childConversationState: e.childConversationState,
      parentConversationState: e.parentConversationState
    });
  if (n.allowPendingToolApproval) return o;
  if (n.cancelledBeforeStart) return "Cancelled";
  if (i) return o;
  if (r) return "Stopped";
  if (t.phase === "succeeded") return "Completed";
  if (s) {
    if (e.resumeRejectedBecauseAlreadyRunning) return "Already running";
    const c = o.trim();
    return c && c !== "Completed" ? c : e.subagentDidStart ? JJi : Ewh(e.placementApproval);
  }
  const a = o.trim();
  return n.beforeSubagentLaunch || !a ? QJi : a;
}
function mCS(e) {
  const {
      childLifecycle: t,
      overlays: n,
      statusText: i
    } = e,
    r = Ywh(t),
    s = fNe(t),
    o = qum(t, n),
    a = Cda(t, n),
    c = n.allowPendingToolApproval ? "needs-attention" : o || n.cancelledBeforeStart ? "error" : r ? a ? "error" : "finished" : s ? "running" : a ? "error" : "finished";
  return {
    indicatorMode: c,
    indicatorHasUnread: c === "finished" && e.hasUnreadMessages === !0,
    indicatorMuted: c === "error" && i !== JJi
  };
}
function gCS(e) {
  const t = fNe(e.childLifecycle),
    n = Cda(e.childLifecycle, e.overlays),
    i = e.hasSubagentHandle && t && !n,
    r = [];
  return e.overlays.allowPendingToolApproval && e.canShowAllowButton && r.push({
    id: "allow",
    label: e.pendingApprovalActionLabel ?? "Allow",
    variant: "accent"
  }), i && r.push({
    id: "stop",
    label: "Stop",
    variant: "neutral",
    revealOnHover: !0
  }), r;
}
function fCS(e) {
  const t = !e.overlays.allowPendingToolApproval && fNe(e.childLifecycle);
  return e.overlays.allowPendingToolApproval ? {
    text: e.statusText,
    color: "link"
  } : {
    text: e.statusText,
    shimmer: t,
    color: "secondary"
  };
}
function vCS(e) {
  return !e.hasOpenableTarget;
}
function _CS(e) {
  return e.overlays.beforeSubagentLaunch && e.startupTipsEnabled && !e.overlays.allowPendingToolApproval && e.startupTipText.length > 0 && e.statusText === QJi;
}
function bCS(e) {
  return {
    title: e.title,
    status: e.status,
    indicator: {
      mode: e.indicatorMode,
      hasUnread: e.indicatorHasUnread,
      muted: e.indicatorMuted
    },
    environment: e.environment,
    actions: e.actions,
    clickable: !e.clickBlocked,
    startupTip: e.startupTipText !== void 0 ? Vum(e.startupTipText) : void 0
  };
}
function yCS(e, t) {
  const n = [];
  for (const i of e) {
    const r = t.get(i.composerId);
    !r || !r.name || r.name === "Subagent" || n.push({
      id: r.composerId,
      name: r.name,
      indicator: {
        mode: r.indicatorMode,
        hasUnread: r.indicatorHasUnread,
        muted: r.indicatorMuted
      },
      status: r.status,
      model: r.model,
      actions: r.actions,
      clickable: !r.clickBlocked
    });
  }
  return n;
}
ter(), I(), ter(), I();
function SCS(e) {
  const t = [];
  if (e.allowPendingToolApproval) {
    const n = e.pendingApprovalActionLabel ?? "Allow";
    t.push(n === "Answer" ? {
      kind: "answer",
      label: n,
      variant: "primary"
    } : {
      kind: "allow",
      label: n,
      variant: "primary"
    });
  }
  return e.hasCreatePlanToolCall && t.push({
    kind: "view-plan",
    label: "View Plan",
    variant: "primary",
    tone: "plan"
  }), {
    actions: t,
    descriptionColor: e.hasCreatePlanToolCall ? "yellow" : e.allowPendingToolApproval ? "cyan" : "tertiary"
  };
}
W7e();
function kCS(e, t) {
  const {
      composerDataService: n
    } = e,
    {
      node: i
    } = t,
    r = n.getHandleIfLoadedReactive(i.composerId),
    s = r?.data.status ?? i.status,
    o = r?.data.name ?? i.name ?? "",
    a = (r?.data.isContinuationInProgress ?? i.isContinuationInProgress) === !0,
    c = s === "generating" || a || r !== void 0 && s === "none",
    l = s === "aborted",
    u = r?.data.modelConfig ?? i.modelConfig,
    h = Hwh(u?.modelName, t.modelLookupModels, u),
    p = r?.data.subagentInfo?.subagentTypeName ?? i.subagentInfo?.subagentTypeName,
    g = z0o({
      subagentType: p
    }),
    f = q0o({
      modelLabel: h,
      subagentTypeName: g,
      customAgentModelName: g ? t.customAgentModelByName?.get(g) : void 0,
      exploreModelOverrideMode: t.exploreModelOverrideMode
    }),
    v = kda(r, c, e),
    b = sCS({
      composerId: i.composerId,
      handle: r,
      composerDataService: n,
      backgroundComposerDataService: e.backgroundComposerDataService,
      aiServerConfigService: e.aiServerConfigService,
      mcpServers: t.mcpServers
    }),
    y = SCS({
      allowPendingToolApproval: b.pendingApproval !== void 0,
      pendingApprovalActionLabel: b.pendingApproval?.actionLabel,
      hasCreatePlanToolCall: b.hasCreatePlanToolCall
    }),
    w = Lwh({
      allowPendingToolApproval: b.pendingApproval !== void 0,
      currentActionLabel: v,
      handle: r,
      isActive: c,
      pendingApprovalSummary: b.pendingApproval?.summary,
      subAgentIsAborted: l,
      subagentTypeName: r?.data.subagentInfo?.subagentTypeName
    }),
    E = b.pendingApproval !== void 0 ? "needs-attention" : l ? "error" : c ? "running" : "finished",
    x = E === "finished" && r?.data.hasUnreadMessages === !0,
    A = (r?.data.fullConversationHeadersOnly?.length ?? 0) > 0,
    M = t.isGlass && r !== void 0 && !A && b.pendingApproval === void 0 && l,
    D = !t.hideModelIndicators && f.label.length > 0,
    L = y.actions.map(O => {
      switch (O.kind) {
        case "allow":
          return {
            id: "allow",
            label: O.label,
            variant: "accent"
          };
        case "answer":
          return {
            id: "answer",
            label: O.label,
            variant: "accent"
          };
        case "view-plan":
          return {
            id: "view-plan",
            label: O.label,
            variant: "warning"
          };
        default:
          return O.kind;
      }
    });
  return {
    composerId: i.composerId,
    name: o,
    status: {
      text: w,
      shimmer: c && b.pendingApproval === void 0,
      color: y.descriptionColor === "cyan" ? "link" : y.descriptionColor === "yellow" ? "yellow" : "secondary"
    },
    indicatorMode: E,
    indicatorHasUnread: x,
    indicatorMuted: E === "error",
    model: D ? {
      label: f.label,
      hoverModelName: f.hoverText,
      disableHover: f.hoverText.length === 0
    } : void 0,
    actions: L,
    clickBlocked: M
  };
}
var wCS = "New subagent",
  CCS = "Resuming subagent";
function TCS(e) {
  return e === "browserUse";
}
function btn(e, t, n) {
  const i = e.getComposerBubble(t, n)?.toolFormerData;
  if (i?.tool === ct.TASK_V2) return i;
}
function ECS(e) {
  switch (e.phase) {
    case "starting":
      return "loading";
    case "running":
      return "running";
    case "succeeded":
    case "superseded":
      return "success";
    case "failed":
      return "error";
    case "cancelled":
      return "cancelled";
    default:
      return e;
  }
}
function ICS(e) {
  const t = e.canonicalChildId?.trim();
  return !t || e.bubbleData.additionalData?.coordinatorWorker === !0 ? !0 : e.latestTaskBySubagent.has(t) ? e.latestTaskBySubagent.get(t) === e.bubbleData.toolCallId : gNe(e.parentState, e.bubbleData) === t;
}
function Tda(e) {
  const t = e.toolCall;
  if (t?.tool.case === "taskToolCall") return t.tool.value.args;
}
function zum(e) {
  if (e.resumeTargetComposerId === void 0) return !1;
  const t = e.bubbleData.toolCall;
  if (t?.tool.case !== "taskToolCall") return !1;
  const n = t.tool.value.result?.result;
  return n?.case !== "error" ? !1 : n.value.error === P3n || n.value.error === `${P3n}
${dch}`;
}
function xCS(e) {
  const t = e.toolCall;
  if (t?.tool.case !== "taskToolCall") return;
  const n = t.tool.value.result?.result;
  return n?.case === "success" ? n.value.conversationSteps : void 0;
}
function Eda(e) {
  const {
      bubbleData: t,
      parentState: n
    } = e,
    i = zum({
      bubbleData: t,
      resumeTargetComposerId: V0o(Tda(t))
    });
  return Qwh({
    bubbleData: t,
    parentState: n,
    backgroundWorkItems: e.backgroundWorkItems,
    isLatestInvocationForChild: ICS({
      parentState: n,
      bubbleData: t,
      canonicalChildId: gNe(n, t),
      latestTaskBySubagent: e.latestTaskBySubagent
    }),
    ownedHandleIsActive: Bb_({
      handle: e.subagentHandle,
      hasRealSubagentHandle: e.hasRealSubagentHandle
    }),
    cloudChildRemoteStatus: i ? void 0 : e.cloudChildRemoteStatus
  });
}
function ACS(e) {
  const {
      bubbleData: t
    } = e,
    n = t.params?.name || "general-purpose",
    i = n === "best-of-n-runner",
    r = t.params?.subagentType,
    s = e.subagentHandle?.data.name,
    o = t.params?.description?.trim(),
    a = e.taskToolCallArgs?.description?.trim(),
    c = o && o.length > 0 ? o : a,
    u = Nb_(t.additionalData?.status, t.status) && !e.hasLinkedSubagentComposer && !e.subagentHasViewableConversation && e.taskResumeTargetComposerId !== void 0 ? CCS : wCS;
  return e.cancelledBeforeStart ? "New Agent" : i ? nCS({
    bubbleDescription: t.params?.description,
    liveComposerName: s,
    loadingTitle: u
  }) : c || (n === "general-purpose" || n === "generalPurpose" || n === "explore" || n === "shell" || n === "computerUse" || TCS(r) ? s || u : ny_(n));
}
function RCS(e, t, n, i) {
  if (!e) return;
  const r = n?.startsWith("custom:") ? n.slice(7) : void 0;
  for (const s of [t, i, r]) {
    const o = s?.trim();
    if (!o) continue;
    const a = e.get(o);
    if (a !== void 0) return a;
  }
}
function MCS(e, t) {
  const {
      composerDataService: n,
      backgroundComposerDataService: i,
      aiServerConfigService: r
    } = e,
    {
      parentHandle: s,
      bubbleId: o,
      subagentHandle: a,
      hasRealSubagentHandle: c,
      latestTaskBySubagent: l,
      backgroundWorkItems: u,
      mcpServers: h,
      modelLookupModels: p
    } = t,
    g = btn(n, s, o);
  if (!g) return;
  const f = s.data.conversationState,
    v = Qe => x5n(f, Qe),
    b = g.additionalData?.composerData,
    y = Tda(g),
    w = kmo(y),
    E = V0o(y),
    x = zum({
      bubbleData: g,
      resumeTargetComposerId: E
    }),
    A = gNe(f, g),
    M = zwh({
      hasConfirmedCloudIdentity: A !== void 0 && Im(A),
      taskTargetsCloud: w === "cloud"
    }),
    D = E === void 0 ? g.params?.model : void 0,
    L = A ? Kb_(f, A) ?? E : void 0,
    O = b?.composerId ?? A ?? a?.data.composerId,
    F = O ? v(O) : void 0,
    H = (A?.trim().length ?? 0) > 0 || (b?.composerId?.trim().length ?? 0) > 0,
    B = Eda({
      bubbleData: g,
      parentState: f,
      subagentHandle: a,
      hasRealSubagentHandle: c,
      latestTaskBySubagent: l,
      backgroundWorkItems: u,
      cloudChildRemoteStatus: t.cloudChildRemoteStatus
    }),
    G = fNe(B),
    j = Ywh(B),
    q = ECS(B),
    z = g.additionalData?.terminationReason,
    Y = (() => {
      const Qe = j && !!F && Gum({
        composerId: F,
        composerDataService: n,
        backgroundComposerDataService: i,
        reactiveHandle: "until-loaded"
      });
      if (F && (!j || Qe)) {
        const lt = n.getHandleIfLoadedReactive(F);
        if (lt) return lt;
      }
      return a;
    })(),
    Z = ((b ?? Y?.data ?? a?.data)?.fullConversationHeadersOnly?.length ?? 0) > 0,
    X = I4n(Y, {
      composerDataService: n,
      aiServerConfigService: r,
      mcpServers: h
    }),
    K = I5n(Y, g.toolCallId),
    Q = K && X !== void 0,
    te = K ? Q ? !0 : F ? Gum({
      composerId: F,
      composerDataService: n,
      backgroundComposerDataService: i
    }) : !1 : !1,
    ee = !te || !Y ? !1 : X?.canApprove ? !0 : (vH(Y, n)?.getPendingUserDecisionGroup()().length ?? 0) > 0,
    ne = Y?.data.status === "aborted" && I5n(Y, g.toolCallId),
    oe = H && M !== "provisional" || Z,
    ce = hCS({
      childLifecycle: B,
      childComposerId: A,
      hasLinkedSubagentComposer: H,
      subagentHasViewableConversation: Z,
      allowPendingToolApproval: te,
      ownedHandleAborted: ne,
      bubbleHasError: g.error !== void 0 && !sy_(t.cloudChildRemoteStatus)
    }),
    le = g.params?.name || "general-purpose",
    ue = le === "best-of-n-runner",
    de = le === "bugbot",
    pe = le === "security-review",
    fe = de || pe,
    me = ACS({
      bubbleData: g,
      taskToolCallArgs: y,
      subagentHandle: a,
      cancelledBeforeStart: ce.cancelledBeforeStart,
      hasLinkedSubagentComposer: H,
      subagentHasViewableConversation: Z,
      taskResumeTargetComposerId: E
    }),
    Ce = G && K ? kda(Y, G, e) : void 0,
    ye = pCS({
      childLifecycle: B,
      overlays: ce,
      handle: Y,
      pendingApprovalSummary: X?.summary,
      currentActionLabel: Ce,
      taskStatus: q,
      taskTerminationReason: z,
      subagentDidStart: oe,
      placementApproval: g.additionalData?.placementApproval,
      resumeRejectedBecauseAlreadyRunning: x,
      subagentTypeName: g.params?.name,
      parentTaskToolCallId: g.toolCallId,
      childConversationState: t.childConversationState,
      parentConversationState: t.parentConversationStatusFallbackEnabled ? f : void 0
    }),
    {
      indicatorMode: ke,
      indicatorHasUnread: Re,
      indicatorMuted: Ne
    } = mCS({
      childLifecycle: B,
      overlays: ce,
      statusText: ye,
      hasUnreadMessages: Y?.data.hasUnreadMessages
    }),
    Ke = gCS({
      childLifecycle: B,
      overlays: ce,
      hasSubagentHandle: !!a,
      canShowAllowButton: ee,
      pendingApprovalActionLabel: X?.actionLabel
    }),
    qe = fCS({
      overlays: ce,
      statusText: ye,
      childLifecycle: B
    }),
    je = (() => {
      const Qe = c ? a?.data.modelConfig : void 0,
        lt = b?.modelConfig,
        xe = !Qe?.selectedModels?.length && lt?.selectedModels?.length ? lt : Qe ?? lt,
        rt = Wwh({
          bestOfNModelName: ue ? iCS(D) : void 0,
          resumeTargetSubagentId: E,
          subagentModelName: xe?.modelName,
          taskParamModelName: D
        });
      return Hwh(rt, p, ue ? void 0 : xe);
    })(),
    it = g.params?.subagentType?.trim(),
    Ge = z0o({
      subagentType: g.params?.subagentType,
      subagentName: g.params?.name
    }),
    Xe = q0o({
      modelLabel: je,
      subagentTypeName: Ge,
      isCustomSubagentType: it ? it === "custom" || it.startsWith("custom:") : void 0,
      customAgentModelName: RCS(t.customAgentModelByName, Ge, it, g.params?.name),
      exploreModelOverrideMode: t.exploreModelOverrideMode
    }),
    Be = it === "explore",
    dt = !t.hideModelIndicators && !de && !pe && Xe.label.length > 0,
    et = b?.chatGenerationUUID ?? a?.data.chatGenerationUUID;
  return {
    title: me,
    status: qe,
    indicatorMode: ke,
    indicatorHasUnread: Re,
    indicatorMuted: Ne,
    model: dt ? {
      label: Xe.label,
      hoverModelName: Xe.hoverText,
      disableHover: Xe.hoverText.length === 0
    } : void 0,
    modelEditOpensExploreSettings: Be,
    environment: w,
    isSelfHostedPlacement: y?.machine?.machine.case === "selfHostedWorker" || y?.machine?.machine.case === "selfHostedPool",
    actions: Ke,
    startupTipText: _CS({
      overlays: ce,
      startupTipsEnabled: t.startupTipsEnabled,
      startupTipText: t.startupTipText,
      statusText: ye
    }) ? t.startupTipText : void 0,
    clickBlocked: vCS({
      hasOpenableTarget: F !== void 0 && M !== "provisional"
    }),
    wiring: {
      toolCallId: g.toolCallId,
      childComposerId: A,
      taskReachedTerminalStatus: j,
      taskParamModelNameForDisplay: D,
      legacyFallbackComposerId: L,
      subagentComposerId: F,
      shouldOpenReviewSubagentToSide: fe,
      subagentTypeName: g.params?.name || void 0,
      chatGenerationUUID: et,
      canApprovePending: ee,
      childLifecycle: B
    }
  };
}
function DCS(e) {
  const {
    childComposerId: t
  } = e;
  return t === void 0 || !Im(t) ? void 0 : Jwh({
    lifecycle: Eda({
      bubbleData: e.bubbleData,
      parentState: e.parentState,
      subagentHandle: void 0,
      hasRealSubagentHandle: !1,
      latestTaskBySubagent: e.latestTaskBySubagent,
      backgroundWorkItems: []
    }),
    hasLocalErrorPayload: !1
  }) ? t : void 0;
}
function PCS(e) {
  const {
      bubbleData: t,
      parentState: n,
      taskComposerHandle: i
    } = e,
    r = Eda({
      bubbleData: t,
      parentState: n,
      subagentHandle: i,
      hasRealSubagentHandle: i !== void 0,
      latestTaskBySubagent: e.latestTaskBySubagent,
      backgroundWorkItems: e.backgroundWorkItems,
      cloudChildRemoteStatus: e.cloudChildRemoteStatus
    });
  if (!fNe(r)) return;
  const s = Dwh({
    handle: i,
    parentTaskToolCallId: t.toolCallId,
    childConversationState: e.childConversationState,
    parentConversationState: n
  });
  return {
    runId: r.canonicalChildId ?? t.toolCallId,
    ...(s === void 0 ? {} : {
      status: s.text
    })
  };
}
function Ida(e) {
  return {
    conversationState: e?.conversationState.value,
    remoteStatus: qwh({
      headerStatus: e?.status.value
    })
  };
}
function LCS(e) {
  const t = () => e.countTaskCalls() ? e.headers() : [],
    n = He(() => {
      const a = e.composer(),
        c = acs(t, l => ({
          bubbleId: l.bubbleId,
          body: He(() => {
            if (!a) return;
            const u = yr(() => a.conversationMap);
            return FOh(l, h => u[h]);
          })
        }));
      return {
        composer: a,
        list: c
      };
    }),
    i = () => n().composer?.conversationState,
    r = He(() => {
      const a = i(),
        c = [];
      for (const u of n().list()) {
        const h = u.body();
        h !== void 0 && c.push(h.kind === "loaded" ? {
          kind: "loaded",
          bubbleId: u.bubbleId,
          bubbleData: h.bubbleData,
          childComposerId: gNe(a, h.bubbleData)
        } : {
          ...h,
          bubbleId: u.bubbleId
        });
      }
      const l = [];
      for (let u = c.length - 1; u >= 0; u--) {
        const h = c[u];
        h.kind === "loaded" && l.push(h.bubbleData);
      }
      return {
        cards: c,
        latestTaskBySubagent: Vwh(a, l)
      };
    }),
    s = He(() => {
      const a = i(),
        {
          cards: c,
          latestTaskBySubagent: l
        } = r(),
        u = new Set();
      for (const h of c) {
        const p = h.kind === "loaded" ? DCS({
          bubbleData: h.bubbleData,
          parentState: a,
          childComposerId: h.childComposerId,
          latestTaskBySubagent: l
        }) : void 0;
        p !== void 0 && u.add(p);
      }
      return [...u].sort();
    }, [], {
      equals: nh
    }),
    o = acs(s, a => {
      const [c, l] = $t(Ida(void 0), {
        equals: (f, v) => f.conversationState === v.conversationState && f.remoteStatus === v.remoteStatus
      });
      let u;
      const h = new on(),
        p = () => {
          const f = e.getAgentHeader(a);
          f !== u && (u = f, h.value = f?.conversationState.onChange(() => l(Ida(f)))), l(Ida(f));
        };
      p();
      const g = e.hydrateCloudChildHeader(a, p);
      return Rn(() => {
        g.dispose(), h.dispose();
      }), {
        childId: a,
        snapshot: c
      };
    });
  return He(() => {
    const a = new Map(),
      c = i(),
      l = e.projectWorkGrouping(),
      {
        cards: u,
        latestTaskBySubagent: h
      } = r(),
      p = e.backgroundWorkItems(),
      g = new Map(o().map(f => [f.childId, f.snapshot]));
    for (const f of u) {
      let v;
      if (f.kind === "unloaded-active") {
        const b = ly_({
          parentState: c,
          parentTaskToolCallId: f.parentTaskToolCallId
        });
        if (!fNe(b)) continue;
        const y = Dwh({
            handle: void 0,
            parentTaskToolCallId: f.parentTaskToolCallId,
            parentConversationState: c
          }),
          w = b.canonicalChildId ?? f.runId;
        v = y === void 0 ? {
          runId: w
        } : {
          runId: w,
          status: y.text
        };
      } else {
        const b = f.childComposerId === void 0 ? void 0 : g.get(f.childComposerId)?.();
        v = PCS({
          bubbleData: f.bubbleData,
          parentState: c,
          taskComposerHandle: f.childComposerId === void 0 || Im(f.childComposerId) ? void 0 : e.getTaskComposerHandle(f.childComposerId),
          latestTaskBySubagent: h,
          backgroundWorkItems: p,
          childConversationState: b?.conversationState,
          cloudChildRemoteStatus: b?.remoteStatus
        });
      }
      v !== void 0 && a.set(f.bubbleId, l ? v : {
        runId: v.runId
      });
    }
    return a;
  }, new Map(), {
    equals: mtm
  });
}
I(), SF();
function NCS(e) {
  const t = e.getBubble(e.primaryBubbleId)?.text ?? "";
  if (t.trim().length > 0) return t;
  const n = Array.from(new Set(e.fallbackBubbleIds)).reverse();
  for (const i of n) {
    const r = e.getBubble(i);
    if (r === void 0 || r.capabilityType !== void 0) continue;
    const s = r.text ?? "";
    if (s.trim().length > 0) return s;
  }
  return t;
}
mlr(), I(), Vp();
var OCS = 8,
  FCS = 1 / 4;
function BCS(e, t) {
  let n = 0;
  for (const i of t) n += i.length;
  return e.length * 2 + t.length * 32 + n * 96;
}
function xda(e, t) {
  return `${e}\0${t}`;
}
var UCS = class {
    constructor(e) {
      this.maxBytes = e, this.entries = new Map(), this.streamingKeys = [], this.colorMap = null, this.bytes = 0;
    }
    get(e, t, n) {
      this.syncColorMap();
      const i = xda(e, n),
        r = this.entries.get(i);
      if (r !== void 0) {
        if (r.tokenizationSupport !== t) {
          this.remove(i);
          return;
        }
        return this.entries.delete(i), this.entries.set(i, r), r;
      }
    }
    findStreamingPrefix(e, t, n) {
      this.syncColorMap();
      let i;
      for (const r of this.streamingKeys) {
        const s = this.entries.get(r);
        s !== void 0 && s.languageId === e && s.tokenizationSupport === t && s.committedCode.length > (i?.committedCode.length ?? 0) && n.startsWith(s.committedCode) && (i = s);
      }
      return i;
    }
    set(e, t) {
      this.syncColorMap();
      const n = BCS(e.code, e.lines);
      if (n > this.maxBytes * FCS) return;
      t.previous !== void 0 && this.remove(xda(t.previous.languageId, t.previous.code));
      const i = xda(e.languageId, e.code);
      this.remove(i), this.entries.set(i, {
        ...e,
        bytes: n
      }), this.bytes += n, t.streaming && (this.streamingKeys.push(i), this.streamingKeys.length > OCS && this.streamingKeys.shift());
      for (const r of this.entries.keys()) {
        if (this.bytes <= this.maxBytes) break;
        this.remove(r);
      }
    }
    remove(e) {
      const t = this.entries.get(e);
      if (t === void 0) return;
      this.entries.delete(e), this.bytes -= t.bytes;
      const n = this.streamingKeys.indexOf(e);
      n !== -1 && this.streamingKeys.splice(n, 1);
    }
    syncColorMap() {
      const e = qy.getColorMap();
      e !== this.colorMap && (this.colorMap = e, this.entries.clear(), this.streamingKeys.length = 0, this.bytes = 0);
    }
  },
  $CS = 8 * 1024 * 1024,
  Kum;
function HCS() {
  return Kum ??= new UCS($CS), Kum;
}
I(), mi(), lc(), we(), Mn(), nt(), Vn();
var Ada = vn("composerDiffScopeService"),
  WCS = 256,
  Yum = 128,
  Rda = class extends Ee {
    constructor(e) {
      super(), this.storageService = e, this.contentCache = new ug(WCS), this.contentInflight = new Map(), this.scopeCache = new ug(Yum), this.summaryCache = new ug(Yum);
    }
    async getContent(e) {
      const t = this.contentCache.get(e);
      if (t !== void 0) return t;
      const n = this.contentInflight.get(e);
      if (n) return n;
      const i = this.storageService.cursorDiskKVGet(e).then(r => (this.contentInflight.delete(e), r !== void 0 && this.contentCache.set(e, r), r)).catch(r => {
        throw this.contentInflight.delete(e), r;
      });
      return this.contentInflight.set(e, i), i;
    }
    async hydrateOne(e) {
      const [t, n] = await Promise.all([e.beforeContentId ? this.getContent(e.beforeContentId) : Promise.resolve(void 0), e.afterContentId ? this.getContent(e.afterContentId) : Promise.resolve(void 0)]);
      return {
        beforeContent: t,
        afterContent: n,
        precomputedDiff: e.precomputedDiff
      };
    }
    hydrateEditDisplay(e) {
      return this.hydrateOne(e);
    }
    async hydrateEditDisplays(e) {
      const t = await Promise.all(e.map(async n => [n.callId, await this.hydrateOne(n)]));
      return new Map(t);
    }
    async getContentsByIds(e) {
      const t = [...new Set(e)],
        n = await Promise.all(t.map(async r => [r, await this.getContent(r)])),
        i = new Map();
      for (const [r, s] of n) s !== void 0 && i.set(r, s);
      return i;
    }
    scopeCacheKey(e, t, n) {
      return `${e}|${t}|${NGf(n)}`;
    }
    resolveScope(e, t, n) {
      const i = this.scopeCacheKey(e, t, n),
        r = this.scopeCache.get(i);
      if (r) return r;
      const s = LGf(n);
      return this.scopeCache.set(i, s), s;
    }
    resolveScopeSummary(e, t, n) {
      const i = this.scopeCacheKey(e, t, n),
        r = this.scopeCache.get(i);
      if (r) return r.summary;
      const s = this.summaryCache.get(i);
      if (s) return s;
      const o = _eu(n);
      return this.summaryCache.set(i, o), o;
    }
    clear() {
      this.contentCache.clear(), this.contentInflight.clear(), this.scopeCache.clear(), this.summaryCache.clear();
    }
  };
Rda = re([C(0, _n)], Rda), un(Ada, Rda, 1), ine(), I(), qn();
function Sqn(e) {
  return e.altKey === !0 || e.button === 1 ? !0 : Di ? e.metaKey === !0 : e.ctrlKey === !0;
}
ii(), I(), Md(), uu(), VNe(), I(), Cwn(), Md(), pDn(), SGt(), het(), x8u(), yDn(), GNn(), Awt(), uGt(), GWi(), fNn(), met(), T7u(), dQs(), dGt(), pNn(), YUe(), ZWi(), tTe(), wGt(), oGi(), _8u(), zUu(), gGt(), ykt(), I8u(), p8u(), lte(), lNn(), NNn(), T8e(), hGi(), RNn(), uu();
function GCS(e) {
  switch (e) {
    case "pending":
      return IN.PENDING;
    case "in_progress":
      return IN.IN_PROGRESS;
    case "completed":
      return IN.COMPLETED;
    case "cancelled":
      return IN.CANCELLED;
    default:
      return IN.PENDING;
  }
}
function _Cr(e) {
  return new mbe({
    id: e.id,
    content: e.content,
    status: GCS(e.status),
    dependencies: e.dependencies
  });
}
function jCS(e, t) {
  const n = new _Le({
    args: new mNn({
      path: e?.targetFile,
      offset: e?.offset,
      limit: e?.limit
    })
  });
  return t && (n.result = new eTe({
    result: {
      case: "success",
      value: {
        output: {
          case: "content",
          value: t.contents || ""
        },
        totalLines: t.totalLinesInFile
      }
    }
  })), {
    case: "readToolCall",
    value: n
  };
}
function VCS(e, t) {
  const n = new kwt({
    args: new lGt({
      path: e?.relativeWorkspacePath
    })
  });
  if (t) {
    const i = e?.relativeWorkspacePath ?? "";
    t.fileDeletedSuccessfully ? n.result = new k8e({
      result: {
        case: "success",
        value: new aQs({
          path: i,
          deletedFile: i
        })
      }
    }) : t.fileNonExistent ? n.result = new k8e({
      result: {
        case: "fileNotFound",
        value: new cQs({
          path: i
        })
      }
    }) : t.rejected ? n.result = new k8e({
      result: {
        case: "rejected",
        value: new lQs({
          path: i
        })
      }
    }) : n.result = new k8e({
      result: {
        case: "error",
        value: new uNn({
          path: i,
          error: "Failed to delete file"
        })
      }
    });
  }
  return {
    case: "deleteToolCall",
    value: n
  };
}
function qCS(e, t) {
  const n = new Ewt({
    args: new vHt({
      path: e?.targetDirectory || ".",
      ignore: e?.ignoreGlobs
    })
  });
  return t && (n.result = new kkt({
    result: {
      case: "success",
      value: {
        directoryTreeRoot: t.directoryTreeRoot
      }
    }
  })), {
    case: "lsToolCall",
    value: n
  };
}