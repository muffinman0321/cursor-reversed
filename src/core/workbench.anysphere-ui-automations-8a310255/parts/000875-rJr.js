function rJr(r) {
  const e = p_i(75),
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
    L = (s.onApproved ? 1 : 0) + (s.onChangesRequested ? 1 : 0) + (s.onCommented ? 1 : 0);
  let z;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (z = CS(oc, {
    children: "Review submitted as"
  }), e[7] = z) : z = e[7];
  let B;
  e[8] !== s ? (B = nJr(s), e[8] = s, e[9] = B) : B = e[9];
  const F = L === 0,
    q = I && L === 0 ? "warning" : void 0;
  let H;
  e[10] !== q || e[11] !== B || e[12] !== F ? (H = CS(ln.Trigger, {
    children: CS(Rs, {
      label: B,
      placeholder: F,
      tone: q
    })
  }), e[10] = q, e[11] = B, e[12] = F, e[13] = H) : H = e[13];
  let Z;
  e[14] !== s || e[15] !== L || e[16] !== b ? (Z = i(ge => {
    !ge && L <= 1 || b(VFe(s, {
      onApproved: ge
    }));
  }, "t12"), e[14] = s, e[15] = L, e[16] = b, e[17] = Z) : Z = e[17];
  let V;
  e[18] !== s.onApproved || e[19] !== Z ? (V = CS(ln.CheckboxItem, {
    checked: s.onApproved,
    onChange: Z,
    children: "Approved"
  }), e[18] = s.onApproved, e[19] = Z, e[20] = V) : V = e[20];
  let K;
  e[21] !== s || e[22] !== L || e[23] !== b ? (K = i(ge => {
    !ge && L <= 1 || b(VFe(s, {
      onChangesRequested: ge
    }));
  }, "t14"), e[21] = s, e[22] = L, e[23] = b, e[24] = K) : K = e[24];
  let X;
  e[25] !== s.onChangesRequested || e[26] !== K ? (X = CS(ln.CheckboxItem, {
    checked: s.onChangesRequested,
    onChange: K,
    children: "Changes Requested"
  }), e[25] = s.onChangesRequested, e[26] = K, e[27] = X) : X = e[27];
  let J;
  e[28] !== s || e[29] !== L || e[30] !== b ? (J = i(ge => {
    !ge && L <= 1 || b(VFe(s, {
      onCommented: ge
    }));
  }, "t16"), e[28] = s, e[29] = L, e[30] = b, e[31] = J) : J = e[31];
  let te;
  e[32] !== s.onCommented || e[33] !== J ? (te = CS(ln.CheckboxItem, {
    checked: s.onCommented,
    onChange: J,
    children: "Commented"
  }), e[32] = s.onCommented, e[33] = J, e[34] = te) : te = e[34];
  let ne;
  e[35] !== V || e[36] !== X || e[37] !== te ? (ne = vAt(ln.Content, {
    "aria-label": "Review states",
    children: [V, X, te]
  }), e[35] = V, e[36] = X, e[37] = te, e[38] = ne) : ne = e[38];
  let ie;
  e[39] !== H || e[40] !== ne ? (ie = vAt(ln, {
    children: [H, ne]
  }), e[39] = H, e[40] = ne, e[41] = ie) : ie = e[41];
  let W;
  e[42] === Symbol.for("react.memo_cache_sentinel") ? (W = CS(oc, {
    children: "on PR in"
  }), e[42] = W) : W = e[42];
  let oe, le;
  e[43] !== s || e[44] !== b ? (oe = i(ge => b(FWr(s, ge)), "t21"), le = i(ge => b(OWr(s, y8(s.repos, ge))), "t22"), e[43] = s, e[44] = b, e[45] = oe, e[46] = le) : (oe = e[45], le = e[46]);
  const Q = s.repos.length === 0 ? "Select Repos" : s.repos.length === 1 ? s.repos[0] : `${s.repos.length} repos`,
    ce = I && s.repos.length === 0 ? "warning" : s.repos.length === 0 ? "secondary" : void 0;
  let de;
  e[47] !== s.repos.length || e[48] !== I || e[49] !== M || e[50] !== j ? (de = i(ge => {
    const {
      ref: we,
      onClick: Ce,
      isOpen: Ae
    } = ge;
    return CS(Rs, {
      ref: we,
      onClick: Ce,
      isOpen: Ae,
      label: M,
      placeholder: s.repos.length === 0,
      tone: I && s.repos.length === 0 ? "warning" : void 0,
      tooltip: j
    });
  }, "t25"), e[47] = s.repos.length, e[48] = I, e[49] = M, e[50] = j, e[51] = de) : de = e[51];
  let pe;
  e[52] !== C || e[53] !== s.repos || e[54] !== g || e[55] !== _ || e[56] !== oe || e[57] !== le || e[58] !== Q || e[59] !== ce || e[60] !== de || e[61] !== k ? (pe = CS(C, {
    multiSelect: !0,
    selectedRepos: s.repos,
    onRepoSelect: oe,
    onRepoDeselect: le,
    placeholderText: Q,
    alignMenuLeft: !0,
    includeTeamOwnedRepos: g,
    isTeamAdmin: _,
    teamScopeOnly: k,
    mobileTriggerTone: ce,
    renderTrigger: de
  }), e[52] = C, e[53] = s.repos, e[54] = g, e[55] = _, e[56] = oe, e[57] = le, e[58] = Q, e[59] = ce, e[60] = de, e[61] = k, e[62] = pe) : pe = e[62];
  let ye;
  e[63] !== l || e[64] !== s.userAllowlist || e[65] !== A || e[66] !== $ || e[67] !== m || e[68] !== b || e[69] !== a ? (ye = CS(C8, {
    trigger: a,
    userAllowlist: s.userAllowlist,
    currentUserGithubUsername: l,
    githubUserSuggestions: A,
    isLoadingGithubUsers: $,
    onEngageGithubUserSuggestions: m,
    onUpdate: b,
    label: "by"
  }), e[63] = l, e[64] = s.userAllowlist, e[65] = A, e[66] = $, e[67] = m, e[68] = b, e[69] = a, e[70] = ye) : ye = e[70];
  let ue;
  return e[71] !== ie || e[72] !== pe || e[73] !== ye ? (ue = vAt(m_i, {
    children: [z, ie, W, pe, ye]
  }), e[71] = ie, e[72] = pe, e[73] = ye, e[74] = ue) : ue = e[74], ue;
}
i(rJr, "InlineGitPullRequestReviewConfig");
function iJr(r) {
  return r.onResolved && r.onUnresolved ? "Resolved or Unresolved" : r.onResolved ? "Resolved" : r.onUnresolved ? "Unresolved" : "Select state";
}
i(iJr, "buildStateSummary");
function aJr(r) {
  const e = f_i(67),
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
    L = (s.onResolved ? 1 : 0) + (s.onUnresolved ? 1 : 0);
  let z;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (z = NT(oc, {
    children: "Thread marked"
  }), e[7] = z) : z = e[7];
  let B;
  e[8] !== s ? (B = iJr(s), e[8] = s, e[9] = B) : B = e[9];
  const F = L === 0,
    q = I && L === 0 ? "warning" : void 0;
  let H;
  e[10] !== q || e[11] !== B || e[12] !== F ? (H = NT(ln.Trigger, {
    children: NT(Rs, {
      label: B,
      placeholder: F,
      tone: q
    })
  }), e[10] = q, e[11] = B, e[12] = F, e[13] = H) : H = e[13];
  let Z;
  e[14] !== s || e[15] !== L || e[16] !== b ? (Z = i(ye => {
    !ye && L <= 1 || b(iJt(s, {
      onResolved: ye
    }));
  }, "t12"), e[14] = s, e[15] = L, e[16] = b, e[17] = Z) : Z = e[17];
  let V;
  e[18] !== s.onResolved || e[19] !== Z ? (V = NT(ln.CheckboxItem, {
    checked: s.onResolved,
    onChange: Z,
    children: "Resolved"
  }), e[18] = s.onResolved, e[19] = Z, e[20] = V) : V = e[20];
  let K;
  e[21] !== s || e[22] !== L || e[23] !== b ? (K = i(ye => {
    !ye && L <= 1 || b(iJt(s, {
      onUnresolved: ye
    }));
  }, "t14"), e[21] = s, e[22] = L, e[23] = b, e[24] = K) : K = e[24];
  let X;
  e[25] !== s.onUnresolved || e[26] !== K ? (X = NT(ln.CheckboxItem, {
    checked: s.onUnresolved,
    onChange: K,
    children: "Unresolved"
  }), e[25] = s.onUnresolved, e[26] = K, e[27] = X) : X = e[27];
  let J;
  e[28] !== V || e[29] !== X ? (J = kAt(ln.Content, {
    "aria-label": "Thread state",
    children: [V, X]
  }), e[28] = V, e[29] = X, e[30] = J) : J = e[30];
  let te;
  e[31] !== H || e[32] !== J ? (te = kAt(ln, {
    children: [H, J]
  }), e[31] = H, e[32] = J, e[33] = te) : te = e[33];
  let ne;
  e[34] === Symbol.for("react.memo_cache_sentinel") ? (ne = NT(oc, {
    children: "on PR in"
  }), e[34] = ne) : ne = e[34];
  let ie, W;
  e[35] !== s || e[36] !== b ? (ie = i(ye => b(zWr(s, ye)), "t19"), W = i(ye => b(BWr(s, y8(s.repos, ye))), "t20"), e[35] = s, e[36] = b, e[37] = ie, e[38] = W) : (ie = e[37], W = e[38]);
  const oe = s.repos.length === 0 ? "Select Repos" : s.repos.length === 1 ? s.repos[0] : `${s.repos.length} repos`,
    le = I && s.repos.length === 0 ? "warning" : s.repos.length === 0 ? "secondary" : void 0;
  let Q;
  e[39] !== s.repos.length || e[40] !== I || e[41] !== M || e[42] !== j ? (Q = i(ye => {
    const {
      ref: ue,
      onClick: ge,
      isOpen: we
    } = ye;
    return NT(Rs, {
      ref: ue,
      onClick: ge,
      isOpen: we,
      label: M,
      placeholder: s.repos.length === 0,
      tone: I && s.repos.length === 0 ? "warning" : void 0,
      tooltip: j
    });
  }, "t23"), e[39] = s.repos.length, e[40] = I, e[41] = M, e[42] = j, e[43] = Q) : Q = e[43];
  let ce;
  e[44] !== C || e[45] !== s.repos || e[46] !== g || e[47] !== _ || e[48] !== ie || e[49] !== W || e[50] !== oe || e[51] !== le || e[52] !== Q || e[53] !== k ? (ce = NT(C, {
    multiSelect: !0,
    selectedRepos: s.repos,
    onRepoSelect: ie,
    onRepoDeselect: W,
    placeholderText: oe,
    alignMenuLeft: !0,
    includeTeamOwnedRepos: g,
    isTeamAdmin: _,
    teamScopeOnly: k,
    mobileTriggerTone: le,
    renderTrigger: Q
  }), e[44] = C, e[45] = s.repos, e[46] = g, e[47] = _, e[48] = ie, e[49] = W, e[50] = oe, e[51] = le, e[52] = Q, e[53] = k, e[54] = ce) : ce = e[54];
  let de;
  e[55] !== l || e[56] !== s.userAllowlist || e[57] !== A || e[58] !== $ || e[59] !== m || e[60] !== b || e[61] !== a ? (de = NT(C8, {
    trigger: a,
    userAllowlist: s.userAllowlist,
    currentUserGithubUsername: l,
    githubUserSuggestions: A,
    isLoadingGithubUsers: $,
    onEngageGithubUserSuggestions: m,
    onUpdate: b,
    label: "resolved by"
  }), e[55] = l, e[56] = s.userAllowlist, e[57] = A, e[58] = $, e[59] = m, e[60] = b, e[61] = a, e[62] = de) : de = e[62];
  let pe;
  return e[63] !== te || e[64] !== ce || e[65] !== de ? (pe = kAt(h_i, {
    children: [z, te, ne, ce, de]
  }), e[63] = te, e[64] = ce, e[65] = de, e[66] = pe) : pe = e[66], pe;
}
i(aJr, "InlineGitReviewThreadConfig");
var QPi = {
  any: "Any conclusion",
  success: "Success",
  failure: "Failure",
  cancelled: "Cancelled"
};
function oJr(r) {
  const e = g_i(85),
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
    L = s.workflowNames.length === 0 ? "any workflow" : s.workflowNames.length === 1 ? s.workflowNames[0] : `${s.workflowNames.length} workflows`;
  let z;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (z = ph(oc, {
    children: "Workflow"
  }), e[7] = z) : z = e[7];
  let B;
  e[8] !== L ? (B = ph(ln.Trigger, {
    children: ph(Rs, {
      label: L
    })
  }), e[8] = L, e[9] = B) : B = e[9];
  let F;
  e[10] !== s.workflowNames ? (F = s.workflowNames.join(", "), e[10] = s.workflowNames, e[11] = F) : F = e[11];
  let q;
  e[12] !== s || e[13] !== b ? (q = i(Ve => {
    const Ie = Ve.split(",").map(cJr).filter(sJr);
    b(ZFe(s, {
      workflowNames: Ie
    }));
  }, "t10"), e[12] = s, e[13] = b, e[14] = q) : q = e[14];
  let H;
  e[15] !== q || e[16] !== F ? (H = ph(ln.Content, {
    "aria-label": "CI run names",
    children: ph(ln.Input, {
      value: F,
      onChange: q,
      placeholder: "deploy.yml, release.yml...",
      "aria-label": "Workflow names (comma-separated, blank = any)"
    })
  }), e[15] = q, e[16] = F, e[17] = H) : H = e[17];
  let Z;
  e[18] !== H || e[19] !== B ? (Z = tme(ln, {
    children: [B, H]
  }), e[18] = H, e[19] = B, e[20] = Z) : Z = e[20];
  let V;
  e[21] === Symbol.for("react.memo_cache_sentinel") ? (V = ph(oc, {
    children: "finished with"
  }), e[21] = V) : V = e[21];
  const K = s.conclusion !== void 0 ? QPi[s.conclusion] : "Any conclusion";
  let X;
  e[22] !== K ? (X = ph(ln.Trigger, {
    children: ph(Rs, {
      label: K
    })
  }), e[22] = K, e[23] = X) : X = e[23];
  const J = s.conclusion ?? "any";
  let te;
  e[24] !== s || e[25] !== b ? (te = i(Ve => {
    (Ve === "any" || Ve === "success" || Ve === "failure" || Ve === "cancelled") && b(ZFe(s, {
      conclusion: Ve
    }));
  }, "t17"), e[24] = s, e[25] = b, e[26] = te) : te = e[26];
  let ne, ie, W, oe;
  e[27] === Symbol.for("react.memo_cache_sentinel") ? (ne = ph(ln.RadioItem, {
    closeOnSelect: !0,
    value: "any",
    children: "Any conclusion"
  }), ie = ph(ln.RadioItem, {
    closeOnSelect: !0,
    value: "success",
    children: "Success"
  }), W = ph(ln.RadioItem, {
    closeOnSelect: !0,
    value: "failure",
    children: "Failure"
  }), oe = ph(ln.RadioItem, {
    closeOnSelect: !0,
    value: "cancelled",
    children: "Cancelled"
  }), e[27] = ne, e[28] = ie, e[29] = W, e[30] = oe) : (ne = e[27], ie = e[28], W = e[29], oe = e[30]);
  let le;
  e[31] !== J || e[32] !== te ? (le = ph(ln.Content, {
    "aria-label": "CI run conclusion",
    maxHeight: 200,
    children: tme(ln.RadioGroup, {
      "aria-label": "CI run conclusion",
      value: J,
      onValueChange: te,
      children: [ne, ie, W, oe]
    })
  }), e[31] = J, e[32] = te, e[33] = le) : le = e[33];
  let Q;
  e[34] !== X || e[35] !== le ? (Q = tme(ln, {
    children: [X, le]
  }), e[34] = X, e[35] = le, e[36] = Q) : Q = e[36];
  let ce;
  e[37] === Symbol.for("react.memo_cache_sentinel") ? (ce = ph(oc, {
    children: "status in"
  }), e[37] = ce) : ce = e[37];
  let de, pe;
  e[38] !== s || e[39] !== b ? (de = i(Ve => b(qWr(s, Ve)), "t25"), pe = i(Ve => b(UWr(s, y8(s.repos, Ve))), "t26"), e[38] = s, e[39] = b, e[40] = de, e[41] = pe) : (de = e[40], pe = e[41]);
  const ye = s.repos.length === 0 ? "Select Repos" : s.repos.length === 1 ? s.repos[0] : `${s.repos.length} repos`,
    ue = I && s.repos.length === 0 ? "warning" : s.repos.length === 0 ? "secondary" : void 0;
  let ge;
  e[42] !== s.repos.length || e[43] !== I || e[44] !== M || e[45] !== j ? (ge = i(Ve => {
    const {
      ref: Ie,
      onClick: De,
      isOpen: Ze
    } = Ve;
    return ph(Rs, {
      ref: Ie,
      onClick: De,
      isOpen: Ze,
      label: M,
      placeholder: s.repos.length === 0,
      tone: I && s.repos.length === 0 ? "warning" : void 0,
      tooltip: j
    });
  }, "t29"), e[42] = s.repos.length, e[43] = I, e[44] = M, e[45] = j, e[46] = ge) : ge = e[46];
  let we;
  e[47] !== C || e[48] !== s.repos || e[49] !== g || e[50] !== _ || e[51] !== de || e[52] !== pe || e[53] !== ye || e[54] !== ue || e[55] !== ge || e[56] !== k ? (we = ph(C, {
    multiSelect: !0,
    selectedRepos: s.repos,
    onRepoSelect: de,
    onRepoDeselect: pe,
    placeholderText: ye,
    alignMenuLeft: !0,
    includeTeamOwnedRepos: g,
    isTeamAdmin: _,
    teamScopeOnly: k,
    mobileTriggerTone: ue,
    renderTrigger: ge
  }), e[47] = C, e[48] = s.repos, e[49] = g, e[50] = _, e[51] = de, e[52] = pe, e[53] = ye, e[54] = ue, e[55] = ge, e[56] = k, e[57] = we) : we = e[57];
  let Ce;
  e[58] === Symbol.for("react.memo_cache_sentinel") ? (Ce = ph(oc, {
    children: "on branch"
  }), e[58] = Ce) : Ce = e[58];
  const Ae = s.branch !== "" ? s.branch : "any branch",
    Se = s.branch === "";
  let je;
  e[59] !== Ae || e[60] !== Se ? (je = ph(ln.Trigger, {
    children: ph(Rs, {
      label: Ae,
      placeholder: Se
    })
  }), e[59] = Ae, e[60] = Se, e[61] = je) : je = e[61];
  let He;
  e[62] !== s || e[63] !== b ? (He = i(Ve => b(ZFe(s, {
    branch: Ve
  })), "t35"), e[62] = s, e[63] = b, e[64] = He) : He = e[64];
  let Ue;
  e[65] !== s.branch || e[66] !== He ? (Ue = ph(ln.Content, {
    "aria-label": "Branch filter",
    children: ph(ln.Input, {
      value: s.branch,
      onChange: He,
      placeholder: "Branch (optional)",
      "aria-label": "Branch filter"
    })
  }), e[65] = s.branch, e[66] = He, e[67] = Ue) : Ue = e[67];
  let et;
  e[68] !== je || e[69] !== Ue ? (et = tme(ln, {
    children: [je, Ue]
  }), e[68] = je, e[69] = Ue, e[70] = et) : et = e[70];
  let ut;
  e[71] !== l || e[72] !== s.userAllowlist || e[73] !== A || e[74] !== $ || e[75] !== m || e[76] !== b || e[77] !== a ? (ut = ph(C8, {
    trigger: a,
    userAllowlist: s.userAllowlist,
    currentUserGithubUsername: l,
    githubUserSuggestions: A,
    isLoadingGithubUsers: $,
    onEngageGithubUserSuggestions: m,
    onUpdate: b,
    label: "run by"
  }), e[71] = l, e[72] = s.userAllowlist, e[73] = A, e[74] = $, e[75] = m, e[76] = b, e[77] = a, e[78] = ut) : ut = e[78];
  let nt;
  return e[79] !== Z || e[80] !== Q || e[81] !== we || e[82] !== et || e[83] !== ut ? (nt = tme(b_i, {
    children: [z, Z, V, Q, ce, we, Ce, et, ut]
  }), e[79] = Z, e[80] = Q, e[81] = we, e[82] = et, e[83] = ut, e[84] = nt) : nt = e[84], nt;
}
i(oJr, "InlineGitWorkflowRunConfig");
function sJr(r) {
  return r.length > 0;
}
i(sJr, "_temp2");
function cJr(r) {
  return r.trim();
}
i(cJr, "_temp");
function lJr(r, e) {
  if (e === "cron") {
    const a = I1e(r);
    switch (Pq(a.expression)) {
      case "every-hour":
        return "Every hour";
      case "every-day":
        return "Every day";
      case "every-week":
        return "Every week";
      case "custom":
        return "Custom schedule";
    }
  }
  return UFe(r);
}
i(lJr, "getRowLabel");
function uJr(r) {
  return r === null ? null : r;
}
i(uJr, "mapDisplayTypeToShared");
function dJr(r, e) {
  return r === void 0 ? null : e && (r === "github" || r === "origin") ? tp(Jen, {}) : tp(WYr, {
    provider: r
  });
}
i(dJr, "getScmProviderIcon");
function itn(r) {
  const e = a_i(66),
    {
      state: a,
      linearTeams: s,
      allRepos: l,
      currentUserGithubUsername: u,
      githubUserSuggestions: p,
      isLoadingGithubUsers: m,
      slackConversations: b,
      canRemove: g,
      onRemove: _,
      onUpdate: k,
      readonly: x,
      includeTeamOwnedRepos: C,
      isTeamAdmin: E,
      teamScopeOnly: A,
      hasError: $,
      issuesEnabled: I,
      deps: R
    } = r;
  let M;
  e[0] !== s ? (M = s === void 0 ? [] : s, e[0] = s, e[1] = M) : M = e[1];
  const P = M;
  let j;
  e[2] !== l ? (j = l === void 0 ? [] : l, e[2] = l, e[3] = j) : j = e[3];
  const L = j;
  let z;
  e[4] !== p ? (z = p === void 0 ? [] : p, e[4] = p, e[5] = z) : z = e[5];
  const B = z,
    F = m === void 0 ? !1 : m;
  let q;
  e[6] !== b ? (q = b === void 0 ? [] : b, e[6] = b, e[7] = q) : q = e[7];
  const H = q,
    Z = g === void 0 ? !1 : g,
    V = x === void 0 ? !1 : x,
    K = $ === void 0 ? !1 : $,
    X = I === void 0 ? !1 : I,
    J = ng(a.trigger),
    te = MFe(a),
    ne = L0(),
    {
      hasSlackAuth: ie,
      hasMicrosoftTeamsAuth: W,
      githubConnected: oe,
      linearConnected: le,
      pagerdutyConnected: Q,
      sentryConnected: ce
    } = ne.integrationAuth,
    de = Ew("automations_forge_agnostic_mirrors"),
    pe = R.RepositoryDropdown,
    ye = R.gitTriggerAllowedRepoIdentityKeys,
    ue = a.scmProviderHint,
    we = !((J === "git_workflow_run" || J === "git_label" || J === "git_issue_comment") && ue === "github");
  let Ce;
  e[8] !== pe || e[9] !== ye || e[10] !== we || e[11] !== ue ? (Ce = i(St => tp(pe, {
    ...St,
    scmProviderFilter: ue,
    scmProviderSections: we,
    disableMultiRepoSelectionConstraints: !0,
    allowedRepoIdentityKeys: ye
  }), "t14"), e[8] = pe, e[9] = ye, e[10] = we, e[11] = ue, e[12] = Ce) : Ce = e[12];
  const Ae = Ce;
  if (J === null && te === "loaded") {
    let St;
    return e[13] === Symbol.for("react.memo_cache_sentinel") ? (St = tp(I8, {
      icon: tp(N8, {
        triggerType: null
      }),
      label: "Upgrade your app to view this trigger in the UI",
      dimmed: !0,
      hasError: !0
    }), e[13] = St) : St = e[13], St;
  }
  let Se;
  e[14] !== k || e[15] !== a ? (Se = i(St => k?.({
    ...a,
    trigger: St
  }), "t15"), e[14] = k, e[15] = a, e[16] = Se) : Se = e[16];
  const je = Se,
    He = cj(a.trigger),
    Ue = J === "slack" || J === "slack_reaction_added",
    et = J === "git_pr" && k8(a.trigger).prAction === "commented",
    ut = J === "git_issue_comment" || J === "git_pr_review_comment" || J === "git_pr_review" || J === "git_review_thread" || J === "git_workflow_run",
    nt = (J === "slack" || J === "slack_channel_created" || J === "slack_reaction_added") && !ie,
    Ve = (J === "microsoft_teams" || J === "microsoft_teams_channel_created") && !W,
    Ie = He === "git" && !oe,
    De = He === "linear" && !le,
    Ze = He === "pagerduty" && !Q,
    Ge = He === "sentry" && !ce,
    at = nt || Ve || Ie || De || Ze || Ge,
    Me = !at && (Ue || et || ut) ? "" : lJr(a.trigger, J);
  let We;
  e[17] !== Z || e[18] !== _ ? (We = i(St => {
    St.stopPropagation(), Z && _?.();
  }, "t16"), e[17] = Z, e[18] = _, e[19] = We) : We = e[19];
  const re = We;
  let Je;
  e[20] !== Ae || e[21] !== L || e[22] !== u || e[23] !== R.BranchDropdown || e[24] !== R.GitPrOrgPicker || e[25] !== R.MicrosoftTeamsChannelPicker || e[26] !== R.SlackConversationPicker || e[27] !== R.onEngageGithubUserSuggestions || e[28] !== R.pagerDutyServices || e[29] !== R.pagerDutyServicesLoading || e[30] !== R.sentryProjects || e[31] !== R.sentryProjectsError || e[32] !== R.sentryProjectsLoading || e[33] !== je || e[34] !== B || e[35] !== K || e[36] !== C || e[37] !== F || e[38] !== V || e[39] !== E || e[40] !== X || e[41] !== P || e[42] !== H || e[43] !== a.trigger || e[44] !== A || e[45] !== J ? (Je = i(() => {
    if (V) return null;
    if (J === "cron") {
      const qt = I1e(a.trigger);
      return tp(nOe, {
        expression: qt.expression,
        onExpressionChange: fn => je(qYt(qt, fn))
      });
    }
    if (J === "git_pr") {
      const qt = k8(a.trigger);
      return tp(wJt, {
        trigger: a.trigger,
        data: qt,
        currentUserGithubUsername: u,
        githubUserSuggestions: B,
        isLoadingGithubUsers: F,
        onEngageGithubUserSuggestions: R.onEngageGithubUserSuggestions,
        onUpdate: je,
        includeTeamOwnedRepos: C,
        isTeamAdmin: E,
        teamScopeOnly: A,
        hasError: K,
        RepositoryDropdown: Ae,
        GitPrOrgPicker: R.GitPrOrgPicker
      });
    }
    if (J === "git_push") {
      const qt = k8(a.trigger);
      return tp(vJt, {
        trigger: a.trigger,
        data: qt,
        allRepos: L,
        currentUserGithubUsername: u,
        githubUserSuggestions: B,
        isLoadingGithubUsers: F,
        onEngageGithubUserSuggestions: R.onEngageGithubUserSuggestions,
        onUpdate: je,
        includeTeamOwnedRepos: C,
        isTeamAdmin: E,
        teamScopeOnly: A,
        hasError: K,
        RepositoryDropdown: Ae,
        BranchDropdown: R.BranchDropdown
      });
    }
    if (J === "git_label") {
      const qt = N1e(a.trigger);
      return tp(yJt, {
        data: qt,
        onUpdate: je,
        includeTeamOwnedRepos: C,
        isTeamAdmin: E,
        teamScopeOnly: A,
        hasError: K,
        issuesEnabled: X,
        RepositoryDropdown: Ae
      });
    }
    if (J === "git_ci_completed") {
      const qt = qq(a.trigger);
      return tp(bJt, {
        trigger: a.trigger,
        data: qt,
        allRepos: L,
        currentUserGithubUsername: u,
        githubUserSuggestions: B,
        isLoadingGithubUsers: F,
        onEngageGithubUserSuggestions: R.onEngageGithubUserSuggestions,
        onUpdate: je,
        includeTeamOwnedRepos: C,
        isTeamAdmin: E,
        teamScopeOnly: A,
        hasError: K,
        RepositoryDropdown: Ae,
        BranchDropdown: R.BranchDropdown
      });
    }
    if (J === "git_issue_comment") {
      const qt = DFe(a.trigger);
      return tp(tJr, {
        data: qt,
        currentUserGithubUsername: u,
        githubUserSuggestions: B,
        isLoadingGithubUsers: F,
        onEngageGithubUserSuggestions: R.onEngageGithubUserSuggestions,
        onUpdate: je,
        includeTeamOwnedRepos: C,
        isTeamAdmin: E,
        teamScopeOnly: A,
        hasError: K,
        RepositoryDropdown: Ae
      });
    }
    if (J === "git_pr_review_comment") {
      const qt = FFe(a.trigger);
      return tp(_Jt, {
        trigger: a.trigger,
        data: qt,
        currentUserGithubUsername: u,
        githubUserSuggestions: B,
        isLoadingGithubUsers: F,
        onEngageGithubUserSuggestions: R.onEngageGithubUserSuggestions,
        onUpdate: je,
        includeTeamOwnedRepos: C,
        isTeamAdmin: E,
        teamScopeOnly: A,
        hasError: K,
        RepositoryDropdown: Ae
      });
    }
    if (J === "git_pr_review") {
      const qt = R1e(a.trigger);
      return tp(rJr, {
        trigger: a.trigger,
        data: qt,
        currentUserGithubUsername: u,
        githubUserSuggestions: B,
        isLoadingGithubUsers: F,
        onEngageGithubUserSuggestions: R.onEngageGithubUserSuggestions,
        onUpdate: je,
        includeTeamOwnedRepos: C,
        isTeamAdmin: E,
        teamScopeOnly: A,
        hasError: K,
        RepositoryDropdown: Ae
      });
    }
    if (J === "git_review_thread") {
      const qt = M1e(a.trigger);
      return tp(aJr, {
        trigger: a.trigger,
        data: qt,
        currentUserGithubUsername: u,
        githubUserSuggestions: B,
        isLoadingGithubUsers: F,
        onEngageGithubUserSuggestions: R.onEngageGithubUserSuggestions,
        onUpdate: je,
        includeTeamOwnedRepos: C,
        isTeamAdmin: E,
        teamScopeOnly: A,
        hasError: K,
        RepositoryDropdown: Ae
      });
    }
    if (J === "git_workflow_run") {
      const qt = OFe(a.trigger);
      return tp(oJr, {
        trigger: a.trigger,
        data: qt,
        currentUserGithubUsername: u,
        githubUserSuggestions: B,
        isLoadingGithubUsers: F,
        onEngageGithubUserSuggestions: R.onEngageGithubUserSuggestions,
        onUpdate: je,
        includeTeamOwnedRepos: C,
        isTeamAdmin: E,
        teamScopeOnly: A,
        hasError: K,
        RepositoryDropdown: Ae
      });
    }
    if (J === "slack") {
      const qt = P1e(a.trigger);
      return tp(QQt, {
        data: qt,
        slackConversations: H,
        onUpdate: je,
        hasError: K,
        SlackConversationPicker: R.SlackConversationPicker
      });
    }
    if (J === "slack_channel_created") {
      const qt = FYt(a.trigger);
      return tp(KQt, {
        data: qt,
        onUpdate: je
      });
    }
    if (J === "slack_reaction_added") {
      const qt = zFe(a.trigger);
      return tp(een, {
        data: qt,
        slackConversations: H,
        onUpdate: je,
        hasError: K,
        SlackConversationPicker: R.SlackConversationPicker
      });
    }
    if (J === "microsoft_teams") {
      const qt = fWr(a.trigger);
      return tp(BQt, {
        data: qt,
        onUpdate: je,
        hasError: K,
        MicrosoftTeamsChannelPicker: R.MicrosoftTeamsChannelPicker
      });
    }
    if (J === "microsoft_teams_channel_created") {
      const qt = hWr(a.trigger);
      return tp(zQt, {
        data: qt,
        onUpdate: je,
        hasError: K,
        MicrosoftTeamsChannelPicker: R.MicrosoftTeamsChannelPicker
      });
    }
    if (J === "linear") {
      const qt = BFe(a.trigger);
      return tp(OQt, {
        trigger: a.trigger,
        data: qt,
        linearTeams: P,
        onUpdate: je
      });
    }
    if (J === "pagerduty") {
      const qt = j1e(a.trigger);
      return tp(qQt, {
        trigger: a.trigger,
        data: qt,
        onUpdate: je,
        services: R.pagerDutyServices,
        isLoading: R.pagerDutyServicesLoading
      });
    }
    if (J === "sentry") {
      const qt = qFe(a.trigger);
      return tp(ZQt, {
        trigger: a.trigger,
        data: qt,
        onUpdate: je,
        projects: R.sentryProjects,
        isLoading: R.sentryProjectsLoading,
        isError: R.sentryProjectsError
      });
    }
    return null;
  }, "renderInlineConfig")(), e[20] = Ae, e[21] = L, e[22] = u, e[23] = R.BranchDropdown, e[24] = R.GitPrOrgPicker, e[25] = R.MicrosoftTeamsChannelPicker, e[26] = R.SlackConversationPicker, e[27] = R.onEngageGithubUserSuggestions, e[28] = R.pagerDutyServices, e[29] = R.pagerDutyServicesLoading, e[30] = R.sentryProjects, e[31] = R.sentryProjectsError, e[32] = R.sentryProjectsLoading, e[33] = je, e[34] = B, e[35] = K, e[36] = C, e[37] = F, e[38] = V, e[39] = E, e[40] = X, e[41] = P, e[42] = H, e[43] = a.trigger, e[44] = A, e[45] = J, e[46] = Je) : Je = e[46];
  const rt = Je,
    lt = nt ? "slack" : Ve ? "microsoftTeams" : Ie ? "github" : De ? "linear" : Ze ? "pagerduty" : Ge ? "sentry" : null;
  let Fe;
  e[47] !== lt ? (Fe = lt !== null ? tp(Iee, {
    kind: lt
  }) : null, e[47] = lt, e[48] = Fe) : Fe = e[48];
  const ze = Fe;
  let Re;
  e[49] !== Z || e[50] !== re || e[51] !== V ? (Re = Z && !V ? tp(m0e, {
    icon: "trash",
    size: "md",
    iconSize: "base",
    onClick: re,
    "aria-label": "Remove trigger"
  }) : null, e[49] = Z, e[50] = re, e[51] = V, e[52] = Re) : Re = e[52];
  const vt = Re,
    Rt = I8,
    ht = dJr(a.scmProviderHint, de) ?? tp(N8, {
      triggerType: uJr(He)
    });
  let wt;
  e[53] !== at ? (wt = at ? tp("span", {
    className: "ui-15b1poz ui-11wthnw ui-1ja60sm",
    children: "Requires connection"
  }) : void 0, e[53] = at, e[54] = wt) : wt = e[54];
  let dn;
  e[55] !== ze || e[56] !== vt ? (dn = y_i("div", {
    className: "ui-78zum5 ui-6s0dn4 ui-pkkfsy",
    children: [vt, ze]
  }), e[55] = ze, e[56] = vt, e[57] = dn) : dn = e[57];
  const Vt = !at && rt;
  let bn;
  return e[58] !== Rt || e[59] !== K || e[60] !== ht || e[61] !== wt || e[62] !== dn || e[63] !== Vt || e[64] !== Me ? (bn = tp(Rt, {
    icon: ht,
    label: Me,
    labelSuffix: wt,
    dimmed: !1,
    hasError: K,
    trailing: dn,
    children: Vt
  }), e[58] = Rt, e[59] = K, e[60] = ht, e[61] = wt, e[62] = dn, e[63] = Vt, e[64] = Me, e[65] = bn) : bn = e[65], bn;
}
i(itn, "SingleTriggerCard");
var eji = {
    base: {
      kWkggS: "ui-f1vpex",
      kaIpWk: "ui-1pkpdue",
      kGVxlE: "ui-cxb6k5",
      $$css: !0
    }
  },
  tji = {
    base: {
      k1xSpc: "ui-78zum5",
      kXwgrk: "ui-dt5ytf",
      kGO01o: "ui-786qf0",
      "--ui-automations-trigger-card-body-child-padding": "ui-x5ad05",
      "--ui-automations-trigger-row-padding": "ui-180qj3t",
      $$css: !0
    }
  },
  nji = {
    base: {
      kVAEAm: "ui-1n2onr6",
      kLKAdn: "ui-exx8yu",
      kpe85a: "ui-1o9550c",
      kGO01o: "ui-18d9i69",
      kE3dHu: "ui-691f4u",
      "--ui-automations-trigger-row-padding": "ui-1xl8qqm",
      $$css: !0
    }
  },
  rji = {
    base: {
      kLKAdn: "ui-r74rxu",
      $$css: !0
    }
  },
  iji = {
    base: {
      kfzvcC: "ui-47corl",
      kVAEAm: "ui-10l6tqk",
      k87sOh: "ui-n2s60a",
      krVfgx: "ui-1xuetzz",
      kbCHJM: "ui-m4lte6",
      kzqmXN: "ui-w4jnvo",
      k1xSpc: "ui-78zum5",
      kjj79g: "ui-l56j7k",
      $$css: !0
    }
  };