var Xji = $_i.memo(i(function ({
  selectedRepo: e,
  onRepoSelect: a,
  className: s = "",
  hasCachedData: l = !1,
  onOpenChange: u,
  largeFonts: p = !1,
  disabled: m = !1,
  open: b,
  keyboardShortcutHint: g,
  hideConnectGithubPrompt: _ = !1,
  alignMenuLeft: k = !1,
  alignMenuRight: x = !1,
  shortPlaceholder: C = !1,
  placeholderText: E,
  notConnectedText: A,
  connectSource: $ = "BACKGROUND_AGENT_WEB",
  onAddRepositoriesClick: I,
  onAddEnvironmentClick: R,
  onNewRepositoryClick: M,
  isNewRepositorySelected: P = !1,
  newRepositoryLabel: j = VJr,
  multiSelect: L = !1,
  selectedRepos: z,
  onRepoDeselect: B,
  getRepoDisabledReason: F,
  isRepoSelectedOverride: q,
  includeSelectedReposOutsideSearch: H = !0,
  disableMultiRepoSelectionConstraints: Z = !1,
  maxMultiRepoSelectionCount: V,
  renderTrigger: K,
  mobileTriggerTone: X,
  includeTeamOwnedRepos: J,
  isTeamAdmin: te,
  teamScopeOnly: ne = !1,
  scmProviderFilter: ie,
  scmProviderSections: W = !1,
  maxResultsForProvider: oe,
  additionalRepos: le,
  environments: Q,
  selectedEnvironmentId: ce,
  onEnvironmentSelect: de,
  allowClearSelection: pe = !1,
  isNoRepositorySelected: ye = !1,
  onClearSelection: ue,
  clearSelectionLabel: ge = Ree,
  clearSelectionIconName: we = "home",
  clearSelectionTooltip: Ce,
  onSelectMultipleRepositories: Ae,
  onSelectSingleRepository: Se,
  environmentTargetsOnly: je = !1,
  allowedRepoIdentityKeys: He
}) {
  const Ue = L0(),
    et = Ue.capabilities.isMobileDevice,
    ut = Ue.capabilities.MobileDropdownDrawer,
    nt = Q !== void 0,
    Ve = je && nt && !L,
    [Ie, De] = y$e(""),
    Ze = Ue.useRepositoryOptions({
      includeTeamOwnedRepos: J,
      isTeamAdmin: te,
      teamScopeOnly: ne
    }),
    Ge = Ze.data?.searchDebounceMs !== void 0 && Ze.data.searchDebounceMs > 0 ? Ze.data.searchDebounceMs : Wji,
    [at] = p0e(Ie, Ge),
    Me = Ue.useAdditionalRepositoryOptions({
      enabled: !m,
      search: at
    }),
    We = Ue.useRepositoryOptionSearch?.({
      search: at,
      enabled: !m,
      includeTeamOwnedRepos: J,
      isTeamAdmin: te,
      teamScopeOnly: ne
    }),
    re = We?.data ?? Vji,
    Je = Ue.integrationAuth.githubConnected,
    rt = _d(() => dQr(Ze.data, Je), [Ze.data, Je]),
    lt = Ze.isLoading,
    Fe = Ze.isFetching ?? !1,
    ze = Me.isLoading,
    Re = Me.isFetching ?? !1,
    vt = rt.githubConnectedOnly,
    Rt = rt.gitlabConnectedOnly,
    ht = rt.gitlabConnectedInstanceUuids,
    wt = _d(() => ne ? rt.installations.filter(Pn => Pn.needsTeamScope !== !0) : rt.installations, [rt.installations, ne]),
    dn = Ie.trim(),
    Vt = at.trim(),
    bn = We?.isFetching ?? !1,
    St = dn.length > 0 && (dn !== Vt || Fe || bn),
    qt = dn.length > 0 && (Fe || bn),
    [fn, Rn] = y$e(!1),
    Hn = R_i(null),
    Gt = E || (C ? "Select" : "Select repository"),
    vn = L ? "Search repositories" : Ve ? "Search environments..." : (Q?.length ?? 0) > 0 ? "Search repositories, environments..." : "Search repositories...",
    Bn = Je ? lt || ze ? "Loading repositories..." : Ve ? "No multi-repo environments available" : "No repositories available" : A ?? "Connect GitHub to see repositories",
    pr = !Je,
    on = He !== void 0,
    zn = vt && !on,
    gn = Rt && !on,
    Ke = zn || gn,
    $r = R !== void 0 && nt && Je,
    Dr = M !== void 0,
    Hi = pr || zn || gn || $r || Dr,
    Vn = Fe || Re;
  SYn(() => {
    b !== void 0 && Rn(b);
  }, [b]), ptn(fn, u);
  const [mr, Ji] = y$e(dze),
    [Ca, fa] = y$e(pze),
    po = Ng(() => {
      Ji(dze()), fa(pze());
    }, []);
  SYn(() => {
    fn && po();
  }, [fn, po]);
  const fs = Ue.useRepoCommitCounts?.(),
    to = _d(() => uQr(fs?.data), [fs?.data]),
    Dc = Ue.usePreferredRepoSource?.(),
    Zo = L && Dc !== void 0 ? "github" : Dc,
    bo = Zo !== void 0,
    yo = _d(() => [...(le ?? []), ...(Me.data ?? [])], [le, Me.data]),
    xn = ie === "github" || ie === "origin",
    ca = _d(() => W && (ie === void 0 || xn) && yo.some(Pn => S8(Pn)), [W, yo, ie, xn]),
    pi = _d(() => {
      const Pn = ca,
        Er = i(ro => {
          if (Pn && xn) {
            const rc = Pee(ro);
            return rc === "github" || rc === "origin";
          }
          return aQr(ro, ie);
        }, "rowMatchesScmProviderFilter"),
        Ir = !bo && !Pn,
        si = new Map(),
        Qo = new Map();
      for (const ro of yo) (bo || Pn) && ro.mirrorGithubNodeId !== void 0 && ro.mirrorGithubNodeId !== "" && (si.set(Pf(ro.mirrorGithubNodeId), ro), ro.mirrorSourceForge !== void 0 && Qo.set(Pf(ro.mirrorGithubNodeId), ro.mirrorSourceForge));
      const es = i(ro => {
          if (!Pn || !si.has(Pf(ro))) return;
          const rc = Qo.get(Pf(ro));
          if (rc !== void 0) return rc === "origin" ? "mirror" : "source";
        }, "githubRowMirrorRole"),
        Ro = new Set(),
        ha = new Set(),
        no = i(ro => Pn && ro !== void 0 ? ` ${R8(ro)}` : "", "pairSearchSuffix"),
        wh = wt.flatMap(ro => ro.repos.map(rc => {
          const _h = rc.owner?.trim() || "",
            zb = R8(rc),
            z0 = to.get(zb) ?? 0;
          Ro.add(Qy(rc));
          const cp = si.get(Pf(rc.repoNodeId));
          cp !== void 0 && !Pn && (ha.add(Pf(rc.repoNodeId)), Ro.add(Qy(cp)));
          const Bb = Pn ? rc : Etn({
              githubRepo: rc,
              mirroredOriginRow: cp,
              preferredRepoSource: Zo,
              scmProviderFilter: ie
            }),
            ym = es(rc.repoNodeId),
            F3 = oze(rc, !1, ym, Ir);
          return {
            repo: Bb,
            displayName: F3,
            searchText: `${F3} ${zb}${no(cp)}`,
            installationName: ro.repos.length > 0 && _h || "Unknown",
            commitCount: z0,
            mirrorRole: ym
          };
        }));
      let Pw = new Map();
      if (Pn) Pw = Atn(wt, re);else for (const ro of re) si.has(Pf(ro.repoNodeId)) && ha.add(Pf(ro.repoNodeId));
      const O8 = yo.filter(ro => ro.mirrorGithubNodeId === void 0 || ro.mirrorGithubNodeId === "" || !ha.has(Pf(ro.mirrorGithubNodeId))).map(ro => {
          const rc = ro,
            _h = Pn && ro.mirrorGithubNodeId !== void 0 && ro.mirrorGithubNodeId !== "" ? Pf(ro.mirrorGithubNodeId) : void 0,
            z0 = _h !== void 0 && ro.mirrorSourceForge !== void 0 ? ro.mirrorSourceForge === "origin" ? "source" : "mirror" : void 0,
            cp = oze(rc, !1, z0, Ir),
            Bb = R8(rc),
            ym = _h === void 0 ? void 0 : Pw.get(_h);
          return {
            repo: rc,
            displayName: cp,
            searchText: `${cp} ${Bb}${no(ym)}`,
            installationName: S8(rc) ? Hji : nQr,
            commitCount: 0,
            mirrorRole: z0
          };
        }),
        eI = new Set(),
        Lf = O8.filter(ro => {
          if (!Er(ro.repo)) return !1;
          const rc = Qy(ro.repo);
          return Ro.has(rc) || eI.has(rc) ? !1 : (eI.add(rc), !0);
        }),
        vv = new Set([...Ro, ...Lf.map(ro => Qy(ro.repo))]),
        tI = [];
      for (const ro of re) {
        const rc = si.get(Pf(ro.repoNodeId)),
          _h = Pn ? ro : Etn({
            githubRepo: ro,
            mirroredOriginRow: rc,
            preferredRepoSource: Zo,
            scmProviderFilter: ie
          });
        if (!Er(_h)) continue;
        const zb = Qy(_h);
        if (vv.has(zb) || !Pn && rc !== void 0 && vv.has(Qy(ro))) continue;
        vv.add(zb), !Pn && rc !== void 0 && (vv.add(Qy(ro)), vv.add(Qy(rc)));
        const z0 = es(ro.repoNodeId),
          cp = oze(ro, !1, z0, Ir),
          Bb = R8(ro);
        tI.push({
          repo: _h,
          displayName: cp,
          searchText: `${cp} ${Bb}${no(rc)}`,
          installationName: ro.owner?.trim() || "Unknown",
          commitCount: to.get(Bb) ?? 0,
          mirrorRole: z0
        });
      }
      const nI = ie === void 0 ? wh : wh.filter(ro => Er(ro.repo)),
        D3 = [];
      if (L && q === void 0 && z !== void 0) for (const ro of z) {
        const rc = ro.trim();
        if (rc === "" || wh.some(ym => C3(ym.repo, ro)) || yo.some(ym => C3(ym, ro)) || re.some(ym => C3(ym, ro))) continue;
        const zb = Bq(rc),
          z0 = /^https?:\/\//i.test(rc),
          cp = {
            repoNodeId: rc,
            owner: zb.owner,
            name: zb.name || rc,
            htmlUrl: z0 ? rc.replace(/\/+$/, "") : "",
            installationId: "0",
            archived: !1
          };
        if (cp.htmlUrl !== "" && !Er(cp)) continue;
        const Bb = vtn(cp, !1, Ir);
        D3.push({
          repo: cp,
          displayName: Bb,
          searchText: `${Bb} ${R8(cp)}`,
          installationName: cp.owner?.trim() || "Unknown",
          commitCount: 0
        });
      }
      return [...Lf, ...nI, ...tI, ...D3];
    }, [wt, to, xn, q, bo, L, Zo, yo, ie, z, re, ca]),
    Pr = _d(() => {
      const Pn = new Map();
      if (!bo && !ca) return Pn;
      for (const Er of yo) {
        if (Er.mirrorGithubNodeId === void 0 || Er.mirrorGithubNodeId === "") continue;
        const Ir = Pf(Er.mirrorGithubNodeId),
          si = Pf(Er.repoNodeId);
        Pn.set(Ir, si), Pn.set(si, Ir);
      }
      return Pn;
    }, [bo, yo, ca]),
    qa = _d(() => {
      const Pn = new Map();
      if (!bo && !ca) return Pn;
      const Er = Atn(wt, re);
      for (const Ir of yo) {
        if (Ir.mirrorGithubNodeId === void 0 || Ir.mirrorGithubNodeId === "") continue;
        const si = Er.get(Pf(Ir.mirrorGithubNodeId));
        si !== void 0 && (Pn.set(si.repoNodeId, Ir), Pn.set(Ir.repoNodeId, si));
      }
      return Pn;
    }, [wt, bo, yo, re, ca]),
    Na = Ng((Pn, Er) => {
      if (C3(Pn, Er)) return !0;
      const Ir = qa.get(Pn.repoNodeId);
      return Ir !== void 0 && C3(Ir, Er);
    }, [qa]),
    Jo = _d(() => {
      const Pn = [...pi].sort((Qo, es) => es.commitCount !== Qo.commitCount ? es.commitCount - Qo.commitCount : Qo.displayName.localeCompare(es.displayName)),
        Er = i(Qo => Qo.installationName === nQr, "isPrivateWorkerRow"),
        Ir = Pn.filter(Er),
        si = Pn.filter(Qo => !Er(Qo));
      return [...Ir, ...si];
    }, [pi]),
    xs = _d(() => {
      const Pn = TJr(Q ?? []);
      return Ve ? Pn.filter(IJr) : Pn;
    }, [Q, Ve]),
    Fc = _d(() => RJr(xs), [xs]),
    kc = !L,
    Ud = _d(() => {
      if (Ve) return iQr;
      const Pn = kc ? Jo.filter(Er => !PJr(Er.repo, Fc)) : Jo;
      return He === void 0 ? Pn : Pn.filter(Er => ytn(Er.repo, He));
    }, [He, Fc, kc, Ve, Jo]),
    mc = Ng(Pn => y0e(Pn), []),
    as = pi.length > Gji ? at : Ie,
    fc = _d(() => {
      const Pn = as.trim();
      if (!Pn) {
        if (dn.length > 0) return iQr;
        const Ro = Stn(Ud, oe);
        if (!L || q !== void 0 || z === void 0 || z.length === 0) return Ro;
        const ha = new Set(Ro.map(wh => wh.repo.repoNodeId));
        return [...Ud.filter(wh => !ha.has(wh.repo.repoNodeId) && z.some(Pw => Na(wh.repo, Pw))), ...Ro];
      }
      const Er = Pn.toLowerCase(),
        Ir = aze(Ud.filter(Ro => Ro.searchText.toLowerCase().includes(Er)), Pn, xtn, (Ro, ha) => cze.compare(R8(Ro.repo), R8(ha.repo))),
        si = Stn(Ir, oe);
      if (!L || z === void 0 || z.length === 0 || !H) return si;
      const Qo = new Set(si.map(Ro => Ro.repo.repoNodeId));
      return [...Ud.filter(Ro => {
        if (Ro.mirrorRole === "mirror" || Qo.has(Ro.repo.repoNodeId)) return !1;
        if (q !== void 0) {
          const ha = Pee(Ro.repo);
          return oe?.[ha] === void 0 && q(Ro.repo);
        }
        return z.some(ha => Na(Ro.repo, ha));
      }), ...si];
    }, [Ud, as, dn, L, z, q, Na, H, oe]),
    af = _d(() => {
      if (xs.length === 0) return [];
      const Pn = [...xs].sort((Ir, si) => mc(Ir).localeCompare(mc(si))),
        Er = as.trim();
      return Er.length === 0 ? Pn : aze(Pn.filter(Ir => jJr(Ir, mc(Ir), Er)), Er, Ir => Ctn(Ir, mc(Ir)), (Ir, si) => cze.compare(mc(Ir), mc(si)));
    }, [xs, as, mc]),
    Cr = _d(() => {
      if (ce !== void 0) return (Q ?? []).find(Pn => Pn.id === ce);
    }, [Q, ce]),
    so = mr.length > 0,
    Ts = _d(() => so ? Ud.filter(Pn => Pn.mirrorRole !== "mirror").map(Pn => ({
      item: Pn,
      key: Pf(Pn.repo.repoNodeId)
    })) : [], [so, Ud]),
    hs = _d(() => {
      const Pn = [];
      Ca.forEach((Ir, si) => {
        const Qo = af.find(es => es.id === Ir.environmentId);
        Qo && Pn.push({
          kind: "environment",
          environment: Qo,
          lastUsedAt: Rtn(Ir, si)
        });
      });
      const Er = [];
      return mr.forEach((Ir, si) => {
        const Qo = Pf(Ir.repoNodeId),
          es = Ts.find(Ro => Ttn(Ro.key, Qo, Pr))?.item;
        es && Er.push({
          kind: "repo",
          repoData: es,
          lastUsedAt: Rtn(Ir, si)
        });
      }), [...Pn, ...Er].sort((Ir, si) => si.lastUsedAt - Ir.lastUsedAt).slice(0, Bji);
    }, [Ca, mr, af, Ts, Pr]),
    r2 = _d(() => {
      const Pn = new Set(hs.flatMap(Ir => Ir.kind === "environment" ? [Ir.environment.id] : []));
      return {
        otherEnvironmentItems: af.filter(Ir => !Pn.has(Ir.id))
      };
    }, [af, hs]),
    od = _d(() => {
      const Pn = hs.flatMap(si => si.kind === "repo" ? [si.repoData] : []),
        Er = new Set(Pn.map(si => si.repo.repoNodeId)),
        Ir = fc.filter(si => !Er.has(si.repo.repoNodeId));
      return {
        recentRepoItems: Pn,
        otherRepoItems: Ir
      };
    }, [fc, hs]),
    Su = _d(() => {
      if (!L || z === void 0 || z.length === 0) return {
        selected: [],
        unselected: fc
      };
      const Pn = [],
        Er = [];
      for (const Ir of fc) Ir.mirrorRole !== "mirror" && (q !== void 0 ? q(Ir.repo) : z.some(Qo => Na(Ir.repo, Qo))) ? Pn.push(Ir) : Er.push(Ir);
      return {
        selected: Pn,
        unselected: Er
      };
    }, [fc, L, z, q, Na]),
    of = _d(() => {
      if (!nt) return [];
      const Pn = as ? af : r2.otherEnvironmentItems,
        Er = L ? [...Su.selected, ...Su.unselected] : as ? fc : od.otherRepoItems,
        Ir = [...Pn.map(si => ({
          kind: "environment",
          environment: si,
          sortKey: mc(si)
        })), ...Er.map(si => ({
          kind: "repo",
          item: si,
          sortKey: si.displayName
        }))];
      return as.trim().length === 0 ? Ir.sort((si, Qo) => cze.compare(si.sortKey, Qo.sortKey)) : aze(Ir, as, si => si.kind === "repo" ? xtn(si.item) : Ctn(si.environment, si.sortKey), (si, Qo) => cze.compare(si.sortKey, Qo.sortKey));
    }, [nt, as, af, r2.otherEnvironmentItems, L, Su.selected, Su.unselected, fc, od.otherRepoItems, mc]),
    Tp = _d(() => {
      if (!L || z === void 0 || z.length === 0) return;
      const Pn = pi.find(Er => Er.mirrorRole !== "mirror" && (q !== void 0 ? q(Er.repo) : z.some(Ir => Na(Er.repo, Ir))))?.repo;
      if (Pn !== void 0) return _ee(Pn);
      for (const Er of z) {
        const Ir = oen(Er);
        if (Ir !== void 0) return Ir;
      }
    }, [pi, L, z, q, Na]),
    Kl = _d(() => {
      if (!e) return;
      if (pi.find(Ir => uze(Ir.repo.repoNodeId, e.repoNodeId, Pr)) !== void 0) return e;
      const Er = pi.find(Ir => C3(Ir.repo, e.repoNodeId) || C3(Ir.repo, e.htmlUrl));
      if (Er !== void 0) return Er.repo;
      if (l) return e;
    }, [e, pi, l, Pr]),
    Xl = Ng(() => {
      Rn(!1), De("");
    }, []),
    Xp = Ng(() => {
      Xl();
    }, [Xl]),
    $p = _tn({
      allowClearSelection: pe,
      disabled: m,
      hasClearHandler: ue !== void 0
    }),
    sd = Ng(() => {
      Xl(), ye || ue?.();
    }, [Xl, ye, ue]),
    sp = _d(() => L && z !== void 0 ? EOe(z, Gt) : ye ? ge : P ? j : Cr ? mc(Cr) : Kl ? KJr(Kl, !bo) : lt ? "Loading..." : !Je && !_ ? "Connect GitHub" : Gt, [Cr, Kl, Je, _, lt, ge, ye, P, j, L, bo, Gt, z, mc]),
    Fb = Ng(Pn => {
      if (L && z !== void 0) {
        if (q !== void 0) {
          if (q(Pn)) return !0;
          const Er = qa.get(Pn.repoNodeId);
          return Er !== void 0 && q(Er);
        }
        return z.some(Er => Na(Pn, Er));
      }
      return ce !== void 0 || Kl === void 0 ? !1 : uze(Kl.repoNodeId, Pn.repoNodeId, Pr);
    }, [L, z, q, qa, Na, ce, Kl, Pr]),
    i2 = Ng(Pn => {
      if (!L || Fb(Pn)) return;
      const Er = F?.(Pn);
      if (Er !== void 0) return Er;
      if (Z) return;
      const Ir = z === void 0 ? void 0 : COe({
        selectedCount: z.length,
        maxMultiRepoSelectionCount: V
      });
      if (Ir !== void 0) return Ir;
      const si = _ee(Pn);
      if (z !== void 0 && z.length > 0 && Tp === void 0 || Tp !== void 0 && si !== Tp) return JJr;
    }, [F, Fb, L, z, Tp, Z, V]),
    M3 = _d(() => {
      const Pn = new Set();
      for (const Er of pi) Er.mirrorRole === "mirror" && Pn.add(Er.repo.repoNodeId);
      return Pn;
    }, [pi]),
    bv = Ng(Pn => Pn.mirrorRole === "mirror" ? rQr(Pn.repo) : i2(Pn.repo), [i2]),
    m6 = Ng(Pn => {
      if (M3.has(Pn.repoNodeId)) return;
      if (L && Fb(Pn)) {
        const Ir = z === void 0 || z.some(Qo => C3(Pn, Qo)),
          si = qa.get(Pn.repoNodeId);
        B?.(Ir || si === void 0 ? Pn : si);
        return;
      }
      if (L && i2(Pn) !== void 0) return;
      let Er = Pn;
      if (!ca && !L && Kl !== void 0 && Pn.repoNodeId !== Kl.repoNodeId && uze(Pn.repoNodeId, Kl.repoNodeId, Pr)) {
        const Ir = ie === "origin" ? "origin" : ie !== void 0 ? "github" : Zo;
        (S8(Kl) ? "origin" : "github") === Ir && (Er = Kl);
      }
      cQr(Er, Pr.get(Pf(Er.repoNodeId))), po(), a(Er), L || Xl();
    }, [a, B, Xl, L, Fb, z, i2, po, Kl, qa, Pr, M3, ie, Zo, ca]),
    P3 = Ng(Pn => {
      lQr(Pn), po(), de?.(Pn), Xl();
    }, [de, Xl, po]),
    Gd = Ng(() => {
      Ae?.();
    }, [Ae]),
    Ug = Ng(() => {
      Se?.();
    }, [Se]),
    Yl = Ng(() => {
      Rn(!1), Ue.integrationAuth.onConnect("github", {
        source: $
      });
    }, [$, Ue.integrationAuth]),
    j3 = _d(() => ht.length === 1 ? ht[0] : BYr, [ht]),
    yv = Ng(() => {
      Rn(!1), Ue.integrationAuth.onConnect("gitlab", {
        gitlabInstanceUuid: j3,
        source: $
      });
    }, [$, j3, Ue.integrationAuth]),
    bm = Ng(() => {
      I?.(), Yl();
    }, [Yl, I]),
    $w = Ng(() => {
      I?.(), yv();
    }, [yv, I]),
    Iw = Ng(async () => {
      if (Vn) return;
      const Pn = rt.forceRefreshRepos ?? Ze.refetch;
      await Promise.all([Pn(), Me.refetch()]);
    }, [Me, Vn, rt.forceRefreshRepos, Ze]),
    Nw = _d(() => [...(pr ? [{
      id: "connect-github",
      onClick: Yl,
      icon: Ho(Mn, {
        name: "github",
        size: "sm",
        color: "tertiary",
        className: Zp("automations-repo-picker-row-label__icon", Nee.base)
      }),
      label: "Connect GitHub"
    }] : []), ...(zn || gn ? [{
      id: "add-repositories",
      onClick: zn && gn ? void 0 : zn ? bm : $w,
      icon: Ho(Mn, {
        name: "plus",
        size: "base",
        color: "tertiary",
        className: Zp("automations-repo-picker-row-label__icon", Nee.base)
      }),
      label: "Add Repositories",
      subActions: zn && gn ? [{
        id: "add-github-repositories",
        label: "GitHub",
        icon: Ho(Mn, {
          name: "github",
          size: "sm",
          color: "tertiary",
          className: Zp("automations-repo-picker-row-label__icon", Nee.base)
        }),
        onClick: bm
      }, {
        id: "add-gitlab-repositories",
        label: "GitLab",
        icon: Ho(iIe, {
          size: 12,
          className: Zp("automations-repo-picker-row-label__icon", Nee.base)
        }),
        onClick: $w
      }] : void 0
    }] : []), ...(Ke ? [{
      id: "refresh-repositories",
      disabled: Vn,
      onClick: Iw,
      icon: Ho(Mn, {
        name: "sync",
        size: "sm",
        color: "tertiary",
        modifier: Vn ? "spin" : void 0,
        className: Zp("automations-repo-picker-glyph-xs", jji.base)
      }),
      label: Vn ? "Refreshing..." : "Refresh"
    }] : []), ...($r ? [{
      id: "add-environment",
      onClick: i(() => {
        R?.(), Rn(!1);
      }, "onClick"),
      icon: Ho(Mn, {
        name: "plus",
        size: "base",
        color: "tertiary",
        className: Zp("automations-repo-picker-row-label__icon", Nee.base)
      }),
      label: "Add Environment"
    }] : []), ...(Dr ? [{
      id: "new-repository",
      onClick: i(() => {
        M?.(), Rn(!1);
      }, "onClick"),
      icon: Ho(Mn, {
        name: "plus",
        size: "base",
        color: "tertiary",
        className: Zp("automations-repo-picker-row-label__icon", Nee.base)
      }),
      label: j,
      selected: P
    }] : [])], [bm, $w, Yl, R, M, P, j, Iw, Vn, Ke, $r, zn, gn, pr, Dr]),
    Rw = Ve ? Jo.length > 0 : fc.length > 0,
    wv = nt && Rw && (L ? Se !== void 0 : Ie.trim().length === 0 && Ae !== void 0),
    {
      pickerGroups: Ob,
      pickerRowByKey: Gg
    } = _d(() => {
      const Pn = [],
        Er = [],
        Ir = new Map(),
        si = i((es, Ro, ha) => {
          if (ha.length !== 0) {
            for (const no of ha) Pn.push(no), Ir.set(no.key, no);
            Er.push(Ro === void 0 ? {
              id: es,
              items: ha.map(no => no.key)
            } : {
              id: es,
              title: Ro,
              items: ha.map(no => no.key)
            });
          }
        }, "addGroup"),
        Qo = i(({
          key: es,
          item: Ro,
          checkbox: ha,
          includeTooltip: no = !0
        }) => ({
          kind: "repo",
          key: es,
          item: Ro,
          checkbox: ha,
          includeTooltip: no
        }), "repoRow");
      if (L && !nt) {
        if (si("selected", "Selected", Su.selected.map(es => Qo({
          key: `selected-${es.repo.repoNodeId}`,
          item: es,
          checkbox: ca,
          includeTooltip: ca
        }))), ca) for (const es of lze(Su.unselected)) si(es.key, es.title, es.items.map(Ro => Qo({
          key: `provider-${es.key}-${Ro.repo.repoNodeId}`,
          item: Ro,
          checkbox: !0
        })));else si("unselected", void 0, Su.unselected.map(es => Qo({
          key: `unselected-${es.repo.repoNodeId}`,
          item: es,
          checkbox: !1
        })));
      } else if (nt) {
        const es = Ie ? [] : hs,
          Ro = [];
        $p && !Ie && Ro.push({
          kind: "clear",
          key: "clear-selection"
        });
        for (const no of es) no.kind === "environment" ? Ro.push({
          kind: "environment",
          key: `recent-environment-${no.environment.id}`,
          environment: no.environment
        }) : Ro.push(Qo({
          key: `recent-repo-${no.repoData.repo.repoNodeId}`,
          item: no.repoData,
          checkbox: !1
        }));
        si("recents", "Recents", Ro);
        const ha = of.map(no => no.kind === "environment" ? {
          kind: "environment",
          key: `environment-${no.environment.id}`,
          environment: no.environment
        } : Qo({
          key: `repo-${no.item.repo.repoNodeId}`,
          item: no.item,
          checkbox: L
        }));
        (ha.length > 0 || wv) && si("all", wv ? "All" : void 0, ha);
      } else {
        const es = Ie ? fc : od.otherRepoItems,
          Ro = [];
        if ($p && !Ie && Ro.push({
          kind: "clear",
          key: "clear-selection"
        }), !Ie) for (const ha of od.recentRepoItems) Ro.push(Qo({
          key: `recent-repo-${ha.repo.repoNodeId}`,
          item: ha,
          checkbox: !1
        }));
        if (si("recents", "Recents", Ro), es.length > 0 || Ie) if (ca) for (const ha of lze(es)) si(ha.key, ha.title, ha.items.map(no => Qo({
          key: `provider-${ha.key}-${no.repo.repoNodeId}`,
          item: no,
          checkbox: !1
        })));else si("repos", void 0, es.map(ha => Qo({
          key: `repo-${ha.repo.repoNodeId}`,
          item: ha,
          checkbox: !1
        })));
      }
      return {
        pickerGroups: Er,
        pickerRowByKey: Ir
      };
    }, [fc, od.otherRepoItems, od.recentRepoItems, hs, of, nt, L, Su.selected, Su.unselected, Ie, $p, ca, wv]),
    f6 = _d(() => {
      const Pn = i(({
          id: ha,
          label: no
        }) => ({
          id: `section-${ha}`,
          displayName: no,
          data: {
            kind: "sectionHeader",
            label: no
          },
          interactive: !1
        }), "createHeaderItem"),
        Er = i((ha, no) => ({
          id: `${no}-environment-${ha.id}`,
          displayName: mc(ha),
          data: {
            kind: "environment",
            environment: ha
          },
          interactive: kc
        }), "createEnvironmentItem"),
        Ir = i((ha, no, wh = !1) => ({
          id: `${no}-repo-${ha.repo.repoNodeId}`,
          displayName: ha.displayName,
          data: {
            kind: "repo",
            repo: ha.repo,
            mirror: ha.mirrorRole === "mirror" || void 0
          },
          interactive: !wh && bv(ha) === void 0
        }), "createRepoItem"),
        si = i((ha, no, wh) => {
          for (const Pw of lze(no)) ha.push(Pn({
            id: `${wh}-${Pw.key}-section`,
            label: Pw.title
          })), ha.push(...Pw.items.map(O8 => Ir(O8, wh)));
        }, "pushGroupedRepoItems"),
        Qo = i((ha, no) => ha.kind === "environment" ? Er(ha.environment, no) : Ir(ha.item, no), "createMergedListItem");
      if (Ie.trim().length > 0) {
        const ha = nt ? of.map(no => Qo(no, "search")) : fc.map(no => Ir(no, "search"));
        return qt && ha.length > 0 && ha.push({
          id: "search-loading-more",
          displayName: "Loading more repositories...",
          data: {
            kind: "status",
            label: "Loading more repositories..."
          },
          interactive: !1
        }), ha;
      }
      if (nt) {
        const ha = [];
        return hs.length > 0 && (ha.push(Pn({
          id: "recent",
          label: "Recent"
        })), ha.push(...hs.map(no => no.kind === "environment" ? Er(no.environment, "recent") : Ir(no.repoData, "recent", L)))), of.length > 0 && ha.push(...of.map(no => Qo(no, "repository"))), ha;
      }
      const es = L ? [...Su.selected, ...Su.unselected] : od.otherRepoItems,
        Ro = [];
      return !L && od.recentRepoItems.length > 0 && (Ro.push(Pn({
        id: "recent",
        label: "Recent"
      })), Ro.push(...od.recentRepoItems.map(ha => Ir(ha, "recent")))), es.length > 0 && (ca ? si(Ro, es, "repository") : Ro.push(...es.map(ha => Ir(ha, "repository")))), Ro;
    }, [kc, fc, bv, od.otherRepoItems, od.recentRepoItems, qt, hs, of, nt, L, Su.selected, Su.unselected, Ie, ca, mc]),
    t7 = Ng((Pn, Er, Ir) => {
      switch (Pn.data.kind) {
        case "status":
          return Ho("div", {
            className: Zp("automations-repo-picker-empty__message", zJr()),
            children: Pn.data.label
          });
        case "sectionHeader":
          return Ho("div", {
            className: Zp("automations-repo-picker-mobile-section-header", Rji.base),
            children: Pn.data.label
          });
        case "environment":
          {
            const Qo = Pn.data.environment.id === ce;
            return M4("div", {
              className: Zp("automations-repo-picker-mobile-row", BJr.base),
              children: [M4("div", {
                className: Zp("automations-repo-picker-mobile-row__main", WJr.base),
                children: [Ho(Mn, {
                  name: "folders",
                  size: "base",
                  color: "tertiary",
                  className: Zp("automations-repo-picker-mobile-row__icon", GJr.base)
                }), Ho("div", {
                  className: Zp("automations-repo-picker-mobile-row__copy", UJr.base),
                  children: Ho("div", {
                    className: Zp("automations-repo-picker-mobile-row__name", HJr.base),
                    children: u6(Pn.displayName, Ir)
                  })
                })]
              }), Qo && Ho(Mn, {
                name: "check",
                size: "xl",
                className: Zp("automations-repo-picker-mobile-row__check", qJr.base)
              })]
            });
          }
        case "repo":
          {
            const si = Pn.data.repo,
              Qo = Pn.data.mirror === !0,
              es = Fb(si);
            return M4("div", {
              className: Zp("automations-repo-picker-mobile-row", BJr.base),
              children: [M4("div", {
                className: Zp("automations-repo-picker-mobile-row__main", WJr.base),
                children: [nt && Ho(Mn, {
                  name: "folder",
                  size: "base",
                  color: "tertiary",
                  className: Zp("automations-repo-picker-mobile-row__icon", GJr.base)
                }), M4("div", {
                  className: Zp("automations-repo-picker-mobile-row__copy", UJr.base),
                  children: [Ho("div", {
                    className: Ne({
                      rootClass: "ui-automations-repo-picker-mobile-row__name",
                      stylexStyles: [HJr.base, Qo && Nji.base],
                      className: Qo ? "automations-repo-picker-mobile-row__name automations-repo-picker-mobile-row__name--muted" : "automations-repo-picker-mobile-row__name"
                    }).className,
                    children: u6(Pn.displayName, Ir)
                  }), Ho("div", {
                    className: Ne({
                      rootClass: "ui-automations-repo-picker-mobile-row__meta",
                      stylexStyles: [$ji.base, Iji.base],
                      className: "automations-repo-picker-mobile-row__meta automations-repo-picker-mobile-row__meta--truncate"
                    }).className,
                    children: u6(w0e(si), Ir)
                  })]
                })]
              }), es && Ho(Mn, {
                name: "check",
                size: "xl",
                className: Zp("automations-repo-picker-mobile-row__check", qJr.base)
              })]
            });
          }
        default:
          return Pn.data;
      }
    }, [Fb, nt, ce]),
    _v = _d(() => {
      const Pn = [];
      P && Pn.push("new-repository");
      for (const Er of Gg.values()) switch (Er.kind) {
        case "clear":
          ye && !L && Cr === void 0 && Kl === void 0 && Pn.push(Er.key);
          break;
        case "environment":
          Er.environment.id === ce && kc && Pn.push(Er.key);
          break;
        case "repo":
          {
            Fb(Er.item.repo) && !$tn(Er, L, nt) && Pn.push(Er.key);
            break;
          }
        default:
          return Er;
      }
      return Pn;
    }, [Cr, Kl, kc, P, ye, Fb, nt, L, Gg, ce]),
    a2 = Ng(Pn => {
      const Er = Nw.find(si => si.id === Pn);
      if (Er !== void 0) return Xen(Er);
      const Ir = Gg.get(Pn);
      if (Ir === void 0) return Pn;
      switch (Ir.kind) {
        case "clear":
          return ge;
        case "environment":
          return mc(Ir.environment);
        case "repo":
          {
            const si = w0e(Ir.item.repo);
            return si === "" ? Ir.item.displayName : `${Ir.item.displayName} ${si}`;
          }
        default:
          return Ir;
      }
    }, [ge, mc, Nw, Gg]);
  if (et && ut !== void 0) return M4(CAt, {
    children: [Ho(ren, {
      isOpen: fn,
      onClick: () => {
        m || Rn(!0);
      },
      disabled: m,
      className: s,
      largeFonts: p,
      tone: X,
      "data-tooltip-id": m ? "insufficient-permissions-tooltip" : void 0,
      "data-tooltip-place": m ? "top" : void 0,
      "data-tooltip-content": m ? "Insufficient permissions to update setting" : void 0,
      label: sp
    }), Ho(ut, {
      isOpen: fn,
      onOpenChange: Pn => {
        Pn ? Rn(!0) : Xp();
      },
      items: f6,
      onItemSelect: Pn => {
        switch (Pn.data.kind) {
          case "repo":
            m6(Pn.data.repo);
            return;
          case "environment":
            P3(Pn.data.environment);
            return;
          case "sectionHeader":
          case "status":
            return;
          default:
            return Pn.data;
        }
      },
      searchPlaceholder: vn,
      noItemsText: Bn,
      closeOnSelect: L === !1,
      onSearchChange: De,
      renderItem: t7,
      isSearching: St,
      searchingText: "Searching..."
    })]
  });
  const n7 = M4($a, {
      type: "button",
      variant: "text",
      size: "sm",
      disabled: m,
      "aria-label": sp,
      title: m ? "Insufficient permissions to update setting" : void 0,
      "data-vr": "picker-repository",
      children: [sp, Ho(Mn, {
        name: "chevron-down",
        size: 11,
        color: "tertiary"
      })]
    }),
    o2 = x ? "bottom-end" : k ? "bottom-start" : "bottom",
    r7 = nt ? "min(400px, calc(100vh - 14rem))" : "min(340px, calc(100vh - 14rem))",
    Wg = nt || pi.length > 0,
    i7 = {
      id: "scm-footer",
      items: Nw.map(Pn => Pn.id)
    },
    L3 = Hi ? [...Ob, i7] : Ob,
    $1 = Ob.some(Pn => Pn.id === "all"),
    Mw = wv ? Ho($a, {
      type: "button",
      variant: "text",
      tone: "secondary",
      frame: "content",
      size: "sm",
      onClick: L ? Ug : Gd,
      children: L ? "Select One" : "Select Multiple"
    }) : void 0,
    xi = Ob.length === 0 ? St ? "Searching..." : Ie ? "No Results" : Bn : qt ? "Loading more repositories..." : null,
    Ki = K ? K({
      ref: Hn,
      onClick: i(() => {}, "onClick"),
      isOpen: fn
    }) : n7,
    Hs = N_i(Ki) ? I_i(Ki, {
      "data-vr": "picker-repository"
    }) : Ki,
    Zc = i(Pn => {
      const Er = Gg.get(Pn);
      if (Er === void 0) return null;
      switch (Er.kind) {
        case "clear":
          return Ho(mn.Item, {
            disabled: L,
            leading: Ho(Mn, {
              name: we,
              size: "base",
              color: "tertiary"
            }),
            onSelect: L ? void 0 : sd,
            title: typeof Ce == "string" ? Ce : void 0,
            value: Er.key,
            children: sze(Ce, ge)
          }, Er.key);
        case "environment":
          {
            const Ir = Er.environment,
              si = QJr(Ir);
            return Ho(mn.Item, {
              disabled: !kc,
              leading: Ho(Mn, {
                name: "folders",
                size: "base",
                color: "tertiary"
              }),
              onSelect: kc ? () => P3(Ir) : void 0,
              title: typeof si == "string" ? si : void 0,
              value: Er.key,
              children: sze(si, Ho(Itn, {
                children: u6(mc(Ir), Ie)
              }))
            }, Er.key);
          }
        case "repo":
          {
            const Ir = Er.item,
              si = bv(Ir),
              Qo = Er.includeTooltip ? si ?? YJr(Ir.repo) : si,
              es = Ir.mirrorRole === "mirror",
              Ro = Fb(Ir.repo),
              ha = $tn(Er, L, nt),
              no = nt && !Er.checkbox ? Ho(Mn, {
                name: "folder",
                size: "base",
                color: "tertiary"
              }) : void 0;
            return Ho(mn.Item, {
              disabled: si !== void 0 || ha,
              leading: no,
              onSelect: es || ha ? void 0 : wh => {
                L && wh.preventDefault(), m6(Ir.repo);
              },
              title: typeof Qo == "string" ? Qo : void 0,
              trailing: Er.checkbox ? Ho(mn.ItemIndicator, {
                variant: "checkbox"
              }) : es && Ro ? Ho(Mn, {
                name: "check",
                size: "sm",
                color: "tertiary"
              }) : void 0,
              value: Er.key,
              children: sze(Qo, Ho(sQr, {
                name: Ir.displayName,
                org: w0e(Ir.repo),
                searchTerm: Ie
              }))
            }, Er.key);
          }
        default:
          return Er;
      }
    }, "renderPickerItem"),
    Cd = Ho(mn.Trigger, {
      disabled: m,
      children: Hs
    }),
    Eu = M4(CAt, {
      children: [g && !m && !K ? Ho(dtn, {
        label: g,
        side: "top",
        delayDuration: 1e3,
        children: Cd
      }) : Cd, M4(mn.Content, {
        "aria-label": "Repositories",
        maxHeight: r7,
        offset: x ? 8 : 4,
        placement: o2,
        width: nt ? Uji : qji,
        children: [Wg ? Ho(mn.Input, {
          "aria-label": "Search repositories and environments",
          placeholder: vn
        }) : null, Ho(mn.Status, {
          children: xi
        }), Ho(mn.List, {
          footer: Hi ? Ho(mn.Footer, {
            group: i7,
            children: Pn => {
              const Er = Nw.find(Ir => Ir.id === Pn);
              return Er === void 0 ? null : Ho(FYr, {
                action: Er
              }, Er.id);
            }
          }) : void 0,
          children: Ob.length === 0 ? Mw !== void 0 ? Ho("div", {
            "data-testid": "repository-dropdown-empty-actions",
            className: Zp("automations-repo-picker-empty__actions", OJr()),
            children: Mw
          }) : null : Ho("div", {
            "data-testid": "repository-dropdown-scroll",
            children: Ob.map(Pn => Ho(mn.Section, {
              group: Pn,
              title: Pn.title ?? null,
              trailing: Pn.id === "all" || Pn.id === "recents" && !$1 ? Mw : void 0,
              children: Er => Zc(Er)
            }, Pn.id))
          })
        })]
      })]
    }),
    Il = {
      filteredItems: L3,
      groups: L3,
      inputValue: Ie,
      itemToStringLabel: a2,
      onInputValueChange: i((Pn, Er) => {
        Er !== void 0 && !oQr(Er.reason) || De(Pn);
      }, "onInputValueChange"),
      onOpenChange: i(Pn => {
        Pn ? Rn(!0) : Xp();
      }, "onOpenChange"),
      open: fn
    };
  return Ho("div", {
    className: Ne({
      rootClass: "ui-automations-repo-picker-shell",
      stylexStyles: Pji.base,
      className: Wr("automations-repo-picker-shell", s)
    }).className,
    children: L ? Ho(mn.Root, {
      ...Il,
      mode: "multiple",
      value: _v,
      children: Eu
    }) : Ho(mn.Root, {
      ...Il,
      mode: "selection",
      value: _v[0] ?? null,
      children: Eu
    })
  });
}, "SharedRepositoryPicker"));