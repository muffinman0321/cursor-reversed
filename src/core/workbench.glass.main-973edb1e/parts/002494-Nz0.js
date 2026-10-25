function Nz0(t) {
  const e = new Set(),
    n = [];
  for (const g of t.skeleton) Xvp(g) && (e.add(g.rowId), t.getExpansionOverride(g.rowId) === void 0 && g.rows.some(_ => t.getExpansionOverride(_.rowId) === !0) && n.push(g.rowId));
  const i = g => t.getExpansionOverride(g) ?? e.has(g),
    r = new Map(),
    s = new Set(),
    o = new Map(t.headers.headers.map(g => [g.bubbleId, g]));
  for (const g of t.headers.headers) g.contentHeightHint !== void 0 && r.set(g.bubbleId, g.contentHeightHint), Ez0(g.grouping) && s.add(g.bubbleId);
  const a = Fzg({
      rows: pvp(t.skeleton, t.tailState.approval),
      status: t.tailState.tailStatus,
      isActivityGroupExpanded: i,
      onCancel: t.planeInputs.onPlanningCancel,
      onViewOutput: t.planeInputs.onPlanningViewOutput
    }),
    l = Uz0({
      rows: a,
      isRowExpanded: i,
      contentHeightHints: r,
      staleGroupingBubbleIds: s
    }),
    c = g2f(t.headers.headers),
    u = [];
  for (const g of l) {
    const _ = g.bubbleIds.map(M => t.transcriptSource.getBubbleSnapshot(M)),
      b = j0n(g.reactRow, c),
      k = !yzg(g.reactRow) || b && g.reactRow.kind === "assistantMarkdown" && g.reactRow.entry.markdown.trim().length === 0 ? s6i(g.reactRow, VTs(_)) : g.reactRow,
      w = g.reactRow.kind === "assistantMarkdown" && g.reactRow.entry.reservedMinHeight !== void 0,
      T = g.reactRow.kind === "assistantMarkdown" && g.reactRow.entry.isStreaming === !0,
      I = Kvp(k, c) && T && !w,
      A = k.kind === "assistantMarkdown" ? r.get(k.sourceIds[0] ?? "") : void 0,
      P = {
        rowId: g.key,
        collapseStableKey: g.collapseStableKey,
        pairIndex: g.pairIndex,
        bubbleIds: g.bubbleIds,
        requiredBubbleIds: Szg(g),
        estimatedHeightPx: _zg(k, A),
        stickyEligible: Vvp(g.reactRow, {
          steersPin: !0
        }),
        content: g.key === $_i && t.tailState.approval !== void 0 ? {
          kind: "transcript",
          row: k,
          surfacedApprovalQueuedBehind: t.tailState.approval.queuedBehind
        } : {
          kind: "transcript",
          row: k
        }
      };
    u.push({
      row: P,
      isHumanTranscript: k.kind === "human",
      omit: I,
      dependencyIds: Szg(g)
    });
  }
  const d = mvp({
      items: u,
      hideHumanMessages: t.hideHumanMessages
    }),
    h = d.rows;
  let p = Sz0({
    rows: h,
    inputs: t.planeInputs,
    hostCards: t.hostCards,
    isRowExpanded: i,
    getServerBubbleId: g => o.get(g)?.serverBubbleId,
    getAutoRoutingResultLabel: g => t.showAutoRoutingResultDisplay ? o.get(g)?.grouping?.routedModelLabel : void 0,
    isBubbleOptimistic: g => {
      const _ = t.transcriptSource.getBubbleLoadState(g);
      return _.status === "loaded" && _.composerMessage?.isOptimistic === !0;
    }
  });
  p = [...fvp({
    items: p.map(g => ({
      row: g,
      isHumanTranscript: Uzg(g)
    })),
    trailingDependencyIds: d.trailingDependencyIds,
    hideHumanMessages: t.hideHumanMessages
  })];
  const f = gvp({
    items: p.map(g => ({
      row: g,
      isHumanTranscript: Uzg(g)
    })),
    hideHumanMessages: t.hideHumanMessages
  });
  return {
    rows: Lz0(Oz0(Bz0(f), t.filledHumanBubbles === !0 ? Mzg : M8l)),
    defaultOpenWorkGroupRowIds: e,
    workGroupRowIdsToLatchOpen: n,
    deferredBubbleIds: d.deferredDependencyIds
  };
}
function Lz0(t) {
  return t.map((e, n) => {
    if (e.content.kind !== "transcript" || e.gapAfterPx !== void 0) return e;
    const i = t[n + 1];
    return i?.content.kind !== "transcript" || !A_e(i.content.row) ? e : {
      ...e,
      gapAfterPx: Dzg
    };
  });
}
function Oz0(t, e) {
  return t.map((n, i) => {
    if (!YTs(n)) return n;
    const r = YTs(t[i - 1]),
      s = YTs(t[i + 1]);
    return !r && !s ? n : {
      ...n,
      ...(s ? {
        gapAfterPx: e
      } : {}),
      humanBubbleConnections: {
        above: r,
        below: s
      }
    };
  });
}
function YTs(t) {
  return t?.content.kind === "transcript" && HHt(t.content.row);
}
function Fz0(t) {
  if (N8l.has(t)) return;
  N8l.add(t);
  const e = new Error(`[composer] Invariant violation: duplicate plane rowId folded by dedupe (rowId=${t})`);
  mv(e, {
    tags: {
      client_error_type: "composer_invariant_violation",
      invariant: "duplicate_plane_row_ids",
      force_upload: "forced"
    }
  });
}
function Bz0(t) {
  const e = new Map(),
    n = [];
  for (const i of t) {
    const r = e.get(i.rowId);
    if (r === void 0) {
      e.set(i.rowId, n.length), n.push(i);
      continue;
    }
    Fz0(i.rowId), n[r] = H_i(n[r], [...i.bubbleIds, ...i.requiredBubbleIds]);
  }
  return n;
}
function Uzg(t) {
  return t?.content.kind === "transcript" && t.content.row.kind === "human";
}
function Uz0(t) {
  const e = [];
  for (const n of nz0(t.rows, {
    isWorkGroupExpanded: t.isRowExpanded,
    createHumanRow: () => {},
    getContentHeightHint: i => t.contentHeightHints.get(i),
    needsToolDisplayMigration: i => t.staleGroupingBubbleIds.has(i)
  })) {
    if (n.kind !== "react-transcript-row") throw new Error(`composer react plane: unexpected non-react virtual row "${n.key}"`);
    e.push(n);
  }
  return e;
}
var N8l,
  jzg = L({
    "composerReactPlaneStructure.js"() {
      "use strict";

      E(), Rt(), Zw(), oz0(), hLn(), R8l(), I8l(), bzg(), pLn(), hlt(), D8l(), KTs(), o6i(), N8l = new Set();
    }
  });
