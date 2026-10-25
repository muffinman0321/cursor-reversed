function jqt(e) {
  const t = e?.trim();
  return t !== void 0 && t.length > 0 ? t : void 0;
}
function xb_(e) {
  if (e === void 0) return;
  const t = jqt(e.displayLabel),
    n = jqt(e.resourceUrl),
    i = jqt(e.subscriptionId);
  if (!(t === void 0 && n === void 0 && i === void 0)) return {
    ...(t !== void 0 ? {
      displayLabel: t
    } : {}),
    ...(n !== void 0 ? {
      resourceUrl: n
    } : {}),
    ...(i !== void 0 ? {
      subscriptionId: i
    } : {})
  };
}
function r1t(e) {
  const t = jqt(e.title),
    n = jqt(e.taskId),
    i = e.backgroundTaskCompletionCount !== void 0 && Number.isInteger(e.backgroundTaskCompletionCount) && e.backgroundTaskCompletionCount > 0 ? e.backgroundTaskCompletionCount : void 0,
    r = e.suppressUIDisplay === !0,
    s = e.subscriptionSource !== void 0 && e.subscriptionSource !== kte.UNSPECIFIED ? e.subscriptionSource : void 0,
    o = jqt(e.url),
    a = xb_(e.subscriptionEventDisplay);
  return {
    ...(t !== void 0 ? {
      title: t
    } : {}),
    ...(n !== void 0 ? {
      taskId: n
    } : {}),
    ...(i !== void 0 ? {
      backgroundTaskCompletionCount: i
    } : {}),
    ...(r ? {
      suppressUIDisplay: !0
    } : {}),
    ...(s !== void 0 ? {
      subscriptionSource: s
    } : {}),
    ...(o !== void 0 ? {
      url: o
    } : {}),
    ...(a !== void 0 ? {
      subscriptionEventDisplay: a
    } : {})
  };
}
function C5n(e) {
  return e.title === void 0 && e.taskId === void 0 && e.backgroundTaskCompletionCount === void 0 && e.suppressUIDisplay !== !0 && (e.subscriptionSource === void 0 || e.subscriptionSource === kte.UNSPECIFIED) && e.url === void 0 && e.subscriptionEventDisplay === void 0;
}
function ait(e) {
  return e !== void 0 && e !== Jp.UNSPECIFIED;
}
function Ab_(e) {
  switch (e) {
    case kte.SLACK:
      return "slack";
    case kte.GITHUB:
      return "github";
    case kte.LINEAR:
      return "linear";
    case kte.ORIGIN:
      return "origin";
    case void 0:
    case kte.UNSPECIFIED:
      return;
    default:
      return "subscription";
  }
}
function Rb_(e, t) {
  if (!ait(e)) return;
  const n = Jp[e];
  if (!G__(n)) return;
  const {
    label: i,
    ...r
  } = V__(n, {
    title: t?.title,
    url: t?.url,
    subscriptionSource: Ab_(t?.subscriptionSource),
    subscriptionDisplayLabel: t?.subscriptionEventDisplay?.displayLabel
  });
  return {
    action: i,
    ...r
  };
}
function Mb_(e) {
  const t = e?.action;
  if (t?.case !== "userMessageAction") return;
  const n = t.value.userMessage;
  if (!n) return;
  const i = n.simulatedMsgReason;
  if (!ait(i)) return;
  const r = n.simulatedMessageMetadata,
    s = r !== void 0 ? E5n({
      title: r.title,
      taskId: r.taskId,
      subscriptionSource: r.subscriptionSource,
      url: r.url,
      subscriptionEventDisplay: r.subscriptionEventDisplay
    }) : void 0;
  return {
    simulatedMsgReason: i,
    ...(s !== void 0 ? {
      simulatedMessageMetadata: s
    } : {})
  };
}
function XJi(e, t) {
  if (e === void 0) return t?.defaultToEmpty === !0 ? {} : void 0;
  const n = r1t(e);
  if (t?.includeWhenEmpty === !0 || !C5n(n)) return n;
}
function xZ(e, t, n) {
  if (!ait(e)) return;
  const i = XJi(t, {
    includeWhenEmpty: n?.includeEmptyMetadata,
    defaultToEmpty: n?.defaultToEmptyMetadata
  });
  return {
    isSimulatedMsg: !0,
    simulatedMsgReason: e,
    ...(i !== void 0 ? {
      simulatedMessageMetadata: i
    } : {})
  };
}
function Db_(e, t) {
  if (e === void 0 && t === void 0) return;
  const n = r1t({
    ...(t !== void 0 ? r1t(t) : {}),
    ...(e !== void 0 ? r1t(e) : {})
  });
  return C5n(n) ? void 0 : n;
}
function T5n(e, t) {
  const n = e !== void 0 ? r1t(e) : void 0;
  if (n !== void 0 && !C5n(n)) return n;
  const i = t !== void 0 ? r1t(t) : void 0;
  if (i !== void 0 && !C5n(i)) return i;
}
function E5n(e) {
  if (e === void 0) return;
  const t = r1t(e);
  return C5n(t) ? void 0 : t;
}
var pNe = W({
  "simulatedMessageMetadataUtils.js"() {
    "use strict";

    I(), Md(), a_();
  }
});
function Pb_(e) {
  const t = e?.trim();
  return t !== void 0 && t.length > 0 ? t : void 0;
}
function Twh(e) {
  if (e === void 0) return;
  const t = Pb_(e.senderName);
  if (!(t === void 0 && e.isDirectlyAddressed === void 0)) return {
    ...(t !== void 0 ? {
      senderName: t
    } : {}),
    ...(e.isDirectlyAddressed !== void 0 ? {
      isDirectlyAddressed: e.isDirectlyAddressed
    } : {})
  };
}
var Lb_ = W({
  "slackThreadContextUtils.js"() {
    "use strict";

    I();
  }
});
function Nb_(e, t) {
  return e === "pending" || e === "loading" || e === "running" || e === void 0 && t === "loading";
}
var O0o = W({
  "subagentStatusDisplay.js"() {
    "use strict";

    I(), mi(), mi();
  }
});
function Ob_(e) {
  switch (e) {
    case "required":
      return Fwh;
    case "denied":
      return Bwh;
    default:
      {
        const t = e;
        throw new Error(`Unhandled placement approval: ${String(t)}`);
      }
  }
}
function Ewh(e) {
  return e === void 0 ? Owh : Ob_(e);
}
function F0o(e) {
  const t = e?.data.subagentInfo?.toolCallIdHistory;
  if (t) for (let i = t.length - 1; i >= 0; i--) {
    const r = t[i]?.trim();
    if (r) return r;
  }
  return e?.data.subagentInfo?.toolCallId?.trim() || void 0;
}
function I5n(e, t) {
  const n = F0o(e);
  return t === void 0 || n === void 0 || n === t;
}
function Iwh(e, t) {
  const n = e?.data;
  return t || n?.status === "generating" || n?.isContinuationInProgress === !0 || n?.status !== "aborted" && (n?.generatingBubbleIds?.length ?? 0) > 0;
}
function Fb_(e) {
  return e !== void 0 && e.data.status === "none";
}
function Bb_(e) {
  return Iwh(e.handle, e.serviceReportsGenerating === !0) ? !0 : e.hasRealSubagentHandle && Fb_(e.handle);
}
function mNe(e) {
  return e === "pending" || e === "loading" || e === "running";
}
function Ub_(e) {
  return Iwh(e.handle, !1) ? Hb_({
    handle: e.handle,
    parentTaskToolCallId: e.parentTaskToolCallId,
    requireKnownOwner: e.hasLinkedSubagentComposer === !0
  }) : e.toolStatus !== "loading" || e.hasLinkedSubagentComposer ? !1 : e.taskStatus === void 0 || mNe(e.taskStatus);
}
function $b_(e) {
  return Ub_(e) ? !0 : e.hasLinkedSubagentComposer === !0 && e.handle === void 0 && mNe(e.taskStatus);
}
function Hb_(e) {
  if (!e.requireKnownOwner) return I5n(e.handle, e.parentTaskToolCallId);
  const t = F0o(e.handle);
  return t !== void 0 && e.parentTaskToolCallId !== void 0 && t === e.parentTaskToolCallId;
}
function ZJi(e) {
  return e?.trim() || void 0;
}
function xwh(e) {
  return B0o(e)?.text;
}
function B0o(e) {
  if (!e?.length) return;
  let t,
    n = Number.NEGATIVE_INFINITY;
  for (const i of e) {
    const r = ZJi(i?.step);
    r && i.messageIndex >= n && (t = r, n = i.messageIndex);
  }
  if (t !== void 0) return {
    text: t,
    messageIndex: n
  };
}
function Awh(e) {
  return e.replace(/\n/g, "");
}
function U0o(e, t) {
  if (!t) return;
  const n = e?.communicateUpdateStatesByParentToolCallId;
  if (!n) return;
  const i = Awh(t);
  if (n instanceof Map) return n.get(t) ?? n.get(i);
  const r = n;
  return r[t] ?? r[i];
}
function $0o(e, t) {
  const n = B0o(e);
  return n === void 0 ? void 0 : {
    key: `${t}:${e?.length ?? 0}:${n.messageIndex}:${n.text}`,
    step: n.text,
    messageIndex: n.messageIndex
  };
}
function Wb_(e) {
  return $0o(e?.communicateUpdateHistory, "unscoped");
}
function Rwh(e, t) {
  const n = Wb_(e);
  if (t !== void 0) {
    const l = U0o(e, t);
    return $0o(l?.history, `scoped:${Awh(t)}`) ?? n;
  }
  let i = n,
    r = 0;
  const s = e?.communicateUpdateStatesByParentToolCallId;
  if (!s) return i;
  const o = (l, u, h) => {
      const p = $0o(u?.history, `scoped:${l}`);
      p !== void 0 && (i === void 0 || (p.messageIndex ?? 0) > (i.messageIndex ?? 0) || (p.messageIndex ?? 0) === (i.messageIndex ?? 0) && h > r) && (i = p, r = h);
    },
    a = s instanceof Map ? s.entries() : Object.entries(s);
  let c = 1;
  for (const [l, u] of a) o(l, u, c++);
  return i;
}
function H0o(e, t) {
  const n = U0o(e, t);
  if (!n) return;
  const i = xwh(n.history),
    r = ZJi(n.completedSubtitle);
  return i || r ? {
    currentStep: i,
    completedSubtitle: r
  } : void 0;
}
function Mwh(e) {
  const t = xwh(e?.communicateUpdateHistory),
    n = ZJi(e?.communicateUpdateCompletedSubtitle);
  return t || n ? {
    currentStep: t,
    completedSubtitle: n
  } : void 0;
}
function Gb_(e, t) {
  if (!e) return;
  if (t) return H0o(e.data.conversationState, t);
  const n = F0o(e);
  return n ? H0o(e.data.conversationState, n) ?? Mwh(e.data.conversationState) : Mwh(e.data.conversationState);
}
function Dwh(e) {
  const t = e.childConversationState ?? e.handle?.data.conversationState,
    n = Rwh(t, e.parentTaskToolCallId),
    i = U0o(e.parentConversationState, e.parentTaskToolCallId);
  return (n === void 0 ? void 0 : {
    text: n.step,
    messageIndex: n.messageIndex ?? 0
  }) ?? B0o(i?.history);
}
function jb_(e, t) {
  return t === "aborted" || e === "cancelled" ? "Stopped" : e === "skipped" ? "Skipped" : e === "rejected" ? "Rejected" : mNe(e) ? "Stopped" : "Completed";
}
function Vb_(e, t, n, i, r) {
  if (!(n !== "error" && t !== "error")) return i || e?.currentStep || e?.completedSubtitle ? JJi : Ewh(r);
}
function Pwh(e, t, n, i, r) {
  const s = Vb_(e, t, n, i, r);
  if (s) return s;
  const o = jb_(t, n);
  return o === "Completed" && (t === "success" || n === "completed") ? "Completed" : e?.completedSubtitle ?? (o === "Completed" ? e?.currentStep : void 0) ?? o;
}
function Lwh(e) {
  if (e.allowPendingToolApproval) return e.pendingApprovalSummary?.trim() || "Waiting for approval";
  if (e.isCancelledBeforeStart) return "Cancelled";
  const t = I5n(e.handle, e.parentTaskToolCallId),
    n = e.isActive ? Rwh(e.childConversationState, e.parentTaskToolCallId) : void 0,
    i = Gb_(e.handle, e.parentTaskToolCallId) ?? (n === void 0 ? void 0 : {
      currentStep: n.step
    }) ?? H0o(e.parentConversationState, e.parentTaskToolCallId);
  if (e.parentTaskToolCallId !== void 0 && !t && !e.isActive) return Pwh(i, e.taskStatus, e.taskTerminationReason, e.subagentDidStart, e.placementApproval);
  const r = e.handle;
  return e.isActive ? isu({
    currentStep: i?.currentStep,
    currentActionLabel: e.parentTaskToolCallId === void 0 || t ? ZJi(e.currentActionLabel) : void 0,
    subagentTypeName: e.subagentTypeName ?? r?.data.subagentInfo?.subagentTypeName,
    emptyActiveStatus: e.emptyActiveStatus
  }) : e.subAgentIsAborted && t || e.subAgentWasExplicitlyCancelled && t || r?.data.status === "aborted" && t ? "Stopped" : Pwh(i, e.taskStatus, e.taskTerminationReason, e.subagentDidStart, e.placementApproval);
}
var Nwh,
  QJi,
  Owh,
  JJi,
  Fwh,
  Bwh,
  W7e = W({
    "subagentTaskStatusLine.js"() {
      "use strict";

      I(), mi(), O0o(), Nwh = "Thinking", QJi = "Starting up", Owh = "Couldn't start", JJi = "Stopped with error", Fwh = "Approval required", Bwh = "Approval denied";
    }
  });
