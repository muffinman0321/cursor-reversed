const e = ras(568),
    n = sze(null),
    i = sze(null),
    r = t.manageScopeMultiselectEnabled !== !1,
    [s, o] = y$(null),
    a = sze(null),
    [l, c] = y$(Number.POSITIVE_INFINITY),
    [u, d] = y$(""),
    [h, p] = y$(kff),
    [f, g] = y$("manage"),
    [_, b] = y$("plugins");
  let y;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (y = {
    kind: "user"
  }, e[0] = y) : y = e[0];
  const [S, k] = y$(y),
    w = sze(!1),
    [T] = y$("last_30d"),
    [I, A] = y$(1),
    [P, M] = y$(10),
    [N, O] = y$(sjk),
    U = jo(N),
    j = sze(null),
    [$, H] = y$(null),
    [W, z] = y$(null),
    [K, G] = y$(null),
    [Y, Q] = y$(null),
    [X, ee] = y$(!1),
    [te, ie] = y$("manual"),
    [re, se] = y$(null);
  let oe;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (oe = {
    kind: "scope",
    scope: "all"
  }, e[1] = oe) : oe = e[1];
  const [le, ce] = y$(oe),
    [ae, de] = y$(void 0),
    [ue, pe] = y$("marketplace"),
    me = t.onCustomizeViewChange,
    fe = sze(!1),
    be = sze(void 0);
  let ge;
  e[2] !== S ? (ge = OCe(S), e[2] = S, e[3] = ge) : ge = e[3];
  const _e = ge;
  let Ee, ye;
  e[4] !== _e || e[5] !== _ || e[6] !== f || e[7] !== me || e[8] !== ae || e[9] !== ue ? (Ee = () => {
    if (me === void 0) return;
    const yo = ae !== void 0 ? {
      kind: "detail",
      pluginId: ae,
      returnTo: ue
    } : f === "manage" ? {
      kind: "manage",
      tab: _,
      scope: _e
    } : {
      kind: "browse"
    };
    if (!fe.current) {
      fe.current = !0, be.current = void 0;
      return;
    }
    if (be.current !== void 0 && UUk(be.current, yo)) {
      be.current = void 0;
      return;
    }
    be.current = void 0, me(yo);
  }, ye = [me, ae, ue, f, _, _e], e[4] = _e, e[5] = _, e[6] = f, e[7] = me, e[8] = ae, e[9] = ue, e[10] = Ee, e[11] = ye) : (Ee = e[10], ye = e[11]), Oat(Ee, ye);
  const Te = sze(t.onSelectedManageWorkspaceChange);
  let Ce;
  e[12] !== t.onSelectedManageWorkspaceChange ? (Ce = () => {
    Te.current = t.onSelectedManageWorkspaceChange;
  }, e[12] = t.onSelectedManageWorkspaceChange, e[13] = Ce) : Ce = e[13], Oat(Ce);
  const De = t.usageWorkspaceOptions ?? [],
    Re = t.selectedUsageWorkspaceId !== void 0 && De.some(yo => yo.id === t.selectedUsageWorkspaceId) ? t.selectedUsageWorkspaceId : void 0;
  let Me;
  e[14] !== t.hasTeam || e[15] !== t.teamDisplayName ? (Me = t.hasTeam === !0 || (t.teamDisplayName ?? "").trim() !== "", e[14] = t.hasTeam, e[15] = t.teamDisplayName, e[16] = Me) : Me = e[16];
  const we = r && Me;
  let $e;
  e[17] !== Re || e[18] !== r || e[19] !== we ? ($e = Hos({
    includeUser: !0,
    includeTeam: we,
    workspaceIds: !r || Re === void 0 ? [] : [Re]
  }), e[17] = Re, e[18] = r, e[19] = we, e[20] = $e) : $e = e[20];
  const Le = $e;
  let qe;
  e[21] === Symbol.for("react.memo_cache_sentinel") ? (qe = yo => {
    const fc = Dbe(yo);
    Te.current?.(fc.length > 0 ? fc : void 0);
  }, e[21] = qe) : qe = e[21];
  const Ue = qe;
  let Pe;
  e[22] !== Le ? (Pe = yo => {
    w.current = !1, k(Le), be.current = {
      ...yo,
      scope: OCe(Le)
    }, Ue(Le);
  }, e[22] = Le, e[23] = Pe) : Pe = e[23];
  const Oe = Pe,
    Je = t.setNavigateToView;
  let it, rt;
  e[24] !== Oe || e[25] !== r || e[26] !== Je ? (it = () => {
    if (Je !== void 0) return Je(yo => {
      switch (be.current = yo, yo.kind) {
        case "browse":
          {
            de(void 0), g("browse");
            return;
          }
        case "manage":
          {
            if (de(void 0), g("manage"), b(yo.tab), yo.scope === eal) {
              Oe(yo);
              return;
            }
            const fc = Xpf(yo.scope),
              nh = r ? fc : Jol(fc);
            w.current = !0, k(nh), be.current = {
              ...yo,
              scope: OCe(nh)
            }, Ue(nh);
            return;
          }
        case "detail":
          {
            pe(Zol(yo.returnTo)), de(yo.pluginId);
            return;
          }
      }
    }), () => Je(void 0);
  }, rt = [Oe, Ue, r, Je], e[24] = Oe, e[25] = r, e[26] = Je, e[27] = it, e[28] = rt) : (it = e[27], rt = e[28]), Oat(it, rt);
  let Ke, nt;
  e[29] !== S || e[30] !== r || e[31] !== _ || e[32] !== f || e[33] !== ae || e[34] !== ue ? (Ke = () => {
    if (r) return;
    const yo = Jol(S),
      fc = OCe(yo);
    if (fc === OCe(S)) return;
    be.current = ae !== void 0 ? {
      kind: "detail",
      pluginId: ae,
      returnTo: ue
    } : f === "manage" ? {
      kind: "manage",
      tab: _,
      scope: fc
    } : {
      kind: "browse"
    }, k(yo);
    const nh = Dbe(yo);
    Te.current?.(nh.length > 0 ? nh : void 0);
  }, nt = [S, r, _, f, ae, ue], e[29] = S, e[30] = r, e[31] = _, e[32] = f, e[33] = ae, e[34] = ue, e[35] = Ke, e[36] = nt) : (Ke = e[35], nt = e[36]), Oat(Ke, nt);
  let ze, ct;
  e[37] !== Le || e[38] !== S || e[39] !== _ || e[40] !== f || e[41] !== ae || e[42] !== ue ? (ze = () => {
    if (w.current) return;
    const yo = Le,
      fc = OCe(yo);
    if (fc === OCe(S)) return;
    be.current = ae !== void 0 ? {
      kind: "detail",
      pluginId: ae,
      returnTo: ue
    } : f === "manage" ? {
      kind: "manage",
      tab: _,
      scope: fc
    } : {
      kind: "browse"
    }, k(yo);
    const nh = Dbe(yo),
      Em = Dbe(S);
    (nh.length !== Em.length || nh.some((Vf, Qv) => Vf !== Em[Qv])) && Te.current?.(nh.length > 0 ? nh : void 0);
  }, ct = [Le, S, ae, ue, f, _], e[37] = Le, e[38] = S, e[39] = _, e[40] = f, e[41] = ae, e[42] = ue, e[43] = ze, e[44] = ct) : (ze = e[43], ct = e[44]), Oat(ze, ct);
  let ht;
  e: {
    switch (h) {
      case "skills":
        {
          ht = "skill";
          break e;
        }
      case "tools":
        {
          ht = "mcp";
          break e;
        }
      case "subagents":
        {
          ht = "subagent";
          break e;
        }
      case "commands":
        {
          ht = "command";
          break e;
        }
      case "plugins":
        {
          ht = null;
          break e;
        }
    }
    ht = void 0;
  }
  const xe = ht;
  let lt;
  e: {
    if (xe === null) {
      lt = null;
      break e;
    }
    let yo;
    e[45] !== T || e[46] !== xe ? (yo = $Uk({
      kind: xe,
      dateRange: T
    }), e[45] = T, e[46] = xe, e[47] = yo) : yo = e[47], lt = yo;
  }
  const He = lt;
  let Ne;
  e[48] === Symbol.for("react.memo_cache_sentinel") ? (Ne = () => {
    A(1);
  }, e[48] = Ne) : Ne = e[48];
  const tt = Ne,
    ot = t.onAfterDeleteTeamMarketplace;
  let gt;
  e[49] !== W || e[50] !== ot || e[51] !== t.manageTeamMarketplaceClient ? (gt = async yo => {
    const fc = t.manageTeamMarketplaceClient;
    fc !== void 0 && (G(yo.id), await Promise.resolve().then(() => fc.removeMarketplace({
      marketplaceId: yo.id,
      teamId: yo.teamId
    })).then(() => {
      W === yo.id && z(null), ot?.(yo.id);
    }).finally(() => {
      G(nh => nh === yo.id ? null : nh);
    }));
  }, e[49] = W, e[50] = ot, e[51] = t.manageTeamMarketplaceClient, e[52] = gt) : gt = e[52];
  const pt = gt,
    mt = t.fetchTeamPrimitiveUsage;
  let bt;
  e[53] === Symbol.for("react.memo_cache_sentinel") ? (bt = yo => {
    if (a.current?.disconnect(), a.current = null, n.current = yo, yo === null) return;
    const fc = () => {
      c(yo.getBoundingClientRect().width);
    };
    if (fc(), typeof ResizeObserver > "u") return;
    const nh = new ResizeObserver(Em => {
      const Vf = Em[0]?.contentRect.width;
      if (Vf !== void 0) {
        c(Vf);
        return;
      }
      fc();
    });
    nh.observe(yo), a.current = nh;
  }, e[53] = bt) : bt = e[53];
  const It = bt,
    {
      ref: Et
    } = t;
  let Tt, Gt;
  e[54] === Symbol.for("react.memo_cache_sentinel") ? (Tt = () => ({
    focusSearch: () => {
      const yo = i.current;
      yo !== null && (yo.focus({
        preventScroll: !0
      }), yo.select());
    }
  }), Gt = [], e[54] = Tt, e[55] = Gt) : (Tt = e[54], Gt = e[55]), NUk(Et, Tt, Gt);
  let jt;
  e[56] !== t.allMarketplacePlugins || e[57] !== t.manage.mcpServers ? (jt = vff(t.allMarketplacePlugins, t.manage.mcpServers), e[56] = t.allMarketplacePlugins, e[57] = t.manage.mcpServers, e[58] = jt) : jt = e[58];
  const Ft = jt;
  let Wt;
  e[59] === Symbol.for("react.memo_cache_sentinel") ? (Wt = (yo, fc) => {
    pe(fc), de(yo.id);
  }, e[59] = Wt) : Wt = e[59];
  const nn = Wt;
  let tn;
  e[60] !== t.installedPlugins ? (tn = t.installedPlugins ?? [], e[60] = t.installedPlugins, e[61] = tn) : tn = e[61];
  let gn;
  e[62] !== t.manage.mcpServers || e[63] !== tn ? (gn = vff(tn, t.manage.mcpServers), e[62] = t.manage.mcpServers, e[63] = tn, e[64] = gn) : gn = e[64];
  const Tn = gn;
  let In;
  if (e[65] !== Tn || e[66] !== Ft || e[67] !== t.installedPluginIdSet) {
    In = [];
    for (const yo of t.installedPluginIdSet) {
      const fc = Tn.get(yo) ?? Ft.get(yo);
      fc !== void 0 && In.push(fc);
    }
    e[65] = Tn, e[66] = Ft, e[67] = t.installedPluginIdSet, e[68] = In;
  } else In = e[68];
  const en = In;
  let wn;
  if (e[69] !== en || e[70] !== S || e[71] !== t.enabledInstallScopesByPluginId || e[72] !== t.installModeByPluginId || e[73] !== t.installedProjectIdsByPluginId) {
    e: {
      const yo = Dbe(S),
        fc = Vf => {
          const Qv = t.installedProjectIdsByPluginId.get(Vf);
          return Qv === void 0 ? !1 : yo.some(c1 => Qv.has(c1));
        };
      if (S.kind === "workspace" || S.kind === "workspaces") {
        wn = en.filter(Vf => fc(Vf.id));
        break e;
      }
      if (S.kind === "sources") {
        wn = en.filter(Vf => {
          const Qv = t.installModeByPluginId?.get(Vf.id),
            c1 = t.enabledInstallScopesByPluginId.get(Vf.id),
            U_ = fc(Vf.id),
            rA = Qv !== void 0 ? Qv === "user" : c1 === void 0 || c1.user,
            oE = Qv !== void 0 ? Qv !== "user" : c1?.team === !0;
          return S.includeUser && rA || S.includeTeam && oE || U_;
        });
        break e;
      }
      const nh = S.kind === "team";
      let Em;
      e[75] !== en || e[76] !== t.enabledInstallScopesByPluginId || e[77] !== t.installModeByPluginId || e[78] !== nh ? (Em = en.filter(Vf => {
        const Qv = t.installModeByPluginId?.get(Vf.id);
        if (Qv !== void 0) return nh ? Qv !== "user" : Qv === "user";
        const c1 = t.enabledInstallScopesByPluginId.get(Vf.id);
        return c1 === void 0 ? !nh : nh ? c1.team : c1.user;
      }), e[75] = en, e[76] = t.enabledInstallScopesByPluginId, e[77] = t.installModeByPluginId, e[78] = nh, e[79] = Em) : Em = e[79], wn = Em;
    }
    e[69] = en, e[70] = S, e[71] = t.enabledInstallScopesByPluginId, e[72] = t.installModeByPluginId, e[73] = t.installedProjectIdsByPluginId, e[74] = wn;
  } else wn = e[74];
  const fn = wn,
    xn = t.extensionPluginIds;
  let di;
  e[80] !== xn || e[81] !== en ? (di = yo => en.find(fc => xn?.has(fc.id) !== !0 && gff(yo, fc)), e[80] = xn, e[81] = en, e[82] = di) : di = e[82];
  const Vn = di,
    [Ti, hi] = y$(null),
    Ai = t.importedPluginIds,
    Ci = t.userLocalPluginIds,
    un = t.enabledInstallScopesByPluginId,
    Ln = t.primaryInstallScopeByPluginId,
    Jn = t.installModeByPluginId;
  let Pi;
  e[83] !== un || e[84] !== xn || e[85] !== Ai || e[86] !== Jn || e[87] !== Ln || e[88] !== Ci ? (Pi = yo => {
    const fc = yo.id.startsWith("user-local:") || Ci?.has(yo.id) === !0 || xn?.has(yo.id) === !0 || Ai?.has(yo.id) === !0,
      nh = un.get(yo.id)?.user === !0 || Ln.get(yo.id) === "user" || Jn?.get(yo.id) === "team-default";
    return fc || !nh ? Promise.resolve(!0) : new Promise(Em => {
      hi(Vf => (Vf?.resolve(!1), {
        plugin: yo,
        resolve: Em
      }));
    });
  }, e[83] = un, e[84] = xn, e[85] = Ai, e[86] = Jn, e[87] = Ln, e[88] = Ci, e[89] = Pi) : Pi = e[89];
  const Mi = Pi;
  let $n;
  e[90] !== Ti ? ($n = yo => {
    Ti?.resolve(yo), hi(null);
  }, e[90] = Ti, e[91] = $n) : $n = e[91];
  const Nn = $n,
    Gn = t.onUninstall;
  let Ei;
  e[92] !== Mi || e[93] !== Gn ? (Ei = yo => {
    Mi(yo).then(fc => {
      fc && Gn(yo);
    });
  }, e[92] = Mi, e[93] = Gn, e[94] = Ei) : Ei = e[94];
  const Pn = Ei;
  let An;
  e[95] !== Gn ? (An = yo => {
    Gn(yo);
  }, e[95] = Gn, e[96] = An) : An = e[96];
  const zn = An,
    kn = t.onSelectedManageWorkspaceChange;
  let Di;
  e[97] !== r || e[98] !== kn ? (Di = yo => {
    const fc = r ? yo : Jol(yo);
    w.current = !0, k(fc);
    const nh = Dbe(fc);
    kn?.(nh.length > 0 ? nh : void 0);
  }, e[97] = r, e[98] = kn, e[99] = Di) : Di = e[99];
  const on = Di;
  let Xt;
  e[100] !== t.usageWorkspaceOptions ? (Xt = new Set((t.usageWorkspaceOptions ?? []).map(rjk)), e[100] = t.usageWorkspaceOptions, e[101] = Xt) : Xt = e[101];
  const vn = Xt;
  let Hn;
  e[102] !== vn || e[103] !== S || e[104] !== _ || e[105] !== f || e[106] !== t || e[107] !== ae || e[108] !== ue ? (Hn = () => {
    if (t.usageWorkspaceOptions === void 0 || t.usageWorkspaceOptions.length === 0) return;
    const yo = Dbe(S);
    if (yo.length === 0) return;
    const fc = yo.filter(Vf => vn.has(Vf));
    if (fc.length === yo.length) return;
    const nh = Hos({
        includeUser: rze(S),
        includeTeam: DVt(S),
        workspaceIds: fc
      }),
      Em = OCe(nh);
    be.current = ae !== void 0 ? {
      kind: "detail",
      pluginId: ae,
      returnTo: ue
    } : f === "manage" ? {
      kind: "manage",
      tab: _,
      scope: Em
    } : {
      kind: "browse"
    }, k(nh), t.onSelectedManageWorkspaceChange?.(fc.length > 0 ? fc : void 0);
  }, e[102] = vn, e[103] = S, e[104] = _, e[105] = f, e[106] = t, e[107] = ae, e[108] = ue, e[109] = Hn) : Hn = e[109];
  let Rn;
  e[110] !== vn || e[111] !== S || e[112] !== _ || e[113] !== f || e[114] !== t.onSelectedManageWorkspaceChange || e[115] !== t.usageWorkspaceOptions || e[116] !== ae || e[117] !== ue ? (Rn = [vn, S, _, f, t.onSelectedManageWorkspaceChange, t.usageWorkspaceOptions, ae, ue], e[110] = vn, e[111] = S, e[112] = _, e[113] = f, e[114] = t.onSelectedManageWorkspaceChange, e[115] = t.usageWorkspaceOptions, e[116] = ae, e[117] = ue, e[118] = Rn) : Rn = e[118], Oat(Hn, Rn);
  let Bn;
  e[119] !== t.marketplaces ? (Bn = t.marketplaces ?? [], e[119] = t.marketplaces, e[120] = Bn) : Bn = e[120];
  let Hi;
  e[121] !== Bn ? (Hi = oUk(Bn), e[121] = Bn, e[122] = Hi) : Hi = e[122];
  const vi = Hi;
  let nr;
  e[123] !== vi || e[124] !== le ? (nr = aUk(le, vi), e[123] = vi, e[124] = le, e[125] = nr) : nr = e[125];
  const $i = nr;
  let mi;
  e[126] !== $i || e[127] !== vi || e[128] !== t.marketplaces ? (mi = lUk($i, t.marketplaces, vi), e[126] = $i, e[127] = vi, e[128] = t.marketplaces, e[129] = mi) : mi = e[129];
  const _r = mi;
  let rs;
  e[130] !== $i || e[131] !== t.allMarketplacePlugins || e[132] !== t.pluginsByMarketplaceId || e[133] !== _r ? (rs = cUk({
    effective: $i,
    allMarketplacePlugins: t.allMarketplacePlugins,
    pluginsByMarketplaceId: t.pluginsByMarketplaceId,
    scopedMarketplaces: _r
  }), e[130] = $i, e[131] = t.allMarketplacePlugins, e[132] = t.pluginsByMarketplaceId, e[133] = _r, e[134] = rs) : rs = e[134];
  const As = rs;
  let Wr;
  e: {
    if (tff($i)) {
      Wr = t.teamPinnedPlugins;
      break e;
    }
    let yo;
    e[135] !== As ? (yo = new Set(As.map(ijk)), e[135] = As, e[136] = yo) : yo = e[136];
    const fc = yo;
    let nh;
    if (e[137] !== t.teamPinnedPlugins || e[138] !== fc) {
      let Em;
      e[140] !== fc ? (Em = Vf => fc.has(Vf.id), e[140] = fc, e[141] = Em) : Em = e[141], nh = t.teamPinnedPlugins.filter(Em), e[137] = t.teamPinnedPlugins, e[138] = fc, e[139] = nh;
    } else nh = e[139];
    Wr = nh;
  }
  const Ji = Wr;
  let gs;
  e[142] !== u || e[143] !== As ? (gs = aFe(As, u), e[142] = u, e[143] = As, e[144] = gs) : gs = e[144];
  const zs = gs;
  let Jr;
  e[145] !== u || e[146] !== Ji ? (Jr = aFe(Ji, u), e[145] = u, e[146] = Ji, e[147] = Jr) : Jr = e[147];
  const mo = Jr;
  let ml;
  e: {
    if (t.pluginsByMarketplaceId === void 0) {
      ml = void 0;
      break e;
    }
    let yo;
    if (e[148] !== t.pluginsByMarketplaceId || e[149] !== u) {
      yo = new Map();
      for (const [fc, nh] of t.pluginsByMarketplaceId) yo.set(fc, aFe(nh, u));
      e[148] = t.pluginsByMarketplaceId, e[149] = u, e[150] = yo;
    } else yo = e[150];
    ml = yo;
  }
  const Pa = ml;
  let Or;
  e: {
    if (t.enableGlobalSearch !== !0 || u.trim() === "") {
      let fc;
      e[151] === Symbol.for("react.memo_cache_sentinel") ? (fc = [], e[151] = fc) : fc = e[151], Or = fc;
      break e;
    }
    let yo;
    if (e[152] !== f || e[153] !== t.allMarketplacePlugins || e[154] !== t.installedPluginIdSet || e[155] !== t.teamInstallCountByPluginId || e[156] !== t.teamPinnedPlugins || e[157] !== zs || e[158] !== mo || e[159] !== u) {
      const fc = f === "browse" ? [...zs, ...mo] : [...aFe(t.allMarketplacePlugins, u), ...aFe(t.teamPinnedPlugins, u)],
        nh = new Set(),
        Em = [];
      for (const U_ of fc) nh.has(U_.id) || t.installedPluginIdSet.has(U_.id) || (nh.add(U_.id), Em.push(U_));
      const Vf = t.teamInstallCountByPluginId;
      let Qv;
      e[161] !== Vf ? (Qv = (U_, rA) => {
        const oE = (Vf.get(rA.id) ?? 0) - (Vf.get(U_.id) ?? 0);
        return oE !== 0 ? oE : U_.displayName.localeCompare(rA.displayName);
      }, e[161] = Vf, e[162] = Qv) : Qv = e[162], yo = cot(Em, u, njk, Qv), e[152] = f, e[153] = t.allMarketplacePlugins, e[154] = t.installedPluginIdSet, e[155] = t.teamInstallCountByPluginId, e[156] = t.teamPinnedPlugins, e[157] = zs, e[158] = mo, e[159] = u, e[160] = yo;
    } else yo = e[160];
    Or = yo;
  }
  const go = Or;
  let $s;
  if (e[163] !== zs) {
    $s = new Map();
    for (const yo of zs) $s.set(yo.id, yo);
    e[163] = zs, e[164] = $s;
  } else $s = e[164];
  const ha = $s,
    Jo = t.usagePrimitiveDescriptors ?? t.primitiveDescriptors,
    Ol = t.onOpenUsagePrimitiveSource ?? t.onOpenPrimitiveSource;
  let Zs;
  e[165] !== Jo ? (Zs = GUk(bff(Jo)), e[165] = Jo, e[166] = Zs) : Zs = e[166];
  const io = Zs;
  let Yo;
  if (e[167] !== Jo) {
    Yo = new Map();
    for (const yo of bff(Jo)) Yo.set(yff(yo.kind, yo.id), yo);
    e[167] = Jo, e[168] = Yo;
  } else Yo = e[168];
  const nc = Yo,
    wo = f === "browse" && u.trim() === "";
  let bl;
  e: {
    if (!wo) {
      let fc;
      e[169] === Symbol.for("react.memo_cache_sentinel") ? (fc = [], e[169] = fc) : fc = e[169], bl = fc;
      break e;
    }
    let yo;
    e[170] !== t.installedPluginIdSet || e[171] !== t.teamInstallCountByPluginId || e[172] !== zs ? (yo = fvh(zs, t.teamInstallCountByPluginId, t.installedPluginIdSet), e[170] = t.installedPluginIdSet, e[171] = t.teamInstallCountByPluginId, e[172] = zs, e[173] = yo) : yo = e[173], bl = yo;
  }
  const hl = bl;
  let Fi;
  e: {
    if (!wo) {
      let nh;
      e[174] === Symbol.for("react.memo_cache_sentinel") ? (nh = [], e[174] = nh) : nh = e[174], Fi = nh;
      break e;
    }
    const yo = t.teamInstallCountByPluginId;
    let fc;
    e[175] !== yo || e[176] !== zs ? (fc = [...zs].map(nh => ({
      plugin: nh,
      count: yo.get(nh.id) ?? 0
    })).sort(tjk), e[175] = yo, e[176] = zs, e[177] = fc) : fc = e[177], Fi = fc;
  }
  const Kn = Fi;
  let dr;
  e[178] === Symbol.for("react.memo_cache_sentinel") ? (dr = yo => {
    const {
      plugin: fc,
      count: nh
    } = yo;
    return {
      id: fc.id,
      name: fc.displayName,
      description: fc.description,
      creator: fc.publisher?.displayName,
      leading: Z8(fc, 18),
      usageCount: nh,
      onRowClick: () => nn(fc, "marketplace")
    };
  }, e[178] = dr) : dr = e[178];
  const Gr = dr;
  let es;
  e[179] !== He || e[180] !== N ? (es = He !== null ? N.get(He) : void 0, e[179] = He, e[180] = N, e[181] = es) : es = e[181];
  const Si = es,
    Bs = Si !== void 0;
  let Cr;
  e: {
    if (xe === null) {
      Cr = void 0;
      break e;
    }
    let yo;
    e[182] !== Si?.rows ? (yo = Si?.rows ?? [], e[182] = Si?.rows, e[183] = yo) : yo = e[183];
    let fc;
    e[184] !== xe || e[185] !== Ol || e[186] !== io || e[187] !== yo || e[188] !== ha ? (fc = zUk(yo, xe, ha, io, Ol), e[184] = xe, e[185] = Ol, e[186] = io, e[187] = yo, e[188] = ha, e[189] = fc) : fc = e[189], Cr = fc;
  }
  const Hr = Cr,
    Us = jo(Hr?.length ?? 0),
    _o = xe !== null,
    Li = t.usageWorkspaceOptions ?? [],
    cr = t.leaderboardWorkspaceScope && xe !== null && Li.length === 0,
    ar = t.usagePrimitiveDescriptorLoadState ?? t.primitiveDescriptorLoadState,
    Ki = t.usagePrimitiveDescriptorLoadFailures ?? t.primitiveDescriptorLoadFailures,
    _s = xe === null ? !0 : ar?.[xe] ?? !0,
    Hs = xe !== null && (Ki?.[xe] ?? !1);
  let Is;
  e: {
    if (!_o) {
      Is = void 0;
      break e;
    }
    let yo;
    e[190] !== I || e[191] !== P || e[192] !== Si?.hasMore || e[193] !== Bs || e[194] !== Hr ? (yo = VUk({
      rows: Hr ?? [],
      pageNumber: I,
      pageSize: P,
      candidateHasMore: Si?.hasMore ?? !1,
      streamComplete: Bs
    }), e[190] = I, e[191] = P, e[192] = Si?.hasMore, e[193] = Bs, e[194] = Hr, e[195] = yo) : yo = e[195], Is = yo;
  }
  const Ls = Is,
    xa = (I - 1) * P,
    pa = xa + P;
  let yl;
  e[196] !== pa || e[197] !== Kn || e[198] !== xa || e[199] !== _o || e[200] !== Ls?.rows ? (yl = _o ? Ls?.rows ?? [] : Kn.slice(xa, pa).map(Gr), e[196] = pa, e[197] = Kn, e[198] = xa, e[199] = _o, e[200] = Ls?.rows, e[201] = yl) : yl = e[201];
  const fr = yl;
  let Qa;
  e[202] !== mt || e[203] !== cr || e[204] !== T || e[205] !== I || e[206] !== P || e[207] !== xe || e[208] !== He || e[209] !== U || e[210] !== t.leaderboardEnabled || e[211] !== Us || e[212] !== Hs || e[213] !== _s ? (Qa = () => {
    if (mt === void 0 || t.leaderboardEnabled !== !0 || xe === null || He === null || Hs || cr) return;
    const yo = I * P;
    if (Us.current >= yo) return;
    const nh = U.current.get(He),
      Em = nh?.nextPageNumber ?? 1;
    if (nh !== void 0 || !_s) return;
    const Vf = j.current;
    if (Vf?.key === He && Vf.pageNumber === Em) return;
    Vf !== null && Vf.controller.abort();
    const Qv = new AbortController(),
      c1 = {
        key: He,
        pageNumber: Em,
        controller: Qv
      };
    return j.current = c1, H(He), mt({
      primitiveType: xe,
      dateRange: T,
      pageNumber: Em,
      pageSize: Tff,
      signal: Qv.signal
    }).then(U_ => {
      Qv.signal.aborted || O(rA => {
        const oE = new Map(rA),
          g0 = oE.get(He),
          f6 = g0 !== void 0 && Em !== 1 ? g0.rows : [];
        return oE.set(He, {
          rows: [...f6, ...U_.rows],
          nextPageNumber: Em + 1,
          hasMore: U_.hasMore
        }), oE;
      });
    }).catch(U_ => {
      U_ instanceof DOMException && U_.name === "AbortError" || console.error(`[CustomizeView] fetchTeamPrimitiveUsage failed for cacheKey="${He}" page=${Em}:`, U_);
    }).finally(() => {
      j.current === c1 && (j.current = null, H(null));
    }), () => {
      Qv.abort(), j.current === c1 && (j.current = null, H(U_ => U_ === c1.key ? null : U_));
    };
  }, e[202] = mt, e[203] = cr, e[204] = T, e[205] = I, e[206] = P, e[207] = xe, e[208] = He, e[209] = U, e[210] = t.leaderboardEnabled, e[211] = Us, e[212] = Hs, e[213] = _s, e[214] = Qa) : Qa = e[214];
  let mc;
  e[215] !== mt || e[216] !== cr || e[217] !== T || e[218] !== I || e[219] !== P || e[220] !== xe || e[221] !== He || e[222] !== t.leaderboardEnabled || e[223] !== Hs || e[224] !== _s ? (mc = [mt, t.leaderboardEnabled, T, I, P, xe, He, cr, Hs, _s], e[215] = mt, e[216] = cr, e[217] = T, e[218] = I, e[219] = P, e[220] = xe, e[221] = He, e[222] = t.leaderboardEnabled, e[223] = Hs, e[224] = _s, e[225] = mc) : mc = e[225], Oat(Qa, mc);
  const Fc = sze(null);
  let ac;
  e[226] === Symbol.for("react.memo_cache_sentinel") ? (ac = new Set(), e[226] = ac) : ac = e[226];
  const Bu = sze(ac);
  let Qd, dd;
  e[227] !== xe || e[228] !== He || e[229] !== nc || e[230] !== t.resolvePrimitiveDescriptorAuthorship || e[231] !== t.selectedUsageWorkspaceId || e[232] !== _o || e[233] !== fr ? (Qd = () => {
    const yo = t.resolvePrimitiveDescriptorAuthorship;
    if (!_o || yo === void 0 || xe === null || He === null) return;
    const fc = `${He}\0${t.selectedUsageWorkspaceId ?? ""}`;
    Fc.current !== fc && (Fc.current = fc, Bu.current = new Set());
    const nh = [];
    for (const Em of fr) {
      if (Em.sourceId === void 0) continue;
      const Vf = yff(xe, Em.sourceId);
      Bu.current.has(Vf) || nc.get(Vf)?.authorship !== void 0 || (Bu.current.add(Vf), nh.push({
        primitiveId: Em.sourceId,
        primitiveKind: xe
      }));
    }
    nh.length !== 0 && yo(nh);
  }, dd = [xe, He, nc, t.resolvePrimitiveDescriptorAuthorship, t.selectedUsageWorkspaceId, _o, fr], e[227] = xe, e[228] = He, e[229] = nc, e[230] = t.resolvePrimitiveDescriptorAuthorship, e[231] = t.selectedUsageWorkspaceId, e[232] = _o, e[233] = fr, e[234] = Qd, e[235] = dd) : (Qd = e[234], dd = e[235]), Oat(Qd, dd);
  let wd;
  e: {
    if (_o) {
      wd = Ls?.rankOffset ?? 0;
      break e;
    }
    wd = (I - 1) * P;
  }
  const Zd = wd;
  let $h;
  e: {
    if (_o) {
      if (Hs) {
        $h = !1;
        break e;
      }
      $h = Ls?.hasMore ?? !1;
      break e;
    }
    $h = Kn.length > I * P;
  }
  const eo = $h,
    Vl = _o ? void 0 : Kn.length,
    Ms = _o && (Si === void 0 || (Ls?.needsMoreCandidates ?? !1)),
    da = _o ? mt !== void 0 && !Hs && !cr && (!_s || $ === He || Ms) : !t.hasLoadedMarketplacePlugins || t.isLoadingInstalls;
  let fl;
  e[236] !== t.selectedUsageWorkspaceId ? (fl = yo => yo.id === t.selectedUsageWorkspaceId, e[236] = t.selectedUsageWorkspaceId, e[237] = fl) : fl = e[237];
  const ya = Li.find(fl),
    yc = jUk({
      leaderboardCategory: h,
      teamDisplayName: t.teamDisplayName,
      workspaceScopeEnabled: t.leaderboardWorkspaceScope,
      selectedWorkspaceDisplayName: ya?.displayName
    }),
    jd = yc !== void 0,
    Tm = h !== "plugins" && jd && Li.length > 1 && t.onSelectedUsageWorkspaceChange !== void 0,
    Jd = Hs ? "Could not load source metadata for this leaderboard." : cr ? wff : void 0;
  let Hd, fm, xf;
  e[238] === Symbol.for("react.memo_cache_sentinel") ? (Hd = yo => {
    yo !== null && (p(yo), tt());
  }, fm = Sff.map(ejk), xf = YS(mff, {}), e[238] = Hd, e[239] = fm, e[240] = xf) : (Hd = e[238], fm = e[239], xf = e[240]);
  let C_;
  e[241] !== h ? (C_ = YS(F1, {
    "aria-label": "Leaderboard category",
    value: h,
    onValueChange: Hd,
    options: fm,
    renderTrigger: xf,
    menuSize: "md",
    contentWidth: 200
  }), e[241] = h, e[242] = C_) : C_ = e[242];
  const bo = C_;
  let cp;
  e[243] !== Tm || e[244] !== yc || e[245] !== Li || e[246] !== t ? (cp = yc === void 0 ? null : Tm ? YS(F1, {
    "aria-label": "Workspace usage source",
    value: t.selectedUsageWorkspaceId,
    onValueChange: yo => {
      yo !== null && (t.onSelectedUsageWorkspaceChange?.(yo), tt());
    },
    options: Li.map(JUk),
    renderTrigger: YS(mff, {}),
    menuSize: "md",
    contentWidth: 240
  }) : YS("span", {
    className: "cursor-ui-uxw1ft cursor-ui-43mhey cursor-ui-g31tg3",
    children: yc
  }), e[243] = Tm, e[244] = yc, e[245] = Li, e[246] = t, e[247] = cp) : cp = e[247];
  const Ag = cp;
  let jv;
  e: {
    if (!wo && f !== "browse" && W === null) {
      let Qv;
      e[248] === Symbol.for("react.memo_cache_sentinel") ? (Qv = [], e[248] = Qv) : Qv = e[248], jv = Qv;
      break e;
    }
    const yo = t.teamDisplayName,
      fc = t.teamInstallCountByPluginId;
    let nh;
    e[249] !== $i ? (nh = uUk($i), e[249] = $i, e[250] = nh) : nh = e[250];
    const Em = !nh;
    let Vf;
    e[251] !== t.teamDisplayName || e[252] !== t.teamInstallCountByPluginId || e[253] !== _r || e[254] !== zs || e[255] !== Pa || e[256] !== mo || e[257] !== Em ? (Vf = fUk({
      allMarketplacePlugins: zs,
      pluginsByMarketplaceId: Pa,
      marketplaces: _r,
      teamPinnedPlugins: mo,
      teamDisplayName: yo,
      teamInstallCountByPluginId: fc,
      includeCuratedCategorySections: Em
    }), e[251] = t.teamDisplayName, e[252] = t.teamInstallCountByPluginId, e[253] = _r, e[254] = zs, e[255] = Pa, e[256] = mo, e[257] = Em, e[258] = Vf) : Vf = e[258], jv = Vf;
  }
  const _g = jv;
  let Zg;
  e: {
    if (t.enableGlobalSearch === !0 || f !== "browse" || u.trim() === "") {
      let fc;
      e[259] === Symbol.for("react.memo_cache_sentinel") ? (fc = [], e[259] = fc) : fc = e[259], Zg = fc;
      break e;
    }
    let yo;
    if (e[260] !== _g || e[261] !== t.teamInstallCountByPluginId || e[262] !== u) {
      const fc = new Set(),
        nh = [];
      for (const c1 of _g) for (const U_ of c1.plugins) fc.has(U_.id) || (fc.add(U_.id), nh.push(U_));
      const Em = t.teamInstallCountByPluginId;
      let Vf;
      e[264] !== Em ? (Vf = (c1, U_) => {
        const rA = (Em.get(U_.id) ?? 0) - (Em.get(c1.id) ?? 0);
        return rA !== 0 ? rA : c1.displayName.localeCompare(U_.displayName);
      }, e[264] = Em, e[265] = Vf) : Vf = e[265], yo = cot(nh, u, ZUk, Vf), e[260] = _g, e[261] = t.teamInstallCountByPluginId, e[262] = u, e[263] = yo;
    } else yo = e[263];
    Zg = yo;
  }
  const ga = Zg;
  let th;
  e[266] !== t.onAddMarketplace ? (th = async yo => {
    const fc = t.onAddMarketplace;
    fc !== void 0 && (await fc(yo), ee(!1), g("browse"), tt());
  }, e[266] = t.onAddMarketplace, e[267] = th) : th = e[267];
  const Hh = th;
  let lb;
  e[268] !== Hh || e[269] !== t.onPickLocalFolder ? (lb = async () => {
    const yo = t.onPickLocalFolder;
    if (yo === void 0) return;
    const fc = await yo();
    if (typeof fc == "string" && fc.length > 0) try {
      await Hh({
        scope: "user",
        mode: "import",
        localPath: fc
      });
    } catch {}
  }, e[268] = Hh, e[269] = t.onPickLocalFolder, e[270] = lb) : lb = e[270];
  const s1 = lb;
  let yv;
  e: {
    if (W === null) {
      yv = null;
      break e;
    }
    let yo;
    if (e[271] !== W || e[272] !== _g) {
      let nh;
      e[274] !== W ? (nh = Em => Em.marketplace?.id === W, e[274] = W, e[275] = nh) : nh = e[275], yo = _g.find(nh), e[271] = W, e[272] = _g, e[273] = yo;
    } else yo = e[273];
    yv = yo?.marketplace ?? null;
  }
  const $v = yv;
  let qy;
  e: {
    if (W === null) {
      qy = void 0;
      break e;
    }
    if (t.pluginsByMarketplaceId !== void 0) {
      let Em;
      e[276] !== W || e[277] !== t.pluginsByMarketplaceId ? (Em = t.pluginsByMarketplaceId.get(W) ?? [], e[276] = W, e[277] = t.pluginsByMarketplaceId, e[278] = Em) : Em = e[278], qy = Em;
      break e;
    }
    let yo;
    if (e[279] !== W || e[280] !== _g) {
      let Em;
      e[282] !== W ? (Em = Vf => Vf.marketplace?.id === W, e[282] = W, e[283] = Em) : Em = e[283], yo = _g.find(Em), e[279] = W, e[280] = _g, e[281] = yo;
    } else yo = e[281];
    const fc = yo;
    let nh;
    e[284] !== fc?.plugins ? (nh = fc?.plugins ?? [], e[284] = fc?.plugins, e[285] = nh) : nh = e[285], qy = nh;
  }
  const V1 = qy;
  let fy;
  e[286] !== t.allMarketplacePlugins ? (fy = t.allMarketplacePlugins.filter(Kol), e[286] = t.allMarketplacePlugins, e[287] = fy) : fy = e[287];
  const pS = fy;
  let o1;
  e: {
    if (ae === void 0) {
      o1 = void 0;
      break e;
    }
    let yo;
    e[288] !== Ft || e[289] !== ae ? (yo = Ft.get(ae), e[288] = Ft, e[289] = ae, e[290] = yo) : yo = e[290];
    const fc = yo;
    let nh;
    e[291] !== Tn || e[292] !== ae ? (nh = Tn.get(ae), e[291] = Tn, e[292] = ae, e[293] = nh) : nh = e[293];
    const Em = nh;
    if (fc === void 0) {
      o1 = Em;
      break e;
    }
    if (Em?.loadError !== void 0 && Em.loadError.length > 0 && fc.loadError !== Em.loadError) {
      let Vf;
      e[294] !== fc || e[295] !== Em.loadError ? (Vf = {
        ...fc,
        loadError: Em.loadError
      }, e[294] = fc, e[295] = Em.loadError, e[296] = Vf) : Vf = e[296], o1 = Vf;
      break e;
    }
    o1 = fc;
  }
  const Af = o1,
    Cb = l <= Cff;
  let C1, m_;
  e[297] === Symbol.for("react.memo_cache_sentinel") ? (C1 = Cc(OUk()), m_ = pi("ui-customize-view", C1.className), e[297] = C1, e[298] = m_) : (C1 = e[297], m_ = e[298]);
  let Qm;
  e[299] !== t.contentMaxWidth ? (Qm = t.contentMaxWidth !== void 0 ? {
    ...C1.style,
    "--customize-content-max-width": t.contentMaxWidth
  } : C1.style, e[299] = t.contentMaxWidth, e[300] = Qm) : Qm = e[300];
  let Qf;
  e[301] !== Qm ? (Qf = {
    className: m_,
    style: Qm
  }, e[301] = Qm, e[302] = Qf) : Qf = e[302];
  const bf = Qf,
    pg = t.pluginDetail.onSelectedPluginChange;
  let rf, Ed;