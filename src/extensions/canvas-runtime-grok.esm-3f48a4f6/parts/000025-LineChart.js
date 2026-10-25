function LineChart({
  points: e,
  ceiling: n,
  floor: t,
  unit: a = "",
  format: r,
  lines: i,
  secondary: s,
  labels: o,
  annotations: l,
  legend: c = !0
}) {
  const u = useGrokTheme(),
    {
      ref: m,
      width: d
    } = useBlockWidth(),
    p = (0, import_react9.useRef)(null),
    b = useMeasuredTextWidths(p),
    g = u.dataviz.categorical[0],
    h = u.dataviz.other,
    f = e => Number.isFinite(e) ? e : Number.NaN,
    _ = e.map(e => f(e.value)),
    y = [_, ...(i ?? []).map(n => n.values.slice(0, e.length).map(f))],
    x = s?.values.slice(0, e.length).map(f),
    k = finiteValues([...y.flat(), ...(x ?? [])]),
    $ = 0 === k.length ? 0 : Math.min(...k),
    w = 0 === k.length ? 0 : Math.max(...k),
    v = $ < 0 ? -niceCeiling(-$) : 0,
    j = Number.isFinite(t) ? Math.min(t, $) : void 0,
    C = Number.isFinite(n) ? n : Number.NEGATIVE_INFINITY,
    E = e => w > C && w > e ? niceCeiling(w) : C > e ? C : e + 1,
    S = void 0 !== j && j < E(j) ? j : v,
    A = E(S),
    N = lineTicks({
      floor: S,
      top: A
    }, e => yFor(e, {
      floor: S,
      top: A
    })),
    T = tickDecimals(N),
    P = e => Number(e.toFixed(T)).toLocaleString("en-US", {
      maximumFractionDigits: T
    }),
    L = svgText(u, u.text.tertiary),
    I = Number.parseFloat(L.fontSize),
    R = e => b.get(e) ?? estimateTextWidth(e, I),
    O = LINE_H - LINE_PAD_BOTTOM - LINE_PAD_TOP,
    M = e => yFor(e, {
      floor: S,
      top: A
    }),
    F = void 0 === d || d <= LINE_PAD_LEFT_MIN + LINE_PAD_RIGHT ? LINE_W : d,
    D = e => Math.max(LINE_PAD_LEFT_MIN, Math.ceil(Math.max(0, ...e.map(R))) + LINE_TICK_GAP + 4),
    G = Math.max(LINE_PAD_LEFT_MIN, Math.floor(F * LINE_GUTTER_MAX_SHARE)),
    q = N.map(e => r ? r(e) : `${P(e)}${"" === a ? "" : ` ${a}`}`),
    z = void 0 !== r || "" === a || D(q) <= G,
    B = z ? q : N.map(P),
    X = Math.min(G, D(z ? B : [...B, a])),
    H = z ? void 0 : clipText(a, X - LINE_TICK_GAP, I),
    W = void 0 === H ? 0 : Math.max(0, X - LINE_TICK_GAP - R(H)),
    U = F,
    V = U - LINE_PAD_RIGHT,
    K = V - X,
    Y = e.length > 1 ? K / (e.length - 1) : 0,
    Q = n => e.length > 1 ? X + n * Y : X + K / 2,
    Z = (e, n) => `${Q(e).toFixed(1)} ${M(n).toFixed(1)}`,
    J = e => finiteRuns(e).map(([n, t]) => {
      let a = `M${Z(n, e[n] ?? 0)}`;
      for (let r = n + 1; r <= t; r++) a += ` L${Z(r, e[r] ?? 0)}`;
      return a;
    }).join(" "),
    ee = M(Math.max(S, Math.min(0, A))),
    ne = 0 === k.length || void 0 !== i ? void 0 : finiteRuns(_).map(([e, n]) => `${J(_.map((t, a) => a >= e && a <= n ? t : Number.NaN))} L${Q(n).toFixed(1)} ${ee.toFixed(1)} L${Q(e).toFixed(1)} ${ee.toFixed(1)} Z`).join(" "),
    te = 1 === e.length || void 0 === ne && Y >= LINE_DOT_MIN_STEP,
    ae = fitXLabels(lineLabelIndices(e.map(e => e.label)).map(n => {
      const t = e[n]?.label ?? "",
        a = R(t),
        r = 1 === e.length ? a >= K ? "start" : "middle" : 0 === n || Q(n) - a / 2 < X ? "start" : n === e.length - 1 || Q(n) + a / 2 > V ? "end" : "middle",
        i = "end" === r ? V : "start" === r ? X : Q(n),
        s = "start" === r ? i : "end" === r ? i - a : i - a / 2;
      return {
        key: n,
        text: t,
        anchor: r,
        cx: i,
        left: s,
        right: s + a
      };
    })),
    re = svgText(u, u.text.secondary),
    ie = placeAnnotations((l ?? []).flatMap(n => {
      const t = y[n.line ?? 0] ?? _,
        a = "zero" === n.at ? zeroCrossing(t) : n.at,
        r = n.value ?? valueAt(t, a);
      return Number.isFinite(a) && Number.isFinite(r) ? [{
        label: n.label,
        px: Q(Math.max(0, Math.min(e.length - 1, a))),
        py: M(r),
        color: seriesColor(u, n.line ?? 0)
      }] : [];
    }), {
      left: X,
      right: V,
      top: LINE_PAD_TOP,
      bottom: LINE_PAD_TOP + O,
      fontSize: I,
      lines: [...y, ...(void 0 === x ? [] : [x])].flatMap(e => drawnRuns(e, {
        x: Q,
        y: M
      }))
    }, R),
    se = useHoveredIndex(e.map((e, n) => Q(n)), e.map(e => e.label)),
    oe = se.index,
    le = "" === a ? "" : ` ${a}`,
    ce = r ?? (e => `${formatFigure(e)}${le}`),
    ue = [];
  if (c && (void 0 !== o || void 0 !== i)) {
    void 0 !== o?.[0] && ue.push({
      name: o[0],
      color: g,
      dashed: !1
    }), (i ?? []).forEach((e, n) => {
      ue.push({
        name: e.label,
        color: seriesColor(u, n + 1),
        dashed: !1
      });
    });
    const e = o?.[1] ?? (void 0 === i ? void 0 : s?.label);
    void 0 !== s && void 0 !== e && ue.push({
      name: e,
      color: h,
      dashed: !0
    });
  }
  return 0 === e.length ? (0, import_jsx_runtime8.jsx)(EmptyChart, {}) : (0, import_jsx_runtime8.jsx)(ChartCard, {
    children: (0, import_jsx_runtime8.jsxs)("div", {
      ref: m,
      children: [0 === ue.length ? null : (0, import_jsx_runtime8.jsx)("div", {
        style: {
          ...typeStyle(u, "label", "regular", u.text.secondary),
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          columnGap: 16,
          rowGap: 4,
          marginBottom: LEGEND_GAP
        },
        children: ue.map((e, n) => (0, import_jsx_runtime8.jsxs)("span", {
          style: {
            display: "flex",
            alignItems: "center",
            gap: 6
          },
          children: [(0, import_jsx_runtime8.jsx)(LineSwatch, {
            color: e.color,
            dashed: e.dashed
          }), e.name]
        }, n))
      }), (0, import_jsx_runtime8.jsxs)("div", {
        style: {
          position: "relative"
        },
        children: [(0, import_jsx_runtime8.jsxs)("svg", {
          ref: p,
          width: "100%",
          role: "img",
          ...(void 0 === d ? {
            viewBox: `0 0 ${U} ${LINE_H}`
          } : {
            height: LINE_H
          }),
          style: {
            display: "block",
            overflow: "hidden",
            touchAction: "pan-y",
            ...(void 0 === d ? {
              maxWidth: U,
              aspectRatio: `${U} / ${LINE_H}`
            } : {})
          },
          onPointerMove: se.onPointerMove,
          onPointerDown: se.onPointerDown,
          onPointerLeave: se.onPointerLeave,
          children: [N.map((e, n) => (0, import_jsx_runtime8.jsxs)("g", {
            children: [(0, import_jsx_runtime8.jsx)("line", {
              x1: X,
              x2: V,
              y1: M(e),
              y2: M(e),
              stroke: 0 === e && S < 0 ? u.border.weak : u.border.subtle,
              shapeRendering: "crispEdges"
            }), (0, import_jsx_runtime8.jsx)("text", {
              x: X - LINE_TICK_GAP,
              y: M(e),
              textAnchor: "end",
              dominantBaseline: "middle",
              "data-measure": "",
              ...L,
              children: B[n]
            })]
          }, e)), void 0 === ne ? null : (0, import_jsx_runtime8.jsx)("path", {
            d: ne,
            fill: `${g}${u.dataviz.areaAlpha}`
          }), void 0 === oe ? null : (0, import_jsx_runtime8.jsx)("line", {
            "data-hover-guide": "",
            x1: Q(oe),
            x2: Q(oe),
            y1: LINE_PAD_TOP,
            y2: LINE_PAD_TOP + O,
            stroke: u.text.tertiary,
            strokeWidth: 1,
            strokeDasharray: HOVER_GUIDE_DASH,
            shapeRendering: "crispEdges"
          }), void 0 === x ? null : (0, import_jsx_runtime8.jsx)("path", {
            d: J(x),
            fill: "none",
            stroke: h,
            strokeWidth: 1.25,
            strokeDasharray: "3 3",
            strokeLinejoin: "round"
          }), y.map((e, n) => (0, import_jsx_runtime8.jsxs)("g", {
            children: [(0, import_jsx_runtime8.jsx)("path", {
              d: J(e),
              fill: "none",
              stroke: seriesColor(u, n),
              strokeWidth: 2,
              strokeLinejoin: "round",
              strokeLinecap: "round"
            }), e.map((e, t) => Number.isFinite(e) && (e => te || void 0 !== ne && e === oe)(t) ? (0, import_jsx_runtime8.jsx)("circle", {
              cx: Q(t),
              cy: M(e),
              r: t === oe ? 4.5 : 2.5,
              fill: t === oe ? u.bg.base : seriesColor(u, n),
              stroke: seriesColor(u, n),
              strokeWidth: t === oe ? 2 : 0
            }, t) : null)]
          }, n)), void 0 === H ? null : (0, import_jsx_runtime8.jsx)("text", {
            x: W,
            y: LINE_H - 4,
            textAnchor: "start",
            "data-measure": "",
            ...L,
            children: H
          }), ae.map(e => (0, import_jsx_runtime8.jsx)("text", {
            x: e.cx,
            y: LINE_H - 4,
            textAnchor: e.anchor,
            "data-measure": "",
            ...L,
            children: e.text
          }, e.key)), ie.map((e, n) => {
            const t = e.ty < e.py,
              a = "ring" !== e.kind;
            return (0, import_jsx_runtime8.jsxs)("g", {
              children: [(0, import_jsx_runtime8.jsx)("title", {
                children: e.title
              }), a ? (0, import_jsx_runtime8.jsx)("line", {
                x1: e.px,
                x2: e.px,
                y1: t ? e.py - 5 : e.py + 5,
                y2: t ? e.ty + 3 : e.ty - .75 * I - 3,
                stroke: u.border.strong,
                strokeWidth: 1
              }) : null, "more" === e.kind ? null : (0, import_jsx_runtime8.jsx)("circle", {
                cx: e.px,
                cy: e.py,
                r: 3.5,
                fill: e.color,
                stroke: u.bg.base,
                strokeWidth: 1.5
              }), a ? (0, import_jsx_runtime8.jsx)("text", {
                x: e.tx,
                y: e.ty,
                textAnchor: "start",
                "data-measure": "",
                paintOrder: "stroke",
                stroke: u.bg.base,
                strokeWidth: 3,
                strokeLinejoin: "round",
                ...re,
                children: e.label
              }) : null]
            }, n);
          })]
        }), void 0 === oe ? null : (0, import_jsx_runtime8.jsx)(Detail, {
          label: e[oe]?.label ?? "",
          rows: (me = oe, [...(Number.isFinite(_[me]) ? [{
            name: o?.[0] ?? "Value",
            color: g,
            value: _[me] ?? 0
          }] : []), ...(i ?? []).flatMap((e, n) => {
            const t = e.values[me];
            return void 0 !== t && Number.isFinite(t) ? [{
              name: e.label,
              color: seriesColor(u, n + 1),
              value: t
            }] : [];
          }), ...(void 0 !== s && void 0 !== s.values[me] && Number.isFinite(s.values[me]) ? [{
            name: o?.[1] ?? s.label,
            color: h,
            dashed: !0,
            value: s.values[me]
          }] : [])]),
          format: ce,
          left: Q(oe),
          chartW: U
        })]
      })]
    })
  });
  var me;
}
var PIE_HOLE_W = 54,
  PIE_LEGEND_FIGURE_MAX_SHARE = .5,
  PIE_LEGEND_TOUCH_ROW_PX = 44,
  PIE_RING = {
    size: 120,
    radius: 44,
    thick: 24,
    lift: 3
  },
  PIE_CELL_RING = {
    size: 106,
    radius: 39.5,
    thick: 21,
    lift: 3
  },
  PIE_STACK_LEGEND_UNDER_PX = 258;
