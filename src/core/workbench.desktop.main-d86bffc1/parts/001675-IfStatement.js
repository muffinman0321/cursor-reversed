if (t[303] !== W1 || t[304] !== Qb ? (ak = () => (W1(Qb), () => {
    W1(void 0);
  }), ck = [Qb, W1], t[303] = W1, t[304] = Qb, t[305] = ak, t[306] = ck) : (ak = t[305], ck = t[306]), B7e(ak, ck), Qb) {
    const Hs = e.pluginDetail,
      wl = Hs.workspaceName !== void 0 || e.localProjects.length > 0;
    let Dh;
    t[307] === Symbol.for("react.memo_cache_sentinel") ? (Dh = () => {
      Ce(void 0), v("browse");
    }, t[307] = Dh) : Dh = t[307];
    const Xm = Dh;
    let bf;
    t[308] !== ye ? (bf = () => {
      if (Ce(void 0), ye === "customize") {
        v("manage");
        return;
      }
      Bt(), v("browse");
    }, t[308] = ye, t[309] = bf) : bf = t[309];
    const xk = bf;
    let rD;
    t[310] !== e.userLocalPluginIds || t[311] !== Qb.id ? (rD = e.userLocalPluginIds?.has(Qb.id), t[310] = e.userLocalPluginIds, t[311] = Qb.id, t[312] = rD) : rD = t[312];
    const dI = rD === !0;
    let Uj;
    t[313] !== e.extensionPluginIds || t[314] !== Qb.id ? (Uj = e.extensionPluginIds?.has(Qb.id), t[313] = e.extensionPluginIds, t[314] = Qb.id, t[315] = Uj) : Uj = t[315];
    const kK = Uj === !0;
    let Kxe;
    t[316] !== e.importedPluginIds || t[317] !== Qb.id ? (Kxe = e.importedPluginIds?.has(Qb.id), t[316] = e.importedPluginIds, t[317] = Qb.id, t[318] = Kxe) : Kxe = t[318];
    const _Ve = Kxe === !0;
    let Yxe, C3e, T3e, E3e, Ske, I3e, x3e, A3e, kke, wke, Cie;
    if (t[319] !== le || t[320] !== _c || t[321] !== xk || t[322] !== wl || t[323] !== kK || t[324] !== _Ve || t[325] !== dI || t[326] !== so?.plugin || t[327] !== Hs || t[328] !== e.breadcrumbSlot || t[329] !== e.canManageTeamMarketplaces || t[330] !== e.configuredVariablesByPluginId || t[331] !== e.detailGlassChrome || t[332] !== e.enabledInstallScopesByPluginId || t[333] !== e.hasTeamConfiguredVariablesByPluginId || t[334] !== e.installedPluginIdSet || t[335] !== e.installedProjectIdsByPluginId || t[336] !== e.localProjects || t[337] !== e.manage || t[338] !== e.onInstall || t[339] !== e.onInstallToProject || t[340] !== e.onUninstall || t[341] !== e.onUninstallFromProject || t[342] !== e.onUninstallScope || t[343] !== e.primaryInstallScopeByPluginId || t[344] !== e.teamDisplayName || t[345] !== e.teamInstallCountByPluginId || t[346] !== Er || t[347] !== Oy.className || t[348] !== Oy.style || t[349] !== Qb || t[350] !== ye || t[351] !== hr || t[352] !== ta || t[353] !== BL) {
      const lcn = e.primaryInstallScopeByPluginId.get(Qb.id),
        ucn = e.enabledInstallScopesByPluginId.get(Qb.id),
        Gri = e.canManageTeamMarketplaces !== !0 && (ucn?.team ?? lcn === "team"),
        jri = kK || Gri;
      let Jlt;
      t[365] !== Hs || t[366] !== e.manage.mcpServers ? (Jlt = Hs.onConfigurePluginMcpServer === void 0 ? void 0 : (Cke, dcn) => {
        const hcn = zCo(e.manage.mcpServers, Cke, dcn);
        if (hcn !== void 0) {
          ue(hcn.id);
          return;
        }
        Hs.onConfigurePluginMcpServer?.(Cke, dcn);
      }, t[365] = Hs, t[366] = e.manage.mcpServers, t[367] = Jlt) : Jlt = t[367];
      let bVe;
      t[368] !== e.manage.mcpServers || t[369] !== Qb ? (bVe = Cke => zCo(e.manage.mcpServers, Qb, Cke), t[368] = e.manage.mcpServers, t[369] = Qb, t[370] = bVe) : bVe = t[370];
      let yVe;
      t[371] === Symbol.for("react.memo_cache_sentinel") ? (yVe = Cke => ue(Cke), t[371] = yVe) : yVe = t[371];
      const Vri = {
          plugin: Qb,
          isInstalled: e.installedPluginIdSet.has(Qb.id),
          primaryInstallScope: lcn,
          enabledInstallScopes: ucn,
          configuredVariables: e.configuredVariablesByPluginId.get(Qb.id),
          hasTeamConfiguredVariables: e.hasTeamConfiguredVariablesByPluginId.get(Qb.id),
          teamTeammateInstallCount: e.teamInstallCountByPluginId.get(Qb.id),
          teamName: e.teamDisplayName,
          userEmail: Hs.userEmail,
          workspaceName: Hs.workspaceName,
          scopeOptions: wl ? ["user", "project"] : ["user"],
          localProjects: e.localProjects.length > 0 ? e.localProjects : void 0,
          installedLocalProjectIds: e.installedProjectIdsByPluginId.get(Qb.id),
          mcpChatState: Hs.mcpChatState,
          glass: e.detailGlassChrome,
          analyticsLocation: "marketplace",
          tags: {
            imported: _Ve,
            local: dI,
            extension: kK
          },
          disableUninstall: jri,
          installBlockedReason: Hs.getInstallBlockedReason?.(Qb),
          showMarketplaceBreadcrumb: !1,
          inlineHeaderActions: !BL,
          compactLayout: BL,
          onSelectMarketplace: Xm,
          onInstall: e.onInstall,
          onUninstall: e.onUninstall,
          onUninstallScope: e.onUninstallScope,
          confirmUninstall: _c,
          onSaveInstallVariables: Hs.onSaveInstallVariables,
          onAuthenticateAfterSave: Hs.onAuthenticateAfterSave,
          onInstallToProject: e.onInstallToProject,
          onUninstallFromProject: e.onUninstallFromProject,
          onOpenComponentSource: Hs.onOpenComponentSource,
          onAuthenticateMcpServer: Hs.onAuthenticateMcpServer,
          onTryInChat: Hs.onTryInChat,
          onOpenInChat: Hs.onOpenInChat,
          onAnalyticsEvent: Hs.onAnalyticsEvent,
          onNotifyError: Hs.onNotifyError,
          onConfigurePluginMcpServer: Jlt,
          resolveMcpManageServer: bVe,
          mcpManageActions: {
            onAuthenticateMcp: e.manage.onAuthenticateMcp,
            onCancelMcpAuth: e.manage.onCancelMcpAuth,
            onConfigureServer: yVe
          }
        },
        eut = ye === "customize" ? "Customize" : "Marketplace";
      let Zxe;
      t[372] !== xk ? (Zxe = Cke => {
        Cke.preventDefault(), xk();
      }, t[372] = xk, t[373] = Zxe) : Zxe = t[373];
      let tut;
      t[374] !== Qb.displayName || t[375] !== eut || t[376] !== Zxe ? (tut = Nb(nwo, {
        rootLabel: eut,
        rootHref: "#",
        currentLabel: Qb.displayName,
        onRootClick: Zxe
      }), t[374] = Qb.displayName, t[375] = eut, t[376] = Zxe, t[377] = tut) : tut = t[377];
      const M3e = tut;
      I3e = Oy.className, x3e = Oy.style, A3e = In, t[378] !== le || t[379] !== _c || t[380] !== e.manage || t[381] !== Er || t[382] !== ta ? (kke = Nb(ASh, {
        servers: e.manage.mcpServers,
        configureServerId: le,
        onConfigureServerIdChange: ue,
        mcp: e.manage,
        resolveUninstallPlugin: Er,
        confirmUninstall: _c,
        onUninstallPlugin: ta
      }), t[378] = le, t[379] = _c, t[380] = e.manage, t[381] = Er, t[382] = ta, t[383] = kke) : kke = t[383];
      const Qxe = so?.plugin ?? null;
      let D3e, P3e;
      t[384] !== hr ? (D3e = () => hr(!0), P3e = () => hr(!1), t[384] = hr, t[385] = D3e, t[386] = P3e) : (D3e = t[385], P3e = t[386]), t[387] !== Qxe || t[388] !== D3e || t[389] !== P3e ? (wke = Nb(MSh, {
        plugin: Qxe,
        onConfirm: D3e,
        onCancel: P3e
      }), t[387] = Qxe, t[388] = D3e, t[389] = P3e, t[390] = wke) : wke = t[390], t[391] !== M3e || t[392] !== e.breadcrumbSlot ? (Cie = e.breadcrumbSlot != null ? iv_(M3e, e.breadcrumbSlot) : null, t[391] = M3e, t[392] = e.breadcrumbSlot, t[393] = Cie) : Cie = t[393], E3e = "cursor-ui-nbssts cursor-ui-5xjfoy cursor-ui-slcx10 cursor-ui-122zoth cursor-ui-1fx9dl4 cursor-ui-4o0cs4 cursor-ui-1597r2g cursor-ui-liy32w cursor-ui-6ikm8r cursor-ui-1odjw0f cursor-ui-h8yej3 cursor-ui-2lwn1j cursor-ui-1r8uery cursor-ui-s83m0k cursor-ui-1iyjqo2", t[394] !== M3e || t[395] !== e.breadcrumbSlot ? (Ske = e.breadcrumbSlot == null ? Nb("div", {
        className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1vqgdyp cursor-ui-2lah0s cursor-ui-exx8yu cursor-ui-1jkygx cursor-ui-18d9i69 cursor-ui-1o7kk3e",
        children: M3e
      }) : null, t[394] = M3e, t[395] = e.breadcrumbSlot, t[396] = Ske) : Ske = t[396], T3e = "cursor-ui-v0g687 cursor-ui-1qg3m7i cursor-ui-8x9d4c cursor-ui-at24cr cursor-ui-ack27t cursor-ui-dj266r cursor-ui-1w4qmfv cursor-ui-h8yej3 cursor-ui-9f619 cursor-ui-tgesqp cursor-ui-ab0n8b cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-t4v3it", Yxe = "cursor-ui-78zum5 cursor-ui-dt5ytf", C3e = Hs.renderPluginDetail(Vri), t[319] = le, t[320] = _c, t[321] = xk, t[322] = wl, t[323] = kK, t[324] = _Ve, t[325] = dI, t[326] = so?.plugin, t[327] = Hs, t[328] = e.breadcrumbSlot, t[329] = e.canManageTeamMarketplaces, t[330] = e.configuredVariablesByPluginId, t[331] = e.detailGlassChrome, t[332] = e.enabledInstallScopesByPluginId, t[333] = e.hasTeamConfiguredVariablesByPluginId, t[334] = e.installedPluginIdSet, t[335] = e.installedProjectIdsByPluginId, t[336] = e.localProjects, t[337] = e.manage, t[338] = e.onInstall, t[339] = e.onInstallToProject, t[340] = e.onUninstall, t[341] = e.onUninstallFromProject, t[342] = e.onUninstallScope, t[343] = e.primaryInstallScopeByPluginId, t[344] = e.teamDisplayName, t[345] = e.teamInstallCountByPluginId, t[346] = Er, t[347] = Oy.className, t[348] = Oy.style, t[349] = Qb, t[350] = ye, t[351] = hr, t[352] = ta, t[353] = BL, t[354] = Yxe, t[355] = C3e, t[356] = T3e, t[357] = E3e, t[358] = Ske, t[359] = I3e, t[360] = x3e, t[361] = A3e, t[362] = kke, t[363] = wke, t[364] = Cie;
    } else Yxe = t[354], C3e = t[355], T3e = t[356], E3e = t[357], Ske = t[358], I3e = t[359], x3e = t[360], A3e = t[361], kke = t[362], wke = t[363], Cie = t[364];
    let oge;
    t[397] !== Yxe || t[398] !== C3e ? (oge = Nb("div", {
      className: Yxe,
      children: C3e
    }), t[397] = Yxe, t[398] = C3e, t[399] = oge) : oge = t[399];
    let R3e;
    t[400] !== T3e || t[401] !== oge ? (R3e = Nb("div", {
      className: T3e,
      children: oge
    }), t[400] = T3e, t[401] = oge, t[402] = R3e) : R3e = t[402];
    let Xxe;
    t[403] !== E3e || t[404] !== Ske || t[405] !== R3e ? (Xxe = Jq("div", {
      className: E3e,
      children: [Ske, R3e]
    }), t[403] = E3e, t[404] = Ske, t[405] = R3e, t[406] = Xxe) : Xxe = t[406];
    let Qlt;
    return t[407] !== Xxe || t[408] !== I3e || t[409] !== x3e || t[410] !== A3e || t[411] !== kke || t[412] !== wke || t[413] !== Cie ? (Qlt = Jq("div", {
      className: I3e,
      style: x3e,
      ref: A3e,
      children: [kke, wke, Cie, Xxe]
    }), t[407] = Xxe, t[408] = I3e, t[409] = x3e, t[410] = A3e, t[411] = kke, t[412] = wke, t[413] = Cie, t[414] = Qlt) : Qlt = t[414], Qlt;
  }
  const mO = e.onAddPluginFromLocalRepo;
  let gO;
  t[415] !== mO ? (gO = mO === void 0 ? void 0 : () => {
    mO().then(Hs => {
      Hs && v("browse");
    });
  }, t[415] = mO, t[416] = gO) : gO = t[416];
  const fO = gO;
  let CP;
  t[417] !== e.onAddMarketplace ? (CP = e.onAddMarketplace === void 0 ? void 0 : () => {
    ce("import"), ne(!0);
  }, t[417] = e.onAddMarketplace, t[418] = CP) : CP = t[418];
  const vO = CP;
  let ad;
  t[419] !== u ? (ad = u.trim(), t[419] = u, t[420] = ad) : ad = t[420];
  const Wf = ad !== "",
    Dp = e.enableGlobalSearch === !0,
    S_ = Dp && Wf,
    uf = e.teamDisplayName ?? "";
  let Ik;
  t[421] !== uf ? (Ik = uf.trim(), t[421] = uf, t[422] = Ik) : Ik = t[422];
  const UL = Ik !== "";
  let er;
  t[423] !== qs || t[424] !== Wf ? (er = DSh(qs) && !Wf, t[423] = qs, t[424] = Wf, t[425] = er) : er = t[425];
  const po = er,
    fi = e.leaderboardEnabled === !0 && UL && po;
  let cn;
  t[426] !== E.id || t[427] !== E.ids || t[428] !== E.kind || t[429] !== e.teamDisplayName || t[430] !== e.usageWorkspaceOptions || t[431] !== e.userDisplayName ? (cn = () => {
    switch (E.kind) {
      case "user":
        return e.userDisplayName?.trim() || "User";
      case "team":
        return e.teamDisplayName?.trim() || "Team";
      case "workspace":
        return (e.usageWorkspaceOptions ?? []).find(Hs => Hs.id === E.id)?.displayName?.trim() || "Workspace";
      case "workspaces":
        return `${E.ids.length} Workspaces`;
      case "sources":
        return "Selected Sources";
    }
  }, t[426] = E.id, t[427] = E.ids, t[428] = E.kind, t[429] = e.teamDisplayName, t[430] = e.usageWorkspaceOptions, t[431] = e.userDisplayName, t[432] = cn) : cn = t[432];
  const Xi = cn;
  let Yi;
  t[433] !== Dp || t[434] !== Xi || t[435] !== b || t[436] !== f ? (Yi = Dp || f === "browse" ? "Search Plugins, Skills, MCPs..." : `Search ${Nqt.find(Hs => Hs.id === b)?.label ?? "items"} for ${Xi()}...`, t[433] = Dp, t[434] = Xi, t[435] = b, t[436] = f, t[437] = Yi) : Yi = t[437];
  const vs = Yi;
  let qc;
  t[438] !== le || t[439] !== _c || t[440] !== e.manage || t[441] !== Er || t[442] !== ta ? (qc = Nb(ASh, {
    servers: e.manage.mcpServers,
    configureServerId: le,
    onConfigureServerIdChange: ue,
    mcp: e.manage,
    resolveUninstallPlugin: Er,
    confirmUninstall: _c,
    onUninstallPlugin: ta
  }), t[438] = le, t[439] = _c, t[440] = e.manage, t[441] = Er, t[442] = ta, t[443] = qc) : qc = t[443];
  const ca = so?.plugin ?? null;
  let Ma, Yl;
  t[444] !== hr ? (Ma = () => hr(!0), Yl = () => hr(!1), t[444] = hr, t[445] = Ma, t[446] = Yl) : (Ma = t[445], Yl = t[446]);
  let Ep;
  t[447] !== ca || t[448] !== Ma || t[449] !== Yl ? (Ep = Nb(MSh, {
    plugin: ca,
    onConfirm: Ma,
    onCancel: Yl
  }), t[447] = ca, t[448] = Ma, t[449] = Yl, t[450] = Ep) : Ep = t[450];
  let lm;
  t[451] !== e.headerBanner ? (lm = Nb("div", {
    className: "cursor-ui-v0g687 cursor-ui-1qg3m7i cursor-ui-8x9d4c cursor-ui-at24cr cursor-ui-ack27t cursor-ui-dj266r cursor-ui-1w4qmfv cursor-ui-h8yej3 cursor-ui-9f619 cursor-ui-2lah0s cursor-ui-1avjwpx cursor-ui-jl7jj cursor-ui-l6bsgv",
    children: e.headerBanner
  }), t[451] = e.headerBanner, t[452] = lm) : lm = t[452];
  let Df;
  t[453] === Symbol.for("react.memo_cache_sentinel") ? (Df = {
    className: "cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-1t1x2f9 cursor-ui-euugli"
  }, t[453] = Df) : Df = t[453];
  let lk;
  t[454] === Symbol.for("react.memo_cache_sentinel") ? (lk = Nb(m_.Icon, {
    name: "search"
  }), t[454] = lk) : lk = t[454];
  let qB;
  t[455] === Symbol.for("react.memo_cache_sentinel") ? (qB = {
    className: "cursor-ui-lyipyv"
  }, t[455] = qB) : qB = t[455];
  let TP;
  t[456] === Symbol.for("react.memo_cache_sentinel") ? (TP = Hs => {
    h(Hs.target.value), Bt();
  }, t[456] = TP) : TP = t[456];
  let a3;
  t[457] !== vs || t[458] !== u ? (a3 = Jq(m_, {
    shape: "pill",
    className: Df.className,
    children: [lk, Nb(m_.Input, {
      ref: i,
      className: qB.className,
      placeholder: vs,
      value: u,
      onChange: TP
    })]
  }), t[457] = vs, t[458] = u, t[459] = a3) : a3 = t[459];
  let Jx;
  t[460] !== f ? (Jx = f === "browse" ? Nb(Sr, {
    variant: "primary",
    tone: "monochrome",
    size: "lg",
    rounded: !0,
    className: "cursor-ui-2lah0s",
    "aria-label": "Manage installed plugins",
    onClick: () => {
      v("manage");
    },
    children: "Manage"
  }) : Jq(Sr, {
    variant: "primary",
    tone: "monochrome",
    size: "lg",
    rounded: !0,
    className: "cursor-ui-2lah0s",
    "aria-label": "Browse Marketplace",
    onClick: () => {
      Bt(), v("browse");
    },
    children: ["Browse", Nb("span", {
      className: "cursor-ui-1s85apg cursor-ui-lrknoy",
      children: " Marketplace"
    })]
  }), t[460] = f, t[461] = Jx) : Jx = t[461];
  let G1;
  t[462] !== a3 || t[463] !== Jx ? (G1 = Jq("div", {
    className: "cursor-ui-v0g687 cursor-ui-1qg3m7i cursor-ui-8x9d4c cursor-ui-at24cr cursor-ui-ack27t cursor-ui-dj266r cursor-ui-1w4qmfv cursor-ui-h8yej3 cursor-ui-9f619 cursor-ui-2lah0s cursor-ui-78zum5 cursor-ui-1q0g3np cursor-ui-6s0dn4 cursor-ui-ehausa cursor-ui-1avjwpx cursor-ui-12h1iku",
    children: [a3, Jx]
  }), t[462] = a3, t[463] = Jx, t[464] = G1) : G1 = t[464];
  let iM;
  t[465] !== qs || t[466] !== oo || t[467] !== dO || t[468] !== S_ || t[469] !== f || t[470] !== vO || t[471] !== e.onAddMarketplace || t[472] !== e.onPickLocalFolder || t[473] !== e.teamDisplayName ? (iM = f === "browse" && !S_ && Nb("div", {
    "data-customize-browse-filter": !0,
    className: "cursor-ui-v0g687 cursor-ui-1qg3m7i cursor-ui-8x9d4c cursor-ui-at24cr cursor-ui-ack27t cursor-ui-dj266r cursor-ui-1w4qmfv cursor-ui-h8yej3 cursor-ui-9f619 cursor-ui-2lah0s cursor-ui-t9g0qb",
    children: Nb(Av_, {
      effectiveFilter: qs,
      groupedMarketplaces: oo,
      teamDisplayName: e.teamDisplayName,
      onCreateMarketplace: e.onAddMarketplace !== void 0 ? () => {
        ce("manual"), ne(!0);
      } : void 0,
      onImportMarketplaceFromGithub: vO,
      onImportMarketplaceFromDisk: e.onPickLocalFolder !== void 0 ? () => {
        dO();
      } : void 0,
      onSelectFilter: Hs => {
        fe(Hs), Bt();
      }
    })
  }), t[465] = qs, t[466] = oo, t[467] = dO, t[468] = S_, t[469] = f, t[470] = vO, t[471] = e.onAddMarketplace, t[472] = e.onPickLocalFolder, t[473] = e.teamDisplayName, t[474] = iM) : iM = t[474];
  let _O;
  t[475] !== S_ || t[476] !== f ? (_O = (f === "manage" || S_) && Nb("div", {
    ref: o,
    className: "cursor-ui-v0g687 cursor-ui-1qg3m7i cursor-ui-8x9d4c cursor-ui-at24cr cursor-ui-ack27t cursor-ui-dj266r cursor-ui-1w4qmfv cursor-ui-h8yej3 cursor-ui-9f619 cursor-ui-2lah0s cursor-ui-t9g0qb"
  }), t[475] = S_, t[476] = f, t[477] = _O) : _O = t[477];
  let B9;
  t[478] !== Gg || t[479] !== S_ || t[480] !== Wf || t[481] !== rS || t[482] !== tx || t[483] !== nD || t[484] !== D || t[485] !== O || t[486] !== Kd || t[487] !== Wv || t[488] !== XN || t[489] !== $1 || t[490] !== f || t[491] !== nx || t[492] !== e || t[493] !== X || t[494] !== wa || t[495] !== po || t[496] !== fi || t[497] !== O9 || t[498] !== Ic || t[499] !== cm ? (B9 = f === "browse" && !S_ && Jq(jSh, {
    children: [po && Jq("section", {
      className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-1oot3zn",
      children: [Nb($s, {
        size: "lg",
        weight: "medium",
        className: "cursor-ui-22095l",
        children: "Discover"
      }), Nb(cf_, {
        plugins: Gg,
        installedPluginIdSet: e.installedPluginIdSet,
        installCountByPluginId: e.teamInstallCountByPluginId,
        onPluginClick: Hs => Ti(Hs, "marketplace")
      })]
    }), fi && Jq("section", {
      className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-1oot3zn",
      children: [Nb("div", {
        className: "cursor-ui-78zum5 cursor-ui-d1x6vq cursor-ui-6s0dn4 cursor-ui-1qughib cursor-ui-4r3nzd cursor-ui-3r2rup cursor-ui-yab65l cursor-ui-1yxiud8",
        children: Jq("h2", {
          className: "cursor-ui-1lliihq cursor-ui-dj266r cursor-ui-1yf7rl7 cursor-ui-at24cr cursor-ui-j3b58b cursor-ui-euugli cursor-ui-fc7y3v cursor-ui-1yxxptd cursor-ui-1yl5bsf cursor-ui-1wd3ewq cursor-ui-bo9e4s",
          children: [Nb("span", {
            className: "cursor-ui-uxw1ft cursor-ui-4b2ntj",
            children: "Popular"
          }), Kd, O9 && Jq(jSh, {
            children: [Nb("span", {
              className: "cursor-ui-uxw1ft cursor-ui-4b2ntj",
              children: "in"
            }), XN]
          })]
        })
      }), Nb(Hf_, {
        rows: cm,
        showCreatorColumn: Ic,
        showUsageIcon: !0,
        usageTooltip: Ic ? "Number of times used by your team in the last 30 days." : "Number of teammates using this plugin.",
        rankOffset: Wv,
        pageNumber: D,
        hasMore: tx,
        totalRows: $1,
        isLoading: nD,
        emptyMessage: rS,
        onPagePrev: () => L(bv_),
        onPageNext: () => L(_v_),
        pageSize: O,
        onPageSizeChange: Hs => {
          F(Hs), Bt();
        }
      })]
    }), Nb("section", {
      className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-135vroj",
      children: Wf ? Nb(wSh, {
        title: "All Plugins",
        plugins: wa,
        installedPluginIdSet: e.installedPluginIdSet,
        onAdd: Hs => {
          e.onInstall(Hs, "user");
        },
        onPluginClick: Hs => Ti(Hs, "marketplace")
      }) : nx.map(Hs => {
        const wl = Hs.marketplace,
          Dh = wl?.teamId !== void 0,
          Xm = wl !== void 0 && Dh && e.canManageTeamMarketplaces === !0 && e.manageTeamMarketplaceClient !== void 0,
          bf = wl !== void 0 && e.manageTeamMarketplaceClient !== void 0 && (wl.userId !== void 0 || Xm);
        return Nb(wSh, {
          ...Hs,
          installedPluginIdSet: e.installedPluginIdSet,
          onAdd: xk => {
            e.onInstall(xk, "user");
          },
          onPluginClick: xk => Ti(xk, "marketplace"),
          emptyState: wl && Xm && Hs.plugins.length === 0 ? Nb(wJi, {
            title: "No plugins yet",
            description: "Add plugins to this marketplace so your team can install them.",
            docsUrl: KTe.plugins.docsUrl,
            onOpenDocsUrl: e.onOpenDocsUrl,
            primaryAction: Nb(Sr, {
              variant: "secondary",
              size: "md",
              onClick: () => Z(wl.id),
              leadingIcon: "add",
              children: "Add plugins"
            })
          }) : void 0,
          endCol: wl && (Xm || bf) ? Nb(bf_, {
            title: Hs.title,
            onManage: Xm ? () => Z(wl.id) : void 0,
            onRemove: bf ? () => {
              te(wl);
            } : void 0,
            isRemoving: X === wl.id
          }) : void 0
        }, Hs.sectionKey);
      })
    })]
  }), t[478] = Gg, t[479] = S_, t[480] = Wf, t[481] = rS, t[482] = tx, t[483] = nD, t[484] = D, t[485] = O, t[486] = Kd, t[487] = Wv, t[488] = XN, t[489] = $1, t[490] = f, t[491] = nx, t[492] = e, t[493] = X, t[494] = wa, t[495] = po, t[496] = fi, t[497] = O9, t[498] = Ic, t[499] = cm, t[500] = B9) : B9 = t[500];
  let SK;
  t[501] !== Dp || t[502] !== fO || t[503] !== xn || t[504] !== qo || t[505] !== Tr || t[506] !== S_ || t[507] !== s || t[508] !== E || t[509] !== r || t[510] !== b || t[511] !== f || t[512] !== zl || t[513] !== vO || t[514] !== e || t[515] !== u ? (SK = (f === "manage" || S_) && Nb(Gg_, {
    controlsSlot: s,
    pinControls: !0,
    manage: e.manage,
    workspaceOptions: e.usageWorkspaceOptions,
    selectedScope: E,
    onSelectedScopeChange: xn,
    manageScopeMultiselectEnabled: r,
    hookExecutionLogDetailsEnabled: e.hookExecutionLogDetailsEnabled,
    userDisplayName: e.userDisplayName,
    searchQuery: u,
    enableGlobalSearch: Dp,
    searchContext: f,
    marketplaceSearchPlugins: zl,
    onInstallPlugin: Hs => e.onInstall(Hs, "user"),
    primitiveDescriptors: e.primitiveDescriptors,
    primitiveDescriptorLoadState: e.primitiveDescriptorLoadState,
    installedPlugins: Tr,
    installModeByPluginId: e.installModeByPluginId,
    isPluginsLoading: e.isLoadingInstalls,
    hasTeam: e.hasTeam,
    teamDisplayName: e.teamDisplayName,
    workspaceName: e.workspaceName,
    selectedTab: b,
    onSelectedTabChange: y,
    onPluginClick: Hs => Ti(Hs, "customize"),
    onOpenPrimitiveSource: e.onOpenPrimitiveSource,
    onPublishSkill: e.onPublishSkill,
    onCopySkillLink: e.onCopySkillLink,
    onSyncSkill: e.onSyncSkill,
    onUnpublishSkill: e.onUnpublishSkill,
    skillsBanner: e.manageSkillsBanner,
    onUninstallPlugin: qo,
    copyToClipboard: e.copyToClipboard,
    onBrowse: () => {
      v("browse");
    },
    onAddPluginFromGitHubRepo: vO,
    onAddPluginFromLocalRepo: fO,
    onOpenDocsUrl: e.onOpenDocsUrl,
    onConfigureMcpServer: Hs => ue(Hs)
  }), t[501] = Dp, t[502] = fO, t[503] = xn, t[504] = qo, t[505] = Tr, t[506] = S_, t[507] = s, t[508] = E, t[509] = r, t[510] = b, t[511] = f, t[512] = zl, t[513] = vO, t[514] = e, t[515] = u, t[516] = SK) : SK = t[516];
  let PT;
  t[517] !== B9 || t[518] !== SK ? (PT = Nb("div", {
    className: "cursor-ui-nbssts cursor-ui-5xjfoy cursor-ui-slcx10 cursor-ui-122zoth cursor-ui-1fx9dl4 cursor-ui-4o0cs4 cursor-ui-1597r2g cursor-ui-liy32w cursor-ui-6ikm8r cursor-ui-1odjw0f cursor-ui-h8yej3 cursor-ui-2lwn1j cursor-ui-1r8uery cursor-ui-s83m0k cursor-ui-1iyjqo2 cursor-ui-1v70q60 cursor-ui-kufosk",
    children: Jq("div", {
      className: "cursor-ui-v0g687 cursor-ui-1qg3m7i cursor-ui-8x9d4c cursor-ui-at24cr cursor-ui-ack27t cursor-ui-dj266r cursor-ui-1w4qmfv cursor-ui-h8yej3 cursor-ui-9f619 cursor-ui-tgesqp cursor-ui-ab0n8b cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-t4v3it",
      children: [B9, SK]
    })
  }), t[517] = B9, t[518] = SK, t[519] = PT) : PT = t[519];
  let ZN;
  t[520] !== e.manageTeamMarketplaceDirectoryGroups ? (ZN = e.manageTeamMarketplaceDirectoryGroups ?? [], t[520] = e.manageTeamMarketplaceDirectoryGroups, t[521] = ZN) : ZN = t[521];
  let U9;
  t[522] !== e.manageTeamMarketplaceOrganizationGroups ? (U9 = e.manageTeamMarketplaceOrganizationGroups ?? [], t[522] = e.manageTeamMarketplaceOrganizationGroups, t[523] = U9) : U9 = t[523];
  let I7;
  t[524] !== oe || t[525] !== ee || t[526] !== vg || t[527] !== e.enableAccessGrants || t[528] !== e.teamDisplayName || t[529] !== ZN || t[530] !== U9 ? (I7 = Nb(a0v, {
    open: ee,
    onOpenChange: ne,
    mode: oe,
    teamName: e.teamDisplayName,
    directoryGroups: ZN,
    organizationGroups: U9,
    enableAccessGrants: e.enableAccessGrants,
    onSubmit: vg
  }), t[524] = oe, t[525] = ee, t[526] = vg, t[527] = e.enableAccessGrants, t[528] = e.teamDisplayName, t[529] = ZN, t[530] = U9, t[531] = I7) : I7 = t[531];
  let zB;
  t[532] !== iD || t[533] !== jB || t[534] !== eW || t[535] !== e ? (zB = iD && e.manageTeamMarketplaceClient && Nb(CTv, {
    open: !0,
    onOpenChange: Hs => {
      Hs || Z(null);
    },
    marketplace: iD,
    teamName: e.teamDisplayName,
    client: e.manageTeamMarketplaceClient,
    plugins: jB,
    isLoadingPlugins: !e.hasLoadedMarketplacePlugins,
    availableGlobalPlugins: eW,
    isLoadingGlobalPlugins: !e.hasLoadedMarketplacePlugins,
    directoryGroups: e.manageTeamMarketplaceDirectoryGroups ?? [],
    organizationGroups: e.manageTeamMarketplaceOrganizationGroups ?? [],
    enableTeamMarketplaceMcps: e.enableTeamMarketplaceMcps,
    renderMcpServerForm: sv_,
    enableAccessGrants: e.enableAccessGrants,
    enableOriginDistribution: e.enableOriginDistribution,
    enablePublishUserSkills: e.enablePublishUserSkills,
    onAfterDelete: () => e.onAfterDeleteTeamMarketplace?.(iD.id)
  }), t[532] = iD, t[533] = jB, t[534] = eW, t[535] = e, t[536] = zB) : zB = t[536];
  const vke = Q !== null;
  let kie;
  t[537] === Symbol.for("react.memo_cache_sentinel") ? (kie = Hs => {
    Hs || te(null);
  }, t[537] = kie) : kie = t[537];
  let Dce;
  t[538] === Symbol.for("react.memo_cache_sentinel") ? (Dce = Nb(Ql.Header, {
    title: "Remove marketplace?",
    description: "This marketplace will be removed from your account. The source repository won't be affected."
  }), t[538] = Dce) : Dce = t[538];
  let rJ;
  t[539] === Symbol.for("react.memo_cache_sentinel") ? (rJ = () => te(null), t[539] = rJ) : rJ = t[539];
  const Pce = X !== null;
  let _ke;
  t[540] !== Pce ? (_ke = Nb(Sr, {
    variant: "text",
    size: "lg",
    onClick: rJ,
    disabled: Pce,
    children: "Cancel"
  }), t[540] = Pce, t[541] = _ke) : _ke = t[541];
  let wie;
  t[542] !== ln || t[543] !== Q ? (wie = () => {
    Q && ln(Q).then(() => te(null));
  }, t[542] = ln, t[543] = Q, t[544] = wie) : wie = t[544];
  const w3e = X !== null,
    Lce = X !== null ? "Removing..." : "Remove";
  let zxe;
  t[545] !== wie || t[546] !== w3e || t[547] !== Lce ? (zxe = Nb(Sr, {
    variant: "outline",
    size: "lg",
    onClick: wie,
    disabled: w3e,
    children: Lce
  }), t[545] = wie, t[546] = w3e, t[547] = Lce, t[548] = zxe) : zxe = t[548];
  let bke;
  t[549] !== _ke || t[550] !== zxe ? (bke = Jq(Ql.Footer, {
    children: [_ke, zxe]
  }), t[549] = _ke, t[550] = zxe, t[551] = bke) : bke = t[551];
  let yke;
  t[552] !== vke || t[553] !== bke ? (yke = Jq(Ql, {
    open: vke,
    onOpenChange: kie,
    size: "md",
    "aria-label": "Remove marketplace confirmation",
    children: [Dce, bke]
  }), t[552] = vke, t[553] = bke, t[554] = yke) : yke = t[554];
  let Zlt;
  return t[555] !== Oy.className || t[556] !== Oy.style || t[557] !== G1 || t[558] !== iM || t[559] !== _O || t[560] !== PT || t[561] !== I7 || t[562] !== zB || t[563] !== yke || t[564] !== qc || t[565] !== Ep || t[566] !== lm ? (Zlt = Jq("div", {
    className: Oy.className,
    style: Oy.style,
    ref: In,
    children: [qc, Ep, lm, G1, iM, _O, PT, I7, zB, yke]
  }), t[555] = Oy.className, t[556] = Oy.style, t[557] = G1, t[558] = iM, t[559] = _O, t[560] = PT, t[561] = I7, t[562] = zB, t[563] = yke, t[564] = qc, t[565] = Ep, t[566] = lm, t[567] = Zlt) : Zlt = t[567], Zlt;