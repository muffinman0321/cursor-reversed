G7n(), E();
import { c as CXI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as TXI } from "./react-runtime/react/esm-index-production.js";
function EXI() {
  const t = CXI(2),
    e = TXI(null);
  let n;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (n = {
    focus: () => e.current?.focus(),
    blur: () => e.current?.blur()
  }, t[0] = n) : n = t[0];
  const i = n;
  let r;
  return t[1] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    promptHandle: i,
    promptInputRef: e
  }, t[1] = r) : r = t[1], r;
}
E(), Rt();
import { c as IXI } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), Rt(), nf(), bi(), nRt(), ul(), pAn(), zd(), o6(), Ltn(), Yn(), eBi(), dx();
import { c as Hmt } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useContext as xXI, useEffect as AXI, useLayoutEffect as Q$b, useState as jru, useSyncExternalStore as $ru } from "./react-runtime/react/esm-index-production.js";
E();
var Hru = ["bottom", "top", "left", "right"],
  Z$b = .375,
  J$b = 48,
  eHb = 8;
function Wru(t, e, n, i = new Set()) {
  if (n.width <= 0 || n.height <= 0) return i.has("center") ? Hru.find(f => !i.has(f)) ?? "center" : "center";
  const r = t - n.left,
    s = e - n.top,
    o = Math.min(Math.max(J$b, n.width * Z$b), Math.max(0, n.width / 2 - eHb)),
    a = Math.min(Math.max(J$b, n.height * Z$b), Math.max(0, n.height / 2 - eHb)),
    l = {
      left: r,
      right: n.width - r,
      top: s,
      bottom: n.height - s
    },
    c = {
      left: l.left <= o,
      right: l.right <= o,
      top: l.top <= a,
      bottom: l.bottom <= a
    };
  let u,
    d = 1 / 0;
  for (const f of Hru) i.has(f) || !c[f] || l[f] < d && (u = f, d = l[f]);
  if (u !== void 0) return u;
  if (!i.has("center")) return "center";
  let h,
    p = 1 / 0;
  for (const f of Hru) i.has(f) || l[f] < p && (h = f, p = l[f]);
  return h ?? "center";
}
function RXI(t, e, n) {
  return t >= n.left && t <= n.left + n.width && e >= n.top && e <= n.top + n.height;
}
function Gru(t) {
  return t !== void 0 && t.width > 0 && t.height > 0;
}
function PXI(t) {
  t.overRect;
  const e = [];
  if (Gru(t.liveRect) && e.push(t.liveRect), Gru(t.stableRect) && e.push(t.stableRect), e.length !== 0) return e.reduce((n, i) => i.width * i.height < n.width * n.height ? i : n);
}
function MXI(t, e, n) {
  return t === null || !Gru(e) || !RXI(t.x, t.y, e) ? null : Wru(t.x, t.y, e, n);
}
function DXI(t) {
  return t.origin === null || t.overOtherTarget ? null : t.zone === null || t.zone === t.origin ? t.origin : null;
}
function NXI(t) {
  return t.overMatchesTarget ? t.currentZone : t.forgetEligible ? null : t.previousEligible;
}
function LXI(t) {
  return !t.isConversationTileDrag || t.isSelfDrag || !t.canAccept ? null : t.lastEligibleZone;
}
E(), Fb();
function tHb(t) {
  if (t.agentId === t.projectAgentId || t.knownMemberIds?.has(t.agentId) === !0) return !0;
  let e = t.agentId;
  const n = new Set();
  for (let i = 0; e && i < tRn; i++) {
    if (n.has(e)) return !1;
    n.add(e);
    const s = t.getAgentHeader(e)?.subagentParentId?.trim();
    if (!s) return !1;
    if (s === t.projectAgentId) return !0;
    e = s;
  }
  return !1;
}
function OXI(t) {
  const e = new Set(t.cloudSubagentIds),
    n = new Map(t.conversationHeaders.map(s => [s.id, s])),
    i = s => n.get(s),
    r = new Set([t.projectAgentId, ...e]);
  for (const s of t.conversationHeaders) tHb({
    agentId: s.id,
    projectAgentId: t.projectAgentId,
    getAgentHeader: i,
    knownMemberIds: e
  }) && r.add(s.id);
  return r;
}
function FXI(t) {
  return tHb({
    agentId: t.agentId,
    projectAgentId: t.projectAgentId,
    getAgentHeader: t.getAgentHeader,
    knownMemberIds: t.knownMemberIds
  }) ? {
    kind: "place",
    agentId: t.agentId
  } : t.zone !== void 0 && t.zone !== "center" ? {
    kind: "place",
    agentId: t.agentId
  } : t.rejectsOutsiders === !0 ? {
    kind: "reject"
  } : t.canReparentIntoProject ? {
    kind: "reparent"
  } : {
    kind: "reject"
  };
}
function BXI(t, e) {
  if (t.kind !== "reject") return t.kind === "reparent" ? "Add to Project" : e === "center" ? "Open" : "Split";
}
mee(), E(), Rt();
import { useCallback as Gon, useEffect as UXI, useMemo as jXI, useRef as $XI, useState as HXI, useSyncExternalStore as WXI } from "./react-runtime/react/esm-index-production.js";
E();
function GXI(t, e) {
  if (!e) return;
  const n = t.findGroupIdForTab(e);
  return n ? t.getTab({
    groupId: n,
    tabId: e
  }) : void 0;
}
function kHn(t, e) {
  return t.type === e.type;
}
function qXI(t, e, n, i) {
  const r = t.filter(a => a.id !== e),
    o = r.filter(i)[n];
  return o ? r.findIndex(a => a.id === o.id) : r.length;
}
function nHb(t) {
  const e = t.manager.findGroupIdForTab(t.tabId);
  if (!e) return !1;
  if (t.destination.kind === "edge") return t.panes.splitPaneWithTab({
    targetPaneId: t.destination.targetGroupId,
    zone: t.destination.zone,
    tabId: t.tabId
  }), !0;
  const n = t.manager.getGroup(t.destination.targetGroupId);
  if (!n) return !1;
  const i = qXI(n.tabs, t.tabId, t.destination.targetVisibleIndex, t.isVisibleTab);
  return e === t.destination.targetGroupId ? (n.tabs.some(r => r.id === t.tabId) && t.manager.moveTab({
    groupId: e,
    tabId: t.tabId,
    newIndex: i
  }), !0) : (t.manager.transferTab({
    sourceGroupId: e,
    targetGroupId: t.destination.targetGroupId,
    tabId: t.tabId,
    targetIndex: i
  }), !0);
}
async function zXI(t) {
  t.panes.tilingManager.setFocusedPanel(t.destination.targetGroupId);
  const e = await t.resolveStandardDrop(t.data);
  return e ? nHb({
    tabId: e,
    destination: t.destination,
    manager: t.manager,
    panes: t.panes,
    isVisibleTab: t.isVisibleTab
  }) : !1;
}
import { jsx as iHb } from "./react-runtime/react/esm-jsx-runtime-production.js";
var VXI = new Set(["left", "right", "top", "bottom"]);
function rHb({
  manager: t,
  panes: e,
  appendTabToPane: n,
  editorPanelExternalDrop: i,
  onAfterTabDrop: r,
  onAppendFallbackChange: s,
  onBeforeTabDrop: o,
  paneId: a,
  resolveDropZone: l,
  tabFilter: c
}) {
  const u = $XI(null),
    [d, h] = HXI(null),
    p = Gon(P => Q3.subscribe(P), []),
    f = Gon(() => {
      const P = Q3.getInstance().getValidatedData([nG, ...(i?.accept ?? [])]);
      return P ? kHn(P, nG) ? t.findGroupIdForTab(P.payload.tabId) !== void 0 : !0 : !1;
    }, [i, t]),
    g = WXI(p, f, f);
  UXI(() => {
    g || s(!1);
  }, [g, s]);
  const _ = Gon((P, M) => {
      const N = u.current;
      if (!M || !N) return null;
      const O = kHn(M, nG) ? M : void 0,
        U = O?.payload.tabId,
        j = U ? t.findGroupIdForTab(U) : void 0;
      if (O && j === void 0) return null;
      const $ = t.getGroup(a)?.tabs.filter(K => c(K)).length ?? 0;
      if (j === a && $ <= 1) return null;
      const H = $ === 0 ? VXI : void 0,
        W = N.getBoundingClientRect(),
        z = l ? l(P.clientX, P.clientY, W, H) : aSi(P.clientX, P.clientY, W, e.tilingManager.config.edgeThreshold, H);
      return z === "center" ? O && j === a ? null : {
        kind: "append",
        previewZone: $ === 0 ? "center" : null
      } : U && e.isSplitPaneWithTabNoop({
        targetPaneId: a,
        zone: z,
        tabId: U
      }) ? j === a ? null : {
        kind: "append",
        previewZone: null
      } : {
        kind: "split",
        zone: z
      };
    }, [t, a, e, l, c]),
    b = Gon((P, M) => {
      const N = _(P, M);
      s(N?.kind === "append" && N.previewZone === null);
      const O = (N?.kind === "split" ? N.zone : N?.previewZone) ?? null;
      h(U => U === O ? U : O);
    }, [_, s]),
    y = Gon(() => {
      s(!1), h(null);
    }, [s]),
    S = Gon((P, M) => {
      const N = _(P, M);
      if (s(!1), h(null), !M || N === null) return;
      if (!kHn(M, nG)) {
        if (!i) return;
        const U = N.kind === "append" ? {
          kind: "strip",
          targetGroupId: a,
          targetVisibleIndex: t.getGroup(a)?.tabs.filter(j => c(j)).length ?? 0
        } : {
          kind: "edge",
          targetGroupId: a,
          zone: N.zone
        };
        i.handleDrop(M, U);
        return;
      }
      const O = N.kind === "append" ? {
        kind: "append",
        direction: "none"
      } : {
        kind: "split",
        direction: N.zone === "left" || N.zone === "right" ? "horizontal" : "vertical"
      };
      o?.(O);
      try {
        if (N.kind === "append") {
          n({
            paneId: a,
            tabId: M.payload.tabId
          });
          return;
        }
        e.splitPaneWithTab({
          targetPaneId: a,
          zone: N.zone,
          tabId: M.payload.tabId
        });
      } finally {
        r?.();
      }
    }, [n, _, i, t, r, s, o, e, a, c]),
    k = jXI(() => [nG, ...(i?.accept ?? [])], [i?.accept]),
    {
      ref: w,
      isOver: T
    } = _2e({
      accept: k,
      onDragOver: b,
      onDragLeave: y,
      onDrop: S
    }),
    I = Gon(P => {
      u.current = P, w(P);
    }, [w]),
    A = {
      className: "glass-10l6tqk glass-10a8y8t glass-11uqc5h"
    };
  return iHb("div", {
    className: A.className,
    "data-editor-pane-drop-target": a,
    ref: I,
    style: {
      ...A.style,
      pointerEvents: g ? "auto" : "none"
    },
    children: T && iHb(cSi, {
      zone: d
    })
  });
}
Fdt(), E(), Rt(), qn(), Xn(), KTe(), vzg(), ul(), o5n(), o6(), WA(), Dhc(), Yn();
import { c as q8e } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as sHb, useEffect as KXI, useLayoutEffect as Teo, useRef as wHn, useState as CHn } from "./react-runtime/react/esm-index-production.js";
mee(), AXe(), Z3c(), E();
var qru = 5,
  YXI = 600 * 1e3;
