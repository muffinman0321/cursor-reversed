function GQI(t, e) {
  const n = $QI(7),
    {
      manager: i
    } = t;
  let r;
  n[0] !== i ? (r = u => i.subscribeAll(u), n[0] = i, n[1] = r) : r = n[1];
  const s = r;
  let o;
  n[2] !== t.profile.isProject || n[3] !== t.projectAgentId || n[4] !== i || n[5] !== e ? (o = () => t.profile.isProject && i.getGroup(e)?.activeTabId === t.projectAgentId, n[2] = t.profile.isProject, n[3] = t.projectAgentId, n[4] = i, n[5] = e, n[6] = o) : o = n[6];
  const a = o,
    l = HQI(s, a, a),
    c = _l("glass_project_filled_user_bubble");
  return l && c ? WQI.filledBubbleSurface : !1;
}
E(), Rt(), ul(), Ss(), Av(), k1(), Ddt(), QDe(), IL(), kd(), Yn(), s8i(), xce(), ax(), fu(), bdt(), Fb();
import { c as xeo } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useContext as bHb, useEffect as qQI, useLayoutEffect as UZi, useState as zQI, useSyncExternalStore as Aeo } from "./react-runtime/react/esm-index-production.js";
Aac(), K2t();
var VQI = 1e3;
function KQI() {
  const t = xeo(10),
    [e, n] = zQI(!1),
    i = Q8(),
    r = vWe();
  let s;
  t[0] !== r ? (s = () => {
    r.request(() => {
      n(!0);
    });
  }, t[0] = r, t[1] = s) : s = t[1];
  const o = s;
  let a, l;
  t[2] !== i || t[3] !== e || t[4] !== o ? (a = () => {
    if (e) {
      i.cancel();
      return;
    }
    return i.schedule(o, VQI), i.cancel;
  }, l = [i, e, o], t[2] = i, t[3] = e, t[4] = o, t[5] = a, t[6] = l) : (a = t[5], l = t[6]), qQI(a, l);
  let c;
  return t[7] !== e || t[8] !== o ? (c = {
    isPaneChromeReady: e,
    markInitialVisibleContentReady: o
  }, t[7] = e, t[8] = o, t[9] = c) : c = t[9], c;
}
function YQI({
  initiallyVisiblePaneId: t,
  isPaneChromeReady: e,
  paneId: n
}) {
  return e || n === t;
}
function XQI(t) {
  const {
      conversationParentAgentId: e,
      projectPanesActive: n,
      isTilesetModeActive: i,
      showsRunBreadcrumb: r,
      panelViewMode: s
    } = t,
    o = yOI({
      hasConversationParent: e !== void 0,
      projectPanesActive: n,
      isTilesetModeActive: i,
      showsRunBreadcrumb: r,
      panelViewMode: s
    }) ? e : void 0;
  return yHb(o, n);
}
function yHb(t, e) {
  const n = xeo(8),
    i = Qe(Vu),
    r = Qe(oa),
    s = Qe(vee),
    o = Qe(Zr),
    a = Qe(Chc);
  let l;
  e: {
    if (t === void 0) {
      l = void 0;
      break e;
    }
    let c;
    if (n[0] !== a || n[1] !== r || n[2] !== o || n[3] !== e || n[4] !== t || n[5] !== i || n[6] !== s) {
      const u = {
        storageService: i,
        agentRepositoryService: r,
        subagentOpenStateService: s,
        analyticsService: o
      };
      c = xBb(t, u, e ? Gnu({
        rootAgentId: t,
        deps: u
      }) : $LI({
        rootAgentId: t,
        agentRepositoryService: r,
        openState: a
      })), n[0] = a, n[1] = r, n[2] = o, n[3] = e, n[4] = t, n[5] = i, n[6] = s, n[7] = c;
    } else c = n[7];
    l = c;
  }
  return l;
}
var SHb = [];
function QQI(t, e, n) {
  const i = xeo(46),
    r = e.header.id,
    s = Qe(oa);
  let o;
  i[0] !== t.profile.openState || i[1] !== r ? (o = {
    openStateService: t.profile.openState,
    parentAgentId: r
  }, i[0] = t.profile.openState, i[1] = r, i[2] = o) : o = i[2];
  const a = YYv(o);
  let l;
  i[3] !== t.manager ? (l = ee => t.manager.subscribeAll(ee), i[3] = t.manager, i[4] = l) : l = i[4];
  const c = l;
  let u;
  i[5] !== t.manager ? (u = () => t.manager.getAllTabs().map(JQI).join("\0"), i[5] = t.manager, i[6] = u) : u = i[6];
  const d = u,
    h = Aeo(c, d, d);
  let p;
  i[7] !== a || i[8] !== h || i[9] !== r ? (p = XYw({
    durableOpenIds: a,
    paneTabIds: h === "" ? [] : h.split("\0"),
    projectAgentId: r
  }), i[7] = a, i[8] = h, i[9] = r, i[10] = p) : p = i[10];
  const f = p,
    g = zu(s.agents),
    _ = ZYv(n ? e : void 0, g, s, n ? f : SHb),
    b = JYv(n ? void 0 : e, g, s, n ? SHb : f),
    {
      headers: y,
      cloudSubagentIdSet: S,
      discoveredCloudSubagentIds: k
    } = n ? _ : b,
    w = e.header;
  let T;
  i[11] !== y || i[12] !== r || i[13] !== w ? (T = y.find(ee => ee.id === r) ?? w, i[11] = y, i[12] = r, i[13] = w, i[14] = T) : T = i[14];
  const I = T;
  let A;
  i[15] !== y || i[16] !== I ? (A = y.includes(I) ? y : [I, ...y], i[15] = y, i[16] = I, i[17] = A) : A = i[17];
  const M = P9i(A);
  let N;
  i[18] !== M || i[19] !== S || i[20] !== y || i[21] !== I || i[22] !== r ? (N = MYe([I, ...AOi(y, r, S), ...DFv(y, r)], M), i[18] = M, i[19] = S, i[20] = y, i[21] = I, i[22] = r, i[23] = N) : N = i[23];
  const O = N;
  let U;
  i[24] !== s ? (U = ee => s.getAgentHeader(ee), i[24] = s, i[25] = U) : U = i[25];
  let j;
  i[26] !== O || i[27] !== f || i[28] !== U ? (j = QYw({
    getLiveHeader: U,
    openIds: f,
    projectHeaders: O
  }), i[26] = O, i[27] = f, i[28] = U, i[29] = j) : j = i[29];
  const $ = j;
  let H;
  i[30] !== $ ? (H = ee => {
    const te = $.map(ie => ie.name.onChange(ee));
    return () => {
      for (const ie of te) ie.dispose();
    };
  }, i[30] = $, i[31] = H) : H = i[31];
  const W = H;
  let z;
  i[32] !== $ ? (z = () => $.map(ZQI).join(""), i[32] = $, i[33] = z) : z = i[33];
  const K = z,
    G = Aeo(W, K, K);
  let Y;
  i[34] !== t || i[35] !== a ? (Y = () => {
    t.reconcileTabs(a);
  }, i[34] = t, i[35] = a, i[36] = Y) : Y = i[36];
  let Q;
  i[37] !== t || i[38] !== G || i[39] !== a || i[40] !== $ ? (Q = [t, G, a, $], i[37] = t, i[38] = G, i[39] = a, i[40] = $, i[41] = Q) : Q = i[41], UZi(Y, Q);
  let X;
  return i[42] !== O || i[43] !== k || i[44] !== $ ? (X = {
    conversationHeaders: O,
    tabLabelHeaders: $,
    discoveredCloudSubagentIds: k
  }, i[42] = O, i[43] = k, i[44] = $, i[45] = X) : X = i[45], X;
}
function ZQI(t) {
  return `${t.id}\0${t.name.value}`;
}
function JQI(t) {
  return t.id;
}
function eZI(t, e, n) {
  const i = xeo(41),
    {
      isFocused: r,
      rootLoading: s
    } = n,
    o = t.profile.isProject,
    a = Qe(fC);
  let l;
  i[0] !== t ? (l = se => {
    const oe = t.manager.subscribeAll(se),
      le = t.panes.tilingManager.subscribe("panel-focused", se),
      ce = t.onDidChangeRecentlyClosedConversations(se);
    return () => {
      oe(), le(), ce.dispose();
    };
  }, i[0] = t, i[1] = l) : l = i[1];
  const c = l;
  let u;
  i[2] !== t ? (u = () => t.isActiveConversationClosable(), i[2] = t, i[3] = u) : u = i[3];
  const d = u,
    h = Aeo(c, d, d),
    p = D6s(o ? e : void 0);
  let f;
  i[4] !== t ? (f = () => t.canReopenClosedConversation(), i[4] = t, i[5] = f) : f = i[5];
  const g = f,
    _ = Aeo(c, g, g),
    b = bHb(ttn),
    y = bHb(TYe);
  let S, k;
  i[6] !== t || i[7] !== y ? (S = () => (t.setPanelCovered(y), () => {
    t.setPanelCovered(!1);
  }), k = [t, y], i[6] = t, i[7] = y, i[8] = S, i[9] = k) : (S = i[8], k = i[9]), UZi(S, k);
  const w = b || y || s,
    T = o && !w;
  let I, A;
  i[10] !== a || i[11] !== T ? (I = () => {
    if (T) return a.setContext(bRl.key, !0), () => {
      a.deleteContext(bRl.key);
    };
  }, A = [T, a], i[10] = a, i[11] = T, i[12] = I, i[13] = A) : (I = i[12], A = i[13]), UZi(I, A);
  let P, M;
  i[14] !== h || i[15] !== p || i[16] !== a || i[17] !== T ? (P = () => {
    if (T) return a.setContext(TDn.key, h), a.setContext(YDi.key, p), () => {
      a.deleteContext(TDn.key), a.deleteContext(YDi.key);
    };
  }, M = [h, p, T, a], i[14] = h, i[15] = p, i[16] = a, i[17] = T, i[18] = P, i[19] = M) : (P = i[18], M = i[19]), UZi(P, M);
  const N = r !== !1 && !w;
  let O, U;
  i[20] !== _ || i[21] !== a || i[22] !== N ? (O = () => {
    if (N) return a.setContext(Kys.key, _), () => {
      a.deleteContext(Kys.key);
    };
  }, U = [_, a, N], i[20] = _, i[21] = a, i[22] = N, i[23] = O, i[24] = U) : (O = i[23], U = i[24]), UZi(O, U);
  let j;
  i[25] !== t ? (j = () => {
    t.closeActiveConversation("keyboard_shortcut");
  }, i[25] = t, i[26] = j) : j = i[26];
  const $ = j,
    H = T && h;
  let W;
  i[27] !== H ? (W = {
    enabled: H
  }, i[27] = H, i[28] = W) : W = i[28], du("closeActiveConversationTabRequested", $, W);
  let z;
  i[29] !== t ? (z = () => {
    t.reopenLastClosedConversation();
  }, i[29] = t, i[30] = z) : z = i[30];
  const K = z,
    G = N && _;
  let Y;
  i[31] !== G ? (Y = {
    enabled: G
  }, i[31] = G, i[32] = Y) : Y = i[32], du("reopenLastClosedProjectConversationTabRequested", K, Y);
  let Q;
  i[33] !== t ? (Q = () => {
    t.focusNextPane();
  }, i[33] = t, i[34] = Q) : Q = i[34];
  const X = Q;
  let ee;
  i[35] !== T ? (ee = {
    enabled: T
  }, i[35] = T, i[36] = ee) : ee = i[36], du("focusNextTileRequested", X, ee);
  let te;
  i[37] !== t ? (te = () => {
    t.focusPreviousPane();
  }, i[37] = t, i[38] = te) : te = i[38];
  const ie = te;
  let re;
  i[39] !== T ? (re = {
    enabled: T
  }, i[39] = T, i[40] = re) : re = i[40], du("focusPreviousTileRequested", ie, re);
}
E(), lp(), Rt(), gE(), bi(), Lt(), IR(), Bm();
import { c as kHb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useLayoutEffect as tZI, useRef as nZI, useState as Reo, useSyncExternalStore as jZi } from "./react-runtime/react/esm-index-production.js";
E(), Oa(), s0(), ex(), Av();
var Yru = 601,
  iZI = Yru,
  rZI = dt.CtrlCmd | Xe.KeyT,
  wHb = ft.and(QDi, HMe.negate(), is.focusInAny.negate()),
  sZI = QDi,
  oZI = 255,
  aZI = dt.CtrlCmd | dt.Shift | Xe.KeyS,
  lZI = ft.and(Tct, is.focusInAny.negate()),
  cZI = 252,
  CHb = Yru,
  uZI = ft.and(TDn, u7.negate()),
  dZI = ft.and(TDn, YDi, Tct, u7.negate()),
  hZI = ft.and(TDn, YDi, Tct, u7, HMe.negate()),
  pZI = Yru,
  mZI = dt.CtrlCmd | dt.Shift | Xe.KeyT,
  fZI = ft.and(Kys, HMe.negate(), is.focusInAny.negate());
