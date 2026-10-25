function LinkGlyph({
  glyph: e,
  size: n,
  color: t
}) {
  return (0, import_jsx_runtime16.jsx)("svg", {
    width: n,
    height: n,
    viewBox: `0 0 ${LINK_GLYPH_VIEWBOX} ${LINK_GLYPH_VIEWBOX}`,
    "aria-hidden": !0,
    style: {
      display: "block",
      flexShrink: 0,
      color: t
    },
    children: (0, import_jsx_runtime16.jsx)("path", {
      d: LINK_GLYPH_PATHS[e],
      fill: "currentColor",
      transform: LINK_GLYPH_TRANSFORM
    })
  });
}
function LinkCards({
  links: e,
  numbered: n = !1
}) {
  const t = useGrokTheme();
  return 0 === e.length ? null : (0, import_jsx_runtime16.jsx)("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      boxSizing: "border-box",
      border: `0.5px solid ${t.border.default}`,
      borderRadius: LINK_CARD_RADIUS_PX
    },
    children: e.map((e, a) => {
      const r = [e.site, e.date].filter(e => void 0 !== e).join(" · ");
      return (0, import_jsx_runtime16.jsxs)(import_react18.Fragment, {
        children: [a > 0 ? (0, import_jsx_runtime16.jsx)("div", {
          "aria-hidden": !0,
          style: {
            height: 1,
            marginLeft: LINK_DIVIDER_INSET_PX,
            background: t.border.weak
          }
        }) : null, (0, import_jsx_runtime16.jsxs)("a", {
          href: e.href,
          target: "_blank",
          rel: "noopener noreferrer",
          title: e.title,
          style: {
            display: "flex",
            alignItems: "center",
            gap: LINK_ROW_GAP_PX,
            boxSizing: "border-box",
            padding: `${LINK_ROW_PADDING_Y_PX}px ${LINK_ROW_INSET_PX}px`,
            textDecoration: "none",
            color: t.text.tertiary
          },
          children: [(0, import_jsx_runtime16.jsx)("span", {
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxSizing: "border-box",
              width: LINK_TILE_PX,
              height: LINK_TILE_PX,
              flexShrink: 0,
              borderRadius: LINK_TILE_RADIUS_PX,
              background: t.fill.secondary,
              border: `0.5px solid ${t.border.subtle}`
            },
            children: n ? (0, import_jsx_runtime16.jsx)("span", {
              style: {
                ...typeStyle(t, "label", "medium", t.text.secondary),
                ...tabularNums
              },
              children: a + 1
            }) : (0, import_jsx_runtime16.jsx)(LinkGlyph, {
              glyph: "link",
              size: LINK_ICON_PX,
              color: t.text.secondary
            })
          }), (0, import_jsx_runtime16.jsxs)("div", {
            style: {
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              minWidth: 0,
              flex: 1,
              minHeight: LINK_TEXT_HEIGHT_PX
            },
            children: [(0, import_jsx_runtime16.jsx)("p", {
              style: {
                ...typeStyle(t, "subtext", "regular", t.text.primary),
                ...truncate
              },
              children: e.title
            }), "" === r ? null : (0, import_jsx_runtime16.jsx)("p", {
              style: {
                ...typeStyle(t, "label", "regular", t.text.primary),
                ...truncate
              },
              children: r
            })]
          }), (0, import_jsx_runtime16.jsx)(LinkGlyph, {
            glyph: "arrowUpRight",
            size: LINK_ICON_PX,
            color: t.text.tertiary
          })]
        })]
      }, a);
    })
  });
}
markBlockKind(LinkCards, "embed");
var import_jsx_runtime17 = __toESM(require_jsx_runtime(), 1),
  PROPERTY_LABEL_PX = 120,
  PROPERTY_COLUMN_GAP_PX = 12,
  PROPERTY_ROW_GAP_PX = 8;
function Properties({
  items: e
}) {
  const n = useGrokTheme();
  return 0 === e.length ? null : (0, import_jsx_runtime17.jsx)("dl", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: PROPERTY_ROW_GAP_PX,
      margin: 0
    },
    children: e.map((e, t) => {
      const a = "string" == typeof e?.label ? e.label : "",
        r = e?.value;
      return (0, import_jsx_runtime17.jsxs)("div", {
        style: {
          display: "grid",
          gridTemplateColumns: `${PROPERTY_LABEL_PX}px minmax(0,1fr)`,
          columnGap: PROPERTY_COLUMN_GAP_PX,
          alignItems: "start"
        },
        children: [(0, import_jsx_runtime17.jsx)("dt", {
          style: typeStyle(n, "subtext", "regular", n.text.secondary),
          children: a
        }), (0, import_jsx_runtime17.jsx)("dd", {
          style: {
            ...typeStyle(n, "subtext", "regular", n.text.primary),
            minWidth: 0
          },
          children: "string" == typeof r ? keepFiguresWhole(r) : r
        })]
      }, t);
    })
  });
}
markBlockKind(Properties, "list");
var import_jsx_runtime18 = __toESM(require_jsx_runtime(), 1),
  PROS_CONS_GAP_PX = 16,
  PROS_CONS_MIN_CARD_PX = 240,
  PROS_CONS_CARD_PADDING = "12px 16px 16px",
  PROS_CONS_TITLE_GAP_PX = 8;