function XXI(t) {
  const e = t.status.value;
  return e === "in_progress" || e === "needs_attention" || t.hasPendingInteraction?.value === !0;
}
function QXI(t, e) {
  return {
    isVisible: t,
    isActiveSurface: t && e,
    isUnreadSurfaceVisible: t
  };
}
function oHb() {
  return {
    mounted: [],
    recency: [],
    archived: [],
    nextKey: 0
  };
}
function ZXI(t) {
  return lHb(oHb(), t);
}
function zru(t, e) {
  return t.mounted.some(n => n.agentId === e);
}
function aHb(t, e) {
  return {
    ...t,
    mounted: t.mounted.filter(n => n.agentId !== e),
    recency: t.recency.filter(n => n !== e),
    archived: t.archived.filter(n => n !== e)
  };
}
function lHb(t, e) {
  if (t.recency[0] === e) return t;
  let n = [e, ...t.recency.filter(a => a !== e)],
    i = t.mounted,
    r = t.nextKey;
  zru(t, e) || (i = [...i, {
    agentId: e,
    key: String(r)
  }], r += 1);
  let s = t.archived;
  const o = s.filter(a => a !== e);
  if (o.length > 0) {
    const a = new Set(o);
    n = n.filter(l => !a.has(l)), i = i.filter(l => !a.has(l.agentId)), s = s.filter(l => l === e);
  }
  if (n.length > qru) {
    const a = new Set(n.slice(qru));
    n = n.slice(0, qru), i = i.filter(l => !a.has(l.agentId));
  }
  return {
    ...t,
    mounted: i,
    recency: n,
    archived: s,
    nextKey: r
  };
}
function JXI(t) {
  return {
    ids: [t, void 0],
    shown: 0
  };
}
function cHb(t, e) {
  return t.ids[0] === e ? 0 : t.ids[1] === e ? 1 : void 0;
}
function Vru(t, e, n) {
  return e === 0 ? [n, t[1]] : [t[0], n];
}
function eQI(t, e, {
  agentReady: n,
  mayLoadAgent: i
}) {
  const r = cHb(t, e),
    s = t.shown === 0 ? 1 : 0;
  return r === void 0 ? i ? {
    ids: Vru(t.ids, s, e),
    shown: t.shown
  } : t : r === t.shown ? t.ids[s] === void 0 ? t : {
    ids: Vru(t.ids, s, void 0),
    shown: t.shown
  } : n ? {
    ids: Vru(t.ids, t.shown, void 0),
    shown: r
  } : t;
}
function tQI(t, e) {
  return t.recency[0] === e ? t.archived.includes(e) ? t : {
    ...t,
    archived: [...t.archived, e]
  } : !zru(t, e) && !t.recency.includes(e) ? t : aHb(t, e);
}
function nQI(t, e) {
  return t.recency[0] === e || !zru(t, e) ? t : aHb(t, e);
}
function iQI(t, e) {
  return t.archived.includes(e) ? {
    ...t,
    archived: t.archived.filter(n => n !== e)
  } : t;
}
zd();
import { jsx as K1e, Fragment as rQI, jsxs as sQI } from "./react-runtime/react/esm-jsx-runtime-production.js";
function uHb(t) {
  return {
    paneRoot: t.paneRoot,
    projectRootAgentId: t.projectRootAgentId,
    projectThreadEnvironmentPicker: t.projectThreadEnvironmentPicker,
    scrollRestoreStore: t.scrollRestoreStore,
    showUsageStatusBar: t.showUsageStatusBar,
    streamUiTelemetryHost: t.streamUiTelemetryHost
  };
}
function oQI({
  pinned: t,
  current: e,
  isSelected: n
}) {
  return n ? Object.keys(e).every(r => t[r] === e[r]) ? t : e : t;
}
function aQI(t) {
  const e = q8e(11),
    n = Qe(oa);
  let i;
  e[0] !== t ? (i = () => t === void 0 ? oHb() : ZXI(t), e[0] = t, e[1] = i) : i = e[1];
  const [r, s] = CHn(i);
  let o;
  e[2] !== t || e[3] !== r ? (o = t === void 0 ? r : lHb(r, t), e[2] = t, e[3] = r, e[4] = o) : o = e[4];
  const a = o;
  a !== r && s(a);
  let l, c;
  e[5] !== n ? (l = p => {
    p.add(n.onDidArchiveAgent(f => {
      s(g => tQI(g, f.agentId));
    })), p.add(n.onDidUnarchiveAgent(f => {
      s(g => iQI(g, f.agentId));
    }));
  }, c = [n], e[5] = n, e[6] = l, e[7] = c) : (l = e[6], c = e[7]), cx(l, c);
  let u;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (u = p => {
    s(f => nQI(f, p));
  }, e[8] = u) : u = e[8];
  const d = u;
  let h;
  return e[9] !== a.mounted ? (h = {
    surfaces: a.mounted,
    evictExpiredSurface: d
  }, e[9] = a.mounted, e[10] = h) : h = e[10], h;
}
function lQI(t) {
  const e = q8e(6),
    {
      agentId: n,
      isSelected: i,
      onExpired: r
    } = t,
    s = Qe(oa);
  let o, a;
  e[0] !== n || e[1] !== s || e[2] !== i || e[3] !== r ? (o = l => {
    i || l.add($l(() => {
      const c = s.getAgentHeader(n),
        u = () => {
          (c === void 0 || !XXI(c)) && r(n);
        };
      c !== void 0 && (l.add(c.status.onChange(u)), c.hasPendingInteraction !== void 0 && l.add(c.hasPendingInteraction.onChange(u))), u();
    }, YXI));
  }, a = [n, s, i, r], e[0] = n, e[1] = s, e[2] = i, e[3] = r, e[4] = o, e[5] = a) : (o = e[4], a = e[5]), cx(o, a);
}
function cQI(t, e) {
  const n = q8e(3);
  let i;
  n[0] !== t || n[1] !== e ? (i = {
    agentId: t,
    value: e
  }, n[0] = t, n[1] = e, n[2] = i) : i = n[2];
  const [r, s] = CHn(i);
  return r.agentId === t ? r.value : (s({
    agentId: t,
    value: e
  }), e);
}
function uQI(t) {
  const e = q8e(11),
    {
      agentId: n,
      isSelected: i,
      onInitialVisibleContentReady: r
    } = t,
    s = i ? r : void 0,
    o = wHn(void 0),
    a = wHn(void 0);
  let l, c;
  e[0] !== n || e[1] !== s ? (l = () => {
    o.current === n && a.current !== s && (a.current = s, s?.());
  }, c = [n, s], e[0] = n, e[1] = s, e[2] = l, e[3] = c) : (l = e[2], c = e[3]), Teo(l, c);
  let u, d;
  e[4] !== n || e[5] !== i ? (u = () => {
    i && o.current === n && ZFv(n);
  }, d = [n, i], e[4] = n, e[5] = i, e[6] = u, e[7] = d) : (u = e[6], d = e[7]), Teo(u, d);
  let h;
  return e[8] !== n || e[9] !== s ? (h = () => {
    o.current = n, a.current = s, s?.();
  }, e[8] = n, e[9] = s, e[10] = h) : h = e[10], h;
}
var dQI = {
    kind: "loading"
  },
  hQI = 300;
