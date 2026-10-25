function Asx(t, e) {
  const n = new Map();
  for (const i of e) for (const r of i.headers) n.set(r.id, r);
  return [...t.transientState.pinnedAgentIds].map(i => n.get(i)).filter(i => i !== void 0).sort((i, r) => pWg(i, r, t.settings.sortAgentsBy, t.agentPrPeeker));
}
function Rsx(t, e, n) {
  if (e !== "source") return n;
  const i = new Set(AFs(t.settings.filter.show, t.policy.sourceFilterAvailability).map(Xeo));
  return n.filter(r => i.has(r.id));
}
function ZGb(t) {
  return t.filter(e => {
    if (e.isOwnedByDifferentTeamMember !== !0) return !0;
    const n = e.sharedProjectRootId?.value;
    return (n === void 0 || n === "") && !jf(e);
  });
}
function Psx(t, e, n, i, r) {
  const s = t.settings.sectionOrderByGroupBy[r] ?? [],
    o = i ? tl_(n, s) : [],
    a = t.settings.sortGroupsBy,
    l = e.map(u => u.id),
    c = i ? a === "updated" ? wsx(e).map(u => u.id) : ePC(l, o) : l;
  return {
    allSectionIds: n,
    effectiveSortGroupsBy: a,
    orderedSectionIds: c,
    persistedSectionOrder: o
  };
}
function JGb(t) {
  const e = Btn(t.settings.groupBy),
    n = M$g(e),
    i = t7l(t.policy.hideTeammateProjectSessions ? ZGb(t.headers) : t.headers).filter(H => !iRn(H)),
    r = i.filter(jf),
    s = t.policy.projectAgentsEnabled ? aTs(r, "updated") : Csx,
    o = new Set(r.map(H => H.id)),
    a = i.filter(H => !o.has(H.id)),
    l = QGb(Hsu, t.policy.projectAgentsSectionLabel, s),
    c = t.policy.projectAgentsEnabled ? eto(t, [l], {
      pinnedAgentIds: t.transientState.pinnedAgentIds
    }) : [],
    u = c[0] ?? {
      ...l,
      headers: []
    },
    d = t.policy.projectPinningEnabled ? {
      ...u,
      headers: xsx(t, u.headers)
    } : u,
    h = s7l(a),
    p = W$0(h, t.sidebarProjects),
    f = vsx(p, t.removedProjects),
    g = Isx(f, t.settings.removedSectionIds),
    _ = eto(t, g, {
      pinnedAgentIds: t.transientState.pinnedAgentIds
    }),
    b = eto(t, p, {
      pinnedAgentIds: t.transientState.pinnedAgentIds
    }),
    y = Esx(t, e),
    S = $su({
      ...y,
      filteredSections: _,
      sortAgentsBy: t.settings.sortAgentsBy
    }),
    k = Asx(t, [...(t.policy.projectPinningEnabled ? c : Tsx), ...b]),
    w = CWg(S, t.transientState.pinnedAgentIds),
    T = t.policy.archiveToggleEnabled && S4n(t.settings.filter.show) === "archived",
    I = !lOi(t.settings.filter.show, t.policy.archiveToggleEnabled);
  let A = w;
  if (I) {
    const H = eto(t, g, {
        filterSettings: {
          show: T ? [...dKe, "archived"] : [...dKe]
        },
        pinnedAgentIds: t.transientState.pinnedAgentIds
      }),
      W = CWg($su({
        ...y,
        filteredSections: H,
        sortAgentsBy: t.settings.sortAgentsBy
      }), t.transientState.pinnedAgentIds);
    A = ysx(Rsx(t, e, W), w, !0);
  }
  const P = n ? A : Crx(A),
    M = n ? zrx({
      ...y,
      filteredSections: g
    }) : [],
    N = Psx(t, P, M, n, e),
    O = new Map(P.map(H => [H.id, H])),
    U = N.orderedSectionIds.flatMap(H => {
      const W = O.get(H);
      return W ? [W] : [];
    }),
    j = QGb(QZi, "Pinned", k),
    $ = Wsu({
      pinned: k.length > 0 ? [j] : [],
      projects: t.policy.projectAgentsEnabled ? [d] : [],
      unpinned: U
    }, t.policy.projectPinningEnabled);
  return {
    isWorkspaceSectionReorderEnabled: n,
    hasActiveSidebarFilter: I,
    projectAgentHeaders: s,
    sections: g,
    filteredProjectAgentSections: c,
    displayProjectAgentsSection: d,
    filteredGroupedContent: S,
    pinnedAgentHeaders: k,
    visibleUnpinnedSections: P,
    orderedUnpinnedGroupedContent: U,
    semanticSections: $,
    sectionOrder: N
  };
}
var eqb = new Set(),
  tqb = [];
