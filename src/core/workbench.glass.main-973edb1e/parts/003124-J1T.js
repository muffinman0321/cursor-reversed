function J1T(t) {
  const e = gHi(64),
    {
      checksState: n,
      enabled: i,
      agentReference: r,
      prUrl: s,
      variant: o
    } = t,
    a = o === void 0 ? "default" : o,
    {
      checkStatus: l,
      isLoading: c,
      error: u,
      ghAvailable: d,
      ghAvailabilityResolved: h,
      refresh: p
    } = n,
    f = Qe(mce),
    g = Qe(el),
    _ = dbT(f, s);
  l?.checks;
  let b;
  e[0] !== l?.checks ? (b = l?.checks ?? [], e[0] = l?.checks, e[1] = b) : b = e[1];
  let y;
  e[2] !== b ? (y = U1T(b), e[2] = b, e[3] = y) : y = e[3];
  const S = y;
  let k;
  e[4] !== S ? (k = I1T(T1T(S)), e[4] = S, e[5] = k) : k = e[5];
  const w = k,
    T = V1T(S.running.length > 0),
    I = A6_(r);
  let A;
  e[6] !== S.failed ? (A = S.failed.map(iST), e[6] = S.failed, e[7] = A) : A = e[7];
  const P = A,
    {
      findings: M,
      overall: N
    } = S6_(r, s, P),
    O = !I.disabled && typeof s == "string" && s.length > 0,
    [U, j] = vHi(nST);
  let $;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? ($ = new Set(), e[8] = $) : $ = e[8];
  const H = QF_($),
    W = QF_(0),
    [z, K] = vHi(null);
  let G;
  e[9] !== M || e[10] !== S.failed ? (G = _6_(S.failed, M), e[9] = M, e[10] = S.failed, e[11] = G) : G = e[11];
  const Y = G;
  let Q;
  e: {
    const me = z?.baselineFindingKeys;
    if (!me) {
      Q = !1;
      break e;
    }
    let fe;
    if (e[12] !== me || e[13] !== M || e[14] !== S.failed) {
      let be;
      e[16] !== me || e[17] !== M ? (be = ge => {
        const _e = B7e(ge.name, ge.detailsUrl);
        return M.has(_e) ? !me.has(_e) : !1;
      }, e[16] = me, e[17] = M, e[18] = be) : be = e[18], fe = S.failed.some(be), e[12] = me, e[13] = M, e[14] = S.failed, e[15] = fe;
    } else fe = e[15];
    Q = fe;
  }
  const ee = z !== null && !Q;
  let te;
  e[19] !== Y.allFailuresAlreadyDebugged || e[20] !== O || e[21] !== M || e[22] !== S.failed || e[23] !== I || e[24] !== s ? (te = me => {
    if (me.preventDefault(), me.stopPropagation(), !O || !s || S.failed.length === 0) return;
    const fe = Y.allFailuresAlreadyDebugged,
      be = W.current + 1;
    W.current = be, K({
      id: be,
      baselineFindingKeys: fe ? null : new Set(M.keys())
    }), (fe ? I.fixWithFindings({
      prUrl: s,
      checks: S.failed,
      findings: M
    }) : I.investigateAll({
      prUrl: s,
      checks: S.failed,
      existingFindings: M
    })).then(() => {
      fe && K(_e => _e?.id === be ? null : _e);
    }).catch(() => {
      K(_e => _e?.id === be ? null : _e);
    });
  }, e[19] = Y.allFailuresAlreadyDebugged, e[20] = O, e[21] = M, e[22] = S.failed, e[23] = I, e[24] = s, e[25] = te) : te = e[25];
  const ie = te;
  let re, se;
  e[26] !== z ? (re = () => {
    if (!z) return;
    const me = z.id,
      fe = setTimeout(() => {
        K(be => be?.id === me ? null : be);
      }, e4_);
    return () => clearTimeout(fe);
  }, se = [z], e[26] = z, e[27] = re, e[28] = se) : (re = e[27], se = e[28]), XF_(re, se);
  let oe;
  e[29] !== g || e[30] !== f || e[31] !== s || e[32] !== p ? (oe = me => {
    if (!s) return;
    const fe = WPs(me);
    H.current.has(fe) || (H.current.add(fe), j(be => new Set([...be, fe])), f.clearRerunFailure(s, me), f.rerunPullRequestCheck({
      prUrl: s,
      check: me
    }).then(() => {
      p({
        skipCache: !0
      }), g.info(`Rerun requested for \u201C${me.name}\u201D.`);
    }).catch(tST).finally(() => {
      H.current.delete(fe), j(be => {
        const ge = new Set(be);
        return ge.delete(fe), ge;
      });
    }));
  }, e[29] = g, e[30] = f, e[31] = s, e[32] = p, e[33] = oe) : oe = e[33];
  const le = oe;
  let ce;
  e[34] !== Y.ariaLabel || e[35] !== Y.label || e[36] !== Y.loadingLabel || e[37] !== O || e[38] !== S.failed.length || e[39] !== ie || e[40] !== ee ? (ce = O && S.failed.length >= 1 ? $7e(Fn, {
    "aria-busy": ee || void 0,
    "aria-label": Y.ariaLabel,
    className: "glass-2lah0s",
    "data-loading": ee ? "" : void 0,
    disabled: ee,
    onClick: ie,
    onKeyDown: eST,
    size: "sm",
    variant: "secondary",
    children: [ee ? HC(Ig, {
      indeterminate: !0,
      size: "xs",
      variant: "ring"
    }) : HC($t, {
      name: "bugbot",
      size: "sm"
    }), HC("span", {
      children: ee ? Y.loadingLabel : Y.label
    })]
  }) : void 0, e[34] = Y.ariaLabel, e[35] = Y.label, e[36] = Y.loadingLabel, e[37] = O, e[38] = S.failed.length, e[39] = ie, e[40] = ee, e[41] = ce) : ce = e[41];
  const ae = ce;
  if (!i) return null;
  const de = (l?.totalCount ?? 0) > 0,
    ue = !h || d;
  let pe;
  if (e[42] !== ue || e[43] !== l || e[44] !== ae || e[45] !== u || e[46] !== M || e[47] !== S.cancelled || e[48] !== S.failed || e[49] !== S.neutral || e[50] !== S.queued || e[51] !== S.running || e[52] !== S.skipped || e[53] !== S.success || e[54] !== le || e[55] !== de || e[56] !== c || e[57] !== T || e[58] !== N || e[59] !== _ || e[60] !== U || e[61] !== w || e[62] !== a) {
    const me = c && l === void 0 ? HC(e6, {
      label: "Loading checks"
    }) : u && l === void 0 ? HC(yp, {
      body: `Failed to load CI checks: ${u.message}`
    }) : de ? $7e(B1T, {
      children: [N && S.failed.length > 0 ? HC(Q1T, {
        overall: N,
        variant: a
      }) : null, HC(lin, {
        checks: S.failed,
        defaultExpanded: w.failure,
        findings: M,
        headerAction: ae,
        kind: "failure",
        now: T,
        onRerunCheck: ue ? le : void 0,
        rerunFailures: _,
        rerunningCheckKeys: U,
        variant: a
      }), HC(lin, {
        checks: S.running,
        defaultExpanded: w.running,
        kind: "running",
        now: T,
        variant: a
      }), HC(lin, {
        checks: S.queued,
        defaultExpanded: w.queued,
        kind: "queued",
        now: T,
        variant: a
      }), HC(lin, {
        checks: S.success,
        defaultExpanded: w.success,
        kind: "success",
        now: T,
        variant: a
      }), HC(lin, {
        checks: S.neutral,
        defaultExpanded: w.neutral,
        kind: "neutral",
        now: T,
        variant: a
      }), HC(lin, {
        checks: S.cancelled,
        defaultExpanded: w.cancelled,
        kind: "cancelled",
        now: T,
        variant: a
      }), HC(lin, {
        checks: S.skipped,
        defaultExpanded: w.skipped,
        kind: "skipped",
        now: T,
        variant: a
      })]
    }) : HC(yp, {
      body: "No CI checks configured \u2014 they'll appear here once set up."
    });
    pe = HC("div", {
      className: "glass-78zum5 glass-dt5ytf glass-ysyzu8 glass-5yr21d",
      children: me
    }), e[42] = ue, e[43] = l, e[44] = ae, e[45] = u, e[46] = M, e[47] = S.cancelled, e[48] = S.failed, e[49] = S.neutral, e[50] = S.queued, e[51] = S.running, e[52] = S.skipped, e[53] = S.success, e[54] = le, e[55] = de, e[56] = c, e[57] = T, e[58] = N, e[59] = _, e[60] = U, e[61] = w, e[62] = a, e[63] = pe;
  } else pe = e[63];
  return pe;
}
function eST(t) {
  t.stopPropagation();
}
function tST() {}
function nST() {
  return new Set();
}
function iST(t) {
  return {
    name: t.name,
    detailsUrl: t.detailsUrl
  };
}
var MUs,
  aRc,
  JF_,
  e4_,
  t4_,
  n4_,
  rST = L({
    "ci-panel.react.js"() {
      "use strict";

      E(), Rt(), zo(), nf(), qn(), Ome(), aUs(), b6_(), x6_(), F6_(), hbT(), Yn(), xc(), j6_(), gce(), C1T(), x1T(), M1T(), O1T(), MUs = {
        checkName: {
          kVAEAm: "glass-1n2onr6",
          k87sOh: "glass-1pdr0v7",
          kmuXW: "glass-s83m0k",
          k7Eaqz: "glass-euugli",
          kVQacm: "glass-b3r6kr",
          kg5iWk: "glass-lyipyv",
          khDVqt: "glass-uxw1ft",
          kGuDYH: "glass-1wm8ruf",
          kMwMTN: "glass-19aaqeu glass-1ds718y",
          $$css: !0
        },
        checkNameLink: {
          kMnn75: "glass-krqix3 glass-1sur9pj",
          kMeerF: "glass-4xl6zf",
          k3XXqK: "glass-9v5kkp",
          kjBf7l: "glass-1725o6r",
          $$css: !0
        },
        checkNamePrTab: {
          kGuDYH: "glass-11wthnw",
          $$css: !0
        }
      }, aRc = 280, JF_ = 1e3, e4_ = 3e4, t4_ = {
        success: "check",
        failure: "x",
        pending: "circle",
        running: "circle",
        queued: "circle-dashed",
        neutral: "minus",
        cancelled: "x-circle",
        skipped: "minus-circle"
      }, n4_ = {
        failure: "Failing",
        running: "Running",
        queued: "Pending",
        success: "Passed",
        neutral: "Neutral",
        cancelled: "Canceled",
        skipped: "Skipped"
      };
    }
  });
