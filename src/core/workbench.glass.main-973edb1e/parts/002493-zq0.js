function zq0({
  rawText: t,
  finished: e,
  shouldFade: n,
  showLinkFavicons: i = !1,
  class: r,
  rootStyle: s,
  onFinish: o,
  services: a,
  allowCommandLinks: l,
  allowHtml: c,
  codeBlockWordWrap: u = !1,
  customComponents: d
}) {
  const h = qTs(() => wts(t), [t]),
    p = Eme(M => {
      const N = hzt(M);
      ICi(N) && a.openLink(N, {
        allowCommands: l ?? !1
      });
    }, [l, a]),
    f = qTs(() => cjg({
      getSelfAgentId: () => a.hostAgentId
    }), [a.hostAgentId]),
    g = Eme(async (M, N) => {
      if (!a.resolveInlineCodeTarget) return;
      const O = hzt(M);
      if (ICi(O)) return;
      const U = fCe(O);
      if (!U) return;
      const j = await a.resolveInlineCodeTarget(U.path, N);
      if (j) return U.line ? U.endLine && U.endLine !== U.line ? `${j}#L${U.line}-${U.endLine}` : `${j}#L${U.line}` : j;
    }, [a]),
    _ = Eme(M => {
      if (a.onInlineCodeClickResolved) {
        a.onInlineCodeClickResolved(M);
        return;
      }
      const N = fCe(M);
      if (!N) {
        a.tryOpenAsWorkspaceFile(M);
        return;
      }
      a.tryOpenAsWorkspaceFile(N.path, N.line, N.endLine ?? N.line);
    }, [a]),
    b = Eme((M, N) => {
      const O = a.hostAgentId;
      return a.openLink(O === void 0 ? M : GAf({
        href: M,
        agentId: O
      }), {
        allowCommands: l ?? !1,
        openInBrowser: vr ? N.metaKey : N.ctrlKey
      }), !0;
    }, [l, a]),
    y = Eme((M, N) => {
      if (a.showChatFileRevealContextMenu && Hq0(N)) {
        a.showChatFileRevealContextMenu(M.nativeEvent, N);
        return;
      }
      a.openLinkContextMenu?.(M.nativeEvent, N);
    }, [a]),
    S = Eme((M, N) => {
      a.showChatFileRevealContextMenu?.(M.nativeEvent, N);
    }, [a]),
    k = Eme((M, N) => {
      a.showChatFileRevealContextMenu?.(M.nativeEvent, N.filePath);
    }, [a]),
    w = Eme((M, N) => {
      N.type === "file" && (M.preventDefault(), M.stopPropagation(), !(!N.href || !$q0(M.currentTarget.textContent ?? "", N.href)) && a.showChatFileRevealContextMenu?.(M.nativeEvent, N.href));
    }, [a]),
    T = Eme((M, N) => aLn(M, N, {
      hostAgentId: a.hostAgentId,
      showLinkFavicons: i
    }), [a.hostAgentId, i]),
    I = Eme(M => Aye(Wq0, {
      codeBlockWordWrap: u,
      codeProps: M,
      services: a
    }), [u, a]),
    A = Eme(M => {
      M.type === "file" && M.href ? a.openFile(M.href, M.startLine, M.endLine) : a.openLink(M.href, {
        allowCommands: l ?? !1
      });
    }, [a, l]),
    P = qTs(() => QQf({
      citations: !0,
      commandLinks: l,
      subagentLinks: !0
    }), [l]);
  return Aye(hT, {
    allowColorTokens: !0,
    allowHtml: c,
    allowMath: !0,
    allowMermaid: !0,
    className: r,
    copyText: a.copyToClipboard,
    customComponents: d,
    decorateInlineCode: f,
    gfm: !0,
    isStreaming: !e,
    onCitationClick: A,
    onCitationContextMenu: a.showChatFileRevealContextMenu ? w : void 0,
    onCodeBlockHeaderContextMenu: a.showChatFileRevealContextMenu ? k : void 0,
    onFinish: o,
    onInlineCodeClick: p,
    onInlineCodeClickResolved: a.resolveInlineCodeTarget ? _ : void 0,
    onInlineCodeContextMenu: a.showChatFileRevealContextMenu ? S : void 0,
    onLinkClick: b,
    onLinkContextMenu: y,
    plugins: P,
    renderCodeBlock: I,
    renderLinkContent: T,
    resolveInlineCodeTarget: a.resolveInlineCodeTarget ? g : void 0,
    shouldFade: n,
    style: s,
    children: h
  });
}
var mzg,
  fzg = L({
    "ComposerMarkdown.react.js"() {
      "use strict";

      E(), Rt(), zo(), Ri(), R2(), ujg(), e6i(), ZQf(), GTs(), Tts(), mzg = /^(?:file|vscode-remote|vscode-userdata):/iu;
    }
  });
