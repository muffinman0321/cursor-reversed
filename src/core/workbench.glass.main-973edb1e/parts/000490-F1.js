function F1(t) {
  const e = $Or(91);
  let n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M, N, O, U, j, $, H, W;
  e[0] !== t ? ({
    value: l,
    defaultValue: u,
    onValueChange: _,
    open: b,
    defaultOpen: c,
    onOpenChange: g,
    options: y,
    placeholder: S,
    variant: T,
    frame: P,
    shape: M,
    size: N,
    menuSize: f,
    contentWidth: a,
    matchAnchorWidth: O,
    hug: U,
    disabled: j,
    className: s,
    renderTrigger: k,
    placement: $,
    offset: H,
    collisionSide: I,
    "aria-label": n,
    "aria-labelledby": i,
    id: d,
    leading: p,
    trailing: W,
    labelStyle: h,
    rootStyle: w,
    hideChevron: A,
    contentStyle: o,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h, e[12] = p, e[13] = f, e[14] = g, e[15] = _, e[16] = b, e[17] = y, e[18] = S, e[19] = k, e[20] = w, e[21] = T, e[22] = I, e[23] = A, e[24] = P, e[25] = M, e[26] = N, e[27] = O, e[28] = U, e[29] = j, e[30] = $, e[31] = H, e[32] = W) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11], p = e[12], f = e[13], g = e[14], _ = e[15], b = e[16], y = e[17], S = e[18], k = e[19], w = e[20], T = e[21], I = e[22], A = e[23], P = e[24], M = e[25], N = e[26], O = e[27], U = e[28], j = e[29], $ = e[30], H = e[31], W = e[32]);
  const z = T === void 0 ? dua : T,
    K = P === void 0 ? "container" : P,
    G = M === void 0 ? "rounded" : M,
    Y = N === void 0 ? uua : N,
    Q = O === void 0 ? !1 : O,
    X = U === void 0 ? !0 : U,
    ee = j === void 0 ? !1 : j,
    te = $ === void 0 ? "bottom-start" : $,
    ie = H === void 0 ? 4 : H,
    re = I === void 0 ? "flip" : I,
    se = A === void 0 ? !1 : A,
    [oe, le] = UW(l, u, void 0, "Select.Root (value)");
  let ce;
  e[33] !== y || e[34] !== oe ? (ce = oe != null && y.some(we => we.value === oe), e[33] = y, e[34] = oe, e[35] = ce) : ce = e[35];
  const ae = ce,
    [de, ue] = UW(b, c ?? !1, void 0, "Select.Root (open)"),
    pe = f ?? "sm";
  let me;
  e[36] !== _ || e[37] !== le ? (me = (we, $e) => {
    _?.(we, $e), !$e.isCanceled && le(we);
  }, e[36] = _, e[37] = le, e[38] = me) : me = e[38];
  const fe = me;
  let be;
  e[39] !== g || e[40] !== ue ? (be = (we, $e) => {
    g?.(we, $e), !$e.isCanceled && ue(we);
  }, e[39] = g, e[40] = ue, e[41] = be) : be = e[41];
  const ge = be;
  let _e;
  e[42] !== n || e[43] !== i || e[44] !== s || e[45] !== re || e[46] !== o || e[47] !== a || e[48] !== ee || e[49] !== K || e[50] !== ae || e[51] !== se || e[52] !== X || e[53] !== d || e[54] !== de || e[55] !== h || e[56] !== p || e[57] !== Q || e[58] !== ie || e[59] !== S || e[60] !== te || e[61] !== k || e[62] !== pe || e[63] !== w || e[64] !== G || e[65] !== Y || e[66] !== W || e[67] !== z ? (_e = {
    hasValue: ae,
    variant: z,
    frame: K,
    shape: G,
    size: Y,
    menuSize: pe,
    hug: X,
    disabled: ee,
    open: de,
    placement: te,
    offset: ie,
    collisionSide: re,
    id: d,
    ariaLabel: n,
    ariaLabelledBy: i,
    placeholder: S,
    leading: p,
    trailing: W,
    labelStyle: h,
    rootStyle: w,
    hideChevron: se,
    contentStyle: o,
    className: s,
    renderTrigger: k,
    contentWidth: a,
    matchAnchorWidth: Q
  }, e[42] = n, e[43] = i, e[44] = s, e[45] = re, e[46] = o, e[47] = a, e[48] = ee, e[49] = K, e[50] = ae, e[51] = se, e[52] = X, e[53] = d, e[54] = de, e[55] = h, e[56] = p, e[57] = Q, e[58] = ie, e[59] = S, e[60] = te, e[61] = k, e[62] = pe, e[63] = w, e[64] = G, e[65] = Y, e[66] = W, e[67] = z, e[68] = _e) : _e = e[68];
  const Ee = _e;
  let ye;
  e[69] !== y ? (ye = y.map(_21), e[69] = y, e[70] = ye) : ye = e[70];
  const Te = ye;
  let Ce;
  e[71] === Symbol.for("react.memo_cache_sentinel") ? (Ce = q8(m21, {}), e[71] = Ce) : Ce = e[71];
  let De;
  e[72] !== y ? (De = y.map(v21), e[72] = y, e[73] = De) : De = e[73];
  let Re;
  e[74] !== De ? (Re = q8(f21, {
    children: De
  }), e[74] = De, e[75] = Re) : Re = e[75];
  let Me;
  e[76] !== r || e[77] !== l || e[78] !== c || e[79] !== u || e[80] !== ee || e[81] !== ge || e[82] !== fe || e[83] !== d || e[84] !== b || e[85] !== Te || e[86] !== Re ? (Me = q8(yw, {
    iconSize: NIh,
    children: Z1n(SE1, {
      ...r,
      defaultOpen: c,
      defaultValue: u,
      disabled: ee,
      id: d,
      items: Te,
      onOpenChange: ge,
      onValueChange: fe,
      open: b,
      value: l,
      children: [Ce, Re]
    })
  }), e[76] = r, e[77] = l, e[78] = c, e[79] = u, e[80] = ee, e[81] = ge, e[82] = fe, e[83] = d, e[84] = b, e[85] = Te, e[86] = Re, e[87] = Me) : Me = e[87];
  let Fe;
  return e[88] !== Ee || e[89] !== Me ? (Fe = q8(tha.Provider, {
    value: Ee,
    children: Me
  }), e[88] = Ee, e[89] = Me, e[90] = Fe) : Fe = e[90], Fe;
}
function v21(t, e) {
  return q8(g21, {
    option: t
  }, typeof t.value == "string" || typeof t.value == "number" ? String(t.value) : e);
}
function _21(t) {
  return {
    label: t.label,
    value: t.value
  };
}
var tha,
  xjt = L({
    "Select.js"() {
      "use strict";

      E(), Za(), mWe(), d_e(), h_e(), eua(), $8(), rv(), Ihe(), xhe(), cpi(), MIh(), BIh(), xE1(), EE1(), Bz(), gB(), joe(), DE1(), cI1(), uR(), aI1(), eI1(), PE1(), mI1(), pI1(), xd(), dI1(), Ijt(), kE1(), tha = d21(null);
    }
  });
