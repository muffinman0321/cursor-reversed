function L3f(e) {
  const {
      id: t,
      x: n,
      y: i,
      width: r,
      height: s,
      headerHeight: o,
      rowHeight: a,
      label: c,
      attributes: l
    } = e,
    u = [];
  u.push(`<g class="entity" data-id="${EIn(t)}" data-label="${EIn(c)}">`), u.push(`  <rect x="${n}" y="${i}" width="${r}" height="${s}" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="${bN.outerBox}" />`), u.push(`  <rect x="${n}" y="${i}" width="${r}" height="${o}" rx="0" ry="0" fill="var(--_group-hdr)" stroke="var(--_node-stroke)" stroke-width="${bN.outerBox}" />`), u.push("  " + wX(c, n + r / 2, i + o / 2, Pb.nodeLabel, `text-anchor="middle" font-size="${Pb.nodeLabel}" font-weight="700" fill="var(--_text)"`));
  const h = i + o;
  u.push(`  <line x1="${n}" y1="${h}" x2="${n + r}" y2="${h}" stroke="var(--_node-stroke)" stroke-width="${bN.innerBox}" />`);
  for (let p = 0; p < l.length; p++) {
    const g = l[p],
      f = h + p * a + a / 2;
    u.push("  " + N3f(g, n, f, r).replace(/\n/g, `
  `));
  }
  return l.length === 0 && u.push(`  <text x="${n + r / 2}" y="${h + a / 2}" text-anchor="middle" dy="${mq}" font-size="${sPe.attrSize}" fill="var(--_text-faint)" font-style="italic">(no attributes)</text>`), u.push("</g>"), u.join(`
`);
}
function N3f(e, t, n, i) {
  const r = [],
    s = e.comment && e.comment.length > 0;
  if (s) {
    const l = e.comment.replace(/<br\s*\/?>/gi, `
`);
    r.push(`<g><title>${G2i(l)}</title>`);
  }
  let o = 0;
  if (e.keys.length > 0) {
    const l = e.keys.join(",");
    o = TX(l, sPe.keySize, sPe.keyWeight) + 8, r.push(`<rect x="${t + 6}" y="${n - 7}" width="${o}" height="14" rx="2" ry="2" fill="var(--_key-badge)" />`), r.push(`<text x="${t + 6 + o / 2}" y="${n}" text-anchor="middle" dy="${mq}" font-size="${sPe.keySize}" font-weight="${sPe.keyWeight}" fill="var(--_text-sec)">${e.keys.join(",")}</text>`);
  }
  const a = t + 8 + (o > 0 ? o + 6 : 0);
  r.push(`<text x="${a}" y="${n}" class="mono" dy="${mq}" font-size="${sPe.attrSize}" font-weight="${sPe.attrWeight}"><tspan fill="var(--_text-muted)">${G2i(e.type)}</tspan></text>`);
  const c = t + i - 8;
  return r.push(`<text x="${c}" y="${n}" class="mono" text-anchor="end" dy="${mq}" font-size="${sPe.attrSize}" font-weight="${sPe.attrWeight}"><tspan fill="var(--_text-sec)">${G2i(e.name)}</tspan></text>`), s && r.push("</g>"), r.join(`
`);
}
function O3f(e) {
  if (e.points.length < 2) return "";
  const t = e.points.map(s => `${s.x},${s.y}`).join(" "),
    n = e.identifying ? "" : ' stroke-dasharray="6 4"',
    i = e.label ? ` data-label="${EIn(e.label)}"` : "";
  return `<polyline ${['class="er-relationship"', `data-entity1="${EIn(e.entity1)}"`, `data-entity2="${EIn(e.entity2)}"`, `data-cardinality1="${e.cardinality1}"`, `data-cardinality2="${e.cardinality2}"`, `data-identifying="${e.identifying}"`].join(" ")}${i} points="${t}" fill="none" stroke="var(--_line)" stroke-width="${bN.connector}"${n} />`;
}
function F3f(e) {
  if (!e.label || e.points.length < 2) return "";
  const t = U3f(e.points),
    n = SQe(e.label, Pb.edgeLabel, wA.edgeLabel),
    i = n.width + 8,
    r = n.height + 6;
  return `<rect x="${t.x - i / 2}" y="${t.y - r / 2}" width="${i}" height="${r}" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="0.5" />
${wX(e.label, t.x, t.y, Pb.edgeLabel, `text-anchor="middle" font-size="${Pb.edgeLabel}" font-weight="${wA.edgeLabel}" fill="var(--_text-muted)"`)}`;
}
function B3f(e) {
  if (e.points.length < 2) return "";
  const t = [],
    n = e.points[0],
    i = e.points[1];
  t.push(yVl(n, i, e.cardinality1));
  const r = e.points[e.points.length - 1],
    s = e.points[e.points.length - 2];
  return t.push(yVl(r, s, e.cardinality2)), t.join(`
`);
}
function yVl(e, t, n) {
  const i = [],
    r = bN.connector + .25,
    s = e.x - t.x,
    o = e.y - t.y,
    a = Math.sqrt(s * s + o * o);
  if (a === 0) return "";
  const c = s / a,
    l = o / a,
    u = -l,
    h = c,
    p = e.x - c * 4,
    g = e.y - l * 4,
    f = e.x - c * 16,
    v = e.y - l * 16,
    b = n === "one" || n === "zero-one",
    y = n === "many" || n === "zero-many",
    w = n === "zero-one" || n === "zero-many";
  if (b) {
    i.push(`<line x1="${p + u * 6}" y1="${g + h * 6}" x2="${p - u * 6}" y2="${g - h * 6}" stroke="var(--_line)" stroke-width="${r}" />`);
    const x = p - c * 4,
      A = g - l * 4;
    i.push(`<line x1="${x + u * 6}" y1="${A + h * 6}" x2="${x - u * 6}" y2="${A - h * 6}" stroke="var(--_line)" stroke-width="${r}" />`);
  }
  if (y) {
    const x = p,
      A = g;
    i.push(`<line x1="${x + u * 7}" y1="${A + h * 7}" x2="${f}" y2="${v}" stroke="var(--_line)" stroke-width="${r}" />`), i.push(`<line x1="${x}" y1="${A}" x2="${f}" y2="${v}" stroke="var(--_line)" stroke-width="${r}" />`), i.push(`<line x1="${x - u * 7}" y1="${A - h * 7}" x2="${f}" y2="${v}" stroke="var(--_line)" stroke-width="${r}" />`);
  }
  if (w) {
    const E = y ? 20 : 12,
      x = e.x - c * E,
      A = e.y - l * E;
    i.push(`<circle cx="${x}" cy="${A}" r="4" fill="var(--bg)" stroke="var(--_line)" stroke-width="${r}" />`);
  }
  return i.join(`
`);
}
function U3f(e) {
  if (e.length === 0) return {
    x: 0,
    y: 0
  };
  if (e.length === 1) return e[0];
  let t = 0;
  for (let r = 1; r < e.length; r++) {
    const s = e[r].x - e[r - 1].x,
      o = e[r].y - e[r - 1].y;
    t += Math.sqrt(s * s + o * o);
  }
  if (t === 0) return e[0];
  const n = t / 2;
  let i = 0;
  for (let r = 1; r < e.length; r++) {
    const s = e[r].x - e[r - 1].x,
      o = e[r].y - e[r - 1].y,
      a = Math.sqrt(s * s + o * o);
    if (i + a >= n) {
      const c = a > 0 ? (n - i) / a : 0;
      return {
        x: e[r - 1].x + s * c,
        y: e[r - 1].y + o * c
      };
    }
    i += a;
  }
  return e[e.length - 1];
}
function EIn(e) {
  return e.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function $3f(e, t = {}) {
  return e.horizontal ? W3f(e) : H3f(e);
}
function H3f(e) {
  const t = !!e.title,
    n = !!e.xAxis.title,
    i = !!e.yAxis.title,
    r = e.series.length > 1,
    s = e.yAxis.range,
    o = SVl(s.min, s.max),
    a = Math.max(...o.map(X => TX($2i(X), qg.axisLabelFontSize, qg.axisLabelFontWeight)), qg.yLabelWidth),
    c = qg.padding + (t ? qg.titleHeight : 0) + (r ? qg.legendHeight : 0),
    l = qg.padding + qg.xLabelHeight + (n ? qg.axisTitlePad : 0),
    u = qg.padding + a + qg.yLabelGap + (i ? qg.axisTitlePad : 0),
    h = qg.padding,
    p = qg.plotWidth,
    g = qg.plotHeight,
    f = u + p + h,
    v = c + g + l,
    b = {
      x: u,
      y: c,
      width: p,
      height: g
    },
    y = YMs(e),
    w = X => u + (X + .5) * (p / y),
    E = p / y,
    x = X => {
      const K = (X - s.min) / (s.max - s.min || 1);
      return c + g - K * g;
    },
    A = G3f(e, w, c + g, E),
    M = o.map(X => ({
      label: $2i(X),
      x: u,
      y: x(X),
      tx: u - qg.tickLength,
      ty: x(X),
      labelX: u - qg.yLabelGap,
      labelY: x(X),
      textAnchor: "end"
    })),
    D = o.map(X => ({
      x1: u,
      y1: x(X),
      x2: u + p,
      y2: x(X)
    })),
    L = XMs(e, y),
    O = e.series.map((X, K) => K),
    F = j3f(e, w, x, E, s.min, L, O),
    H = V3f(e, w, x, L, O),
    B = qg.padding + (t ? qg.titleHeight : 0) + qg.legendHeight / 2,
    G = r ? kVl(e, f / 2, B, O) : [],
    j = {
      x1: u,
      y1: c + g,
      x2: u + p,
      y2: c + g
    },
    q = {
      x1: u,
      y1: c,
      x2: u,
      y2: c + g
    },
    z = {
      ticks: A,
      line: j,
      ...(n ? {
        title: {
          text: e.xAxis.title,
          x: u + p / 2,
          y: v - qg.padding
        }
      } : {})
    },
    Y = {
      ticks: M,
      line: q,
      ...(i ? {
        title: {
          text: e.yAxis.title,
          x: qg.padding + 4,
          y: c + g / 2,
          rotate: -90
        }
      } : {})
    },
    Z = t ? {
      text: e.title,
      x: f / 2,
      y: qg.padding + qg.titleFontSize
    } : void 0;
  return {
    width: f,
    height: v,
    title: Z,
    xAxis: z,
    yAxis: Y,
    plotArea: b,
    bars: F,
    lines: H,
    gridLines: D,
    legend: G
  };
}
function W3f(e) {
  const t = !!e.title,
    n = !!e.xAxis.title,
    i = !!e.yAxis.title,
    r = e.series.length > 1,
    s = e.yAxis.range,
    o = SVl(s.min, s.max),
    a = YMs(e),
    c = XMs(e, a),
    l = Math.max(...c.map(ee => TX(ee, qg.axisLabelFontSize, qg.axisLabelFontWeight)), 40),
    u = qg.padding + (t ? qg.titleHeight : 0) + (r ? qg.legendHeight : 0),
    h = qg.padding + qg.xLabelHeight + (i ? qg.axisTitlePad : 0),
    p = qg.padding + l + qg.yLabelGap + (n ? qg.axisTitlePad : 0),
    g = qg.padding,
    f = qg.plotWidth,
    v = qg.plotHeight,
    b = p + f + g,
    y = u + v + h,
    w = {
      x: p,
      y: u,
      width: f,
      height: v
    },
    E = ee => {
      const ne = (ee - s.min) / (s.max - s.min || 1);
      return p + ne * f;
    },
    x = v / a,
    A = ee => u + (ee + .5) * x,
    M = o.map(ee => ({
      label: $2i(ee),
      x: E(ee),
      y: u + v,
      tx: E(ee),
      ty: u + v + qg.tickLength,
      labelX: E(ee),
      labelY: u + v + 18,
      textAnchor: "middle"
    })),
    D = c.map((ee, ne) => ({
      label: ee,
      x: p,
      y: A(ne),
      tx: p - qg.tickLength,
      ty: A(ne),
      labelX: p - qg.yLabelGap,
      labelY: A(ne),
      textAnchor: "end"
    })),
    L = o.map(ee => ({
      x1: E(ee),
      y1: u,
      x2: E(ee),
      y2: u + v
    })),
    O = e.series.map((ee, ne) => ne),
    H = e.series.filter(ee => ee.type === "bar").length,
    B = [];
  if (H > 0) {
    const ee = x * (1 - qg.barPadRatio),
      ne = H > 1 ? (ee - (H - 1) * qg.barGroupGap) / H : ee,
      oe = Math.min(ne, qg.maxBarWidth),
      ce = H > 1 ? oe * H + qg.barGroupGap * (H - 1) : oe;
    let le = 0,
      ue = 0;
    for (const de of e.series) {
      if (de.type !== "bar") {
        ue++;
        continue;
      }
      for (let pe = 0; pe < de.data.length; pe++) {
        const Ce = A(pe) - ce / 2 + le * (oe + qg.barGroupGap),
          ye = E(Math.max(de.data[pe], s.min)),
          ke = E(Math.max(0, s.min));
        B.push({
          x: Math.min(ke, ye),
          y: Ce,
          width: Math.abs(ye - ke),
          height: oe,
          value: de.data[pe],
          label: c[pe],
          seriesIndex: le,
          colorIndex: O[ue]
        });
      }
      le++, ue++;
    }
  }
  const G = [];
  let j = 0,
    q = 0;
  for (const ee of e.series) {
    if (ee.type !== "line") {
      q++;
      continue;
    }
    const ne = ee.data.map((oe, ce) => ({
      x: E(oe),
      y: A(ce),
      value: oe,
      label: c[ce]
    }));
    G.push({
      points: ne,
      seriesIndex: j,
      colorIndex: O[q]
    }), j++, q++;
  }
  const z = {
      x1: p,
      y1: u + v,
      x2: p + f,
      y2: u + v
    },
    Y = {
      x1: p,
      y1: u,
      x2: p,
      y2: u + v
    },
    Z = {
      ticks: M,
      line: z,
      ...(i ? {
        title: {
          text: e.yAxis.title,
          x: p + f / 2,
          y: y - qg.padding
        }
      } : {})
    },
    X = {
      ticks: D,
      line: Y,
      ...(n ? {
        title: {
          text: e.xAxis.title,
          x: qg.padding + 4,
          y: u + v / 2,
          rotate: -90
        }
      } : {})
    },
    K = t ? {
      text: e.title,
      x: b / 2,
      y: qg.padding + qg.titleFontSize
    } : void 0,
    Q = qg.padding + (t ? qg.titleHeight : 0) + qg.legendHeight / 2,
    te = r ? kVl(e, b / 2, Q, O) : [];
  return {
    width: b,
    height: y,
    horizontal: !0,
    title: K,
    xAxis: Z,
    yAxis: X,
    plotArea: w,
    bars: B,
    lines: G,
    gridLines: L,
    legend: te
  };
}
function YMs(e) {
  if (e.xAxis.categories) return e.xAxis.categories.length;
  for (const t of e.series) if (t.data.length > 0) return t.data.length;
  return 1;
}
function XMs(e, t) {
  if (e.xAxis.categories) return e.xAxis.categories;
  if (e.xAxis.range) {
    const {
        min: n,
        max: i
      } = e.xAxis.range,
      r = t > 1 ? (i - n) / (t - 1) : 0;
    return Array.from({
      length: t
    }, (s, o) => $2i(n + r * o));
  }
  return Array.from({
    length: t
  }, (n, i) => String(i + 1));
}
function G3f(e, t, n, i) {
  const r = YMs(e);
  return XMs(e, r).map((o, a) => ({
    label: o,
    x: t(a),
    y: n,
    tx: t(a),
    ty: n + qg.tickLength,
    labelX: t(a),
    labelY: n + 18,
    textAnchor: "middle"
  }));
}
function j3f(e, t, n, i, r, s, o) {
  const c = e.series.filter(b => b.type === "bar").length;
  if (c === 0) return [];
  const l = i * (1 - qg.barPadRatio),
    u = c > 1 ? (l - (c - 1) * qg.barGroupGap) / c : l,
    h = Math.min(u, qg.maxBarWidth),
    p = c > 1 ? h * c + qg.barGroupGap * (c - 1) : h,
    g = [];
  let f = 0,
    v = 0;
  for (const b of e.series) {
    if (b.type !== "bar") {
      v++;
      continue;
    }
    for (let y = 0; y < b.data.length; y++) {
      const x = t(y) - p / 2 + f * (h + qg.barGroupGap),
        A = n(b.data[y]),
        M = n(Math.max(0, r));
      g.push({
        x,
        y: Math.min(A, M),
        width: h,
        height: Math.abs(M - A),
        value: b.data[y],
        label: s[y],
        seriesIndex: f,
        colorIndex: o[v]
      });
    }
    f++, v++;
  }
  return g;
}
function V3f(e, t, n, i, r) {
  const s = [];
  let o = 0,
    a = 0;
  for (const c of e.series) {
    if (c.type !== "line") {
      a++;
      continue;
    }
    const l = c.data.map((u, h) => ({
      x: t(h),
      y: n(u),
      value: u,
      label: i[h]
    }));
    s.push({
      points: l,
      seriesIndex: o,
      colorIndex: r[a]
    }), o++, a++;
  }
  return s;
}
function SVl(e, t) {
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
function $2i(e) {
  return Number.isInteger(e) ? String(e) : e.toFixed(Math.abs(e) < 10 ? 1 : 0);
}
function kVl(e, t, n, i) {
  const r = [];
  let s = 0,
    o = 0;
  for (let u = 0; u < e.series.length; u++) {
    const h = e.series[u],
      p = h.type === "bar" ? `Bar ${s + 1}` : `Line ${o + 1}`;
    r.push({
      label: p,
      x: 0,
      y: n,
      type: h.type,
      seriesIndex: h.type === "bar" ? s : o,
      colorIndex: i[u]
    }), h.type === "bar" ? s++ : o++;
  }
  const a = r.map(u => {
      const h = TX(u.label, qg.legendFontSize, qg.legendFontWeight);
      return qg.legendSwatchW + qg.legendGap + h;
    }),
    c = a.reduce((u, h) => u + h, 0) + (r.length - 1) * qg.legendItemGap;
  let l = t - c / 2;
  for (let u = 0; u < r.length; u++) r[u].x = l, l += a[u] + qg.legendItemGap;
  return r;
}
function q3f(e, t, n = "Inter", i = !1, r = !1) {
  const s = [],
    o = Math.max(0, ...e.bars.map(O => O.colorIndex), ...e.lines.map(O => O.colorIndex)),
    a = _In(e.width, e.height, t, i).replace("<svg ", `<svg data-xychart-colors="${o}" `);
  s.push(a), s.push(vIn(n, !1));
  const c = Math.max(...e.lines.map(O => O.points.length), 0),
    l = c > 0 && c <= 12,
    {
      style: u,
      defs: h
    } = z3f(e, r, l, t.accent, t.bg);
  s.push(u), h && s.push(h);
  const {
      plotArea: p
    } = e,
    g = e.xAxis.ticks.map(O => O.x),
    f = e.horizontal ? e.yAxis.ticks.map(O => O.y) : e.gridLines.map(O => O.y1),
    v = g.length > 1 ? Math.abs(g[1] - g[0]) : p.width / 6,
    b = f.length > 1 ? Math.abs(f[1] - f[0]) : p.height / 6,
    y = v / Math.max(1, Math.round(v / 20)),
    w = b / Math.max(1, Math.round(b / 20)),
    E = g[0] ?? p.x,
    x = f[0] ?? p.y,
    A = E - Math.ceil((E - p.x) / y) * y,
    M = x - Math.ceil((x - p.y) / w) * w;
  for (let O = M; O <= p.y + p.height + .5; O += w) for (let F = A; F <= p.x + p.width + .5; F += y) s.push(`<circle cx="${Jl(F)}" cy="${Jl(O)}" r="1.5" class="xychart-grid"/>`);
  const D = [];
  for (const O of e.bars) {
    const F = ` data-value="${O.value}"${O.label ? ` data-label="${pq(O.label)}"` : ""}`,
      H = e.horizontal ? Y3f(O.x, O.y, O.width, O.height, mF.barRadius) : K3f(O.x, O.y, O.width, O.height, mF.barRadius);
    if (s.push(`<path d="${H}" class="xychart-bar xychart-color-${O.colorIndex}"${F}/>`), r) {
      const B = ZMs(O.value),
        G = O.label ? `${O.label}: ${B}` : B,
        j = wVl(O.x + O.width / 2, O.y, B);
      D.push(`<g class="xychart-bar-group"><rect x="${Jl(O.x)}" y="${Jl(O.y)}" width="${Jl(O.width)}" height="${Jl(O.height)}" fill="transparent"/><title>${pq(G)}</title>` + j + "</g>");
    }
  }
  for (const O of e.lines) {
    if (O.points.length === 0) continue;
    const F = X3f(O.points);
    s.push(`<path d="${F}" class="xychart-line-shadow xychart-color-${O.colorIndex}" transform="translate(0,2)"/>`), s.push(`<path d="${F}" class="xychart-line xychart-color-${O.colorIndex}"/>`);
  }
  const L = [];
  if (r || l) {
    const O = new Map();
    for (const H of e.legend) H.type === "line" && O.set(H.seriesIndex, H.label);
    const F = new Map();
    for (const H of e.lines) for (const B of H.points) {
      const G = Jl(B.x);
      F.has(G) || F.set(G, []), F.get(G).push({
        x: B.x,
        y: B.y,
        value: B.value,
        label: B.label,
        seriesIndex: H.seriesIndex,
        colorIndex: H.colorIndex
      });
    }
    for (const H of F.values()) {
      const B = H[0].x,
        G = H[0].label || "";
      if (r && H.length > 1) {
        const j = Math.min(...H.map(ee => ee.y)),
          q = Math.max(...H.map(ee => ee.y)),
          z = mF.dotRadius * 3,
          Y = `<rect x="${Jl(B - z)}" y="${Jl(j - z)}" width="${Jl(z * 2)}" height="${Jl(q - j + z * 2)}" fill="transparent" class="xychart-hit"/>`,
          Z = H.map(ee => ({
            text: ZMs(ee.value),
            legendLabel: O.get(ee.seriesIndex) || `Line ${ee.seriesIndex + 1}`
          })),
          X = Z3f(B, j - mF.dotRadius, G, Z),
          K = Z.map(ee => ee.text),
          Q = G ? `${G}: ${K.join(" \xB7 ")}` : K.join(" \xB7 ");
        let te = `<g class="xychart-dot-group">${Y}`;
        for (const ee of H) {
          const ne = ` data-value="${ee.value}"${ee.label ? ` data-label="${pq(ee.label)}"` : ""}`;
          te += `<circle cx="${Jl(ee.x)}" cy="${Jl(ee.y)}" r="${mF.dotRadius}" class="xychart-dot xychart-color-${ee.colorIndex}"${ne}/>`;
        }
        te += `<title>${pq(Q)}</title>${X}</g>`, L.push(te);
      } else if (r) {
        const j = H[0],
          q = ` data-value="${j.value}"${j.label ? ` data-label="${pq(j.label)}"` : ""}`,
          z = ZMs(j.value),
          Y = j.label ? `${j.label}: ${z}` : z,
          Z = wVl(B, j.y - mF.dotRadius, z),
          X = l ? `<circle cx="${Jl(B)}" cy="${Jl(j.y)}" r="${mF.dotRadius * 3}" fill="transparent" class="xychart-hit"/>` : "";
        L.push(`<g class="xychart-dot-group">${X}<circle cx="${Jl(j.x)}" cy="${Jl(j.y)}" r="${mF.dotRadius}" class="xychart-dot xychart-color-${j.colorIndex}"${q}/><title>${pq(Y)}</title>${Z}</g>`);
      } else for (const j of H) {
        const q = ` data-value="${j.value}"${j.label ? ` data-label="${pq(j.label)}"` : ""}`;
        s.push(`<circle cx="${Jl(j.x)}" cy="${Jl(j.y)}" r="${mF.dotRadius}" class="xychart-dot xychart-color-${j.colorIndex}"${q}/>`);
      }
    }
  }
  for (const O of e.xAxis.ticks) s.push(`<text x="${O.labelX}" y="${O.labelY}" text-anchor="${O.textAnchor}" font-size="${mF.labelSize}" font-weight="${mF.labelWeight}" dy="${mq}" class="xychart-label">${pq(O.label)}</text>`);
  for (const O of e.yAxis.ticks) s.push(`<text x="${O.labelX}" y="${O.labelY}" text-anchor="${O.textAnchor}" font-size="${mF.labelSize}" font-weight="${mF.labelWeight}" dy="${mq}" class="xychart-label">${pq(O.label)}</text>`);
  if (e.xAxis.title) {
    const O = e.xAxis.title,
      F = O.rotate ? ` transform="rotate(${O.rotate},${O.x},${O.y})"` : "";
    s.push(`<text x="${O.x}" y="${O.y}" text-anchor="middle"${F} font-size="${mF.axisTitleSize}" font-weight="${mF.axisTitleWeight}" dy="${mq}" class="xychart-axis-title">${pq(O.text)}</text>`);
  }
  if (e.yAxis.title) {
    const O = e.yAxis.title,
      F = O.rotate ? ` transform="rotate(${O.rotate},${O.x},${O.y})"` : "";
    s.push(`<text x="${O.x}" y="${O.y}" text-anchor="middle"${F} font-size="${mF.axisTitleSize}" font-weight="${mF.axisTitleWeight}" dy="${mq}" class="xychart-axis-title">${pq(O.text)}</text>`);
  }
  e.title && s.push(`<text x="${e.title.x}" y="${e.title.y}" text-anchor="middle" font-size="${mF.titleSize}" font-weight="${mF.titleWeight}" dy="${mq}" class="xychart-title">${pq(e.title.text)}</text>`);
  for (const O of e.legend) {
    if (O.type === "bar") s.push(`<rect x="${O.x}" y="${O.y - 14 / 2}" width="14" height="14" rx="3" class="xychart-bar xychart-color-${O.colorIndex}"/>`);else {
      const G = O.y;
      s.push(`<line x1="${O.x}" y1="${G}" x2="${O.x + 14}" y2="${G}" stroke-width="${mF.lineWidth}" stroke-linecap="round" class="xychart-legend-line xychart-color-${O.colorIndex}"/>`);
    }
    s.push(`<text x="${O.x + 14 + 6}" y="${O.y}" text-anchor="start" font-size="${mF.legendSize}" font-weight="${mF.legendWeight}" dy="${mq}" class="xychart-label">${pq(O.label)}</text>`);
  }
  for (const O of D) s.push(O);
  for (const O of L) s.push(O);
  return s.push("</svg>"), s.join(`
`);
}
function z3f(e, t, n, i, r) {
  const s = i ?? AIn,
    o = new Set();
  for (const p of e.bars) o.add(p.colorIndex);
  for (const p of e.lines) o.add(p.colorIndex);
  const a = [];
  for (const p of [...o].sort((g, f) => g - f)) {
    const g = p === 0 ? `var(--accent, ${AIn})` : jjl(p, s, r);
    a.push(`    --xychart-color-${p}: ${g};`), a.push(`    --xychart-bar-fill-${p}: color-mix(in srgb, var(--bg) 75%, var(--xychart-color-${p}) 25%);`);
  }
  const c = [];
  for (const p of [...o].sort((g, f) => g - f)) {
    const g = `var(--xychart-color-${p})`;
    c.push(`  .xychart-bar.xychart-color-${p} { stroke: ${g}; fill: var(--xychart-bar-fill-${p}); }`), c.push(`  path.xychart-color-${p}, line.xychart-color-${p} { stroke: ${g}; }`), c.push(`  circle.xychart-color-${p} { fill: ${g}; }`);
  }
  const l = t ? `
  .xychart-tip { opacity: 0; pointer-events: none; }
  .xychart-tip-bg { fill: var(--_text); filter: drop-shadow(0 1px 3px color-mix(in srgb, var(--fg) 20%, transparent)); }
  .xychart-tip-text { fill: var(--bg); font-size: ${IR.fontSize}px; font-weight: ${IR.fontWeight}; }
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
  .xychart-line { fill: none; stroke-width: ${mF.lineWidth}; stroke-linecap: round; stroke-linejoin: round; }
  .xychart-line-shadow { fill: none; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; opacity: 0.12; }
  .xychart-dot { stroke: var(--bg); stroke-width: 2; }
  .xychart-label { fill: var(--_text-muted); }
  .xychart-axis-title { fill: var(--_text-sec); }
  .xychart-title { fill: var(--_text); }${u}
${c.join(`
`)}${l}
</style>`,
    defs: ""
  };
}
function K3f(e, t, n, i, r) {
  const s = Math.min(r, n / 2, i / 2);
  return s <= 0 ? `M${Jl(e)},${Jl(t)} h${Jl(n)} v${Jl(i)} h${Jl(-n)} Z` : [`M${Jl(e)},${Jl(t + s)}`, `Q${Jl(e)},${Jl(t)} ${Jl(e + s)},${Jl(t)}`, `L${Jl(e + n - s)},${Jl(t)}`, `Q${Jl(e + n)},${Jl(t)} ${Jl(e + n)},${Jl(t + s)}`, `L${Jl(e + n)},${Jl(t + i - s)}`, `Q${Jl(e + n)},${Jl(t + i)} ${Jl(e + n - s)},${Jl(t + i)}`, `L${Jl(e + s)},${Jl(t + i)}`, `Q${Jl(e)},${Jl(t + i)} ${Jl(e)},${Jl(t + i - s)}`, "Z"].join(" ");
}
function Y3f(e, t, n, i, r) {
  const s = Math.min(r, n / 2, i / 2);
  return s <= 0 ? `M${Jl(e)},${Jl(t)} h${Jl(n)} v${Jl(i)} h${Jl(-n)} Z` : [`M${Jl(e + s)},${Jl(t)}`, `L${Jl(e + n - s)},${Jl(t)}`, `Q${Jl(e + n)},${Jl(t)} ${Jl(e + n)},${Jl(t + s)}`, `L${Jl(e + n)},${Jl(t + i - s)}`, `Q${Jl(e + n)},${Jl(t + i)} ${Jl(e + n - s)},${Jl(t + i)}`, `L${Jl(e + s)},${Jl(t + i)}`, `Q${Jl(e)},${Jl(t + i)} ${Jl(e)},${Jl(t + i - s)}`, `L${Jl(e)},${Jl(t + s)}`, `Q${Jl(e)},${Jl(t)} ${Jl(e + s)},${Jl(t)}`, "Z"].join(" ");
}
function X3f(e) {
  if (e.length === 0) return "";
  if (e.length === 1) return `M${Jl(e[0].x)},${Jl(e[0].y)}`;
  if (e.length === 2) return `M${Jl(e[0].x)},${Jl(e[0].y)} L${Jl(e[1].x)},${Jl(e[1].y)}`;
  const t = e.length,
    n = [],
    i = [];
  for (let a = 0; a < t - 1; a++) n.push(e[a + 1].x - e[a].x), i.push(n[a] === 0 ? 0 : (e[a + 1].y - e[a].y) / n[a]);
  const r = new Array(t).fill(0);
  if (t > 2) {
    const a = new Array(t).fill(0),
      c = new Array(t).fill(0);
    for (let l = 1; l < t - 1; l++) {
      const u = 2 * (n[l - 1] + n[l]),
        h = 3 * (i[l] - i[l - 1]);
      if (l === 1) a[l] = n[l] / u, c[l] = h / u;else {
        const p = u - n[l - 1] * a[l - 1];
        a[l] = n[l] / p, c[l] = (h - n[l - 1] * c[l - 1]) / p;
      }
    }
    for (let l = t - 2; l >= 1; l--) r[l] = c[l] - a[l] * r[l + 1];
  }
  const s = new Array(t).fill(0);
  for (let a = 0; a < t - 1; a++) s[a] = i[a] - n[a] * (2 * r[a] + r[a + 1]) / 3;
  s[t - 1] = i[t - 2] + n[t - 2] * r[t - 2] / 3;
  let o = `M${Jl(e[0].x)},${Jl(e[0].y)}`;
  for (let a = 0; a < t - 1; a++) {
    const c = n[a] / 3,
      l = e[a].x + c,
      u = e[a].y + s[a] * c,
      h = e[a + 1].x - c,
      p = e[a + 1].y - s[a + 1] * c;
    o += ` C${Jl(l)},${Jl(u)} ${Jl(h)},${Jl(p)} ${Jl(e[a + 1].x)},${Jl(e[a + 1].y)}`;
  }
  return o;
}
function Z3f(e, t, n, i) {
  const a = TX(n, IR.fontSize, 600),
    c = Math.max(...i.map(A => {
      const M = TX(A.legendLabel, IR.fontSize, IR.fontWeight),
        D = TX(A.text, IR.fontSize, IR.fontWeight);
      return M + 10 + D;
    })),
    l = Math.max(a, c) + IR.padX * 2,
    u = 26 + i.length * 20 + 6,
    h = Math.max(IR.minY, t - IR.offsetY - u - IR.pointerSize),
    p = e - l / 2,
    g = e,
    f = h + u,
    v = IR.pointerSize,
    b = `<polygon points="${Jl(g - v)},${Jl(f)} ${Jl(g + v)},${Jl(f)} ${Jl(g)},${Jl(f + v)}" class="xychart-tip xychart-tip-ptr"/>`;
  let y = `<rect x="${Jl(p)}" y="${Jl(h)}" width="${Jl(l)}" height="${u}" rx="${IR.rx}" class="xychart-tip xychart-tip-bg"/>`;
  y += b;
  let w = h + 6 + 20 / 2;
  y += `<text x="${Jl(e)}" y="${Jl(w)}" text-anchor="middle" font-weight="600" font-size="${IR.fontSize}" dy="${mq}" class="xychart-tip xychart-tip-text">${pq(n)}</text>`;
  const E = p + IR.padX,
    x = p + l - IR.padX;
  for (const A of i) w += 20, y += `<text x="${Jl(E)}" y="${Jl(w)}" text-anchor="start" font-size="${IR.fontSize}" font-weight="${IR.fontWeight}" dy="${mq}" class="xychart-tip xychart-tip-text">${pq(A.legendLabel)}</text>`, y += `<text x="${Jl(x)}" y="${Jl(w)}" text-anchor="end" font-size="${IR.fontSize}" font-weight="${IR.fontWeight}" dy="${mq}" class="xychart-tip xychart-tip-text">${pq(A.text)}</text>`;
  return y;
}
function wVl(e, t, n) {
  const r = TX(n, IR.fontSize, IR.fontWeight) + IR.padX * 2,
    s = IR.height,
    o = Math.max(IR.minY, t - IR.offsetY - s - IR.pointerSize),
    a = e - r / 2,
    c = e,
    l = o + s / 2,
    u = e,
    h = o + s,
    p = IR.pointerSize,
    g = `<polygon points="${Jl(u - p)},${Jl(h)} ${Jl(u + p)},${Jl(h)} ${Jl(u)},${Jl(h + p)}" class="xychart-tip xychart-tip-ptr"/>`;
  return `<rect x="${Jl(a)}" y="${Jl(o)}" width="${Jl(r)}" height="${s}" rx="${IR.rx}" class="xychart-tip xychart-tip-bg"/>` + g + `<text x="${Jl(c)}" y="${Jl(l)}" text-anchor="middle" dy="${mq}" class="xychart-tip xychart-tip-text">${pq(n)}</text>`;
}
function ZMs(e) {
  return Number.isInteger(e) ? e.toLocaleString("en-US") : e.toFixed(Math.abs(e) < 10 ? 1 : 0);
}
function Jl(e) {
  return String(Math.round(e * 10) / 10);
}
function pq(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function Q3f(e) {
  const t = e.trim().split(/[\n;]/)[0]?.trim().toLowerCase() ?? "";
  return /^xychart(-beta)?\b/.test(t) ? "xychart" : /^sequencediagram\s*$/.test(t) ? "sequence" : /^classdiagram\s*$/.test(t) ? "class" : /^erdiagram\s*$/.test(t) ? "er" : "flowchart";
}
function J3f(e) {
  return {
    bg: e.bg ?? H2i.bg,
    fg: e.fg ?? H2i.fg,
    line: e.line,
    accent: e.accent,
    muted: e.muted,
    surface: e.surface,
    border: e.border
  };
}
function QMs(e, t = {}) {
  e = M2f(e);
  const n = J3f(t),
    i = t.font ?? "Inter",
    r = t.transparent ?? !1,
    s = Q3f(e),
    o = e.split(`
`).map(a => a.trim()).filter(a => a.length > 0 && !a.startsWith("%%"));
  switch (s) {
    case "sequence":
      {
        const a = Ljl(o),
          c = l3f(a, t);
        return u3f(c, n, i, r);
      }
    case "class":
      {
        const a = Njl(o),
          c = y3f(a, t);
        return k3f(c, n, i, r);
      }
    case "er":
      {
        const a = Bjl(o),
          c = D3f(a, t);
        return P3f(c, n, i, r);
      }
    case "xychart":
      {
        const a = $jl(o),
          c = $3f(a, t);
        return q3f(c, n, i, r, t.interactive ?? !1);
      }
    case "flowchart":
    default:
      {
        const a = NMs(e),
          c = BFf(a, t);
        return UFf(c, n, i, r);
      }
  }
}
async function CVl(e, t = {}) {
  return QMs(e, t);
}