import { c as sST } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as i4_, jsxs as oST } from "./react-runtime/react/esm-jsx-runtime-production.js";
function aST(t) {
  const e = sST(4),
    {
      onRefresh: n,
      isRefreshing: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = i4_("span", {
    className: "glass-1izesbo",
    children: "Rate limited by GitHub"
  }), e[0] = r) : r = e[0];
  const s = i === !0;
  let o;
  return e[1] !== n || e[2] !== s ? (o = oST("div", {
    role: "status",
    className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-ehausa glass-9f619 glass-uve7l6 glass-1yxiud8 glass-1rgtt3y glass-yab65l glass-wddtp7 glass-1wm8ruf glass-spwq11",
    children: [r, i4_(co, {
      "aria-label": "Refresh",
      tone: "warning",
      disabled: s,
      icon: "refresh",
      onClick: n,
      size: "sm"
    })]
  }), e[1] = n, e[2] = s, e[3] = o) : o = e[3], o;
}
var lST = L({
  "pull-request-rate-limit-banner.react.js"() {
    "use strict";

    E(), Rt();
  }
});
function cST(t, e) {
  const n = [],
    i = new Map();
  for (const r of t) {
    const s = uST(r.committedDate, e),
      o = {
        commit: r,
        now: e
      },
      a = i.get(s);
    if (a !== void 0) {
      n[a].rows.push(o);
      continue;
    }
    i.set(s, n.length), n.push({
      dateLabel: s,
      rows: [o]
    });
  }
  return n;
}
function uST(t, e) {
  if (!t) return "Earlier";
  const n = new Date(t),
    i = n.getTime();
  if (Number.isNaN(i)) return "Earlier";
  const r = new Date(e);
  r.setHours(0, 0, 0, 0);
  const s = Math.floor((r.getTime() - new Date(i).setHours(0, 0, 0, 0)) / r4_);
  if (s <= 0) return "Today";
  if (s === 1) return "Yesterday";
  if (s < 7) return `${s} days ago`;
  if (s < 14) return "Last week";
  const o = n.getFullYear() === new Date(e).getFullYear();
  return n.toLocaleDateString(void 0, {
    month: "short",
    day: "numeric",
    ...(o ? {} : {
      year: "numeric"
    })
  });
}
var r4_,
  dST = L({
    "pr-commit-groups.js"() {
      "use strict";

      E(), r4_ = 1440 * 60 * 1e3;
    }
  });