function $zg(t) {
  const {
      row: e
    } = t,
    n = e.content.kind === "fixed-geometry" ? Math.max(0, Math.round(e.content.heightPx)) : Math.max(1, Math.round(t.committedHeightPx ?? t.computedHeightPx ?? e.estimatedHeightPx));
  return {
    rowId: e.rowId,
    revision: t.revision,
    pairIndex: e.pairIndex,
    bubbleIds: e.bubbleIds,
    requiredBubbleIds: e.requiredBubbleIds,
    estimatedHeightPx: n,
    gapAfterPx: e.gapAfterPx,
    humanBubbleConnections: e.humanBubbleConnections,
    identity: {
      stableIdentity: e.rowId,
      rowKey: e.rowId,
      collapseStableKey: e.collapseStableKey,
      bubbleIds: e.bubbleIds,
      anchorable: e.content.kind !== "transcript" || e.content.row.kind !== "timeBoundary"
    },
    stickyEligible: e.stickyEligible,
    content: e.content
  };
}
function jz0(t, e) {
  return t?.gapAfterPx !== e.gapAfterPx || t?.humanBubbleConnections?.above !== e.humanBubbleConnections?.above || t?.humanBubbleConnections?.below !== e.humanBubbleConnections?.below;
}
function $z0(t, e) {
  const n = t?.content.kind === "transcript" ? t.content.row : void 0,
    i = e.content.kind === "transcript" ? e.content.row : void 0;
  return n?.kind !== "activityGroup" || i?.kind !== "activityGroup" ? !1 : !Hz0(n, i);
}
function Hz0(t, e) {
  if (t.isActiveTail !== e.isActiveTail) return !1;
  const n = t.summaryItems ?? t.items,
    i = e.summaryItems ?? e.items;
  return n.length !== i.length ? !1 : n.every((r, s) => Wz0(r, i[s]));
}
function Wz0(t, e) {
  return e === void 0 || t.id !== e.id || t.isStreaming !== e.isStreaming ? !1 : t.kind === "toolPlaceholder" && e.kind === "toolPlaceholder" ? t.reason === e.reason && t.label === e.label && t.shouldRenderStandalone === e.shouldRenderStandalone && t.summaryToolCase === e.summaryToolCase && t.summaryPath === e.summaryPath && t.summaryMcpProviderIdentifier === e.summaryMcpProviderIdentifier && t.summaryMcpToolName === e.summaryMcpToolName && t.summaryMcpName === e.summaryMcpName && t.summaryEditLinesAdded === e.summaryEditLinesAdded && t.summaryEditLinesRemoved === e.summaryEditLinesRemoved && t.summaryEditIsNewFile === e.summaryEditIsNewFile : t.kind === "activity" && e.kind === "activity" ? Gz0(t.step, e.step) : !1;
}
function Gz0(t, e) {
  return t.type === "tool-call" ? e.type === "tool-call" && t.callId === e.callId && t.status === e.status : e.type === "thinking" && t.status === e.status && t.thinkingDurationMs === e.thinkingDurationMs;
}
function qz0(t, e) {
  const n = Hzg(e);
  return n !== void 0 && Hzg(t) !== n;
}
function Hzg(t) {
  const e = t?.content.kind === "transcript" ? t.content.row : void 0;
  if (!(e?.kind !== "turnActions" && e?.kind !== "endOfTurnSummary")) return e.isPending === !0;
}
function zz0(t, e) {
  return Wzg(t) !== Wzg(e);
}
function Wzg(t) {
  const e = t?.content.kind === "transcript" ? t.content.row : void 0,
    n = e?.kind === "tailStatus" ? e.status : e?.kind === "turnActions" ? e.tailStatus : void 0;
  return n?.activatesWorkGroup?.rowId ?? n?.activatesActivityGroup?.rowId;
}
function Vz0(t) {
  switch (t.content.kind) {
    case "transcript":
      return t.content.row.kind;
    case "host-rendered":
    case "host-card":
    case "fixed-geometry":
      return "hostRow";
    default:
      {
        const e = t.content;
        throw new Error(`Unhandled plane row content: ${e}`);
      }
  }
}
var Gzg = L({
  "composerReactPlaneRows.js"() {
    "use strict";

    E();
  }
});
function Kz0(t) {
  if (t.content.kind !== "transcript") return rCs();
  const e = K_i(t.content.row);
  switch (e.kind) {
    case "settled-measured":
      return rCs();
    case "monotonic-streaming":
      return N8g();
    default:
      {
        const n = e;
        throw new TypeError(`unhandled row geometry contract: ${JSON.stringify(n)}`);
      }
  }
}
function Yz0(t) {
  return t.map(e => {
    const n = Vz0(e);
    if (e.content.kind === "fixed-geometry") return {
      rowId: Jle(e.rowId),
      kind: n,
      revision: JLi(e.revision),
      parts: [{
        kind: "chrome",
        partId: ZLi(`${e.rowId}#fixed`),
        heightPx: Wie(e.content.heightPx)
      }],
      presentation: "content",
      identity: e.identity,
      gapAfterPx: e.gapAfterPx === void 0 ? void 0 : Wie(e.gapAfterPx)
    };
    const i = Math.max(1, Math.round(e.estimatedHeightPx));
    return {
      rowId: Jle(e.rowId),
      kind: n,
      revision: JLi(e.revision),
      parts: [{
        kind: "measured",
        partId: ZLi(`${e.rowId}#body`),
        estimatePx: Yws(i),
        committedPx: Wie(i),
        policy: Kz0(e)
      }],
      presentation: "content",
      identity: e.identity,
      gapAfterPx: e.gapAfterPx === void 0 ? void 0 : Wie(e.gapAfterPx)
    };
  });
}
var Xz0 = L({
  "composerReactRowGeometry.js"() {
    "use strict";

    E(), eOi(), Rt(), Gzg();
  }
});
function L8l() {
  let t = 0;
  const e = new Map(),
    n = new Set(),
    i = new Map();
  return {
    begin: r => {
      const s = (e.get(r) ?? 0) + 1;
      return e.set(r, s), n.add(r), {
        rowId: r,
        requestVersion: s,
        lifecycleGeneration: t
      };
    },
    isCurrent: r => r.lifecycleGeneration === t && e.get(r.rowId) === r.requestVersion,
    isInFlight: r => n.has(r) || (i.get(r) ?? 0) > 0,
    end: r => {
      r.lifecycleGeneration === t && e.get(r.rowId) === r.requestVersion && n.delete(r.rowId);
    },
    retainLoad: r => (i.set(r, (i.get(r) ?? 0) + 1), {
      rowId: r,
      lifecycleGeneration: t
    }),
    releaseLoad: r => {
      if (r.lifecycleGeneration !== t) return;
      const s = (i.get(r.rowId) ?? 0) - 1;
      s <= 0 ? i.delete(r.rowId) : i.set(r.rowId, s);
    },
    invalidate: () => {
      t += 1, e.clear(), n.clear(), i.clear();
    }
  };
}
function O8l(t) {
  const e = t.lifecycle.begin(t.rowId),
    n = () => t.lifecycle.isCurrent(e),
    i = () => {
      n() && t.lifecycle.end(e);
    },
    r = () => {
      n() && (t.setLoading(!1), t.beforeCommit(), t.commit(), i());
    },
    s = () => {
      n() && (t.setLoading(!1), i());
    },
    o = t.commitOnLoadFailure === !1 ? s : r;
  if (!t.open || t.sourceIds.length === 0) {
    r();
    return;
  }
  t.setLoading(!0);
  let a;
  try {
    a = t.load(t.sourceIds);
  } catch {
    o();
    return;
  }
  const l = t.lifecycle.retainLoad(t.rowId),
    c = () => t.lifecycle.releaseLoad(l);
  a.then(() => {
    c(), r();
  }, () => {
    c(), o();
  });
}
var qzg = L({
  "composerReactActivityGroupLifecycle.js"() {
    "use strict";

    E();
  }
});
function mLn(t) {
  const e = t.lastIndexOf(".");
  return e === -1 ? "" : t.substring(e).toLowerCase();
}
function F8l(t) {
  return Kzg.includes(mLn(t));
}
function XTs(t) {
  return Yzg.includes(mLn(t));
}
function a6i(t) {
  return Xzg.includes(mLn(t));
}
function Qz0(t) {
  return F8l(t) || XTs(t) || a6i(t);
}
function l6i(t) {
  return t.startsWith("/") && !t.startsWith("//");
}
function zzg(t) {
  return t.startsWith(fLn) ? t.substring(fLn.length) : t;
}
function Vzg(t) {
  const e = typeof t == "string" ? parseInt(t, 10) : typeof t == "bigint" ? Number(t) : t;
  return isNaN(e) ? "Unknown size" : e < 1024 ? `${e} B` : e < 1024 * 1024 ? `${(e / 1024).toFixed(2)} KB` : `${(e / (1024 * 1024)).toFixed(2)} MB`;
}
function Zz0(t) {
  const e = typeof t == "string" ? parseInt(t, 10) : typeof t == "bigint" ? Number(t) : t;
  return isNaN(e) ? "Invalid date" : new Date(e).toLocaleString();
}
function Jz0(t) {
  return XTs(t) ? "\u{1F5BC}\uFE0F" : a6i(t) ? "\u{1F3AC}" : F8l(t) ? "\u{1F4C4}" : "\u{1F4C1}";
}
var Kzg,
  Yzg,
  Xzg,
  fLn,
  c6i,
  vut = L({
    "artifactUtils.js"() {
      "use strict";

      E(), Kzg = [".txt", ".md", ".json", ".js", ".ts", ".tsx", ".jsx", ".py", ".java", ".cpp", ".c", ".h", ".hpp", ".cs", ".go", ".rs", ".rb", ".php", ".swift", ".kt", ".scala", ".sh", ".bash", ".zsh", ".yaml", ".yml", ".xml", ".html", ".css", ".scss", ".sql", ".log", ".csv"], Yzg = [".jpg", ".jpeg", ".png", ".gif", ".bmp", ".webp", ".svg", ".ico"], Xzg = [".mp4", ".mov", ".avi", ".webm", ".mkv", ".flv", ".wmv", ".m4v", ".3gp", ".ogv"], fLn = "/opt/cursor/artifacts/", c6i = "data-media-card";
    }
  });
