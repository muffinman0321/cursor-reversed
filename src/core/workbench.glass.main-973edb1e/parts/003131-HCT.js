function HCT(t) {
  const e = UCT(19),
    {
      prUrl: n,
      enabled: i
    } = t,
    r = Qe(_Me),
    {
      records: s
    } = u9_();
  let o, a, l, c;
  e[0] !== i || e[1] !== n || e[2] !== r ? (o = n?.trim(), a = i && !!o, c = em, l = h9_({
    prUrl: o ?? "",
    repositoryService: r
  }), e[0] = i, e[1] = n, e[2] = r, e[3] = o, e[4] = a, e[5] = l, e[6] = c) : (o = e[3], a = e[4], l = e[5], c = e[6]);
  const u = a ? p9_ : !1;
  let d;
  e[7] !== a || e[8] !== l || e[9] !== u ? (d = {
    ...l,
    enabled: a,
    staleTime: 0,
    refetchInterval: u,
    refetchIntervalInBackground: !1
  }, e[7] = a, e[8] = l, e[9] = u, e[10] = d) : d = e[10];
  const h = c(d, G1);
  let p;
  e[11] !== o || e[12] !== a || e[13] !== s ? (p = a && o !== void 0 ? bCT(n9_(s), o) ?? null : null, e[11] = o, e[12] = a, e[13] = s, e[14] = p) : p = e[14];
  const f = p,
    g = !a || h.isPending ? "pending" : h.data === void 0 ? "failed" : "answered";
  let _;
  return e[15] !== h.refetch || e[16] !== f || e[17] !== g ? (_ = {
    refetch: h.refetch,
    stack: f,
    status: g
  }, e[15] = h.refetch, e[16] = f, e[17] = g, e[18] = _) : _ = e[18], _;
}
var p9_,
  $Rc,
  m9_ = L({
    "use-pull-request-stack.react.js"() {
      "use strict";

      E(), xh(), bi(), nS(), Q4e(), pf(), Ame(), FDe(), i9_(), d9_(), Yn(), p9_ = 6e4, $Rc = 60 * 6e4;
    }
  });
