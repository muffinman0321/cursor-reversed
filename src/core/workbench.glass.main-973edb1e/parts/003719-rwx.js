function rwx(t) {
  const e = Pto(537),
    {
      onSelectAgent: n,
      onNewAgent: i,
      onNewAgentInNewWindow: r,
      pendingTarget: s,
      onSetPendingTarget: o,
      onSelectSidebarAction: a,
      selectedAgentId: l,
      activeSidebarAction: c,
      onNewAgentInWorkspace: u,
      onNewAgentInWorkspaceInNewWindow: d,
      onNewProjectAgent: h,
      onCreateProjectFromStagedRow: p,
      sidebarSettings: f,
      onSidebarSettingsChange: g,
      onToggleGlassSettings: _,
      tilesetsController: b,
      width: y,
      isResizing: S,
      navRef: k
    } = t,
    w = JS(),
    T = WM(w, mwx);
  pre();
  const I = Ldt(),
    A = T || I,
    {
      openModal: P,
      openPalette: M
    } = wee(),
    {
      workspaceCollectionService: N,
      workspace: O
    } = ox(),
    U = Qe(ll),
    j = c === "settings",
    $ = ENt(),
    H = _l(lMe),
    W = _l(GZi),
    z = $.available || H,
    K = !W;
  let G;
  e[0] !== z || e[1] !== K ? (G = NU0({
    includeAutomations: z,
    includeNewAgent: K
  }), e[0] = z, e[1] = K, e[2] = G) : G = e[2];
  const Y = G;
  let Q;
  e: {
    if (!j) {
      let Im;
      e[3] === Symbol.for("react.memo_cache_sentinel") ? (Im = {}, e[3] = Im) : Im = e[3], Q = Im;
      break e;
    }
    let bu;
    e[4] === Symbol.for("react.memo_cache_sentinel") ? (bu = {
      "aria-hidden": !0,
      "data-sidebar-group-concealed": "",
      hidden: !0,
      inert: !0,
      style: iwx
    }, e[4] = bu) : bu = e[4], Q = bu;
  }
  const X = Q;
  let ee;
  e[5] !== U ? (ee = () => {
    U.emit({
      type: "closeConfigurationRequested"
    });
  }, e[5] = U, e[6] = ee) : ee = e[6];
  const te = ee,
    ie = cre(),
    re = Qe(Lc),
    se = ATc(),
    oe = PTc(se.state.eligibleSetupRuns);
  let le;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (le = {
    key: Uh.ENV_SETUP_PROMO_SIDEBAR_DISMISSED_AT_MS,
    defaultValue: void 0,
    acceptExternal: !0
  }, e[7] = le) : le = e[7];
  const [ce, ae] = bN(le);
  let de;
  e[8] !== l ? (de = () => l !== void 0 && WMc(l), e[8] = l, e[9] = de) : de = e[9];
  const ue = fKb(w7n, de, pwx);
  let pe;
  e[10] !== l ? (pe = () => l !== void 0 && OH_(l), e[10] = l, e[11] = pe) : pe = e[11];
  const me = fKb(w7n, pe, hwx);
  let fe;
  e[12] !== ie ? (fe = {
    agentRepositoryService: ie
  }, e[12] = ie, e[13] = fe) : fe = e[13];
  const be = _0C(fe),
    ge = be !== "pending",
    _e = Ucc(_Rl),
    Ee = Ucc(rog),
    ye = Qe(fC),
    Te = Qe(ts),
    Ce = Qe(z1e),
    De = Qe($C),
    Re = Qe(r9),
    Me = Qe(tg),
    Fe = Qe(LP),
    we = Qe(Zr),
    $e = Qe(Y_),
    Le = Qe(eb),
    qe = Qe(Fv);
  Qe(Fy), Qe(jC);
  const Ue = Qe(S7),
    Pe = Qe(a_),
    Oe = Qe(el),
    Je = Qe(Gx),
    it = Qe(BC),
    rt = Ngx(V0x, Y0x),
    Ke = Op(K0x),
    nt = Op(h$l),
    ze = _l("glass.enable_open_agent_in_window");
  let ct, ht;
  e[14] !== Te || e[15] !== Je ? (ht = () => {
    Pgx(Je, Te);
  }, ct = [Te, Je], e[14] = Te, e[15] = Je, e[16] = ct, e[17] = ht) : (ct = e[16], ht = e[17]), Mto(ht, ct);
  const xe = jo(f);
  let lt;
  e[18] !== g || e[19] !== xe ? (lt = bu => {
    const Im = xe.current,
      Sv = typeof bu == "function" ? bu(Im) : bu;
    Sv !== Im && g(Sv);
  }, e[18] = g, e[19] = xe, e[20] = lt) : lt = e[20];
  const He = lt,
    [Ne, tt] = mKb(dwx),
    [ot, gt] = mKb(void 0),
    pt = pKb(void 0),
    mt = jo(b?.tilesetIdForAgent),
    bt = Asu(),
    It = _l("glass_sidebar_source_metadata"),
    Et = _l("glass_sidebar_archive_toggle"),
    Tt = _l("cloud_team_projects");
  let Gt;
  e[21] !== f.groupBy ? (Gt = Btn(f.groupBy), e[21] = f.groupBy, e[22] = Gt) : Gt = e[22];
  const jt = Gt,
    Ft = zu(Fe.sidebarProjects),
    Wt = zu(Fe.removedProjects);
  let nn;
  e[23] !== ie ? (nn = {
    agentRepositoryService: ie
  }, e[23] = ie, e[24] = nn) : nn = e[24];
  const tn = afc(nn),
    gn = Jeo(tn),
    Tn = _pC(tn),
    In = aK(),
    en = !j && !In,
    wn = Phc(),
    fn = yb(POi, wn) && wn,
    xn = _l("glass_project_hide_new_agent"),
    di = b?.tiledDraftIds,
    Vn = HWi(),
    Ti = A7l();
  let hi;
  e[25] !== di ? (hi = di ? {
    draftIdsInAnyTileset: di
  } : void 0, e[25] = di, e[26] = hi) : hi = e[26];
  const Ai = hi,
    Ci = jt === "workspace" || jt === "repository",
    un = yb("glass_sidebar_unified_group_headers", Ci),
    Ln = Vrx(Ci);
  let Jn;
  e[27] !== tn || e[28] !== Tn || e[29] !== Ci || e[30] !== Me ? (Jn = {
    enabled: Ci,
    headers: tn,
    workspaceMetadataService: Me,
    fieldsTick: Tn
  }, e[27] = tn, e[28] = Tn, e[29] = Ci, e[30] = Me, e[31] = Jn) : Jn = e[31];
  const Pi = gkx(Jn);
  let Mi;
  e[32] !== Et || e[33] !== wn || e[34] !== fn || e[35] !== gn || e[36] !== Tt ? (Mi = {
    archiveToggleEnabled: Et,
    projectAgentsEnabled: wn,
    projectPinningEnabled: fn,
    projectAgentsSectionLabel: "Projects",
    sourceFilterAvailability: gn,
    hideTeammateProjectSessions: Tt
  }, e[32] = Et, e[33] = wn, e[34] = fn, e[35] = gn, e[36] = Tt, e[37] = Mi) : Mi = e[37];
  const $n = Mi;
  let Nn;
  e[38] !== Ti || e[39] !== tn || e[40] !== Tn || e[41] !== l ? (Nn = {
    headers: tn,
    selectedAgentId: l,
    agentPrPeeker: Ti,
    fieldsTick: Tn
  }, e[38] = Ti, e[39] = tn, e[40] = Tn, e[41] = l, e[42] = Nn) : Nn = e[42];
  const {
      heldNeedsAttentionAgentId: Gn,
      holdUnreadPlacementOnOpen: Ei
    } = U0x(Nn),
    Pn = KFg()?.agentId;
  let An;
  e: {
    if (Pn === void 0) {
      An = void 0;
      break e;
    }
    let bu;
    e[43] !== ie || e[44] !== Pn ? (bu = ie.getAgentHeader(Pn)?.subagentParentId, e[43] = ie, e[44] = Pn, e[45] = bu) : bu = e[45];
    const Im = bu;
    let Sv;
    e[46] !== Im || e[47] !== Pn ? (Sv = new Set(Im === void 0 ? [Pn] : [Pn, Im]), e[46] = Im, e[47] = Pn, e[48] = Sv) : Sv = e[48], An = Sv;
  }
  const zn = An;
  let kn;
  e[49] !== l ? (kn = l === void 0 ? [] : [l], e[49] = l, e[50] = kn) : kn = e[50];
  let Di;
  e[51] !== zn ? (Di = zn ?? [], e[51] = zn, e[52] = Di) : Di = e[52];
  let on;
  e[53] !== kn || e[54] !== Di ? (on = new Set([...kn, ...Di]), e[53] = kn, e[54] = Di, e[55] = on) : on = e[55];
  const Xt = on;
  let vn;
  e[56] !== Gn || e[57] !== Ne || e[58] !== Xt || e[59] !== Vn.set ? (vn = {
    hiddenAgentIds: Ne,
    pinnedAgentIds: Vn.set,
    keepVisibleAgentIds: Xt,
    heldNeedsAttentionAgentId: Gn
  }, e[56] = Gn, e[57] = Ne, e[58] = Xt, e[59] = Vn.set, e[60] = vn) : vn = e[60];
  const Hn = vn;
  let Rn;
  e[61] !== Ti || e[62] !== Ai || e[63] !== bt || e[64] !== tn || e[65] !== Ln || e[66] !== Pi.byRepoKey || e[67] !== Pi.catalogPairs || e[68] !== $n || e[69] !== Hn || e[70] !== Wt || e[71] !== Ft || e[72] !== f || e[73] !== Me ? (Rn = {
    headers: tn,
    sidebarProjects: Ft,
    removedProjects: Wt,
    settings: f,
    policy: $n,
    transientState: Hn,
    draftPolicy: bt,
    draftMembership: Ai,
    workspaceMetadataService: Me,
    locationGroupingInfo: Ln,
    mirrorSourceForgeByRepoKey: Pi.byRepoKey,
    catalogMirrorPairs: Pi.catalogPairs,
    agentPrPeeker: Ti
  }, e[61] = Ti, e[62] = Ai, e[63] = bt, e[64] = tn, e[65] = Ln, e[66] = Pi.byRepoKey, e[67] = Pi.catalogPairs, e[68] = $n, e[69] = Hn, e[70] = Wt, e[71] = Ft, e[72] = f, e[73] = Me, e[74] = Rn) : Rn = e[74];
  const Bn = u0x(Rn, Tn),
    {
      isWorkspaceSectionReorderEnabled: Hi,
      hasActiveSidebarFilter: vi,
      projectAgentHeaders: nr,
      sections: $i,
      filteredProjectAgentSections: mi,
      displayProjectAgentsSection: _r,
      filteredGroupedContent: rs,
      pinnedAgentHeaders: As,
      visibleUnpinnedSections: Wr,
      orderedUnpinnedGroupedContent: Ji,
      sectionOrder: gs
    } = Bn,
    zs = l6s(),
    Jr = zs && p !== void 0 ? p : void 0;
  let mo;
  e[75] !== we || e[76] !== Jr ? (mo = {
    onSelectRow: Jr,
    analyticsService: we
  }, e[75] = we, e[76] = Jr, e[77] = mo) : mo = e[77];
  const ml = Jbx(mo);
  let Pa;
  e[78] !== ie || e[79] !== re || e[80] !== Oe || e[81] !== n ? (Pa = {
    agentRepositoryService: ie,
    logService: re,
    notificationService: Oe,
    onSelectAgent: n
  }, e[78] = ie, e[79] = re, e[80] = Oe, e[81] = n, e[82] = Pa) : Pa = e[82];
  const Or = Ybx(Pa);
  let go;
  e[83] !== Or || e[84] !== ml ? (go = Or === void 0 && ml === void 0 ? void 0 : dLt(iXb, {
    children: [Or, ml]
  }), e[83] = Or, e[84] = ml, e[85] = go) : go = e[85];
  const $s = go,
    ha = $s !== void 0,
    Jo = zs ? h : void 0;
  let Ol;
  e[86] !== wn || e[87] !== nr || e[88] !== ha || e[89] !== Jo ? (Ol = {
    glassProjectsEnabled: wn,
    projectAgentHeaders: nr,
    hasTrailingProjectRows: ha,
    onNewProjectAgent: Jo
  }, e[86] = wn, e[87] = nr, e[88] = ha, e[89] = Jo, e[90] = Ol) : Ol = e[90];
  const {
    projectAgentSectionActions: Zs,
    projectAgentEmptyState: io
  } = $kx(Ol);
  let Yo;
  e[91] !== Zs ? (Yo = Zs ? {
    actions: Zs
  } : void 0, e[91] = Zs, e[92] = Yo) : Yo = e[92];
  const nc = Yo,
    {
      handlePinAgent: wo,
      handleUnpinAgent: bl
    } = kY_(Vn),
    hl = FU0({
      activeSidebarAction: c,
      selectedAgentId: l
    });
  let Fi;
  e[93] !== P ? (Fi = bu => {
    P("edit-workspace", {
      workspace: bu
    });
  }, e[93] = P, e[94] = Fi) : Fi = e[94];
  const Kn = Fi;
  let dr;
  e[95] !== jt || e[96] !== Fe || e[97] !== He || e[98] !== Hi ? (dr = bu => {
    const Im = bu.removalSource ?? bu,
      Sv = mWg(Im);
    if (Sv === void 0) {
      const EN = gsx(Im, jt);
      if (!EN) return;
      Fe.removeProject(EN);
    }
    He(EN => {
      let xH = EN;
      if (Sv !== void 0 && (xH = yPC(xH, Sv)), Hi) {
        const X2 = Sv !== void 0 ? [bu.id, Sv] : [bu.id];
        xH = bPC(xH, jt, X2);
      }
      return xH;
    });
  }, e[95] = jt, e[96] = Fe, e[97] = He, e[98] = Hi, e[99] = dr) : dr = e[99];
  const Gr = dr;
  let es;
  if (e[100] !== rs || e[101] !== mi) {
    es = new Map();
    for (const bu of rs) for (const Im of bu.headers) es.set(Im.id, bu.id);
    for (const bu of mi) for (const Im of bu.headers) es.set(Im.id, Hsu);
    e[100] = rs, e[101] = mi, e[102] = es;
  } else es = e[102];
  const Si = es;
  let Bs;
  e[103] !== jt || e[104] !== f.subtitle || e[105] !== It ? (Bs = bYb({
    effectiveGroupBy: jt,
    subtitle: f.subtitle,
    sourceMetadataEnabled: It
  }), e[103] = jt, e[104] = f.subtitle, e[105] = It, e[106] = Bs) : Bs = e[106];
  const Cr = Bs;
  let Hr;
  e[107] !== jt || e[108] !== f.subtitle || e[109] !== It ? (Hr = bYb({
    effectiveGroupBy: jt,
    subtitle: f.subtitle,
    sourceMetadataEnabled: It,
    isPinnedSection: !0
  }), e[107] = jt, e[108] = f.subtitle, e[109] = It, e[110] = Hr) : Hr = e[110];
  const Us = Hr,
    _o = VSx(Wr, vi),
    Li = ge && Pi.isSettled;
  let cr;
  e[111] !== jt || e[112] !== He || e[113] !== Hi || e[114] !== gs || e[115] !== xe || e[116] !== Li ? (cr = {
    effectiveGroupBy: jt,
    sectionOrder: gs,
    isWorkspaceSectionReorderEnabled: Hi,
    canPersistSectionOrder: Li,
    sidebarSettingsRef: xe,
    onSettingsChange: He
  }, e[111] = jt, e[112] = He, e[113] = Hi, e[114] = gs, e[115] = xe, e[116] = Li, e[117] = cr) : cr = e[117];
  const {
    orderedSectionIds: ar,
    reorderVisibleGroups: Ki,
    setGroupOrderMode: _s
  } = T0x(cr);
  let Hs;
  e[118] !== ot || e[119] !== Ji || e[120] !== As || e[121] !== b ? (Hs = {
    pinnedAgentHeaders: As,
    orderedUnpinnedGroupedContent: Ji,
    tilesetsController: b,
    hoveredSidebarAgentId: ot
  }, e[118] = ot, e[119] = Ji, e[120] = As, e[121] = b, e[122] = Hs) : Hs = e[122];
  const {
      getTilesetOtherAgentsCount: Is,
      isTilesetLinkedHoverAgent: Ls,
      displayPinnedAgentHeaders: xa,
      displayPinnedAgentIdSet: pa,
      renderedPinnedAgentIds: yl,
      displayOrderedUnpinnedGroupedContent: fr
    } = M0x(Hs),
    Qa = tsx();
  let mc;
  e[123] !== fr || e[124] !== jt || e[125] !== Qa ? (mc = zGb(fr, Qa, jt), e[123] = fr, e[124] = jt, e[125] = Qa, e[126] = mc) : mc = e[126];
  const Fc = mc,
    ac = xa.length > 0;
  let Bu;
  e[127] !== fr || e[128] !== jt || e[129] !== _o || e[130] !== He || e[131] !== ge || e[132] !== f ? (Bu = {
    effectiveGroupBy: jt,
    sidebarSettings: f,
    onSettingsChange: He,
    filterEmptyCollapse: _o,
    isLocalAgentScanComplete: ge,
    displayOrderedUnpinnedGroupedContent: fr
  }, e[127] = fr, e[128] = jt, e[129] = _o, e[130] = He, e[131] = ge, e[132] = f, e[133] = Bu) : Bu = e[133];
  const {
    sectionCollapsedState: Qd,
    persistedCollapsedSectionIdSet: dd,
    isPinnedCollapsed: wd,
    resolveSectionCollapsed: Zd,
    onSectionCollapsedChange: $h
  } = b0x(Bu);
  let eo;
  e[134] !== xa ? (eo = [...xa], e[134] = xa, e[135] = eo) : eo = e[135];
  let Vl;
  e[136] === Symbol.for("react.memo_cache_sentinel") ? (Vl = [], e[136] = Vl) : Vl = e[136];
  let Ms;
  e[137] !== eo ? (Ms = {
    id: QZi,
    displayName: "Pinned",
    isOpen: !1,
    kind: "synthetic",
    headers: eo,
    projects: Vl
  }, e[137] = eo, e[138] = Ms) : Ms = e[138];
  const da = Ms,
    fl = wn && _r.headers.length > 0;
  let ya;
  e[139] !== fr || e[140] !== _r || e[141] !== ac || e[142] !== fl || e[143] !== da || e[144] !== fn ? (ya = Wsu({
    pinned: ac ? [da] : [],
    projects: fl ? [_r] : [],
    unpinned: fr
  }, fn), e[139] = fr, e[140] = _r, e[141] = ac, e[142] = fl, e[143] = da, e[144] = fn, e[145] = ya) : ya = e[145];
  const yc = ya;
  let jd;
  e[146] !== yc ? (jd = yc.flatMap(cwx), e[146] = yc, e[147] = jd) : jd = e[147];
  const Tm = jd;
  let Jd, Hd;
  e[148] !== _e || e[149] !== Ee || e[150] !== Tm ? (Jd = () => {
    const bu = pt.current;
    bu && (Tm.includes(bu) || (pt.current = void 0, _e.reset(), Ee.set(!1)));
  }, Hd = [_e, Ee, Tm], e[148] = _e, e[149] = Ee, e[150] = Tm, e[151] = Jd, e[152] = Hd) : (Jd = e[151], Hd = e[152]), Mto(Jd, Hd);
  let fm;
  e[153] !== k ? (fm = () => {
    const bu = k.current;
    bu && q0x(bu);
  }, e[153] = k, e[154] = fm) : fm = e[154];
  let xf;
  e[155] !== k || e[156] !== Tm ? (xf = [k, Tm], e[155] = k, e[156] = Tm, e[157] = xf) : xf = e[157], You(fm, xf);
  const C_ = Qe($Wi);
  let bo, cp;
  e[158] !== C_ || e[159] !== Tm ? (bo = () => {
    C_.setVisibleAgentIds(Tm);
  }, cp = [C_, Tm], e[158] = C_, e[159] = Tm, e[160] = bo, e[161] = cp) : (bo = e[160], cp = e[161]), Mto(bo, cp);
  let Ag;
  e[162] !== f.filter.show ? (Ag = f.filter.show.includes("archived"), e[162] = f.filter.show, e[163] = Ag) : Ag = e[163];
  const jv = Ag;
  let _g, Zg;
  e[164] !== it || e[165] !== jv ? (_g = () => {
    it.setShowArchivedCloudAgents(jv);
  }, Zg = [it, jv], e[164] = it, e[165] = jv, e[166] = _g, e[167] = Zg) : (_g = e[166], Zg = e[167]), Mto(_g, Zg);
  const ga = _l("shared_chats"),
    th = QFe() && ga;
  let Hh;
  e[168] !== ie || e[169] !== we || e[170] !== jt || e[171] !== Ue || e[172] !== Pe || e[173] !== Ce || e[174] !== vi || e[175] !== Ei || e[176] !== De || e[177] !== jv || e[178] !== en || e[179] !== Oe || e[180] !== i || e[181] !== r || e[182] !== d || e[183] !== u || e[184] !== n || e[185] !== ze || e[186] !== Re || e[187] !== Vn.removeArchivedPinnedAgentIds || e[188] !== N ? (Hh = {
    onSelectAgent: n,
    onNewAgent: i,
    onNewAgentInNewWindowProp: r,
    groupBy: jt,
    hasActiveSidebarFilter: vi,
    onNewAgentInWorkspaceProp: u,
    onNewAgentInWorkspaceInNewWindowProp: d,
    workspaceCollectionService: N,
    agentRepositoryService: ie,
    setHiddenAgentIds: tt,
    removeArchivedPinnedAgentIds: Vn.removeArchivedPinnedAgentIds,
    showingArchivedAgents: jv,
    archivedOnlyFilter: jv,
    itemMoveAnimationActive: en,
    hostService: De,
    pathService: Re,
    analyticsService: we,
    fileDialogService: Ue,
    fileService: Pe,
    notificationService: Oe,
    glassChatPopoutService: Ce,
    openAgentInWindowEnabled: ze,
    holdUnreadPlacementOnOpen: Ei
  }, e[168] = ie, e[169] = we, e[170] = jt, e[171] = Ue, e[172] = Pe, e[173] = Ce, e[174] = vi, e[175] = Ei, e[176] = De, e[177] = jv, e[178] = en, e[179] = Oe, e[180] = i, e[181] = r, e[182] = d, e[183] = u, e[184] = n, e[185] = ze, e[186] = Re, e[187] = Vn.removeArchivedPinnedAgentIds, e[188] = N, e[189] = Hh) : Hh = e[189];
  const {
      handleNewAgentClick: lb,
      handleNewAgentInNewWindow: s1,
      handleSelectAgent: yv,
      handleSelectProjectSubagent: $v,
      handleCloseProjectSubagent: qy,
      handleOpenAgentInNewWindow: V1,
      getMigrationTargetsForAgent: fy,
      handleOpenWorkspaceInNewWindow: pS,
      handleNewAgentInWorkspace: o1,
      handleNewAgentInWorkspaceInNewWindow: Af,
      handleArchiveAgent: Cb,
      handleArchiveAgents: C1,
      handleUnarchiveAgent: m_,
      handleDuplicateAgent: Qm,
      handleNewProjectThread: Qf,
      handleCopyAgentMessages: bf,
      handleCopyAgentBranch: pg,
      handleCopyAgentPullRequestLink: rf,
      handleCopyAgentWebLink: Ed,
      handleCopyAgentDeeplink: zm,
      handleCopyAgentId: Rg,
      handleShareAgent: Tb,
      handleExportAgent: B_,
      handleMigrateAgent: f_,
      handleRenameAgent: $c,
      handleMarkAgentRead: tm,
      handleMarkAgentUnread: Ld,
      handleMarkAllAgentsRead: Df,
      beginSidebarAgentOpen: gm
    } = l0x(Hh),
    Nf = jo(b);
  let a1;
  e[190] !== yv ? (a1 = (bu, Im, Sv) => {
    yv(bu, {
      ...(Im !== void 0 ? {
        inputTimeStampMs: Im.timeStamp
      } : {}),
      ...(Sv !== void 0 ? {
        selectIntent: Sv
      } : {})
    });
  }, e[190] = yv, e[191] = a1) : a1 = e[191];
  const Er = a1;
  let Go;
  e[192] !== oe ? (Go = DrT(oe)?.bcId, e[192] = oe, e[193] = Go) : Go = e[193];
  const Wi = Go;
  let Dn;
  e[194] !== ie || e[195] !== Er || e[196] !== re || e[197] !== Wi ? (Dn = () => {
    Wi !== void 0 && gin({
      agentRepositoryService: ie,
      agentId: Wi,
      logService: re,
      logTag: "environment-setup-promo"
    }).then(bu => {
      bu !== void 0 && Er(bu);
    });
  }, e[194] = ie, e[195] = Er, e[196] = re, e[197] = Wi, e[198] = Dn) : Dn = e[198];
  const Oi = Dn;
  let or;
  e[199] !== ae ? (or = () => {
    ae(Date.now());
  }, e[199] = ae, e[200] = or) : or = e[200];
  const ns = or;
  let Ea;
  e[201] !== $v || e[202] !== Nf ? (Ea = (bu, Im, Sv) => {
    $v(bu, Im, Sv).then(EN => {
      EN && Nf.current?.navigateToAgent(bu);
    });
  }, e[201] = $v, e[202] = Nf, e[203] = Ea) : Ea = e[203];
  const xo = Ea,
    va = Qe(vee),
    {
      enabled: Ml,
      canMove: sd,
      move: hh
    } = OBb();
  let Qp;
  e[204] !== ie || e[205] !== we || e[206] !== xo || e[207] !== re || e[208] !== hh || e[209] !== Vn.list || e[210] !== Vn.unpinAgent || e[211] !== va ? (Qp = (bu, Im, Sv) => {
    (async () => {
      try {
        let EN = Im;
        const xH = await BBb({
          agentId: bu,
          projectAgentId: Im,
          source: Sv,
          getAgentHeader: X2 => ie.getAgentHeader(X2),
          reparentAgentIntoProject: (X2, Gfe) => ie.reparentAgentIntoProject(X2, Gfe),
          moveLocalAgentIntoCloudProject: hh,
          promoteAgent: (X2, Gfe) => {
            EN = Gfe, va.open({
              parentAgentId: Gfe,
              subagentId: X2
            });
          },
          isAgentPinned: X2 => Vn.list.includes(X2),
          unpinAgent: Vn.unpinAgent,
          trackAgentAdded: X2 => {
            we.trackEvent("glass.projects.agent_added", X2);
          }
        });
        xo(EN, xH, !1);
      } catch (EN) {
        const xH = EN;
        Ra(xH) || re.error("[GlassSidebar] Failed to reparent agent into Project:", xH);
      }
    })();
  }, e[204] = ie, e[205] = we, e[206] = xo, e[207] = re, e[208] = hh, e[209] = Vn.list, e[210] = Vn.unpinAgent, e[211] = va, e[212] = Qp) : Qp = e[212];
  const $f = Qp,
    $b = jo(nr),
    Sl = jo(sd);
  let sl;
  e[213] !== Sl || e[214] !== $b ? (sl = bu => $b.current.filter(Im => !Im.isArchived.value && Knu({
    agentId: bu.id,
    projectAgentId: Im.id,
    agent: bu,
    project: Im,
    canMoveLocalAgentIntoCloudProject: () => Sl.current(bu)
  }) === "ok").map(lwx), e[213] = Sl, e[214] = $b, e[215] = sl) : sl = e[215];
  const yf = sl,
    sf = jo($f);
  let Rf;
  e[216] !== sf ? (Rf = (bu, Im) => sf.current(bu.id, Im, "context_menu"), e[216] = sf, e[217] = Rf) : Rf = e[217];
  const l1 = Rf;
  let Gk;
  e[218] !== ie || e[219] !== gm || e[220] !== Er || e[221] !== re || e[222] !== Nf ? (Gk = bu => {
    const Im = Nf.current;
    if (!Im) {
      Er(bu);
      return;
    }
    gm(bu), vin({
      header: bu,
      agentRepositoryService: ie,
      logService: re
    }), Im.dropAgentOnSelectedAgent(bu.id, "left", {
      entrypoint: "sidebar_alt_click",
      anchor: "focused"
    });
  }, e[218] = ie, e[219] = gm, e[220] = Er, e[221] = re, e[222] = Nf, e[223] = Gk) : Gk = e[223];
  const wI = Gk;
  let Eb;
  e: {
    if (jt !== "workspace") {
      let Im;
      e[224] === Symbol.for("react.memo_cache_sentinel") ? (Im = new Map(), e[224] = Im) : Im = e[224], Eb = Im;
      break e;
    }
    let bu;
    e[225] !== fr || e[226] !== tn || e[227] !== Ln.taskScopedWorktreeParentByPath || e[228] !== Re || e[229] !== Me ? (bu = YYb(fr, tn, Re, Me, Ln.taskScopedWorktreeParentByPath), e[225] = fr, e[226] = tn, e[227] = Ln.taskScopedWorktreeParentByPath, e[228] = Re, e[229] = Me, e[230] = bu) : bu = e[230], Eb = bu;
  }
  const Gw = Eb;
  let GC;
  e[231] !== Gw ? (GC = bu => Gw.get(bu.id) ?? X0x, e[231] = Gw, e[232] = GC) : GC = e[232];
  const TT = GC,
    p0 = DOi();
  let CI;
  e[233] !== Le ? (CI = bu => {
    Le.open(bu, {
      openExternal: !0
    });
  }, e[233] = Le, e[234] = CI) : CI = e[234];
  const fx = CI;
  let m0;
  e[235] !== qe || e[236] !== fx ? (m0 = bu => {
    bu.source === "cloud" && fx(OEt(bu.id, qe.getWebsiteUrl()));
  }, e[235] = qe, e[236] = fx, e[237] = m0) : m0 = e[237];
  const TI = m0;
  let sE;
  e[238] !== ie ? (sE = bu => ie.createAgentPrewarmHandle(bu), e[238] = ie, e[239] = sE) : sE = e[239];
  const EI = sE,
    {
      highlightedAgentId: qR,
      expandedSectionId: iA,
      expandedSectionVisibleCount: nm,
      highlightedShowMoreSectionId: f0,
      isSwitching: zR
    } = vSx(yc, l, Er, Fc);
  let NL;
  if (e[240] !== fr || e[241] !== _r.headers || e[242] !== iA || e[243] !== nm || e[244] !== Fc || e[245] !== yl) {
    const bu = [...yl, ..._r.headers.map(awx)];
    for (const Im of fr) {
      const Sv = Fc.get(Im.id) ?? cOi,
        EN = iA === Im.id ? nm ?? Sv : Sv;
      bu.push(...Im.headers.slice(0, Math.min(Im.headers.length, EN)).map(owx));
    }
    NL = new Set(bu), e[240] = fr, e[241] = _r.headers, e[242] = iA, e[243] = nm, e[244] = Fc, e[245] = yl, e[246] = NL;
  } else NL = e[246];
  const II = NL,
    yo = f0 !== void 0 ? void 0 : O$g({
      activeSidebarActionId: j ? void 0 : hl,
      highlightedAgentId: qR,
      selectedAgentId: l
    }),
    fc = BU0({
      activeSidebarActionId: j ? void 0 : hl,
      selectedAgentId: l
    });
  let nh;
  e[247] !== ie || e[248] !== II ? (nh = bu => UU0({
    rawAgentId: bu,
    visibleAgentIds: II,
    parentAgentId: bu === void 0 ? void 0 : ie.getAgentHeader(bu)?.subagentParentId
  }), e[247] = ie, e[248] = II, e[249] = nh) : nh = e[249];
  const Em = nh;
  let Vf;
  e[250] !== yo || e[251] !== Em ? (Vf = Em(yo), e[250] = yo, e[251] = Em, e[252] = Vf) : Vf = e[252];
  const Qv = Vf;
  let c1;
  e[253] !== fc || e[254] !== Em ? (c1 = Em(fc), e[253] = fc, e[254] = Em, e[255] = c1) : c1 = e[255];
  const U_ = c1,
    rA = th ? Tb : void 0,
    oE = p0 ? B_ : void 0;
  let g0;
  e[256] !== pg || e[257] !== zm || e[258] !== Rg || e[259] !== bf || e[260] !== rf || e[261] !== Ed || e[262] !== tm || e[263] !== Ld || e[264] !== $c || e[265] !== rA || e[266] !== oE ? (g0 = {
    onRename: $c,
    onMarkRead: tm,
    onMarkUnread: Ld,
    onCopyMessages: bf,
    onCopyBranch: pg,
    onCopyPullRequestLink: rf,
    onCopyWebLink: Ed,
    onCopyDeeplink: zm,
    onCopyAgentId: Rg,
    onShareChat: rA,
    onExportChat: oE
  }, e[256] = pg, e[257] = zm, e[258] = Rg, e[259] = bf, e[260] = rf, e[261] = Ed, e[262] = tm, e[263] = Ld, e[264] = $c, e[265] = rA, e[266] = oE, e[267] = g0) : g0 = e[267];
  const f6 = g0,
    LL = wn && be === "complete";
  let g3;
  e[268] !== Qv || e[269] !== qy || e[270] !== xo || e[271] !== tn || e[272] !== nr || e[273] !== f6 || e[274] !== Tn || e[275] !== LL ? (g3 = {
    agentFieldsTick: Tn,
    allAgentHeaders: tn,
    projectAgentHeaders: nr,
    activeAgentId: Qv,
    canReconcileDisclosureState: LL,
    onCloseProjectSubagent: qy,
    onSelectProjectSubagent: xo,
    projectSubagentRowHandlers: f6
  }, e[268] = Qv, e[269] = qy, e[270] = xo, e[271] = tn, e[272] = nr, e[273] = f6, e[274] = Tn, e[275] = LL, e[276] = g3) : g3 = e[276];
  const V2 = Wkx(g3);
  b?.tilesetPeersOfAgent;
  let XM;
  if (e[277] !== Qv || e[278] !== b?.tilesetPeersOfAgent) {
    e: {
      const bu = new Set(),
        Im = b?.tilesetPeersOfAgent;
      if (Qv === void 0 || !Im) {
        XM = bu;
        break e;
      }
      for (const Sv of Im(Qv)) Sv !== Qv && bu.add(Sv);
      XM = bu;
    }
    e[277] = Qv, e[278] = b?.tilesetPeersOfAgent, e[279] = XM;
  } else XM = e[279];
  const F5 = XM;
  let OL;
  e[280] !== F5 ? (OL = bu => F5.has(bu), e[280] = F5, e[281] = OL) : OL = e[281];
  const gx = OL,
    FL = f0 !== void 0 && zR;
  let QF, v3;
  e[282] !== FL || e[283] !== ye ? (QF = () => (ye.setContext(Mxt.key, FL), () => ye.deleteContext(Mxt.key)), v3 = [FL, ye], e[282] = FL, e[283] = ye, e[284] = QF, e[285] = v3) : (QF = e[284], v3 = e[285]), You(QF, v3);
  let ET;
  e[286] !== _e || e[287] !== Ee || e[288] !== mt ? (ET = bu => {
    pt.current !== bu.id && (gt(z0x(bu.id, mt.current)), pt.current = bu.id, _e.set(bu.id), Ee.set(!0));
  }, e[286] = _e, e[287] = Ee, e[288] = mt, e[289] = ET) : ET = e[289];
  const _3 = ET;
  let ZF;
  e[290] !== _e || e[291] !== Ee ? (ZF = bu => {
    pt.current === bu.id && (gt(void 0), pt.current = void 0, _e.reset(), Ee.set(!1));
  }, e[290] = _e, e[291] = Ee, e[292] = ZF) : ZF = e[292];
  const BL = ZF;
  let k9;
  e[293] !== j || e[294] !== M || e[295] !== $e ? (k9 = () => {
    if (j) {
      $e.requestFocusSettingsSearch();
      return;
    }
    M();
  }, e[293] = j, e[294] = M, e[295] = $e, e[296] = k9) : k9 = e[296];
  const B5 = k9;
  let Oq;
  e[297] !== j || e[298] !== Y ? (Oq = j ? G$g : Y.filter(swx), e[297] = j, e[298] = Y, e[299] = Oq) : Oq = e[299];
  const w9 = Oq;
  let PK;
  e[300] !== we || e[301] !== B5 ? (PK = () => {
    we.trackEvent("glass.sidebar.action_selected", {
      actionId: "search"
    }), B5();
  }, e[300] = we, e[301] = B5, e[302] = PK) : PK = e[302];
  const g6 = PK;
  let K2;
  e[303] !== we || e[304] !== j || e[305] !== _ ? (K2 = () => {
    j || we.trackEvent("glass.sidebar.action_selected", {
      actionId: "settings"
    }), _();
  }, e[303] = we, e[304] = j, e[305] = _, e[306] = K2) : K2 = e[306];
  const W7 = K2;
  let U5;
  e[307] !== we || e[308] !== a ? (U5 = (bu, Im) => {
    we.trackEvent("glass.sidebar.action_selected", {
      actionId: bu
    }), a?.(bu, Im);
  }, e[307] = we, e[308] = a, e[309] = U5) : U5 = e[309];
  const Fq = U5,
    UL = ze && r !== void 0,
    b3 = ze && d !== void 0;
  let v6;
  e[310] !== we || e[311] !== te || e[312] !== lb || e[313] !== s1 || e[314] !== B5 || e[315] !== UL || e[316] !== n || e[317] !== a ? (v6 = bu => {
    const Im = bu.currentTarget.dataset.actionId;
    if (Im === void 0 || !LU0(Im)) return;
    if (we.trackEvent("glass.sidebar.action_selected", {
      actionId: Im
    }), Im === "new-agent" && UL && pau(bu)) {
      bu.preventDefault(), bu.stopPropagation(), s1();
      return;
    }
    if (Im === "back") {
      te();
      return;
    }
    if (Im === "search") {
      B5();
      return;
    }
    if (a) {
      const {
        editorPanelType: EN
      } = oZt(Im);
      a(Im, EN);
      return;
    }
    if (oZt(Im).showsAgentSelector) {
      lb();
      return;
    }
    n(void 0);
  }, e[310] = we, e[311] = te, e[312] = lb, e[313] = s1, e[314] = B5, e[315] = UL, e[316] = n, e[317] = a, e[318] = v6) : v6 = e[318];
  const j5 = v6,
    G7 = !ge,
    JF = ge && _r.headers.length === 0 && fr.length === 0 && xa.length === 0;
  let y3;
  e[319] !== jt || e[320] !== un ? (y3 = W0x(jt, un), e[319] = jt, e[320] = un, e[321] = y3) : y3 = e[321];
  const qa = y3,
    Lf = YGi();
  let xI;
  e[322] !== Df || e[323] !== He || e[324] !== JF || e[325] !== j || e[326] !== o || e[327] !== s || e[328] !== $i || e[329] !== _s || e[330] !== f || e[331] !== O ? (xI = {
    hasNoContent: JF,
    isSettingsSidebar: j,
    onMarkAllAgentsRead: Df,
    onSetPendingTarget: o,
    onSettingsChange: He,
    onGroupOrderModeChange: _s,
    pendingTarget: s,
    sections: $i,
    settings: f,
    workspace: O
  }, e[322] = Df, e[323] = He, e[324] = JF, e[325] = j, e[326] = o, e[327] = s, e[328] = $i, e[329] = _s, e[330] = f, e[331] = O, e[332] = xI) : xI = e[332];
  const {
    collectionActions: qw,
    customizeMenu: QM
  } = HSx(xI);
  let MK;
  e[333] !== jt || e[334] !== JF || e[335] !== o || e[336] !== X ? (MK = o && jt === "workspace" && JF ? h3("div", {
    ...X,
    ...Ma(_9.contentEndAction),
    children: h3(Jt, {
      color: "tertiary",
      rootStyle: _9.emptyWorkspacesHeader,
      size: "sm",
      weight: "medium",
      children: "No recent workspaces"
    })
  }) : null, e[333] = jt, e[334] = JF, e[335] = o, e[336] = X, e[337] = MK) : MK = e[337];
  const Tue = MK;
  let DK;
  e[338] !== xn ? (DK = bu => Peo({
    isProjectAgent: jf(bu),
    parentAgentReference: {
      header: bu
    },
    newAgentHidden: xn
  }), e[338] = xn, e[339] = DK) : DK = e[339];
  let Bq;
  e[340] !== Qf ? (Bq = bu => {
    Qf(bu);
  }, e[340] = Qf, e[341] = Bq) : Bq = e[341];
  const TQ = th ? Tb : void 0,
    S3 = p0 ? B_ : void 0,
    rSe = ze ? V1 : void 0;
  let $fe;
  e[342] !== EI || e[343] !== yf || e[344] !== fy || e[345] !== l1 || e[346] !== BL || e[347] !== _3 || e[348] !== Cb || e[349] !== pg || e[350] !== zm || e[351] !== Rg || e[352] !== bf || e[353] !== rf || e[354] !== Ed || e[355] !== Qm || e[356] !== tm || e[357] !== Ld || e[358] !== f_ || e[359] !== TI || e[360] !== wo || e[361] !== $c || e[362] !== wI || e[363] !== Er || e[364] !== m_ || e[365] !== bl || e[366] !== DK || e[367] !== Bq || e[368] !== TQ || e[369] !== S3 || e[370] !== rSe ? ($fe = {
    onSelect: Er,
    onSelectBeside: wI,
    onArchive: Cb,
    onUnarchive: m_,
    onDuplicate: Qm,
    canCreateProjectThread: DK,
    onNewProjectThread: Bq,
    onCopyMessages: bf,
    onCopyBranch: pg,
    onCopyPullRequestLink: rf,
    onCopyWebLink: Ed,
    onCopyDeeplink: zm,
    onCopyAgentId: Rg,
    onShareChat: TQ,
    onExportChat: S3,
    onOpenInNewWindow: rSe,
    getMigrationTargets: fy,
    onMigrate: f_,
    getAddToProjectTargets: yf,
    onAddToProject: l1,
    onOpenInWeb: TI,
    onRename: $c,
    onMarkRead: tm,
    onMarkUnread: Ld,
    onPin: wo,
    onUnpin: bl,
    onHoverStart: _3,
    onHoverEnd: BL,
    createAgentPrewarmHandle: EI
  }, e[342] = EI, e[343] = yf, e[344] = fy, e[345] = l1, e[346] = BL, e[347] = _3, e[348] = Cb, e[349] = pg, e[350] = zm, e[351] = Rg, e[352] = bf, e[353] = rf, e[354] = Ed, e[355] = Qm, e[356] = tm, e[357] = Ld, e[358] = f_, e[359] = TI, e[360] = wo, e[361] = $c, e[362] = wI, e[363] = Er, e[364] = m_, e[365] = bl, e[366] = DK, e[367] = Bq, e[368] = TQ, e[369] = S3, e[370] = rSe, e[371] = $fe) : $fe = e[371];
  const JU = $fe;
  let EQ;
  e[372] !== Qv || e[373] !== U_ || e[374] !== pa || e[375] !== iA || e[376] !== nm || e[377] !== TT || e[378] !== Is || e[379] !== C1 || e[380] !== Kn || e[381] !== o1 || e[382] !== Af || e[383] !== pS || e[384] !== Gr || e[385] !== $h || e[386] !== f0 || e[387] !== FL || e[388] !== Ls || e[389] !== gx || e[390] !== Cr || e[391] !== Fc || e[392] !== qa || e[393] !== Zd || e[394] !== JU || e[395] !== b3 || e[396] !== l || e[397] !== X || e[398] !== zn ? (EQ = (bu, Im) => {
    const Sv = Im === void 0 ? {} : Im;
    return h3(oSx, {
      agentDropTargetEnabled: Sv.agentDropTargetEnabled,
      collapsedOverride: Sv.collapsedOverride ?? Zd(bu),
      dropIndicatorAfterActive: Sv.dropIndicatorAfterActive,
      dropIndicatorBeforeActive: Sv.dropIndicatorBeforeActive,
      emptyContent: Sv.emptyContent,
      trailingContent: Sv.trailingContent,
      forcedVisibleCount: Sv.forcedVisibleCount ?? (iA === bu.id ? nm : void 0),
      getTilesetOtherAgentsCount: Is,
      initialMaxVisible: Sv.initialMaxVisible ?? Fc.get(bu.id),
      isTilesetLinkedHoverAgent: Ls,
      isTilesetPeerOfActiveAgent: gx,
      keepVisibleAgentIds: zn,
      labelActionOptions: Sv.labelActionOptions,
      hostsBucketNewAgentAction: Sv.hostsBucketNewAgentAction,
      metadataDisplayOptions: Sv.metadataDisplayOptions ?? Cr,
      onArchiveAgents: C1,
      onNewAgentInWorkspace: o1,
      onNewAgentInWorkspaceInNewWindow: b3 ? Af : void 0,
      onOpenWorkspaceInNewWindow: pS,
      onEditWorkspace: Kn,
      onRemoveProject: Gr,
      onSectionCollapsedChange: $h,
      openWorkspaceTargets: TT(bu),
      pinnedAgentIds: pa,
      getAgentPresentation: Sv.getAgentPresentation,
      getAgentRowIsActive: Sv.getAgentRowIsActive,
      projectIdsWithRunningSubagents: Sv.projectIdsWithRunningSubagents,
      presentation: Sv.presentation ?? qa,
      renderAgentRowChildren: Sv.renderAgentRowChildren,
      rowHandlers: JU,
      section: bu,
      committedSelectedAgentId: l,
      currentAgentId: U_,
      selectedAgentId: Qv,
      showMoreHighlighted: Sv.showMoreHighlighted ?? (FL && f0 === bu.id),
      sidebarGroupConcealedProps: X
    });
  }, e[372] = Qv, e[373] = U_, e[374] = pa, e[375] = iA, e[376] = nm, e[377] = TT, e[378] = Is, e[379] = C1, e[380] = Kn, e[381] = o1, e[382] = Af, e[383] = pS, e[384] = Gr, e[385] = $h, e[386] = f0, e[387] = FL, e[388] = Ls, e[389] = gx, e[390] = Cr, e[391] = Fc, e[392] = qa, e[393] = Zd, e[394] = JU, e[395] = b3, e[396] = l, e[397] = X, e[398] = zn, e[399] = EQ) : EQ = e[399];
  const zee = EQ,
    Hfe = $s !== void 0;
  let sSe;
  e[400] !== _r.headers.length || e[401] !== wn || e[402] !== zs || e[403] !== Hfe ? (sSe = Okx({
    glassProjectsEnabled: wn,
    projectAgentCount: _r.headers.length,
    projectCreationAvailable: zs,
    hasTrailingProjectRows: Hfe
  }), e[400] = _r.headers.length, e[401] = wn, e[402] = zs, e[403] = Hfe, e[404] = sSe) : sSe = e[404];
  const Eue = sSe;
  let jre;
  e[405] !== qw || e[406] !== fr || e[407] !== _r || e[408] !== iA || e[409] !== nm || e[410] !== ac || e[411] !== G7 || e[412] !== Hi || e[413] !== ar || e[414] !== dd || e[415] !== Us || e[416] !== da || e[417] !== wd || e[418] !== qa || e[419] !== io || e[420] !== V2 || e[421] !== nc || e[422] !== fn || e[423] !== $s || e[424] !== zee || e[425] !== Ki || e[426] !== Qd || e[427] !== Eue || e[428] !== X || e[429] !== y || e[430] !== Tue ? (jre = G7 ? null : Wsu({
    pinned: ac ? [h3(Mvx, {
      children: zee(da, {
        collapsedOverride: wd,
        initialMaxVisible: cOi,
        metadataDisplayOptions: Us,
        presentation: j0x,
        ...V2
      })
    }, QZi)] : [],
    projects: Eue ? [h3(Rgx, {
      children: zee(_r, {
        agentDropTargetEnabled: !1,
        emptyContent: io,
        trailingContent: $s,
        initialMaxVisible: cOi,
        labelActionOptions: nc,
        presentation: $0x,
        ...V2
      })
    }, Hsu)] : [],
    unpinned: [h3(yyx, {
      collectionActions: qw,
      collectionLabel: qa.collectionLabel,
      containerWidth: y,
      dnd: {
        expandedSectionId: iA,
        expandedSectionVisibleCount: nm,
        onVisibleSectionOrderChange: Ki,
        orderedSectionIds: ar,
        persistedCollapsedSectionIdSet: dd,
        sectionCollapsedState: Qd
      },
      isReorderEnabled: Hi,
      layout: qa.layout,
      renderSection: zee,
      sections: fr,
      sidebarGroupConcealedProps: X,
      workspaceListEndAction: Tue
    }, "unpinned-sections")]
  }, fn), e[405] = qw, e[406] = fr, e[407] = _r, e[408] = iA, e[409] = nm, e[410] = ac, e[411] = G7, e[412] = Hi, e[413] = ar, e[414] = dd, e[415] = Us, e[416] = da, e[417] = wd, e[418] = qa, e[419] = io, e[420] = V2, e[421] = nc, e[422] = fn, e[423] = $s, e[424] = zee, e[425] = Ki, e[426] = Qd, e[427] = Eue, e[428] = X, e[429] = y, e[430] = Tue, e[431] = jre) : jre = e[431];
  const Iue = jre;
  let e4;
  e[432] === Symbol.for("react.memo_cache_sentinel") ? (e4 = {
    id: "glass-sidebar-background",
    data: Z0x
  }, e[432] = e4) : e4 = e[432];
  const {
      setNodeRef: $re
    } = EZt(e4),
    Vee = DqI(),
    xue = _l("glass_sidebar_file_drop");
  let Hre;
  e[433] !== xue || e[434] !== Er || e[435] !== tn ? (Hre = {
    enabled: xue,
    headers: tn,
    onSelectAgent: Er
  }, e[433] = xue, e[434] = Er, e[435] = tn, e[436] = Hre) : Hre = e[436];
  const Wre = Xkx(Hre);
  let NK;
  e[437] !== k || e[438] !== Wre || e[439] !== $re || e[440] !== Vee ? (NK = [k, $re, Vee, Wre], e[437] = k, e[438] = Wre, e[439] = $re, e[440] = Vee, e[441] = NK) : NK = e[441];
  const IQ = H6(NK),
    ej = j && !T && !Lf,
    Gre = !j && Lf;
  let Aue;
  e[442] === Symbol.for("react.memo_cache_sentinel") ? (Aue = nBn("sidebar"), e[442] = Aue) : Aue = e[442];
  const Rue = Aue["aria-label"];
  let xQ;
  e[443] !== A ? (xQ = Ma(_9.root, A && _9.fitContainer), e[443] = A, e[444] = xQ) : xQ = e[444];
  const Wfe = xQ.className,
    C9 = S || void 0,
    Pue = ej || void 0;
  let AQ;
  e[445] !== ej || e[446] !== Lf ? (AQ = ej ? {
    style: twx
  } : Lf ? {
    style: nwx
  } : null, e[445] = ej, e[446] = Lf, e[447] = AQ) : AQ = e[447];
  let IH;
  e[448] === Symbol.for("react.memo_cache_sentinel") ? (IH = Ma(_9.topbarLeadingControls), e[448] = IH) : IH = e[448];
  let Sh;
  e[449] !== Lf ? (Sh = Lf && h3(Srn, {}), e[449] = Lf, e[450] = Sh) : Sh = e[450];
  let v0;
  e[451] !== j || e[452] !== T ? (v0 = (!j || T) && h3("span", {
    "data-top-bar-navigation": "",
    style: rXb,
    children: h3(pWb, {
      controls: "glass-sidebar"
    })
  }), e[451] = j, e[452] = T, e[453] = v0) : v0 = e[453];
  let Aa;
  e[454] !== Sh || e[455] !== v0 ? (Aa = dLt("div", {
    ...IH,
    children: [Sh, v0]
  }), e[454] = Sh, e[455] = v0, e[456] = Aa) : Aa = e[456];
  let vm;
  e[457] !== g6 || e[458] !== j ? (vm = !j && h3("div", {
    ...Ma(_9.topbarNavButtons),
    "data-sidebar-topbar-nav-buttons": "",
    style: rXb,
    children: h3(cWb, {
      onSearchClick: g6
    })
  }), e[457] = g6, e[458] = j, e[459] = vm) : vm = e[459];
  let ng;
  e[460] !== Pue || e[461] !== AQ || e[462] !== Aa || e[463] !== vm ? (ng = dLt(TB.TopBar, {
    "aria-hidden": Pue,
    layout: "fill",
    ...AQ,
    children: [Aa, vm]
  }), e[460] = Pue, e[461] = AQ, e[462] = Aa, e[463] = vm, e[464] = ng) : ng = e[464];
  let ty;
  e[465] !== ej || e[466] !== Gre ? (ty = Ma(_9.headerActionsStack, ej && _9.headerActionsSettingsInset, !ej && Gre && _9.headerActionsMacInset), e[465] = ej, e[466] = Gre, e[467] = ty) : ty = e[467];
  const YA = a === void 0 ? void 0 : Fq;
  let Y2;
  e[468] !== c || e[469] !== wn || e[470] !== YA ? (Y2 = h3(mex, {
    activeSidebarAction: c,
    glassProjectsEnabled: wn,
    onSelectSidebarAction: YA
  }), e[468] = c, e[469] = wn, e[470] = YA, e[471] = Y2) : Y2 = e[471];
  let XA;
  if (e[472] !== $ || e[473] !== j5 || e[474] !== w9 || e[475] !== Ke || e[476] !== rt || e[477] !== nt || e[478] !== hl) {
    let bu;
    e[480] !== $ || e[481] !== j5 || e[482] !== Ke || e[483] !== rt || e[484] !== nt || e[485] !== hl ? (bu = Im => {
      const Sv = Im.id === "new-agent",
        EN = OU0({
          action: Im,
          customAgentsRolloutEnabled: $.enabled,
          newAgentLabel: rt
        }),
        xH = Sv ? Ke : Im.id === "search" ? nt : void 0,
        X2 = Sv ? hvx : TB.MenuButton;
      return h3(X2, {
        beforeEndIcon: xH ? h3(J0x, {
          label: xH
        }) : void 0,
        compact: !0,
        "data-action-id": Im.id,
        "data-sidebar-primary-action": "",
        icon: Im.iconName,
        isActive: hl === Im.id,
        itemId: `glass-sidebar-action-${Im.id}`,
        onClick: j5,
        stylexStyles: {
          root: {
            "glass--default-marker": "glass--default-marker",
            $$css: !0
          }
        },
        tone: Im.id === "back" ? "muted" : void 0,
        children: EN
      }, Im.id);
    }, e[480] = $, e[481] = j5, e[482] = Ke, e[483] = rt, e[484] = nt, e[485] = hl, e[486] = bu) : bu = e[486], XA = w9.map(bu), e[472] = $, e[473] = j5, e[474] = w9, e[475] = Ke, e[476] = rt, e[477] = nt, e[478] = hl, e[479] = XA;
  } else XA = e[479];
  let T_;
  e[487] !== ty || e[488] !== Y2 || e[489] !== XA ? (T_ = h3(TB.Header, {
    region: "actions",
    showScrolledDivider: !1,
    children: dLt("div", {
      ...ty,
      "data-sidebar-header-actions-stack": "",
      children: [Y2, XA]
    })
  }), e[487] = ty, e[488] = Y2, e[489] = XA, e[490] = T_) : T_ = e[490];
  let qP;
  e[491] !== j || e[492] !== O ? (qP = j ? h3(Ivx, {
    workspace: O
  }) : null, e[491] = j, e[492] = O, e[493] = qP) : qP = e[493];
  let $5;
  e[494] !== QM || e[495] !== qP || e[496] !== Iue ? ($5 = h3(TB.Content, {
    bottomFadeSize: 36,
    topFadeSize: 18,
    children: h3(bne, {
      delay: Q0x,
      children: dLt(zY, {
        closeDelay: 100,
        offset: 4,
        placement: "right-start",
        children: [qP, Iue, QM]
      })
    })
  }), e[494] = QM, e[495] = qP, e[496] = Iue, e[497] = $5) : $5 = e[497];
  let t4;
  e[498] !== c || e[499] !== ns || e[500] !== Oi || e[501] !== W7 || e[502] !== j || e[503] !== l || e[504] !== se.state.amountCents || e[505] !== se.state.isPromoActive || e[506] !== se.state.requiresTeamScopedSave || e[507] !== oe || e[508] !== me || e[509] !== ue || e[510] !== y ? (t4 = bu => {
    const Im = g2_({
        eligibleNowRuns: oe,
        isPromoActive: se.state.isPromoActive,
        isSidebarDismissed: bu,
        isTrayDismissed: me,
        selectedAgentId: l,
        wasSaveStartedForSelectedRun: ue
      }),
      Sv = !j && Im.showSidebar;
    return dLt(iXb, {
      children: [Sv ? h3(mvx, {
        amountLabel: ETc(se.state.amountCents),
        isTeamScoped: se.state.requiresTeamScopedSave,
        onDismiss: ns,
        onSave: Oi
      }) : null, h3(TB.Footer, {
        children: h3(jbx, {
          activeSidebarAction: c,
          onOpenSettings: W7,
          sidebarWidth: y,
          suppressCtas: Sv
        })
      })]
    });
  }, e[498] = c, e[499] = ns, e[500] = Oi, e[501] = W7, e[502] = j, e[503] = l, e[504] = se.state.amountCents, e[505] = se.state.isPromoActive, e[506] = se.state.requiresTeamScopedSave, e[507] = oe, e[508] = me, e[509] = ue, e[510] = y, e[511] = t4) : t4 = e[511];
  let tj;
  e[512] !== ce || e[513] !== t4 ? (tj = h3(ewx, {
    dismissedAtMs: ce,
    children: t4
  }), e[512] = ce, e[513] = t4, e[514] = tj) : tj = e[514];
  let RQ;
  e[515] !== IQ || e[516] !== xQ.className || e[517] !== C9 || e[518] !== ng || e[519] !== T_ || e[520] !== $5 || e[521] !== tj || e[522] !== y ? (RQ = dLt(TB.Root, {
    "aria-label": Rue,
    id: "glass-sidebar",
    className: Wfe,
    "data-component": "workspace-sidebar",
    "data-perf-surface": "workspace-sidebar",
    "data-resizing": C9,
    ref: IQ,
    surface: "embedded",
    width: y,
    children: [ng, T_, $5, tj]
  }), e[515] = IQ, e[516] = xQ.className, e[517] = C9, e[518] = ng, e[519] = T_, e[520] = $5, e[521] = tj, e[522] = y, e[523] = RQ) : RQ = e[523];
  let LK;
  e[524] !== Si || e[525] !== RQ ? (LK = h3(svx, {
    sectionIdByAgentId: Si,
    children: RQ
  }), e[524] = Si, e[525] = RQ, e[526] = LK) : LK = e[526];
  const Mue = Ml ? sd : void 0;
  let T9;
  e[527] !== $f || e[528] !== ac || e[529] !== tn || e[530] !== Vn || e[531] !== Mue ? (T9 = h3(Jgx, {
    canMoveLocalAgentIntoCloudProject: Mue,
    hasPinnedSection: ac,
    headers: tn,
    onDropAgentOnProject: $f,
    pinnedAgentIdsState: Vn
  }), e[527] = $f, e[528] = ac, e[529] = tn, e[530] = Vn, e[531] = Mue, e[532] = T9) : T9 = e[532];
  let nj;
  return e[533] !== en || e[534] !== LK || e[535] !== T9 ? (nj = h3(Rip, {
    defaultOpen: !0,
    children: dLt(aYb.Provider, {
      value: en,
      children: [LK, T9]
    })
  }), e[533] = en, e[534] = LK, e[535] = T9, e[536] = nj) : nj = e[536], nj;
}