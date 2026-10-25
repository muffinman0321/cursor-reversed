function CardHeader({
  children: e,
  trailing: n,
  style: t
}) {
  const {
      tokens: a,
      typography: r
    } = useHostTheme(),
    {
      size: s,
      stickyHeader: i,
      collapsible: o,
      isOpen: l,
      toggle: c
    } = (0, import_react3.useContext)(CardChromeContext),
    u = "lg" === s ? 32 : 28,
    p = "lg" === s ? canvasSpacing[2.5] : canvasSpacing[2],
    d = "lg" === s ? canvasSpacing[2] : canvasSpacing[1.5],
    m = {
      boxSizing: "border-box",
      ...(i ? {
        position: "sticky",
        top: 0,
        zIndex: 5,
        background: a.bg.editor
      } : {
        position: "relative"
      }),
      display: "flex",
      alignItems: "center",
      height: `${u}px`,
      fontSize: "12px",
      fontFamily: r.fontFamily,
      color: a.text.primary,
      borderBottom: o && !l ? "none" : `1px solid ${a.stroke.tertiary}`
    },
    g = {
      boxSizing: "border-box",
      flex: 1,
      minWidth: 0,
      display: "flex",
      alignItems: "center",
      height: "100%",
      padding: `0 ${p}px`,
      gap: `${d}px`,
      overflow: "hidden"
    },
    h = {
      display: "flex",
      alignItems: "center",
      gap: `${canvasSpacing[1.5]}px`,
      paddingRight: `${p}px`,
      flexShrink: 0,
      fontSize: "11px",
      color: a.text.secondary
    },
    b = null != n ? compactTrailingPills(n) : null;
  if (o) {
    const n = {
      all: "unset",
      ...m,
      cursor: "pointer",
      width: "100%",
      color: "inherit"
    };
    return (0, import_jsx_runtime2.jsxs)("button", {
      type: "button",
      onClick: c,
      "aria-expanded": l,
      style: mergeStyle(n, t),
      children: [(0, import_jsx_runtime2.jsxs)("div", {
        style: g,
        children: [(0, import_jsx_runtime2.jsx)(CanvasChevron, {
          expanded: l
        }), e]
      }), b ? (0, import_jsx_runtime2.jsx)("div", {
        style: h,
        children: b
      }) : null]
    });
  }
  return (0, import_jsx_runtime2.jsxs)("div", {
    style: mergeStyle(m, t),
    children: [(0, import_jsx_runtime2.jsx)("div", {
      style: g,
      children: e
    }), b ? (0, import_jsx_runtime2.jsx)("div", {
      style: h,
      children: b
    }) : null]
  });
}
function CardBody({
  children: e,
  style: n
}) {
  const {
      tokens: t,
      typography: a
    } = useHostTheme(),
    {
      collapsible: r,
      isOpen: s
    } = (0, import_react3.useContext)(CardChromeContext);
  return r && !s ? null : (0, import_jsx_runtime2.jsx)("div", {
    style: mergeStyle({
      boxSizing: "border-box",
      padding: `${canvasSpacing[3]}px`,
      fontSize: a.small.fontSize,
      lineHeight: a.small.lineHeight,
      fontFamily: a.fontFamily,
      color: t.text.secondary
    }, n),
    children: e
  });
}
function Button({
  children: e,
  variant: n = "primary",
  disabled: t = !1,
  type: a = "button",
  style: r,
  onClick: s
}) {
  const {
      tokens: i,
      radius: o,
      typography: l
    } = useHostTheme(),
    c = {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: `${canvasSpacing[.5]}px`,
      height: "24px",
      padding: `0 ${canvasSpacing[1.5]}px`,
      borderRadius: `${o.md}px`,
      fontSize: l.body.fontSize,
      lineHeight: l.body.lineHeight,
      fontWeight: 500,
      fontFamily: l.fontFamily,
      cursor: t ? "not-allowed" : "pointer",
      border: "1px solid transparent",
      opacity: t ? .5 : 1,
      width: "auto",
      whiteSpace: "nowrap",
      userSelect: "none",
      boxSizing: "border-box"
    },
    u = {
      primary: {
        background: i.accent.control,
        color: i.text.onAccent,
        borderColor: i.accent.control
      },
      secondary: {
        background: i.fill.secondary,
        color: i.text.primary,
        borderColor: i.stroke.primary
      },
      ghost: {
        background: "transparent",
        color: i.text.secondary,
        borderColor: "transparent"
      }
    },
    p = "primary" === n || "ghost" === n ? {
      transition: "background 120ms ease"
    } : {};
  return (0, import_jsx_runtime2.jsx)("button", {
    type: a,
    disabled: t,
    onClick: t ? void 0 : s,
    style: mergeStyle(mergeStyle(mergeStyle(c, u[n]), p), r),
    children: e
  });
}
function Pill({
  children: e,
  active: n = !1,
  size: t = "md",
  leadingContent: a,
  keyboardHint: r,
  disabled: s = !1,
  title: i,
  style: o,
  onClick: l
}) {
  const {
      tokens: c,
      radius: u,
      typography: p
    } = useHostTheme(),
    d = !!l,
    m = "sm" === t,
    g = n ? c.text.primary : c.text.secondary,
    h = n ? "transparent" : c.stroke.secondary,
    b = n ? c.fill.secondary : "transparent",
    f = {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      boxSizing: "border-box",
      borderRadius: `${u.full}px`,
      whiteSpace: "nowrap",
      userSelect: "none",
      fontFamily: p.fontFamily,
      fontWeight: n ? 500 : 400,
      fontSize: m ? "10px" : "12px",
      lineHeight: m ? "12px" : "14px",
      background: m ? c.fill.quaternary : b,
      color: g,
      border: m ? "none" : `1px solid ${h}`,
      padding: m ? `${canvasSpacing[.5]}px ${canvasSpacing[1.5]}px` : `${canvasSpacing[1.5]}px ${canvasSpacing[2.5]}px`,
      gap: m ? `${canvasSpacing[1]}px` : `${canvasSpacing[1.5]}px`,
      cursor: d ? s ? "not-allowed" : "pointer" : "default",
      opacity: s ? .3 : 1,
      transition: d ? "color 120ms ease, background 120ms ease" : void 0
    },
    y = (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, {
      children: [a ? (0, import_jsx_runtime2.jsx)("span", {
        style: {
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          color: "inherit"
        },
        children: a
      }) : null, (0, import_jsx_runtime2.jsx)("span", {
        style: {
          flexShrink: 0,
          color: "inherit"
        },
        children: e
      }), r ? (0, import_jsx_runtime2.jsx)("span", {
        style: {
          flexShrink: 0,
          color: c.text.primary,
          opacity: .3
        },
        children: r
      }) : null]
    });
  return d ? (0, import_jsx_runtime2.jsx)("button", {
    type: "button",
    disabled: s,
    title: i,
    onClick: s ? void 0 : l,
    style: mergeStyle(mergeStyle(f, {
      margin: 0
    }), o),
    children: y
  }) : (0, import_jsx_runtime2.jsx)("span", {
    title: i,
    style: mergeStyle(f, o),
    children: y
  });
}
function statToneColors(e) {
  return {
    success: e.lightGreen,
    danger: e.darkAmber,
    warning: e.brightOrange,
    info: e.lightBlue
  };
}
function Stat({
  value: e,
  label: n,
  tone: t,
  style: a
}) {
  const {
    tokens: r,
    typography: s,
    chart: i
  } = useHostTheme();
  return (0, import_jsx_runtime2.jsxs)("div", {
    style: mergeStyle({
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: `${canvasSpacing[.5]}px`,
      padding: `${canvasSpacing[3]}px ${canvasSpacing[2]}px`
    }, a),
    children: [(0, import_jsx_runtime2.jsx)("div", {
      style: {
        fontSize: "24px",
        lineHeight: "28px",
        fontWeight: 600,
        fontFamily: s.fontFamily,
        fontVariantNumeric: "tabular-nums",
        color: t ? statToneColors(i.palette)[t] : r.text.primary
      },
      children: e
    }), (0, import_jsx_runtime2.jsx)("div", {
      style: {
        fontSize: s.small.fontSize,
        lineHeight: s.small.lineHeight,
        fontFamily: s.fontFamily,
        color: r.text.secondary
      },
      children: n
    })]
  });
}
function calloutToneColors(e) {
  return {
    info: e.lightBlue,
    success: e.lightGreen,
    warning: e.brightOrange,
    danger: e.darkAmber,
    neutral: e.muted
  };
}
function Callout({
  children: e,
  tone: n = "info",
  title: t,
  icon: a,
  style: r
}) {
  const {
      tokens: s,
      typography: i,
      chart: o
    } = useHostTheme(),
    l = calloutToneColors(o.palette)[n],
    c = i.body.lineHeight,
    u = canvasSpacing[3],
    p = {
      boxSizing: "border-box",
      display: "flex",
      alignItems: "flex-start",
      gap: `${canvasSpacing[2.5]}px`,
      width: "100%",
      color: s.text.primary,
      fontFamily: i.fontFamily,
      fontSize: i.body.fontSize,
      fontWeight: i.body.fontWeight,
      lineHeight: c
    },
    d = {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      height: c,
      color: l
    },
    m = {
      flex: 1,
      minWidth: 0,
      display: "flex",
      flexDirection: "column",
      gap: `${canvasSpacing[1]}px`
    },
    g = {
      color: s.text.primary,
      fontWeight: 500,
      fontSize: i.body.fontSize,
      lineHeight: c
    },
    h = {
      color: s.text.primary,
      fontSize: i.body.fontSize,
      fontWeight: i.body.fontWeight,
      lineHeight: c
    },
    b = null != a ? (0, import_jsx_runtime2.jsx)("span", {
      style: {
        ...d,
        minWidth: u
      },
      children: a
    }) : (0, import_jsx_runtime2.jsx)("span", {
      style: {
        ...d,
        width: u
      },
      "aria-hidden": !0,
      children: (0, import_jsx_runtime2.jsx)(CalloutToneIcon, {
        tone: n,
        color: l
      })
    });
  return (0, import_jsx_runtime2.jsxs)("div", {
    role: "note",
    style: mergeStyle(p, r),
    children: [b, (0, import_jsx_runtime2.jsxs)("div", {
      style: m,
      children: [null != t ? (0, import_jsx_runtime2.jsx)("div", {
        style: g,
        children: t
      }) : null, null != e ? (0, import_jsx_runtime2.jsx)("div", {
        style: h,
        children: e
      }) : null]
    })]
  });
}
var FALLBACK_CHART_WIDTH = 480,
  DEFAULT_CHART_HEIGHT = 240,
  DEFAULT_PIE_SIZE = 200,
  VERTICAL_MARGINS = {
    top: 16,
    right: 12,
    bottom: 40,
    left: 48
  },
  HORIZONTAL_BAR_MARGINS = {
    top: 12,
    right: 28,
    bottom: 24,
    left: 96
  };