function ToneCard({
  heading: e,
  items: n,
  marker: t,
  theme: a
}) {
  return (0, import_jsx_runtime18.jsxs)("div", {
    style: {
      boxSizing: "border-box",
      minWidth: 0,
      background: a.bg.base,
      border: `1px solid ${a.border.default}`,
      borderRadius: a.radius.lg,
      padding: PROS_CONS_CARD_PADDING
    },
    children: [(0, import_jsx_runtime18.jsx)("h4", {
      style: typeStyle(a, "body1", "semibold", a.text.primary),
      children: e
    }), (0, import_jsx_runtime18.jsx)("div", {
      style: {
        marginTop: PROS_CONS_TITLE_GAP_PX
      },
      children: (0, import_jsx_runtime18.jsx)(BulletList, {
        items: n,
        marker: t
      })
    })]
  });
}
function ProsCons({
  pros: e,
  cons: n,
  prosHeading: t = "Pros",
  consHeading: a = "Cons"
}) {
  const r = useGrokTheme(),
    i = Array.isArray(e) ? e : [],
    s = Array.isArray(n) ? n : [];
  return 0 === i.length && 0 === s.length ? null : (0, import_jsx_runtime18.jsxs)("div", {
    style: {
      display: "grid",
      gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${PROS_CONS_MIN_CARD_PX}px), 1fr))`,
      gap: PROS_CONS_GAP_PX,
      alignItems: "start"
    },
    children: [0 === i.length ? null : (0, import_jsx_runtime18.jsx)(ToneCard, {
      heading: t,
      items: i,
      marker: "pro",
      theme: r
    }), 0 === s.length ? null : (0, import_jsx_runtime18.jsx)(ToneCard, {
      heading: a,
      items: s,
      marker: "con",
      theme: r
    })]
  });
}
markBlockKind(ProsCons, "chart");
var import_jsx_runtime19 = __toESM(require_jsx_runtime(), 1),
  STATUS_DOT_PX = 6,
  STATUS_DOT_GAP_PX = 6,
  STATUS_PADDING_Y_PX = 2,
  STATUS_PADDING_X_PX = 8;
function statusInk(e, n) {
  switch (n) {
    case "success":
      return {
        ink: e.text.success,
        tint: e.fill.successSubtle
      };
    case "warning":
      return {
        ink: e.text.warning,
        tint: e.fill.warningSubtle
      };
    case "danger":
      return {
        ink: e.text.danger,
        tint: e.fill.dangerSubtle
      };
    case "accent":
      return {
        ink: e.text.accent,
        tint: e.fill.accentSubtle
      };
    default:
      return {
        ink: e.text.secondary,
        tint: e.fill.secondary
      };
  }
}
function Status({
  tone: e,
  children: n
}) {
  const t = useGrokTheme(),
    {
      ink: a,
      tint: r
    } = statusInk(t, e),
    i = "string" == typeof n || "number" == typeof n ? String(n) : void 0;
  return (0, import_jsx_runtime19.jsxs)("span", {
    title: i,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: STATUS_DOT_GAP_PX,
      maxWidth: "100%",
      padding: `${STATUS_PADDING_Y_PX}px ${STATUS_PADDING_X_PX}px`,
      borderRadius: t.radius.full,
      background: r,
      verticalAlign: "top",
      whiteSpace: "nowrap"
    },
    children: [(0, import_jsx_runtime19.jsx)("span", {
      "aria-hidden": !0,
      style: {
        display: "block",
        flex: "none",
        width: STATUS_DOT_PX,
        height: STATUS_DOT_PX,
        borderRadius: t.radius.full,
        background: a
      }
    }), (0, import_jsx_runtime19.jsx)("span", {
      style: {
        ...typeStyle(t, "label", "medium", a),
        minWidth: 0,
        overflow: "hidden",
        textOverflow: "ellipsis"
      },
      children: n
    })]
  });
}
markBlockKind(Status, "embed");
var import_jsx_runtime20 = __toESM(require_jsx_runtime(), 1),
  import_react19 = __toESM(require_react(), 1),
  TOC_INDENT_PX = 16,
  TOC_PADDING = "12px 16px",
  TOC_GAP_PX = 4,
  TOC_REACHED_SLACK_PX = 2;
function scrollParentOf(e) {
  const n = e.ownerDocument.documentElement;
  let t,
    a = n.scrollHeight - n.clientHeight;
  for (let n = e.parentElement; null !== n; n = n.parentElement) {
    const {
      overflowY: e
    } = getComputedStyle(n);
    if ("auto" !== e && "scroll" !== e) continue;
    const r = n.scrollHeight - n.clientHeight;
    r > a && (t = n, a = r);
  }
  return t;
}
function activeIndex(e, n) {
  const t = scrollParentOf(n),
    a = (void 0 === t ? 0 : t.getBoundingClientRect().top) + TOC_REACHED_SLACK_PX,
    r = t ?? document.documentElement,
    i = r.scrollTop > 0 && r.scrollTop + r.clientHeight >= r.scrollHeight - 1;
  let s = 0,
    o = -1;
  return e.forEach((e, n) => {
    null !== e && (o = n, e.getBoundingClientRect().top <= a && (s = n));
  }), i && o >= 0 ? o : s;
}
function TableOfContents({
  items: e,
  title: n = "On this page"
}) {
  const t = useGrokTheme(),
    a = (0, import_react19.useRef)(null),
    [r, i] = (0, import_react19.useState)(0),
    s = e.filter(e => "object" == typeof e && null !== e && "string" == typeof e.label),
    o = uniqueHeadingIds(s.map(e => "string" == typeof e.id && "" !== e.id ? {
      id: e.id
    } : {
      slug: slugifyHeading(e.label)
    })),
    l = o.join("\n");
  if ((0, import_react19.useEffect)(() => {
    const e = a.current;
    if (null === e || "undefined" == typeof document) return;
    const n = () => {
      const n = "" === l ? [] : l.split("\n").map(e => document.getElementById(e));
      i(activeIndex(n, e));
    };
    return n(), window.addEventListener("scroll", n, {
      capture: !0,
      passive: !0
    }), window.addEventListener("resize", n), () => {
      window.removeEventListener("scroll", n, {
        capture: !0
      }), window.removeEventListener("resize", n);
    };
  }, [l]), 0 === s.length) return null;
  const c = e => n => {
    n.preventDefault(), document.getElementById(e)?.scrollIntoView({
      block: "start"
    });
  };
  return (0, import_jsx_runtime20.jsxs)("nav", {
    ref: a,
    "aria-label": n,
    style: {
      boxSizing: "border-box",
      width: "100%",
      display: "flex",
      flexDirection: "column",
      gap: TOC_GAP_PX,
      padding: TOC_PADDING,
      border: `1px solid ${t.border.default}`,
      borderRadius: t.radius.lg
    },
    children: [(0, import_jsx_runtime20.jsx)("p", {
      style: typeStyle(t, "label", "medium", t.text.secondary),
      children: n
    }), s.map((e, n) => {
      const a = o[n] ?? "",
        i = n === r,
        s = Math.max(0, Math.floor(Number(e.depth) || 0));
      return (0, import_jsx_runtime20.jsx)("a", {
        href: `#${a}`,
        onClick: c(a),
        "aria-current": i ? "location" : void 0,
        title: e.label,
        style: {
          ...typeStyle(t, "subtext", i ? "medium" : "regular", i ? t.text.primary : t.text.secondary),
          ...truncate,
          display: "block",
          paddingLeft: s * TOC_INDENT_PX,
          textDecoration: "none"
        },
        children: e.label
      }, `${a}-${n}`);
    })]
  });
}
markBlockKind(TableOfContents, "embed");
var import_jsx_runtime21 = __toESM(require_jsx_runtime(), 1),
  import_react20 = __toESM(require_react(), 1),
  QUOTE_BAR_PX = 4,
  QUOTE_BAR_RADIUS_PX = 2,
  QUOTE_TEXT_INSET_PX = 18,
  QUOTE_CITE_GAP_PX = 4;
