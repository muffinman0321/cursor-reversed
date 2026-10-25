var UNPLACED = {
  element: null,
  offset: 0
};
function compareDocument(e, n) {
  return e.compareDocumentPosition(n) & e.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
}
function isPlaced(e) {
  return null !== e.place.element && e.place.element.isConnected;
}
function createHeadingIdRegistry() {
  let e = [];
  const n = () => uniqueHeadingIds(e.map(e => e.source)),
    t = () => {
      const t = n(),
        a = e.filter((e, n) => e.id !== t[n]);
      e.forEach((e, n) => {
        e.id = t[n] ?? e.id;
      });
      for (const e of a) e.place.onChange?.();
    },
    a = (n, t, a) => {
      let r = (n => e.find(e => e.owner === n))(n);
      return void 0 === r ? (r = {
        owner: n,
        source: t,
        place: a ?? UNPLACED,
        id: ""
      }, e.push(r)) : (r.source = t, r.place = a ?? r.place), r;
    };
  return {
    claim(t, r) {
      const i = a(t, r, void 0);
      return i.id = n()[e.indexOf(i)] ?? soleHeadingId(r), i.id;
    },
    place(n, r, i) {
      a(n, r, i), (() => {
        const n = e.filter(isPlaced),
          a = e.filter(e => !isPlaced(e));
        n.sort((e, n) => (e.place.element === n.place.element ? 0 : compareDocument(e.place.element, n.place.element)) || e.place.offset - n.place.offset), e = [...n, ...a], t();
      })();
    },
    release(n) {
      const a = e.findIndex(e => e.owner === n);
      a >= 0 && (e.splice(a, 1), t());
    }
  };
}
function soleHeadingId(e) {
  return uniqueHeadingIds([e])[0] ?? EMPTY_SLUG;
}
var HeadingIdContext = (0, import_react15.createContext)(void 0);
function ownerAt(e, n) {
  const t = e[n] ?? {};
  return e[n] = t, t;
}
function useRerender() {
  const [, e] = (0, import_react15.useReducer)(e => e + 1, 0);
  return e;
}
function useHeadingId({
  id: e,
  heading: n
}) {
  const t = (0, import_react15.useContext)(HeadingIdContext),
    a = (0, import_react15.useRef)({}).current,
    r = (0, import_react15.useRef)(null),
    i = useRerender(),
    s = headingIdSource({
      id: e,
      heading: n
    });
  return (0, import_react15.useEffect)(() => {
    const s = headingIdSource({
      id: e,
      heading: n
    });
    void 0 !== t && void 0 !== s && t.place(a, s, {
      element: r.current,
      offset: 0,
      onChange: i
    });
  }, [t, a, i, e, n]), (0, import_react15.useEffect)(() => () => t?.release(a), [t, a]), void 0 === s ? {
    id: void 0,
    ref: r
  } : void 0 === t ? {
    id: soleHeadingId(s),
    ref: r
  } : {
    id: t.claim(a, s),
    ref: r
  };
}
function useHiddenHeadingIds(e, n) {
  const t = (0, import_react15.useContext)(HeadingIdContext),
    a = (0, import_react15.useRef)([]).current,
    r = (0, import_react15.useRef)(e);
  r.current = e;
  const i = e.map(sourceKey).join("\n");
  void 0 !== t && e.forEach((e, n) => {
    t.claim(ownerAt(a, n), e);
  }), (0, import_react15.useEffect)(() => {
    if (void 0 === t) return;
    const e = r.current;
    e.forEach((e, r) => {
      t.place(ownerAt(a, r), e, {
        element: n.current,
        offset: r + 1
      });
    });
    for (const n of a.slice(e.length)) t.release(n);
  }, [t, a, n, i]), (0, import_react15.useEffect)(() => () => {
    for (const e of a) t?.release(e);
  }, [t, a]);
}
var import_react16 = __toESM(require_react(), 1),
  HeadingLineContext = (0, import_react16.createContext)(!1);
function pageWidthStyle(e) {
  switch (e) {
    case "column":
      return {
        maxWidth: GROK_PAGE_COLUMN_PX,
        margin: "0 auto"
      };
    case "wide":
      return {
        maxWidth: GROK_PAGE_WIDE_MAX_PX,
        margin: "0 auto"
      };
    case "full":
      return {
        width: "100%"
      };
  }
}
function Page({
  title: e,
  summary: n,
  width: t = "column",
  children: a
}) {
  const r = useGrokTheme(),
    [i] = (0, import_react17.useState)(createHeadingIdRegistry),
    s = import_react17.Children.toArray(a),
    o = gapsBetween(s, {
      afterHeading: void 0 === n ? RHYTHM.afterTitle : void 0,
      precededBy: void 0 === n ? void 0 : "text",
      beforeSection: SECTION_LEVELS[0].before
    });
  return (0, import_jsx_runtime14.jsxs)("div", {
    style: {
      ...pageWidthStyle(t),
      fontFamily: r.font.family,
      color: r.text.primary,
      overflowWrap: "anywhere"
    },
    children: [(0, import_jsx_runtime14.jsx)("h1", {
      style: typeStyle(r, "heading1", "semibold", r.text.primary),
      children: e
    }), void 0 === n ? null : (0, import_jsx_runtime14.jsx)("p", {
      style: {
        ...typeStyle(r, "body1", "regular", r.text.primary),
        marginTop: RHYTHM.afterTitle
      },
      children: n
    }), (0, import_jsx_runtime14.jsx)(HeadingIdContext.Provider, {
      value: i,
      children: s.map((e, n) => (0, import_jsx_runtime14.jsx)("div", {
        style: {
          marginTop: o[n]
        },
        children: e
      }, n))
    })]
  });
}
var SECTION_LEVELS = [{
  tag: "h2",
  type: "heading2",
  weight: "semibold",
  before: 64,
  after: 16
}, {
  tag: "h3",
  type: "heading3",
  weight: "medium",
  before: 48,
  after: 12
}, {
  tag: "h4",
  type: "body1",
  weight: "semibold",
  before: RHYTHM.embed,
  after: 16,
  foldAfter: 8
}, {
  tag: "h5",
  type: "subtext",
  weight: "medium",
  before: RHYTHM.embed,
  after: 16
}, {
  tag: "h6",
  type: "label",
  weight: "medium",
  ink: "secondary",
  uppercase: !0,
  before: RHYTHM.embed,
  after: 16
}];
function sectionLevel(e) {
  return SECTION_LEVELS[Math.min(Math.max(e, 0), SECTION_LEVELS.length - 1)];
}
var FOLD_TOUCH_HIT_PX = 44,
  CHEVRON_SLOT_PX = 16,
  CHEVRON_GLYPH_PX = 12,
  CHEVRON_GAP_PX = 6,
  FOLD_BODY_INSET_PX = CHEVRON_SLOT_PX + CHEVRON_GAP_PX;
