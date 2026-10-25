function EdT(t) {
  const e = VIc(28),
    {
      displayedBranchName: n,
      mode: i,
      onViewBranch: r
    } = t,
    {
      workspace: s,
      resolvedAgentReference: o
    } = _f(),
    a = ji(s, iq),
    l = utn(a),
    c = zu(o.pullRequestStates),
    u = mdT(o.header.trackedGitRepos),
    d = zu(o.header.lastUpdatedAt),
    h = CdT(a);
  let p;
  e[0] !== d || e[1] !== o.header.createdAt ? (p = F8s(d) ?? F8s(o.header.createdAt), e[0] = d, e[1] = o.header.createdAt, e[2] = p) : p = e[2];
  const f = p;
  let g;
  e[3] !== c || e[4] !== l.repositories || e[5] !== o ? (g = SdT({
    repositories: l.repositories,
    pullRequestEntries: c,
    agent: o
  }), e[3] = c, e[4] = l.repositories, e[5] = o, e[6] = g) : g = e[6];
  const _ = g;
  let b;
  e[7] !== _ ? (b = [..._.values()].flat(), e[7] = _, e[8] = b) : b = e[8];
  const S = s5i(b),
    k = l.selectedRepositoryId ?? l.activeRepositoryId;
  let w;
  if (e[9] !== h || e[10] !== n || e[11] !== f || e[12] !== i || e[13] !== r || e[14] !== _ || e[15] !== S || e[16] !== l || e[17] !== k || e[18] !== u) {
    const A = kdT({
      repositories: l.repositories,
      activeRepositoryId: k,
      currentBranchName: h,
      displayedBranchName: n,
      pullRequestEntriesByRepoPath: _,
      trackedGitRepos: u,
      fallbackUpdatedAt: f,
      pullRequestStatesSnapshot: S
    });
    let P;
    e[20] !== r || e[21] !== l.activeRepositoryId || e[22] !== l.repositories || e[23] !== l.selectRepository || e[24] !== l.selectedRepositoryId ? (P = N => {
      const O = l.repositories.find(U => U.id === N.repoName);
      TdT({
        selection: N,
        targetRepositoryId: O?.id,
        currentRepositoryId: l.selectedRepositoryId ?? l.activeRepositoryId,
        selectRepository: l.selectRepository,
        onViewBranch: r
      });
    }, e[20] = r, e[21] = l.activeRepositoryId, e[22] = l.repositories, e[23] = l.selectRepository, e[24] = l.selectedRepositoryId, e[25] = P) : P = e[25], w = wdT({
      mode: i,
      onSelectBranch: P,
      repos: A
    }), e[9] = h, e[10] = n, e[11] = f, e[12] = i, e[13] = r, e[14] = _, e[15] = S, e[16] = l, e[17] = k, e[18] = u, e[19] = w;
  } else w = e[19];
  const T = w;
  if (!T) return null;
  let I;
  return e[26] !== T ? (I = cdT(odT, {
    ...T
  }), e[26] = T, e[27] = I) : I = e[27], I;
}
var IdT = L({
  "scm-branch-picker.react.js"() {
    "use strict";

    E(), nS(), eme(), kd(), Yn(), eQ(), JX(), ldT(), Xg(), WLn();
  }
});
import { c as UEe } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useLayoutEffect as xdT, useRef as AdT, useState as RdT } from "./react-runtime/react/esm-index-production.js";
import { jsxs as N7e, jsx as Bw, Fragment as PdT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function cN_(t) {
  const e = UEe(13),
    {
      totals: n,
      size: i,
      statColor: r
    } = t;
  if (n.added <= 0 && n.removed <= 0) return null;
  const s = r === "on-trigger-hover",
    o = r === "on-row-active";
  let a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    0: {
      className: "glass-3nfvp2 glass-6s0dn4 glass-pkkfsy glass-2lah0s glass-ss6m8b glass-o5v014 glass-11wthnw"
    },
    1: {
      className: "glass-3nfvp2 glass-6s0dn4 glass-pkkfsy glass-2lah0s glass-ss6m8b glass-o5v014 glass-1wm8ruf"
    }
  }, e[0] = a) : a = e[0];
  const l = a[(i === "sm") << 0];
  let c;
  e[1] !== o || e[2] !== s || e[3] !== n.added ? (c = n.added > 0 ? N7e("span", {
    ...{
      0: {
        className: "glass-t1zr94 glass-1gkcdzu"
      },
      2: {
        className: "glass-1gkcdzu glass-1e4uaio glass-18hegte"
      },
      1: {
        className: "glass-1gkcdzu glass-1e4uaio glass-rt2z9f glass-13jsmtx"
      },
      3: {
        className: "glass-1gkcdzu glass-1e4uaio glass-rt2z9f glass-13jsmtx"
      }
    }[!!s << 1 | !!o << 0],
    children: ["+", n.added]
  }) : null, e[1] = o, e[2] = s, e[3] = n.added, e[4] = c) : c = e[4];
  let u;
  e[5] !== o || e[6] !== s || e[7] !== n.removed ? (u = n.removed > 0 ? N7e("span", {
    ...{
      0: {
        className: "glass-r243le glass-1evhete"
      },
      2: {
        className: "glass-1evhete glass-1e4uaio glass-18hegte"
      },
      1: {
        className: "glass-1evhete glass-1e4uaio glass-rt2z9f glass-13jsmtx"
      },
      3: {
        className: "glass-1evhete glass-1e4uaio glass-rt2z9f glass-13jsmtx"
      }
    }[!!s << 1 | !!o << 0],
    children: ["-", n.removed]
  }) : null, e[5] = o, e[6] = s, e[7] = n.removed, e[8] = u) : u = e[8];
  let d;
  return e[9] !== l || e[10] !== c || e[11] !== u ? (d = N7e("span", {
    ...l,
    children: [c, u]
  }), e[9] = l, e[10] = c, e[11] = u, e[12] = d) : d = e[12], d;
}
function uN_(t) {
  const e = UEe(2),
    {
      count: n
    } = t;
  if (n <= 0) return null;
  let i;
  return e[0] !== n ? (i = Bw("span", {
    className: "glass-2lah0s glass-ss6m8b glass-1e4uaio",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function H$i(t, e, n) {
  return t === "fileCount" ? e.fileCount !== void 0 ? Bw(uN_, {
    count: e.fileCount
  }) : null : e.totals !== void 0 ? Bw(cN_, {
    size: "sm",
    statColor: n,
    totals: e.totals
  }) : null;
}
function KIc(t) {
  const e = UEe(2),
    {
      name: n
    } = t;
  let i;
  return e[0] !== n ? (i = Bw($t, {
    color: "secondary",
    name: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function MdT() {
  const t = UEe(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = Bw($t, {
    color: "primary",
    name: "check"
  }), t[0] = e) : e = t[0], e;
}
function dN_(t) {
  return Bw(to, {
    subtitle: t.hash,
    title: t.subject
  });
}
function DdT(t) {
  const e = UEe(5),
    {
      children: n
    } = t,
    i = AdT(null);
  let r, s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = () => {
    const l = i.current,
      c = l?.closest('[data-component="menu-row"]');
    if (l === null || c == null) return;
    const u = () => {
      c.hasAttribute("data-highlighted") ? l.setAttribute("data-highlighted", "") : l.removeAttribute("data-highlighted");
    };
    u();
    const d = new MutationObserver(u);
    return d.observe(c, {
      attributes: !0,
      attributeFilter: ["data-highlighted"]
    }), () => d.disconnect();
  }, s = [], e[0] = r, e[1] = s) : (r = e[0], s = e[1]), xdT(r, s);
  let o;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    className: "glass--default-marker glass-78zum5 glass-6s0dn4 glass-pkkfsy glass-euugli glass-h8yej3"
  }, e[2] = o) : o = e[2];
  let a;
  return e[3] !== n ? (a = Bw("span", {
    ref: i,
    "data-changes-scope-row": "",
    ...o,
    children: n
  }), e[3] = n, e[4] = a) : a = e[4], a;
}
function YIc(t) {
  const e = UEe(5),
    {
      label: n,
      stat: i
    } = t;
  let r;
  e[0] !== n ? (r = Bw("span", {
    className: "glass-euugli glass-s83m0k glass-b3r6kr glass-lyipyv glass-uxw1ft",
    children: n
  }), e[0] = n, e[1] = r) : r = e[1];
  let s;
  return e[2] !== i || e[3] !== r ? (s = N7e(DdT, {
    children: [r, i]
  }), e[2] = i, e[3] = r, e[4] = s) : s = e[4], s;
}
function NdT(t) {
  const e = UEe(10),
    {
      icon: n,
      label: i,
      value: r,
      stat: s
    } = t;
  let o;
  e[0] !== n ? (o = Bw(KIc, {
    name: n
  }), e[0] = n, e[1] = o) : o = e[1];
  let a;
  e[2] !== i || e[3] !== s ? (a = Bw(YIc, {
    label: i,
    stat: s
  }), e[2] = i, e[3] = s, e[4] = a) : a = e[4];
  let l;
  return e[5] !== i || e[6] !== o || e[7] !== a || e[8] !== r ? (l = Bw(mn.RadioItem, {
    closeOnSelect: !0,
    label: i,
    leading: o,
    value: r,
    children: a
  }), e[5] = i, e[6] = o, e[7] = a, e[8] = r, e[9] = l) : l = e[9], l;
}
function LdT(t) {
  switch (t.kind) {
    case "all-commits":
      return "all-commits";
    case "commit":
      return t.hash;
    default:
      return t;
  }
}
function hN_(t) {
  const e = UEe(14),
    {
      icon: n,
      label: i,
      value: r,
      stat: s,
      tooltip: o
    } = t;
  let a;
  e[0] !== n ? (a = Bw(KIc, {
    name: n
  }), e[0] = n, e[1] = a) : a = e[1];
  const l = o === void 0 ? void 0 : 0;
  let c;
  e[2] !== r ? (c = LdT(r), e[2] = r, e[3] = c) : c = e[3];
  let u;
  e[4] !== i || e[5] !== s ? (u = Bw(YIc, {
    label: i,
    stat: s
  }), e[4] = i, e[5] = s, e[6] = u) : u = e[6];
  let d;
  return e[7] !== i || e[8] !== a || e[9] !== l || e[10] !== c || e[11] !== u || e[12] !== o ? (d = Bw(mn.RadioItem, {
    closeOnSelect: !0,
    label: i,
    leading: a,
    tooltip: o,
    tooltipOpenDelay: l,
    value: c,
    children: u
  }), e[7] = i, e[8] = a, e[9] = l, e[10] = c, e[11] = u, e[12] = o, e[13] = d) : d = e[13], d;
}
function pN_(t) {
  const e = UEe(7),
    {
      count: n,
      onSelect: i
    } = t,
    r = `${n} more`;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = Bw($t, {
    color: "quaternary",
    name: "dots-3-horizontal"
  }), e[0] = s) : s = e[0];
  let o;
  e[1] !== r ? (o = Bw("span", {
    className: "glass-78zum5 glass-6s0dn4 glass-pkkfsy glass-euugli glass-h8yej3",
    children: Bw("span", {
      className: "glass-euugli glass-s83m0k glass-b3r6kr glass-lyipyv glass-uxw1ft glass-1e4uaio",
      children: r
    })
  }), e[1] = r, e[2] = o) : o = e[2];
  let a;
  return e[3] !== r || e[4] !== i || e[5] !== o ? (a = Bw(mn.Item, {
    closeOnSelect: !1,
    label: r,
    leading: s,
    onSelect: i,
    children: o
  }), e[3] = r, e[4] = i, e[5] = o, e[6] = a) : a = e[6], a;
}
function W$i(t) {
  return t === void 0 || t.kind === "commits" ? {} : "fileCount" in t ? {
    fileCount: t.fileCount,
    totals: t.totals
  } : {
    totals: t.totals
  };
}
function OdT(t) {
  return t?.kind === "commits" ? {
    totals: t.allCommitsTotals
  } : {};
}
function mN_(t, e) {
  const {
    rowKind: n
  } = G$i[e];
  return t.find(i => i.kind === n);
}
function FdT(t, e) {
  const n = G$i[t],
    i = mN_(e, t);
  return {
    icon: n.icon,
    label: n.label(i),
    ...n.pickStats(i)
  };
}
function BdT(t) {
  return t.kind === "all-commits" || t.kind === "commit" || t.kind === "commit-range";
}
function UdT(t) {
  switch (t.kind) {
    case "files-changed":
    case "last-agent-turn":
    case "staged":
    case "unstaged":
    case "all-changes":
      return t.kind;
    case "all-commits":
    case "commit":
    case "commit-range":
      return;
    default:
      return t;
  }
}
function jdT(t) {
  switch (t.kind) {
    case "all-commits":
      return "all-commits";
    case "commit":
      return t.hash;
    case "commit-range":
    case "files-changed":
    case "last-agent-turn":
    case "staged":
    case "unstaged":
    case "all-changes":
      return;
    default:
      return t;
  }
}
function $dT(t, e) {
  if (e.length !== 0) {
    if (t.kind === "all-commits") return {
      startIndex: 0,
      endIndex: e.length - 1
    };
    if (t.kind === "commit") {
      const n = e.findIndex(i => i.hash === t.hash);
      return n < 0 ? void 0 : {
        startIndex: n,
        endIndex: n
      };
    }
    if (t.kind === "commit-range") {
      const n = e.findIndex(r => r.hash === t.newestHash),
        i = e.findIndex(r => r.hash === t.oldestHash);
      return n < 0 || i < 0 ? void 0 : {
        startIndex: Math.min(n, i),
        endIndex: Math.max(n, i)
      };
    }
  }
}
function HdT(t, e) {
  return t !== void 0 && e >= t.startIndex && e <= t.endIndex;
}
function fN_(t) {
  const e = UEe(10),
    {
      label: n,
      checked: i,
      onCheckedChange: r,
      stat: s,
      tooltip: o
    } = t,
    a = o === void 0 ? void 0 : 0;
  let l;
  e[0] !== n || e[1] !== s ? (l = Bw(YIc, {
    label: n,
    stat: s
  }), e[0] = n, e[1] = s, e[2] = l) : l = e[2];
  let c;
  return e[3] !== i || e[4] !== n || e[5] !== r || e[6] !== a || e[7] !== l || e[8] !== o ? (c = Bw(mn.CheckboxItem, {
    checked: i,
    label: n,
    onChange: r,
    tooltip: o,
    tooltipOpenDelay: a,
    children: l
  }), e[3] = i, e[4] = n, e[5] = r, e[6] = a, e[7] = l, e[8] = o, e[9] = c) : c = e[9], c;
}
function WdT(t) {
  const e = UEe(19),
    {
      row: n,
      selection: i,
      onSelect: r,
      rowStat: s
    } = t,
    o = $dT(i, n.commits),
    a = i.kind === "commit" || i.kind === "commit-range" ? o?.endIndex ?? -1 : -1,
    [l, c] = RdT(!1),
    u = l || a >= XIc;
  let d;
  e[0] !== i ? (d = BdT(i), e[0] = i, e[1] = d) : d = e[1];
  const h = d,
    p = G$i["all-commits"],
    f = p.pickStats(n),
    g = n.onCommitCheckedChange !== void 0,
    _ = i.kind === "all-commits",
    b = u ? n.commits.length : Math.min(n.commits.length, XIc),
    y = n.commits.length - b,
    S = n.moreCount ?? 0,
    k = y + S;
  let w;
  e[2] !== n ? (w = () => {
    c(!0), n.onShowMore?.();
  }, e[2] = n, e[3] = w) : w = e[3];
  const T = w,
    I = mn;
  let A;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (A = Bw(KIc, {
    name: "git-commit"
  }), e[4] = A) : A = e[4];
  let P;
  e[5] !== h ? (P = h ? Bw(MdT, {}) : void 0, e[5] = h, e[6] = P) : P = e[6];
  let M;
  e[7] !== P ? (M = Bw(mn.SubMenuTrigger, {
    label: "Commits",
    leading: A,
    trailing: P,
    children: "Commits"
  }), e[7] = P, e[8] = M) : M = e[8];
  const N = mn,
    O = "Commits",
    U = bN_,
    j = B8s,
    $ = B8s,
    H = g ? N7e(PdT, {
      children: [Bw(fN_, {
        checked: _,
        label: p.label(n),
        onCheckedChange: K => {
          K && r({
            kind: "all-commits"
          });
        },
        stat: H$i(s, f, _ ? "always" : "on-row-active")
      }), n.commits.slice(0, b).map((K, G) => {
        const Y = HdT(o, G);
        return Bw(fN_, {
          checked: Y,
          label: K.subject,
          onCheckedChange: Q => {
            n.onCommitCheckedChange?.({
              hash: K.hash,
              checked: Q
            });
          },
          stat: H$i(s, {
            totals: K.totals
          }, Y ? "always" : "on-row-active"),
          tooltip: dN_(K)
        }, K.hash);
      }), k > 0 ? Bw(pN_, {
        count: k,
        onSelect: T
      }) : null]
    }) : N7e(mn.RadioGroup, {
      "aria-label": "Commits",
      onValueChange: K => {
        if (K !== null) {
          if (K === "all-commits") {
            r({
              kind: "all-commits"
            });
            return;
          }
          r({
            kind: "commit",
            hash: K
          });
        }
      },
      value: jdT(i) ?? null,
      children: [Bw(hN_, {
        icon: p.icon,
        label: p.label(n),
        stat: H$i(s, f, _ ? "always" : "on-row-active"),
        value: {
          kind: "all-commits"
        }
      }), n.commits.slice(0, b).map(K => {
        const G = i.kind === "commit" && i.hash === K.hash;
        return Bw(hN_, {
          icon: "git-commit",
          label: K.subject,
          stat: H$i(s, {
            totals: K.totals
          }, G ? "always" : "on-row-active"),
          tooltip: dN_(K),
          value: {
            kind: "commit",
            hash: K.hash
          }
        }, K.hash);
      }), k > 0 ? Bw(pN_, {
        count: k,
        onSelect: T
      }) : null]
    });
  let W;
  e[9] !== j || e[10] !== $ || e[11] !== H || e[12] !== N.SubMenuContent || e[13] !== U ? (W = Bw(N.SubMenuContent, {
    "aria-label": O,
    maxHeight: U,
    maxWidth: j,
    minWidth: $,
    children: H
  }), e[9] = j, e[10] = $, e[11] = H, e[12] = N.SubMenuContent, e[13] = U, e[14] = W) : W = e[14];
  let z;
  return e[15] !== W || e[16] !== I.SubMenu || e[17] !== M ? (z = N7e(I.SubMenu, {
    children: [M, W]
  }), e[15] = W, e[16] = I.SubMenu, e[17] = M, e[18] = z) : z = e[18], z;
}
function gN_(t) {
  const e = UEe(39),
    {
      rows: n,
      selection: i,
      onSelect: r,
      rowStat: s,
      placement: o
    } = t,
    a = s === void 0 ? "diff" : s;
  let l, c, u, d, h, p, f, g, _, b, y;
  if (e[0] !== r || e[1] !== o || e[2] !== a || e[3] !== n || e[4] !== i) {
    const T = [];
    u = [];
    for (const I of n) I.kind === "commits" ? u.push(I) : T.push(I);
    c = mn.Content, g = "Changes scope", _ = _N_, b = B8s, y = o === "bottom-start" ? void 0 : o, l = mn.RadioGroup, d = "Changes scope", e[16] !== r ? (h = I => {
      I !== null && r({
        kind: I
      });
    }, e[16] = r, e[17] = h) : h = e[17], e[18] !== i ? (p = UdT(i) ?? null, e[18] = i, e[19] = p) : p = e[19], f = T.map(I => {
      const A = G$i[I.kind],
        P = i.kind === I.kind;
      return Bw(NdT, {
        icon: A.icon,
        label: A.label(I),
        stat: H$i(a, A.pickStats(I), P ? "always" : "on-row-active"),
        value: I.kind
      }, I.kind);
    }), e[0] = r, e[1] = o, e[2] = a, e[3] = n, e[4] = i, e[5] = l, e[6] = c, e[7] = u, e[8] = d, e[9] = h, e[10] = p, e[11] = f, e[12] = g, e[13] = _, e[14] = b, e[15] = y;
  } else l = e[5], c = e[6], u = e[7], d = e[8], h = e[9], p = e[10], f = e[11], g = e[12], _ = e[13], b = e[14], y = e[15];
  let S;
  e[20] !== l || e[21] !== d || e[22] !== h || e[23] !== p || e[24] !== f ? (S = Bw(l, {
    "aria-label": d,
    onValueChange: h,
    value: p,
    children: f
  }), e[20] = l, e[21] = d, e[22] = h, e[23] = p, e[24] = f, e[25] = S) : S = e[25];
  let k;
  e[26] !== u || e[27] !== r || e[28] !== a || e[29] !== i ? (k = u.map(T => Bw(WdT, {
    onSelect: r,
    row: T,
    rowStat: a,
    selection: i
  }, T.kind)), e[26] = u, e[27] = r, e[28] = a, e[29] = i, e[30] = k) : k = e[30];
  let w;
  return e[31] !== c || e[32] !== S || e[33] !== k || e[34] !== g || e[35] !== _ || e[36] !== b || e[37] !== y ? (w = N7e(c, {
    "aria-label": g,
    maxWidth: _,
    minWidth: b,
    placement: y,
    children: [S, k]
  }), e[31] = c, e[32] = S, e[33] = k, e[34] = g, e[35] = _, e[36] = b, e[37] = y, e[38] = w) : w = e[38], w;
}
function GdT(t, e) {
  const n = mN_(t, "all-commits");
  return n?.kind === "commits" ? n.commits.find(i => i.hash === e) : void 0;
}
function qdT(t, e) {
  if (t.kind === "commit") {
    const n = GdT(e, t.hash);
    return {
      icon: "git-commit",
      label: n?.subject ?? t.hash,
      totals: n?.totals
    };
  }
  return t.kind === "commit-range" ? {
    icon: "git-commit",
    label: `${t.oldestHash.slice(0, 7)} \u2192 ${t.newestHash.slice(0, 7)}`
  } : FdT(t.kind, e);
}
function vN_(t) {
  const e = UEe(46),
    {
      rows: n,
      selection: i,
      rowStat: r,
      placement: s,
      onOpenChange: o,
      open: a,
      defaultOpen: l
    } = t,
    c = r === void 0 ? "diff" : r,
    u = l === void 0 ? !1 : l,
    [d, h] = UW(a, u, void 0, "ChangesScopeMenu");
  let p;
  e[0] !== o || e[1] !== h ? (p = (z, K) => {
    o?.(z, K), K.isCanceled || h(z);
  }, e[0] = o, e[1] = h, e[2] = p) : p = e[2];
  const f = p;
  let g;
  e[3] !== n || e[4] !== i ? (g = qdT(i, n), e[3] = n, e[4] = i, e[5] = g) : g = e[5];
  const {
    icon: _,
    label: b,
    totals: y,
    fileCount: S
  } = g;
  let k;
  e[6] !== S || e[7] !== t.inert || e[8] !== c || e[9] !== y ? (k = c === "fileCount" ? S !== void 0 ? Bw(uN_, {
    count: S
  }) : null : y !== void 0 ? Bw(cN_, {
    size: "base",
    statColor: t.inert ? "always" : "on-trigger-hover",
    totals: y
  }) : null, e[6] = S, e[7] = t.inert, e[8] = c, e[9] = y, e[10] = k) : k = e[10];
  const w = k;
  if (t.inert) {
    let z;
    e[11] !== _ ? (z = Bw("span", {
      className: "glass-3nfvp2 glass-6s0dn4 glass-2lah0s",
      "aria-hidden": !0,
      children: Bw($t, {
        name: _,
        size: "base"
      })
    }), e[11] = _, e[12] = z) : z = e[12];
    let K;
    e[13] !== b ? (K = Bw("span", {
      className: "glass-euugli glass-s83m0k glass-b3r6kr glass-lyipyv glass-uxw1ft",
      children: b
    }), e[13] = b, e[14] = K) : K = e[14];
    let G;
    return e[15] !== z || e[16] !== K || e[17] !== w ? (G = N7e("span", {
      "data-changes-scope-inert": "",
      className: "glass-jyslct glass-3nfvp2 glass-6s0dn4 glass-pkkfsy glass-193iq5w glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-972fbf glass-1ejq31n glass-1b4hy2t glass-gfja2r glass-11pwa6s glass-1ws9gjp glass-1qhh985 glass-1sy0etr glass-1tnzt7h glass-yj58a3 glass-1b16gh4 glass-1pjslub glass-jbqb8w glass-jb2p0i glass-11wthnw glass-1ja60sm glass-1fcty0u glass-1a2a7pz glass-1t137rt glass-hlp2gg glass-i5y0ii glass-1gnnqk1 glass-r9r2s9 glass-1xk3k8f glass-1wd3ewq glass-t0e3qv",
      children: [z, K, w]
    }), e[15] = z, e[16] = K, e[17] = w, e[18] = G) : G = e[18], G;
  }
  const T = `Change list scope \u2014 ${b}`;
  let I;
  e[19] === Symbol.for("react.memo_cache_sentinel") ? (I = {
    0: {
      className: "glass--default-marker glass-jyslct glass-3nfvp2 glass-6s0dn4 glass-pkkfsy glass-193iq5w glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-972fbf glass-1ejq31n glass-1b4hy2t glass-gfja2r glass-11pwa6s glass-1ws9gjp glass-1qhh985 glass-1sy0etr glass-1tnzt7h glass-yj58a3 glass-1b16gh4 glass-1pjslub glass-jbqb8w glass-jb2p0i glass-11wthnw glass-1ja60sm glass-1fcty0u glass-19aaqeu glass-7gh5u8 glass-1ypdohk glass-1a2a7pz glass-1t137rt glass-hlp2gg glass-i5y0ii glass-1gnnqk1 glass-r9r2s9 glass-1xk3k8f"
    },
    1: {
      className: "glass--default-marker glass-jyslct glass-3nfvp2 glass-6s0dn4 glass-pkkfsy glass-193iq5w glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-972fbf glass-1ejq31n glass-1b4hy2t glass-gfja2r glass-11pwa6s glass-1ws9gjp glass-1qhh985 glass-1sy0etr glass-1tnzt7h glass-yj58a3 glass-1b16gh4 glass-1pjslub glass-jbqb8w glass-jb2p0i glass-11wthnw glass-1ja60sm glass-1fcty0u glass-1ypdohk glass-1a2a7pz glass-1t137rt glass-hlp2gg glass-i5y0ii glass-1gnnqk1 glass-r9r2s9 glass-1xk3k8f glass-1wd3ewq"
    }
  }, e[19] = I) : I = e[19];
  const A = I[!!d << 0];
  let P;
  e[20] !== _ ? (P = Bw("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-2lah0s",
    "aria-hidden": !0,
    children: Bw($t, {
      name: _,
      size: "base"
    })
  }), e[20] = _, e[21] = P) : P = e[21];
  let M;
  e[22] !== b ? (M = Bw("span", {
    className: "glass-euugli glass-s83m0k glass-b3r6kr glass-lyipyv glass-uxw1ft",
    children: b
  }), e[22] = b, e[23] = M) : M = e[23];
  let N;
  e[24] === Symbol.for("react.memo_cache_sentinel") ? (N = {
    0: {
      className: "glass-3nfvp2 glass-6s0dn4 glass-2lah0s glass-1e4uaio glass-nkyc0e"
    },
    1: {
      className: "glass-3nfvp2 glass-6s0dn4 glass-2lah0s glass-1wd3ewq"
    }
  }, e[24] = N) : N = e[24];
  const O = N[!!d << 0];
  let U;
  e[25] === Symbol.for("react.memo_cache_sentinel") ? (U = Bw($t, {
    name: "chevron-down",
    size: "xs"
  }), e[25] = U) : U = e[25];
  let j;
  e[26] !== O ? (j = Bw("span", {
    ...O,
    "aria-hidden": !0,
    children: U
  }), e[26] = O, e[27] = j) : j = e[27];
  let $;
  e[28] !== j || e[29] !== T || e[30] !== A || e[31] !== P || e[32] !== M || e[33] !== w ? ($ = Bw(mn.Trigger, {
    children: N7e("button", {
      "aria-label": T,
      "data-changes-scope-trigger": "",
      type: "button",
      ...A,
      children: [P, M, w, j]
    })
  }), e[28] = j, e[29] = T, e[30] = A, e[31] = P, e[32] = M, e[33] = w, e[34] = $) : $ = e[34];
  let H;
  e[35] !== s || e[36] !== t.onSelect || e[37] !== c || e[38] !== n || e[39] !== i ? (H = Bw(gN_, {
    onSelect: t.onSelect,
    placement: s,
    rowStat: c,
    rows: n,
    selection: i
  }), e[35] = s, e[36] = t.onSelect, e[37] = c, e[38] = n, e[39] = i, e[40] = H) : H = e[40];
  let W;
  return e[41] !== f || e[42] !== d || e[43] !== $ || e[44] !== H ? (W = N7e(mn, {
    onOpenChange: f,
    open: d,
    children: [$, H]
  }), e[41] = f, e[42] = d, e[43] = $, e[44] = H, e[45] = W) : W = e[45], W;
}
var B8s,
  _N_,
  bN_,
  XIc,
  G$i,
  zdT = L({
    "changes-scope-menu.react.js"() {
      "use strict";

      E(), Rt(), B8s = 260, _N_ = "min(400px, calc(100vw - 16px))", bN_ = 320, XIc = 6, G$i = {
        "files-changed": {
          icon: "diff-multiple",
          rowKind: "files-changed",
          label: () => "Uncommitted",
          pickStats: W$i
        },
        "last-agent-turn": {
          icon: "git-compare",
          rowKind: "last-agent-turn",
          label: () => "Last Agent Turn",
          pickStats: W$i
        },
        staged: {
          icon: "diff-added",
          rowKind: "staged",
          label: () => "Staged",
          pickStats: W$i
        },
        unstaged: {
          icon: "diff-ignored",
          rowKind: "unstaged",
          label: () => "Unstaged",
          pickStats: W$i
        },
        "all-changes": {
          icon: "diff-single",
          rowKind: "all-changes",
          label: () => "All Changes",
          pickStats: W$i
        },
        "all-commits": {
          icon: "git-branch",
          rowKind: "commits",
          label: () => "All Commits",
          pickStats: OdT
        }
      };
    }
  });
function VdT(t) {
  return t === Ou.DIFF_TAB_COMMIT || t === Ou.DIFF_TAB_COMMIT_AND_PUSH || t === Ou.DIFF_TAB_PUSH || t === Ou.DIFF_TAB_CREATE_PR || t === Ou.DIFF_TAB_CREATE_BRANCH || t === Ou.DIFF_TAB_FIX_MERGE_CONFLICTS;
}
function KdT(t, e) {
  const n = e.grouping !== void 0 ? JPe(e) : t[e.bubbleId];
  return vns({
    type: e.type,
    isSimulatedMsg: n?.isSimulatedMsg,
    simulatedMsgReason: n?.simulatedMsgReason,
    isPlanExecution: n?.isPlanExecution
  });
}
function YdT(t) {
  const {
    headers: e,
    pairIndices: n,
    isGenerating: i
  } = t;
  if (i) return n[n.length - 1];
  for (let r = e.length - 1; r >= 0; r--) if (e[r]?.type === qr.AI) return n[r];
}
function XdT(t) {
  const e = t.composerDataService.getToolFormer(t.composerDataHandle);
  if (!e) return "";
  const n = [];
  for (const i of t.aiHeaders) {
    const r = e.getBubbleData(i.bubbleId);
    if (!r || r.tool !== St.EDIT_FILE_V2) continue;
    const s = RKl(r);
    s && n.push([r.toolCallId, s.beforeContentId ?? "", s.afterContentId ?? "", s.precomputedDiff === void 0 ? "0" : "1"].join(":"));
  }
  return n.join("|");
}
function yN_(t) {
  const {
    composerDataHandle: e,
    composerDataService: n
  } = t;
  if (UB(e) === void 0) return;
  const i = e.data.fullConversationHeadersOnly;
  i[g4];
  const r = e.data.status === "generating",
    s = ws(() => {
      const o = Jc(i),
        a = o.length;
      if (a === 0) return;
      const l = Jc(e.data.conversationMap),
        c = eXm(o, p => p.type, p => KdT(l, p)),
        u = YdT({
          headers: o,
          pairIndices: c,
          isGenerating: r
        });
      if (u === void 0) return;
      const d = [],
        h = [];
      for (let p = 0; p < a; p++) {
        const f = o[p];
        if (c[p] !== u || f?.type !== qr.AI) continue;
        const g = i[p];
        g !== void 0 && (d.push(g), h.push(f.bubbleId));
      }
      if (d.length !== 0) return {
        targetPairIndex: u,
        aiHeaders: d,
        aiBubbleIds: h
      };
    });
  if (s !== void 0) return {
    composerId: e.composerId,
    turnKey: `${e.composerId}:${s.targetPairIndex}:${s.aiBubbleIds.join(",")}`,
    pairIndex: s.targetPairIndex,
    aiHeaders: s.aiHeaders,
    editSignature: XdT({
      composerDataHandle: e,
      composerDataService: n,
      aiHeaders: s.aiHeaders
    }),
    isGenerating: r
  };
}
var SN_ = L({
  "diff-tab-turn-request.js"() {
    "use strict";

    E(), _i(), D1(), Su(), ju(), Lu(), e7(), vFi(), pJ(), vTi();
  }
});
function QdT(t) {
  return t.isDeleted ? "deleted" : t.originalContent === void 0 || t.originalContent.length === 0 ? "added" : "modified";
}
function ZdT(t) {
  const e = t.originalContent?.length,
    n = t.modifiedContent?.length;
  if (!(e === void 0 && n === void 0)) return Math.max(e ?? 0, n ?? 0);
}
function JdT(t) {
  if (t.length < 2) return t;
  const e = IRa(t.map(s => ({
      path: s.path
    }))),
    n = new Map(e.map((s, o) => [s, o])),
    i = e.length,
    r = [...t].sort((s, o) => (n.get(s.path) ?? i) - (n.get(o.path) ?? i));
  return r.every((s, o) => s === t[o]) ? t : r;
}
function ehT(t) {
  const e = [];
  for (const [n, i] of t.perFile) e.push({
    path: n,
    status: QdT(i),
    additions: i.stats.additions,
    deletions: i.stats.deletions,
    byteSize: ZdT(i),
    originalContent: i.originalContent,
    modifiedContent: i.modifiedContent,
    precomputedDiff: i.precomputedDiff,
    isDeleted: i.isDeleted
  });
  return JdT(e);
}
var thT = L({
  "composerTurnFileChanges.js"() {
    "use strict";

    E(), Rt();
  }
});
function nhT(t, e) {
  return {
    contents: t.originalContent !== void 0 || t.modifiedContent !== void 0 ? {
      original: t.originalContent ?? "",
      modified: t.modifiedContent ?? ""
    } : void 0,
    precomputedDiff: t.precomputedDiff,
    entry: {
      path: e,
      status: t.status,
      additions: t.additions,
      deletions: t.deletions,
      isBinary: !1,
      byteSize: t.byteSize
    },
    absolutePath: t.path
  };
}
function ihT(t, e) {
  if (t === void 0) return;
  const n = new Map();
  for (const i of ehT(t)) {
    if (i.additions === 0 && i.deletions === 0 && !i.isDeleted) continue;
    const r = e ? e(i.path) : i.path;
    n.set(r, nhT(i, r));
  }
  return n;
}
function rhT(t) {
  const {
    contents: e,
    precomputedDiff: n
  } = t;
  if (n) return Vkt(n);
  if (!(e === void 0 || _7i({
    precomputedDiff: void 0,
    originalContent: e.original,
    modifiedContent: e.modified
  }))) return Vkt(p2e(e.original, e.modified, {
    computeInlineChanges: !1
  }));
}
function shT(t, e) {
  return t.entry.path !== e.entry.path || t.absolutePath !== e.absolutePath || t.entry.status !== e.entry.status || t.entry.additions !== e.entry.additions || t.entry.deletions !== e.entry.deletions || t.entry.byteSize !== e.entry.byteSize ? !1 : t.contents !== void 0 && e.contents !== void 0 ? t.contents.original === e.contents.original && t.contents.modified === e.contents.modified : t.contents === void 0 && e.contents === void 0 ? t.precomputedDiff === e.precomputedDiff : !1;
}
function ohT(t, e) {
  if (t === e) return !0;
  if (t === void 0 || e === void 0 || t.size !== e.size) return !1;
  for (const [n, i] of e) {
    const r = t.get(n);
    if (r === void 0 || !shT(r, i)) return !1;
  }
  return !0;
}
function ahT(t) {
  const {
    providedFileChange: e,
    userOptedIn: n
  } = t;
  if (e === void 0) return QIc;
  const {
    entry: i,
    contents: r,
    precomputedDiff: s
  } = e;
  return mVv(i.byteSize) ? kN_ : !n && (COs(i.additions, i.deletions) || Tdc(i.byteSize)) ? wN_ : !n && r !== void 0 && _7i({
    precomputedDiff: s,
    originalContent: r.original,
    modifiedContent: r.modified
  }) ? CN_ : QIc;
}
var QIc,
  kN_,
  wN_,
  CN_,
  TN_ = L({
    "provided-diff-file-change.js"() {
      "use strict";

      E(), Rt(), thT(), itn(), QIc = {
        kind: "renderable"
      }, kN_ = {
        kind: "unavailable",
        reason: "unavailableByteSize"
      }, wN_ = {
        kind: "deferred",
        reason: "largeDiffStatsBudget"
      }, CN_ = {
        kind: "deferred",
        reason: "skippedDueToLineLimit"
      };
    }
  });
import { useCallback as lhT, useEffect as EN_, useMemo as q$i, useRef as Jnn, useState as U8s } from "./react-runtime/react/esm-index-production.js";
function chT(t) {
  return `${t.composerId}:${t.pairIndex}|${t.editSignature}`;
}
function j8s(t) {
  const e = t.aiHeaders[0]?.bubbleId ?? "";
  return `${t.composerId}:${t.pairIndex}:${e}`;
}
function uhT(t) {
  switch (t.status) {
    case "loaded":
      return t.scopeResult;
    case "loading":
      return t.previousScopeResult;
    case "idle":
    case "error":
      return;
    default:
      return t;
  }
}