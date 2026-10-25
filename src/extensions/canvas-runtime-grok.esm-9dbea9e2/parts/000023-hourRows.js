function hourRows(e) {
  const n = dayHourBounds(e);
  if (void 0 === n) return [];
  const {
      start: t,
      end: a
    } = n,
    r = [{
      hour: t,
      labelled: !0
    }];
  for (let e = Math.floor(t) + 1; e < a; e += 1) r.push({
    hour: e,
    labelled: (e - t) * HOUR_PX >= LABEL_GAP_PX2 && (a - e) * HOUR_PX >= LABEL_GAP_PX2
  });
  return r.push({
    hour: a,
    labelled: !0
  }), r;
}
function hourColumnPx(e) {
  return e.some(e => e.labelled && !Number.isInteger(e.hour)) ? HOUR_COL_MINUTES : HOUR_COL;
}
function hourTop(e) {
  return n => LABEL_PAD + (n - e) * HOUR_PX;
}
function dayHeightPx({
  start: e,
  end: n
}) {
  return (n - e) * HOUR_PX + 2 * LABEL_PAD;
}
function planColumn(e, {
  start: n,
  end: t
}, a) {
  const r = hourTop(n),
    i = e.flatMap(e => {
      if (Number.isNaN(e.start) || Number.isNaN(e.end)) return [];
      const a = Math.max(e.start, e.end);
      if (!(e.start < t && (e.start >= n || a > n))) return [];
      const i = Math.max(n, e.start),
        s = Math.min(t, a);
      return [{
        event: e,
        block: {
          top: r(i) + 2,
          height: Math.max(0, (s - i) * HOUR_PX - 3),
          free: !0 === e.free
        }
      }];
    }),
    s = i.map(({
      block: e
    }) => ({
      top: e.top,
      height: Math.max(MIN_EVENT_PX, e.height)
    })),
    o = a ? stackBlocks(i.map(e => e.block), e => Math.min(r(Math.ceil(n + (e - LABEL_PAD) / HOUR_PX)), r(t)) - 1, r(t) - 1) : void 0,
    l = a ? {
      lane: i.map(() => 0),
      lanes: i.map(() => 1)
    } : layoutLanes(s),
    c = o?.placed ?? s,
    u = o?.more ?? [];
  return {
    shown: i,
    blocks: c,
    more: u,
    lanes: l,
    bottom: Math.max(0, ...[...c, ...u].map(e => void 0 === e ? 0 : e.top + e.height + LABEL_PAD))
  };
}
function titleRowsPx(e) {
  return TITLE_ROW_PX + (e - 1) * (TITLE_LINE_PX - 1);
}
function struckTitleRows(e, n, t = () => 1) {
  const a = [];
  e.blocks.forEach((r, i) => {
    const s = t(i);
    if (void 0 !== r && s > 0 && n > r.top && n < r.top + titleRowsPx(s)) {
      const n = e.lanes.lane[i] ?? 0,
        t = e.lanes.lanes[i] ?? 1;
      a.push([n / t * 100, (n + 1) / t * 100]);
    }
  });
  for (const t of e.more) n > t.top && n < t.top + TITLE_ROW_PX && a.push([0, 100]);
  return a;
}
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1),
  import_react4 = __toESM(require_react(), 1),
  CARD_PADDING_PX = 20,
  CARD_CAPTION_GAP_PX = 16,
  InCardContext = (0, import_react4.createContext)(!1),
  CardCaptionContext = (0, import_react4.createContext)(void 0),
  cardBlocks = new WeakSet();
