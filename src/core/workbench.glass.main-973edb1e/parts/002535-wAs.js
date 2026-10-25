function wAs(t, e, n) {
  if (t) {
    if (t.data.hasPendingPlan === !0) return "Awaiting plan review";
    if (n.toolCallHumanReviewService.isToolformerCurrentlyWaitingForEditReview(t)) {
      const i = n.composerDataService.getToolFormer(t);
      if (i) {
        const r = i.pendingDecisions().userInteractionBubbleIds.find(s => {
          const o = i.getBubbleData(s);
          return o && (o.tool === St.EDIT_FILE || o.tool === St.EDIT_FILE_V2);
        });
        if (r) {
          const s = i.getBubbleData(r);
          if (s?.params) {
            const o = s.params,
              a = lvw(o);
            if (a) return a;
          }
        }
      }
      return "Awaiting edit approval";
    }
    if (n.toolCallHumanReviewService.isToolformerCurrentlyWaitingForTerminalReview(t)) {
      const i = n.composerDataService.getToolFormer(t);
      if (i) {
        const r = i.pendingDecisions().userInteractionBubbleIds.find(s => {
          const o = i.getBubbleData(s);
          return o && o.tool === St.RUN_TERMINAL_COMMAND_V2;
        });
        if (r) {
          const s = i.getBubbleData(r);
          if (s?.params) {
            const o = s.params,
              a = Amv(o, n.serverConfigService);
            if (a) return a;
          }
        }
      }
      return "Awaiting terminal approval";
    }
    if (e) try {
      const i = n.composerDataService.getComposerData(t),
        r = i?.fullConversationHeadersOnly ?? [],
        s = i?.conversationMap,
        o = (() => {
          for (let l = r.length - 1; l >= 0; l--) {
            const c = r[l],
              u = s?.[c.bubbleId];
            if (u?.thinking !== void 0) return Eas;
            const d = u?.toolFormerData;
            if (d?.tool) {
              if (d.tool === St.TODO_WRITE || d.tool === St.TODO_READ) {
                const p = i?.todos || [],
                  f = p.filter(g => g.status === "completed").length;
                if (p.length > 0) return `${f}/${p.length} To-Dos Completed`;
              }
              const h = rvw(d.tool, d.params, void 0, {
                verbForm: "loading",
                includeVerbWithoutDetails: !1
              });
              if (h !== void 0) return h;
            }
            if (c.type === qr.AI && u?.text) {
              const h = VCi(u.text, 50);
              if (h !== void 0) return h;
            }
          }
        })();
      if (o !== void 0) return o;
      const a = n.composerDataService.getPendingUserDecisionGroup(t);
      if (a.length > 0) {
        const l = a[0],
          c = n.composerDataService.getToolFormer(t);
        if (l.clientSideTool === St.RUN_TERMINAL_COMMAND_V2 && c) {
          const u = c.getBubbleDataByToolCallId(l.toolCallId);
          if (u?.params) {
            const d = u.params,
              h = Amv(d, n.serverConfigService);
            if (h) return h;
          }
          return "Awaiting terminal approval";
        }
        if (l.clientSideTool === St.MCP && c) {
          const u = c.getBubbleDataByToolCallId(l.toolCallId);
          if (u?.params && "tools" in u.params) {
            const h = u.params.tools?.[0]?.name;
            return h ? `Awaiting approval to run ${h}` : "Awaiting MCP tool approval";
          }
          return "Awaiting MCP tool approval";
        }
        return "Awaiting approval";
      }
    } catch {}
  }
}
function cvw(t) {
  const e = as();
  return vt(() => wAs(t.composerHandle(), t.isGenerating(), {
    composerDataService: e.composerDataService,
    toolCallHumanReviewService: e.toolCallHumanReviewService,
    serverConfigService: e.serverConfigService
  }));
}
var CAs = L({
  "useCurrentAction.js"() {
    "use strict";

    E(), _i(), ju(), Lu(), ePn(), Fbe(), svw(), Vo(), _ts();
  }
});
function gKl(t) {
  const e = t?.trim();
  return e && e.length > 0 ? e : void 0;
}
function uvw(t) {
  return gKl(t.bubbleDescription) ?? gKl(t.liveComposerName) ?? t.loadingTitle;
}
function dvw(t) {
  return gKl(t);
}
var hvw = L({
  "bestOfNRunnerCardMetadata.js"() {
    "use strict";

    E();
  }
});
function Rmv(t) {
  if (!y1l(t.composerDataService, t.backgroundComposerDataService, t.composerId).isBlocked) return !1;
  const n = t.reactiveHandle;
  let i = n === !1 || n === "until-loaded" ? t.composerDataService.getHandleIfLoaded(t.composerId) : t.composerDataService.getHandleIfLoadedReactive(t.composerId);
  return !i && n === "until-loaded" && (i = t.composerDataService.getHandleIfLoadedReactive(t.composerId)), i ? (CX(i, t.composerDataService)?.getPendingUserDecisionGroup()().length ?? 0) > 0 : !1;
}
function pvw(t) {
  const e = t.handle;
  return e ? (e.data.hasPendingPlan, e.data.fullConversationHeadersOnly.length, t.composerDataService.getLoadedBubbleCount(e), ws(() => {
    const n = CX(e, t.composerDataService),
      i = e.data.fullConversationHeadersOnly;
    let r = vKl.get(e);
    r || (r = new Set(), vKl.set(e, r));
    for (let s = i.length - 1; s >= 0; s--) {
      const o = i[s]?.bubbleId;
      if (!o || r.has(o)) continue;
      const a = n?.getBubbleData(o) ?? e.data.conversationMap[o]?.toolFormerData;
      if (!a) continue;
      if (a.tool !== St.CREATE_PLAN) {
        r.add(o);
        continue;
      }
      const l = a.additionalData;
      if (l && "planId" in l && typeof l.planId == "string" && l.planId.trim().length > 0) return !0;
    }
    return !1;
  })) : !1;
}
function Pmv(t) {
  const e = dIt(t.handle, {
    composerDataService: t.composerDataService,
    aiServerConfigService: t.aiServerConfigService,
    mcpServers: t.mcpServers
  });
  return {
    hasCreatePlanToolCall: pvw({
      handle: t.handle,
      composerDataService: t.composerDataService
    }),
    pendingApproval: e
  };
}
function mvw(t) {
  const e = t.backgroundComposerId?.trim();
  if (!e) return !1;
  const n = t.backgroundComposerDataService.data.backgroundComposers.find(i => i.bcId === e);
  return n === void 0 || !n.isLoaded || n.status === void 0 || n.status === Io.CREATING;
}
var vKl,
  _Kl = L({
    "subagentActionDerivation.js"() {
      "use strict";

      E(), _i(), Hu(), Lu(), cIt(), TYt(), vKl = new WeakMap();
    }
  });
