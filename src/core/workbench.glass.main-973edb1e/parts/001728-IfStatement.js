if (e[303] !== pg || e[304] !== Af ? (rf = () => (pg(Af), () => {
    pg(void 0);
  }), Ed = [Af, pg], e[303] = pg, e[304] = Af, e[305] = rf, e[306] = Ed) : (rf = e[305], Ed = e[306]), Oat(rf, Ed), Af) {
    const yo = t.pluginDetail,
      fc = yo.workspaceName !== void 0 || t.localProjects.length > 0;
    let nh;
    e[307] === Symbol.for("react.memo_cache_sentinel") ? (nh = () => {
      de(void 0), g("browse");
    }, e[307] = nh) : nh = e[307];
    const Em = nh;
    let Vf;
    e[308] !== ue ? (Vf = () => {
      if (de(void 0), ue === "customize") {
        g("manage");
        return;
      }
      tt(), g("browse");
    }, e[308] = ue, e[309] = Vf) : Vf = e[309];
    const Qv = Vf;
    let c1;
    e[310] !== t.userLocalPluginIds || e[311] !== Af.id ? (c1 = t.userLocalPluginIds?.has(Af.id), e[310] = t.userLocalPluginIds, e[311] = Af.id, e[312] = c1) : c1 = e[312];
    const U_ = c1 === !0;
    let rA;
    e[313] !== t.extensionPluginIds || e[314] !== Af.id ? (rA = t.extensionPluginIds?.has(Af.id), e[313] = t.extensionPluginIds, e[314] = Af.id, e[315] = rA) : rA = e[315];
    const oE = rA === !0;
    let g0;
    e[316] !== t.importedPluginIds || e[317] !== Af.id ? (g0 = t.importedPluginIds?.has(Af.id), e[316] = t.importedPluginIds, e[317] = Af.id, e[318] = g0) : g0 = e[318];
    const f6 = g0 === !0;
    let LL, g3, V2, XM, F5, OL, gx, FL, QF, v3, ET;
    if (e[319] !== re || e[320] !== Mi || e[321] !== Qv || e[322] !== fc || e[323] !== oE || e[324] !== f6 || e[325] !== U_ || e[326] !== Ti?.plugin || e[327] !== yo || e[328] !== t.breadcrumbSlot || e[329] !== t.canManageTeamMarketplaces || e[330] !== t.configuredVariablesByPluginId || e[331] !== t.detailGlassChrome || e[332] !== t.enabledInstallScopesByPluginId || e[333] !== t.hasTeamConfiguredVariablesByPluginId || e[334] !== t.installedPluginIdSet || e[335] !== t.installedProjectIdsByPluginId || e[336] !== t.localProjects || e[337] !== t.manage || e[338] !== t.onInstall || e[339] !== t.onInstallToProject || e[340] !== t.onUninstall || e[341] !== t.onUninstallFromProject || e[342] !== t.onUninstallScope || e[343] !== t.primaryInstallScopeByPluginId || e[344] !== t.teamDisplayName || e[345] !== t.teamInstallCountByPluginId || e[346] !== Vn || e[347] !== bf.className || e[348] !== bf.style || e[349] !== Af || e[350] !== ue || e[351] !== Nn || e[352] !== zn || e[353] !== Cb) {
      const B5 = t.primaryInstallScopeByPluginId.get(Af.id),
        Oq = t.enabledInstallScopesByPluginId.get(Af.id),
        w9 = t.canManageTeamMarketplaces !== !0 && (Oq?.team ?? B5 === "team"),
        PK = oE || w9;
      let g6;
      e[365] !== yo || e[366] !== t.manage.mcpServers ? (g6 = yo.onConfigurePluginMcpServer === void 0 ? void 0 : (y3, qa) => {
        const Lf = Qol(t.manage.mcpServers, y3, qa);
        if (Lf !== void 0) {
          se(Lf.id);
          return;
        }
        yo.onConfigurePluginMcpServer?.(y3, qa);
      }, e[365] = yo, e[366] = t.manage.mcpServers, e[367] = g6) : g6 = e[367];
      let K2;
      e[368] !== t.manage.mcpServers || e[369] !== Af ? (K2 = y3 => Qol(t.manage.mcpServers, Af, y3), e[368] = t.manage.mcpServers, e[369] = Af, e[370] = K2) : K2 = e[370];
      let W7;
      e[371] === Symbol.for("react.memo_cache_sentinel") ? (W7 = y3 => se(y3), e[371] = W7) : W7 = e[371];
      const U5 = {
          plugin: Af,
          isInstalled: t.installedPluginIdSet.has(Af.id),
          primaryInstallScope: B5,
          enabledInstallScopes: Oq,
          configuredVariables: t.configuredVariablesByPluginId.get(Af.id),
          hasTeamConfiguredVariables: t.hasTeamConfiguredVariablesByPluginId.get(Af.id),
          teamTeammateInstallCount: t.teamInstallCountByPluginId.get(Af.id),
          teamName: t.teamDisplayName,
          userEmail: yo.userEmail,
          workspaceName: yo.workspaceName,
          scopeOptions: fc ? ["user", "project"] : ["user"],
          localProjects: t.localProjects.length > 0 ? t.localProjects : void 0,
          installedLocalProjectIds: t.installedProjectIdsByPluginId.get(Af.id),
          mcpChatState: yo.mcpChatState,
          glass: t.detailGlassChrome,
          analyticsLocation: "marketplace",
          tags: {
            imported: f6,
            local: U_,
            extension: oE
          },
          disableUninstall: PK,
          installBlockedReason: yo.getInstallBlockedReason?.(Af),
          showMarketplaceBreadcrumb: !1,
          inlineHeaderActions: !Cb,
          compactLayout: Cb,
          onSelectMarketplace: Em,
          onInstall: t.onInstall,
          onUninstall: t.onUninstall,
          onUninstallScope: t.onUninstallScope,
          confirmUninstall: Mi,
          onSaveInstallVariables: yo.onSaveInstallVariables,
          onAuthenticateAfterSave: yo.onAuthenticateAfterSave,
          onInstallToProject: t.onInstallToProject,
          onUninstallFromProject: t.onUninstallFromProject,
          onOpenComponentSource: yo.onOpenComponentSource,
          onAuthenticateMcpServer: yo.onAuthenticateMcpServer,
          onTryInChat: yo.onTryInChat,
          onOpenInChat: yo.onOpenInChat,
          onAnalyticsEvent: yo.onAnalyticsEvent,
          onNotifyError: yo.onNotifyError,
          onConfigurePluginMcpServer: g6,
          resolveMcpManageServer: K2,
          mcpManageActions: {
            onAuthenticateMcp: t.manage.onAuthenticateMcp,
            onCancelMcpAuth: t.manage.onCancelMcpAuth,
            onConfigureServer: W7
          }
        },
        Fq = ue === "customize" ? "Customize" : "Marketplace";
      let UL;
      e[372] !== Qv ? (UL = y3 => {
        y3.preventDefault(), Qv();
      }, e[372] = Qv, e[373] = UL) : UL = e[373];
      let b3;
      e[374] !== Af.displayName || e[375] !== Fq || e[376] !== UL ? (b3 = YS(kVt, {
        rootLabel: Fq,
        rootHref: "#",
        currentLabel: Af.displayName,
        onRootClick: UL
      }), e[374] = Af.displayName, e[375] = Fq, e[376] = UL, e[377] = b3) : b3 = e[377];
      const v6 = b3;
      OL = bf.className, gx = bf.style, FL = It, e[378] !== re || e[379] !== Mi || e[380] !== t.manage || e[381] !== Vn || e[382] !== zn ? (QF = YS(Zmf, {
        servers: t.manage.mcpServers,
        configureServerId: re,
        onConfigureServerIdChange: se,
        mcp: t.manage,
        resolveUninstallPlugin: Vn,
        confirmUninstall: Mi,
        onUninstallPlugin: zn
      }), e[378] = re, e[379] = Mi, e[380] = t.manage, e[381] = Vn, e[382] = zn, e[383] = QF) : QF = e[383];
      const j5 = Ti?.plugin ?? null;
      let G7, JF;
      e[384] !== Nn ? (G7 = () => Nn(!0), JF = () => Nn(!1), e[384] = Nn, e[385] = G7, e[386] = JF) : (G7 = e[385], JF = e[386]), e[387] !== j5 || e[388] !== G7 || e[389] !== JF ? (v3 = YS(eff, {
        plugin: j5,
        onConfirm: G7,
        onCancel: JF
      }), e[387] = j5, e[388] = G7, e[389] = JF, e[390] = v3) : v3 = e[390], e[391] !== v6 || e[392] !== t.breadcrumbSlot ? (ET = t.breadcrumbSlot != null ? LUk(v6, t.breadcrumbSlot) : null, e[391] = v6, e[392] = t.breadcrumbSlot, e[393] = ET) : ET = e[393], XM = "cursor-ui-nbssts cursor-ui-5xjfoy cursor-ui-slcx10 cursor-ui-122zoth cursor-ui-1fx9dl4 cursor-ui-4o0cs4 cursor-ui-1597r2g cursor-ui-liy32w cursor-ui-6ikm8r cursor-ui-1odjw0f cursor-ui-h8yej3 cursor-ui-2lwn1j cursor-ui-1r8uery cursor-ui-s83m0k cursor-ui-1iyjqo2", e[394] !== v6 || e[395] !== t.breadcrumbSlot ? (F5 = t.breadcrumbSlot == null ? YS("div", {
        className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1vqgdyp cursor-ui-2lah0s cursor-ui-exx8yu cursor-ui-1jkygx cursor-ui-18d9i69 cursor-ui-1o7kk3e",
        children: v6
      }) : null, e[394] = v6, e[395] = t.breadcrumbSlot, e[396] = F5) : F5 = e[396], V2 = "cursor-ui-v0g687 cursor-ui-1qg3m7i cursor-ui-8x9d4c cursor-ui-at24cr cursor-ui-ack27t cursor-ui-dj266r cursor-ui-1w4qmfv cursor-ui-h8yej3 cursor-ui-9f619 cursor-ui-tgesqp cursor-ui-ab0n8b cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-t4v3it", LL = "cursor-ui-78zum5 cursor-ui-dt5ytf", g3 = yo.renderPluginDetail(U5), e[319] = re, e[320] = Mi, e[321] = Qv, e[322] = fc, e[323] = oE, e[324] = f6, e[325] = U_, e[326] = Ti?.plugin, e[327] = yo, e[328] = t.breadcrumbSlot, e[329] = t.canManageTeamMarketplaces, e[330] = t.configuredVariablesByPluginId, e[331] = t.detailGlassChrome, e[332] = t.enabledInstallScopesByPluginId, e[333] = t.hasTeamConfiguredVariablesByPluginId, e[334] = t.installedPluginIdSet, e[335] = t.installedProjectIdsByPluginId, e[336] = t.localProjects, e[337] = t.manage, e[338] = t.onInstall, e[339] = t.onInstallToProject, e[340] = t.onUninstall, e[341] = t.onUninstallFromProject, e[342] = t.onUninstallScope, e[343] = t.primaryInstallScopeByPluginId, e[344] = t.teamDisplayName, e[345] = t.teamInstallCountByPluginId, e[346] = Vn, e[347] = bf.className, e[348] = bf.style, e[349] = Af, e[350] = ue, e[351] = Nn, e[352] = zn, e[353] = Cb, e[354] = LL, e[355] = g3, e[356] = V2, e[357] = XM, e[358] = F5, e[359] = OL, e[360] = gx, e[361] = FL, e[362] = QF, e[363] = v3, e[364] = ET;
    } else LL = e[354], g3 = e[355], V2 = e[356], XM = e[357], F5 = e[358], OL = e[359], gx = e[360], FL = e[361], QF = e[362], v3 = e[363], ET = e[364];
    let _3;
    e[397] !== LL || e[398] !== g3 ? (_3 = YS("div", {
      className: LL,
      children: g3
    }), e[397] = LL, e[398] = g3, e[399] = _3) : _3 = e[399];
    let ZF;
    e[400] !== V2 || e[401] !== _3 ? (ZF = YS("div", {
      className: V2,
      children: _3
    }), e[400] = V2, e[401] = _3, e[402] = ZF) : ZF = e[402];
    let BL;
    e[403] !== XM || e[404] !== F5 || e[405] !== ZF ? (BL = pie("div", {
      className: XM,
      children: [F5, ZF]
    }), e[403] = XM, e[404] = F5, e[405] = ZF, e[406] = BL) : BL = e[406];
    let k9;
    return e[407] !== BL || e[408] !== OL || e[409] !== gx || e[410] !== FL || e[411] !== QF || e[412] !== v3 || e[413] !== ET ? (k9 = pie("div", {
      className: OL,
      style: gx,
      ref: FL,
      children: [QF, v3, ET, BL]
    }), e[407] = BL, e[408] = OL, e[409] = gx, e[410] = FL, e[411] = QF, e[412] = v3, e[413] = ET, e[414] = k9) : k9 = e[414], k9;
  }
  const zm = t.onAddPluginFromLocalRepo;
  let Rg;
  e[415] !== zm ? (Rg = zm === void 0 ? void 0 : () => {
    zm().then(yo => {
      yo && g("browse");
    });
  }, e[415] = zm, e[416] = Rg) : Rg = e[416];
  const Tb = Rg;
  let B_;
  e[417] !== t.onAddMarketplace ? (B_ = t.onAddMarketplace === void 0 ? void 0 : () => {
    ie("import"), ee(!0);
  }, e[417] = t.onAddMarketplace, e[418] = B_) : B_ = e[418];
  const f_ = B_;
  let $c;
  e[419] !== u ? ($c = u.trim(), e[419] = u, e[420] = $c) : $c = e[420];
  const tm = $c !== "",
    Ld = t.enableGlobalSearch === !0,
    Df = Ld && tm,
    gm = t.teamDisplayName ?? "";
  let Nf;
  e[421] !== gm ? (Nf = gm.trim(), e[421] = gm, e[422] = Nf) : Nf = e[422];
  const a1 = Nf !== "";
  let Er;
  e[423] !== $i || e[424] !== tm ? (Er = tff($i) && !tm, e[423] = $i, e[424] = tm, e[425] = Er) : Er = e[425];
  const Go = Er,
    Wi = t.leaderboardEnabled === !0 && a1 && Go;
  let Dn;
  e[426] !== S.id || e[427] !== S.ids || e[428] !== S.kind || e[429] !== t.teamDisplayName || e[430] !== t.usageWorkspaceOptions || e[431] !== t.userDisplayName ? (Dn = () => {
    switch (S.kind) {
      case "user":
        return t.userDisplayName?.trim() || "User";
      case "team":
        return t.teamDisplayName?.trim() || "Team";
      case "workspace":
        return (t.usageWorkspaceOptions ?? []).find(yo => yo.id === S.id)?.displayName?.trim() || "Workspace";
      case "workspaces":
        return `${S.ids.length} Workspaces`;
      case "sources":
        return "Selected Sources";
    }
  }, e[426] = S.id, e[427] = S.ids, e[428] = S.kind, e[429] = t.teamDisplayName, e[430] = t.usageWorkspaceOptions, e[431] = t.userDisplayName, e[432] = Dn) : Dn = e[432];
  const Oi = Dn;
  let or;
  e[433] !== Ld || e[434] !== Oi || e[435] !== _ || e[436] !== f ? (or = Ld || f === "browse" ? "Search Plugins, Skills, MCPs..." : `Search ${MAn.find(yo => yo.id === _)?.label ?? "items"} for ${Oi()}...`, e[433] = Ld, e[434] = Oi, e[435] = _, e[436] = f, e[437] = or) : or = e[437];
  const ns = or;
  let Ea;
  e[438] !== re || e[439] !== Mi || e[440] !== t.manage || e[441] !== Vn || e[442] !== zn ? (Ea = YS(Zmf, {
    servers: t.manage.mcpServers,
    configureServerId: re,
    onConfigureServerIdChange: se,
    mcp: t.manage,
    resolveUninstallPlugin: Vn,
    confirmUninstall: Mi,
    onUninstallPlugin: zn
  }), e[438] = re, e[439] = Mi, e[440] = t.manage, e[441] = Vn, e[442] = zn, e[443] = Ea) : Ea = e[443];
  const xo = Ti?.plugin ?? null;
  let va, Ml;
  e[444] !== Nn ? (va = () => Nn(!0), Ml = () => Nn(!1), e[444] = Nn, e[445] = va, e[446] = Ml) : (va = e[445], Ml = e[446]);
  let sd;
  e[447] !== xo || e[448] !== va || e[449] !== Ml ? (sd = YS(eff, {
    plugin: xo,
    onConfirm: va,
    onCancel: Ml
  }), e[447] = xo, e[448] = va, e[449] = Ml, e[450] = sd) : sd = e[450];
  let hh;
  e[451] !== t.headerBanner ? (hh = YS("div", {
    className: "cursor-ui-v0g687 cursor-ui-1qg3m7i cursor-ui-8x9d4c cursor-ui-at24cr cursor-ui-ack27t cursor-ui-dj266r cursor-ui-1w4qmfv cursor-ui-h8yej3 cursor-ui-9f619 cursor-ui-2lah0s cursor-ui-1avjwpx cursor-ui-jl7jj cursor-ui-l6bsgv",
    children: t.headerBanner
  }), e[451] = t.headerBanner, e[452] = hh) : hh = e[452];
  let Qp;
  e[453] === Symbol.for("react.memo_cache_sentinel") ? (Qp = {
    className: "cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-1t1x2f9 cursor-ui-euugli"
  }, e[453] = Qp) : Qp = e[453];
  let $f;
  e[454] === Symbol.for("react.memo_cache_sentinel") ? ($f = YS(Fu.Icon, {
    name: "search"
  }), e[454] = $f) : $f = e[454];
  let $b;
  e[455] === Symbol.for("react.memo_cache_sentinel") ? ($b = {
    className: "cursor-ui-lyipyv"
  }, e[455] = $b) : $b = e[455];
  let Sl;
  e[456] === Symbol.for("react.memo_cache_sentinel") ? (Sl = yo => {
    d(yo.target.value), tt();
  }, e[456] = Sl) : Sl = e[456];
  let sl;
  e[457] !== ns || e[458] !== u ? (sl = pie(Fu, {
    shape: "pill",
    className: Qp.className,
    children: [$f, YS(Fu.Input, {
      ref: i,
      className: $b.className,
      placeholder: ns,
      value: u,
      onChange: Sl
    })]
  }), e[457] = ns, e[458] = u, e[459] = sl) : sl = e[459];
  let yf;
  e[460] !== f ? (yf = f === "browse" ? YS(Fn, {
    variant: "primary",
    tone: "monochrome",
    size: "lg",
    rounded: !0,
    className: "cursor-ui-2lah0s",
    "aria-label": "Manage installed plugins",
    onClick: () => {
      g("manage");
    },
    children: "Manage"
  }) : pie(Fn, {
    variant: "primary",
    tone: "monochrome",
    size: "lg",
    rounded: !0,
    className: "cursor-ui-2lah0s",
    "aria-label": "Browse Marketplace",
    onClick: () => {
      tt(), g("browse");
    },
    children: ["Browse", YS("span", {
      className: "cursor-ui-1s85apg cursor-ui-lrknoy",
      children: " Marketplace"
    })]
  }), e[460] = f, e[461] = yf) : yf = e[461];
  let sf;
  e[462] !== sl || e[463] !== yf ? (sf = pie("div", {
    className: "cursor-ui-v0g687 cursor-ui-1qg3m7i cursor-ui-8x9d4c cursor-ui-at24cr cursor-ui-ack27t cursor-ui-dj266r cursor-ui-1w4qmfv cursor-ui-h8yej3 cursor-ui-9f619 cursor-ui-2lah0s cursor-ui-78zum5 cursor-ui-1q0g3np cursor-ui-6s0dn4 cursor-ui-ehausa cursor-ui-1avjwpx cursor-ui-12h1iku",
    children: [sl, yf]
  }), e[462] = sl, e[463] = yf, e[464] = sf) : sf = e[464];
  let Rf;
  e[465] !== $i || e[466] !== vi || e[467] !== s1 || e[468] !== Df || e[469] !== f || e[470] !== f_ || e[471] !== t.onAddMarketplace || e[472] !== t.onPickLocalFolder || e[473] !== t.teamDisplayName ? (Rf = f === "browse" && !Df && YS("div", {
    "data-customize-browse-filter": !0,
    className: "cursor-ui-v0g687 cursor-ui-1qg3m7i cursor-ui-8x9d4c cursor-ui-at24cr cursor-ui-ack27t cursor-ui-dj266r cursor-ui-1w4qmfv cursor-ui-h8yej3 cursor-ui-9f619 cursor-ui-2lah0s cursor-ui-t9g0qb",
    children: YS(ajk, {
      effectiveFilter: $i,
      groupedMarketplaces: vi,
      teamDisplayName: t.teamDisplayName,
      onCreateMarketplace: t.onAddMarketplace !== void 0 ? () => {
        ie("manual"), ee(!0);
      } : void 0,
      onImportMarketplaceFromGithub: f_,
      onImportMarketplaceFromDisk: t.onPickLocalFolder !== void 0 ? () => {
        s1();
      } : void 0,
      onSelectFilter: yo => {
        ce(yo), tt();
      }
    })
  }), e[465] = $i, e[466] = vi, e[467] = s1, e[468] = Df, e[469] = f, e[470] = f_, e[471] = t.onAddMarketplace, e[472] = t.onPickLocalFolder, e[473] = t.teamDisplayName, e[474] = Rf) : Rf = e[474];
  let l1;
  e[475] !== Df || e[476] !== f ? (l1 = (f === "manage" || Df) && YS("div", {
    ref: o,
    className: "cursor-ui-v0g687 cursor-ui-1qg3m7i cursor-ui-8x9d4c cursor-ui-at24cr cursor-ui-ack27t cursor-ui-dj266r cursor-ui-1w4qmfv cursor-ui-h8yej3 cursor-ui-9f619 cursor-ui-2lah0s cursor-ui-t9g0qb"
  }), e[475] = Df, e[476] = f, e[477] = l1) : l1 = e[477];
  let Gk;
  e[478] !== hl || e[479] !== Df || e[480] !== tm || e[481] !== Jd || e[482] !== eo || e[483] !== da || e[484] !== I || e[485] !== P || e[486] !== bo || e[487] !== Zd || e[488] !== Ag || e[489] !== Vl || e[490] !== f || e[491] !== _g || e[492] !== t || e[493] !== K || e[494] !== ga || e[495] !== Go || e[496] !== Wi || e[497] !== jd || e[498] !== _o || e[499] !== fr ? (Gk = f === "browse" && !Df && pie(pff, {
    children: [Go && pie("section", {
      className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-1oot3zn",
      children: [YS(Jt, {
        size: "lg",
        weight: "medium",
        className: "cursor-ui-22095l",
        children: "Discover"
      }), YS(j8k, {
        plugins: hl,
        installedPluginIdSet: t.installedPluginIdSet,
        installCountByPluginId: t.teamInstallCountByPluginId,
        onPluginClick: yo => nn(yo, "marketplace")
      })]
    }), Wi && pie("section", {
      className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-1oot3zn",
      children: [YS("div", {
        className: "cursor-ui-78zum5 cursor-ui-d1x6vq cursor-ui-6s0dn4 cursor-ui-1qughib cursor-ui-4r3nzd cursor-ui-3r2rup cursor-ui-yab65l cursor-ui-1yxiud8",
        children: pie("h2", {
          className: "cursor-ui-1lliihq cursor-ui-dj266r cursor-ui-1yf7rl7 cursor-ui-at24cr cursor-ui-j3b58b cursor-ui-euugli cursor-ui-fc7y3v cursor-ui-1yxxptd cursor-ui-1yl5bsf cursor-ui-1wd3ewq cursor-ui-bo9e4s",
          children: [YS("span", {
            className: "cursor-ui-uxw1ft cursor-ui-4b2ntj",
            children: "Popular"
          }), bo, jd && pie(pff, {
            children: [YS("span", {
              className: "cursor-ui-uxw1ft cursor-ui-4b2ntj",
              children: "in"
            }), Ag]
          })]
        })
      }), YS(bUk, {
        rows: fr,
        showCreatorColumn: _o,
        showUsageIcon: !0,
        usageTooltip: _o ? "Number of times used by your team in the last 30 days." : "Number of teammates using this plugin.",
        rankOffset: Zd,
        pageNumber: I,
        hasMore: eo,
        totalRows: Vl,
        isLoading: da,
        emptyMessage: Jd,
        onPagePrev: () => A(QUk),
        onPageNext: () => A(XUk),
        pageSize: P,
        onPageSizeChange: yo => {
          M(yo), tt();
        }
      })]
    }), YS("section", {
      className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-135vroj",
      children: tm ? YS(zmf, {
        title: "All Plugins",
        plugins: ga,
        installedPluginIdSet: t.installedPluginIdSet,
        onAdd: yo => {
          t.onInstall(yo, "user");
        },
        onPluginClick: yo => nn(yo, "marketplace")
      }) : _g.map(yo => {
        const fc = yo.marketplace,
          nh = fc?.teamId !== void 0,
          Em = fc !== void 0 && nh && t.canManageTeamMarketplaces === !0 && t.manageTeamMarketplaceClient !== void 0,
          Vf = fc !== void 0 && t.manageTeamMarketplaceClient !== void 0 && (fc.userId !== void 0 || Em);
        return YS(zmf, {
          ...yo,
          installedPluginIdSet: t.installedPluginIdSet,
          onAdd: Qv => {
            t.onInstall(Qv, "user");
          },
          onPluginClick: Qv => nn(Qv, "marketplace"),
          emptyState: fc && Em && yo.plugins.length === 0 ? YS(qos, {
            title: "No plugins yet",
            description: "Add plugins to this marketplace so your team can install them.",
            docsUrl: m4e.plugins.docsUrl,
            onOpenDocsUrl: t.onOpenDocsUrl,
            primaryAction: YS(Fn, {
              variant: "secondary",
              size: "md",
              onClick: () => z(fc.id),
              leadingIcon: "add",
              children: "Add plugins"
            })
          }) : void 0,
          endCol: fc && (Em || Vf) ? YS(Q8k, {
            title: yo.title,
            onManage: Em ? () => z(fc.id) : void 0,
            onRemove: Vf ? () => {
              Q(fc);
            } : void 0,
            isRemoving: K === fc.id
          }) : void 0
        }, yo.sectionKey);
      })
    })]
  }), e[478] = hl, e[479] = Df, e[480] = tm, e[481] = Jd, e[482] = eo, e[483] = da, e[484] = I, e[485] = P, e[486] = bo, e[487] = Zd, e[488] = Ag, e[489] = Vl, e[490] = f, e[491] = _g, e[492] = t, e[493] = K, e[494] = ga, e[495] = Go, e[496] = Wi, e[497] = jd, e[498] = _o, e[499] = fr, e[500] = Gk) : Gk = e[500];
  let wI;
  e[501] !== Ld || e[502] !== Tb || e[503] !== on || e[504] !== Pn || e[505] !== fn || e[506] !== Df || e[507] !== s || e[508] !== S || e[509] !== r || e[510] !== _ || e[511] !== f || e[512] !== go || e[513] !== f_ || e[514] !== t || e[515] !== u ? (wI = (f === "manage" || Df) && YS(S8k, {
    controlsSlot: s,
    pinControls: !0,
    manage: t.manage,
    workspaceOptions: t.usageWorkspaceOptions,
    selectedScope: S,
    onSelectedScopeChange: on,
    manageScopeMultiselectEnabled: r,
    hookExecutionLogDetailsEnabled: t.hookExecutionLogDetailsEnabled,
    userDisplayName: t.userDisplayName,
    searchQuery: u,
    enableGlobalSearch: Ld,
    searchContext: f,
    marketplaceSearchPlugins: go,
    onInstallPlugin: yo => t.onInstall(yo, "user"),
    primitiveDescriptors: t.primitiveDescriptors,
    primitiveDescriptorLoadState: t.primitiveDescriptorLoadState,
    installedPlugins: fn,
    installModeByPluginId: t.installModeByPluginId,
    isPluginsLoading: t.isLoadingInstalls,
    hasTeam: t.hasTeam,
    teamDisplayName: t.teamDisplayName,
    workspaceName: t.workspaceName,
    selectedTab: _,
    onSelectedTabChange: b,
    onPluginClick: yo => nn(yo, "customize"),
    onOpenPrimitiveSource: t.onOpenPrimitiveSource,
    onPublishSkill: t.onPublishSkill,
    onCopySkillLink: t.onCopySkillLink,
    onSyncSkill: t.onSyncSkill,
    onUnpublishSkill: t.onUnpublishSkill,
    skillsBanner: t.manageSkillsBanner,
    onUninstallPlugin: Pn,
    copyToClipboard: t.copyToClipboard,
    onBrowse: () => {
      g("browse");
    },
    onAddPluginFromGitHubRepo: f_,
    onAddPluginFromLocalRepo: Tb,
    onOpenDocsUrl: t.onOpenDocsUrl,
    onConfigureMcpServer: yo => se(yo)
  }), e[501] = Ld, e[502] = Tb, e[503] = on, e[504] = Pn, e[505] = fn, e[506] = Df, e[507] = s, e[508] = S, e[509] = r, e[510] = _, e[511] = f, e[512] = go, e[513] = f_, e[514] = t, e[515] = u, e[516] = wI) : wI = e[516];
  let Eb;
  e[517] !== Gk || e[518] !== wI ? (Eb = YS("div", {
    className: "cursor-ui-nbssts cursor-ui-5xjfoy cursor-ui-slcx10 cursor-ui-122zoth cursor-ui-1fx9dl4 cursor-ui-4o0cs4 cursor-ui-1597r2g cursor-ui-liy32w cursor-ui-6ikm8r cursor-ui-1odjw0f cursor-ui-h8yej3 cursor-ui-2lwn1j cursor-ui-1r8uery cursor-ui-s83m0k cursor-ui-1iyjqo2 cursor-ui-1v70q60 cursor-ui-kufosk",
    children: pie("div", {
      className: "cursor-ui-v0g687 cursor-ui-1qg3m7i cursor-ui-8x9d4c cursor-ui-at24cr cursor-ui-ack27t cursor-ui-dj266r cursor-ui-1w4qmfv cursor-ui-h8yej3 cursor-ui-9f619 cursor-ui-tgesqp cursor-ui-ab0n8b cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-t4v3it",
      children: [Gk, wI]
    })
  }), e[517] = Gk, e[518] = wI, e[519] = Eb) : Eb = e[519];
  let Gw;
  e[520] !== t.manageTeamMarketplaceDirectoryGroups ? (Gw = t.manageTeamMarketplaceDirectoryGroups ?? [], e[520] = t.manageTeamMarketplaceDirectoryGroups, e[521] = Gw) : Gw = e[521];
  let GC;
  e[522] !== t.manageTeamMarketplaceOrganizationGroups ? (GC = t.manageTeamMarketplaceOrganizationGroups ?? [], e[522] = t.manageTeamMarketplaceOrganizationGroups, e[523] = GC) : GC = e[523];
  let TT;
  e[524] !== te || e[525] !== X || e[526] !== Hh || e[527] !== t.enableAccessGrants || e[528] !== t.teamDisplayName || e[529] !== Gw || e[530] !== GC ? (TT = YS(S2p, {
    open: X,
    onOpenChange: ee,
    mode: te,
    teamName: t.teamDisplayName,
    directoryGroups: Gw,
    organizationGroups: GC,
    enableAccessGrants: t.enableAccessGrants,
    onSubmit: Hh
  }), e[524] = te, e[525] = X, e[526] = Hh, e[527] = t.enableAccessGrants, e[528] = t.teamDisplayName, e[529] = Gw, e[530] = GC, e[531] = TT) : TT = e[531];
  let p0;
  e[532] !== $v || e[533] !== V1 || e[534] !== pS || e[535] !== t ? (p0 = $v && t.manageTeamMarketplaceClient && YS(_Mp, {
    open: !0,
    onOpenChange: yo => {
      yo || z(null);
    },
    marketplace: $v,
    teamName: t.teamDisplayName,
    client: t.manageTeamMarketplaceClient,
    plugins: V1,
    isLoadingPlugins: !t.hasLoadedMarketplacePlugins,
    availableGlobalPlugins: pS,
    isLoadingGlobalPlugins: !t.hasLoadedMarketplacePlugins,
    directoryGroups: t.manageTeamMarketplaceDirectoryGroups ?? [],
    organizationGroups: t.manageTeamMarketplaceOrganizationGroups ?? [],
    enableTeamMarketplaceMcps: t.enableTeamMarketplaceMcps,
    renderMcpServerForm: FUk,
    enableAccessGrants: t.enableAccessGrants,
    enableOriginDistribution: t.enableOriginDistribution,
    enablePublishUserSkills: t.enablePublishUserSkills,
    onAfterDelete: () => t.onAfterDeleteTeamMarketplace?.($v.id)
  }), e[532] = $v, e[533] = V1, e[534] = pS, e[535] = t, e[536] = p0) : p0 = e[536];
  const CI = Y !== null;
  let fx;
  e[537] === Symbol.for("react.memo_cache_sentinel") ? (fx = yo => {
    yo || Q(null);
  }, e[537] = fx) : fx = e[537];
  let m0;
  e[538] === Symbol.for("react.memo_cache_sentinel") ? (m0 = YS(xr.Header, {
    title: "Remove marketplace?",
    description: "This marketplace will be removed from your account. The source repository won't be affected."
  }), e[538] = m0) : m0 = e[538];
  let TI;
  e[539] === Symbol.for("react.memo_cache_sentinel") ? (TI = () => Q(null), e[539] = TI) : TI = e[539];
  const sE = K !== null;
  let EI;
  e[540] !== sE ? (EI = YS(Fn, {
    variant: "text",
    size: "lg",
    onClick: TI,
    disabled: sE,
    children: "Cancel"
  }), e[540] = sE, e[541] = EI) : EI = e[541];
  let qR;
  e[542] !== pt || e[543] !== Y ? (qR = () => {
    Y && pt(Y).then(() => Q(null));
  }, e[542] = pt, e[543] = Y, e[544] = qR) : qR = e[544];
  const iA = K !== null,
    nm = K !== null ? "Removing..." : "Remove";
  let f0;
  e[545] !== qR || e[546] !== iA || e[547] !== nm ? (f0 = YS(Fn, {
    variant: "outline",
    size: "lg",
    onClick: qR,
    disabled: iA,
    children: nm
  }), e[545] = qR, e[546] = iA, e[547] = nm, e[548] = f0) : f0 = e[548];
  let zR;
  e[549] !== EI || e[550] !== f0 ? (zR = pie(xr.Footer, {
    children: [EI, f0]
  }), e[549] = EI, e[550] = f0, e[551] = zR) : zR = e[551];
  let NL;
  e[552] !== CI || e[553] !== zR ? (NL = pie(xr, {
    open: CI,
    onOpenChange: fx,
    size: "md",
    "aria-label": "Remove marketplace confirmation",
    children: [m0, zR]
  }), e[552] = CI, e[553] = zR, e[554] = NL) : NL = e[554];
  let II;
  return e[555] !== bf.className || e[556] !== bf.style || e[557] !== sf || e[558] !== Rf || e[559] !== l1 || e[560] !== Eb || e[561] !== TT || e[562] !== p0 || e[563] !== NL || e[564] !== Ea || e[565] !== sd || e[566] !== hh ? (II = pie("div", {
    className: bf.className,
    style: bf.style,
    ref: It,
    children: [Ea, sd, hh, sf, Rf, l1, Eb, TT, p0, NL]
  }), e[555] = bf.className, e[556] = bf.style, e[557] = sf, e[558] = Rf, e[559] = l1, e[560] = Eb, e[561] = TT, e[562] = p0, e[563] = NL, e[564] = Ea, e[565] = sd, e[566] = hh, e[567] = II) : II = e[567], II;