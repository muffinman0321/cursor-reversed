function AOf(e, t) {
  const n = e.gridCoord,
    i = t.config.useAscii;
  let r = 0;
  for (let E = 0; E < 2; E++) r += t.columnWidth.get(n.x + E) ?? 0;
  let s = 0;
  for (let E = 0; E < 2; E++) s += t.rowHeight.get(n.y + E) ?? 0;
  const o = {
      x: 0,
      y: 0
    },
    a = {
      x: r,
      y: s
    },
    c = U$(Math.max(o.x, a.x), Math.max(o.y, a.y)),
    l = iPe(e.shape, i),
    u = e.shape === "state-end",
    h = i ? u ? "=" : "-" : u ? "\u2550" : "\u2500",
    p = i ? u ? "\u2016" : "|" : u ? "\u2551" : "\u2502",
    f = u ? i ? {
      tl: "#",
      tr: "#",
      bl: "#",
      br: "#"
    } : {
      tl: "\u2554",
      tr: "\u2557",
      bl: "\u255A",
      br: "\u255D"
    } : l;
  for (let E = o.x + 1; E < a.x; E++) c[E][o.y] = h;
  for (let E = o.x + 1; E < a.x; E++) c[E][a.y] = h;
  for (let E = o.y + 1; E < a.y; E++) c[o.x][E] = p;
  for (let E = o.y + 1; E < a.y; E++) c[a.x][E] = p;
  c[o.x][o.y] = f.tl, c[a.x][o.y] = f.tr, c[o.x][a.y] = f.bl, c[a.x][a.y] = f.br;
  const v = e.displayLabel,
    b = q5(v),
    w = o.y + Math.floor(s / 2) - Math.floor((b.length - 1) / 2);
  for (let E = 0; E < b.length; E++) {
    const x = b[E],
      A = o.x + Math.floor(r / 2) - Math.ceil(x.length / 2) + 1;
    for (let M = 0; M < x.length; M++) A + M >= 0 && A + M < c.length && w + E >= 0 && w + E < c[0].length && (c[A + M][w + E] = x[M]);
  }
  return c;
}
function ROf(e, t) {
  return xOf(e, t);
}
function Rjl(e, t, n = 1) {
  let i = 0;
  for (const E of e) for (const x of E) i = Math.max(i, x.length);
  const s = i + 2 * n + 2;
  let o = 0;
  for (const E of e) o += Math.max(E.length, 1);
  const a = e.length - 1,
    c = o + a + 2,
    l = t ? "-" : "\u2500",
    u = t ? "|" : "\u2502",
    h = t ? "+" : "\u250C",
    p = t ? "+" : "\u2510",
    g = t ? "+" : "\u2514",
    f = t ? "+" : "\u2518",
    v = t ? "+" : "\u251C",
    b = t ? "+" : "\u2524",
    y = U$(s - 1, c - 1);
  y[0][0] = h;
  for (let E = 1; E < s - 1; E++) y[E][0] = l;
  y[s - 1][0] = p, y[0][c - 1] = g;
  for (let E = 1; E < s - 1; E++) y[E][c - 1] = l;
  y[s - 1][c - 1] = f;
  for (let E = 1; E < c - 1; E++) y[0][E] = u, y[s - 1][E] = u;
  let w = 1;
  for (let E = 0; E < e.length; E++) {
    const x = e[E],
      A = x.length > 0 ? x : [""];
    for (const M of A) {
      const D = 1 + n;
      for (let L = 0; L < M.length; L++) y[D + L][w] = M[L];
      w++;
    }
    if (E < e.length - 1) {
      y[0][w] = v;
      for (let M = 1; M < s - 1; M++) y[M][w] = l;
      y[s - 1][w] = b, w++;
    }
  }
  return y;
}
function HMs(e, t, n, i, r, s, o = "solid") {
  const a = CX(t, n),
    c = [],
    l = oql[o],
    u = s ? l.h.ascii : l.h.unicode,
    h = s ? l.v.ascii : l.v.unicode;
  if (nc(a, ub)) for (let p = t.y - i; p >= n.y - r; p--) c.push({
    x: t.x,
    y: p
  }), e[t.x][p] = h;else if (nc(a, jv)) for (let p = t.y + i; p <= n.y + r; p++) c.push({
    x: t.x,
    y: p
  }), e[t.x][p] = h;else if (nc(a, db)) for (let p = t.x - i; p >= n.x - r; p--) c.push({
    x: p,
    y: t.y
  }), e[p][t.y] = u;else if (nc(a, p_)) for (let p = t.x + i; p <= n.x + r; p++) c.push({
    x: p,
    y: t.y
  }), e[p][t.y] = u;else if (nc(a, gde)) {
    for (let p = t.x - i; p >= n.x; p--) c.push({
      x: p,
      y: t.y
    }), e[p][t.y] = u;
    for (let p = t.y - 1; p >= n.y - r; p--) c.push({
      x: n.x,
      y: p
    }), e[n.x][p] = h;
  } else if (nc(a, T_e)) {
    for (let p = t.x + i; p <= n.x; p++) c.push({
      x: p,
      y: t.y
    }), e[p][t.y] = u;
    for (let p = t.y - 1; p >= n.y - r; p--) c.push({
      x: n.x,
      y: p
    }), e[n.x][p] = h;
  } else if (nc(a, E_e)) {
    for (let p = t.x - i; p >= n.x; p--) c.push({
      x: p,
      y: t.y
    }), e[p][t.y] = u;
    for (let p = t.y + 1; p <= n.y + r; p++) c.push({
      x: n.x,
      y: p
    }), e[n.x][p] = h;
  } else if (nc(a, l1e)) if (n.x - t.x <= 1) for (let g = t.y + i; g <= n.y + r; g++) c.push({
    x: t.x,
    y: g
  }), e[t.x][g] = h;else {
    for (let g = t.x + i; g <= n.x; g++) c.push({
      x: g,
      y: t.y
    }), e[g][t.y] = u;
    for (let g = t.y + 1; g <= n.y + r; g++) c.push({
      x: n.x,
      y: g
    }), e[n.x][g] = h;
  }
  return c;
}
function MOf(e, t) {
  if (t.path.length === 0) {
    const u = bG(e.canvas);
    return [u, u, u, u, u, u];
  }
  const n = OOf(e, t),
    [i, r, s] = POf(e, t.path, t.style),
    o = LOf(e, t.path, r[0], t.from.shape);
  let a;
  t.hasArrowEnd ? a = Mjl(e, r[r.length - 1], s[s.length - 1]) : a = bG(e.canvas);
  let c;
  if (t.hasArrowStart && r.length > 0) {
    const h = r[0][0],
      p = DOf(s[0]),
      g = {
        x: h.x,
        y: h.y
      };
    nc(s[0], p_) ? g.x = h.x - 1 : nc(s[0], db) ? g.x = h.x + 1 : nc(s[0], jv) ? g.y = h.y - 1 : nc(s[0], ub) && (g.y = h.y + 1), c = Mjl(e, [h, g], p);
  } else c = bG(e.canvas);
  const l = NOf(e, t.path);
  return [i, o, a, c, l, n];
}
function DOf(e) {
  return nc(e, ub) ? jv : nc(e, jv) ? ub : nc(e, db) ? p_ : nc(e, p_) ? db : nc(e, gde) ? l1e : nc(e, T_e) ? E_e : nc(e, E_e) ? T_e : nc(e, l1e) ? gde : IQe;
}
function POf(e, t, n = "solid") {
  const i = bG(e.canvas);
  let r = t[0];
  const s = [],
    o = [];
  for (let a = 1; a < t.length; a++) {
    const c = t[a],
      l = rPe(e, r),
      u = rPe(e, c);
    if (OMs(l, u)) {
      r = c;
      continue;
    }
    const h = CX(r, c),
      p = HMs(i, l, u, 1, -1, e.config.useAscii, n);
    p.length === 0 && p.push(l), s.push(p), o.push(h), r = c;
  }
  return [i, s, o];
}
function LOf(e, t, n, i) {
  const r = bG(e.canvas);
  if (e.config.useAscii || i === "state-start" || i === "state-end") return r;
  const s = n[0],
    o = CX(t[0], t[1]);
  return nc(o, ub) ? r[s.x][s.y + 1] = "\u2534" : nc(o, jv) ? r[s.x][s.y - 1] = "\u252C" : nc(o, db) ? r[s.x + 1][s.y] = "\u2524" : nc(o, p_) && (r[s.x - 1][s.y] = "\u251C"), r;
}
function Mjl(e, t, n) {
  const i = bG(e.canvas);
  if (t.length === 0) return i;
  const r = t[0],
    s = t[t.length - 1];
  let o = CX(r, s);
  (t.length === 1 || nc(o, IQe)) && (o = n);
  let a;
  return e.config.useAscii ? nc(o, ub) ? a = "^" : nc(o, jv) ? a = "v" : nc(o, db) ? a = "<" : nc(o, p_) ? a = ">" : nc(n, ub) ? a = "^" : nc(n, jv) ? a = "v" : nc(n, db) ? a = "<" : nc(n, p_) ? a = ">" : a = "*" : nc(o, ub) ? a = "\u25B2" : nc(o, jv) ? a = "\u25BC" : nc(o, db) ? a = "\u25C4" : nc(o, p_) ? a = "\u25BA" : nc(o, T_e) ? a = "\u25E5" : nc(o, gde) ? a = "\u25E4" : nc(o, l1e) ? a = "\u25E2" : nc(o, E_e) ? a = "\u25E3" : nc(n, ub) ? a = "\u25B2" : nc(n, jv) ? a = "\u25BC" : nc(n, db) ? a = "\u25C4" : nc(n, p_) ? a = "\u25BA" : nc(n, T_e) ? a = "\u25E5" : nc(n, gde) ? a = "\u25E4" : nc(n, l1e) ? a = "\u25E2" : nc(n, E_e) ? a = "\u25E3" : a = "\u25CF", i[s.x][s.y] = a, i;
}
function NOf(e, t) {
  const n = bG(e.canvas);
  for (let i = 1; i < t.length - 1; i++) {
    const r = t[i],
      s = rPe(e, r),
      o = CX(t[i - 1], r),
      a = CX(r, t[i + 1]);
    let c;
    e.config.useAscii ? c = "+" : nc(o, p_) && nc(a, jv) || nc(o, ub) && nc(a, db) ? c = "\u2510" : nc(o, p_) && nc(a, ub) || nc(o, jv) && nc(a, db) ? c = "\u2518" : nc(o, db) && nc(a, jv) || nc(o, ub) && nc(a, p_) ? c = "\u250C" : nc(o, db) && nc(a, ub) || nc(o, jv) && nc(a, p_) ? c = "\u2514" : c = "+", n[s.x][s.y] = c;
  }
  return n;
}
function OOf(e, t) {
  const n = bG(e.canvas);
  if (t.text.length === 0) return n;
  const i = KOf(e, t.labelLine);
  let r;
  if (t.path.length >= 2) {
    const s = t.path[0].y,
      o = t.path[t.path.length - 1].y;
    o < s ? r = !0 : o > s && (r = !1);
  }
  return FOf(n, i, t.text, r), n;
}
function FOf(e, t, n, i) {
  if (t.length < 2) return;
  const r = Math.min(t[0].x, t[1].x),
    s = Math.max(t[0].x, t[1].x),
    o = Math.min(t[0].y, t[1].y),
    a = Math.max(t[0].y, t[1].y),
    c = r + Math.floor((s - r) / 2);
  let l = o + Math.floor((a - o) / 2);
  if (i !== void 0 && r === s) {
    const p = a - o,
      g = Math.max(1, Math.floor(p / 4));
    i ? l = l + g : l = l - g;
  }
  const u = q5(n),
    h = l - Math.floor((u.length - 1) / 2);
  for (let p = 0; p < u.length; p++) {
    const g = u[p],
      f = c - Math.floor(g.length / 2);
    lOf(e, {
      x: f,
      y: h + p
    }, g);
  }
}
function h8t(e, t, n) {
  const i = t.gridCoord;
  let r = 0;
  for (let c = 0; c < 2; c++) r += e.columnWidth.get(i.x + c) ?? 0;
  let s = 0;
  for (let c = 0; c < 2; c++) s += e.rowHeight.get(i.y + c) ?? 0;
  const o = {
      width: r + 1,
      height: s + 1,
      labelArea: {
        x: 0,
        y: 0,
        width: 0,
        height: 0
      },
      gridColumns: [0, 0, 0],
      gridRows: [0, 0, 0]
    },
    a = t.drawingCoord;
  return IOf(t.shape, n, o, a);
}
function BOf(e, t, n) {
  const i = bG(e.canvas);
  if (!t.pathToJunction || t.pathToJunction.length === 0) return [i, i, i, i, i, i];
  const r = bG(e.canvas),
    s = e.config.useAscii,
    o = t.pathToJunction.map((u, h) => n.type === "fan-in" && h === 0 ? h8t(e, t.from, t.startDir) : n.type === "fan-out" && h === t.pathToJunction.length - 1 ? h8t(e, t.to, t.endDir) : rPe(e, u));
  for (let u = 1; u < o.length; u++) {
    const h = o[u - 1],
      p = o[u];
    OMs(h, p) || HMs(r, h, p, 1, -1, s, t.style);
  }
  const a = bG(e.canvas);
  for (let u = 1; u < t.pathToJunction.length - 1; u++) {
    const h = t.pathToJunction[u],
      p = rPe(e, h),
      g = CX(t.pathToJunction[u - 1], h),
      f = CX(h, t.pathToJunction[u + 1]);
    let v;
    s ? v = "+" : nc(g, p_) && nc(f, jv) || nc(g, ub) && nc(f, db) ? v = "\u2510" : nc(g, p_) && nc(f, ub) || nc(g, jv) && nc(f, db) ? v = "\u2518" : nc(g, db) && nc(f, jv) || nc(g, ub) && nc(f, p_) ? v = "\u250C" : nc(g, db) && nc(f, ub) || nc(g, jv) && nc(f, p_) ? v = "\u2514" : v = "+", a[p.x][p.y] = v;
  }
  const c = bG(e.canvas);
  if (n.type === "fan-in" && t.pathToJunction.length >= 2) {
    const u = o[0],
      h = CX(t.pathToJunction[0], t.pathToJunction[1]);
    s || (nc(h, ub) ? c[u.x][u.y] = "\u2534" : nc(h, jv) ? c[u.x][u.y] = "\u252C" : nc(h, db) ? c[u.x][u.y] = "\u2524" : nc(h, p_) && (c[u.x][u.y] = "\u251C"));
  }
  const l = bG(e.canvas);
  return [r, c, i, i, a, l];
}
function UOf(e, t) {
  const n = bG(e.canvas),
    i = bG(e.canvas);
  if (t.sharedPath.length < 2) return [n, i];
  const r = e.config.useAscii,
    s = t.edges[0]?.style ?? "solid",
    o = e.config.graphDirection,
    a = t.sharedPath.map((c, l) => {
      if (t.type === "fan-in" && l === t.sharedPath.length - 1) {
        const u = o === "TD" ? ub : db;
        return h8t(e, t.sharedNode, u);
      }
      if (t.type === "fan-out" && l === 0) {
        const u = o === "TD" ? jv : p_;
        return h8t(e, t.sharedNode, u);
      }
      return rPe(e, c);
    });
  for (let c = 1; c < a.length; c++) {
    const l = a[c - 1],
      u = a[c];
    OMs(l, u) || HMs(n, l, u, 1, -1, r, s);
  }
  for (let c = 1; c < t.sharedPath.length - 1; c++) {
    const l = t.sharedPath[c],
      u = rPe(e, l),
      h = CX(t.sharedPath[c - 1], l),
      p = CX(l, t.sharedPath[c + 1]);
    let g;
    r ? g = "+" : nc(h, p_) && nc(p, jv) || nc(h, ub) && nc(p, db) ? g = "\u2510" : nc(h, p_) && nc(p, ub) || nc(h, jv) && nc(p, db) ? g = "\u2518" : nc(h, db) && nc(p, jv) || nc(h, ub) && nc(p, p_) ? g = "\u250C" : nc(h, db) && nc(p, ub) || nc(h, jv) && nc(p, p_) ? g = "\u2514" : g = "+", i[u.x][u.y] = g;
  }
  return [n, i];
}
function $Of(e, t) {
  const n = bG(e.canvas);
  if (t.sharedPath.length < 2) return n;
  const i = t.sharedPath.length - 1,
    r = t.sharedPath[i - 1],
    s = t.sharedPath[i],
    o = CX(r, s),
    a = e.config.graphDirection,
    c = a === "TD" ? ub : db,
    l = h8t(e, t.sharedNode, c);
  a === "TD" ? l.y -= 1 : l.x -= 1;
  let u;
  return e.config.useAscii ? nc(o, ub) ? u = "^" : nc(o, jv) ? u = "v" : nc(o, db) ? u = "<" : nc(o, p_) ? u = ">" : u = "v" : nc(o, ub) ? u = "\u25B2" : nc(o, jv) ? u = "\u25BC" : nc(o, db) ? u = "\u25C4" : nc(o, p_) ? u = "\u25BA" : u = "\u25BC", n[l.x][l.y] = u, n;
}
function HOf(e, t) {
  const n = bG(e.canvas);
  if (!t.pathToJunction || t.pathToJunction.length < 2) return n;
  const i = t.pathToJunction.length - 1,
    r = t.pathToJunction[i - 1],
    s = t.pathToJunction[i],
    o = CX(r, s),
    a = e.config.graphDirection,
    c = a === "TD" ? ub : db,
    l = h8t(e, t.to, c);
  a === "TD" ? l.y -= 1 : l.x -= 1;
  let u;
  return e.config.useAscii ? nc(o, ub) ? u = "^" : nc(o, jv) ? u = "v" : nc(o, db) ? u = "<" : nc(o, p_) ? u = ">" : u = "v" : nc(o, ub) ? u = "\u25B2" : nc(o, jv) ? u = "\u25BC" : nc(o, db) ? u = "\u25C4" : nc(o, p_) ? u = "\u25BA" : u = "\u25BC", n[l.x][l.y] = u, n;
}
function WOf(e, t) {
  const n = bG(e.canvas);
  if (!t.junctionPoint) return n;
  const i = rPe(e, t.junctionPoint),
    r = e.config.useAscii;
  let s = !1,
    o = !1,
    a = !1,
    c = !1;
  if (t.sharedPath.length >= 2) {
    const u = t.type === "fan-in" ? 0 : t.sharedPath.length - 1,
      h = t.type === "fan-in" ? 1 : t.sharedPath.length - 2,
      p = CX(t.sharedPath[u], t.sharedPath[h]);
    nc(p, jv) ? o = !0 : nc(p, ub) ? s = !0 : nc(p, p_) ? c = !0 : nc(p, db) && (a = !0);
  }
  for (const u of t.edges) if (u.pathToJunction && u.pathToJunction.length >= 2) {
    const h = t.type === "fan-in" ? u.pathToJunction.length - 1 : 0,
      p = t.type === "fan-in" ? u.pathToJunction.length - 2 : 1,
      g = CX(u.pathToJunction[p], u.pathToJunction[h]);
    nc(g, jv) ? s = !0 : nc(g, ub) ? o = !0 : nc(g, p_) ? a = !0 : nc(g, db) && (c = !0);
  }
  let l;
  return r ? l = "+" : s && o && a && c ? l = "\u253C" : o && a && c && !s ? l = "\u252C" : s && a && c && !o ? l = "\u2534" : s && o && c && !a ? l = "\u251C" : s && o && a && !c ? l = "\u2524" : a && c ? l = "\u2500" : s && o ? l = "\u2502" : o && c ? l = "\u250C" : o && a ? l = "\u2510" : s && c ? l = "\u2514" : s && a ? l = "\u2518" : l = "\u253C", n[i.x][i.y] = l, n;
}
function GOf(e, t) {
  const n = e.maxX - e.minX,
    i = e.maxY - e.minY;
  if (n <= 0 || i <= 0) return U$(0, 0);
  const r = {
      x: 0,
      y: 0
    },
    s = {
      x: n,
      y: i
    },
    o = U$(n, i);
  if (t.config.useAscii) {
    for (let a = r.x + 1; a < s.x; a++) o[a][r.y] = "-";
    for (let a = r.x + 1; a < s.x; a++) o[a][s.y] = "-";
    for (let a = r.y + 1; a < s.y; a++) o[r.x][a] = "|";
    for (let a = r.y + 1; a < s.y; a++) o[s.x][a] = "|";
    o[r.x][r.y] = "+", o[s.x][r.y] = "+", o[r.x][s.y] = "+", o[s.x][s.y] = "+";
  } else {
    for (let a = r.x + 1; a < s.x; a++) o[a][r.y] = "\u2500";
    for (let a = r.x + 1; a < s.x; a++) o[a][s.y] = "\u2500";
    for (let a = r.y + 1; a < s.y; a++) o[r.x][a] = "\u2502";
    for (let a = r.y + 1; a < s.y; a++) o[s.x][a] = "\u2502";
    o[r.x][r.y] = "\u250C", o[s.x][r.y] = "\u2510", o[r.x][s.y] = "\u2514", o[s.x][s.y] = "\u2518";
  }
  return o;
}
function jOf(e, t) {
  const n = e.maxX - e.minX,
    i = e.maxY - e.minY;
  if (n <= 0 || i <= 0) return [U$(0, 0), {
    x: 0,
    y: 0
  }];
  const r = U$(n, i),
    s = q5(e.name);
  for (let o = 0; o < s.length; o++) {
    const a = s[o],
      c = 1 + o;
    let l = Math.floor(n / 2) - Math.floor(a.length / 2);
    l < 1 && (l = 1);
    for (let u = 0; u < a.length; u++) l + u < n && c < i && (r[l + u][c] = a[u]);
  }
  return [r, {
    x: e.minX,
    y: e.minY
  }];
}
function VOf(e) {
  function t(i) {
    return i.parent === null ? 0 : 1 + t(i.parent);
  }
  const n = [...e];
  return n.sort((i, r) => t(i) - t(r)), n;
}
function WMs(e, t, n, i) {
  for (let r = 0; r < t.length; r++) for (let s = 0; s < (t[0]?.length ?? 0); s++) {
    const o = t[r]?.[s];
    if (o && o !== " ") {
      const a = r + n.x,
        c = s + n.y;
      a >= 0 && c >= 0 && kIn(e, a, c, i);
    }
  }
}
function tyt(e, t, n, i) {
  for (const r of t) WMs(e, r, n, i);
}
function qOf(e, t, n) {
  const i = r => /^[\u250C\u2510\u2514\u2518\u251C\u2524\u252C\u2534\u253C\u2502\u2500\u256D\u256E\u2570\u256F+\-|.':]$/.test(r);
  for (let r = 0; r < t.length; r++) for (let s = 0; s < (t[0]?.length ?? 0); s++) {
    const o = t[r]?.[s];
    if (o && o !== " ") {
      const a = r + n.x,
        c = s + n.y;
      a >= 0 && c >= 0 && kIn(e, a, c, i(o) ? "border" : "text");
    }
  }
}
function zOf(e) {
  const t = e.config.useAscii,
    n = {
      x: 0,
      y: 0
    },
    i = VOf(e.subgraphs);
  for (const p of i) {
    const g = GOf(p, e),
      f = {
        x: p.minX,
        y: p.minY
      };
    e.canvas = nPe(e.canvas, f, t, g), WMs(e.roleCanvas, g, f, "border");
  }
  for (const p of e.nodes) !p.drawn && p.drawingCoord && p.drawing && (e.canvas = nPe(e.canvas, p.drawingCoord, t, p.drawing), qOf(e.roleCanvas, p.drawing, p.drawingCoord), p.drawn = !0);
  const r = [],
    s = [],
    o = [],
    a = [],
    c = [],
    l = [],
    u = [],
    h = new Set();
  for (const p of e.edges) if (p.bundle && p.pathToJunction) {
    const g = p.bundle,
      [f, v,,, b, y] = BOf(e, p, g);
    if (r.push(f), s.push(b), c.push(v), l.push(y), !h.has(g)) {
      h.add(g);
      const [w, E] = UOf(e, g);
      if (r.push(w), s.push(E), g.type === "fan-in") {
        const A = $Of(e, g);
        o.push(A);
      }
      const x = WOf(e, g);
      u.push(x);
    }
    if (g.type === "fan-out" && p.hasArrowEnd) {
      const w = HOf(e, p);
      o.push(w);
    }
  } else {
    const [g, f, v, b, y, w] = MOf(e, p);
    r.push(g), s.push(y), o.push(v), a.push(b), c.push(f), l.push(w);
  }
  e.canvas = nPe(e.canvas, n, t, ...r), tyt(e.roleCanvas, r, n, "line"), e.canvas = nPe(e.canvas, n, t, ...s), tyt(e.roleCanvas, s, n, "corner"), e.canvas = nPe(e.canvas, n, t, ...u), tyt(e.roleCanvas, u, n, "junction"), e.canvas = nPe(e.canvas, n, t, ...o), tyt(e.roleCanvas, o, n, "arrow"), e.canvas = nPe(e.canvas, n, t, ...c), tyt(e.roleCanvas, c, n, "junction"), e.canvas = nPe(e.canvas, n, t, ...a), tyt(e.roleCanvas, a, n, "arrow"), e.canvas = nPe(e.canvas, n, t, ...l), tyt(e.roleCanvas, l, n, "text");
  for (const p of e.subgraphs) {
    if (p.nodes.length === 0) continue;
    const [g, f] = jOf(p, e);
    e.canvas = nPe(e.canvas, f, t, g), WMs(e.roleCanvas, g, f, "text");
  }
  return e.canvas;
}
function rPe(e, t, n) {
  const i = n ? {
    x: t.x + n.x,
    y: t.y + n.y
  } : t;
  let r = 0;
  for (let c = 0; c < i.x; c++) r += e.columnWidth.get(c) ?? 0;
  let s = 0;
  for (let c = 0; c < i.y; c++) s += e.rowHeight.get(c) ?? 0;
  const o = e.columnWidth.get(i.x) ?? 0,
    a = e.rowHeight.get(i.y) ?? 0;
  return {
    x: r + Math.floor(o / 2) + e.offsetX,
    y: s + Math.floor(a / 2) + e.offsetY
  };
}
function KOf(e, t) {
  return t.map(n => rPe(e, n));
}
function CIn(e, t, n, i) {
  const r = i ?? ZOf(e, t);
  if (e.grid.has(kQe(n))) return r === "LR" ? CIn(e, t, {
    x: n.x,
    y: n.y + 4
  }, r) : CIn(e, t, {
    x: n.x + 4,
    y: n.y
  }, r);
  for (let s = 0; s < 3; s++) for (let o = 0; o < 3; o++) {
    const a = {
      x: n.x + s,
      y: n.y + o
    };
    e.grid.set(kQe(a), t);
  }
  return t.gridCoord = n, n;
}
function YOf(e, t) {
  const n = t.gridCoord,
    i = e.config.boxBorderPadding,
    r = EOf(t.shape, t.displayLabel, {
      useAscii: e.config.useAscii,
      padding: i
    }),
    s = r.gridColumns,
    o = r.gridRows;
  for (let a = 0; a < s.length; a++) {
    const c = n.x + a,
      l = e.columnWidth.get(c) ?? 0;
    e.columnWidth.set(c, Math.max(l, s[a]));
  }
  for (let a = 0; a < o.length; a++) {
    const c = n.y + a,
      l = e.rowHeight.get(c) ?? 0;
    e.rowHeight.set(c, Math.max(l, o[a]));
  }
  if (n.x > 0) {
    const a = e.columnWidth.get(n.x - 1) ?? 0;
    e.columnWidth.set(n.x - 1, Math.max(a, e.config.paddingX));
  }
  if (n.y > 0) {
    let a = e.config.paddingY;
    QOf(e, t) && (a += 4);
    const c = e.rowHeight.get(n.y - 1) ?? 0;
    e.rowHeight.set(n.y - 1, Math.max(c, a));
  }
}
function Djl(e, t) {
  for (const n of t) e.columnWidth.has(n.x) || e.columnWidth.set(n.x, Math.floor(e.config.paddingX / 2)), e.rowHeight.has(n.y) || e.rowHeight.set(n.y, Math.floor(e.config.paddingY / 2));
}
function GMs(e, t) {
  return e.subgraphs.some(n => n.nodes.includes(t));
}
function jse(e, t) {
  let n = null;
  for (const i of e.subgraphs) i.nodes.includes(t) && (!n || XOf(n, i)) && (n = i);
  return n;
}
function XOf(e, t) {
  let n = t;
  for (; n !== null;) {
    if (n === e) return !0;
    n = n.parent;
  }
  return !1;
}
function ZOf(e, t) {
  const n = jse(e, t);
  return n?.direction ? n.direction : e.config.graphDirection;
}
function QOf(e, t) {
  const n = jse(e, t);
  if (!n) return !1;
  let i = !1;
  for (const r of e.edges) if (r.to === t && jse(e, r.from) !== n) {
    i = !0;
    break;
  }
  if (!i) return !1;
  for (const r of n.nodes) {
    if (r === t || !r.gridCoord) continue;
    let s = !1;
    for (const o of e.edges) if (o.to === r && jse(e, o.from) !== n) {
      s = !0;
      break;
    }
    if (s && r.gridCoord.y < t.gridCoord.y) return !1;
  }
  return !0;
}
function Pjl(e, t) {
  if (t.nodes.length === 0) return;
  let n = 1e6,
    i = 1e6,
    r = -1e6,
    s = -1e6;
  for (const c of t.children) Pjl(e, c), c.nodes.length > 0 && (n = Math.min(n, c.minX), i = Math.min(i, c.minY), r = Math.max(r, c.maxX), s = Math.max(s, c.maxY));
  for (const c of t.nodes) {
    if (!c.drawingCoord || !c.drawing) continue;
    const l = c.drawingCoord.x,
      u = c.drawingCoord.y,
      h = l + c.drawing.length - 1,
      p = u + c.drawing[0].length - 1;
    n = Math.min(n, l), i = Math.min(i, u), r = Math.max(r, h), s = Math.max(s, p);
  }
  const o = 2,
    a = 2;
  t.minX = n - o, t.minY = i - o - a, t.maxX = r + o, t.maxY = s + o;
}
function JOf(e) {
  const n = e.subgraphs.filter(i => i.parent === null && i.nodes.length > 0);
  for (let i = 0; i < n.length; i++) for (let r = i + 1; r < n.length; r++) {
    const s = n[i],
      o = n[r];
    s.minX < o.maxX && s.maxX > o.minX && (s.maxY >= o.minY - 1 && s.minY < o.minY ? o.minY = s.maxY + 1 + 1 : o.maxY >= s.minY - 1 && o.minY < s.minY && (s.minY = o.maxY + 1 + 1)), s.minY < o.maxY && s.maxY > o.minY && (s.maxX >= o.minX - 1 && s.minX < o.minX ? o.minX = s.maxX + 1 + 1 : o.maxX >= s.minX - 1 && o.minX < s.minX && (s.minX = o.maxX + 1 + 1));
  }
}
function eFf(e) {
  for (const t of e.subgraphs) Pjl(e, t);
  JOf(e);
}
function tFf(e) {
  if (e.subgraphs.length === 0) return;
  let t = 0,
    n = 0;
  for (const s of e.subgraphs) t = Math.min(t, s.minX), n = Math.min(n, s.minY);
  const i = -t,
    r = -n;
  if (!(i === 0 && r === 0)) {
    e.offsetX = i, e.offsetY = r;
    for (const s of e.subgraphs) s.minX += i, s.minY += r, s.maxX += i, s.maxY += r;
    for (const s of e.nodes) s.drawingCoord && (s.drawingCoord.x += i, s.drawingCoord.y += r);
  }
}
function nFf(e) {
  const t = e.config.graphDirection,
    n = new Array(100).fill(0),
    i = new Set(),
    r = [];
  for (const p of e.nodes) {
    i.has(p.name) || r.push(p), i.add(p.name);
    for (const g of jMs(e, p)) i.add(g.name);
  }
  const s = r.filter(p => {
    const g = jse(e, p);
    if (!g) return !0;
    for (const f of e.edges) if (f.to === p && jse(e, f.from) !== g) return !1;
    return !0;
  });
  let o = !1,
    a = !1;
  for (const p of s) GMs(e, p) ? jMs(e, p).length > 0 && (a = !0) : o = !0;
  const c = t === "LR" && o && a;
  let l,
    u = [];
  c ? (l = s.filter(p => !GMs(e, p)), u = s.filter(p => GMs(e, p))) : l = s;
  for (const p of l) {
    const g = t === "LR" ? {
      x: 0,
      y: n[0]
    } : {
      x: n[0],
      y: 0
    };
    CIn(e, e.nodes[p.index], g), n[0] = n[0] + 4;
  }
  if (c && u.length > 0) for (const g of u) {
    const f = t === "LR" ? {
      x: 4,
      y: n[4]
    } : {
      x: n[4],
      y: 4
    };
    CIn(e, e.nodes[g.index], f), n[4] = n[4] + 4;
  }
  let h = l.length + u.length;
  for (; h < e.nodes.length;) {
    const p = h;
    for (const g of e.nodes) {
      if (g.gridCoord === null) continue;
      const f = g.gridCoord;
      for (const v of jMs(e, g)) {
        if (v.gridCoord !== null) continue;
        const b = jse(e, g),
          y = jse(e, v),
          w = b && b === y && b.direction ? b.direction : e.config.graphDirection,
          E = w === "LR" ? f.x + 4 : f.y + 4;
        let x;
        w !== e.config.graphDirection ? x = w === "LR" ? f.y : f.x : x = n[E];
        const A = w === "LR" ? {
          x: E,
          y: x
        } : {
          x,
          y: E
        };
        CIn(e, e.nodes[v.index], A, w), w === e.config.graphDirection && (n[E] = x + 4), h++;
      }
    }
    if (h === p) break;
  }
  for (const p of e.nodes) YOf(e, p);
  e.bundles = kOf(e), TOf(e);
  for (const p of e.edges) {
    if (p.bundle && p.path.length > 0) {
      Djl(e, p.path), Ejl(e, p);
      continue;
    }
    yOf(e, p), Djl(e, p.path), Ejl(e, p);
  }
  for (const p of e.nodes) p.drawingCoord = rPe(e, p.gridCoord), p.drawing = ROf(p, e);
  uOf(e.canvas, e.columnWidth, e.rowHeight), dOf(e.roleCanvas, e.columnWidth, e.rowHeight), eFf(e), tFf(e);
}
function iFf(e, t) {
  return e.edges.filter(n => n.from.name === t.name);
}
function jMs(e, t) {
  return iFf(e, t).map(n => n.to);
}
function Ljl(e) {
  const t = {
      actors: [],
      messages: [],
      blocks: [],
      notes: []
    },
    n = new Set(),
    i = [];
  for (let r = 1; r < e.length; r++) {
    const s = e[r],
      o = s.match(/^(participant|actor)\s+(\S+?)(?:\s+as\s+(.+))?$/);
    if (o) {
      const p = o[1],
        g = o[2],
        f = o[3]?.trim() ?? g,
        v = B$(f);
      n.has(g) || (n.add(g), t.actors.push({
        id: g,
        label: v,
        type: p
      }));
      continue;
    }
    const a = s.match(/^Note\s+(left of|right of|over)\s+([^:]+):\s*(.+)$/i);
    if (a) {
      const p = a[1].toLowerCase(),
        g = a[2].trim(),
        f = B$(a[3].trim()),
        v = g.split(",").map(y => y.trim());
      for (const y of v) TIn(t, n, y);
      let b = "over";
      p === "left of" ? b = "left" : p === "right of" && (b = "right"), t.notes.push({
        actorIds: v,
        text: f,
        position: b,
        afterIndex: t.messages.length - 1
      });
      continue;
    }
    const c = s.match(/^(loop|alt|opt|par|critical|break|rect)\s*(.*)$/);
    if (c) {
      const p = c[1],
        g = c[2]?.trim() ?? "",
        f = B$(g);
      i.push({
        type: p,
        label: f,
        startIndex: t.messages.length,
        dividers: []
      });
      continue;
    }
    const l = s.match(/^(else|and)\s*(.*)$/);
    if (l && i.length > 0) {
      const p = l[2]?.trim() ?? "",
        g = B$(p);
      i[i.length - 1].dividers.push({
        index: t.messages.length,
        label: g
      });
      continue;
    }
    if (s === "end" && i.length > 0) {
      const p = i.pop();
      t.blocks.push({
        type: p.type,
        label: p.label,
        startIndex: p.startIndex,
        endIndex: Math.max(t.messages.length - 1, p.startIndex),
        dividers: p.dividers
      });
      continue;
    }
    const u = s.match(/^(\S+?)\s*(--?>?>|--?[)x]|--?>>|--?>)\s*([+-]?)(\S+?)\s*:\s*(.+)$/);
    if (u) {
      const p = u[1],
        g = u[2],
        f = u[3],
        v = u[4],
        b = B$(u[5].trim());
      TIn(t, n, p), TIn(t, n, v);
      const y = g.startsWith("--") ? "dashed" : "solid",
        w = g.includes(">>") || g.includes("x") ? "filled" : "open",
        E = {
          from: p,
          to: v,
          label: b,
          lineStyle: y,
          arrowHead: w
        };
      f === "+" && (E.activate = !0), f === "-" && (E.deactivate = !0), t.messages.push(E);
      continue;
    }
    const h = s.match(/^(\S+?)\s*(->>|-->>|-\)|--\)|-x|--x|->|-->)\s*([+-]?)(\S+?)\s*:\s*(.+)$/);
    if (h) {
      const p = h[1],
        g = h[2],
        f = h[3],
        v = h[4],
        b = B$(h[5].trim());
      TIn(t, n, p), TIn(t, n, v);
      const y = g.startsWith("--") ? "dashed" : "solid",
        w = g.includes(">>") || g.includes("x") ? "filled" : "open",
        E = {
          from: p,
          to: v,
          label: b,
          lineStyle: y,
          arrowHead: w
        };
      f === "+" && (E.activate = !0), f === "-" && (E.deactivate = !0), t.messages.push(E);
      continue;
    }
  }
  return t;
}
function TIn(e, t, n) {
  t.has(n) || (t.add(n), e.actors.push({
    id: n,
    label: n,
    type: "participant"
  }));
}