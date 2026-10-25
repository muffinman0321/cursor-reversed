function CTs(t) {
  const e = ZNn(t);
  return mDe(() => {
    e.current = t;
  }), wTs(function () {
    for (var n = arguments.length, i = new Array(n), r = 0; r < n; r++) i[r] = arguments[r];
    return e.current == null ? void 0 : e.current(...i);
  }, []);
}
function kW0() {
  const t = ZNn(null),
    e = wTs((i, r) => {
      t.current = setInterval(i, r);
    }, []),
    n = wTs(() => {
      t.current !== null && (clearInterval(t.current), t.current = null);
    }, []);
  return [e, n];
}
function UOi(t, e) {
  e === void 0 && (e = [t]);
  const n = ZNn(t);
  return mDe(() => {
    n.current !== t && (n.current = t);
  }, e), n;
}
function jOi(t, e) {
  const n = ZNn();
  return R7l(() => {
    const i = t(n.current);
    return n.current = i, i;
  }, [...e]);
}
function TTs(t) {
  const e = CTs(t),
    n = ZNn(null),
    i = wTs(r => {
      r !== n.current && e?.(r, n.current), n.current = r;
    }, []);
  return [n, i];
}
function ETs(t) {
  const e = ZNn();
  return xGg(() => {
    e.current = t;
  }, [t]), e.current;
}
function $Oi(t, e) {
  return R7l(() => {
    if (e) return e;
    const n = xTs[t] == null ? 0 : xTs[t] + 1;
    return xTs[t] = n, t + "-" + n;
  }, [t, e]);
}
function RGg(t) {
  return function (e) {
    for (var n = arguments.length, i = new Array(n > 1 ? n - 1 : 0), r = 1; r < n; r++) i[r - 1] = arguments[r];
    return i.reduce((s, o) => {
      const a = Object.entries(o);
      for (const [l, c] of a) {
        const u = s[l];
        u != null && (s[l] = u + t * c);
      }
      return s;
    }, {
      ...e
    });
  };
}
function wW0(t) {
  return "clientX" in t && "clientY" in t;
}
function ITs(t) {
  if (!t) return !1;
  const {
    KeyboardEvent: e
  } = wme(t.target);
  return e && t instanceof e;
}
function CW0(t) {
  if (!t) return !1;
  const {
    TouchEvent: e
  } = wme(t.target);
  return e && t instanceof e;
}
function tLn(t) {
  if (CW0(t)) {
    if (t.touches && t.touches.length) {
      const {
        clientX: e,
        clientY: n
      } = t.touches[0];
      return {
        x: e,
        y: n
      };
    } else if (t.changedTouches && t.changedTouches.length) {
      const {
        clientX: e,
        clientY: n
      } = t.changedTouches[0];
      return {
        x: e,
        y: n
      };
    }
  }
  return wW0(t) ? {
    x: t.clientX,
    y: t.clientY
  } : null;
}
function TW0(t) {
  return t.matches(D7l) ? t : t.querySelector(D7l);
}
var HOi,
  mDe,
  xTs,
  wZt,
  WOi,
  gut,
  D7l,
  GOi = L({
    "utilities.esm.js"() {
      E(), HOi = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u", mDe = HOi ? yW0 : xGg, xTs = {}, wZt = RGg(1), WOi = RGg(-1), gut = Object.freeze({
        Translate: {
          toString(t) {
            if (!t) return;
            const {
              x: e,
              y: n
            } = t;
            return "translate3d(" + (e ? Math.round(e) : 0) + "px, " + (n ? Math.round(n) : 0) + "px, 0)";
          }
        },
        Scale: {
          toString(t) {
            if (!t) return;
            const {
              scaleX: e,
              scaleY: n
            } = t;
            return "scaleX(" + e + ") scaleY(" + n + ")";
          }
        },
        Transform: {
          toString(t) {
            if (t) return [gut.Translate.toString(t), gut.Scale.toString(t)].join(" ");
          }
        },
        Transition: {
          toString(t) {
            let {
              property: e,
              duration: n,
              easing: i
            } = t;
            return e + " " + n + "ms " + i;
          }
        }
      }), D7l = "a,frame,iframe,input:not([type=hidden]):not(:disabled),select:not(:disabled),textarea:not(:disabled),button:not(:disabled),*[tabindex]";
    }
  });
import PGg, { useState as EW0, useCallback as IW0 } from "./react-runtime/react/esm-index-production.js";
function xW0(t) {
  let {
    id: e,
    value: n
  } = t;
  return PGg.createElement("div", {
    id: e,
    style: MGg
  }, n);
}
function AW0(t) {
  let {
    id: e,
    announcement: n,
    ariaLiveType: i = "assertive"
  } = t;
  const r = {
    position: "fixed",
    top: 0,
    left: 0,
    width: 1,
    height: 1,
    margin: -1,
    border: 0,
    padding: 0,
    overflow: "hidden",
    clip: "rect(0 0 0 0)",
    clipPath: "inset(100%)",
    whiteSpace: "nowrap"
  };
  return PGg.createElement("div", {
    id: e,
    style: r,
    role: "status",
    "aria-live": i,
    "aria-atomic": !0
  }, n);
}
function RW0() {
  const [t, e] = EW0("");
  return {
    announce: IW0(i => {
      i != null && e(i);
    }, []),
    announcement: t
  };
}
var MGg,
  PW0 = L({
    "accessibility.esm.js"() {
      E(), MGg = {
        display: "none"
      };
    }
  });