function C8l(t) {
  if (t.dataset.stickyBoundary !== "true") return t;
  const e = t.firstElementChild;
  return Vc(e) ? e : t;
}
function Vq0(t) {
  const e = t.firstElementChild?.firstElementChild;
  return Vc(e) ? e : void 0;
}
var T8l = L({
  "composerReactPlaneRowBox.js"() {
    "use strict";

    E(), qn();
  }
});
function gzg(t) {
  const e = Number(t.dataset.pairIndex);
  return Number.isInteger(e) ? e : void 0;
}
function Kq0(t, e) {
  if (!(t instanceof Element)) return;
  const n = t.closest("[data-pair-index]");
  if (!(n === null || !e.contains(n))) return gzg(n);
}
function Yq0(t, e) {
  let n,
    i = Number.POSITIVE_INFINITY;
  for (const r of e.querySelectorAll(".virtualized-composer-messages-row")) {
    const s = C8l(r).getBoundingClientRect(),
      o = t < s.top ? s.top - t : t > s.bottom ? t - s.bottom : 0;
    if (o < i && (i = o, n = r, o === 0)) break;
  }
  return n === void 0 ? void 0 : gzg(n);
}
function Xq0(t) {
  return Kq0(t.target, t.container) ?? Yq0(t.clientY, t.container);
}
var Qq0 = L({
  "composerReactHoverPairTracking.js"() {
    "use strict";

    E(), T8l();
  }
});
import { createContext as Zq0 } from "./react-runtime/react/esm-index-production.js";
var E8l,
  vzg = L({
    "keepAliveSurfaceHidden.react.js"() {
      "use strict";

      E(), E8l = Zq0(void 0);
    }
  });
function Jq0(t) {
  _Ke.rowContentSubscriptions += 1, ez0?.(t);
}
var _Ke,
  ez0,
  dLn = L({
    "composerTranscriptPerfCounters.js"() {
      "use strict";

      E(), _Ke = {
        planeStructureBuilds: 0,
        rowAdapterProjections: 0,
        turnRequestIdScans: 0,
        displayGeneratingBubbleIdScans: 0,
        planeRowRenders: 0,
        headerSnapshotBuilds: 0,
        planeDescriptorRowsVisited: 0,
        rowContentSubscriptions: 0
      };
    }
  });
function _zg(t, e) {
  const n = ZQr();
  return Qvp(t, {
    singleLinePx: n,
    humanPx: kFl,
    assistantMarkdownPx: wFl,
    thinkingPx: CFl,
    toolPx: yFg,
    workGroupHeaderPx: n,
    hostRowPx: iws
  }, e);
}
var bzg = L({
  "composerReactRowHeights.js"() {
    "use strict";

    E(), Rt(), TFl(), JQr();
  }
});
function yzg(t) {
  return !(t.kind === "assistantMarkdown" && t.entry.loadFailed !== !0 && t.entry.markdown.trim().length === 0);
}
function tz0(t) {
  return t.kind === "activityGroup" ? $0n(t) : t.kind === "toolPlaceholder" ? !Zrt(t.entry) : yzg(t);
}
function nz0(t, e) {
  _Ke.rowAdapterProjections += 1;
  const n = [];
  let i = 0,
    r = !1;
  const s = a => {
      const l = a.kind === "assistantMarkdown" ? e.getContentHeightHint(a.sourceIds[0] ?? "") : void 0;
      n.push({
        kind: "react-transcript-row",
        key: a.rowId,
        collapseStableKey: a.rowId,
        bubbleIds: iz0(a, e.isWorkGroupExpanded, e.needsToolDisplayMigration),
        pairIndex: i,
        reactRow: a,
        estimatedHeight: _zg(a, l)
      });
    },
    o = a => {
      const l = a.sourceIds[0],
        c = l === void 0 ? void 0 : e.createHumanRow({
          bubbleId: l,
          pairIndex: i
        });
      return c === void 0 ? !1 : (n.push(c), !0);
    };
  for (const a of t) if (!Dne(a) && (lpp(a) && (r && (i += 1), r = !0), !(a.kind === "human" && o(a)))) {
    if (a.kind === "workGroup" && e.isWorkGroupExpanded(a.rowId)) {
      s(a);
      for (const l of a.rows) l.kind === "human" && o(l) || s(l);
      continue;
    }
    s(a);
  }
  return n;
}
function iz0(t, e, n) {
  return [...Yvp(t, {
    isRowOpen: e,
    ...(n === void 0 ? {} : {
      needsMemberLoad: n
    })
  })];
}
function rz0(t) {
  const {
      headers: e,
      skeletonRows: n,
      isRowExpanded: i,
      resolveVirtualRowKey: r
    } = t,
    s = new Map(),
    o = (c, u) => {
      for (const d of c.sourceIds) s.set(d, {
        rowKey: r(d, c.rowId),
        expansion: u
      });
    },
    a = (c, u) => {
      switch (c.kind) {
        case "human":
        case "subscriptionEvents":
        case "assistantMarkdown":
        case "activity":
        case "toolPlaceholder":
        case "hostRow":
        case "statusLine":
          {
            o(c, u);
            return;
          }
        case "activityGroup":
          {
            const d = i(c.rowId) ? u : [...u, zTs(c.rowId)];
            o(c, d);
            return;
          }
        case "notification":
          {
            const d = new Set(c.collapsedRows.flatMap(p => p.sourceIds)),
              h = i(c.rowId) ? u : [...u, zTs(c.rowId)];
            for (const p of c.sourceIds) s.set(p, {
              rowKey: r(p, c.rowId),
              expansion: d.has(p) ? h : u
            });
            return;
          }
        case "workGroup":
          {
            const d = i(c.rowId) ? u : [...u, zTs(c.rowId)];
            for (const h of c.rows) a(h, d);
            return;
          }
        default:
          return;
      }
    };
  for (const c of n) a(c, []);
  const l = new Map();
  return e.forEach((c, u) => {
    const d = s.get(c.bubbleId);
    if (d === void 0) return;
    const h = `${d.rowKey}
${d.expansion.map(f => `${f.kind}:${f.rowId}`).join(`
`)}`,
      p = l.get(h);
    if (p === void 0) {
      l.set(h, {
        rowKey: d.rowKey,
        stableOrder: u,
        bubbleIds: [c.bubbleId],
        expansion: d.expansion
      });
      return;
    }
    p.bubbleIds.push(c.bubbleId);
  }), [...l.values()].sort((c, u) => c.stableOrder - u.stableOrder);
}
var zTs,
  I8l = L({
    "composerReactRowAdapter.js"() {
      "use strict";

      E(), Rt(), bzg(), dLn(), zTs = t => ({
        kind: "react-row",
        rowId: t
      });
    }
  });