import { jsx as nha } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as b21 } from "./react-runtime/react/esm-compiler-runtime-production.js";
function iha(t) {
  const e = b21(17),
    {
      mode: n,
      onModeChange: i,
      modes: r
    } = t,
    s = r === void 0 ? HOr : r;
  let o;
  if (e[0] !== n || e[1] !== s) {
    let p;
    e[3] !== n ? (p = f => f.id === n, e[3] = n, e[4] = p) : p = e[4], o = s.find(p), e[0] = n, e[1] = s, e[2] = o;
  } else o = e[2];
  const a = o;
  let l;
  e[5] !== i ? (l = p => {
    p !== null && i(p);
  }, e[5] = i, e[6] = l) : l = e[6];
  const c = `${a?.label ?? "Project"} view`;
  let u;
  e[7] !== a ? (u = a === void 0 ? void 0 : nha($t, {
    name: a.iconName,
    size: "base",
    "aria-hidden": !0
  }), e[7] = a, e[8] = u) : u = e[8];
  let d;
  e[9] !== s ? (d = s.map(y21), e[9] = s, e[10] = d) : d = e[10];
  let h;
  return e[11] !== n || e[12] !== l || e[13] !== c || e[14] !== u || e[15] !== d ? (h = nha(F1, {
    value: n,
    onValueChange: l,
    variant: "ghost",
    size: "md",
    menuSize: "md",
    contentWidth: 176,
    placement: "bottom-start",
    "aria-label": c,
    leading: u,
    options: d
  }), e[11] = n, e[12] = l, e[13] = c, e[14] = u, e[15] = d, e[16] = h) : h = e[16], h;
}
function y21(t) {
  return {
    value: t.id,
    label: t.label,
    leading: nha($t, {
      name: t.iconName,
      size: "base",
      "aria-hidden": !0
    })
  };
}
var HOr,
  rha,
  sha = L({
    "ProjectViewModeDropdown.js"() {
      "use strict";

      E(), xd(), xjt(), HOr = [{
        id: "kanban",
        label: "Board",
        iconName: "board-kanban"
      }, {
        id: "list",
        label: "List",
        iconName: "list-bullets"
      }, {
        id: "grid",
        label: "Grid",
        iconName: "grid"
      }, {
        id: "graph",
        label: "Graph",
        iconName: "graph"
      }], rha = HOr.filter(t => t.id !== "graph");
    }
  });
