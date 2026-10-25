function $1x(t, e) {
  const n = SYb(11),
    i = t ? "list" : "closed";
  let r;
  n[0] !== i ? (r = {
    kind: i
  }, n[0] = i, n[1] = r) : r = n[1];
  const [s, o] = F1x(r),
    a = O1x(void 0);
  let l, c;
  n[2] === Symbol.for("react.memo_cache_sentinel") ? (l = () => () => {
    a.current !== void 0 && (Ut.cancelAnimationFrame(a.current), a.current = void 0);
  }, c = [], n[2] = l, n[3] = c) : (l = n[2], c = n[3]), L1x(l, c);
  const u = s.kind === "closing" || s.kind === "opening";
  (s.kind === "closing" || s.kind === "opening") && s.shape !== e && o({
    kind: t ? "list" : "closed"
  });
  const d = e !== "none" && (!t || u),
    h = t || s.kind === "closing";
  let p;
  n[4] !== e ? (p = _ => {
    if (a.current !== void 0 && (Ut.cancelAnimationFrame(a.current), a.current = void 0), !(e.startsWith("clips:") && !Ut.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
      o({
        kind: _ ? "closed" : "list"
      });
      return;
    }
    if (_) {
      o({
        kind: "closing",
        shape: e
      }), a.current = Ut.requestAnimationFrame(() => {
        a.current = void 0, o(W1x);
      });
      return;
    }
    o({
      kind: "opening",
      shape: e
    });
  }, n[4] = e, n[5] = p) : p = n[5];
  let f;
  n[6] === Symbol.for("react.memo_cache_sentinel") ? (f = _ => {
    _.propertyName === "height" && _.target instanceof Element && _.target.parentElement === _.currentTarget && o(H1x);
  }, n[6] = f) : f = n[6];
  let g;
  return n[7] !== d || n[8] !== h || n[9] !== p ? (g = {
    active: d,
    clipsExpanded: h,
    onCollapsedChange: p,
    onTransitionEnd: f
  }, n[7] = d, n[8] = h, n[9] = p, n[10] = g) : g = n[10], g;
}
function H1x(t) {
  return t.kind === "opening" ? {
    kind: "list"
  } : t;
}
function W1x(t) {
  return t.kind === "closing" ? {
    kind: "closed"
  } : t;
}
function G1x(t) {
  const e = SYb(12),
    {
      before: n,
      kept: i,
      expanded: r
    } = t;
  let s;
  e[0] !== n || e[1] !== r ? (s = n !== void 0 ? MJi(Qkn, {
    expanded: r,
    children: MJi("div", {
      className: "glass-78zum5 glass-dt5ytf glass-euugli glass-w0glu8",
      children: n
    })
  }) : null, e[0] = n, e[1] = r, e[2] = s) : s = e[2];
  let o;
  if (e[3] !== r || e[4] !== i) {
    let l;
    e[6] !== r || e[7] !== i.length ? (l = (c, u) => {
      const {
        row: d,
        after: h
      } = c;
      return kYb(N1x, {
        children: [MJi("div", {
          ...{
            0: {},
            1: {
              className: "glass-w0glu8"
            }
          }[(h === void 0 && u < i.length - 1) << 0],
          "data-sidebar-selected-static-row": "",
          children: d
        }), h !== void 0 ? MJi(Qkn, {
          expanded: r,
          children: MJi("div", {
            ...{
              0: {
                className: "glass-78zum5 glass-dt5ytf glass-euugli glass-vmskwd"
              },
              1: {
                className: "glass-78zum5 glass-dt5ytf glass-euugli glass-vmskwd glass-w0glu8"
              }
            }[(u < i.length - 1) << 0],
            children: h
          })
        }) : null]
      }, u);
    }, e[6] = r, e[7] = i.length, e[8] = l) : l = e[8], o = i.map(l), e[3] = r, e[4] = i, e[5] = o;
  } else o = e[5];
  let a;
  return e[9] !== s || e[10] !== o ? (a = kYb(B1x, {
    children: [s, o]
  }), e[9] = s, e[10] = o, e[11] = a) : a = e[11], a;
}
import { jsx as MS, Fragment as Sau, jsxs as fNe } from "./react-runtime/react/esm-jsx-runtime-production.js";
var q1x = {
    "dot-grid-loader": {
      element: MS(swe, {
        color: "secondary",
        shape: "sine_3x3",
        size: "xs",
        syncAnimationInstanceKey: "glass-sidebar-section-dot-grid-loader"
      })
    }
  },
  z1x = {
    opacity: .4
  },
  V1x = {
    borderRadius: "var(--cursor-radius-base)"
  },
  K1x = "glass--default-marker",
  Y1x = "var(--ui-sidebar-action-icon-size, var(--cursor-spacing-3-25))",
  wYb = {
    emptySectionHintRoot: {
      kGNEyG: "glass-1cy8zhl",
      k63SB2: "glass-1yl5bsf",
      $$css: !0
    },
    emptySectionHintIcon: {
      keoZOQ: "glass-1k5org8",
      $$css: !0
    }
  },
  X1x = {
    root: wYb.emptySectionHintRoot,
    iconWrapper: wYb.emptySectionHintIcon
  };
function CYb(t) {
  const e = YHn(2),
    {
      label: n
    } = t;
  let i;
  return e[0] !== n ? (i = MS(oHt, {
    children: MS(Brt, {
      children: MS(cwe, {
        disabled: !0,
        reserveIconSpace: !0,
        stylexStyles: X1x,
        tone: "muted",
        children: n
      })
    })
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function TYb(t, e, n) {
  for (const i of e) i.status === "rejected" && t.error(n, i.reason);
}
function EYb({
  batchError: t,
  headers: e,
  logService: n,
  onArchive: i,
  onArchiveAgents: r,
  options: s,
  rowError: o
}) {
  if (e.length !== 0) {
    if (r) {
      Promise.resolve(r(e, s)).catch(a => {
        n.error(t, a);
      });
      return;
    }
    i && Promise.allSettled(e.map(a => Promise.resolve(i(a, "context_menu")))).then(a => {
      TYb(n, a, o);
    });
  }
}
function IYb({
  forcedVisibleCount: t,
  headers: e,
  initialMaxVisible: n,
  onShowMore: i,
  renderEntry: r,
  showMoreHighlighted: s
}) {
  return MS(Tvi, {
    followScrollOnShowMore: !0,
    forcedVisibleCount: t,
    initialMaxVisible: n,
    maxVisible: NAt,
    moreLabel: NCs,
    onShowMore: i,
    showMoreHighlighted: s,
    totalCount: e.length,
    children: o => e.slice(0, o.effectiveVisible).map(r)
  });
}
function xYb(t) {
  return typeof t == "object" && "element" in t ? q1x[t.element] : t ?? RNn;
}
function Q1x(t) {
  const e = YHn(5),
    {
      expanded: n,
      icon: i
    } = t;
  let r;
  e[0] !== n || e[1] !== i ? (r = typeof i == "object" && "element" in i ? i.element : MS($t, {
    color: "tertiary",
    name: typeof i == "string" ? i : n ? i.expanded : i.folded,
    size: Y1x
  }), e[0] = n, e[1] = i, e[2] = r) : r = e[2];
  let s;
  return e[3] !== r ? (s = MS("span", {
    className: "glass-3nfvp2 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-pxtc9w glass-mbbc8j",
    "aria-hidden": !0,
    "data-sidebar-group-label-section-icon": "",
    children: r
  }), e[3] = r, e[4] = s) : s = e[4], s;
}
function Yto(t) {
  const e = YHn(9),
    {
      active: n,
      boundary: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    0: {
      className: "glass-10l6tqk glass-3m8u43 glass-u96u03 glass-1vjfegm glass-qtp20y glass-dj266r glass-dt55o3 glass-at24cr glass-dpwr4b glass-78zum5 glass-6s0dn4 glass-47corl glass-1ey2m1c"
    },
    1: {
      className: "glass-10l6tqk glass-3m8u43 glass-u96u03 glass-1vjfegm glass-qtp20y glass-dj266r glass-dt55o3 glass-at24cr glass-dpwr4b glass-78zum5 glass-6s0dn4 glass-47corl glass-13vifvy"
    }
  }, e[0] = r) : r = e[0];
  const s = r[(i === "before") << 0];
  let o;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    0: {
      className: "glass-jyxbwm glass-h8yej3 glass-1i4c3av glass-e9l21v glass-g01cxk"
    },
    1: {
      className: "glass-jyxbwm glass-h8yej3 glass-1i4c3av glass-e9l21v glass-1hc1fzr"
    }
  }, e[1] = o) : o = e[1];
  const a = o[!!n << 0],
    l = n ? "true" : void 0;
  let c;
  e[2] !== a || e[3] !== l ? (c = MS("div", {
    ...a,
    "data-active": l
  }), e[2] = a, e[3] = l, e[4] = c) : c = e[4];
  let u;
  return e[5] !== i || e[6] !== s || e[7] !== c ? (u = MS("div", {
    ...s,
    "aria-hidden": !0,
    "data-boundary": i,
    children: c
  }), e[5] = i, e[6] = s, e[7] = c, e[8] = u) : u = e[8], u;
}
function Z1x(t) {
  const n = t.replace(/[\\/]+$/, "").split(/[\\/]/).filter(Boolean);
  return n[n.length - 1] ?? t;
}
function J1x(t, e) {
  return t === e ? !0 : t === void 0 || e === void 0 ? !1 : t.id === e.id && t.name === e.name && t.lastUsedAt === e.lastUsedAt && t.remoteAuthority === e.remoteAuthority && t.displayPath === e.displayPath && t.workspaceIdentifier === e.workspaceIdentifier;
}
function eSx(t) {
  const e = YHn(310),
    {
      section: n,
      selectedAgentId: i,
      committedSelectedAgentId: r,
      currentAgentId: s,
      keepVisibleAgentIds: o,
      openWorkspaceTargets: a,
      onOpenWorkspaceInNewWindow: l,
      onRemoveProject: c,
      onEditWorkspace: u,
      rowHandlers: d,
      onArchiveAgents: h,
      onNewAgentInWorkspace: p,
      onNewAgentInWorkspaceInNewWindow: f,
      forcedVisibleCount: g,
      showMoreHighlighted: _,
      pinnedAgentIds: b,
      getAgentPresentation: y,
      projectIdsWithRunningSubagents: S,
      metadataDisplayOptions: k,
      initialMaxVisible: w,
      isCollapsible: T,
      collapsedOverride: I,
      onSectionCollapsedChange: A,
      sidebarGroupConcealedProps: P,
      getTilesetOtherAgentsCount: M,
      isTilesetLinkedHoverAgent: N,
      isTilesetPeerOfActiveAgent: O,
      presentation: U,
      dropIndicatorBeforeActive: j,
      dropIndicatorAfterActive: $,
      agentDropTargetEnabled: H,
      labelActionOptions: W,
      hostsBucketNewAgentAction: z,
      emptyContent: K,
      trailingContent: G,
      renderAgentRowChildren: Y,
      getAgentRowIsActive: Q
    } = t,
    X = T === void 0 ? !0 : T,
    ee = H === void 0 ? !0 : H,
    te = z === void 0 ? !1 : z,
    ie = U.layout,
    re = Qe(tg),
    se = Qe(Lc),
    oe = gyx(),
    le = oe?.handle;
  let ce;
  e[0] !== n.id ? (ce = new Gac(n.id), e[0] = n.id, e[1] = ce) : ce = e[1];
  const ae = ce;
  let de;
  e[2] !== n.id ? (de = OXw(n.id), e[2] = n.id, e[3] = de) : de = e[3];
  const ue = !ee;
  let pe;
  e[4] !== ae || e[5] !== de || e[6] !== ue ? (pe = {
    id: de,
    data: ae,
    disabled: ue
  }, e[4] = ae, e[5] = de, e[6] = ue, e[7] = pe) : pe = e[7];
  const {
      setNodeRef: me
    } = EZt(pe),
    fe = oe?.setNodeRef ?? null;
  let be;
  e[8] !== me || e[9] !== fe ? (be = [fe, me], e[8] = me, e[9] = fe, e[10] = be) : be = e[10];
  const ge = H6(be),
    _e = ee ? n.id : void 0,
    Ee = oe?.isDragging || void 0;
  let ye;
  e[11] !== ge ? (ye = bo => {
    ge?.(bo);
  }, e[11] = ge, e[12] = ye) : ye = e[12];
  const Te = oe?.isDragging ? z1x : void 0,
    Ce = P?.style;
  let De;
  e[13] !== Te || e[14] !== Ce ? (De = {
    ...V1x,
    ...Te,
    ...Ce
  }, e[13] = Te, e[14] = Ce, e[15] = De) : De = e[15];
  let Re;
  e[16] !== _e || e[17] !== Ee || e[18] !== ye || e[19] !== De ? (Re = {
    "data-agent-drop-section-id": _e,
    "data-dragging": Ee,
    ref: ye,
    style: De
  }, e[16] = _e, e[17] = Ee, e[18] = ye, e[19] = De, e[20] = Re) : Re = e[20];
  const Me = Re,
    Fe = sSx,
    $e = X ? !(I ?? !1) : !0,
    Le = n.headers.length === 0 && K !== void 0,
    qe = Le && $e ? void 0 : W?.actions,
    Ue = _l("glass_chat_switch_post_paint_commit"),
    Pe = Tyx(i),
    Oe = Ue ? Pe : i;
  let Je;
  e[21] !== o || e[22] !== Oe || e[23] !== n.headers ? (Je = U1x(n.headers, [Oe, ...(o ?? [])]), e[21] = o, e[22] = Oe, e[23] = n.headers, e[24] = Je) : Je = e[24];
  const it = Je,
    rt = G !== void 0;
  let Ke;
  e[25] !== it || e[26] !== rt ? (Ke = j1x(it, rt), e[25] = it, e[26] = rt, e[27] = Ke) : Ke = e[27];
  const {
      active: nt,
      clipsExpanded: ze,
      onCollapsedChange: ct,
      onTransitionEnd: ht
    } = $1x($e, Ke),
    xe = nt ? it : void 0;
  let lt;
  e[28] !== n.id ? (lt = n.id.startsWith("__environment_"), e[28] = n.id, e[29] = lt) : lt = e[29];
  const He = lt,
    Ne = n.kind === "synthetic";
  let tt;
  e[30] !== n.subtitle ? (tt = n.subtitle?.trim(), e[30] = n.subtitle, e[31] = tt) : tt = e[31];
  const ot = tt,
    gt = ot !== void 0 && ot.length > 0 ? ot : void 0,
    pt = Ne && gt !== void 0;
  let mt;
  e[32] !== p || e[33] !== f || e[34] !== n ? (mt = bo => {
    if (bo.stopPropagation(), pau(bo) && f) {
      bo.preventDefault(), f(n);
      return;
    }
    p?.(n);
  }, e[32] = p, e[33] = f, e[34] = n, e[35] = mt) : mt = e[35];
  const bt = mt,
    Et = p && (!Ne || He || te),
    Tt = te ? "New Agent" : `New Agent in ${n.displayName}`;
  let Gt;
  e[36] !== bt || e[37] !== Tt || e[38] !== le || e[39] !== Et ? (Gt = Et ? MS(Cs, {
    content: MS(to, {
      title: Tt
    }),
    offset: 6,
    children: MS(co, {
      "aria-label": "New Agent",
      tone: "tertiary",
      icon: "plus",
      onClick: bt,
      onPointerDown: le ? Fe : void 0,
      size: "sm"
    })
  }) : null, e[36] = bt, e[37] = Tt, e[38] = le, e[39] = Et, e[40] = Gt) : Gt = e[40];
  const jt = Gt;
  let Ft;
  e[41] !== jt ? (Ft = jt ? MS("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-g01cxk glass-dikaed glass-1euntei glass-47corl glass-1nz6h37 glass-bt4iw",
    "data-sidebar-group-label-new-agent-action": "",
    children: jt
  }) : null, e[41] = jt, e[42] = Ft) : Ft = e[42];
  const Wt = Ft;
  let nn;
  e[43] !== qe ? (nn = bo => bo || qe ? fNe(Sau, {
    children: [bo, qe]
  }) : null, e[43] = qe, e[44] = nn) : nn = e[44];
  const tn = nn;
  let gn, Tn, In;
  if (e[45] !== jt || e[46] !== Wt || e[47] !== tn || e[48] !== qe || e[49] !== U.trailingSectionIcon || e[50] !== n.sectionIcon || e[51] !== $e || e[52] !== le) {
    const bo = tn(jt);
    let cp;
    e[56] !== Wt || e[57] !== tn || e[58] !== qe || e[59] !== U.trailingSectionIcon || e[60] !== n.sectionIcon || e[61] !== $e ? (cp = U.trailingSectionIcon ? fNe(Sau, {
      children: [qe, Wt, MS(Q1x, {
        expanded: $e,
        icon: xYb(n.sectionIcon)
      })]
    }) : tn(Wt), e[56] = Wt, e[57] = tn, e[58] = qe, e[59] = U.trailingSectionIcon, e[60] = n.sectionIcon, e[61] = $e, e[62] = cp) : cp = e[62], gn = cp;
    let Ag;
    e[63] !== le ? (Ag = jv => le && jv ? MS("div", {
      className: "glass-jp7ctv",
      onPointerDown: Fe,
      role: "presentation",
      children: jv
    }) : jv, e[63] = le, e[64] = Ag) : Ag = e[64], In = Ag, Tn = In(bo), e[45] = jt, e[46] = Wt, e[47] = tn, e[48] = qe, e[49] = U.trailingSectionIcon, e[50] = n.sectionIcon, e[51] = $e, e[52] = le, e[53] = gn, e[54] = Tn, e[55] = In;
  } else gn = e[53], Tn = e[54], In = e[55];
  const en = Tn;
  let wn;
  e[65] !== gn || e[66] !== In ? (wn = In(gn), e[65] = gn, e[66] = In, e[67] = wn) : wn = e[67];
  const fn = wn,
    xn = qe != null;
  let di;
  e[68] !== a ? (di = a ?? [], e[68] = a, e[69] = di) : di = e[69];
  let Vn;
  e[70] !== di ? (Vn = di.filter(rSx), e[70] = di, e[71] = Vn) : Vn = e[71];
  const Ti = Vn,
    Ai = Ti.length === 1 ? Ti[0] : void 0,
    Ci = Ti.length > 0;
  let un;
  e[72] !== c || e[73] !== n ? (un = c !== void 0 && !fWg(n.removalSource ?? n) && (n.headers.length > 0 || n.projects.length > 0 || n.isFilterEmpty === !0), e[72] = c, e[73] = n, e[74] = un) : un = e[74];
  const Ln = un;
  let Jn;
  e[75] !== Ne || e[76] !== n.id ? (Jn = Ne && n.id.startsWith("__environment_instance_"), e[75] = Ne, e[76] = n.id, e[77] = Jn) : Jn = e[77];
  const Mi = !Ne || Jn;
  let $n;
  if (e[78] !== l || e[79] !== a) {
    $n = new Map();
    for (const bo of a ?? []) $n.set(bo.id, () => {
      l?.(bo);
    });
    e[78] = l, e[79] = a, e[80] = $n;
  } else $n = e[80];
  const Nn = $n;
  let Gn;
  e[81] !== n.headers ? (Gn = n.headers.filter(iSx), e[81] = n.headers, e[82] = Gn) : Gn = e[82];
  const Ei = Gn,
    Pn = Ei.length > 0,
    An = Mi && (d.onMarkRead !== void 0 && n.headers.length > 0 || Pn && d.onArchive !== void 0),
    zn = Mi && Ln;
  let kn;
  e[83] !== u || e[84] !== n || e[85] !== re ? (kn = () => u === void 0 ? void 0 : Nyx(n, bo => re.getMetadata(bo)), e[83] = u, e[84] = n, e[85] = re, e[86] = kn) : kn = e[86];
  let Di;
  e[87] === Symbol.for("react.memo_cache_sentinel") ? (Di = {
    isEqual: J1x
  }, e[87] = Di) : Di = e[87];
  const on = Lp(re.onDidChangeMetadata, kn, Di),
    Xt = Mi && u !== void 0 && on !== void 0;
  let vn;
  e[88] !== on || e[89] !== u ? (vn = () => {
    on !== void 0 && u?.(on);
  }, e[88] = on, e[89] = u, e[90] = vn) : vn = e[90];
  const Hn = vn,
    Rn = Ci || An || zn || Xt,
    Bn = w ?? NAt;
  let Hi;
  e[91] !== Bn || e[92] !== n.headers || e[93] !== i ? (Hi = Ayx({
    headers: n.headers,
    selectedAgentId: i,
    initialBudget: Bn
  }), e[91] = Bn, e[92] = n.headers, e[93] = i, e[94] = Hi) : Hi = e[94];
  const {
    selectedPastInitialFold: vi,
    selectedRevealCount: nr
  } = Hi;
  let $i;
  e[95] !== r || e[96] !== n.headers ? ($i = r !== void 0 && n.headers.some(bo => bo.id === r), e[95] = r, e[96] = n.headers, e[97] = $i) : $i = e[97];
  const mi = $i;
  let _r;
  e[98] !== mi || e[99] !== g || e[100] !== Bn || e[101] !== vi || e[102] !== nr ? (_r = {
    initialBudget: Bn,
    forced: g,
    selectedReveal: nr,
    selectedPastInitialFold: vi,
    committedSelectionInSection: mi
  }, e[98] = mi, e[99] = g, e[100] = Bn, e[101] = vi, e[102] = nr, e[103] = _r) : _r = e[103];
  const {
      effectiveForcedVisibleCount: rs,
      splitVisibleBudget: As,
      handleShowMore: Wr,
      resetExpansion: Ji
    } = Myx(_r),
    gs = Cyx(aYb);
  let zs;
  e[104] !== n.headers ? (zs = n.headers.map(nSx).join(`
`), e[104] = n.headers, e[105] = zs) : zs = e[105];
  const Jr = zs;
  let mo;
  e[106] !== A || e[107] !== ct || e[108] !== Ji || e[109] !== n.id ? (mo = bo => {
    bo && Ji(), ct(bo), A?.(n.id, bo);
  }, e[106] = A, e[107] = ct, e[108] = Ji, e[109] = n.id, e[110] = mo) : mo = e[110];
  const ml = mo;
  let Pa;
  e[111] !== ml || e[112] !== X ? (Pa = bo => {
    X && ml(!bo);
  }, e[111] = ml, e[112] = X, e[113] = Pa) : Pa = e[113];
  const Or = Pa;
  let go;
  e[114] !== c || e[115] !== n ? (go = () => {
    c?.(n);
  }, e[114] = c, e[115] = n, e[116] = go) : go = e[116];
  const $s = go;
  let ha;
  e[117] !== Ei || e[118] !== se || e[119] !== h || e[120] !== d.onArchive || e[121] !== n ? (ha = () => {
    EYb({
      batchError: "[GlassSidebar] Failed to archive agents (bulk):",
      headers: Ei,
      logService: se,
      onArchive: d.onArchive,
      onArchiveAgents: h,
      options: {
        label: n.displayName,
        section: n
      },
      rowError: "[GlassSidebar] Failed to archive agent (bulk):"
    });
  }, e[117] = Ei, e[118] = se, e[119] = h, e[120] = d.onArchive, e[121] = n, e[122] = ha) : ha = e[122];
  const Jo = ha;
  let Ol;
  e[123] !== se || e[124] !== d.onMarkRead || e[125] !== n.headers ? (Ol = () => {
    if (!d.onMarkRead || n.headers.length === 0) return;
    const bo = d.onMarkRead;
    Promise.allSettled(n.headers.map(cp => Promise.resolve(bo(cp)))).then(cp => {
      TYb(se, cp, "[GlassSidebar] Failed to mark agent as read (bulk):");
    });
  }, e[123] = se, e[124] = d.onMarkRead, e[125] = n.headers, e[126] = Ol) : Ol = e[126];
  const Zs = Ol,
    io = n.displayName;
  let Yo;
  e[127] !== le || e[128] !== oe?.isDragging ? (Yo = bo => {
    bo && (le ? bo.style.cursor = oe?.isDragging ? "grabbing" : "pointer" : bo.style.removeProperty("cursor"));
  }, e[127] = le, e[128] = oe?.isDragging, e[129] = Yo) : Yo = e[129], oe?.isDragging;
  const nc = Yo;
  let wo;
  e[130] !== le || e[131] !== oe?.isDragging ? (wo = le ? {
    ...le.attributes,
    ...le.listeners,
    "data-dragging": oe?.isDragging || void 0
  } : void 0, e[130] = le, e[131] = oe?.isDragging, e[132] = wo) : wo = e[132];
  const bl = wo;
  let hl;
  e[133] !== n.headers ? (hl = Iyx(n.headers), e[133] = n.headers, e[134] = hl) : hl = e[134];
  const Fi = hl,
    Kn = Mi && (h !== void 0 || d.onArchive !== void 0);
  let dr;
  e[135] !== se || e[136] !== h || e[137] !== d.onArchive || e[138] !== n.displayName || e[139] !== n.headers ? (dr = bo => {
    EYb({
      batchError: "[GlassSidebar] Failed to archive agents below (bulk):",
      headers: Eyx(n.headers, bo.id),
      logService: se,
      onArchive: d.onArchive,
      onArchiveAgents: h,
      options: {
        label: n.displayName
      },
      rowError: "[GlassSidebar] Failed to archive agent below (bulk):"
    });
  }, e[135] = se, e[136] = h, e[137] = d.onArchive, e[138] = n.displayName, e[139] = n.headers, e[140] = dr) : dr = e[140];
  const Gr = dr;
  let es;
  e[141] !== Fi || e[142] !== Kn || e[143] !== s || e[144] !== y || e[145] !== Q || e[146] !== M || e[147] !== Gr || e[148] !== N || e[149] !== O || e[150] !== k || e[151] !== b || e[152] !== S || e[153] !== Y || e[154] !== d || e[155] !== re ? (es = (bo, cp) => {
    const Ag = Q ? Q(bo, cp.isActive, {
        sectionExpanded: cp.sectionExpanded
      }) : cp.isActive,
      jv = Q ? Q(bo, bo.id === s, {
        sectionExpanded: cp.sectionExpanded
      }) : bo.id === s,
      _g = jf(bo),
      Zg = Y?.(bo, {
        ...cp,
        isCurrent: bo.id === s
      }),
      ga = {
        ...d,
        header: bo,
        hasRunningSubagentWork: _g ? S?.has(bo.id) : void 0,
        isActive: Ag,
        isCurrent: jv,
        isPinned: b?.has(bo.id),
        isRemote: !!N0(re, bo.environment.value),
        isTilesetLinkedHover: N?.(bo.id),
        isTilesetPeerOfActiveAgent: O?.(bo.id),
        metadataDisplayOptions: k,
        onArchiveBelow: Kn && Fi.has(bo.id) ? Gr : void 0,
        presentation: y?.(bo, {
          sectionExpanded: cp.sectionExpanded
        }),
        tilesetOtherAgentsCount: M?.(bo.id)
      };
    if (_g) return MS(R1x, {
      ...ga,
      children: Zg
    }, bo.id);
    const th = upc(bo) ? MS(T1x, {
      ...ga
    }, bo.id) : MS(Kto, {
      ...ga
    }, bo.id);
    return Zg == null ? th : fNe(kyx, {
      children: [th, Zg]
    }, `${bo.id}::row-with-children`);
  }, e[141] = Fi, e[142] = Kn, e[143] = s, e[144] = y, e[145] = Q, e[146] = M, e[147] = Gr, e[148] = N, e[149] = O, e[150] = k, e[151] = b, e[152] = S, e[153] = Y, e[154] = d, e[155] = re, e[156] = es) : es = e[156];
  const Si = es;
  let Bs;
  e[157] !== Si || e[158] !== i ? (Bs = bo => Si(bo, {
    isActive: bo.id === i,
    sectionExpanded: !0
  }), e[157] = Si, e[158] = i, e[159] = Bs) : Bs = e[159];
  const Cr = Bs;
  let Hr;
  e[160] !== Si || e[161] !== $e || e[162] !== i ? (Hr = bo => MS(oHt, {
    children: Si(bo, {
      isActive: bo.id === i,
      sectionExpanded: $e
    })
  }), e[160] = Si, e[161] = $e, e[162] = i, e[163] = Hr) : Hr = e[163];
  const Us = Hr;
  let _o;
  e[164] !== o || e[165] !== n.headers ? (_o = o === void 0 || o.size === 0 ? 0 : n.headers.findLastIndex(bo => o.has(bo.id)) + 1, e[164] = o, e[165] = n.headers, e[166] = _o) : _o = e[166];
  const Li = _o,
    cr = Li > 0 ? Math.max(rs ?? 0, Li) : rs;
  let ar;
  e[167] !== K || e[168] !== Wr || e[169] !== w || e[170] !== Ne || e[171] !== cr || e[172] !== Cr || e[173] !== n.headers || e[174] !== n.isFilterEmpty || e[175] !== _ || e[176] !== Le ? (ar = n.headers.length > 0 ? MS("div", {
    className: "glass-sidebar-agent-list-container",
    onPointerDown: Fe,
    role: "presentation",
    children: IYb({
      forcedVisibleCount: cr,
      headers: n.headers,
      initialMaxVisible: w,
      onShowMore: Wr,
      renderEntry: Cr,
      showMoreHighlighted: _
    })
  }) : Le ? K : n.isFilterEmpty ? MS(CYb, {
    label: "No agents matching filter"
  }) : !Ne && MS(CYb, {
    label: "No agents yet"
  }), e[167] = K, e[168] = Wr, e[169] = w, e[170] = Ne, e[171] = cr, e[172] = Cr, e[173] = n.headers, e[174] = n.isFilterEmpty, e[175] = _, e[176] = Le, e[177] = ar) : ar = e[177];
  const Ki = ar;
  let _s;
  e[178] !== G ? (_s = G !== void 0 ? MS("div", {
    className: "glass-sidebar-agent-list-container",
    onPointerDown: Fe,
    role: "presentation",
    children: G
  }) : null, e[178] = G, e[179] = _s) : _s = e[179];
  const Hs = _s;
  let Is, Ls;
  if (e[180] !== rs || e[181] !== Wr || e[182] !== Cr || e[183] !== n.headers.length || e[184] !== xe || e[185] !== _ || e[186] !== As) {
    Is = xe?.kept.at(-1);
    const bo = n.headers.length - (Is?.after.length ?? 0),
      cp = xe !== void 0 ? Math.max(0, As - bo) : void 0,
      Ag = rs !== void 0 && xe !== void 0 ? Math.max(0, rs - bo) : void 0;
    Ls = Is !== void 0 && Is.after.length > 0 ? IYb({
      forcedVisibleCount: Ag,
      headers: Is.after,
      initialMaxVisible: cp,
      onShowMore: jv => Wr(bo + jv),
      renderEntry: Cr,
      showMoreHighlighted: _
    }) : null, e[180] = rs, e[181] = Wr, e[182] = Cr, e[183] = n.headers.length, e[184] = xe, e[185] = _, e[186] = As, e[187] = Is, e[188] = Ls;
  } else Is = e[187], Ls = e[188];
  const xa = Ls;
  let pa;
  e[189] !== xa || e[190] !== Hs ? (pa = xa !== null || Hs !== null ? fNe(Sau, {
    children: [xa, Hs]
  }) : void 0, e[189] = xa, e[190] = Hs, e[191] = pa) : pa = e[191];
  const yl = pa;
  let fr;
  e[192] !== Is?.item || e[193] !== ht || e[194] !== Us || e[195] !== Cr || e[196] !== xe || e[197] !== yl || e[198] !== ze ? (fr = xe !== void 0 ? MS("div", {
    className: "glass-tdtibk",
    onPointerDown: Fe,
    onTransitionEnd: ht,
    role: "presentation",
    children: MS(G1x, {
      before: xe.before.length > 0 ? MS(oHt, {
        children: xe.before.map(Cr)
      }) : void 0,
      expanded: ze,
      kept: xe.kept.map(bo => {
        const {
          item: cp,
          after: Ag
        } = bo;
        return {
          row: Us(cp),
          after: cp === Is?.item ? yl : Ag.length > 0 ? MS(oHt, {
            children: Ag.map(Cr)
          }) : void 0
        };
      })
    })
  }) : null, e[192] = Is?.item, e[193] = ht, e[194] = Us, e[195] = Cr, e[196] = xe, e[197] = yl, e[198] = ze, e[199] = fr) : fr = e[199];
  const Qa = fr;
  let mc;
  e[200] !== xe?.kept ? (mc = xe?.kept.map(tSx).join(`
`), e[200] = xe?.kept, e[201] = mc) : mc = e[201];
  let Fc;
  e[202] !== rs || e[203] !== K || e[204] !== y || e[205] !== Jr || e[206] !== w || e[207] !== ie || e[208] !== cr || e[209] !== k || e[210] !== Y || e[211] !== n.isFilterEmpty || e[212] !== $e || e[213] !== Le || e[214] !== ze || e[215] !== As || e[216] !== mc || e[217] !== G ? (Fc = [ie, Jr, $e, ze, mc, cr, rs, As, w, Le, K, n.isFilterEmpty, G, k, y, Y], e[202] = rs, e[203] = K, e[204] = y, e[205] = Jr, e[206] = w, e[207] = ie, e[208] = cr, e[209] = k, e[210] = Y, e[211] = n.isFilterEmpty, e[212] = $e, e[213] = Le, e[214] = ze, e[215] = As, e[216] = mc, e[217] = G, e[218] = Fc) : Fc = e[218];
  let ac;
  e[219] !== gs || e[220] !== Fc ? (ac = MS(M1x, {
    active: gs,
    layout: Fc
  }), e[219] = gs, e[220] = Fc, e[221] = ac) : ac = e[221];
  const Bu = ac;
  let Qd;
  e[222] !== Ci || e[223] !== Ti || e[224] !== Nn || e[225] !== Ai ? (Qd = Ci && Ai ? MS(vl.Item, {
    label: "Open in IDE",
    leading: MS($t, {
      name: "window"
    }),
    onSelect: Nn.get(Ai.id),
    children: "Open in IDE"
  }, Ai.id) : Ci ? MS(vl.Section, {
    title: "Open in IDE",
    children: Ti.map(bo => {
      const cp = bo.targetType === "local" ? Z1x(bo.label) : bo.label,
        Ag = bo.targetType === "local" ? bo.label : bo.description,
        jv = bo.targetType === "local" ? "laptop" : "server",
        _g = Nn.get(bo.id);
      return MS(vl.Item, {
        description: Ag,
        label: cp,
        leading: MS($t, {
          name: jv
        }),
        onSelect: _g,
        children: cp
      }, bo.id);
    })
  }) : null, e[222] = Ci, e[223] = Ti, e[224] = Nn, e[225] = Ai, e[226] = Qd) : Qd = e[226];
  let dd;
  e[227] !== Xt || e[228] !== Hn ? (dd = Xt && MS(vl.Item, {
    leading: MS($t, {
      name: "pencil"
    }),
    onSelect: Hn,
    children: "Edit Workspace"
  }), e[227] = Xt, e[228] = Hn, e[229] = dd) : dd = e[229];
  let wd;
  e[230] !== Jo || e[231] !== Zs || e[232] !== Pn || e[233] !== An || e[234] !== d.onArchive || e[235] !== d.onMarkRead || e[236] !== n.headers.length ? (wd = An && fNe(vl.Section, {
    children: [d.onMarkRead && n.headers.length > 0 && MS(vl.Item, {
      leading: MS($t, {
        name: "bell"
      }),
      onSelect: Zs,
      children: "Mark All as Read"
    }), Pn && d.onArchive && MS(vl.Item, {
      leading: MS($t, {
        name: "archive"
      }),
      onSelect: Jo,
      children: "Archive All"
    })]
  }), e[230] = Jo, e[231] = Zs, e[232] = Pn, e[233] = An, e[234] = d.onArchive, e[235] = d.onMarkRead, e[236] = n.headers.length, e[237] = wd) : wd = e[237];
  let Zd;
  e[238] !== zn || e[239] !== $s ? (Zd = zn && MS(vl.Section, {
    children: MS(vl.Item, {
      leading: MS($t, {
        name: "trash"
      }),
      onSelect: $s,
      children: "Remove from Sidebar"
    })
  }), e[238] = zn, e[239] = $s, e[240] = Zd) : Zd = e[240];
  let $h;
  e[241] !== Qd || e[242] !== dd || e[243] !== wd || e[244] !== Zd ? ($h = fNe(vl.Content, {
    "aria-label": "Workspace actions",
    maxWidth: kI,
    minWidth: GM,
    children: [Qd, dd, wd, Zd]
  }), e[241] = Qd, e[242] = dd, e[243] = wd, e[244] = Zd, e[245] = $h) : $h = e[245];
  const eo = $h;
  if (ie === "section") {
    const bo = io;
    let cp;
    e[246] !== n.sectionIcon ? (cp = xYb(n.sectionIcon), e[246] = n.sectionIcon, e[247] = cp) : cp = e[247];
    const Ag = cp,
      jv = pt || !Ne ? gt : void 0;
    let _g;
    e[248] !== bl ? (_g = bl ?? {}, e[248] = bl, e[249] = _g) : _g = e[249];
    let Zg;
    e[250] === Symbol.for("react.memo_cache_sentinel") ? (Zg = pi("glass-sidebar-section-head-actions", "glass-lqxr6w glass-rjkfcq"), e[250] = Zg) : Zg = e[250];
    const ga = xn || void 0,
      th = xn ? "collection" : void 0;
    let Hh;
    e[251] !== en || e[252] !== Ag || e[253] !== jv || e[254] !== bo || e[255] !== nc || e[256] !== _g || e[257] !== Zg || e[258] !== ga || e[259] !== th ? (Hh = MS(qwa, {
      ..._g,
      actions: en,
      actionsClassName: Zg,
      "data-actions-active": ga,
      icon: Ag,
      ref: nc,
      subtitle: jv,
      title: bo,
      trailingBand: th
    }), e[251] = en, e[252] = Ag, e[253] = jv, e[254] = bo, e[255] = nc, e[256] = _g, e[257] = Zg, e[258] = ga, e[259] = th, e[260] = Hh) : Hh = e[260];
    const lb = Hh;
    let s1;
    e[261] !== Ki || e[262] !== Qa || e[263] !== Hs ? (s1 = Qa !== null ? Qa : fNe(zwa, {
      children: [Ki, Hs]
    }, "section-content"), e[261] = Ki, e[262] = Qa, e[263] = Hs, e[264] = s1) : s1 = e[264];
    const yv = s1;
    let $v;
    return e[265] !== eo || e[266] !== $ || e[267] !== j || e[268] !== Or || e[269] !== X || e[270] !== Bu || e[271] !== n.id || e[272] !== yv || e[273] !== $e || e[274] !== lb || e[275] !== Rn || e[276] !== P || e[277] !== Me ? ($v = MS(aSx, {
      contextMenuContent: eo,
      dropIndicatorAfterActive: $,
      dropIndicatorBeforeActive: j,
      handleExpandedChange: Or,
      isCollapsible: X,
      motionProbe: Bu,
      motionScope: n.id,
      sectionBody: yv,
      sectionExpanded: $e,
      sectionHead: lb,
      showWorkspaceContextMenu: Rn,
      sidebarGroupConcealedProps: P,
      sortableRootProps: Me
    }), e[265] = eo, e[266] = $, e[267] = j, e[268] = Or, e[269] = X, e[270] = Bu, e[271] = n.id, e[272] = yv, e[273] = $e, e[274] = lb, e[275] = Rn, e[276] = P, e[277] = Me, e[278] = $v) : $v = e[278], $v;
  }
  const Vl = pt ? gt : void 0,
    Ms = xn || U.trailingSectionIcon || void 0,
    da = Ne ? void 0 : n.subtitle,
    fl = Ne ? Vl : void 0,
    ya = xn ? "collection" : void 0;
  let yc;
  e[279] !== bl ? (yc = bl ?? {}, e[279] = bl, e[280] = yc) : yc = e[280];
  let jd;
  e[281] !== fn || e[282] !== io || e[283] !== nc || e[284] !== Ms || e[285] !== da || e[286] !== fl || e[287] !== ya || e[288] !== yc ? (jd = MS(F7r, {
    actions: fn,
    "data-actions-active": Ms,
    ref: nc,
    subline: da,
    subtitle: fl,
    trailingBand: ya,
    ...yc,
    className: K1x,
    children: io
  }), e[281] = fn, e[282] = io, e[283] = nc, e[284] = Ms, e[285] = da, e[286] = fl, e[287] = ya, e[288] = yc, e[289] = jd) : jd = e[289];
  const Tm = jd;
  let Jd;
  e[290] !== eo || e[291] !== Tm || e[292] !== Rn ? (Jd = Rn ? fNe(vl, {
    children: [MS(vl.Trigger, {
      children: Tm
    }), eo]
  }) : Tm, e[290] = eo, e[291] = Tm, e[292] = Rn, e[293] = Jd) : Jd = e[293];
  const Hd = Jd;
  let fm;
  e[294] !== Ki || e[295] !== Qa || e[296] !== Hs ? (fm = Qa !== null ? Qa : fNe(Cvi, {
    children: [Ki, Hs]
  }, "group-content"), e[294] = Ki, e[295] = Qa, e[296] = Hs, e[297] = fm) : fm = e[297];
  const xf = fm;
  let C_;
  return e[298] !== I || e[299] !== $ || e[300] !== j || e[301] !== xf || e[302] !== Hd || e[303] !== ml || e[304] !== X || e[305] !== Bu || e[306] !== n.id || e[307] !== P || e[308] !== Me ? (C_ = MS(lSx, {
    body: xf,
    collapsedOverride: I,
    dropIndicatorAfterActive: $,
    dropIndicatorBeforeActive: j,
    groupLabel: Hd,
    handleSectionCollapsedChange: ml,
    isCollapsible: X,
    motionProbe: Bu,
    motionScope: n.id,
    sidebarGroupConcealedProps: P,
    sortableRootProps: Me
  }), e[298] = I, e[299] = $, e[300] = j, e[301] = xf, e[302] = Hd, e[303] = ml, e[304] = X, e[305] = Bu, e[306] = n.id, e[307] = P, e[308] = Me, e[309] = C_) : C_ = e[309], C_;
}
function tSx(t) {
  const {
    item: e
  } = t;
  return e.id;
}
function nSx(t) {
  return t.id;
}
function iSx(t) {
  return !t.isArchived.value;
}
function rSx(t) {
  return t.targetType === "local" || t.targetType === "ssh" || t.targetType === "wsl";
}
function sSx(t) {
  t.stopPropagation();
}
var oSx = wyx(eSx);
function aSx(t) {
  const e = YHn(20),
    {
      contextMenuContent: n,
      dropIndicatorAfterActive: i,
      dropIndicatorBeforeActive: r,
      handleExpandedChange: s,
      isCollapsible: o,
      motionProbe: a,
      motionScope: l,
      sectionBody: c,
      sectionExpanded: u,
      sectionHead: d,
      showWorkspaceContextMenu: h,
      sidebarGroupConcealedProps: p,
      sortableRootProps: f
    } = t;
  let g;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (g = {
    className: "glass--default-marker glass-1n2onr6 glass-1ja2u2z"
  }, e[0] = g) : g = e[0];
  const _ = o ? s : void 0;
  let b;
  e[1] !== r ? (b = r !== void 0 ? MS(Yto, {
    active: r,
    boundary: "before"
  }) : null, e[1] = r, e[2] = b) : b = e[2];
  let y;
  e[3] !== n || e[4] !== d || e[5] !== h ? (y = h ? fNe(vl, {
    children: [MS(vl.Trigger, {
      children: d
    }), n]
  }) : d, e[3] = n, e[4] = d, e[5] = h, e[6] = y) : y = e[6];
  let S;
  e[7] !== i ? (S = i !== void 0 ? MS(Yto, {
    active: i,
    boundary: "after"
  }) : null, e[7] = i, e[8] = S) : S = e[8];
  let k;
  return e[9] !== a || e[10] !== l || e[11] !== c || e[12] !== u || e[13] !== p || e[14] !== f || e[15] !== _ || e[16] !== b || e[17] !== y || e[18] !== S ? (k = fNe(Gwa, {
    ...p,
    ...f,
    className: g.className,
    "data-sidebar-motion-scope": l,
    "data-sidebar-workspace-section-root": "",
    expanded: u,
    onExpandedChange: _,
    children: [a, b, y, c, S]
  }), e[9] = a, e[10] = l, e[11] = c, e[12] = u, e[13] = p, e[14] = f, e[15] = _, e[16] = b, e[17] = y, e[18] = S, e[19] = k) : k = e[19], k;
}
function lSx(t) {
  const e = YHn(17),
    {
      body: n,
      collapsedOverride: i,
      dropIndicatorAfterActive: r,
      dropIndicatorBeforeActive: s,
      groupLabel: o,
      handleSectionCollapsedChange: a,
      isCollapsible: l,
      motionProbe: c,
      motionScope: u,
      sidebarGroupConcealedProps: d,
      sortableRootProps: h
    } = t;
  let p;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    className: "glass--default-marker glass-1n2onr6 glass-1ja2u2z"
  }, e[0] = p) : p = e[0];
  let f;
  e[1] !== s ? (f = s !== void 0 ? MS(Yto, {
    active: s,
    boundary: "before"
  }) : null, e[1] = s, e[2] = f) : f = e[2];
  let g;
  e[3] !== r ? (g = r !== void 0 ? MS(Yto, {
    active: r,
    boundary: "after"
  }) : null, e[3] = r, e[4] = g) : g = e[4];
  let _;
  return e[5] !== n || e[6] !== i || e[7] !== o || e[8] !== a || e[9] !== l || e[10] !== c || e[11] !== u || e[12] !== d || e[13] !== h || e[14] !== f || e[15] !== g ? (_ = fNe(wvi, {
    ...d,
    ...h,
    className: p.className,
    collapsed: i,
    collapsible: l,
    "data-sidebar-motion-scope": u,
    "data-sidebar-workspace-section-root": "",
    defaultCollapsed: !1,
    onCollapsedChange: a,
    children: [c, f, o, n, g]
  }), e[5] = n, e[6] = i, e[7] = o, e[8] = a, e[9] = l, e[10] = c, e[11] = u, e[12] = d, e[13] = h, e[14] = f, e[15] = g, e[16] = _) : _ = e[16], _;
}
E(), nf(), F0(), fYe();
import { c as cSx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as uSx } from "./react-runtime/react/esm-index-production.js";
import { jsx as kau, Fragment as dSx, jsxs as AYb } from "./react-runtime/react/esm-jsx-runtime-production.js";