function Gg_(e) {
  const t = Ug_(264),
    {
      manage: n,
      hookExecutionLogDetailsEnabled: i,
      workspaceOptions: r,
      selectedScope: s,
      onSelectedScopeChange: o,
      manageScopeMultiselectEnabled: a,
      primitiveDescriptors: c,
      primitiveDescriptorLoadState: l,
      installedPlugins: u,
      installModeByPluginId: h,
      isPluginsLoading: p,
      hasTeam: g,
      teamDisplayName: f,
      workspaceName: v,
      userDisplayName: b,
      selectedTab: y,
      onSelectedTabChange: w,
      onPluginClick: E,
      onOpenPrimitiveSource: x,
      onPublishSkill: A,
      onCopySkillLink: M,
      onSyncSkill: D,
      onUnpublishSkill: L,
      onUninstallPlugin: O,
      skillsBanner: F,
      copyToClipboard: H,
      onBrowse: B,
      onAddPluginFromGitHubRepo: G,
      onAddPluginFromLocalRepo: j,
      onOpenDocsUrl: q,
      searchQuery: z,
      enableGlobalSearch: Y,
      searchContext: Z,
      marketplaceSearchPlugins: X,
      onInstallPlugin: K,
      controlsSlot: Q,
      pinControls: te,
      onConfigureMcpServer: ee
    } = e,
    ne = Y === void 0 ? !1 : Y,
    oe = Z === void 0 ? "manage" : Z,
    ce = z ?? "";
  let le, ue;
  t[0] !== ce ? (ue = ce.trim(), le = ue.toLowerCase(), t[0] = ce, t[1] = le, t[2] = ue) : (le = t[1], ue = t[2]);
  const de = le,
    pe = de !== "",
    fe = ne && pe,
    me = !ne && pe,
    [Ce, ye] = UCo("plugins"),
    ke = y ?? Ce;
  let Re;
  t[3] !== y || t[4] !== w ? (Re = Ro => {
    y === void 0 && ye(Ro), w?.(Ro);
  }, t[3] = y, t[4] = w, t[5] = Re) : Re = t[5];
  const Ne = Re;
  let Ke;
  t[6] !== s.kind || t[7] !== ke ? (Ke = SJi(ke, s.kind), t[6] = s.kind, t[7] = ke, t[8] = Ke) : Ke = t[8];
  const qe = Ke;
  let je;
  t[9] !== ke ? (je = Nqt.find(Ro => Ro.id === ke), t[9] = ke, t[10] = je) : je = t[10];
  const it = je;
  let Ge;
  t[11] !== s ? (Ge = zoe(s), t[11] = s, t[12] = Ge) : Ge = t[12];
  const Xe = Ge;
  let Be;
  t[13] !== Xe ? (Be = new Set(Xe), t[13] = Xe, t[14] = Be) : Be = t[14];
  const dt = Be,
    et = a !== !1;
  let Qe;
  t[15] === Symbol.for("react.memo_cache_sentinel") ? (Qe = {
    groupBy: "status",
    sortBy: "name"
  }, t[15] = Qe) : Qe = t[15];
  const [lt, xe] = UCo(Qe);
  let rt;
  t[16] === Symbol.for("react.memo_cache_sentinel") ? (rt = {
    groupBy: "scope",
    sortBy: "name",
    filterBy: void 0
  }, t[16] = rt) : rt = t[16];
  const [Ue, mt] = UCo(rt);
  let at;
  t[17] !== p || t[18] !== l || t[19] !== ke ? (at = ke === "plugins" ? !!p : (() => {
    const Ro = d5n[ke];
    return Ro === void 0 || l === void 0 ? !1 : !l[Ro];
  })(), t[17] = p, t[18] = l, t[19] = ke, t[20] = at) : at = t[20];
  const Je = at;
  let ht;
  t[21] !== s ? (ht = new Set(xCo(s)), t[21] = s, t[22] = ht) : ht = t[22];
  const Ot = ht;
  let Tt;
  t[23] !== h || t[24] !== s ? (Tt = Ro => (Ro.scope ?? "other") === "plugin" && ACo({
    scope: "plugin",
    pluginId: Ro.pluginId
  }, s, h), t[23] = h, t[24] = s, t[25] = Tt) : Tt = t[25];
  const Wt = Tt;
  let Ht;
  t[26] !== Ot || t[27] !== h || t[28] !== s || t[29] !== dt ? (Ht = (Ro, zl) => {
    const th = Ro.scope ?? "other";
    return th === "plugin" ? Ro.ownerWorkspaceId !== void 0 ? dt.has(Ro.ownerWorkspaceId) && !((uNe(s) || Q0t(s)) && zl?.globalPluginSourceKeys?.has(RJi(Ro)) === !0) : ACo({
      scope: "plugin",
      pluginId: Ro.pluginId
    }, s, h) : th === "project" && Ro.ownerWorkspaceId !== void 0 ? dt.has(Ro.ownerWorkspaceId) : Ot.has(th);
  }, t[26] = Ot, t[27] = h, t[28] = s, t[29] = dt, t[30] = Ht) : Ht = t[30];
  const Pt = Ht;
  let Kt;
  t[31] !== s ? (Kt = xCo(s, {
    forMcp: !0
  }), t[31] = s, t[32] = Kt) : Kt = t[32];
  const gt = Kt;
  let st;
  t[33] !== Ot ? (st = Fg_(Ot), t[33] = Ot, t[34] = st) : st = t[34];
  const tt = st,
    St = s.kind === "user" ? "user" : "all";
  let kt;
  t[35] !== St || t[36] !== tt || t[37] !== Ue.filterBy ? (kt = Ue.filterBy !== void 0 && tt.some(Ro => Ro.value === Ue.filterBy) ? Ue.filterBy : St, t[35] = St, t[36] = tt, t[37] = Ue.filterBy, t[38] = kt) : kt = t[38];
  const bt = kt;
  let Bt;
  e: {
    if (s.kind !== "sources" || !uNe(s)) {
      Bt = $Co;
      break e;
    }
    Bt = bt === "all" || bt === "user" ? fSh : $Co;
  }
  const Xt = Bt;
  let tn, ln;
  t[39] !== tt || t[40] !== Ue.filterBy ? (tn = () => {
    Ue.filterBy === void 0 || tt.some(Ro => Ro.value === Ue.filterBy) || mt(Ro => Ro.filterBy === Ue.filterBy ? {
      ...Ro,
      filterBy: "all"
    } : Ro);
  }, ln = [tt, Ue.filterBy], t[39] = tt, t[40] = Ue.filterBy, t[41] = tn, t[42] = ln) : (tn = t[41], ln = t[42]), $g_(tn, ln);
  let an;
  t[43] !== St ? (an = Ro => {
    mt(zl => {
      const th = zl.filterBy === void 0 && Ro === "user" && Ro === St ? void 0 : Ro;
      return zl.filterBy === th ? zl : {
        ...zl,
        filterBy: th
      };
    });
  }, t[43] = St, t[44] = an) : an = t[44];
  const pn = an;
  let In;
  if (t[45] !== gt || t[46] !== h || t[47] !== n.mcpServers || t[48] !== s || t[49] !== Xe) {
    let Ro;
    t[51] !== gt || t[52] !== h || t[53] !== s || t[54] !== Xe ? (Ro = zl => ACo(zl, s, h, {
      allowedSourceScopes: gt,
      workspaceIds: Xe
    }), t[51] = gt, t[52] = h, t[53] = s, t[54] = Xe, t[55] = Ro) : Ro = t[55], In = n.mcpServers.filter(Ro), t[45] = gt, t[46] = h, t[47] = n.mcpServers, t[48] = s, t[49] = Xe, t[50] = In;
  } else In = t[50];
  const Nn = In;
  let Ln;
  if (t[56] !== de || t[57] !== Nn) {
    e: {
      let Ro;
      t[59] !== de ? (Ro = th => de === "" || th.name.toLowerCase().includes(de), t[59] = de, t[60] = Ro) : Ro = t[60];
      const zl = Nn.filter(Ro);
      if (de === "") {
        Ln = zl;
        break e;
      }
      Ln = uet(zl, de, Zg_);
    }
    t[56] = de, t[57] = Nn, t[58] = Ln;
  } else Ln = t[58];
  const Ni = Ln;
  let Hi;
  if (t[61] !== Wt || t[62] !== n.hooks) {
    let Ro;
    t[64] !== Wt ? (Ro = zl => zl.scope === "plugin" && zl.ownerWorkspaceId === void 0 && Wt(zl), t[64] = Wt, t[65] = Ro) : Ro = t[65], Hi = new Set((n.hooks ?? []).filter(Ro).map(RJi)), t[61] = Wt, t[62] = n.hooks, t[63] = Hi;
  } else Hi = t[63];
  const Qn = Hi;
  let Bn;
  if (t[66] !== Qn || t[67] !== n.hooks || t[68] !== de || t[69] !== Pt) {
    e: {
      let Ro;
      t[71] !== Qn || t[72] !== de || t[73] !== Pt ? (Ro = th => Pt(th, {
        globalPluginSourceKeys: Qn
      }) && (de === "" || th.step.toLowerCase().includes(de) || th.label.toLowerCase().includes(de)), t[71] = Qn, t[72] = de, t[73] = Pt, t[74] = Ro) : Ro = t[74];
      const zl = (n.hooks ?? []).filter(Ro);
      if (de === "") {
        Bn = zl;
        break e;
      }
      Bn = uet(zl, de, Xg_);
    }
    t[66] = Qn, t[67] = n.hooks, t[68] = de, t[69] = Pt, t[70] = Bn;
  } else Bn = t[70];
  const Ti = Bn;
  let cr;
  if (t[75] !== Qn || t[76] !== Wt || t[77] !== n.hookExecutionLog || t[78] !== Pt) {
    const Ro = new Set(Qn);
    let zl;
    t[80] !== Wt ? (zl = th => th.scope === "plugin" && th.ownerWorkspaceId === void 0 && Wt(th), t[80] = Wt, t[81] = zl) : zl = t[81];
    for (const th of (n.hookExecutionLog ?? []).filter(zl).map(RJi)) Ro.add(th);
    cr = (n.hookExecutionLog ?? []).filter(th => Pt(th, {
      globalPluginSourceKeys: Ro
    })), t[75] = Qn, t[76] = Wt, t[77] = n.hookExecutionLog, t[78] = Pt, t[79] = cr;
  } else cr = t[79];
  const _r = cr,
    Qr = r ?? mSh;
  let Dr;
  t[82] !== Qr ? (Dr = new Map(Qr.map(Yg_)), t[82] = Qr, t[83] = Dr) : Dr = t[83];
  const si = Dr,
    Pr = n.mcpAccountCreateEnabled === !0;
  let Tr;
  t[84] !== Pr || t[85] !== Qr || t[86] !== s || t[87] !== ke ? (Tr = ke === "mcps" ? vm_(s, Qr, {
    includeAccount: Pr
  }) : gSh, t[84] = Pr, t[85] = Qr, t[86] = s, t[87] = ke, t[88] = Tr) : Tr = t[88];
  const wr = Tr,
    gs = n.onCreatePrimitive;
  let Er;
  t[89] !== gs ? (Er = Ro => {
    if (Ro.kind === "account") {
      gs("mcp", "dashboard");
      return;
    }
    if (Ro.kind === "user") {
      gs("mcp", "user");
      return;
    }
    gs("mcp", "project", {
      workspaceId: Ro.workspaceId
    });
  }, t[89] = gs, t[90] = Er) : Er = t[90];
  const so = Er;
  let ss;
  e: {
    if (wr.length === 0) {
      ss = void 0;
      break e;
    }
    const [Ro] = wr;
    if (wr.length === 1 && Ro !== void 0) {
      let th;
      t[91] !== so || t[92] !== Ro ? (th = {
        type: "direct",
        onNew: () => so(Ro)
      }, t[91] = so, t[92] = Ro, t[93] = th) : th = t[93], ss = th;
      break e;
    }
    let zl;
    t[94] !== so || t[95] !== wr ? (zl = {
      type: "menu",
      targets: wr,
      onSelect: so
    }, t[94] = so, t[95] = wr, t[96] = zl) : zl = t[96], ss = zl;
  }
  const ra = ss;
  let Vo;
  e: {
    if (s.kind === "workspace") {
      let Ro;
      if (t[97] !== s.id || t[98] !== si) {
        const th = si.get(s.id);
        Ro = Lqt(th?.subtitle, th?.displayName), t[97] = s.id, t[98] = si, t[99] = Ro;
      } else Ro = t[99];
      const zl = Ro;
      if (zl !== void 0) {
        Vo = zl;
        break e;
      }
    }
    if ((s.kind === "workspaces" || s.kind === "sources") && Xe.length > 0) {
      Vo = `${Xe.length} Workspaces`;
      break e;
    }
    Vo = v;
  }
  const li = Vo;
  let gr;
  e: {
    if (ke === "plugins") {
      let th;
      t[100] !== u || t[101] !== me || t[102] !== de ? (th = me ? uet(u.filter(Ha => Ha.displayName.toLowerCase().includes(de)), de, Kg_) : u, t[100] = u, t[101] = me, t[102] = de, t[103] = th) : th = t[103];
      const Mh = th;
      if (Mh.length === 0) {
        let Ha;
        t[104] === Symbol.for("react.memo_cache_sentinel") ? (Ha = [], t[104] = Ha) : Ha = t[104], gr = Ha;
        break e;
      }
      let sh;
      t[105] !== Mh ? (sh = Mh.map(zg_), t[105] = Mh, t[106] = sh) : sh = t[106];
      let Xv;
      t[107] !== sh ? (Xv = [{
        key: "plugins",
        title: "Installed",
        addLabel: "Add",
        removable: !0,
        items: sh
      }], t[107] = sh, t[108] = Xv) : Xv = t[108], gr = Xv;
      break e;
    }
    if (ke === "mcps") {
      let th;
      t[109] === Symbol.for("react.memo_cache_sentinel") ? (th = [], t[109] = th) : th = t[109], gr = th;
      break e;
    }
    if (c === void 0) {
      let th;
      t[110] === Symbol.for("react.memo_cache_sentinel") ? (th = [], t[110] = th) : th = t[110], gr = th;
      break e;
    }
    const Ro = d5n[ke];
    if (Ro === void 0) {
      let th;
      t[111] === Symbol.for("react.memo_cache_sentinel") ? (th = [], t[111] = th) : th = t[111], gr = th;
      break e;
    }
    let zl;
    if (t[112] !== bt || t[113] !== Wt || t[114] !== u || t[115] !== Je || t[116] !== me || t[117] !== Ro || t[118] !== de || t[119] !== c.commands || t[120] !== c.mcps || t[121] !== c.rules || t[122] !== c.skills || t[123] !== c.subagents || t[124] !== Ue.groupBy || t[125] !== Ue.sortBy || t[126] !== li || t[127] !== Xt || t[128] !== s.kind || t[129] !== it?.label || t[130] !== Pt || t[131] !== f) {
      const th = {
          skill: c.skills,
          rule: c.rules,
          subagent: c.subagents,
          mcp: c.mcps,
          command: c.commands
        },
        Mh = Ro === "mcp" ? void 0 : Ro,
        sh = th[Ro];
      let Xv;
      t[133] !== Wt ? (Xv = ir => ir.scope === "plugin" && ir.ownerWorkspaceId === void 0 && Wt(ir), t[133] = Wt, t[134] = Xv) : Xv = t[134];
      const Ha = new Set(sh.filter(Xv).map(RJi)),
        ch = sh.filter(ir => Pt(ir, {
          globalPluginSourceKeys: Ha
        }) && dm_(ir, bt) && (!me || ir.name.toLowerCase().includes(de))),
        tp = `Team ${it?.label ?? ""}`.trim(),
        J_ = me ? uet(ch, de, qg_) : wm_(ch, Ue.sortBy, f, li, tp),
        sk = Ro === "skill" || Ro === "subagent" || Ro === "command",
        ex = !me && !Je && ch.length > 0 ? Xt : void 0;
      let Gg;
      t[135] !== u || t[136] !== sk ? (Gg = sk ? ir => {
        const Hn = Pyh(ir, u);
        if (Hn === void 0) return;
        const Br = Lqt(Hn.displayName, Hn.name);
        return Br === void 0 ? void 0 : {
          key: Hn.id,
          title: Br
        };
      } : void 0, t[135] = u, t[136] = sk, t[137] = Gg) : Gg = t[137], zl = Cm_(J_, Ue.groupBy, f, "", Mh, li, tp, void 0, {
        includeEmptyCreateScopes: ex,
        splitProjectGroupsByWorkspace: s.kind === "workspaces" || s.kind === "sources",
        splitPluginGroupsByPlugin: sk,
        resolvePluginGroup: Gg
      }), t[112] = bt, t[113] = Wt, t[114] = u, t[115] = Je, t[116] = me, t[117] = Ro, t[118] = de, t[119] = c.commands, t[120] = c.mcps, t[121] = c.rules, t[122] = c.skills, t[123] = c.subagents, t[124] = Ue.groupBy, t[125] = Ue.sortBy, t[126] = li, t[127] = Xt, t[128] = s.kind, t[129] = it?.label, t[130] = Pt, t[131] = f, t[132] = zl;
    } else zl = t[132];
    gr = zl;
  }
  const es = gr;
  let Ra;
  t[138] !== u || t[139] !== fe || t[140] !== X || t[141] !== c || t[142] !== Ti || t[143] !== Ni || t[144] !== oe || t[145] !== s || t[146] !== ke || t[147] !== Pt || t[148] !== ue ? (Ra = fe ? Lg_({
    query: ue,
    searchContext: oe,
    selectedTab: ke,
    selectedScope: s,
    sourceMatchesSelectedScope: Pt,
    installedPlugins: u,
    marketplacePlugins: X ?? [],
    primitiveDescriptors: c,
    mcpServers: Ni,
    hooks: Ti
  }) : [], t[138] = u, t[139] = fe, t[140] = X, t[141] = c, t[142] = Ti, t[143] = Ni, t[144] = oe, t[145] = s, t[146] = ke, t[147] = Pt, t[148] = ue, t[149] = Ra) : Ra = t[149];
  const _c = Ra;
  let ji;
  t[150] !== n.onAuthenticateMcp || t[151] !== n.onCancelMcpAuth || t[152] !== ee ? (ji = {
    onAuthenticateMcp: n.onAuthenticateMcp,
    onCancelMcpAuth: n.onCancelMcpAuth,
    onConfigureServer: ee
  }, t[150] = n.onAuthenticateMcp, t[151] = n.onCancelMcpAuth, t[152] = ee, t[153] = ji) : ji = t[153];
  const hr = ji;
  let Gi;
  t[154] !== u ? (Gi = Ro => Pyh(Ro, u), t[154] = u, t[155] = Gi) : Gi = t[155];
  let bs;
  t[156] !== H || t[157] !== n.onDeleteInlinePrimitive || t[158] !== n.onDeletePrimitive || t[159] !== n.onSaveInlinePrimitive || t[160] !== n.onShowTeamRuleInfo || t[161] !== n.onToggleTeamRule || t[162] !== M || t[163] !== K || t[164] !== x || t[165] !== E || t[166] !== A || t[167] !== D || t[168] !== O || t[169] !== L || t[170] !== Gi ? (bs = {
    onPluginClick: E,
    resolvePluginForPrimitive: Gi,
    onOpenPrimitiveSource: x,
    onPublishSkill: A,
    onCopySkillLink: M,
    onSyncSkill: D,
    onUnpublishSkill: L,
    onSaveInlinePrimitive: n.onSaveInlinePrimitive,
    onDeleteInlinePrimitive: n.onDeleteInlinePrimitive,
    onDeletePrimitive: n.onDeletePrimitive,
    onToggleTeamRule: n.onToggleTeamRule,
    onShowTeamRuleInfo: n.onShowTeamRuleInfo,
    onUninstallPlugin: O,
    onInstallPlugin: K,
    copyToClipboard: H
  }, t[156] = H, t[157] = n.onDeleteInlinePrimitive, t[158] = n.onDeletePrimitive, t[159] = n.onSaveInlinePrimitive, t[160] = n.onShowTeamRuleInfo, t[161] = n.onToggleTeamRule, t[162] = M, t[163] = K, t[164] = x, t[165] = E, t[166] = A, t[167] = D, t[168] = O, t[169] = L, t[170] = Gi, t[171] = bs) : bs = t[171];
  const qo = bs;
  let Fa;
  t[172] !== n.onOpenHookConfig ? (Fa = {
    onOpenHookConfig: n.onOpenHookConfig
  }, t[172] = n.onOpenHookConfig, t[173] = Fa) : Fa = t[173];
  const ta = Fa;
  let Ss;
  t[174] !== g || t[175] !== f ? (Ss = g === !0 || f !== void 0 && f.trim().length > 0, t[174] = g, t[175] = f, t[176] = Ss) : Ss = t[176];
  const la = Ss;
  let xn;
  t[177] !== si ? (xn = Ro => si.get(Ro)?.displayName, t[177] = si, t[178] = xn) : xn = t[178];
  const An = 1 + (la ? 1 : 0) + Qr.length;
  let Jn;
  t[179] !== s || t[180] !== xn || t[181] !== An || t[182] !== f || t[183] !== b ? (Jn = mm_(s, {
    userDisplayName: b,
    teamDisplayName: f,
    workspaceDisplayName: xn,
    totalSourceCount: An
  }), t[179] = s, t[180] = xn, t[181] = An, t[182] = f, t[183] = b, t[184] = Jn) : Jn = t[184];
  const or = Jn;
  let $n;
  t[185] !== s ? ($n = ICo(s), t[185] = s, t[186] = $n) : $n = t[186];
  const vi = $n,
    no = ke === "skills" || ke === "agents" || ke === "rules" || ke === "commands";
  let oo;
  t[187] !== s ? (oo = Yhe(s), t[187] = s, t[188] = oo) : oo = t[188];
  const jo = `${ke}:${oo}:${fe}`;
  let qs;
  t[189] !== bt || t[190] !== fe || t[191] !== lt || t[192] !== tt || t[193] !== Ue.groupBy || t[194] !== Ue.sortBy || t[195] !== ke || t[196] !== pn || t[197] !== no ? (qs = fe ? void 0 : ke === "mcps" ? A8(Rpu, {
    groupBy: {
      selectedValue: lt.groupBy,
      setSelectedValue: Ro => xe(zl => ({
        ...zl,
        groupBy: Ro
      })),
      options: cSh
    },
    sortBy: {
      selectedValue: lt.sortBy,
      setSelectedValue: Ro => xe(zl => ({
        ...zl,
        sortBy: Ro
      })),
      options: lSh
    },
    trigger: A8(rp, {
      icon: "funnel-simple",
      variant: "ghost",
      size: "sm",
      "aria-label": "View options"
    })
  }) : no ? A8(Rpu, {
    groupBy: {
      selectedValue: Ue.groupBy,
      setSelectedValue: Ro => mt(zl => ({
        ...zl,
        groupBy: Ro
      })),
      options: uSh
    },
    sortBy: {
      selectedValue: Ue.sortBy,
      setSelectedValue: Ro => mt(zl => ({
        ...zl,
        sortBy: Ro
      })),
      options: dSh
    },
    filterBy: {
      selectedValue: bt,
      setSelectedValue: pn,
      options: tt
    },
    trigger: A8(rp, {
      icon: "funnel-simple",
      variant: "ghost",
      size: "sm",
      "aria-label": "View options"
    })
  }) : void 0, t[189] = bt, t[190] = fe, t[191] = lt, t[192] = tt, t[193] = Ue.groupBy, t[194] = Ue.sortBy, t[195] = ke, t[196] = pn, t[197] = no, t[198] = qs) : qs = t[198];
  let Ba;
  t[199] !== la || t[200] !== et || t[201] !== o || t[202] !== Qr || t[203] !== s || t[204] !== f || t[205] !== vi || t[206] !== or || t[207] !== b ? (Ba = A8(Tg_, {
    triggerLabel: or,
    triggerIconName: vi,
    multiselect: et,
    selectedScope: s,
    onSelectedScopeChange: o,
    userDisplayName: b,
    teamDisplayName: f,
    hasTeam: la,
    repoOptions: Qr
  }), t[199] = la, t[200] = et, t[201] = o, t[202] = Qr, t[203] = s, t[204] = f, t[205] = vi, t[206] = or, t[207] = b, t[208] = Ba) : Ba = t[208];
  let Fc;
  t[209] !== fe ? (Fc = !fe && A8("span", {
    ...dc(gd.controlsDivider),
    "aria-hidden": !0
  }), t[209] = fe, t[210] = Fc) : Fc = t[210];
  let iu;
  t[211] !== fe || t[212] !== s.kind || t[213] !== ke || t[214] !== Ne ? (iu = !fe && Nqt.map(Ro => {
    const zl = Ro.id === ke;
    return SJi(Ro.id, s.kind) ? A8(Ode, {
      variant: "ghost",
      size: "md",
      "data-customize-manage-tab-id": Ro.id,
      onClick: () => Ne(Ro.id),
      "aria-selected": zl || void 0,
      className: dc(gd.tab).className,
      style: zl ? vJi : void 0,
      children: Ro.label
    }, Ro.id) : A8(Zh, {
      content: Ryh(Ro),
      placement: "bottom",
      openDelay: 20,
      closeOnClick: !1,
      children: A8("span", {
        className: dc(gd.tab).className,
        style: vSh,
        "aria-disabled": !0,
        children: A8(Ode, {
          variant: "ghost",
          size: "md",
          "aria-selected": zl || void 0,
          style: zl ? _Sh : HCo,
          children: Ro.label
        })
      })
    }, Ro.id);
  }), t[211] = fe, t[212] = s.kind, t[213] = ke, t[214] = Ne, t[215] = iu) : iu = t[215];
  let gh;
  t[216] !== jo || t[217] !== qs || t[218] !== Ba || t[219] !== Fc || t[220] !== iu ? (gh = BCo(Hyh, {
    depKey: jo,
    rightSticky: qs,
    children: [Ba, Fc, iu]
  }), t[216] = jo, t[217] = qs, t[218] = Ba, t[219] = Fc, t[220] = iu, t[221] = gh) : gh = t[221];
  const Kp = gh;
  let na;
  t[222] !== es ? (na = _Ji(es.filter(Vg_).length), t[222] = es, t[223] = na) : na = t[223];
  const Zc = na;
  let pl;
  t[224] === Symbol.for("react.memo_cache_sentinel") ? (pl = dc(gd.manage), t[224] = pl) : pl = t[224];
  let ia;
  t[225] !== Kp || t[226] !== Q || t[227] !== te ? (ia = Q ? Hg_(Kp, Q) : te ? null : Kp, t[225] = Kp, t[226] = Q, t[227] = te, t[228] = ia) : ia = t[228];
  const Ll = !fe && ke === "skills" ? F : null;
  let om;
  t[229] !== es || t[230] !== ta || t[231] !== i || t[232] !== fe || t[233] !== Je || t[234] !== me || t[235] !== n || t[236] !== hr || t[237] !== ra || t[238] !== lt || t[239] !== G || t[240] !== j || t[241] !== B || t[242] !== gs || t[243] !== q || t[244] !== li || t[245] !== qo || t[246] !== _r || t[247] !== Ti || t[248] !== Ni || t[249] !== Nn || t[250] !== z || t[251] !== _c || t[252] !== s || t[253] !== ke || t[254] !== it || t[255] !== qe || t[256] !== f || t[257] !== ue || t[258] !== Zc ? (om = fe ? A8(Ng_, {
    query: ue,
    sections: _c,
    rowActions: qo,
    mcpActions: hr,
    hookActions: ta,
    onCreatePrimitive: gs
  }) : qe ? ke === "hooks" ? A8(eg_, {
    hooks: Ti,
    isLoading: !!n.isHooksLoading,
    query: (z ?? "").trim(),
    actions: ta,
    log: _r,
    logDetailsEnabled: i,
    onClearLog: n.onClearHookLog === void 0 ? void 0 : () => n.onClearHookLog?.(_r.map(jg_)),
    onOpenConfig: n.onOpenHookConfigForScope !== void 0 && s.kind !== "workspaces" && s.kind !== "sources" ? () => n.onOpenHookConfigForScope?.(s) : void 0,
    onOpenDocsUrl: q
  }) : ke === "mcps" ? A8(_g_, {
    servers: Ni,
    isLoading: n.isMcpLoading,
    groupBy: lt.groupBy,
    sortBy: lt.sortBy,
    teamDisplayName: f,
    workspaceName: li,
    query: (z ?? "").trim(),
    unfilteredServerCount: Nn.length,
    actions: hr,
    createAction: ra,
    onBrowse: B,
    onOpenDocsUrl: q
  }) : es.length === 0 && Je ? A8(PCo, {}) : es.length === 0 && me ? A8(h5n, {
    message: `Nothing in this tab matches "${ue}".`
  }) : es.length === 0 ? (() => {
    const Ro = d5n[ke],
      zl = gm_(s),
      th = Ro !== void 0 && zl !== void 0 ? () => gs(Ro, zl) : void 0;
    return A8(wJi, {
      title: KTe[ke].title,
      description: KTe[ke].description,
      docsUrl: KTe[ke].docsUrl,
      onNew: th,
      onBrowse: B,
      onOpenDocsUrl: q,
      primaryAction: ke === "plugins" && (G !== void 0 || j !== void 0) ? A8(jyh, {
        appearance: "monochrome",
        onBrowse: B,
        onAddPluginFromGitHubRepo: G,
        onAddPluginFromLocalRepo: j
      }) : void 0
    });
  })() : es.map(Ro => A8(qyh, {
    group: Ro,
    actions: qo,
    onBrowse: B,
    onAddPluginFromGitHubRepo: G,
    onAddPluginFromLocalRepo: j,
    onCreatePrimitive: gs,
    visibleLimit: Zc
  }, Ro.key)) : BCo("div", {
    ...dc(gd.empty),
    children: [A8($s, {
      size: "md",
      weight: "medium",
      color: "primary",
      children: `${it?.label ?? "This tab"} aren't available on the ${RCo(s.kind)} scope`
    }), A8($s, {
      size: "sm",
      color: "secondary",
      children: it ? Ryh(it) : ""
    })]
  }), t[229] = es, t[230] = ta, t[231] = i, t[232] = fe, t[233] = Je, t[234] = me, t[235] = n, t[236] = hr, t[237] = ra, t[238] = lt, t[239] = G, t[240] = j, t[241] = B, t[242] = gs, t[243] = q, t[244] = li, t[245] = qo, t[246] = _r, t[247] = Ti, t[248] = Ni, t[249] = Nn, t[250] = z, t[251] = _c, t[252] = s, t[253] = ke, t[254] = it, t[255] = qe, t[256] = f, t[257] = ue, t[258] = Zc, t[259] = om) : om = t[259];
  let am;
  return t[260] !== ia || t[261] !== Ll || t[262] !== om ? (am = BCo("div", {
    ...pl,
    children: [ia, Ll, om]
  }), t[260] = ia, t[261] = Ll, t[262] = om, t[263] = am) : am = t[263], am;
}
function jg_(e) {
  return e.rawId ?? e.id;
}
function Vg_(e) {
  return e.items.length > 0;
}
function qg_(e) {
  return {
    value: e.name
  };
}
function zg_(e) {
  return {
    kind: "plugin",
    id: e.id,
    plugin: e
  };
}
function Kg_(e) {
  return {
    value: e.displayName
  };
}
function Yg_(e) {
  return [e.id, e];
}
function Xg_(e) {
  return {
    value: e.label,
    keywords: [e.step]
  };
}
function Zg_(e) {
  return {
    value: e.name
  };
}
var mSh,
  gSh,
  $Co,
  fSh,
  vSh,
  HCo,
  _Sh,
  Qg_ = W({
    "CustomizeManageView.js"() {
      "use strict";

      I(), mi(), mB(), O7e(), F7e(), Wyh(), p5n(), EJi(), Xyh(), OCo(), Eg_(), Og_(), Bg_(), mSh = [], gSh = [], $Co = [], fSh = ["user"], vSh = {
        display: "inline-flex",
        flexShrink: 0,
        opacity: .4,
        cursor: "not-allowed"
      }, HCo = {
        pointerEvents: "none"
      }, _Sh = {
        ...vJi,
        ...HCo
      };
    }
  });
