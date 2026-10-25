function _1(e) {
  const t = cDi(91);
  let n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F, H, B, G, j, q, z, Y;
  t[0] !== e ? ({
    value: c,
    defaultValue: u,
    onValueChange: b,
    open: y,
    defaultOpen: l,
    onOpenChange: v,
    options: w,
    placeholder: E,
    variant: M,
    frame: O,
    shape: F,
    size: H,
    menuSize: f,
    contentWidth: a,
    matchAnchorWidth: B,
    hug: G,
    disabled: j,
    className: s,
    renderTrigger: x,
    placement: q,
    offset: z,
    collisionSide: D,
    "aria-label": n,
    "aria-labelledby": i,
    id: h,
    leading: g,
    trailing: Y,
    labelStyle: p,
    rootStyle: A,
    hideChevron: L,
    contentStyle: o,
    ...r
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c, t[8] = l, t[9] = u, t[10] = h, t[11] = p, t[12] = g, t[13] = f, t[14] = v, t[15] = b, t[16] = y, t[17] = w, t[18] = E, t[19] = x, t[20] = A, t[21] = M, t[22] = D, t[23] = L, t[24] = O, t[25] = F, t[26] = H, t[27] = B, t[28] = G, t[29] = j, t[30] = q, t[31] = z, t[32] = Y) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7], l = t[8], u = t[9], h = t[10], p = t[11], g = t[12], f = t[13], v = t[14], b = t[15], y = t[16], w = t[17], E = t[18], x = t[19], A = t[20], M = t[21], D = t[22], L = t[23], O = t[24], F = t[25], H = t[26], B = t[27], G = t[28], j = t[29], q = t[30], z = t[31], Y = t[32]);
  const Z = M === void 0 ? Hks : M,
    X = O === void 0 ? "container" : O,
    K = F === void 0 ? "rounded" : F,
    Q = H === void 0 ? $ks : H,
    te = B === void 0 ? !1 : B,
    ee = G === void 0 ? !0 : G,
    ne = j === void 0 ? !1 : j,
    oe = q === void 0 ? "bottom-start" : q,
    ce = z === void 0 ? 4 : z,
    le = D === void 0 ? "flip" : D,
    ue = L === void 0 ? !1 : L,
    [de, pe] = iq(c, u, void 0, "Select.Root (value)");
  let fe;
  t[33] !== w || t[34] !== de ? (fe = de != null && w.some(xe => xe.value === de), t[33] = w, t[34] = de, t[35] = fe) : fe = t[35];
  const me = fe,
    [Ce, ye] = iq(y, l ?? !1, void 0, "Select.Root (open)"),
    ke = f ?? "sm";
  let Re;
  t[36] !== b || t[37] !== pe ? (Re = (xe, rt) => {
    b?.(xe, rt), !rt.isCanceled && pe(xe);
  }, t[36] = b, t[37] = pe, t[38] = Re) : Re = t[38];
  const Ne = Re;
  let Ke;
  t[39] !== v || t[40] !== ye ? (Ke = (xe, rt) => {
    v?.(xe, rt), !rt.isCanceled && ye(xe);
  }, t[39] = v, t[40] = ye, t[41] = Ke) : Ke = t[41];
  const qe = Ke;
  let je;
  t[42] !== n || t[43] !== i || t[44] !== s || t[45] !== le || t[46] !== o || t[47] !== a || t[48] !== ne || t[49] !== X || t[50] !== me || t[51] !== ue || t[52] !== ee || t[53] !== h || t[54] !== Ce || t[55] !== p || t[56] !== g || t[57] !== te || t[58] !== ce || t[59] !== E || t[60] !== oe || t[61] !== x || t[62] !== ke || t[63] !== A || t[64] !== K || t[65] !== Q || t[66] !== Y || t[67] !== Z ? (je = {
    hasValue: me,
    variant: Z,
    frame: X,
    shape: K,
    size: Q,
    menuSize: ke,
    hug: ee,
    disabled: ne,
    open: Ce,
    placement: oe,
    offset: ce,
    collisionSide: le,
    id: h,
    ariaLabel: n,
    ariaLabelledBy: i,
    placeholder: E,
    leading: g,
    trailing: Y,
    labelStyle: p,
    rootStyle: A,
    hideChevron: ue,
    contentStyle: o,
    className: s,
    renderTrigger: x,
    contentWidth: a,
    matchAnchorWidth: te
  }, t[42] = n, t[43] = i, t[44] = s, t[45] = le, t[46] = o, t[47] = a, t[48] = ne, t[49] = X, t[50] = me, t[51] = ue, t[52] = ee, t[53] = h, t[54] = Ce, t[55] = p, t[56] = g, t[57] = te, t[58] = ce, t[59] = E, t[60] = oe, t[61] = x, t[62] = ke, t[63] = A, t[64] = K, t[65] = Q, t[66] = Y, t[67] = Z, t[68] = je) : je = t[68];
  const it = je;
  let Ge;
  t[69] !== w ? (Ge = w.map(imf), t[69] = w, t[70] = Ge) : Ge = t[70];
  const Xe = Ge;
  let Be;
  t[71] === Symbol.for("react.memo_cache_sentinel") ? (Be = X3(Jpf, {}), t[71] = Be) : Be = t[71];
  let dt;
  t[72] !== w ? (dt = w.map(nmf), t[72] = w, t[73] = dt) : dt = t[73];
  let et;
  t[74] !== dt ? (et = X3(emf, {
    children: dt
  }), t[74] = dt, t[75] = et) : et = t[75];
  let Qe;
  t[76] !== r || t[77] !== c || t[78] !== l || t[79] !== u || t[80] !== ne || t[81] !== qe || t[82] !== Ne || t[83] !== h || t[84] !== y || t[85] !== Xe || t[86] !== et ? (Qe = X3(LI, {
    iconSize: c0l,
    children: H4t(Xcf, {
      ...r,
      defaultOpen: l,
      defaultValue: u,
      disabled: ne,
      id: h,
      items: Xe,
      onOpenChange: qe,
      onValueChange: Ne,
      open: y,
      value: c,
      children: [Be, et]
    })
  }), t[76] = r, t[77] = c, t[78] = l, t[79] = u, t[80] = ne, t[81] = qe, t[82] = Ne, t[83] = h, t[84] = y, t[85] = Xe, t[86] = et, t[87] = Qe) : Qe = t[87];
  let lt;
  return t[88] !== it || t[89] !== Qe ? (lt = X3(RCs.Provider, {
    value: it,
    children: Qe
  }), t[88] = it, t[89] = Qe, t[90] = lt) : lt = t[90], lt;
}
function nmf(e, t) {
  return X3(tmf, {
    option: e
  }, typeof e.value == "string" || typeof e.value == "number" ? String(e.value) : t);
}
function imf(e) {
  return {
    label: e.label,
    value: e.value
  };
}
var RCs,
  W4t = W({
    "Select.js"() {
      "use strict";

      I(), Ac(), FZe(), h_e(), ide(), qlf(), cG(), Tf(), rde(), sde(), mMi(), o0l(), h0l(), nlf(), elf(), QY(), $6(), $ee(), alf(), Flf(), xM(), Nlf(), xlf(), slf(), Wlf(), Hlf(), ip(), Ulf(), $4t(), Zcf(), RCs = Xpf(null);
    }
  });