import { c as DUs } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as hST } from "./react-runtime/react/esm-index-production.js";
import { jsx as R7, jsxs as H7e, Fragment as pST } from "./react-runtime/react/esm-jsx-runtime-production.js";
function mST(t) {
  const e = DUs(10),
    {
      commitsState: n,
      prUrl: i
    } = t,
    {
      commits: r,
      isLoading: s,
      error: o,
      hasNextPage: a
    } = n,
    l = cN();
  let c;
  e[0] !== r || e[1] !== l ? (c = cST(r, l), e[0] = r, e[1] = l, e[2] = c) : c = e[2];
  const u = c;
  let d;
  if (e[3] !== r || e[4] !== o || e[5] !== u || e[6] !== a || e[7] !== s || e[8] !== i) {
    const h = s && r.length === 0 ? R7(e6, {
      label: "Loading commits"
    }) : o && r.length === 0 ? R7(yp, {
      body: `Couldn't load commits${o.message ? `: ${o.message}` : ""}`
    }) : r.length === 0 ? R7(yp, {
      body: "No commits"
    }) : H7e(pST, {
      children: [u.map(p => R7(fST, {
        dateLabel: p.dateLabel,
        prUrl: i,
        rows: p.rows
      }, p.dateLabel)), a && H7e("div", {
        className: "glass-13ly8rp glass-1jkygx glass-1xlntvz glass-91utuq glass-1wm8ruf glass-4b2ntj glass-2b8uid glass-so031l glass-1q0q8m5 glass-1g95lbd",
        children: ["Showing the first ", r.length, " commits."]
      })]
    });
    d = R7("div", {
      className: "glass-78zum5 glass-dt5ytf glass-ysyzu8 glass-5yr21d",
      children: h
    }), e[3] = r, e[4] = o, e[5] = u, e[6] = a, e[7] = s, e[8] = i, e[9] = d;
  } else d = e[9];
  return d;
}
function fST(t) {
  const e = DUs(13),
    {
      dateLabel: n,
      prUrl: i,
      rows: r
    } = t,
    [s, o] = hST(!0);
  let a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = () => o(gST), e[0] = a) : a = e[0];
  const l = a,
    c = s ? `Collapse commits from ${n}` : `Expand commits from ${n}`;
  let u;
  e[1] !== n || e[2] !== s || e[3] !== r.length || e[4] !== c ? (u = R7(U6_, {
    "aria-label": c,
    count: r.length,
    expanded: s,
    label: n,
    keylineInset: !0,
    onToggle: l,
    sticky: !0,
    stickyHairline: !0
  }), e[1] = n, e[2] = s, e[3] = r.length, e[4] = c, e[5] = u) : u = e[5];
  let d;
  e[6] !== s || e[7] !== i || e[8] !== r ? (d = s && R7("div", {
    className: "glass-78zum5 glass-dt5ytf glass-972fbf glass-1ejq31n",
    children: r.map((p, f) => R7(vST, {
      commit: p.commit,
      isLast: f === r.length - 1,
      now: p.now,
      prUrl: i
    }, p.commit.sha))
  }), e[6] = s, e[7] = i, e[8] = r, e[9] = d) : d = e[9];
  let h;
  return e[10] !== u || e[11] !== d ? (h = H7e("div", {
    className: "glass-78zum5 glass-dt5ytf glass-2lah0s glass-so031l glass-1q0q8m5 glass-17fyfba",
    children: [u, d]
  }), e[10] = u, e[11] = d, e[12] = h) : h = e[12], h;
}
function gST(t) {
  return !t;
}
function vST(t) {
  const e = DUs(69),
    {
      commit: n,
      isLast: i,
      now: r,
      prUrl: s
    } = t,
    o = Qe(Sb),
    a = Qe(el),
    [l, c] = Yie(1200);
  let u;
  e[0] !== n.sha || e[1] !== s ? (u = I0k({
    prUrl: s,
    commitSha: n.sha
  }), e[0] = n.sha, e[1] = s, e[2] = u) : u = e[2];
  const d = u;
  let h;
  e[3] !== o || e[4] !== n.sha || e[5] !== a || e[6] !== c ? (h = be => {
    be.stopPropagation(), o.writeText(n.sha).then(() => {
      c(), a.notify({
        severity: ii.Info,
        message: "Copied SHA to clipboard",
        id: lm.copyCommitSha
      });
    });
  }, e[3] = o, e[4] = n.sha, e[5] = a, e[6] = c, e[7] = h) : h = e[7];
  const p = h;
  let f;
  if (e[8] !== n.message) {
    let be;
    e[10] === Symbol.for("react.memo_cache_sentinel") ? (be = /\r?\n/, e[10] = be) : be = e[10], f = n.message.split(be), e[8] = n.message, e[9] = f;
  } else f = e[9];
  const [g] = f;
  let _;
  e[11] !== n.sha ? (_ = n.sha.slice(0, 7), e[11] = n.sha, e[12] = _) : _ = e[12];
  const b = _,
    y = IAc(n),
    S = E5_(y),
    k = y.map(bST).filter(Boolean).join(", "),
    w = n.changedFiles ?? 0;
  let T;
  e[13] !== r ? (T = {
    nowMs: r
  }, e[13] = r, e[14] = T) : T = e[14];
  const I = vrc(T);
  let A;
  e[15] !== n.committedDate || e[16] !== I ? (A = I.formatCompactRelative(n.committedDate), e[15] = n.committedDate, e[16] = I, e[17] = A) : A = e[17];
  const P = A;
  let M;
  e[18] !== n.committedDate || e[19] !== I ? (M = I.formatAbsolute(n.committedDate), e[18] = n.committedDate, e[19] = I, e[20] = M) : M = e[20];
  const N = M;
  let O;
  e: {
    if (w > 0 && P) {
      O = `${w} ${w === 1 ? "file" : "files"}, ${P}`;
      break e;
    }
    if (w > 0) {
      O = `${w} ${w === 1 ? "file" : "files"}`;
      break e;
    }
    O = P;
  }
  const U = O,
    j = !0;
  let $;
  e[21] === Symbol.for("react.memo_cache_sentinel") ? ($ = {
    0: {
      className: "glass--default-marker glass-78zum5 glass-6s0dn4 glass-1oot3zn glass-13ly8rp glass-1jkygx glass-1xlntvz glass-91utuq glass-so031l glass-1q0q8m5 glass-1g95lbd"
    },
    1: {
      className: "glass--default-marker glass-78zum5 glass-6s0dn4 glass-1oot3zn glass-13ly8rp glass-1jkygx glass-1xlntvz glass-91utuq glass-1g95lbd glass-1qhh985 glass-1sy0etr"
    }
  }, e[21] = $) : $ = e[21];
  const H = $[!!i << 0],
    W = "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-78zum5 glass-dt5ytf glass-11twubx",
    z = g || "(no commit message)";
  let K;
  e[22] !== g || e[23] !== z ? (K = R7("span", {
    title: g,
    className: "glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft glass-11wthnw glass-1wd3ewq",
    children: z
  }), e[22] = g, e[23] = z, e[24] = K) : K = e[24];
  let G;
  e[25] !== n.additions || e[26] !== n.deletions ? (G = R7(yST, {
    additions: n.additions,
    deletions: n.deletions
  }), e[25] = n.additions, e[26] = n.deletions, e[27] = G) : G = e[27];
  let Y;
  e[28] !== K || e[29] !== G ? (Y = H7e("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-euugli",
    children: [K, G]
  }), e[28] = K, e[29] = G, e[30] = Y) : Y = e[30];
  const Q = "glass-78zum5 glass-6s0dn4 glass-11twubx glass-euugli",
    X = oKr,
    ee = y.length > 0 ? y.map(_ST) : [{
      alt: "Author",
      fallback: RAc(void 0)
    }];
  let te;
  e[31] !== X || e[32] !== ee ? (te = R7(X, {
    avatars: ee,
    size: "sm"
  }), e[31] = X, e[32] = ee, e[33] = te) : te = e[33];
  let ie;
  e[34] !== k || e[35] !== S ? (ie = S && R7("span", {
    title: k,
    className: "glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft glass-19aaqeu",
    children: S
  }), e[34] = k, e[35] = S, e[36] = ie) : ie = e[36];
  let re;
  e[37] !== N || e[38] !== U ? (re = U && (N ? R7(Cs, {
    content: R7(to, {
      title: N
    }),
    placement: "top",
    children: R7("span", {
      className: "glass-uxw1ft",
      children: U
    })
  }) : R7("span", {
    className: "glass-uxw1ft",
    children: U
  })), e[37] = N, e[38] = U, e[39] = re) : re = e[39];
  let se;
  e[40] !== n.sha || e[41] !== d || e[42] !== b ? (se = d === void 0 ? R7("code", {
    "data-commit-sha": !0,
    title: n.sha,
    className: "glass-2lah0s glass-mp0stv glass-1wm8ruf glass-ss6m8b glass-1e4uaio",
    children: b
  }) : R7("a", {
    "aria-label": `Open commit ${b} on remote provider`,
    "data-commit-sha": !0,
    href: d,
    rel: "noopener noreferrer",
    target: "_blank",
    title: n.sha,
    className: "glass-2lah0s glass-mp0stv glass-1wm8ruf glass-ss6m8b glass-1e4uaio glass-1imywvh glass-1674e2q glass-ujl8zx glass-r5o5jz glass-h488yh glass-1psyhzc glass-rys4gj glass-z1df8t glass-fmsw28 glass-sagj69 glass-1aiz5cx",
    children: b
  }), e[40] = n.sha, e[41] = d, e[42] = b, e[43] = se) : se = e[43];
  const oe = l ? "Copied" : "Copy SHA";
  let le;
  e[44] !== oe ? (le = R7(to, {
    title: oe
  }), e[44] = oe, e[45] = le) : le = e[45];
  let ce;
  e[46] !== l || e[47] !== p || e[48] !== b ? (ce = l ? R7("span", {
    "aria-hidden": "true",
    className: "glass-3nfvp2 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-16bvwqk glass-1a6rlst",
    children: R7($t, {
      color: "quaternary",
      name: "check",
      size: "sm",
      variant: "outline"
    })
  }) : R7(co, {
    "aria-label": `Copy SHA ${b}`,
    tone: "tertiary",
    icon: "copy",
    iconStyle: lRc.rowCopyIcon,
    onClick: p,
    rootStyle: lRc.rowCopy,
    size: "sm",
    variant: "text"
  }), e[46] = l, e[47] = p, e[48] = b, e[49] = ce) : ce = e[49];
  let ae;
  e[50] !== le || e[51] !== ce ? (ae = R7(Cs, {
    content: le,
    placement: "top",
    children: ce
  }), e[50] = le, e[51] = ce, e[52] = ae) : ae = e[52];
  let de;
  e[53] !== se || e[54] !== ae ? (de = H7e("span", {
    className: "glass-3nfvp2 glass-2lah0s glass-6s0dn4 glass-1g0i0kx",
    children: [se, ae]
  }), e[53] = se, e[54] = ae, e[55] = de) : de = e[55];
  let ue;
  e[56] !== ie || e[57] !== re || e[58] !== de ? (ue = H7e("span", {
    className: "glass-3nfvp2 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-1a02dak glass-1pha0wt glass-17wnvr4 glass-lg1q0c glass-1wm8ruf glass-1ja60sm glass-4b2ntj",
    children: [ie, re, de]
  }), e[56] = ie, e[57] = re, e[58] = de, e[59] = ue) : ue = e[59];
  let pe;
  e[60] !== te || e[61] !== ue ? (pe = H7e("div", {
    className: Q,
    children: [te, ue]
  }), e[60] = te, e[61] = ue, e[62] = pe) : pe = e[62];
  let me;
  e[63] !== Y || e[64] !== pe ? (me = H7e("div", {
    className: W,
    children: [Y, pe]
  }), e[63] = Y, e[64] = pe, e[65] = me) : me = e[65];
  let fe;
  return e[66] !== H || e[67] !== me ? (fe = R7("div", {
    "data-commit-row": j,
    ...H,
    children: me
  }), e[66] = H, e[67] = me, e[68] = fe) : fe = e[68], fe;
}
function _ST(t) {
  return {
    alt: t.name ?? t.email ?? "Author",
    fallback: RAc(t.name ?? t.email),
    src: t.avatarUrl
  };
}
function bST(t) {
  return t.name ?? t.email;
}
function yST(t) {
  const e = DUs(7),
    {
      additions: n,
      deletions: i
    } = t;
  if (n === 0 && i === 0) return null;
  let r;
  e[0] !== n ? (r = n > 0 && H7e("span", {
    className: "glass-t1zr94",
    children: ["+", n]
  }), e[0] = n, e[1] = r) : r = e[1];
  let s;
  e[2] !== i ? (s = i > 0 && H7e("span", {
    className: "glass-r243le",
    children: ["-", i]
  }), e[2] = i, e[3] = s) : s = e[3];
  let o;
  return e[4] !== r || e[5] !== s ? (o = H7e("span", {
    className: "glass-3nfvp2 glass-2lah0s glass-6s0dn4 glass-pkkfsy glass-1wm8ruf glass-ss6m8b glass-o5v014",
    children: [r, s]
  }), e[4] = r, e[5] = s, e[6] = o) : o = e[6], o;
}
var lRc,
  SST = L({
    "pr-commits-panel.react.js"() {
      "use strict";

      E(), Rt(), MP(), zo(), Yn(), _Be(), _rc(), S1(), xc(), dy(), j6_(), gce(), CXe(), xAc(), dST(), lRc = {
        rowCopy: {
          kmuXW: "glass-2lah0s",
          kSiTet: "glass-g01cxk glass-1wtvl18 glass-25t5g8",
          k1ekBW: "glass-19991ni",
          kIyJzY: "glass-7pq1vu glass-sagj69",
          kAMwcw: "glass-6ekqhr",
          $$css: !0
        },
        rowCopyIcon: {
          kMwMTN: "glass-1qh17o",
          $$css: !0
        }
      };
    }
  });