import { useEffect as eV0, useState as tV0 } from "./react-runtime/react/esm-index-production.js";
function QTs(t) {
  const [e, n] = tV0(() => t.value);
  return eV0(() => {
    n(() => t.value);
    const i = t.onChange(r => {
      n(() => r);
    });
    return () => {
      i.dispose();
    };
  }, [t]), e;
}
var B8l = L({
  "useReactive.react.js"() {
    "use strict";

    E();
  }
});
import { useCallback as Qzg, useEffect as nV0, useRef as Zzg, useState as Jzg } from "./react-runtime/react/esm-index-production.js";
function eVg(t) {
  const e = Ts.from(t);
  return gVt(e) || lrl(e);
}
function u6i(t, e, n) {
  const [i, r] = Jzg("loading"),
    s = Qzg(h => {
      r(p => p === "success" && h === "loading" ? p : h);
    }, []),
    [o, a] = Jzg(void 0),
    l = QTs(e),
    c = Zzg(n);
  c.current = n;
  const u = Zzg(() => {});
  nV0(() => {
    if (t === void 0) return;
    const h = t;
    a(void 0), s("loading");
    const p = new AbortController();
    let f = 0,
      g = U8l,
      _ = !1,
      b = 0,
      y,
      S;
    function k() {
      S?.dispose(), S = void 0;
    }
    p.signal.addEventListener("abort", k);
    function w(O) {
      a(O), c.current?.(O);
    }
    function T() {
      y !== void 0 && (Ut.clearTimeout(y), y = void 0);
    }
    function I() {
      f++, T();
      const O = b;
      y = Ut.setTimeout(() => {
        y = void 0, !p.signal.aborted && O === b && A();
      }, g), g = Math.min(g * 1.5, nVg);
    }
    async function A() {
      const O = ++b;
      try {
        const U = await l(h);
        if (p.signal.aborted || O !== b) return;
        if (_ = !1, k(), w(U.url), s("success"), S = U.onDidChange(w), p.signal.aborted) {
          k();
          return;
        }
      } catch (U) {
        if (p.signal.aborted || O !== b) return;
        if (eVg(U) && f < tVg) {
          _ = !0, s("pending");
          const j = Jqe(U);
          j !== void 0 && (g = Math.max(g, j)), I();
        } else _ = eVg(U), s("error");
      }
    }
    function P() {
      p.signal.aborted || (b++, T(), k(), f = 0, g = U8l, A());
    }
    u.current = P;
    const M = () => {
        _ && P();
      },
      N = () => {
        Ut.document.visibilityState === "visible" && M();
      };
    return Ut.addEventListener("online", M), Ut.document.addEventListener("visibilitychange", N), A(), () => {
      T(), p.signal.removeEventListener("abort", k), k(), p.abort(), Ut.removeEventListener("online", M), Ut.document.removeEventListener("visibilitychange", N);
    };
  }, [t, l, s]);
  const d = Qzg(() => {
    u.current();
  }, []);
  return {
    state: i,
    resolvedUrl: o,
    retry: d
  };
}
var tVg,
  U8l,
  nVg,
  d6i = L({
    "useResolveArtifactUrl.react.js"() {
      "use strict";

      E(), Gd(), Ns(), pf(), B8l(), tVg = 10, U8l = 2e3, nVg = 3e4;
    }
  });