function foldHit(e, n) {
  if (!e) return {
    padding: 0,
    margin: 0
  };
  const t = Math.max(0, (FOLD_TOUCH_HIT_PX - n) / 2);
  return {
    padding: `${t}px 0`,
    margin: -t + "px 0"
  };
}
function hasSelectionInside(e) {
  const n = e.ownerDocument.defaultView?.getSelection?.() ?? null;
  return null !== n && !n.isCollapsed && null !== n.anchorNode && e.contains(n.anchorNode);
}
function px(e) {
  return Number.parseFloat(e);
}
function Chevron({
  open: e,
  color: n,
  lineHeightPx: t
}) {
  const a = (CHEVRON_SLOT_PX - CHEVRON_GLYPH_PX) / 2;
  return (0, import_jsx_runtime14.jsx)("svg", {
    width: CHEVRON_SLOT_PX,
    height: CHEVRON_SLOT_PX,
    viewBox: `${-a} ${-a} ${CHEVRON_SLOT_PX} ${CHEVRON_SLOT_PX}`,
    "aria-hidden": !0,
    style: {
      display: "block",
      flexShrink: 0,
      marginTop: (t - CHEVRON_SLOT_PX) / 2,
      color: n,
      transform: e ? void 0 : "rotate(-90deg)"
    },
    children: (0, import_jsx_runtime14.jsx)("path", {
      d: "M2.5 4.25 6 7.75 9.5 4.25",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.5,
      strokeLinecap: "round",
      strokeLinejoin: "round"
    })
  });
}
function Section({
  heading: e,
  id: n,
  caption: t,
  actions: a,
  collapsible: r = !1,
  defaultOpen: i = !1,
  children: s
}) {
  const o = useGrokTheme(),
    l = useCoarsePointer(),
    {
      id: c,
      ref: u
    } = useHeadingId({
      id: n,
      heading: e
    }),
    m = (0, import_react17.useContext)(SectionDepthContext),
    d = (0, import_react17.useContext)(InCardContext),
    p = sectionLevel(m),
    [b, g] = (0, import_react17.useState)(i),
    h = r && void 0 !== e && "" !== e.trim(),
    f = a ?? void 0,
    _ = import_react17.Children.toArray(s);
  useHiddenHeadingIds(h && !b ? hiddenHeadingSources(_) : NO_HIDDEN_HEADINGS, u);
  const y = gapsBetween(_, {
      afterHeading: void 0 !== e || void 0 !== f ? h ? p.foldAfter ?? p.after : p.after : void 0,
      beforeSection: sectionLevel(m + 1).before
    }),
    x = {
      ...typeStyle(o, p.type, p.weight, "secondary" === p.ink ? o.text.secondary : o.text.primary),
      ...(p.uppercase ? {
        textTransform: "uppercase"
      } : {})
    },
    k = px(o.font[p.type].lineHeight),
    $ = p.tag,
    w = m === GRID_CELL_SECTION_DEPTH,
    v = void 0 === t ? -1 : captionedBlock(_),
    j = () => g(e => !e),
    C = `${(0, import_react17.useId)()}-subtitle`,
    E = void 0 !== t && -1 === v,
    S = E ? (0, import_jsx_runtime14.jsx)("p", {
      id: h ? C : void 0,
      "data-section-caption": !0,
      onClick: h ? e => {
        hasSelectionInside(e.currentTarget) || j();
      } : void 0,
      style: {
        ...captionStyle(o),
        marginTop: SUBTITLE_GAP_PX,
        ...(h ? {
          paddingLeft: FOLD_BODY_INSET_PX,
          cursor: "pointer"
        } : void 0)
      },
      children: t
    }) : null,
    A = void 0 === e ? null : h ? (0, import_jsx_runtime14.jsx)($, {
      style: {
        ...x,
        flex: "1 1 auto",
        minWidth: 0
      },
      children: (0, import_jsx_runtime14.jsxs)("button", {
        type: "button",
        "aria-expanded": b,
        "aria-describedby": E ? C : void 0,
        onClick: j,
        style: {
          ...foldHit(l, k),
          display: "flex",
          alignItems: "flex-start",
          gap: CHEVRON_GAP_PX,
          width: "100%",
          textAlign: "start",
          appearance: "none",
          background: "none",
          border: "none",
          font: "inherit",
          letterSpacing: "inherit",
          color: "inherit",
          cursor: "pointer"
        },
        children: [(0, import_jsx_runtime14.jsx)(Chevron, {
          open: b,
          color: o.text.tertiary,
          lineHeightPx: k
        }), (0, import_jsx_runtime14.jsx)("span", {
          style: {
            flex: "1 1 auto",
            minWidth: 0
          },
          children: e
        })]
      })
    }) : (0, import_jsx_runtime14.jsx)($, {
      style: x,
      children: e
    }),
    N = _.map((e, n) => n !== v || void 0 === t ? (0, import_jsx_runtime14.jsx)("div", {
      style: {
        marginTop: y[n]
      },
      children: e
    }, n) : !d && drawsChartCard(e) ? (0, import_jsx_runtime14.jsx)("div", {
      style: {
        marginTop: y[n]
      },
      children: (0, import_jsx_runtime14.jsx)(CardCaptionContext.Provider, {
        value: t,
        children: e
      })
    }, n) : (0, import_jsx_runtime14.jsxs)("div", {
      style: {
        marginTop: y[n]
      },
      children: [e, (0, import_jsx_runtime14.jsx)("p", {
        "data-section-caption": !0,
        style: {
          ...captionStyle(o),
          marginTop: d ? CARD_CAPTION_GAP_PX : RHYTHM.caption
        },
        children: t
      })]
    }, n));
  return (0, import_jsx_runtime14.jsxs)("section", {
    id: c,
    ref: u,
    style: w ? CELL_SECTION : void 0,
    children: [void 0 === f ? A : (0, import_jsx_runtime14.jsxs)("div", {
      style: {
        display: "flex",
        flexWrap: "wrap",
        alignItems: "baseline",
        justifyContent: "space-between",
        columnGap: 16,
        rowGap: 6
      },
      children: [A ?? (0, import_jsx_runtime14.jsx)("span", {}), (0, import_jsx_runtime14.jsx)("div", {
        "data-section-actions": !0,
        style: {
          display: "flex",
          alignItems: "center",
          minWidth: 0,
          maxWidth: "100%"
        },
        children: (0, import_jsx_runtime14.jsx)(HeadingLineContext.Provider, {
          value: !0,
          children: f
        })
      })]
    }), S, h && !b ? null : (0, import_jsx_runtime14.jsx)(SectionDepthContext.Provider, {
      value: m + 1,
      children: w || h ? (0, import_jsx_runtime14.jsx)("div", {
        "data-fold-body": !!h || void 0,
        style: {
          ...(w ? CELL_SECTION_BODY : void 0),
          ...(h ? {
            paddingLeft: FOLD_BODY_INSET_PX
          } : void 0)
        },
        children: N
      }) : N
    })]
  });
}
markBlockKind(Section, "section");
var NO_HIDDEN_HEADINGS = [];
function hiddenHeadingSources(e) {
  const n = [];
  for (const t of e) if ((0, import_react17.isValidElement)(t)) {
    if (t.type === Section) {
      const {
          id: e,
          heading: a
        } = t.props,
        r = headingIdSource({
          id: e,
          heading: a
        });
      void 0 !== r && n.push(r);
    }
    n.push(...hiddenHeadingSources(import_react17.Children.toArray(t.props.children)));
  }
  return n;
}
function captionedBlock(e) {
  return e.findIndex(isFigure);
}
var SUBTITLE_GAP_PX = 2,
  CELL_SECTION = {
    display: "flex",
    flexDirection: "column",
    flex: "1 1 auto",
    minWidth: 0
  },
  CELL_SECTION_BODY = {
    display: "flex",
    flexDirection: "column",
    flex: "1 1 auto",
    minWidth: 0
  };