import WX, { createContext as qOi, useContext as CZt, useEffect as YV, useState as qTe, useCallback as bBe, useMemo as XV, useRef as Xie, memo as MW0, useReducer as DW0, cloneElement as NW0, forwardRef as LW0 } from "./react-runtime/react/esm-index-production.js";
import { createPortal as OW0, unstable_batchedUpdates as ATs } from "./react-runtime/react-dom/esm-index-production.js";
function TZt(t) {
  const e = CZt($7l);
  YV(() => {
    if (!e) throw new Error("useDndMonitor must be used within a children of <DndContext>");
    return e(t);
  }, [t, e]);
}
function FW0() {
  const [t] = qTe(() => new Set()),
    e = bBe(i => (t.add(i), () => t.delete(i)), [t]);
  return [bBe(i => {
    let {
      type: r,
      event: s
    } = i;
    t.forEach(o => {
      var a;
      return (a = o[r]) == null ? void 0 : a.call(o, s);
    });
  }, [t]), e];
}
function BW0(t) {
  let {
    announcements: e = nqg,
    container: n,
    hiddenTextDescribedById: i,
    screenReaderInstructions: r = tqg
  } = t;
  const {
      announce: s,
      announcement: o
    } = RW0(),
    a = $Oi("DndLiveRegion"),
    [l, c] = qTe(!1);
  if (YV(() => {
    c(!0);
  }, []), TZt(XV(() => ({
    onDragStart(d) {
      let {
        active: h
      } = d;
      s(e.onDragStart({
        active: h
      }));
    },
    onDragMove(d) {
      let {
        active: h,
        over: p
      } = d;
      e.onDragMove && s(e.onDragMove({
        active: h,
        over: p
      }));
    },
    onDragOver(d) {
      let {
        active: h,
        over: p
      } = d;
      s(e.onDragOver({
        active: h,
        over: p
      }));
    },
    onDragEnd(d) {
      let {
        active: h,
        over: p
      } = d;
      s(e.onDragEnd({
        active: h,
        over: p
      }));
    },
    onDragCancel(d) {
      let {
        active: h,
        over: p
      } = d;
      s(e.onDragCancel({
        active: h,
        over: p
      }));
    }
  }), [s, e])), !l) return null;
  const u = WX.createElement(WX.Fragment, null, WX.createElement(xW0, {
    id: i,
    value: r.draggable
  }), WX.createElement(AW0, {
    id: a,
    announcement: o
  }));
  return n ? OW0(u, n) : u;
}
function RTs() {}
function N7l(t, e) {
  return XV(() => ({
    sensor: t,
    options: e ?? {}
  }), [t, e]);
}
function L7l() {
  for (var t = arguments.length, e = new Array(t), n = 0; n < t; n++) e[n] = arguments[n];
  return XV(() => [...e].filter(i => i != null), [...e]);
}
function DGg(t, e) {
  return Math.sqrt(Math.pow(t.x - e.x, 2) + Math.pow(t.y - e.y, 2));
}
function UW0(t, e) {
  const n = tLn(t);
  if (!n) return "0 0";
  const i = {
    x: (n.x - e.left) / e.width * 100,
    y: (n.y - e.top) / e.height * 100
  };
  return i.x + "% " + i.y + "%";
}
function NGg(t, e) {
  let {
      data: {
        value: n
      }
    } = t,
    {
      data: {
        value: i
      }
    } = e;
  return n - i;
}
function jW0(t, e) {
  let {
      data: {
        value: n
      }
    } = t,
    {
      data: {
        value: i
      }
    } = e;
  return i - n;
}
function $W0(t) {
  let {
    left: e,
    top: n,
    height: i,
    width: r
  } = t;
  return [{
    x: e,
    y: n
  }, {
    x: e + r,
    y: n
  }, {
    x: e,
    y: n + i
  }, {
    x: e + r,
    y: n + i
  }];
}
function HW0(t, e) {
  if (!t || t.length === 0) return null;
  const [n] = t;
  return e ? n[e] : n;
}
function LGg(t, e, n) {
  return e === void 0 && (e = t.left), n === void 0 && (n = t.top), {
    x: e + t.width * .5,
    y: n + t.height * .5
  };
}
function WW0(t, e) {
  const n = Math.max(e.top, t.top),
    i = Math.max(e.left, t.left),
    r = Math.min(e.left + e.width, t.left + t.width),
    s = Math.min(e.top + e.height, t.top + t.height),
    o = r - i,
    a = s - n;
  if (i < r && n < s) {
    const l = e.width * e.height,
      c = t.width * t.height,
      u = o * a,
      d = u / (l + c - u);
    return Number(d.toFixed(4));
  }
  return 0;
}
function GW0(t, e) {
  const {
    top: n,
    left: i,
    bottom: r,
    right: s
  } = e;
  return n <= t.y && t.y <= r && i <= t.x && t.x <= s;
}
function qW0(t, e, n) {
  return {
    ...t,
    scaleX: e && n ? e.width / n.width : 1,
    scaleY: e && n ? e.height / n.height : 1
  };
}
function OGg(t, e) {
  return t && e ? {
    x: t.left - e.left,
    y: t.top - e.top
  } : fDe;
}
function zW0(t) {
  return function (n) {
    for (var i = arguments.length, r = new Array(i > 1 ? i - 1 : 0), s = 1; s < i; s++) r[s - 1] = arguments[s];
    return r.reduce((o, a) => ({
      ...o,
      top: o.top + t * a.y,
      bottom: o.bottom + t * a.y,
      left: o.left + t * a.x,
      right: o.right + t * a.x
    }), {
      ...n
    });
  };
}
function FGg(t) {
  if (t.startsWith("matrix3d(")) {
    const e = t.slice(9, -1).split(/, /);
    return {
      x: +e[12],
      y: +e[13],
      scaleX: +e[0],
      scaleY: +e[5]
    };
  } else if (t.startsWith("matrix(")) {
    const e = t.slice(7, -1).split(/, /);
    return {
      x: +e[4],
      y: +e[5],
      scaleX: +e[0],
      scaleY: +e[3]
    };
  }
  return null;
}
function VW0(t, e, n) {
  const i = FGg(e);
  if (!i) return t;
  const {
      scaleX: r,
      scaleY: s,
      x: o,
      y: a
    } = i,
    l = t.left - o - (1 - r) * parseFloat(n),
    c = t.top - a - (1 - s) * parseFloat(n.slice(n.indexOf(" ") + 1)),
    u = r ? t.width / r : t.width,
    d = s ? t.height / s : t.height;
  return {
    width: u,
    height: d,
    top: c,
    right: l + u,
    bottom: c + d,
    left: l
  };
}
function nLn(t, e) {
  e === void 0 && (e = sqg);
  let n = t.getBoundingClientRect();
  if (e.ignoreTransform) {
    const {
      transform: c,
      transformOrigin: u
    } = wme(t).getComputedStyle(t);
    c && (n = VW0(n, c, u));
  }
  const {
    top: i,
    left: r,
    width: s,
    height: o,
    bottom: a,
    right: l
  } = n;
  return {
    top: i,
    left: r,
    width: s,
    height: o,
    bottom: a,
    right: l
  };
}
function BGg(t) {
  return nLn(t, {
    ignoreTransform: !0
  });
}
function KW0(t) {
  const e = t.innerWidth,
    n = t.innerHeight;
  return {
    top: 0,
    left: 0,
    right: e,
    bottom: n,
    width: e,
    height: n
  };
}
function YW0(t, e) {
  return e === void 0 && (e = wme(t).getComputedStyle(t)), e.position === "fixed";
}
function XW0(t, e) {
  e === void 0 && (e = wme(t).getComputedStyle(t));
  const n = /(auto|scroll|overlay)/;
  return ["overflow", "overflowX", "overflowY"].some(r => {
    const s = e[r];
    return typeof s == "string" ? n.test(s) : !1;
  });
}
function O7l(t, e) {
  const n = [];
  function i(r) {
    if (e != null && n.length >= e || !r) return n;
    if (M7l(r) && r.scrollingElement != null && !n.includes(r.scrollingElement)) return n.push(r.scrollingElement), n;
    if (!BOi(r) || AGg(r) || n.includes(r)) return n;
    const s = wme(t).getComputedStyle(r);
    return r !== t && XW0(r, s) && n.push(r), YW0(r, s) ? n : i(r.parentNode);
  }
  return t ? i(t) : n;
}
function UGg(t) {
  const [e] = O7l(t, 1);
  return e ?? null;
}
function F7l(t) {
  return !HOi || !t ? null : JNn(t) ? t : P7l(t) ? M7l(t) || t === eLn(t).scrollingElement ? window : BOi(t) ? t : null : null;
}
function jGg(t) {
  return JNn(t) ? t.scrollX : t.scrollLeft;
}
function $Gg(t) {
  return JNn(t) ? t.scrollY : t.scrollTop;
}
function B7l(t) {
  return {
    x: jGg(t),
    y: $Gg(t)
  };
}
function HGg(t) {
  return !HOi || !t ? !1 : t === document.scrollingElement;
}
function WGg(t) {
  const e = {
      x: 0,
      y: 0
    },
    n = HGg(t) ? {
      height: window.innerHeight,
      width: window.innerWidth
    } : {
      height: t.clientHeight,
      width: t.clientWidth
    },
    i = {
      x: t.scrollWidth - n.width,
      y: t.scrollHeight - n.height
    },
    r = t.scrollTop <= e.y,
    s = t.scrollLeft <= e.x,
    o = t.scrollTop >= i.y,
    a = t.scrollLeft >= i.x;
  return {
    isTop: r,
    isLeft: s,
    isBottom: o,
    isRight: a,
    maxScroll: i,
    minScroll: e
  };
}
function QW0(t, e, n, i, r) {
  let {
    top: s,
    left: o,
    right: a,
    bottom: l
  } = n;
  i === void 0 && (i = 10), r === void 0 && (r = oqg);
  const {
      isTop: c,
      isBottom: u,
      isLeft: d,
      isRight: h
    } = WGg(t),
    p = {
      x: 0,
      y: 0
    },
    f = {
      x: 0,
      y: 0
    },
    g = {
      height: e.height * r.y,
      width: e.width * r.x
    };
  return !c && s <= e.top + g.height ? (p.y = tee.Backward, f.y = i * Math.abs((e.top + g.height - s) / g.height)) : !u && l >= e.bottom - g.height && (p.y = tee.Forward, f.y = i * Math.abs((e.bottom - g.height - l) / g.height)), !h && a >= e.right - g.width ? (p.x = tee.Forward, f.x = i * Math.abs((e.right - g.width - a) / g.width)) : !d && o <= e.left + g.width && (p.x = tee.Backward, f.x = i * Math.abs((e.left + g.width - o) / g.width)), {
    direction: p,
    speed: f
  };
}
function ZW0(t) {
  if (t === document.scrollingElement) {
    const {
      innerWidth: s,
      innerHeight: o
    } = window;
    return {
      top: 0,
      left: 0,
      right: s,
      bottom: o,
      width: s,
      height: o
    };
  }
  const {
    top: e,
    left: n,
    right: i,
    bottom: r
  } = t.getBoundingClientRect();
  return {
    top: e,
    left: n,
    right: i,
    bottom: r,
    width: t.clientWidth,
    height: t.clientHeight
  };
}
function GGg(t) {
  return t.reduce((e, n) => wZt(e, B7l(n)), fDe);
}
function JW0(t) {
  return t.reduce((e, n) => e + jGg(n), 0);
}
function eG0(t) {
  return t.reduce((e, n) => e + $Gg(n), 0);
}
function qGg(t, e) {
  if (e === void 0 && (e = nLn), !t) return;
  const {
    top: n,
    left: i,
    bottom: r,
    right: s
  } = e(t);
  UGg(t) && (r <= 0 || s <= 0 || n >= window.innerHeight || i >= window.innerWidth) && t.scrollIntoView({
    block: "center",
    inline: "center"
  });
}
function tG0(t) {
  const {
    EventTarget: e
  } = wme(t);
  return t instanceof e ? t : eLn(t);
}
function U7l(t, e) {
  const n = Math.abs(t.x),
    i = Math.abs(t.y);
  return typeof e == "number" ? Math.sqrt(n ** 2 + i ** 2) > e : "x" in e && "y" in e ? n > e.x && i > e.y : "x" in e ? n > e.x : "y" in e ? i > e.y : !1;
}
function zGg(t) {
  t.preventDefault();
}
function nG0(t) {
  t.stopPropagation();
}
function VGg(t) {
  return !!(t && "distance" in t);
}
function KGg(t) {
  return !!(t && "delay" in t);
}
function iG0(t) {
  let {
    acceleration: e,
    activator: n = VOi.Pointer,
    canScroll: i,
    draggingRect: r,
    enabled: s,
    interval: o = 5,
    order: a = LTs.TreeOrder,
    pointerCoordinates: l,
    scrollableAncestors: c,
    scrollableAncestorRects: u,
    delta: d,
    threshold: h
  } = t;
  const p = rG0({
      delta: d,
      disabled: !s
    }),
    [f, g] = kW0(),
    _ = Xie({
      x: 0,
      y: 0
    }),
    b = Xie({
      x: 0,
      y: 0
    }),
    y = XV(() => {
      switch (n) {
        case VOi.Pointer:
          return l ? {
            top: l.y,
            bottom: l.y,
            left: l.x,
            right: l.x
          } : null;
        case VOi.DraggableRect:
          return r;
      }
    }, [n, r, l]),
    S = Xie(null),
    k = bBe(() => {
      const T = S.current;
      if (!T) return;
      const I = _.current.x * b.current.x,
        A = _.current.y * b.current.y;
      T.scrollBy(I, A);
    }, []),
    w = XV(() => a === LTs.TreeOrder ? [...c].reverse() : c, [a, c]);
  YV(() => {
    if (!s || !c.length || !y) {
      g();
      return;
    }
    for (const T of w) {
      if (i?.(T) === !1) continue;
      const I = c.indexOf(T),
        A = u[I];
      if (!A) continue;
      const {
        direction: P,
        speed: M
      } = QW0(T, A, y, e, h);
      for (const N of ["x", "y"]) p[N][P[N]] || (M[N] = 0, P[N] = 0);
      if (M.x > 0 || M.y > 0) {
        g(), S.current = T, f(k, o), _.current = M, b.current = P;
        return;
      }
    }
    _.current = {
      x: 0,
      y: 0
    }, b.current = {
      x: 0,
      y: 0
    }, g();
  }, [e, k, i, g, s, o, JSON.stringify(y), JSON.stringify(p), f, c, w, u, JSON.stringify(h)]);
}
function rG0(t) {
  let {
    delta: e,
    disabled: n
  } = t;
  const i = ETs(e);
  return jOi(r => {
    if (n || !i || !r) return pqg;
    const s = {
      x: Math.sign(e.x - i.x),
      y: Math.sign(e.y - i.y)
    };
    return {
      x: {
        [tee.Backward]: r.x[tee.Backward] || s.x === -1,
        [tee.Forward]: r.x[tee.Forward] || s.x === 1
      },
      y: {
        [tee.Backward]: r.y[tee.Backward] || s.y === -1,
        [tee.Forward]: r.y[tee.Forward] || s.y === 1
      }
    };
  }, [n, e, i]);
}
function sG0(t, e) {
  const n = e != null ? t.get(e) : void 0,
    i = n ? n.node.current : null;
  return jOi(r => {
    var s;
    return e == null ? null : (s = i ?? r) != null ? s : null;
  }, [i, e]);
}
function oG0(t, e) {
  return XV(() => t.reduce((n, i) => {
    const {
        sensor: r
      } = i,
      s = r.activators.map(o => ({
        eventName: o.eventName,
        handler: e(o.handler, i)
      }));
    return [...n, ...s];
  }, []), [t, e]);
}
function aG0(t, e) {
  let {
    dragging: n,
    dependencies: i,
    config: r
  } = e;
  const [s, o] = qTe(null),
    {
      frequency: a,
      measure: l,
      strategy: c
    } = r,
    u = Xie(t),
    d = _(),
    h = UOi(d),
    p = bBe(function (b) {
      b === void 0 && (b = []), !h.current && o(y => y === null ? b : y.concat(b.filter(S => !y.includes(S))));
    }, [h]),
    f = Xie(null),
    g = jOi(b => {
      if (d && !n) return z7l;
      if (!b || b === z7l || u.current !== t || s != null) {
        const y = new Map();
        for (let S of t) {
          if (!S) continue;
          if (s && s.length > 0 && !s.includes(S.id) && S.rect.current) {
            y.set(S.id, S.rect.current);
            continue;
          }
          const k = S.node.current,
            w = k ? new MTs(l(k), k) : null;
          S.rect.current = w, w && y.set(S.id, w);
        }
        return y;
      }
      return b;
    }, [t, s, n, d, l]);
  return YV(() => {
    u.current = t;
  }, [t]), YV(() => {
    d || p();
  }, [n, d]), YV(() => {
    s && s.length > 0 && o(null);
  }, [JSON.stringify(s)]), YV(() => {
    d || typeof a != "number" || f.current !== null || (f.current = setTimeout(() => {
      p(), f.current = null;
    }, a));
  }, [a, d, p, ...i]), {
    droppableRects: g,
    measureDroppableContainers: p,
    measuringScheduled: s != null
  };
  function _() {
    switch (c) {
      case KOi.Always:
        return !1;
      case KOi.BeforeDragging:
        return n;
      default:
        return !n;
    }
  }
}
function j7l(t, e) {
  return jOi(n => t ? n || (typeof e == "function" ? e(t) : t) : null, [e, t]);
}
function lG0(t, e) {
  return j7l(t, e);
}
function cG0(t) {
  let {
    callback: e,
    disabled: n
  } = t;
  const i = CTs(e),
    r = XV(() => {
      if (n || typeof window > "u" || typeof window.MutationObserver > "u") return;
      const {
        MutationObserver: s
      } = window;
      return new s(i);
    }, [i, n]);
  return YV(() => () => r?.disconnect(), [r]), r;
}
function PTs(t) {
  let {
    callback: e,
    disabled: n
  } = t;
  const i = CTs(e),
    r = XV(() => {
      if (n || typeof window > "u" || typeof window.ResizeObserver > "u") return;
      const {
        ResizeObserver: s
      } = window;
      return new s(i);
    }, [n]);
  return YV(() => () => r?.disconnect(), [r]), r;
}
function uG0(t) {
  return new MTs(nLn(t), t);
}
function YGg(t, e, n) {
  e === void 0 && (e = uG0);
  const [i, r] = qTe(null);
  function s() {
    r(l => {
      if (!t) return null;
      if (t.isConnected === !1) {
        var c;
        return (c = l ?? n) != null ? c : null;
      }
      const u = e(t);
      return JSON.stringify(l) === JSON.stringify(u) ? l : u;
    });
  }
  const o = cG0({
      callback(l) {
        if (t) for (const c of l) {
          const {
            type: u,
            target: d
          } = c;
          if (u === "childList" && d instanceof HTMLElement && d.contains(t)) {
            s();
            break;
          }
        }
      }
    }),
    a = PTs({
      callback: s
    });
  return mDe(() => {
    s(), t ? (a?.observe(t), o?.observe(document.body, {
      childList: !0,
      subtree: !0
    })) : (a?.disconnect(), o?.disconnect());
  }, [t]), i;
}
function dG0(t) {
  const e = j7l(t);
  return OGg(t, e);
}
function hG0(t) {
  const e = Xie(t),
    n = jOi(i => t ? i && i !== V7l && t && e.current && t.parentNode === e.current.parentNode ? i : O7l(t) : V7l, [t]);
  return YV(() => {
    e.current = t;
  }, [t]), n;
}
function pG0(t) {
  const [e, n] = qTe(null),
    i = Xie(t),
    r = bBe(s => {
      const o = F7l(s.target);
      o && n(a => a ? (a.set(o, B7l(o)), new Map(a)) : null);
    }, []);
  return YV(() => {
    const s = i.current;
    if (t !== s) {
      o(s);
      const a = t.map(l => {
        const c = F7l(l);
        return c ? (c.addEventListener("scroll", r, {
          passive: !0
        }), [c, B7l(c)]) : null;
      }).filter(l => l != null);
      n(a.length ? new Map(a) : null), i.current = t;
    }
    return () => {
      o(t), o(s);
    };
    function o(a) {
      a.forEach(l => {
        const c = F7l(l);
        c?.removeEventListener("scroll", r);
      });
    }
  }, [r, t]), XV(() => t.length ? e ? Array.from(e.values()).reduce((s, o) => wZt(s, o), fDe) : GGg(t) : fDe, [t, e]);
}
function XGg(t, e) {
  e === void 0 && (e = []);
  const n = Xie(null);
  return YV(() => {
    n.current = null;
  }, e), YV(() => {
    const i = t !== fDe;
    i && !n.current && (n.current = t), !i && n.current && (n.current = null);
  }, [t]), n.current ? WOi(t, n.current) : fDe;
}
function mG0(t) {
  YV(() => {
    if (!HOi) return;
    const e = t.map(n => {
      let {
        sensor: i
      } = n;
      return i.setup == null ? void 0 : i.setup();
    });
    return () => {
      for (const n of e) n?.();
    };
  }, t.map(e => {
    let {
      sensor: n
    } = e;
    return n;
  }));
}
function fG0(t, e) {
  return XV(() => t.reduce((n, i) => {
    let {
      eventName: r,
      handler: s
    } = i;
    return n[r] = o => {
      s(o, e);
    }, n;
  }, {}), [t, e]);
}
function QGg(t) {
  return XV(() => t ? KW0(t) : null, [t]);
}
function gG0(t, e) {
  e === void 0 && (e = nLn);
  const [n] = t,
    i = QGg(n ? wme(n) : null),
    [r, s] = qTe(K7l);
  function o() {
    s(() => t.length ? t.map(l => HGg(l) ? i : new MTs(e(l), l)) : K7l);
  }
  const a = PTs({
    callback: o
  });
  return mDe(() => {
    a?.disconnect(), o(), t.forEach(l => a?.observe(l));
  }, [t]), r;
}
function ZGg(t) {
  if (!t) return null;
  if (t.children.length > 1) return t;
  const e = t.children[0];
  return BOi(e) ? e : t;
}
function vG0(t) {
  let {
    measure: e
  } = t;
  const [n, i] = qTe(null),
    r = bBe(c => {
      for (const {
        target: u
      } of c) if (BOi(u)) {
        i(d => {
          const h = e(u);
          return d ? {
            ...d,
            width: h.width,
            height: h.height
          } : h;
        });
        break;
      }
    }, [e]),
    s = PTs({
      callback: r
    }),
    o = bBe(c => {
      const u = ZGg(c);
      s?.disconnect(), u && s?.observe(u), i(u ? e(u) : null);
    }, [e, s]),
    [a, l] = TTs(o);
  return XV(() => ({
    nodeRef: a,
    rect: n,
    setRef: l
  }), [n, a, l]);
}
function _G0() {
  return {
    draggable: {
      active: null,
      initialCoordinates: {
        x: 0,
        y: 0
      },
      nodes: new Map(),
      translate: {
        x: 0,
        y: 0
      }
    },
    droppable: {
      containers: new sLn()
    }
  };
}
function bG0(t, e) {
  switch (e.type) {
    case GX.DragStart:
      return {
        ...t,
        draggable: {
          ...t.draggable,
          initialCoordinates: e.initialCoordinates,
          active: e.active
        }
      };
    case GX.DragMove:
      return t.draggable.active == null ? t : {
        ...t,
        draggable: {
          ...t.draggable,
          translate: {
            x: e.coordinates.x - t.draggable.initialCoordinates.x,
            y: e.coordinates.y - t.draggable.initialCoordinates.y
          }
        }
      };
    case GX.DragEnd:
    case GX.DragCancel:
      return {
        ...t,
        draggable: {
          ...t.draggable,
          active: null,
          initialCoordinates: {
            x: 0,
            y: 0
          },
          translate: {
            x: 0,
            y: 0
          }
        }
      };
    case GX.RegisterDroppable:
      {
        const {
            element: n
          } = e,
          {
            id: i
          } = n,
          r = new sLn(t.droppable.containers);
        return r.set(i, n), {
          ...t,
          droppable: {
            ...t.droppable,
            containers: r
          }
        };
      }
    case GX.SetDroppableDisabled:
      {
        const {
            id: n,
            key: i,
            disabled: r
          } = e,
          s = t.droppable.containers.get(n);
        if (!s || i !== s.key) return t;
        const o = new sLn(t.droppable.containers);
        return o.set(n, {
          ...s,
          disabled: r
        }), {
          ...t,
          droppable: {
            ...t.droppable,
            containers: o
          }
        };
      }
    case GX.UnregisterDroppable:
      {
        const {
            id: n,
            key: i
          } = e,
          r = t.droppable.containers.get(n);
        if (!r || i !== r.key) return t;
        const s = new sLn(t.droppable.containers);
        return s.delete(n), {
          ...t,
          droppable: {
            ...t.droppable,
            containers: s
          }
        };
      }
    default:
      return t;
  }
}
function yG0(t) {
  let {
    disabled: e
  } = t;
  const {
      active: n,
      activatorEvent: i,
      draggableNodes: r
    } = CZt(oLn),
    s = ETs(i),
    o = ETs(n?.id);
  return YV(() => {
    if (!e && !i && s && o != null) {
      if (!ITs(s) || document.activeElement === s.target) return;
      const a = r.get(o);
      if (!a) return;
      const {
        activatorNode: l,
        node: c
      } = a;
      if (!l.current && !c.current) return;
      requestAnimationFrame(() => {
        for (const u of [l.current, c.current]) {
          if (!u) continue;
          const d = TW0(u);
          if (d) {
            d.focus();
            break;
          }
        }
      });
    }
  }, [i, e, r, o, s]), null;
}
function JGg(t, e) {
  let {
    transform: n,
    ...i
  } = e;
  return t != null && t.length ? t.reduce((r, s) => s({
    transform: r,
    ...i
  }), n) : n;
}
function SG0(t) {
  return XV(() => ({
    draggable: {
      ...YOi.draggable,
      ...t?.draggable
    },
    droppable: {
      ...YOi.droppable,
      ...t?.droppable
    },
    dragOverlay: {
      ...YOi.dragOverlay,
      ...t?.dragOverlay
    }
  }), [t?.draggable, t?.droppable, t?.dragOverlay]);
}
function kG0(t) {
  let {
    activeNode: e,
    measure: n,
    initialRect: i,
    config: r = !0
  } = t;
  const s = Xie(!1),
    {
      x: o,
      y: a
    } = typeof r == "boolean" ? {
      x: r,
      y: r
    } : r;
  mDe(() => {
    if (!o && !a || !e) {
      s.current = !1;
      return;
    }
    if (s.current || !i) return;
    const c = e?.node.current;
    if (!c || c.isConnected === !1) return;
    const u = n(c),
      d = OGg(u, i);
    if (o || (d.x = 0), a || (d.y = 0), s.current = !0, Math.abs(d.x) > 0 || Math.abs(d.y) > 0) {
      const h = UGg(c);
      h && h.scrollBy({
        top: d.y,
        left: d.x
      });
    }
  }, [e, o, a, i, n]);
}
function zOi(t) {
  let {
    id: e,
    data: n,
    disabled: i = !1,
    attributes: r
  } = t;
  const s = $Oi(_qg),
    {
      activators: o,
      activatorEvent: a,
      active: l,
      activeNodeRect: c,
      ariaDescribedById: u,
      draggableNodes: d,
      over: h
    } = CZt(oLn),
    {
      role: p = Q7l,
      roleDescription: f = "draggable",
      tabIndex: g = 0
    } = r ?? {},
    _ = l?.id === e,
    b = CZt(_ ? XOi : vqg),
    [y, S] = TTs(),
    [k, w] = TTs(),
    T = fG0(o, e),
    I = UOi(n);
  mDe(() => (d.set(e, {
    id: e,
    key: s,
    node: y,
    activatorNode: k,
    data: I
  }), () => {
    const P = d.get(e);
    P && P.key === s && d.delete(e);
  }), [d, e]);
  const A = XV(() => ({
    role: p,
    tabIndex: g,
    "aria-disabled": i,
    "aria-pressed": _ && p === Q7l ? !0 : void 0,
    "aria-roledescription": f,
    "aria-describedby": u.draggable
  }), [i, p, g, _, f, u.draggable]);
  return {
    active: l,
    activatorEvent: a,
    activeNodeRect: c,
    attributes: A,
    isDragging: _,
    listeners: i ? void 0 : T,
    node: y,
    over: h,
    setNodeRef: S,
    setActivatorNodeRef: w,
    transform: b
  };
}
function eqg() {
  return CZt(X7l);
}
function EZt(t) {
  let {
    data: e,
    disabled: n = !1,
    id: i,
    resizeObserverConfig: r
  } = t;
  const s = $Oi(bqg),
    {
      active: o,
      dispatch: a,
      over: l,
      measureDroppableContainers: c
    } = CZt(oLn),
    u = Xie({
      disabled: n
    }),
    d = Xie(!1),
    h = Xie(null),
    p = Xie(null),
    {
      disabled: f,
      updateMeasurementsFor: g,
      timeout: _
    } = {
      ...yqg,
      ...r
    },
    b = UOi(g ?? i),
    y = bBe(() => {
      if (!d.current) {
        d.current = !0;
        return;
      }
      p.current != null && clearTimeout(p.current), p.current = setTimeout(() => {
        c(Array.isArray(b.current) ? b.current : [b.current]), p.current = null;
      }, _);
    }, [_]),
    S = PTs({
      callback: y,
      disabled: f || !o
    }),
    k = bBe((A, P) => {
      S && (P && (S.unobserve(P), d.current = !1), A && S.observe(A));
    }, [S]),
    [w, T] = TTs(k),
    I = UOi(e);
  return YV(() => {
    !S || !w.current || (S.disconnect(), d.current = !1, S.observe(w.current));
  }, [w, S]), YV(() => (a({
    type: GX.RegisterDroppable,
    element: {
      id: i,
      key: s,
      disabled: n,
      node: w,
      rect: h,
      data: I
    }
  }), () => a({
    type: GX.UnregisterDroppable,
    key: s,
    id: i
  })), [i]), YV(() => {
    n !== u.current.disabled && (a({
      type: GX.SetDroppableDisabled,
      id: i,
      key: s,
      disabled: n
    }), u.current.disabled = n);
  }, [i, s, n, a]), {
    active: o,
    rect: h,
    isOver: l?.id === i,
    node: w,
    over: l,
    setNodeRef: T
  };
}
function wG0(t) {
  let {
    animation: e,
    children: n
  } = t;
  const [i, r] = qTe(null),
    [s, o] = qTe(null),
    a = ETs(n);
  return !n && !i && a && r(a), mDe(() => {
    if (!s) return;
    const l = i?.key,
      c = i?.props.id;
    if (l == null || c == null) {
      r(null);
      return;
    }
    Promise.resolve(e(c, s)).then(() => {
      r(null);
    });
  }, [e, i, s]), WX.createElement(WX.Fragment, null, n, i ? NW0(i, {
    ref: o
  }) : null);
}
function CG0(t) {
  let {
    children: e
  } = t;
  return WX.createElement(oLn.Provider, {
    value: Y7l
  }, WX.createElement(XOi.Provider, {
    value: Sqg
  }, e));
}
function TG0(t) {
  let {
    config: e,
    draggableNodes: n,
    droppableContainers: i,
    measuringConfiguration: r
  } = t;
  return CTs((s, o) => {
    if (e === null) return;
    const a = n.get(s);
    if (!a) return;
    const l = a.node.current;
    if (!l) return;
    const c = ZGg(o);
    if (!c) return;
    const {
        transform: u
      } = wme(o).getComputedStyle(o),
      d = FGg(u);
    if (!d) return;
    const h = typeof e == "function" ? e : EG0(e);
    return qGg(l, r.draggable.measure), h({
      active: {
        id: s,
        data: a.data,
        node: l,
        rect: r.draggable.measure(l)
      },
      draggableNodes: n,
      dragOverlay: {
        node: o,
        rect: r.dragOverlay.measure(c)
      },
      droppableContainers: i,
      measuringConfiguration: r,
      transform: d
    });
  });
}
function EG0(t) {
  const {
    duration: e,
    easing: n,
    sideEffects: i,
    keyframes: r
  } = {
    ...Iqg,
    ...t
  };
  return s => {
    let {
      active: o,
      dragOverlay: a,
      transform: l,
      ...c
    } = s;
    if (!e) return;
    const u = {
        x: a.rect.left - o.rect.left,
        y: a.rect.top - o.rect.top
      },
      d = {
        scaleX: l.scaleX !== 1 ? o.rect.width * l.scaleX / a.rect.width : 1,
        scaleY: l.scaleY !== 1 ? o.rect.height * l.scaleY / a.rect.height : 1
      },
      h = {
        x: l.x - u.x,
        y: l.y - u.y,
        ...d
      },
      p = r({
        ...c,
        active: o,
        dragOverlay: a,
        transform: {
          initial: l,
          final: h
        }
      }),
      [f] = p,
      g = p[p.length - 1];
    if (JSON.stringify(f) === JSON.stringify(g)) return;
    const _ = i?.({
        active: o,
        dragOverlay: a,
        ...c
      }),
      b = a.node.animate(p, {
        duration: e,
        easing: n,
        fill: "forwards"
      });
    return new Promise(y => {
      b.onfinish = () => {
        _?.(), y();
      };
    });
  };
}
function IG0(t) {
  return XV(() => {
    if (t != null) return Z7l++, Z7l;
  }, [t]);
}