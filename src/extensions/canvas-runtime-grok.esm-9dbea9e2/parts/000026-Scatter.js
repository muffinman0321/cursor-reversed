function Scatter({
  points: e,
  x: n,
  y: t,
  size: a,
  trend: r = !1,
  legend: i = !0
}) {
  const s = useGrokTheme(),
    {
      ref: o,
      width: l
    } = useBlockWidth(),
    c = e.filter(e => void 0 !== finite(e.x) && void 0 !== finite(e.y)),
    u = [];
  for (const e of c) void 0 === e.series || u.includes(e.series) || u.push(e.series);
  const m = c.map(e => finite(e.size)),
    d = m.some(e => void 0 !== e && e > 0),
    p = Math.max(0, ...m.map(e => e ?? 0)),
    b = stepAxis({
      values: c.map(e => e.x),
      floor: n?.floor,
      ceiling: n?.ceiling,
      maxTicks: X_TICKS_MAX
    }),
    g = stepAxis({
      values: c.map(e => e.y),
      floor: t?.floor,
      ceiling: t?.ceiling,
      maxTicks: Y_TICKS_MAX
    }),
    h = CHART_H2 - PAD_BOTTOM2 - PAD_TOP2,
    f = e => PAD_TOP2 + h * (1 - (e - g.floor) / (g.top - g.floor)),
    _ = clearTicks([g.floor, g.top, ...g.ticks.slice(1, -1)], f).sort((e, n) => n - e),
    y = tickDecimals(b.ticks),
    x = tickDecimals(_),
    k = figureOf(n),
    $ = figureOf(t),
    w = figureOf(a),
    v = (e, n, t) => {
      const a = t && void 0 !== e?.unit && "" !== e.unit ? ` ${e.unit}` : "";
      return t => void 0 !== e?.format ? e.format(t) : `${((e, n) => Number(e.toFixed(n)).toLocaleString("en-US", {
        maximumFractionDigits: n
      }))(t, n)}${a}`;
    },
    j = svgText3(s, s.text.tertiary),
    C = Number.parseFloat(j.fontSize),
    E = e => estimateTextWidth(e, C),
    S = e => Math.max(PAD_LEFT_MIN2, Math.ceil(Math.max(0, ...e.map(E))) + TICK_GAP2 + 4),
    A = void 0 === l || l <= PAD_LEFT_MIN2 + PAD_RIGHT2 ? FALLBACK_W2 : l,
    N = Math.floor(A * GUTTER_MAX_SHARE2),
    T = void 0 !== t?.format || S(_.map(v(t, x, !0))) <= N,
    P = v(t, x, T),
    L = T ? void 0 : t?.unit,
    I = Math.min(S(_.map(P)), N),
    R = e => clipText2(P(e), I - TICK_GAP2 - 4, E),
    O = A,
    M = O - PAD_RIGHT2,
    F = M - I,
    D = e => I + F * ((e - b.floor) / (b.top - b.floor)),
    G = v(n, y, !0),
    q = fitXLabels(b.ticks.map((e, n) => {
      const t = 0 === n ? "start" : n === b.ticks.length - 1 ? "end" : "middle",
        a = "middle" === t ? F : F / 2 - X_LABEL_GAP / 2,
        r = clipText2(G(e), Math.max(0, a), E),
        i = E(r),
        s = "start" === t ? I : "end" === t ? M : D(e),
        o = "start" === t ? s : "end" === t ? s - i : s - i / 2;
      return {
        key: n,
        text: r,
        anchor: t,
        cx: s,
        left: o,
        right: o + i
      };
    })),
    z = c.map((e, n) => {
      return {
        cx: D(e.x),
        cy: f(e.y),
        r: (t = m[n], d ? void 0 !== t && t > 0 ? Math.max(DOT_R_MIN, DOT_R_MAX * Math.sqrt(t / p)) : DOT_R_MIN : DOT_R)
      };
      var t;
    }),
    B = e => seriesColor(s, void 0 === e.series ? 0 : u.indexOf(e.series)),
    X = z.map((e, n) => n).sort((e, n) => (z[n]?.r ?? 0) - (z[e]?.r ?? 0)),
    H = c.map(e => `${e.x},${e.y},${e.label ?? ""},${e.series ?? ""}`).join("\0"),
    W = useNearestDot(z, H),
    U = W.index,
    V = r ? trendLine(c, {
      x: b,
      y: g
    }) : void 0;
  if (0 === c.length) return (0, import_jsx_runtime10.jsx)(EmptyChart, {});
  const K = void 0 === U ? void 0 : c[U],
    Y = void 0 === U ? void 0 : m[U],
    Q = void 0 === K ? [] : [{
      name: t?.name ?? "y",
      color: B(K),
      value: K.y,
      format: $
    }, {
      name: n?.name ?? "x",
      color: B(K),
      value: K.x,
      format: k
    }, ...(d ? [{
      name: a?.name ?? "Size",
      color: B(K),
      value: Y ?? Number.NaN,
      format: w
    }] : [])];
  return (0, import_jsx_runtime10.jsx)(ChartCard, {
    children: (0, import_jsx_runtime10.jsxs)("div", {
      ref: o,
      children: [i && u.length > 0 ? (0, import_jsx_runtime10.jsx)(Legend, {
        names: u,
        dots: !0
      }) : null, (0, import_jsx_runtime10.jsxs)("div", {
        style: {
          position: "relative"
        },
        children: [(0, import_jsx_runtime10.jsxs)("svg", {
          width: "100%",
          height: CHART_H2,
          role: "img",
          style: SVG_STYLE2,
          onPointerMove: W.onPointerMove,
          onPointerDown: W.onPointerDown,
          onPointerLeave: W.onPointerLeave,
          children: [_.map(e => (0, import_jsx_runtime10.jsxs)("g", {
            children: [(0, import_jsx_runtime10.jsx)("line", {
              x1: I,
              x2: O,
              y1: f(e),
              y2: f(e),
              stroke: s.border.subtle,
              shapeRendering: "crispEdges"
            }), (0, import_jsx_runtime10.jsx)("text", {
              x: I - TICK_GAP2,
              y: f(e),
              textAnchor: "end",
              dominantBaseline: "middle",
              ...j,
              children: R(e)
            })]
          }, e)), void 0 === V ? null : (0, import_jsx_runtime10.jsx)("line", {
            "data-trend-line": !0,
            x1: D(V.x1),
            y1: f(V.y1),
            x2: D(V.x2),
            y2: f(V.y2),
            stroke: s.text.tertiary,
            strokeWidth: TREND_STROKE_W,
            strokeDasharray: TREND_DASH
          }), X.map(e => {
            const n = c[e],
              t = z[e];
            if (void 0 === n || void 0 === t) return null;
            const a = e === U;
            return (0, import_jsx_runtime10.jsx)("circle", {
              "data-scatter-dot": !0,
              "data-series": n.series,
              cx: t.cx,
              cy: t.cy,
              r: t.r,
              fill: a ? s.bg.base : B(n),
              stroke: a ? B(n) : s.bg.base,
              strokeWidth: a ? 2 : DOT_STROKE
            }, e);
          }), void 0 === L ? null : (0, import_jsx_runtime10.jsx)("text", {
            "data-axis-unit": !0,
            x: I - TICK_GAP2,
            y: CHART_H2 - 4,
            textAnchor: "end",
            ...j,
            children: clipText2(L, I - TICK_GAP2 - 4, E)
          }), q.map(e => (0, import_jsx_runtime10.jsx)("text", {
            x: e.cx,
            y: CHART_H2 - 4,
            textAnchor: e.anchor,
            ...j,
            children: e.text
          }, e.key))]
        }), void 0 === K || void 0 === U ? null : (0, import_jsx_runtime10.jsx)(Detail, {
          label: K.label ?? K.series ?? "",
          rows: Q,
          format: $,
          left: z[U]?.cx ?? 0,
          chartW: O,
          dots: !0
        })]
      })]
    })
  });
}
var SVG_STYLE2 = {
  display: "block",
  overflow: "hidden",
  touchAction: "pan-y"
};
markBlockKind(Scatter, "chart"), markChartCard(Scatter);
var import_jsx_runtime11 = __toESM(require_jsx_runtime(), 1),
  import_react13 = __toESM(require_react(), 1),
  import_react12 = __toESM(require_react(), 1),
  SCROLL_FADE_PX = 24,
  NO_SCROLL_EDGES = {
    left: !1,
    right: !1
  };
