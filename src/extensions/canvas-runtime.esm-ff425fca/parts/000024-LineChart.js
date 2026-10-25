function LineChart({
  categories: e = [],
  series: n = [],
  height: t = DEFAULT_CHART_HEIGHT,
  fill: a = !1,
  valueSuffix: r = "",
  valuePrefix: s = "",
  showValues: i = !1,
  showHoverGuide: o = !0,
  beginAtZero: l = !0,
  yMin: c,
  yMax: u,
  referenceLines: p,
  style: d
}) {
  const {
      tokens: m,
      chart: g,
      radius: h,
      typography: b
    } = useHostTheme(),
    {
      ref: f,
      width: y
    } = useMeasuredWidth();
  n = n.map(e => ({
    ...e,
    data: e.data ?? []
  }));
  const {
      tip: _,
      show: x,
      hide: k
    } = useTooltip(),
    w = e.length,
    $ = n.length;
  if (0 === w || 0 === $) return emptyState(t, m, d, h, b);
  const v = Math.max(y, 1),
    j = VERTICAL_MARGINS,
    C = Math.max(v - j.left - j.right, 1),
    S = Math.max(t - j.top - j.bottom, 1),
    E = fitStride(w, C, estLabelWidthPx(e, 12)),
    A = (p ?? []).map(e => e.value).filter(e => Number.isFinite(e));
  let N = Number.POSITIVE_INFINITY,
    T = 0;
  for (const e of n) for (const n of e.data) {
    const e = sanitize(n);
    N = Math.min(N, e), T = Math.max(T, e);
  }
  Number.isFinite(N) || (N = 0);
  const F = buildScale(N, T, {
      beginAtZero: l,
      yMin: c,
      yMax: u,
      extra: A
    }),
    R = n.map((e, n) => {
      return t = n, a = e.tone, seriesColor(t, a, g.sequence, g.palette);
      var t, a;
    }),
    P = svgTextProps(m, b.fontFamily),
    L = o && _ ? Math.max(j.left, Math.min(j.left + C, _.x)) : null;
  return (0, import_jsx_runtime3.jsxs)("div", {
    ref: f,
    style: mergeStyle({
      width: "100%",
      minWidth: 0,
      position: "relative"
    }, d),
    onMouseLeave: k,
    children: [(0, import_jsx_runtime3.jsxs)("svg", {
      width: v,
      height: t,
      viewBox: `0 0 ${v} ${t}`,
      role: "img",
      "aria-label": "Line chart",
      style: {
        display: "block",
        width: "100%",
        height: `${t}px`
      },
      children: [renderYAxis(v, t, j, F, m, r, s, b.fontFamily), n.map((n, t) => {
        const o = R[t],
          l = n.data.map((e, n) => {
            return {
              x: (a = n, 1 === w ? j.left + C / 2 : j.left + C * a / (w - 1)),
              y: (t = e, j.top + S - valueFrac(F, t) * S)
            };
            var t, a;
          });
        if (0 === l.length) return null;
        const c = l.map((e, n) => `${0 === n ? "M" : "L"} ${e.x} ${e.y}`).join(" "),
          u = a && l.length >= 2 ? [`M ${l[0].x} ${j.top + S}`, ...l.map(e => `L ${e.x} ${e.y}`), `L ${l[l.length - 1].x} ${j.top + S}`, "Z"].join(" ") : void 0;
        return (0, import_jsx_runtime3.jsxs)("g", {
          children: [u ? (0, import_jsx_runtime3.jsx)("path", {
            d: u,
            fill: o,
            fillOpacity: .12,
            stroke: "none"
          }) : null, (0, import_jsx_runtime3.jsx)("path", {
            d: c,
            fill: "none",
            stroke: o,
            strokeWidth: 2,
            strokeLinecap: "round",
            strokeLinejoin: "round"
          }), w <= 20 ? l.map((t, a) => {
            const r = e[a] ?? a;
            return (0, import_jsx_runtime3.jsx)("circle", {
              cx: t.x,
              cy: t.y,
              r: 2.5,
              fill: o
            }, `${n.name}-${r}`);
          }) : null, i && w <= 20 ? l.map((t, a) => {
            const i = e[a] ?? a,
              o = sanitize(n.data[a] ?? 0);
            return (0, import_jsx_runtime3.jsx)("text", {
              x: t.x,
              y: Math.max(t.y - 7, j.top + 2),
              textAnchor: "middle",
              fill: m.text.primary,
              fontFamily: b.fontFamily,
              fontSize: canvasTypography.small.fontSize,
              fontWeight: 500,
              children: formatWithAffix(o, s, r)
            }, `label-${n.name}-${i}`);
          }) : null]
        }, n.name);
      }), e.map((a, r) => {
        const s = 1 === w ? j.left : j.left + C * r / (w - 1),
          i = 1 === w ? C : C / (w - 1);
        return (0, import_jsx_runtime3.jsxs)("g", {
          children: [(0, import_jsx_runtime3.jsx)("rect", {
            x: s - i / 2,
            y: j.top,
            width: i,
            height: S,
            fill: "transparent",
            onMouseMove: t => {
              const a = t.currentTarget.ownerSVGElement.getBoundingClientRect();
              ((t, a, r) => {
                const s = n.map((e, n) => ({
                  color: R[n],
                  name: e.name,
                  value: sanitize(e.data[t] ?? 0)
                }));
                x(a, r, e[t], s);
              })(r, t.clientX - a.left, t.clientY - a.top);
            }
          }), (w - 1 - r) % E == 0 ? (0, import_jsx_runtime3.jsx)("text", {
            x: s,
            y: t - canvasSpacing[1],
            textAnchor: "middle",
            ...P,
            children: truncateLabel(a)
          }) : null]
        }, a);
      }), renderReferenceLines("horizontal", v, t, j, F, p, m, g.palette, b.fontFamily), null !== L ? (0, import_jsx_runtime3.jsx)("line", {
        "data-hover-guide": "true",
        x1: L,
        x2: L,
        y1: j.top,
        y2: j.top + S,
        stroke: m.stroke.focused,
        strokeDasharray: "4 4",
        strokeLinecap: "round",
        strokeWidth: 1.5,
        opacity: .72,
        pointerEvents: "none",
        vectorEffect: "non-scaling-stroke"
      }) : null]
    }), _ ? (0, import_jsx_runtime3.jsx)(TooltipOverlay, {
      tip: _,
      t: m,
      containerWidth: v,
      suffix: r,
      prefix: s
    }) : null, (0, import_jsx_runtime3.jsx)(Legend, {
      items: n.map((e, n) => ({
        name: e.name,
        color: R[n]
      })),
      t: m
    })]
  });
}
function polarToCartesian(e, n, t, a) {
  const r = (a - 90) * Math.PI / 180;
  return {
    x: e + t * Math.cos(r),
    y: n + t * Math.sin(r)
  };
}
function arcPath(e, n, t, a, r) {
  const s = polarToCartesian(e, n, t, r);
  return `A ${t} ${t} 0 ${r - a > 180 ? 1 : 0} 1 ${s.x} ${s.y}`;
}
function slicePath(e, n, t, a, r, s, i) {
  if (!e) {
    const e = polarToCartesian(n, t, a, s);
    return [`M ${n} ${t}`, `L ${e.x} ${e.y}`, arcPath(n, t, a, s, i), "Z"].join(" ");
  }
  const o = polarToCartesian(n, t, a, s),
    l = polarToCartesian(n, t, r, i),
    c = polarToCartesian(n, t, r, s),
    u = i - s > 180 ? 1 : 0;
  return [`M ${o.x} ${o.y}`, arcPath(n, t, a, s, i), `L ${l.x} ${l.y}`, `A ${r} ${r} 0 ${u} 0 ${c.x} ${c.y}`, "Z"].join(" ");
}
function PieChart({
  data: e = [],
  size: n = DEFAULT_PIE_SIZE,
  donut: t = !1,
  style: a
}) {
  const {
      tokens: r,
      chart: s,
      radius: i,
      typography: o
    } = useHostTheme(),
    [l, c] = (0, import_react4.useState)(null),
    u = e.map((e, n) => ({
      ...e,
      value: sanitize(e.value),
      color: toneToColor(e.tone, s.palette) ?? s.sequence[n % s.sequence.length]
    })),
    p = u.reduce((e, n) => e + n.value, 0);
  if (0 === u.length || p <= 0) return emptyState(n, r, a, i, o);
  const d = n / 2,
    m = n / 2,
    g = Math.max(n / 2 - canvasSpacing[2], 16),
    h = t ? .55 * g : 0,
    b = g + 4,
    f = u.filter(e => e.value > 0),
    y = 1 === f.length,
    _ = y ? u.findIndex(e => e.value > 0) : null,
    x = [];
  if (!y) {
    let e = 0;
    for (let n = 0; n < u.length; n++) {
      const a = u[n],
        r = e + a.value / p * 360;
      a.value > 0 && x.push({
        d: slicePath(t, d, m, g, h, e, r),
        dHover: slicePath(t, d, m, b, h, e, r),
        color: a.color,
        label: a.label,
        value: a.value,
        dataIndex: n
      }), e = r;
    }
  }
  const k = null !== l ? u[l] : void 0;
  return (0, import_jsx_runtime3.jsxs)("div", {
    style: mergeStyle({
      width: "100%",
      minWidth: 0,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: `${canvasSpacing[3]}px`,
      position: "relative"
    }, a),
    onMouseLeave: () => c(null),
    children: [(0, import_jsx_runtime3.jsxs)("svg", {
      width: n + 8,
      height: n + 8,
      viewBox: `-4 -4 ${n + 8} ${n + 8}`,
      role: "img",
      "aria-label": "Pie chart",
      style: {
        display: "block"
      },
      children: [y ? (0, import_jsx_runtime3.jsxs)("g", {
        onMouseEnter: () => c(_),
        onMouseLeave: () => c(null),
        children: [(0, import_jsx_runtime3.jsx)("circle", {
          cx: d,
          cy: m,
          r: l === _ ? b : g,
          fill: f[0].color,
          style: {
            transition: "r 120ms ease"
          }
        }), t ? (0, import_jsx_runtime3.jsx)("circle", {
          cx: d,
          cy: m,
          r: h,
          fill: r.bg.editor
        }) : null]
      }) : x.map(e => (0, import_jsx_runtime3.jsx)("path", {
        d: l === e.dataIndex ? e.dHover : e.d,
        fill: e.color,
        fillOpacity: null === l || l === e.dataIndex ? 1 : .4,
        style: {
          transition: "d 120ms ease, fill-opacity 120ms ease"
        },
        onMouseEnter: () => c(e.dataIndex),
        onMouseLeave: () => c(null)
      }, e.label)), t ? (0, import_jsx_runtime3.jsxs)("g", {
        style: {
          pointerEvents: "none"
        },
        children: [(0, import_jsx_runtime3.jsx)("text", {
          x: d,
          y: m - 5,
          textAnchor: "middle",
          dominantBaseline: "middle",
          fill: r.text.primary,
          fontFamily: o.fontFamily,
          fontSize: canvasTypography.body.fontSize,
          fontWeight: 600,
          children: formatValue(p)
        }), (0, import_jsx_runtime3.jsx)("text", {
          x: d,
          y: m + 12,
          textAnchor: "middle",
          dominantBaseline: "middle",
          fill: r.text.tertiary,
          fontFamily: o.fontFamily,
          fontSize: canvasTypography.small.fontSize,
          children: "Total"
        })]
      }) : null]
    }), k && k.value > 0 ? (0, import_jsx_runtime3.jsxs)("div", {
      style: {
        position: "absolute",
        top: `${n + 12}px`,
        left: "50%",
        transform: "translateX(-50%)",
        pointerEvents: "none",
        zIndex: 10,
        padding: `${canvasSpacing[1.5]}px ${canvasSpacing[2]}px`,
        background: r.bg.chrome,
        border: `1px solid ${r.stroke.primary}`,
        borderRadius: `${i.lg}px`,
        fontFamily: o.fontFamily,
        fontSize: canvasTypography.small.fontSize,
        lineHeight: canvasTypography.small.lineHeight,
        color: r.text.primary,
        whiteSpace: "nowrap",
        display: "flex",
        alignItems: "center",
        gap: `${canvasSpacing[1.5]}px`
      },
      children: [(0, import_jsx_runtime3.jsx)("span", {
        style: {
          width: "8px",
          height: "8px",
          borderRadius: `${canvasRadius.full}px`,
          background: k.color,
          flexShrink: 0
        }
      }), (0, import_jsx_runtime3.jsx)("span", {
        style: {
          color: r.text.secondary
        },
        children: k.label
      }), (0, import_jsx_runtime3.jsx)("span", {
        style: {
          fontWeight: 600,
          fontVariantNumeric: "tabular-nums"
        },
        children: formatValue(k.value)
      }), (0, import_jsx_runtime3.jsx)("span", {
        style: {
          color: r.text.tertiary
        },
        children: formatPercent(k.value / p * 100)
      })]
    }) : null, (0, import_jsx_runtime3.jsx)("div", {
      style: {
        width: "100%",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: `${canvasSpacing[2]}px ${canvasSpacing[3]}px`
      },
      children: u.map((e, n) => {
        const t = p > 0 ? e.value / p * 100 : 0,
          a = null === l || l === n;
        return (0, import_jsx_runtime3.jsxs)("div", {
          style: {
            display: "inline-flex",
            alignItems: "center",
            gap: `${canvasSpacing[1.5]}px`,
            color: r.text.secondary,
            fontFamily: o.fontFamily,
            fontSize: canvasTypography.small.fontSize,
            lineHeight: canvasTypography.small.lineHeight,
            opacity: a ? 1 : .4,
            transition: "opacity 120ms ease",
            cursor: "default"
          },
          onMouseEnter: () => c(n),
          onMouseLeave: () => c(null),
          children: [(0, import_jsx_runtime3.jsx)("span", {
            style: {
              width: `${canvasSpacing[2]}px`,
              height: `${canvasSpacing[2]}px`,
              borderRadius: `${canvasRadius.full}px`,
              background: e.color
            }
          }), (0, import_jsx_runtime3.jsx)("span", {
            children: truncateLabel(e.label, 18)
          }), (0, import_jsx_runtime3.jsx)("span", {
            style: {
              color: r.text.tertiary
            },
            children: formatPercent(t)
          })]
        }, e.label);
      })
    })]
  });
}
var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1),
  import_react5 = __toESM(require_react(), 1);
