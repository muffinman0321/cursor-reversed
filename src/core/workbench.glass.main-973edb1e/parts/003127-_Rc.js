function _Rc(t, e, n) {
  const i = new Map(e.map(s => [s.id, s.childIds])),
    r = e.find(s => s.id === t);
  if (r !== void 0) return vRc(r.childIds, i, n).find(s => n.has(s));
}
function s0T(t, e) {
  const n = new Map(),
    i = t.filter(s => e.has(s.id)),
    r = s => {
      const o = n.get(s);
      if (o !== void 0) return o;
      const a = i.find(h => h.id === s);
      if (a === void 0) return n.set(s, 0), 0;
      const l = a.parentId;
      if (l === null || !e.has(l)) return n.set(s, 0), 0;
      const c = r(l),
        d = s !== _Rc(l, t, e) ? c + 1 : c;
      return n.set(s, d), d;
    };
  for (const s of i) r(s.id);
  return n;
}
function o0T({
  isExtra: t,
  parentId: e
}) {
  return t && e !== null;
}
function a0T(t) {
  return Array.from({
    length: t
  }, (e, n) => n);
}
function l0T({
  inheritedDepthChildId: t
}) {
  return t === void 0;
}
function c0T({
  childIds: t,
  childIdsById: e,
  numberOf: n
}) {
  const i = new Set(e.keys());
  for (const o of e.values()) for (const a of o) i.add(a);
  const r = new Map(),
    s = o => yHi({
      id: o,
      childIdsById: e,
      included: i,
      memo: r,
      walking: new Set()
    });
  return [...t].sort((o, a) => s(o) - s(a) || n(o) - n(a));
}
function u0T({
  nodes: t,
  currentId: e
}) {
  const n = new Map(t.map(c => [c.id, c])),
    i = n.get(e);
  if (i === void 0) return null;
  const r = new Set([e]);
  let s = 0,
    o = i.parentId;
  for (; o !== null && n.has(o) && !r.has(o);) r.add(o), s += 1, o = n.get(o)?.parentId ?? null;
  const a = new Map(t.map(c => [c.id, c.childIds])),
    l = yHi({
      id: e,
      childIdsById: a,
      included: new Set(n.keys()),
      memo: new Map(),
      walking: new Set()
    });
  return {
    index: s + 1,
    height: s + l
  };
}
function d0T(t) {
  const e = t.flatMap(n => n.parentId === null ? [n.id] : []);
  return [{
    id: uin,
    parentId: null,
    childIds: e
  }, ...t.map(n => n.parentId === null ? {
    ...n,
    parentId: uin
  } : n)];
}
function h0T({
  nodes: t,
  visibleIds: e
}) {
  const n = new Map(t.map(s => [s.id, s])),
    i = new Map();
  for (const s of t) {
    if (!e.has(s.id)) continue;
    let o = s.parentId;
    for (; o !== null && !e.has(o);) o = n.get(o)?.parentId ?? null;
    i.set(s.id, o);
  }
  const r = s => {
    const o = [],
      a = l => {
        const c = n.get(l);
        if (c !== void 0) for (const u of c.childIds) {
          if (e.has(u) && i.get(u) === s) {
            o.push(u);
            continue;
          }
          e.has(u) || a(u);
        }
      };
    if (s === null) {
      for (const l of t) if (l.parentId === null) {
        if (e.has(l.id) && i.get(l.id) === null) {
          o.push(l.id);
          continue;
        }
        e.has(l.id) || a(l.id);
      }
      return o;
    }
    return a(s), o;
  };
  return t.flatMap(s => e.has(s.id) ? [{
    id: s.id,
    parentId: i.get(s.id) ?? null,
    childIds: r(s.id)
  }] : []);
}
function p0T({
  nodes: t,
  visibleIds: e,
  currentNodeId: n
}) {
  const i = new Map(t.map(s => [s.id, s])),
    r = new Set();
  n !== null && n !== "" && i.get(n)?.state === "CLOSED" && e.has(n) && r.add(n);
  for (const s of e) {
    const o = i.get(s);
    if (o === void 0 || o.state === "CLOSED") continue;
    let a = o.parentId;
    for (; a !== null;) {
      const l = i.get(a);
      l?.state === "CLOSED" && e.has(a) && r.add(a), a = l?.parentId ?? null;
    }
  }
  for (const s of [...e]) i.get(s)?.state === "CLOSED" && !r.has(s) && e.delete(s);
}
function E4_({
  nodes: t,
  visibleIds: e,
  currentNodeId: n
}) {
  const i = new Map(t.map(u => [u.id, u])),
    r = d0T(h0T({
      nodes: t,
      visibleIds: e
    })),
    s = new Map(r.map(u => [u.id, u])),
    o = new Set(e);
  o.add(uin);
  const a = r0T(r, o).flatMap(u => {
      if (u === uin) return [];
      const d = i.get(u);
      return d === void 0 ? [] : [d];
    }),
    l = new Set(a.map(u => u.id)),
    c = s0T(r, o);
  return a.map((u, d) => {
    const h = s.get(u.id)?.parentId ?? null,
      p = h === uin,
      f = a[d + 1],
      g = h !== null && !p && l.has(h) && f?.id !== h,
      _ = c.get(u.id) ?? 0,
      b = _Rc(u.id, r, o),
      y = b !== void 0 && c.get(b) === _ ? b : void 0;
    return {
      id: u.id,
      state: u.state,
      isCurrent: n !== null && n !== "" && u.id === n,
      displayParentId: h,
      stackedOnId: g ? h : null,
      forkDepth: _,
      throughLanes: a0T(_),
      isForkJoin: o0T({
        isExtra: h !== null && u.id !== _Rc(h, r, o),
        parentId: h
      }),
      isLeaf: l0T({
        inheritedDepthChildId: y
      })
    };
  });
}
function I4_({
  kind: t,
  ids: e
}) {
  return `${t}:${e.join(",")}`;
}
function bRc({
  kind: t,
  count: e
}) {
  return `${e} ${t === "merged-group" ? "merged" : "closed"}`;
}
function x4_(t) {
  return `Expand ${bRc(t)}`;
}
function m0T(t) {
  return t.kind !== "pr";
}
function f0T(t, e) {
  return t.length > 0 && t.every(n => e.has(n));
}
function g0T(t) {
  return t.length === 0 || t.some(e => e.isLeaf);
}
function v0T(t) {
  return t.map((e, n) => {
    if (e.kind !== "pr" || e.isForkJoin) return e;
    const i = t[n + 1];
    return i === void 0 || !m0T(i) || e.displayParentId === null || !i.ids.includes(e.displayParentId) ? e : {
      ...e,
      isForkJoin: !0
    };
  });
}
function A4_({
  rows: t,
  expandedIds: e,
  foldClosed: n = !1
}) {
  const i = o => o.isCurrent ? null : o.state === "MERGED" ? "merged-group" : n && o.state === "CLOSED" ? "closed-group" : null,
    r = [];
  let s = 0;
  for (; s < t.length;) {
    const o = t[s];
    if (o === void 0) break;
    const a = i(o);
    if (a === null) {
      r.push({
        kind: "pr",
        ...o
      }), s += 1;
      continue;
    }
    let l = s + 1;
    for (; l < t.length;) {
      const p = t[l],
        f = t[l - 1];
      if (p === void 0 || f === void 0 || i(p) !== a || f.displayParentId !== p.id || f.forkDepth !== p.forkDepth) break;
      l += 1;
    }
    const c = t.slice(s, l),
      u = c[0],
      d = c[c.length - 1],
      h = c.map(p => p.id);
    if (f0T(h, e)) for (const p of c) r.push({
      kind: "pr",
      ...p
    });else r.push({
      kind: a,
      ids: h,
      count: c.length,
      forkDepth: u?.forkDepth ?? 0,
      throughLanes: u?.throughLanes ?? [],
      isForkJoin: d?.isForkJoin ?? !1,
      isLeaf: g0T(c)
    });
    s = l;
  }
  return v0T(r);
}
var uin,
  SHi = L({
    "pull-request-stack-layout.ts"() {
      E(), uin = "stack-menu-trunk";
    }
  });