function Quote({
  children: e,
  cite: n
}) {
  const t = useGrokTheme(),
    a = keepFiguresWholeIn(e),
    r = import_react20.Children.toArray(a).some(e => !("string" == typeof e && "" === e.trim())),
    i = void 0 === n || "" === n.trim() ? void 0 : n;
  return r || void 0 !== i ? (0, import_jsx_runtime21.jsxs)("blockquote", {
    style: {
      position: "relative",
      margin: 0,
      paddingLeft: QUOTE_TEXT_INSET_PX,
      display: "flex",
      flexDirection: "column",
      gap: QUOTE_CITE_GAP_PX
    },
    children: [(0, import_jsx_runtime21.jsx)("span", {
      "aria-hidden": !0,
      style: {
        position: "absolute",
        left: 0,
        top: 0,
        bottom: 0,
        width: QUOTE_BAR_PX,
        borderRadius: QUOTE_BAR_RADIUS_PX,
        background: t.border.strong
      }
    }), r ? (0, import_jsx_runtime21.jsx)("p", {
      style: typeStyle(t, "body1", "regular", t.text.primary),
      children: a
    }) : null, void 0 === i ? null : (0, import_jsx_runtime21.jsx)("p", {
      style: typeStyle(t, "subtext", "regular", t.text.primary),
      children: i
    })]
  }) : null;
}
markBlockKind(Quote, "embed");
var import_jsx_runtime22 = __toESM(require_jsx_runtime(), 1);
function Divider(e) {
  const n = useGrokTheme();
  return (0, import_jsx_runtime22.jsx)("hr", {
    style: {
      margin: 0,
      border: "none",
      borderTop: `0.5px solid ${n.border.default}`,
      height: 0
    }
  });
}
markBlockKind(Divider, "embed");
var import_jsx_runtime23 = __toESM(require_jsx_runtime(), 1),
  import_react21 = __toESM(require_react(), 1),
  GRID_GAP_PX = 12,
  GRID_MIN_CELL_PX = 260,
  GRID_MIN_CELL_3_PX = 200,
  GRID_MIN_CELL_4_PX = 220,
  GRID_LAPTOP_PAGE_PX = 1036,
  METRICS_COLUMN_GAP_PX = 28,
  METRICS_ROW_GAP_PX = 16,
  METRICS_FIGURE_LABEL_GAP_PX = 8,
  METRICS_LABEL_NOTE_GAP_PX = 4,
  METRICS_MIN_CELL_PX = 100,
  METRICS_VALUE_CHAR_PX = 14,
  METRICS_VALUE_NARROW_CHAR_PX = 7,
  METRICS_NARROW_CHAR = /[\s.,:;]/u,
  METRICS_WORD_BREAK = /\s+/u;
