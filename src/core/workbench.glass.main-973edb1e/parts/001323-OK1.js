function OK1(t, e) {
  switch (t) {
    case "text":
      return e.fg;
    case "border":
      return e.border;
    case "line":
      return e.line;
    case "arrow":
      return e.arrow;
    case "corner":
      return e.corner ?? e.line;
    case "junction":
      return e.junction ?? e.border;
    default:
      return e.fg;
  }
}
function FK1(t, e, n, i) {
  const r = t.split(`
`).map(a => a.trim()).filter(a => a.length > 0 && !a.startsWith("%%")),
    s = SYh(r),
    o = e.useAscii ? WXh : HXh;
  return s.horizontal ? UK1(s, o, n, i) : BK1(s, o, n, i);
}
function BK1(t, e, n, i) {
  const r = DYh(t);
  if (r === 0) return "";
  const s = t.yAxis.range,
    o = LYh(s.min, s.max),
    a = o.map(H => C9r(H)),
    l = Math.max(...a.map(H => H.length)) + 1,
    c = Math.max(sSa, r * 6),
    u = oSa,
    d = Math.floor(c / r),
    h = NYh(t, r),
    p = !!t.title,
    f = !!t.xAxis.title,
    g = t.series.length > 1,
    _ = p ? 0 : -1,
    b = (p ? 2 : 0) + (g ? 1 : 0),
    y = l + 1,
    S = y + d * r + 2,
    k = b + u,
    w = k + 1,
    T = f ? w + 1 : -1,
    I = w + 1 + (f ? 1 : 0) + 0,
    A = xYh(S, I),
    P = AYh(S, I),
    M = RYh(S, I),
    N = EYh(t.series.length, i),
    O = H => {
      const W = (H - s.min) / (s.max - s.min || 1);
      return Math.round(W * (u - 1));
    },
    U = H => y + Math.floor(d * (H + .5));
  p && _ >= 0 && Irt(A, P, _, Math.floor(S / 2 - t.title.length / 2), t.title, "text"), g && IYh(A, P, M, t, p ? 1 : 0, S, e, N);
  for (let H = 0; H < u; H++) {
    const W = b + (u - 1 - H);
    Tne(A, P, W, y - 1, e.vLine, "border");
  }
  Tne(A, P, k, y - 1, e.origin, "border");
  for (const H of o) {
    const W = O(H);
    if (W < 0 || W >= u) continue;
    const z = b + (u - 1 - W),
      K = C9r(H);
    Tne(A, P, z, y - 1, W === 0 ? e.origin : e.yTick, "border");
    const G = l - K.length;
    Irt(A, P, z, Math.max(0, G), K, "text");
  }
  for (let H = y; H < y + d * r; H++) Tne(A, P, k, H, e.hLine, "border");
  for (let H = 0; H < r; H++) {
    const W = U(H);
    Tne(A, P, k, W, e.xTick, "border");
    const z = h[H],
      K = W - Math.floor(z.length / 2);
    Irt(A, P, w, Math.max(0, K), z, "text");
  }
  if (f && T >= 0) {
    const H = t.xAxis.title;
    Irt(A, P, T, Math.floor(S / 2 - H.length / 2), H, "text");
  }
  for (const H of o) {
    const W = O(H);
    if (W < 0 || W >= u) continue;
    const z = b + (u - 1 - W);
    for (let K = y; K < y + d * r; K++) PYh(A, z, K) === " " && Tne(A, P, z, K, e.grid, "line");
  }
  const j = [];
  for (let H = 0; H < t.series.length; H++) t.series[H].type === "bar" && j.push({
    data: t.series[H].data,
    globalIdx: H
  });
  if (j.length > 0) {
    const H = j.length,
      W = Math.max(1, d - 2),
      z = Math.max(1, Math.min(Math.floor(W / H), 8)),
      K = z * H + (H - 1),
      G = O(Math.max(0, s.min));
    for (let Y = 0; Y < j.length; Y++) {
      const Q = j[Y],
        X = N[Q.globalIdx];
      for (let ee = 0; ee < Q.data.length; ee++) {
        const re = U(ee) - Math.floor(K / 2) + Y * (z + 1),
          se = O(Q.data[ee]),
          oe = Math.min(G, se),
          le = Math.max(G, se);
        for (let ce = oe; ce <= le; ce++) {
          const ae = b + (u - 1 - ce);
          for (let de = re; de < re + z; de++) Tne(A, P, ae, de, e.bar, "arrow", M, X);
        }
      }
    }
  }
  const $ = [];
  for (let H = 0; H < t.series.length; H++) t.series[H].type === "line" && $.push({
    data: t.series[H].data,
    globalIdx: H
  });
  for (const H of $) {
    if (H.data.length === 0) continue;
    const W = N[H.globalIdx];
    jK1(A, P, H.data, U, O, b, u, y, d * r, e, M, W);
  }
  return MYh(A, P, M, n, i);
}
function UK1(t, e, n, i) {
  const r = DYh(t);
  if (r === 0) return "";
  const s = t.yAxis.range,
    o = LYh(s.min, s.max),
    a = NYh(t, r),
    l = Math.max(...a.map(O => O.length)) + 1,
    c = Math.max(sSa, 40),
    u = Math.max(2, Math.floor(oSa / r)),
    d = u * r,
    h = !!t.title,
    p = !!t.yAxis.title,
    f = t.series.length > 1,
    g = (h ? 2 : 0) + (f ? 1 : 0),
    _ = l + 1,
    b = _ + c + 2,
    y = g + d + 2 + (p ? 1 : 0),
    S = g + d,
    k = xYh(b, y),
    w = AYh(b, y),
    T = RYh(b, y),
    I = EYh(t.series.length, i),
    A = O => {
      const U = (O - s.min) / (s.max - s.min || 1);
      return _ + Math.round(U * (c - 1));
    },
    P = O => g + Math.floor(u * (O + .5));
  h && Irt(k, w, 0, Math.floor(b / 2 - t.title.length / 2), t.title, "text"), f && IYh(k, w, T, t, h ? 1 : 0, b, e, I);
  for (let O = g; O < g + d; O++) Tne(k, w, O, _ - 1, e.vLine, "border");
  Tne(k, w, S, _ - 1, e.origin, "border");
  for (let O = 0; O < r; O++) {
    const U = P(O),
      j = a[O],
      $ = l - j.length;
    Irt(k, w, U, Math.max(0, $), j, "text");
  }
  for (let O = _; O < _ + c; O++) Tne(k, w, S, O, e.hLine, "border");
  for (const O of o) {
    const U = A(O);
    if (U < _ || U >= _ + c) continue;
    Tne(k, w, S, U, e.xTick, "border");
    const j = C9r(O);
    Irt(k, w, S + 1, U - Math.floor(j.length / 2), j, "text");
  }
  if (p) {
    const O = t.yAxis.title;
    Irt(k, w, y - 1, Math.floor(b / 2 - O.length / 2), O, "text");
  }
  for (const O of o) {
    const U = A(O);
    if (!(U < _ || U >= _ + c)) for (let j = g; j < g + d; j++) PYh(k, j, U) === " " && Tne(k, w, j, U, e.grid, "line");
  }
  const M = [];
  for (let O = 0; O < t.series.length; O++) t.series[O].type === "bar" && M.push({
    data: t.series[O].data,
    globalIdx: O
  });
  if (M.length > 0) {
    const O = M.length,
      U = 1,
      j = U * O + (O - 1),
      $ = A(Math.max(0, s.min));
    for (let H = 0; H < M.length; H++) {
      const W = M[H],
        z = I[W.globalIdx];
      for (let K = 0; K < W.data.length; K++) {
        const Q = P(K) - Math.floor(j / 2) + H * (U + 1),
          X = A(W.data[K]),
          ee = Math.min($, X),
          te = Math.max($, X);
        for (let ie = Q; ie < Q + U; ie++) for (let re = ee; re <= te; re++) Tne(k, w, ie, re, e.bar, "arrow", T, z);
      }
    }
  }
  const N = [];
  for (let O = 0; O < t.series.length; O++) t.series[O].type === "line" && N.push({
    data: t.series[O].data,
    globalIdx: O
  });
  for (const O of N) {
    if (O.data.length === 0) continue;
    const U = I[O.globalIdx];
    $K1(k, w, O.data, P, A, g, d, _, c, e, T, U);
  }
  return MYh(k, w, T, n, i);
}
function jK1(t, e, n, i, r, s, o, a, l, c, u, d) {
  if (n.length === 0) return;
  const h = n.map((f, g) => ({
      col: i(g),
      row: r(f)
    })),
    p = (f, g, _) => {
      const b = s + (o - 1 - g);
      b >= 0 && f >= a && f < a + l && Tne(t, e, b, f, _, "arrow", u, d);
    };
  if (h.length === 1) {
    p(h[0].col, h[0].row, c.hLine);
    return;
  }
  for (let f = 0; f < h.length - 1; f++) {
    const g = h[f],
      _ = h[f + 1];
    if (g.row === _.row) {
      for (let w = g.col; w <= _.col; w++) p(w, g.row, c.hLine);
      continue;
    }
    const b = Math.round((g.col + _.col) / 2),
      y = _.row > g.row;
    for (let w = g.col; w < b; w++) p(w, g.row, c.hLine);
    y ? p(b, g.row, c.cornerBR) : p(b, g.row, c.cornerTR);
    const S = Math.min(g.row, _.row),
      k = Math.max(g.row, _.row);
    for (let w = S + 1; w < k; w++) p(b, w, c.vLine);
    y ? p(b, _.row, c.cornerTL) : p(b, _.row, c.cornerBL);
    for (let w = b + 1; w <= _.col; w++) p(w, _.row, c.hLine);
    if (f === 0) {
      const w = Math.max(a, g.col - Math.floor((_.col - g.col) / 4));
      for (let T = w; T < g.col; T++) p(T, g.row, c.hLine);
    }
    if (f === h.length - 2) {
      const w = Math.min(a + l - 1, _.col + Math.floor((_.col - g.col) / 4));
      for (let T = _.col + 1; T <= w; T++) p(T, _.row, c.hLine);
    }
  }
}
function $K1(t, e, n, i, r, s, o, a, l, c, u, d) {
  if (n.length === 0) return;
  const h = n.map((f, g) => ({
      row: i(g),
      col: r(f)
    })),
    p = (f, g, _) => {
      f >= s && f < s + o && g >= a && g < a + l && Tne(t, e, f, g, _, "arrow", u, d);
    };
  if (h.length === 1) {
    p(h[0].row, h[0].col, c.vLine);
    return;
  }
  for (let f = 0; f < h.length - 1; f++) {
    const g = h[f],
      _ = h[f + 1];
    if (g.col === _.col) {
      for (let w = g.row; w <= _.row; w++) p(w, g.col, c.vLine);
      continue;
    }
    const b = Math.round((g.row + _.row) / 2),
      y = _.col > g.col;
    for (let w = g.row; w < b; w++) p(w, g.col, c.vLine);
    y ? p(b, g.col, c.cornerBL) : p(b, g.col, c.cornerBR);
    const S = Math.min(g.col, _.col),
      k = Math.max(g.col, _.col);
    for (let w = S + 1; w < k; w++) p(b, w, c.hLine);
    y ? p(b, _.col, c.cornerTR) : p(b, _.col, c.cornerTL);
    for (let w = b + 1; w <= _.row; w++) p(w, _.col, c.vLine);
  }
}
function IYh(t, e, n, i, r, s, o, a) {
  const l = [];
  let c = 0,
    u = 0;
  for (let f = 0; f < i.series.length; f++) i.series[f].type === "bar" ? (l.push({
    symbol: o.bar,
    label: `Bar ${c + 1}`,
    globalIdx: f
  }), c++) : (l.push({
    symbol: o.hLine,
    label: `Line ${u + 1}`,
    globalIdx: f
  }), u++);
  let d = 0;
  for (let f = 0; f < l.length; f++) f > 0 && (d += 2), d += 2 + l[f].label.length;
  let p = Math.max(0, Math.floor(s / 2 - d / 2));
  for (let f = 0; f < l.length; f++) {
    f > 0 && (p += 2);
    const g = l[f];
    Tne(t, e, r, p, g.symbol, "arrow", n, a[g.globalIdx]), p += 1, p += 1, Irt(t, e, r, p, g.label, "text"), p += g.label.length;
  }
}
function xYh(t, e) {
  return Array.from({
    length: t
  }, () => Array.from({
    length: e
  }, () => " "));
}
function AYh(t, e) {
  return Array.from({
    length: t
  }, () => Array.from({
    length: e
  }).fill(null));
}
function RYh(t, e) {
  return Array.from({
    length: t
  }, () => Array.from({
    length: e
  }).fill(null));
}
function Tne(t, e, n, i, r, s, o, a) {
  i >= 0 && i < t.length && n >= 0 && n < t[0].length && (t[i][n] = r, e[i][n] = s, o && a && (o[i][n] = a));
}
function PYh(t, e, n) {
  return n >= 0 && n < t.length && e >= 0 && e < t[0].length ? t[n][e] : " ";
}
function Irt(t, e, n, i, r, s) {
  for (let o = 0; o < r.length; o++) Tne(t, e, n, i + o, r[o], s);
}
function MYh(t, e, n, i, r) {
  if (t.length === 0) return "";
  const s = t[0].length,
    o = t.length,
    a = [];
  for (let l = 0; l < s; l++) {
    const c = [],
      u = [],
      d = [];
    for (let p = 0; p < o; p++) c.push(t[p][l]), u.push(e[p][l]), d.push(n[p][l]);
    let h = c.length - 1;
    for (; h >= 0 && c[h] === " ";) h--;
    h < 0 ? a.push("") : a.push(HK1(c.slice(0, h + 1), u.slice(0, h + 1), d.slice(0, h + 1), r, i));
  }
  for (; a.length > 0 && a[a.length - 1] === "";) a.pop();
  return a.join(`
`);
}
function HK1(t, e, n, i, r) {
  if (r === "none") return t.join("");
  let s = "",
    o = null,
    a = "";
  for (let l = 0; l < t.length; l++) {
    const c = t[l];
    if (c === " ") {
      a.length > 0 && (s += o ? j1a(a, o, r) : a, a = "", o = null), s += " ";
      continue;
    }
    const u = n[l] ?? null,
      d = e[l] ?? null,
      h = u ?? (d ? OK1(d, i) : null);
    h === o ? a += c : (a.length > 0 && (s += o ? j1a(a, o, r) : a), a = c, o = h);
  }
  return a.length > 0 && (s += o ? j1a(a, o, r) : a), s;
}
function DYh(t) {
  if (t.xAxis.categories) return t.xAxis.categories.length;
  for (const e of t.series) if (e.data.length > 0) return e.data.length;
  return 0;
}
function NYh(t, e) {
  if (t.xAxis.categories) return t.xAxis.categories;
  if (t.xAxis.range) {
    const {
        min: n,
        max: i
      } = t.xAxis.range,
      r = e > 1 ? (i - n) / (e - 1) : 0;
    return Array.from({
      length: e
    }, (s, o) => C9r(n + r * o));
  }
  return Array.from({
    length: e
  }, (n, i) => String(i + 1));
}
function LYh(t, e) {
  const n = e - t;
  if (n <= 0) return [t];
  const i = n / 6,
    r = Math.pow(10, Math.floor(Math.log10(i))),
    s = i / r;
  let o;
  s <= 1.5 ? o = r : s <= 3 ? o = 2 * r : s <= 7 ? o = 5 * r : o = 10 * r;
  const a = Math.ceil(t / o) * o,
    l = [];
  for (let c = a; c <= e + o * .001; c += o) l.push(Math.round(c * 1e10) / 1e10);
  return l;
}
function C9r(t) {
  return Number.isInteger(t) ? String(t) : t.toFixed(Math.abs(t) < 10 ? 1 : 0);
}
function WK1(t) {
  const e = t.trim().split(`
`)[0]?.trim().toLowerCase() ?? "";
  return /^xychart(-beta)?\b/.test(e) ? "xychart" : /^sequencediagram\s*$/.test(e) ? "sequence" : /^classdiagram\s*$/.test(e) ? "class" : /^erdiagram\s*$/.test(e) ? "er" : "flowchart";
}
function OYh(t, e = {}) {
  const n = {
      useAscii: e.useAscii ?? !1,
      paddingX: e.paddingX ?? 5,
      paddingY: e.paddingY ?? 5,
      boxBorderPadding: e.boxBorderPadding ?? 1,
      graphDirection: "TD"
    },
    i = e.colorMode === "auto" || e.colorMode === void 0 ? _V1() : e.colorMode,
    r = {
      ...nSa,
      ...e.theme
    };
  switch (WK1(t)) {
    case "xychart":
      return FK1(t, n, i, r);
    case "sequence":
      return yK1(t, n, i, r);
    case "class":
      return EK1(t, n, i, r);
    case "er":
      return DK1(t, n, i, r);
    case "flowchart":
    default:
      {
        const o = O1a(t);
        o.direction === "LR" || o.direction === "RL" ? n.graphDirection = "LR" : n.graphDirection = "TD";
        const a = xV1(o, n);
        return _K1(a), cK1(a), o.direction === "BT" && (wV1(a.canvas), CV1(a.roleCanvas)), S9r(a.canvas, {
          roleCanvas: a.roleCanvas,
          colorMode: i,
          theme: r
        });
      }
  }
}
function rae(t, e, n) {
  return qKh(t, e, n);
}
function FYh(t, e) {
  return t.length * e * .6;
}
function GK1() {
  if (R9r) return;
  const t = [],
    e = globalThis.setTimeout;
  globalThis.setTimeout = (s, o) => o === 0 ? (t.push(s), 0) : e(s, o);
  const n = globalThis,
    i = "self" in n,
    r = n.self;
  i && typeof n.document > "u" && delete n.self, R9r = new WKh(), i && (n.self = r), globalThis.setTimeout = e, t.forEach(s => s()), Skn = R9r.worker.worker;
}
function V1a(t) {
  GK1();
  let e, n;
  const i = Skn.onmessage;
  if (Skn.onmessage = r => {
    r.data.error ? n = r.data.error : e = r.data.data;
  }, Skn.dispatcher.saveDispatch({
    data: {
      id: 0,
      cmd: "layout",
      graph: t
    }
  }), Skn.onmessage = i, n) throw n;
  if (!e) throw new Error("ELK layout did not return synchronously");
  return e;
}
function BYh(t, e, n) {
  if (t.length < 2 || e.shape === "rectangle" || e.shape === "rounded" || e.shape === "stadium") return t;
  const i = [...t];
  if (e.shape === "diamond") if (n) i[0] = UYh(t[0], t[1], e);else {
    const r = t.length - 1;
    i[r] = UYh(t[r], t[r - 1], e);
  }
  return i;
}
function UYh(t, e, n) {
  const i = n.x + n.width / 2,
    r = n.y + n.height / 2,
    s = n.width / 2,
    o = n.height / 2,
    a = {
      x: i,
      y: n.y
    },
    l = {
      x: n.x + n.width,
      y: r
    },
    c = {
      x: i,
      y: n.y + n.height
    },
    u = {
      x: n.x,
      y: r
    },
    d = t.x - e.x,
    h = t.y - e.y;
  if (Math.abs(d) < Math.abs(h)) {
    const f = t.x;
    return h > 0 ? f <= i ? E9r(f, u, a) ?? a : E9r(f, a, l) ?? a : f <= i ? E9r(f, c, u) ?? c : E9r(f, l, c) ?? c;
  } else {
    const f = t.y;
    return d > 0 ? f <= r ? T9r(f, a, u) ?? u : T9r(f, u, c) ?? u : f <= r ? T9r(f, a, l) ?? l : T9r(f, l, c) ?? l;
  }
}
function T9r(t, e, n) {
  const i = n.y - e.y;
  if (Math.abs(i) < .001) return null;
  const r = (t - e.y) / i;
  return r < 0 || r > 1 ? null : {
    x: e.x + r * (n.x - e.x),
    y: t
  };
}
function E9r(t, e, n) {
  const i = n.x - e.x;
  if (Math.abs(i) < .001) return null;
  const r = (t - e.x) / i;
  if (r < 0 || r > 1) return null;
  const s = e.y + r * (n.y - e.y);
  return {
    x: t,
    y: s
  };
}
function jYh(t) {
  switch (t) {
    case "LR":
      return "RIGHT";
    case "RL":
      return "LEFT";
    case "BT":
      return "UP";
    case "TD":
    case "TB":
    default:
      return "DOWN";
  }
}
function $Yh(t, e, n) {
  const i = Ukt(e, GS.nodeLabel, AD.nodeLabel);
  let r = i.width + ykn.horizontal * 2,
    s = i.height + ykn.vertical * 2;
  if (n === "diamond") {
    const o = Math.max(r, s) + ykn.diamondExtra;
    r = o, s = o;
  }
  if (n === "circle" || n === "doublecircle") {
    const o = Math.ceil(Math.sqrt(r * r + s * s)) + 8;
    r = n === "doublecircle" ? o + 12 : o, s = r;
  }
  return n === "hexagon" && (r += ykn.horizontal), (n === "trapezoid" || n === "trapezoid-alt") && (r += ykn.horizontal), n === "asymmetric" && (r += 12), n === "cylinder" && (s += 14), n === "state-start" || n === "state-end" ? {
    width: 28,
    height: 28
  } : (r = Math.max(r, 60), s = Math.max(s, 36), {
    width: r,
    height: s
  });
}
function qK1(t, e) {
  const n = new Set(),
    i = new Set();
  for (const u of t.subgraphs) i.add(u.id), WYh(u, n, i);
  const r = zK1(t.subgraphs),
    s = new Map();
  s.set(null, []);
  const o = [];
  for (let u = 0; u < t.edges.length; u++) {
    const d = t.edges[u],
      h = r.get(d.source),
      p = r.get(d.target);
    h && h === p ? (s.has(h) || s.set(h, []), s.get(h).push({
      index: u,
      edge: d
    })) : !h && !p ? s.get(null).push({
      index: u,
      edge: d
    }) : o.push({
      index: u,
      edge: d,
      sourceSubgraph: h,
      targetSubgraph: p
    });
  }
  const a = t.subgraphs.some(u => u.direction !== void 0),
    l = {
      id: "root",
      layoutOptions: {
        "elk.algorithm": "layered",
        "elk.direction": jYh(t.direction),
        "elk.spacing.nodeNode": String(e.nodeSpacing),
        "elk.layered.spacing.nodeNodeBetweenLayers": String(e.layerSpacing),
        "elk.spacing.edgeEdge": "12",
        "elk.layered.spacing.edgeEdgeBetweenLayers": "12",
        "elk.layered.spacing.edgeNodeBetweenLayers": "12",
        "elk.padding": `[top=${e.padding},left=${e.padding},bottom=${e.padding},right=${e.padding}]`,
        "elk.edgeRouting": "ORTHOGONAL",
        "elk.layered.nodePlacement.bk.fixedAlignment": "BALANCED",
        "elk.contentAlignment": "H_CENTER V_CENTER",
        "elk.layered.thoroughness": String(kkn.thoroughness),
        "elk.layered.highDegreeNodes.treatment": "true",
        "elk.layered.highDegreeNodes.threshold": "8",
        "elk.layered.compaction.postCompaction.strategy": "LEFT_RIGHT_CONSTRAINT_LOCKING",
        "elk.layered.considerModelOrder.strategy": "NODES_AND_EDGES",
        "elk.layered.wrapping.strategy": "OFF",
        "elk.hierarchyHandling": a ? "SEPARATE" : "INCLUDE_CHILDREN"
      },
      children: [],
      edges: []
    },
    c = new Map();
  if (a) for (const {
    index: u,
    edge: d,
    sourceSubgraph: h,
    targetSubgraph: p
  } of o) {
    if (h) {
      const f = `${h}_out_${u}`;
      c.has(h) || c.set(h, []), c.get(h).push({
        portId: f,
        edgeIndex: u,
        direction: "outgoing",
        internalNodeId: d.source
      });
    }
    if (p) {
      const f = `${p}_in_${u}`;
      c.has(p) || c.set(p, []), c.get(p).push({
        portId: f,
        edgeIndex: u,
        direction: "incoming",
        internalNodeId: d.target
      });
    }
  }
  for (const [u, d] of t.nodes) if (!n.has(u) && !i.has(u)) {
    const h = $Yh(u, d.label, d.shape);
    l.children.push({
      id: u,
      width: h.width,
      height: h.height,
      labels: [{
        text: d.label
      }]
    });
  }
  for (const u of t.subgraphs) l.children.push(HYh(u, t, e, s, c));
  for (const {
    index: u,
    edge: d
  } of s.get(null)) {
    const h = {
      id: `e${u}`,
      sources: [d.source],
      targets: [d.target]
    };
    if (d.label) {
      const p = Ukt(d.label, GS.edgeLabel, AD.edgeLabel);
      h.labels = [{
        text: d.label,
        width: p.width + 8,
        height: p.height + 6,
        layoutOptions: {
          "elk.edgeLabels.inline": "true",
          "elk.edgeLabels.placement": "CENTER"
        }
      }];
    }
    l.edges.push(h);
  }
  for (const {
    index: u,
    edge: d,
    sourceSubgraph: h,
    targetSubgraph: p
  } of o) {
    const f = {
      id: `e${u}`,
      sources: a && h ? [`${h}_out_${u}`] : [d.source],
      targets: a && p ? [`${p}_in_${u}`] : [d.target]
    };
    if (d.label) {
      const g = Ukt(d.label, GS.edgeLabel, AD.edgeLabel);
      f.labels = [{
        text: d.label,
        width: g.width + 8,
        height: g.height + 6,
        layoutOptions: {
          "elk.edgeLabels.inline": "true",
          "elk.edgeLabels.placement": "CENTER"
        }
      }];
    }
    l.edges.push(f);
  }
  return l;
}
function HYh(t, e, n, i, r) {
  const s = {
    "elk.algorithm": "layered",
    "elk.padding": "[top=44,left=16,bottom=16,right=16]",
    "elk.edgeRouting": "ORTHOGONAL",
    "elk.contentAlignment": "H_CENTER V_CENTER",
    "elk.spacing.edgeEdge": "12",
    "elk.layered.spacing.edgeEdgeBetweenLayers": "12",
    "elk.layered.spacing.edgeNodeBetweenLayers": "12",
    "elk.layered.nodePlacement.bk.fixedAlignment": "BALANCED",
    "elk.layered.spacing.nodeNodeBetweenLayers": String(n.layerSpacing),
    "elk.spacing.nodeNode": String(n.nodeSpacing)
  };
  t.direction && (s["elk.direction"] = jYh(t.direction));
  const o = {
      id: t.id,
      layoutOptions: s,
      labels: t.label ? [{
        text: t.label
      }] : void 0,
      children: [],
      edges: []
    },
    a = r.get(t.id) ?? [];
  a.length > 0 && (o.ports = a.map(c => ({
    id: c.portId
  })));
  for (const c of t.nodeIds) {
    const u = e.nodes.get(c);
    if (u) {
      const d = $Yh(c, u.label, u.shape);
      o.children.push({
        id: c,
        width: d.width,
        height: d.height,
        labels: [{
          text: u.label
        }]
      });
    }
  }
  for (const c of t.children) o.children.push(HYh(c, e, n, i, r));
  const l = i.get(t.id) ?? [];
  for (const {
    index: c,
    edge: u
  } of l) {
    const d = {
      id: `e${c}`,
      sources: [u.source],
      targets: [u.target]
    };
    if (u.label) {
      const h = Ukt(u.label, GS.edgeLabel, AD.edgeLabel);
      d.labels = [{
        text: u.label,
        width: h.width + 8,
        height: h.height + 6,
        layoutOptions: {
          "elk.edgeLabels.inline": "true",
          "elk.edgeLabels.placement": "CENTER"
        }
      }];
    }
    o.edges.push(d);
  }
  for (const c of a) {
    const u = `e${c.edgeIndex}_internal`,
      d = c.direction === "incoming" ? {
        id: u,
        sources: [c.portId],
        targets: [c.internalNodeId]
      } : {
        id: u,
        sources: [c.internalNodeId],
        targets: [c.portId]
      };
    o.edges.push(d);
  }
  return o;
}
function WYh(t, e, n) {
  for (const i of t.nodeIds) e.add(i);
  for (const i of t.children) n.add(i.id), WYh(i, e, n);
}
function zK1(t) {
  const e = new Map();
  function n(i) {
    for (const r of i.nodeIds) e.set(r, i.id);
    for (const r of i.children) n(r);
  }
  for (const i of t) n(i);
  return e;
}
function GYh(t) {
  const e = [];
  for (const n of t) e.push({
    x: n.x,
    y: n.y,
    right: n.x + n.width,
    bottom: n.y + n.height
  }), e.push(...GYh(n.children));
  return e;
}
function VK1(t, e, n = !1) {
  const i = [],
    r = [],
    s = [],
    o = new Set();
  for (const f of e.subgraphs) KYh(f, o);
  K1a(t, e, o, i, s, 0, 0);
  const a = GYh(s),
    l = a.length > 0 ? {
      leftX: Math.min(...a.map(f => f.x)) - 20,
      rightX: Math.max(...a.map(f => f.right)) + 20
    } : void 0;
  KK1(t, e, r, 0, 0, l), ZK1(i, r, e.direction), n && JK1(r, i, s, e.direction);
  const c = new Map(i.map(f => [f.id, f]));
  for (const f of r) {
    const g = c.get(f.source),
      _ = c.get(f.target);
    g && (f.points = BYh(f.points, g, !0)), _ && (f.points = BYh(f.points, _, !1));
  }
  let u = t.width ?? 800,
    d = t.height ?? 600;
  const h = zkt.width,
    p = kkn.padding;
  for (const f of r) {
    for (const g of f.points) u = Math.max(u, g.x + h + p), d = Math.max(d, g.y + h + p);
    f.labelPosition && (u = Math.max(u, f.labelPosition.x + 60 + p), d = Math.max(d, f.labelPosition.y + 20 + p));
  }
  return {
    width: u,
    height: d,
    nodes: i,
    edges: r,
    groups: s
  };
}
function K1a(t, e, n, i, r, s, o) {
  if (t.children) for (const a of t.children) {
    const l = (a.x ?? 0) + s,
      c = (a.y ?? 0) + o,
      u = a.width ?? 0,
      d = a.height ?? 0;
    if (n.has(a.id)) {
      const h = [];
      K1a(a, e, n, i, h, l, c);
      const p = VYh(e.subgraphs, a.id);
      r.push({
        id: a.id,
        label: p?.label ?? "",
        x: l,
        y: c,
        width: u,
        height: d,
        children: h
      });
    } else {
      const h = e.nodes.get(a.id);
      if (h) {
        const p = XK1(a.id, e);
        i.push({
          id: a.id,
          label: h.label,
          shape: h.shape,
          x: l,
          y: c,
          width: u,
          height: d,
          inlineStyle: p
        });
      }
      a.children && a.children.length > 0 && K1a(a, e, n, i, r, l, c);
    }
  }
}
function qYh(t) {
  if (t.length === 0) return {
    x: 0,
    y: 0
  };
  if (t.length === 1) return t[0];
  let e = 0;
  for (let i = 1; i < t.length; i++) {
    const r = t[i].x - t[i - 1].x,
      s = t[i].y - t[i - 1].y;
    e += Math.sqrt(r * r + s * s);
  }
  let n = e / 2;
  for (let i = 1; i < t.length; i++) {
    const r = t[i].x - t[i - 1].x,
      s = t[i].y - t[i - 1].y,
      o = Math.sqrt(r * r + s * s);
    if (n <= o) {
      const a = n / o;
      return {
        x: t[i - 1].x + a * r,
        y: t[i - 1].y + a * s
      };
    }
    n -= o;
  }
  return t[t.length - 1];
}
function KK1(t, e, n, i, r, s) {
  const o = new Map();
  zYh(t, o, 0, 0);
  let a = 0;
  for (const [l, c] of o) {
    const u = e.edges[l];
    if (!u) continue;
    const d = [];
    c.outgoing && c.outgoing.points.length > 0 && d.push(...c.outgoing.points), c.external && c.external.points.length > 0 && (d.length > 0 ? d.push(...c.external.points.slice(1)) : d.push(...c.external.points)), c.incoming && c.incoming.points.length > 0 && (d.length > 0 ? d.push(...c.incoming.points.slice(1)) : d.push(...c.incoming.points));
    let h;
    u.label && d.length >= 2 && (h = c.external?.labelPosition ?? qYh(d));
    const p = YK1(d, s, a);
    p !== d && a++, u.label && p !== d && p.length >= 2 && (h = qYh(p)), n.push({
      source: u.source,
      target: u.target,
      label: u.label,
      style: u.style,
      hasArrowStart: u.hasArrowStart,
      hasArrowEnd: u.hasArrowEnd,
      points: p,
      labelPosition: h,
      inlineStyle: QK1(l, e)
    });
  }
}
function YK1(t, e, n = 0) {
  if (t.length < 2) return t;
  let i = !1;
  for (let o = 1; o < t.length; o++) {
    const a = Math.abs(t[o].x - t[o - 1].x),
      l = Math.abs(t[o].y - t[o - 1].y);
    if (a > 1 && l > 1) {
      i = !0;
      break;
    }
  }
  if (!i) return t;
  const r = 12,
    s = [t[0]];
  for (let o = 1; o < t.length; o++) {
    const a = s[s.length - 1],
      l = t[o],
      c = Math.abs(l.x - a.x),
      u = Math.abs(l.y - a.y);
    if (c > 1 && u > 1) if (e) {
      const d = n % 2 === 0,
        h = Math.floor(n / 2) * r,
        p = d ? e.rightX + h : e.leftX - h;
      s.push({
        x: p,
        y: a.y
      }), s.push({
        x: p,
        y: l.y
      });
    } else {
      const d = (a.y + l.y) / 2;
      s.push({
        x: a.x,
        y: d
      }), s.push({
        x: l.x,
        y: d
      });
    }
    s.push(l);
  }
  return s;
}
function zYh(t, e, n, i) {
  if (t.edges) for (const r of t.edges) {
    const s = r.id.endsWith("_internal"),
      o = parseInt(r.id.substring(1), 10);
    if (isNaN(o)) continue;
    const a = [];
    if (r.sections && r.sections.length > 0) {
      const u = r.sections[0];
      if (a.push({
        x: u.startPoint.x + n,
        y: u.startPoint.y + i
      }), u.bendPoints) for (const d of u.bendPoints) a.push({
        x: d.x + n,
        y: d.y + i
      });
      a.push({
        x: u.endPoint.x + n,
        y: u.endPoint.y + i
      });
    }
    let l;
    if (r.labels && r.labels.length > 0) {
      const u = r.labels[0];
      u.x != null && u.y != null && (l = {
        x: u.x + (u.width ?? 0) / 2 + n,
        y: u.y + (u.height ?? 0) / 2 + i
      });
    }
    e.has(o) || e.set(o, {});
    const c = e.get(o);
    if (s) {
      const u = r.sources?.[0] ?? "",
        d = r.targets?.[0] ?? "",
        h = u.includes("_in_") || u.includes("_out_"),
        p = d.includes("_in_") || d.includes("_out_");
      h ? c.incoming = {
        edgeIndex: o,
        isInternal: s,
        points: a,
        labelPosition: l
      } : p && (c.outgoing = {
        edgeIndex: o,
        isInternal: s,
        points: a,
        labelPosition: l
      });
    } else c.external = {
      edgeIndex: o,
      isInternal: s,
      points: a,
      labelPosition: l
    };
  }
  if (t.children) for (const r of t.children) zYh(r, e, n + (r.x ?? 0), i + (r.y ?? 0));
}
function VYh(t, e) {
  for (const n of t) {
    if (n.id === e) return n;
    const i = VYh(n.children, e);
    if (i) return i;
  }
}
function KYh(t, e) {
  e.add(t.id);
  for (const n of t.children) KYh(n, e);
}
function XK1(t, e) {
  let n;
  const i = e.classAssignments.get(t);
  if (i) {
    const s = e.classDefs.get(i);
    s && (n = {
      ...s
    });
  }
  const r = e.nodeStyles.get(t);
  return r && (n = n ? {
    ...n,
    ...r
  } : {
    ...r
  }), n;
}
function QK1(t, e) {
  let n;
  const i = e.linkStyles.get("default");
  i && (n = {
    ...i
  });
  const r = e.linkStyles.get(t);
  return r && (n = n ? {
    ...n,
    ...r
  } : {
    ...r
  }), n;
}
function ZK1(t, e, n) {
  if (t.length === 0) return;
  const i = n === "LR" || n === "RL",
    r = new Set();
  for (const d of e) r.add(`${d.source}:${d.target}`), r.add(`${d.target}:${d.source}`);
  const s = kkn.layerSpacing * .6,
    o = [...t].sort((d, h) => i ? d.x - h.x : d.y - h.y),
    a = [];
  let l = [o[0]];
  for (let d = 1; d < o.length; d++) {
    const h = i ? o[d].x : o[d].y,
      p = i ? o[d - 1].x : o[d - 1].y,
      f = h - p,
      g = l.some(_ => r.has(`${_.id}:${o[d].id}`));
    f <= s && !g ? l.push(o[d]) : (a.push(l), l = [o[d]]);
  }
  a.push(l);
  const c = new Map();
  for (const d of a) {
    if (d.length <= 1) continue;
    const h = d.map(_ => i ? _.x : _.y),
      p = Math.min(...h),
      f = Math.max(...h);
    if (f - p <= 1) continue;
    const g = (p + f) / 2;
    for (const _ of d) {
      const b = i ? _.x : _.y,
        y = g - b;
      Math.abs(y) > .5 && (i ? _.x = g : _.y = g, c.set(_.id, y));
    }
  }
  if (c.size === 0) return;
  const u = new Map(t.map(d => [d.id, d]));
  for (const d of e) {
    if (d.points.length < 2) continue;
    const h = c.get(d.source),
      p = c.get(d.target);
    if (h != null) {
      const f = d.points[0];
      i ? (f.x += h, d.points.length > 1 && d.points[1].x === f.x - h && (d.points[1].x += h)) : (f.y += h, d.points.length > 1 && d.points[1].y === f.y - h && (d.points[1].y += h));
    }
    if (p != null) {
      const f = d.points[d.points.length - 1];
      if (i) {
        if (f.x += p, d.points.length > 1) {
          const g = d.points[d.points.length - 2];
          g.x === f.x - p && (g.x += p);
        }
      } else if (f.y += p, d.points.length > 1) {
        const g = d.points[d.points.length - 2];
        g.y === f.y - p && (g.y += p);
      }
    }
  }
}
function Y1a(t, e, n) {
  const i = [];
  for (const r of n) t >= r.x && t <= r.x + r.width && e >= r.y && e <= r.y + r.height && (i.push(r), i.push(...Y1a(t, e, r.children)));
  return i;
}
function I9r(t, e, n, i, r) {
  const o = r === "LR",
    a = r === "RL",
    l = r === "BT",
    c = o || a,
    u = new Set(Y1a(e, n, i).map(g => g.id)),
    f = Y1a(c ? t : e, c ? n : t, i).find(g => !u.has(g.id));
  return f ? o ? f.x - 12 : a ? f.x + f.width + 12 : l ? f.y + f.height + 12 : f.y - 12 : t;
}
function JK1(t, e, n, i) {
  const r = new Map(e.map(h => [h.id, h])),
    s = new Set(),
    o = i === "LR",
    a = i === "RL",
    l = i === "BT",
    c = o || a,
    u = new Map();
  for (const h of t) h.source !== h.target && (u.has(h.source) || u.set(h.source, []), u.get(h.source).push(h));
  for (const [h, p] of u) {
    if (p.length < 2) continue;
    const f = p[0].style;
    if (p.some(k => k.label || k.style !== f)) continue;
    const g = r.get(h);
    if (!g) continue;
    const _ = p.filter(k => {
      const w = r.get(k.target);
      return w ? o ? w.x > g.x + g.width : a ? w.x + w.width < g.x : l ? w.y + w.height < g.y : w.y > g.y + g.height : !1;
    });
    if (_.length < 2) continue;
    const b = _.map(k => ({
        edge: k,
        node: r.get(k.target)
      })),
      y = g.x + g.width / 2,
      S = g.y + g.height / 2;
    if (c) {
      const k = o ? g.x + g.width : g.x,
        w = S,
        T = o ? Math.min(...b.map(A => A.node.x)) : Math.max(...b.map(A => A.node.x + A.node.width));
      let I = k + (T - k) / 2;
      I = I9r(I, y, S, n, i);
      for (const {
        edge: A,
        node: P
      } of b) {
        const M = o ? P.x : P.x + P.width,
          N = P.y + P.height / 2;
        A.points = [{
          x: k,
          y: w
        }, {
          x: I,
          y: w
        }, {
          x: I,
          y: N
        }, {
          x: M,
          y: N
        }], s.add(A);
      }
    } else {
      const k = y,
        w = l ? g.y : g.y + g.height,
        T = l ? Math.max(...b.map(A => A.node.y + A.node.height)) : Math.min(...b.map(A => A.node.y));
      let I = w + (T - w) / 2;
      I = I9r(I, y, S, n, i);
      for (const {
        edge: A,
        node: P
      } of b) {
        const M = P.x + P.width / 2,
          N = l ? P.y + P.height : P.y;
        A.points = [{
          x: k,
          y: w
        }, {
          x: k,
          y: I
        }, {
          x: M,
          y: I
        }, {
          x: M,
          y: N
        }], s.add(A);
      }
    }
  }
  const d = new Map();
  for (const h of t) s.has(h) || h.source === h.target || (d.has(h.target) || d.set(h.target, []), d.get(h.target).push(h));
  for (const [h, p] of d) {
    if (p.length < 2) continue;
    const f = p[0].style;
    if (p.some(k => k.label || k.style !== f)) continue;
    const g = r.get(h);
    if (!g) continue;
    const _ = p.filter(k => {
      const w = r.get(k.source);
      return w ? o ? w.x + w.width < g.x : a ? w.x > g.x + g.width : l ? w.y > g.y + g.height : w.y + w.height < g.y : !1;
    });
    if (_.length < 2) continue;
    const b = _.map(k => ({
        edge: k,
        node: r.get(k.source)
      })),
      y = g.x + g.width / 2,
      S = g.y + g.height / 2;
    if (c) {
      const k = o ? g.x : g.x + g.width,
        w = S,
        T = o ? Math.max(...b.map(A => A.node.x + A.node.width)) : Math.min(...b.map(A => A.node.x));
      let I = T + (k - T) / 2;
      I = I9r(I, y, S, n, i);
      for (const {
        edge: A,
        node: P
      } of b) {
        const M = o ? P.x + P.width : P.x,
          N = P.y + P.height / 2;
        A.points = [{
          x: M,
          y: N
        }, {
          x: I,
          y: N
        }, {
          x: I,
          y: w
        }, {
          x: k,
          y: w
        }];
      }
    } else {
      const k = y,
        w = l ? g.y + g.height : g.y,
        T = l ? Math.min(...b.map(A => A.node.y)) : Math.max(...b.map(A => A.node.y + A.node.height));
      let I = T + (w - T) / 2;
      I = I9r(I, y, S, n, i);
      for (const {
        edge: A,
        node: P
      } of b) {
        const M = P.x + P.width / 2,
          N = l ? P.y : P.y + P.height;
        A.points = [{
          x: M,
          y: N
        }, {
          x: M,
          y: I
        }, {
          x: k,
          y: I
        }, {
          x: k,
          y: w
        }];
      }
    }
  }
}
function eY1(t, e = {}) {
  const n = {
      ...kkn,
      ...e
    },
    i = qK1(t, n),
    r = V1a(i);
  return VK1(r, t, kkn.mergeEdges);
}
function tY1(t, e, n = "Inter", i = !1) {
  const r = [];
  r.push(igi(t.width, t.height, e, i)), r.push(ngi(n, !1)), r.push("<defs>"), r.push(nY1());
  const s = new Set();
  for (const o of t.edges) o.inlineStyle?.stroke && s.add(o.inlineStyle.stroke);
  for (const o of s) r.push(iY1(o));
  r.push("</defs>");
  for (const o of t.groups) r.push(XYh(o, n));
  for (const o of t.edges) r.push(rY1(o));
  for (const o of t.edges) o.label && r.push(oY1(o, n));
  for (const o of t.nodes) r.push(lY1(o, n));
  return r.push("</svg>"), r.join(`
`);
}