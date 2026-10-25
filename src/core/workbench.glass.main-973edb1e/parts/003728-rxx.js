function rxx(t) {
  const e = zQe(216),
    {
      alertDialogStackSize: n,
      isPrivateInferenceHardStopActive: i,
      workspace: r,
      workspaceCollectionService: s
    } = t,
    {
      openModal: o,
      resetAll: a
    } = wee();
  let l, c;
  e[0] !== a ? (l = () => {
    a();
  }, c = [a], e[0] = a, e[1] = l, e[2] = c) : (l = e[1], c = e[2]), K$n(l, c);
  const u = JS(),
    {
      editorPanelFullscreen: d,
      editorPanelFullscreenAllowed: h
    } = WM(u, axx),
    [p] = Mmt(ixx),
    f = vEx(r, p.route);
  let g;
  e[3] !== u || e[4] !== f.resolvedAgentReference?.composerDataHandle ? (g = () => {
    let wo = u.getSnapshot().editorPanelVisible,
      bl;
    const hl = u.onDidChange(Fi => {
      const Kn = wo;
      if (wo = Fi.editorPanelVisible, Kn && !Fi.editorPanelVisible) {
        const dr = f.resolvedAgentReference?.composerDataHandle.composerId;
        if (!dr) return;
        bl?.dispose(), bl = sT(Ut, () => {
          bl = void 0, SK0(dr);
        });
      }
    });
    return () => {
      hl.dispose(), bl?.dispose();
    };
  }, e[3] = u, e[4] = f.resolvedAgentReference?.composerDataHandle, e[5] = g) : g = e[5];
  let _;
  e[6] !== u || e[7] !== f.resolvedAgentReference ? (_ = [u, f.resolvedAgentReference], e[6] = u, e[7] = f.resolvedAgentReference, e[8] = _) : _ = e[8], K$n(g, _);
  const b = Qe(oa),
    y = ji(r, Lc),
    S = Qe(Ece),
    k = Qe(tg),
    w = Qe(qfs);
  fCx();
  const T = f.selectedAgent !== void 0,
    I = _l("glass_custom_theme_support");
  vEe(D9e, T), vEe(VXt, I);
  const A = _l("mac_computer_use");
  vEe(yRl, A);
  const P = ouC();
  vEe(zXt, d), vEe(VDi, h);
  const M = iPt(f.resolvedAgentReference?.header),
    N = yb("glass_projects_hide_root_apps", M) && M;
  vEe(hye, N);
  const O = _7("glassShowChatStatusBar") ?? !1;
  vEe(n1s, O);
  const U = Qe(fC),
    j = vYv();
  let $, H;
  e[9] !== j || e[10] !== U ? ($ = () => (U.setContext(Zys.key, j), () => {
    U.deleteContext(Zys.key);
  }), H = [j, U], e[9] = j, e[10] = U, e[11] = $, e[12] = H) : ($ = e[11], H = e[12]), K$n($, H);
  const W = Fyc(),
    [z, K] = Mmt(!1),
    G = Qe(Y_);
  let Y;
  e[13] !== G.dialogData ? (Y = wo => {
    const bl = G.dialogData.event(() => wo());
    return () => bl.dispose();
  }, e[13] = G.dialogData, e[14] = Y) : Y = e[14];
  let Q;
  e[15] !== G.dialogData.value ? (Q = () => G.dialogData.value !== void 0, e[15] = G.dialogData.value, e[16] = Q) : Q = e[16];
  const X = Dmt(Y, Q);
  let ee;
  e[17] !== G.upgradeConfirmationModal ? (ee = wo => {
    const bl = G.upgradeConfirmationModal.event(() => wo());
    return () => bl.dispose();
  }, e[17] = G.upgradeConfirmationModal, e[18] = ee) : ee = e[18];
  let te;
  e[19] !== G.upgradeConfirmationModal.value ? (te = () => G.upgradeConfirmationModal.value !== void 0, e[19] = G.upgradeConfirmationModal.value, e[20] = te) : te = e[20];
  const ie = Dmt(ee, te);
  let re;
  e[21] !== G.steerFromCloudModal ? (re = wo => {
    const bl = G.steerFromCloudModal.event(() => wo());
    return () => bl.dispose();
  }, e[21] = G.steerFromCloudModal, e[22] = re) : re = e[22];
  let se;
  e[23] !== G.steerFromCloudModal.value ? (se = () => G.steerFromCloudModal.value, e[23] = G.steerFromCloudModal.value, e[24] = se) : se = e[24];
  const oe = Dmt(re, se);
  let le;
  e[25] !== G.inviteModal ? (le = wo => {
    const bl = G.inviteModal.event(() => wo());
    return () => bl.dispose();
  }, e[25] = G.inviteModal, e[26] = le) : le = e[26];
  let ce;
  e[27] !== G.inviteModal.value ? (ce = () => G.inviteModal.value, e[27] = G.inviteModal.value, e[28] = ce) : ce = e[28];
  const ae = Dmt(le, ce);
  let de;
  e[29] !== G.manageSharingModal ? (de = wo => {
    const bl = G.manageSharingModal.event(() => wo());
    return () => bl.dispose();
  }, e[29] = G.manageSharingModal, e[30] = de) : de = e[30];
  let ue;
  e[31] !== G.manageSharingModal.value ? (ue = () => G.manageSharingModal.value !== void 0, e[31] = G.manageSharingModal.value, e[32] = ue) : ue = e[32];
  const pe = Dmt(de, ue),
    me = Qe(sJi);
  let fe;
  e[33] !== me ? (fe = wo => {
    const bl = me.onDidChangeActiveRequests(() => wo());
    return () => bl.dispose();
  }, e[33] = me, e[34] = fe) : fe = e[34];
  const be = fe;
  let ge;
  e[35] !== me ? (ge = () => me.getActiveRequests().length > 0, e[35] = me, e[36] = ge) : ge = e[36];
  const Ee = Dmt(be, ge),
    [ye, Te] = Mmt(!1),
    [Ce, De] = Mmt(!1),
    [Re, Me] = Mmt(!1);
  let Fe;
  e[37] !== X || e[38] !== ye ? (Fe = Zsu(X, ye), e[37] = X, e[38] = ye, e[39] = Fe) : Fe = e[39];
  const we = Fe;
  let $e;
  e[40] !== oe || e[41] !== Ce ? ($e = Zsu(oe, Ce), e[40] = oe, e[41] = Ce, e[42] = $e) : $e = e[42];
  const Le = $e;
  let qe;
  e[43] !== ie || e[44] !== Re ? (qe = Zsu(ie, Re), e[43] = ie, e[44] = Re, e[45] = qe) : qe = e[45];
  const Ue = qe;
  let Pe;
  if (e[46] !== n || e[47] !== Ee || e[48] !== z || e[49] !== i || e[50] !== W || e[51] !== we || e[52] !== Le || e[53] !== Ue) {
    e: {
      for (const wo of W.values()) if (wo.open && !M4v(wo.id)) {
        Pe = !0;
        break e;
      }
      Pe = we || Le || Ue || n > 0 || z || Ee || i;
    }
    e[46] = n, e[47] = Ee, e[48] = z, e[49] = i, e[50] = W, e[51] = we, e[52] = Le, e[53] = Ue, e[54] = Pe;
  } else Pe = e[54];
  const Oe = Pe;
  Nzb(Oe && !i);
  let Je, it;
  e[55] !== n || e[56] !== Ee || e[57] !== Oe || e[58] !== z || e[59] !== i || e[60] !== U || e[61] !== W || e[62] !== we || e[63] !== f.activeSidebarAction ? (Je = () => {
    const wo = !Oe;
    U.setContext(jVe.key, wo);
    const bl = ezw(W.values(), z);
    U.setContext(qXt.key, bl);
    const hl = f.activeSidebarAction === "settings";
    return U.setContext(Ysn.key, hl), U.setContext(aYi.key, hl), U.setContext(qDi.key, we || n > 0 || Ee || i), () => {
      U.deleteContext(jVe.key), U.deleteContext(qXt.key), U.deleteContext(Ysn.key), U.deleteContext(aYi.key), U.deleteContext(qDi.key);
    };
  }, it = [n, Ee, we, Oe, z, i, U, W, f.activeSidebarAction], e[55] = n, e[56] = Ee, e[57] = Oe, e[58] = z, e[59] = i, e[60] = U, e[61] = W, e[62] = we, e[63] = f.activeSidebarAction, e[64] = Je, e[65] = it) : (Je = e[64], it = e[65]), K$n(Je, it);
  let rt, Ke;
  e[66] !== T || e[67] !== U ? (rt = () => (U.setContext(D9e.key, T), () => {
    U.deleteContext(D9e.key);
  }), Ke = [T, U], e[66] = T, e[67] = U, e[68] = rt, e[69] = Ke) : (rt = e[68], Ke = e[69]), K$n(rt, Ke);
  const nt = f.onNewAgentInWorkspace,
    ze = f.onSelectAgent,
    ct = ji(r, Vu),
    ht = Qe(zX),
    xe = Qe(gru),
    lt = f.selectedAgent?.agentId;
  let He;
  e[70] !== b || e[71] !== ze || e[72] !== xe || e[73] !== ct || e[74] !== lt || e[75] !== ht ? (He = {
    selectedAgentId: lt,
    onSelectAgent: ze,
    storageService: ct,
    alertDialogService: ht,
    agentRepositoryService: b,
    stagedTileService: xe
  }, e[70] = b, e[71] = ze, e[72] = xe, e[73] = ct, e[74] = lt, e[75] = ht, e[76] = He) : He = e[76];
  const Ne = zEx(He);
  let tt, ot;
  e[77] !== p || e[78] !== Ne.navigateToAgent ? (tt = wo => {
    wo.add(p.bind(Ne.navigateToAgent));
  }, ot = [p, Ne.navigateToAgent], e[77] = p, e[78] = Ne.navigateToAgent, e[79] = tt, e[80] = ot) : (tt = e[79], ot = e[80]), P6n(tt, ot);
  const gt = Ne?.mode.kind ?? "standalone";
  let pt, mt;
  e[81] !== U || e[82] !== gt ? (pt = () => (U.setContext(t1s.key, gt), () => {
    U.deleteContext(t1s.key);
  }), mt = [U, gt], e[81] = U, e[82] = gt, e[83] = pt, e[84] = mt) : (pt = e[83], mt = e[84]), K$n(pt, mt);
  const bt = f.onSidebarSettingsChange,
    It = f.onToggleGlassSettings,
    Et = f.onNewAgent;
  let Tt;
  e[85] !== Et || e[86] !== gt ? (Tt = wo => {
    Et(gt === "tiled" ? {
      shouldResetFocusedTile: !0
    } : {
      pendingPrompt: wo
    });
  }, e[85] = Et, e[86] = gt, e[87] = Tt) : Tt = e[87];
  const Gt = Tt,
    jt = f.onAgentMigrationHandoff,
    Ft = f.selectedAgent?.agentId;
  fcx(Ft);
  let Wt;
  e[88] !== b || e[89] !== y || e[90] !== jt || e[91] !== Ft || e[92] !== f.resolvedAgentReference || e[93] !== Ne ? (Wt = {
    agentRepositoryService: b,
    logService: y,
    tilesetsController: Ne,
    onAgentMigrationHandoff: jt,
    selectedAgentId: Ft,
    resolvedAgentReference: f.resolvedAgentReference
  }, e[88] = b, e[89] = y, e[90] = jt, e[91] = Ft, e[92] = f.resolvedAgentReference, e[93] = Ne, e[94] = Wt) : Wt = e[94];
  const {
      handleMigrationTabHandoffPrepareRequested: nn,
      handleMigrationTabHandoffDiscardRequested: tn,
      handleMigrationHandoffRequested: gn,
      handleMigrationRollbackRequested: Tn
    } = QEx(Wt),
    In = f.onSelectSidebarAction,
    en = f.onSetPendingTarget,
    wn = f.onSetPendingWorkspaceTarget,
    fn = ji(r, S7),
    xn = ji(r, a_),
    di = ji(r, SU),
    Vn = ji(r, Zr),
    Ti = Qe(LP),
    hi = ji(r, iu),
    Ai = ji(r, ob),
    Ci = ji(r, el);
  let un;
  e[95] !== Vn || e[96] !== hi || e[97] !== fn || e[98] !== Ai || e[99] !== Ti || e[100] !== wn || e[101] !== y || e[102] !== Ci || e[103] !== di ? (un = wo => {
    (async () => {
      const bl = await mKe(fn, di);
      if (!bl) return;
      if (Tye(Vn, bl, "glass_bugbot_retry"), !Kl(bl)) {
        Ci.error("Choose a single local folder (repository root) to open this Bugbot link.");
        return;
      }
      const hl = bl.uri.fsPath;
      let Fi;
      try {
        Fi = await Ai.getGitUpstreamURL(hl);
      } catch {
        Fi = void 0;
      }
      viI(wo.repoOwner, wo.repoName, Fi) || Ci.info(`The selected folder does not match ${wo.repoOwner}/${wo.repoName}. Continuing in the workspace you selected.`), Ti.addProject(hC(bl, {
        lastUsedAt: Date.now()
      })), wn(bl);
      const Kn = {
        repoOwner: wo.repoOwner,
        repoName: wo.repoName,
        glassPreferredWorkspaceIdentifier: bl,
        glassValidatedRepoWorkspace: !0
      };
      wo.kind === "single" ? await hi.executeCommand(sXr, wo.bugReport, wo.branchName, Kn) : await hi.executeCommand(oXr, wo.bugReports, wo.branchName, Kn);
    })().catch(bl => {
      y.error("[GlassRoot] bugbotPickWorkspaceAndRetryDeeplinkRequested failed", bl);
    });
  }, e[95] = Vn, e[96] = hi, e[97] = fn, e[98] = Ai, e[99] = Ti, e[100] = wn, e[101] = y, e[102] = Ci, e[103] = di, e[104] = un) : un = e[104], du("bugbotPickWorkspaceAndRetryDeeplinkRequested", un), du("migrationTabHandoffPrepareRequested", nn), du("migrationTabHandoffDiscardRequested", tn), du("migrationHandoffRequested", gn), du("migrationRollbackRequested", Tn), du("projectConversationOpenRequested", oxx);
  let Pi;
  e[105] !== ze || e[106] !== Ne ? (Pi = wo => {
    wo.agentId === void 0 && Ne?.exitToStandalone(), ze(wo.agentId, uxT(wo)), wo.agentId !== void 0 && Z$n({
      projectAgentId: wo.agentId,
      agentId: wo.selectedSubComposerId ?? wo.agentId
    });
  }, e[105] = ze, e[106] = Ne, e[107] = Pi) : Pi = e[107], du("navigateAgentHistoryRequested", Pi);
  let $n;
  e[108] !== Vn || e[109] !== fn || e[110] !== xn || e[111] !== Ti || e[112] !== wn || e[113] !== y || e[114] !== di ? ($n = () => {
    (async () => {
      const wo = await mKe(fn, di, {
        allowWorkspaceFiles: !0,
        fileService: xn
      });
      wo && (Tye(Vn, wo, "glass_open_folder_command"), Ti.addProject(hC(wo, {
        lastUsedAt: Date.now()
      })), wn(wo));
    })().catch(wo => {
      y.error("[GlassRoot] Failed to open folder picker:", wo);
    });
  }, e[108] = Vn, e[109] = fn, e[110] = xn, e[111] = Ti, e[112] = wn, e[113] = y, e[114] = di, e[115] = $n) : $n = e[115], du("openFolderRequested", $n);
  let Gn;
  e[116] !== o ? (Gn = () => o("palette"), e[116] = o, e[117] = Gn) : Gn = e[117];
  const Ei = Gn,
    Pn = ZOs(sxx);
  let An;
  e[118] !== S ? (An = () => S.consumePendingOutputChannel(), e[118] = S, e[119] = An) : An = e[119];
  const zn = An,
    kn = Y$n(!1);
  let Di;
  e[120] !== Et || e[121] !== Gt || e[122] !== zn || e[123] !== Ei || e[124] !== ze || e[125] !== In || e[126] !== Pn || e[127] !== f.activeSidebarAction || e[128] !== f.emptyStateResetVersion || e[129] !== f.onPendingTargetConsumed || e[130] !== f.pendingTarget || e[131] !== f.selectedAgent || e[132] !== f.sidebarSettings || e[133] !== Ne ? (Di = {
    activeSidebarAction: f.activeSidebarAction,
    editorPanelFocusedRef: kn,
    emptyStateResetVersion: f.emptyStateResetVersion,
    onNewAgent: Et,
    onNewAgentWithContent: Gt,
    onPendingOutputChannelConsumed: zn,
    onPendingPaletteTargetConsumed: f.onPendingTargetConsumed,
    onSearchClick: Ei,
    onSelectAgent: ze,
    pendingPaletteTarget: f.pendingTarget,
    onSelectSidebarAction: In,
    pendingOutputChannel: Pn,
    selectedAgent: f.selectedAgent,
    sidebarSettings: f.sidebarSettings,
    tilesetsController: Ne
  }, e[120] = Et, e[121] = Gt, e[122] = zn, e[123] = Ei, e[124] = ze, e[125] = In, e[126] = Pn, e[127] = f.activeSidebarAction, e[128] = f.emptyStateResetVersion, e[129] = f.onPendingTargetConsumed, e[130] = f.pendingTarget, e[131] = f.selectedAgent, e[132] = f.sidebarSettings, e[133] = Ne, e[134] = Di) : Di = e[134];
  const on = Di;
  let Xt;
  e[135] !== on ? (Xt = $g(wax, {
    ...on
  }), e[135] = on, e[136] = Xt) : Xt = e[136];
  const vn = Xt,
    Hn = f.resolvedAgentReference?.header.source === "draft" ? f.resolvedAgentReference.header.id : void 0;
  let Rn, Bn, Hi;
  e[137] === Symbol.for("react.memo_cache_sentinel") ? (Rn = Msc && $g(bR_, {}), Bn = $g(S$i, {}), Hi = {
    0: {
      className: "glass-1n2onr6 glass-78zum5 glass-2lwn1j glass-1iyjqo2 glass-s83m0k glass-1t1x2f9"
    },
    1: {
      className: "glass-1n2onr6 glass-78zum5 glass-2lwn1j glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-16iqe7l glass-1eio1oa glass-3oc9iy"
    }
  }, e[137] = Rn, e[138] = Bn, e[139] = Hi) : (Rn = e[137], Bn = e[138], Hi = e[139]);
  const vi = Hi[!!P << 0],
    nr = f.selectedAgent?.agentId;
  let $i;
  e[140] !== Et || e[141] !== nt || e[142] !== ze || e[143] !== In || e[144] !== en || e[145] !== bt || e[146] !== It || e[147] !== f.activeSidebarAction || e[148] !== f.onCreateProjectFromStagedRow || e[149] !== f.onNewAgentInNewWindow || e[150] !== f.onNewAgentInWorkspaceInNewWindow || e[151] !== f.onNewProjectAgent || e[152] !== f.pendingTarget || e[153] !== f.sidebarSettings || e[154] !== nr || e[155] !== Ne ? ($i = {
    activeSidebarAction: f.activeSidebarAction,
    onNewAgent: Et,
    onNewAgentInNewWindow: f.onNewAgentInNewWindow,
    onNewAgentInWorkspace: nt,
    onNewAgentInWorkspaceInNewWindow: f.onNewAgentInWorkspaceInNewWindow,
    onNewProjectAgent: f.onNewProjectAgent,
    onCreateProjectFromStagedRow: f.onCreateProjectFromStagedRow,
    onSelectAgent: ze,
    onSelectSidebarAction: In,
    onSetPendingTarget: en,
    onSidebarSettingsChange: bt,
    onToggleGlassSettings: It,
    pendingTarget: f.pendingTarget,
    selectedAgentId: nr,
    sidebarSettings: f.sidebarSettings,
    tilesetsController: Ne
  }, e[140] = Et, e[141] = nt, e[142] = ze, e[143] = In, e[144] = en, e[145] = bt, e[146] = It, e[147] = f.activeSidebarAction, e[148] = f.onCreateProjectFromStagedRow, e[149] = f.onNewAgentInNewWindow, e[150] = f.onNewAgentInWorkspaceInNewWindow, e[151] = f.onNewProjectAgent, e[152] = f.pendingTarget, e[153] = f.sidebarSettings, e[154] = nr, e[155] = Ne, e[156] = $i) : $i = e[156];
  let mi;
  e[157] !== vn || e[158] !== d || e[159] !== Hn || e[160] !== f.resolvedAgentReference || e[161] !== f.sidebarEditorPanelType || e[162] !== $i || e[163] !== r ? (mi = $g(Fwx, {
    agentPanel: vn,
    editorPanelFullscreen: d,
    editorPanelFocusedRef: kn,
    fullscreenDraftAgentId: Hn,
    resolvedAgentReference: f.resolvedAgentReference,
    sidebar: $i,
    sidebarEditorPanelType: f.sidebarEditorPanelType,
    windowWorkspace: r
  }), e[157] = vn, e[158] = d, e[159] = Hn, e[160] = f.resolvedAgentReference, e[161] = f.sidebarEditorPanelType, e[162] = $i, e[163] = r, e[164] = mi) : mi = e[164];
  let _r;
  e[165] !== vi || e[166] !== mi ? (_r = $g("div", {
    ...vi,
    children: mi
  }), e[165] = vi, e[166] = mi, e[167] = _r) : _r = e[167];
  let rs;
  e[168] === Symbol.for("react.memo_cache_sentinel") ? (rs = $g(exx, {}), e[168] = rs) : rs = e[168];
  const As = f.resolvedAgentReference?.composerDataHandle;
  let Wr;
  e[169] !== As || e[170] !== r ? (Wr = $g($wx, {
    composerDataHandle: As,
    workspace: r
  }), e[169] = As, e[170] = r, e[171] = Wr) : Wr = e[171];
  let Ji;
  e[172] === Symbol.for("react.memo_cache_sentinel") ? (Ji = $g(txx, {}), e[172] = Ji) : Ji = e[172];
  let gs;
  e[173] !== w || e[174] !== f || e[175] !== s || e[176] !== k ? (gs = $g(nxx, {
    explorerOrchestratorCacheService: w,
    onPaletteAnimationStateChange: K,
    state: f,
    workspaceCollectionService: s,
    workspaceMetadataService: k
  }), e[173] = w, e[174] = f, e[175] = s, e[176] = k, e[177] = gs) : gs = e[177];
  let zs, Jr;
  e[178] === Symbol.for("react.memo_cache_sentinel") ? (zs = $g(Ucx, {}), Jr = $g(Hdx, {}), e[178] = zs, e[179] = Jr) : (zs = e[178], Jr = e[179]);
  let mo;
  e[180] !== r ? (mo = $g(YIx, {
    workspace: r
  }), e[180] = r, e[181] = mo) : mo = e[181];
  let ml;
  e[182] !== ae || e[183] !== mo ? (ml = $g(cto, {
    active: ae,
    children: mo
  }), e[182] = ae, e[183] = mo, e[184] = ml) : ml = e[184];
  let Pa;
  e[185] !== r ? (Pa = $g(XIx, {
    workspace: r
  }), e[185] = r, e[186] = Pa) : Pa = e[186];
  let Or;
  e[187] !== pe || e[188] !== Pa ? (Or = $g(cto, {
    active: pe,
    children: Pa
  }), e[187] = pe, e[188] = Pa, e[189] = Or) : Or = e[189];
  let go;
  e[190] === Symbol.for("react.memo_cache_sentinel") ? (go = $g(ZIx, {}), e[190] = go) : go = e[190];
  let $s;
  e[191] !== oe ? ($s = $g(Jsu, {
    active: oe,
    onVisibleChange: De,
    children: go
  }), e[191] = oe, e[192] = $s) : $s = e[192];
  let ha;
  e[193] !== r ? (ha = $g(QIx, {
    workspace: r
  }), e[193] = r, e[194] = ha) : ha = e[194];
  let Jo;
  e[195] !== ie || e[196] !== ha ? (Jo = $g(Jsu, {
    active: ie,
    onVisibleChange: Me,
    children: ha
  }), e[195] = ie, e[196] = ha, e[197] = Jo) : Jo = e[197];
  let Ol;
  e[198] === Symbol.for("react.memo_cache_sentinel") ? (Ol = $g(VIx, {}), e[198] = Ol) : Ol = e[198];
  let Zs;
  e[199] !== X ? (Zs = $g(Jsu, {
    active: X,
    onVisibleChange: Te,
    children: Ol
  }), e[199] = X, e[200] = Zs) : Zs = e[200];
  let io;
  e[201] !== _r || e[202] !== Wr || e[203] !== gs || e[204] !== ml || e[205] !== Or || e[206] !== $s || e[207] !== Jo || e[208] !== Zs ? (io = eWn("div", {
    className: "glass-78zum5 glass-2lwn1j glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-h8yej3 glass-5yr21d",
    children: [Rn, Bn, _r, rs, Wr, Ji, gs, zs, Jr, ml, Or, $s, Jo, Zs]
  }), e[201] = _r, e[202] = Wr, e[203] = gs, e[204] = ml, e[205] = Or, e[206] = $s, e[207] = Jo, e[208] = Zs, e[209] = io) : io = e[209];
  let Yo;
  e[210] !== f || e[211] !== io ? (Yo = $g(ZhC, {
    state: f,
    children: io
  }), e[210] = f, e[211] = io, e[212] = Yo) : Yo = e[212];
  let nc;
  return e[213] !== b || e[214] !== Yo ? (nc = $g(z3s, {
    value: b,
    children: Yo
  }), e[213] = b, e[214] = Yo, e[215] = nc) : nc = e[215], nc;
}
function sxx(t) {
  return t.pendingOutputChannel;
}
function oxx(t) {
  t.onHandled(Z$n({
    projectAgentId: t.projectAgentId,
    agentId: t.agentId,
    forceSplit: t.forceSplit
  }) === "opened");
}
function axx(t) {
  return {
    editorPanelFullscreen: t.editorPanelFullscreen,
    editorPanelFullscreenAllowed: t.editorPanelFullscreenAllowed
  };
}
function lxx(t) {
  const e = zQe(20),
    {
      portalRootRef: n,
      isWindowFullScreen: i,
      children: r
    } = t,
    s = _l("glass_focus_outline"),
    o = jac(),
    a = mXb(i),
    l = pre(),
    c = Ldt(),
    u = aK();
  let d;
  e[0] !== l || e[1] !== a || e[2] !== u || e[3] !== c ? (d = l ? {
    ...a,
    ...yMT(u),
    ...(c && {
      "--glass-panel-gutter": `${Dsc}px`
    })
  } : a, e[0] = l, e[1] = a, e[2] = u, e[3] = c, e[4] = d) : d = e[4];
  const h = d,
    p = Y$n(!1),
    f = Y$n(!1);
  let g;
  e[5] !== n ? (g = I => {
    if (n.current = I, !!I && (p.current || (p.current = !0, performance.mark("glass/didCommitShell")), !f.current)) {
      f.current = !0;
      const A = I.ownerDocument.defaultView?.requestAnimationFrame.bind(I.ownerDocument.defaultView) ?? requestAnimationFrame;
      A(() => {
        A(cxx);
      });
    }
  }, e[5] = n, e[6] = g) : g = e[6];
  const _ = g;
  let b;
  e[7] !== l || e[8] !== c ? (b = Ma(WJi.rootShell, l && WJi.floatingPanelTokens, l && WJi.floatingPanelSlideClip, l && (c ? WJi.floatingPanelCardTokens : WJi.floatingPanelDockedTokens)), e[7] = l, e[8] = c, e[9] = b) : b = e[9];
  const y = l || void 0,
    S = s || void 0,
    k = c || void 0,
    w = i ? "true" : void 0;
  let T;
  return e[10] !== r || e[11] !== o || e[12] !== h || e[13] !== _ || e[14] !== b || e[15] !== y || e[16] !== S || e[17] !== k || e[18] !== w ? (T = $g("div", {
    ...b,
    "data-color-bucket": o,
    "data-component": "root",
    "data-floating-panels": y,
    "data-focus-ring": S,
    "data-panel-cards": k,
    "data-fullscreen": w,
    "data-system": Y9i,
    ref: _,
    style: h,
    children: r
  }), e[10] = r, e[11] = o, e[12] = h, e[13] = _, e[14] = b, e[15] = y, e[16] = S, e[17] = k, e[18] = w, e[19] = T) : T = e[19], T;
}
function cxx() {
  vdx();
}
var uxx = sLI(function (e) {
  const n = zQe(8),
    {
      alertDialogStackSize: i,
      isPrivateInferenceHardStopActive: r,
      renderRootErrorFallback: s,
      workspace: o,
      workspaceCollectionService: a
    } = e;
  let l;
  n[0] !== i || n[1] !== r || n[2] !== o || n[3] !== a ? (l = $g(rxx, {
    alertDialogStackSize: i,
    isPrivateInferenceHardStopActive: r,
    workspace: o,
    workspaceCollectionService: a
  }), n[0] = i, n[1] = r, n[2] = o, n[3] = a, n[4] = l) : l = n[4];
  let c;
  return n[5] !== s || n[6] !== l ? (c = $g(UJ, {
    boundaryName: "RootContent",
    fallback: s,
    children: l
  }), n[5] = s, n[6] = l, n[7] = c) : c = n[7], c;
});
function dxx(t) {
  const e = zQe(37),
    {
      alertDialogStackSize: n,
      isPrivateInferenceHardStopActive: i,
      renderRootErrorFallback: r,
      useOpaqueSplashBackground: s,
      workspace: o,
      workspaceCollectionService: a
    } = t,
    {
      phase: l,
      shouldShowSplash: c
    } = fhx();
  let u;
  e[0] !== c || e[1] !== l ? (u = {
    shouldShowSplash: c,
    splashPhase: l
  }, e[0] = c, e[1] = l, e[2] = u) : u = e[2];
  const {
    beginDismiss: d,
    dismiss: h,
    recoverFromCrash: p,
    shellVisibility: f,
    showWizard: g,
    lifecycleKind: _
  } = wCx(u);
  let b;
  e[3] !== _ || e[4] !== g || e[5] !== l ? (b = yCx({
    showWizard: g,
    lifecycleKind: _,
    splashPhase: l
  }), e[3] = _, e[4] = g, e[5] = l, e[6] = b) : b = e[6];
  const y = b;
  let S;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (S = {
    0: {
      className: "glass-78zum5 glass-2lwn1j glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-h8yej3 glass-5yr21d"
    },
    4: {
      className: "glass-78zum5 glass-2lwn1j glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-h8yej3 glass-5yr21d glass-g01cxk glass-47corl glass-1q1rmc8 glass-haeek3 glass-uupxpy glass-lp1x4z glass-1jpgh95"
    },
    2: {
      className: "glass-78zum5 glass-2lwn1j glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-h8yej3 glass-5yr21d glass-67bb7w glass-1he6xe5 glass-1aquc0h glass-of6966 glass-1u6grsq glass-a0mk88 glass-1uea3p4 glass-10e4vud glass-nppv6 glass-1q1rmc8 glass-lp1x4z glass-1jpgh95 glass-16dpw5u"
    },
    6: {
      className: "glass-78zum5 glass-2lwn1j glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-h8yej3 glass-5yr21d glass-haeek3 glass-uupxpy glass-67bb7w glass-1he6xe5 glass-1aquc0h glass-of6966 glass-1u6grsq glass-a0mk88 glass-1uea3p4 glass-10e4vud glass-nppv6 glass-1q1rmc8 glass-lp1x4z glass-1jpgh95 glass-16dpw5u"
    },
    1: {
      className: "glass-78zum5 glass-2lwn1j glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-h8yej3 glass-5yr21d glass-67bb7w glass-kmt7h5 glass-1aquc0h glass-of6966 glass-1u6grsq glass-a0mk88 glass-1uea3p4 glass-10e4vud glass-nppv6 glass-1larqbn glass-qvgtvm glass-lp1x4z glass-16dpw5u"
    },
    5: {
      className: "glass-78zum5 glass-2lwn1j glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-h8yej3 glass-5yr21d glass-1jpgh95 glass-67bb7w glass-kmt7h5 glass-1aquc0h glass-of6966 glass-1u6grsq glass-a0mk88 glass-1uea3p4 glass-10e4vud glass-nppv6 glass-1larqbn glass-qvgtvm glass-lp1x4z glass-16dpw5u"
    },
    3: {
      className: "glass-78zum5 glass-2lwn1j glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-h8yej3 glass-5yr21d glass-1jpgh95 glass-67bb7w glass-kmt7h5 glass-1aquc0h glass-of6966 glass-1u6grsq glass-a0mk88 glass-1uea3p4 glass-10e4vud glass-nppv6 glass-1larqbn glass-qvgtvm glass-lp1x4z glass-16dpw5u"
    },
    7: {
      className: "glass-78zum5 glass-2lwn1j glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-h8yej3 glass-5yr21d glass-1jpgh95 glass-67bb7w glass-kmt7h5 glass-1aquc0h glass-of6966 glass-1u6grsq glass-a0mk88 glass-1uea3p4 glass-10e4vud glass-nppv6 glass-1larqbn glass-qvgtvm glass-lp1x4z glass-16dpw5u"
    }
  }, e[7] = S) : S = e[7];
  const k = S[(f === "hidden") << 2 | (f === "revealing") << 1 | (f === "revealing-fade") << 0],
    w = g ? !0 : void 0;
  let T;
  e[8] !== n || e[9] !== i || e[10] !== r || e[11] !== o || e[12] !== a ? (T = $g(ICs.Provider, {
    value: tzb,
    children: $g(uxx, {
      alertDialogStackSize: n,
      isPrivateInferenceHardStopActive: i,
      renderRootErrorFallback: r,
      workspace: o,
      workspaceCollectionService: a
    })
  }), e[8] = n, e[9] = i, e[10] = r, e[11] = o, e[12] = a, e[13] = T) : T = e[13];
  let I;
  e[14] !== y || e[15] !== T ? (I = $g(D$b, {
    unlocked: y,
    children: T
  }), e[14] = y, e[15] = T, e[16] = I) : I = e[16];
  let A;
  e[17] !== k || e[18] !== w || e[19] !== I ? (A = $g("div", {
    ...k,
    inert: w,
    children: I
  }), e[17] = k, e[18] = w, e[19] = I, e[20] = A) : A = e[20];
  let P;
  e[21] !== i ? (P = i ? null : $g(Q9b, {
    fallback: null,
    children: $g(qIx, {})
  }), e[21] = i, e[22] = P) : P = e[22];
  let M;
  e[23] !== l || e[24] !== s ? (M = l !== "done" && $g(ghx, {
    phase: l,
    useOpaqueBackground: s
  }), e[23] = l, e[24] = s, e[25] = M) : M = e[25];
  let N;
  e[26] !== d || e[27] !== h || e[28] !== p || e[29] !== g || e[30] !== l ? (N = g ? $g(UJ, {
    boundaryName: "FtuxWizard",
    fallback: hxx,
    onError: p,
    children: $g(Q9b, {
      fallback: null,
      children: $g(zIx, {
        onBeginDismiss: d,
        onDismiss: h,
        startIntro: l === "done"
      })
    })
  }) : null, e[26] = d, e[27] = h, e[28] = p, e[29] = g, e[30] = l, e[31] = N) : N = e[31];
  let O;
  return e[32] !== M || e[33] !== N || e[34] !== A || e[35] !== P ? (O = eWn(GIx, {
    children: [A, P, M, N]
  }), e[32] = M, e[33] = N, e[34] = A, e[35] = P, e[36] = O) : O = e[36], O;
}
function hxx() {
  return null;
}
function pxx(t) {
  const e = zQe(12),
    {
      bridgeController: n,
      glassThemeService: i,
      workspace: r,
      workspaceCollectionService: s,
      workspacesContainer: o
    } = t;
  let a;
  e[0] !== r || e[1] !== s ? (a = {
    workspace: r,
    workspaceCollectionService: s
  }, e[0] = r, e[1] = s, e[2] = a) : a = e[2];
  const l = a;
  let c;
  e[3] !== n || e[4] !== i || e[5] !== r || e[6] !== s || e[7] !== o ? (c = $g(mxx, {
    children: $g(fxx, {
      bridgeController: n,
      glassThemeService: i,
      workspace: r,
      workspaceCollectionService: s,
      workspacesContainer: o
    })
  }), e[3] = n, e[4] = i, e[5] = r, e[6] = s, e[7] = o, e[8] = c) : c = e[8];
  let u;
  return e[9] !== c || e[10] !== l ? (u = $g($It, {
    services: l,
    children: c
  }), e[9] = c, e[10] = l, e[11] = u) : u = e[11], u;
}
function mxx(t) {
  const e = zQe(3),
    {
      children: n
    } = t,
    i = Qe($au);
  let r;
  return e[0] !== n || e[1] !== i ? (r = $g(pTl, {
    languageService: i,
    children: n
  }), e[0] = n, e[1] = i, e[2] = r) : r = e[2], r;
}
function fxx(t) {
  const e = zQe(77),
    {
      bridgeController: n,
      glassThemeService: i,
      workspace: r,
      workspaceCollectionService: s,
      workspacesContainer: o
    } = t,
    a = Y$n(null),
    l = Y$n(null),
    c = Y$n(null),
    [u, d] = Mmt(null),
    h = Qe(ts),
    p = Qe(Sb),
    f = ji(r, Lc),
    g = Qe($C),
    _ = Qe(Y_),
    b = Qe(mJs),
    y = YO(b.state);
  let S;
  e[0] !== y ? (S = tBb(y), e[0] = y, e[1] = S) : S = e[1];
  const k = S;
  let w;
  e[2] !== _.localAgentConfigurationModal ? (w = Je => {
    const it = _.localAgentConfigurationModal.event(() => Je());
    return () => it.dispose();
  }, e[2] = _.localAgentConfigurationModal, e[3] = w) : w = e[3];
  let T;
  e[4] !== _.localAgentConfigurationModal.value ? (T = () => _.localAgentConfigurationModal.value, e[4] = _.localAgentConfigurationModal.value, e[5] = T) : T = e[5];
  const I = Dmt(w, T),
    A = Rl.localMode && I;
  let P;
  e[6] !== _.privateInferenceDownloadPrompt ? (P = Je => {
    const it = _.privateInferenceDownloadPrompt.event(() => Je());
    return () => it.dispose();
  }, e[6] = _.privateInferenceDownloadPrompt, e[7] = P) : P = e[7];
  let M;
  e[8] !== _.privateInferenceDownloadPrompt.value ? (M = () => _.privateInferenceDownloadPrompt.value, e[8] = _.privateInferenceDownloadPrompt.value, e[9] = M) : M = e[9];
  const N = Dmt(P, M);
  let O;
  e[10] !== h ? (O = Je => (h.addLoginChangedListener(Je), () => h.removeLoginChangedListener(Je)), e[10] = h, e[11] = O) : O = e[11];
  let U;
  e[12] !== h ? (U = () => h.isAuthenticated(), e[12] = h, e[13] = U) : U = e[13];
  const j = Dmt(O, U),
    [$, H] = Mmt(j),
    [W, z] = Mmt(gxx);
  j !== $ && (H(j), j && z(!0));
  const [K, G] = Mmt(0),
    Y = L7s();
  ACx(Y);
  let Q;
  e[14] !== p || e[15] !== f ? (Q = Je => {
    p.writeText(Je).catch(it => {
      f.error("[Root] Failed to copy root error details:", it);
    });
  }, e[14] = p, e[15] = f, e[16] = Q) : Q = e[16];
  const X = Q;
  let ee;
  e[17] !== g ? (ee = () => {
    g.reload();
  }, e[17] = g, e[18] = ee) : ee = e[18];
  const te = ee;
  let ie;
  e[19] !== X || e[20] !== te ? (ie = Je => $g(lhx, {
    componentStack: Je.componentStack,
    error: Je.error,
    onCopyErrorText: X,
    onReloadWindow: te,
    reset: Je.reset
  }), e[19] = X, e[20] = te, e[21] = ie) : ie = e[21];
  const re = ie;
  let se, oe;
  e[22] === Symbol.for("react.memo_cache_sentinel") ? (se = () => {
    l.current && d(l.current);
  }, oe = [], e[22] = se, e[23] = oe) : (se = e[22], oe = e[23]), Lnu(se, oe);
  let le;
  e[24] !== i || e[25] !== r || e[26] !== s ? (le = {
    glassThemeService: i,
    rootWorkspace: r,
    workspaceCollectionService: s
  }, e[24] = i, e[25] = r, e[26] = s, e[27] = le) : le = e[27], hCx(le);
  let ce, ae;
  e[28] === Symbol.for("react.memo_cache_sentinel") ? (ce = () => {
    if (!l.current) return;
    const Je = Grs();
    return Je.classList.add("cursor-solid-portal"), c.current = Je, pV.set(Ut, Je), l.current.appendChild(Je), () => {
      pV.delete(Ut), Je.remove(), c.current = null;
    };
  }, ae = [], e[28] = ce, e[29] = ae) : (ce = e[28], ae = e[29]), Lnu(ce, ae);
  let de, ue;
  e[30] !== o ? (de = () => {
    a.current && a.current.appendChild(o);
  }, ue = [o], e[30] = o, e[31] = de, e[32] = ue) : (de = e[31], ue = e[32]), Lnu(de, ue);
  let pe, me;
  e[33] === Symbol.for("react.memo_cache_sentinel") ? (pe = $g(Fdx, {}), me = $g(ycx, {}), e[33] = pe, e[34] = me) : (pe = e[33], me = e[34]);
  let fe;
  e[35] !== n ? (fe = $g($As.Provider, {
    value: sBb,
    children: $g(_Tl, {
      controller: n
    })
  }), e[35] = n, e[36] = fe) : fe = e[36];
  let be, ge;
  e[37] === Symbol.for("react.memo_cache_sentinel") ? (be = $g(_LI, {}), ge = $g(nzb, {
    vscodeWindowId: Ut.vscodeWindowId
  }), e[37] = be, e[38] = ge) : (be = e[37], ge = e[38]);
  let _e;
  e[39] !== K || e[40] !== j || e[41] !== k || e[42] !== re || e[43] !== W || e[44] !== r || e[45] !== s ? (_e = j ? $g(dxx, {
    alertDialogStackSize: K,
    isPrivateInferenceHardStopActive: k,
    renderRootErrorFallback: re,
    useOpaqueSplashBackground: W,
    workspace: r,
    workspaceCollectionService: s
  }) : $g(Ddx, {}), e[39] = K, e[40] = j, e[41] = k, e[42] = re, e[43] = W, e[44] = r, e[45] = s, e[46] = _e) : _e = e[46];
  let Ee, ye;
  e[47] === Symbol.for("react.memo_cache_sentinel") ? (Ee = $g("div", {
    className: "glass-1s85apg",
    "data-component": "workspaces-container",
    ref: a
  }), ye = $g($ux, {}), e[47] = Ee, e[48] = ye) : (Ee = e[47], ye = e[48]);
  let Te;
  e[49] !== r ? (Te = $g(dux, {
    workspace: r
  }), e[49] = r, e[50] = Te) : Te = e[50];
  let Ce;
  e[51] === Symbol.for("react.memo_cache_sentinel") ? (Ce = $g(HeC, {}), e[51] = Ce) : Ce = e[51];
  let De;
  e[52] === Symbol.for("react.memo_cache_sentinel") ? (De = $g(KIx, {}), e[52] = De) : De = e[52];
  let Re;
  e[53] !== A ? (Re = $g(cto, {
    active: A,
    children: De
  }), e[53] = A, e[54] = Re) : Re = e[54];
  let Me;
  e[55] === Symbol.for("react.memo_cache_sentinel") ? (Me = $g(JIx, {}), e[55] = Me) : Me = e[55];
  let Fe;
  e[56] !== N ? (Fe = $g(cto, {
    active: N,
    children: Me
  }), e[56] = N, e[57] = Fe) : Fe = e[57];
  let we;
  e[58] !== _e || e[59] !== Te || e[60] !== Re || e[61] !== Fe ? (we = $g("div", {
    className: "glass-78zum5 glass-2lwn1j glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9",
    children: eWn(yw, {
      menuSize: "md",
      children: [_e, Ee, ye, Te, Ce, Re, Fe]
    })
  }), e[58] = _e, e[59] = Te, e[60] = Re, e[61] = Fe, e[62] = we) : we = e[62];
  let $e, Le;
  e[63] === Symbol.for("react.memo_cache_sentinel") ? ($e = $g(eVb, {
    targetWindow: Ut
  }), Le = $g(aVb, {
    targetWindow: Ut
  }), e[63] = $e, e[64] = Le) : ($e = e[63], Le = e[64]);
  let qe;
  e[65] !== Y || e[66] !== we ? (qe = $g(Lm_, {
    children: eWn(lxx, {
      isWindowFullScreen: Y,
      portalRootRef: l,
      children: [we, $e, Le]
    })
  }), e[65] = Y, e[66] = we, e[67] = qe) : qe = e[67];
  let Ue;
  e[68] !== fe || e[69] !== qe ? (Ue = $g(tKr, {
    onStackSizeChange: G,
    children: eWn(Gzb, {
      children: [pe, me, $g(Tqb, {
        children: $g(RWl, {
          children: $g(civ, {
            children: $g(mMn, {
              children: $g(Pga, {
                variant: "cursor-mixed",
                children: eWn(Mcx, {
                  children: [fe, be, ge, qe]
                })
              })
            })
          })
        })
      })]
    })
  }), e[68] = fe, e[69] = qe, e[70] = Ue) : Ue = e[70];
  let Pe;
  e[71] !== i || e[72] !== Ue ? (Pe = $g(l8v, {
    service: i,
    children: Ue
  }), e[71] = i, e[72] = Ue, e[73] = Pe) : Pe = e[73];
  let Oe;
  return e[74] !== u || e[75] !== Pe ? (Oe = $g(f7r, {
    policy: xvs,
    children: $g(H1n, {
      startZIndex: 10001,
      children: $g(mF, {
        root: u,
        children: Pe
      })
    })
  }), e[74] = u, e[75] = Pe, e[76] = Oe) : Oe = e[76], Oe;
}
function gxx() {
  return !1;
}
s0(), kEe(), WO(), bvc(), E(), _I(), Lt(), Wm(), ss(), A_(), Hl(), ul(), OM(), gv();