function cellDivider(e) {
  return `1px solid ${e.border.weak}`;
}
function Grid({
  columns: e = 2,
  joined: n = !1,
  plain: t = !1,
  children: a
}) {
  return 0 === import_react21.Children.toArray(a).length ? null : (0, import_jsx_runtime23.jsx)(SectionDepthContext.Provider, {
    value: GRID_CELL_SECTION_DEPTH,
    children: (0, import_jsx_runtime23.jsx)(InCardContext.Provider, {
      value: !t,
      children: n ? (0, import_jsx_runtime23.jsx)(JoinedGrid, {
        columns: e,
        children: a
      }) : (0, import_jsx_runtime23.jsx)(CardGrid, {
        columns: e,
        plain: t,
        children: a
      })
    })
  });
}
function gridPerRow({
  columns: e,
  count: n,
  width: t
}) {
  if (void 0 === t) return;
  let a = e;
  for (; a > 1 && t < a * gridMinCellPx(a) + (a - 1) * GRID_GAP_PX;) a -= 1;
  if (a >= e || n <= a) return Math.max(1, Math.min(a, Math.max(n, 1)));
  for (let e = a; e > 1; e--) if (n % e == 0) return e;
  return a;
}
function gridMinCellPx(e) {
  return e >= 5 ? Math.floor((GRID_LAPTOP_PAGE_PX - (e - 1) * GRID_GAP_PX) / e) : 4 === e ? GRID_MIN_CELL_4_PX : 3 === e ? GRID_MIN_CELL_3_PX : GRID_MIN_CELL_PX;
}
function CardGrid({
  columns: e,
  plain: n,
  children: t
}) {
  const a = useGrokTheme(),
    {
      ref: r,
      width: i
    } = useBlockWidth(),
    s = gridPerRow({
      columns: e,
      count: import_react21.Children.toArray(t).length,
      width: i
    }),
    o = `calc((100% - ${(e - 1) * GRID_GAP_PX}px) / ${e})`;
  return (0, import_jsx_runtime23.jsx)("div", {
    ref: r,
    style: {
      display: "grid",
      gridTemplateColumns: void 0 === s ? `repeat(auto-fit, minmax(min(100%, max(${gridMinCellPx(e)}px, ${o})), 1fr))` : `repeat(${s}, minmax(0, 1fr))`,
      gap: GRID_GAP_PX,
      alignItems: "start"
    },
    children: import_react21.Children.toArray(t).map((e, t) => (0, import_jsx_runtime23.jsx)("div", {
      style: n ? {
        minWidth: 0
      } : {
        ...cardChrome(a),
        ...CELL_COLUMN
      },
      children: e
    }, t))
  });
}
markBlockKind(Grid, "chart");
var CELL_COLUMN = {
  display: "flex",
  flexDirection: "column"
};
function JoinedGrid({
  columns: e,
  children: n
}) {
  const t = useGrokTheme(),
    {
      ref: a,
      width: r
    } = useBlockWidth(),
    i = import_react21.Children.toArray(n);
  let s = e;
  for (; s > 1 && void 0 !== r && r < s * gridMinCellPx(s);) s -= 1;
  const o = i.length % s;
  return (0, import_jsx_runtime23.jsx)("div", {
    ref: a,
    style: {
      ...cardChrome(t),
      padding: 0
    },
    children: (0, import_jsx_runtime23.jsx)("div", {
      style: {
        display: "grid",
        gridTemplateColumns: `repeat(${s}, minmax(0, 1fr))`
      },
      children: i.map((e, n) => (0, import_jsx_runtime23.jsx)("div", {
        style: {
          ...CELL_COLUMN,
          minWidth: 0,
          padding: CARD_PADDING_PX,
          borderTop: n >= s ? cellDivider(t) : void 0,
          borderLeft: n % s > 0 ? cellDivider(t) : void 0,
          gridColumn: o > 0 && n === i.length - 1 ? "span " + (s - o + 1) : void 0
        },
        children: e
      }, n))
    })
  });
}
function Segmented({
  options: e,
  value: n,
  onChange: t
}) {
  const a = useGrokTheme(),
    r = useCoarsePointer(),
    i = (0, import_react21.useContext)(HeadingLineContext);
  return (0, import_jsx_runtime23.jsx)("div", {
    role: "group",
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 16,
      marginBottom: i ? void 0 : 12
    },
    children: e.map(e => {
      const i = "string" == typeof e ? {
          value: e,
          label: e
        } : e,
        s = i.value === n;
      return (0, import_jsx_runtime23.jsx)("button", {
        type: "button",
        "aria-pressed": s,
        onClick: () => t(i.value),
        style: {
          ...typeStyle(a, "body2", s ? "medium" : "regular", s ? a.text.primary : a.text.tertiary),
          ...(r ? SEGMENT_TOUCH_HIT : SEGMENT_POINTER_HIT),
          background: "none",
          border: "none",
          cursor: "pointer"
        },
        children: (0, import_jsx_runtime23.jsxs)("span", {
          style: {
            display: "inline-block",
            padding: "2px 0",
            borderBottom: `1.5px solid ${s ? a.text.primary : "transparent"}`
          },
          children: [i.label, void 0 === countText(i.count) ? null : (0, import_jsx_runtime23.jsx)("span", {
            style: {
              ...typeStyle(a, "label", "regular", a.text.tertiary),
              ...tabularNums,
              marginLeft: 5
            },
            children: countText(i.count)
          })]
        })
      }, i.value);
    })
  });
}
markBlockKind(Segmented, "control");
var SEGMENT_POINTER_HIT = {
    padding: 0,
    margin: 0
  },
  SEGMENT_TOUCH_HIT = {
    padding: "11px 8px",
    margin: "-11px -8px"
  };
