function vEx(t, e) {
  const n = PCx(279),
    i = JS(),
    r = ji(t, iu),
    s = Qe(oa),
    o = Qe(Jp),
    a = Qe(SEe),
    l = Qe(Y_),
    c = Qe(Nw),
    u = Qe(r0),
    d = JBe(),
    h = Qe($1);
  let p;
  n[0] !== h ? (p = {
    cloudEnvService: h
  }, n[0] = h, n[1] = p) : p = n[1];
  const {
    cloudProjects: f
  } = e1e(p);
  let g;
  n[2] !== h ? (g = {
    cloudEnvService: h
  }, n[2] = h, n[3] = g) : g = n[3];
  const {
      environments: _
    } = dUi(g),
    b = ji(t, dh),
    y = Qe(LP),
    S = Qe(E7i);
  let k;
  n[4] !== S ? (k = eo => {
    const Vl = S.onDidChange(eo);
    return () => Vl.dispose();
  }, n[4] = S, n[5] = k) : k = n[5];
  let w;
  n[6] !== S ? (w = () => S.getSnapshot(), n[6] = S, n[7] = w) : w = n[7];
  let T;
  n[8] !== S ? (T = () => S.getSnapshot(), n[8] = S, n[9] = T) : T = n[9];
  const I = MCx(k, w, T),
    A = Qe(tg),
    P = ji(t, JB),
    M = ji(t, Lc),
    N = zu(y.recentlyOpenedWorkspaceProjects),
    O = zu(y.removedRecentProjects),
    U = zu(y.sidebarProjects);
  let j;
  n[10] !== U ? (j = U.filter(lS), n[10] = U, n[11] = j) : j = n[11];
  const $ = j,
    [H, W] = CYe("mainBotSelected"),
    z = ZHb(),
    K = Qe(Fon);
  let G;
  n[12] !== s || n[13] !== o || n[14] !== K ? (G = () => {
    const eo = o.getActiveAgentId();
    return eo !== void 0 && rru(eo, {
      getAgentHeader: Vl => s.getAgentHeader(Vl),
      rememberedConversation: K.rememberedConversation
    }) ? eo : void 0;
  }, n[12] = s, n[13] = o, n[14] = K, n[15] = G) : G = n[15];
  const [Y] = UJi(G);
  let Q;
  n[16] !== z || n[17] !== H || n[18] !== Y ? (Q = () => z && (H || Y !== void 0), n[16] = z, n[17] = H, n[18] = Y, n[19] = Q) : Q = n[19];
  const [X] = UJi(Q);
  let ee;
  n[20] !== o || n[21] !== X || n[22] !== Y ? (ee = () => X ? "main-bot" : sno(o.getActiveAgentId()) && Y === void 0 ? void 0 : "new-agent", n[20] = o, n[21] = X, n[22] = Y, n[23] = ee) : ee = n[23];
  const [te, ie] = UJi(ee);
  let re, se;
  n[24] !== Y || n[25] !== W ? (se = () => {
    Y !== void 0 && W(!0);
  }, re = [Y, W], n[24] = Y, n[25] = W, n[26] = re, n[27] = se) : (re = n[26], se = n[27]), BJi(se, re);
  let oe;
  n[28] !== a || n[29] !== W ? (oe = eo => {
    ie(eo), W(eo === "main-bot"), a.pushSidebarStep(eo !== void 0 && u_C(eo) ? eo : void 0);
  }, n[28] = a, n[29] = W, n[30] = oe) : oe = n[30];
  const le = oe,
    ce = ENt(),
    ae = _l(lMe),
    de = ce.available || ae;
  let ue, pe;
  n[31] !== te || n[32] !== de || n[33] !== le ? (ue = () => {
    te === "automations" && !de && le(void 0);
  }, pe = [te, de, le], n[31] = te, n[32] = de, n[33] = le, n[34] = ue, n[35] = pe) : (ue = n[34], pe = n[35]), Wau(ue, pe);
  const me = Gau(z);
  let fe, be;
  n[36] !== te || n[37] !== a || n[38] !== z || n[39] !== H ? (fe = () => {
    const eo = uex({
      activeSidebarAction: te,
      mainBotSelected: H,
      available: z,
      wasAvailable: me.current
    });
    me.current = z, eo === "leave" ? ie(void 0) : eo === "restore" && (ie("main-bot"), a.noteMainBot());
  }, be = [te, a, z, H], n[36] = te, n[37] = a, n[38] = z, n[39] = H, n[40] = fe, n[41] = be) : (fe = n[40], be = n[41]), Wau(fe, be);
  let ge, _e;
  n[42] !== a || n[43] !== X ? (ge = () => {
    X && a.noteMainBot();
  }, _e = [a, X], n[42] = a, n[43] = X, n[44] = ge, n[45] = _e) : (ge = n[44], _e = n[45]), BJi(ge, _e);
  let Ee;
  n[46] !== te ? (Ee = te ? oZt(te) : void 0, n[46] = te, n[47] = Ee) : Ee = n[47];
  const ye = Ee,
    Te = LCx(z);
  let Ce;
  n[48] !== ye || n[49] !== Te ? (Ce = OCx(ye, Te), n[48] = ye, n[49] = Te, n[50] = Ce) : Ce = n[50];
  const De = Ce;
  let Re;
  n[51] !== o || n[52] !== Y ? (Re = () => {
    const eo = o.getActiveAgentId();
    return sno(eo) && eo !== Y ? {
      status: "loading",
      agentId: eo
    } : void 0;
  }, n[51] = o, n[52] = Y, n[53] = Re) : Re = n[53];
  const [Me, Fe] = UJi(Re),
    we = Gau(void 0),
    $e = Gau(void 0),
    [Le, qe] = UJi(0);
  let Ue;
  n[54] !== s ? (Ue = s.getEmptyStateDraft(), n[54] = s, n[55] = Ue) : Ue = n[55];
  const Pe = Ue;
  let Oe;
  n[56] !== s ? (Oe = eo => s.getAgentHeader(eo), n[56] = s, n[57] = Oe) : Oe = n[57];
  let Je;
  n[58] !== Pe || n[59] !== Me || n[60] !== De || n[61] !== Oe ? (Je = $zI(Me, Pe, De, Oe), n[58] = Pe, n[59] = Me, n[60] = De, n[61] = Oe, n[62] = Je) : Je = n[62];
  const it = Je,
    rt = zu((it ?? Pe).header.environment),
    Ke = Me?.status === "loading",
    nt = it?.composerDataHandle,
    ze = it?.header.location;
  let ct;
  n[63] !== M || n[64] !== nt || n[65] !== ze || n[66] !== P ? (ct = {
    composerDataHandle: nt,
    agentLocation: ze,
    worktreeManagerService: P,
    logService: M
  }, n[63] = M, n[64] = nt, n[65] = ze, n[66] = P, n[67] = ct) : ct = n[67];
  const xe = _Jv(ct).isMissing;
  let lt;
  n[68] !== Ke || n[69] !== xe || n[70] !== rt || n[71] !== it || n[72] !== De ? (lt = qjb({
    editorPanelType: De,
    resolvedAgentReference: it,
    resolvedAgentEnvironment: rt,
    isAgentLoading: Ke,
    isComposerWorktreeMissing: xe
  }), n[68] = Ke, n[69] = xe, n[70] = rt, n[71] = it, n[72] = De, n[73] = lt) : lt = n[73];
  const He = lt,
    Ne = te === "settings";
  let tt;
  n[74] !== te ? (tt = L$g(te), n[74] = te, n[75] = tt) : tt = n[75];
  const ot = tt;
  let gt, pt;
  n[76] !== He || n[77] !== i ? (gt = () => {
    i.syncEditorPanelDisallowed(He);
  }, pt = [i, He], n[76] = He, n[77] = i, n[78] = gt, n[79] = pt) : (gt = n[78], pt = n[79]), BJi(gt, pt);
  let mt, bt;
  n[80] !== ot || n[81] !== i ? (mt = () => {
    i.syncForceSidebarVisible(ot);
  }, bt = [i, ot], n[80] = ot, n[81] = i, n[82] = mt, n[83] = bt) : (mt = n[82], bt = n[83]), BJi(mt, bt);
  let It, Et;
  n[84] !== Ne || n[85] !== i ? (It = () => {
    i.syncSettingsActive(Ne);
  }, Et = [i, Ne], n[84] = Ne, n[85] = i, n[86] = It, n[87] = Et) : (It = n[86], Et = n[87]), BJi(It, Et);
  const {
      sidebarSettings: Tt,
      onSidebarSettingsChange: Gt
    } = MTx(t),
    jt = Qe(Ece),
    Ft = ZOs(yEx);
  let Wt;
  n[88] !== jt ? (Wt = eo => jt.setPendingPrompt(typeof eo == "function" ? eo(jt.getSnapshot().pendingPrompt) : eo), n[88] = jt, n[89] = Wt) : Wt = n[89];
  const nn = Wt;
  let tn;
  n[90] !== jt ? (tn = eo => jt.setPendingOutputChannel(typeof eo == "function" ? eo(jt.getSnapshot().pendingOutputChannel) : eo), n[90] = jt, n[91] = tn) : tn = n[91];
  const gn = tn;
  let Tn;
  n[92] !== jt ? (Tn = eo => jt.setPendingExternalFileOpen(typeof eo == "function" ? eo(jt.getSnapshot().pendingExternalFileOpen) : eo), n[92] = jt, n[93] = Tn) : Tn = n[93];
  const In = Tn;
  let en;
  n[94] !== Me || n[95] !== t ? (en = {
    workspace: t,
    selectedAgent: Me
  }, n[94] = Me, n[95] = t, n[96] = en) : en = n[96];
  const {
      pendingMode: wn,
      setPendingMode: fn,
      getAgentPendingMode: xn,
      withModeTarget: di,
      onSetPendingMode: Vn
    } = mTx(en),
    Ti = B5I(te, u);
  let hi;
  n[97] === Symbol.for("react.memo_cache_sentinel") ? (hi = () => {
    we.current = void 0, $e.current = void 0;
  }, n[97] = hi) : hi = n[97];
  const Ai = hi;
  let Ci;
  n[98] === Symbol.for("react.memo_cache_sentinel") ? (Ci = () => we.current, n[98] = Ci) : Ci = n[98];
  const un = Ci;
  let Ln;
  n[99] !== te || n[100] !== e || n[101] !== Ti || n[102] !== xn || n[103] !== N || n[104] !== O || n[105] !== Y || n[106] !== Me || n[107] !== le || n[108] !== In || n[109] !== fn || n[110] !== gn || n[111] !== De || n[112] !== t ? (Ln = {
    workspace: t,
    selectedAgent: Me,
    setSelectedAgent: Fe,
    setEmptyStateResetVersion: qe,
    confirmLeavingAutomations: Ti,
    sidebarEditorPanelType: De,
    activeSidebarAction: te,
    setActiveSidebarAction: le,
    getAgentPendingMode: xn,
    setPendingMode: fn,
    setPendingOutputChannel: gn,
    setPendingExternalFileOpen: In,
    clearPreConfigurationDraftEnvironmentStash: Ai,
    recentlyOpenedWorkspaceProjects: N,
    removedRecentProjects: O,
    applyTilesetRouting: e,
    restoredMainBotConversationId: Y
  }, n[99] = te, n[100] = e, n[101] = Ti, n[102] = xn, n[103] = N, n[104] = O, n[105] = Y, n[106] = Me, n[107] = le, n[108] = In, n[109] = fn, n[110] = gn, n[111] = De, n[112] = t, n[113] = Ln) : Ln = n[113];
  const {
      onSelectAgent: Jn,
      clearSelectedAgent: Pi,
      resetSelectionToNewAgentSurface: Mi,
      revealNewAgentSidebarAction: $n,
      recordCreatedDraftInMRU: Nn,
      registerPendingSidebarDraft: Gn,
      onAgentMigrationHandoff: Ei
    } = uTx(Ln),
    Pn = _7("newAgentDefaultEnvironment") ?? "last-used";
  let An;
  n[114] !== s || n[115] !== o ? (An = () => {
    const eo = o.getLastRealAgentId();
    return eo === void 0 ? void 0 : s.getAgentHeader(eo);
  }, n[114] = s, n[115] = o, n[116] = An) : An = n[116];
  const zn = An;
  let kn;
  n[117] !== s.agents ? (kn = () => rEx(s.agents.value), n[117] = s.agents, n[118] = kn) : kn = n[118];
  const Di = kn,
    on = YKv(),
    Xt = WPt(),
    vn = I.workers;
  let Hn;
  n[119] !== Xt ? (Hn = yj0(Xt), n[119] = Xt, n[120] = Hn) : Hn = n[120];
  let Rn;
  n[121] !== f || n[122] !== zn || n[123] !== Di || n[124] !== y || n[125] !== Pn || n[126] !== I.workers || n[127] !== N || n[128] !== on || n[129] !== O || n[130] !== $ || n[131] !== Hn || n[132] !== A ? (Rn = {
    cloudProjects: f,
    findLastRealAgentHeader: zn,
    findLastUsedSharedPool: Di,
    glassWorkspacesService: y,
    privateWorkers: vn,
    recentlyOpenedWorkspaceProjects: N,
    removedRecentProjects: O,
    sidebarWorkspaceProjects: $,
    workspaceMetadataService: A,
    newAgentDefaultEnvironment: Pn,
    remoteControlAvailable: on,
    newProjectAvailable: Hn
  }, n[121] = f, n[122] = zn, n[123] = Di, n[124] = y, n[125] = Pn, n[126] = I.workers, n[127] = N, n[128] = on, n[129] = O, n[130] = $, n[131] = Hn, n[132] = A, n[133] = Rn) : Rn = n[133];
  const {
    previewPreferredTargetForHeader: Bn,
    runWithPreferredTargetForNewAgent: Hi
  } = gEx(Rn);
  let vi;
  n[134] !== te || n[135] !== f || n[136] !== Jn || n[137] !== Me || n[138] !== gn ? (vi = {
    selectedAgent: Me,
    activeSidebarAction: te,
    cloudProjects: f,
    onSelectAgent: Jn,
    setPendingOutputChannel: gn
  }, n[134] = te, n[135] = f, n[136] = Jn, n[137] = Me, n[138] = gn, n[139] = vi) : vi = n[139];
  const {
    pendingTarget: nr,
    setPendingTarget: $i,
    onSetPendingTarget: mi,
    onSetPendingWorkspaceTarget: _r,
    onSetPendingCloudTarget: rs,
    onPendingTargetConsumed: As
  } = bTx(vi);
  let Wr;
  n[140] !== s || n[141] !== Pn || n[142] !== Bn || n[143] !== $i ? (Wr = () => {
    const eo = we.current;
    we.current = void 0;
    const Vl = $e.current;
    if ($e.current = void 0, eo !== void 0 && s.updateDraftHeader(uh, eo), Vl === void 0 || Vl === Pn) return;
    const Ms = Bn(void 0, {
      fallbackHeader: s.getEmptyStateDraft().header
    });
    Ms !== void 0 && (s.updateDraftHeader(uh, tce(Ms)), $i(Ms));
  }, n[140] = s, n[141] = Pn, n[142] = Bn, n[143] = $i, n[144] = Wr) : Wr = n[144];
  const Ji = Wr,
    gs = Xt.kind === "cloudReady";
  let zs;
  n[145] !== Pi || n[146] !== f || n[147] !== Ti || n[148] !== xn || n[149] !== _ || n[150] !== Jn || n[151] !== Nn || n[152] !== Gn || n[153] !== Mi || n[154] !== it || n[155] !== Ji || n[156] !== $n || n[157] !== Hi || n[158] !== Me || n[159] !== In || n[160] !== fn || n[161] !== gn || n[162] !== nn || n[163] !== $i || n[164] !== gs || n[165] !== t ? (zs = {
    workspace: t,
    selectedAgent: Me,
    resolvedAgentReference: it,
    cloudProjects: f,
    logicalEnvironments: _,
    confirmLeavingAutomations: Ti,
    clearSelectedAgent: Pi,
    onSelectAgent: Jn,
    recordCreatedDraftInMRU: Nn,
    getAgentPendingMode: xn,
    runWithPreferredTargetForNewAgent: Hi,
    newProjectAvailableForNoRepoSection: gs,
    resetSelectionToNewAgentSurface: Mi,
    revealNewAgentSidebarAction: $n,
    registerPendingSidebarDraft: Gn,
    restoreEmptyStateDraftEnvironmentAfterConfiguration: Ji,
    getStashedEmptyStateDraftEnvironment: un,
    setPendingMode: fn,
    setPendingTarget: $i,
    setPendingOutputChannel: gn,
    setPendingExternalFileOpen: In,
    setPendingPrompt: nn,
    setEmptyStateResetVersion: qe
  }, n[145] = Pi, n[146] = f, n[147] = Ti, n[148] = xn, n[149] = _, n[150] = Jn, n[151] = Nn, n[152] = Gn, n[153] = Mi, n[154] = it, n[155] = Ji, n[156] = $n, n[157] = Hi, n[158] = Me, n[159] = In, n[160] = fn, n[161] = gn, n[162] = nn, n[163] = $i, n[164] = gs, n[165] = t, n[166] = zs) : zs = n[166];
  const {
    onNewAgent: Jr,
    onNewProjectAgent: mo,
    onCreateProjectFromStagedRow: ml,
    onNewAgentInWorkspace: Pa,
    onNewAgentInNewWindow: Or,
    onNewAgentInWorkspaceInNewWindow: go,
    createNewAgentWithPreferredDefault: $s
  } = tTx(zs);
  qCx();
  let ha;
  n[167] !== Jn ? (ha = {
    onSelectAgent: Jn
  }, n[167] = Jn, n[168] = ha) : ha = n[168], YCx(ha), eEx();
  let Jo;
  n[169] !== s || n[170] !== o || n[171] !== i || n[172] !== Jn || n[173] !== gn ? (Jo = async eo => {
    const Vl = FCx({
      agentRepositoryService: s,
      activeAgentId: o.getActiveAgentId(),
      workspaceId: eo.workspaceIdentifier.id,
      preserveFocus: eo.preserveFocus
    });
    !Vl || Vl.action === "ignore" || Vl.action === "switch-and-reveal" && !(await Jn(Vl.ownerAgentId, {
      preservePendingOutputChannel: !0,
      preserveEditorPanelVisibility: eo.preserveFocus
    })) || (eo.preserveFocus || i.setEditorPanelVisibility({
      source: "local-user-intent",
      visible: !0
    }), gn({
      workspaceIdentifier: eo.workspaceIdentifier,
      outputChannelId: eo.outputChannelId
    }));
  }, n[169] = s, n[170] = o, n[171] = i, n[172] = Jn, n[173] = gn, n[174] = Jo) : Jo = n[174];
  const Ol = Jo;
  let Zs;
  n[175] !== s || n[176] !== de || n[177] !== Pi || n[178] !== Ti || n[179] !== $s || n[180] !== ce.available || n[181] !== o || n[182] !== a || n[183] !== b || n[184] !== i || n[185] !== Pn || n[186] !== Nn || n[187] !== Ji || n[188] !== Me || n[189] !== le || n[190] !== In || n[191] !== gn || n[192] !== $i || n[193] !== De ? (Zs = async (eo, Vl, Ms, da) => eo === "automations" && !de || eo === "automations" && Ms?.targetPanel === "cloud" && !ce.available || !(await Ti(eo)) ? !1 : (!Zau(eo) && Me === void 0 && (await s.createDraftFromEmptyState({
    onCreated: Nn
  })) && qe(bEx), De === "configuration" && Vl !== "configuration" && (b.closeAgentOwnedFileAndBrowserTabs(uh), i.setEditorPanelVisibilityForAgent(uh, !1), Ji()), le(eo), gn(void 0), In(void 0), eo === "automations" && a.requestAutomationsNavigation(Ms ?? {
    view: {
      kind: "list",
      tab: "mine"
    },
    recordNavigation: !1
  }), eo === "marketplace" && da !== void 0 && a.requestCustomizeNavigation(da), eo === "new-agent" ? (await $s({
    skipConfirmLeavingAutomations: !0
  }), !0) : BzI(Vl) ? ($i(void 0), De !== "configuration" && (we.current = s.getEmptyStateDraft().header.targetEnvironment, $e.current = Pn), s.updateDraftHeader(uh, {
    type: "existing",
    environment: eI
  }, {
    persistTarget: !1
  }), o.setActiveAgentId(uh), UzI(i, De, uh), !0) : (Pi({
    preserveSidebarAction: !0,
    preserveEmptyStateDraftOnClear: !0
  }), !0)), n[175] = s, n[176] = de, n[177] = Pi, n[178] = Ti, n[179] = $s, n[180] = ce.available, n[181] = o, n[182] = a, n[183] = b, n[184] = i, n[185] = Pn, n[186] = Nn, n[187] = Ji, n[188] = Me, n[189] = le, n[190] = In, n[191] = gn, n[192] = $i, n[193] = De, n[194] = Zs) : Zs = n[194];
  const io = Zs;
  let Yo;
  n[195] !== di ? (Yo = () => {
    Odw()?.open() || di(_Ex);
  }, n[195] = di, n[196] = Yo) : Yo = n[196];
  const nc = Yo;
  let wo;
  n[197] !== te || n[198] !== Pi || n[199] !== Ti || n[200] !== a || n[201] !== b || n[202] !== i || n[203] !== c || n[204] !== Jn || n[205] !== Ji || n[206] !== le || n[207] !== De || n[208] !== l ? (wo = async () => {
    if (!(await Ti())) return;
    if (l.setSettingsOpenData(void 0), (te === "settings" || te === "marketplace" || te === "automations") && le(void 0), c.isOpen("palette") && c.getProps("palette")?.fromSettings && c.closeModal("palette"), !(De === "configuration")) {
      Pi({
        preservePendingOutputChannel: !0
      });
      return;
    }
    b.closeAgentOwnedFileAndBrowserTabs(uh), i.setEditorPanelVisibilityForAgent(uh, !1), Ji();
    const Vl = a.peek({
      kind: U6s.SwitchAgent
    });
    if (Vl !== void 0) {
      if (Vl.priorAgentId !== void 0) {
        Jn(Vl.priorAgentId, {
          preserveSidebarAction: !0
        });
        return;
      }
      Pi({
        preservePendingOutputChannel: !0
      });
      return;
    }
    Pi({
      preservePendingOutputChannel: !0
    });
  }, n[197] = te, n[198] = Pi, n[199] = Ti, n[200] = a, n[201] = b, n[202] = i, n[203] = c, n[204] = Jn, n[205] = Ji, n[206] = le, n[207] = De, n[208] = l, n[209] = wo) : wo = n[209];
  const bl = wo;
  let hl;
  n[210] !== te || n[211] !== bl || n[212] !== d ? (hl = () => {
    if (te !== "settings") {
      d();
      return;
    }
    bl();
  }, n[210] = te, n[211] = bl, n[212] = d, n[213] = hl) : hl = n[213];
  const Fi = hl;
  let Kn;
  n[214] !== io ? (Kn = async eo => {
    const Vl = eo.actionId === "automations",
      Ms = eo.actionId === "marketplace",
      da = Vl ? eo.automationsNavigation : void 0,
      fl = Ms ? eo.customizeNavigation : void 0;
    let ya;
    try {
      ya = await io(eo.actionId, oZt(eo.actionId).editorPanelType, da, fl);
    } catch (yc) {
      const jd = yc;
      if (Vl) return eo.onAutomationsNavigationHandled?.(!1), !1;
      if (Ms) return eo.onCustomizeNavigationHandled?.(!1), !1;
      throw jd;
    }
    return Vl && eo.onAutomationsNavigationHandled?.(ya), Ms && eo.onCustomizeNavigationHandled?.(ya), ya;
  }, n[214] = io, n[215] = Kn) : Kn = n[215];
  const dr = Kn;
  let Gr;
  n[216] !== io ? (Gr = () => {
    const eo = oZt("main-bot");
    io(eo.id, eo.editorPanelType);
  }, n[216] = io, n[217] = Gr) : Gr = n[217];
  const es = Gr;
  let Si;
  n[218] !== te || n[219] !== Jr || n[220] !== Vn || n[221] !== Me ? (Si = eo => {
    const Vl = eo.mode === "agent" ? void 0 : eo.mode,
      Ms = hKg();
    if (Ms?.applyMode) {
      Ms.applyMode(Vl);
      return;
    }
    Vn(eo.mode), !Me && !Zau(te) && Jr();
  }, n[218] = te, n[219] = Jr, n[220] = Vn, n[221] = Me, n[222] = Si) : Si = n[222];
  const Bs = Si;
  let Cr;
  n[223] !== te || n[224] !== xn || n[225] !== Jr || n[226] !== Vn || n[227] !== Me || n[228] !== di ? (Cr = () => {
    const eo = hKg();
    if (eo?.cycleMode) {
      eo.cycleMode();
      return;
    }
    di(Vl => {
      const Ms = Vl.composerDataHandle.composerId,
        da = Vl.header.source === "draft" ? mKg() : void 0;
      if (da) da.cycleMode();else {
        const ya = xn(Vl);
        Vn(Jxs(ya, fOn(_xi(Vl.header))));
      }
      Vl.header.source === "draft" && !Me && !Zau(te) && Jr();
      const fl = da ?? y6i(Ms) ?? but(Ms);
      fl && setTimeout(() => {
        fl.focus();
      }, 0);
    });
  }, n[223] = te, n[224] = xn, n[225] = Jr, n[226] = Vn, n[227] = Me, n[228] = di, n[229] = Cr) : Cr = n[229];
  const Hr = Cr;
  du("openModelPickerRequested", nc), du("closeConfigurationRequested", bl), du("pendingOutputChannelRevealRequested", Ol), du("sidebarActionRequested", dr), du("openMainBotRequested", es), du("modeChangeRequested", Bs), du("cycleModeRequested", Hr);
  let Us, _o;
  n[230] !== te || n[231] !== s || n[232] !== r || n[233] !== Ft || n[234] !== In || n[235] !== De ? (Us = () => {
    if (!Ft || te !== "new-agent") return;
    const eo = s.getEmptyStateDraft();
    if (eo.header.environment.value.id !== Ft.workspaceIdentifier.id || qjb({
      editorPanelType: De,
      resolvedAgentReference: eo,
      resolvedAgentEnvironment: eo.header.environment.value,
      isAgentLoading: !1,
      isComposerWorktreeMissing: !1
    })) return;
    const Vl = Ft;
    In(void 0), r.executeCommand("glass.openFileInStableTab", {
      uri: st.parse(Vl.uriString),
      selection: Vl.selection
    });
  }, _o = [te, s, r, Ft, In, De], n[230] = te, n[231] = s, n[232] = r, n[233] = Ft, n[234] = In, n[235] = De, n[236] = Us, n[237] = _o) : (Us = n[236], _o = n[237]), Wau(Us, _o);
  const Li = jo(Jr);
  let cr;
  n[238] !== Li ? (cr = (...eo) => {
    const Vl = eo;
    return Li.current(...Vl);
  }, n[238] = Li, n[239] = cr) : cr = n[239];
  const ar = cr,
    Ki = jo(Pa);
  let _s;
  n[240] !== Ki ? (_s = (...eo) => {
    const Vl = eo;
    return Ki.current(...Vl);
  }, n[240] = Ki, n[241] = _s) : _s = n[241];
  const Hs = _s,
    Is = jo(Or);
  let Ls;
  n[242] !== Is ? (Ls = () => Is.current(), n[242] = Is, n[243] = Ls) : Ls = n[243];
  const xa = Ls,
    pa = jo(go);
  let yl;
  n[244] !== pa ? (yl = (...eo) => {
    const Vl = eo;
    return pa.current(...Vl);
  }, n[244] = pa, n[245] = yl) : yl = n[245];
  const fr = yl,
    Qa = jo(mo);
  let mc;
  n[246] !== Qa ? (mc = (...eo) => {
    const Vl = eo;
    return Qa.current(...Vl);
  }, n[246] = Qa, n[247] = mc) : mc = n[247];
  const Fc = mc,
    ac = jo(ml);
  let Bu;
  n[248] !== ac ? (Bu = (...eo) => {
    const Vl = eo;
    return ac.current(...Vl);
  }, n[248] = ac, n[249] = Bu) : Bu = n[249];
  const Qd = Bu,
    dd = jo(io);
  let wd;
  n[250] !== dd ? (wd = (...eo) => {
    const Vl = eo;
    return dd.current(...Vl);
  }, n[250] = dd, n[251] = wd) : wd = n[251];
  const Zd = wd;
  let $h;
  return n[252] !== te || n[253] !== Pi || n[254] !== f || n[255] !== wn || n[256] !== Le || n[257] !== Ei || n[258] !== As || n[259] !== Jn || n[260] !== rs || n[261] !== Vn || n[262] !== mi || n[263] !== _r || n[264] !== Gt || n[265] !== Fi || n[266] !== nr || n[267] !== it || n[268] !== Me || n[269] !== De || n[270] !== Tt || n[271] !== Qd || n[272] !== ar || n[273] !== xa || n[274] !== Hs || n[275] !== fr || n[276] !== Fc || n[277] !== Zd ? ($h = {
    selectedAgent: Me,
    onSelectAgent: Jn,
    clearSelectedAgent: Pi,
    onAgentMigrationHandoff: Ei,
    onNewAgent: ar,
    activeSidebarAction: te,
    onSelectSidebarAction: Zd,
    sidebarEditorPanelType: De,
    emptyStateResetVersion: Le,
    cloudProjects: f,
    resolvedAgentReference: it,
    onNewAgentInWorkspace: Hs,
    onNewAgentInNewWindow: xa,
    onNewAgentInWorkspaceInNewWindow: fr,
    onNewProjectAgent: Fc,
    onCreateProjectFromStagedRow: Qd,
    sidebarSettings: Tt,
    onSidebarSettingsChange: Gt,
    onToggleGlassSettings: Fi,
    pendingMode: wn,
    onSetPendingMode: Vn,
    pendingTarget: nr,
    onSetPendingTarget: mi,
    onSetPendingWorkspaceTarget: _r,
    onSetPendingCloudTarget: rs,
    onPendingTargetConsumed: As
  }, n[252] = te, n[253] = Pi, n[254] = f, n[255] = wn, n[256] = Le, n[257] = Ei, n[258] = As, n[259] = Jn, n[260] = rs, n[261] = Vn, n[262] = mi, n[263] = _r, n[264] = Gt, n[265] = Fi, n[266] = nr, n[267] = it, n[268] = Me, n[269] = De, n[270] = Tt, n[271] = Qd, n[272] = ar, n[273] = xa, n[274] = Hs, n[275] = fr, n[276] = Fc, n[277] = Zd, n[278] = $h) : $h = n[278], $h;
}
function _Ex(t) {
  Luv(t.composerDataHandle.composerId)?.open();
}
function bEx(t) {
  return t + 1;
}
function yEx(t) {
  return t.pendingExternalFileOpen;
}
E(), Rt(), ta(), Hl(), oS(), gv(), Ss();
import { useCallback as bk, useEffect as ban, useLayoutEffect as Jau, useMemo as hno, useRef as pno, useState as SEx, useSyncExternalStore as elu } from "./react-runtime/react/esm-index-production.js";
xBe(), E(), J7l(), oS();
function tlu(t, e) {
  if (lvx(t)) return {
    kind: "new-agent"
  };
  const n = e(t);
  if (!n) {
    const i = Rqg(t);
    return i ? {
      kind: "agent",
      agentId: i.id
    } : {
      kind: "unknown"
    };
  }
  return n.source === "draft" ? {
    kind: "draft",
    draftId: t
  } : {
    kind: "agent",
    agentId: t
  };
}
RR(), Fb(), E(), Ng(), oS(), F_(), fu(), E(), oS();
function nlu(t, e) {
  if (t.type === "leaf") {
    if (t.data.kind !== "agent") return {
      node: t,
      migratedLeafCount: 0
    };
    const r = lN(t.data.agentId) || wds(t.data.agentId),
      s = e?.(t.data.agentId);
    return !r && s?.source !== "draft" ? {
      node: t,
      migratedLeafCount: 0
    } : {
      node: {
        ...t,
        data: {
          kind: "empty",
          draftId: t.data.agentId
        }
      },
      migratedLeafCount: 1
    };
  }
  const n = nlu(t.children[0], e),
    i = nlu(t.children[1], e);
  return n.migratedLeafCount === 0 && i.migratedLeafCount === 0 ? {
    node: t,
    migratedLeafCount: 0
  } : {
    node: {
      ...t,
      children: [n.node, i.node]
    },
    migratedLeafCount: n.migratedLeafCount + i.migratedLeafCount
  };
}
function XXb(t, e) {
  const n = nlu(t.root, e);
  return n.migratedLeafCount === 0 ? {
    layout: t,
    migratedLeafCount: 0
  } : {
    layout: {
      ...t,
      root: n.node
    },
    migratedLeafCount: n.migratedLeafCount
  };
}
E();
function kEx(t) {
  return t;
}
var QXb = Uh.TILESETS;
function wEx(t) {
  return {
    read: () => t()?.get(QXb, qo.APPLICATION),
    save: e => {
      t()?.store(QXb, e, qo.APPLICATION, qg.USER);
    }
  };
}
var CEx = Ko.union([Ko.object({
    kind: Ko.literal("agent"),
    agentId: Ko.string()
  }), Ko.object({
    kind: Ko.literal("empty"),
    draftId: Ko.string().optional(),
    stagedTileId: Ko.string().optional()
  }).transform(t => {
    const e = t.draftId ?? t.stagedTileId;
    return {
      kind: "empty",
      draftId: e !== void 0 ? e : GEt()
    };
  })]),
  ilu = Ko.lazy(() => Ko.union([Ko.object({
    type: Ko.literal("leaf"),
    id: Ko.string(),
    data: CEx
  }), Ko.object({
    type: Ko.literal("branch"),
    id: Ko.string(),
    direction: Ko.enum(["horizontal", "vertical"]),
    ratio: Ko.number(),
    children: Ko.tuple([ilu, ilu])
  })])),
  rlu = Ko.string().transform(kEx),
  TEx = Ko.object({
    version: Ko.literal(1),
    tilesetOrder: Ko.array(rlu),
    tilesets: Ko.array(Ko.object({
      id: rlu,
      name: Ko.string(),
      primaryWorkspaceKey: Ko.string().optional(),
      workspaceKeys: Ko.array(Ko.string()),
      editorPanelVisiblePreference: Ko.boolean().optional(),
      layout: Ko.object({
        root: ilu,
        focusedPanelId: Ko.string().optional()
      })
    })),
    activeTilesetId: rlu.optional(),
    expandedAgentId: Ko.string().optional()
  }),
  EEx = Ko.object({
    kind: Ko.literal("empty"),
    draftId: Ko.string().optional(),
    stagedTileId: Ko.string().optional()
  });
