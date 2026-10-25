function OwT(t) {
  const e = zUs(11),
    {
      diff: n
    } = t;
  if (n.additions === 0 && n.deletions === 0) {
    let a;
    return e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = q7e("span", {
      "aria-hidden": !0,
      className: "glass-3nfvp2 glass-6s0dn4 glass-13a6bvl glass-11twubx glass-ozd9t4 glass-1wm8ruf glass-ss6m8b glass-spwq11"
    }), e[0] = a) : a = e[0], a;
  }
  let i;
  e[1] !== n ? (i = FwT(n), e[1] = n, e[2] = i) : i = e[2];
  let r;
  e[3] !== n.additions ? (r = n.additions > 0 ? YBn("span", {
    "data-tone": "add",
    className: "glass-t1zr94",
    children: ["+", n.additions]
  }) : null, e[3] = n.additions, e[4] = r) : r = e[4];
  let s;
  e[5] !== n.deletions ? (s = n.deletions > 0 ? YBn("span", {
    "data-tone": "delete",
    className: "glass-r243le",
    children: ["-", n.deletions]
  }) : null, e[5] = n.deletions, e[6] = s) : s = e[6];
  let o;
  return e[7] !== i || e[8] !== r || e[9] !== s ? (o = YBn("span", {
    "aria-label": i,
    className: "glass-3nfvp2 glass-6s0dn4 glass-13a6bvl glass-11twubx glass-ozd9t4 glass-1wm8ruf glass-ss6m8b glass-spwq11",
    children: [r, s]
  }), e[7] = i, e[8] = r, e[9] = s, e[10] = o) : o = e[10], o;
}
function FwT(t) {
  const e = [];
  return t.additions > 0 && e.push(`${t.additions} addition${t.additions === 1 ? "" : "s"}`), t.deletions > 0 && e.push(`${t.deletions} deletion${t.deletions === 1 ? "" : "s"}`), e.join(", ");
}
var Q4_,
  Z4_,
  BwT = L({
    "pr-changes-tab-tooltip.react.js"() {
      "use strict";

      E(), Rt(), PRc(), _Xe(), Q4_ = 5, Z4_ = {
        tooltipSurface: {
          k7Eaqz: "glass-p0j79q",
          $$css: !0
        }
      };
    }
  });