function markChartCard(e) {
  return cardBlocks.add(e), e;
}
function drawsChartCard(e) {
  return (0, import_react4.isValidElement)(e) && ("function" == typeof e.type || "object" == typeof e.type) && cardBlocks.has(e.type);
}
function EmptyChart() {
  const e = useGrokTheme(),
    n = (0, import_react4.useContext)(CardCaptionContext);
  return void 0 === n ? null : (0, import_jsx_runtime2.jsx)("p", {
    "data-section-caption": !0,
    style: captionStyle(e),
    children: n
  });
}
function cardChrome(e) {
  return {
    boxSizing: "border-box",
    minWidth: 0,
    background: e.bg.base,
    border: `1px solid ${e.border.default}`,
    borderRadius: e.radius.xl,
    padding: CARD_PADDING_PX
  };
}
function ChartCard({
  children: e
}) {
  const n = useGrokTheme(),
    t = (0, import_react4.useContext)(InCardContext),
    a = (0, import_react4.useContext)(CardCaptionContext);
  return t ? (0, import_jsx_runtime2.jsx)(import_jsx_runtime2.Fragment, {
    children: e
  }) : (0, import_jsx_runtime2.jsxs)("div", {
    "data-chart-card": !0,
    style: cardChrome(n),
    children: [(0, import_jsx_runtime2.jsx)(InCardContext.Provider, {
      value: !0,
      children: e
    }), void 0 === a ? null : (0, import_jsx_runtime2.jsx)("p", {
      "data-section-caption": !0,
      style: {
        ...captionStyle(n),
        marginTop: CARD_CAPTION_GAP_PX
      },
      children: a
    })]
  });
}
function calendarCard(e) {
  return {
    margin: "8px 0",
    ...cardChrome(e)
  };
}
function eventLook(e, n) {
  const t = seriesColor(e, 0);
  return !0 === n.free ? {
    style: {
      border: `${HOLD_BORDER_PX}px dashed ${e.border.default}`,
      background: e.bg.subtle,
      color: e.text.primary
    },
    accent: void 0
  } : !0 === n.selected ? {
    style: {
      background: t,
      color: e.text.onColor
    },
    accent: `color-mix(in srgb, ${e.text.onColor} 60%, transparent)`
  } : {
    style: {
      background: e.dataviz.blueTint,
      color: e.dataviz.blue5
    },
    accent: t
  };
}
function lineClamp(e) {
  return {
    minWidth: 0,
    display: "-webkit-box",
    WebkitBoxOrient: "vertical",
    WebkitLineClamp: e,
    overflow: "hidden"
  };
}
function titleLines(e) {
  return Math.max(1, Math.floor((e - EVENT_PAD - 2) / (TITLE_LINE_PX - 1)));
}
function EventBlock({
  event: e,
  block: n,
  lane: t,
  count: a,
  lines: r,
  bare: i = !1,
  tooltip: s = !1,
  right: o = 0,
  titleRef: l
}) {
  const c = useGrokTheme(),
    {
      style: u,
      accent: m
    } = eventLook(c, e);
  return (0, import_jsx_runtime3.jsxs)("div", {
    title: s || i ? e.title : void 0,
    style: {
      position: "absolute",
      display: "flex",
      gap: 8,
      overflow: "hidden",
      borderRadius: 6,
      padding: EVENT_PAD,
      boxSizing: "border-box",
      top: n.top,
      height: n.height,
      left: `calc(${t / a * 100}% + ${t ? 2 : 0}px)`,
      width: `calc(${100 / a}% - ${(a > 1 ? 2 : 0) + o}px)`,
      ...u
    },
    children: [void 0 === m ? null : (0, import_jsx_runtime3.jsx)("span", {
      "aria-hidden": !0,
      style: {
        width: EVENT_ACCENT_PX,
        flexShrink: 0,
        alignSelf: "stretch",
        borderRadius: EVENT_ACCENT_PX / 2,
        background: m
      }
    }), i ? null : (0, import_jsx_runtime3.jsx)("span", {
      ref: l,
      style: {
        ...typeStyle(c, "label", "medium", "inherit"),
        ...(void 0 === r ? truncate : lineClamp(r)),
        alignSelf: "flex-start",
        paddingTop: 1,
        paddingLeft: e.free ? 6 : 0
      },
      children: e.title
    })]
  });
}
function MoreRow({
  block: e,
  bare: n = !1,
  right: t = 0,
  titleRef: a
}) {
  const r = useGrokTheme();
  return (0, import_jsx_runtime3.jsx)("div", {
    ref: a,
    style: {
      ...typeStyle(r, "label", "medium", r.text.secondary),
      position: "absolute",
      left: 0,
      right: t,
      top: e.top,
      height: e.height,
      boxSizing: "border-box",
      overflow: "hidden",
      whiteSpace: "nowrap",
      borderRadius: 6,
      padding: n ? "4px 4px 2px" : "4px 7px 2px",
      border: `1px solid ${r.border.default}`
    },
    children: n ? `+${e.count}` : `+${e.count} more`
  });
}
function HourRows({
  rows: e,
  start: n,
  hourCol: t
}) {
  const a = useGrokTheme(),
    r = hourTop(n);
  return (0, import_jsx_runtime3.jsx)(import_jsx_runtime3.Fragment, {
    children: e.map(({
      hour: e,
      labelled: n
    }) => (0, import_jsx_runtime3.jsxs)("div", {
      style: {
        position: "absolute",
        left: 0,
        right: 0,
        display: "flex",
        alignItems: "center",
        top: r(e) - LABEL_PAD,
        height: 2 * LABEL_PAD
      },
      children: [(0, import_jsx_runtime3.jsx)("span", {
        style: {
          ...typeStyle(a, "body2", "regular", a.text.primary),
          ...tabularNums,
          flexShrink: 0,
          whiteSpace: "nowrap",
          textAlign: "right",
          width: t,
          marginRight: GUTTER_GAP
        },
        children: n ? clockLabel(e) : null
      }), (0, import_jsx_runtime3.jsx)("span", {
        style: {
          height: 1,
          flex: 1,
          background: a.border.weak
        }
      })]
    }, e))
  });
}
function MarkLine({
  y: e,
  stub: n,
  spans: t,
  right: a = 0
}) {
  const r = useGrokTheme();
  return (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, {
    children: [(0, import_jsx_runtime3.jsx)("span", {
      style: {
        position: "absolute",
        left: 0,
        top: e + MARK_LINE_PX / 2 - MARK_DOT_PX / 2,
        width: MARK_DOT_PX,
        height: MARK_DOT_PX,
        borderRadius: 9999,
        background: r.dataviz.negative
      }
    }), (0, import_jsx_runtime3.jsx)("span", {
      style: {
        position: "absolute",
        left: 0,
        width: n,
        top: e,
        height: MARK_LINE_PX,
        background: r.dataviz.negative
      }
    }), (0, import_jsx_runtime3.jsx)("span", {
      style: {
        position: "absolute",
        left: n,
        right: a,
        top: e,
        height: MARK_LINE_PX
      },
      children: t.map(([e, n]) => (0, import_jsx_runtime3.jsx)("span", {
        style: {
          position: "absolute",
          top: 0,
          height: MARK_LINE_PX,
          left: `${e}%`,
          width: n - e + "%",
          borderRadius: 100 === n ? `0 ${MARK_LINE_PX / 2}px ${MARK_LINE_PX / 2}px 0` : 0,
          background: r.dataviz.negative
        }
      }, e))
    })]
  });
}
var TODAY_CIRCLE_PX = 22;
function DayNumber({
  day: e,
  today: n,
  style: t
}) {
  const a = useGrokTheme();
  return n ? (0, import_jsx_runtime3.jsx)("span", {
    style: {
      ...typeStyle(a, "label", "medium", a.bg.base),
      ...tabularNums,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      width: TODAY_CIRCLE_PX,
      height: TODAY_CIRCLE_PX,
      borderRadius: 9999,
      background: a.dataviz.negative,
      ...t
    },
    children: e
  }) : (0, import_jsx_runtime3.jsx)("span", {
    style: {
      ...typeStyle(a, "label", "regular", a.text.primary),
      ...tabularNums,
      flexShrink: 0,
      ...t
    },
    children: e
  });
}
var import_react5 = __toESM(require_react(), 1),
  GROK_NARROW_BLOCK_PX = 400;