function kST({
  model: t,
  requestFocus: e,
  selectSubview: n
}) {
  n("diffs"), t.getFindSnapshot().isOpen || t.openFind(), e();
}
var wST = L({
  "pr-diff-find-owner.js"() {
    "use strict";

    E();
  }
});
function CST(t, e) {
  return {
    url: t,
    title: e?.title,
    topologyKey: [e?.isMerged, e?.isClosed, e?.isDraft, e?.state, e?.baseBranch].join("|")
  };
}
function TST(t, e) {
  if (t === void 0 || t.url !== e.url) return {
    metadata: !1,
    stack: !1
  };
  const n = t.topologyKey !== e.topologyKey;
  return {
    metadata: n || t.title !== e.title,
    stack: n
  };
}
var EST = L({
  "pr-lifecycle-invalidation.js"() {
    "use strict";

    E();
  }
});
function IST(t) {
  return t.timelineLoading || t.discussionsLoading || t.commitsLoading;
}
function xST(t) {
  if (t.showReviewsView) {
    if (t.timelineError && !t.hasCachedTimelineData) return t.timelineError;
    if (t.discussionsError && !t.hasCachedDiscussionsData) return t.discussionsError;
  }
}
var s4_ = L({
  "pr-reviews-feed-status.js"() {
    "use strict";

    E();
  }
});
function jBn(t) {
  return gws(t);
}
function o4_(t) {
  return t?.trim().toLowerCase() ?? "";
}
function AST(t) {
  const e = new Map();
  for (const n of t ?? []) {
    const i = j7e({
      login: n.login,
      name: n.name
    });
    for (const r of [n.login, n.name, i]) {
      const s = o4_(r);
      s && e.set(s, n);
    }
  }
  return e;
}
function a4_(t) {
  if (t.eventType === "review_requested") return "requested";
  if (t.eventType === "review_request_removed") return "removed";
}
function l4_(t) {
  const e = a4_(t);
  if (e === void 0) return;
  const n = t.actor?.login?.trim().toLowerCase(),
    i = jBn(t.createdAt);
  if (!n || i === void 0) return;
  const r = Math.floor(i / cRc) * cRc;
  return `${e}:${n}:${r}`;
}
function RST(t, e = {}) {
  const n = AST(e.requestedReviewers),
    i = new Map();
  for (const o of t) {
    const a = l4_(o);
    if (a === void 0) continue;
    const l = i.get(a);
    if (l) {
      l.events.push(o);
      const c = jBn(o.createdAt);
      c !== void 0 && c < l.earliestTs && (l.earliestEvent = o, l.earliestTs = c);
    } else i.set(a, {
      earliestEvent: o,
      earliestTs: jBn(o.createdAt) ?? 0,
      events: [o]
    });
  }
  const r = new Set(),
    s = [];
  for (const o of t) {
    const a = l4_(o);
    if (a === void 0) {
      s.push({
        kind: "event",
        event: o
      });
      continue;
    }
    const l = i.get(a);
    if (!l || l.events.length === 1) {
      s.push({
        kind: "event",
        event: o
      });
      continue;
    }
    if (r.has(a)) continue;
    r.add(a);
    const c = l.events.flatMap(d => {
        const h = d.label?.trim();
        if (!h) return [];
        const p = n.get(o4_(h));
        return [{
          id: d.id,
          label: h,
          avatarUrl: p?.avatarUrl?.trim() || void 0
        }];
      }),
      u = a4_(l.earliestEvent) ?? "requested";
    s.push({
      kind: "reviewRequestGroup",
      group: {
        id: `review-request-${a}-${l.events.map(d => d.id).join("-")}`,
        kind: u,
        createdAt: l.earliestEvent.createdAt,
        actor: l.earliestEvent.actor,
        reviewers: c,
        events: [...l.events]
      }
    });
  }
  return s;
}
function PST(t, e) {
  if (t.eventType !== "closed") return !1;
  const n = jBn(t.createdAt),
    i = t.actor?.login?.toLowerCase();
  return n === void 0 || !i ? !1 : e.some(r => {
    if (r.eventType !== "merged") return !1;
    const s = r.actor?.login?.toLowerCase();
    if (!s || i !== s) return !1;
    const o = jBn(r.createdAt);
    return o === void 0 ? !1 : Math.abs(o - n) < c4_;
  });
}
var c4_,
  cRc,
  MST = L({
    "pr-timeline-events.js"() {
      "use strict";

      E(), JFl(), CXe(), c4_ = 6e4, cRc = 6e4;
    }
  });