function _2h(t) {
  for (let e = 0; e < t.length; e += 1) {
    if (!/^<(?:video|source)(?=[\s/>])/i.test(t.slice(e))) continue;
    let n = null;
    for (let i = e; i < t.length; i += 1) {
      const r = t[i];
      if (n !== null) r === n && (n = null);else if (r === '"' || r === "'") n = r;else if (r === ">") {
        const s = t.slice(e, i + 1).replace(/"[^"]*"|'[^']*'/g, "");
        if (/\ssrc\s*=/i.test(s)) return !0;
        e = i;
        break;
      }
    }
  }
  return !1;
}
function S21(t) {
  let e = !1,
    n = "",
    i = 0;
  for (const r of t.matchAll(oha)) {
    const s = r[0],
      o = r.index ?? i;
    n += t.slice(i, o).replaceAll("<", "&lt;"), _2h(s) ? (e = !0, n += s) : n += s.replaceAll("<", "&lt;"), i = o + s.length;
  }
  return e ? (n += t.slice(i).replaceAll("<", "&lt;"), {
    allowHtml: !0,
    markdown: n
  }) : {
    allowHtml: !1,
    markdown: t
  };
}
function b2h(t) {
  return (t.replace(oha, i => _2h(i) ? `
` : i).split(`
`).find(i => {
    const r = i.trim();
    return r.length > 0 && !y2h.test(r) && !S2h.test(r);
  }) ?? "").replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1").replace(/\*([^*]+)\*/g, "$1").replace(/`([^`]+)`/g, "$1").replace(/^#+\s+/, "").replace(/\s+/g, " ").trim();
}
function k21(t) {
  return {
    ...S21(t),
    displayText: b2h(t)
  };
}
var y2h,
  S2h,
  oha,
  k2h = L({
    "projectCardTitle.js"() {
      "use strict";

      E(), y2h = /^!\[[^\]]*\]\([^)]+\)$/, S2h = /^(?:<\/?(?:video|source)(?=[\s/>])[^>]*>\s*)+$/i, oha = /<video(?=[\s/>])[^>]*>[\s\S]*?<\/video\s*>/gi;
    }
  });