function useBlockWidth() {
  const [e, n] = (0, import_react5.useState)(void 0),
    t = (0, import_react5.useRef)(void 0);
  return {
    ref: (0, import_react5.useCallback)(e => {
      if (t.current?.disconnect(), t.current = void 0, null === e || "undefined" == typeof ResizeObserver) return;
      const a = () => {
        n(e.getBoundingClientRect().width);
      };
      a();
      const r = new ResizeObserver(a);
      r.observe(e), t.current = r;
    }, []),
    width: e
  };
}
function useNarrowBlock() {
  const [e, n] = (0, import_react5.useState)(!1),
    t = (0, import_react5.useRef)(void 0);
  return {
    ref: (0, import_react5.useCallback)(e => {
      if (t.current?.disconnect(), t.current = void 0, null === e || "undefined" == typeof ResizeObserver) return;
      const a = () => {
        n(e.getBoundingClientRect().width < GROK_NARROW_BLOCK_PX);
      };
      a();
      const r = new ResizeObserver(a);
      r.observe(e), t.current = r;
    }, []),
    narrow: e
  };
}
var COARSE_POINTER_QUERY = "(pointer: coarse)";
function coarsePointerQuery() {
  if ("undefined" != typeof window && "function" == typeof window.matchMedia) return window.matchMedia(COARSE_POINTER_QUERY);
}
function subscribeToCoarsePointer(e) {
  const n = coarsePointerQuery();
  return n?.addEventListener("change", e), () => n?.removeEventListener("change", e);
}
function readCoarsePointer() {
  return coarsePointerQuery()?.matches ?? !1;
}
function readNoPointer() {
  return !1;
}
function useCoarsePointer() {
  return (0, import_react5.useSyncExternalStore)(subscribeToCoarsePointer, readCoarsePointer, readNoPointer);
}
var fontLoads = 0;
function subscribeToFontLoads(e) {
  const n = "undefined" == typeof document ? void 0 : document.fonts;
  if (void 0 === n) return () => {};
  let t = !0;
  const a = () => {
    t && (fontLoads += 1, e());
  };
  return n.addEventListener("loadingdone", a), "loaded" !== n.status && n.ready.then(a, () => {}), () => {
    t = !1, n.removeEventListener("loadingdone", a);
  };
}
function readFontLoads() {
  return fontLoads;
}
function readNoFontLoads() {
  return 0;
}
function useFontLoads() {
  return (0, import_react5.useSyncExternalStore)(subscribeToFontLoads, readFontLoads, readNoFontLoads);
}
function DayView({
  start: e,
  end: n,
  events: t,
  mark: a
}) {
  const r = useGrokTheme(),
    i = dayHourBounds({
      start: e,
      end: n
    }),
    s = i ?? {
      start: 0,
      end: 0
    },
    {
      start: o,
      end: l
    } = s,
    {
      ref: c,
      width: u
    } = useBlockWidth(),
    m = void 0 !== u && u < GROK_NARROW_BLOCK_PX,
    d = (0, import_react6.useRef)([]),
    p = (0, import_react6.useRef)(null),
    [b, g] = (0, import_react6.useState)([]),
    [h, f] = (0, import_react6.useState)(0);
  if (useFontLoads(), (0, import_react6.useLayoutEffect)(() => {
    const e = p.current,
      n = null === e ? 1 / 0 : e.getBoundingClientRect().left,
      t = d.current.map(e => null !== e && e.getBoundingClientRect().right > n + 1);
    g(e => e.length === t.length && e.every((e, n) => e === t[n]) ? e : t), f(null === e ? 0 : e.offsetWidth);
  }), void 0 === i) return null;
  const _ = hourTop(o),
    y = hourRows(s),
    x = hourColumnPx(y),
    k = x + GUTTER_GAP,
    $ = planColumn(t, s, m),
    {
      shown: w,
      blocks: v,
      more: j,
      lanes: C
    } = $,
    E = Math.max(dayHeightPx(s), $.bottom),
    S = void 0 !== a && a.at >= o && a.at <= l ? a : void 0,
    A = void 0 === S ? void 0 : _(S.at),
    N = void 0 === A ? [] : struckTitleRows($, A),
    T = [],
    P = [];
  void 0 !== A && (v.forEach((e, n) => {
    if (void 0 === e) return;
    const t = w[n]?.event;
    m && !0 === t?.selected && !0 !== t.free ? T.push([e.top, e.top + e.height]) : !0 === b[n] && (T.push([e.top + EVENT_PAD, e.top + EVENT_PAD + TITLE_LINE_PX]), P.push([e.top, e.top + e.height]));
  }), j.forEach((e, n) => {
    !0 === b[w.length + n] && T.push([e.top, e.top + e.height]);
  }));
  const L = uncoveredSpans(N),
    I = m || void 0 === S ? 0 : h,
    R = void 0 === A ? 0 : m ? placeMarkLabel({
      lineY: A,
      texts: T,
      fills: P,
      height: E
    }) : A + MARK_LINE_PX / 2 - MARK_LABEL_PX / 2,
    O = (e, n) => m && void 0 !== A && void 0 !== n && !0 !== b[e] && n.top < R + MARK_LABEL_PX && n.top + n.height > R ? h : 0;
  return (0, import_jsx_runtime4.jsx)("div", {
    ref: c,
    style: calendarCard(r),
    children: (0, import_jsx_runtime4.jsxs)("div", {
      role: "img",
      "aria-label": "Calendar",
      style: {
        position: "relative",
        height: E
      },
      children: [(0, import_jsx_runtime4.jsx)(HourRows, {
        rows: y,
        start: o,
        hourCol: x
      }), (0, import_jsx_runtime4.jsxs)("div", {
        style: {
          position: "absolute",
          top: 0,
          bottom: 0,
          left: k + EVENT_INSET,
          right: I
        },
        children: [w.map(({
          event: e
        }, n) => {
          const t = v[n];
          return void 0 === t ? null : (0, import_jsx_runtime4.jsx)(EventBlock, {
            event: e,
            block: t,
            lane: C.lane[n] ?? 0,
            count: C.lanes[n] ?? 1,
            right: O(n, t),
            titleRef: e => {
              d.current[n] = e;
            }
          }, n);
        }), j.map((e, n) => (0, import_jsx_runtime4.jsx)(MoreRow, {
          block: e,
          right: O(w.length + n, e),
          titleRef: e => {
            d.current[w.length + n] = e;
          }
        }, `more-${n}`))]
      }), void 0 !== S && void 0 !== A ? (0, import_jsx_runtime4.jsxs)("div", {
        style: {
          position: "absolute",
          right: 0,
          left: k - MARK_DOT_PX / 2,
          top: 0,
          height: E
        },
        children: [(0, import_jsx_runtime4.jsx)(MarkLine, {
          y: A,
          stub: EVENT_INSET + MARK_DOT_PX / 2,
          spans: L,
          right: I
        }), (0, import_jsx_runtime4.jsx)("span", {
          ref: p,
          style: {
            ...typeStyle(r, "label", "medium", r.text.danger),
            ...truncate,
            position: "absolute",
            right: 0,
            maxWidth: m ? "100%" : MARK_NOTE_MAX_WIDTH,
            boxSizing: "border-box",
            paddingLeft: m ? 14 : MARK_NOTE_GAP,
            top: R
          },
          children: S.label
        })]
      }) : null]
    })
  });
}
markFigure(DayView);
var import_jsx_runtime5 = __toESM(require_jsx_runtime(), 1),
  import_react7 = __toESM(require_react(), 1),
  DAY_MS = 864e5,
  WEEKDAY_NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