function rDt(t) {
  return jBn(t) ?? 0;
}
function DST({
  commits: t,
  threads: e,
  topLevelComments: n,
  events: i,
  pullRequestState: r,
  requestedReviewers: s
}) {
  const o = new Map();
  for (const _ of e) {
    const b = _.pullRequestReviewId;
    if (!b) continue;
    const y = o.get(b);
    y ? y.push(_) : o.set(b, [_]);
  }
  const a = i.filter(_ => _.eventType === "reviewed"),
    l = new Map(),
    c = new Set();
  for (const _ of a) {
    const b = o.get(_.id);
    if (b && b.length > 0) {
      l.set(_.id, [...b]);
      for (const y of b) c.add(y.id);
    }
  }
  for (const _ of e) {
    if (c.has(_.id)) continue;
    const b = _.comments[0];
    if (!b) continue;
    const y = b.authorLogin?.toLowerCase(),
      S = rDt(b.createdAt);
    let k,
      w = 1 / 0;
    for (const T of a) {
      const I = T.actor?.login?.toLowerCase();
      if (y && I && y !== I) continue;
      const A = rDt(T.createdAt),
        P = Math.abs(S - A);
      P < u4_ && P < w && (w = P, k = T);
    }
    if (k) {
      const T = l.get(k.id) ?? [];
      T.push(_), l.set(k.id, T), c.add(_.id);
    }
  }
  const u = new Map();
  for (const _ of e) {
    if (c.has(_.id)) continue;
    const b = _.comments[0];
    if (!b) continue;
    const y = b.authorLogin || "unknown",
      S = rDt(b.createdAt),
      k = u.get(y);
    k ? (k.threads.push(_), k.latestTs = Math.max(k.latestTs, S)) : u.set(y, {
      authorName: b.authorName,
      avatarUrl: b.avatarUrl,
      threads: [_],
      latestTs: S
    });
  }
  const d = r?.authorLogin?.trim(),
    {
      resolveByLogin: h,
      enrichCommitAvatars: p
    } = dyT({
      commits: t,
      threads: e,
      topLevelComments: n,
      events: i,
      extraActors: d ? [{
        login: d,
        avatarUrl: r?.authorAvatarUrl
      }] : []
    }),
    f = [],
    g = r?.createdAt;
  d && g && !i.some(_ => _.eventType === "opened") && f.push({
    kind: "openedPr",
    id: "opened-pr",
    ts: rDt(g),
    actor: h(d) ?? {
      login: d
    },
    createdAt: g
  });
  for (const _ of t) f.push({
    kind: "commit",
    id: `commit-${_.sha}`,
    ts: rDt(_.committedDate),
    commit: p(_)
  });
  for (const [_, b] of u) f.push({
    kind: "groupedComments",
    id: `grouped-comments-${_}`,
    ts: b.latestTs,
    group: {
      authorLogin: _,
      authorName: b.authorName,
      avatarUrl: b.avatarUrl,
      threads: b.threads
    }
  });
  for (const _ of n) f.push({
    kind: "topLevel",
    id: `top-level-${_.id}`,
    ts: rDt(_.createdAt),
    comment: _
  });
  for (const _ of RST(i, {
    requestedReviewers: s
  })) {
    if (_.kind === "reviewRequestGroup") {
      let k = _.group;
      if (_.group.actor) {
        const w = h(_.group.actor.login);
        w !== void 0 && (k = {
          ..._.group,
          actor: w
        });
      }
      f.push({
        kind: "reviewRequestGroup",
        id: `timeline-${k.id}`,
        ts: rDt(k.createdAt),
        group: k
      });
      continue;
    }
    const {
      event: b
    } = _;
    if (PST(b, i)) continue;
    const y = b.eventType === "reviewed" ? l.get(b.id) ?? [] : [];
    let S = b;
    if (b.actor) {
      const k = h(b.actor.login);
      k !== void 0 && (S = {
        ...b,
        actor: k
      });
    }
    f.push({
      kind: "timeline",
      id: `timeline-${b.id}`,
      ts: rDt(b.createdAt),
      event: S,
      reviewThreads: y
    });
  }
  return f.sort((_, b) => _.kind === "openedPr" && b.kind !== "openedPr" ? -1 : b.kind === "openedPr" && _.kind !== "openedPr" ? 1 : _.ts - b.ts), f;
}
var u4_,
  NST = L({
    "pr-activity-events.js"() {
      "use strict";

      E(), CXe(), MST(), u4_ = 6e4;
    }
  });