function metricsMinCellPx(e) {
  let n = 0;
  for (const t of e) for (const e of t.split(METRICS_WORD_BREAK)) {
    let t = 0;
    for (const n of e) t += METRICS_NARROW_CHAR.test(n) ? METRICS_VALUE_NARROW_CHAR_PX : METRICS_VALUE_CHAR_PX;
    n = Math.max(n, t);
  }
  return Math.max(METRICS_MIN_CELL_PX, n);
}
function metricsPerRow({
  count: e,
  width: n,
  minCellPx: t = METRICS_MIN_CELL_PX
}) {
  if (void 0 === n || 0 === e) return;
  const a = Math.max(1, Math.floor((n + METRICS_COLUMN_GAP_PX) / (t + METRICS_COLUMN_GAP_PX)));
  if (e <= a) return e;
  const r = Math.ceil(e / a);
  for (const n of [r, r + 1]) {
    const t = Math.ceil(e / n);
    if (e % t == 0) return t;
  }
  return Math.ceil(e / r);
}
function Metrics({
  metrics: e
}) {
  const n = useGrokTheme(),
    {
      ref: t,
      width: a
    } = useBlockWidth(),
    r = metricsMinCellPx(e.map(e => e.value)),
    i = metricsPerRow({
      count: e.length,
      width: a,
      minCellPx: r
    });
  return (0, import_jsx_runtime23.jsx)("div", {
    ref: t,
    style: {
      display: "grid",
      gridTemplateColumns: void 0 === i ? `repeat(auto-fit, minmax(min(${r}px, 100%), 1fr))` : `repeat(${i}, minmax(0, 1fr))`,
      columnGap: METRICS_COLUMN_GAP_PX,
      rowGap: METRICS_ROW_GAP_PX
    },
    children: e.map((e, t) => (0, import_jsx_runtime23.jsxs)("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        minWidth: 0
      },
      children: [(0, import_jsx_runtime23.jsx)("span", {
        style: {
          ...typeStyle(n, "metric", "medium", n.text.primary),
          ...tabularNums,
          minWidth: 0,
          overflow: "hidden",
          textOverflow: "ellipsis"
        },
        title: e.value,
        children: e.value
      }), (0, import_jsx_runtime23.jsx)("span", {
        style: {
          ...typeStyle(n, "subtext", "regular", n.text.primary),
          marginTop: METRICS_FIGURE_LABEL_GAP_PX
        },
        children: e.label
      }), void 0 === e.detail ? null : (0, import_jsx_runtime23.jsx)("span", {
        style: {
          ...typeStyle(n, "subtext", "regular", void 0 === e.tone ? n.text.secondary : n.text[e.tone]),
          marginTop: METRICS_LABEL_NOTE_GAP_PX
        },
        children: e.detail
      })]
    }, t))
  });
}
markBlockKind(Metrics, "metrics");
var import_jsx_runtime24 = __toESM(require_jsx_runtime(), 1),
  import_react22 = __toESM(require_react(), 1),
  CONTROL_HEIGHT_PX = 28,
  CONTROL_LINE_PX = 20,
  CONTROL_RADIUS_PX = 8,
  CONTROL_PADDING_X_PX = 8,
  BUTTON_HEIGHT_PX = 24,
  BUTTON_LINE_PX = 16,
  BUTTON_PADDING_X_PX = 10;
function controlBox(e) {
  return {
    boxSizing: "border-box",
    border: "none",
    background: e.fill.secondary,
    borderRadius: CONTROL_RADIUS_PX
  };
}
var FOCUS_RING_WIDTH_PX = 2,
  FOCUS_RING_OFFSET_PX = 2;