function parseIsoDate(e) {
  const n = /^(\d{4})-(\d{2})-(\d{2})$/u.exec(e);
  if (null === n) return;
  const t = Number(n[1]),
    a = Number(n[2]),
    r = Number(n[3]),
    i = new Date(Date.UTC(t, a - 1, r));
  return i.getUTCFullYear() === t && i.getUTCMonth() === a - 1 && i.getUTCDate() === r ? i : void 0;
}
function parseIsoMonth(e) {
  const n = /^(\d{4})-(\d{2})$/u.exec(e);
  if (null === n) return;
  const t = Number(n[1]),
    a = Number(n[2]);
  return a >= 1 && a <= 12 ? new Date(Date.UTC(t, a - 1, 1)) : void 0;
}
function isoDate(e) {
  return `${String(e.getUTCFullYear()).padStart(4, "0")}-${String(e.getUTCMonth() + 1).padStart(2, "0")}-${String(e.getUTCDate()).padStart(2, "0")}`;
}
function addDays(e, n) {
  return new Date(e.getTime() + n * DAY_MS);
}
function mondayIndex(e) {
  return (e.getUTCDay() + 6) % 7;
}
function weekdayName(e) {
  return WEEKDAY_NAMES[mondayIndex(e)] ?? "";
}
function daysInMonth(e) {
  return new Date(Date.UTC(e.getUTCFullYear(), e.getUTCMonth() + 1, 0)).getUTCDate();
}
var WEEK_DAYS = 7,
  WEEK_HEADER_PX = TODAY_CIRCLE_PX,
  WEEK_HEADER_RULE_Y = 24,
  WEEK_HOURS_TOP = 30,
  WEEK_HEADER_INSET = 6,
  WEEK_HEADER_GAP = 4,
  WEEK_RULE_TOP = 2,
  WEEK_EVENT_INSET = 3;
