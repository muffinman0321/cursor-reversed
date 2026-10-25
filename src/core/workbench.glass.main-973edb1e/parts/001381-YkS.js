function YkS({
  footers: t,
  humanBubbleId: e,
  continuationHumanBubbleIds: n,
  isLastTurn: i,
  pairIndex: r,
  turnHumanRowId: s,
  turnRows: o,
  durationMetadataBySourceId: a
}) {
  const l = [],
    c = Vjr(o),
    u = QUr(o),
    d = u === -1 ? void 0 : o[u],
    h = d?.kind === "assistantMarkdown" ? d.entry.sourceIds[0] : void 0;
  if (t.includeTurnActions && d !== void 0 && h !== void 0) {
    const p = Vgp(VkS(o, u), d.sourceIds, a);
    l.push({
      kind: "turnActions",
      rowId: `turn-actions:${s}`,
      sourceIds: c,
      humanBubbleId: e,
      ...(n.length === 0 ? {} : {
        continuationHumanBubbleIds: n
      }),
      finalBubbleId: h,
      turnBubbleIds: c,
      isLastTurn: i,
      ...(p === void 0 ? {} : {
        workDurationMs: p
      })
    });
  }
  return t.includeEndOfTurnSummary && i && c.length > 0 && l.push({
    kind: "endOfTurnSummary",
    rowId: `end-of-turn-summary:${s}`,
    sourceIds: c,
    turnBubbleIds: c,
    pairIndex: r
  }), l;
}
function XkS({
  footers: t,
  humanBubbleId: e,
  pairIndex: n,
  turnHumanRowId: i,
  turnRows: r,
  hostsTailStatus: s
}) {
  const o = [],
    a = Vjr(r);
  return t.includeTurnActions && o.push({
    kind: "turnActions",
    rowId: `turn-actions:${i}`,
    sourceIds: a,
    humanBubbleId: e,
    turnBubbleIds: a,
    isLastTurn: !0,
    isPending: !0,
    ...(s ? {
      presentation: "project"
    } : {})
  }), t.includeEndOfTurnSummary && o.push({
    kind: "endOfTurnSummary",
    rowId: `end-of-turn-summary:${i}`,
    sourceIds: a,
    turnBubbleIds: a,
    pairIndex: n,
    isPending: !0
  }), o;
}
function Vjr(t) {
  const e = new Set();
  for (const n of t) for (const i of n.sourceIds) e.add(i);
  return [...e];
}
function QkS(t) {
  const e = [{
    leadNotifications: [],
    work: []
  }];
  for (const n of t) {
    const i = e[e.length - 1];
    n.kind === "notification" ? i.work.length > 0 ? e.push({
      leadNotifications: [n],
      work: []
    }) : i.leadNotifications.push(n) : i.work.push(n);
  }
  return e;
}
function ZkS(t, e) {
  let n = e;
  for (; n < t.length;) {
    const i = t[n];
    if (i.kind === "human" && !Dne(i) && !A_e(i)) break;
    n += 1;
  }
  return n;
}
function JkS(t) {
  let e = t.length;
  for (; e > 0 && ppp(t[e - 1]);) e -= 1;
  return e === t.length ? t : t.slice(0, e);
}
function Kgp(t, e, n) {
  const i = n.turnStartLoaded !== !1;
  if (n.useProjectWorkGrouping) return n0S({
    turnHumanRowId: t,
    workRows: e,
    isCompletedTurn: n.isCompletedTurn,
    durationMetadataBySourceId: n.durationMetadataBySourceId,
    runningTaskBySourceId: n.runningTaskBySourceId,
    standaloneAssistantMarkdownSourceIds: n.standaloneAssistantMarkdownSourceIds,
    isWorkGroupExpanded: n.getWorkGroupExpansionOverride,
    staleProgressSourceIds: n.staleProgressSourceIds,
    reservesLiveGroupRow: n.reservesLiveGroupRow === !0,
    turnStartLoaded: i
  });
  const r = n.trimSettledThinkingTail ? JkS(e) : e,
    s = QkS(r),
    o = [];
  for (let a = 0; a < s.length; a++) {
    const l = s[a];
    o.push(...l.leadNotifications);
    const c = a === s.length - 1,
      u = n.isCompletedTurn || !c && !l.work.some(YUr),
      d = a === 0 || !i ? t : `${t}:seg${a}`;
    o.push(...e0S({
      idPrefix: d,
      turnHumanRowId: t,
      workRows: l.work,
      completed: u,
      defaultOpen: n.isLastTurn && n.unfoldLatestTurn,
      durationMetadataBySourceId: n.durationMetadataBySourceId,
      runningTaskBySourceId: n.runningTaskBySourceId,
      showWorkInProgressHeader: n.showWorkInProgressHeader,
      standaloneAssistantMarkdownSourceIds: n.standaloneAssistantMarkdownSourceIds
    }));
  }
  return o;
}
function e0S(t) {
  const {
    idPrefix: e,
    turnHumanRowId: n,
    workRows: i
  } = t;
  if (i.length === 0) return [];
  if (!t.completed) {
    const h = t.showWorkInProgressHeader ? r0S(e, i, t.durationMetadataBySourceId) : void 0,
      p = qgp(i);
    return h ? [h, ...p] : p;
  }
  if (i.some(h => j0n(h, t.standaloneAssistantMarkdownSourceIds))) return t0S(t);
  const r = QUr(i);
  if (r <= 0) return [...i];
  const s = i0S(i, r);
  if (s < 0) return [...i];
  const o = i.slice(0, s + 1);
  if (!o.every(VUr) || o.some(HAa)) return [...i];
  const a = i[r];
  if (a?.kind !== "assistantMarkdown") return [...i];
  const l = Swe(o),
    c = Djr([...l, ...Swe(i.slice(r + 1))], a.sourceIds, t.durationMetadataBySourceId),
    u = Jfp([...l, ...a.sourceIds], t.durationMetadataBySourceId),
    d = BAa(l, t.runningTaskBySourceId);
  return [{
    kind: "workGroup",
    rowId: `work-group:${e}:${a.rowId}`,
    rows: o,
    sourceIds: l,
    turnHumanRowId: n,
    state: {
      kind: "completed",
      finalAssistantRowId: a.rowId,
      ...(c === void 0 ? {} : {
        durationMs: c
      }),
      ...(u === void 0 ? {} : {
        routedModelLabel: u
      })
    },
    ...UAa(d),
    ...(t.defaultOpen ? {
      defaultOpen: !0
    } : {})
  }, ...i.slice(s + 1)];
}
function t0S(t) {
  const e = [];
  let n = 0,
    i;
  for (let r = 0; r <= t.workRows.length; r += 1) {
    const s = t.workRows[r],
      o = s !== void 0 && j0n(s, t.standaloneAssistantMarkdownSourceIds) ? s : void 0,
      a = r === t.workRows.length;
    if (o === void 0 && !a) continue;
    const l = t.workRows.slice(n, r),
      c = o ?? i;
    if (c !== void 0 && l.some($Aa) && l.every(VUr) && !l.some(HAa)) {
      const u = Swe(l),
        d = Djr(u, c.sourceIds, t.durationMetadataBySourceId),
        h = Jfp([...u, ...c.sourceIds], t.durationMetadataBySourceId),
        p = BAa(u, t.runningTaskBySourceId);
      e.push({
        kind: "workGroup",
        rowId: `work-group:${t.idPrefix}:${c.rowId}${o === void 0 ? ":trailing" : ""}`,
        rows: l,
        sourceIds: u,
        turnHumanRowId: t.turnHumanRowId,
        state: {
          kind: "completed",
          finalAssistantRowId: c.rowId,
          ...(d === void 0 ? {} : {
            durationMs: d
          }),
          ...(h === void 0 ? {} : {
            routedModelLabel: h
          })
        },
        ...UAa(p),
        ...(t.defaultOpen ? {
          defaultOpen: !0
        } : {})
      });
    } else e.push(...l);
    o !== void 0 && (e.push(o), i = o, n = r + 1);
  }
  return e;
}
function n0S(t) {
  const e = [];
  let n = 0,
    i,
    r = !1;
  const s = d => i === void 0 ? t.turnStartLoaded ? `work-group:${t.turnHumanRowId}:segment:0` : d === void 0 ? `work-group:${t.turnHumanRowId}:open` : `work-group:before:${d.rowId}` : r || d === void 0 ? `work-group:after:${i.rowId}` : `work-group:before:${d.rowId}`;
  let o;
  const a = (d, h) => {
    if (o === void 0) return;
    const {
      rowId: p,
      workRows: f,
      messages: g
    } = o;
    if (o = void 0, f.length === 0 && d.length === 0) {
      e.push(...g);
      return;
    }
    const _ = [...f, ...g, ...d],
      b = g[g.length - 1],
      y = d.length > 0,
      S = h && !t.isCompletedTurn,
      k = y || !YUr(b),
      w = S && k,
      T = t.isWorkGroupExpanded?.(p) === !0,
      I = FAa({
        turnHumanRowId: t.turnHumanRowId,
        rowId: p,
        workRows: T ? _ : [...f, ...d],
        durationRows: _,
        completionSourceIds: y ? Swe([...g, ...d]) : b.sourceIds,
        phase: w ? {
          kind: "active"
        } : {
          kind: "completed",
          finalAssistantRow: b
        },
        durationMetadataBySourceId: t.durationMetadataBySourceId,
        runningTaskBySourceId: t.runningTaskBySourceId,
        staleProgressSourceIds: t.staleProgressSourceIds
      })[0];
    if (I?.kind !== "workGroup") {
      e.push(..._);
      return;
    }
    e.push({
      ...I,
      precedesSentMessage: !0
    }, ...(T ? [] : g));
  };
  for (let d = 0; d < t.workRows.length; d += 1) {
    const h = t.workRows[d];
    if (h === void 0) continue;
    const p = VvS(h, t.standaloneAssistantMarkdownSourceIds);
    if (p.kind === "foldIntoWorkGroup") continue;
    const f = t.workRows.slice(n, d);
    if (n = d + 1, p.kind === "standaloneAssistantMessage" && o !== void 0 && f.length === 0) {
      o.messages.push(p.row), i = p.row, r = !1;
      continue;
    }
    a([], !1);
    const g = s(p.row);
    if (p.kind === "keepVisibleAndBreakEpisode") {
      const _ = p.row;
      e.push(...FAa({
        turnHumanRowId: t.turnHumanRowId,
        rowId: g,
        workRows: f,
        phase: {
          kind: "completed"
        },
        completionSourceIds: _.sourceIds,
        durationMetadataBySourceId: t.durationMetadataBySourceId,
        runningTaskBySourceId: t.runningTaskBySourceId,
        staleProgressSourceIds: t.staleProgressSourceIds
      }), _);
    } else o = {
      rowId: g,
      workRows: f,
      messages: [p.row]
    };
    i = p.row, r = p.kind === "keepVisibleAndBreakEpisode";
  }
  const l = t.workRows.slice(n);
  if (o !== void 0) return a(l, !0), e;
  const c = s(void 0);
  if (t.reservesLiveGroupRow && l.length === 0 && e.length === 0 && !t.isCompletedTurn) return e.push({
    kind: "workGroup",
    rowId: c,
    rows: [],
    sourceIds: [],
    turnHumanRowId: t.turnHumanRowId,
    presentation: "project",
    state: {
      kind: "active"
    }
  }), e;
  if (t.isCompletedTurn && HAa(i) && l.length > 0 && l.every(s0S)) return e;
  const u = l[QUr(l)];
  return e.push(...FAa({
    turnHumanRowId: t.turnHumanRowId,
    rowId: c,
    workRows: l,
    phase: t.isCompletedTurn ? {
      kind: "completed",
      ...(u?.kind === "assistantMarkdown" ? {
        finalAssistantRow: u
      } : {})
    } : {
      kind: "active"
    },
    durationMetadataBySourceId: t.durationMetadataBySourceId,
    runningTaskBySourceId: t.runningTaskBySourceId,
    staleProgressSourceIds: t.staleProgressSourceIds
  })), e;
}
function Ygp(t) {
  const e = t.findLastIndex(n => Dne(n));
  return e <= 0 ? void 0 : new Set(Swe(t.slice(0, e)));
}
function Xgp(t) {
  return Dne(t) || XUr(t);
}
function i0S(t, e) {
  for (let n = e - 1; n >= 0; n -= 1) {
    const i = t[n];
    if (i !== void 0 && $Aa(i)) return n;
  }
  return -1;
}
function r0S(t, e, n) {
  if (!e.some($Aa)) return;
  const i = Mjr(Swe(e), n);
  return {
    kind: "workInProgressHeader",
    rowId: `work-in-progress:${t}`,
    sourceIds: [],
    turnHumanRowId: t,
    ...(i === void 0 ? {} : {
      startMs: i
    })
  };
}
function $Aa(t) {
  return t.kind === "activity" || t.kind === "activityGroup" || t.kind === "toolPlaceholder";
}
function HAa(t) {
  return (t?.kind === "activity" || t?.kind === "toolPlaceholder") && t.entry.standaloneInTurn === !0;
}
function s0S(t) {
  return t.kind === "activity" ? t.entry.step.type === "thinking" : t.kind === "activityGroup" && t.items.every(e => e.kind === "activity" && e.step.type === "thinking");
}
var Qgp = L({
  "turn-work-grouping.js"() {
    "use strict";

    E(), $kS(), kwe(), U0n(), L_i();
  }
});
function WAa(t, e) {
  const n = a0S(t, e),
    i = e?.firstUnreadSourceId;
  return i === void 0 ? n : o0S(n, i, e?.workGrouping);
}
function o0S(t, e, n) {
  const i = t.findIndex(o => o.sourceIds.includes(e));
  if (i === -1) return t;
  const r = {
      kind: "unreadDivider",
      rowId: `unread-divider:${e}`,
      sourceIds: []
    },
    s = t[i];
  if (s?.kind === "workGroup") {
    const a = n?.getWorkGroupExpansionOverride?.(s.rowId) ?? s.defaultOpen === !0 ? s.rows.findIndex(l => l.sourceIds.includes(e)) : -1;
    if (a !== -1) return [...t.slice(0, i), {
      ...s,
      rows: [...s.rows.slice(0, a), r, ...s.rows.slice(a)]
    }, ...t.slice(i + 1)];
  }
  return [...t.slice(0, i), r, ...t.slice(i)];
}
function a0S(t, e) {
  const n = e?.workGrouping !== void 0 && jAa(e.workGrouping),
    i = UkS(YvS(e?.floatSteers === !0 ? LkS(t) : t, e?.conversationDensity));
  if (!e?.workGrouping) return i.filter(o => !Dne(o));
  const r = IkS(i, e.workGrouping.isConversationGenerating),
    s = n && e.workGrouping.useProjectTranscriptPresentation === !0;
  return zgp(s ? l0S(r) : r, e.workGrouping);
}
function l0S(t) {
  return t.flatMap(e => {
    if (e.kind !== "notification" || e.collapsedRows.length === 0) return [e];
    const {
      header: n,
      liftedRows: i
    } = Zgp(e);
    return [n, ...i];
  });
}
function Zgp(t) {
  const e = [],
    n = [];
  for (const i of t.collapsedRows) {
    if (i.kind !== "notification") {
      n.push(i);
      continue;
    }
    const r = Zgp(i);
    e.push(r.header), n.push(...r.liftedRows);
  }
  return {
    header: {
      ...t,
      collapsedRows: e,
      sourceIds: Swe([t.entry, ...e])
    },
    liftedRows: n
  };
}
var c0S = L({
  "build-agent-transcript-rows.js"() {
    "use strict";

    E(), nxa(), NkS(), BkS(), jkS(), kwe(), Qgp();
  }
});
function Jgp({
  rows: t,
  getHumanRowKickoffIds: e,
  isTranscriptOpeningRow: n,
  kickoffMessageId: i,
  pinToStart: r,
  hasResolvedBcId: s,
  isEnvironmentStatusVisible: o
}) {
  if (!s || !o) return;
  const a = u => i !== void 0 && u.includes(i),
    l = t.some(u => {
      const d = e(u);
      return d !== void 0 && a(d);
    });
  if (!r) for (const [u, d] of t.entries()) {
    const h = e(d);
    if (h !== void 0 && (!l || a(h))) return {
      kind: "after-human",
      anchorIndex: u
    };
  }
  let c = 0;
  for (; c < t.length && n(t[c]);) c += 1;
  return {
    kind: "at-start",
    insertIndex: c
  };
}
var u0S = L({
  "environment-status-placement.js"() {
    "use strict";

    E();
  }
});
function evp(t, e) {
  if (e.status === "error" || e.status === "expired" || e.status === "archived" || e.serverStatus === "error") return !1;
  const n = e.status === "running" || e.serverStatus === "creating" || e.serverStatus === "running";
  return e.firstTokenStreamed ? t && !e.hasWaterfallContent && (n || !e.isVmReady) : n || t && !e.isVmReady;
}
function tvp(t) {
  return t.isPreparingRequest || t.hasWaterfallContent || t.isStartingUp || t.hasInternalTimings || t.hasEnvironmentLine || t.hasStartupWarnings;
}
var d0S = L({
  "environment-status-visibility.js"() {
    "use strict";

    E();
  }
});
function nvp(t) {
  return t?.includes(qAa) === !0;
}
function ivp({
  status: t,
  taskId: e
}) {
  return nvp(e) ? "Monitored" : t === "aborted" ? "Stopped" : "Finished";
}
function Kjr(t) {
  return t ?? "shell";
}
function GAa(t) {
  return t === "subagent";
}
function rvp({
  metadataTitle: t,
  parsedTitle: e
}) {
  const n = Yjr(t) ?? Yjr(e);
  if (n !== void 0) return xUr(n) ?? n;
}
function svp(t) {
  switch (t) {
    case "slack":
      return "Slack message";
    case "github":
      return "GitHub event";
    case "origin":
      return "Origin event";
    default:
      return "Subscription event";
  }
}
function ovp({
  displayLabel: t,
  title: e,
  source: n
}) {
  return Yjr(t) ?? Yjr(e) ?? svp(n);
}
function avp(t) {
  return t.isSimulated && !t.isPlanExecution && t.hasUserAuthoredContent !== !0 && t.isVisibleBackgroundTaskCompletion !== !0 && !t.hasActionChipDisplay && !t.hasEventNotification;
}
function Yjr(t) {
  const e = t?.trim();
  return e || void 0;
}
var qAa,
  h0S = L({
    "human-selection-rules.js"() {
      "use strict";

      E(), Qdp(), qAa = ":task_progress:";
    }
  });