function Text({
  children: e
}) {
  const n = useGrokTheme();
  return (0, import_jsx_runtime14.jsx)("p", {
    style: typeStyle(n, "body1", "regular", n.text.primary),
    children: keepFiguresWholeIn(e)
  });
}
markBlockKind(Text, "text");
var CALLOUT_TONE_HUE = {
    info: "accent",
    success: "success",
    warning: "warning",
    danger: "danger"
  },
  CALLOUT_ICON_PX = 20,
  CALLOUT_ICON_SLOT_PX = 24,
  CALLOUT_ICON_STROKE = 1.75,
  CALLOUT_ICON_GAP_PX = 8;
function CalloutIcon({
  tone: e,
  color: n
}) {
  const t = {
      stroke: n,
      strokeWidth: CALLOUT_ICON_STROKE,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      fill: "none"
    },
    a = (0, import_jsx_runtime14.jsx)("circle", {
      cx: "10",
      cy: "10",
      r: "6.75",
      ...t
    }),
    r = {
      info: (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, {
        children: [a, (0, import_jsx_runtime14.jsx)("path", {
          d: "M10 9.4V13.4",
          ...t
        }), (0, import_jsx_runtime14.jsx)("circle", {
          cx: "10",
          cy: "6.75",
          r: "1",
          fill: n
        })]
      }),
      success: (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, {
        children: [a, (0, import_jsx_runtime14.jsx)("path", {
          d: "M6.9 10.2L9.1 12.3L13.2 7.9",
          ...t
        })]
      }),
      warning: (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, {
        children: [(0, import_jsx_runtime14.jsx)("path", {
          d: "M8.91807 3.93978C9.39947 3.10784 10.6005 3.10784 11.0819 3.93978L16.8244 13.864C17.3066 14.6973 16.7053 15.74 15.7425 15.74H4.25748C3.29469 15.74 2.69335 14.6973 3.17555 13.864L8.91807 3.93978Z",
          ...t
        }), (0, import_jsx_runtime14.jsx)("path", {
          d: "M10 7.2V10.3",
          ...t
        }), (0, import_jsx_runtime14.jsx)("circle", {
          cx: "10",
          cy: "12.9",
          r: "1",
          fill: n
        })]
      }),
      danger: (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, {
        children: [a, (0, import_jsx_runtime14.jsx)("path", {
          d: "M7.6 7.6L12.4 12.4",
          ...t
        }), (0, import_jsx_runtime14.jsx)("path", {
          d: "M12.4 7.6L7.6 12.4",
          ...t
        })]
      })
    };
  return (0, import_jsx_runtime14.jsx)("svg", {
    width: CALLOUT_ICON_PX,
    height: CALLOUT_ICON_PX,
    viewBox: `0 0 ${CALLOUT_ICON_PX} ${CALLOUT_ICON_PX}`,
    fill: "none",
    "aria-hidden": "true",
    focusable: "false",
    style: {
      display: "block",
      flexShrink: 0
    },
    children: r[e]
  });
}
function Callout({
  lead: e,
  tone: n,
  children: t
}) {
  const a = useGrokTheme(),
    r = import_react17.Children.toArray(keepFiguresWholeIn(t));
  if (void 0 === e && 0 === r.length) return null;
  const i = void 0 === n ? void 0 : CALLOUT_TONE_HUE[n],
    s = void 0 !== n && void 0 !== i,
    o = s ? a.text[i] : a.text.primary,
    l = s ? a.text[`${i}Deep`] : a.text.primary;
  return (0, import_jsx_runtime14.jsxs)("div", {
    style: {
      display: "flex",
      alignItems: "flex-start",
      gap: CALLOUT_ICON_GAP_PX,
      borderRadius: a.radius.lg,
      background: s ? a.fill[`${i}Subtle`] : a.fill.secondary,
      padding: "12px 16px"
    },
    children: [s ? (0, import_jsx_runtime14.jsx)("span", {
      style: {
        display: "flex",
        alignItems: "center",
        flexShrink: 0,
        width: CALLOUT_ICON_PX,
        height: CALLOUT_ICON_SLOT_PX
      },
      children: (0, import_jsx_runtime14.jsx)(CalloutIcon, {
        tone: n,
        color: o
      })
    }) : null, (0, import_jsx_runtime14.jsxs)("div", {
      style: {
        flex: "1 1 0",
        minWidth: 0
      },
      children: [void 0 === e ? null : (0, import_jsx_runtime14.jsx)("p", {
        style: typeStyle(a, "body1", "semibold", o),
        children: e
      }), 0 === r.length ? null : (0, import_jsx_runtime14.jsx)("p", {
        style: {
          ...typeStyle(a, "body1", "regular", l),
          marginTop: void 0 === e ? 0 : 2
        },
        children: r
      })]
    })]
  });
}
function figureColumn(e, n) {
  return `${e + n}ch`;
}
function CheckMark({
  size: e = 10
}) {
  return (0, import_jsx_runtime14.jsx)("svg", {
    width: e,
    height: e,
    viewBox: "0 0 12 12",
    "aria-hidden": !0,
    children: (0, import_jsx_runtime14.jsx)("path", {
      d: "M2.5 6.5 5 9l4.5-6",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round"
    })
  });
}
markBlockKind(Callout, "callout");
var CHECKBOX_CELL_PX = 20,
  CHECKBOX_LINE_OFFSET_PX = (24 - CHECKBOX_CELL_PX) / 2,
  CHECKLIST_ROW_PADDING_PX = 6,
  CHECKLIST_ROW_GAP_PX = 10,
  CHECKLIST_TITLE_INSET_PX = CHECKBOX_CELL_PX + CHECKLIST_ROW_GAP_PX,
  ROW_META_MAX_WIDTH = "45%",
  ROW_LEAD_MAX_WIDTH = "33%",
  ROW_TITLE_MIN_WIDTH = "33%",
  ROW_META_MIN_WIDTH = "20%",
  ROW_COLUMN_GAP_PX = 12;