function qb_(e) {
  const t = e?.subagentStates,
    n = t ? t instanceof Map ? Array.from(t) : Object.entries(t) : [],
    i = n.map(([s, o]) => o.cloudSubagent?.bcId?.trim() || o.firstClassBcId?.trim() || s),
    r = e?.subagentStateRefs;
  if (r) {
    const s = new Set(n.map(([a]) => a)),
      o = r instanceof Map ? Array.from(r.keys()) : Object.keys(r);
    for (const a of o) s.has(a) || i.push(a);
  }
  return i;
}
function zb_(e, t) {
  const n = t?.trim();
  return !n || !e ? void 0 : (e instanceof Map ? e.get(n) : e[n])?.subagentId?.trim() || void 0;
}
function W0o(e, t) {
  const n = t?.trim();
  if (!n) return;
  const i = e?.subagentRunsByParentToolCallId;
  if (i) return i instanceof Map ? i.get(n) : i[n];
}
function x5n(e, t) {
  const n = G0o(e, t);
  return n?.cloudSubagent?.bcId?.trim() || n?.firstClassBcId?.trim() || t;
}
function Kb_(e, t) {
  const n = e?.subagentStates;
  if (!n) return;
  const i = n instanceof Map ? n.entries() : Object.entries(n);
  for (const [r, s] of i) if (r !== t && (s.cloudSubagent?.bcId?.trim() === t || s.firstClassBcId?.trim() === t)) return r;
}
function G0o(e, t) {
  const n = e?.subagentStates;
  if (!n) return;
  const i = n instanceof Map ? n.get(t) : n[t];
  return i !== void 0 ? i : Yb_(e, t);
}
function Yb_(e, t) {
  const n = e?.subagentStates;
  if (!n) return;
  const i = n instanceof Map ? n.values() : Object.values(n);
  for (const r of i) if (r.cloudSubagent?.bcId?.trim() === t || r.firstClassBcId?.trim() === t) return r;
}
function Xb_(e) {
  const t = new Map(),
    n = e?.subagentStates;
  if (!n) return t;
  const i = n instanceof Map ? n.entries() : Object.entries(n);
  for (const [r, s] of i) {
    t.set(r, s);
    for (const o of [s.cloudSubagent?.bcId?.trim(), s.firstClassBcId?.trim()]) o && !t.has(o) && t.set(o, s);
  }
  return t;
}
function Zb_(e, t) {
  const n = Xb_(e),
    i = new Map();
  for (const r of t) {
    const s = n.get(r);
    i.set(r, s?.cloudSubagent?.bcId?.trim() || s?.firstClassBcId?.trim() || r);
  }
  return i;
}
var Qb_,
  cit = W({
    "subagentCanonicalIds.js"() {
      "use strict";

      I(), Md(), Qb_ = new Set([UI.RUNNING, UI.BACKGROUNDED]);
    }
  });