function WeekView({
  week: e,
  start: n,
  end: t,
  events: a,
  today: r,
  now: i
}) {
  const s = useGrokTheme(),
    o = dayHourBounds({
      start: n,
      end: t
    }),
    l = o ?? {
      start: 0,
      end: 0
    },
    {
      start: c,
      end: u
    } = l,
    {
      ref: m,
      width: d
    } = useBlockWidth(),
    p = void 0 !== d && d < GROK_NARROW_BLOCK_PX,
    b = (0, import_react7.useRef)([]),
    [g, h] = (0, import_react7.useState)([]);
  (0, import_react7.useLayoutEffect)(() => {
    const e = b.current.map(e => {
      const n = null === e ? 0 : e.getBoundingClientRect().height;
      return n > 0 ? Math.max(1, Math.round((n - 1) / (TITLE_LINE_PX - 1))) : void 0;
    });
    h(n => n.length === e.length && n.every((n, t) => n === e[t]) ? n : e);
  });
  const f = parseIsoDate(e);
  if (void 0 === o || void 0 === f) return null;
  const _ = hourTop(c),
    y = hourRows(l),
    x = hourColumnPx(y),
    k = x + GUTTER_GAP,
    $ = Array.from({
      length: WEEK_DAYS
    }, (e, n) => addDays(f, n)),
    w = $.map(e => {
      const n = isoDate(e);
      return planColumn(a.filter(e => e.date === n), l, !0);
    }),
    v = Math.max(dayHeightPx(l), ...w.map(e => e.bottom)),
    j = void 0 === r ? -1 : $.findIndex(e => isoDate(e) === r),
    C = void 0 !== i && j >= 0 && i >= c && i <= u ? _(i) : void 0;
  return (0, import_jsx_runtime5.jsx)("div", {
    ref: m,
    style: calendarCard(s),
    children: (0, import_jsx_runtime5.jsxs)("div", {
      role: "img",
      "aria-label": "Week",
      style: {
        position: "relative",
        height: WEEK_HOURS_TOP + v
      },
      children: [(0, import_jsx_runtime5.jsx)("div", {
        style: {
          position: "absolute",
          top: 0,
          left: k,
          right: 0,
          height: WEEK_HEADER_PX,
          display: "grid",
          gridTemplateColumns: `repeat(${WEEK_DAYS}, minmax(0, 1fr))`
        },
        children: $.map((e, n) => (0, import_jsx_runtime5.jsxs)("div", {
          style: {
            display: "flex",
            alignItems: "center",
            gap: WEEK_HEADER_GAP,
            paddingLeft: WEEK_HEADER_INSET,
            minWidth: 0,
            overflow: "hidden"
          },
          children: [p ? null : (0, import_jsx_runtime5.jsx)("span", {
            style: {
              ...typeStyle(s, "label", "regular", s.text.secondary),
              whiteSpace: "nowrap"
            },
            children: weekdayName(e)
          }), (0, import_jsx_runtime5.jsx)(DayNumber, {
            day: e.getUTCDate(),
            today: n === j
          })]
        }, n))
      }), (0, import_jsx_runtime5.jsx)("span", {
        style: {
          position: "absolute",
          top: WEEK_HEADER_RULE_Y,
          left: k,
          right: 0,
          height: 1,
          background: s.border.weak
        }
      }), (0, import_jsx_runtime5.jsx)("div", {
        style: {
          position: "absolute",
          top: WEEK_HOURS_TOP,
          left: 0,
          right: 0,
          height: v
        },
        children: (0, import_jsx_runtime5.jsx)(HourRows, {
          rows: y,
          start: c,
          hourCol: x
        })
      }), (0, import_jsx_runtime5.jsx)("div", {
        style: {
          position: "absolute",
          top: 0,
          bottom: 0,
          left: k,
          right: 0
        },
        children: w.map((e, n) => {
          const t = n === j;
          t && (b.current.length = e.shown.length);
          return (0, import_jsx_runtime5.jsxs)("div", {
            style: {
              position: "absolute",
              top: 0,
              bottom: 0,
              left: n / WEEK_DAYS * 100 + "%",
              width: 100 / WEEK_DAYS + "%"
            },
            children: [(0, import_jsx_runtime5.jsx)("span", {
              "aria-hidden": !0,
              style: {
                position: "absolute",
                left: 0,
                top: WEEK_RULE_TOP,
                bottom: LABEL_PAD,
                width: 1,
                background: s.border.weak
              }
            }), (0, import_jsx_runtime5.jsxs)("div", {
              style: {
                position: "absolute",
                top: WEEK_HOURS_TOP,
                bottom: 0,
                left: WEEK_EVENT_INSET,
                right: WEEK_EVENT_INSET
              },
              children: [e.shown.map(({
                event: n
              }, a) => {
                const r = e.blocks[a];
                return void 0 === r ? null : (0, import_jsx_runtime5.jsx)(EventBlock, {
                  event: n,
                  block: r,
                  lane: 0,
                  count: 1,
                  lines: titleLines(r.height),
                  bare: p,
                  tooltip: !0,
                  titleRef: t ? e => {
                    b.current[a] = e;
                  } : void 0
                }, a);
              }), e.more.map((e, n) => (0, import_jsx_runtime5.jsx)(MoreRow, {
                block: e,
                bare: p
              }, `more-${n}`))]
            }), t && void 0 !== C ? (0, import_jsx_runtime5.jsx)("div", {
              style: {
                position: "absolute",
                left: -MARK_DOT_PX / 2,
                right: 0,
                top: WEEK_HOURS_TOP,
                height: v
              },
              children: (0, import_jsx_runtime5.jsx)(MarkLine, {
                y: C,
                stub: WEEK_EVENT_INSET + MARK_DOT_PX / 2,
                spans: uncoveredSpans(struckTitleRows(e, C, n => p ? 0 : g[n] ?? titleLines(e.blocks[n]?.height ?? 0)))
              })
            }) : null]
          }, n);
        })
      })]
    })
  });
}
markFigure(WeekView);
var import_jsx_runtime6 = __toESM(require_jsx_runtime(), 1),
  WEEK_DAYS2 = 7,
  MONTH_HEADER_PX = 22,
  MONTH_HEADER_INSET = 8,
  MONTH_CELL_BORDER_PX = .5,
  MONTH_CELL_MIN_PX = 64,
  MONTH_CELL_PAD_TOP = 6,
  MONTH_CELL_PAD_SIDE = 4,
  MONTH_CELL_PAD_BOTTOM = 9,
  MONTH_NUMBER_INSET = 6,
  MONTH_TODAY_INSET = 2,
  MONTH_CHIPS_GAP = 6,
  MONTH_CHIP_GAP = 2,
  MONTH_CHIP_PX = 20,
  MONTH_CHIP_ACCENT_PX = 3,
  MONTH_CHIP_ACCENT_HEIGHT_PX = 12,
  MONTH_CHIP_GAP_INNER = 6,
  MONTH_CHIP_ROWS = 3;