function WCT(t, e) {
  const n = new Map(t.members.map(u => [ap(u.pullRequest.prUrl), u])),
    i = new Map(),
    r = new Map();
  for (const u of t.edges) {
    const d = ap(u.parentPrUrl),
      h = ap(u.childPrUrl);
    if (!n.has(d) || !n.has(h)) continue;
    const p = i.get(h) ?? [];
    p.push(d), i.set(h, p);
    for (const [f, g] of [[d, h], [h, d]]) {
      const _ = r.get(f) ?? [];
      _.push(g), r.set(f, _);
    }
  }
  const s = new Set(),
    o = [ap(e)];
  for (; o.length > 0;) {
    const u = o.pop();
    u === void 0 || s.has(u) || !n.has(u) || (s.add(u), o.push(...(r.get(u) ?? [])));
  }
  for (const u of [...n.keys()]) s.has(u) || (n.delete(u), i.delete(u));
  const a = new Map();
  for (const u of n.keys()) i.has(u) || a.set(u, 0);
  for (let u = 0; u < n.size; u++) {
    let d = !1;
    for (const h of n.keys()) {
      const p = i.get(h) ?? [],
        f = p.flatMap(g => {
          const _ = a.get(g);
          return _ === void 0 ? [] : [_];
        });
      if (p.length > 0 && f.length === p.length) {
        const g = Math.max(...f) + 1;
        a.get(h) !== g && (a.set(h, g), d = !0);
      }
    }
    if (!d) break;
  }
  const l = ap(e),
    c = t.members.filter(u => s.has(ap(u.pullRequest.prUrl))).map(u => {
      const d = ap(u.pullRequest.prUrl);
      return {
        member: u,
        depth: a.get(d) ?? 0,
        isCurrent: d === l
      };
    }).sort((u, d) => d.depth - u.depth || (d.member.position ?? 0) - (u.member.position ?? 0) || d.member.pullRequest.number - u.member.pullRequest.number || u.member.pullRequest.prUrl.localeCompare(d.member.pullRequest.prUrl));
  return {
    rows: c,
    currentIndex: c.findIndex(u => u.isCurrent)
  };
}
var GCT = L({
  "pull-request-stack-projection.js"() {
    "use strict";

    E(), nS();
  }
});
function qCT(t) {
  switch (t) {
    case "merged":
      return "MERGED";
    case "closed":
      return "CLOSED";
    case "draft":
    case "open":
    case "unknown":
      return "OPEN";
  }
}
function f9_({
  members: t,
  edges: e,
  stateOf: n
}) {
  const i = new Map(t.map(l => [ap(l.pullRequest.prUrl), l])),
    r = new Map(),
    s = new Map(),
    o = (l, c) => {
      let u = l;
      for (let d = 0; d < t.length && u !== void 0; d++) {
        if (u === c) return !0;
        u = r.get(u);
      }
      return !1;
    };
  for (const l of e) {
    const c = ap(l.parentPrUrl),
      u = ap(l.childPrUrl);
    !i.has(c) || !i.has(u) || r.has(u) || o(c, u) || (r.set(u, c), s.set(c, [...(s.get(c) ?? []), u]));
  }
  const a = l => i.get(l)?.pullRequest.number ?? 0;
  return t.map(l => {
    const c = ap(l.pullRequest.prUrl),
      u = n(l);
    return {
      member: l,
      state: u,
      node: {
        id: c,
        state: qCT(u),
        parentId: r.get(c) ?? null,
        childIds: c0T({
          childIds: s.get(c) ?? [],
          childIdsById: s,
          numberOf: a
        })
      }
    };
  });
}
var g9_ = L({
  "pr-stack-layout.js"() {
    "use strict";

    E(), SHi(), nS();
  }
});
import { c as zCT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function VCT(t) {
  const e = zCT(18),
    {
      prUrl: n,
      enabled: i
    } = t;
  let r;
  e[0] !== i || e[1] !== n ? (r = {
    prUrl: n,
    enabled: i
  }, e[0] = i, e[1] = n, e[2] = r) : r = e[2];
  const {
    stack: s,
    status: o,
    refetch: a
  } = HCT(r);
  let l;
  e[3] !== n || e[4] !== s ? (l = s !== null && n !== void 0 ? WCT(s, n).rows.map(YCT) : [], e[3] = n, e[4] = s, e[5] = l) : l = e[5];
  const c = l;
  let u;
  e[6] !== c ? (u = c.map(KCT), e[6] = c, e[7] = u) : u = e[7];
  const d = u,
    {
      statusKey: h,
      getPrLifecycle: p
    } = bW0(d);
  let f;
  e[8] !== p || e[9] !== c || e[10] !== s || e[11] !== h ? (f = RCs(s === null ? [] : f9_({
    members: c,
    edges: s.edges,
    stateOf: b => sme(p(b.pullRequest.prUrl)) ?? lVe(b.pullRequest) ?? "unknown"
  }), h), e[8] = p, e[9] = c, e[10] = s, e[11] = h, e[12] = f) : f = e[12];
  const g = f;
  let _;
  return e[13] !== g || e[14] !== a || e[15] !== s || e[16] !== o ? (_ = {
    layoutMembers: g,
    refetch: a,
    stack: s,
    status: o
  }, e[13] = g, e[14] = a, e[15] = s, e[16] = o, e[17] = _) : _ = e[17], _;
}
function KCT(t) {
  return t.pullRequest.prUrl;
}
function YCT(t) {
  return t.member;
}
var XCT = L({
  "use-pr-tab-stack.react.js"() {
    "use strict";

    E(), i7(), KV(), m9_(), GCT(), PCs(), g9_();
  }
});
import { c as QCT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as ZCT } from "./react-runtime/react/esm-index-production.js";
import { jsx as Gce, jsxs as AHi } from "./react-runtime/react/esm-jsx-runtime-production.js";
function JCT() {
  const t = QCT(207),
    {
      workspace: e,
      resolvedAgentReference: n,
      showPrTabForPrUrl: i
    } = _f(),
    {
      branchName: r,
      directPrUrl: s,
      editorPanelAnalytics: o,
      isPrStateLoading: a,
      isRefreshing: l,
      metadataFetchEnabled: c,
      onRefreshDiffs: u,
      prState: d,
      repoPath: h,
      tabPrStatusIcon: p,
      tabPrTitle: f
    } = _Hi(),
    g = Qe(eb),
    _ = Qe(Lc),
    b = Qe(Ql),
    y = Qe(fb),
    S = Qe(Pr),
    k = Qe($1),
    w = Qe(Sb),
    T = Qe(xYe),
    I = Qe(r0),
    A = Qe(el),
    P = Qe(Zr),
    M = n.header.source === "cloud";
  let N, O;
  t[0] !== s || t[1] !== d ? (N = aAv({
    directPrUrl: s,
    prState: d
  }), O = N === void 0 ? void 0 : z8l(N) ?? N, t[0] = s, t[1] = d, t[2] = N, t[3] = O) : (N = t[2], O = t[3]);
  const U = O,
    j = ZAt(N),
    $ = d?.title;
  let H;
  t[4] !== a || t[5] !== j || t[6] !== $ || t[7] !== f ? (H = Y0T({
    prStateTitle: $,
    lifecycleTitle: Q0T(j),
    tabPrTitle: f,
    isPrStateLoading: a
  }), t[4] = a, t[5] = j, t[6] = $, t[7] = f, t[8] = H) : H = t[8];
  const W = H,
    z = d?.title;
  let K;
  t[9] !== o || t[10] !== N || t[11] !== z ? (K = {
    currentTitle: z,
    editorPanelAnalytics: o,
    prUrl: N
  }, t[9] = o, t[10] = N, t[11] = z, t[12] = K) : K = t[12];
  const G = YkT(K),
    {
      beginEditPullRequestTitle: Y,
      isSavingPullRequestTitle: Q
    } = G,
    X = Op(Dtv),
    ee = !!d;
  let te;
  t[13] !== Y || t[14] !== ee ? (te = () => {
    ee && Y({
      actionSource: "keybinding",
      controlGroup: "secondary_action"
    });
  }, t[13] = Y, t[14] = ee, t[15] = te) : te = t[15], du("editPullRequestTitleRequested", te);
  let re;
  t[16] !== N || t[17] !== c ? (re = {
    prUrl: N,
    enabled: c
  }, t[16] = N, t[17] = c, t[18] = re) : re = t[18];
  const se = VCT(re);
  let oe;
  t[19] !== N || t[20] !== se ? (oe = e0T({
    prStack: se,
    prUrl: N
  }), t[19] = N, t[20] = se, t[21] = oe) : oe = t[21];
  const le = oe;
  let ce;
  t[22] !== le ? (ce = {
    stackMerge: le
  }, t[22] = le, t[23] = ce) : ce = t[23];
  const ae = uCT(ce),
    [de, ue] = ZCT(!1);
  let pe;
  t[24] !== y ? (pe = Bn => {
    const Hi = new Pt();
    return Hi.add(iUl(Bn)), Hi.add(y.onDidChange(Bn)), Hi;
  }, t[24] = y, t[25] = pe) : pe = t[25];
  const me = pe;
  let fe;
  t[26] !== y || t[27] !== S || t[28] !== N ? (fe = () => WkT({
    prUrl: N,
    adminSettingsService: y,
    experimentService: S
  }), t[26] = y, t[27] = S, t[28] = N, t[29] = fe) : fe = t[29];
  const ge = Lp(me, fe);
  let _e;
  t[30] !== w || t[31] !== A ? (_e = Bn => w.writeText(Bn).then(() => {
    A.notify({
      severity: ii.Info,
      message: "Copied branch name to clipboard",
      id: lm.copyBranchName
    });
  }), t[30] = w, t[31] = A, t[32] = _e) : _e = t[32];
  const Ee = _e;
  let ye;
  t[33] !== r || t[34] !== d?.branchName ? (ye = d?.branchName?.trim() || r, t[33] = r, t[34] = d?.branchName, t[35] = ye) : ye = t[35];
  const Te = ye;
  let Ce;
  t[36] !== d?.baseBranch ? (Ce = d?.baseBranch?.trim() || void 0, t[36] = d?.baseBranch, t[37] = Ce) : Ce = t[37];
  const De = Ce,
    Re = !!De && Te !== De;
  let Me;
  t[38] !== N || t[39] !== j || t[40] !== d || t[41] !== p ? (Me = d ? void 0 : X0T({
    lifecycle: j,
    tabPrStatusIcon: p,
    hasKnownPr: !!N
  }), t[38] = N, t[39] = j, t[40] = d, t[41] = p, t[42] = Me) : Me = t[42];
  const Fe = Me;
  let we;
  e: {
    if (d) {
      let vi;
      t[43] !== d ? (vi = Vxc(d), t[43] = d, t[44] = vi) : vi = t[44], we = vi;
      break e;
    }
    if (Fe === void 0) {
      we = null;
      break e;
    }
    const Bn = Fe === "branch" ? "" : N ?? "";
    let Hi;
    t[45] !== Te || t[46] !== Fe || t[47] !== Bn ? (Hi = Vxc({
      prUrl: Bn,
      branchName: Te,
      baseBranch: "",
      diffs: [],
      isDraft: Fe === "draft",
      isMerged: Fe === "merged",
      isClosed: Fe === "closed"
    }), t[45] = Te, t[46] = Fe, t[47] = Bn, t[48] = Hi) : Hi = t[48], we = Hi;
  }
  const $e = we,
    Le = !d && Fe === void 0 && a && !!N,
    Ue = !!N && a && !ae.shouldShowGithubPrAction && Fe !== "merged" && Fe !== "closed" && Fe !== "branch" && d?.isMerged !== !0 && d?.isClosed !== !0 ? Fe === "draft" || d?.isDraft === !0 ? v9_ : zdc : void 0,
    Pe = !!(l && !ae.isPrActionLoading && !ae.isLifecycleMenuMutationPending),
    [Oe, Je] = Yie(_9_);
  let it;
  t[49] !== N ? (it = sV(N), t[49] = N, t[50] = it) : it = t[50];
  const rt = it;
  let Ke;
  t[51] !== y || t[52] !== b || t[53] !== w || t[54] !== k || t[55] !== S || t[56] !== N || t[57] !== _ || t[58] !== A || t[59] !== Je ? (Ke = async () => {
    const Bn = N?.trim();
    if (Bn) try {
      await nEs({
        prUrl: Bn,
        aiService: b,
        adminSettingsService: y,
        experimentService: S,
        cloudEnvironmentTemplateService: k,
        clipboardService: w,
        onResolveError: Hi => {
          _.error("[PrTabHeader] Failed to resolve preferred PR URL for copy:", Hi);
        }
      }), A.notify({
        severity: ii.Info,
        message: "Copied pull request URL to clipboard",
        id: lm.copyPrUrl
      }), Je();
    } catch (Hi) {
      const vi = Hi;
      _.error("[PrTabHeader] Failed to copy PR URL:", vi);
    }
  }, t[51] = y, t[52] = b, t[53] = w, t[54] = k, t[55] = S, t[56] = N, t[57] = _, t[58] = A, t[59] = Je, t[60] = Ke) : Ke = t[60];
  const nt = Ke;
  let ze;
  t[61] !== y || t[62] !== b || t[63] !== P || t[64] !== k || t[65] !== o || t[66] !== S || t[67] !== _ || t[68] !== g ? (ze = async (Bn, Hi) => {
    const vi = Bn?.trim();
    if (!vi) {
      NU(o, {
        action: Hi,
        operationKind: "preferred_pr_url_open",
        outcome: "skipped",
        failureReason: "missing_pr_url"
      });
      return;
    }
    let nr = !1;
    try {
      await f6i({
        prUrl: vi,
        aiService: b,
        adminSettingsService: y,
        experimentService: S,
        cloudEnvironmentTemplateService: k,
        analyticsService: P,
        analyticsSource: "glass_pr_tab_header",
        preferStaleUserDestination: !0,
        openPullRequestUrl: async $i => {
          await g.open($i, {
            openExternal: !0
          });
        },
        onPreferredOpenError: $i => {
          nr = !0, _.error("[PrTabHeader] Failed to open preferred PR URL:", $i);
        }
      }), NU(o, {
        action: Hi,
        operationKind: "preferred_pr_url_open",
        outcome: "success",
        usedFallback: nr
      });
    } catch ($i) {
      const mi = $i;
      NU(o, {
        action: Hi,
        operationKind: "preferred_pr_url_open",
        outcome: "failure",
        failureReason: "exception",
        usedFallback: nr
      }), _.error("[PrTabHeader] Failed to open PR URL:", mi);
    }
  }, t[61] = y, t[62] = b, t[63] = P, t[64] = k, t[65] = o, t[66] = S, t[67] = _, t[68] = g, t[69] = ze) : ze = t[69];
  const ct = ze;
  let ht;
  t[70] !== o || t[71] !== nt ? (ht = () => {
    wN(o, {
      controlGroup: "secondary_action",
      actionSource: "button",
      action: "copy_pr_url"
    }), nt();
  }, t[70] = o, t[71] = nt, t[72] = ht) : ht = t[72];
  const xe = ht;
  let lt;
  t[73] !== o || t[74] !== N || t[75] !== ct ? (lt = async Bn => {
    Bn.preventDefault(), wN(o, {
      controlGroup: "secondary_action",
      actionSource: "button",
      action: "open_pull_request"
    }), await ct(N, "open_pull_request");
  }, t[73] = o, t[74] = N, t[75] = ct, t[76] = lt) : lt = t[76];
  const He = lt;
  let Ne;
  t[77] !== o || t[78] !== N || t[79] !== ct ? (Ne = async Bn => {
    Bn.preventDefault(), wN(o, {
      controlGroup: "secondary_action",
      actionSource: "button",
      action: "open_pr_in_github"
    }), await ct(N, "open_pr_in_github");
  }, t[77] = o, t[78] = N, t[79] = ct, t[80] = Ne) : Ne = t[80];
  const tt = Ne,
    ot = d?.branchName?.trim() || r?.trim(),
    gt = zl(n.composerDataHandle, eTT),
    pt = JDw({
      trackedGitRepos: gt,
      repoPath: h,
      branchName: ot
    });
  let mt;
  t[81] !== N || t[82] !== d?.prUrl ? (mt = N?.trim() || d?.prUrl?.trim(), t[81] = N, t[82] = d?.prUrl, t[83] = mt) : mt = t[83];
  const bt = !!mt,
    It = e3w({
      isCloudAgent: M,
      hasLinkedPr: bt,
      repoPath: h,
      branchName: ot,
      isAlreadyLinked: pt
    }),
    Et = t3w({
      isCloudAgent: M,
      hasLinkedPr: bt,
      repoPath: h,
      branchName: ot,
      isAlreadyLinked: pt
    });
  let Tt;
  t[84] !== o || t[85] !== ae.wrapLifecycleMenuPrAction || t[86] !== u || t[87] !== d || t[88] !== e ? (Tt = {
    workspace: e,
    prState: d,
    mutationDisabledReason: void 0,
    editorPanelAnalytics: o,
    wrapPrAction: ae.wrapLifecycleMenuPrAction,
    onAfterMutation: u
  }, t[84] = o, t[85] = ae.wrapLifecycleMenuPrAction, t[86] = u, t[87] = d, t[88] = e, t[89] = Tt) : Tt = t[89];
  const {
    canClosePr: Gt,
    canReopenPr: jt,
    handleClosePr: Ft,
    handleReopenPr: Wt
  } = gCT(Tt);
  let nn;
  t[90] !== ot || t[91] !== It || t[92] !== o || t[93] !== _ || t[94] !== rt || t[95] !== I || t[96] !== h || t[97] !== n ? (nn = async () => {
    if (!It || !h || !ot) return;
    wN(o, {
      controlGroup: "kebab_menu",
      actionSource: "menu_item",
      action: "unlink_pr"
    });
    const Bn = await XwT({
      prettyDialogService: I,
      unlinkAssociatedBranch: (Hi, vi) => n.unlinkAssociatedBranch(Hi, vi),
      repoPath: h,
      branchName: ot,
      prNumber: rt
    });
    if (Bn.kind === "cancelled") {
      NU(o, {
        action: "unlink_pr",
        operationKind: "local_association",
        outcome: "cancelled",
        failureReason: "user_cancelled"
      });
      return;
    }
    if (Bn.kind === "success") {
      NU(o, {
        action: "unlink_pr",
        operationKind: "local_association",
        outcome: "success"
      });
      return;
    }
    NU(o, {
      action: "unlink_pr",
      operationKind: "local_association",
      outcome: "failure",
      failureReason: "exception"
    }), _.error("[PrTabHeader] Failed to unlink PR:", Bn.error);
  }, t[90] = ot, t[91] = It, t[92] = o, t[93] = _, t[94] = rt, t[95] = I, t[96] = h, t[97] = n, t[98] = nn) : nn = t[98];
  const tn = nn;
  let gn;
  t[99] !== ot || t[100] !== Et || t[101] !== T || t[102] !== _ || t[103] !== rt || t[104] !== h || t[105] !== n ? (gn = async () => {
    if (!Et || !h || !ot) return;
    const Bn = await ZkT({
      dialogService: T,
      linkAssociatedBranch: (Hi, vi) => n.linkAssociatedBranch(Hi, vi),
      repoPath: h,
      branchName: ot,
      prNumber: rt
    });
    Bn.kind === "failure" && _.error("[PrTabHeader] Failed to link PR:", Bn.error);
  }, t[99] = ot, t[100] = Et, t[101] = T, t[102] = _, t[103] = rt, t[104] = h, t[105] = n, t[106] = gn) : gn = t[106];
  const Tn = gn;
  let In;
  t[107] !== Y ? (In = () => {
    Y({
      actionSource: "menu_item",
      controlGroup: "kebab_menu"
    });
  }, t[107] = Y, t[108] = In) : In = t[108];
  const en = In,
    wn = yb("glass_pr_tab_add_to_chat", N !== void 0),
    fn = C4_(e);
  let xn;
  t[109] !== nt ? (xn = () => {
    nt();
  }, t[109] = nt, t[110] = xn) : xn = t[110];
  const di = xn;
  let Vn;
  t[111] !== o || t[112] !== N || t[113] !== ct ? (Vn = () => {
    wN(o, {
      controlGroup: "kebab_menu",
      actionSource: "menu_item",
      action: "open_pull_request"
    }), ct(N, "open_pull_request");
  }, t[111] = o, t[112] = N, t[113] = ct, t[114] = Vn) : Vn = t[114];
  const Ti = Vn,
    hi = J4_(),
    Ai = hi ? !0 : void 0;
  let Ci;
  t[115] === Symbol.for("react.memo_cache_sentinel") ? (Ci = {
    0: {
      className: "glass-78zum5 glass-dt5ytf glass-2lah0s glass-11twubx glass-exx8yu glass-16b7oty glass-1xlntvz glass-yab65l glass-jbqb8w glass-so031l glass-1q0q8m5 glass-17fyfba"
    },
    1: {
      className: "glass-78zum5 glass-dt5ytf glass-2lah0s glass-11twubx glass-exx8yu glass-16b7oty glass-yab65l glass-jbqb8w glass-so031l glass-1q0q8m5 glass-17fyfba glass-cnij5n"
    }
  }, t[115] = Ci) : Ci = t[115];
  const un = Ci[!!hi << 0];
  let Ln;
  t[116] !== Le ? (Ln = Le ? Gce(J0T, {}) : void 0, t[116] = Le, t[117] = Ln) : Ln = t[117];
  let Jn;
  t[118] !== De || t[119] !== Te || t[120] !== Ee || t[121] !== Re || t[122] !== $e || t[123] !== Ln ? (Jn = Gce(XfT, {
    badge: $e,
    badgePlaceholder: Ln,
    baseBranchName: De,
    branchName: Te,
    compactBranchLabel: !0,
    copyText: Ee,
    showArrow: Re,
    showBadgeIcon: !1
  }), t[118] = De, t[119] = Te, t[120] = Ee, t[121] = Re, t[122] = $e, t[123] = Ln, t[124] = Jn) : Jn = t[124];
  let Pi;
  t[125] !== N || t[126] !== se || t[127] !== i ? (Pi = Gce(B0T, {
    onOpenPullRequest: i,
    prStack: se,
    prUrl: N
  }), t[125] = N, t[126] = se, t[127] = i, t[128] = Pi) : Pi = t[128];
  let Mi;
  t[129] !== Jn || t[130] !== Pi ? (Mi = AHi("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-euugli glass-1iyjqo2 glass-s83m0k glass-dl72j9",
    children: [Jn, Pi]
  }), t[129] = Jn, t[130] = Pi, t[131] = Mi) : Mi = t[131];
  let $n;
  t[132] !== Pe ? ($n = Pe && Gce("div", {
    "aria-label": "Refreshing Changes",
    className: "glass-78zum5 glass-6s0dn4 glass-4b2ntj",
    children: Gce(Ig, {
      indeterminate: !0,
      size: "xs",
      variant: "ring"
    })
  }), t[132] = Pe, t[133] = $n) : $n = t[133];
  let Nn;
  t[134] !== ae.lifecycleMenuMutationLoadingLabel || t[135] !== ae.showLifecyclePrActionLoading ? (Nn = ae.showLifecyclePrActionLoading && Gce("div", {
    "aria-label": "Updating pull request",
    className: "glass-78zum5 glass-6s0dn4 glass-4b2ntj",
    children: AHi("span", {
      className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx",
      children: [Gce(Ig, {
        indeterminate: !0,
        size: "xs",
        variant: "ring"
      }), ae.lifecycleMenuMutationLoadingLabel ?? "Updating..."]
    })
  }), t[134] = ae.lifecycleMenuMutationLoadingLabel, t[135] = ae.showLifecyclePrActionLoading, t[136] = Nn) : Nn = t[136];
  let Gn;
  t[137] !== Tn ? (Gn = () => void Tn(), t[137] = Tn, t[138] = Gn) : Gn = t[138];
  let Ei;
  t[139] !== tn ? (Ei = () => void tn(), t[139] = tn, t[140] = Ei) : Ei = t[140];
  let Pn;
  t[141] !== Gt || t[142] !== ee || t[143] !== Et || t[144] !== jt || t[145] !== It || t[146] !== X || t[147] !== en || t[148] !== Ft || t[149] !== di || t[150] !== Wt || t[151] !== Ti || t[152] !== Q || t[153] !== N || t[154] !== Gn || t[155] !== Ei ? (Pn = Gce(V0T, {
    canClosePr: Gt,
    canEditTitle: ee,
    canLinkPr: Et,
    canReopenPr: jt,
    canUnlinkPr: It,
    editPrTitleShortcut: X,
    isSavingPullRequestTitle: Q,
    knownPrUrl: N,
    onBeginEditTitle: en,
    onClosePr: Ft,
    onCopyPrUrl: di,
    onLinkPr: Gn,
    onReopenPr: Wt,
    onUnlinkPr: Ei,
    onViewOnWeb: Ti
  }), t[141] = Gt, t[142] = ee, t[143] = Et, t[144] = jt, t[145] = It, t[146] = X, t[147] = en, t[148] = Ft, t[149] = di, t[150] = Wt, t[151] = Ti, t[152] = Q, t[153] = N, t[154] = Gn, t[155] = Ei, t[156] = Pn) : Pn = t[156];
  let An;
  t[157] !== tt || t[158] !== N || t[159] !== ge ? (An = N ? Gce(Cs, {
    content: Gce(to, {
      title: "Open pull request"
    }),
    placement: "bottom",
    children: Gce(co, {
      "aria-label": "Open pull request",
      icon: ge,
      onClick: tt,
      size: "md",
      iconSize: "base"
    })
  }) : null, t[157] = tt, t[158] = N, t[159] = ge, t[160] = An) : An = t[160];
  let zn;
  t[161] !== de || t[162] !== o || t[163] !== ae.blockGithubActions || t[164] !== ae.githubHeaderAction || t[165] !== ae.isGithubHeaderActionLoading || t[166] !== ae.isLifecycleMenuMutationPending || t[167] !== ae.prActionHandlers || t[168] !== ae.shouldShowGithubPrAction ? (zn = ae.shouldShowGithubPrAction && ae.githubHeaderAction && !ae.isLifecycleMenuMutationPending && Gce(lO_, {
    action: ae.githubHeaderAction,
    blockActions: ae.blockGithubActions,
    ctaMenuOpen: de,
    editorPanelAnalytics: o,
    handlers: ae.prActionHandlers,
    isPrActionLoading: ae.isGithubHeaderActionLoading,
    onCtaMenuOpenChange: ue
  }), t[161] = de, t[162] = o, t[163] = ae.blockGithubActions, t[164] = ae.githubHeaderAction, t[165] = ae.isGithubHeaderActionLoading, t[166] = ae.isLifecycleMenuMutationPending, t[167] = ae.prActionHandlers, t[168] = ae.shouldShowGithubPrAction, t[169] = zn) : zn = t[169];
  let kn;
  t[170] !== ae.prActionHandlers || t[171] !== Ue ? (kn = Ue && Gce(lO_, {
    action: Ue,
    blockActions: !0,
    handlers: ae.prActionHandlers
  }), t[170] = ae.prActionHandlers, t[171] = Ue, t[172] = kn) : kn = t[172];
  let Di;
  t[173] !== $n || t[174] !== Nn || t[175] !== Pn || t[176] !== An || t[177] !== zn || t[178] !== kn ? (Di = AHi("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-2lah0s glass-8x9d4c",
    children: [$n, Nn, Pn, An, zn, kn]
  }), t[173] = $n, t[174] = Nn, t[175] = Pn, t[176] = An, t[177] = zn, t[178] = kn, t[179] = Di) : Di = t[179];
  let on;
  t[180] !== Mi || t[181] !== Di ? (on = AHi("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-euugli glass-1lfmsv0",
    children: [Mi, Di]
  }), t[180] = Mi, t[181] = Di, t[182] = on) : on = t[182];
  let Xt;
  t[183] !== fn || t[184] !== wn || t[185] !== N || t[186] !== j ? (Xt = wn && N !== void 0 ? () => fn({
    kind: "pull-request",
    prUrl: N,
    status: sme(j)
  }) : void 0, t[183] = fn, t[184] = wn, t[185] = N, t[186] = j, t[187] = Xt) : Xt = t[187];
  let vn;
  t[188] !== ee || t[189] !== X || t[190] !== xe || t[191] !== He || t[192] !== Oe || t[193] !== rt || t[194] !== U || t[195] !== Xt || t[196] !== W || t[197] !== G ? (vn = Gce(KwT, {
    canEditTitle: ee,
    editPrTitleShortcut: X,
    hasCopiedPrUrl: Oe,
    onAddToChat: Xt,
    onCopyPrUrl: xe,
    onOpenPullRequestTitle: He,
    prNumber: rt,
    pullRequestTitleHref: U,
    title: W,
    titleEditing: G
  }), t[188] = ee, t[189] = X, t[190] = xe, t[191] = He, t[192] = Oe, t[193] = rt, t[194] = U, t[195] = Xt, t[196] = W, t[197] = G, t[198] = vn) : vn = t[198];
  let Hn;
  t[199] !== hi ? (Hn = hi && Gce(Uf, {
    direction: "horizontal",
    mapVerticalWheelToHorizontal: !0,
    scrollbarVisibility: "never",
    width: "100%",
    children: Gce(HwT, {})
  }), t[199] = hi, t[200] = Hn) : Hn = t[200];
  let Rn;
  return t[201] !== Ai || t[202] !== un || t[203] !== on || t[204] !== vn || t[205] !== Hn ? (Rn = AHi("div", {
    "data-has-tabs": Ai,
    ...un,
    children: [on, vn, Hn]
  }), t[201] = Ai, t[202] = un, t[203] = on, t[204] = vn, t[205] = Hn, t[206] = Rn) : Rn = t[206], Rn;
}
function eTT(t) {
  return t.data.trackedGitRepos;
}
var v9_,
  _9_,
  tTT = L({
    "pr-tab-header.react.js"() {
      "use strict";

      E(), EL(), Rt(), Ve(), xS(), OE(), Ime(), zo(), Ss(), jc(), MVg(), Jy(), i7(), bs(), Bm(), k1(), pu(), Uk(), KV(), Yn(), w_(), zf(), _Be(), S1(), Cu(), xc(), dy(), Bb(), qkT(), Yxc(), Z8s(), ltn(), Xg(), L7e(), XkT(), T4_(), JkT(), tK(), i0T(), G0T(), bHi(), K0T(), Z0T(), ERc(), qwT(), YwT(), QwT(), dCT(), vCT(), XCT(), v9_ = {
        type: "markAsReady",
        label: "Mark as Ready",
        disabled: !0
      }, _9_ = 1500;
    }
  });
