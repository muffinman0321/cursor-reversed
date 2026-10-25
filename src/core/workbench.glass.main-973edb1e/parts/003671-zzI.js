function zzI(t, e, n) {
  const i = HzI(10),
    r = Qe(el),
    s = Qe(Yin),
    o = GzI(!1);
  let a;
  i[0] !== t ? (a = hHg(t), i[0] = t, i[1] = a) : a = i[1];
  const l = a,
    c = t.kind;
  let u, d;
  i[2] !== c || i[3] !== n || i[4] !== s || i[5] !== r || i[6] !== l || i[7] !== e ? (u = () => {
    const h = vj0({
      sawOriginUnavailable: o.current,
      pendingNewProject: e,
      originSetupRequired: l,
      availabilityKind: c
    });
    o.current = h.sawOriginUnavailable, h.shouldNotify && (s.trackOriginSetupReady(n), qzI(r));
  }, d = [c, n, s, r, l, e], i[2] = c, i[3] = n, i[4] = s, i[5] = r, i[6] = l, i[7] = e, i[8] = u, i[9] = d) : (u = i[8], d = i[9]), WzI(u, d);
}
E();
import { c as VzI } from "./react-runtime/react/esm-compiler-runtime-production.js";
var KzI = "glass-open-remote-ssh-config";
function YzI(t) {
  const e = VzI(4);
  let n;
  e[0] !== t ? (n = () => {
    t?.();
  }, e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  e: {
    if (!t) {
      r = void 0;
      break e;
    }
    let s;
    e[2] !== i ? (s = {
      id: KzI,
      name: "setup-ssh",
      description: "Edit your remote SSH configuration",
      tooltip: "Open the connection flow to add an SSH workspace",
      type: "action",
      sectionTitle: "Open",
      leadingIcon: "server",
      onAction: i
    }, e[2] = i, e[3] = s) : s = e[3], r = s;
  }
  return r;
}
oB_(), N7i(), UW_(), H$_(), E();
import { useRef as XzI } from "./react-runtime/react/esm-index-production.js";
function QzI(t) {
  const e = XzI(null);
  return t ?? e;
}
IL(), G$_(), kd(), i7e(), Yn(), pVl(), zf(), r6(), zPt(), zWi(), ax(), Cu(), xc(), dy(), Ice(), Sd(), qG(), UE(), Y2t(), w2t(), QBn(), DBe(), m7(), sdc(), I7i(), mm(), djs(), Jh_(), WWi(), Q7i(), E(), Gl(), i1(), Ug(), kd(), OUi();
import { c as Yjb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Xjb } from "./react-runtime/react/esm-index-production.js";
E(), Rt(), Lt(), Xx(), Bm(), Uk();
import { c as ZzI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as JzI } from "./react-runtime/react/esm-index-production.js";
E(), Rt(), bi(), Xx(), YTe();
import { c as eVI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Qjb, useRef as Zjb, useState as Jjb } from "./react-runtime/react/esm-index-production.js";
E(), $K_();
function tVI(t, e, n) {
  const i = new Map(t.map(d => [d.name, d])),
    r = e !== void 0 ? i.get(e) : void 0,
    s = t.find(d => d.isCurrent ?? !1),
    o = t.find(d => d.isDefault),
    a = r ?? s ?? o,
    l = [],
    c = new Set(a ? [a.name] : []),
    u = d => {
      !d || c.has(d.name) || (c.add(d.name), l.push(d));
    };
  u(s);
  for (const d of n ?? []) u(i.get(d));
  return {
    pinned: a,
    recent: l
  };
}
function nVI({
  branchOptions: t,
  onLoadMore: e,
  searchQuery: n,
  selectedBranchName: i
}) {
  const r = t ? jK_({
      branches: t.branches,
      providerQuery: t.query,
      searchQuery: n
    }) : [],
    s = f => ({
      kind: "branch",
      branch: f,
      isSelected: f.name === i,
      showCurrentMeta: (f.isCurrent ?? !1) && f.name !== i
    }),
    o = r.map(s),
    a = new Map();
  for (const f of o) a.set(f.branch.name, f);
  const l = f => {
      const g = a.get(f.name);
      if (!g) throw new Error(`Missing branch selector row for ${f.name}`);
      return g;
    },
    c = i === void 0 ? void 0 : a.get(i),
    u = t?.isLoading ?? !1,
    d = !t || u && r.length === 0;
  let h;
  if (d) h = {
    kind: "status",
    row: {
      kind: "progress",
      label: "Loading..."
    }
  };else if (r.length === 0) h = {
    kind: "status",
    row: {
      kind: "empty",
      label: t.query || n ? "No branches found" : "No branches available"
    }
  };else {
    const f = u ? {
        kind: "progress",
        label: n ? "Searching..." : "Loading..."
      } : void 0,
      g = n ? void 0 : tVI(r, i, t.recentBranchNames);
    g?.pinned && g.recent.length > 0 ? h = {
      kind: "recent",
      pinnedRow: l(g.pinned),
      recentRows: [...g.recent.map(l), ...(f ? [f] : [])]
    } : h = {
      kind: "all",
      rows: [...o, ...(f ? [f] : [])]
    };
  }
  const p = e && t?.hasMore && h.kind !== "recent" ? {
    kind: "load-more",
    loading: t.isLoadingMore,
    onLoadMore: e
  } : void 0;
  return {
    content: h,
    footerRow: p,
    selectedRow: c
  };
}
E(), Rt();
import { c as e$b } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as tZe, jsxs as iVI } from "./react-runtime/react/esm-jsx-runtime-production.js";
function rVI(t) {
  const e = e$b(34),
    {
      row: n,
      searchQuery: i
    } = t;
  let r, s, o, a, l, c, u, d, h, p, f;
  if (e[0] !== n || e[1] !== i) {
    const y = zbi({
      text: n.branch.name,
      query: i
    });
    let S;
    e[13] !== n.isSelected || e[14] !== n.showCurrentMeta ? (S = n.showCurrentMeta || n.isSelected ? iVI("span", {
      className: "glass-3nfvp2 glass-6s0dn4 glass-ehausa glass-2lah0s",
      children: [n.showCurrentMeta ? tZe("span", {
        className: "glass-4b2ntj",
        children: "Current"
      }) : null, n.isSelected ? tZe(Ua.ItemIndicator, {}) : null]
    }) : void 0, e[13] = n.isSelected, e[14] = n.showCurrentMeta, e[15] = S) : S = e[15];
    const k = S;
    s = Cs, e[16] !== n.branch.name ? (d = tZe(to, {
      title: n.branch.name
    }), e[16] = n.branch.name, e[17] = d) : d = e[17], h = "24rem", p = 300, f = !0, r = Ua.Item, c = k, u = n, o = n.branch.name, a = "glass-1lliihq glass-euugli glass-193iq5w glass-b3r6kr glass-lyipyv glass-uxw1ft glass-1wd3ewq", l = tFe(n.branch.name, y, "glass-1d0l12"), e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = o, e[5] = a, e[6] = l, e[7] = c, e[8] = u, e[9] = d, e[10] = h, e[11] = p, e[12] = f;
  } else r = e[2], s = e[3], o = e[4], a = e[5], l = e[6], c = e[7], u = e[8], d = e[9], h = e[10], p = e[11], f = e[12];
  let g;
  e[18] !== o || e[19] !== a || e[20] !== l ? (g = tZe("span", {
    "data-branch-name": o,
    className: a,
    children: l
  }), e[18] = o, e[19] = a, e[20] = l, e[21] = g) : g = e[21];
  let _;
  e[22] !== r || e[23] !== g || e[24] !== c || e[25] !== u ? (_ = tZe(r, {
    trailing: c,
    value: u,
    children: g
  }), e[22] = r, e[23] = g, e[24] = c, e[25] = u, e[26] = _) : _ = e[26];
  let b;
  return e[27] !== s || e[28] !== _ || e[29] !== d || e[30] !== h || e[31] !== p || e[32] !== f ? (b = tZe(s, {
    content: d,
    maxWidth: h,
    openDelay: p,
    sameAxisOnly: f,
    children: _
  }), e[27] = s, e[28] = _, e[29] = d, e[30] = h, e[31] = p, e[32] = f, e[33] = b) : b = e[33], b;
}
function sVI(t) {
  const e = e$b(12),
    {
      row: n,
      searchQuery: i
    } = t;
  switch (n.kind) {
    case "branch":
      {
        let r;
        return e[0] !== n || e[1] !== i ? (r = tZe(rVI, {
          row: n,
          searchQuery: i
        }), e[0] = n, e[1] = i, e[2] = r) : r = e[2], r;
      }
    case "load-more":
      {
        let r;
        e[3] !== n ? (r = a => {
          a.preventDefault(), n.onLoadMore();
        }, e[3] = n, e[4] = r) : r = e[4];
        const s = n.loading ? "Loading more..." : "Load more";
        let o;
        return e[5] !== n || e[6] !== r || e[7] !== s ? (o = tZe(Ua.Item, {
          disabled: n.loading,
          onSelect: r,
          priority: "tertiary",
          value: n,
          children: s
        }), e[5] = n, e[6] = r, e[7] = s, e[8] = o) : o = e[8], o;
      }
    case "progress":
      {
        let r;
        e[9] === Symbol.for("react.memo_cache_sentinel") ? (r = tZe(CB, {
          indeterminate: !0,
          size: 12
        }), e[9] = r) : r = e[9];
        let s;
        return e[10] !== n ? (s = tZe(Ua.Item, {
          disabled: !0,
          leading: r,
          priority: "tertiary",
          value: n,
          children: n.label
        }), e[10] = n, e[11] = s) : s = e[11], s;
      }
    default:
      return n;
  }
}
import { jsx as dNe, Fragment as t$b, jsxs as Iru } from "./react-runtime/react/esm-jsx-runtime-production.js";
var oVI = 150;
function aVI(t) {
  return t === "input-change" || t === "input-clear" || t === "input-paste";
}
var lVI = {
  menuSurface: {
    kaIpWk: "glass-1m7fhj7",
    $$css: !0
  }
};
function cVI(t) {
  let e,
    n,
    i,
    r = null;
  switch (t.content.kind) {
    case "status":
      t.content.row.kind === "progress" ? e = {
        id: "status",
        items: [t.content.row]
      } : r = t.content.row.label;
      break;
    case "all":
      e = {
        id: "branches",
        items: t.content.rows
      };
      break;
    case "recent":
      n = {
        id: "pinned",
        items: [t.content.pinnedRow]
      }, i = {
        id: "recent",
        items: t.content.recentRows
      };
      break;
    default:
      return t.content;
  }
  const s = t.footerRow ? {
    id: "footer",
    items: [t.footerRow]
  } : void 0;
  return {
    all: e,
    footer: s,
    groups: [n, i, e, s].filter(o => o !== void 0),
    pinned: n,
    recent: i,
    status: r
  };
}
function uVI(t) {
  switch (t.kind) {
    case "branch":
      return t.branch.name;
    case "load-more":
      return "Load more";
    case "progress":
      return t.label;
    default:
      return t;
  }
}
function n$b(t) {
  const e = eVI(58),
    {
      branchOptions: n,
      onBranchSearchQueryChange: i,
      onBranchSelect: r,
      onLoadMore: s,
      open: o,
      selectedBranchName: a,
      surface: l
    } = t,
    [c, u] = Jjb(""),
    [d, h] = Jjb(o);
  d !== o && (h(o), o || u(""));
  const p = c.trim(),
    f = Mye(oVI),
    g = Zjb(void 0),
    _ = Zjb(!1);
  let b;
  e[0] !== i ? (b = (te, ie) => {
    !(ie !== void 0 && ie) && g.current === te || (g.current = te, i?.(te));
  }, e[0] = i, e[1] = b) : b = e[1];
  const y = b;
  let S, k;
  e[2] !== o || e[3] !== f || e[4] !== y ? (S = () => {
    if (o) return;
    const te = _.current;
    f.cancel(), _.current = !1, y("", te);
  }, k = [o, f, y], e[2] = o, e[3] = f, e[4] = y, e[5] = S, e[6] = k) : (S = e[5], k = e[6]), Qjb(S, k);
  let w, T;
  e[7] !== f || e[8] !== y ? (w = () => () => {
    f.cancel();
    const te = _.current,
      ie = g.current;
    _.current = !1, (te || ie !== void 0 && ie !== "") && y("", te);
  }, T = [f, y], e[7] = f, e[8] = y, e[9] = w, e[10] = T) : (w = e[9], T = e[10]), Qjb(w, T);
  const I = nVI({
      branchOptions: n,
      onLoadMore: s,
      searchQuery: p,
      selectedBranchName: a
    }),
    A = cVI(I);
  let P;
  e[11] !== p ? (P = te => dNe(sVI, {
    row: te,
    searchQuery: p
  }, te.kind === "branch" ? `branch:${te.branch.name}` : te.kind), e[11] = p, e[12] = P) : P = e[12];
  const M = P;
  let N;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (N = dNe(Ua.Input, {
    placeholder: "Search branches..."
  }), e[13] = N) : N = e[13];
  let O;
  e[14] !== A.footer || e[15] !== M ? (O = A.footer ? dNe(Ua.Footer, {
    group: A.footer,
    children: M
  }) : void 0, e[14] = A.footer, e[15] = M, e[16] = O) : O = e[16];
  let U;
  e[17] !== A.all || e[18] !== A.pinned || e[19] !== A.recent || e[20] !== M ? (U = A.pinned && A.recent ? Iru(t$b, {
    children: [dNe(Ua.Section, {
      group: A.pinned,
      children: M
    }), dNe(Ua.Section, {
      group: A.recent,
      title: "Recent",
      children: M
    })]
  }) : A.all ? dNe(Ua.ScrollArea, {
    group: A.all,
    children: M
  }) : null, e[17] = A.all, e[18] = A.pinned, e[19] = A.recent, e[20] = M, e[21] = U) : U = e[21];
  let j;
  e[22] !== O || e[23] !== U ? (j = dNe(Ua.List, {
    footer: O,
    children: U
  }), e[22] = O, e[23] = U, e[24] = j) : j = e[24];
  let $;
  e[25] !== A.status ? ($ = dNe(Ua.EmptyState, {
    children: A.status
  }), e[25] = A.status, e[26] = $) : $ = e[26];
  let H;
  e[27] !== j || e[28] !== $ ? (H = Iru(t$b, {
    children: [N, j, $]
  }), e[27] = j, e[28] = $, e[29] = H) : H = e[29];
  const W = H;
  let z;
  e: switch (l.kind) {
    case "standalone":
      {
        let te;
        e[30] !== W ? (te = dNe(Ua.Content, {
          "aria-label": "Select branch",
          maxHeight: $Bi,
          maxWidth: vYe,
          minWidth: vYe,
          surfaceStyle: lVI.menuSurface,
          children: W
        }), e[30] = W, e[31] = te) : te = e[31], z = te;
        break e;
      }
    case "submenu":
      {
        let te;
        e[32] !== W || e[33] !== l.ariaLabel ? (te = dNe(Ua.SubMenuSearchContent, {
          "aria-label": l.ariaLabel,
          maxHeight: $Bi,
          maxWidth: vYe,
          minWidth: vYe,
          children: W
        }), e[32] = W, e[33] = l.ariaLabel, e[34] = te) : te = e[34], z = te;
        break e;
      }
    default:
      z = l;
  }
  const K = z;
  let G;
  e[35] !== i || e[36] !== f || e[37] !== y ? (G = (te, ie) => {
    if (ie !== void 0 && !aVI(ie.reason) || (u(te), !i)) return;
    const re = te.trim();
    re ? (_.current = !0, f.trigger(() => {
      _.current = !1, y(re);
    }).catch(dVI)) : (f.cancel(), _.current = !1, y(""));
  }, e[35] = i, e[36] = f, e[37] = y, e[38] = G) : G = e[38];
  let Y;
  e[39] !== r ? (Y = te => {
    te?.kind === "branch" && r?.(te.branch.name);
  }, e[39] = r, e[40] = Y) : Y = e[40];
  const Q = I.selectedRow ?? null;
  let X;
  e[41] !== c || e[42] !== A.groups || e[43] !== G || e[44] !== Y || e[45] !== Q ? (X = {
    filter: hVI,
    filteredItems: A.groups,
    groups: A.groups,
    inputValue: c,
    itemToStringLabel: uVI,
    mode: "selection",
    onInputValueChange: G,
    onValueChange: Y,
    returnFocusOnSelect: !1,
    value: Q
  }, e[41] = c, e[42] = A.groups, e[43] = G, e[44] = Y, e[45] = Q, e[46] = X) : X = e[46];
  const ee = X;
  switch (l.kind) {
    case "standalone":
      {
        let te;
        e[47] !== l.trigger ? (te = dNe(Ua.Trigger, {
          children: l.trigger
        }), e[47] = l.trigger, e[48] = te) : te = e[48];
        let ie;
        return e[49] !== o || e[50] !== ee || e[51] !== K || e[52] !== l.onOpenChange || e[53] !== te ? (ie = Iru(Ua.Root, {
          ...ee,
          onOpenChange: l.onOpenChange,
          open: o,
          children: [te, K]
        }), e[49] = o, e[50] = ee, e[51] = K, e[52] = l.onOpenChange, e[53] = te, e[54] = ie) : ie = e[54], ie;
      }
    case "submenu":
      {
        let te;
        return e[55] !== ee || e[56] !== K ? (te = dNe(Ua.Root, {
          ...ee,
          children: K
        }), e[55] = ee, e[56] = K, e[57] = te) : te = e[57], te;
      }
    default:
      return l;
  }
}
function dVI(t) {
  if (!Ra(t)) throw t;
}
function hVI() {
  return !0;
}
import { jsx as $Nt } from "./react-runtime/react/esm-jsx-runtime-production.js";
var pVI = {
  triggerRoot: {
    k7Eaqz: "glass-euugli",
    ks0D6T: "glass-193iq5w",
    $$css: !0
  }
};
function mVI(t) {
  const e = ZzI(39),
    {
      branchOptions: n,
      selectedBranchName: i,
      onBranchSearchQueryChange: r,
      onBranchSelect: s,
      onLoadMore: o,
      open: a,
      onOpenChange: l,
      triggerTooltipTitle: c
    } = t,
    [u, d] = JzI(!1),
    h = !!s,
    p = a ?? u,
    f = i ?? "Select branch";
  let g;
  e[0] !== i ? (g = i === void 0 ? D("glass.branchSelector.selectBranchAriaLabel", "Select branch") : D("glass.branchSelector.triggerAriaLabel", "Branch {0}, open branch menu", i), e[0] = i, e[1] = g) : g = e[1];
  const _ = g,
    b = Op(R$l);
  if (!i && !n && !h) return null;
  let y;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (y = {
    maxWidth: kcc
  }, e[2] = y) : y = e[2];
  const S = y;
  let k;
  e[3] !== f ? (k = $Nt("span", {
    style: S,
    className: "glass-1lliihq glass-euugli glass-193iq5w glass-b3r6kr glass-lyipyv glass-uxw1ft glass-4b2ntj",
    children: f
  }), e[3] = f, e[4] = k) : k = e[4];
  const w = k;
  if (!h) {
    let U;
    e[5] !== i ? (U = $Nt(to, {
      subtitle: i,
      title: "Current Branch"
    }), e[5] = i, e[6] = U) : U = e[6];
    const j = `Branch ${f}`;
    let $;
    e[7] !== j || e[8] !== w ? ($ = $Nt("div", {
      "aria-label": j,
      "data-static": !0,
      className: "glass-euugli glass-193iq5w glass-11wthnw glass-1ja60sm glass-vu1jfw glass-3nfvp2 glass-6s0dn4 glass-43mhey glass-g31tg3",
      children: w
    }), e[7] = j, e[8] = w, e[9] = $) : $ = e[9];
    let H;
    return e[10] !== U || e[11] !== $ ? (H = $Nt(Cs, {
      content: U,
      placement: "top",
      sameAxisOnly: !0,
      children: $
    }), e[10] = U, e[11] = $, e[12] = H) : H = e[12], H;
  }
  let T;
  e[13] !== a || e[14] !== l ? (T = U => {
    a === void 0 && d(U), l?.(U);
  }, e[13] = a, e[14] = l, e[15] = T) : T = e[15];
  const I = c ?? "Select Agent Branch";
  let A;
  e[16] !== b || e[17] !== i || e[18] !== I ? (A = $Nt(to, {
    shortcut: b,
    subtitle: i,
    title: I
  }), e[16] = b, e[17] = i, e[18] = I, e[19] = A) : A = e[19];
  let P;
  e[20] !== p || e[21] !== _ || e[22] !== w ? (P = $Nt(gne, {
    "aria-label": _,
    open: p,
    rootStyle: pVI.triggerRoot,
    size: "md",
    variant: "text",
    children: w
  }), e[20] = p, e[21] = _, e[22] = w, e[23] = P) : P = e[23];
  let M;
  e[24] !== p || e[25] !== A || e[26] !== P ? (M = $Nt(Cs, {
    content: A,
    disabled: p,
    placement: "top",
    sameAxisOnly: !0,
    children: P
  }), e[24] = p, e[25] = A, e[26] = P, e[27] = M) : M = e[27];
  let N;
  e[28] !== T || e[29] !== M ? (N = {
    kind: "standalone",
    onOpenChange: T,
    trigger: M
  }, e[28] = T, e[29] = M, e[30] = N) : N = e[30];
  let O;
  return e[31] !== n || e[32] !== r || e[33] !== s || e[34] !== o || e[35] !== p || e[36] !== i || e[37] !== N ? (O = $Nt(n$b, {
    branchOptions: n,
    onBranchSearchQueryChange: r,
    onBranchSelect: s,
    onLoadMore: o,
    open: p,
    selectedBranchName: i,
    surface: N
  }), e[31] = n, e[32] = r, e[33] = s, e[34] = o, e[35] = p, e[36] = i, e[37] = N, e[38] = O) : O = e[38], O;
}
E(), Rt(), Xx(), Bm(), Uk();
import { c as i$b } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as fVI, useState as gVI } from "./react-runtime/react/esm-index-production.js";
import { jsx as V1e, jsxs as r$b } from "./react-runtime/react/esm-jsx-runtime-production.js";
var xru = {
    trigger: {
      k7Eaqz: "glass-euugli",
      ks0D6T: "glass-193iq5w",
      $$css: !0
    },
    menuSurface: {
      kaIpWk: "glass-1m7fhj7",
      $$css: !0
    },
    repoIcon: {
      kmuXW: "glass-2lah0s",
      $$css: !0
    }
  },
  vVI = 400;