function Checklist({
  items: e
}) {
  const n = useGrokTheme(),
    {
      ref: t,
      narrow: a
    } = useNarrowBlock();
  return (0, import_jsx_runtime14.jsx)("div", {
    ref: t,
    style: {
      display: "flex",
      flexDirection: "column"
    },
    children: e.map((e, t) => {
      const r = !0 === e.done;
      return (0, import_jsx_runtime14.jsxs)("div", {
        style: {
          display: "flex",
          flexWrap: a ? "wrap" : void 0,
          alignItems: "flex-start",
          gap: a ? `0 ${CHECKLIST_ROW_GAP_PX}px` : CHECKLIST_ROW_GAP_PX,
          padding: `${CHECKLIST_ROW_PADDING_PX}px 0`
        },
        children: [(0, import_jsx_runtime14.jsx)("span", {
          role: "checkbox",
          "aria-checked": r,
          "aria-readonly": !0,
          style: {
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: CHECKBOX_CELL_PX,
            height: CHECKBOX_CELL_PX,
            margin: `${CHECKBOX_LINE_OFFSET_PX}px 0 ${-CHECKBOX_LINE_OFFSET_PX}px`,
            flexShrink: 0,
            cursor: "default"
          },
          children: (0, import_jsx_runtime14.jsx)("span", {
            "aria-hidden": !0,
            style: {
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 16,
              height: 16,
              boxSizing: "border-box",
              borderRadius: n.radius.sm,
              border: r ? `0.5px solid ${n.border.subtle}` : `1px solid ${n.border.strong}`,
              background: r ? n.fill.controlChecked : n.bg.base,
              color: n.text.onColor
            },
            children: r ? (0, import_jsx_runtime14.jsx)(CheckMark, {}) : null
          })
        }), (0, import_jsx_runtime14.jsx)("p", {
          style: {
            ...typeStyle(n, "body1", "regular", r ? n.text.secondary : n.text.primary),
            flex: 1,
            minWidth: 0,
            textDecoration: r ? "line-through" : void 0
          },
          children: e.text
        }), void 0 === e.meta ? null : (0, import_jsx_runtime14.jsx)("span", {
          style: {
            ...typeStyle(n, "subtext", "regular", n.text.tertiary),
            flexShrink: 0,
            paddingTop: 2,
            flexBasis: a ? "100%" : void 0,
            boxSizing: a ? "border-box" : void 0,
            paddingLeft: a ? CHECKLIST_TITLE_INSET_PX : void 0,
            maxWidth: a ? void 0 : ROW_META_MAX_WIDTH,
            textAlign: a ? "left" : "right"
          },
          children: e.meta
        })]
      }, t);
    })
  });
}
function Rows({
  rows: e
}) {
  const n = useGrokTheme(),
    t = e.some(e => void 0 !== e.lead),
    a = `min(${figureColumn(Math.max(...e.map(e => e.lead?.length ?? 0)), 1)},${ROW_LEAD_MAX_WIDTH})`,
    r = `fit-content(${t ? `max(${ROW_META_MIN_WIDTH},min(${ROW_META_MAX_WIDTH},calc(100% - ${ROW_TITLE_MIN_WIDTH} - ${a} - ${2 * ROW_COLUMN_GAP_PX}px)))` : ROW_META_MAX_WIDTH})`;
  return (0, import_jsx_runtime14.jsx)("div", {
    style: {
      display: "flex",
      flexDirection: "column"
    },
    children: e.map((e, i) => (0, import_jsx_runtime14.jsxs)("div", {
      style: {
        display: "grid",
        columnGap: ROW_COLUMN_GAP_PX,
        gridTemplateColumns: t ? `${a} minmax(0,1fr) ${r}` : `minmax(0,1fr) ${r}`,
        borderTop: hairline(n),
        padding: "10px 0"
      },
      children: [t ? (0, import_jsx_runtime14.jsx)("span", {
        title: e.lead,
        style: {
          ...typeStyle(n, "body1", "regular", n.text.tertiary),
          ...tabularNums,
          ...truncate
        },
        children: e.lead
      }) : null, (0, import_jsx_runtime14.jsxs)("div", {
        style: {
          minWidth: 0
        },
        children: [(0, import_jsx_runtime14.jsxs)("p", {
          style: typeStyle(n, "body1", "regular", n.text.primary),
          children: [keepFiguresWhole(e.title), void 0 === e.status ? null : (0, import_jsx_runtime14.jsxs)("span", {
            style: {
              fontWeight: n.weight.medium,
              color: void 0 === e.status.tone ? n.text.tertiary : n.text[e.status.tone]
            },
            children: [" ", "· ", e.status.label]
          })]
        }), void 0 === e.detail ? null : (0, import_jsx_runtime14.jsx)("p", {
          style: {
            ...typeStyle(n, "subtext", "regular", n.text.secondary),
            marginTop: 2
          },
          children: e.detail
        })]
      }), (0, import_jsx_runtime14.jsx)("span", {
        style: {
          ...typeStyle(n, "subtext", "regular", n.text.tertiary),
          paddingTop: 2,
          textAlign: "right"
        },
        children: e.meta
      })]
    }, i))
  });
}
function isTonedWord(e) {
  return "object" == typeof e && null !== e && !(0, import_react17.isValidElement)(e) && "string" == typeof e.text;
}
markBlockKind(Checklist, "list"), markBlockKind(Rows, "embed");
var TABLE_SCROLLS_FROM_COLUMNS = 5,
  TABLE_SCROLLING_PROSE_MIN_PX = 160,
  TABLE_PROSE_MIN_VAR = "--grok-table-prose-min",
  FIGURE = /^[+\-–−~≈<>≤≥]?\s*[$€£¥]?\s*\d[\d,.]*\s*(?:%|[A-Za-z°]{1,4}\.?)?$/,
  TOKEN = /^\S{1,20}$/,
  BLANK = /^(?:|[-–—]|n\/?a)$/i,
  HYPHENATED_FIGURE = /\d[\d-]*-\d[\d-]*/g;