function MonthView({
  month: e,
  events: n,
  today: t
}) {
  const a = useGrokTheme(),
    {
      ref: r,
      width: i
    } = useBlockWidth(),
    s = void 0 !== i && i < GROK_NARROW_BLOCK_PX,
    o = parseIsoMonth(e);
  if (void 0 === o) return null;
  const l = mondayIndex(o),
    c = daysInMonth(o),
    u = Math.ceil((l + c) / WEEK_DAYS2) * WEEK_DAYS2,
    m = new Map();
  for (const e of n) {
    if (void 0 === parseIsoDate(e.date)) continue;
    const n = m.get(e.date);
    void 0 === n ? m.set(e.date, [e]) : n.push(e);
  }
  const d = eventLook(a, {}),
    p = `${MONTH_CELL_BORDER_PX}px solid ${a.border.weak}`;
  return (0, import_jsx_runtime6.jsx)("div", {
    ref: r,
    style: calendarCard(a),
    children: (0, import_jsx_runtime6.jsxs)("div", {
      role: "img",
      "aria-label": "Month",
      children: [(0, import_jsx_runtime6.jsx)("div", {
        style: {
          display: "grid",
          gridTemplateColumns: `repeat(${WEEK_DAYS2}, minmax(0, 1fr))`,
          height: MONTH_HEADER_PX
        },
        children: WEEKDAY_NAMES.map(e => (0, import_jsx_runtime6.jsx)("span", {
          style: {
            ...typeStyle(a, "label", "regular", a.text.secondary),
            ...truncate,
            paddingLeft: MONTH_HEADER_INSET
          },
          children: s ? e.slice(0, 1) : e
        }, e))
      }), (0, import_jsx_runtime6.jsx)("div", {
        style: {
          display: "grid",
          gridTemplateColumns: `repeat(${WEEK_DAYS2}, minmax(0, 1fr))`
        },
        children: Array.from({
          length: u
        }, (e, n) => {
          const r = n - l,
            i = r >= 0 && r < c ? addDays(o, r) : void 0,
            u = void 0 === i ? void 0 : isoDate(i),
            b = void 0 === u ? [] : m.get(u) ?? [],
            g = b.length > MONTH_CHIP_ROWS ? b.length - (MONTH_CHIP_ROWS - 1) : 0,
            h = g > 0 ? b.slice(0, MONTH_CHIP_ROWS - 1) : b;
          return (0, import_jsx_runtime6.jsx)("div", {
            style: {
              boxSizing: "border-box",
              minHeight: MONTH_CELL_MIN_PX,
              border: p,
              padding: `${MONTH_CELL_PAD_TOP}px ${MONTH_CELL_PAD_SIDE}px ${MONTH_CELL_PAD_BOTTOM}px`,
              minWidth: 0
            },
            children: void 0 === i ? null : (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, {
              children: [(0, import_jsx_runtime6.jsx)("div", {
                style: {
                  display: "flex",
                  alignItems: "center",
                  height: TODAY_CIRCLE_PX
                },
                children: (0, import_jsx_runtime6.jsx)(DayNumber, {
                  day: i.getUTCDate(),
                  today: u === t,
                  style: {
                    marginLeft: u === t ? MONTH_TODAY_INSET : MONTH_NUMBER_INSET
                  }
                })
              }), 0 === b.length ? null : (0, import_jsx_runtime6.jsxs)("div", {
                style: {
                  display: "flex",
                  flexDirection: "column",
                  gap: MONTH_CHIP_GAP,
                  marginTop: MONTH_CHIPS_GAP
                },
                children: [h.map((e, n) => (0, import_jsx_runtime6.jsxs)("div", {
                  title: e.title,
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: MONTH_CHIP_GAP_INNER,
                    height: MONTH_CHIP_PX,
                    boxSizing: "border-box",
                    padding: "2px 4px",
                    borderRadius: 6,
                    overflow: "hidden",
                    ...d.style
                  },
                  children: [(0, import_jsx_runtime6.jsx)("span", {
                    "aria-hidden": !0,
                    style: {
                      width: MONTH_CHIP_ACCENT_PX,
                      height: MONTH_CHIP_ACCENT_HEIGHT_PX,
                      flexShrink: 0,
                      borderRadius: MONTH_CHIP_ACCENT_PX / 2,
                      background: d.accent
                    }
                  }), s ? null : (0, import_jsx_runtime6.jsx)("span", {
                    style: {
                      ...typeStyle(a, "caption", "regular", "inherit"),
                      ...truncate
                    },
                    children: e.title
                  })]
                }, n)), g > 0 ? (0, import_jsx_runtime6.jsx)("div", {
                  title: b.slice(h.length).map(e => e.title).join("\n"),
                  style: {
                    ...typeStyle(a, "caption", "regular", a.text.secondary),
                    ...truncate,
                    height: MONTH_CHIP_PX,
                    boxSizing: "border-box",
                    padding: s ? "1px 4px" : "1px 7px",
                    borderRadius: 6,
                    border: `1px solid ${a.border.default}`
                  },
                  children: s ? `+${g}` : `+${g} more`
                }) : null]
              })]
            })
          }, n);
        })
      })]
    })
  });
}
markFigure(MonthView);
var import_jsx_runtime8 = __toESM(require_jsx_runtime(), 1),
  import_react9 = __toESM(require_react(), 1),
  import_jsx_runtime7 = __toESM(require_jsx_runtime(), 1),
  import_react8 = __toESM(require_react(), 1);