function Szg(t) {
  return t.kind === "human" && t.dependencyBubbleIds.length > 0 ? [...t.bubbleIds, ...t.dependencyBubbleIds] : t.bubbleIds;
}
var sz0,
  oz0 = L({
    "composerVirtualRows.js"() {
      "use strict";

      E(), ju(), Wze(), e7(), sz0 = Object.freeze([]);
    }
  });
function kzg({
  resolvedBcId: t,
  location: e,
  simulatedThinkingReason: n,
  chatStatus: i,
  cloudRunActive: r,
  lastRowKind: s,
  lastBubbleIsOptimistic: o
}) {
  return e !== "bar" && n === void 0 && lvp({
    hasResolvedBcId: t !== void 0,
    isConversationGenerating: i === "generating",
    isRunActive: r,
    trailingContentIsHuman: s === "human",
    trailingHumanIsOptimistic: o
  });
}
var az0 = L({
  "cloudOptimisticPlanningRow.js"() {
    "use strict";

    E(), Rt();
  }
});
function lz0(t) {
  const e = Jgp({
      rows: t.rows,
      getHumanRowKickoffIds: o => {
        const a = t.getHumanRowIdentity(o);
        if (a !== void 0) return a.serverBubbleId === void 0 ? [a.bubbleId] : [a.bubbleId, a.serverBubbleId];
      },
      isTranscriptOpeningRow: t.isTranscriptOpeningRow,
      kickoffMessageId: t.kickoffMessageId,
      pinToStart: t.pinCloudStatusToStart,
      hasResolvedBcId: t.resolvedBcId !== void 0,
      isEnvironmentStatusVisible: t.isCloudEnvironmentStatusVisible
    }),
    n = [];
  let i = !1;
  const r = t.omitStartAnchoredCloudStatus === !0,
    s = o => {
      !r && e?.kind === "at-start" && e.insertIndex === o && t.resolvedBcId !== void 0 && n.push(t.createCloudStatusRow({
        pairIndex: 0,
        turnNumber: 1,
        resolvedBcId: t.resolvedBcId
      }));
    };
  for (const [o, a] of t.rows.entries()) {
    s(o), n.push(a);
    const l = t.getHumanRowIdentity(a);
    l !== void 0 && (!r && e?.kind === "after-human" && e.anchorIndex === o && t.resolvedBcId !== void 0 && n.push(t.createCloudStatusRow({
      pairIndex: l.pairIndex,
      turnNumber: l.pairIndex + 1,
      resolvedBcId: t.resolvedBcId
    })), !r && !i && t.isLocalWorktreeSetupStatusVisible && l.pairIndex === 0 && (n.push(t.createWorktreeStatusRow(l.pairIndex)), i = !0));
  }
  return s(t.rows.length), n;
}
var cz0 = L({
  "conversationStatusRowSplice.js"() {
    "use strict";

    E(), Rt();
  }
});
function uz0(t) {
  return `synthetic:cloud-agent-environment-status:${t.resolvedBcId}:${t.turnNumber}`;
}
function dz0(t) {
  return `synthetic:local-worktree-setup-status:${t}`;
}
function hz0(t) {
  return `synthetic:auto-routing-result-display:${t}`;
}
function pz0(t) {
  return `synthetic:last-pair-spacer:${t}`;
}
var wzg,
  mz0 = L({
    "composerSyntheticRowKeys.js"() {
      "use strict";

      E(), wzg = "synthetic:cloud-optimistic-planning";
    }
  });
