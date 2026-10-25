var VENN_NAME_CLAMP = {
    display: "-webkit-box",
    WebkitBoxOrient: "vertical",
    WebkitLineClamp: VENN_NAME_MAX_LINES,
    overflow: "hidden",
    textOverflow: "ellipsis"
  },
  VENN_LINE_CLAMP = {
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis"
  };
function findBackEdges(e, n, t) {
  const a = new Map();
  for (const n of e) a.set(n, []);
  for (let e = 0; e < n.length; e++) {
    const r = n[e];
    t.has(r.from) && t.has(r.to) && a.get(r.from).push({
      to: r.to,
      idx: e
    });
  }
  const r = new Map();
  for (const n of e) r.set(n, 0);
  const i = new Set();
  function s(e) {
    r.set(e, 1);
    for (const {
      to: n,
      idx: t
    } of a.get(e) ?? []) {
      const e = r.get(n);
      1 === e ? i.add(t) : 0 === e && s(n);
    }
    r.set(e, 2);
  }
  for (const n of e) 0 === r.get(n) && s(n);
  return i;
}
markBlockKind(Matrix2x2, "chart"), markBlockKind(Venn, "chart"), markChartCard(Matrix2x2), markChartCard(Venn);
var DEFAULT_NODE_W = 160,
  DEFAULT_NODE_H = 40,
  DEFAULT_RANK_GAP = 64,
  DEFAULT_NODE_GAP = 48,
  DEFAULT_PAD = 24;
function computeDAGLayout(e) {
  const {
      nodes: n = [],
      edges: t = [],
      direction: a = "vertical",
      nodeWidth: r = DEFAULT_NODE_W,
      nodeHeight: i = DEFAULT_NODE_H,
      rankGap: s = DEFAULT_RANK_GAP,
      nodeGap: o = DEFAULT_NODE_GAP,
      padding: l = DEFAULT_PAD
    } = e,
    c = "horizontal" === a,
    u = n.map(e => e.id),
    m = new Set(u),
    d = findBackEdges(u, t, m),
    p = new Map(),
    b = new Map();
  for (const e of u) p.set(e, []), b.set(e, 0);
  for (let e = 0; e < t.length; e++) {
    if (d.has(e)) continue;
    const n = t[e];
    m.has(n.from) && m.has(n.to) && (p.get(n.from).push(n.to), b.set(n.to, (b.get(n.to) ?? 0) + 1));
  }
  const g = new Map(),
    h = [];
  for (const e of u) 0 === (b.get(e) ?? 0) && (g.set(e, 0), h.push(e));
  0 === h.length && n.length > 0 && (g.set(u[0], 0), h.push(u[0]));
  let f = 0;
  for (; f < h.length;) {
    const e = h[f++],
      n = g.get(e);
    for (const t of p.get(e) ?? []) {
      const e = g.get(t);
      (void 0 === e || n + 1 > e) && (g.set(t, n + 1), h.push(t));
    }
  }
  for (const e of u) g.has(e) || g.set(e, 0);
  const _ = new Map();
  for (const e of u) {
    const n = g.get(e);
    _.has(n) || _.set(n, []), _.get(n).push(e);
  }
  const y = Math.max(...g.values(), 0),
    x = [],
    k = new Map();
  let $ = l;
  for (let e = 0; e <= y; e++) {
    const n = _.get(e) ?? [];
    for (let t = 0; t < n.length; t++) {
      const a = {
        id: n[t],
        rank: e,
        order: t,
        x: c ? $ : l + t * (r + o),
        y: c ? l + t * (i + o) : $
      };
      x.push(a), k.set(a.id, a);
    }
    $ += (c ? r : i) + s;
  }
  const w = new Map();
  for (let e = 0; e <= y; e++) {
    const n = (_.get(e) ?? []).length,
      t = c ? n * i + (n - 1) * o : n * r + (n - 1) * o;
    w.set(e, t);
  }
  const v = Math.max(...w.values(), 0);
  for (const e of x) {
    const n = (v - (w.get(e.rank) ?? 0)) / 2;
    c ? e.y += n : e.x += n;
  }
  const j = [];
  for (let e = 0; e <= y; e++) {
    const n = _.get(e) ?? [];
    if (0 === n.length) continue;
    const t = n.map(e => k.get(e)),
      a = Math.min(...t.map(e => e.x)),
      s = Math.min(...t.map(e => e.y)),
      o = Math.max(...t.map(e => e.x + r)),
      l = Math.max(...t.map(e => e.y + i));
    j.push({
      rank: e,
      x: a,
      y: s,
      width: o - a,
      height: l - s,
      nodeIds: n
    });
  }
  const C = [];
  for (let e = 0; e < t.length; e++) {
    const n = t[e],
      a = k.get(n.from),
      s = k.get(n.to);
    if (!a || !s) continue;
    const o = d.has(e),
      l = computeAnchors(a, s, r, i, c, o);
    C.push({
      from: n.from,
      to: n.to,
      ...l,
      isBackEdge: o
    });
  }
  const E = x.map(e => e.x + r),
    S = x.map(e => e.y + i);
  return {
    nodes: x,
    edges: C,
    ranks: j,
    direction: a,
    width: Math.max(...E, 0) + l,
    height: Math.max(...S, 0) + l
  };
}
function computeAnchors(e, n, t, a, r, i) {
  if (r) {
    const r = n.x >= e.x + t,
      s = e.x >= n.x + t;
    return r || i && !s ? {
      sourceX: e.x + t,
      sourceY: e.y + a / 2,
      targetX: n.x,
      targetY: n.y + a / 2
    } : s || i ? {
      sourceX: e.x,
      sourceY: e.y + a / 2,
      targetX: n.x + t,
      targetY: n.y + a / 2
    } : {
      sourceX: e.x + t / 2,
      sourceY: e.y + (n.y > e.y ? a : 0),
      targetX: n.x + t / 2,
      targetY: n.y + (n.y > e.y ? 0 : a)
    };
  }
  const s = n.y >= e.y + a,
    o = e.y >= n.y + a;
  return s || i && !o ? {
    sourceX: e.x + t / 2,
    sourceY: e.y + a,
    targetX: n.x + t / 2,
    targetY: n.y
  } : o || i ? {
    sourceX: e.x + t / 2,
    sourceY: e.y,
    targetX: n.x + t / 2,
    targetY: n.y + a
  } : {
    sourceX: e.x + (n.x > e.x ? t : 0),
    sourceY: e.y + a / 2,
    targetX: n.x + (n.x > e.x ? 0 : t),
    targetY: n.y + a / 2
  };
}
function computeDAGLayout2(e) {
  return computeDAGLayout(e);
}
var import_jsx_runtime13 = __toESM(require_jsx_runtime(), 1),
  import_react14 = __toESM(require_react(), 1),
  NODE_RADIUS = 10,
  NODE_BORDER = 1,
  NODE_PAD_Y = 8,
  NODE_PAD_X = 12,
  CARD_PAD_LEFT = 8,
  NODE_GAP_X = 10,
  ACCENT_WIDTH = 3,
  ACCENT_RADIUS = 1.5,
  CARD_TEXT_GAP = 2,
  CARD_MIN_WIDTH = 156,
  CARD_MAX_WIDTH = 240,
  AVATAR_SIZE = 28,
  AVATAR_INITIALS_PX = 10,
  AVATAR_INITIALS_LINE_PX = 16,
  DECISION_HEIGHT = 88,
  DECISION_MIN_WIDTH = 94,
  DECISION_PAD_X = 4,
  DECISION_CORNER = 6.5,
  EDGE_WIDTH = 1.5,
  ARROW_BACK = 5.95,
  ARROW_SIDE = 5.35,
  DASH = "4 3",
  CLEARANCE = 8,
  ELBOW = 8,
  LABEL_GAP = 8,
  LABEL_LINE_PX2 = 16;