function pQI(t, e) {
  const n = q8e(6),
    i = wHn(null),
    r = wHn(void 0);
  let s;
  n[0] === Symbol.for("react.memo_cache_sentinel") ? (s = () => i.current !== null, n[0] = s) : s = n[0];
  const o = s;
  let a, l;
  n[1] !== e || n[2] !== t ? (a = () => {
    if (!(!t || e === void 0)) return r.current = e, o() && e(i.current), () => {
      r.current = void 0, o() && e(null);
    };
  }, l = [e, o, t], n[1] = e, n[2] = t, n[3] = a, n[4] = l) : (a = n[3], l = n[4]), Teo(a, l);
  let c;
  return n[5] === Symbol.for("react.memo_cache_sentinel") ? (c = u => {
    i.current = u, r.current?.(u);
  }, n[5] = c) : c = n[5], c;
}
function mQI(t) {
  const e = q8e(6),
    n = wHn(null),
    i = wHn(!t);
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = () => i.current, e[0] = r) : r = e[0];
  const s = rXv(r);
  let o, a;
  e[1] !== t ? (o = () => {
    i.current = !t;
    const c = n.current,
      u = c?.ownerDocument.activeElement;
    !t && Vc(u) && c?.contains(u) && u.blur();
  }, a = [t], e[1] = t, e[2] = o, e[3] = a) : (o = e[2], a = e[3]), Teo(o, a);
  let l;
  return e[4] !== s ? (l = {
    wrapperRef: n,
    isPromptHidden: s
  }, e[4] = s, e[5] = l) : l = e[5], l;
}
function fQI(t) {
  const e = q8e(5),
    [n, i] = CHn(),
    {
      schedule: r,
      cancel: s
    } = Q8();
  let o, a;
  return e[0] !== s || e[1] !== t || e[2] !== r ? (o = () => {
    if (t !== void 0) return r(() => i(t), hQI), s;
  }, a = [s, t, r], e[0] = s, e[1] = t, e[2] = r, e[3] = o, e[4] = a) : (o = e[3], a = e[4]), KXI(o, a), t !== void 0 && n !== t;
}
function gQI(t) {
  const e = q8e(3),
    {
      frozen: n,
      children: i
    } = t,
    r = uDt(),
    [s, o] = CHn(r);
  !n && s !== r && o(r);
  const a = n ? s : r;
  let l;
  return e[0] !== i || e[1] !== a ? (l = K1e(ZRc, {
    value: a,
    children: i
  }), e[0] = i, e[1] = a, e[2] = l) : l = e[2], l;
}
var vQI = sHb(function (e) {
    const n = q8e(4);
    let i;
    if (n[0] !== e) {
      const {
        frozen: s,
        ...o
      } = e;
      i = o, n[0] = e, n[1] = i;
    } else i = n[1];
    let r;
    return n[2] !== i ? (r = K1e(Q3c, {
      ...i
    }), n[2] = i, n[3] = r) : r = n[3], r;
  }, (t, e) => e.frozen),
  _QI = sHb(function (e) {
    const n = q8e(67),
      {
        agentId: i,
        conversationSidecar: r,
        focusPromptOnActivate: s,
        focusPromptOnActiveMount: o,
        isFocusedPane: a,
        isSelected: l,
        onExpired: c,
        selectedAgentReference: u,
        selectedAgentLoadedByHost: d,
        surfaceProps: h
      } = e;
    let p;
    n[0] !== i || n[1] !== l || n[2] !== c ? (p = {
      agentId: i,
      isSelected: l,
      onExpired: c
    }, n[0] = i, n[1] = l, n[2] = c, n[3] = p) : p = n[3], lQI(p);
    let f;
    n[4] !== i || n[5] !== l || n[6] !== u ? (f = aBb({
      agentId: i,
      isSelected: l,
      selectedAgentReference: u
    }), n[4] = i, n[5] = l, n[6] = u, n[7] = f) : f = n[7];
    const _ = !d || f !== void 0;
    let b;
    n[8] !== i || n[9] !== _ ? (b = () => JXI(_ ? i : void 0), n[8] = i, n[9] = _, n[10] = b) : b = n[10];
    const [y, S] = CHn(b),
      k = tq(y.ids[0]),
      w = tq(y.ids[1]);
    let T;
    n[11] !== k || n[12] !== w ? (T = [k, w], n[11] = k, n[12] = w, n[13] = T) : T = n[13];
    const I = T,
      A = cHb(y, i),
      P = A === void 0 ? dQI : I[A],
      M = eQI(y, i, {
        agentReady: P.kind === "ready",
        mayLoadAgent: _
      });
    M !== y && S(M);
    const N = P.kind === "ready" ? P.agentReference : void 0,
      O = I[y.shown],
      U = N === void 0 && l && P.kind === "loading" && y.ids[y.shown] !== i && O.kind === "ready" ? O.agentReference : void 0,
      j = N ?? U,
      $ = j?.header.id ?? i,
      H = U !== void 0,
      W = l && !H,
      z = fQI(H ? $ : void 0);
    let K;
    n[14] !== h ? (K = () => uHb(h), n[14] = h, n[15] = K) : K = n[15];
    const [G, Y] = CHn(K);
    let Q;
    n[16] !== G || n[17] !== W || n[18] !== h ? (Q = oQI({
      pinned: G,
      current: uHb(h),
      isSelected: W
    }), n[16] = G, n[17] = W, n[18] = h, n[19] = Q) : Q = n[19];
    const X = Q;
    X !== G && Y(X);
    const ee = cQI($, o);
    let te;
    n[20] !== W || n[21] !== $ || n[22] !== h.onInitialVisibleContentReady ? (te = {
      agentId: $,
      isSelected: W,
      onInitialVisibleContentReady: h.onInitialVisibleContentReady
    }, n[20] = W, n[21] = $, n[22] = h.onInitialVisibleContentReady, n[23] = te) : te = n[23];
    const ie = uQI(te);
    let re;
    n[24] !== a || n[25] !== W ? (re = QXI(W, a), n[24] = a, n[25] = W, n[26] = re) : re = n[26];
    const se = re,
      oe = pQI(se.isVisible, h.onHandleChange),
      {
        wrapperRef: le,
        isPromptHidden: ce
      } = mQI(se.isVisible),
      ae = s6(j, Oc.Composer);
    if (j === void 0) {
      if (!l) return null;
      let Me;
      return n[27] !== P.kind ? (Me = K1e("div", {
        className: "glass-78zum5 glass-dt5ytf glass-gkxs2y glass-1ms6mhf glass-2lwn1j glass-euugli",
        children: P.kind === "error" ? K1e(yp, {
          body: "This chat could not be loaded"
        }) : K1e(iJ, {
          label: "Loading chat"
        })
      }), n[27] = P.kind, n[28] = Me) : Me = n[28], Me;
    }
    let de;
    n[29] !== H ? (de = H ? K1e("div", {
      className: "glass-78zum5 glass-dt5ytf glass-gkxs2y glass-1ms6mhf glass-2lwn1j glass-euugli",
      children: K1e(iJ, {
        label: "Loading chat"
      })
    }) : null, n[29] = H, n[30] = de) : de = n[30];
    let ue;
    n[31] === Symbol.for("react.memo_cache_sentinel") ? (ue = {
      0: {
        className: "glass-78zum5 glass-dt5ytf glass-gkxs2y glass-1ms6mhf glass-2lwn1j glass-euugli"
      },
      1: {
        className: "glass-78zum5 glass-dt5ytf glass-gkxs2y glass-1ms6mhf glass-2lwn1j glass-euugli glass-dps06 glass-8knxv4"
      }
    }, n[31] = ue) : ue = n[31];
    const pe = ue[!se.isVisible << 0];
    let me;
    n[32] !== se.isVisible ? (me = se.isVisible ? {} : {
      [Eut]: ""
    }, n[32] = se.isVisible, n[33] = me) : me = n[33];
    const fe = !se.isVisible,
      be = z || !se.isVisible,
      ge = se.isVisible && s;
    let _e;
    n[34] !== j ? (_e = {
      status: "loaded",
      agentId: j.header.id,
      reference: j
    }, n[34] = j, n[35] = _e) : _e = n[35];
    let Ee;
    n[36] !== se.isActiveSurface || n[37] !== se.isUnreadSurfaceVisible || n[38] !== ae || n[39] !== r || n[40] !== ee || n[41] !== z || n[42] !== oe || n[43] !== ie || n[44] !== X || n[45] !== h || n[46] !== j || n[47] !== ge || n[48] !== _e ? (Ee = K1e(vQI, {
      ...h,
      ...X,
      frozen: z,
      agentReference: j,
      agentWorkspace: ae,
      conversationSidecar: r,
      focusPromptOnActivate: ge,
      focusPromptOnActiveMount: ee,
      isActiveSurface: se.isActiveSurface,
      isUnreadSurfaceVisible: se.isUnreadSurfaceVisible,
      onHandleChange: oe,
      onInitialVisibleContentReady: ie,
      selectedAgent: _e,
      selectedAgentId: j.header.id
    }), n[36] = se.isActiveSurface, n[37] = se.isUnreadSurfaceVisible, n[38] = ae, n[39] = r, n[40] = ee, n[41] = z, n[42] = oe, n[43] = ie, n[44] = X, n[45] = h, n[46] = j, n[47] = ge, n[48] = _e, n[49] = Ee) : Ee = n[49];
    let ye;
    n[50] !== be || n[51] !== Ee ? (ye = K1e(gQI, {
      frozen: be,
      children: Ee
    }), n[50] = be, n[51] = Ee, n[52] = ye) : ye = n[52];
    let Te;
    n[53] !== ce || n[54] !== ye ? (Te = K1e(O7i, {
      value: ce,
      children: ye
    }), n[53] = ce, n[54] = ye, n[55] = Te) : Te = n[55];
    let Ce;
    n[56] !== fe || n[57] !== Te ? (Ce = K1e(E8l.Provider, {
      value: fe,
      children: Te
    }), n[56] = fe, n[57] = Te, n[58] = Ce) : Ce = n[58];
    let De;
    n[59] !== pe || n[60] !== me || n[61] !== Ce || n[62] !== le ? (De = K1e("div", {
      ref: le,
      ...pe,
      ...me,
      children: Ce
    }), n[59] = pe, n[60] = me, n[61] = Ce, n[62] = le, n[63] = De) : De = n[63];
    let Re;
    return n[64] !== de || n[65] !== De ? (Re = sQI(rQI, {
      children: [de, De]
    }), n[64] = de, n[65] = De, n[66] = Re) : Re = n[66], Re;
  }, bQI);
