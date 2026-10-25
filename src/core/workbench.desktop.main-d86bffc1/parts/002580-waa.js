function waa(e, t) {
  const {
    resolvedBcId: n,
    kickoffMessageId: i,
    pinCloudStatusToStart: r,
    omitStartAnchoredCloudStatus: s,
    isCloudEnvironmentStatusVisible: o,
    isSideChat: a,
    cloudEnvironmentSetup: c,
    isLocalWorktreeSetupStatusVisible: l,
    hasActiveWorktreeSetup: u,
    localWorktreeSetupState: h,
    agentSetupHistory: p,
    hasRunningSubagentsInLastTurn: g,
    runningTaskByBubbleId: f,
    taskCompletedAtMsByBubbleId: v,
    location: b,
    simulatedThinkingReason: y,
    simulatedThinkingMessage: w,
    simulatedThinkingWaitSeconds: E,
    planningSnapshot: x,
    onPlanningCancel: A,
    onPlanningViewOutput: M,
    chatStatus: D,
    cloudRunActive: L,
    terminalSpacerHeightPx: O,
    firstUnreadBubbleId: F,
    restoredFromBubbleId: H,
    hasUndoableCheckout: B,
    ...G
  } = e;
  return n === t.resolvedBcId && i === t.kickoffMessageId && r === t.pinCloudStatusToStart && s === t.omitStartAnchoredCloudStatus && o === t.isCloudEnvironmentStatusVisible && a === t.isSideChat && htm(c, t.cloudEnvironmentSetup) && l === t.isLocalWorktreeSetupStatusVisible && u === t.hasActiveWorktreeSetup && F === t.firstUnreadBubbleId && h === t.localWorktreeSetupState && p === t.agentSetupHistory && g === t.hasRunningSubagentsInLastTurn && mtm(f, t.runningTaskByBubbleId) && Caa(v, t.taskCompletedAtMsByBubbleId) && b === t.location && y === t.simulatedThinkingReason && w === t.simulatedThinkingMessage && E === t.simulatedThinkingWaitSeconds && x?.visible === t.planningSnapshot?.visible && x?.canCancel === t.planningSnapshot?.canCancel && x?.canViewOutput === t.planningSnapshot?.canViewOutput && x?.message === t.planningSnapshot?.message && x?.messageUpdatesInPlace === t.planningSnapshot?.messageUpdatesInPlace && x?.isInterrupting === t.planningSnapshot?.isInterrupting && x?.isReconnecting === t.planningSnapshot?.isReconnecting && A === t.onPlanningCancel && M === t.onPlanningViewOutput && D === t.chatStatus && L === t.cloudRunActive && O === t.terminalSpacerHeightPx && H === t.restoredFromBubbleId && B === t.hasUndoableCheckout;
}
function hYy(e, t) {
  return e === t ? !0 : e.length === t.length && e.every((n, i) => {
    const r = t[i];
    return n.cardId === r.cardId && n.anchor?.bubbleId === r.anchor?.bubbleId && n.anchor?.serverBubbleId === r.anchor?.serverBubbleId && n.estimatedHeightPx === r.estimatedHeightPx;
  });
}
function mtm(e, t) {
  if (e === t) return !0;
  if (e.size !== t.size) return !1;
  for (const [n, i] of e) {
    const r = t.get(n);
    if (r?.runId !== i.runId || r.status !== i.status) return !1;
  }
  return !0;
}
function pYy(e, t) {
  if (e === t) return !0;
  if (e.size !== t.size) return !1;
  for (const [n, i] of e) if (t.get(n)?.runId !== i.runId) return !1;
  return !0;
}
function Caa(e, t) {
  if (e === t) return !0;
  if (e.size !== t.size) return !1;
  for (const [n, i] of e) if (t.get(n) !== i) return !1;
  return !0;
}
function mYy(e) {
  const t = new Map(),
    n = new Set();
  for (const i of e.rows) {
    const r = gtm(i);
    r !== void 0 && (t.set(i.rowId, r), e.previousSignatures.get(i.rowId) !== r && n.add(i.rowId));
  }
  return {
    signatures: t,
    changedRowIds: n
  };
}
function gtm(e) {
  switch (e.content.kind) {
    case "transcript":
      return;
    case "fixed-geometry":
      return `${e.content.kind}\0${e.content.heightPx}`;
    case "host-card":
      return `${e.content.kind}\0${e.content.cardId}`;
    case "host-rendered":
      return gYy(e.content.payload);
    default:
      {
        const t = e.content;
        throw new Error(`Unhandled plane row content: ${t}`);
      }
  }
}
function gYy(e) {
  switch (e.kind) {
    case "cloud-agent-environment-status":
      {
        const {
          kind: t,
          resolvedBcId: n,
          turnNumber: i,
          ...r
        } = e;
        return [t, n, i].join("\0");
      }
    case "local-worktree-setup-status":
      {
        const {
          kind: t,
          setupState: n,
          setupHistory: i,
          ...r
        } = e;
        return [t, JSON.stringify(n ?? null), JSON.stringify(i)].join("\0");
      }
    case "cloud-optimistic-planning":
      {
        const {
          kind: t,
          message: n,
          waitSeconds: i,
          ...r
        } = e;
        return [t, n ?? "", i ?? ""].join("\0");
      }
    case "auto-routing-result-display":
      {
        const {
          kind: t,
          bubbleId: n,
          label: i,
          ...r
        } = e;
        return [t, n, i].join("\0");
      }
    default:
      {
        const t = e;
        throw new Error(`Unhandled host row payload: ${t}`);
      }
  }
}
function _SC(e) {}
I(), qm(), uu();
function ftm(e) {
  if (e === void 0 || e.toolDisplayComputed !== !0 || e.isRenderable !== !0) return !0;
  const t = e.toolFormerTool !== void 0 && e.toolFormerTool !== ct.UNSPECIFIED,
    n = e.hasText === !0 || e.hasThinking === !0 || e.hasServiceStatus === !0 || e.capabilityType === fs.THINKING || e.capabilityType === fs.SUMMARIZATION;
  return !t && !n ? !0 : e.toolCallId !== void 0 || e.isToolGroupable === !0 || e.capabilityType === fs.TOOL_FORMER ? !t : !1;
}
function fYy(e) {
  return e === void 0 || e.toolDisplayComputed === !0 ? !1 : e.toolFormerTool !== void 0 || e.toolCallId !== void 0 || e.isToolGroupable === !0 || e.capabilityType === fs.TOOL_FORMER;
}
function vYy(e, t) {
  if (t.length === 0) return [];
  const n = new Map(e.map(r => [r.bubbleId, r])),
    i = [];
  for (const r of t) {
    const s = n.get(r)?.grouping;
    ftm(s) && i.push(r);
  }
  return i;
}
U7n(), Dit(), I(), Md(), uu(), cit();
function _Yy(e, t) {
  const n = new Map();
  for (const i of e) {
    const r = i.startedAtMs ?? yYy(i.createdAt),
      s = i.grouping?.routedModelLabel,
      o = t?.completedAtMsBySourceId?.get(i.bubbleId) ?? i.completedAtMs;
    r === void 0 && s === void 0 && o === void 0 || n.set(i.bubbleId, {
      ...(r === void 0 ? {} : {
        startMs: r
      }),
      ...(o === void 0 ? {} : {
        completedAtMs: o
      }),
      ...(s === void 0 ? {} : {
        routedModelLabel: s
      })
    });
  }
  return n;
}
function bYy(e, t) {
  const n = new Map();
  for (const i of e) {
    const r = i.grouping;
    if (r?.toolFormerTool !== ct.TASK_V2) continue;
    const s = W0o(t, r.toolCallId);
    if (s?.completedTimestampMs === void 0 || s.status !== UI.SUCCESS && s.status !== UI.ERROR && s.status !== UI.ABORTED) continue;
    const o = Number(s.completedTimestampMs);
    Number.isSafeInteger(o) && o > 0 && n.set(i.bubbleId, o);
  }
  return n;
}
function yYy(e) {
  if (e === void 0) return;
  const t = new Date(e).getTime();
  return Number.isFinite(t) ? t : void 0;
}
I();
function Taa(e) {
  const t = new Map(),
    n = new Map(),
    i = new Map();
  for (const r of e) if (r.status === "loaded") {
    r.composerMessage && i.set(r.bubbleId, r.composerMessage);
    for (const s of r.entries) if (t.set(s.id, s), s.kind === "activity" || s.kind === "toolPlaceholder") for (const o of s.sourceIds) {
      let a = n.get(o);
      a || (a = {}, n.set(o, a)), s.kind === "activity" ? a.toolCallEntry === void 0 && s.step.type === "tool-call" && (a.toolCallEntry = s) : a.firstPlaceholder === void 0 ? a.firstPlaceholder = s : a.secondPlaceholder === void 0 && a.firstPlaceholder.id !== s.id && (a.secondPlaceholder = s);
    }
    continue;
  }
  return {
    toolEntryResolutionBySourceId: n,
    composerMessagesById: i,
    entriesById: t
  };
}
function Ukr(e, t) {
  if (e.kind === "tailStatus" || e.kind === "subscriptionEvents" || e.kind === "turnActions" || e.kind === "endOfTurnSummary" || e.kind === "workInProgressHeader" || e.kind === "timeBoundary" || e.kind === "unreadDivider") return e;
  if (e.kind === "workGroup") return {
    ...e,
    rows: e.rows.map(n => vtm(n, t))
  };
  switch (e.kind) {
    case "human":
      {
        const n = t.entriesById.get(e.entry.id);
        return n?.kind === "human" ? {
          ...e,
          entry: n
        } : e;
      }
    case "assistantMarkdown":
      {
        const n = t.entriesById.get(e.entry.id);
        return n?.kind !== "assistantMarkdown" ? e : e.entry.standaloneInTurn === !0 ? {
          ...e,
          entry: {
            ...n,
            isStreaming: e.entry.isStreaming
          }
        } : {
          ...e,
          entry: n
        };
      }
    case "activity":
      {
        const n = t.entriesById.get(e.entry.id);
        return n?.kind === "activity" ? {
          ...e,
          entry: n,
          sourceIds: n.sourceIds
        } : e;
      }
    case "toolPlaceholder":
      {
        const n = _tm(e.entry, t);
        return n?.kind === "activity" ? {
          kind: "activity",
          rowId: e.rowId,
          entry: n,
          sourceIds: n.sourceIds
        } : n?.kind === "toolPlaceholder" ? {
          ...e,
          entry: n,
          sourceIds: n.sourceIds
        } : e;
      }
    case "hostRow":
      {
        const n = t.entriesById.get(e.entry.id);
        return n?.kind === "hostRow" ? {
          ...e,
          entry: n
        } : e;
      }
    case "statusLine":
      {
        const n = t.entriesById.get(e.entry.id);
        return n?.kind === "statusLine" ? {
          ...e,
          entry: n
        } : e;
      }
    case "notification":
      {
        const n = e.entry.count <= 1 ? t.entriesById.get(e.entry.id) : void 0;
        return {
          ...e,
          ...(n?.kind === "notification" ? {
            entry: n
          } : {}),
          collapsedRows: e.collapsedRows.map(i => vtm(i, t))
        };
      }
    case "activityGroup":
      {
        const n = e.items.map(i => SYy(i, t));
        return {
          ...e,
          items: n,
          summaryItems: e.summaryItems ?? e.items
        };
      }
    default:
      {
        const n = e;
        throw new Error(`Unhandled transcript row kind: ${n}`);
      }
  }
}
function vtm(e, t) {
  const n = Ukr(e, t);
  switch (n.kind) {
    case "human":
    case "assistantMarkdown":
    case "activity":
    case "activityGroup":
    case "toolPlaceholder":
    case "hostRow":
    case "statusLine":
    case "notification":
    case "unreadDivider":
      return n;
    case "tailStatus":
    case "subscriptionEvents":
    case "workInProgressHeader":
    case "workGroup":
    case "timeBoundary":
    case "turnActions":
    case "endOfTurnSummary":
      return e;
    default:
      {
        const i = n;
        throw new Error(`Unhandled hydrated work group row: ${i}`);
      }
  }
}
function SYy(e, t) {
  if (e.kind === "toolPlaceholder") {
    const i = _tm(e, t);
    return i || e;
  }
  const n = t.entriesById.get(e.id);
  return n?.kind === "activity" ? n : e;
}
function _tm(e, t) {
  const n = t.entriesById.get(e.id);
  if (n?.kind === "activity" || n?.kind === "toolPlaceholder") return n;
  for (const i of e.sourceIds) {
    const r = t.toolEntryResolutionBySourceId.get(i);
    if (!r) continue;
    if (r.toolCallEntry) return r.toolCallEntry;
    const s = r.firstPlaceholder?.id === e.id ? r.secondPlaceholder : r.firstPlaceholder;
    if (s) return s;
  }
}
I(), mi(), mi(), mi();
function kYy({
  rows: e,
  status: t,
  isActivityGroupExpanded: n
}) {
  return Kuu({
    rows: e,
    status: t,
    expandedActivityGroupRowIds: btm(e, n)
  });
}
function wYy({
  onCancel: e,
  onViewOutput: t,
  rows: n,
  status: i,
  isActivityGroupExpanded: r
}) {
  const s = btm(n, r ?? (() => !1)),
    o = yuv({
      rows: n,
      status: i,
      expandedActivityGroupRowIds: s
    });
  return CYy({
    rows: o,
    status: i,
    onCancel: e,
    onViewOutput: t
  });
}
function btm(e, t) {
  let n = e.length - 1;
  for (; n >= 0 && XBi(e[n]);) n -= 1;
  const i = e[n],
    r = i?.kind === "activityGroup" && i.isActiveTail === !0 ? i.rowId : s5i(e)?.rowId;
  return r === void 0 || !t(r) ? new Set() : new Set([r]);
}
function CYy({
  rows: e,
  status: t,
  onCancel: n,
  onViewOutput: i
}) {
  if (t === void 0) return e;
  const r = {
    ...(t.canCancel === !0 && n !== void 0 ? {
      onCancel: n
    } : {}),
    ...(t.canViewOutput === !0 && i !== void 0 ? {
      onViewOutput: i
    } : {})
  };
  return Object.keys(r).length === 0 ? e : e.map(s => s.kind === "tailStatus" ? {
    ...s,
    status: {
      ...s.status,
      ...r
    }
  } : s.kind === "turnActions" && s.tailStatus !== void 0 ? {
    ...s,
    tailStatus: {
      ...s.tailStatus,
      ...r
    }
  } : s.kind === "activityGroup" && s.trailingPlanningStatus ? {
    ...s,
    trailingPlanningStatus: {
      ...s.trailingPlanningStatus,
      ...r
    }
  } : s);
}
function TYy(e) {
  const t = _Yy(e.headers.headers, {
      completedAtMsBySourceId: e.taskCompletedAtMsByBubbleId
    }),
    n = e.showRoutedModelInWorkHeader ?? !0 ? t : Rcv(t);
  return vlv(e.entries, {
    conversationDensity: e.conversationDensity,
    firstUnreadSourceId: e.firstUnreadBubbleId,
    floatSteers: e.floatSteers === !0,
    workGrouping: {
      hasRunningSubagentsInLastTurn: e.hasRunningSubagentsInLastTurn,
      runningTaskBySourceId: e.runningTaskByBubbleId,
      isConversationGenerating: e.headers.isGenerating,
      durationMetadataBySourceId: n,
      showWorkInProgressHeader: e.showWorkInProgressHeader,
      unfoldLatestTurn: e.unfoldLatestTurn,
      useProjectWorkGrouping: e.useProjectWorkGrouping,
      useProjectTranscriptPresentation: e.useProjectTranscriptPresentation,
      getWorkGroupExpansionOverride: e.getWorkGroupExpansionOverride,
      standaloneAssistantMarkdownSourceIds: LOh(e.headers.headers),
      restoredFromBubbleId: e.restoredFromBubbleId,
      transcriptContinuesAbove: e.transcriptContinuesAbove === !0,
      turnFooters: {
        includeTurnActions: !0,
        includeEndOfTurnSummary: e.includeEndOfTurnSummary
      }
    }
  });
}
function EYy(e) {
  const t = new Set(),
    n = [];
  for (const v of e.skeleton) Kuv(v) && (t.add(v.rowId), e.getExpansionOverride(v.rowId) === void 0 && v.rows.some(b => e.getExpansionOverride(b.rowId) === !0) && n.push(v.rowId));
  const i = v => e.getExpansionOverride(v) ?? t.has(v),
    r = new Map(),
    s = new Set(),
    o = new Map(e.headers.headers.map(v => [v.bubbleId, v]));
  for (const v of e.headers.headers) v.contentHeightHint !== void 0 && r.set(v.bubbleId, v.contentHeightHint), fYy(v.grouping) && s.add(v.bubbleId);
  const a = wYy({
      rows: Ulv(e.skeleton, e.tailState.approval),
      status: e.tailState.tailStatus,
      isActivityGroupExpanded: i,
      onCancel: e.planeInputs.onPlanningCancel,
      onViewOutput: e.planeInputs.onPlanningViewOutput
    }),
    c = MYy({
      rows: a,
      isRowExpanded: i,
      contentHeightHints: r,
      staleGroupingBubbleIds: s
    }),
    l = LOh(e.headers.headers),
    u = [];
  for (const v of c) {
    const b = v.bubbleIds.map(F => e.transcriptSource.getBubbleSnapshot(F)),
      y = dAn(v.reactRow, l),
      x = !ltm(v.reactRow) || y && v.reactRow.kind === "assistantMarkdown" && v.reactRow.entry.markdown.trim().length === 0 ? Ukr(v.reactRow, Taa(b)) : v.reactRow,
      A = v.reactRow.kind === "assistantMarkdown" && v.reactRow.entry.reservedMinHeight !== void 0,
      M = v.reactRow.kind === "assistantMarkdown" && v.reactRow.entry.isStreaming === !0,
      D = quv(x, l) && M && !A,
      L = x.kind === "assistantMarkdown" ? r.get(x.sourceIds[0] ?? "") : void 0,
      O = {
        rowId: v.key,
        collapseStableKey: v.collapseStableKey,
        pairIndex: v.pairIndex,
        bubbleIds: v.bubbleIds,
        requiredBubbleIds: utm(v),
        estimatedHeightPx: ctm(x, L),
        stickyEligible: Vuv(v.reactRow, {
          steersPin: !0
        }),
        content: v.key === n5i && e.tailState.approval !== void 0 ? {
          kind: "transcript",
          row: x,
          surfacedApprovalQueuedBehind: e.tailState.approval.queuedBehind
        } : {
          kind: "transcript",
          row: x
        }
      };
    u.push({
      row: O,
      isHumanTranscript: x.kind === "human",
      omit: D,
      dependencyIds: utm(v)
    });
  }
  const h = Hlv({
      items: u,
      hideHumanMessages: e.hideHumanMessages
    }),
    p = h.rows;
  let g = dYy({
    rows: p,
    inputs: e.planeInputs,
    hostCards: e.hostCards,
    isRowExpanded: i,
    getServerBubbleId: v => o.get(v)?.serverBubbleId,
    getAutoRoutingResultLabel: v => e.showAutoRoutingResultDisplay ? o.get(v)?.grouping?.routedModelLabel : void 0,
    isBubbleOptimistic: v => {
      const b = e.transcriptSource.getBubbleLoadState(v);
      return b.status === "loaded" && b.composerMessage?.isOptimistic === !0;
    }
  });
  g = [...Wlv({
    items: g.map(v => ({
      row: v,
      isHumanTranscript: Stm(v)
    })),
    trailingDependencyIds: h.trailingDependencyIds,
    hideHumanMessages: e.hideHumanMessages
  })];
  const f = Glv({
    items: g.map(v => ({
      row: v,
      isHumanTranscript: Stm(v)
    })),
    hideHumanMessages: e.hideHumanMessages
  });
  return {
    rows: IYy(xYy(RYy(f), e.filledHumanBubbles === !0 ? $vp : Uvp)),
    defaultOpenWorkGroupRowIds: t,
    workGroupRowIdsToLatchOpen: n,
    deferredBubbleIds: h.deferredDependencyIds
  };
}
function IYy(e) {
  return e.map((t, n) => {
    if (t.content.kind !== "transcript" || t.gapAfterPx !== void 0) return t;
    const i = e[n + 1];
    return i?.content.kind !== "transcript" || !F_e(i.content.row) ? t : {
      ...t,
      gapAfterPx: Hvp
    };
  });
}
function xYy(e, t) {
  return e.map((n, i) => {
    if (!$kr(n)) return n;
    const r = $kr(e[i - 1]),
      s = $kr(e[i + 1]);
    return !r && !s ? n : {
      ...n,
      ...(s ? {
        gapAfterPx: t
      } : {}),
      humanBubbleConnections: {
        above: r,
        below: s
      }
    };
  });
}
function $kr(e) {
  return e?.content.kind === "transcript" && onv(e.content.row);
}
var ytm = new Set();
function AYy(e) {
  if (ytm.has(e)) return;
  ytm.add(e);
  const t = new Error(`[composer] Invariant violation: duplicate plane rowId folded by dedupe (rowId=${e})`);
  Jm(t, {
    tags: {
      client_error_type: "composer_invariant_violation",
      invariant: "duplicate_plane_row_ids",
      force_upload: "forced"
    }
  });
}
function RYy(e) {
  const t = new Map(),
    n = [];
  for (const i of e) {
    const r = t.get(i.rowId);
    if (r === void 0) {
      t.set(i.rowId, n.length), n.push(i);
      continue;
    }
    AYy(i.rowId), n[r] = i5i(n[r], [...i.bubbleIds, ...i.requiredBubbleIds]);
  }
  return n;
}
function Stm(e) {
  return e?.content.kind === "transcript" && e.content.row.kind === "human";
}
function MYy(e) {
  const t = [];
  for (const n of YKy(e.rows, {
    isWorkGroupExpanded: e.isRowExpanded,
    createHumanRow: () => {},
    getContentHeightHint: i => e.contentHeightHints.get(i),
    needsToolDisplayMigration: i => e.staleGroupingBubbleIds.has(i)
  })) {
    if (n.kind !== "react-transcript-row") throw new Error(`composer react plane: unexpected non-react virtual row "${n.key}"`);
    t.push(n);
  }
  return t;
}
I(), mi(), I();
function ktm(e) {
  const {
      row: t
    } = e,
    n = t.content.kind === "fixed-geometry" ? Math.max(0, Math.round(t.content.heightPx)) : Math.max(1, Math.round(e.committedHeightPx ?? e.computedHeightPx ?? t.estimatedHeightPx));
  return {
    rowId: t.rowId,
    revision: e.revision,
    pairIndex: t.pairIndex,
    bubbleIds: t.bubbleIds,
    requiredBubbleIds: t.requiredBubbleIds,
    estimatedHeightPx: n,
    gapAfterPx: t.gapAfterPx,
    humanBubbleConnections: t.humanBubbleConnections,
    identity: {
      stableIdentity: t.rowId,
      rowKey: t.rowId,
      collapseStableKey: t.collapseStableKey,
      bubbleIds: t.bubbleIds,
      anchorable: t.content.kind !== "transcript" || t.content.row.kind !== "timeBoundary"
    },
    stickyEligible: t.stickyEligible,
    content: t.content
  };
}
function DYy(e, t) {
  return e?.gapAfterPx !== t.gapAfterPx || e?.humanBubbleConnections?.above !== t.humanBubbleConnections?.above || e?.humanBubbleConnections?.below !== t.humanBubbleConnections?.below;
}
function PYy(e, t) {
  const n = e?.content.kind === "transcript" ? e.content.row : void 0,
    i = t.content.kind === "transcript" ? t.content.row : void 0;
  return n?.kind !== "activityGroup" || i?.kind !== "activityGroup" ? !1 : !LYy(n, i);
}
function LYy(e, t) {
  if (e.isActiveTail !== t.isActiveTail) return !1;
  const n = e.summaryItems ?? e.items,
    i = t.summaryItems ?? t.items;
  return n.length !== i.length ? !1 : n.every((r, s) => NYy(r, i[s]));
}
function NYy(e, t) {
  return t === void 0 || e.id !== t.id || e.isStreaming !== t.isStreaming ? !1 : e.kind === "toolPlaceholder" && t.kind === "toolPlaceholder" ? e.reason === t.reason && e.label === t.label && e.shouldRenderStandalone === t.shouldRenderStandalone && e.summaryToolCase === t.summaryToolCase && e.summaryPath === t.summaryPath && e.summaryMcpProviderIdentifier === t.summaryMcpProviderIdentifier && e.summaryMcpToolName === t.summaryMcpToolName && e.summaryMcpName === t.summaryMcpName && e.summaryEditLinesAdded === t.summaryEditLinesAdded && e.summaryEditLinesRemoved === t.summaryEditLinesRemoved && e.summaryEditIsNewFile === t.summaryEditIsNewFile : e.kind === "activity" && t.kind === "activity" ? OYy(e.step, t.step) : !1;
}
function OYy(e, t) {
  return e.type === "tool-call" ? t.type === "tool-call" && e.callId === t.callId && e.status === t.status : t.type === "thinking" && e.status === t.status && e.thinkingDurationMs === t.thinkingDurationMs;
}
function FYy(e, t) {
  const n = wtm(t);
  return n !== void 0 && wtm(e) !== n;
}
function wtm(e) {
  const t = e?.content.kind === "transcript" ? e.content.row : void 0;
  if (!(t?.kind !== "turnActions" && t?.kind !== "endOfTurnSummary")) return t.isPending === !0;
}
function BYy(e, t) {
  return Ctm(e) !== Ctm(t);
}
function Ctm(e) {
  const t = e?.content.kind === "transcript" ? e.content.row : void 0,
    n = t?.kind === "tailStatus" ? t.status : t?.kind === "turnActions" ? t.tailStatus : void 0;
  return n?.activatesWorkGroup?.rowId ?? n?.activatesActivityGroup?.rowId;
}
function UYy(e) {
  switch (e.content.kind) {
    case "transcript":
      return e.content.row.kind;
    case "host-rendered":
    case "host-card":
    case "fixed-geometry":
      return "hostRow";
    default:
      {
        const t = e.content;
        throw new Error(`Unhandled plane row content: ${t}`);
      }
  }
}
function $Yy(e) {
  if (e.content.kind !== "transcript") return Y7o();
  const t = ldu(e.content.row);
  switch (t.kind) {
    case "settled-measured":
      return Y7o();
    case "monotonic-streaming":
      return zZ_();
    default:
      {
        const n = t;
        throw new TypeError(`unhandled row geometry contract: ${JSON.stringify(n)}`);
      }
  }
}
function HYy(e) {
  return e.map(t => {
    const n = UYy(t);
    if (t.content.kind === "fixed-geometry") return {
      rowId: oIe(t.rowId),
      kind: n,
      revision: j7o(t.revision),
      parts: [{
        kind: "chrome",
        partId: G7o(`${t.rowId}#fixed`),
        heightPx: Ope(t.content.heightPx)
      }],
      presentation: "content",
      identity: t.identity,
      gapAfterPx: t.gapAfterPx === void 0 ? void 0 : Ope(t.gapAfterPx)
    };
    const i = Math.max(1, Math.round(t.estimatedHeightPx));
    return {
      rowId: oIe(t.rowId),
      kind: n,
      revision: j7o(t.revision),
      parts: [{
        kind: "measured",
        partId: G7o(`${t.rowId}#body`),
        estimatePx: W7o(i),
        committedPx: Ope(i),
        policy: $Yy(t)
      }],
      presentation: "content",
      identity: t.identity,
      gapAfterPx: t.gapAfterPx === void 0 ? void 0 : Ope(t.gapAfterPx)
    };
  });
}
I();
function Eaa() {
  let e = 0;
  const t = new Map(),
    n = new Set(),
    i = new Map();
  return {
    begin: r => {
      const s = (t.get(r) ?? 0) + 1;
      return t.set(r, s), n.add(r), {
        rowId: r,
        requestVersion: s,
        lifecycleGeneration: e
      };
    },
    isCurrent: r => r.lifecycleGeneration === e && t.get(r.rowId) === r.requestVersion,
    isInFlight: r => n.has(r) || (i.get(r) ?? 0) > 0,
    end: r => {
      r.lifecycleGeneration === e && t.get(r.rowId) === r.requestVersion && n.delete(r.rowId);
    },
    retainLoad: r => (i.set(r, (i.get(r) ?? 0) + 1), {
      rowId: r,
      lifecycleGeneration: e
    }),
    releaseLoad: r => {
      if (r.lifecycleGeneration !== e) return;
      const s = (i.get(r.rowId) ?? 0) - 1;
      s <= 0 ? i.delete(r.rowId) : i.set(r.rowId, s);
    },
    invalidate: () => {
      e += 1, t.clear(), n.clear(), i.clear();
    }
  };
}
function Iaa(e) {
  const t = e.lifecycle.begin(e.rowId),
    n = () => e.lifecycle.isCurrent(t),
    i = () => {
      n() && e.lifecycle.end(t);
    },
    r = () => {
      n() && (e.setLoading(!1), e.beforeCommit(), e.commit(), i());
    },
    s = () => {
      n() && (e.setLoading(!1), i());
    },
    o = e.commitOnLoadFailure === !1 ? s : r;
  if (!e.open || e.sourceIds.length === 0) {
    r();
    return;
  }
  e.setLoading(!0);
  let a;
  try {
    a = e.load(e.sourceIds);
  } catch {
    o();
    return;
  }
  const c = e.lifecycle.retainLoad(e.rowId),
    l = () => e.lifecycle.releaseLoad(c);
  a.then(() => {
    l(), r();
  }, () => {
    l(), o();
  });
}
I(), a_(), y$o(), mi();
import { useCallback as WYy, useLayoutEffect as xaa, useMemo as GYy, useRef as Aaa } from "./react-runtime/react/esm-index-production.js";
I(), a_(), Ct(), NZt();
import { createContext as jYy, useContext as Hkr, useEffect as VYy, useMemo as Ttm, useRef as qYy, useState as zYy } from "./react-runtime/react/esm-index-production.js";
I();
import { createContext as KYy, useCallback as Raa, useContext as YYy, useEffect as XYy, useRef as ZYy, useState as Etm } from "./react-runtime/react/esm-index-production.js";
I(), fm(), ro(), Bv();
import { useCallback as Itm, useEffect as QYy, useRef as xtm, useState as Atm } from "./react-runtime/react/esm-index-production.js";
I();
import { useEffect as JYy, useState as eXy } from "./react-runtime/react/esm-index-production.js";
function Wkr(e) {
  const [t, n] = eXy(() => e.value);
  return JYy(() => {
    n(() => e.value);
    const i = e.onChange(r => {
      n(() => r);
    });
    return () => {
      i.dispose();
    };
  }, [e]), t;
}
var tXy = 10,
  Rtm = 2e3,
  nXy = 3e4;
