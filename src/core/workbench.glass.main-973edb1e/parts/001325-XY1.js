function XY1(t) {
  const {
      id: e,
      x: n,
      y: i,
      width: r,
      height: s,
      headerHeight: o,
      rowHeight: a,
      label: l,
      attributes: c
    } = t,
    u = [];
  u.push(`<g class="entity" data-id="${dgi(e)}" data-label="${dgi(l)}">`), u.push(`  <rect x="${n}" y="${i}" width="${r}" height="${s}" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="${gF.outerBox}" />`), u.push(`  <rect x="${n}" y="${i}" width="${r}" height="${o}" rx="0" ry="0" fill="var(--_group-hdr)" stroke="var(--_node-stroke)" stroke-width="${gF.outerBox}" />`), u.push("  " + nae(l, n + r / 2, i + o / 2, GS.nodeLabel, `text-anchor="middle" font-size="${GS.nodeLabel}" font-weight="700" fill="var(--_text)"`));
  const d = i + o;
  u.push(`  <line x1="${n}" y1="${d}" x2="${n + r}" y2="${d}" stroke="var(--_node-stroke)" stroke-width="${gF.innerBox}" />`);
  for (let h = 0; h < c.length; h++) {
    const p = c[h],
      f = d + h * a + a / 2;
    u.push("  " + QY1(p, n, f, r).replace(/\n/g, `
  `));
  }
  return c.length === 0 && u.push(`  <text x="${n + r / 2}" y="${d + a / 2}" text-anchor="middle" dy="${xne}" font-size="${qWe.attrSize}" fill="var(--_text-faint)" font-style="italic">(no attributes)</text>`), u.push("</g>"), u.join(`
`);
}
function QY1(t, e, n, i) {
  const r = [],
    s = t.comment && t.comment.length > 0;
  if (s) {
    const c = t.comment.replace(/<br\s*\/?>/gi, `
`);
    r.push(`<g><title>${P9r(c)}</title>`);
  }
  let o = 0;
  if (t.keys.length > 0) {
    const c = t.keys.join(",");
    o = rae(c, qWe.keySize, qWe.keyWeight) + 8, r.push(`<rect x="${e + 6}" y="${n - 7}" width="${o}" height="14" rx="2" ry="2" fill="var(--_key-badge)" />`), r.push(`<text x="${e + 6 + o / 2}" y="${n}" text-anchor="middle" dy="${xne}" font-size="${qWe.keySize}" font-weight="${qWe.keyWeight}" fill="var(--_text-sec)">${t.keys.join(",")}</text>`);
  }
  const a = e + 8 + (o > 0 ? o + 6 : 0);
  r.push(`<text x="${a}" y="${n}" class="mono" dy="${xne}" font-size="${qWe.attrSize}" font-weight="${qWe.attrWeight}"><tspan fill="var(--_text-muted)">${P9r(t.type)}</tspan></text>`);
  const l = e + i - 8;
  return r.push(`<text x="${l}" y="${n}" class="mono" text-anchor="end" dy="${xne}" font-size="${qWe.attrSize}" font-weight="${qWe.attrWeight}"><tspan fill="var(--_text-sec)">${P9r(t.name)}</tspan></text>`), s && r.push("</g>"), r.join(`
`);
}
function ZY1(t) {
  if (t.points.length < 2) return "";
  const e = t.points.map(s => `${s.x},${s.y}`).join(" "),
    n = t.identifying ? "" : ' stroke-dasharray="6 4"',
    i = t.label ? ` data-label="${dgi(t.label)}"` : "";
  return `<polyline ${['class="er-relationship"', `data-entity1="${dgi(t.entity1)}"`, `data-entity2="${dgi(t.entity2)}"`, `data-cardinality1="${t.cardinality1}"`, `data-cardinality2="${t.cardinality2}"`, `data-identifying="${t.identifying}"`].join(" ")}${i} points="${e}" fill="none" stroke="var(--_line)" stroke-width="${gF.connector}"${n} />`;
}
function JY1(t) {
  if (!t.label || t.points.length < 2) return "";
  const e = tX1(t.points),
    n = Ukt(t.label, GS.edgeLabel, AD.edgeLabel),
    i = n.width + 8,
    r = n.height + 6;
  return `<rect x="${e.x - i / 2}" y="${e.y - r / 2}" width="${i}" height="${r}" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="0.5" />
${nae(t.label, e.x, e.y, GS.edgeLabel, `text-anchor="middle" font-size="${GS.edgeLabel}" font-weight="${AD.edgeLabel}" fill="var(--_text-muted)"`)}`;
}
function eX1(t) {
  if (t.points.length < 2) return "";
  const e = [],
    n = t.points[0],
    i = t.points[1];
  e.push(tXh(n, i, t.cardinality1));
  const r = t.points[t.points.length - 1],
    s = t.points[t.points.length - 2];
  return e.push(tXh(r, s, t.cardinality2)), e.join(`
`);
}
function tXh(t, e, n) {
  const i = [],
    r = gF.connector + .25,
    s = t.x - e.x,
    o = t.y - e.y,
    a = Math.sqrt(s * s + o * o);
  if (a === 0) return "";
  const l = s / a,
    c = o / a,
    u = -c,
    d = l,
    h = t.x - l * 4,
    p = t.y - c * 4,
    f = t.x - l * 16,
    g = t.y - c * 16,
    _ = n === "one" || n === "zero-one",
    b = n === "many" || n === "zero-many",
    y = n === "zero-one" || n === "zero-many";
  if (_) {
    i.push(`<line x1="${h + u * 6}" y1="${p + d * 6}" x2="${h - u * 6}" y2="${p - d * 6}" stroke="var(--_line)" stroke-width="${r}" />`);
    const k = h - l * 4,
      w = p - c * 4;
    i.push(`<line x1="${k + u * 6}" y1="${w + d * 6}" x2="${k - u * 6}" y2="${w - d * 6}" stroke="var(--_line)" stroke-width="${r}" />`);
  }
  if (b) {
    const k = h,
      w = p;
    i.push(`<line x1="${k + u * 7}" y1="${w + d * 7}" x2="${f}" y2="${g}" stroke="var(--_line)" stroke-width="${r}" />`), i.push(`<line x1="${k}" y1="${w}" x2="${f}" y2="${g}" stroke="var(--_line)" stroke-width="${r}" />`), i.push(`<line x1="${k - u * 7}" y1="${w - d * 7}" x2="${f}" y2="${g}" stroke="var(--_line)" stroke-width="${r}" />`);
  }
  if (y) {
    const S = b ? 20 : 12,
      k = t.x - l * S,
      w = t.y - c * S;
    i.push(`<circle cx="${k}" cy="${w}" r="4" fill="var(--bg)" stroke="var(--_line)" stroke-width="${r}" />`);
  }
  return i.join(`
`);
}
function tX1(t) {
  if (t.length === 0) return {
    x: 0,
    y: 0
  };
  if (t.length === 1) return t[0];
  let e = 0;
  for (let r = 1; r < t.length; r++) {
    const s = t[r].x - t[r - 1].x,
      o = t[r].y - t[r - 1].y;
    e += Math.sqrt(s * s + o * o);
  }
  if (e === 0) return t[0];
  const n = e / 2;
  let i = 0;
  for (let r = 1; r < t.length; r++) {
    const s = t[r].x - t[r - 1].x,
      o = t[r].y - t[r - 1].y,
      a = Math.sqrt(s * s + o * o);
    if (i + a >= n) {
      const l = a > 0 ? (n - i) / a : 0;
      return {
        x: t[r - 1].x + s * l,
        y: t[r - 1].y + o * l
      };
    }
    i += a;
  }
  return t[t.length - 1];
}
function dgi(t) {
  return t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function nX1(t, e = {}) {
  return t.horizontal ? rX1(t) : iX1(t);
}
function iX1(t) {
  const e = !!t.title,
    n = !!t.xAxis.title,
    i = !!t.yAxis.title,
    r = t.series.length > 1,
    s = t.yAxis.range,
    o = nXh(s.min, s.max),
    a = Math.max(...o.map(K => rae(x9r(K), __.axisLabelFontSize, __.axisLabelFontWeight)), __.yLabelWidth),
    l = __.padding + (e ? __.titleHeight : 0) + (r ? __.legendHeight : 0),
    c = __.padding + __.xLabelHeight + (n ? __.axisTitlePad : 0),
    u = __.padding + a + __.yLabelGap + (i ? __.axisTitlePad : 0),
    d = __.padding,
    h = __.plotWidth,
    p = __.plotHeight,
    f = u + h + d,
    g = l + p + c,
    _ = {
      x: u,
      y: l,
      width: h,
      height: p
    },
    b = X1a(t),
    y = K => u + (K + .5) * (h / b),
    S = h / b,
    k = K => {
      const G = (K - s.min) / (s.max - s.min || 1);
      return l + p - G * p;
    },
    w = sX1(t, y, l + p, S),
    T = o.map(K => ({
      label: x9r(K),
      x: u,
      y: k(K),
      tx: u - __.tickLength,
      ty: k(K),
      labelX: u - __.yLabelGap,
      labelY: k(K),
      textAnchor: "end"
    })),
    I = o.map(K => ({
      x1: u,
      y1: k(K),
      x2: u + h,
      y2: k(K)
    })),
    A = Q1a(t, b),
    P = t.series.map((K, G) => G),
    M = oX1(t, y, k, S, s.min, A, P),
    N = aX1(t, y, k, A, P),
    O = __.padding + (e ? __.titleHeight : 0) + __.legendHeight / 2,
    U = r ? iXh(t, f / 2, O, P) : [],
    j = {
      x1: u,
      y1: l + p,
      x2: u + h,
      y2: l + p
    },
    $ = {
      x1: u,
      y1: l,
      x2: u,
      y2: l + p
    },
    H = {
      ticks: w,
      line: j,
      ...(n ? {
        title: {
          text: t.xAxis.title,
          x: u + h / 2,
          y: g - __.padding
        }
      } : {})
    },
    W = {
      ticks: T,
      line: $,
      ...(i ? {
        title: {
          text: t.yAxis.title,
          x: __.padding + 4,
          y: l + p / 2,
          rotate: -90
        }
      } : {})
    },
    z = e ? {
      text: t.title,
      x: f / 2,
      y: __.padding + __.titleFontSize
    } : void 0;
  return {
    width: f,
    height: g,
    title: z,
    xAxis: H,
    yAxis: W,
    plotArea: _,
    bars: M,
    lines: N,
    gridLines: I,
    legend: U
  };
}
function rX1(t) {
  const e = !!t.title,
    n = !!t.xAxis.title,
    i = !!t.yAxis.title,
    r = t.series.length > 1,
    s = t.yAxis.range,
    o = nXh(s.min, s.max),
    a = X1a(t),
    l = Q1a(t, a),
    c = Math.max(...l.map(X => rae(X, __.axisLabelFontSize, __.axisLabelFontWeight)), 40),
    u = __.padding + (e ? __.titleHeight : 0) + (r ? __.legendHeight : 0),
    d = __.padding + __.xLabelHeight + (i ? __.axisTitlePad : 0),
    h = __.padding + c + __.yLabelGap + (n ? __.axisTitlePad : 0),
    p = __.padding,
    f = __.plotWidth,
    g = __.plotHeight,
    _ = h + f + p,
    b = u + g + d,
    y = {
      x: h,
      y: u,
      width: f,
      height: g
    },
    S = X => {
      const ee = (X - s.min) / (s.max - s.min || 1);
      return h + ee * f;
    },
    k = g / a,
    w = X => u + (X + .5) * k,
    T = o.map(X => ({
      label: x9r(X),
      x: S(X),
      y: u + g,
      tx: S(X),
      ty: u + g + __.tickLength,
      labelX: S(X),
      labelY: u + g + 18,
      textAnchor: "middle"
    })),
    I = l.map((X, ee) => ({
      label: X,
      x: h,
      y: w(ee),
      tx: h - __.tickLength,
      ty: w(ee),
      labelX: h - __.yLabelGap,
      labelY: w(ee),
      textAnchor: "end"
    })),
    A = o.map(X => ({
      x1: S(X),
      y1: u,
      x2: S(X),
      y2: u + g
    })),
    P = t.series.map((X, ee) => ee),
    N = t.series.filter(X => X.type === "bar").length,
    O = [];
  if (N > 0) {
    const X = k * (1 - __.barPadRatio),
      ee = N > 1 ? (X - (N - 1) * __.barGroupGap) / N : X,
      te = Math.min(ee, __.maxBarWidth),
      ie = N > 1 ? te * N + __.barGroupGap * (N - 1) : te;
    let re = 0,
      se = 0;
    for (const oe of t.series) {
      if (oe.type !== "bar") {
        se++;
        continue;
      }
      for (let le = 0; le < oe.data.length; le++) {
        const de = w(le) - ie / 2 + re * (te + __.barGroupGap),
          ue = S(Math.max(oe.data[le], s.min)),
          pe = S(Math.max(0, s.min));
        O.push({
          x: Math.min(pe, ue),
          y: de,
          width: Math.abs(ue - pe),
          height: te,
          value: oe.data[le],
          label: l[le],
          seriesIndex: re,
          colorIndex: P[se]
        });
      }
      re++, se++;
    }
  }
  const U = [];
  let j = 0,
    $ = 0;
  for (const X of t.series) {
    if (X.type !== "line") {
      $++;
      continue;
    }
    const ee = X.data.map((te, ie) => ({
      x: S(te),
      y: w(ie),
      value: te,
      label: l[ie]
    }));
    U.push({
      points: ee,
      seriesIndex: j,
      colorIndex: P[$]
    }), j++, $++;
  }
  const H = {
      x1: h,
      y1: u + g,
      x2: h + f,
      y2: u + g
    },
    W = {
      x1: h,
      y1: u,
      x2: h,
      y2: u + g
    },
    z = {
      ticks: T,
      line: H,
      ...(i ? {
        title: {
          text: t.yAxis.title,
          x: h + f / 2,
          y: b - __.padding
        }
      } : {})
    },
    K = {
      ticks: I,
      line: W,
      ...(n ? {
        title: {
          text: t.xAxis.title,
          x: __.padding + 4,
          y: u + g / 2,
          rotate: -90
        }
      } : {})
    },
    G = e ? {
      text: t.title,
      x: _ / 2,
      y: __.padding + __.titleFontSize
    } : void 0,
    Y = __.padding + (e ? __.titleHeight : 0) + __.legendHeight / 2,
    Q = r ? iXh(t, _ / 2, Y, P) : [];
  return {
    width: _,
    height: b,
    horizontal: !0,
    title: G,
    xAxis: z,
    yAxis: K,
    plotArea: y,
    bars: O,
    lines: U,
    gridLines: A,
    legend: Q
  };
}
function X1a(t) {
  if (t.xAxis.categories) return t.xAxis.categories.length;
  for (const e of t.series) if (e.data.length > 0) return e.data.length;
  return 1;
}
function Q1a(t, e) {
  if (t.xAxis.categories) return t.xAxis.categories;
  if (t.xAxis.range) {
    const {
        min: n,
        max: i
      } = t.xAxis.range,
      r = e > 1 ? (i - n) / (e - 1) : 0;
    return Array.from({
      length: e
    }, (s, o) => x9r(n + r * o));
  }
  return Array.from({
    length: e
  }, (n, i) => String(i + 1));
}
function sX1(t, e, n, i) {
  const r = X1a(t);
  return Q1a(t, r).map((o, a) => ({
    label: o,
    x: e(a),
    y: n,
    tx: e(a),
    ty: n + __.tickLength,
    labelX: e(a),
    labelY: n + 18,
    textAnchor: "middle"
  }));
}
function oX1(t, e, n, i, r, s, o) {
  const l = t.series.filter(_ => _.type === "bar").length;
  if (l === 0) return [];
  const c = i * (1 - __.barPadRatio),
    u = l > 1 ? (c - (l - 1) * __.barGroupGap) / l : c,
    d = Math.min(u, __.maxBarWidth),
    h = l > 1 ? d * l + __.barGroupGap * (l - 1) : d,
    p = [];
  let f = 0,
    g = 0;
  for (const _ of t.series) {
    if (_.type !== "bar") {
      g++;
      continue;
    }
    for (let b = 0; b < _.data.length; b++) {
      const k = e(b) - h / 2 + f * (d + __.barGroupGap),
        w = n(_.data[b]),
        T = n(Math.max(0, r));
      p.push({
        x: k,
        y: Math.min(w, T),
        width: d,
        height: Math.abs(T - w),
        value: _.data[b],
        label: s[b],
        seriesIndex: f,
        colorIndex: o[g]
      });
    }
    f++, g++;
  }
  return p;
}
function aX1(t, e, n, i, r) {
  const s = [];
  let o = 0,
    a = 0;
  for (const l of t.series) {
    if (l.type !== "line") {
      a++;
      continue;
    }
    const c = l.data.map((u, d) => ({
      x: e(d),
      y: n(u),
      value: u,
      label: i[d]
    }));
    s.push({
      points: c,
      seriesIndex: o,
      colorIndex: r[a]
    }), o++, a++;
  }
  return s;
}
function nXh(t, e) {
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
function x9r(t) {
  return Number.isInteger(t) ? String(t) : t.toFixed(Math.abs(t) < 10 ? 1 : 0);
}
function iXh(t, e, n, i) {
  const r = [];
  let s = 0,
    o = 0;
  for (let u = 0; u < t.series.length; u++) {
    const d = t.series[u],
      h = d.type === "bar" ? `Bar ${s + 1}` : `Line ${o + 1}`;
    r.push({
      label: h,
      x: 0,
      y: n,
      type: d.type,
      seriesIndex: d.type === "bar" ? s : o,
      colorIndex: i[u]
    }), d.type === "bar" ? s++ : o++;
  }
  const a = r.map(u => {
      const d = rae(u.label, __.legendFontSize, __.legendFontWeight);
      return __.legendSwatchW + __.legendGap + d;
    }),
    l = a.reduce((u, d) => u + d, 0) + (r.length - 1) * __.legendItemGap;
  let c = e - l / 2;
  for (let u = 0; u < r.length; u++) r[u].x = c, c += a[u] + __.legendItemGap;
  return r;
}
function lX1(t, e, n = "Inter", i = !1, r = !1) {
  const s = [],
    o = Math.max(0, ...t.bars.map(P => P.colorIndex), ...t.lines.map(P => P.colorIndex)),
    a = igi(t.width, t.height, e, i).replace("<svg ", `<svg data-xychart-colors="${o}" `);
  s.push(a), s.push(ngi(n, !1));
  const l = Math.max(...t.lines.map(P => P.points.length), 0),
    c = l > 0 && l <= 12,
    {
      style: u,
      defs: d
    } = cX1(t, r, c, e.accent, e.bg);
  s.push(u), d && s.push(d);
  const {
      plotArea: h
    } = t,
    p = t.xAxis.ticks.map(P => P.x),
    f = t.horizontal ? t.yAxis.ticks.map(P => P.y) : t.gridLines.map(P => P.y1),
    g = p.length > 1 ? Math.abs(p[1] - p[0]) : h.width / 6,
    _ = f.length > 1 ? Math.abs(f[1] - f[0]) : h.height / 6,
    b = g / Math.max(1, Math.round(g / 20)),
    y = _ / Math.max(1, Math.round(_ / 20)),
    S = p[0] ?? h.x,
    k = f[0] ?? h.y,
    w = S - Math.ceil((S - h.x) / b) * b,
    T = k - Math.ceil((k - h.y) / y) * y;
  for (let P = T; P <= h.y + h.height + .5; P += y) for (let M = w; M <= h.x + h.width + .5; M += b) s.push(`<circle cx="${fd(M)}" cy="${fd(P)}" r="1.5" class="xychart-grid"/>`);
  const I = [];
  for (const P of t.bars) {
    const M = ` data-value="${P.value}"${P.label ? ` data-label="${Ine(P.label)}"` : ""}`,
      N = t.horizontal ? dX1(P.x, P.y, P.width, P.height, SB.barRadius) : uX1(P.x, P.y, P.width, P.height, SB.barRadius);
    if (s.push(`<path d="${N}" class="xychart-bar xychart-color-${P.colorIndex}"${M}/>`), r) {
      const O = Z1a(P.value),
        U = P.label ? `${P.label}: ${O}` : O,
        j = rXh(P.x + P.width / 2, P.y, O);
      I.push(`<g class="xychart-bar-group"><rect x="${fd(P.x)}" y="${fd(P.y)}" width="${fd(P.width)}" height="${fd(P.height)}" fill="transparent"/><title>${Ine(U)}</title>` + j + "</g>");
    }
  }
  for (const P of t.lines) {
    if (P.points.length === 0) continue;
    const M = hX1(P.points);
    s.push(`<path d="${M}" class="xychart-line-shadow xychart-color-${P.colorIndex}" transform="translate(0,2)"/>`), s.push(`<path d="${M}" class="xychart-line xychart-color-${P.colorIndex}"/>`);
  }
  const A = [];
  if (r || c) {
    const P = new Map();
    for (const N of t.legend) N.type === "line" && P.set(N.seriesIndex, N.label);
    const M = new Map();
    for (const N of t.lines) for (const O of N.points) {
      const U = fd(O.x);
      M.has(U) || M.set(U, []), M.get(U).push({
        x: O.x,
        y: O.y,
        value: O.value,
        label: O.label,
        seriesIndex: N.seriesIndex,
        colorIndex: N.colorIndex
      });
    }
    for (const N of M.values()) {
      const O = N[0].x,
        U = N[0].label || "";
      if (r && N.length > 1) {
        const j = Math.min(...N.map(X => X.y)),
          $ = Math.max(...N.map(X => X.y)),
          H = SB.dotRadius * 3,
          W = `<rect x="${fd(O - H)}" y="${fd(j - H)}" width="${fd(H * 2)}" height="${fd($ - j + H * 2)}" fill="transparent" class="xychart-hit"/>`,
          z = N.map(X => ({
            text: Z1a(X.value),
            legendLabel: P.get(X.seriesIndex) || `Line ${X.seriesIndex + 1}`
          })),
          K = pX1(O, j - SB.dotRadius, U, z),
          G = z.map(X => X.text),
          Y = U ? `${U}: ${G.join(" \xB7 ")}` : G.join(" \xB7 ");
        let Q = `<g class="xychart-dot-group">${W}`;
        for (const X of N) {
          const ee = ` data-value="${X.value}"${X.label ? ` data-label="${Ine(X.label)}"` : ""}`;
          Q += `<circle cx="${fd(X.x)}" cy="${fd(X.y)}" r="${SB.dotRadius}" class="xychart-dot xychart-color-${X.colorIndex}"${ee}/>`;
        }
        Q += `<title>${Ine(Y)}</title>${K}</g>`, A.push(Q);
      } else if (r) {
        const j = N[0],
          $ = ` data-value="${j.value}"${j.label ? ` data-label="${Ine(j.label)}"` : ""}`,
          H = Z1a(j.value),
          W = j.label ? `${j.label}: ${H}` : H,
          z = rXh(O, j.y - SB.dotRadius, H),
          K = c ? `<circle cx="${fd(O)}" cy="${fd(j.y)}" r="${SB.dotRadius * 3}" fill="transparent" class="xychart-hit"/>` : "";
        A.push(`<g class="xychart-dot-group">${K}<circle cx="${fd(j.x)}" cy="${fd(j.y)}" r="${SB.dotRadius}" class="xychart-dot xychart-color-${j.colorIndex}"${$}/><title>${Ine(W)}</title>${z}</g>`);
      } else for (const j of N) {
        const $ = ` data-value="${j.value}"${j.label ? ` data-label="${Ine(j.label)}"` : ""}`;
        s.push(`<circle cx="${fd(j.x)}" cy="${fd(j.y)}" r="${SB.dotRadius}" class="xychart-dot xychart-color-${j.colorIndex}"${$}/>`);
      }
    }
  }
  for (const P of t.xAxis.ticks) s.push(`<text x="${P.labelX}" y="${P.labelY}" text-anchor="${P.textAnchor}" font-size="${SB.labelSize}" font-weight="${SB.labelWeight}" dy="${xne}" class="xychart-label">${Ine(P.label)}</text>`);
  for (const P of t.yAxis.ticks) s.push(`<text x="${P.labelX}" y="${P.labelY}" text-anchor="${P.textAnchor}" font-size="${SB.labelSize}" font-weight="${SB.labelWeight}" dy="${xne}" class="xychart-label">${Ine(P.label)}</text>`);
  if (t.xAxis.title) {
    const P = t.xAxis.title,
      M = P.rotate ? ` transform="rotate(${P.rotate},${P.x},${P.y})"` : "";
    s.push(`<text x="${P.x}" y="${P.y}" text-anchor="middle"${M} font-size="${SB.axisTitleSize}" font-weight="${SB.axisTitleWeight}" dy="${xne}" class="xychart-axis-title">${Ine(P.text)}</text>`);
  }
  if (t.yAxis.title) {
    const P = t.yAxis.title,
      M = P.rotate ? ` transform="rotate(${P.rotate},${P.x},${P.y})"` : "";
    s.push(`<text x="${P.x}" y="${P.y}" text-anchor="middle"${M} font-size="${SB.axisTitleSize}" font-weight="${SB.axisTitleWeight}" dy="${xne}" class="xychart-axis-title">${Ine(P.text)}</text>`);
  }
  t.title && s.push(`<text x="${t.title.x}" y="${t.title.y}" text-anchor="middle" font-size="${SB.titleSize}" font-weight="${SB.titleWeight}" dy="${xne}" class="xychart-title">${Ine(t.title.text)}</text>`);
  for (const P of t.legend) {
    if (P.type === "bar") s.push(`<rect x="${P.x}" y="${P.y - 14 / 2}" width="14" height="14" rx="3" class="xychart-bar xychart-color-${P.colorIndex}"/>`);else {
      const U = P.y;
      s.push(`<line x1="${P.x}" y1="${U}" x2="${P.x + 14}" y2="${U}" stroke-width="${SB.lineWidth}" stroke-linecap="round" class="xychart-legend-line xychart-color-${P.colorIndex}"/>`);
    }
    s.push(`<text x="${P.x + 14 + 6}" y="${P.y}" text-anchor="start" font-size="${SB.legendSize}" font-weight="${SB.legendWeight}" dy="${xne}" class="xychart-label">${Ine(P.label)}</text>`);
  }
  for (const P of I) s.push(P);
  for (const P of A) s.push(P);
  return s.push("</svg>"), s.join(`
`);
}
function cX1(t, e, n, i, r) {
  const s = i ?? mgi,
    o = new Set();
  for (const h of t.bars) o.add(h.colorIndex);
  for (const h of t.lines) o.add(h.colorIndex);
  const a = [];
  for (const h of [...o].sort((p, f) => p - f)) {
    const p = h === 0 ? `var(--accent, ${mgi})` : TYh(h, s, r);
    a.push(`    --xychart-color-${h}: ${p};`), a.push(`    --xychart-bar-fill-${h}: color-mix(in srgb, var(--bg) 75%, var(--xychart-color-${h}) 25%);`);
  }
  const l = [];
  for (const h of [...o].sort((p, f) => p - f)) {
    const p = `var(--xychart-color-${h})`;
    l.push(`  .xychart-bar.xychart-color-${h} { stroke: ${p}; fill: var(--xychart-bar-fill-${h}); }`), l.push(`  path.xychart-color-${h}, line.xychart-color-${h} { stroke: ${p}; }`), l.push(`  circle.xychart-color-${h} { fill: ${p}; }`);
  }
  const c = e ? `
  .xychart-tip { opacity: 0; pointer-events: none; }
  .xychart-tip-bg { fill: var(--_text); filter: drop-shadow(0 1px 3px color-mix(in srgb, var(--fg) 20%, transparent)); }
  .xychart-tip-text { fill: var(--bg); font-size: ${Y3.fontSize}px; font-weight: ${Y3.fontWeight}; }
  .xychart-tip-ptr { fill: var(--_text); }
  .xychart-bar-group:hover .xychart-tip,
  .xychart-dot-group:hover .xychart-tip { opacity: 1; }` : "",
    u = a.length > 0 ? `
  svg {
${a.join(`
`)}
  }` : "";
  return {
    style: `<style>
  .xychart-grid { fill: var(--_inner-stroke); stroke: none; opacity: 0.65; }
  .xychart-bar { stroke-width: 1.5; }
  .xychart-line { fill: none; stroke-width: ${SB.lineWidth}; stroke-linecap: round; stroke-linejoin: round; }
  .xychart-line-shadow { fill: none; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; opacity: 0.12; }
  .xychart-dot { stroke: var(--bg); stroke-width: 2; }
  .xychart-label { fill: var(--_text-muted); }
  .xychart-axis-title { fill: var(--_text-sec); }
  .xychart-title { fill: var(--_text); }${u}
${l.join(`
`)}${c}
</style>`,
    defs: ""
  };
}
function uX1(t, e, n, i, r) {
  const s = Math.min(r, n / 2, i / 2);
  return s <= 0 ? `M${fd(t)},${fd(e)} h${fd(n)} v${fd(i)} h${fd(-n)} Z` : [`M${fd(t)},${fd(e + s)}`, `Q${fd(t)},${fd(e)} ${fd(t + s)},${fd(e)}`, `L${fd(t + n - s)},${fd(e)}`, `Q${fd(t + n)},${fd(e)} ${fd(t + n)},${fd(e + s)}`, `L${fd(t + n)},${fd(e + i - s)}`, `Q${fd(t + n)},${fd(e + i)} ${fd(t + n - s)},${fd(e + i)}`, `L${fd(t + s)},${fd(e + i)}`, `Q${fd(t)},${fd(e + i)} ${fd(t)},${fd(e + i - s)}`, "Z"].join(" ");
}
function dX1(t, e, n, i, r) {
  const s = Math.min(r, n / 2, i / 2);
  return s <= 0 ? `M${fd(t)},${fd(e)} h${fd(n)} v${fd(i)} h${fd(-n)} Z` : [`M${fd(t + s)},${fd(e)}`, `L${fd(t + n - s)},${fd(e)}`, `Q${fd(t + n)},${fd(e)} ${fd(t + n)},${fd(e + s)}`, `L${fd(t + n)},${fd(e + i - s)}`, `Q${fd(t + n)},${fd(e + i)} ${fd(t + n - s)},${fd(e + i)}`, `L${fd(t + s)},${fd(e + i)}`, `Q${fd(t)},${fd(e + i)} ${fd(t)},${fd(e + i - s)}`, `L${fd(t)},${fd(e + s)}`, `Q${fd(t)},${fd(e)} ${fd(t + s)},${fd(e)}`, "Z"].join(" ");
}
function hX1(t) {
  if (t.length === 0) return "";
  if (t.length === 1) return `M${fd(t[0].x)},${fd(t[0].y)}`;
  if (t.length === 2) return `M${fd(t[0].x)},${fd(t[0].y)} L${fd(t[1].x)},${fd(t[1].y)}`;
  const e = t.length,
    n = [],
    i = [];
  for (let a = 0; a < e - 1; a++) n.push(t[a + 1].x - t[a].x), i.push(n[a] === 0 ? 0 : (t[a + 1].y - t[a].y) / n[a]);
  const r = new Array(e).fill(0);
  if (e > 2) {
    const a = new Array(e).fill(0),
      l = new Array(e).fill(0);
    for (let c = 1; c < e - 1; c++) {
      const u = 2 * (n[c - 1] + n[c]),
        d = 3 * (i[c] - i[c - 1]);
      if (c === 1) a[c] = n[c] / u, l[c] = d / u;else {
        const h = u - n[c - 1] * a[c - 1];
        a[c] = n[c] / h, l[c] = (d - n[c - 1] * l[c - 1]) / h;
      }
    }
    for (let c = e - 2; c >= 1; c--) r[c] = l[c] - a[c] * r[c + 1];
  }
  const s = new Array(e).fill(0);
  for (let a = 0; a < e - 1; a++) s[a] = i[a] - n[a] * (2 * r[a] + r[a + 1]) / 3;
  s[e - 1] = i[e - 2] + n[e - 2] * r[e - 2] / 3;
  let o = `M${fd(t[0].x)},${fd(t[0].y)}`;
  for (let a = 0; a < e - 1; a++) {
    const l = n[a] / 3,
      c = t[a].x + l,
      u = t[a].y + s[a] * l,
      d = t[a + 1].x - l,
      h = t[a + 1].y - s[a + 1] * l;
    o += ` C${fd(c)},${fd(u)} ${fd(d)},${fd(h)} ${fd(t[a + 1].x)},${fd(t[a + 1].y)}`;
  }
  return o;
}
function pX1(t, e, n, i) {
  const a = rae(n, Y3.fontSize, 600),
    l = Math.max(...i.map(w => {
      const T = rae(w.legendLabel, Y3.fontSize, Y3.fontWeight),
        I = rae(w.text, Y3.fontSize, Y3.fontWeight);
      return T + 10 + I;
    })),
    c = Math.max(a, l) + Y3.padX * 2,
    u = 26 + i.length * 20 + 6,
    d = Math.max(Y3.minY, e - Y3.offsetY - u - Y3.pointerSize),
    h = t - c / 2,
    p = t,
    f = d + u,
    g = Y3.pointerSize,
    _ = `<polygon points="${fd(p - g)},${fd(f)} ${fd(p + g)},${fd(f)} ${fd(p)},${fd(f + g)}" class="xychart-tip xychart-tip-ptr"/>`;
  let b = `<rect x="${fd(h)}" y="${fd(d)}" width="${fd(c)}" height="${u}" rx="${Y3.rx}" class="xychart-tip xychart-tip-bg"/>`;
  b += _;
  let y = d + 6 + 20 / 2;
  b += `<text x="${fd(t)}" y="${fd(y)}" text-anchor="middle" font-weight="600" font-size="${Y3.fontSize}" dy="${xne}" class="xychart-tip xychart-tip-text">${Ine(n)}</text>`;
  const S = h + Y3.padX,
    k = h + c - Y3.padX;
  for (const w of i) y += 20, b += `<text x="${fd(S)}" y="${fd(y)}" text-anchor="start" font-size="${Y3.fontSize}" font-weight="${Y3.fontWeight}" dy="${xne}" class="xychart-tip xychart-tip-text">${Ine(w.legendLabel)}</text>`, b += `<text x="${fd(k)}" y="${fd(y)}" text-anchor="end" font-size="${Y3.fontSize}" font-weight="${Y3.fontWeight}" dy="${xne}" class="xychart-tip xychart-tip-text">${Ine(w.text)}</text>`;
  return b;
}
function rXh(t, e, n) {
  const r = rae(n, Y3.fontSize, Y3.fontWeight) + Y3.padX * 2,
    s = Y3.height,
    o = Math.max(Y3.minY, e - Y3.offsetY - s - Y3.pointerSize),
    a = t - r / 2,
    l = t,
    c = o + s / 2,
    u = t,
    d = o + s,
    h = Y3.pointerSize,
    p = `<polygon points="${fd(u - h)},${fd(d)} ${fd(u + h)},${fd(d)} ${fd(u)},${fd(d + h)}" class="xychart-tip xychart-tip-ptr"/>`;
  return `<rect x="${fd(a)}" y="${fd(o)}" width="${fd(r)}" height="${s}" rx="${Y3.rx}" class="xychart-tip xychart-tip-bg"/>` + p + `<text x="${fd(l)}" y="${fd(c)}" text-anchor="middle" dy="${xne}" class="xychart-tip xychart-tip-text">${Ine(n)}</text>`;
}
function Z1a(t) {
  return Number.isInteger(t) ? t.toLocaleString("en-US") : t.toFixed(Math.abs(t) < 10 ? 1 : 0);
}
function fd(t) {
  return String(Math.round(t * 10) / 10);
}
function Ine(t) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function mX1(t) {
  const e = t.trim().split(/[\n;]/)[0]?.trim().toLowerCase() ?? "";
  return /^xychart(-beta)?\b/.test(e) ? "xychart" : /^sequencediagram\s*$/.test(e) ? "sequence" : /^classdiagram\s*$/.test(e) ? "class" : /^erdiagram\s*$/.test(e) ? "er" : "flowchart";
}
function fX1(t) {
  return {
    bg: t.bg ?? A9r.bg,
    fg: t.fg ?? A9r.fg,
    line: t.line,
    accent: t.accent,
    muted: t.muted,
    surface: t.surface,
    border: t.border
  };
}
function J1a(t, e = {}) {
  t = Vz1(t);
  const n = fX1(e),
    i = e.font ?? "Inter",
    r = e.transparent ?? !1,
    s = mX1(t),
    o = t.split(`
`).map(a => a.trim()).filter(a => a.length > 0 && !a.startsWith("%%"));
  switch (s) {
    case "sequence":
      {
        const a = fYh(o),
          l = TY1(a, e);
        return EY1(l, n, i, r);
      }
    case "class":
      {
        const a = gYh(o),
          l = OY1(a, e);
        return BY1(l, n, i, r);
      }
    case "er":
      {
        const a = bYh(o),
          l = KY1(a, e);
        return YY1(l, n, i, r);
      }
    case "xychart":
      {
        const a = SYh(o),
          l = nX1(a, e);
        return lX1(l, n, i, r, e.interactive ?? !1);
      }
    case "flowchart":
    default:
      {
        const a = O1a(t),
          l = eY1(a, e);
        return tY1(l, n, i, r);
      }
  }
}
async function sXh(t, e = {}) {
  return J1a(t, e);
}