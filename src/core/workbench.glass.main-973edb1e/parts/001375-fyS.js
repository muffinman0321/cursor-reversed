function fyS(t) {
  if (t?.case === "codeSelection") {
    if (V0n(t.uri)) return t.uri;
    if (typeof t.filePath == "string" && t.filePath.length > 0) return {
      scheme: "file",
      path: t.filePath
    };
  }
}
function Rxa(t) {
  switch (t.kind) {
    case "openWorkspaceFile":
    case "revealCodeSelection":
    case "openTerminalTranscript":
      return t.uri;
    default:
      return;
  }
}
function Amp(t, e) {
  switch (t) {
    case "folder":
      return {
        kind: "noop"
      };
    case "file":
      return e?.case === "fileSelection" ? {
        kind: "openWorkspaceFile",
        uri: e.uri
      } : {
        kind: "noop"
      };
    case "code":
      {
        const n = fyS(e);
        if (n && e?.case === "codeSelection") {
          const {
            startLine: i,
            endLine: r
          } = myS(e.range);
          return {
            kind: "revealCodeSelection",
            uri: n,
            startLine: i,
            endLine: r
          };
        }
        return {
          kind: "noop"
        };
      }
    case "browser":
      return e?.case === "browserSelection" ? {
        kind: "openBrowserTab",
        url: e.url
      } : {
        kind: "noop"
      };
    case "doc":
      return e?.case === "docSelection" ? {
        kind: "openDoc",
        docId: e.docId,
        name: e.name,
        url: e.url
      } : {
        kind: "noop"
      };
    case "cursorRule":
      return e?.case === "cursorRule" ? {
        kind: "openCursorRuleFile",
        filename: e.filename
      } : {
        kind: "noop"
      };
    case "terminal":
      return e?.case === "terminalFile" ? {
        kind: "openTerminalTranscript",
        uri: e.uri
      } : {
        kind: "noop"
      };
    case "branch":
      return {
        kind: "noop"
      };
    case "chat":
      return {
        kind: "noop"
      };
    case "clipboard":
      return {
        kind: "noop"
      };
    case "mcp":
      return {
        kind: "noop"
      };
    case "canvas":
      return e?.case === "canvasSelection" ? {
        kind: "openCanvas",
        referenceId: e.referenceId
      } : {
        kind: "noop"
      };
    default:
      return t;
  }
}
var Rmp = L({
  "mention-chip-action.js"() {
    "use strict";

    E(), B0t();
  }
});
function gyS(t) {
  const e = Mxa.length,
    n = (t % e + e) % e;
  return `var(${Mxa[n]})`;
}
function Pxa(t) {
  return t.replace(/\s+/gu, " ").trim();
}
function Pmp(t, e) {
  const n = Pxa(t);
  return n.length <= e ? `"${n}"` : `"${n.slice(0, Math.max(0, e - 3)).trimEnd()}..."`;
}
function vyS(t) {
  if (hjr.has(t)) return hjr.get(t);
  const e = _yS(t);
  return hjr.set(t, e), e;
}
function _yS(t) {
  if (typeof t.extra != "string" || t.extra.length === 0) return;
  let e;
  try {
    e = JSON.parse(t.extra);
  } catch {
    return;
  }
  if (!e || typeof e != "object" || Array.isArray(e)) return;
  const n = e;
  if (typeof n.hueIndex == "number" && Number.isFinite(n.hueIndex)) return gyS(n.hueIndex);
  if (typeof n.chipColor == "string" && n.chipColor.length > 0) return n.chipColor;
}
function Mmp(t) {
  return (t.secondaryText ?? t.rawText ?? t.label ?? t.uuid ?? "").trim();
}
function byS(t) {
  if (t?.case === "mcpSelection") switch (t.status) {
    case "error":
      return "error";
    case "needsAuth":
    case "degraded":
    case "disconnected":
    case "initializing":
      return "warning";
    case "disabled":
      return "neutral";
    default:
      return;
  }
}
function yyS(t, e) {
  if (t === "reference" && e) try {
    const {
      protocol: n
    } = new URL(e);
    if (n === "http:" || n === "https:") return {
      kind: "openBrowserTab",
      url: e
    };
  } catch {}
  return {
    kind: "noop"
  };
}
function SyS(t) {
  const e = pGe(t.payload),
    n = Axa(t);
  if (Cmp(n)) {
    const f = t.label ?? t.rawText ?? "",
      g = Mmp(t) || f || t.uuid || "",
      _ = t.chipIcon;
    return {
      primaryText: f,
      secondaryText: void 0,
      tooltipText: g,
      icon: {
        kind: "cursor",
        name: _?.name ?? NbS(n)
      },
      iconColor: _?.color,
      action: yyS(n, t.rawText)
    };
  }
  const i = n,
    r = t.label ?? t.rawText ?? "",
    s = t.label ?? r.split(/[/\\]/u).pop() ?? r;
  let o = r,
    a,
    l,
    c;
  if (e?.case === "chatSelection") {
    const f = Pxa(e.selectedText);
    return o = Pmp(e.selectedText, Dmp), a = void 0, {
      primaryText: o,
      secondaryText: a,
      tooltipText: f,
      tooltipContent: {
        kind: "quote",
        text: `"${f}"`
      },
      icon: {
        kind: "cursor",
        name: "chat-bubble-ellipsis"
      },
      action: Amp(i, e)
    };
  } else if (i === "code") a = BbS(t.secondaryText, e), o = s;else if (i === "clipboard") {
    const f = Pxa(t.plainText ?? "");
    f.length > 0 && (c = {
      kind: "quote",
      text: Pmp(f, Nmp)
    });
  } else i === "mcp" && (l = byS(e));
  const {
      icon: u
    } = UbS({
      mentionType: i,
      menuKindRaw: t.mentionTypeRaw,
      primaryText: o,
      rawText: t.rawText,
      uuid: t.uuid,
      payload: e
    }),
    d = Amp(i, e),
    h = i === "mcp" ? o || t.uuid || "" : Mmp({
      ...t,
      payload: e
    }) || o || t.uuid || "",
    p = e?.case === "uiElement" ? vyS(e) : void 0;
  return {
    primaryText: o,
    secondaryText: a,
    tooltipText: h,
    tooltipContent: c,
    icon: u,
    statusDot: l,
    action: d,
    chipColor: p
  };
}
function djr(t) {
  return {
    uuid: t.id,
    label: t.label,
    rawText: t.rawText,
    secondaryText: t.type === "canvas" ? t.secondaryText : t.secondaryText ?? t.description,
    mentionType: t.type,
    mentionTypeRaw: t.type,
    payload: t.payload
  };
}
var Mxa,
  hjr,
  Dmp,
  Nmp,
  M_e,
  pjr = L({
    "mention-chip-resolve.js"() {
      "use strict";

      E(), Rmp(), ojr(), B0t(), Mxa = ["--cursor-blue", "--cursor-purple", "--cursor-green", "--cursor-orange", "--cursor-cyan", "--cursor-magenta", "--cursor-red", "--cursor-yellow"], hjr = new WeakMap(), Dmp = 36, Nmp = 200, M_e = t => SyS(t);
    }
  });