function Jb_(e) {
  return {
    modelName: e ?? A5n,
    maxMode: !1
  };
}
function ey_(e) {
  return e?.selectedModels === void 0 || e.selectedModels === null || e.selectedModels.length === 0;
}
function Uwh(e) {
  return e ? e.maxMode !== !0 && ey_(e) : !0;
}
function ty_(e, t) {
  return Uwh(e) && t && !Uwh(t) ? t : e;
}
var A5n,
  j0o = W({
    "standaloneOpenModelConfig.js"() {
      "use strict";

      I(), A5n = "composer-1";
    }
  });
function eer(e, t, n, i, r) {
  const s = (...u) => {
      const p = e.getComposerBubble(t, n)?.toolFormerData;
      p && "additionalData" in p && p.additionalData && "composerData" in p.additionalData && p.additionalData.composerData && p.additionalData.composerData.modelConfig && e.updateComposerBubbleSetStore(t, n, g => {
        g("toolFormerData", "additionalData", "composerData", ...u);
      });
    },
    o = Q5(Jb_(r), i),
    a = () => {
      const h = e.getComposerBubble(t, n)?.toolFormerData;
      if (h && "additionalData" in h && h.additionalData) {
        const p = h.additionalData;
        if ("composerData" in p && p.composerData) {
          const g = p.composerData;
          return g.modelConfig && g.capabilities ? g : o;
        }
        if ("subagentComposerId" in p && p.subagentComposerId) {
          const g = e.getHandleIfLoadedReactive?.(p.subagentComposerId) ?? e.getHandleIfLoaded?.(p.subagentComposerId);
          if (g) try {
            return g.data;
          } catch {
            return o;
          }
        }
      }
      return o;
    },
    c = DMe() ? He(a) : a;
  return new $wh(c, s);
}
var $wh,
  Vqt = W({
    "bubbleComposerDataHandle.js"() {
      "use strict";

      I(), ti(), If(), j0o(), j0o(), $wh = class {
        constructor(e, t) {
          this.setData = (...n) => {
            this.writeToBubble(...n);
          }, this.readFromBubble = e, this.writeToBubble = t;
        }
        get composerId() {
          return this.readFromBubble().composerId;
        }
        get data() {
          return this.readFromBubble();
        }
        async restore() {}
      };
    }
  });
