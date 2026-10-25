function HAn(t) {
  const e = t?.trim();
  return e !== void 0 && e.length > 0 ? e : void 0;
}
function fWk(t) {
  if (t === void 0) return;
  const e = HAn(t.displayLabel),
    n = HAn(t.resourceUrl),
    i = HAn(t.subscriptionId);
  if (!(e === void 0 && n === void 0 && i === void 0)) return {
    ...(e !== void 0 ? {
      displayLabel: e
    } : {}),
    ...(n !== void 0 ? {
      resourceUrl: n
    } : {}),
    ...(i !== void 0 ? {
      subscriptionId: i
    } : {})
  };
}
function jVt(t) {
  const e = HAn(t.title),
    n = HAn(t.taskId),
    i = t.backgroundTaskCompletionCount !== void 0 && Number.isInteger(t.backgroundTaskCompletionCount) && t.backgroundTaskCompletionCount > 0 ? t.backgroundTaskCompletionCount : void 0,
    r = t.suppressUIDisplay === !0,
    s = t.subscriptionSource !== void 0 && t.subscriptionSource !== Xde.UNSPECIFIED ? t.subscriptionSource : void 0,
    o = HAn(t.url),
    a = fWk(t.subscriptionEventDisplay);
  return {
    ...(e !== void 0 ? {
      title: e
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
function ZIi(t) {
  return t.title === void 0 && t.taskId === void 0 && t.backgroundTaskCompletionCount === void 0 && t.suppressUIDisplay !== !0 && (t.subscriptionSource === void 0 || t.subscriptionSource === Xde.UNSPECIFIED) && t.url === void 0 && t.subscriptionEventDisplay === void 0;
}
function dEt(t) {
  return t !== void 0 && t !== Ou.UNSPECIFIED;
}
function gWk(t) {
  switch (t) {
    case Xde.SLACK:
      return "slack";
    case Xde.GITHUB:
      return "github";
    case Xde.LINEAR:
      return "linear";
    case Xde.ORIGIN:
      return "origin";
    case void 0:
    case Xde.UNSPECIFIED:
      return;
    default:
      return "subscription";
  }
}
function xvf(t, e) {
  if (!dEt(t)) return;
  const n = Ou[t];
  if (!RHk(n)) return;
  const {
    label: i,
    ...r
  } = MHk(n, {
    title: e?.title,
    url: e?.url,
    subscriptionSource: gWk(e?.subscriptionSource),
    subscriptionDisplayLabel: e?.subscriptionEventDisplay?.displayLabel
  });
  return {
    action: i,
    ...r
  };
}
function vWk(t) {
  const e = t?.action;
  if (e?.case !== "userMessageAction") return;
  const n = e.value.userMessage;
  if (!n) return;
  const i = n.simulatedMsgReason;
  if (!dEt(i)) return;
  const r = n.simulatedMessageMetadata,
    s = r !== void 0 ? exi({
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
function Tas(t, e) {
  if (t === void 0) return e?.defaultToEmpty === !0 ? {} : void 0;
  const n = jVt(t);
  if (e?.includeWhenEmpty === !0 || !ZIi(n)) return n;
}
function ile(t, e, n) {
  if (!dEt(t)) return;
  const i = Tas(e, {
    includeWhenEmpty: n?.includeEmptyMetadata,
    defaultToEmpty: n?.defaultToEmptyMetadata
  });
  return {
    isSimulatedMsg: !0,
    simulatedMsgReason: t,
    ...(i !== void 0 ? {
      simulatedMessageMetadata: i
    } : {})
  };
}
function _Wk(t, e) {
  if (t === void 0 && e === void 0) return;
  const n = jVt({
    ...(e !== void 0 ? jVt(e) : {}),
    ...(t !== void 0 ? jVt(t) : {})
  });
  return ZIi(n) ? void 0 : n;
}
function JIi(t, e) {
  const n = t !== void 0 ? jVt(t) : void 0;
  if (n !== void 0 && !ZIi(n)) return n;
  const i = e !== void 0 ? jVt(e) : void 0;
  if (i !== void 0 && !ZIi(i)) return i;
}
function exi(t) {
  if (t === void 0) return;
  const e = jVt(t);
  return ZIi(e) ? void 0 : e;
}
var v4e = L({
  "simulatedMessageMetadataUtils.js"() {
    "use strict";

    E(), Su(), lp();
  }
});
function bWk(t) {
  const e = t?.trim();
  return e !== void 0 && e.length > 0 ? e : void 0;
}
function Avf(t) {
  if (t === void 0) return;
  const e = bWk(t.senderName);
  if (!(e === void 0 && t.isDirectlyAddressed === void 0)) return {
    ...(e !== void 0 ? {
      senderName: e
    } : {}),
    ...(t.isDirectlyAddressed !== void 0 ? {
      isDirectlyAddressed: t.isDirectlyAddressed
    } : {})
  };
}
var yWk = L({
  "slackThreadContextUtils.js"() {
    "use strict";

    E();
  }
});
function SWk(t, e) {
  return t === "pending" || t === "loading" || t === "running" || t === void 0 && e === "loading";
}
var Zal = L({
  "subagentStatusDisplay.js"() {
    "use strict";

    E(), Rt(), Rt();
  }
});
function kWk(t) {
  switch (t) {
    case "required":
      return cll;
    case "denied":
      return ull;
    default:
      {
        const e = t;
        throw new Error(`Unhandled placement approval: ${String(e)}`);
      }
  }
}
function Rvf(t) {
  return t === void 0 ? lll : kWk(t);
}
function Jal(t) {
  const e = t?.trim();
  return e ? e === "Stopped" || e === ixi || e === lll || e === cll || e === ull || e === "Cancelled" || e === "Skipped" || e === "Rejected" : !1;
}
function ell(t) {
  const e = t?.data.subagentInfo?.toolCallIdHistory;
  if (e) for (let i = e.length - 1; i >= 0; i--) {
    const r = e[i]?.trim();
    if (r) return r;
  }
  return t?.data.subagentInfo?.toolCallId?.trim() || void 0;
}
function txi(t, e) {
  const n = ell(t);
  return e === void 0 || n === void 0 || n === e;
}
function Pvf(t, e) {
  const n = t?.data;
  return e || n?.status === "generating" || n?.isContinuationInProgress === !0 || n?.status !== "aborted" && (n?.generatingBubbleIds?.length ?? 0) > 0;
}
function wWk(t) {
  return t !== void 0 && t.data.status === "none";
}
function tll(t) {
  return Pvf(t.handle, t.serviceReportsGenerating === !0) ? !0 : t.hasRealSubagentHandle && wWk(t.handle);
}
function FPe(t) {
  return t === "pending" || t === "loading" || t === "running";
}
function CWk(t) {
  return Pvf(t.handle, !1) ? EWk({
    handle: t.handle,
    parentTaskToolCallId: t.parentTaskToolCallId,
    requireKnownOwner: t.hasLinkedSubagentComposer === !0
  }) : t.toolStatus !== "loading" || t.hasLinkedSubagentComposer ? !1 : t.taskStatus === void 0 || FPe(t.taskStatus);
}
function TWk(t) {
  return CWk(t) ? !0 : t.hasLinkedSubagentComposer === !0 && t.handle === void 0 && FPe(t.taskStatus);
}
function EWk(t) {
  if (!t.requireKnownOwner) return txi(t.handle, t.parentTaskToolCallId);
  const e = ell(t.handle);
  return e !== void 0 && t.parentTaskToolCallId !== void 0 && e === t.parentTaskToolCallId;
}
function WAn(t) {
  return t?.trim() || void 0;
}
function Mvf(t) {
  return nll(t)?.text;
}
function nll(t) {
  if (!t?.length) return;
  let e,
    n = Number.NEGATIVE_INFINITY;
  for (const i of t) {
    const r = WAn(i?.step);
    r && i.messageIndex >= n && (e = r, n = i.messageIndex);
  }
  if (e !== void 0) return {
    text: e,
    messageIndex: n
  };
}
function Dvf(t) {
  return t.replace(/\n/g, "");
}
function ill(t, e) {
  if (!e) return;
  const n = t?.communicateUpdateStatesByParentToolCallId;
  if (!n) return;
  const i = Dvf(e);
  if (n instanceof Map) return n.get(e) ?? n.get(i);
  const r = n;
  return r[e] ?? r[i];
}
function rll(t, e) {
  const n = nll(t);
  return n === void 0 ? void 0 : {
    key: `${e}:${t?.length ?? 0}:${n.messageIndex}:${n.text}`,
    step: n.text,
    messageIndex: n.messageIndex
  };
}
function IWk(t) {
  return rll(t?.communicateUpdateHistory, "unscoped");
}
function sll(t, e) {
  const n = IWk(t);
  if (e !== void 0) {
    const c = ill(t, e);
    return rll(c?.history, `scoped:${Dvf(e)}`) ?? n;
  }
  let i = n,
    r = 0;
  const s = t?.communicateUpdateStatesByParentToolCallId;
  if (!s) return i;
  const o = (c, u, d) => {
      const h = rll(u?.history, `scoped:${c}`);
      h !== void 0 && (i === void 0 || (h.messageIndex ?? 0) > (i.messageIndex ?? 0) || (h.messageIndex ?? 0) === (i.messageIndex ?? 0) && d > r) && (i = h, r = d);
    },
    a = s instanceof Map ? s.entries() : Object.entries(s);
  let l = 1;
  for (const [c, u] of a) o(c, u, l++);
  return i;
}
function oll(t, e) {
  const n = ill(t, e);
  if (!n) return;
  const i = Mvf(n.history),
    r = WAn(n.completedSubtitle);
  return i || r ? {
    currentStep: i,
    completedSubtitle: r
  } : void 0;
}
function Nvf(t) {
  const e = Mvf(t?.communicateUpdateHistory),
    n = WAn(t?.communicateUpdateCompletedSubtitle);
  return e || n ? {
    currentStep: e,
    completedSubtitle: n
  } : void 0;
}
function xWk(t, e) {
  if (!t) return;
  if (e) return oll(t.data.conversationState, e);
  const n = ell(t);
  return n ? oll(t.data.conversationState, n) ?? Nvf(t.data.conversationState) : Nvf(t.data.conversationState);
}
function Lvf(t) {
  const e = t.childConversationState ?? t.handle?.data.conversationState,
    n = sll(e, t.parentTaskToolCallId),
    i = ill(t.parentConversationState, t.parentTaskToolCallId);
  return (n === void 0 ? void 0 : {
    text: n.step,
    messageIndex: n.messageIndex ?? 0
  }) ?? nll(i?.history);
}
function AWk(t, e) {
  return e === "aborted" || t === "cancelled" ? "Stopped" : t === "skipped" ? "Skipped" : t === "rejected" ? "Rejected" : FPe(t) ? "Stopped" : "Completed";
}
function RWk(t, e, n, i, r) {
  if (!(n !== "error" && e !== "error")) return i || t?.currentStep || t?.completedSubtitle ? ixi : Rvf(r);
}
function Ovf(t, e, n, i, r) {
  const s = RWk(t, e, n, i, r);
  if (s) return s;
  const o = AWk(e, n);
  return o === "Completed" && (e === "success" || n === "completed") ? "Completed" : t?.completedSubtitle ?? (o === "Completed" ? t?.currentStep : void 0) ?? o;
}
function all(t) {
  if (t.allowPendingToolApproval) return t.pendingApprovalSummary?.trim() || "Waiting for approval";
  if (t.isCancelledBeforeStart) return "Cancelled";
  const e = txi(t.handle, t.parentTaskToolCallId),
    n = t.isActive ? sll(t.childConversationState, t.parentTaskToolCallId) : void 0,
    i = xWk(t.handle, t.parentTaskToolCallId) ?? (n === void 0 ? void 0 : {
      currentStep: n.step
    }) ?? oll(t.parentConversationState, t.parentTaskToolCallId);
  if (t.parentTaskToolCallId !== void 0 && !e && !t.isActive) return Ovf(i, t.taskStatus, t.taskTerminationReason, t.subagentDidStart, t.placementApproval);
  const r = t.handle;
  return t.isActive ? tIa({
    currentStep: i?.currentStep,
    currentActionLabel: t.parentTaskToolCallId === void 0 || e ? WAn(t.currentActionLabel) : void 0,
    subagentTypeName: t.subagentTypeName ?? r?.data.subagentInfo?.subagentTypeName,
    emptyActiveStatus: t.emptyActiveStatus
  }) : t.subAgentIsAborted && e || t.subAgentWasExplicitlyCancelled && e || r?.data.status === "aborted" && e ? "Stopped" : Ovf(i, t.taskStatus, t.taskTerminationReason, t.subagentDidStart, t.placementApproval);
}
function Fvf(t) {
  const e = t.handle ? all(t) : void 0;
  let n = WAn(e);
  return t.isStarting && n === "Completed" && !t.isCancelledBeforeStart && !t.subAgentWasExplicitlyCancelled && !t.subAgentIsAborted && (n = void 0), n || (t.isStarting ? nxi : void 0) || WAn(t.headerSubtitle) || "";
}
var Eas,
  nxi,
  lll,
  ixi,
  cll,
  ull,
  Fbe = L({
    "subagentTaskStatusLine.js"() {
      "use strict";

      E(), Rt(), Zal(), Eas = "Thinking", nxi = "Starting up", lll = "Couldn't start", ixi = "Stopped with error", cll = "Approval required", ull = "Approval denied";
    }
  });
function rxi(t) {
  const e = t?.subagentStates,
    n = e ? e instanceof Map ? Array.from(e) : Object.entries(e) : [],
    i = n.map(([s, o]) => o.cloudSubagent?.bcId?.trim() || o.firstClassBcId?.trim() || s),
    r = t?.subagentStateRefs;
  if (r) {
    const s = new Set(n.map(([a]) => a)),
      o = r instanceof Map ? Array.from(r.keys()) : Object.keys(r);
    for (const a of o) s.has(a) || i.push(a);
  }
  return i;
}
function PWk(t, e) {
  const n = e?.trim();
  return !n || !t ? void 0 : (t instanceof Map ? t.get(n) : t[n])?.subagentId?.trim() || void 0;
}
function dll(t, e) {
  const n = e?.trim();
  if (!n) return;
  const i = t?.subagentRunsByParentToolCallId;
  if (i) return i instanceof Map ? i.get(n) : i[n];
}
function GAn(t, e) {
  const n = Ias(t, e);
  return n?.cloudSubagent?.bcId?.trim() || n?.firstClassBcId?.trim() || e;
}
function Bvf(t) {
  const e = new Map(),
    n = t?.subagentStates;
  if (!n) return e;
  const i = n instanceof Map ? n.entries() : Object.entries(n);
  for (const [r, s] of i) for (const o of [s.cloudSubagent?.bcId?.trim(), s.firstClassBcId?.trim()]) o && o !== r && !e.has(o) && e.set(o, r);
  return e;
}
function Uvf(t, e) {
  const n = t?.subagentStates;
  if (!n) return;
  const i = n instanceof Map ? n.entries() : Object.entries(n);
  for (const [r, s] of i) if (r !== e && (s.cloudSubagent?.bcId?.trim() === e || s.firstClassBcId?.trim() === e)) return r;
}
function Ias(t, e) {
  const n = t?.subagentStates;
  if (!n) return;
  const i = n instanceof Map ? n.get(e) : n[e];
  return i !== void 0 ? i : MWk(t, e);
}
function MWk(t, e) {
  const n = t?.subagentStates;
  if (!n) return;
  const i = n instanceof Map ? n.values() : Object.values(n);
  for (const r of i) if (r.cloudSubagent?.bcId?.trim() === e || r.firstClassBcId?.trim() === e) return r;
}
function jvf(t) {
  const e = new Map(),
    n = t?.subagentStates;
  if (!n) return e;
  const i = n instanceof Map ? n.entries() : Object.entries(n);
  for (const [r, s] of i) {
    e.set(r, s);
    for (const o of [s.cloudSubagent?.bcId?.trim(), s.firstClassBcId?.trim()]) o && !e.has(o) && e.set(o, s);
  }
  return e;
}
function hEt(t, e) {
  const n = jvf(t),
    i = new Map();
  for (const r of e) {
    const s = n.get(r);
    i.set(r, s?.cloudSubagent?.bcId?.trim() || s?.firstClassBcId?.trim() || r);
  }
  return i;
}
function DWk(t) {
  const e = new Map();
  for (const n of t) {
    const i = n.state?.subagentRunsByParentToolCallId;
    if (!i) continue;
    const r = i instanceof Map ? i.values() : Object.values(i),
      s = Array.from(r, a => a.subagentId?.trim()).filter(a => !!a),
      o = hEt(n.state, s);
    for (const a of s) for (const l of [a, o.get(a) ?? a]) l !== n.id && !e.has(l) && e.set(l, n.id);
  }
  return e;
}
function NWk(t) {
  const e = new Set(),
    n = t?.subagentRunsByParentToolCallId;
  if (!n) return e;
  const i = n instanceof Map ? n.values() : Object.values(n);
  for (const r of i) {
    if (!$vf.has(r.status)) continue;
    const s = r.subagentId?.trim();
    s && e.add(s);
  }
  return e;
}
var $vf,
  uze = L({
    "subagentCanonicalIds.js"() {
      "use strict";

      E(), Su(), $vf = new Set([pP.RUNNING, pP.BACKGROUNDED]);
    }
  });
function LWk(t) {
  return {
    modelName: t ?? sxi,
    maxMode: !1
  };
}
function OWk(t) {
  return t?.selectedModels === void 0 || t.selectedModels === null || t.selectedModels.length === 0;
}
function Hvf(t) {
  return t ? t.maxMode !== !0 && OWk(t) : !0;
}
function FWk(t, e) {
  return Hvf(t) && e && !Hvf(e) ? e : t;
}
var sxi,
  hll = L({
    "standaloneOpenModelConfig.js"() {
      "use strict";

      E(), sxi = "composer-1";
    }
  });
function xas(t, e, n, i, r) {
  const s = (...u) => {
      const h = t.getComposerBubble(e, n)?.toolFormerData;
      h && "additionalData" in h && h.additionalData && "composerData" in h.additionalData && h.additionalData.composerData && h.additionalData.composerData.modelConfig && t.updateComposerBubbleSetStore(e, n, p => {
        p("toolFormerData", "additionalData", "composerData", ...u);
      });
    },
    o = wF(LWk(r), i),
    a = () => {
      const d = t.getComposerBubble(e, n)?.toolFormerData;
      if (d && "additionalData" in d && d.additionalData) {
        const h = d.additionalData;
        if ("composerData" in h && h.composerData) {
          const p = h.composerData;
          return p.modelConfig && p.capabilities ? p : o;
        }
        if ("subagentComposerId" in h && h.subagentComposerId) {
          const p = t.getHandleIfLoadedReactive?.(h.subagentComposerId) ?? t.getHandleIfLoaded?.(h.subagentComposerId);
          if (p) try {
            return p.data;
          } catch {
            return o;
          }
        }
      }
      return o;
    },
    l = y$e() ? vt(a) : a;
  return new Wvf(l, s);
}
var Wvf,
  qAn = L({
    "bubbleComposerDataHandle.js"() {
      "use strict";

      E(), _i(), Vg(), hll(), hll(), Wvf = class {
        constructor(t, e) {
          this.setData = (...n) => {
            this.writeToBubble(...n);
          }, this.readFromBubble = t, this.writeToBubble = e;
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
function pll(t) {
  return Zup(t?.resume);
}
function Gvf(t, e, n) {
  const i = edp(t, e, n?.maxMode);
  if (i === sxi) return "";
  if (i) return i;
  const r = n?.selectedModels?.[0];
  return r ? A0n({
    modelId: r.modelId,
    parameters: r.parameters
  }, e, n.maxMode) : "";
}
function BWk(t) {
  return t === "explore" ? "Explorer" : t.replace(/([a-z])([A-Z])/g, "$1-$2").split("-").map(e => e.charAt(0).toUpperCase() + e.slice(1).toLowerCase()).join(" ");
}
var mll,
  fll,
  qvf,
  Aas = L({
    "taskSubagentModelDisplay.js"() {
      "use strict";

      E(), Rt(), qAn(), mll = JEa, fll = ZEa, qvf = Jup;
    }
  });
function gll(t, e, n) {
  const i = e.additionalData?.subagentComposerId?.trim();
  if (i) return i;
  const r = e.additionalData?.composerData?.composerId?.trim();
  if (r) return r;
  const s = e.toolCall,
    o = (s?.tool.case === "taskToolCall" ? s.tool.value.cloudAgentBcId?.trim() : void 0) || e.result?.cloudAgentBcId?.trim();
  if (o) return o;
  const a = PWk(n !== void 0 ? n.subagentRuns : t?.subagentRunsByParentToolCallId, e.toolCallId);
  if (a) return a;
  const l = s?.tool.case === "taskToolCall" ? s.tool.value.args?.agentId?.trim() : void 0;
  if (l) return l;
  const c = e.result?.agentId?.trim();
  if (c) return c;
  if (s?.tool.case === "taskToolCall") return pll(s.tool.value.args);
}
function dze(t, e) {
  const n = gll(t, e);
  return n === void 0 ? void 0 : GAn(t, n);
}
function UWk(t, e) {
  if (t === e) return !0;
  if (t.size !== e.size) return !1;
  for (const [n, i] of t) if (!e.has(n) || e.get(n) !== i) return !1;
  return !0;
}
function zvf(t) {
  const e = t.data,
    n = e.fullConversationHeadersOnly ?? [],
    i = e.conversationMap,
    r = [];
  for (let s = n.length - 1; s >= 0; s--) {
    const o = i[n[s].bubbleId]?.toolFormerData;
    o?.tool === St.TASK_V2 && r.push(o);
  }
  return Vvf(e.conversationState, r);
}
function Vvf(t, e) {
  const n = [];
  for (const s of e) {
    const o = gll(t, s);
    o !== void 0 && n.push({
      rawTargetId: o,
      toolCallId: s.toolCallId
    });
  }
  const i = hEt(t, n.map(s => s.rawTargetId)),
    r = new Map();
  for (const s of n) {
    const o = i.get(s.rawTargetId) ?? s.rawTargetId;
    r.has(o) || r.set(o, s.toolCallId);
  }
  return r;
}
var pEt = L({
  "taskSubagentRecencyIndex.js"() {
    "use strict";

    E(), Lu(), uze(), Aas();
  }
});
function Kvf(t) {
  switch (t.headerStatus) {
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
      return t.headerStatus;
  }
}
function jWk(t) {
  return t === "finished" || t === "failed";
}
function $Wk(t) {
  return t === "running" || t === "finished";
}
function HWk(t) {
  return t.headerDescribesWorkerNotCall === !0 || (t.headerStatus === "done" || t.headerStatus === "needs_attention" || t.headerStatus === "error") && t.taskBubbleStatus === "in_progress" ? t.headerStatus : t.taskBubbleStatus ?? t.headerStatus;
}
var oxi = L({
  "cloudSubagentRemoteStatus.js"() {
    "use strict";

    E();
  }
});
function vll(t) {
  return t.hasConfirmedCloudIdentity ? "confirmed" : t.taskTargetsCloud ? "provisional" : "none";
}
function axi(t) {
  return t.additionalData?.backgrounded === !0 || t.result?.isBackground === !0 ? !0 : t.toolCall?.tool.case === "taskToolCall" && t.toolCall.tool.value.result?.result?.case === "success" && t.toolCall.tool.value.result.result.value.isBackground === !0;
}
function Ras(t) {
  return t?.backgroundCompletionStatus !== void 0 || t?.terminationReason !== void 0;
}
function WWk(t) {
  return Ras(t.additionalData) ? "completion-already-recorded" : axi(t) ? "recover" : "not-backgrounded";
}
function GWk(t) {
  return !t.currentIsActive && t.durableRunIsActive && Ras(t.currentAdditionalData);
}
function Yvf(t, e) {
  return e ? t.some(n => n.kind === "subagent" && (n.id === e || n.subagentComposerId === e)) : !1;
}
function $Vt(t) {
  return t.status === "needs_attention" || t.status === "error" ? !1 : t.status === "in_progress" ? !0 : t.status === "done" && wc(t.subagentId) ? !1 : t.hasLiveActivity;
}
function hze(t) {
  return t.phase === "starting" || t.phase === "running";
}
function Xvf(t) {
  return t.phase === "succeeded" || t.phase === "failed" || t.phase === "cancelled" || t.phase === "superseded";
}
function qWk(t, e) {
  if (!Ras(t)) return;
  const n = t?.backgroundCompletionStatus,
    i = t?.terminationReason;
  return n === "error" || i === "error" ? {
    phase: "failed",
    canonicalChildId: e
  } : n === "aborted" || i === "aborted" ? {
    phase: "cancelled",
    canonicalChildId: e
  } : {
    phase: "succeeded",
    canonicalChildId: e
  };
}
function Qvf(t, e) {
  switch (t) {
    case pP.SUCCESS:
      return {
        phase: "succeeded",
        canonicalChildId: e
      };
    case pP.ERROR:
      return {
        phase: "failed",
        canonicalChildId: e
      };
    case pP.ABORTED:
      return {
        phase: "cancelled",
        canonicalChildId: e
      };
    case pP.RUNNING:
    case pP.BACKGROUNDED:
      return e ? {
        phase: "running",
        canonicalChildId: e
      } : {
        phase: "starting"
      };
    case pP.UNSPECIFIED:
      return;
    default:
      return t;
  }
}
function Zvf(t, e) {
  const n = t.additionalData?.status,
    i = t.status;
  if (n === "error" || i === "error" || t.error !== void 0) return {
    phase: "failed",
    canonicalChildId: e
  };
  if (n === "cancelled" || n === "rejected" || i === "cancelled") return {
    phase: "cancelled",
    canonicalChildId: e
  };
  if (n === "skipped" || n === "success" || i === "completed") return {
    phase: "succeeded",
    canonicalChildId: e
  };
}
function zWk(t) {
  const e = dll(t.parentState, t.parentTaskToolCallId),
    n = e?.subagentId?.trim() || void 0,
    i = e === void 0 ? void 0 : Qvf(e.status, n);
  return i !== void 0 ? i : n ? {
    phase: "running",
    canonicalChildId: n
  } : {
    phase: "starting"
  };
}
function Jvf(t) {
  const e = dze(t.parentState, t.bubbleData),
    n = Yvf(t.backgroundWorkItems, e) || t.ownedHandleIsActive === !0;
  return VWk({
    lifecycle: YWk({
      ...t,
      canonicalChildId: e,
      liveActivityEvidence: n
    }),
    canonicalChildId: e,
    cloudChildRemoteStatus: t.cloudChildRemoteStatus,
    remoteStatusCanSettle: t.bubbleData.additionalData?.coordinatorWorker !== !0
  });
}
function e_f(t) {
  return t.lifecycle.phase === "failed" || hze(t.lifecycle) || t.hasLocalErrorPayload;
}
function VWk(t) {
  const {
    canonicalChildId: e,
    cloudChildRemoteStatus: n,
    lifecycle: i
  } = t;
  return !e || n === void 0 ? i : n === "running" ? i.phase === "failed" ? {
    phase: "running",
    canonicalChildId: e
  } : i : !t.remoteStatusCanSettle || !jWk(n) || !hze(i) ? i : {
    phase: n === "failed" ? "failed" : "succeeded",
    canonicalChildId: e
  };
}
function KWk(t) {
  const e = t.toolCall?.tool.case === "taskToolCall" ? t.toolCall.tool.value.args : void 0;
  return Rts(e) === "cloud";
}
function YWk(t) {
  const {
      bubbleData: e,
      canonicalChildId: n,
      liveActivityEvidence: i,
      parentState: r
    } = t,
    s = KWk(e),
    o = d => {
      const h = vll({
        hasConfirmedCloudIdentity: wc(d),
        taskTargetsCloud: s
      });
      return h === "confirmed" || i ? {
        phase: "running",
        canonicalChildId: d
      } : h === "provisional" ? {
        phase: "starting"
      } : {
        phase: "cancelled",
        canonicalChildId: d
      };
    },
    a = qWk(e.additionalData, n);
  if (a) return a;
  const l = dll(r, e.toolCallId);
  if (l?.status !== void 0) {
    const d = n ?? (l.subagentId?.trim() || void 0),
      h = Qvf(l.status, d);
    if (h && (h.phase === "succeeded" || h.phase === "failed" || h.phase === "cancelled")) return h;
    if (h && hze(h)) return h.phase === "running" && d ? o(d) : h;
  }
  if (n && !t.isLatestInvocationForChild) return {
    phase: "superseded",
    canonicalChildId: n
  };
  if (n && i) return {
    phase: "running",
    canonicalChildId: n
  };
  const c = axi(e);
  if (!n) {
    if (e.status === "loading" || e.additionalData?.status === "pending" || e.additionalData?.status === "loading" || e.additionalData?.status === "running" || e.additionalData?.status === void 0) return {
      phase: "starting"
    };
    const d = Zvf(e, void 0);
    return d || {
      phase: "starting"
    };
  }
  if (c) return o(n);
  const u = Zvf(e, n);
  return u || (e.status === "loading" || e.additionalData?.status === "pending" || e.additionalData?.status === "loading" || e.additionalData?.status === "running" ? o(n) : {
    phase: "starting",
    canonicalChildId: n
  });
}