function Lmp(t) {
  if (typeof t == "string" && Fmp.has(t)) return t;
}
function Omp(t) {
  return t === "skill" || t === "command" || t === "subagent";
}
var Fmp,
  Dxa = L({
    "prompt-input-command-kind.js"() {
      "use strict";

      E(), Fmp = new Set(["skill", "subagent", "command", "mode", "action", "mention", "heading", "divider"]);
    }
  });
function Nxa(t, e) {
  return lit[t] === lit[e];
}
var Lxa = L({
  "IconColorPickerGlyphs.js"() {
    "use strict";

    E(), jHe();
  }
});
import { jsx as kyS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useState as Oxa, useLayoutEffect as Bmp, useEffect as Ump, useMemo as qHt, useRef as jmp, useCallback as mjr, memo as wyS, useImperativeHandle as CyS, createElement as $mp } from "./react-runtime/react/esm-index-production.js";
function Hmp(t) {
  if (t !== void 0) switch (typeof t) {
    case "number":
      return t;
    case "string":
      {
        if (t.endsWith("px")) return parseFloat(t);
        break;
      }
  }
}
function TyS({
  box: t,
  defaultHeight: e,
  defaultWidth: n,
  disabled: i,
  element: r,
  mode: s,
  style: o
}) {
  const {
      styleHeight: a,
      styleWidth: l
    } = qHt(() => ({
      styleHeight: Hmp(o?.height),
      styleWidth: Hmp(o?.width)
    }), [o?.height, o?.width]),
    [c, u] = Oxa({
      height: e,
      width: n
    }),
    d = i || s === "only-height" && a !== void 0 || s === "only-width" && l !== void 0 || a !== void 0 && l !== void 0;
  return Y0n(() => {
    if (r === null || d) return;
    const h = new ResizeObserver(p => {
      for (const f of p) {
        const {
          contentRect: g,
          target: _
        } = f;
        r === _ && u(b => b.height === g.height && b.width === g.width ? b : {
          height: g.height,
          width: g.width
        });
      }
    });
    return h.observe(r, {
      box: t
    }), () => {
      h?.unobserve(r);
    };
  }, [t, d, r, a, l]), qHt(() => ({
    height: a ?? c.height,
    width: l ?? c.width
  }), [c, a, l]);
}
function EyS(t) {
  const e = jmp(() => {
    throw new Error("Cannot call during render.");
  });
  return Y0n(() => {
    e.current = t;
  }, [t]), mjr(n => e.current?.(n), [e]);
}
function IyS(t = !1) {
  if (zHt === null || t) {
    const e = document.createElement("div"),
      n = e.style;
    n.width = "50px", n.height = "50px", n.overflow = "scroll", n.direction = "rtl";
    const i = document.createElement("div"),
      r = i.style;
    return r.width = "100px", r.height = "100px", e.appendChild(i), document.body.appendChild(e), e.scrollLeft > 0 ? zHt = "positive-descending" : (e.scrollLeft = 1, e.scrollLeft === 0 ? zHt = "negative" : zHt = "positive-ascending"), document.body.removeChild(e), zHt;
  }
  return zHt;
}
function Fxa({
  containerElement: t,
  direction: e,
  isRtl: n,
  scrollOffset: i
}) {
  if (e === "horizontal" && n) switch (IyS()) {
    case "negative":
      return -i;
    case "positive-descending":
      {
        if (t) {
          const {
            clientWidth: r,
            scrollLeft: s,
            scrollWidth: o
          } = t;
          return o - r - s;
        }
        break;
      }
  }
  return i;
}
function U0t(t, e = "Assertion error") {
  if (!t) throw console.error(e), Error(e);
}
function T_i(t, e) {
  if (t === e) return !0;
  if (!!t != !!e || (U0t(t !== void 0), U0t(e !== void 0), Object.keys(t).length !== Object.keys(e).length)) return !1;
  for (const n in t) if (!Object.is(e[n], t[n])) return !1;
  return !0;
}
function Wmp({
  cachedBounds: t,
  itemCount: e,
  itemSize: n
}) {
  if (e === 0) return 0;
  if (typeof n == "number") return e * n;
  {
    const i = t.get(t.size === 0 ? 0 : t.size - 1);
    U0t(i !== void 0, "Unexpected bounds cache miss");
    const r = (i.scrollOffset + i.size) / t.size;
    return e * r;
  }
}
function xyS({
  align: t,
  cachedBounds: e,
  index: n,
  itemCount: i,
  itemSize: r,
  containerScrollOffset: s,
  containerSize: o
}) {
  if (n < 0 || n >= i) throw RangeError(`Invalid index specified: ${n}`, {
    cause: `Index ${n} is not within the range of 0 - ${i - 1}`
  });
  const a = Wmp({
      cachedBounds: e,
      itemCount: i,
      itemSize: r
    }),
    l = e.get(n),
    c = Math.max(0, Math.min(a - o, l.scrollOffset)),
    u = Math.max(0, l.scrollOffset - o + l.size);
  switch (t === "smart" && (s >= u && s <= c ? t = "auto" : t = "center"), t) {
    case "start":
      return c;
    case "end":
      return u;
    case "center":
      return l.scrollOffset <= o / 2 ? 0 : l.scrollOffset + l.size / 2 >= a - o / 2 ? a - o : l.scrollOffset + l.size / 2 - o / 2;
    case "auto":
    default:
      return s >= u && s <= c ? s : s < u ? u : c;
  }
}
function Gmp({
  cachedBounds: t,
  containerScrollOffset: e,
  containerSize: n,
  itemCount: i,
  overscanCount: r
}) {
  const s = i - 1;
  let o = 0,
    a = -1,
    l = 0,
    c = -1,
    u = 0;
  for (; u < s;) {
    const d = t.get(u);
    if (d.scrollOffset + d.size > e) break;
    u++;
  }
  for (o = u, l = Math.max(0, o - r); u < s;) {
    const d = t.get(u);
    if (d.scrollOffset + d.size >= e + n) break;
    u++;
  }
  return a = Math.min(s, u), c = Math.min(i - 1, a + r), o < 0 && (o = 0, a = -1, l = 0, c = -1), {
    startIndexVisible: o,
    stopIndexVisible: a,
    startIndexOverscan: l,
    stopIndexOverscan: c
  };
}
function AyS({
  itemCount: t,
  itemProps: e,
  itemSize: n
}) {
  const i = new Map();
  return {
    get(r) {
      for (U0t(r < t, `Invalid index ${r}`); i.size - 1 < r;) {
        const o = i.size;
        let a;
        switch (typeof n) {
          case "function":
            {
              a = n(o, e);
              break;
            }
          case "number":
            {
              a = n;
              break;
            }
        }
        if (o === 0) i.set(o, {
          size: a,
          scrollOffset: 0
        });else {
          const l = i.get(o - 1);
          U0t(l !== void 0, `Unexpected bounds cache miss for index ${r}`), i.set(o, {
            scrollOffset: l.scrollOffset + l.size,
            size: a
          });
        }
      }
      const s = i.get(r);
      return U0t(s !== void 0, `Unexpected bounds cache miss for index ${r}`), s;
    },
    set(r, s) {
      i.set(r, s);
    },
    get size() {
      return i.size;
    }
  };
}
function RyS({
  itemCount: t,
  itemProps: e,
  itemSize: n
}) {
  return qHt(() => AyS({
    itemCount: t,
    itemProps: e,
    itemSize: n
  }), [t, e, n]);
}
function PyS({
  containerSize: t,
  itemSize: e
}) {
  let n;
  switch (typeof e) {
    case "string":
      {
        U0t(e.endsWith("%"), `Invalid item size: "${e}"; string values must be percentages (e.g. "100%")`), U0t(t !== void 0, "Container size must be defined if a percentage item size is specified"), n = t * parseInt(e) / 100;
        break;
      }
    default:
      {
        n = e;
        break;
      }
  }
  return n;
}
function MyS({
  containerElement: t,
  containerStyle: e,
  defaultContainerSize: n = 0,
  direction: i,
  isRtl: r = !1,
  itemCount: s,
  itemProps: o,
  itemSize: a,
  onResize: l,
  overscanCount: c
}) {
  const [u, d] = Oxa({
      startIndexVisible: 0,
      startIndexOverscan: 0,
      stopIndexVisible: -1,
      stopIndexOverscan: -1
    }),
    {
      startIndexVisible: h,
      startIndexOverscan: p,
      stopIndexVisible: f,
      stopIndexOverscan: g
    } = {
      startIndexVisible: Math.min(s - 1, u.startIndexVisible),
      startIndexOverscan: Math.min(s - 1, u.startIndexOverscan),
      stopIndexVisible: Math.min(s - 1, u.stopIndexVisible),
      stopIndexOverscan: Math.min(s - 1, u.stopIndexOverscan)
    },
    {
      height: _ = n,
      width: b = n
    } = TyS({
      defaultHeight: i === "vertical" ? n : void 0,
      defaultWidth: i === "horizontal" ? n : void 0,
      element: t,
      mode: i === "vertical" ? "only-height" : "only-width",
      style: e
    }),
    y = jmp({
      height: 0,
      width: 0
    }),
    S = i === "vertical" ? _ : b,
    k = PyS({
      containerSize: S,
      itemSize: a
    });
  Bmp(() => {
    if (typeof l == "function") {
      const M = y.current;
      (M.height !== _ || M.width !== b) && (l({
        height: _,
        width: b
      }, {
        ...M
      }), M.height = _, M.width = b);
    }
  }, [_, l, b]);
  const w = RyS({
      itemCount: s,
      itemProps: o,
      itemSize: k
    }),
    T = mjr(M => w.get(M), [w]),
    I = mjr(() => Wmp({
      cachedBounds: w,
      itemCount: s,
      itemSize: k
    }), [w, s, k]),
    A = mjr(M => {
      const N = Fxa({
        containerElement: t,
        direction: i,
        isRtl: r,
        scrollOffset: M
      });
      return Gmp({
        cachedBounds: w,
        containerScrollOffset: N,
        containerSize: S,
        itemCount: s,
        overscanCount: c
      });
    }, [w, t, S, i, r, s, c]);
  Y0n(() => {
    const M = (i === "vertical" ? t?.scrollTop : t?.scrollLeft) ?? 0;
    d(A(M));
  }, [t, i, A]), Y0n(() => {
    if (!t) return;
    const M = () => {
      d(N => {
        const {
            scrollLeft: O,
            scrollTop: U
          } = t,
          j = Fxa({
            containerElement: t,
            direction: i,
            isRtl: r,
            scrollOffset: i === "vertical" ? U : O
          }),
          $ = Gmp({
            cachedBounds: w,
            containerScrollOffset: j,
            containerSize: S,
            itemCount: s,
            overscanCount: c
          });
        return T_i($, N) ? N : $;
      });
    };
    return t.addEventListener("scroll", M), () => {
      t.removeEventListener("scroll", M);
    };
  }, [w, t, S, i, s, c]);
  const P = EyS(({
    align: M = "auto",
    containerScrollOffset: N,
    index: O
  }) => {
    let U = xyS({
      align: M,
      cachedBounds: w,
      containerScrollOffset: N,
      containerSize: S,
      index: O,
      itemCount: s,
      itemSize: k
    });
    if (t) {
      if (U = Fxa({
        containerElement: t,
        direction: i,
        isRtl: r,
        scrollOffset: U
      }), typeof t.scrollTo != "function") {
        const j = A(U);
        T_i(u, j) || d(j);
      }
      return U;
    }
  });
  return {
    getCellBounds: T,
    getEstimatedSize: I,
    scrollToIndex: P,
    startIndexOverscan: p,
    startIndexVisible: h,
    stopIndexOverscan: g,
    stopIndexVisible: f
  };
}
function DyS(t) {
  return qHt(() => t, Object.values(t));
}
function NyS(t, e) {
  const {
      ariaAttributes: n,
      style: i,
      ...r
    } = t,
    {
      ariaAttributes: s,
      style: o,
      ...a
    } = e;
  return T_i(n, s) && T_i(i, o) && T_i(r, a);
}
function LyS(t) {
  return t != null && typeof t == "object" && "getAverageRowHeight" in t && typeof t.getAverageRowHeight == "function";
}
function qmp({
  children: t,
  className: e,
  defaultHeight: n = 0,
  listRef: i,
  onResize: r,
  onRowsRendered: s,
  overscanCount: o = 3,
  rowComponent: a,
  rowCount: l,
  rowHeight: c,
  rowProps: u,
  tagName: d = "div",
  style: h,
  ...p
}) {
  const f = DyS(u),
    g = qHt(() => wyS(a, NyS), [a]),
    [_, b] = Oxa(null),
    y = LyS(c),
    S = qHt(() => y ? U => c.getRowHeight(U) ?? c.getAverageRowHeight() : c, [y, c]),
    {
      getCellBounds: k,
      getEstimatedSize: w,
      scrollToIndex: T,
      startIndexOverscan: I,
      startIndexVisible: A,
      stopIndexOverscan: P,
      stopIndexVisible: M
    } = MyS({
      containerElement: _,
      containerStyle: h,
      defaultContainerSize: n,
      direction: "vertical",
      itemCount: l,
      itemProps: f,
      itemSize: S,
      onResize: r,
      overscanCount: o
    });
  CyS(i, () => ({
    get element() {
      return _;
    },
    scrollToRow({
      align: U = "auto",
      behavior: j = "auto",
      index: $
    }) {
      const H = T({
        align: U,
        containerScrollOffset: _?.scrollTop ?? 0,
        index: $
      });
      typeof _?.scrollTo == "function" && _.scrollTo({
        behavior: j,
        top: H
      });
    }
  }), [_, T]), Y0n(() => {
    if (!_) return;
    const U = Array.from(_.children).filter((j, $) => {
      if (j.hasAttribute("aria-hidden")) return !1;
      const H = `${I + $}`;
      return j.setAttribute(zmp, H), !0;
    });
    if (y) return c.observeRowElements(U);
  }, [_, y, c, I, P]), Ump(() => {
    I >= 0 && P >= 0 && s && s({
      startIndex: A,
      stopIndex: M
    }, {
      startIndex: I,
      stopIndex: P
    });
  }, [s, I, A, P, M]);
  const N = qHt(() => {
      const U = [];
      if (l > 0) for (let j = I; j <= P; j++) {
        const $ = k(j);
        U.push($mp(g, {
          ...f,
          ariaAttributes: {
            "aria-posinset": j + 1,
            "aria-setsize": l,
            role: "listitem"
          },
          key: j,
          index: j,
          style: {
            position: "absolute",
            left: 0,
            transform: `translateY(${$.scrollOffset}px)`,
            height: y ? void 0 : $.size,
            width: "100%"
          }
        }));
      }
      return U;
    }, [g, k, y, l, f, I, P]),
    O = kyS("div", {
      "aria-hidden": !0,
      style: {
        height: w(),
        width: "100%",
        zIndex: -1
      }
    });
  return $mp(d, {
    role: "list",
    ...p,
    className: e,
    ref: b,
    style: {
      position: "relative",
      maxHeight: "100%",
      flexGrow: 1,
      overflowY: "auto",
      ...h
    }
  }, N, t, O);
}
var Y0n,
  zHt,
  zmp,
  Vmp = L({
    "react-window.js"() {
      E(), Y0n = typeof window < "u" ? Bmp : Ump, zHt = null, zmp = "data-react-window-index";
    }
  });