function CollapsibleSection({
  title: e,
  leading: n,
  count: t,
  trailing: a,
  children: r,
  defaultOpen: s = !1,
  style: i
}) {
  const {
      tokens: o,
      typography: l
    } = useHostTheme(),
    [c, u] = (0, import_react5.useState)(s),
    p = (0, import_react5.useId)(),
    d = (0, import_react5.useCallback)(() => {
      u(e => !e);
    }, []),
    m = {
      boxSizing: "border-box",
      appearance: "none",
      border: "none",
      background: "transparent",
      margin: 0,
      padding: `${canvasSpacing[2]}px 0`,
      width: "100%",
      minWidth: 0,
      display: "flex",
      alignItems: "center",
      gap: `${canvasSpacing[2]}px`,
      cursor: "pointer",
      textAlign: "left",
      color: o.text.primary,
      fontFamily: l.fontFamily,
      transition: "color 100ms ease"
    },
    g = {
      color: o.text.quaternary,
      display: "inline-flex",
      flexShrink: 0
    },
    h = {
      flex: 1,
      minWidth: 0,
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
      color: o.text.primary,
      fontFamily: l.fontFamily,
      fontSize: l.body.fontSize,
      lineHeight: l.body.lineHeight,
      fontWeight: l.body.fontWeight
    },
    b = {
      flexShrink: 0,
      color: o.text.secondary,
      fontVariantNumeric: "tabular-nums",
      fontSize: l.body.fontSize,
      lineHeight: l.body.lineHeight
    },
    f = {
      flexShrink: 0,
      display: "inline-flex",
      alignItems: "center",
      color: o.text.tertiary,
      fontVariantNumeric: "tabular-nums",
      fontSize: l.body.fontSize,
      lineHeight: l.body.lineHeight
    },
    y = {
      paddingLeft: `${canvasSpacing[5]}px`,
      paddingBottom: `${canvasSpacing[2]}px`,
      minWidth: 0
    };
  return (0, import_jsx_runtime4.jsxs)("div", {
    style: mergeStyle({
      boxSizing: "border-box",
      display: "flex",
      flexDirection: "column",
      minWidth: 0,
      width: "100%"
    }, i),
    children: [(0, import_jsx_runtime4.jsxs)("button", {
      type: "button",
      onClick: d,
      "aria-expanded": c,
      "aria-controls": p,
      style: m,
      children: [(0, import_jsx_runtime4.jsx)("span", {
        style: g,
        children: (0, import_jsx_runtime4.jsx)(CanvasChevron, {
          expanded: c
        })
      }), null != n ? (0, import_jsx_runtime4.jsx)("span", {
        style: {
          flexShrink: 0
        },
        children: n
      }) : null, (0, import_jsx_runtime4.jsx)("span", {
        style: h,
        children: e
      }), null != t ? (0, import_jsx_runtime4.jsx)("span", {
        style: b,
        children: t
      }) : null, null != a ? (0, import_jsx_runtime4.jsx)("span", {
        style: f,
        children: a
      }) : null]
    }), c ? (0, import_jsx_runtime4.jsx)("div", {
      id: p,
      style: y,
      children: r
    }) : null]
  });
}
function findBackEdges(e, n, t) {
  const a = new Map();
  for (const n of e) a.set(n, []);
  for (let e = 0; e < n.length; e++) {
    const r = n[e];
    t.has(r.from) && t.has(r.to) && a.get(r.from).push({
      to: r.to,
      idx: e
    });
  }
  const r = new Map();
  for (const n of e) r.set(n, 0);
  const s = new Set();
  function i(e) {
    r.set(e, 1);
    for (const {
      to: n,
      idx: t
    } of a.get(e) ?? []) {
      const e = r.get(n);
      1 === e ? s.add(t) : 0 === e && i(n);
    }
    r.set(e, 2);
  }
  for (const n of e) 0 === r.get(n) && i(n);
  return s;
}
var DEFAULT_NODE_W = 160,
  DEFAULT_NODE_H = 40,
  DEFAULT_RANK_GAP = 64,
  DEFAULT_NODE_GAP = 48,
  DEFAULT_PAD = 24;
