function Vjl(e, t) {
  const n = t.accent ?? AIn;
  return e <= 1 ? [n] : Array.from({
    length: e
  }, (i, r) => jjl(r, n, t.bg));
}
function yFf(e, t) {
  switch (e) {
    case "text":
      return t.fg;
    case "border":
      return t.border;
    case "line":
      return t.line;
    case "arrow":
      return t.arrow;
    case "corner":
      return t.corner ?? t.line;
    case "junction":
      return t.junction ?? t.border;
    default:
      return t.fg;
  }
}
function SFf(e, t, n, i) {
  const r = e.split(`
`).map(a => a.trim()).filter(a => a.length > 0 && !a.startsWith("%%")),
    s = $jl(r),
    o = t.useAscii ? cql : aql;
  return s.horizontal ? wFf(s, o, n, i) : kFf(s, o, n, i);
}
function kFf(e, t, n, i) {
  const r = Qjl(e);
  if (r === 0) return "";
  const s = e.yAxis.range,
    o = eVl(s.min, s.max),
    a = o.map(z => O2i(z)),
    c = Math.max(...a.map(z => z.length)) + 1,
    l = Math.max(rDs, r * 6),
    u = sDs,
    h = Math.floor(l / r),
    p = Jjl(e, r),
    g = !!e.title,
    f = !!e.xAxis.title,
    v = e.series.length > 1,
    b = g ? 0 : -1,
    y = (g ? 2 : 0) + (v ? 1 : 0),
    w = c + 1,
    E = w + h * r + 2,
    x = y + u,
    A = x + 1,
    M = f ? A + 1 : -1,
    D = A + 1 + (f ? 1 : 0) + 0,
    L = zjl(E, D),
    O = Kjl(E, D),
    F = Yjl(E, D),
    H = Vjl(e.series.length, i),
    B = z => {
      const Y = (z - s.min) / (s.max - s.min || 1);
      return Math.round(Y * (u - 1));
    },
    G = z => w + Math.floor(h * (z + .5));
  g && b >= 0 && W4e(L, O, b, Math.floor(E / 2 - e.title.length / 2), e.title, "text"), v && qjl(L, O, F, e, g ? 1 : 0, E, t, H);
  for (let z = 0; z < u; z++) {
    const Y = y + (u - 1 - z);
    dq(L, O, Y, w - 1, t.vLine, "border");
  }
  dq(L, O, x, w - 1, t.origin, "border");
  for (const z of o) {
    const Y = B(z);
    if (Y < 0 || Y >= u) continue;
    const Z = y + (u - 1 - Y),
      X = O2i(z);
    dq(L, O, Z, w - 1, Y === 0 ? t.origin : t.yTick, "border");
    const K = c - X.length;
    W4e(L, O, Z, Math.max(0, K), X, "text");
  }
  for (let z = w; z < w + h * r; z++) dq(L, O, x, z, t.hLine, "border");
  for (let z = 0; z < r; z++) {
    const Y = G(z);
    dq(L, O, x, Y, t.xTick, "border");
    const Z = p[z],
      X = Y - Math.floor(Z.length / 2);
    W4e(L, O, A, Math.max(0, X), Z, "text");
  }
  if (f && M >= 0) {
    const z = e.xAxis.title;
    W4e(L, O, M, Math.floor(E / 2 - z.length / 2), z, "text");
  }
  for (const z of o) {
    const Y = B(z);
    if (Y < 0 || Y >= u) continue;
    const Z = y + (u - 1 - Y);
    for (let X = w; X < w + h * r; X++) Xjl(L, Z, X) === " " && dq(L, O, Z, X, t.grid, "line");
  }
  const j = [];
  for (let z = 0; z < e.series.length; z++) e.series[z].type === "bar" && j.push({
    data: e.series[z].data,
    globalIdx: z
  });
  if (j.length > 0) {
    const z = j.length,
      Y = Math.max(1, h - 2),
      Z = Math.max(1, Math.min(Math.floor(Y / z), 8)),
      X = Z * z + (z - 1),
      K = B(Math.max(0, s.min));
    for (let Q = 0; Q < j.length; Q++) {
      const te = j[Q],
        ee = H[te.globalIdx];
      for (let ne = 0; ne < te.data.length; ne++) {
        const le = G(ne) - Math.floor(X / 2) + Q * (Z + 1),
          ue = B(te.data[ne]),
          de = Math.min(K, ue),
          pe = Math.max(K, ue);
        for (let fe = de; fe <= pe; fe++) {
          const me = y + (u - 1 - fe);
          for (let Ce = le; Ce < le + Z; Ce++) dq(L, O, me, Ce, t.bar, "arrow", F, ee);
        }
      }
    }
  }
  const q = [];
  for (let z = 0; z < e.series.length; z++) e.series[z].type === "line" && q.push({
    data: e.series[z].data,
    globalIdx: z
  });
  for (const z of q) {
    if (z.data.length === 0) continue;
    const Y = H[z.globalIdx];
    CFf(L, O, z.data, G, B, y, u, w, h * r, t, F, Y);
  }
  return Zjl(L, O, F, n, i);
}
function wFf(e, t, n, i) {
  const r = Qjl(e);
  if (r === 0) return "";
  const s = e.yAxis.range,
    o = eVl(s.min, s.max),
    a = Jjl(e, r),
    c = Math.max(...a.map(B => B.length)) + 1,
    l = Math.max(rDs, 40),
    u = Math.max(2, Math.floor(sDs / r)),
    h = u * r,
    p = !!e.title,
    g = !!e.yAxis.title,
    f = e.series.length > 1,
    v = (p ? 2 : 0) + (f ? 1 : 0),
    b = c + 1,
    y = b + l + 2,
    w = v + h + 2 + (g ? 1 : 0),
    E = v + h,
    x = zjl(y, w),
    A = Kjl(y, w),
    M = Yjl(y, w),
    D = Vjl(e.series.length, i),
    L = B => {
      const G = (B - s.min) / (s.max - s.min || 1);
      return b + Math.round(G * (l - 1));
    },
    O = B => v + Math.floor(u * (B + .5));
  p && W4e(x, A, 0, Math.floor(y / 2 - e.title.length / 2), e.title, "text"), f && qjl(x, A, M, e, p ? 1 : 0, y, t, D);
  for (let B = v; B < v + h; B++) dq(x, A, B, b - 1, t.vLine, "border");
  dq(x, A, E, b - 1, t.origin, "border");
  for (let B = 0; B < r; B++) {
    const G = O(B),
      j = a[B],
      q = c - j.length;
    W4e(x, A, G, Math.max(0, q), j, "text");
  }
  for (let B = b; B < b + l; B++) dq(x, A, E, B, t.hLine, "border");
  for (const B of o) {
    const G = L(B);
    if (G < b || G >= b + l) continue;
    dq(x, A, E, G, t.xTick, "border");
    const j = O2i(B);
    W4e(x, A, E + 1, G - Math.floor(j.length / 2), j, "text");
  }
  if (g) {
    const B = e.yAxis.title;
    W4e(x, A, w - 1, Math.floor(y / 2 - B.length / 2), B, "text");
  }
  for (const B of o) {
    const G = L(B);
    if (!(G < b || G >= b + l)) for (let j = v; j < v + h; j++) Xjl(x, j, G) === " " && dq(x, A, j, G, t.grid, "line");
  }
  const F = [];
  for (let B = 0; B < e.series.length; B++) e.series[B].type === "bar" && F.push({
    data: e.series[B].data,
    globalIdx: B
  });
  if (F.length > 0) {
    const B = F.length,
      G = 1,
      j = G * B + (B - 1),
      q = L(Math.max(0, s.min));
    for (let z = 0; z < F.length; z++) {
      const Y = F[z],
        Z = D[Y.globalIdx];
      for (let X = 0; X < Y.data.length; X++) {
        const te = O(X) - Math.floor(j / 2) + z * (G + 1),
          ee = L(Y.data[X]),
          ne = Math.min(q, ee),
          oe = Math.max(q, ee);
        for (let ce = te; ce < te + G; ce++) for (let le = ne; le <= oe; le++) dq(x, A, ce, le, t.bar, "arrow", M, Z);
      }
    }
  }
  const H = [];
  for (let B = 0; B < e.series.length; B++) e.series[B].type === "line" && H.push({
    data: e.series[B].data,
    globalIdx: B
  });
  for (const B of H) {
    if (B.data.length === 0) continue;
    const G = D[B.globalIdx];
    TFf(x, A, B.data, O, L, v, h, b, l, t, M, G);
  }
  return Zjl(x, A, M, n, i);
}
function CFf(e, t, n, i, r, s, o, a, c, l, u, h) {
  if (n.length === 0) return;
  const p = n.map((f, v) => ({
      col: i(v),
      row: r(f)
    })),
    g = (f, v, b) => {
      const y = s + (o - 1 - v);
      y >= 0 && f >= a && f < a + c && dq(e, t, y, f, b, "arrow", u, h);
    };
  if (p.length === 1) {
    g(p[0].col, p[0].row, l.hLine);
    return;
  }
  for (let f = 0; f < p.length - 1; f++) {
    const v = p[f],
      b = p[f + 1];
    if (v.row === b.row) {
      for (let A = v.col; A <= b.col; A++) g(A, v.row, l.hLine);
      continue;
    }
    const y = Math.round((v.col + b.col) / 2),
      w = b.row > v.row;
    for (let A = v.col; A < y; A++) g(A, v.row, l.hLine);
    w ? g(y, v.row, l.cornerBR) : g(y, v.row, l.cornerTR);
    const E = Math.min(v.row, b.row),
      x = Math.max(v.row, b.row);
    for (let A = E + 1; A < x; A++) g(y, A, l.vLine);
    w ? g(y, b.row, l.cornerTL) : g(y, b.row, l.cornerBL);
    for (let A = y + 1; A <= b.col; A++) g(A, b.row, l.hLine);
    if (f === 0) {
      const A = Math.max(a, v.col - Math.floor((b.col - v.col) / 4));
      for (let M = A; M < v.col; M++) g(M, v.row, l.hLine);
    }
    if (f === p.length - 2) {
      const A = Math.min(a + c - 1, b.col + Math.floor((b.col - v.col) / 4));
      for (let M = b.col + 1; M <= A; M++) g(M, b.row, l.hLine);
    }
  }
}
function TFf(e, t, n, i, r, s, o, a, c, l, u, h) {
  if (n.length === 0) return;
  const p = n.map((f, v) => ({
      row: i(v),
      col: r(f)
    })),
    g = (f, v, b) => {
      f >= s && f < s + o && v >= a && v < a + c && dq(e, t, f, v, b, "arrow", u, h);
    };
  if (p.length === 1) {
    g(p[0].row, p[0].col, l.vLine);
    return;
  }
  for (let f = 0; f < p.length - 1; f++) {
    const v = p[f],
      b = p[f + 1];
    if (v.col === b.col) {
      for (let A = v.row; A <= b.row; A++) g(A, v.col, l.vLine);
      continue;
    }
    const y = Math.round((v.row + b.row) / 2),
      w = b.col > v.col;
    for (let A = v.row; A < y; A++) g(A, v.col, l.vLine);
    w ? g(y, v.col, l.cornerBL) : g(y, v.col, l.cornerBR);
    const E = Math.min(v.col, b.col),
      x = Math.max(v.col, b.col);
    for (let A = E + 1; A < x; A++) g(y, A, l.hLine);
    w ? g(y, b.col, l.cornerTR) : g(y, b.col, l.cornerTL);
    for (let A = y + 1; A <= b.row; A++) g(A, b.col, l.vLine);
  }
}
function qjl(e, t, n, i, r, s, o, a) {
  const c = [];
  let l = 0,
    u = 0;
  for (let f = 0; f < i.series.length; f++) i.series[f].type === "bar" ? (c.push({
    symbol: o.bar,
    label: `Bar ${l + 1}`,
    globalIdx: f
  }), l++) : (c.push({
    symbol: o.hLine,
    label: `Line ${u + 1}`,
    globalIdx: f
  }), u++);
  let h = 0;
  for (let f = 0; f < c.length; f++) f > 0 && (h += 2), h += 2 + c[f].label.length;
  let g = Math.max(0, Math.floor(s / 2 - h / 2));
  for (let f = 0; f < c.length; f++) {
    f > 0 && (g += 2);
    const v = c[f];
    dq(e, t, r, g, v.symbol, "arrow", n, a[v.globalIdx]), g += 1, g += 1, W4e(e, t, r, g, v.label, "text"), g += v.label.length;
  }
}
function zjl(e, t) {
  return Array.from({
    length: e
  }, () => Array.from({
    length: t
  }, () => " "));
}
function Kjl(e, t) {
  return Array.from({
    length: e
  }, () => Array.from({
    length: t
  }).fill(null));
}
function Yjl(e, t) {
  return Array.from({
    length: e
  }, () => Array.from({
    length: t
  }).fill(null));
}
function dq(e, t, n, i, r, s, o, a) {
  i >= 0 && i < e.length && n >= 0 && n < e[0].length && (e[i][n] = r, t[i][n] = s, o && a && (o[i][n] = a));
}
function Xjl(e, t, n) {
  return n >= 0 && n < e.length && t >= 0 && t < e[0].length ? e[n][t] : " ";
}
function W4e(e, t, n, i, r, s) {
  for (let o = 0; o < r.length; o++) dq(e, t, n, i + o, r[o], s);
}
function Zjl(e, t, n, i, r) {
  if (e.length === 0) return "";
  const s = e[0].length,
    o = e.length,
    a = [];
  for (let c = 0; c < s; c++) {
    const l = [],
      u = [],
      h = [];
    for (let g = 0; g < o; g++) l.push(e[g][c]), u.push(t[g][c]), h.push(n[g][c]);
    let p = l.length - 1;
    for (; p >= 0 && l[p] === " ";) p--;
    p < 0 ? a.push("") : a.push(EFf(l.slice(0, p + 1), u.slice(0, p + 1), h.slice(0, p + 1), r, i));
  }
  for (; a.length > 0 && a[a.length - 1] === "";) a.pop();
  return a.join(`
`);
}
function EFf(e, t, n, i, r) {
  if (r === "none") return e.join("");
  let s = "",
    o = null,
    a = "";
  for (let c = 0; c < e.length; c++) {
    const l = e[c];
    if (l === " ") {
      a.length > 0 && (s += o ? UMs(a, o, r) : a, a = "", o = null), s += " ";
      continue;
    }
    const u = n[c] ?? null,
      h = t[c] ?? null,
      p = u ?? (h ? yFf(h, i) : null);
    p === o ? a += l : (a.length > 0 && (s += o ? UMs(a, o, r) : a), a = l, o = p);
  }
  return a.length > 0 && (s += o ? UMs(a, o, r) : a), s;
}
function Qjl(e) {
  if (e.xAxis.categories) return e.xAxis.categories.length;
  for (const t of e.series) if (t.data.length > 0) return t.data.length;
  return 0;
}
function Jjl(e, t) {
  if (e.xAxis.categories) return e.xAxis.categories;
  if (e.xAxis.range) {
    const {
        min: n,
        max: i
      } = e.xAxis.range,
      r = t > 1 ? (i - n) / (t - 1) : 0;
    return Array.from({
      length: t
    }, (s, o) => O2i(n + r * o));
  }
  return Array.from({
    length: t
  }, (n, i) => String(i + 1));
}
function eVl(e, t) {
  const n = t - e;
  if (n <= 0) return [e];
  const i = n / 6,
    r = Math.pow(10, Math.floor(Math.log10(i))),
    s = i / r;
  let o;
  s <= 1.5 ? o = r : s <= 3 ? o = 2 * r : s <= 7 ? o = 5 * r : o = 10 * r;
  const a = Math.ceil(e / o) * o,
    c = [];
  for (let l = a; l <= t + o * .001; l += o) c.push(Math.round(l * 1e10) / 1e10);
  return c;
}
function O2i(e) {
  return Number.isInteger(e) ? String(e) : e.toFixed(Math.abs(e) < 10 ? 1 : 0);
}
function IFf(e) {
  const t = e.trim().split(`
`)[0]?.trim().toLowerCase() ?? "";
  return /^xychart(-beta)?\b/.test(t) ? "xychart" : /^sequencediagram\s*$/.test(t) ? "sequence" : /^classdiagram\s*$/.test(t) ? "class" : /^erdiagram\s*$/.test(t) ? "er" : "flowchart";
}
function tVl(e, t = {}) {
  const n = {
      useAscii: t.useAscii ?? !1,
      paddingX: t.paddingX ?? 5,
      paddingY: t.paddingY ?? 5,
      boxBorderPadding: t.boxBorderPadding ?? 1,
      graphDirection: "TD"
    },
    i = t.colorMode === "auto" || t.colorMode === void 0 ? nOf() : t.colorMode,
    r = {
      ...tDs,
      ...t.theme
    };
  switch (IFf(e)) {
    case "xychart":
      return SFf(e, n, i, r);
    case "sequence":
      return rFf(e, n, i, r);
    case "class":
      return uFf(e, n, i, r);
    case "er":
      return vFf(e, n, i, r);
    case "flowchart":
    default:
      {
        const o = NMs(e);
        o.direction === "LR" || o.direction === "RL" ? n.graphDirection = "LR" : n.graphDirection = "TD";
        const a = hOf(o, n);
        return nFf(a), zOf(a), o.direction === "BT" && (aOf(a.canvas), cOf(a.roleCanvas)), P2i(a.canvas, {
          roleCanvas: a.roleCanvas,
          colorMode: i,
          theme: r
        });
      }
  }
}
function TX(e, t, n) {
  return ujl(e, t, n);
}
function nVl(e, t) {
  return e.length * t * .6;
}
function xFf() {
  if (W2i) return;
  const e = [],
    t = globalThis.setTimeout;
  globalThis.setTimeout = (s, o) => o === 0 ? (e.push(s), 0) : t(s, o);
  const n = globalThis,
    i = "self" in n,
    r = n.self;
  i && typeof n.document > "u" && delete n.self, W2i = new cjl(), i && (n.self = r), globalThis.setTimeout = t, e.forEach(s => s()), g8t = W2i.worker.worker;
}
function qMs(e) {
  xFf();
  let t, n;
  const i = g8t.onmessage;
  if (g8t.onmessage = r => {
    r.data.error ? n = r.data.error : t = r.data.data;
  }, g8t.dispatcher.saveDispatch({
    data: {
      id: 0,
      cmd: "layout",
      graph: e
    }
  }), g8t.onmessage = i, n) throw n;
  if (!t) throw new Error("ELK layout did not return synchronously");
  return t;
}
function iVl(e, t, n) {
  if (e.length < 2 || t.shape === "rectangle" || t.shape === "rounded" || t.shape === "stadium") return e;
  const i = [...e];
  if (t.shape === "diamond") if (n) i[0] = rVl(e[0], e[1], t);else {
    const r = e.length - 1;
    i[r] = rVl(e[r], e[r - 1], t);
  }
  return i;
}
function rVl(e, t, n) {
  const i = n.x + n.width / 2,
    r = n.y + n.height / 2,
    s = n.width / 2,
    o = n.height / 2,
    a = {
      x: i,
      y: n.y
    },
    c = {
      x: n.x + n.width,
      y: r
    },
    l = {
      x: i,
      y: n.y + n.height
    },
    u = {
      x: n.x,
      y: r
    },
    h = e.x - t.x,
    p = e.y - t.y;
  if (Math.abs(h) < Math.abs(p)) {
    const f = e.x;
    return p > 0 ? f <= i ? B2i(f, u, a) ?? a : B2i(f, a, c) ?? a : f <= i ? B2i(f, l, u) ?? l : B2i(f, c, l) ?? l;
  } else {
    const f = e.y;
    return h > 0 ? f <= r ? F2i(f, a, u) ?? u : F2i(f, u, l) ?? u : f <= r ? F2i(f, a, c) ?? c : F2i(f, c, l) ?? c;
  }
}
function F2i(e, t, n) {
  const i = n.y - t.y;
  if (Math.abs(i) < .001) return null;
  const r = (e - t.y) / i;
  return r < 0 || r > 1 ? null : {
    x: t.x + r * (n.x - t.x),
    y: e
  };
}
function B2i(e, t, n) {
  const i = n.x - t.x;
  if (Math.abs(i) < .001) return null;
  const r = (e - t.x) / i;
  if (r < 0 || r > 1) return null;
  const s = t.y + r * (n.y - t.y);
  return {
    x: e,
    y: s
  };
}
function sVl(e) {
  switch (e) {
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
function oVl(e, t, n) {
  const i = SQe(t, Pb.nodeLabel, wA.nodeLabel);
  let r = i.width + m8t.horizontal * 2,
    s = i.height + m8t.vertical * 2;
  if (n === "diamond") {
    const o = Math.max(r, s) + m8t.diamondExtra;
    r = o, s = o;
  }
  if (n === "circle" || n === "doublecircle") {
    const o = Math.ceil(Math.sqrt(r * r + s * s)) + 8;
    r = n === "doublecircle" ? o + 12 : o, s = r;
  }
  return n === "hexagon" && (r += m8t.horizontal), (n === "trapezoid" || n === "trapezoid-alt") && (r += m8t.horizontal), n === "asymmetric" && (r += 12), n === "cylinder" && (s += 14), n === "state-start" || n === "state-end" ? {
    width: 28,
    height: 28
  } : (r = Math.max(r, 60), s = Math.max(s, 36), {
    width: r,
    height: s
  });
}
function AFf(e, t) {
  const n = new Set(),
    i = new Set();
  for (const u of e.subgraphs) i.add(u.id), cVl(u, n, i);
  const r = RFf(e.subgraphs),
    s = new Map();
  s.set(null, []);
  const o = [];
  for (let u = 0; u < e.edges.length; u++) {
    const h = e.edges[u],
      p = r.get(h.source),
      g = r.get(h.target);
    p && p === g ? (s.has(p) || s.set(p, []), s.get(p).push({
      index: u,
      edge: h
    })) : !p && !g ? s.get(null).push({
      index: u,
      edge: h
    }) : o.push({
      index: u,
      edge: h,
      sourceSubgraph: p,
      targetSubgraph: g
    });
  }
  const a = e.subgraphs.some(u => u.direction !== void 0),
    c = {
      id: "root",
      layoutOptions: {
        "elk.algorithm": "layered",
        "elk.direction": sVl(e.direction),
        "elk.spacing.nodeNode": String(t.nodeSpacing),
        "elk.layered.spacing.nodeNodeBetweenLayers": String(t.layerSpacing),
        "elk.spacing.edgeEdge": "12",
        "elk.layered.spacing.edgeEdgeBetweenLayers": "12",
        "elk.layered.spacing.edgeNodeBetweenLayers": "12",
        "elk.padding": `[top=${t.padding},left=${t.padding},bottom=${t.padding},right=${t.padding}]`,
        "elk.edgeRouting": "ORTHOGONAL",
        "elk.layered.nodePlacement.bk.fixedAlignment": "BALANCED",
        "elk.contentAlignment": "H_CENTER V_CENTER",
        "elk.layered.thoroughness": String(f8t.thoroughness),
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
    l = new Map();
  if (a) for (const {
    index: u,
    edge: h,
    sourceSubgraph: p,
    targetSubgraph: g
  } of o) {
    if (p) {
      const f = `${p}_out_${u}`;
      l.has(p) || l.set(p, []), l.get(p).push({
        portId: f,
        edgeIndex: u,
        direction: "outgoing",
        internalNodeId: h.source
      });
    }
    if (g) {
      const f = `${g}_in_${u}`;
      l.has(g) || l.set(g, []), l.get(g).push({
        portId: f,
        edgeIndex: u,
        direction: "incoming",
        internalNodeId: h.target
      });
    }
  }
  for (const [u, h] of e.nodes) if (!n.has(u) && !i.has(u)) {
    const p = oVl(u, h.label, h.shape);
    c.children.push({
      id: u,
      width: p.width,
      height: p.height,
      labels: [{
        text: h.label
      }]
    });
  }
  for (const u of e.subgraphs) c.children.push(aVl(u, e, t, s, l));
  for (const {
    index: u,
    edge: h
  } of s.get(null)) {
    const p = {
      id: `e${u}`,
      sources: [h.source],
      targets: [h.target]
    };
    if (h.label) {
      const g = SQe(h.label, Pb.edgeLabel, wA.edgeLabel);
      p.labels = [{
        text: h.label,
        width: g.width + 8,
        height: g.height + 6,
        layoutOptions: {
          "elk.edgeLabels.inline": "true",
          "elk.edgeLabels.placement": "CENTER"
        }
      }];
    }
    c.edges.push(p);
  }
  for (const {
    index: u,
    edge: h,
    sourceSubgraph: p,
    targetSubgraph: g
  } of o) {
    const f = {
      id: `e${u}`,
      sources: a && p ? [`${p}_out_${u}`] : [h.source],
      targets: a && g ? [`${g}_in_${u}`] : [h.target]
    };
    if (h.label) {
      const v = SQe(h.label, Pb.edgeLabel, wA.edgeLabel);
      f.labels = [{
        text: h.label,
        width: v.width + 8,
        height: v.height + 6,
        layoutOptions: {
          "elk.edgeLabels.inline": "true",
          "elk.edgeLabels.placement": "CENTER"
        }
      }];
    }
    c.edges.push(f);
  }
  return c;
}
function aVl(e, t, n, i, r) {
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
  e.direction && (s["elk.direction"] = sVl(e.direction));
  const o = {
      id: e.id,
      layoutOptions: s,
      labels: e.label ? [{
        text: e.label
      }] : void 0,
      children: [],
      edges: []
    },
    a = r.get(e.id) ?? [];
  a.length > 0 && (o.ports = a.map(l => ({
    id: l.portId
  })));
  for (const l of e.nodeIds) {
    const u = t.nodes.get(l);
    if (u) {
      const h = oVl(l, u.label, u.shape);
      o.children.push({
        id: l,
        width: h.width,
        height: h.height,
        labels: [{
          text: u.label
        }]
      });
    }
  }
  for (const l of e.children) o.children.push(aVl(l, t, n, i, r));
  const c = i.get(e.id) ?? [];
  for (const {
    index: l,
    edge: u
  } of c) {
    const h = {
      id: `e${l}`,
      sources: [u.source],
      targets: [u.target]
    };
    if (u.label) {
      const p = SQe(u.label, Pb.edgeLabel, wA.edgeLabel);
      h.labels = [{
        text: u.label,
        width: p.width + 8,
        height: p.height + 6,
        layoutOptions: {
          "elk.edgeLabels.inline": "true",
          "elk.edgeLabels.placement": "CENTER"
        }
      }];
    }
    o.edges.push(h);
  }
  for (const l of a) {
    const u = `e${l.edgeIndex}_internal`,
      h = l.direction === "incoming" ? {
        id: u,
        sources: [l.portId],
        targets: [l.internalNodeId]
      } : {
        id: u,
        sources: [l.internalNodeId],
        targets: [l.portId]
      };
    o.edges.push(h);
  }
  return o;
}
function cVl(e, t, n) {
  for (const i of e.nodeIds) t.add(i);
  for (const i of e.children) n.add(i.id), cVl(i, t, n);
}
function RFf(e) {
  const t = new Map();
  function n(i) {
    for (const r of i.nodeIds) t.set(r, i.id);
    for (const r of i.children) n(r);
  }
  for (const i of e) n(i);
  return t;
}
function lVl(e) {
  const t = [];
  for (const n of e) t.push({
    x: n.x,
    y: n.y,
    right: n.x + n.width,
    bottom: n.y + n.height
  }), t.push(...lVl(n.children));
  return t;
}
function MFf(e, t, n = !1) {
  const i = [],
    r = [],
    s = [],
    o = new Set();
  for (const f of t.subgraphs) pVl(f, o);
  zMs(e, t, o, i, s, 0, 0);
  const a = lVl(s),
    c = a.length > 0 ? {
      leftX: Math.min(...a.map(f => f.x)) - 20,
      rightX: Math.max(...a.map(f => f.right)) + 20
    } : void 0;
  DFf(e, t, r, 0, 0, c), OFf(i, r, t.direction), n && FFf(r, i, s, t.direction);
  const l = new Map(i.map(f => [f.id, f]));
  for (const f of r) {
    const v = l.get(f.source),
      b = l.get(f.target);
    v && (f.points = iVl(f.points, v, !0)), b && (f.points = iVl(f.points, b, !1));
  }
  let u = e.width ?? 800,
    h = e.height ?? 600;
  const p = xQe.width,
    g = f8t.padding;
  for (const f of r) {
    for (const v of f.points) u = Math.max(u, v.x + p + g), h = Math.max(h, v.y + p + g);
    f.labelPosition && (u = Math.max(u, f.labelPosition.x + 60 + g), h = Math.max(h, f.labelPosition.y + 20 + g));
  }
  return {
    width: u,
    height: h,
    nodes: i,
    edges: r,
    groups: s
  };
}
function zMs(e, t, n, i, r, s, o) {
  if (e.children) for (const a of e.children) {
    const c = (a.x ?? 0) + s,
      l = (a.y ?? 0) + o,
      u = a.width ?? 0,
      h = a.height ?? 0;
    if (n.has(a.id)) {
      const p = [];
      zMs(a, t, n, i, p, c, l);
      const g = hVl(t.subgraphs, a.id);
      r.push({
        id: a.id,
        label: g?.label ?? "",
        x: c,
        y: l,
        width: u,
        height: h,
        children: p
      });
    } else {
      const p = t.nodes.get(a.id);
      if (p) {
        const g = LFf(a.id, t);
        i.push({
          id: a.id,
          label: p.label,
          shape: p.shape,
          x: c,
          y: l,
          width: u,
          height: h,
          inlineStyle: g
        });
      }
      a.children && a.children.length > 0 && zMs(a, t, n, i, r, c, l);
    }
  }
}
function uVl(e) {
  if (e.length === 0) return {
    x: 0,
    y: 0
  };
  if (e.length === 1) return e[0];
  let t = 0;
  for (let i = 1; i < e.length; i++) {
    const r = e[i].x - e[i - 1].x,
      s = e[i].y - e[i - 1].y;
    t += Math.sqrt(r * r + s * s);
  }
  let n = t / 2;
  for (let i = 1; i < e.length; i++) {
    const r = e[i].x - e[i - 1].x,
      s = e[i].y - e[i - 1].y,
      o = Math.sqrt(r * r + s * s);
    if (n <= o) {
      const a = n / o;
      return {
        x: e[i - 1].x + a * r,
        y: e[i - 1].y + a * s
      };
    }
    n -= o;
  }
  return e[e.length - 1];
}
function DFf(e, t, n, i, r, s) {
  const o = new Map();
  dVl(e, o, 0, 0);
  let a = 0;
  for (const [c, l] of o) {
    const u = t.edges[c];
    if (!u) continue;
    const h = [];
    l.outgoing && l.outgoing.points.length > 0 && h.push(...l.outgoing.points), l.external && l.external.points.length > 0 && (h.length > 0 ? h.push(...l.external.points.slice(1)) : h.push(...l.external.points)), l.incoming && l.incoming.points.length > 0 && (h.length > 0 ? h.push(...l.incoming.points.slice(1)) : h.push(...l.incoming.points));
    let p;
    u.label && h.length >= 2 && (p = l.external?.labelPosition ?? uVl(h));
    const g = PFf(h, s, a);
    g !== h && a++, u.label && g !== h && g.length >= 2 && (p = uVl(g)), n.push({
      source: u.source,
      target: u.target,
      label: u.label,
      style: u.style,
      hasArrowStart: u.hasArrowStart,
      hasArrowEnd: u.hasArrowEnd,
      points: g,
      labelPosition: p,
      inlineStyle: NFf(c, t)
    });
  }
}
function PFf(e, t, n = 0) {
  if (e.length < 2) return e;
  let i = !1;
  for (let o = 1; o < e.length; o++) {
    const a = Math.abs(e[o].x - e[o - 1].x),
      c = Math.abs(e[o].y - e[o - 1].y);
    if (a > 1 && c > 1) {
      i = !0;
      break;
    }
  }
  if (!i) return e;
  const r = 12,
    s = [e[0]];
  for (let o = 1; o < e.length; o++) {
    const a = s[s.length - 1],
      c = e[o],
      l = Math.abs(c.x - a.x),
      u = Math.abs(c.y - a.y);
    if (l > 1 && u > 1) if (t) {
      const h = n % 2 === 0,
        p = Math.floor(n / 2) * r,
        g = h ? t.rightX + p : t.leftX - p;
      s.push({
        x: g,
        y: a.y
      }), s.push({
        x: g,
        y: c.y
      });
    } else {
      const h = (a.y + c.y) / 2;
      s.push({
        x: a.x,
        y: h
      }), s.push({
        x: c.x,
        y: h
      });
    }
    s.push(c);
  }
  return s;
}
function dVl(e, t, n, i) {
  if (e.edges) for (const r of e.edges) {
    const s = r.id.endsWith("_internal"),
      o = parseInt(r.id.substring(1), 10);
    if (isNaN(o)) continue;
    const a = [];
    if (r.sections && r.sections.length > 0) {
      const u = r.sections[0];
      if (a.push({
        x: u.startPoint.x + n,
        y: u.startPoint.y + i
      }), u.bendPoints) for (const h of u.bendPoints) a.push({
        x: h.x + n,
        y: h.y + i
      });
      a.push({
        x: u.endPoint.x + n,
        y: u.endPoint.y + i
      });
    }
    let c;
    if (r.labels && r.labels.length > 0) {
      const u = r.labels[0];
      u.x != null && u.y != null && (c = {
        x: u.x + (u.width ?? 0) / 2 + n,
        y: u.y + (u.height ?? 0) / 2 + i
      });
    }
    t.has(o) || t.set(o, {});
    const l = t.get(o);
    if (s) {
      const u = r.sources?.[0] ?? "",
        h = r.targets?.[0] ?? "",
        p = u.includes("_in_") || u.includes("_out_"),
        g = h.includes("_in_") || h.includes("_out_");
      p ? l.incoming = {
        edgeIndex: o,
        isInternal: s,
        points: a,
        labelPosition: c
      } : g && (l.outgoing = {
        edgeIndex: o,
        isInternal: s,
        points: a,
        labelPosition: c
      });
    } else l.external = {
      edgeIndex: o,
      isInternal: s,
      points: a,
      labelPosition: c
    };
  }
  if (e.children) for (const r of e.children) dVl(r, t, n + (r.x ?? 0), i + (r.y ?? 0));
}
function hVl(e, t) {
  for (const n of e) {
    if (n.id === t) return n;
    const i = hVl(n.children, t);
    if (i) return i;
  }
}
function pVl(e, t) {
  t.add(e.id);
  for (const n of e.children) pVl(n, t);
}
function LFf(e, t) {
  let n;
  const i = t.classAssignments.get(e);
  if (i) {
    const s = t.classDefs.get(i);
    s && (n = {
      ...s
    });
  }
  const r = t.nodeStyles.get(e);
  return r && (n = n ? {
    ...n,
    ...r
  } : {
    ...r
  }), n;
}
function NFf(e, t) {
  let n;
  const i = t.linkStyles.get("default");
  i && (n = {
    ...i
  });
  const r = t.linkStyles.get(e);
  return r && (n = n ? {
    ...n,
    ...r
  } : {
    ...r
  }), n;
}
function OFf(e, t, n) {
  if (e.length === 0) return;
  const i = n === "LR" || n === "RL",
    r = new Set();
  for (const h of t) r.add(`${h.source}:${h.target}`), r.add(`${h.target}:${h.source}`);
  const s = f8t.layerSpacing * .6,
    o = [...e].sort((h, p) => i ? h.x - p.x : h.y - p.y),
    a = [];
  let c = [o[0]];
  for (let h = 1; h < o.length; h++) {
    const p = i ? o[h].x : o[h].y,
      g = i ? o[h - 1].x : o[h - 1].y,
      f = p - g,
      v = c.some(b => r.has(`${b.id}:${o[h].id}`));
    f <= s && !v ? c.push(o[h]) : (a.push(c), c = [o[h]]);
  }
  a.push(c);
  const l = new Map();
  for (const h of a) {
    if (h.length <= 1) continue;
    const p = h.map(b => i ? b.x : b.y),
      g = Math.min(...p),
      f = Math.max(...p);
    if (f - g <= 1) continue;
    const v = (g + f) / 2;
    for (const b of h) {
      const y = i ? b.x : b.y,
        w = v - y;
      Math.abs(w) > .5 && (i ? b.x = v : b.y = v, l.set(b.id, w));
    }
  }
  if (l.size === 0) return;
  const u = new Map(e.map(h => [h.id, h]));
  for (const h of t) {
    if (h.points.length < 2) continue;
    const p = l.get(h.source),
      g = l.get(h.target);
    if (p != null) {
      const f = h.points[0];
      i ? (f.x += p, h.points.length > 1 && h.points[1].x === f.x - p && (h.points[1].x += p)) : (f.y += p, h.points.length > 1 && h.points[1].y === f.y - p && (h.points[1].y += p));
    }
    if (g != null) {
      const f = h.points[h.points.length - 1];
      if (i) {
        if (f.x += g, h.points.length > 1) {
          const v = h.points[h.points.length - 2];
          v.x === f.x - g && (v.x += g);
        }
      } else if (f.y += g, h.points.length > 1) {
        const v = h.points[h.points.length - 2];
        v.y === f.y - g && (v.y += g);
      }
    }
  }
}
function KMs(e, t, n) {
  const i = [];
  for (const r of n) e >= r.x && e <= r.x + r.width && t >= r.y && t <= r.y + r.height && (i.push(r), i.push(...KMs(e, t, r.children)));
  return i;
}
function U2i(e, t, n, i, r) {
  const o = r === "LR",
    a = r === "RL",
    c = r === "BT",
    l = o || a,
    u = new Set(KMs(t, n, i).map(v => v.id)),
    f = KMs(l ? e : t, l ? n : e, i).find(v => !u.has(v.id));
  return f ? o ? f.x - 12 : a ? f.x + f.width + 12 : c ? f.y + f.height + 12 : f.y - 12 : e;
}
function FFf(e, t, n, i) {
  const r = new Map(t.map(p => [p.id, p])),
    s = new Set(),
    o = i === "LR",
    a = i === "RL",
    c = i === "BT",
    l = o || a,
    u = new Map();
  for (const p of e) p.source !== p.target && (u.has(p.source) || u.set(p.source, []), u.get(p.source).push(p));
  for (const [p, g] of u) {
    if (g.length < 2) continue;
    const f = g[0].style;
    if (g.some(x => x.label || x.style !== f)) continue;
    const v = r.get(p);
    if (!v) continue;
    const b = g.filter(x => {
      const A = r.get(x.target);
      return A ? o ? A.x > v.x + v.width : a ? A.x + A.width < v.x : c ? A.y + A.height < v.y : A.y > v.y + v.height : !1;
    });
    if (b.length < 2) continue;
    const y = b.map(x => ({
        edge: x,
        node: r.get(x.target)
      })),
      w = v.x + v.width / 2,
      E = v.y + v.height / 2;
    if (l) {
      const x = o ? v.x + v.width : v.x,
        A = E,
        M = o ? Math.min(...y.map(L => L.node.x)) : Math.max(...y.map(L => L.node.x + L.node.width));
      let D = x + (M - x) / 2;
      D = U2i(D, w, E, n, i);
      for (const {
        edge: L,
        node: O
      } of y) {
        const F = o ? O.x : O.x + O.width,
          H = O.y + O.height / 2;
        L.points = [{
          x,
          y: A
        }, {
          x: D,
          y: A
        }, {
          x: D,
          y: H
        }, {
          x: F,
          y: H
        }], s.add(L);
      }
    } else {
      const x = w,
        A = c ? v.y : v.y + v.height,
        M = c ? Math.max(...y.map(L => L.node.y + L.node.height)) : Math.min(...y.map(L => L.node.y));
      let D = A + (M - A) / 2;
      D = U2i(D, w, E, n, i);
      for (const {
        edge: L,
        node: O
      } of y) {
        const F = O.x + O.width / 2,
          H = c ? O.y + O.height : O.y;
        L.points = [{
          x,
          y: A
        }, {
          x,
          y: D
        }, {
          x: F,
          y: D
        }, {
          x: F,
          y: H
        }], s.add(L);
      }
    }
  }
  const h = new Map();
  for (const p of e) s.has(p) || p.source === p.target || (h.has(p.target) || h.set(p.target, []), h.get(p.target).push(p));
  for (const [p, g] of h) {
    if (g.length < 2) continue;
    const f = g[0].style;
    if (g.some(x => x.label || x.style !== f)) continue;
    const v = r.get(p);
    if (!v) continue;
    const b = g.filter(x => {
      const A = r.get(x.source);
      return A ? o ? A.x + A.width < v.x : a ? A.x > v.x + v.width : c ? A.y > v.y + v.height : A.y + A.height < v.y : !1;
    });
    if (b.length < 2) continue;
    const y = b.map(x => ({
        edge: x,
        node: r.get(x.source)
      })),
      w = v.x + v.width / 2,
      E = v.y + v.height / 2;
    if (l) {
      const x = o ? v.x : v.x + v.width,
        A = E,
        M = o ? Math.max(...y.map(L => L.node.x + L.node.width)) : Math.min(...y.map(L => L.node.x));
      let D = M + (x - M) / 2;
      D = U2i(D, w, E, n, i);
      for (const {
        edge: L,
        node: O
      } of y) {
        const F = o ? O.x + O.width : O.x,
          H = O.y + O.height / 2;
        L.points = [{
          x: F,
          y: H
        }, {
          x: D,
          y: H
        }, {
          x: D,
          y: A
        }, {
          x,
          y: A
        }];
      }
    } else {
      const x = w,
        A = c ? v.y + v.height : v.y,
        M = c ? Math.min(...y.map(L => L.node.y)) : Math.max(...y.map(L => L.node.y + L.node.height));
      let D = M + (A - M) / 2;
      D = U2i(D, w, E, n, i);
      for (const {
        edge: L,
        node: O
      } of y) {
        const F = O.x + O.width / 2,
          H = c ? O.y : O.y + O.height;
        L.points = [{
          x: F,
          y: H
        }, {
          x: F,
          y: D
        }, {
          x,
          y: D
        }, {
          x,
          y: A
        }];
      }
    }
  }
}
function BFf(e, t = {}) {
  const n = {
      ...f8t,
      ...t
    },
    i = AFf(e, n),
    r = qMs(i);
  return MFf(r, e, f8t.mergeEdges);
}
function UFf(e, t, n = "Inter", i = !1) {
  const r = [];
  r.push(_In(e.width, e.height, t, i)), r.push(vIn(n, !1)), r.push("<defs>"), r.push($Ff());
  const s = new Set();
  for (const o of e.edges) o.inlineStyle?.stroke && s.add(o.inlineStyle.stroke);
  for (const o of s) r.push(HFf(o));
  r.push("</defs>");
  for (const o of e.groups) r.push(gVl(o, n));
  for (const o of e.edges) r.push(WFf(o));
  for (const o of e.edges) o.label && r.push(jFf(o, n));
  for (const o of e.nodes) r.push(qFf(o, n));
  return r.push("</svg>"), r.join(`
`);
}