import { jsx as fjr } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Kmp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as OyS } from "./react-runtime/react/esm-index-production.js";
function FyS(t) {
  const e = Kmp(12),
    {
      index: n,
      style: i,
      icons: r,
      selectedIcon: s
    } = t,
    o = n * E_i;
  let a;
  if (e[0] !== r || e[1] !== s || e[2] !== o || e[3] !== i) {
    const l = r.slice(o, o + E_i);
    let c;
    e[5] === Symbol.for("react.memo_cache_sentinel") ? (c = {
      className: "ui-9f619 ui-rvj5dj ui-1is1m60 ui-elks2q ui-1mmyrcj"
    }, e[5] = c) : c = e[5];
    const u = c;
    let d;
    e[6] !== i ? (d = {
      ...i,
      ...u.style
    }, e[6] = i, e[7] = d) : d = e[7];
    let h;
    e[8] !== r.length || e[9] !== s || e[10] !== o ? (h = (p, f) => {
      const g = p === gjr,
        _ = g ? s === void 0 : s !== void 0 && Nxa(p, s);
      return fjr("button", {
        type: "button",
        ...{
          0: {
            className: "ui-1n2onr6 ui-78zum5 ui-h8yej3 ui-170hpbr ui-euugli ui-2lah0s ui-1ypdohk ui-6s0dn4 ui-l56j7k ui-972fbf ui-1ejq31n ui-gfja2r ui-11pwa6s ui-1qhh985 ui-1sy0etr ui-yj58a3 ui-1b16gh4 ui-1m7fhj7 ui-1k57tk5 ui-1t137rt ui-1wfwxd8 ui-1uczgqu ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-g3p6pi ui-sagj69 ui-6ekqhr ui-1gnnqk1 ui-23750h ui-jbqb8w ui-qjnua1 ui-1heor9g ui-13b0p5u"
          },
          2: {
            className: "ui-1n2onr6 ui-78zum5 ui-h8yej3 ui-170hpbr ui-euugli ui-2lah0s ui-1ypdohk ui-6s0dn4 ui-l56j7k ui-972fbf ui-1ejq31n ui-gfja2r ui-11pwa6s ui-1qhh985 ui-1sy0etr ui-yj58a3 ui-1b16gh4 ui-1m7fhj7 ui-1k57tk5 ui-1t137rt ui-1wfwxd8 ui-1uczgqu ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-g3p6pi ui-sagj69 ui-6ekqhr ui-1gnnqk1 ui-23750h ui-jbqb8w ui-qjnua1 ui-1qh17o ui-13b0p5u"
          },
          1: {
            className: "ui-1n2onr6 ui-78zum5 ui-h8yej3 ui-170hpbr ui-euugli ui-2lah0s ui-1ypdohk ui-6s0dn4 ui-l56j7k ui-972fbf ui-1ejq31n ui-gfja2r ui-11pwa6s ui-1qhh985 ui-1sy0etr ui-yj58a3 ui-1b16gh4 ui-1m7fhj7 ui-1k57tk5 ui-1t137rt ui-1wfwxd8 ui-1uczgqu ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-g3p6pi ui-sagj69 ui-6ekqhr ui-1gnnqk1 ui-23750h ui-1heor9g ui-13b0p5u ui-flfp0o ui-qjnua1"
          },
          3: {
            className: "ui-1n2onr6 ui-78zum5 ui-h8yej3 ui-170hpbr ui-euugli ui-2lah0s ui-1ypdohk ui-6s0dn4 ui-l56j7k ui-972fbf ui-1ejq31n ui-gfja2r ui-11pwa6s ui-1qhh985 ui-1sy0etr ui-yj58a3 ui-1b16gh4 ui-1m7fhj7 ui-1k57tk5 ui-1t137rt ui-1wfwxd8 ui-1uczgqu ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-g3p6pi ui-sagj69 ui-6ekqhr ui-1gnnqk1 ui-23750h ui-1qh17o ui-13b0p5u ui-flfp0o ui-qjnua1"
          }
        }[!!g << 1 | !!_ << 0],
        "aria-label": g ? "No icon" : p,
        "aria-posinset": o + f + 1,
        "aria-selected": _,
        "aria-setsize": r.length,
        "data-icon-color-picker-option": p,
        "data-icon-color-picker-none": g || void 0,
        "data-selected": _ || void 0,
        role: "option",
        children: fjr($t, {
          color: g ? "quaternary" : void 0,
          name: g ? vjr : p,
          size: "base"
        })
      }, p);
    }, e[8] = r.length, e[9] = s, e[10] = o, e[11] = h) : h = e[11], a = fjr("div", {
      className: u.className,
      style: d,
      children: l.map(h)
    }), e[0] = r, e[1] = s, e[2] = o, e[3] = i, e[4] = a;
  } else a = e[4];
  return a;
}
function ByS(t, e) {
  const n = Math.ceil(t / E_i);
  return Math.min(n * _jr, e);
}
var gjr,
  vjr,
  E_i,
  _jr,
  Ymp,
  Xmp,
  UyS = L({
    "IconColorPickerGrid.js"() {
      "use strict";

      E(), Vmp(), Lxa(), xd(), gjr = "none", vjr = "slash-circle", E_i = 10, _jr = 29, Ymp = {
        cell: {
          kVAEAm: "ui-1n2onr6",
          k1xSpc: "ui-78zum5",
          kzqmXN: "ui-h8yej3",
          kZKoxP: "ui-170hpbr",
          k7Eaqz: "ui-euugli",
          kmuXW: "ui-2lah0s",
          kkrTdU: "ui-1ypdohk",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kEafiO: "ui-972fbf",
          kPef9Z: "ui-1ejq31n",
          kWqL5O: "ui-gfja2r",
          kSWEuD: "ui-11pwa6s",
          kt9PQ7: "ui-1qhh985",
          kfdmCh: "ui-1sy0etr",
          kZ1KPB: "ui-yj58a3",
          k4WBpm: "ui-1b16gh4",
          kaIpWk: "ui-1m7fhj7",
          kMeerF: "ui-1k57tk5",
          k3XXqK: "ui-1t137rt",
          kInvED: "ui-1wfwxd8",
          kjBf7l: "ui-1uczgqu",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          k1ekBW: "ui-1gbuem2",
          kIyJzY: "ui-g3p6pi ui-sagj69",
          kAMwcw: "ui-6ekqhr",
          kGVxlE: "ui-1gnnqk1 ui-23750h",
          $$css: !0
        }
      }, Xmp = OyS(function (e) {
        const n = Kmp(13),
          {
            icons: i,
            height: r,
            listRef: s,
            selectedIcon: o
          } = e,
          a = Math.ceil(i.length / E_i);
        let l;
        n[0] !== i || n[1] !== o ? (l = {
          icons: i,
          selectedIcon: o
        }, n[0] = i, n[1] = o, n[2] = l) : l = n[2];
        const c = l;
        let u;
        n[3] === Symbol.for("react.memo_cache_sentinel") ? (u = {
          className: "ui-h8yej3 ui-6ikm8r ui-1odjw0f ui-1rohswg ui-fk6m8"
        }, n[3] = u) : u = n[3];
        const d = u,
          h = Math.ceil(r / _jr);
        let p;
        n[4] !== r ? (p = {
          ...d.style,
          height: r
        }, n[4] = r, n[5] = p) : p = n[5];
        let f;
        return n[6] !== r || n[7] !== s || n[8] !== h || n[9] !== a || n[10] !== c || n[11] !== p ? (f = fjr(qmp, {
          listRef: s,
          className: d.className,
          defaultHeight: r,
          rowComponent: FyS,
          rowCount: a,
          rowHeight: _jr,
          rowProps: c,
          overscanCount: h,
          style: p
        }), n[6] = r, n[7] = s, n[8] = h, n[9] = a, n[10] = c, n[11] = p, n[12] = f) : f = n[12], f;
      });
    }
  });