function fvw(t, e, n) {
  const i = t.filter(s => !(n.hideInCloudTip === !0 && vvw(s))).map(s => ({
    text: s.text.trim(),
    enabled: s.enabled
  })).filter(s => s.enabled !== !1 && s.text.length > 0);
  if (i.length === 0) return "";
  const r = Math.min(Math.floor(e() * i.length), i.length - 1);
  return i[r].text;
}
function gvw(t, e = Math.random, n = {}) {
  return t !== void 0 ? fvw(t, e, n) : "";
}
function vvw(t) {
  return Mmv(t.text).some(e => e.isSlashCommand && e.text === "/in-cloud");
}
function _vw(t) {
  return t === void 0 || /\s/.test(t) || `([{'"`.includes(t);
}
function Mmv(t) {
  const e = [];
  let n = 0;
  for (const i of t.matchAll(Nmv)) {
    const r = i[0],
      s = i.index ?? 0;
    _vw(t[s - 1]) && (s > n && e.push({
      text: t.slice(n, s),
      isSlashCommand: !1
    }), e.push({
      text: r,
      isSlashCommand: !0
    }), n = s + r.length);
  }
  return n < t.length && e.push({
    text: t.slice(n),
    isSlashCommand: !1
  }), e;
}
var Dmv,
  Nmv,
  Lmv = L({
    "subagentTaskCardTips.js"() {
      "use strict";

      E(), Dmv = "task_card_tips", Nmv = /\/[A-Za-z0-9][A-Za-z0-9_-]*/g;
    }
  });