import { createContext as iV0, useCallback as j8l, useContext as rV0, useEffect as sV0, useRef as oV0, useState as iVg } from "./react-runtime/react/esm-index-production.js";
import { jsx as _De, jsxs as rVg } from "./react-runtime/react/esm-jsx-runtime-production.js";
function aV0({
  src: t,
  alt: e = "",
  resolveUrlReactive: n,
  onView: i
}) {
  const [r, s] = iVg(!1),
    o = oV0(null),
    [a, l] = iVg(!0),
    c = rV0($8l),
    u = j8l(g => {
      o.current = g, g !== null && l(g.closest("a") !== null);
    }, []),
    {
      state: d,
      resolvedUrl: h
    } = u6i(t, n, g => {
      s(!1), c?.register({
        artifactPath: t,
        resolvedUrl: g,
        alt: e
      });
    });
  sV0(() => () => {
    c?.unregister(t);
  }, [t, c]);
  const p = j8l(() => {
      if (!i || !h) return;
      const g = c?.getAll() ?? [],
        _ = new Map(g.map(k => [k.artifactPath, k])),
        y = o.current?.closest(".markdown-root");
      if (y) {
        const k = y.querySelectorAll(".artifact-image-container[data-artifact-path]"),
          w = [];
        for (const I of k) {
          const A = I.getAttribute("data-artifact-path");
          if (A) {
            const P = _.get(A);
            P && w.push(P);
          }
        }
        const T = w.findIndex(I => I.artifactPath === t);
        i(w, T >= 0 ? T : 0);
        return;
      }
      const S = _.get(t) ?? {
        artifactPath: t,
        resolvedUrl: h,
        alt: e
      };
      i([S], 0);
    }, [i, c, t, h, e]),
    f = j8l(() => s(!0), []);
  if (d === "success" && h && !r) {
    const g = p8l({
      alt: e,
      src: t
    });
    return a ? _De("div", {
      className: "artifact-image-container",
      "data-artifact-path": t,
      onClick: p,
      ref: u,
      children: _De("img", {
        alt: g,
        onError: f,
        src: h
      })
    }) : _De("button", {
      "aria-label": g,
      className: "artifact-image-container",
      "data-artifact-path": t,
      onClick: p,
      ref: u,
      style: sVg,
      type: "button",
      children: _De("img", {
        alt: "",
        onError: f,
        src: h
      })
    });
  }
  return d === "loading" || d === "pending" ? _De("div", {
    className: "artifact-image-container",
    ref: u,
    children: rVg("div", {
      className: "artifact-image-placeholder",
      children: [_De("svg", {
        fill: "none",
        height: "24",
        stroke: "currentColor",
        strokeWidth: "2",
        viewBox: "0 0 24 24",
        width: "24",
        children: _De("circle", {
          cx: "12",
          cy: "12",
          opacity: "0.3",
          r: "10"
        })
      }), d === "pending" ? _De("span", {
        className: "artifact-image-status",
        children: "Waiting for upload..."
      }) : null]
    })
  }) : _De("div", {
    className: "artifact-image-container",
    ref: u,
    children: rVg("div", {
      className: "artifact-image-placeholder artifact-image-error",
      children: [_De("svg", {
        fill: "none",
        height: "24",
        stroke: "currentColor",
        viewBox: "0 0 24 24",
        width: "24",
        children: _De("path", {
          d: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          strokeWidth: "2"
        })
      }), _De("span", {
        className: "artifact-image-status",
        children: "Failed to load artifact"
      })]
    })
  });
}
var $8l,
  sVg,
  lV0 = L({
    "ArtifactImage.react.js"() {
      "use strict";

      E(), GTs(), d6i(), $8l = iV0(null), sVg = {
        appearance: "none",
        color: "inherit",
        display: "block",
        font: "inherit",
        padding: 0
      };
    }
  });
