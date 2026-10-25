var zRc,
  I9_ = L({
    "pr-tab-refresh.js"() {
      "use strict";

      E(), zRc = {
        skipCache: !0
      };
    }
  });
import { useCallback as pin, useEffect as x9_, useRef as A9_, useState as LTT } from "./react-runtime/react/esm-index-production.js";
function OTT({
  ciChecks: t,
  commitsState: e,
  directPrUrl: n,
  isActive: i,
  metadataFetchEnabled: r,
  prState: s,
  refreshDirectPrFiles: o,
  refreshReviewsActivity: a,
  resetReviewsSoftRefresh: l,
  tabBranchName: c,
  tabRepoPath: u
}) {
  const {
      workspace: d,
      resolvedAgentReference: h
    } = _f(),
    p = ji(d, Ql),
    f = Qe(_Me),
    [g, _] = LTT(!1),
    b = A9_(void 0),
    y = pin(() => {
      _(!0), b.current || (b.current = new Wu(() => {
        _(!1);
      }, R9_)), b.current.schedule();
    }, []);
  x9_(() => () => b.current?.dispose(), []);
  const S = A9_(void 0);
  x9_(() => {
    const M = DTT({
      canFetch: r,
      commitCount: s?.commitCount,
      headSha: s?.headSha,
      previousSnapshot: S.current,
      prUrl: s?.prUrl,
      reviewCount: s?.reviewCount,
      reviewDecision: s?.reviewDecision
    });
    switch (M.resetReviewsSelectionRefresh && l(), M.snapshotUpdate.kind) {
      case "clear":
        S.current = void 0;
        break;
      case "preserve":
        break;
      case "replace":
        S.current = M.snapshotUpdate.snapshot;
        break;
      default:
        {
          const N = M.snapshotUpdate;
          throw new Error(`Unhandled snapshot update: ${String(N)}`);
        }
    }
    M.refreshCommits && e.refresh(M.refreshCommits), M.refreshReviews && a(M.refreshReviews);
  }, [e.refresh, r, s?.commitCount, s?.headSha, s?.prUrl, s?.reviewCount, s?.reviewDecision, a, l]);
  const k = pin(({
      skipCache: M,
      refreshMetadata: N
    }) => {
      if (i) {
        if (y(), Y8l(p), t.refresh({
          skipCache: M
        }), e.refresh({
          skipCache: M
        }), a({
          skipCache: M
        }), n) {
          o({
            skipCachedValue: M
          }), N && S4_({
            prUrl: n,
            prRepositoryService: f,
            skipCache: M
          }), M && (G1.invalidateQueries({
            queryKey: Bk.stack(n)
          }), G1.refetchQueries({
            queryKey: Bk.byUrl(n),
            type: "active",
            predicate: O => O.state.status === "error" && !P9_.has(O.queryKey[2])
          }, {
            cancelRefetch: !1
          }));
          return;
        }
        !u || !c || h.refreshPullRequestStateNow(u, c);
      }
    }, [p, n, i, c, u, t, e, f, o, h, a, y]),
    w = pin(() => k({
      skipCache: !0,
      refreshMetadata: !0
    }), [k]),
    T = pin(M => k({
      skipCache: !1,
      refreshMetadata: M.metadataChanged
    }), [k]);
  PTT({
    agentStatus: h.header.status,
    canRefreshNow: r,
    onRefresh: w
  });
  const I = pin(() => {
      y(), t.refresh({
        skipCache: !0
      });
    }, [t.refresh, y]),
    A = pin(() => {
      y(), e.refresh({
        skipCache: !0
      });
    }, [e.refresh, y]),
    P = pin(() => {
      y(), a({
        skipCache: !0
      });
    }, [a, y]);
  return du("refreshRequested", w), {
    isRefreshIndicatorVisible: g,
    handleRefreshDiffs: w,
    handleRealtimeRefresh: T,
    handleRetryChecks: I,
    handleRetryCommits: A,
    handleRetryReviews: P
  };
}
var R9_,
  P9_,
  FTT = L({
    "use-pr-tab-refresh.react.js"() {
      "use strict";

      E(), Xn(), Ime(), Q4e(), jc(), k1(), Yn(), MTT(), FUs(), Ame(), FDe(), Xg(), I9_(), R9_ = 1e3, P9_ = new Set(["metadata", "stack", "commits", "timeline", "discussions"]);
    }
  });