import { c as _0T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as qBn, jsxs as R4_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function b0T(t) {
  const e = _0T(11),
    {
      showClosedPrs: n,
      onShowClosedPrsChange: i,
      onCopyStack: r
    } = t;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = qBn(mn.Trigger, {
    children: qBn(co, {
      "aria-label": "Stack options",
      icon: "ellipsis",
      size: "md",
      iconSize: "base"
    })
  }), e[0] = s) : s = e[0];
  let o;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (o = qBn($t, {
    name: "copy"
  }), e[1] = o) : o = e[1];
  let a;
  e[2] !== r ? (a = qBn(mn.Item, {
    leading: o,
    onSelect: d => {
      r(Qr(d.nativeEvent.target));
    },
    children: "Copy stack"
  }), e[2] = r, e[3] = a) : a = e[3];
  let l;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (l = qBn(mn.Separator, {}), e[4] = l) : l = e[4];
  let c;
  e[5] !== i || e[6] !== n ? (c = qBn(mn.CheckboxItem, {
    checked: n,
    closeOnSelect: !1,
    onChange: i,
    children: "Show closed PRs"
  }), e[5] = i, e[6] = n, e[7] = c) : c = e[7];
  let u;
  return e[8] !== a || e[9] !== c ? (u = R4_(mn, {
    children: [s, R4_(mn.Content, {
      "aria-label": "Stack options",
      minWidth: 200,
      offset: 4,
      placement: "bottom-end",
      children: [a, l, c]
    })]
  }), e[8] = a, e[9] = c, e[10] = u) : u = e[10], u;
}
var y0T = L({
  "pr-stack-options-menu.react.js"() {
    "use strict";

    E(), Rt(), qn();
  }
});
import { c as kHi } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as $Ee, jsxs as P4_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function S0T() {
  const t = kHi(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = $Ee("svg", {
    "aria-hidden": !0,
    fill: "none",
    preserveAspectRatio: "none",
    viewBox: "0 0 10 16",
    xmlns: "http://www.w3.org/2000/svg",
    className: "glass-1lliihq glass-h8yej3 glass-5yr21d glass-1rea2x4",
    children: $Ee("path", {
      d: B4_,
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "1",
      vectorEffect: "non-scaling-stroke"
    })
  }), t[0] = e) : e = t[0], e;
}
function zBn(t) {
  const e = kHi(37),
    {
      forkDepth: n,
      throughLanes: i,
      isForkJoin: r,
      isLeaf: s,
      continuesBelow: o,
      mark: a,
      markKind: l,
      joinsMarkKind: c,
      joinStyle: u
    } = t,
    d = o === void 0 ? !0 : o,
    h = c === void 0 ? "icon" : c,
    p = u === void 0 ? "elbow" : u,
    f = r && n > 0 && (d || p === "peel");
  let g;
  e[0] !== n || e[1] !== h || e[2] !== l || e[3] !== f ? (g = Ma(G7e.rail, G7e.width(n + 1), l === "icon" ? G7e.iconMark : G7e.dotMark, h === "icon" ? G7e.joinsIconMark : G7e.joinsDotMark, f && G7e.railJoin), e[0] = n, e[1] = h, e[2] = l, e[3] = f, e[4] = g) : g = e[4];
  const _ = f ? p : void 0,
    b = s ? !0 : void 0;
  let y;
  e[5] !== i ? (y = i.map(k0T), e[5] = i, e[6] = y) : y = e[6];
  let S;
  e[7] !== n ? (S = Ma(G7e.column(n)), e[7] = n, e[8] = S) : S = e[8];
  let k;
  e[9] !== s ? (k = s ? null : $Ee("div", {
    className: "glass-10l6tqk glass-x1f481 glass-1i1rx1s glass-icyfsf glass-13vifvy glass-zywnda",
    "data-stack-rail-line": "cap"
  }), e[9] = s, e[10] = k) : k = e[10];
  let w;
  e[11] !== a ? (w = $Ee("div", {
    className: "glass-10l6tqk glass-nhncs7 glass-u96u03 glass-ek66a6 glass-smo8a1 glass-78zum5 glass-6s0dn4 glass-l56j7k",
    "data-stack-rail-mark": !0,
    children: a
  }), e[11] = a, e[12] = w) : w = e[12];
  let T;
  e[13] !== d || e[14] !== f ? (T = !d || f ? null : $Ee("div", {
    className: "glass-10l6tqk glass-x1f481 glass-1i1rx1s glass-icyfsf glass-1rwr9yb glass-1ey2m1c",
    "data-stack-rail-line": "stem"
  }), e[13] = d, e[14] = f, e[15] = T) : T = e[15];
  let I;
  e[16] !== p || e[17] !== f ? (I = f && p === "elbow" ? $Ee("div", {
    className: "glass-10l6tqk glass-1rwr9yb glass-1ur2xsz glass-16kgxs9 glass-1xvyjqf glass-1rea2x4 glass-1jpjxkv",
    "data-stack-rail-line": "join",
    children: $Ee(S0T, {})
  }) : null, e[16] = p, e[17] = f, e[18] = I) : I = e[18];
  let A;
  e[19] !== w || e[20] !== T || e[21] !== I || e[22] !== S || e[23] !== k ? (A = P4_("div", {
    ...S,
    children: [k, w, T, I]
  }), e[19] = w, e[20] = T, e[21] = I, e[22] = S, e[23] = k, e[24] = A) : A = e[24];
  let P;
  e[25] !== n || e[26] !== p || e[27] !== f ? (P = f && p === "peel" ? $Ee("svg", {
    "aria-hidden": !0,
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    ...Ma(G7e.peel(n - 1)),
    "data-stack-rail-line": "join",
    children: $Ee("path", {
      d: F4_,
      stroke: "currentColor",
      strokeWidth: "1"
    })
  }) : null, e[25] = n, e[26] = p, e[27] = f, e[28] = P) : P = e[28];
  let M;
  return e[29] !== n || e[30] !== A || e[31] !== P || e[32] !== g || e[33] !== _ || e[34] !== b || e[35] !== y ? (M = P4_("div", {
    ...g,
    "data-stack-rail-depth": n,
    "data-stack-rail-join": _,
    "data-stack-rail-leaf": b,
    children: [y, A, P]
  }), e[29] = n, e[30] = A, e[31] = P, e[32] = g, e[33] = _, e[34] = b, e[35] = y, e[36] = M) : M = e[36], M;
}
function k0T(t) {
  return $Ee("div", {
    ...Ma(G7e.through(t)),
    "data-stack-rail-through": t
  }, t);
}
function M4_(t) {
  const e = kHi(4),
    {
      kind: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    0: {
      className: "glass-1ftt334 glass-1ycjhwn glass-1i4c3av glass-2lah0s glass-gy13a5"
    },
    1: {
      className: "glass-1ftt334 glass-1ycjhwn glass-1i4c3av glass-2lah0s glass-115tbk9"
    }
  }, e[0] = i) : i = e[0];
  const r = i[(n === "merged-group") << 0];
  let s;
  return e[1] !== n || e[2] !== r ? (s = $Ee("span", {
    "aria-hidden": !0,
    ...r,
    "data-stack-rail-dot": n
  }), e[1] = n, e[2] = r, e[3] = s) : s = e[3], s;
}
function w0T() {
  const t = kHi(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = $Ee("span", {
    "aria-hidden": !0,
    className: "glass-1ftt334 glass-1ycjhwn glass-1i4c3av glass-2lah0s glass-jwq3wt",
    "data-stack-rail-dot": "trunk"
  }), t[0] = e) : e = t[0], e;
}
function C0T() {
  const t = kHi(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = $Ee("span", {
    "aria-hidden": !0,
    className: "glass-1ftt334 glass-1ycjhwn glass-1i4c3av glass-2lah0s glass-9f619 glass-mkeg23 glass-1y0btm7 glass-dyhhrn",
    "data-stack-rail-dot": "gap"
  }), t[0] = e) : e = t[0], e;
}
var D4_,
  N4_,
  L4_,
  O4_,
  UUs,
  wHi,
  yRc,
  CHi,
  F4_,
  G7e,
  B4_,
  SRc = L({
    "pr-stack-depth-rail.react.js"() {
      "use strict";

      E(), nf(), D4_ = {
        kzqmXN: "glass-5lhr3w",
        $$css: !0
      }, N4_ = {
        kVAEAm: "glass-10l6tqk",
        k87sOh: "glass-13vifvy",
        krVfgx: "glass-1ey2m1c",
        kbCHJM: "glass-gq9j65",
        kzqmXN: "glass-1i1rx1s",
        kWkggS: "glass-icyfsf",
        $$css: !0
      }, L4_ = {
        kVAEAm: "glass-10l6tqk",
        k87sOh: "glass-13vifvy",
        krVfgx: "glass-1ey2m1c",
        kbCHJM: "glass-gq9j65",
        kzqmXN: "glass-ek66a6",
        $$css: !0
      }, O4_ = {
        kVAEAm: "glass-10l6tqk",
        k1xSpc: "glass-1lliihq",
        k87sOh: "glass-1vugdwk",
        kbCHJM: "glass-gq9j65",
        kzqmXN: "glass-1gnmlj9",
        kZKoxP: "glass-dk7pt",
        kVQacm: "glass-b3r6kr",
        kMwMTN: "glass-1jpjxkv",
        $$css: !0
      }, UUs = "var(--cursor-spacing-3-5)", wHi = "var(--glass-stack-rail-indent, var(--cursor-spacing-3-5))", yRc = "1px", CHi = 7, F4_ = `M0.5 ${CHi + .5}A${CHi} ${CHi} 0 0 1 ${CHi + .5} 0.5H1000`, G7e = {
        rail: {
          "--glass-stack-rail-stroke": "glass-s2i2lw",
          kVAEAm: "glass-10l6tqk",
          k87sOh: "glass-10q98hb",
          krVfgx: "glass-dlgqs9",
          kbCHJM: "glass-5qqswx",
          k1xSpc: "glass-1lliihq",
          kmuXW: "glass-2lah0s",
          kfzvcC: "glass-47corl",
          $$css: !0
        },
        railJoin: {
          kY2c9j: "glass-1vjfegm",
          $$css: !0
        },
        iconMark: {
          "--glass-stack-rail-mark-height": "glass-4ue2y1",
          $$css: !0
        },
        dotMark: {
          "--glass-stack-rail-mark-height": "glass-nf24ph",
          $$css: !0
        },
        joinsIconMark: {
          "--glass-stack-rail-join-mark-height": "glass-ph9s1w",
          $$css: !0
        },
        joinsDotMark: {
          "--glass-stack-rail-join-mark-height": "glass-1gprtwl",
          $$css: !0
        },
        width: t => [D4_, {
          "--x-width": (e => typeof e == "number" ? e + "px" : e ?? void 0)(`calc(${UUs} + ${t - 1} * ${wHi})`)
        }],
        through: t => [N4_, {
          "--x-left": (e => typeof e == "number" ? e + "px" : e ?? void 0)(`calc(${t} * ${wHi} + (${UUs} - ${yRc}) / 2)`)
        }],
        column: t => [L4_, {
          "--x-left": (e => typeof e == "number" ? e + "px" : e ?? void 0)(`calc(${t} * ${wHi})`)
        }],
        peel: t => [O4_, {
          "--x-left": (e => typeof e == "number" ? e + "px" : e ?? void 0)(`calc(${t} * ${wHi} + (${UUs} - ${yRc}) / 2)`)
        }]
      }, B4_ = "M1 16V12.4721C1 10.957 1.85601 9.572 3.21115 8.89443L6.78886 7.10557C8.14399 6.428 9 5.04295 9 0";
    }
  });