function text(e) {
  return "string" == typeof e ? e : null == e ? "" : String(e);
}
function edgeText(e, n) {
  const t = text(e).trim(),
    a = text(n).trim();
  if ("" !== t || "" !== a) return "" === a ? {
    label: t
  } : {
    label: t,
    detail: a
  };
}
function initials(e) {
  const n = text(e.avatar).trim();
  return "" !== n ? n.slice(0, 3) : text(e.label).split(/\s+/).filter(e => "" !== e).slice(0, 2).map(e => e[0]?.toUpperCase() ?? "").join("");
}
function styleOf(e) {
  switch (e.kind) {
    case "decision":
      return "decision";
    case "terminal":
      return "terminal";
    case "person":
      return "person";
    default:
      return "" !== text(e.detail).trim() || "number" == typeof e.series ? "card" : "step";
  }
}
function measure(e) {
  const n = styleOf(e),
    t = text(e.label),
    a = text(e.detail).trim(),
    r = estimateTextWidth(t, 14),
    i = "" === a ? 0 : estimateTextWidth(a, 12),
    s = 2 * NODE_BORDER,
    o = "" === a ? 0 : CARD_TEXT_GAP + LABEL_LINE_PX2;
  switch (n) {
    case "card":
      {
        const t = CARD_PAD_LEFT + ACCENT_WIDTH + NODE_GAP_X + Math.max(r, i) + NODE_PAD_X + s;
        return {
          node: e,
          style: n,
          width: Math.min(CARD_MAX_WIDTH, Math.max(CARD_MIN_WIDTH, Math.ceil(t))),
          height: 2 * NODE_PAD_Y + 20 + o + s
        };
      }
    case "person":
      {
        const t = Math.max(r, i);
        return {
          node: e,
          style: n,
          width: Math.ceil(2 * NODE_PAD_X + AVATAR_SIZE + NODE_GAP_X + t + s),
          height: 2 * NODE_PAD_Y + Math.max(AVATAR_SIZE, 20 + ("" === a ? 0 : LABEL_LINE_PX2)) + s
        };
      }
    case "decision":
      return {
        node: e,
        style: n,
        width: Math.max(DECISION_MIN_WIDTH, Math.ceil(1.3 * r) + 2 * DECISION_PAD_X),
        height: DECISION_HEIGHT
      };
    default:
      return {
        node: e,
        style: n,
        width: Math.ceil(2 * NODE_PAD_X + r + s),
        height: 2 * NODE_PAD_Y + 20 + s
      };
  }
}
var NODE_GAP = 48,
  LEAF_GAP = 16,
  RANK_GAP_BUS = 72,
  RANK_GAP_ARROW = 40,
  LOOP_LANE = 24;