function Msx(t) {
  const e = Xix(38),
    {
      selectedAgentId: n,
      sidebarSettings: i
    } = t,
    r = Qe(tg),
    s = HWi(),
    o = Asu(),
    a = cre(),
    l = zu(a.agents),
    c = _l("cloud_team_projects"),
    u = Jeo(l),
    d = pre(),
    p = Qix(!0, !d) ? l : tqb,
    f = jYv(p);
  let g;
  e[0] !== p || e[1] !== c ? (g = c ? ZGb(p) : p, e[0] = p, e[1] = c, e[2] = g) : g = e[2];
  const _ = g,
    b = _.length === p.length ? p : _;
  let y;
  e[3] !== f || e[4] !== b ? (y = MYe(b, f), e[3] = f, e[4] = b, e[5] = y) : y = e[5];
  const S = y,
    k = csx(S, i, eqb, f, s.set),
    w = A7l(),
    T = cN();
  let I;
  e: {
    if (s.set.size === 0) {
      let Y;
      e[6] !== f ? (Y = MYe({
        pinnedPreviewHeaders: tqb,
        pinnedUnreadCount: 0
      }, f), e[6] = f, e[7] = Y) : Y = e[7], I = Y;
      break e;
    }
    let G;
    if (e[8] !== w || e[9] !== S || e[10] !== o || e[11] !== f || e[12] !== T || e[13] !== s.list || e[14] !== s.set || e[15] !== n || e[16] !== i.filter || e[17] !== u || e[18] !== r) {
      const Y = s7l(S),
        Q = Psu({
          sections: Y,
          hiddenAgentIds: eqb,
          filterSettings: i.filter,
          draftPolicy: o,
          draftMembership: void 0,
          workspaceMetadataService: r,
          pinnedAgentIds: s.set,
          sourceFilterAvailability: u,
          agentPrPeeker: w
        }),
        X = new Map();
      t: for (const ie of Q) for (const re of ie.headers) if (s.set.has(re.id) && (X.set(re.id, re), X.size === s.set.size)) break t;
      const ee = [];
      let te = 0;
      for (const ie of s.list) {
        if (ie === n) continue;
        const re = X.get(ie);
        re !== void 0 && (ee.push(re), Isu({
          header: re,
          selectedAgentId: n,
          now: T
        }) && te++);
      }
      G = MYe({
        pinnedPreviewHeaders: ee,
        pinnedUnreadCount: te
      }, f), e[8] = w, e[9] = S, e[10] = o, e[11] = f, e[12] = T, e[13] = s.list, e[14] = s.set, e[15] = n, e[16] = i.filter, e[17] = u, e[18] = r, e[19] = G;
    } else G = e[19];
    I = G;
  }
  const {
    pinnedPreviewHeaders: A,
    pinnedUnreadCount: P
  } = I;
  let M, N;
  if (e[20] !== T || e[21] !== s.set || e[22] !== n || e[23] !== k) {
    M = [], N = [];
    for (const G of k) s.set.has(G.id) || Isu({
      header: G,
      selectedAgentId: n,
      now: T
    }) && (G.status.value === "in_progress" ? M.push(G) : G.status.value === "done" && N.push(G));
    M.sort(Nsx), N.sort(Dsx), e[20] = T, e[21] = s.set, e[22] = n, e[23] = k, e[24] = M, e[25] = N;
  } else M = e[24], N = e[25];
  const O = M.length + N.length;
  let U;
  e[26] !== M || e[27] !== O || e[28] !== N ? (U = {
    inProgressAgents: M,
    unreadDoneAgents: N,
    unreadCount: O
  }, e[26] = M, e[27] = O, e[28] = N, e[29] = U) : U = e[29];
  const {
      inProgressAgents: j,
      unreadDoneAgents: $,
      unreadCount: H
    } = U,
    W = H > 0 || A.length > 0,
    z = H + P > 0;
  let K;
  return e[30] !== S || e[31] !== f || e[32] !== j || e[33] !== A || e[34] !== W || e[35] !== z || e[36] !== $ ? (K = {
    allAgentHeaders: S,
    agentFieldsTick: f,
    pinnedPreviewHeaders: A,
    inProgressAgents: j,
    unreadDoneAgents: $,
    previewHasContent: W,
    showUnreadBadge: z
  }, e[30] = S, e[31] = f, e[32] = j, e[33] = A, e[34] = W, e[35] = z, e[36] = $, e[37] = K) : K = e[37], K;
}
function Dsx(t, e) {
  return e.lastUpdatedAt.value - t.lastUpdatedAt.value;
}
function Nsx(t, e) {
  return e.lastUpdatedAt.value - t.lastUpdatedAt.value;
}
import { jsx as ZZi } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Lsx(t) {
  const e = Pex(30),
    {
      sidebarSettings: n,
      selectedAgentId: i,
      onSelectAgent: r,
      onMarkAgentRead: s,
      onArchiveAgent: o,
      tooltipPlacement: a,
      tooltipSameAxisOnly: l
    } = t,
    {
      label: c,
      shortcut: u,
      sidebarVisible: d,
      buttonProps: h
    } = hWb(),
    p = n.subtitle.prState,
    [f, g] = uWb(!1),
    [_, b] = uWb(d);
  if (_ !== d) {
    const z = _ && !d;
    b(d), z && g(!1);
  }
  let y;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (y = () => {
    g(!0);
  }, e[0] = y) : y = e[0];
  const S = y;
  let k;
  e[1] !== i || e[2] !== n ? (k = {
    selectedAgentId: i,
    sidebarSettings: n
  }, e[1] = i, e[2] = n, e[3] = k) : k = e[3];
  const {
    agentFieldsTick: w,
    allAgentHeaders: T,
    inProgressAgents: I,
    pinnedPreviewHeaders: A,
    previewHasContent: P,
    showUnreadBadge: M,
    unreadDoneAgents: N
  } = Msx(k);
  let O;
  e[4] !== h || e[5] !== M ? (O = ZZi(co, {
    ...h,
    badge: M,
    onMouseLeave: S
  }), e[4] = h, e[5] = M, e[6] = O) : O = e[6];
  const U = O;
  if (!P) {
    let z;
    e[7] !== c || e[8] !== u ? (z = ZZi(to, {
      shortcut: u,
      title: c
    }), e[7] = c, e[8] = u, e[9] = z) : z = e[9];
    let K;
    return e[10] !== U || e[11] !== z || e[12] !== a || e[13] !== l ? (K = ZZi(Cs, {
      content: z,
      placement: a,
      sameAxisOnly: l,
      children: U
    }), e[10] = U, e[11] = z, e[12] = a, e[13] = l, e[14] = K) : K = e[14], K;
  }
  let j;
  e[15] !== w || e[16] !== T || e[17] !== I || e[18] !== o || e[19] !== s || e[20] !== r || e[21] !== A || e[22] !== i || e[23] !== p || e[24] !== N ? (j = z => ZZi(Vix, {
    agentFieldsTick: w,
    allAgentHeaders: T,
    inProgressAgents: I,
    onArchiveAgent: o,
    onClose: z,
    onMarkAgentRead: s,
    onSelectAgent: r,
    pinnedAgents: A,
    selectedAgentId: i,
    showTrailingPr: p,
    unreadDoneAgents: N
  }), e[15] = w, e[16] = T, e[17] = I, e[18] = o, e[19] = s, e[20] = r, e[21] = A, e[22] = i, e[23] = p, e[24] = N, e[25] = j) : j = e[25];
  const $ = j,
    H = !f || d || !P;
  let W;
  return e[26] !== U || e[27] !== $ || e[28] !== H ? (W = ZZi(vB, {
    closeDelay: 150,
    content: $,
    "data-sidebar-agent-preview-hover-card": "",
    disabled: H,
    maxHeight: 320,
    offset: 4,
    placement: "bottom-start",
    scrollbarVisibility: "never",
    width: 254,
    children: U
  }), e[26] = U, e[27] = $, e[28] = H, e[29] = W) : W = e[29], W;
}
import { jsx as Gsu } from "./react-runtime/react/esm-jsx-runtime-production.js";
function nqb(t) {
  const e = ZJI(13),
    {
      sidebarSettings: n,
      selectedAgentId: i,
      onSearchClick: r,
      onSelectAgent: s,
      onMarkAgentRead: o,
      onArchiveAgent: a,
      tooltipPlacement: l,
      tooltipSameAxisOnly: c
    } = t;
  let u;
  e[0] !== a || e[1] !== o || e[2] !== s || e[3] !== i || e[4] !== n || e[5] !== l || e[6] !== c ? (u = Gsu(Lsx, {
    onArchiveAgent: a,
    onMarkAgentRead: o,
    onSelectAgent: s,
    selectedAgentId: i,
    sidebarSettings: n,
    tooltipPlacement: l,
    tooltipSameAxisOnly: c
  }), e[0] = a, e[1] = o, e[2] = s, e[3] = i, e[4] = n, e[5] = l, e[6] = c, e[7] = u) : u = e[7];
  let d;
  return e[8] !== r || e[9] !== u || e[10] !== l || e[11] !== c ? (d = Gsu(bne, {
    children: Gsu(lWb, {
      onSearchClick: r,
      toggle: u,
      tooltipPlacement: l,
      tooltipSameAxisOnly: c
    })
  }), e[8] = r, e[9] = u, e[10] = l, e[11] = c, e[12] = d) : d = e[12], d;
}
m7n();
import { jsx as qsu } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Osx(t) {
  const e = QJI(13),
    {
      enabled: n,
      sidebarSettings: i,
      selectedAgentId: r,
      onSearchClick: s,
      onSelectAgent: o,
      onMarkAgentRead: a,
      onArchiveAgent: l
    } = t,
    c = JS(),
    {
      sidebarVisible: u,
      sidebarOverlayMode: d
    } = WM(c, Fsx),
    p = r$s(!u || d);
  if (!n || !p.mounted) return null;
  let f;
  e[0] !== l || e[1] !== a || e[2] !== s || e[3] !== o || e[4] !== r || e[5] !== i ? (f = qsu(nqb, {
    onArchiveAgent: l,
    onMarkAgentRead: a,
    onSearchClick: s,
    onSelectAgent: o,
    selectedAgentId: r,
    sidebarSettings: i,
    tooltipPlacement: "bottom",
    tooltipSameAxisOnly: !0
  }), e[0] = l, e[1] = a, e[2] = s, e[3] = o, e[4] = r, e[5] = i, e[6] = f) : f = e[6];
  let g;
  e[7] !== p || e[8] !== f ? (g = qsu(dj_, {
    handoff: p,
    children: f
  }), e[7] = p, e[8] = f, e[9] = g) : g = e[9];
  let _;
  return e[10] !== p.exiting || e[11] !== g ? (_ = qsu(XJI, {
    exiting: p.exiting,
    children: g
  }), e[10] = p.exiting, e[11] = g, e[12] = _) : _ = e[12], _;
}
function Fsx(t) {
  return {
    sidebarVisible: t.sidebarVisible,
    sidebarOverlayMode: t.sidebarOverlayMode
  };
}
E(), lp();
import { c as Bsx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Usx } from "./react-runtime/react/esm-jsx-runtime-production.js";
function jsx(t) {
  const e = Bsx(13),
    {
      origin: n,
      currentLabel: i,
      onNavigate: r
    } = t;
  let s;
  e[0] !== r ? (s = d => h => {
    h.preventDefault(), r(d);
  }, e[0] = r, e[1] = s) : s = e[1];
  const o = s;
  let a;
  e[2] !== o || e[3] !== n.returnView || e[4] !== n.workflowName || e[5] !== n.workflowUuid ? (a = n.returnView.kind === "automation-runs" && n.workflowUuid !== "" ? [{
    href: "#automation",
    label: n.workflowName || "Untitled",
    onClick: o({
      kind: "edit",
      automationId: n.workflowUuid
    })
  }, {
    href: "#runs",
    label: "Runs",
    onClick: o(n.returnView)
  }] : [{
    href: "#runs",
    label: "Runs",
    onClick: o(n.returnView)
  }], e[2] = o, e[3] = n.returnView, e[4] = n.workflowName, e[5] = n.workflowUuid, e[6] = a) : a = e[6];
  const l = a;
  let c;
  e[7] !== o ? (c = o({
    kind: "list",
    tab: "mine"
  }), e[7] = o, e[8] = c) : c = e[8];
  let u;
  return e[9] !== i || e[10] !== l || e[11] !== c ? (u = Usx(kVt, {
    currentLabel: i,
    onRootClick: c,
    parents: l
  }), e[9] = i, e[10] = l, e[11] = c, e[12] = u) : u = e[12], u;
}
zPc(), E(), zPc();
import { jsx as $sx } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Hsx({
  panelViewMode: t,
  isTilesetModeActive: e,
  editorPanelVisible: n,
  editorPanelDisallowed: i,
  displayedConversationAgentReference: r,
  agentId: s,
  workspace: o,
  handoff: a
}) {
  return r === void 0 ? void 0 : t === "agent" && !e && (!n || a.exiting) && !i ? $sx(YDT, {
    agentId: s,
    agentReference: r,
    handoff: a,
    workspace: o
  }) : void 0;
}
m7n(), E(), Rt(), nf(), F0(), krn();
import { c as NHn } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as Wsx, useLayoutEffect as Gsx, useState as iqb } from "./react-runtime/react/esm-index-production.js";
m7n();
import { jsx as Tq, Fragment as qsx, jsxs as zsu } from "./react-runtime/react/esm-jsx-runtime-production.js";
var zsx = {
    WebkitAppRegion: "drag"
  },
  Vsx = {
    WebkitAppRegion: "no-drag"
  },
  Ksx = {
    WebkitAppRegion: "drag",
    minWidth: MGI
  },
  JZi = {
    scrollArea: {
      kzQI83: "glass-1iyjqo2",
      kmuXW: "glass-s83m0k",
      kCS8Yb: "glass-1t1x2f9",
      k7Eaqz: "glass-euugli",
      kLKAdn: "glass-exx8yu",
      kGO01o: "glass-18d9i69",
      kwRFfy: "glass-spvr14",
      kZCmMZ: "glass-1uxnm1j",
      $$css: !0
    },
    scrollAreaWithSystemButtons: {
      kZCmMZ: "glass-1qdp5ne",
      $$css: !0
    },
    centerTrack: {
      k1xSpc: "glass-78zum5",
      kzQI83: "glass-1iyjqo2",
      kmuXW: "glass-s83m0k",
      kCS8Yb: "glass-1t1x2f9",
      k7Eaqz: "glass-euugli",
      kGNEyG: "glass-6s0dn4",
      kSGwAc: "glass-kh2ocl",
      kOIVth: "glass-ehausa",
      kLKAdn: "glass-exx8yu",
      kGO01o: "glass-18d9i69",
      kwRFfy: "glass-9t0j85",
      kZCmMZ: "glass-a3ehpa",
      k63SB2: "glass-20ajya",
      $$css: !0
    },
    centerTrackWithSystemButtons: {
      kZCmMZ: "glass-v853mj",
      $$css: !0
    }
  };