function pieLayout(e) {
  return isNarrow(e) ? void 0 !== e && e < PIE_STACK_LEGEND_UNDER_PX ? "stacked" : "cell" : "wide";
}
var PIE_FOLD_PAST_PARTS = 8,
  PIE_FOLD_UNDER_SHARE = .02;
function foldPieParts(e) {
  if (e.length <= PIE_FOLD_PAST_PARTS) return e;
  const n = e.reduce((e, n) => e + Math.max(0, n.value), 0);
  if (n <= 0) return e;
  const t = e => Math.max(0, e.value) / n < PIE_FOLD_UNDER_SHARE,
    a = e.filter(t);
  if (a.length < 2) return e;
  const r = a.reduce((e, n) => e + Math.max(0, n.value), 0);
  return [...e.filter(e => !t(e)), {
    label: `Other (${a.length})`,
    value: r
  }];
}
function isPercentage(e) {
  return /^\s*[-+]?\d[\d.,]*\s*%\s*$/.test(e) || /\d\s*%\)?\s*$/.test(e);
}
function Pie({
  parts: e,
  total: n,
  label: t
}) {
  const a = useGrokTheme(),
    {
      ref: r,
      width: i
    } = useBlockWidth(),
    s = pieLayout(i),
    o = foldPieParts(e.filter(e => Number.isFinite(e.value))),
    l = o.map(e => e.label).join("\0"),
    c = "wide" !== s,
    u = "cell" === s ? PIE_CELL_RING : PIE_RING,
    m = e => seriesColor(a, e),
    d = o.map(e => Math.max(0, e.value)),
    p = d.reduce((e, n) => e + n, 0),
    b = p || 1,
    [g, h] = (0, import_react9.useState)(void 0),
    f = void 0 !== g && g.signature === l ? g.index : void 0,
    _ = e => h(void 0 === e ? void 0 : {
      index: e,
      signature: l
    }),
    y = useCoarsePointer();
  if (0 === o.length) return (0, import_jsx_runtime8.jsx)(EmptyChart, {});
  const x = u.size / 2,
    k = u.radius,
    $ = o.length > 1 ? 1.5 / k : 0;
  let w = 0;
  const v = void 0 === n || !1 === n ? void 0 : !0 === n ? o.every(e => Number.isInteger(e.value)) ? p.toLocaleString("en-US") : void 0 : "number" == typeof n ? Number.isFinite(n) ? n.toLocaleString("en-US") : void 0 : n,
    j = void 0 === v || estimateTextWidth(v, 14) <= PIE_HOLE_W ? "subtext" : estimateTextWidth(v, 12) <= PIE_HOLE_W ? "label" : "caption",
    C = e => n => {
      "touch" !== n.pointerType && _(e);
    },
    E = e => n => {
      n.stopPropagation(), _("touch" === n.pointerType && f === e ? void 0 : e);
    };
  return (0, import_jsx_runtime8.jsx)(ChartCard, {
    children: (0, import_jsx_runtime8.jsxs)("div", {
      ref: r,
      "data-pie": !0,
      style: {
        display: "flex",
        flexDirection: c ? "column" : "row",
        alignItems: c ? "stretch" : "center",
        gap: c ? 16 : 24,
        touchAction: "pan-y"
      },
      onPointerLeave: e => {
        "touch" !== e.pointerType && _(void 0);
      },
      onPointerDown: e => {
        "touch" === e.pointerType && _(void 0);
      },
      children: [(0, import_jsx_runtime8.jsxs)("div", {
        "data-pie-ring": u.size,
        style: {
          position: "relative",
          width: u.size,
          height: u.size,
          flexShrink: 0,
          alignSelf: c ? "center" : void 0
        },
        children: [(0, import_jsx_runtime8.jsxs)("svg", {
          viewBox: `0 0 ${u.size} ${u.size}`,
          role: "img",
          "aria-label": o.map((e, n) => `${e.display ?? d[n] ?? 0} ${e.label}`).join(", "),
          style: {
            width: u.size,
            height: u.size,
            display: "block",
            transform: "rotate(-90deg)",
            overflow: "visible"
          },
          children: [(0, import_jsx_runtime8.jsx)("circle", {
            cx: x,
            cy: x,
            r: k,
            fill: "none",
            stroke: a.fill.secondary,
            strokeWidth: u.thick
          }), d.map((e, n) => {
            const t = e / b * 2 * Math.PI,
              a = f === n,
              r = u.thick / 2 + (a ? u.lift : 0),
              i = donutSlicePath({
                cx: x,
                cy: x,
                inner: k - r,
                outer: k + r,
                start: w,
                end: w + Math.max(0, t - $),
                radius: grokMarkRadius.slice
              }),
              s = (0, import_jsx_runtime8.jsx)("path", {
                "data-pie-part": n,
                d: i,
                fill: m(n),
                fillRule: "evenodd",
                opacity: void 0 === f || a ? 1 : .35,
                onPointerEnter: C(n),
                onPointerDown: E(n),
                style: {
                  ...("" === i ? {} : {
                    d: `path("${i}")`
                  }),
                  transition: "d 120ms ease, opacity 120ms ease"
                }
              }, n);
            return w += t, s;
          })]
        }), void 0 === v ? null : (0, import_jsx_runtime8.jsxs)("div", {
          "data-pie-total": !0,
          style: {
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
            textAlign: "center"
          },
          children: [(0, import_jsx_runtime8.jsx)("span", {
            "data-pie-total-figure": !0,
            style: {
              ...typeStyle(a, j, "medium", a.text.primary),
              ...tabularNums,
              maxWidth: PIE_HOLE_W,
              ...truncate
            },
            children: v
          }), void 0 === t ? null : (0, import_jsx_runtime8.jsx)("span", {
            "data-pie-total-label": !0,
            style: {
              ...typeStyle(a, "label", "regular", a.text.tertiary),
              maxWidth: PIE_HOLE_W,
              ...truncate
            },
            children: t
          })]
        })]
      }), (0, import_jsx_runtime8.jsx)("div", {
        style: {
          display: "flex",
          minWidth: 0,
          flexDirection: "column",
          gap: y ? 0 : 6
        },
        children: o.map((e, n) => {
          const t = `${Math.round((d[n] ?? 0) / b * 100)}%`,
            r = e.display ?? (d[n] ?? 0).toLocaleString("en-US"),
            i = !(isPercentage(r) || r === t),
            s = f === n;
          return (0, import_jsx_runtime8.jsxs)("span", {
            "data-pie-legend": n,
            onPointerEnter: C(n),
            onPointerDown: E(n),
            style: {
              ...typeStyle(a, "body2", s ? "medium" : "regular", s ? a.text.primary : a.text.secondary),
              display: "flex",
              alignItems: "center",
              gap: 8,
              minHeight: y ? PIE_LEGEND_TOUCH_ROW_PX : void 0,
              opacity: void 0 === f || s ? 1 : .5
            },
            children: [(0, import_jsx_runtime8.jsx)("span", {
              style: {
                width: 8,
                height: 8,
                flexShrink: 0,
                borderRadius: 9999,
                background: m(n)
              }
            }), (0, import_jsx_runtime8.jsx)("span", {
              style: {
                ...tabularNums,
                ...truncate,
                flex: "0 0 auto",
                maxWidth: 100 * PIE_LEGEND_FIGURE_MAX_SHARE + "%",
                ...(0 === n ? {
                  fontWeight: a.weight.medium,
                  color: a.text.primary
                } : {})
              },
              title: r,
              children: r
            }), (0, import_jsx_runtime8.jsx)("span", {
              style: {
                ...truncate,
                flex: "0 100 auto"
              },
              title: e.label,
              children: e.label
            }), i ? (0, import_jsx_runtime8.jsx)("span", {
              style: {
                ...tabularNums,
                flexShrink: 0,
                whiteSpace: "nowrap",
                color: a.text.tertiary
              },
              children: t
            }) : null]
          }, n);
        })
      })]
    })
  });
}
markBlockKind(Bars, "chart"), markBlockKind(StackedBars, "chart"), markBlockKind(Columns, "chart"), markBlockKind(LineChart, "chart"), markBlockKind(Pie, "chart"), markChartCard(Bars), markChartCard(StackedBars), markChartCard(Columns), markChartCard(LineChart), markChartCard(Pie);
var import_jsx_runtime9 = __toESM(require_jsx_runtime(), 1),
  import_react10 = __toESM(require_react(), 1),
  CHART_H = 180,
  PAD_LEFT_MIN = 52,
  GUTTER_MAX_SHARE = .35,
  PAD_RIGHT = 4,
  TICK_GAP = 8,
  REFERENCE_LABEL_H = 16,
  REFERENCE_LABEL_PAD = 4,
  REFERENCE_LABEL_GAP = 6,
  REFERENCE_DASH = "3 3",
  PAD_BOTTOM = 22,
  PAD_TOP = 10,
  FALLBACK_W = 560,
  COLUMN_MAX_W = 28,
  COLUMN_MAX_SHARE = .33,
  STACK_MAX_W = 48,
  GROUP_MAX_W = 64,
  COLUMN_GAP = 2,
  COLUMN_MIN_W = 4,
  BAND_FILL = .72,
  round32 = e => String(Math.round(1e3 * e) / 1e3);
