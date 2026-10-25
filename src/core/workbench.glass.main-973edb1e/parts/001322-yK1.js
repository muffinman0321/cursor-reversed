function yK1(t, e, n, i) {
  const r = t.split(`
`).map(ie => ie.trim()).filter(ie => ie.length > 0 && !ie.startsWith("%%")),
    s = fYh(r);
  if (s.actors.length === 0) return "";
  const o = e.useAscii,
    a = o ? "-" : "\u2500",
    l = o ? "|" : "\u2502",
    c = o ? "+" : "\u250C",
    u = o ? "+" : "\u2510",
    d = o ? "+" : "\u2514",
    h = o ? "+" : "\u2518",
    p = o ? "+" : "\u252C",
    f = o ? "+" : "\u2534",
    g = o ? "+" : "\u251C",
    _ = o ? "+" : "\u2524",
    b = new Map();
  s.actors.forEach((ie, re) => b.set(ie.id, re));
  const y = 1,
    k = s.actors.map(ie => $1a(ie.label) + 2 * y + 2).map(ie => Math.ceil(ie / 2)),
    w = s.actors.map(ie => cYh(ie.label) + 2),
    T = Math.max(...w, 3),
    I = new Array(Math.max(s.actors.length - 1, 0)).fill(0);
  for (const ie of s.messages) {
    const re = b.get(ie.from),
      se = b.get(ie.to);
    if (re === se) continue;
    const oe = Math.min(re, se),
      le = Math.max(re, se),
      ce = $1a(ie.label) + 4,
      ae = le - oe,
      de = Math.ceil(ce / ae);
    for (let ue = oe; ue < le; ue++) I[ue] = Math.max(I[ue], de);
  }
  const A = [k[0]];
  for (let ie = 1; ie < s.actors.length; ie++) {
    const re = Math.max(k[ie - 1] + k[ie] + 2, I[ie - 1] + 2, 10);
    A[ie] = A[ie - 1] + re;
  }
  const P = [],
    M = [],
    N = new Map(),
    O = new Map(),
    U = new Map(),
    j = [];
  let $ = T;
  for (let ie = 0; ie < s.messages.length; ie++) {
    for (let le = 0; le < s.blocks.length; le++) s.blocks[le].startIndex === ie && ($ += 2, N.set(le, $ - 1));
    for (let le = 0; le < s.blocks.length; le++) for (let ce = 0; ce < s.blocks[le].dividers.length; ce++) s.blocks[le].dividers[ce].index === ie && ($ += 1, U.set(`${le}:${ce}`, $), $ += 1);
    $ += 1;
    const re = s.messages[ie],
      se = re.from === re.to,
      oe = cYh(re.label);
    se ? (M[ie] = $ + 1, P[ie] = $, $ += 2 + oe) : (M[ie] = $, P[ie] = $ + oe, $ += oe + 1);
    for (let le = 0; le < s.notes.length; le++) if (s.notes[le].afterIndex === ie) {
      $ += 1;
      const ce = s.notes[le],
        ae = t$(ce.text),
        de = Math.max(...ae.map(fe => fe.length)) + 4,
        ue = ae.length + 2,
        pe = b.get(ce.actorIds[0]) ?? 0;
      let me;
      if (ce.position === "left") me = A[pe] - de - 1;else if (ce.position === "right") me = A[pe] + 2;else if (ce.actorIds.length >= 2) {
        const fe = b.get(ce.actorIds[1]) ?? pe;
        me = Math.floor((A[pe] + A[fe]) / 2) - Math.floor(de / 2);
      } else me = A[pe] - Math.floor(de / 2);
      me = Math.max(0, me), j.push({
        x: me,
        y: $,
        width: de,
        height: ue,
        lines: ae
      }), $ += ue;
    }
    for (let le = 0; le < s.blocks.length; le++) s.blocks[le].endIndex === ie && ($ += 1, O.set(le, $), $ += 1);
  }
  $ += 1;
  const H = $,
    W = H + T,
    z = A[A.length - 1] ?? 0,
    K = k[k.length - 1] ?? 0;
  let G = z + K + 2;
  for (let ie = 0; ie < s.messages.length; ie++) {
    const re = s.messages[ie];
    if (re.from === re.to) {
      const se = b.get(re.from),
        oe = A[se] + 6 + 2 + re.label.length;
      G = Math.max(G, oe + 1);
    }
  }
  for (const ie of j) G = Math.max(G, ie.x + ie.width + 1);
  const Y = QY(G, W - 1),
    Q = ogi(G, W - 1);
  function X(ie, re, se, oe) {
    ie >= 0 && ie < Y.length && re >= 0 && re < (Y[0]?.length ?? 0) && (Y[ie][re] = se, agi(Q, ie, re, oe));
  }
  function ee(ie, re, se) {
    const oe = t$(se),
      le = $1a(se),
      ce = le + 2 * y + 2,
      ae = oe.length + 2,
      de = ie - Math.floor(ce / 2);
    X(de, re, c, "border");
    for (let pe = 1; pe < ce - 1; pe++) X(de + pe, re, a, "border");
    X(de + ce - 1, re, u, "border");
    for (let pe = 0; pe < oe.length; pe++) {
      const me = re + 1 + pe;
      X(de, me, l, "border"), X(de + ce - 1, me, l, "border");
      const fe = oe[pe],
        be = de + 1 + y + Math.floor((le - fe.length) / 2);
      for (let ge = 0; ge < fe.length; ge++) X(be + ge, me, fe[ge], "text");
    }
    const ue = re + ae - 1;
    X(de, ue, d, "border");
    for (let pe = 1; pe < ce - 1; pe++) X(de + pe, ue, a, "border");
    X(de + ce - 1, ue, h, "border");
  }
  for (let ie = 0; ie < s.actors.length; ie++) {
    const re = A[ie];
    for (let se = T; se <= H; se++) X(re, se, l, "line");
  }
  for (let ie = 0; ie < s.actors.length; ie++) {
    const re = s.actors[ie];
    ee(A[ie], 0, re.label), ee(A[ie], H, re.label), o || (X(A[ie], T - 1, p, "junction"), X(A[ie], H, f, "junction"));
  }
  for (let ie = 0; ie < s.messages.length; ie++) {
    const re = s.messages[ie],
      se = b.get(re.from),
      oe = b.get(re.to),
      le = A[se],
      ce = A[oe],
      ae = se === oe,
      de = re.lineStyle === "dashed",
      ue = re.arrowHead === "filled",
      pe = de ? o ? "." : "\u254C" : a;
    if (ae) {
      const me = P[ie],
        fe = Math.max(4, 4);
      X(le, me, g, "junction");
      for (let _e = le + 1; _e < le + fe; _e++) X(_e, me, pe, "line");
      X(le + fe, me, o ? "+" : "\u2510", "corner"), X(le + fe, me + 1, l, "line");
      const be = le + fe + 2;
      for (let _e = 0; _e < re.label.length; _e++) be + _e < G && X(be + _e, me + 1, re.label[_e], "text");
      const ge = ue ? o ? "<" : "\u25C0" : o ? "<" : "\u25C1";
      X(le, me + 2, ge, "arrow");
      for (let _e = le + 1; _e < le + fe; _e++) X(_e, me + 2, pe, "line");
      X(le + fe, me + 2, o ? "+" : "\u2518", "corner");
    } else {
      const me = M[ie],
        fe = P[ie],
        be = le < ce,
        ge = Math.floor((le + ce) / 2),
        _e = t$(re.label);
      for (let Ee = 0; Ee < _e.length; Ee++) {
        const ye = _e[Ee],
          Te = ge - Math.floor(ye.length / 2),
          Ce = me + Ee;
        for (let De = 0; De < ye.length; De++) {
          const Re = Te + De;
          Re >= 0 && Re < G && X(Re, Ce, ye[De], "text");
        }
      }
      if (be) {
        for (let ye = le + 1; ye < ce; ye++) X(ye, fe, pe, "line");
        X(ce, fe, ue ? o ? ">" : "\u25B6" : o ? ">" : "\u25B7", "arrow");
      } else {
        for (let ye = ce + 1; ye < le; ye++) X(ye, fe, pe, "line");
        X(ce, fe, ue ? o ? "<" : "\u25C0" : o ? "<" : "\u25C1", "arrow");
      }
    }
  }
  for (let ie = 0; ie < s.blocks.length; ie++) {
    const re = s.blocks[ie],
      se = N.get(ie),
      oe = O.get(ie);
    if (se === void 0 || oe === void 0) continue;
    let le = G,
      ce = 0;
    for (let me = re.startIndex; me <= re.endIndex && !(me >= s.messages.length); me++) {
      const fe = s.messages[me],
        be = b.get(fe.from) ?? 0,
        ge = b.get(fe.to) ?? 0;
      le = Math.min(le, A[Math.min(be, ge)]), ce = Math.max(ce, A[Math.max(be, ge)]);
    }
    const ae = Math.max(0, le - 4),
      de = Math.min(G - 1, ce + 4);
    X(ae, se, c, "border");
    for (let me = ae + 1; me < de; me++) X(me, se, a, "border");
    X(de, se, u, "border");
    const ue = re.label ? `${re.type} [${re.label}]` : re.type,
      pe = t$(ue);
    for (let me = 0; me < pe.length && se + me < oe; me++) {
      const fe = pe[me];
      for (let be = 0; be < fe.length && ae + 1 + be < de; be++) X(ae + 1 + be, se + me, fe[be], "text");
    }
    X(ae, oe, d, "border");
    for (let me = ae + 1; me < de; me++) X(me, oe, a, "border");
    X(de, oe, h, "border");
    for (let me = se + 1; me < oe; me++) X(ae, me, l, "border"), X(de, me, l, "border");
    for (let me = 0; me < re.dividers.length; me++) {
      const fe = U.get(`${ie}:${me}`);
      if (fe === void 0) continue;
      const be = te();
      X(ae, fe, g, "junction");
      for (let _e = ae + 1; _e < de; _e++) X(_e, fe, be, "line");
      X(de, fe, _, "junction");
      const ge = re.dividers[me].label;
      if (ge) {
        const _e = `[${ge}]`;
        for (let Ee = 0; Ee < _e.length && ae + 1 + Ee < de; Ee++) X(ae + 1 + Ee, fe, _e[Ee], "text");
      }
    }
  }
  for (const ie of j) {
    $kt(Y, ie.x + ie.width, ie.y + ie.height), I$t(Q, ie.x + ie.width, ie.y + ie.height), X(ie.x, ie.y, c, "border");
    for (let se = 1; se < ie.width - 1; se++) X(ie.x + se, ie.y, a, "border");
    X(ie.x + ie.width - 1, ie.y, u, "border");
    for (let se = 0; se < ie.lines.length; se++) {
      const oe = ie.y + 1 + se;
      X(ie.x, oe, l, "border"), X(ie.x + ie.width - 1, oe, l, "border");
      for (let le = 0; le < ie.lines[se].length; le++) X(ie.x + 2 + le, oe, ie.lines[se][le], "text");
    }
    const re = ie.y + ie.height - 1;
    X(ie.x, re, d, "border");
    for (let se = 1; se < ie.width - 1; se++) X(ie.x + se, re, a, "border");
    X(ie.x + ie.width - 1, re, h, "border");
  }
  return S9r(Y, {
    roleCanvas: Q,
    colorMode: n,
    theme: i
  });
  function te() {
    return o ? "-" : "\u254C";
  }
}
function gYh(t) {
  const e = {
      classes: [],
      relationships: [],
      namespaces: []
    },
    n = new Map();
  let i = null,
    r = null,
    s = 0;
  for (let o = 1; o < t.length; o++) {
    const a = t[o];
    if (r && s > 0) {
      if (a === "}") {
        s--, s === 0 && (r = null);
        continue;
      }
      const f = a.match(/^<<(\w+)>>$/);
      if (f) {
        r.annotation = f[1];
        continue;
      }
      const g = vYh(a);
      g && (g.isMethod ? r.methods.push(g.member) : r.attributes.push(g.member));
      continue;
    }
    const l = a.match(/^namespace\s+(\S+)\s*\{$/);
    if (l) {
      i = {
        name: l[1],
        classIds: []
      };
      continue;
    }
    if (a === "}" && i) {
      e.namespaces.push(i), i = null;
      continue;
    }
    const c = a.match(/^class\s+(\S+?)(?:\s*~(\w+)~)?\s*\{$/);
    if (c) {
      const f = c[1],
        g = c[2],
        _ = bkn(n, f);
      g && (_.label = `${f}<${g}>`), r = _, s = 1, i && i.classIds.push(f);
      continue;
    }
    const u = a.match(/^class\s+(\S+?)(?:\s*~(\w+)~)?\s*$/);
    if (u) {
      const f = u[1],
        g = u[2],
        _ = bkn(n, f);
      g && (_.label = `${f}<${g}>`), i && i.classIds.push(f);
      continue;
    }
    const d = a.match(/^class\s+(\S+?)\s*\{\s*<<(\w+)>>\s*\}$/);
    if (d) {
      const f = bkn(n, d[1]);
      f.annotation = d[2];
      continue;
    }
    const h = a.match(/^(\S+?)\s*:\s*(.+)$/);
    if (h) {
      const f = h[2];
      if (!f.match(/<\|--|--|\*--|o--|-->|\.\.>|\.\.\|>/)) {
        const g = bkn(n, h[1]),
          _ = vYh(f);
        _ && (_.isMethod ? g.methods.push(_.member) : g.attributes.push(_.member));
        continue;
      }
    }
    const p = SK1(a);
    if (p) {
      bkn(n, p.from), bkn(n, p.to), e.relationships.push(p);
      continue;
    }
  }
  return e.classes = [...n.values()], e;
}
function bkn(t, e) {
  let n = t.get(e);
  return n || (n = {
    id: e,
    label: e,
    attributes: [],
    methods: []
  }, t.set(e, n)), n;
}
function vYh(t) {
  const e = t.trim().replace(/;$/, "");
  if (!e) return null;
  let n = "",
    i = e;
  /^[+\-#~]/.test(i) && (n = i[0], i = i.slice(1).trim());
  const r = i.match(/^(.+?)\(([^)]*)\)(?:\s*(.+))?$/);
  if (r) {
    const u = r[1].trim(),
      d = r[2]?.trim() || void 0,
      h = r[3]?.trim(),
      p = u.endsWith("$") || i.includes("$"),
      f = u.endsWith("*") || i.includes("*");
    return {
      member: {
        visibility: n,
        name: u.replace(/[$*]$/, ""),
        type: h || void 0,
        isStatic: p,
        isAbstract: f,
        isMethod: !0,
        params: d
      },
      isMethod: !0
    };
  }
  const s = i.split(/\s+/);
  let o, a;
  s.length >= 2 ? (a = s[0], o = s.slice(1).join(" ")) : o = s[0] ?? i;
  const l = o.endsWith("$"),
    c = o.endsWith("*");
  return {
    member: {
      visibility: n,
      name: o.replace(/[$*]$/, ""),
      type: a || void 0,
      isStatic: l,
      isAbstract: c,
      isMethod: !1
    },
    isMethod: !1
  };
}
function SK1(t) {
  const e = t.match(/^(\S+?)\s+(?:"([^"]*?)"\s+)?(<\|--|<\|\.\.|\*--|o--|-->|--\*|--o|--\|>|\.\.>|\.\.\|>|<--|<\.\.?|--)\s+(?:"([^"]*?)"\s+)?(\S+?)(?:\s*:\s*(.+))?$/);
  if (!e) return null;
  const n = e[1],
    i = e[2],
    r = i ? XY(i) : void 0,
    s = e[3].trim(),
    o = e[4],
    a = o ? XY(o) : void 0,
    l = e[5],
    c = e[6]?.trim(),
    u = c ? XY(c) : void 0,
    d = kK1(s);
  return d ? {
    from: n,
    to: l,
    type: d.type,
    markerAt: d.markerAt,
    label: u,
    fromCardinality: r,
    toCardinality: a
  } : null;
}
function kK1(t) {
  switch (t.trim()) {
    case "<|--":
      return {
        type: "inheritance",
        markerAt: "from"
      };
    case "--|>":
      return {
        type: "inheritance",
        markerAt: "to"
      };
    case "<|..":
      return {
        type: "realization",
        markerAt: "from"
      };
    case "..|>":
      return {
        type: "realization",
        markerAt: "to"
      };
    case "*--":
      return {
        type: "composition",
        markerAt: "from"
      };
    case "--*":
      return {
        type: "composition",
        markerAt: "to"
      };
    case "o--":
      return {
        type: "aggregation",
        markerAt: "from"
      };
    case "--o":
      return {
        type: "aggregation",
        markerAt: "to"
      };
    case "-->":
      return {
        type: "association",
        markerAt: "to"
      };
    case "<--":
      return {
        type: "association",
        markerAt: "from"
      };
    case "..>":
      return {
        type: "dependency",
        markerAt: "to"
      };
    case "<..":
      return {
        type: "dependency",
        markerAt: "from"
      };
    case "--":
      return {
        type: "association",
        markerAt: "to"
      };
    default:
      return null;
  }
}
function wK1(t) {
  return /^[\u250C\u2510\u2514\u2518\u251C\u2524\u252C\u2534\u253C\u2502\u2500\u256D\u256E\u2570\u256F+\-|]$/.test(t) ? "border" : "text";
}
function _Yh(t) {
  const e = t.visibility || "",
    n = t.type ? `: ${t.type}` : "";
  return `${e}${t.name}${n}`;
}
function CK1(t) {
  const e = [];
  t.annotation && e.push(`<<${t.annotation}>>`);
  const n = t$(t.label);
  e.push(...n);
  const i = t.attributes.map(_Yh),
    r = t.methods.map(_Yh);
  return i.length === 0 && r.length === 0 ? [e] : r.length === 0 ? [e, i] : [e, i, r];
}
function TK1(t, e) {
  return {
    type: t,
    markerAt: e,
    dashed: t === "dependency" || t === "realization"
  };
}
function Wkt(t, e, n) {
  switch (t) {
    case "inheritance":
    case "realization":
      return n === "down" ? e ? "^" : "\u25B3" : n === "up" ? e ? "v" : "\u25BD" : n === "left" ? e ? ">" : "\u25C1" : e ? "<" : "\u25B7";
    case "composition":
      return e ? "*" : "\u25C6";
    case "aggregation":
      return e ? "o" : "\u25C7";
    case "association":
    case "dependency":
      return n === "down" ? e ? "v" : "\u25BC" : n === "up" ? e ? "^" : "\u25B2" : n === "left" ? e ? "<" : "\u25C0" : e ? ">" : "\u25B6";
  }
}
function EK1(t, e, n, i) {
  const r = t.split(`
`).map(G => G.trim()).filter(G => G.length > 0 && !G.startsWith("%%")),
    s = gYh(r);
  if (s.classes.length === 0) return "";
  const o = e.useAscii,
    a = 4,
    l = 3,
    c = new Map(),
    u = new Map(),
    d = new Map();
  for (const G of s.classes) {
    const Y = CK1(G);
    c.set(G.id, Y);
    let Q = 0;
    for (const ie of Y) for (const re of ie) Q = Math.max(Q, re.length);
    const X = Q + 4;
    let ee = 0;
    for (const ie of Y) ee += Math.max(ie.length, 1);
    const te = ee + (Y.length - 1) + 2;
    u.set(G.id, X), d.set(G.id, te);
  }
  const h = new Map();
  for (const G of s.classes) h.set(G.id, G);
  const p = new Map(),
    f = new Map();
  for (const G of s.relationships) {
    const Y = G.type === "inheritance" || G.type === "realization",
      Q = Y && G.markerAt === "to" ? G.to : G.from,
      X = Y && G.markerAt === "to" ? G.from : G.to;
    p.has(X) || p.set(X, new Set()), p.get(X).add(Q), f.has(Q) || f.set(Q, new Set()), f.get(Q).add(X);
  }
  const g = new Map(),
    b = s.classes.filter(G => !p.has(G.id) || p.get(G.id).size === 0).map(G => G.id);
  for (const G of b) g.set(G, 0);
  const y = s.classes.length - 1;
  let S = 0;
  for (; S < b.length;) {
    const G = b[S++],
      Y = f.get(G);
    if (Y) for (const Q of Y) {
      const X = (g.get(G) ?? 0) + 1;
      X > y || (!g.has(Q) || g.get(Q) < X) && (g.set(Q, X), b.push(Q));
    }
  }
  for (const G of s.classes) g.has(G.id) || g.set(G.id, 0);
  const k = Math.max(...g.values(), 0),
    w = Array.from({
      length: k + 1
    }, () => []);
  for (const G of s.classes) w[g.get(G.id)].push(G.id);
  const T = new Map();
  let I = 0;
  for (let G = 0; G <= k; G++) {
    const Y = w[G];
    if (Y.length === 0) continue;
    let Q = 0,
      X = 0;
    for (const ee of Y) {
      const te = h.get(ee),
        ie = u.get(ee),
        re = d.get(ee);
      T.set(ee, {
        cls: te,
        sections: c.get(ee),
        x: Q,
        y: I,
        width: ie,
        height: re
      }), Q += ie + a, X = Math.max(X, re);
    }
    I += X + l;
  }
  let A = 0,
    P = 0;
  for (const G of T.values()) A = Math.max(A, G.x + G.width), P = Math.max(P, G.y + G.height);
  A += 4, P += 2;
  const M = QY(A - 1, P - 1),
    N = ogi(A - 1, P - 1);
  function O(G, Y, Q, X) {
    G >= 0 && G < M.length && Y >= 0 && Y < (M[0]?.length ?? 0) && (M[G][Y] = Q, agi(N, G, Y, X));
  }
  for (const G of T.values()) {
    const Y = dYh(G.sections, o);
    for (let Q = 0; Q < Y.length; Q++) for (let X = 0; X < Y[0].length; X++) {
      const ee = Y[Q][X];
      if (ee !== " ") {
        const te = G.x + Q,
          ie = G.y + X;
        te < A && ie < P && O(te, ie, ee, wK1(ee));
      }
    }
  }
  const U = [];
  for (const G of T.values()) U.push({
    x1: G.x,
    x2: G.x + G.width - 1,
    y1: G.y,
    y2: G.y + G.height - 1
  });
  function j(G, Y, Q) {
    for (const [X, ee] of T.entries()) if (!Q?.has(X) && G >= ee.x && G <= ee.x + ee.width - 1 && Y >= ee.y && Y <= ee.y + ee.height - 1) return !0;
    return !1;
  }
  function $(G, Y, Q, X) {
    let ee = !0;
    for (let te = Math.min(Y, Q); te <= Math.max(Y, Q); te++) if (j(G, te, X)) {
      ee = !1;
      break;
    }
    if (ee) return G;
    for (let te = 1; te < A + 10; te++) {
      const ie = G + te;
      ee = !0;
      for (let se = Math.min(Y, Q); se <= Math.max(Y, Q); se++) if (j(ie, se, X)) {
        ee = !1;
        break;
      }
      if (ee) return ie;
      const re = G - te;
      if (re >= 0) {
        ee = !0;
        for (let se = Math.min(Y, Q); se <= Math.max(Y, Q); se++) if (j(re, se, X)) {
          ee = !1;
          break;
        }
        if (ee) return re;
      }
    }
    return A + 2;
  }
  const H = o ? "-" : "\u2500",
    W = o ? "|" : "\u2502",
    z = o ? "." : "\u254C",
    K = o ? ":" : "\u250A";
  for (const G of s.relationships) {
    const Y = T.get(G.from),
      Q = T.get(G.to);
    if (!Y || !Q) continue;
    const X = TK1(G.type, G.markerAt),
      ee = X.dashed ? z : H,
      te = X.dashed ? K : W,
      ie = new Set([G.from, G.to]),
      re = Y.x + Math.floor(Y.width / 2),
      se = Y.y + Y.height - 1,
      oe = Q.x + Math.floor(Q.width / 2),
      le = Q.y;
    if (se < le) {
      const ce = $(re, se + 1, le - 1, ie),
        ae = ce !== re;
      if (ce >= A && $kt(M, ce + 2, P), ae) {
        const de = se + 1,
          ue = le - 1,
          pe = Math.min(re, ce),
          me = Math.max(re, ce);
        for (let fe = pe; fe <= me; fe++) O(fe, de, ee, "line");
        !o && de < (M[0]?.length ?? 0) && (re < ce ? (O(re, de, "\u2514", "corner"), O(ce, de, "\u2510", "corner")) : (O(re, de, "\u2518", "corner"), O(ce, de, "\u250C", "corner")));
        for (let fe = de + 1; fe <= ue; fe++) O(ce, fe, te, "line");
        if (ce !== oe) {
          const fe = Math.min(ce, oe),
            be = Math.max(ce, oe);
          for (let ge = fe; ge <= be; ge++) O(ge, ue, ee, "line");
          !o && ue < (M[0]?.length ?? 0) && (ce < oe ? (O(ce, ue, "\u2514", "corner"), O(oe, ue, "\u2510", "corner")) : (O(ce, ue, "\u2518", "corner"), O(oe, ue, "\u250C", "corner")));
        }
        if (X.markerAt === "to") {
          const fe = Wkt(X.type, o, "down");
          O(oe, ue, fe, "arrow");
        }
        if (X.markerAt === "from") {
          const fe = Wkt(X.type, o, "down");
          O(re, se + 1, fe, "arrow");
        }
      } else {
        const de = se + Math.floor((le - se) / 2);
        for (let ue = se + 1; ue <= de; ue++) O(re, ue, te, "line");
        if (re !== oe && de < (M[0]?.length ?? 0)) {
          const ue = Math.min(re, oe),
            pe = Math.max(re, oe);
          for (let me = ue; me <= pe; me++) O(me, de, ee, "line");
          o || (O(re, de, re < oe ? "\u2514" : "\u2518", "corner"), O(oe, de, re < oe ? "\u2510" : "\u250C", "corner"));
        }
        for (let ue = de + 1; ue < le; ue++) O(oe, ue, te, "line");
        X.markerAt === "to" && O(oe, le - 1, Wkt(X.type, o, "down"), "arrow"), X.markerAt === "from" && O(re, se + 1, Wkt(X.type, o, "down"), "arrow");
      }
    } else if (Q.y + Q.height - 1 < Y.y) {
      const ce = Y.y,
        ae = Q.y + Q.height - 1,
        de = ae + Math.floor((ce - ae) / 2);
      for (let ue = ce - 1; ue >= de; ue--) O(re, ue, te, "line");
      if (re !== oe) {
        const ue = Math.min(re, oe),
          pe = Math.max(re, oe);
        for (let me = ue; me <= pe; me++) O(me, de, ee, "line");
        !o && de >= 0 && de < P && (O(re, de, re < oe ? "\u250C" : "\u2510", "corner"), O(oe, de, re < oe ? "\u2518" : "\u2514", "corner"));
      }
      for (let ue = de - 1; ue > ae; ue--) O(oe, ue, te, "line");
      if (X.markerAt === "from") {
        const ue = Wkt(X.type, o, "up"),
          pe = ce - 1;
        for (let me = 0; me < ue.length; me++) O(re - Math.floor(ue.length / 2) + me, pe, ue[me], "arrow");
      }
      if (X.markerAt === "to") {
        const pe = X.type === "inheritance" || X.type === "realization" ? "down" : "up",
          me = Wkt(X.type, o, pe),
          fe = ae + 1;
        for (let be = 0; be < me.length; be++) O(oe - Math.floor(me.length / 2) + be, fe, me[be], "arrow");
      }
    } else {
      const ce = Math.max(se, Q.y + Q.height - 1) + 2;
      $kt(M, A, ce + 1), I$t(N, A, ce + 1);
      for (let ue = se + 1; ue <= ce; ue++) O(re, ue, te, "line");
      const ae = Math.min(re, oe),
        de = Math.max(re, oe);
      for (let ue = ae; ue <= de; ue++) O(ue, ce, ee, "line");
      for (let ue = ce - 1; ue >= Q.y + Q.height; ue--) O(oe, ue, te, "line");
      if (X.markerAt === "from") {
        const ue = Wkt(X.type, o, "down"),
          pe = se + 1;
        for (let me = 0; me < ue.length; me++) O(re - Math.floor(ue.length / 2) + me, pe, ue[me], "arrow");
      }
      if (X.markerAt === "to") {
        const ue = Wkt(X.type, o, "up"),
          pe = Q.y + Q.height;
        for (let me = 0; me < ue.length; me++) O(oe - Math.floor(ue.length / 2) + me, pe, ue[me], "arrow");
      }
    }
    if (G.label) {
      const ce = t$(G.label),
        ae = Math.max(...ce.map(ge => ge.length)) + 2;
      let de, ue;
      if (se < le) de = Math.floor((se + 1 + le - 1) / 2), ue = Math.floor((re + oe) / 2);else if (Q.y + Q.height - 1 < Y.y) {
        const ge = Q.y + Q.height - 1;
        de = Math.floor((ge + 1 + Y.y - 1) / 2), ue = Math.floor((re + oe) / 2);
      } else de = Math.max(se, Q.y + Q.height - 1) + 2, ue = Math.floor((re + oe) / 2);
      let pe = de;
      const me = Math.floor(ce.length / 2);
      let fe = !1;
      for (let ge = 0; ge < ce.length; ge++) {
        const _e = pe - me + ge,
          Ee = ue - Math.floor(ae / 2),
          ye = Math.max(0, Ee);
        for (let Te = ye; Te < ye + ae; Te++) if (j(Te, _e, ie)) {
          fe = !0;
          break;
        }
        if (fe) break;
      }
      if (fe) {
        const ge = se + 1,
          _e = le - 1;
        for (let Ee = ge; Ee <= _e; Ee++) {
          let ye = !0;
          const Te = ue - Math.floor(ae / 2),
            Ce = Math.max(0, Te);
          for (let De = Ce; De < Ce + ae; De++) if (j(De, Ee, ie)) {
            ye = !1;
            break;
          }
          if (ye) {
            pe = Ee;
            break;
          }
        }
      }
      const be = pe - me;
      for (let ge = 0; ge < ce.length; ge++) {
        const _e = ` ${ce[ge]} `,
          Ee = ue - Math.floor(_e.length / 2),
          ye = Math.max(0, Ee),
          Te = be + ge,
          Ce = ye + _e.length;
        Ce > 0 && Te >= 0 && ($kt(M, Math.max(Ce, 1), Math.max(Te + 1, 1)), I$t(N, Math.max(Ce, 1), Math.max(Te + 1, 1)));
        for (let De = 0; De < _e.length; De++) {
          const Re = ye + De;
          Re >= 0 && Te >= 0 && O(Re, Te, _e[De], "text");
        }
      }
    }
  }
  return S9r(M, {
    roleCanvas: N,
    colorMode: n,
    theme: i
  });
}
function bYh(t) {
  const e = {
      entities: [],
      relationships: []
    },
    n = new Map();
  let i = null;
  for (let r = 1; r < t.length; r++) {
    const s = t[r];
    if (i) {
      if (s === "}") {
        i = null;
        continue;
      }
      const l = IK1(s);
      l && i.attributes.push(l);
      continue;
    }
    const o = s.match(/^(\S+)\s*\{$/);
    if (o) {
      const l = o[1];
      i = z1a(n, l);
      continue;
    }
    const a = xK1(s);
    if (a) {
      z1a(n, a.entity1), z1a(n, a.entity2), e.relationships.push(a);
      continue;
    }
  }
  return e.entities = [...n.values()], e;
}
function z1a(t, e) {
  let n = t.get(e);
  return n || (n = {
    id: e,
    label: e,
    attributes: []
  }, t.set(e, n)), n;
}
function IK1(t) {
  const e = t.match(/^(\S+)\s+(\S+)(?:\s+(.+))?$/);
  if (!e) return null;
  const n = e[1],
    i = e[2],
    r = e[3]?.trim() ?? "",
    s = [];
  let o;
  const a = r.match(/"([^"]*)"/);
  a && (o = XY(a[1]));
  const l = r.replace(/"[^"]*"/, "").trim();
  for (const c of l.split(/\s+/)) {
    const u = c.toUpperCase();
    (u === "PK" || u === "FK" || u === "UK") && s.push(u);
  }
  return {
    type: n,
    name: i,
    keys: s,
    comment: o
  };
}
function xK1(t) {
  const e = t.match(/^(\S+)\s+([|o}{]+(?:--|\.\.)[|o}{]+)\s+(\S+)\s*:\s*(.+)$/);
  if (!e) return null;
  const n = e[1],
    i = e[2],
    r = e[3],
    s = e[4].trim().replace(/^["']|["']$/g, ""),
    o = XY(s),
    a = i.match(/^([|o}{]+)(--|\.\.?)([|o}{]+)$/);
  if (!a) return null;
  const l = a[1],
    c = a[2],
    u = a[3],
    d = yYh(l),
    h = yYh(u),
    p = c === "--";
  return !d || !h ? null : {
    entity1: n,
    entity2: r,
    cardinality1: d,
    cardinality2: h,
    label: o,
    identifying: p
  };
}
function yYh(t) {
  const e = t.split("").sort().join("");
  return e === "||" ? "one" : e === "o|" ? "zero-one" : e === "|}" || e === "{|" ? "many" : e === "{o" || e === "o{" ? "zero-many" : null;
}
function AK1(t) {
  return /^[\u250C\u2510\u2514\u2518\u251C\u2524\u252C\u2534\u253C\u2502\u2500\u256D\u256E\u2570\u256F+\-|]$/.test(t) ? "border" : "text";
}
function RK1(t) {
  return `${t.keys.length > 0 ? t.keys.join(",") + " " : "   "}${t.type} ${t.name}`;
}
function PK1(t) {
  const e = t$(t.label),
    n = t.attributes.map(RK1);
  return n.length === 0 ? [e] : [e, n];
}
function w9r(t, e, n = !1) {
  if (e) switch (t) {
    case "one":
      return "|";
    case "zero-one":
      return "o|";
    case "many":
      return n ? "<" : ">";
    case "zero-many":
      return n ? "o<" : ">o";
  } else switch (t) {
    case "one":
      return "\u2502";
    case "zero-one":
      return "\u25CB\u2502";
    case "many":
      return n ? "\u255F" : "\u2562";
    case "zero-many":
      return n ? "\u25CB\u255F" : "\u2562\u25CB";
  }
}
function MK1(t) {
  const e = new Set(),
    n = [],
    i = new Map();
  for (const s of t.entities) i.set(s.id, new Set());
  for (const s of t.relationships) i.get(s.entity1)?.add(s.entity2), i.get(s.entity2)?.add(s.entity1);
  function r(s, o) {
    const a = [s];
    for (; a.length > 0;) {
      const l = a.pop();
      if (!e.has(l)) {
        e.add(l), o.add(l);
        for (const c of i.get(l) ?? []) e.has(c) || a.push(c);
      }
    }
  }
  for (const s of t.entities) if (!e.has(s.id)) {
    const o = new Set();
    r(s.id, o), o.size > 0 && n.push(o);
  }
  return n;
}
function DK1(t, e, n, i) {
  const r = t.split(`
`).map(M => M.trim()).filter(M => M.length > 0 && !M.startsWith("%%")),
    s = bYh(r);
  if (s.entities.length === 0) return "";
  const o = e.useAscii,
    a = 6,
    l = 4,
    c = 6,
    u = new Map(),
    d = new Map(),
    h = new Map(),
    p = new Map();
  for (const M of s.entities) {
    p.set(M.id, M);
    const N = PK1(M);
    u.set(M.id, N);
    let O = 0;
    for (const H of N) for (const W of H) O = Math.max(O, W.length);
    const U = O + 4;
    let j = 0;
    for (const H of N) j += Math.max(H.length, 1);
    const $ = j + (N.length - 1) + 2;
    d.set(M.id, U), h.set(M.id, $);
  }
  const f = MK1(s),
    g = new Map();
  let _ = 0;
  for (const M of f) {
    const N = s.entities.filter(W => M.has(W.id)),
      O = Math.max(2, Math.ceil(Math.sqrt(N.length)));
    let U = 0,
      j = 0,
      $ = 0;
    const H = _;
    for (const W of N) {
      const z = d.get(W.id),
        K = h.get(W.id);
      $ >= O && (_ += j + l, U = 0, j = 0, $ = 0), g.set(W.id, {
        entity: W,
        sections: u.get(W.id),
        x: U,
        y: _,
        width: z,
        height: K
      }), U += z + a, j = Math.max(j, K), $++;
    }
    _ += j + c;
  }
  let b = 0,
    y = 0;
  for (const M of g.values()) b = Math.max(b, M.x + M.width), y = Math.max(y, M.y + M.height);
  b += 4, y += 2;
  const S = QY(b - 1, y - 1),
    k = ogi(b - 1, y - 1);
  function w(M, N, O, U) {
    M >= 0 && M < S.length && N >= 0 && N < (S[0]?.length ?? 0) && (S[M][N] = O, agi(k, M, N, U));
  }
  for (const M of g.values()) {
    const N = dYh(M.sections, o);
    for (let O = 0; O < N.length; O++) for (let U = 0; U < N[0].length; U++) {
      const j = N[O][U];
      if (j !== " ") {
        const $ = M.x + O,
          H = M.y + U;
        $ < b && H < y && w($, H, j, AK1(j));
      }
    }
  }
  const T = o ? "-" : "\u2500",
    I = o ? "|" : "\u2502",
    A = o ? "." : "\u254C",
    P = o ? ":" : "\u250A";
  for (const M of s.relationships) {
    const N = g.get(M.entity1),
      O = g.get(M.entity2);
    if (!N || !O) continue;
    const U = M.identifying ? T : A,
      j = M.identifying ? I : P,
      $ = N.x + Math.floor(N.width / 2),
      H = N.y + Math.floor(N.height / 2),
      W = O.x + Math.floor(O.width / 2),
      z = O.y + Math.floor(O.height / 2);
    if (Math.abs(H - z) < Math.max(N.height, O.height)) {
      const [G, Y] = $ < W ? [N, O] : [O, N],
        [Q, X] = $ < W ? [M.cardinality1, M.cardinality2] : [M.cardinality2, M.cardinality1],
        ee = G.x + G.width,
        te = Y.x - 1,
        ie = G.y + Math.floor(G.height / 2);
      for (let oe = ee; oe <= te; oe++) w(oe, ie, U, "line");
      const re = w9r(Q, o, !1);
      for (let oe = 0; oe < re.length; oe++) w(ee + oe, ie, re[oe], "arrow");
      const se = w9r(X, o, !0);
      for (let oe = 0; oe < se.length; oe++) w(te - se.length + 1 + oe, ie, se[oe], "arrow");
      if (M.label) {
        const oe = t$(M.label),
          le = Math.floor((ee + te) / 2);
        for (let ce = 0; ce < oe.length; ce++) {
          const ae = oe[ce],
            de = Math.max(ee, le - Math.floor(ae.length / 2)),
            ue = ie + 1 + ce;
          $kt(S, Math.max(de + ae.length, 1), Math.max(ue + 1, 1)), I$t(k, Math.max(de + ae.length, 1), Math.max(ue + 1, 1));
          for (let pe = 0; pe < ae.length; pe++) {
            const me = de + pe;
            me >= ee && me <= te && w(me, ue, ae[pe], "text");
          }
        }
      }
    } else {
      const [G, Y] = H < z ? [N, O] : [O, N],
        [Q, X] = H < z ? [M.cardinality1, M.cardinality2] : [M.cardinality2, M.cardinality1],
        ee = G.y + G.height,
        te = Y.y - 1,
        ie = G.x + Math.floor(G.width / 2);
      for (let ce = ee; ce <= te; ce++) w(ie, ce, j, "line");
      const re = Y.x + Math.floor(Y.width / 2);
      if (ie !== re) {
        const ce = Math.floor((ee + te) / 2),
          ae = Math.min(ie, re),
          de = Math.max(ie, re);
        for (let ue = ae; ue <= de; ue++) w(ue, ce, U, "line");
        for (let ue = ce + 1; ue <= te; ue++) w(re, ue, j, "line");
      }
      const se = w9r(Q, o, !1);
      for (let ce = 0; ce < se.length; ce++) w(ie - Math.floor(se.length / 2) + ce, ee, se[ce], "arrow");
      const oe = ie !== re ? re : ie,
        le = w9r(X, o, !0);
      for (let ce = 0; ce < le.length; ce++) w(oe - Math.floor(le.length / 2) + ce, te, le[ce], "arrow");
      if (M.label) {
        const ce = t$(M.label),
          de = Math.floor((ee + te) / 2) - Math.floor((ce.length - 1) / 2);
        for (let ue = 0; ue < ce.length; ue++) {
          const pe = ce[ue],
            me = ie + 2,
            fe = de + ue;
          if (fe >= 0) for (let be = 0; be < pe.length; be++) {
            const ge = me + be;
            ge >= 0 && ($kt(S, ge + 1, fe + 1), I$t(k, ge + 1, fe + 1), w(ge, fe, pe[be], "text"));
          }
        }
      }
    }
  }
  return S9r(S, {
    roleCanvas: k,
    colorMode: n,
    theme: i
  });
}
function SYh(t) {
  const e = {},
    n = {},
    i = [];
  let r,
    s = !1;
  for (const o of t) {
    if (/^xychart(-beta)?\b/i.test(o)) {
      /\bhorizontal\b/i.test(o) && (s = !0);
      continue;
    }
    const a = o.match(/^title\s+"([^"]+)"/);
    if (a) {
      r = a[1];
      continue;
    }
    const l = o.match(/^x-axis\s+(?:"([^"]*)"\s*)?\[([^\]]+)\]/);
    if (l) {
      l[1] && (e.title = l[1]), e.categories = l[2].split(",").map(f => f.trim());
      continue;
    }
    const c = o.match(/^x-axis\s+(?:"([^"]*)"\s+)?(-?\d+(?:\.\d+)?)\s*-->\s*(-?\d+(?:\.\d+)?)/);
    if (c) {
      c[1] && (e.title = c[1]), e.range = {
        min: parseFloat(c[2]),
        max: parseFloat(c[3])
      };
      continue;
    }
    const u = o.match(/^y-axis\s+(?:"([^"]*)"\s+)?(-?\d+(?:\.\d+)?)\s*-->\s*(-?\d+(?:\.\d+)?)/);
    if (u) {
      u[1] && (n.title = u[1]), n.range = {
        min: parseFloat(u[2]),
        max: parseFloat(u[3])
      };
      continue;
    }
    const d = o.match(/^y-axis\s+"([^"]+)"\s*$/);
    if (d) {
      n.title = d[1];
      continue;
    }
    const h = o.match(/^bar\s+\[([^\]]+)\]/);
    if (h) {
      i.push({
        type: "bar",
        data: kYh(h[1])
      });
      continue;
    }
    const p = o.match(/^line\s+\[([^\]]+)\]/);
    if (p) {
      i.push({
        type: "line",
        data: kYh(p[1])
      });
      continue;
    }
  }
  if (!n.range && i.length > 0) {
    const o = i.flatMap(u => u.data);
    let a = Math.min(...o),
      l = Math.max(...o);
    const c = l - a || 1;
    a = a - c * .1, l = l + c * .1, a > 0 && a < c * .5 && (a = 0), n.range = {
      min: a,
      max: l
    };
  }
  return n.range || (n.range = {
    min: 0,
    max: 100
  }), {
    title: r,
    horizontal: s,
    xAxis: e,
    yAxis: n,
    series: i
  };
}
function kYh(t) {
  return t.split(",").map(e => parseFloat(e.trim()));
}
function wYh(t) {
  const e = t.replace("#", ""),
    n = parseInt(e.substring(0, 2), 16) / 255,
    i = parseInt(e.substring(2, 4), 16) / 255,
    r = parseInt(e.substring(4, 6), 16) / 255,
    s = Math.max(n, i, r),
    o = Math.min(n, i, r),
    a = (s + o) / 2;
  if (s === o) return [0, 0, a * 100];
  const l = s - o,
    c = a > .5 ? l / (2 - s - o) : l / (s + o);
  let u;
  return s === n ? u = ((i - r) / l + (i < r ? 6 : 0)) / 6 : s === i ? u = ((r - n) / l + 2) / 6 : u = ((n - i) / l + 4) / 6, [u * 360, c * 100, a * 100];
}
function NK1(t, e, n) {
  const i = e / 100,
    r = n / 100,
    s = (1 - Math.abs(2 * r - 1)) * i,
    o = s * (1 - Math.abs(t / 60 % 2 - 1)),
    a = r - s / 2;
  let l, c, u;
  t < 60 ? (l = s, c = o, u = 0) : t < 120 ? (l = o, c = s, u = 0) : t < 180 ? (l = 0, c = s, u = o) : t < 240 ? (l = 0, c = o, u = s) : t < 300 ? (l = o, c = 0, u = s) : (l = s, c = 0, u = o);
  const d = h => Math.round((h + a) * 255).toString(16).padStart(2, "0");
  return `#${d(l)}${d(c)}${d(u)}`;
}
function CYh(t) {
  return /^#[0-9a-fA-F]{6}$/.test(t);
}
function LK1(t) {
  return wYh(t)[2] < 50;
}
function TYh(t, e, n) {
  if (t === 0) return e;
  const i = CYh(e) ? e : mgi,
    r = n && CYh(n) ? n : void 0,
    [s, o] = wYh(i),
    a = Math.max(55, Math.min(85, o)),
    l = Math.ceil(t / 2),
    c = t % 2 === 1,
    u = r && LK1(r) ? !c : c,
    d = u ? Math.max(25, 48 - l * 13) : Math.min(78, 55 + l * 11),
    h = (u ? -8 : 12) * l,
    p = ((s + h) % 360 + 360) % 360;
  return NK1(p, a, d);
}
function EYh(t, e) {
  const n = e.accent ?? mgi;
  return t <= 1 ? [n] : Array.from({
    length: t
  }, (i, r) => TYh(r, n, e.bg));
}