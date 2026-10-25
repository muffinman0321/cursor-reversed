function bC(t) {
  const e = o3e(66);
  let n, i, r, s, o, a, l, c, u, d, h, p, f, g, _;
  e[0] !== t ? ({
    alreadyAdded: c,
    closeOnSelect: n,
    description: i,
    disabled: u,
    indent: d,
    label: r,
    leadingStyle: s,
    priority: o,
    rootStyle: l,
    trailingStyle: g,
    tooltip: h,
    tooltipOpenDelay: p,
    tooltipSurface: f,
    value: _,
    ...a
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h, e[12] = p, e[13] = f, e[14] = g, e[15] = _) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11], p = e[12], f = e[13], g = e[14], _ = e[15]);
  const b = c === void 0 ? !1 : c,
    y = u === void 0 ? !1 : u,
    S = d === void 0 ? !1 : d,
    k = o1e(),
    w = pu_();
  if (k === "search") {
    if (_ === void 0) throw new Error("ProjectSelectorMenuItem requires value on the SearchMenu path");
    const U = typeof r == "string" ? r : typeof a.children == "string" ? a.children : void 0;
    let j;
    e[16] !== n || e[17] !== a ? (j = ee => {
      if ($NC(ee.nativeEvent.target)) {
        ee.preventDefault();
        return;
      }
      a.onSelect?.(ee), n === !1 && ee.preventDefault();
    }, e[16] = n, e[17] = a, e[18] = j) : j = e[18];
    let $;
    e[19] !== i || e[20] !== y || e[21] !== o || e[22] !== a.children || e[23] !== a.leading || e[24] !== a.trailing || e[25] !== U || e[26] !== j || e[27] !== _ ? ($ = n3(Ua.Item, {
      "aria-label": U,
      description: i,
      disabled: y,
      leading: a.leading,
      onSelect: j,
      priority: o,
      trailing: a.trailing,
      value: _,
      children: a.children
    }), e[19] = i, e[20] = y, e[21] = o, e[22] = a.children, e[23] = a.leading, e[24] = a.trailing, e[25] = U, e[26] = j, e[27] = _, e[28] = $) : $ = e[28];
    const H = $;
    let W;
    e[29] !== b || e[30] !== w ? (W = b ? () => {
      w?.setIsOpen(!1);
    } : void 0, e[29] = b, e[30] = w, e[31] = W) : W = e[31];
    let z;
    e[32] === Symbol.for("react.memo_cache_sentinel") ? (z = {
      className: "glass--default-marker"
    }, e[32] = z) : z = e[32];
    let K;
    e[33] !== H || e[34] !== W || e[35] !== _ ? (K = n3("div", {
      "data-parent-search-value": _,
      onClick: W,
      ...z,
      children: H
    }), e[33] = H, e[34] = W, e[35] = _, e[36] = K) : K = e[36];
    const G = K;
    if (h === void 0 || h === !1) return G;
    let Y;
    e[37] !== h ? (Y = typeof h == "function" ? h() : h, e[37] = h, e[38] = Y) : Y = e[38];
    const Q = f === "wide" ? 360 : void 0;
    let X;
    return e[39] !== G || e[40] !== Q || e[41] !== Y || e[42] !== p ? (X = n3(Cs, {
      content: Y,
      maxWidth: Q,
      openDelay: p,
      placement: "right-start",
      sameAxisOnly: !0,
      children: G
    }), e[39] = G, e[40] = Q, e[41] = Y, e[42] = p, e[43] = X) : X = e[43], X;
  }
  let T;
  e[44] !== s ? (T = [Nce.itemEdge, s], e[44] = s, e[45] = T) : T = e[45];
  const I = i != null && Nce.itemWithDescription,
    A = S && Nce.itemIndented,
    P = y && Nce.itemDisabled;
  let M;
  e[46] !== l || e[47] !== I || e[48] !== A || e[49] !== P ? (M = [Nce.item, I, A, P, l], e[46] = l, e[47] = I, e[48] = A, e[49] = P, e[50] = M) : M = e[50];
  let N;
  e[51] !== g ? (N = [Nce.itemEdge, g], e[51] = g, e[52] = N) : N = e[52];
  let O;
  return e[53] !== n || e[54] !== i || e[55] !== y || e[56] !== S || e[57] !== r || e[58] !== a || e[59] !== T || e[60] !== M || e[61] !== N || e[62] !== h || e[63] !== p || e[64] !== f ? (O = n3(Cl.Item, {
    ...a,
    closeOnSelect: n,
    disabled: y,
    indent: S,
    label: r,
    leadingStyle: T,
    rootStyle: M,
    description: i,
    tooltip: h,
    tooltipOpenDelay: p,
    tooltipSurface: f,
    trailingStyle: N,
    children: a.children
  }), e[53] = n, e[54] = i, e[55] = y, e[56] = S, e[57] = r, e[58] = a, e[59] = T, e[60] = M, e[61] = N, e[62] = h, e[63] = p, e[64] = f, e[65] = O) : O = e[65], O;
}
function Q_c(t) {
  const e = o3e(12);
  let n, i, r, s;
  e[0] !== t ? ({
    inputGroupRootStyle: i,
    placeholder: r,
    "aria-label": n,
    ...s
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s) : (n = e[1], i = e[2], r = e[3], s = e[4]);
  const o = n ?? (typeof r == "string" ? r : void 0);
  let a;
  e[5] !== i ? (a = [Nce.searchInputGroup, i], e[5] = i, e[6] = a) : a = e[6];
  let l;
  return e[7] !== r || e[8] !== s || e[9] !== o || e[10] !== a ? (l = n3(Cl.SearchInput, {
    ...s,
    "aria-label": o,
    inputGroupRootStyle: a,
    placeholder: r
  }), e[7] = r, e[8] = s, e[9] = o, e[10] = a, e[11] = l) : l = e[11], l;
}
function Z_c(t) {
  const e = o3e(28);
  let n, i, r, s, o;
  e[0] !== t ? ({
    leadingStyle: n,
    trailingStyle: s,
    noDivider: r,
    value: o,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5]);
  const a = r === void 0 ? !1 : r;
  if (o1e() === "search") {
    if (o === void 0) throw new Error("ProjectSelectorMenuSwitchItem requires value on the SearchMenu path");
    const h = i.checked === !0;
    let p;
    e[6] !== i ? (p = b => {
      i.onChange?.(b);
    }, e[6] = i, e[7] = p) : p = e[7];
    let f;
    e[8] !== i.children || e[9] !== i.leading || e[10] !== h || e[11] !== p || e[12] !== o ? (f = n3(Ua.ToggleItem, {
      checked: h,
      leading: i.leading,
      onCheckedChange: p,
      value: o,
      children: i.children
    }), e[8] = i.children, e[9] = i.leading, e[10] = h, e[11] = p, e[12] = o, e[13] = f) : f = e[13];
    let g;
    e[14] !== a ? (g = a ? null : n3(Ua.SectionDivider, {}), e[14] = a, e[15] = g) : g = e[15];
    let _;
    return e[16] !== f || e[17] !== g || e[18] !== o ? (_ = vUi("div", {
      "data-parent-search-value": o,
      children: [f, g]
    }), e[16] = f, e[17] = g, e[18] = o, e[19] = _) : _ = e[19], _;
  }
  let c;
  e[20] !== n ? (c = [Nce.itemEdge, n], e[20] = n, e[21] = c) : c = e[21];
  let u;
  e[22] !== s ? (u = [Nce.itemEdge, s], e[22] = s, e[23] = u) : u = e[23];
  let d;
  return e[24] !== i || e[25] !== c || e[26] !== u ? (d = n3(Cl.SwitchItem, {
    ...i,
    leadingStyle: c,
    trailingStyle: u
  }), e[24] = i, e[25] = c, e[26] = u, e[27] = d) : d = e[27], d;
}
function I4n(t) {
  const e = o3e(12);
  let n, i, r;
  e[0] !== t ? ({
    leadingStyle: n,
    trailingStyle: r,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  let s;
  e[4] !== n ? (s = [Nce.itemEdge, n], e[4] = n, e[5] = s) : s = e[5];
  let o;
  e[6] !== r ? (o = [Nce.itemEdge, r], e[6] = r, e[7] = o) : o = e[7];
  let a;
  return e[8] !== i || e[9] !== s || e[10] !== o ? (a = n3(Cl.SubMenuTrigger, {
    ...i,
    leadingStyle: s,
    trailingStyle: o
  }), e[8] = i, e[9] = s, e[10] = o, e[11] = a) : a = e[11], a;
}
function x4n(t) {
  const e = o3e(14);
  let n, i, r, s;
  e[0] !== t ? ({
    contentStyle: n,
    listStyle: i,
    searchFirst: s,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s) : (n = e[1], i = e[2], r = e[3], s = e[4]);
  const a = (s === void 0 ? !1 : s) && Nce.searchFirstContent;
  let l;
  e[5] !== n || e[6] !== a ? (l = [a, n], e[5] = n, e[6] = a, e[7] = l) : l = e[7];
  let c;
  e[8] !== i ? (c = [Nce.submenuList, i], e[8] = i, e[9] = c) : c = e[9];
  let u;
  return e[10] !== r || e[11] !== l || e[12] !== c ? (u = n3(Cl.SubMenuContent, {
    ...r,
    contentStyle: l,
    listStyle: c
  }), e[10] = r, e[11] = l, e[12] = c, e[13] = u) : u = e[13], u;
}
function GNC(t) {
  const e = o3e(11),
    {
      children: n,
      hideDivider: i,
      title: r,
      trailing: s
    } = t;
  let o;
  e[0] !== i ? (o = i ? null : n3(Ua.SectionDivider, {}), e[0] = i, e[1] = o) : o = e[1];
  let a;
  e[2] !== r || e[3] !== s ? (a = r != null && r !== !1 ? n3(Ua.SectionTitle, {
    trailing: s,
    children: r
  }) : null, e[2] = r, e[3] = s, e[4] = a) : a = e[4];
  let l;
  e[5] !== n || e[6] !== a ? (l = vUi("div", {
    "data-search-menu-section": "",
    className: "glass-78zum5 glass-dt5ytf glass-x00bh8",
    children: [a, n]
  }), e[5] = n, e[6] = a, e[7] = l) : l = e[7];
  let c;
  return e[8] !== o || e[9] !== l ? (c = vUi(gu_, {
    children: [o, l]
  }), e[8] = o, e[9] = l, e[10] = c) : c = e[10], c;
}
function WF(t) {
  const e = o3e(13);
  let n, i;
  if (e[0] !== t ? ({
    titleStyle: i,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]), o1e() === "search") {
    const a = n.noDivider === !0 || n.dividerVisibility === "hidden";
    let l;
    return e[3] !== n.children || e[4] !== n.title || e[5] !== n.titleTrailing || e[6] !== a ? (l = n3(GNC, {
      hideDivider: a,
      title: n.title,
      trailing: n.titleTrailing,
      children: n.children
    }), e[3] = n.children, e[4] = n.title, e[5] = n.titleTrailing, e[6] = a, e[7] = l) : l = e[7], l;
  }
  let s;
  e[8] !== i ? (s = [Nce.sectionTitle, i], e[8] = i, e[9] = s) : s = e[9];
  let o;
  return e[10] !== n || e[11] !== s ? (o = n3(Cl.Section, {
    ...n,
    titleStyle: s
  }), e[10] = n, e[11] = s, e[12] = o) : o = e[12], o;
}
function a3e(t) {
  const e = o3e(13);
  let n, i, r;
  e[0] !== t ? ({
    indent: r,
    rootStyle: i,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  const s = r === void 0 ? !1 : r;
  if (o1e() === "search") {
    let u;
    return e[4] !== n.children ? (u = n3(Ua.Status, {
      children: n.children
    }), e[4] = n.children, e[5] = u) : u = e[5], u;
  }
  const a = s && Nce.indentedEmpty;
  let l;
  e[6] !== i || e[7] !== a ? (l = [a, i], e[6] = i, e[7] = a, e[8] = l) : l = e[8];
  let c;
  return e[9] !== s || e[10] !== n || e[11] !== l ? (c = n3(Cl.EmptyState, {
    ...n,
    indent: s,
    rootStyle: l
  }), e[9] = s, e[10] = n, e[11] = l, e[12] = c) : c = e[12], c;
}
function Su_(t) {
  const e = o3e(8),
    {
      children: n,
      emptyLabel: i,
      hasRows: r,
      hideLeadingDivider: s,
      ignoreSearch: o,
      inMultiSelect: a
    } = t,
    l = s === void 0 ? !1 : s,
    c = o === void 0 ? !1 : o;
  if (!a) return null;
  const u = l ? "hidden" : "default";
  let d;
  e[0] !== n || e[1] !== i || e[2] !== r || e[3] !== c ? (d = r ? n : n3(bC, {
    disabled: !0,
    ignoreSearch: c,
    value: $2.selectedEmpty,
    children: i
  }), e[0] = n, e[1] = i, e[2] = r, e[3] = c, e[4] = d) : d = e[4];
  let h;
  return e[5] !== u || e[6] !== d ? (h = n3(WF, {
    dividerVisibility: u,
    title: "Selected",
    children: d
  }), e[5] = u, e[6] = d, e[7] = h) : h = e[7], h;
}
var Nce,
  J_c,
  Jme = L({
    "project-selector-menu-elements.react.js"() {
      "use strict";

      E(), Rt(), i1(), b7e(), s3e(), Nce = {
        item: {
          kmuXW: "glass-2lah0s",
          $$css: !0
        },
        itemWithDescription: {
          kLKAdn: "glass-swmjcq",
          kGO01o: "glass-15latlp",
          $$css: !0
        },
        itemDisabled: {
          kSiTet: "glass-byyjgo",
          $$css: !0
        },
        itemEdge: {
          kMwMTN: "glass-4b2ntj",
          $$css: !0
        },
        itemIndented: {
          kZCmMZ: "glass-brs8hv",
          $$css: !0
        },
        searchInputGroup: {
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-1t1x2f9",
          $$css: !0
        },
        searchFirstContent: {
          kLKAdn: "glass-exx8yu",
          $$css: !0
        },
        submenuList: {
          kAzted: "glass-1us19tq",
          kmuXW: "glass-2lah0s",
          $$css: !0
        },
        sectionTitle: {
          kmuXW: "glass-2lah0s",
          $$css: !0
        },
        indentedEmpty: {
          kZCmMZ: "glass-1pe8ndt",
          $$css: !0
        }
      }, J_c = BNC(!1);
    }
  });
import { c as qNC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsxs as zNC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function VNC(t) {
  const e = qNC(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = zNC("span", {
    className: "glass-1lliihq glass-b3r6kr glass-lyipyv glass-uxw1ft glass-dpxx8g glass-zyj77d",
    children: ["\u2066", n, "\u2069"]
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
var KNC = L({
  "truncated-path.react.js"() {
    "use strict";

    E();
  }
});
import { c as ku_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as wu_, jsxs as YNC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Cu_(t) {
  if (t === null) return;
  const e = n => {
    if (!n.shiftKey || n.altKey || n.ctrlKey || n.metaKey) return;
    const r = n.key === "Delete" || n.key === "Backspace" && t.value === "" ? "remove" : n.key === "Enter" ? "edit" : void 0,
      s = t.getAttribute("aria-activedescendant");
    if (r === void 0 || s === null) return;
    const o = t.ownerDocument.getElementById(s)?.querySelector(`[data-project-selector-row-action="${r}"]`);
    o != null && (n.preventDefault(), n.stopPropagation(), o.click());
  };
  return t.addEventListener("keydown", e), () => {
    t.removeEventListener("keydown", e);
  };
}
function c4s(t) {
  const e = ku_(6),
    {
      ariaLabel: n,
      icon: i,
      onRemove: r
    } = t,
    s = i === void 0 ? "close" : i;
  let o;
  e[0] !== r ? (o = l => {
    l.preventDefault(), l.stopPropagation(), r();
  }, e[0] = r, e[1] = o) : o = e[1];
  let a;
  return e[2] !== n || e[3] !== s || e[4] !== o ? (a = wu_(co, {
    "aria-label": n,
    "data-project-selector-row-action": "remove",
    tone: "tertiary",
    icon: s,
    onClick: o,
    onMouseDown: XNC,
    size: "sm",
    rootStyle: Eu_.rowAction,
    variant: "text"
  }), e[2] = n, e[3] = s, e[4] = o, e[5] = a) : a = e[5], a;
}
function XNC(t) {
  t.preventDefault(), t.stopPropagation();
}
function Tu_(t) {
  const e = ku_(5),
    {
      removeButton: n,
      showSelectedCheck: i
    } = t,
    r = i === void 0 ? !1 : i;
  if (n === void 0 && !r) return;
  let s;
  e[0] !== r ? (s = r ? wu_($t, {
    name: "check"
  }) : null, e[0] = r, e[1] = s) : s = e[1];
  let o;
  return e[2] !== n || e[3] !== s ? (o = YNC("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx",
    "data-testid": Iu_,
    children: [n, s]
  }), e[2] = n, e[3] = s, e[4] = o) : o = e[4], o;
}
var Eu_,
  Iu_,
  u4s = L({
    "project-selector-row-trailing.react.js"() {
      "use strict";

      E(), Rt(), Eu_ = {
        rowAction: {
          kzqmXN: "glass-1pwdyn5",
          kZKoxP: "glass-1vatr1o",
          k33iCy: "glass-lshs6z glass-9aocif",
          kSiTet: "glass-g01cxk glass-5lqhvd glass-1szrgyu",
          kfzvcC: "glass-47corl glass-1zpn3j",
          $$css: !0
        }
      }, Iu_ = "project-selector-row-trailing";
    }
  });
function _Ui(t) {
  const e = t.lastIndexOf("/");
  return e >= 0 ? t.slice(e + 1) : t;
}
function xu_({
  projects: t,
  cloudProjects: e,
  logicalEnvironments: n
}) {
  const i = new Set(),
    r = a => {
      const l = FC(a);
      l.length > 0 && i.add(l);
    };
  for (const a of t) {
    const l = dut(a);
    l.type === "repo" && l.repoUrls.forEach(r);
  }
  for (const a of e) yU(a).forEach(r);
  for (const a of n) iee(a).forEach(r);
  const s = new Map();
  for (const a of i) {
    const l = _Ui(a);
    let c = s.get(l);
    c === void 0 && (c = new Set(), s.set(l, c)), c.add(a);
  }
  const o = new Map();
  for (const [a, l] of s) {
    if (l.size !== 1) continue;
    const [c] = l;
    c !== void 0 && c !== a && o.set(c, a);
  }
  return o;
}
function Au_(t, e) {
  if (t === void 0 || e.length === 0) return t;
  const n = new Map();
  for (const s of e) for (const o of yU(s)) {
    const a = FC(o);
    if (a.length === 0) continue;
    const l = _Ui(a);
    let c = n.get(l);
    c === void 0 && (c = new Set(), n.set(l, c)), c.add(a);
  }
  const i = new Set(t.values());
  let r;
  for (const [s, o] of n) {
    const [a] = o;
    o.size !== 1 || a === void 0 || a === s || t.has(a) || i.has(s) || (r ??= new Map(t), r.set(a, s));
  }
  return r ?? t;
}
function bUi(t, e) {
  return t?.get(e) ?? e;
}
var Gtn = L({
  "short-repo-names.js"() {
    "use strict";

    E(), i1(), $X(), SL();
  }
});
import { createContext as QNC, useContext as ZNC } from "./react-runtime/react/esm-index-production.js";
function d4s() {
  return ZNC(A4n);
}
var A4n,
  R4n = L({
    "short-repo-names-context.react.js"() {
      "use strict";

      E(), A4n = QNC(void 0);
    }
  });
import { useEffect as JNC, useMemo as ebc, useRef as eLC, useState as P4n } from "./react-runtime/react/esm-index-production.js";
function tLC(t, e) {
  if (e.length === 0) return t;
  const n = new Map();
  for (const i of t) {
    const r = i.repoLabel.toLowerCase(),
      s = n.get(r);
    if (s === void 0) {
      n.set(r, {
        repoLabel: i.repoLabel,
        repoUrl: i.repoUrl,
        displayName: i.displayName,
        hasCanonicalRepoUrl: !0,
        pools: new Map(i.pools.map(o => [o.name, o]))
      });
      continue;
    }
    for (const o of i.pools) {
      const a = s.pools.get(o.name);
      s.pools.set(o.name, a === void 0 ? o : dBi({
        name: o.name,
        activeWorkers: a.activeWorkers + o.activeWorkers,
        totalWorkers: a.totalWorkers + o.totalWorkers,
        lastSeenAtMs: tbc(a.lastSeenAtMs, o.lastSeenAtMs)
      }));
    }
  }
  for (const i of e) {
    const r = i.repoOwner?.trim() ?? "",
      s = i.repoName?.trim() ?? "",
      o = i.poolName.trim();
    if (r.length === 0 || s.length === 0 || o.length === 0) continue;
    const a = `${r}/${s}`,
      l = i.repoUrl?.trim(),
      c = l !== void 0 && l.length > 0;
    let u = n.get(a.toLowerCase());
    u ? c && !u.hasCanonicalRepoUrl && (u.repoUrl = l, u.hasCanonicalRepoUrl = !0) : (u = {
      repoLabel: a,
      repoUrl: aLo({
        repoOwner: r,
        repoName: s,
        repoUrl: l
      }),
      displayName: a,
      hasCanonicalRepoUrl: c,
      pools: new Map()
    }, n.set(a.toLowerCase(), u));
    const d = u.pools.get(o);
    if (d !== void 0) {
      const h = tbc(d.lastSeenAtMs, i.lastSeenAtMs);
      h !== d.lastSeenAtMs && u.pools.set(o, dBi({
        name: d.name,
        activeWorkers: d.activeWorkers,
        totalWorkers: d.totalWorkers,
        lastSeenAtMs: h
      }));
      continue;
    }
    u.pools.set(o, dBi({
      name: o,
      activeWorkers: Math.max(0, i.inUseWorkerCount),
      totalWorkers: Math.max(0, i.connectedWorkerCount),
      lastSeenAtMs: i.lastSeenAtMs
    }));
  }
  return [...n.values()].map(i => ({
    repoLabel: i.repoLabel,
    repoUrl: i.repoUrl,
    displayName: i.displayName,
    pools: [...i.pools.values()].sort((r, s) => P3s(r.name, s.name))
  })).sort((i, r) => i.displayName.localeCompare(r.displayName));
}
function nLC(t) {
  const e = new Map();
  for (const n of t) {
    const i = n.poolName.trim();
    if (i.length === 0 || i === c5n || !ln1(n)) continue;
    const r = e.get(i) ?? {
      activeWorkers: 0,
      totalWorkers: 0
    };
    r.activeWorkers += Math.max(0, n.inUseWorkerCount), r.totalWorkers += Math.max(0, n.connectedWorkerCount), r.lastSeenAtMs = tbc(r.lastSeenAtMs, n.lastSeenAtMs), e.set(i, r);
  }
  return [...e.entries()].map(([n, i]) => dBi({
    name: n,
    ...i
  })).sort((n, i) => P3s(n.name, i.name));
}
function tbc(t, e) {
  return t === void 0 ? e : e === void 0 ? t : Math.max(t, e);
}
function iLC(t, e) {
  const n = t ?? [],
    i = e.trim().toLowerCase();
  return i.length === 0 ? n : n.filter(r => r.name.toLowerCase().includes(i));
}
function rLC(t, e) {
  const n = e.trim().toLowerCase();
  if (n.length === 0) return t;
  const i = s => s.toLowerCase().includes(n),
    r = [];
  for (const s of t) {
    if (i(s.displayName) || i(s.repoLabel)) {
      r.push(s);
      continue;
    }
    const o = s.pools.filter(a => i(a.name));
    o.length > 0 && r.push({
      ...s,
      pools: o
    });
  }
  return r;
}
function sLC(t) {
  return typeof t != "object" || t === null ? !1 : "repoLabel" in t && typeof t.repoLabel == "string" && "repoUrl" in t && typeof t.repoUrl == "string" && "displayName" in t && typeof t.displayName == "string" && "lastUsedAtMs" in t && typeof t.lastUsedAtMs == "number";
}
function oLC(t) {
  if (!t) return [];
  try {
    const e = t.get(nbc, qo.APPLICATION);
    if (e === void 0) return [];
    const n = JSON.parse(e);
    return Array.isArray(n) ? n.filter(sLC) : [];
  } catch {
    return [];
  }
}
function aLC(t, e) {
  if (t) try {
    t.store(nbc, JSON.stringify(e), qo.APPLICATION, qg.USER);
  } catch {}
}
function Ru_(t, e) {
  const n = {
      repoLabel: e.repoLabel,
      repoUrl: e.repoUrl,
      displayName: e.displayName,
      lastUsedAtMs: Date.now()
    },
    i = oLC(t),
    r = e.repoLabel.toLowerCase(),
    s = i.filter(a => a.repoLabel.toLowerCase() !== r),
    o = [n, ...s].slice(0, Mu_);
  return aLC(t, o), o;
}
function Pu_(t) {
  const {
      instanceMenuOpen: e,
      selfHostedAvailable: n
    } = t,
    i = Qe(Ql),
    [r, s] = P4n([]),
    [o, a] = P4n([]),
    [l, c] = P4n(!1),
    [u, d] = P4n(!1),
    [h, p] = P4n(!1),
    [f, g] = P4n(!1),
    _ = eLC(void 0);
  JNC(() => {
    if (!e || !n) return;
    const I = _.current;
    if (I !== void 0 && performance.now() - I < M3s) {
      g(!0);
      return;
    }
    const A = new AbortController();
    return p(!0), g(!0), (async () => {
      try {
        const P = await i.backgroundComposerClient(),
          [M, N] = await Promise.allSettled([U4v(P, {
            signal: A.signal,
            timeoutMs: D3s
          }), P.listPrivateWorkerPools({
            listScope: wIn.TEAM_POOL
          }, {
            headers: {
              "x-private-worker-repo-discovery": "true"
            },
            signal: A.signal,
            timeoutMs: D3s
          })]);
        if (!A.signal.aborted) {
          M.status === "fulfilled" && s(M.value), N.status === "fulfilled" && a(N.value.pools.map(U => ({
            poolName: U.poolName,
            repoOwner: U.repoOwner || void 0,
            repoName: U.repoName || void 0,
            repoUrl: U.repoUrl || void 0,
            connectedWorkerCount: U.connectedWorkerCount,
            inUseWorkerCount: U.inUseWorkerCount,
            lastSeenAtMs: U.lastSeenAtMs > 0 ? U.lastSeenAtMs : void 0
          }))), (M.status === "fulfilled" || N.status === "fulfilled") && c(!0);
          const O = M.status === "fulfilled" && N.status === "fulfilled";
          d(!O), O && (_.current = performance.now());
        }
      } catch {
        d(!0);
      } finally {
        A.signal.aborted || p(!1);
      }
    })(), () => {
      A.abort(), p(!1), g(!1);
    };
  }, [i, e, n]);
  const b = !f && e && n,
    y = ebc(() => n ? tLC(B4v(r), o) : Du_, [r, o, n]),
    S = ebc(() => n ? nLC(o) : Nu_, [o, n]),
    k = y.length > 0 || S.length > 0,
    w = (h || b) && (!l || !k),
    T = f && !h && !k && u;
  return ebc(() => ({
    repos: y,
    repoLessPools: S,
    isLoading: w,
    loadError: T
  }), [y, S, w, T]);
}
var nbc,
  Mu_,
  Du_,
  Nu_,
  yUi = L({
    "use-private-worker-pools.react.js"() {
      "use strict";

      E(), _a(), Hu(), jc(), Yn(), fu(), N3s(), N3s(), nbc = "glass.privateWorker.recentPoolRepos", Mu_ = 3, Du_ = [], Nu_ = [];
    }
  });
import { c as SUi } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Ow, jsxs as Zdt, Fragment as ibc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Lu_(t) {
  const e = SUi(6),
    {
      displayPath: n,
      variant: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    0: {
      className: "glass-1lliihq glass-193iq5w glass-uxw1ft"
    },
    1: {
      className: "glass-1lliihq glass-193iq5w glass-b3r6kr glass-lyipyv glass-uxw1ft glass-zyj77d glass-dpxx8g"
    }
  }, e[0] = r) : r = e[0];
  const s = r[(i === "instance") << 0];
  let o;
  e[1] !== n ? (o = Ow("bdi", {
    dir: "ltr",
    children: n
  }), e[1] = n, e[2] = o) : o = e[2];
  let a;
  return e[3] !== s || e[4] !== o ? (a = Ow("span", {
    ...s,
    children: o
  }), e[3] = s, e[4] = o, e[5] = a) : a = e[5], a;
}
function h4s(t) {
  const e = SUi(47),
    {
      onSelectTarget: n,
      project: i,
      indent: r,
      icon: s,
      isSelected: o,
      highlightQuery: a,
      ignoreSearch: l,
      usePrivateWorker: c,
      instanceView: u,
      alreadyAdded: d,
      disabled: h,
      tooltip: p,
      closeOnSelect: f,
      leftAccessory: g,
      checkboxChecked: _,
      onSelectOverride: b,
      onRemoveRecent: y,
      showCheckmark: S,
      wideLeftSection: k,
      trailingTitleIcon: w,
      showRepoTitleWithEnvironmentMeta: T,
      repoTitleOnly: I,
      searchValue: A
    } = t,
    P = r === void 0 ? !1 : r,
    M = s === void 0 ? "cloud" : s,
    N = o === void 0 ? !1 : o,
    O = l === void 0 ? !1 : l,
    U = c === void 0 ? !1 : c,
    j = u === void 0 ? !1 : u,
    $ = d === void 0 ? !1 : d,
    H = h === void 0 ? !1 : h,
    W = S === void 0 ? !0 : S,
    z = k === void 0 ? !1 : k,
    K = T === void 0 ? !1 : T,
    G = I === void 0 ? !1 : I,
    Y = o1e(),
    Q = Z3C();
  let X;
  e[0] !== H || e[1] !== b || e[2] !== n || e[3] !== i || e[4] !== G || e[5] !== U ? (X = () => {
    if (!H) {
      if (b) {
        b();
        return;
      }
      n(G && !U ? t4s({
        type: "repository",
        template: i
      }) : r$0({
        template: i,
        usePrivateWorker: U
      }));
    }
  }, e[0] = H, e[1] = b, e[2] = n, e[3] = i, e[4] = G, e[5] = U, e[6] = X) : X = e[6];
  const ee = X,
    te = d4s(),
    ie = yU(i),
    re = j ? U ? "Pool" : "Cloud" : VHg(i),
    se = G && !j && mxv(i) !== void 0 ? iVe(yU(i)) : void 0,
    oe = j ? re : bUi(te, Gec(i, se ?? re, Q)),
    le = j && U ? "Self-hosted" : void 0,
    ce = K && !G && !j ? mxv(i) : void 0,
    ae = ce !== void 0 ? bUi(te, iVe(ie)) : void 0,
    de = ae !== void 0 && ce !== void 0 ? `${ce} ${ae}` : le ? `${oe} ${le}` : oe,
    ue = W && N,
    pe = y !== void 0 && !N ? Ow(c4s, {
      ariaLabel: `Remove ${oe} from recents`,
      onRemove: y
    }) : void 0;
  let me;
  e[7] !== pe || e[8] !== ue ? (me = pe !== void 0 || ue ? Ow(Tu_, {
    removeButton: pe,
    showSelectedCheck: ue
  }) : void 0, e[7] = pe, e[8] = ue, e[9] = me) : me = e[9];
  const fe = me;
  let be;
  e[10] !== M ? (be = Ow($t, {
    name: M
  }), e[10] = M, e[11] = be) : be = e[11];
  const ge = be,
    _e = Y === "search" && _ !== void 0,
    Ee = vu_();
  let ye;
  e[12] !== ge || e[13] !== g || e[14] !== _e || e[15] !== z ? (ye = _e || g === void 0 ? ge : z ? Zdt("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-ehausa",
    children: [g, ge]
  }) : Zdt(ibc, {
    children: [g, ge]
  }), e[12] = ge, e[13] = g, e[14] = _e, e[15] = z, e[16] = ye) : ye = e[16];
  const Te = ye;
  let Ce;
  e[17] !== _ || e[18] !== Ee || e[19] !== fe || e[20] !== _e ? (Ce = _e ? _u_({
    checked: _,
    rootBoundTicks: Ee,
    trailing: fe
  }) : fe, e[17] = _, e[18] = Ee, e[19] = fe, e[20] = _e, e[21] = Ce) : Ce = e[21];
  const De = Ce,
    Re = ce !== void 0 && ae !== void 0,
    Me = bC,
    Fe = Re ? WAt(ae, a, `${ae}-subtitle`) : void 0;
  let we;
  e[22] !== i || e[23] !== A ? (we = A ?? E4n(i), e[22] = i, e[23] = A, e[24] = we) : we = e[24];
  const $e = !_e && z && M4n.wideLeading,
    Le = P && g !== void 0 && !z && M4n.indentedLeading;
  let qe;
  e[25] !== $e || e[26] !== Le ? (qe = [$e, Le], e[25] = $e, e[26] = Le, e[27] = qe) : qe = e[27];
  let Ue;
  e[28] === Symbol.for("react.memo_cache_sentinel") ? (Ue = {
    "glass--default-marker": "glass--default-marker",
    $$css: !0
  }, e[28] = Ue) : Ue = e[28];
  const Pe = p ?? (j ? void 0 : ce !== void 0 ? yu_({
      environmentName: ce,
      fullRepoLabel: iVe(ie),
      repoUrls: ie
    }) : bu_(ie)),
    Oe = Re ? Ow(X_c, {
      title: WAt(ce, a, `${ce}-title`),
      trailingIcon: w
    }) : Ow(Cl.TextItem, {
      inline: !0,
      subtitle: le,
      title: w !== void 0 ? Ow(X_c, {
        title: WAt(oe, a, `${oe}-title`),
        trailingIcon: w
      }) : WAt(oe, a, `${oe}-title`)
    });
  let Je;
  return e[29] !== Me || e[30] !== $ || e[31] !== de || e[32] !== f || e[33] !== H || e[34] !== ee || e[35] !== O || e[36] !== P || e[37] !== Te || e[38] !== De || e[39] !== Fe || e[40] !== we || e[41] !== qe || e[42] !== Ue || e[43] !== Pe || e[44] !== Oe || e[45] !== z ? (Je = Ow(Me, {
    alreadyAdded: $,
    closeOnSelect: f,
    description: Fe,
    disabled: H,
    ignoreSearch: O,
    indent: P,
    label: de,
    leading: Te,
    value: we,
    leadingStyle: qe,
    onSelect: ee,
    rootStyle: Ue,
    trailing: De,
    tooltip: Pe,
    wideLeftSection: z,
    children: Oe
  }), e[29] = Me, e[30] = $, e[31] = de, e[32] = f, e[33] = H, e[34] = ee, e[35] = O, e[36] = P, e[37] = Te, e[38] = De, e[39] = Fe, e[40] = we, e[41] = qe, e[42] = Ue, e[43] = Pe, e[44] = Oe, e[45] = z, e[46] = Je) : Je = e[46], Je;
}
function lLC(t) {
  const e = Math.max(0, t.activeWorkers),
    n = Math.max(0, t.totalWorkers - e);
  return `${e} ${e === 1 ? "machine" : "machines"} active, ${n} idle`;
}
function p4s(t) {
  const e = SUi(32),
    {
      repo: n,
      pool: i,
      isSelected: r,
      cloudProjects: s,
      onSelectTarget: o,
      icon: a,
      isRepoLess: l,
      pinRepoUrl: c
    } = t,
    u = r === void 0 ? !1 : r,
    d = l === void 0 ? !1 : l;
  let h;
  e[0] !== s || e[1] !== d || e[2] !== o || e[3] !== c || e[4] !== i.name || e[5] !== n ? (h = () => {
    if (d) {
      o(GBl({
        poolName: i.name,
        repoUrl: c,
        cloudProjects: s
      }));
      return;
    }
    n !== void 0 && o(SOi({
      repoUrl: n.repoUrl,
      poolName: i.name,
      cloudProjects: s
    }));
  }, e[0] = s, e[1] = d, e[2] = o, e[3] = c, e[4] = i.name, e[5] = n, e[6] = h) : h = e[6];
  const p = h;
  let f;
  e[7] !== i.name ? (f = i.name, e[7] = i.name, e[8] = f) : f = e[8];
  const g = f;
  let _;
  e[9] !== g ? (_ = Ow(Cl.TextItem, {
    inline: !0,
    title: g
  }), e[9] = g, e[10] = _) : _ = e[10];
  const b = _;
  let y;
  e[11] !== a ? (y = a ? Ow($t, {
    name: a
  }) : void 0, e[11] = a, e[12] = y) : y = e[12];
  let S;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (S = {
    "glass--default-marker": "glass--default-marker",
    $$css: !0
  }, e[13] = S) : S = e[13];
  let k;
  e[14] !== u ? (k = u ? Ow($t, {
    name: "check"
  }) : void 0, e[14] = u, e[15] = k) : k = e[15];
  const w = `pool:${i.name}`;
  let T;
  e[16] !== d || e[17] !== n ? (T = d ? "Any Repo" : n !== void 0 ? FC(n.repoUrl) : void 0, e[16] = d, e[17] = n, e[18] = T) : T = e[18];
  let I;
  e[19] !== i ? (I = lLC(i), e[19] = i, e[20] = I) : I = e[20];
  let A;
  e[21] !== T || e[22] !== I ? (A = Ow(to, {
    subtitle: T,
    title: I
  }), e[21] = T, e[22] = I, e[23] = A) : A = e[23];
  let P;
  return e[24] !== g || e[25] !== p || e[26] !== A || e[27] !== y || e[28] !== k || e[29] !== w || e[30] !== b ? (P = Ow(bC, {
    ignoreSearch: !0,
    label: g,
    leading: y,
    onSelect: p,
    rootStyle: S,
    trailing: k,
    value: w,
    tooltip: A,
    children: b
  }), e[24] = g, e[25] = p, e[26] = A, e[27] = y, e[28] = k, e[29] = w, e[30] = b, e[31] = P) : P = e[31], P;
}
function cLC(t) {
  const e = SUi(44),
    {
      onRemoveRecentPrivateWorker: n,
      onSelectTarget: i,
      cloudProjects: r,
      worker: s,
      selectedTarget: o
    } = t;
  let a;
  e[0] !== s ? (a = mBe(s), e[0] = s, e[1] = a) : a = e[1];
  const l = a;
  let c;
  e[2] !== r || e[3] !== i || e[4] !== s ? (c = () => {
    const G = o$0(s, r);
    G !== void 0 && i(G);
  }, e[2] = r, e[3] = i, e[4] = s, e[5] = c) : c = e[5];
  const u = c;
  let d;
  e[6] !== s ? (d = jCs(s), e[6] = s, e[7] = d) : d = e[7];
  const h = d,
    p = o !== void 0 && !ru(o) && o.usePrivateWorker === !0 ? o.privateWorker : void 0;
  let f;
  e[8] !== o ? (f = o !== void 0 && m5(o), e[8] = o, e[9] = f) : f = e[9];
  const g = f;
  let _;
  e[10] !== p || e[11] !== g || e[12] !== l ? (_ = p !== void 0 && p.workerId === l.workerId && p.workspaceRootPath === l.workspaceRootPath && (g || OAt(p.repoLabel) === OAt(l.repoLabel)), e[10] = p, e[11] = g, e[12] = l, e[13] = _) : _ = e[13];
  const b = _,
    y = h.workerLabel;
  let S;
  e[14] !== n || e[15] !== s ? (S = () => {
    n?.(s);
  }, e[14] = n, e[15] = s, e[16] = S) : S = e[16];
  const k = S;
  let w;
  e[17] !== k || e[18] !== b || e[19] !== h.fullLabel || e[20] !== n || e[21] !== s.isConnected ? (w = b ? Ow($t, {
    name: "check"
  }) : !s.isConnected && n !== void 0 ? Ow("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx",
    children: Ow(c4s, {
      ariaLabel: `Remove ${h.fullLabel}`,
      icon: "trash",
      onRemove: k
    })
  }) : void 0, e[17] = k, e[18] = b, e[19] = h.fullLabel, e[20] = n, e[21] = s.isConnected, e[22] = w) : w = e[22];
  const T = w;
  let I;
  e[23] !== s.isConnected ? (I = s.isConnected ? Ow($t, {
    name: "device-desktop"
  }) : Zdt("span", {
    "aria-hidden": "true",
    className: "glass-1n2onr6 glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-4b2ntj",
    children: [Ow($t, {
      name: "plug"
    }), Ow("span", {
      className: "glass-10l6tqk glass-ek66a6 glass-uquc1b glass-1i4c3av glass-twfq29 glass-1rr8tx7"
    })]
  }), e[23] = s.isConnected, e[24] = I) : I = e[24];
  const A = I,
    P = s.isConnected ? null : M4n.disconnectedWorkerText;
  let M;
  e[25] !== P ? (M = Ma(P), e[25] = P, e[26] = M) : M = e[26];
  const N = h.workerLabel ? h.directoryLabel : h.fullLabel;
  let O;
  e[27] !== N || e[28] !== M ? (O = Ow("span", {
    ...M,
    children: N
  }), e[27] = N, e[28] = M, e[29] = O) : O = e[29];
  const U = O;
  let j;
  e[30] !== P || e[31] !== y ? (j = y ? Ow("span", {
    ...Ma(P),
    children: y
  }) : void 0, e[30] = P, e[31] = y, e[32] = j) : j = e[32];
  const $ = j;
  let H;
  e[33] === Symbol.for("react.memo_cache_sentinel") ? (H = {
    "glass--default-marker": "glass--default-marker",
    $$css: !0
  }, e[33] = H) : H = e[33];
  const W = `private-worker:${h.fullLabel}`;
  let z;
  e[34] !== $ || e[35] !== U ? (z = Ow(Cl.TextItem, {
    inline: !0,
    subtitle: $,
    title: U
  }), e[34] = $, e[35] = U, e[36] = z) : z = e[36];
  let K;
  return e[37] !== u || e[38] !== A || e[39] !== h.fullLabel || e[40] !== W || e[41] !== z || e[42] !== T ? (K = Ow(bC, {
    closeOnSelect: !0,
    ignoreSearch: !0,
    label: h.fullLabel,
    leading: A,
    onSelect: u,
    rootStyle: H,
    trailing: T,
    value: W,
    children: z
  }), e[37] = u, e[38] = A, e[39] = h.fullLabel, e[40] = W, e[41] = z, e[42] = T, e[43] = K) : K = e[43], K;
}