function lvp(t) {
  return t.hasResolvedBcId && t.isConversationGenerating && t.isRunActive && t.trailingContentIsHuman && t.trailingHumanIsOptimistic;
}
var p0S = L({
  "optimistic-planning-placement.js"() {
    "use strict";

    E();
  }
});
function zAa(t) {
  return t.kind === "activity" && t.step.type === "tool-call" && t.step.approval?.status === "pending";
}
function cvp(t, e) {
  !zAa(t) || e.seenEntryIds.has(t.id) || (e.seenEntryIds.add(t.id), e.entries.push(t));
}
function VAa(t, e) {
  if (!t.rowId.startsWith(swn)) switch (t.kind) {
    case "activity":
      cvp(t.entry, e);
      return;
    case "activityGroup":
      for (const n of t.items) cvp(n, e);
      return;
    case "workGroup":
      for (const n of t.rows) VAa(n, e);
      return;
    case "notification":
      for (const n of t.collapsedRows) VAa(n, e);
      return;
    case "assistantMarkdown":
    case "endOfTurnSummary":
    case "hostRow":
    case "human":
    case "statusLine":
    case "subscriptionEvents":
    case "tailStatus":
    case "timeBoundary":
    case "toolPlaceholder":
    case "turnActions":
    case "unreadDivider":
    case "workInProgressHeader":
      return;
    default:
      {
        const n = t;
        return;
      }
  }
}
function uvp(t, e) {
  const n = {
    entries: [],
    seenEntryIds: new Set()
  };
  for (const r of t) VAa(r, n);
  const i = n.entries.find(r => r.id === e) ?? n.entries[0];
  if (i) return {
    row: {
      kind: "activity",
      rowId: $_i,
      entry: i,
      sourceIds: i.sourceIds
    },
    queuedBehind: n.entries.length - 1
  };
}
function dvp(t) {
  return {
    kind: "toolPlaceholder",
    id: t.id,
    sourceIds: t.sourceIds,
    ...(t.lane === void 0 ? {} : {
      lane: t.lane
    }),
    label: "Pending approval",
    reason: "pending-approval",
    isStreaming: !1
  };
}
function Xjr(t, e) {
  let n;
  for (let i = 0; i < t.length; i++) {
    const r = t[i],
      s = e(r);
    n !== void 0 ? n.push(s) : s !== r && (n = [...t.slice(0, i), s]);
  }
  return n ?? t;
}
function m0S(t) {
  return zAa(t) ? dvp(t) : t;
}
function j_i(t) {
  if (t.rowId.startsWith(swn)) return t;
  switch (t.kind) {
    case "activity":
      return zAa(t.entry) ? {
        kind: "toolPlaceholder",
        rowId: t.rowId,
        entry: dvp(t.entry),
        sourceIds: t.entry.sourceIds
      } : t;
    case "activityGroup":
      {
        const e = Xjr(t.items, m0S);
        return e === t.items ? t : {
          ...t,
          items: e
        };
      }
    case "workGroup":
      {
        const e = Xjr(t.rows, n => j_i(n));
        return e === t.rows ? t : {
          ...t,
          rows: e
        };
      }
    case "notification":
      {
        const e = Xjr(t.collapsedRows, n => j_i(n));
        return e === t.collapsedRows ? t : {
          ...t,
          collapsedRows: e
        };
      }
    case "assistantMarkdown":
    case "endOfTurnSummary":
    case "hostRow":
    case "human":
    case "statusLine":
    case "subscriptionEvents":
    case "tailStatus":
    case "timeBoundary":
    case "toolPlaceholder":
    case "turnActions":
    case "unreadDivider":
    case "workInProgressHeader":
      return t;
    default:
      return t;
  }
}
function hvp(t) {
  return Xjr(t, j_i);
}
function pvp(t, e) {
  return e === void 0 ? t : NAa(t, [e.row]);
}
var swn,
  $_i,
  f0S = L({
    "pending-approval.js"() {
      "use strict";

      E(), U_i(), swn = "pending-approval:", $_i = `${swn}current`;
    }
  });
