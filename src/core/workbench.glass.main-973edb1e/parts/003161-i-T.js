function i$T({
  nodes: t,
  ownedIds: e,
  stack: n
}) {
  const i = new Map(),
    r = new Map(),
    s = new Map();
  for (const y of t) i.set(y.id, y.parentId), r.set(y.id, [...y.childIds]), e.has(y.id) || s.set(y.id, 1);
  for (const y of n.gaps ?? []) {
    const S = ap(y.childPrUrl),
      k = y.parentPrUrl === void 0 ? null : ap(y.parentPrUrl);
    if (!(i.has(S) && i.get(S) === k)) continue;
    const T = k === null ? `beneath:${S}` : `join:${S}`;
    if (i.set(T, k), r.set(T, [S]), s.set(T, y.count), i.set(S, T), k !== null) {
      const I = r.get(k) ?? [];
      r.set(k, I.map(A => A === S ? T : A));
    }
  }
  const o = new Set();
  for (const y of e) {
    let S = i.get(y) ?? null;
    for (; S !== null && !o.has(S);) o.add(S), S = i.get(S) ?? null;
  }
  const a = y => s.has(y),
    l = y => (r.get(y) ?? []).filter(S => e.has(S) || o.has(S)).length,
    c = new Map(),
    u = y => {
      const S = c.get(y);
      if (S !== void 0) return S;
      let k = y;
      for (;;) {
        const T = i.get(k) ?? null;
        if (T === null || !a(T)) break;
        const I = o.has(T);
        if (!(o.has(k) ? I && l(T) === 1 : !I)) break;
        k = T;
      }
      const w = o.has(y) ? `gap:${k}` : `gap:above:${i.get(k) ?? "trunk"}`;
      return c.set(y, w), w;
    },
    d = y => a(y) ? u(y) : y,
    h = new Map(),
    p = new Map(),
    f = new Map();
  for (const [y, S] of s) {
    const k = u(y),
      w = h.has(k) ? h.get(k) : 0;
    h.set(k, w === void 0 || S === void 0 ? void 0 : w + S);
    const T = i.get(y) ?? null;
    (T === null || d(T) !== k) && p.set(k, T === null ? null : d(T));
    const I = f.get(k) ?? [];
    for (const A of r.get(y) ?? []) {
      const P = d(A);
      P !== k && !I.includes(P) && I.push(P);
    }
    f.set(k, I);
  }
  const g = t.flatMap(y => {
      if (!e.has(y.id)) return [];
      const S = [];
      for (const w of r.get(y.id) ?? []) {
        const T = d(w);
        S.includes(T) || S.push(T);
      }
      const k = i.get(y.id) ?? null;
      return [{
        ...y,
        childIds: S,
        parentId: k === null ? null : d(k)
      }];
    }),
    _ = [...h.keys()].map(y => ({
      childIds: f.get(y) ?? [],
      id: y,
      parentId: p.get(y) ?? null,
      state: "OPEN"
    })),
    b = y => [...y.filter(S => !h.has(S)), ...y.filter(S => h.has(S))];
  return {
    gapCountById: h,
    nodes: [...g, ..._].map(y => ({
      ...y,
      childIds: b(y.childIds)
    }))
  };
}
function r$T(t) {
  return t.kind === "stack" ? t.group.isDone : oHs(t.item);
}
function s$T(t) {
  const e = [],
    n = [];
  for (const i of t) (r$T(i) ? n : e).push(i);
  return {
    done: n,
    open: e
  };
}
function sz_(t) {
  return t.kind === "stack" ? `stack:${t.group.stackKey}` : `pr:${t.item.prUrl}`;
}
function I7n(t) {
  return t !== void 0 && Number.isFinite(t) ? t : void 0;
}
function HDc(t, e) {
  return t !== void 0 && e !== void 0 && t !== e ? t > e ? -1 : 1 : t === void 0 && e !== void 0 ? 1 : t !== void 0 && e === void 0 ? -1 : 0;
}
function oz_(t, e) {
  const n = ap(t.prUrl),
    i = ap(e.prUrl);
  return n !== i ? n < i ? -1 : 1 : t.prUrl === e.prUrl ? 0 : t.prUrl < e.prUrl ? -1 : 1;
}
function az_(t, e) {
  return HDc(I7n(t.createdAtMs), I7n(e.createdAtMs)) || HDc(I7n(t.recencyAtMs), I7n(e.recencyAtMs)) || oz_(t, e);
}
function o$T(t, e) {
  return HDc(I7n(t.recencyAtMs), I7n(e.recencyAtMs)) || oz_(t, e);
}
function lz_(t) {
  return t.kind === "stack" ? t.group.orderKey : t.item;
}
function a$T(t, e = az_) {
  return [...t].sort((n, i) => e(lz_(n), lz_(i)));
}
var cz_ = L({
  "project-pr-stack-groups.js"() {
    "use strict";

    E(), SHi(), nS(), i7(), g9_(), aHs();
  }
});
import { c as l$T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as wDt, jsxs as c$T } from "./react-runtime/react/esm-jsx-runtime-production.js";
function uz_(t) {
  const e = l$T(57),
    {
      item: n,
      onAddToChat: i,
      onOpenPr: r,
      stackRail: s
    } = t,
    o = n.prNumber ? `#${n.prNumber}` : void 0,
    a = n.prTitle ?? n.label,
    l = n.icon === "git-pull-request-draft" || n.status?.isDraft === !0 || n.status?.ciStatus !== void 0 || n.status?.mergeableState !== void 0 || n.status?.reviewDecision !== void 0;
  let c, u;
  e[0] !== l || e[1] !== n ? (c = l ? Qq_(n) : void 0, u = c === void 0 || c === "merged" || c === "closed" ? void 0 : $jT(c), e[0] = l, e[1] = n, e[2] = c, e[3] = u) : (c = e[2], u = e[3]);
  const d = u;
  let h;
  e[4] !== n.icon || e[5] !== c ? (h = c === "draft" ? Zq_.draft.iconColor : B4i(n.icon), e[4] = n.icon, e[5] = c, e[6] = h) : h = e[6];
  const p = h;
  let f;
  e[7] !== n.label || e[8] !== o || e[9] !== d || e[10] !== a ? (f = [o, a, d].filter(Boolean).join(" ") || n.label, e[7] = n.label, e[8] = o, e[9] = d, e[10] = a, e[11] = f) : f = e[11];
  const g = s === void 0 ? void 0 : !0,
    _ = s !== void 0 && !s.continuesBelow ? !0 : void 0,
    b = n.active;
  let y;
  e[12] !== c || e[13] !== d ? (y = d === void 0 ? null : wDt(Jt, {
    as: "span",
    color: "tertiary",
    rootStyle: [MWi.hoverSwapItem, MWi.hoverSwapStatus, c === "draft" ? void 0 : MWi.hideStatusInNarrowTray],
    size: "md",
    weight: "regular",
    children: d
  }), e[12] = c, e[13] = d, e[14] = y) : y = e[14];
  let S;
  e[15] !== a ? (S = D("glass.project.prsTray.addPrToChat", "Add {0} to chat", a), e[15] = a, e[16] = S) : S = e[16];
  let k;
  e[17] !== n.prUrl || e[18] !== n.status || e[19] !== i ? (k = () => i({
    kind: "pull-request",
    prUrl: n.prUrl,
    status: n.status === void 0 ? void 0 : lVe(n.status)
  }), e[17] = n.prUrl, e[18] = n.status, e[19] = i, e[20] = k) : k = e[20];
  let w;
  e[21] !== S || e[22] !== k ? (w = wDt("span", {
    "data-project-pr-tray-hover-action": !0,
    className: "glass-gkxs2y glass-1ms6mhf glass-lshs6z glass-1lzdae3 glass-47corl glass-1am1o9t",
    children: wDt(E8_, {
      ariaLabel: S,
      onAddToChat: k
    })
  }), e[21] = S, e[22] = k, e[23] = w) : w = e[23];
  let T;
  e[24] !== w || e[25] !== y ? (T = [{
    key: "add-to-chat",
    render: c$T("span", {
      "data-component": "project-pr-tray-hover-swap",
      className: "glass-rvj5dj glass-2lah0s glass-6s0dn4 glass-4xo5sw",
      children: [y, w]
    })
  }], e[24] = w, e[25] = y, e[26] = T) : T = e[26];
  let I;
  e[27] !== o ? (I = o === void 0 ? void 0 : wDt(Jt, {
    as: "span",
    color: "tertiary",
    "data-project-pr-tray-number": !0,
    rootStyle: MWi.numberLabel,
    size: "md",
    weight: "regular",
    children: o
  }), e[27] = o, e[28] = I) : I = e[28];
  let A;
  e[29] !== p || e[30] !== n.icon || e[31] !== s ? (A = s === void 0 ? wDt($t, {
    color: p,
    name: n.icon,
    size: WDc
  }) : wDt(zBn, {
    continuesBelow: s.continuesBelow,
    forkDepth: s.forkDepth,
    isForkJoin: s.isForkJoin,
    isLeaf: s.isLeaf,
    joinStyle: "peel",
    mark: wDt($t, {
      "aria-hidden": !0,
      color: p,
      name: n.icon,
      size: WDc
    }),
    markKind: "icon",
    throughLanes: s.throughLanes
  }), e[29] = p, e[30] = n.icon, e[31] = s, e[32] = A) : A = e[32];
  let P;
  e[33] !== n.prUrl || e[34] !== r ? (P = H => r(n.prUrl, {
    external: hPc(H)
  }), e[33] = n.prUrl, e[34] = r, e[35] = P) : P = e[35];
  let M;
  e[36] !== n.prUrl || e[37] !== r ? (M = iU_(() => r(n.prUrl, {
    external: !0
  })), e[36] = n.prUrl, e[37] = r, e[38] = M) : M = e[38];
  let N;
  e[39] === Symbol.for("react.memo_cache_sentinel") ? (N = {
    "glass--default-marker": "glass--default-marker",
    $$css: !0
  }, e[39] = N) : N = e[39];
  let O;
  e[40] !== s ? (O = s === void 0 ? void 0 : $in.row(s.forkDepth + 1), e[40] = s, e[41] = O) : O = e[41];
  const U = s !== void 0 && !s.continuesBelow ? $in.end : void 0;
  let j;
  e[42] !== O || e[43] !== U ? (j = [N, O, U], e[42] = O, e[43] = U, e[44] = j) : j = e[44];
  let $;
  return e[45] !== n.active || e[46] !== T || e[47] !== I || e[48] !== A || e[49] !== P || e[50] !== M || e[51] !== j || e[52] !== f || e[53] !== g || e[54] !== _ || e[55] !== a ? ($ = wDt(gi.Row, {
    actionsVisibility: "always",
    "aria-label": f,
    contentLayout: "inline-description",
    "data-project-pr-tray-row": !0,
    "data-project-pr-tray-stack-member": g,
    "data-project-pr-tray-stack-root": _,
    highlighted: b,
    hoverActions: T,
    label: a,
    labelSuffix: I,
    leading: A,
    onClick: P,
    ...M,
    stylexStyles: j
  }), e[45] = n.active, e[46] = T, e[47] = I, e[48] = A, e[49] = P, e[50] = M, e[51] = j, e[52] = f, e[53] = g, e[54] = _, e[55] = a, e[56] = $) : $ = e[56], $;
}
var dz_,
  WDc,
  $in,
  MWi,
  hz_ = L({
    "agent-prs-tray-row.react.js"() {
      "use strict";

      E(), Rt(), Lt(), i7(), aHs(), rU_(), tK(), SRc(), I8_(), dz_ = {
        kVAEAm: "glass-1n2onr6",
        "--glass-stack-rail-inset": "glass-av29db",
        "--glass-stack-rail-overhang": "glass-6aum5j",
        "--glass-stack-rail-mark-band": "glass-1bvjtuo",
        "--glass-stack-rail-icon-height": "glass-1b8tc70",
        "--glass-stack-rail-indent": "glass-9rha8x",
        kE3dHu: "glass-13e46o5",
        kVQacm: "glass-1rea2x4",
        $$css: !0
      }, WDc = 14, $in = {
        row: t => [dz_, {
          "--x-paddingLeft": (e => typeof e == "number" ? e + "px" : e ?? void 0)(`calc(var(--ui-tray-surface-padding-inline, var(--cursor-spacing-1-5)) + var(--cursor-spacing-3-5) + ${t - 1} * var(--glass-stack-rail-indent))`)
        }],
        end: {
          k1K539: "glass-1qaq26d",
          $$css: !0
        }
      }, MWi = {
        numberLabel: {
          kmuXW: "glass-2lah0s",
          $$css: !0
        },
        hideStatusInNarrowTray: {
          k1xSpc: "glass-t0psk2 glass-2v0095",
          $$css: !0
        },
        hoverSwapItem: {
          kBCFzs: "glass-gkxs2y",
          kbNqZ1: "glass-1ms6mhf",
          $$css: !0
        },
        hoverSwapStatus: {
          k33iCy: "glass-npuxes glass-1la0714",
          $$css: !0
        }
      };
    }
  });