function formatFigure(e) {
  return Number.isInteger(e) ? e.toLocaleString("en-US") : Math.abs(e) < 1 ? e.toLocaleString("en-US", {
    maximumSignificantDigits: 2
  }) : e.toLocaleString("en-US", {
    maximumFractionDigits: 1
  });
}
function nearestIndex(e, n) {
  if (0 === n.length) return;
  const t = e.clientX - e.currentTarget.getBoundingClientRect().left;
  let a = 0;
  for (let e = 1; e < n.length; e++) Math.abs((n[e] ?? 0) - t) < Math.abs((n[a] ?? 0) - t) && (a = e);
  return a;
}
function useHoveredIndex(e, n) {
  const t = n.join("\0"),
    [a, r] = (0, import_react8.useState)(void 0),
    i = void 0 !== a && a.signature !== t;
  i && r(void 0);
  const s = void 0 !== a && !i && a.index < e.length ? a.index : void 0,
    o = (0, import_react8.useCallback)(n => {
      const a = nearestIndex(n, e);
      r(void 0 === a ? void 0 : {
        index: a,
        signature: t
      });
    }, [e, t]);
  return {
    index: s,
    onPointerMove: o,
    onPointerDown: o,
    onPointerLeave: (0, import_react8.useCallback)(e => {
      "touch" !== e.pointerType && r(void 0);
    }, [])
  };
}
var DETAIL_ROWS_PER_COLUMN = 6,
  DETAIL_PADDING_Y_PX = 8,
  DETAIL_PADDING_X_PX = 12;
