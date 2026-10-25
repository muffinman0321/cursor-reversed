function segmentRadius({
  size: e,
  thickness: n
}) {
  return Math.max(0, Math.min(grokMarkRadius.segment, e / 4, n / 4));
}
var round3 = e => String(Math.round(1e3 * e) / 1e3);
function donutSlicePath({
  cx: e,
  cy: n,
  inner: t,
  outer: a,
  start: r,
  end: i,
  radius: s
}) {
  const o = i - r;
  if (!(o > 0)) return "";
  const l = (t, a) => `${round3(e + t * Math.cos(a))} ${round3(n + t * Math.sin(a))}`;
  if (o >= 2 * Math.PI - 1e-6) {
    const e = (e, n) => `M${l(e, 0)}A${round3(e)} ${round3(e)} 0 1 ${n} ${l(e, Math.PI)}A${round3(e)} ${round3(e)} 0 1 ${n} ${l(e, 0)}Z`;
    return `${e(a, 1)}${e(t, 0)}`;
  }
  const c = Math.sin(Math.min(o, Math.PI) / 2),
    u = Math.max(0, Math.min(s, (a - t) / 2, c < 1 ? t * c / (1 - c) : Number.POSITIVE_INFINITY, a * c / (1 + c))),
    m = Math.asin(u / (a - u)),
    d = Math.asin(u / (t + u)),
    p = Math.sqrt((a - u) ** 2 - u ** 2),
    b = Math.sqrt((t + u) ** 2 - u ** 2),
    g = o - 2 * m > Math.PI ? 1 : 0,
    h = o - 2 * d > Math.PI ? 1 : 0,
    f = round3(u),
    _ = round3(a),
    y = round3(t);
  return `M${l(p, r)}A${f} ${f} 0 0 1 ${l(a, r + m)}A${_} ${_} 0 ${g} 1 ${l(a, i - m)}A${f} ${f} 0 0 1 ${l(p, i)}L${l(b, i)}A${f} ${f} 0 0 1 ${l(t, i - d)}A${y} ${y} 0 ${h} 0 ${l(t, r + d)}A${f} ${f} 0 0 1 ${l(b, r)}Z`;
}
function stackFloorPx({
  parts: e,
  gap: n = SEGMENT_GAP_PX
}) {
  return e <= 1 ? SEGMENT_MIN_PX : e * SEGMENT_MIN_PX + n * (e - 1);
}
function stackSegments(e, n) {
  const t = e.flatMap((e, n) => Number.isFinite(e) && e > 0 ? [{
    index: n,
    size: e
  }] : []);
  if (0 === t.reduce((e, n) => e + n.size, 0)) return [];
  let a = 0;
  t.forEach((e, n) => {
    e.size > (t[a]?.size ?? 0) && (a = n);
  });
  const r = stackGapPx({
    parts: t.length,
    length: n
  });
  if (n < stackFloorPx({
    parts: t.length,
    gap: r
  })) {
    const e = t[a];
    return void 0 === e ? [] : [{
      index: e.index,
      size: Math.max(SEGMENT_MIN_PX, n)
    }];
  }
  const i = Math.max(0, n - r * (t.length - 1)),
    s = t.map(() => 0),
    o = new Set();
  for (;;) {
    const e = t.flatMap((e, n) => o.has(n) ? [] : [n]),
      n = e.reduce((e, n) => e + (t[n]?.size ?? 0), 0),
      a = i - o.size * SEGMENT_MIN_PX,
      r = e.filter(e => (s[e] = n > 0 ? a * (t[e]?.size ?? 0) / n : 0, (s[e] ?? 0) < SEGMENT_MIN_PX));
    if (0 === r.length) break;
    for (const e of r) o.add(e), s[e] = SEGMENT_MIN_PX;
  }
  return t.map((e, n) => ({
    index: e.index,
    size: s[n] ?? 0
  }));
}
function stackedFigureReserve(e, n) {
  const t = Math.ceil(Math.max(0, ...e)),
    a = void 0 === n ? Number.POSITIVE_INFINITY : Math.max(0, n) * STACKED_FIGURE_MAX_SHARE;
  return Math.min(t, a) + STACKED_FIGURE_GAP_PX;
}
function Bars({
  bars: e,
  emphasis: n
}) {
  const t = useGrokTheme(),
    {
      ref: a,
      width: r
    } = useBlockWidth(),
    i = e.map(e => Number.isFinite(e.value) ? e.value : Number.NaN),
    s = Math.max(...finiteValues(i).map(Math.abs)) || 1,
    o = resolveEmphasis(n, i),
    l = Number.parseFloat(t.font.body2.fontSize),
    c = labelColumnWidth({
      labels: e.map(e => e.label),
      fontPx: l,
      min: BARS_LABEL_MIN_PX,
      blockWidth: r
    }),
    u = isNarrow(r) || void 0 !== r && e.some(e => void 0 !== e.meta && estimateTextWidth(`${e.display} · ${e.meta}`, l) > .4 * r);
  return 0 === e.length ? (0, import_jsx_runtime8.jsx)(EmptyChart, {}) : (0, import_jsx_runtime8.jsx)(ChartCard, {
    children: (0, import_jsx_runtime8.jsx)("div", {
      ref: a,
      style: {
        display: "grid",
        gridTemplateColumns: `${c}px minmax(${trackMin(r)}px,1fr) fit-content(40%)`,
        alignItems: "center",
        columnGap: 12,
        rowGap: 10
      },
      children: e.map((e, a) => {
        const r = a === o,
          l = r || "none" === n,
          c = i[a] ?? Number.NaN,
          m = Number.isFinite(c),
          d = c < 0,
          p = void 0 === e.meta ? null : u ? (0, import_jsx_runtime8.jsx)("span", {
            style: {
              ...typeStyle(t, "label", "regular", t.text.tertiary),
              gridColumn: "1 / -1",
              marginTop: -6,
              textAlign: "right",
              display: "-webkit-box",
              WebkitBoxOrient: "vertical",
              WebkitLineClamp: 2,
              overflow: "hidden"
            },
            children: e.meta
          }) : (0, import_jsx_runtime8.jsx)("span", {
            style: {
              ...typeStyle(t, "label", "regular", t.text.tertiary),
              display: "inline"
            },
            children: ` · ${e.meta}`
          });
        return (0, import_jsx_runtime8.jsxs)("div", {
          style: {
            display: "contents"
          },
          children: [(0, import_jsx_runtime8.jsx)("span", {
            style: {
              ...typeStyle(t, "body2", "regular", r ? t.text.primary : t.text.secondary),
              ...truncate
            },
            children: e.label
          }), (0, import_jsx_runtime8.jsx)("span", {
            style: {
              display: "block",
              height: 6,
              overflow: "hidden",
              borderRadius: 9999,
              background: t.fill.secondary
            },
            children: m ? (0, import_jsx_runtime8.jsx)("span", {
              style: {
                display: "block",
                height: "100%",
                borderRadius: 9999,
                width: Math.abs(c) / s * 100 + "%",
                background: d ? t.dataviz.negative : l ? t.dataviz.categorical[0] : t.dataviz.singleSeriesRest
              }
            }) : null
          }), (0, import_jsx_runtime8.jsxs)("span", {
            style: {
              ...typeStyle(t, "body2", "regular", t.text.primary),
              ...tabularNums,
              ...truncate,
              textAlign: "right"
            },
            title: m ? e.display : void 0,
            children: [m ? e.display : NO_READING, u ? null : p]
          }), u ? p : null]
        }, a);
      })
    })
  });
}
function stackedBarIsStub({
  barPx: e,
  parts: n = 1
}) {
  return void 0 !== e && e < stackFloorPx({
    parts: n,
    gap: stackGapPx({
      parts: n,
      length: e
    })
  });
}
function StackedBars({
  series: e,
  bars: n
}) {
  const t = useGrokTheme(),
    {
      ref: a,
      width: r
    } = useBlockWidth(),
    i = isNarrow(r),
    s = e => seriesColor(t, e),
    o = n.map(n => n.values.slice(0, e.length).map(e => Number.isFinite(e) ? Math.max(0, e) : 0)),
    l = n.map(n => finiteValues(n.values.slice(0, e.length)).length > 0),
    c = o.map(e => e.reduce((e, n) => e + n, 0)),
    u = Math.max(...c) || 1,
    m = Number.parseFloat(t.font.body2.fontSize),
    d = labelColumnWidth({
      labels: n.map(e => e.label),
      fontPx: m,
      min: STACKED_LABEL_MIN_PX,
      blockWidth: r
    }),
    p = n.map((e, n) => l[n] ? e.display ?? (c[n] ?? 0).toLocaleString("en-US") : NO_READING),
    b = void 0 === r ? void 0 : r - d - STACKED_COLUMN_GAP_PX,
    g = stackedFigureReserve(p.map(e => estimateTextWidth(e, m)), b),
    h = void 0 === r ? void 0 : i ? r : Math.max(trackMin(r), b ?? 0) - g,
    f = e => {
      const {
          segments: n,
          stub: t,
          gap: a
        } = (e => {
          const n = o[e] ?? [];
          if (void 0 === h) return {
            segments: n.flatMap((e, n) => e > 0 ? [{
              index: n,
              size: void 0
            }] : []),
            stub: !1,
            gap: SEGMENT_GAP_PX
          };
          const t = h * (c[e] ?? 0) / u,
            a = n.filter(e => e > 0).length;
          return {
            segments: stackSegments(n, t),
            stub: a > 0 && stackedBarIsStub({
              barPx: t,
              parts: a
            }),
            gap: stackGapPx({
              parts: a,
              length: t
            })
          };
        })(e),
        r = n.every(e => void 0 !== e.size),
        l = (c[e] ?? 0) / u;
      return (0, import_jsx_runtime8.jsx)("span", {
        "data-stacked-bar": !0,
        "data-stacked-stub": t ? "" : void 0,
        style: {
          display: "flex",
          height: STACKED_BAR_PX,
          minWidth: 2,
          flexShrink: 0,
          gap: a,
          width: r ? n.reduce((e, n) => e + (n.size ?? 0), 0) + a * Math.max(0, n.length - 1) : i ? 100 * l + "%" : `max(2px, calc((100% - ${g}px) * ${l}))`
        },
        children: n.map(({
          index: n,
          size: t
        }, a) => {
          const r = void 0 === t ? grokMarkRadius.segment : segmentRadius({
            size: t,
            thickness: STACKED_BAR_PX
          });
          return (0, import_jsx_runtime8.jsx)("span", {
            style: {
              display: "block",
              height: "100%",
              ...(void 0 === t ? {
                flexGrow: o[e]?.[n],
                flexBasis: 0,
                minWidth: SEGMENT_MIN_PX
              } : {
                width: t,
                flex: "none"
              }),
              borderRadius: 0 === a ? `0 ${r}px ${r}px 0` : r,
              background: s(n)
            }
          }, n);
        })
      });
    };
  return 0 === n.length ? (0, import_jsx_runtime8.jsx)(EmptyChart, {}) : (0, import_jsx_runtime8.jsx)(ChartCard, {
    children: (0, import_jsx_runtime8.jsxs)("div", {
      ref: a,
      children: [(0, import_jsx_runtime8.jsx)("div", {
        style: {
          display: "flex",
          flexWrap: "wrap",
          columnGap: 16,
          rowGap: i ? STACKED_NARROW_LEGEND_ROW_GAP_PX : 4,
          marginBottom: STACKED_LEGEND_GAP_PX
        },
        children: e.map((e, n) => "" === e.trim() ? null : (0, import_jsx_runtime8.jsxs)("span", {
          style: {
            ...typeStyle(t, "label", "regular", t.text.secondary),
            display: "flex",
            alignItems: "center",
            gap: 6
          },
          children: [(0, import_jsx_runtime8.jsx)("span", {
            style: {
              width: 6,
              height: 6,
              borderRadius: 9999,
              background: s(n)
            }
          }), e]
        }, n))
      }), i ? (0, import_jsx_runtime8.jsx)("div", {
        style: {
          display: "flex",
          flexDirection: "column",
          gap: STACKED_ROW_GAP_PX
        },
        children: n.map((e, n) => (0, import_jsx_runtime8.jsxs)("div", {
          style: {
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: STACKED_NARROW_LABEL_GAP_PX
          },
          children: [(0, import_jsx_runtime8.jsxs)("div", {
            style: {
              display: "flex",
              alignItems: "flex-start",
              gap: 8,
              width: "100%",
              minWidth: 0,
              maxWidth: "100%",
              height: STACKED_NARROW_LABEL_ROW_PX
            },
            children: [(0, import_jsx_runtime8.jsx)("span", {
              style: {
                ...typeStyle(t, "body2", "regular", t.text.primary),
                ...truncate,
                flexGrow: 1,
                flexBasis: 0,
                minWidth: 0
              },
              title: e.label,
              children: e.label
            }), (0, import_jsx_runtime8.jsx)("span", {
              style: {
                ...typeStyle(t, "body2", "regular", t.text.primary),
                ...tabularNums,
                ...truncate,
                flexShrink: 0,
                maxWidth: "60%"
              },
              title: p[n],
              children: p[n]
            })]
          }), f(n)]
        }, n))
      }) : (0, import_jsx_runtime8.jsx)("div", {
        style: {
          display: "grid",
          gridTemplateColumns: `${d}px minmax(${trackMin(r)}px,1fr)`,
          alignItems: "center",
          columnGap: STACKED_COLUMN_GAP_PX,
          rowGap: STACKED_ROW_GAP_PX
        },
        children: n.map((e, n) => (0, import_jsx_runtime8.jsxs)("div", {
          style: {
            display: "contents"
          },
          children: [(0, import_jsx_runtime8.jsx)("span", {
            style: {
              ...typeStyle(t, "body2", "regular", t.text.secondary),
              ...truncate,
              textAlign: "right"
            },
            children: e.label
          }), (0, import_jsx_runtime8.jsxs)("span", {
            style: {
              display: "flex",
              minWidth: 0,
              alignItems: "center",
              gap: 8
            },
            children: [f(n), (0, import_jsx_runtime8.jsx)("span", {
              style: {
                ...typeStyle(t, "body2", "regular", t.text.primary),
                ...tabularNums,
                ...truncate,
                maxWidth: 100 * STACKED_FIGURE_MAX_SHARE + "%"
              },
              title: p[n],
              children: p[n]
            })]
          })]
        }, n))
      })]
    })
  });
}
var COLUMNS_H = 132,
  COLUMNS_LABEL_ROW = 16,
  COLUMNS_GAP = 4,
  COLUMNS_PLOT_H = COLUMNS_H - 2 * (COLUMNS_LABEL_ROW + COLUMNS_GAP),
  COLUMNS_VALUE_INK_INSET = 4,
  COLUMNS_COLUMN_GAP = 8,
  COLUMN_LABEL_MAX_SHARE = .5,
  COLUMNS_COLUMN_MAX_W = 28;