import { c as GDc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as u$T } from "./react-runtime/react/esm-index-production.js";
import { jsx as P3e, Fragment as d$T } from "./react-runtime/react/esm-jsx-runtime-production.js";
function h$T(t) {
  const e = GDc(32),
    {
      continuesBelow: n,
      onExpand: i,
      row: r
    } = t;
  let s;
  e[0] !== r ? (s = x4_(r), e[0] = r, e[1] = s) : s = e[1];
  const o = r.kind === "closed-group" ? r.count : void 0,
    a = r.kind === "merged-group" ? r.count : void 0,
    l = n ? void 0 : !0;
  let c;
  e[2] !== r ? (c = bRc(r), e[2] = r, e[3] = c) : c = e[3];
  let u;
  e[4] !== c ? (u = P3e(Jt, {
    as: "span",
    size: "sm",
    children: c
  }), e[4] = c, e[5] = u) : u = e[5];
  let d;
  e[6] !== r.kind ? (d = P3e(M4_, {
    kind: r.kind
  }), e[6] = r.kind, e[7] = d) : d = e[7];
  let h;
  e[8] !== n || e[9] !== r.forkDepth || e[10] !== r.isForkJoin || e[11] !== r.isLeaf || e[12] !== r.throughLanes || e[13] !== d ? (h = P3e(zBn, {
    continuesBelow: n,
    forkDepth: r.forkDepth,
    isForkJoin: r.isForkJoin,
    isLeaf: r.isLeaf,
    joinStyle: "peel",
    mark: d,
    markKind: "dot",
    throughLanes: r.throughLanes
  }), e[8] = n, e[9] = r.forkDepth, e[10] = r.isForkJoin, e[11] = r.isLeaf, e[12] = r.throughLanes, e[13] = d, e[14] = h) : h = e[14];
  let p;
  e[15] !== i || e[16] !== r.ids ? (p = () => i(r.ids), e[15] = i, e[16] = r.ids, e[17] = p) : p = e[17];
  let f;
  e[18] !== r.forkDepth ? (f = $in.row(r.forkDepth + 1), e[18] = r.forkDepth, e[19] = f) : f = e[19];
  const g = n ? void 0 : $in.end;
  let _;
  e[20] !== f || e[21] !== g ? (_ = [f, g], e[20] = f, e[21] = g, e[22] = _) : _ = e[22];
  let b;
  return e[23] !== s || e[24] !== _ || e[25] !== o || e[26] !== a || e[27] !== l || e[28] !== u || e[29] !== h || e[30] !== p ? (b = P3e(gi.Row, {
    "aria-label": s,
    "data-project-pr-tray-stack-closed-group": o,
    "data-project-pr-tray-stack-merged-group": a,
    "data-project-pr-tray-stack-root": l,
    label: u,
    leading: h,
    onClick: p,
    stylexStyles: _
  }), e[23] = s, e[24] = _, e[25] = o, e[26] = a, e[27] = l, e[28] = u, e[29] = h, e[30] = p, e[31] = b) : b = e[31], b;
}
function p$T(t) {
  const e = GDc(24),
    {
      continuesBelow: n,
      row: i
    } = t;
  let r;
  e[0] !== i ? (r = JjT(i), e[0] = i, e[1] = r) : r = e[1];
  const s = r,
    o = i.count ?? "unknown",
    a = i.placement,
    l = n ? void 0 : !0;
  let c;
  e[2] !== s ? (c = P3e(Jt, {
    as: "span",
    color: "tertiary",
    size: "sm",
    children: s
  }), e[2] = s, e[3] = c) : c = e[3];
  let u;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (u = P3e(C0T, {}), e[4] = u) : u = e[4];
  let d;
  e[5] !== n || e[6] !== i.forkDepth || e[7] !== i.isForkJoin || e[8] !== i.isLeaf || e[9] !== i.throughLanes ? (d = P3e(zBn, {
    continuesBelow: n,
    forkDepth: i.forkDepth,
    isForkJoin: i.isForkJoin,
    isLeaf: i.isLeaf,
    joinStyle: "peel",
    mark: u,
    markKind: "dot",
    throughLanes: i.throughLanes
  }), e[5] = n, e[6] = i.forkDepth, e[7] = i.isForkJoin, e[8] = i.isLeaf, e[9] = i.throughLanes, e[10] = d) : d = e[10];
  let h;
  e[11] !== i.forkDepth ? (h = $in.row(i.forkDepth + 1), e[11] = i.forkDepth, e[12] = h) : h = e[12];
  const p = n ? void 0 : $in.end;
  let f;
  e[13] !== h || e[14] !== p ? (f = [h, p], e[13] = h, e[14] = p, e[15] = f) : f = e[15];
  let g;
  return e[16] !== s || e[17] !== i.placement || e[18] !== f || e[19] !== o || e[20] !== l || e[21] !== c || e[22] !== d ? (g = P3e(gi.Row, {
    "aria-label": s,
    "data-project-pr-tray-stack-gap": o,
    "data-project-pr-tray-stack-gap-placement": a,
    "data-project-pr-tray-stack-root": l,
    label: c,
    leading: d,
    role: "note",
    stylexStyles: f
  }), e[16] = s, e[17] = i.placement, e[18] = f, e[19] = o, e[20] = l, e[21] = c, e[22] = d, e[23] = g) : g = e[23], g;
}
function m$T(t) {
  const e = GDc(15),
    {
      group: n,
      onAddToChat: i,
      onOpenPr: r
    } = t,
    [s, o] = u$T(f$T);
  let a;
  e[0] !== s || e[1] !== n ? (a = ZjT(n, s), e[0] = s, e[1] = n, e[2] = a) : a = e[2];
  const l = a;
  let c;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (c = f => {
    o(g => {
      const _ = new Set(g);
      for (const b of f) _.add(b);
      return _;
    });
  }, e[3] = c) : c = e[3];
  const u = c,
    d = l.length - 1;
  let h;
  if (e[4] !== d || e[5] !== i || e[6] !== r || e[7] !== l) {
    let f;
    e[9] !== d || e[10] !== i || e[11] !== r ? (f = (g, _) => g.kind === "pr" ? P3e(uz_, {
      item: g.member.item,
      onAddToChat: i,
      onOpenPr: r,
      stackRail: {
        ...g.rail,
        continuesBelow: _ < d
      }
    }, g.member.item.prUrl) : g.kind === "gap" ? P3e(p$T, {
      continuesBelow: _ < d,
      row: g
    }, g.key) : P3e(h$T, {
      continuesBelow: _ < d,
      onExpand: u,
      row: g
    }, I4_(g)), e[9] = d, e[10] = i, e[11] = r, e[12] = f) : f = e[12], h = l.map(f), e[4] = d, e[5] = i, e[6] = r, e[7] = l, e[8] = h;
  } else h = e[8];
  let p;
  return e[13] !== h ? (p = P3e(d$T, {
    children: h
  }), e[13] = h, e[14] = p) : p = e[14], p;
}
function f$T() {
  return new Set();
}
var g$T = L({
  "agent-prs-tray-stack-group.react.js"() {
    "use strict";

    E(), SHi(), Rt(), cz_(), SRc(), hz_();
  }
});
import { c as v$T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as _$T } from "./react-runtime/react/esm-index-production.js";
import { jsx as LXe, jsxs as lHs, Fragment as b$T } from "./react-runtime/react/esm-jsx-runtime-production.js";
function qDc(t) {
  return t.kind === "stack" ? t.group.members.map(e => e.item) : [t.item];
}
function zDc(t) {
  return t.reduce((e, n) => e + qDc(n).length, 0);
}
function y$T(t) {
  return t.reduce((e, n) => e + qDc(n).filter(i => !oHs(i)).length, 0);
}
function pz_(t, e) {
  let n = 0,
    i = 0;
  for (const r of t) {
    const s = qDc(r).length;
    if (i > 0 && n + s > e) break;
    n += s, i++;
  }
  return i;
}
function S$T(t) {
  const e = v$T(40),
    {
      agentId: n,
      agentWorkspace: i,
      openTabPersistenceService: r,
      project: s,
      tabPersistenceService: o
    } = t,
    a = s?.openSource,
    l = jDc(i);
  ji(i, Zr);
  const c = LIc(i),
    u = JS(),
    d = C4_(i);
  let h;
  e[0] !== n || e[1] !== o ? (h = {
    agentId: n,
    tabPersistenceService: o
  }, e[0] = n, e[1] = o, e[2] = h) : h = e[2];
  const p = $Pc(h);
  let f;
  e[3] !== p ? (f = p.map(w$T), e[3] = p, e[4] = f) : f = e[4];
  const g = f,
    _ = yb("glass_pr_tray_stack_groups", g.length > 1);
  let b;
  e[5] !== p ? (b = p.map(k$T), e[5] = p, e[6] = b) : b = e[6];
  const y = b,
    S = _ && g.length > 1;
  let k;
  e[7] !== y || e[8] !== S ? (k = {
    enabled: S,
    rows: y
  }, e[7] = y, e[8] = S, e[9] = k) : k = e[9];
  const {
    stackByPrUrl: w
  } = zjT(k);
  let T;
  e[10] !== p || e[11] !== w || e[12] !== _ ? (T = a$T(t$T({
    items: p,
    stackByPrUrl: w
  }), _ ? az_ : o$T), e[10] = p, e[11] = w, e[12] = _, e[13] = T) : T = e[13];
  const I = T;
  let A;
  e[14] !== I ? (A = s$T(I), e[14] = I, e[15] = A) : A = e[15];
  const {
      open: P,
      done: M
    } = A,
    [N, O] = _$T(gjs);
  let U;
  if (e[16] !== M || e[17] !== p.length || e[18] !== u || e[19] !== d || e[20] !== P || e[21] !== c || e[22] !== r || e[23] !== a || e[24] !== l || e[25] !== N) {
    const j = pz_(M, N),
      $ = M.slice(0, j),
      H = M.length - $.length,
      W = zDc(M.slice(j, pz_(M, N + NAt))),
      z = y$T(P),
      K = z > 0 ? z : zDc(P),
      G = zDc(M),
      Y = K > 0 || G === 0 ? _in(K, "Open") : _in(G, "Done");
    let Q;
    e[27] !== u || e[28] !== c || e[29] !== r || e[30] !== a || e[31] !== l ? (Q = (le, ce) => {
      const {
        external: ae
      } = ce;
      if (ae) {
        c !== void 0 && A8s(c, {
          prUrl: le,
          analyticsSource: "glass_project_prs_tray"
        });
        return;
      }
      r !== void 0 && (a !== void 0 && l({
        source: a,
        target: {
          kind: "pullRequestTab"
        }
      }), u.setEditorPanelVisibility({
        source: "local-user-intent",
        visible: !0
      }), r.showPullRequestTab(le, {
        preview: !0
      }));
    }, e[27] = u, e[28] = c, e[29] = r, e[30] = a, e[31] = l, e[32] = Q) : Q = e[32];
    const X = Q;
    let ee;
    e[33] !== X || e[34] !== d ? (ee = le => le.kind === "stack" ? LXe(m$T, {
      group: le.group,
      onAddToChat: d,
      onOpenPr: X
    }, sz_(le)) : LXe(uz_, {
      item: le.item,
      onAddToChat: d,
      onOpenPr: X
    }, sz_(le)), e[33] = X, e[34] = d, e[35] = ee) : ee = e[35];
    const te = ee,
      ie = p.length === 0,
      re = LXe(gi.HeaderContent, {
        children: LXe(gi.HeaderTitle, {
          tone: "muted",
          children: Y
        })
      });
    let se;
    e[36] === Symbol.for("react.memo_cache_sentinel") ? (se = LXe(gi.HeaderTrailing, {
      children: LXe(yEe, {})
    }), e[36] = se) : se = e[36];
    let oe;
    e[37] !== ie || e[38] !== re ? (oe = lHs(gi.Header, {
      paddingBottom: ie,
      children: [re, se]
    }), e[37] = ie, e[38] = re, e[39] = oe) : oe = e[39], U = lHs(gi.Root, {
      "aria-label": "Pull requests",
      enableKeyboardNavigation: !1,
      maxHeight: f6s,
      rootStyle: mz_.tray,
      visible: !0,
      children: [oe, p.length === 0 ? LXe(gi.Body, {
        children: LXe(gi.Empty, {
          children: "No pull requests yet."
        })
      }) : lHs(gi.Rows, {
        navigable: !0,
        children: [P.map(te), M.length > 0 ? lHs(b$T, {
          children: [P.length > 0 ? LXe(X7_, {
            children: _in(G, "Done")
          }) : null, $.map(te), H > 0 ? LXe(Sjs, {
            ariaLabel: `Show ${W} more done pull ${W === 1 ? "request" : "requests"}`,
            onShowMore: () => {
              O(le => Math.min(le + NAt, G));
            },
            revealedCount: j
          }) : null]
        }) : null]
      })]
    }), e[16] = M, e[17] = p.length, e[18] = u, e[19] = d, e[20] = P, e[21] = c, e[22] = r, e[23] = a, e[24] = l, e[25] = N, e[26] = U;
  } else U = e[26];
  return U;
}
function k$T(t) {
  return t.seed;
}
function w$T(t) {
  return t.prUrl;
}
var mz_,
  C$T = L({
    "agent-prs-tray.react.js"() {
      "use strict";

      E(), Rt(), Ss(), pu(), F0(), OIc(), KjT(), Yn(), $Dc(), R8s(), aHs(), cz_(), zO(), $Hi(), hDt(), pFn(), hz_(), g$T(), kjs(), WPc(), Z7_(), T4_(), Ace(), mz_ = {
        tray: {
          kanfag: "glass-17e6my8",
          k9g6sI: "glass-12h1iku",
          $$css: !0
        }
      };
    }
  });
