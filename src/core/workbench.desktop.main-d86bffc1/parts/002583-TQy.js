function TQy(e, t, n) {
  const i = zaa((o, a, c) => {
      if (!e) return;
      o.preventDefault(), o.stopPropagation();
      const l = e;
      zZy({
        pathOrUri: a,
        isGlass: l.isGlass,
        agentReference: l.agentReference,
        commandService: l.commandService,
        instantiationService: l.instantiationService,
        openFile: c ?? (t ? () => jvp(a, t) : void 0),
        resolveClickedFile: l.resolveClickedFile,
        point: {
          x: o.clientX,
          y: o.clientY
        },
        targetWindow: l.targetWindow,
        openMenu: l.openMenu
      });
    }, [t, e]),
    r = zaa((o, a) => {
      if (e) {
        if (!a.trim().startsWith("#") && Web(a)) {
          i(o, a);
          return;
        }
        o.preventDefault(), o.stopPropagation(), e.openMenu({
          point: {
            x: o.clientX,
            y: o.clientY
          },
          ariaLabel: "Link actions",
          sections: bQy(a, {
            ...e,
            hostAgentId: e.agentReference?.header.id
          }, {
            open: n === void 0 ? void 0 : () => n(a, T_p),
            linkText: $Zy(o.target, e.targetWindow)
          })
        });
      }
    }, [i, n, e]),
    s = zaa((o, a) => e !== void 0 && yQy(o, a, e), [e]);
  return _Qy(() => e === void 0 ? void 0 : {
    onFileReferenceContextMenu: i,
    onUrlContextMenu: r,
    onLinkTargetContextMenu: s
  }, [i, s, r, e]);
}
U7n(), I();
var TVn = new WeakMap(),
  EQy = new WeakMap();
function IQy(e, t) {
  const n = TVn.get(e);
  if (n !== void 0 && n !== t) throw new RangeError("a Composer scroll element cannot register more than one navigation writer");
  return TVn.set(e, t), () => {
    TVn.get(e) === t && TVn.delete(e);
  };
}
function xQy(e, t) {
  const n = TVn.get(e);
  if (n === void 0) return !1;
  for (const i of EQy.get(e) ?? []) i(t);
  return n(t), !0;
}
Rit(), I(), Jt(), ro(), JZ(), we();
import { useLayoutEffect as TAt, useRef as gat, useState as Rnm } from "./react-runtime/react/esm-index-production.js";
I();
var Mnm = 2500;
I();
var AQy = 3,
  RQy = 30,
  MQy = {
    stableFrames: AQy,
    maxFrames: RQy
  };
