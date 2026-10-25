function wJt(r) {
  const e = E0i(114),
    {
      trigger: a,
      data: s,
      currentUserGithubUsername: l,
      githubUserSuggestions: u,
      isLoadingGithubUsers: p,
      onEngageGithubUserSuggestions: m,
      onUpdate: b,
      includeTeamOwnedRepos: g,
      isTeamAdmin: _,
      teamScopeOnly: k,
      hasError: x,
      RepositoryDropdown: C,
      GitPrOrgPicker: E
    } = r;
  let A;
  e[0] !== u ? (A = u === void 0 ? [] : u, e[0] = u, e[1] = A) : A = e[1];
  const $ = A,
    I = p === void 0 ? !1 : p,
    R = x === void 0 ? !1 : x;
  L0();
  const M = Ew("automations_org_scoped_triggers_ui"),
    {
      orgs: P,
      repos: j
    } = s,
    [L, z] = A0i(null);
  let B;
  e[2] !== s || e[3] !== L ? (B = L ?? tHr(s), e[2] = s, e[3] = L, e[4] = B) : B = e[4];
  const F = B,
    q = M || P.length > 0 || F === "orgs";
  let H;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (H = i(function (Ve) {
    z(Ve);
  }, "pinTargetMode"), e[5] = H) : H = e[5];
  const Z = H;
  let V;
  e[6] !== s || e[7] !== b || e[8] !== P || e[9] !== j || e[10] !== F ? (V = i(function (Ve) {
    Z(Ve), (Ve !== F || (Ve === "repos" ? P.length > 0 : j.length > 0)) && b(YYt(s, Ve));
  }, "updatePinnedTargetMode"), e[6] = s, e[7] = b, e[8] = P, e[9] = j, e[10] = F, e[11] = V) : V = e[11];
  const K = V;
  let X;
  e[12] !== s || e[13] !== b ? (X = i(nt => {
    Z("orgs"), b(ZYt(s, nt));
  }, "t8"), e[12] = s, e[13] = b, e[14] = X) : X = e[14];
  const J = X;
  let te;
  e[15] !== s || e[16] !== b ? (te = i(nt => {
    Z("orgs"), b(KYt(s, nt));
  }, "t9"), e[15] = s, e[16] = b, e[17] = te) : te = e[17];
  const ne = te;
  let ie;
  e[18] !== s || e[19] !== b ? (ie = i((nt, Ve) => {
    Z("orgs"), b(XYt(s, nt, Ve));
  }, "t10"), e[18] = s, e[19] = b, e[20] = ie) : ie = e[20];
  const W = ie;
  let oe;
  e[21] !== s || e[22] !== b ? (oe = i(nt => {
    Z("repos"), b(HYt(s, nt));
  }, "t11"), e[21] = s, e[22] = b, e[23] = oe) : oe = e[23];
  const le = oe;
  let Q;
  e[24] !== s || e[25] !== b ? (Q = i(nt => {
    Z("repos"), b(VYt(s, y8(s.repos, nt)));
  }, "t12"), e[24] = s, e[25] = b, e[26] = Q) : Q = e[26];
  const ce = Q;
  let de;
  e[27] !== s.repos[0] || e[28] !== s.repos.length ? (de = s.repos.length === 0 ? "Select Repos" : s.repos.length === 1 ? Yy(s.repos[0]) : `${s.repos.length} repos`, e[27] = s.repos[0], e[28] = s.repos.length, e[29] = de) : de = e[29];
  const pe = de;
  let ye;
  e[30] !== s.repos ? (ye = s.repos.length === 0 ? "" : s.repos.length === 1 ? s.repos[0] : s.repos.join(", "), e[30] = s.repos, e[31] = ye) : ye = e[31];
  const ue = ye,
    ge = s.prAction === "commented",
    we = s.commentContains !== "",
    Ce = we ? s.commentContainsIsRegex ? `Matching "/${s.commentContains}/"` : `Matching "${s.commentContains}"` : "Any Comment";
  let Ae;
  e[32] === Symbol.for("react.memo_cache_sentinel") ? (Ae = jy(oc, {
    children: "in"
  }), e[32] = Ae) : Ae = e[32];
  let Se;
  e[33] !== q || e[34] !== F || e[35] !== K ? (Se = q && Zz(ln, {
    children: [jy(ln.Trigger, {
      children: jy(Rs, {
        label: F === "orgs" ? "Organizations" : "Repositories"
      })
    }), jy(ln.Content, {
      "aria-label": "PR target scope",
      children: Zz(ln.RadioGroup, {
        "aria-label": "PR target scope",
        value: F,
        onValueChange: nt => {
          (nt === "repos" || nt === "orgs") && K(nt);
        },
        children: [jy(ln.RadioItem, {
          closeOnSelect: !0,
          value: "repos",
          children: "Repositories"
        }), jy(ln.RadioItem, {
          closeOnSelect: !0,
          value: "orgs",
          children: "Organizations"
        })]
      })
    })]
  }), e[33] = q, e[34] = F, e[35] = K, e[36] = Se) : Se = e[36];
  let je;
  e[37] !== E || e[38] !== C || e[39] !== s.repos || e[40] !== ne || e[41] !== W || e[42] !== J || e[43] !== ce || e[44] !== le || e[45] !== R || e[46] !== g || e[47] !== _ || e[48] !== P || e[49] !== pe || e[50] !== ue || e[51] !== q || e[52] !== F || e[53] !== k ? (je = q && F === "orgs" ? jy(E, {
    orgs: P,
    onOrgSelect: J,
    onOrgDeselect: ne,
    onOrgReplace: W,
    includeTeamOwnedRepos: g,
    isTeamAdmin: _,
    teamScopeOnly: k,
    hasError: R
  }) : jy(C, {
    multiSelect: !0,
    selectedRepos: s.repos,
    onRepoSelect: le,
    onRepoDeselect: ce,
    placeholderText: s.repos.length === 0 ? "Select Repos" : s.repos.length === 1 ? s.repos[0] : `${s.repos.length} repos`,
    alignMenuLeft: !0,
    includeTeamOwnedRepos: g,
    isTeamAdmin: _,
    teamScopeOnly: k,
    mobileTriggerTone: R && s.repos.length === 0 ? "warning" : s.repos.length === 0 ? "secondary" : void 0,
    renderTrigger: nt => {
      const {
        ref: Ve,
        onClick: Ie,
        isOpen: De
      } = nt;
      return jy(Rs, {
        ref: Ve,
        onClick: Ie,
        isOpen: De,
        label: pe,
        placeholder: s.repos.length === 0,
        tone: R && s.repos.length === 0 ? "warning" : void 0,
        tooltip: ue
      });
    }
  }), e[37] = E, e[38] = C, e[39] = s.repos, e[40] = ne, e[41] = W, e[42] = J, e[43] = ce, e[44] = le, e[45] = R, e[46] = g, e[47] = _, e[48] = P, e[49] = pe, e[50] = ue, e[51] = q, e[52] = F, e[53] = k, e[54] = je) : je = e[54];
  let He;
  e[55] !== Se || e[56] !== je ? (He = Zz(FEt, {
    children: [Ae, Se, je]
  }), e[55] = Se, e[56] = je, e[57] = He) : He = e[57];
  const Ue = He;
  if (ge) {
    const nt = we ? "wide" : "narrow";
    let Ve;
    e[58] !== Ce || e[59] !== nt ? (Ve = jy(ln.Trigger, {
      children: jy(Rs, {
        label: Ce,
        truncateLabel: !0,
        width: nt
      })
    }), e[58] = Ce, e[59] = nt, e[60] = Ve) : Ve = e[60];
    let Ie;
    e[61] !== b || e[62] !== a ? (Ie = i(Fe => b(eJt(a, Fe)), "t21"), e[61] = b, e[62] = a, e[63] = Ie) : Ie = e[63];
    const De = s.commentContainsIsRegex ? "Regex..." : "Keyword...";
    let Ze;
    e[64] !== s.commentContains || e[65] !== Ie || e[66] !== De ? (Ze = jy(ln.Input, {
      value: s.commentContains,
      onChange: Ie,
      placeholder: De,
      "aria-label": "Comment filter"
    }), e[64] = s.commentContains, e[65] = Ie, e[66] = De, e[67] = Ze) : Ze = e[67];
    let Ge;
    e[68] !== b || e[69] !== a ? (Ge = i(Fe => b(tJt(a, Fe)), "t24"), e[68] = b, e[69] = a, e[70] = Ge) : Ge = e[70];
    let at;
    e[71] !== s.commentContainsIsRegex || e[72] !== Ge ? (at = jy(ln.SwitchItem, {
      checked: s.commentContainsIsRegex,
      onChange: Ge,
      children: "Use Regex"
    }), e[71] = s.commentContainsIsRegex, e[72] = Ge, e[73] = at) : at = e[73];
    let Me;
    e[74] !== Ze || e[75] !== at ? (Me = Zz(ln.Content, {
      "aria-label": "PR comment filter",
      children: [Ze, at]
    }), e[74] = Ze, e[75] = at, e[76] = Me) : Me = e[76];
    let We;
    e[77] !== Ve || e[78] !== Me ? (We = Zz(ln, {
      children: [Ve, Me]
    }), e[77] = Ve, e[78] = Me, e[79] = We) : We = e[79];
    let re;
    e[80] !== b || e[81] !== a ? (re = i(Fe => b(QYt(a, Fe)), "t28"), e[80] = b, e[81] = a, e[82] = re) : re = e[82];
    let Je;
    e[83] !== l || e[84] !== s.commenterAllowlist || e[85] !== $ || e[86] !== I || e[87] !== m || e[88] !== re ? (Je = jy(dee, {
      allowlist: s.commenterAllowlist,
      currentUserGithubUsername: l,
      githubUserSuggestions: $,
      isLoadingGithubUsers: I,
      onEngageGithubUserSuggestions: m,
      onUpdate: re,
      prefixLabel: "by",
      allLabel: "Anyone"
    }), e[83] = l, e[84] = s.commenterAllowlist, e[85] = $, e[86] = I, e[87] = m, e[88] = re, e[89] = Je) : Je = e[89];
    let rt;
    e[90] !== l || e[91] !== s.userAllowlist || e[92] !== $ || e[93] !== I || e[94] !== m || e[95] !== b || e[96] !== a ? (rt = jy(C8, {
      trigger: a,
      userAllowlist: s.userAllowlist,
      currentUserGithubUsername: l,
      githubUserSuggestions: $,
      isLoadingGithubUsers: I,
      onEngageGithubUserSuggestions: m,
      onUpdate: b,
      label: "on a PR by"
    }), e[90] = l, e[91] = s.userAllowlist, e[92] = $, e[93] = I, e[94] = m, e[95] = b, e[96] = a, e[97] = rt) : rt = e[97];
    let lt;
    return e[98] !== Ue || e[99] !== We || e[100] !== Je || e[101] !== rt ? (lt = Zz(FEt, {
      children: [We, Je, rt, Ue]
    }), e[98] = Ue, e[99] = We, e[100] = Je, e[101] = rt, e[102] = lt) : lt = e[102], lt;
  }
  let et;
  e[103] !== l || e[104] !== s.userAllowlist || e[105] !== $ || e[106] !== I || e[107] !== m || e[108] !== b || e[109] !== a ? (et = jy(C8, {
    trigger: a,
    userAllowlist: s.userAllowlist,
    currentUserGithubUsername: l,
    githubUserSuggestions: $,
    isLoadingGithubUsers: I,
    onEngageGithubUserSuggestions: m,
    onUpdate: b
  }), e[103] = l, e[104] = s.userAllowlist, e[105] = $, e[106] = I, e[107] = m, e[108] = b, e[109] = a, e[110] = et) : et = e[110];
  let ut;
  return e[111] !== Ue || e[112] !== et ? (ut = Zz(FEt, {
    children: [Ue, et]
  }), e[111] = Ue, e[112] = et, e[113] = ut) : ut = e[113], ut;
}
i(wJt, "InlineGitPrConfig");
function _Jt(r) {
  const e = T0i(73),
    {
      trigger: a,
      data: s,
      currentUserGithubUsername: l,
      githubUserSuggestions: u,
      isLoadingGithubUsers: p,
      onEngageGithubUserSuggestions: m,
      onUpdate: b,
      includeTeamOwnedRepos: g,
      isTeamAdmin: _,
      teamScopeOnly: k,
      hasError: x,
      RepositoryDropdown: C
    } = r;
  let E;
  e[0] !== u ? (E = u === void 0 ? [] : u, e[0] = u, e[1] = E) : E = e[1];
  const A = E,
    $ = p === void 0 ? !1 : p,
    I = x === void 0 ? !1 : x;
  let R;
  e[2] !== s.repos[0] || e[3] !== s.repos.length ? (R = s.repos.length === 0 ? "Select Repos" : s.repos.length === 1 ? Yy(s.repos[0]) : `${s.repos.length} repos`, e[2] = s.repos[0], e[3] = s.repos.length, e[4] = R) : R = e[4];
  const M = R;
  let P;
  e[5] !== s.repos ? (P = s.repos.length === 0 ? "" : s.repos.length === 1 ? s.repos[0] : s.repos.join(", "), e[5] = s.repos, e[6] = P) : P = e[6];
  const j = P,
    L = s.commentContains !== "",
    z = L ? s.commentContainsIsRegex ? `Matching /${s.commentContains}/` : `Matching "${s.commentContains}"` : "Any Comment",
    B = L ? "wide" : "narrow";
  let F;
  e[7] !== z || e[8] !== B ? (F = kS(ln.Trigger, {
    children: kS(Rs, {
      label: z,
      truncateLabel: !0,
      width: B
    })
  }), e[7] = z, e[8] = B, e[9] = F) : F = e[9];
  let q;
  e[10] !== s || e[11] !== b ? (q = i(ue => b(HFe(s, {
    commentContains: ue
  })), "t9"), e[10] = s, e[11] = b, e[12] = q) : q = e[12];
  const H = s.commentContainsIsRegex ? "Regex..." : "Keyword...";
  let Z;
  e[13] !== s.commentContains || e[14] !== H || e[15] !== q ? (Z = kS(ln.Input, {
    value: s.commentContains,
    onChange: q,
    placeholder: H,
    "aria-label": "Comment filter"
  }), e[13] = s.commentContains, e[14] = H, e[15] = q, e[16] = Z) : Z = e[16];
  let V;
  e[17] !== s || e[18] !== b ? (V = i(ue => b(HFe(s, {
    commentContainsIsRegex: ue
  })), "t12"), e[17] = s, e[18] = b, e[19] = V) : V = e[19];
  let K;
  e[20] !== s.commentContainsIsRegex || e[21] !== V ? (K = kS(ln.SwitchItem, {
    checked: s.commentContainsIsRegex,
    onChange: V,
    children: "Use Regex"
  }), e[20] = s.commentContainsIsRegex, e[21] = V, e[22] = K) : K = e[22];
  let X;
  e[23] !== Z || e[24] !== K ? (X = kS(ln.Content, {
    "aria-label": "PR review comment filter",
    header: Z,
    children: K
  }), e[23] = Z, e[24] = K, e[25] = X) : X = e[25];
  let J;
  e[26] !== X || e[27] !== F ? (J = QKn(ln, {
    children: [F, X]
  }), e[26] = X, e[27] = F, e[28] = J) : J = e[28];
  let te;
  e[29] !== s || e[30] !== b ? (te = i(ue => b(HFe(s, {
    commenterAllowlist: ue
  })), "t16"), e[29] = s, e[30] = b, e[31] = te) : te = e[31];
  let ne;
  e[32] !== l || e[33] !== s.commenterAllowlist || e[34] !== A || e[35] !== $ || e[36] !== m || e[37] !== te ? (ne = kS(dee, {
    allowlist: s.commenterAllowlist,
    currentUserGithubUsername: l,
    githubUserSuggestions: A,
    isLoadingGithubUsers: $,
    onEngageGithubUserSuggestions: m,
    onUpdate: te,
    prefixLabel: "by",
    allLabel: "Anyone"
  }), e[32] = l, e[33] = s.commenterAllowlist, e[34] = A, e[35] = $, e[36] = m, e[37] = te, e[38] = ne) : ne = e[38];
  let ie;
  e[39] === Symbol.for("react.memo_cache_sentinel") ? (ie = kS(oc, {
    children: "on PR diff in"
  }), e[39] = ie) : ie = e[39];
  let W, oe;
  e[40] !== s || e[41] !== b ? (W = i(ue => b(LWr(s, ue)), "t19"), oe = i(ue => b(DWr(s, y8(s.repos, ue))), "t20"), e[40] = s, e[41] = b, e[42] = W, e[43] = oe) : (W = e[42], oe = e[43]);
  const le = s.repos.length === 0 ? "Select Repos" : s.repos.length === 1 ? s.repos[0] : `${s.repos.length} repos`,
    Q = I && s.repos.length === 0 ? "warning" : s.repos.length === 0 ? "secondary" : void 0;
  let ce;
  e[44] !== s.repos.length || e[45] !== I || e[46] !== M || e[47] !== j ? (ce = i(ue => {
    const {
      ref: ge,
      onClick: we,
      isOpen: Ce
    } = ue;
    return kS(Rs, {
      ref: ge,
      onClick: we,
      isOpen: Ce,
      label: M,
      placeholder: s.repos.length === 0,
      tone: I && s.repos.length === 0 ? "warning" : void 0,
      tooltip: j
    });
  }, "t23"), e[44] = s.repos.length, e[45] = I, e[46] = M, e[47] = j, e[48] = ce) : ce = e[48];
  let de;
  e[49] !== C || e[50] !== s.repos || e[51] !== g || e[52] !== _ || e[53] !== W || e[54] !== oe || e[55] !== le || e[56] !== Q || e[57] !== ce || e[58] !== k ? (de = kS(C, {
    multiSelect: !0,
    selectedRepos: s.repos,
    onRepoSelect: W,
    onRepoDeselect: oe,
    placeholderText: le,
    alignMenuLeft: !0,
    includeTeamOwnedRepos: g,
    isTeamAdmin: _,
    teamScopeOnly: k,
    mobileTriggerTone: Q,
    renderTrigger: ce
  }), e[49] = C, e[50] = s.repos, e[51] = g, e[52] = _, e[53] = W, e[54] = oe, e[55] = le, e[56] = Q, e[57] = ce, e[58] = k, e[59] = de) : de = e[59];
  let pe;
  e[60] !== l || e[61] !== s.userAllowlist || e[62] !== A || e[63] !== $ || e[64] !== m || e[65] !== b || e[66] !== a ? (pe = kS(C8, {
    trigger: a,
    userAllowlist: s.userAllowlist,
    currentUserGithubUsername: l,
    githubUserSuggestions: A,
    isLoadingGithubUsers: $,
    onEngageGithubUserSuggestions: m,
    onUpdate: b,
    label: "by PR author"
  }), e[60] = l, e[61] = s.userAllowlist, e[62] = A, e[63] = $, e[64] = m, e[65] = b, e[66] = a, e[67] = pe) : pe = e[67];
  let ye;
  return e[68] !== J || e[69] !== ne || e[70] !== de || e[71] !== pe ? (ye = QKn($0i, {
    children: [J, ne, ie, de, pe]
  }), e[68] = J, e[69] = ne, e[70] = de, e[71] = pe, e[72] = ye) : ye = e[72], ye;
}
i(_Jt, "InlineGitPullRequestReviewCommentConfig"), B4();
function W$(r) {
  const e = r.trim();
  if (e.length === 0) return "";
  const a = Sfe(e);
  if (a !== void 0) return a;
  let s = e;
  e.startsWith("git@") && e.includes(":") ? s = `https://${e.slice(4).replace(":", "/")}` : /^https?:\/\//i.test(e) || (s = `https://${e}`);
  try {
    const l = new URL(s);
    return `${l.hostname.replace(/^www\./i, "")}${l.pathname.replace(/\.git$/i, "").replace(/\/+$/, "")}`.toLowerCase();
  } catch {
    return s.replace(/^https?:\/\//i, "").replace(/^www\./i, "").replace(/\.git$/i, "").replace(/\/+$/, "").toLowerCase();
  }
}
i(W$, "normalizeRepoUrlForEnvironmentIdentity");
function rOe(r, e = {}) {
  if (r === void 0) return;
  const a = r.repos;
  if (a === void 0) return;
  const s = a.length === 0 ? "repoConfig:repos=[]" : a.map(p => W$(p.repoUrl ?? "")).sort().join("|");
  if (!(e.includeEnvironmentJsonLocation ?? !0)) return s;
  const u = r.environmentJsonLocation;
  return u === void 0 ? s : [s, W$(u.repoUrl), u.path.trim()].join("|environmentJsonLocation:");
}
i(rOe, "buildRepoConfigIdentity");
function vJt(r) {
  const e = I0i(51),
    {
      trigger: a,
      data: s,
      allRepos: l,
      currentUserGithubUsername: u,
      githubUserSuggestions: p,
      isLoadingGithubUsers: m,
      onEngageGithubUserSuggestions: b,
      onUpdate: g,
      includeTeamOwnedRepos: _,
      isTeamAdmin: k,
      teamScopeOnly: x,
      hasError: C,
      RepositoryDropdown: E,
      BranchDropdown: A
    } = r;
  let $;
  e[0] !== p ? ($ = p === void 0 ? [] : p, e[0] = p, e[1] = $) : $ = e[1];
  const I = $,
    R = m === void 0 ? !1 : m,
    M = C === void 0 ? !1 : C;
  let P;
  e[2] !== l || e[3] !== s.repo ? (P = s.repo === "" ? void 0 : l.find(W => C3(W, s.repo)) ?? {
    repoNodeId: s.repo,
    ...Bq(s.repo),
    htmlUrl: s.repo,
    installationId: "0",
    archived: !1
  }, e[2] = l, e[3] = s.repo, e[4] = P) : P = e[4];
  const j = P,
    L = s.repo !== "" ? s.repo : "Select a Repo";
  let z;
  e[5] !== L ? (z = L !== "Select a Repo" ? Yy(L) : L, e[5] = L, e[6] = z) : z = e[6];
  const B = z;
  let F;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (F = Kz(oc, {
    children: "in"
  }), e[7] = F) : F = e[7];
  let q;
  e[8] !== s || e[9] !== g ? (q = i(W => g(GYt(s, W)), "t8"), e[8] = s, e[9] = g, e[10] = q) : q = e[10];
  const H = M && s.repo === "" ? "warning" : s.repo === "" ? "secondary" : void 0;
  let Z;
  e[11] !== s.repo || e[12] !== M || e[13] !== B || e[14] !== L ? (Z = i(W => {
    const {
      ref: oe,
      onClick: le,
      isOpen: Q
    } = W;
    return Kz(Rs, {
      ref: oe,
      onClick: le,
      isOpen: Q,
      label: B,
      placeholder: s.repo === "",
      tone: M && s.repo === "" ? "warning" : void 0,
      tooltip: L === "Select a Repo" ? "" : L
    });
  }, "t10"), e[11] = s.repo, e[12] = M, e[13] = B, e[14] = L, e[15] = Z) : Z = e[15];
  let V;
  e[16] !== E || e[17] !== _ || e[18] !== k || e[19] !== L || e[20] !== j || e[21] !== Z || e[22] !== q || e[23] !== H || e[24] !== x ? (V = Kz(E, {
    selectedRepo: j,
    onRepoSelect: q,
    placeholderText: L,
    alignMenuLeft: !0,
    includeTeamOwnedRepos: _,
    isTeamAdmin: k,
    teamScopeOnly: x,
    mobileTriggerTone: H,
    renderTrigger: Z
  }), e[16] = E, e[17] = _, e[18] = k, e[19] = L, e[20] = j, e[21] = Z, e[22] = q, e[23] = H, e[24] = x, e[25] = V) : V = e[25];
  let K;
  e[26] === Symbol.for("react.memo_cache_sentinel") ? (K = Kz(oc, {
    children: "on"
  }), e[26] = K) : K = e[26];
  let X;
  e[27] !== s || e[28] !== g ? (X = i(W => g(WYt(s, W)), "t13"), e[27] = s, e[28] = g, e[29] = X) : X = e[29];
  let J;
  e[30] !== s.branch || e[31] !== M ? (J = i(W => {
    const {
      isOpen: oe,
      isLoading: le,
      isDisabled: Q,
      onClick: ce,
      ref: de
    } = W;
    return Kz(Rs, {
      ref: de,
      onClick: ce,
      isOpen: oe,
      disabled: Q,
      placeholder: s.branch === "",
      tone: M && s.branch === "" && Q !== !0 ? "warning" : void 0,
      label: s.branch !== "" ? s.branch : le === !0 ? "Loading..." : "Select a branch"
    });
  }, "t14"), e[30] = s.branch, e[31] = M, e[32] = J) : J = e[32];
  let te;
  e[33] !== A || e[34] !== s.branch || e[35] !== j || e[36] !== X || e[37] !== J ? (te = Kz(A, {
    selectedRepo: j,
    selectedBranch: s.branch,
    onBranchSelect: X,
    renderTrigger: J
  }), e[33] = A, e[34] = s.branch, e[35] = j, e[36] = X, e[37] = J, e[38] = te) : te = e[38];
  let ne;
  e[39] !== u || e[40] !== s.userAllowlist || e[41] !== I || e[42] !== R || e[43] !== b || e[44] !== g || e[45] !== a ? (ne = Kz(C8, {
    trigger: a,
    userAllowlist: s.userAllowlist,
    currentUserGithubUsername: u,
    githubUserSuggestions: I,
    isLoadingGithubUsers: R,
    onEngageGithubUserSuggestions: b,
    onUpdate: g
  }), e[39] = u, e[40] = s.userAllowlist, e[41] = I, e[42] = R, e[43] = b, e[44] = g, e[45] = a, e[46] = ne) : ne = e[46];
  let ie;
  return e[47] !== V || e[48] !== te || e[49] !== ne ? (ie = R0i(N0i, {
    children: [F, V, K, te, ne]
  }), e[47] = V, e[48] = te, e[49] = ne, e[50] = ie) : ie = e[50], ie;
}
i(vJt, "InlineGitPushConfig"), zo(), Aa();
var xd = {};
Qr(xd, {
  Arrow: () => THr,
  Backdrop: () => SHr,
  Chip: () => zHr,
  ChipRemove: () => BHr,
  Chips: () => FHr,
  Clear: () => GHr,
  Collection: () => KJt,
  Empty: () => UHr,
  Group: () => NHr,
  GroupLabel: () => RHr,
  Icon: () => $Hr,
  Input: () => hHr,
  InputGroup: () => gHr,
  Item: () => jHr,
  ItemIndicator: () => LHr,
  Label: () => mHr,
  List: () => _Hr,
  Popup: () => AHr,
  Portal: () => CHr,
  Positioner: () => EHr,
  Root: () => pHr,
  Row: () => qHr,
  Separator: () => zRi,
  Status: () => kHr,
  Trigger: () => bHr,
  Value: () => fHr,
  createItems: () => HHr,
  useFilter: () => cHr,
  useFilteredItems: () => WHr
}), OT(), Co();
function kJt(r) {
  const e = M0i.useRef(!0);
  e.current && (e.current = !1, r());
}
i(kJt, "useOnFirstRender"), yc(), _C(), b1(), Ol(), ou();
function nHr(r, e, a, s, l, u, p, m, b, g = 2) {
  const _ = YNr(a.current, {
    event: r,
    orientation: s,
    loopFocus: l,
    rtl: u,
    cols: g,
    disabledIndices: p,
    minIndex: m,
    maxIndex: b,
    prevIndex: e > b ? m : e,
    stopEvent: !0
  });
  return R$(a.current, _) ? void 0 : _;
}
i(nHr, "gridNavigation"), Hc(), tc();
var xJt = xS.createContext(void 0);
xJt.displayName = "ComboboxRootContext";
var CJt = xS.createContext(void 0);
CJt.displayName = "ComboboxFloatingContext";
var SJt = xS.createContext(void 0);
SJt.displayName = "ComboboxDerivedItemsContext";
var EJt = xS.createContext(!1);
EJt.displayName = "ComboboxHasItemsContext";
var AJt = xS.createContext("");
AJt.displayName = "ComboboxInputValueContext";
function yh() {
  const r = xS.useContext(xJt);
  if (!r) throw new Error("Base UI: ComboboxRootContext is missing. Combobox parts must be placed within <Combobox.Root>.");
  return r;
}
i(yh, "useComboboxRootContext");
function H1e() {
  const r = xS.useContext(CJt);
  if (!r) throw new Error("Base UI: ComboboxFloatingContext is missing. Combobox parts must be placed within <Combobox.Root>.");
  return r;
}
i(H1e, "useComboboxFloatingContext");
function Uq() {
  const r = xS.useContext(SJt);
  if (!r) throw new Error("Base UI: ComboboxItemsContext is missing. Combobox parts must be placed within <Combobox.Root>.");
  return r;
}
i(Uq, "useComboboxDerivedItemsContext");
function iOe() {
  return xS.useContext(AJt);
}
i(iOe, "useComboboxInputValueContext");
function rHr() {
  return xS.useContext(EJt);
}
i(rHr, "useComboboxHasItemsContext");
var aOe = i((r, e) => Object.is(r, e), "defaultItemEquality");
function A3(r, e, a) {
  return r == null || e == null ? Object.is(r, e) : a(r, e);
}
i(A3, "compareItemEquality");
function TJt(r, e, a) {
  return Array.isArray(r) && Array.isArray(e) ? !KDr(r, e, (s, l) => A3(s, l, a)) : r !== e;
}
i(TJt, "isSelectedValueDirty");
function V1e(r, e, a) {
  return r ? r.some(s => s === void 0 ? !1 : A3(e, s, a)) : !1;
}
i(V1e, "selectedValueIncludes");
function uj(r, e, a) {
  return r ? r.findIndex(s => s === void 0 ? !1 : A3(s, e, a)) : -1;
}
i(uj, "findItemIndex");
function iHr(r, e) {
  if (e !== aOe) return s => V1e(r, s, e);
  const a = new Set(r);
  return a.delete(void 0), s => a.has(s) && (s !== 0 || r.some(l => Object.is(s, l)));
}
i(iHr, "createSelectionMatcher");
function hee(r, e, a, s) {
  const l = s && Array.isArray(e) ? r.findIndex(iHr(e, a)) : uj(r, e, a);
  return l === -1 ? null : l;
}
i(hee, "findSelectionIndex");
function $Jt(r, e, a, s, l, u) {
  return V1e(s, e, l) ? u != null && r > u && V1e(s, a[u], l) ? u : r : r === u ? hee(a, s, l, !0) : u;
}
i($Jt, "resolveSelectedIndex");
function IJt(r, e, a) {
  return r.filter(s => !A3(e, s, a));
}
i(IJt, "removeItem");
function aHr(r) {
  return typeof r == "object" && r != null && Array.isArray(r.items);
}
i(aHr, "isGroup");
function oOe(r) {
  return aHr(r?.[0]);
}
i(oOe, "isGroupedItems");
function gee(r) {
  return oOe(r) ? r.flatMap(e => e.items) : r;
}
i(gee, "flattenLeafItems");
function NJt(r) {
  if (!Array.isArray(r)) return r != null && "null" in r;
  const e = r;
  if (oOe(e)) {
    for (const a of e) for (const s of a.items) if (s && s.value == null && s.label != null) return !0;
    return !1;
  }
  for (const a of e) if (a && a.value == null && a.label != null) return !0;
  return !1;
}
i(NJt, "hasNullItemLabel");
function KC(r, e) {
  if (e && r != null) return e(r) ?? "";
  if (r && typeof r == "object") {
    if ("label" in r && r.label != null) return String(r.label);
    if ("value" in r) return String(r.value);
  }
  return i1e(r);
}
i(KC, "stringifyAsLabel");
function d6(r, e) {
  return e && r != null ? e(r) ?? "" : r && typeof r == "object" && "value" in r && "label" in r ? i1e(r.value) : i1e(r);
}
i(d6, "stringifyAsValue");
function sOe(r, e, a) {
  function s() {
    return KC(r, a);
  }
  if (i(s, "fallback"), a && r != null) return a(r);
  if (r && typeof r == "object" && "label" in r && r.label != null) return r.label;
  if (e && !Array.isArray(e)) return (Object.hasOwn(e, r) ? e[r] : void 0) ?? s();
  if (Array.isArray(e)) {
    const u = gee(e);
    if (r == null || typeof r != "object") {
      const p = u.find(m => m.value === r);
      return p && p.label != null ? p.label : s();
    }
    if ("value" in r) {
      const p = u.find(m => m && m.value === r.value);
      if (p && p.label != null) return p.label;
    }
  }
  return s();
}
i(sOe, "resolveSelectedLabel");
function RJt(r, e, a) {
  return r.reduce((s, l, u) => (u > 0 && s.push(", "), s.push(j0i(P0i.Fragment, {
    children: sOe(l, e, a)
  }, u)), s), []);
}
i(RJt, "resolveMultipleLabels");
var NRi = {
  id: i(r => r.id, "id"),
  labelId: i(r => r.labelId, "labelId"),
  items: i(r => r.items, "items"),
  selectedValue: i(r => r.selectedValue, "selectedValue"),
  hasSelectionChips: i(r => {
    const e = r.selectedValue;
    return Array.isArray(e) && e.length > 0;
  }, "hasSelectionChips"),
  hasSelectedValue: i(r => {
    const {
      selectedValue: e,
      selectionMode: a
    } = r;
    return e == null ? !1 : a === "multiple" && Array.isArray(e) ? e.length > 0 : !0;
  }, "hasSelectedValue"),
  hasNullItemLabel: i((r, e) => e ? NJt(r.items) : !1, "hasNullItemLabel"),
  open: i(r => r.open, "open"),
  mounted: i(r => r.mounted, "mounted"),
  forceMounted: i(r => r.forceMounted, "forceMounted"),
  inline: i(r => r.inline, "inline"),
  activeIndex: i(r => r.activeIndex, "activeIndex"),
  selectedIndex: i(r => r.selectedIndex, "selectedIndex"),
  isActive: i((r, e) => r.activeIndex === e, "isActive"),
  isSelected: i((r, e) => {
    const a = r.isItemEqualToValue,
      s = r.selectedValue;
    return Array.isArray(s) ? s.some(l => A3(e, l, a)) : A3(e, s, a);
  }, "isSelected"),
  transitionStatus: i(r => r.transitionStatus, "transitionStatus"),
  popupProps: i(r => r.popupProps, "popupProps"),
  listProps: i(r => r.listProps, "listProps"),
  inputProps: i(r => r.inputProps, "inputProps"),
  triggerProps: i(r => r.triggerProps, "triggerProps"),
  itemProps: i(r => r.itemProps, "itemProps"),
  positionerElement: i(r => r.positionerElement, "positionerElement"),
  listElement: i(r => r.listElement, "listElement"),
  popupId: i(r => r.popupId, "popupId"),
  triggerElement: i(r => r.triggerElement, "triggerElement"),
  inputElement: i(r => r.inputElement, "inputElement"),
  inputGroupElement: i(r => r.inputGroupElement, "inputGroupElement"),
  popupSide: i(r => r.popupSide, "popupSide"),
  openMethod: i(r => r.openMethod, "openMethod"),
  inputInsidePopup: i(r => r.inputInsidePopup, "inputInsidePopup"),
  inputOwnsFormValue: i(r => r.inputOwnsFormValue, "inputOwnsFormValue"),
  selectionMode: i(r => r.selectionMode, "selectionMode"),
  name: i(r => r.name, "name"),
  form: i(r => r.form, "form"),
  disabled: i(r => r.disabled, "disabled"),
  readOnly: i(r => r.readOnly, "readOnly"),
  required: i(r => r.required, "required"),
  grid: i(r => r.grid, "grid"),
  virtualized: i(r => r.virtualized, "virtualized"),
  itemToStringLabel: i(r => r.itemToStringLabel, "itemToStringLabel"),
  isItemEqualToValue: i(r => r.isItemEqualToValue, "isItemEqualToValue"),
  modal: i(r => r.modal, "modal"),
  autoHighlight: i(r => r.autoHighlight, "autoHighlight")
};
function MJt(r) {
  return r == null ? void 0 : `${r}-popup`;
}
i(MJt, "getComboboxPopupId");
function PJt(r, e) {
  return (a, s) => a == null ? !1 : r.contains(a, s, e);
}
i(PJt, "createCollatorItemFilter");
function oHr(r, e, a) {
  return (s, l) => {
    if (s == null) return !1;
    if (!l) return !0;
    const u = e?.selected ?? e,
      p = a != null ? KC(a, u) : "";
    return p && r.contains(p, l) && p.length === l.length ? !0 : r.contains(s, l, e);
  };
}
i(oHr, "createSingleSelectionCollatorFilter");
var sHr = new Map();
function jJt(r = {}) {
  const e = {
      usage: "search",
      sensitivity: "base",
      ignorePunctuation: !0,
      ...r
    },
    a = `${VDe(r.locale)}|${JSON.stringify(e)}`,
    s = sHr.get(a);
  if (s) return s;
  const l = new Intl.Collator(r.locale, e),
    u = {
      contains(p, m, b) {
        if (!m) return !0;
        const g = KC(p, b);
        for (let _ = 0; _ <= g.length - m.length; _ += 1) if (l.compare(g.slice(_, _ + m.length), m) === 0) return !0;
        return !1;
      },
      startsWith(p, m, b) {
        if (!m) return !0;
        const g = KC(p, b);
        return l.compare(g.slice(0, m.length), m) === 0;
      },
      endsWith(p, m, b) {
        if (!m) return !0;
        const g = KC(p, b),
          _ = m.length;
        return g.length >= _ && l.compare(g.slice(g.length - _), m) === 0;
      }
    };
  return sHr.set(a, u), u;
}
i(jJt, "getFilter");
var RRi = jJt;
function cHr(r = {}) {
  const {
      multiple: e = !1,
      value: a,
      ...s
    } = r,
    l = jJt(s),
    u = eXn.useCallback((p, m, b) => e ? PJt(l, b)(p, m) : oHr(l, b, a)(p, m), [l, a, e]);
  return eXn.useMemo(() => ({
    ...l,
    contains: u
  }), [u, l]);
}
i(cHr, "useComboboxFilter"), ou();
function lHr(r, e = !1) {
  const {
    overflowY: a
  } = _0(r);
  return a !== "auto" && a !== "scroll" ? !1 : e ? r.clientHeight > 0 : r.scrollHeight > r.clientHeight;
}
i(lHr, "isScrollableY"), X_();
var uHr = Symbol("none"),
  LJt = {
    value: uHr,
    index: -1
  };
tP();
function cOe(r, e, a) {
  const s = r.get(e);
  if (s !== void 0 || a === aOe) return s;
  for (const [l, u] of r) if (A3(l, e, a)) return u;
}
i(cOe, "findCollectionItem");