import { c as BTT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as UTT, useState as RHi } from "./react-runtime/react/esm-index-production.js";
function jTT(t) {
  const e = BTT(30),
    {
      isActive: n,
      isEditorPanelVisible: i,
      prUrl: r,
      refreshReviewsActivity: s,
      shouldShowCiTab: o,
      shouldShowCommitsTab: a,
      shouldShowDescriptionTab: l,
      shouldShowReviewsTab: c
    } = t,
    [u, d] = RHi("diffs"),
    h = UTT(void 0),
    p = u === "ci" && !o || u === "commits" && !a || u === "reviews" && !c || u === "description" && !l ? "diffs" : u,
    f = p === "diffs",
    g = p === "description",
    _ = p === "ci",
    b = p === "commits",
    y = p === "reviews",
    [S, k] = RHi(!1),
    [w, T] = RHi(!1),
    [I, A] = RHi(!1),
    [P, M] = RHi(!1);
  p === "description" && !P && M(!0), p === "ci" && !S && k(!0), p === "commits" && !w && T(!0), p === "reviews" && !I && A(!0);
  let N;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (N = () => d("diffs"), e[0] = N) : N = e[0];
  const O = N;
  let U;
  e[1] !== l ? (U = () => {
    l && d("description");
  }, e[1] = l, e[2] = U) : U = e[2];
  const j = U;
  let $;
  e[3] !== o ? ($ = () => {
    o && d("ci");
  }, e[3] = o, e[4] = $) : $ = e[4];
  const H = $;
  let W;
  e[5] !== a ? (W = () => {
    a && d("commits");
  }, e[5] = a, e[6] = W) : W = e[6];
  const z = W;
  let K;
  e[7] !== n || e[8] !== i || e[9] !== r || e[10] !== s || e[11] !== c ? (K = () => {
    NTT({
      isActive: n,
      isAvailable: c,
      isVisible: i,
      lastSoftRefreshPrUrl: h.current,
      markSoftRefresh: ee => {
        h.current = ee;
      },
      prUrl: r,
      refresh: s,
      select: () => d("reviews")
    });
  }, e[7] = n, e[8] = i, e[9] = r, e[10] = s, e[11] = c, e[12] = K) : K = e[12];
  const G = K;
  let Y;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (Y = () => {
    h.current = void 0;
  }, e[13] = Y) : Y = e[13];
  const Q = Y;
  let X;
  return e[14] !== p || e[15] !== S || e[16] !== w || e[17] !== P || e[18] !== I || e[19] !== H || e[20] !== z || e[21] !== j || e[22] !== G || e[23] !== _ || e[24] !== b || e[25] !== g || e[26] !== f || e[27] !== y || e[28] !== u ? (X = {
    subview: u,
    effectiveSubview: p,
    setSubview: d,
    showDiffsView: f,
    showDescriptionView: g,
    showCiView: _,
    showCommitsView: b,
    showReviewsView: y,
    hasRenderedCiView: S,
    hasRenderedCommitsView: w,
    hasRenderedReviewsView: I,
    hasRenderedDescriptionView: P,
    onSelectDiffsView: O,
    onSelectDescriptionView: j,
    onSelectCiView: H,
    onSelectCommitsView: z,
    onSelectReviewsView: G,
    resetReviewsSoftRefresh: Q
  }, e[14] = p, e[15] = S, e[16] = w, e[17] = P, e[18] = I, e[19] = H, e[20] = z, e[21] = j, e[22] = G, e[23] = _, e[24] = b, e[25] = g, e[26] = f, e[27] = y, e[28] = u, e[29] = X) : X = e[29], X;
}
var $TT = L({
    "use-pr-tab-subviews.react.js"() {
      "use strict";

      E(), I9_();
    }
  }),
  M9_ = {};