function DQy(e, t, n = MQy) {
  const r = t.viewportKey === e.lastViewportKey ? e.stableFrames + 1 : 0,
    s = e.framesElapsed + 1,
    o = r >= n.stableFrames && t.viewportRowsResolved,
    a = !o && s < n.maxFrames;
  return {
    framesElapsed: s,
    stableFrames: r,
    settled: o,
    shouldContinue: a
  };
}
I(), mi();
function PQy(e) {
  if (e.headerStatus !== "ready" || e.restoreState?.kind === "anchor") return {
    kind: "settle"
  };
  if (e.rows.length === 0) return {
    kind: "immediate",
    reason: "empty-ready"
  };
  if (e.intent.kind !== "empty-state-handoff") return {
    kind: "settle"
  };
  const t = e.rows.flatMap(i => i.content.kind === "transcript" && !aBs(i.content.row) ? [{
    rowId: i.rowId,
    row: i.content.row
  }] : []);
  return (t.length === 1 ? t[0] : void 0)?.row.kind === "human" ? {
    kind: "immediate",
    reason: "empty-state-first-human"
  } : {
    kind: "settle"
  };
}
$zh();
var LQy = 2;
function NQy(e) {
  const t = e.scrollRestore.get() ?? UQy(e.rows, e.initialViewport);
  if (t === void 0) return {
    restoreState: t,
    initialViewport: e.initialViewport,
    restoreIntentIssued: !0,
    fellBackToTail: !1
  };
  const n = o$o({
    saved: t,
    rows: e.rows.map(i => ({
      rowId: oIe(i.rowId),
      identity: i.identity,
      heightPx: i.estimatedHeightPx,
      gapAfterPx: i.gapAfterPx ?? e.gapPx
    })),
    viewportHeightPx: e.initialViewport.viewportHeightPx
  });
  return t.kind === "anchor" && n.targetRowId === void 0 ? {
    restoreState: t,
    initialViewport: {
      ...n.viewport,
      mode: {
        kind: "pinned-bottom"
      }
    },
    restoreIntentIssued: !0,
    fellBackToTail: !0
  } : {
    restoreState: t,
    initialViewport: n.viewport,
    restoreIntentIssued: !0,
    fellBackToTail: !1
  };
}
function OQy(e) {
  const [t] = Rnm(() => PQy({
      headerStatus: e.headerStatus,
      rows: e.rows,
      restoreState: e.session.restoreState,
      intent: e.initialRevealIntent
    })),
    [n, i] = Rnm(t.kind === "immediate"),
    r = gat(t.kind === "immediate" && t.reason === "empty-ready"),
    s = gat(e.session.restoreIntentIssued),
    o = gat(e.session.fellBackToTail),
    a = gat(void 0),
    c = gat(!1),
    l = gat(void 0),
    u = gat(void 0),
    h = gat(!1),
    p = () => {
      if (h.current) return;
      h.current = !0;
      const f = e.source.composerId;
      s2e({
        id: "remeasure",
        stage: "begin",
        composerId: f
      }), s2e({
        id: "reveal_settle",
        stage: "begin",
        composerId: f
      });
    },
    g = () => {
      const f = e.source.composerId;
      h.current && s2e({
        id: "remeasure",
        stage: "end",
        composerId: f
      }), s2e({
        id: "reveal_settle",
        stage: h.current ? "end" : "instant",
        composerId: f
      });
    };
  return TAt(() => {
    const f = e.session.restoreState?.kind === "anchor" ? Nhr({
      anchor: e.session.restoreState.anchor,
      rows: Lnm(e.rows)
    }) : void 0;
    a.current = {
      source: e.source,
      headerStatus: e.headerStatus,
      rows: e.rows,
      plane: e.plane,
      scrollElement: e.scrollElement,
      restoreState: e.session.restoreState,
      restoreTargetIndex: f,
      settleConfig: e.settleConfig
    };
  }), TAt(() => {
    const f = e.scrollElement,
      v = f === null ? rn : Ii(f);
    if (n || v === null || v === void 0) return;
    if (f === null) {
      const L = v.setTimeout(() => i(!0), Math.max(0, e.fallbackMs ?? Mnm));
      return () => v.clearTimeout(L);
    }
    let b = !1,
      y = !1;
    const w = new on();
    let E,
      x = FQy(a.current);
    const A = L => {
        b || y || (y = !0, w.clear(), E !== void 0 && (v.clearTimeout(E), E = void 0), r.current = L && !o.current, g(), i(!0));
      },
      M = () => {
        w.value = BF(D, void 0, v);
      },
      D = () => {
        if (w.clear(), b || y) return;
        const L = a.current;
        if (L === void 0 || L.source !== e.source || L.scrollElement !== f || !f.isConnected) return;
        if (L.headerStatus === "ready" && L.rows.length === 0 && L.restoreState?.kind !== "anchor") {
          A(!0);
          return;
        }
        p();
        const O = s.current || Kaa(L);
        O && (s.current = !0);
        const F = O && Dnm(L, o.current),
          H = EVn(L),
          B = DQy(x, {
            viewportKey: H,
            viewportRowsResolved: F
          }, L.settleConfig);
        if (B.shouldContinue) {
          x = {
            framesElapsed: B.framesElapsed,
            stableFrames: B.stableFrames,
            lastViewportKey: H
          }, M();
          return;
        }
        F && (e.onInitialVisibleContentReady?.(), c.current = !0, l.current = L.source.omitsStartAnchoredCloudStatus(), u.current = EVn(L)), A(F);
      };
    return E = v.setTimeout(() => A(!1), Math.max(0, e.fallbackMs ?? Mnm)), M(), () => {
      b = !0, w.dispose(), E !== void 0 && v.clearTimeout(E);
    };
  }, [n, e.fallbackMs, e.onInitialVisibleContentReady, e.scrollElement, e.source]), TAt(() => {
    const f = e.scrollElement;
    if (!n || f === null || r.current) return;
    const v = () => {
      o.current = !1, r.current = !0;
    };
    return f.addEventListener("scroll", v, {
      passive: !0
    }), () => {
      f.removeEventListener("scroll", v);
    };
  }, [n, e.scrollElement]), TAt(() => {
    if (!n) return;
    const f = a.current;
    if (f === void 0 || f.source !== e.source || f.scrollElement !== e.scrollElement) return;
    if (f.rows.length === 0) {
      f.headerStatus === "ready" && f.restoreState?.kind !== "anchor" && (r.current = !0, c.current || (c.current = !0, g(), e.onInitialVisibleContentReady?.()));
      return;
    }
    if (r.current) return;
    const v = l.current ?? f.source.omitsStartAnchoredCloudStatus();
    o.current && !v && Kaa(f) && (o.current = !1), (s.current || Kaa(f)) && (s.current = !0, Dnm(f, o.current) && (c.current || (e.onInitialVisibleContentReady?.(), c.current = !0, l.current = f.source.omitsStartAnchoredCloudStatus(), u.current = EVn(f)), r.current = !o.current, g()));
  }, [n, e.headerStatus, e.onInitialVisibleContentReady, e.plane.geometry.commitId, e.rows, e.scrollElement, e.source]), TAt(() => {
    if (e.onVisibleContentDisturbance === void 0 || !c.current) return;
    const f = a.current;
    if (f === void 0 || f.source !== e.source || f.scrollElement !== e.scrollElement) return;
    const v = EVn(f),
      b = u.current;
    u.current = v, b !== void 0 && b !== v && e.onVisibleContentDisturbance("hydration");
  }, [e.headerStatus, e.onVisibleContentDisturbance, e.plane.geometry.commitId, e.rows, e.scrollElement, e.source]), TAt(() => {
    const f = e.scrollElement,
      v = e.onVisibleContentDisturbance;
    if (f === null || v === void 0) return;
    const b = () => {
      c.current && v("scroll");
    };
    return f.addEventListener("wheel", b, {
      passive: !0
    }), f.addEventListener("touchmove", b, {
      passive: !0
    }), () => {
      f.removeEventListener("wheel", b), f.removeEventListener("touchmove", b);
    };
  }, [e.onVisibleContentDisturbance, e.scrollElement]), TAt(() => () => {
    if (!r.current) return;
    const f = a.current;
    if (f === void 0 || f.source !== e.source) return;
    const v = BQy(f);
    v !== void 0 && e.scrollRestore.set(v);
  }, [e.scrollRestore, e.source]), n;
}
function FQy(e) {
  return {
    framesElapsed: 0,
    stableFrames: 0,
    lastViewportKey: e === void 0 ? "" : EVn(e)
  };
}
function Kaa(e) {
  if (e.restoreState?.kind !== "anchor") return !0;
  const t = e.restoreTargetIndex,
    n = t === void 0 ? void 0 : e.rows[t];
  return n !== void 0 && e.plane.scrollTo({
    kind: "row",
    rowId: oIe(n.rowId),
    edgeOffsetPx: e.restoreState.anchor.viewportOffsetPx
  });
}
function Dnm(e, t) {
  const n = e.scrollElement;
  if (n === null) return !1;
  const i = e.plane.geometry,
    r = i.viewport.scrollTopPx,
    s = r + i.viewport.viewportHeightPx,
    o = new Map();
  for (const h of n.querySelectorAll("[data-find-row-key]")) {
    const p = h.dataset.findRowKey;
    p !== void 0 && o.set(p, h);
  }
  let a = 0;
  for (const h of e.plane.rows) {
    const p = e.rows[h.index];
    if (p?.rowId !== h.model.rowId) return !1;
    const g = h.topPx;
    if (!(g + h.heightPx <= r || g >= s) && (a += 1, !Yaa(e.source, p) || !Pnm(o.get(p.rowId), h.heightPx))) return !1;
  }
  if (a === 0) return !1;
  if (t || e.restoreState?.kind !== "anchor") return !0;
  const c = e.restoreTargetIndex,
    l = c === void 0 ? void 0 : e.rows[c],
    u = c === void 0 ? void 0 : i.rows[c];
  return l !== void 0 && u !== void 0 && Yaa(e.source, l) && Pnm(o.get(l.rowId), u.heightPx);
}
function Yaa(e, t) {
  return t.requiredBubbleIds.every(n => e.isBubbleReady(n));
}
function EVn(e) {
  const t = e.plane.geometry,
    n = t.viewport.scrollTopPx,
    i = n + t.viewport.viewportHeightPx;
  let r = "";
  for (const s of e.plane.rows) {
    const o = s.topPx;
    if (o + s.heightPx <= n || o >= i) continue;
    const c = e.rows[s.index],
      l = c !== void 0 && c.rowId === s.model.rowId && Yaa(e.source, c);
    r += `${s.model.rowId}:${Math.round(s.heightPx)}:${l ? 1 : 0};`;
  }
  return r;
}
function Pnm(e, t) {
  return e !== void 0 && Math.abs(Saa(e).getBoundingClientRect().height - t) <= LQy;
}
function BQy(e) {
  const t = e.plane.geometry,
    n = t.rows.map((r, s) => {
      const o = t.offsetOf(r.rowId);
      if (o === void 0) throw new RangeError(`missing committed offset for "${r.rowId}"`);
      return {
        index: s,
        start: o,
        end: o + r.heightPx
      };
    }),
    i = Math.max(0, t.totalSizePx - t.viewport.viewportHeightPx - t.viewport.scrollTopPx);
  return Wgp({
    isPinnedToBottom: t.viewport.mode.kind === "pinned-bottom",
    isAutoScrollDisabled: !1,
    isAtBottom: i <= a$o,
    measurements: n,
    rows: Lnm(e.rows),
    scrollOffset: t.viewport.scrollTopPx
  });
}
function UQy(e, t) {
  const n = t.mode;
  if (n.kind === "pinned-bottom") return {
    kind: "bottom"
  };
  if (n.kind === "free") return;
  const i = e.findIndex(o => o.rowId === n.rowId),
    r = i < 0 ? void 0 : e[i],
    s = String(n.rowId);
  return {
    kind: "anchor",
    anchor: {
      mode: "read",
      edge: "top",
      rowIndex: Math.max(0, i),
      stableIdentity: r?.identity.stableIdentity ?? s,
      rowKey: r?.identity.rowKey ?? s,
      bubbleId: r?.identity.bubbleIds[0],
      collapseStableKey: r?.identity.collapseStableKey ?? s,
      edgeOffset: t.scrollTopPx + n.edgeOffsetPx,
      viewportOffsetPx: n.edgeOffsetPx
    }
  };
}
function Lnm(e) {
  return e.map(t => t.identity);
}
I(), Jt(), Rit();
import { useCallback as $Qy, useEffect as Jkr, useRef as EAt, useState as Xaa } from "./react-runtime/react/esm-index-production.js";
I();
var ewr = 240,
  HQy = 2,
  WQy = .5,
  GQy = 32;