function focusRing(e) {
  return {
    outline: `${FOCUS_RING_WIDTH_PX}px solid ${e.border.focus}`,
    outlineOffset: FOCUS_RING_OFFSET_PX
  };
}
function showsFocus(e) {
  try {
    return e.matches(":focus-visible");
  } catch {
    return !0;
  }
}
function useControlState() {
  const [e, n] = (0, import_react22.useState)(!1),
    [t, a] = (0, import_react22.useState)(!1);
  return {
    hovered: e,
    focused: t,
    handlers: {
      onPointerEnter: e => {
        "touch" !== e.pointerType && n(!0);
      },
      onPointerLeave: () => n(!1),
      onFocus: e => a(showsFocus(e.currentTarget)),
      onBlur: () => a(!1)
    }
  };
}
function Input({
  label: e,
  value: n,
  onChange: t,
  placeholder: a,
  type: r = "text"
}) {
  const i = useGrokTheme(),
    s = useCoarsePointer(),
    o = (0, import_react22.useId)(),
    {
      focused: l,
      handlers: c
    } = useControlState();
  return (0, import_jsx_runtime24.jsxs)("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 4,
      minWidth: 0
    },
    children: [void 0 === e ? null : (0, import_jsx_runtime24.jsx)("label", {
      htmlFor: o,
      style: typeStyle(i, "label", "regular", i.text.secondary),
      children: e
    }), (0, import_jsx_runtime24.jsx)("input", {
      id: o,
      type: "text",
      inputMode: "number" === r ? "decimal" : void 0,
      value: n,
      placeholder: a,
      onChange: e => t(e.target.value),
      onFocus: c.onFocus,
      onBlur: c.onBlur,
      style: {
        ...typeStyle(i, "subtext", "regular", i.text.primary),
        ...controlBox(i),
        width: "100%",
        minWidth: 0,
        minHeight: s ? BOX_TOUCH_MIN_HEIGHT_PX : CONTROL_HEIGHT_PX,
        padding: `${(CONTROL_HEIGHT_PX - CONTROL_LINE_PX) / 2}px ${CONTROL_PADDING_X_PX}px`,
        ...(l ? focusRing(i) : {})
      }
    })]
  });
}
function Button({
  label: e,
  onClick: n,
  variant: t = "quiet",
  disabled: a = !1
}) {
  const r = useGrokTheme(),
    i = useCoarsePointer(),
    {
      hovered: s,
      focused: o,
      handlers: l
    } = useControlState();
  if ("" === e.trim()) return null;
  const c = "primary" === t,
    u = s && !a;
  return (0, import_jsx_runtime24.jsx)("button", {
    type: "button",
    disabled: a,
    onClick: a ? void 0 : n,
    ...l,
    style: {
      ...typeStyle(r, "label", "medium", c ? r.text.onPrimary : r.text.primary),
      boxSizing: "border-box",
      border: "none",
      borderRadius: r.radius.full,
      padding: `${(BUTTON_HEIGHT_PX - BUTTON_LINE_PX) / 2}px ${BUTTON_PADDING_X_PX}px`,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      verticalAlign: "top",
      maxWidth: "100%",
      minWidth: i ? BOX_TOUCH_MIN_HEIGHT_PX : void 0,
      minHeight: i ? BOX_TOUCH_MIN_HEIGHT_PX : BUTTON_HEIGHT_PX,
      background: c ? u ? r.fill.primaryHover : r.fill.primary : u ? r.border.default : r.fill.secondary,
      cursor: a ? "not-allowed" : "pointer",
      opacity: a ? .5 : void 0,
      ...(o && !a ? focusRing(r) : {})
    },
    children: e
  });
}
var CONTROL_LABEL_GAP_PX = 8,
  CONTROL_TOUCH_HIT = {
    padding: (BOX_TOUCH_MIN_HEIGHT_PX - CONTROL_LINE_PX) / 2 + "px 0",
    margin: -(BOX_TOUCH_MIN_HEIGHT_PX - CONTROL_LINE_PX) / 2 + "px 0"
  },
  CONTROL_POINTER_HIT = {
    padding: 0,
    margin: 0
  },
  CONTROL_TRANSITION_MS = 150,
  SELECT_CHEVRON_PX = 12,
  SELECT_PADDING_X_PX = CONTROL_PADDING_X_PX,
  SELECT_PADDING_Y_PX = (CONTROL_HEIGHT_PX - CONTROL_LINE_PX) / 2,
  SELECT_PADDING_RIGHT_PX = 2 * SELECT_PADDING_X_PX + SELECT_CHEVRON_PX,
  SWITCH_TRACK = {
    width: 32,
    height: 18
  },
  SWITCH_KNOB_INSET_PX = 2,
  SWITCH_KNOB_PX = SWITCH_TRACK.height - 2 * SWITCH_KNOB_INSET_PX,
  CHECKBOX_BOX_PX = 18,
  CHECKBOX_RADIUS_PX = 4.5,
  CHECKBOX_CHECK_PX = 12;
