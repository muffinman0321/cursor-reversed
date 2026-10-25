function mxc(t) {
  const e = $mT(14),
    {
      children: n,
      isSidebarResizing: i,
      onSidebarResizeMouseDown: r,
      side: s,
      sidebar: o,
      sidebarRef: a,
      sidebarWidth: l
    } = t;
  let c;
  e[0] !== i || e[1] !== r || e[2] !== s || e[3] !== o || e[4] !== a || e[5] !== l ? (c = o ? EL_("div", {
    "data-component": "diff-tab-sidebar",
    "data-resizing": i || void 0,
    "data-side": s,
    ref: a,
    ...{
      0: {
        className: "glass-78zum5 glass-dt5ytf glass-16grhtn glass-2lah0s glass-1n2onr6 glass-jbqb8w glass-b3r6kr glass-s1s249 glass-32b0ac glass-141kqco"
      },
      1: {
        className: "glass-78zum5 glass-dt5ytf glass-16grhtn glass-2lah0s glass-1n2onr6 glass-jbqb8w glass-b3r6kr glass-gfja2r glass-11pwa6s glass-1ws9gjp glass-e0pwq glass-19ypqd9 glass-1arpupx"
      }
    }[(s === "right") << 0],
    style: {
      width: l
    },
    children: [o, TL_(mYe, {
      isResizing: i,
      label: "Resize changes sidebar",
      onMouseDown: r,
      position: s === "left" ? "right" : "left",
      width: l
    })]
  }) : null, e[0] = i, e[1] = r, e[2] = s, e[3] = o, e[4] = a, e[5] = l, e[6] = c) : c = e[6];
  const u = c,
    d = s === "left" ? u : null;
  let h;
  e[7] !== n ? (h = TL_("div", {
    "data-component": "diff-tab-view-main",
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-b3r6kr",
    children: n
  }), e[7] = n, e[8] = h) : h = e[8];
  const p = s === "right" ? u : null;
  let f;
  return e[9] !== s || e[10] !== d || e[11] !== h || e[12] !== p ? (f = EL_("div", {
    "data-component": "diff-tab-view-body",
    "data-side": s,
    className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-b3r6kr",
    children: [d, h, p]
  }), e[9] = s, e[10] = d, e[11] = h, e[12] = p, e[13] = f) : f = e[13], f;
}
var IL_ = L({
  "diff-tab-changes-layout.react.js"() {
    "use strict";

    E(), fYe();
  }
});
function xL_(t) {
  return {
    added: t.additions,
    removed: t.deletions
  };
}
function K8s({
  filePaths: t,
  getStats: e
}) {
  let n = 0,
    i = 0;
  for (const r of t) {
    const s = e(r);
    n += s?.additions ?? 0, i += s?.deletions ?? 0;
  }
  return xL_({
    additions: n,
    deletions: i
  });
}
function HmT({
  activeScope: t,
  visibleLocalFilePaths: e,
  visibleLocalStatsByPath: n,
  lastTurnFilePaths: i,
  lastTurnStatsByPath: r,
  stagedFilePaths: s,
  getStagedStats: o,
  unstagedFilePaths: a,
  getUnstagedStats: l,
  committedFilePaths: c,
  getCommittedStats: u
}) {
  return [{
    scope: "uncommitted",
    label: e.length === 1 ? "1 File Changed" : `${e.length} Files Changed`,
    icon: "diff-multiple",
    fileCount: e.length,
    totals: xL_(ctn({
      filePaths: e,
      allChangesStatsByPath: n
    }))
  }, {
    scope: "lastTurn",
    label: "Last Agent Turn",
    icon: "git-compare",
    fileCount: i.length,
    totals: K8s({
      filePaths: i,
      getStats: h => r.get(h)
    })
  }, {
    scope: "staged",
    label: "Staged",
    icon: "diff-added",
    fileCount: s.length,
    totals: K8s({
      filePaths: s,
      getStats: o
    })
  }, {
    scope: "unstaged",
    label: "Unstaged",
    icon: "diff-ignored",
    fileCount: a.length,
    totals: K8s({
      filePaths: a,
      getStats: l
    })
  }, {
    scope: "branch",
    label: "Branch Changes",
    icon: "git-branch",
    fileCount: c.length,
    totals: K8s({
      filePaths: c,
      getStats: u
    })
  }].filter(h => h.scope !== t && h.fileCount > 0);
}
var WmT = L({
  "diff-tab-changes-scope-rows.js"() {
    "use strict";

    E(), eQ();
  }
});
function GmT(t) {
  const e = String(t.number),
    n = t.title.trim() || void 0;
  return {
    id: t.id,
    branchName: "",
    prUrl: t.url,
    label: n || `PR #${e}`,
    title: n,
    prNumber: e,
    icon: IAt(t.status)?.name ?? "git-pull-request"
  };
}
function qmT({
  agentPullRequests: t,
  catalogItems: e
}) {
  return SWl({
    preferredItems: t,
    fallbackItems: e.map(GmT)
  });
}
function zmT(t, e) {
  const n = e.trim().toLowerCase();
  return n.length === 0 ? [...t] : t.filter(i => {
    const r = i.prNumber?.toLowerCase() ?? "",
      s = i.title?.toLowerCase() ?? "",
      o = i.branchName.toLowerCase();
    return r.includes(n) || s.includes(n) || o.includes(n);
  });
}
var VmT = L({
  "diff-tab-empty-state-pr-search.js"() {
    "use strict";

    E(), wKe(), Jnv();
  }
});
import { c as fxc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as KmT, useState as YmT } from "./react-runtime/react/esm-index-production.js";
import { jsx as C3e, jsxs as AL_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function XmT(t) {
  const e = fxc(8),
    {
      activeScopeEmptyLabel: n,
      scopeSuggestions: i,
      onSelectScope: r
    } = t;
  let s;
  if (e[0] !== r || e[1] !== i) {
    let a;
    e[3] !== r ? (a = l => C3e(jne.Row, {
      leading: C3e($t, {
        color: "secondary",
        name: l.icon,
        size: "base"
      }),
      onSelect: () => r(l.scope),
      title: l.label,
      titleColor: "secondary",
      trailing: C3e(Jt, {
        size: "md",
        className: "glass-ss6m8b",
        children: C3e(zhe.Stats, {
          additions: l.totals.added,
          deletions: l.totals.removed
        })
      })
    }, l.scope), e[3] = r, e[4] = a) : a = e[4], s = i.map(a), e[0] = r, e[1] = i, e[2] = s;
  } else s = e[2];
  let o;
  return e[5] !== n || e[6] !== s ? (o = C3e(jne, {
    headingLevel: "none",
    title: n,
    children: s
  }), e[5] = n, e[6] = s, e[7] = o) : o = e[7], o;
}
function QmT() {
  const t = fxc(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = C3e(yp, {
    body: "Changes made on this branch will appear here",
    icon: "diff-multiple",
    iconVariant: "tab",
    title: "No Changes Yet"
  }), t[0] = e) : e = t[0], e;
}
function RL_(t) {
  const e = fxc(45),
    {
      activeScopeEmptyLabel: n,
      scopeSuggestions: i,
      contextBranch: r,
      contextBranchPrState: s,
      repoUrl: o,
      pullRequestEntries: a,
      onSelectScope: l,
      onSelectPullRequest: c
    } = t,
    {
      numericId: u
    } = fN();
  let d;
  e[0] !== u || e[1] !== o ? (d = {
    repoUrl: o,
    cursorUserId: u
  }, e[0] = u, e[1] = o, e[2] = d) : d = e[2];
  const h = _Wl(d);
  let p;
  e[3] !== r || e[4] !== s || e[5] !== a ? (p = {
    contextBranch: r,
    contextBranchPrState: s,
    pullRequestEntries: a
  }, e[3] = r, e[4] = s, e[5] = a, e[6] = p) : p = e[6];
  const f = LN_(p),
    [g, _] = YmT("");
  let b;
  e[7] !== g ? (b = g.trim(), e[7] = g, e[8] = b) : b = e[8];
  const y = b,
    S = y.length > 0,
    k = f.length > 0,
    w = h.requestItems;
  let T, I;
  e[9] !== S || e[10] !== w ? (T = () => {
    S && w();
  }, I = [S, w], e[9] = S, e[10] = w, e[11] = T, e[12] = I) : (T = e[11], I = e[12]), KmT(T, I);
  let A;
  e[13] !== h.items || e[14] !== S || e[15] !== f ? (A = S ? qmT({
    agentPullRequests: f,
    catalogItems: h.items
  }) : f, e[13] = h.items, e[14] = S, e[15] = f, e[16] = A) : A = e[16];
  const P = A;
  let M;
  e[17] !== P || e[18] !== y ? (M = zmT(P, y), e[17] = P, e[18] = y, e[19] = M) : M = e[19];
  const N = M;
  let O;
  e[20] === Symbol.for("react.memo_cache_sentinel") ? (O = Y => {
    _(Y);
  }, e[20] = O) : O = e[20];
  const U = O;
  let j;
  e[21] !== N || e[22] !== c ? (j = Y => {
    if (!Y.trim()) return;
    const Q = N[0];
    Q !== void 0 && c(Q.prUrl);
  }, e[21] = N, e[22] = c, e[23] = j) : j = e[23];
  const $ = j;
  if (!k && i.length === 0) {
    let Y;
    return e[24] === Symbol.for("react.memo_cache_sentinel") ? (Y = C3e(QmT, {}), e[24] = Y) : Y = e[24], Y;
  }
  let H;
  e[25] !== $ || e[26] !== k || e[27] !== g ? (H = k ? C3e(z_e.Search, {
    "aria-label": "Search pull requests",
    onValueChange: U,
    onSubmit: $,
    placeholder: "Pull Requests...",
    value: g
  }) : null, e[25] = $, e[26] = k, e[27] = g, e[28] = H) : H = e[28];
  let W;
  e[29] !== n || e[30] !== S || e[31] !== l || e[32] !== i ? (W = S ? null : C3e(XmT, {
    activeScopeEmptyLabel: n,
    onSelectScope: l,
    scopeSuggestions: i
  }), e[29] = n, e[30] = S, e[31] = l, e[32] = i, e[33] = W) : W = e[33];
  let z;
  e[34] !== N || e[35] !== k || e[36] !== S || e[37] !== c ? (z = k ? C3e(jne, {
    title: S ? "Results" : "Pull Requests",
    children: N.map(Y => {
      const Q = Y.prNumber ? `PR #${Y.prNumber}` : "Pull Request";
      return C3e(jne.Row, {
        leading: C3e($t, {
          color: exc(Y.icon) ?? "secondary",
          name: Y.icon,
          size: "base"
        }),
        onSelect: () => c(Y.prUrl),
        secondaryLabel: Y.title,
        title: Q,
        titleColor: "secondary"
      }, Y.prUrl);
    })
  }) : null, e[34] = N, e[35] = k, e[36] = S, e[37] = c, e[38] = z) : z = e[38];
  let K;
  e[39] !== W || e[40] !== z ? (K = AL_(z_e.Sections, {
    children: [W, z]
  }), e[39] = W, e[40] = z, e[41] = K) : K = e[41];
  let G;
  return e[42] !== H || e[43] !== K ? (G = AL_(z_e.Inline, {
    children: [H, K]
  }), e[42] = H, e[43] = K, e[44] = G) : G = e[44], G;
}
var ZmT = L({
  "diff-tab-empty-state.react.js"() {
    "use strict";

    E(), Rt(), HM(), yWl(), VmT(), UN_(), ON_();
  }
});
import { c as JmT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as efT } from "./react-runtime/react/esm-index-production.js";
function tfT(t) {
  const e = JmT(21);
  let n;
  e[0] !== t ? (n = y => {
    const S = t.onDidChangeFind(y);
    return () => S.dispose();
  }, e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  e[2] !== t ? (r = () => t.getFindSnapshot(), e[2] = t, e[3] = r) : r = e[3];
  const s = r,
    o = efT(i, s, s);
  let a;
  e[4] !== t ? (a = () => t.openFind(), e[4] = t, e[5] = a) : a = e[5];
  const l = a;
  let c;
  e[6] !== t ? (c = () => t.closeFind(), e[6] = t, e[7] = c) : c = e[7];
  const u = c;
  let d;
  e[8] !== t ? (d = y => t.setFindQuery(y), e[8] = t, e[9] = d) : d = e[9];
  const h = d;
  let p;
  e[10] !== t ? (p = () => t.nextFindMatch(), e[10] = t, e[11] = p) : p = e[11];
  const f = p;
  let g;
  e[12] !== t ? (g = () => t.previousFindMatch(), e[12] = t, e[13] = g) : g = e[13];
  const _ = g;
  let b;
  return e[14] !== u || e[15] !== f || e[16] !== l || e[17] !== _ || e[18] !== h || e[19] !== o ? (b = {
    snapshot: o,
    open: l,
    close: u,
    setQuery: h,
    nextMatch: f,
    prevMatch: _
  }, e[14] = u, e[15] = f, e[16] = l, e[17] = _, e[18] = h, e[19] = o, e[20] = b) : b = e[20], b;
}
var nfT = L({
  "use-glass-diff-find.react.js"() {
    "use strict";

    E();
  }
});
function YMt(t) {
  return t === void 0 ? "\u2014" : t < 1e3 ? `${t}ms` : `${(t / 1e3).toFixed(2)}s`;
}
function Z$i(t) {
  const e = new Date(t),
    n = String(e.getHours()).padStart(2, "0"),
    i = String(e.getMinutes()).padStart(2, "0"),
    r = String(e.getSeconds()).padStart(2, "0");
  return `${n}:${i}:${r}`;
}
var PL_ = L({
  "diff-meter-format.js"() {
    "use strict";

    E();
  }
});
import { c as ML_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useDeferredValue as ifT } from "./react-runtime/react/esm-index-production.js";
import { jsx as l6, jsxs as T3e, Fragment as rfT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function sfT(t, e) {
  const n = [`Service: ${t.service}`, `Status: ${t.status}`, `Started: ${Z$i(t.startedAt)}`],
    i = t.status === "ongoing" ? Math.max(0, e - t.startedAt) : t.durationMs;
  return n.push(`Duration: ${YMt(i)}`), t.callsite !== void 0 && n.push(`Callsite: ${t.callsite}`), n.push("", "Payload:", t.request ?? "(no payload captured)"), t.status === "error" ? n.push("", "Error:", t.errorMessage ?? t.errorName ?? "(no error detail)") : n.push("", "Response:", t.response ?? "(no response captured)"), n.join(`
`);
}
function ofT(t) {
  const e = ML_(30),
    {
      request: n,
      now: i,
      onShowDetail: r
    } = t,
    s = DL_[n.status];
  let o;
  e[0] !== i || e[1] !== n.durationMs || e[2] !== n.startedAt || e[3] !== n.status ? (o = n.status === "ongoing" ? YMt(Math.max(0, i - n.startedAt)) : YMt(n.durationMs), e[0] = i, e[1] = n.durationMs, e[2] = n.startedAt, e[3] = n.status, e[4] = o) : o = e[4];
  const a = o;
  let l;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    className: "glass--default-marker glass-1n2onr6 glass-78zum5 glass-6s0dn4 glass-ehausa glass-9f619 glass-uve7l6 glass-17v7654 glass-1rgtt3y glass-1lfpczk glass-1njmyyh glass-y7i79c glass-1talola glass-famn59 glass-jbqb8w glass-qjnua1 glass-kllzjf glass-1mgdw5j glass-1kx8vu glass-ninqof glass-1hmns74 glass-1y3wzot glass-65nclm glass-17lbwiy glass-y80zi5 glass-bc6hcl glass-jyslct glass-h8yej3 glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1pd3egz glass-15bjb6t glass-1heor9g glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-1b4hy2t glass-1ws9gjp glass-1tnzt7h glass-1pjslub glass-18o3ruo glass-dpxx8g glass-1ypdohk"
  }, e[5] = l) : l = e[5];
  let c;
  e[6] !== r || e[7] !== n ? (c = () => r(n), e[6] = r, e[7] = n, e[8] = c) : c = e[8];
  let u;
  e[9] !== s.label || e[10] !== s.variant ? (u = l6(EB, {
    pill: !0,
    size: "sm",
    variant: s.variant,
    children: s.label
  }), e[9] = s.label, e[10] = s.variant, e[11] = u) : u = e[11];
  let d;
  e[12] !== n.op ? (d = l6(Jt, {
    color: "primary",
    rootStyle: gxc.rowName,
    size: "lg",
    truncate: !0,
    variant: "code",
    children: n.op
  }), e[12] = n.op, e[13] = d) : d = e[13];
  let h;
  e[14] !== n.callsite ? (h = n.callsite ? l6(Jt, {
    color: "tertiary",
    size: "sm",
    truncate: !0,
    children: n.callsite
  }) : null, e[14] = n.callsite, e[15] = h) : h = e[15];
  let p;
  e[16] !== n.startedAt ? (p = Z$i(n.startedAt), e[16] = n.startedAt, e[17] = p) : p = e[17];
  let f;
  e[18] !== p ? (f = l6(Jt, {
    color: "tertiary",
    numeric: !0,
    size: "sm",
    children: p
  }), e[18] = p, e[19] = f) : f = e[19];
  const g = n.status === "error" ? "red" : "secondary";
  let _;
  e[20] !== a || e[21] !== g ? (_ = l6(Jt, {
    color: g,
    numeric: !0,
    rootStyle: gxc.duration,
    size: "lg",
    children: a
  }), e[20] = a, e[21] = g, e[22] = _) : _ = e[22];
  let b;
  return e[23] !== _ || e[24] !== c || e[25] !== u || e[26] !== d || e[27] !== h || e[28] !== f ? (b = T3e("button", {
    ...l,
    "data-clickable": !0,
    "data-diff-meter-row": !0,
    onClick: c,
    type: "button",
    children: [u, d, h, f, _]
  }), e[23] = _, e[24] = c, e[25] = u, e[26] = d, e[27] = h, e[28] = f, e[29] = b) : b = e[29], b;
}
function afT(t) {
  const e = ML_(74),
    {
      snapshot: n,
      now: i,
      endpoint: r,
      searchQuery: s,
      onEndpointChange: o,
      onSearchQueryChange: a
    } = t,
    {
      alert: l
    } = XGe();
  let c;
  if (e[0] !== n.recentRequests) {
    const y = new Map();
    for (const S of n.recentRequests) y.set(S.op, (y.get(S.op) ?? 0) + 1);
    c = [...y.entries()].sort(cfT), e[0] = n.recentRequests, e[1] = c;
  } else c = e[1];
  const u = c,
    d = ifT(s);
  let h;
  e[2] !== d ? (h = d.trim().toLowerCase(), e[2] = d, e[3] = h) : h = e[3];
  const p = h;
  let f;
  if (e[4] !== r || e[5] !== p || e[6] !== n.recentRequests) {
    let y;
    e[8] !== r || e[9] !== p ? (y = S => r !== void 0 && S.op !== r ? !1 : p.length === 0 ? !0 : [S.op, S.service, S.callsite, S.status, S.errorName].some(k => k?.toLowerCase().includes(p)), e[8] = r, e[9] = p, e[10] = y) : y = e[10], f = n.recentRequests.filter(y), e[4] = r, e[5] = p, e[6] = n.recentRequests, e[7] = f;
  } else f = e[7];
  const g = f;
  let _, b;
  if (e[11] !== l || e[12] !== r || e[13] !== u || e[14] !== g || e[15] !== i || e[16] !== o || e[17] !== a || e[18] !== s || e[19] !== n.errorCount || e[20] !== n.inFlightCount || e[21] !== n.recentRequests.length || e[22] !== n.totalRequests) {
    b = Symbol.for("react.early_return_sentinel");
    e: {
      const y = g.slice(0, LL_);
      let S;
      e[25] !== l || e[26] !== i ? (S = oe => {
        l({
          title: oe.op,
          description: l6("pre", {
            style: NL_,
            children: sfT(oe, i)
          }),
          regretAction: {
            label: "Close"
          }
        });
      }, e[25] = l, e[26] = i, e[27] = S) : S = e[27];
      const k = S;
      if (n.recentRequests.length === 0) {
        let oe;
        e[28] === Symbol.for("react.memo_cache_sentinel") ? (oe = T3e("div", {
          className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-l56j7k glass-11twubx glass-i3av73 glass-1avjwpx glass-1jkygx glass-ab0n8b glass-1o7kk3e glass-2b8uid",
          children: [l6(Jt, {
            color: "secondary",
            size: "lg",
            children: "No SCM requests yet"
          }), l6(Jt, {
            color: "tertiary",
            size: "sm",
            children: "Open the diff to drive requests. Data accumulates while the meter is on and resets on app restart."
          })]
        }), e[28] = oe) : oe = e[28], b = oe;
        break e;
      }
      let w;
      e[29] === Symbol.for("react.memo_cache_sentinel") ? (w = l6(Jt, {
        color: "secondary",
        size: "md",
        children: "Requests"
      }), e[29] = w) : w = e[29];
      let T;
      e[30] !== n.totalRequests ? (T = T3e("span", {
        className: "glass-3nfvp2 glass-1pha0wt glass-11twubx",
        children: [w, l6(Jt, {
          color: "primary",
          numeric: !0,
          size: "md",
          weight: "medium",
          children: n.totalRequests
        })]
      }), e[30] = n.totalRequests, e[31] = T) : T = e[31];
      let I;
      e[32] === Symbol.for("react.memo_cache_sentinel") ? (I = l6(Jt, {
        color: "secondary",
        size: "md",
        children: "In-flight"
      }), e[32] = I) : I = e[32];
      const A = n.inFlightCount > 0 ? "cyan" : "primary";
      let P;
      e[33] !== n.inFlightCount || e[34] !== A ? (P = T3e("span", {
        className: "glass-3nfvp2 glass-1pha0wt glass-11twubx",
        children: [I, l6(Jt, {
          color: A,
          numeric: !0,
          size: "md",
          weight: "medium",
          children: n.inFlightCount
        })]
      }), e[33] = n.inFlightCount, e[34] = A, e[35] = P) : P = e[35];
      let M;
      e[36] === Symbol.for("react.memo_cache_sentinel") ? (M = l6(Jt, {
        color: "secondary",
        size: "md",
        children: "Errors"
      }), e[36] = M) : M = e[36];
      const N = n.errorCount > 0 ? "red" : "primary";
      let O;
      e[37] !== n.errorCount || e[38] !== N ? (O = T3e("span", {
        className: "glass-3nfvp2 glass-1pha0wt glass-11twubx",
        children: [M, l6(Jt, {
          color: N,
          numeric: !0,
          size: "md",
          weight: "medium",
          children: n.errorCount
        })]
      }), e[37] = n.errorCount, e[38] = N, e[39] = O) : O = e[39];
      let U;
      e[40] !== P || e[41] !== O || e[42] !== T ? (U = T3e("div", {
        className: "glass-78zum5 glass-1a02dak glass-1pha0wt glass-ehausa glass-j1vagl",
        children: [T, P, O]
      }), e[40] = P, e[41] = O, e[42] = T, e[43] = U) : U = e[43];
      let j;
      e[44] === Symbol.for("react.memo_cache_sentinel") ? (j = l6(Fu.Icon, {
        "aria-hidden": !0,
        name: "search"
      }), e[44] = j) : j = e[44];
      let $;
      e[45] !== a ? ($ = oe => a(oe.currentTarget.value), e[45] = a, e[46] = $) : $ = e[46];
      let H;
      e[47] !== s || e[48] !== $ ? (H = l6(Fu.Input, {
        "aria-label": "Search SCM requests",
        autoComplete: "off",
        onChange: $,
        placeholder: "Search requests",
        spellCheck: !1,
        value: s
      }), e[47] = s, e[48] = $, e[49] = H) : H = e[49];
      let W;
      e[50] !== a || e[51] !== s.length ? (W = s.length > 0 ? l6(Fu.IconButton, {
        "aria-label": "Clear search",
        icon: "close",
        onClick: () => a("")
      }) : null, e[50] = a, e[51] = s.length, e[52] = W) : W = e[52];
      let z;
      e[53] !== H || e[54] !== W ? (z = l6("div", {
        className: "glass-afpxmx glass-193iq5w",
        children: T3e(Fu.Root, {
          size: "md",
          children: [j, H, W]
        })
      }), e[53] = H, e[54] = W, e[55] = z) : z = e[55];
      const K = r ?? "All endpoints";
      let G;
      e[56] !== K ? (G = l6(mn.Trigger, {
        children: l6(Fn, {
          "aria-label": "Filter SCM requests by endpoint",
          size: "md",
          variant: "secondary",
          leadingIcon: "funnel-simple",
          trailingIcon: "chevron-down",
          children: K
        })
      }), e[56] = K, e[57] = G) : G = e[57];
      let Y;
      e[58] !== o ? (Y = oe => o(oe === "" ? void 0 : oe), e[58] = o, e[59] = Y) : Y = e[59];
      const Q = r ?? "";
      let X;
      e[60] === Symbol.for("react.memo_cache_sentinel") ? (X = l6(mn.RadioItem, {
        closeOnSelect: !0,
        value: "",
        children: "All endpoints"
      }), e[60] = X) : X = e[60];
      let ee;
      e[61] !== u ? (ee = u.map(lfT), e[61] = u, e[62] = ee) : ee = e[62];
      let te;
      e[63] !== Y || e[64] !== Q || e[65] !== ee ? (te = l6(mn.Content, {
        "aria-label": "SCM request endpoint",
        maxHeight: 320,
        children: T3e(mn.RadioGroup, {
          "aria-label": "SCM request endpoint",
          onValueChange: Y,
          value: Q,
          children: [X, ee]
        })
      }), e[63] = Y, e[64] = Q, e[65] = ee, e[66] = te) : te = e[66];
      let ie;
      e[67] !== G || e[68] !== te ? (ie = T3e(mn, {
        children: [G, te]
      }), e[67] = G, e[68] = te, e[69] = ie) : ie = e[69];
      const re = g.length > y.length ? T3e(Jt, {
        color: "tertiary",
        numeric: !0,
        size: "sm",
        children: ["Showing latest ", y.length, " of ", g.length]
      }) : null;
      let se;
      e[70] !== z || e[71] !== ie || e[72] !== re ? (se = T3e("div", {
        className: "glass-78zum5 glass-6s0dn4 glass-1a02dak glass-11twubx glass-13ly8rp glass-cnij5n",
        children: [z, ie, re]
      }), e[70] = z, e[71] = ie, e[72] = re, e[73] = se) : se = e[73], _ = T3e(rfT, {
        children: [U, se, g.length === 0 ? l6("div", {
          className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-l56j7k glass-11twubx glass-i3av73 glass-1avjwpx glass-1jkygx glass-ab0n8b glass-1o7kk3e glass-2b8uid",
          children: l6(Jt, {
            color: "secondary",
            size: "lg",
            children: "No SCM requests match these filters"
          })
        }) : l6("div", {
          className: "glass-78zum5 glass-dt5ytf glass-9f619 glass-si6jve glass-f6zju3 glass-g31tg3 glass-cnij5n glass-43mhey glass-1vb4fzf glass-14gibnr glass-1u51yxl glass-10a2chs glass-f1vpex glass-zvx7k4",
          children: y.map(oe => l6(ofT, {
            now: i,
            onShowDetail: k,
            request: oe
          }, oe.id))
        })]
      });
    }
    e[11] = l, e[12] = r, e[13] = u, e[14] = g, e[15] = i, e[16] = o, e[17] = a, e[18] = s, e[19] = n.errorCount, e[20] = n.inFlightCount, e[21] = n.recentRequests.length, e[22] = n.totalRequests, e[23] = _, e[24] = b;
  } else _ = e[23], b = e[24];
  return b !== Symbol.for("react.early_return_sentinel") ? b : _;
}
function lfT(t) {
  const [e, n] = t;
  return l6(mn.RadioItem, {
    closeOnSelect: !0,
    indicatorPosition: "leading",
    trailing: l6(Jt, {
      color: "tertiary",
      numeric: !0,
      size: "sm",
      children: n
    }),
    value: e,
    children: e
  }, e);
}
function cfT(t, e) {
  const [n] = t,
    [i] = e;
  return n.localeCompare(i);
}
var gxc,
  DL_,
  NL_,
  LL_,
  ufT = L({
    "diff-meter-scm-tab.react.js"() {
      "use strict";

      E(), Rt(), PL_(), gxc = {
        rowName: {
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-1t1x2f9",
          k7Eaqz: "glass-euugli",
          $$css: !0
        },
        duration: {
          kmuXW: "glass-2lah0s",
          k7Eaqz: "glass-9hgts1",
          k9WMMc: "glass-1hr2gdg",
          $$css: !0
        }
      }, DL_ = {
        ongoing: {
          variant: "warn",
          label: "running"
        },
        success: {
          variant: "success",
          label: "ok"
        },
        error: {
          variant: "danger",
          label: "error"
        }
      }, NL_ = {
        margin: 0,
        maxHeight: 320,
        overflow: "auto",
        whiteSpace: "pre-wrap",
        wordBreak: "break-word",
        fontFamily: "var(--monospace-font-family, monospace)",
        fontSize: 12,
        lineHeight: 1.5
      }, LL_ = 500;
    }
  });
import { useSyncExternalStore as OL_ } from "./react-runtime/react/esm-index-production.js";
function vxc() {
  return OL_(dat.subscribe, dat.getSnapshot, dat.getSnapshot);
}
function dfT() {
  return OL_(DRt.subscribe, DRt.getSnapshot, DRt.getSnapshot);
}
var FL_ = L({
  "use-git-diff-meter.react.js"() {
    "use strict";

    E(), uis(), y2s();
  }
});
import { c as SXe } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as hfT, useState as xBn } from "./react-runtime/react/esm-index-production.js";
import { jsx as Qg, jsxs as x7, Fragment as BL_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function pfT(t, e) {
  const n = Math.max(bxc, e - jL_);
  return Math.min(Math.max(t, bxc), n);
}
function _xc(t) {
  const e = SXe(5),
    {
      title: n
    } = t;
  let i;
  e[0] !== n ? (i = Qg(Jt, {
    color: "secondary",
    size: "lg",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1];
  let r;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (r = Qg(Jt, {
    color: "tertiary",
    size: "sm",
    children: "Open the diff to drive requests. Data accumulates while the meter is on and resets on app restart."
  }), e[2] = r) : r = e[2];
  let s;
  return e[3] !== i ? (s = x7("div", {
    className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-l56j7k glass-11twubx glass-i3av73 glass-1avjwpx glass-1jkygx glass-ab0n8b glass-1o7kk3e glass-2b8uid",
    children: [i, r]
  }), e[3] = i, e[4] = s) : s = e[4], s;
}
function ABn(t) {
  const e = SXe(11),
    {
      label: n,
      value: i,
      valueColor: r,
      accentValue: s
    } = t,
    o = r === void 0 ? "primary" : r;
  let a;
  e[0] !== n ? (a = Qg(Jt, {
    color: "secondary",
    size: "md",
    children: n
  }), e[0] = n, e[1] = a) : a = e[1];
  let l;
  e[2] !== i || e[3] !== o ? (l = Qg(Jt, {
    color: o,
    numeric: !0,
    size: "md",
    weight: "medium",
    children: i
  }), e[2] = i, e[3] = o, e[4] = l) : l = e[4];
  let c;
  e[5] !== s ? (c = s !== void 0 && s > 0 ? x7(Jt, {
    color: "cyan",
    numeric: !0,
    size: "md",
    weight: "medium",
    children: ["(", s, ")"]
  }) : null, e[5] = s, e[6] = c) : c = e[6];
  let u;
  return e[7] !== a || e[8] !== l || e[9] !== c ? (u = x7("span", {
    className: "glass-3nfvp2 glass-1pha0wt glass-11twubx",
    children: [a, l, c]
  }), e[7] = a, e[8] = l, e[9] = c, e[10] = u) : u = e[10], u;
}
function mfT(t) {
  const e = SXe(36),
    {
      series: n
    } = t;
  if (n.length === 0) {
    let k;
    return e[0] === Symbol.for("react.memo_cache_sentinel") ? (k = Qg("div", {
      className: "glass-78zum5 glass-dt5ytf glass-pkkfsy glass-6s0dn4 glass-l56j7k glass-1edz59j glass-2b8uid",
      children: Qg(Jt, {
        color: "tertiary",
        size: "sm",
        children: "Collecting live samples\u2026 one dot every 2s."
      })
    }), e[0] = k) : k = e[0], k;
  }
  let i;
  e[1] !== n ? (i = Math.max(0, ...n.map(gfT)), e[1] = n, e[2] = i) : i = e[2];
  const r = i,
    s = Math.max(1, r),
    o = Math.max(1, n.length - 1);
  let a;
  e[3] !== o || e[4] !== n.length ? (a = k => n.length === 1 ? 0 : k / o * 100, e[3] = o, e[4] = n.length, e[5] = a) : a = e[5];
  const l = a;
  let c;
  e[6] !== s ? (c = k => yxc + (1 - k / s) * (100 - yxc - WL_), e[6] = s, e[7] = c) : c = e[7];
  const u = c;
  let d;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (d = J$i.map(ffT), e[8] = d) : d = e[8];
  let h;
  e[9] !== r ? (h = x7("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-1oot3zn",
    children: [d, x7(Jt, {
      color: "tertiary",
      rootStyle: oQ.chartPeak,
      size: "sm",
      children: ["peak ", r]
    })]
  }), e[9] = r, e[10] = h) : h = e[10];
  let p;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    height: HL_
  }, e[11] = p) : p = e[11];
  let f;
  e[12] !== n || e[13] !== l || e[14] !== u ? (f = J$i.map(k => Qg("polyline", {
    className: "glass-bh8q5q glass-hr4kjn glass-1f6yumg glass-1owpc8m glass-13efnbd",
    points: n.map((w, T) => `${l(T)},${u(w[k.key])}`).join(" "),
    style: {
      stroke: k.color
    }
  }, k.key)), e[12] = n, e[13] = l, e[14] = u, e[15] = f) : f = e[15];
  let g;
  e[16] !== f ? (g = Qg("svg", {
    className: "glass-10l6tqk glass-13vifvy glass-3m8u43 glass-1ey2m1c glass-u96u03 glass-h8yej3 glass-5yr21d glass-1plvlek glass-ryxfnj",
    preserveAspectRatio: "none",
    viewBox: "0 0 100 100",
    children: f
  }), e[16] = f, e[17] = g) : g = e[17];
  let _;
  e[18] !== n || e[19] !== l || e[20] !== u ? (_ = J$i.flatMap(k => n.map((w, T) => Qg("span", {
    className: "glass-10l6tqk glass-nythym glass-1gc0yls glass-1xgkolo glass-19887o6 glass-1qlrwul glass-99hwvi glass-11lhmoz glass-47corl",
    "aria-hidden": !0,
    style: {
      backgroundColor: k.color,
      left: `${l(T)}%`,
      top: `${u(w[k.key])}%`
    }
  }, `${k.key}-${T}`))), e[18] = n, e[19] = l, e[20] = u, e[21] = _) : _ = e[21];
  let b;
  if (e[22] !== o || e[23] !== n || e[24] !== l) {
    let k;
    e[26] !== o || e[27] !== l ? (k = (w, T) => Qg(Cs, {
      content: x7("div", {
        className: "glass-78zum5 glass-dt5ytf glass-137clkk",
        children: [Qg(Jt, {
          color: "tertiary",
          numeric: !0,
          size: "sm",
          children: Z$i(w.t)
        }), J$i.map(I => x7(Jt, {
          color: "primary",
          numeric: !0,
          size: "sm",
          children: [I.label, ": ", w[I.key]]
        }, I.key))]
      }),
      placement: "top",
      children: Qg("span", {
        className: "glass-10l6tqk glass-13vifvy glass-1ey2m1c glass-uuh30 glass-jbqb8w glass-qjnua1",
        style: {
          left: `${l(T)}%`,
          width: `${100 / o}%`
        }
      })
    }, `col-${T}`), e[26] = o, e[27] = l, e[28] = k) : k = e[28], b = n.map(k), e[22] = o, e[23] = n, e[24] = l, e[25] = b;
  } else b = e[25];
  let y;
  e[29] !== b || e[30] !== g || e[31] !== _ ? (y = x7("div", {
    className: "glass-1n2onr6 glass-h8yej3",
    style: p,
    children: [g, _, b]
  }), e[29] = b, e[30] = g, e[31] = _, e[32] = y) : y = e[32];
  let S;
  return e[33] !== y || e[34] !== h ? (S = x7("div", {
    className: "glass-78zum5 glass-dt5ytf glass-pkkfsy",
    children: [h, y]
  }), e[33] = y, e[34] = h, e[35] = S) : S = e[35], S;
}
function ffT(t) {
  return x7("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx",
    children: [Qg("span", {
      className: "glass-1fsd2vl glass-2tmxiw glass-1szi7b0 glass-1w8hd2q glass-1jyzfkr glass-12z1xqx",
      "aria-hidden": !0,
      style: {
        backgroundColor: t.color
      }
    }), Qg(Jt, {
      color: "secondary",
      size: "sm",
      children: t.label
    })]
  }, t.key);
}
function gfT(t) {
  return Math.max(t.inFlight, t.running);
}
function vfT(t) {
  const e = SXe(27),
    {
      snapshot: n
    } = t,
    i = Math.max(0, n.spawnedGitProcessCount - n.runningGitProcessCount);
  let r;
  e[0] !== n.totalRequests ? (r = Qg(ABn, {
    label: "Requests",
    value: n.totalRequests
  }), e[0] = n.totalRequests, e[1] = r) : r = e[1];
  const s = n.inFlightCount > 0 ? "cyan" : "primary";
  let o;
  e[2] !== n.inFlightCount || e[3] !== s ? (o = Qg(ABn, {
    label: "In-flight",
    value: n.inFlightCount,
    valueColor: s
  }), e[2] = n.inFlightCount, e[3] = s, e[4] = o) : o = e[4];
  let a;
  e[5] !== n.settledCount ? (a = Qg(ABn, {
    label: "Settled",
    value: n.settledCount
  }), e[5] = n.settledCount, e[6] = a) : a = e[6];
  const l = n.errorCount > 0 ? "red" : "primary";
  let c;
  e[7] !== n.errorCount || e[8] !== l ? (c = Qg(ABn, {
    label: "Errors",
    value: n.errorCount,
    valueColor: l
  }), e[7] = n.errorCount, e[8] = l, e[9] = c) : c = e[9];
  let u;
  e[10] !== i || e[11] !== n.runningGitProcessCount ? (u = Qg(ABn, {
    accentValue: n.runningGitProcessCount,
    label: "Git processes",
    value: i
  }), e[10] = i, e[11] = n.runningGitProcessCount, e[12] = u) : u = e[12];
  let d;
  e[13] !== n.aggregates.length ? (d = Qg(ABn, {
    label: "Operations",
    value: n.aggregates.length
  }), e[13] = n.aggregates.length, e[14] = d) : d = e[14];
  let h;
  e[15] !== r || e[16] !== o || e[17] !== a || e[18] !== c || e[19] !== u || e[20] !== d ? (h = x7("div", {
    className: "glass-78zum5 glass-1a02dak glass-1pha0wt glass-ehausa glass-j1vagl",
    children: [r, o, a, c, u, d]
  }), e[15] = r, e[16] = o, e[17] = a, e[18] = c, e[19] = u, e[20] = d, e[21] = h) : h = e[21];
  let p;
  e[22] !== n.series ? (p = Qg(mfT, {
    series: n.series
  }), e[22] = n.series, e[23] = p) : p = e[23];
  let f;
  return e[24] !== p || e[25] !== h ? (f = x7("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1qqbgdy glass-13ly8rp",
    children: [h, p]
  }), e[24] = p, e[25] = h, e[26] = f) : f = e[26], f;
}
function _fT(t) {
  const e = SXe(27),
    {
      aggregate: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    className: "glass--default-marker glass-1n2onr6 glass-78zum5 glass-6s0dn4 glass-ehausa glass-9f619 glass-uve7l6 glass-17v7654 glass-1rgtt3y glass-1lfpczk glass-1njmyyh glass-y7i79c glass-1talola glass-famn59 glass-jbqb8w glass-qjnua1 glass-kllzjf glass-1mgdw5j glass-1kx8vu glass-ninqof glass-1hmns74 glass-1y3wzot glass-65nclm glass-17lbwiy glass-y80zi5 glass-bc6hcl"
  }, e[0] = i) : i = e[0];
  const r = n.inFlight > 0 || void 0;
  let s;
  e[1] !== n.op ? (s = Qg(Jt, {
    color: "primary",
    rootStyle: oQ.rowName,
    size: "lg",
    truncate: !0,
    variant: "code",
    children: n.op
  }), e[1] = n.op, e[2] = s) : s = e[2];
  let o;
  e[3] !== n.count ? (o = Qg(Jt, {
    color: "secondary",
    numeric: !0,
    rootStyle: oQ.metric,
    size: "lg",
    children: n.count
  }), e[3] = n.count, e[4] = o) : o = e[4];
  const a = n.inFlight > 0 ? "cyan" : "tertiary";
  let l;
  e[5] !== n.inFlight || e[6] !== a ? (l = Qg(Jt, {
    color: a,
    numeric: !0,
    rootStyle: oQ.metric,
    size: "lg",
    children: n.inFlight
  }), e[5] = n.inFlight, e[6] = a, e[7] = l) : l = e[7];
  let c;
  e[8] !== n.avgDurationMs ? (c = YMt(n.avgDurationMs), e[8] = n.avgDurationMs, e[9] = c) : c = e[9];
  let u;
  e[10] !== c ? (u = Qg(Jt, {
    color: "secondary",
    numeric: !0,
    rootStyle: oQ.metric,
    size: "lg",
    children: c
  }), e[10] = c, e[11] = u) : u = e[11];
  let d;
  e[12] !== n.maxDurationMs ? (d = YMt(n.maxDurationMs), e[12] = n.maxDurationMs, e[13] = d) : d = e[13];
  let h;
  e[14] !== d ? (h = Qg(Jt, {
    color: "secondary",
    numeric: !0,
    rootStyle: oQ.metric,
    size: "lg",
    children: d
  }), e[14] = d, e[15] = h) : h = e[15];
  const p = n.errorCount > 0 ? "red" : "tertiary";
  let f;
  e[16] !== n.errorCount || e[17] !== p ? (f = Qg(Jt, {
    color: p,
    numeric: !0,
    rootStyle: oQ.metric,
    size: "lg",
    children: n.errorCount
  }), e[16] = n.errorCount, e[17] = p, e[18] = f) : f = e[18];
  let g;
  return e[19] !== h || e[20] !== f || e[21] !== r || e[22] !== s || e[23] !== o || e[24] !== l || e[25] !== u ? (g = x7("div", {
    ...i,
    "data-active": r,
    "data-diff-meter-row": !0,
    children: [s, o, l, u, h, f]
  }), e[19] = h, e[20] = f, e[21] = r, e[22] = s, e[23] = o, e[24] = l, e[25] = u, e[26] = g) : g = e[26], g;
}