function clean(e, n) {
  const t = new Set(),
    a = new Set(),
    r = [];
  for (const n of Array.isArray(e) ? e : []) {
    if (null === n || "object" != typeof n) continue;
    const e = text(n.id);
    "" === e || t.has(e) || (t.add(e), "decision" === n.kind && a.add(e), r.push({
      ...n,
      id: e
    }));
  }
  const i = new Map(),
    s = [];
  for (const e of Array.isArray(n) ? n : []) {
    if (null === e || "object" != typeof e) continue;
    const n = text(e.from),
      r = text(e.to);
    if (!t.has(n) || !t.has(r) || n === r) continue;
    const o = edgeText(e.label, e.detail),
      l = `${n}\0${r}`,
      c = `${r}\0${n}`;
    if (i.has(l)) continue;
    const u = i.get(c);
    void 0 === u || a.has(n) || a.has(r) ? (i.set(l, {
      from: n,
      to: r,
      dashed: !0 === e.dashed,
      label: o,
      twoWay: !1
    }), s.push(l)) : i.set(c, {
      ...u,
      twoWay: !0,
      dashed: u.dashed && !0 === e.dashed,
      reverseLabel: u.reverseLabel ?? o
    });
  }
  return {
    nodes: r,
    edges: s.map(e => i.get(e))
  };
}
function crosses(e, n, t, a) {
  const r = n.m - e.m,
    i = n.c - e.c;
  let s = 0,
    o = 1;
  const l = (e, n) => {
    if (0 === e) return n >= 0;
    const t = n / e;
    if (e < 0) {
      if (t > o) return !1;
      s = Math.max(s, t);
    } else {
      if (t < s) return !1;
      o = Math.min(o, t);
    }
    return !0;
  };
  return l(-r, e.m - (t.m0 - a)) && l(r, t.m1 + a - e.m) && l(-i, e.c - (t.c0 - a)) && l(i, t.c1 + a - e.c) && s <= o;
}
function labelSize(e) {
  return {
    width: Math.ceil(Math.max(estimateTextWidth(e.label, 12), void 0 === e.detail ? 0 : estimateTextWidth(e.detail, 12))),
    height: void 0 === e.detail ? LABEL_LINE_PX2 : 2 * LABEL_LINE_PX2
  };
}
function layoutDiagram(e, n, t, a = {}) {
  const {
    nodes: r,
    edges: i
  } = clean(e, n);
  if (0 === r.length) return;
  const s = "horizontal" === t,
    o = !0 === a.stacked && !s,
    l = new Map();
  for (const e of r) l.set(e.id, measure(e));
  const c = Math.max(0, ...[...l.values()].filter(e => "card" === e.style).map(e => e.width));
  for (const [e, n] of l) "card" === n.style && l.set(e, {
    ...n,
    width: c
  });
  const u = e => s ? e.width : e.height,
    m = e => s ? e.height : e.width,
    d = Math.max(...[...l.values()].map(u)),
    p = Math.max(...[...l.values()].map(m)),
    b = computeDAGLayout2({
      nodes: r,
      edges: i,
      direction: t,
      nodeWidth: s ? d : p,
      nodeHeight: s ? p : d,
      nodeGap: NODE_GAP,
      padding: 0
    }),
    g = new Map(b.nodes.map(e => [e.id, s ? e.y : e.x])),
    h = [...b.nodes].sort((e, n) => e.rank - n.rank || (g.get(e.id) ?? 0) - (g.get(n.id) ?? 0)),
    f = new Map(o ? h.map((e, n) => [e.id, n]) : b.nodes.map(e => [e.id, e.rank])),
    _ = new Set(b.edges.filter(e => e.isBackEdge).map(e => `${e.from}\0${e.to}`)),
    y = new Map(),
    x = new Map();
  for (const e of r) y.set(e.id, []), x.set(e.id, 0);
  for (const e of i) _.has(`${e.from}\0${e.to}`) || (y.get(e.from).push(e.to), x.set(e.to, (x.get(e.to) ?? 0) + 1));
  const k = [...x.values()].every(e => e <= 1),
    $ = [...y.values()].some(e => e.length > 1),
    w = r.some(e => "person" === e.kind),
    v = i.every(e => void 0 === e.label && void 0 === e.reverseLabel && !e.dashed && !e.twoWay),
    j = r.every(e => "decision" !== e.kind && "terminal" !== e.kind),
    C = k && 0 === _.size && i.length > 0 && v && j && ($ || w),
    E = C && !o,
    S = new Map();
  if (o) for (const e of r) S.set(e.id, (p - m(l.get(e.id))) / 2);else if (k) {
    const e = (n, t) => {
        S.set(n, (S.get(n) ?? 0) + t);
        for (const a of y.get(n) ?? []) e(a, t);
      },
      n = (t, a) => {
        const r = l.get(t),
          i = y.get(t) ?? [];
        if (0 === i.length) return S.set(t, a), m(r);
        let s = a;
        i.forEach((e, t) => {
          s += n(e, s);
          const a = i[t + 1];
          if (void 0 !== a) {
            const n = 0 === (y.get(e) ?? []).length && 0 === (y.get(a) ?? []).length;
            s += E && n ? LEAF_GAP : NODE_GAP;
          }
        });
        const o = s - a,
          c = m(r);
        if (c > o) {
          S.set(t, a);
          for (const n of i) e(n, (c - o) / 2);
          return c;
        }
        const u = i[0],
          d = i[i.length - 1],
          p = e => S.get(e) + m(l.get(e)) / 2,
          b = "decision" === r.node.kind ? p(u) : (p(u) + p(d)) / 2,
          g = Math.max(a, b - c / 2);
        return S.set(t, g), Math.max(o, g + c - a);
      };
    let t = 0;
    const a = r.filter(e => 0 === (x.get(e.id) ?? 0));
    for (const e of a.length > 0 ? a : [r[0]]) t += n(e.id, t) + NODE_GAP;
    for (const e of r) S.has(e.id) || (S.set(e.id, t), t += m(l.get(e.id)) + NODE_GAP);
  } else for (const e of r) {
    const n = g.get(e.id) ?? 0;
    S.set(e.id, n + (p - m(l.get(e.id))) / 2);
  }
  let A = E ? RANK_GAP_BUS : RANK_GAP_ARROW;
  for (const e of i) if (!_.has(`${e.from}\0${e.to}`)) for (const n of [e.label, e.reverseLabel]) if (void 0 !== n) {
    const e = labelSize(n);
    A = Math.max(A, (s ? e.width : e.height) + 2 * CLEARANCE);
  }
  const N = (e, n) => s ? {
      x: e,
      y: n
    } : {
      x: n,
      y: e
    },
    T = e => {
      const n = [];
      for (const e of r) {
        const t = f.get(e.id) ?? 0;
        n[t] = Math.max(n[t] ?? 0, u(l.get(e.id)));
      }
      const t = [];
      let a = 0;
      for (let r = 0; r < n.length; r++) t[r] = a, a += (n[r] ?? 0) + e;
      const c = new Map();
      for (const e of r) {
        const a = l.get(e.id),
          r = f.get(e.id) ?? 0,
          i = (t[r] ?? 0) + ((n[r] ?? 0) - u(a)) / 2,
          s = S.get(e.id) ?? 0;
        c.set(e.id, {
          m0: i,
          m1: i + u(a),
          c0: s,
          c1: s + m(a),
          mc: i + u(a) / 2,
          cc: s + m(a) / 2
        });
      }
      const d = Math.min(...[...c.values()].map(e => e.c0)),
        p = [],
        b = [],
        g = new Set();
      if (E) for (const e of r) {
        const n = y.get(e.id) ?? [];
        if (0 === n.length) continue;
        const t = c.get(e.id),
          a = n.map(e => c.get(e)).sort((e, n) => e.cc - n.cc),
          r = (t.m1 + Math.min(...a.map(e => e.m0))) / 2,
          i = a[0],
          s = a[a.length - 1];
        if (1 === a.length) {
          const e = i,
            n = Math.abs(e.cc - t.cc) < .5 ? [N(t.m1 + CLEARANCE, t.cc), N(e.m0 - CLEARANCE, e.cc)] : [N(t.m1 + CLEARANCE, t.cc), N(r, t.cc), N(r, e.cc), N(e.m0 - CLEARANCE, e.cc)];
          b.push([n]);
          continue;
        }
        const o = [[N(t.m1 + CLEARANCE, t.cc), N(r, t.cc)], [N(i.m0 - CLEARANCE, i.cc), N(r, i.cc), N(r, s.cc), N(s.m0 - CLEARANCE, s.cc)]];
        for (const e of a.slice(1, -1)) o.push([N(r, e.cc), N(e.m0 - CLEARANCE, e.cc)]);
        b.push(o);
      } else {
        const a = a => (t[a] ?? 0) + (n[a] ?? 0) + e / 2,
          l = n => (t[n] ?? 0) - e / 2,
          u = (e, n, t, a) => {
            const i = r.filter(t => {
              const a = f.get(t.id) ?? 0;
              return a >= e && a <= n;
            }).map(e => c.get(e.id));
            return a ? Math.min(...i.map(e => e.c0)) - t : Math.max(...i.map(e => e.c1)) + t;
          },
          m = new Set(),
          d = [],
          b = new Map(),
          h = (e, n) => `${e}\0${n ? "low" : "high"}`,
          y = (e, n, t) => d.filter(a => a.low === t && a.lo <= n && a.hi >= e).length,
          x = (e, n, t) => {
            const a = [t, !t];
            if (!o) return a;
            const r = a.filter(t => !m.has(h(e, t)) && !m.has(h(n, t)));
            return [...r, ...a.filter(e => !r.includes(e))];
          },
          k = (e, n) => {
            const t = i.filter(n => n.from === e).map(e => f.get(e.to) ?? 0);
            return [Math.min(n, ...t), Math.max(n, ...t)];
          };
        for (const e of i) {
          const n = c.get(e.from),
            t = c.get(e.to),
            r = f.get(e.from) ?? 0,
            i = f.get(e.to) ?? 0,
            $ = _.has(`${e.from}\0${e.to}`),
            w = [...c.entries()].filter(([n]) => n !== e.from && n !== e.to).map(([, e]) => e),
            v = e => e.every((n, t) => t === e.length - 1 || w.every(a => !crosses(n, e[t + 1], a, CLEARANCE - 1))),
            j = Math.max(LOOP_LANE, ...[e.label, e.reverseLabel].filter(e => void 0 !== e).map(e => (s ? labelSize(e).height : labelSize(e).width) + 2 * LABEL_GAP)),
            E = (e, a) => [{
              m: n.mc,
              c: e ? n.c0 - CLEARANCE : n.c1 + CLEARANCE
            }, {
              m: n.mc,
              c: a
            }, {
              m: t.mc,
              c: a
            }, {
              m: t.mc,
              c: e ? t.c0 - CLEARANCE : t.c1 + CLEARANCE
            }],
            S = n => {
              const t = b.get(e.from);
              if (void 0 !== t) return m.add(h(e.to, t.low)), E(t.low, t.c);
              const [a, s] = o && C ? k(e.from, r) : [Math.min(r, i), Math.max(r, i)],
                l = x(e.from, e.to, n).map(e => ({
                  low: e,
                  lo: a,
                  hi: s,
                  c: u(a, s, j + y(a, s, e) * LOOP_LANE, e)
                })),
                c = l.map(e => E(e.low, e.c)),
                p = Math.max(0, c.findIndex(v)),
                f = l[p];
              return o && (y(a, s, f.low) > 0 && g.add(`${e.from}\0${e.to}`), m.add(h(e.from, f.low)), m.add(h(e.to, f.low)), d.push(f), C && b.set(e.from, f)), c[p];
            };
          let A;
          if (o && i > r + 1) A = S(!0);else if (t.m0 >= n.m1) {
            const e = {
                m: n.m1 + CLEARANCE,
                c: n.cc
              },
              o = {
                m: t.m0 - CLEARANCE,
                c: t.cc
              },
              c = Math.abs(n.cc - t.cc) < .5,
              m = [];
            if (i === r + 1 || c) {
              const a = (n.c1 - n.c0) / 2 + CLEARANCE + ELBOW;
              !s || Math.abs(n.cc - t.cc) < a ? m.push([e, o]) : m.push([{
                m: n.mc,
                c: t.cc > n.cc ? n.c1 + CLEARANCE : n.c0 - CLEARANCE
              }, {
                m: n.mc,
                c: t.cc
              }, o]);
            }
            const d = a(r),
              p = l(i);
            c || m.push([e, {
              m: d,
              c: n.cc
            }, {
              m: d,
              c: t.cc
            }, o]);
            const b = u(r, i, 0, !0) + u(r, i, 0, !1),
              g = n.cc + t.cc <= b;
            for (const a of [g, !g]) {
              const s = u(r, i, j, a);
              m.push([e, {
                m: d,
                c: n.cc
              }, {
                m: d,
                c: s
              }, {
                m: p,
                c: s
              }, {
                m: p,
                c: t.cc
              }, o]);
            }
            A = m.find(v) ?? m[m.length - 2];
          } else if (t.m1 <= n.m0) A = S(n.cc <= t.cc);else {
            const e = t.cc > n.cc;
            A = [{
              m: n.mc,
              c: e ? n.c1 + CLEARANCE : n.c0 - CLEARANCE
            }, {
              m: t.mc,
              c: e ? t.c0 - CLEARANCE : t.c1 + CLEARANCE
            }];
          }
          const T = A.filter((e, n) => 0 === n || Math.abs(e.m - A[n - 1].m) + Math.abs(e.c - A[n - 1].c) > .5).map(e => N(e.m, e.c));
          p.push({
            key: `${e.from}\0${e.to}`,
            points: T,
            dashed: e.dashed,
            headAtEnd: !C,
            headAtStart: e.twoWay,
            isBack: $,
            label: e.label,
            reverseLabel: e.reverseLabel
          });
        }
      }
      const h = [],
        x = new Map(),
        k = new Map();
      for (const e of i) x.set(e.from, (x.get(e.from) ?? 0) + 1), k.set(e.to, (k.get(e.to) ?? 0) + 1);
      const $ = [...c.values()],
        w = N((Math.min(...$.map(e => e.m0)) + Math.max(...$.map(e => e.m1))) / 2, (d + Math.max(...$.map(e => e.c1))) / 2);
      for (const e of p) {
        if (void 0 === e.label && void 0 === e.reverseLabel) continue;
        let a = 0,
          r = -1;
        for (let n = 0; n < e.points.length - 1; n++) {
          const t = Math.hypot(e.points[n + 1].x - e.points[n].x, e.points[n + 1].y - e.points[n].y);
          t > r && (r = t, a = n);
        }
        const i = e.points[a],
          l = e.points[a + 1] ?? i,
          u = {
            x: (i.x + l.x) / 2,
            y: (i.y + l.y) / 2
          },
          m = l.x - i.x,
          d = l.y - i.y,
          p = s ? u.x : u.y,
          b = !n.some((e, n) => p >= (t[n] ?? 0) && p <= (t[n] ?? 0) + e),
          f = (n, t, a) => {
            const r = labelSize(n);
            if (Math.abs(m) < .5) {
              let i = 1 === t;
              (e.isBack || o) && (i = 1 === t ? u.x > w.x : u.x <= w.x, g.has(e.key) && (i = !i)), h.push({
                key: a,
                text: n,
                x: i ? u.x - LABEL_GAP - r.width : u.x + LABEL_GAP,
                y: u.y - r.height / 2,
                ...r,
                inGap: b,
                align: i ? "right" : "left"
              });
            } else if (Math.abs(d) < .5) h.push({
              key: a,
              text: n,
              x: u.x - r.width / 2,
              y: 1 === t ? u.y - LABEL_GAP - r.height : u.y + LABEL_GAP,
              ...r,
              inGap: b,
              align: "center"
            });else {
              const [i, o] = e.key.split("\0"),
                l = (x.get(i) ?? 0) >= (k.get(o) ?? 0),
                p = c.get(l ? o : i),
                g = c.get(l ? i : o),
                f = (p.cc < g.cc ? -1 : 1) * t;
              let _ = -d,
                y = m;
              Math.sign(s ? y : _) !== f && (_ = -_, y = -y);
              const $ = LABEL_GAP + r.height / 2 * Math.abs(m / d),
                w = LABEL_GAP + r.width / 2 * Math.abs(d / m);
              if ($ <= w) {
                const e = _ < 0;
                h.push({
                  key: a,
                  text: n,
                  x: e ? u.x - $ - r.width : u.x + $,
                  y: u.y - r.height / 2,
                  ...r,
                  inGap: b,
                  align: e ? "right" : "left"
                });
              } else h.push({
                key: a,
                text: n,
                x: u.x - r.width / 2,
                y: y < 0 ? u.y - w - r.height : u.y + w,
                ...r,
                inGap: b,
                align: "center"
              });
            }
          };
        void 0 !== e.label && f(e.label, 1, `${e.key}\0label`), void 0 !== e.reverseLabel && f(e.reverseLabel, -1, `${e.key}\0reverse`);
      }
      return {
        boxes: c,
        drawn: p,
        buses: b,
        labels: h
      };
    },
    P = e => {
      let n = 0;
      for (const t of e.labels) {
        if (!t.inGap) continue;
        const a = s ? {
          m0: t.x,
          m1: t.x + t.width,
          c0: t.y,
          c1: t.y + t.height
        } : {
          m0: t.y,
          m1: t.y + t.height,
          c0: t.x,
          c1: t.x + t.width
        };
        for (const t of e.boxes.values()) a.c1 > t.c0 && a.c0 < t.c1 && (n = Math.max(n, Math.min(a.m1, t.m1) - Math.max(a.m0, t.m0)));
      }
      return n;
    };
  let L = A,
    I = T(L);
  for (let e = 0; e < 6; e++) {
    const e = P(I);
    if (e <= .5) break;
    L += Math.ceil(2 * e), I = T(L);
  }
  const {
    boxes: R,
    drawn: O,
    buses: M,
    labels: F
  } = I;
  let D = 1 / 0,
    G = 1 / 0,
    q = -1 / 0,
    z = -1 / 0;
  const B = (e, n) => {
      D = Math.min(D, e), G = Math.min(G, n), q = Math.max(q, e), z = Math.max(z, n);
    },
    X = r.map(e => {
      const n = l.get(e.id),
        t = R.get(e.id),
        a = N(t.m0, t.c0);
      return B(a.x, a.y), B(a.x + n.width, a.y + n.height), {
        ...n,
        x: a.x,
        y: a.y
      };
    });
  for (const e of O) for (const n of e.points) B(n.x - ARROW_SIDE, n.y - ARROW_SIDE), B(n.x + ARROW_SIDE, n.y + ARROW_SIDE);
  for (const e of M) for (const n of e) for (const e of n) B(e.x, e.y);
  for (const e of F) B(e.x, e.y), B(e.x + e.width, e.y + e.height);
  const H = -D,
    W = -G,
    U = e => ({
      x: e.x + H,
      y: e.y + W
    });
  return {
    width: Math.ceil(q - D),
    height: Math.ceil(z - G),
    nodes: X.map(e => ({
      ...e,
      x: e.x + H,
      y: e.y + W
    })),
    edges: O.map(e => ({
      ...e,
      points: e.points.map(U)
    })),
    buses: M.map(e => e.map(e => e.map(U))),
    labels: F.map(e => ({
      ...e,
      x: e.x + H,
      y: e.y + W
    }))
  };
}
function roundedPath(e, n) {
  if (0 === e.length) return "";
  const t = [`M${fmt(e[0].x)} ${fmt(e[0].y)}`];
  for (let a = 1; a < e.length - 1; a++) {
    const r = e[a - 1],
      i = e[a],
      s = e[a + 1],
      o = i.x - r.x,
      l = i.y - r.y,
      c = s.x - i.x,
      u = s.y - i.y,
      m = Math.hypot(o, l),
      d = Math.hypot(c, u),
      p = Math.min(n, m / 2, d / 2);
    if (p <= 0 || 0 === m || 0 === d) {
      t.push(`L${fmt(i.x)} ${fmt(i.y)}`);
      continue;
    }
    const b = {
        x: i.x - o / m * p,
        y: i.y - l / m * p
      },
      g = {
        x: i.x + c / d * p,
        y: i.y + u / d * p
      },
      h = o * u - l * c > 0 ? 1 : 0;
    t.push(`L${fmt(b.x)} ${fmt(b.y)}`, `A${p} ${p} 0 0 ${h} ${fmt(g.x)} ${fmt(g.y)}`);
  }
  const a = e[e.length - 1];
  return e.length > 1 && t.push(`L${fmt(a.x)} ${fmt(a.y)}`), t.join("");
}
function fmt(e) {
  return String(Math.round(100 * e) / 100);
}
function arrowPath(e, n) {
  const t = -n.y,
    a = n.x,
    r = e.x - n.x * ARROW_BACK,
    i = e.y - n.y * ARROW_BACK;
  return `M${fmt(r + t * ARROW_SIDE)} ${fmt(i + a * ARROW_SIDE)}L${fmt(e.x)} ${fmt(e.y)}L${fmt(r - t * ARROW_SIDE)} ${fmt(i - a * ARROW_SIDE)}`;
}
function unit2(e, n) {
  const t = n.x - e.x,
    a = n.y - e.y,
    r = Math.hypot(t, a);
  return 0 === r ? {
    x: 0,
    y: 1
  } : {
    x: t / r,
    y: a / r
  };
}
function diamondPath(e, n) {
  const t = NODE_BORDER / 2,
    a = [{
      x: e / 2,
      y: t
    }, {
      x: e - t,
      y: n / 2
    }, {
      x: e / 2,
      y: n - t
    }, {
      x: t,
      y: n / 2
    }],
    r = [];
  return a.forEach((e, n) => {
    const t = a[(n + 3) % 4],
      i = a[(n + 1) % 4],
      s = unit2(e, t),
      o = unit2(e, i),
      l = {
        x: e.x + s.x * DECISION_CORNER,
        y: e.y + s.y * DECISION_CORNER
      },
      c = {
        x: e.x + o.x * DECISION_CORNER,
        y: e.y + o.y * DECISION_CORNER
      };
    r.push(`${0 === n ? "M" : "L"}${fmt(l.x)} ${fmt(l.y)}`, `Q${fmt(e.x)} ${fmt(e.y)} ${fmt(c.x)} ${fmt(c.y)}`);
  }), `${r.join("")}Z`;
}
function nodeChrome(e, n) {
  return {
    position: "absolute",
    boxSizing: "border-box",
    left: n.x,
    top: n.y,
    width: n.width,
    height: n.height,
    display: "flex",
    alignItems: "center",
    background: e.bg.base,
    border: `${NODE_BORDER}px solid ${e.border.default}`,
    borderRadius: "terminal" === n.style ? 9999 : NODE_RADIUS
  };
}
function NodeView({
  placed: e,
  theme: n
}) {
  const {
      node: t,
      style: a
    } = e,
    r = text(t.label),
    i = text(t.detail).trim(),
    s = typeStyle(n, "subtext", "medium", n.text.primary),
    o = typeStyle(n, "label", "regular", n.text.secondary);
  return "decision" === a ? (0, import_jsx_runtime13.jsxs)("div", {
    "data-diagram-node": t.id,
    "data-diagram-kind": "decision",
    style: {
      position: "absolute",
      left: e.x,
      top: e.y,
      width: e.width,
      height: e.height,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      boxSizing: "border-box",
      padding: `0 ${DECISION_PAD_X}px`
    },
    children: [(0, import_jsx_runtime13.jsx)("svg", {
      "data-diagram-decision": !0,
      width: e.width,
      height: e.height,
      viewBox: `0 0 ${e.width} ${e.height}`,
      style: {
        position: "absolute",
        inset: 0,
        overflow: "visible"
      },
      "aria-hidden": !0,
      children: (0, import_jsx_runtime13.jsx)("path", {
        d: diamondPath(e.width, e.height),
        fill: n.bg.base,
        stroke: n.border.default,
        strokeWidth: NODE_BORDER,
        strokeLinejoin: "round"
      })
    }), (0, import_jsx_runtime13.jsx)("span", {
      style: {
        ...s,
        ...truncate,
        position: "relative",
        textAlign: "center"
      },
      children: r
    })]
  }) : "card" === a ? (0, import_jsx_runtime13.jsxs)("div", {
    "data-diagram-node": t.id,
    "data-diagram-kind": "card",
    style: {
      ...nodeChrome(n, e),
      gap: NODE_GAP_X,
      padding: `${NODE_PAD_Y}px ${NODE_PAD_X}px ${NODE_PAD_Y}px ${CARD_PAD_LEFT}px`
    },
    children: [(0, import_jsx_runtime13.jsx)("span", {
      "data-diagram-accent": !0,
      style: {
        flex: "none",
        alignSelf: "stretch",
        width: ACCENT_WIDTH,
        borderRadius: ACCENT_RADIUS,
        background: "number" == typeof t.series ? seriesColor(n, t.series) : n.dataviz.other
      }
    }), (0, import_jsx_runtime13.jsxs)("span", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: CARD_TEXT_GAP,
        minWidth: 0
      },
      children: [(0, import_jsx_runtime13.jsx)("span", {
        style: {
          ...s,
          ...truncate
        },
        children: r
      }), "" === i ? null : (0, import_jsx_runtime13.jsx)("span", {
        style: {
          ...o,
          ...truncate
        },
        children: i
      })]
    })]
  }) : "person" === a ? (0, import_jsx_runtime13.jsxs)("div", {
    "data-diagram-node": t.id,
    "data-diagram-kind": "person",
    style: {
      ...nodeChrome(n, e),
      gap: NODE_GAP_X,
      padding: `${NODE_PAD_Y}px ${NODE_PAD_X}px`
    },
    children: [(0, import_jsx_runtime13.jsx)("span", {
      "data-diagram-avatar": !0,
      style: {
        flex: "none",
        width: AVATAR_SIZE,
        height: AVATAR_SIZE,
        borderRadius: "50%",
        background: n.fill.secondary,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: n.font.family,
        fontSize: AVATAR_INITIALS_PX,
        lineHeight: `${AVATAR_INITIALS_LINE_PX}px`,
        fontWeight: n.weight.medium,
        color: n.text.secondary
      },
      children: initials(t)
    }), (0, import_jsx_runtime13.jsxs)("span", {
      style: {
        display: "flex",
        flexDirection: "column",
        minWidth: 0
      },
      children: [(0, import_jsx_runtime13.jsx)("span", {
        style: {
          ...s,
          ...truncate
        },
        children: r
      }), "" === i ? null : (0, import_jsx_runtime13.jsx)("span", {
        style: {
          ...o,
          ...truncate
        },
        children: i
      })]
    })]
  }) : (0, import_jsx_runtime13.jsx)("div", {
    "data-diagram-node": t.id,
    "data-diagram-kind": a,
    style: {
      ...nodeChrome(n, e),
      justifyContent: "center",
      padding: `${NODE_PAD_Y}px ${NODE_PAD_X}px`
    },
    children: (0, import_jsx_runtime13.jsx)("span", {
      style: {
        ...s,
        ...truncate,
        textAlign: "center"
      },
      children: r
    })
  });
}
function diagramDirection(e, n, t) {
  return "horizontal" !== e || void 0 === t || n.horizontal <= t ? e : n.vertical < n.horizontal ? "vertical" : "horizontal";
}
function diagramStacks(e, n) {
  return void 0 !== n && e.upright > n && e.stacked < e.upright;
}
function Diagram({
  nodes: e,
  edges: n,
  direction: t = "vertical"
}) {
  const a = useGrokTheme(),
    {
      ref: r,
      width: i
    } = useBlockWidth(),
    {
      ref: s,
      edges: o
    } = useScrollEdges(),
    l = "horizontal" === t ? "horizontal" : "vertical",
    c = e => void 0 !== e && void 0 !== i && e.width > i,
    u = layoutDiagram(e ?? [], n ?? [], l),
    m = "horizontal" === l && c(u) ? layoutDiagram(e ?? [], n ?? [], "vertical") : void 0,
    d = diagramDirection(l, {
      horizontal: u?.width ?? 0,
      vertical: m?.width ?? u?.width ?? 0
    }, i),
    p = d === l ? u : m,
    b = c(p) ? layoutDiagram(e ?? [], n ?? [], "vertical", {
      stacked: !0
    }) : void 0,
    g = void 0 !== b && diagramStacks({
      upright: p?.width ?? 0,
      stacked: b.width
    }, i),
    h = g ? b : p,
    f = g ? "vertical" : d,
    _ = c(h),
    y = (0, import_react14.useCallback)(e => {
      s(e), r(e);
    }, [s, r]);
  if (void 0 === h) return (0, import_jsx_runtime13.jsx)(EmptyChart, {});
  const x = a.text.tertiary,
    k = _ ? scrollFadeMask(o) : void 0;
  return (0, import_jsx_runtime13.jsx)(ChartCard, {
    children: (0, import_jsx_runtime13.jsx)("div", {
      ref: y,
      "data-diagram": !0,
      "data-diagram-direction": f,
      "data-diagram-turned": f !== l ? "" : void 0,
      "data-diagram-stacked": g ? "" : void 0,
      "data-diagram-overflows": _ ? "" : void 0,
      style: {
        overflowX: "auto",
        minWidth: 0,
        scrollbarGutter: _ ? "stable" : void 0,
        maskImage: k,
        WebkitMaskImage: k
      },
      children: (0, import_jsx_runtime13.jsxs)("div", {
        style: {
          position: "relative",
          width: h.width,
          height: h.height,
          margin: "0 auto"
        },
        children: [(0, import_jsx_runtime13.jsxs)("svg", {
          width: h.width,
          height: h.height,
          viewBox: `0 0 ${h.width} ${h.height}`,
          style: {
            position: "absolute",
            inset: 0,
            overflow: "visible",
            display: "block"
          },
          fill: "none",
          stroke: x,
          strokeWidth: EDGE_WIDTH,
          strokeLinecap: "round",
          strokeLinejoin: "round",
          "aria-hidden": !0,
          children: [h.buses.map((e, n) => (0, import_jsx_runtime13.jsx)("path", {
            "data-diagram-bus": !0,
            d: e.map(e => roundedPath(e, ELBOW)).join("")
          }, n)), h.edges.map(e => {
            const n = e.points[0],
              t = e.points[e.points.length - 1],
              a = e.points[e.points.length - 2] ?? n,
              r = e.points[1] ?? t;
            return (0, import_jsx_runtime13.jsxs)("g", {
              "data-diagram-edge": e.key.replace("\0", "->"),
              children: [(0, import_jsx_runtime13.jsx)("path", {
                d: roundedPath(e.points, ELBOW),
                strokeDasharray: e.dashed ? DASH : void 0,
                "data-diagram-back": e.isBack ? "" : void 0
              }), e.headAtEnd ? (0, import_jsx_runtime13.jsx)("path", {
                "data-diagram-arrow": !0,
                d: arrowPath(t, unit2(a, t))
              }) : null, e.headAtStart ? (0, import_jsx_runtime13.jsx)("path", {
                "data-diagram-arrow": !0,
                d: arrowPath(n, unit2(r, n))
              }) : null]
            }, e.key);
          })]
        }), h.nodes.map(e => (0, import_jsx_runtime13.jsx)(NodeView, {
          placed: e,
          theme: a
        }, e.node.id)), h.labels.map(e => (0, import_jsx_runtime13.jsxs)("div", {
          "data-diagram-label": !0,
          style: {
            position: "absolute",
            left: e.x,
            top: e.y,
            width: e.width,
            textAlign: e.align,
            whiteSpace: "nowrap",
            pointerEvents: "none"
          },
          children: [(0, import_jsx_runtime13.jsx)("div", {
            style: typeStyle(a, "label", "regular", a.text.secondary),
            children: e.text.label
          }), void 0 === e.text.detail ? null : (0, import_jsx_runtime13.jsx)("div", {
            style: typeStyle(a, "label", "regular", a.text.tertiary),
            children: e.text.detail
          })]
        }, e.key))]
      })
    })
  });
}
markBlockKind(Diagram, "chart"), markChartCard(Diagram);
var import_jsx_runtime14 = __toESM(require_jsx_runtime(), 1),
  import_react17 = __toESM(require_react(), 1),
  import_react15 = __toESM(require_react(), 1),
  EMPTY_SLUG = "section";
function slugifyHeading(e) {
  const n = e.normalize("NFKD").replace(/\p{M}+/gu, "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "");
  return "" === n ? EMPTY_SLUG : n;
}
function headingIdSource({
  id: e,
  heading: n
}) {
  return void 0 !== e ? {
    id: e
  } : void 0 !== n ? {
    slug: slugifyHeading(n)
  } : void 0;
}
function sourceKey(e) {
  return "id" in e ? `id:${e.id}` : `slug:${e.slug}`;
}
var RESERVED_HEADING_IDS = new Set(["root", "status", "loader"]);
function uniqueHeadingIds(e) {
  const n = new Set(RESERVED_HEADING_IDS);
  return e.map(e => {
    const t = "id" in e ? e.id : e.slug;
    let a = t;
    if ("slug" in e || RESERVED_HEADING_IDS.has(t)) for (let e = 2; n.has(a); e++) a = `${t}-${e}`;
    return n.add(a), a;
  });
}