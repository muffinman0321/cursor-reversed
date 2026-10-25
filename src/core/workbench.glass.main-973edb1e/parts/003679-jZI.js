function jZI(t) {
  const e = Hmt(51),
    {
      activeConversationId: n,
      paneId: i,
      surface: r
    } = t,
    {
      isFocusedPane: s,
      focusPromptOnActivate: o,
      onPromptFocusSettled: a,
      conversationSidecar: l
    } = BZI(r, i),
    c = d4n(!0);
  let u;
  e[0] !== n || e[1] !== r.instance.projectAgentId || e[2] !== r.rootAgentReference ? (u = {
    agentId: n,
    rootAgentId: r.instance.projectAgentId,
    rootAgentReference: r.rootAgentReference
  }, e[0] = n, e[1] = r.instance.projectAgentId, e[2] = r.rootAgentReference, e[3] = u) : u = e[3];
  const d = FZI(u),
    h = d.kind === "ready" ? d.agentReference : void 0;
  let p;
  e[4] !== n || e[5] !== r ? (p = () => {
    r.instance.pinConversationTab(n), r.onDidSendFollowupUserMessage?.();
  }, e[4] = n, e[5] = r, e[6] = p) : p = e[6];
  const f = p;
  let g;
  e[7] !== r.instance ? (g = Y => EQI(r.instance, Y), e[7] = r.instance, e[8] = g) : g = e[8];
  const _ = g,
    b = r.editorPanelFocusedRef,
    y = r.editorPanelWorkspace,
    S = r.onComposerHandleChange,
    k = r.onInitialVisibleContentReady,
    w = r.onNewAgentWithContent,
    T = r.onSelectAgent;
  let I;
  e[9] !== r ? (I = TQI(r), e[9] = r, e[10] = I) : I = e[10];
  let A;
  e[11] !== c || e[12] !== f || e[13] !== a || e[14] !== r.editorPanelFocusedRef || e[15] !== r.editorPanelWorkspace || e[16] !== r.onComposerHandleChange || e[17] !== r.onInitialVisibleContentReady || e[18] !== r.onNewAgentWithContent || e[19] !== r.onSelectAgent || e[20] !== I ? (A = {
    allowInputWhenInactive: !0,
    composerMaxWidthPx: c,
    editorPanelFocusedRef: b,
    editorPanelWorkspace: y,
    onDidSendFollowupUserMessage: f,
    onHandleChange: S,
    onInitialVisibleContentReady: k,
    onNewAgentWithContent: w,
    onPromptFocusSettled: a,
    onSelectAgent: T,
    ...I
  }, e[11] = c, e[12] = f, e[13] = a, e[14] = r.editorPanelFocusedRef, e[15] = r.editorPanelWorkspace, e[16] = r.onComposerHandleChange, e[17] = r.onInitialVisibleContentReady, e[18] = r.onNewAgentWithContent, e[19] = r.onSelectAgent, e[20] = I, e[21] = A) : A = e[21];
  const P = A;
  let M, N, O, U, j;
  if (e[22] !== i || e[23] !== r.instance.panes.tilingManager) {
    const Y = {
      className: "glass-1n2onr6 glass-78zum5 glass-5yr21d glass-2lwn1j glass-euugli glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-6ikm8r glass-10wlt62 glass-493x5y glass-hlp2gg"
    };
    M = lYv, U = r.instance.panes.tilingManager, j = i, N = Y, O = pi("agent-panel", Y.className), e[22] = i, e[23] = r.instance.panes.tilingManager, e[24] = M, e[25] = N, e[26] = O, e[27] = U, e[28] = j;
  } else M = e[24], N = e[25], O = e[26], U = e[27], j = e[28];
  let $;
  e[29] !== n ? ($ = {
    [SLn]: n
  }, e[29] = n, e[30] = $) : $ = e[30];
  const H = r.rootLoadError === void 0 ? n : void 0,
    W = r.rootAgentReference === void 0 || n === r.instance.projectAgentId;
  let z;
  e[31] !== l || e[32] !== o || e[33] !== _ || e[34] !== s || e[35] !== h || e[36] !== P || e[37] !== H || e[38] !== W ? (z = Mre(dHb, {
    conversationSidecar: l,
    focusPromptOnActivate: o,
    focusPromptOnActiveMount: _,
    isFocusedPane: s,
    selectedAgentId: H,
    selectedAgentLoadedByHost: W,
    selectedAgentReference: h,
    surfaceProps: P
  }), e[31] = l, e[32] = o, e[33] = _, e[34] = s, e[35] = h, e[36] = P, e[37] = H, e[38] = W, e[39] = z) : z = e[39];
  let K;
  e[40] !== r.rootLoadError || e[41] !== N || e[42] !== O || e[43] !== $ || e[44] !== z ? (K = Zru("div", {
    ...N,
    className: O,
    "data-component": "agent-panel",
    ...$,
    children: [r.rootLoadError, z]
  }), e[40] = r.rootLoadError, e[41] = N, e[42] = O, e[43] = $, e[44] = z, e[45] = K) : K = e[45];
  let G;
  return e[46] !== M || e[47] !== U || e[48] !== j || e[49] !== K ? (G = Mre(M, {
    manager: U,
    panelId: j,
    children: K
  }), e[46] = M, e[47] = U, e[48] = j, e[49] = K, e[50] = G) : G = e[50], G;
}
var AHb = {
    tabSystemRootAgent: {
      kGuDYH: "glass-1qlqyl8",
      kLWn49: "glass-15bjb6t",
      $$css: !0
    }
  },
  $ZI = () => !0;
