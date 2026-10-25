function Q6C(t) {
  const e = K6C(64),
    {
      recentProjects: n,
      suggestedProjects: i,
      originReposEnabled: r,
      originRepoUnificationEnabled: s,
      recentSortTarget: o,
      cloudProjects: a,
      gitRepoCatalogIncomplete: l,
      multiRepoSelectionMode: c,
      selectedCloudRepoKeys: u,
      logicalEnvironments: d,
      includeSingleRepoLogicalEnvironments: h,
      emptyWindowChoice: p,
      targetScope: f,
      searchValue: g,
      workspaceProjectFilter: _
    } = t,
    b = r === void 0 ? !0 : r,
    y = s === void 0 ? !1 : s,
    S = l === void 0 ? !1 : l,
    k = c === void 0 ? !1 : c,
    w = p === void 0 ? "none" : p,
    T = f === void 0 ? "all" : f,
    I = w === "start-from-scratch",
    A = PAt(),
    P = pUi(),
    M = Qe(LP),
    N = Qe(YPt),
    O = zu(M.recentlyOpenedWorkspaceProjects),
    U = zu(M.sidebarProjects),
    j = zu(M.removedProjects),
    $ = zu(M.removedRecentProjects),
    H = zu(N.recentCloudSelections);
  let W;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (W = UX(), e[0] = W) : W = e[0];
  const z = W;
  let K;
  e[1] !== n || e[2] !== O || e[3] !== j || e[4] !== U || e[5] !== T || e[6] !== _ ? (K = yxv({
    recentProjects: n,
    recentlyOpenedWorkspaceProjects: O,
    sidebarProjects: U,
    removalMarkers: j,
    targetScope: T,
    workspaceProjectFilter: _
  }), e[1] = n, e[2] = O, e[3] = j, e[4] = U, e[5] = T, e[6] = _, e[7] = K) : K = e[7];
  const {
    recentWorkspaceProjects: G,
    workspaceProjects: Y,
    repoProjects: Q
  } = K;
  let X;
  e: {
    if (T === "workspace" || (a ?? []).length === 0 && !S || Q.length === 0 && H.length === 0) {
      let me;
      e[8] === Symbol.for("react.memo_cache_sentinel") ? (me = [], e[8] = me) : me = e[8], X = me;
      break e;
    }
    let pe;
    if (e[9] !== a || e[10] !== S || e[11] !== b || e[12] !== H || e[13] !== j || e[14] !== Q) {
      const me = new Map(),
        fe = [];
      for (const ge of a ?? []) {
        if (ge.type !== "gitRepo") continue;
        const _e = _U(ge),
          Ee = Rle([_e]);
        j.some(ye => zKe(Ee, ye)) || (me.set(tf(_e), ge), fe.push(ge));
      }
      pe = [];
      const be = new Set();
      for (const ge of H) {
        const _e = (ge.additionalRepoUrls?.length ?? 0) > 0 ? Y6C(ge, j, b) : bxv(fe, ge) ?? (S && !ge.logicalEnvironmentId?.trim() && (ge.templateType === void 0 || ge.templateType === "gitRepo") ? $d_(ge.repoUrl, ge.githubNodeId, j, b) : void 0);
        if (!_e) continue;
        const Ee = Jec(_e);
        be.has(Ee) || (be.add(Ee), pe.push(_e));
      }
      for (const ge of Q) for (const _e of ge.repoUrls) {
        const Ee = me.get(tf(_e)) ?? (S ? $d_(_e, void 0, j, b) : void 0);
        if (!Ee) continue;
        if (pe.some(Te => Te.repoUrls?.some(Ce => tf(Ce) === tf(_e)))) break;
        const ye = Jec(Ee);
        be.has(ye) || (be.add(ye), pe.push(Ee));
        break;
      }
      e[9] = a, e[10] = S, e[11] = b, e[12] = H, e[13] = j, e[14] = Q, e[15] = pe;
    } else pe = e[15];
    X = pe;
  }
  const ee = X;
  let te, ie;
  if (e[16] !== g) {
    const pe = g.trim();
    te = pe.length > 0, ie = pe.toLowerCase(), e[16] = g, e[17] = te, e[18] = ie;
  } else te = e[17], ie = e[18];
  const re = ie;
  let se;
  e: {
    if (!te) {
      let me;
      e[19] === Symbol.for("react.memo_cache_sentinel") ? (me = [], e[19] = me) : me = e[19], se = me;
      break e;
    }
    let pe;
    if (e[20] !== a || e[21] !== w || e[22] !== h || e[23] !== d || e[24] !== P || e[25] !== k || e[26] !== I || e[27] !== O || e[28] !== re || e[29] !== u || e[30] !== i || e[31] !== T || e[32] !== A || e[33] !== _ || e[34] !== Y) {
      const me = [],
        fe = (Ue, Pe) => {
          me.push({
            result: Ue,
            score: Pe,
            insertionOrder: me.length
          });
        };
      let be;
      e[36] !== re ? (be = (Ue, Pe) => {
        const Oe = Pe === void 0 ? YYe : Pe;
        let Je = 0;
        for (const it of Ue) {
          const rt = Oe(it, re);
          rt > Je && (Je = rt);
        }
        return Je;
      }, e[36] = re, e[37] = be) : be = e[37];
      const ge = be;
      let _e;
      e[38] !== re ? (_e = Od_(re), e[38] = re, e[39] = _e) : _e = e[39];
      const Ee = _e;
      let ye;
      e[40] !== Ee || e[41] !== re ? (ye = Ue => {
        let Pe = 0;
        for (const Oe of Ue) {
          const Je = Math.max(DUi(Oe, re), !Ee && re.includes(Oe) ? YYe(re, Oe) : 0);
          Je > Pe && (Pe = Je);
        }
        return Pe;
      }, e[40] = Ee, e[41] = re, e[42] = ye) : ye = e[42];
      const Te = ye,
        Ce = ["local", "this mac", "this pc", "this computer", z.toLowerCase()],
        De = ["cloud", "cursor cloud", "remote"],
        Re = Ue => {
          switch (Ue.type) {
            case "local":
              return Ce.reduce((Pe, Oe) => Math.max(Pe, DUi(Oe, re)), 0);
            case "remote-ssh":
              return Math.max(YYe(Ue.host, re), DUi("ssh", re));
            case "remote-wsl":
              return Math.max(YYe(Ue.host, re), DUi("wsl", re));
            case "dev-container":
              return ge([Ue.name, "dev container"]);
            case "background-agent":
              return 0;
            default:
              return Ue;
          }
        },
        Me = Ue => {
          const Pe = XCs(Ue, A, P),
            Oe = Ue.repoUrls ?? [],
            Je = YYe(Ue.name, re),
            it = YYe(Pe, re),
            rt = ge(Oe, NUi),
            Ke = Re(c_(Ue.remoteAuthority));
          return Math.max(Je, it, rt, Ke);
        },
        Fe = De.reduce((Ue, Pe) => Math.max(Ue, DUi(Pe, re)), 0),
        we = Ue => {
          const Pe = yU(Ue),
            Oe = Math.max(ge(Pe, NUi), Fe);
          return Oe > 0 ? Oe : hxv(re, Je => Math.max(0, ...Pe.map(it => NUi(it, Je))));
        },
        $e = Ue => {
          const Pe = MPs(Ue),
            Oe = iee(Ue),
            Je = Math.max(YYe(Pe, re), ge(Oe, NUi), Te(Zec));
          return Je > 0 ? Je : hxv(re, it => Math.max(YYe(Pe, it), ...Oe.map(rt => NUi(rt, it))));
        },
        Le = new Map();
      for (const Ue of Y) Le.set(Ue.workspaceIdentifier.id, Ue);
      for (const Ue of i) OPs({
        project: Ue,
        targetScope: T,
        workspaceProjectFilter: _
      }) && (Le.has(Ue.workspaceIdentifier.id) || Le.set(Ue.workspaceIdentifier.id, Ue));
      for (const Ue of O) OPs({
        project: Ue,
        targetScope: T,
        workspaceProjectFilter: _
      }) && (Le.has(Ue.workspaceIdentifier.id) || Le.set(Ue.workspaceIdentifier.id, Ue));
      for (const Ue of Le.values()) {
        const Pe = c_(Ue.remoteAuthority),
          {
            type: Oe
          } = Pe;
        if (Oe === "background-agent") continue;
        const Je = Me(Ue);
        Je > 0 && fe({
          type: "workspace",
          project: Ue,
          location: Oe
        }, Je);
      }
      if (w !== "none" && (T === "all" || T === "cloud" && I)) {
        const Ue = zj0(I),
          Pe = Math.max(ge(Ue), Te(Ue));
        Pe > 0 && fe({
          type: "no-repo"
        }, Pe);
      }
      const qe = T !== "workspace" && d ? A4i(d, {
        includeSingleRepo: h,
        templates: a
      }) : [];
      if (T !== "workspace" && a) for (const Ue of rdt(a)) {
        const Pe = we(Ue),
          Oe = k && (u?.has(Y$(Ue)) ?? !1);
        (Pe > 0 || Oe) && fe({
          type: "cloud",
          template: Ue
        }, Math.max(Pe, 1));
      }
      if (T !== "workspace" && !k) for (const Ue of qe) {
        if (!sdt(Ue) && R4i(Ue) === void 0 || !zec({
          environment: Ue,
          normalizedSearch: re
        })) continue;
        const Pe = $e(Ue);
        Pe > 0 && fe({
          type: "logical-environment",
          environment: Ue
        }, Pe);
      }
      me.sort(J6C), pe = X6C(me.map(Z6C)), e[20] = a, e[21] = w, e[22] = h, e[23] = d, e[24] = P, e[25] = k, e[26] = I, e[27] = O, e[28] = re, e[29] = u, e[30] = i, e[31] = T, e[32] = A, e[33] = _, e[34] = Y, e[35] = pe;
    } else pe = e[35];
    se = pe;
  }
  const oe = se;
  let le;
  e[43] !== a || e[44] !== d || e[45] !== y || e[46] !== b || e[47] !== ee || e[48] !== H || e[49] !== o || e[50] !== G || e[51] !== $ || e[52] !== j || e[53] !== Q || e[54] !== T || e[55] !== _ ? (le = ADw({
    cloudProjects: a,
    foldOriginMirrors: y,
    logicalEnvironments: d,
    originReposEnabled: b,
    recentCloudProjects: ee,
    recentCloudSelections: H,
    recentSortTarget: o,
    recentWorkspaceProjects: G,
    recentsRemovalMarkers: $,
    removalMarkers: j,
    repoProjects: Q,
    targetScope: T,
    workspaceProjectFilter: _
  }), e[43] = a, e[44] = d, e[45] = y, e[46] = b, e[47] = ee, e[48] = H, e[49] = o, e[50] = G, e[51] = $, e[52] = j, e[53] = Q, e[54] = T, e[55] = _, e[56] = le) : le = e[56];
  const ce = le,
    ae = oe.length > 0,
    de = te ? g : void 0;
  let ue;
  return e[57] !== te || e[58] !== ce || e[59] !== oe || e[60] !== ae || e[61] !== de || e[62] !== Y ? (ue = {
    isSearching: te,
    hasAnyResults: ae,
    highlightQuery: de,
    searchResults: oe,
    recentEntries: ce,
    workspaceProjects: Y
  }, e[57] = te, e[58] = ce, e[59] = oe, e[60] = ae, e[61] = de, e[62] = Y, e[63] = ue) : ue = e[63], ue;
}
function Z6C(t) {
  const {
    result: e
  } = t;
  return e;
}
function J6C(t, e) {
  return t.score !== e.score ? e.score - t.score : t.insertionOrder - e.insertionOrder;
}
var xbc,
  e5C = L({
    "use-project-selector-data.react.js"() {
      "use strict";

      E(), zo(), S_(), i1(), O_(), kd(), Yn(), MAt(), zPt(), Ktn(), Gme(), BBe(), mm(), SL(), Iye(), FPs(), V6C(), Sxv(), bT(), Bd_(), FPs(), xbc = 64;
    }
  });
