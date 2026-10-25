function VcS({
  ref: e,
  value: t,
  onValueChange: n,
  onKeyDown: i,
  onBack: r,
  trailing: s,
  placeholder: o = "Search...",
  autoFocus: a = !1,
  "aria-label": c,
  listboxId: l,
  activeDescendantId: u,
  expanded: h = !0
}) {
  return wwr("div", {
    className: "glass-9f619 glass-2lah0s glass-h8yej3 glass-f6zju3 glass-b6dno7",
    children: GcS("div", {
      className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-9f619 glass-h8yej3 glass-170hpbr glass-12oqio5 glass-f6zju3 glass-cnij5n glass-1lfpczk glass-17v7654",
      children: [r !== void 0 ? wwr(rp, {
        "aria-label": "Back",
        frame: "content",
        icon: "arrow-left",
        onClick: r,
        size: "sm",
        tabIndex: -1,
        tone: "tertiary",
        variant: "text"
      }) : null, wwr("input", {
        "aria-label": c ?? o,
        autoComplete: "off",
        autoCorrect: "off",
        autoFocus: a,
        onChange: g => n(g.target.value),
        onKeyDown: i,
        placeholder: o,
        ref: e,
        spellCheck: !1,
        type: "text",
        value: t,
        ...(l !== void 0 ? {
          role: "combobox",
          "aria-haspopup": "listbox",
          "aria-expanded": h,
          "aria-controls": h ? l : void 0,
          "aria-activedescendant": u,
          "aria-autocomplete": "list"
        } : void 0),
        ...tce(kwr.root, jcS.input)
      }), s !== void 0 ? wwr("span", {
        className: "glass-78zum5 glass-6s0dn4 glass-2lah0s",
        children: s
      }) : null]
    })
  });
}
I();
import { useCallback as usm, useEffect as dsm, useImperativeHandle as qcS, useRef as zcS, useState as hsm } from "./react-runtime/react/esm-index-production.js";
I();
import { createContext as KcS, useContext as YcS } from "./react-runtime/react/esm-index-production.js";
function psm(e, t) {
  return `${e}-${t}`;
}
var Jca = KcS("default");
function msm() {
  return YcS(Jca);
}
I(), mi();
var gsm = 9;
function fsm(e, t, n) {
  const i = e ?? (t > 0 ? -1 : n);
  return Math.min(n - 1, Math.max(0, i + t));
}
function vsm({
  event: e,
  itemCount: t,
  selectedIndex: n
}) {
  if (t === 0) return {
    kind: "unhandled"
  };
  const i = p4s(e);
  if (i !== null) return {
    kind: "navigate",
    nextIndex: CSu(n, i, t)
  };
  const {
    key: r,
    shiftKey: s
  } = e;
  switch (r) {
    case "Home":
      return {
        kind: "navigate",
        nextIndex: 0
      };
    case "End":
      return {
        kind: "navigate",
        nextIndex: t - 1
      };
    case "PageDown":
      return {
        kind: "navigate",
        nextIndex: fsm(n, gsm, t)
      };
    case "PageUp":
      return {
        kind: "navigate",
        nextIndex: fsm(n, -gsm, t)
      };
    default:
      break;
  }
  return r === "Enter" || r === "Tab" && !s ? n === null || n < 0 || n >= t ? {
    kind: "unhandled"
  } : {
    kind: "activate",
    index: n
  } : {
    kind: "unhandled"
  };
}
function XcS({
  handleRef: e,
  itemCount: t,
  listHandleRef: n,
  resetKey: i,
  initialSelectedIndex: r = 0,
  listboxId: s,
  onActivateIndex: o
}) {
  const [a, c] = hsm(r),
    l = zcS(a),
    [u, h] = hsm(!1);
  dsm(() => {
    l.current = r, c(r), h(!1);
  }, [r, t, i]), dsm(() => {
    u && a !== null && n?.current?.scrollToIndex(a);
  }, [a, u, n]);
  const p = usm(v => {
      l.current = v, h(!0), c(v);
    }, []),
    g = usm(v => {
      l.current = v, h(!1), c(v);
    }, []);
  qcS(e, () => ({
    onKeyDown: v => {
      const b = vsm({
        event: v,
        itemCount: t,
        selectedIndex: l.current
      });
      return b.kind === "navigate" ? (p(b.nextIndex), !0) : b.kind === "activate" ? (o(b.index), !0) : !1;
    }
  }), [t, o, p]);
  const f = s !== void 0 && a !== null && a >= 0 && a < t ? psm(s, a) : void 0;
  return {
    selectedIndex: a,
    isKeyboardNav: u,
    activeDescendantId: f,
    setSelectedFromPointer: g
  };
}
a_(), I(), mi();
function ela(e) {
  const t = [];
  e.onTogglePin !== void 0 && t.push({
    id: "pin",
    actions: [{
      id: "toggle-pin",
      label: e.isPinned ? "Unpin" : "Pin",
      icon: "pin",
      onSelect: () => e.onTogglePin?.()
    }]
  });
  const n = e.trayRowActions ?? [];
  return n.length > 0 && t.push({
    id: "actions",
    actions: [...n]
  }), t;
}
function ZcS(e) {
  return ela(e).flatMap(t => t.actions);
}
function tla(e) {
  return ZcS(e).find(t => t.runOnModifiedClick && !t.disabled);
}
function _sm(e, t) {
  if ((uX() ? t.metaKey : t.ctrlKey) && t.key === "Enter") {
    const i = tla(e);
    if (i !== void 0) {
      i.onSelect();
      return;
    }
  }
  if (t.key === "Enter" && t.altKey && e.onStickySelect) {
    e.onStickySelect();
    return;
  }
  e.onSelect();
}
C9n(), I(), mi();
import { useLayoutEffect as QcS, useMemo as JcS, useRef as bsm, useState as elS } from "./react-runtime/react/esm-index-production.js";
I();
import { useCallback as ysm, useId as tlS, useImperativeHandle as nlS, useRef as ilS, useState as rlS } from "./react-runtime/react/esm-index-production.js";
I();
import { jsx as slS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useState as nla, useLayoutEffect as Ssm, useEffect as ksm, useMemo as FAt, useRef as wsm, useCallback as Cwr, memo as olS, useImperativeHandle as alS, createElement as Csm } from "./react-runtime/react/esm-index-production.js";
var jVn = typeof window < "u" ? Ssm : ksm;
function Tsm(e) {
  if (e !== void 0) switch (typeof e) {
    case "number":
      return e;
    case "string":
      {
        if (e.endsWith("px")) return parseFloat(e);
        break;
      }
  }
}
function clS({
  box: e,
  defaultHeight: t,
  defaultWidth: n,
  disabled: i,
  element: r,
  mode: s,
  style: o
}) {
  const {
      styleHeight: a,
      styleWidth: c
    } = FAt(() => ({
      styleHeight: Tsm(o?.height),
      styleWidth: Tsm(o?.width)
    }), [o?.height, o?.width]),
    [l, u] = nla({
      height: t,
      width: n
    }),
    h = i || s === "only-height" && a !== void 0 || s === "only-width" && c !== void 0 || a !== void 0 && c !== void 0;
  return jVn(() => {
    if (r === null || h) return;
    const p = new ResizeObserver(g => {
      for (const f of g) {
        const {
          contentRect: v,
          target: b
        } = f;
        r === b && u(y => y.height === v.height && y.width === v.width ? y : {
          height: v.height,
          width: v.width
        });
      }
    });
    return p.observe(r, {
      box: e
    }), () => {
      p?.unobserve(r);
    };
  }, [e, h, r, a, c]), FAt(() => ({
    height: a ?? l.height,
    width: c ?? l.width
  }), [l, a, c]);
}
function llS(e) {
  const t = wsm(() => {
    throw new Error("Cannot call during render.");
  });
  return jVn(() => {
    t.current = e;
  }, [e]), Cwr(n => t.current?.(n), [t]);
}
var stn = null;
function ulS(e = !1) {
  if (stn === null || e) {
    const t = document.createElement("div"),
      n = t.style;
    n.width = "50px", n.height = "50px", n.overflow = "scroll", n.direction = "rtl";
    const i = document.createElement("div"),
      r = i.style;
    return r.width = "100px", r.height = "100px", t.appendChild(i), document.body.appendChild(t), t.scrollLeft > 0 ? stn = "positive-descending" : (t.scrollLeft = 1, t.scrollLeft === 0 ? stn = "negative" : stn = "positive-ascending"), document.body.removeChild(t), stn;
  }
  return stn;
}
function ila({
  containerElement: e,
  direction: t,
  isRtl: n,
  scrollOffset: i
}) {
  if (t === "horizontal" && n) switch (ulS()) {
    case "negative":
      return -i;
    case "positive-descending":
      {
        if (e) {
          const {
            clientWidth: r,
            scrollLeft: s,
            scrollWidth: o
          } = e;
          return o - r - s;
        }
        break;
      }
  }
  return i;
}
function Sat(e, t = "Assertion error") {
  if (!e) throw console.error(t), Error(t);
}
function VVn(e, t) {
  if (e === t) return !0;
  if (!!e != !!t || (Sat(e !== void 0), Sat(t !== void 0), Object.keys(e).length !== Object.keys(t).length)) return !1;
  for (const n in e) if (!Object.is(t[n], e[n])) return !1;
  return !0;
}
function Esm({
  cachedBounds: e,
  itemCount: t,
  itemSize: n
}) {
  if (t === 0) return 0;
  if (typeof n == "number") return t * n;
  {
    const i = e.get(e.size === 0 ? 0 : e.size - 1);
    Sat(i !== void 0, "Unexpected bounds cache miss");
    const r = (i.scrollOffset + i.size) / e.size;
    return t * r;
  }
}
function dlS({
  align: e,
  cachedBounds: t,
  index: n,
  itemCount: i,
  itemSize: r,
  containerScrollOffset: s,
  containerSize: o
}) {
  if (n < 0 || n >= i) throw RangeError(`Invalid index specified: ${n}`, {
    cause: `Index ${n} is not within the range of 0 - ${i - 1}`
  });
  const a = Esm({
      cachedBounds: t,
      itemCount: i,
      itemSize: r
    }),
    c = t.get(n),
    l = Math.max(0, Math.min(a - o, c.scrollOffset)),
    u = Math.max(0, c.scrollOffset - o + c.size);
  switch (e === "smart" && (s >= u && s <= l ? e = "auto" : e = "center"), e) {
    case "start":
      return l;
    case "end":
      return u;
    case "center":
      return c.scrollOffset <= o / 2 ? 0 : c.scrollOffset + c.size / 2 >= a - o / 2 ? a - o : c.scrollOffset + c.size / 2 - o / 2;
    case "auto":
    default:
      return s >= u && s <= l ? s : s < u ? u : l;
  }
}
function Ism({
  cachedBounds: e,
  containerScrollOffset: t,
  containerSize: n,
  itemCount: i,
  overscanCount: r
}) {
  const s = i - 1;
  let o = 0,
    a = -1,
    c = 0,
    l = -1,
    u = 0;
  for (; u < s;) {
    const h = e.get(u);
    if (h.scrollOffset + h.size > t) break;
    u++;
  }
  for (o = u, c = Math.max(0, o - r); u < s;) {
    const h = e.get(u);
    if (h.scrollOffset + h.size >= t + n) break;
    u++;
  }
  return a = Math.min(s, u), l = Math.min(i - 1, a + r), o < 0 && (o = 0, a = -1, c = 0, l = -1), {
    startIndexVisible: o,
    stopIndexVisible: a,
    startIndexOverscan: c,
    stopIndexOverscan: l
  };
}
function hlS({
  itemCount: e,
  itemProps: t,
  itemSize: n
}) {
  const i = new Map();
  return {
    get(r) {
      for (Sat(r < e, `Invalid index ${r}`); i.size - 1 < r;) {
        const o = i.size;
        let a;
        switch (typeof n) {
          case "function":
            {
              a = n(o, t);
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
          const c = i.get(o - 1);
          Sat(c !== void 0, `Unexpected bounds cache miss for index ${r}`), i.set(o, {
            scrollOffset: c.scrollOffset + c.size,
            size: a
          });
        }
      }
      const s = i.get(r);
      return Sat(s !== void 0, `Unexpected bounds cache miss for index ${r}`), s;
    },
    set(r, s) {
      i.set(r, s);
    },
    get size() {
      return i.size;
    }
  };
}
function plS({
  itemCount: e,
  itemProps: t,
  itemSize: n
}) {
  return FAt(() => hlS({
    itemCount: e,
    itemProps: t,
    itemSize: n
  }), [e, t, n]);
}
function mlS({
  containerSize: e,
  itemSize: t
}) {
  let n;
  switch (typeof t) {
    case "string":
      {
        Sat(t.endsWith("%"), `Invalid item size: "${t}"; string values must be percentages (e.g. "100%")`), Sat(e !== void 0, "Container size must be defined if a percentage item size is specified"), n = e * parseInt(t) / 100;
        break;
      }
    default:
      {
        n = t;
        break;
      }
  }
  return n;
}
function glS({
  containerElement: e,
  containerStyle: t,
  defaultContainerSize: n = 0,
  direction: i,
  isRtl: r = !1,
  itemCount: s,
  itemProps: o,
  itemSize: a,
  onResize: c,
  overscanCount: l
}) {
  const [u, h] = nla({
      startIndexVisible: 0,
      startIndexOverscan: 0,
      stopIndexVisible: -1,
      stopIndexOverscan: -1
    }),
    {
      startIndexVisible: p,
      startIndexOverscan: g,
      stopIndexVisible: f,
      stopIndexOverscan: v
    } = {
      startIndexVisible: Math.min(s - 1, u.startIndexVisible),
      startIndexOverscan: Math.min(s - 1, u.startIndexOverscan),
      stopIndexVisible: Math.min(s - 1, u.stopIndexVisible),
      stopIndexOverscan: Math.min(s - 1, u.stopIndexOverscan)
    },
    {
      height: b = n,
      width: y = n
    } = clS({
      defaultHeight: i === "vertical" ? n : void 0,
      defaultWidth: i === "horizontal" ? n : void 0,
      element: e,
      mode: i === "vertical" ? "only-height" : "only-width",
      style: t
    }),
    w = wsm({
      height: 0,
      width: 0
    }),
    E = i === "vertical" ? b : y,
    x = mlS({
      containerSize: E,
      itemSize: a
    });
  Ssm(() => {
    if (typeof c == "function") {
      const F = w.current;
      (F.height !== b || F.width !== y) && (c({
        height: b,
        width: y
      }, {
        ...F
      }), F.height = b, F.width = y);
    }
  }, [b, c, y]);
  const A = plS({
      itemCount: s,
      itemProps: o,
      itemSize: x
    }),
    M = Cwr(F => A.get(F), [A]),
    D = Cwr(() => Esm({
      cachedBounds: A,
      itemCount: s,
      itemSize: x
    }), [A, s, x]),
    L = Cwr(F => {
      const H = ila({
        containerElement: e,
        direction: i,
        isRtl: r,
        scrollOffset: F
      });
      return Ism({
        cachedBounds: A,
        containerScrollOffset: H,
        containerSize: E,
        itemCount: s,
        overscanCount: l
      });
    }, [A, e, E, i, r, s, l]);
  jVn(() => {
    const F = (i === "vertical" ? e?.scrollTop : e?.scrollLeft) ?? 0;
    h(L(F));
  }, [e, i, L]), jVn(() => {
    if (!e) return;
    const F = () => {
      h(H => {
        const {
            scrollLeft: B,
            scrollTop: G
          } = e,
          j = ila({
            containerElement: e,
            direction: i,
            isRtl: r,
            scrollOffset: i === "vertical" ? G : B
          }),
          q = Ism({
            cachedBounds: A,
            containerScrollOffset: j,
            containerSize: E,
            itemCount: s,
            overscanCount: l
          });
        return VVn(q, H) ? H : q;
      });
    };
    return e.addEventListener("scroll", F), () => {
      e.removeEventListener("scroll", F);
    };
  }, [A, e, E, i, s, l]);
  const O = llS(({
    align: F = "auto",
    containerScrollOffset: H,
    index: B
  }) => {
    let G = dlS({
      align: F,
      cachedBounds: A,
      containerScrollOffset: H,
      containerSize: E,
      index: B,
      itemCount: s,
      itemSize: x
    });
    if (e) {
      if (G = ila({
        containerElement: e,
        direction: i,
        isRtl: r,
        scrollOffset: G
      }), typeof e.scrollTo != "function") {
        const j = L(G);
        VVn(u, j) || h(j);
      }
      return G;
    }
  });
  return {
    getCellBounds: M,
    getEstimatedSize: D,
    scrollToIndex: O,
    startIndexOverscan: g,
    startIndexVisible: p,
    stopIndexOverscan: v,
    stopIndexVisible: f
  };
}
function flS(e) {
  return FAt(() => e, Object.values(e));
}
function vlS(e, t) {
  const {
      ariaAttributes: n,
      style: i,
      ...r
    } = e,
    {
      ariaAttributes: s,
      style: o,
      ...a
    } = t;
  return VVn(n, s) && VVn(i, o) && VVn(r, a);
}
function _lS(e) {
  return e != null && typeof e == "object" && "getAverageRowHeight" in e && typeof e.getAverageRowHeight == "function";
}
var blS = "data-react-window-index";
function ylS({
  children: e,
  className: t,
  defaultHeight: n = 0,
  listRef: i,
  onResize: r,
  onRowsRendered: s,
  overscanCount: o = 3,
  rowComponent: a,
  rowCount: c,
  rowHeight: l,
  rowProps: u,
  tagName: h = "div",
  style: p,
  ...g
}) {
  const f = flS(u),
    v = FAt(() => olS(a, vlS), [a]),
    [b, y] = nla(null),
    w = _lS(l),
    E = FAt(() => w ? G => l.getRowHeight(G) ?? l.getAverageRowHeight() : l, [w, l]),
    {
      getCellBounds: x,
      getEstimatedSize: A,
      scrollToIndex: M,
      startIndexOverscan: D,
      startIndexVisible: L,
      stopIndexOverscan: O,
      stopIndexVisible: F
    } = glS({
      containerElement: b,
      containerStyle: p,
      defaultContainerSize: n,
      direction: "vertical",
      itemCount: c,
      itemProps: f,
      itemSize: E,
      onResize: r,
      overscanCount: o
    });
  alS(i, () => ({
    get element() {
      return b;
    },
    scrollToRow({
      align: G = "auto",
      behavior: j = "auto",
      index: q
    }) {
      const z = M({
        align: G,
        containerScrollOffset: b?.scrollTop ?? 0,
        index: q
      });
      typeof b?.scrollTo == "function" && b.scrollTo({
        behavior: j,
        top: z
      });
    }
  }), [b, M]), jVn(() => {
    if (!b) return;
    const G = Array.from(b.children).filter((j, q) => {
      if (j.hasAttribute("aria-hidden")) return !1;
      const z = `${D + q}`;
      return j.setAttribute(blS, z), !0;
    });
    if (w) return l.observeRowElements(G);
  }, [b, w, l, D, O]), ksm(() => {
    D >= 0 && O >= 0 && s && s({
      startIndex: L,
      stopIndex: F
    }, {
      startIndex: D,
      stopIndex: O
    });
  }, [s, D, L, O, F]);
  const H = FAt(() => {
      const G = [];
      if (c > 0) for (let j = D; j <= O; j++) {
        const q = x(j);
        G.push(Csm(v, {
          ...f,
          ariaAttributes: {
            "aria-posinset": j + 1,
            "aria-setsize": c,
            role: "listitem"
          },
          key: j,
          index: j,
          style: {
            position: "absolute",
            left: 0,
            transform: `translateY(${q.scrollOffset}px)`,
            height: w ? void 0 : q.size,
            width: "100%"
          }
        }));
      }
      return G;
    }, [v, x, w, c, f, D, O]),
    B = slS("div", {
      "aria-hidden": !0,
      style: {
        height: A(),
        width: "100%",
        zIndex: -1
      }
    });
  return Csm(h, {
    role: "list",
    ...g,
    className: t,
    ref: y,
    style: {
      position: "relative",
      maxHeight: "100%",
      flexGrow: 1,
      overflowY: "auto",
      ...p
    }
  }, H, e, B);
}
mi(), I(), mi();
import { jsx as DSe, jsxs as Twr, Fragment as SlS } from "./react-runtime/react/esm-jsx-runtime-production.js";
var qVn = {
  row: {
    k1xSpc: "glass-78zum5",
    kGNEyG: "glass-6s0dn4",
    kOIVth: "glass-ehausa",
    kB7OPa: "glass-9f619",
    kzqmXN: "glass-h8yej3",
    k7Eaqz: "glass-euugli",
    kZKoxP: "glass-170hpbr",
    kLKAdn: "glass-f6zju3",
    kGO01o: "glass-cnij5n",
    kE3dHu: "glass-yab65l",
    kpe85a: "glass-1yxiud8",
    kaIpWk: "glass-ur7f20",
    k9WMMc: "glass-dpxx8g",
    kfSwDN: "glass-87ps6o",
    kkrTdU: "glass-1ypdohk",
    kysU6D: "glass-jyslct",
    kWkggS: "glass-jbqb8w",
    kPef9Z: "glass-1ejq31n",
    kSWEuD: "glass-11pwa6s",
    kfdmCh: "glass-1sy0etr",
    k4WBpm: "glass-1b16gh4",
    kMwMTN: "glass-1heor9g",
    kMv6JI: "glass-jb2p0i",
    k3XXqK: "glass-1t137rt",
    kVAEAm: "glass-1n2onr6",
    "--tray-title-color": "glass-vame05",
    "--tray-icon-color": "glass-13yfhdr",
    $$css: !0
  },
  rowHoverable: {
    kWkggS: "glass-jbqb8w glass-a3uojx",
    "--tray-title-color": "glass-vame05 glass-1fspm5e",
    "--tray-icon-color": "glass-13yfhdr glass-1eze8vt",
    $$css: !0
  },
  rowSelected: {
    kWkggS: "glass-56ws3d",
    "--tray-title-color": "glass-hftchz",
    "--tray-icon-color": "glass-1r02dhh",
    $$css: !0
  },
  statusRow: {
    kkrTdU: "glass-t0e3qv",
    "--tray-title-color": "glass-1ssosha",
    $$css: !0
  }
};
function klS({
  ref: e,
  id: t,
  posInSet: n,
  setSize: i,
  selected: r,
  ariaChecked: s,
  ariaDisabled: o,
  hoverEnabled: a = !0,
  onSelect: c,
  onHover: l,
  leading: u,
  title: h,
  badge: p,
  description: g,
  trailing: f,
  element: v = "button",
  rowStyle: b,
  onContextMenu: y
}) {
  const w = msm(),
    E = w === "visual-only",
    x = w === "accessible-only",
    A = typeof p == "string" ? DSe(E7t, {
      size: "sm",
      variant: "accent",
      children: p
    }) : p,
    M = Twr(SlS, {
      children: [u !== void 0 ? DSe("span", {
        "aria-hidden": !0,
        className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-ncpac4 glass-1d74i34 glass-9ridp9",
        children: u
      }) : null, Twr("span", {
        className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-euugli glass-1iyjqo2 glass-s83m0k glass-1r8uery glass-6ikm8r glass-10wlt62",
        children: [Twr("span", {
          className: "glass-78zum5 glass-6s0dn4 glass-1jnr06f glass-s83m0k glass-euugli",
          children: [DSe("span", {
            className: "glass-s83m0k glass-euugli glass-6ikm8r glass-10wlt62 glass-lyipyv glass-uxw1ft glass-j0v4q0",
            children: h
          }), A != null ? DSe("span", {
            className: "glass-3nfvp2 glass-6s0dn4 glass-2lah0s glass-9ridp9",
            children: A
          }) : null]
        }), g != null ? DSe("span", {
          className: "glass-euugli glass-1iyjqo2 glass-s83m0k glass-1r8uery glass-6ikm8r glass-10wlt62 glass-lyipyv glass-uxw1ft glass-4b2ntj",
          children: g
        }) : null]
      }), f != null && !(x && v === "div") ? DSe("span", {
        className: "glass-3nfvp2 glass-6s0dn4 glass-1jnr06f glass-2lah0s glass-1e4uaio",
        children: f
      }) : null]
    }),
    L = {
      ...(E ? {} : {
        id: t,
        "aria-posinset": n,
        "aria-setsize": i,
        "aria-selected": r,
        "aria-checked": s,
        "aria-disabled": o
      }),
      "data-composer-tray-row": !0,
      "data-composer-tray-row-presentation": w === "default" ? void 0 : w,
      onMouseMove: l,
      onContextMenu: y,
      ...tce(kwr.root, qVn.row, a && !r && qVn.rowHoverable, r && qVn.rowSelected, b)
    };
  return v === "div" ? DSe("div", {
    ref: e,
    role: E ? "presentation" : "option",
    tabIndex: E ? void 0 : -1,
    ...L,
    onClick: O => {
      sHf(O) || c(O);
    },
    onKeyDown: O => {
      O.target === O.currentTarget && (O.key === "Enter" || O.key === " ") && (O.preventDefault(), c());
    },
    children: M
  }) : DSe("button", {
    ref: e,
    "aria-hidden": E ? !0 : void 0,
    role: E ? void 0 : "option",
    tabIndex: -1,
    type: "button",
    ...L,
    onClick: c,
    children: M
  });
}
function wlS({
  children: e,
  flush: t = !1
}) {
  return Twr("div", {
    "data-composer-tray-row": !0,
    "data-composer-tray-status-row": !0,
    role: "status",
    ...tce(kwr.root, qVn.row, qVn.statusRow),
    children: [t ? null : DSe("span", {
      "aria-hidden": !0,
      className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-ncpac4 glass-1d74i34 glass-9ridp9"
    }), DSe("span", {
      className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-euugli glass-1iyjqo2 glass-s83m0k glass-1r8uery glass-6ikm8r glass-10wlt62",
      children: DSe("span", {
        className: "glass-78zum5 glass-6s0dn4 glass-1jnr06f glass-s83m0k glass-euugli",
        children: DSe("span", {
          className: "glass-s83m0k glass-euugli glass-6ikm8r glass-10wlt62 glass-lyipyv glass-uxw1ft glass-j0v4q0",
          children: e
        })
      })
    })]
  });
}
import { jsx as mme, jsxs as rla, Fragment as ClS } from "./react-runtime/react/esm-jsx-runtime-production.js";
var sla = 28,
  TlS = 1,
  xsm = sla + TlS,
  Asm = sla,
  Rsm = 8,
  ElS = 280,
  Ewr = 6,
  ola = u4e,
  otn = {
    scroller: {
      kmuXW: "glass-s83m0k",
      kZKoxP: "glass-5yr21d",
      kAzted: "glass-2lwn1j",
      kB7OPa: "glass-9f619",
      kzqmXN: "glass-h8yej3",
      kXHlph: "glass-6ikm8r",
      k5wCbM: "glass-1rohswg",
      kAnDOJ: "glass-6ehuon",
      kOuLrU: "glass-fk6m8",
      $$css: !0
    },
    scrollerWithScrollbar: {
      kzqmXN: "glass-1re7f2s",
      $$css: !0
    },
    scrollbarInsetTop: {
      k87sOh: "glass-1jgjl8u",
      $$css: !0
    },
    scrollbarInsetBottom: {
      krVfgx: "glass-ktve25",
      $$css: !0
    },
    scrollerPadTop: {
      kLKAdn: "glass-uve7l6",
      $$css: !0
    },
    scrollerPadBottom: {
      kGO01o: "glass-1rgtt3y",
      $$css: !0
    }
  };
function IlS({
  rowTop: e,
  rowBottom: t,
  scrollTop: n,
  scrollHeight: i,
  clientHeight: r
}) {
  const s = Math.max(0, i - r),
    o = l => Math.min(Math.max(l, 0), s);
  let a = o(t + ola - r),
    c = o(e - ola);
  return a > c && (a = o(t - r), c = o(e), a > c && (c = a)), Math.min(Math.max(n, a), c);
}
function xlS({
  index: e,
  style: t,
  rows: n,
  renderRow: i,
  activeIndex: r
}) {
  const s = n[e],
    o = e === r,
    a = {
      className: "glass-9f619 glass-78zum5 glass-dt5ytf"
    };
  return rla("div", {
    className: a.className,
    "data-composer-tray-row-slot": !0,
    "data-composer-tray-visual-row": o ? !0 : void 0,
    style: {
      ...t,
      ...a.style
    },
    children: [s !== void 0 ? mme("div", {
      className: "glass-1iyjqo2 glass-s83m0k glass-2lwn1j glass-6ikm8r glass-10wlt62",
      children: mme(Jca.Provider, {
        value: o ? "visual-only" : "default",
        children: i(s.item, e)
      })
    }) : null, s?.dividerAfter ? mme("div", {
      className: "glass-2lah0s glass-f6zju3 glass-cnij5n glass-1lfpczk glass-17v7654",
      children: mme(_Ns, {
        "aria-hidden": "true",
        spacing: "none"
      })
    }) : null]
  });
}
function AlS({
  index: e,
  rows: t,
  renderRow: n,
  rowHeight: i
}) {
  const r = t[e];
  let s = 0;
  for (let a = 0; a < e; a++) s += i(a);
  const o = {
    className: "glass-9f619 glass-78zum5 glass-dt5ytf"
  };
  return mme("div", {
    className: o.className,
    "data-composer-tray-active-row": !0,
    "data-composer-tray-row-slot": !0,
    style: {
      position: "absolute",
      left: 0,
      transform: `translateY(${s}px)`,
      height: i(e),
      width: "100%",
      opacity: 0,
      pointerEvents: "none",
      ...o.style
    },
    children: mme("div", {
      className: "glass-1iyjqo2 glass-s83m0k glass-2lwn1j glass-6ikm8r glass-10wlt62",
      children: mme(Jca.Provider, {
        value: "accessible-only",
        children: n(r.item, e)
      })
    })
  });
}
function RlS({
  model: e,
  renderRow: t,
  handleRef: n,
  id: i,
  maxHeight: r = ElS,
  padTop: s = !0,
  statusText: o,
  statusFlush: a = !1,
  selectedIndex: c = null,
  "aria-label": l
}) {
  const u = tlS(),
    h = i ?? u,
    p = ilS(null),
    [g, f] = rlS(null),
    {
      rows: v,
      dividerCount: b
    } = e,
    y = o !== void 0,
    w = s ? Ewr : 0,
    E = y ? 0 : Ewr,
    {
      hasContentAbove: x,
      hasContentBelow: A,
      maskStyle: M
    } = cuf({
      scroller: g,
      fadeSizePx: ola,
      contentKey: v
    }),
    D = ysm(Z => {
      p.current = Z, f(Z?.element ?? null);
    }, []),
    L = ysm(Z => {
      const X = v[Z];
      return (Z === v.length - 1 ? Asm : xsm) + (X?.dividerAfter ? Rsm : 0);
    }, [v]),
    O = b * Rsm,
    F = v.length > 0 ? (v.length - 1) * xsm + Asm + O : 0,
    H = (s ? Ewr : 0) + Ewr,
    B = Math.max(0, r - H),
    G = F > B || x || A,
    j = Math.min(F, B) + w + E;
  if (nlS(n, () => ({
    scrollToIndex: Z => {
      if (Z < 0 || Z >= v.length) return;
      const X = p.current?.element;
      if (X == null) return;
      let K = w;
      for (let te = 0; te < Z; te++) K += L(te);
      const Q = IlS({
        rowTop: K,
        rowBottom: K + sla,
        scrollTop: X.scrollTop,
        scrollHeight: X.scrollHeight,
        clientHeight: X.clientHeight
      });
      Q !== X.scrollTop && typeof X.scrollTo == "function" && X.scrollTo({
        top: Q,
        behavior: "instant"
      });
    }
  }), [L, v.length, w]), v.length === 0 && o === void 0) return null;
  const q = c !== null && Number.isInteger(c) && c >= 0 && c < v.length ? c : null,
    z = {
      rows: v,
      renderRow: t,
      activeIndex: q
    },
    Y = tce(otn.scroller, G && otn.scrollerWithScrollbar, s && otn.scrollerPadTop, !y && otn.scrollerPadBottom, M);
  return rla("div", {
    "data-composer-tray-list": !0,
    ...{
      0: {
        className: "glass-1n2onr6 glass-78zum5 glass-dt5ytf glass-s83m0k glass-2lwn1j glass-h8yej3"
      },
      2: {
        className: "glass-1n2onr6 glass-78zum5 glass-dt5ytf glass-s83m0k glass-2lwn1j glass-h8yej3 glass-uve7l6"
      },
      1: {
        className: "glass-1n2onr6 glass-78zum5 glass-dt5ytf glass-s83m0k glass-2lwn1j glass-h8yej3 glass-1rgtt3y"
      },
      3: {
        className: "glass-1n2onr6 glass-78zum5 glass-dt5ytf glass-s83m0k glass-2lwn1j glass-h8yej3 glass-uve7l6 glass-1rgtt3y"
      }
    }[!!(v.length === 0 && s) << 1 | !!y << 0],
    children: [v.length > 0 ? rla(ClS, {
      children: [mme(ylS, {
        "aria-label": l,
        className: Y.className,
        "data-fade-bottom": A ? !0 : void 0,
        "data-fade-top": x ? !0 : void 0,
        "data-native-scrollbar": "none",
        defaultHeight: j,
        id: h,
        listRef: D,
        overscanCount: 5,
        role: "listbox",
        rowComponent: xlS,
        rowCount: v.length,
        rowHeight: L,
        rowProps: z,
        style: {
          ...Y.style,
          maxHeight: j
        },
        children: q !== null ? mme(AlS, {
          index: q,
          renderRow: t,
          rowHeight: L,
          rows: v
        }) : null
      }), mme(e6v, {
        contentKey: v,
        scroller: g,
        style: [s && otn.scrollbarInsetTop, !y && otn.scrollbarInsetBottom]
      })]
    }) : mme("div", {
      "aria-label": l,
      id: h,
      role: "listbox"
    }), o !== void 0 ? mme("div", {
      ...{
        0: {},
        1: {
          className: "glass-4p5aij"
        }
      }[(v.length > 0) << 0],
      children: mme(wlS, {
        flush: a,
        children: o
      })
    }) : null]
  });
}
I(), I();
var zVn = {};
rc(zVn, {
  Arrow: () => ucm,
  Backdrop: () => dcm,
  Close: () => mcm,
  Description: () => pcm,
  Handle: () => bcm,
  Popup: () => lcm,
  Portal: () => Bam,
  Positioner: () => scm,
  Root: () => dmS,
  Title: () => hcm,
  Trigger: () => Nam,
  Viewport: () => _cm,
  createHandle: () => IgS
}), I(), I();
import * as ala from "./react-runtime/react/esm-index-production.js";
I();
import * as MlS from "./react-runtime/react/esm-index-production.js";
I();
import * as DlS from "./react-runtime/react/esm-index-production.js";
var Msm = {};
function BOe(e, t) {
  const n = DlS.useRef(Msm);
  return n.current === Msm && (n.current = e(t)), n;
}
var cla = [],
  lla = void 0;
function PlS() {
  return lla;
}
function LlS(e) {
  cla.push(e);
}
function Dsm(e) {
  const t = (n, i) => {
    const r = BOe(OlS).current;
    let s;
    try {
      lla = r;
      for (const o of cla) o.before(r);
      s = e(n, i);
      for (const o of cla) o.after(r);
      r.didInitialize = !0;
    } finally {
      lla = void 0;
    }
    return s;
  };
  return t.displayName = e.displayName || e.name, t;
}
function NlS(e) {
  return MlS.forwardRef(Dsm(e));
}
function OlS() {
  return {
    didInitialize: !1
  };
}
I(), I(), I();
import * as FlS from "./react-runtime/react/esm-index-production.js";
I();
function KWe() {}
var BlS = Object.freeze([]),
  IQ = Object.freeze({});
function ula(e) {
  FlS.useEffect(e, BlS);
}
var KVn = 0,
  YWe = class geg {
    static create() {
      return new geg();
    }
    currentId = KVn;
    start(t, n) {
      this.clear(), this.currentId = setTimeout(() => {
        this.currentId = KVn, n();
      }, t);
    }
    isStarted() {
      return this.currentId !== KVn;
    }
    clear = () => {
      this.currentId !== KVn && (clearTimeout(this.currentId), this.currentId = KVn);
    };
    disposeEffect = () => this.clear;
  };
function atn() {
  const e = BOe(YWe.create).current;
  return ula(e.disposeEffect), e;
}
I();
import * as UlS from "./react-runtime/react/esm-index-production.js";
var $lS = () => {},
  nk = typeof document < "u" ? UlS.useLayoutEffect : $lS;
I(), I(), I();
var PSe = {};
rc(PSe, {
  engine: () => Bsm,
  env: () => $sm,
  mediaQuery: () => Hsm,
  os: () => Psm,
  screenReader: () => Usm
}), I();
var Psm = {};
rc(Psm, {
  android: () => Nsm,
  apple: () => Fsm,
  ios: () => dla,
  linux: () => qlS,
  mac: () => Osm,
  windows: () => VlS
}), I(), I();
function HlS() {
  if (typeof navigator > "u") return {
    userAgent: "",
    platform: "",
    maxTouchPoints: 0
  };
  if (process.env.NODE_ENV !== "production") {
    const e = navigator.userAgentData;
    if (e && Array.isArray(e.brands)) return {
      userAgent: e.brands.map(({
        brand: t,
        version: n
      }) => `${t}/${n}`).join(" "),
      platform: e.platform ?? navigator.platform ?? "",
      maxTouchPoints: navigator.maxTouchPoints ?? 0
    };
  }
  return {
    userAgent: navigator.userAgent,
    platform: navigator.platform ?? "",
    maxTouchPoints: navigator.maxTouchPoints ?? 0
  };
}
var {
    userAgent: WlS,
    platform: GlS,
    maxTouchPoints: jlS
  } = HlS(),
  Iwr = WlS.toLowerCase(),
  ctn = GlS.toLowerCase(),
  dla = /^i(os$|p)/.test(ctn) || ctn === "macintel" && jlS > 1,
  Lsm = "android",
  Nsm = ctn === Lsm || Iwr.includes(Lsm),
  Osm = !dla && ctn.startsWith("mac"),
  VlS = ctn.startsWith("win"),
  qlS = !Nsm && /^(linux|chrome os)/.test(ctn),
  Fsm = Osm || dla,
  Bsm = {};
rc(Bsm, {
  blink: () => KlS,
  gecko: () => zlS,
  webkit: () => hla
}), I();
var hla = typeof CSS < "u" && !!CSS.supports?.("-webkit-backdrop-filter:none"),
  zlS = !hla && Iwr.includes("firefox"),
  KlS = !hla && Iwr.includes("chrom"),
  Usm = {};
rc(Usm, {
  voiceOver: () => YlS
}), I();
var YlS = Fsm,
  $sm = {};
rc($sm, {
  jsdom: () => XlS
}), I();
var XlS = /jsdom|happydom/.test(Iwr),
  Hsm = {};
rc(Hsm, {
  iOS: () => ZlS
}), I();
var ZlS = "@supports (-webkit-touch-callout: none)";
function QlS(e) {
  e.preventDefault(), e.stopPropagation();
}
function JlS(e) {
  return "nativeEvent" in e;
}
function Wsm(e) {
  return e.pointerType === "" && e.isTrusted ? !0 : PSe.os.android && e.pointerType ? e.type === "click" && e.buttons === 1 : e.detail === 0 && !e.pointerType;
}
function Gsm(e) {
  return PSe.env.jsdom ? !1 : !PSe.os.android && e.width === 0 && e.height === 0 || PSe.os.android && e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "mouse" || e.width < 1 && e.height < 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "touch";
}
function ltn(e, t) {
  const n = ["mouse", "pen"];
  return t || n.push("", void 0), n.includes(e);
}
function euS(e) {
  const t = e.type;
  return t === "click" || t === "mousedown" || t === "keydown" || t === "keyup";
}
I(), I();
function xwr() {
  return typeof window < "u";
}
function Kz(e) {
  return pla(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function V4(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function XWe(e) {
  var t;
  return (t = (pla(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function pla(e) {
  return xwr() ? e instanceof Node || e instanceof V4(e).Node : !1;
}
function jA(e) {
  return xwr() ? e instanceof Element || e instanceof V4(e).Element : !1;
}
function QF(e) {
  return xwr() ? e instanceof HTMLElement || e instanceof V4(e).HTMLElement : !1;
}
function utn(e) {
  return !xwr() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof V4(e).ShadowRoot;
}
function YVn(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: i,
    display: r
  } = sce(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + i + n) && r !== "inline" && r !== "contents";
}
function tuS(e) {
  return /^(table|td|th)$/.test(Kz(e));
}
function Awr(e) {
  try {
    if (e.matches(":popover-open")) return !0;
  } catch {}
  try {
    return e.matches(":modal");
  } catch {
    return !1;
  }
}
var nuS = /transform|translate|scale|rotate|perspective|filter/,
  iuS = /paint|layout|strict|content/,
  BAt = e => !!e && e !== "none",
  mla;
function gla(e) {
  const t = jA(e) ? sce(e) : e;
  return BAt(t.transform) || BAt(t.translate) || BAt(t.scale) || BAt(t.rotate) || BAt(t.perspective) || !fla() && (BAt(t.backdropFilter) || BAt(t.filter)) || nuS.test(t.willChange || "") || iuS.test(t.contain || "");
}
function ruS(e) {
  let t = wat(e);
  for (; QF(t) && !kat(t);) {
    if (gla(t)) return t;
    if (Awr(t)) return null;
    t = wat(t);
  }
  return null;
}
function fla() {
  return mla == null && (mla = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), mla;
}
function kat(e) {
  return /^(html|body|#document)$/.test(Kz(e));
}
function sce(e) {
  return V4(e).getComputedStyle(e);
}
function Rwr(e) {
  return jA(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}