function Mtm(e) {
  const t = Wo.from(e);
  return yQi(t) || gko(t);
}
function Gkr(e, t, n) {
  const [i, r] = Atm("loading"),
    s = Itm(p => {
      r(g => g === "success" && p === "loading" ? g : p);
    }, []),
    [o, a] = Atm(void 0),
    c = Wkr(t),
    l = xtm(n);
  l.current = n;
  const u = xtm(() => {});
  QYy(() => {
    if (e === void 0) return;
    const p = e;
    a(void 0), s("loading");
    const g = new AbortController();
    let f = 0,
      v = Rtm,
      b = !1,
      y = 0,
      w,
      E;
    function x() {
      E?.dispose(), E = void 0;
    }
    g.signal.addEventListener("abort", x);
    function A(B) {
      a(B), l.current?.(B);
    }
    function M() {
      w !== void 0 && (rn.clearTimeout(w), w = void 0);
    }
    function D() {
      f++, M();
      const B = y;
      w = rn.setTimeout(() => {
        w = void 0, !g.signal.aborted && B === y && L();
      }, v), v = Math.min(v * 1.5, nXy);
    }
    async function L() {
      const B = ++y;
      try {
        const G = await c(p);
        if (g.signal.aborted || B !== y) return;
        if (b = !1, x(), A(G.url), s("success"), E = G.onDidChange(A), g.signal.aborted) {
          x();
          return;
        }
      } catch (G) {
        if (g.signal.aborted || B !== y) return;
        if (Mtm(G) && f < tXy) {
          b = !0, s("pending");
          const j = M7e(G);
          j !== void 0 && (v = Math.max(v, j)), D();
        } else b = Mtm(G), s("error");
      }
    }
    function O() {
      g.signal.aborted || (y++, M(), x(), f = 0, v = Rtm, L());
    }
    u.current = O;
    const F = () => {
        b && O();
      },
      H = () => {
        rn.document.visibilityState === "visible" && F();
      };
    return rn.addEventListener("online", F), rn.document.addEventListener("visibilitychange", H), L(), () => {
      M(), g.signal.removeEventListener("abort", x), x(), g.abort(), rn.removeEventListener("online", F), rn.document.removeEventListener("visibilitychange", H);
    };
  }, [e, c, s]);
  const h = Itm(() => {
    u.current();
  }, []);
  return {
    state: i,
    resolvedUrl: o,
    retry: h
  };
}
import { jsx as MSe, jsxs as Dtm } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Ptm = KYy(null),
  iXy = {
    appearance: "none",
    color: "inherit",
    display: "block",
    font: "inherit",
    padding: 0
  };