function H_i(t, e) {
  return e.length === 0 ? t : {
    ...t,
    bubbleIds: [...new Set([...t.bubbleIds, ...e])],
    requiredBubbleIds: [...new Set([...t.requiredBubbleIds, ...e])]
  };
}
function mvp({
  items: t,
  hideHumanMessages: e
}) {
  const n = new Set();
  let i = [];
  const r = [];
  for (const s of t) {
    if (s.omit) {
      for (const l of s.dependencyIds) n.add(l);
      let o = r.length - 1;
      for (; o >= 0 && e && r[o].isHumanTranscript;) o -= 1;
      const a = r[o];
      a === void 0 ? i.push(...s.dependencyIds) : r[o] = {
        ...a,
        row: H_i(a.row, s.dependencyIds)
      };
      continue;
    }
    i.length > 0 && (!e || !s.isHumanTranscript) ? (r.push({
      ...s,
      row: H_i(s.row, i)
    }), i = []) : r.push(s);
  }
  return {
    rows: r.map(s => s.row),
    deferredDependencyIds: n,
    trailingDependencyIds: i
  };
}
function fvp({
  items: t,
  trailingDependencyIds: e,
  hideHumanMessages: n
}) {
  if (e.length === 0 || t.length === 0) return t.map(r => r.row);
  let i = 0;
  for (; n && t[i]?.isHumanTranscript === !0;) i += 1;
  return t[i] === void 0 ? t.map(r => r.row) : t.map((r, s) => s === i ? H_i(r.row, e) : r.row);
}
function gvp({
  items: t,
  hideHumanMessages: e
}) {
  return e ? t.filter(n => !n.isHumanTranscript).map(n => n.row) : t.map(n => n.row);
}
var g0S = L({
  "post-fold-row-decorators.js"() {
    "use strict";

    E();
  }
});
function v0S(t) {
  return typeof t == "string" && Object.values(KAa).includes(t);
}
function vvp(t) {
  return t === void 0 ? void 0 : KAa[t];
}
function _vp(t) {
  return t === "codex";
}
var KAa,
  bvp = L({
    "thinking-style.js"() {
      "use strict";

      E(), KAa = {
        DEFAULT: "default",
        CODEX: "codex",
        GPT5: "gpt5"
      };
    }
  });