zin(), pu(), Uk(), kd(), Yn(), zf(), ax(), d1e(), h6n(), G7n(), E();
function Peo({
  isProjectAgent: t,
  parentAgentReference: e,
  newAgentHidden: n
}) {
  if (n || !t || e === void 0) return !1;
  const i = e.header.targetEnvironment;
  return e.header.source === "cloud" && e.header.isOwnedByDifferentTeamMember !== !0 && i.type === "new" && i.environment.usePrivateWorker !== !0;
}
Aac(), CBi(), E(), Rt(), Lt(), MP();
import { c as Meo } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), Rt(), kd(), Pen(), hZt();
import { c as THb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as THn } from "./react-runtime/react/esm-jsx-runtime-production.js";
function gZI(t) {
  const e = THb(6),
    {
      header: n
    } = t,
    i = zu(n.status),
    r = zu(n.hasUnreadMessages),
    s = zu(n.isArchived);
  let o;
  return e[0] !== r || e[1] !== n.id || e[2] !== n.source || e[3] !== s || e[4] !== i ? (o = THn(wBi, {
    hasUnreadMessages: r,
    id: n.id,
    isArchived: s,
    source: n.source,
    status: i
  }), e[0] = r, e[1] = n.id, e[2] = n.source, e[3] = s, e[4] = i, e[5] = o) : o = e[5], o;
}
function vZI(t) {
  const e = THb(16),
    {
      item: n,
      header: i,
      nowMs: r,
      onSelect: s
    } = t,
    {
      entry: o
    } = n,
    a = Gm(i?.lastUpdatedAt);
  let l;
  e[0] !== a || e[1] !== r ? (l = dZt(a, r), e[0] = a, e[1] = r, e[2] = l) : l = e[2];
  const c = l;
  let u;
  e[3] !== i ? (u = i ? THn(gZI, {
    header: i
  }) : THn("span", {
    "aria-hidden": "true"
  }), e[3] = i, e[4] = u) : u = e[4];
  let d;
  e[5] !== o || e[6] !== s ? (d = () => s(o), e[5] = o, e[6] = s, e[7] = d) : d = e[7];
  let h;
  e[8] !== c ? (h = c ? THn("span", {
    "data-component": "agent-conversation-thread-timestamp",
    className: "glass-1kx6e2o",
    children: THn(Jt, {
      color: "quaternary",
      size: "sm",
      children: c
    })
  }) : void 0, e[8] = c, e[9] = h) : h = e[9];
  let p;
  return e[10] !== o.label || e[11] !== n || e[12] !== u || e[13] !== d || e[14] !== h ? (p = THn(Ua.Item, {
    leading: u,
    onSelect: d,
    trailing: h,
    value: n,
    children: o.label
  }), e[10] = o.label, e[11] = n, e[12] = u, e[13] = d, e[14] = h, e[15] = p) : p = e[15], p;
}
import { jsx as AK, jsxs as Xru } from "./react-runtime/react/esm-jsx-runtime-production.js";
var EHb = 260,
  IHb = 300,
  _ZI = {
    kind: "new-thread"
  };
