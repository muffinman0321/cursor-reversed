function NUt(r, e, a) {
  if (r === 0) return e;
  const s = IUt(e) ? e : Jge,
    l = a && IUt(a) ? a : void 0,
    [u, p] = $Ut(s),
    m = Math.max(55, Math.min(85, p)),
    b = Math.ceil(r / 2),
    g = r % 2 === 1,
    _ = l && $Er(l) ? !g : g,
    k = _ ? Math.max(25, 48 - b * 13) : Math.min(78, 55 + b * 11),
    x = (_ ? -8 : 12) * b,
    C = ((u + x) % 360 + 360) % 360;
  return TEr(C, m, k);
}
function RUt(r, e) {
  const a = e.accent ?? Jge;
  return r <= 1 ? [a] : Array.from({
    length: r
  }, (s, l) => NUt(l, a, e.bg));
}
function IEr(r, e) {
  switch (r) {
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
function NEr(r, e, a, s) {
  const l = r.split(`
`).map(m => m.trim()).filter(m => m.length > 0 && !m.startsWith("%%")),
    u = AUt(l),
    p = e.useAscii ? WTr : GTr;
  return u.horizontal ? MEr(u, p, a, s) : REr(u, p, a, s);
}
function REr(r, e, a, s) {
  const l = OUt(r);
  if (l === 0) return "";
  const u = r.yAxis.range,
    p = BUt(u.min, u.max),
    m = p.map(J => Wge(J)),
    b = Math.max(...m.map(J => J.length)) + 1,
    g = Math.max(yGt, l * 6),
    _ = wGt,
    k = Math.floor(g / l),
    x = zUt(r, l),
    C = !!r.title,
    E = !!r.xAxis.title,
    A = r.series.length > 1,
    $ = C ? 0 : -1,
    I = (C ? 2 : 0) + (A ? 1 : 0),
    R = b + 1,
    M = R + k * l + 2,
    P = I + _,
    j = P + 1,
    L = E ? j + 1 : -1,
    z = j + 1 + (E ? 1 : 0) + 0,
    B = PUt(M, z),
    F = jUt(M, z),
    q = LUt(M, z),
    H = RUt(r.series.length, s),
    Z = i(J => {
      const te = (J - u.min) / (u.max - u.min || 1);
      return Math.round(te * (_ - 1));
    }, "valueToRow"),
    V = i(J => R + Math.floor(k * (J + .5)), "bandCenter");
  C && $ >= 0 && l8(B, F, $, Math.floor(M / 2 - r.title.length / 2), r.title, "text"), A && MUt(B, F, q, r, C ? 1 : 0, M, e, H);
  for (let J = 0; J < _; J++) {
    const te = I + (_ - 1 - J);
    C1(B, F, te, R - 1, e.vLine, "border");
  }
  C1(B, F, P, R - 1, e.origin, "border");
  for (const J of p) {
    const te = Z(J);
    if (te < 0 || te >= _) continue;
    const ne = I + (_ - 1 - te),
      ie = Wge(J);
    C1(B, F, ne, R - 1, te === 0 ? e.origin : e.yTick, "border");
    const W = b - ie.length;
    l8(B, F, ne, Math.max(0, W), ie, "text");
  }
  for (let J = R; J < R + k * l; J++) C1(B, F, P, J, e.hLine, "border");
  for (let J = 0; J < l; J++) {
    const te = V(J);
    C1(B, F, P, te, e.xTick, "border");
    const ne = x[J],
      ie = te - Math.floor(ne.length / 2);
    l8(B, F, j, Math.max(0, ie), ne, "text");
  }
  if (E && L >= 0) {
    const J = r.xAxis.title;
    l8(B, F, L, Math.floor(M / 2 - J.length / 2), J, "text");
  }
  for (const J of p) {
    const te = Z(J);
    if (te < 0 || te >= _) continue;
    const ne = I + (_ - 1 - te);
    for (let ie = R; ie < R + k * l; ie++) DUt(B, ne, ie) === " " && C1(B, F, ne, ie, e.grid, "line");
  }
  const K = [];
  for (let J = 0; J < r.series.length; J++) r.series[J].type === "bar" && K.push({
    data: r.series[J].data,
    globalIdx: J
  });
  if (K.length > 0) {
    const J = K.length,
      te = Math.max(1, k - 2),
      ne = Math.max(1, Math.min(Math.floor(te / J), 8)),
      ie = ne * J + (J - 1),
      W = Z(Math.max(0, u.min));
    for (let oe = 0; oe < K.length; oe++) {
      const le = K[oe],
        Q = H[le.globalIdx];
      for (let ce = 0; ce < le.data.length; ce++) {
        const ye = V(ce) - Math.floor(ie / 2) + oe * (ne + 1),
          ue = Z(le.data[ce]),
          ge = Math.min(W, ue),
          we = Math.max(W, ue);
        for (let Ce = ge; Ce <= we; Ce++) {
          const Ae = I + (_ - 1 - Ce);
          for (let Se = ye; Se < ye + ne; Se++) C1(B, F, Ae, Se, e.bar, "arrow", q, Q);
        }
      }
    }
  }
  const X = [];
  for (let J = 0; J < r.series.length; J++) r.series[J].type === "line" && X.push({
    data: r.series[J].data,
    globalIdx: J
  });
  for (const J of X) {
    if (J.data.length === 0) continue;
    const te = H[J.globalIdx];
    PEr(B, F, J.data, V, Z, I, _, R, k * l, e, q, te);
  }
  return FUt(B, F, q, a, s);
}
function MEr(r, e, a, s) {
  const l = OUt(r);
  if (l === 0) return "";
  const u = r.yAxis.range,
    p = BUt(u.min, u.max),
    m = zUt(r, l),
    b = Math.max(...m.map(Z => Z.length)) + 1,
    g = Math.max(yGt, 40),
    _ = Math.max(2, Math.floor(wGt / l)),
    k = _ * l,
    x = !!r.title,
    C = !!r.yAxis.title,
    E = r.series.length > 1,
    A = (x ? 2 : 0) + (E ? 1 : 0),
    $ = b + 1,
    I = $ + g + 2,
    R = A + k + 2 + (C ? 1 : 0),
    M = A + k,
    P = PUt(I, R),
    j = jUt(I, R),
    L = LUt(I, R),
    z = RUt(r.series.length, s),
    B = i(Z => {
      const V = (Z - u.min) / (u.max - u.min || 1);
      return $ + Math.round(V * (g - 1));
    }, "valueToCol"),
    F = i(Z => A + Math.floor(_ * (Z + .5)), "bandMid");
  x && l8(P, j, 0, Math.floor(I / 2 - r.title.length / 2), r.title, "text"), E && MUt(P, j, L, r, x ? 1 : 0, I, e, z);
  for (let Z = A; Z < A + k; Z++) C1(P, j, Z, $ - 1, e.vLine, "border");
  C1(P, j, M, $ - 1, e.origin, "border");
  for (let Z = 0; Z < l; Z++) {
    const V = F(Z),
      K = m[Z],
      X = b - K.length;
    l8(P, j, V, Math.max(0, X), K, "text");
  }
  for (let Z = $; Z < $ + g; Z++) C1(P, j, M, Z, e.hLine, "border");
  for (const Z of p) {
    const V = B(Z);
    if (V < $ || V >= $ + g) continue;
    C1(P, j, M, V, e.xTick, "border");
    const K = Wge(Z);
    l8(P, j, M + 1, V - Math.floor(K.length / 2), K, "text");
  }
  if (C) {
    const Z = r.yAxis.title;
    l8(P, j, R - 1, Math.floor(I / 2 - Z.length / 2), Z, "text");
  }
  for (const Z of p) {
    const V = B(Z);
    if (!(V < $ || V >= $ + g)) for (let K = A; K < A + k; K++) DUt(P, K, V) === " " && C1(P, j, K, V, e.grid, "line");
  }
  const q = [];
  for (let Z = 0; Z < r.series.length; Z++) r.series[Z].type === "bar" && q.push({
    data: r.series[Z].data,
    globalIdx: Z
  });
  if (q.length > 0) {
    const Z = q.length,
      V = 1,
      K = V * Z + (Z - 1),
      X = B(Math.max(0, u.min));
    for (let J = 0; J < q.length; J++) {
      const te = q[J],
        ne = z[te.globalIdx];
      for (let ie = 0; ie < te.data.length; ie++) {
        const le = F(ie) - Math.floor(K / 2) + J * (V + 1),
          Q = B(te.data[ie]),
          ce = Math.min(X, Q),
          de = Math.max(X, Q);
        for (let pe = le; pe < le + V; pe++) for (let ye = ce; ye <= de; ye++) C1(P, j, pe, ye, e.bar, "arrow", L, ne);
      }
    }
  }
  const H = [];
  for (let Z = 0; Z < r.series.length; Z++) r.series[Z].type === "line" && H.push({
    data: r.series[Z].data,
    globalIdx: Z
  });
  for (const Z of H) {
    if (Z.data.length === 0) continue;
    const V = z[Z.globalIdx];
    jEr(P, j, Z.data, F, B, A, k, $, g, e, L, V);
  }
  return FUt(P, j, L, a, s);
}
function PEr(r, e, a, s, l, u, p, m, b, g, _, k) {
  if (a.length === 0) return;
  const x = a.map((E, A) => ({
      col: s(A),
      row: l(E)
    })),
    C = i((E, A, $) => {
      const I = u + (p - 1 - A);
      I >= 0 && E >= m && E < m + b && C1(r, e, I, E, $, "arrow", _, k);
    }, "drawAt");
  if (x.length === 1) {
    C(x[0].col, x[0].row, g.hLine);
    return;
  }
  for (let E = 0; E < x.length - 1; E++) {
    const A = x[E],
      $ = x[E + 1];
    if (A.row === $.row) {
      for (let j = A.col; j <= $.col; j++) C(j, A.row, g.hLine);
      continue;
    }
    const I = Math.round((A.col + $.col) / 2),
      R = $.row > A.row;
    for (let j = A.col; j < I; j++) C(j, A.row, g.hLine);
    R ? C(I, A.row, g.cornerBR) : C(I, A.row, g.cornerTR);
    const M = Math.min(A.row, $.row),
      P = Math.max(A.row, $.row);
    for (let j = M + 1; j < P; j++) C(I, j, g.vLine);
    R ? C(I, $.row, g.cornerTL) : C(I, $.row, g.cornerBL);
    for (let j = I + 1; j <= $.col; j++) C(j, $.row, g.hLine);
    if (E === 0) {
      const j = Math.max(m, A.col - Math.floor(($.col - A.col) / 4));
      for (let L = j; L < A.col; L++) C(L, A.row, g.hLine);
    }
    if (E === x.length - 2) {
      const j = Math.min(m + b - 1, $.col + Math.floor(($.col - A.col) / 4));
      for (let L = $.col + 1; L <= j; L++) C(L, $.row, g.hLine);
    }
  }
}
function jEr(r, e, a, s, l, u, p, m, b, g, _, k) {
  if (a.length === 0) return;
  const x = a.map((E, A) => ({
      row: s(A),
      col: l(E)
    })),
    C = i((E, A, $) => {
      E >= u && E < u + p && A >= m && A < m + b && C1(r, e, E, A, $, "arrow", _, k);
    }, "drawAt");
  if (x.length === 1) {
    C(x[0].row, x[0].col, g.vLine);
    return;
  }
  for (let E = 0; E < x.length - 1; E++) {
    const A = x[E],
      $ = x[E + 1];
    if (A.col === $.col) {
      for (let j = A.row; j <= $.row; j++) C(j, A.col, g.vLine);
      continue;
    }
    const I = Math.round((A.row + $.row) / 2),
      R = $.col > A.col;
    for (let j = A.row; j < I; j++) C(j, A.col, g.vLine);
    R ? C(I, A.col, g.cornerBL) : C(I, A.col, g.cornerBR);
    const M = Math.min(A.col, $.col),
      P = Math.max(A.col, $.col);
    for (let j = M + 1; j < P; j++) C(I, j, g.hLine);
    R ? C(I, $.col, g.cornerTR) : C(I, $.col, g.cornerTL);
    for (let j = I + 1; j <= $.row; j++) C(j, $.col, g.vLine);
  }
}
function MUt(r, e, a, s, l, u, p, m) {
  const b = [];
  let g = 0,
    _ = 0;
  for (let E = 0; E < s.series.length; E++) s.series[E].type === "bar" ? (b.push({
    symbol: p.bar,
    label: `Bar ${g + 1}`,
    globalIdx: E
  }), g++) : (b.push({
    symbol: p.hLine,
    label: `Line ${_ + 1}`,
    globalIdx: E
  }), _++);
  let k = 0;
  for (let E = 0; E < b.length; E++) E > 0 && (k += 2), k += 2 + b[E].label.length;
  let C = Math.max(0, Math.floor(u / 2 - k / 2));
  for (let E = 0; E < b.length; E++) {
    E > 0 && (C += 2);
    const A = b[E];
    C1(r, e, l, C, A.symbol, "arrow", a, m[A.globalIdx]), C += 1, C += 1, l8(r, e, l, C, A.label, "text"), C += A.label.length;
  }
}
function PUt(r, e) {
  return Array.from({
    length: r
  }, () => Array.from({
    length: e
  }, () => " "));
}
function jUt(r, e) {
  return Array.from({
    length: r
  }, () => Array.from({
    length: e
  }).fill(null));
}
function LUt(r, e) {
  return Array.from({
    length: r
  }, () => Array.from({
    length: e
  }).fill(null));
}
function C1(r, e, a, s, l, u, p, m) {
  s >= 0 && s < r.length && a >= 0 && a < r[0].length && (r[s][a] = l, e[s][a] = u, p && m && (p[s][a] = m));
}
function DUt(r, e, a) {
  return a >= 0 && a < r.length && e >= 0 && e < r[0].length ? r[a][e] : " ";
}
function l8(r, e, a, s, l, u) {
  for (let p = 0; p < l.length; p++) C1(r, e, a, s + p, l[p], u);
}
function FUt(r, e, a, s, l) {
  if (r.length === 0) return "";
  const u = r[0].length,
    p = r.length,
    m = [];
  for (let b = 0; b < u; b++) {
    const g = [],
      _ = [],
      k = [];
    for (let C = 0; C < p; C++) g.push(r[C][b]), _.push(e[C][b]), k.push(a[C][b]);
    let x = g.length - 1;
    for (; x >= 0 && g[x] === " ";) x--;
    x < 0 ? m.push("") : m.push(LEr(g.slice(0, x + 1), _.slice(0, x + 1), k.slice(0, x + 1), l, s));
  }
  for (; m.length > 0 && m[m.length - 1] === "";) m.pop();
  return m.join(`
`);
}
function LEr(r, e, a, s, l) {
  if (l === "none") return r.join("");
  let u = "",
    p = null,
    m = "";
  for (let b = 0; b < r.length; b++) {
    const g = r[b];
    if (g === " ") {
      m.length > 0 && (u += p ? Hje(m, p, l) : m, m = "", p = null), u += " ";
      continue;
    }
    const _ = a[b] ?? null,
      k = e[b] ?? null,
      x = _ ?? (k ? IEr(k, s) : null);
    x === p ? m += g : (m.length > 0 && (u += p ? Hje(m, p, l) : m), m = g, p = x);
  }
  return m.length > 0 && (u += p ? Hje(m, p, l) : m), u;
}
function OUt(r) {
  if (r.xAxis.categories) return r.xAxis.categories.length;
  for (const e of r.series) if (e.data.length > 0) return e.data.length;
  return 0;
}
function zUt(r, e) {
  if (r.xAxis.categories) return r.xAxis.categories;
  if (r.xAxis.range) {
    const {
        min: a,
        max: s
      } = r.xAxis.range,
      l = e > 1 ? (s - a) / (e - 1) : 0;
    return Array.from({
      length: e
    }, (u, p) => Wge(a + l * p));
  }
  return Array.from({
    length: e
  }, (a, s) => String(s + 1));
}
function BUt(r, e) {
  const a = e - r;
  if (a <= 0) return [r];
  const s = a / 6,
    l = Math.pow(10, Math.floor(Math.log10(s))),
    u = s / l;
  let p;
  u <= 1.5 ? p = l : u <= 3 ? p = 2 * l : u <= 7 ? p = 5 * l : p = 10 * l;
  const m = Math.ceil(r / p) * p,
    b = [];
  for (let g = m; g <= e + p * .001; g += p) b.push(Math.round(g * 1e10) / 1e10);
  return b;
}
function Wge(r) {
  return Number.isInteger(r) ? String(r) : r.toFixed(Math.abs(r) < 10 ? 1 : 0);
}
function DEr(r) {
  const e = r.trim().split(`
`)[0]?.trim().toLowerCase() ?? "";
  return /^xychart(-beta)?\b/.test(e) ? "xychart" : /^sequencediagram\s*$/.test(e) ? "sequence" : /^classdiagram\s*$/.test(e) ? "class" : /^erdiagram\s*$/.test(e) ? "er" : "flowchart";
}
function qUt(r, e = {}) {
  const a = {
      useAscii: e.useAscii ?? !1,
      paddingX: e.paddingX ?? 5,
      paddingY: e.paddingY ?? 5,
      boxBorderPadding: e.boxBorderPadding ?? 1,
      graphDirection: "TD"
    },
    s = e.colorMode === "auto" || e.colorMode === void 0 ? p8r() : e.colorMode,
    l = {
      ...fGt,
      ...e.theme
    };
  switch (DEr(r)) {
    case "xychart":
      return NEr(r, a, s, l);
    case "sequence":
      return fEr(r, a, s, l);
    case "class":
      return _Er(r, a, s, l);
    case "er":
      return AEr(r, a, s, l);
    case "flowchart":
    default:
      {
        const p = qje(r);
        p.direction === "LR" || p.direction === "RL" ? a.graphDirection = "LR" : a.graphDirection = "TD";
        const m = k8r(p, a);
        return pEr(m), rEr(m), p.direction === "BT" && (b8r(m.canvas), y8r(m.roleCanvas)), qge(m.canvas, {
          roleCanvas: m.roleCanvas,
          colorMode: s,
          theme: l
        });
      }
  }
}
function R0(r, e, a) {
  return Yqt(r, e, a);
}
function UUt(r, e) {
  return r.length * e * .6;
}
function FEr() {
  if (sLe) return;
  const r = [],
    e = globalThis.setTimeout;
  globalThis.setTimeout = (u, p) => p === 0 ? (r.push(u), 0) : e(u, p);
  const a = globalThis,
    s = "self" in a,
    l = a.self;
  s && typeof a.document > "u" && delete a.self, sLe = new uTr.default(), s && (a.self = l), globalThis.setTimeout = e, r.forEach(u => u()), TQ = sLe.worker.worker;
}
function Qje(r) {
  FEr();
  let e, a;
  const s = TQ.onmessage;
  if (TQ.onmessage = l => {
    l.data.error ? a = l.data.error : e = l.data.data;
  }, TQ.dispatcher.saveDispatch({
    data: {
      id: 0,
      cmd: "layout",
      graph: r
    }
  }), TQ.onmessage = s, a) throw a;
  if (!e) throw new Error("ELK layout did not return synchronously");
  return e;
}
function GUt(r, e, a) {
  if (r.length < 2 || e.shape === "rectangle" || e.shape === "rounded" || e.shape === "stadium") return r;
  const s = [...r];
  if (e.shape === "diamond") if (a) s[0] = WUt(r[0], r[1], e);else {
    const l = r.length - 1;
    s[l] = WUt(r[l], r[l - 1], e);
  }
  return s;
}
function WUt(r, e, a) {
  const s = a.x + a.width / 2,
    l = a.y + a.height / 2,
    u = a.width / 2,
    p = a.height / 2,
    m = {
      x: s,
      y: a.y
    },
    b = {
      x: a.x + a.width,
      y: l
    },
    g = {
      x: s,
      y: a.y + a.height
    },
    _ = {
      x: a.x,
      y: l
    },
    k = r.x - e.x,
    x = r.y - e.y;
  if (Math.abs(k) < Math.abs(x)) {
    const E = r.x;
    return x > 0 ? E <= s ? Vge(E, _, m) ?? m : Vge(E, m, b) ?? m : E <= s ? Vge(E, g, _) ?? g : Vge(E, b, g) ?? g;
  } else {
    const E = r.y;
    return k > 0 ? E <= l ? Hge(E, m, _) ?? _ : Hge(E, _, g) ?? _ : E <= l ? Hge(E, m, b) ?? b : Hge(E, b, g) ?? b;
  }
}
function Hge(r, e, a) {
  const s = a.y - e.y;
  if (Math.abs(s) < .001) return null;
  const l = (r - e.y) / s;
  return l < 0 || l > 1 ? null : {
    x: e.x + l * (a.x - e.x),
    y: r
  };
}
function Vge(r, e, a) {
  const s = a.x - e.x;
  if (Math.abs(s) < .001) return null;
  const l = (r - e.x) / s;
  if (l < 0 || l > 1) return null;
  const u = e.y + l * (a.y - e.y);
  return {
    x: r,
    y: u
  };
}
function HUt(r) {
  switch (r) {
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
function VUt(r, e, a) {
  const s = _$(e, ks.nodeLabel, id.nodeLabel);
  let l = s.width + AQ.horizontal * 2,
    u = s.height + AQ.vertical * 2;
  if (a === "diamond") {
    const p = Math.max(l, u) + AQ.diamondExtra;
    l = p, u = p;
  }
  if (a === "circle" || a === "doublecircle") {
    const p = Math.ceil(Math.sqrt(l * l + u * u)) + 8;
    l = a === "doublecircle" ? p + 12 : p, u = l;
  }
  return a === "hexagon" && (l += AQ.horizontal), (a === "trapezoid" || a === "trapezoid-alt") && (l += AQ.horizontal), a === "asymmetric" && (l += 12), a === "cylinder" && (u += 14), a === "state-start" || a === "state-end" ? {
    width: 28,
    height: 28
  } : (l = Math.max(l, 60), u = Math.max(u, 36), {
    width: l,
    height: u
  });
}
function OEr(r, e) {
  const a = new Set(),
    s = new Set();
  for (const _ of r.subgraphs) s.add(_.id), KUt(_, a, s);
  const l = zEr(r.subgraphs),
    u = new Map();
  u.set(null, []);
  const p = [];
  for (let _ = 0; _ < r.edges.length; _++) {
    const k = r.edges[_],
      x = l.get(k.source),
      C = l.get(k.target);
    x && x === C ? (u.has(x) || u.set(x, []), u.get(x).push({
      index: _,
      edge: k
    })) : !x && !C ? u.get(null).push({
      index: _,
      edge: k
    }) : p.push({
      index: _,
      edge: k,
      sourceSubgraph: x,
      targetSubgraph: C
    });
  }
  const m = r.subgraphs.some(_ => _.direction !== void 0),
    b = {
      id: "root",
      layoutOptions: {
        "elk.algorithm": "layered",
        "elk.direction": HUt(r.direction),
        "elk.spacing.nodeNode": String(e.nodeSpacing),
        "elk.layered.spacing.nodeNodeBetweenLayers": String(e.layerSpacing),
        "elk.spacing.edgeEdge": "12",
        "elk.layered.spacing.edgeEdgeBetweenLayers": "12",
        "elk.layered.spacing.edgeNodeBetweenLayers": "12",
        "elk.padding": `[top=${e.padding},left=${e.padding},bottom=${e.padding},right=${e.padding}]`,
        "elk.edgeRouting": "ORTHOGONAL",
        "elk.layered.nodePlacement.bk.fixedAlignment": "BALANCED",
        "elk.contentAlignment": "H_CENTER V_CENTER",
        "elk.layered.thoroughness": String($Q.thoroughness),
        "elk.layered.highDegreeNodes.treatment": "true",
        "elk.layered.highDegreeNodes.threshold": "8",
        "elk.layered.compaction.postCompaction.strategy": "LEFT_RIGHT_CONSTRAINT_LOCKING",
        "elk.layered.considerModelOrder.strategy": "NODES_AND_EDGES",
        "elk.layered.wrapping.strategy": "OFF",
        "elk.hierarchyHandling": m ? "SEPARATE" : "INCLUDE_CHILDREN"
      },
      children: [],
      edges: []
    },
    g = new Map();
  if (m) for (const {
    index: _,
    edge: k,
    sourceSubgraph: x,
    targetSubgraph: C
  } of p) {
    if (x) {
      const E = `${x}_out_${_}`;
      g.has(x) || g.set(x, []), g.get(x).push({
        portId: E,
        edgeIndex: _,
        direction: "outgoing",
        internalNodeId: k.source
      });
    }
    if (C) {
      const E = `${C}_in_${_}`;
      g.has(C) || g.set(C, []), g.get(C).push({
        portId: E,
        edgeIndex: _,
        direction: "incoming",
        internalNodeId: k.target
      });
    }
  }
  for (const [_, k] of r.nodes) if (!a.has(_) && !s.has(_)) {
    const x = VUt(_, k.label, k.shape);
    b.children.push({
      id: _,
      width: x.width,
      height: x.height,
      labels: [{
        text: k.label
      }]
    });
  }
  for (const _ of r.subgraphs) b.children.push(ZUt(_, r, e, u, g));
  for (const {
    index: _,
    edge: k
  } of u.get(null)) {
    const x = {
      id: `e${_}`,
      sources: [k.source],
      targets: [k.target]
    };
    if (k.label) {
      const C = _$(k.label, ks.edgeLabel, id.edgeLabel);
      x.labels = [{
        text: k.label,
        width: C.width + 8,
        height: C.height + 6,
        layoutOptions: {
          "elk.edgeLabels.inline": "true",
          "elk.edgeLabels.placement": "CENTER"
        }
      }];
    }
    b.edges.push(x);
  }
  for (const {
    index: _,
    edge: k,
    sourceSubgraph: x,
    targetSubgraph: C
  } of p) {
    const E = {
      id: `e${_}`,
      sources: m && x ? [`${x}_out_${_}`] : [k.source],
      targets: m && C ? [`${C}_in_${_}`] : [k.target]
    };
    if (k.label) {
      const A = _$(k.label, ks.edgeLabel, id.edgeLabel);
      E.labels = [{
        text: k.label,
        width: A.width + 8,
        height: A.height + 6,
        layoutOptions: {
          "elk.edgeLabels.inline": "true",
          "elk.edgeLabels.placement": "CENTER"
        }
      }];
    }
    b.edges.push(E);
  }
  return b;
}
function ZUt(r, e, a, s, l) {
  const u = {
    "elk.algorithm": "layered",
    "elk.padding": "[top=44,left=16,bottom=16,right=16]",
    "elk.edgeRouting": "ORTHOGONAL",
    "elk.contentAlignment": "H_CENTER V_CENTER",
    "elk.spacing.edgeEdge": "12",
    "elk.layered.spacing.edgeEdgeBetweenLayers": "12",
    "elk.layered.spacing.edgeNodeBetweenLayers": "12",
    "elk.layered.nodePlacement.bk.fixedAlignment": "BALANCED",
    "elk.layered.spacing.nodeNodeBetweenLayers": String(a.layerSpacing),
    "elk.spacing.nodeNode": String(a.nodeSpacing)
  };
  r.direction && (u["elk.direction"] = HUt(r.direction));
  const p = {
      id: r.id,
      layoutOptions: u,
      labels: r.label ? [{
        text: r.label
      }] : void 0,
      children: [],
      edges: []
    },
    m = l.get(r.id) ?? [];
  m.length > 0 && (p.ports = m.map(g => ({
    id: g.portId
  })));
  for (const g of r.nodeIds) {
    const _ = e.nodes.get(g);
    if (_) {
      const k = VUt(g, _.label, _.shape);
      p.children.push({
        id: g,
        width: k.width,
        height: k.height,
        labels: [{
          text: _.label
        }]
      });
    }
  }
  for (const g of r.children) p.children.push(ZUt(g, e, a, s, l));
  const b = s.get(r.id) ?? [];
  for (const {
    index: g,
    edge: _
  } of b) {
    const k = {
      id: `e${g}`,
      sources: [_.source],
      targets: [_.target]
    };
    if (_.label) {
      const x = _$(_.label, ks.edgeLabel, id.edgeLabel);
      k.labels = [{
        text: _.label,
        width: x.width + 8,
        height: x.height + 6,
        layoutOptions: {
          "elk.edgeLabels.inline": "true",
          "elk.edgeLabels.placement": "CENTER"
        }
      }];
    }
    p.edges.push(k);
  }
  for (const g of m) {
    const _ = `e${g.edgeIndex}_internal`,
      k = g.direction === "incoming" ? {
        id: _,
        sources: [g.portId],
        targets: [g.internalNodeId]
      } : {
        id: _,
        sources: [g.internalNodeId],
        targets: [g.portId]
      };
    p.edges.push(k);
  }
  return p;
}
function KUt(r, e, a) {
  for (const s of r.nodeIds) e.add(s);
  for (const s of r.children) a.add(s.id), KUt(s, e, a);
}
function zEr(r) {
  const e = new Map();
  function a(s) {
    for (const l of s.nodeIds) e.set(l, s.id);
    for (const l of s.children) a(l);
  }
  i(a, "traverse");
  for (const s of r) a(s);
  return e;
}
function XUt(r) {
  const e = [];
  for (const a of r) e.push({
    x: a.x,
    y: a.y,
    right: a.x + a.width,
    bottom: a.y + a.height
  }), e.push(...XUt(a.children));
  return e;
}
function BEr(r, e, a = !1) {
  const s = [],
    l = [],
    u = [],
    p = new Set();
  for (const E of e.subgraphs) eGt(E, p);
  eLe(r, e, p, s, u, 0, 0);
  const m = XUt(u),
    b = m.length > 0 ? {
      leftX: Math.min(...m.map(E => E.x)) - 20,
      rightX: Math.max(...m.map(E => E.right)) + 20
    } : void 0;
  qEr(r, e, l, 0, 0, b), HEr(s, l, e.direction), a && VEr(l, s, u, e.direction);
  const g = new Map(s.map(E => [E.id, E]));
  for (const E of l) {
    const A = g.get(E.source),
      $ = g.get(E.target);
    A && (E.points = GUt(E.points, A, !0)), $ && (E.points = GUt(E.points, $, !1));
  }
  let _ = r.width ?? 800,
    k = r.height ?? 600;
  const x = qP.width,
    C = $Q.padding;
  for (const E of l) {
    for (const A of E.points) _ = Math.max(_, A.x + x + C), k = Math.max(k, A.y + x + C);
    E.labelPosition && (_ = Math.max(_, E.labelPosition.x + 60 + C), k = Math.max(k, E.labelPosition.y + 20 + C));
  }
  return {
    width: _,
    height: k,
    nodes: s,
    edges: l,
    groups: u
  };
}
function eLe(r, e, a, s, l, u, p) {
  if (r.children) for (const m of r.children) {
    const b = (m.x ?? 0) + u,
      g = (m.y ?? 0) + p,
      _ = m.width ?? 0,
      k = m.height ?? 0;
    if (a.has(m.id)) {
      const x = [];
      eLe(m, e, a, s, x, b, g);
      const C = QUt(e.subgraphs, m.id);
      l.push({
        id: m.id,
        label: C?.label ?? "",
        x: b,
        y: g,
        width: _,
        height: k,
        children: x
      });
    } else {
      const x = e.nodes.get(m.id);
      if (x) {
        const C = GEr(m.id, e);
        s.push({
          id: m.id,
          label: x.label,
          shape: x.shape,
          x: b,
          y: g,
          width: _,
          height: k,
          inlineStyle: C
        });
      }
      m.children && m.children.length > 0 && eLe(m, e, a, s, l, b, g);
    }
  }
}
function YUt(r) {
  if (r.length === 0) return {
    x: 0,
    y: 0
  };
  if (r.length === 1) return r[0];
  let e = 0;
  for (let s = 1; s < r.length; s++) {
    const l = r[s].x - r[s - 1].x,
      u = r[s].y - r[s - 1].y;
    e += Math.sqrt(l * l + u * u);
  }
  let a = e / 2;
  for (let s = 1; s < r.length; s++) {
    const l = r[s].x - r[s - 1].x,
      u = r[s].y - r[s - 1].y,
      p = Math.sqrt(l * l + u * u);
    if (a <= p) {
      const m = a / p;
      return {
        x: r[s - 1].x + m * l,
        y: r[s - 1].y + m * u
      };
    }
    a -= p;
  }
  return r[r.length - 1];
}
function qEr(r, e, a, s, l, u) {
  const p = new Map();
  JUt(r, p, 0, 0);
  let m = 0;
  for (const [b, g] of p) {
    const _ = e.edges[b];
    if (!_) continue;
    const k = [];
    g.outgoing && g.outgoing.points.length > 0 && k.push(...g.outgoing.points), g.external && g.external.points.length > 0 && (k.length > 0 ? k.push(...g.external.points.slice(1)) : k.push(...g.external.points)), g.incoming && g.incoming.points.length > 0 && (k.length > 0 ? k.push(...g.incoming.points.slice(1)) : k.push(...g.incoming.points));
    let x;
    _.label && k.length >= 2 && (x = g.external?.labelPosition ?? YUt(k));
    const C = UEr(k, u, m);
    C !== k && m++, _.label && C !== k && C.length >= 2 && (x = YUt(C)), a.push({
      source: _.source,
      target: _.target,
      label: _.label,
      style: _.style,
      hasArrowStart: _.hasArrowStart,
      hasArrowEnd: _.hasArrowEnd,
      points: C,
      labelPosition: x,
      inlineStyle: WEr(b, e)
    });
  }
}
function UEr(r, e, a = 0) {
  if (r.length < 2) return r;
  let s = !1;
  for (let p = 1; p < r.length; p++) {
    const m = Math.abs(r[p].x - r[p - 1].x),
      b = Math.abs(r[p].y - r[p - 1].y);
    if (m > 1 && b > 1) {
      s = !0;
      break;
    }
  }
  if (!s) return r;
  const l = 12,
    u = [r[0]];
  for (let p = 1; p < r.length; p++) {
    const m = u[u.length - 1],
      b = r[p],
      g = Math.abs(b.x - m.x),
      _ = Math.abs(b.y - m.y);
    if (g > 1 && _ > 1) if (e) {
      const k = a % 2 === 0,
        x = Math.floor(a / 2) * l,
        C = k ? e.rightX + x : e.leftX - x;
      u.push({
        x: C,
        y: m.y
      }), u.push({
        x: C,
        y: b.y
      });
    } else {
      const k = (m.y + b.y) / 2;
      u.push({
        x: m.x,
        y: k
      }), u.push({
        x: b.x,
        y: k
      });
    }
    u.push(b);
  }
  return u;
}
function JUt(r, e, a, s) {
  if (r.edges) for (const l of r.edges) {
    const u = l.id.endsWith("_internal"),
      p = parseInt(l.id.substring(1), 10);
    if (isNaN(p)) continue;
    const m = [];
    if (l.sections && l.sections.length > 0) {
      const _ = l.sections[0];
      if (m.push({
        x: _.startPoint.x + a,
        y: _.startPoint.y + s
      }), _.bendPoints) for (const k of _.bendPoints) m.push({
        x: k.x + a,
        y: k.y + s
      });
      m.push({
        x: _.endPoint.x + a,
        y: _.endPoint.y + s
      });
    }
    let b;
    if (l.labels && l.labels.length > 0) {
      const _ = l.labels[0];
      _.x != null && _.y != null && (b = {
        x: _.x + (_.width ?? 0) / 2 + a,
        y: _.y + (_.height ?? 0) / 2 + s
      });
    }
    e.has(p) || e.set(p, {});
    const g = e.get(p);
    if (u) {
      const _ = l.sources?.[0] ?? "",
        k = l.targets?.[0] ?? "",
        x = _.includes("_in_") || _.includes("_out_"),
        C = k.includes("_in_") || k.includes("_out_");
      x ? g.incoming = {
        edgeIndex: p,
        isInternal: u,
        points: m,
        labelPosition: b
      } : C && (g.outgoing = {
        edgeIndex: p,
        isInternal: u,
        points: m,
        labelPosition: b
      });
    } else g.external = {
      edgeIndex: p,
      isInternal: u,
      points: m,
      labelPosition: b
    };
  }
  if (r.children) for (const l of r.children) JUt(l, e, a + (l.x ?? 0), s + (l.y ?? 0));
}
function QUt(r, e) {
  for (const a of r) {
    if (a.id === e) return a;
    const s = QUt(a.children, e);
    if (s) return s;
  }
}
function eGt(r, e) {
  e.add(r.id);
  for (const a of r.children) eGt(a, e);
}
function GEr(r, e) {
  let a;
  const s = e.classAssignments.get(r);
  if (s) {
    const u = e.classDefs.get(s);
    u && (a = {
      ...u
    });
  }
  const l = e.nodeStyles.get(r);
  return l && (a = a ? {
    ...a,
    ...l
  } : {
    ...l
  }), a;
}
function WEr(r, e) {
  let a;
  const s = e.linkStyles.get("default");
  s && (a = {
    ...s
  });
  const l = e.linkStyles.get(r);
  return l && (a = a ? {
    ...a,
    ...l
  } : {
    ...l
  }), a;
}
function HEr(r, e, a) {
  if (r.length === 0) return;
  const s = a === "LR" || a === "RL",
    l = new Set();
  for (const k of e) l.add(`${k.source}:${k.target}`), l.add(`${k.target}:${k.source}`);
  const u = $Q.layerSpacing * .6,
    p = [...r].sort((k, x) => s ? k.x - x.x : k.y - x.y),
    m = [];
  let b = [p[0]];
  for (let k = 1; k < p.length; k++) {
    const x = s ? p[k].x : p[k].y,
      C = s ? p[k - 1].x : p[k - 1].y,
      E = x - C,
      A = b.some($ => l.has(`${$.id}:${p[k].id}`));
    E <= u && !A ? b.push(p[k]) : (m.push(b), b = [p[k]]);
  }
  m.push(b);
  const g = new Map();
  for (const k of m) {
    if (k.length <= 1) continue;
    const x = k.map($ => s ? $.x : $.y),
      C = Math.min(...x),
      E = Math.max(...x);
    if (E - C <= 1) continue;
    const A = (C + E) / 2;
    for (const $ of k) {
      const I = s ? $.x : $.y,
        R = A - I;
      Math.abs(R) > .5 && (s ? $.x = A : $.y = A, g.set($.id, R));
    }
  }
  if (g.size === 0) return;
  const _ = new Map(r.map(k => [k.id, k]));
  for (const k of e) {
    if (k.points.length < 2) continue;
    const x = g.get(k.source),
      C = g.get(k.target);
    if (x != null) {
      const E = k.points[0];
      s ? (E.x += x, k.points.length > 1 && k.points[1].x === E.x - x && (k.points[1].x += x)) : (E.y += x, k.points.length > 1 && k.points[1].y === E.y - x && (k.points[1].y += x));
    }
    if (C != null) {
      const E = k.points[k.points.length - 1];
      if (s) {
        if (E.x += C, k.points.length > 1) {
          const A = k.points[k.points.length - 2];
          A.x === E.x - C && (A.x += C);
        }
      } else if (E.y += C, k.points.length > 1) {
        const A = k.points[k.points.length - 2];
        A.y === E.y - C && (A.y += C);
      }
    }
  }
}
function tLe(r, e, a) {
  const s = [];
  for (const l of a) r >= l.x && r <= l.x + l.width && e >= l.y && e <= l.y + l.height && (s.push(l), s.push(...tLe(r, e, l.children)));
  return s;
}
function Zge(r, e, a, s, l) {
  const p = l === "LR",
    m = l === "RL",
    b = l === "BT",
    g = p || m,
    _ = new Set(tLe(e, a, s).map(A => A.id)),
    E = tLe(g ? r : e, g ? a : r, s).find(A => !_.has(A.id));
  return E ? p ? E.x - 12 : m ? E.x + E.width + 12 : b ? E.y + E.height + 12 : E.y - 12 : r;
}
function VEr(r, e, a, s) {
  const l = new Map(e.map(x => [x.id, x])),
    u = new Set(),
    p = s === "LR",
    m = s === "RL",
    b = s === "BT",
    g = p || m,
    _ = new Map();
  for (const x of r) x.source !== x.target && (_.has(x.source) || _.set(x.source, []), _.get(x.source).push(x));
  for (const [x, C] of _) {
    if (C.length < 2) continue;
    const E = C[0].style;
    if (C.some(P => P.label || P.style !== E)) continue;
    const A = l.get(x);
    if (!A) continue;
    const $ = C.filter(P => {
      const j = l.get(P.target);
      return j ? p ? j.x > A.x + A.width : m ? j.x + j.width < A.x : b ? j.y + j.height < A.y : j.y > A.y + A.height : !1;
    });
    if ($.length < 2) continue;
    const I = $.map(P => ({
        edge: P,
        node: l.get(P.target)
      })),
      R = A.x + A.width / 2,
      M = A.y + A.height / 2;
    if (g) {
      const P = p ? A.x + A.width : A.x,
        j = M,
        L = p ? Math.min(...I.map(B => B.node.x)) : Math.max(...I.map(B => B.node.x + B.node.width));
      let z = P + (L - P) / 2;
      z = Zge(z, R, M, a, s);
      for (const {
        edge: B,
        node: F
      } of I) {
        const q = p ? F.x : F.x + F.width,
          H = F.y + F.height / 2;
        B.points = [{
          x: P,
          y: j
        }, {
          x: z,
          y: j
        }, {
          x: z,
          y: H
        }, {
          x: q,
          y: H
        }], u.add(B);
      }
    } else {
      const P = R,
        j = b ? A.y : A.y + A.height,
        L = b ? Math.max(...I.map(B => B.node.y + B.node.height)) : Math.min(...I.map(B => B.node.y));
      let z = j + (L - j) / 2;
      z = Zge(z, R, M, a, s);
      for (const {
        edge: B,
        node: F
      } of I) {
        const q = F.x + F.width / 2,
          H = b ? F.y + F.height : F.y;
        B.points = [{
          x: P,
          y: j
        }, {
          x: P,
          y: z
        }, {
          x: q,
          y: z
        }, {
          x: q,
          y: H
        }], u.add(B);
      }
    }
  }
  const k = new Map();
  for (const x of r) u.has(x) || x.source === x.target || (k.has(x.target) || k.set(x.target, []), k.get(x.target).push(x));
  for (const [x, C] of k) {
    if (C.length < 2) continue;
    const E = C[0].style;
    if (C.some(P => P.label || P.style !== E)) continue;
    const A = l.get(x);
    if (!A) continue;
    const $ = C.filter(P => {
      const j = l.get(P.source);
      return j ? p ? j.x + j.width < A.x : m ? j.x > A.x + A.width : b ? j.y > A.y + A.height : j.y + j.height < A.y : !1;
    });
    if ($.length < 2) continue;
    const I = $.map(P => ({
        edge: P,
        node: l.get(P.source)
      })),
      R = A.x + A.width / 2,
      M = A.y + A.height / 2;
    if (g) {
      const P = p ? A.x : A.x + A.width,
        j = M,
        L = p ? Math.max(...I.map(B => B.node.x + B.node.width)) : Math.min(...I.map(B => B.node.x));
      let z = L + (P - L) / 2;
      z = Zge(z, R, M, a, s);
      for (const {
        edge: B,
        node: F
      } of I) {
        const q = p ? F.x + F.width : F.x,
          H = F.y + F.height / 2;
        B.points = [{
          x: q,
          y: H
        }, {
          x: z,
          y: H
        }, {
          x: z,
          y: j
        }, {
          x: P,
          y: j
        }];
      }
    } else {
      const P = R,
        j = b ? A.y + A.height : A.y,
        L = b ? Math.min(...I.map(B => B.node.y)) : Math.max(...I.map(B => B.node.y + B.node.height));
      let z = L + (j - L) / 2;
      z = Zge(z, R, M, a, s);
      for (const {
        edge: B,
        node: F
      } of I) {
        const q = F.x + F.width / 2,
          H = b ? F.y : F.y + F.height;
        B.points = [{
          x: q,
          y: H
        }, {
          x: q,
          y: z
        }, {
          x: P,
          y: z
        }, {
          x: P,
          y: j
        }];
      }
    }
  }
}
function ZEr(r, e = {}) {
  const a = {
      ...$Q,
      ...e
    },
    s = OEr(r, a),
    l = Qje(s);
  return BEr(l, r, $Q.mergeEdges);
}