function RHb(t) {
  const e = Hmt(93),
    {
      rootAgentReference: n,
      rootHeader: i,
      rootLoadError: r,
      instance: s,
      agentDrop: o,
      scrollRestoreStore: a,
      conversationSidecar: l,
      isFocused: c,
      acceptsAgentDrops: u,
      onTabStripHoverChange: d,
      showUsageStatusBar: h,
      editorPanelFocusedRef: p,
      leadingControls: f,
      trailingSection: g,
      isRenameRequested: _,
      onRenameRequestHandled: b,
      onComposerHandleChange: y,
      onDidSendFollowupUserMessage: S,
      onNewAgentWithContent: k,
      onSelectAgent: w
    } = t,
    T = i.id;
  let I;
  e[0] !== n || e[1] !== i ? (I = n ?? {
    header: i
  }, e[0] = n, e[1] = i, e[2] = I) : I = e[2];
  const A = I,
    P = n === void 0,
    M = Qe(oa),
    {
      isPaneChromeReady: N,
      markInitialVisibleContentReady: O
    } = KQI();
  let U;
  e[3] !== u || e[4] !== o || e[5] !== c || e[6] !== d || e[7] !== a || e[8] !== h ? (U = {
    agentDrop: o,
    scrollRestoreStore: a,
    isFocused: c,
    acceptsAgentDrops: u,
    onTabStripHoverChange: d,
    showUsageStatusBar: h
  }, e[3] = u, e[4] = o, e[5] = c, e[6] = d, e[7] = a, e[8] = h, e[9] = U) : U = e[9];
  const j = U;
  let $, H;
  e[10] !== s ? ($ = () => {
    const Oe = s.retainSurface();
    return () => Oe.dispose();
  }, H = [s], e[10] = s, e[11] = $, e[12] = H) : ($ = e[11], H = e[12]), Q$b($, H);
  const W = xXI(d7i);
  let z, K;
  e[13] !== s || e[14] !== W || e[15] !== P ? (z = () => {
    if (!(P || W)) return s.setAttached(!0), () => {
      s.setAttached(!1);
    };
  }, K = [s, W, P], e[13] = s, e[14] = W, e[15] = P, e[16] = z, e[17] = K) : (z = e[16], K = e[17]), Q$b(z, K);
  let G;
  e[18] !== c || e[19] !== P ? (G = {
    isFocused: c,
    rootLoading: P
  }, e[18] = c, e[19] = P, e[20] = G) : G = e[20], eZI(s, T, G);
  const Y = s6(n, Oc.Composer),
    Q = $y(Y, dh);
  let X, ee;
  e[21] !== s || e[22] !== Q ? (X = () => {
    if (Q === void 0) return;
    const Oe = () => s.setNewestEditorTabSequence(Q.newestRestorableRecentlyClosedSequence());
    Oe();
    const Je = Q.onDidChangeRecentlyClosedTabs(Oe);
    return () => Je.dispose();
  }, ee = [s, Q], e[21] = s, e[22] = Q, e[23] = X, e[24] = ee) : (X = e[23], ee = e[24]), AXI(X, ee);
  const te = y ?? LZI;
  let ie;
  e[25] !== p || e[26] !== Y || e[27] !== j || e[28] !== s || e[29] !== O || e[30] !== S || e[31] !== k || e[32] !== w || e[33] !== n || e[34] !== r || e[35] !== te ? (ie = {
    instance: s,
    host: j,
    rootAgentReference: n,
    rootLoadError: r,
    onInitialVisibleContentReady: O,
    editorPanelFocusedRef: p,
    editorPanelWorkspace: Y,
    onComposerHandleChange: te,
    onDidSendFollowupUserMessage: S,
    onNewAgentWithContent: k,
    onSelectAgent: w
  }, e[25] = p, e[26] = Y, e[27] = j, e[28] = s, e[29] = O, e[30] = S, e[31] = k, e[32] = w, e[33] = n, e[34] = r, e[35] = te, e[36] = ie) : ie = e[36];
  const re = ie,
    {
      conversationHeaders: se,
      tabLabelHeaders: oe,
      discoveredCloudSubagentIds: le
    } = QQI(s, A, s.profile.canCreateThreads || N);
  let ce;
  e[37] !== A || e[38] !== Q ? (ce = {
    projectAgentReference: A,
    tabPersistenceService: Q
  }, e[37] = A, e[38] = Q, e[39] = ce) : ce = e[39], jQI(ce);
  let ae;
  e[40] !== se || e[41] !== le || e[42] !== T ? (ae = OXI({
    projectAgentId: T,
    conversationHeaders: se,
    cloudSubagentIds: le
  }), e[40] = se, e[41] = le, e[42] = T, e[43] = ae) : ae = e[43];
  const de = ae;
  let ue;
  e[44] !== o || e[45] !== M || e[46] !== T || e[47] !== de || e[48] !== i ? (ue = (Oe, Je) => FXI({
    agentId: Oe,
    canReparentIntoProject: o?.canAddAgentToProject(Oe) === !0,
    getAgentHeader: it => M.getAgentHeader(it),
    knownMemberIds: de,
    projectAgentId: T,
    rejectsOutsiders: bVt(i),
    zone: Je
  }), e[44] = o, e[45] = M, e[46] = T, e[47] = de, e[48] = i, e[49] = ue) : ue = e[49];
  const pe = ue;
  let me;
  e[50] !== s.profile.isProject || e[51] !== pe ? (me = (Oe, Je) => !s.profile.isProject || pe(Oe, Je).kind !== "reject", e[50] = s.profile.isProject, e[51] = pe, e[52] = me) : me = e[52];
  const fe = me;
  let be;
  e[53] !== s.profile.isProject || e[54] !== pe ? (be = (Oe, Je) => s.profile.isProject ? BXI(pe(Oe, Je), Je) : void 0, e[53] = s.profile.isProject, e[54] = pe, e[55] = be) : be = e[55];
  const ge = be;
  let _e;
  e[56] !== o || e[57] !== s || e[58] !== pe ? (_e = Oe => {
    const {
      agentId: Je,
      paneId: it,
      zone: rt
    } = Oe;
    if (!s.profile.isProject) {
      s.dropConversation(Je, it, rt);
      return;
    }
    const Ke = pe(Je, rt);
    if (Ke.kind === "place") {
      s.dropConversation(Ke.agentId, it, rt);
      return;
    }
    Ke.kind === "reparent" && o?.onAddAgentToProject(Je).then(nt => {
      nt !== void 0 && s.dropConversation(nt, it, rt);
    }).catch(Sr);
  }, e[56] = o, e[57] = s, e[58] = pe, e[59] = _e) : _e = e[59];
  const Ee = _e;
  let ye;
  e[60] !== s.panes ? (ye = Oe => {
    const {
      paneId: Je,
      tabId: it
    } = Oe;
    s.panes.transferTabToPane({
      paneId: Je,
      tabId: it,
      activate: !0
    });
  }, e[60] = s.panes, e[61] = ye) : ye = e[61];
  const Te = ye,
    Ce = qZI(s);
  let De;
  e[62] !== Ce ? (De = Zsc(Ce), e[62] = Ce, e[63] = De) : De = e[63];
  const Re = De;
  let Me;
  e[64] !== s.panes ? (Me = () => s.panes.getActiveGroupId(), e[64] = s.panes, e[65] = Me) : Me = e[65];
  const [Fe] = jru(Me),
    we = Ce.type === "branch" ? N : !0;
  let $e;
  e[66] !== Te || e[67] !== fe || e[68] !== se || e[69] !== ge || e[70] !== j || e[71] !== Fe || e[72] !== s || e[73] !== _ || e[74] !== f || e[75] !== Re || e[76] !== we || e[77] !== b || e[78] !== Ee || e[79] !== A || e[80] !== P || e[81] !== oe || e[82] !== g ? ($e = Oe => YQI({
    initiallyVisiblePaneId: Fe,
    isPaneChromeReady: we,
    paneId: Oe
  }) ? Mre(HZI, {
    appendTabToPane: Te,
    canAcceptAgent: fe,
    getDropOverlayCaption: ge,
    conversationHeaders: se,
    host: j,
    instance: s,
    leadingControls: Oe === Re ? f : void 0,
    paneId: Oe,
    root: A,
    rootLoading: P,
    onDropAgent: Ee,
    isRenameRequested: _,
    onRenameRequestHandled: b,
    tabLabelHeaders: oe,
    trailingSection: g
  }) : null, e[66] = Te, e[67] = fe, e[68] = se, e[69] = ge, e[70] = j, e[71] = Fe, e[72] = s, e[73] = _, e[74] = f, e[75] = Re, e[76] = we, e[77] = b, e[78] = Ee, e[79] = A, e[80] = P, e[81] = oe, e[82] = g, e[83] = $e) : $e = e[83];
  const Le = $e;
  let qe;
  e[84] !== s || e[85] !== Le ? (qe = Mre(GZI, {
    instance: s,
    renderPanel: Le
  }), e[84] = s, e[85] = Le, e[86] = qe) : qe = e[86];
  let Ue;
  e[87] !== l || e[88] !== qe ? (Ue = Mre(xQI, {
    value: l,
    children: qe
  }), e[87] = l, e[88] = qe, e[89] = Ue) : Ue = e[89];
  let Pe;
  return e[90] !== re || e[91] !== Ue ? (Pe = Mre("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-euugli",
    children: Mre(IQI, {
      value: re,
      children: Ue
    })
  }), e[90] = re, e[91] = Ue, e[92] = Pe) : Pe = e[92], Pe;
}
function HZI(t) {
  const e = Hmt(48),
    {
      appendTabToPane: n,
      canAcceptAgent: i,
      getDropOverlayCaption: r,
      conversationHeaders: s,
      host: o,
      instance: a,
      leadingControls: l,
      paneId: c,
      root: u,
      rootLoading: d,
      onDropAgent: h,
      isRenameRequested: p,
      onRenameRequestHandled: f,
      tabLabelHeaders: g,
      trailingSection: _
    } = t,
    [b, y] = jru(!1),
    S = a.projectAgentId,
    [k, w] = jru(S);
  k !== S && (w(S), y(!1));
  let T;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (T = {
    className: "glass-1n2onr6 glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j"
  }, e[0] = T) : T = e[0];
  const I = T,
    A = GQI(a, c);
  let P;
  e[1] !== h || e[2] !== c ? (P = (Q, X) => {
    h({
      agentId: Q,
      paneId: c,
      zone: X
    });
  }, e[1] = h, e[2] = c, e[3] = P) : P = e[3];
  const M = P;
  let N;
  e[4] !== A ? (N = Ma(A), e[4] = A, e[5] = N) : N = e[5];
  const O = o.acceptsAgentDrops === !1 || d;
  let U;
  e[6] !== b || e[7] !== s || e[8] !== o.onTabStripHoverChange || e[9] !== a || e[10] !== p || e[11] !== l || e[12] !== f || e[13] !== c || e[14] !== u || e[15] !== d || e[16] !== g || e[17] !== _ ? (U = Mre(AZI, {
    appendDropIndicator: b,
    conversationHeaders: s,
    inert: d,
    instance: a,
    isRenameRequested: p,
    leadingControls: l,
    onRenameRequestHandled: f,
    onTabStripHoverChange: o.onTabStripHoverChange,
    paneId: c,
    root: u,
    tabLabelHeaders: g,
    trailingSection: _
  }), e[6] = b, e[7] = s, e[8] = o.onTabStripHoverChange, e[9] = a, e[10] = p, e[11] = l, e[12] = f, e[13] = c, e[14] = u, e[15] = d, e[16] = g, e[17] = _, e[18] = U) : U = e[18];
  let j;
  e[19] === Symbol.for("react.memo_cache_sentinel") ? (j = Mre("div", {
    className: "glass-qtp20y glass-b3r6kr glass-47corl glass-10l6tqk glass-nalus7",
    children: Mre(Q$n.Content, {})
  }), e[19] = j) : j = e[19];
  let $;
  e[20] !== a || e[21] !== c ? ($ = Mre(UZI, {
    instance: a,
    paneId: c
  }), e[20] = a, e[21] = c, e[22] = $) : $ = e[22];
  let H;
  e[23] !== a ? (H = () => a.endPaneDrop(), e[23] = a, e[24] = H) : H = e[24];
  let W;
  e[25] !== a ? (W = Q => a.beginPaneDrop(Q), e[25] = a, e[26] = W) : W = e[26];
  let z;
  e[27] !== n || e[28] !== a.manager || e[29] !== a.panes || e[30] !== c || e[31] !== H || e[32] !== W ? (z = Mre(rHb, {
    appendTabToPane: n,
    manager: a.manager,
    onAfterTabDrop: H,
    onAppendFallbackChange: y,
    onBeforeTabDrop: W,
    paneId: c,
    panes: a.panes,
    resolveDropZone: Wru,
    tabFilter: $ZI
  }), e[27] = n, e[28] = a.manager, e[29] = a.panes, e[30] = c, e[31] = H, e[32] = W, e[33] = z) : z = e[33];
  let K;
  e[34] !== z || e[35] !== $ ? (K = Zru("div", {
    className: I.className,
    "data-glide": "center",
    style: I.style,
    children: [j, $, z]
  }), e[34] = z, e[35] = $, e[36] = K) : K = e[36];
  let G;
  e[37] !== i || e[38] !== r || e[39] !== M || e[40] !== K || e[41] !== N.className || e[42] !== O || e[43] !== U ? (G = Zru(Kru, {
    canAcceptAgent: i,
    className: N.className,
    disabled: O,
    getDropOverlayCaption: r,
    onDropAgent: M,
    children: [U, K]
  }), e[37] = i, e[38] = r, e[39] = M, e[40] = K, e[41] = N.className, e[42] = O, e[43] = U, e[44] = G) : G = e[44];
  let Y;
  return e[45] !== c || e[46] !== G ? (Y = Mre(WZI, {
    paneId: c,
    children: G
  }), e[45] = c, e[46] = G, e[47] = Y) : Y = e[47], Y;
}
function WZI(t) {
  const e = Hmt(5),
    {
      paneId: n,
      children: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = pi("editor-panel-tab-group", "project-conversation-pane"), e[0] = r) : r = e[0];
  const s = n === Nmt ? TBb : EBb;
  let o;
  return e[1] !== i || e[2] !== n || e[3] !== s ? (o = Mre(Q$n.Group, {
    className: r,
    id: n,
    name: s,
    stable: !0,
    children: i
  }), e[1] = i, e[2] = n, e[3] = s, e[4] = o) : o = e[4], o;
}
function GZI(t) {
  const e = Hmt(10),
    {
      instance: n,
      renderPanel: i
    } = t;
  let r, s, o;
  if (e[0] === Symbol.for("react.memo_cache_sentinel")) {
    const u = Ma(AHb.root);
    o = {
      className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j"
    }, r = Q$n.Root, s = pi("editor-panel-tab-root", "project-conversation-panes", u.className), e[0] = r, e[1] = s, e[2] = o;
  } else r = e[0], s = e[1], o = e[2];
  const a = n.profile.isProject ? void 0 : AHb.tabSystemRootAgent;
  let l;
  e[3] !== n.panes.tilingManager || e[4] !== i ? (l = Mre(XLI.Root, {
    className: o.className,
    getPanelAriaLabel: aYv,
    manager: n.panes.tilingManager,
    renderPanel: i,
    style: o.style
  }), e[3] = n.panes.tilingManager, e[4] = i, e[5] = l) : l = e[5];
  let c;
  return e[6] !== n.manager || e[7] !== a || e[8] !== l ? (c = Mre(r, {
    className: s,
    manager: n.manager,
    stylexStyles: a,
    variant: "editor-panel",
    children: l
  }), e[6] = n.manager, e[7] = a, e[8] = l, e[9] = c) : c = e[9], c;
}
function qZI(t) {
  const e = Hmt(4);
  let n;
  e[0] !== t.panes.tilingManager ? (n = o => t.panes.tilingManager.subscribe("layout-changed", o), e[0] = t.panes.tilingManager, e[1] = n) : n = e[1];
  const i = n;
  let r;
  e[2] !== t.panes.tilingManager.root ? (r = () => t.panes.tilingManager.root, e[2] = t.panes.tilingManager.root, e[3] = r) : r = e[3];
  const s = r;
  return $ru(i, s, s);
}
import { jsx as Jru } from "./react-runtime/react/esm-jsx-runtime-production.js";
function zZI(t) {
  const e = IXI(22),
    {
      header: n,
      agentReference: i,
      loadFailed: r,
      isFocused: s,
      editorPanelFocusedRef: o,
      scrollRestoreStore: a,
      leadingControls: l,
      trailingSection: c,
      onTabStripHoverChange: u,
      showUsageStatusBar: d,
      isRenameRequested: h,
      onRenameRequestHandled: p,
      onComposerHandleChange: f,
      onDidSendFollowupUserMessage: g,
      onNewAgentWithContent: _,
      onSelectAgent: b
    } = t,
    y = yHb(n.id, !1);
  let S;
  e[0] !== r ? (S = r ? Jru(yp, {
    body: "This chat could not be loaded"
  }) : void 0, e[0] = r, e[1] = S) : S = e[1];
  const k = S;
  if (y === void 0) {
    let T;
    return e[2] !== k ? (T = k ?? Jru(iJ, {
      label: "Loading chat"
    }), e[2] = k, e[3] = T) : T = e[3], T;
  }
  let w;
  return e[4] !== i || e[5] !== o || e[6] !== n || e[7] !== y || e[8] !== s || e[9] !== h || e[10] !== l || e[11] !== k || e[12] !== f || e[13] !== g || e[14] !== _ || e[15] !== p || e[16] !== b || e[17] !== u || e[18] !== a || e[19] !== d || e[20] !== c ? (w = Jru(RHb, {
    acceptsAgentDrops: !1,
    editorPanelFocusedRef: o,
    instance: y,
    isFocused: s,
    isRenameRequested: h,
    leadingControls: l,
    onComposerHandleChange: f,
    onDidSendFollowupUserMessage: g,
    onNewAgentWithContent: _,
    onRenameRequestHandled: p,
    onSelectAgent: b,
    onTabStripHoverChange: u,
    rootAgentReference: i,
    rootHeader: n,
    rootLoadError: k,
    scrollRestoreStore: a,
    showUsageStatusBar: d,
    trailingSection: c
  }), e[4] = i, e[5] = o, e[6] = n, e[7] = y, e[8] = s, e[9] = h, e[10] = l, e[11] = k, e[12] = f, e[13] = g, e[14] = _, e[15] = p, e[16] = b, e[17] = u, e[18] = a, e[19] = d, e[20] = c, e[21] = w) : w = e[21], w;
}
E(), Rt();
import { c as VZI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as KZI, useState as YZI, useSyncExternalStore as XZI } from "./react-runtime/react/esm-index-production.js";
import { jsx as PHb } from "./react-runtime/react/esm-jsx-runtime-production.js";
function QZI({
  panels: t,
  targetPanelId: e,
  tab: n,
  findTabPaneId: i
}) {
  const r = t.find(o => o.agentId === n.tabId);
  return r === void 0 || r.panelId === e || i(r.agentId, n.tabId) !== n.groupId || t.some(o => o.panelId !== r.panelId && i(o.agentId, n.tabId) !== void 0) ? void 0 : r.panelId;
}
function ZZI(t) {
  return t.getPanelIds().flatMap(e => {
    const n = t.getPanelData(e);
    return n?.kind === "agent" ? [{
      panelId: e,
      agentId: n.agentId
    }] : [];
  });
}
function JZI(t, e) {
  return uZi(t)?.manager.findGroupIdForTab(e);
}
function eJI(t) {
  const e = VZI(35),
    {
      manager: n,
      panelId: i
    } = t,
    r = KZI(null),
    [s, o] = YZI(null);
  let a;
  e[0] !== n || e[1] !== i ? (a = W => W !== null && kHn(W, nG) ? QZI({
    panels: ZZI(n),
    targetPanelId: i,
    tab: W.payload,
    findTabPaneId: JZI
  }) : void 0, e[0] = n, e[1] = i, e[2] = a) : a = e[2];
  const l = a;
  let c;
  e[3] !== l ? (c = () => l(Q3.getInstance().getData()) !== void 0, e[3] = l, e[4] = c) : c = e[4];
  const u = c,
    d = XZI(Q3.subscribe, u, u);
  let h;
  e[5] !== n || e[6] !== i ? (h = (W, z) => {
    const K = r.current;
    return K === null ? null : aSi(W.clientX, W.clientY, K.getBoundingClientRect(), n.config.edgeThreshold, n.getDisallowedDropZones(z, i));
  }, e[5] = n, e[6] = i, e[7] = h) : h = e[7];
  const p = h;
  let f;
  e[8] !== l ? (f = W => l(W) !== void 0, e[8] = l, e[9] = f) : f = e[9];
  const g = f;
  let _;
  e[10] !== l || e[11] !== p ? (_ = (W, z) => {
    const K = l(z),
      G = K === void 0 ? null : p(W, K);
    o(Y => Y === G ? Y : G);
  }, e[10] = l, e[11] = p, e[12] = _) : _ = e[12];
  const b = _;
  let y;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (y = () => {
    o(null);
  }, e[13] = y) : y = e[13];
  const S = y;
  let k;
  e[14] !== n || e[15] !== i || e[16] !== l || e[17] !== p ? (k = (W, z) => {
    o(null);
    const K = l(z),
      G = K === void 0 ? null : p(W, K);
    K !== void 0 && G !== null && n.move(K, i, G);
  }, e[14] = n, e[15] = i, e[16] = l, e[17] = p, e[18] = k) : k = e[18];
  const w = k;
  let T;
  e[19] !== g || e[20] !== b || e[21] !== w ? (T = {
    accept: nG,
    acceptData: g,
    onDragOver: b,
    onDragLeave: S,
    onDrop: w
  }, e[19] = g, e[20] = b, e[21] = w, e[22] = T) : T = e[22];
  const {
    ref: I,
    isOver: A
  } = _2e(T);
  let P;
  e[23] !== I ? (P = W => {
    r.current = W, I(W);
  }, e[23] = I, e[24] = P) : P = e[24];
  const M = P;
  let N;
  e[25] === Symbol.for("react.memo_cache_sentinel") ? (N = {
    className: "glass-10l6tqk glass-10a8y8t glass-11uqc5h"
  }, e[25] = N) : N = e[25];
  const O = N,
    U = d ? "auto" : "none";
  let j;
  e[26] !== U ? (j = {
    ...O.style,
    pointerEvents: U
  }, e[26] = U, e[27] = j) : j = e[27];
  let $;
  e[28] !== A || e[29] !== s ? ($ = A ? PHb(cSi, {
    zone: s
  }) : null, e[28] = A, e[29] = s, e[30] = $) : $ = e[30];
  let H;
  return e[31] !== M || e[32] !== j || e[33] !== $ ? (H = PHb("div", {
    className: O.className,
    "data-component": "tile-tab-drop-target",
    ref: M,
    style: j,
    children: $
  }), e[31] = M, e[32] = j, e[33] = $, e[34] = H) : H = e[34], H;
}
E(), Rt(), Xx(), vKe(), EDt();
import { c as MHb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as tJI } from "./react-runtime/react/esm-index-production.js";
import { jsx as $Zi, jsxs as nJI } from "./react-runtime/react/esm-jsx-runtime-production.js";
var iJI = new Set([ZK_, JK_, eY_]);
function DHb(t) {
  const e = MHb(23),
    {
      ariaLabel: n,
      items: i,
      triggerSize: r,
      open: s,
      onOpenChange: o,
      triggerStyle: a,
      onTriggerMouseDown: l
    } = t,
    [c, u] = tJI(!0);
  let d;
  if (e[0] !== i) {
    let k;
    e[2] === Symbol.for("react.memo_cache_sentinel") ? (k = w => !iJI.has(w.id) || "items" in w ? w : {
      ...w,
      onSelect: () => {
        u(!1), w.onSelect();
      }
    }, e[2] = k) : k = e[2], d = i.map(k), e[0] = i, e[1] = d;
  } else d = e[1];
  const h = d;
  let p;
  e[3] !== o ? (p = k => {
    k && u(!0), o?.(k);
  }, e[3] = o, e[4] = p) : p = e[4];
  const f = p,
    g = r === "md" ? "base" : void 0;
  let _;
  e[5] !== n || e[6] !== l || e[7] !== s || e[8] !== g || e[9] !== r || e[10] !== a ? (_ = $Zi(mn.Trigger, {
    children: $Zi(co, {
      "aria-expanded": s,
      "aria-label": n,
      icon: "ellipsis",
      onMouseDown: l,
      iconSize: g,
      rootStyle: a,
      size: r
    })
  }), e[5] = n, e[6] = l, e[7] = s, e[8] = g, e[9] = r, e[10] = a, e[11] = _) : _ = e[11];
  let b;
  e[12] !== h ? (b = $Zi(NHb, {
    items: h
  }), e[12] = h, e[13] = b) : b = e[13];
  let y;
  e[14] !== n || e[15] !== b ? (y = $Zi(mn.Content, {
    "aria-label": n,
    maxWidth: kI,
    minWidth: GM,
    placement: "bottom-end",
    children: b
  }), e[14] = n, e[15] = b, e[16] = y) : y = e[16];
  let S;
  return e[17] !== f || e[18] !== s || e[19] !== c || e[20] !== _ || e[21] !== y ? (S = nJI(mn, {
    onOpenChange: f,
    open: s,
    returnFocusOnSelect: c,
    children: [_, y]
  }), e[17] = f, e[18] = s, e[19] = c, e[20] = _, e[21] = y, e[22] = S) : S = e[22], S;
}
function NHb(t) {
  const e = MHb(5),
    {
      items: n
    } = t,
    i = DOi();
  let r;
  e[0] !== n || e[1] !== i ? (r = i ? n : n.filter(sJI), e[0] = n, e[1] = i, e[2] = r) : r = e[2];
  let s;
  return e[3] !== r ? (s = $Zi(aru, {
    internalSection: "dev",
    items: r,
    sections: jHs,
    shouldReserveIconSlot: rJI,
    submenuHoverOpenDelay: 300
  }), e[3] = r, e[4] = s) : s = e[4], s;
}
function rJI(t) {
  return t.id === "close-panel";
}
function sJI(t) {
  return t.section !== "dev";
}
Fdt(), Z3c(), UPc(), E(), Rt(), ba(), Xx();
import { c as oJI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as aJI, useState as LHb } from "./react-runtime/react/esm-index-production.js";
import { jsx as esu } from "./react-runtime/react/esm-jsx-runtime-production.js";
var lJI = ".agent-panel-followup-input";
function OHb(t) {
  const e = oJI(20),
    {
      items: n,
      onOpenChange: i
    } = t,
    [r, s] = LHb(null),
    [o, a] = LHb(null),
    l = n.length > 0,
    c = r !== null && o !== null && l;
  let u;
  e[0] !== i ? (u = () => {
    s(null), i?.(!1);
  }, e[0] = i, e[1] = u) : u = e[1];
  const d = u;
  let h, p;
  e[2] !== l || e[3] !== i || e[4] !== o ? (h = () => {
    if (!o || !l) return;
    o.setAttribute(F0r, "");
    const S = k => {
      if (k.defaultPrevented) return;
      const w = k.target;
      w instanceof Element && w.closest(lJI) || (k.preventDefault(), k.stopPropagation(), s({
        x: k.clientX,
        y: k.clientY
      }), i?.(!0));
    };
    return o.addEventListener("contextmenu", S), () => {
      o.removeEventListener("contextmenu", S), o.removeAttribute(F0r);
    };
  }, p = [o, l, i], e[2] = l, e[3] = i, e[4] = o, e[5] = h, e[6] = p) : (h = e[5], p = e[6]), aJI(h, p), r !== null && !c && s(null);
  let f;
  e[7] !== d || e[8] !== i ? (f = S => {
    if (!S) {
      d();
      return;
    }
    i?.(!0);
  }, e[7] = d, e[8] = i, e[9] = f) : f = e[9];
  const g = f;
  let _;
  e[10] !== g || e[11] !== l || e[12] !== c || e[13] !== n || e[14] !== r ? (_ = l ? esu(vl, {
    onOpenChange: g,
    open: c ? r : null,
    children: esu(vl.Content, {
      "aria-label": "Chat actions",
      maxWidth: kI,
      minWidth: GM,
      children: esu(NHb, {
        items: n
      })
    })
  }) : null, e[10] = g, e[11] = l, e[12] = c, e[13] = n, e[14] = r, e[15] = _) : _ = e[15];
  const b = _;
  let y;
  return e[16] !== d || e[17] !== b || e[18] !== c ? (y = {
    closeContextMenu: d,
    surfaceRef: a,
    contextMenu: b,
    isOpen: c
  }, e[16] = d, e[17] = b, e[18] = c, e[19] = y) : y = e[19], y;
}
E();
import { c as cJI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as uJI } from "./react-runtime/react/esm-index-production.js";
function FHb(t, e) {
  let n = !0;
  const i = t.map(r => r.lastUpdatedAt.onChange(() => {
    queueMicrotask(() => {
      n && e();
    });
  }));
  return () => {
    n = !1;
    for (const r of i) r.dispose();
  };
}
function dJI(t) {
  const e = cJI(4);
  let n;
  e[0] !== t ? (n = o => FHb(t === void 0 ? [] : [t], o), e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  e[2] !== t ? (r = () => t === void 0 ? void 0 : `${t.cloudSource}\0${t.name.value}`, e[2] = t, e[3] = r) : r = e[3];
  const s = r;
  uJI(i, s, s);
}
E(), qOn(), R2(), s_(), Bh();
import { c as hJI } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), x8(), Alt(), eme(), vb(), OOi(), KV(), YG();
import { c as BHb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as pJI } from "./react-runtime/react/esm-index-production.js";
function mJI(t, e) {
  let n = !1;
  const i = t.lastUpdatedAt.onChange(() => {
    queueMicrotask(() => {
      n || e();
    });
  });
  return {
    dispose: () => {
      n = !0, i.dispose();
    }
  };
}
function fJI(t, e, n) {
  return [iUf(t, e, n), t.name.onChange(n), t.status.onChange(n), t.environment.onChange(n), t.hasUnreadMessages.onChange(n), t.isArchived.onChange(n), mJI(t, n), ...(t.location ? [t.location.onChange(n)] : []), ...(t.isProject ? [t.isProject.onChange(n)] : [])];
}
function gJI(t, e) {
  const n = t.trackedGitRepos.value,
    i = SRi(n);
  return {
    name: t.name.value || "New Agent",
    branchName: i || void 0,
    status: t.status.value,
    hasUnreadMessages: t.hasUnreadMessages.value,
    isArchived: t.isArchived.value,
    prUrl: Fkl(t, e),
    repoUrls: Fk(n),
    environment: t.environment.value,
    targetEnvironment: t.targetEnvironment,
    cloudSource: t.cloudSource,
    location: t.location?.value,
    isProject: t.isProject?.value === !0
  };
}
function UHb(t) {
  const e = BHb(9),
    n = XNn();
  let i;
  e[0] !== n || e[1] !== t ? (i = u => {
    const d = fJI(t, n, u);
    return () => {
      for (const h of d) h.dispose();
    };
  }, e[0] = n, e[1] = t, e[2] = i) : i = e[2];
  const r = i;
  let s;
  e[3] !== n || e[4] !== t ? (s = () => gJI(t, n), e[3] = n, e[4] = t, e[5] = s) : s = e[5];
  const a = VO(r, s, bW),
    l = ZAt(a.prUrl);
  let c;
  return e[6] !== a || e[7] !== l ? (c = {
    ...a,
    prLifecycle: l
  }, e[6] = a, e[7] = l, e[8] = c) : c = e[8], c;
}
function vJI(t) {
  const e = BHb(6),
    n = XNn();
  let i;
  e[0] !== n || e[1] !== t ? (i = a => {
    if (!t) return _JI;
    const l = iUf(t, n, a);
    return () => l.dispose();
  }, e[0] = n, e[1] = t, e[2] = i) : i = e[2];
  const r = i;
  let s;
  return e[3] !== n || e[4] !== t ? (s = () => t ? Fkl(t, n) : void 0, e[3] = n, e[4] = t, e[5] = s) : s = e[5], pJI(r, s);
}
function _JI() {}
zin(), pu(), IL(), vKe(), GG(), kd(), Yn(), zf(), E(), Un(), kt(), xS(), Ime(), jc(), Jy(), bs(), S1(), Cu(), xc(), dy();
var tsu = gl("glassPullRequestLinkService"),
  nsu = class {
    constructor(t, e, n, i, r, s, o) {
      this.aiService = t, this.adminSettingsService = e, this.experimentService = n, this.cloudEnvironmentTemplateService = i, this.clipboardService = r, this.logService = s, this.notificationService = o, Y8l(t);
    }
    async copyPreferredLink(t) {
      try {
        (await nEs({
          prUrl: t,
          aiService: this.aiService,
          adminSettingsService: this.adminSettingsService,
          experimentService: this.experimentService,
          cloudEnvironmentTemplateService: this.cloudEnvironmentTemplateService,
          clipboardService: this.clipboardService,
          onResolveError: n => {
            this.logService.error("[GlassPullRequestLinkService] Failed to resolve preferred PR URL:", n);
          }
        })) !== void 0 && this.notificationService.notify({
          severity: ii.Info,
          message: "Copied pull request URL to clipboard",
          id: lm.copyPrUrl
        });
      } catch (e) {
        this.logService.error("[GlassPullRequestLinkService] Failed to copy PR URL:", e);
      }
    }
  };
nsu = Ae([F(0, Ql), F(1, fb), F(2, Pr), F(3, $1), F(4, Sb), F(5, Lc), F(6, el)], nsu), Cn(tsu, nsu, 1, 1), EDt(), kme(), d1e();
var jHb = {
  value: !1,
  onChange: () => ({
    dispose: () => {}
  })
};
function bJI(t) {
  return t.override === void 0 ? t.defaultRequestId : t.override.requestId;
}