function rXy({
  src: e,
  alt: t = "",
  resolveUrlReactive: n,
  onView: i
}) {
  const [r, s] = Etm(!1),
    o = ZYy(null),
    [a, c] = Etm(!0),
    l = YYy(Ptm),
    u = Raa(v => {
      o.current = v, v !== null && c(v.closest("a") !== null);
    }, []),
    {
      state: h,
      resolvedUrl: p
    } = Gkr(e, n, v => {
      s(!1), l?.register({
        artifactPath: e,
        resolvedUrl: v,
        alt: t
      });
    });
  XYy(() => () => {
    l?.unregister(e);
  }, [e, l]);
  const g = Raa(() => {
      if (!i || !p) return;
      const v = l?.getAll() ?? [],
        b = new Map(v.map(x => [x.artifactPath, x])),
        w = o.current?.closest(".markdown-root");
      if (w) {
        const x = w.querySelectorAll(".artifact-image-container[data-artifact-path]"),
          A = [];
        for (const D of x) {
          const L = D.getAttribute("data-artifact-path");
          if (L) {
            const O = b.get(L);
            O && A.push(O);
          }
        }
        const M = A.findIndex(D => D.artifactPath === e);
        i(A, M >= 0 ? M : 0);
        return;
      }
      const E = b.get(e) ?? {
        artifactPath: e,
        resolvedUrl: p,
        alt: t
      };
      i([E], 0);
    }, [i, l, e, p, t]),
    f = Raa(() => s(!0), []);
  if (h === "success" && p && !r) {
    const v = vaa({
      alt: t,
      src: e
    });
    return a ? MSe("div", {
      className: "artifact-image-container",
      "data-artifact-path": e,
      onClick: g,
      ref: u,
      children: MSe("img", {
        alt: v,
        onError: f,
        src: p
      })
    }) : MSe("button", {
      "aria-label": v,
      className: "artifact-image-container",
      "data-artifact-path": e,
      onClick: g,
      ref: u,
      style: iXy,
      type: "button",
      children: MSe("img", {
        alt: "",
        onError: f,
        src: p
      })
    });
  }
  return h === "loading" || h === "pending" ? MSe("div", {
    className: "artifact-image-container",
    ref: u,
    children: Dtm("div", {
      className: "artifact-image-placeholder",
      children: [MSe("svg", {
        fill: "none",
        height: "24",
        stroke: "currentColor",
        strokeWidth: "2",
        viewBox: "0 0 24 24",
        width: "24",
        children: MSe("circle", {
          cx: "12",
          cy: "12",
          opacity: "0.3",
          r: "10"
        })
      }), h === "pending" ? MSe("span", {
        className: "artifact-image-status",
        children: "Waiting for upload..."
      }) : null]
    })
  }) : MSe("div", {
    className: "artifact-image-container",
    ref: u,
    children: Dtm("div", {
      className: "artifact-image-placeholder artifact-image-error",
      children: [MSe("svg", {
        fill: "none",
        height: "24",
        stroke: "currentColor",
        viewBox: "0 0 24 24",
        width: "24",
        children: MSe("path", {
          d: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          strokeWidth: "2"
        })
      }), MSe("span", {
        className: "artifact-image-status",
        children: "Failed to load artifact"
      })]
    })
  });
}
I(), a_(), NZt();
import { useCallback as sXy, useEffect as oXy, useMemo as Maa, useState as aXy } from "./react-runtime/react/esm-index-production.js";
import { jsx as Ltm } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Ntm({
  path: e,
  start: t,
  end: n,
  alt: i,
  fetchBytesReactive: r,
  resolveUrlReactive: s,
  getBytesReactive: o,
  copyToClipboard: a,
  downloadArtifact: c
}) {
  const l = e !== void 0 && $7n(e),
    u = Wkr(r),
    h = Wkr(o),
    [p, g] = aXy(null),
    {
      state: f,
      resolvedUrl: v
    } = Gkr(l ? e : void 0, s),
    b = Maa(() => !l || f !== "success" || !e ? null : `${e}::${v ?? ""}`, [l, f, e, v]),
    y = Maa(() => {
      if (!e) return null;
      const B = h(e);
      return B ? new TextDecoder().decode(B.content) : null;
    }, [e, h]);
  oXy(() => {
    if (!e || !b || y !== null) return;
    const B = new AbortController();
    return (async () => {
      try {
        const j = await u(e, B.signal);
        if (B.signal.aborted) return;
        if (!j) {
          g({
            requestKey: b,
            errorMessage: "Failed to load artifact",
            textContent: null
          });
          return;
        }
        g({
          requestKey: b,
          errorMessage: null,
          textContent: new TextDecoder().decode(j.content)
        });
      } catch (j) {
        if (B.signal.aborted) return;
        g({
          requestKey: b,
          errorMessage: j instanceof Error ? j.message : "Failed to load artifact",
          textContent: null
        });
      }
    })(), () => {
      B.abort();
    };
  }, [b, e, y, u]);
  const w = b !== null && p?.requestKey === b ? p : null,
    E = y ?? w?.textContent ?? null,
    x = w?.errorMessage ?? null,
    A = b !== null && y === null && w === null,
    M = Maa(() => e && Beb(e).split("/").pop() || "download", [e]),
    D = sXy(B => {
      if (B.stopPropagation(), e !== void 0 && c !== void 0) {
        c(e);
        return;
      }
      if (!v) return;
      const G = document.createElement("a");
      G.href = v, G.download = M, G.click();
    }, [c, e, v, M]);
  if (!l) return null;
  const L = f === "pending" ? "pending_upload" : f === "error" || x !== null ? "error" : E === null && (f === "loading" || A) ? "loading" : "resolved",
    O = L === "resolved" && v !== void 0,
    F = jgh(t),
    H = jgh(n);
  return Ltm("div", {
    [H7n]: "text",
    "data-artifact-end": H,
    "data-artifact-path": e,
    "data-artifact-start": F,
    style: {
      display: "contents"
    },
    children: Ltm(fl_, {
      canDownload: O,
      chunk: {
        path: e,
        startLine: F,
        endLine: H,
        alt: i
      },
      hostErrorMessage: x,
      loadState: L,
      onCopyText: a,
      onDownloadClick: O ? D : void 0,
      textContent: E
    })
  });
}
I(), a_(), ro(), NZt();
import { useCallback as SVn, useEffect as Daa, useRef as jkr, useState as kVn } from "./react-runtime/react/esm-index-production.js";
import { jsx as I9, jsxs as cXy } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Otm(e) {
  return e.minutes * 60 + e.seconds;
}
function lXy(e) {
  const t = Math.floor(e / 60),
    n = Math.floor(e % 60);
  return `${t}:${n.toString().padStart(2, "0")}`;
}
function uXy(e) {
  return (e.split("/").pop() ?? e).replace(/\.[^.]+$/, "").replace(/[-_]/g, " ").replace(/\b\w/g, i => i.toUpperCase());
}