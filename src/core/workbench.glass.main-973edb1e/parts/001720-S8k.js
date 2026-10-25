function S8k(t) {
  const e = v8k(264),
    {
      manage: n,
      hookExecutionLogDetailsEnabled: i,
      workspaceOptions: r,
      selectedScope: s,
      onSelectedScopeChange: o,
      manageScopeMultiselectEnabled: a,
      primitiveDescriptors: l,
      primitiveDescriptorLoadState: c,
      installedPlugins: u,
      installModeByPluginId: d,
      isPluginsLoading: h,
      hasTeam: p,
      teamDisplayName: f,
      workspaceName: g,
      userDisplayName: _,
      selectedTab: b,
      onSelectedTabChange: y,
      onPluginClick: S,
      onOpenPrimitiveSource: k,
      onPublishSkill: w,
      onCopySkillLink: T,
      onSyncSkill: I,
      onUnpublishSkill: A,
      onUninstallPlugin: P,
      skillsBanner: M,
      copyToClipboard: N,
      onBrowse: O,
      onAddPluginFromGitHubRepo: U,
      onAddPluginFromLocalRepo: j,
      onOpenDocsUrl: $,
      searchQuery: H,
      enableGlobalSearch: W,
      searchContext: z,
      marketplaceSearchPlugins: K,
      onInstallPlugin: G,
      controlsSlot: Y,
      pinControls: Q,
      onConfigureMcpServer: X
    } = t,
    ee = W === void 0 ? !1 : W,
    te = z === void 0 ? "manage" : z,
    ie = H ?? "";
  let re, se;
  e[0] !== ie ? (se = ie.trim(), re = se.toLowerCase(), e[0] = ie, e[1] = re, e[2] = se) : (re = e[1], se = e[2]);
  const oe = re,
    le = oe !== "",
    ce = ee && le,
    ae = !ee && le,
    [de, ue] = Gol("plugins"),
    pe = b ?? de;
  let me;
  e[3] !== b || e[4] !== y ? (me = Or => {
    b === void 0 && ue(Or), y?.(Or);
  }, e[3] = b, e[4] = y, e[5] = me) : me = e[5];
  const fe = me;
  let be;
  e[6] !== s.kind || e[7] !== pe ? (be = Wos(pe, s.kind), e[6] = s.kind, e[7] = pe, e[8] = be) : be = e[8];
  const ge = be;
  let _e;
  e[9] !== pe ? (_e = MAn.find(Or => Or.id === pe), e[9] = pe, e[10] = _e) : _e = e[10];
  const Ee = _e;
  let ye;
  e[11] !== s ? (ye = Dbe(s), e[11] = s, e[12] = ye) : ye = e[12];
  const Te = ye;
  let Ce;
  e[13] !== Te ? (Ce = new Set(Te), e[13] = Te, e[14] = Ce) : Ce = e[14];
  const De = Ce,
    Re = a !== !1;
  let Me;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? (Me = {
    groupBy: "status",
    sortBy: "name"
  }, e[15] = Me) : Me = e[15];
  const [Fe, we] = Gol(Me);
  let $e;
  e[16] === Symbol.for("react.memo_cache_sentinel") ? ($e = {
    groupBy: "scope",
    sortBy: "name",
    filterBy: void 0
  }, e[16] = $e) : $e = e[16];
  const [Le, qe] = Gol($e);
  let Ue;
  e[17] !== h || e[18] !== c || e[19] !== pe ? (Ue = pe === "plugins" ? !!h : (() => {
    const Or = BIi[pe];
    return Or === void 0 || c === void 0 ? !1 : !c[Or];
  })(), e[17] = h, e[18] = c, e[19] = pe, e[20] = Ue) : Ue = e[20];
  const Pe = Ue;
  let Oe;
  e[21] !== s ? (Oe = new Set(Dol(s)), e[21] = s, e[22] = Oe) : Oe = e[22];
  const Je = Oe;
  let it;
  e[23] !== d || e[24] !== s ? (it = Or => (Or.scope ?? "other") === "plugin" && Nol({
    scope: "plugin",
    pluginId: Or.pluginId
  }, s, d), e[23] = d, e[24] = s, e[25] = it) : it = e[25];
  const rt = it;
  let Ke;
  e[26] !== Je || e[27] !== d || e[28] !== s || e[29] !== De ? (Ke = (Or, go) => {
    const $s = Or.scope ?? "other";
    return $s === "plugin" ? Or.ownerWorkspaceId !== void 0 ? De.has(Or.ownerWorkspaceId) && !((rze(s) || DVt(s)) && go?.globalPluginSourceKeys?.has(Zos(Or)) === !0) : Nol({
      scope: "plugin",
      pluginId: Or.pluginId
    }, s, d) : $s === "project" && Or.ownerWorkspaceId !== void 0 ? De.has(Or.ownerWorkspaceId) : Je.has($s);
  }, e[26] = Je, e[27] = d, e[28] = s, e[29] = De, e[30] = Ke) : Ke = e[30];
  const nt = Ke;
  let ze;
  e[31] !== s ? (ze = Dol(s, {
    forMcp: !0
  }), e[31] = s, e[32] = ze) : ze = e[32];
  const ct = ze;
  let ht;
  e[33] !== Je ? (ht = f8k(Je), e[33] = Je, e[34] = ht) : ht = e[34];
  const xe = ht,
    lt = s.kind === "user" ? "user" : "all";
  let He;
  e[35] !== lt || e[36] !== xe || e[37] !== Le.filterBy ? (He = Le.filterBy !== void 0 && xe.some(Or => Or.value === Le.filterBy) ? Le.filterBy : lt, e[35] = lt, e[36] = xe, e[37] = Le.filterBy, e[38] = He) : He = e[38];
  const Ne = He;
  let tt;
  e: {
    if (s.kind !== "sources" || !rze(s)) {
      tt = qol;
      break e;
    }
    tt = Ne === "all" || Ne === "user" ? Umf : qol;
  }
  const ot = tt;
  let gt, pt;
  e[39] !== xe || e[40] !== Le.filterBy ? (gt = () => {
    Le.filterBy === void 0 || xe.some(Or => Or.value === Le.filterBy) || qe(Or => Or.filterBy === Le.filterBy ? {
      ...Or,
      filterBy: "all"
    } : Or);
  }, pt = [xe, Le.filterBy], e[39] = xe, e[40] = Le.filterBy, e[41] = gt, e[42] = pt) : (gt = e[41], pt = e[42]), _8k(gt, pt);
  let mt;
  e[43] !== lt ? (mt = Or => {
    qe(go => {
      const $s = go.filterBy === void 0 && Or === "user" && Or === lt ? void 0 : Or;
      return go.filterBy === $s ? go : {
        ...go,
        filterBy: $s
      };
    });
  }, e[43] = lt, e[44] = mt) : mt = e[44];
  const bt = mt;
  let It;
  if (e[45] !== ct || e[46] !== d || e[47] !== n.mcpServers || e[48] !== s || e[49] !== Te) {
    let Or;
    e[51] !== ct || e[52] !== d || e[53] !== s || e[54] !== Te ? (Or = go => Nol(go, s, d, {
      allowedSourceScopes: ct,
      workspaceIds: Te
    }), e[51] = ct, e[52] = d, e[53] = s, e[54] = Te, e[55] = Or) : Or = e[55], It = n.mcpServers.filter(Or), e[45] = ct, e[46] = d, e[47] = n.mcpServers, e[48] = s, e[49] = Te, e[50] = It;
  } else It = e[50];
  const Et = It;
  let Tt;
  if (e[56] !== oe || e[57] !== Et) {
    e: {
      let Or;
      e[59] !== oe ? (Or = $s => oe === "" || $s.name.toLowerCase().includes(oe), e[59] = oe, e[60] = Or) : Or = e[60];
      const go = Et.filter(Or);
      if (oe === "") {
        Tt = go;
        break e;
      }
      Tt = cot(go, oe, A8k);
    }
    e[56] = oe, e[57] = Et, e[58] = Tt;
  } else Tt = e[58];
  const Gt = Tt;
  let jt;
  if (e[61] !== rt || e[62] !== n.hooks) {
    let Or;
    e[64] !== rt ? (Or = go => go.scope === "plugin" && go.ownerWorkspaceId === void 0 && rt(go), e[64] = rt, e[65] = Or) : Or = e[65], jt = new Set((n.hooks ?? []).filter(Or).map(Zos)), e[61] = rt, e[62] = n.hooks, e[63] = jt;
  } else jt = e[63];
  const Ft = jt;
  let Wt;
  if (e[66] !== Ft || e[67] !== n.hooks || e[68] !== oe || e[69] !== nt) {
    e: {
      let Or;
      e[71] !== Ft || e[72] !== oe || e[73] !== nt ? (Or = $s => nt($s, {
        globalPluginSourceKeys: Ft
      }) && (oe === "" || $s.step.toLowerCase().includes(oe) || $s.label.toLowerCase().includes(oe)), e[71] = Ft, e[72] = oe, e[73] = nt, e[74] = Or) : Or = e[74];
      const go = (n.hooks ?? []).filter(Or);
      if (oe === "") {
        Wt = go;
        break e;
      }
      Wt = cot(go, oe, x8k);
    }
    e[66] = Ft, e[67] = n.hooks, e[68] = oe, e[69] = nt, e[70] = Wt;
  } else Wt = e[70];
  const nn = Wt;
  let tn;
  if (e[75] !== Ft || e[76] !== rt || e[77] !== n.hookExecutionLog || e[78] !== nt) {
    const Or = new Set(Ft);
    let go;
    e[80] !== rt ? (go = $s => $s.scope === "plugin" && $s.ownerWorkspaceId === void 0 && rt($s), e[80] = rt, e[81] = go) : go = e[81];
    for (const $s of (n.hookExecutionLog ?? []).filter(go).map(Zos)) Or.add($s);
    tn = (n.hookExecutionLog ?? []).filter($s => nt($s, {
      globalPluginSourceKeys: Or
    })), e[75] = Ft, e[76] = rt, e[77] = n.hookExecutionLog, e[78] = nt, e[79] = tn;
  } else tn = e[79];
  const gn = tn,
    Tn = r ?? Fmf;
  let In;
  e[82] !== Tn ? (In = new Map(Tn.map(I8k)), e[82] = Tn, e[83] = In) : In = e[83];
  const en = In,
    wn = n.mcpAccountCreateEnabled === !0;
  let fn;
  e[84] !== wn || e[85] !== Tn || e[86] !== s || e[87] !== pe ? (fn = pe === "mcps" ? YBk(s, Tn, {
    includeAccount: wn
  }) : Bmf, e[84] = wn, e[85] = Tn, e[86] = s, e[87] = pe, e[88] = fn) : fn = e[88];
  const xn = fn,
    di = n.onCreatePrimitive;
  let Vn;
  e[89] !== di ? (Vn = Or => {
    if (Or.kind === "account") {
      di("mcp", "dashboard");
      return;
    }
    if (Or.kind === "user") {
      di("mcp", "user");
      return;
    }
    di("mcp", "project", {
      workspaceId: Or.workspaceId
    });
  }, e[89] = di, e[90] = Vn) : Vn = e[90];
  const Ti = Vn;
  let hi;
  e: {
    if (xn.length === 0) {
      hi = void 0;
      break e;
    }
    const [Or] = xn;
    if (xn.length === 1 && Or !== void 0) {
      let $s;
      e[91] !== Ti || e[92] !== Or ? ($s = {
        type: "direct",
        onNew: () => Ti(Or)
      }, e[91] = Ti, e[92] = Or, e[93] = $s) : $s = e[93], hi = $s;
      break e;
    }
    let go;
    e[94] !== Ti || e[95] !== xn ? (go = {
      type: "menu",
      targets: xn,
      onSelect: Ti
    }, e[94] = Ti, e[95] = xn, e[96] = go) : go = e[96], hi = go;
  }
  const Ai = hi;
  let Ci;
  e: {
    if (s.kind === "workspace") {
      let Or;
      if (e[97] !== s.id || e[98] !== en) {
        const $s = en.get(s.id);
        Or = PAn($s?.subtitle, $s?.displayName), e[97] = s.id, e[98] = en, e[99] = Or;
      } else Or = e[99];
      const go = Or;
      if (go !== void 0) {
        Ci = go;
        break e;
      }
    }
    if ((s.kind === "workspaces" || s.kind === "sources") && Te.length > 0) {
      Ci = `${Te.length} Workspaces`;
      break e;
    }
    Ci = g;
  }
  const un = Ci;
  let Ln;
  e: {
    if (pe === "plugins") {
      let $s;
      e[100] !== u || e[101] !== ae || e[102] !== oe ? ($s = ae ? cot(u.filter(Zs => Zs.displayName.toLowerCase().includes(oe)), oe, E8k) : u, e[100] = u, e[101] = ae, e[102] = oe, e[103] = $s) : $s = e[103];
      const ha = $s;
      if (ha.length === 0) {
        let Zs;
        e[104] === Symbol.for("react.memo_cache_sentinel") ? (Zs = [], e[104] = Zs) : Zs = e[104], Ln = Zs;
        break e;
      }
      let Jo;
      e[105] !== ha ? (Jo = ha.map(T8k), e[105] = ha, e[106] = Jo) : Jo = e[106];
      let Ol;
      e[107] !== Jo ? (Ol = [{
        key: "plugins",
        title: "Installed",
        addLabel: "Add",
        removable: !0,
        items: Jo
      }], e[107] = Jo, e[108] = Ol) : Ol = e[108], Ln = Ol;
      break e;
    }
    if (pe === "mcps") {
      let $s;
      e[109] === Symbol.for("react.memo_cache_sentinel") ? ($s = [], e[109] = $s) : $s = e[109], Ln = $s;
      break e;
    }
    if (l === void 0) {
      let $s;
      e[110] === Symbol.for("react.memo_cache_sentinel") ? ($s = [], e[110] = $s) : $s = e[110], Ln = $s;
      break e;
    }
    const Or = BIi[pe];
    if (Or === void 0) {
      let $s;
      e[111] === Symbol.for("react.memo_cache_sentinel") ? ($s = [], e[111] = $s) : $s = e[111], Ln = $s;
      break e;
    }
    let go;
    if (e[112] !== Ne || e[113] !== rt || e[114] !== u || e[115] !== Pe || e[116] !== ae || e[117] !== Or || e[118] !== oe || e[119] !== l.commands || e[120] !== l.mcps || e[121] !== l.rules || e[122] !== l.skills || e[123] !== l.subagents || e[124] !== Le.groupBy || e[125] !== Le.sortBy || e[126] !== un || e[127] !== ot || e[128] !== s.kind || e[129] !== Ee?.label || e[130] !== nt || e[131] !== f) {
      const $s = {
          skill: l.skills,
          rule: l.rules,
          subagent: l.subagents,
          mcp: l.mcps,
          command: l.commands
        },
        ha = Or === "mcp" ? void 0 : Or,
        Jo = $s[Or];
      let Ol;
      e[133] !== rt ? (Ol = Fi => Fi.scope === "plugin" && Fi.ownerWorkspaceId === void 0 && rt(Fi), e[133] = rt, e[134] = Ol) : Ol = e[134];
      const Zs = new Set(Jo.filter(Ol).map(Zos)),
        io = Jo.filter(Fi => nt(Fi, {
          globalPluginSourceKeys: Zs
        }) && WBk(Fi, Ne) && (!ae || Fi.name.toLowerCase().includes(oe))),
        Yo = `Team ${Ee?.label ?? ""}`.trim(),
        nc = ae ? cot(io, oe, C8k) : t7k(io, Le.sortBy, f, un, Yo),
        wo = Or === "skill" || Or === "subagent" || Or === "command",
        bl = !ae && !Pe && io.length > 0 ? ot : void 0;
      let hl;
      e[135] !== u || e[136] !== wo ? (hl = wo ? Fi => {
        const Kn = nmf(Fi, u);
        if (Kn === void 0) return;
        const dr = PAn(Kn.displayName, Kn.name);
        return dr === void 0 ? void 0 : {
          key: Kn.id,
          title: dr
        };
      } : void 0, e[135] = u, e[136] = wo, e[137] = hl) : hl = e[137], go = n7k(nc, Le.groupBy, f, "", ha, un, Yo, void 0, {
        includeEmptyCreateScopes: bl,
        splitProjectGroupsByWorkspace: s.kind === "workspaces" || s.kind === "sources",
        splitPluginGroupsByPlugin: wo,
        resolvePluginGroup: hl
      }), e[112] = Ne, e[113] = rt, e[114] = u, e[115] = Pe, e[116] = ae, e[117] = Or, e[118] = oe, e[119] = l.commands, e[120] = l.mcps, e[121] = l.rules, e[122] = l.skills, e[123] = l.subagents, e[124] = Le.groupBy, e[125] = Le.sortBy, e[126] = un, e[127] = ot, e[128] = s.kind, e[129] = Ee?.label, e[130] = nt, e[131] = f, e[132] = go;
    } else go = e[132];
    Ln = go;
  }
  const Jn = Ln;
  let Pi;
  e[138] !== u || e[139] !== ce || e[140] !== K || e[141] !== l || e[142] !== nn || e[143] !== Gt || e[144] !== te || e[145] !== s || e[146] !== pe || e[147] !== nt || e[148] !== se ? (Pi = ce ? h8k({
    query: se,
    searchContext: te,
    selectedTab: pe,
    selectedScope: s,
    sourceMatchesSelectedScope: nt,
    installedPlugins: u,
    marketplacePlugins: K ?? [],
    primitiveDescriptors: l,
    mcpServers: Gt,
    hooks: nn
  }) : [], e[138] = u, e[139] = ce, e[140] = K, e[141] = l, e[142] = nn, e[143] = Gt, e[144] = te, e[145] = s, e[146] = pe, e[147] = nt, e[148] = se, e[149] = Pi) : Pi = e[149];
  const Mi = Pi;
  let $n;
  e[150] !== n.onAuthenticateMcp || e[151] !== n.onCancelMcpAuth || e[152] !== X ? ($n = {
    onAuthenticateMcp: n.onAuthenticateMcp,
    onCancelMcpAuth: n.onCancelMcpAuth,
    onConfigureServer: X
  }, e[150] = n.onAuthenticateMcp, e[151] = n.onCancelMcpAuth, e[152] = X, e[153] = $n) : $n = e[153];
  const Nn = $n;
  let Gn;
  e[154] !== u ? (Gn = Or => nmf(Or, u), e[154] = u, e[155] = Gn) : Gn = e[155];
  let Ei;
  e[156] !== N || e[157] !== n.onDeleteInlinePrimitive || e[158] !== n.onDeletePrimitive || e[159] !== n.onSaveInlinePrimitive || e[160] !== n.onShowTeamRuleInfo || e[161] !== n.onToggleTeamRule || e[162] !== T || e[163] !== G || e[164] !== k || e[165] !== S || e[166] !== w || e[167] !== I || e[168] !== P || e[169] !== A || e[170] !== Gn ? (Ei = {
    onPluginClick: S,
    resolvePluginForPrimitive: Gn,
    onOpenPrimitiveSource: k,
    onPublishSkill: w,
    onCopySkillLink: T,
    onSyncSkill: I,
    onUnpublishSkill: A,
    onSaveInlinePrimitive: n.onSaveInlinePrimitive,
    onDeleteInlinePrimitive: n.onDeleteInlinePrimitive,
    onDeletePrimitive: n.onDeletePrimitive,
    onToggleTeamRule: n.onToggleTeamRule,
    onShowTeamRuleInfo: n.onShowTeamRuleInfo,
    onUninstallPlugin: P,
    onInstallPlugin: G,
    copyToClipboard: N
  }, e[156] = N, e[157] = n.onDeleteInlinePrimitive, e[158] = n.onDeletePrimitive, e[159] = n.onSaveInlinePrimitive, e[160] = n.onShowTeamRuleInfo, e[161] = n.onToggleTeamRule, e[162] = T, e[163] = G, e[164] = k, e[165] = S, e[166] = w, e[167] = I, e[168] = P, e[169] = A, e[170] = Gn, e[171] = Ei) : Ei = e[171];
  const Pn = Ei;
  let An;
  e[172] !== n.onOpenHookConfig ? (An = {
    onOpenHookConfig: n.onOpenHookConfig
  }, e[172] = n.onOpenHookConfig, e[173] = An) : An = e[173];
  const zn = An;
  let kn;
  e[174] !== p || e[175] !== f ? (kn = p === !0 || f !== void 0 && f.trim().length > 0, e[174] = p, e[175] = f, e[176] = kn) : kn = e[176];
  const Di = kn;
  let on;
  e[177] !== en ? (on = Or => en.get(Or)?.displayName, e[177] = en, e[178] = on) : on = e[178];
  const Xt = 1 + (Di ? 1 : 0) + Tn.length;
  let vn;
  e[179] !== s || e[180] !== on || e[181] !== Xt || e[182] !== f || e[183] !== _ ? (vn = zBk(s, {
    userDisplayName: _,
    teamDisplayName: f,
    workspaceDisplayName: on,
    totalSourceCount: Xt
  }), e[179] = s, e[180] = on, e[181] = Xt, e[182] = f, e[183] = _, e[184] = vn) : vn = e[184];
  const Hn = vn;
  let Rn;
  e[185] !== s ? (Rn = Mol(s), e[185] = s, e[186] = Rn) : Rn = e[186];
  const Bn = Rn,
    Hi = pe === "skills" || pe === "agents" || pe === "rules" || pe === "commands";
  let vi;
  e[187] !== s ? (vi = OCe(s), e[187] = s, e[188] = vi) : vi = e[188];
  const nr = `${pe}:${vi}:${ce}`;
  let $i;
  e[189] !== Ne || e[190] !== ce || e[191] !== Fe || e[192] !== xe || e[193] !== Le.groupBy || e[194] !== Le.sortBy || e[195] !== pe || e[196] !== bt || e[197] !== Hi ? ($i = ce ? void 0 : pe === "mcps" ? vV(sDa, {
    groupBy: {
      selectedValue: Fe.groupBy,
      setSelectedValue: Or => we(go => ({
        ...go,
        groupBy: Or
      })),
      options: Pmf
    },
    sortBy: {
      selectedValue: Fe.sortBy,
      setSelectedValue: Or => we(go => ({
        ...go,
        sortBy: Or
      })),
      options: Mmf
    },
    trigger: vV(co, {
      icon: "funnel-simple",
      variant: "ghost",
      size: "sm",
      "aria-label": "View options"
    })
  }) : Hi ? vV(sDa, {
    groupBy: {
      selectedValue: Le.groupBy,
      setSelectedValue: Or => qe(go => ({
        ...go,
        groupBy: Or
      })),
      options: Dmf
    },
    sortBy: {
      selectedValue: Le.sortBy,
      setSelectedValue: Or => qe(go => ({
        ...go,
        sortBy: Or
      })),
      options: Nmf
    },
    filterBy: {
      selectedValue: Ne,
      setSelectedValue: bt,
      options: xe
    },
    trigger: vV(co, {
      icon: "funnel-simple",
      variant: "ghost",
      size: "sm",
      "aria-label": "View options"
    })
  }) : void 0, e[189] = Ne, e[190] = ce, e[191] = Fe, e[192] = xe, e[193] = Le.groupBy, e[194] = Le.sortBy, e[195] = pe, e[196] = bt, e[197] = Hi, e[198] = $i) : $i = e[198];
  let mi;
  e[199] !== Di || e[200] !== Re || e[201] !== o || e[202] !== Tn || e[203] !== s || e[204] !== f || e[205] !== Bn || e[206] !== Hn || e[207] !== _ ? (mi = vV(i8k, {
    triggerLabel: Hn,
    triggerIconName: Bn,
    multiselect: Re,
    selectedScope: s,
    onSelectedScopeChange: o,
    userDisplayName: _,
    teamDisplayName: f,
    hasTeam: Di,
    repoOptions: Tn
  }), e[199] = Di, e[200] = Re, e[201] = o, e[202] = Tn, e[203] = s, e[204] = f, e[205] = Bn, e[206] = Hn, e[207] = _, e[208] = mi) : mi = e[208];
  let _r;
  e[209] !== ce ? (_r = !ce && vV("span", {
    ...Cc(Kh.controlsDivider),
    "aria-hidden": !0
  }), e[209] = ce, e[210] = _r) : _r = e[210];
  let rs;
  e[211] !== ce || e[212] !== s.kind || e[213] !== pe || e[214] !== fe ? (rs = !ce && MAn.map(Or => {
    const go = Or.id === pe;
    return Wos(Or.id, s.kind) ? vV(DD, {
      variant: "ghost",
      size: "md",
      "data-customize-manage-tab-id": Or.id,
      onClick: () => fe(Or.id),
      "aria-selected": go || void 0,
      className: Cc(Kh.tab).className,
      style: go ? Uos : void 0,
      children: Or.label
    }, Or.id) : vV(Cs, {
      content: Jpf(Or),
      placement: "bottom",
      openDelay: 20,
      closeOnClick: !1,
      children: vV("span", {
        className: Cc(Kh.tab).className,
        style: jmf,
        "aria-disabled": !0,
        children: vV(DD, {
          variant: "ghost",
          size: "md",
          "aria-selected": go || void 0,
          style: go ? $mf : zol,
          children: Or.label
        })
      })
    }, Or.id);
  }), e[211] = ce, e[212] = s.kind, e[213] = pe, e[214] = fe, e[215] = rs) : rs = e[215];
  let As;
  e[216] !== nr || e[217] !== $i || e[218] !== mi || e[219] !== _r || e[220] !== rs ? (As = Wol(umf, {
    depKey: nr,
    rightSticky: $i,
    children: [mi, _r, rs]
  }), e[216] = nr, e[217] = $i, e[218] = mi, e[219] = _r, e[220] = rs, e[221] = As) : As = e[221];
  const Wr = As;
  let Ji;
  e[222] !== Jn ? (Ji = jos(Jn.filter(w8k).length), e[222] = Jn, e[223] = Ji) : Ji = e[223];
  const gs = Ji;
  let zs;
  e[224] === Symbol.for("react.memo_cache_sentinel") ? (zs = Cc(Kh.manage), e[224] = zs) : zs = e[224];
  let Jr;
  e[225] !== Wr || e[226] !== Y || e[227] !== Q ? (Jr = Y ? b8k(Wr, Y) : Q ? null : Wr, e[225] = Wr, e[226] = Y, e[227] = Q, e[228] = Jr) : Jr = e[228];
  const mo = !ce && pe === "skills" ? M : null;
  let ml;
  e[229] !== Jn || e[230] !== zn || e[231] !== i || e[232] !== ce || e[233] !== Pe || e[234] !== ae || e[235] !== n || e[236] !== Nn || e[237] !== Ai || e[238] !== Fe || e[239] !== U || e[240] !== j || e[241] !== O || e[242] !== di || e[243] !== $ || e[244] !== un || e[245] !== Pn || e[246] !== gn || e[247] !== nn || e[248] !== Gt || e[249] !== Et || e[250] !== H || e[251] !== Mi || e[252] !== s || e[253] !== pe || e[254] !== Ee || e[255] !== ge || e[256] !== f || e[257] !== se || e[258] !== gs ? (ml = ce ? vV(p8k, {
    query: se,
    sections: Mi,
    rowActions: Pn,
    mcpActions: Nn,
    hookActions: zn,
    onCreatePrimitive: di
  }) : ge ? pe === "hooks" ? vV(M7k, {
    hooks: nn,
    isLoading: !!n.isHooksLoading,
    query: (H ?? "").trim(),
    actions: zn,
    log: gn,
    logDetailsEnabled: i,
    onClearLog: n.onClearHookLog === void 0 ? void 0 : () => n.onClearHookLog?.(gn.map(k8k)),
    onOpenConfig: n.onOpenHookConfigForScope !== void 0 && s.kind !== "workspaces" && s.kind !== "sources" ? () => n.onOpenHookConfigForScope?.(s) : void 0,
    onOpenDocsUrl: $
  }) : pe === "mcps" ? vV(X7k, {
    servers: Gt,
    isLoading: n.isMcpLoading,
    groupBy: Fe.groupBy,
    sortBy: Fe.sortBy,
    teamDisplayName: f,
    workspaceName: un,
    query: (H ?? "").trim(),
    unfilteredServerCount: Et.length,
    actions: Nn,
    createAction: Ai,
    onBrowse: O,
    onOpenDocsUrl: $
  }) : Jn.length === 0 && Pe ? vV(Bol, {}) : Jn.length === 0 && ae ? vV(UIi, {
    message: `Nothing in this tab matches "${se}".`
  }) : Jn.length === 0 ? (() => {
    const Or = BIi[pe],
      go = VBk(s),
      $s = Or !== void 0 && go !== void 0 ? () => di(Or, go) : void 0;
    return vV(qos, {
      title: m4e[pe].title,
      description: m4e[pe].description,
      docsUrl: m4e[pe].docsUrl,
      onNew: $s,
      onBrowse: O,
      onOpenDocsUrl: $,
      primaryAction: pe === "plugins" && (U !== void 0 || j !== void 0) ? vV(pmf, {
        appearance: "monochrome",
        onBrowse: O,
        onAddPluginFromGitHubRepo: U,
        onAddPluginFromLocalRepo: j
      }) : void 0
    });
  })() : Jn.map(Or => vV(fmf, {
    group: Or,
    actions: Pn,
    onBrowse: O,
    onAddPluginFromGitHubRepo: U,
    onAddPluginFromLocalRepo: j,
    onCreatePrimitive: di,
    visibleLimit: gs
  }, Or.key)) : Wol("div", {
    ...Cc(Kh.empty),
    children: [vV(Jt, {
      size: "md",
      weight: "medium",
      color: "primary",
      children: `${Ee?.label ?? "This tab"} aren't available on the ${Lol(s.kind)} scope`
    }), vV(Jt, {
      size: "sm",
      color: "secondary",
      children: Ee ? Jpf(Ee) : ""
    })]
  }), e[229] = Jn, e[230] = zn, e[231] = i, e[232] = ce, e[233] = Pe, e[234] = ae, e[235] = n, e[236] = Nn, e[237] = Ai, e[238] = Fe, e[239] = U, e[240] = j, e[241] = O, e[242] = di, e[243] = $, e[244] = un, e[245] = Pn, e[246] = gn, e[247] = nn, e[248] = Gt, e[249] = Et, e[250] = H, e[251] = Mi, e[252] = s, e[253] = pe, e[254] = Ee, e[255] = ge, e[256] = f, e[257] = se, e[258] = gs, e[259] = ml) : ml = e[259];
  let Pa;
  return e[260] !== Jr || e[261] !== mo || e[262] !== ml ? (Pa = Wol("div", {
    ...zs,
    children: [Jr, mo, ml]
  }), e[260] = Jr, e[261] = mo, e[262] = ml, e[263] = Pa) : Pa = e[263], Pa;
}
function k8k(t) {
  return t.rawId ?? t.id;
}
function w8k(t) {
  return t.items.length > 0;
}
function C8k(t) {
  return {
    value: t.name
  };
}
function T8k(t) {
  return {
    kind: "plugin",
    id: t.id,
    plugin: t
  };
}
function E8k(t) {
  return {
    value: t.displayName
  };
}
function I8k(t) {
  return [t.id, t];
}
function x8k(t) {
  return {
    value: t.label,
    keywords: [t.step]
  };
}
function A8k(t) {
  return {
    value: t.name
  };
}
var Fmf,
  Bmf,
  qol,
  Umf,
  jmf,
  zol,
  $mf,
  R8k = L({
    "CustomizeManageView.js"() {
      "use strict";

      E(), Rt(), H4(), Nat(), Lat(), dmf(), jIi(), Kos(), bmf(), $ol(), r8k(), m8k(), g8k(), Fmf = [], Bmf = [], qol = [], Umf = ["user"], jmf = {
        display: "inline-flex",
        flexShrink: 0,
        opacity: .4,
        cursor: "not-allowed"
      }, zol = {
        pointerEvents: "none"
      }, $mf = {
        ...Uos,
        ...zol
      };
    }
  });
