function GAr(r) {
  const {
      id: e,
      x: a,
      y: s,
      width: l,
      height: u,
      headerHeight: p,
      rowHeight: m,
      label: b,
      attributes: g
    } = r,
    _ = [];
  _.push(`<g class="entity" data-id="${EQ(e)}" data-label="${EQ(b)}">`), _.push(`  <rect x="${a}" y="${s}" width="${l}" height="${u}" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="${Vp.outerBox}" />`), _.push(`  <rect x="${a}" y="${s}" width="${l}" height="${p}" rx="0" ry="0" fill="var(--_group-hdr)" stroke="var(--_node-stroke)" stroke-width="${Vp.outerBox}" />`), _.push("  " + I0(b, a + l / 2, s + p / 2, ks.nodeLabel, `text-anchor="middle" font-size="${ks.nodeLabel}" font-weight="700" fill="var(--_text)"`));
  const k = s + p;
  _.push(`  <line x1="${a}" y1="${k}" x2="${a + l}" y2="${k}" stroke="var(--_node-stroke)" stroke-width="${Vp.innerBox}" />`);
  for (let x = 0; x < g.length; x++) {
    const C = g[x],
      E = k + x * m + m / 2;
    _.push("  " + WAr(C, a, E, l).replace(/\n/g, `
  `));
  }
  return g.length === 0 && _.push(`  <text x="${a + l / 2}" y="${k + m / 2}" text-anchor="middle" dy="${M0}" font-size="${u8.attrSize}" fill="var(--_text-faint)" font-style="italic">(no attributes)</text>`), _.push("</g>"), _.join(`
`);
}
function WAr(r, e, a, s) {
  const l = [],
    u = r.comment && r.comment.length > 0;
  if (u) {
    const g = r.comment.replace(/<br\s*\/?>/gi, `
`);
    l.push(`<g><title>${cLe(g)}</title>`);
  }
  let p = 0;
  if (r.keys.length > 0) {
    const g = r.keys.join(",");
    p = R0(g, u8.keySize, u8.keyWeight) + 8, l.push(`<rect x="${e + 6}" y="${a - 7}" width="${p}" height="14" rx="2" ry="2" fill="var(--_key-badge)" />`), l.push(`<text x="${e + 6 + p / 2}" y="${a}" text-anchor="middle" dy="${M0}" font-size="${u8.keySize}" font-weight="${u8.keyWeight}" fill="var(--_text-sec)">${r.keys.join(",")}</text>`);
  }
  const m = e + 8 + (p > 0 ? p + 6 : 0);
  l.push(`<text x="${m}" y="${a}" class="mono" dy="${M0}" font-size="${u8.attrSize}" font-weight="${u8.attrWeight}"><tspan fill="var(--_text-muted)">${cLe(r.type)}</tspan></text>`);
  const b = e + s - 8;
  return l.push(`<text x="${b}" y="${a}" class="mono" text-anchor="end" dy="${M0}" font-size="${u8.attrSize}" font-weight="${u8.attrWeight}"><tspan fill="var(--_text-sec)">${cLe(r.name)}</tspan></text>`), u && l.push("</g>"), l.join(`
`);
}
function HAr(r) {
  if (r.points.length < 2) return "";
  const e = r.points.map(u => `${u.x},${u.y}`).join(" "),
    a = r.identifying ? "" : ' stroke-dasharray="6 4"',
    s = r.label ? ` data-label="${EQ(r.label)}"` : "";
  return `<polyline ${['class="er-relationship"', `data-entity1="${EQ(r.entity1)}"`, `data-entity2="${EQ(r.entity2)}"`, `data-cardinality1="${r.cardinality1}"`, `data-cardinality2="${r.cardinality2}"`, `data-identifying="${r.identifying}"`].join(" ")}${s} points="${e}" fill="none" stroke="var(--_line)" stroke-width="${Vp.connector}"${a} />`;
}
function VAr(r) {
  if (!r.label || r.points.length < 2) return "";
  const e = KAr(r.points),
    a = _$(r.label, ks.edgeLabel, id.edgeLabel),
    s = a.width + 8,
    l = a.height + 6;
  return `<rect x="${e.x - s / 2}" y="${e.y - l / 2}" width="${s}" height="${l}" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="0.5" />
${I0(r.label, e.x, e.y, ks.edgeLabel, `text-anchor="middle" font-size="${ks.edgeLabel}" font-weight="${id.edgeLabel}" fill="var(--_text-muted)"`)}`;
}
function ZAr(r) {
  if (r.points.length < 2) return "";
  const e = [],
    a = r.points[0],
    s = r.points[1];
  e.push(sGt(a, s, r.cardinality1));
  const l = r.points[r.points.length - 1],
    u = r.points[r.points.length - 2];
  return e.push(sGt(l, u, r.cardinality2)), e.join(`
`);
}
function sGt(r, e, a) {
  const s = [],
    l = Vp.connector + .25,
    u = r.x - e.x,
    p = r.y - e.y,
    m = Math.sqrt(u * u + p * p);
  if (m === 0) return "";
  const b = u / m,
    g = p / m,
    _ = -g,
    k = b,
    x = r.x - b * 4,
    C = r.y - g * 4,
    E = r.x - b * 16,
    A = r.y - g * 16,
    $ = a === "one" || a === "zero-one",
    I = a === "many" || a === "zero-many",
    R = a === "zero-one" || a === "zero-many";
  if ($) {
    s.push(`<line x1="${x + _ * 6}" y1="${C + k * 6}" x2="${x - _ * 6}" y2="${C - k * 6}" stroke="var(--_line)" stroke-width="${l}" />`);
    const P = x - b * 4,
      j = C - g * 4;
    s.push(`<line x1="${P + _ * 6}" y1="${j + k * 6}" x2="${P - _ * 6}" y2="${j - k * 6}" stroke="var(--_line)" stroke-width="${l}" />`);
  }
  if (I) {
    const P = x,
      j = C;
    s.push(`<line x1="${P + _ * 7}" y1="${j + k * 7}" x2="${E}" y2="${A}" stroke="var(--_line)" stroke-width="${l}" />`), s.push(`<line x1="${P}" y1="${j}" x2="${E}" y2="${A}" stroke="var(--_line)" stroke-width="${l}" />`), s.push(`<line x1="${P - _ * 7}" y1="${j - k * 7}" x2="${E}" y2="${A}" stroke="var(--_line)" stroke-width="${l}" />`);
  }
  if (R) {
    const M = I ? 20 : 12,
      P = r.x - b * M,
      j = r.y - g * M;
    s.push(`<circle cx="${P}" cy="${j}" r="4" fill="var(--bg)" stroke="var(--_line)" stroke-width="${l}" />`);
  }
  return s.join(`
`);
}
function KAr(r) {
  if (r.length === 0) return {
    x: 0,
    y: 0
  };
  if (r.length === 1) return r[0];
  let e = 0;
  for (let l = 1; l < r.length; l++) {
    const u = r[l].x - r[l - 1].x,
      p = r[l].y - r[l - 1].y;
    e += Math.sqrt(u * u + p * p);
  }
  if (e === 0) return r[0];
  const a = e / 2;
  let s = 0;
  for (let l = 1; l < r.length; l++) {
    const u = r[l].x - r[l - 1].x,
      p = r[l].y - r[l - 1].y,
      m = Math.sqrt(u * u + p * p);
    if (s + m >= a) {
      const b = m > 0 ? (a - s) / m : 0;
      return {
        x: r[l - 1].x + u * b,
        y: r[l - 1].y + p * b
      };
    }
    s += m;
  }
  return r[r.length - 1];
}
function EQ(r) {
  return r.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function XAr(r, e = {}) {
  return r.horizontal ? JAr(r) : YAr(r);
}
function YAr(r) {
  const e = !!r.title,
    a = !!r.xAxis.title,
    s = !!r.yAxis.title,
    l = r.series.length > 1,
    u = r.yAxis.range,
    p = cGt(u.min, u.max),
    m = Math.max(...p.map(ie => R0(Kge(ie), Wa.axisLabelFontSize, Wa.axisLabelFontWeight)), Wa.yLabelWidth),
    b = Wa.padding + (e ? Wa.titleHeight : 0) + (l ? Wa.legendHeight : 0),
    g = Wa.padding + Wa.xLabelHeight + (a ? Wa.axisTitlePad : 0),
    _ = Wa.padding + m + Wa.yLabelGap + (s ? Wa.axisTitlePad : 0),
    k = Wa.padding,
    x = Wa.plotWidth,
    C = Wa.plotHeight,
    E = _ + x + k,
    A = b + C + g,
    $ = {
      x: _,
      y: b,
      width: x,
      height: C
    },
    I = nLe(r),
    R = i(ie => _ + (ie + .5) * (x / I), "xScale"),
    M = x / I,
    P = i(ie => {
      const W = (ie - u.min) / (u.max - u.min || 1);
      return b + C - W * C;
    }, "yScale"),
    j = QAr(r, R, b + C, M),
    L = p.map(ie => ({
      label: Kge(ie),
      x: _,
      y: P(ie),
      tx: _ - Wa.tickLength,
      ty: P(ie),
      labelX: _ - Wa.yLabelGap,
      labelY: P(ie),
      textAnchor: "end"
    })),
    z = p.map(ie => ({
      x1: _,
      y1: P(ie),
      x2: _ + x,
      y2: P(ie)
    })),
    B = rLe(r, I),
    F = r.series.map((ie, W) => W),
    q = eTr(r, R, P, M, u.min, B, F),
    H = tTr(r, R, P, B, F),
    Z = Wa.padding + (e ? Wa.titleHeight : 0) + Wa.legendHeight / 2,
    V = l ? lGt(r, E / 2, Z, F) : [],
    K = {
      x1: _,
      y1: b + C,
      x2: _ + x,
      y2: b + C
    },
    X = {
      x1: _,
      y1: b,
      x2: _,
      y2: b + C
    },
    J = {
      ticks: j,
      line: K,
      ...(a ? {
        title: {
          text: r.xAxis.title,
          x: _ + x / 2,
          y: A - Wa.padding
        }
      } : {})
    },
    te = {
      ticks: L,
      line: X,
      ...(s ? {
        title: {
          text: r.yAxis.title,
          x: Wa.padding + 4,
          y: b + C / 2,
          rotate: -90
        }
      } : {})
    },
    ne = e ? {
      text: r.title,
      x: E / 2,
      y: Wa.padding + Wa.titleFontSize
    } : void 0;
  return {
    width: E,
    height: A,
    title: ne,
    xAxis: J,
    yAxis: te,
    plotArea: $,
    bars: q,
    lines: H,
    gridLines: z,
    legend: V
  };
}
function JAr(r) {
  const e = !!r.title,
    a = !!r.xAxis.title,
    s = !!r.yAxis.title,
    l = r.series.length > 1,
    u = r.yAxis.range,
    p = cGt(u.min, u.max),
    m = nLe(r),
    b = rLe(r, m),
    g = Math.max(...b.map(Q => R0(Q, Wa.axisLabelFontSize, Wa.axisLabelFontWeight)), 40),
    _ = Wa.padding + (e ? Wa.titleHeight : 0) + (l ? Wa.legendHeight : 0),
    k = Wa.padding + Wa.xLabelHeight + (s ? Wa.axisTitlePad : 0),
    x = Wa.padding + g + Wa.yLabelGap + (a ? Wa.axisTitlePad : 0),
    C = Wa.padding,
    E = Wa.plotWidth,
    A = Wa.plotHeight,
    $ = x + E + C,
    I = _ + A + k,
    R = {
      x,
      y: _,
      width: E,
      height: A
    },
    M = i(Q => {
      const ce = (Q - u.min) / (u.max - u.min || 1);
      return x + ce * E;
    }, "valueScale"),
    P = A / m,
    j = i(Q => _ + (Q + .5) * P, "catScale"),
    L = p.map(Q => ({
      label: Kge(Q),
      x: M(Q),
      y: _ + A,
      tx: M(Q),
      ty: _ + A + Wa.tickLength,
      labelX: M(Q),
      labelY: _ + A + 18,
      textAnchor: "middle"
    })),
    z = b.map((Q, ce) => ({
      label: Q,
      x,
      y: j(ce),
      tx: x - Wa.tickLength,
      ty: j(ce),
      labelX: x - Wa.yLabelGap,
      labelY: j(ce),
      textAnchor: "end"
    })),
    B = p.map(Q => ({
      x1: M(Q),
      y1: _,
      x2: M(Q),
      y2: _ + A
    })),
    F = r.series.map((Q, ce) => ce),
    H = r.series.filter(Q => Q.type === "bar").length,
    Z = [];
  if (H > 0) {
    const Q = P * (1 - Wa.barPadRatio),
      ce = H > 1 ? (Q - (H - 1) * Wa.barGroupGap) / H : Q,
      de = Math.min(ce, Wa.maxBarWidth),
      pe = H > 1 ? de * H + Wa.barGroupGap * (H - 1) : de;
    let ye = 0,
      ue = 0;
    for (const ge of r.series) {
      if (ge.type !== "bar") {
        ue++;
        continue;
      }
      for (let we = 0; we < ge.data.length; we++) {
        const Se = j(we) - pe / 2 + ye * (de + Wa.barGroupGap),
          je = M(Math.max(ge.data[we], u.min)),
          He = M(Math.max(0, u.min));
        Z.push({
          x: Math.min(He, je),
          y: Se,
          width: Math.abs(je - He),
          height: de,
          value: ge.data[we],
          label: b[we],
          seriesIndex: ye,
          colorIndex: F[ue]
        });
      }
      ye++, ue++;
    }
  }
  const V = [];
  let K = 0,
    X = 0;
  for (const Q of r.series) {
    if (Q.type !== "line") {
      X++;
      continue;
    }
    const ce = Q.data.map((de, pe) => ({
      x: M(de),
      y: j(pe),
      value: de,
      label: b[pe]
    }));
    V.push({
      points: ce,
      seriesIndex: K,
      colorIndex: F[X]
    }), K++, X++;
  }
  const J = {
      x1: x,
      y1: _ + A,
      x2: x + E,
      y2: _ + A
    },
    te = {
      x1: x,
      y1: _,
      x2: x,
      y2: _ + A
    },
    ne = {
      ticks: L,
      line: J,
      ...(s ? {
        title: {
          text: r.yAxis.title,
          x: x + E / 2,
          y: I - Wa.padding
        }
      } : {})
    },
    ie = {
      ticks: z,
      line: te,
      ...(a ? {
        title: {
          text: r.xAxis.title,
          x: Wa.padding + 4,
          y: _ + A / 2,
          rotate: -90
        }
      } : {})
    },
    W = e ? {
      text: r.title,
      x: $ / 2,
      y: Wa.padding + Wa.titleFontSize
    } : void 0,
    oe = Wa.padding + (e ? Wa.titleHeight : 0) + Wa.legendHeight / 2,
    le = l ? lGt(r, $ / 2, oe, F) : [];
  return {
    width: $,
    height: I,
    horizontal: !0,
    title: W,
    xAxis: ne,
    yAxis: ie,
    plotArea: R,
    bars: Z,
    lines: V,
    gridLines: B,
    legend: le
  };
}
function nLe(r) {
  if (r.xAxis.categories) return r.xAxis.categories.length;
  for (const e of r.series) if (e.data.length > 0) return e.data.length;
  return 1;
}
function rLe(r, e) {
  if (r.xAxis.categories) return r.xAxis.categories;
  if (r.xAxis.range) {
    const {
        min: a,
        max: s
      } = r.xAxis.range,
      l = e > 1 ? (s - a) / (e - 1) : 0;
    return Array.from({
      length: e
    }, (u, p) => Kge(a + l * p));
  }
  return Array.from({
    length: e
  }, (a, s) => String(s + 1));
}
function QAr(r, e, a, s) {
  const l = nLe(r);
  return rLe(r, l).map((p, m) => ({
    label: p,
    x: e(m),
    y: a,
    tx: e(m),
    ty: a + Wa.tickLength,
    labelX: e(m),
    labelY: a + 18,
    textAnchor: "middle"
  }));
}
function eTr(r, e, a, s, l, u, p) {
  const b = r.series.filter($ => $.type === "bar").length;
  if (b === 0) return [];
  const g = s * (1 - Wa.barPadRatio),
    _ = b > 1 ? (g - (b - 1) * Wa.barGroupGap) / b : g,
    k = Math.min(_, Wa.maxBarWidth),
    x = b > 1 ? k * b + Wa.barGroupGap * (b - 1) : k,
    C = [];
  let E = 0,
    A = 0;
  for (const $ of r.series) {
    if ($.type !== "bar") {
      A++;
      continue;
    }
    for (let I = 0; I < $.data.length; I++) {
      const P = e(I) - x / 2 + E * (k + Wa.barGroupGap),
        j = a($.data[I]),
        L = a(Math.max(0, l));
      C.push({
        x: P,
        y: Math.min(j, L),
        width: k,
        height: Math.abs(L - j),
        value: $.data[I],
        label: u[I],
        seriesIndex: E,
        colorIndex: p[A]
      });
    }
    E++, A++;
  }
  return C;
}
function tTr(r, e, a, s, l) {
  const u = [];
  let p = 0,
    m = 0;
  for (const b of r.series) {
    if (b.type !== "line") {
      m++;
      continue;
    }
    const g = b.data.map((_, k) => ({
      x: e(k),
      y: a(_),
      value: _,
      label: s[k]
    }));
    u.push({
      points: g,
      seriesIndex: p,
      colorIndex: l[m]
    }), p++, m++;
  }
  return u;
}
function cGt(r, e) {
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
function Kge(r) {
  return Number.isInteger(r) ? String(r) : r.toFixed(Math.abs(r) < 10 ? 1 : 0);
}
function lGt(r, e, a, s) {
  const l = [];
  let u = 0,
    p = 0;
  for (let _ = 0; _ < r.series.length; _++) {
    const k = r.series[_],
      x = k.type === "bar" ? `Bar ${u + 1}` : `Line ${p + 1}`;
    l.push({
      label: x,
      x: 0,
      y: a,
      type: k.type,
      seriesIndex: k.type === "bar" ? u : p,
      colorIndex: s[_]
    }), k.type === "bar" ? u++ : p++;
  }
  const m = l.map(_ => {
      const k = R0(_.label, Wa.legendFontSize, Wa.legendFontWeight);
      return Wa.legendSwatchW + Wa.legendGap + k;
    }),
    b = m.reduce((_, k) => _ + k, 0) + (l.length - 1) * Wa.legendItemGap;
  let g = e - b / 2;
  for (let _ = 0; _ < l.length; _++) l[_].x = g, g += m[_] + Wa.legendItemGap;
  return l;
}
function nTr(r, e, a = "Inter", s = !1, l = !1) {
  const u = [],
    p = Math.max(0, ...r.bars.map(F => F.colorIndex), ...r.lines.map(F => F.colorIndex)),
    m = yQ(r.width, r.height, e, s).replace("<svg ", `<svg data-xychart-colors="${p}" `);
  u.push(m), u.push(bQ(a, !1));
  const b = Math.max(...r.lines.map(F => F.points.length), 0),
    g = b > 0 && b <= 12,
    {
      style: _,
      defs: k
    } = rTr(r, l, g, e.accent, e.bg);
  u.push(_), k && u.push(k);
  const {
      plotArea: x
    } = r,
    C = r.xAxis.ticks.map(F => F.x),
    E = r.horizontal ? r.yAxis.ticks.map(F => F.y) : r.gridLines.map(F => F.y1),
    A = C.length > 1 ? Math.abs(C[1] - C[0]) : x.width / 6,
    $ = E.length > 1 ? Math.abs(E[1] - E[0]) : x.height / 6,
    I = A / Math.max(1, Math.round(A / 20)),
    R = $ / Math.max(1, Math.round($ / 20)),
    M = C[0] ?? x.x,
    P = E[0] ?? x.y,
    j = M - Math.ceil((M - x.x) / I) * I,
    L = P - Math.ceil((P - x.y) / R) * R;
  for (let F = L; F <= x.y + x.height + .5; F += R) for (let q = j; q <= x.x + x.width + .5; q += I) u.push(`<circle cx="${Mr(q)}" cy="${Mr(F)}" r="1.5" class="xychart-grid"/>`);
  const z = [];
  for (const F of r.bars) {
    const q = ` data-value="${F.value}"${F.label ? ` data-label="${E1(F.label)}"` : ""}`,
      H = r.horizontal ? aTr(F.x, F.y, F.width, F.height, Qm.barRadius) : iTr(F.x, F.y, F.width, F.height, Qm.barRadius);
    if (u.push(`<path d="${H}" class="xychart-bar xychart-color-${F.colorIndex}"${q}/>`), l) {
      const Z = iLe(F.value),
        V = F.label ? `${F.label}: ${Z}` : Z,
        K = uGt(F.x + F.width / 2, F.y, Z);
      z.push(`<g class="xychart-bar-group"><rect x="${Mr(F.x)}" y="${Mr(F.y)}" width="${Mr(F.width)}" height="${Mr(F.height)}" fill="transparent"/><title>${E1(V)}</title>` + K + "</g>");
    }
  }
  for (const F of r.lines) {
    if (F.points.length === 0) continue;
    const q = oTr(F.points);
    u.push(`<path d="${q}" class="xychart-line-shadow xychart-color-${F.colorIndex}" transform="translate(0,2)"/>`), u.push(`<path d="${q}" class="xychart-line xychart-color-${F.colorIndex}"/>`);
  }
  const B = [];
  if (l || g) {
    const F = new Map();
    for (const H of r.legend) H.type === "line" && F.set(H.seriesIndex, H.label);
    const q = new Map();
    for (const H of r.lines) for (const Z of H.points) {
      const V = Mr(Z.x);
      q.has(V) || q.set(V, []), q.get(V).push({
        x: Z.x,
        y: Z.y,
        value: Z.value,
        label: Z.label,
        seriesIndex: H.seriesIndex,
        colorIndex: H.colorIndex
      });
    }
    for (const H of q.values()) {
      const Z = H[0].x,
        V = H[0].label || "";
      if (l && H.length > 1) {
        const K = Math.min(...H.map(Q => Q.y)),
          X = Math.max(...H.map(Q => Q.y)),
          J = Qm.dotRadius * 3,
          te = `<rect x="${Mr(Z - J)}" y="${Mr(K - J)}" width="${Mr(J * 2)}" height="${Mr(X - K + J * 2)}" fill="transparent" class="xychart-hit"/>`,
          ne = H.map(Q => ({
            text: iLe(Q.value),
            legendLabel: F.get(Q.seriesIndex) || `Line ${Q.seriesIndex + 1}`
          })),
          ie = sTr(Z, K - Qm.dotRadius, V, ne),
          W = ne.map(Q => Q.text),
          oe = V ? `${V}: ${W.join(" \xB7 ")}` : W.join(" \xB7 ");
        let le = `<g class="xychart-dot-group">${te}`;
        for (const Q of H) {
          const ce = ` data-value="${Q.value}"${Q.label ? ` data-label="${E1(Q.label)}"` : ""}`;
          le += `<circle cx="${Mr(Q.x)}" cy="${Mr(Q.y)}" r="${Qm.dotRadius}" class="xychart-dot xychart-color-${Q.colorIndex}"${ce}/>`;
        }
        le += `<title>${E1(oe)}</title>${ie}</g>`, B.push(le);
      } else if (l) {
        const K = H[0],
          X = ` data-value="${K.value}"${K.label ? ` data-label="${E1(K.label)}"` : ""}`,
          J = iLe(K.value),
          te = K.label ? `${K.label}: ${J}` : J,
          ne = uGt(Z, K.y - Qm.dotRadius, J),
          ie = g ? `<circle cx="${Mr(Z)}" cy="${Mr(K.y)}" r="${Qm.dotRadius * 3}" fill="transparent" class="xychart-hit"/>` : "";
        B.push(`<g class="xychart-dot-group">${ie}<circle cx="${Mr(K.x)}" cy="${Mr(K.y)}" r="${Qm.dotRadius}" class="xychart-dot xychart-color-${K.colorIndex}"${X}/><title>${E1(te)}</title>${ne}</g>`);
      } else for (const K of H) {
        const X = ` data-value="${K.value}"${K.label ? ` data-label="${E1(K.label)}"` : ""}`;
        u.push(`<circle cx="${Mr(K.x)}" cy="${Mr(K.y)}" r="${Qm.dotRadius}" class="xychart-dot xychart-color-${K.colorIndex}"${X}/>`);
      }
    }
  }
  for (const F of r.xAxis.ticks) u.push(`<text x="${F.labelX}" y="${F.labelY}" text-anchor="${F.textAnchor}" font-size="${Qm.labelSize}" font-weight="${Qm.labelWeight}" dy="${M0}" class="xychart-label">${E1(F.label)}</text>`);
  for (const F of r.yAxis.ticks) u.push(`<text x="${F.labelX}" y="${F.labelY}" text-anchor="${F.textAnchor}" font-size="${Qm.labelSize}" font-weight="${Qm.labelWeight}" dy="${M0}" class="xychart-label">${E1(F.label)}</text>`);
  if (r.xAxis.title) {
    const F = r.xAxis.title,
      q = F.rotate ? ` transform="rotate(${F.rotate},${F.x},${F.y})"` : "";
    u.push(`<text x="${F.x}" y="${F.y}" text-anchor="middle"${q} font-size="${Qm.axisTitleSize}" font-weight="${Qm.axisTitleWeight}" dy="${M0}" class="xychart-axis-title">${E1(F.text)}</text>`);
  }
  if (r.yAxis.title) {
    const F = r.yAxis.title,
      q = F.rotate ? ` transform="rotate(${F.rotate},${F.x},${F.y})"` : "";
    u.push(`<text x="${F.x}" y="${F.y}" text-anchor="middle"${q} font-size="${Qm.axisTitleSize}" font-weight="${Qm.axisTitleWeight}" dy="${M0}" class="xychart-axis-title">${E1(F.text)}</text>`);
  }
  r.title && u.push(`<text x="${r.title.x}" y="${r.title.y}" text-anchor="middle" font-size="${Qm.titleSize}" font-weight="${Qm.titleWeight}" dy="${M0}" class="xychart-title">${E1(r.title.text)}</text>`);
  for (const F of r.legend) {
    if (F.type === "bar") u.push(`<rect x="${F.x}" y="${F.y - 14 / 2}" width="14" height="14" rx="3" class="xychart-bar xychart-color-${F.colorIndex}"/>`);else {
      const V = F.y;
      u.push(`<line x1="${F.x}" y1="${V}" x2="${F.x + 14}" y2="${V}" stroke-width="${Qm.lineWidth}" stroke-linecap="round" class="xychart-legend-line xychart-color-${F.colorIndex}"/>`);
    }
    u.push(`<text x="${F.x + 14 + 6}" y="${F.y}" text-anchor="start" font-size="${Qm.legendSize}" font-weight="${Qm.legendWeight}" dy="${M0}" class="xychart-label">${E1(F.label)}</text>`);
  }
  for (const F of z) u.push(F);
  for (const F of B) u.push(F);
  return u.push("</svg>"), u.join(`
`);
}
function rTr(r, e, a, s, l) {
  const u = s ?? Jge,
    p = new Set();
  for (const x of r.bars) p.add(x.colorIndex);
  for (const x of r.lines) p.add(x.colorIndex);
  const m = [];
  for (const x of [...p].sort((C, E) => C - E)) {
    const C = x === 0 ? `var(--accent, ${Jge})` : NUt(x, u, l);
    m.push(`    --xychart-color-${x}: ${C};`), m.push(`    --xychart-bar-fill-${x}: color-mix(in srgb, var(--bg) 75%, var(--xychart-color-${x}) 25%);`);
  }
  const b = [];
  for (const x of [...p].sort((C, E) => C - E)) {
    const C = `var(--xychart-color-${x})`;
    b.push(`  .xychart-bar.xychart-color-${x} { stroke: ${C}; fill: var(--xychart-bar-fill-${x}); }`), b.push(`  path.xychart-color-${x}, line.xychart-color-${x} { stroke: ${C}; }`), b.push(`  circle.xychart-color-${x} { fill: ${C}; }`);
  }
  const g = e ? `
  .xychart-tip { opacity: 0; pointer-events: none; }
  .xychart-tip-bg { fill: var(--_text); filter: drop-shadow(0 1px 3px color-mix(in srgb, var(--fg) 20%, transparent)); }
  .xychart-tip-text { fill: var(--bg); font-size: ${kd.fontSize}px; font-weight: ${kd.fontWeight}; }
  .xychart-tip-ptr { fill: var(--_text); }
  .xychart-bar-group:hover .xychart-tip,
  .xychart-dot-group:hover .xychart-tip { opacity: 1; }` : "",
    _ = m.length > 0 ? `
  svg {
${m.join(`
`)}
  }` : "";
  return {
    style: `<style>
  .xychart-grid { fill: var(--_inner-stroke); stroke: none; opacity: 0.65; }
  .xychart-bar { stroke-width: 1.5; }
  .xychart-line { fill: none; stroke-width: ${Qm.lineWidth}; stroke-linecap: round; stroke-linejoin: round; }
  .xychart-line-shadow { fill: none; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; opacity: 0.12; }
  .xychart-dot { stroke: var(--bg); stroke-width: 2; }
  .xychart-label { fill: var(--_text-muted); }
  .xychart-axis-title { fill: var(--_text-sec); }
  .xychart-title { fill: var(--_text); }${_}
${b.join(`
`)}${g}
</style>`,
    defs: ""
  };
}
function iTr(r, e, a, s, l) {
  const u = Math.min(l, a / 2, s / 2);
  return u <= 0 ? `M${Mr(r)},${Mr(e)} h${Mr(a)} v${Mr(s)} h${Mr(-a)} Z` : [`M${Mr(r)},${Mr(e + u)}`, `Q${Mr(r)},${Mr(e)} ${Mr(r + u)},${Mr(e)}`, `L${Mr(r + a - u)},${Mr(e)}`, `Q${Mr(r + a)},${Mr(e)} ${Mr(r + a)},${Mr(e + u)}`, `L${Mr(r + a)},${Mr(e + s - u)}`, `Q${Mr(r + a)},${Mr(e + s)} ${Mr(r + a - u)},${Mr(e + s)}`, `L${Mr(r + u)},${Mr(e + s)}`, `Q${Mr(r)},${Mr(e + s)} ${Mr(r)},${Mr(e + s - u)}`, "Z"].join(" ");
}
function aTr(r, e, a, s, l) {
  const u = Math.min(l, a / 2, s / 2);
  return u <= 0 ? `M${Mr(r)},${Mr(e)} h${Mr(a)} v${Mr(s)} h${Mr(-a)} Z` : [`M${Mr(r + u)},${Mr(e)}`, `L${Mr(r + a - u)},${Mr(e)}`, `Q${Mr(r + a)},${Mr(e)} ${Mr(r + a)},${Mr(e + u)}`, `L${Mr(r + a)},${Mr(e + s - u)}`, `Q${Mr(r + a)},${Mr(e + s)} ${Mr(r + a - u)},${Mr(e + s)}`, `L${Mr(r + u)},${Mr(e + s)}`, `Q${Mr(r)},${Mr(e + s)} ${Mr(r)},${Mr(e + s - u)}`, `L${Mr(r)},${Mr(e + u)}`, `Q${Mr(r)},${Mr(e)} ${Mr(r + u)},${Mr(e)}`, "Z"].join(" ");
}
function oTr(r) {
  if (r.length === 0) return "";
  if (r.length === 1) return `M${Mr(r[0].x)},${Mr(r[0].y)}`;
  if (r.length === 2) return `M${Mr(r[0].x)},${Mr(r[0].y)} L${Mr(r[1].x)},${Mr(r[1].y)}`;
  const e = r.length,
    a = [],
    s = [];
  for (let m = 0; m < e - 1; m++) a.push(r[m + 1].x - r[m].x), s.push(a[m] === 0 ? 0 : (r[m + 1].y - r[m].y) / a[m]);
  const l = new Array(e).fill(0);
  if (e > 2) {
    const m = new Array(e).fill(0),
      b = new Array(e).fill(0);
    for (let g = 1; g < e - 1; g++) {
      const _ = 2 * (a[g - 1] + a[g]),
        k = 3 * (s[g] - s[g - 1]);
      if (g === 1) m[g] = a[g] / _, b[g] = k / _;else {
        const x = _ - a[g - 1] * m[g - 1];
        m[g] = a[g] / x, b[g] = (k - a[g - 1] * b[g - 1]) / x;
      }
    }
    for (let g = e - 2; g >= 1; g--) l[g] = b[g] - m[g] * l[g + 1];
  }
  const u = new Array(e).fill(0);
  for (let m = 0; m < e - 1; m++) u[m] = s[m] - a[m] * (2 * l[m] + l[m + 1]) / 3;
  u[e - 1] = s[e - 2] + a[e - 2] * l[e - 2] / 3;
  let p = `M${Mr(r[0].x)},${Mr(r[0].y)}`;
  for (let m = 0; m < e - 1; m++) {
    const b = a[m] / 3,
      g = r[m].x + b,
      _ = r[m].y + u[m] * b,
      k = r[m + 1].x - b,
      x = r[m + 1].y - u[m + 1] * b;
    p += ` C${Mr(g)},${Mr(_)} ${Mr(k)},${Mr(x)} ${Mr(r[m + 1].x)},${Mr(r[m + 1].y)}`;
  }
  return p;
}
function sTr(r, e, a, s) {
  const m = R0(a, kd.fontSize, 600),
    b = Math.max(...s.map(j => {
      const L = R0(j.legendLabel, kd.fontSize, kd.fontWeight),
        z = R0(j.text, kd.fontSize, kd.fontWeight);
      return L + 10 + z;
    })),
    g = Math.max(m, b) + kd.padX * 2,
    _ = 26 + s.length * 20 + 6,
    k = Math.max(kd.minY, e - kd.offsetY - _ - kd.pointerSize),
    x = r - g / 2,
    C = r,
    E = k + _,
    A = kd.pointerSize,
    $ = `<polygon points="${Mr(C - A)},${Mr(E)} ${Mr(C + A)},${Mr(E)} ${Mr(C)},${Mr(E + A)}" class="xychart-tip xychart-tip-ptr"/>`;
  let I = `<rect x="${Mr(x)}" y="${Mr(k)}" width="${Mr(g)}" height="${_}" rx="${kd.rx}" class="xychart-tip xychart-tip-bg"/>`;
  I += $;
  let R = k + 6 + 20 / 2;
  I += `<text x="${Mr(r)}" y="${Mr(R)}" text-anchor="middle" font-weight="600" font-size="${kd.fontSize}" dy="${M0}" class="xychart-tip xychart-tip-text">${E1(a)}</text>`;
  const M = x + kd.padX,
    P = x + g - kd.padX;
  for (const j of s) R += 20, I += `<text x="${Mr(M)}" y="${Mr(R)}" text-anchor="start" font-size="${kd.fontSize}" font-weight="${kd.fontWeight}" dy="${M0}" class="xychart-tip xychart-tip-text">${E1(j.legendLabel)}</text>`, I += `<text x="${Mr(P)}" y="${Mr(R)}" text-anchor="end" font-size="${kd.fontSize}" font-weight="${kd.fontWeight}" dy="${M0}" class="xychart-tip xychart-tip-text">${E1(j.text)}</text>`;
  return I;
}
function uGt(r, e, a) {
  const l = R0(a, kd.fontSize, kd.fontWeight) + kd.padX * 2,
    u = kd.height,
    p = Math.max(kd.minY, e - kd.offsetY - u - kd.pointerSize),
    m = r - l / 2,
    b = r,
    g = p + u / 2,
    _ = r,
    k = p + u,
    x = kd.pointerSize,
    C = `<polygon points="${Mr(_ - x)},${Mr(k)} ${Mr(_ + x)},${Mr(k)} ${Mr(_)},${Mr(k + x)}" class="xychart-tip xychart-tip-ptr"/>`;
  return `<rect x="${Mr(m)}" y="${Mr(p)}" width="${Mr(l)}" height="${u}" rx="${kd.rx}" class="xychart-tip xychart-tip-bg"/>` + C + `<text x="${Mr(b)}" y="${Mr(g)}" text-anchor="middle" dy="${M0}" class="xychart-tip xychart-tip-text">${E1(a)}</text>`;
}
function iLe(r) {
  return Number.isInteger(r) ? r.toLocaleString("en-US") : r.toFixed(Math.abs(r) < 10 ? 1 : 0);
}
function Mr(r) {
  return String(Math.round(r * 10) / 10);
}
function E1(r) {
  return r.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function cTr(r) {
  const e = r.trim().split(/[\n;]/)[0]?.trim().toLowerCase() ?? "";
  return /^xychart(-beta)?\b/.test(e) ? "xychart" : /^sequencediagram\s*$/.test(e) ? "sequence" : /^classdiagram\s*$/.test(e) ? "class" : /^erdiagram\s*$/.test(e) ? "er" : "flowchart";
}
function lTr(r) {
  return {
    bg: r.bg ?? oLe.bg,
    fg: r.fg ?? oLe.fg,
    line: r.line,
    accent: r.accent,
    muted: r.muted,
    surface: r.surface,
    border: r.border
  };
}
function aLe(r, e = {}) {
  r = WSr(r);
  const a = lTr(e),
    s = e.font ?? "Inter",
    l = e.transparent ?? !1,
    u = cTr(r),
    p = r.split(`
`).map(m => m.trim()).filter(m => m.length > 0 && !m.startsWith("%%"));
  switch (u) {
    case "sequence":
      {
        const m = vUt(p),
          b = wAr(m, e);
        return _Ar(b, a, s, l);
      }
    case "class":
      {
        const m = kUt(p),
          b = IAr(m, e);
        return RAr(b, a, s, l);
      }
    case "er":
      {
        const m = SUt(p),
          b = qAr(m, e);
        return UAr(b, a, s, l);
      }
    case "xychart":
      {
        const m = AUt(p),
          b = XAr(m, e);
        return nTr(b, a, s, l, e.interactive ?? !1);
      }
    case "flowchart":
    default:
      {
        const m = qje(r),
          b = ZEr(m, e);
        return KEr(b, a, s, l);
      }
  }
}
async function dGt(r, e = {}) {
  return aLe(r, e);
}