function bQI(t, e) {
  return !t.isSelected && !e.isSelected && t.agentId === e.agentId ? !0 : Object.keys(e).every(n => Object.is(t[n], e[n]));
}
function dHb(t) {
  const e = q8e(23),
    {
      conversationSidecar: n,
      focusPromptOnActivate: i,
      focusPromptOnActiveMount: r,
      isFocusedPane: s,
      selectedAgentId: o,
      selectedAgentReference: a,
      selectedAgentLoadedByHost: l,
      surfaceProps: c
    } = t,
    u = i === void 0 ? !0 : i,
    d = s === void 0 ? !0 : s,
    h = l === void 0 ? !1 : l,
    {
      surfaces: p,
      evictExpiredSurface: f
    } = aQI(o);
  let g;
  if (e[0] !== n || e[1] !== f || e[2] !== u || e[3] !== r || e[4] !== d || e[5] !== o || e[6] !== h || e[7] !== a || e[8] !== c || e[9] !== p) {
    let b;
    e[11] !== n || e[12] !== f || e[13] !== u || e[14] !== r || e[15] !== d || e[16] !== o || e[17] !== h || e[18] !== a || e[19] !== c ? (b = y => {
      const {
          agentId: S,
          key: k
        } = y,
        w = S === o;
      return K1e(_QI, {
        agentId: S,
        conversationSidecar: w ? n : void 0,
        focusPromptOnActivate: u,
        focusPromptOnActiveMount: r?.(S) ?? !1,
        isFocusedPane: d,
        isSelected: w,
        onExpired: f,
        selectedAgentLoadedByHost: w && h,
        selectedAgentReference: w ? a : void 0,
        surfaceProps: c
      }, k);
    }, e[11] = n, e[12] = f, e[13] = u, e[14] = r, e[15] = d, e[16] = o, e[17] = h, e[18] = a, e[19] = c, e[20] = b) : b = e[20], g = p.map(b), e[0] = n, e[1] = f, e[2] = u, e[3] = r, e[4] = d, e[5] = o, e[6] = h, e[7] = a, e[8] = c, e[9] = p, e[10] = g;
  } else g = e[10];
  let _;
  return e[21] !== g ? (_ = K1e("div", {
    className: "glass-rvj5dj glass-1mkdm3x glass-5o4joa glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-euugli",
    children: g
  }), e[21] = g, e[22] = _) : _ = e[22], _;
}
K2t(), E(), Rt(), nee(), GOi();
import { c as hHb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useContext as yQI, useId as SQI, useRef as Eeo, useState as pHb } from "./react-runtime/react/esm-index-production.js";
Xye(), E();
import { createContext as kQI } from "./react-runtime/react/esm-index-production.js";
var mHb = kQI(() => {});
import { jsx as Ieo, jsxs as wQI } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Kru(t) {
  const e = hHb(47),
    {
      agentId: n,
      children: i,
      className: r,
      disabled: s,
      disallowedZones: o,
      canAcceptAgent: a,
      getDropOverlayCaption: l,
      onDropAgent: c
    } = t,
    u = s === void 0 ? !1 : s,
    h = `glass-agent-panel-drop-target-${SQI()}`,
    [p, f] = pHb(null),
    [g, _] = pHb(void 0),
    b = Eeo(null),
    y = Eeo(null),
    S = Eeo(void 0),
    k = Eeo(null),
    w = jo(o),
    T = jo(n),
    I = jo(a),
    A = jo(l);
  let P;
  e[0] !== n ? (P = new Kac(n), e[0] = n, e[1] = P) : P = e[1];
  const M = P;
  let N;
  e[2] !== u || e[3] !== M || e[4] !== h ? (N = {
    id: h,
    data: M,
    disabled: u
  }, e[2] = u, e[3] = M, e[4] = h, e[5] = N) : N = e[5];
  const {
    setNodeRef: O
  } = EZt(N);
  let U;
  e[6] !== O ? (U = ce => {
    k.current = ce, O(ce);
  }, e[6] = O, e[7] = U) : U = e[7];
  const j = U,
    $ = yQI(mHb);
  let H;
  e[8] !== w || e[9] !== $ ? (H = ce => {
    const ae = $();
    return ae === void 0 ? null : Wru(ae.x, ae.y, ce, w.current);
  }, e[8] = w, e[9] = $, e[10] = H) : H = e[10];
  const W = H;
  let z;
  e[11] !== I || e[12] !== h || e[13] !== W || e[14] !== A || e[15] !== T ? (z = ce => {
    const ae = k5(ce.active.data.current),
      de = y5n(ae),
      ue = de ? ae.agentId : void 0,
      pe = de && c8v(ae, T.current),
      me = ce.over?.id === h,
      fe = k.current?.getBoundingClientRect(),
      be = S.current !== void 0;
    (!de || ce.over != null && !me) && (S.current = void 0);
    const ge = PXI({
        liveRect: fe,
        overRect: ce.over?.rect,
        stableRect: S.current
      }),
      _e = ce.over == null && be;
    de && (me || _e) && ge !== void 0 && (S.current = ge);
    const Ee = de && (me || _e) && !pe && ge !== void 0 ? W(ge) : null;
    y.current = DXI({
      origin: y.current,
      zone: Ee,
      overOtherTarget: ce.over != null && !me
    });
    const ye = y.current === null ? Ee : null,
      Te = !de || ye !== null && ue !== void 0 && I.current?.(ue, ye) !== !1,
      Ce = ye !== null && Te ? ye : null,
      De = de && (me || _e) && !pe && Te;
    b.current = NXI({
      overMatchesTarget: De,
      forgetEligible: !de || pe || !Te || ce.over != null && ce.over.id !== h,
      currentZone: Ce,
      previousEligible: b.current
    });
    const Re = Ce ?? b.current,
      Me = Re === null || ue === void 0 ? void 0 : A.current?.(ue, Re);
    f(Fe => Fe === Re ? Fe : Re), _(Fe => Fe === Me ? Fe : Me);
  }, e[11] = I, e[12] = h, e[13] = W, e[14] = A, e[15] = T, e[16] = z) : z = e[16];
  const K = z;
  let G;
  e[17] !== w ? (G = ce => {
    const ae = ce.activatorEvent === null ? null : tLn(ce.activatorEvent);
    y.current = y5n(k5(ce.active.data.current)) ? MXI(ae, k.current?.getBoundingClientRect(), w.current) : null;
  }, e[17] = w, e[18] = G) : G = e[18];
  let Y;
  e[19] !== I || e[20] !== h || e[21] !== T || e[22] !== c ? (Y = ce => {
    const ae = k5(ce.active.data.current),
      de = b.current;
    b.current = null, y.current = null, S.current = void 0, f(null), _(void 0);
    const ue = y5n(ae),
      pe = ue ? ae.agentId : void 0,
      me = de !== null && pe !== void 0 && I.current?.(pe, de) !== !1,
      fe = LXI({
        lastEligibleZone: de,
        fallbackZone: null,
        overMatchesTarget: ce.over?.id === h,
        isConversationTileDrag: ue,
        isSelfDrag: ue && c8v(ae, T.current),
        canAccept: me
      });
    fe !== null && pe !== void 0 && c(pe, fe);
  }, e[19] = I, e[20] = h, e[21] = T, e[22] = c, e[23] = Y) : Y = e[23];
  let Q;
  e[24] === Symbol.for("react.memo_cache_sentinel") ? (Q = () => {
    b.current = null, y.current = null, S.current = void 0, f(null), _(void 0);
  }, e[24] = Q) : Q = e[24];
  let X;
  e[25] !== K || e[26] !== G || e[27] !== Y ? (X = {
    onDragStart: G,
    onDragMove: K,
    onDragOver: K,
    onDragEnd: Y,
    onDragCancel: Q
  }, e[25] = K, e[26] = G, e[27] = Y, e[28] = X) : X = e[28], TZt(X);
  const ee = p !== null;
  let te, ie;
  e[29] !== r ? (te = {
    className: "glass-1n2onr6 glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-kh2ocl glass-h8yej3 glass-5yr21d glass-euugli glass-2lwn1j"
  }, ie = pi("glass-agent-drop-target", r, te.className), e[29] = r, e[30] = te, e[31] = ie) : (te = e[30], ie = e[31]);
  const re = ee || void 0;
  let se;
  e[32] !== p || e[33] !== ee ? (se = ee ? Ieo(cSi, {
    zone: p
  }) : null, e[32] = p, e[33] = ee, e[34] = se) : se = e[34];
  let oe;
  e[35] !== p || e[36] !== g || e[37] !== ee ? (oe = ee && g !== void 0 && p !== null ? Ieo(CQI, {
    caption: g,
    zone: p
  }) : null, e[35] = p, e[36] = g, e[37] = ee, e[38] = oe) : oe = e[38];
  let le;
  return e[39] !== i || e[40] !== te.style || e[41] !== j || e[42] !== ie || e[43] !== re || e[44] !== se || e[45] !== oe ? (le = wQI("div", {
    className: ie,
    "data-drag-over": re,
    ref: j,
    style: te.style,
    children: [i, se, oe]
  }), e[39] = i, e[40] = te.style, e[41] = j, e[42] = ie, e[43] = re, e[44] = se, e[45] = oe, e[46] = le) : le = e[46], le;
}
function CQI(t) {
  const e = hHb(15),
    {
      caption: n,
      zone: i
    } = t;
  let r;
  e[0] !== i ? (r = X5a(i), e[0] = i, e[1] = r) : r = e[1];
  const s = r;
  let o;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    className: "glass-10l6tqk glass-1bkdxzg glass-47corl glass-78zum5 glass-6s0dn4 glass-l56j7k glass-1wd3ewq glass-fifm61 glass-1s688f glass-1yf5rgg"
  }, e[2] = o) : o = e[2];
  const a = o;
  let l;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    className: "glass-1era0g6 glass-12oqio5 glass-j8oexa glass-dqyycr"
  }, e[3] = l) : l = e[3];
  const c = l,
    u = `${s.top * 100}%`,
    d = `${s.left * 100}%`,
    h = `${s.width * 100}%`,
    p = `${s.height * 100}%`;
  let f;
  e[4] !== u || e[5] !== d || e[6] !== h || e[7] !== p ? (f = {
    ...a.style,
    top: u,
    left: d,
    width: h,
    height: p
  }, e[4] = u, e[5] = d, e[6] = h, e[7] = p, e[8] = f) : f = e[8];
  let g;
  e[9] !== n ? (g = Ieo("span", {
    className: c.className,
    style: c.style,
    children: n
  }), e[9] = n, e[10] = g) : g = e[10];
  let _;
  return e[11] !== n || e[12] !== f || e[13] !== g ? (_ = Ieo("div", {
    className: a.className,
    "data-drop-caption": n,
    style: f,
    children: g
  }), e[11] = n, e[12] = f, e[13] = g, e[14] = _) : _ = e[14], _;
}
E();
import { createContext as fHb, useContext as gHb } from "./react-runtime/react/esm-index-production.js";
function TQI({
  host: t,
  instance: e
}) {
  const n = t.scrollRestoreStore ?? e.scrollRestoreStore,
    {
      paneRoot: i
    } = e;
  return e.profile.isProject ? {
    paneRoot: i,
    projectRootAgentId: e.projectAgentId,
    projectThreadEnvironmentPicker: !0,
    scrollRestoreStore: n,
    streamUiTelemetryHost: "project_pane"
  } : {
    paneRoot: i,
    scrollRestoreStore: n,
    showUsageStatusBar: t.showUsageStatusBar ?? !0
  };
}
function EQI(t, e) {
  return t.isAttached && e !== t.projectAgentId;
}
var vHb = fHb(void 0),
  IQI = vHb.Provider,
  _Hb = fHb(void 0),
  xQI = _Hb.Provider;