import { jsx as LVt, jsxs as GIi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as P8k } from "./react-runtime/react/esm-compiler-runtime-production.js";
function M8k() {
  return Hmf.root;
}
function D8k(t) {
  const e = P8k(24),
    {
      plugin: n,
      installCount: i,
      onClick: r
    } = t;
  let s;
  e[0] !== n.publisher?.displayName ? (s = n.publisher?.displayName?.trim(), e[0] = n.publisher?.displayName, e[1] = s) : s = e[1];
  const o = s;
  let a;
  e[2] !== i ? (a = i !== void 0 && i > 0 ? Wmf.format(i) : void 0, e[2] = i, e[3] = a) : a = e[3];
  const l = a;
  let c;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (c = Cc(M8k()), e[4] = c) : c = e[4];
  const u = c,
    d = u.className,
    h = u.style;
  let p;
  e[5] !== n ? (p = Z8(n, 40), e[5] = n, e[6] = p) : p = e[6];
  let f;
  e[7] !== p ? (f = LVt("div", {
    className: "cursor-ui-78zum5 cursor-ui-2lah0s cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-1niwmkg cursor-ui-f2gx5w cursor-ui-1m7fhj7 cursor-ui-1bhy06v cursor-ui-6ikm8r cursor-ui-10wlt62",
    children: p
  }), e[7] = p, e[8] = f) : f = e[8];
  let g;
  e[9] !== n.displayName ? (g = LVt(Jt, {
    size: "md",
    weight: "medium",
    truncate: !0,
    children: n.displayName
  }), e[9] = n.displayName, e[10] = g) : g = e[10];
  let _;
  e[11] !== n.description ? (_ = n.description && LVt(Jt, {
    size: "sm",
    color: "secondary",
    className: "cursor-ui-6ikm8r cursor-ui-10wlt62 cursor-ui-lyipyv cursor-ui-uxw1ft",
    children: n.description
  }), e[11] = n.description, e[12] = _) : _ = e[12];
  let b;
  e[13] !== l || e[14] !== o ? (b = (o || l) && GIi("div", {
    className: "cursor-ui-78zum5 cursor-ui-1q0g3np cursor-ui-1a02dak cursor-ui-6s0dn4 cursor-ui-1dbef6d cursor-ui-1mdx765 cursor-ui-1e4uaio cursor-ui-y5h43f",
    children: [o && GIi("span", {
      className: "cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-11twubx",
      children: [LVt($t, {
        name: "seal-check",
        size: "sm",
        className: "cursor-ui-2lah0s",
        "aria-hidden": !0
      }), LVt("span", {
        className: "cursor-ui-uxw1ft",
        children: o
      })]
    }), l && GIi("span", {
      className: "cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-11twubx",
      children: [LVt($t, {
        name: "arrow-down",
        size: "sm",
        className: "cursor-ui-2lah0s",
        "aria-hidden": !0
      }), LVt("span", {
        className: "cursor-ui-uxw1ft",
        children: l
      })]
    })]
  }), e[13] = l, e[14] = o, e[15] = b) : b = e[15];
  let y;
  e[16] !== b || e[17] !== g || e[18] !== _ ? (y = GIi("div", {
    className: "cursor-ui-78zum5 cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-dl72j9 cursor-ui-dt5ytf cursor-ui-137clkk cursor-ui-euugli",
    children: [g, _, b]
  }), e[16] = b, e[17] = g, e[18] = _, e[19] = y) : y = e[19];
  let S;
  return e[20] !== r || e[21] !== y || e[22] !== f ? (S = GIi("button", {
    type: "button",
    className: d,
    style: h,
    onClick: r,
    children: [f, y]
  }), e[20] = r, e[21] = y, e[22] = f, e[23] = S) : S = e[23], S;
}
var Hmf,
  Wmf,
  N8k = L({
    "DiscoverCard.js"() {
      "use strict";

      E(), Rt(), H4(), Hmf = {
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
      }, Wmf = new Intl.NumberFormat(void 0, {
        notation: "compact",
        maximumFractionDigits: 1
      });
    }
  });