function UwT(t) {
  const e = new Map();
  for (const i of t) {
    const r = i.isResolved && !i.isOutdated;
    for (const s of i.comments) {
      const o = s.authorLogin?.trim();
      if (!o) continue;
      const a = o.toLowerCase(),
        l = e.get(a) ?? {
          displayLogin: o,
          authorName: void 0,
          avatarUrl: void 0,
          resolved: 0,
          total: 0
        };
      if (l.total += 1, r && (l.resolved += 1), !l.authorName) {
        const c = s.authorName?.trim();
        c && (l.authorName = c);
      }
      !l.avatarUrl && s.avatarUrl && (l.avatarUrl = s.avatarUrl), e.set(a, l);
    }
  }
  const n = [];
  for (const i of e.values()) i.resolved >= i.total || n.push({
    authorLogin: i.displayLogin,
    authorName: i.authorName,
    avatarUrl: i.avatarUrl,
    resolvedCount: i.resolved,
    totalCount: i.total
  });
  return n.sort((i, r) => {
    const s = i.totalCount - i.resolvedCount;
    return r.totalCount - r.resolvedCount - s || i.authorLogin.localeCompare(r.authorLogin);
  }), n;
}
var jwT = L({
  "pr-unresolved-comment-tallies.js"() {
    "use strict";

    E();
  }
});
import { c as $wT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as AL, jsxs as Wht } from "./react-runtime/react/esm-jsx-runtime-production.js";
function J4_() {
  const {
    shouldShowCiTab: t,
    shouldShowCommitsTab: e,
    shouldShowDescriptionTab: n,
    shouldShowReviewsTab: i
  } = _Hi();
  return n || t || e || i;
}
function HwT() {
  const t = $wT(113),
    {
      checksTabStatus: e,
      ciChecks: n,
      commitsState: i,
      editorPanelAnalytics: r,
      isPrStateLoading: s,
      metadataFetchEnabled: o,
      onSelectCiView: a,
      onSelectCommitsView: l,
      onSelectDescriptionView: c,
      onSelectDiffsView: u,
      onSelectReviewsView: d,
      prState: h,
      reviewsActivity: p,
      reviewsChrome: f,
      shouldShowCiTab: g,
      shouldShowCommitsTab: _,
      shouldShowDescriptionTab: b,
      shouldShowReviewsTab: y,
      subview: S
    } = _Hi();
  h?.diffs;
  let k;
  t[0] !== h?.diffs ? (k = h?.diffs ?? [], t[0] = h?.diffs, t[1] = k) : k = t[1];
  const w = k;
  let T;
  t[2] !== r || t[3] !== u ? (T = () => {
    wN(r, {
      controlGroup: "view_toggle",
      actionSource: "button",
      action: "select_changes"
    }), u();
  }, t[2] = r, t[3] = u, t[4] = T) : T = t[4];
  const I = T;
  let A;
  t[5] !== r || t[6] !== c ? (A = () => {
    wN(r, {
      controlGroup: "view_toggle",
      actionSource: "button",
      action: "select_description"
    }), c();
  }, t[5] = r, t[6] = c, t[7] = A) : A = t[7];
  const P = A;
  let M;
  t[8] !== r || t[9] !== a ? (M = () => {
    wN(r, {
      controlGroup: "view_toggle",
      actionSource: "button",
      action: "select_checks"
    }), a();
  }, t[8] = r, t[9] = a, t[10] = M) : M = t[10];
  const N = M;
  let O;
  t[11] !== r || t[12] !== l ? (O = () => {
    wN(r, {
      controlGroup: "view_toggle",
      actionSource: "button",
      action: "select_commits"
    }), l();
  }, t[11] = r, t[12] = l, t[13] = O) : O = t[13];
  const U = O;
  let j;
  t[14] !== r || t[15] !== d ? (j = () => {
    wN(r, {
      controlGroup: "view_toggle",
      actionSource: "button",
      action: "select_reviews"
    }), d();
  }, t[14] = r, t[15] = d, t[16] = j) : j = t[16];
  const $ = j,
    H = f.reviewers,
    W = f.requestedReviewers,
    z = H.length > 0 || W.length > 0;
  let K;
  t[17] !== w ? (K = w.flatMap(GwT), t[17] = w, t[18] = K) : K = t[18];
  const G = K,
    Y = h?.prUrl;
  let Q;
  t[19] !== w.length || t[20] !== z || t[21] !== o || t[22] !== h?.prUrl || t[23] !== y ? (Q = y && (z || w.length > 0) && o && !!h?.prUrl?.trim(), t[19] = w.length, t[20] = z, t[21] = o, t[22] = h?.prUrl, t[23] = y, t[24] = Q) : Q = t[24];
  let X;
  t[25] !== G || t[26] !== Y || t[27] !== Q ? (X = {
    prUrl: Y,
    paths: G,
    enabled: Q
  }, t[25] = G, t[26] = Y, t[27] = Q, t[28] = X) : X = t[28];
  const ee = sD_(X);
  let te;
  t[29] !== ee ? (te = uuT(ee), t[29] = ee, t[30] = te) : te = t[30];
  const ie = te;
  let re;
  e: {
    if (!p.hasSettledInitialFetch) {
      re = void 0;
      break e;
    }
    let He;
    t[31] !== p.discussions.threads ? (He = UwT(p.discussions.threads), t[31] = p.discussions.threads, t[32] = He) : He = t[32], re = He;
  }
  const se = re,
    oe = J4_(),
    le = i.commits.length,
    ce = h?.commitCount,
    ae = le > 0 ? le : typeof ce == "number" && ce > 0 ? ce : void 0,
    de = ae === void 0 && (s || i.isLoading);
  let ue;
  t[33] !== de || t[34] !== i.hasNextPage || t[35] !== ae || t[36] !== le ? (ue = de ? AL($4_, {}) : ae !== void 0 ? AL("span", {
    className: "glass-1e4uaio glass-11wthnw glass-20ajya glass-uxw1ft glass-ss6m8b",
    children: le > 0 && i.hasNextPage ? `${le}+` : ae
  }) : null, t[33] = de, t[34] = i.hasNextPage, t[35] = ae, t[36] = le, t[37] = ue) : ue = t[37];
  const pe = ue,
    me = f.reviewCount;
  let fe;
  t[38] !== me ? (fe = me > 0 ? AL("span", {
    className: "glass-1e4uaio glass-11wthnw glass-20ajya glass-uxw1ft glass-ss6m8b",
    children: me
  }) : null, t[38] = me, t[39] = fe) : fe = t[39];
  const be = fe;
  let ge;
  t[40] !== f.reviewDecision ? (ge = EuT(f.reviewDecision), t[40] = f.reviewDecision, t[41] = ge) : ge = t[41];
  const _e = ge;
  let Ee;
  t[42] !== _e ? (Ee = _e === "success" ? AL("span", {
    "data-status": "success",
    className: "glass-78zum5 glass-6s0dn4 glass-1w5rjie",
    children: AL($t, {
      name: "check",
      size: "sm"
    })
  }) : _e === "failure" ? AL("span", {
    "data-status": "failure",
    className: "glass-78zum5 glass-6s0dn4 glass-1jh5svw",
    children: AL($t, {
      name: "x",
      size: "sm"
    })
  }) : _e === "pending" ? AL("span", {
    "aria-label": "Review required",
    "data-status": "pending",
    className: "glass-78zum5 glass-6s0dn4 glass-4b2ntj glass-l56j7k glass-smyaan glass-1kpxq89",
    children: AL("span", {
      "aria-hidden": !0,
      className: "glass-1rg5ohu glass-1ftt334 glass-1ycjhwn glass-1sm1yea glass-twfq29"
    })
  }) : null, t[42] = _e, t[43] = Ee) : Ee = t[43];
  const ye = Ee;
  let Te;
  e: {
    const He = H;
    if (He.length === 0) {
      Te = null;
      break e;
    }
    let Ne, tt, ot, gt;
    if (t[44] !== He) {
      const bt = He.slice(0, 3);
      Ne = He.length - bt.length, tt = !0, ot = "glass-3nfvp2 glass-6s0dn4 glass-2lah0s glass-1hshjfz", gt = bt.map(WwT), t[44] = He, t[45] = Ne, t[46] = tt, t[47] = ot, t[48] = gt;
    } else Ne = t[45], tt = t[46], ot = t[47], gt = t[48];
    let pt;
    t[49] !== Ne ? (pt = Ne > 0 && Wht("span", {
      title: `${Ne} more reviewer${Ne === 1 ? "" : "s"}`,
      className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-1i4c3av glass-b3r6kr glass-x83zyx glass-18d0r48 glass-1xsqp64 glass-iy17q3 glass-o5v014 glass-1f03o69 glass-jbqb8w glass-1e4uaio glass-14atkfc glass-euugli glass-t7dq6l glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-c342km glass-ng3xce glass-a5n6uc glass-vwhms9 glass-20ajya",
      children: ["+", Ne]
    }), t[49] = Ne, t[50] = pt) : pt = t[50];
    let mt;
    t[51] !== tt || t[52] !== ot || t[53] !== gt || t[54] !== pt ? (mt = Wht("span", {
      "aria-hidden": tt,
      className: ot,
      children: [gt, pt]
    }), t[51] = tt, t[52] = ot, t[53] = gt, t[54] = pt, t[55] = mt) : mt = t[55], Te = mt;
  }
  const Ce = Te,
    De = h?.diffs?.length ?? 0,
    Re = !s;
  let Me;
  t[56] !== Re || t[57] !== De ? (Me = Re ? De > 0 ? AL("span", {
    className: "glass-1e4uaio glass-11wthnw glass-20ajya glass-uxw1ft glass-ss6m8b",
    children: De
  }) : null : AL($4_, {}), t[56] = Re, t[57] = De, t[58] = Me) : Me = t[58];
  const Fe = Me;
  let we, $e, Le, qe;
  t[59] !== e || t[60] !== n.isLoading ? ({
    label: $e,
    indicator: we
  } = G4_({
    isLoading: n.isLoading,
    checkStatus: e
  }), Le = rwT(e), qe = swT($e, Le), t[59] = e, t[60] = n.isLoading, t[61] = we, t[62] = $e, t[63] = Le, t[64] = qe) : (we = t[61], $e = t[62], Le = t[63], qe = t[64]);
  const Ue = qe;
  let Pe;
  t[65] !== Le ? (Pe = Le !== void 0 ? AL("span", {
    className: "glass-1e4uaio glass-11wthnw glass-20ajya glass-uxw1ft glass-ss6m8b",
    children: Le
  }) : null, t[65] = Le, t[66] = Pe) : Pe = t[66];
  const Oe = Pe;
  if (!oe) return null;
  let Je;
  t[67] === Symbol.for("react.memo_cache_sentinel") ? (Je = AL(EHi, {
    children: "Changes"
  }), t[67] = Je) : Je = t[67];
  let it;
  t[68] !== Fe ? (it = Wht("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-euugli",
    children: [Je, Fe]
  }), t[68] = Fe, t[69] = it) : it = t[69];
  let rt;
  t[70] !== I || t[71] !== it ? (rt = AL(lC.Item, {
    onClick: I,
    rootStyle: din.viewTab,
    value: "diffs",
    children: it
  }), t[70] = I, t[71] = it, t[72] = rt) : rt = t[72];
  let Ke;
  t[73] !== w || t[74] !== rt ? (Ke = AL(MwT, {
    diffs: w,
    children: rt
  }), t[73] = w, t[74] = rt, t[75] = Ke) : Ke = t[75];
  let nt;
  t[76] !== P || t[77] !== b ? (nt = b && AL(lC.Item, {
    onClick: P,
    rootStyle: din.viewTab,
    value: "description",
    children: AL("span", {
      className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-euugli",
      children: AL(EHi, {
        children: "Description"
      })
    })
  }), t[76] = P, t[77] = b, t[78] = nt) : nt = t[78];
  let ze;
  t[79] !== pe || t[80] !== U || t[81] !== _ ? (ze = _ && AL(lC.Item, {
    onClick: U,
    rootStyle: din.viewTab,
    value: "commits",
    children: Wht("span", {
      className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-euugli",
      children: [AL(EHi, {
        children: "Commits"
      }), pe]
    })
  }), t[79] = pe, t[80] = U, t[81] = _, t[82] = ze) : ze = t[82];
  let ct;
  t[83] !== Ue || t[84] !== we || t[85] !== $e || t[86] !== e || t[87] !== n.isLoading || t[88] !== Oe || t[89] !== N || t[90] !== g ? (ct = g && AL(vwT, {
    checkStatus: e,
    isLoading: n.isLoading,
    children: AL(lC.Item, {
      "aria-label": Ue,
      onClick: N,
      rootStyle: din.viewTab,
      value: "ci",
      children: Wht("span", {
        className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-euugli",
        children: [AL(hwT, {
          indicator: we,
          checkStatus: e
        }), Wht("span", {
          className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-euugli",
          children: [AL(EHi, {
            children: $e
          }), Oe]
        })]
      })
    })
  }), t[83] = Ue, t[84] = we, t[85] = $e, t[86] = e, t[87] = n.isLoading, t[88] = Oe, t[89] = N, t[90] = g, t[91] = ct) : ct = t[91];
  let ht;
  t[92] !== $ || t[93] !== h?.authorLogin || t[94] !== h?.prUrl || t[95] !== Ce || t[96] !== be || t[97] !== ye || t[98] !== ie || t[99] !== W || t[100] !== se || t[101] !== y || t[102] !== H ? (ht = y && AL(ywT, {
    authorLogin: h?.authorLogin,
    codeownerHandles: ie,
    prUrl: h?.prUrl,
    requestedReviewers: W,
    reviewers: H,
    unresolvedComments: se,
    children: AL(lC.Item, {
      onClick: $,
      rootStyle: din.viewTab,
      value: "reviews",
      children: Wht("span", {
        className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-euugli",
        children: [ye, Wht("span", {
          className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-euugli",
          children: [AL(EHi, {
            children: "Reviews"
          }), be, Ce]
        })]
      })
    })
  }), t[92] = $, t[93] = h?.authorLogin, t[94] = h?.prUrl, t[95] = Ce, t[96] = be, t[97] = ye, t[98] = ie, t[99] = W, t[100] = se, t[101] = y, t[102] = H, t[103] = ht) : ht = t[103];
  let xe;
  t[104] !== Ke || t[105] !== nt || t[106] !== ze || t[107] !== ct || t[108] !== ht ? (xe = Wht(lC.List, {
    "aria-label": "Pull Request View",
    rootStyle: din.tabs,
    children: [Ke, nt, ze, ct, ht]
  }), t[104] = Ke, t[105] = nt, t[106] = ze, t[107] = ct, t[108] = ht, t[109] = xe) : xe = t[109];
  let lt;
  return t[110] !== S || t[111] !== xe ? (lt = AL(lC.Root, {
    value: S,
    children: xe
  }), t[110] = S, t[111] = xe, t[112] = lt) : lt = t[112], lt;
}
function WwT(t, e) {
  const n = j7e({
    login: t.login,
    name: t.name
  });
  return AL("span", {
    "data-state": t.state ?? void 0,
    title: n,
    ...{
      0: {
        className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-6jxa94 glass-1v9usgg glass-1i4c3av glass-b3r6kr glass-i07v4r glass-x83zyx glass-18d0r48 glass-1xsqp64 glass-iy17q3 glass-4b2ntj glass-vwhms9 glass-1yl5bsf glass-o5v014 glass-mkeg23 glass-1y0btm7 glass-1f03o69 glass-11yfylt"
      },
      2: {
        className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-6jxa94 glass-1v9usgg glass-1i4c3av glass-b3r6kr glass-i07v4r glass-x83zyx glass-18d0r48 glass-1xsqp64 glass-iy17q3 glass-4b2ntj glass-vwhms9 glass-1yl5bsf glass-o5v014 glass-mkeg23 glass-1y0btm7 glass-1f03o69 glass-j3b58b"
      },
      1: {
        className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-6jxa94 glass-1v9usgg glass-1i4c3av glass-b3r6kr glass-i07v4r glass-x83zyx glass-18d0r48 glass-1xsqp64 glass-iy17q3 glass-4b2ntj glass-vwhms9 glass-1yl5bsf glass-o5v014 glass-mkeg23 glass-1y0btm7 glass-1f03o69 glass-11yfylt glass-1w4j9qf"
      },
      3: {
        className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-6jxa94 glass-1v9usgg glass-1i4c3av glass-b3r6kr glass-i07v4r glass-x83zyx glass-18d0r48 glass-1xsqp64 glass-iy17q3 glass-4b2ntj glass-vwhms9 glass-1yl5bsf glass-o5v014 glass-mkeg23 glass-1y0btm7 glass-1f03o69 glass-j3b58b glass-1w4j9qf"
      }
    }[(e === 0) << 1 | (t.state === "CHANGES_REQUESTED") << 0],
    style: t.avatarUrl ? {
      backgroundImage: `url(${JSON.stringify(t.avatarUrl)})`
    } : void 0,
    children: t.avatarUrl ? null : n.slice(0, 1).toUpperCase()
  }, t.login);
}
function GwT(t) {
  return b8s(t);
}
var din,
  qwT = L({
    "pr-tab-subview-tabs.react.js"() {
      "use strict";

      E(), Rt(), rIc(), iwT(), L7e(), q4_(), pwT(), _wT(), xwT(), y8s(), CXe(), BwT(), jIc(), WIc(), bHi(), ERc(), jwT(), din = {
        tabs: {
          k1xSpc: "glass-78zum5",
          kGNEyG: "glass-6s0dn4",
          kOIVth: "glass-11twubx",
          kVQacm: "glass-1rea2x4",
          kmuXW: "glass-2lah0s",
          ks0D6T: "glass-1x1rfll",
          koQZXg: "glass-j3b58b",
          kLKAdn: "glass-f6zju3",
          kGO01o: "glass-cnij5n",
          $$css: !0
        },
        viewTab: {
          kB7OPa: "glass-9f619",
          kZKoxP: "glass-t7dq6l",
          kAzted: "glass-3zvfii",
          kLKAdn: "glass-493x5y",
          kpe85a: "glass-1pmtzvq",
          kGO01o: "glass-b6dno7",
          kE3dHu: "glass-pz00r",
          kMzoRj: "glass-mkeg23",
          ksu8eU: "glass-1y0btm7",
          kVAM5u: "glass-9r1u3d",
          kIyJzY: "glass-7pq1vu glass-sagj69",
          kWkggS: "glass-jbqb8w glass-6nap38 glass-1yel33n glass-1q1vcy0 glass-3n1nxe glass-1128jl3",
          kMwMTN: "glass-4b2ntj glass-1dsx48b glass-oparuf glass-1gfq6vl glass-ka0y2f glass-1o7bkmf",
          $$css: !0
        }
      };
    }
  });