function bZI(t, {
  addTabLabel: e,
  newSubagentShortcut: n,
  onCreateSubagentTab: i
}) {
  switch (t.kind) {
    case "new-thread":
      return AK(Ua.Item, {
        leading: AK($t, {
          name: "plus"
        }),
        onSelect: i,
        trailing: n,
        value: t,
        children: e
      });
    case "thread":
      return null;
    default:
      return t;
  }
}
function yZI(t) {
  const e = Meo(5),
    {
      addTabLabel: n,
      getTriggerShortcut: i
    } = t;
  let r;
  e[0] !== i ? (r = i?.(), e[0] = i, e[1] = r) : r = e[1];
  let s;
  return e[2] !== n || e[3] !== r ? (s = AK(to, {
    shortcut: r,
    title: n
  }), e[2] = n, e[3] = r, e[4] = s) : s = e[4], s;
}
function xHb(t) {
  const e = Meo(8),
    {
      addTabLabel: n,
      getTriggerShortcut: i,
      children: r
    } = t;
  let s;
  e[0] !== n || e[1] !== i ? (s = AK(yZI, {
    addTabLabel: n,
    getTriggerShortcut: i
  }), e[0] = n, e[1] = i, e[2] = s) : s = e[2];
  let o;
  e[3] !== r ? (o = AK("span", {
    children: r
  }), e[3] = r, e[4] = o) : o = e[4];
  let a;
  return e[5] !== s || e[6] !== o ? (a = AK(Cs, {
    content: s,
    placement: "bottom",
    children: o
  }), e[5] = s, e[6] = o, e[7] = a) : a = e[7], a;
}
function SZI(t) {
  const e = Meo(16),
    {
      addTabLabel: n,
      getTriggerShortcut: i,
      newSubagentShortcut: r,
      onCreateSubagentTab: s,
      trigger: o
    } = t;
  let a;
  e[0] !== o ? (a = AK(mn.Trigger, {
    children: o
  }), e[0] = o, e[1] = a) : a = e[1];
  let l;
  e[2] !== n || e[3] !== i || e[4] !== a ? (l = AK(xHb, {
    addTabLabel: n,
    getTriggerShortcut: i,
    children: a
  }), e[2] = n, e[3] = i, e[4] = a, e[5] = l) : l = e[5];
  let c;
  e[6] !== n || e[7] !== r || e[8] !== s ? (c = s ? AK(mn.Item, {
    leading: AK($t, {
      name: "plus"
    }),
    onSelect: s,
    trailing: r,
    children: n
  }) : null, e[6] = n, e[7] = r, e[8] = s, e[9] = c) : c = e[9];
  let u;
  e[10] !== n || e[11] !== c ? (u = AK(mn.Content, {
    "aria-label": n,
    maxHeight: IHb,
    offset: 4,
    placement: "bottom-start",
    width: EHb,
    children: c
  }), e[10] = n, e[11] = c, e[12] = u) : u = e[12];
  let d;
  return e[13] !== l || e[14] !== u ? (d = Xru(mn, {
    children: [l, u]
  }), e[13] = l, e[14] = u, e[15] = d) : d = e[15], d;
}
function kZI(t) {
  const e = Meo(51),
    {
      addTabLabel: n,
      getSubagentHeader: i,
      getTriggerShortcut: r,
      newSubagentShortcut: s,
      onAddSubagentTab: o,
      onCreateSubagentTab: a,
      searchPlaceholder: l,
      subagentEntries: c,
      trigger: u
    } = t,
    d = cN(),
    h = c.length > 0;
  let p;
  if (e[0] !== a || e[1] !== h || e[2] !== c) {
    if (p = [], h) {
      let O;
      e[4] !== c ? (O = c.map(IZI), e[4] = c, e[5] = O) : O = e[5];
      let U;
      e[6] !== O ? (U = {
        id: "threads",
        items: O
      }, e[6] = O, e[7] = U) : U = e[7], p.push(U);
    }
    if (a) {
      let O;
      e[8] === Symbol.for("react.memo_cache_sentinel") ? (O = {
        id: "actions",
        items: [_ZI]
      }, e[8] = O) : O = e[8], p.push(O);
    }
    e[0] = a, e[1] = h, e[2] = c, e[3] = p;
  } else p = e[3];
  const f = p;
  let g;
  e[9] !== f ? (g = f.find(EZI), e[9] = f, e[10] = g) : g = e[10];
  const _ = g;
  let b;
  e[11] !== f ? (b = f.find(TZI), e[11] = f, e[12] = b) : b = e[12];
  const y = b;
  if (!h) {
    let O;
    return e[13] !== n || e[14] !== r || e[15] !== s || e[16] !== a || e[17] !== u ? (O = AK(SZI, {
      addTabLabel: n,
      getTriggerShortcut: r,
      newSubagentShortcut: s,
      onCreateSubagentTab: a,
      trigger: u
    }), e[13] = n, e[14] = r, e[15] = s, e[16] = a, e[17] = u, e[18] = O) : O = e[18], O;
  }
  let S;
  e[19] !== u ? (S = AK(Ua.Trigger, {
    children: u
  }), e[19] = u, e[20] = S) : S = e[20];
  let k;
  e[21] !== n || e[22] !== r || e[23] !== S ? (k = AK(xHb, {
    addTabLabel: n,
    getTriggerShortcut: r,
    children: S
  }), e[21] = n, e[22] = r, e[23] = S, e[24] = k) : k = e[24];
  let w;
  e[25] !== l ? (w = AK(Ua.Input, {
    placeholder: l
  }), e[25] = l, e[26] = w) : w = e[26];
  let T;
  e[27] !== _ ? (T = _ ? AK(Ua.GroupEmptyState, {
    group: _,
    children: D("glass.agentPanel.noAgentsFound", "No agents found")
  }) : null, e[27] = _, e[28] = T) : T = e[28];
  let I;
  e[29] !== y || e[30] !== n || e[31] !== s || e[32] !== a ? (I = y ? AK(Ua.Footer, {
    group: y,
    children: O => bZI(O, {
      addTabLabel: n,
      newSubagentShortcut: s,
      onCreateSubagentTab: a
    })
  }) : void 0, e[29] = y, e[30] = n, e[31] = s, e[32] = a, e[33] = I) : I = e[33];
  let A;
  e[34] !== i || e[35] !== d || e[36] !== o || e[37] !== _ ? (A = _ ? AK(Ua.Section, {
    group: _,
    title: D("glass.agentPanel.agentsSection", "Agents"),
    children: O => O.kind === "thread" ? AK(vZI, {
      header: i(O.entry.id),
      item: O,
      nowMs: d,
      onSelect: o
    }) : null
  }) : null, e[34] = i, e[35] = d, e[36] = o, e[37] = _, e[38] = A) : A = e[38];
  let P;
  e[39] !== I || e[40] !== A ? (P = AK(Ua.List, {
    footer: I,
    children: A
  }), e[39] = I, e[40] = A, e[41] = P) : P = e[41];
  let M;
  e[42] !== n || e[43] !== w || e[44] !== T || e[45] !== P ? (M = Xru(Ua.Content, {
    "aria-label": n,
    maxHeight: IHb,
    offset: 4,
    placement: "bottom-start",
    width: EHb,
    children: [w, T, P]
  }), e[42] = n, e[43] = w, e[44] = T, e[45] = P, e[46] = M) : M = e[46];
  let N;
  return e[47] !== f || e[48] !== M || e[49] !== k ? (N = Xru(Ua.Root, {
    filter: CZI,
    groups: f,
    itemToStringLabel: wZI,
    mode: "action",
    children: [k, M]
  }), e[47] = f, e[48] = M, e[49] = k, e[50] = N) : N = e[50], N;
}
function wZI(t) {
  return t.kind === "thread" ? t.entry.label : t.kind;
}
function CZI(t, e) {
  return t.kind !== "thread" || t.entry.label.toLowerCase().includes(e.trim().toLowerCase());
}
function TZI(t) {
  return t.id === "actions";
}
function EZI(t) {
  return t.id === "threads";
}
function IZI(t) {
  return {
    kind: "thread",
    entry: t
  };
}
import { jsx as hNe, jsxs as Qru } from "./react-runtime/react/esm-jsx-runtime-production.js";
function xZI({
  headerAppearance: t,
  headerGeneratedIcon: e,
  storedAppearance: n,
  storedGeneratedIcon: i
}) {
  return LCe({
    appearance: t ?? n,
    generatedIcon: e ?? i
  });
}
function AZI(t) {
  const e = kHb(85),
    {
      instance: n,
      paneId: i,
      root: r,
      conversationHeaders: s,
      tabLabelHeaders: o,
      leadingControls: a,
      trailingSection: l,
      isRenameRequested: c,
      onRenameRequestHandled: u,
      onTabStripHoverChange: d,
      appendDropIndicator: h,
      inert: p
    } = t,
    f = h === void 0 ? !1 : h,
    g = p === void 0 ? !1 : p,
    [_, b] = Reo(!1),
    [y, S] = Reo(),
    [k, w] = Reo();
  let T;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (T = new Map(), e[0] = T) : T = e[0];
  const I = nZI(T),
    A = eVT(o),
    P = n.projectAgentId,
    [M, N] = Reo(P);
  M !== P && (N(P), b(!1), S(void 0));
  const {
      tryRenameAgent: O
    } = Vin(),
    U = Gm(r.header.projectAppearance),
    j = Gm(r.header.projectIcon),
    $ = zl(r.composerDataHandle, MZI),
    H = zl(r.composerDataHandle, PZI);
  let W;
  e[1] !== U || e[2] !== j || e[3] !== $ || e[4] !== H ? (W = xZI({
    headerAppearance: U,
    headerGeneratedIcon: j,
    storedAppearance: $,
    storedGeneratedIcon: H
  }), e[1] = U, e[2] = j, e[3] = $, e[4] = H, e[5] = W) : W = e[5];
  const z = W,
    K = n.profile.isProject;
  let G;
  e[6] !== K || e[7] !== z || e[8] !== r.header ? (G = K ? hNe(Rac, {
    children: hNe(Lne, {
      size: "base",
      value: z
    })
  }) : hNe(V7v, {
    header: r.header
  }), e[6] = K, e[7] = z, e[8] = r.header, e[9] = G) : G = e[9];
  const Y = G,
    Q = z7v(r.header),
    X = K ? void 0 : Q;
  let ee;
  e[10] !== n.panes.tilingManager ? (ee = pt => {
    const mt = n.panes.tilingManager.subscribe("panel-focused", pt),
      bt = n.panes.tilingManager.subscribe("layout-changed", pt);
    return () => {
      mt(), bt();
    };
  }, e[10] = n.panes.tilingManager, e[11] = ee) : ee = e[11];
  const te = ee;
  let ie;
  e[12] !== n.panes || e[13] !== i ? (ie = () => i === n.panes.getActiveGroupId(), e[12] = n.panes, e[13] = i, e[14] = ie) : ie = e[14];
  const re = ie,
    se = jZi(te, re, re);
  let oe;
  e[15] !== n.manager ? (oe = pt => n.manager.subscribeAll(pt), e[15] = n.manager, e[16] = oe) : oe = e[16];
  const le = oe;
  let ce;
  e[17] !== n.manager || e[18] !== c || e[19] !== i ? (ce = () => {
    if (c !== void 0) return n.manager.getGroup(i)?.tabs.find(pt => c(pt.id))?.id;
  }, e[17] = n.manager, e[18] = c, e[19] = i, e[20] = ce) : ce = e[20];
  const ae = ce,
    de = jZi(le, ae, ae);
  if (de !== k) {
    w(de);
    const pt = o.find(mt => mt.id === de);
    de !== void 0 && pt !== void 0 && JBn(pt) && S(de);
  }
  let ue;
  e[21] !== n.manager || e[22] !== i ? (ue = () => n.manager.getGroup(i)?.tabs.find(X$n)?.id, e[21] = n.manager, e[22] = i, e[23] = ue) : ue = e[23];
  const pe = ue,
    me = jZi(le, pe, pe);
  let fe;
  e[24] !== n.manager ? (fe = () => n.manager.getAllTabs().length, e[24] = n.manager, e[25] = fe) : fe = e[25];
  const be = fe,
    ge = jZi(le, be, be);
  let _e;
  e[26] !== n.profile || e[27] !== ge ? (_e = n.profile.showsRootLeadingIcon(ge), e[26] = n.profile, e[27] = ge, e[28] = _e) : _e = e[28];
  const Ee = !_e,
    ye = Mjb();
  let Te;
  e[29] !== y || e[30] !== Ee || e[31] !== n || e[32] !== A || e[33] !== i || e[34] !== Y || e[35] !== X || e[36] !== r.header || e[37] !== ye || e[38] !== o || e[39] !== me || e[40] !== O ? (Te = pt => {
    const mt = gn => n.recordCloseIntent({
        paneId: i,
        tabId: pt.id,
        intent: gn
      }),
      bt = ye?.get(pt.id),
      It = bt === void 0 ? void 0 : hNe(deo, {
        label: bt
      }),
      Et = pt.id === me,
      Tt = () => n.pinConversationTab(pt.id),
      Gt = {
        ...LAv(Et, Tt),
        ...(Et ? {
          contextMenuTrailing: hNe(vl.Section, {
            children: hNe(vl.Item, {
              onSelect: Tt,
              children: "Keep Open"
            })
          })
        } : {})
      },
      jt = o.find(gn => gn.id === pt.id),
      Ft = ZYw({
        header: jt,
        projectAgentId: n.projectAgentId,
        tabId: pt.id
      }),
      Wt = oBb(JYw(Ft, r.header)),
      nn = jt === void 0 || !JBn(jt) || A.has(jt.id) ? void 0 : y === pt.id ? {
        mode: "editing",
        initialValue: jt.name.value.trim() || n.getConversationLabel(pt.id),
        maxLength: rjs,
        onCommit: gn => {
          S(void 0), pjb({
            pendingLabels: I.current,
            tabId: pt.id,
            newName: gn,
            setLabel: Tn => n.manager.setLabel({
              groupId: i,
              tabId: pt.id,
              label: Tn
            }),
            getRestoredLabel: () => n.getConversationLabel(pt.id),
            rename: () => O(jt, gn)
          });
        },
        onCancel: () => S(void 0)
      } : {
        mode: "idle",
        onRequestEdit: () => S(pt.id)
      };
    if (Ft.kind === "parent") return {
      leadingIcon: Y,
      hideIcon: Ee,
      suffixIcon: X,
      suffix: It,
      onActivate: () => {
        n.markConversationRead(pt.id);
      },
      onCloseIntent: mt,
      labelEdit: nn,
      ...Wt
    };
    const tn = {
      suffix: It,
      onActivate: () => {
        n.markConversationRead(pt.id), n.trackThreadOpened(pt.id, "tab_click", !1, !1);
      },
      onCloseIntent: mt,
      labelEdit: Et ? void 0 : nn,
      ...Gt,
      ...Wt
    };
    switch (Ft.kind) {
      case "side_chat":
      case "child_thread":
        return {
          leadingIcon: hNe(V7v, {
            header: Ft.header
          }),
          ...tn
        };
      case "unresolved":
        return {
          leadingIcon: hNe(eXw, {}),
          ...tn
        };
      default:
        QL(Ft);
    }
  }, e[29] = y, e[30] = Ee, e[31] = n, e[32] = A, e[33] = i, e[34] = Y, e[35] = X, e[36] = r.header, e[37] = ye, e[38] = o, e[39] = me, e[40] = O, e[41] = Te) : Te = e[41];
  const Ce = Te;
  let De;
  e[42] !== Ce ? (De = pt => ({
    ...Ce(pt),
    onActivate: void 0,
    onDoubleClick: void 0,
    labelEdit: void 0,
    readOnly: !0
  }), e[42] = Ce, e[43] = De) : De = e[43];
  const Re = De;
  let Me, Fe;
  e[44] !== u || e[45] !== de ? (Me = () => {
    de !== void 0 && u?.(de);
  }, Fe = [u, de], e[44] = u, e[45] = de, e[46] = Me, e[47] = Fe) : (Me = e[46], Fe = e[47]), tZI(Me, Fe);
  let we;
  e[48] !== n.manager ? (we = () => n.manager.getAllTabs().map(RZI).join("\0"), e[48] = n.manager, e[49] = we) : we = e[49];
  const $e = we,
    Le = jZi(le, $e, $e);
  let qe;
  e[50] !== Le ? (qe = new Set(Le ? Le.split("\0") : []), e[50] = Le, e[51] = qe) : qe = e[51];
  const Ue = qe;
  let Pe;
  e[52] === Symbol.for("react.memo_cache_sentinel") ? (Pe = {
    className: "glass-78zum5 glass-1qjc9v5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-h8yej3 glass-euugli glass-5yr21d"
  }, e[52] = Pe) : Pe = e[52];
  const Oe = Pe,
    Je = _l("glass_project_hide_new_agent");
  let it;
  e[53] !== s || e[54] !== g || e[55] !== n || e[56] !== Je || e[57] !== Ue || e[58] !== i || e[59] !== r.header || e[60] !== _ ? (it = n.profile.canCreateThreads && !Je || s.some(pt => !Ue.has(pt.id)) ? hNe(DZI, {
    conversationHeaders: s,
    inert: g,
    instance: n,
    openTabIds: Ue,
    paneId: i,
    pinned: _,
    rootHeader: r.header
  }) : void 0, e[53] = s, e[54] = g, e[55] = n, e[56] = Je, e[57] = Ue, e[58] = i, e[59] = r.header, e[60] = _, e[61] = it) : it = e[61];
  const rt = it,
    Ke = _ && rt !== void 0,
    nt = Oe.className;
  let ze;
  e[62] !== d ? (ze = d === void 0 ? void 0 : () => d(!0), e[62] = d, e[63] = ze) : ze = e[63];
  let ct;
  e[64] !== d ? (ct = d === void 0 ? void 0 : () => d(!1), e[64] = d, e[65] = ct) : ct = e[65];
  const ht = Oe.style,
    xe = _ ? void 0 : rt;
  let lt;
  e[66] === Symbol.for("react.memo_cache_sentinel") ? (lt = D("glass.agentPanel.chatTabsAriaLabel", "Chats"), e[66] = lt) : lt = e[66];
  const He = g ? Re : Ce;
  let Ne;
  e[67] !== f || e[68] !== xe || e[69] !== He ? (Ne = hNe(Q$n.Tabs, {
    actions: xe,
    activeSelectionFallbackTabId: null,
    appendDropIndicator: f,
    ariaLabel: lt,
    getTabPresentation: He,
    scopeActionsToVisibleTabs: !0,
    tabWidth: "content"
  }), e[67] = f, e[68] = xe, e[69] = He, e[70] = Ne) : Ne = e[70];
  let tt;
  e[71] !== a || e[72] !== ze || e[73] !== ct || e[74] !== Ne ? (tt = Qru("div", {
    className: nt,
    onPointerEnter: ze,
    onPointerLeave: ct,
    style: ht,
    children: [a, Ne]
  }), e[71] = a, e[72] = ze, e[73] = ct, e[74] = Ne, e[75] = tt) : tt = e[75];
  let ot;
  e[76] !== se || e[77] !== rt || e[78] !== Ke || e[79] !== l ? (ot = Ke || se && l !== void 0 ? Qru(Q$n.TrailingSection, {
    children: [Ke ? rt : null, se ? l : null]
  }) : null, e[76] = se, e[77] = rt, e[78] = Ke, e[79] = l, e[80] = ot) : ot = e[80];
  let gt;
  return e[81] !== P || e[82] !== tt || e[83] !== ot ? (gt = Qru(Q$n.Bar, {
    onScrollableChange: b,
    rightInsetPx: 0,
    children: [tt, ot]
  }, P), e[81] = P, e[82] = tt, e[83] = ot, e[84] = gt) : gt = e[84], gt;
}
function RZI(t) {
  return t.id;
}
function PZI(t) {
  return t?.data.projectIcon;
}
function MZI(t) {
  return t?.data.projectAppearance;
}
function DZI(t) {
  const e = kHb(47),
    {
      conversationHeaders: n,
      inert: i,
      instance: r,
      openTabIds: s,
      paneId: o,
      pinned: a,
      rootHeader: l
    } = t,
    c = _l("glass_project_hide_new_agent"),
    u = r.profile.canCreateThreads && !c;
  let d;
  e[0] !== u || e[1] !== r.profile.isProject ? (d = u ? D("glass.agentPanel.newAgent", "New Agent") : r.profile.isProject ? D("glass.agentPanel.openAgent", "Open Agent") : D("glass.agentPanel.openSubagent", "Open Subagent"), e[0] = u, e[1] = r.profile.isProject, e[2] = d) : d = e[2];
  const h = d,
    p = Op(fJg);
  let f;
  e[3] !== r.profile.canCreateThreads || e[4] !== c || e[5] !== l ? (f = Peo({
    isProjectAgent: r.profile.canCreateThreads,
    parentAgentReference: {
      header: l
    },
    newAgentHidden: c
  }), e[3] = r.profile.canCreateThreads, e[4] = c, e[5] = l, e[6] = f) : f = e[6];
  const g = f,
    _ = Qe(fC);
  let b;
  e[7] !== g || e[8] !== _ || e[9] !== p ? (b = () => g && _.contextMatchesRules(wl.AGENT_WORKSPACE, wHb) ? p : void 0, e[7] = g, e[8] = _, e[9] = p, e[10] = b) : b = e[10];
  const y = b;
  let S;
  e[11] !== n ? (S = new Map(n.map(NZI)), e[11] = n, e[12] = S) : S = e[12];
  const k = S;
  let w;
  if (e[13] !== n || e[14] !== r || e[15] !== s) {
    let G;
    e[17] !== s ? (G = Q => !s.has(Q.id), e[17] = s, e[18] = G) : G = e[18];
    let Y;
    e[19] !== r ? (Y = Q => ({
      id: Q.id,
      label: r.getConversationLabel(Q.id)
    }), e[19] = r, e[20] = Y) : Y = e[20], w = n.filter(G).map(Y), e[13] = n, e[14] = r, e[15] = s, e[16] = w;
  } else w = e[16];
  const T = w;
  let I;
  e[21] !== r || e[22] !== o ? (I = () => {
    r.createThread({
      paneId: o,
      source: "pane_plus_menu"
    }).catch(Sr);
  }, e[21] = r, e[22] = o, e[23] = I) : I = e[23];
  const A = I;
  let P;
  e[24] !== r || e[25] !== o ? (P = G => {
    r.openConversation(G, {
      paneId: o,
      source: "reopen_menu",
      permanence: "permanent"
    });
  }, e[24] = r, e[25] = o, e[26] = P) : P = e[26];
  const M = P;
  if (!g && T.length === 0) return null;
  const N = a ? "ghost" : "text";
  let O;
  e[27] !== i ? (O = i ? {
    "aria-disabled": !0,
    tabIndex: -1
  } : {}, e[27] = i, e[28] = O) : O = e[28];
  let U;
  e[29] !== h || e[30] !== N || e[31] !== O ? (U = hNe(co, {
    "aria-label": h,
    "data-component": "new-project-pane-tab",
    icon: "plus",
    size: "md",
    iconSize: "base",
    variant: N,
    ...O
  }), e[29] = h, e[30] = N, e[31] = O, e[32] = U) : U = e[32];
  const j = U;
  if (i) return j;
  let $;
  e[33] !== k ? ($ = G => k.get(G), e[33] = k, e[34] = $) : $ = e[34];
  let H;
  e[35] !== M ? (H = G => M(G.id), e[35] = M, e[36] = H) : H = e[36];
  const W = g ? A : void 0;
  let z;
  e[37] === Symbol.for("react.memo_cache_sentinel") ? (z = D("glass.agentPanel.searchAgents", "Search agents"), e[37] = z) : z = e[37];
  let K;
  return e[38] !== h || e[39] !== T || e[40] !== y || e[41] !== p || e[42] !== $ || e[43] !== H || e[44] !== W || e[45] !== j ? (K = hNe(kZI, {
    addTabLabel: h,
    getSubagentHeader: $,
    getTriggerShortcut: y,
    newSubagentShortcut: p,
    onAddSubagentTab: H,
    onCreateSubagentTab: W,
    searchPlaceholder: z,
    subagentEntries: T,
    trigger: j
  }), e[38] = h, e[39] = T, e[40] = y, e[41] = p, e[42] = $, e[43] = H, e[44] = W, e[45] = j, e[46] = K) : K = e[46], K;
}
function NZI(t) {
  return [t.id, t];
}
import { jsx as Mre, jsxs as Zru } from "./react-runtime/react/esm-jsx-runtime-production.js";
var LZI = t => {},
  OZI = {
    kind: "loading"
  };