function $pi(t) {
  const e = Object.entries(t);
  return {
    _zod: {
      output: {}
    },
    safeParse: n => {
      if (!GOr(n)) return {
        success: !1,
        error: new TypeError("drag payload must be an object")
      };
      const i = e.filter(([r, s]) => !E2h[s](n[r])).map(([r, s]) => `${r}: ${s}`);
      return i.length === 0 ? {
        success: !0
      } : {
        success: !1,
        error: new TypeError(`drag payload has invalid fields \u2014 ${i.join(", ")}`)
      };
    }
  };
}
function kWe(t, e = () => T2h) {
  var n;
  let i = null;
  const r = () => (i === null && (i = e()), i);
  return n = class {
    constructor(o) {
      WOr(this, "type", t), WOr(this, "payload"), this.payload = o;
    }
    static get schema() {
      return r();
    }
  }, WOr(n, "type", t), n;
}
var w2h,
  C2h,
  WOr,
  GOr,
  T2h,
  E2h,
  okt = L({
    "drag-data.js"() {
      "use strict";

      E(), w2h = Object.defineProperty, C2h = (t, e, n) => e in t ? w2h(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, WOr = (t, e, n) => C2h(t, typeof e != "symbol" ? e + "" : e, n), GOr = t => t !== null && typeof t == "object" && !Array.isArray(t), T2h = {
        _zod: {
          output: {}
        },
        safeParse: t => GOr(t) ? {
          success: !0
        } : {
          success: !1,
          error: new TypeError("drag payload must be an object")
        }
      }, E2h = {
        boolean: t => typeof t == "boolean",
        number: t => typeof t == "number" && !Number.isNaN(t),
        record: t => GOr(t),
        string: t => typeof t == "string"
      };
    }
  });
function w21(t, e) {
  const {
    dependency: n,
    view: i
  } = t.config;
  return i.groupBy === n.completionPropertyId && n.completionOptionIds.includes(e);
}
function C21(t) {
  return !(t.dependencyState?.status === "blocked" && t.fromGroupValue !== t.groupValue && w21(t.board, t.groupValue));
}
function I2h(t) {
  return t <= 0 ? 0 : t * R2h + (t - 1) * lha + cha;
}
function T21(t) {
  const e = Math.max(t, 3);
  return `calc((100% - ${(e - 1) * lha + cha}px) / ${e})`;
}
function E21(t) {
  return [...t.blockedByTaskIds, ...t.missingDependencyIds.filter(e => !t.blockedByTaskIds.includes(e))];
}
function I21(t) {
  return t.length <= uha ? t : `${t.slice(0, uha - 1)}\u2026`;
}
function x21(t, e) {
  const i = (Object.hasOwn(t.cards, e) ? t.cards[e] : void 0)?.title;
  if (typeof i != "string") return x2h(e);
  const r = b2h(i);
  return r.length > 0 ? r : x2h(e);
}
function A21(t) {
  return t.length === 0 ? "" : t.length === 1 ? t[0] : t.length === 2 ? `${t[0]} and ${t[1]}` : `${t.slice(0, -1).join(", ")}, and ${t.at(-1)}`;
}
function R21(t, e) {
  if (e?.status !== "blocked") return null;
  const n = E21(e);
  if (e.isInCycle && n.length === 0) return {
    inlineLabel: "Cycle",
    tooltip: "Blocked by cycle"
  };
  if (n.length === 0) return {
    inlineLabel: "Blocked",
    tooltip: "Blocked"
  };
  const i = n.map(r => x21(t, r));
  return {
    inlineLabel: I21(i[0]),
    tooltip: `Blocked by ${A21(i)}`
  };
}
function x2h(t) {
  const e = t.match(/(\d+)$/)?.[1];
  return e === void 0 ? t : `#${e}`;
}
function A2h(t) {
  const e = t.body?.trim();
  return e === void 0 || e.length === 0 ? null : e;
}
var aha,
  R2h,
  lha,
  cha,
  uha,
  Hpi = L({
    "KanbanBoard.helpers.js"() {
      "use strict";

      E(), k2h(), okt(), aha = kWe("project-task-card", () => $pi({
        boardId: "string",
        cardId: "string",
        fromGroupValue: "string"
      })), R2h = 220, lha = 8, cha = 2, uha = 28;
    }
  });
function akt(t) {
  const e = [],
    n = new Set();
  for (const i of t.cardOrder) t.cards[i] === void 0 || n.has(i) || (n.add(i), e.push(i));
  for (const i of Object.keys(t.cards)) n.has(i) || (n.add(i), e.push(i));
  return e;
}
var qOr = L({
  "projectCardOrder.js"() {
    "use strict";

    E();
  }
});
function Ajt(t, e) {
  return t.config.propertyDefinitions.find(n => n.id === e);
}
function zOr(t, e) {
  return t?.options?.find(n => n.id === e);
}
function VOr(t, e) {
  const n = t.properties[e];
  return typeof n == "string" ? n : void 0;
}
function dha(t, e) {
  const n = t.properties[e];
  return typeof n == "string" ? n : void 0;
}
function P2h(t, e) {
  const {
      dependency: n
    } = t.config,
    i = dha(e, n.completionPropertyId);
  return i !== void 0 && n.completionOptionIds.includes(i);
}
function hha(t, e) {
  const n = dha(e, t.config.dependency.completionPropertyId);
  return n !== void 0 && (t.config.dependency.ignoredOptionIds ?? []).includes(n);
}
function M2h(t, e) {
  const n = Ajt(t, t.config.view.groupBy),
    i = zOr(n, e);
  return {
    label: i?.label ?? e,
    tone: i?.tone ?? "default",
    icon: i?.icon
  };
}
function D2h(t) {
  return t == null ? !0 : typeof t == "string" || Array.isArray(t) ? t.length === 0 : !1;
}
function N2h(t, e) {
  if (e === void 0 || t === void 0) return null;
  switch (t.type) {
    case "select":
      return typeof e != "string" ? null : zOr(t, e)?.label ?? e;
    case "multiSelect":
      return Array.isArray(e) ? e.map(n => zOr(t, n)?.label ?? n).join(", ") : null;
    case "boolean":
      return typeof e == "boolean" ? e ? "Yes" : "No" : null;
    case "number":
      return typeof e == "number" ? String(e) : null;
    case "text":
      return typeof e == "string" ? e : null;
    default:
      return null;
  }
}
var Wpi = L({
  "projectProperties.js"() {
    "use strict";

    E();
  }
});
function pha(t) {
  return [...new Set(t)];
}
function L2h(t) {
  return akt(t).flatMap(e => (t.cards[e].blockedBy ?? []).map(n => ({
    fromTaskId: n,
    toTaskId: e
  })));
}
function mha(t) {
  const e = akt(t),
    n = new Map(e.map((d, h) => [d, h])),
    i = new Map(),
    r = new Map(),
    s = [],
    o = new Set(),
    a = [];
  let l = 0;
  const c = d => {
    const h = l;
    l += 1, i.set(d, h), r.set(d, h), s.push(d), o.add(d);
    for (const _ of t.cards[d].blockedBy ?? []) t.cards[_] !== void 0 && (i.has(_) ? o.has(_) && r.set(d, Math.min(r.get(d) ?? h, i.get(_) ?? h)) : (c(_), r.set(d, Math.min(r.get(d) ?? h, r.get(_) ?? h))));
    if (r.get(d) !== h) return;
    const p = [];
    let f;
    do f = s.pop(), f !== void 0 && (o.delete(f), p.push(f)); while (f !== d);
    const g = (t.cards[d].blockedBy ?? []).includes(d);
    (p.length > 1 || g) && (p.sort((_, b) => (n.get(_) ?? Number.MAX_SAFE_INTEGER) - (n.get(b) ?? Number.MAX_SAFE_INTEGER)), a.push(p));
  };
  for (const d of e) i.has(d) || c(d);
  return a.sort((d, h) => (n.get(d[0]) ?? Number.MAX_SAFE_INTEGER) - (n.get(h[0]) ?? Number.MAX_SAFE_INTEGER)), {
    cycles: a.map(d => ({
      taskIds: d
    })),
    cyclicTaskIdSet: new Set(a.flat())
  };
}
function fha(t) {
  return [...mha(t).cycles];
}
function gha(t) {
  const e = akt(t),
    n = e.map(f => t.cards[f]).filter(f => hha(t, f)).map(f => f.id),
    i = new Set(n),
    r = t.config.dependency.missingDependencyBehavior !== "ignored",
    s = e.map(f => t.cards[f]).filter(f => !i.has(f.id) && P2h(t, f)).map(f => f.id),
    o = new Set();
  for (let f = -1; o.size !== f;) {
    f = o.size;
    for (const g of s) (t.cards[g].blockedBy ?? []).every(b => t.cards[b] === void 0 ? !r : i.has(b) || o.has(b)) && o.add(g);
  }
  const a = s.filter(f => o.has(f)),
    l = new Set([...a, ...n]),
    c = pha(e.flatMap(f => (t.cards[f].blockedBy ?? []).filter(g => t.cards[g] === void 0))),
    u = new Set(c),
    {
      cycles: d,
      cyclicTaskIdSet: h
    } = mha(t),
    p = Object.fromEntries(e.map(f => {
      const g = t.cards[f],
        _ = (g.blockedBy ?? []).filter(A => t.cards[A] === void 0 ? r : !l.has(A)),
        b = (g.blockedBy ?? []).filter(A => u.has(A)),
        y = i.has(g.id),
        S = !y && o.has(g.id),
        k = h.has(g.id),
        w = pha(_),
        T = !S && !y && (w.length > 0 || k),
        I = y ? "ignored" : S ? "complete" : T ? "blocked" : "ready";
      return [g.id, {
        taskId: g.id,
        status: I,
        isInCycle: k,
        blockedByTaskIds: w,
        missingDependencyIds: b
      }];
    }));
  return {
    edges: L2h(t),
    cycles: d,
    missingDependencyIds: c,
    completedTaskIds: a,
    byTaskId: p
  };
}
function P21(t) {
  const e = akt(t),
    n = new Map(e.map((d, h) => [d, h])),
    i = (d, h) => (n.get(d) ?? Number.MAX_SAFE_INTEGER) - (n.get(h) ?? Number.MAX_SAFE_INTEGER),
    r = new Map(e.map(d => [d, 0])),
    s = new Map(e.map(d => [d, []])),
    o = [];
  for (const d of e) {
    const h = t.cards[d];
    for (const p of h.blockedBy ?? []) {
      if (t.cards[p] === void 0) {
        o.push(p), t.config.dependency.missingDependencyBehavior !== "ignored" && r.set(h.id, (r.get(h.id) ?? 0) + 1);
        continue;
      }
      hha(t, t.cards[p]) || (s.get(p)?.push(h.id), r.set(h.id, (r.get(h.id) ?? 0) + 1));
    }
  }
  const a = e.filter(d => r.get(d) === 0),
    l = [];
  for (let d = a.shift(); d !== void 0; d = a.shift()) {
    l.push(d);
    for (const h of s.get(d) ?? []) {
      const p = (r.get(h) ?? 0) - 1;
      r.set(h, p), p === 0 && (a.push(h), a.sort(i));
    }
  }
  const {
      cyclicTaskIdSet: c
    } = mha(t),
    u = e.filter(d => c.has(d));
  return {
    orderedTaskIds: l,
    cyclicTaskIds: u,
    missingDependencyIds: pha(o)
  };
}
var KOr = L({
  "projectDependencyGraph.js"() {
    "use strict";

    E(), qOr(), Wpi();
  }
});
function M21(t, e, n) {
  const i = t.config.view.groupBy;
  return akt(t).flatMap(r => {
    const s = t.cards[r];
    return s !== void 0 && (n === void 0 || n.has(r)) && VOr(s, i) === e ? [s] : [];
  });
}
function vha(t, e) {
  return t.config.view.groupOrder.map(n => ({
    groupValue: n,
    ...M2h(t, n),
    cards: M21(t, n, e)
  }));
}
function D21(t, e) {
  const {
    groupBy: n,
    groupSourcePropertyId: i
  } = t.config.view;
  return t.config.propertyDefinitions.filter(r => r.id !== n && r.id !== i).flatMap(r => {
    const s = e.properties[r.id];
    return D2h(s) ? [] : [{
      definition: r,
      value: s
    }];
  });
}
var _ha = L({
  "projectTaskSections.js"() {
    "use strict";

    E(), qOr(), Wpi();
  }
});
import { jsx as bha } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as yha } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Vit(t) {
  const e = yha(13),
    {
      children: n,
      tone: i,
      variant: r,
      marker: s,
      as: o,
      rootStyle: a,
      "aria-hidden": l
    } = t,
    c = r === void 0 ? "icon" : r,
    u = s === void 0 ? "tone" : s,
    d = o === void 0 ? "span" : o,
    h = c === "surface" ? B2h : F2h;
  let p;
  e[0] !== u || e[1] !== i ? (p = L21(u, i), e[0] = u, e[1] = i, e[2] = p) : p = e[2];
  let f;
  e[3] !== a || e[4] !== i || e[5] !== h ? (f = yn(h[i], a), e[3] = a, e[4] = i, e[5] = h, e[6] = f) : f = e[6];
  let g;
  return e[7] !== d || e[8] !== l || e[9] !== n || e[10] !== p || e[11] !== f ? (g = bha(d, {
    ...p,
    "aria-hidden": l,
    ...f,
    children: n
  }), e[7] = d, e[8] = l, e[9] = n, e[10] = p, e[11] = f, e[12] = g) : g = e[12], g;
}
function O2h(t) {
  const e = yha(6),
    {
      tone: n,
      offset: i,
      stopOpacity: r
    } = t;
  let s;
  e[0] !== n ? (s = yn(Sha[n]), e[0] = n, e[1] = s) : s = e[1];
  let o;
  return e[2] !== i || e[3] !== r || e[4] !== s ? (o = bha("stop", {
    offset: i,
    stopOpacity: r,
    ...s
  }), e[2] = i, e[3] = r, e[4] = s, e[5] = o) : o = e[5], o;
}
function N21(t) {
  const e = yha(8);
  let n, i;
  e[0] !== t ? ({
    tone: i,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  let r;
  e[3] !== i ? (r = yn(Sha[i]), e[3] = i, e[4] = r) : r = e[4];
  let s;
  return e[5] !== n || e[6] !== r ? (s = bha("path", {
    ...n,
    ...r
  }), e[5] = n, e[6] = r, e[7] = s) : s = e[7], s;
}
function L21(t, e) {
  switch (t) {
    case "agent-role-tone":
      return {
        "data-agent-role-tone": e
      };
    case "phase-tone":
      return {
        "data-phase-tone": e
      };
    case "tone":
      return {
        "data-tone": e
      };
  }
}
var F2h,
  B2h,
  Sha,
  Kit = L({
    "ProjectTone.js"() {
      "use strict";

      E(), Za(), F2h = {
        default: {
          kMwMTN: "ui-1lbmi28",
          $$css: !0
        },
        brand: {
          kMwMTN: "ui-v3vxec",
          $$css: !0
        },
        accent: {
          kMwMTN: "ui-scuw3h",
          $$css: !0
        },
        blue: {
          kMwMTN: "ui-101qeuz",
          $$css: !0
        },
        green: {
          kMwMTN: "ui-p6nzhx",
          $$css: !0
        },
        yellow: {
          kMwMTN: "ui-1hn9r2r",
          $$css: !0
        },
        orange: {
          kMwMTN: "ui-4qtrdv",
          $$css: !0
        },
        red: {
          kMwMTN: "ui-ku4wcm",
          $$css: !0
        },
        purple: {
          kMwMTN: "ui-1b0hn6l",
          $$css: !0
        },
        magenta: {
          kMwMTN: "ui-pwp9en",
          $$css: !0
        },
        cyan: {
          kMwMTN: "ui-1rbygr4",
          $$css: !0
        }
      }, B2h = {
        default: {
          kWkggS: "ui-flfp0o",
          kMwMTN: "ui-1lbmi28",
          $$css: !0
        },
        brand: {
          kWkggS: "ui-19ekdza",
          kMwMTN: "ui-v3vxec",
          $$css: !0
        },
        accent: {
          kWkggS: "ui-zo5pyv",
          kMwMTN: "ui-scuw3h",
          $$css: !0
        },
        blue: {
          kWkggS: "ui-162gavy",
          kMwMTN: "ui-101qeuz",
          $$css: !0
        },
        green: {
          kWkggS: "ui-1buh4up",
          kMwMTN: "ui-p6nzhx",
          $$css: !0
        },
        yellow: {
          kWkggS: "ui-1xvwvse",
          kMwMTN: "ui-1hn9r2r",
          $$css: !0
        },
        orange: {
          kWkggS: "ui-16tgz1k",
          kMwMTN: "ui-4qtrdv",
          $$css: !0
        },
        red: {
          kWkggS: "ui-1xnwcy6",
          kMwMTN: "ui-ku4wcm",
          $$css: !0
        },
        purple: {
          kWkggS: "ui-f7e430",
          kMwMTN: "ui-1b0hn6l",
          $$css: !0
        },
        magenta: {
          kWkggS: "ui-1u8ew47",
          kMwMTN: "ui-pwp9en",
          $$css: !0
        },
        cyan: {
          kWkggS: "ui-118nwij",
          kMwMTN: "ui-1rbygr4",
          $$css: !0
        }
      }, Sha = {
        default: {
          kXlCI4: "ui-a3kau8",
          kjVXCG: "ui-9k012n",
          $$css: !0
        },
        brand: {
          kXlCI4: "ui-1d9wq2q",
          kjVXCG: "ui-q0q8hf",
          $$css: !0
        },
        accent: {
          kXlCI4: "ui-1dqxcyt",
          kjVXCG: "ui-g3ellh",
          $$css: !0
        },
        blue: {
          kXlCI4: "ui-z9t6kh",
          kjVXCG: "ui-1aciw3o",
          $$css: !0
        },
        green: {
          kXlCI4: "ui-14c3gbs",
          kjVXCG: "ui-1ny9soq",
          $$css: !0
        },
        yellow: {
          kXlCI4: "ui-1eno9c7",
          kjVXCG: "ui-uwbt5t",
          $$css: !0
        },
        orange: {
          kXlCI4: "ui-iw9iv1",
          kjVXCG: "ui-1e47182",
          $$css: !0
        },
        red: {
          kXlCI4: "ui-mf8xg3",
          kjVXCG: "ui-15gguj0",
          $$css: !0
        },
        purple: {
          kXlCI4: "ui-1sft8pv",
          kjVXCG: "ui-s111yj",
          $$css: !0
        },
        magenta: {
          kXlCI4: "ui-lldyi3",
          kjVXCG: "ui-18ogbtn",
          $$css: !0
        },
        cyan: {
          kXlCI4: "ui-ntb887",
          kjVXCG: "ui-10iwkby",
          $$css: !0
        }
      };
    }
  });
function VY() {
  return typeof navigator < "u" && /Mac|iPod|iPhone|iPad/.test(navigator.platform);
}
var JRe = L({
  "platform.js"() {
    "use strict";

    E();
  }
});
function O21(t) {
  const e = [];
  let n = -1;
  for (; ++n < t.length;) e[n] = J1n(t[n]);
  return YOr(i);
  function i(...r) {
    let s = -1;
    for (; ++s < e.length;) if (e[s].apply(this, r)) return !0;
    return !1;
  }
}
function F21(t) {
  const e = t;
  return YOr(n);
  function n(i) {
    const r = i;
    let s;
    for (s in t) if (r[s] !== e[s]) return !1;
    return !0;
  }
}
function B21(t) {
  return YOr(e);
  function e(n) {
    return n && n.type === t;
  }
}
function YOr(t) {
  return e;
  function e(n, i, r) {
    return !!(j21(n) && t.call(this, n, typeof i == "number" ? i : void 0, r || void 0));
  }
}
function U21() {
  return !0;
}
function j21(t) {
  return t !== null && typeof t == "object" && "type" in t;
}
var J1n,
  XOr = L({
    "index.js"() {
      E(), J1n = (function (t) {
        if (t == null) return U21;
        if (typeof t == "function") return YOr(t);
        if (typeof t == "object") return Array.isArray(t) ? O21(t) : F21(t);
        if (typeof t == "string") return B21(t);
        throw new Error("Expected function, string, or object as test");
      });
    }
  });
function LAA(t) {
  return t;
}
var $21 = L({
  "color.js"() {
    E();
  }
});
function Gpi(t, e, n, i) {
  let r;
  typeof e == "function" && typeof n != "function" ? (i = n, n = e) : r = e;
  const s = J1n(r),
    o = i ? -1 : 1;
  a(t, void 0, [])();
  function a(l, c, u) {
    const d = l && typeof l == "object" ? l : {};
    if (typeof d.type == "string") {
      const p = typeof d.tagName == "string" ? d.tagName : typeof d.name == "string" ? d.name : void 0;
      Object.defineProperty(h, "name", {
        value: "node (" + (l.type + (p ? "<" + p + ">" : "")) + ")"
      });
    }
    return h;
    function h() {
      let p = kha,
        f,
        g,
        _;
      if ((!e || s(l, c, u[u.length - 1] || void 0)) && (p = H21(n(l, u)), p[0] === QOr)) return p;
      if ("children" in l && l.children) {
        const b = l;
        if (b.children && p[0] !== Yit) for (g = (i ? b.children.length : -1) + o, _ = u.concat(b); g > -1 && g < b.children.length;) {
          const y = b.children[g];
          if (f = a(y, g, _)(), f[0] === QOr) return f;
          g = typeof f[1] == "number" ? f[1] : g + o;
        }
      }
      return p;
    }
  }
}
function H21(t) {
  return Array.isArray(t) ? t : typeof t == "number" ? [eSn, t] : t == null ? kha : [t];
}
var kha,
  eSn,
  QOr,
  Yit,
  tSn = L({
    "index.js"() {
      E(), $21(), XOr(), kha = [], eSn = !0, QOr = !1, Yit = "skip";
    }
  });
function c5e(t, e, n, i) {
  let r, s, o;
  typeof e == "function" && typeof n != "function" ? (s = void 0, o = e, r = n) : (s = e, o = n, r = i), Gpi(t, s, a, r);
  function a(l, c) {
    const u = c[c.length - 1],
      d = u ? u.children.indexOf(l) : void 0;
    return o(l, d, u);
  }
}
var qpi = L({
  "index.js"() {
    E(), tSn();
  }
});
function W21({
  defaultOrigin: t = "",
  allowedLinkPrefixes: e = [],
  allowedImagePrefixes: n = [],
  allowDataImages: i = !1,
  allowedProtocols: r = [],
  blockedImageClass: s = "inline-block bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400 px-3 py-1 rounded text-sm",
  blockedLinkClass: o = "text-gray-500",
  linkBlockPolicy: a = Rjt.indicator,
  imageBlockPolicy: l = Rjt.indicator
}) {
  const c = e.length && !e.every(d => d === "*"),
    u = n.length && !n.every(d => d === "*");
  if (!t && (c || u)) throw new Error("defaultOrigin is required when allowedLinkPrefixes or allowedImagePrefixes are provided");
  return d => {
    const h = G2h(t, e, n, i, r, s, o, a, l);
    $2h(d), c5e(d, h);
  };
}
function U2h(t, e) {
  if (typeof t != "string") return null;
  try {
    return new URL(t);
  } catch {
    if (e) try {
      return new URL(t, e);
    } catch {
      return null;
    }
    if (t.startsWith("/") || t.startsWith("./") || t.startsWith("../")) try {
      return new URL(t, "http://example.com");
    } catch {
      return null;
    }
    return null;
  }
}
function G21(t) {
  return typeof t != "string" ? !1 : t.startsWith("/") || t.startsWith("./") || t.startsWith("../");
}
function j2h(t, e, n, i = !1, r = !1, s = []) {
  if (!t) return null;
  if (typeof t == "string" && t.startsWith("#") && !r) try {
    if (new URL(t, "http://example.com").hash === t) return t;
  } catch {}
  if (typeof t == "string" && t.startsWith("data:")) return r && i && t.startsWith("data:image/") ? t : null;
  if (typeof t == "string" && t.startsWith("blob:")) {
    try {
      if (new URL(t).protocol === "blob:" && t.length > 5) {
        const u = t.substring(5);
        if (u && u.length > 0 && u !== "invalid") return t;
      }
    } catch {
      return null;
    }
    return null;
  }
  const o = U2h(t, n);
  if (!o || W2h.has(o.protocol) || !(H2h.has(o.protocol) || s.includes(o.protocol) || s.includes("*"))) return null;
  if (o.protocol === "mailto:" || !o.protocol.match(/^https?:$/)) return o.href;
  const l = G21(t);
  return o && e.some(c => {
    const u = U2h(c, n);
    return !u || u.origin !== o.origin ? !1 : o.href.startsWith(u.href);
  }) ? l ? o.pathname + o.search + o.hash : o.href : e.includes("*") ? o.protocol !== "https:" && o.protocol !== "http:" ? null : l ? o.pathname + o.search + o.hash : o.href : null;
}
function $2h(t) {
  if ("children" in t && Array.isArray(t.children)) {
    t.children = t.children.filter(e => e != null);
    for (const e of t.children) $2h(e);
  }
}
function q21(t, e, n) {
  return e === Rjt.remove ? {
    type: "remove"
  } : e === Rjt.textOnly ? {
    type: "replace",
    element: {
      type: "element",
      tagName: "span",
      properties: {},
      children: [...t.children]
    }
  } : {
    type: "replace",
    element: {
      type: "element",
      tagName: "span",
      properties: {
        title: "Blocked URL: " + String(t.properties.href),
        class: n
      },
      children: [...t.children, {
        type: "text",
        value: " [blocked]"
      }]
    }
  };
}
function z21(t, e, n) {
  if (e === Rjt.remove) return {
    type: "remove"
  };
  if (e === Rjt.textOnly) {
    const i = String(t.properties.alt || "");
    return i ? {
      type: "replace",
      element: {
        type: "element",
        tagName: "span",
        properties: {},
        children: [{
          type: "text",
          value: i
        }]
      }
    } : {
      type: "remove"
    };
  }
  return {
    type: "replace",
    element: {
      type: "element",
      tagName: "span",
      properties: {
        class: n
      },
      children: [{
        type: "text",
        value: "[Image blocked: " + String(t.properties.alt || "No description") + "]"
      }]
    }
  };
}