import { c as zwT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as aQ, jsxs as DRc, Fragment as VwT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function KwT(t) {
  const e = zwT(34),
    {
      canEditTitle: n,
      hasCopiedPrUrl: i,
      onAddToChat: r,
      onCopyPrUrl: s,
      onOpenPullRequestTitle: o,
      prNumber: a,
      pullRequestTitleHref: l,
      title: c,
      titleEditing: u,
      editPrTitleShortcut: d
    } = t,
    h = n === void 0 ? !0 : n,
    {
      beginEditPullRequestTitle: p,
      handleRenameBlur: f,
      handleRenameChange: g,
      handleRenameFocus: _,
      handleRenameKeyDown: b,
      isRenamingPullRequestTitle: y,
      isSavingPullRequestTitle: S,
      renameInputRef: k,
      renameValue: w,
      stopRenameEventPropagation: T
    } = u;
  let I;
  e[0] !== o ? (I = K => {
    K.button === 1 && o(K);
  }, e[0] = o, e[1] = I) : I = e[1];
  const A = I;
  let P;
  e[2] !== A || e[3] !== o || e[4] !== a || e[5] !== l || e[6] !== c ? (P = c === void 0 ? aQ("span", {
    "aria-hidden": !0,
    "data-component": "pr-title-static",
    className: "glass-3nfvp2 glass-1pha0wt glass-11twubx glass-euugli glass-1u4bug8 glass-dt55o3 glass-1wd3ewq glass-11wthnw glass-1ja60sm glass-1hl2dhg",
    children: aQ(Jt, {
      rootStyle: lDt.titleText,
      size: "xl",
      weight: "regular",
      children: aQ(ewT, {})
    })
  }) : l ? DRc("a", {
    "data-component": "pr-title-link",
    href: l,
    onAuxClick: A,
    onClick: o,
    rel: "noopener noreferrer",
    target: "_blank",
    className: "glass-3nfvp2 glass-1pha0wt glass-11twubx glass-euugli glass-1u4bug8 glass-dt55o3 glass-1wd3ewq glass-11wthnw glass-1ja60sm glass-1hl2dhg",
    children: [aQ(Jt, {
      rootStyle: lDt.titleText,
      size: "xl",
      weight: "regular",
      children: c
    }), a && DRc(Jt, {
      rootStyle: lDt.titleNumber,
      size: "xl",
      children: ["#", a]
    })]
  }) : aQ("span", {
    "data-component": "pr-title-static",
    className: "glass-3nfvp2 glass-1pha0wt glass-11twubx glass-euugli glass-1u4bug8 glass-dt55o3 glass-1wd3ewq glass-11wthnw glass-1ja60sm glass-1hl2dhg",
    children: aQ(Jt, {
      rootStyle: lDt.titleText,
      size: "xl",
      weight: "regular",
      children: c
    })
  }), e[2] = A, e[3] = o, e[4] = a, e[5] = l, e[6] = c, e[7] = P) : P = e[7];
  const M = P,
    N = w ?? "";
  let O;
  e[8] !== f || e[9] !== g || e[10] !== _ || e[11] !== b || e[12] !== k || e[13] !== T || e[14] !== N ? (O = aQ("span", {
    "data-component": "pr-title-editor",
    className: "glass-3nfvp2 glass-1pha0wt glass-11twubx glass-dt55o3 glass-1wd3ewq glass-11wthnw glass-1ja60sm glass-1hl2dhg glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-euugli glass-148rcp1",
    children: aQ(Ski, {
      "aria-label": "Rename pull request title",
      onBlur: f,
      onChange: g,
      onClick: T,
      onFocus: _,
      onKeyDown: b,
      onMouseDown: T,
      ref: k,
      size: "xl",
      sizing: "fill",
      value: N,
      weight: "regular"
    })
  }), e[8] = f, e[9] = g, e[10] = _, e[11] = b, e[12] = k, e[13] = T, e[14] = N, e[15] = O) : O = e[15];
  const U = O;
  let j;
  e[16] !== i || e[17] !== s || e[18] !== l ? (j = l ? aQ(Cs, {
    content: aQ(to, {
      title: i ? "Copied!" : "Copy URL"
    }),
    placement: "bottom",
    children: aQ(s2e, {
      "aria-label": i ? "Copied PR URL" : "Copy PR URL",
      tone: "tertiary",
      icon: "copy",
      onPressedChange: K => {
        K && s();
      },
      pressed: i,
      pressedIcon: "check",
      rootStyle: lDt.iconAction,
      size: "md",
      iconSize: "base",
      variant: "text"
    })
  }) : null, e[16] = i, e[17] = s, e[18] = l, e[19] = j) : j = e[19];
  const $ = j;
  let H;
  e[20] !== p || e[21] !== h || e[22] !== d || e[23] !== S || e[24] !== l ? (H = l ? aQ(Cs, {
    content: aQ(to, {
      shortcut: d,
      title: "Edit pull request title"
    }),
    placement: "bottom",
    children: aQ(co, {
      "aria-label": "Edit pull request title",
      tone: "tertiary",
      disabled: S || !h,
      icon: "pencil",
      onClick: () => p(),
      rootStyle: lDt.iconAction,
      size: "md",
      iconSize: "base",
      variant: "text"
    })
  }) : null, e[20] = p, e[21] = h, e[22] = d, e[23] = S, e[24] = l, e[25] = H) : H = e[25];
  const W = H;
  let z;
  return e[26] !== $ || e[27] !== W || e[28] !== y || e[29] !== r || e[30] !== l || e[31] !== M || e[32] !== U ? (z = aQ("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-euugli glass-1k5org8 glass-1qaq26d glass-1lfpczk glass-t6xkjb",
    children: aQ("div", {
      className: "glass-78zum5 glass-6s0dn4 glass-euugli glass-1iyjqo2 glass-s83m0k glass-dl72j9",
      children: y ? U : DRc(VwT, {
        children: [M, l && r && aQ(Cs, {
          content: aQ(to, {
            title: "Add to Chat"
          }),
          placement: "bottom",
          children: aQ(co, {
            "aria-label": "Add pull request to chat",
            tone: "tertiary",
            icon: "plus",
            onClick: r,
            rootStyle: lDt.iconAction,
            size: "md",
            iconSize: "base",
            variant: "text"
          })
        }), $, W]
      })
    })
  }), e[26] = $, e[27] = W, e[28] = y, e[29] = r, e[30] = l, e[31] = M, e[32] = U, e[33] = z) : z = e[33], z;
}
var lDt,
  YwT = L({
    "pr-tab-title-row.react.js"() {
      "use strict";

      E(), Rt(), ERc(), lDt = {
        titleText: {
          kVQacm: "glass-b3r6kr",
          kg5iWk: "glass-lyipyv",
          khDVqt: "glass-uxw1ft",
          kMwMTN: "glass-1wd3ewq",
          $$css: !0
        },
        titleNumber: {
          kmuXW: "glass-2lah0s",
          kMwMTN: "glass-4b2ntj",
          k63SB2: "glass-20ajya",
          khDVqt: "glass-uxw1ft",
          kcqcaj: "glass-ss6m8b",
          $$css: !0
        },
        iconAction: {
          kmuXW: "glass-2lah0s",
          $$css: !0
        }
      };
    }
  });