function disabledChrome(e) {
  return e ? {
    opacity: .5,
    cursor: "not-allowed"
  } : {
    opacity: void 0,
    cursor: "pointer"
  };
}
function focusIsVisible(e) {
  try {
    return e.matches(":focus-visible");
  } catch {
    return !0;
  }
}
function useFocusRing() {
  const [e, n] = (0, import_react22.useState)(!1);
  return {
    ring: e,
    onFocus: e => n(focusIsVisible(e.currentTarget)),
    onBlur: () => n(!1)
  };
}
var HIDDEN_INPUT = {
  position: "absolute",
  width: 1,
  height: 1,
  margin: 0,
  padding: 0,
  opacity: 0,
  pointerEvents: "none"
};
function controlRow({
  touch: e,
  disabled: n
}) {
  return {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    gap: CONTROL_LABEL_GAP_PX,
    maxWidth: "100%",
    verticalAlign: "top",
    userSelect: "none",
    ...(e ? CONTROL_TOUCH_HIT : CONTROL_POINTER_HIT),
    ...disabledChrome(n)
  };
}
function controlFocusRing(e, n) {
  return n ? {
    boxShadow: `0 0 0 2px ${e.border.focus}`
  } : {};
}
function Select({
  label: e,
  options: n,
  value: t,
  onChange: a,
  placeholder: r,
  disabled: i = !1
}) {
  const s = useGrokTheme(),
    o = useCoarsePointer(),
    l = (0, import_react22.useId)(),
    c = n.map(e => "string" == typeof e ? {
      value: e,
      label: e
    } : e),
    u = c.findIndex(e => e.value === t),
    m = -1 !== u,
    d = {
      background: s.bg.elevated,
      color: s.text.primary
    };
  return (0, import_jsx_runtime24.jsxs)("div", {
    style: {
      display: "inline-flex",
      flexDirection: "column",
      gap: 4,
      minWidth: 0,
      maxWidth: "100%",
      verticalAlign: "top"
    },
    children: [void 0 === e ? null : (0, import_jsx_runtime24.jsx)("label", {
      htmlFor: l,
      style: typeStyle(s, "label", "regular", s.text.secondary),
      children: e
    }), (0, import_jsx_runtime24.jsxs)("span", {
      style: {
        position: "relative",
        display: "inline-flex",
        alignItems: "center"
      },
      children: [(0, import_jsx_runtime24.jsxs)("select", {
        id: l,
        value: m ? String(u) : "",
        disabled: i,
        onChange: e => {
          const n = e.target.value,
            t = "" === n ? void 0 : c[Number(n)];
          void 0 !== t && a(t.value);
        },
        style: {
          ...typeStyle(s, "subtext", "regular", m ? s.text.primary : s.text.tertiary),
          boxSizing: "border-box",
          appearance: "none",
          WebkitAppearance: "none",
          colorScheme: s.kind,
          width: "100%",
          minWidth: 0,
          minHeight: o ? BOX_TOUCH_MIN_HEIGHT_PX : CONTROL_HEIGHT_PX,
          padding: `${SELECT_PADDING_Y_PX}px ${SELECT_PADDING_RIGHT_PX}px ${SELECT_PADDING_Y_PX}px ${SELECT_PADDING_X_PX}px`,
          border: "none",
          borderRadius: CONTROL_RADIUS_PX,
          background: s.fill.secondary,
          ...disabledChrome(i)
        },
        children: [void 0 === r && m ? null : (0, import_jsx_runtime24.jsx)("option", {
          value: "",
          disabled: !0,
          style: {
            ...d,
            color: s.text.tertiary
          },
          children: r ?? ""
        }), c.map((e, n) => (0, import_jsx_runtime24.jsx)("option", {
          value: String(n),
          style: d,
          children: e.label
        }, n))]
      }), (0, import_jsx_runtime24.jsx)("svg", {
        width: SELECT_CHEVRON_PX,
        height: SELECT_CHEVRON_PX,
        viewBox: "0 0 12 12",
        "aria-hidden": !0,
        style: {
          position: "absolute",
          right: SELECT_PADDING_X_PX,
          top: "50%",
          transform: "translateY(-50%)",
          pointerEvents: "none",
          color: s.text.secondary,
          opacity: i ? .5 : void 0
        },
        children: (0, import_jsx_runtime24.jsx)("path", {
          d: "M3 4.5 6 7.5 9 4.5",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: 1.5,
          strokeLinecap: "round",
          strokeLinejoin: "round"
        })
      })]
    })]
  });
}
function Toggle({
  label: e,
  value: n,
  onChange: t,
  disabled: a = !1
}) {
  const r = useGrokTheme(),
    i = useCoarsePointer(),
    s = useFocusRing();
  return (0, import_jsx_runtime24.jsxs)("label", {
    style: controlRow({
      touch: i,
      disabled: a
    }),
    children: [(0, import_jsx_runtime24.jsx)("input", {
      type: "checkbox",
      role: "switch",
      checked: n,
      disabled: a,
      onChange: e => t(e.target.checked),
      onFocus: s.onFocus,
      onBlur: s.onBlur,
      style: HIDDEN_INPUT
    }), (0, import_jsx_runtime24.jsx)("span", {
      "aria-hidden": !0,
      style: {
        position: "relative",
        display: "inline-block",
        boxSizing: "border-box",
        width: SWITCH_TRACK.width,
        height: SWITCH_TRACK.height,
        flexShrink: 0,
        borderRadius: 9999,
        background: n ? r.text.primary : r.border.strong,
        transition: `background ${CONTROL_TRANSITION_MS}ms ease`,
        ...controlFocusRing(r, s.ring)
      },
      children: (0, import_jsx_runtime24.jsx)("span", {
        style: {
          position: "absolute",
          top: SWITCH_KNOB_INSET_PX,
          left: SWITCH_KNOB_INSET_PX,
          width: SWITCH_KNOB_PX,
          height: SWITCH_KNOB_PX,
          borderRadius: 9999,
          background: r.bg.base,
          transform: `translateX(${n ? SWITCH_TRACK.width - SWITCH_TRACK.height : 0}px)`,
          transition: `transform ${CONTROL_TRANSITION_MS}ms ease`
        }
      })
    }), void 0 === e ? null : (0, import_jsx_runtime24.jsx)("span", {
      style: typeStyle(r, "subtext", "regular", r.text.primary),
      children: e
    })]
  });
}
function Checkbox({
  label: e,
  value: n,
  disabled: t = !1
}) {
  const a = useGrokTheme();
  return (0, import_jsx_runtime24.jsxs)("span", {
    role: "checkbox",
    "aria-checked": n,
    "aria-readonly": !0,
    "aria-disabled": t || void 0,
    style: {
      position: "relative",
      display: "inline-flex",
      alignItems: "center",
      gap: CONTROL_LABEL_GAP_PX,
      maxWidth: "100%",
      minHeight: CONTROL_LINE_PX,
      verticalAlign: "top",
      userSelect: "none",
      cursor: "default",
      opacity: t ? .5 : void 0
    },
    children: [(0, import_jsx_runtime24.jsx)("span", {
      "aria-hidden": !0,
      style: {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        boxSizing: "border-box",
        width: CHECKBOX_BOX_PX,
        height: CHECKBOX_BOX_PX,
        flexShrink: 0,
        borderRadius: CHECKBOX_RADIUS_PX,
        border: n ? `0.5px solid ${a.border.subtle}` : `1px solid ${a.border.strong}`,
        background: n ? a.fill.controlChecked : a.bg.base,
        color: a.text.onColor
      },
      children: n ? (0, import_jsx_runtime24.jsx)(CheckMark, {
        size: CHECKBOX_CHECK_PX
      }) : null
    }), void 0 === e ? null : (0, import_jsx_runtime24.jsx)("span", {
      style: typeStyle(a, "subtext", "regular", a.text.primary),
      children: e
    })]
  });
}
markBlockKind(Input, "embed"), markBlockKind(Button, "embed"), markBlockKind(Select, "embed"), markBlockKind(Toggle, "embed"), markBlockKind(Checkbox, "embed");
var import_jsx_runtime25 = __toESM(require_jsx_runtime(), 1),
  import_react23 = __toESM(require_react(), 1),
  TERM_GAP_PX = 10,
  WRAPPED_LINE_GAP_PX = 4,
  EQUATION_PADDING_PX = 16,
  STACK_GAP_PX = 2,
  RULE_PX = 1,
  SCRIPT_SCALE = .75,
  scriptStyle = {
    fontSize: 100 * SCRIPT_SCALE + "%",
    lineHeight: 1
  };