function scrollFadeMask(e) {
  if (!e.left && !e.right) return;
  return `linear-gradient(90deg, ${e.left ? `transparent, #000 ${SCROLL_FADE_PX}px` : "#000"}, ${e.right ? `#000 calc(100% - ${SCROLL_FADE_PX}px), transparent` : "#000"})`;
}
function readScrollEdges(e) {
  return {
    left: e.scrollLeft > 1,
    right: e.scrollLeft + e.clientWidth < e.scrollWidth - 1
  };
}
function useScrollEdges() {
  const [e, n] = (0, import_react12.useState)(NO_SCROLL_EDGES),
    t = (0, import_react12.useRef)(void 0);
  return {
    ref: (0, import_react12.useCallback)(e => {
      if (t.current?.(), t.current = void 0, null === e) return void n(e => e.left || e.right ? NO_SCROLL_EDGES : e);
      const a = () => {
        const t = readScrollEdges(e);
        n(e => e.left === t.left && e.right === t.right ? e : t);
      };
      let r;
      if (a(), e.addEventListener("scroll", a, {
        passive: !0
      }), "undefined" != typeof ResizeObserver) {
        r = new ResizeObserver(a), r.observe(e);
        for (const n of e.children) r.observe(n);
      }
      t.current = () => {
        e.removeEventListener("scroll", a), r?.disconnect();
      };
    }, []),
    edges: e
  };
}
var RAMP_STEPS = 5,
  CELL_GAP = 3,
  FALLBACK_PLOT_W = 612,
  MATRIX_CELL_H = 27,
  MATRIX_CELL_MAX_W = 54,
  MATRIX_CELL_MIN_W = 12,
  MATRIX_HEADER_H = 22,
  MATRIX_ROW_LABEL_MIN_W = 40,
  MATRIX_ROW_LABEL_GAP = 12,
  MATRIX_ROW_LABEL_MAX_SHARE = .4,
  COLUMN_LABEL_GAP = 8,
  DAY_PX = 12,
  DAY_PITCH = DAY_PX + CELL_GAP,
  DAY_RADIUS = 2,
  WEEKDAY_COL_W = 30,
  CALENDAR_HEADER_H = 18,
  WEEK_ROWS = 7,
  WEEKDAY_LABEL_ROWS = [[0, "Mon"], [2, "Wed"], [4, "Fri"]],
  WEEKDAY_LABEL_RISE = (16 - DAY_PX) / 2,
  CALENDAR_STRIP_H = CALENDAR_HEADER_H + WEEK_ROWS * DAY_PITCH - CELL_GAP,
  CALENDAR_ROW_GAP = 16,
  MONTH_LABELS_MAX = 6,
  MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  SWATCH_W = 16,
  SWATCH_H = 10,
  SWATCH_RADIUS = 2,
  SCALE_GAP = 4,
  LABEL_FONT_PX = 12;