import { jsx as MCs } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as rmf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function smf(e) {
  const t = rmf(17),
    {
      mode: n,
      onModeChange: i,
      modes: r
    } = e,
    s = r === void 0 ? DCs : r;
  let o;
  if (t[0] !== n || t[1] !== s) {
    let g;
    t[3] !== n ? (g = f => f.id === n, t[3] = n, t[4] = g) : g = t[4], o = s.find(g), t[0] = n, t[1] = s, t[2] = o;
  } else o = t[2];
  const a = o;
  let c;
  t[5] !== i ? (c = g => {
    g !== null && i(g);
  }, t[5] = i, t[6] = c) : c = t[6];
  const l = `${a?.label ?? "Project"} view`;
  let u;
  t[7] !== a ? (u = a === void 0 ? void 0 : MCs(ki, {
    name: a.iconName,
    size: "base",
    "aria-hidden": !0
  }), t[7] = a, t[8] = u) : u = t[8];
  let h;
  t[9] !== s ? (h = s.map(omf), t[9] = s, t[10] = h) : h = t[10];
  let p;
  return t[11] !== n || t[12] !== c || t[13] !== l || t[14] !== u || t[15] !== h ? (p = MCs(_1, {
    value: n,
    onValueChange: c,
    variant: "ghost",
    size: "md",
    menuSize: "md",
    contentWidth: 176,
    placement: "bottom-start",
    "aria-label": l,
    leading: u,
    options: h
  }), t[11] = n, t[12] = c, t[13] = l, t[14] = u, t[15] = h, t[16] = p) : p = t[16], p;
}
function omf(e) {
  return {
    value: e.id,
    label: e.label,
    leading: MCs(ki, {
      name: e.iconName,
      size: "base",
      "aria-hidden": !0
    })
  };
}
var DCs,
  ZEl,
  amf = W({
    "ProjectViewModeDropdown.js"() {
      "use strict";

      I(), ip(), W4t(), DCs = [{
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
      }], ZEl = DCs.filter(e => e.id !== "graph");
    }
  });
