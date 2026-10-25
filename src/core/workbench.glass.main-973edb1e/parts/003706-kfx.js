function kfx(t) {
  const e = tKb(88),
    {
      tabPersistenceService: n,
      currentAgentId: i,
      restrictEditorPanelToConfiguration: r,
      emptyStateActions: s,
      tabFilter: o,
      getTabPresentation: a,
      editorPanelExternalDrop: l,
      onTabsEmptySpaceContextMenu: c,
      onTabContentClickCapture: u,
      renderNewTabMenu: d,
      leadingSection: h,
      trailingSection: p,
      paneId: f,
      pendingAppendActivationTabIds: g,
      isChromePane: _,
      isLeadingPane: b,
      newTabMenuOpen: y,
      onNewTabMenuOpenChange: S,
      appendTabToPane: k
    } = t,
    w = n.manager,
    T = f === Ds,
    I = Ldt(),
    [A, P] = bJi(!1),
    [M, N] = bJi(!1);
  let O;
  e[0] !== w ? (O = rt => w.subscribeAll(rt), e[0] = w, e[1] = O) : O = e[1];
  const U = O;
  let j;
  e[2] !== w || e[3] !== f ? (j = () => {
    const rt = w.getGroup(f),
      Ke = rt?.activeTabId;
    return Ke ? rt?.getTab(Ke)?.kind ?? null : null;
  }, e[2] = w, e[3] = f, e[4] = j) : j = e[4];
  const $ = j,
    H = yJi(U, $, $);
  let W;
  e[5] !== w || e[6] !== f || e[7] !== o ? (W = () => w.getGroup(f)?.tabs.filter(rt => o(rt)).length ?? 0, e[5] = w, e[6] = f, e[7] = o, e[8] = W) : W = e[8];
  const z = W,
    K = yJi(U, z, z);
  let G;
  e[9] !== f || e[10] !== n.panes ? (G = () => n.panes.canClosePane({
    paneId: f
  }), e[9] = f, e[10] = n.panes, e[11] = G) : G = e[11];
  const Y = G,
    Q = yJi(U, Y, Y);
  let X;
  e[12] !== l || e[13] !== f ? (X = (rt, Ke, nt) => {
    const ze = {
      kind: "strip",
      targetGroupId: f,
      targetVisibleIndex: nt
    };
    if (!Ke) {
      l.handleNativeFileDrop(rt, ze);
      return;
    }
    l.handleDrop(Ke, ze);
  }, e[12] = l, e[13] = f, e[14] = X) : X = e[14];
  let ee;
  e[15] !== l.accept || e[16] !== l.acceptNativeTypes || e[17] !== X ? (ee = {
    accept: l.accept,
    acceptNativeTypes: l.acceptNativeTypes,
    onDrop: X
  }, e[15] = l.accept, e[16] = l.acceptNativeTypes, e[17] = X, e[18] = ee) : ee = e[18];
  const te = ee;
  let ie;
  e[19] !== y || e[20] !== S || e[21] !== d || e[22] !== A ? (ie = d({
    open: y,
    onOpenChange: S,
    pinned: A
  }), e[19] = y, e[20] = S, e[21] = d, e[22] = A, e[23] = ie) : ie = e[23];
  const re = ie,
    se = !T && K === 0 && Q;
  let oe;
  e[24] !== S || e[25] !== f || e[26] !== n.panes ? (oe = () => {
    S(!1), n.panes.closePane({
      paneId: f
    });
  }, e[24] = S, e[25] = f, e[26] = n.panes, e[27] = oe) : oe = e[27];
  const le = oe;
  let ce;
  e[28] === Symbol.for("react.memo_cache_sentinel") ? (ce = chC(), e[28] = ce) : ce = e[28];
  const ae = ce;
  let de;
  e[29] !== le || e[30] !== se ? (de = se ? TIe(Cs, {
    content: TIe(to, {
      title: ae
    }),
    placement: "bottom",
    children: TIe(co, {
      "aria-label": ae,
      icon: "close",
      onClick: le,
      size: FNt,
      iconSize: BNt
    })
  }) : null, e[29] = le, e[30] = se, e[31] = de) : de = e[31];
  let ue;
  e[32] !== re || e[33] !== de ? (ue = GHn(iKb, {
    children: [re, de]
  }), e[32] = re, e[33] = de, e[34] = ue) : ue = e[34];
  const pe = ue,
    me = T && !r && K === 0,
    fe = H === Ot.File ? rKb.fileTabContent : void 0;
  let be;
  e[35] !== u || e[36] !== fe ? (be = TIe(RDt.Content, {
    onClickCapture: u,
    stylexStyles: fe
  }), e[35] = u, e[36] = fe, e[37] = be) : be = e[37];
  const ge = be;
  let _e;
  e[38] === Symbol.for("react.memo_cache_sentinel") ? (_e = {
    className: "glass-1n2onr6 glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j"
  }, e[38] = _e) : _e = e[38];
  const Ee = _e;
  let ye;
  e[39] !== k || e[40] !== l || e[41] !== f || e[42] !== o || e[43] !== n.manager || e[44] !== n.panes ? (ye = TIe(rHb, {
    appendTabToPane: k,
    editorPanelExternalDrop: l,
    manager: n.manager,
    onAppendFallbackChange: N,
    paneId: f,
    panes: n.panes,
    tabFilter: o
  }), e[39] = k, e[40] = l, e[41] = f, e[42] = o, e[43] = n.manager, e[44] = n.panes, e[45] = ye) : ye = e[45];
  const Te = ye;
  let Ce;
  e[46] !== f ? (Ce = {
    [o9s]: f
  }, e[46] = f, e[47] = Ce) : Ce = e[47];
  const De = T ? jRl : $Rl;
  let Re;
  e[48] === Symbol.for("react.memo_cache_sentinel") ? (Re = pi(s9s, "glass-jp7ctv"), e[48] = Re) : Re = e[48];
  const Me = b ? h : null,
    Fe = A ? void 0 : pe;
  let we;
  e[49] === Symbol.for("react.memo_cache_sentinel") ? (we = D("glass.editorPanel.tabsAriaLabel", "Apps"), e[49] = we) : we = e[49];
  const $e = I ? bfx : void 0;
  let Le;
  e[50] !== M || e[51] !== a || e[52] !== c || e[53] !== te || e[54] !== g || e[55] !== Fe || e[56] !== $e || e[57] !== o ? (Le = TIe(RDt.Tabs, {
    actions: Fe,
    activeSelectionExcludedTabIds: g,
    activeSelectionFallbackTabId: null,
    appendDropIndicator: M,
    ariaLabel: we,
    externalDrop: te,
    getTabPresentation: a,
    onEmptySpaceContextMenu: c,
    scopeActionsToVisibleTabs: !0,
    stylexStyles: $e,
    tabFilter: o
  }), e[50] = M, e[51] = a, e[52] = c, e[53] = te, e[54] = g, e[55] = Fe, e[56] = $e, e[57] = o, e[58] = Le) : Le = e[58];
  let qe;
  e[59] !== u || e[60] !== Me || e[61] !== Le ? (qe = GHn("div", {
    className: "glass-78zum5 glass-1qjc9v5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-h8yej3 glass-euugli glass-5yr21d",
    onClickCapture: u,
    children: [Me, Le]
  }), e[59] = u, e[60] = Me, e[61] = Le, e[62] = qe) : qe = e[62];
  let Ue;
  e[63] !== _ || e[64] !== pe || e[65] !== A || e[66] !== p ? (Ue = (A || _) && GHn(RDt.TrailingSection, {
    children: [A ? pe : null, _ ? p : null]
  }), e[63] = _, e[64] = pe, e[65] = A, e[66] = p, e[67] = Ue) : Ue = e[67];
  let Pe;
  e[68] !== qe || e[69] !== Ue ? (Pe = TIe("div", {
    className: Re,
    children: GHn(RDt.Bar, {
      onScrollableChange: P,
      rightInsetPx: 0,
      children: [qe, Ue]
    })
  }), e[68] = qe, e[69] = Ue, e[70] = Pe) : Pe = e[70];
  let Oe;
  e[71] !== H || e[72] !== ge || e[73] !== i || e[74] !== Te || e[75] !== s || e[76] !== w || e[77] !== f || e[78] !== me ? (Oe = TIe("div", {
    className: Ee.className,
    style: Ee.style,
    children: !me && H === Ot.File ? TIe(zYC, {
      currentAgentId: i,
      dropTarget: Te,
      groupId: f,
      manager: w,
      children: ge
    }, i) : GHn(iKb, {
      children: [me ? TIe(gfx, {
        actions: s
      }) : ge, Te]
    })
  }), e[71] = H, e[72] = ge, e[73] = i, e[74] = Te, e[75] = s, e[76] = w, e[77] = f, e[78] = me, e[79] = Oe) : Oe = e[79];
  let Je;
  e[80] !== f || e[81] !== De || e[82] !== Pe || e[83] !== Oe ? (Je = GHn(RDt.Group, {
    className: "editor-panel-tab-group",
    id: f,
    name: De,
    stable: !0,
    children: [Pe, Oe]
  }), e[80] = f, e[81] = De, e[82] = Pe, e[83] = Oe, e[84] = Je) : Je = e[84];
  let it;
  return e[85] !== Ce || e[86] !== Je ? (it = TIe("div", {
    className: "glass-jp7ctv",
    ...Ce,
    children: Je
  }), e[85] = Ce, e[86] = Je, e[87] = it) : it = e[87], it;
}
E();
function wfx({
  isLocal: t,
  agentId: e,
  workspaceId: n
}) {
  return t ? n : e;
}
aBv(), oWs(), E(), Rt(), Bm(), Uk(), F0();
import { c as Cfx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Ito, jsxs as Tfx } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Efx(t) {
  const e = Cfx(13),
    {
      message: n,
      onRetry: i
    } = t,
    r = JS();
  let s;
  e[0] !== r ? (s = () => r.toggleEditorPanelByUserIntent(), e[0] = r, e[1] = s) : s = e[1];
  const o = s,
    a = Op(YZt);
  let l;
  e[2] !== o || e[3] !== a ? (l = Ito("div", {
    className: "glass-10l6tqk glass-13vifvy glass-3m8u43 glass-f2gx5w glass-78zum5 glass-6s0dn4 glass-16b7oty glass-lvsv26 glass-67bb7w",
    "data-component": "editor-panel-workspace-error-view-toggle",
    children: Ito(fHn, {
      onToggle: o,
      panelShortcut: a,
      tooltipPlacement: "bottom",
      variant: "hide"
    })
  }), e[2] = o, e[3] = a, e[4] = l) : l = e[4];
  let c;
  e[5] !== i ? (c = {
    label: "Retry",
    onClick: i
  }, e[5] = i, e[6] = c) : c = e[6];
  let u;
  e[7] !== n || e[8] !== c ? (u = Ito("div", {
    className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-euugli glass-h8yej3",
    "data-component": "editor-panel-workspace-error-view-content",
    role: "alert",
    children: Ito(yp, {
      body: n,
      cta: c
    })
  }), e[7] = n, e[8] = c, e[9] = u) : u = e[9];
  let d;
  return e[10] !== l || e[11] !== u ? (d = Tfx("div", {
    className: "glass-10l6tqk glass-13vifvy glass-3m8u43 glass-1ey2m1c glass-u96u03 glass-78zum5 glass-6s0dn4 glass-l56j7k",
    "data-component": "editor-panel-workspace-error-view",
    children: [l, u]
  }), e[10] = l, e[11] = u, e[12] = d) : d = e[12], d;
}
x2t(), sW_(), LBi(), X$i(), E();
import { c as Ifx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as xfx, useState as kJi } from "./react-runtime/react/esm-index-production.js";
var Afx = 12e4;
function Rfx(t) {
  const e = Ifx(12),
    {
      resolved: n,
      enabled: i,
      onRetry: r,
      progressing: s
    } = t,
    o = t.timeoutMs ?? Afx,
    [a, l] = kJi(0),
    [c, u] = kJi(void 0),
    [d, h] = kJi(n);
  d !== n && (h(n), n || l(Nfx));
  const [p, f] = kJi(t.resetKey);
  p !== t.resetKey && (f(t.resetKey), l(Dfx));
  const [g, _] = kJi(s);
  g !== s && (_(s), l(Mfx));
  let b, y;
  e[0] !== i || e[1] !== a || e[2] !== s || e[3] !== n || e[4] !== o ? (b = () => {
    if (n || !i || s) return;
    const I = setTimeout(() => {
      u(a);
    }, o);
    return () => clearTimeout(I);
  }, y = [n, i, s, a, o], e[0] = i, e[1] = a, e[2] = s, e[3] = n, e[4] = o, e[5] = b, e[6] = y) : (b = e[5], y = e[6]), xfx(b, y);
  let S;
  e[7] !== r ? (S = () => {
    l(Pfx), r();
  }, e[7] = r, e[8] = S) : S = e[8];
  const k = S,
    w = !n && i && c === a;
  let T;
  return e[9] !== k || e[10] !== w ? (T = {
    timedOut: w,
    retry: k
  }, e[9] = k, e[10] = w, e[11] = T) : T = e[11], T;
}
function Pfx(t) {
  return t + 1;
}
function Mfx(t) {
  return t + 1;
}
function Dfx(t) {
  return t + 1;
}
function Nfx(t) {
  return t + 1;
}
E(), oMt();
import { c as Lfx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Ofx, useRef as Ffx } from "./react-runtime/react/esm-index-production.js";
function Bfx(t, e, n) {
  const i = Lfx(5),
    r = Ffx(void 0);
  let s, o;
  i[0] !== e || i[1] !== t || i[2] !== n ? (s = () => {
    const a = t.current;
    a === null || r.current === e || (r.current = e, hjC(a, n.focusedPanelId));
  }, o = [e, t, n], i[0] = e, i[1] = t, i[2] = n, i[3] = s, i[4] = o) : (s = i[3], o = i[4]), Ofx(s, o);
}
E(), Rr(), Sn(), l_();
import { useCallback as Ufx, useEffect as jfx, useRef as sKb } from "./react-runtime/react/esm-index-production.js";
function $fx(t, e, n) {
  if (!t.getGroup(e)) return new Map();
  const i = [];
  for (const o of t.getAllTabs()) {
    if (o.kind !== Ot.File || n !== void 0 && o.props.ownerAgentId !== n) continue;
    const a = o.props.filePath;
    if (!a) continue;
    const l = o.label;
    if (!l) continue;
    let c;
    try {
      const u = st.parse(a);
      c = Ta(Dc(u));
    } catch {
      continue;
    }
    i.push({
      id: o.id,
      label: l,
      parentFolder: c
    });
  }
  const r = new Map();
  for (const o of i) {
    let a = r.get(o.label);
    a || (a = [], r.set(o.label, a)), a.push(o);
  }
  const s = new Map();
  for (const [, o] of r) {
    if (o.length < 2) {
      for (const a of o) s.set(a.id, void 0);
      continue;
    }
    for (const a of o) s.set(a.id, a.parentFolder || void 0);
  }
  return s;
}
function Hfx(t, e, n) {
  const i = sKb(new Map()),
    r = sKb(!1),
    s = Ufx(() => {
      if (!r.current) {
        r.current = !0;
        try {
          const o = $fx(t, e, n),
            a = i.current;
          for (const [l, c] of o) {
            if (a.get(l) === c) continue;
            const u = t.getTab({
              groupId: e,
              tabId: l
            });
            !u || u.labelSecondary === c || t.setLabel({
              groupId: e,
              tabId: l,
              label: u.label ?? l,
              labelSecondary: c
            });
          }
          for (const [l, c] of a) {
            if (c === void 0 || o.has(l)) continue;
            const u = t.getTab({
              groupId: e,
              tabId: l
            });
            !u || u.labelSecondary === void 0 || t.setLabel({
              groupId: e,
              tabId: l,
              label: u.label ?? l,
              labelSecondary: void 0
            });
          }
          i.current = o;
        } finally {
          r.current = !1;
        }
      }
    }, [t, e, n]);
  jfx(() => {
    s();
    const o = [t.subscribe("tabPushed", s), t.subscribe("tabClosed", s), t.subscribe("tabPropsChanged", s), t.subscribe("tabLabelChanged", s)];
    return () => {
      for (const a of o) a();
    };
  }, [t, s]);
}
U$s(), E(), ux(), Rt(), Sn(), dO(), xS(), ul(), gv(), zo(), Ss(), jc(), Jy(), bs(), zin(), pu(), b1_(), Yn(), S1(), Dp(), unn(), Cu(), xc(), rx(), l_(), d1e(), W4i(), DX();
import { c as Wfx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Gfx, useRef as oKb, useState as qfx, useSyncExternalStore as xto } from "./react-runtime/react/esm-index-production.js";
E(), Rt(), bi(), OM(), ul(), Xx(), vKe(), Yn(), zf(), VHs(), EDt(), d1e();
import { c as zou } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Xmt, jsxs as aKb, Fragment as zfx } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Vfx(t) {
  const e = zou(30),
    {
      agentId: n
    } = t,
    i = Qe(oa),
    r = YAt();
  let s;
  e[0] !== n ? (s = w => FKt(w, n, Yfx), e[0] = n, e[1] = s) : s = e[1];
  const a = zl(i, s);
  let l, c, u, d, h, p, f, g, _, b;
  if (e[2] !== n || e[3] !== r || e[4] !== a) {
    b = Symbol.for("react.early_return_sentinel");
    e: {
      const w = szT({
        agentId: n,
        requestId: a,
        onCopy: r
      });
      if (w.length === 0) {
        b = null;
        break e;
      }
      u = vl.Section, c = vl.SubMenu, e[15] === Symbol.for("react.memo_cache_sentinel") ? (_ = Xmt(vl.SubMenuTrigger, {
        delay: 300,
        label: "Copy",
        openOnHover: !0,
        children: "Copy"
      }), e[15] = _) : _ = e[15], l = vl.SubMenuContent, d = "Copy", h = hLs, p = kI, f = GM, g = w.map(Kfx);
    }
    e[2] = n, e[3] = r, e[4] = a, e[5] = l, e[6] = c, e[7] = u, e[8] = d, e[9] = h, e[10] = p, e[11] = f, e[12] = g, e[13] = _, e[14] = b;
  } else l = e[5], c = e[6], u = e[7], d = e[8], h = e[9], p = e[10], f = e[11], g = e[12], _ = e[13], b = e[14];
  if (b !== Symbol.for("react.early_return_sentinel")) return b;
  let y;
  e[16] !== l || e[17] !== d || e[18] !== h || e[19] !== p || e[20] !== f || e[21] !== g ? (y = Xmt(l, {
    "aria-label": d,
    maxHeight: h,
    maxWidth: p,
    minWidth: f,
    children: g
  }), e[16] = l, e[17] = d, e[18] = h, e[19] = p, e[20] = f, e[21] = g, e[22] = y) : y = e[22];
  let S;
  e[23] !== c || e[24] !== _ || e[25] !== y ? (S = aKb(c, {
    children: [_, y]
  }), e[23] = c, e[24] = _, e[25] = y, e[26] = S) : S = e[26];
  let k;
  return e[27] !== u || e[28] !== S ? (k = Xmt(u, {
    children: S
  }), e[27] = u, e[28] = S, e[29] = k) : k = e[29], k;
}
function Kfx(t) {
  return Xmt(vl.Item, {
    leading: t.icon ? Xmt($t, {
      name: t.icon
    }) : void 0,
    onSelect: t.onSelect,
    children: t.label
  }, t.id);
}
function Yfx(t) {
  return QK_({
    chatGenerationUUID: t.data.chatGenerationUUID,
    latestCloudAgentTurnRequestId: t.data.latestCloudAgentTurnRequestId,
    latestChatGenerationUUID: t.data.latestChatGenerationUUID
  });
}
function Xfx(t) {
  const e = zou(6),
    {
      agentId: n
    } = t,
    i = Qe(oa),
    r = Qe($7n);
  let s;
  e[0] !== n || e[1] !== i || e[2] !== r ? (s = () => {
    const u = i.getAgentHeader(n);
    u === void 0 || u.isArchived.value || !LHi(u).archive || r.archiveAgentWithUndoToast({
      agentId: n,
      agentName: u.name.value,
      source: u.source,
      archiveOptions: {
        closePullRequest: !1,
        cleanupWorktrees: !0
      },
      onDidUndoError: Sr
    }).catch(Sr);
  }, e[0] = n, e[1] = i, e[2] = r, e[3] = s) : s = e[3];
  const o = s,
    a = i.getAgentHeader(n);
  if (!(a !== void 0 && !a.isArchived.value && LHi(a).archive)) return null;
  let c;
  return e[4] !== o ? (c = Xmt(vl.Section, {
    children: Xmt(vl.Item, {
      onSelect: o,
      children: "Archive"
    })
  }), e[4] = o, e[5] = c) : c = e[5], c;
}
function Qfx(t) {
  const e = zou(2),
    {
      agentId: n
    } = t;
  let i;
  return e[0] !== n ? (i = aKb(zfx, {
    children: [Xmt(Vfx, {
      agentId: n
    }), Xmt(Xfx, {
      agentId: n
    })]
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
G7n(), ECs(), E(), Rt(), Ng();
var lKb = kWe("browser-url", () => Ge.object({
  url: Ge.string(),
  title: Ge.string(),
  favicon: Ge.string().optional()
}));
E(), l_(), h6n();
function Zfx({
  kind: t,
  isPreview: e,
  onClose: n,
  onPinPreview: i
}) {
  switch (t) {
    case Ot.Browser:
    case Ot.File:
    case Ot.Terminal:
    case Ot.Pr:
      return {
        ...LAv(e, i),
        onClose: n
      };
    case Ot.Plan:
    case Ot.AgentChanges:
    case Ot.AgentFiles:
    case Ot.AgentVnc:
    case Ot.Canvas:
    case Ot.SideChat:
    case Ot.Context:
    case Ot.MainBotTasks:
    case Ot.AgentContext:
    case Ot.Machine:
    case Ot.VoiceCallTranscript:
      return {
        onClose: n
      };
    case Ot.AgentChat:
    case Ot.Diff:
    case Ot.EnvironmentSetup:
    case Ot.Gallery:
    case Ot.ColorReference:
    case Ot.Output:
    case Ot.Vnc:
      return;
    default:
      return t;
  }
}
E(), Yi(), uXe();
function Jfx(t) {
  const {
      tabId: e,
      fileUri: n,
      activeWorkspace: i,
      currentAgentId: r,
      glassActiveAgentService: s,
      commandService: o,
      hostService: a,
      analyticsService: l
    } = t,
    c = {
      uri: n,
      uris: [n],
      isDirectory: !1,
      activeWorkspace: i,
      editorPanelWorkspace: i
    };
  return [...XzC(c).map(d => egx({
    tabId: e,
    entry: d,
    menuContext: c,
    currentAgentId: r,
    glassActiveAgentService: s,
    commandService: o
  })), {
    kind: "separator",
    id: `${e}-sep-open-in-editor`
  }, {
    kind: "item",
    id: `${e}-open-in-editor`,
    label: "Open in IDE",
    onSelect: async () => {
      l?.trackEvent("glass.ide_window.opened", {
        source: "file_tab_context_menu"
      });
      const h = {
        forceReuseWindow: !0,
        cursorForceNewWindow: !0,
        remoteAuthority: n.scheme === Mt.vscodeRemote ? n.authority : null,
        cursorOpenSource: "glass_file_tab_open_in_ide"
      };
      try {
        (await a.cursorOpenWindow([{
          fileUri: n
        }], h)).length === 0 && (await a.openWindow([{
          fileUri: n
        }], h));
      } catch (p) {
        console.error("[GlassEditorPanel] Failed to open file in editor window:", p);
      }
    }
  }];
}
function egx(t) {
  const {
    tabId: e,
    entry: n,
    menuContext: i,
    currentAgentId: r,
    glassActiveAgentService: s,
    commandService: o
  } = t;
  return n.kind === "separator" ? {
    kind: "separator",
    id: `${e}-${n.id}`
  } : {
    kind: "item",
    id: `${e}-${n.id}`,
    label: n.label,
    onSelect: () => mnn(n, i, o, s, r)
  };
}
j9s(), E(), Mnc(), Ime();
function tgx(t) {
  return {
    ariaLabel: "Copy pull request link",
    targetKey: t.prUrl.trim(),
    onCopy: async () => {
      try {
        await nEs({
          prUrl: t.prUrl,
          aiService: t.aiService,
          adminSettingsService: t.adminSettingsService,
          experimentService: t.experimentService,
          cloudEnvironmentTemplateService: t.cloudEnvironmentTemplateService,
          clipboardService: t.clipboardService,
          onResolveError: e => {
            t.logService.error("[GlassEditorPanelTabStrip] Failed to resolve preferred PR URL for copy:", e);
          }
        });
      } catch (e) {
        throw t.logService.error("[GlassEditorPanelTabStrip] Failed to copy PR URL:", e), e;
      }
    }
  };
}
function ngx(t) {
  return {
    ariaLabel: "Copy canvas link",
    targetKey: t.shareUrl.trim(),
    onCopy: async () => {
      const e = t.shareUrl.trim();
      e && (await Pnc({
        clipboardService: t.clipboardService,
        notificationService: t.notificationService,
        shareUrl: e,
        notifyOnSuccess: !1
      }));
    }
  };
}
tK();
import { jsx as Ato } from "./react-runtime/react/esm-jsx-runtime-production.js";
var igx = ["Files", "CodeFiles"],
  rgx = {
    prCard: {
      kzqmXN: "glass-1dz1jew",
      $$css: !0
    }
  };
function sgx(t, e) {
  const n = e.getLiveAgentId?.() ?? e.currentAgentId;
  return t.kind === Ot.AgentChat && e.editorPanelFullscreen !== !0 || e.restrictEditorPanelToConfiguration && !MRl(t.kind) || t.kind === Ot.MainBotTasks != (e.restrictEditorPanelToMainBot === !0) ? !1 : e.isTabVisibleForAgent(t, n);
}
function ogx(t) {
  return t.some(e => e.kind === Ot.Browser);
}
function agx(t) {
  return t.editorPanelFullscreen && !t.activePaneTabKinds.some(e => e === Ot.SideChat || e === Ot.AgentChat);
}
function lgx(t) {
  if (t.kind === Ot.Pr) {
    const e = typeof t.props.prUrl == "string" ? t.props.prUrl : void 0;
    return !!dN(e ?? aEe(t.id));
  }
  return t.kind === Ot.Canvas ? !!(typeof t.props.canvasShareUrl == "string" ? t.props.canvasShareUrl.trim() : void 0) : !1;
}
function cgx({
  tabPersistenceService: t,
  handlePinPreviewTab: e
}) {
  return {
    tabPersistenceService: t,
    handlePinPreviewTab: e,
    closeHandlers: new Map(),
    pinHandlers: new Map()
  };
}
function ugx(t) {
  const e = Wfx(86),
    {
      workspace: n,
      tabPersistenceService: i,
      fileDecorationService: r,
      currentAgentId: s,
      resolvedAgentReference: o,
      handlePinPreviewTab: a,
      activeEditorTabId: l,
      renamingTabId: c,
      setRenamingTabId: u
    } = t,
    [d, h] = qfx(l);
  d !== l && (h(l), c !== null && u(null));
  const {
      fileService: p,
      routeServices: f,
      routingServices: g
    } = _1_(n),
    _ = ji(n, iu),
    b = Qe(Sb),
    y = ji(n, el),
    S = ji(n, Lc),
    k = ji(n, Ql),
    w = Qe(fb),
    T = Qe(Pr),
    I = Qe($1),
    A = Qe($C),
    P = ji(n, Zr),
    M = Qe(Jp),
    N = Qe(oa),
    {
      tryRenameAgent: O
    } = Vin();
  let U;
  e[0] !== o.header.id || e[1] !== n ? (U = {
    editorPanelAgentId: o.header.id,
    agentWorkspace: n
  }, e[0] = o.header.id, e[1] = n, e[2] = U) : U = e[2];
  const {
      activeWorkspace: j
    } = U9s(U),
    $ = Np(j, oXe),
    H = oKb(0);
  let W;
  e[3] !== r ? (W = ht => {
    const xe = r.onDidChange(() => {
      H.current = H.current + 1, ht();
    });
    return () => xe.dispose();
  }, e[3] = r, e[4] = W) : W = e[4];
  const z = W;
  let K;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (K = () => H.current, e[5] = K) : K = e[5];
  const Y = xto(z, K);
  let Q;
  e[6] !== i.manager ? (Q = ht => {
    const xe = i.manager,
      lt = [xe.subscribe("tabPushed", ht), xe.subscribe("tabClosed", ht), xe.subscribe("tabPropsChanged", ht)];
    return () => {
      for (const He of lt) He();
    };
  }, e[6] = i.manager, e[7] = Q) : Q = e[7];
  const X = Q;
  let ee;
  e[8] !== i.manager ? (ee = () => i.manager.getAllTabs().some(lgx), e[8] = i.manager, e[9] = ee) : ee = e[9];
  const te = ee,
    ie = xto(X, te, te),
    re = yb("glass_editor_panel_tab_copy_link", ie);
  let se;
  e[10] !== i.manager ? (se = () => {
    const ht = i.manager.getAllTabs(),
      xe = [];
    for (const lt of ht) if (lt.kind === Ot.File) {
      const He = lt.props.filePath;
      He && xe.push([lt.id, He]);
    }
    return xe.sort(mgx), JSON.stringify(xe);
  }, e[10] = i.manager, e[11] = se) : se = e[11];
  const oe = se,
    le = xto(X, oe, oe);
  let ce;
  if (e[12] !== P || e[13] !== _ || e[14] !== s || e[15] !== le || e[16] !== M || e[17] !== A || e[18] !== n) {
    ce = new Map();
    const ht = JSON.parse(le);
    for (const [xe, lt] of ht) {
      let He;
      try {
        He = st.parse(lt);
      } catch {
        continue;
      }
      ce.set(xe, Jfx({
        tabId: xe,
        fileUri: He,
        activeWorkspace: n,
        currentAgentId: s,
        glassActiveAgentService: M,
        commandService: _,
        hostService: A,
        analyticsService: P
      }));
    }
    e[12] = P, e[13] = _, e[14] = s, e[15] = le, e[16] = M, e[17] = A, e[18] = n, e[19] = ce;
  } else ce = e[19];
  const ae = ce;
  let de;
  e[20] !== i.manager ? (de = () => i.manager.getAllTabs().flatMap(pgx).filter(hgx).join(`
`), e[20] = i.manager, e[21] = de) : de = e[21];
  const ue = de,
    pe = xto(X, ue, ue),
    me = _l("cloud_team_projects"),
    fe = nVT(me ? N : void 0, pe);
  let be;
  e[22] !== a || e[23] !== i ? (be = cgx({
    tabPersistenceService: i,
    handlePinPreviewTab: a
  }), e[22] = a, e[23] = i, e[24] = be) : be = e[24];
  const ge = be;
  let _e;
  e[25] === Symbol.for("react.memo_cache_sentinel") ? (_e = new Map(), e[25] = _e) : _e = e[25];
  const Ee = oKb(_e);
  let ye;
  e[26] !== w || e[27] !== N || e[28] !== k || e[29] !== b || e[30] !== I || e[31] !== T || e[32] !== r || e[33] !== ae || e[34] !== S || e[35] !== fe || e[36] !== y || e[37] !== c || e[38] !== u || e[39] !== ge || e[40] !== re || e[41] !== i || e[42] !== O ? (ye = ht => {
    const xe = p1s(ht);
    let lt, He, Ne;
    if (ht.kind === Ot.File) {
      const Gt = ht.props.filePath;
      if (Gt) try {
        Ne = st.parse(Gt);
        const jt = r.getDecoration(Ne);
        jt && (lt = jt.letter, He = jt.status);
      } catch {}
    }
    let tt = ge.closeHandlers.get(ht.id);
    if (!tt) {
      const Gt = ht.id;
      tt = () => {
        ge.tabPersistenceService.closeTab(Gt);
      }, ge.closeHandlers.set(Gt, tt);
    }
    let ot = ge.pinHandlers.get(ht.id);
    if (!ot) {
      const Gt = ht.id;
      ot = () => ge.handlePinPreviewTab(Gt), ge.pinHandlers.set(Gt, ot);
    }
    const gt = ht.kind === Ot.File && Ne ? ae.get(ht.id) : void 0,
      pt = Zfx({
        kind: ht.kind,
        isPreview: ht.props.preview === !0,
        onClose: tt,
        onPinPreview: ot
      }),
      mt = [];
    pt?.preview === !0 && mt.push({
      kind: "item",
      id: `${ht.id}-keep-open`,
      label: "Keep Open",
      onSelect: ot
    }), Bog(ht) && mt.push({
      kind: "item",
      id: `${ht.id}-pin-to-workspace`,
      label: "Pin to workspace",
      onSelect: () => i.pinTabToWorkspace(ht.id)
    });
    let bt;
    mt.length === 0 ? bt = gt : bt = gt && gt.length > 0 ? [...mt, {
      kind: "separator",
      id: `${ht.id}-sep-pin-workspace`
    }, ...gt] : mt;
    const Et = ht.kind === Ot.File || ht.kind === Ot.Terminal ? {
        ...(pt ?? {}),
        focusOnActivation: !0
      } : pt,
      Tt = bt ? {
        ...Et,
        contextMenuItems: bt
      } : Et;
    if (ht.kind === Ot.Pr) {
      const Gt = typeof ht.props.prTitle == "string" ? ht.props.prTitle.trim() : "",
        jt = Gt ? ht.label ? `${ht.label}: ${Gt}` : Gt : void 0,
        Ft = typeof ht.props.prUrl == "string" ? ht.props.prUrl : void 0,
        Wt = dN(Ft ?? aEe(ht.id)),
        nn = Wt ? lI(Wt) : void 0;
      return {
        ...Tt,
        ...(Wt && nn && Gt ? {
          renderHoverTrigger: (tn, gn) => Ato(zY.Trigger, {
            content: Ato(zY.Popup, {
              ariaLabel: "Pull request details",
              maxHeight: 300,
              surfaceStyle: rgx.prCard,
              children: Ato(aU0, {
                prLink: nn,
                prUrl: Wt,
                title: Gt
              })
            }),
            disabled: gn,
            children: tn
          })
        } : jt ? {
          tooltipTitle: jt
        } : {}),
        ...(Wt && re ? {
          copyLink: tgx({
            prUrl: Wt,
            clipboardService: b,
            notificationService: y,
            logService: S,
            aiService: k,
            adminSettingsService: w,
            experimentService: T,
            cloudEnvironmentTemplateService: I
          })
        } : {})
      };
    }
    if (ht.kind === Ot.VoiceCallTranscript && ht.label) return {
      ...Tt,
      tooltipTitle: ht.label
    };
    if (ht.kind === Ot.Canvas) {
      const Gt = typeof ht.props.canvasShareUrl == "string" ? ht.props.canvasShareUrl.trim() : void 0;
      return !Gt || !re ? Tt : {
        ...Tt,
        copyLink: ngx({
          shareUrl: Gt,
          clipboardService: b,
          notificationService: y
        })
      };
    }
    if (ht.kind === Ot.Terminal) {
      const Gt = i.manager.definitions[Ot.Terminal].defaultLabel,
        jt = ht.props.customLabel,
        Ft = (typeof jt == "string" ? jt : ht.label) ?? Gt,
        Wt = ht.props.agentControlled ? "amber" : void 0,
        nn = ht.props.agentControlled ? "infinity" : void 0;
      return c === ht.id ? {
        ...Et,
        tint: Wt,
        icon: nn,
        labelEdit: {
          mode: "editing",
          initialValue: Ft,
          onCommit: tn => {
            i.renameTerminalTab({
              tabId: ht.id,
              customLabel: tn
            }), u(null);
          },
          onCancel: () => u(null)
        }
      } : {
        ...Et,
        tint: Wt,
        icon: nn,
        labelEdit: {
          mode: "idle",
          onRequestEdit: () => u(ht.id)
        }
      };
    }
    if (ht.kind === Ot.SideChat) {
      const Gt = typeof ht.props.agentId == "string" ? ht.props.agentId.trim() : "",
        jt = Wt => {
          if (Gt === "") return Wt;
          let nn = Ee.current.get(Gt);
          return nn === void 0 && (nn = Ato(Qfx, {
            agentId: Gt
          }), Ee.current.set(Gt, nn)), {
            ...Wt,
            contextMenuExtra: nn
          };
        },
        Ft = Gt ? N.getAgentHeader(Gt) : void 0;
      return Ft === void 0 || !JBn(Ft) || fe.has(Gt) || ijs(Ft) ? jt(Tt) : c === ht.id ? jt({
        ...Tt,
        labelEdit: {
          mode: "editing",
          initialValue: Ft.name.value.trim() || ht.label || "",
          maxLength: rjs,
          onCommit: Wt => {
            const nn = ht.label ?? Ft.name.value.trim();
            i.setSideChatTabLabel({
              agentId: Gt,
              label: Wt
            }), u(null), O(Ft, Wt).then(tn => {
              if (tn.kind !== "failed") return;
              i.manager.getTab({
                groupId: Ds,
                tabId: ht.id
              })?.label === Wt && i.setSideChatTabLabel({
                agentId: Gt,
                label: nn
              });
            });
          },
          onCancel: () => u(null)
        }
      }) : jt({
        ...Tt,
        labelEdit: {
          mode: "idle",
          onRequestEdit: () => u(ht.id)
        }
      });
    }
    return xe ? {
      ...Tt,
      placeholderTab: !0,
      decorationLetter: lt,
      decorationStatus: He
    } : lt ? {
      ...Tt,
      decorationLetter: lt,
      decorationStatus: He
    } : Tt;
  }, e[26] = w, e[27] = N, e[28] = k, e[29] = b, e[30] = I, e[31] = T, e[32] = r, e[33] = ae, e[34] = S, e[35] = fe, e[36] = y, e[37] = c, e[38] = u, e[39] = ge, e[40] = re, e[41] = i, e[42] = O, e[43] = ye) : ye = e[43];
  const Te = ye;
  let Ce;
  e[44] !== ge || e[45] !== i.manager ? (Ce = () => i.manager.subscribe("tabClosed", xe => {
    ge.closeHandlers.delete(xe.tabId), ge.pinHandlers.delete(xe.tabId);
  }), e[44] = ge, e[45] = i.manager, e[46] = Ce) : Ce = e[46];
  let De;
  e[47] !== ge || e[48] !== i ? (De = [ge, i], e[47] = ge, e[48] = i, e[49] = De) : De = e[49], Gfx(Ce, De);
  let Re;
  e[50] !== i ? (Re = () => GXI(i.manager, i.getActiveTabId()), e[50] = i, e[51] = Re) : Re = e[51];
  const Me = Re;
  let Fe;
  e[52] !== Me ? (Fe = ht => {
    const xe = Me();
    return xe && ht(xe) ? xe.id : void 0;
  }, e[52] = Me, e[53] = Fe) : Fe = e[53];
  const we = Fe;
  let $e;
  e[54] !== $ ? ($e = ht => {
    try {
      const xe = st.parse(ht);
      if (xe.scheme) return xe;
    } catch {}
    return $?.resolveUriFromPath(ht);
  }, e[54] = $, e[55] = $e) : $e = e[55];
  const Le = $e;
  let qe;
  e[56] !== l || e[57] !== s || e[58] !== Me || e[59] !== we || e[60] !== Le || e[61] !== f || e[62] !== g || e[63] !== i ? (qe = async ht => {
    if (kHn(ht, lKb)) return i.createBrowserTab({
      url: ht.payload.url,
      focusOmnibar: !1
    }) ? we(dgx) : void 0;
    if (!kHn(ht, Cwe) || ht.payload.isDirectory) return;
    const xe = Le(ht.payload.filePath);
    if (!xe) return;
    const lt = l === null ? void 0 : i.manager.getTab({
        groupId: Ds,
        tabId: l
      }),
      He = lt?.kind === Ot.File ? lt.props.editorType : void 0;
    return (await XPs(f, g, {
      uri: xe,
      ...(He ? {
        editorType: He
      } : {})
    }, s)).kind === "opened" ? Me()?.id : void 0;
  }, e[56] = l, e[57] = s, e[58] = Me, e[59] = we, e[60] = Le, e[61] = f, e[62] = g, e[63] = i, e[64] = qe) : qe = e[64];
  const Ue = qe;
  let Pe;
  e[65] !== s || e[66] !== Me || e[67] !== f || e[68] !== g ? (Pe = async ht => (await XPs(f, g, {
    uri: ht
  }, s)).kind === "opened" ? Me()?.id : void 0, e[65] = s, e[66] = Me, e[67] = f, e[68] = g, e[69] = Pe) : Pe = e[69];
  const Oe = Pe;
  let Je;
  e[70] !== s || e[71] !== p || e[72] !== Oe || e[73] !== i ? (Je = (ht, xe) => {
    const lt = new Set(),
      He = [];
    for (const Ne of Z2r(ht)) {
      const tt = Ne.resource;
      !st.isUri(tt) || lt.has(tt.toString()) || (lt.add(tt.toString()), He.push(tt));
    }
    He.length !== 0 && (async () => {
      i.panes.tilingManager.setFocusedPanel(xe.targetGroupId);
      let Ne = xe;
      for (const tt of He) {
        try {
          if ((await p.stat(tt)).isDirectory) continue;
        } catch {
          continue;
        }
        const ot = await Oe(tt);
        ot && (nHb({
          tabId: ot,
          destination: Ne,
          manager: i.manager,
          panes: i.panes,
          isVisibleTab: gt => i.isTabVisibleForAgent(gt, s)
        }), Ne.kind === "strip" && (Ne = {
          ...Ne,
          targetVisibleIndex: Ne.targetVisibleIndex + 1
        }));
      }
    })();
  }, e[70] = s, e[71] = p, e[72] = Oe, e[73] = i, e[74] = Je) : Je = e[74];
  const it = Je;
  let rt;
  e[75] === Symbol.for("react.memo_cache_sentinel") ? (rt = [lKb, Cwe], e[75] = rt) : rt = e[75];
  let Ke;
  e[76] !== s || e[77] !== Ue || e[78] !== i ? (Ke = (ht, xe) => zXI({
    data: ht,
    destination: xe,
    manager: i.manager,
    panes: i.panes,
    isVisibleTab: lt => i.isTabVisibleForAgent(lt, s),
    resolveStandardDrop: Ue
  }), e[76] = s, e[77] = Ue, e[78] = i, e[79] = Ke) : Ke = e[79];
  let nt;
  e[80] !== it || e[81] !== Ke ? (nt = {
    accept: rt,
    acceptNativeTypes: igx,
    handleDrop: Ke,
    handleNativeFileDrop: it
  }, e[80] = it, e[81] = Ke, e[82] = nt) : nt = e[82];
  const ze = nt;
  let ct;
  return e[83] !== ze || e[84] !== Te ? (ct = {
    getTabPresentation: Te,
    editorPanelExternalDrop: ze
  }, e[83] = ze, e[84] = Te, e[85] = ct) : ct = e[85], ct;
}
function dgx(t) {
  return t.kind === Ot.Browser;
}
function hgx(t) {
  return t !== "";
}
function pgx(t) {
  return t.kind === Ot.SideChat && typeof t.props.agentId == "string" ? [t.props.agentId.trim()] : [];
}
function mgx(t, e) {
  return t[0] < e[0] ? -1 : t[0] > e[0] ? 1 : 0;
}
Tdt(), ZN_(), E(), Rt();
import { c as Rto } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as D5, jsxs as cKb, Fragment as fgx } from "./react-runtime/react/esm-jsx-runtime-production.js";