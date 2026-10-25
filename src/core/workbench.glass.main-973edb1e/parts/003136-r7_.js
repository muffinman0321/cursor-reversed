function r7_(t) {
  const e = new Map();
  for (const [n, i] of t) {
    const r = e.get(i) ?? [];
    r.push(n), e.set(i, r);
  }
  return {
    childIdsByParentId: e,
    parentIdByChildId: t
  };
}
function s7_(t) {
  const e = t.canonicalIdByAlias ?? new Map(),
    n = new Map();
  for (const i of t.headers) i.subagentParentId !== void 0 && T2c({
    canonicalIdByAlias: e,
    childId: i.id,
    parentId: i.subagentParentId,
    parentIdByChildId: n
  });
  for (const [i, r] of Object.entries(t.loadedNestedComposerIdsById)) for (const s of r) T2c({
    canonicalIdByAlias: e,
    childId: s,
    parentId: i,
    parentIdByChildId: n
  });
  return r7_(n);
}
function NxT(t, e, n) {
  const i = new Map(t.parentIdByChildId);
  for (const [r, s] of e) for (const o of s) T2c({
    canonicalIdByAlias: n,
    childId: o,
    parentId: r,
    parentIdByChildId: i
  });
  return r7_(i);
}
function o7_(t, e, n = new Map()) {
  const i = h1e(t.map(s => C2c(s, n))),
    r = new Set(i);
  return i.filter(s => {
    const o = new Set([s]);
    let a = e.parentIdByChildId.get(s);
    for (; a !== void 0 && !o.has(a);) {
      if (r.has(a)) return !1;
      o.add(a), a = e.parentIdByChildId.get(a);
    }
    return !0;
  });
}
function LxT(t, e) {
  const n = new Set(),
    i = [];
  for (const r of t) {
    if (n.has(r)) continue;
    n.add(r);
    const s = [],
      o = [...(e.childIdsByParentId.get(r) ?? [])].reverse();
    for (; o.length > 0;) {
      const a = o.pop();
      if (a === void 0 || n.has(a)) continue;
      n.add(a), s.push(a);
      const l = e.childIdsByParentId.get(a) ?? [];
      for (let c = l.length - 1; c >= 0; c--) o.push(l[c]);
    }
    i.push({
      composerId: r,
      nestedComposerIds: s
    });
  }
  return {
    twoLevelGroups: i,
    trayComposerIds: [...n]
  };
}
function OxT(t) {
  const e = t.canonicalIdByAlias ?? new Map(),
    n = s7_({
      canonicalIdByAlias: e,
      headers: t.headers,
      loadedNestedComposerIdsById: t.loadedNestedComposerIdsById
    }),
    i = o7_(t.childComposerIds, n, e);
  return LxT(i, n);
}
var pjs = L({
  "subagent-tray.topology.js"() {
    "use strict";

    E();
  }
});
function FxT(t, e) {
  return e === void 0 || e.resolution === "pending" ? {
    kind: "hidden"
  } : e.workerIds.includes(t) ? e.placementByWorkerId?.get(t) === "same_vm" ? {
    kind: "unavailable",
    reason: "same-vm"
  } : {
    kind: "available"
  } : {
    kind: "unavailable",
    reason: "not-worker"
  };
}
function BxT(t) {
  return t.childHeaderExists && t.isCloudSubagentId && !t.hasLocalComposerRow && t.baseStatus === "in_progress";
}
function E2c(t) {
  return t === "done" || t === "needs_attention" || t === "error";
}
function I2c(t) {
  return t.childHeaderStatus === "in_progress" && t.taskBubbleStatus === "error" ? !1 : E2c(t.taskBubbleStatus) && (wc(t.subagentId) || t.childHeaderStatus !== "in_progress");
}
function a7_(t) {
  return t.headerPendingInteraction || !t.taskBubbleIsTerminal && t.composerOrHandleBlocking;
}
function UxT(t) {
  const n = t.isCloudSubagentId && t.headerStatus === "in_progress" && (t.taskBubbleFallbackStatus === "done" || t.taskBubbleFallbackStatus === "needs_attention") ? t.taskBubbleFallbackStatus : t.headerStatus ?? t.taskBubbleFallbackStatus;
  return {
    durableStatus: n,
    headerOnlyCloudSubagentIsActive: BxT({
      baseStatus: n,
      childHeaderExists: t.childHeaderExists,
      hasLocalComposerRow: t.hasLocalComposerRow,
      isCloudSubagentId: t.isCloudSubagentId
    }),
    cloudSubagentHeaderIsTerminal: t.isCloudSubagentId && (n === "done" || n === "error")
  };
}
function jxT(t) {
  return t.cloudSubagentHeaderIsTerminal ? !1 : tll({
    handle: t.handle,
    hasRealSubagentHandle: !t.isCloudSubagentId && t.handle !== void 0 && t.durableStatus !== "done",
    serviceReportsGenerating: t.isGenerating
  }) || t.headerOnlyCloudSubagentIsActive || t.hasRegisteredBackgroundSubagentWork || t.headerPinnedWorkerOffline === !0;
}
function l7_(t) {
  return t.projectWorkerIdSet.has(t.childId) || t.projectWorkerMembershipPending && wc(t.childId);
}
function c7_(t) {
  return t.localComposerIsAborted ? !1 : t.headerDescribesWorkerNotCall === !0 ? t.childHeaderStatus === "in_progress" : I2c(t) ? !1 : $Vt({
    subagentId: t.subagentId,
    status: t.childHeaderStatus,
    hasLiveActivity: t.liveActivity
  });
}
function mjs(t) {
  return t.headerPendingInteraction === !0 ? !1 : vll({
    hasConfirmedCloudIdentity: t.isCloudSubagentId,
    taskTargetsCloud: t.taskEnvironment === "cloud"
  }) === "none" ? t.taskBubbleStatus === "error" && !t.hasLiveActivity && (t.headerStatus === void 0 || t.headerStatus === "done" || t.headerStatus === "error") : t.headerStatus === void 0 ? t.taskBubbleStatus === "error" : t.headerStatus === "error";
}
function u7_(t) {
  const e = t?.trim();
  if (!(!e || e === "Cloud subagent" || e === wG)) return e;
}
function d7_(t) {
  return t.isCloudSubagent ? u7_(t.backgroundWorkTitle) || u7_(t.headerTitle) || t.bubbleDescription || t.placeholderTitle || "Cloud agent" : t.composerTitle || t.headerTitle || t.bubbleDescription || t.placeholderTitle || "New subagent";
}
function $xT(t) {
  return t.backgroundSubagentIsStarting || !t.childHeaderExists ? !0 : !t.hasLocalComposerRow && !t.isCloudSubagentId ? t.baseStatus === "in_progress" || t.baseStatus === void 0 : !1;
}
function HxT(t) {
  const e = new Map(),
    n = new Map();
  for (let i = 0, r = t.length; i < r; i++) {
    const s = t[i];
    e.set(s.id, s), n.set(s.id, s.subagentParentId);
  }
  return {
    headers: t,
    headerById: e,
    parentLinkById: n
  };
}
function WxT(t, e) {
  if (t === e) return !0;
  if (t.headerById.size !== e.headerById.size) return !1;
  for (const [n, i] of e.headerById) if (t.headerById.get(n) !== i || t.parentLinkById.get(n) !== e.parentLinkById.get(n)) return !1;
  return !0;
}
function GxT(t) {
  switch (t) {
    case "in_progress":
      return "working";
    case "needs_attention":
      return "needs-attention";
    case "error":
      return "error";
    case "done":
      return "completed";
    default:
      return t;
  }
}
function qxT(t) {
  return t.topLevel.state !== "completed" && t.topLevel.terminalFailure !== !0 ? !0 : t.nestedRows.some(e => e.state !== "completed" && e.terminalFailure !== !0);
}
function h7_(t) {
  return [t.topLevel, ...t.nestedRows].filter(e => dDt(e.state));
}
function zxT(t) {
  return t.flatMap(h7_);
}
function VxT(t) {
  const e = [],
    n = [];
  for (const i of t) qxT(i) ? e.push(i) : n.push(i);
  return {
    activeGroups: e,
    completedGroups: n
  };
}
function x2c(t) {
  return t.subagentComposerId ?? t.id;
}
function KxT(t, e) {
  return e === void 0 ? [] : [...h1e(t.filter(n => n.kind === "subagent" && n.composerId === e).map(x2c))].sort();
}
function YxT(t, e, n) {
  const i = e?.trim();
  !i || n.length === 0 || t.set(i, h1e([...(t.get(i) ?? []), ...n]));
}
function XxT(t) {
  const e = new Map();
  for (const n of t) n.kind === "subagent" && YxT(e, n.composerId, [x2c(n)]);
  return e;
}
function QxT(t) {
  return t.doneSectionEnabled && (t.projectRecentsEnabled || t.parentAgentHeader?.source !== "cloud");
}
function ZxT(t) {
  return t.headerStatus !== void 0 ? {
    kind: "authoritative",
    status: t.headerStatus
  } : t.hasBackgroundWork ? {
    kind: "fresh",
    source: "background-work"
  } : t.hasPendingTask ? {
    kind: "fresh",
    source: "pending-task"
  } : t.hasOptimisticMembership ? {
    kind: "fresh",
    source: "optimistic-membership"
  } : {
    kind: "unresolved"
  };
}
function JxT(t) {
  let e;
  for (const [n, i] of t) {
    const r = i.supersededComposerIds;
    if (r?.length) for (const s of r) s === n || t.has(s) || (e ??= new Map(), e.has(s) || e.set(s, n));
  }
  return e ?? y7_;
}
function eAT(t) {
  const {
    baseCanonicalIdByAlias: e,
    supersededTaskRunAliasIds: n
  } = t;
  if (!n || n.size === 0) return e;
  const i = a => e.get(a) ?? a,
    r = new Set();
  for (const a of t.liveRawSubagentIds) r.add(a), r.add(i(a));
  const s = a => {
      const l = i(a),
        c = n.get(a) ?? n.get(l);
      return c === void 0 || r.has(a) || r.has(l) ? l : i(c);
    },
    o = new Map();
  for (const a of t.rawSubagentIds) o.set(a, s(a));
  for (const a of n.keys()) o.has(a) || o.set(a, s(a));
  return o;
}
function tAT(t) {
  if (t.parentComposerId === void 0) return {
    canonicalIdByAlias: new Map(),
    childAgentIds: []
  };
  const e = XxT(t.backgroundWorkItems),
    n = KxT(t.backgroundWorkItems, t.parentComposerId),
    s = new Map(t.headers.map(A => [A.id, A])).get(t.parentComposerId)?.conversationState.value,
    o = [...e.values()].flat(),
    a = t.pendingTaskAgentIds ?? TWg(s),
    c = [...z$0(t.parentComposerId, t.headers), ...(t.projectWorkerMembership?.workerIds ?? []), ...a, ...t.loadedChildComposerIds, ...n, ...(t.taskBubbleAgentIds ?? [])],
    u = new Set([...o, ...c]);
  for (const A of t.headers) u.add(A.id), A.subagentParentId !== void 0 && u.add(A.subagentParentId);
  for (const [A, P] of Object.entries(t.loadedNestedComposerIdsById)) {
    u.add(A);
    for (const M of P) u.add(M);
  }
  for (const [A, P] of e) {
    u.add(A);
    for (const M of P) u.add(M);
  }
  if (t.supersededTaskRunAliasIds) for (const [A, P] of t.supersededTaskRunAliasIds) u.add(A), u.add(P);
  const d = eAT({
      baseCanonicalIdByAlias: hEt(s, u),
      liveRawSubagentIds: o,
      rawSubagentIds: u,
      supersededTaskRunAliasIds: t.supersededTaskRunAliasIds
    }),
    h = A => d.get(A) ?? A,
    p = new Map();
  for (const A of t.headers) {
    const P = h(A.id);
    (!p.has(P) || A.id === P) && p.set(P, A);
  }
  const f = new Set(o.map(h)),
    g = h1e(a.map(h)),
    _ = new Set(g),
    b = new Set((t.projectWorkerMembership?.workerIds ?? []).map(h)),
    y = new Set((t.projectWorkerMembership?.optimisticWorkerIds ?? []).map(h)),
    S = t.projectWorkerMembership?.resolution === "pending",
    k = s7_({
      canonicalIdByAlias: d,
      headers: t.headers,
      loadedNestedComposerIdsById: t.loadedNestedComposerIdsById
    }),
    w = NxT(k, e, d),
    I = h1e(c.map(h)).filter(A => {
      const P = p.get(A),
        M = t.taskBubbleStatusByAgentId?.[A],
        N = t.headerStatusByAgentId?.get(A) ?? P?.status.value,
        O = b.has(A) || S && wc(A) ? ZxT({
          headerStatus: P === void 0 ? void 0 : N,
          hasBackgroundWork: f.has(A),
          hasOptimisticMembership: y.has(A),
          hasPendingTask: t.parentComposerIsGenerating && _.has(A)
        }) : void 0;
      return !b.has(A) && mjs({
        isCloudSubagentId: wc(A),
        taskEnvironment: t.taskBubbleEnvironmentByAgentId?.get(A),
        taskBubbleStatus: M,
        headerStatus: N,
        hasLiveActivity: f.has(A) || _.has(A),
        headerPendingInteraction: P?.hasPendingInteraction?.value === !0
      }) ? !1 : P !== void 0 ? t.includeCompletedChildAgents === !0 ? !0 : p7_({
        activeComposerIdSet: f,
        childId: A,
        descendantComposerIdsByParentId: w.childIdsByParentId,
        headerById: p,
        knownChildAgentIdSet: b,
        pendingTaskAgentIdSet: _,
        headerStatusByAgentId: t.headerStatusByAgentId,
        statusOverrideByAgentId: t.taskBubbleStatusByAgentId,
        taskEnvironmentByAgentId: t.taskBubbleEnvironmentByAgentId
      }) : O !== void 0 ? O.kind === "fresh" : M !== void 0 ? t.includeCompletedChildAgents === !0 || M !== "done" : f.has(A) || t.parentComposerIsGenerating && _.has(A);
    });
  return {
    canonicalIdByAlias: d,
    childAgentIds: [...o7_(I, k, d)].sort()
  };
}
function p7_(t) {
  const {
      activeComposerIdSet: e,
      childId: n,
      descendantComposerIdsByParentId: i,
      headerById: r,
      headerStatusByAgentId: s,
      knownChildAgentIdSet: o,
      pendingTaskAgentIdSet: a,
      statusOverrideByAgentId: l,
      taskEnvironmentByAgentId: c,
      visitedIds: u
    } = t,
    d = r.get(n),
    h = s?.get(n) ?? d?.status.value,
    p = l?.[n];
  if (mjs({
    isCloudSubagentId: wc(n),
    taskEnvironment: c?.get(n),
    taskBubbleStatus: p,
    headerStatus: h,
    hasLiveActivity: e.has(n) || (a?.has(n) ?? !1),
    headerPendingInteraction: d?.hasPendingInteraction?.value === !0
  })) return !1;
  const f = HWk({
    headerStatus: h,
    taskBubbleStatus: p,
    headerDescribesWorkerNotCall: o?.has(n) === !0
  });
  if (f === "done" && wc(n)) return !1;
  if (e.has(n)) return !0;
  if (d === void 0) return !1;
  if (f !== "done") return !0;
  if (wc(n) || u?.has(n)) return !1;
  const g = new Set(u ?? []);
  return g.add(n), (i.get(n) ?? []).some(_ => p7_({
    activeComposerIdSet: e,
    childId: _,
    descendantComposerIdsByParentId: i,
    headerById: r,
    knownChildAgentIdSet: o,
    pendingTaskAgentIdSet: a,
    headerStatusByAgentId: s,
    statusOverrideByAgentId: l,
    taskEnvironmentByAgentId: c,
    visitedIds: g
  }));
}
function dDt(t) {
  return t === "working" || t === "starting";
}
function nAT(t, e) {
  return t === void 0 && e === void 0 ? 0 : t === void 0 ? 1 : e === void 0 ? -1 : t === e ? 0 : e - t;
}
function fjs(t) {
  return t.reduce((e, {
    topLevel: n,
    nestedRows: i
  }) => {
    const r = dDt(n.state) ? 1 : 0,
      s = i.filter(o => dDt(o.state)).length;
    return e + r + s;
  }, 0);
}
function iAT(t) {
  return t.activeGroups.some(A2c);
}
function rAT(t) {
  return t.filter(e => e.environment === "cloud" && e.state === "needs-attention" && e.terminalFailure !== !0).map(e => e.id);
}
function sAT(t) {
  return t.map((e, n) => ({
    group: e,
    index: n
  })).sort((e, n) => {
    const i = e.group.topLevel.state === "needs-attention",
      r = n.group.topLevel.state === "needs-attention";
    if (i && !r) return -1;
    if (r && !i) return 1;
    const s = e.group.topLevel.state === "completed",
      o = n.group.topLevel.state === "completed";
    if (s !== o) return s ? 1 : -1;
    const a = nAT(e.group.topLevel.lastUpdatedAtMs, n.group.topLevel.lastUpdatedAtMs);
    return a !== 0 ? a : e.index - n.index;
  }).map(({
    group: e
  }) => e);
}
function m7_(t) {
  return t.coreEnvironment ?? t.taskBubbleEnvironment ?? (wc(t.composerId) || t.childHeaderSource === "cloud" || t.parentHeaderSource === "cloud" ? "cloud" : void 0);
}
function f7_(t) {
  return t.handleIsAborted || Jal(t.headerSubtitle);
}
function g7_(t) {
  const e = t.localComposerIsAborted || t.stopped === !0 || Jal(t.subtitle),
    n = t.allowPendingToolApproval && !e;
  let i = e ? "done" : t.baseStatus;
  t.trayBlockingAttention && !e ? i = "needs_attention" : t.terminalFailure && !e ? i = "error" : t.composerIsActive && !e ? i = "in_progress" : i === "in_progress" && (i = "done");
  let r = GxT(i);
  return t.isStarting && !t.trayBlockingAttention && !t.terminalFailure && !e && (r = "starting"), n && (r = "needs-attention"), {
    ...{
      allowPendingToolApproval: n,
      pendingApprovalActionLabel: n ? t.pendingApprovalActionLabel ?? "Allow" : void 0,
      hasCreatePlanToolCall: t.hasCreatePlanToolCall ?? !1,
      blockedOnUserDecision: t.blockedOnUserDecision === !0 && !e,
      id: t.id,
      lastUpdatedAtMs: t.lastUpdatedAtMs,
      name: t.name,
      environment: t.environment,
      environmentInfo: t.environmentInfo,
      environmentIcon: t.environmentIcon,
      terminalFailure: t.terminalFailure
    },
    state: r,
    task: t.subtitle
  };
}
function oAT(t) {
  return {
    detailedGroups: sAT(t.twoLevelGroups.flatMap(n => {
      const i = t.rowsByComposerId.get(n.composerId);
      if (!i) return [];
      const r = n.nestedComposerIds.map(o => t.rowsByComposerId.get(o)).filter(o => o !== void 0),
        s = i.state !== "completed" ? r : r.filter(o => o.state !== "completed");
      return [{
        topLevel: i,
        nestedRows: s
      }];
    }))
  };
}
function aAT(t) {
  return [...h1e(t.filter(e => e.state === "needs-attention").map(e => e.id))].sort();
}
function lAT(t, e) {
  const n = e.get(t.topLevel.id);
  return t.topLevel.environment === "cloud" && wc(t.topLevel.id) && (n?.status === "pending" || n?.status === "reviewable");
}
function v7_(t, e = {}) {
  const n = e.completedCloudReviewById ?? b7_,
    {
      activeGroups: i,
      completedGroups: r
    } = e.doneSectionEnabled !== !1 ? VxT(t) : {
      activeGroups: t,
      completedGroups: []
    },
    s = e.includeAllCompletedGroups === !0 ? r : r.filter(c => lAT(c, n)),
    o = fjs(i),
    a = o > 0 ? `Working ${o}` : s.length > 0 ? `${Math.min(s.length, gjs)} Recent` : null,
    l = aAT(i.flatMap(({
      topLevel: c,
      nestedRows: u
    }) => [c, ...u]));
  return {
    activeGroups: i,
    completedGroups: s,
    summaryLabel: a,
    needsAttentionRowIds: l,
    completedCloudReviewById: n
  };
}
function A2c(t) {
  return dDt(t.topLevel.state) || t.nestedRows.some(e => dDt(e.state));
}
function UHi(t) {
  return t.state === "needs-attention" && t.terminalFailure !== !0 && (t.blockedOnUserDecision === !0 || yKl({
    allowPendingToolApproval: t.allowPendingToolApproval,
    hasCreatePlanToolCall: t.hasCreatePlanToolCall,
    pendingApprovalActionLabel: t.pendingApprovalActionLabel
  }).actions.length > 0);
}
function _7_(t) {
  return !A2c(t) && !UHi(t.topLevel) && !t.nestedRows.some(UHi);
}
function cAT(t) {
  return t.topLevel.state === "working" || t.nestedRows.some(n => n.state === "working") || UHi(t.topLevel) || t.nestedRows.some(UHi);
}
function uAT(t, e, n) {
  const {
    doneSectionEnabled: i,
    includeAllCompletedGroups: r = !1
  } = n;
  if (e.length === 0) return t;
  const s = new Set(e),
    o = l => !s.has(l.id) || l.state === "working" || UHi(l),
    a = l => {
      const c = l.nestedRows.filter(o);
      return c.length === l.nestedRows.length ? l : {
        ...l,
        nestedRows: c
      };
    };
  return v7_([...t.activeGroups.filter(l => !s.has(l.topLevel.id) || cAT(l)).map(a), ...t.completedGroups.filter(l => r || !s.has(l.topLevel.id))], {
    completedCloudReviewById: t.completedCloudReviewById,
    doneSectionEnabled: i,
    includeAllCompletedGroups: r
  });
}
var b7_,
  gjs,
  y7_,
  hDt = L({
    "subagent-tray.models.js"() {
      "use strict";

      E(), mp(), oxi(), SKl(), rle(), Fbe(), vb(), KAt(), pjs(), b7_ = new Map(), gjs = 5, y7_ = new Map();
    }
  });