function bvw(t) {
  return {
    cancelledBeforeStart: t.childLifecycle.phase === "cancelled" && !(t.childComposerId?.trim().length ?? 0),
    beforeSubagentLaunch: t.childLifecycle.phase === "starting" && !t.hasLinkedSubagentComposer && !t.subagentHasViewableConversation,
    allowPendingToolApproval: t.allowPendingToolApproval,
    ownedHandleAborted: t.ownedHandleAborted,
    bubbleHasError: t.bubbleHasError
  };
}
function bKl(t, e) {
  return t.phase === "cancelled" || e.ownedHandleAborted;
}
function Omv(t, e) {
  return t.phase === "failed" || e.bubbleHasError;
}
function yvw(t) {
  const {
      childLifecycle: e,
      overlays: n
    } = t,
    i = hze(e),
    r = bKl(e, n),
    s = Omv(e, n),
    o = all({
      handle: t.handle,
      isActive: i,
      allowPendingToolApproval: n.allowPendingToolApproval,
      pendingApprovalSummary: t.pendingApprovalSummary,
      currentActionLabel: t.currentActionLabel,
      isCancelledBeforeStart: n.cancelledBeforeStart,
      subAgentIsAborted: r,
      subAgentWasExplicitlyCancelled: r,
      emptyActiveStatus: n.beforeSubagentLaunch ? nxi : void 0,
      taskStatus: t.taskStatus,
      taskTerminationReason: t.taskTerminationReason,
      subagentDidStart: t.subagentDidStart,
      placementApproval: t.placementApproval,
      subagentTypeName: t.subagentTypeName,
      parentTaskToolCallId: t.parentTaskToolCallId,
      childConversationState: t.childConversationState,
      parentConversationState: t.parentConversationState
    });
  if (n.allowPendingToolApproval) return o;
  if (n.cancelledBeforeStart) return "Cancelled";
  if (i) return o;
  if (r) return "Stopped";
  if (e.phase === "succeeded") return "Completed";
  if (s) {
    if (t.resumeRejectedBecauseAlreadyRunning) return "Already running";
    const l = o.trim();
    return l && l !== "Completed" ? l : t.subagentDidStart ? ixi : Rvf(t.placementApproval);
  }
  const a = o.trim();
  return n.beforeSubagentLaunch || !a ? nxi : a;
}
function Svw(t) {
  const {
      childLifecycle: e,
      overlays: n,
      statusText: i
    } = t,
    r = Xvf(e),
    s = hze(e),
    o = Omv(e, n),
    a = bKl(e, n),
    l = n.allowPendingToolApproval ? "needs-attention" : o || n.cancelledBeforeStart ? "error" : r ? a ? "error" : "finished" : s ? "running" : a ? "error" : "finished";
  return {
    indicatorMode: l,
    indicatorHasUnread: l === "finished" && t.hasUnreadMessages === !0,
    indicatorMuted: l === "error" && i !== ixi
  };
}
function kvw(t) {
  const e = hze(t.childLifecycle),
    n = bKl(t.childLifecycle, t.overlays),
    i = t.hasSubagentHandle && e && !n,
    r = [];
  return t.overlays.allowPendingToolApproval && t.canShowAllowButton && r.push({
    id: "allow",
    label: t.pendingApprovalActionLabel ?? "Allow",
    variant: "accent"
  }), i && r.push({
    id: "stop",
    label: "Stop",
    variant: "neutral",
    revealOnHover: !0
  }), r;
}
function wvw(t) {
  const e = !t.overlays.allowPendingToolApproval && hze(t.childLifecycle);
  return t.overlays.allowPendingToolApproval ? {
    text: t.statusText,
    color: "link"
  } : {
    text: t.statusText,
    shimmer: e,
    color: "secondary"
  };
}
function Cvw(t) {
  return !t.hasOpenableTarget;
}
function Tvw(t) {
  return t.overlays.beforeSubagentLaunch && t.startupTipsEnabled && !t.overlays.allowPendingToolApproval && t.startupTipText.length > 0 && t.statusText === nxi;
}
function Evw(t) {
  return {
    title: t.title,
    status: t.status,
    indicator: {
      mode: t.indicatorMode,
      hasUnread: t.indicatorHasUnread,
      muted: t.indicatorMuted
    },
    environment: t.environment,
    actions: t.actions,
    clickable: !t.clickBlocked,
    startupTip: t.startupTipText !== void 0 ? Mmv(t.startupTipText) : void 0
  };
}
function Ivw(t, e) {
  const n = [];
  for (const i of t) {
    const r = e.get(i.composerId);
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
var Fmv = L({
  "composerTaskCardPresentation.js"() {
    "use strict";

    E(), Lmv(), rle(), Fbe();
  }
});
function yKl(t) {
  const e = [];
  if (t.allowPendingToolApproval) {
    const n = t.pendingApprovalActionLabel ?? "Allow";
    e.push(n === "Answer" ? {
      kind: "answer",
      label: n,
      variant: "primary"
    } : {
      kind: "allow",
      label: n,
      variant: "primary"
    });
  }
  return t.hasCreatePlanToolCall && e.push({
    kind: "view-plan",
    label: "View Plan",
    variant: "primary",
    tone: "plan"
  }), {
    actions: e,
    descriptionColor: t.hasCreatePlanToolCall ? "yellow" : t.allowPendingToolApproval ? "cyan" : "tertiary"
  };
}
var SKl = L({
  "subagentActionUi.js"() {
    "use strict";

    E();
  }
});
function xvw(t, e) {
  const {
      composerDataService: n
    } = t,
    {
      node: i
    } = e,
    r = n.getHandleIfLoadedReactive(i.composerId),
    s = r?.data.status ?? i.status,
    o = r?.data.name ?? i.name ?? "",
    a = (r?.data.isContinuationInProgress ?? i.isContinuationInProgress) === !0,
    l = s === "generating" || a || r !== void 0 && s === "none",
    c = s === "aborted",
    u = r?.data.modelConfig ?? i.modelConfig,
    d = Gvf(u?.modelName, e.modelLookupModels, u),
    h = r?.data.subagentInfo?.subagentTypeName ?? i.subagentInfo?.subagentTypeName,
    p = fll({
      subagentType: h
    }),
    f = mll({
      modelLabel: d,
      subagentTypeName: p,
      customAgentModelName: p ? e.customAgentModelByName?.get(p) : void 0,
      exploreModelOverrideMode: e.exploreModelOverrideMode
    }),
    g = wAs(r, l, t),
    _ = Pmv({
      composerId: i.composerId,
      handle: r,
      composerDataService: n,
      backgroundComposerDataService: t.backgroundComposerDataService,
      aiServerConfigService: t.aiServerConfigService,
      mcpServers: e.mcpServers
    }),
    b = yKl({
      allowPendingToolApproval: _.pendingApproval !== void 0,
      pendingApprovalActionLabel: _.pendingApproval?.actionLabel,
      hasCreatePlanToolCall: _.hasCreatePlanToolCall
    }),
    y = all({
      allowPendingToolApproval: _.pendingApproval !== void 0,
      currentActionLabel: g,
      handle: r,
      isActive: l,
      pendingApprovalSummary: _.pendingApproval?.summary,
      subAgentIsAborted: c,
      subagentTypeName: r?.data.subagentInfo?.subagentTypeName
    }),
    S = _.pendingApproval !== void 0 ? "needs-attention" : c ? "error" : l ? "running" : "finished",
    k = S === "finished" && r?.data.hasUnreadMessages === !0,
    w = (r?.data.fullConversationHeadersOnly?.length ?? 0) > 0,
    T = e.isGlass && r !== void 0 && !w && _.pendingApproval === void 0 && c,
    I = !e.hideModelIndicators && f.label.length > 0,
    A = b.actions.map(P => {
      switch (P.kind) {
        case "allow":
          return {
            id: "allow",
            label: P.label,
            variant: "accent"
          };
        case "answer":
          return {
            id: "answer",
            label: P.label,
            variant: "accent"
          };
        case "view-plan":
          return {
            id: "view-plan",
            label: P.label,
            variant: "warning"
          };
        default:
          return P.kind;
      }
    });
  return {
    composerId: i.composerId,
    name: o,
    status: {
      text: y,
      shimmer: l && _.pendingApproval === void 0,
      color: b.descriptionColor === "cyan" ? "link" : b.descriptionColor === "yellow" ? "yellow" : "secondary"
    },
    indicatorMode: S,
    indicatorHasUnread: k,
    indicatorMuted: S === "error",
    model: I ? {
      label: f.label,
      hoverModelName: f.hoverText,
      disableHover: f.hoverText.length === 0
    } : void 0,
    actions: A,
    clickBlocked: T
  };
}
var Avw = L({
  "composerTaskCardNestedRow.js"() {
    "use strict";

    E(), CAs(), Aas(), _Kl(), SKl(), Fbe();
  }
});
function Rvw(t) {
  return t === "browserUse";
}
function SOn(t, e, n) {
  const i = t.getComposerBubble(e, n)?.toolFormerData;
  if (i?.tool === St.TASK_V2) return i;
}
function Pvw(t) {
  switch (t.phase) {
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
      return t;
  }
}
function Mvw(t) {
  const e = t.canonicalChildId?.trim();
  return !e || t.bubbleData.additionalData?.coordinatorWorker === !0 ? !0 : t.latestTaskBySubagent.has(e) ? t.latestTaskBySubagent.get(e) === t.bubbleData.toolCallId : dze(t.parentState, t.bubbleData) === e;
}
function kKl(t) {
  const e = t.toolCall;
  if (e?.tool.case === "taskToolCall") return e.tool.value.args;
}
function Bmv(t) {
  if (t.resumeTargetComposerId === void 0) return !1;
  const e = t.bubbleData.toolCall;
  if (e?.tool.case !== "taskToolCall") return !1;
  const n = e.tool.value.result?.result;
  return n?.case !== "error" ? !1 : n.value.error === eEi || n.value.error === `${eEi}
${utf}`;
}
function Dvw(t) {
  const e = t.toolCall;
  if (e?.tool.case !== "taskToolCall") return;
  const n = e.tool.value.result?.result;
  return n?.case === "success" ? n.value.conversationSteps : void 0;
}
function wKl(t) {
  const {
      bubbleData: e,
      parentState: n
    } = t,
    i = Bmv({
      bubbleData: e,
      resumeTargetComposerId: pll(kKl(e))
    });
  return Jvf({
    bubbleData: e,
    parentState: n,
    backgroundWorkItems: t.backgroundWorkItems,
    isLatestInvocationForChild: Mvw({
      parentState: n,
      bubbleData: e,
      canonicalChildId: dze(n, e),
      latestTaskBySubagent: t.latestTaskBySubagent
    }),
    ownedHandleIsActive: tll({
      handle: t.subagentHandle,
      hasRealSubagentHandle: t.hasRealSubagentHandle
    }),
    cloudChildRemoteStatus: i ? void 0 : t.cloudChildRemoteStatus
  });
}
function Nvw(t) {
  const {
      bubbleData: e
    } = t,
    n = e.params?.name || "general-purpose",
    i = n === "best-of-n-runner",
    r = e.params?.subagentType,
    s = t.subagentHandle?.data.name,
    o = e.params?.description?.trim(),
    a = t.taskToolCallArgs?.description?.trim(),
    l = o && o.length > 0 ? o : a,
    u = SWk(e.additionalData?.status, e.status) && !t.hasLinkedSubagentComposer && !t.subagentHasViewableConversation && t.taskResumeTargetComposerId !== void 0 ? jmv : Umv;
  return t.cancelledBeforeStart ? "New Agent" : i ? uvw({
    bubbleDescription: e.params?.description,
    liveComposerName: s,
    loadingTitle: u
  }) : l || (n === "general-purpose" || n === "generalPurpose" || n === "explore" || n === "shell" || n === "computerUse" || Rvw(r) ? s || u : BWk(n));
}
function Lvw(t, e, n, i) {
  if (!t) return;
  const r = n?.startsWith("custom:") ? n.slice(7) : void 0;
  for (const s of [e, i, r]) {
    const o = s?.trim();
    if (!o) continue;
    const a = t.get(o);
    if (a !== void 0) return a;
  }
}
function Ovw(t, e) {
  const {
      composerDataService: n,
      backgroundComposerDataService: i,
      aiServerConfigService: r
    } = t,
    {
      parentHandle: s,
      bubbleId: o,
      subagentHandle: a,
      hasRealSubagentHandle: l,
      latestTaskBySubagent: c,
      backgroundWorkItems: u,
      mcpServers: d,
      modelLookupModels: h
    } = e,
    p = SOn(n, s, o);
  if (!p) return;
  const f = s.data.conversationState,
    g = Me => GAn(f, Me),
    _ = p.additionalData?.composerData,
    b = kKl(p),
    y = Rts(b),
    S = pll(b),
    k = Bmv({
      bubbleData: p,
      resumeTargetComposerId: S
    }),
    w = dze(f, p),
    T = vll({
      hasConfirmedCloudIdentity: w !== void 0 && wc(w),
      taskTargetsCloud: y === "cloud"
    }),
    I = S === void 0 ? p.params?.model : void 0,
    A = w ? Uvf(f, w) ?? S : void 0,
    P = _?.composerId ?? w ?? a?.data.composerId,
    M = P ? g(P) : void 0,
    N = (w?.trim().length ?? 0) > 0 || (_?.composerId?.trim().length ?? 0) > 0,
    O = wKl({
      bubbleData: p,
      parentState: f,
      subagentHandle: a,
      hasRealSubagentHandle: l,
      latestTaskBySubagent: c,
      backgroundWorkItems: u,
      cloudChildRemoteStatus: e.cloudChildRemoteStatus
    }),
    U = hze(O),
    j = Xvf(O),
    $ = Pvw(O),
    H = p.additionalData?.terminationReason,
    W = (() => {
      const Me = j && !!M && Rmv({
        composerId: M,
        composerDataService: n,
        backgroundComposerDataService: i,
        reactiveHandle: "until-loaded"
      });
      if (M && (!j || Me)) {
        const Fe = n.getHandleIfLoadedReactive(M);
        if (Fe) return Fe;
      }
      return a;
    })(),
    z = ((_ ?? W?.data ?? a?.data)?.fullConversationHeadersOnly?.length ?? 0) > 0,
    K = dIt(W, {
      composerDataService: n,
      aiServerConfigService: r,
      mcpServers: d
    }),
    G = txi(W, p.toolCallId),
    Y = G && K !== void 0,
    Q = G ? Y ? !0 : M ? Rmv({
      composerId: M,
      composerDataService: n,
      backgroundComposerDataService: i
    }) : !1 : !1,
    X = !Q || !W ? !1 : K?.canApprove ? !0 : (CX(W, n)?.getPendingUserDecisionGroup()().length ?? 0) > 0,
    ee = W?.data.status === "aborted" && txi(W, p.toolCallId),
    te = N && T !== "provisional" || z,
    ie = bvw({
      childLifecycle: O,
      childComposerId: w,
      hasLinkedSubagentComposer: N,
      subagentHasViewableConversation: z,
      allowPendingToolApproval: Q,
      ownedHandleAborted: ee,
      bubbleHasError: p.error !== void 0 && !$Wk(e.cloudChildRemoteStatus)
    }),
    re = p.params?.name || "general-purpose",
    se = re === "best-of-n-runner",
    oe = re === "bugbot",
    le = re === "security-review",
    ce = oe || le,
    ae = Nvw({
      bubbleData: p,
      taskToolCallArgs: b,
      subagentHandle: a,
      cancelledBeforeStart: ie.cancelledBeforeStart,
      hasLinkedSubagentComposer: N,
      subagentHasViewableConversation: z,
      taskResumeTargetComposerId: S
    }),
    de = U && G ? wAs(W, U, t) : void 0,
    ue = yvw({
      childLifecycle: O,
      overlays: ie,
      handle: W,
      pendingApprovalSummary: K?.summary,
      currentActionLabel: de,
      taskStatus: $,
      taskTerminationReason: H,
      subagentDidStart: te,
      placementApproval: p.additionalData?.placementApproval,
      resumeRejectedBecauseAlreadyRunning: k,
      subagentTypeName: p.params?.name,
      parentTaskToolCallId: p.toolCallId,
      childConversationState: e.childConversationState,
      parentConversationState: e.parentConversationStatusFallbackEnabled ? f : void 0
    }),
    {
      indicatorMode: pe,
      indicatorHasUnread: me,
      indicatorMuted: fe
    } = Svw({
      childLifecycle: O,
      overlays: ie,
      statusText: ue,
      hasUnreadMessages: W?.data.hasUnreadMessages
    }),
    be = kvw({
      childLifecycle: O,
      overlays: ie,
      hasSubagentHandle: !!a,
      canShowAllowButton: X,
      pendingApprovalActionLabel: K?.actionLabel
    }),
    ge = wvw({
      overlays: ie,
      statusText: ue,
      childLifecycle: O
    }),
    _e = (() => {
      const Me = l ? a?.data.modelConfig : void 0,
        Fe = _?.modelConfig,
        we = !Me?.selectedModels?.length && Fe?.selectedModels?.length ? Fe : Me ?? Fe,
        $e = qvf({
          bestOfNModelName: se ? dvw(I) : void 0,
          resumeTargetSubagentId: S,
          subagentModelName: we?.modelName,
          taskParamModelName: I
        });
      return Gvf($e, h, se ? void 0 : we);
    })(),
    Ee = p.params?.subagentType?.trim(),
    ye = fll({
      subagentType: p.params?.subagentType,
      subagentName: p.params?.name
    }),
    Te = mll({
      modelLabel: _e,
      subagentTypeName: ye,
      isCustomSubagentType: Ee ? Ee === "custom" || Ee.startsWith("custom:") : void 0,
      customAgentModelName: Lvw(e.customAgentModelByName, ye, Ee, p.params?.name),
      exploreModelOverrideMode: e.exploreModelOverrideMode
    }),
    Ce = Ee === "explore",
    De = !e.hideModelIndicators && !oe && !le && Te.label.length > 0,
    Re = _?.chatGenerationUUID ?? a?.data.chatGenerationUUID;
  return {
    title: ae,
    status: ge,
    indicatorMode: pe,
    indicatorHasUnread: me,
    indicatorMuted: fe,
    model: De ? {
      label: Te.label,
      hoverModelName: Te.hoverText,
      disableHover: Te.hoverText.length === 0
    } : void 0,
    modelEditOpensExploreSettings: Ce,
    environment: y,
    isSelfHostedPlacement: b?.machine?.machine.case === "selfHostedWorker" || b?.machine?.machine.case === "selfHostedPool",
    actions: be,
    startupTipText: Tvw({
      overlays: ie,
      startupTipsEnabled: e.startupTipsEnabled,
      startupTipText: e.startupTipText,
      statusText: ue
    }) ? e.startupTipText : void 0,
    clickBlocked: Cvw({
      hasOpenableTarget: M !== void 0 && T !== "provisional"
    }),
    wiring: {
      toolCallId: p.toolCallId,
      childComposerId: w,
      taskReachedTerminalStatus: j,
      taskParamModelNameForDisplay: I,
      legacyFallbackComposerId: A,
      subagentComposerId: M,
      shouldOpenReviewSubagentToSide: ce,
      subagentTypeName: p.params?.name || void 0,
      chatGenerationUUID: Re,
      canApprovePending: X,
      childLifecycle: O
    }
  };
}
var Umv,
  jmv,
  TAs = L({
    "composerTaskCardModel.js"() {
      "use strict";

      E(), uie(), Lu(), mp(), CAs(), uze(), hvw(), pEt(), Aas(), oxi(), hbe(), TYt(), _Kl(), Zal(), rle(), Fbe(), Fmv(), Aas(), Avw(), Umv = "New subagent", jmv = "Resuming subagent";
    }
  });
function Fvw(t) {
  const {
    childComposerId: e
  } = t;
  return e === void 0 || !wc(e) ? void 0 : e_f({
    lifecycle: wKl({
      bubbleData: t.bubbleData,
      parentState: t.parentState,
      subagentHandle: void 0,
      hasRealSubagentHandle: !1,
      latestTaskBySubagent: t.latestTaskBySubagent,
      backgroundWorkItems: []
    }),
    hasLocalErrorPayload: !1
  }) ? e : void 0;
}
function Bvw(t) {
  const {
      bubbleData: e,
      parentState: n,
      taskComposerHandle: i
    } = t,
    r = wKl({
      bubbleData: e,
      parentState: n,
      subagentHandle: i,
      hasRealSubagentHandle: i !== void 0,
      latestTaskBySubagent: t.latestTaskBySubagent,
      backgroundWorkItems: t.backgroundWorkItems,
      cloudChildRemoteStatus: t.cloudChildRemoteStatus
    });
  if (!hze(r)) return;
  const s = Lvf({
    handle: i,
    parentTaskToolCallId: e.toolCallId,
    childConversationState: t.childConversationState,
    parentConversationState: n
  });
  return {
    runId: r.canonicalChildId ?? e.toolCallId,
    ...(s === void 0 ? {} : {
      status: s.text
    })
  };
}
function CKl(t) {
  return {
    conversationState: t?.conversationState.value,
    remoteStatus: Kvf({
      headerStatus: t?.status.value
    })
  };
}
function Uvw(t) {
  const e = () => t.countTaskCalls() ? t.headers() : [],
    n = vt(() => {
      const a = t.composer(),
        l = PFo(e, c => ({
          bubbleId: c.bubbleId,
          body: vt(() => {
            if (!a) return;
            const u = ws(() => a.conversationMap);
            return _2f(c, d => u[d]);
          })
        }));
      return {
        composer: a,
        list: l
      };
    }),
    i = () => n().composer?.conversationState,
    r = vt(() => {
      const a = i(),
        l = [];
      for (const u of n().list()) {
        const d = u.body();
        d !== void 0 && l.push(d.kind === "loaded" ? {
          kind: "loaded",
          bubbleId: u.bubbleId,
          bubbleData: d.bubbleData,
          childComposerId: dze(a, d.bubbleData)
        } : {
          ...d,
          bubbleId: u.bubbleId
        });
      }
      const c = [];
      for (let u = l.length - 1; u >= 0; u--) {
        const d = l[u];
        d.kind === "loaded" && c.push(d.bubbleData);
      }
      return {
        cards: l,
        latestTaskBySubagent: Vvf(a, c)
      };
    }),
    s = vt(() => {
      const a = i(),
        {
          cards: l,
          latestTaskBySubagent: c
        } = r(),
        u = new Set();
      for (const d of l) {
        const h = d.kind === "loaded" ? Fvw({
          bubbleData: d.bubbleData,
          parentState: a,
          childComposerId: d.childComposerId,
          latestTaskBySubagent: c
        }) : void 0;
        h !== void 0 && u.add(h);
      }
      return [...u].sort();
    }, [], {
      equals: dm
    }),
    o = PFo(s, a => {
      const [l, c] = Yt(CKl(void 0), {
        equals: (f, g) => f.conversationState === g.conversationState && f.remoteStatus === g.remoteStatus
      });
      let u;
      const d = new ei(),
        h = () => {
          const f = t.getAgentHeader(a);
          f !== u && (u = f, d.value = f?.conversationState.onChange(() => c(CKl(f)))), c(CKl(f));
        };
      h();
      const p = t.hydrateCloudChildHeader(a, h);
      return Zn(() => {
        p.dispose(), d.dispose();
      }), {
        childId: a,
        snapshot: l
      };
    });
  return vt(() => {
    const a = new Map(),
      l = i(),
      c = t.projectWorkGrouping(),
      {
        cards: u,
        latestTaskBySubagent: d
      } = r(),
      h = t.backgroundWorkItems(),
      p = new Map(o().map(f => [f.childId, f.snapshot]));
    for (const f of u) {
      let g;
      if (f.kind === "unloaded-active") {
        const _ = zWk({
          parentState: l,
          parentTaskToolCallId: f.parentTaskToolCallId
        });
        if (!hze(_)) continue;
        const b = Lvf({
            handle: void 0,
            parentTaskToolCallId: f.parentTaskToolCallId,
            parentConversationState: l
          }),
          y = _.canonicalChildId ?? f.runId;
        g = b === void 0 ? {
          runId: y
        } : {
          runId: y,
          status: b.text
        };
      } else {
        const _ = f.childComposerId === void 0 ? void 0 : p.get(f.childComposerId)?.();
        g = Bvw({
          bubbleData: f.bubbleData,
          parentState: l,
          taskComposerHandle: f.childComposerId === void 0 || wc(f.childComposerId) ? void 0 : t.getTaskComposerHandle(f.childComposerId),
          latestTaskBySubagent: d,
          backgroundWorkItems: h,
          childConversationState: _?.conversationState,
          cloudChildRemoteStatus: _?.remoteStatus
        });
      }
      g !== void 0 && a.set(f.bubbleId, c ? g : {
        runId: g.runId
      });
    }
    return a;
  }, new Map(), {
    equals: Izg
  });
}
var jvw = L({
  "composerWorkGroupRunningTasks.js"() {
    "use strict";

    E(), _i(), mp(), ho(), Ve(), sds(), pEt(), oxi(), rle(), Fbe(), hLn(), TAs();
  }
});
function $vw(t) {
  const e = t.getBubble(t.primaryBubbleId)?.text ?? "";
  if (e.trim().length > 0) return e;
  const n = Array.from(new Set(t.fallbackBubbleIds)).reverse();
  for (const i of n) {
    const r = t.getBubble(i);
    if (r === void 0 || r.capabilityType !== void 0) continue;
    const s = r.text ?? "";
    if (s.trim().length > 0) return s;
  }
  return e;
}
var Hvw = L({
  "composerMessageCopyText.js"() {
    "use strict";

    E(), KI();
  }
});
function Wvw(t, e) {
  let n = 0;
  for (const i of e) n += i.length;
  return t.length * 2 + e.length * 32 + n * 96;
}
function TKl(t, e) {
  return `${t}\0${e}`;
}
function Gvw() {
  return qmv ??= new Wmv(Gmv), qmv;
}
var $mv,
  Hmv,
  Wmv,
  Gmv,
  qmv,
  qvw = L({
    "vscodeCodeTokenCache.js"() {
      "use strict";

      E(), Ey(), $mv = 8, Hmv = 1 / 4, Wmv = class {
        constructor(t) {
          this.maxBytes = t, this.entries = new Map(), this.streamingKeys = [], this.colorMap = null, this.bytes = 0;
        }
        get(t, e, n) {
          this.syncColorMap();
          const i = TKl(t, n),
            r = this.entries.get(i);
          if (r !== void 0) {
            if (r.tokenizationSupport !== e) {
              this.remove(i);
              return;
            }
            return this.entries.delete(i), this.entries.set(i, r), r;
          }
        }
        findStreamingPrefix(t, e, n) {
          this.syncColorMap();
          let i;
          for (const r of this.streamingKeys) {
            const s = this.entries.get(r);
            s !== void 0 && s.languageId === t && s.tokenizationSupport === e && s.committedCode.length > (i?.committedCode.length ?? 0) && n.startsWith(s.committedCode) && (i = s);
          }
          return i;
        }
        set(t, e) {
          this.syncColorMap();
          const n = Wvw(t.code, t.lines);
          if (n > this.maxBytes * Hmv) return;
          e.previous !== void 0 && this.remove(TKl(e.previous.languageId, e.previous.code));
          const i = TKl(t.languageId, t.code);
          this.remove(i), this.entries.set(i, {
            ...t,
            bytes: n
          }), this.bytes += n, e.streaming && (this.streamingKeys.push(i), this.streamingKeys.length > $mv && this.streamingKeys.shift());
          for (const r of this.entries.keys()) {
            if (this.bytes <= this.maxBytes) break;
            this.remove(r);
          }
        }
        remove(t) {
          const e = this.entries.get(t);
          if (e === void 0) return;
          this.entries.delete(t), this.bytes -= e.bytes;
          const n = this.streamingKeys.indexOf(t);
          n !== -1 && this.streamingKeys.splice(n, 1);
        }
        syncColorMap() {
          const t = HI.getColorMap();
          t !== this.colorMap && (this.colorMap = t, this.entries.clear(), this.streamingKeys.length = 0, this.bytes = 0);
        }
      }, Gmv = 8 * 1024 * 1024;
    }
  }),
  kOn,
  zmv,
  EKl,
  EAs,
  gFi = L({
    "composerDiffScopeService.js"() {
      "use strict";

      E(), Rt(), hu(), Ve(), Un(), kt(), er(), kOn = Qn("composerDiffScopeService"), zmv = 256, EKl = 128, EAs = class extends at {
        constructor(t) {
          super(), this.storageService = t, this.contentCache = new Mv(zmv), this.contentInflight = new Map(), this.scopeCache = new Mv(EKl), this.summaryCache = new Mv(EKl);
        }
        async getContent(t) {
          const e = this.contentCache.get(t);
          if (e !== void 0) return e;
          const n = this.contentInflight.get(t);
          if (n) return n;
          const i = this.storageService.cursorDiskKVGet(t).then(r => (this.contentInflight.delete(t), r !== void 0 && this.contentCache.set(t, r), r)).catch(r => {
            throw this.contentInflight.delete(t), r;
          });
          return this.contentInflight.set(t, i), i;
        }
        async hydrateOne(t) {
          const [e, n] = await Promise.all([t.beforeContentId ? this.getContent(t.beforeContentId) : Promise.resolve(void 0), t.afterContentId ? this.getContent(t.afterContentId) : Promise.resolve(void 0)]);
          return {
            beforeContent: e,
            afterContent: n,
            precomputedDiff: t.precomputedDiff
          };
        }
        hydrateEditDisplay(t) {
          return this.hydrateOne(t);
        }
        async hydrateEditDisplays(t) {
          const e = await Promise.all(t.map(async n => [n.callId, await this.hydrateOne(n)]));
          return new Map(e);
        }
        async getContentsByIds(t) {
          const e = [...new Set(t)],
            n = await Promise.all(e.map(async r => [r, await this.getContent(r)])),
            i = new Map();
          for (const [r, s] of n) s !== void 0 && i.set(r, s);
          return i;
        }
        scopeCacheKey(t, e, n) {
          return `${t}|${e}|${n8r(n)}`;
        }
        resolveScope(t, e, n) {
          const i = this.scopeCacheKey(t, e, n),
            r = this.scopeCache.get(i);
          if (r) return r;
          const s = xCa(n);
          return this.scopeCache.set(i, s), s;
        }
        resolveScopeSummary(t, e, n) {
          const i = this.scopeCacheKey(t, e, n),
            r = this.scopeCache.get(i);
          if (r) return r.summary;
          const s = this.summaryCache.get(i);
          if (s) return s;
          const o = ICa(n);
          return this.summaryCache.set(i, o), o;
        }
        clear() {
          this.contentCache.clear(), this.contentInflight.clear(), this.scopeCache.clear(), this.summaryCache.clear();
        }
      }, EAs = Ae([F(0, yi)], EAs), Cn(kOn, EAs, 1);
    }
  });
function yJt(t) {
  return t.altKey === !0 || t.button === 1 ? !0 : vr ? t.metaKey === !0 : t.ctrlKey === !0;
}
var IAs = L({
  "projectConversationClickSplit.js"() {
    "use strict";

    E(), Ri();
  }
});
function zvw(t) {
  switch (t) {
    case "pending":
      return sF.PENDING;
    case "in_progress":
      return sF.IN_PROGRESS;
    case "completed":
      return sF.COMPLETED;
    case "cancelled":
      return sF.CANCELLED;
    default:
      return sF.PENDING;
  }
}
function xAs(t) {
  return new jAe({
    id: t.id,
    content: t.content,
    status: zvw(t.status),
    dependencies: t.dependencies
  });
}
function Vvw(t, e) {
  const n = new UAe({
    args: new Ngn({
      path: t?.targetFile,
      offset: t?.offset,
      limit: t?.limit
    })
  });
  return e && (n.result = new qke({
    result: {
      case: "success",
      value: {
        output: {
          case: "content",
          value: e.contents || ""
        },
        totalLines: e.totalLinesInFile
      }
    }
  })), {
    case: "readToolCall",
    value: n
  };
}