function Czg(t, e) {
  return t?.status === e?.status && t?.durationMs === e?.durationMs && t?.span?.startMs === e?.span?.startMs && t?.span?.endMs === e?.span?.endMs;
}
function fz0(t) {
  return t?.status === "ready" || t?.status === "ready-with-warnings";
}
function gz0(t, e) {
  if (!fz0(e.cloudEnvironmentSetup)) return t;
  const n = t.findIndex(a => a.content.kind === "host-rendered" && a.content.payload.kind === "cloud-agent-environment-status");
  if (n === -1) return t;
  const i = t[n + 1];
  if (i?.content.kind !== "transcript") return t;
  const r = i.content.row;
  if (!_z0(r)) return t;
  const s = vz0(r.state, e.cloudEnvironmentSetup),
    o = {
      ...i,
      content: {
        kind: "transcript",
        row: {
          ...r,
          projectInitialization: !0,
          state: {
            ...r.state,
            ...(s === void 0 ? {} : {
              durationMs: s
            })
          }
        }
      }
    };
  return [...t.slice(0, n), o, ...(e.isRowExpanded(r.rowId) ? [t[n]] : []), ...t.slice(n + 2)];
}
function vz0(t, e) {
  const n = (t.spans ?? []).filter(Tzg),
    i = e?.span !== void 0 && Tzg(e.span) ? e.span : void 0,
    r = n.length > 0 ? N_i(n) : t.durationMs,
    s = i !== void 0 ? N_i([i]) : e?.durationMs;
  return i !== void 0 && n.length > 0 ? N_i([i, ...n]) : r === void 0 ? s : s === void 0 ? r : Math.max(r, s);
}
function Tzg(t) {
  return Number.isFinite(t.startMs) && Number.isFinite(t.endMs) && t.endMs >= t.startMs;
}
function _z0(t) {
  return t.kind === "workGroup" && t.presentation === "project" && t.state.kind === "completed";
}
var Ezg = L({
  "composerProjectInitializationFold.js"() {
    "use strict";

    E(), Rt();
  }
});
function bz0(t) {
  return `synthetic:host-card:${t}`;
}
function yz0(t, e, n) {
  const i = Jjr(t),
    r = i?.kind === "human" && !A_e(i) ? i.sourceIds[0] : void 0;
  return r !== void 0 && kzg({
    resolvedBcId: e.resolvedBcId,
    location: e.location,
    simulatedThinkingReason: e.simulatedThinkingReason,
    chatStatus: e.chatStatus,
    cloudRunActive: e.cloudRunActive,
    lastRowKind: "human",
    lastBubbleIsOptimistic: n(r)
  });
}
function Sz0(t) {
  const {
      inputs: e
    } = t,
    n = (f, g, _, b) => ({
      rowId: f,
      collapseStableKey: f,
      pairIndex: g,
      bubbleIds: [],
      requiredBubbleIds: [],
      estimatedHeightPx: b,
      stickyEligible: !1,
      content: {
        kind: "host-rendered",
        payload: _
      }
    }),
    i = f => f.content.kind === "transcript" ? f.content.row : void 0,
    r = f => {
      if (f.content.kind !== "transcript" || f.content.row.kind !== "human") return;
      const g = f.content.row.sourceIds[0];
      return g === void 0 ? void 0 : {
        bubbleId: g,
        serverBubbleId: t.getServerBubbleId(g),
        pairIndex: f.pairIndex
      };
    },
    s = lz0({
      rows: t.rows,
      getHumanRowIdentity: r,
      resolvedBcId: e.resolvedBcId,
      kickoffMessageId: e.kickoffMessageId,
      pinCloudStatusToStart: e.pinCloudStatusToStart,
      omitStartAnchoredCloudStatus: e.omitStartAnchoredCloudStatus,
      isCloudEnvironmentStatusVisible: e.isCloudEnvironmentStatusVisible,
      isLocalWorktreeSetupStatusVisible: e.isLocalWorktreeSetupStatusVisible,
      isTranscriptOpeningRow: f => f.content.kind === "transcript" && f.content.row.kind === "timeBoundary",
      createCloudStatusRow: ({
        pairIndex: f,
        turnNumber: g,
        resolvedBcId: _
      }) => n(uz0({
        resolvedBcId: _,
        turnNumber: g
      }), f, {
        kind: "cloud-agent-environment-status",
        resolvedBcId: _,
        turnNumber: g
      }, iws),
      createWorktreeStatusRow: f => n(dz0(f), f, {
        kind: "local-worktree-setup-status",
        setupState: e.localWorktreeSetupState,
        setupHistory: e.agentSetupHistory ?? []
      }, iws)
    }),
    o = gz0(s, {
      cloudEnvironmentSetup: e.cloudEnvironmentSetup,
      isRowExpanded: t.isRowExpanded
    });
  let a = DAa(o, i);
  const l = a > 0 ? o[a - 1] : void 0,
    c = l?.content.kind === "transcript" && A_e(l.content.row),
    u = l?.content.kind === "transcript" && l.content.row.kind === "tailStatus" && l.content.row.status.priority === "planning" ? l : void 0,
    d = u === void 0 ? l : o[a - 2],
    h = d?.content.kind === "transcript" && d.content.row.kind === "human" ? d.content.row.sourceIds[0] : void 0;
  !c && d !== void 0 && kzg({
    resolvedBcId: e.resolvedBcId,
    location: e.location,
    simulatedThinkingReason: e.simulatedThinkingReason,
    chatStatus: e.chatStatus,
    cloudRunActive: e.cloudRunActive,
    lastRowKind: d.content.kind === "transcript" ? d.content.row.kind : d.content.kind,
    lastBubbleIsOptimistic: h !== void 0 && t.isBubbleOptimistic(h)
  }) && (u !== void 0 && (o.splice(a - 1, 1), a -= 1), o.splice(a, 0, n(wzg, d.pairIndex, {
    kind: "cloud-optimistic-planning",
    message: e.simulatedThinkingMessage,
    waitSeconds: e.simulatedThinkingWaitSeconds
  }, CFl)), a += 1);
  const p = Bgp({
    rows: o,
    getTranscriptRow: i,
    getRoutedLabel: t.getAutoRoutingResultLabel
  });
  if (p !== void 0) {
    const {
        anchorIndex: f,
        humanSourceId: g,
        label: _
      } = p,
      b = f + 1;
    o.splice(b, 0, n(hz0(g), o[f].pairIndex, {
      kind: "auto-routing-result-display",
      bubbleId: g,
      label: _
    }, 28)), b <= a && (a += 1);
  }
  if ($gp({
    rows: o,
    cards: t.hostCards ?? i6i,
    footerStartIndex: a,
    getTranscriptRow: i,
    getHumanRowIds: r,
    getPairIndex: f => f.pairIndex,
    createRow: (f, g) => {
      const _ = bz0(f.cardId);
      return {
        rowId: _,
        collapseStableKey: _,
        pairIndex: g,
        bubbleIds: [],
        requiredBubbleIds: [],
        estimatedHeightPx: f.estimatedHeightPx,
        stickyEligible: !1,
        content: {
          kind: "host-card",
          cardId: f.cardId
        }
      };
    }
  }), o.length > 0 && e.terminalSpacerHeightPx !== void 0) {
    const f = o[o.length - 1].pairIndex,
      g = pz0(f),
      _ = Math.max(0, Math.round(e.terminalSpacerHeightPx));
    o.push({
      rowId: g,
      collapseStableKey: g,
      pairIndex: f,
      bubbleIds: [],
      requiredBubbleIds: [],
      estimatedHeightPx: _,
      stickyEligible: !1,
      content: {
        kind: "fixed-geometry",
        heightPx: _
      }
    });
  }
  return o;
}
function x8l(t, e) {
  const {
    resolvedBcId: n,
    kickoffMessageId: i,
    pinCloudStatusToStart: r,
    omitStartAnchoredCloudStatus: s,
    isCloudEnvironmentStatusVisible: o,
    isSideChat: a,
    cloudEnvironmentSetup: l,
    isLocalWorktreeSetupStatusVisible: c,
    hasActiveWorktreeSetup: u,
    localWorktreeSetupState: d,
    agentSetupHistory: h,
    hasRunningSubagentsInLastTurn: p,
    runningTaskByBubbleId: f,
    taskCompletedAtMsByBubbleId: g,
    location: _,
    simulatedThinkingReason: b,
    simulatedThinkingMessage: y,
    simulatedThinkingWaitSeconds: S,
    planningSnapshot: k,
    onPlanningCancel: w,
    onPlanningViewOutput: T,
    chatStatus: I,
    cloudRunActive: A,
    terminalSpacerHeightPx: P,
    firstUnreadBubbleId: M,
    restoredFromBubbleId: N,
    hasUndoableCheckout: O,
    ...U
  } = t;
  return n === e.resolvedBcId && i === e.kickoffMessageId && r === e.pinCloudStatusToStart && s === e.omitStartAnchoredCloudStatus && o === e.isCloudEnvironmentStatusVisible && a === e.isSideChat && Czg(l, e.cloudEnvironmentSetup) && c === e.isLocalWorktreeSetupStatusVisible && u === e.hasActiveWorktreeSetup && M === e.firstUnreadBubbleId && d === e.localWorktreeSetupState && h === e.agentSetupHistory && p === e.hasRunningSubagentsInLastTurn && Izg(f, e.runningTaskByBubbleId) && A8l(g, e.taskCompletedAtMsByBubbleId) && _ === e.location && b === e.simulatedThinkingReason && y === e.simulatedThinkingMessage && S === e.simulatedThinkingWaitSeconds && k?.visible === e.planningSnapshot?.visible && k?.canCancel === e.planningSnapshot?.canCancel && k?.canViewOutput === e.planningSnapshot?.canViewOutput && k?.message === e.planningSnapshot?.message && k?.messageUpdatesInPlace === e.planningSnapshot?.messageUpdatesInPlace && k?.isInterrupting === e.planningSnapshot?.isInterrupting && k?.isReconnecting === e.planningSnapshot?.isReconnecting && w === e.onPlanningCancel && T === e.onPlanningViewOutput && I === e.chatStatus && A === e.cloudRunActive && P === e.terminalSpacerHeightPx && N === e.restoredFromBubbleId && O === e.hasUndoableCheckout;
}
function kz0(t, e) {
  return t === e ? !0 : t.length === e.length && t.every((n, i) => {
    const r = e[i];
    return n.cardId === r.cardId && n.anchor?.bubbleId === r.anchor?.bubbleId && n.anchor?.serverBubbleId === r.anchor?.serverBubbleId && n.estimatedHeightPx === r.estimatedHeightPx;
  });
}
function Izg(t, e) {
  if (t === e) return !0;
  if (t.size !== e.size) return !1;
  for (const [n, i] of t) {
    const r = e.get(n);
    if (r?.runId !== i.runId || r.status !== i.status) return !1;
  }
  return !0;
}
function wz0(t, e) {
  if (t === e) return !0;
  if (t.size !== e.size) return !1;
  for (const [n, i] of t) if (e.get(n)?.runId !== i.runId) return !1;
  return !0;
}
function A8l(t, e) {
  if (t === e) return !0;
  if (t.size !== e.size) return !1;
  for (const [n, i] of t) if (e.get(n) !== i) return !1;
  return !0;
}
function Cz0(t) {
  const e = new Map(),
    n = new Set();
  for (const i of t.rows) {
    const r = xzg(i);
    r !== void 0 && (e.set(i.rowId, r), t.previousSignatures.get(i.rowId) !== r && n.add(i.rowId));
  }
  return {
    signatures: e,
    changedRowIds: n
  };
}
function xzg(t) {
  switch (t.content.kind) {
    case "transcript":
      return;
    case "fixed-geometry":
      return `${t.content.kind}\0${t.content.heightPx}`;
    case "host-card":
      return `${t.content.kind}\0${t.content.cardId}`;
    case "host-rendered":
      return Tz0(t.content.payload);
    default:
      {
        const e = t.content;
        throw new Error(`Unhandled plane row content: ${e}`);
      }
  }
}
function Tz0(t) {
  switch (t.kind) {
    case "cloud-agent-environment-status":
      {
        const {
          kind: e,
          resolvedBcId: n,
          turnNumber: i,
          ...r
        } = t;
        return [e, n, i].join("\0");
      }
    case "local-worktree-setup-status":
      {
        const {
          kind: e,
          setupState: n,
          setupHistory: i,
          ...r
        } = t;
        return [e, JSON.stringify(n ?? null), JSON.stringify(i)].join("\0");
      }
    case "cloud-optimistic-planning":
      {
        const {
          kind: e,
          message: n,
          waitSeconds: i,
          ...r
        } = t;
        return [e, n ?? "", i ?? ""].join("\0");
      }
    case "auto-routing-result-display":
      {
        const {
          kind: e,
          bubbleId: n,
          label: i,
          ...r
        } = t;
        return [e, n, i].join("\0");
      }
    default:
      {
        const e = t;
        throw new Error(`Unhandled host row payload: ${e}`);
      }
  }
}
function etR(t) {}
var i6i,
  Azg,
  hLn = L({
    "composerReactPlaneHostRows.js"() {
      "use strict";

      E(), Rt(), az0(), cz0(), TFl(), mz0(), Ezg(), i6i = [], Azg = {
        pinCloudStatusToStart: !1,
        omitStartAnchoredCloudStatus: !1,
        isCloudEnvironmentStatusVisible: !0,
        isSideChat: !1,
        isLocalWorktreeSetupStatusVisible: !1,
        hasActiveWorktreeSetup: !1,
        hasRunningSubagentsInLastTurn: !1,
        runningTaskByBubbleId: new Map(),
        taskCompletedAtMsByBubbleId: new Map(),
        location: "pane",
        chatStatus: "none",
        cloudRunActive: !1,
        firstUnreadBubbleId: void 0
      };
    }
  });