function dAT(t) {
  const e = t.trim();
  if (!(e.length === 0 || e === "Completed")) return e;
}
function S7_(t, {
  omitCloudEnvironmentIcon: e = !1
} = {}) {
  const n = t.name.trim() || D("glass.project.agents.newSubagent", "New subagent"),
    i = dAT(t.task),
    r = t.environment,
    s = t.environmentInfo,
    o = t.environmentIcon,
    a = e && o === "cloud";
  return {
    name: n,
    description: i,
    ariaLabel: i === void 0 ? n : `${n} \u2014 ${i}`,
    environment: r,
    environmentInfo: s,
    environmentIcon: o,
    showEnvironmentIcon: o !== void 0 && !a,
    activityState: t.state,
    descriptionShimmer: dDt(t.state)
  };
}
var k7_ = L({
  "canonical-agent-row-presentation.js"() {
    "use strict";

    E(), Lt(), hDt();
  }
});
function hAT(t, e) {
  const n = (e.lastUpdatedAtMs ?? 0) - (t.lastUpdatedAtMs ?? 0);
  return n !== 0 ? n : t.id.localeCompare(e.id);
}
function pAT(t) {
  const e = [...t].sort(hAT),
    n = [],
    i = [];
  for (const r of e) r.state === "completed" || r.terminalFailure === !0 ? i.push(r) : n.push(r);
  return {
    all: e,
    active: n,
    recent: i
  };
}
var mAT = L({
  "project-subagent-roster.js"() {
    "use strict";

    E();
  }
});
import { c as fAT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as gAT } from "./react-runtime/react/esm-index-production.js";
function R2c(t) {
  const e = fAT(5);
  let n;
  e[0] !== t ? (n = s => {
    if (t === void 0) return vAT;
    const o = t.backgroundWorkItems.event(s);
    return () => o.dispose();
  }, e[0] = t, e[1] = n) : n = e[1];
  let i, r;
  return e[2] !== t?.backgroundWorkItems.value ? (i = () => t?.backgroundWorkItems.value ?? P2c, r = () => t?.backgroundWorkItems.value ?? P2c, e[2] = t?.backgroundWorkItems.value, e[3] = i, e[4] = r) : (i = e[3], r = e[4]), gAT(n, i, r);
}
function vAT() {}
var P2c,
  w7_ = L({
    "use-background-work-items-snapshot.react.js"() {
      "use strict";

      E(), P2c = [];
    }
  });