function _0S(t) {
  const e = k4h(t.text),
    n = t.richText === void 0 ? void 0 : k4h(t.richText);
  if (e === t.text && n === t.richText) return t;
  const i = t.fallback === void 0 && e.trim() === "" && (t.attachments?.length ?? 0) === 0 ? {
    fallback: {
      kind: "empty"
    }
  } : {};
  return {
    ...t,
    text: e,
    ...(n === void 0 ? {} : {
      richText: n
    }),
    ...i
  };
}
function Y5e(t, e) {
  const n = e?.assistantVoice ?? "markdown";
  return t.flatMap(i => b0S(i, n));
}
function b0S(t, e) {
  const n = [t.sourceId];
  if (t.kind === "human") return [{
    kind: "human",
    id: t.sourceId,
    sourceIds: n,
    message: _0S(t.message),
    ...(t.hidden === !0 ? {
      hidden: !0
    } : {}),
    ...(t.steer === !0 ? {
      steer: !0
    } : {}),
    ...(t.subscriptionEvent === void 0 ? {} : {
      subscriptionEvent: t.subscriptionEvent
    })
  }];
  if (t.kind === "notification") return [{
    kind: "notification",
    id: t.sourceId,
    sourceIds: n,
    action: t.action,
    ...(t.title === void 0 ? {} : {
      title: t.title
    }),
    taskKind: t.taskKind,
    navigable: t.navigable,
    count: 1
  }];
  if (t.summarization !== void 0) return [{
    kind: "statusLine",
    id: `${t.sourceId}:summarization`,
    sourceIds: n,
    action: t.isStreaming ? yvp : t.summarization === "aborted" ? kvp : Svp,
    isStreaming: t.isStreaming
  }];
  const i = [],
    r = t.tool?.suppress === !0,
    s = e === "sentMessage";
  if (s && t.sentMessage !== void 0) i.push({
    kind: "assistantMarkdown",
    id: `${t.sourceId}:send-message-markdown`,
    sourceIds: n,
    markdown: t.sentMessage.markdown,
    isStreaming: t.isStreaming,
    standaloneInTurn: !0,
    ...(t.sentMessage.reservedMinHeight === void 0 ? {} : {
      reservedMinHeight: t.sentMessage.reservedMinHeight
    })
  });else if (t.tool !== void 0 && t.tool.suppress !== !0) {
    const {
      suppress: a,
      ...l
    } = t.tool;
    i.push({
      ...l,
      sourceIds: n
    });
  }
  const o = _vp(t.thinkingStyle);
  if (t.thinking !== void 0 && i.push({
    kind: "activity",
    id: `${t.sourceId}:thinking`,
    sourceIds: n,
    isStreaming: t.isStreaming,
    step: {
      type: "thinking",
      thinking: t.thinking.text,
      thinkingDurationMs: t.thinking.durationMs,
      status: t.isStreaming && t.thinking.durationMs === void 0 ? "generating" : "none",
      parseHeaders: o
    }
  }), t.markdown !== void 0 && (s ? t.markdown.loadFailed !== !0 && i.push({
    kind: "activity",
    id: `${t.sourceId}:assistant-markdown-thinking`,
    sourceIds: n,
    isStreaming: t.isStreaming,
    step: {
      type: "thinking",
      thinking: t.markdown.text,
      status: t.isStreaming ? "generating" : "none",
      parseHeaders: o
    }
  }) : i.push({
    kind: "assistantMarkdown",
    id: `${t.sourceId}:markdown`,
    sourceIds: n,
    markdown: t.markdown.text,
    isStreaming: t.isStreaming,
    ...(t.markdown.reservedMinHeight === void 0 ? {} : {
      reservedMinHeight: t.markdown.reservedMinHeight
    }),
    ...(t.markdown.loadFailed === !0 ? {
      loadFailed: !0
    } : {})
  })), t.serviceStatus === !0 && i.push({
    kind: "hostRow",
    id: `${t.sourceId}:service-status`,
    sourceIds: n,
    subtype: "serviceStatus",
    content: "Status update"
  }), i.length === 0 && !r && t.placeholder !== void 0) {
    const {
      suppress: a,
      ...l
    } = t.placeholder;
    i.push({
      ...l,
      sourceIds: n
    });
  }
  return i;
}
var yvp,
  Svp,
  kvp,
  y0S = L({
    "project-agent-transcript-entries.js"() {
      "use strict";

      E(), bvp(), v91(), yvp = "Summarizing chat context", Svp = "Chat context summarized", kvp = "Summarization stopped";
    }
  });