function Rzg(t) {
  if (t === void 0 || t.toolDisplayComputed !== !0 || t.isRenderable !== !0) return !0;
  const e = t.toolFormerTool !== void 0 && t.toolFormerTool !== St.UNSPECIFIED,
    n = t.hasText === !0 || t.hasThinking === !0 || t.hasServiceStatus === !0 || t.capabilityType === lo.THINKING || t.capabilityType === lo.SUMMARIZATION;
  return !e && !n ? !0 : t.toolCallId !== void 0 || t.isToolGroupable === !0 || t.capabilityType === lo.TOOL_FORMER ? !e : !1;
}
function Ez0(t) {
  return t === void 0 || t.toolDisplayComputed === !0 ? !1 : t.toolFormerTool !== void 0 || t.toolCallId !== void 0 || t.isToolGroupable === !0 || t.capabilityType === lo.TOOL_FORMER;
}
function Iz0(t, e) {
  if (e.length === 0) return [];
  const n = new Map(t.map(r => [r.bubbleId, r])),
    i = [];
  for (const r of e) {
    const s = n.get(r)?.grouping;
    Rzg(s) && i.push(r);
  }
  return i;
}
var R8l = L({
    "composerHeaderStructureBackfill.js"() {
      "use strict";

      E(), og(), Lu();
    }
  }),
  r6i,
  Pzg,
  P8l,
  xZt,
  M8l,
  Mzg,
  Dzg,
  pLn = L({
    "composerTranscriptRowHeights.js"() {
      "use strict";

      E(), Rt(), r6i = 56, Pzg = 1600, P8l = zIa, xZt = WIa, M8l = 4, Mzg = 3, Dzg = 28;
    }
  });