function _AT(...t) {
  const e = new Map();
  for (const n of t) for (const [i, r] of n) e.set(i, r);
  return e.size > 0 ? e : vjs;
}
var vjs,
  C7_,
  bAT = L({
    "subagent-current-steps-model.js"() {
      "use strict";

      E(), Fbe(), vjs = new Map(), C7_ = new Map();
    }
  });
import { c as T7_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as yAT, useState as SAT } from "./react-runtime/react/esm-index-production.js";
function kAT(t) {
  if (t?.tool.case !== "communicateUpdateToolCall") return;
  const e = t.tool.value,
    n = e.args?.currentStep?.trim();
  return n || (e.result?.result?.case === "success" ? e.result.result.value.currentStep?.trim() : void 0);
}
function wAT(t) {
  if (!t) return;
  const e = t.data,
    n = e.fullConversationHeadersOnly ?? [];
  n[g4];
  const i = e.conversationMap,
    r = Jc(n),
    s = ws(() => {
      const a = [];
      for (let l = r.length - 1; l >= 0; l--) {
        const c = r[l];
        if (!c) continue;
        const u = c.grouping,
          d = u?.toolCallCase === "communicateUpdateToolCall";
        if (!d && u?.toolCallCase !== void 0) continue;
        (d || i[c.bubbleId]?.toolFormerData?.toolCall?.tool.case === "communicateUpdateToolCall") && a.push(c.bubbleId);
      }
      return a;
    }),
    o = r[r.length - 1]?.bubbleId;
  o !== void 0 && o !== s[0] && i[o]?.toolFormerData?.toolCall;
  for (const a of s) {
    const l = i[a];
    if (l === void 0) {
      i[g4];
      continue;
    }
    const c = kAT(l.toolFormerData?.toolCall);
    if (c) return {
      key: `${a}:${c}`,
      step: c
    };
  }
}
function M2c(t) {
  const e = new Map(),
    n = new Set(),
    i = r => {
      if (!r || n.has(r.id) || !t.subagentIds.has(r.id)) return;
      n.add(r.id);
      const s = sll(r.conversationState.value);
      s && e.set(r.id, s);
    };
  for (const r of t.agentRepositoryService.agents.value) i(r);
  for (const r of t.subagentIds) i(t.agentRepositoryService.getAgentHeader(r));
  return e.size > 0 ? e : vjs;
}
function E7_(t, e) {
  if (t.size !== e.size) return !1;
  for (const [n, i] of t) if (e.get(n)?.key !== i.key) return !1;
  return !0;
}
function CAT(t, e, n) {
  const i = T7_(9);
  let r;
  i[0] !== t || i[1] !== n || i[2] !== e ? (r = () => ({
    agentRepositoryService: t,
    subagentIds: e,
    headerAvailabilityRevision: n,
    snapshots: M2c({
      agentRepositoryService: t,
      subagentIds: e
    })
  }), i[0] = t, i[1] = n, i[2] = e, i[3] = r) : r = i[3];
  const [s, o] = SAT(r);
  if (s.agentRepositoryService !== t || s.subagentIds !== e || s.headerAvailabilityRevision !== n) {
    const c = M2c({
      agentRepositoryService: t,
      subagentIds: e
    });
    o(u => ({
      agentRepositoryService: t,
      subagentIds: e,
      headerAvailabilityRevision: n,
      snapshots: E7_(u.snapshots, c) ? u.snapshots : c
    }));
  }
  let a, l;
  return i[4] !== t || i[5] !== n || i[6] !== e ? (a = () => {
    let c = [];
    const u = () => o(f => {
        if (f.agentRepositoryService !== t || f.subagentIds !== e || f.headerAvailabilityRevision !== n) return f;
        const g = M2c({
          agentRepositoryService: t,
          subagentIds: e
        });
        return E7_(f.snapshots, g) ? f : {
          ...f,
          snapshots: g
        };
      }),
      d = () => {
        for (const f of c) f.dispose();
        c = [];
      },
      h = () => {
        d();
        const f = new Set(),
          g = _ => {
            !_ || f.has(_.id) || !e.has(_.id) || (f.add(_.id), c.push(_.conversationState.onChange(u)));
          };
        for (const _ of t.agents.value) g(_);
        for (const _ of e) g(t.getAgentHeader(_));
      };
    h(), u();
    const p = t.agents.onChange(() => {
      h(), u();
    });
    return () => {
      p.dispose(), d();
    };
  }, l = [t, n, e], i[4] = t, i[5] = n, i[6] = e, i[7] = a, i[8] = l) : (a = i[7], l = i[8]), yAT(a, l), s.snapshots;
}
function TAT(t) {
  const e = new Map();
  for (const [n, i] of t) i && e.set(n, i);
  return e.size > 0 ? e : vjs;
}
function EAT(t, e, n) {
  const i = T7_(11),
    r = n === void 0 ? 0 : n,
    s = cre(),
    o = uDe(e);
  let a;
  i[0] !== o ? (a = new Set(o), i[0] = o, i[1] = a) : a = i[1];
  const c = CAT(s, a, r);
  let u;
  i[2] !== o ? (u = new Map(o.map(xAT)), i[2] = o, i[3] = u) : u = i[3];
  const h = mws(t, u, IAT);
  let p;
  i[4] !== h ? (p = TAT(h), i[4] = h, i[5] = p) : p = i[5];
  const f = p;
  let g;
  i[6] !== f || i[7] !== c ? (g = _AT(c, f), i[6] = f, i[7] = c, i[8] = g) : g = i[8];
  const _ = g;
  let b;
  e: {
    let y;
    if (i[9] !== _) {
      y = new Map();
      for (const [S, k] of _) y.set(S, k.step);
      i[9] = _, i[10] = y;
    } else y = i[10];
    if (y.size === 0) {
      b = C7_;
      break e;
    }
    b = y;
  }
  return b;
}
function IAT(t, e) {
  return wAT(t.getHandleIfLoadedReactive(e));
}
function xAT(t) {
  return [t, void 0];
}
var AAT = L({
  "use-subagent-current-steps.react.js"() {
    "use strict";

    E(), _i(), D1(), CL(), zf(), s4n(), bAT();
  }
});
function RAT(t) {
  return gKe({
    header: t.header,
    isRemote: !!N0(t.workspaceMetadataService, t.header.environment.value),
    workspaceMetadataService: t.workspaceMetadataService
  });
}
var PAT = L({
  "subagent-tray-environment.js"() {
    "use strict";

    E(), Bh(), Kie();
  }
});
import { c as MAT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as DAT, useRef as NAT } from "./react-runtime/react/esm-index-production.js";
function LAT(t) {
  switch (t) {
    case void 0:
      return "unloaded";
    case "generating":
    case "completed":
    case "aborted":
      return t;
    default:
      return "other";
  }
}
function OAT(t) {
  return t.needsAttentionRowIds.length > 0 ? "attention" : fjs(t.activeGroups) > 0 ? "working" : "none";
}
function I7_(t) {
  return t.stateBefore === "needs-attention" || t.stateAfter === "needs-attention" ? 0 : t.terminalFailureBefore !== t.terminalFailureAfter ? 1 : 2;
}
function FAT(t, e) {
  const n = I7_(t) - I7_(e);
  return n !== 0 ? n : t.id < e.id ? -1 : t.id > e.id ? 1 : 0;
}
function BAT(t) {
  return t.trim().length === 0 ? "empty" : Jal(t) ? "terminal_stopped_line" : "other";
}
function UAT(t) {
  const {
    previous: e,
    next: n,
    agentKind: i,
    agentId: r
  } = t;
  if (e.resolveRowDetails === n.resolveRowDetails || e.inputsFingerprint !== n.inputsFingerprint) return;
  const o = [...new Set([...e.rowsById.keys(), ...n.rowsById.keys()])].filter(l => {
    const c = e.rowsById.get(l),
      u = n.rowsById.get(l);
    return c?.state !== u?.state || (c?.terminalFailure ?? !1) !== (u?.terminalFailure ?? !1);
  }).sort();
  if (o.length === 0 && e.pill === n.pill) return;
  const a = o.map(l => {
    const c = e.rowsById.get(l),
      u = n.rowsById.get(l),
      d = n.resolveRowDetails ? u : c,
      h = u ?? c;
    return {
      id: l,
      isCloudId: wc(l),
      stateBefore: c?.state ?? "absent",
      stateAfter: u?.state ?? "absent",
      terminalFailureBefore: c?.terminalFailure ?? !1,
      terminalFailureAfter: u?.terminalFailure ?? !1,
      headerStatus: h?.headerStatus ?? "none",
      headerPendingInteraction: h?.headerPendingInteraction ?? !1,
      handleStatus: h?.handleStatus ?? "unloaded",
      expandedSubtitleClass: BAT(d?.task ?? "")
    };
  }).sort(FAT).slice(0, A7_);
  return {
    direction: n.resolveRowDetails ? "collapsed_to_expanded" : "expanded_to_collapsed",
    agentKind: i,
    agentId: r,
    pillBefore: e.pill,
    pillAfter: n.pill,
    changedRowCount: o.length,
    rows: a
  };
}
function jAT(t) {
  const e = MAT(6),
    {
      structuredLogService: n,
      agentKind: i,
      agentId: r,
      takeSnapshot: s
    } = t,
    o = NAT(void 0);
  let a, l;
  e[0] !== r || e[1] !== i || e[2] !== n || e[3] !== s ? (a = () => {
    const c = o.current,
      u = s();
    if (o.current = u, c === void 0) return;
    const d = UAT({
      previous: c,
      next: u,
      agentKind: i,
      agentId: r
    });
    d !== void 0 && n?.warn("composer", x7_, {
      ...d
    });
  }, l = [r, i, n, s], e[0] = r, e[1] = i, e[2] = n, e[3] = s, e[4] = a, e[5] = l) : (a = e[4], l = e[5]), DAT(a, l);
}
var x7_,
  A7_,
  $AT = L({
    "subagent-tray-mode-flip-telemetry.react.js"() {
      "use strict";

      E(), mp(), Fbe(), hDt(), x7_ = "Agents tray pill indicator flipped on expand/collapse (row builders disagree)", A7_ = 10;
    }
  });