import { c as kRc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as SK, jsxs as jUs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function T0T(t) {
  return t === "unknown" ? wRc : IAt(t) ?? wRc;
}
function E0T(t, e) {
  return t === void 0 ? e ? "dot" : "icon" : t.kind === "pr" ? "icon" : "dot";
}
function I0T(t) {
  const e = `#${t.number}`,
    n = myC(t);
  return n !== void 0 ? `${e}${h8i}${n}` : t.headRefName === void 0 ? e : `${e}${h8i}${t.headRefName}`;
}
function x0T(t) {
  const e = kRc(40),
    {
      row: n,
      continuesBelow: i,
      joinsMarkKind: r,
      onOpen: s
    } = t,
    o = n.member.pullRequest;
  let a;
  e[0] !== n.memberState ? (a = T0T(n.memberState), e[0] = n.memberState, e[1] = a) : a = e[1];
  const l = a;
  let c;
  e[2] !== o ? (c = I0T(o), e[2] = o, e[3] = c) : c = e[3];
  const u = c,
    d = o.title ?? `#${o.number}`,
    h = n.isCurrent ? "true" : void 0,
    p = `Open pull request ${o.number}: ${d}`,
    f = n.isCurrent ? !0 : void 0,
    g = n.forkDepth,
    _ = n.memberState,
    b = o.prUrl;
  let y;
  e[4] !== s || e[5] !== o.prUrl ? (y = SK("button", {
    onClick: () => s(o.prUrl),
    type: "button"
  }), e[4] = s, e[5] = o.prUrl, e[6] = y) : y = e[6];
  let S;
  e[7] !== n.forkDepth ? (S = Hht.leadingRail(n.forkDepth + 1), e[7] = n.forkDepth, e[8] = S) : S = e[8];
  let k;
  e[9] !== l.color || e[10] !== l.name ? (k = SK($t, {
    "aria-hidden": !0,
    color: l.color,
    name: l.name,
    size: "sm"
  }), e[9] = l.color, e[10] = l.name, e[11] = k) : k = e[11];
  let w;
  e[12] !== i || e[13] !== r || e[14] !== n.forkDepth || e[15] !== n.isForkJoin || e[16] !== n.isLeaf || e[17] !== n.throughLanes || e[18] !== k ? (w = SK(zBn, {
    continuesBelow: i,
    forkDepth: n.forkDepth,
    isForkJoin: n.isForkJoin,
    isLeaf: n.isLeaf,
    joinsMarkKind: r,
    mark: k,
    markKind: "icon",
    throughLanes: n.throughLanes
  }), e[12] = i, e[13] = r, e[14] = n.forkDepth, e[15] = n.isForkJoin, e[16] = n.isLeaf, e[17] = n.throughLanes, e[18] = k, e[19] = w) : w = e[19];
  let T;
  e[20] !== S || e[21] !== w ? (T = SK(eV.Leading, {
    stylexStyles: S,
    children: w
  }), e[20] = S, e[21] = w, e[22] = T) : T = e[22];
  let I;
  e[23] !== d ? (I = SK(eV.Title, {
    children: d
  }), e[23] = d, e[24] = I) : I = e[24];
  let A;
  e[25] !== u ? (A = SK(eV.Description, {
    children: SK(Jt, {
      color: "tertiary",
      numeric: !0,
      size: "sm",
      children: u
    })
  }), e[25] = u, e[26] = A) : A = e[26];
  let P;
  e[27] !== I || e[28] !== A ? (P = jUs(eV.Content, {
    children: [I, A]
  }), e[27] = I, e[28] = A, e[29] = P) : P = e[29];
  let M;
  return e[30] !== o.prUrl || e[31] !== n.forkDepth || e[32] !== n.memberState || e[33] !== T || e[34] !== P || e[35] !== h || e[36] !== p || e[37] !== f || e[38] !== y ? (M = jUs(eV.Root, {
    "aria-current": h,
    "aria-label": p,
    "data-selected": f,
    "data-stack-depth": g,
    "data-stack-member-state": _,
    "data-stack-member-url": b,
    interactive: !0,
    render: y,
    stylexStyles: Hht.row,
    children: [T, P]
  }), e[30] = o.prUrl, e[31] = n.forkDepth, e[32] = n.memberState, e[33] = T, e[34] = P, e[35] = h, e[36] = p, e[37] = f, e[38] = y, e[39] = M) : M = e[39], M;
}
function A0T(t) {
  const e = kRc(31),
    {
      row: n,
      continuesBelow: i,
      joinsMarkKind: r,
      onExpand: s
    } = t;
  let o;
  e[0] !== n ? (o = x4_(n), e[0] = n, e[1] = o) : o = e[1];
  const a = n.forkDepth,
    l = n.kind;
  let c;
  e[2] !== s || e[3] !== n.ids ? (c = SK("button", {
    onClick: () => s(n.ids),
    type: "button"
  }), e[2] = s, e[3] = n.ids, e[4] = c) : c = e[4];
  let u;
  e[5] !== n.forkDepth ? (u = Hht.leadingRail(n.forkDepth + 1), e[5] = n.forkDepth, e[6] = u) : u = e[6];
  let d;
  e[7] !== n.kind ? (d = SK(M4_, {
    kind: n.kind
  }), e[7] = n.kind, e[8] = d) : d = e[8];
  let h;
  e[9] !== i || e[10] !== r || e[11] !== n.forkDepth || e[12] !== n.isForkJoin || e[13] !== n.isLeaf || e[14] !== n.throughLanes || e[15] !== d ? (h = SK(zBn, {
    continuesBelow: i,
    forkDepth: n.forkDepth,
    isForkJoin: n.isForkJoin,
    isLeaf: n.isLeaf,
    joinsMarkKind: r,
    mark: d,
    markKind: "dot",
    throughLanes: n.throughLanes
  }), e[9] = i, e[10] = r, e[11] = n.forkDepth, e[12] = n.isForkJoin, e[13] = n.isLeaf, e[14] = n.throughLanes, e[15] = d, e[16] = h) : h = e[16];
  let p;
  e[17] !== u || e[18] !== h ? (p = SK(eV.Leading, {
    stylexStyles: u,
    children: h
  }), e[17] = u, e[18] = h, e[19] = p) : p = e[19];
  let f;
  e[20] !== n ? (f = bRc(n), e[20] = n, e[21] = f) : f = e[21];
  let g;
  e[22] !== f ? (g = SK(eV.Content, {
    children: SK(eV.Title, {
      children: f
    })
  }), e[22] = f, e[23] = g) : g = e[23];
  let _;
  return e[24] !== n.forkDepth || e[25] !== n.kind || e[26] !== o || e[27] !== g || e[28] !== c || e[29] !== p ? (_ = jUs(eV.Root, {
    "aria-label": o,
    "data-stack-depth": a,
    "data-stack-group-row": l,
    interactive: !0,
    render: c,
    stylexStyles: Hht.row,
    children: [p, g]
  }), e[24] = n.forkDepth, e[25] = n.kind, e[26] = o, e[27] = g, e[28] = c, e[29] = p, e[30] = _) : _ = e[30], _;
}
function R0T(t) {
  const e = kRc(6),
    {
      baseRefName: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = [Hht.row, Hht.baseRow], e[0] = i) : i = e[0];
  let r;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (r = [Hht.leadingRail(1), Hht.baseLeadingRail], e[1] = r) : r = e[1];
  let s;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (s = SK(w0T, {}), e[2] = s) : s = e[2];
  let o;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (o = SK(eV.Leading, {
    "data-stack-base-icon": !0,
    stylexStyles: r,
    children: SK(zBn, {
      continuesBelow: !1,
      forkDepth: 0,
      isForkJoin: !1,
      isLeaf: !1,
      mark: s,
      markKind: "dot",
      throughLanes: []
    })
  }), e[3] = o) : o = e[3];
  let a;
  return e[4] !== n ? (a = jUs(eV.Root, {
    "data-stack-merge-base-row": !0,
    stylexStyles: i,
    children: [o, SK(eV.Content, {
      children: SK(eV.Title, {
        children: SK(Jt, {
          size: "sm",
          children: SK("span", {
            className: "glass-mpsg8l",
            "data-stack-merge-base": !0,
            children: n
          })
        })
      })
    })]
  }), e[4] = n, e[5] = a) : a = e[5], a;
}
var U4_,
  Hht,
  wRc,
  P0T = L({
    "pr-stack-rows.react.js"() {
      "use strict";

      E(), SHi(), Rt(), wKe(), jJv(), SRc(), U4_ = {
        "--glass-stack-rail-inset": "glass-j8m9z9",
        "--glass-stack-rail-overhang": "glass-14kfq8t",
        kVAEAm: "glass-1n2onr6",
        kbNqZ1: "glass-1stsy95",
        kSGwAc: "glass-kh2ocl",
        kZKoxP: "glass-t7dq6l",
        kzqmXN: "glass-5lhr3w",
        k7Eaqz: "glass-kj4a21",
        k1xSpc: "glass-1lliihq",
        $$css: !0
      }, Hht = {
        leadingRail: t => [U4_, {
          "--x-width": (e => typeof e == "number" ? e + "px" : e ?? void 0)(`calc(${t} * var(--cursor-spacing-3-5) + var(--cursor-spacing-2))`),
          "--x-minWidth": (e => typeof e == "number" ? e + "px" : e ?? void 0)(`calc(${t} * var(--cursor-spacing-3-5) + var(--cursor-spacing-2))`)
        }],
        row: {
          kIxVMA: "glass-1rlb8dw",
          ksF3WI: "glass-tg4lcy",
          kYm2EN: "glass-10zfh2d",
          kqGeR4: "glass-ipogy4",
          kVQacm: "glass-1rea2x4",
          $$css: !0
        },
        baseRow: {
          kLKAdn: "glass-13ly8rp",
          $$css: !0
        },
        baseLeadingRail: {
          "--glass-stack-rail-overhang": "glass-3mdva8",
          $$css: !0
        }
      }, wRc = {
        name: "git-pull-request",
        color: "secondary"
      };
    }
  });
function M0T(t) {
  return `[#${t.number} ${t.title}](${t.prUrl})`;
}
function j4_(t) {
  return t.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}
function D0T(t) {
  const e = j4_(t.prUrl),
    n = j4_(`#${t.number} ${t.title}`);
  return `<a href="${e}">${n}</a>`;
}
function N0T(t) {
  return {
    html: t.map(D0T).join("<br />"),
    markdown: t.map(M0T).join(`
`)
  };
}
function L0T(t, e) {
  let n = !1;
  const i = s => {
      s.clipboardData !== null && (s.clipboardData.setData("text/html", e.html), s.clipboardData.setData("text/plain", e.markdown), s.preventDefault(), n = !0);
    },
    r = t.document;
  r.addEventListener("copy", i);
  try {
    r.execCommand("copy");
  } catch {
    return !1;
  } finally {
    r.removeEventListener("copy", i);
  }
  return n;
}
var O0T = L({
  "pr-stack-shareable.js"() {
    "use strict";

    E();
  }
});
import { c as F0T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as CRc } from "./react-runtime/react/esm-index-production.js";
import { jsx as HEe, jsxs as THi } from "./react-runtime/react/esm-jsx-runtime-production.js";
function B0T(t) {
  const e = F0T(56),
    {
      prStack: n,
      prUrl: i,
      onOpenPullRequest: r
    } = t,
    [s, o] = CRc(!1),
    [a, l] = CRc(!0),
    [c, u] = CRc(W0T),
    d = Qe(Sb),
    h = Qe(el),
    {
      stack: p,
      refetch: f,
      layoutMembers: g
    } = n;
  let _;
  e[0] !== f ? (_ = ae => {
    o(ae), ae && f();
  }, e[0] = f, e[1] = _) : _ = e[1];
  const b = _;
  let y;
  e[2] !== i ? (y = i === void 0 ? "" : ap(i), e[2] = i, e[3] = y) : y = e[3];
  const S = y;
  let k;
  e[4] !== g ? (k = g.map(H0T), e[4] = g, e[5] = k) : k = e[5];
  const w = k;
  let T;
  e: {
    if (g.length === 0) {
      let de;
      e[6] === Symbol.for("react.memo_cache_sentinel") ? (de = [], e[6] = de) : de = e[6], T = de;
      break e;
    }
    let ae;
    if (e[7] !== S || e[8] !== g || e[9] !== w || e[10] !== a) {
      const de = new Map(g.map($0T)),
        ue = new Set(w.map(j0T));
      a || p0T({
        nodes: w,
        visibleIds: ue,
        currentNodeId: S
      }), ae = E4_({
        nodes: w,
        visibleIds: ue,
        currentNodeId: S
      }).flatMap(pe => {
        const me = de.get(pe.id);
        return me === void 0 ? [] : [{
          ...pe,
          member: me.member,
          memberState: me.state
        }];
      }), e[7] = S, e[8] = g, e[9] = w, e[10] = a, e[11] = ae;
    } else ae = e[11];
    T = ae;
  }
  const I = T;
  let A;
  e[12] !== c || e[13] !== I ? (A = A4_({
    rows: I,
    expandedIds: c,
    foldClosed: !0
  }), e[12] = c, e[13] = I, e[14] = A) : A = e[14];
  const P = A;
  let M;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? (M = ae => {
    u(de => {
      const ue = new Set(de);
      for (const pe of ae) ue.add(pe);
      return ue.size === de.size ? de : ue;
    });
  }, e[15] = M) : M = e[15];
  const N = M;
  let O;
  e[16] !== r ? (O = ae => {
    o(!1), r(ae);
  }, e[16] = r, e[17] = O) : O = e[17];
  const U = O;
  let j;
  e[18] !== d || e[19] !== h || e[20] !== I ? (j = async ae => {
    const de = N0T(I.map(U0T));
    L0T(ae, de) || (await d.writeText(de.markdown)), h.notify({
      severity: ii.Info,
      message: "Copied stack to clipboard",
      id: lm.copyGeneric
    });
  }, e[18] = d, e[19] = h, e[20] = I, e[21] = j) : j = e[21];
  const $ = j;
  let H;
  e[22] !== S || e[23] !== w ? (H = S === "" ? null : u0T({
    nodes: w,
    currentId: S
  }), e[22] = S, e[23] = w, e[24] = H) : H = e[24];
  const W = H;
  if (p === null || W === null || g.length < 2) return null;
  const z = `${W.index} of ${W.height}`,
    K = `Stack, ${z}`,
    G = !!p.baseRefName;
  let Y;
  e[25] !== z || e[26] !== K ? (Y = HEe(fR.Trigger, {
    render: HEe(Fn, {
      "aria-label": K,
      rootStyle: $Us.trigger,
      size: "sm",
      variant: "ghost",
      leadingIcon: "stack",
      children: z
    })
  }), e[25] = z, e[26] = K, e[27] = Y) : Y = e[27];
  const Q = p.source;
  let X;
  e[28] === Symbol.for("react.memo_cache_sentinel") ? (X = HEe(gi.HeaderContent, {
    children: HEe(gi.HeaderTitle, {
      tone: "muted",
      children: "Stack"
    })
  }), e[28] = X) : X = e[28];
  let ee;
  e[29] !== W.index || e[30] !== z ? (ee = HEe("span", {
    className: "glass-2b8uid glass-11wthnw glass-1yxxptd glass-4b2ntj glass-ss6m8b",
    "data-stack-position": W.index,
    children: z
  }), e[29] = W.index, e[30] = z, e[31] = ee) : ee = e[31];
  let te;
  e[32] !== $ || e[33] !== a ? (te = HEe(b0T, {
    onCopyStack: $,
    onShowClosedPrsChange: l,
    showClosedPrs: a
  }), e[32] = $, e[33] = a, e[34] = te) : te = e[34];
  let ie;
  e[35] !== ee || e[36] !== te ? (ie = THi(gi.Header, {
    paddingBottom: !1,
    children: [X, THi(gi.HeaderTrailing, {
      children: [ee, te]
    })]
  }), e[35] = ee, e[36] = te, e[37] = ie) : ie = e[37];
  let re;
  e[38] !== U || e[39] !== G || e[40] !== P ? (re = P.map((ae, de) => {
    const ue = G || de < P.length - 1,
      pe = E0T(P[de + 1], G);
    return ae.kind !== "pr" ? HEe(A0T, {
      continuesBelow: ue,
      joinsMarkKind: pe,
      onExpand: N,
      row: ae
    }, I4_(ae)) : HEe(x0T, {
      continuesBelow: ue,
      joinsMarkKind: pe,
      onOpen: U,
      row: ae
    }, ae.member.pullRequest.prUrl);
  }), e[38] = U, e[39] = G, e[40] = P, e[41] = re) : re = e[41];
  let se;
  e[42] !== p.baseRefName ? (se = p.baseRefName ? HEe(R0T, {
    baseRefName: p.baseRefName
  }) : null, e[42] = p.baseRefName, e[43] = se) : se = e[43];
  let oe;
  e[44] !== re || e[45] !== se ? (oe = HEe(gi.Fill, {
    children: HEe("div", {
      className: "glass-uve7l6 glass-17v7654 glass-18d9i69 glass-1lfpczk",
      children: HEe(Uf, {
        bottomFadeSize: 24,
        direction: "vertical",
        maxHeight: "min(400px, 60vh)",
        scrollbarVisibility: "hover",
        topFadeSize: 24,
        children: THi("div", {
          className: "glass-78zum5 glass-dt5ytf glass-5cdhqx",
          children: [re, se]
        })
      })
    })
  }), e[44] = re, e[45] = se, e[46] = oe) : oe = e[46];
  let le;
  e[47] !== p.source || e[48] !== ie || e[49] !== oe ? (le = HEe(fR.Popup, {
    "aria-label": "Stack",
    offset: 6,
    placement: "bottom",
    surfaceStyle: $Us.surface,
    children: THi(gi.Root, {
      "data-pull-request-stack-source": Q,
      rootStyle: $Us.trayRoot,
      size: "content",
      children: [ie, oe]
    })
  }), e[47] = p.source, e[48] = ie, e[49] = oe, e[50] = le) : le = e[50];
  let ce;
  return e[51] !== b || e[52] !== s || e[53] !== Y || e[54] !== le ? (ce = THi(fR.Root, {
    onOpenChange: b,
    open: s,
    children: [Y, le]
  }), e[51] = b, e[52] = s, e[53] = Y, e[54] = le, e[55] = ce) : ce = e[55], ce;
}
function U0T(t) {
  const {
      member: e
    } = t,
    {
      pullRequest: n
    } = e;
  return {
    number: n.number,
    prUrl: n.prUrl,
    title: n.title ?? ""
  };
}
function j0T(t) {
  return t.id;
}
function $0T(t) {
  return [t.node.id, t];
}
function H0T(t) {
  return t.node;
}
function W0T() {
  return new Set();
}
var $Us,
  G0T = L({
    "pr-stack-navigator.react.js"() {
      "use strict";

      E(), SHi(), Rt(), nS(), Yn(), S1(), xc(), dy(), y0T(), P0T(), O0T(), $Us = {
        trigger: {
          kOIVth: "glass-11twubx",
          kcqcaj: "glass-ss6m8b",
          $$css: !0
        },
        surface: {
          kzqmXN: "glass-5mui0t",
          ks0D6T: "glass-176j96h",
          kLKAdn: "glass-exx8yu",
          kwRFfy: "glass-yri2b",
          kGO01o: "glass-1rgtt3y",
          kZCmMZ: "glass-1c1uobl",
          $$css: !0
        },
        trayRoot: {
          kKVMdj: "glass-1a5igra",
          k6WDB: "glass-1t853zo",
          kWkggS: "glass-jbqb8w",
          kIxVMA: "glass-1ia1hqs",
          ksF3WI: "glass-1a2w583",
          kYm2EN: "glass-jppbhk",
          kqGeR4: "glass-frllxf",
          kGVxlE: "glass-1gnnqk1",
          k3aq6I: "glass-1c071of",
          k1ekBW: "glass-13b0p5u",
          k6sLGO: "glass-1dwv3re",
          k5JduY: "glass-vnigvn",
          $$css: !0
        }
      };
    }
  });
import { c as q0T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as z0T } from "./react-runtime/react/esm-index-production.js";
import { jsx as WEe, jsxs as HUs } from "./react-runtime/react/esm-jsx-runtime-production.js";