function _VI(t) {
  const e = i$b(32),
    {
      row: n,
      selectedName: i,
      agentEnvironment: r,
      onBranchSelect: s,
      parentOpen: o
    } = t;
  let a;
  e[0] !== n.repoPath ? (a = Hon(n.repoPath), e[0] = n.repoPath, e[1] = a) : a = e[1];
  const l = a;
  let c;
  e[2] !== i ? (c = i?.trim(), e[2] = i, e[3] = c) : c = e[3];
  const u = c,
    d = r.loadMoreBranchOptions,
    h = fVI(!1),
    [p, f] = gVI(!1),
    {
      cancel: g,
      schedule: _
    } = Q8();
  let b;
  e[4] !== r || e[5] !== g || e[6] !== l || e[7] !== _ ? (b = M => {
    if (f(M), !M) {
      g(), h.current = !1;
      return;
    }
    h.current || _(() => {
      h.current = !0, r.notifyBranchPickerOpened(l);
    }, vVI);
  }, e[4] = r, e[5] = g, e[6] = l, e[7] = _, e[8] = b) : b = e[8];
  const y = b;
  let S;
  e[9] !== u ? (S = u ? V1e("span", {
    className: "glass-1lliihq glass-euugli glass-193iq5w glass-b3r6kr glass-lyipyv glass-uxw1ft glass-19aaqeu glass-1wm8ruf glass-spwq11 glass-14s4slr",
    children: u
  }) : void 0, e[9] = u, e[10] = S) : S = e[10];
  const k = S;
  let w;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (w = V1e($t, {
    "aria-hidden": !0,
    name: "folder",
    rootStyle: xru.repoIcon
  }), e[11] = w) : w = e[11];
  let T;
  e[12] !== n.repoLabel ? (T = V1e("span", {
    className: "glass-1lliihq glass-euugli glass-193iq5w glass-b3r6kr glass-lyipyv glass-uxw1ft",
    children: n.repoLabel
  }), e[12] = n.repoLabel, e[13] = T) : T = e[13];
  let I;
  e[14] !== k || e[15] !== n || e[16] !== T ? (I = V1e(Ua.SubMenuTrigger, {
    indicator: k,
    leading: w,
    value: n,
    children: T
  }), e[14] = k, e[15] = n, e[16] = T, e[17] = I) : I = e[17];
  let A;
  e[18] !== r || e[19] !== d || e[20] !== s || e[21] !== o || e[22] !== l || e[23] !== n.branchOptions || e[24] !== n.repoLabel || e[25] !== i || e[26] !== p ? (A = p && o ? V1e(n$b, {
    branchOptions: n.branchOptions,
    onBranchSearchQueryChange: M => {
      r.setBranchOptionsQuery?.(l, M);
    },
    onBranchSelect: M => {
      s(l, M);
    },
    onLoadMore: d ? () => d(l) : void 0,
    open: !0,
    selectedBranchName: i,
    surface: {
      ariaLabel: `Branches for ${n.repoLabel}`,
      kind: "submenu"
    }
  }) : null, e[18] = r, e[19] = d, e[20] = s, e[21] = o, e[22] = l, e[23] = n.branchOptions, e[24] = n.repoLabel, e[25] = i, e[26] = p, e[27] = A) : A = e[27];
  let P;
  return e[28] !== y || e[29] !== I || e[30] !== A ? (P = r$b(Ua.SubMenu, {
    contentType: "search",
    onOpenChange: y,
    children: [I, A]
  }), e[28] = y, e[29] = I, e[30] = A, e[31] = P) : P = e[31], P;
}
function bVI(t) {
  const e = i$b(44),
    {
      branchRows: n,
      selectedByRepoPath: i,
      agentEnvironment: r,
      open: s,
      onOpenChange: o,
      onBranchSelect: a,
      onRequestPromptFocus: l,
      triggerTooltipTitle: c
    } = t,
    u = n[0],
    d = n.length > 1 ? n.length - 1 : 0,
    h = Op(R$l);
  let p;
  if (e[0] !== u || e[1] !== i) {
    const $ = u ? Hon(u.repoPath) : "";
    p = ($ ? i.get($) : void 0)?.trim() ?? u?.branch?.trim() ?? "", e[0] = u, e[1] = i, e[2] = p;
  } else p = e[2];
  const f = p,
    g = d <= 0 ? f || "Select branch" : "Branches";
  let _;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (_ = {
    maxWidth: kcc
  }, e[3] = _) : _ = e[3];
  const b = _;
  let y;
  e[4] !== o || e[5] !== l ? (y = $ => {
    o($), $ || l();
  }, e[4] = o, e[5] = l, e[6] = y) : y = e[6];
  const S = y;
  if (!u) return null;
  let k;
  e[7] !== S ? (k = ($, H) => {
    if (!$ && H.reason === "item-press") {
      H.cancel();
      return;
    }
    S($);
  }, e[7] = S, e[8] = k) : k = e[8];
  const w = c ?? "Select Agent Branch";
  let T;
  e[9] !== g ? (T = V1e(Jt, {
    className: "glass-yau5ow glass-1plvlek glass-ryxfnj glass-1n0xbq2 glass-eaf4i8 glass-j0a0fe glass-13faqbe",
    color: "secondary",
    size: "sm",
    children: g
  }), e[9] = g, e[10] = T) : T = e[10];
  let I;
  e[11] !== h || e[12] !== w || e[13] !== T ? (I = V1e(to, {
    shortcut: h,
    title: w,
    children: T
  }), e[11] = h, e[12] = w, e[13] = T, e[14] = I) : I = e[14];
  const A = `${g}, open repository branches`;
  let P;
  e[15] !== g ? (P = V1e("span", {
    style: b,
    className: "glass-1lliihq glass-euugli glass-193iq5w glass-b3r6kr glass-lyipyv glass-uxw1ft glass-4b2ntj",
    children: g
  }), e[15] = g, e[16] = P) : P = e[16];
  let M;
  e[17] !== s || e[18] !== A || e[19] !== P ? (M = V1e(gne, {
    "aria-label": A,
    open: s,
    rootStyle: xru.trigger,
    size: "md",
    variant: "text",
    children: P
  }), e[17] = s, e[18] = A, e[19] = P, e[20] = M) : M = e[20];
  let N;
  e[21] !== s || e[22] !== M || e[23] !== I ? (N = V1e(Ua.Trigger, {
    children: V1e(Cs, {
      content: I,
      disabled: s,
      placement: "top",
      sameAxisOnly: !0,
      children: M
    })
  }), e[21] = s, e[22] = M, e[23] = I, e[24] = N) : N = e[24];
  let O;
  if (e[25] !== r || e[26] !== n || e[27] !== a || e[28] !== s || e[29] !== i) {
    let $;
    e[31] !== r || e[32] !== a || e[33] !== s || e[34] !== i ? ($ = H => {
      const W = Hon(H.repoPath),
        z = i.get(W) ?? H.branch ?? void 0;
      return V1e(_VI, {
        agentEnvironment: r,
        onBranchSelect: a,
        parentOpen: s,
        row: H,
        selectedName: z
      }, H.repoPath);
    }, e[31] = r, e[32] = a, e[33] = s, e[34] = i, e[35] = $) : $ = e[35], O = n.map($), e[25] = r, e[26] = n, e[27] = a, e[28] = s, e[29] = i, e[30] = O;
  } else O = e[30];
  let U;
  e[36] !== O ? (U = V1e(Ua.Content, {
    "aria-label": "Repositories and branches",
    maxWidth: vYe,
    minWidth: vYe,
    surfaceStyle: xru.menuSurface,
    children: V1e(Ua.List, {
      children: O
    })
  }), e[36] = O, e[37] = U) : U = e[37];
  let j;
  return e[38] !== n || e[39] !== s || e[40] !== N || e[41] !== U || e[42] !== k ? (j = r$b(Ua.Root, {
    itemToStringLabel: yVI,
    items: n,
    mode: "action",
    onOpenChange: k,
    open: s,
    children: [N, U]
  }), e[38] = n, e[39] = s, e[40] = N, e[41] = U, e[42] = k, e[43] = j) : j = e[43], j;
}
function yVI(t) {
  return t.repoLabel;
}
import { jsx as s$b } from "./react-runtime/react/esm-jsx-runtime-production.js";
var SVI = new aa([]),
  kVI = new aa([]),
  wVI = new Map();