async function XwT(t) {
  const e = t.prNumber ? `PR #${t.prNumber}` : "this PR";
  if ((await t.prettyDialogService.openDialog({
    title: `Unlink ${e} from this agent?`,
    message: "Cursor will stop tracking the pull request on this branch for this agent. The PR itself is not affected on GitHub.",
    primaryButton: {
      id: NRc,
      label: "Unlink"
    },
    cancelButton: {
      id: "cancel",
      label: "Cancel"
    },
    dialogKey: e9_
  })) !== NRc) return {
    kind: "cancelled"
  };
  try {
    return t.unlinkAssociatedBranch(t.repoPath, t.branchName), {
      kind: "success"
    };
  } catch (i) {
    return {
      kind: "failure",
      error: i
    };
  }
}
var e9_,
  NRc,
  QwT = L({
    "unlink-pull-request-flow.js"() {
      "use strict";

      E(), e9_ = "glass.pr.confirmUnlink", NRc = "unlink-pr";
    }
  });
import { c as ZwT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function JwT(t) {
  const e = ZwT(18);
  let n;
  e[0] !== t ? (n = t ? lI(t) : void 0, e[0] = t, e[1] = n) : n = e[1];
  const i = n,
    r = i?.provider === "origin" ? i : void 0,
    s = r?.owner,
    o = r?.repo,
    a = Qe(Ql),
    l = Qe(ts);
  let c;
  e[2] !== s || e[3] !== o ? (c = ["glass-origin-repo-merge-methods", s, o], e[2] = s, e[3] = o, e[4] = c) : c = e[4];
  let u;
  e[5] !== l || e[6] !== s || e[7] !== o ? (u = s !== void 0 && o !== void 0 && l.isAuthenticated(), e[5] = l, e[6] = s, e[7] = o, e[8] = u) : u = e[8];
  let d;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (d = rS(2), e[9] = d) : d = e[9];
  let h;
  e[10] !== a || e[11] !== s || e[12] !== o ? (h = async g => {
    const {
      signal: _
    } = g;
    if (s === void 0 || o === void 0) return;
    const y = await (await a.originClient()).getRepo(new Jxt({
      identifier: new Ic({
        org: s,
        name: o
      })
    }), {
      signal: _
    });
    if (y.repository !== void 0) return WuC(y.repository);
  }, e[10] = a, e[11] = s, e[12] = o, e[13] = h) : h = e[13];
  let p;
  return e[14] !== c || e[15] !== u || e[16] !== h ? (p = {
    queryKey: c,
    enabled: u,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: d,
    queryFn: h
  }, e[14] = c, e[15] = u, e[16] = h, e[17] = p) : p = e[17], em(p).data;
}
var eCT = L({
  "use-origin-repo-merge-methods.react.js"() {
    "use strict";

    E(), xh(), j$(), qle(), zo(), jc(), pf(), Rs(), Yn(), ltn();
  }
});
async function tCT(t) {
  return t.target.kind === "focused" ? t.action(t.focusedAgentReference) : dlt(t.agentRepository, t.target.agentId, t.action);
}
function nCT({
  useMergeQueue: t,
  result: e
}) {
  return e ? e.wasEnqueued : t;
}
function iCT({
  prUrl: t,
  prRepositoryService: e,
  refreshBranchState: n,
  refreshChecks: i,
  refreshFiles: r,
  refreshLifecycleStore: s
}) {
  if (i({
    skipCache: !0
  }), !t?.trim()) {
    n();
    return;
  }
  r(), S4_({
    prUrl: t,
    prRepositoryService: e,
    skipCache: !0
  }), s();
}
async function rCT({
  action: t,
  onFailure: e
}) {
  try {
    return await t();
  } catch (n) {
    try {
      e();
    } catch {}
    throw n;
  }
}
async function t9_({
  action: t,
  onFailure: e,
  surfaceFailure: n
}) {
  try {
    return await rCT({
      action: t,
      onFailure: e
    });
  } catch (i) {
    n(i);
    return;
  }
}
var sCT = L({
  "pr-tab-action-runner.js"() {
    "use strict";

    E(), OM(), FUs();
  }
});
async function oCT(t, e) {
  const n = Lp0({
    prNumbers: e,
    fromPullRequest: !0
  });
  return (await t.openDialog({
    title: n.title,
    message: n.description,
    primaryButton: {
      id: LRc,
      label: n.confirmLabel,
      type: "danger"
    },
    cancelButton: {
      id: "cancel",
      label: n.cancelLabel
    }
  })) === LRc;
}
var LRc,
  aCT = L({
    "remove-from-merge-queue-flow.js"() {
      "use strict";

      E(), fPn(), LRc = "remove-from-merge-queue";
    }
  });
import { useCallback as cDt, useMemo as hin, useRef as lCT, useState as ORc, useSyncExternalStore as cCT } from "./react-runtime/react/esm-index-production.js";