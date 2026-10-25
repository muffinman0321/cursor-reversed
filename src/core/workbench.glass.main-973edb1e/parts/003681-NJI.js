function NJI(t) {
  const e = jon(124),
    {
      manager: n,
      canAcceptDropAgent: i,
      onActivateAgent: r,
      onSelectAgentForFollowupSlash: s,
      onNewAgentWithContent: o,
      onDidSendFollowupUserMessage: a,
      onToggleTileFullscreen: l,
      onSplitPanel: c,
      onClosePanel: u,
      onDropAgent: d,
      composerMaxWidthPx: h,
      editorPanelFocusedRef: p,
      selectedAgentReference: f,
      onHandleChange: g,
      onOpenFilesPanel: _,
      onEnterEditorPanelFullscreen: b,
      showFilesButtonOnTopRightTile: y,
      showPanelButtonOnTopRightTile: S,
      topLeftLeadingControls: k,
      onShowPanel: w,
      emptyStateIsModalOpen: T,
      emptyStateIsWslConnectAvailable: I,
      onEmptyStateConnectSsh: A,
      onEmptyStateConnectWsl: P,
      onEmptyStateOpenFolder: M,
      onEmptyStateOpenWorkspace: N,
      onEmptyStateCloneRepo: O,
      conversationSidecar: U,
      showUsageStatusBar: j,
      measureSidecarLayout: $,
      collapsedAppsRailMinimized: H,
      onCollapsedAppsRailMinimizedChange: W,
      showPanelHeaders: z,
      enableSurfaceContextMenu: K,
      scrollRestoreStore: G,
      previewAgentId: Y,
      runBreadcrumbs: Q
    } = t,
    X = j === void 0 ? !1 : j,
    ee = $ === void 0 ? !1 : $,
    te = H === void 0 ? !1 : H,
    ie = z === void 0 ? !0 : z,
    re = K === void 0 ? !0 : K,
    {
      pinnedAgentIds: se,
      handlePinAgent: oe,
      handleUnpinAgent: le,
      tryRenameAgent: ce
    } = Vin(),
    ae = su(r),
    de = men(s),
    ue = men(o),
    pe = men(a),
    me = su(c),
    fe = su(u),
    be = su(d),
    ge = men(i),
    _e = su(g),
    Ee = su(A),
    ye = su(P),
    Te = su(M),
    Ce = su(N),
    De = men(O);
  let Re;
  e[0] !== f ? (Re = () => {
    const An = PJI();
    return An.set(f), An;
  }, e[0] = f, e[1] = Re) : Re = e[1];
  const [Me] = W8e(Re);
  Me.get() !== f && Me.set(f);
  const Fe = Qe(oa),
    we = zu(Fe.agents);
  let $e;
  e[2] !== we ? ($e = new Map(we.map(BJI)), e[2] = we, e[3] = $e) : $e = e[3];
  const Le = $e,
    [qe, Ue] = W8e();
  let Pe;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (Pe = An => {
    Ue(An);
  }, e[4] = Pe) : Pe = e[4];
  const Oe = Pe;
  let Je;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (Je = An => {
    Ue(zn => zn === An ? void 0 : zn);
  }, e[5] = Je) : Je = e[5];
  const it = Je;
  let rt;
  e[6] !== n ? (rt = An => n.subscribeAll(An), e[6] = n, e[7] = rt) : rt = e[7];
  const Ke = rt;
  let nt, ze;
  e[8] !== n ? (nt = () => hBb(n), ze = () => hBb(n), e[8] = n, e[9] = nt, e[10] = ze) : (nt = e[9], ze = e[10]);
  const ct = JQe(Ke, nt, ze);
  let ht, xe;
  e[11] !== n ? (ht = () => pBb(n), xe = () => pBb(n), e[11] = n, e[12] = ht, e[13] = xe) : (ht = e[12], xe = e[13]);
  const lt = JQe(Ke, ht, xe);
  let He;
  e[14] !== n ? (He = () => n.getPanelIds().flatMap(An => {
    const zn = n.getPanelData(An);
    return zn?.kind === "agent" ? [zn.agentId] : [];
  }).join("\0"), e[14] = n, e[15] = He) : He = e[15];
  const Ne = He,
    tt = JQe(Ke, Ne, Ne);
  let ot;
  if (e[16] !== Le || e[17] !== tt) {
    let An;
    e[19] !== Le ? (An = zn => {
      const kn = Le.get(zn);
      return kn === void 0 ? [] : [kn];
    }, e[19] = Le, e[20] = An) : An = e[20], ot = tt.split("\0").flatMap(An), e[16] = Le, e[17] = tt, e[18] = ot;
  } else ot = e[18];
  const gt = ot;
  let pt;
  e[21] !== gt ? (pt = An => FHb(gt, An), e[21] = gt, e[22] = pt) : pt = e[22];
  const mt = pt;
  let bt;
  e[23] !== Q || e[24] !== ie || e[25] !== gt ? (bt = () => ie ? gt.filter(An => bOI(An, Q)).map(FJI).join("\0") : "", e[23] = Q, e[24] = ie, e[25] = gt, e[26] = bt) : bt = e[26];
  const It = bt,
    Et = JQe(mt, It, It);
  let Tt;
  e[27] !== Et ? (Tt = Et === "" ? qHb : new Set(Et.split("\0")), e[27] = Et, e[28] = Tt) : Tt = e[28];
  const Gt = Tt;
  let jt;
  e[29] !== n ? (jt = () => {
    const An = n.focusedPanelId;
    return (An ? n.getPanelData(An)?.kind : void 0) === "empty";
  }, e[29] = n, e[30] = jt) : jt = e[30];
  const Ft = JQe(Ke, jt, OJI);
  let Wt;
  e[31] !== n ? (Wt = () => xon(n), e[31] = n, e[32] = Wt) : Wt = e[32];
  const nn = JQe(Ke, Wt, LJI);
  let tn;
  e[33] !== Le || e[34] !== n || e[35] !== u || e[36] !== oe || e[37] !== c || e[38] !== le || e[39] !== se ? (tn = (An, zn) => {
    const kn = zn ? Le.get(zn) : void 0;
    return {
      onClose: () => {
        u(An);
      },
      closeDisabled: n.getPanelIds().length <= 1,
      onSplitRight: () => {
        c(An, "horizontal");
      },
      onSplitDown: () => {
        c(An, "vertical");
      },
      isPinned: zn ? se.has(zn) : !1,
      onPin: kn ? () => {
        oe(kn);
      } : void 0,
      onUnpin: kn ? () => {
        le(kn);
      } : void 0,
      onRename: zn ? () => {
        Oe(zn);
      } : void 0
    };
  }, e[33] = Le, e[34] = n, e[35] = u, e[36] = oe, e[37] = c, e[38] = le, e[39] = se, e[40] = tn) : tn = e[40];
  const gn = tn;
  let Tn, In;
  e[41] !== n || e[42] !== r ? (Tn = () => n.subscribe("panel-focused", An => {
    const {
      panelId: zn
    } = An;
    if (zn === null) return;
    const kn = n.getPanelData(zn);
    kn?.kind === "agent" && r(kn.agentId);
  }), In = [n, r], e[41] = n, e[42] = r, e[43] = Tn, e[44] = In) : (Tn = e[43], In = e[44]), geo(Tn, In);
  let en;
  e[45] !== h || e[46] !== p || e[47] !== T || e[48] !== I || e[49] !== ae || e[50] !== ge || e[51] !== fe || e[52] !== _e || e[53] !== pe || e[54] !== be || e[55] !== De || e[56] !== Ee || e[57] !== ye || e[58] !== Te || e[59] !== Ce || e[60] !== ue || e[61] !== de || e[62] !== me || e[63] !== n || e[64] !== Y || e[65] !== Me ? (en = (An, zn) => {
    const kn = HZi(Kru, {
      agentId: zn.kind === "agent" ? zn.agentId : void 0,
      canAcceptAgent: ge,
      className: "glass-agent-conversation-tiling__drop-target",
      onDropAgent: (Di, on) => be(Di, An, on),
      children: [zn.kind === "empty" ? HP(AJI, {
        draftId: zn.draftId,
        editorPanelFocusedRef: p,
        isModalOpen: T,
        isWslConnectAvailable: I,
        manager: n,
        onActivateAgent: ae,
        onCloneRepo: De,
        onConnectSsh: Ee,
        onConnectWsl: ye,
        onOpenFolder: Te,
        onOpenWorkspace: Ce,
        panelId: An
      }, zn.draftId) : HP(MJI, {
        agentId: Y ?? zn.agentId,
        composerMaxWidthPx: h,
        editorPanelFocusedRef: p,
        manager: n,
        onClosePanel: fe,
        onHandleChange: _e,
        onDidSendFollowupUserMessage: pe,
        onNewAgentWithContent: ue,
        onRenameRequest: Oe,
        onSelectAgent: de,
        onSplitPanel: me,
        panelId: An,
        selectedAgentRefStore: Me
      }), HP(eJI, {
        manager: n,
        panelId: An
      })]
    });
    return HP(lYv, {
      manager: n,
      panelId: An,
      children: kn
    });
  }, e[45] = h, e[46] = p, e[47] = T, e[48] = I, e[49] = ae, e[50] = ge, e[51] = fe, e[52] = _e, e[53] = pe, e[54] = be, e[55] = De, e[56] = Ee, e[57] = ye, e[58] = Te, e[59] = Ce, e[60] = ue, e[61] = de, e[62] = me, e[63] = n, e[64] = Y, e[65] = Me, e[66] = en) : en = e[66];
  const wn = en;
  let fn;
  e[67] !== Gt || e[68] !== Ft || e[69] !== gn || e[70] !== Le || e[71] !== nn || e[72] !== r || e[73] !== b || e[74] !== _ || e[75] !== ce || e[76] !== w || e[77] !== l || e[78] !== y || e[79] !== S || e[80] !== qe || e[81] !== k || e[82] !== lt || e[83] !== ct ? (fn = (An, zn, kn) => {
    if (zn.kind === "agent" && Gt.has(zn.agentId)) return null;
    const Di = zn.kind === "agent" && !Ft && nn === zn.agentId,
      on = {
        data: zn,
        dragHandleRef: kn,
        leadingControls: An === lt ? k : void 0,
        menuBindings: gn(An, zn.kind === "agent" ? zn.agentId : void 0),
        onActivateAgent: r,
        onEnterEditorPanelFullscreen: b,
        onOpenFilesPanel: _,
        onToggleTileFullscreen: l,
        onShowPanel: w,
        showFilesButton: y === !0 && An === ct,
        showPanelButton: S === !0 && An === ct
      };
    return HP(TJI, {
      ...on,
      agentTitleTab: zn.kind === "agent" ? {
        header: Le.get(zn.agentId),
        isSelected: Di,
        onRenameAgent: ce,
        onRenameRequestHandled: () => it(zn.agentId),
        renameRequested: qe === zn.agentId
      } : void 0
    });
  }, e[67] = Gt, e[68] = Ft, e[69] = gn, e[70] = Le, e[71] = nn, e[72] = r, e[73] = b, e[74] = _, e[75] = ce, e[76] = w, e[77] = l, e[78] = y, e[79] = S, e[80] = qe, e[81] = k, e[82] = lt, e[83] = ct, e[84] = fn) : fn = e[84];
  const xn = fn,
    di = y === !0,
    Vn = S === !0;
  let Ti;
  e[85] !== b || e[86] !== _ || e[87] !== w || e[88] !== l || e[89] !== di || e[90] !== Vn || e[91] !== qe || e[92] !== k || e[93] !== lt || e[94] !== ct ? (Ti = {
    topLeftPanelId: lt,
    topRightPanelId: ct,
    topLeftLeadingControls: k,
    showFilesButtonOnTopRightTile: di,
    showPanelButtonOnTopRightTile: Vn,
    renameRequestedAgentId: qe,
    onRenameRequestHandled: it,
    onToggleTileFullscreen: l,
    onOpenFilesPanel: _,
    onEnterEditorPanelFullscreen: b,
    onShowPanel: w
  }, e[85] = b, e[86] = _, e[87] = w, e[88] = l, e[89] = di, e[90] = Vn, e[91] = qe, e[92] = k, e[93] = lt, e[94] = ct, e[95] = Ti) : Ti = e[95];
  const hi = Ti,
    Ai = W ?? zHb.onRailMinimizedChange,
    Ci = Y !== void 0;
  let un;
  e[96] !== Gt || e[97] !== te || e[98] !== U || e[99] !== re || e[100] !== ee || e[101] !== G || e[102] !== X || e[103] !== hi || e[104] !== Ai || e[105] !== Ci ? (un = {
    conversationSidecar: U,
    enableSurfaceContextMenu: re,
    measureSidecarLayout: ee,
    onRailMinimizedChange: Ai,
    railMinimized: te,
    scrollRestoreStore: G,
    showUsageStatusBar: X,
    forceTileSelected: Ci,
    chatTabAgentIds: Gt,
    stripChrome: hi
  }, e[96] = Gt, e[97] = te, e[98] = U, e[99] = re, e[100] = ee, e[101] = G, e[102] = X, e[103] = hi, e[104] = Ai, e[105] = Ci, e[106] = un) : un = e[106];
  const Ln = un;
  let Jn, Pi, Mi, $n, Nn;
  e[107] !== Ln ? (Mi = {
    className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-lvsv26"
  }, Pi = VHb.Provider, Nn = Ln, Jn = vJs.Root, $n = pi("glass-agent-conversation-tiling", Mi.className), e[107] = Ln, e[108] = Jn, e[109] = Pi, e[110] = Mi, e[111] = $n, e[112] = Nn) : (Jn = e[108], Pi = e[109], Mi = e[110], $n = e[111], Nn = e[112]);
  const Gn = ie ? xn : void 0;
  let Ei;
  e[113] !== Jn || e[114] !== n || e[115] !== wn || e[116] !== Mi.style || e[117] !== $n || e[118] !== Gn ? (Ei = HP(Jn, {
    className: $n,
    getPanelAriaLabel: aYv,
    manager: n,
    panelStyle: isu.panel,
    renderPanel: wn,
    renderPanelHeader: Gn,
    style: Mi.style
  }), e[113] = Jn, e[114] = n, e[115] = wn, e[116] = Mi.style, e[117] = $n, e[118] = Gn, e[119] = Ei) : Ei = e[119];
  let Pn;
  return e[120] !== Pi || e[121] !== Nn || e[122] !== Ei ? (Pn = HP(Pi, {
    value: Nn,
    children: Ei
  }), e[120] = Pi, e[121] = Nn, e[122] = Ei, e[123] = Pn) : Pn = e[123], Pn;
}
function LJI() {}
function OJI() {
  return !1;
}
function FJI(t) {
  return t.id;
}
function BJI(t) {
  return [t.id, t];
}
C$s(), E(), Rt(), Yn(), S1(), Cu(), xc();
import { c as UJI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as jJI } from "./react-runtime/react/esm-index-production.js";
import { jsx as WZi, Fragment as $JI, jsxs as KHb } from "./react-runtime/react/esm-jsx-runtime-production.js";
function YHb(t) {
  const e = UJI(17),
    n = Qe(Sb),
    i = Qe(Lc),
    r = Qe(el),
    [s, o] = jJI(!1);
  let a;
  e[0] !== t ? (a = () => {
    t.onRetry();
  }, e[0] = t, e[1] = a) : a = e[1];
  const l = a;
  let c;
  e[2] !== n || e[3] !== s || e[4] !== i || e[5] !== r || e[6] !== t.agentId ? (c = () => {
    s || (o(!0), n.writeText(t.agentId).then(() => {
      r.info("Copied agent ID");
    }).catch(g => {
      i.error("[AgentLoadErrorPanel] Failed to copy agent ID:", g);
    }).finally(() => {
      o(!1);
    }));
  }, e[2] = n, e[3] = s, e[4] = i, e[5] = r, e[6] = t.agentId, e[7] = c) : c = e[7];
  const u = c;
  let d;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (d = WZi(yp.Header, {
    children: WZi(yp.Description, {
      children: "Couldn't open this agent."
    })
  }), e[8] = d) : d = e[8];
  let h;
  e[9] !== l ? (h = WZi(Fn, {
    onClick: l,
    variant: "primary",
    children: "Try Again"
  }), e[9] = l, e[10] = h) : h = e[10];
  let p;
  e[11] !== u || e[12] !== s ? (p = WZi(Fn, {
    disabled: s,
    onClick: u,
    variant: "outline",
    children: "Copy ID"
  }), e[11] = u, e[12] = s, e[13] = p) : p = e[13];
  let f;
  return e[14] !== h || e[15] !== p ? (f = KHb(yp.Root, {
    children: [d, WZi(yp.Content, {
      children: KHb($JI, {
        children: [h, p]
      })
    })]
  }), e[14] = h, e[15] = p, e[16] = f) : f = e[16], f;
}
E(), Rt(), X$(), Tce(), F0(), iBn(), RU_();
import { c as HJI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as WJI } from "./react-runtime/react/esm-index-production.js";
import { jsx as rsu, jsxs as GJI } from "./react-runtime/react/esm-jsx-runtime-production.js";
function qJI(t) {
  const e = HJI(27),
    {
      children: n
    } = t,
    i = JS(),
    r = pre();
  let s;
  e[0] !== r ? (s = k => ({
    centerPanelFixedWidth: k.centerPanelFixedWidth,
    editorPanelVisible: k.editorPanelVisible,
    sidebarDocked: r ? k.sidebarVisible && !k.sidebarOverlayMode : void 0
  }), e[0] = r, e[1] = s) : s = e[1];
  const o = WM(i, s),
    a = ure(),
    l = Ldt(),
    c = WJI(null);
  let u;
  e[2] !== o.centerPanelFixedWidth ? (u = pi("agent-panel", {
    0: {
      className: "glass-1n2onr6 glass-78zum5 glass-dt5ytf glass-2lwn1j glass-5yr21d glass-6ikm8r glass-10wlt62 glass-1de99jn glass-aatb59 glass-1uczgqu glass-1hl8ikr"
    },
    1: {
      className: "glass-1n2onr6 glass-78zum5 glass-dt5ytf glass-2lwn1j glass-5yr21d glass-6ikm8r glass-10wlt62 glass-1de99jn glass-aatb59 glass-1uczgqu glass-1hl8ikr glass-1iyjqo2 glass-s83m0k glass-1t1x2f9"
    }
  }[(o.centerPanelFixedWidth === void 0) << 0].className), e[2] = o.centerPanelFixedWidth, e[3] = u) : u = e[3];
  let d;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (d = nBn("chat"), e[4] = d) : d = e[4];
  const h = o.editorPanelVisible ? "1px solid var(--cursor-stroke-tertiary)" : void 0;
  let p;
  e[5] !== o.centerPanelFixedWidth ? (p = o.centerPanelFixedWidth !== void 0 && {
    width: o.centerPanelFixedWidth,
    flexShrink: 0
  }, e[5] = o.centerPanelFixedWidth, e[6] = p) : p = e[6];
  let f;
  e[7] !== l ? (f = l && {
    backgroundColor: void 0,
    borderRight: void 0
  }, e[7] = l, e[8] = f) : f = e[8];
  let g;
  e[9] !== h || e[10] !== p || e[11] !== f ? (g = {
    minWidth: 0,
    backgroundColor: "var(--glass-chat-surface-background)",
    borderRight: h,
    ...p,
    ...f
  }, e[9] = h, e[10] = p, e[11] = f, e[12] = g) : g = e[12];
  let _;
  e[13] !== n || e[14] !== l ? (_ = l ? rsu("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-euugli",
    "data-chat-glide-content": "",
    children: n
  }) : n, e[13] = n, e[14] = l, e[15] = _) : _ = e[15];
  let b;
  e[16] !== o.sidebarDocked || e[17] !== _ ? (b = rsu(IPc.Provider, {
    value: o.sidebarDocked,
    children: _
  }), e[16] = o.sidebarDocked, e[17] = _, e[18] = b) : b = e[18];
  let y;
  e[19] !== o.sidebarDocked ? (y = o.sidebarDocked !== void 0 ? rsu(KMT, {
    rootRef: c,
    sidebarDocked: o.sidebarDocked
  }) : null, e[19] = o.sidebarDocked, e[20] = y) : y = e[20];
  let S;
  return e[21] !== y || e[22] !== u || e[23] !== g || e[24] !== b || e[25] !== a ? (S = GJI("div", {
    className: u,
    "data-component": "agent-panel",
    "data-layout": "panel",
    "data-perf-surface": "agent-panel",
    ...d,
    "data-theme": a,
    ref: c,
    style: g,
    tabIndex: -1,
    children: [b, y]
  }), e[21] = y, e[22] = u, e[23] = g, e[24] = b, e[25] = a, e[26] = S) : S = e[26], S;
}
E(), Rt(), QOi(), krn(), K2t(), K7e(), m7n();
import { c as ssu } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useContext as zJI } from "./react-runtime/react/esm-index-production.js";
import { jsx as Deo, jsxs as VJI } from "./react-runtime/react/esm-jsx-runtime-production.js";
function KJI(t) {
  const e = ssu(4),
    {
      agentId: n,
      children: i,
      ref: r
    } = t,
    s = zJI(d7i);
  t8l(s ? void 0 : n);
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = pi("agent-panel-conversation-shell", Fjs, "glass-3jl835 glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-dt5ytf glass-2lwn1j glass-h8yej3 glass-493x5y glass-1n2onr6 glass-87ps6o glass-1winvzj"), e[0] = o) : o = e[0];
  let a;
  return e[1] !== i || e[2] !== r ? (a = Deo("div", {
    className: o,
    ref: r,
    children: i
  }), e[1] = i, e[2] = r, e[3] = a) : a = e[3], a;
}
function YJI(t) {
  const e = ssu(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = Deo("div", {
    className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-6s0dn4 glass-l56j7k glass-dx8idz",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function XJI(t) {
  const e = ssu(10),
    {
      children: n,
      exiting: i
    } = t,
    r = YGi();
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    0: {
      className: "glass-78zum5 glass-6s0dn4 glass-xhr3t glass-u4j5zy"
    },
    1: {
      className: "glass-78zum5 glass-6s0dn4 glass-xhr3t glass-u4j5zy glass-1yw7bfm"
    }
  }, e[0] = s) : s = e[0];
  const o = s[!r << 0],
    a = i ?? !1;
  let l;
  e[1] !== a ? (l = s$s(a), e[1] = a, e[2] = l) : l = e[2];
  let c;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (c = Deo(Srn, {}), e[3] = c) : c = e[3];
  let u;
  e[4] !== n ? (u = Deo("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-p7wgfo",
    children: n
  }), e[4] = n, e[5] = u) : u = e[5];
  let d;
  return e[6] !== o || e[7] !== l || e[8] !== u ? (d = VJI("div", {
    ...o,
    "data-component": "agent-panel-tileset-leading-controls",
    "data-glide": "start",
    ...l,
    children: [c, u]
  }), e[6] = o, e[7] = l, e[8] = u, e[9] = d) : d = e[9], d;
}
E(), F0();
import { c as QJI } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), Rt();
import { c as ZJI } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), Rt();
import { c as XHb } from "./react-runtime/react/esm-compiler-runtime-production.js";
Bm(), E(), bs();
import { c as JJI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as QHb } from "./react-runtime/react/esm-index-production.js";
E(), Ve(), CL(), pu(), IL(), kd(), nrn(), GGs();
import { c as osu } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { use as eex, useSyncExternalStore as tex } from "./react-runtime/react/esm-index-production.js";
E(), Fb();
var GZi = "glass_enable_main_bot",
  nex = "glass_main_bot_tasks";