import { jsx as e1t, jsxs as v5n } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Jg_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ef_() {
  return bSh.root;
}
function tf_(e) {
  const t = Jg_(24),
    {
      plugin: n,
      installCount: i,
      onClick: r
    } = e;
  let s;
  t[0] !== n.publisher?.displayName ? (s = n.publisher?.displayName?.trim(), t[0] = n.publisher?.displayName, t[1] = s) : s = t[1];
  const o = s;
  let a;
  t[2] !== i ? (a = i !== void 0 && i > 0 ? ySh.format(i) : void 0, t[2] = i, t[3] = a) : a = t[3];
  const c = a;
  let l;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (l = dc(ef_()), t[4] = l) : l = t[4];
  const u = l,
    h = u.className,
    p = u.style;
  let g;
  t[5] !== n ? (g = AG(n, 40), t[5] = n, t[6] = g) : g = t[6];
  let f;
  t[7] !== g ? (f = e1t("div", {
    className: "cursor-ui-78zum5 cursor-ui-2lah0s cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-1niwmkg cursor-ui-f2gx5w cursor-ui-1m7fhj7 cursor-ui-1bhy06v cursor-ui-6ikm8r cursor-ui-10wlt62",
    children: g
  }), t[7] = g, t[8] = f) : f = t[8];
  let v;
  t[9] !== n.displayName ? (v = e1t($s, {
    size: "md",
    weight: "medium",
    truncate: !0,
    children: n.displayName
  }), t[9] = n.displayName, t[10] = v) : v = t[10];
  let b;
  t[11] !== n.description ? (b = n.description && e1t($s, {
    size: "sm",
    color: "secondary",
    className: "cursor-ui-6ikm8r cursor-ui-10wlt62 cursor-ui-lyipyv cursor-ui-uxw1ft",
    children: n.description
  }), t[11] = n.description, t[12] = b) : b = t[12];
  let y;
  t[13] !== c || t[14] !== o ? (y = (o || c) && v5n("div", {
    className: "cursor-ui-78zum5 cursor-ui-1q0g3np cursor-ui-1a02dak cursor-ui-6s0dn4 cursor-ui-1dbef6d cursor-ui-1mdx765 cursor-ui-1e4uaio cursor-ui-y5h43f",
    children: [o && v5n("span", {
      className: "cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-11twubx",
      children: [e1t(ki, {
        name: "seal-check",
        size: "sm",
        className: "cursor-ui-2lah0s",
        "aria-hidden": !0
      }), e1t("span", {
        className: "cursor-ui-uxw1ft",
        children: o
      })]
    }), c && v5n("span", {
      className: "cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-11twubx",
      children: [e1t(ki, {
        name: "arrow-down",
        size: "sm",
        className: "cursor-ui-2lah0s",
        "aria-hidden": !0
      }), e1t("span", {
        className: "cursor-ui-uxw1ft",
        children: c
      })]
    })]
  }), t[13] = c, t[14] = o, t[15] = y) : y = t[15];
  let w;
  t[16] !== y || t[17] !== v || t[18] !== b ? (w = v5n("div", {
    className: "cursor-ui-78zum5 cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-dl72j9 cursor-ui-dt5ytf cursor-ui-137clkk cursor-ui-euugli",
    children: [v, b, y]
  }), t[16] = y, t[17] = v, t[18] = b, t[19] = w) : w = t[19];
  let E;
  return t[20] !== r || t[21] !== w || t[22] !== f ? (E = v5n("button", {
    type: "button",
    className: h,
    style: p,
    onClick: r,
    children: [f, w]
  }), t[20] = r, t[21] = w, t[22] = f, t[23] = E) : E = t[23], E;
}
var bSh,
  ySh,
  nf_ = W({
    "DiscoverCard.js"() {
      "use strict";

      I(), mi(), mB(), bSh = {
        root: {
          k1xSpc: "cursor-ui-78zum5",
          kzQI83: "cursor-ui-1c4vz4f",
          kmuXW: "cursor-ui-2lah0s",
          kCS8Yb: "cursor-ui-5z4jtk",
          kXwgrk: "cursor-ui-1q0g3np",
          kGNEyG: "cursor-ui-1cy8zhl",
          kOIVth: "cursor-ui-1oot3zn",
          kLKAdn: "cursor-ui-1gkbk22",
          kpe85a: "cursor-ui-1yraood",
          kGO01o: "cursor-ui-1mdop1q",
          kE3dHu: "cursor-ui-1jpuwqu",
          kEafiO: "cursor-ui-178xt8z",
          kWqL5O: "cursor-ui-s1s249",
          kt9PQ7: "cursor-ui-so031l",
          kZ1KPB: "cursor-ui-e0pwq",
          kPef9Z: "cursor-ui-13fuv20",
          kSWEuD: "cursor-ui-32b0ac",
          kfdmCh: "cursor-ui-1q0q8m5",
          k4WBpm: "cursor-ui-19ypqd9",
          kLZC3w: "cursor-ui-1aeic0j",
          k26BEO: "cursor-ui-141kqco",
          kL6WhQ: "cursor-ui-17fyfba",
          kaZRDh: "cursor-ui-1arpupx",
          kaIpWk: "cursor-ui-1q4ynmn",
          kWkggS: "cursor-ui-1ua6jya cursor-ui-1iuyybk",
          kMwMTN: "cursor-ui-1wd3ewq",
          k9WMMc: "cursor-ui-dpxx8g",
          kkrTdU: "cursor-ui-1ypdohk",
          k5xd4v: "cursor-ui-1bhewko",
          k1ekBW: "cursor-ui-15406qy",
          kIyJzY: "cursor-ui-gdialr",
          kAMwcw: "cursor-ui-6ekqhr",
          k7Eaqz: "cursor-ui-euugli",
          kysU6D: "cursor-ui-jyslct",
          kMv6JI: "cursor-ui-jb2p0i",
          kGuDYH: "cursor-ui-1qlqyl8",
          kKX8nH: "cursor-ui-1t35e8",
          k63SB2: "cursor-ui-1pd3egz",
          kLWn49: "cursor-ui-15bjb6t",
          kMeerF: "cursor-ui-1k57tk5 cursor-ui-4xl6zf",
          k3XXqK: "cursor-ui-1t137rt cursor-ui-9v5kkp",
          kjBf7l: "cursor-ui-1uczgqu cursor-ui-1725o6r",
          kInvED: "cursor-ui-1wfwxd8 cursor-ui-13iak60",
          $$css: !0
        }
      }, ySh = new Intl.NumberFormat(void 0, {
        notation: "compact",
        maximumFractionDigits: 1
      });
    }
  });