function columnLabelPlace(e, n) {
  const {
      count: t,
      cellWidth: a,
      gap: r,
      labelWidth: i
    } = n,
    s = t * a + Math.max(0, t - 1) * r,
    o = e * (a + r),
    l = o + a,
    c = o + a / 2;
  return c - i / 2 < 0 ? {
    left: o,
    right: Math.min(s, o + i),
    edge: "start"
  } : c + i / 2 > s ? {
    left: Math.max(0, l - i),
    right: l,
    edge: "end"
  } : {
    left: c - i / 2,
    right: c + i / 2,
    edge: void 0
  };
}
function columnLabelIndices(e) {
  const {
      count: n,
      cellWidth: t,
      labelWidth: a,
      keep: r,
      gap: i = 0
    } = e,
    s = new Set(Array.from({
      length: n
    }, (e, n) => n));
  if (0 === n) return s;
  if (t <= 0) return new Set(void 0 === r ? [0] : [0, r]);
  if (a <= t) return s;
  const o = Math.ceil((a + COLUMNS_GAP) / t),
    l = new Set([0]),
    c = void 0 !== r && r >= o;
  c && l.add(r);
  for (let e = o; e < n; e += o) (!c || Math.abs(e - r) >= o) && l.add(e);
  const u = new Set(),
    m = [],
    d = [...l].sort((e, n) => {
      const t = e => 0 === e ? 0 : e === r ? 1 : 2 + e;
      return t(e) - t(n);
    });
  for (const e of d) {
    const r = columnLabelPlace(e, {
      count: n,
      cellWidth: t,
      gap: i,
      labelWidth: a
    });
    m.every(e => r.right + COLUMNS_GAP <= e.left || e.right + COLUMNS_GAP <= r.left) && (u.add(e), m.push(r));
  }
  return u;
}
function columnValuesClear(e) {
  const {
    shown: n,
    count: t,
    cellWidth: a,
    gap: r,
    columnWidth: i,
    labelWidths: s,
    sizes: o,
    keep: l
  } = e;
  if (!Number.isFinite(a)) return new Set(n);
  const c = new Set();
  for (const e of n) {
    if (e === l) {
      c.add(e);
      continue;
    }
    const n = columnLabelPlace(e, {
        count: t,
        cellWidth: a,
        gap: r,
        labelWidth: s[e] ?? 0
      }),
      u = Math.max(0, o[e] ?? 0) + COLUMNS_GAP + COLUMNS_VALUE_INK_INSET;
    let m = !1;
    for (let s = 0; s < t && !m; s++) {
      if (s === e) continue;
      const t = s * (a + r) + a / 2;
      m = t - i / 2 < n.right && t + i / 2 > n.left && (o[s] ?? 0) > u;
    }
    m || c.add(e);
  }
  return c;
}
var COLUMNS_MIN_CELL_PX = 2;
function binColumns(e, {
  buckets: n,
  keep: t
}) {
  if (n < 1 || e.length <= n) return {
    points: e,
    keep: t
  };
  const a = Math.ceil(e.length / n),
    r = [];
  for (let n = 0; n < e.length; n += a) {
    const t = e.slice(n, n + a);
    let i = t[0];
    for (const e of t) {
      (Number.isFinite(e.value) ? Math.abs(e.value) : -1) > (Number.isFinite(i.value) ? Math.abs(i.value) : -1) && (i = e);
    }
    r.push({
      ...i,
      label: t[0].label
    });
  }
  return {
    points: r,
    keep: void 0 === t ? void 0 : Math.floor(t / a)
  };
}
function columnsThatFit(e) {
  return void 0 === e ? void 0 : Math.max(1, Math.floor((e + 1) / (COLUMNS_MIN_CELL_PX + 1)));
}
function Columns({
  points: e,
  emphasis: n
}) {
  const t = useGrokTheme(),
    {
      ref: a,
      width: r
    } = useBlockWidth(),
    i = e.map(e => Number.isFinite(e.value) ? e.value : Number.NaN),
    s = resolveEmphasis(n, i),
    o = columnsThatFit(r),
    {
      points: l,
      keep: c
    } = binColumns(e, {
      buckets: o ?? e.length,
      keep: "number" == typeof s ? s : void 0
    }),
    u = l.map(e => Number.isFinite(e.value) ? e.value : Number.NaN),
    m = finiteValues(u),
    d = Math.max(0, ...m),
    p = Math.max(0, ...m.map(e => -e)),
    b = d + p || 1,
    g = p > 0 ? d / b * COLUMNS_PLOT_H : COLUMNS_PLOT_H,
    h = "none" === s ? "none" : c,
    f = Math.max(l.length, 1),
    _ = void 0 === r ? COLUMNS_COLUMN_GAP : Math.max(1, Math.min(COLUMNS_COLUMN_GAP, .3 * r / f)),
    y = void 0 === r ? Number.POSITIVE_INFINITY : (r - _ * (f - 1)) / f,
    x = Number.parseFloat(t.font.label.fontSize),
    k = e => estimateTextWidth(e, x),
    $ = void 0 === r ? Number.POSITIVE_INFINITY : Math.max(y, r * COLUMN_LABEL_MAX_SHARE),
    w = e => {
      const n = k(e);
      return n > $ ? y : n;
    },
    v = e => Math.max(0, ...e.map(w)),
    j = e => e * y + (e - 1) * _,
    C = (e, n) => {
      if (k(n) <= y || void 0 === r) return;
      const t = w(n);
      if (t <= y) return {
        edge: void 0,
        maxWidth: y
      };
      const a = Math.ceil((t + COLUMNS_GAP) / y),
        i = columnLabelPlace(e, {
          count: l.length,
          cellWidth: y,
          gap: _,
          labelWidth: t
        });
      return {
        edge: i.edge,
        maxWidth: "start" === i.edge ? j(l.length - e) : "end" === i.edge ? j(e + 1) : j(a)
      };
    },
    E = l.map((e, n) => {
      const t = u[n] ?? Number.NaN;
      return e.display ?? (Number.isFinite(t) ? formatFigure(t) : "");
    }),
    S = (e, n) => {
      const t = C(e, n);
      return void 0 === t ? {} : {
        ...truncate,
        alignSelf: "start" === t.edge ? "flex-start" : "end" === t.edge ? "flex-end" : void 0,
        maxWidth: t.maxWidth
      };
    },
    A = (e, n) => {
      const t = C(e, n);
      return void 0 === t ? {
        left: "50%",
        transform: "translateX(-50%)"
      } : "start" === t.edge ? {
        ...truncate,
        left: 0,
        maxWidth: t.maxWidth
      } : "end" === t.edge ? {
        ...truncate,
        right: 0,
        maxWidth: t.maxWidth
      } : {
        ...truncate,
        left: "50%",
        transform: "translateX(-50%)",
        maxWidth: t.maxWidth
      };
    },
    N = u.map(e => {
      if (!Number.isFinite(e) || 0 === e) return 0;
      const n = e < 0,
        t = n ? COLUMNS_PLOT_H - g : g,
        a = Math.min(t, Math.max(4, Math.abs(e) / b * COLUMNS_PLOT_H));
      return n ? -a : a;
    }),
    T = Math.min(COLUMNS_COLUMN_MAX_W, y),
    P = columnValuesClear({
      shown: columnLabelIndices({
        count: l.length,
        cellWidth: y,
        gap: _,
        labelWidth: v(E),
        keep: c
      }),
      count: l.length,
      cellWidth: y,
      gap: _,
      columnWidth: T,
      labelWidths: E.map(w),
      sizes: N,
      keep: c
    }),
    L = columnLabelIndices({
      count: l.length,
      cellWidth: y,
      gap: _,
      labelWidth: v(l.map(e => e.label)),
      keep: c
    });
  return 0 === l.length ? (0, import_jsx_runtime8.jsx)(EmptyChart, {}) : (0, import_jsx_runtime8.jsx)(ChartCard, {
    children: (0, import_jsx_runtime8.jsxs)("div", {
      ref: a,
      style: {
        position: "relative",
        display: "grid",
        height: COLUMNS_H,
        alignItems: "end",
        gap: _,
        gridTemplateColumns: `repeat(${f}, minmax(0, 1fr))`
      },
      children: [p > 0 ? (0, import_jsx_runtime8.jsx)("span", {
        "aria-hidden": !0,
        style: {
          position: "absolute",
          left: 0,
          right: 0,
          top: COLUMNS_LABEL_ROW + COLUMNS_GAP + g,
          borderTop: hairline(t)
        }
      }) : null, l.map((e, a) => {
        const r = a === h,
          i = r || "none" === n,
          s = u[a] ?? Number.NaN,
          o = Number.isFinite(s),
          l = s < 0,
          c = typeStyle(t, "label", r ? "medium" : "regular", r ? t.text.primary : t.text.tertiary),
          m = Math.abs(N[a] ?? 0),
          d = barRadius({
            size: m,
            thickness: T
          });
        return (0, import_jsx_runtime8.jsxs)("div", {
          style: {
            display: "flex",
            height: "100%",
            flexDirection: "column",
            alignItems: "center",
            gap: COLUMNS_GAP
          },
          children: [(0, import_jsx_runtime8.jsxs)("span", {
            style: {
              position: "relative",
              width: "100%",
              flexGrow: 1
            },
            children: [(0, import_jsx_runtime8.jsx)("span", {
              "data-column-value": !0,
              style: {
                ...c,
                ...tabularNums,
                position: "absolute",
                bottom: `${COLUMNS_PLOT_H - g + (l ? 0 : m) + COLUMNS_GAP}px`,
                height: COLUMNS_LABEL_ROW,
                lineHeight: `${COLUMNS_LABEL_ROW}px`,
                whiteSpace: "nowrap",
                ...A(a, E[a] ?? "")
              },
              children: P.has(a) ? o ? E[a] : NO_READING : ""
            }), (0, import_jsx_runtime8.jsx)("span", {
              style: {
                position: "absolute",
                left: "50%",
                transform: "translateX(-50%)",
                width: "100%",
                maxWidth: COLUMNS_COLUMN_MAX_W,
                borderRadius: l ? `0 0 ${d}px ${d}px` : `${d}px ${d}px 0 0`,
                height: `${m}px`,
                ...(l ? {
                  top: `${COLUMNS_LABEL_ROW + COLUMNS_GAP + g}px`
                } : {
                  bottom: COLUMNS_PLOT_H - g + "px"
                }),
                background: l ? t.dataviz.negative : i ? t.dataviz.categorical[0] : t.dataviz.singleSeriesRest
              }
            })]
          }), (0, import_jsx_runtime8.jsx)("span", {
            style: {
              ...c,
              height: COLUMNS_LABEL_ROW,
              whiteSpace: "nowrap",
              ...S(a, e.label)
            },
            children: L.has(a) ? e.label : ""
          })]
        }, a);
      })]
    })
  });
}
var LINE_W = 560,
  LINE_H = 180,
  LINE_PAD_LEFT_MIN = 52,
  LINE_PAD_RIGHT = 4,
  LINE_PAD_BOTTOM = 22,
  LINE_PAD_TOP = 10,
  LINE_TICK_GAP = 8,
  LINE_TICK_MIN_GAP = 14,
  LINE_DOT_MIN_STEP = 24,
  LINE_LABELS_MAX = 6,
  LINE_GUTTER_MAX_SHARE = .35,
  HOVER_GUIDE_DASH = "3 3",
  ANNOTATION_ROW = 16,
  ANNOTATION_LIFT = 14;