import { jsx as vGe, jsxs as S0S, Fragment as k0S } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as w0S } from "./react-runtime/react/esm-compiler-runtime-production.js";
function C0S() {
  return Cvp.base;
}
function T0S() {
  return Tvp.base;
}
function E0S() {
  return Evp.base;
}
function I0S(t, e) {
  return [Qjr.base, t === "ghost" ? Qjr.variantGhost : null, e === "hover-swap" ? Qjr.swapFade : null];
}
function x0S(t) {
  return [Wui.root, XZ.base, t.size === "sm" ? XZ.sizeSm : XZ.sizeMd, R0S(t.color), t.reveal === "hover-swap" ? XZ.revealSwap : null];
}
function A0S(t) {
  switch (t) {
    case "primary":
      return bP.colorPrimary;
    case "secondary":
      return bP.colorSecondary;
    case "yellow":
      return bP.colorYellow;
    case "red":
      return bP.colorRed;
    case "green":
      return bP.colorGreen;
    case "cyan":
      return bP.colorCyan;
    case "blue":
      return bP.colorBlue;
    case "magenta":
      return bP.colorMagenta;
    case "orange":
      return bP.colorOrange;
    case "purple":
      return bP.colorPurple;
    case "git-added":
      return bP.colorGitAdded;
    case "git-removed":
      return bP.colorGitRemoved;
    case "brand":
      return bP.colorBrand;
  }
}
function R0S(t) {
  switch (t) {
    case "primary":
      return XZ.hoverPrimary;
    case "secondary":
      return XZ.hoverSecondary;
    case "yellow":
      return XZ.hoverYellow;
    case "red":
      return XZ.hoverRed;
    case "green":
      return XZ.hoverGreen;
    case "cyan":
      return XZ.hoverCyan;
    case "blue":
      return XZ.hoverBlue;
    case "magenta":
      return XZ.hoverMagenta;
    case "orange":
      return XZ.hoverOrange;
    case "purple":
      return XZ.hoverPurple;
    case "git-added":
      return XZ.hoverGitAdded;
    case "git-removed":
      return XZ.hoverGitRemoved;
    case "brand":
      return XZ.hoverBrand;
  }
}
function DD(t) {
  const e = w0S(114);
  let n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M;
  e[0] !== t ? ({
    children: n,
    variant: y,
    color: S,
    appearance: k,
    emphasis: w,
    iconOnly: T,
    size: I,
    onClick: h,
    onClose: p,
    closeReveal: A,
    closeLabel: r,
    selected: g,
    icon: o,
    leadingContent: c,
    supplemental: b,
    keyboardHint: a,
    disabled: P,
    title: M,
    className: i,
    style: _,
    rootStyle: f,
    leadingStyle: u,
    labelStyle: l,
    ref: s,
    ...d
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h, e[12] = p, e[13] = f, e[14] = g, e[15] = _, e[16] = b, e[17] = y, e[18] = S, e[19] = k, e[20] = w, e[21] = T, e[22] = I, e[23] = A, e[24] = P, e[25] = M) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11], p = e[12], f = e[13], g = e[14], _ = e[15], b = e[16], y = e[17], S = e[18], k = e[19], w = e[20], T = e[21], I = e[22], A = e[23], P = e[24], M = e[25]);
  const N = y === void 0 ? "ghost" : y,
    O = S === void 0 ? "primary" : S,
    U = k === void 0 ? "default" : k,
    j = w === void 0 ? "fill" : w,
    $ = T === void 0 ? !1 : T,
    H = I === void 0 ? "md" : I,
    W = A === void 0 ? "static" : A,
    z = P === void 0 ? !1 : P;
  let K;
  e[26] !== p ? (K = Re => {
    Re.stopPropagation(), p?.();
  }, e[26] = p, e[27] = K) : K = e[27];
  const G = K;
  let Y;
  e[28] !== d || e[29] !== p ? (Y = Re => {
    d.onKeyDown?.(Re), !(Re.defaultPrevented || !p || Re.key !== "Backspace" && Re.key !== "Delete") && (Re.preventDefault(), p());
  }, e[28] = d, e[29] = p, e[30] = Y) : Y = e[30];
  const Q = Y,
    X = !!h,
    ee = N === "ghost" && j === "border",
    te = !!p && W === "hover-swap",
    ie = te ? "hover-swap" : "static",
    re = H === "sm" ? bP.sizeSm : bP.sizeMd,
    se = N === "ghost" ? bP.variantGhost : bP.variantFilled;
  let oe;
  e[31] !== U || e[32] !== i || e[33] !== O || e[34] !== z || e[35] !== $ || e[36] !== ee || e[37] !== X || e[38] !== te || e[39] !== p || e[40] !== f || e[41] !== g || e[42] !== H || e[43] !== _ || e[44] !== re || e[45] !== se || e[46] !== N ? (oe = yr({
    rootClass: "ui-pill",
    stylexStyles: [bP.base, re, se, N === "filled" ? A0S(O) : null, N === "ghost" && X && !z ? bP.ghostInteractive : null, N === "ghost" && X && g && !ee ? bP.ghostSelected : null, N === "filled" && X && !z ? bP.filledInteractive : null, ee ? z ? bP.emphasisBorderDisabled : bP.emphasisBorder : null, ee && X && g ? bP.emphasisBorderSelectedText : null, U === "success" ? bP.appearanceSuccess : null, U === "primary" ? bP.appearancePrimary : null, p && !te && !$ ? bP.withClose : null, te && !$ ? [wvp, bP.closeRevealSwapRoot] : null, $ ? [bP.iconOnly, H === "sm" ? bP.iconOnlySm : bP.iconOnlyMd] : null, z ? bP.disabled : null, f],
    className: i,
    style: _
  }), e[31] = U, e[32] = i, e[33] = O, e[34] = z, e[35] = $, e[36] = ee, e[37] = X, e[38] = te, e[39] = p, e[40] = f, e[41] = g, e[42] = H, e[43] = _, e[44] = re, e[45] = se, e[46] = N, e[47] = oe) : oe = e[47];
  const le = oe;
  let ce, ae, de, ue, pe, me, fe;
  if (e[48] !== n || e[49] !== r || e[50] !== O || e[51] !== ie || e[52] !== G || e[53] !== o || e[54] !== $ || e[55] !== X || e[56] !== a || e[57] !== l || e[58] !== c || e[59] !== u || e[60] !== p || e[61] !== H || e[62] !== b || e[63] !== N) {
    const Re = yn(C0S()),
      Me = yn(T0S(), u),
      Fe = yn(E0S(), l),
      we = {
        className: "ui-3nfvp2 ui-6s0dn4 ui-11twubx ui-2lah0s ui-4b2ntj"
      },
      $e = yn(I0S(N, ie)),
      Le = yn(x0S({
        color: O,
        size: H,
        reveal: ie
      }));
    ce = o && vGe($t, {
      name: o,
      size: "sm",
      className: pi("ui-pill__icon", Re.className),
      style: Re.style,
      "aria-hidden": !0
    }), ae = c && vGe("span", {
      className: pi("ui-pill__leading", Me.className),
      style: Me.style,
      children: c
    }), de = !$ && b?.placement === "leading" ? vGe("span", {
      className: pi("ui-pill__supplemental", we.className),
      "data-placement": "leading",
      style: we.style,
      children: b.content
    }) : null, ue = $ ? null : vGe("span", {
      className: pi("ui-pill__label", Fe.className),
      style: Fe.style,
      children: n
    }), pe = !$ && b?.placement === "trailing" ? vGe("span", {
      className: pi("ui-pill__supplemental", we.className),
      "data-placement": "trailing",
      style: we.style,
      children: b.content
    }) : null, me = !$ && a && vGe("span", {
      className: pi("ui-pill__hint", $e.className),
      style: $e.style,
      children: a
    }), fe = !$ && p && vGe("button", {
      type: "button",
      className: pi("ui-pill__close", Le.className),
      style: Le.style,
      tabIndex: X ? -1 : void 0,
      onMouseDown: P0S,
      onClick: G,
      "aria-label": r ?? `Remove ${typeof n == "string" ? n : "item"}`,
      children: vGe($t, {
        name: "close",
        size: "sm",
        "aria-hidden": !0
      })
    }), e[48] = n, e[49] = r, e[50] = O, e[51] = ie, e[52] = G, e[53] = o, e[54] = $, e[55] = X, e[56] = a, e[57] = l, e[58] = c, e[59] = u, e[60] = p, e[61] = H, e[62] = b, e[63] = N, e[64] = ce, e[65] = ae, e[66] = de, e[67] = ue, e[68] = pe, e[69] = me, e[70] = fe;
  } else ce = e[64], ae = e[65], de = e[66], ue = e[67], pe = e[68], me = e[69], fe = e[70];
  let be;
  e[71] !== ce || e[72] !== ae || e[73] !== de || e[74] !== ue || e[75] !== pe || e[76] !== me || e[77] !== fe ? (be = S0S(k0S, {
    children: [ce, ae, de, ue, pe, me, fe]
  }), e[71] = ce, e[72] = ae, e[73] = de, e[74] = ue, e[75] = pe, e[76] = me, e[77] = fe, e[78] = be) : be = e[78];
  const ge = be;
  if (X) {
    const Re = d["aria-expanded"] === void 0 ? g ?? d["aria-pressed"] : d["aria-pressed"],
      Me = g === void 0 ? d["data-selected"] : g || void 0,
      Fe = U === "default" ? void 0 : U,
      we = ee ? "border" : void 0,
      $e = $ || void 0,
      Le = te && !$ ? "hover-swap" : void 0,
      qe = z || void 0;
    let Ue;
    return e[79] !== O || e[80] !== ge || e[81] !== z || e[82] !== s || e[83] !== Q || e[84] !== d || e[85] !== h || e[86] !== le.className || e[87] !== le.style || e[88] !== H || e[89] !== Re || e[90] !== Me || e[91] !== Fe || e[92] !== we || e[93] !== $e || e[94] !== Le || e[95] !== qe || e[96] !== M || e[97] !== N ? (Ue = vGe("button", {
      ...d,
      "aria-pressed": Re,
      className: le.className,
      style: le.style,
      "data-selected": Me,
      "data-variant": N,
      "data-color": O,
      "data-appearance": Fe,
      "data-emphasis": we,
      "data-icon-only": $e,
      "data-pill-close-reveal": Le,
      "data-size": H,
      title: M,
      type: "button",
      onClick: h,
      onKeyDown: Q,
      disabled: z,
      "data-disabled": qe,
      ref: s,
      children: ge
    }), e[79] = O, e[80] = ge, e[81] = z, e[82] = s, e[83] = Q, e[84] = d, e[85] = h, e[86] = le.className, e[87] = le.style, e[88] = H, e[89] = Re, e[90] = Me, e[91] = Fe, e[92] = we, e[93] = $e, e[94] = Le, e[95] = qe, e[96] = M, e[97] = N, e[98] = Ue) : Ue = e[98], Ue;
  }
  const _e = U === "default" ? void 0 : U,
    Ee = ee ? "border" : void 0,
    ye = $ || void 0,
    Te = te && !$ ? "hover-swap" : void 0,
    Ce = z || void 0;
  let De;
  return e[99] !== O || e[100] !== ge || e[101] !== s || e[102] !== d || e[103] !== le.className || e[104] !== le.style || e[105] !== H || e[106] !== _e || e[107] !== Ee || e[108] !== ye || e[109] !== Te || e[110] !== Ce || e[111] !== M || e[112] !== N ? (De = vGe("span", {
    ...d,
    className: le.className,
    style: le.style,
    "data-variant": N,
    "data-color": O,
    "data-appearance": _e,
    "data-emphasis": Ee,
    "data-icon-only": ye,
    "data-pill-close-reveal": Te,
    "data-size": H,
    "data-disabled": Ce,
    title: M,
    ref: s,
    children: ge
  }), e[99] = O, e[100] = ge, e[101] = s, e[102] = d, e[103] = le.className, e[104] = le.style, e[105] = H, e[106] = _e, e[107] = Ee, e[108] = ye, e[109] = Te, e[110] = Ce, e[111] = M, e[112] = N, e[113] = De) : De = e[113], De;
}
function P0S(t) {
  t.preventDefault();
}