function CVI({
  isBranchSelectorEnabled: t,
  canSelectBranch: e,
  branchRowCount: n
}) {
  const i = t && e && n > 0;
  return {
    canUseInteractiveBranchSelector: i,
    isMultiRepoInteractive: i && n > 1,
    showSingleInteractiveBranchSelector: i && n === 1
  };
}
function $on(t) {
  const e = t?.trim();
  if (!(!e || e === "HEAD")) return e;
}
function Hon(t) {
  return t.trim();
}
function TVI(t) {
  const e = t.trim();
  return (e ? Yu(e) : "") || e;
}
function EVI(t, e) {
  const n = new Map(t.map(o => [o.repoPath.trim(), $on(o.branch)])),
    i = new Map(t.map(o => [o.repoPath.trim(), o.repoUrl])),
    r = new Map(e.map(o => [o.repoPath.trim(), o.branchOptions]));
  return [...new Set([...n.keys(), ...r.keys()].filter(o => o.length > 0))].map(o => {
    const a = i.get(o)?.trim();
    return {
      repoPath: o,
      repoLabel: a ? FC(a) : TVI(o),
      branch: n.get(o),
      branchOptions: r.get(o)
    };
  });
}
function o$b(t, e) {
  const n = new Map();
  for (const i of t) {
    const r = Hon(i.repoPath),
      s = $on(e.get(r)) ?? $on(i.branch);
    s && n.set(r, s);
  }
  return n;
}
function IVI(t, e) {
  const n = [];
  for (const i of t) {
    const r = Hon(i.repoPath),
      s = e.get(r),
      o = $on(i.branch);
    s && o && s !== o && n.push({
      repoPath: r,
      agentBranch: s,
      currentBranch: o
    });
  }
  return n;
}
function xVI(t) {
  const e = Yjb(93),
    {
      creationKind: n,
      agentEnvironment: i,
      isBranchSelectorEnabled: r,
      targetKey: s,
      onRequestPromptFocus: o,
      branchSelectorTooltipTitle: a,
      branchOverrides: l,
      onSelectBranchOverride: c,
      analyticsService: u,
      resolveIncludeCodeIdentity: d,
      selectedTarget: h
    } = t,
    p = zu(i?.defaultBranches ?? SVI),
    f = zu(i?.branchOptionsByRepo ?? kVI);
  let g;
  e[0] !== f || e[1] !== p ? (g = EVI(p, f), e[0] = f, e[1] = p, e[2] = g) : g = e[2];
  const _ = g,
    b = _[0];
  let y;
  e[3] !== b ? (y = b ? Hon(b.repoPath) : void 0, e[3] = b, e[4] = y) : y = e[4];
  const S = y,
    [k, w] = Xjb(!1),
    T = _.length > 0 && !!i?.setBranchOptionsQuery;
  let I;
  e[5] !== _.length || e[6] !== T || e[7] !== r ? (I = CVI({
    isBranchSelectorEnabled: r,
    canSelectBranch: T,
    branchRowCount: _.length
  }), e[5] = _.length, e[6] = T, e[7] = r, e[8] = I) : I = e[8];
  const {
      canUseInteractiveBranchSelector: A,
      isMultiRepoInteractive: P,
      showSingleInteractiveBranchSelector: M
    } = I,
    [N, O] = Xjb(s);
  N !== s && (O(s), w(!1));
  let U;
  e[9] !== l || e[10] !== _ ? (U = o$b(_, l), e[9] = l, e[10] = _, e[11] = U) : U = e[11];
  const j = U;
  let $;
  e[12] !== j ? ($ = [...j.entries()].map(RVI), e[12] = j, e[13] = $) : $ = e[13];
  const H = $;
  let W;
  e[14] !== _ ? (W = [...o$b(_, wVI).entries()].map(AVI), e[14] = _, e[15] = W) : W = e[15];
  const z = W;
  let K;
  e[16] !== _ || e[17] !== j ? (K = IVI(_, j), e[16] = _, e[17] = j, e[18] = K) : K = e[18];
  const G = K;
  let Y;
  e: {
    if (S) {
      let De;
      e[19] !== S || e[20] !== j ? (De = j.get(S), e[19] = S, e[20] = j, e[21] = De) : De = e[21], Y = De;
      break e;
    }
    Y = void 0;
  }
  const Q = Y;
  let X;
  e[22] !== i || e[23] !== S ? (X = De => {
    S && i?.recordBranchSelection?.(S, De);
  }, e[22] = i, e[23] = S, e[24] = X) : X = e[24];
  const ee = X;
  let te;
  e[25] !== i || e[26] !== j ? (te = () => {
    if (i?.recordBranchSelection) for (const [De, Re] of j) i.recordBranchSelection(De, Re);
  }, e[25] = i, e[26] = j, e[27] = te) : te = e[27];
  const ie = te;
  let re;
  e[28] !== i || e[29] !== u || e[30] !== n || e[31] !== S ? (re = De => {
    De && (u.trackEvent("glass.new_agent.picker_opened", {
      picker: "branch",
      ...(n !== void 0 ? {
        creationKind: n
      } : {})
    }), S && i?.notifyBranchPickerOpened(S)), w(De), !De && S && i?.setBranchOptionsQuery?.(S, "");
  }, e[28] = i, e[29] = u, e[30] = n, e[31] = S, e[32] = re) : re = e[32];
  const se = re;
  let oe;
  e[33] !== i || e[34] !== u || e[35] !== S || e[36] !== o || e[37] !== c || e[38] !== d || e[39] !== h ? (oe = De => {
    S && (u.trackEvent("glass.new_agent.branch_selected", {
      scope: "single",
      ...Qtn(h, {
        branchName: De,
        includeCodeIdentity: d()
      })
    }), c(S, De), i?.recordBranchSelection?.(S, De), w(!1), o());
  }, e[33] = i, e[34] = u, e[35] = S, e[36] = o, e[37] = c, e[38] = d, e[39] = h, e[40] = oe) : oe = e[40];
  const le = oe;
  let ce;
  e[41] !== i || e[42] !== u || e[43] !== c || e[44] !== d || e[45] !== h ? (ce = (De, Re) => {
    u.trackEvent("glass.new_agent.branch_selected", {
      scope: "multi",
      ...Qtn(h, {
        branchName: Re,
        includeCodeIdentity: d()
      })
    });
    const Me = Hon(De);
    c(Me, Re), i?.recordBranchSelection?.(Me, Re);
  }, e[41] = i, e[42] = u, e[43] = c, e[44] = d, e[45] = h, e[46] = ce) : ce = e[46];
  const ae = ce;
  let de;
  e[47] !== i || e[48] !== u || e[49] !== _.length || e[50] !== A || e[51] !== n || e[52] !== S || e[53] !== P ? (de = () => {
    !A || _.length === 0 || (u.trackEvent("glass.new_agent.picker_opened", {
      picker: "branch",
      ...(n !== void 0 ? {
        creationKind: n
      } : {})
    }), !P && S && i?.notifyBranchPickerOpened(S), w(!0));
  }, e[47] = i, e[48] = u, e[49] = _.length, e[50] = A, e[51] = n, e[52] = S, e[53] = P, e[54] = de) : de = e[54];
  const ue = de;
  let pe;
  e[55] !== u || e[56] !== n ? (pe = De => {
    De && u.trackEvent("glass.new_agent.picker_opened", {
      picker: "branch",
      ...(n !== void 0 ? {
        creationKind: n
      } : {})
    }), w(De);
  }, e[55] = u, e[56] = n, e[57] = pe) : pe = e[57];
  const me = pe;
  let fe;
  e[58] !== i || e[59] !== _ || e[60] !== k || e[61] !== a || e[62] !== S || e[63] !== b || e[64] !== ae || e[65] !== me || e[66] !== le || e[67] !== se || e[68] !== P || e[69] !== o || e[70] !== j || e[71] !== M || e[72] !== s ? (fe = {
    agentEnvironment: i,
    branchRows: _,
    branchSelectorOpen: k,
    branchSelectorTooltipTitle: a,
    firstRepoKey: S,
    firstRow: b,
    handleMultiBranchSelect: ae,
    handleMultiInteractiveOpenChange: me,
    handleSingleInteractiveBranchSelect: le,
    handleSingleInteractiveOpenChange: se,
    isMultiRepoInteractive: P,
    onRequestPromptFocus: o,
    selectedBranchesByRepoPath: j,
    showSingleInteractiveBranchSelector: M,
    targetKey: s
  }, e[58] = i, e[59] = _, e[60] = k, e[61] = a, e[62] = S, e[63] = b, e[64] = ae, e[65] = me, e[66] = le, e[67] = se, e[68] = P, e[69] = o, e[70] = j, e[71] = M, e[72] = s, e[73] = fe) : fe = e[73];
  const be = PVI(fe),
    ge = b?.branch;
  let _e;
  e[74] !== ge ? (_e = $on(ge), e[74] = ge, e[75] = _e) : _e = e[75];
  const Ee = T ? S : void 0;
  let ye;
  e[76] !== T || e[77] !== b?.branch ? (ye = T ? $on(b?.branch) : void 0, e[76] = T, e[77] = b?.branch, e[78] = ye) : ye = e[78];
  const Te = A && _.length > 0;
  let Ce;
  return e[79] !== be || e[80] !== H || e[81] !== ue || e[82] !== ie || e[83] !== ee || e[84] !== G || e[85] !== z || e[86] !== j || e[87] !== Q || e[88] !== _e || e[89] !== Ee || e[90] !== ye || e[91] !== Te ? (Ce = {
    afterRepoSelectorContent: be,
    selectedTargetBranchName: Q,
    selectedTargetDefaultBranchName: _e,
    selectedTargetRepoPath: Ee,
    selectedTargetCurrentBranch: ye,
    selectedBranchesByRepoPath: j,
    defaultBranchesByRepo: H,
    resolvedDefaultBranchesByRepo: z,
    reposNeedingMismatchGate: G,
    recordSelectedTargetBranch: ee,
    recordAllSelectedTargetBranches: ie,
    canOpenInteractiveBranchSelector: Te,
    openInteractiveBranchSelector: ue
  }, e[79] = be, e[80] = H, e[81] = ue, e[82] = ie, e[83] = ee, e[84] = G, e[85] = z, e[86] = j, e[87] = Q, e[88] = _e, e[89] = Ee, e[90] = ye, e[91] = Te, e[92] = Ce) : Ce = e[92], Ce;
}
function AVI(t) {
  const [e, n] = t;
  return {
    repoPath: e,
    branchName: n
  };
}
function RVI(t) {
  const [e, n] = t;
  return {
    repoPath: e,
    branchName: n
  };
}
function PVI(t) {
  const e = Yjb(33),
    {
      agentEnvironment: n,
      branchRows: i,
      branchSelectorOpen: r,
      branchSelectorTooltipTitle: s,
      firstRepoKey: o,
      firstRow: a,
      handleMultiBranchSelect: l,
      handleMultiInteractiveOpenChange: c,
      handleSingleInteractiveBranchSelect: u,
      handleSingleInteractiveOpenChange: d,
      isMultiRepoInteractive: h,
      onRequestPromptFocus: p,
      selectedBranchesByRepoPath: f,
      showSingleInteractiveBranchSelector: g,
      targetKey: _
    } = t;
  let b;
  e: {
    if (h && n) {
      let P;
      e[0] !== n || e[1] !== i || e[2] !== r || e[3] !== s || e[4] !== l || e[5] !== c || e[6] !== p || e[7] !== f || e[8] !== _ ? (P = s$b(bVI, {
        agentEnvironment: n,
        branchRows: i,
        onBranchSelect: l,
        onOpenChange: c,
        onRequestPromptFocus: p,
        open: r,
        selectedByRepoPath: f,
        triggerTooltipTitle: s
      }, _), e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = l, e[5] = c, e[6] = p, e[7] = f, e[8] = _, e[9] = P) : P = e[9], b = P;
      break e;
    }
    if (!g || !a) {
      b = void 0;
      break e;
    }
    let y;
    e[10] !== o || e[11] !== a.branch || e[12] !== f ? (y = f.get(o ?? "") ?? a.branch, e[10] = o, e[11] = a.branch, e[12] = f, e[13] = y) : y = e[13];
    let S;
    e[14] !== y ? (S = $on(y), e[14] = y, e[15] = S) : S = e[15];
    const k = S,
      w = n?.loadMoreBranchOptions !== void 0;
    let T;
    e[16] !== n || e[17] !== o ? (T = P => {
      o && n?.setBranchOptionsQuery?.(o, P);
    }, e[16] = n, e[17] = o, e[18] = T) : T = e[18];
    let I;
    e[19] !== n || e[20] !== o || e[21] !== w ? (I = o && w ? async () => {
      await n?.loadMoreBranchOptions?.(o);
    } : void 0, e[19] = n, e[20] = o, e[21] = w, e[22] = I) : I = e[22];
    let A;
    e[23] !== r || e[24] !== s || e[25] !== a.branchOptions || e[26] !== u || e[27] !== d || e[28] !== k || e[29] !== T || e[30] !== I || e[31] !== _ ? (A = s$b(mVI, {
      branchOptions: a.branchOptions,
      onBranchSearchQueryChange: T,
      onBranchSelect: u,
      onLoadMore: I,
      onOpenChange: d,
      open: r,
      selectedBranchName: k,
      triggerTooltipTitle: s
    }, _), e[23] = r, e[24] = s, e[25] = a.branchOptions, e[26] = u, e[27] = d, e[28] = k, e[29] = T, e[30] = I, e[31] = _, e[32] = A) : A = e[32], b = A;
  }
  return b;
}
E(), Ytn();
import { c as MVI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as _eo, Fragment as DVI, jsxs as NVI } from "./react-runtime/react/esm-jsx-runtime-production.js";
function LVI(t) {
  const e = MVI(7),
    {
      environmentSelectorProps: n,
      promptContent: i
    } = t;
  let r;
  e[0] !== n ? (r = _eo("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-h8yej3 glass-euugli glass-193iq5w glass-1lfpczk",
    children: _eo("div", {
      className: "glass-euugli glass-1c4vz4f glass-s83m0k glass-dl72j9",
      children: _eo(P4s, {
        ...n
      })
    })
  }), e[0] = n, e[1] = r) : r = e[1];
  let s;
  e[2] !== i ? (s = _eo("div", {
    className: "glass-h8yej3",
    children: i
  }), e[2] = i, e[3] = s) : s = e[3];
  let o;
  return e[4] !== r || e[5] !== s ? (o = NVI(DVI, {
    children: [r, s]
  }), e[4] = r, e[5] = s, e[6] = o) : o = e[6], o;
}
K7e(), E();
function OVI({
  isTiledEmptyStateFocused: t
}) {
  return t === void 0;
}
function FVI({
  sessionSuppressed: t,
  showClaudeCodeImportCta: e
}) {
  return e && !t ? "claude-code-cta" : "rotating-tips";
}
E(), at_();
import { c as BVI } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), Rt(), wu(), Ss(), Yn(), fu(), fK(), Ct_();
import { c as UVI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as a$b, useRef as jVI, useState as $VI } from "./react-runtime/react/esm-index-production.js";
E(), pu(), uee(), Dn_();
import { c as HVI } from "./react-runtime/react/esm-compiler-runtime-production.js";