function slu(t) {
  if (Array.isArray(t)) return t.some(slu);
  if (t === null || typeof t != "object") return !1;
  const e = EEx.safeParse(t);
  return e.success && e.data.draftId === void 0 && e.data.stagedTileId === void 0 ? !0 : Object.values(t).some(slu);
}
function IEx(t) {
  try {
    const e = t.read();
    if (!e) return;
    const n = JSON.parse(e),
      i = TEx.safeParse(n);
    return i.success ? {
      data: i.data,
      generatedMissingDraftIds: slu(n)
    } : void 0;
  } catch {
    return;
  }
}
function olu(t) {
  const e = {
    version: 1,
    tilesetOrder: [...t.tilesetOrder],
    tilesets: t.tilesetOrder.map(n => t.tilesetsById.get(n)).filter(n => n !== void 0),
    activeTilesetId: t.activeTilesetId
  };
  return JSON.stringify(e, (n, i) => i === null || typeof i != "object" || Array.isArray(i) ? i : Object.fromEntries(Object.entries(i).sort(([r], [s]) => r < s ? -1 : r > s ? 1 : 0)));
}
var xEx = class rbu {
  constructor(e) {
    this._persistence = e, this._snapshot = {
      tilesetsById: new Map(),
      tilesetOrder: [],
      activeTilesetId: void 0
    }, this._serializedSnapshot = olu(this._snapshot), this._listeners = new Set();
  }
  static fromStorage(e, n) {
    return rbu.fromStorageProvider(() => e, n);
  }
  static fromStorageProvider(e, n) {
    const i = wEx(e),
      r = new rbu(i),
      s = IEx(i);
    if (s && (r._hydrate(s.data, n), s.generatedMissingDraftIds)) try {
      i.save(r._serializedSnapshot);
    } catch {}
    return r;
  }
  _hydrate(e, n) {
    const i = new Map();
    for (const a of e.tilesets) {
      const l = XXb(a.layout, n).layout;
      i.set(a.id, {
        ...a,
        layout: l
      });
    }
    const r = e.tilesetOrder.filter(a => i.has(a)),
      s = e.activeTilesetId && i.has(e.activeTilesetId) ? e.activeTilesetId : void 0,
      o = s === void 0 && e.expandedAgentId !== void 0 ? AEx(i, e.expandedAgentId) : void 0;
    this._snapshot = {
      tilesetsById: i,
      tilesetOrder: r,
      activeTilesetId: s ?? o
    }, this._serializedSnapshot = olu(this._snapshot);
  }
  getSnapshot() {
    return this._snapshot;
  }
  subscribe(e) {
    return this._listeners.add(e), () => {
      this._listeners.delete(e);
    };
  }
  _emit() {
    for (const e of this._listeners) e();
  }
  _commit(e) {
    const n = olu(e);
    if (n === this._serializedSnapshot) return !1;
    this._snapshot = e, this._serializedSnapshot = n;
    try {
      this._persistence.save(n);
    } catch {}
    return this._emit(), !0;
  }
  addTileset(e) {
    const n = new Map(this._snapshot.tilesetsById);
    n.set(e.id, e);
    const i = this._snapshot.tilesetOrder.includes(e.id) ? this._snapshot.tilesetOrder : [...this._snapshot.tilesetOrder, e.id];
    this._commit({
      ...this._snapshot,
      tilesetsById: n,
      tilesetOrder: i
    });
  }
  removeTileset(e) {
    if (!this._snapshot.tilesetsById.get(e)) return;
    const i = new Map(this._snapshot.tilesetsById);
    i.delete(e), this._commit({
      ...this._snapshot,
      tilesetsById: i,
      tilesetOrder: this._snapshot.tilesetOrder.filter(r => r !== e),
      activeTilesetId: this._snapshot.activeTilesetId === e ? void 0 : this._snapshot.activeTilesetId
    });
  }
  renameTileset(e, n) {
    const i = this._snapshot.tilesetsById.get(e);
    if (!i) return;
    const r = new Map(this._snapshot.tilesetsById);
    r.set(e, {
      ...i,
      name: n
    }), this._commit({
      ...this._snapshot,
      tilesetsById: r
    });
  }
  updateTilesetLayout(e, n) {
    const i = this._snapshot.tilesetsById.get(e);
    if (!i) return;
    const r = new Map(this._snapshot.tilesetsById);
    r.set(e, {
      ...i,
      layout: n
    }), this._commit({
      ...this._snapshot,
      tilesetsById: r
    });
  }
  setTilesetEditorPanelVisibilityPreference(e, n) {
    const i = this._snapshot.tilesetsById.get(e);
    if (!i) return;
    const r = new Map(this._snapshot.tilesetsById);
    r.set(e, {
      ...i,
      editorPanelVisiblePreference: n
    }), this._commit({
      ...this._snapshot,
      tilesetsById: r
    });
  }
  removeAgentFromTileset(e, n) {
    const i = this._snapshot.tilesetsById.get(e);
    if (!i) return;
    const r = OLI(i.layout, n);
    if (!r) return;
    if (alu(r.layout.root) <= 1) {
      const o = REx(r.layout);
      return this.removeTileset(e), {
        disbanded: !0,
        remainingAgentId: o,
        editorPanelVisiblePreference: i.editorPanelVisiblePreference
      };
    }
    const s = new Map(this._snapshot.tilesetsById);
    return s.set(e, {
      ...i,
      layout: r.layout
    }), this._commit({
      ...this._snapshot,
      tilesetsById: s
    }), {
      disbanded: !1
    };
  }
  setActiveTilesetId(e) {
    const n = e !== void 0 && this._snapshot.tilesetsById.has(e) ? e : void 0;
    this._snapshot.activeTilesetId !== n && this._commit({
      ...this._snapshot,
      activeTilesetId: n
    });
  }
};
function AEx(t, e) {
  for (const n of t.values()) if (ZXb(n.layout.root, e)) return n.id;
}
function ZXb(t, e) {
  if (t.type === "leaf") return t.data.kind === "agent" && t.data.agentId === e;
  for (const n of t.children) if (ZXb(n, e)) return !0;
  return !1;
}
function alu(t) {
  return t.type === "leaf" ? 1 : alu(t.children[0]) + alu(t.children[1]);
}
function JXb(t, e) {
  if (t.type === "leaf") {
    t.data.kind === "agent" && e.add(t.data.agentId);
    return;
  }
  for (const n of t.children) JXb(n, e);
}
function REx(t) {
  const e = new Set();
  return JXb(t.root, e), e.values().next().value;
}
var PEx = 0;
function MEx() {
  return `tileset-${Date.now()}-${PEx++}`;
}
E();
function eQb(t, e) {
  return t !== void 0 && t.tilesetId === e.tilesetId && t.panelId === e.panelId;
}
function DEx(t) {
  return t.selectedAgentId === t.focusedAgentId || t.pendingNavigationAgentId !== void 0 && t.selectedAgentId === t.pendingNavigationAgentId && t.focusedAgentId !== t.pendingNavigationAgentId ? !1 : !eQb(t.previousFocus, t.currentFocus);
}
E();
function NEx(t) {
  const e = new Set(),
    n = new Set(),
    i = new Map(),
    r = new Map(),
    s = new Map(),
    o = new Map();
  for (const [a, l] of t.entries()) {
    const c = new Set();
    vBb(l.layout, c), r.set(a, c), i.set(a, c.size);
    for (const d of c) n.add(d), s.set(d, a);
    const u = new Set();
    _Bb(l.layout, u);
    for (const d of u) e.add(d), o.set(d, a);
  }
  return {
    draftIdsInAnyTileset: e,
    agentIdsInAnyTileset: n,
    agentCountByTileset: i,
    agentIdsByTileset: r,
    tilesetIdByAgentId: s,
    tilesetIdByDraftId: o
  };
}
k1(), F0(), IL(), kd(), Yn(), E();
import { c as LEx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as OEx, useState as FEx } from "./react-runtime/react/esm-index-production.js";
function BEx(t) {
  const e = LEx(7),
    {
      storageService: n,
      getHeaderForDraftLeafMigration: i
    } = t;
  let r;
  e[0] !== i || e[1] !== n ? (r = () => {
    let l = n;
    return {
      instance: xEx.fromStorageProvider(() => l, i),
      setStorageService(u) {
        l = u;
      }
    };
  }, e[0] = i, e[1] = n, e[2] = r) : r = e[2];
  const [s] = FEx(r);
  let o, a;
  return e[3] !== n || e[4] !== s ? (o = () => {
    s.setStorageService(n);
  }, a = [n, s], e[3] = n, e[4] = s, e[5] = o, e[6] = a) : (o = e[5], a = e[6]), OEx(o, a), s.instance;
}
function UEx() {
  var t = typeof SuppressedError == "function" ? SuppressedError : function (r, s) {
      var o = Error();
      return o.name = "SuppressedError", o.error = r, o.suppressed = s, o;
    },
    e = {},
    n = [];
  function i(r, s) {
    if (s != null) {
      if (Object(s) !== s) throw new TypeError("using declarations can only be used with objects, functions, null, or undefined.");
      if (r) var o = s[Symbol.asyncDispose || Symbol.for("Symbol.asyncDispose")];
      if (o === void 0 && (o = s[Symbol.dispose || Symbol.for("Symbol.dispose")], r)) var a = o;
      if (typeof o != "function") throw new TypeError("Object is not disposable.");
      a && (o = function () {
        try {
          a.call(s);
        } catch (l) {
          return Promise.reject(l);
        }
      }), n.push({
        v: s,
        d: o,
        a: r
      });
    } else r && n.push({
      d: s,
      a: r
    });
    return s;
  }
  return {
    e,
    u: i.bind(null, !1),
    a: i.bind(null, !0),
    d: function () {
      var r,
        s = this.e,
        o = 0;
      function a() {
        for (; r = n.pop();) try {
          if (!r.a && o === 1) return o = 0, n.push(r), Promise.resolve().then(a);
          if (r.d) {
            var c = r.d.call(r.v);
            if (r.a) return o |= 2, Promise.resolve(c).then(a, l);
          } else o |= 1;
        } catch (u) {
          return l(u);
        }
        if (o === 1) return s !== e ? Promise.reject(s) : Promise.resolve();
        if (s !== e) throw s;
      }
      function l(c) {
        return s = s !== e ? new t(c, s) : c, a();
      }
      return a();
    }
  };
}
var tQb = new Set();
async function jEx(t, e, n) {
  if (t === uh) return !0;
  try {
    try {
      var i = UEx();
      const r = i.u(await e.getOrCreateTileDraft(t)),
        s = e.getEmptyStateDraft(),
        o = r.composerDataHandle.data;
      return s.composerDataHandle.setData({
        text: o.text,
        richText: o.richText,
        context: o.context,
        subtitle: o.subtitle,
        modelConfig: o.modelConfig,
        lastUpdatedAt: o.lastUpdatedAt
      }), e.updateDraftHeader(uh, r.header.targetEnvironment), await n.disposeDraft(t), !0;
    } catch (r) {
      i.e = r;
    } finally {
      i.d();
    }
  } catch {
    return !1;
  }
}
function $Ex({
  draftIds: t,
  stagedTileService: e,
  promotedDraftId: n
}) {
  for (const i of new Set(t)) {
    if (i === n) {
      e.releaseDraft(i);
      continue;
    }
    e.disposeDraft(i);
  }
}
function nQb(t) {
  const e = t.getPanelIds();
  if (e.length === 0) return null;
  const n = [];
  for (const i of e) {
    const r = t.getPanelData(i);
    if (!r) return null;
    n.push({
      panelId: i,
      data: r
    });
  }
  return n;
}
function HEx(t, e) {
  if (e !== null) {
    const n = t.find(i => i.panelId === e)?.data;
    if (n?.kind === "empty") return n.draftId;
  }
  for (const n of t) if (n.data.kind === "empty") return n.data.draftId;
}
function WEx(t) {
  const e = n => n.type === "leaf" ? 1 : e(n.children[0]) + e(n.children[1]);
  return e(t.root);
}