function V0o(e) {
  return hQf(e?.resume);
}
function Hwh(e, t, n) {
  const i = mQf(e, t, n?.maxMode);
  if (i === A5n) return "";
  if (i) return i;
  const r = n?.selectedModels?.[0];
  return r ? HOs({
    modelId: r.modelId,
    parameters: r.parameters
  }, t, n.maxMode) : "";
}
function ny_(e) {
  return e === "explore" ? "Explorer" : e.replace(/([a-z])([A-Z])/g, "$1-$2").split("-").map(t => t.charAt(0).toUpperCase() + t.slice(1).toLowerCase()).join(" ");
}
var q0o,
  z0o,
  Wwh,
  ter = W({
    "taskSubagentModelDisplay.js"() {
      "use strict";

      I(), mi(), Vqt(), q0o = Qru, z0o = Zru, Wwh = pQf;
    }
  });
function Gwh(e, t, n) {
  const i = t.additionalData?.subagentComposerId?.trim();
  if (i) return i;
  const r = t.additionalData?.composerData?.composerId?.trim();
  if (r) return r;
  const s = t.toolCall,
    o = (s?.tool.case === "taskToolCall" ? s.tool.value.cloudAgentBcId?.trim() : void 0) || t.result?.cloudAgentBcId?.trim();
  if (o) return o;
  const a = zb_(n !== void 0 ? n.subagentRuns : e?.subagentRunsByParentToolCallId, t.toolCallId);
  if (a) return a;
  const c = s?.tool.case === "taskToolCall" ? s.tool.value.args?.agentId?.trim() : void 0;
  if (c) return c;
  const l = t.result?.agentId?.trim();
  if (l) return l;
  if (s?.tool.case === "taskToolCall") return V0o(s.tool.value.args);
}
function gNe(e, t) {
  const n = Gwh(e, t);
  return n === void 0 ? void 0 : x5n(e, n);
}
function iy_(e, t) {
  if (e === t) return !0;
  if (e.size !== t.size) return !1;
  for (const [n, i] of e) if (!t.has(n) || t.get(n) !== i) return !1;
  return !0;
}
function jwh(e) {
  const t = e.data,
    n = t.fullConversationHeadersOnly ?? [],
    i = t.conversationMap,
    r = [];
  for (let s = n.length - 1; s >= 0; s--) {
    const o = i[n[s].bubbleId]?.toolFormerData;
    o?.tool === ct.TASK_V2 && r.push(o);
  }
  return Vwh(t.conversationState, r);
}
function Vwh(e, t) {
  const n = [];
  for (const s of t) {
    const o = Gwh(e, s);
    o !== void 0 && n.push({
      rawTargetId: o,
      toolCallId: s.toolCallId
    });
  }
  const i = Zb_(e, n.map(s => s.rawTargetId)),
    r = new Map();
  for (const s of n) {
    const o = i.get(s.rawTargetId) ?? s.rawTargetId;
    r.has(o) || r.set(o, s.toolCallId);
  }
  return r;
}
var s1t = W({
  "taskSubagentRecencyIndex.js"() {
    "use strict";

    I(), uu(), cit(), ter();
  }
});
function qwh(e) {
  switch (e.headerStatus) {
    case "in_progress":
      return "running";
    case "done":
      return "finished";
    case "error":
      return "failed";
    case "needs_attention":
    case void 0:
      return "unknown";
    default:
      return e.headerStatus;
  }
}
function ry_(e) {
  return e === "finished" || e === "failed";
}
function sy_(e) {
  return e === "running" || e === "finished";
}
var ner = W({
  "cloudSubagentRemoteStatus.js"() {
    "use strict";

    I();
  }
});
function zwh(e) {
  return e.hasConfirmedCloudIdentity ? "confirmed" : e.taskTargetsCloud ? "provisional" : "none";
}
function K0o(e) {
  return e.additionalData?.backgrounded === !0 || e.result?.isBackground === !0 ? !0 : e.toolCall?.tool.case === "taskToolCall" && e.toolCall.tool.value.result?.result?.case === "success" && e.toolCall.tool.value.result.result.value.isBackground === !0;
}
function Y0o(e) {
  return e?.backgroundCompletionStatus !== void 0 || e?.terminationReason !== void 0;
}
function oy_(e) {
  return !e.currentIsActive && e.durableRunIsActive && Y0o(e.currentAdditionalData);
}
function Kwh(e, t) {
  return t ? e.some(n => n.kind === "subagent" && (n.id === t || n.subagentComposerId === t)) : !1;
}
function ay_(e) {
  return e.status === "needs_attention" || e.status === "error" ? !1 : e.status === "in_progress" ? !0 : e.status === "done" && Im(e.subagentId) ? !1 : e.hasLiveActivity;
}
function fNe(e) {
  return e.phase === "starting" || e.phase === "running";
}
function Ywh(e) {
  return e.phase === "succeeded" || e.phase === "failed" || e.phase === "cancelled" || e.phase === "superseded";
}
function cy_(e, t) {
  if (!Y0o(e)) return;
  const n = e?.backgroundCompletionStatus,
    i = e?.terminationReason;
  return n === "error" || i === "error" ? {
    phase: "failed",
    canonicalChildId: t
  } : n === "aborted" || i === "aborted" ? {
    phase: "cancelled",
    canonicalChildId: t
  } : {
    phase: "succeeded",
    canonicalChildId: t
  };
}
function Xwh(e, t) {
  switch (e) {
    case UI.SUCCESS:
      return {
        phase: "succeeded",
        canonicalChildId: t
      };
    case UI.ERROR:
      return {
        phase: "failed",
        canonicalChildId: t
      };
    case UI.ABORTED:
      return {
        phase: "cancelled",
        canonicalChildId: t
      };
    case UI.RUNNING:
    case UI.BACKGROUNDED:
      return t ? {
        phase: "running",
        canonicalChildId: t
      } : {
        phase: "starting"
      };
    case UI.UNSPECIFIED:
      return;
    default:
      return e;
  }
}
function Zwh(e, t) {
  const n = e.additionalData?.status,
    i = e.status;
  if (n === "error" || i === "error" || e.error !== void 0) return {
    phase: "failed",
    canonicalChildId: t
  };
  if (n === "cancelled" || n === "rejected" || i === "cancelled") return {
    phase: "cancelled",
    canonicalChildId: t
  };
  if (n === "skipped" || n === "success" || i === "completed") return {
    phase: "succeeded",
    canonicalChildId: t
  };
}
function ly_(e) {
  const t = W0o(e.parentState, e.parentTaskToolCallId),
    n = t?.subagentId?.trim() || void 0,
    i = t === void 0 ? void 0 : Xwh(t.status, n);
  return i !== void 0 ? i : n ? {
    phase: "running",
    canonicalChildId: n
  } : {
    phase: "starting"
  };
}
function Qwh(e) {
  const t = gNe(e.parentState, e.bubbleData),
    n = Kwh(e.backgroundWorkItems, t) || e.ownedHandleIsActive === !0;
  return uy_({
    lifecycle: hy_({
      ...e,
      canonicalChildId: t,
      liveActivityEvidence: n
    }),
    canonicalChildId: t,
    cloudChildRemoteStatus: e.cloudChildRemoteStatus,
    remoteStatusCanSettle: e.bubbleData.additionalData?.coordinatorWorker !== !0
  });
}
function Jwh(e) {
  return e.lifecycle.phase === "failed" || fNe(e.lifecycle) || e.hasLocalErrorPayload;
}
function uy_(e) {
  const {
    canonicalChildId: t,
    cloudChildRemoteStatus: n,
    lifecycle: i
  } = e;
  return !t || n === void 0 ? i : n === "running" ? i.phase === "failed" ? {
    phase: "running",
    canonicalChildId: t
  } : i : !e.remoteStatusCanSettle || !ry_(n) || !fNe(i) ? i : {
    phase: n === "failed" ? "failed" : "succeeded",
    canonicalChildId: t
  };
}
function dy_(e) {
  const t = e.toolCall?.tool.case === "taskToolCall" ? e.toolCall.tool.value.args : void 0;
  return kmo(t) === "cloud";
}
function hy_(e) {
  const {
      bubbleData: t,
      canonicalChildId: n,
      liveActivityEvidence: i,
      parentState: r
    } = e,
    s = dy_(t),
    o = h => {
      const p = zwh({
        hasConfirmedCloudIdentity: Im(h),
        taskTargetsCloud: s
      });
      return p === "confirmed" || i ? {
        phase: "running",
        canonicalChildId: h
      } : p === "provisional" ? {
        phase: "starting"
      } : {
        phase: "cancelled",
        canonicalChildId: h
      };
    },
    a = cy_(t.additionalData, n);
  if (a) return a;
  const c = W0o(r, t.toolCallId);
  if (c?.status !== void 0) {
    const h = n ?? (c.subagentId?.trim() || void 0),
      p = Xwh(c.status, h);
    if (p && (p.phase === "succeeded" || p.phase === "failed" || p.phase === "cancelled")) return p;
    if (p && fNe(p)) return p.phase === "running" && h ? o(h) : p;
  }
  if (n && !e.isLatestInvocationForChild) return {
    phase: "superseded",
    canonicalChildId: n
  };
  if (n && i) return {
    phase: "running",
    canonicalChildId: n
  };
  const l = K0o(t);
  if (!n) {
    if (t.status === "loading" || t.additionalData?.status === "pending" || t.additionalData?.status === "loading" || t.additionalData?.status === "running" || t.additionalData?.status === void 0) return {
      phase: "starting"
    };
    const h = Zwh(t, void 0);
    return h || {
      phase: "starting"
    };
  }
  if (l) return o(n);
  const u = Zwh(t, n);
  return u || (t.status === "loading" || t.additionalData?.status === "pending" || t.additionalData?.status === "loading" || t.additionalData?.status === "running" ? o(n) : {
    phase: "starting",
    canonicalChildId: n
  });
}