fa(M9_, {
  PrTabContent: () => zTT
});
import { c as HTT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as VRc, useRef as WTT, useState as GTT, useSyncExternalStore as D9_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as pq, jsxs as qTT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function N9_(t) {
  return Number.isFinite(t) ? Math.min(XRc, Math.max(YRc, t)) : KRc;
}
function zTT(t) {
  const e = HTT(378),
    n = YN_(),
    {
      groupId: i,
      isActive: r,
      manager: s,
      tabId: o
    } = o$(),
    a = JS(),
    l = WM(a, YTT);
  let c;
  e[0] !== r || e[1] !== l ? (c = ftc({
    isActive: r,
    isEditorPanelVisible: l,
    shouldFetch: !0
  }), e[0] = r, e[1] = l, e[2] = c) : c = e[2];
  const u = c,
    {
      workspace: d,
      resolvedAgentReference: h
    } = _f(),
    p = z8s(),
    f = Qe(Zr),
    g = ji(d, iq),
    _ = utn(g);
  let b;
  e[3] !== _ ? (b = sFn(_), e[3] = _, e[4] = b) : b = e[4];
  const y = b,
    S = Qe(mce),
    k = ji(d, Ql);
  let w, T;
  e[5] !== k ? (w = () => {
    Y8l(k);
  }, T = [k], e[5] = k, e[6] = w, e[7] = T) : (w = e[6], T = e[7]), VRc(w, T);
  const I = GIc(t.branchName ?? "", t.repoUrl);
  let A;
  if (e[8] !== I || e[9] !== t.prUrl || e[10] !== o) {
    const cr = I?.type === "resolved" ? I.value?.prUrl?.trim() : void 0;
    A = s3w({
      tabId: o,
      propsPrUrl: t.prUrl,
      branchPrUrl: cr
    }), e[8] = I, e[9] = t.prUrl, e[10] = o, e[11] = A;
  } else A = e[11];
  const P = A,
    M = aTT(P, u),
    {
      state: N,
      loadingLifecycle: O
    } = NuT(I, P, M, u),
    U = N ? N.value : O;
  U?.baseSha, U?.headSha;
  const j = U?.baseSha,
    $ = U?.headSha;
  let H;
  e[12] !== j || e[13] !== $ ? (H = tIc({
    baseSha: j,
    headSha: $
  }), e[12] = j, e[13] = $, e[14] = H) : H = e[14];
  const W = H,
    z = N === void 0;
  let K;
  e[15] !== P || e[16] !== U ? (K = aAv({
    directPrUrl: P,
    prState: U
  }), e[15] = P, e[16] = U, e[17] = K) : K = e[17];
  const G = K,
    Y = !!G;
  let Q;
  e[18] !== U?.diffs ? (Q = () => U?.diffs ?? [], e[18] = U?.diffs, e[19] = Q) : Q = e[19], U?.diffs;
  let X;
  e[20] !== Q ? (X = Q(), e[20] = Q, e[21] = X) : X = e[21];
  const ee = X,
    te = U?.prUrl;
  let ie;
  e[22] !== ee || e[23] !== te || e[24] !== d ? (ie = {
    prUrl: te,
    workspace: d,
    diffs: ee
  }, e[22] = ee, e[23] = te, e[24] = d, e[25] = ie) : ie = e[25];
  const {
    getStatus: re,
    toggleViewed: se,
    collapsedByDefaultDiffKeys: oe
  } = hTT(ie);
  let le;
  e[26] !== re || e[27] !== G || e[28] !== ee || e[29] !== u ? (le = {
    diffs: ee,
    prUrl: G,
    getViewStatus: re,
    enabled: u
  }, e[26] = re, e[27] = G, e[28] = ee, e[29] = u, e[30] = le) : le = e[30];
  const ce = W3_(le),
    ae = nIc(ce.visibleDiffs, oe, W.key);
  let de;
  e[31] !== re || e[32] !== ae || e[33] !== se ? (de = cr => {
    const ar = re(cr) !== "viewed";
    se(cr), ae.setCardOpen({
      filePath: cr,
      open: !ar,
      revealHeaderIfOutsideViewport: ar
    });
  }, e[31] = re, e[32] = ae, e[33] = se, e[34] = de) : de = e[34];
  const ue = de;
  let pe;
  e[35] !== re || e[36] !== ue ? (pe = {
    getStatus: re,
    onToggleViewed: ue
  }, e[35] = re, e[36] = ue, e[37] = pe) : pe = e[37];
  const me = pe,
    fe = t.branchName ?? U?.branchName ?? "";
  let be;
  e: {
    let cr;
    e[38] !== fe ? (cr = fe.trim(), e[38] = fe, e[39] = cr) : cr = e[39];
    const ar = cr,
      Ki = h.header.trackedGitRepos.value;
    if (ar.length > 0) {
      let Hs;
      if (e[40] !== Ki || e[41] !== ar) {
        let Ls;
        e[43] !== ar ? (Ls = pa => pa.activeBranchName.value?.trim() === ar, e[43] = ar, e[44] = Ls) : Ls = e[44], Hs = Ki.find(Ls)?.repoPath?.trim(), e[40] = Ki, e[41] = ar, e[42] = Hs;
      } else Hs = e[42];
      const Is = Hs;
      if (Is) {
        be = Is;
        break e;
      }
    }
    let _s;
    e[45] !== Ki[0]?.repoPath || e[46] !== Ki.length ? (_s = Ki.length === 1 && Ki[0]?.repoPath?.trim() || void 0, e[45] = Ki[0]?.repoPath, e[46] = Ki.length, e[47] = _s) : _s = e[47], be = _s;
  }
  const ge = be;
  let _e;
  e[48] !== t.repoPath || e[49] !== y || e[50] !== ge ? (_e = t.repoPath?.trim() || y?.trim() || ge || "", e[48] = t.repoPath, e[49] = y, e[50] = ge, e[51] = _e) : _e = e[51];
  const Ee = _e,
    ye = !!P,
    Te = P_T(U, P || U?.prUrl);
  let Ce;
  e[52] !== P || e[53] !== S ? (Ce = cr => {
    P && S.refreshPullRequestFiles(P, {
      skipCachedValue: cr?.skipCachedValue === !0
    });
  }, e[52] = P, e[53] = S, e[54] = Ce) : Ce = e[54];
  const De = Ce,
    Re = I?.type === "resolved" ? I.value : void 0;
  let Me;
  e[55] !== Re?.prUrl || e[56] !== P ? (Me = !!P && zRt(Re?.prUrl, P), e[55] = Re?.prUrl, e[56] = P, e[57] = Me) : Me = e[57];
  const Fe = Me,
    we = WTT(void 0);
  let $e;
  e[58] !== Re || e[59] !== Fe || e[60] !== P ? ($e = () => {
    if (!P || !Fe) return;
    const cr = CST(P, Re),
      ar = TST(we.current, cr);
    we.current = cr, ar.metadata && G1.invalidateQueries({
      queryKey: Bk.metadata(P)
    }), ar.stack && G1.invalidateQueries({
      queryKey: Bk.stack(P)
    });
  }, e[58] = Re, e[59] = Fe, e[60] = P, e[61] = $e) : $e = e[61];
  const Le = Re?.isMerged,
    qe = Re?.isClosed,
    Ue = Re?.isDraft,
    Pe = Re?.state,
    Oe = Re?.title,
    Je = Re?.baseBranch;
  let it;
  e[62] !== Fe || e[63] !== P || e[64] !== Le || e[65] !== qe || e[66] !== Ue || e[67] !== Pe || e[68] !== Oe || e[69] !== Je ? (it = [Fe, Le, qe, Ue, Pe, Oe, Je, P], e[62] = Fe, e[63] = P, e[64] = Le, e[65] = qe, e[66] = Ue, e[67] = Pe, e[68] = Oe, e[69] = Je, e[70] = it) : it = e[70], VRc($e, it);
  let rt;
  e[71] !== i || e[72] !== s || e[73] !== U || e[74] !== o ? (rt = () => {
    if (!U) return;
    const cr = U.title?.trim() || void 0,
      ar = een(U),
      Ki = s.getTab({
        groupId: i,
        tabId: o
      });
    Ki?.kind !== Ot.Pr || Ki.props.prTitle === cr && Ki.props.prStatusIcon === ar || s.replace({
      groupId: i,
      tabId: o,
      kind: Ot.Pr,
      props: {
        ...Ki.props,
        prTitle: cr,
        prStatusIcon: ar
      }
    });
  }, e[71] = i, e[72] = s, e[73] = U, e[74] = o, e[75] = rt) : rt = e[75];
  let Ke;
  e[76] !== i || e[77] !== s || e[78] !== U || e[79] !== t.prStatusIcon || e[80] !== t.prTitle || e[81] !== o ? (Ke = [i, s, t.prStatusIcon, t.prTitle, U, o], e[76] = i, e[77] = s, e[78] = U, e[79] = t.prStatusIcon, e[80] = t.prTitle, e[81] = o, e[82] = Ke) : Ke = e[82], VRc(rt, Ke);
  const nt = Op(LHl),
    ze = Op(BHl),
    [ct, ht] = GTT(0),
    {
      editorPreferences: xe,
      setEditorPreferences: lt,
      sidebarExpanded: He,
      setSidebarExpanded: Ne
    } = pcc(i, "pr");
  let tt;
  e[83] !== xe.diffTreeSidebarWidth ? (tt = N9_(xe.diffTreeSidebarWidth), e[83] = xe.diffTreeSidebarWidth, e[84] = tt) : tt = e[84];
  const ot = tt;
  let gt;
  e[85] !== ae ? (gt = cr => {
    const ar = ae.onDidChange(cr);
    return () => ar.dispose();
  }, e[85] = ae, e[86] = gt) : gt = e[86];
  const pt = gt;
  let mt;
  e[87] !== ae.rows ? (mt = () => ae.rows, e[87] = ae.rows, e[88] = mt) : mt = e[88];
  const bt = D9_(pt, mt);
  let It;
  e[89] !== ae ? (It = () => ae.rows.map(cr => ae.getCardOpenState(cr.id) ? "1" : "0").join(""), e[89] = ae, e[90] = It) : It = e[90];
  const Et = D9_(pt, It);
  let Tt;
  e[91] !== ae || e[92] !== bt ? (Tt = bt.length > 0 && bt.every(cr => !ae.getCardOpenState(cr.id)), e[91] = ae, e[92] = bt, e[93] = Tt) : Tt = e[93];
  const Gt = bt.length > 0;
  let jt;
  e[94] !== Tt || e[95] !== Gt ? (jt = {
    allCollapsed: Tt,
    hasDiffs: Gt
  }, e[94] = Tt, e[95] = Gt, e[96] = jt) : jt = e[96];
  const Ft = jt;
  let Wt;
  e[97] !== lt ? (Wt = cr => {
    const ar = N9_(cr);
    lt(Ki => ({
      ...Ki,
      diffTreeSidebarWidth: ar
    }));
  }, e[97] = lt, e[98] = Wt) : Wt = e[98];
  let nn;
  e[99] !== ot || e[100] !== Wt ? (nn = {
    defaultWidth: KRc,
    minWidth: YRc,
    maxWidth: XRc,
    direction: "left",
    controlledWidth: ot,
    onResizeEnd: Wt
  }, e[99] = ot, e[100] = Wt, e[101] = nn) : nn = e[101];
  const {
      width: tn,
      isResizing: gn,
      panelRef: Tn,
      handleProps: In
    } = j2t(nn),
    {
      onMouseDown: en
    } = In;
  let wn;
  e[102] !== Ft.allCollapsed || e[103] !== ae || e[104] !== bt ? (wn = () => {
    const cr = Ft.allCollapsed;
    for (const ar of bt) ae.setCardOpen({
      filePath: ar.id,
      open: cr
    });
  }, e[102] = Ft.allCollapsed, e[103] = ae, e[104] = bt, e[105] = wn) : wn = e[105];
  const fn = wn,
    xn = Ft.hasDiffs ? Ft.allCollapsed ? "Expand All Files" : "Collapse All Files" : void 0,
    di = _l("glass_pr_realtime_updates");
  let Vn, Ti, hi, Ai, Ci, un, Ln;
  if (e[106] !== Y || e[107] !== r || e[108] !== l || e[109] !== G || e[110] !== U || e[111] !== h.header.source) {
    const cr = umc(U) || Y;
    Ti = cr && Y, hi = cr && Y, Ai = cr && Y, Vn = h.header.source === "cloud", Ln = MO_, Ci = G, un = oAv({
      isActive: r,
      isEditorPanelVisible: l,
      shouldShowCiTab: Ti
    }), e[106] = Y, e[107] = r, e[108] = l, e[109] = G, e[110] = U, e[111] = h.header.source, e[112] = Vn, e[113] = Ti, e[114] = hi, e[115] = Ai, e[116] = Ci, e[117] = un, e[118] = Ln;
  } else Vn = e[112], Ti = e[113], hi = e[114], Ai = e[115], Ci = e[116], un = e[117], Ln = e[118];
  let Jn;
  e[119] !== Ci || e[120] !== un ? (Jn = {
    prUrl: Ci,
    enabled: un
  }, e[119] = Ci, e[120] = un, e[121] = Jn) : Jn = e[121];
  const Pi = Ln(Jn),
    Mi = Pi.checkStatus,
    $n = hi || Ai;
  let Nn;
  e[122] !== G || e[123] !== u || e[124] !== $n ? (Nn = {
    prUrl: G,
    enabled: $n,
    active: u
  }, e[122] = G, e[123] = u, e[124] = $n, e[125] = Nn) : Nn = e[125];
  const Gn = y_T(Nn);
  let Ei;
  e[126] !== G || e[127] !== u || e[128] !== Ai ? (Ei = {
    prUrl: G,
    enabled: Ai,
    active: u
  }, e[126] = G, e[127] = u, e[128] = Ai, e[129] = Ei) : Ei = e[129];
  const Pn = w_T(Ei),
    An = TTT(G);
  let zn;
  e[130] !== Y || e[131] !== r || e[132] !== l || e[133] !== G || e[134] !== Pn.refresh || e[135] !== Ti || e[136] !== hi || e[137] !== Ai ? (zn = {
    isActive: r,
    isEditorPanelVisible: l,
    prUrl: G,
    refreshReviewsActivity: Pn.refresh,
    shouldShowCiTab: Ti,
    shouldShowCommitsTab: hi,
    shouldShowDescriptionTab: Y,
    shouldShowReviewsTab: Ai
  }, e[130] = Y, e[131] = r, e[132] = l, e[133] = G, e[134] = Pn.refresh, e[135] = Ti, e[136] = hi, e[137] = Ai, e[138] = zn) : zn = e[138];
  const kn = jTT(zn);
  let Di;
  e[139] !== ae || e[140] !== kn.setSubview ? (Di = () => {
    kST({
      model: ae,
      requestFocus: () => ht(KTT),
      selectSubview: kn.setSubview
    });
  }, e[139] = ae, e[140] = kn.setSubview, e[141] = Di) : Di = e[141];
  const on = Di,
    Xt = ee.length > 0;
  let vn;
  e[142] !== Ne ? (vn = () => {
    Ne(VTT);
  }, e[142] = Ne, e[143] = vn) : vn = e[143];
  const Hn = vn,
    Rn = !Xt,
    Bn = Xt ? void 0 : z ? "Loading changed files" : "No changed files to show",
    Hi = He && Xt;
  let vi;
  e[144] !== Hn || e[145] !== Rn || e[146] !== Bn || e[147] !== Hi ? (vi = pq(hxc, {
    disabled: Rn,
    disabledReason: Bn,
    isSidebarExpanded: Hi,
    onToggleSidebar: Hn,
    side: "right"
  }), e[144] = Hn, e[145] = Rn, e[146] = Bn, e[147] = Hi, e[148] = vi) : vi = e[148];
  const nr = vi;
  let $i;
  e[149] !== Pi || e[150] !== Gn || e[151] !== P || e[152] !== r || e[153] !== U || e[154] !== t.branchName || e[155] !== t.repoPath || e[156] !== De || e[157] !== Pn.refresh || e[158] !== u || e[159] !== kn.resetReviewsSoftRefresh ? ($i = {
    ciChecks: Pi,
    commitsState: Gn,
    directPrUrl: P,
    isActive: r,
    metadataFetchEnabled: u,
    prState: U,
    refreshDirectPrFiles: De,
    refreshReviewsActivity: Pn.refresh,
    resetReviewsSoftRefresh: kn.resetReviewsSoftRefresh,
    tabBranchName: t.branchName,
    tabRepoPath: t.repoPath
  }, e[149] = Pi, e[150] = Gn, e[151] = P, e[152] = r, e[153] = U, e[154] = t.branchName, e[155] = t.repoPath, e[156] = De, e[157] = Pn.refresh, e[158] = u, e[159] = kn.resetReviewsSoftRefresh, e[160] = $i) : $i = e[160];
  const mi = OTT($i),
    _r = P || U?.prUrl,
    rs = u && di;
  let As;
  e[161] !== mi.handleRealtimeRefresh || e[162] !== _r || e[163] !== rs ? (As = {
    prUrl: _r,
    enabled: rs,
    onUpdate: mi.handleRealtimeRefresh
  }, e[161] = mi.handleRealtimeRefresh, e[162] = _r, e[163] = rs, e[164] = As) : As = e[164], yTT(As);
  const Wr = kn.effectiveSubview,
    Ji = Wr === "ci" ? "checks" : Wr === "commits" ? "commits" : Wr === "reviews" ? "reviews" : "pr";
  let gs;
  e[165] !== Mi || e[166] !== Ji || e[167] !== Vn || e[168] !== U || e[169] !== Te.reviewCount || e[170] !== Te.reviewDecision ? (gs = () => ({
    isCloudAgent: Vn,
    isMultiPrEnabled: !0,
    diffView: Ji,
    prStatus: FN_(U),
    fileCount: U?.diffs?.length,
    commitCount: U?.commitCount,
    reviewCount: Te.reviewCount,
    checkStatus: BN_(Mi),
    reviewDecision: Te.reviewDecision
  }), e[165] = Mi, e[166] = Ji, e[167] = Vn, e[168] = U, e[169] = Te.reviewCount, e[170] = Te.reviewDecision, e[171] = gs) : gs = e[171];
  let zs;
  e[172] !== f || e[173] !== gs ? (zs = {
    surface: "pr_tab",
    service: f,
    getContext: gs
  }, e[172] = f, e[173] = gs, e[174] = zs) : zs = e[174];
  const Jr = zs;
  let mo;
  e[175] !== Ft.allCollapsed || e[176] !== Ft.hasDiffs || e[177] !== Jr || e[178] !== fn || e[179] !== r ? (mo = () => {
    !r || !Ft.hasDiffs || (wN(Jr, {
      controlGroup: "secondary_action",
      actionSource: "keybinding",
      action: Ft.allCollapsed ? "expand_all_files" : "collapse_all_files"
    }), fn());
  }, e[175] = Ft.allCollapsed, e[176] = Ft.hasDiffs, e[177] = Jr, e[178] = fn, e[179] = r, e[180] = mo) : mo = e[180], du("collapseOrExpandAllDiffsRequested", mo);
  let Pa;
  e[181] !== t.mergeConflictTarget ? (Pa = t.mergeConflictTarget ?? {
    kind: "focused"
  }, e[181] = t.mergeConflictTarget, e[182] = Pa) : Pa = e[182];
  const Or = xn ? fn : void 0;
  let go;
  e[183] !== fe || e[184] !== Mi || e[185] !== Pi || e[186] !== Gn || e[187] !== Ft.allCollapsed || e[188] !== P || e[189] !== Jr || e[190] !== on || e[191] !== Y || e[192] !== z || e[193] !== U || e[194] !== t.prStatusIcon || e[195] !== t.prTitle || e[196] !== mi.handleRefreshDiffs || e[197] !== mi.isRefreshIndicatorVisible || e[198] !== nt || e[199] !== Ee || e[200] !== Pn || e[201] !== u || e[202] !== Ti || e[203] !== hi || e[204] !== Ai || e[205] !== Te || e[206] !== kn.effectiveSubview || e[207] !== kn.onSelectCiView || e[208] !== kn.onSelectCommitsView || e[209] !== kn.onSelectDescriptionView || e[210] !== kn.onSelectDiffsView || e[211] !== kn.onSelectReviewsView || e[212] !== Pa || e[213] !== Or || e[214] !== xn || e[215] !== ze ? (go = {
    mergeConflictTarget: Pa,
    branchName: fe,
    repoPath: Ee,
    directPrUrl: P,
    prState: U,
    isPrStateLoading: z,
    tabPrTitle: t.prTitle,
    tabPrStatusIcon: t.prStatusIcon,
    metadataFetchEnabled: u,
    subview: kn.effectiveSubview,
    shouldShowCiTab: Ti,
    shouldShowCommitsTab: hi,
    shouldShowDescriptionTab: Y,
    shouldShowReviewsTab: Ai,
    onSelectDiffsView: kn.onSelectDiffsView,
    onSelectDescriptionView: kn.onSelectDescriptionView,
    onSelectCiView: kn.onSelectCiView,
    onSelectCommitsView: kn.onSelectCommitsView,
    onSelectReviewsView: kn.onSelectReviewsView,
    ciChecks: Pi,
    checksTabStatus: Mi,
    commitsState: Gn,
    reviewsActivity: Pn,
    reviewsChrome: Te,
    editorPanelAnalytics: Jr,
    isRefreshing: mi.isRefreshIndicatorVisible,
    onRefreshDiffs: mi.handleRefreshDiffs,
    refreshDiffShortcut: nt,
    onOpenDiffFind: on,
    onToggleAllDiffs: Or,
    areAllDiffsCollapsed: Ft.allCollapsed,
    toggleAllDiffsLabel: xn,
    toggleAllDiffsShortcut: ze
  }, e[183] = fe, e[184] = Mi, e[185] = Pi, e[186] = Gn, e[187] = Ft.allCollapsed, e[188] = P, e[189] = Jr, e[190] = on, e[191] = Y, e[192] = z, e[193] = U, e[194] = t.prStatusIcon, e[195] = t.prTitle, e[196] = mi.handleRefreshDiffs, e[197] = mi.isRefreshIndicatorVisible, e[198] = nt, e[199] = Ee, e[200] = Pn, e[201] = u, e[202] = Ti, e[203] = hi, e[204] = Ai, e[205] = Te, e[206] = kn.effectiveSubview, e[207] = kn.onSelectCiView, e[208] = kn.onSelectCommitsView, e[209] = kn.onSelectDescriptionView, e[210] = kn.onSelectDiffsView, e[211] = kn.onSelectReviewsView, e[212] = Pa, e[213] = Or, e[214] = xn, e[215] = ze, e[216] = go) : go = e[216];
  const $s = go,
    ha = U?.mergeStatusDegradedByRateLimit;
  let Jo;
  e[217] !== Pi.error || e[218] !== M || e[219] !== An || e[220] !== ha ? (Jo = ruT({
    mergeStatusDegradedByRateLimit: ha,
    filesLoadState: M,
    errors: [An, Pi.error]
  }), e[217] = Pi.error, e[218] = M, e[219] = An, e[220] = ha, e[221] = Jo) : Jo = e[221];
  const Ol = Jo;
  let Zs;
  e[222] !== Ol || e[223] !== mi.handleRefreshDiffs || e[224] !== mi.isRefreshIndicatorVisible ? (Zs = Ol ? pq(aST, {
    isRefreshing: mi.isRefreshIndicatorVisible,
    onRefresh: mi.handleRefreshDiffs
  }) : null, e[222] = Ol, e[223] = mi.handleRefreshDiffs, e[224] = mi.isRefreshIndicatorVisible, e[225] = Zs) : Zs = e[225];
  const io = Zs,
    Yo = kn.showCiView && Pi.error && Pi.checkStatus === void 0 ? Pi.error : void 0,
    nc = kn.showCommitsView && Gn.error && Gn.commits.length === 0 ? Gn.error : void 0;
  let wo, bl, hl, Fi, Kn, dr, Gr, es, Si, Bs, Cr, Hr;
  if (e[226] !== fe || e[227] !== Yo || e[228] !== Pi || e[229] !== nc || e[230] !== Gn || e[231] !== ct || e[232] !== Tn || e[233] !== M || e[234] !== me || e[235] !== en || e[236] !== on || e[237] !== Xt || e[238] !== He || e[239] !== gn || e[240] !== ye || e[241] !== G || e[242] !== p || e[243] !== ae || e[244] !== nr || e[245] !== ce.chrome || e[246] !== ce.hiddenCount || e[247] !== ce.resetFilters || e[248] !== ce.visibleDiffs || e[249] !== U || e[250] !== $s || e[251] !== n || e[252] !== t.repoPath || e[253] !== t.repoUrl || e[254] !== N || e[255] !== io || e[256] !== mi.handleRetryChecks || e[257] !== mi.handleRetryCommits || e[258] !== mi.handleRetryReviews || e[259] !== De || e[260] !== tn || e[261] !== Pn.currentUserLogins || e[262] !== Pn.discussions || e[263] !== Pn.reviewThreadActions || e[264] !== Pn.timeline || e[265] !== y || e[266] !== u || e[267] !== Te.requestedReviewers || e[268] !== kn.hasRenderedCiView || e[269] !== kn.hasRenderedCommitsView || e[270] !== kn.hasRenderedDescriptionView || e[271] !== kn.hasRenderedReviewsView || e[272] !== kn.showCiView || e[273] !== kn.showCommitsView || e[274] !== kn.showDescriptionView || e[275] !== kn.showDiffsView || e[276] !== kn.showReviewsView || e[277] !== ge) {
    const cr = xST({
      showReviewsView: kn.showReviewsView,
      timelineError: Pn.timeline.error,
      discussionsError: Pn.discussions.error,
      hasCachedTimelineData: Pn.timeline.events.length > 0,
      hasCachedDiscussionsData: Pn.discussions.threads.length > 0 || Pn.discussions.topLevelComments.length > 0
    });
    wo = AkT, Hr = $s, bl = "pr-tab-content", hl = "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-5yr21d glass-b3r6kr glass-9f619 glass-178xt8z glass-13fuv20 glass-1aeic0j glass-17gucax glass-lpdtw4 glass-blvoer glass-1l6xav5 glass-1tmed11 glass-16giph glass-1t34edd glass-1vx0vhi glass-gltrb2 glass-1txl225", Fi = io, e[290] === Symbol.for("react.memo_cache_sentinel") ? (Kn = pq(JCT, {}), e[290] = Kn) : Kn = e[290], e[291] !== fe || e[292] !== ye || e[293] !== nr || e[294] !== t.repoUrl || e[295] !== N || e[296] !== kn.showDiffsView ? (dr = kn.showDiffsView && pq(rTT, {
      branchName: fe,
      repoUrl: t.repoUrl,
      pullRequestState: N,
      disableBranchFallback: ye,
      actions: nr
    }), e[291] = fe, e[292] = ye, e[293] = nr, e[294] = t.repoUrl, e[295] = N, e[296] = kn.showDiffsView, e[297] = dr) : dr = e[297];
    let ar;
    e[298] !== kn.showDiffsView ? (ar = {
      0: {
        className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-b3r6kr"
      },
      1: {
        className: "glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-b3r6kr glass-1s85apg"
      }
    }[!kn.showDiffsView << 0].className ?? "", e[298] = kn.showDiffsView, e[299] = ar) : ar = e[299];
    const Ki = `pr-tab-view-panel diff-tab-view-panel ${ar}`,
      _s = !kn.showDiffsView;
    let Hs;
    e[300] !== me || e[301] !== Xt || e[302] !== He || e[303] !== ae || e[304] !== ce.chrome || e[305] !== ce.visibleDiffs ? (Hs = He && Xt ? pq(kL_, {
      diffs: ce.visibleDiffs,
      fileViewState: me,
      filters: ce.chrome,
      model: ae
    }) : void 0, e[300] = me, e[301] = Xt, e[302] = He, e[303] = ae, e[304] = ce.chrome, e[305] = ce.visibleDiffs, e[306] = Hs) : Hs = e[306];
    let Is;
    e[307] !== t.repoPath ? (Is = t.repoPath?.trim() || void 0, e[307] = t.repoPath, e[308] = Is) : Is = e[308];
    let Ls;
    e[309] !== y || e[310] !== ge ? (Ls = y?.trim() || ge || void 0, e[309] = y, e[310] = ge, e[311] = Ls) : Ls = e[311];
    let xa;
    e[312] !== fe || e[313] !== ct || e[314] !== M || e[315] !== me || e[316] !== on || e[317] !== ye || e[318] !== ae || e[319] !== ce.hiddenCount || e[320] !== ce.resetFilters || e[321] !== ce.visibleDiffs || e[322] !== n || e[323] !== t.repoUrl || e[324] !== N || e[325] !== De || e[326] !== u || e[327] !== Is || e[328] !== Ls ? (xa = pq(U3_, {
      branchName: fe,
      diffModel: ae,
      displayedDiffs: ce.visibleDiffs,
      fileViewState: me,
      hiddenFileCount: ce.hiddenCount,
      onResetFileFilters: ce.resetFilters,
      diffFindRequestId: ct,
      directPrFilesLoadState: M,
      disableBranchFallback: ye,
      onFindRequested: on,
      onRetryDirectPrFiles: De,
      primaryModifierHoverClassTarget: n,
      isActiveVisible: u,
      repoUrl: t.repoUrl,
      repoPath: Is,
      fallbackRepoPath: Ls,
      pullRequestState: N
    }), e[312] = fe, e[313] = ct, e[314] = M, e[315] = me, e[316] = on, e[317] = ye, e[318] = ae, e[319] = ce.hiddenCount, e[320] = ce.resetFilters, e[321] = ce.visibleDiffs, e[322] = n, e[323] = t.repoUrl, e[324] = N, e[325] = De, e[326] = u, e[327] = Is, e[328] = Ls, e[329] = xa) : xa = e[329];
    let pa;
    e[330] !== Tn || e[331] !== en || e[332] !== gn || e[333] !== tn || e[334] !== Hs || e[335] !== xa ? (pa = pq(mxc, {
      isSidebarResizing: gn,
      onSidebarResizeMouseDown: en,
      side: "right",
      sidebar: Hs,
      sidebarRef: Tn,
      sidebarWidth: tn,
      children: xa
    }), e[330] = Tn, e[331] = en, e[332] = gn, e[333] = tn, e[334] = Hs, e[335] = xa, e[336] = pa) : pa = e[336], e[337] !== Ki || e[338] !== _s || e[339] !== pa ? (Gr = pq("div", {
      "aria-label": "Changes",
      className: Ki,
      hidden: _s,
      role: "tabpanel",
      children: pa
    }), e[337] = Ki, e[338] = _s, e[339] = pa, e[340] = Gr) : Gr = e[340], e[341] !== G || e[342] !== U?.body || e[343] !== u || e[344] !== kn.hasRenderedDescriptionView || e[345] !== kn.showDescriptionView ? (es = kn.hasRenderedDescriptionView && pq("div", {
      "aria-label": "Description",
      className: `pr-tab-view-panel ${{
        0: {
          className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-b3r6kr"
        },
        1: {
          className: "glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-b3r6kr glass-1s85apg"
        }
      }[!kn.showDescriptionView << 0].className ?? ""}`,
      hidden: !kn.showDescriptionView,
      role: "tabpanel",
      children: G ? pq(jkT, {
        enabled: u,
        initialBody: U?.body,
        prUrl: G
      }, G) : null
    }), e[341] = G, e[342] = U?.body, e[343] = u, e[344] = kn.hasRenderedDescriptionView, e[345] = kn.showDescriptionView, e[346] = es) : es = e[346], e[347] !== Yo || e[348] !== Pi || e[349] !== G || e[350] !== p || e[351] !== mi.handleRetryChecks || e[352] !== kn.hasRenderedCiView || e[353] !== kn.showCiView ? (Si = kn.hasRenderedCiView && pq("div", {
      "aria-label": "Checks",
      className: `pr-tab-view-panel ${{
        0: {
          className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-b3r6kr"
        },
        1: {
          className: "glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-b3r6kr glass-1s85apg"
        }
      }[!kn.showCiView << 0].className ?? ""}`,
      hidden: !kn.showCiView,
      role: "tabpanel",
      children: Yo && G ? pq(P8s, {
        errorKind: j$i(Yo),
        isRetrying: Pi.isLoading,
        onRetry: mi.handleRetryChecks,
        prUrl: G,
        tabKind: "checks"
      }) : pq(J1T, {
        agentReference: p,
        checksState: Pi,
        enabled: kn.hasRenderedCiView,
        prUrl: G,
        variant: "pr-tab"
      }, p.header.id)
    }), e[347] = Yo, e[348] = Pi, e[349] = G, e[350] = p, e[351] = mi.handleRetryChecks, e[352] = kn.hasRenderedCiView, e[353] = kn.showCiView, e[354] = Si) : Si = e[354], e[355] !== nc || e[356] !== Gn || e[357] !== G || e[358] !== mi.handleRetryCommits || e[359] !== kn.hasRenderedCommitsView || e[360] !== kn.showCommitsView ? (Bs = kn.hasRenderedCommitsView && pq("div", {
      "aria-label": "Commits",
      className: `pr-tab-view-panel ${{
        0: {
          className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-b3r6kr"
        },
        1: {
          className: "glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-b3r6kr glass-1s85apg"
        }
      }[!kn.showCommitsView << 0].className ?? ""}`,
      hidden: !kn.showCommitsView,
      role: "tabpanel",
      children: nc && G ? pq(P8s, {
        errorKind: j$i(nc),
        isRetrying: Gn.isLoading || Gn.isRefreshing,
        onRetry: mi.handleRetryCommits,
        prUrl: G,
        tabKind: "commits"
      }) : pq(mST, {
        commitsState: Gn,
        prUrl: G
      })
    }), e[355] = nc, e[356] = Gn, e[357] = G, e[358] = mi.handleRetryCommits, e[359] = kn.hasRenderedCommitsView, e[360] = kn.showCommitsView, e[361] = Bs) : Bs = e[361], Cr = kn.hasRenderedReviewsView && pq("div", {
      "aria-label": "Reviews",
      className: `pr-tab-view-panel ${{
        0: {
          className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-b3r6kr"
        },
        1: {
          className: "glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-b3r6kr glass-1s85apg"
        }
      }[!kn.showReviewsView << 0].className ?? ""}`,
      hidden: !kn.showReviewsView,
      role: "tabpanel",
      children: cr && G ? pq(P8s, {
        errorKind: j$i(cr),
        isRetrying: Pn.timeline.isLoading || Pn.timeline.isRefreshing || Pn.discussions.isLoading || Pn.discussions.isRefreshing,
        onRetry: mi.handleRetryReviews,
        prUrl: G,
        tabKind: "reviews"
      }) : pq(bkT, {
        commits: Gn.commits,
        commitsIsLoading: Gn.isLoading,
        currentUserLogins: Pn.currentUserLogins,
        discussions: Pn.discussions,
        pullRequestState: U,
        reviewThreadActions: Pn.reviewThreadActions,
        requestedReviewers: Te.requestedReviewers,
        timeline: Pn.timeline
      })
    }), e[226] = fe, e[227] = Yo, e[228] = Pi, e[229] = nc, e[230] = Gn, e[231] = ct, e[232] = Tn, e[233] = M, e[234] = me, e[235] = en, e[236] = on, e[237] = Xt, e[238] = He, e[239] = gn, e[240] = ye, e[241] = G, e[242] = p, e[243] = ae, e[244] = nr, e[245] = ce.chrome, e[246] = ce.hiddenCount, e[247] = ce.resetFilters, e[248] = ce.visibleDiffs, e[249] = U, e[250] = $s, e[251] = n, e[252] = t.repoPath, e[253] = t.repoUrl, e[254] = N, e[255] = io, e[256] = mi.handleRetryChecks, e[257] = mi.handleRetryCommits, e[258] = mi.handleRetryReviews, e[259] = De, e[260] = tn, e[261] = Pn.currentUserLogins, e[262] = Pn.discussions, e[263] = Pn.reviewThreadActions, e[264] = Pn.timeline, e[265] = y, e[266] = u, e[267] = Te.requestedReviewers, e[268] = kn.hasRenderedCiView, e[269] = kn.hasRenderedCommitsView, e[270] = kn.hasRenderedDescriptionView, e[271] = kn.hasRenderedReviewsView, e[272] = kn.showCiView, e[273] = kn.showCommitsView, e[274] = kn.showDescriptionView, e[275] = kn.showDiffsView, e[276] = kn.showReviewsView, e[277] = ge, e[278] = wo, e[279] = bl, e[280] = hl, e[281] = Fi, e[282] = Kn, e[283] = dr, e[284] = Gr, e[285] = es, e[286] = Si, e[287] = Bs, e[288] = Cr, e[289] = Hr;
  } else wo = e[278], bl = e[279], hl = e[280], Fi = e[281], Kn = e[282], dr = e[283], Gr = e[284], es = e[285], Si = e[286], Bs = e[287], Cr = e[288], Hr = e[289];
  let Us;
  e[362] === Symbol.for("react.memo_cache_sentinel") ? (Us = pq(UL_, {}), e[362] = Us) : Us = e[362];
  let _o;
  e[363] !== bl || e[364] !== hl || e[365] !== Fi || e[366] !== Kn || e[367] !== dr || e[368] !== Gr || e[369] !== es || e[370] !== Si || e[371] !== Bs || e[372] !== Cr ? (_o = qTT("div", {
    "data-component": bl,
    className: hl,
    children: [Fi, Kn, dr, Gr, es, Si, Bs, Cr, Us]
  }), e[363] = bl, e[364] = hl, e[365] = Fi, e[366] = Kn, e[367] = dr, e[368] = Gr, e[369] = es, e[370] = Si, e[371] = Bs, e[372] = Cr, e[373] = _o) : _o = e[373];
  let Li;
  return e[374] !== wo || e[375] !== Hr || e[376] !== _o ? (Li = pq(wo, {
    value: Hr,
    children: _o
  }), e[374] = wo, e[375] = Hr, e[376] = _o, e[377] = Li) : Li = e[377], Li;
}
function VTT(t) {
  return !t;
}
function KTT(t) {
  return t + 1;
}
function YTT(t) {
  return t.editorPanelVisible;
}
var KRc,
  YRc,
  XRc,
  XTT = L({
    "pr-tab-content.react.js"() {
      "use strict";

      E(), Rt(), Ime(), Ome(), Ss(), jc(), Bm(), k1(), pu(), $2t(), Uk(), F0(), DO_(), S_T(), I_T(), Yn(), M_T(), eQ(), JX(), Q6s(), Ame(), FDe(), l_(), rST(), CL_(), qL_(), IL_(), Xg(), L7e(), lST(), X$i(), mcc(), XN_(), tK(), SST(), wST(), iIc(), j3_(), _Xe(), EST(), s4_(), CkT(), bHi(), $kT(), tTT(), BIc(), sTT(), lTT(), z3_(), pTT(), STT(), qIc(), ETT(), FTT(), $TT(), KRc = 220, YRc = 180, XRc = 460;
    }
  });