function twr(e) {
  return e.kind === "unloaded" || e.kind === "placeholder";
}
function Nnm(e) {
  return e < 0 ? -1 : e > 0 ? 1 : 0;
}
function jQy(e) {
  const t = Math.max(0, e.viewportHeight),
    n = e.viewportTop + t,
    i = Nnm(e.scrollDirection);
  if (i === 0) return {
    top: e.viewportTop - ewr,
    bottom: n + ewr
  };
  const r = ewr + t * HQy,
    s = ewr + t * WQy;
  return i < 0 ? {
    top: e.viewportTop - r,
    bottom: n + s
  } : {
    top: e.viewportTop - s,
    bottom: n + r
  };
}
function Onm(e, t, n) {
  return e.end >= t && e.start <= n;
}
function VQy(e) {
  return e.bubbles.some(twr);
}
function Fnm(e, t, n) {
  return e.end < t ? t - e.end : e.start > n ? e.start - n : 0;
}
function qQy(e, t) {
  return (n, i) => {
    const r = Fnm(n, e, t) - Fnm(i, e, t);
    return r === 0 ? n.index - i.index : r;
  };
}
function nwr(e, t, n) {
  for (const i of n) for (const r of i.bubbles) !twr(r) || t.has(r.bubbleId) || (t.add(r.bubbleId), e.push(r.bubbleId));
}
function zQy(e) {
  const t = Nnm(e.scrollDirection),
    n = Math.max(0, e.viewportHeight),
    i = e.viewportTop + n,
    r = jQy(e),
    s = [],
    o = [],
    a = [],
    c = [];
  for (const p of e.rows) if (VQy(p)) {
    if (Onm(p, e.viewportTop, i)) {
      s.push(p);
      continue;
    }
    if (Onm(p, r.top, r.bottom)) {
      if (t < 0) {
        (p.end < e.viewportTop ? o : a).push(p);
        continue;
      }
      if (t > 0) {
        (p.start > i ? o : a).push(p);
        continue;
      }
      c.push(p);
    }
  }
  const l = qQy(e.viewportTop, i);
  s.sort((p, g) => p.index - g.index), o.sort(l), a.sort(l), c.sort(l);
  const u = [],
    h = new Set();
  return nwr(u, h, s), nwr(u, h, o), nwr(u, h, a), nwr(u, h, c), u;
}
I();
var Bnm = 6,
  KQy = 8,
  Unm = 750;