function Qon(t) {
  const e = NHn(8),
    {
      children: n,
      exiting: i,
      forceMount: r,
      glide: s,
      shrinkable: o
    } = t;
  if (!n && !r) return null;
  let a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    0: {
      className: "glass-3nfvp2 glass-1c4vz4f glass-2lah0s glass-dl72j9 glass-ezivpi glass-193iq5w glass-amitd3 glass-6s0dn4 glass-p7wgfo glass-67bb7w"
    },
    1: {
      className: "glass-3nfvp2 glass-1c4vz4f glass-dl72j9 glass-ezivpi glass-193iq5w glass-amitd3 glass-6s0dn4 glass-p7wgfo glass-67bb7w glass-s83m0k glass-euugli"
    }
  }, e[0] = a) : a = e[0];
  const l = a[!!o << 0],
    c = i ?? !1;
  let u;
  e[1] !== c ? (u = s$s(c), e[1] = c, e[2] = u) : u = e[2];
  let d;
  return e[3] !== n || e[4] !== s || e[5] !== l || e[6] !== u ? (d = Tq("div", {
    ...l,
    "data-component": "top-bar-control-cluster",
    "data-glide": s,
    ...u,
    style: Vsx,
    children: n
  }), e[3] = n, e[4] = s, e[5] = l, e[6] = u, e[7] = d) : d = e[7], d;
}
function rqb() {
  const t = NHn(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = Tq("div", {
    "aria-hidden": "true",
    "data-component": "top-bar-drag-lane",
    className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-kh2ocl",
    style: Ksx
  }), t[0] = e) : e = t[0], e;
}
function Ysx(t) {
  const e = NHn(8),
    {
      onTargetsChange: n
    } = t,
    [i, r] = iqb(null),
    [s, o] = iqb(null);
  let a, l;
  e[0] !== i || e[1] !== n || e[2] !== s ? (a = () => {
    if (!(i === null || s === null)) return n({
      leading: i,
      trailing: s
    }), () => {
      n(null);
    };
  }, l = [i, s, n], e[0] = i, e[1] = n, e[2] = s, e[3] = a, e[4] = l) : (a = e[3], l = e[4]), Gsx(a, l);
  let c, u;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (c = Tq(Qon, {
    forceMount: !0,
    glide: "start",
    shrinkable: !0,
    children: Tq("div", {
      className: "glass-78zum5 glass-euugli glass-6s0dn4 glass-ehausa",
      "data-top-bar-portal-target": "leading",
      ref: r
    })
  }), u = Tq(rqb, {}), e[5] = c, e[6] = u) : (c = e[5], u = e[6]);
  let d;
  return e[7] === Symbol.for("react.memo_cache_sentinel") ? (d = zsu(qsx, {
    children: [c, u, Tq(Qon, {
      forceMount: !0,
      glide: "end",
      children: Tq("div", {
        className: "glass-78zum5 glass-euugli glass-6s0dn4 glass-ehausa",
        "data-top-bar-portal-target": "trailing",
        ref: o
      })
    })]
  }), e[7] = d) : d = e[7], d;
}
function Xsx(t) {
  const e = NHn(22),
    {
      center: n,
      hideAgentChrome: i,
      showAgentSystemActions: r
    } = t;
  if (n.kind === "tabs") {
    const o = r && JZi.scrollAreaWithSystemButtons;
    let a;
    e[0] !== o ? (a = [JZi.scrollArea, o], e[0] = o, e[1] = a) : a = e[1];
    const l = i ? null : n.leading;
    let c;
    e[2] !== l ? (c = Tq(Qon, {
      glide: "start",
      shrinkable: !0,
      children: l
    }), e[2] = l, e[3] = c) : c = e[3];
    let u;
    return e[4] !== a || e[5] !== c ? (u = Tq(Uf, {
      direction: "horizontal",
      rootStyle: a,
      scrollbarVisibility: "never",
      children: c
    }), e[4] = a, e[5] = c, e[6] = u) : u = e[6], u;
  }
  if (i) return null;
  const s = r && JZi.centerTrackWithSystemButtons;
  switch (n.kind) {
    case "toolbar":
      {
        let o;
        e[7] !== s ? (o = Ma(JZi.centerTrack, s), e[7] = s, e[8] = o) : o = e[8];
        let a;
        e[9] !== n.leading ? (a = Tq(Qon, {
          glide: "start",
          shrinkable: !0,
          children: n.leading
        }), e[9] = n.leading, e[10] = a) : a = e[10];
        let l;
        e[11] === Symbol.for("react.memo_cache_sentinel") ? (l = Tq(rqb, {}), e[11] = l) : l = e[11];
        let c;
        return e[12] !== o || e[13] !== a ? (c = zsu("div", {
          ...o,
          "data-component": "top-bar-center-track",
          children: [a, l]
        }), e[12] = o, e[13] = a, e[14] = c) : c = e[14], c;
      }
    case "portal":
      {
        let o;
        e[15] !== s ? (o = Ma(JZi.centerTrack, s), e[15] = s, e[16] = o) : o = e[16];
        let a;
        e[17] !== n.onTargetsChange ? (a = Tq(Ysx, {
          onTargetsChange: n.onTargetsChange
        }), e[17] = n.onTargetsChange, e[18] = a) : a = e[18];
        let l;
        return e[19] !== o || e[20] !== a ? (l = Tq("div", {
          ...o,
          "data-component": "top-bar-center-track",
          children: a
        }), e[19] = o, e[20] = a, e[21] = l) : l = e[21], l;
      }
    default:
      return n;
  }
}
function Qsx(t) {
  const e = NHn(4),
    {
      sidebarVisible: n,
      sidebarOverlayMode: i,
      hideAgentChrome: r
    } = t,
    s = !n || i,
    o = r$s(s),
    a = o.exiting && !r;
  let l;
  return e[0] !== a || e[1] !== o || e[2] !== s ? (l = {
    showSystemLayout: s,
    handoff: o,
    exiting: a
  }, e[0] = a, e[1] = o, e[2] = s, e[3] = l) : l = e[3], l;
}
var Zsx = Wsx(function (e) {
  const n = NHn(36),
    {
      hideAgentChrome: i,
      sidebarSettings: r,
      selectedAgentId: s,
      onSearchClick: o,
      onSelectAgent: a,
      onMarkAgentRead: l,
      onArchiveAgent: c,
      leftActions: u,
      rightActions: d,
      center: h
    } = e,
    p = JS(),
    {
      sidebarVisible: f,
      sidebarOverlayMode: g
    } = WM(p, Jsx);
  let _;
  n[0] !== i || n[1] !== g || n[2] !== f ? (_ = {
    sidebarVisible: f,
    sidebarOverlayMode: g,
    hideAgentChrome: i
  }, n[0] = i, n[1] = g, n[2] = f, n[3] = _) : _ = n[3];
  const {
      showSystemLayout: b,
      handoff: y,
      exiting: S
    } = Qsx(_),
    k = b && !i;
  let w;
  n[4] === Symbol.for("react.memo_cache_sentinel") ? (w = {
    hideWhenFullscreen: !0
  }, n[4] = w) : w = n[4];
  const T = YGi(b, w),
    I = !i || k || T,
    A = b && !T;
  let P;
  n[5] === Symbol.for("react.memo_cache_sentinel") ? (P = {
    0: {
      className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-1amy1kp"
    },
    2: {
      className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-qtp20y glass-b3r6kr"
    },
    1: {
      className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-1amy1kp glass-1yw7bfm"
    },
    3: {
      className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-qtp20y glass-b3r6kr glass-1yw7bfm"
    }
  }, n[5] = P) : P = n[5];
  const M = P[!I << 1 | !!A << 0],
    N = k || void 0;
  let O;
  n[6] !== b ? (O = Tq(Srn, {
    enabled: b
  }), n[6] = b, n[7] = O) : O = n[7];
  let U;
  n[8] !== c || n[9] !== l || n[10] !== o || n[11] !== a || n[12] !== s || n[13] !== k || n[14] !== r || n[15] !== S || n[16] !== y ? (U = (k || S) && Tq(Qon, {
    exiting: S,
    glide: "start",
    children: Tq(dj_, {
      handoff: y,
      children: Tq(nqb, {
        onArchiveAgent: c,
        onMarkAgentRead: l,
        onSearchClick: o,
        onSelectAgent: a,
        selectedAgentId: s,
        sidebarSettings: r
      })
    })
  }), n[8] = c, n[9] = l, n[10] = o, n[11] = a, n[12] = s, n[13] = k, n[14] = r, n[15] = S, n[16] = y, n[17] = U) : U = n[17];
  let j;
  n[18] !== i || n[19] !== u ? (j = !i && u ? Tq(Qon, {
    glide: "start",
    shrinkable: !0,
    children: u
  }) : null, n[18] = i, n[19] = u, n[20] = j) : j = n[20];
  let $;
  n[21] !== h || n[22] !== i || n[23] !== k ? ($ = Tq(Xsx, {
    center: h,
    hideAgentChrome: i,
    showAgentSystemActions: k
  }), n[21] = h, n[22] = i, n[23] = k, n[24] = $) : $ = n[24];
  let H;
  n[25] !== i || n[26] !== d ? (H = !i && d ? Tq("div", {
    className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-8x9d4c glass-1ytqjkd",
    "data-glide": "end",
    children: Tq(Qon, {
      glide: "end",
      children: d
    })
  }) : null, n[25] = i, n[26] = d, n[27] = H) : H = n[27];
  let W;
  return n[28] !== H || n[29] !== M || n[30] !== N || n[31] !== O || n[32] !== U || n[33] !== j || n[34] !== $ ? (W = zsu("div", {
    ...M,
    "data-component": "content-pane-top-bar",
    "data-show-system-buttons": N,
    style: zsx,
    children: [O, U, j, $, H]
  }), n[28] = H, n[29] = M, n[30] = N, n[31] = O, n[32] = U, n[33] = j, n[34] = $, n[35] = W) : W = n[35], W;
});
function Jsx(t) {
  return {
    sidebarVisible: t.sidebarVisible,
    sidebarOverlayMode: t.sidebarOverlayMode
  };
}
K2t(), E(), lp(), kt();
import { c as eox } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as tto, useRef as LHn, useState as tox } from "./react-runtime/react/esm-index-production.js";
Vze(), Ss(), Yy(), Av(), y7(), HM(), E(), T1e();
import { c as nox } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as iox, useRef as rox } from "./react-runtime/react/esm-index-production.js";
function sqb(t, e) {
  const n = nox(4),
    i = YO(t),
    r = rox(i);
  let s, o;
  n[0] !== e || n[1] !== i ? (s = () => {
    i !== r.current && (r.current = i, e());
  }, o = [e, i], n[0] = e, n[1] = i, n[2] = s, n[3] = o) : (s = n[2], o = n[3]), iox(s, o);
}
Yn(), ax(), e3e();
import { jsx as oqb } from "./react-runtime/react/esm-jsx-runtime-production.js";
var sox = eYt("plugins").view;
function oox(t) {
  const e = eox(34),
    {
      defaultUsageAgentHeader: n,
      toolbarPortalNode: i
    } = t,
    {
      authId: r
    } = fN(),
    s = r.length > 0,
    o = ADe(r, s),
    a = LKe("customize_default_manage_tab", "tab", o, r);
  let l;
  e[0] !== a ? (l = Xi0(a), e[0] = a, e[1] = l) : l = e[1];
  let c;
  e[2] !== l.view ? (c = {
    ...l.view,
    scope: eal
  }, e[2] = l.view, e[3] = c) : c = e[3];
  const u = c,
    d = u.tab !== sox.tab,
    h = Qe(SEe),
    p = Qe(Zr),
    f = Qe(Y_),
    g = Qe(fC),
    _ = Qe(_n);
  let b;
  e[4] !== _ ? (b = aFb(_), e[4] = _, e[5] = b) : b = e[5];
  const y = b,
    [S, k] = tox(u),
    w = LHn(!1),
    T = LHn(u.tab),
    I = LHn(!1),
    A = LHn(null),
    P = LHn(void 0),
    M = LHn(void 0);
  let N;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (N = () => {
    const ae = P.current,
      de = M.current;
    return ae === void 0 || de === void 0 ? !1 : (M.current = void 0, ae(de), de.kind === "manage" && (T.current = de.tab), !0);
  }, e[6] = N) : N = e[6];
  const O = N;
  let U, j;
  e[7] !== h ? (U = () => {
    const ae = () => {
      const ue = h.consumePendingCustomizeNavigation();
      ue !== void 0 && (w.current = !0, I.current = !0, k(ue.view), M.current = ue.view, O());
    };
    ae();
    const de = h.onDidRequestCustomizeNavigation(ae);
    return () => {
      de.dispose();
    };
  }, j = [h, O], e[7] = h, e[8] = U, e[9] = j) : (U = e[8], j = e[9]), tto(U, j);
  let $;
  e[10] !== h ? ($ = ae => {
    w.current = !0, k(ae), h.pushCustomizeStep(ae);
  }, e[10] = h, e[11] = $) : $ = e[11];
  const H = $;
  let W;
  e[12] !== p ? (W = ae => {
    if (I.current) return;
    I.current = !0;
    const ue = (ae.target instanceof Element ? ae.target.closest("[data-customize-manage-tab-id]") : null)?.dataset.customizeManageTabId,
      pe = T.current;
    ue !== void 0 && ue !== pe && p.trackEvent("customize.default_tab_first_switch", {
      openedTab: pe,
      selectedTab: ue
    });
  }, e[12] = p, e[13] = W) : W = e[13];
  const z = W;
  let K;
  e[14] === Symbol.for("react.memo_cache_sentinel") ? (K = ae => {
    P.current = ae, ae !== void 0 && O();
  }, e[14] = K) : K = e[14];
  const G = K;
  let Y, Q;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? (Y = () => () => {
    P.current = void 0;
  }, Q = [], e[15] = Y, e[16] = Q) : (Y = e[15], Q = e[16]), tto(Y, Q);
  let X, ee;
  e[17] !== u || e[18] !== d ? (X = () => {
    if (!w.current) {
      if (!d) {
        M.current = void 0, T.current = "plugins";
        return;
      }
      M.current = u, O();
    }
  }, ee = [u, d, O], e[17] = u, e[18] = d, e[19] = X, e[20] = ee) : (X = e[19], ee = e[20]), tto(X, ee);
  let te, ie;
  e[21] !== S.kind || e[22] !== g ? (te = () => (g.setContext(Dxt.key, S.kind !== "detail"), () => {
    g.setContext(Dxt.key, !1);
  }), ie = [S.kind, g], e[21] = S.kind, e[22] = g, e[23] = te, e[24] = ie) : (te = e[23], ie = e[24]), tto(te, ie);
  let re;
  e[25] === Symbol.for("react.memo_cache_sentinel") ? (re = () => {
    A.current?.focusSearch();
  }, e[25] = re) : re = e[25];
  const se = re;
  sqb(f.focusCustomizeSearchRequest, se);
  const oe = i ?? null;
  let le;
  e[26] !== y || e[27] !== n || e[28] !== H || e[29] !== oe ? (le = oqb(I4b, {
    services: y,
    defaultUsageAgentHeader: n,
    breadcrumbNode: oe,
    onCustomizeViewChange: H,
    onNavigateToViewChange: G,
    viewHandleRef: A
  }), e[26] = y, e[27] = n, e[28] = H, e[29] = oe, e[30] = le) : le = e[30];
  let ce;
  return e[31] !== z || e[32] !== le ? (ce = oqb("div", {
    className: "glass-78zum5 glass-dt5ytf glass-2lwn1j glass-euugli glass-h8yej3 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-6ikm8r glass-10wlt62",
    onClickCapture: z,
    children: le
  }), e[31] = z, e[32] = le, e[33] = ce) : ce = e[33], ce;
}
E(), lp();
import { c as aox } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as lox } from "./react-runtime/react/esm-jsx-runtime-production.js";
function cox(t) {
  const e = aox(24),
    {
      origin: n,
      currentLabel: i,
      onNavigate: r
    } = t;
  let s;
  e[0] !== r ? (s = _ => b => {
    b.preventDefault(), r(_);
  }, e[0] = r, e[1] = s) : s = e[1];
  const o = s;
  let a;
  e[2] !== n.taskId ? (a = _ => n.taskId !== void 0 ? {
    kind: "local-task",
    taskId: n.taskId,
    tab: _
  } : {
    kind: "local-list"
  }, e[2] = n.taskId, e[3] = a) : a = e[3];
  const l = a;
  let c;
  e[4] !== o ? (c = o({
    kind: "local-list"
  }), e[4] = o, e[5] = c) : c = e[5];
  let u;
  e[6] !== n.taskName ? (u = n.taskName?.trim() || "Scheduled Task", e[6] = n.taskName, e[7] = u) : u = e[7];
  let d;
  e[8] !== o || e[9] !== l ? (d = o(l("details")), e[8] = o, e[9] = l, e[10] = d) : d = e[10];
  let h;
  e[11] !== u || e[12] !== d ? (h = {
    href: "#scheduled-task",
    label: u,
    onClick: d
  }, e[11] = u, e[12] = d, e[13] = h) : h = e[13];
  let p;
  e[14] !== o || e[15] !== l ? (p = {
    href: "#runs",
    label: "Runs",
    onClick: o(l("runs"))
  }, e[14] = o, e[15] = l, e[16] = p) : p = e[16];
  let f;
  e[17] !== h || e[18] !== p ? (f = [h, p], e[17] = h, e[18] = p, e[19] = f) : f = e[19];
  let g;
  return e[20] !== i || e[21] !== c || e[22] !== f ? (g = lox(kVt, {
    currentLabel: i,
    onRootClick: c,
    parents: f
  }), e[20] = i, e[21] = c, e[22] = f, e[23] = g) : g = e[23], g;
}
E(), Rt(), nf(), zx(), Yn(), Dp();
import { c as uox } from "./react-runtime/react/esm-compiler-runtime-production.js";
E();
var aqb = {
    "data-topbar-cta": ""
  },
  QNt = {
    root: {
      k1xSpc: "glass-3nfvp2",
      kGNEyG: "glass-6s0dn4",
      kmuXW: "glass-2lah0s",
      kB7OPa: "glass-9f619",
      kZKoxP: "glass-17n66dt",
      kLKAdn: "glass-1gv78wz",
      kwRFfy: "glass-196pc8s",
      kGO01o: "glass-1cea8gx",
      kZCmMZ: "glass-22095l",
      kEafiO: "glass-972fbf",
      kWqL5O: "glass-gfja2r",
      kt9PQ7: "glass-1qhh985",
      kZ1KPB: "glass-yj58a3",
      kPef9Z: "glass-1ejq31n",
      kSWEuD: "glass-11pwa6s",
      kfdmCh: "glass-1sy0etr",
      k4WBpm: "glass-1b16gh4",
      kLZC3w: "glass-1b4hy2t",
      k26BEO: "glass-1ws9gjp",
      kL6WhQ: "glass-1tnzt7h",
      kaZRDh: "glass-1pjslub",
      kaIpWk: "glass-1043rbw",
      kWkggS: "glass-jbqb8w glass-qjnua1",
      kMwMTN: "glass-1wd3ewq",
      kMv6JI: "glass-jb2p0i",
      kGuDYH: "glass-y5h43f",
      kLWn49: "glass-37zpob",
      khDVqt: "glass-uxw1ft",
      kkrTdU: "glass-1ypdohk",
      kY4cRS: "glass-lvsv26",
      k1ekBW: "glass-15406qy",
      kIyJzY: "glass-7pq1vu",
      kAMwcw: "glass-6ekqhr",
      kMeerF: "glass-q65fj5",
      k3XXqK: "glass-9v5kkp",
      kjBf7l: "glass-1725o6r",
      kInvED: "glass-1agwx5t",
      $$css: !0
    },
    gapSm: {
      kOIVth: "glass-137clkk",
      $$css: !0
    },
    gapMd: {
      kOIVth: "glass-11twubx",
      $$css: !0
    },
    fade: {
      kSiTet: "glass-byyjgo glass-1my45l",
      k1ekBW: "glass-19991ni",
      kIyJzY: "glass-7pq1vu",
      kAMwcw: "glass-6ekqhr",
      $$css: !0
    }
  };