function QEl(e) {
  for (let t = 0; t < e.length; t += 1) {
    if (!/^<(?:video|source)(?=[\s/>])/i.test(e.slice(t))) continue;
    let n = null;
    for (let i = t; i < e.length; i += 1) {
      const r = e[i];
      if (n !== null) r === n && (n = null);else if (r === '"' || r === "'") n = r;else if (r === ">") {
        const s = e.slice(t, i + 1).replace(/"[^"]*"|'[^']*'/g, "");
        if (/\ssrc\s*=/i.test(s)) return !0;
        t = i;
        break;
      }
    }
  }
  return !1;
}
function cmf(e) {
  let t = !1,
    n = "",
    i = 0;
  for (const r of e.matchAll(PCs)) {
    const s = r[0],
      o = r.index ?? i;
    n += e.slice(i, o).replaceAll("<", "&lt;"), QEl(s) ? (t = !0, n += s) : n += s.replaceAll("<", "&lt;"), i = o + s.length;
  }
  return t ? (n += e.slice(i).replaceAll("<", "&lt;"), {
    allowHtml: !0,
    markdown: n
  }) : {
    allowHtml: !1,
    markdown: e
  };
}
function JEl(e) {
  return (e.replace(PCs, i => QEl(i) ? `
` : i).split(`
`).find(i => {
    const r = i.trim();
    return r.length > 0 && !eIl.test(r) && !tIl.test(r);
  }) ?? "").replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1").replace(/\*([^*]+)\*/g, "$1").replace(/`([^`]+)`/g, "$1").replace(/^#+\s+/, "").replace(/\s+/g, " ").trim();
}
function lmf(e) {
  return {
    ...cmf(e),
    displayText: JEl(e)
  };
}
var eIl,
  tIl,
  PCs,
  nIl = W({
    "projectCardTitle.js"() {
      "use strict";

      I(), eIl = /^!\[[^\]]*\]\([^)]+\)$/, tIl = /^(?:<\/?(?:video|source)(?=[\s/>])[^>]*>\s*)+$/i, PCs = /<video(?=[\s/>])[^>]*>[\s\S]*?<\/video\s*>/gi;
    }
  });