function keepFiguresWhole(e) {
  if (!/\d-\d/.test(e)) return e;
  const n = [];
  let t = 0;
  for (const a of e.matchAll(HYPHENATED_FIGURE)) {
    const r = a.index ?? 0;
    r > t && n.push(e.slice(t, r)), n.push((0, import_jsx_runtime14.jsx)("span", {
      style: {
        whiteSpace: "nowrap"
      },
      children: a[0]
    }, r)), t = r + a[0].length;
  }
  return t < e.length && n.push(e.slice(t)), n;
}
function keepFiguresWholeIn(e) {
  return "string" == typeof e ? keepFiguresWhole(e) : import_react17.Children.map(e, e => "string" == typeof e ? keepFiguresWhole(e) : e);
}
function cellText(e) {
  return "string" == typeof e ? e : "number" == typeof e ? String(e) : isTonedWord(e) ? e.text : "";
}
function isFigure2(e) {
  const n = cellText(e).trim();
  return BLANK.test(n) || FIGURE.test(n) || TOKEN.test(n);
}
function figureColumns(e, n) {
  return Array.from({
    length: e
  }, (e, t) => t > 0 && n.every(e => isFigure2(e[t])));
}
function tableTemplate(e, n) {
  const t = e.some((e, n) => n > 0 && !e);
  return e.map((e, a) => 0 === a ? n ? "minmax(max-content,1.5fr)" : "minmax(min-content,1.5fr)" : e ? t ? "max-content" : "minmax(min-content,1fr)" : "minmax(min-content,2fr)").join(" ");
}
var TABLE_CELL_PADDING_X_PX = 10,
  TABLE_CELL_PADDING_Y_PX = 8,
  TABLE_RADIUS_PX = 10;