import { useCallback as GF, useEffect as Hd_, useLayoutEffect as t5C, useMemo as eht, useState as See } from "./react-runtime/react/esm-index-production.js";
function Wd_(t, e) {
  return t.size === e.size && [...t].every(n => e.has(n));
}
function Gd_({
  allowLocalWorkspaceChanges: t = !0,
  capabilities: e,
  cloudProjects: n,
  connectGithubBusy: i,
  extraSearchValues: r,
  isOpen: s,
  keepPendingTicksOnClose: o = !1,
  onCloneRepo: a,
  onConnectGithub: l,
  onConnectSsh: c,
  onConnectWsl: u,
  onOpenFolder: d,
  onOpenWorkspace: h,
  onSelectPendingNewProject: p,
  onSelectTarget: f,
  originCloudProjectsQuery: g,
  recentProjects: _,
  recentSortTarget: b,
  searchValue: y,
  selectedTarget: S,
  setIsOpen: k,
  setSearchValue: w,
  suggestedProjects: T,
  includeSingleRepoLogicalEnvironments: I,
  targetScope: A = "all",
  workspaceProjectFilter: P
}) {
  const M = !e.local && A === "all" ? "cloud" : A,
    N = M === "cloud",
    [O, U] = See(),
    j = GF(Li => U({
      target: Li
    }), []),
    $ = _l("glass_search_first_repo_picker"),
    H = y.trim().length > 0,
    W = jtn({
      enabled: M !== "workspace" && (s || g !== void 0),
      search: y,
      browsePageSize: $ ? YFi + 1 : void 0
    }),
    z = g ?? (H ? void 0 : W),
    K = $ && M !== "workspace" && z !== void 0 && (z.data.length > YFi || z.hasNextPage),
    G = M !== "workspace" ? H || g === void 0 ? W : g : void 0,
    Y = G?.canFetchNextPage ?? !1,
    Q = G?.loadedPageCount ?? 0,
    X = G?.fetchNextPage,
    ee = !K && b_c({
      search: y,
      canFetchNextPage: Y,
      loadedPageCount: Q
    });
  Hd_(() => {
    !s || !ee || X === void 0 || X();
  }, [X, s, ee]);
  const {
    authId: te
  } = fN();
  Hd_(() => {
    !s || te === "" || M === "workspace" || JDC(te);
  }, [te, M, s]);
  const ie = M === "workspace" || K && !H ? Kd_ : hDw({
      preloadedProjects: g?.data,
      queriedProjects: W.data,
      search: y
    }),
    re = _l("cloud_agent_origin_repos"),
    {
      preferredRepoSource: se,
      originRepoUnificationEnabled: oe
    } = B6n(),
    le = Qe($1),
    {
      hits: ce,
      isSearching: ae
    } = b4s({
      cloudEnvService: le,
      searchQuery: M === "workspace" ? void 0 : y,
      enabled: s
    }),
    de = eht(() => n === void 0 ? void 0 : id_(n, ce), [n, ce]),
    ue = eht(() => PPs({
      cloudProjects: de,
      originProjects: ie,
      originReposEnabled: re,
      preferredRepoSource: se
    }), [de, ie, re, se]),
    pe = eht(() => qec({
      cloudProjects: de,
      originProjects: ie,
      originReposEnabled: re,
      preferredRepoSource: se
    }), [de, ie, re, se]),
    me = Qe(S7),
    fe = Qe(a_),
    be = Qe(tg),
    ge = JCs(),
    _e = Qe(ob),
    Ee = Qe(SU),
    ye = Qe(WOn),
    Te = Qe(LP),
    Ce = Qe(YPt),
    De = Qe(eb),
    Re = Qe(Fv),
    Me = Qe(Nw),
    Fe = PUi({
      source: "cloud-agent"
    }),
    [we, $e] = See(void 0),
    [Le, qe] = See(void 0),
    [Ue, Pe] = See(void 0),
    [Oe, Je] = See(""),
    [it, rt] = See(void 0),
    [Ke, nt] = See(!1),
    [ze, ct] = See(!1),
    [ht, xe] = See(void 0),
    [lt, He] = See(!1),
    [Ne, tt] = See(void 0),
    [ot, gt] = See(void 0),
    [pt] = See(U6C),
    [mt, bt] = See(void 0),
    [It, Et] = See(void 0),
    Tt = GF(() => {
      $e(void 0), U(void 0), qe(void 0), Pe(void 0), Je("");
    }, []),
    Gt = GF(() => {
      o && Tt();
    }, [o, Tt]),
    jt = GF(Li => {
      Gt(), f(Li);
    }, [f, Gt]),
    Ft = jo(S),
    Wt = jo(Oe),
    nn = WPt(!N),
    tn = N ? p !== void 0 : nn.kind !== "hidden",
    {
      emptyWindowChoice: gn,
      localSourcesEnabled: Tn,
      multiRepoEnabled: In
    } = Y3C({
      capabilities: e,
      startFromScratchAvailable: tn,
      targetScope: M
    }),
    en = gn === "start-from-scratch",
    wn = gn !== "none",
    {
      environments: fn,
      isLoading: xn,
      isSearching: di
    } = dUi({
      cloudEnvService: le,
      searchQuery: M === "workspace" ? void 0 : y
    }),
    Vn = di || ae,
    {
      isLoadingGitRepoProjects: Ti,
      gitRepoCatalogIncomplete: hi
    } = e1e({
      cloudEnvService: le,
      includeGitRepoProjects: s
    }),
    Ai = $ && hi || K,
    Ci = O === void 0 ? S : O.target,
    un = In && (we ?? !1),
    Ln = Tn && t,
    Jn = Tn && t,
    Pi = eht(() => un ? wDw({
      selectedTarget: Ci
    }) : qd_, [un, Ci]),
    Mi = s && un,
    [$n, Nn] = See(Pi),
    [Gn, Ei] = See(Mi);
  Gn !== Mi && (Ei(Mi), Nn(Pi));
  const {
      hasAnyResults: Pn,
      highlightQuery: An,
      recentEntries: zn,
      searchResults: kn,
      workspaceProjects: Di
    } = Q6C({
      recentProjects: _,
      recentSortTarget: b,
      cloudProjects: ue,
      gitRepoCatalogIncomplete: Ai,
      multiRepoSelectionMode: un,
      selectedCloudRepoKeys: Pi,
      originReposEnabled: re,
      originRepoUnificationEnabled: oe,
      logicalEnvironments: fn,
      includeSingleRepoLogicalEnvironments: I,
      emptyWindowChoice: gn,
      targetScope: M,
      suggestedProjects: T,
      searchValue: y,
      workspaceProjectFilter: P
    }),
    on = Tn ? He_(y) : void 0,
    Xt = eht(() => xu_({
      projects: [..._, ...T],
      cloudProjects: ue ?? [],
      logicalEnvironments: fn ?? []
    }), [ue, fn, _, T]),
    vn = eht(() => Di.filter(Li => Kl(Li.workspaceIdentifier) && Li.workspaceIdentifier.uri.scheme === Mt.file), [Di]),
    Hn = eht(() => new Set(vn.map(Li => Li.id)), [vn]),
    Rn = GF(() => Jn && S !== void 0 && ru(S) && Eh(S.id) ? F6C(be.getMetadata(S.id)?.paths ?? [], vn) : Vd_, [vn, Jn, S, be]),
    Bn = Lp(be.onDidChangeMetadata, Rn, {
      isEqual: Wd_
    }),
    Hi = jo({
      target: Ci,
      repoUrls: Pi.size === 0 ? zd_ : yU(Ci)
    }),
    vi = Ue ?? Bn,
    nr = jo(vi),
    $i = Le ?? !1,
    mi = eht(() => vn.filter(Li => vi.has(Li.id)), [vn, vi]),
    _r = eht(() => a5s(mi.map(Li => Li.name)), [mi]),
    rs = z6C(Tn ? y : ""),
    As = y.length > 0,
    Wr = Jn && $i,
    Ji = un || Wr,
    gs = mi.length >= 2 && !Ke && !Wd_(vi, Bn);
  t5C(() => {
    pt.advance();
  }, [pt, s]);
  const [zs, Jr] = See(s);
  zs !== s && (Jr(s), s ? (gt(void 0), bt(void 0), rt(void 0), xe(void 0), Et(void 0)) : (o || Tt(), rt(void 0), nt(!1), ct(!1), xe(void 0), He(!1), tt(void 0), gt(void 0), bt(void 0), Et(void 0)));
  const mo = GF(Li => {
      ge(Li) && (Me.openModal("edit-workspace", {
        workspace: Li,
        onSaved: cr => {
          jt({
            type: "workspace",
            id: cr.workspaceIdentifier,
            displayName: RF(cr.workspaceIdentifier)
          });
        }
      }), k(!1));
    }, [ge, Me, jt, k]),
    ml = GF(() => {
      Me.openModal("clone-repository", {
        onClone: Li => a?.(Li)
      });
    }, [Me, a]),
    Pa = GF(() => {
      De.open(Re.getIntegrationsUrl(), {
        openExternal: !0
      });
    }, [Re, De]),
    Or = GF(() => {
      In && $e(!0);
    }, [In]),
    go = GF(() => {
      const {
          target: Li,
          repoUrls: cr
        } = Hi.current,
        ar = cr[0];
      if (ar !== void 0 && yDw(Li)) {
        const Ki = gxv(ar),
          _s = F4n(Li);
        j(_s === void 0 ? Ki : nd_(Ki, _s));
      }
      $e(!1);
    }, [j, Hi]),
    $s = Ebc(),
    ha = GF(Li => {
      if (!In) return;
      $e(!0);
      const {
          target: cr,
          repoUrls: ar
        } = Hi.current,
        Ki = F4n(cr),
        _s = Y$(Li);
      if (ar.length === 1 && EM(ar[0] ?? "") === _s) {
        j(void 0);
        return;
      }
      const Is = kDw({
        selectedRepoUrls: ar,
        template: Li,
        maxMultiRepoSelectionCount: $s
      });
      Is !== void 0 && j(Ki === void 0 ? Is : nd_(Is, Ki));
    }, [In, $s, j, Hi]),
    Jo = GF(() => {
      if (rt(void 0), Bn.size === 0) {
        const Li = vn.find(cr => uut(cr, Ft.current));
        Pe(Li === void 0 ? new Set() : new Set([Li.id]));
      } else Pe(void 0);
      qe(!0);
    }, [vn, Bn, Ft]),
    Ol = GF(() => {
      rt(void 0), qe(!1);
    }, []),
    Zs = GF(Li => {
      if (!Hn.has(Li.id)) return;
      rt(void 0);
      const cr = nr.current,
        ar = new Set(cr);
      ar.has(Li.id) ? ar.delete(Li.id) : ar.add(Li.id), Pe(ar);
    }, [Hn, nr]),
    io = GF(async () => {
      const Li = pt.begin(Yd_);
      if (Li === void 0) return;
      rt(void 0);
      const cr = nr.current,
        ar = vn.filter(_s => cr.has(_s.id)),
        Ki = [];
      for (const _s of ar) {
        const Hs = _s.workspaceIdentifier;
        !Kl(Hs) || Hs.uri.scheme !== Mt.file || Ki.push({
          uri: Hs.uri
        });
      }
      if (Ki.length < 2) {
        pt.finish(Li);
        return;
      }
      nt(!0);
      try {
        const _s = Wt.current.trim(),
          Hs = _s.length > 0 ? _s : a5s(ar.map(Ls => Ls.name)),
          Is = await ye.createWorkspaceFile(Ki, Hs);
        if (!pt.isCurrent(Li)) return;
        jt({
          type: "workspace",
          id: Is,
          displayName: RF(Is)
        }), w(""), k(!1);
      } catch {
        if (!pt.isCurrent(Li)) return;
        rt("Couldn't create workspace. Check the folder selection and try again.");
      } finally {
        pt.finish(Li) && nt(!1);
      }
    }, [pt, vn, nr, Wt, ye, jt, k, w]),
    Yo = GF(async Li => {
      const cr = Li.uri.toString(),
        ar = pt.begin(cr);
      if (ar !== void 0) {
        gt(cr), bt(void 0), Et(void 0);
        try {
          const Ki = await I4s({
            uri: Li.uri,
            displayPath: Li.displayPath,
            fileService: fe,
            gitContextService: _e,
            workspacesService: Ee
          });
          if (!pt.isCurrent(ar)) return;
          if (!Ki.ok) {
            Ki.kind === "pathIsFile" ? Et(cr) : bt({
              uri: cr,
              message: Ki.message
            });
            return;
          }
          jt(mN(Ki.project)), w(""), k(!1);
        } catch {
          if (!pt.isCurrent(ar)) return;
          bt({
            uri: cr,
            message: `Couldn't open ${Li.displayPath} as a workspace.`
          });
        } finally {
          pt.finish(ar) && gt(Ki => Ki === cr ? void 0 : Ki);
        }
      }
    }, [pt, fe, _e, jt, k, w, Ee]),
    nc = GF(async () => {
      const Li = pt.begin(Xd_);
      if (Li !== void 0) {
        xe(void 0);
        try {
          const cr = await me.defaultFolderPath(),
            ar = await me.showSaveDialog({
              defaultUri: cr,
              saveLabel: "Create",
              title: "New Local Git Repo"
            });
          if (!pt.isCurrent(Li) || !ar) return;
          ct(!0);
          const Ki = await I4s({
            uri: ar,
            displayPath: ar.fsPath,
            fileService: fe,
            gitContextService: _e,
            workspacesService: Ee
          });
          if (!pt.isCurrent(Li)) return;
          if (!Ki.ok) {
            xe(Ki.kind === "pathIsFile" ? "That location is a file. Choose a folder for the new repo." : Ki.message);
            return;
          }
          Te.addProject(Ki.project), jt(mN(Ki.project)), w(""), k(!1);
        } catch {
          if (!pt.isCurrent(Li)) return;
          xe("Couldn't create the new local git repo. Try again.");
        } finally {
          pt.finish(Li) && ct(!1);
        }
      }
    }, [pt, me, fe, _e, Te, jt, k, w, Ee]),
    wo = GF(Li => {
      rt(void 0), Je(Li);
    }, []),
    bl = GF(async Li => {
      const cr = pt.begin(Qd_);
      if (cr !== void 0) {
        tt(void 0), He(!0);
        try {
          const ar = await me.defaultFolderPath(),
            Ki = st.joinPath(ar, Li),
            _s = await I4s({
              uri: Ki,
              displayPath: Ki.fsPath || Ki.path,
              fileService: fe,
              gitContextService: _e,
              workspacesService: Ee
            });
          if (!pt.isCurrent(cr)) return;
          if (!_s.ok) {
            tt({
              name: Li,
              message: _s.kind === "pathIsFile" ? "That name matches an existing file. Choose another name." : _s.message
            });
            return;
          }
          Te.addProject(_s.project), jt(mN(_s.project)), w(""), k(!1);
        } catch {
          if (!pt.isCurrent(cr)) return;
          tt({
            name: Li,
            message: "Couldn't create the folder. Try again."
          });
        } finally {
          pt.finish(cr) && He(!1);
        }
      }
    }, [pt, me, fe, _e, Te, jt, k, w, Ee]),
    hl = GF(Li => {
      bl(Li);
    }, [bl]),
    Fi = GF(Li => {
      if (Li.type !== "gitRepo") return;
      const cr = _U(Li),
        ar = bOi(Li),
        Ki = (pe ?? []).filter(_s => _s.type === Li.type);
      for (const _s of MPn({
        repoUrls: [cr],
        githubNodeId: ar
      }, Ki)) Ce.removeRecentCloudSelection(_s, {
        githubNodeId: ar,
        templateType: Li.type
      }), Te.removeProjectFromRecents(Rle([_s]));
    }, [pe, Ce, Te]),
    Kn = GF(Li => {
      const cr = Li.publicId?.trim();
      if (!cr) return;
      const Ki = iee(Li)[0];
      Ki && Ce.removeRecentCloudSelection(Ki, {
        logicalEnvironmentId: cr,
        logicalEnvironmentName: Li.name
      });
    }, [Ce]),
    dr = GF(Li => {
      if (bA(Li.workspaceIdentifier)) return;
      Te.removeProjectFromRecents(Li);
      const cr = NPn(Li);
      cr !== void 0 && Ee.removeRecentlyOpened([cr]);
    }, [Te, Ee]),
    Gr = GF(() => {
      Ci !== void 0 && !ru(Ci) && jt(Ci), Gt(), k(!1);
    }, [Gt, jt, Ci, k]),
    es = GF(() => {
      p !== void 0 && (Gt(), p(ABl), k(!1));
    }, [Gt, p, k]),
    Si = GF(Li => {
      if (en && p !== void 0 && Vie(Li)) {
        es();
        return;
      }
      jt(Li);
    }, [es, en, p, jt]),
    Cr = o1e() === "search" ? $6C(n5C({
      allowLocalWorkspaceChanges: t,
      cloudScope: N,
      creatableHiddenUri: It,
      effectiveCloudProjects: ue,
      emptyWindowAvailable: wn,
      extraSearchValues: r,
      gitCloneUrlMatch: on,
      hasSearchQuery: As,
      includeSingleRepoLogicalEnvironments: I,
      localFolderMatchState: rs,
      localMultiSelectEnabled: Jn,
      localSourcesEnabled: Tn,
      logicalEnvironments: fn,
      multiRepoEnabled: In,
      multiRepoSelectedRepoKeys: Pi,
      multiRepoSelectionMode: un,
      newProjectAvailable: en,
      onCloneRepo: a,
      onConnectGithub: l,
      onConnectSsh: c,
      onConnectWsl: u,
      onOpenFolder: d,
      onOpenWorkspace: h,
      recentEntries: zn,
      searchResults: kn,
      selectedTarget: Ci,
      sortedCloudRepoKeys: $n,
      targetScope: M,
      workspaceProjects: Di
    })) : Ld_,
    Hr = ONC(Cr);
  return {
    cloudScope: N,
    connectGithubBusy: i,
    effectiveTargetScope: M,
    localSourcesEnabled: Tn,
    effectiveCloudProjects: ue,
    githubConnect: Fe,
    menuAriaLabel: N ? "Select a repository" : M === "workspace" ? "Select a workspace" : "Select a project",
    onCloneRepo: a,
    onConnectGithub: l,
    onConnectSsh: c,
    onConnectWsl: u,
    onOpenFolder: d,
    onOpenWorkspace: h,
    searchPlaceholder: N ? "Search remote repos, cloud environments..." : M === "workspace" ? "Search workspaces..." : "Search repos, cloud environments...",
    targetScope: A,
    localWorkspaceName: Oe,
    localCreateError: it,
    isCreatingLocalGitRepo: ze,
    localGitRepoCreateError: ht,
    flyoutFolderCreatePending: lt,
    flyoutFolderCreateError: Ne,
    pendingCreateUri: ot,
    createError: mt,
    creatableHiddenUri: It,
    emptyWindowChoice: gn,
    newProjectAvailable: en,
    multiRepoEnabled: In,
    selectedTargetForMenuSelection: Ci,
    multiRepoSelectionMode: un,
    localFolderCreationEnabled: Ln,
    localMultiSelectEnabled: Jn,
    maxMultiRepoSelectionCount: $s,
    multiRepoSelectedRepoKeys: Pi,
    gitCloneUrlMatch: on,
    shortRepoNames: Xt,
    localFolderProjectIds: Hn,
    localMultiSelectedIds: vi,
    localMultiSelectionMode: $i,
    localFallbackWorkspaceName: _r,
    localFolderMatchState: rs,
    hasSearchQuery: As,
    effectiveLocalMultiSelectionMode: Wr,
    effectiveMultiSelectionMode: Ji,
    localCanCreate: gs,
    handleEnterEditWorkspacePicker: mo,
    handleCloneRepositoryPrompt: ml,
    handleConnectGitProvider: Pa,
    handleSelectMultipleMode: Or,
    handleSelectSingleMode: go,
    handleToggleCloudProject: ha,
    handleLocalSelectMultipleMode: Jo,
    handleLocalSelectSingleMode: Ol,
    handleToggleLocalProject: Zs,
    handleCreateLocalWorkspace: io,
    handleCreateLocalFolder: Yo,
    handleCreateLocalGitRepo: nc,
    handleLocalWorkspaceNameChange: wo,
    handleCreateFlyoutFolderVoid: hl,
    handleRemoveRecentCloudProject: Fi,
    handleRemoveRecentLogicalEnvironment: Kn,
    handleRemoveRecentWorkspaceProject: dr,
    handleCloudMultiSelectDone: Gr,
    handleSelectNewProject: es,
    handleSelectTargetFromMenu: Si,
    hasAnyResults: Pn,
    highlightQuery: An,
    isLoadingGitRepoProjects: Ti,
    originReposSearchOnly: K,
    environmentsLoading: xn,
    environmentsSearching: Vn,
    logicalEnvironments: fn,
    originRepoUnificationEnabled: oe,
    searchFirstRepoPickerEnabled: $,
    recentEntries: zn,
    searchResults: kn,
    extraSearchValues: r,
    parentSearchRows: Cr,
    searchCatalog: Hr,
    workspaceProjects: Di
  };
}
function n5C({
  allowLocalWorkspaceChanges: t,
  cloudScope: e,
  creatableHiddenUri: n,
  effectiveCloudProjects: i,
  emptyWindowAvailable: r,
  extraSearchValues: s,
  gitCloneUrlMatch: o,
  hasSearchQuery: a,
  includeSingleRepoLogicalEnvironments: l,
  localFolderMatchState: c,
  localMultiSelectEnabled: u,
  localSourcesEnabled: d,
  logicalEnvironments: h,
  multiRepoEnabled: p,
  multiRepoSelectedRepoKeys: f,
  multiRepoSelectionMode: g,
  newProjectAvailable: _,
  onCloneRepo: b,
  onConnectGithub: y,
  onConnectSsh: S,
  onConnectWsl: k,
  onOpenFolder: w,
  onOpenWorkspace: T,
  recentEntries: I,
  searchResults: A,
  selectedTarget: P,
  sortedCloudRepoKeys: M,
  targetScope: N,
  workspaceProjects: O
}) {
  const U = vbc(P),
    j = N === "cloud" && U === void 0,
    $ = j ? rdt(i ?? []) : [],
    H = j && g ? $.filter(G => M.has(Y$(G))) : [],
    W = j && g ? $.filter(G => !M.has(Y$(G))) : $,
    z = Id_(O, i, N, U);
  return {
    allowLocalWorkspaceChanges: t,
    canCreateLocalGitRepo: u,
    cloudMultiSelectActive: j && g,
    cloudScope: e,
    creatableHiddenUri: n,
    emptyWindowAvailable: r,
    extraSearchValues: s,
    gitCloneUrlMatch: o,
    hasSearchQuery: a,
    hasUseExistingActions: d && !!(w || T || b || S || k),
    inlineCloudScope: j,
    listedCloudCatalogTemplates: $,
    localFolderMatchState: c,
    localSourcesEnabled: d,
    multiRepoEnabled: p,
    multiRepoSelectedRepoKeys: f,
    multiRepoSelectionMode: g,
    newProjectAvailable: _,
    onCloneRepo: b,
    recentEntries: I,
    searchResults: A,
    selectedCloudCatalogTemplates: H,
    showConnectGithubFooter: e && y !== void 0,
    showNewProjectFooter: e && _,
    targetIds: z.map(G => G.id),
    targetScope: N,
    unselectedCloudCatalogTemplates: W,
    visibleLogicalEnvironments: A4i(h ?? [], {
      includeSingleRepo: l,
      templates: i
    })
  };
}
var qd_,
  zd_,
  Vd_,
  Kd_,
  Abc,
  Yd_,
  Xd_,
  Qd_,
  Zd_ = L({
    "use-project-selector-menu-model.react.js"() {
      "use strict";

      E(), Rt(), Yi(), Sn(), S_(), T2s(), xS(), O_(), IIt(), s_(), j1(), QFi(), Bh(), y4s(), qPt(), t1e(), pu(), HM(), Ibc(), MUi(), GPt(), $tn(), zYe(), d2t(), Yn(), w_(), EL(), vv(), Ktn(), kce(), ire(), Bb(), Sd(), JG(), UE(), Tmc(), VKe(), m7(), mm(), EUi(), Nd_(), qe_(), SL(), Htn(), B6C(), xd_(), b7e(), j6C(), H6C(), s3e(), Iye(), bT(), Gtn(), Bd_(), e5C(), qd_ = new Set(), zd_ = [], Vd_ = new Set(), Kd_ = [], Abc = [{
        id: "github",
        label: "GitHub",
        icon: "logo-github"
      }, {
        id: "gitlab",
        label: "GitLab",
        icon: "logo-gitlab"
      }, {
        id: "azure-devops",
        label: "Azure DevOps",
        icon: "logo-azure-devops"
      }], Yd_ = "glass://local-workspace-create", Xd_ = "glass://local-git-repo-create", Qd_ = "glass://flyout-folder-create";
    }
  });
import { c as Jd_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as i5C } from "./react-runtime/react/esm-index-production.js";
import { jsx as FP, jsxs as x4s, Fragment as r5C } from "./react-runtime/react/esm-jsx-runtime-production.js";
function s5C(t) {
  const e = Jd_(6),
    {
      isOpen: n,
      searchValue: i,
      setIsOpen: r,
      setSearchValue: s
    } = Ywn();
  let o;
  return e[0] !== n || e[1] !== t || e[2] !== i || e[3] !== r || e[4] !== s ? (o = FP(eh_, {
    ...t,
    isOpen: n,
    searchValue: i,
    setIsOpen: r,
    setSearchValue: s
  }), e[0] = n, e[1] = t, e[2] = i, e[3] = r, e[4] = s, e[5] = o) : o = e[5], o;
}