import { jsx as OAn, jsxs as L8k } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as O8k } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as F8k, useState as Gmf, useLayoutEffect as B8k, useEffect as U8k } from "./react-runtime/react/esm-index-production.js";
function j8k(t) {
  const e = O8k(38),
    {
      plugins: n,
      installedPluginIdSet: i,
      installCountByPluginId: r,
      onPluginClick: s
    } = t,
    o = F8k(null),
    [a, l] = Gmf(!1),
    [c, u] = Gmf(!1);
  let d;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (d = () => {
    const $ = o.current;
    if (!$) return;
    const H = $.scrollWidth - $.clientWidth;
    l($.scrollLeft > 1), u($.scrollLeft < H - 1);
  }, e[0] = d) : d = e[0];
  const h = d,
    p = n.length;
  let f;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (f = () => {
    h();
  }, e[1] = f) : f = e[1];
  let g;
  e[2] !== p ? (g = [h, p], e[2] = p, e[3] = g) : g = e[3], B8k(f, g);
  let _, b;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (_ = () => {
    const $ = o.current;
    if (!$) return;
    const H = () => h();
    $.addEventListener("scroll", H, {
      passive: !0
    });
    const W = new ResizeObserver(() => h());
    return W.observe($), () => {
      $.removeEventListener("scroll", H), W.disconnect();
    };
  }, b = [h], e[4] = _, e[5] = b) : (_ = e[4], b = e[5]), U8k(_, b);
  let y;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (y = $ => {
    const H = o.current;
    if (!H) return;
    const W = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? !1;
    H.scrollBy({
      left: $ * H.clientWidth * qmf,
      behavior: W ? "auto" : "smooth"
    });
  }, e[6] = y) : y = e[6];
  const S = y;
  let k, w, T;
  if (e[7] !== a || e[8] !== c) {
    k = {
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
    }[!!a << 1 | !!c << 0];
    let $;
    e[12] === Symbol.for("react.memo_cache_sentinel") ? ($ = {
      className: "cursor-ui-78zum5 cursor-ui-1q0g3np cursor-ui-1oot3zn cursor-ui-w2csxc cursor-ui-10wlt62 cursor-ui-kcv6ua cursor-ui-g83hb1 cursor-ui-1di6z1p cursor-ui-1rohswg cursor-ui-fk6m8 cursor-ui-jx87ck cursor-ui-1yqm8si"
    }, e[12] = $) : $ = e[12], T = $, w = pi("ui-discover-row", a && "ui-discover-row--can-scroll-left", c && "ui-discover-row--can-scroll-right", k.className), e[7] = a, e[8] = c, e[9] = k, e[10] = w, e[11] = T;
  } else k = e[9], w = e[10], T = e[11];
  const I = k.style,
    A = T.className;
  let P;
  e[13] !== T.style ? (P = {
    ...T.style,
    scrollbarWidth: "none"
  }, e[13] = T.style, e[14] = P) : P = e[14];
  let M;
  if (e[15] !== r || e[16] !== i || e[17] !== s || e[18] !== n) {
    let $;
    e[20] !== r || e[21] !== i || e[22] !== s ? ($ = H => OAn(D8k, {
      plugin: H,
      installed: i.has(H.id),
      installCount: r?.get(H.id),
      onClick: s ? () => s(H) : void 0
    }, H.id), e[20] = r, e[21] = i, e[22] = s, e[23] = $) : $ = e[23], M = n.map($), e[15] = r, e[16] = i, e[17] = s, e[18] = n, e[19] = M;
  } else M = e[19];
  let N;
  e[24] !== P || e[25] !== M || e[26] !== T.className ? (N = OAn("div", {
    ref: o,
    className: A,
    style: P,
    children: M
  }), e[24] = P, e[25] = M, e[26] = T.className, e[27] = N) : N = e[27];
  let O;
  e[28] !== a ? (O = a && OAn("div", {
    className: "cursor-ui-10l6tqk cursor-ui-wa60dl cursor-ui-htitgo cursor-ui-78zum5 cursor-ui-1cb1t30 cursor-ui-ud0vyx",
    children: OAn(co, {
      icon: "chevron-left",
      rounded: !0,
      variant: "secondary",
      size: "md",
      iconSize: "base",
      "aria-label": "Scroll left",
      className: "cursor-ui-f1vpex cursor-ui-1kj6vsg cursor-ui-178xt8z cursor-ui-1lun4ml cursor-ui-so031l cursor-ui-pilrb4 cursor-ui-13fuv20 cursor-ui-18b5jzi cursor-ui-1q0q8m5 cursor-ui-1t7ytsu cursor-ui-1aeic0j cursor-ui-5q6521 cursor-ui-17fyfba cursor-ui-4n2izg cursor-ui-gv0goc cursor-ui-e8b6fs cursor-ui-1i4c3av cursor-ui-1wd3ewq",
      onMouseDown: H8k,
      onClick: () => S(-1)
    })
  }), e[28] = a, e[29] = O) : O = e[29];
  let U;
  e[30] !== c ? (U = c && OAn("div", {
    className: "cursor-ui-10l6tqk cursor-ui-wa60dl cursor-ui-htitgo cursor-ui-78zum5 cursor-ui-1cb1t30 cursor-ui-1s3hisn",
    children: OAn(co, {
      icon: "chevron-right",
      rounded: !0,
      variant: "secondary",
      size: "md",
      iconSize: "base",
      "aria-label": "Scroll right",
      className: "cursor-ui-f1vpex cursor-ui-1kj6vsg cursor-ui-178xt8z cursor-ui-1lun4ml cursor-ui-so031l cursor-ui-pilrb4 cursor-ui-13fuv20 cursor-ui-18b5jzi cursor-ui-1q0q8m5 cursor-ui-1t7ytsu cursor-ui-1aeic0j cursor-ui-5q6521 cursor-ui-17fyfba cursor-ui-4n2izg cursor-ui-gv0goc cursor-ui-e8b6fs cursor-ui-1i4c3av cursor-ui-1wd3ewq",
      onMouseDown: $8k,
      onClick: () => S(1)
    })
  }), e[30] = c, e[31] = U) : U = e[31];
  let j;
  return e[32] !== k.style || e[33] !== N || e[34] !== O || e[35] !== U || e[36] !== w ? (j = L8k("div", {
    className: w,
    style: I,
    children: [N, O, U]
  }), e[32] = k.style, e[33] = N, e[34] = O, e[35] = U, e[36] = w, e[37] = j) : j = e[37], j;
}
function $8k(t) {
  return t.preventDefault();
}
function H8k(t) {
  return t.preventDefault();
}
var qmf,
  W8k = L({
    "DiscoverRow.js"() {
      "use strict";

      E(), Rt(), N8k(), qmf = .9;
    }
  });
import { jsxs as sEt, jsx as MPe } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Vol } from "./react-runtime/react/esm-compiler-runtime-production.js";