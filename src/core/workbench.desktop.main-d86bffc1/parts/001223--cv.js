function $cv(e) {
  return (e.kind === "activity" || e.kind === "toolPlaceholder") && yFs(e.entry);
}
function Hcv(e) {
  return e.kind === "toolPlaceholder" || e.step.type === "tool-call";
}
function ZBi(e, t) {
  return j3s(e) && e.entry.taskKind === t;
}
function Wcv(e) {
  return e?.kind === "assistantMarkdown" && e.entry.standaloneInTurn === !0;
}
var Gcv = W({
  "notification-grouping.js"() {
    "use strict";

    I(), Lde();
  }
});
function jcv(e) {
  let t;
  for (let n = 0; n < e.length; n += 1) {
    const i = e[n];
    if (!Vcv(i)) {
      t?.push(i);
      continue;
    }
    t ?? (t = e.slice(0, n));
    let r = t.length;
    for (; r > 0 && !qcv(t[r - 1]);) r -= 1;
    t.splice(r, 0, i);
  }
  return t ?? e;
}
function Vcv(e) {
  return e.kind === "human" && e.steer === !0 && e.hidden !== !0;
}
function qcv(e) {
  switch (e.kind) {
    case "human":
      return e.hidden !== !0;
    case "assistantMarkdown":
      return !0;
    case "activity":
    case "toolPlaceholder":
    case "hostRow":
    case "statusLine":
    case "notification":
      return !1;
    default:
      {
        const t = e;
        throw new Error(`Unhandled transcript entry kind: ${t}`);
      }
  }
}
var zcv = W({
  "steer-placement.js"() {
    "use strict";

    I();
  }
});
function V3s(e) {
  return e?.kind === "human" && e.entry.hidden !== !0 && e.entry.subscriptionEvent !== void 0;
}
function Kcv(e) {
  const t = [];
  let n = 0;
  for (; n < e.length;) {
    const i = e[n];
    if (!V3s(i)) {
      i !== void 0 && t.push(i), n += 1;
      continue;
    }
    const r = [i],
      s = [i];
    let o = n + 1;
    for (; o < e.length;) {
      const p = e[o];
      if (V3s(p)) {
        r.push(p), s.push(p), o += 1;
        continue;
      }
      if (p?.kind === "human" && p.entry.hidden === !0) {
        r.push(p), o += 1;
        continue;
      }
      break;
    }
    if (s.length === 1) {
      t.push(...r), n = o;
      continue;
    }
    const [a, c, ...l] = s,
      u = {
        kind: "subscriptionEvents",
        rowId: `subscription-events:${a.entry.id}`,
        sourceIds: Pde(s),
        events: [a.entry.subscriptionEvent, c.entry.subscriptionEvent, ...l.map(p => p.entry.subscriptionEvent)]
      };
    let h = !1;
    for (const p of r) V3s(p) ? (t.push({
      ...p,
      entry: {
        ...p.entry,
        hidden: !0
      }
    }), h || (t.push(u), h = !0)) : t.push(p);
    n = o;
  }
  return t;
}
var Ycv = W({
  "subscription-event-grouping.js"() {
    "use strict";

    I(), Lde();
  }
});
function q3s(e) {
  const t = Pde(e.workRows),
    n = z3s(t, e.runningTaskBySourceId),
    r = e.phase.kind === "active" || n.count > 0 ? Iuu(e.workRows) : e.workRows;
  if (r.length === 0 || !r.every(Jou)) return e.workRows;
  const s = Qou(e.workRows, e.staleProgressSourceIds),
    o = e.phase.kind === "completed" ? e.phase.finalAssistantRow : void 0,
    a = oav(e.durationRows ?? e.workRows, e.completionSourceIds ?? o?.sourceIds, e.durationMetadataBySourceId),
    c = VBi(a),
    l = {
      kind: "workGroup",
      rowId: e.rowId,
      rows: r,
      sourceIds: t,
      turnHumanRowId: e.turnHumanRowId,
      presentation: "project",
      ...K3s(n),
      ...(s === void 0 ? {} : {
        progressStatus: s
      })
    };
  return e.phase.kind === "active" ? [{
    ...l,
    state: {
      kind: "active",
      ...(c === void 0 ? {} : {
        durationMs: c
      })
    }
  }] : [{
    ...l,
    state: {
      kind: "completed",
      ...(o === void 0 ? {} : {
        finalAssistantRowId: o.rowId
      }),
      ...(c === void 0 ? {} : {
        durationMs: c,
        spans: a
      })
    }
  }];
}
function Iuu(e) {
  const t = e.length - 1,
    n = e[t];
  if (n?.kind !== "activityGroup" || nau(n)) return e;
  const i = e.slice();
  return i[t] = {
    ...n,
    isActiveTail: !0
  }, i;
}
function z3s(e, t) {
  if (t === void 0 || t.size === 0) return {
    count: 0
  };
  const n = new Set();
  let i;
  for (const r of e) {
    const s = t.get(r);
    s !== void 0 && (n.add(s.runId), s.status !== void 0 && (i = s.status));
  }
  return i === void 0 ? {
    count: n.size
  } : {
    count: n.size,
    latestStatus: i
  };
}
function K3s(e) {
  return e.count === 0 ? {} : {
    runningTaskCount: e.count,
    ...(e.latestStatus === void 0 ? {} : {
      runningTaskStatus: e.latestStatus
    })
  };
}
var Xcv = W({
  "project-work-group.js"() {
    "use strict";

    I(), Lde(), TAn();
  }
});
function Y3s(e) {
  return e.useProjectWorkGrouping === !0 || e.useProjectTranscriptPresentation === !0;
}
function Zcv(e, t) {
  const n = [];
  let i = 0,
    r = 0,
    s,
    o = [],
    a = [];
  const c = Y3s(t),
    l = t.useProjectTranscriptPresentation === !0,
    u = l ? t.turnFooters?.includeEndOfTurnSummary ? {
      includeEndOfTurnSummary: !0
    } : void 0 : t.turnFooters,
    h = !c && t.unfoldLatestTurn === !0,
    p = !c && t.hasRunningSubagentsInLastTurn === !0,
    g = t.restoredFromBubbleId;
  let f = !1;
  const v = Qcv(e, c);
  for (v > 0 && (n.push(...Jcv(e.slice(0, v), t, {
    isLast: v >= e.length,
    isGenerating: t.isConversationGenerating,
    hasRunningSubagents: p,
    continuesAbove: t.transcriptContinuesAbove === !0
  })), i = v); i < e.length;) {
    const b = e[i];
    if (!b) {
      i += 1;
      continue;
    }
    if (b.kind !== "human") {
      n.push(b), i += 1;
      continue;
    }
    const y = c && gBi(b);
    !HX(b) && !y && n.push(b), s === void 0 || !HX(b) && !F_e(b) ? (s = b, o = [], a = []) : HX(b) && a.push(...b.sourceIds);
    const w = y && !HX(b) ? i : i + 1;
    let E = w;
    for (; E < e.length;) {
      const K = e[E];
      if (K?.kind === "human" && !(c && Muu(K))) break;
      E += 1;
    }
    const x = e.slice(w, E);
    for (const K of x) K !== b && K.kind === "human" && a.push(...K.sourceIds);
    const A = x.filter(K => !(c && HX(K)));
    o.push(...A);
    const M = A.some(mBi),
      D = E >= e.length;
    g !== void 0 && (s.sourceIds[0] === g || b.sourceIds.includes(g) || QBi(o).includes(g)) && (f = !0);
    const O = g !== void 0 && f,
      F = E < e.length ? e[E] : void 0,
      H = F !== void 0 && F_e(F),
      B = H || F !== void 0 && HX(F),
      G = D || H,
      q = !(c && u?.includeEndOfTurnSummary === !0 && G && QBi(o).length === 0) && !M && (!D || t.isConversationGenerating === !1 && !p),
      z = clv(e, E),
      Y = z < e.length || t.isConversationGenerating === !1 && !p,
      Z = q && Y && e.slice(E, z).every(K => HX(K) || iau(K)),
      X = Auu(b.rowId, A, {
        durationMetadataBySourceId: t.durationMetadataBySourceId,
        isCompletedTurn: q,
        trimSettledThinkingTail: Z,
        isLastTurn: G,
        runningTaskBySourceId: t.runningTaskBySourceId,
        showWorkInProgressHeader: t.showWorkInProgressHeader === !0,
        unfoldLatestTurn: h,
        useProjectWorkGrouping: c,
        getWorkGroupExpansionOverride: t.getWorkGroupExpansionOverride,
        standaloneAssistantMarkdownSourceIds: t.standaloneAssistantMarkdownSourceIds,
        ...(c ? {
          staleProgressSourceIds: Ruu(x),
          reservesLiveGroupRow: !F_e(b)
        } : {})
      });
    n.push(...(l ? nlv(X, {
      humanBubbleId: s.sourceIds[0],
      isLastTurn: D,
      endsAtSteerOrHiddenBoundary: B,
      turnRows: A,
      durationMetadataBySourceId: t.durationMetadataBySourceId
    }) : X)), u && !B && (q && !O ? n.push(...slv({
      footers: u,
      humanBubbleId: s.sourceIds[0],
      continuationHumanBubbleIds: a,
      isLastTurn: D,
      pairIndex: r,
      turnHumanRowId: s.rowId,
      turnRows: o,
      durationMetadataBySourceId: t.durationMetadataBySourceId
    })) : D && n.push(...olv({
      footers: u,
      humanBubbleId: s.sourceIds[0],
      pairIndex: r,
      turnHumanRowId: s.rowId,
      turnRows: o,
      hostsTailStatus: c
    }))), B || (r += 1), i = E;
  }
  return c ? rav(n, t.durationMetadataBySourceId) : rlv(n);
}
function Qcv(e, t) {
  if (e[0]?.kind === "human") return 0;
  const n = e.findIndex(i => i.kind === "human" && !(t && Muu(i)));
  return n === -1 ? e.length : n;
}
function Jcv(e, t, n) {
  const i = Y3s(t),
    r = e.filter(c => !HX(c)),
    s = !r.some(mBi) && (!n.isLast || !n.isGenerating && !n.hasRunningSubagents),
    o = Auu("above", r, {
      durationMetadataBySourceId: t.durationMetadataBySourceId,
      isCompletedTurn: s,
      trimSettledThinkingTail: !1,
      isLastTurn: n.isLast,
      runningTaskBySourceId: t.runningTaskBySourceId,
      showWorkInProgressHeader: t.showWorkInProgressHeader === !0,
      unfoldLatestTurn: !i && t.unfoldLatestTurn === !0,
      useProjectWorkGrouping: i,
      getWorkGroupExpansionOverride: t.getWorkGroupExpansionOverride,
      standaloneAssistantMarkdownSourceIds: t.standaloneAssistantMarkdownSourceIds,
      turnStartLoaded: !1,
      ...(i ? {
        staleProgressSourceIds: Ruu(e),
        reservesLiveGroupRow: !1
      } : {})
    }),
    a = o[0];
  return !n.continuesAbove || a?.kind !== "workGroup" ? o : [elv(a), ...o.slice(1)];
}
function elv(e) {
  if (tlv(e)) return {
    ...e,
    state: {
      kind: "active"
    },
    continuesAbove: !0
  };
  const {
    durationMs: t,
    spans: n,
    ...i
  } = e.state;
  return {
    ...e,
    state: i,
    continuesAbove: !0
  };
}
function tlv(e) {
  return e.state.kind === "active";
}
function nlv(e, t) {
  if (t.endsAtSteerOrHiddenBoundary) return e;
  const n = new Map(),
    i = new Map(),
    r = new Set(),
    s = [];
  for (const a of t.turnRows) {
    a.kind === "assistantMarkdown" && i.set(a.rowId, [...s]);
    for (const c of a.sourceIds) r.has(c) || (r.add(c), s.push(c));
    a.kind === "assistantMarkdown" && n.set(a.rowId, [...s]);
  }
  let o = -1;
  if (t.isLastTurn) {
    for (let a = e.length - 1; a >= 0; a -= 1) if (e[a]?.kind === "assistantMarkdown") {
      o = a;
      break;
    }
  }
  return e.map((a, c) => {
    if (a.kind !== "assistantMarkdown") return a;
    const l = a.entry.sourceIds[0],
      u = n.get(a.rowId) ?? a.entry.sourceIds,
      h = xuu(i.get(a.rowId) ?? [], a.entry.sourceIds, t.durationMetadataBySourceId);
    return {
      ...a,
      messageActions: {
        humanBubbleId: t.humanBubbleId,
        finalBubbleId: l,
        turnBubbleIds: u,
        isLastTurn: t.isLastTurn,
        ...(h === void 0 ? {} : {
          workDurationMs: h
        }),
        ...(c === o ? {
          isLatestMessage: !0
        } : {})
      }
    };
  });
}
function xuu(e, t, n) {
  if (t.length !== 0) return R3s(e, t, n);
}
function ilv(e, t) {
  return Pde([...e.slice(0, t), ...e.slice(t + 1).filter(n => n.kind !== "notification")]);
}
function rlv(e) {
  const t = [];
  for (const n of e) {
    if (n.kind !== "workGroup" || n.rows.length !== 1) {
      t.push(n);
      continue;
    }
    const i = n.rows[0];
    if (i.kind === "activityGroup" && (i.sourceIds.length > 1 || i.items.length > 0 && i.items.every(uJe))) {
      t.push(n);
      continue;
    }
    t.push(i);
  }
  return t;
}
function slv({
  footers: e,
  humanBubbleId: t,
  continuationHumanBubbleIds: n,
  isLastTurn: i,
  pairIndex: r,
  turnHumanRowId: s,
  turnRows: o,
  durationMetadataBySourceId: a
}) {
  const c = [],
    l = QBi(o),
    u = fBi(o),
    h = u === -1 ? void 0 : o[u],
    p = h?.kind === "assistantMarkdown" ? h.entry.sourceIds[0] : void 0;
  if (e.includeTurnActions && h !== void 0 && p !== void 0) {
    const g = xuu(ilv(o, u), h.sourceIds, a);
    c.push({
      kind: "turnActions",
      rowId: `turn-actions:${s}`,
      sourceIds: l,
      humanBubbleId: t,
      ...(n.length === 0 ? {} : {
        continuationHumanBubbleIds: n
      }),
      finalBubbleId: p,
      turnBubbleIds: l,
      isLastTurn: i,
      ...(g === void 0 ? {} : {
        workDurationMs: g
      })
    });
  }
  return e.includeEndOfTurnSummary && i && l.length > 0 && c.push({
    kind: "endOfTurnSummary",
    rowId: `end-of-turn-summary:${s}`,
    sourceIds: l,
    turnBubbleIds: l,
    pairIndex: r
  }), c;
}
function olv({
  footers: e,
  humanBubbleId: t,
  pairIndex: n,
  turnHumanRowId: i,
  turnRows: r,
  hostsTailStatus: s
}) {
  const o = [],
    a = QBi(r);
  return e.includeTurnActions && o.push({
    kind: "turnActions",
    rowId: `turn-actions:${i}`,
    sourceIds: a,
    humanBubbleId: t,
    turnBubbleIds: a,
    isLastTurn: !0,
    isPending: !0,
    ...(s ? {
      presentation: "project"
    } : {})
  }), e.includeEndOfTurnSummary && o.push({
    kind: "endOfTurnSummary",
    rowId: `end-of-turn-summary:${i}`,
    sourceIds: a,
    turnBubbleIds: a,
    pairIndex: n,
    isPending: !0
  }), o;
}
function QBi(e) {
  const t = new Set();
  for (const n of e) for (const i of n.sourceIds) t.add(i);
  return [...t];
}
function alv(e) {
  const t = [{
    leadNotifications: [],
    work: []
  }];
  for (const n of e) {
    const i = t[t.length - 1];
    n.kind === "notification" ? i.work.length > 0 ? t.push({
      leadNotifications: [n],
      work: []
    }) : i.leadNotifications.push(n) : i.work.push(n);
  }
  return t;
}
function clv(e, t) {
  let n = t;
  for (; n < e.length;) {
    const i = e[n];
    if (i.kind === "human" && !HX(i) && !F_e(i)) break;
    n += 1;
  }
  return n;
}
function llv(e) {
  let t = e.length;
  for (; t > 0 && iau(e[t - 1]);) t -= 1;
  return t === e.length ? e : e.slice(0, t);
}
function Auu(e, t, n) {
  const i = n.turnStartLoaded !== !1;
  if (n.useProjectWorkGrouping) return hlv({
    turnHumanRowId: e,
    workRows: t,
    isCompletedTurn: n.isCompletedTurn,
    durationMetadataBySourceId: n.durationMetadataBySourceId,
    runningTaskBySourceId: n.runningTaskBySourceId,
    standaloneAssistantMarkdownSourceIds: n.standaloneAssistantMarkdownSourceIds,
    isWorkGroupExpanded: n.getWorkGroupExpansionOverride,
    staleProgressSourceIds: n.staleProgressSourceIds,
    reservesLiveGroupRow: n.reservesLiveGroupRow === !0,
    turnStartLoaded: i
  });
  const r = n.trimSettledThinkingTail ? llv(t) : t,
    s = alv(r),
    o = [];
  for (let a = 0; a < s.length; a++) {
    const c = s[a];
    o.push(...c.leadNotifications);
    const l = a === s.length - 1,
      u = n.isCompletedTurn || !l && !c.work.some(mBi),
      h = a === 0 || !i ? e : `${e}:seg${a}`;
    o.push(...ulv({
      idPrefix: h,
      turnHumanRowId: e,
      workRows: c.work,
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
function ulv(e) {
  const {
    idPrefix: t,
    turnHumanRowId: n,
    workRows: i
  } = e;
  if (i.length === 0) return [];
  if (!e.completed) {
    const p = e.showWorkInProgressHeader ? mlv(t, i, e.durationMetadataBySourceId) : void 0,
      g = Iuu(i);
    return p ? [p, ...g] : g;
  }
  if (i.some(p => dAn(p, e.standaloneAssistantMarkdownSourceIds))) return dlv(e);
  const r = fBi(i);
  if (r <= 0) return [...i];
  const s = plv(i, r);
  if (s < 0) return [...i];
  const o = i.slice(0, s + 1);
  if (!o.every(hBi) || o.some(Z3s)) return [...i];
  const a = i[r];
  if (a?.kind !== "assistantMarkdown") return [...i];
  const c = Pde(o),
    l = R3s([...c, ...Pde(i.slice(r + 1))], a.sourceIds, e.durationMetadataBySourceId),
    u = $lu([...c, ...a.sourceIds], e.durationMetadataBySourceId),
    h = z3s(c, e.runningTaskBySourceId);
  return [{
    kind: "workGroup",
    rowId: `work-group:${t}:${a.rowId}`,
    rows: o,
    sourceIds: c,
    turnHumanRowId: n,
    state: {
      kind: "completed",
      finalAssistantRowId: a.rowId,
      ...(l === void 0 ? {} : {
        durationMs: l
      }),
      ...(u === void 0 ? {} : {
        routedModelLabel: u
      })
    },
    ...K3s(h),
    ...(e.defaultOpen ? {
      defaultOpen: !0
    } : {})
  }, ...i.slice(s + 1)];
}
function dlv(e) {
  const t = [];
  let n = 0,
    i;
  for (let r = 0; r <= e.workRows.length; r += 1) {
    const s = e.workRows[r],
      o = s !== void 0 && dAn(s, e.standaloneAssistantMarkdownSourceIds) ? s : void 0,
      a = r === e.workRows.length;
    if (o === void 0 && !a) continue;
    const c = e.workRows.slice(n, r),
      l = o ?? i;
    if (l !== void 0 && c.some(X3s) && c.every(hBi) && !c.some(Z3s)) {
      const u = Pde(c),
        h = R3s(u, l.sourceIds, e.durationMetadataBySourceId),
        p = $lu([...u, ...l.sourceIds], e.durationMetadataBySourceId),
        g = z3s(u, e.runningTaskBySourceId);
      t.push({
        kind: "workGroup",
        rowId: `work-group:${e.idPrefix}:${l.rowId}${o === void 0 ? ":trailing" : ""}`,
        rows: c,
        sourceIds: u,
        turnHumanRowId: e.turnHumanRowId,
        state: {
          kind: "completed",
          finalAssistantRowId: l.rowId,
          ...(h === void 0 ? {} : {
            durationMs: h
          }),
          ...(p === void 0 ? {} : {
            routedModelLabel: p
          })
        },
        ...K3s(g),
        ...(e.defaultOpen ? {
          defaultOpen: !0
        } : {})
      });
    } else t.push(...c);
    o !== void 0 && (t.push(o), i = o, n = r + 1);
  }
  return t;
}
function hlv(e) {
  const t = [];
  let n = 0,
    i,
    r = !1;
  const s = h => i === void 0 ? e.turnStartLoaded ? `work-group:${e.turnHumanRowId}:segment:0` : h === void 0 ? `work-group:${e.turnHumanRowId}:open` : `work-group:before:${h.rowId}` : r || h === void 0 ? `work-group:after:${i.rowId}` : `work-group:before:${h.rowId}`;
  let o;
  const a = (h, p) => {
    if (o === void 0) return;
    const {
      rowId: g,
      workRows: f,
      messages: v
    } = o;
    if (o = void 0, f.length === 0 && h.length === 0) {
      t.push(...v);
      return;
    }
    const b = [...f, ...v, ...h],
      y = v[v.length - 1],
      w = h.length > 0,
      E = p && !e.isCompletedTurn,
      x = w || !mBi(y),
      A = E && x,
      M = e.isWorkGroupExpanded?.(g) === !0,
      D = q3s({
        turnHumanRowId: e.turnHumanRowId,
        rowId: g,
        workRows: M ? b : [...f, ...h],
        durationRows: b,
        completionSourceIds: w ? Pde([...v, ...h]) : y.sourceIds,
        phase: A ? {
          kind: "active"
        } : {
          kind: "completed",
          finalAssistantRow: y
        },
        durationMetadataBySourceId: e.durationMetadataBySourceId,
        runningTaskBySourceId: e.runningTaskBySourceId,
        staleProgressSourceIds: e.staleProgressSourceIds
      })[0];
    if (D?.kind !== "workGroup") {
      t.push(...b);
      return;
    }
    t.push({
      ...D,
      precedesSentMessage: !0
    }, ...(M ? [] : v));
  };
  for (let h = 0; h < e.workRows.length; h += 1) {
    const p = e.workRows[h];
    if (p === void 0) continue;
    const g = unv(p, e.standaloneAssistantMarkdownSourceIds);
    if (g.kind === "foldIntoWorkGroup") continue;
    const f = e.workRows.slice(n, h);
    if (n = h + 1, g.kind === "standaloneAssistantMessage" && o !== void 0 && f.length === 0) {
      o.messages.push(g.row), i = g.row, r = !1;
      continue;
    }
    a([], !1);
    const v = s(g.row);
    if (g.kind === "keepVisibleAndBreakEpisode") {
      const b = g.row;
      t.push(...q3s({
        turnHumanRowId: e.turnHumanRowId,
        rowId: v,
        workRows: f,
        phase: {
          kind: "completed"
        },
        completionSourceIds: b.sourceIds,
        durationMetadataBySourceId: e.durationMetadataBySourceId,
        runningTaskBySourceId: e.runningTaskBySourceId,
        staleProgressSourceIds: e.staleProgressSourceIds
      }), b);
    } else o = {
      rowId: v,
      workRows: f,
      messages: [g.row]
    };
    i = g.row, r = g.kind === "keepVisibleAndBreakEpisode";
  }
  const c = e.workRows.slice(n);
  if (o !== void 0) return a(c, !0), t;
  const l = s(void 0);
  if (e.reservesLiveGroupRow && c.length === 0 && t.length === 0 && !e.isCompletedTurn) return t.push({
    kind: "workGroup",
    rowId: l,
    rows: [],
    sourceIds: [],
    turnHumanRowId: e.turnHumanRowId,
    presentation: "project",
    state: {
      kind: "active"
    }
  }), t;
  if (e.isCompletedTurn && Z3s(i) && c.length > 0 && c.every(glv)) return t;
  const u = c[fBi(c)];
  return t.push(...q3s({
    turnHumanRowId: e.turnHumanRowId,
    rowId: l,
    workRows: c,
    phase: e.isCompletedTurn ? {
      kind: "completed",
      ...(u?.kind === "assistantMarkdown" ? {
        finalAssistantRow: u
      } : {})
    } : {
      kind: "active"
    },
    durationMetadataBySourceId: e.durationMetadataBySourceId,
    runningTaskBySourceId: e.runningTaskBySourceId,
    staleProgressSourceIds: e.staleProgressSourceIds
  })), t;
}
function Ruu(e) {
  const t = e.findLastIndex(n => HX(n));
  return t <= 0 ? void 0 : new Set(Pde(e.slice(0, t)));
}
function Muu(e) {
  return HX(e) || gBi(e);
}
function plv(e, t) {
  for (let n = t - 1; n >= 0; n -= 1) {
    const i = e[n];
    if (i !== void 0 && X3s(i)) return n;
  }
  return -1;
}
function mlv(e, t, n) {
  if (!t.some(X3s)) return;
  const i = jBi(Pde(t), n);
  return {
    kind: "workInProgressHeader",
    rowId: `work-in-progress:${e}`,
    sourceIds: [],
    turnHumanRowId: e,
    ...(i === void 0 ? {} : {
      startMs: i
    })
  };
}
function X3s(e) {
  return e.kind === "activity" || e.kind === "activityGroup" || e.kind === "toolPlaceholder";
}
function Z3s(e) {
  return (e?.kind === "activity" || e?.kind === "toolPlaceholder") && e.entry.standaloneInTurn === !0;
}
function glv(e) {
  return e.kind === "activity" ? e.entry.step.type === "thinking" : e.kind === "activityGroup" && e.items.every(t => t.kind === "activity" && t.step.type === "thinking");
}
var flv = W({
  "turn-work-grouping.js"() {
    "use strict";

    I(), Xcv(), Lde(), m7t(), TAn();
  }
});
function vlv(e, t) {
  const n = blv(e, t),
    i = t?.firstUnreadSourceId;
  return i === void 0 ? n : _lv(n, i, t?.workGrouping);
}
function _lv(e, t, n) {
  const i = e.findIndex(o => o.sourceIds.includes(t));
  if (i === -1) return e;
  const r = {
      kind: "unreadDivider",
      rowId: `unread-divider:${t}`,
      sourceIds: []
    },
    s = e[i];
  if (s?.kind === "workGroup") {
    const a = n?.getWorkGroupExpansionOverride?.(s.rowId) ?? s.defaultOpen === !0 ? s.rows.findIndex(c => c.sourceIds.includes(t)) : -1;
    if (a !== -1) return [...e.slice(0, i), {
      ...s,
      rows: [...s.rows.slice(0, a), r, ...s.rows.slice(a)]
    }, ...e.slice(i + 1)];
  }
  return [...e.slice(0, i), r, ...e.slice(i)];
}
function blv(e, t) {
  const n = t?.workGrouping !== void 0 && Y3s(t.workGrouping),
    i = Kcv(hnv(t?.floatSteers === !0 ? jcv(e) : e, t?.conversationDensity));
  if (!t?.workGrouping) return i.filter(o => !HX(o));
  const r = Ocv(i, t.workGrouping.isConversationGenerating),
    s = n && t.workGrouping.useProjectTranscriptPresentation === !0;
  return Zcv(s ? ylv(r) : r, t.workGrouping);
}
function ylv(e) {
  return e.flatMap(t => {
    if (t.kind !== "notification" || t.collapsedRows.length === 0) return [t];
    const {
      header: n,
      liftedRows: i
    } = Duu(t);
    return [n, ...i];
  });
}
function Duu(e) {
  const t = [],
    n = [];
  for (const i of e.collapsedRows) {
    if (i.kind !== "notification") {
      n.push(i);
      continue;
    }
    const r = Duu(i);
    t.push(r.header), n.push(...r.liftedRows);
  }
  return {
    header: {
      ...e,
      collapsedRows: t,
      sourceIds: Pde([e.entry, ...t])
    },
    liftedRows: n
  };
}
var Slv = W({
  "build-agent-transcript-rows.js"() {
    "use strict";

    I(), cau(), Gcv(), zcv(), Ycv(), Lde(), flv();
  }
});
function klv({
  rows: e,
  getHumanRowKickoffIds: t,
  isTranscriptOpeningRow: n,
  kickoffMessageId: i,
  pinToStart: r,
  hasResolvedBcId: s,
  isEnvironmentStatusVisible: o
}) {
  if (!s || !o) return;
  const a = u => i !== void 0 && u.includes(i),
    c = e.some(u => {
      const h = t(u);
      return h !== void 0 && a(h);
    });
  if (!r) for (const [u, h] of e.entries()) {
    const p = t(h);
    if (p !== void 0 && (!c || a(p))) return {
      kind: "after-human",
      anchorIndex: u
    };
  }
  let l = 0;
  for (; l < e.length && n(e[l]);) l += 1;
  return {
    kind: "at-start",
    insertIndex: l
  };
}
var wlv = W({
  "environment-status-placement.js"() {
    "use strict";

    I();
  }
});
function Clv(e, t) {
  if (t.status === "error" || t.status === "expired" || t.status === "archived" || t.serverStatus === "error") return !1;
  const n = t.status === "running" || t.serverStatus === "creating" || t.serverStatus === "running";
  return t.firstTokenStreamed ? e && !t.hasWaterfallContent && (n || !t.isVmReady) : n || e && !t.isVmReady;
}
function Tlv(e) {
  return e.isPreparingRequest || e.hasWaterfallContent || e.isStartingUp || e.hasInternalTimings || e.hasEnvironmentLine || e.hasStartupWarnings;
}
var Elv = W({
  "environment-status-visibility.js"() {
    "use strict";

    I();
  }
});
function Ilv(e) {
  return e?.includes(Luu) === !0;
}
function xlv({
  status: e,
  taskId: t
}) {
  return Ilv(t) ? "Monitored" : e === "aborted" ? "Stopped" : "Finished";
}
function Q3s(e) {
  return e ?? "shell";
}
function Puu(e) {
  return e === "subagent";
}
function Alv({
  metadataTitle: e,
  parsedTitle: t
}) {
  const n = JBi(e) ?? JBi(t);
  if (n !== void 0) return rev(n) ?? n;
}
function Rlv(e) {
  switch (e) {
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
function Mlv({
  displayLabel: e,
  title: t,
  source: n
}) {
  return JBi(e) ?? JBi(t) ?? Rlv(n);
}
function Dlv(e) {
  return e.isSimulated && !e.isPlanExecution && e.hasUserAuthoredContent !== !0 && e.isVisibleBackgroundTaskCompletion !== !0 && !e.hasActionChipDisplay && !e.hasEventNotification;
}
function JBi(e) {
  const t = e?.trim();
  return t || void 0;
}
var Luu,
  Plv = W({
    "human-selection-rules.js"() {
      "use strict";

      I(), sev(), Luu = ":task_progress:";
    }
  });
function Llv(e) {
  return e.hasResolvedBcId && e.isConversationGenerating && e.isRunActive && e.trailingContentIsHuman && e.trailingHumanIsOptimistic;
}
var Nlv = W({
  "optimistic-planning-placement.js"() {
    "use strict";

    I();
  }
});
function J3s(e) {
  return e.kind === "activity" && e.step.type === "tool-call" && e.step.approval?.status === "pending";
}
function Nuu(e, t) {
  !J3s(e) || t.seenEntryIds.has(e.id) || (t.seenEntryIds.add(e.id), t.entries.push(e));
}
function eBs(e, t) {
  if (!e.rowId.startsWith(MAn)) switch (e.kind) {
    case "activity":
      Nuu(e.entry, t);
      return;
    case "activityGroup":
      for (const n of e.items) Nuu(n, t);
      return;
    case "workGroup":
      for (const n of e.rows) eBs(n, t);
      return;
    case "notification":
      for (const n of e.collapsedRows) eBs(n, t);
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
        const n = e;
        return;
      }
  }
}
function Olv(e, t) {
  const n = {
    entries: [],
    seenEntryIds: new Set()
  };
  for (const r of e) eBs(r, n);
  const i = n.entries.find(r => r.id === t) ?? n.entries[0];
  if (i) return {
    row: {
      kind: "activity",
      rowId: n5i,
      entry: i,
      sourceIds: i.sourceIds
    },
    queuedBehind: n.entries.length - 1
  };
}
function Ouu(e) {
  return {
    kind: "toolPlaceholder",
    id: e.id,
    sourceIds: e.sourceIds,
    ...(e.lane === void 0 ? {} : {
      lane: e.lane
    }),
    label: "Pending approval",
    reason: "pending-approval",
    isStreaming: !1
  };
}
function e5i(e, t) {
  let n;
  for (let i = 0; i < e.length; i++) {
    const r = e[i],
      s = t(r);
    n !== void 0 ? n.push(s) : s !== r && (n = [...e.slice(0, i), s]);
  }
  return n ?? e;
}
function Flv(e) {
  return J3s(e) ? Ouu(e) : e;
}
function t5i(e) {
  if (e.rowId.startsWith(MAn)) return e;
  switch (e.kind) {
    case "activity":
      return J3s(e.entry) ? {
        kind: "toolPlaceholder",
        rowId: e.rowId,
        entry: Ouu(e.entry),
        sourceIds: e.entry.sourceIds
      } : e;
    case "activityGroup":
      {
        const t = e5i(e.items, Flv);
        return t === e.items ? e : {
          ...e,
          items: t
        };
      }
    case "workGroup":
      {
        const t = e5i(e.rows, n => t5i(n));
        return t === e.rows ? e : {
          ...e,
          rows: t
        };
      }
    case "notification":
      {
        const t = e5i(e.collapsedRows, n => t5i(n));
        return t === e.collapsedRows ? e : {
          ...e,
          collapsedRows: t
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
      return e;
    default:
      return e;
  }
}
function Blv(e) {
  return e5i(e, t5i);
}
function Ulv(e, t) {
  return t === void 0 ? e : Suu(e, [t.row]);
}
var MAn,
  n5i,
  $lv = W({
    "pending-approval.js"() {
      "use strict";

      I(), RAn(), MAn = "pending-approval:", n5i = `${MAn}current`;
    }
  });
function i5i(e, t) {
  return t.length === 0 ? e : {
    ...e,
    bubbleIds: [...new Set([...e.bubbleIds, ...t])],
    requiredBubbleIds: [...new Set([...e.requiredBubbleIds, ...t])]
  };
}
function Hlv({
  items: e,
  hideHumanMessages: t
}) {
  const n = new Set();
  let i = [];
  const r = [];
  for (const s of e) {
    if (s.omit) {
      for (const c of s.dependencyIds) n.add(c);
      let o = r.length - 1;
      for (; o >= 0 && t && r[o].isHumanTranscript;) o -= 1;
      const a = r[o];
      a === void 0 ? i.push(...s.dependencyIds) : r[o] = {
        ...a,
        row: i5i(a.row, s.dependencyIds)
      };
      continue;
    }
    i.length > 0 && (!t || !s.isHumanTranscript) ? (r.push({
      ...s,
      row: i5i(s.row, i)
    }), i = []) : r.push(s);
  }
  return {
    rows: r.map(s => s.row),
    deferredDependencyIds: n,
    trailingDependencyIds: i
  };
}
function Wlv({
  items: e,
  trailingDependencyIds: t,
  hideHumanMessages: n
}) {
  if (t.length === 0 || e.length === 0) return e.map(r => r.row);
  let i = 0;
  for (; n && e[i]?.isHumanTranscript === !0;) i += 1;
  return e[i] === void 0 ? e.map(r => r.row) : e.map((r, s) => s === i ? i5i(r.row, t) : r.row);
}
function Glv({
  items: e,
  hideHumanMessages: t
}) {
  return t ? e.filter(n => !n.isHumanTranscript).map(n => n.row) : e.map(n => n.row);
}
var jlv = W({
  "post-fold-row-decorators.js"() {
    "use strict";

    I();
  }
});
function Vlv(e) {
  return e === void 0 ? void 0 : Fuu[e];
}
function qlv(e) {
  return e === "codex";
}
var Fuu,
  Buu = W({
    "thinking-style.js"() {
      "use strict";

      I(), Fuu = {
        DEFAULT: "default",
        CODEX: "codex",
        GPT5: "gpt5"
      };
    }
  });
function zlv(e) {
  const t = QOl(e.text),
    n = e.richText === void 0 ? void 0 : QOl(e.richText);
  if (t === e.text && n === e.richText) return e;
  const i = e.fallback === void 0 && t.trim() === "" && (e.attachments?.length ?? 0) === 0 ? {
    fallback: {
      kind: "empty"
    }
  } : {};
  return {
    ...e,
    text: t,
    ...(n === void 0 ? {} : {
      richText: n
    }),
    ...i
  };
}
function APe(e, t) {
  const n = t?.assistantVoice ?? "markdown";
  return e.flatMap(i => Klv(i, n));
}
function Klv(e, t) {
  const n = [e.sourceId];
  if (e.kind === "human") return [{
    kind: "human",
    id: e.sourceId,
    sourceIds: n,
    message: zlv(e.message),
    ...(e.hidden === !0 ? {
      hidden: !0
    } : {}),
    ...(e.steer === !0 ? {
      steer: !0
    } : {}),
    ...(e.subscriptionEvent === void 0 ? {} : {
      subscriptionEvent: e.subscriptionEvent
    })
  }];
  if (e.kind === "notification") return [{
    kind: "notification",
    id: e.sourceId,
    sourceIds: n,
    action: e.action,
    ...(e.title === void 0 ? {} : {
      title: e.title
    }),
    taskKind: e.taskKind,
    navigable: e.navigable,
    count: 1
  }];
  if (e.summarization !== void 0) return [{
    kind: "statusLine",
    id: `${e.sourceId}:summarization`,
    sourceIds: n,
    action: e.isStreaming ? Uuu : e.summarization === "aborted" ? Huu : $uu,
    isStreaming: e.isStreaming
  }];
  const i = [],
    r = e.tool?.suppress === !0,
    s = t === "sentMessage";
  if (s && e.sentMessage !== void 0) i.push({
    kind: "assistantMarkdown",
    id: `${e.sourceId}:send-message-markdown`,
    sourceIds: n,
    markdown: e.sentMessage.markdown,
    isStreaming: e.isStreaming,
    standaloneInTurn: !0,
    ...(e.sentMessage.reservedMinHeight === void 0 ? {} : {
      reservedMinHeight: e.sentMessage.reservedMinHeight
    })
  });else if (e.tool !== void 0 && e.tool.suppress !== !0) {
    const {
      suppress: a,
      ...c
    } = e.tool;
    i.push({
      ...c,
      sourceIds: n
    });
  }
  const o = qlv(e.thinkingStyle);
  if (e.thinking !== void 0 && i.push({
    kind: "activity",
    id: `${e.sourceId}:thinking`,
    sourceIds: n,
    isStreaming: e.isStreaming,
    step: {
      type: "thinking",
      thinking: e.thinking.text,
      thinkingDurationMs: e.thinking.durationMs,
      status: e.isStreaming && e.thinking.durationMs === void 0 ? "generating" : "none",
      parseHeaders: o
    }
  }), e.markdown !== void 0 && (s ? e.markdown.loadFailed !== !0 && i.push({
    kind: "activity",
    id: `${e.sourceId}:assistant-markdown-thinking`,
    sourceIds: n,
    isStreaming: e.isStreaming,
    step: {
      type: "thinking",
      thinking: e.markdown.text,
      status: e.isStreaming ? "generating" : "none",
      parseHeaders: o
    }
  }) : i.push({
    kind: "assistantMarkdown",
    id: `${e.sourceId}:markdown`,
    sourceIds: n,
    markdown: e.markdown.text,
    isStreaming: e.isStreaming,
    ...(e.markdown.reservedMinHeight === void 0 ? {} : {
      reservedMinHeight: e.markdown.reservedMinHeight
    }),
    ...(e.markdown.loadFailed === !0 ? {
      loadFailed: !0
    } : {})
  })), e.serviceStatus === !0 && i.push({
    kind: "hostRow",
    id: `${e.sourceId}:service-status`,
    sourceIds: n,
    subtype: "serviceStatus",
    content: "Status update"
  }), i.length === 0 && !r && e.placeholder !== void 0) {
    const {
      suppress: a,
      ...c
    } = e.placeholder;
    i.push({
      ...c,
      sourceIds: n
    });
  }
  return i;
}
var Uuu,
  $uu,
  Huu,
  Ylv = W({
    "project-agent-transcript-entries.js"() {
      "use strict";

      I(), Buu(), b1f(), Uuu = "Summarizing chat context", $uu = "Chat context summarized", Huu = "Summarization stopped";
    }
  });
import { jsx as RPe, jsxs as Xlv, Fragment as Zlv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Qlv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Jlv() {
  return Guu.base;
}
function euv() {
  return juu.base;
}
function tuv() {
  return Vuu.base;
}
function nuv(e, t) {
  return [r5i.base, e === "ghost" ? r5i.variantGhost : null, t === "hover-swap" ? r5i.swapFade : null];
}
function iuv(e) {
  return [uCn.root, TG.base, e.size === "sm" ? TG.sizeSm : TG.sizeMd, suv(e.color), e.reveal === "hover-swap" ? TG.revealSwap : null];
}
function ruv(e) {
  switch (e) {
    case "primary":
      return NI.colorPrimary;
    case "secondary":
      return NI.colorSecondary;
    case "yellow":
      return NI.colorYellow;
    case "red":
      return NI.colorRed;
    case "green":
      return NI.colorGreen;
    case "cyan":
      return NI.colorCyan;
    case "blue":
      return NI.colorBlue;
    case "magenta":
      return NI.colorMagenta;
    case "orange":
      return NI.colorOrange;
    case "purple":
      return NI.colorPurple;
    case "git-added":
      return NI.colorGitAdded;
    case "git-removed":
      return NI.colorGitRemoved;
    case "brand":
      return NI.colorBrand;
  }
}