function ruleStyle(e) {
  return {
    display: "block",
    alignSelf: "stretch",
    height: RULE_PX,
    background: e.text.primary
  };
}
function terms(e) {
  const n = [];
  for (const t of import_react23.Children.toArray(e)) if ("string" == typeof t || "number" == typeof t) {
    const e = String(t).trim();
    if ("" === e) continue;
    n.push((0, import_jsx_runtime25.jsx)("span", {
      style: {
        whiteSpace: "normal"
      },
      children: e
    }, n.length));
  } else n.push(t);
  return n;
}
var LABEL_MAX_PX = 96,
  LABEL_TOOLTIP_FROM_CHARS = 8;
function Equation({
  label: e,
  children: n
}) {
  const t = useGrokTheme(),
    a = terms(n);
  if (0 === a.length) return null;
  const r = void 0 === e || "" === e.trim() ? void 0 : e;
  return (0, import_jsx_runtime25.jsxs)("div", {
    role: "math",
    style: {
      display: "grid",
      gridTemplateColumns: "minmax(0,1fr) auto minmax(min-content,1fr)",
      alignItems: "center",
      columnGap: TERM_GAP_PX,
      padding: `${EQUATION_PADDING_PX}px 0`
    },
    children: [(0, import_jsx_runtime25.jsx)("div", {
      style: {
        ...typeStyle(t, "body1", "regular", t.text.primary),
        gridColumn: 2,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        columnGap: TERM_GAP_PX,
        rowGap: WRAPPED_LINE_GAP_PX,
        whiteSpace: "nowrap",
        minWidth: 0,
        maxWidth: "100%",
        overflowX: "auto"
      },
      children: a
    }), void 0 === r ? null : (0, import_jsx_runtime25.jsx)("span", {
      style: {
        ...typeStyle(t, "subtext", "regular", t.text.secondary),
        gridColumn: 3,
        justifySelf: "end",
        whiteSpace: "nowrap",
        maxWidth: LABEL_MAX_PX,
        overflow: "hidden",
        textOverflow: "ellipsis"
      },
      title: r.length > LABEL_TOOLTIP_FROM_CHARS ? r : void 0,
      children: r
    })]
  });
}
function Frac({
  num: e,
  den: n
}) {
  const t = useGrokTheme();
  return (0, import_jsx_runtime25.jsxs)("span", {
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      gap: STACK_GAP_PX,
      verticalAlign: "middle"
    },
    children: [(0, import_jsx_runtime25.jsx)("span", {
      children: e
    }), (0, import_jsx_runtime25.jsx)("span", {
      "aria-hidden": !0,
      style: ruleStyle(t)
    }), (0, import_jsx_runtime25.jsx)("span", {
      children: n
    })]
  });
}
function Pow({
  base: e,
  exp: n
}) {
  const t = isTall(e);
  return (0, import_jsx_runtime25.jsxs)("span", {
    style: {
      display: "inline-flex",
      alignItems: "flex-start",
      verticalAlign: "middle",
      ...(t ? {
        padding: `${SCRIPT_LIFT_EM}em 0`
      } : {})
    },
    children: [(0, import_jsx_runtime25.jsx)("span", {
      children: e
    }), (0, import_jsx_runtime25.jsx)("sup", {
      style: {
        ...scriptStyle,
        verticalAlign: "baseline",
        ...(t ? {
          transform: `translateY(-${SCRIPT_BASELINE_EM}em)`
        } : {})
      },
      children: n
    })]
  });
}
markBlockKind(Equation, "text");
var SCRIPT_BASELINE_EM = .8,
  SCRIPT_LIFT_EM = .6;
function isTall(e) {
  if (!(0, import_react23.isValidElement)(e)) return !!Array.isArray(e) && e.some(isTall);
  const n = e,
    t = n.props;
  return n.type === Frac || (n.type === Sum ? void 0 !== t.from || void 0 !== t.to : ["children", "base", "exp", "num", "den"].some(e => isTall(t[e])));
}
var STRETCHED_DELIMITERS = {
  "(": "M8.5 2 Q1.5 50 8.5 98",
  ")": "M1.5 2 Q8.5 50 1.5 98",
  "[": "M8.5 2 H2.5 V98 H8.5",
  "]": "M1.5 2 H7.5 V98 H1.5",
  "|": "M5 2 V98"
};