function tableRule(e) {
  return `0.5px solid ${e.border.default}`;
}
function Table({
  columns: e,
  rows: n,
  emphasis: t,
  align: a
}) {
  const r = useGrokTheme(),
    i = Math.max(e.length, ...n.map(e => e.length)),
    s = i >= TABLE_SCROLLS_FROM_COLUMNS,
    o = figureColumns(i, n),
    l = o.some((e, n) => n > 0 && !e),
    c = (0, import_react17.useRef)(null),
    {
      ref: u,
      edges: m
    } = useScrollEdges(),
    d = scrollFadeMask(m),
    p = (0, import_react17.useCallback)(e => {
      c.current = e, u(e);
    }, [u]),
    b = useFontLoads();
  (0, import_react17.useLayoutEffect)(() => {
    const e = c.current,
      n = e?.firstElementChild;
    if (s || !l || null === e || !(n instanceof HTMLElement)) return;
    const t = () => {
      n.style.setProperty(TABLE_PROSE_MIN_VAR, "0px");
      const t = e.scrollWidth > e.clientWidth;
      n.style.setProperty(TABLE_PROSE_MIN_VAR, t ? `${TABLE_SCROLLING_PROSE_MIN_PX}px` : "0px");
    };
    if (t(), "undefined" == typeof ResizeObserver) return;
    const a = new ResizeObserver(t);
    return a.observe(e), () => a.disconnect();
  }, [s, l, e, n, b]);
  const g = e => {
      const n = a?.[e] ?? "auto";
      return "auto" === n ? !0 === o[e] ? "right" : "left" : "end" === n ? "right" : "left";
    },
    h = e => ({
      borderLeft: tableRule(r),
      textAlign: g(e),
      ...(!0 === o[e] ? {} : {
        minWidth: `var(${TABLE_PROSE_MIN_VAR})`
      })
    }),
    f = "end" === a?.[0] ? {
      textAlign: "right"
    } : {},
    _ = e => ({
      padding: `${TABLE_CELL_PADDING_Y_PX}px ${TABLE_CELL_PADDING_X_PX}px`,
      ...(e > 0 ? h(e) : f)
    }),
    y = Array.from({
      length: i
    }, (n, t) => e[t] ?? ""),
    x = {
      display: "grid",
      gridTemplateColumns: tableTemplate(o, s),
      overflowWrap: "normal",
      [TABLE_PROSE_MIN_VAR]: s ? `${TABLE_SCROLLING_PROSE_MIN_PX}px` : "0px",
      border: tableRule(r),
      borderRadius: TABLE_RADIUS_PX,
      overflow: "clip",
      boxSizing: "border-box",
      width: "fit-content",
      minWidth: "100%"
    };
  return (0, import_jsx_runtime14.jsx)("div", {
    ref: p,
    style: {
      overflowX: "auto",
      minWidth: 0,
      maskImage: d,
      WebkitMaskImage: d
    },
    children: (0, import_jsx_runtime14.jsxs)("div", {
      style: x,
      children: [y.map((e, n) => (0, import_jsx_runtime14.jsx)("span", {
        "data-table-header": !0,
        style: {
          ...typeStyle(r, "subtext", "medium", r.text.primary),
          ..._(n),
          ...(s ? {
            whiteSpace: "nowrap"
          } : {})
        },
        children: keepFiguresWhole(e)
      }, `h${n}`)), n.map((e, n) => y.map((a, i) => {
        return (0, import_jsx_runtime14.jsx)("span", {
          style: {
            ...typeStyle(r, "table", i > 0 && i === t ? "medium" : "regular", r.text.primary),
            ..._(i),
            ...(!0 === o[i] ? {
              ...tabularNums,
              whiteSpace: "nowrap"
            } : {}),
            borderTop: tableRule(r)
          },
          children: (s = e[i], l = !0 !== o[i], "string" == typeof s ? l ? keepFiguresWhole(s) : s : isTonedWord(s) ? void 0 === s.tone ? s.text : (0, import_jsx_runtime14.jsx)("span", {
            style: {
              fontWeight: r.weight.medium,
              color: r.text[s.tone]
            },
            children: s.text
          }) : s ?? "")
        }, `${n}-${i}`);
        var s, l;
      }))]
    })
  });
}
markFigure(Table);
var import_jsx_runtime15 = __toESM(require_jsx_runtime(), 1),
  LIST_MARKER_PX = 16,
  LIST_MARKER_GAP_PX = 8,
  TONE_MARK_TILE_PX = 18,
  TONE_MARK_GLYPH_PX = 12;