function useMeasuredWidth() {
  const e = (0, import_react4.useRef)(null),
    [n, t] = (0, import_react4.useState)(FALLBACK_CHART_WIDTH);
  return (0, import_react4.useEffect)(() => {
    const n = e.current;
    if (!n) return;
    const a = e => {
      const a = Math.round(e ?? n.getBoundingClientRect().width ?? n.clientWidth);
      a > 0 && t(a);
    };
    a();
    const r = new ResizeObserver(e => {
      a(e[0]?.contentRect.width);
    });
    return r.observe(n), () => r.disconnect();
  }, []), {
    ref: e,
    width: n
  };
}
function sanitize(e) {
  return Number.isFinite(e) && e >= 0 ? e : 0;
}
function trimZeros(e) {
  return e.replace(/\.0+$/, "").replace(/(\.\d*[1-9])0+$/, "$1");
}
function formatValue(e) {
  const n = Math.abs(e);
  return n >= 1e6 ? `${trimZeros((e / 1e6).toFixed(n >= 1e7 ? 0 : 1))}M` : n >= 1e3 ? `${trimZeros((e / 1e3).toFixed(n >= 1e4 ? 0 : 1))}K` : Number.isInteger(e) ? `${e}` : trimZeros(e.toFixed(n >= 10 ? 1 : 2));
}
function formatPercent(e) {
  return e >= 10 ? `${Math.round(e)}%` : `${trimZeros(e.toFixed(1))}%`;
}
function formatWithAffix(e, n = "", t = "") {
  return `${n}${formatValue(e)}${t}`;
}
function truncateLabel(e, n = 12) {
  return e.length <= n ? e : `${e.slice(0, Math.max(1, n - 3))}…`;
}
function estLabelWidthPx(e, n) {
  let t = 1;
  for (const a of e) t = Math.max(t, Math.min(a.length, n));
  return 7 * t + 14;
}
function fitStride(e, n, t) {
  const a = Math.max(1, Math.floor(n / Math.max(t, 1)));
  return e <= a ? 1 : Math.ceil(e / a);
}
function niceStep(e) {
  if (!Number.isFinite(e) || e <= 0) return 1;
  const n = 10 ** Math.floor(Math.log10(e)),
    t = e / n;
  return t <= 1 ? n : t <= 2 ? 2 * n : t <= 5 ? 5 * n : 10 * n;
}
function buildScale(e, n, t = {}, a = 4) {
  const {
    beginAtZero: r = !0,
    yMin: s,
    yMax: i,
    extra: o = []
  } = t;
  let l = Number.isFinite(e) ? e : 0,
    c = Number.isFinite(n) ? n : 1;
  for (const e of o) Number.isFinite(e) && (l = Math.min(l, e), c = Math.max(c, e));
  let u = s ?? (r ? Math.min(0, l) : l),
    p = i ?? c;
  Number.isFinite(u) || (u = 0), (!Number.isFinite(p) || p <= u) && (p = u + 1);
  const d = niceStep((p - u) / Math.max(a - 1, 1));
  null == s && (u = Math.floor(u / d) * d), null == i && (p = Math.ceil(p / d) * d), p <= u && (p = u + d);
  const m = [];
  for (let e = u; e <= p + d / 2; e += d) m.push(Number(e.toFixed(10)));
  const g = m[m.length - 1];
  return (null == g || g < p - 1e-6 * d) && m.push(Number(p.toFixed(10))), {
    ticks: m,
    min: u,
    max: p
  };
}
function valueFrac(e, n) {
  const t = e.max - e.min;
  if (t <= 0) return 0;
  const a = (sanitizeFinite(n) - e.min) / t;
  return a < 0 ? 0 : a > 1 ? 1 : a;
}
function sanitizeFinite(e) {
  return Number.isFinite(e) ? e : 0;
}
function toneToColor(e, n = chartPalette) {
  if (null != e) switch (e) {
    case "success":
      return n.lightGreen;
    case "danger":
      return n.darkAmber;
    case "warning":
      return n.brightOrange;
    case "info":
      return n.lightBlue;
    case "neutral":
      return n.muted;
  }
}
function seriesColor(e, n, t = chartColorSequence, a = chartPalette) {
  return toneToColor(n, a) ?? t[e % t.length];
}
function barColor(e, n, t, a = chartColorSequence, r = chartPalette) {
  const s = toneToColor(e[n].tone, r);
  return null != s ? s : 1 === e.length ? a[t % a.length] : a[n % a.length];
}
function svgTextProps(e, n) {
  return {
    fill: e.text.secondary,
    fontFamily: n,
    fontSize: canvasTypography.small.fontSize
  };
}
function renderYAxis(e, n, t, a, r, s = "", i = "", o = canvasTypography.fontFamily) {
  const l = Math.max(n - t.top - t.bottom, 1),
    c = svgTextProps(r, o);
  return a.ticks.map(n => {
    const o = t.top + l - valueFrac(a, n) * l;
    return (0, import_jsx_runtime3.jsxs)("g", {
      children: [n > a.min ? (0, import_jsx_runtime3.jsx)("line", {
        x1: t.left,
        x2: e - t.right,
        y1: o,
        y2: o,
        stroke: r.stroke.tertiary,
        strokeWidth: 1
      }) : null, (0, import_jsx_runtime3.jsx)("text", {
        x: t.left - canvasSpacing[2],
        y: o + 4,
        textAnchor: "end",
        ...c,
        children: formatWithAffix(n, i, s)
      })]
    }, n);
  });
}
function refLabelChip(e, n, t, a, r, s, i) {
  const o = 6.5 * e.length + 8,
    l = "end" === a ? n - o : n - o / 2;
  return (0, import_jsx_runtime3.jsxs)("g", {
    children: [(0, import_jsx_runtime3.jsx)("rect", {
      x: l,
      y: t - 11,
      width: o,
      height: 14,
      fill: s.bg.editor,
      rx: 2
    }), (0, import_jsx_runtime3.jsx)("text", {
      x: n,
      y: t,
      textAnchor: a,
      fill: r,
      fontFamily: i,
      fontSize: canvasTypography.small.fontSize,
      fontWeight: 500,
      children: e
    })]
  });
}
function renderReferenceLines(e, n, t, a, r, s, i, o = chartPalette, l = canvasTypography.fontFamily) {
  if (!s || 0 === s.length) return [];
  const c = Math.max(n - a.left - a.right, 1),
    u = Math.max(t - a.top - a.bottom, 1),
    p = [];
  for (const d of s) {
    if (!Number.isFinite(d.value)) continue;
    if (d.value < r.min || d.value > r.max) continue;
    const s = toneToColor(d.tone, o) ?? i.text.tertiary,
      m = `ref-${d.value}-${d.label ?? ""}`;
    if ("horizontal" === e) {
      const e = a.top + u - valueFrac(r, d.value) * u;
      p.push((0, import_jsx_runtime3.jsxs)("g", {
        children: [(0, import_jsx_runtime3.jsx)("line", {
          x1: a.left,
          x2: n - a.right,
          y1: e,
          y2: e,
          stroke: s,
          strokeWidth: 1,
          strokeDasharray: "4 3"
        }), d.label ? refLabelChip(d.label, n - a.right, e - 3, "end", s, i, l) : null]
      }, m));
    } else {
      const e = a.left + valueFrac(r, d.value) * c;
      p.push((0, import_jsx_runtime3.jsxs)("g", {
        children: [(0, import_jsx_runtime3.jsx)("line", {
          x1: e,
          x2: e,
          y1: a.top,
          y2: t - a.bottom,
          stroke: s,
          strokeWidth: 1,
          strokeDasharray: "4 3"
        }), d.label ? refLabelChip(d.label, e, a.top - 2, "middle", s, i, l) : null]
      }, m));
    }
  }
  return p;
}
function emptyState(e, n, t, a = canvasRadius, r = canvasTypography) {
  return (0, import_jsx_runtime3.jsx)("div", {
    style: mergeStyle({
      width: "100%",
      minWidth: 0,
      height: `${e}px`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: `${a.md}px`,
      border: `1px solid ${n.stroke.secondary}`,
      background: n.fill.quaternary,
      color: n.text.secondary,
      fontFamily: r.fontFamily,
      fontSize: r.small.fontSize,
      lineHeight: r.small.lineHeight
    }, t),
    children: "No data"
  });
}
function useTooltip() {
  const [e, n] = (0, import_react4.useState)(null);
  return {
    tip: e,
    show: (0, import_react4.useCallback)((e, t, a, r, s) => n({
      x: e,
      y: t,
      label: a,
      entries: r,
      total: s
    }), []),
    hide: (0, import_react4.useCallback)(() => n(null), [])
  };
}
function TooltipOverlay({
  tip: e,
  t: n,
  containerWidth: t,
  suffix: a,
  prefix: r
}) {
  const {
      radius: s,
      typography: i
    } = useHostTheme(),
    o = e.x + 180 + 16 > t ? Math.max(0, e.x - 180 - 12) : e.x + 12;
  return (0, import_jsx_runtime3.jsxs)("div", {
    style: {
      position: "absolute",
      top: `${Math.max(e.y - 8, 0)}px`,
      left: `${o}px`,
      minWidth: "180px",
      maxWidth: "260px",
      pointerEvents: "none",
      zIndex: 10,
      padding: `${canvasSpacing[1.5]}px ${canvasSpacing[2]}px`,
      background: n.bg.chrome,
      border: `1px solid ${n.stroke.primary}`,
      borderRadius: `${s.lg}px`,
      fontFamily: i.fontFamily,
      fontSize: canvasTypography.small.fontSize,
      lineHeight: canvasTypography.small.lineHeight,
      color: n.text.primary
    },
    children: [(0, import_jsx_runtime3.jsx)("div", {
      style: {
        fontWeight: 600,
        marginBottom: `${canvasSpacing[.5]}px`
      },
      children: e.label
    }), e.entries.map(e => (0, import_jsx_runtime3.jsxs)("div", {
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: `${canvasSpacing[3]}px`,
        marginBottom: "1px"
      },
      children: [(0, import_jsx_runtime3.jsxs)("div", {
        style: {
          display: "flex",
          alignItems: "center",
          gap: `${canvasSpacing[1]}px`,
          color: n.text.secondary
        },
        children: [(0, import_jsx_runtime3.jsx)("span", {
          style: {
            display: "inline-block",
            width: "8px",
            height: "8px",
            borderRadius: `${s.full}px`,
            background: e.color,
            flexShrink: 0
          }
        }), (0, import_jsx_runtime3.jsx)("span", {
          children: e.name
        })]
      }), (0, import_jsx_runtime3.jsx)("span", {
        style: {
          fontWeight: 600,
          fontVariantNumeric: "tabular-nums",
          color: n.text.primary
        },
        children: formatWithAffix(e.value, r ?? "", a ?? "")
      })]
    }, e.name)), null != e.total ? (0, import_jsx_runtime3.jsxs)("div", {
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: `${canvasSpacing[3]}px`,
        marginTop: `${canvasSpacing[.5]}px`,
        paddingTop: `${canvasSpacing[.5]}px`,
        borderTop: `1px solid ${n.stroke.secondary}`
      },
      children: [(0, import_jsx_runtime3.jsx)("span", {
        style: {
          color: n.text.secondary
        },
        children: "Total"
      }), (0, import_jsx_runtime3.jsx)("span", {
        style: {
          fontWeight: 600,
          fontVariantNumeric: "tabular-nums",
          color: n.text.primary
        },
        children: formatWithAffix(e.total, r ?? "", a ?? "")
      })]
    }) : null]
  });
}
function Legend({
  items: e,
  t: n
}) {
  const {
    typography: t
  } = useHostTheme();
  return e.length <= 1 ? null : (0, import_jsx_runtime3.jsx)("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      justifyContent: "center",
      gap: `${canvasSpacing[2]}px ${canvasSpacing[3]}px`,
      marginTop: `${canvasSpacing[2]}px`,
      fontFamily: t.fontFamily,
      fontSize: canvasTypography.small.fontSize,
      lineHeight: canvasTypography.small.lineHeight,
      color: n.text.secondary
    },
    children: e.map(e => (0, import_jsx_runtime3.jsxs)("div", {
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: `${canvasSpacing[1]}px`
      },
      children: [(0, import_jsx_runtime3.jsx)("span", {
        style: {
          width: "8px",
          height: "8px",
          borderRadius: `${canvasRadius.full}px`,
          background: e.color,
          flexShrink: 0
        }
      }), (0, import_jsx_runtime3.jsx)("span", {
        children: e.name
      })]
    }, e.name))
  });
}
function BarChart({
  categories: e = [],
  series: n = [],
  height: t = DEFAULT_CHART_HEIGHT,
  stacked: a = !1,
  horizontal: r = !1,
  normalized: s = !1,
  valueSuffix: i = "",
  valuePrefix: o = "",
  showValues: l,
  beginAtZero: c = !0,
  yMin: u,
  yMax: p,
  referenceLines: d,
  style: m
}) {
  const {
      tokens: g,
      chart: h,
      radius: b,
      typography: f
    } = useHostTheme(),
    {
      ref: y,
      width: _
    } = useMeasuredWidth(),
    {
      tip: x,
      show: k,
      hide: w
    } = useTooltip();
  n = n.map(e => ({
    ...e,
    data: e.data ?? []
  }));
  const $ = (e, t) => barColor(n, e, t, h.sequence, h.palette),
    v = a || s,
    j = e.length,
    C = n.length;
  if (0 === j || 0 === C) return emptyState(t, g, m, b, f);
  const S = !v && (l ?? (1 === C && j <= 8)),
    E = Math.max(_, 1),
    A = r ? {
      ...HORIZONTAL_BAR_MARGINS,
      right: S ? 48 : HORIZONTAL_BAR_MARGINS.right
    } : VERTICAL_MARGINS,
    N = Math.max(E - A.left - A.right, 1),
    T = Math.max(t - A.top - A.bottom, 1),
    F = r ? fitStride(j, T, 18) : fitStride(j, N, estLabelWidthPx(e, 12)),
    R = [];
  if (v) for (let e = 0; e < j; e++) {
    let t = 0;
    for (const a of n) t += sanitize(a.data[e] ?? 0);
    R.push(t);
  }
  const P = (d ?? []).map(e => e.value).filter(e => Number.isFinite(e));
  let L;
  if (s) L = buildScale(0, 100, {
    yMin: 0,
    yMax: 100,
    extra: P
  });else if (v) L = buildScale(0, Math.max(...R, 0), {
    beginAtZero: !0,
    extra: P
  });else {
    let e = Number.POSITIVE_INFINITY,
      t = 0;
    for (const a of n) for (const n of a.data) {
      const a = sanitize(n);
      e = Math.min(e, a), t = Math.max(t, a);
    }
    Number.isFinite(e) || (e = 0), L = buildScale(e, t, {
      beginAtZero: c,
      yMin: u,
      yMax: p,
      extra: P
    });
  }
  const I = s ? "%" : i,
    O = s ? "" : o,
    z = (t, a, r) => {
      const i = n.map((e, n) => {
          const a = sanitize(e.data[t] ?? 0),
            r = s && R[t] > 0 ? a / R[t] * 100 : a;
          return {
            color: $(n, t),
            name: e.name,
            value: r
          };
        }),
        o = v && !s ? R[t] : void 0;
      k(a, r, e[t], i, o);
    };
  if (r) {
    const a = T / Math.max(j, 1),
      r = svgTextProps(g, f.fontFamily);
    return (0, import_jsx_runtime3.jsxs)("div", {
      ref: y,
      style: mergeStyle({
        width: "100%",
        minWidth: 0,
        position: "relative"
      }, m),
      onMouseLeave: w,
      children: [(0, import_jsx_runtime3.jsxs)("svg", {
        width: E,
        height: t,
        viewBox: `0 0 ${E} ${t}`,
        role: "img",
        "aria-label": "Bar chart",
        style: {
          display: "block",
          width: "100%",
          height: `${t}px`
        },
        children: [L.ticks.map(e => {
          const n = A.left + valueFrac(L, e) * N;
          return (0, import_jsx_runtime3.jsxs)("g", {
            children: [e > L.min ? (0, import_jsx_runtime3.jsx)("line", {
              x1: n,
              x2: n,
              y1: A.top,
              y2: t - A.bottom,
              stroke: g.stroke.tertiary,
              strokeWidth: 1
            }) : null, (0, import_jsx_runtime3.jsx)("text", {
              x: n,
              y: t - canvasSpacing[1],
              textAnchor: "middle",
              ...r,
              children: formatWithAffix(e, O, I)
            })]
          }, e);
        }), e.map((e, t) => {
          const i = A.top + t * a;
          if (v) {
            const o = R[t];
            let l = 0;
            return (0, import_jsx_runtime3.jsxs)("g", {
              onMouseMove: e => {
                const n = e.currentTarget.ownerSVGElement.getBoundingClientRect();
                z(t, e.clientX - n.left, e.clientY - n.top);
              },
              children: [(j - 1 - t) % F == 0 ? (0, import_jsx_runtime3.jsx)("text", {
                x: A.left - canvasSpacing[2],
                y: i + a / 2,
                textAnchor: "end",
                dominantBaseline: "middle",
                ...r,
                children: truncateLabel(e, 14)
              }) : null, n.map((e, n) => {
                const r = sanitize(e.data[t] ?? 0),
                  c = (o > 0 ? s ? r / o : r / L.max : 0) * N,
                  u = A.left + l;
                return l += c, (0, import_jsx_runtime3.jsx)("rect", {
                  x: u,
                  y: i + .15 * a,
                  width: Math.max(c, 0),
                  height: .7 * a,
                  fill: $(n, t),
                  rx: 0 === t || t === j - 1 ? 2 : 0
                }, e.name);
              })]
            }, e);
          }
          const o = .7 * a / C;
          return (0, import_jsx_runtime3.jsxs)("g", {
            onMouseMove: e => {
              const n = e.currentTarget.ownerSVGElement.getBoundingClientRect();
              z(t, e.clientX - n.left, e.clientY - n.top);
            },
            children: [(j - 1 - t) % F == 0 ? (0, import_jsx_runtime3.jsx)("text", {
              x: A.left - canvasSpacing[2],
              y: i + a / 2,
              textAnchor: "end",
              dominantBaseline: "middle",
              ...r,
              children: truncateLabel(e, 14)
            }) : null, n.map((e, n) => {
              const r = sanitize(e.data[t] ?? 0),
                s = valueFrac(L, r) * N,
                l = i + .15 * a + n * o;
              return (0, import_jsx_runtime3.jsxs)("g", {
                children: [(0, import_jsx_runtime3.jsx)("rect", {
                  x: A.left,
                  y: l,
                  width: s,
                  height: Math.max(o - 1, 1),
                  fill: $(n, t)
                }), S && r > 0 ? (0, import_jsx_runtime3.jsx)("text", {
                  x: A.left + s + canvasSpacing[1.5],
                  y: l + o / 2,
                  textAnchor: "start",
                  dominantBaseline: "middle",
                  fill: g.text.primary,
                  fontFamily: f.fontFamily,
                  fontSize: canvasTypography.small.fontSize,
                  fontWeight: 500,
                  children: formatWithAffix(r, O, I)
                }) : null]
              }, e.name);
            })]
          }, e);
        }), renderReferenceLines("vertical", E, t, A, L, d, g, h.palette, f.fontFamily)]
      }), x ? (0, import_jsx_runtime3.jsx)(TooltipOverlay, {
        tip: x,
        t: g,
        containerWidth: E,
        suffix: I,
        prefix: O
      }) : null]
    });
  }
  const q = N / Math.max(j, 1),
    M = svgTextProps(g, f.fontFamily);
  return (0, import_jsx_runtime3.jsxs)("div", {
    ref: y,
    style: mergeStyle({
      width: "100%",
      minWidth: 0,
      position: "relative"
    }, m),
    onMouseLeave: w,
    children: [(0, import_jsx_runtime3.jsxs)("svg", {
      width: E,
      height: t,
      viewBox: `0 0 ${E} ${t}`,
      role: "img",
      "aria-label": "Bar chart",
      style: {
        display: "block",
        width: "100%",
        height: `${t}px`
      },
      children: [renderYAxis(E, t, A, L, g, I, O, f.fontFamily), e.map((e, a) => {
        const r = A.left + a * q;
        if (v) {
          const i = R[a];
          let o = 0;
          const l = Math.min(.7 * q, 56),
            c = r + (q - l) / 2;
          return (0, import_jsx_runtime3.jsxs)("g", {
            onMouseMove: e => {
              const n = e.currentTarget.ownerSVGElement.getBoundingClientRect();
              z(a, e.clientX - n.left, e.clientY - n.top);
            },
            children: [(0, import_jsx_runtime3.jsx)("rect", {
              x: r,
              y: A.top,
              width: q,
              height: T,
              fill: "transparent"
            }), [...n].reverse().map((e, n) => {
              const t = C - 1 - n,
                r = sanitize(e.data[a] ?? 0),
                u = (i > 0 ? s ? r / i : r / L.max : 0) * T,
                p = A.top + T - o - u;
              return o += u, (0, import_jsx_runtime3.jsx)("rect", {
                x: c,
                y: p,
                width: l,
                height: Math.max(u, 0),
                fill: $(t, a)
              }, e.name);
            }), C > 1 ? (() => {
              let e = 0;
              return [...n].reverse().map((n, t) => {
                const r = sanitize(n.data[a] ?? 0),
                  o = i > 0 ? s ? r / i : r / L.max : 0;
                if (e += o * T, t === C - 1) return null;
                const u = A.top + T - e;
                return (0, import_jsx_runtime3.jsx)("line", {
                  x1: c,
                  x2: c + l,
                  y1: u,
                  y2: u,
                  stroke: g.bg.editor,
                  strokeWidth: .5,
                  strokeOpacity: .4
                }, `sep-${n.name}`);
              });
            })() : null, (j - 1 - a) % F == 0 ? (0, import_jsx_runtime3.jsx)("text", {
              x: r + q / 2,
              y: t - canvasSpacing[1],
              textAnchor: "middle",
              ...M,
              children: truncateLabel(e)
            }) : null]
          }, e);
        }
        const i = .7 * q,
          o = i / C,
          l = r + (q - i) / 2;
        return (0, import_jsx_runtime3.jsxs)("g", {
          onMouseMove: e => {
            const n = e.currentTarget.ownerSVGElement.getBoundingClientRect();
            z(a, e.clientX - n.left, e.clientY - n.top);
          },
          children: [(0, import_jsx_runtime3.jsx)("rect", {
            x: r,
            y: A.top,
            width: q,
            height: T,
            fill: "transparent"
          }), n.map((e, n) => {
            const t = sanitize(e.data[a] ?? 0),
              r = valueFrac(L, t) * T,
              s = l + n * o,
              i = A.top + T - r,
              c = 1 === C || o >= 14;
            return (0, import_jsx_runtime3.jsxs)("g", {
              children: [(0, import_jsx_runtime3.jsx)("rect", {
                x: s,
                y: i,
                width: Math.max(o - 1, 1),
                height: r,
                fill: $(n, a)
              }), S && c && t > 0 ? (0, import_jsx_runtime3.jsx)("text", {
                x: s + o / 2,
                y: Math.max(i - 4, A.top),
                textAnchor: "middle",
                fill: g.text.primary,
                fontFamily: f.fontFamily,
                fontSize: canvasTypography.small.fontSize,
                fontWeight: 500,
                children: formatWithAffix(t, O, I)
              }) : null]
            }, e.name);
          }), (j - 1 - a) % F == 0 ? (0, import_jsx_runtime3.jsx)("text", {
            x: r + q / 2,
            y: t - canvasSpacing[1],
            textAnchor: "middle",
            ...M,
            children: truncateLabel(e)
          }) : null]
        }, e);
      }), renderReferenceLines("horizontal", E, t, A, L, d, g, h.palette, f.fontFamily)]
    }), x ? (0, import_jsx_runtime3.jsx)(TooltipOverlay, {
      tip: x,
      t: g,
      containerWidth: E,
      suffix: I,
      prefix: O
    }) : null, (0, import_jsx_runtime3.jsx)(Legend, {
      items: n.map((e, n) => {
        return {
          name: e.name,
          color: (t = n, a = e.tone, seriesColor(t, a, h.sequence, h.palette))
        };
        var t, a;
      }),
      t: g
    })]
  });
}