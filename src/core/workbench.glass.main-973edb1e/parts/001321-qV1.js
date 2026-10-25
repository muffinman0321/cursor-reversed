function qV1(t, e) {
  const n = t.gridCoord,
    i = e.config.useAscii;
  let r = 0;
  for (let S = 0; S < 2; S++) r += e.columnWidth.get(n.x + S) ?? 0;
  let s = 0;
  for (let S = 0; S < 2; S++) s += e.rowHeight.get(n.y + S) ?? 0;
  const o = {
      x: 0,
      y: 0
    },
    a = {
      x: r,
      y: s
    },
    l = QY(Math.max(o.x, a.x), Math.max(o.y, a.y)),
    c = WWe(t.shape, i),
    u = t.shape === "state-end",
    d = i ? u ? "=" : "-" : u ? "\u2550" : "\u2500",
    h = i ? u ? "\u2016" : "|" : u ? "\u2551" : "\u2502",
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
    } : c;
  for (let S = o.x + 1; S < a.x; S++) l[S][o.y] = d;
  for (let S = o.x + 1; S < a.x; S++) l[S][a.y] = d;
  for (let S = o.y + 1; S < a.y; S++) l[o.x][S] = h;
  for (let S = o.y + 1; S < a.y; S++) l[a.x][S] = h;
  l[o.x][o.y] = f.tl, l[a.x][o.y] = f.tr, l[o.x][a.y] = f.bl, l[a.x][a.y] = f.br;
  const g = t.displayLabel,
    _ = t$(g),
    y = o.y + Math.floor(s / 2) - Math.floor((_.length - 1) / 2);
  for (let S = 0; S < _.length; S++) {
    const k = _[S],
      w = o.x + Math.floor(r / 2) - Math.ceil(k.length / 2) + 1;
    for (let T = 0; T < k.length; T++) w + T >= 0 && w + T < l.length && y + S >= 0 && y + S < l[0].length && (l[w + T][y + S] = k[T]);
  }
  return l;
}
function zV1(t, e) {
  return GV1(t, e);
}
function dYh(t, e, n = 1) {
  let i = 0;
  for (const S of t) for (const k of S) i = Math.max(i, k.length);
  const s = i + 2 * n + 2;
  let o = 0;
  for (const S of t) o += Math.max(S.length, 1);
  const a = t.length - 1,
    l = o + a + 2,
    c = e ? "-" : "\u2500",
    u = e ? "|" : "\u2502",
    d = e ? "+" : "\u250C",
    h = e ? "+" : "\u2510",
    p = e ? "+" : "\u2514",
    f = e ? "+" : "\u2518",
    g = e ? "+" : "\u251C",
    _ = e ? "+" : "\u2524",
    b = QY(s - 1, l - 1);
  b[0][0] = d;
  for (let S = 1; S < s - 1; S++) b[S][0] = c;
  b[s - 1][0] = h, b[0][l - 1] = p;
  for (let S = 1; S < s - 1; S++) b[S][l - 1] = c;
  b[s - 1][l - 1] = f;
  for (let S = 1; S < l - 1; S++) b[0][S] = u, b[s - 1][S] = u;
  let y = 1;
  for (let S = 0; S < t.length; S++) {
    const k = t[S],
      w = k.length > 0 ? k : [""];
    for (const T of w) {
      const I = 1 + n;
      for (let A = 0; A < T.length; A++) b[I + A][y] = T[A];
      y++;
    }
    if (S < t.length - 1) {
      b[0][y] = g;
      for (let T = 1; T < s - 1; T++) b[T][y] = c;
      b[s - 1][y] = _, y++;
    }
  }
  return b;
}
function H1a(t, e, n, i, r, s, o = "solid") {
  const a = iae(e, n),
    l = [],
    c = $Xh[o],
    u = s ? c.h.ascii : c.h.unicode,
    d = s ? c.v.ascii : c.v.unicode;
  if (bc(a, wS)) for (let h = e.y - i; h >= n.y - r; h--) l.push({
    x: e.x,
    y: h
  }), t[e.x][h] = d;else if (bc(a, Ny)) for (let h = e.y + i; h <= n.y + r; h++) l.push({
    x: e.x,
    y: h
  }), t[e.x][h] = d;else if (bc(a, CS)) for (let h = e.x - i; h >= n.x - r; h--) l.push({
    x: h,
    y: e.y
  }), t[h][e.y] = u;else if (bc(a, v1)) for (let h = e.x + i; h <= n.x + r; h++) l.push({
    x: h,
    y: e.y
  }), t[h][e.y] = u;else if (bc(a, Z0e)) {
    for (let h = e.x - i; h >= n.x; h--) l.push({
      x: h,
      y: e.y
    }), t[h][e.y] = u;
    for (let h = e.y - 1; h >= n.y - r; h--) l.push({
      x: n.x,
      y: h
    }), t[n.x][h] = d;
  } else if (bc(a, d2e)) {
    for (let h = e.x + i; h <= n.x; h++) l.push({
      x: h,
      y: e.y
    }), t[h][e.y] = u;
    for (let h = e.y - 1; h >= n.y - r; h--) l.push({
      x: n.x,
      y: h
    }), t[n.x][h] = d;
  } else if (bc(a, h2e)) {
    for (let h = e.x - i; h >= n.x; h--) l.push({
      x: h,
      y: e.y
    }), t[h][e.y] = u;
    for (let h = e.y + 1; h <= n.y + r; h++) l.push({
      x: n.x,
      y: h
    }), t[n.x][h] = d;
  } else if (bc(a, P5e)) if (n.x - e.x <= 1) for (let p = e.y + i; p <= n.y + r; p++) l.push({
    x: e.x,
    y: p
  }), t[e.x][p] = d;else {
    for (let p = e.x + i; p <= n.x; p++) l.push({
      x: p,
      y: e.y
    }), t[p][e.y] = u;
    for (let p = e.y + 1; p <= n.y + r; p++) l.push({
      x: n.x,
      y: p
    }), t[n.x][p] = d;
  }
  return l;
}
function VV1(t, e) {
  if (e.path.length === 0) {
    const u = GZ(t.canvas);
    return [u, u, u, u, u, u];
  }
  const n = ZV1(t, e),
    [i, r, s] = YV1(t, e.path, e.style),
    o = XV1(t, e.path, r[0], e.from.shape);
  let a;
  e.hasArrowEnd ? a = hYh(t, r[r.length - 1], s[s.length - 1]) : a = GZ(t.canvas);
  let l;
  if (e.hasArrowStart && r.length > 0) {
    const d = r[0][0],
      h = KV1(s[0]),
      p = {
        x: d.x,
        y: d.y
      };
    bc(s[0], v1) ? p.x = d.x - 1 : bc(s[0], CS) ? p.x = d.x + 1 : bc(s[0], Ny) ? p.y = d.y - 1 : bc(s[0], wS) && (p.y = d.y + 1), l = hYh(t, [d, p], h);
  } else l = GZ(t.canvas);
  const c = QV1(t, e.path);
  return [i, o, a, l, c, n];
}
function KV1(t) {
  return bc(t, wS) ? Ny : bc(t, Ny) ? wS : bc(t, CS) ? v1 : bc(t, v1) ? CS : bc(t, Z0e) ? P5e : bc(t, d2e) ? h2e : bc(t, h2e) ? d2e : bc(t, P5e) ? Z0e : qkt;
}
function YV1(t, e, n = "solid") {
  const i = GZ(t.canvas);
  let r = e[0];
  const s = [],
    o = [];
  for (let a = 1; a < e.length; a++) {
    const l = e[a],
      c = GWe(t, r),
      u = GWe(t, l);
    if (F1a(c, u)) {
      r = l;
      continue;
    }
    const d = iae(r, l),
      h = H1a(i, c, u, 1, -1, t.config.useAscii, n);
    h.length === 0 && h.push(c), s.push(h), o.push(d), r = l;
  }
  return [i, s, o];
}
function XV1(t, e, n, i) {
  const r = GZ(t.canvas);
  if (t.config.useAscii || i === "state-start" || i === "state-end") return r;
  const s = n[0],
    o = iae(e[0], e[1]);
  return bc(o, wS) ? r[s.x][s.y + 1] = "\u2534" : bc(o, Ny) ? r[s.x][s.y - 1] = "\u252C" : bc(o, CS) ? r[s.x + 1][s.y] = "\u2524" : bc(o, v1) && (r[s.x - 1][s.y] = "\u251C"), r;
}
function hYh(t, e, n) {
  const i = GZ(t.canvas);
  if (e.length === 0) return i;
  const r = e[0],
    s = e[e.length - 1];
  let o = iae(r, s);
  (e.length === 1 || bc(o, qkt)) && (o = n);
  let a;
  return t.config.useAscii ? bc(o, wS) ? a = "^" : bc(o, Ny) ? a = "v" : bc(o, CS) ? a = "<" : bc(o, v1) ? a = ">" : bc(n, wS) ? a = "^" : bc(n, Ny) ? a = "v" : bc(n, CS) ? a = "<" : bc(n, v1) ? a = ">" : a = "*" : bc(o, wS) ? a = "\u25B2" : bc(o, Ny) ? a = "\u25BC" : bc(o, CS) ? a = "\u25C4" : bc(o, v1) ? a = "\u25BA" : bc(o, d2e) ? a = "\u25E5" : bc(o, Z0e) ? a = "\u25E4" : bc(o, P5e) ? a = "\u25E2" : bc(o, h2e) ? a = "\u25E3" : bc(n, wS) ? a = "\u25B2" : bc(n, Ny) ? a = "\u25BC" : bc(n, CS) ? a = "\u25C4" : bc(n, v1) ? a = "\u25BA" : bc(n, d2e) ? a = "\u25E5" : bc(n, Z0e) ? a = "\u25E4" : bc(n, P5e) ? a = "\u25E2" : bc(n, h2e) ? a = "\u25E3" : a = "\u25CF", i[s.x][s.y] = a, i;
}
function QV1(t, e) {
  const n = GZ(t.canvas);
  for (let i = 1; i < e.length - 1; i++) {
    const r = e[i],
      s = GWe(t, r),
      o = iae(e[i - 1], r),
      a = iae(r, e[i + 1]);
    let l;
    t.config.useAscii ? l = "+" : bc(o, v1) && bc(a, Ny) || bc(o, wS) && bc(a, CS) ? l = "\u2510" : bc(o, v1) && bc(a, wS) || bc(o, Ny) && bc(a, CS) ? l = "\u2518" : bc(o, CS) && bc(a, Ny) || bc(o, wS) && bc(a, v1) ? l = "\u250C" : bc(o, CS) && bc(a, wS) || bc(o, Ny) && bc(a, v1) ? l = "\u2514" : l = "+", n[s.x][s.y] = l;
  }
  return n;
}
function ZV1(t, e) {
  const n = GZ(t.canvas);
  if (e.text.length === 0) return n;
  const i = uK1(t, e.labelLine);
  let r;
  if (e.path.length >= 2) {
    const s = e.path[0].y,
      o = e.path[e.path.length - 1].y;
    o < s ? r = !0 : o > s && (r = !1);
  }
  return JV1(n, i, e.text, r), n;
}
function JV1(t, e, n, i) {
  if (e.length < 2) return;
  const r = Math.min(e[0].x, e[1].x),
    s = Math.max(e[0].x, e[1].x),
    o = Math.min(e[0].y, e[1].y),
    a = Math.max(e[0].y, e[1].y),
    l = r + Math.floor((s - r) / 2);
  let c = o + Math.floor((a - o) / 2);
  if (i !== void 0 && r === s) {
    const h = a - o,
      p = Math.max(1, Math.floor(h / 4));
    i ? c = c + p : c = c - p;
  }
  const u = t$(n),
    d = c - Math.floor((u.length - 1) / 2);
  for (let h = 0; h < u.length; h++) {
    const p = u[h],
      f = l - Math.floor(p.length / 2);
    TV1(t, {
      x: f,
      y: d + h
    }, p);
  }
}
function _kn(t, e, n) {
  const i = e.gridCoord;
  let r = 0;
  for (let l = 0; l < 2; l++) r += t.columnWidth.get(i.x + l) ?? 0;
  let s = 0;
  for (let l = 0; l < 2; l++) s += t.rowHeight.get(i.y + l) ?? 0;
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
    a = e.drawingCoord;
  return WV1(e.shape, n, o, a);
}
function eK1(t, e, n) {
  const i = GZ(t.canvas);
  if (!e.pathToJunction || e.pathToJunction.length === 0) return [i, i, i, i, i, i];
  const r = GZ(t.canvas),
    s = t.config.useAscii,
    o = e.pathToJunction.map((u, d) => n.type === "fan-in" && d === 0 ? _kn(t, e.from, e.startDir) : n.type === "fan-out" && d === e.pathToJunction.length - 1 ? _kn(t, e.to, e.endDir) : GWe(t, u));
  for (let u = 1; u < o.length; u++) {
    const d = o[u - 1],
      h = o[u];
    F1a(d, h) || H1a(r, d, h, 1, -1, s, e.style);
  }
  const a = GZ(t.canvas);
  for (let u = 1; u < e.pathToJunction.length - 1; u++) {
    const d = e.pathToJunction[u],
      h = GWe(t, d),
      p = iae(e.pathToJunction[u - 1], d),
      f = iae(d, e.pathToJunction[u + 1]);
    let g;
    s ? g = "+" : bc(p, v1) && bc(f, Ny) || bc(p, wS) && bc(f, CS) ? g = "\u2510" : bc(p, v1) && bc(f, wS) || bc(p, Ny) && bc(f, CS) ? g = "\u2518" : bc(p, CS) && bc(f, Ny) || bc(p, wS) && bc(f, v1) ? g = "\u250C" : bc(p, CS) && bc(f, wS) || bc(p, Ny) && bc(f, v1) ? g = "\u2514" : g = "+", a[h.x][h.y] = g;
  }
  const l = GZ(t.canvas);
  if (n.type === "fan-in" && e.pathToJunction.length >= 2) {
    const u = o[0],
      d = iae(e.pathToJunction[0], e.pathToJunction[1]);
    s || (bc(d, wS) ? l[u.x][u.y] = "\u2534" : bc(d, Ny) ? l[u.x][u.y] = "\u252C" : bc(d, CS) ? l[u.x][u.y] = "\u2524" : bc(d, v1) && (l[u.x][u.y] = "\u251C"));
  }
  const c = GZ(t.canvas);
  return [r, l, i, i, a, c];
}
function tK1(t, e) {
  const n = GZ(t.canvas),
    i = GZ(t.canvas);
  if (e.sharedPath.length < 2) return [n, i];
  const r = t.config.useAscii,
    s = e.edges[0]?.style ?? "solid",
    o = t.config.graphDirection,
    a = e.sharedPath.map((l, c) => {
      if (e.type === "fan-in" && c === e.sharedPath.length - 1) {
        const u = o === "TD" ? wS : CS;
        return _kn(t, e.sharedNode, u);
      }
      if (e.type === "fan-out" && c === 0) {
        const u = o === "TD" ? Ny : v1;
        return _kn(t, e.sharedNode, u);
      }
      return GWe(t, l);
    });
  for (let l = 1; l < a.length; l++) {
    const c = a[l - 1],
      u = a[l];
    F1a(c, u) || H1a(n, c, u, 1, -1, r, s);
  }
  for (let l = 1; l < e.sharedPath.length - 1; l++) {
    const c = e.sharedPath[l],
      u = GWe(t, c),
      d = iae(e.sharedPath[l - 1], c),
      h = iae(c, e.sharedPath[l + 1]);
    let p;
    r ? p = "+" : bc(d, v1) && bc(h, Ny) || bc(d, wS) && bc(h, CS) ? p = "\u2510" : bc(d, v1) && bc(h, wS) || bc(d, Ny) && bc(h, CS) ? p = "\u2518" : bc(d, CS) && bc(h, Ny) || bc(d, wS) && bc(h, v1) ? p = "\u250C" : bc(d, CS) && bc(h, wS) || bc(d, Ny) && bc(h, v1) ? p = "\u2514" : p = "+", i[u.x][u.y] = p;
  }
  return [n, i];
}
function nK1(t, e) {
  const n = GZ(t.canvas);
  if (e.sharedPath.length < 2) return n;
  const i = e.sharedPath.length - 1,
    r = e.sharedPath[i - 1],
    s = e.sharedPath[i],
    o = iae(r, s),
    a = t.config.graphDirection,
    l = a === "TD" ? wS : CS,
    c = _kn(t, e.sharedNode, l);
  a === "TD" ? c.y -= 1 : c.x -= 1;
  let u;
  return t.config.useAscii ? bc(o, wS) ? u = "^" : bc(o, Ny) ? u = "v" : bc(o, CS) ? u = "<" : bc(o, v1) ? u = ">" : u = "v" : bc(o, wS) ? u = "\u25B2" : bc(o, Ny) ? u = "\u25BC" : bc(o, CS) ? u = "\u25C4" : bc(o, v1) ? u = "\u25BA" : u = "\u25BC", n[c.x][c.y] = u, n;
}
function iK1(t, e) {
  const n = GZ(t.canvas);
  if (!e.pathToJunction || e.pathToJunction.length < 2) return n;
  const i = e.pathToJunction.length - 1,
    r = e.pathToJunction[i - 1],
    s = e.pathToJunction[i],
    o = iae(r, s),
    a = t.config.graphDirection,
    l = a === "TD" ? wS : CS,
    c = _kn(t, e.to, l);
  a === "TD" ? c.y -= 1 : c.x -= 1;
  let u;
  return t.config.useAscii ? bc(o, wS) ? u = "^" : bc(o, Ny) ? u = "v" : bc(o, CS) ? u = "<" : bc(o, v1) ? u = ">" : u = "v" : bc(o, wS) ? u = "\u25B2" : bc(o, Ny) ? u = "\u25BC" : bc(o, CS) ? u = "\u25C4" : bc(o, v1) ? u = "\u25BA" : u = "\u25BC", n[c.x][c.y] = u, n;
}
function rK1(t, e) {
  const n = GZ(t.canvas);
  if (!e.junctionPoint) return n;
  const i = GWe(t, e.junctionPoint),
    r = t.config.useAscii;
  let s = !1,
    o = !1,
    a = !1,
    l = !1;
  if (e.sharedPath.length >= 2) {
    const u = e.type === "fan-in" ? 0 : e.sharedPath.length - 1,
      d = e.type === "fan-in" ? 1 : e.sharedPath.length - 2,
      h = iae(e.sharedPath[u], e.sharedPath[d]);
    bc(h, Ny) ? o = !0 : bc(h, wS) ? s = !0 : bc(h, v1) ? l = !0 : bc(h, CS) && (a = !0);
  }
  for (const u of e.edges) if (u.pathToJunction && u.pathToJunction.length >= 2) {
    const d = e.type === "fan-in" ? u.pathToJunction.length - 1 : 0,
      h = e.type === "fan-in" ? u.pathToJunction.length - 2 : 1,
      p = iae(u.pathToJunction[h], u.pathToJunction[d]);
    bc(p, Ny) ? s = !0 : bc(p, wS) ? o = !0 : bc(p, v1) ? a = !0 : bc(p, CS) && (l = !0);
  }
  let c;
  return r ? c = "+" : s && o && a && l ? c = "\u253C" : o && a && l && !s ? c = "\u252C" : s && a && l && !o ? c = "\u2534" : s && o && l && !a ? c = "\u251C" : s && o && a && !l ? c = "\u2524" : a && l ? c = "\u2500" : s && o ? c = "\u2502" : o && l ? c = "\u250C" : o && a ? c = "\u2510" : s && l ? c = "\u2514" : s && a ? c = "\u2518" : c = "\u253C", n[i.x][i.y] = c, n;
}
function sK1(t, e) {
  const n = t.maxX - t.minX,
    i = t.maxY - t.minY;
  if (n <= 0 || i <= 0) return QY(0, 0);
  const r = {
      x: 0,
      y: 0
    },
    s = {
      x: n,
      y: i
    },
    o = QY(n, i);
  if (e.config.useAscii) {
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
function oK1(t, e) {
  const n = t.maxX - t.minX,
    i = t.maxY - t.minY;
  if (n <= 0 || i <= 0) return [QY(0, 0), {
    x: 0,
    y: 0
  }];
  const r = QY(n, i),
    s = t$(t.name);
  for (let o = 0; o < s.length; o++) {
    const a = s[o],
      l = 1 + o;
    let c = Math.floor(n / 2) - Math.floor(a.length / 2);
    c < 1 && (c = 1);
    for (let u = 0; u < a.length; u++) c + u < n && l < i && (r[c + u][l] = a[u]);
  }
  return [r, {
    x: t.minX,
    y: t.minY
  }];
}
function aK1(t) {
  function e(i) {
    return i.parent === null ? 0 : 1 + e(i.parent);
  }
  const n = [...t];
  return n.sort((i, r) => e(i) - e(r)), n;
}
function W1a(t, e, n, i) {
  for (let r = 0; r < e.length; r++) for (let s = 0; s < (e[0]?.length ?? 0); s++) {
    const o = e[r]?.[s];
    if (o && o !== " ") {
      const a = r + n.x,
        l = s + n.y;
      a >= 0 && l >= 0 && agi(t, a, l, i);
    }
  }
}
function x$t(t, e, n, i) {
  for (const r of e) W1a(t, r, n, i);
}
function lK1(t, e, n) {
  const i = r => /^[\u250C\u2510\u2514\u2518\u251C\u2524\u252C\u2534\u253C\u2502\u2500\u256D\u256E\u2570\u256F+\-|.':]$/.test(r);
  for (let r = 0; r < e.length; r++) for (let s = 0; s < (e[0]?.length ?? 0); s++) {
    const o = e[r]?.[s];
    if (o && o !== " ") {
      const a = r + n.x,
        l = s + n.y;
      a >= 0 && l >= 0 && agi(t, a, l, i(o) ? "border" : "text");
    }
  }
}
function cK1(t) {
  const e = t.config.useAscii,
    n = {
      x: 0,
      y: 0
    },
    i = aK1(t.subgraphs);
  for (const h of i) {
    const p = sK1(h, t),
      f = {
        x: h.minX,
        y: h.minY
      };
    t.canvas = HWe(t.canvas, f, e, p), W1a(t.roleCanvas, p, f, "border");
  }
  for (const h of t.nodes) !h.drawn && h.drawingCoord && h.drawing && (t.canvas = HWe(t.canvas, h.drawingCoord, e, h.drawing), lK1(t.roleCanvas, h.drawing, h.drawingCoord), h.drawn = !0);
  const r = [],
    s = [],
    o = [],
    a = [],
    l = [],
    c = [],
    u = [],
    d = new Set();
  for (const h of t.edges) if (h.bundle && h.pathToJunction) {
    const p = h.bundle,
      [f, g,,, _, b] = eK1(t, h, p);
    if (r.push(f), s.push(_), l.push(g), c.push(b), !d.has(p)) {
      d.add(p);
      const [y, S] = tK1(t, p);
      if (r.push(y), s.push(S), p.type === "fan-in") {
        const w = nK1(t, p);
        o.push(w);
      }
      const k = rK1(t, p);
      u.push(k);
    }
    if (p.type === "fan-out" && h.hasArrowEnd) {
      const y = iK1(t, h);
      o.push(y);
    }
  } else {
    const [p, f, g, _, b, y] = VV1(t, h);
    r.push(p), s.push(b), o.push(g), a.push(_), l.push(f), c.push(y);
  }
  t.canvas = HWe(t.canvas, n, e, ...r), x$t(t.roleCanvas, r, n, "line"), t.canvas = HWe(t.canvas, n, e, ...s), x$t(t.roleCanvas, s, n, "corner"), t.canvas = HWe(t.canvas, n, e, ...u), x$t(t.roleCanvas, u, n, "junction"), t.canvas = HWe(t.canvas, n, e, ...o), x$t(t.roleCanvas, o, n, "arrow"), t.canvas = HWe(t.canvas, n, e, ...l), x$t(t.roleCanvas, l, n, "junction"), t.canvas = HWe(t.canvas, n, e, ...a), x$t(t.roleCanvas, a, n, "arrow"), t.canvas = HWe(t.canvas, n, e, ...c), x$t(t.roleCanvas, c, n, "text");
  for (const h of t.subgraphs) {
    if (h.nodes.length === 0) continue;
    const [p, f] = oK1(h, t);
    t.canvas = HWe(t.canvas, f, e, p), W1a(t.roleCanvas, p, f, "text");
  }
  return t.canvas;
}
function GWe(t, e, n) {
  const i = n ? {
    x: e.x + n.x,
    y: e.y + n.y
  } : e;
  let r = 0;
  for (let l = 0; l < i.x; l++) r += t.columnWidth.get(l) ?? 0;
  let s = 0;
  for (let l = 0; l < i.y; l++) s += t.rowHeight.get(l) ?? 0;
  const o = t.columnWidth.get(i.x) ?? 0,
    a = t.rowHeight.get(i.y) ?? 0;
  return {
    x: r + Math.floor(o / 2) + t.offsetX,
    y: s + Math.floor(a / 2) + t.offsetY
  };
}
function uK1(t, e) {
  return e.map(n => GWe(t, n));
}
function cgi(t, e, n, i) {
  const r = i ?? pK1(t, e);
  if (t.grid.has(jkt(n))) return r === "LR" ? cgi(t, e, {
    x: n.x,
    y: n.y + 4
  }, r) : cgi(t, e, {
    x: n.x + 4,
    y: n.y
  }, r);
  for (let s = 0; s < 3; s++) for (let o = 0; o < 3; o++) {
    const a = {
      x: n.x + s,
      y: n.y + o
    };
    t.grid.set(jkt(a), e);
  }
  return e.gridCoord = n, n;
}
function dK1(t, e) {
  const n = e.gridCoord,
    i = t.config.boxBorderPadding,
    r = HV1(e.shape, e.displayLabel, {
      useAscii: t.config.useAscii,
      padding: i
    }),
    s = r.gridColumns,
    o = r.gridRows;
  for (let a = 0; a < s.length; a++) {
    const l = n.x + a,
      c = t.columnWidth.get(l) ?? 0;
    t.columnWidth.set(l, Math.max(c, s[a]));
  }
  for (let a = 0; a < o.length; a++) {
    const l = n.y + a,
      c = t.rowHeight.get(l) ?? 0;
    t.rowHeight.set(l, Math.max(c, o[a]));
  }
  if (n.x > 0) {
    const a = t.columnWidth.get(n.x - 1) ?? 0;
    t.columnWidth.set(n.x - 1, Math.max(a, t.config.paddingX));
  }
  if (n.y > 0) {
    let a = t.config.paddingY;
    mK1(t, e) && (a += 4);
    const l = t.rowHeight.get(n.y - 1) ?? 0;
    t.rowHeight.set(n.y - 1, Math.max(l, a));
  }
}
function pYh(t, e) {
  for (const n of e) t.columnWidth.has(n.x) || t.columnWidth.set(n.x, Math.floor(t.config.paddingX / 2)), t.rowHeight.has(n.y) || t.rowHeight.set(n.y, Math.floor(t.config.paddingY / 2));
}
function G1a(t, e) {
  return t.subgraphs.some(n => n.nodes.includes(e));
}
function S_e(t, e) {
  let n = null;
  for (const i of t.subgraphs) i.nodes.includes(e) && (!n || hK1(n, i)) && (n = i);
  return n;
}
function hK1(t, e) {
  let n = e;
  for (; n !== null;) {
    if (n === t) return !0;
    n = n.parent;
  }
  return !1;
}
function pK1(t, e) {
  const n = S_e(t, e);
  return n?.direction ? n.direction : t.config.graphDirection;
}
function mK1(t, e) {
  const n = S_e(t, e);
  if (!n) return !1;
  let i = !1;
  for (const r of t.edges) if (r.to === e && S_e(t, r.from) !== n) {
    i = !0;
    break;
  }
  if (!i) return !1;
  for (const r of n.nodes) {
    if (r === e || !r.gridCoord) continue;
    let s = !1;
    for (const o of t.edges) if (o.to === r && S_e(t, o.from) !== n) {
      s = !0;
      break;
    }
    if (s && r.gridCoord.y < e.gridCoord.y) return !1;
  }
  return !0;
}
function mYh(t, e) {
  if (e.nodes.length === 0) return;
  let n = 1e6,
    i = 1e6,
    r = -1e6,
    s = -1e6;
  for (const l of e.children) mYh(t, l), l.nodes.length > 0 && (n = Math.min(n, l.minX), i = Math.min(i, l.minY), r = Math.max(r, l.maxX), s = Math.max(s, l.maxY));
  for (const l of e.nodes) {
    if (!l.drawingCoord || !l.drawing) continue;
    const c = l.drawingCoord.x,
      u = l.drawingCoord.y,
      d = c + l.drawing.length - 1,
      h = u + l.drawing[0].length - 1;
    n = Math.min(n, c), i = Math.min(i, u), r = Math.max(r, d), s = Math.max(s, h);
  }
  const o = 2,
    a = 2;
  e.minX = n - o, e.minY = i - o - a, e.maxX = r + o, e.maxY = s + o;
}
function fK1(t) {
  const n = t.subgraphs.filter(i => i.parent === null && i.nodes.length > 0);
  for (let i = 0; i < n.length; i++) for (let r = i + 1; r < n.length; r++) {
    const s = n[i],
      o = n[r];
    s.minX < o.maxX && s.maxX > o.minX && (s.maxY >= o.minY - 1 && s.minY < o.minY ? o.minY = s.maxY + 1 + 1 : o.maxY >= s.minY - 1 && o.minY < s.minY && (s.minY = o.maxY + 1 + 1)), s.minY < o.maxY && s.maxY > o.minY && (s.maxX >= o.minX - 1 && s.minX < o.minX ? o.minX = s.maxX + 1 + 1 : o.maxX >= s.minX - 1 && o.minX < s.minX && (s.minX = o.maxX + 1 + 1));
  }
}
function gK1(t) {
  for (const e of t.subgraphs) mYh(t, e);
  fK1(t);
}
function vK1(t) {
  if (t.subgraphs.length === 0) return;
  let e = 0,
    n = 0;
  for (const s of t.subgraphs) e = Math.min(e, s.minX), n = Math.min(n, s.minY);
  const i = -e,
    r = -n;
  if (!(i === 0 && r === 0)) {
    t.offsetX = i, t.offsetY = r;
    for (const s of t.subgraphs) s.minX += i, s.minY += r, s.maxX += i, s.maxY += r;
    for (const s of t.nodes) s.drawingCoord && (s.drawingCoord.x += i, s.drawingCoord.y += r);
  }
}
function _K1(t) {
  const e = t.config.graphDirection,
    n = new Array(100).fill(0),
    i = new Set(),
    r = [];
  for (const h of t.nodes) {
    i.has(h.name) || r.push(h), i.add(h.name);
    for (const p of q1a(t, h)) i.add(p.name);
  }
  const s = r.filter(h => {
    const p = S_e(t, h);
    if (!p) return !0;
    for (const f of t.edges) if (f.to === h && S_e(t, f.from) !== p) return !1;
    return !0;
  });
  let o = !1,
    a = !1;
  for (const h of s) G1a(t, h) ? q1a(t, h).length > 0 && (a = !0) : o = !0;
  const l = e === "LR" && o && a;
  let c,
    u = [];
  l ? (c = s.filter(h => !G1a(t, h)), u = s.filter(h => G1a(t, h))) : c = s;
  for (const h of c) {
    const p = e === "LR" ? {
      x: 0,
      y: n[0]
    } : {
      x: n[0],
      y: 0
    };
    cgi(t, t.nodes[h.index], p), n[0] = n[0] + 4;
  }
  if (l && u.length > 0) for (const p of u) {
    const f = e === "LR" ? {
      x: 4,
      y: n[4]
    } : {
      x: n[4],
      y: 4
    };
    cgi(t, t.nodes[p.index], f), n[4] = n[4] + 4;
  }
  let d = c.length + u.length;
  for (; d < t.nodes.length;) {
    const h = d;
    for (const p of t.nodes) {
      if (p.gridCoord === null) continue;
      const f = p.gridCoord;
      for (const g of q1a(t, p)) {
        if (g.gridCoord !== null) continue;
        const _ = S_e(t, p),
          b = S_e(t, g),
          y = _ && _ === b && _.direction ? _.direction : t.config.graphDirection,
          S = y === "LR" ? f.x + 4 : f.y + 4;
        let k;
        y !== t.config.graphDirection ? k = y === "LR" ? f.y : f.x : k = n[S];
        const w = y === "LR" ? {
          x: S,
          y: k
        } : {
          x: k,
          y: S
        };
        cgi(t, t.nodes[g.index], w, y), y === t.config.graphDirection && (n[S] = k + 4), d++;
      }
    }
    if (d === h) break;
  }
  for (const h of t.nodes) dK1(t, h);
  t.bundles = BV1(t), $V1(t);
  for (const h of t.edges) {
    if (h.bundle && h.path.length > 0) {
      pYh(t, h.path), aYh(t, h);
      continue;
    }
    OV1(t, h), pYh(t, h.path), aYh(t, h);
  }
  for (const h of t.nodes) h.drawingCoord = GWe(t, h.gridCoord), h.drawing = zV1(h, t);
  EV1(t.canvas, t.columnWidth, t.rowHeight), IV1(t.roleCanvas, t.columnWidth, t.rowHeight), gK1(t), vK1(t);
}
function bK1(t, e) {
  return t.edges.filter(n => n.from.name === e.name);
}
function q1a(t, e) {
  return bK1(t, e).map(n => n.to);
}
function fYh(t) {
  const e = {
      actors: [],
      messages: [],
      blocks: [],
      notes: []
    },
    n = new Set(),
    i = [];
  for (let r = 1; r < t.length; r++) {
    const s = t[r],
      o = s.match(/^(participant|actor)\s+(\S+?)(?:\s+as\s+(.+))?$/);
    if (o) {
      const h = o[1],
        p = o[2],
        f = o[3]?.trim() ?? p,
        g = XY(f);
      n.has(p) || (n.add(p), e.actors.push({
        id: p,
        label: g,
        type: h
      }));
      continue;
    }
    const a = s.match(/^Note\s+(left of|right of|over)\s+([^:]+):\s*(.+)$/i);
    if (a) {
      const h = a[1].toLowerCase(),
        p = a[2].trim(),
        f = XY(a[3].trim()),
        g = p.split(",").map(b => b.trim());
      for (const b of g) ugi(e, n, b);
      let _ = "over";
      h === "left of" ? _ = "left" : h === "right of" && (_ = "right"), e.notes.push({
        actorIds: g,
        text: f,
        position: _,
        afterIndex: e.messages.length - 1
      });
      continue;
    }
    const l = s.match(/^(loop|alt|opt|par|critical|break|rect)\s*(.*)$/);
    if (l) {
      const h = l[1],
        p = l[2]?.trim() ?? "",
        f = XY(p);
      i.push({
        type: h,
        label: f,
        startIndex: e.messages.length,
        dividers: []
      });
      continue;
    }
    const c = s.match(/^(else|and)\s*(.*)$/);
    if (c && i.length > 0) {
      const h = c[2]?.trim() ?? "",
        p = XY(h);
      i[i.length - 1].dividers.push({
        index: e.messages.length,
        label: p
      });
      continue;
    }
    if (s === "end" && i.length > 0) {
      const h = i.pop();
      e.blocks.push({
        type: h.type,
        label: h.label,
        startIndex: h.startIndex,
        endIndex: Math.max(e.messages.length - 1, h.startIndex),
        dividers: h.dividers
      });
      continue;
    }
    const u = s.match(/^(\S+?)\s*(--?>?>|--?[)x]|--?>>|--?>)\s*([+-]?)(\S+?)\s*:\s*(.+)$/);
    if (u) {
      const h = u[1],
        p = u[2],
        f = u[3],
        g = u[4],
        _ = XY(u[5].trim());
      ugi(e, n, h), ugi(e, n, g);
      const b = p.startsWith("--") ? "dashed" : "solid",
        y = p.includes(">>") || p.includes("x") ? "filled" : "open",
        S = {
          from: h,
          to: g,
          label: _,
          lineStyle: b,
          arrowHead: y
        };
      f === "+" && (S.activate = !0), f === "-" && (S.deactivate = !0), e.messages.push(S);
      continue;
    }
    const d = s.match(/^(\S+?)\s*(->>|-->>|-\)|--\)|-x|--x|->|-->)\s*([+-]?)(\S+?)\s*:\s*(.+)$/);
    if (d) {
      const h = d[1],
        p = d[2],
        f = d[3],
        g = d[4],
        _ = XY(d[5].trim());
      ugi(e, n, h), ugi(e, n, g);
      const b = p.startsWith("--") ? "dashed" : "solid",
        y = p.includes(">>") || p.includes("x") ? "filled" : "open",
        S = {
          from: h,
          to: g,
          label: _,
          lineStyle: b,
          arrowHead: y
        };
      f === "+" && (S.activate = !0), f === "-" && (S.deactivate = !0), e.messages.push(S);
      continue;
    }
  }
  return e;
}
function ugi(t, e, n) {
  e.has(n) || (e.add(n), t.actors.push({
    id: n,
    label: n,
    type: "participant"
  }));
}