function computeDAGLayout(e) {
  const {
      nodes: n = [],
      edges: t = [],
      direction: a = "vertical",
      nodeWidth: r = DEFAULT_NODE_W,
      nodeHeight: s = DEFAULT_NODE_H,
      rankGap: i = DEFAULT_RANK_GAP,
      nodeGap: o = DEFAULT_NODE_GAP,
      padding: l = DEFAULT_PAD
    } = e,
    c = "horizontal" === a,
    u = n.map(e => e.id),
    p = new Set(u),
    d = findBackEdges(u, t, p),
    m = new Map(),
    g = new Map();
  for (const e of u) m.set(e, []), g.set(e, 0);
  for (let e = 0; e < t.length; e++) {
    if (d.has(e)) continue;
    const n = t[e];
    p.has(n.from) && p.has(n.to) && (m.get(n.from).push(n.to), g.set(n.to, (g.get(n.to) ?? 0) + 1));
  }
  const h = new Map(),
    b = [];
  for (const e of u) 0 === (g.get(e) ?? 0) && (h.set(e, 0), b.push(e));
  0 === b.length && n.length > 0 && (h.set(u[0], 0), b.push(u[0]));
  let f = 0;
  for (; f < b.length;) {
    const e = b[f++],
      n = h.get(e);
    for (const t of m.get(e) ?? []) {
      const e = h.get(t);
      (void 0 === e || n + 1 > e) && (h.set(t, n + 1), b.push(t));
    }
  }
  for (const e of u) h.has(e) || h.set(e, 0);
  const y = new Map();
  for (const e of u) {
    const n = h.get(e);
    y.has(n) || y.set(n, []), y.get(n).push(e);
  }
  const _ = Math.max(...h.values(), 0),
    x = [],
    k = new Map();
  let w = l;
  for (let e = 0; e <= _; e++) {
    const n = y.get(e) ?? [];
    for (let t = 0; t < n.length; t++) {
      const a = {
        id: n[t],
        rank: e,
        order: t,
        x: c ? w : l + t * (r + o),
        y: c ? l + t * (s + o) : w
      };
      x.push(a), k.set(a.id, a);
    }
    w += (c ? r : s) + i;
  }
  const $ = new Map();
  for (let e = 0; e <= _; e++) {
    const n = (y.get(e) ?? []).length,
      t = c ? n * s + (n - 1) * o : n * r + (n - 1) * o;
    $.set(e, t);
  }
  const v = Math.max(...$.values(), 0);
  for (const e of x) {
    const n = (v - ($.get(e.rank) ?? 0)) / 2;
    c ? e.y += n : e.x += n;
  }
  const j = [];
  for (let e = 0; e <= _; e++) {
    const n = y.get(e) ?? [];
    if (0 === n.length) continue;
    const t = n.map(e => k.get(e)),
      a = Math.min(...t.map(e => e.x)),
      i = Math.min(...t.map(e => e.y)),
      o = Math.max(...t.map(e => e.x + r)),
      l = Math.max(...t.map(e => e.y + s));
    j.push({
      rank: e,
      x: a,
      y: i,
      width: o - a,
      height: l - i,
      nodeIds: n
    });
  }
  const C = [];
  for (let e = 0; e < t.length; e++) {
    const n = t[e],
      a = k.get(n.from),
      i = k.get(n.to);
    if (!a || !i) continue;
    const o = d.has(e),
      l = computeAnchors(a, i, r, s, c, o);
    C.push({
      from: n.from,
      to: n.to,
      ...l,
      isBackEdge: o
    });
  }
  const S = x.map(e => e.x + r),
    E = x.map(e => e.y + s);
  return {
    nodes: x,
    edges: C,
    ranks: j,
    direction: a,
    width: Math.max(...S, 0) + l,
    height: Math.max(...E, 0) + l
  };
}
function computeAnchors(e, n, t, a, r, s) {
  if (r) {
    const r = n.x >= e.x + t,
      i = e.x >= n.x + t;
    return r || s && !i ? {
      sourceX: e.x + t,
      sourceY: e.y + a / 2,
      targetX: n.x,
      targetY: n.y + a / 2
    } : i || s ? {
      sourceX: e.x,
      sourceY: e.y + a / 2,
      targetX: n.x + t,
      targetY: n.y + a / 2
    } : {
      sourceX: e.x + t / 2,
      sourceY: e.y + (n.y > e.y ? a : 0),
      targetX: n.x + t / 2,
      targetY: n.y + (n.y > e.y ? 0 : a)
    };
  }
  const i = n.y >= e.y + a,
    o = e.y >= n.y + a;
  return i || s && !o ? {
    sourceX: e.x + t / 2,
    sourceY: e.y + a,
    targetX: n.x + t / 2,
    targetY: n.y
  } : o || s ? {
    sourceX: e.x + t / 2,
    sourceY: e.y,
    targetX: n.x + t / 2,
    targetY: n.y + a
  } : {
    sourceX: e.x + (n.x > e.x ? t : 0),
    sourceY: e.y + a / 2,
    targetX: n.x + (n.x > e.x ? 0 : t),
    targetY: n.y + a / 2
  };
}