function AQI() {
  return gHb(_Hb);
}
function RQI() {
  return gHb(vHb);
}
E(), QOi(), K2t();
import { c as PQI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useContext as MQI, useSyncExternalStore as DQI } from "./react-runtime/react/esm-index-production.js";
function NQI(t, e) {
  const n = PQI(5);
  let i;
  n[0] !== t ? (i = c => t.subscribeAll(c), n[0] = t, n[1] = i) : i = n[1];
  const r = i;
  let s;
  n[2] !== t || n[3] !== e ? (s = () => t.getGroup(e)?.activeTabId ?? void 0, n[2] = t, n[3] = e, n[4] = s) : s = n[4];
  const o = s,
    a = DQI(r, o, o),
    l = MQI(d7i);
  return t8l(l ? void 0 : a), a;
}
E(), zo(), pu(), F0(), M_c(), P5n(), Ulc(), Fb(), K2t();
import { c as LQI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useContext as OQI, useEffect as FQI, useEffectEvent as BQI, useSyncExternalStore as UQI } from "./react-runtime/react/esm-index-production.js";
function jQI(t) {
  const e = LQI(24),
    {
      projectAgentReference: n,
      tabPersistenceService: i
    } = t,
    r = JS(),
    s = _l(BIn),
    o = n.header.id;
  let a;
  e[0] !== o ? (a = () => Tc_(o), e[0] = o, e[1] = a) : a = e[1];
  const l = a,
    c = UQI(C3C, l, l),
    u = OQI(ttn);
  let d;
  e[2] !== s || e[3] !== c || e[4] !== n.header ? (d = s && jf(n.header) && c !== "done", e[2] = s, e[3] = c, e[4] = n.header, e[5] = d) : d = e[5];
  const h = d,
    p = h && i !== void 0 && !u,
    f = n.header.source === "draft";
  let g;
  e[6] !== o || e[7] !== f ? (g = {
    agentId: o,
    isDraftAgent: f,
    isProjectStore: !0
  }, e[6] = o, e[7] = f, e[8] = g) : g = e[8];
  let _;
  e[9] !== h || e[10] !== p ? (_ = {
    enabled: p,
    retain: h
  }, e[9] = h, e[10] = p, e[11] = _) : _ = e[11];
  const {
    read: b
  } = GNs(g, _);
  let y;
  if (e[12] !== p || e[13] !== b) {
    const A = b === void 0 ? void 0 : WNs(b.store.listingState, b.store.syncState),
      P = b?.visibleFile;
    y = !p || b?.store.resolution.status !== "ready" ? void 0 : A?.kind === "absent" ? !1 : A?.kind === "found" && P?.signature === A.entry.signature && P.resource.toString() === A.entry.resource.toString() && P.content?.kind === "ready" ? w3C(P.content.text) : void 0, e[12] = p, e[13] = b, e[14] = y;
  } else y = e[14];
  const S = y;
  let k;
  e[15] !== r || e[16] !== o || e[17] !== i ? (k = A => {
    if (i === void 0) return;
    const P = k3C({
      state: Tc_(o),
      settled: !0,
      hasTask: A
    });
    e: switch (P) {
      case "none":
        return;
      case "wait":
        {
          uUi(o, "waiting");
          return;
        }
      case "open":
        {
          T3C({
            layoutService: r,
            tabPersistenceService: i
          });
          break e;
        }
      case "finish":
        break e;
      default:
        return P;
    }
    uUi(o, "done");
  }, e[15] = r, e[16] = o, e[17] = i, e[18] = k) : k = e[18];
  const w = BQI(k);
  let T;
  e[19] !== w || e[20] !== S ? (T = () => {
    S !== void 0 && w(S);
  }, e[19] = w, e[20] = S, e[21] = T) : T = e[21];
  let I;
  e[22] !== S ? (I = [S], e[22] = S, e[23] = I) : I = e[23], FQI(T, I);
}
E(), pu();
import { c as $QI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as HQI } from "./react-runtime/react/esm-index-production.js";
var WQI = {
  filledBubbleSurface: {
    "--glass-chat-surface-background": "glass-y5ylq9",
    "--glass-chat-bubble-background": "glass-7xp4bh",
    "--cursor-bg-elevated": "glass-1jn1vms",
    kWkggS: "glass-ierraf",
    $$css: !0
  }
};