function estimateTextWidth(e, n) {
  let t = 0;
  for (const n of e) /[ .,:;'|!il\u2019]/.test(n) ? t += .32 : /[-()[\]/]/.test(n) ? t += .42 : /[mwMW%@]/.test(n) ? t += .95 : /[A-Z]/.test(n) ? t += .72 : /[\u1100-\u115f\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\ufe30-\ufe4f\uff00-\uff60\uffe0-\uffe6]/.test(n) || /\p{Extended_Pictographic}/u.test(n) ? t += 1 : t += .62;
  return t * n * 1.08;
}
var NO_WIDTHS = new Map();
function useMeasuredTextWidths(e) {
  const [n, t] = (0, import_react9.useState)(NO_WIDTHS);
  return useFontLoads(), (0, import_react9.useLayoutEffect)(() => {
    const a = e.current;
    if (null === a) return;
    let r;
    for (const e of a.querySelectorAll("text[data-measure]")) {
      if ("function" != typeof e.getComputedTextLength) return;
      const t = e.textContent ?? "",
        a = e.getComputedTextLength();
      a > 0 && Math.abs((n.get(t) ?? -1) - a) > .5 && (r ??= new Map(n), r.set(t, a));
    }
    void 0 !== r && t(r);
  }), n;
}
function lineLabelIndices(e, n = LINE_LABELS_MAX) {
  const t = e.flatMap((e, n) => "" === e ? [] : [n]),
    a = t.length;
  if (a <= n) return t;
  const r = Math.ceil((a - 1) / (n - 1)),
    i = [];
  for (let e = 0; e < a - 1; e += r) i.push(e);
  return (i[i.length - 1] ?? 0) >= a - 1 - r / 2 && i.pop(), i.push(a - 1), i.map(e => t[e] ?? 0);
}
function LineSwatch({
  color: e,
  dashed: n
}) {
  return (0, import_jsx_runtime8.jsx)("svg", {
    width: 14,
    height: 2,
    "aria-hidden": !0,
    style: {
      display: "block",
      flexShrink: 0
    },
    children: (0, import_jsx_runtime8.jsx)("line", {
      x1: 0,
      x2: 14,
      y1: 1,
      y2: 1,
      stroke: e,
      strokeWidth: 2,
      strokeDasharray: n ? "3 2" : void 0
    })
  });
}
function svgText(e, n) {
  const t = e.font.label;
  return {
    fontSize: t.fontSize,
    fontFamily: e.font.family,
    letterSpacing: t.letterSpacing,
    fill: n
  };
}
function finiteRuns(e) {
  const n = [];
  let t;
  return e.forEach((a, r) => {
    Number.isFinite(a) ? (t ??= r, r === e.length - 1 && n.push([t, r])) : void 0 !== t && (n.push([t, r - 1]), t = void 0);
  }), n;
}
function clipText(e, n, t) {
  if (estimateTextWidth(e, t) <= n) return e;
  let a = e;
  for (; a.length > 1 && estimateTextWidth(`${a}…`, t) > n;) a = a.slice(0, -1);
  return `${a}…`;
}
function valueAt(e, n) {
  const t = Math.max(0, Math.min(e.length - 1, Math.floor(n))),
    a = Math.max(0, Math.min(e.length - 1, Math.ceil(n))),
    r = e[t] ?? 0;
  return r + ((e[a] ?? r) - r) * (n - t);
}
function zeroCrossing(e) {
  let n, t;
  for (let t = 0; t < e.length; t++) {
    const a = e[t];
    if (!Number.isFinite(a)) continue;
    const r = a;
    if (0 === r) return t;
    if (void 0 !== n) {
      const a = e[n];
      if (a < 0 && r > 0 || a > 0 && r < 0) return t - n == 1 ? n + a / (a - r) : Number.NaN;
    }
    n = t;
  }
  return e.forEach((n, a) => {
    Number.isFinite(n) && (void 0 === t || Math.abs(n) < Math.abs(e[t] ?? 0)) && (t = a);
  }), t ?? Number.NaN;
}
function yFor(e, n) {
  const {
      floor: t,
      top: a
    } = n,
    r = LINE_H - LINE_PAD_BOTTOM - LINE_PAD_TOP;
  return LINE_PAD_TOP + r - (Math.max(t, Math.min(e, a)) - t) / (a - t) * r;
}
var NICE_STEPS = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];
function niceCeiling(e) {
  if (!(e > 0)) return 0;
  const n = 10 ** Math.floor(Math.log10(e)),
    t = e / n,
    a = NICE_STEPS.find(e => e >= t - 1e-9) ?? 10;
  return Number((a * n).toPrecision(12));
}
function tickDecimals(e) {
  for (let n = 0; n < 3; n++) if (e.every(e => Math.abs(Number(e.toFixed(n)) - e) < 1e-9)) return n;
  return 3;
}
function lineTicks(e, n) {
  const {
    floor: t,
    top: a
  } = e;
  return clearTicks(t < 0 ? [a, 0, t, a / 2] : [a, t, (t + a) / 2], n);
}
function clearTicks(e, n) {
  const t = [];
  for (const a of e) t.every(e => Math.abs(n(e) - n(a)) >= LINE_TICK_MIN_GAP) && t.push(a);
  return t;
}
function fitXLabels(e) {
  const n = e[0];
  if (void 0 === n) return [];
  const t = [];
  let a = Number.POSITIVE_INFINITY;
  for (let r = e.length - 1; r >= 1; r--) {
    const i = e[r];
    if (void 0 === i) continue;
    const s = i.left >= n.right + 6;
    (r === e.length - 1 && s || s && i.right + 6 <= a) && (t.unshift(i), a = i.left);
  }
  return t.unshift(n), t;
}
var ANNOTATION_MAX_AT_POINT = 3;
function clipToWidth(e, n, t) {
  if (t(e) <= n) return e;
  let a = e;
  for (; a.length > 0 && t(`${a}…`) > n;) a = a.slice(0, -1);
  return "" === a ? "" : `${a}…`;
}
function drawnRuns(e, n) {
  const t = [];
  let a = [];
  return e.forEach((e, r) => {
    Number.isFinite(e) ? a.push({
      x: n.x(r),
      y: n.y(e)
    }) : a.length > 0 && (t.push(a), a = []);
  }), a.length > 0 && t.push(a), t.filter(e => e.length > 1);
}
var ANNOTATION_LINE_CLEARANCE = 2;
function lineCrossesBox(e, n) {
  for (let t = 1; t < e.length; t++) {
    const a = e[t - 1],
      r = e[t];
    if (void 0 === a || void 0 === r) continue;
    const [i, s] = a.x <= r.x ? [a, r] : [r, a],
      o = Math.max(i.x, n.left),
      l = Math.min(s.x, n.right);
    if (o > l) continue;
    const c = e => s.x === i.x ? i.y : i.y + (s.y - i.y) * (e - i.x) / (s.x - i.x),
      u = s.x === i.x ? [i.y, s.y] : [c(o), c(l)];
    if (Math.min(...u) <= n.bottom && Math.max(...u) >= n.top) return !0;
  }
  return !1;
}
function placeAnnotations(e, n, t = e => estimateTextWidth(e, n.fontSize)) {
  const a = [],
    r = Math.max(0, n.right - n.left),
    i = n.lines ?? [],
    s = (e, t, a) => i.some(r => lineCrossesBox(r, {
      left: e - ANNOTATION_LINE_CLEARANCE,
      right: e + a + ANNOTATION_LINE_CLEARANCE,
      top: t - n.fontSize - ANNOTATION_LINE_CLEARANCE,
      bottom: t + ANNOTATION_LINE_CLEARANCE
    })),
    o = (e, n) => Math.abs(e - n) < 1,
    l = (e, n, t, r) => a.some((a, i) => i !== r && a.width > 0 && e < a.tx + a.width + 6 && a.tx < e + t + 6 && Math.abs(n - a.ty) < ANNOTATION_ROW),
    c = e => a.filter(n => n.width > 0 && o(n.px, e)).length,
    u = (e, t, a) => {
      const r = Math.max(n.left, Math.min(n.right - a, e - a / 2)),
        o = (e, a) => "above" === e ? t - ANNOTATION_LIFT - a * ANNOTATION_ROW : t + ANNOTATION_LIFT + .75 * n.fontSize + a * ANNOTATION_ROW,
        c = t - n.top >= ANNOTATION_LIFT + n.fontSize ? ["above", "below"] : ["below", "above"];
      for (const e of i.length > 0 ? [!0, !1] : [!1]) for (let t = 0; t < 3; t++) for (const i of c) {
        const c = o(i, t);
        if (c - n.fontSize >= n.top && c <= n.bottom && !l(r, c, a) && (!e || !s(r, c, a))) return {
          tx: r,
          ty: c
        };
      }
    },
    m = [...e].sort((e, n) => e.px - n.px),
    d = [];
  for (const e of m) {
    const n = clipToWidth(e.label, r, t),
      i = t(n),
      s = c(e.px) < ANNOTATION_MAX_AT_POINT ? u(e.px, e.py, i) : void 0;
    if (void 0 !== s) {
      a.push({
        label: n,
        title: e.label,
        px: e.px,
        py: e.py,
        ...s,
        width: i,
        color: e.color,
        kind: "note"
      });
      continue;
    }
    a.push({
      label: "",
      title: e.label,
      px: e.px,
      py: e.py,
      tx: e.px,
      ty: e.py,
      width: 0,
      color: e.color,
      kind: "ring"
    });
    const l = d.find(n => o(n.px, e.px));
    void 0 === l ? d.push({
      px: e.px,
      py: e.py,
      color: e.color,
      labels: [e.label]
    }) : l.labels.push(e.label);
  }
  for (const e of d) {
    const i = `+${e.labels.length}`,
      s = t(i),
      c = u(e.px, e.py, s);
    if (void 0 !== c) {
      a.push({
        label: i,
        title: e.labels.join("\n"),
        px: e.px,
        py: e.py,
        ...c,
        width: s,
        color: e.color,
        kind: "more"
      });
      continue;
    }
    const m = a.findLastIndex(n => "note" === n.kind && o(n.px, e.px)),
      d = a[m];
    if (void 0 === d) continue;
    const p = ` ${i}`,
      b = e => {
        const a = clipToWidth(d.title, e - t(p), t);
        if ("" === a || "…" === a) return;
        const r = `${a}${p}`,
          i = t(r),
          s = Math.max(n.left, Math.min(n.right - i, d.px - i / 2));
        return l(s, d.ty, i, m) ? void 0 : {
          label: r,
          tx: s,
          width: i
        };
      },
      g = b(r) ?? b(d.width);
    void 0 !== g && (a[m] = {
      ...d,
      ...g,
      title: [d.title, ...e.labels].join("\n")
    });
  }
  return a;
}