import { jsx as Uqt, jsxs as if_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as rf_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as sf_, useState as SSh, useLayoutEffect as of_, useEffect as af_ } from "./react-runtime/react/esm-index-production.js";
function cf_(e) {
  const t = rf_(38),
    {
      plugins: n,
      installedPluginIdSet: i,
      installCountByPluginId: r,
      onPluginClick: s
    } = e,
    o = sf_(null),
    [a, c] = SSh(!1),
    [l, u] = SSh(!1);
  let h;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (h = () => {
    const q = o.current;
    if (!q) return;
    const z = q.scrollWidth - q.clientWidth;
    c(q.scrollLeft > 1), u(q.scrollLeft < z - 1);
  }, t[0] = h) : h = t[0];
  const p = h,
    g = n.length;
  let f;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (f = () => {
    p();
  }, t[1] = f) : f = t[1];
  let v;
  t[2] !== g ? (v = [p, g], t[2] = g, t[3] = v) : v = t[3], of_(f, v);
  let b, y;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (b = () => {
    const q = o.current;
    if (!q) return;
    const z = () => p();
    q.addEventListener("scroll", z, {
      passive: !0
    });
    const Y = new ResizeObserver(() => p());
    return Y.observe(q), () => {
      q.removeEventListener("scroll", z), Y.disconnect();
    };
  }, y = [p], t[4] = b, t[5] = y) : (b = t[4], y = t[5]), af_(b, y);
  let w;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (w = q => {
    const z = o.current;
    if (!z) return;
    const Y = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? !1;
    z.scrollBy({
      left: q * z.clientWidth * kSh,
      behavior: Y ? "auto" : "smooth"
    });
  }, t[6] = w) : w = t[6];
  const E = w;
  let x, A, M;
  if (t[7] !== a || t[8] !== l) {
    x = {
      0: {
        className: "cursor-ui-1n2onr6 cursor-ui-h8yej3 cursor-ui-1cpjm7i cursor-ui-1hmns74 cursor-ui-1y3wzot cursor-ui-hq5o37 cursor-ui-1wlytlt cursor-ui-12maryy cursor-ui-jyez6j cursor-ui-kk1bqk cursor-ui-124lp2h cursor-ui-1de4urk cursor-ui-qfulrc cursor-ui-jnukix cursor-ui-i9wlq6 cursor-ui-1s928wv cursor-ui-1j6awrg cursor-ui-1m1drc7 cursor-ui-nbfe2x cursor-ui-1xrz1ek cursor-ui-itxdhh cursor-ui-2wmc1r cursor-ui-2q1x1w cursor-ui-mf22ne cursor-ui-1hbq0ec cursor-ui-1ikho1h cursor-ui-e7ju4t cursor-ui-1b45uga"
      },
      2: {
        className: "cursor-ui-1n2onr6 cursor-ui-h8yej3 cursor-ui-1cpjm7i cursor-ui-1hmns74 cursor-ui-1y3wzot cursor-ui-hq5o37 cursor-ui-1wlytlt cursor-ui-12maryy cursor-ui-jyez6j cursor-ui-kk1bqk cursor-ui-1de4urk cursor-ui-qfulrc cursor-ui-jnukix cursor-ui-i9wlq6 cursor-ui-1s928wv cursor-ui-1j6awrg cursor-ui-1m1drc7 cursor-ui-nbfe2x cursor-ui-1xrz1ek cursor-ui-itxdhh cursor-ui-2wmc1r cursor-ui-2q1x1w cursor-ui-mf22ne cursor-ui-1hbq0ec cursor-ui-1ikho1h cursor-ui-e7ju4t cursor-ui-1b45uga cursor-ui-fbg1o9"
      },
      1: {
        className: "cursor-ui-1n2onr6 cursor-ui-h8yej3 cursor-ui-1cpjm7i cursor-ui-1hmns74 cursor-ui-1y3wzot cursor-ui-hq5o37 cursor-ui-1wlytlt cursor-ui-12maryy cursor-ui-jyez6j cursor-ui-kk1bqk cursor-ui-124lp2h cursor-ui-1de4urk cursor-ui-qfulrc cursor-ui-jnukix cursor-ui-i9wlq6 cursor-ui-1s928wv cursor-ui-1j6awrg cursor-ui-1m1drc7 cursor-ui-nbfe2x cursor-ui-1xrz1ek cursor-ui-itxdhh cursor-ui-2wmc1r cursor-ui-2q1x1w cursor-ui-1hbq0ec cursor-ui-1ikho1h cursor-ui-e7ju4t cursor-ui-1b45uga cursor-ui-1rw2j67"
      },
      3: {
        className: "cursor-ui-1n2onr6 cursor-ui-h8yej3 cursor-ui-1cpjm7i cursor-ui-1hmns74 cursor-ui-1y3wzot cursor-ui-hq5o37 cursor-ui-1wlytlt cursor-ui-12maryy cursor-ui-jyez6j cursor-ui-kk1bqk cursor-ui-1de4urk cursor-ui-qfulrc cursor-ui-jnukix cursor-ui-i9wlq6 cursor-ui-1s928wv cursor-ui-1j6awrg cursor-ui-1m1drc7 cursor-ui-nbfe2x cursor-ui-1xrz1ek cursor-ui-itxdhh cursor-ui-2wmc1r cursor-ui-2q1x1w cursor-ui-1hbq0ec cursor-ui-1ikho1h cursor-ui-e7ju4t cursor-ui-1b45uga cursor-ui-fbg1o9 cursor-ui-1rw2j67"
      }
    }[!!a << 1 | !!l << 0];
    let q;
    t[12] === Symbol.for("react.memo_cache_sentinel") ? (q = {
      className: "cursor-ui-78zum5 cursor-ui-1q0g3np cursor-ui-1oot3zn cursor-ui-w2csxc cursor-ui-10wlt62 cursor-ui-kcv6ua cursor-ui-g83hb1 cursor-ui-1di6z1p cursor-ui-1rohswg cursor-ui-fk6m8 cursor-ui-jx87ck cursor-ui-1yqm8si"
    }, t[12] = q) : q = t[12], M = q, A = ri("ui-discover-row", a && "ui-discover-row--can-scroll-left", l && "ui-discover-row--can-scroll-right", x.className), t[7] = a, t[8] = l, t[9] = x, t[10] = A, t[11] = M;
  } else x = t[9], A = t[10], M = t[11];
  const D = x.style,
    L = M.className;
  let O;
  t[13] !== M.style ? (O = {
    ...M.style,
    scrollbarWidth: "none"
  }, t[13] = M.style, t[14] = O) : O = t[14];
  let F;
  if (t[15] !== r || t[16] !== i || t[17] !== s || t[18] !== n) {
    let q;
    t[20] !== r || t[21] !== i || t[22] !== s ? (q = z => Uqt(tf_, {
      plugin: z,
      installed: i.has(z.id),
      installCount: r?.get(z.id),
      onClick: s ? () => s(z) : void 0
    }, z.id), t[20] = r, t[21] = i, t[22] = s, t[23] = q) : q = t[23], F = n.map(q), t[15] = r, t[16] = i, t[17] = s, t[18] = n, t[19] = F;
  } else F = t[19];
  let H;
  t[24] !== O || t[25] !== F || t[26] !== M.className ? (H = Uqt("div", {
    ref: o,
    className: L,
    style: O,
    children: F
  }), t[24] = O, t[25] = F, t[26] = M.className, t[27] = H) : H = t[27];
  let B;
  t[28] !== a ? (B = a && Uqt("div", {
    className: "cursor-ui-10l6tqk cursor-ui-wa60dl cursor-ui-htitgo cursor-ui-78zum5 cursor-ui-1cb1t30 cursor-ui-ud0vyx",
    children: Uqt(rp, {
      icon: "chevron-left",
      rounded: !0,
      variant: "secondary",
      size: "md",
      iconSize: "base",
      "aria-label": "Scroll left",
      className: "cursor-ui-f1vpex cursor-ui-1kj6vsg cursor-ui-178xt8z cursor-ui-1lun4ml cursor-ui-so031l cursor-ui-pilrb4 cursor-ui-13fuv20 cursor-ui-18b5jzi cursor-ui-1q0q8m5 cursor-ui-1t7ytsu cursor-ui-1aeic0j cursor-ui-5q6521 cursor-ui-17fyfba cursor-ui-4n2izg cursor-ui-gv0goc cursor-ui-e8b6fs cursor-ui-1i4c3av cursor-ui-1wd3ewq",
      onMouseDown: uf_,
      onClick: () => E(-1)
    })
  }), t[28] = a, t[29] = B) : B = t[29];
  let G;
  t[30] !== l ? (G = l && Uqt("div", {
    className: "cursor-ui-10l6tqk cursor-ui-wa60dl cursor-ui-htitgo cursor-ui-78zum5 cursor-ui-1cb1t30 cursor-ui-1s3hisn",
    children: Uqt(rp, {
      icon: "chevron-right",
      rounded: !0,
      variant: "secondary",
      size: "md",
      iconSize: "base",
      "aria-label": "Scroll right",
      className: "cursor-ui-f1vpex cursor-ui-1kj6vsg cursor-ui-178xt8z cursor-ui-1lun4ml cursor-ui-so031l cursor-ui-pilrb4 cursor-ui-13fuv20 cursor-ui-18b5jzi cursor-ui-1q0q8m5 cursor-ui-1t7ytsu cursor-ui-1aeic0j cursor-ui-5q6521 cursor-ui-17fyfba cursor-ui-4n2izg cursor-ui-gv0goc cursor-ui-e8b6fs cursor-ui-1i4c3av cursor-ui-1wd3ewq",
      onMouseDown: lf_,
      onClick: () => E(1)
    })
  }), t[30] = l, t[31] = G) : G = t[31];
  let j;
  return t[32] !== x.style || t[33] !== H || t[34] !== B || t[35] !== G || t[36] !== A ? (j = if_("div", {
    className: A,
    style: D,
    children: [H, B, G]
  }), t[32] = x.style, t[33] = H, t[34] = B, t[35] = G, t[36] = A, t[37] = j) : j = t[37], j;
}
function lf_(e) {
  return e.preventDefault();
}
function uf_(e) {
  return e.preventDefault();
}
var kSh,
  df_ = W({
    "DiscoverRow.js"() {
      "use strict";

      I(), mi(), nf_(), kSh = .9;
    }
  });
import { jsxs as iit, jsx as Vbe } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as WCo } from "./react-runtime/react/esm-compiler-runtime-production.js";