function U3_(t) {
  const e = LuT(110),
    {
      branchName: n,
      diffModel: i,
      fileViewState: r,
      repoUrl: s,
      repoPath: o,
      fallbackRepoPath: a,
      pullRequestState: l,
      directPrFilesLoadState: c,
      onRetryDirectPrFiles: u,
      diffFindRequestId: d,
      disableBranchFallback: h,
      isActiveVisible: p,
      primaryModifierHoverClassTarget: f,
      onFindRequested: g,
      displayedDiffs: _,
      hiddenFileCount: b,
      onResetFileFilters: y
    } = t,
    S = p === void 0 ? !0 : p;
  let k;
  e[0] !== u ? (k = () => {
    u?.({
      skipCachedValue: !0
    });
  }, e[0] = u, e[1] = k) : k = e[1];
  const w = k,
    {
      workspace: T,
      inputComposer: I,
      resolvedAgentReference: A
    } = _f(),
    P = GIc(n, s);
  let M;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (M = {
    rootMargin: m8s
  }, e[2] = M) : M = e[2];
  const {
    intersectionObserver: N,
    setRootRef: O
  } = Uvi(M);
  let U;
  e[3] !== O ? (U = pt => {
    O(pt?.viewportElement ?? null);
  }, e[3] = O, e[4] = U) : U = e[4];
  const j = U,
    $ = Qe(Sb),
    H = Qe(el),
    W = ji(T, NE),
    z = ji(T, J_);
  let K;
  e[5] !== $ || e[6] !== H ? (K = async pt => (await $.writeText(pt.path), H.notify({
    severity: ii.Info,
    message: "Copied path to clipboard",
    id: lm.copyDiffPath
  }), !0), e[5] = $, e[6] = H, e[7] = K) : K = e[7];
  const G = K;
  let Y;
  e[8] !== f ? (Y = f ? {
    onPointerEnter: f.onPointerEnter,
    onPointerLeave: f.onPointerLeave,
    onPointerMove: f.onPointerMove,
    ref: f.ref
  } : void 0, e[8] = f, e[9] = Y) : Y = e[9];
  const Q = Y,
    X = (l ?? (h ? void 0 : P))?.value,
    ee = G$(A.header);
  let te;
  e[10] !== z ? (te = pt => {
    const mt = z.onDidChangeWorkspaceFolders(pt);
    return () => mt.dispose();
  }, e[10] = z, e[11] = te) : te = e[11];
  const ie = te;
  let re;
  e[12] !== z ? (re = () => z.getWorkspace().folders, e[12] = z, e[13] = re) : re = e[13];
  const se = re,
    oe = FuT(ie, se, se);
  let le;
  e[14] !== X?.prUrl || e[15] !== X?.repoUrl || e[16] !== s ? (le = X?.repoUrl ?? s ?? rTt(X?.prUrl), e[14] = X?.prUrl, e[15] = X?.repoUrl, e[16] = s, e[17] = le) : le = e[17];
  const ce = le;
  let ae;
  e[18] !== n || e[19] !== X?.branchName ? (ae = X?.branchName?.trim() || n.trim(), e[18] = n, e[19] = X?.branchName, e[20] = ae) : ae = e[20];
  const de = ae,
    ue = de || void 0;
  let pe;
  e[21] !== a || e[22] !== ce || e[23] !== o || e[24] !== ue || e[25] !== ee.repos || e[26] !== oe ? (pe = CuT({
    folders: oe,
    trackedGitRepos: ee.repos,
    repoPath: o,
    fallbackRepoPath: a,
    repoUrl: ce,
    prBranchName: ue
  }), e[21] = a, e[22] = ce, e[23] = o, e[24] = ue, e[25] = ee.repos, e[26] = oe, e[27] = pe) : pe = e[27];
  const me = pe;
  let fe;
  e[28] !== X?.baseSha || e[29] !== X?.headSha ? (fe = () => tIc({
    baseSha: X?.baseSha,
    headSha: X?.headSha
  }), e[28] = X?.baseSha, e[29] = X?.headSha, e[30] = fe) : fe = e[30], X?.baseSha, X?.headSha;
  let be;
  e[31] !== fe ? (be = fe(), e[31] = fe, e[32] = be) : be = e[32];
  const ge = be;
  X?.diffs;
  let _e;
  e[33] !== X?.diffs ? (_e = X?.diffs ?? [], e[33] = X?.diffs, e[34] = _e) : _e = e[34];
  const Ee = _e,
    ye = _ ?? Ee,
    Te = Ee.length;
  let Ce;
  e[35] !== Ee ? (Ce = Ee.flatMap(UuT), e[35] = Ee, e[36] = Ce) : Ce = e[36];
  const De = Ce,
    Re = X?.prUrl;
  let Me;
  e[37] !== S || e[38] !== X?.prUrl ? (Me = S && !!X?.prUrl?.trim(), e[37] = S, e[38] = X?.prUrl, e[39] = Me) : Me = e[39];
  let Fe;
  e[40] !== De || e[41] !== Re || e[42] !== Me ? (Fe = {
    prUrl: Re,
    paths: De,
    enabled: Me
  }, e[40] = De, e[41] = Re, e[42] = Me, e[43] = Fe) : Fe = e[43];
  const we = sD_(Fe),
    $e = OuT(null);
  let Le;
  e[44] !== ye ? (Le = ye.map(BuT), e[44] = ye, e[45] = Le) : Le = e[45];
  const qe = Le;
  let Ue;
  e[46] !== qe || e[47] !== i ? (Ue = pt => {
    for (const mt of qe) i.setCardOpen({
      filePath: mt,
      open: pt
    });
  }, e[46] = qe, e[47] = i, e[48] = Ue) : Ue = e[48];
  const Pe = Ue;
  let Oe;
  e[49] === Symbol.for("react.memo_cache_sentinel") ? (Oe = (pt, mt) => {
    const bt = $e.current;
    bt && bt.diffKey !== pt && bt.clearSelection(), $e.current = {
      diffKey: pt,
      clearSelection: mt
    };
  }, e[49] = Oe) : Oe = e[49];
  const Je = Oe;
  let it;
  e[50] === Symbol.for("react.memo_cache_sentinel") ? (it = pt => {
    $e.current?.diffKey === pt && ($e.current = null);
  }, e[50] = it) : it = e[50];
  const rt = it;
  let Ke;
  e[51] !== W || e[52] !== de || e[53] !== me || e[54] !== X?.headSha || e[55] !== X?.prUrl || e[56] !== z ? (Ke = (pt, mt, bt) => {
    const It = pt.fullPath || pt.path,
      Et = Math.min(mt.patch.range.start, mt.patch.range.end),
      Tt = Math.max(mt.patch.range.start, mt.patch.range.end),
      Gt = me ?? z.getWorkspace().folders[0]?.uri,
      jt = Gt ? st.joinPath(Gt, It) : void 0,
      Ft = cD_(mt.patch.unifiedPatchText, It);
    return uYg({
      cursorIgnoreService: W,
      fileUri: jt,
      filePath: It,
      labelName: Yu(It),
      startLine: Et,
      endLine: Tt,
      diffText: Ft,
      payload: {
        case: "gitPRDiffSelection",
        prUrl: X?.prUrl ?? "",
        filePath: It,
        startLine: Et,
        endLine: Tt,
        diffContent: Ft
      },
      source: {
        prUrl: X?.prUrl,
        branchName: de,
        commitSha: X?.headSha
      },
      clearSelection: bt
    });
  }, e[51] = W, e[52] = de, e[53] = me, e[54] = X?.headSha, e[55] = X?.prUrl, e[56] = z, e[57] = Ke) : Ke = e[57], X?.headSha, X?.prUrl;
  const nt = Ke;
  let ze;
  e[58] !== nt || e[59] !== W || e[60] !== I.composerEventService || e[61] !== I.composerHandle ? (ze = (pt, mt, bt) => {
    const It = nt(pt, mt, bt);
    CBe({
      composerEventService: I.composerEventService,
      cursorIgnoreService: W,
      composerHandle: I.composerHandle
    }, It, {
      focusOptions: {
        focusMode: "instant"
      }
    });
  }, e[58] = nt, e[59] = W, e[60] = I.composerEventService, e[61] = I.composerHandle, e[62] = ze) : ze = e[62];
  const ct = ze;
  let ht;
  e[63] !== nt || e[64] !== ge.baseSha || e[65] !== ge.headSha || e[66] !== G || e[67] !== r || e[68] !== ct || e[69] !== Pe || e[70] !== N || e[71] !== we || e[72] !== me || e[73] !== X?.prUrl ? (ht = (pt, mt, bt) => {
    const It = S3e(pt),
      Et = dD_(pt.fullPath || pt.path),
      Tt = Et !== void 0 ? we.get(Et) : void 0;
    return yXe(SIc, {
      baseSha: ge.baseSha,
      codeowners: Tt,
      diff: pt,
      diffKey: It,
      diffListModel: mt,
      diffSearch: bt,
      headSha: ge.headSha,
      intersectionObserver: N,
      onAddSelectionToChat: ct,
      onCollectSelectionMentions: nt,
      onCopyPath: G,
      onSelectionActivated: Je,
      onSelectionCleared: rt,
      onToggleAllFilesOpen: Pe,
      onToggleViewed: r?.onToggleViewed,
      prUrl: X?.prUrl,
      repoRootUri: me,
      viewStatus: r?.getStatus(It)
    }, It);
  }, e[63] = nt, e[64] = ge.baseSha, e[65] = ge.headSha, e[66] = G, e[67] = r, e[68] = ct, e[69] = Pe, e[70] = N, e[71] = we, e[72] = me, e[73] = X?.prUrl, e[74] = ht) : ht = e[74], X?.prUrl;
  const xe = ht;
  let lt;
  e[75] !== Q ? (lt = pt => yXe("div", {
    ...Q,
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-5yr21d glass-6ikm8r glass-10wlt62",
    children: pt
  }), e[75] = Q, e[76] = lt) : lt = e[76];
  const He = lt;
  if (!l) {
    let pt;
    e[77] === Symbol.for("react.memo_cache_sentinel") ? (pt = yXe("div", {
      className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-1db3i3o glass-1jowytg glass-9f619",
      children: yXe(e6, {
        label: "Loading PR"
      })
    }), e[77] = pt) : pt = e[77];
    let mt;
    return e[78] !== He ? (mt = He(pt), e[78] = He, e[79] = mt) : mt = e[79], mt;
  }
  const Ne = c?.status === "error" || c?.status === "retrying" ? c : void 0,
    tt = X?.prUrl;
  if (Ne && tt && (X?.diffs.length ?? 0) === 0) {
    let pt;
    e[80] !== tt || e[81] !== Ne || e[82] !== w ? (pt = yXe(luT, {
      prUrl: tt,
      loadState: Ne,
      onRetry: w
    }), e[80] = tt, e[81] = Ne, e[82] = w, e[83] = pt) : pt = e[83];
    let mt;
    return e[84] !== He || e[85] !== pt ? (mt = He(pt), e[84] = He, e[85] = pt, e[86] = mt) : mt = e[86], mt;
  }
  if (!X || Te === 0) {
    let pt;
    e[87] === Symbol.for("react.memo_cache_sentinel") ? (pt = yXe(yp, {
      body: "No changes"
    }), e[87] = pt) : pt = e[87];
    let mt;
    return e[88] !== He ? (mt = He(pt), e[88] = He, e[89] = mt) : mt = e[89], mt;
  }
  if (X.fileContentsOmitted === !0) {
    let pt;
    e[90] === Symbol.for("react.memo_cache_sentinel") ? (pt = yXe(yp, {
      body: aAs,
      title: oAs
    }), e[90] = pt) : pt = e[90];
    let mt;
    return e[91] !== He ? (mt = He(pt), e[91] = He, e[92] = mt) : mt = e[92], mt;
  }
  if (ye.length === 0) {
    const pt = b ?? Te;
    let mt;
    e[93] !== y || e[94] !== pt ? (mt = yXe(N8s, {
      hiddenCount: pt,
      onReset: y
    }), e[93] = y, e[94] = pt, e[95] = mt) : mt = e[95];
    let bt;
    return e[96] !== He || e[97] !== mt ? (bt = He(mt), e[96] = He, e[97] = mt, e[98] = bt) : bt = e[98], bt;
  }
  let ot;
  e[99] !== d || e[100] !== i || e[101] !== ye || e[102] !== S || e[103] !== g || e[104] !== xe || e[105] !== j ? (ot = yXe(NIc, {
    diffs: ye,
    findCommandBridgeEnabled: S,
    findRequestId: d,
    model: i,
    onFindRequested: g,
    onScrollAreaRef: j,
    renderDiffCard: xe,
    totalDiffCount: ye.length
  }), e[99] = d, e[100] = i, e[101] = ye, e[102] = S, e[103] = g, e[104] = xe, e[105] = j, e[106] = ot) : ot = e[106];
  let gt;
  return e[107] !== Q || e[108] !== ot ? (gt = yXe("div", {
    ...Q,
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-5yr21d glass-6ikm8r glass-10wlt62",
    children: ot
  }), e[107] = Q, e[108] = ot, e[109] = gt) : gt = e[109], gt;
}
function BuT(t) {
  return S3e(t);
}
function UuT(t) {
  return b8s(t);
}
var j3_ = L({
  "pr-diff-panel-content.react.js"() {
    "use strict";

    E(), Rt(), Gl(), Sn(), Sd(), Zie(), nS(), lFi(), x2(), GG(), rIc(), Yn(), S1(), Dht(), xc(), dy(), uD_(), Xg(), gce(), y8s(), t3_(), y3_(), _Xe(), cuT(), $Ic(), TuT(), qIc();
  }
});
import { c as juT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as $uT } from "./react-runtime/react/esm-index-production.js";
function $3_(t) {
  const e = juT(23),
    n = t === void 0 ? D8s : t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    key: Uh.PR_FILE_TREE_FILTERS,
    defaultValue: $$i,
    decode: duT
  }, e[0] = i) : i = e[0];
  const [r, s] = bN(i),
    [o, a] = $uT("");
  let l;
  e[1] !== o ? (l = huT(o), e[1] = o, e[2] = l) : l = e[2];
  const c = l;
  let u;
  e[3] !== s ? (u = (S, k) => {
    s(w => ({
      ...w,
      [S]: k
    }));
  }, e[3] = s, e[4] = u) : u = e[4];
  const d = u;
  let h;
  e[5] !== s || e[6] !== n ? (h = () => {
    s(S => {
      const k = {
        ...S
      };
      for (const w of n) k[w] = $$i[w];
      return k;
    }), a("");
  }, e[5] = s, e[6] = n, e[7] = h) : h = e[7];
  const p = h;
  let f;
  e[8] !== r || e[9] !== n ? (f = muT(r, n), e[8] = r, e[9] = n, e[10] = f) : f = e[10];
  const g = f;
  let _;
  e[11] !== g || e[12] !== r || e[13] !== d || e[14] !== p || e[15] !== o || e[16] !== n ? (_ = S => {
    const {
      hiddenCount: k,
      visibleCount: w
    } = S;
    return {
      searchQuery: o,
      onSearchQueryChange: a,
      flags: r,
      onFlagChange: d,
      areDisplayFiltersActive: g,
      hiddenCount: k,
      visibleCount: w,
      onReset: p,
      visibleFlags: n
    };
  }, e[11] = g, e[12] = r, e[13] = d, e[14] = p, e[15] = o, e[16] = n, e[17] = _) : _ = e[17];
  const b = _;
  let y;
  return e[18] !== c || e[19] !== r || e[20] !== p || e[21] !== b ? (y = {
    flags: r,
    filterTokens: c,
    resetFilters: p,
    toChrome: b
  }, e[18] = c, e[19] = r, e[20] = p, e[21] = b, e[22] = y) : y = e[22], y;
}
var H3_ = L({
  "use-file-tree-filter-state.react.js"() {
    "use strict";

    E(), F_(), HF(), kBn();
  }
});
import { c as HuT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function W3_(t) {
  const e = HuT(31),
    {
      diffs: n,
      prUrl: i,
      getViewStatus: r,
      enabled: s
    } = t,
    o = Qe(Ql),
    a = Qe(ts),
    {
      flags: l,
      filterTokens: c,
      resetFilters: u,
      toChrome: d
    } = $3_();
  let h;
  e[0] !== n ? (h = n.flatMap(WuT), e[0] = n, e[1] = h) : h = e[1];
  const p = h;
  let f;
  e[2] !== p || e[3] !== s || e[4] !== i ? (f = {
    prUrl: i,
    paths: p,
    enabled: s
  }, e[2] = p, e[3] = s, e[4] = i, e[5] = f) : f = e[5];
  const g = oD_(f);
  let _;
  e[6] !== o ? (_ = async N => {
    const {
      signal: O
    } = N;
    return (await (await o.dashboardClient()).getGithubInstallations(new zqt({
      includeTeamOwnedRepos: !1
    }), {
      signal: O
    })).githubUsernames;
  }, e[6] = o, e[7] = _) : _ = e[7];
  let b;
  e[8] !== a || e[9] !== s ? (b = s && a.isAuthenticated(), e[8] = a, e[9] = s, e[10] = b) : b = e[10];
  let y;
  e[11] !== _ || e[12] !== b ? (y = {
    queryKey: q3_,
    queryFn: _,
    enabled: b,
    staleTime: 6e4
  }, e[11] = _, e[12] = b, e[13] = y) : y = e[13];
  const k = em(y, G1).data ?? G3_;
  let w;
  e[14] !== g.isSuccess || e[15] !== g.ownersByPath || e[16] !== n || e[17] !== c || e[18] !== l || e[19] !== r || e[20] !== k ? (w = SuT({
    diffs: n,
    filterTokens: c,
    flags: l,
    getViewStatus: r,
    viewerLogins: k,
    ownersByPath: g.ownersByPath,
    codeownersReady: g.isSuccess
  }), e[14] = g.isSuccess, e[15] = g.ownersByPath, e[16] = n, e[17] = c, e[18] = l, e[19] = r, e[20] = k, e[21] = w) : w = e[21];
  const {
    visibleDiffs: T,
    hiddenCount: I
  } = w;
  let A;
  e[22] !== I || e[23] !== d || e[24] !== T.length ? (A = d({
    hiddenCount: I,
    visibleCount: T.length
  }), e[22] = I, e[23] = d, e[24] = T.length, e[25] = A) : A = e[25];
  const P = A;
  let M;
  return e[26] !== P || e[27] !== I || e[28] !== u || e[29] !== T ? (M = {
    visibleDiffs: T,
    hiddenCount: I,
    chrome: P,
    resetFilters: u
  }, e[26] = P, e[27] = I, e[28] = u, e[29] = T, e[30] = M) : M = e[30], M;
}
function WuT(t) {
  return b8s(t);
}
var G3_,
  q3_,
  z3_ = L({
    "use-pr-file-tree-filters.react.js"() {
      "use strict";

      E(), xh(), Mu(), jc(), Rs(), rIc(), Yn(), Ame(), y8s(), kBn(), H3_(), G3_ = [], q3_ = ["glass-pr-review-github-usernames"];
    }
  });
import { c as GuT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as k3e, jsxs as L8s } from "./react-runtime/react/esm-jsx-runtime-production.js";
function quT(t) {
  const e = GuT(29),
    {
      baseBranchName: n,
      defaultBaseBranch: i,
      baseBranchOptions: r,
      isInert: s,
      onRequestOptions: o,
      onSelectBaseBranch: a
    } = t;
  let l;
  e[0] !== o ? (l = T => {
    T && o?.();
  }, e[0] = o, e[1] = l) : l = e[1];
  const c = l;
  let u;
  e[2] !== n ? (u = n?.trim() || "default branch", e[2] = n, e[3] = u) : u = e[3];
  const d = u;
  let h;
  e[4] !== i ? (h = i?.trim() || void 0, e[4] = i, e[5] = h) : h = e[5];
  const p = h;
  if (s) {
    let T;
    e[6] === Symbol.for("react.memo_cache_sentinel") ? (T = k3e($t, {
      "aria-hidden": !0,
      color: "tertiary",
      name: "git-compare",
      size: 12
    }), e[6] = T) : T = e[6];
    let I;
    return e[7] !== d ? (I = L8s("span", {
      "data-component": "scm-base-branch-picker",
      className: "glass-3nfvp2 glass-6s0dn4 glass-euugli glass-b3r6kr glass-11twubx glass-t970qd glass-mpze1h",
      children: [T, k3e(Jt, {
        color: "secondary",
        size: "sm",
        truncate: !0,
        children: d
      })]
    }), e[7] = d, e[8] = I) : I = e[8], I;
  }
  const f = `Base branch: ${d}`;
  let g;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (g = k3e($t, {
    "aria-hidden": !0,
    color: "tertiary",
    name: "git-compare",
    size: 12
  }), e[9] = g) : g = e[9];
  let _;
  e[10] !== d ? (_ = k3e("span", {
    className: "glass-b3r6kr glass-lyipyv glass-uxw1ft glass-euugli",
    children: d
  }), e[10] = d, e[11] = _) : _ = e[11];
  let b;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (b = k3e($t, {
    "aria-hidden": !0,
    color: "tertiary",
    name: "chevron-down",
    size: 10
  }), e[12] = b) : b = e[12];
  let y;
  e[13] !== f || e[14] !== _ ? (y = k3e(mn.Trigger, {
    children: L8s(Fn, {
      align: "left",
      "aria-label": f,
      variant: "text",
      className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-euugli glass-b3r6kr",
      children: [g, _, b]
    })
  }), e[13] = f, e[14] = _, e[15] = y) : y = e[15];
  let S;
  if (e[16] !== r || e[17] !== p) {
    let T;
    e[19] !== p ? (T = I => {
      const A = I === p;
      return k3e(mn.RadioItem, {
        tooltip: I,
        value: I,
        children: L8s("span", {
          className: "glass-3nfvp2 glass-1pha0wt glass-ehausa glass-euugli",
          children: [k3e("span", {
            className: "glass-b3r6kr glass-lyipyv glass-uxw1ft glass-euugli",
            children: I
          }), A ? k3e(Jt, {
            color: "tertiary",
            size: "xs",
            children: "default"
          }) : null]
        })
      }, I);
    }, e[19] = p, e[20] = T) : T = e[20], S = r.map(T), e[16] = r, e[17] = p, e[18] = S;
  } else S = e[18];
  let k;
  e[21] !== n || e[22] !== a || e[23] !== S ? (k = k3e(mn.Content, {
    "aria-label": "Base branch",
    maxHeight: V3_,
    minWidth: K3_,
    children: k3e(mn.RadioGroup, {
      "aria-label": "Base branch",
      onValueChange: a,
      value: n,
      children: S
    })
  }), e[21] = n, e[22] = a, e[23] = S, e[24] = k) : k = e[24];
  let w;
  return e[25] !== c || e[26] !== k || e[27] !== y ? (w = k3e("span", {
    "data-component": "scm-base-branch-picker",
    className: "glass-3nfvp2 glass-6s0dn4 glass-euugli glass-b3r6kr",
    children: L8s(mn, {
      onOpenChange: c,
      children: [y, k]
    })
  }), e[25] = c, e[26] = k, e[27] = y, e[28] = w) : w = e[28], w;
}
var V3_,
  K3_,
  zuT = L({
    "scm-base-branch-picker.react.js"() {
      "use strict";

      E(), Rt(), V3_ = 350, K3_ = 240;
    }
  });
import { c as Y3_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as qMt, jsxs as VuT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function X3_(t) {
  const e = Y3_(6),
    {
      label: n,
      ariaAction: i
    } = t,
    r = `${n}, ${i}`;
  let s;
  e[0] !== n ? (s = qMt("span", {
    className: "glass-78zum5 glass-euugli glass-s83m0k",
    children: qMt(zwt, {
      text: n,
      shrinkToContent: !0
    })
  }), e[0] = n, e[1] = s) : s = e[1];
  let o;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (o = qMt("span", {
    className: "glass-2lah0s glass-197sbye",
    children: qMt($t, {
      name: "chevron-down",
      size: "xs"
    })
  }), e[2] = o) : o = e[2];
  let a;
  return e[3] !== r || e[4] !== s ? (a = qMt(mn.Trigger, {
    children: VuT("button", {
      type: "button",
      "aria-label": r,
      className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-ezivpi glass-euugli glass-193iq5w glass-t970qd glass-njsko4 glass-jbqb8w glass-ng3xce glass-1ypdohk glass-1a2a7pz glass-1t137rt glass-hlp2gg glass-i5y0ii glass-1gnnqk1 glass-r9r2s9 glass-1xk3k8f glass-1acoasx glass-11wthnw glass-4b2ntj glass-7gh5u8 glass-dqha80 glass-t3l3uh glass-7pq1vu",
      children: [s, o]
    })
  }), e[3] = r, e[4] = s, e[5] = a) : a = e[5], a;
}
function Q3_(t) {
  const e = Y3_(2),
    {
      label: n
    } = t;
  let i;
  return e[0] !== n ? (i = qMt("span", {
    className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-ezivpi glass-euugli glass-193iq5w glass-1acoasx glass-11wthnw glass-1wd3ewq glass-t0e3qv",
    children: qMt("span", {
      className: "glass-78zum5 glass-euugli glass-s83m0k",
      children: qMt(zwt, {
        text: n,
        shrinkToContent: !0
      })
    })
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
var Z3_ = L({
  "picker-trigger.react.js"() {
    "use strict";

    E(), Rt();
  }
});
import { c as O8s } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as KuT } from "./react-runtime/react/esm-index-production.js";
import { jsx as w3e, Fragment as YuT, jsxs as J3_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function XuT(t, e) {
  const n = t.kind === "local" ? "Updated" : nN_[t.state],
    i = t.kind === "local" ? t.updatedAt : t.at,
    r = i ? `${n} ${ewn(i, tN_)}` : n;
  return e ? `Checked out \xB7 ${r}` : r;
}
function QuT(t) {
  return t.kind === "local" ? iN_ : rN_[t.state];
}
function zIc(t) {
  return t.id ?? t.name;
}
function ZuT(t) {
  for (const e of t) {
    const n = e.branches.find(i => i.isCurrent);
    if (n !== void 0) return n.name;
  }
  return t[0]?.branches[0]?.name ?? "";
}
function JuT(t) {
  const e = O8s(16),
    {
      entry: n
    } = t;
  let i;
  e[0] !== n.status ? (i = QuT(n.status), e[0] = n.status, e[1] = i) : i = e[1];
  const r = i,
    s = n.isCheckedOut === !0;
  let o;
  e[2] !== n.status || e[3] !== s ? (o = XuT(n.status, s), e[2] = n.status, e[3] = s, e[4] = o) : o = e[4];
  const a = n.isCheckedOut === !0 ? `${n.name}, checked out` : n.name;
  let l;
  e[5] !== r.color || e[6] !== r.name ? (l = w3e($t, {
    color: r.color,
    name: r.name
  }), e[5] = r.color, e[6] = r.name, e[7] = l) : l = e[7];
  let c;
  e[8] !== n ? (c = zIc(n), e[8] = n, e[9] = c) : c = e[9];
  let u;
  return e[10] !== n.name || e[11] !== o || e[12] !== a || e[13] !== l || e[14] !== c ? (u = w3e(mn.RadioItem, {
    closeOnSelect: !0,
    description: o,
    label: a,
    leading: l,
    value: c,
    children: n.name
  }), e[10] = n.name, e[11] = o, e[12] = a, e[13] = l, e[14] = c, e[15] = u) : u = e[15], u;
}
function edT(t) {
  const e = O8s(4),
    {
      moreCount: n,
      onSelect: i
    } = t,
    r = `${n} more`;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = w3e($t, {
    color: "quaternary",
    name: "dots-3-horizontal"
  }), e[0] = s) : s = e[0];
  let o;
  return e[1] !== r || e[2] !== i ? (o = w3e(mn.Item, {
    closeOnSelect: !1,
    label: r,
    leading: s,
    onSelect: i,
    priority: "tertiary",
    children: r
  }), e[1] = r, e[2] = i, e[3] = o) : o = e[3], o;
}
function tdT(t) {
  const e = O8s(28),
    {
      repo: n,
      isExpanded: i,
      onExpand: r,
      onSelectBranch: s,
      onShowMore: o
    } = t;
  let a, l, c, u;
  if (e[0] !== i || e[1] !== n.branches || e[2] !== n.moreCount) {
    l = [...n.branches.filter(sdT), ...n.branches.filter(rdT)];
    let w = 0;
    u = i ? l : l.filter(P => P.isCurrent === !0 || P.isCheckedOut === !0 ? !0 : (w = w + 1, w <= eN_));
    const T = l.length - u.length,
      I = n.moreCount ?? 0;
    a = T + I;
    const A = l.find(idT);
    c = A !== void 0 ? zIc(A) : void 0, e[0] = i, e[1] = n.branches, e[2] = n.moreCount, e[3] = a, e[4] = l, e[5] = c, e[6] = u;
  } else a = e[3], l = e[4], c = e[5], u = e[6];
  const d = c;
  let h;
  e[7] !== r || e[8] !== o || e[9] !== n.repoName ? (h = () => {
    r(), o?.(n.repoName);
  }, e[7] = r, e[8] = o, e[9] = n.repoName, e[10] = h) : h = e[10];
  const p = h;
  let f;
  e[11] !== s || e[12] !== l || e[13] !== n.repoName ? (f = w => {
    const T = l.find(I => zIc(I) === w);
    T !== void 0 && s?.({
      repoName: n.repoName,
      branchName: T.name,
      isCurrent: T.isCurrent === !0,
      isCheckedOut: T.isCheckedOut
    });
  }, e[11] = s, e[12] = l, e[13] = n.repoName, e[14] = f) : f = e[14];
  const g = f,
    _ = `${n.repoLabel ?? n.repoName} branches`;
  let b;
  e[15] !== u ? (b = u.map(ndT), e[15] = u, e[16] = b) : b = e[16];
  let y;
  e[17] !== d || e[18] !== g || e[19] !== _ || e[20] !== b ? (y = w3e(mn.RadioGroup, {
    "aria-label": _,
    onValueChange: g,
    value: d,
    children: b
  }), e[17] = d, e[18] = g, e[19] = _, e[20] = b, e[21] = y) : y = e[21];
  let S;
  e[22] !== p || e[23] !== a ? (S = a > 0 ? w3e(edT, {
    moreCount: a,
    onSelect: p
  }) : null, e[22] = p, e[23] = a, e[24] = S) : S = e[24];
  let k;
  return e[25] !== y || e[26] !== S ? (k = J3_(YuT, {
    children: [y, S]
  }), e[25] = y, e[26] = S, e[27] = k) : k = e[27], k;
}
function ndT(t) {
  return w3e(JuT, {
    entry: t
  }, t.id ?? t.name);
}
function idT(t) {
  return t.isCurrent === !0;
}
function rdT(t) {
  return t.isCheckedOut !== !0;
}
function sdT(t) {
  return t.isCheckedOut === !0;
}
function odT(t) {
  const e = O8s(25),
    {
      repos: n,
      mode: i,
      onSelectBranch: r,
      onShowMore: s,
      menuWidth: o,
      "aria-label": a
    } = t,
    l = i === void 0 ? "menu" : i,
    c = o === void 0 ? 300 : o,
    u = a === void 0 ? "Branches" : a,
    d = n.length > 1,
    [h, p] = KuT(adT);
  let f;
  e[0] !== n ? (f = ZuT(n), e[0] = n, e[1] = f) : f = e[1];
  const g = f;
  let _;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (_ = T => {
    p(I => {
      if (I.has(T)) return I;
      const A = new Set(I);
      return A.add(T), A;
    });
  }, e[2] = _) : _ = e[2];
  const b = _;
  if (l === "static") {
    let T;
    return e[3] !== g ? (T = w3e(Q3_, {
      label: g
    }), e[3] = g, e[4] = T) : T = e[4], T;
  }
  let y;
  e[5] !== g ? (y = w3e(X3_, {
    ariaAction: "switch branch",
    label: g
  }), e[5] = g, e[6] = y) : y = e[6];
  let S;
  if (e[7] !== h || e[8] !== d || e[9] !== r || e[10] !== s || e[11] !== n) {
    let T;
    e[13] !== h || e[14] !== d || e[15] !== r || e[16] !== s ? (T = I => w3e(mn.Section, {
      title: d ? I.repoLabel ?? I.repoName : void 0,
      children: w3e(tdT, {
        repo: I,
        isExpanded: h.has(I.repoName),
        onExpand: () => b(I.repoName),
        onSelectBranch: r,
        onShowMore: s
      })
    }, I.repoName), e[13] = h, e[14] = d, e[15] = r, e[16] = s, e[17] = T) : T = e[17], S = n.map(T), e[7] = h, e[8] = d, e[9] = r, e[10] = s, e[11] = n, e[12] = S;
  } else S = e[12];
  let k;
  e[18] !== u || e[19] !== c || e[20] !== S ? (k = w3e(mn.Content, {
    "aria-label": u,
    maxHeight: 420,
    width: c,
    children: S
  }), e[18] = u, e[19] = c, e[20] = S, e[21] = k) : k = e[21];
  let w;
  return e[22] !== y || e[23] !== k ? (w = J3_(mn, {
    children: [y, k]
  }), e[22] = y, e[23] = k, e[24] = w) : w = e[24], w;
}
function adT() {
  return new Set();
}
var eN_,
  tN_,
  nN_,
  iN_,
  rN_,
  ldT = L({
    "branch-picker-menu.react.js"() {
      "use strict";

      E(), Rt(), Z3_(), eN_ = 5, tN_ = {
        includeAgo: !0,
        includeSeconds: !0
      }, nN_ = {
        opened: "Opened",
        drafted: "Drafted",
        merged: "Merged",
        closed: "Closed"
      }, iN_ = {
        name: "git-commit",
        color: "secondary"
      }, rN_ = {
        opened: {
          name: "git-pull-request",
          color: "git-added"
        },
        drafted: {
          name: "git-pull-request-draft",
          color: "secondary"
        },
        merged: {
          name: "git-pull-request-done",
          color: "purple"
        },
        closed: {
          name: "git-pull-request-closed",
          color: "git-removed"
        }
      };
    }
  });
import { c as VIc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as sN_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as cdT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function udT(t) {
  if (!t) return;
  const e = new Date(t);
  return Number.isNaN(e.getTime()) ? void 0 : e;
}
function F8s(t) {
  if (t === void 0 || !Number.isFinite(t) || t <= 0) return;
  const e = new Date(t);
  return Number.isNaN(e.getTime()) ? void 0 : e;
}
function zMt(t) {
  const e = t?.trim() ?? "";
  return e === "HEAD" ? "" : e;
}
function ddT(t) {
  if (t.prUrl?.trim()) return t.isMerged ? "merged" : t.isClosed ? "closed" : t.isDraft ? "drafted" : "opened";
}
function hdT({
  entry: t,
  pullRequestStateValue: e,
  displayedBranchName: n,
  checkedOutBranchName: i
}) {
  const r = e,
    s = r?.type === "resolved" ? r.value : void 0;
  if (!s) return;
  const o = zMt(t.branchName) || zMt(s.branchName),
    a = ddT(s),
    l = udT(s.createdAt);
  if (!o || !a) return;
  const c = ap(s.prUrl);
  return {
    id: c ? `branch:${o}:pr:${c}` : `branch:${o}`,
    name: o,
    status: l === void 0 ? {
      kind: "pr",
      state: a
    } : {
      kind: "pr",
      state: a,
      at: l
    },
    isCurrent: o === n || void 0,
    isCheckedOut: o === i || void 0
  };
}
function pdT(t) {
  return t.map(e => [e.repoPath, e.activeBranchName.value ?? "", e.branches.value.map(n => `${n.branchName}:${n.lastInteractionAt}`).join("\0")].join("")).join("");
}
function mdT(t) {
  const e = VIc(6);
  let n;
  e[0] !== t ? (n = l => {
    const c = t.onChange(l),
      u = VKt(t, l);
    return () => {
      c.dispose(), u.dispose();
    };
  }, e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  e[2] !== t.value ? (r = () => pdT(t.value), e[2] = t.value, e[3] = r) : r = e[3];
  const s = r,
    o = sN_(i, s, s);
  let a;
  return e[4] !== t.value ? (a = [...t.value], e[4] = t.value, e[5] = a) : a = e[5], a;
}
function fdT({
  trackedGitRepos: t,
  repositoryCount: e,
  repository: n
}) {
  const i = C7i(n);
  return t.find(r => r.repoPath === i) ?? (e === 1 && t.length === 1 ? t[0] : void 0);
}
function oN_({
  trackedRepo: t,
  branchName: e,
  fallbackUpdatedAt: n
}) {
  const i = t?.branches.value.find(r => zMt(r.branchName) === e);
  return F8s(i?.lastInteractionAt) ?? n;
}
function aN_(t) {
  return (t.status.kind === "local" ? t.status.updatedAt : t.status.at)?.getTime();
}
function gdT(t, e) {
  const n = aN_(t),
    i = aN_(e);
  return n !== void 0 && i !== void 0 && n !== i ? i - n : n !== void 0 && i === void 0 ? -1 : n === void 0 && i !== void 0 ? 1 : t.name.localeCompare(e.name);
}
function vdT(t) {
  return [...t].sort(gdT);
}
function lN_(t, e) {
  const n = e.id ?? `branch:${e.name}`,
    i = t.get(n),
    r = i?.status.kind === e.status.kind && e.status.kind === "pr" && e.status.at === void 0 && i.status.kind === "pr" && i.status.at !== void 0 ? {
      ...e.status,
      at: i.status.at
    } : e.status;
  t.set(n, {
    ...e,
    status: r,
    isCurrent: e.isCurrent || i?.isCurrent || void 0,
    isCheckedOut: e.isCheckedOut || i?.isCheckedOut || void 0
  });
}
function _dT({
  entriesByIdentity: t,
  branchName: e,
  checkedOutBranchName: n,
  updatedAt: i
}) {
  if (!e || [...t.values()].some(s => s.name === e)) return;
  const r = `branch:${e}`;
  t.set(r, {
    id: r,
    name: e,
    status: i === void 0 ? {
      kind: "local"
    } : {
      kind: "local",
      updatedAt: i
    },
    isCurrent: !0,
    isCheckedOut: e === n || void 0
  });
}
function bdT({
  entriesByIdentity: t,
  branchName: e,
  updatedAt: n
}) {
  if (!e || [...t.values()].some(r => r.name === e)) return;
  const i = `branch:${e}`;
  t.set(i, {
    id: i,
    name: e,
    status: n === void 0 ? {
      kind: "local"
    } : {
      kind: "local",
      updatedAt: n
    },
    isCheckedOut: !0
  });
}
function ydT({
  entriesByIdentity: t,
  branchName: e
}) {
  let n = !1;
  for (const [i, r] of t) {
    const s = !n && e !== "" && r.name === e;
    n ||= s, r.isCurrent !== (s || void 0) && t.set(i, {
      ...r,
      isCurrent: s || void 0
    });
  }
}
function SdT({
  repositories: t,
  pullRequestEntries: e,
  agent: n
}) {
  return new Map(t.map(i => {
    const r = C7i(i),
      s = e.filter(a => a.repoPath === r),
      o = new Set(s);
    for (const a of n.getPullRequestEntriesForRepoPath(r)) o.has(a) || (o.add(a), s.push(a));
    return [r, s];
  }));
}
function kdT({
  repositories: t,
  activeRepositoryId: e,
  currentBranchName: n,
  displayedBranchName: i,
  pullRequestEntriesByRepoPath: r,
  trackedGitRepos: s,
  fallbackUpdatedAt: o,
  pullRequestStatesSnapshot: a
}) {
  const l = new Map();
  for (const c of a) l.set(c.entry, c.value);
  return t.map(c => {
    const u = fdT({
        trackedGitRepos: s,
        repositoryCount: t.length,
        repository: c
      }),
      d = c.id === e ? zMt(i) || zMt(n) : "",
      h = c.id === e || e === void 0 && t.length === 1 ? zMt(n) : "",
      p = new Map();
    for (const f of u?.branches.value ?? []) {
      const g = zMt(f.branchName);
      if (!g) continue;
      const _ = F8s(f.lastInteractionAt) ?? o,
        b = `branch:${g}`;
      lN_(p, {
        id: b,
        name: g,
        status: _ === void 0 ? {
          kind: "local"
        } : {
          kind: "local",
          updatedAt: _
        },
        isCurrent: g === d || void 0,
        isCheckedOut: g === h || void 0
      });
    }
    for (const f of r.get(C7i(c)) ?? []) {
      const g = hdT({
        entry: f,
        pullRequestStateValue: l.get(f),
        displayedBranchName: d,
        checkedOutBranchName: h
      });
      g && (p.delete(`branch:${g.name}`), lN_(p, g));
    }
    return _dT({
      entriesByIdentity: p,
      branchName: d,
      checkedOutBranchName: h,
      updatedAt: oN_({
        trackedRepo: u,
        branchName: d,
        fallbackUpdatedAt: o
      })
    }), bdT({
      entriesByIdentity: p,
      branchName: h,
      updatedAt: oN_({
        trackedRepo: u,
        branchName: h,
        fallbackUpdatedAt: o
      })
    }), ydT({
      entriesByIdentity: p,
      branchName: d
    }), {
      repoName: c.id,
      repoLabel: c.label,
      branches: vdT([...p.values()])
    };
  }).filter(c => c.branches.length > 0);
}
function wdT({
  mode: t,
  repos: e,
  onSelectBranch: n
}) {
  return e.length === 0 ? null : t === "static" ? {
    "aria-label": "Branches",
    mode: "static",
    repos: e
  } : {
    "aria-label": "Branches",
    onSelectBranch: n,
    repos: e
  };
}
function CdT(t) {
  const e = VIc(6);
  let n;
  e[0] !== t ? (n = s => {
    const o = t.onDidChangeBranchContext(s);
    return () => o.dispose();
  }, e[0] = t, e[1] = n) : n = e[1];
  let i;
  e[2] !== t ? (i = () => t.getCurrentBranch().trim(), e[2] = t, e[3] = i) : i = e[3];
  let r;
  return e[4] !== t ? (r = () => t.getCurrentBranch().trim(), e[4] = t, e[5] = r) : r = e[5], sN_(n, i, r);
}
function TdT({
  selection: t,
  targetRepositoryId: e,
  currentRepositoryId: n,
  selectRepository: i,
  onViewBranch: r
}) {
  e && e !== n && i(e);
  const s = zMt(t.branchName);
  s && r?.({
    ...t,
    branchName: s
  });
}