function ToneMark({
  marker: e,
  theme: n
}) {
  const t = "pro" === e;
  return (0, import_jsx_runtime15.jsx)("span", {
    "aria-hidden": !0,
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: TONE_MARK_TILE_PX,
      height: TONE_MARK_TILE_PX,
      borderRadius: n.radius.sm,
      background: t ? n.fill.successSubtle : n.fill.dangerSubtle,
      color: t ? n.text.success : n.text.danger
    },
    children: (0, import_jsx_runtime15.jsx)("svg", {
      width: TONE_MARK_GLYPH_PX,
      height: TONE_MARK_GLYPH_PX,
      viewBox: "0 0 12 12",
      style: {
        display: "block"
      },
      children: (0, import_jsx_runtime15.jsx)("path", {
        d: t ? "M6 2.75V9.25M2.75 6H9.25" : "M2.75 6H9.25",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.5,
        strokeLinecap: "round",
        strokeLinejoin: "round"
      })
    })
  });
}
function Bullet({
  depth: e,
  color: n,
  line: t = 24
}) {
  const a = t / 2;
  return (0, import_jsx_runtime15.jsx)("svg", {
    width: LIST_MARKER_PX,
    height: t,
    viewBox: `0 0 16 ${t}`,
    "aria-hidden": !0,
    style: {
      display: "block",
      color: n
    },
    children: 0 === e ? (0, import_jsx_runtime15.jsx)("circle", {
      cx: 12,
      cy: a,
      r: 3,
      fill: "currentColor"
    }) : (0, import_jsx_runtime15.jsx)("circle", {
      cx: 12.5,
      cy: a,
      r: 2,
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1
    })
  });
}
function letterIndex(e) {
  let n = e + 1,
    t = "";
  for (; n > 0;) n -= 1, t = String.fromCharCode(97 + n % 26) + t, n = Math.floor(n / 26);
  return t;
}
function numberedMarker(e, n) {
  return `${0 === n ? String(e + 1) : letterIndex(e)}.`;
}
function numberedMarkerColumn(e, n) {
  const t = 0 === n ? String(e).length : letterIndex(e - 1).length;
  return `max(${LIST_MARKER_PX}px,${t + .6}ch)`;
}
function listItemParts(e) {
  return "object" != typeof e || null === e ? {
    text: e ?? "",
    items: void 0,
    bullets: !1
  } : {
    text: e.text,
    items: e.items,
    bullets: !0 === e.bullets
  };
}
function ListItems({
  items: e,
  depth: n,
  numbered: t,
  toneMarker: a
}) {
  const r = useGrokTheme(),
    i = t ? "ol" : "ul",
    s = void 0 !== a,
    o = t ? numberedMarkerColumn(e.length, n) : `${s && 0 === n ? TONE_MARK_TILE_PX : LIST_MARKER_PX}px`,
    l = s ? "subtext" : "body1";
  return (0, import_jsx_runtime15.jsx)(i, {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: RHYTHM.listItem,
      margin: 0,
      padding: 0,
      listStyle: "none",
      ...(n > 0 ? {
        gridColumn: 2,
        marginTop: RHYTHM.listItem
      } : {})
    },
    children: e.map((e, i) => {
      const {
        text: s,
        items: c,
        bullets: u
      } = listItemParts(e);
      return (0, import_jsx_runtime15.jsxs)("li", {
        style: {
          display: "grid",
          gridTemplateColumns: `${o} minmax(0,1fr)`,
          columnGap: LIST_MARKER_GAP_PX
        },
        children: [t ? (0, import_jsx_runtime15.jsx)("span", {
          style: {
            ...typeStyle(r, "body1", "regular", r.text.secondary),
            ...tabularNums,
            textAlign: "right"
          },
          children: numberedMarker(i, n)
        }) : void 0 !== a && 0 === n ? (0, import_jsx_runtime15.jsx)(ToneMark, {
          marker: a,
          theme: r
        }) : (0, import_jsx_runtime15.jsx)(Bullet, {
          depth: n,
          color: r.text.primary,
          line: px(r.font[l].lineHeight)
        }), (0, import_jsx_runtime15.jsx)("span", {
          style: typeStyle(r, l, "regular", r.text.primary),
          children: s
        }), void 0 === c || 0 === c.length ? null : (0, import_jsx_runtime15.jsx)(ListItems, {
          items: c,
          depth: n + 1,
          numbered: t && !u,
          toneMarker: a
        })]
      }, i);
    })
  });
}
function BulletList({
  items: e,
  marker: n
}) {
  return (0, import_jsx_runtime15.jsx)(ListItems, {
    items: e,
    depth: 0,
    numbered: !1,
    toneMarker: n
  });
}
function NumberedList({
  items: e
}) {
  return (0, import_jsx_runtime15.jsx)(ListItems, {
    items: e,
    depth: 0,
    numbered: !0
  });
}
markBlockKind(BulletList, "list"), markBlockKind(NumberedList, "list");
var STEP_MARKER_PX = 24,
  STEP_TEXT_GAP_PX = 12,
  STEP_TOP_PX = 2,
  STEP_LINE_GAP_PX = 4,
  STEP_BOTTOM_PX = 16;