function iex(t, e) {
  return t.checkFeatureGate(GZi, {
    disableExposureLog: !0
  }) && kZt(e);
}
E(), Rt(), Pen(), _Ws(), zie();
import { c as rex } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as sex } from "./react-runtime/react/esm-index-production.js";
E();
function oex() {
  const t = new Set();
  let e;
  const n = i => {
    e = i, t.forEach(r => r());
  };
  return {
    get point() {
      return e;
    },
    subscribe(i) {
      return t.add(i), () => t.delete(i);
    },
    move: (i, r) => n({
      x: i,
      y: r
    }),
    leave: () => {
      e !== void 0 && n(void 0);
    }
  };
}
import { jsx as qZi } from "./react-runtime/react/esm-jsx-runtime-production.js";
var aex = 17;
function lex(t) {
  const e = rex(22),
    {
      busy: n,
      selected: i,
      onOpen: r,
      onPreload: s,
      status: o
    } = t,
    [a] = sex(oex);
  let l;
  e[0] !== a ? (l = S => a.move(S.clientX, S.clientY), e[0] = a, e[1] = l) : l = e[1];
  const c = l;
  let u;
  e[2] !== a ? (u = () => a.leave(), e[2] = a, e[3] = u) : u = e[3];
  const d = u,
    h = n || void 0;
  let p;
  e[4] !== o ? (p = o === void 0 ? void 0 : qZi("span", {
    className: "glass-3nfvp2",
    "data-nav-status": o.status,
    children: qZi(wBi, {
      hasUnreadMessages: o.hasUnreadMessages,
      id: o.agentId,
      isArchived: !1,
      source: "cloud",
      status: o.status
    })
  }), e[4] = o, e[5] = p) : p = e[5];
  let f;
  e[6] !== a ? (f = qZi(zQT, {
    pointer: a,
    size: aex
  }), e[6] = a, e[7] = f) : f = e[7];
  const g = o?.hasUnreadMessages;
  let _;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (_ = {
    root: {
      "glass--default-marker": "glass--default-marker",
      $$css: !0
    }
  }, e[8] = _) : _ = e[8];
  let b;
  e[9] !== n ? (b = n ? qZi(tGe, {
    color: "inherit",
    children: ok
  }) : ok, e[9] = n, e[10] = b) : b = e[10];
  let y;
  return e[11] !== d || e[12] !== c || e[13] !== r || e[14] !== s || e[15] !== i || e[16] !== h || e[17] !== p || e[18] !== f || e[19] !== g || e[20] !== b ? (y = qZi(TB.MenuButton, {
    "aria-busy": h,
    beforeEndIcon: p,
    compact: !0,
    "data-action-id": "main-bot",
    "data-component": "main-bot-row",
    "data-sidebar-primary-action": "",
    icon: f,
    isActive: i,
    isUnread: g,
    itemId: "glass-sidebar-action-main-bot",
    onClick: r,
    onFocus: s,
    onPointerEnter: s,
    onPointerLeave: d,
    onPointerMove: c,
    stylexStyles: _,
    children: b
  }), e[11] = d, e[12] = c, e[13] = r, e[14] = s, e[15] = i, e[16] = h, e[17] = p, e[18] = f, e[19] = g, e[20] = b, e[21] = y) : y = e[21], y;
}
QNc();
import { jsx as cex } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ZHb() {
  const t = _l(GZi),
    e = Phc();
  return t && e;
}
function uex({
  activeSidebarAction: t,
  mainBotSelected: e,
  available: n,
  wasAvailable: i
}) {
  return t === "main-bot" ? n ? void 0 : "leave" : n && !i && e ? "restore" : void 0;
}
function dex(t, e) {
  const n = osu(6);
  let i;
  n[0] !== e || n[1] !== t ? (i = a => {
    if (t === void 0 || e === void 0) return hex;
    const l = new Pt();
    return l.add(t.agents.onChange(a)), l.add(t.onDidLoadAgent(a)), l.add(t.onDidChangeCloudSubagentHeaderIdentity(a)), () => l.dispose();
  }, n[0] = e, n[1] = t, n[2] = i) : i = n[2];
  const r = i;
  let s;
  return n[3] !== e || n[4] !== t ? (s = () => e === void 0 ? void 0 : t?.getAgentHeader(e), n[3] = e, n[4] = t, n[5] = s) : s = n[5], tex(r, s);
}
function hex() {}
function pex(t, e) {
  const n = osu(8),
    i = kdt(),
    r = t?.harness === "project" ? t.confirmedAgentId : void 0,
    s = dex(i, r),
    o = Gm(s?.status),
    a = Gm(s?.hasUnreadMessages),
    l = Gm(s?.conversationState);
  if (r === void 0 || o === void 0) return;
  const c = a === !0;
  let u;
  n[0] !== l || n[1] !== e || n[2] !== o || n[3] !== c ? (u = IZT({
    status: o,
    hasUnreadMessages: c,
    conversationState: l,
    selected: e
  }), n[0] = l, n[1] = e, n[2] = o, n[3] = c, n[4] = u) : u = n[4];
  const d = u;
  let h;
  return n[5] !== r || n[6] !== d ? (h = d === void 0 ? void 0 : {
    agentId: r,
    ...d
  }, n[5] = r, n[6] = d, n[7] = h) : h = n[7], h;
}
function mex(t) {
  const e = osu(11),
    {
      activeSidebarAction: n,
      glassProjectsEnabled: i,
      onSelectSidebarAction: r,
      preloadModule: s
    } = t,
    o = s === void 0 ? HGs : s,
    a = yb(GZi, i),
    l = eex(trn),
    c = n === "main-bot",
    u = pex(l, c);
  let d;
  e[0] !== l || e[1] !== r ? (d = () => {
    l?.open(() => r?.("main-bot", "none"));
  }, e[0] = l, e[1] = r, e[2] = d) : d = e[2];
  const h = d;
  let p;
  e[3] !== o ? (p = () => {
    o().catch(fex);
  }, e[3] = o, e[4] = p) : p = e[4];
  const f = p;
  if (!a || !i || n === "settings") return null;
  if (l === void 0) throw new Error("MainBotSidebarRow needs a MainBotAgentProvider above it");
  const g = l.opening;
  let _;
  return e[5] !== g || e[6] !== h || e[7] !== f || e[8] !== c || e[9] !== u ? (_ = cex(lex, {
    busy: g,
    onOpen: h,
    onPreload: f,
    selected: c,
    status: u
  }), e[5] = g, e[6] = h, e[7] = f, e[8] = c, e[9] = u, e[10] = _) : _ = e[10], _;
}
function fex() {}
Dp(), E(), qn(), Ns(), Xn(), Oa(), Ve(), s0(), NT(), zx(), Jy(), bs(), IR(), Av(), Bm(), Dw(), Oie(), E(), Ri(), juc(), s0(), ex(), Av(), l_();
function gex(t) {
  return t ? ft.or(cf.notEqualsTo(Ot.File), ui.editorTextFocus.negate()) : ft.and(is.focusInAny.negate(), ft.or(cf.notEqualsTo(Ot.File), HMe.negate()));
}
var asu = gex(vr);
TFn(), e3e();
var JHb = 251;
function vex(t, e) {
  if (e.kind === "sidebar") {
    if (e.actionId === "main-bot") {
      t.emit({
        type: "openMainBotRequested"
      });
      return;
    }
    t.emit({
      type: "sidebarActionRequested",
      payload: {
        actionId: e.actionId
      }
    });
    return;
  }
  if (e.kind === "automations") {
    const n = CFn(e.view) ? {
      view: e.view,
      recordNavigation: !0
    } : {
      view: e.view,
      recordNavigation: !0,
      targetPanel: "cloud"
    };
    t.emit({
      type: "sidebarActionRequested",
      payload: {
        actionId: "automations",
        automationsNavigation: n
      }
    });
    return;
  }
  if (e.kind === "customize") {
    t.emit({
      type: "sidebarActionRequested",
      payload: {
        actionId: "marketplace",
        customizeNavigation: {
          view: e.view,
          recordNavigation: !0
        }
      }
    });
    return;
  }
  t.emit({
    type: "navigateAgentHistoryRequested",
    payload: {
      agentId: e.agentId,
      ...(e.selectedSubComposerId !== void 0 ? {
        selectedSubComposerId: e.selectedSubComposerId
      } : {})
    }
  });
}
function eWb(t, e, n) {
  if (e?.kind === "sidebar" && e.actionId === "main-bot") return n;
  if (e?.kind !== "automations" && !(e?.kind === "sidebar" && e.actionId === "automations")) return !0;
  const i = iYt({
      legacyAutomationsEnabled: t.checkFeatureGate(blt, {
        disableExposureLog: !0
      }),
      rolloutEnabled: t.checkFeatureGate(ylt, {
        disableExposureLog: !0
      })
    }),
    r = t.checkFeatureGate(lMe, {
      disableExposureLog: !0
    });
  if (e.kind === "sidebar") return i || r;
  if (!CFn(e.view)) return i;
  const s = t.checkFeatureGate(ehs, {
    disableExposureLog: !0
  });
  return r && (!i || s);
}
var _ex = 100;
function tWb(t) {
  return new Promise(e => {
    const n = new Pt(),
      i = () => {
        n.dispose(), e();
      };
    n.add(sT(t, () => {
      n.add($l(i, 0));
    })), n.add($l(i, _ex));
  });
}
function bex(t, e) {
  return e.kind !== "agent" || !t.getSnapshot().editorPanelVisible ? !1 : !(e.panel?.open ?? t.isEditorPanelIntendedVisibleForAgent(e.agentId));
}
async function yex(t, e, n) {
  const i = e.beginHistoryLanding({
    forceSidebarVisible: h_C(n),
    hidesEditorPanel: bex(e, n)
  });
  try {
    vex(t, n), await tWb(Ut), await tWb(Ut);
  } finally {
    i.dispose();
  }
}
async function nWb(t, e) {
  const n = t.get(SEe),
    i = t.get(ll),
    r = t.get(Mw),
    s = t.get(Pr),
    o = iex(s, t.get(fb)),
    a = c => eWb(s, c, o),
    l = await (e === "back" ? n.goBackWithConfirmation(a) : n.goForwardWithConfirmation(a));
  l !== void 0 && (await yex(i, r, l));
}
var Sex = `glass.${hIs}`,
  kex = `glass.${pIs}`,
  iWb = {
    weight: JHb,
    mac: {
      primary: dt.CtrlCmd | Xe.BracketLeft
    },
    win: {
      primary: dt.Alt | Xe.LeftArrow
    },
    linux: {
      primary: dt.Alt | Xe.LeftArrow
    },
    when: asu
  },
  rWb = {
    weight: JHb,
    mac: {
      primary: dt.CtrlCmd | Xe.BracketRight
    },
    win: {
      primary: dt.Alt | Xe.RightArrow
    },
    linux: {
      primary: dt.Alt | Xe.RightArrow
    },
    when: asu
  };