function LCs(e) {
  const t = Object.entries(e);
  return {
    _zod: {
      output: {}
    },
    safeParse: n => {
      if (!uDi(n)) return {
        success: !1,
        error: new TypeError("drag payload must be an object")
      };
      const i = t.filter(([r, s]) => !oIl[s](n[r])).map(([r, s]) => `${r}: ${s}`);
      return i.length === 0 ? {
        success: !0
      } : {
        success: !1,
        error: new TypeError(`drag payload has invalid fields \u2014 ${i.join(", ")}`)
      };
    }
  };
}
function tTn(e, t = () => sIl) {
  var n;
  let i = null;
  const r = () => (i === null && (i = t()), i);
  return n = class {
    constructor(o) {
      lDi(this, "type", e), lDi(this, "payload"), this.payload = o;
    }
    static get schema() {
      return r();
    }
  }, lDi(n, "type", e), n;
}
var iIl,
  rIl,
  lDi,
  uDi,
  sIl,
  oIl,
  nTn = W({
    "drag-data.js"() {
      "use strict";

      I(), iIl = Object.defineProperty, rIl = (e, t, n) => t in e ? iIl(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, lDi = (e, t, n) => rIl(e, typeof t != "symbol" ? t + "" : t, n), uDi = e => e !== null && typeof e == "object" && !Array.isArray(e), sIl = {
        _zod: {
          output: {}
        },
        safeParse: e => uDi(e) ? {
          success: !0
        } : {
          success: !1,
          error: new TypeError("drag payload must be an object")
        }
      }, oIl = {
        boolean: e => typeof e == "boolean",
        number: e => typeof e == "number" && !Number.isNaN(e),
        record: e => uDi(e),
        string: e => typeof e == "string"
      };
    }
  });
function umf(e, t) {
  const {
    dependency: n,
    view: i
  } = e.config;
  return i.groupBy === n.completionPropertyId && n.completionOptionIds.includes(t);
}
function dmf(e) {
  return !(e.dependencyState?.status === "blocked" && e.fromGroupValue !== e.groupValue && umf(e.board, e.groupValue));
}
function hmf(e) {
  return e <= 0 ? 0 : e * cIl + (e - 1) * OCs + FCs;
}
function pmf(e) {
  const t = Math.max(e, 3);
  return `calc((100% - ${(t - 1) * OCs + FCs}px) / ${t})`;
}
function mmf(e) {
  return [...e.blockedByTaskIds, ...e.missingDependencyIds.filter(t => !e.blockedByTaskIds.includes(t))];
}
function gmf(e) {
  return e.length <= BCs ? e : `${e.slice(0, BCs - 1)}\u2026`;
}
function fmf(e, t) {
  const i = (Object.hasOwn(e.cards, t) ? e.cards[t] : void 0)?.title;
  if (typeof i != "string") return aIl(t);
  const r = JEl(i);
  return r.length > 0 ? r : aIl(t);
}
function vmf(e) {
  return e.length === 0 ? "" : e.length === 1 ? e[0] : e.length === 2 ? `${e[0]} and ${e[1]}` : `${e.slice(0, -1).join(", ")}, and ${e.at(-1)}`;
}
function _mf(e, t) {
  if (t?.status !== "blocked") return null;
  const n = mmf(t);
  if (t.isInCycle && n.length === 0) return {
    inlineLabel: "Cycle",
    tooltip: "Blocked by cycle"
  };
  if (n.length === 0) return {
    inlineLabel: "Blocked",
    tooltip: "Blocked"
  };
  const i = n.map(r => fmf(e, r));
  return {
    inlineLabel: gmf(i[0]),
    tooltip: `Blocked by ${vmf(i)}`
  };
}
function aIl(e) {
  const t = e.match(/(\d+)$/)?.[1];
  return t === void 0 ? e : `#${t}`;
}
function bmf(e) {
  const t = e.body?.trim();
  return t === void 0 || t.length === 0 ? null : t;
}
var NCs,
  cIl,
  OCs,
  FCs,
  BCs,
  UCs = W({
    "KanbanBoard.helpers.js"() {
      "use strict";

      I(), nIl(), nTn(), NCs = tTn("project-task-card", () => LCs({
        boardId: "string",
        cardId: "string",
        fromGroupValue: "string"
      })), cIl = 220, OCs = 8, FCs = 2, BCs = 28;
    }
  });
function dDi(e) {
  const t = [],
    n = new Set();
  for (const i of e.cardOrder) e.cards[i] === void 0 || n.has(i) || (n.add(i), t.push(i));
  for (const i of Object.keys(e.cards)) n.has(i) || (n.add(i), t.push(i));
  return t;
}
var lIl = W({
  "projectCardOrder.js"() {
    "use strict";

    I();
  }
});
function ymf(e, t) {
  return e.config.propertyDefinitions.find(n => n.id === t);
}
function $Cs(e, t) {
  return e?.options?.find(n => n.id === t);
}
function Smf(e, t) {
  const n = e.properties[t];
  return typeof n == "string" ? n : void 0;
}
function uIl(e, t) {
  const n = e.properties[t];
  return typeof n == "string" ? n : void 0;
}
function kmf(e, t) {
  const {
      dependency: n
    } = e.config,
    i = uIl(t, n.completionPropertyId);
  return i !== void 0 && n.completionOptionIds.includes(i);
}
function wmf(e, t) {
  const n = uIl(t, e.config.dependency.completionPropertyId);
  return n !== void 0 && (e.config.dependency.ignoredOptionIds ?? []).includes(n);
}
function Cmf(e, t) {
  const n = ymf(e, e.config.view.groupBy),
    i = $Cs(n, t);
  return {
    label: i?.label ?? t,
    tone: i?.tone ?? "default",
    icon: i?.icon
  };
}
function Tmf(e) {
  return e == null ? !0 : typeof e == "string" || Array.isArray(e) ? e.length === 0 : !1;
}
function Emf(e, t) {
  if (t === void 0 || e === void 0) return null;
  switch (e.type) {
    case "select":
      return typeof t != "string" ? null : $Cs(e, t)?.label ?? t;
    case "multiSelect":
      return Array.isArray(t) ? t.map(n => $Cs(e, n)?.label ?? n).join(", ") : null;
    case "boolean":
      return typeof t == "boolean" ? t ? "Yes" : "No" : null;
    case "number":
      return typeof t == "number" ? String(t) : null;
    case "text":
      return typeof t == "string" ? t : null;
    default:
      return null;
  }
}
var HCs = W({
  "projectProperties.js"() {
    "use strict";

    I();
  }
});
function dIl(e) {
  return [...new Set(e)];
}
function Imf(e) {
  return dDi(e).flatMap(t => (e.cards[t].blockedBy ?? []).map(n => ({
    fromTaskId: n,
    toTaskId: t
  })));
}
function xmf(e) {
  const t = dDi(e),
    n = new Map(t.map((h, p) => [h, p])),
    i = new Map(),
    r = new Map(),
    s = [],
    o = new Set(),
    a = [];
  let c = 0;
  const l = h => {
    const p = c;
    c += 1, i.set(h, p), r.set(h, p), s.push(h), o.add(h);
    for (const b of e.cards[h].blockedBy ?? []) e.cards[b] !== void 0 && (i.has(b) ? o.has(b) && r.set(h, Math.min(r.get(h) ?? p, i.get(b) ?? p)) : (l(b), r.set(h, Math.min(r.get(h) ?? p, r.get(b) ?? p))));
    if (r.get(h) !== p) return;
    const g = [];
    let f;
    do f = s.pop(), f !== void 0 && (o.delete(f), g.push(f)); while (f !== h);
    const v = (e.cards[h].blockedBy ?? []).includes(h);
    (g.length > 1 || v) && (g.sort((b, y) => (n.get(b) ?? Number.MAX_SAFE_INTEGER) - (n.get(y) ?? Number.MAX_SAFE_INTEGER)), a.push(g));
  };
  for (const h of t) i.has(h) || l(h);
  return a.sort((h, p) => (n.get(h[0]) ?? Number.MAX_SAFE_INTEGER) - (n.get(p[0]) ?? Number.MAX_SAFE_INTEGER)), {
    cycles: a.map(h => ({
      taskIds: h
    })),
    cyclicTaskIdSet: new Set(a.flat())
  };
}
function Amf(e) {
  const t = dDi(e),
    n = t.map(f => e.cards[f]).filter(f => wmf(e, f)).map(f => f.id),
    i = new Set(n),
    r = e.config.dependency.missingDependencyBehavior !== "ignored",
    s = t.map(f => e.cards[f]).filter(f => !i.has(f.id) && kmf(e, f)).map(f => f.id),
    o = new Set();
  for (let f = -1; o.size !== f;) {
    f = o.size;
    for (const v of s) (e.cards[v].blockedBy ?? []).every(y => e.cards[y] === void 0 ? !r : i.has(y) || o.has(y)) && o.add(v);
  }
  const a = s.filter(f => o.has(f)),
    c = new Set([...a, ...n]),
    l = dIl(t.flatMap(f => (e.cards[f].blockedBy ?? []).filter(v => e.cards[v] === void 0))),
    u = new Set(l),
    {
      cycles: h,
      cyclicTaskIdSet: p
    } = xmf(e),
    g = Object.fromEntries(t.map(f => {
      const v = e.cards[f],
        b = (v.blockedBy ?? []).filter(L => e.cards[L] === void 0 ? r : !c.has(L)),
        y = (v.blockedBy ?? []).filter(L => u.has(L)),
        w = i.has(v.id),
        E = !w && o.has(v.id),
        x = p.has(v.id),
        A = dIl(b),
        M = !E && !w && (A.length > 0 || x),
        D = w ? "ignored" : E ? "complete" : M ? "blocked" : "ready";
      return [v.id, {
        taskId: v.id,
        status: D,
        isInCycle: x,
        blockedByTaskIds: A,
        missingDependencyIds: y
      }];
    }));
  return {
    edges: Imf(e),
    cycles: h,
    missingDependencyIds: l,
    completedTaskIds: a,
    byTaskId: g
  };
}
var Rmf = W({
  "projectDependencyGraph.js"() {
    "use strict";

    I(), lIl(), HCs();
  }
});
function Mmf(e, t, n) {
  const i = e.config.view.groupBy;
  return dDi(e).flatMap(r => {
    const s = e.cards[r];
    return s !== void 0 && (n === void 0 || n.has(r)) && Smf(s, i) === t ? [s] : [];
  });
}
function WCs(e, t) {
  return e.config.view.groupOrder.map(n => ({
    groupValue: n,
    ...Cmf(e, n),
    cards: Mmf(e, n, t)
  }));
}
function Dmf(e, t) {
  const {
    groupBy: n,
    groupSourcePropertyId: i
  } = e.config.view;
  return e.config.propertyDefinitions.filter(r => r.id !== n && r.id !== i).flatMap(r => {
    const s = t.properties[r.id];
    return Tmf(s) ? [] : [{
      definition: r,
      value: s
    }];
  });
}
var GCs = W({
  "projectTaskSections.js"() {
    "use strict";

    I(), lIl(), HCs();
  }
});
import { jsx as Pmf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Lmf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function iTn(e) {
  const t = Lmf(13),
    {
      children: n,
      tone: i,
      variant: r,
      marker: s,
      as: o,
      rootStyle: a,
      "aria-hidden": c
    } = e,
    l = r === void 0 ? "icon" : r,
    u = s === void 0 ? "tone" : s,
    h = o === void 0 ? "span" : o,
    p = l === "surface" ? pIl : hIl;
  let g;
  t[0] !== u || t[1] !== i ? (g = Nmf(u, i), t[0] = u, t[1] = i, t[2] = g) : g = t[2];
  let f;
  t[3] !== a || t[4] !== i || t[5] !== p ? (f = Pn(p[i], a), t[3] = a, t[4] = i, t[5] = p, t[6] = f) : f = t[6];
  let v;
  return t[7] !== h || t[8] !== c || t[9] !== n || t[10] !== g || t[11] !== f ? (v = Pmf(h, {
    ...g,
    "aria-hidden": c,
    ...f,
    children: n
  }), t[7] = h, t[8] = c, t[9] = n, t[10] = g, t[11] = f, t[12] = v) : v = t[12], v;
}
function Nmf(e, t) {
  switch (e) {
    case "agent-role-tone":
      return {
        "data-agent-role-tone": t
      };
    case "phase-tone":
      return {
        "data-phase-tone": t
      };
    case "tone":
      return {
        "data-tone": t
      };
  }
}
var hIl,
  pIl,
  hDi = W({
    "ProjectTone.js"() {
      "use strict";

      I(), Ac(), hIl = {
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
      }, pIl = {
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
      };
    }
  });
function uX() {
  return typeof navigator < "u" && /Mac|iPod|iPhone|iPad/.test(navigator.platform);
}
var ODe = W({
  "platform.js"() {
    "use strict";

    I();
  }
});
function Omf(e) {
  const t = [];
  let n = -1;
  for (; ++n < e.length;) t[n] = G4t(e[n]);
  return pDi(i);
  function i(...r) {
    let s = -1;
    for (; ++s < t.length;) if (t[s].apply(this, r)) return !0;
    return !1;
  }
}
function Fmf(e) {
  const t = e;
  return pDi(n);
  function n(i) {
    const r = i;
    let s;
    for (s in e) if (r[s] !== t[s]) return !1;
    return !0;
  }
}
function Bmf(e) {
  return pDi(t);
  function t(n) {
    return n && n.type === e;
  }
}
function pDi(e) {
  return t;
  function t(n, i, r) {
    return !!($mf(n) && e.call(this, n, typeof i == "number" ? i : void 0, r || void 0));
  }
}
function Umf() {
  return !0;
}
function $mf(e) {
  return e !== null && typeof e == "object" && "type" in e;
}
var G4t,
  mDi = W({
    "index.js"() {
      I(), G4t = (function (e) {
        if (e == null) return Umf;
        if (typeof e == "function") return pDi(e);
        if (typeof e == "object") return Array.isArray(e) ? Omf(e) : Fmf(e);
        if (typeof e == "string") return Bmf(e);
        throw new Error("Expected function, string, or object as test");
      });
    }
  });
function q$w(e) {
  return e;
}
var Hmf = W({
  "color.js"() {
    I();
  }
});
function rTn(e, t, n, i) {
  let r;
  typeof t == "function" && typeof n != "function" ? (i = n, n = t) : r = t;
  const s = G4t(r),
    o = i ? -1 : 1;
  a(e, void 0, [])();
  function a(c, l, u) {
    const h = c && typeof c == "object" ? c : {};
    if (typeof h.type == "string") {
      const g = typeof h.tagName == "string" ? h.tagName : typeof h.name == "string" ? h.name : void 0;
      Object.defineProperty(p, "name", {
        value: "node (" + (c.type + (g ? "<" + g + ">" : "")) + ")"
      });
    }
    return p;
    function p() {
      let g = jCs,
        f,
        v,
        b;
      if ((!t || s(c, l, u[u.length - 1] || void 0)) && (g = Wmf(n(c, u)), g[0] === gDi)) return g;
      if ("children" in c && c.children) {
        const y = c;
        if (y.children && g[0] !== m4e) for (v = (i ? y.children.length : -1) + o, b = u.concat(y); v > -1 && v < y.children.length;) {
          const w = y.children[v];
          if (f = a(w, v, b)(), f[0] === gDi) return f;
          v = typeof f[1] == "number" ? f[1] : v + o;
        }
      }
      return g;
    }
  }
}
function Wmf(e) {
  return Array.isArray(e) ? e : typeof e == "number" ? [j4t, e] : e == null ? jCs : [e];
}
var jCs,
  j4t,
  gDi,
  m4e,
  V4t = W({
    "index.js"() {
      I(), Hmf(), mDi(), jCs = [], j4t = !0, gDi = !1, m4e = "skip";
    }
  });
function W0e(e, t, n, i) {
  let r, s, o;
  typeof t == "function" && typeof n != "function" ? (s = void 0, o = t, r = n) : (s = t, o = n, r = i), rTn(e, s, a, r);
  function a(c, l) {
    const u = l[l.length - 1],
      h = u ? u.children.indexOf(c) : void 0;
    return o(c, h, u);
  }
}
var sTn = W({
  "index.js"() {
    I(), V4t();
  }
});
function Gmf({
  defaultOrigin: e = "",
  allowedLinkPrefixes: t = [],
  allowedImagePrefixes: n = [],
  allowDataImages: i = !1,
  allowedProtocols: r = [],
  blockedImageClass: s = "inline-block bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400 px-3 py-1 rounded text-sm",
  blockedLinkClass: o = "text-gray-500",
  linkBlockPolicy: a = ubt.indicator,
  imageBlockPolicy: c = ubt.indicator
}) {
  const l = t.length && !t.every(h => h === "*"),
    u = n.length && !n.every(h => h === "*");
  if (!e && (l || u)) throw new Error("defaultOrigin is required when allowedLinkPrefixes or allowedImagePrefixes are provided");
  return h => {
    const p = bIl(e, t, n, i, r, s, o, a, c);
    fIl(h), W0e(h, p);
  };
}
function mIl(e, t) {
  if (typeof e != "string") return null;
  try {
    return new URL(e);
  } catch {
    if (t) try {
      return new URL(e, t);
    } catch {
      return null;
    }
    if (e.startsWith("/") || e.startsWith("./") || e.startsWith("../")) try {
      return new URL(e, "http://example.com");
    } catch {
      return null;
    }
    return null;
  }
}
function jmf(e) {
  return typeof e != "string" ? !1 : e.startsWith("/") || e.startsWith("./") || e.startsWith("../");
}
function gIl(e, t, n, i = !1, r = !1, s = []) {
  if (!e) return null;
  if (typeof e == "string" && e.startsWith("#") && !r) try {
    if (new URL(e, "http://example.com").hash === e) return e;
  } catch {}
  if (typeof e == "string" && e.startsWith("data:")) return r && i && e.startsWith("data:image/") ? e : null;
  if (typeof e == "string" && e.startsWith("blob:")) {
    try {
      if (new URL(e).protocol === "blob:" && e.length > 5) {
        const u = e.substring(5);
        if (u && u.length > 0 && u !== "invalid") return e;
      }
    } catch {
      return null;
    }
    return null;
  }
  const o = mIl(e, n);
  if (!o || _Il.has(o.protocol) || !(vIl.has(o.protocol) || s.includes(o.protocol) || s.includes("*"))) return null;
  if (o.protocol === "mailto:" || !o.protocol.match(/^https?:$/)) return o.href;
  const c = jmf(e);
  return o && t.some(l => {
    const u = mIl(l, n);
    return !u || u.origin !== o.origin ? !1 : o.href.startsWith(u.href);
  }) ? c ? o.pathname + o.search + o.hash : o.href : t.includes("*") ? o.protocol !== "https:" && o.protocol !== "http:" ? null : c ? o.pathname + o.search + o.hash : o.href : null;
}
function fIl(e) {
  if ("children" in e && Array.isArray(e.children)) {
    e.children = e.children.filter(t => t != null);
    for (const t of e.children) fIl(t);
  }
}
function Vmf(e, t, n) {
  return t === ubt.remove ? {
    type: "remove"
  } : t === ubt.textOnly ? {
    type: "replace",
    element: {
      type: "element",
      tagName: "span",
      properties: {},
      children: [...e.children]
    }
  } : {
    type: "replace",
    element: {
      type: "element",
      tagName: "span",
      properties: {
        title: "Blocked URL: " + String(e.properties.href),
        class: n
      },
      children: [...e.children, {
        type: "text",
        value: " [blocked]"
      }]
    }
  };
}
function qmf(e, t, n) {
  if (t === ubt.remove) return {
    type: "remove"
  };
  if (t === ubt.textOnly) {
    const i = String(e.properties.alt || "");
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
        value: "[Image blocked: " + String(e.properties.alt || "No description") + "]"
      }]
    }
  };
}
var ubt,
  vIl,
  _Il,
  fDi,
  bIl,
  zmf = W({
    "index.js"() {
      I(), sTn(), V4t(), ubt = {
        indicator: "indicator",
        textOnly: "text-only",
        remove: "remove"
      }, vIl = new Set(["https:", "http:", "irc:", "ircs:", "mailto:", "xmpp:", "blob:"]), _Il = new Set(["javascript:", "data:", "file:", "vbscript:"]), fDi = Symbol("node-seen"), bIl = (e, t, n, i, r, s, o, a, c) => {
        const l = (u, h, p) => {
          if (u.type !== "element" || u[fDi]) return j4t;
          if (u.tagName === "a") {
            const g = gIl(u.properties.href, t, e, !1, !1, r);
            if (g === null) {
              if (u[fDi] = !0, W0e(u, l), p && typeof h == "number") {
                const f = Vmf(u, a, o);
                if (f.type === "remove") return p.children.splice(h, 1), [m4e, h];
                p.children[h] = f.element;
              }
              return m4e;
            } else return u.properties.href = g, u.properties.target = "_blank", u.properties.rel = "noopener noreferrer", j4t;
          }
          if (u.tagName === "img") {
            const g = gIl(u.properties.src, n, e, i, !0, r);
            if (g === null) {
              if (u[fDi] = !0, W0e(u, l), p && typeof h == "number") {
                const f = qmf(u, c, s);
                if (f.type === "remove") return p.children.splice(h, 1), [m4e, h];
                p.children[h] = f.element;
              }
              return m4e;
            } else return u.properties.src = g, j4t;
          }
          return j4t;
        };
        return l;
      };
    }
  }),
  VCs,
  oTn,
  q4t,
  aTn,
  vDi,
  _Di,
  bDi,
  yDi,
  qCs,
  zCs,
  yIl = W({
    "types.js"() {
      I(), VCs = -1, oTn = 0, q4t = 1, aTn = 2, vDi = 3, _Di = 4, bDi = 5, yDi = 6, qCs = 7, zCs = 8;
    }
  }),
  KCs,
  SIl,
  YCs,
  Kmf = W({
    "deserialize.js"() {
      I(), yIl(), KCs = typeof self == "object" ? self : globalThis, SIl = (e, t) => {
        const n = (r, s) => (e.set(s, r), r),
          i = r => {
            if (e.has(r)) return e.get(r);
            const [s, o] = t[r];
            switch (s) {
              case oTn:
              case VCs:
                return n(o, r);
              case q4t:
                {
                  const a = n([], r);
                  for (const c of o) a.push(i(c));
                  return a;
                }
              case aTn:
                {
                  const a = n({}, r);
                  for (const [c, l] of o) a[i(c)] = i(l);
                  return a;
                }
              case vDi:
                return n(new Date(o), r);
              case _Di:
                {
                  const {
                    source: a,
                    flags: c
                  } = o;
                  return n(new RegExp(a, c), r);
                }
              case bDi:
                {
                  const a = n(new Map(), r);
                  for (const [c, l] of o) a.set(i(c), i(l));
                  return a;
                }
              case yDi:
                {
                  const a = n(new Set(), r);
                  for (const c of o) a.add(i(c));
                  return a;
                }
              case qCs:
                {
                  const {
                    name: a,
                    message: c
                  } = o;
                  return n(new KCs[a](c), r);
                }
              case zCs:
                return n(BigInt(o), r);
              case "BigInt":
                return n(Object(BigInt(o)), r);
              case "ArrayBuffer":
                return n(new Uint8Array(o).buffer, o);
              case "DataView":
                {
                  const {
                    buffer: a
                  } = new Uint8Array(o);
                  return n(new DataView(a), o);
                }
            }
            return n(new KCs[s](o), r);
          };
        return i;
      }, YCs = e => SIl(new Map(), e)(0);
    }
  }),
  dbt,
  kIl,
  wIl,
  z4t,
  cTn,
  CIl,
  XCs,
  Ymf = W({
    "serialize.js"() {
      I(), yIl(), dbt = "", {
        toString: kIl
      } = {}, {
        keys: wIl
      } = Object, z4t = e => {
        const t = typeof e;
        if (t !== "object" || !e) return [oTn, t];
        const n = kIl.call(e).slice(8, -1);
        switch (n) {
          case "Array":
            return [q4t, dbt];
          case "Object":
            return [aTn, dbt];
          case "Date":
            return [vDi, dbt];
          case "RegExp":
            return [_Di, dbt];
          case "Map":
            return [bDi, dbt];
          case "Set":
            return [yDi, dbt];
          case "DataView":
            return [q4t, n];
        }
        return n.includes("Array") ? [q4t, n] : n.includes("Error") ? [qCs, n] : [aTn, n];
      }, cTn = ([e, t]) => e === oTn && (t === "function" || t === "symbol"), CIl = (e, t, n, i) => {
        const r = (o, a) => {
            const c = i.push(o) - 1;
            return n.set(a, c), c;
          },
          s = o => {
            if (n.has(o)) return n.get(o);
            let [a, c] = z4t(o);
            switch (a) {
              case oTn:
                {
                  let u = o;
                  switch (c) {
                    case "bigint":
                      a = zCs, u = o.toString();
                      break;
                    case "function":
                    case "symbol":
                      if (e) throw new TypeError("unable to serialize " + c);
                      u = null;
                      break;
                    case "undefined":
                      return r([VCs], o);
                  }
                  return r([a, u], o);
                }
              case q4t:
                {
                  if (c) {
                    let p = o;
                    return c === "DataView" ? p = new Uint8Array(o.buffer) : c === "ArrayBuffer" && (p = new Uint8Array(o)), r([c, [...p]], o);
                  }
                  const u = [],
                    h = r([a, u], o);
                  for (const p of o) u.push(s(p));
                  return h;
                }
              case aTn:
                {
                  if (c) switch (c) {
                    case "BigInt":
                      return r([c, o.toString()], o);
                    case "Boolean":
                    case "Number":
                    case "String":
                      return r([c, o.valueOf()], o);
                  }
                  if (t && "toJSON" in o) return s(o.toJSON());
                  const u = [],
                    h = r([a, u], o);
                  for (const p of wIl(o)) (e || !cTn(z4t(o[p]))) && u.push([s(p), s(o[p])]);
                  return h;
                }
              case vDi:
                return r([a, o.toISOString()], o);
              case _Di:
                {
                  const {
                    source: u,
                    flags: h
                  } = o;
                  return r([a, {
                    source: u,
                    flags: h
                  }], o);
                }
              case bDi:
                {
                  const u = [],
                    h = r([a, u], o);
                  for (const [p, g] of o) (e || !(cTn(z4t(p)) || cTn(z4t(g)))) && u.push([s(p), s(g)]);
                  return h;
                }
              case yDi:
                {
                  const u = [],
                    h = r([a, u], o);
                  for (const p of o) (e || !cTn(z4t(p))) && u.push(s(p));
                  return h;
                }
            }
            const {
              message: l
            } = o;
            return r([a, {
              name: c,
              message: l
            }], o);
          };
        return s;
      }, XCs = (e, {
        json: t,
        lossy: n
      } = {}) => {
        const i = [];
        return CIl(!(t || n), !!t, new Map(), i)(e), i;
      };
    }
  }),
  VZe,
  SDi = W({
    "index.js"() {
      I(), Kmf(), Ymf(), VZe = typeof structuredClone == "function" ? (e, t) => t && ("json" in t || "lossy" in t) ? YCs(XCs(e, t)) : structuredClone(e) : (e, t) => YCs(XCs(e, t));
    }
  });
function z$w() {}