function Nzg(t, e) {
  const n = new Map();
  for (const i of t) {
    const r = i.startedAtMs ?? Az0(i.createdAt),
      s = i.grouping?.routedModelLabel,
      o = e?.completedAtMsBySourceId?.get(i.bubbleId) ?? i.completedAtMs;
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
function xz0(t, e) {
  const n = new Map();
  for (const i of t) {
    const r = i.grouping;
    if (r?.toolFormerTool !== St.TASK_V2) continue;
    const s = dll(e, r.toolCallId);
    if (s?.completedTimestampMs === void 0 || s.status !== pP.SUCCESS && s.status !== pP.ERROR && s.status !== pP.ABORTED) continue;
    const o = Number(s.completedTimestampMs);
    Number.isSafeInteger(o) && o > 0 && n.set(i.bubbleId, o);
  }
  return n;
}
function Az0(t) {
  if (t === void 0) return;
  const e = new Date(t).getTime();
  return Number.isFinite(e) ? e : void 0;
}
var D8l = L({
  "composerTranscriptProjection.js"() {
    "use strict";

    E(), Su(), Lu(), uze();
  }
});
function VTs(t) {
  const e = new Map(),
    n = new Map(),
    i = new Map();
  for (const r of t) if (r.status === "loaded") {
    r.composerMessage && i.set(r.bubbleId, r.composerMessage);
    for (const s of r.entries) if (e.set(s.id, s), s.kind === "activity" || s.kind === "toolPlaceholder") for (const o of s.sourceIds) {
      let a = n.get(o);
      a || (a = {}, n.set(o, a)), s.kind === "activity" ? a.toolCallEntry === void 0 && s.step.type === "tool-call" && (a.toolCallEntry = s) : a.firstPlaceholder === void 0 ? a.firstPlaceholder = s : a.secondPlaceholder === void 0 && a.firstPlaceholder.id !== s.id && (a.secondPlaceholder = s);
    }
    continue;
  }
  return {
    toolEntryResolutionBySourceId: n,
    composerMessagesById: i,
    entriesById: e
  };
}
function s6i(t, e) {
  if (t.kind === "tailStatus" || t.kind === "subscriptionEvents" || t.kind === "turnActions" || t.kind === "endOfTurnSummary" || t.kind === "workInProgressHeader" || t.kind === "timeBoundary" || t.kind === "unreadDivider") return t;
  if (t.kind === "workGroup") return {
    ...t,
    rows: t.rows.map(n => Lzg(n, e))
  };
  switch (t.kind) {
    case "human":
      {
        const n = e.entriesById.get(t.entry.id);
        return n?.kind === "human" ? {
          ...t,
          entry: n
        } : t;
      }
    case "assistantMarkdown":
      {
        const n = e.entriesById.get(t.entry.id);
        return n?.kind !== "assistantMarkdown" ? t : t.entry.standaloneInTurn === !0 ? {
          ...t,
          entry: {
            ...n,
            isStreaming: t.entry.isStreaming
          }
        } : {
          ...t,
          entry: n
        };
      }
    case "activity":
      {
        const n = e.entriesById.get(t.entry.id);
        return n?.kind === "activity" ? {
          ...t,
          entry: n,
          sourceIds: n.sourceIds
        } : t;
      }
    case "toolPlaceholder":
      {
        const n = Ozg(t.entry, e);
        return n?.kind === "activity" ? {
          kind: "activity",
          rowId: t.rowId,
          entry: n,
          sourceIds: n.sourceIds
        } : n?.kind === "toolPlaceholder" ? {
          ...t,
          entry: n,
          sourceIds: n.sourceIds
        } : t;
      }
    case "hostRow":
      {
        const n = e.entriesById.get(t.entry.id);
        return n?.kind === "hostRow" ? {
          ...t,
          entry: n
        } : t;
      }
    case "statusLine":
      {
        const n = e.entriesById.get(t.entry.id);
        return n?.kind === "statusLine" ? {
          ...t,
          entry: n
        } : t;
      }
    case "notification":
      {
        const n = t.entry.count <= 1 ? e.entriesById.get(t.entry.id) : void 0;
        return {
          ...t,
          ...(n?.kind === "notification" ? {
            entry: n
          } : {}),
          collapsedRows: t.collapsedRows.map(i => Lzg(i, e))
        };
      }
    case "activityGroup":
      {
        const n = t.items.map(i => Rz0(i, e));
        return {
          ...t,
          items: n,
          summaryItems: t.summaryItems ?? t.items
        };
      }
    default:
      {
        const n = t;
        throw new Error(`Unhandled transcript row kind: ${n}`);
      }
  }
}
function Lzg(t, e) {
  const n = s6i(t, e);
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
      return t;
    default:
      {
        const i = n;
        throw new Error(`Unhandled hydrated work group row: ${i}`);
      }
  }
}
function Rz0(t, e) {
  if (t.kind === "toolPlaceholder") {
    const i = Ozg(t, e);
    return i || t;
  }
  const n = e.entriesById.get(t.id);
  return n?.kind === "activity" ? n : t;
}
function Ozg(t, e) {
  const n = e.entriesById.get(t.id);
  if (n?.kind === "activity" || n?.kind === "toolPlaceholder") return n;
  for (const i of t.sourceIds) {
    const r = e.toolEntryResolutionBySourceId.get(i);
    if (!r) continue;
    if (r.toolCallEntry) return r.toolCallEntry;
    const s = r.firstPlaceholder?.id === t.id ? r.secondPlaceholder : r.firstPlaceholder;
    if (s) return s;
  }
}
var KTs = L({
  "composerTranscriptRowHydration.js"() {
    "use strict";

    E();
  }
});
function Pz0({
  rows: t,
  status: e,
  isActivityGroupExpanded: n
}) {
  return JAa({
    rows: t,
    status: e,
    expandedActivityGroupRowIds: Bzg(t, n)
  });
}
function Fzg({
  onCancel: t,
  onViewOutput: e,
  rows: n,
  status: i,
  isActivityGroupExpanded: r
}) {
  const s = Bzg(n, r ?? (() => !1)),
    o = Rvp({
      rows: n,
      status: i,
      expandedActivityGroupRowIds: s
    });
  return Mz0({
    rows: o,
    status: i,
    onCancel: t,
    onViewOutput: e
  });
}
function Bzg(t, e) {
  let n = t.length - 1;
  for (; n >= 0 && B_i(t[n]);) n -= 1;
  const i = t[n],
    r = i?.kind === "activityGroup" && i.isActiveTail === !0 ? i.rowId : q_i(t)?.rowId;
  return r === void 0 || !e(r) ? new Set() : new Set([r]);
}
function Mz0({
  rows: t,
  status: e,
  onCancel: n,
  onViewOutput: i
}) {
  if (e === void 0) return t;
  const r = {
    ...(e.canCancel === !0 && n !== void 0 ? {
      onCancel: n
    } : {}),
    ...(e.canViewOutput === !0 && i !== void 0 ? {
      onViewOutput: i
    } : {})
  };
  return Object.keys(r).length === 0 ? t : t.map(s => s.kind === "tailStatus" ? {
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
var o6i = L({
  "composerTranscriptTailStatus.js"() {
    "use strict";

    E(), Rt(), Rt(), Rt();
  }
});
function Dz0(t) {
  const e = Nzg(t.headers.headers, {
      completedAtMsBySourceId: t.taskCompletedAtMsByBubbleId
    }),
    n = t.showRoutedModelInWorkHeader ?? !0 ? e : Ugp(e);
  return WAa(t.entries, {
    conversationDensity: t.conversationDensity,
    firstUnreadSourceId: t.firstUnreadBubbleId,
    floatSteers: t.floatSteers === !0,
    workGrouping: {
      hasRunningSubagentsInLastTurn: t.hasRunningSubagentsInLastTurn,
      runningTaskBySourceId: t.runningTaskByBubbleId,
      isConversationGenerating: t.headers.isGenerating,
      durationMetadataBySourceId: n,
      showWorkInProgressHeader: t.showWorkInProgressHeader,
      unfoldLatestTurn: t.unfoldLatestTurn,
      useProjectWorkGrouping: t.useProjectWorkGrouping,
      useProjectTranscriptPresentation: t.useProjectTranscriptPresentation,
      getWorkGroupExpansionOverride: t.getWorkGroupExpansionOverride,
      standaloneAssistantMarkdownSourceIds: g2f(t.headers.headers),
      restoredFromBubbleId: t.restoredFromBubbleId,
      transcriptContinuesAbove: t.transcriptContinuesAbove === !0,
      turnFooters: {
        includeTurnActions: !0,
        includeEndOfTurnSummary: t.includeEndOfTurnSummary
      }
    }
  });
}