function clampLeft({
  wanted: e,
  boxW: n,
  chartW: t
}) {
  return Math.max(0, Math.min(e, t - n));
}
function figureText(e, n) {
  return Number.isFinite(e) ? n(e) : "—";
}
function Detail({
  label: e,
  rows: n,
  format: t,
  total: a,
  left: r,
  chartW: i,
  dots: s = !1
}) {
  const o = useGrokTheme(),
    l = (0, import_react8.useRef)(null),
    [c, u] = (0, import_react8.useState)(void 0);
  (0, import_react8.useLayoutEffect)(() => {
    const e = l.current;
    if (null === e) return;
    const n = e.getBoundingClientRect().width;
    n > 0 && n !== c && u(n);
  });
  const m = r < .25 * i ? "start" : r > .75 * i ? "end" : "middle",
    d = void 0 === c ? {
      left: r,
      transform: `translateX(${"start" === m ? "0" : "end" === m ? "-100%" : "-50%"})`
    } : {
      left: clampLeft({
        wanted: r - c / 2,
        boxW: c,
        chartW: i
      }),
      transform: void 0
    };
  return (0, import_jsx_runtime7.jsxs)("div", {
    ref: l,
    role: "status",
    "data-chart-detail": !0,
    style: {
      position: "absolute",
      top: 0,
      ...d,
      width: "max-content",
      maxWidth: i,
      boxSizing: "border-box",
      overflow: "hidden",
      pointerEvents: "none",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      padding: `${DETAIL_PADDING_Y_PX}px ${DETAIL_PADDING_X_PX}px`,
      borderRadius: o.radius.md,
      border: `1px solid ${o.border.default}`,
      background: o.bg.base,
      whiteSpace: "nowrap"
    },
    children: [(0, import_jsx_runtime7.jsx)("span", {
      style: {
        ...typeStyle(o, "label", "regular", o.text.secondary),
        ...truncate
      },
      children: e
    }), (0, import_jsx_runtime7.jsx)("div", {
      "data-detail-rows": !0,
      style: {
        display: "grid",
        gridTemplateColumns: n.length > DETAIL_ROWS_PER_COLUMN ? "1fr 1fr" : "1fr",
        columnGap: 14,
        rowGap: 2,
        minWidth: 0
      },
      children: n.map((e, n) => (0, import_jsx_runtime7.jsxs)("span", {
        style: {
          ...typeStyle(o, "label", "medium", o.text.primary),
          display: "flex",
          alignItems: "center",
          gap: 6,
          minWidth: 0
        },
        children: [(0, import_jsx_runtime7.jsx)(Swatch, {
          color: e.color,
          dashed: !0 === e.dashed,
          dot: s
        }), (0, import_jsx_runtime7.jsx)("span", {
          style: {
            ...truncate,
            flex: "1 100 auto"
          },
          children: e.name
        }), (0, import_jsx_runtime7.jsx)("span", {
          style: {
            ...tabularNums,
            marginLeft: "auto",
            paddingLeft: 10,
            flex: "0 1 auto",
            minWidth: 0,
            boxSizing: "border-box",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            textAlign: "end"
          },
          children: figureText(e.value, e.format ?? t)
        })]
      }, n))
    }), void 0 === a ? null : (0, import_jsx_runtime7.jsxs)("span", {
      style: {
        ...typeStyle(o, "label", "medium", o.text.primary),
        ...tabularNums,
        display: "flex",
        justifyContent: "space-between",
        gap: 10,
        borderTop: `0.5px solid ${o.border.subtle}`,
        paddingTop: 2,
        marginTop: 2
      },
      children: [(0, import_jsx_runtime7.jsx)("span", {
        style: {
          color: o.text.secondary,
          fontWeight: o.weight.regular,
          flexShrink: 0
        },
        children: "Total"
      }), (0, import_jsx_runtime7.jsx)("span", {
        "data-detail-total": !0,
        style: {
          flex: "0 1 auto",
          minWidth: 0,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
          textAlign: "end"
        },
        children: figureText(a, t)
      })]
    })]
  });
}
function Swatch({
  color: e,
  dashed: n,
  dot: t = !1
}) {
  return t ? (0, import_jsx_runtime7.jsx)("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: 9999,
      background: e,
      flexShrink: 0
    }
  }) : (0, import_jsx_runtime7.jsx)("svg", {
    width: 14,
    height: 2,
    "aria-hidden": !0,
    style: {
      display: "block",
      flexShrink: 0
    },
    children: (0, import_jsx_runtime7.jsx)("line", {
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
function indexOfMax(e) {
  let n;
  return e.forEach((t, a) => {
    Number.isFinite(t) && (void 0 === n || t > (e[n] ?? 0)) && (n = a);
  }), n ?? 0;
}
function resolveEmphasis(e, n) {
  return "none" === e ? "none" : void 0 !== e && Number.isInteger(e) && e >= 0 && e < n.length ? e : indexOfMax(n);
}
function isNarrow(e) {
  return void 0 !== e && e < GROK_NARROW_BLOCK_PX;
}
var LABEL_COLUMN_NARROW_FLOOR_PX = 96;
function labelColumnWidth(e) {
  const {
    labels: n,
    fontPx: t,
    min: a,
    blockWidth: r
  } = e;
  if (void 0 === r) return a;
  const i = isNarrow(r) ? Math.min(a, Math.max(LABEL_COLUMN_NARROW_FLOOR_PX, Math.round(.35 * r))) : a,
    s = Math.max(0, ...n.map(e => estimateTextWidth(e, t)));
  return Math.round(Math.max(i, Math.min(s + 4, .4 * r)));
}
function finiteValues(e) {
  return e.filter(e => Number.isFinite(e));
}
var NO_READING = "—",
  BARS_TRACK_MIN_PX = 48,
  BARS_TRACK_MIN_NARROW_PX = 32;
function trackMin(e) {
  return isNarrow(e) ? BARS_TRACK_MIN_NARROW_PX : BARS_TRACK_MIN_PX;
}
var BARS_LABEL_MIN_PX = 112,
  STACKED_LABEL_MIN_PX = 128,
  STACKED_FIGURE_MAX_SHARE = .4,
  STACKED_FIGURE_GAP_PX = 8,
  STACKED_COLUMN_GAP_PX = 12,
  STACKED_LEGEND_GAP_PX = 24,
  STACKED_ROW_GAP_PX = 12,
  STACKED_BAR_PX = 10,
  STACKED_NARROW_LABEL_ROW_PX = 18,
  STACKED_NARROW_LABEL_GAP_PX = 4,
  STACKED_NARROW_LEGEND_ROW_GAP_PX = 6,
  SEGMENT_GAP_PX = 2,
  SEGMENT_MIN_PX = 4,
  STACK_DENSE_PARTS = 8;
function stackGapPx({
  parts: e,
  length: n
}) {
  return e > STACK_DENSE_PARTS && e * (SEGMENT_MIN_PX + SEGMENT_GAP_PX) > n ? 0 : SEGMENT_GAP_PX;
}
function barRadius({
  size: e,
  thickness: n
}) {
  return Math.max(0, Math.min(grokMarkRadius.bar, e / 2, n / 2));
}