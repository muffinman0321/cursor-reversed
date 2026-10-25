const e = J$n(625),
    {
      sidebarSettings: n,
      editorPanelFocusedRef: i,
      selectedAgent: r,
      onSelectAgent: s,
      onNewAgent: o,
      onNewAgentWithContent: a,
      onSearchClick: l,
      pendingPaletteTarget: c,
      onPendingPaletteTargetConsumed: u,
      pendingOutputChannel: d,
      onPendingOutputChannelConsumed: h,
      emptyStateResetVersion: p,
      activeSidebarAction: f,
      onSelectSidebarAction: g,
      tilesetsController: _
    } = t,
    {
      workspace: b
    } = ox(),
    y = JS(),
    S = WM(y, Max),
    k = pre(),
    {
      openModal: w
    } = wee(),
    T = X4s("configure-ssh-workspace"),
    I = X4s("configure-wsl-workspace"),
    A = JBe(),
    P = Qe(S7),
    M = Qe(a_),
    N = Qe(Lc),
    O = Qe(oa),
    U = Qe(Fon),
    j = Qe(vee),
    $ = Qe(SU),
    H = Qe(LP),
    W = Qe(qin),
    z = Qe(eb),
    K = Qe(SEe),
    G = Qe(Vu),
    Y = Qe(Jp);
  let Q, X;
  e[0] !== Y ? (Q = Dl => {
    const Wh = Y.onDidChangeActiveAgentId(Dl);
    return () => Wh.dispose();
  }, X = () => Pon(Y), e[0] = Y, e[1] = Q, e[2] = X) : (Q = e[1], X = e[2]);
  const ee = dOI(Q, X),
    te = Qe(Zr),
    ie = HWi(),
    re = Qe(no),
    se = Qe(Fv),
    oe = Qe(ts),
    le = Qe(tg),
    ce = d4n(!0);
  let ae;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (ae = {
    key: Uh.COLLAPSED_APPS_RAIL_MINIMIZED,
    defaultValue: !1
  }, e[3] = ae) : ae = e[3];
  const [de, ue] = bN(ae),
    [pe] = VQe(xJt),
    [me, fe] = VQe(!1),
    be = Vnu(),
    ge = r?.agentId,
    _e = r?.status === "loaded" ? r.reference : void 0,
    Ee = Qe($1),
    {
      repoUrls: ye,
      transportRepoUrls: Te,
      repos: Ce
    } = G$(_e?.header);
  let De;
  e[4] !== Ce ? (De = Ce.flatMap(Pax), e[4] = Ce, e[5] = De) : De = e[5];
  const Re = De;
  let Me;
  if (e[6] !== ye[0] || e[7] !== Ce) {
    let Dl;
    e[9] !== ye[0] ? (Dl = Wh => Wh.repoUrl === ye[0], e[9] = ye[0], e[10] = Dl) : Dl = e[10], Me = Ce.find(Dl), e[6] = ye[0], e[7] = Ce, e[8] = Me;
  } else Me = e[8];
  const Fe = Me;
  let we;
  e[11] !== Ee || e[12] !== me ? (we = {
    allowCachedGitRepoProjects: me,
    cloudEnvService: Ee,
    includeGitRepoProjects: me
  }, e[11] = Ee, e[12] = me, e[13] = we) : we = e[13];
  const {
    resolvedCloudProjects: $e,
    isLoadingCoreEnvironments: Le
  } = e1e(we);
  let qe;
  e[14] !== s ? (qe = Dl => {
    s(Dl);
  }, e[14] = s, e[15] = qe) : qe = e[15];
  const Ue = qe,
    Pe = ye[0] ?? "",
    Oe = Te.length > 0 ? Te : ye,
    Je = Fe?.activeBranchName;
  let it;
  e[16] !== _e || e[17] !== Le || e[18] !== Ue || e[19] !== $e || e[20] !== Re || e[21] !== Je || e[22] !== Pe || e[23] !== Oe ? (it = {
    agentReference: _e,
    cloudProjects: $e,
    cloudProjectsLoading: Le,
    repoUrl: Pe,
    repoUrls: Oe,
    defaultBranch: Je,
    defaultBranchesByRepo: Re,
    onSelectAgent: Ue
  }, e[16] = _e, e[17] = Le, e[18] = Ue, e[19] = $e, e[20] = Re, e[21] = Je, e[22] = Pe, e[23] = Oe, e[24] = it) : it = e[24];
  const rt = SWT(it);
  let Ke;
  e[25] !== rt.isStarting || e[26] !== rt.label || e[27] !== rt.notifyShown || e[28] !== rt.onClickSetup || e[29] !== rt.sourceAgentId || e[30] !== rt.tooltipActionDisabled || e[31] !== rt.tooltipActionLabel || e[32] !== rt.tooltipBody || e[33] !== rt.tooltipTitle || e[34] !== rt.visibleSurface ? (Ke = {
    visibleSurface: rt.visibleSurface,
    sourceAgentId: rt.sourceAgentId,
    label: rt.label,
    isStarting: rt.isStarting,
    onClickSetup: rt.onClickSetup,
    notifyShown: rt.notifyShown,
    tooltipActionLabel: rt.tooltipActionLabel,
    tooltipActionDisabled: rt.tooltipActionDisabled,
    tooltipTitle: rt.tooltipTitle,
    tooltipBody: rt.tooltipBody
  }, e[25] = rt.isStarting, e[26] = rt.label, e[27] = rt.notifyShown, e[28] = rt.onClickSetup, e[29] = rt.sourceAgentId, e[30] = rt.tooltipActionDisabled, e[31] = rt.tooltipActionLabel, e[32] = rt.tooltipBody, e[33] = rt.tooltipTitle, e[34] = rt.visibleSurface, e[35] = Ke) : Ke = e[35];
  const nt = Ke,
    ze = dFn(_e?.header),
    ct = dVw(_e, ze);
  let ht;
  e[36] !== ct.blocked ? (ht = {
    deferMaterialization: ct.blocked
  }, e[36] = ct.blocked, e[37] = ht) : ht = e[37];
  const xe = s6(_e, Oc.Composer, ht);
  HOI(xe);
  const lt = $y(xe, dh),
    He = $y(xe, Uxt);
  let Ne;
  e[38] === Symbol.for("react.memo_cache_sentinel") ? (Ne = {
    key: Uh.EDITOR_PREFERENCES,
    defaultValue: jle,
    decode: pye
  }, e[38] = Ne) : Ne = e[38];
  const [, tt] = bN(Ne),
    ot = z9_(lt, S.editorPanelVisible),
    gt = _e?.header.source === "draft" ? _e : void 0;
  let pt;
  e[39] !== O || e[40] !== gt ? (pt = gt ?? O.getEmptyStateDraft(), e[39] = O, e[40] = gt, e[41] = pt) : pt = e[41];
  const mt = pt,
    bt = f === void 0 ? void 0 : oZt(f),
    It = bt?.showsAgentSelector ?? !0,
    Et = fOI({
      showsAgentSelector: It,
      selectedAgentStatus: r?.status,
      selectedAgentId: ge,
      hasAgentReference: !!_e,
      hasSelectedDraftAgent: gt !== void 0,
      activeSidebarAction: f,
      skipPersistAdopt: ee
    }),
    Tt = ZDe(),
    Gt = ENt(),
    jt = _l(lMe),
    Ft = _l(ehs),
    Wt = jt && (!Gt.available || Ft),
    [nn, tn] = VQe(null),
    [gn, Tn] = VQe(null),
    [In, en] = VQe(null),
    wn = (Gt.available || jt) && f === "automations",
    fn = f === "marketplace",
    xn = zu(O.agents);
  r?.status;
  let di;
  e: {
    if (_e) {
      di = _e.header;
      break e;
    }
    if ((r?.status === "loading" || r?.status === "error") && ge) {
      let Dl;
      if (e[42] !== xn || e[43] !== ge) {
        let Wh;
        e[45] !== ge ? (Wh = Um => Um.id === ge, e[45] = ge, e[46] = Wh) : Wh = e[46], Dl = xn.find(Wh), e[42] = xn, e[43] = ge, e[44] = Dl;
      } else Dl = e[44];
      di = Dl;
      break e;
    }
    di = void 0;
  }
  const Vn = di,
    Ti = In !== null && In.agentId === ge ? In : null;
  dJI(_e?.header);
  let hi;
  e[47] !== Ti?.runLabel || e[48] !== Vn?.name.value ? (hi = Vn?.name.value.trim() || Ti?.runLabel || "Run", e[47] = Ti?.runLabel, e[48] = Vn?.name.value, e[49] = hi) : hi = e[49];
  const Ai = hi,
    Ci = ge ?? void 0,
    un = Vn?.cloudSource,
    Ln = Gt.available && Ti === null;
  let Jn;
  e[50] !== Ai || e[51] !== b || e[52] !== Ci || e[53] !== un || e[54] !== Ln ? (Jn = {
    workspace: b,
    agentId: Ci,
    cloudSource: un,
    runLabel: Ai,
    enabled: Ln
  }, e[50] = Ai, e[51] = b, e[52] = Ci, e[53] = un, e[54] = Ln, e[55] = Jn) : Jn = e[55];
  const Pi = fax(Jn),
    Mi = Ti ?? Pi.origin;
  let $n;
  e[56] !== Gt.available || e[57] !== Wt ? ($n = {
    automationRuns: Gt.available,
    localScheduledTaskRuns: Wt
  }, e[56] = Gt.available, e[57] = Wt, e[58] = $n) : $n = e[58];
  const Nn = $n,
    Gn = Wt && znu(Et) ? Vn?.createdFromLocalScheduledTask : void 0;
  let Ei;
  e[59] === Symbol.for("react.memo_cache_sentinel") ? (Ei = Dl => {
    en(Dl);
  }, e[59] = Ei) : Ei = e[59];
  const Pn = Ei;
  let An;
  e[60] !== K || e[61] !== g ? (An = Dl => {
    (async () => {
      const Wh = CFn(Dl) ? {
        view: Dl,
        recordNavigation: !0
      } : {
        view: Dl,
        recordNavigation: !0,
        targetPanel: "cloud"
      };
      if (g) {
        if ((await g("automations", "configuration", Wh)) === !1) return;
      } else K.requestAutomationsNavigation(Wh);
      en(null);
    })();
  }, e[60] = K, e[61] = g, e[62] = An) : An = e[62];
  const zn = An,
    kn = _e !== void 0 && !y1(_e.header) ? _e : void 0,
    Di = iPt(kn?.header),
    on = Tt && kn !== void 0 && Di;
  let Xt;
  e[63] !== _?.mode ? (Xt = _?.mode ?? {
    kind: "standalone"
  }, e[63] = _?.mode, e[64] = Xt) : Xt = e[64];
  const vn = Xt,
    Hn = vn.kind === "tiled",
    Rn = _OI({
      panelViewMode: Et,
      hasAutomationRunOrigin: Mi !== null,
      automationRunLookupPending: Pi.pending,
      hasLocalScheduledTaskRunOrigin: Gn !== void 0
    });
  let Bn;
  e[65] !== Vn || e[66] !== Et ? (Bn = (Et === "loading" || Et === "error") && Vn !== void 0 && !y1(Vn) ? Vn : void 0, e[65] = Vn, e[66] = Et, e[67] = Bn) : Bn = e[67];
  const Hi = Bn,
    vi = kn?.header ?? Hi;
  let nr;
  e[68] !== kn || e[69] !== Tt || e[70] !== on || e[71] !== Hi ? (nr = kn !== void 0 ? on : Tt && Hi !== void 0 && jf(Hi), e[68] = kn, e[69] = Tt, e[70] = on, e[71] = Hi, e[72] = nr) : nr = e[72];
  const $i = nr,
    mi = vi?.id;
  let _r;
  e[73] !== Hn || e[74] !== Et || e[75] !== $i || e[76] !== Rn || e[77] !== mi ? (_r = {
    conversationParentAgentId: mi,
    projectPanesActive: $i,
    isTilesetModeActive: Hn,
    showsRunBreadcrumb: Rn,
    panelViewMode: Et
  }, e[73] = Hn, e[74] = Et, e[75] = $i, e[76] = Rn, e[77] = mi, e[78] = _r) : _r = e[78];
  const rs = XQI(_r),
    As = kn === void 0 ? void 0 : rs,
    Wr = on || As !== void 0,
    Ji = Wr ? kn : void 0,
    gs = r_C(Ji),
    zs = D6s(Ji?.header.id),
    Jr = Ji !== void 0 && zs !== void 0 && zs !== Ji.header.id && zs !== Ji.composerDataHandle.composerId ? zs : void 0,
    {
      canMove: mo,
      move: ml
    } = OBb();
  let Pa;
  e[79] !== O || e[80] !== mo || e[81] !== kn?.header ? (Pa = Dl => {
    const Wh = kn?.header,
      Um = O.getAgentHeader(Dl);
    return Wh !== void 0 && Um !== void 0 && Knu({
      agentId: Dl,
      projectAgentId: Wh.id,
      agent: Um,
      project: Wh,
      canMoveLocalAgentIntoCloudProject: () => mo(Um)
    }) === "ok";
  }, e[79] = O, e[80] = mo, e[81] = kn?.header, e[82] = Pa) : Pa = e[82];
  const Or = Pa;
  let go;
  e[83] !== O || e[84] !== te || e[85] !== Or || e[86] !== kn?.header.id || e[87] !== ml || e[88] !== ie || e[89] !== j ? (go = async Dl => {
    const Wh = kn?.header.id;
    if (!(Wh === void 0 || !Or(Dl))) return BBb({
      agentId: Dl,
      projectAgentId: Wh,
      source: "drag",
      getAgentHeader: Um => O.getAgentHeader(Um),
      reparentAgentIntoProject: (Um, T1) => O.reparentAgentIntoProject(Um, T1),
      moveLocalAgentIntoCloudProject: ml,
      promoteAgent: (Um, T1) => {
        j.open({
          parentAgentId: T1,
          subagentId: Um
        });
      },
      isAgentPinned: Um => ie.set.has(Um),
      unpinAgent: ie.unpinAgent,
      trackAgentAdded: Um => {
        te.trackEvent("glass.projects.agent_added", Um);
      }
    });
  }, e[83] = O, e[84] = te, e[85] = Or, e[86] = kn?.header.id, e[87] = ml, e[88] = ie, e[89] = j, e[90] = go) : go = e[90];
  const $s = go;
  let ha;
  e[91] !== $s || e[92] !== Or ? (ha = {
    onAddAgentToProject: $s,
    canAddAgentToProject: Or
  }, e[91] = $s, e[92] = Or, e[93] = ha) : ha = e[93];
  const Jo = ha;
  let Ol;
  e[94] !== Jr ? (Ol = Jr === void 0 ? [] : [Jr], e[94] = Jr, e[95] = Ol) : Ol = e[95];
  const Zs = Ol,
    {
      headers: io
    } = ZYv(on ? kn : void 0, xn, O, Zs);
  let Yo;
  e[96] !== O || e[97] !== Jr || e[98] !== io ? (Yo = Jr === void 0 ? void 0 : O.getAgentHeader(Jr) ?? io.find(Dl => Dl.id === Jr), e[96] = O, e[97] = Jr, e[98] = io, e[99] = Yo) : Yo = e[99];
  const nc = Yo,
    wo = Ji ?? (Hn ? kn : void 0),
    bl = VYv(wo);
  let hl, Fi;
  e[100] !== O || e[101] !== re || e[102] !== Ji || e[103] !== bl || e[104] !== wo ? (hl = () => {
    if (wo === void 0 || bl === void 0) return;
    const Dl = () => zNn(re, wo, void 0),
      Wh = uZi(wo.header.id);
    if (Wh === void 0) {
      Ji !== void 0 && bl !== wo.header.id && Dl();
      return;
    }
    const Um = IxT({
      agentId: bl,
      panes: Wh,
      agentRepositoryService: O,
      composerDataService: re,
      clearRequest: Dl
    });
    return () => Um.dispose();
  }, Fi = [O, re, bl, wo, Ji], e[100] = O, e[101] = re, e[102] = Ji, e[103] = bl, e[104] = wo, e[105] = hl, e[106] = Fi) : (hl = e[105], Fi = e[106]), Aon(hl, Fi);
  const Kn = zl(_e?.composerDataHandle, Rax),
    dr = PBb(void 0);
  let Gr;
  e[107] !== _e || e[108] !== O || e[109] !== te || e[110] !== Tt || e[111] !== U || e[112] !== s || e[113] !== on || e[114] !== j || e[115] !== Kn ? (Gr = () => {
    if (!Tt || _e === void 0) {
      dr.current = void 0;
      return;
    }
    const Dl = _e.header,
      Wh = Dl.subagentParentId?.trim() || Kn;
    if (!Wh || Wh === Dl.id) {
      dr.current = void 0;
      return;
    }
    const Um = yxi({
      glassProjectsEnabled: Tt,
      header: Dl,
      parentAgentId: Wh,
      getAgentHeader: T1 => O.getAgentHeader(T1)
    });
    if (Um === void 0 || !ljb(Um, {
      getAgentHeader: T1 => O.getAgentHeader(T1),
      rememberedConversation: U.rememberedConversation
    })) {
      dr.current = void 0;
      return;
    }
    if (dr.current === Dl.id) {
      s(Um, {
        preserveEditorPanelVisibility: !0,
        selectedSubComposerId: Dl.id
      });
      return;
    }
    dr.current = Dl.id, UBb({
      projectAgentId: Um,
      header: Dl,
      openState: j,
      analyticsService: te,
      surface: on ? "panel_panes" : "fullscreen_strip"
    }), s(Um, {
      preserveEditorPanelVisibility: !0,
      selectedSubComposerId: Dl.id
    });
  }, e[107] = _e, e[108] = O, e[109] = te, e[110] = Tt, e[111] = U, e[112] = s, e[113] = on, e[114] = j, e[115] = Kn, e[116] = Gr) : Gr = e[116];
  let es;
  e[117] !== _e || e[118] !== O || e[119] !== xn || e[120] !== te || e[121] !== Tt || e[122] !== U || e[123] !== s || e[124] !== on || e[125] !== j || e[126] !== Kn ? (es = [_e, O, te, xn, Tt, U, s, on, j, Kn], e[117] = _e, e[118] = O, e[119] = xn, e[120] = te, e[121] = Tt, e[122] = U, e[123] = s, e[124] = on, e[125] = j, e[126] = Kn, e[127] = es) : es = e[127], Aon(Gr, es);
  const Si = _?.manager ?? null;
  let Bs, Cr;
  e[128] !== Hn || e[129] !== on || e[130] !== _ ? (Bs = () => {
    on && Hn && _?.exitToStandalone();
  }, Cr = [Hn, on, _], e[128] = Hn, e[129] = on, e[130] = _, e[131] = Bs, e[132] = Cr) : (Bs = e[131], Cr = e[132]), Aon(Bs, Cr);
  let Hr;
  e[133] !== s || e[134] !== ge ? (Hr = () => {
    ge !== void 0 && s(ge, {
      preserveEditorPanelVisibility: !0,
      skipAgentVisit: !0
    });
  }, e[133] = s, e[134] = ge, e[135] = Hr) : Hr = e[135];
  const Us = Hr,
    _o = Tt && Vn !== void 0 && jf(Vn),
    Li = _l("cloud_team_projects"),
    cr = dFn(Vn),
    ar = !(Tt && Li && cr),
    Ki = rs !== void 0,
    _s = yb("glass_project_hide_new_agent", Peo({
      isProjectAgent: _o,
      parentAgentReference: kn,
      newAgentHidden: !1
    })),
    Hs = Peo({
      isProjectAgent: _o,
      parentAgentReference: kn,
      newAgentHidden: _s
    }),
    [Is, Ls] = VQe(),
    xa = mt.header.id === uh;
  let pa;
  e: {
    if (Is === void 0) {
      pa = void 0;
      break e;
    }
    let Dl;
    e[136] !== Is || e[137] !== le ? (Dl = jX({
      type: "existing",
      environment: Is
    }, _Zt, le, void 0), e[136] = Is, e[137] = le, e[138] = Dl) : Dl = e[138], pa = Dl;
  }
  const yl = pa,
    fr = xa ? yl : c ?? yl;
  let Qa;
  e[139] !== xa || e[140] !== u ? (Qa = {
    setPendingWorkspaceId: Ls,
    isSharedEmptyStateDraft: xa,
    onPendingPaletteTargetConsumed: u
  }, e[139] = xa, e[140] = u, e[141] = Qa) : Qa = e[141];
  const mc = Eax(Qa),
    Fc = mt.workspaceIdentifier.id;
  let ac;
  e[142] !== Ji || e[143] !== on ? (ac = Ji === void 0 ? void 0 : {
    agentId: Ji.header.id,
    isProject: on
  }, e[142] = Ji, e[143] = on, e[144] = ac) : ac = e[144];
  let Bu;
  e[145] !== mt || e[146] !== _e || e[147] !== O || e[148] !== ac ? (Bu = {
    activeEmptyStateDraft: mt,
    agentReference: _e,
    agentRepositoryService: O,
    paneRoot: ac
  }, e[145] = mt, e[146] = _e, e[147] = O, e[148] = ac, e[149] = Bu) : Bu = e[149];
  const {
      allAgentHeaders: Qd,
      displayedConversationAgentReference: dd
    } = i8i(Bu),
    wd = Jr !== void 0;
  let Zd;
  e[150] !== Wr || e[151] !== dd || e[152] !== gs || e[153] !== wd ? (Zd = COI({
    conversationPanesActive: Wr,
    focusedPaneShowsSubagent: wd,
    focusedPaneAgentReference: gs,
    displayedConversationAgentReference: dd
  }), e[150] = Wr, e[151] = dd, e[152] = gs, e[153] = wd, e[154] = Zd) : Zd = e[154];
  const $h = Zd,
    eo = s6(mt, Oc.Composer),
    Vl = xe ?? eo ?? b,
    Ms = jo(Vl),
    da = Np(eo, dh),
    fl = Np(eo, Uxt);
  let ya;
  e[155] !== da || e[156] !== fl || e[157] !== lt || e[158] !== He ? (ya = {
    activeEmptyStateDraftTabPersistenceService: da,
    activeEmptyStateDraftWorkspaceSearchService: fl,
    tabPersistenceService: lt,
    workspaceSearchService: He
  }, e[155] = da, e[156] = fl, e[157] = lt, e[158] = He, e[159] = ya) : ya = e[159];
  const yc = jo(ya),
    jd = Gm(_e?.pullRequestState)?.value,
    Jd = !!jd?.prUrl && jd?.isMerged !== !0 && jd?.isClosed !== !0 && jd?.isDraft !== !0,
    Hd = vn.kind !== "standalone",
    fm = kn?.header.source ?? _e?.header.source;
  let xf;
  e[160] !== Wr || e[161] !== Hd || e[162] !== fm ? (xf = xB_({
    showProjectConversationTabs: !1,
    conversationPanesActive: Wr,
    tilesetsActive: Hd,
    parentIsSideChat: !1,
    parentSource: fm
  }), e[160] = Wr, e[161] = Hd, e[162] = fm, e[163] = xf) : xf = e[163];
  const C_ = xf,
    bo = Ji?.header.id,
    cp = As?.projectAgentId;
  let Ag;
  e[164] !== O || e[165] !== bo || e[166] !== re || e[167] !== Tt || e[168] !== s || e[169] !== cp || e[170] !== vn.kind ? (Ag = Dl => {
    const {
        agentId: Wh,
        parentAgentReference: Um,
        forceSplit: T1,
        permanence: E9
      } = Dl,
      sUe = O.getAgentHeader(Wh),
      QLt = (sUe === void 0 ? void 0 : yxi({
        glassProjectsEnabled: Tt,
        header: sUe,
        parentAgentId: sUe.subagentParentId?.trim() || re.getComposerDataIfLoaded(Wh)?.subagentInfo?.parentComposerId?.trim(),
        getAgentHeader: xrr => O.getAgentHeader(xrr)
      })) ?? bo;
    if (QLt !== void 0 && sOI({
      panesRootAgentId: QLt,
      renderedPanesRootAgentId: cp,
      agentId: Wh,
      forceSplit: T1,
      permanence: E9
    })) return;
    if (jf(Um.header) || vn.kind !== "standalone") {
      zNn(re, Um, Wh);
      return;
    }
    if (xB_({
      showProjectConversationTabs: !1,
      tilesetsActive: !1,
      parentIsSideChat: y1(Um.header),
      parentSource: Um.header.source
    })) {
      zNn(re, Um, Wh);
      return;
    }
    s(Wh, {
      preserveEditorPanelVisibility: !0,
      resetSelectedSubagent: !0
    });
  }, e[164] = O, e[165] = bo, e[166] = re, e[167] = Tt, e[168] = s, e[169] = cp, e[170] = vn.kind, e[171] = Ag) : Ag = e[171];
  const jv = Ag;
  let _g;
  e[172] !== _e || e[173] !== O || e[174] !== te || e[175] !== re || e[176] !== j ? (_g = Dl => {
    const Wh = Dl === void 0 ? "command" : Dl;
    if (!_e) return;
    const Um = _e;
    (async () => {
      try {
        const T1 = await O.createProjectSubagent(Um.header.id);
        j.open({
          parentAgentId: Um.header.id,
          subagentId: T1
        }), zNn(re, Um, T1), te.trackEvent("glass.projects.thread_created", {
          projectId: Um.header.id,
          threadId: T1,
          threadKind: "plain",
          surface: "fullscreen_strip",
          source: Wh,
          openThreadCount: j.getOpenSubagentIds(Um.header.id).length
        });
      } catch (T1) {
        Sr(T1);
      }
    })();
  }, e[172] = _e, e[173] = O, e[174] = te, e[175] = re, e[176] = j, e[177] = _g) : _g = e[177];
  const Zg = _g,
    ga = _e?.workspaceIdentifier.id;
  let th;
  e[178] !== da || e[179] !== Fc || e[180] !== h || e[181] !== Et || e[182] !== d || e[183] !== ga || e[184] !== lt ? (th = {
    pendingOutputChannel: d,
    panelViewMode: Et,
    activeEmptyStateDraftWorkspaceId: Fc,
    activeEmptyStateDraftTabPersistenceService: da,
    agentWorkspaceId: ga,
    tabPersistenceService: lt,
    onPendingOutputChannelConsumed: h
  }, e[178] = da, e[179] = Fc, e[180] = h, e[181] = Et, e[182] = d, e[183] = ga, e[184] = lt, e[185] = th) : th = e[185], Iax(th);
  let Hh;
  e[186] === Symbol.for("react.memo_cache_sentinel") ? (Hh = Dl => {
    Ls(Dl);
  }, e[186] = Hh) : Hh = e[186];
  const lb = Hh;
  let s1;
  e[187] !== te || e[188] !== P || e[189] !== M || e[190] !== N || e[191] !== $ ? (s1 = (Dl, Wh, Um) => {
    (async () => {
      const T1 = await mKe(P, $, {
        allowWorkspaceFiles: !0,
        fileService: M,
        title: Um?.title,
        workspaceFilePicker: Um?.workspaceFilePicker
      });
      T1 && (Tye(te, T1, "glass_agent_panel"), Dl(T1));
    })().catch(T1 => {
      N.error(Wh, T1);
    });
  }, e[187] = te, e[188] = P, e[189] = M, e[190] = N, e[191] = $, e[192] = s1) : s1 = e[192];
  const yv = s1;
  let $v;
  e[193] !== te || e[194] !== H || e[195] !== w ? ($v = (Dl, Wh, Um) => {
    w(Dl, {
      ...(Dl === "configure-ssh-workspace" ? {
        initialRemoteAuthority: Um
      } : void 0),
      onWorkspaceSelected: T1 => {
        Tye(te, T1.workspaceIdentifier, Dl === "configure-ssh-workspace" ? "glass_agent_panel_ssh" : "glass_agent_panel_wsl"), H.addProject(T1), Wh(T1.workspaceIdentifier);
      }
    });
  }, e[193] = te, e[194] = H, e[195] = w, e[196] = $v) : $v = e[196];
  const qy = $v;
  let V1;
  e[197] !== H || e[198] !== o || e[199] !== Et || e[200] !== yv ? (V1 = () => {
    yv(Dl => {
      H.addProject(hC(Dl)), lb(Dl), fe(!1), Et !== "empty-state" && o();
    }, "[AgentPanel] Failed to open folder picker:");
  }, e[197] = H, e[198] = o, e[199] = Et, e[200] = yv, e[201] = V1) : V1 = e[201];
  const fy = V1;
  let pS;
  e[202] !== H || e[203] !== o || e[204] !== Et || e[205] !== yv ? (pS = () => {
    yv(Dl => {
      H.addProject(hC(Dl)), lb(Dl), fe(!1), Et !== "empty-state" && o();
    }, "[AgentPanel] Failed to open workspace picker:", {
      title: "Add Workspace",
      workspaceFilePicker: !0
    });
  }, e[202] = H, e[203] = o, e[204] = Et, e[205] = yv, e[206] = pS) : pS = e[206];
  const o1 = pS;
  let Af;
  e[207] !== te || e[208] !== W || e[209] !== N ? (Af = Dl => {
    const {
      repositoryUrl: Wh,
      onCloned: Um,
      errorMessage: T1
    } = Dl;
    (async () => {
      const E9 = await W.cloneRepository(Wh);
      E9 && (Tye(te, E9, "glass_agent_panel_clone_repo"), Um(E9));
    })().catch(E9 => {
      N.error(T1, E9);
    });
  }, e[207] = te, e[208] = W, e[209] = N, e[210] = Af) : Af = e[210];
  const Cb = Af;
  let C1;
  e[211] !== H || e[212] !== o || e[213] !== Et || e[214] !== Cb ? (C1 = Dl => {
    Cb({
      repositoryUrl: Dl,
      onCloned: Wh => {
        H.addProject(hC(Wh)), lb(Wh), fe(!1), Et !== "empty-state" && o();
      },
      errorMessage: "[AgentPanel] Failed to clone repository:"
    });
  }, e[211] = H, e[212] = o, e[213] = Et, e[214] = Cb, e[215] = C1) : C1 = e[215];
  const m_ = C1;
  let Qm;
  e[216] !== te || e[217] !== H || e[218] !== w ? (Qm = {
    openModal: w,
    analyticsService: te,
    glassWorkspacesService: H,
    setPendingWorkspaceId: Ls,
    setProjectSelectorOpen: fe
  }, e[216] = te, e[217] = H, e[218] = w, e[219] = Qm) : Qm = e[219];
  const Qf = Tax(Qm);
  let bf;
  e[220] !== qy ? (bf = () => {
    qy("configure-wsl-workspace", Dl => {
      lb(Dl), fe(!1);
    });
  }, e[220] = qy, e[221] = bf) : bf = e[221];
  const pg = bf;
  let rf;
  e[222] !== H || e[223] !== yv ? (rf = Dl => {
    yv(Wh => {
      H.addProject(hC(Wh)), Dl(Wh);
    }, "[AgentPanel] Failed to open folder picker for tiled empty tile:");
  }, e[222] = H, e[223] = yv, e[224] = rf) : rf = e[224];
  const Ed = rf;
  let zm;
  e[225] !== H || e[226] !== yv ? (zm = Dl => {
    yv(Wh => {
      H.addProject(hC(Wh)), Dl(Wh);
    }, "[AgentPanel] Failed to open workspace picker for tiled empty tile:", {
      title: "Add Workspace",
      workspaceFilePicker: !0
    });
  }, e[225] = H, e[226] = yv, e[227] = zm) : zm = e[227];
  const Rg = zm;
  let Tb;
  e[228] !== qy ? (Tb = (Dl, Wh) => {
    qy("configure-ssh-workspace", Dl, Wh);
  }, e[228] = qy, e[229] = Tb) : Tb = e[229];
  const B_ = Tb;
  let f_;
  e[230] !== qy ? (f_ = Dl => {
    qy("configure-wsl-workspace", Dl);
  }, e[230] = qy, e[231] = f_) : f_ = e[231];
  const $c = f_;
  let tm;
  e[232] !== Cb ? (tm = (Dl, Wh) => {
    Cb({
      repositoryUrl: Wh,
      onCloned: Dl,
      errorMessage: "[AgentPanel] Failed to clone repository for tiled empty tile:"
    });
  }, e[232] = Cb, e[233] = tm) : tm = e[233];
  const Ld = tm;
  let Df;
  e[234] !== s ? (Df = {
    onSelectAgent: s
  }, e[234] = s, e[235] = Df) : Df = e[235];
  const {
      handlePreviewSelectAgent: gm,
      handleMarkAgentRead: Nf,
      handleMarkAgentUnread: a1,
      handleMigrateAgent: Er,
      handlePinAgent: Go,
      handleUnpinAgent: Wi,
      tryRenameAgent: Dn,
      requestTopBarRename: Oi,
      isTopBarRenameRequested: or,
      clearTopBarRenameRequest: ns,
      handleArchiveAgent: Ea
    } = kVT(Df),
    xo = PBb(null);
  let va;
  e[236] === Symbol.for("react.memo_cache_sentinel") ? (va = Dl => {
    xo.current = Dl;
  }, e[236] = va) : va = e[236];
  const Ml = va;
  let sd;
  e[237] !== s ? (sd = Dl => {
    s(Dl);
  }, e[237] = s, e[238] = sd) : sd = e[238];
  const hh = sd,
    $f = nNs(Et === "loading" || $h === void 0, kax);
  let $b;
  e[239] === Symbol.for("react.memo_cache_sentinel") ? ($b = () => {
    xo.current?.jumpToNextHumanMessage();
  }, e[239] = $b) : $b = e[239], du("jumpToNextUserMessageRequested", $b);
  let Sl;
  e[240] === Symbol.for("react.memo_cache_sentinel") ? (Sl = () => {
    xo.current?.jumpToPrevHumanMessage();
  }, e[240] = Sl) : Sl = e[240], du("jumpToPrevUserMessageRequested", Sl);
  let sl;
  e[241] !== O || e[242] !== te || e[243] !== re || e[244] !== kn || e[245] !== on || e[246] !== j || e[247] !== G ? (sl = Dl => {
    if (!on || kn === void 0) return !1;
    const Wh = kn,
      Um = xBb(Wh.header.id, {
        storageService: G,
        agentRepositoryService: O,
        subagentOpenStateService: j,
        analyticsService: te
      });
    return (async () => {
      const T1 = await Dl(Um);
      T1 !== void 0 && !Um.isAttached && !Wh.isDisposed && zNn(re, Wh, T1);
    })().catch(Sr), !0;
  }, e[241] = O, e[242] = te, e[243] = re, e[244] = kn, e[245] = on, e[246] = j, e[247] = G, e[248] = sl) : sl = e[248];
  const yf = sl;
  let sf;
  e[249] !== Hs || e[250] !== Zg || e[251] !== yf ? (sf = Dl => {
    const {
      source: Wh
    } = Dl;
    Hs && (yf(Um => Um.createThread({
      source: Wh
    })) || Zg(Wh));
  }, e[249] = Hs, e[250] = Zg, e[251] = yf, e[252] = sf) : sf = e[252];
  const Rf = kn?.header.id;
  let l1;
  e[253] !== Hs || e[254] !== Rf ? (l1 = {
    agentId: Rf,
    enabled: Hs
  }, e[253] = Hs, e[254] = Rf, e[255] = l1) : l1 = e[255], du("newProjectSubagentRequested", sf, l1);
  let Gk;
  e[256] === Symbol.for("react.memo_cache_sentinel") ? (Gk = Dl => {
    const {
      direction: Wh
    } = Dl;
    xo.current?.scrollBySmallAmount(Wh);
  }, e[256] = Gk) : Gk = e[256], du("agentPanelScrollRequested", Gk);
  let Eb;
  e[257] === Symbol.for("react.memo_cache_sentinel") ? (Eb = Dl => {
    const {
      direction: Wh
    } = Dl;
    xo.current?.scrollToEdge(Wh);
  }, e[257] = Eb) : Eb = e[257], du("agentPanelScrollToEdgeRequested", Eb);
  let GC;
  e[258] === Symbol.for("react.memo_cache_sentinel") ? (GC = () => {
    xo.current?.requestEditTopVisibleHumanMessage();
  }, e[258] = GC) : GC = e[258], du("editNearestUserMessageRequested", GC);
  const p0 = Qe(Kce);
  let CI;
  e[259] !== p0 ? (CI = Dl => {
    const {
      sourceAgentId: Wh,
      target: Um,
      message: T1,
      submitOptions: E9,
      ignoreWorktreeDetachFailure: sUe,
      skipSourceUncommittedChangesPrompt: $Gn,
      entrypoint: QLt,
      promoteMirrorBcId: HGn
    } = Dl;
    return Xuc({
      sourceAgentId: Wh,
      target: Um,
      message: T1,
      submitOptions: E9,
      ignoreWorktreeDetachFailure: sUe,
      skipSourceUncommittedChangesPrompt: $Gn,
      entrypoint: QLt,
      promoteMirrorBcId: HGn,
      glassAgentMigrationService: p0
    });
  }, e[259] = p0, e[260] = CI) : CI = e[260];
  const fx = CI;
  let m0;
  e[261] !== te || e[262] !== oe || e[263] !== se || e[264] !== z || e[265] !== G ? (m0 = {
    analyticsService: te,
    cursorAuthenticationService: oe,
    cursorCredsService: se,
    openerService: z,
    storageService: G
  }, e[261] = te, e[262] = oe, e[263] = se, e[264] = z, e[265] = G, e[266] = m0) : m0 = e[266];
  const TI = d6l(m0);
  let sE;
  e[267] !== Ms ? (sE = () => {
    EJv(Ms.current);
  }, e[267] = Ms, e[268] = sE) : sE = e[268];
  const EI = sE,
    qR = Qe(fC),
    iA = $y(xe, lht),
    nm = zAt();
  let f0;
  e[269] !== Hn || e[270] !== s || e[271] !== ge || e[272] !== Si ? (f0 = () => {
    if (!Hn || !Si) return;
    const Dl = xon(Si);
    Dl && Dl !== ge && s(Dl, {
      resetSelectedSubagent: !0,
      preserveEditorPanelVisibility: !0,
      skipAgentVisit: !0
    });
  }, e[269] = Hn, e[270] = s, e[271] = ge, e[272] = Si, e[273] = f0) : f0 = e[273];
  const zR = f0;
  let NL;
  e[274] !== zR || e[275] !== Hn || e[276] !== y ? (NL = () => {
    zR(), y.setEditorPanelVisibleByUserNavigation({
      source: Hn ? "global-user-intent" : "local-user-intent",
      visible: !0
    });
  }, e[274] = zR, e[275] = Hn, e[276] = y, e[277] = NL) : NL = e[277];
  const II = NL;
  let yo;
  e[278] !== zR || e[279] !== y ? (yo = () => {
    zR(), y.setEditorPanelFullscreen(!0, {
      entrypoint: "agent_panel_header"
    });
  }, e[278] = zR, e[279] = y, e[280] = yo) : yo = e[280];
  const fc = yo;
  let nh;
  e[281] !== yc || e[282] !== Hn || e[283] !== y || e[284] !== S.editorPanelDisallowed || e[285] !== tt ? (nh = Dl => {
    if (S.editorPanelDisallowed) return !1;
    const Wh = yc.current,
      Um = Wh.workspaceSearchService ?? Wh.activeEmptyStateDraftWorkspaceSearchService;
    return y.setEditorPanelVisibility({
      source: Dl?.source ?? (Hn ? "global-user-intent" : "local-user-intent"),
      visible: !0
    }), Um?.updateState({
      sidebarMode: "files"
    }), tt(Aax), Um !== void 0;
  }, e[281] = yc, e[282] = Hn, e[283] = y, e[284] = S.editorPanelDisallowed, e[285] = tt, e[286] = nh) : nh = e[286];
  const Em = nh;
  let Vf;
  e[287] !== mt.header.id || e[288] !== yc || e[289] !== Hn || e[290] !== S.editorPanelDisallowed || e[291] !== s || e[292] !== ge || e[293] !== Em || e[294] !== Si ? (Vf = () => {
    let Dl = ge ?? mt.header.id;
    if (Hn && Si) {
      const T1 = xon(Si);
      T1 && (Dl = T1, T1 !== ge && s(T1, {
        resetSelectedSubagent: !0,
        preserveEditorPanelVisibility: !0,
        skipAgentVisit: !0
      }));
    }
    const Wh = yc.current,
      Um = Wh.tabPersistenceService ?? Wh.activeEmptyStateDraftTabPersistenceService;
    !Um || S.editorPanelDisallowed || (Em(), Dl ? Um.activateApp("file", {
      agentId: Dl
    }) : Um.activateApp("file"));
  }, e[287] = mt.header.id, e[288] = yc, e[289] = Hn, e[290] = S.editorPanelDisallowed, e[291] = s, e[292] = ge, e[293] = Em, e[294] = Si, e[295] = Vf) : Vf = e[295];
  const Qv = Vf,
    c1 = Hn && Et !== "sidebar-placeholder" && (Et === "agent" || Et === "loading" || _?.focusedStagedTileId !== void 0);
  let U_;
  e[296] !== Qd || e[297] !== TI || e[298] !== ot || e[299] !== jv || e[300] !== Jd || e[301] !== s || e[302] !== A || e[303] !== C_ || e[304] !== Vl || e[305] !== me || e[306] !== nm || e[307] !== nt || e[308] !== fx ? (U_ = {
    panelWorkspace: Vl,
    allAgentHeaders: Qd,
    recentProjects: nm,
    openGlassSettings: A,
    hasOpenNonDraftPr: Jd,
    startExternalMigration: fx,
    editorSurfaces: ot,
    billingStatus: TI,
    onSelectAgent: s,
    expandSubagentPreviewToChat: jv,
    openSubagentsInChatDirectly: C_,
    projectSelectorOpen: me,
    runningSessionCloudSetupPill: nt
  }, e[296] = Qd, e[297] = TI, e[298] = ot, e[299] = jv, e[300] = Jd, e[301] = s, e[302] = A, e[303] = C_, e[304] = Vl, e[305] = me, e[306] = nm, e[307] = nt, e[308] = fx, e[309] = U_) : U_ = e[309];
  const rA = Cax(U_),
    oE = Wr || Et === "agent" ? $h : _e,
    g0 = oE?.header ?? nc,
    {
      duplicate: f6,
      exportChat: LL,
      shareChat: g3,
      copyMessages: V2,
      openInNewWindow: XM,
      openInNewWindowEnabled: F5
    } = Wjb(oE);
  let OL;
  e[310] !== XM ? (OL = Dl => {
    XM({
      source: Dl.source,
      keybinding: Dl.keybinding
    });
  }, e[310] = XM, e[311] = OL) : OL = e[311], du("openAgentInNewWindowRequested", OL);
  let gx;
  e[312] !== Ea || e[313] !== g0 ? (gx = () => {
    g0 && Ea(g0);
  }, e[312] = Ea, e[313] = g0, e[314] = gx) : gx = e[314];
  const FL = gx,
    QF = ge !== void 0 && (Et === "agent" || Et === "loading" || Et === "error");
  let v3;
  e[315] !== Hs || e[316] !== on || e[317] !== yf ? (v3 = (Dl, Wh) => on && !Hs ? !0 : yf(Um => Um.splitActivePaneWithNewThread(Dl, Wh)), e[315] = Hs, e[316] = on, e[317] = yf, e[318] = v3) : v3 = e[318];
  const ET = v3;
  let _3;
  e[319] !== ET || e[320] !== _ ? (_3 = () => {
    if (!ET("horizontal", "split_menu")) return _?.splitActiveTile("horizontal", void 0, {
      entrypoint: "top_bar_menu"
    });
  }, e[319] = ET, e[320] = _, e[321] = _3) : _3 = e[321];
  const ZF = _3;
  let BL;
  e[322] !== ET || e[323] !== _ ? (BL = () => {
    if (!ET("vertical", "split_menu")) return _?.splitActiveTile("vertical", void 0, {
      entrypoint: "top_bar_menu"
    });
  }, e[322] = ET, e[323] = _, e[324] = BL) : BL = e[324];
  const k9 = BL;
  let B5;
  e[325] !== ET || e[326] !== _ ? (B5 = Dl => {
    ET("horizontal", "split_command") || _?.splitActiveTile("horizontal", void 0, {
      entrypoint: Dl?.entrypoint ?? "command_palette",
      keybinding: Dl?.keybinding
    });
  }, e[325] = ET, e[326] = _, e[327] = B5) : B5 = e[327];
  const Oq = B5;
  let w9;
  e[328] !== ET || e[329] !== _ ? (w9 = Dl => {
    ET("vertical", "split_command") || _?.splitActiveTile("vertical", void 0, {
      entrypoint: Dl?.entrypoint ?? "command_palette",
      keybinding: Dl?.keybinding
    });
  }, e[328] = ET, e[329] = _, e[330] = w9) : w9 = e[330];
  const PK = w9,
    g6 = Op(cIs),
    K2 = Op(uIs),
    W7 = Op(lIs),
    U5 = Op(SHl),
    Fq = Op(DHl),
    UL = !Hn && (Et === "agent" || Et === "empty-state") && (!on || Hs),
    [b3, v6] = VQe(!1),
    [j5, G7] = VQe(!1),
    JF = b3 || j5,
    y3 = g0?.id,
    qa = QWi(g0, JF),
    Lf = LOI(oE);
  let xI;
  e[331] !== g0 || e[332] !== ge ? (xI = g0 ? g0.source === "cloud" ? g0.id : void 0 : wc(ge) ? ge : void 0, e[331] = g0, e[332] = ge, e[333] = xI) : xI = e[333];
  const qw = xI;
  let QM;
  e[334] !== Lf || e[335] !== V2 || e[336] !== f6 || e[337] !== LL || e[338] !== FL || e[339] !== Nf || e[340] !== a1 || e[341] !== Er || e[342] !== Go || e[343] !== Wi || e[344] !== XM || e[345] !== F5 || e[346] !== U5 || e[347] !== Fq || e[348] !== W7 || e[349] !== K2 || e[350] !== g6 || e[351] !== qa || e[352] !== oE || e[353] !== qw || e[354] !== g0 || e[355] !== ie || e[356] !== Oi || e[357] !== g3 || e[358] !== UL || e[359] !== ZF || e[360] !== k9 ? (QM = g0 ? {
    agentHeader: g0,
    cloudAgentId: qw,
    composerDataHandle: oE?.composerDataHandle,
    isPinned: ie.set.has(g0.id),
    onPin: () => Go(g0),
    onUnpin: () => Wi(g0),
    pinShortcut: W7,
    onRename: () => Oi(g0.id),
    onMarkRead: () => Nf(g0),
    onMarkUnread: () => a1(g0),
    migrationTargets: qa,
    onMigrate: Dl => Er(g0, Dl),
    onConvertToProject: Lf,
    onCopyMessages: oE ? V2 : void 0,
    onDuplicate: oE ? f6 : void 0,
    onShareChat: oE ? g3 : void 0,
    onExportChat: oE ? LL : void 0,
    onOpenInNewWindow: oE ? XM : void 0,
    openInNewWindowEnabled: F5,
    openInNewWindowShortcut: Fq,
    onSplitRight: UL ? ZF : void 0,
    splitRightShortcut: g6,
    onSplitDown: UL ? k9 : void 0,
    splitDownShortcut: K2,
    onArchive: FL,
    archiveShortcut: U5
  } : {
    cloudAgentId: qw,
    onSplitRight: UL ? ZF : void 0,
    splitRightShortcut: g6,
    onSplitDown: UL ? k9 : void 0,
    splitDownShortcut: K2
  }, e[334] = Lf, e[335] = V2, e[336] = f6, e[337] = LL, e[338] = FL, e[339] = Nf, e[340] = a1, e[341] = Er, e[342] = Go, e[343] = Wi, e[344] = XM, e[345] = F5, e[346] = U5, e[347] = Fq, e[348] = W7, e[349] = K2, e[350] = g6, e[351] = qa, e[352] = oE, e[353] = qw, e[354] = g0, e[355] = ie, e[356] = Oi, e[357] = g3, e[358] = UL, e[359] = ZF, e[360] = k9, e[361] = QM) : QM = e[361];
  const MK = $Hb(QM),
    Tue = !wn && !Hn && Et !== "sidebar-placeholder" && MK.length > 0;
  let DK;
  e[362] !== MK ? (DK = {
    items: MK,
    onOpenChange: G7
  }, e[362] = MK, e[363] = DK) : DK = e[363];
  const {
    closeContextMenu: Bq,
    surfaceRef: TQ,
    contextMenu: S3,
    isOpen: rSe
  } = OHb(DK);
  j5 && !rSe && G7(!1);
  const [$fe, JU] = VQe(y3);
  $fe !== y3 && (JU(y3), v6(!1));
  let EQ;
  e[364] !== Bq ? (EQ = () => {
    Bq();
  }, e[364] = Bq, e[365] = EQ) : EQ = e[365];
  let zee;
  e[366] !== Bq || e[367] !== y3 ? (zee = [Bq, y3], e[366] = Bq, e[367] = y3, e[368] = zee) : zee = e[368], Aon(EQ, zee);
  const [Hfe, sSe] = VQe(Tue);
  Hfe !== Tue && (sSe(Tue), Tue || v6(!1));
  const Eue = Et === "agent" || Et === "loading" || Et === "empty-state";
  let jre;