import { c as nTT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as iTT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function rTT(t) {
  const e = nTT(13),
    {
      actions: n,
      branchName: i,
      disableBranchFallback: r,
      pullRequestState: s,
      repoUrl: o
    } = t,
    a = GIc(i, o),
    l = (s ?? (r ? void 0 : a))?.value;
  l?.diffs;
  let c, u, d;
  if (e[0] !== l?.diffs) {
    d = l?.diffs ?? [], c = 0, u = 0;
    for (const g of d) c = c + g.additions, u = u + g.deletions;
    e[0] = l?.diffs, e[1] = c, e[2] = u, e[3] = d;
  } else c = e[1], u = e[2], d = e[3];
  let h;
  e[4] !== c || e[5] !== u || e[6] !== d.length ? (h = {
    additions: c,
    deletions: u,
    fileCount: d.length
  }, e[4] = c, e[5] = u, e[6] = d.length, e[7] = h) : h = e[7];
  const p = h;
  if (p.fileCount === 0) return null;
  let f;
  return e[8] !== n || e[9] !== p.additions || e[10] !== p.deletions || e[11] !== p.fileCount ? (f = iTT(ZfT, {
    additions: p.additions,
    deletions: p.deletions,
    fileCount: p.fileCount,
    actions: n
  }), e[8] = n, e[9] = p.additions, e[10] = p.deletions, e[11] = p.fileCount, e[12] = f) : f = e[12], f;
}
var sTT = L({
  "pr-tab-stats-sub-header.react.js"() {
    "use strict";

    E(), Z8s(), qIc();
  }
});
import { useCallback as b9_, useRef as y9_, useSyncExternalStore as oTT } from "./react-runtime/react/esm-index-production.js";
function aTT(t, e) {
  "use no memo";

  const n = Qe(_Me),
    i = t?.trim() || void 0,
    r = y9_(void 0),
    s = y9_(void 0),
    o = b9_(c => {
      if (!i || !e) return () => {};
      const u = n.getPullRequestFilesLoadState(i);
      r.current = {
        prUrl: i,
        reactive: u
      };
      const d = u.onChange(c);
      return () => {
        s.current = {
          prUrl: i,
          state: u.value
        }, r.current?.reactive === u && (r.current = void 0), d.dispose(), u.dispose();
      };
    }, [e, n, i]),
    a = i ? n.peekPullRequestFilesLoadState(i) : void 0,
    l = b9_(() => {
      if (!i) return;
      const c = r.current;
      if (c?.prUrl === i) return c.reactive.value;
      const u = s.current;
      return u?.prUrl === i ? u.state : a;
    }, [a, i]);
  return oTT(o, l, l);
}
var lTT = L({
  "use-direct-pull-request-files-load-state.react.js"() {
    "use strict";

    E(), Q4e(), Yn();
  }
});
import { c as cTT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function S9_(t, e, n) {
  const i = t[n];
  return i === void 0 ? "unviewed" : i === (e.get(n) ?? "") ? "viewed" : "changed";
}
function uTT(t) {
  const e = new Map();
  for (const n of t) e.set(S3e(n), ZaT(n));
  return e;
}
function dTT(t) {
  if (typeof t != "object" || t === null || Array.isArray(t)) return;
  const e = {};
  for (const [n, i] of Object.entries(t)) typeof i == "string" && (e[n] = i);
  return e;
}
function hTT(t) {
  const e = cTT(20),
    {
      prUrl: n,
      workspace: i,
      diffs: r
    } = t,
    s = Np(i, Vu);
  let o;
  e[0] !== n ? (o = wx0(n), e[0] = n, e[1] = o) : o = e[1];
  const a = o;
  let l;
  e[2] !== a || e[3] !== s ? (l = {
    storageService: s,
    key: a,
    scope: qo.APPLICATION,
    defaultValue: k9_,
    decode: dTT
  }, e[2] = a, e[3] = s, e[4] = l) : l = e[4];
  const [c, u] = KJ(l);
  let d;
  e[5] !== r ? (d = uTT(r), e[5] = r, e[6] = d) : d = e[6];
  const h = d;
  let p;
  e[7] !== h || e[8] !== c ? (p = k => S9_(c, h, k), e[7] = h, e[8] = c, e[9] = p) : p = e[9];
  const f = p;
  let g;
  e[10] !== u || e[11] !== h ? (g = k => {
    const w = h.get(k) ?? "";
    u(T => {
      if (T[k] === w) {
        const I = {
          ...T
        };
        return delete I[k], I;
      }
      return {
        ...T,
        [k]: w
      };
    });
  }, e[10] = u, e[11] = h, e[12] = g) : g = e[12];
  const _ = g;
  let b;
  if (e[13] !== h || e[14] !== c) {
    b = new Set();
    for (const k of h.keys()) S9_(c, h, k) === "viewed" && b.add(k);
    e[13] = h, e[14] = c, e[15] = b;
  } else b = e[15];
  const y = b;
  let S;
  return e[16] !== y || e[17] !== f || e[18] !== _ ? (S = {
    getStatus: f,
    toggleViewed: _,
    collapsedByDefaultDiffKeys: y
  }, e[16] = y, e[17] = f, e[18] = _, e[19] = S) : S = e[19], S;
}
var k9_,
  pTT = L({
    "use-pr-file-view-state.react.js"() {
      "use strict";

      E(), $Te(), F_(), Yn(), fu(), _Xe(), k9_ = {};
    }
  }),
  HRc,
  XUs,
  w9_ = L({
    "glass-pr-updates-service.js"() {
      "use strict";

      E(), eSs(), ym(), Un(), kt(), cC(), uI(), sU(), HRc = gl("glassPrUpdatesService"), XUs = class {
        constructor(t, e) {
          this.instantiationService = t, this.privateInferenceEnablementService = e, this.scmBackendClient = this.instantiationService.createInstance(gb, {
            service: j3i
          });
        }
        async *streamPullRequestUpdates(t, e) {
          if (Rl.localMode || !dL(this.privateInferenceEnablementService, "scm-integration")) return;
          const n = t.map(r => r.trim()).filter(r => r.length > 0);
          if (n.length === 0) return;
          yield* (await this.scmBackendClient.get()).streamPullRequestUpdates({
            prUrls: n
          }, {
            signal: e?.signal
          });
        }
      }, XUs = Ae([F(0, _n), F(1, zT)], XUs), Cn(HRc, XUs, 1, 1);
    }
  });
function mTT(t, e) {
  return new Promise(n => {
    if (e.aborted) {
      n();
      return;
    }
    const i = setTimeout(() => {
        e.removeEventListener("abort", r), n();
      }, t),
      r = () => {
        clearTimeout(i), n();
      };
    e.addEventListener("abort", r, {
      once: !0
    });
  });
}
function fTT(t) {
  const e = new AbortController(),
    n = e.signal;
  let i,
    r,
    s = !1;
  const o = () => {
      i !== void 0 && (clearTimeout(i), i = void 0), r = Date.now();
      const c = {
        metadataChanged: s
      };
      s = !1, t.onUpdate(c);
    },
    a = c => {
      s ||= c;
      const u = r === void 0 ? 1 / 0 : Date.now() - r;
      u >= GRc ? o() : i === void 0 && (i = setTimeout(o, GRc - u));
    };
  return (async () => {
    let c = WRc;
    for (; !n.aborted;) {
      let u;
      try {
        for await (const d of t.streamSource.streamPullRequestUpdates([t.prUrl], {
          signal: n
        })) {
          if (n.aborted) return;
          u ??= Date.now(), d.event.case === "updated" && a(d.event.value.metadataChanged);
        }
      } catch {
        if (n.aborted) return;
      }
      if (n.aborted) return;
      u !== void 0 && Date.now() - u >= T9_ && (c = WRc), await mTT(c, n), c = Math.min(c * 2, C9_);
    }
  })(), {
    dispose() {
      i !== void 0 && (clearTimeout(i), i = void 0), e.abort();
    }
  };
}
var WRc,
  C9_,
  GRc,
  T9_,
  gTT = L({
    "pr-realtime-updates-loop.js"() {
      "use strict";

      E(), WRc = 1e3, C9_ = 3e4, GRc = 5e3, T9_ = 3e4;
    }
  });
import { c as vTT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as _TT, useEffectEvent as bTT } from "./react-runtime/react/esm-index-production.js";
function yTT(t) {
  const e = vTT(11),
    {
      prUrl: n,
      enabled: i,
      onUpdate: r
    } = t,
    s = Qe(HRc),
    o = bTT(r);
  let a;
  e[0] !== n ? (a = n?.trim() || void 0, e[0] = n, e[1] = a) : a = e[1];
  const l = a;
  let c;
  e[2] !== i || e[3] !== l || e[4] !== o || e[5] !== s ? (c = () => {
    if (!i || !l || Rl.localMode) return;
    const d = fTT({
      prUrl: l,
      streamSource: s,
      onUpdate: h => o(h)
    });
    return () => {
      d.dispose();
    };
  }, e[2] = i, e[3] = l, e[4] = o, e[5] = s, e[6] = c) : c = e[6];
  let u;
  e[7] !== i || e[8] !== l || e[9] !== s ? (u = [i, l, s], e[7] = i, e[8] = l, e[9] = s, e[10] = u) : u = e[10], _TT(c, u);
}
var STT = L({
  "use-pr-realtime-updates.react.js"() {
    "use strict";

    E(), ym(), Yn(), w9_(), gTT();
  }
});
import { c as kTT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as wTT } from "./react-runtime/react/esm-index-production.js";
function CTT(t) {
  return G1.getQueryCache().subscribe(H$.batchCalls(t));
}
function TTT(t) {
  const e = kTT(4);
  let n;
  e[0] !== t ? (n = t?.trim(), e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  e[2] !== i ? (r = () => {
    if (!i) return;
    const o = G1.getQueryCache().findAll({
      queryKey: Bk.byUrl(i),
      type: "active"
    });
    for (const a of o) {
      const l = a.state.error;
      if (l && j$i(l) === "rate_limited") return l;
    }
  }, e[2] = i, e[3] = r) : r = e[3];
  const s = r;
  return wTT(CTT, s, s);
}
var ETT = L({
  "use-pr-tab-query-rate-limit-error.react.js"() {
    "use strict";

    E(), xh(), Ame(), FDe(), BIc();
  }
});
import { c as ITT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as xTT, useEffectEvent as ATT, useLayoutEffect as RTT, useRef as E9_ } from "./react-runtime/react/esm-index-production.js";
function PTT(t) {
  const e = ITT(15),
    {
      agentStatus: n,
      canRefreshNow: i,
      onRefresh: r
    } = t,
    s = E9_(!1);
  let o;
  e[0] !== i || e[1] !== r ? (o = () => {
    !s.current || !i || (s.current = !1, r());
  }, e[0] = i, e[1] = r, e[2] = o) : o = e[2];
  const a = ATT(o);
  let l;
  e[3] !== n ? (l = g => {
    const _ = n.onChange(g);
    return g(n.value), _;
  }, e[3] = n, e[4] = l) : l = e[4];
  const c = l,
    u = E9_(n.value);
  let d;
  e[5] !== a || e[6] !== c ? (d = () => {
    const g = c(_ => {
      const b = u.current;
      u.current = _, !(b !== "in_progress" || _ === "in_progress") && (s.current = !0, a());
    });
    return () => g.dispose();
  }, e[5] = a, e[6] = c, e[7] = d) : d = e[7];
  let h;
  e[8] !== c ? (h = [c], e[8] = c, e[9] = h) : h = e[9], RTT(d, h);
  let p;
  e[10] !== i || e[11] !== a ? (p = () => {
    i && a();
  }, e[10] = i, e[11] = a, e[12] = p) : p = e[12];
  let f;
  e[13] !== i ? (f = [i], e[13] = i, e[14] = f) : f = e[14], xTT(p, f);
}
var MTT = L({
  "use-turn-settled-refresh.react.js"() {
    "use strict";

    E();
  }
});
function qRc(t) {
  return t?.trim() || void 0;
}
function DTT({
  canFetch: t,
  commitCount: e,
  headSha: n,
  previousSnapshot: i,
  prUrl: r,
  reviewCount: s,
  reviewDecision: o
}) {
  const a = qRc(r);
  if (!a) return {
    snapshotUpdate: {
      kind: "clear"
    },
    resetReviewsSelectionRefresh: !0,
    refreshCommits: void 0,
    refreshReviews: void 0
  };
  if (!t) return {
    snapshotUpdate: {
      kind: "preserve"
    },
    resetReviewsSelectionRefresh: !1,
    refreshCommits: void 0,
    refreshReviews: void 0
  };
  const l = {
    prUrl: a,
    headSha: n,
    commitCount: e,
    reviewCount: s,
    reviewDecision: o
  };
  if (!i || i.prUrl !== a) return {
    snapshotUpdate: {
      kind: "replace",
      snapshot: l
    },
    resetReviewsSelectionRefresh: !1,
    refreshCommits: void 0,
    refreshReviews: void 0
  };
  const c = i.headSha !== l.headSha,
    u = c || i.commitCount !== l.commitCount,
    d = c || i.reviewCount !== l.reviewCount || i.reviewDecision !== l.reviewDecision;
  return {
    snapshotUpdate: {
      kind: "replace",
      snapshot: l
    },
    resetReviewsSelectionRefresh: !1,
    refreshCommits: u ? zRc : void 0,
    refreshReviews: d ? zRc : void 0
  };
}
function NTT({
  isActive: t,
  isAvailable: e,
  isVisible: n,
  lastSoftRefreshPrUrl: i,
  markSoftRefresh: r,
  prUrl: s,
  refresh: o,
  select: a
}) {
  if (!e || (a(), !t || !n)) return;
  const l = qRc(s);
  !l || qRc(i) === l || (r(l), o({
    skipCache: !1
  }));
}