function rampStep(e, n) {
  if ("number" == typeof e && Number.isFinite(e) && !(e <= 0) && n > 0) return Math.min(RAMP_STEPS - 1, Math.max(0, Math.ceil(e / n * RAMP_STEPS) - 1));
}
function largest(e) {
  let n = 0;
  for (const t of e) "number" == typeof t && Number.isFinite(t) && t > n && (n = t);
  return n;
}
function rampTop(e, n) {
  return "number" == typeof e && Number.isFinite(e) && e > 0 ? e : largest(n);
}
function cellColor(e, n) {
  return void 0 === n ? e.fill.secondary : e.dataviz.sequential[n] ?? e.fill.secondary;
}
function labelStyle(e) {
  return {
    ...typeStyle(e, "label", "regular", e.text.secondary),
    whiteSpace: "nowrap"
  };
}
function Scale({
  less: e,
  more: n
}) {
  const t = useGrokTheme();
  return (0, import_jsx_runtime11.jsxs)("div", {
    "data-heatmap-scale": !0,
    style: {
      display: "flex",
      alignItems: "center",
      gap: SCALE_GAP,
      flexShrink: 0
    },
    children: [(0, import_jsx_runtime11.jsx)("span", {
      style: labelStyle(t),
      children: e
    }), t.dataviz.sequential.map(e => (0, import_jsx_runtime11.jsx)("span", {
      "aria-hidden": !0,
      style: {
        display: "block",
        width: SWATCH_W,
        height: SWATCH_H,
        borderRadius: SWATCH_RADIUS,
        background: e
      }
    }, e)), (0, import_jsx_runtime11.jsx)("span", {
      style: labelStyle(t),
      children: n
    })]
  });
}
function heatmapLabelStep(e) {
  const {
      count: n,
      pitch: t,
      labelWidth: a
    } = e,
    r = t > 0 ? Math.ceil((a + COLUMN_LABEL_GAP) / t) : n;
  return Math.max(1, Math.min(Math.max(1, n), r));
}
function heatmapLabelIndices(e) {
  const n = heatmapLabelStep(e),
    t = new Set();
  for (let a = 0; a < e.count; a += n) t.add(a);
  return t;
}
function heatmapColumnLabelMaxWidth(e) {
  const n = Math.max(1, Math.min(e.step, e.count - e.index));
  return Math.max(0, n * e.pitch - COLUMN_LABEL_GAP);
}
function useWidestLabel(e) {
  const [n, t] = (0, import_react13.useState)(void 0);
  return useFontLoads(), (0, import_react13.useLayoutEffect)(() => {
    const a = e.current;
    if (null === a) return;
    let r = 0;
    for (const e of a.querySelectorAll("[data-measure]")) r = Math.max(r, e.scrollWidth, e.getBoundingClientRect().width);
    r > 0 && Math.abs((n ?? -1) - r) > .5 && t(r);
  }), n;
}
function matrixLayout(e) {
  const {
      rowLabels: n,
      columnCount: t,
      blockWidth: a
    } = e,
    r = Math.max(0, ...n.map(e => estimateTextWidth(e, LABEL_FONT_PX))),
    i = Math.max(MATRIX_ROW_LABEL_MIN_W, Math.floor(a * MATRIX_ROW_LABEL_MAX_SHARE)),
    s = Math.min(i, Math.max(MATRIX_ROW_LABEL_MIN_W, Math.round(r) + MATRIX_ROW_LABEL_GAP)),
    o = Math.max(1, t),
    l = (a - s - CELL_GAP * (o - 1)) / o;
  return {
    rowLabelWidth: s,
    cellWidth: Math.min(MATRIX_CELL_MAX_W, Math.max(MATRIX_CELL_MIN_W, Math.floor(l))),
    scrolls: s + o * (MATRIX_CELL_MIN_W + CELL_GAP) - CELL_GAP > a
  };
}
function Heatmap(e) {
  const n = useGrokTheme(),
    {
      ref: t,
      width: a
    } = useBlockWidth(),
    r = (0, import_react13.useRef)(null),
    i = useWidestLabel(r),
    {
      ref: s,
      edges: o
    } = useScrollEdges(),
    l = Array.isArray(e.rows) ? e.rows : [],
    c = Array.isArray(e.columns) ? e.columns : [],
    u = Array.isArray(e.values) ? e.values : [];
  if (0 === l.length || 0 === c.length) return (0, import_jsx_runtime11.jsx)(EmptyChart, {});
  const m = void 0 === a || a <= 0 ? FALLBACK_PLOT_W : a,
    {
      rowLabelWidth: d,
      cellWidth: p,
      scrolls: b
    } = matrixLayout({
      rowLabels: l,
      columnCount: c.length,
      blockWidth: m
    }),
    g = rampTop(e.max, u.flatMap(e => Array.isArray(e) ? e : [])),
    h = i ?? Math.max(0, ...c.map(e => estimateTextWidth(e, LABEL_FONT_PX))),
    f = {
      count: c.length,
      pitch: p + CELL_GAP,
      labelWidth: h
    },
    _ = heatmapLabelIndices(f),
    y = heatmapLabelStep(f),
    x = b ? scrollFadeMask(o) : void 0;
  return (0, import_jsx_runtime11.jsx)(ChartCard, {
    children: (0, import_jsx_runtime11.jsxs)("div", {
      ref: t,
      children: [(0, import_jsx_runtime11.jsx)(Scale, {
        less: "Fewer",
        more: "More"
      }), (0, import_jsx_runtime11.jsx)("div", {
        ref: s,
        "data-chart-scroller": b ? "" : void 0,
        style: {
          marginTop: LEGEND_GAP,
          overflowX: b ? "auto" : void 0,
          touchAction: b ? "pan-x pan-y" : void 0,
          maskImage: x,
          WebkitMaskImage: x
        },
        children: (0, import_jsx_runtime11.jsxs)("div", {
          ref: r,
          role: "img",
          "aria-label": "Heatmap",
          style: {
            display: "grid",
            gridTemplateColumns: `${d}px repeat(${c.length}, minmax(${MATRIX_CELL_MIN_W}px, ${MATRIX_CELL_MAX_W}px))`,
            gridTemplateRows: `${MATRIX_HEADER_H - CELL_GAP}px repeat(${l.length}, ${MATRIX_CELL_H}px)`,
            gap: CELL_GAP,
            minWidth: d + c.length * (MATRIX_CELL_MIN_W + CELL_GAP) - CELL_GAP
          },
          children: [(0, import_jsx_runtime11.jsx)("span", {
            "aria-hidden": !0
          }), c.map((e, t) => (0, import_jsx_runtime11.jsx)("span", {
            "data-measure": !0,
            "data-column-label": _.has(t) ? "" : void 0,
            "aria-hidden": !_.has(t) || void 0,
            style: {
              ...labelStyle(n),
              minWidth: 0,
              maxWidth: heatmapColumnLabelMaxWidth({
                index: t,
                count: c.length,
                step: y,
                pitch: p + CELL_GAP
              }),
              overflow: "hidden",
              textOverflow: "ellipsis",
              alignSelf: "start",
              justifySelf: "start",
              visibility: _.has(t) ? void 0 : "hidden"
            },
            title: _.has(t) ? e : void 0,
            children: e
          }, t)), l.map((e, t) => {
            const a = u[t];
            return [(0, import_jsx_runtime11.jsx)("span", {
              "data-row-label": !0,
              title: e,
              style: {
                ...labelStyle(n),
                paddingTop: Math.round((MATRIX_CELL_H - 16) / 2),
                paddingRight: COLUMN_LABEL_GAP,
                minWidth: 0,
                overflow: "hidden",
                textOverflow: "ellipsis"
              },
              children: e
            }, `label-${t}`), ...c.map((e, r) => {
              return (0, import_jsx_runtime11.jsx)("span", {
                "data-cell": !0,
                style: (i = rampStep(Array.isArray(a) ? a[r] : void 0, g), {
                  height: MATRIX_CELL_H,
                  minWidth: 0,
                  borderRadius: n.radius.sm,
                  background: cellColor(n, i)
                })
              }, `${t}-${r}`);
              var i;
            })];
          })]
        })
      })]
    })
  });
}
markBlockKind(Heatmap, "chart"), markChartCard(Heatmap);
var DAY_MS2 = 864e5;
function parseDay(e) {
  if ("string" != typeof e) return;
  const n = /^(\d{4})-(\d{2})-(\d{2})(?:$|T)/.exec(e);
  if (null === n) return;
  const t = Number(n[1]),
    a = Number(n[2]),
    r = Number(n[3]),
    i = Date.UTC(t, a - 1, r),
    s = new Date(i);
  return s.getUTCFullYear() === t && s.getUTCMonth() === a - 1 && s.getUTCDate() === r ? Math.round(i / DAY_MS2) : void 0;
}
function weekdayOf(e) {
  return ((e + 3) % 7 + 7) % 7;
}
function calendarLayout(e) {
  const {
      days: n,
      from: t,
      to: a,
      max: r
    } = e,
    i = new Map();
  for (const e of n) {
    const n = parseDay(e?.date);
    if (void 0 === n) continue;
    const t = e.value;
    if ("number" == typeof t && Number.isFinite(t)) {
      const e = i.get(n);
      i.set(n, (void 0 !== e && Number.isFinite(e) ? e : 0) + t);
    } else i.has(n) || i.set(n, Number.NaN);
  }
  const s = [...i.keys()],
    o = parseDay(t) ?? (s.length > 0 ? Math.min(...s) : void 0),
    l = parseDay(a) ?? (s.length > 0 ? Math.max(...s) : void 0);
  if (void 0 === o || void 0 === l || l < o) return;
  const c = rampTop(r, [...i].flatMap(([e, n]) => e >= o && e <= l ? [n] : [])),
    u = o - weekdayOf(o),
    m = Math.floor((l - u) / 7) + 1,
    d = [],
    p = [];
  let b = "";
  for (let e = o; e <= l; e += 1) {
    const n = e - u;
    d.push({
      week: Math.floor(n / 7),
      row: n % 7,
      step: rampStep(i.get(e), c)
    });
    const t = new Date(e * DAY_MS2),
      a = `${t.getUTCFullYear()}-${t.getUTCMonth()}`;
    a !== b && (b = a, p.push({
      week: Math.floor(n / 7),
      label: MONTHS[t.getUTCMonth()] ?? ""
    }));
  }
  const g = Math.max(1, Math.ceil(p.length / MONTH_LABELS_MAX)),
    h = [];
  let f = -1 / 0;
  return p.forEach((e, n) => {
    if (n % g != 0) return;
    const t = e.week * DAY_PITCH;
    t < f || (h.push(e), f = t + estimateTextWidth(e.label, LABEL_FONT_PX) + COLUMN_LABEL_GAP);
  }), {
    weeks: m,
    cells: d,
    months: h
  };
}
function weeksPerStrip(e) {
  return Math.max(1, Math.floor((e - WEEKDAY_COL_W + CELL_GAP) / DAY_PITCH));
}
function CalendarHeatmap({
  days: e,
  from: n,
  to: t,
  max: a,
  note: r
}) {
  const i = useGrokTheme(),
    {
      ref: s,
      width: o
    } = useBlockWidth(),
    l = calendarLayout({
      days: Array.isArray(e) ? e : [],
      from: n,
      to: t,
      max: a
    });
  if (void 0 === l) return (0, import_jsx_runtime11.jsx)(EmptyChart, {});
  const c = weeksPerStrip(void 0 === o || o <= 0 ? FALLBACK_PLOT_W : o),
    u = Array.from({
      length: Math.ceil(l.weeks / c)
    }, (e, n) => ({
      first: n * c,
      count: Math.min(c, l.weeks - n * c)
    })),
    m = {
      ...typeStyle(i, "caption", "regular", i.text.secondary),
      position: "absolute",
      left: 0,
      whiteSpace: "nowrap"
    };
  return (0, import_jsx_runtime11.jsx)(ChartCard, {
    children: (0, import_jsx_runtime11.jsxs)("div", {
      ref: s,
      children: [(0, import_jsx_runtime11.jsx)("div", {
        role: "img",
        "aria-label": "Calendar heatmap",
        style: {
          display: "flex",
          flexDirection: "column",
          gap: CALENDAR_ROW_GAP
        },
        children: u.map(e => (0, import_jsx_runtime11.jsxs)("div", {
          "data-calendar-strip": !0,
          style: {
            position: "relative",
            height: CALENDAR_STRIP_H,
            width: WEEKDAY_COL_W + e.count * DAY_PITCH - CELL_GAP,
            maxWidth: "100%"
          },
          children: [l.months.filter(n => n.week >= e.first && n.week < e.first + e.count).map(n => (0, import_jsx_runtime11.jsx)("span", {
            "data-month-label": !0,
            style: {
              ...labelStyle(i),
              position: "absolute",
              top: 0,
              left: WEEKDAY_COL_W + (n.week - e.first) * DAY_PITCH
            },
            children: n.label
          }, n.week)), WEEKDAY_LABEL_ROWS.map(([e, n]) => (0, import_jsx_runtime11.jsx)("span", {
            "data-weekday-label": !0,
            style: {
              ...m,
              top: CALENDAR_HEADER_H + e * DAY_PITCH - WEEKDAY_LABEL_RISE
            },
            children: n
          }, n)), l.cells.filter(n => n.week >= e.first && n.week < e.first + e.count).map(n => (0, import_jsx_runtime11.jsx)("span", {
            "data-day": !0,
            style: {
              position: "absolute",
              left: WEEKDAY_COL_W + (n.week - e.first) * DAY_PITCH,
              top: CALENDAR_HEADER_H + n.row * DAY_PITCH,
              width: DAY_PX,
              height: DAY_PX,
              borderRadius: DAY_RADIUS,
              background: cellColor(i, n.step)
            }
          }, `${n.week}-${n.row}`))]
        }, e.first))
      }), (0, import_jsx_runtime11.jsxs)("div", {
        "data-heatmap-foot": !0,
        style: {
          marginTop: CALENDAR_ROW_GAP,
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: `${SCALE_GAP}px ${LEGEND_GAP}px`
        },
        children: [void 0 === r || "" === r ? null : (0, import_jsx_runtime11.jsx)("span", {
          style: labelStyle(i),
          children: r
        }), (0, import_jsx_runtime11.jsx)("div", {
          style: {
            marginLeft: "auto"
          },
          children: (0, import_jsx_runtime11.jsx)(Scale, {
            less: "Less",
            more: "More"
          })
        })]
      })]
    })
  });
}
markBlockKind(CalendarHeatmap, "chart"), markChartCard(CalendarHeatmap);
var import_jsx_runtime12 = __toESM(require_jsx_runtime(), 1),
  LABEL_PX = 12,
  LABEL_LINE_PX = 16,
  DEFAULT_WIDTH_PX = 612,
  MATRIX_PLOT_H = 272,
  MATRIX_PLOT_INNER_H = MATRIX_PLOT_H - 2,
  MATRIX_PLOT_RADIUS = 10,
  MATRIX_DIVIDER_DASH = "4 3",
  MATRIX_QUADRANT_INSET_X = 12,
  MATRIX_QUADRANT_TOP = 10,
  MATRIX_QUADRANT_BOTTOM = 8,
  MATRIX_POINT_PX = 10,
  MATRIX_POINT_LABEL_GAP = 5,
  MATRIX_AXIS_GAP = 8,
  MATRIX_Y_AXIS_END_MAX_PX = (MATRIX_PLOT_H - 12) / 2,
  MATRIX_AXIS_ARROW = " →",
  VENN_DIAMETER = 160,
  VENN_CENTER_DX = 60,
  VENN_TOP_CY = 90,
  VENN_THIRD_CY = 168,
  VENN_MIDDLE_CY = 120,
  VENN_H_TWO = 180,
  VENN_H_THREE = 250,
  VENN_LABEL_W = 120,
  VENN_LABEL_GAP = 6,
  VENN_LABEL_TOP_DY = -50,
  VENN_LABEL_THIRD_DY = 32,
  VENN_LABEL_MIN_W = 72,
  VENN_MIN_SCALE = .4,
  VENN_MAX_SETS = 3,
  VENN_NAME_MAX_LINES = 3;