function YQy(e) {
  const t = new Set(e.alwaysRetainedBubbleIds);
  e.viewportRange !== void 0 && $nm({
    ...e,
    retainedBubbleIds: t,
    firstIndex: e.viewportRange.firstIndex - Bnm,
    lastIndex: e.viewportRange.lastIndex + Bnm
  });
  for (const n of e.mountedRowIndexes) Hnm({
    ...e,
    retainedBubbleIds: t,
    rowIndex: n
  });
  return e.retainTail && $nm({
    ...e,
    retainedBubbleIds: t,
    firstIndex: e.rows.length - KQy,
    lastIndex: e.rows.length - 1
  }), t;
}
function XQy(e) {
  return e.loadedNonHumanBubbleIds.filter(t => !e.retainedBubbleIds.has(t));
}
function $nm(e) {
  const t = Math.max(0, e.firstIndex),
    n = Math.min(e.rows.length - 1, e.lastIndex);
  for (let i = t; i <= n; i++) Hnm({
    ...e,
    rowIndex: i
  });
}
function Hnm(e) {
  const t = e.rows[e.rowIndex];
  if (t !== void 0) for (const n of e.getRequiredBubbleIds(t)) e.retainedBubbleIds.add(n);
}
var Wnm = {
  loadChunkSize: GQy,
  evictionDelayMs: Unm,
  retryDelayMs: 250,
  maxAutomaticAttempts: 3
};
function ZQy(e) {
  return !e.followSuspended && e.isPinnedToBottom || sir({
    scrollTop: e.scrollTop,
    totalHeight: e.totalHeight,
    viewportHeight: e.viewportHeight
  });
}
function QQy(e) {
  return XQy({
    loadedNonHumanBubbleIds: e.source.getLoadedNonHumanBubbleIds(),
    retainedBubbleIds: e.retainedBubbleIds
  });
}
var JQy = 2;
function eJy(e) {
  const t = e.scrollEpsilonPx ?? JQy,
    i = e.memory !== void 0 && Math.abs(e.scrollTopPx - e.memory.scrollTopPx) <= t ? e.memory : void 0,
    r = i === void 0 ? e.candidateBubbleIds : e.candidateBubbleIds.filter(s => !i.evictedBubbleIds.has(s));
  return r.length === 0 ? {
    evictableBubbleIds: r,
    memory: i
  } : {
    evictableBubbleIds: r,
    memory: {
      scrollTopPx: i?.scrollTopPx ?? e.scrollTopPx,
      evictedBubbleIds: new Set([...(i?.evictedBubbleIds ?? []), ...r])
    }
  };
}
function Gnm(e, t) {
  return t === void 0 ? [] : e.find(n => n.rowId === t)?.requiredBubbleIds ?? [];
}
function tJy(e) {
  const t = e.config ?? Wnm,
    [n, i] = Xaa(0),
    [r, s] = Xaa(0),
    o = EAt(void 0),
    a = EAt(void 0),
    c = EAt(new Map()),
    l = EAt(new Set()),
    u = EAt(!1),
    [h, p] = Xaa(0),
    g = EAt(e.plane.geometry.viewport.scrollTopPx);
  Jkr(() => (u.current = !1, () => {
    u.current = !0, o.current = void 0, a.current !== void 0 && (clearTimeout(a.current), a.current = void 0), l.current.clear(), c.current.clear();
  }), [e.source]);
  const f = $Qy(v => {
    let b = !1;
    for (const y of e.source.getRowRequiredBubbleIds(v)) c.current.delete(y) && (b = !0), l.current.has(y) || (l.current.add(y), b = !0);
    b && p(y => y + 1);
  }, [e.source]);
  return Jkr(() => {
    if (o.current !== void 0 || a.current !== void 0) return;
    const v = e.plane.geometry,
      b = g.current,
      y = v.viewport.scrollTopPx;
    g.current = y;
    const w = Math.sign(y - b),
      E = zQy({
        viewportTop: y,
        viewportHeight: v.viewport.viewportHeightPx,
        scrollDirection: w,
        rows: iJy(e.source, e.rows, e.plane)
      }),
      x = Gnm(e.rows, e.activeStickyRowId),
      A = Math.max(0, Math.floor(t.maxAutomaticAttempts)),
      D = rJy([...x, ...e.source.getAlwaysRetainedBubbleIds(), ...E, ...l.current]).filter(F => {
        const H = e.source.getBubblePrefetchState(F);
        return H.kind === "loaded" ? (c.current.delete(F), l.current.delete(F), !1) : twr(H) ? (c.current.get(F) ?? 0) < A : (l.current.delete(F), !1);
      }).slice(0, Math.max(1, t.loadChunkSize));
    if (D.length === 0) return;
    const L = e.source.loadBubbles(D);
    o.current = L;
    const O = () => {
      a.current = setTimeout(() => {
        a.current = void 0, u.current || s(F => F + 1);
      }, Math.max(1, t.retryDelayMs));
    };
    L.then(() => {
      if (u.current || o.current !== L) return;
      o.current = void 0;
      let F = !1;
      for (const H of D) {
        const B = e.source.getBubblePrefetchState(H);
        if (B.kind === "loaded") {
          c.current.delete(H), l.current.delete(H);
          continue;
        }
        c.current.set(H, (c.current.get(H) ?? 0) + 1), F = !0, twr(B) || l.current.delete(H);
      }
      F && O(), i(H => H + 1);
    }, () => {
      if (!(u.current || o.current !== L)) {
        o.current = void 0;
        for (const F of D) c.current.set(F, (c.current.get(F) ?? 0) + 1);
        O();
      }
    });
  }, [t.loadChunkSize, t.maxAutomaticAttempts, t.retryDelayMs, e.activeStickyRowId, e.plane.geometry.commitId, e.rows, e.source, n, h, r]), {
    completedLoadCount: n,
    requestRow: f
  };
}
function nJy(e) {
  const t = e.config ?? Wnm,
    n = EAt(void 0);
  Jkr(() => {
    n.current = void 0;
  }, [e.source]), Jkr(() => {
    const i = e.scrollElement,
      r = i === null ? void 0 : Ii(i);
    if (!e.enabled || i === null || r === null || r === void 0) return;
    const s = r.setTimeout(() => {
      if (!i.isConnected) return;
      const o = e.plane.geometry,
        a = e.plane.window,
        c = a.firstIndex < 0 || a.lastIndex < 0 ? void 0 : {
          firstIndex: a.firstIndex,
          lastIndex: a.lastIndex
        },
        l = ZQy({
          followSuspended: e.followSuspended,
          isPinnedToBottom: o.viewport.mode.kind === "pinned-bottom",
          scrollTop: o.viewport.scrollTopPx,
          totalHeight: o.totalSizePx,
          viewportHeight: o.viewport.viewportHeightPx
        }),
        u = YQy({
          rows: e.rows,
          viewportRange: c,
          mountedRowIndexes: e.plane.rows.map(p => p.index),
          retainTail: l,
          alwaysRetainedBubbleIds: [...e.source.getAlwaysRetainedBubbleIds(), ...Gnm(e.rows, e.activeStickyRowId)],
          getRequiredBubbleIds: p => p.requiredBubbleIds
        }),
        h = eJy({
          candidateBubbleIds: QQy({
            source: e.source,
            retainedBubbleIds: u
          }),
          scrollTopPx: o.viewport.scrollTopPx,
          memory: n.current
        });
      n.current = h.memory, h.evictableBubbleIds.length > 0 && e.source.evictBubbles([...h.evictableBubbleIds]);
    }, t.evictionDelayMs);
    return () => {
      r.clearTimeout(s);
    };
  }, [t.evictionDelayMs, e.activeStickyRowId, e.completedLoadCount, e.enabled, e.followSuspended, e.plane.geometry.commitId, e.plane.window.firstIndex, e.plane.window.lastIndex, e.rows, e.scrollElement, e.source]);
}
function iJy(e, t, n) {
  const i = [];
  for (let r = 0; r < n.geometry.rows.length; r++) {
    const s = n.geometry.rows[r],
      o = t[r];
    if (s === void 0 || o?.rowId !== s.rowId) continue;
    const a = n.geometry.offsetOf(s.rowId);
    a !== void 0 && i.push({
      index: r,
      start: a,
      end: a + s.heightPx,
      bubbles: o.requiredBubbleIds.map(c => e.getBubblePrefetchState(c))
    });
  }
  return i;
}
function rJy(e) {
  return [...new Set(e)];
}
import { jsx as TQ, jsxs as jnm } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Yen = new Set(),
  sJy = CQ_({
    zIndex: bFs,
    topInset: "var(--composer-messages-top-inset, 0px)"
  }),
  oJy = {
    kind: "outer-observer"
  },
  aJy = {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 0,
    pointerEvents: "none"
  };
function cJy(e) {
  return Muv(e.flatMap(t => t.content.kind === "transcript" ? [t.content.row] : []));
}
function lJy(e) {
  const {
      source: t,
      uiContextMenuServices: n
    } = e,
    i = zIe(r => n === void 0 ? [] : Qkr({
      kind: "image",
      src: r.src,
      alt: r.alt
    }, n), [n]);
  return TQ(UKy, {
    imageMenu: i,
    children: TQ(uJy, {
      ...e
    })
  }, t.sourceId);
}