function Steps({
  steps: e
}) {
  const n = useGrokTheme();
  return 0 === e.length ? null : (0, import_jsx_runtime15.jsx)("ol", {
    style: {
      display: "flex",
      flexDirection: "column",
      margin: 0,
      padding: 0,
      listStyle: "none"
    },
    children: e.map((t, a) => {
      const r = a === e.length - 1;
      return (0, import_jsx_runtime15.jsxs)("li", {
        style: {
          display: "flex",
          alignItems: "stretch",
          gap: STEP_TEXT_GAP_PX
        },
        children: [(0, import_jsx_runtime15.jsxs)("div", {
          style: {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: STEP_MARKER_PX,
            flexShrink: 0,
            paddingTop: STEP_TOP_PX
          },
          children: [(0, import_jsx_runtime15.jsx)("span", {
            style: {
              ...typeStyle(n, "label", "semibold", n.text.primary),
              ...tabularNums,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: STEP_MARKER_PX,
              height: STEP_MARKER_PX,
              boxSizing: "border-box",
              borderRadius: 9999,
              border: `1px solid ${n.border.default}`,
              flexShrink: 0
            },
            children: a + 1
          }), r ? null : (0, import_jsx_runtime15.jsx)("span", {
            "aria-hidden": !0,
            style: {
              width: 1,
              flex: "1 1 auto",
              background: n.border.default,
              marginTop: STEP_LINE_GAP_PX,
              marginBottom: STEP_LINE_GAP_PX - STEP_TOP_PX
            }
          })]
        }), (0, import_jsx_runtime15.jsxs)("div", {
          style: {
            flex: "1 1 auto",
            minWidth: 0,
            paddingTop: STEP_TOP_PX,
            paddingBottom: r ? 0 : STEP_BOTTOM_PX
          },
          children: [(0, import_jsx_runtime15.jsx)("p", {
            style: typeStyle(n, "body1", "semibold", n.text.primary),
            children: "string" == typeof t.title ? keepFiguresWhole(t.title) : t.title
          }), void 0 === t.detail ? null : (0, import_jsx_runtime15.jsx)("p", {
            style: {
              ...typeStyle(n, "subtext", "regular", n.text.secondary),
              marginTop: 2
            },
            children: "string" == typeof t.detail ? keepFiguresWhole(t.detail) : t.detail
          })]
        })]
      }, a);
    })
  });
}
markBlockKind(Steps, "list");
var import_jsx_runtime16 = __toESM(require_jsx_runtime(), 1),
  import_react18 = __toESM(require_react(), 1),
  LINK_TILE_PX = 28,
  LINK_TILE_RADIUS_PX = 6,
  LINK_ROW_INSET_PX = 16,
  LINK_ROW_PADDING_Y_PX = 12,
  LINK_ROW_GAP_PX = 10,
  LINK_TEXT_HEIGHT_PX = 36,
  LINK_CARD_RADIUS_PX = LINK_TILE_RADIUS_PX + LINK_ROW_INSET_PX,
  LINK_DIVIDER_INSET_PX = LINK_ROW_INSET_PX + LINK_TILE_PX + LINK_ROW_GAP_PX,
  LINK_ICON_PX = 16,
  LINK_GLYPH_VIEWBOX = 300,
  LINK_GLYPH_TRANSFORM = `matrix(1 0 0 -1 0 ${LINK_GLYPH_VIEWBOX})`,
  LINK_GLYPH_PATHS = {
    arrowUpRight: "M226 111Q226 106 222.5 102.5Q219 99 214.5 99.0Q210 99 207.0 102.5Q204 106 204 110V148L206 189L189 171L93 75Q90 72 86.0 72.0Q82 72 79.5 73.5Q77 75 75.5 77.5Q74 80 74.0 83.5Q74 87 78 91L173 187L192 203L148 202H113Q108 202 104.5 205.0Q101 208 101.0 212.5Q101 217 104.5 220.0Q108 223 113 223H214Q219 223 222.5 220.0Q226 217 226 212Z",
    link: "M67 177Q70 180 75.0 180.0Q80 180 83.5 177.0Q87 174 87.0 169.0Q87 164 83 160L55 132Q39 116 39.0 93.5Q39 71 55.0 55.0Q71 39 93.5 39.0Q116 39 132 55L160 83Q164 87 169.0 87.0Q174 87 177.0 83.5Q180 80 180.0 75.0Q180 70 177 67L149 39Q134 24 114.0 18.5Q94 13 74.0 18.5Q54 24 39.0 39.0Q24 54 18.5 74.0Q13 94 18.5 114.0Q24 134 39 149ZM179 196Q183 199 187.5 199.0Q192 199 195.5 195.5Q199 192 199.0 187.5Q199 183 196 179L121 104Q117 101 112.5 101.0Q108 101 104.5 104.5Q101 108 101.0 112.5Q101 117 104 121ZM151 261Q166 276 186.0 281.5Q206 287 226.0 281.5Q246 276 261.0 261.0Q276 246 281.5 226.0Q287 206 281.5 186.0Q276 166 261 151L233 123Q230 120 225.0 120.0Q220 120 216.5 123.0Q213 126 213.0 131.0Q213 136 217 140L245 168Q261 184 261.0 206.5Q261 229 245.0 245.0Q229 261 206.5 261.0Q184 261 168 245L140 217Q136 213 131.0 213.0Q126 213 123.0 216.5Q120 220 120.0 225.0Q120 230 123 233Z"
  };