function unit(e) {
  if ("number" == typeof e && Number.isFinite(e)) return Math.min(1, Math.max(0, e));
}
function percent(e) {
  return Math.round(1e6 * e) / 1e4 + "%";
}
function matrixLabelSide(e) {
  const n = MATRIX_POINT_PX / 2 + MATRIX_POINT_LABEL_GAP + estimateTextWidth(e.label, LABEL_PX);
  return e.cx + n <= e.plotWidth ? "right" : e.cx - n >= 0 || e.cx > e.plotWidth / 2 ? "left" : "right";
}
function matrixPointLabel(e) {
  const n = matrixLabelSide(e),
    t = MATRIX_POINT_PX / 2 + MATRIX_POINT_LABEL_GAP,
    a = "right" === n ? e.plotWidth - e.cx - t - MATRIX_QUADRANT_INSET_X : e.cx - t - MATRIX_QUADRANT_INSET_X,
    r = Math.max(0, Math.floor(a)),
    i = Math.min(r, estimateTextWidth(e.label, LABEL_PX));
  return {
    side: n,
    maxWidth: r,
    box: {
      left: "right" === n ? e.cx + t : e.cx - t - i,
      top: Math.round(Math.min(Math.max(0, e.cy - LABEL_LINE_PX / 2), MATRIX_PLOT_INNER_H - LABEL_LINE_PX)),
      width: i,
      height: LABEL_LINE_PX
    }
  };
}
var MATRIX_LABEL_STACK_GAP = 2;
function stackMatrixLabels(e) {
  const n = [];
  for (const t of e) {
    let e = t.box;
    for (let t = 0; t < n.length; t++) {
      const t = n.find(n => boxesOverlap(n.box, e));
      if (void 0 === t) break;
      const a = t.box.top + t.box.height + MATRIX_LABEL_STACK_GAP,
        r = t.box.top - MATRIX_LABEL_STACK_GAP - e.height;
      if (a + e.height <= MATRIX_PLOT_INNER_H) e = {
        ...e,
        top: a
      };else {
        if (!(r >= 0)) break;
        e = {
          ...e,
          top: r
        };
      }
    }
    n.push(e === t.box ? t : {
      ...t,
      box: e
    });
  }
  return n;
}
function matrixQuadrantBox(e) {
  const n = e.plotWidth / 2,
    t = Math.min(Math.max(0, n - 2 * MATRIX_QUADRANT_INSET_X), estimateTextWidth(e.name, LABEL_PX));
  return {
    left: (e.index % 2 == 0 ? 0 : n) + MATRIX_QUADRANT_INSET_X,
    top: e.index < 2 ? MATRIX_QUADRANT_TOP : MATRIX_PLOT_H - 2 - MATRIX_QUADRANT_BOTTOM - LABEL_LINE_PX,
    width: t,
    height: LABEL_LINE_PX
  };
}
function boxesOverlap(e, n) {
  return e.width > 0 && n.width > 0 && e.left < n.left + n.width && n.left < e.left + e.width && e.top < n.top + n.height && n.top < e.top + e.height;
}
function Matrix2x2({
  axes: e,
  quadrants: n,
  points: t
}) {
  const a = useGrokTheme(),
    {
      ref: r,
      width: i
    } = useBlockWidth(),
    s = e?.y,
    o = e?.x,
    l = void 0 === s ? 0 : LABEL_LINE_PX + MATRIX_AXIS_GAP,
    c = i ?? Math.max(0, DEFAULT_WIDTH_PX - l),
    u = a.border.default,
    m = typeStyle(a, "label", "medium", a.text.secondary),
    d = typeStyle(a, "label", "regular", a.text.tertiary),
    p = typeStyle(a, "label", "regular", a.text.primary),
    b = seriesColor(a, 0),
    g = {
      position: "relative",
      boxSizing: "border-box",
      height: MATRIX_PLOT_H,
      border: `1px solid ${u}`,
      borderRadius: MATRIX_PLOT_RADIUS,
      overflow: "hidden"
    },
    h = n ?? [],
    f = stackMatrixLabels((t ?? []).flatMap((e, n) => {
      const t = unit(e?.x),
        a = unit(e?.y);
      if (void 0 === t || void 0 === a) return [];
      const r = e.label ?? "";
      return [{
        i: n,
        x: t,
        y: a,
        label: r,
        ...matrixPointLabel({
          cx: t * c,
          cy: (1 - a) * MATRIX_PLOT_INNER_H,
          label: r,
          plotWidth: c
        })
      }];
    }));
  return (0, import_jsx_runtime12.jsx)(ChartCard, {
    children: (0, import_jsx_runtime12.jsxs)("div", {
      "data-matrix": !0,
      style: {
        display: "flex",
        alignItems: "stretch"
      },
      children: [void 0 === s ? null : (0, import_jsx_runtime12.jsxs)("div", {
        "data-matrix-y-axis": !0,
        style: {
          position: "relative",
          width: LABEL_LINE_PX,
          marginRight: MATRIX_AXIS_GAP,
          height: MATRIX_PLOT_H,
          flexShrink: 0
        },
        children: [(0, import_jsx_runtime12.jsx)("span", {
          style: {
            ...d,
            ...Y_AXIS_LOW
          },
          children: s[0]
        }), (0, import_jsx_runtime12.jsxs)("span", {
          style: {
            ...d,
            ...Y_AXIS_HIGH
          },
          children: [s[1], MATRIX_AXIS_ARROW]
        })]
      }), (0, import_jsx_runtime12.jsxs)("div", {
        ref: r,
        style: {
          flex: 1,
          minWidth: 0
        },
        children: [(0, import_jsx_runtime12.jsxs)("div", {
          "data-matrix-plot": !0,
          style: g,
          children: [(0, import_jsx_runtime12.jsxs)("svg", {
            "aria-hidden": "true",
            width: "100%",
            height: MATRIX_PLOT_H - 2,
            style: {
              position: "absolute",
              inset: 0,
              display: "block",
              overflow: "visible"
            },
            children: [(0, import_jsx_runtime12.jsx)("line", {
              x1: "50%",
              x2: "50%",
              y1: 0,
              y2: MATRIX_PLOT_H - 2,
              stroke: u,
              strokeDasharray: MATRIX_DIVIDER_DASH,
              strokeLinecap: "round"
            }), (0, import_jsx_runtime12.jsx)("line", {
              x1: 0,
              x2: "100%",
              y1: (MATRIX_PLOT_H - 2) / 2,
              y2: (MATRIX_PLOT_H - 2) / 2,
              stroke: u,
              strokeDasharray: MATRIX_DIVIDER_DASH,
              strokeLinecap: "round"
            })]
          }), h.map((e, n) => {
            if (void 0 === e || "" === e) return null;
            const t = matrixQuadrantBox({
                index: n,
                name: e,
                plotWidth: c
              }),
              a = f.some(e => boxesOverlap(e.box, t));
            return (0, import_jsx_runtime12.jsx)("span", {
              "data-matrix-quadrant": !0,
              title: e,
              "aria-hidden": !!a || void 0,
              style: {
                ...m,
                position: "absolute",
                whiteSpace: "nowrap",
                maxWidth: `calc(50% - ${2 * MATRIX_QUADRANT_INSET_X}px)`,
                overflow: "hidden",
                textOverflow: "ellipsis",
                visibility: a ? "hidden" : void 0,
                left: n % 2 == 0 ? MATRIX_QUADRANT_INSET_X : `calc(50% + ${MATRIX_QUADRANT_INSET_X}px)`,
                top: n < 2 ? MATRIX_QUADRANT_TOP : void 0,
                bottom: n < 2 ? void 0 : MATRIX_QUADRANT_BOTTOM
              },
              children: e
            }, n);
          }), f.map(({
            i: e,
            x: n,
            y: t,
            label: a,
            side: r,
            maxWidth: i,
            box: s
          }) => {
            const o = {
                position: "absolute",
                left: `calc(${percent(n)} - ${MATRIX_POINT_PX / 2}px)`,
                top: `calc(${percent(1 - t)} - ${MATRIX_POINT_PX / 2}px)`,
                width: MATRIX_POINT_PX,
                height: MATRIX_POINT_PX,
                borderRadius: "50%",
                background: b
              },
              l = MATRIX_POINT_PX / 2 + MATRIX_POINT_LABEL_GAP,
              c = {
                ...p,
                position: "absolute",
                whiteSpace: "nowrap",
                maxWidth: i,
                overflow: "hidden",
                textOverflow: "ellipsis",
                top: s.top,
                ...("right" === r ? {
                  left: `calc(${percent(n)} + ${l}px)`
                } : {
                  right: `calc(${percent(1 - n)} + ${l}px)`
                })
              };
            return (0, import_jsx_runtime12.jsxs)("div", {
              "data-matrix-point": !0,
              children: [(0, import_jsx_runtime12.jsx)("span", {
                style: o
              }), (0, import_jsx_runtime12.jsx)("span", {
                style: c,
                title: a,
                children: a
              })]
            }, e);
          })]
        }), (0, import_jsx_runtime12.jsxs)("div", {
          "data-matrix-x-axis": !0,
          style: {
            display: "flex",
            justifyContent: "space-between",
            gap: 12,
            marginTop: MATRIX_AXIS_GAP
          },
          children: [(0, import_jsx_runtime12.jsx)("span", {
            style: {
              ...d,
              ...AXIS_END
            },
            children: o?.[0] ?? ""
          }), (0, import_jsx_runtime12.jsxs)("span", {
            style: {
              ...d,
              ...AXIS_END
            },
            children: [o?.[1] ?? "", MATRIX_AXIS_ARROW]
          })]
        })]
      })]
    })
  });
}
var AXIS_END = {
    whiteSpace: "nowrap",
    minWidth: 0,
    overflow: "hidden",
    textOverflow: "ellipsis"
  },
  Y_AXIS_LOW = {
    position: "absolute",
    left: 0,
    bottom: 0,
    whiteSpace: "nowrap",
    maxWidth: MATRIX_Y_AXIS_END_MAX_PX,
    overflow: "hidden",
    textOverflow: "ellipsis",
    transformOrigin: "0 100%",
    transform: `rotate(-90deg) translateY(${LABEL_LINE_PX}px)`
  },
  Y_AXIS_HIGH = {
    position: "absolute",
    left: 0,
    top: 0,
    whiteSpace: "nowrap",
    maxWidth: MATRIX_Y_AXIS_END_MAX_PX,
    overflow: "hidden",
    textOverflow: "ellipsis",
    transformOrigin: "0 0",
    transform: "rotate(-90deg) translateX(-100%)"
  };