function FZI(t) {
  const e = Hmt(4),
    {
      agentId: n,
      rootAgentId: i,
      rootAgentReference: r
    } = t,
    s = r?.header.id === i ? r : void 0,
    o = n === i,
    a = tq(o || s === void 0 ? void 0 : n);
  if (s === void 0) return OZI;
  let l;
  return e[0] !== a || e[1] !== o || e[2] !== s ? (l = o ? {
    kind: "ready",
    agentReference: s
  } : a, e[0] = a, e[1] = o, e[2] = s, e[3] = l) : l = e[3], l;
}
function BZI(t, e) {
  const n = Hmt(18),
    i = t.instance,
    r = i.panes.tilingManager;
  let s;
  n[0] !== r ? (s = T => {
    const I = r.subscribe("panel-focused", T),
      A = r.subscribe("layout-changed", T);
    return () => {
      I(), A();
    };
  }, n[0] = r, n[1] = s) : s = n[1];
  const o = s;
  let a;
  n[2] !== e || n[3] !== r.focusedPanelId ? (a = () => (r.focusedPanelId ?? Nmt) === e, n[2] = e, n[3] = r.focusedPanelId, n[4] = a) : a = n[4];
  const l = a,
    u = $ru(o, l, l) && t.host.isFocused !== !1;
  let d;
  n[5] !== i ? (d = T => {
    const I = i.onDidChangePromptFocusPane(T);
    return () => I.dispose();
  }, n[5] = i, n[6] = d) : d = n[6];
  const h = d;
  let p;
  n[7] !== i.promptFocusPaneId || n[8] !== e ? (p = () => i.promptFocusPaneId === e, n[7] = i.promptFocusPaneId, n[8] = e, n[9] = p) : p = n[9];
  const f = p,
    g = $ru(h, f, f);
  let _;
  n[10] !== i || n[11] !== e ? (_ = () => {
    i.consumePromptFocus(e);
  }, n[10] = i, n[11] = e, n[12] = _) : _ = n[12];
  const b = _,
    y = AQI(),
    S = e === Nmt ? y : void 0,
    k = g || !i.profile.isProject && u;
  let w;
  return n[13] !== u || n[14] !== b || n[15] !== S || n[16] !== k ? (w = {
    conversationSidecar: S,
    focusPromptOnActivate: k,
    isFocusedPane: u,
    onPromptFocusSettled: b
  }, n[13] = u, n[14] = b, n[15] = S, n[16] = k, n[17] = w) : w = n[17], w;
}
function UZI(t) {
  const e = Hmt(4),
    {
      instance: n,
      paneId: i
    } = t,
    r = RQI(),
    s = NQI(n.manager, i);
  if (s === void 0 || r === void 0) return null;
  let o;
  return e[0] !== s || e[1] !== i || e[2] !== r ? (o = Mre(jZI, {
    activeConversationId: s,
    paneId: i,
    surface: r
  }), e[0] = s, e[1] = i, e[2] = r, e[3] = o) : o = e[3], o;
}