import { jsx as lqb, jsxs as dox } from "./react-runtime/react/esm-jsx-runtime-production.js";
var hox = {
  "glass--default-marker": "glass--default-marker",
  $$css: !0
};
function cqb() {
  const t = uox(7),
    e = Qe(iu);
  let n;
  t[0] !== e ? (n = () => {
    e.executeCommand(ths, {
      source: "topbar_cta_button"
    });
  }, t[0] = e, t[1] = n) : n = t[1];
  const i = n;
  let r;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (r = Ma(hox, QNt.root, QNt.gapSm), t[2] = r) : r = t[2];
  let s;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (s = lqb("span", {
    ...Ma(QNt.fade),
    children: "IDE"
  }), t[3] = s) : s = t[3];
  let o;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (o = lqb($t, {
    "aria-hidden": !0,
    className: Ma(QNt.fade).className,
    name: "arrow-right-up",
    size: 12
  }), t[4] = o) : o = t[4];
  let a;
  return t[5] !== i ? (a = dox("button", {
    ...r,
    ...aqb,
    "aria-label": "IDE",
    "data-component": "open-editor-window-cta",
    onClick: i,
    type: "button",
    children: [s, o]
  }), t[5] = i, t[6] = a) : a = t[6], a;
}
JB_(), E(), Av(), k1(), Yn(), ax(), Ddt();
import { c as pox } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useContext as mox, useLayoutEffect as uqb } from "./react-runtime/react/esm-index-production.js";
function fox(t) {
  const e = pox(24),
    {
      available: n,
      tilesetsController: i,
      tilesetNavKeybindingConsumerService: r
    } = t,
    s = Qe(fC),
    o = mox(TYe),
    a = n && !o;
  let l;
  e[0] !== i ? (l = A => {
    const {
      direction: P
    } = A;
    i?.focusAdjacentTile(P);
  }, e[0] = i, e[1] = l) : l = e[1];
  const c = l;
  let u;
  e[2] !== i ? (u = () => {
    i?.focusNextTile();
  }, e[2] = i, e[3] = u) : u = e[3];
  const d = u;
  let h;
  e[4] !== i ? (h = () => {
    i?.focusPreviousTile();
  }, e[4] = i, e[5] = h) : h = e[5];
  const p = h;
  let f;
  e[6] !== i ? (f = A => {
    i?.closeFocusedTile(A ? {
      entrypoint: A.entrypoint,
      keybinding: A.keybinding
    } : void 0);
  }, e[6] = i, e[7] = f) : f = e[7];
  const g = f;
  let _;
  e[8] !== a ? (_ = {
    enabled: a
  }, e[8] = a, e[9] = _) : _ = e[9], du("focusAdjacentTileRequested", c, _);
  let b;
  e[10] !== a ? (b = {
    enabled: a
  }, e[10] = a, e[11] = b) : b = e[11], du("focusNextTileRequested", d, b);
  let y;
  e[12] !== a ? (y = {
    enabled: a
  }, e[12] = a, e[13] = y) : y = e[13], du("focusPreviousTileRequested", p, y);
  let S;
  e[14] !== a ? (S = {
    enabled: a
  }, e[14] = a, e[15] = S) : S = e[15], du("removeFocusedTileFromTilesetRequested", g, S);
  let k, w;
  e[16] !== a || e[17] !== s ? (w = () => (s.setContext(n3i.key, a), () => {
    s.deleteContext(n3i.key);
  }), k = [s, a], e[16] = a, e[17] = s, e[18] = k, e[19] = w) : (k = e[18], w = e[19]), uqb(w, k);
  let T, I;
  return e[20] !== a || e[21] !== r ? (T = () => {
    if (r) return r.setContext(Ule.key, a), () => {
      r.deleteContext(Ule.key);
    };
  }, I = [r, a], e[20] = a, e[21] = r, e[22] = T, e[23] = I) : (T = e[22], I = e[23]), uqb(T, I), null;
}
E();
import { c as gox } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { forwardRef as vox } from "./react-runtime/react/esm-index-production.js";
import { jsx as _ox } from "./react-runtime/react/esm-jsx-runtime-production.js";
var box = vox(function (e, n) {
  const i = gox(22);
  let r, s, o, a, l;
  i[0] !== e ? ({
    label: s,
    onClick: o,
    className: r,
    style: l,
    ...a
  } = e, i[0] = e, i[1] = r, i[2] = s, i[3] = o, i[4] = a, i[5] = l) : (r = i[1], s = i[2], o = i[3], a = i[4], l = i[5]);
  let c;
  i[6] !== o ? (c = S => {
    S.stopPropagation(), o();
  }, i[6] = o, i[7] = c) : c = i[7];
  const u = c;
  let d;
  i[8] === Symbol.for("react.memo_cache_sentinel") ? (d = {
    className: "glass-1c4vz4f glass-2lah0s glass-dl72j9 glass-v5sl7z glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-1b4hy2t glass-1ws9gjp glass-1tnzt7h glass-1pjslub glass-2u8bby glass-16im8ez glass-jbqb8w glass-19aaqeu glass-7gh5u8 glass-jb2p0i glass-11wthnw glass-1pd3egz glass-1ja60sm glass-vu1jfw glass-uxw1ft glass-ujl8zx glass-iadvvt glass-1ypdohk glass-t3l3uh glass-g3p6pi glass-6tor67 glass-q65fj5 glass-9v5kkp glass-1725o6r glass-103ni3b"
  }, i[8] = d) : d = i[8];
  const h = d;
  let p;
  i[9] !== r ? (p = r?.trim(), i[9] = r, i[10] = p) : p = i[10];
  let f;
  i[11] !== p ? (f = [h.className, p].filter(Boolean), i[11] = p, i[12] = f) : f = i[12];
  const g = f.join(" ");
  let _;
  i[13] !== l ? (_ = h.style === void 0 ? l : {
    ...h.style,
    ...l
  }, i[13] = l, i[14] = _) : _ = i[14];
  const b = _;
  let y;
  return i[15] !== u || i[16] !== s || i[17] !== n || i[18] !== a || i[19] !== g || i[20] !== b ? (y = _ox("button", {
    ...a,
    ...h,
    className: g,
    "data-component": "running-session-cloud-setup-title-cta",
    onClick: u,
    ref: n,
    style: b,
    type: "button",
    children: s
  }), i[15] = u, i[16] = s, i[17] = n, i[18] = a, i[19] = g, i[20] = b, i[21] = y) : y = i[21], y;
});
E(), Rt(), Lt();
import { c as yox } from "./react-runtime/react/esm-compiler-runtime-production.js";
Bm(), Tce(), Uk(), F0(), m7n(), E(), Rt(), nf(), Adt();