function HAT(t) {
  const e = t?.diffStats;
  return e ? (e.totalFiles ?? 0) > 0 || (e.totalAdded ?? 0) > 0 || (e.totalRemoved ?? 0) > 0 ? "has-changes" : "no-changes" : t?.cachedFileCount !== void 0 ? t.cachedFileCount > 0 ? "has-changes" : "no-changes" : "unknown";
}
function WAT(t) {
  const e = HAT(t);
  if (e !== "unknown") return e === "has-changes";
}
function GAT(t) {
  const e = t?.diffStats;
  if (!e) return;
  const n = e.totalAdded ?? 0,
    i = e.totalRemoved ?? 0;
  if (!(n === 0 && i === 0)) return {
    added: n,
    removed: i
  };
}
var qAT = L({
  "composerCloudTaskActionModel.js"() {
    "use strict";

    E(), Su();
  }
});
import { c as zAT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as VAT, useRef as KAT, useState as YAT } from "./react-runtime/react/esm-index-production.js";
function XAT({
  agentIds: t,
  backgroundComposerDataService: e,
  settledRequestIds: n
}) {
  const i = new Map(),
    r = e.isBackgroundWindow() ? void 0 : e.data.backgroundComposers,
    s = new Map(r?.map(o => [o.bcId, o]));
  for (const o of t) {
    const a = s.get(o),
      l = WAT(a),
      c = l === void 0 && (!n.has(o) || a?.isComputingDiffs === !0);
    i.set(o, l === !0 ? {
      status: "reviewable",
      reviewDiffLineStats: GAT(a)
    } : c ? {
      status: "pending"
    } : {
      status: "not-reviewable"
    });
  }
  return i;
}
function QAT(t) {
  const e = zAT(9),
    {
      agentIds: n,
      trayWorkspace: i
    } = t,
    r = ji(i, RA),
    s = ji(i, XS),
    [o, a] = YAT(ZAT);
  let l;
  e[0] !== n || e[1] !== r || e[2] !== o ? (l = {
    agentIds: n,
    backgroundComposerDataService: r,
    settledRequestIds: o
  }, e[0] = n, e[1] = r, e[2] = o, e[3] = l) : l = e[3];
  const u = O2(l, XAT);
  let d;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (d = new Set(), e[4] = d) : d = e[4];
  const h = KAT(d);
  let p, f;
  return e[5] !== n || e[6] !== s ? (p = () => {
    for (const g of n) {
      if (h.current.has(g)) continue;
      h.current.add(g);
      const _ = () => {
        a(b => b.has(g) ? b : new Set(b).add(g));
      };
      s.ensureDiffStatsForBc(g).then(_).catch(b => {
        _(), Sr(b);
      });
    }
  }, f = [n, s], e[5] = n, e[6] = s, e[7] = p, e[8] = f) : (p = e[7], f = e[8]), VAT(p, f), u;
}
function ZAT() {
  return new Set();
}
var JAT = L({
  "use-completed-cloud-subagent-data.react.js"() {
    "use strict";

    E(), bi(), mI(), jB(), qAT(), Yn(), zf();
  }
});
import { c as eRT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function tRT(t) {
  if (!t) return R7_;
  const e = h1e(rxi(t)),
    n = dTs(t),
    i = h1e([...e, ...n]),
    r = K$0(t, i),
    s = Bvf(t),
    o = {};
  for (const a of i) {
    const l = s.get(a);
    l !== void 0 && (o[a] = l);
  }
  return {
    cloudChildIds: e.filter(wc).sort(),
    pendingTaskAgentIds: n,
    placeholderLabelsByAgentId: r,
    legacyIdsByCanonicalId: o
  };
}
function nRT(t) {
  const e = eRT(4);
  let n;
  e[0] !== t ? (n = o => {
    const a = t?.onChange(o);
    return () => a?.dispose();
  }, e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  return e[2] !== t?.value ? (r = () => tRT(t?.value), e[2] = t?.value, e[3] = r) : r = e[3], VO(i, r);
}
var D2c,
  R7_,
  P7_ = L({
    "use-subagent-tray-parent-conversation.react.js"() {
      "use strict";

      E(), mp(), YG(), KAt(), pjs(), D2c = {
        cloudChildIds: [],
        pendingTaskAgentIds: [],
        placeholderLabelsByAgentId: {},
        legacyIdsByCanonicalId: {}
      }, R7_ = D2c;
    }
  });
import { c as _js } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as A3e, useEffect as N2c, useMemo as FU, useRef as iRT, useState as M7_ } from "./react-runtime/react/esm-index-production.js";
function D7_(t, e) {
  const n = t?.supersededComposerIds;
  return n?.length ? {
    ...e,
    supersededComposerIds: h1e([...n, ...(e.supersededComposerIds ?? [])])
  } : e;
}
function rRT(t) {
  const e = t?.backgroundCompletionStatus;
  if (e !== void 0) return e === "error" ? "error" : "done";
  const n = t?.terminationReason;
  if (n !== void 0) return n === "error" ? "error" : "done";
  const i = t?.status;
  if (i !== void 0) return i === "error" ? "error" : FPe(i) ? "in_progress" : "done";
}
function N7_(t) {
  const e = new Map();
  if (!t) return e;
  const n = [],
    i = t.data.fullConversationHeadersOnly ?? [];
  i[g4];
  const r = ws(() => [...Jc(i)]),
    s = t.data.conversationMap,
    o = t.data.conversationState,
    a = o?.subagentRunsByParentToolCallId,
    l = r[r.length - 1];
  l !== void 0 && s[l.bubbleId]?.toolFormerData?.tool;
  for (let u = 0, d = r.length; u < d; u++) {
    const h = r[u],
      p = h.grouping?.toolFormerTool,
      f = p === St.TASK_V2;
    if (p !== void 0 && !f || !(f || ws(() => s[h.bubbleId]?.toolFormerData?.tool === St.TASK_V2))) continue;
    const y = s[h.bubbleId]?.toolFormerData;
    if (y?.tool !== St.TASK_V2) continue;
    const S = gll(o, y, {
      subagentRuns: a
    });
    if (!S) continue;
    const k = y.toolCall?.tool.case === "taskToolCall" ? y.toolCall.tool.value.args : void 0,
      w = (y.params?.description ?? k?.description)?.trim(),
      T = Rts(k),
      I = y.additionalData?.supersededSubagentComposerIds?.filter(A => A.trim().length > 0 && A !== S);
    n.push({
      rawComposerId: S,
      fields: {
        ...(w ? {
          description: xUr(w) ?? w
        } : {}),
        ...(T ? {
          environment: T
        } : {}),
        ...(I?.length ? {
          supersededComposerIds: I
        } : {}),
        statusOverride: rRT(y.additionalData),
        ...(y.toolCallId ? {
          toolCallId: y.toolCallId
        } : {})
      }
    });
  }
  if (n.length === 0) return e;
  const c = hEt(t.data.conversationState, n.map(u => u.rawComposerId));
  for (const {
    rawComposerId: u,
    fields: d
  } of n) {
    const h = c.get(u);
    h !== void 0 && e.set(h, D7_(e.get(h), d));
  }
  return e;
}
function L7_(t, e, n) {
  const i = {};
  for (const [r, s] of t) s.statusOverride !== void 0 && n?.has(r) !== !0 && (i[r] = s.statusOverride);
  for (const r of e) n?.has(r) !== !0 && (i[r] ??= "in_progress");
  return i;
}
function sRT(t, e) {
  if (t.length === 0) return $7_;
  const n = new Set(t),
    i = new Map(),
    r = e();
  r[g4];
  const s = Jc(r);
  for (let o = 0, a = s.length; o < a; o++) {
    const l = s[o].composerId;
    if (!n.has(l)) continue;
    const c = ws(() => r[o]),
      u = c.createdFromBackgroundAgent?.bcId.trim() || void 0;
    if (i.set(l, {
      name: c.name?.trim() ?? "",
      backgroundComposerId: u,
      hasBlockingPendingActions: c.hasBlockingPendingActions ?? !1
    }), i.size === n.size) break;
  }
  return i;
}
function oRT({
  composerDataService: t,
  composerIds: e
}) {
  return sRT(e, () => t.allComposersData.allComposers);
}