function roundedRectPath({
  x: e,
  y: n,
  width: t,
  height: a,
  radius: r
}) {
  const i = Math.min(t / 2, a / 2),
    [s, o, l, c] = r.map(e => Math.max(0, Math.min(e, i))),
    u = (e, n, t) => `A${round32(e)} ${round32(e)} 0 0 1 ${round32(n)} ${round32(t)}`;
  return `M${round32(e + s)} ${round32(n)}H${round32(e + t - o)}${u(o, e + t, n + o)}V${round32(n + a - l)}${u(l, e + t - l, n + a)}H${round32(e + c)}${u(c, e, n + a - c)}V${round32(n + s)}${u(s, e + s, n)}Z`;
}
var MAX_HUES = 8;
function niceCeiling2(e) {
  return e > 0 ? niceCeiling(e) : 1;
}
function svgText2(e, n) {
  const t = e.font.label;
  return {
    fontSize: t.fontSize,
    fontFamily: e.font.family,
    letterSpacing: t.letterSpacing,
    fill: n
  };
}
function Legend({
  names: e,
  comparison: n = [],
  dots: t = !1
}) {
  const a = useGrokTheme();
  return (0, import_jsx_runtime9.jsx)("div", {
    role: "list",
    style: {
      ...typeStyle(a, "label", "regular", a.text.secondary),
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      columnGap: 16,
      rowGap: 4,
      marginBottom: LEGEND_GAP
    },
    children: e.map((e, r) => {
      const i = n.includes(r);
      return (0, import_jsx_runtime9.jsxs)("span", {
        role: "listitem",
        style: {
          display: "flex",
          alignItems: "center",
          gap: 6
        },
        children: [(0, import_jsx_runtime9.jsx)(Swatch, {
          color: i ? a.dataviz.other : seriesColor(a, r),
          dashed: i,
          dot: t
        }), e]
      }, r);
    })
  });
}
function ColumnSeries({
  labels: e,
  series: n,
  stacked: t = !1,
  ceiling: a,
  unit: r = "",
  format: i,
  reference: s,
  legend: o = !0
}) {
  const l = useGrokTheme(),
    {
      ref: c,
      width: u
    } = useBlockWidth(),
    m = (e, n) => finite(e.values[n]),
    d = e.map((e, t) => n.reduce((e, n) => e + Math.max(0, m(n, t) ?? 0), 0)),
    p = e.map((e, t) => n.reduce((e, n) => e + (m(n, t) ?? 0), 0)),
    b = t ? d : n.flatMap(n => e.map((e, t) => m(n, t)).filter(e => void 0 !== e)),
    g = finite(s?.value),
    h = Math.max(0, ...b, g ?? 0),
    f = Math.max(finite(a) ?? 0, niceCeiling2(h)),
    _ = t ? 0 : Math.min(0, ...b, g ?? 0),
    y = _ < 0 ? -niceFloorStep(-_) : 0,
    x = clearTicks(y < 0 ? [0, f, y] : [0, f, f / 2], e => PAD_TOP + (CHART_H - PAD_BOTTOM - PAD_TOP) * (1 - (e - y) / (f - y))),
    k = "" === r ? "" : ` ${r}`,
    $ = i ?? (e => `${formatFigure(e)}${k}`),
    w = svgText2(l, l.text.tertiary),
    v = Number.parseFloat(w.fontSize),
    j = e => estimateTextWidth(e, v),
    C = e => Math.max(PAD_LEFT_MIN, Math.ceil(Math.max(0, ...e.map(e => estimateTextWidth(e, v)))) + TICK_GAP + 4),
    E = void 0 === u || u <= PAD_LEFT_MIN + PAD_RIGHT ? FALLBACK_W : u,
    S = Math.floor(E * GUTTER_MAX_SHARE),
    A = void 0 !== i || C(x.map($)) <= S,
    N = e => A ? $(e) : formatFigure(e),
    T = A ? void 0 : r,
    P = Math.min(C(x.map(N)), S),
    L = e => clipText2(N(e), P - TICK_GAP - 4, j),
    I = t ? 1 : Math.max(n.length, 1),
    R = void 0 !== s && void 0 !== g && g >= y,
    O = R ? clipText2(s.label, S - 2 * REFERENCE_LABEL_PAD - REFERENCE_LABEL_GAP, j) : "",
    M = R ? j(O) + 2 * REFERENCE_LABEL_PAD : 0,
    F = R ? M + REFERENCE_LABEL_GAP : PAD_RIGHT,
    D = (COLUMN_MIN_W * I + COLUMN_GAP * (I - 1)) / BAND_FILL,
    G = Math.max(E, P + D * e.length + F),
    q = G > E,
    z = G - F,
    B = z - P,
    X = CHART_H - PAD_BOTTOM - PAD_TOP,
    H = e.length > 0 ? B / e.length : B,
    W = e.map((e, n) => P + H * (n + .5)),
    U = e => PAD_TOP + X - (Math.min(Math.max(e, y), f) - y) / (f - y) * X,
    V = useHoveredIndex(W, e),
    K = V.index,
    [Y, Q] = (0, import_react10.useState)(0),
    Z = q ? Y : 0,
    J = n.length <= 1 ? COLUMN_MAX_W : t ? STACK_MAX_W : (GROUP_MAX_W - COLUMN_GAP * (I - 1)) / I,
    ee = Math.min(J, Math.max(COLUMN_MAX_W, H * COLUMN_MAX_SHARE / I)),
    ne = Math.max(1, Math.min(ee, (H * BAND_FILL - COLUMN_GAP * (I - 1)) / I)),
    te = ne * I + COLUMN_GAP * (I - 1),
    ae = U(0),
    re = fitXLabels(lineLabelIndices(e).map(n => {
      const t = e[n] ?? "",
        a = W[n] ?? 0,
        r = j(t),
        i = a - r / 2 < P ? "start" : a + r / 2 > G ? "end" : "middle",
        s = "start" === i ? P : "end" === i ? G : a,
        o = "start" === i ? s : "end" === i ? s - r : s - r / 2;
      return {
        key: n,
        text: t,
        anchor: i,
        cx: s,
        left: o,
        right: o + r
      };
    })),
    ie = e => e < MAX_HUES ? seriesColor(l, e) : l.dataviz.other,
    se = U(g ?? 0);
  return 0 === e.length || 0 === n.length ? (0, import_jsx_runtime9.jsx)(EmptyChart, {}) : (0, import_jsx_runtime9.jsx)(ChartCard, {
    children: (0, import_jsx_runtime9.jsxs)("div", {
      ref: c,
      children: [o ? (0, import_jsx_runtime9.jsx)(Legend, {
        names: n.map(e => e.name),
        dots: t
      }) : null, (0, import_jsx_runtime9.jsxs)("div", {
        style: {
          position: "relative"
        },
        children: [(0, import_jsx_runtime9.jsx)("div", {
          "data-chart-scroller": q ? "" : void 0,
          style: {
            overflowX: q ? "auto" : void 0
          },
          onScroll: q ? e => Q(e.currentTarget.scrollLeft) : void 0,
          children: (0, import_jsx_runtime9.jsxs)("svg", {
            width: q ? G : "100%",
            height: CHART_H,
            role: "img",
            style: q ? SVG_STYLE_SCROLLING : SVG_STYLE,
            onPointerMove: V.onPointerMove,
            onPointerDown: V.onPointerDown,
            onPointerLeave: V.onPointerLeave,
            children: [x.map(e => (0, import_jsx_runtime9.jsxs)("g", {
              children: [(0, import_jsx_runtime9.jsx)("line", {
                x1: P,
                x2: z,
                y1: U(e),
                y2: U(e),
                stroke: 0 === e && y < 0 ? l.border.weak : l.border.subtle,
                shapeRendering: "crispEdges"
              }), (0, import_jsx_runtime9.jsx)("text", {
                x: P - TICK_GAP,
                y: U(e),
                textAnchor: "end",
                dominantBaseline: "middle",
                ...w,
                children: L(e)
              })]
            }, e)), void 0 === K ? null : (0, import_jsx_runtime9.jsx)("rect", {
              "data-hover-band": !0,
              x: P + H * K,
              y: PAD_TOP,
              width: H,
              height: X,
              fill: l.fill.secondary
            }), e.map((e, a) => {
              const r = (W[a] ?? 0) - te / 2;
              if (t) {
                const e = n.map(e => m(e, a) ?? 0),
                  t = ae - U(d[a] ?? 0);
                let i = ae;
                const s = new Map(),
                  o = stackSegments(e, t),
                  l = stackGapPx({
                    parts: o.length,
                    length: t
                  });
                return o.forEach(({
                  index: e,
                  size: n
                }, t) => {
                  const a = i - n;
                  i = a - l;
                  const r = segmentRadius({
                    size: n,
                    thickness: ne
                  });
                  s.set(e, {
                    top: a,
                    size: n,
                    radius: 0 === t ? [r, r, 0, 0] : [r, r, r, r]
                  });
                }), (0, import_jsx_runtime9.jsx)("g", {
                  "data-column-group": !0,
                  children: n.map((e, n) => {
                    const t = s.get(n);
                    return void 0 === t ? null : (0, import_jsx_runtime9.jsx)("path", {
                      "data-series": e.name,
                      d: roundedRectPath({
                        x: r,
                        y: t.top,
                        width: ne,
                        height: t.size,
                        radius: t.radius
                      }),
                      fill: ie(n)
                    }, n);
                  })
                }, a);
              }
              return (0, import_jsx_runtime9.jsx)("g", {
                "data-column-group": !0,
                children: n.map((e, n) => {
                  const t = m(e, a);
                  if (void 0 === t) return null;
                  const i = r + n * (ne + COLUMN_GAP),
                    s = U(t),
                    o = t < 0,
                    c = Math.max(Math.abs(ae - s), 0 === t ? 0 : 2),
                    u = barRadius({
                      size: c,
                      thickness: ne
                    });
                  return (0, import_jsx_runtime9.jsx)("path", {
                    "data-series": e.name,
                    "data-negative": o ? "" : void 0,
                    d: roundedRectPath({
                      x: i,
                      y: o ? ae : ae - c,
                      width: ne,
                      height: c,
                      radius: o ? [0, 0, u, u] : [u, u, 0, 0]
                    }),
                    fill: o ? l.dataviz.negative : ie(n)
                  }, n);
                })
              }, a);
            }), R ? (0, import_jsx_runtime9.jsxs)("g", {
              "data-reference-line": !0,
              children: [(0, import_jsx_runtime9.jsx)("line", {
                x1: P,
                x2: z,
                y1: se,
                y2: se,
                stroke: l.text.secondary,
                strokeWidth: 1,
                strokeDasharray: REFERENCE_DASH,
                shapeRendering: "crispEdges"
              }), (0, import_jsx_runtime9.jsx)("rect", {
                "data-reference-chip": !0,
                x: G - M,
                y: se - REFERENCE_LABEL_H / 2,
                width: M,
                height: REFERENCE_LABEL_H,
                fill: l.bg.base
              }), (0, import_jsx_runtime9.jsx)("text", {
                x: G - REFERENCE_LABEL_PAD,
                y: se,
                textAnchor: "end",
                dominantBaseline: "middle",
                ...svgText2(l, l.text.secondary),
                fontWeight: l.weight.medium,
                children: O
              })]
            }) : null, void 0 === T ? null : (0, import_jsx_runtime9.jsx)("text", {
              "data-axis-unit": !0,
              x: P - TICK_GAP,
              y: CHART_H - 4,
              textAnchor: "end",
              ...w,
              children: clipText2(T, P - TICK_GAP - 4, j)
            }), re.map(e => (0, import_jsx_runtime9.jsx)("text", {
              x: e.cx,
              y: CHART_H - 4,
              textAnchor: e.anchor,
              ...w,
              children: e.text
            }, e.key))]
          })
        }), void 0 === K ? null : (0, import_jsx_runtime9.jsx)(Detail, {
          label: e[K] ?? "",
          rows: n.flatMap((e, n) => K >= e.values.length ? [] : [{
            name: e.name,
            color: ie(n),
            value: m(e, K) ?? Number.NaN
          }]),
          format: $,
          total: t ? p[K] : void 0,
          left: (W[K] ?? 0) - Z,
          chartW: E,
          dots: t
        })]
      })]
    })
  });
}
function niceFloorStep(e) {
  if (!(e > 0)) return 1;
  const n = 10 ** Math.floor(Math.log10(e));
  for (const t of [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) if (t * n >= e) return t * n;
  return 10 * n;
}
function finite(e) {
  return "number" == typeof e && Number.isFinite(e) ? e : void 0;
}
function clipText2(e, n, t) {
  if (t(e) <= n) return e;
  let a = e;
  for (; a.length > 1 && t(`${a}…`) > n;) a = a.slice(0, -1).trimEnd();
  return `${a}…`;
}
var SVG_STYLE = {
    display: "block",
    overflow: "hidden",
    touchAction: "pan-y"
  },
  SVG_STYLE_SCROLLING = {
    ...SVG_STYLE,
    touchAction: "pan-x pan-y"
  };
markBlockKind(ColumnSeries, "chart"), markChartCard(ColumnSeries), markBlockKind(Legend, "embed");
var import_jsx_runtime10 = __toESM(require_jsx_runtime(), 1),
  import_react11 = __toESM(require_react(), 1),
  CHART_H2 = 196,
  PAD_TOP2 = 10,
  PAD_BOTTOM2 = 26,
  PAD_LEFT_MIN2 = 52,
  GUTTER_MAX_SHARE2 = .35,
  PAD_RIGHT2 = 12,
  TICK_GAP2 = 8,
  FALLBACK_W2 = 560,
  Y_TICKS_MAX = 5,
  X_TICKS_MAX = 6,
  X_LABEL_GAP = 12,
  DOT_R = 4,
  DOT_R_MIN = 3,
  DOT_R_MAX = 8,
  DOT_STROKE = 1,
  TREND_STROKE_W = 1.5,
  TREND_DASH = "4 3",
  HOVER_REACH_PX = 12;
function svgText3(e, n) {
  const t = e.font.label;
  return {
    fontSize: t.fontSize,
    fontFamily: e.font.family,
    letterSpacing: t.letterSpacing,
    fill: n
  };
}
function exact(e) {
  return Number(e.toPrecision(12));
}
function niceStep({
  span: e,
  maxTicks: n
}) {
  if (!(e > 0 && n > 1)) return 1;
  const t = e / (n - 1),
    a = 10 ** Math.floor(Math.log10(t)),
    r = t / a - 1e-9;
  return exact((r <= 1 ? 1 : r <= 2 ? 2 : r <= 2.5 ? 2.5 : r <= 5 ? 5 : 10) * a);
}
function stepAxis({
  values: e,
  floor: n,
  ceiling: t,
  maxTicks: a
}) {
  const r = finite(n),
    i = finite(t);
  let s = Math.min(...e, r ?? Number.POSITIVE_INFINITY),
    o = Math.max(...e, i ?? Number.NEGATIVE_INFINITY);
  if (Number.isFinite(s) && Number.isFinite(o) || (s = 0, o = 1), !(o > s)) {
    const e = Math.abs(s) || 1;
    s -= e / 2, o += e / 2;
  }
  const l = niceStep({
      span: o - s,
      maxTicks: a
    }),
    c = 1e-6 * l,
    u = void 0 !== r && r <= s ? r : exact(Math.floor((s + c) / l) * l),
    m = void 0 !== i && i >= o ? i : exact(Math.ceil((o - c) / l) * l),
    d = [u];
  for (let e = Math.ceil(u / l); e * l < m - 1e-6 * l; e++) {
    const n = exact(e * l);
    n > u + 1e-6 * l && d.push(n);
  }
  return d.push(m), {
    floor: u,
    top: m,
    ticks: d
  };
}
function trendLine(e, n) {
  if (e.length < 2) return;
  const t = e.length,
    a = e.reduce((e, n) => e + n.x, 0) / t,
    r = e.reduce((e, n) => e + n.y, 0) / t,
    i = e.reduce((e, n) => e + (n.x - a) ** 2, 0);
  if (!(i > 0)) return;
  const s = e.reduce((e, n) => e + (n.x - a) * (n.y - r), 0) / i,
    o = e => r + s * (e - a),
    l = n.x.floor,
    c = n.x.top,
    u = o(l),
    m = o(c) - u;
  let d = 0,
    p = 1;
  const b = (e, n) => {
    if (0 === e) return n >= 0;
    const t = n / e;
    if (e < 0) {
      if (t > p) return !1;
      d = Math.max(d, t);
    } else {
      if (t < d) return !1;
      p = Math.min(p, t);
    }
    return !0;
  };
  return b(-m, u - n.y.floor) && b(m, n.y.top - u) && p > d ? {
    x1: l + d * (c - l),
    y1: u + d * m,
    x2: l + p * (c - l),
    y2: u + p * m
  } : void 0;
}
function nearestDot(e, n, t = HOVER_REACH_PX) {
  let a,
    r = Number.POSITIVE_INFINITY,
    i = Number.POSITIVE_INFINITY;
  return e.forEach((e, s) => {
    const o = Math.hypot(e.cx - n.x, e.cy - n.y) - e.r;
    if (o > t) return;
    const l = r <= 0;
    (o <= 0 ? !l || e.r <= i : !l && o < r) && (a = s, r = o, i = e.r);
  }), a;
}
function useNearestDot(e, n) {
  const [t, a] = (0, import_react11.useState)(void 0),
    r = void 0 !== t && t.signature !== n;
  r && a(void 0);
  const i = void 0 !== t && !r && t.index < e.length ? t.index : void 0,
    s = (0, import_react11.useCallback)(t => {
      const r = t.currentTarget.getBoundingClientRect(),
        i = nearestDot(e, {
          x: t.clientX - r.left,
          y: t.clientY - r.top
        });
      a(void 0 === i ? void 0 : {
        index: i,
        signature: n
      });
    }, [e, n]);
  return {
    index: i,
    onPointerMove: s,
    onPointerDown: s,
    onPointerLeave: (0, import_react11.useCallback)(e => {
      "touch" !== e.pointerType && a(void 0);
    }, [])
  };
}
function figureOf(e) {
  if (void 0 !== e?.format) return e.format;
  const n = void 0 === e?.unit || "" === e.unit ? "" : ` ${e.unit}`;
  return e => `${formatFigure(e)}${n}`;
}