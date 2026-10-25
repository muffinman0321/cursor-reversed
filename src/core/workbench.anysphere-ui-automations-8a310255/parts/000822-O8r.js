function O8r(r, e) {
  const a = r.gridCoord,
    s = e.config.useAscii;
  let l = 0;
  for (let M = 0; M < 2; M++) l += e.columnWidth.get(a.x + M) ?? 0;
  let u = 0;
  for (let M = 0; M < 2; M++) u += e.rowHeight.get(a.y + M) ?? 0;
  const p = {
      x: 0,
      y: 0
    },
    m = {
      x: l,
      y: u
    },
    b = Og(Math.max(p.x, m.x), Math.max(p.y, m.y)),
    g = FC(r.shape, s),
    _ = r.shape === "state-end",
    k = s ? _ ? "=" : "-" : _ ? "\u2550" : "\u2500",
    x = s ? _ ? "\u2016" : "|" : _ ? "\u2551" : "\u2502",
    E = _ ? s ? {
      tl: "#",
      tr: "#",
      bl: "#",
      br: "#"
    } : {
      tl: "\u2554",
      tr: "\u2557",
      bl: "\u255A",
      br: "\u255D"
    } : g;
  for (let M = p.x + 1; M < m.x; M++) b[M][p.y] = k;
  for (let M = p.x + 1; M < m.x; M++) b[M][m.y] = k;
  for (let M = p.y + 1; M < m.y; M++) b[p.x][M] = x;
  for (let M = p.y + 1; M < m.y; M++) b[m.x][M] = x;
  b[p.x][p.y] = E.tl, b[m.x][p.y] = E.tr, b[p.x][m.y] = E.bl, b[m.x][m.y] = E.br;
  const A = r.displayLabel,
    $ = Nf(A),
    R = p.y + Math.floor(u / 2) - Math.floor(($.length - 1) / 2);
  for (let M = 0; M < $.length; M++) {
    const P = $[M],
      j = p.x + Math.floor(l / 2) - Math.ceil(P.length / 2) + 1;
    for (let L = 0; L < P.length; L++) j + L >= 0 && j + L < b.length && R + M >= 0 && R + M < b[0].length && (b[j + L][R + M] = P[L]);
  }
  return b;
}
function z8r(r, e) {
  return F8r(r, e);
}
function bUt(r, e, a = 1) {
  let s = 0;
  for (const M of r) for (const P of M) s = Math.max(s, P.length);
  const u = s + 2 * a + 2;
  let p = 0;
  for (const M of r) p += Math.max(M.length, 1);
  const m = r.length - 1,
    b = p + m + 2,
    g = e ? "-" : "\u2500",
    _ = e ? "|" : "\u2502",
    k = e ? "+" : "\u250C",
    x = e ? "+" : "\u2510",
    C = e ? "+" : "\u2514",
    E = e ? "+" : "\u2518",
    A = e ? "+" : "\u251C",
    $ = e ? "+" : "\u2524",
    I = Og(u - 1, b - 1);
  I[0][0] = k;
  for (let M = 1; M < u - 1; M++) I[M][0] = g;
  I[u - 1][0] = x, I[0][b - 1] = C;
  for (let M = 1; M < u - 1; M++) I[M][b - 1] = g;
  I[u - 1][b - 1] = E;
  for (let M = 1; M < b - 1; M++) I[0][M] = _, I[u - 1][M] = _;
  let R = 1;
  for (let M = 0; M < r.length; M++) {
    const P = r[M],
      j = P.length > 0 ? P : [""];
    for (const L of j) {
      const z = 1 + a;
      for (let B = 0; B < L.length; B++) I[z + B][R] = L[B];
      R++;
    }
    if (M < r.length - 1) {
      I[0][R] = A;
      for (let L = 1; L < u - 1; L++) I[L][R] = g;
      I[u - 1][R] = $, R++;
    }
  }
  return I;
}
function Zje(r, e, a, s, l, u, p = "solid") {
  const m = N0(e, a),
    b = [],
    g = UTr[p],
    _ = u ? g.h.ascii : g.h.unicode,
    k = u ? g.v.ascii : g.v.unicode;
  if (cr(m, ps)) for (let x = e.y - s; x >= a.y - l; x--) b.push({
    x: e.x,
    y: x
  }), r[e.x][x] = k;else if (cr(m, jo)) for (let x = e.y + s; x <= a.y + l; x++) b.push({
    x: e.x,
    y: x
  }), r[e.x][x] = k;else if (cr(m, ms)) for (let x = e.x - s; x >= a.x - l; x--) b.push({
    x,
    y: e.y
  }), r[x][e.y] = _;else if (cr(m, Vo)) for (let x = e.x + s; x <= a.x + l; x++) b.push({
    x,
    y: e.y
  }), r[x][e.y] = _;else if (cr(m, v3)) {
    for (let x = e.x - s; x >= a.x; x--) b.push({
      x,
      y: e.y
    }), r[x][e.y] = _;
    for (let x = e.y - 1; x >= a.y - l; x--) b.push({
      x: a.x,
      y: x
    }), r[a.x][x] = k;
  } else if (cr(m, e6)) {
    for (let x = e.x + s; x <= a.x; x++) b.push({
      x,
      y: e.y
    }), r[x][e.y] = _;
    for (let x = e.y - 1; x >= a.y - l; x--) b.push({
      x: a.x,
      y: x
    }), r[a.x][x] = k;
  } else if (cr(m, t6)) {
    for (let x = e.x - s; x >= a.x; x--) b.push({
      x,
      y: e.y
    }), r[x][e.y] = _;
    for (let x = e.y + 1; x <= a.y + l; x++) b.push({
      x: a.x,
      y: x
    }), r[a.x][x] = k;
  } else if (cr(m, BC)) if (a.x - e.x <= 1) for (let C = e.y + s; C <= a.y + l; C++) b.push({
    x: e.x,
    y: C
  }), r[e.x][C] = k;else {
    for (let C = e.x + s; C <= a.x; C++) b.push({
      x: C,
      y: e.y
    }), r[C][e.y] = _;
    for (let C = e.y + 1; C <= a.y + l; C++) b.push({
      x: a.x,
      y: C
    }), r[a.x][C] = k;
  }
  return b;
}
function B8r(r, e) {
  if (e.path.length === 0) {
    const _ = Mb(r.canvas);
    return [_, _, _, _, _, _];
  }
  const a = H8r(r, e),
    [s, l, u] = U8r(r, e.path, e.style),
    p = G8r(r, e.path, l[0], e.from.shape);
  let m;
  e.hasArrowEnd ? m = yUt(r, l[l.length - 1], u[u.length - 1]) : m = Mb(r.canvas);
  let b;
  if (e.hasArrowStart && l.length > 0) {
    const k = l[0][0],
      x = q8r(u[0]),
      C = {
        x: k.x,
        y: k.y
      };
    cr(u[0], Vo) ? C.x = k.x - 1 : cr(u[0], ms) ? C.x = k.x + 1 : cr(u[0], jo) ? C.y = k.y - 1 : cr(u[0], ps) && (C.y = k.y + 1), b = yUt(r, [k, C], x);
  } else b = Mb(r.canvas);
  const g = W8r(r, e.path);
  return [s, p, m, b, g, a];
}
function q8r(r) {
  return cr(r, ps) ? jo : cr(r, jo) ? ps : cr(r, ms) ? Vo : cr(r, Vo) ? ms : cr(r, v3) ? BC : cr(r, e6) ? t6 : cr(r, t6) ? e6 : cr(r, BC) ? v3 : BP;
}
function U8r(r, e, a = "solid") {
  const s = Mb(r.canvas);
  let l = e[0];
  const u = [],
    p = [];
  for (let m = 1; m < e.length; m++) {
    const b = e[m],
      g = OC(r, l),
      _ = OC(r, b);
    if (Uje(g, _)) {
      l = b;
      continue;
    }
    const k = N0(l, b),
      x = Zje(s, g, _, 1, -1, r.config.useAscii, a);
    x.length === 0 && x.push(g), u.push(x), p.push(k), l = b;
  }
  return [s, u, p];
}
function G8r(r, e, a, s) {
  const l = Mb(r.canvas);
  if (r.config.useAscii || s === "state-start" || s === "state-end") return l;
  const u = a[0],
    p = N0(e[0], e[1]);
  return cr(p, ps) ? l[u.x][u.y + 1] = "\u2534" : cr(p, jo) ? l[u.x][u.y - 1] = "\u252C" : cr(p, ms) ? l[u.x + 1][u.y] = "\u2524" : cr(p, Vo) && (l[u.x - 1][u.y] = "\u251C"), l;
}
function yUt(r, e, a) {
  const s = Mb(r.canvas);
  if (e.length === 0) return s;
  const l = e[0],
    u = e[e.length - 1];
  let p = N0(l, u);
  (e.length === 1 || cr(p, BP)) && (p = a);
  let m;
  return r.config.useAscii ? cr(p, ps) ? m = "^" : cr(p, jo) ? m = "v" : cr(p, ms) ? m = "<" : cr(p, Vo) ? m = ">" : cr(a, ps) ? m = "^" : cr(a, jo) ? m = "v" : cr(a, ms) ? m = "<" : cr(a, Vo) ? m = ">" : m = "*" : cr(p, ps) ? m = "\u25B2" : cr(p, jo) ? m = "\u25BC" : cr(p, ms) ? m = "\u25C4" : cr(p, Vo) ? m = "\u25BA" : cr(p, e6) ? m = "\u25E5" : cr(p, v3) ? m = "\u25E4" : cr(p, BC) ? m = "\u25E2" : cr(p, t6) ? m = "\u25E3" : cr(a, ps) ? m = "\u25B2" : cr(a, jo) ? m = "\u25BC" : cr(a, ms) ? m = "\u25C4" : cr(a, Vo) ? m = "\u25BA" : cr(a, e6) ? m = "\u25E5" : cr(a, v3) ? m = "\u25E4" : cr(a, BC) ? m = "\u25E2" : cr(a, t6) ? m = "\u25E3" : m = "\u25CF", s[u.x][u.y] = m, s;
}
function W8r(r, e) {
  const a = Mb(r.canvas);
  for (let s = 1; s < e.length - 1; s++) {
    const l = e[s],
      u = OC(r, l),
      p = N0(e[s - 1], l),
      m = N0(l, e[s + 1]);
    let b;
    r.config.useAscii ? b = "+" : cr(p, Vo) && cr(m, jo) || cr(p, ps) && cr(m, ms) ? b = "\u2510" : cr(p, Vo) && cr(m, ps) || cr(p, jo) && cr(m, ms) ? b = "\u2518" : cr(p, ms) && cr(m, jo) || cr(p, ps) && cr(m, Vo) ? b = "\u250C" : cr(p, ms) && cr(m, ps) || cr(p, jo) && cr(m, Vo) ? b = "\u2514" : b = "+", a[u.x][u.y] = b;
  }
  return a;
}
function H8r(r, e) {
  const a = Mb(r.canvas);
  if (e.text.length === 0) return a;
  const s = iEr(r, e.labelLine);
  let l;
  if (e.path.length >= 2) {
    const u = e.path[0].y,
      p = e.path[e.path.length - 1].y;
    p < u ? l = !0 : p > u && (l = !1);
  }
  return V8r(a, s, e.text, l), a;
}
function V8r(r, e, a, s) {
  if (e.length < 2) return;
  const l = Math.min(e[0].x, e[1].x),
    u = Math.max(e[0].x, e[1].x),
    p = Math.min(e[0].y, e[1].y),
    m = Math.max(e[0].y, e[1].y),
    b = l + Math.floor((u - l) / 2);
  let g = p + Math.floor((m - p) / 2);
  if (s !== void 0 && l === u) {
    const x = m - p,
      C = Math.max(1, Math.floor(x / 4));
    s ? g = g + C : g = g - C;
  }
  const _ = Nf(a),
    k = g - Math.floor((_.length - 1) / 2);
  for (let x = 0; x < _.length; x++) {
    const C = _[x],
      E = b - Math.floor(C.length / 2);
    w8r(r, {
      x: E,
      y: k + x
    }, C);
  }
}
function bq(r, e, a) {
  const s = e.gridCoord;
  let l = 0;
  for (let b = 0; b < 2; b++) l += r.columnWidth.get(s.x + b) ?? 0;
  let u = 0;
  for (let b = 0; b < 2; b++) u += r.rowHeight.get(s.y + b) ?? 0;
  const p = {
      width: l + 1,
      height: u + 1,
      labelArea: {
        x: 0,
        y: 0,
        width: 0,
        height: 0
      },
      gridColumns: [0, 0, 0],
      gridRows: [0, 0, 0]
    },
    m = e.drawingCoord;
  return D8r(e.shape, a, p, m);
}
function Z8r(r, e, a) {
  const s = Mb(r.canvas);
  if (!e.pathToJunction || e.pathToJunction.length === 0) return [s, s, s, s, s, s];
  const l = Mb(r.canvas),
    u = r.config.useAscii,
    p = e.pathToJunction.map((_, k) => a.type === "fan-in" && k === 0 ? bq(r, e.from, e.startDir) : a.type === "fan-out" && k === e.pathToJunction.length - 1 ? bq(r, e.to, e.endDir) : OC(r, _));
  for (let _ = 1; _ < p.length; _++) {
    const k = p[_ - 1],
      x = p[_];
    Uje(k, x) || Zje(l, k, x, 1, -1, u, e.style);
  }
  const m = Mb(r.canvas);
  for (let _ = 1; _ < e.pathToJunction.length - 1; _++) {
    const k = e.pathToJunction[_],
      x = OC(r, k),
      C = N0(e.pathToJunction[_ - 1], k),
      E = N0(k, e.pathToJunction[_ + 1]);
    let A;
    u ? A = "+" : cr(C, Vo) && cr(E, jo) || cr(C, ps) && cr(E, ms) ? A = "\u2510" : cr(C, Vo) && cr(E, ps) || cr(C, jo) && cr(E, ms) ? A = "\u2518" : cr(C, ms) && cr(E, jo) || cr(C, ps) && cr(E, Vo) ? A = "\u250C" : cr(C, ms) && cr(E, ps) || cr(C, jo) && cr(E, Vo) ? A = "\u2514" : A = "+", m[x.x][x.y] = A;
  }
  const b = Mb(r.canvas);
  if (a.type === "fan-in" && e.pathToJunction.length >= 2) {
    const _ = p[0],
      k = N0(e.pathToJunction[0], e.pathToJunction[1]);
    u || (cr(k, ps) ? b[_.x][_.y] = "\u2534" : cr(k, jo) ? b[_.x][_.y] = "\u252C" : cr(k, ms) ? b[_.x][_.y] = "\u2524" : cr(k, Vo) && (b[_.x][_.y] = "\u251C"));
  }
  const g = Mb(r.canvas);
  return [l, b, s, s, m, g];
}
function K8r(r, e) {
  const a = Mb(r.canvas),
    s = Mb(r.canvas);
  if (e.sharedPath.length < 2) return [a, s];
  const l = r.config.useAscii,
    u = e.edges[0]?.style ?? "solid",
    p = r.config.graphDirection,
    m = e.sharedPath.map((b, g) => {
      if (e.type === "fan-in" && g === e.sharedPath.length - 1) {
        const _ = p === "TD" ? ps : ms;
        return bq(r, e.sharedNode, _);
      }
      if (e.type === "fan-out" && g === 0) {
        const _ = p === "TD" ? jo : Vo;
        return bq(r, e.sharedNode, _);
      }
      return OC(r, b);
    });
  for (let b = 1; b < m.length; b++) {
    const g = m[b - 1],
      _ = m[b];
    Uje(g, _) || Zje(a, g, _, 1, -1, l, u);
  }
  for (let b = 1; b < e.sharedPath.length - 1; b++) {
    const g = e.sharedPath[b],
      _ = OC(r, g),
      k = N0(e.sharedPath[b - 1], g),
      x = N0(g, e.sharedPath[b + 1]);
    let C;
    l ? C = "+" : cr(k, Vo) && cr(x, jo) || cr(k, ps) && cr(x, ms) ? C = "\u2510" : cr(k, Vo) && cr(x, ps) || cr(k, jo) && cr(x, ms) ? C = "\u2518" : cr(k, ms) && cr(x, jo) || cr(k, ps) && cr(x, Vo) ? C = "\u250C" : cr(k, ms) && cr(x, ps) || cr(k, jo) && cr(x, Vo) ? C = "\u2514" : C = "+", s[_.x][_.y] = C;
  }
  return [a, s];
}
function X8r(r, e) {
  const a = Mb(r.canvas);
  if (e.sharedPath.length < 2) return a;
  const s = e.sharedPath.length - 1,
    l = e.sharedPath[s - 1],
    u = e.sharedPath[s],
    p = N0(l, u),
    m = r.config.graphDirection,
    b = m === "TD" ? ps : ms,
    g = bq(r, e.sharedNode, b);
  m === "TD" ? g.y -= 1 : g.x -= 1;
  let _;
  return r.config.useAscii ? cr(p, ps) ? _ = "^" : cr(p, jo) ? _ = "v" : cr(p, ms) ? _ = "<" : cr(p, Vo) ? _ = ">" : _ = "v" : cr(p, ps) ? _ = "\u25B2" : cr(p, jo) ? _ = "\u25BC" : cr(p, ms) ? _ = "\u25C4" : cr(p, Vo) ? _ = "\u25BA" : _ = "\u25BC", a[g.x][g.y] = _, a;
}
function Y8r(r, e) {
  const a = Mb(r.canvas);
  if (!e.pathToJunction || e.pathToJunction.length < 2) return a;
  const s = e.pathToJunction.length - 1,
    l = e.pathToJunction[s - 1],
    u = e.pathToJunction[s],
    p = N0(l, u),
    m = r.config.graphDirection,
    b = m === "TD" ? ps : ms,
    g = bq(r, e.to, b);
  m === "TD" ? g.y -= 1 : g.x -= 1;
  let _;
  return r.config.useAscii ? cr(p, ps) ? _ = "^" : cr(p, jo) ? _ = "v" : cr(p, ms) ? _ = "<" : cr(p, Vo) ? _ = ">" : _ = "v" : cr(p, ps) ? _ = "\u25B2" : cr(p, jo) ? _ = "\u25BC" : cr(p, ms) ? _ = "\u25C4" : cr(p, Vo) ? _ = "\u25BA" : _ = "\u25BC", a[g.x][g.y] = _, a;
}
function J8r(r, e) {
  const a = Mb(r.canvas);
  if (!e.junctionPoint) return a;
  const s = OC(r, e.junctionPoint),
    l = r.config.useAscii;
  let u = !1,
    p = !1,
    m = !1,
    b = !1;
  if (e.sharedPath.length >= 2) {
    const _ = e.type === "fan-in" ? 0 : e.sharedPath.length - 1,
      k = e.type === "fan-in" ? 1 : e.sharedPath.length - 2,
      x = N0(e.sharedPath[_], e.sharedPath[k]);
    cr(x, jo) ? p = !0 : cr(x, ps) ? u = !0 : cr(x, Vo) ? b = !0 : cr(x, ms) && (m = !0);
  }
  for (const _ of e.edges) if (_.pathToJunction && _.pathToJunction.length >= 2) {
    const k = e.type === "fan-in" ? _.pathToJunction.length - 1 : 0,
      x = e.type === "fan-in" ? _.pathToJunction.length - 2 : 1,
      C = N0(_.pathToJunction[x], _.pathToJunction[k]);
    cr(C, jo) ? u = !0 : cr(C, ps) ? p = !0 : cr(C, Vo) ? m = !0 : cr(C, ms) && (b = !0);
  }
  let g;
  return l ? g = "+" : u && p && m && b ? g = "\u253C" : p && m && b && !u ? g = "\u252C" : u && m && b && !p ? g = "\u2534" : u && p && b && !m ? g = "\u251C" : u && p && m && !b ? g = "\u2524" : m && b ? g = "\u2500" : u && p ? g = "\u2502" : p && b ? g = "\u250C" : p && m ? g = "\u2510" : u && b ? g = "\u2514" : u && m ? g = "\u2518" : g = "\u253C", a[s.x][s.y] = g, a;
}
function Q8r(r, e) {
  const a = r.maxX - r.minX,
    s = r.maxY - r.minY;
  if (a <= 0 || s <= 0) return Og(0, 0);
  const l = {
      x: 0,
      y: 0
    },
    u = {
      x: a,
      y: s
    },
    p = Og(a, s);
  if (e.config.useAscii) {
    for (let m = l.x + 1; m < u.x; m++) p[m][l.y] = "-";
    for (let m = l.x + 1; m < u.x; m++) p[m][u.y] = "-";
    for (let m = l.y + 1; m < u.y; m++) p[l.x][m] = "|";
    for (let m = l.y + 1; m < u.y; m++) p[u.x][m] = "|";
    p[l.x][l.y] = "+", p[u.x][l.y] = "+", p[l.x][u.y] = "+", p[u.x][u.y] = "+";
  } else {
    for (let m = l.x + 1; m < u.x; m++) p[m][l.y] = "\u2500";
    for (let m = l.x + 1; m < u.x; m++) p[m][u.y] = "\u2500";
    for (let m = l.y + 1; m < u.y; m++) p[l.x][m] = "\u2502";
    for (let m = l.y + 1; m < u.y; m++) p[u.x][m] = "\u2502";
    p[l.x][l.y] = "\u250C", p[u.x][l.y] = "\u2510", p[l.x][u.y] = "\u2514", p[u.x][u.y] = "\u2518";
  }
  return p;
}
function eEr(r, e) {
  const a = r.maxX - r.minX,
    s = r.maxY - r.minY;
  if (a <= 0 || s <= 0) return [Og(0, 0), {
    x: 0,
    y: 0
  }];
  const l = Og(a, s),
    u = Nf(r.name);
  for (let p = 0; p < u.length; p++) {
    const m = u[p],
      b = 1 + p;
    let g = Math.floor(a / 2) - Math.floor(m.length / 2);
    g < 1 && (g = 1);
    for (let _ = 0; _ < m.length; _++) g + _ < a && b < s && (l[g + _][b] = m[_]);
  }
  return [l, {
    x: r.minX,
    y: r.minY
  }];
}
function tEr(r) {
  function e(s) {
    return s.parent === null ? 0 : 1 + e(s.parent);
  }
  i(e, "getDepth");
  const a = [...r];
  return a.sort((s, l) => e(s) - e(l)), a;
}
function Kje(r, e, a, s) {
  for (let l = 0; l < e.length; l++) for (let u = 0; u < (e[0]?.length ?? 0); u++) {
    const p = e[l]?.[u];
    if (p && p !== " ") {
      const m = l + a.x,
        b = u + a.y;
      m >= 0 && b >= 0 && kQ(r, m, b, s);
    }
  }
}
function zP(r, e, a, s) {
  for (const l of e) Kje(r, l, a, s);
}
function nEr(r, e, a) {
  const s = i(l => /^[\u250C\u2510\u2514\u2518\u251C\u2524\u252C\u2534\u253C\u2502\u2500\u256D\u256E\u2570\u256F+\-|.':]$/.test(l), "isBorderChar");
  for (let l = 0; l < e.length; l++) for (let u = 0; u < (e[0]?.length ?? 0); u++) {
    const p = e[l]?.[u];
    if (p && p !== " ") {
      const m = l + a.x,
        b = u + a.y;
      m >= 0 && b >= 0 && kQ(r, m, b, s(p) ? "border" : "text");
    }
  }
}
function rEr(r) {
  const e = r.config.useAscii,
    a = {
      x: 0,
      y: 0
    },
    s = tEr(r.subgraphs);
  for (const x of s) {
    const C = Q8r(x, r),
      E = {
        x: x.minX,
        y: x.minY
      };
    r.canvas = DC(r.canvas, E, e, C), Kje(r.roleCanvas, C, E, "border");
  }
  for (const x of r.nodes) !x.drawn && x.drawingCoord && x.drawing && (r.canvas = DC(r.canvas, x.drawingCoord, e, x.drawing), nEr(r.roleCanvas, x.drawing, x.drawingCoord), x.drawn = !0);
  const l = [],
    u = [],
    p = [],
    m = [],
    b = [],
    g = [],
    _ = [],
    k = new Set();
  for (const x of r.edges) if (x.bundle && x.pathToJunction) {
    const C = x.bundle,
      [E, A,,, $, I] = Z8r(r, x, C);
    if (l.push(E), u.push($), b.push(A), g.push(I), !k.has(C)) {
      k.add(C);
      const [R, M] = K8r(r, C);
      if (l.push(R), u.push(M), C.type === "fan-in") {
        const j = X8r(r, C);
        p.push(j);
      }
      const P = J8r(r, C);
      _.push(P);
    }
    if (C.type === "fan-out" && x.hasArrowEnd) {
      const R = Y8r(r, x);
      p.push(R);
    }
  } else {
    const [C, E, A, $, I, R] = B8r(r, x);
    l.push(C), u.push(I), p.push(A), m.push($), b.push(E), g.push(R);
  }
  r.canvas = DC(r.canvas, a, e, ...l), zP(r.roleCanvas, l, a, "line"), r.canvas = DC(r.canvas, a, e, ...u), zP(r.roleCanvas, u, a, "corner"), r.canvas = DC(r.canvas, a, e, ..._), zP(r.roleCanvas, _, a, "junction"), r.canvas = DC(r.canvas, a, e, ...p), zP(r.roleCanvas, p, a, "arrow"), r.canvas = DC(r.canvas, a, e, ...b), zP(r.roleCanvas, b, a, "junction"), r.canvas = DC(r.canvas, a, e, ...m), zP(r.roleCanvas, m, a, "arrow"), r.canvas = DC(r.canvas, a, e, ...g), zP(r.roleCanvas, g, a, "text");
  for (const x of r.subgraphs) {
    if (x.nodes.length === 0) continue;
    const [C, E] = eEr(x, r);
    r.canvas = DC(r.canvas, E, e, C), Kje(r.roleCanvas, C, E, "text");
  }
  return r.canvas;
}
function OC(r, e, a) {
  const s = a ? {
    x: e.x + a.x,
    y: e.y + a.y
  } : e;
  let l = 0;
  for (let b = 0; b < s.x; b++) l += r.columnWidth.get(b) ?? 0;
  let u = 0;
  for (let b = 0; b < s.y; b++) u += r.rowHeight.get(b) ?? 0;
  const p = r.columnWidth.get(s.x) ?? 0,
    m = r.rowHeight.get(s.y) ?? 0;
  return {
    x: l + Math.floor(p / 2) + r.offsetX,
    y: u + Math.floor(m / 2) + r.offsetY
  };
}
function iEr(r, e) {
  return e.map(a => OC(r, a));
}
function CQ(r, e, a, s) {
  const l = s ?? sEr(r, e);
  if (r.grid.has(v$(a))) return l === "LR" ? CQ(r, e, {
    x: a.x,
    y: a.y + 4
  }, l) : CQ(r, e, {
    x: a.x + 4,
    y: a.y
  }, l);
  for (let u = 0; u < 3; u++) for (let p = 0; p < 3; p++) {
    const m = {
      x: a.x + u,
      y: a.y + p
    };
    r.grid.set(v$(m), e);
  }
  return e.gridCoord = a, a;
}
function aEr(r, e) {
  const a = e.gridCoord,
    s = r.config.boxBorderPadding,
    l = L8r(e.shape, e.displayLabel, {
      useAscii: r.config.useAscii,
      padding: s
    }),
    u = l.gridColumns,
    p = l.gridRows;
  for (let m = 0; m < u.length; m++) {
    const b = a.x + m,
      g = r.columnWidth.get(b) ?? 0;
    r.columnWidth.set(b, Math.max(g, u[m]));
  }
  for (let m = 0; m < p.length; m++) {
    const b = a.y + m,
      g = r.rowHeight.get(b) ?? 0;
    r.rowHeight.set(b, Math.max(g, p[m]));
  }
  if (a.x > 0) {
    const m = r.columnWidth.get(a.x - 1) ?? 0;
    r.columnWidth.set(a.x - 1, Math.max(m, r.config.paddingX));
  }
  if (a.y > 0) {
    let m = r.config.paddingY;
    cEr(r, e) && (m += 4);
    const b = r.rowHeight.get(a.y - 1) ?? 0;
    r.rowHeight.set(a.y - 1, Math.max(b, m));
  }
}
function wUt(r, e) {
  for (const a of e) r.columnWidth.has(a.x) || r.columnWidth.set(a.x, Math.floor(r.config.paddingX / 2)), r.rowHeight.has(a.y) || r.rowHeight.set(a.y, Math.floor(r.config.paddingY / 2));
}
function Xje(r, e) {
  return r.subgraphs.some(a => a.nodes.includes(e));
}
function vw(r, e) {
  let a = null;
  for (const s of r.subgraphs) s.nodes.includes(e) && (!a || oEr(a, s)) && (a = s);
  return a;
}
function oEr(r, e) {
  let a = e;
  for (; a !== null;) {
    if (a === r) return !0;
    a = a.parent;
  }
  return !1;
}
function sEr(r, e) {
  const a = vw(r, e);
  return a?.direction ? a.direction : r.config.graphDirection;
}
function cEr(r, e) {
  const a = vw(r, e);
  if (!a) return !1;
  let s = !1;
  for (const l of r.edges) if (l.to === e && vw(r, l.from) !== a) {
    s = !0;
    break;
  }
  if (!s) return !1;
  for (const l of a.nodes) {
    if (l === e || !l.gridCoord) continue;
    let u = !1;
    for (const p of r.edges) if (p.to === l && vw(r, p.from) !== a) {
      u = !0;
      break;
    }
    if (u && l.gridCoord.y < e.gridCoord.y) return !1;
  }
  return !0;
}
function _Ut(r, e) {
  if (e.nodes.length === 0) return;
  let a = 1e6,
    s = 1e6,
    l = -1e6,
    u = -1e6;
  for (const b of e.children) _Ut(r, b), b.nodes.length > 0 && (a = Math.min(a, b.minX), s = Math.min(s, b.minY), l = Math.max(l, b.maxX), u = Math.max(u, b.maxY));
  for (const b of e.nodes) {
    if (!b.drawingCoord || !b.drawing) continue;
    const g = b.drawingCoord.x,
      _ = b.drawingCoord.y,
      k = g + b.drawing.length - 1,
      x = _ + b.drawing[0].length - 1;
    a = Math.min(a, g), s = Math.min(s, _), l = Math.max(l, k), u = Math.max(u, x);
  }
  const p = 2,
    m = 2;
  e.minX = a - p, e.minY = s - p - m, e.maxX = l + p, e.maxY = u + p;
}
function lEr(r) {
  const a = r.subgraphs.filter(s => s.parent === null && s.nodes.length > 0);
  for (let s = 0; s < a.length; s++) for (let l = s + 1; l < a.length; l++) {
    const u = a[s],
      p = a[l];
    u.minX < p.maxX && u.maxX > p.minX && (u.maxY >= p.minY - 1 && u.minY < p.minY ? p.minY = u.maxY + 1 + 1 : p.maxY >= u.minY - 1 && p.minY < u.minY && (u.minY = p.maxY + 1 + 1)), u.minY < p.maxY && u.maxY > p.minY && (u.maxX >= p.minX - 1 && u.minX < p.minX ? p.minX = u.maxX + 1 + 1 : p.maxX >= u.minX - 1 && p.minX < u.minX && (u.minX = p.maxX + 1 + 1));
  }
}
function uEr(r) {
  for (const e of r.subgraphs) _Ut(r, e);
  lEr(r);
}
function dEr(r) {
  if (r.subgraphs.length === 0) return;
  let e = 0,
    a = 0;
  for (const u of r.subgraphs) e = Math.min(e, u.minX), a = Math.min(a, u.minY);
  const s = -e,
    l = -a;
  if (!(s === 0 && l === 0)) {
    r.offsetX = s, r.offsetY = l;
    for (const u of r.subgraphs) u.minX += s, u.minY += l, u.maxX += s, u.maxY += l;
    for (const u of r.nodes) u.drawingCoord && (u.drawingCoord.x += s, u.drawingCoord.y += l);
  }
}
function pEr(r) {
  const e = r.config.graphDirection,
    a = new Array(100).fill(0),
    s = new Set(),
    l = [];
  for (const x of r.nodes) {
    s.has(x.name) || l.push(x), s.add(x.name);
    for (const C of Yje(r, x)) s.add(C.name);
  }
  const u = l.filter(x => {
    const C = vw(r, x);
    if (!C) return !0;
    for (const E of r.edges) if (E.to === x && vw(r, E.from) !== C) return !1;
    return !0;
  });
  let p = !1,
    m = !1;
  for (const x of u) Xje(r, x) ? Yje(r, x).length > 0 && (m = !0) : p = !0;
  const b = e === "LR" && p && m;
  let g,
    _ = [];
  b ? (g = u.filter(x => !Xje(r, x)), _ = u.filter(x => Xje(r, x))) : g = u;
  for (const x of g) {
    const C = e === "LR" ? {
      x: 0,
      y: a[0]
    } : {
      x: a[0],
      y: 0
    };
    CQ(r, r.nodes[x.index], C), a[0] = a[0] + 4;
  }
  if (b && _.length > 0) for (const C of _) {
    const E = e === "LR" ? {
      x: 4,
      y: a[4]
    } : {
      x: a[4],
      y: 4
    };
    CQ(r, r.nodes[C.index], E), a[4] = a[4] + 4;
  }
  let k = g.length + _.length;
  for (; k < r.nodes.length;) {
    const x = k;
    for (const C of r.nodes) {
      if (C.gridCoord === null) continue;
      const E = C.gridCoord;
      for (const A of Yje(r, C)) {
        if (A.gridCoord !== null) continue;
        const $ = vw(r, C),
          I = vw(r, A),
          R = $ && $ === I && $.direction ? $.direction : r.config.graphDirection,
          M = R === "LR" ? E.x + 4 : E.y + 4;
        let P;
        R !== r.config.graphDirection ? P = R === "LR" ? E.y : E.x : P = a[M];
        const j = R === "LR" ? {
          x: M,
          y: P
        } : {
          x: P,
          y: M
        };
        CQ(r, r.nodes[A.index], j, R), R === r.config.graphDirection && (a[M] = P + 4), k++;
      }
    }
    if (k === x) break;
  }
  for (const x of r.nodes) aEr(r, x);
  r.bundles = R8r(r), j8r(r);
  for (const x of r.edges) {
    if (x.bundle && x.path.length > 0) {
      wUt(r, x.path), mUt(r, x);
      continue;
    }
    I8r(r, x), wUt(r, x.path), mUt(r, x);
  }
  for (const x of r.nodes) x.drawingCoord = OC(r, x.gridCoord), x.drawing = z8r(x, r);
  _8r(r.canvas, r.columnWidth, r.rowHeight), v8r(r.roleCanvas, r.columnWidth, r.rowHeight), uEr(r), dEr(r);
}
function mEr(r, e) {
  return r.edges.filter(a => a.from.name === e.name);
}
function Yje(r, e) {
  return mEr(r, e).map(a => a.to);
}
function vUt(r) {
  const e = {
      actors: [],
      messages: [],
      blocks: [],
      notes: []
    },
    a = new Set(),
    s = [];
  for (let l = 1; l < r.length; l++) {
    const u = r[l],
      p = u.match(/^(participant|actor)\s+(\S+?)(?:\s+as\s+(.+))?$/);
    if (p) {
      const x = p[1],
        C = p[2],
        E = p[3]?.trim() ?? C,
        A = Fg(E);
      a.has(C) || (a.add(C), e.actors.push({
        id: C,
        label: A,
        type: x
      }));
      continue;
    }
    const m = u.match(/^Note\s+(left of|right of|over)\s+([^:]+):\s*(.+)$/i);
    if (m) {
      const x = m[1].toLowerCase(),
        C = m[2].trim(),
        E = Fg(m[3].trim()),
        A = C.split(",").map(I => I.trim());
      for (const I of A) SQ(e, a, I);
      let $ = "over";
      x === "left of" ? $ = "left" : x === "right of" && ($ = "right"), e.notes.push({
        actorIds: A,
        text: E,
        position: $,
        afterIndex: e.messages.length - 1
      });
      continue;
    }
    const b = u.match(/^(loop|alt|opt|par|critical|break|rect)\s*(.*)$/);
    if (b) {
      const x = b[1],
        C = b[2]?.trim() ?? "",
        E = Fg(C);
      s.push({
        type: x,
        label: E,
        startIndex: e.messages.length,
        dividers: []
      });
      continue;
    }
    const g = u.match(/^(else|and)\s*(.*)$/);
    if (g && s.length > 0) {
      const x = g[2]?.trim() ?? "",
        C = Fg(x);
      s[s.length - 1].dividers.push({
        index: e.messages.length,
        label: C
      });
      continue;
    }
    if (u === "end" && s.length > 0) {
      const x = s.pop();
      e.blocks.push({
        type: x.type,
        label: x.label,
        startIndex: x.startIndex,
        endIndex: Math.max(e.messages.length - 1, x.startIndex),
        dividers: x.dividers
      });
      continue;
    }
    const _ = u.match(/^(\S+?)\s*(--?>?>|--?[)x]|--?>>|--?>)\s*([+-]?)(\S+?)\s*:\s*(.+)$/);
    if (_) {
      const x = _[1],
        C = _[2],
        E = _[3],
        A = _[4],
        $ = Fg(_[5].trim());
      SQ(e, a, x), SQ(e, a, A);
      const I = C.startsWith("--") ? "dashed" : "solid",
        R = C.includes(">>") || C.includes("x") ? "filled" : "open",
        M = {
          from: x,
          to: A,
          label: $,
          lineStyle: I,
          arrowHead: R
        };
      E === "+" && (M.activate = !0), E === "-" && (M.deactivate = !0), e.messages.push(M);
      continue;
    }
    const k = u.match(/^(\S+?)\s*(->>|-->>|-\)|--\)|-x|--x|->|-->)\s*([+-]?)(\S+?)\s*:\s*(.+)$/);
    if (k) {
      const x = k[1],
        C = k[2],
        E = k[3],
        A = k[4],
        $ = Fg(k[5].trim());
      SQ(e, a, x), SQ(e, a, A);
      const I = C.startsWith("--") ? "dashed" : "solid",
        R = C.includes(">>") || C.includes("x") ? "filled" : "open",
        M = {
          from: x,
          to: A,
          label: $,
          lineStyle: I,
          arrowHead: R
        };
      E === "+" && (M.activate = !0), E === "-" && (M.deactivate = !0), e.messages.push(M);
      continue;
    }
  }
  return e;
}
function SQ(r, e, a) {
  e.has(a) || (e.add(a), r.actors.push({
    id: a,
    label: a,
    type: "participant"
  }));
}