Ir({
  id: hIs,
  title: "Go Back",
  icon: "arrow-left",
  glassCategory: "Agent",
  f1: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.AGENT,
  keybinding: iWb,
  run: t => nWb(t, "back")
}), Ir({
  id: pIs,
  title: "Go Forward",
  icon: "arrow-right",
  glassCategory: "Agent",
  f1: !0,
  scope: wl.AGENT_WORKSPACE,
  keybindingCategory: Sa.AGENT,
  keybinding: rWb,
  run: t => nWb(t, "forward")
});
var sWb = ft.and(CDn, jVe, asu);
Ga.registerKeybindingRule({
  ...iWb,
  id: Sex,
  when: sWb
}), Ga.registerKeybindingRule({
  ...rWb,
  id: kex,
  when: sWb
}), e3e(), Bm(), Yn();
function wex() {
  const t = JJI(21),
    e = Qe(SEe),
    n = Qe(iu),
    i = Qe(Pr),
    r = ZHb();
  let s;
  t[0] !== i || t[1] !== e ? (s = y => {
    const S = e.onDidChangeNavigation(y),
      k = i.onDidChangeGates(y);
    return () => {
      S.dispose(), k.dispose();
    };
  }, t[0] = i, t[1] = e, t[2] = s) : s = t[2];
  const o = s;
  let a;
  t[3] !== i || t[4] !== r ? (a = y => eWb(i, y, r), t[3] = i, t[4] = r, t[5] = a) : a = t[5];
  const l = a;
  let c;
  t[6] !== l || t[7] !== e ? (c = () => e.canGoBack(l), t[6] = l, t[7] = e, t[8] = c) : c = t[8];
  const u = QHb(o, c);
  let d;
  t[9] !== l || t[10] !== e ? (d = () => e.canGoForward(l), t[9] = l, t[10] = e, t[11] = d) : d = t[11];
  const h = QHb(o, d);
  let p;
  t[12] !== n ? (p = () => {
    n.executeCommand(e5i);
  }, t[12] = n, t[13] = p) : p = t[13];
  const f = p;
  let g;
  t[14] !== n ? (g = () => {
    n.executeCommand(t5i);
  }, t[14] = n, t[15] = g) : g = t[15];
  const _ = g;
  let b;
  return t[16] !== u || t[17] !== h || t[18] !== f || t[19] !== _ ? (b = {
    canGoBack: u,
    canGoForward: h,
    goBack: f,
    goForward: _
  }, t[16] = u, t[17] = h, t[18] = f, t[19] = _, t[20] = b) : b = t[20], b;
}
Uk(), E(), Bm(), Uk(), zO();
import { c as Cex } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), Rt();
import { c as Tex } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as lsu } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Eex(t) {
  const e = Tex(12),
    {
      icon: n,
      label: i,
      onClick: r,
      shortcut: s,
      tooltipPlacement: o,
      tooltipSameAxisOnly: a
    } = t;
  let l;
  e[0] !== i || e[1] !== s ? (l = lsu(to, {
    shortcut: s,
    title: i
  }), e[0] = i, e[1] = s, e[2] = l) : l = e[2];
  let c;
  e[3] !== n || e[4] !== i || e[5] !== r ? (c = lsu(co, {
    "aria-label": i,
    icon: n,
    iconSize: BNt,
    onClick: r,
    size: FNt
  }), e[3] = n, e[4] = i, e[5] = r, e[6] = c) : c = e[6];
  let u;
  return e[7] !== l || e[8] !== c || e[9] !== o || e[10] !== a ? (u = lsu(Cs, {
    content: l,
    placement: o,
    sameAxisOnly: a,
    children: c
  }), e[7] = l, e[8] = c, e[9] = o, e[10] = a, e[11] = u) : u = e[11], u;
}
import { jsx as Iex } from "./react-runtime/react/esm-jsx-runtime-production.js";
var oWb = oZt("search");
function xex(t) {
  const e = Cex(5),
    {
      onClick: n,
      tooltipPlacement: i,
      tooltipSameAxisOnly: r
    } = t,
    s = Op(h$l);
  let o;
  return e[0] !== n || e[1] !== s || e[2] !== i || e[3] !== r ? (o = Iex(Eex, {
    icon: oWb.iconName,
    label: oWb.label,
    onClick: n,
    shortcut: s,
    tooltipPlacement: i,
    tooltipSameAxisOnly: r
  }), e[0] = n, e[1] = s, e[2] = i, e[3] = r, e[4] = o) : o = e[4], o;
}
import { jsx as qNt, jsxs as aWb, Fragment as Aex } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Rex = {
  WebkitAppRegion: "no-drag"
};
function lWb(t) {
  const e = XHb(8);
  let n, i;
  e[0] !== t ? ({
    toggle: i,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  let r;
  e[3] !== n ? (r = qNt(cWb, {
    ...n
  }), e[3] = n, e[4] = r) : r = e[4];
  let s;
  return e[5] !== r || e[6] !== i ? (s = aWb("div", {
    className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-p7wgfo",
    "data-top-bar-navigation": "",
    style: Rex,
    children: [i, r]
  }), e[5] = r, e[6] = i, e[7] = s) : s = e[7], s;
}
function cWb(t) {
  const e = XHb(28),
    {
      onSearchClick: n,
      tooltipPlacement: i,
      tooltipSameAxisOnly: r
    } = t,
    {
      canGoBack: s,
      canGoForward: o,
      goBack: a,
      goForward: l
    } = wex(),
    c = Op(e5i),
    u = Op(t5i);
  let d;
  e[0] !== n || e[1] !== i || e[2] !== r ? (d = n && qNt(xex, {
    onClick: n,
    tooltipPlacement: i,
    tooltipSameAxisOnly: r
  }), e[0] = n, e[1] = i, e[2] = r, e[3] = d) : d = e[3];
  let h;
  e[4] !== c ? (h = qNt(to, {
    shortcut: c,
    title: "Go Back"
  }), e[4] = c, e[5] = h) : h = e[5];
  const p = !s;
  let f;
  e[6] !== a || e[7] !== p ? (f = qNt(co, {
    "aria-label": "Go Back",
    disabled: p,
    icon: "arrow-left",
    iconSize: BNt,
    onClick: a,
    size: FNt
  }), e[6] = a, e[7] = p, e[8] = f) : f = e[8];
  let g;
  e[9] !== h || e[10] !== f || e[11] !== i || e[12] !== r ? (g = qNt(Cs, {
    content: h,
    placement: i,
    sameAxisOnly: r,
    children: f
  }), e[9] = h, e[10] = f, e[11] = i, e[12] = r, e[13] = g) : g = e[13];
  let _;
  e[14] !== u ? (_ = qNt(to, {
    shortcut: u,
    title: "Go Forward"
  }), e[14] = u, e[15] = _) : _ = e[15];
  const b = !o;
  let y;
  e[16] !== l || e[17] !== b ? (y = qNt(co, {
    "aria-label": "Go Forward",
    disabled: b,
    icon: "arrow-right",
    iconSize: BNt,
    onClick: l,
    size: FNt
  }), e[16] = l, e[17] = b, e[18] = y) : y = e[18];
  let S;
  e[19] !== _ || e[20] !== y || e[21] !== i || e[22] !== r ? (S = qNt(Cs, {
    content: _,
    placement: i,
    sameAxisOnly: r,
    children: y
  }), e[19] = _, e[20] = y, e[21] = i, e[22] = r, e[23] = S) : S = e[23];
  let k;
  return e[24] !== d || e[25] !== g || e[26] !== S ? (k = aWb(Aex, {
    children: [d, g, S]
  }), e[24] = d, e[25] = g, e[26] = S, e[27] = k) : k = e[27], k;
}
E(), Rt();
import { c as Pex } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as uWb } from "./react-runtime/react/esm-index-production.js";
E(), Rt();
import { c as dWb } from "./react-runtime/react/esm-compiler-runtime-production.js";
Bm(), Uk(), F0();
import { jsx as csu } from "./react-runtime/react/esm-jsx-runtime-production.js";
function hWb() {
  const t = dWb(12),
    e = JS(),
    n = WM(e, Mex),
    i = Op(u$l);
  let r;
  t[0] !== e ? (r = () => e.toggleSidebar("mouse"), t[0] = e, t[1] = r) : r = t[1];
  const s = r,
    o = n ? "Hide Sidebar" : "Show Sidebar",
    a = n ? "layout-sidebar-left-off" : "layout-sidebar-left";
  let l;
  t[2] !== s || t[3] !== o || t[4] !== n || t[5] !== a ? (l = {
    "aria-expanded": n,
    "aria-label": o,
    "data-panel-toggle": "sidebar",
    icon: a,
    iconSize: BNt,
    onClick: s,
    size: FNt
  }, t[2] = s, t[3] = o, t[4] = n, t[5] = a, t[6] = l) : l = t[6];
  let c;
  return t[7] !== o || t[8] !== i || t[9] !== n || t[10] !== l ? (c = {
    label: o,
    shortcut: i,
    sidebarVisible: n,
    buttonProps: l
  }, t[7] = o, t[8] = i, t[9] = n, t[10] = l, t[11] = c) : c = t[11], c;
}
function Mex(t) {
  return t.sidebarVisible;
}
function pWb(t) {
  const e = dWb(11),
    {
      controls: n,
      tooltipPlacement: i,
      tooltipSameAxisOnly: r
    } = t,
    {
      label: s,
      shortcut: o,
      buttonProps: a
    } = hWb();
  let l;
  e[0] !== s || e[1] !== o ? (l = csu(to, {
    shortcut: o,
    title: s
  }), e[0] = s, e[1] = o, e[2] = l) : l = e[2];
  let c;
  e[3] !== a || e[4] !== n ? (c = csu(co, {
    ...a,
    "aria-controls": n
  }), e[3] = a, e[4] = n, e[5] = c) : c = e[5];
  let u;
  return e[6] !== l || e[7] !== c || e[8] !== i || e[9] !== r ? (u = csu(Cs, {
    content: l,
    placement: i,
    sameAxisOnly: r,
    children: c
  }), e[6] = l, e[7] = c, e[8] = i, e[9] = r, e[10] = u) : u = e[10], u;
}
E(), Rt();
import { c as usu } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), mp(), Ve(), rle(), MO(), vT(), uze(), o6s(), Yn(), w_(), s4n(), YG();
import { c as dsu } from "./react-runtime/react/esm-compiler-runtime-production.js";
var mWb = new Set(),
  Dex = [],
  fWb = [],
  Nex = new Map();
function Lex(t, e) {
  if (t.size !== e.size) return !1;
  for (const [n, i] of t) {
    const r = e.get(n);
    if (r === void 0 || r.length !== i.length) return !1;
    for (let s = 0; s < i.length; s++) if (i[s] !== r[s]) return !1;
  }
  return !0;
}
function Oex(t, e) {
  if (t.size !== e.size) return !1;
  for (const n of t) if (!e.has(n)) return !1;
  return !0;
}
function gWb(t, e) {
  return typeof t.onChange == "function" ? [t.onChange(e)] : [];
}
function Fex(t, e) {
  const n = t.flatMap(i => [...gWb(i.isArchived, e), ...gWb(i.status, e)]);
  return () => Bc(n);
}
function hsu(t, e, n) {
  let i = t?.trim();
  const r = new Set();
  for (; i && !r.has(i);) {
    if (n.has(i)) return i;
    r.add(i), i = e.get(i);
  }
}