import { useCallback as cV0, useEffect as uV0, useMemo as H8l, useState as dV0 } from "./react-runtime/react/esm-index-production.js";
import { jsx as oVg } from "./react-runtime/react/esm-jsx-runtime-production.js";
function aVg({
  path: t,
  start: e,
  end: n,
  alt: i,
  fetchBytesReactive: r,
  resolveUrlReactive: s,
  getBytesReactive: o,
  copyToClipboard: a,
  downloadArtifact: l
}) {
  const c = t !== void 0 && l6i(t),
    u = QTs(r),
    d = QTs(o),
    [h, p] = dV0(null),
    {
      state: f,
      resolvedUrl: g
    } = u6i(c ? t : void 0, s),
    _ = H8l(() => !c || f !== "success" || !t ? null : `${t}::${g ?? ""}`, [c, f, t, g]),
    b = H8l(() => {
      if (!t) return null;
      const O = d(t);
      return O ? new TextDecoder().decode(O.content) : null;
    }, [t, d]);
  uV0(() => {
    if (!t || !_ || b !== null) return;
    const O = new AbortController();
    return (async () => {
      try {
        const j = await u(t, O.signal);
        if (O.signal.aborted) return;
        if (!j) {
          p({
            requestKey: _,
            errorMessage: "Failed to load artifact",
            textContent: null
          });
          return;
        }
        p({
          requestKey: _,
          errorMessage: null,
          textContent: new TextDecoder().decode(j.content)
        });
      } catch (j) {
        if (O.signal.aborted) return;
        p({
          requestKey: _,
          errorMessage: j instanceof Error ? j.message : "Failed to load artifact",
          textContent: null
        });
      }
    })(), () => {
      O.abort();
    };
  }, [_, t, b, u]);
  const y = _ !== null && h?.requestKey === _ ? h : null,
    S = b ?? y?.textContent ?? null,
    k = y?.errorMessage ?? null,
    w = _ !== null && b === null && y === null,
    T = H8l(() => t && zzg(t).split("/").pop() || "download", [t]),
    I = cV0(O => {
      if (O.stopPropagation(), t !== void 0 && l !== void 0) {
        l(t);
        return;
      }
      if (!g) return;
      const U = document.createElement("a");
      U.href = g, U.download = T, U.click();
    }, [l, t, g, T]);
  if (!c) return null;
  const A = f === "pending" ? "pending_upload" : f === "error" || k !== null ? "error" : S === null && (f === "loading" || w) ? "loading" : "resolved",
    P = A === "resolved" && g !== void 0,
    M = Wlf(e),
    N = Wlf(n);
  return oVg("div", {
    [c6i]: "text",
    "data-artifact-end": N,
    "data-artifact-path": t,
    "data-artifact-start": M,
    style: {
      display: "contents"
    },
    children: oVg(LOk, {
      canDownload: P,
      chunk: {
        path: t,
        startLine: M,
        endLine: N,
        alt: i
      },
      hostErrorMessage: k,
      loadState: A,
      onCopyText: a,
      onDownloadClick: P ? I : void 0,
      textContent: S
    })
  });
}
var hV0 = L({
  "ArtifactTextReference.react.js"() {
    "use strict";

    E(), lp(), vut(), B8l(), d6i();
  }
});
import { useCallback as h6i, useEffect as W8l, useRef as ZTs, useState as p6i } from "./react-runtime/react/esm-index-production.js";
import { jsx as V$, jsxs as pV0 } from "./react-runtime/react/esm-jsx-runtime-production.js";
function lVg(t) {
  return t.minutes * 60 + t.seconds;
}
function mV0(t) {
  const e = Math.floor(t / 60),
    n = Math.floor(t % 60);
  return `${e}:${n.toString().padStart(2, "0")}`;
}
function fV0(t) {
  return (t.split("/").pop() ?? t).replace(/\.[^.]+$/, "").replace(/[-_]/g, " ").replace(/\b\w/g, i => i.toUpperCase());
}
function gV0({
  src: t,
  resolveUrlReactive: e,
  annotation: n,
  artifactPath: i,
  localPath: r,
  onPlay: s
}) {
  const [o, a] = p6i(!1),
    [l, c] = p6i(!1),
    [u, d] = p6i(0),
    h = ZTs(null),
    p = ZTs(0),
    f = ZTs(!1),
    [g, _] = p6i(0),
    b = ZTs(void 0),
    [y, S] = p6i(t);
  y !== t && (S(t), a(!1), c(!1)), W8l(() => {
    p.current = 0;
  }, [t]);
  const {
    state: k,
    resolvedUrl: w,
    retry: T
  } = u6i(t, e, () => {
    a(!1), f.current && (f.current = !1, b.current = void 0, c(!1), _(ie => ie + 1));
  });
  W8l(() => {
    if (!o || k !== "success") return;
    const ie = () => {
        p.current = 0, f.current = !0, T();
      },
      re = () => {
        Ut.document.visibilityState === "visible" && ie();
      };
    return Ut.addEventListener("online", ie), Ut.document.addEventListener("visibilitychange", re), () => {
      Ut.removeEventListener("online", ie), Ut.document.removeEventListener("visibilitychange", re);
    };
  }, [o, T, k]);
  const I = n?.thumbnailTimestamp ? lVg(n.thumbnailTimestamp) : 0,
    A = (n?.labeledChapters ?? []).filter(ie => !ie.shouldHide).map(ie => ({
      title: ie.label,
      startTime: lVg(ie.startTime)
    })),
    P = A.length > 0 && A[0].title ? A[0].title : fV0(t),
    M = [u > 0 ? mV0(u) : "", A.length > 0 ? `${A.length} Step${A.length !== 1 ? "s" : ""}` : ""].filter(Boolean).join(" \xB7 "),
    N = h6i((ie, re) => {
      if (ie.readyState < HTMLMediaElement.HAVE_METADATA) return;
      Number.isFinite(ie.duration) && d(ie.duration);
      const se = Math.abs(ie.currentTime - re) < .05;
      if (se && b.current === re) {
        c(!0);
        return;
      }
      if (se && !ie.seeking && ie.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        b.current = re, c(!0);
        return;
      }
      b.current !== re && c(!1), se || (ie.currentTime = re);
    }, []);
  W8l(() => {
    const ie = h.current;
    if (!ie || k !== "success") return;
    const re = () => {
        N(ie, I);
      },
      se = () => {
        N(ie, I);
      },
      oe = () => {
        b.current = I, c(!0);
      };
    return ie.addEventListener("loadedmetadata", re), ie.addEventListener("loadeddata", se), ie.addEventListener("seeked", oe), N(ie, I), () => {
      ie.removeEventListener("loadedmetadata", re), ie.removeEventListener("loadeddata", se), ie.removeEventListener("seeked", oe);
    };
  }, [k, I, N, g]);
  const O = h6i(() => {
      b.current = I, c(!0);
    }, [I]),
    U = h6i(() => {
      const ie = h.current;
      !ie || k !== "success" || N(ie, I);
    }, [k, I, N]),
    j = QTs(e),
    $ = h6i(() => {
      !w || !s || (async () => {
        let ie = w;
        try {
          ie = (await j(t)).url;
        } catch {
          ie = w;
        }
        s(ie, A, t, r);
      })();
    }, [w, j, s, A, t, r]),
    H = h6i(() => {
      if (p.current >= 3) {
        a(!0);
        return;
      }
      p.current++, f.current = !0, T();
    }, [T]),
    W = WOk(),
    z = GOk(),
    K = qOk({
      style: {
        opacity: l ? 1 : 0
      }
    }),
    G = zOk(),
    Y = VOk(),
    Q = KOk(),
    X = YOk(),
    ee = XOk(),
    te = QOk();
  if (o) return V$("div", {
    className: W.className,
    style: W.style,
    children: V$(Yss, {
      thumbnail: V$("div", {
        className: z.className,
        style: z.style,
        children: V$("div", {
          className: G.className,
          style: G.style
        })
      }),
      title: `Failed to load video: ${t}`,
      wrapTitle: !0
    })
  });
  if (k === "success" && w) {
    const ie = {
      ...G.style,
      display: l ? "none" : void 0
    };
    return V$("div", {
      className: W.className,
      "data-artifact-path": i,
      "data-local-path": r,
      [c6i]: "video",
      style: W.style,
      children: V$(Yss, {
        ariaLabel: `Play ${P}`,
        onPlay: s ? $ : void 0,
        subtitle: M || void 0,
        thumbnail: pV0("div", {
          className: z.className,
          style: z.style,
          children: [V$("video", {
            className: K.className,
            muted: !0,
            onError: H,
            onLoadedMetadata: U,
            onSeeked: O,
            preload: "metadata",
            ref: h,
            src: w,
            style: K.style
          }, g), V$("div", {
            "aria-hidden": l || void 0,
            className: G.className,
            hidden: l,
            style: ie
          }), V$("div", {
            className: Y.className,
            style: Y.style,
            children: V$("svg", {
              "aria-hidden": "true",
              className: Q.className,
              fill: "currentColor",
              style: Q.style,
              viewBox: "0 0 24 24",
              children: V$("path", {
                d: "M8 5v14l11-7z"
              })
            })
          })]
        }),
        title: P
      })
    });
  }
  return k === "loading" || k === "pending" ? V$("div", {
    className: W.className,
    style: W.style,
    children: V$(Yss, {
      loading: !0,
      playControl: V$("div", {
        className: te.className,
        style: te.style
      }),
      subtitle: V$("div", {
        className: ee.className,
        style: ee.style
      }),
      thumbnail: V$("div", {
        className: z.className,
        style: z.style,
        children: V$("div", {
          className: G.className,
          style: G.style
        })
      }),
      title: V$("div", {
        className: X.className,
        style: X.style
      })
    })
  }) : V$("div", {
    className: W.className,
    style: W.style,
    children: V$(Yss, {
      thumbnail: V$("div", {
        className: z.className,
        style: z.style,
        children: V$("div", {
          className: G.className,
          style: G.style
        })
      }),
      title: k === "error" || o ? `Failed to load video: ${t}` : `Loading...: ${t}`,
      wrapTitle: !0
    })
  });
}
var vV0 = L({
  "ArtifactVideo.react.js"() {
    "use strict";

    E(), lp(), Ns(), vut(), B8l(), d6i();
  }
});
import { createContext as _V0, useContext as JTs, useEffect as bV0, useMemo as cVg, useRef as yV0, useState as SV0 } from "./react-runtime/react/esm-index-production.js";
import { jsx as Qie } from "./react-runtime/react/esm-jsx-runtime-production.js";
function kV0(t) {
  try {
    const e = new URL(t).protocol.toLowerCase();
    return e === "http:" || e === "https:";
  } catch {
    return !1;
  }
}
function uVg(t) {
  const {
    src: e,
    enableLocalImageRouting: n,
    hasLocalImageResolver: i
  } = t;
  return n === !0 && i && h8l(e) && !e.startsWith(fLn) ? "local" : l6i(e) ? "artifact" : n === !0 && kV0(e) ? "remote" : "plain";
}
function wV0({
  alt: t,
  copyToClipboard: e,
  downloadArtifact: n,
  enableLocalImageRouting: i,
  fetchBytesReactive: r,
  getBytesReactive: s,
  onView: o,
  resolveUrlReactive: a,
  src: l
}) {
  const c = JTs(uLn);
  if (l === void 0) return Qie("img", {
    alt: t,
    src: l
  });
  switch (uVg({
    src: l,
    enableLocalImageRouting: i,
    hasLocalImageResolver: c !== null
  })) {
    case "local":
      return Qie(f8l, {
        alt: t,
        src: l
      });
    case "artifact":
      return mLn(l) !== "" && !XTs(l) ? Qie(aVg, {
        alt: t,
        copyToClipboard: e,
        downloadArtifact: n,
        fetchBytesReactive: r,
        getBytesReactive: s,
        path: l,
        resolveUrlReactive: a
      }) : Qie(aV0, {
        alt: t,
        onView: o,
        resolveUrlReactive: a,
        src: l
      });
    case "remote":
      return Qie(f8l, {
        alt: t,
        src: l,
        style: {
          maxHeight: "none"
        }
      });
    case "plain":
      return Qie("img", {
        alt: t,
        src: l
      });
  }
}
function CV0(t, e) {
  const [n, i] = SV0(),
    r = e !== void 0 && Nrl(t);
  return bV0(() => {
    if (e === void 0 || !r) return;
    let s = !1;
    const o = async () => {
      let l;
      try {
        l = await e(t);
      } catch {
        l = !1;
      }
      s || i({
        url: t,
        status: l === void 0 ? "unknown" : l ? "online" : "offline"
      });
    };
    o();
    const a = setInterval(() => void o(), gVg);
    return () => {
      s = !0, clearInterval(a);
    };
  }, [e, t, r]), r && n?.url === t ? n.status : "unknown";
}
function dVg(t, e, n) {
  return {
    artifactPath: l6i(t) ? t : "",
    resolvedUrl: e,
    alt: n
  };
}
function TV0({
  alt: t,
  onView: e,
  resolveUrlReactive: n,
  src: i
}) {
  const {
    resolvedUrl: r
  } = u6i(i, n);
  return r === void 0 ? null : Qie("img", {
    alt: t,
    "data-no-image-expand": "",
    onClick: e === void 0 ? void 0 : () => {
      e([dVg(i, r, t)], 0);
    },
    src: r,
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      cursor: e === void 0 ? void 0 : "zoom-in"
    }
  });
}
function EV0({
  description: t,
  enableLocalImageRouting: e,
  image: n,
  onView: i,
  openPreview: r,
  probePreviewUrl: s,
  resolveUrlReactive: o,
  startPreview: a,
  title: l,
  url: c
}) {
  const u = CV0(c, s),
    d = JTs(uLn),
    h = l ?? "";
  let p;
  if (n !== void 0) switch (uVg({
    src: n,
    enableLocalImageRouting: e,
    hasLocalImageResolver: d !== null
  })) {
    case "local":
    case "remote":
      p = Qie(f8l, {
        alt: h,
        "data-no-image-expand": "",
        onClick: i === void 0 ? void 0 : f => {
          f.preventDefault();
          const g = f.currentTarget.currentSrc || f.currentTarget.src;
          g !== "" && i([dVg(n, g, h)], 0);
        },
        src: n
      });
      break;
    case "artifact":
      p = Qie(TV0, {
        alt: h,
        onView: i,
        resolveUrlReactive: o,
        src: n
      });
      break;
    case "plain":
      break;
  }
  return Qie(aOk, {
    description: t,
    onOpen: r,
    onStart: a,
    status: u,
    thumbnail: p,
    title: l,
    url: c
  });
}
function IV0({
  enableLocalImageRouting: t,
  handlePlay: e,
  resolveUrlReactive: n,
  src: i
}) {
  const r = JTs(uLn),
    s = JTs(eEs),
    o = t && r && i?.startsWith("/") && !i.startsWith(fLn) ? hVg.get(mLn(i)) : void 0,
    a = cVg(() => !i || !r || !o ? void 0 : {
      value: async () => ({
        url: await fVg.resolve(i, o, r),
        onDidChange: sn.None
      }),
      onChange: () => ({
        dispose() {}
      })
    }, [o, r, i]),
    l = a ?? n;
  return i && l6i(i) ? Qie(gV0, {
    annotation: s?.get(i),
    artifactPath: a === void 0 ? i : void 0,
    localPath: a === void 0 ? void 0 : i,
    onPlay: e,
    resolveUrlReactive: l,
    src: i
  }) : Qie("video", {
    src: i
  });
}
function G8l({
  resolveUrlReactive: t,
  fetchBytesReactive: e,
  getBytesReactive: n,
  onView: i,
  onPlay: r,
  enableLocalImageRouting: s,
  copyToClipboard: o,
  downloadArtifact: a,
  openPreview: l,
  probePreviewUrl: c,
  startPreview: u
}) {
  return {
    img: d => Qie(wV0, {
      alt: d.alt,
      copyToClipboard: o,
      downloadArtifact: a,
      enableLocalImageRouting: s,
      fetchBytesReactive: e,
      getBytesReactive: n,
      onView: i,
      resolveUrlReactive: t,
      src: d.src
    }),
    video: d => {
      const h = d.src;
      return Qie(IV0, {
        enableLocalImageRouting: s,
        handlePlay: r,
        resolveUrlReactive: t,
        src: h
      });
    },
    preview: d => {
      const h = d.url;
      return typeof h != "string" ? null : Qie(EV0, {
        description: typeof d.description == "string" ? d.description : void 0,
        enableLocalImageRouting: s,
        image: typeof d.image == "string" ? d.image : void 0,
        onView: i,
        openPreview: l,
        probePreviewUrl: c,
        resolveUrlReactive: t,
        startPreview: u,
        title: typeof d.title == "string" ? d.title : void 0,
        url: h
      });
    },
    textreference: d => {
      const h = d.path,
        p = d.start,
        f = d.end,
        g = d.alt;
      return Qie(aVg, {
        alt: typeof g == "string" ? g : void 0,
        copyToClipboard: o,
        downloadArtifact: a,
        end: typeof f == "string" || typeof f == "number" ? f : void 0,
        fetchBytesReactive: e,
        getBytesReactive: n,
        path: typeof h == "string" ? h : void 0,
        resolveUrlReactive: t,
        start: typeof p == "string" || typeof p == "number" ? p : void 0
      });
    }
  };
}
function q8l({
  children: t
}) {
  const e = yV0(new Map()),
    n = cVg(() => ({
      register: i => {
        e.current.set(i.artifactPath, i);
      },
      unregister: i => {
        e.current.delete(i);
      },
      getAll: () => Array.from(e.current.values())
    }), []);
  return Qie($8l.Provider, {
    value: n,
    children: t
  });
}