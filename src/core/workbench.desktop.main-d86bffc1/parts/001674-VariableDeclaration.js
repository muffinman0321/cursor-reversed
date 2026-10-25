const t = NJi(568),
    n = dNe(null),
    i = dNe(null),
    r = e.manageScopeMultiselectEnabled !== !1,
    [s, o] = s9(null),
    a = dNe(null),
    [c, l] = s9(Number.POSITIVE_INFINITY),
    [u, h] = s9(""),
    [p, g] = s9(ekh),
    [f, v] = s9("manage"),
    [b, y] = s9("plugins");
  let w;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (w = {
    kind: "user"
  }, t[0] = w) : w = t[0];
  const [E, x] = s9(w),
    A = dNe(!1),
    [M] = s9("last_30d"),
    [D, L] = s9(1),
    [O, F] = s9(10),
    [H, B] = s9(Iv_),
    G = pu(H),
    j = dNe(null),
    [q, z] = s9(null),
    [Y, Z] = s9(null),
    [X, K] = s9(null),
    [Q, te] = s9(null),
    [ee, ne] = s9(!1),
    [oe, ce] = s9("manual"),
    [le, ue] = s9(null);
  let de;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (de = {
    kind: "scope",
    scope: "all"
  }, t[1] = de) : de = t[1];
  const [pe, fe] = s9(de),
    [me, Ce] = s9(void 0),
    [ye, ke] = s9("marketplace"),
    Re = e.onCustomizeViewChange,
    Ne = dNe(!1),
    Ke = dNe(void 0);
  let qe;
  t[2] !== E ? (qe = Yhe(E), t[2] = E, t[3] = qe) : qe = t[3];
  const je = qe;
  let it, Ge;
  t[4] !== je || t[5] !== b || t[6] !== f || t[7] !== Re || t[8] !== me || t[9] !== ye ? (it = () => {
    if (Re === void 0) return;
    const Hs = me !== void 0 ? {
      kind: "detail",
      pluginId: me,
      returnTo: ye
    } : f === "manage" ? {
      kind: "manage",
      tab: b,
      scope: je
    } : {
      kind: "browse"
    };
    if (!Ne.current) {
      Ne.current = !0, Ke.current = void 0;
      return;
    }
    if (Ke.current !== void 0 && av_(Ke.current, Hs)) {
      Ke.current = void 0;
      return;
    }
    Ke.current = void 0, Re(Hs);
  }, Ge = [Re, me, ye, f, b, je], t[4] = je, t[5] = b, t[6] = f, t[7] = Re, t[8] = me, t[9] = ye, t[10] = it, t[11] = Ge) : (it = t[10], Ge = t[11]), B7e(it, Ge);
  const Xe = dNe(e.onSelectedManageWorkspaceChange);
  let Be;
  t[12] !== e.onSelectedManageWorkspaceChange ? (Be = () => {
    Xe.current = e.onSelectedManageWorkspaceChange;
  }, t[12] = e.onSelectedManageWorkspaceChange, t[13] = Be) : Be = t[13], B7e(Be);
  const dt = e.usageWorkspaceOptions ?? [],
    et = e.selectedUsageWorkspaceId !== void 0 && dt.some(Hs => Hs.id === e.selectedUsageWorkspaceId) ? e.selectedUsageWorkspaceId : void 0;
  let Qe;
  t[14] !== e.hasTeam || t[15] !== e.teamDisplayName ? (Qe = e.hasTeam === !0 || (e.teamDisplayName ?? "").trim() !== "", t[14] = e.hasTeam, t[15] = e.teamDisplayName, t[16] = Qe) : Qe = t[16];
  const xe = r && Qe;
  let rt;
  t[17] !== et || t[18] !== r || t[19] !== xe ? (rt = yJi({
    includeUser: !0,
    includeTeam: xe,
    workspaceIds: !r || et === void 0 ? [] : [et]
  }), t[17] = et, t[18] = r, t[19] = xe, t[20] = rt) : rt = t[20];
  const Ue = rt;
  let mt;
  t[21] === Symbol.for("react.memo_cache_sentinel") ? (mt = Hs => {
    const wl = zoe(Hs);
    Xe.current?.(wl.length > 0 ? wl : void 0);
  }, t[21] = mt) : mt = t[21];
  const at = mt;
  let Je;
  t[22] !== Ue ? (Je = Hs => {
    A.current = !1, x(Ue), Ke.current = {
      ...Hs,
      scope: Yhe(Ue)
    }, at(Ue);
  }, t[22] = Ue, t[23] = Je) : Je = t[23];
  const ht = Je,
    Ot = e.setNavigateToView;
  let Tt, Wt;
  t[24] !== ht || t[25] !== r || t[26] !== Ot ? (Tt = () => {
    if (Ot !== void 0) return Ot(Hs => {
      switch (Ke.current = Hs, Hs.kind) {
        case "browse":
          {
            Ce(void 0), v("browse");
            return;
          }
        case "manage":
          {
            if (Ce(void 0), v("manage"), y(Hs.tab), Hs.scope === QSh) {
              ht(Hs);
              return;
            }
            const wl = Iyh(Hs.scope),
              Dh = r ? wl : YCo(wl);
            A.current = !0, x(Dh), Ke.current = {
              ...Hs,
              scope: Yhe(Dh)
            }, at(Dh);
            return;
          }
        case "detail":
          {
            ke(KCo(Hs.returnTo)), Ce(Hs.pluginId);
            return;
          }
      }
    }), () => Ot(void 0);
  }, Wt = [ht, at, r, Ot], t[24] = ht, t[25] = r, t[26] = Ot, t[27] = Tt, t[28] = Wt) : (Tt = t[27], Wt = t[28]), B7e(Tt, Wt);
  let Ht, Pt;
  t[29] !== E || t[30] !== r || t[31] !== b || t[32] !== f || t[33] !== me || t[34] !== ye ? (Ht = () => {
    if (r) return;
    const Hs = YCo(E),
      wl = Yhe(Hs);
    if (wl === Yhe(E)) return;
    Ke.current = me !== void 0 ? {
      kind: "detail",
      pluginId: me,
      returnTo: ye
    } : f === "manage" ? {
      kind: "manage",
      tab: b,
      scope: wl
    } : {
      kind: "browse"
    }, x(Hs);
    const Dh = zoe(Hs);
    Xe.current?.(Dh.length > 0 ? Dh : void 0);
  }, Pt = [E, r, b, f, me, ye], t[29] = E, t[30] = r, t[31] = b, t[32] = f, t[33] = me, t[34] = ye, t[35] = Ht, t[36] = Pt) : (Ht = t[35], Pt = t[36]), B7e(Ht, Pt);
  let Kt, gt;
  t[37] !== Ue || t[38] !== E || t[39] !== b || t[40] !== f || t[41] !== me || t[42] !== ye ? (Kt = () => {
    if (A.current) return;
    const Hs = Ue,
      wl = Yhe(Hs);
    if (wl === Yhe(E)) return;
    Ke.current = me !== void 0 ? {
      kind: "detail",
      pluginId: me,
      returnTo: ye
    } : f === "manage" ? {
      kind: "manage",
      tab: b,
      scope: wl
    } : {
      kind: "browse"
    }, x(Hs);
    const Dh = zoe(Hs),
      Xm = zoe(E);
    (Dh.length !== Xm.length || Dh.some((bf, xk) => bf !== Xm[xk])) && Xe.current?.(Dh.length > 0 ? Dh : void 0);
  }, gt = [Ue, E, me, ye, f, b], t[37] = Ue, t[38] = E, t[39] = b, t[40] = f, t[41] = me, t[42] = ye, t[43] = Kt, t[44] = gt) : (Kt = t[43], gt = t[44]), B7e(Kt, gt);
  let st;
  e: {
    switch (p) {
      case "skills":
        {
          st = "skill";
          break e;
        }
      case "tools":
        {
          st = "mcp";
          break e;
        }
      case "subagents":
        {
          st = "subagent";
          break e;
        }
      case "commands":
        {
          st = "command";
          break e;
        }
      case "plugins":
        {
          st = null;
          break e;
        }
    }
    st = void 0;
  }
  const tt = st;
  let St;
  e: {
    if (tt === null) {
      St = null;
      break e;
    }
    let Hs;
    t[45] !== M || t[46] !== tt ? (Hs = lv_({
      kind: tt,
      dateRange: M
    }), t[45] = M, t[46] = tt, t[47] = Hs) : Hs = t[47], St = Hs;
  }
  const kt = St;
  let bt;
  t[48] === Symbol.for("react.memo_cache_sentinel") ? (bt = () => {
    L(1);
  }, t[48] = bt) : bt = t[48];
  const Bt = bt,
    Xt = e.onAfterDeleteTeamMarketplace;
  let tn;
  t[49] !== Y || t[50] !== Xt || t[51] !== e.manageTeamMarketplaceClient ? (tn = async Hs => {
    const wl = e.manageTeamMarketplaceClient;
    wl !== void 0 && (K(Hs.id), await Promise.resolve().then(() => wl.removeMarketplace({
      marketplaceId: Hs.id,
      teamId: Hs.teamId
    })).then(() => {
      Y === Hs.id && Z(null), Xt?.(Hs.id);
    }).finally(() => {
      K(Dh => Dh === Hs.id ? null : Dh);
    }));
  }, t[49] = Y, t[50] = Xt, t[51] = e.manageTeamMarketplaceClient, t[52] = tn) : tn = t[52];
  const ln = tn,
    an = e.fetchTeamPrimitiveUsage;
  let pn;
  t[53] === Symbol.for("react.memo_cache_sentinel") ? (pn = Hs => {
    if (a.current?.disconnect(), a.current = null, n.current = Hs, Hs === null) return;
    const wl = () => {
      l(Hs.getBoundingClientRect().width);
    };
    if (wl(), typeof ResizeObserver > "u") return;
    const Dh = new ResizeObserver(Xm => {
      const bf = Xm[0]?.contentRect.width;
      if (bf !== void 0) {
        l(bf);
        return;
      }
      wl();
    });
    Dh.observe(Hs), a.current = Dh;
  }, t[53] = pn) : pn = t[53];
  const In = pn,
    {
      ref: Nn
    } = e;
  let Ln, Ni;
  t[54] === Symbol.for("react.memo_cache_sentinel") ? (Ln = () => ({
    focusSearch: () => {
      const Hs = i.current;
      Hs !== null && (Hs.focus({
        preventScroll: !0
      }), Hs.select());
    }
  }), Ni = [], t[54] = Ln, t[55] = Ni) : (Ln = t[54], Ni = t[55]), nv_(Nn, Ln, Ni);
  let Hi;
  t[56] !== e.allMarketplacePlugins || t[57] !== e.manage.mcpServers ? (Hi = KSh(e.allMarketplacePlugins, e.manage.mcpServers), t[56] = e.allMarketplacePlugins, t[57] = e.manage.mcpServers, t[58] = Hi) : Hi = t[58];
  const Qn = Hi;
  let Bn;
  t[59] === Symbol.for("react.memo_cache_sentinel") ? (Bn = (Hs, wl) => {
    ke(wl), Ce(Hs.id);
  }, t[59] = Bn) : Bn = t[59];
  const Ti = Bn;
  let cr;
  t[60] !== e.installedPlugins ? (cr = e.installedPlugins ?? [], t[60] = e.installedPlugins, t[61] = cr) : cr = t[61];
  let _r;
  t[62] !== e.manage.mcpServers || t[63] !== cr ? (_r = KSh(cr, e.manage.mcpServers), t[62] = e.manage.mcpServers, t[63] = cr, t[64] = _r) : _r = t[64];
  const Qr = _r;
  let Dr;
  if (t[65] !== Qr || t[66] !== Qn || t[67] !== e.installedPluginIdSet) {
    Dr = [];
    for (const Hs of e.installedPluginIdSet) {
      const wl = Qr.get(Hs) ?? Qn.get(Hs);
      wl !== void 0 && Dr.push(wl);
    }
    t[65] = Qr, t[66] = Qn, t[67] = e.installedPluginIdSet, t[68] = Dr;
  } else Dr = t[68];
  const si = Dr;
  let Pr;
  if (t[69] !== si || t[70] !== E || t[71] !== e.enabledInstallScopesByPluginId || t[72] !== e.installModeByPluginId || t[73] !== e.installedProjectIdsByPluginId) {
    e: {
      const Hs = zoe(E),
        wl = bf => {
          const xk = e.installedProjectIdsByPluginId.get(bf);
          return xk === void 0 ? !1 : Hs.some(rD => xk.has(rD));
        };
      if (E.kind === "workspace" || E.kind === "workspaces") {
        Pr = si.filter(bf => wl(bf.id));
        break e;
      }
      if (E.kind === "sources") {
        Pr = si.filter(bf => {
          const xk = e.installModeByPluginId?.get(bf.id),
            rD = e.enabledInstallScopesByPluginId.get(bf.id),
            dI = wl(bf.id),
            Uj = xk !== void 0 ? xk === "user" : rD === void 0 || rD.user,
            kK = xk !== void 0 ? xk !== "user" : rD?.team === !0;
          return E.includeUser && Uj || E.includeTeam && kK || dI;
        });
        break e;
      }
      const Dh = E.kind === "team";
      let Xm;
      t[75] !== si || t[76] !== e.enabledInstallScopesByPluginId || t[77] !== e.installModeByPluginId || t[78] !== Dh ? (Xm = si.filter(bf => {
        const xk = e.installModeByPluginId?.get(bf.id);
        if (xk !== void 0) return Dh ? xk !== "user" : xk === "user";
        const rD = e.enabledInstallScopesByPluginId.get(bf.id);
        return rD === void 0 ? !Dh : Dh ? rD.team : rD.user;
      }), t[75] = si, t[76] = e.enabledInstallScopesByPluginId, t[77] = e.installModeByPluginId, t[78] = Dh, t[79] = Xm) : Xm = t[79], Pr = Xm;
    }
    t[69] = si, t[70] = E, t[71] = e.enabledInstallScopesByPluginId, t[72] = e.installModeByPluginId, t[73] = e.installedProjectIdsByPluginId, t[74] = Pr;
  } else Pr = t[74];
  const Tr = Pr,
    wr = e.extensionPluginIds;
  let gs;
  t[80] !== wr || t[81] !== si ? (gs = Hs => si.find(wl => wr?.has(wl.id) !== !0 && zSh(Hs, wl)), t[80] = wr, t[81] = si, t[82] = gs) : gs = t[82];
  const Er = gs,
    [so, ss] = s9(null),
    ra = e.importedPluginIds,
    Vo = e.userLocalPluginIds,
    li = e.enabledInstallScopesByPluginId,
    gr = e.primaryInstallScopeByPluginId,
    es = e.installModeByPluginId;
  let Ra;
  t[83] !== li || t[84] !== wr || t[85] !== ra || t[86] !== es || t[87] !== gr || t[88] !== Vo ? (Ra = Hs => {
    const wl = Hs.id.startsWith("user-local:") || Vo?.has(Hs.id) === !0 || wr?.has(Hs.id) === !0 || ra?.has(Hs.id) === !0,
      Dh = li.get(Hs.id)?.user === !0 || gr.get(Hs.id) === "user" || es?.get(Hs.id) === "team-default";
    return wl || !Dh ? Promise.resolve(!0) : new Promise(Xm => {
      ss(bf => (bf?.resolve(!1), {
        plugin: Hs,
        resolve: Xm
      }));
    });
  }, t[83] = li, t[84] = wr, t[85] = ra, t[86] = es, t[87] = gr, t[88] = Vo, t[89] = Ra) : Ra = t[89];
  const _c = Ra;
  let ji;
  t[90] !== so ? (ji = Hs => {
    so?.resolve(Hs), ss(null);
  }, t[90] = so, t[91] = ji) : ji = t[91];
  const hr = ji,
    Gi = e.onUninstall;
  let bs;
  t[92] !== _c || t[93] !== Gi ? (bs = Hs => {
    _c(Hs).then(wl => {
      wl && Gi(Hs);
    });
  }, t[92] = _c, t[93] = Gi, t[94] = bs) : bs = t[94];
  const qo = bs;
  let Fa;
  t[95] !== Gi ? (Fa = Hs => {
    Gi(Hs);
  }, t[95] = Gi, t[96] = Fa) : Fa = t[96];
  const ta = Fa,
    Ss = e.onSelectedManageWorkspaceChange;
  let la;
  t[97] !== r || t[98] !== Ss ? (la = Hs => {
    const wl = r ? Hs : YCo(Hs);
    A.current = !0, x(wl);
    const Dh = zoe(wl);
    Ss?.(Dh.length > 0 ? Dh : void 0);
  }, t[97] = r, t[98] = Ss, t[99] = la) : la = t[99];
  const xn = la;
  let An;
  t[100] !== e.usageWorkspaceOptions ? (An = new Set((e.usageWorkspaceOptions ?? []).map(Ev_)), t[100] = e.usageWorkspaceOptions, t[101] = An) : An = t[101];
  const Jn = An;
  let or;
  t[102] !== Jn || t[103] !== E || t[104] !== b || t[105] !== f || t[106] !== e || t[107] !== me || t[108] !== ye ? (or = () => {
    if (e.usageWorkspaceOptions === void 0 || e.usageWorkspaceOptions.length === 0) return;
    const Hs = zoe(E);
    if (Hs.length === 0) return;
    const wl = Hs.filter(bf => Jn.has(bf));
    if (wl.length === Hs.length) return;
    const Dh = yJi({
        includeUser: uNe(E),
        includeTeam: Q0t(E),
        workspaceIds: wl
      }),
      Xm = Yhe(Dh);
    Ke.current = me !== void 0 ? {
      kind: "detail",
      pluginId: me,
      returnTo: ye
    } : f === "manage" ? {
      kind: "manage",
      tab: b,
      scope: Xm
    } : {
      kind: "browse"
    }, x(Dh), e.onSelectedManageWorkspaceChange?.(wl.length > 0 ? wl : void 0);
  }, t[102] = Jn, t[103] = E, t[104] = b, t[105] = f, t[106] = e, t[107] = me, t[108] = ye, t[109] = or) : or = t[109];
  let $n;
  t[110] !== Jn || t[111] !== E || t[112] !== b || t[113] !== f || t[114] !== e.onSelectedManageWorkspaceChange || t[115] !== e.usageWorkspaceOptions || t[116] !== me || t[117] !== ye ? ($n = [Jn, E, b, f, e.onSelectedManageWorkspaceChange, e.usageWorkspaceOptions, me, ye], t[110] = Jn, t[111] = E, t[112] = b, t[113] = f, t[114] = e.onSelectedManageWorkspaceChange, t[115] = e.usageWorkspaceOptions, t[116] = me, t[117] = ye, t[118] = $n) : $n = t[118], B7e(or, $n);
  let vi;
  t[119] !== e.marketplaces ? (vi = e.marketplaces ?? [], t[119] = e.marketplaces, t[120] = vi) : vi = t[120];
  let no;
  t[121] !== vi ? (no = xf_(vi), t[121] = vi, t[122] = no) : no = t[122];
  const oo = no;
  let jo;
  t[123] !== oo || t[124] !== pe ? (jo = Af_(pe, oo), t[123] = oo, t[124] = pe, t[125] = jo) : jo = t[125];
  const qs = jo;
  let Ba;
  t[126] !== qs || t[127] !== oo || t[128] !== e.marketplaces ? (Ba = Rf_(qs, e.marketplaces, oo), t[126] = qs, t[127] = oo, t[128] = e.marketplaces, t[129] = Ba) : Ba = t[129];
  const Fc = Ba;
  let iu;
  t[130] !== qs || t[131] !== e.allMarketplacePlugins || t[132] !== e.pluginsByMarketplaceId || t[133] !== Fc ? (iu = Mf_({
    effective: qs,
    allMarketplacePlugins: e.allMarketplacePlugins,
    pluginsByMarketplaceId: e.pluginsByMarketplaceId,
    scopedMarketplaces: Fc
  }), t[130] = qs, t[131] = e.allMarketplacePlugins, t[132] = e.pluginsByMarketplaceId, t[133] = Fc, t[134] = iu) : iu = t[134];
  const gh = iu;
  let Kp;
  e: {
    if (DSh(qs)) {
      Kp = e.teamPinnedPlugins;
      break e;
    }
    let Hs;
    t[135] !== gh ? (Hs = new Set(gh.map(Tv_)), t[135] = gh, t[136] = Hs) : Hs = t[136];
    const wl = Hs;
    let Dh;
    if (t[137] !== e.teamPinnedPlugins || t[138] !== wl) {
      let Xm;
      t[140] !== wl ? (Xm = bf => wl.has(bf.id), t[140] = wl, t[141] = Xm) : Xm = t[141], Dh = e.teamPinnedPlugins.filter(Xm), t[137] = e.teamPinnedPlugins, t[138] = wl, t[139] = Dh;
    } else Dh = t[139];
    Kp = Dh;
  }
  const na = Kp;
  let Zc;
  t[142] !== u || t[143] !== gh ? (Zc = FPe(gh, u), t[142] = u, t[143] = gh, t[144] = Zc) : Zc = t[144];
  const pl = Zc;
  let ia;
  t[145] !== u || t[146] !== na ? (ia = FPe(na, u), t[145] = u, t[146] = na, t[147] = ia) : ia = t[147];
  const Ll = ia;
  let om;
  e: {
    if (e.pluginsByMarketplaceId === void 0) {
      om = void 0;
      break e;
    }
    let Hs;
    if (t[148] !== e.pluginsByMarketplaceId || t[149] !== u) {
      Hs = new Map();
      for (const [wl, Dh] of e.pluginsByMarketplaceId) Hs.set(wl, FPe(Dh, u));
      t[148] = e.pluginsByMarketplaceId, t[149] = u, t[150] = Hs;
    } else Hs = t[150];
    om = Hs;
  }
  const am = om;
  let Ro;
  e: {
    if (e.enableGlobalSearch !== !0 || u.trim() === "") {
      let wl;
      t[151] === Symbol.for("react.memo_cache_sentinel") ? (wl = [], t[151] = wl) : wl = t[151], Ro = wl;
      break e;
    }
    let Hs;
    if (t[152] !== f || t[153] !== e.allMarketplacePlugins || t[154] !== e.installedPluginIdSet || t[155] !== e.teamInstallCountByPluginId || t[156] !== e.teamPinnedPlugins || t[157] !== pl || t[158] !== Ll || t[159] !== u) {
      const wl = f === "browse" ? [...pl, ...Ll] : [...FPe(e.allMarketplacePlugins, u), ...FPe(e.teamPinnedPlugins, u)],
        Dh = new Set(),
        Xm = [];
      for (const dI of wl) Dh.has(dI.id) || e.installedPluginIdSet.has(dI.id) || (Dh.add(dI.id), Xm.push(dI));
      const bf = e.teamInstallCountByPluginId;
      let xk;
      t[161] !== bf ? (xk = (dI, Uj) => {
        const kK = (bf.get(Uj.id) ?? 0) - (bf.get(dI.id) ?? 0);
        return kK !== 0 ? kK : dI.displayName.localeCompare(Uj.displayName);
      }, t[161] = bf, t[162] = xk) : xk = t[162], Hs = uet(Xm, u, Cv_, xk), t[152] = f, t[153] = e.allMarketplacePlugins, t[154] = e.installedPluginIdSet, t[155] = e.teamInstallCountByPluginId, t[156] = e.teamPinnedPlugins, t[157] = pl, t[158] = Ll, t[159] = u, t[160] = Hs;
    } else Hs = t[160];
    Ro = Hs;
  }
  const zl = Ro;
  let th;
  if (t[163] !== pl) {
    th = new Map();
    for (const Hs of pl) th.set(Hs.id, Hs);
    t[163] = pl, t[164] = th;
  } else th = t[164];
  const Mh = th,
    sh = e.usagePrimitiveDescriptors ?? e.primitiveDescriptors,
    Xv = e.onOpenUsagePrimitiveSource ?? e.onOpenPrimitiveSource;
  let Ha;
  t[165] !== sh ? (Ha = hv_(XSh(sh)), t[165] = sh, t[166] = Ha) : Ha = t[166];
  const ch = Ha;
  let tp;
  if (t[167] !== sh) {
    tp = new Map();
    for (const Hs of XSh(sh)) tp.set(ZSh(Hs.kind, Hs.id), Hs);
    t[167] = sh, t[168] = tp;
  } else tp = t[168];
  const J_ = tp,
    sk = f === "browse" && u.trim() === "";
  let ex;
  e: {
    if (!sk) {
      let wl;
      t[169] === Symbol.for("react.memo_cache_sentinel") ? (wl = [], t[169] = wl) : wl = t[169], ex = wl;
      break e;
    }
    let Hs;
    t[170] !== e.installedPluginIdSet || t[171] !== e.teamInstallCountByPluginId || t[172] !== pl ? (Hs = ptf(pl, e.teamInstallCountByPluginId, e.installedPluginIdSet), t[170] = e.installedPluginIdSet, t[171] = e.teamInstallCountByPluginId, t[172] = pl, t[173] = Hs) : Hs = t[173], ex = Hs;
  }
  const Gg = ex;
  let ir;
  e: {
    if (!sk) {
      let Dh;
      t[174] === Symbol.for("react.memo_cache_sentinel") ? (Dh = [], t[174] = Dh) : Dh = t[174], ir = Dh;
      break e;
    }
    const Hs = e.teamInstallCountByPluginId;
    let wl;
    t[175] !== Hs || t[176] !== pl ? (wl = [...pl].map(Dh => ({
      plugin: Dh,
      count: Hs.get(Dh.id) ?? 0
    })).sort(wv_), t[175] = Hs, t[176] = pl, t[177] = wl) : wl = t[177], ir = wl;
  }
  const Hn = ir;
  let Br;
  t[178] === Symbol.for("react.memo_cache_sentinel") ? (Br = Hs => {
    const {
      plugin: wl,
      count: Dh
    } = Hs;
    return {
      id: wl.id,
      name: wl.displayName,
      description: wl.description,
      creator: wl.publisher?.displayName,
      leading: AG(wl, 18),
      usageCount: Dh,
      onRowClick: () => Ti(wl, "marketplace")
    };
  }, t[178] = Br) : Br = t[178];
  const Ys = Br;
  let Xo;
  t[179] !== kt || t[180] !== H ? (Xo = kt !== null ? H.get(kt) : void 0, t[179] = kt, t[180] = H, t[181] = Xo) : Xo = t[181];
  const as = Xo,
    Kl = as !== void 0;
  let Ns;
  e: {
    if (tt === null) {
      Ns = void 0;
      break e;
    }
    let Hs;
    t[182] !== as?.rows ? (Hs = as?.rows ?? [], t[182] = as?.rows, t[183] = Hs) : Hs = t[183];
    let wl;
    t[184] !== tt || t[185] !== Xv || t[186] !== ch || t[187] !== Hs || t[188] !== Mh ? (wl = mv_(Hs, tt, Mh, ch, Xv), t[184] = tt, t[185] = Xv, t[186] = ch, t[187] = Hs, t[188] = Mh, t[189] = wl) : wl = t[189], Ns = wl;
  }
  const go = Ns,
    va = pu(go?.length ?? 0),
    Ic = tt !== null,
    qh = e.usageWorkspaceOptions ?? [],
    Nl = e.leaderboardWorkspaceScope && tt !== null && qh.length === 0,
    ml = e.usagePrimitiveDescriptorLoadState ?? e.primitiveDescriptorLoadState,
    au = e.usagePrimitiveDescriptorLoadFailures ?? e.primitiveDescriptorLoadFailures,
    Hl = tt === null ? !0 : ml?.[tt] ?? !0,
    Vu = tt !== null && (au?.[tt] ?? !1);
  let cp;
  e: {
    if (!Ic) {
      cp = void 0;
      break e;
    }
    let Hs;
    t[190] !== D || t[191] !== O || t[192] !== as?.hasMore || t[193] !== Kl || t[194] !== go ? (Hs = gv_({
      rows: go ?? [],
      pageNumber: D,
      pageSize: O,
      candidateHasMore: as?.hasMore ?? !1,
      streamComplete: Kl
    }), t[190] = D, t[191] = O, t[192] = as?.hasMore, t[193] = Kl, t[194] = go, t[195] = Hs) : Hs = t[195], cp = Hs;
  }
  const Eu = cp,
    Bp = (D - 1) * O,
    Sv = Bp + O;
  let MT;
  t[196] !== Sv || t[197] !== Hn || t[198] !== Bp || t[199] !== Ic || t[200] !== Eu?.rows ? (MT = Ic ? Eu?.rows ?? [] : Hn.slice(Bp, Sv).map(Ys), t[196] = Sv, t[197] = Hn, t[198] = Bp, t[199] = Ic, t[200] = Eu?.rows, t[201] = MT) : MT = t[201];
  const cm = MT;
  let Aw;
  t[202] !== an || t[203] !== Nl || t[204] !== M || t[205] !== D || t[206] !== O || t[207] !== tt || t[208] !== kt || t[209] !== G || t[210] !== e.leaderboardEnabled || t[211] !== va || t[212] !== Vu || t[213] !== Hl ? (Aw = () => {
    if (an === void 0 || e.leaderboardEnabled !== !0 || tt === null || kt === null || Vu || Nl) return;
    const Hs = D * O;
    if (va.current >= Hs) return;
    const Dh = G.current.get(kt),
      Xm = Dh?.nextPageNumber ?? 1;
    if (Dh !== void 0 || !Hl) return;
    const bf = j.current;
    if (bf?.key === kt && bf.pageNumber === Xm) return;
    bf !== null && bf.controller.abort();
    const xk = new AbortController(),
      rD = {
        key: kt,
        pageNumber: Xm,
        controller: xk
      };
    return j.current = rD, z(kt), an({
      primitiveType: tt,
      dateRange: M,
      pageNumber: Xm,
      pageSize: ikh,
      signal: xk.signal
    }).then(dI => {
      xk.signal.aborted || B(Uj => {
        const kK = new Map(Uj),
          Kxe = kK.get(kt),
          _Ve = Kxe !== void 0 && Xm !== 1 ? Kxe.rows : [];
        return kK.set(kt, {
          rows: [..._Ve, ...dI.rows],
          nextPageNumber: Xm + 1,
          hasMore: dI.hasMore
        }), kK;
      });
    }).catch(dI => {
      dI instanceof DOMException && dI.name === "AbortError" || console.error(`[CustomizeView] fetchTeamPrimitiveUsage failed for cacheKey="${kt}" page=${Xm}:`, dI);
    }).finally(() => {
      j.current === rD && (j.current = null, z(null));
    }), () => {
      xk.abort(), j.current === rD && (j.current = null, z(dI => dI === rD.key ? null : dI));
    };
  }, t[202] = an, t[203] = Nl, t[204] = M, t[205] = D, t[206] = O, t[207] = tt, t[208] = kt, t[209] = G, t[210] = e.leaderboardEnabled, t[211] = va, t[212] = Vu, t[213] = Hl, t[214] = Aw) : Aw = t[214];
  let bE;
  t[215] !== an || t[216] !== Nl || t[217] !== M || t[218] !== D || t[219] !== O || t[220] !== tt || t[221] !== kt || t[222] !== e.leaderboardEnabled || t[223] !== Vu || t[224] !== Hl ? (bE = [an, e.leaderboardEnabled, M, D, O, tt, kt, Nl, Vu, Hl], t[215] = an, t[216] = Nl, t[217] = M, t[218] = D, t[219] = O, t[220] = tt, t[221] = kt, t[222] = e.leaderboardEnabled, t[223] = Vu, t[224] = Hl, t[225] = bE) : bE = t[225], B7e(Aw, bE);
  const nS = dNe(null);
  let iS;
  t[226] === Symbol.for("react.memo_cache_sentinel") ? (iS = new Set(), t[226] = iS) : iS = t[226];
  const Xf = dNe(iS);
  let ok, Zf;
  t[227] !== tt || t[228] !== kt || t[229] !== J_ || t[230] !== e.resolvePrimitiveDescriptorAuthorship || t[231] !== e.selectedUsageWorkspaceId || t[232] !== Ic || t[233] !== cm ? (ok = () => {
    const Hs = e.resolvePrimitiveDescriptorAuthorship;
    if (!Ic || Hs === void 0 || tt === null || kt === null) return;
    const wl = `${kt}\0${e.selectedUsageWorkspaceId ?? ""}`;
    nS.current !== wl && (nS.current = wl, Xf.current = new Set());
    const Dh = [];
    for (const Xm of cm) {
      if (Xm.sourceId === void 0) continue;
      const bf = ZSh(tt, Xm.sourceId);
      Xf.current.has(bf) || J_.get(bf)?.authorship !== void 0 || (Xf.current.add(bf), Dh.push({
        primitiveId: Xm.sourceId,
        primitiveKind: tt
      }));
    }
    Dh.length !== 0 && Hs(Dh);
  }, Zf = [tt, kt, J_, e.resolvePrimitiveDescriptorAuthorship, e.selectedUsageWorkspaceId, Ic, cm], t[227] = tt, t[228] = kt, t[229] = J_, t[230] = e.resolvePrimitiveDescriptorAuthorship, t[231] = e.selectedUsageWorkspaceId, t[232] = Ic, t[233] = cm, t[234] = ok, t[235] = Zf) : (ok = t[234], Zf = t[235]), B7e(ok, Zf);
  let u_;
  e: {
    if (Ic) {
      u_ = Eu?.rankOffset ?? 0;
      break e;
    }
    u_ = (D - 1) * O;
  }
  const Wv = u_;
  let y_;
  e: {
    if (Ic) {
      if (Vu) {
        y_ = !1;
        break e;
      }
      y_ = Eu?.hasMore ?? !1;
      break e;
    }
    y_ = Hn.length > D * O;
  }
  const tx = y_,
    $1 = Ic ? void 0 : Hn.length,
    tD = Ic && (as === void 0 || (Eu?.needsMoreCandidates ?? !1)),
    nD = Ic ? an !== void 0 && !Vu && !Nl && (!Hl || q === kt || tD) : !e.hasLoadedMarketplacePlugins || e.isLoadingInstalls;
  let WB;
  t[236] !== e.selectedUsageWorkspaceId ? (WB = Hs => Hs.id === e.selectedUsageWorkspaceId, t[236] = e.selectedUsageWorkspaceId, t[237] = WB) : WB = t[237];
  const OS = qh.find(WB),
    yE = cv_({
      leaderboardCategory: p,
      teamDisplayName: e.teamDisplayName,
      workspaceScopeEnabled: e.leaderboardWorkspaceScope,
      selectedWorkspaceDisplayName: OS?.displayName
    }),
    O9 = yE !== void 0,
    nM = p !== "plugins" && O9 && qh.length > 1 && e.onSelectedUsageWorkspaceChange !== void 0,
    rS = Vu ? "Could not load source metadata for this leaderboard." : Nl ? tkh : void 0;
  let H1, SE, wP;
  t[238] === Symbol.for("react.memo_cache_sentinel") ? (H1 = Hs => {
    Hs !== null && (g(Hs), Bt());
  }, SE = JSh.map(kv_), wP = Nb(VSh, {}), t[238] = H1, t[239] = SE, t[240] = wP) : (H1 = t[238], SE = t[239], wP = t[240]);
  let GB;
  t[241] !== p ? (GB = Nb(_1, {
    "aria-label": "Leaderboard category",
    value: p,
    onValueChange: H1,
    options: SE,
    renderTrigger: wP,
    menuSize: "md",
    contentWidth: 200
  }), t[241] = p, t[242] = GB) : GB = t[242];
  const Kd = GB;
  let DT;
  t[243] !== nM || t[244] !== yE || t[245] !== qh || t[246] !== e ? (DT = yE === void 0 ? null : nM ? Nb(_1, {
    "aria-label": "Workspace usage source",
    value: e.selectedUsageWorkspaceId,
    onValueChange: Hs => {
      Hs !== null && (e.onSelectedUsageWorkspaceChange?.(Hs), Bt());
    },
    options: qh.map(Sv_),
    renderTrigger: Nb(VSh, {}),
    menuSize: "md",
    contentWidth: 240
  }) : Nb("span", {
    className: "cursor-ui-uxw1ft cursor-ui-43mhey cursor-ui-g31tg3",
    children: yE
  }), t[243] = nM, t[244] = yE, t[245] = qh, t[246] = e, t[247] = DT) : DT = t[247];
  const XN = DT;
  let QH;
  e: {
    if (!sk && f !== "browse" && Y === null) {
      let xk;
      t[248] === Symbol.for("react.memo_cache_sentinel") ? (xk = [], t[248] = xk) : xk = t[248], QH = xk;
      break e;
    }
    const Hs = e.teamDisplayName,
      wl = e.teamInstallCountByPluginId;
    let Dh;
    t[249] !== qs ? (Dh = Df_(qs), t[249] = qs, t[250] = Dh) : Dh = t[250];
    const Xm = !Dh;
    let bf;
    t[251] !== e.teamDisplayName || t[252] !== e.teamInstallCountByPluginId || t[253] !== Fc || t[254] !== pl || t[255] !== am || t[256] !== Ll || t[257] !== Xm ? (bf = Ff_({
      allMarketplacePlugins: pl,
      pluginsByMarketplaceId: am,
      marketplaces: Fc,
      teamPinnedPlugins: Ll,
      teamDisplayName: Hs,
      teamInstallCountByPluginId: wl,
      includeCuratedCategorySections: Xm
    }), t[251] = e.teamDisplayName, t[252] = e.teamInstallCountByPluginId, t[253] = Fc, t[254] = pl, t[255] = am, t[256] = Ll, t[257] = Xm, t[258] = bf) : bf = t[258], QH = bf;
  }
  const nx = QH;
  let JH;
  e: {
    if (e.enableGlobalSearch === !0 || f !== "browse" || u.trim() === "") {
      let wl;
      t[259] === Symbol.for("react.memo_cache_sentinel") ? (wl = [], t[259] = wl) : wl = t[259], JH = wl;
      break e;
    }
    let Hs;
    if (t[260] !== nx || t[261] !== e.teamInstallCountByPluginId || t[262] !== u) {
      const wl = new Set(),
        Dh = [];
      for (const rD of nx) for (const dI of rD.plugins) wl.has(dI.id) || (wl.add(dI.id), Dh.push(dI));
      const Xm = e.teamInstallCountByPluginId;
      let bf;
      t[264] !== Xm ? (bf = (rD, dI) => {
        const Uj = (Xm.get(dI.id) ?? 0) - (Xm.get(rD.id) ?? 0);
        return Uj !== 0 ? Uj : rD.displayName.localeCompare(dI.displayName);
      }, t[264] = Xm, t[265] = bf) : bf = t[265], Hs = uet(Dh, u, yv_, bf), t[260] = nx, t[261] = e.teamInstallCountByPluginId, t[262] = u, t[263] = Hs;
    } else Hs = t[263];
    JH = Hs;
  }
  const wa = JH;
  let Ym;
  t[266] !== e.onAddMarketplace ? (Ym = async Hs => {
    const wl = e.onAddMarketplace;
    wl !== void 0 && (await wl(Hs), ne(!1), v("browse"), Bt());
  }, t[266] = e.onAddMarketplace, t[267] = Ym) : Ym = t[267];
  const vg = Ym;
  let uO;
  t[268] !== vg || t[269] !== e.onPickLocalFolder ? (uO = async () => {
    const Hs = e.onPickLocalFolder;
    if (Hs === void 0) return;
    const wl = await Hs();
    if (typeof wl == "string" && wl.length > 0) try {
      await vg({
        scope: "user",
        mode: "import",
        localPath: wl
      });
    } catch {}
  }, t[268] = vg, t[269] = e.onPickLocalFolder, t[270] = uO) : uO = t[270];
  const dO = uO;
  let hO;
  e: {
    if (Y === null) {
      hO = null;
      break e;
    }
    let Hs;
    if (t[271] !== Y || t[272] !== nx) {
      let Dh;
      t[274] !== Y ? (Dh = Xm => Xm.marketplace?.id === Y, t[274] = Y, t[275] = Dh) : Dh = t[275], Hs = nx.find(Dh), t[271] = Y, t[272] = nx, t[273] = Hs;
    } else Hs = t[273];
    hO = Hs?.marketplace ?? null;
  }
  const iD = hO;
  let FL;
  e: {
    if (Y === null) {
      FL = void 0;
      break e;
    }
    if (e.pluginsByMarketplaceId !== void 0) {
      let Xm;
      t[276] !== Y || t[277] !== e.pluginsByMarketplaceId ? (Xm = e.pluginsByMarketplaceId.get(Y) ?? [], t[276] = Y, t[277] = e.pluginsByMarketplaceId, t[278] = Xm) : Xm = t[278], FL = Xm;
      break e;
    }
    let Hs;
    if (t[279] !== Y || t[280] !== nx) {
      let Xm;
      t[282] !== Y ? (Xm = bf => bf.marketplace?.id === Y, t[282] = Y, t[283] = Xm) : Xm = t[283], Hs = nx.find(Xm), t[279] = Y, t[280] = nx, t[281] = Hs;
    } else Hs = t[281];
    const wl = Hs;
    let Dh;
    t[284] !== wl?.plugins ? (Dh = wl?.plugins ?? [], t[284] = wl?.plugins, t[285] = Dh) : Dh = t[285], FL = Dh;
  }
  const jB = FL;
  let F9;
  t[286] !== e.allMarketplacePlugins ? (F9 = e.allMarketplacePlugins.filter(jCo), t[286] = e.allMarketplacePlugins, t[287] = F9) : F9 = t[287];
  const eW = F9;
  let pO;
  e: {
    if (me === void 0) {
      pO = void 0;
      break e;
    }
    let Hs;
    t[288] !== Qn || t[289] !== me ? (Hs = Qn.get(me), t[288] = Qn, t[289] = me, t[290] = Hs) : Hs = t[290];
    const wl = Hs;
    let Dh;
    t[291] !== Qr || t[292] !== me ? (Dh = Qr.get(me), t[291] = Qr, t[292] = me, t[293] = Dh) : Dh = t[293];
    const Xm = Dh;
    if (wl === void 0) {
      pO = Xm;
      break e;
    }
    if (Xm?.loadError !== void 0 && Xm.loadError.length > 0 && wl.loadError !== Xm.loadError) {
      let bf;
      t[294] !== wl || t[295] !== Xm.loadError ? (bf = {
        ...wl,
        loadError: Xm.loadError
      }, t[294] = wl, t[295] = Xm.loadError, t[296] = bf) : bf = t[296], pO = bf;
      break e;
    }
    pO = wl;
  }
  const Qb = pO,
    BL = c <= nkh;
  let VB, tW;
  t[297] === Symbol.for("react.memo_cache_sentinel") ? (VB = dc(rv_()), tW = ri("ui-customize-view", VB.className), t[297] = VB, t[298] = tW) : (VB = t[297], tW = t[298]);
  let Zv;
  t[299] !== e.contentMaxWidth ? (Zv = e.contentMaxWidth !== void 0 ? {
    ...VB.style,
    "--customize-content-max-width": e.contentMaxWidth
  } : VB.style, t[299] = e.contentMaxWidth, t[300] = Zv) : Zv = t[300];
  let Ek;
  t[301] !== Zv ? (Ek = {
    className: tW,
    style: Zv
  }, t[301] = Zv, t[302] = Ek) : Ek = t[302];
  const Oy = Ek,
    W1 = e.pluginDetail.onSelectedPluginChange;
  let ak, ck;