import { c as T$T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as fz_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function E$T(t) {
  const e = T$T(22),
    {
      agentId: n,
      agentWorkspace: i,
      enabled: r,
      onOpen: s,
      openTabPersistenceService: o,
      project: a,
      scopeKey: l,
      tabPersistenceService: c
    } = t,
    u = r ? n : void 0,
    d = r ? c : void 0;
  let h;
  e[0] !== u || e[1] !== d ? (h = {
    agentId: u,
    tabPersistenceService: d
  }, e[0] = u, e[1] = d, e[2] = h) : h = e[2];
  const p = $Pc(h),
    {
      open: f
    } = jjT(p),
    g = FDT(f, c),
    _ = Qwt({
      count: g === 0 ? void 0 : g,
      label: "PRs"
    });
  let b;
  e[3] !== p ? (b = p.map(I$T), e[3] = p, e[4] = b) : b = e[4];
  let y;
  e[5] !== l || e[6] !== b ? (y = {
    prefix: "agent-prs",
    scopeKey: l,
    stableIds: b
  }, e[5] = l, e[6] = b, e[7] = y) : y = e[7];
  const S = tE(y),
    k = r && l8C(g) && n !== void 0 && i !== void 0 && c !== void 0;
  let w;
  e[8] !== n || e[9] !== i || e[10] !== o || e[11] !== a || e[12] !== c ? (w = i === void 0 || n === void 0 || c === void 0 ? null : fz_(S$T, {
    agentId: n,
    agentWorkspace: i,
    openTabPersistenceService: o,
    project: a,
    tabPersistenceService: c
  }), e[8] = n, e[9] = i, e[10] = o, e[11] = a, e[12] = c, e[13] = w) : w = e[13];
  let T;
  e[14] !== s || e[15] !== _ ? (T = {
    anchor: A => {
      const {
        expanded: P,
        toggle: M
      } = A;
      return fz_(qF, {
        "aria-expanded": P,
        "aria-label": _.ariaLabel,
        onClick: () => {
          M() && !P && s?.();
        },
        selected: P,
        supplemental: Gnn(_.count),
        children: _.label
      });
    },
    autoOpen: !1,
    type: "anchored"
  }, e[14] = s, e[15] = _, e[16] = T) : T = e[16];
  let I;
  return e[17] !== k || e[18] !== S || e[19] !== w || e[20] !== T ? (I = {
    available: k,
    content: w,
    eventKey: S,
    id: "agent-prs",
    presentation: T
  }, e[17] = k, e[18] = S, e[19] = w, e[20] = T, e[21] = I) : I = e[21], I;
}
function I$T(t) {
  return t.prUrl;
}
var x$T = L({
  "use-agent-pr-managed-tray.react.js"() {
    "use strict";

    E(), Rt(), aHs(), NMt(), C$T(), WPc(), bre(), e9n(), tQ();
  }
});
import { c as A$T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as VDc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function R$T(t) {
  const e = t?.trim();
  if (!e) return `The self-hosted worker went offline. Run \`agent worker start\` on that machine, or open the Cursor desktop app, to reconnect. ${KDc}`;
  const n = SBl(e) ? "Open the Cursor desktop app on that machine to reconnect." : "Run `agent worker start` on that machine to reconnect.";
  return `${glh(e).replace(/</g, "\\<")} went offline. ${n} ${KDc}`;
}
function P$T(t) {
  const e = A$T(9),
    {
      workerDisplayName: n
    } = t,
    i = G7i();
  let r;
  e[0] !== n ? (r = R$T(n), e[0] = n, e[1] = r) : r = e[1];
  let s;
  e[2] !== r ? (s = VDc(hT, {
    gfm: !1,
    size: "sm",
    children: r
  }), e[2] = r, e[3] = s) : s = e[3];
  let o;
  e[4] !== i ? (o = i === void 0 ? void 0 : {
    onClick: i,
    "aria-label": "Dismiss worker offline notice"
  }, e[4] = i, e[5] = o) : o = e[5];
  let a;
  return e[6] !== s || e[7] !== o ? (a = VDc(bCn, {
    body: s,
    dismissAction: o,
    role: "status",
    title: "Worker Offline"
  }), e[6] = s, e[7] = o, e[8] = a) : a = e[8], a;
}
function M$T({
  available: t,
  eventKey: e,
  workerDisplayName: n
}) {
  return {
    actions: {
      cancel: {
        run: () => {}
      }
    },
    available: t,
    content: VDc(P$T, {
      workerDisplayName: n
    }),
    eventKey: e,
    id: "pinned-worker-offline",
    presentation: {
      type: "informative"
    }
  };
}
var KDc,
  D$T = L({
    "pinned-worker-offline-tray.react.js"() {
      "use strict";

      E(), Rt(), Rk(), Ace(), BX(), KDc = "This run will resume automatically when it's back (waits up to 1 hour).";
    }
  });
import { c as N$T } from "./react-runtime/react/esm-compiler-runtime-production.js";
function L$T(t) {
  const e = N$T(10),
    {
      agentReference: n,
      runActive: i,
      scopeKey: r
    } = t,
    s = Gm(n?.header.pinnedWorkerOffline) === !0 && i,
    o = Gm(n?.header.privateWorkerDisplayName);
  let a;
  e[0] !== s ? (a = s ? ["offline"] : [], e[0] = s, e[1] = a) : a = e[1];
  let l;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (l = [], e[2] = l) : l = e[2];
  let c;
  e[3] !== r || e[4] !== a ? (c = {
    edgeIds: a,
    prefix: "pinned-worker-offline",
    scopeKey: r,
    stableIds: l
  }, e[3] = r, e[4] = a, e[5] = c) : c = e[5];
  const u = tE(c);
  let d;
  return e[6] !== u || e[7] !== s || e[8] !== o ? (d = M$T({
    available: s,
    eventKey: u,
    workerDisplayName: o
  }), e[6] = u, e[7] = s, e[8] = o, e[9] = d) : d = e[9], d;
}
var O$T = L({
  "use-pinned-worker-offline-managed-tray.react.js"() {
    "use strict";

    E(), kd(), D$T(), tQ();
  }
});
import { c as gz_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as YDc, useSyncExternalStore as vz_ } from "./react-runtime/react/esm-index-production.js";
function F$T(t, e) {
  const n = gz_(11),
    i = Np(t, dre),
    r = jh(FG),
    s = Np(t, bVe);
  let o;
  n[0] === Symbol.for("react.memo_cache_sentinel") ? (o = new Set(), n[0] = o) : o = n[0];
  const a = YDc(o),
    l = YDc(""),
    c = YDc(cHs);
  let u;
  n[1] !== s || n[2] !== r || n[3] !== i ? (u = f => {
    if (!i || !r || !s) return U$T;
    const g = new Pt();
    let _ = !1,
      b = !1;
    const y = () => {
      b || (b = !0, queueMicrotask(() => {
        b = !1, _ || f();
      }));
    };
    return g.add(i.onDidChangeInstances(y)), g.add(i.onDidDisposeInstance(S => {
      a.current.add(S.instanceId), y();
    })), g.add(r.onDidChangeTerminalOwners(y)), g.add(s.onDidChangeTerminals(y)), () => {
      _ = !0, g.dispose();
    };
  }, n[1] = s, n[2] = r, n[3] = i, n[4] = u) : u = n[4];
  const d = u;
  let h;
  return n[5] !== e || n[6] !== s || n[7] !== r || n[8] !== i || n[9] !== t ? (h = () => {
    if (!t || !e || !i || !r || !s) return l.current = "", c.current = cHs, cHs;
    const f = a.current,
      g = f.size > 0 ? new Set() : null;
    for (const y of i.instances) g?.add(y.instanceId);
    if (g) for (const y of f) g.has(y) || f.delete(y);
    const _ = q$v({
        composerTerminalService: s,
        currentAgentId: e.header.id,
        currentComposerId: e.composerDataHandle.composerId,
        disposedTerminalIds: f,
        ownershipService: r,
        terminalService: i
      }),
      b = _.agentRows.map(B$T).join(",");
    return l.current === b ? c.current : (l.current = b, c.current = _.agentRows, _.agentRows);
  }, n[5] = e, n[6] = s, n[7] = r, n[8] = i, n[9] = t, n[10] = h) : h = n[10], vz_(d, h);
}
function B$T(t) {
  return `${t.section}:${t.terminalId}`;
}
function U$T() {}
function j$T(t, e) {
  const n = gz_(6),
    i = Np(t, dre);
  let r;
  n[0] !== e || n[1] !== i ? (r = l => {
    if (!i) return $$T;
    const c = new Pt();
    for (const u of e) {
      const d = i.getInstanceFromId(u.terminalId);
      d && c.add(BBi(d, l));
    }
    return () => c.dispose();
  }, n[0] = e, n[1] = i, n[2] = r) : r = n[2];
  const s = r;
  let o;
  return n[3] !== e || n[4] !== i ? (o = () => i ? e.some(l => {
    const c = i.getInstanceFromId(l.terminalId);
    return c !== void 0 && X$v(c);
  }) : !1, n[3] = e, n[4] = i, n[5] = o) : o = n[5], vz_(s, o);
}
function $$T() {}
var cHs,
  H$T = L({
    "use-glass-terminal-agent-row-count.react.js"() {
      "use strict";

      E(), gEe(), Ve(), Ylt(), ume(), Wen(), Yn(), cHs = [];
    }
  });
function W$T({
  backgroundWorkItems: t,
  composerId: e,
  representedBackgroundShellIds: n,
  terminalRows: i
}) {
  const r = e === void 0 ? [] : t.filter(o => o.kind === "shell" && o.composerId === e),
    s = r.filter(o => !n.has(o.id));
  return {
    backgroundShellItems: s,
    backgroundShellTitleById: new Map(r.map(o => [o.id, o.title])),
    count: i.length + s.length,
    stableIds: [...i.map(o => `terminal:${o.terminalId}`), ...s.map(o => `shell:${o.id}`)],
    terminalRows: i
  };
}
var G$T = L({
  "background-work-surface-model.js"() {
    "use strict";

    E();
  }
});
import { c as Hin } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as q$T, useState as z$T, useSyncExternalStore as V$T } from "./react-runtime/react/esm-index-production.js";
import { jsx as y1e, jsxs as XDc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function K$T(t) {
  const e = Hin(1),
    n = cN(),
    [i, r] = z$T(Y$T);
  let s;
  return e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = () => r(Date.now()), e[0] = s) : s = e[0], RDe(s, t ? 1e3 : null), t ? Math.max(n, i) : n;
}
function Y$T() {
  return Date.now();
}
function _z_(t, e) {
  return t === void 0 ? "" : KLi({
    nowMs: e,
    startTimeMs: t
  });
}
function X$T(t, e) {
  const n = Hin(6),
    i = q$T(void 0);
  let r;
  n[0] !== e || n[1] !== t ? (r = l => {
    const c = t?.getInstanceFromId(e);
    if (!c) return Q$T;
    const u = BBi(c, l);
    return () => u.dispose();
  }, n[0] = e, n[1] = t, n[2] = r) : r = n[2];
  const s = r;
  let o;
  n[3] !== e || n[4] !== t ? (o = () => {
    const l = t?.getInstanceFromId(e),
      c = l ?? {},
      u = `Terminal ${e}`,
      d = {
        createdAt: l?.createdAt,
        label: L5n(l?.staticTitle, c, {
          fallbackLabel: u,
          truncatePath: !0
        })
      },
      h = i.current;
    return h !== void 0 && h.createdAt === d.createdAt && h.label === d.label ? h : (i.current = d, d);
  }, n[3] = e, n[4] = t, n[5] = o) : o = n[5];
  const a = o;
  return V$T(s, a, a);
}
function Q$T() {}
function Z$T(t) {
  const e = Hin(11),
    {
      children: n,
      title: i
    } = t;
  let r;
  e[0] !== i ? (r = y1e(gi.HeaderContent, {
    children: y1e(gi.HeaderTitle, {
      tone: "muted",
      children: i
    })
  }), e[0] = i, e[1] = r) : r = e[1];
  let s;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (s = y1e(gi.HeaderTrailing, {
    children: y1e(yEe, {})
  }), e[2] = s) : s = e[2];
  let o;
  e[3] !== r ? (o = XDc(gi.Header, {
    paddingBottom: !1,
    children: [r, s]
  }), e[3] = r, e[4] = o) : o = e[4];
  let a;
  e[5] !== n ? (a = y1e(gi.Rows, {
    navigable: !0,
    children: n
  }), e[5] = n, e[6] = a) : a = e[6];
  let l;
  return e[7] !== o || e[8] !== a || e[9] !== i ? (l = XDc(gi.Root, {
    "aria-label": i,
    enableKeyboardNavigation: !1,
    maxHeight: 200,
    motion: "suppressed",
    visible: !0,
    children: [o, a]
  }), e[7] = o, e[8] = a, e[9] = i, e[10] = l) : l = e[10], l;
}
function bz_(t) {
  const e = Hin(14),
    {
      actionLabel: n,
      elapsed: i,
      leading: r,
      onAction: s,
      onClick: o,
      title: a
    } = t;
  let l;
  e[0] !== o ? (l = f => {
    f.currentTarget === f.target && (f.key === "Enter" || f.key === " ") && (f.preventDefault(), o());
  }, e[0] = o, e[1] = l) : l = e[1];
  const c = l;
  let u;
  e[2] !== n || e[3] !== s ? (u = [{
    "aria-label": n,
    icon: "trash",
    onClick: s,
    tooltip: "Stop"
  }], e[2] = n, e[3] = s, e[4] = u) : u = e[4];
  const d = u;
  let h;
  e[5] !== i ? (h = i ? y1e(Jt, {
    color: "tertiary",
    rootStyle: x7n.elapsed,
    size: "md",
    children: i
  }) : void 0, e[5] = i, e[6] = h) : h = e[6];
  let p;
  return e[7] !== c || e[8] !== d || e[9] !== r || e[10] !== o || e[11] !== h || e[12] !== a ? (p = y1e(gi.Row, {
    "aria-label": a,
    contentLayout: "inline-description",
    hoverActions: d,
    hoverActionsStyle: x7n.hoverActions,
    label: a,
    labelStyle: x7n.rowLabel,
    labelSuffix: h,
    leading: r,
    mainStyle: x7n.rowMain,
    onClick: o,
    onKeyDown: c,
    role: "button",
    stylexStyles: x7n.row,
    tabIndex: 0
  }), e[7] = c, e[8] = d, e[9] = r, e[10] = o, e[11] = h, e[12] = a, e[13] = p) : p = e[13], p;
}
function J$T(t) {
  const e = Hin(21),
    {
      agentWorkspace: n,
      backgroundShellTitleById: i,
      nowMs: r,
      onOpenTerminal: s,
      row: o
    } = t,
    a = Np(n, dre),
    {
      createdAt: l,
      label: c
    } = X$T(a, o.terminalId);
  let u;
  if (e[0] !== i || e[1] !== c || e[2] !== o.terminalId || e[3] !== a) {
    const w = a?.getInstanceFromId(o.terminalId),
      T = w !== void 0 ? ucc(w) : void 0;
    u = T !== void 0 ? i.get(T) ?? c : c, e[0] = i, e[1] = c, e[2] = o.terminalId, e[3] = a, e[4] = u;
  } else u = e[4];
  const d = u;
  let h;
  e[5] !== l || e[6] !== r ? (h = _z_(l, r), e[5] = l, e[6] = r, e[7] = h) : h = e[7];
  const p = h;
  let f;
  e[8] !== s || e[9] !== o.terminalId ? (f = () => {
    s(o.terminalId);
  }, e[8] = s, e[9] = o.terminalId, e[10] = f) : f = e[10];
  const g = f;
  let _;
  e[11] !== o.terminalId || e[12] !== a ? (_ = () => {
    const w = a?.getInstanceFromId(o.terminalId);
    w && w.detachProcessAndDispose(MG.User);
  }, e[11] = o.terminalId, e[12] = a, e[13] = _) : _ = e[13];
  const b = _,
    y = `Kill ${d}`;
  let S;
  e[14] === Symbol.for("react.memo_cache_sentinel") ? (S = y1e($t, {
    color: "secondary",
    name: "terminal",
    size: "xs"
  }), e[14] = S) : S = e[14];
  let k;
  return e[15] !== p || e[16] !== b || e[17] !== g || e[18] !== y || e[19] !== d ? (k = y1e(bz_, {
    actionLabel: y,
    elapsed: p,
    leading: S,
    onAction: b,
    onClick: g,
    title: d
  }), e[15] = p, e[16] = b, e[17] = g, e[18] = y, e[19] = d, e[20] = k) : k = e[20], k;
}
function eHT(t) {
  const e = Hin(16),
    {
      item: n,
      nowMs: i,
      onKillBackgroundShell: r,
      onOpenBackgroundShell: s
    } = t;
  let o;
  e[0] !== n.startTimeMs || e[1] !== i ? (o = _z_(n.startTimeMs, i), e[0] = n.startTimeMs, e[1] = i, e[2] = o) : o = e[2];
  const a = o;
  let l;
  e[3] !== n || e[4] !== s ? (l = () => {
    s(n);
  }, e[3] = n, e[4] = s, e[5] = l) : l = e[5];
  const c = l;
  let u;
  e[6] !== n || e[7] !== r ? (u = () => {
    r(n);
  }, e[6] = n, e[7] = r, e[8] = u) : u = e[8];
  const d = u,
    h = `Kill ${n.title}`;
  let p;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (p = y1e($t, {
    color: "secondary",
    name: "terminal",
    size: "xs"
  }), e[9] = p) : p = e[9];
  let f;
  return e[10] !== a || e[11] !== d || e[12] !== c || e[13] !== n.title || e[14] !== h ? (f = y1e(bz_, {
    actionLabel: h,
    elapsed: a,
    leading: p,
    onAction: d,
    onClick: c,
    title: n.title
  }), e[10] = a, e[11] = d, e[12] = c, e[13] = n.title, e[14] = h, e[15] = f) : f = e[15], f;
}