import { c as LST } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as d4_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function OST(t) {
  return t.startsWith("@@") ? "header" : t.startsWith("\\ ") ? "context" : t.startsWith("+") ? "addition" : t.startsWith("-") ? "deletion" : "context";
}
function FST(t) {
  return t.startsWith("+") || t.startsWith("-") || t.startsWith(" ") ? t.slice(1) : t;
}
function uRc(t) {
  switch (t) {
    case "addition":
      return "added";
    case "deletion":
      return "removed";
    case "context":
    case "header":
      return "unchanged";
  }
}
function BST(t) {
  const e = t.split(`
`);
  let n,
    i,
    r = !1;
  const s = [];
  for (const o of e) {
    if (o.length === 0) continue;
    const a = OST(o);
    if (a === "header") {
      const c = o.match(h4_);
      if (c) {
        const u = Number(c[1]),
          d = Number(c[2]);
        !Number.isNaN(u) && !Number.isNaN(d) && (n = u, i = d, r = !0);
      }
      continue;
    }
    if (o.startsWith("\\ ")) continue;
    const l = FST(o);
    a === "addition" ? (s.push({
      type: uRc(a),
      content: l,
      originalLineNumber: void 0,
      modifiedLineNumber: i,
      modifiedTokenLineNumber: i
    }), i !== void 0 && (i += 1)) : a === "deletion" ? (s.push({
      type: uRc(a),
      content: l,
      originalLineNumber: n,
      modifiedLineNumber: void 0,
      originalTokenLineNumber: n
    }), n !== void 0 && (n += 1)) : (s.push({
      type: uRc(a),
      content: l,
      originalLineNumber: n,
      modifiedLineNumber: i,
      originalTokenLineNumber: n,
      modifiedTokenLineNumber: i
    }), n !== void 0 && (n += 1), i !== void 0 && (i += 1));
  }
  return r ? {
    lines: s,
    hasChanges: s.some(o => o.type !== "unchanged")
  } : {
    lines: [],
    hasChanges: !1
  };
}
function UST(t) {
  const e = [],
    n = [],
    i = t.map(r => r.type === "added" ? (n.push(r.content), {
      ...r,
      modifiedTokenLineNumber: n.length
    }) : r.type === "removed" ? (e.push(r.content), {
      ...r,
      originalTokenLineNumber: e.length
    }) : (e.push(r.content), n.push(r.content), {
      ...r,
      originalTokenLineNumber: e.length,
      modifiedTokenLineNumber: n.length
    }));
  return {
    diffResult: {
      lines: i,
      hasChanges: i.some(r => r.type !== "unchanged")
    },
    original: e.join(`
`),
    modified: n.join(`
`)
  };
}
function jST(t) {
  const e = LST(16),
    {
      diffHunk: n,
      thread: i
    } = t,
    {
      workspace: r
    } = _f(),
    s = ji(r, _Ee),
    o = sIc(s),
    {
      code: a
    } = h4n();
  let l;
  e[0] !== i.path ? (l = r0n(i.path), e[0] = i.path, e[1] = l) : l = e[1];
  const c = l;
  let u;
  if (e[2] !== n) {
    const f = BST(n),
      g = f.lines.length <= NUs ? f.lines : f.lines.slice(-NUs);
    u = UST(g), e[2] = n, e[3] = u;
  } else u = e[3];
  const d = u;
  if (d.diffResult.lines.length === 0) {
    let f;
    return e[4] !== i.path ? (f = d4_("div", {
      title: i.path,
      className: "glass-so031l glass-1q0q8m5 glass-17fyfba glass-1lliihq glass-uve7l6 glass-1jkygx glass-1rgtt3y glass-1o7kk3e glass-4b2ntj glass-jb2p0i glass-1wm8ruf glass-jbqb8w",
      children: "Diff context unavailable"
    }), e[4] = i.path, e[5] = f) : f = e[5], f;
  }
  let h;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (h = {
    className: "glass-so031l glass-1q0q8m5 glass-17fyfba glass-1ua6jya"
  }, e[6] = h) : h = e[6];
  let p;
  return e[7] !== a.fontSizePx || e[8] !== a.gutterFontSizePx || e[9] !== a.lineHeightPx || e[10] !== d.diffResult || e[11] !== d.modified || e[12] !== d.original || e[13] !== c || e[14] !== o ? (p = d4_(Tgi, {
    className: h.className,
    coloredLineNumbers: !0,
    contextLines: NUs,
    fontSizePx: a.fontSizePx,
    gutterFontSizePx: a.gutterFontSizePx,
    language: c,
    lineTokenizer: o,
    lineHeightPx: a.lineHeightPx,
    modified: d.modified,
    original: d.original,
    precomputedDiff: d.diffResult,
    showLineNumbers: "partial",
    showPlusMinus: !1,
    sync: !1,
    viewMode: "unified",
    wordWrap: !1
  }), e[7] = a.fontSizePx, e[8] = a.gutterFontSizePx, e[9] = a.lineHeightPx, e[10] = d.diffResult, e[11] = d.modified, e[12] = d.original, e[13] = c, e[14] = o, e[15] = p) : p = e[15], p;
}
var NUs,
  h4_,
  $ST = L({
    "pr-discussion-diff-hunk.react.js"() {
      "use strict";

      E(), YDe(), Rt(), oIc(), p4n(), Yn(), Xg(), NUs = 4, h4_ = /^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/;
    }
  });
import { c as HST } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as dRc } from "./react-runtime/react/esm-index-production.js";
import { jsx as W7e, jsxs as LUs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function hRc(t, e) {
  return t instanceof Error && t.message.trim() ? t.message : e;
}