import * as Qmp from "./react-runtime/react/esm-index-production.js";
function j0t(t) {
  const e = Qmp.useContext(bjr);
  if (e === void 0 && !t) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: PopoverRootContext is missing. Popover parts must be placed within <Popover.Root>." : N1(47));
  return e;
}
var bjr,
  $0t = L({
    "PopoverRootContext.js"() {
      E(), Mk(), bjr = Qmp.createContext(void 0), process.env.NODE_ENV !== "production" && (bjr.displayName = "PopoverRootContext");
    }
  });
import * as Bxa from "./react-runtime/react/esm-index-production.js";
import * as jyS from "./react-runtime/react-dom/esm-index-production.js";
function $yS(t, e, n, i = !1) {
  const r = {
    ...whi(e, n, i),
    disabled: !1,
    modal: !1,
    focusManagerModal: !1,
    instantType: void 0,
    openMethod: null,
    openChangeReason: null,
    titleElementId: void 0,
    descriptionElementId: void 0,
    stickIfOpen: !0,
    openOnHover: !1,
    closeDelay: 0,
    adaptiveOrigin: void 0,
    ...t
  };
  return r.open && t?.mounted === void 0 && (r.mounted = !0), r;
}
function HyS(t) {
  return {
    popupRef: Bxa.createRef(),
    onOpenChange: void 0,
    onOpenChangeComplete: void 0,
    triggerFocusTargetRef: Bxa.createRef(),
    beforeContentFocusGuardRef: Bxa.createRef(),
    stickIfOpenTimeout: new GRe(),
    triggerElements: t
  };
}
var Zmp,
  Jmp,
  efp,
  tfp,
  nfp,
  WyS = L({
    "PopoverStore.js"() {
      E(), fB(), l_e(), Chi(), Ait(), w1n(), Kb(), Xj(), Zmp = Object.defineProperty, Jmp = (t, e, n) => e in t ? Zmp(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, efp = (t, e, n) => Jmp(t, typeof e != "symbol" ? e + "" : e, n), tfp = {
        ...T1n,
        disabled: t => t.disabled,
        instantType: t => t.instantType,
        openMethod: t => t.openMethod,
        openChangeReason: t => t.openChangeReason,
        modal: t => t.modal,
        focusManagerModal: t => t.focusManagerModal,
        stickIfOpen: t => t.stickIfOpen,
        titleElementId: t => t.titleElementId,
        descriptionElementId: t => t.descriptionElementId,
        openOnHover: t => t.openOnHover,
        closeDelay: t => t.closeDelay,
        adaptiveOrigin: t => t.adaptiveOrigin
      }, nfp = class extends ZHe {
        constructor(t, e, n) {
          const i = new n5e();
          super($yS(t, i, e, n), HyS(i), tfp), efp(this, "setOpen", (r, s) => {
            const o = s.reason === C4,
              a = s.reason === qRe && s.event.detail === 0,
              l = !r && (s.reason === KSt || s.reason == null),
              c = Sla(s),
              u = this.select("activeTriggerId");
            if (!r && s.reason === thi && s.trigger == null && u != null && (s.trigger = this.context.triggerElements.getById(u) ?? this.select("activeTriggerElement") ?? void 0), this.context.onOpenChange?.(r, s), s.isCanceled) return;
            this.state.floatingRootContext.dispatchOpenChange(r, s);
            const d = () => {
              const p = KNr(this.state, r, s.trigger, c());
              p.openChangeReason = s.reason, this.update(p);
            };
            o ? (this.set("stickIfOpen", !0), this.context.stickIfOpenTimeout.start(ela, () => {
              this.set("stickIfOpen", !1);
            }), jyS.flushSync(d)) : d();
            let h;
            a ? h = "click" : l ? h = "dismiss" : s.reason === iWe && (h = "focus"), this.set("instantType", h);
          });
        }
      };
    }
  });
import * as Uxa from "./react-runtime/react/esm-index-production.js";
import { jsxs as GyS, jsx as I_i } from "./react-runtime/react/esm-jsx-runtime-production.js";
function qyS(t) {
  return j0t(!0) ? I_i(yjr, {
    props: t
  }) : I_i(ola, {
    children: I_i(yjr, {
      props: t
    })
  });
}
function zyS(t, e) {
  const n = VNr((i, r) => new nfp(e, i, r));
  return Uxa.useEffect(() => n.context.stickIfOpenTimeout.disposeEffect(), [n]), n;
}
function VyS({
  store: t,
  modal: e
}) {
  const n = t.useState("floatingRootContext"),
    i = QUt(n, {
      outsidePressEvent: {
        mouse: e === "trap-focus" ? "sloppy" : "intentional",
        touch: "sloppy"
      }
    }),
    r = i.reference,
    s = i.floating;
  return Shi(t, {
    activeTriggerProps: r,
    inactiveTriggerProps: r,
    popupProps: s
  }), null;
}
var yjr,
  KyS = L({
    "PopoverRoot.js"() {
      E(), t5e(), $0t(), WyS(), WS(), Xj(), Kb(), whe(), ZUt(), yjr = p1n(function ({
        props: e
      }) {
        const {
            children: n,
            open: i,
            defaultOpen: r = !1,
            onOpenChange: s,
            onOpenChangeComplete: o,
            modal: a = !1,
            handle: l,
            triggerId: c,
            defaultTriggerId: u = null
          } = e,
          d = zyS(l, {
            modal: a,
            open: r,
            openProp: i,
            activeTriggerId: u,
            triggerIdProp: c
          });
        d.useControlledProp("openProp", i), d.useControlledProp("triggerIdProp", c);
        const h = d.useState("open"),
          p = d.useState("mounted"),
          f = d.useState("payload");
        d.useContextCallback("onOpenChange", s), d.useContextCallback("onOpenChangeComplete", o), wTh(d, h), bhi(d);
        const {
          forceUnmount: g
        } = yhi(h, d, () => {
          d.update({
            stickIfOpen: !0,
            openChangeReason: null
          });
        });
        d.useSyncedValues({
          modal: a
        }), Uxa.useEffect(() => {
          h || d.context.stickIfOpenTimeout.clear();
        }, [d, h]), Uxa.useImperativeHandle(e.actionsRef, () => ({
          unmount: g,
          close: () => d.setOpen(!1, fp(Rit))
        }), [g, d]);
        const _ = h || p;
        return GyS(bjr.Provider, {
          value: d,
          children: [l && I_i(vhi, {
            handle: l,
            store: d
          }), _ && I_i(VyS, {
            store: d,
            modal: a
          }), typeof n == "function" ? n({
            payload: f
          }) : n]
        });
      }), process.env.NODE_ENV !== "production" && (yjr.displayName = "PopoverRootComponent");
    }
  }),
  ifp,
  YyS = L({
    "constants.js"() {
      E(), ifp = 300;
    }
  });
import * as jxa from "./react-runtime/react/esm-index-production.js";
import { jsx as $xa, jsxs as XyS } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Hxa,
  QyS = L({
    "PopoverTrigger.js"() {
      E(), Mk(), t5e(), $0t(), Lz(), OW(), Nm(), l_e(), YyS(), b2(), SNr(), KJh(), Bhi(), Ehi(), Xj(), Rhi(), Dhi(), Kb(), XUt(), Hxa = Zdi(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            disabled: o = !1,
            nativeButton: a = !0,
            handle: l,
            payload: c,
            openOnHover: u = !1,
            delay: d = ifp,
            closeDelay: h = 0,
            id: p,
            ...f
          } = e,
          g = j0t(!0),
          b = Thi(l) ?? g;
        if (!b) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: <Popover.Trigger> must be either used within a <Popover.Root> component or provided with a handle." : N1(74));
        const y = pR(p),
          S = b.useState("isTriggerActive", y),
          k = b.useState("floatingRootContext"),
          w = b.useState("isOpenedByTrigger", y),
          T = b.useState("triggerPopupId", y),
          I = jxa.useRef(null),
          {
            registerTrigger: A,
            isMountedByThisTrigger: P
          } = _hi(y, I, b, {
            payload: c,
            disabled: o,
            openOnHover: u,
            closeDelay: h
          }),
          M = b.useState("openChangeReason"),
          N = b.useState("stickIfOpen"),
          O = b.useState("openMethod"),
          U = b.useState("focusManagerModal"),
          j = Ahi(k, {
            enabled: !o && u && (O !== "touch" || M !== qRe),
            mouseOnly: !0,
            move: !1,
            handleClose: Mhi(),
            restMs: d,
            delay: {
              close: h
            },
            triggerElementRef: I,
            isActiveTrigger: S,
            isClosing: () => b.select("transitionStatus") === "ending"
          }),
          $ = YUt(k, {
            stickIfOpen: N
          }),
          H = $la(() => b.select("open"), re => {
            b.set("openMethod", re);
          }),
          W = b.useState("triggerProps", P),
          {
            getButtonProps: z,
            buttonRef: K
          } = Nz({
            disabled: o,
            native: a
          }),
          G = {
            open(re) {
              return re && M === qRe ? UUt.open(re) : c1n.open(re);
            }
          },
          {
            preFocusGuardRef: Y,
            handlePreFocusGuardFocus: Q,
            handleFocusTargetFocus: X
          } = VJh(b, I),
          te = Dm("button", e, {
            state: {
              disabled: o,
              open: w
            },
            ref: [K, n, A, I],
            props: [$.reference, j, W, H, {
              [INr]: "",
              id: y,
              "aria-haspopup": "dialog",
              "aria-expanded": w,
              "aria-controls": T
            }, f, z],
            stateAttributesMapping: G
          }),
          ie = $xa(jxa.Fragment, {
            children: te
          }, y);
        return P && !U ? XyS(jxa.Fragment, {
          children: [$xa(sWe, {
            ref: Y,
            onFocus: Q
          }), ie, $xa(sWe, {
            ref: b.context.triggerFocusTargetRef,
            onFocus: X
          })]
        }) : ie;
      }), process.env.NODE_ENV !== "production" && (Hxa.displayName = "PopoverTrigger");
    }
  });
import * as rfp from "./react-runtime/react/esm-index-production.js";
function ZyS() {
  const t = rfp.useContext(Sjr);
  if (t === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: <Popover.Portal> is missing." : N1(45));
  return t;
}
var Sjr,
  sfp = L({
    "PopoverPortalContext.js"() {
      E(), Mk(), Sjr = rfp.createContext(void 0), process.env.NODE_ENV !== "production" && (Sjr.displayName = "PopoverPortalContext");
    }
  });
import * as JyS from "./react-runtime/react/esm-index-production.js";
import { jsx as ofp } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Wxa,
  e1S = L({
    "PopoverPortal.js"() {
      E(), $0t(), sfp(), KUt(), Wxa = JyS.forwardRef(function (e, n) {
        const {
          keepMounted: i = !1,
          ...r
        } = e;
        return j0t().useState("mounted") || i ? ofp(Sjr.Provider, {
          value: i,
          children: ofp(VUt, {
            ref: n,
            ...r
          })
        }) : null;
      }), process.env.NODE_ENV !== "production" && (Wxa.displayName = "PopoverPortal");
    }
  });
import * as afp from "./react-runtime/react/esm-index-production.js";