function figureText2(e) {
  return "string" == typeof e ? "" === e ? void 0 : e : "number" == typeof e && Number.isFinite(e) ? e.toLocaleString("en-US") : void 0;
}
function vennLayout(e) {
  const n = 2 * (VENN_LABEL_W + VENN_LABEL_GAP) + 2 * VENN_CENTER_DX + VENN_DIAMETER;
  let t = Math.min(1, e / n),
    a = VENN_LABEL_W * t;
  if (a < VENN_LABEL_MIN_W) {
    a = VENN_LABEL_MIN_W;
    t = (e - 2 * (a + VENN_LABEL_GAP)) / (2 * VENN_CENTER_DX + VENN_DIAMETER);
  }
  return t = Math.max(VENN_MIN_SCALE, Math.min(1, t)), {
    scale: t,
    labelWidth: a
  };
}
function Venn({
  sets: e,
  overlap: n
}) {
  const t = useGrokTheme(),
    {
      ref: a,
      width: r
    } = useBlockWidth(),
    i = (e ?? []).filter(e => null != e).slice(0, VENN_MAX_SETS);
  if (0 === i.length) return (0, import_jsx_runtime12.jsx)(EmptyChart, {});
  const {
      scale: s,
      labelWidth: o
    } = vennLayout(r ?? DEFAULT_WIDTH_PX),
    l = r ?? DEFAULT_WIDTH_PX,
    c = l / 2,
    u = VENN_DIAMETER / 2 * s,
    m = VENN_CENTER_DX * s,
    d = 3 === i.length,
    p = 1 === i.length ? [{
      x: c,
      y: VENN_TOP_CY * s
    }] : [{
      x: c - m,
      y: VENN_TOP_CY * s
    }, {
      x: c + m,
      y: VENN_TOP_CY * s
    }, ...(d ? [{
      x: c,
      y: VENN_THIRD_CY * s
    }] : [])],
    b = e => Math.max(0, Math.min(l - o, e)),
    g = [];
  i.forEach((e, n) => {
    const t = p[n] ?? {
        x: c,
        y: 0
      },
      a = figureText2(e.count),
      r = (l = "string" == typeof e.label ? e.label : String(e.label ?? ""), Math.min(VENN_NAME_MAX_LINES, Math.max(1, Math.ceil(estimateTextWidth(l, LABEL_PX) / Math.max(1, o)))) + (void 0 === a ? 0 : 1) + (e.items ?? []).length);
    var l;
    const m = 0 === n && i.length > 1 ? {
      align: "right",
      left: b(t.x - u - VENN_LABEL_GAP - o),
      top: t.y + VENN_LABEL_TOP_DY * s,
      lines: r
    } : {
      align: "left",
      left: b(t.x + u + VENN_LABEL_GAP),
      top: t.y + (2 === n ? VENN_LABEL_THIRD_DY : VENN_LABEL_TOP_DY) * s,
      lines: r
    };
    for (const e of g) e.left < m.left + o && m.left < e.left + o && (m.top = Math.max(m.top, e.top + e.lines * LABEL_LINE_PX + VENN_LABEL_GAP));
    g.push(m);
  });
  const h = Math.ceil(Math.max((d ? VENN_H_THREE : VENN_H_TWO) * s, ...g.map(e => e.top + e.lines * LABEL_LINE_PX))),
    f = figureText2(n),
    _ = (d ? VENN_MIDDLE_CY : VENN_TOP_CY) * s,
    y = typeStyle(t, "label", "medium", t.text.primary),
    x = typeStyle(t, "label", "regular", t.text.secondary);
  return (0, import_jsx_runtime12.jsx)(ChartCard, {
    children: (0, import_jsx_runtime12.jsxs)("div", {
      ref: a,
      "data-venn": !0,
      style: {
        position: "relative",
        height: h
      },
      children: [(0, import_jsx_runtime12.jsx)("svg", {
        role: "img",
        "aria-label": i.map(e => e.label).join(", "),
        width: "100%",
        height: h,
        style: {
          position: "absolute",
          inset: 0,
          display: "block",
          overflow: "visible"
        },
        children: i.map((e, n) => {
          const a = seriesColor(t, n),
            r = p[n] ?? {
              x: c,
              y: 0
            };
          return (0, import_jsx_runtime12.jsx)("circle", {
            "data-venn-set": !0,
            cx: r.x,
            cy: r.y,
            r: Math.max(0, u - .5),
            fill: `${a}${t.dataviz.areaAlpha}`,
            stroke: a,
            strokeWidth: 1
          }, n);
        })
      }), i.map((e, n) => {
        const t = g[n];
        if (void 0 === t) return null;
        const a = figureText2(e.count);
        return (0, import_jsx_runtime12.jsxs)("div", {
          "data-venn-label": !0,
          title: [e.label, a, ...(e.items ?? [])].filter(e => void 0 !== e && "" !== e).join("\n"),
          style: {
            position: "absolute",
            left: t.left,
            top: t.top,
            width: o,
            textAlign: t.align,
            overflowWrap: "break-word",
            hyphens: "auto"
          },
          children: [(0, import_jsx_runtime12.jsx)("div", {
            style: {
              ...y,
              ...VENN_NAME_CLAMP
            },
            children: e.label
          }), void 0 === a ? null : (0, import_jsx_runtime12.jsx)("div", {
            style: {
              ...x,
              ...tabularNums,
              ...VENN_LINE_CLAMP
            },
            children: a
          }), (e.items ?? []).map((e, n) => (0, import_jsx_runtime12.jsx)("div", {
            style: {
              ...x,
              ...VENN_LINE_CLAMP
            },
            children: e
          }, n))]
        }, n);
      }), void 0 === f || i.length < 2 ? null : (0, import_jsx_runtime12.jsx)("span", {
        "data-venn-overlap": !0,
        style: {
          ...y,
          ...tabularNums,
          position: "absolute",
          left: c,
          top: _ - LABEL_LINE_PX / 2,
          transform: "translateX(-50%)",
          whiteSpace: "nowrap",
          textAlign: "center"
        },
        children: f
      })]
    })
  });
}