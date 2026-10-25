var kkr = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
function Gen(e) {
  const t = Object.prototype.toString.call(e);
  return t === "[object Window]" || t === "[object global]";
}
function zoa(e) {
  return "nodeType" in e;
}
function Gne(e) {
  var t, n;
  return e ? Gen(e) ? e : zoa(e) && (t = (n = e.ownerDocument) == null ? void 0 : n.defaultView) != null ? t : window : window;
}
function Koa(e) {
  const {
    Document: t
  } = Gne(e);
  return e instanceof t;
}
function cVn(e) {
  return Gen(e) ? !1 : e instanceof Gne(e).HTMLElement;
}
function rem(e) {
  return e instanceof Gne(e).SVGElement;
}
function jen(e) {
  return e ? Gen(e) ? e.document : zoa(e) ? Koa(e) ? e : cVn(e) || rem(e) ? e.ownerDocument : document : document : document;
}
var YIe = kkr ? RVy : iem;
function wkr(e) {
  const t = Wen(e);
  return YIe(() => {
    t.current = e;
  }), Skr(function () {
    for (var n = arguments.length, i = new Array(n), r = 0; r < n; r++) i[r] = arguments[r];
    return t.current == null ? void 0 : t.current(...i);
  }, []);
}
function DVy() {
  const e = Wen(null),
    t = Skr((i, r) => {
      e.current = setInterval(i, r);
    }, []),
    n = Skr(() => {
      e.current !== null && (clearInterval(e.current), e.current = null);
    }, []);
  return [t, n];
}
function lVn(e, t) {
  t === void 0 && (t = [e]);
  const n = Wen(e);
  return YIe(() => {
    n.current !== e && (n.current = e);
  }, t), n;
}
function uVn(e, t) {
  const n = Wen();
  return qoa(() => {
    const i = e(n.current);
    return n.current = i, i;
  }, [...t]);
}
function Ckr(e) {
  const t = wkr(e),
    n = Wen(null),
    i = Skr(r => {
      r !== n.current && t?.(r, n.current), n.current = r;
    }, []);
  return [n, i];
}
function Tkr(e) {
  const t = Wen();
  return iem(() => {
    t.current = e;
  }, [e]), t.current;
}
var Yoa = {};
function dVn(e, t) {
  return qoa(() => {
    if (t) return t;
    const n = Yoa[e] == null ? 0 : Yoa[e] + 1;
    return Yoa[e] = n, e + "-" + n;
  }, [e, t]);
}
function sem(e) {
  return function (t) {
    for (var n = arguments.length, i = new Array(n > 1 ? n - 1 : 0), r = 1; r < n; r++) i[r - 1] = arguments[r];
    return i.reduce((s, o) => {
      const a = Object.entries(o);
      for (const [c, l] of a) {
        const u = s[c];
        u != null && (s[c] = u + e * l);
      }
      return s;
    }, {
      ...t
    });
  };
}
var Ven = sem(1),
  Ekr = sem(-1);
function PVy(e) {
  return "clientX" in e && "clientY" in e;
}
function Ikr(e) {
  if (!e) return !1;
  const {
    KeyboardEvent: t
  } = Gne(e.target);
  return t && e instanceof t;
}
function LVy(e) {
  if (!e) return !1;
  const {
    TouchEvent: t
  } = Gne(e.target);
  return t && e instanceof t;
}
function xkr(e) {
  if (LVy(e)) {
    if (e.touches && e.touches.length) {
      const {
        clientX: t,
        clientY: n
      } = e.touches[0];
      return {
        x: t,
        y: n
      };
    } else if (e.changedTouches && e.changedTouches.length) {
      const {
        clientX: t,
        clientY: n
      } = e.changedTouches[0];
      return {
        x: t,
        y: n
      };
    }
  }
  return PVy(e) ? {
    x: e.clientX,
    y: e.clientY
  } : null;
}
var yAt = Object.freeze({
    Translate: {
      toString(e) {
        if (!e) return;
        const {
          x: t,
          y: n
        } = e;
        return "translate3d(" + (t ? Math.round(t) : 0) + "px, " + (n ? Math.round(n) : 0) + "px, 0)";
      }
    },
    Scale: {
      toString(e) {
        if (!e) return;
        const {
          scaleX: t,
          scaleY: n
        } = e;
        return "scaleX(" + t + ") scaleY(" + n + ")";
      }
    },
    Transform: {
      toString(e) {
        if (e) return [yAt.Translate.toString(e), yAt.Scale.toString(e)].join(" ");
      }
    },
    Transition: {
      toString(e) {
        let {
          property: t,
          duration: n,
          easing: i
        } = e;
        return t + " " + n + "ms " + i;
      }
    }
  }),
  oem = "a,frame,iframe,input:not([type=hidden]):not(:disabled),select:not(:disabled),textarea:not(:disabled),button:not(:disabled),*[tabindex]";
function NVy(e) {
  return e.matches(oem) ? e : e.querySelector(oem);
}
I();
import aem, { useState as OVy, useCallback as FVy } from "./react-runtime/react/esm-index-production.js";
var BVy = {
  display: "none"
};
function UVy(e) {
  let {
    id: t,
    value: n
  } = e;
  return aem.createElement("div", {
    id: t,
    style: BVy
  }, n);
}
function $Vy(e) {
  let {
    id: t,
    announcement: n,
    ariaLiveType: i = "assertive"
  } = e;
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
  return aem.createElement("div", {
    id: t,
    style: r,
    role: "status",
    "aria-live": i,
    "aria-atomic": !0
  }, n);
}
function HVy() {
  const [e, t] = OVy("");
  return {
    announce: FVy(i => {
      i != null && t(i);
    }, []),
    announcement: e
  };
}
var cem = aVn(null);
function WVy(e) {
  const t = bAt(cem);
  d7(() => {
    if (!t) throw new Error("useDndMonitor must be used within a children of <DndContext>");
    return t(e);
  }, [e, t]);
}
function GVy() {
  const [e] = ume(() => new Set()),
    t = KIe(i => (e.add(i), () => e.delete(i)), [e]);
  return [KIe(i => {
    let {
      type: r,
      event: s
    } = i;
    e.forEach(o => {
      var a;
      return (a = o[r]) == null ? void 0 : a.call(o, s);
    });
  }, [e]), t];
}
var jVy = {
    draggable: `
    To pick up a draggable item, press the space bar.
    While dragging, use the arrow keys to move the item.
    Press space again to drop the item in its new position, or press escape to cancel.
  `
  },
  VVy = {
    onDragStart(e) {
      let {
        active: t
      } = e;
      return "Picked up draggable item " + t.id + ".";
    },
    onDragOver(e) {
      let {
        active: t,
        over: n
      } = e;
      return n ? "Draggable item " + t.id + " was moved over droppable area " + n.id + "." : "Draggable item " + t.id + " is no longer over a droppable area.";
    },
    onDragEnd(e) {
      let {
        active: t,
        over: n
      } = e;
      return n ? "Draggable item " + t.id + " was dropped over droppable area " + n.id : "Draggable item " + t.id + " was dropped.";
    },
    onDragCancel(e) {
      let {
        active: t
      } = e;
      return "Dragging was cancelled. Draggable item " + t.id + " was dropped.";
    }
  };
function qVy(e) {
  let {
    announcements: t = VVy,
    container: n,
    hiddenTextDescribedById: i,
    screenReaderInstructions: r = jVy
  } = e;
  const {
      announce: s,
      announcement: o
    } = HVy(),
    a = dVn("DndLiveRegion"),
    [c, l] = ume(!1);
  if (d7(() => {
    l(!0);
  }, []), WVy(h7(() => ({
    onDragStart(h) {
      let {
        active: p
      } = h;
      s(t.onDragStart({
        active: p
      }));
    },
    onDragMove(h) {
      let {
        active: p,
        over: g
      } = h;
      t.onDragMove && s(t.onDragMove({
        active: p,
        over: g
      }));
    },
    onDragOver(h) {
      let {
        active: p,
        over: g
      } = h;
      s(t.onDragOver({
        active: p,
        over: g
      }));
    },
    onDragEnd(h) {
      let {
        active: p,
        over: g
      } = h;
      s(t.onDragEnd({
        active: p,
        over: g
      }));
    },
    onDragCancel(h) {
      let {
        active: p,
        over: g
      } = h;
      s(t.onDragCancel({
        active: p,
        over: g
      }));
    }
  }), [s, t])), !c) return null;
  const u = UH.createElement(UH.Fragment, null, UH.createElement(UVy, {
    id: i,
    value: r.draggable
  }), UH.createElement($Vy, {
    id: a,
    announcement: o
  }));
  return n ? AVy(u, n) : u;
}
var $H;
(function (e) {
  e.DragStart = "dragStart", e.DragMove = "dragMove", e.DragEnd = "dragEnd", e.DragCancel = "dragCancel", e.DragOver = "dragOver", e.RegisterDroppable = "registerDroppable", e.SetDroppableDisabled = "setDroppableDisabled", e.UnregisterDroppable = "unregisterDroppable";
})($H || ($H = {}));
function Akr() {}
function zVy(e, t) {
  return h7(() => ({
    sensor: e,
    options: t ?? {}
  }), [e, t]);
}
function KVy() {
  for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n];
  return h7(() => [...t].filter(i => i != null), [...t]);
}
var XIe = Object.freeze({
  x: 0,
  y: 0
});
function YVy(e, t) {
  return Math.sqrt(Math.pow(e.x - t.x, 2) + Math.pow(e.y - t.y, 2));
}
function XVy(e, t) {
  const n = xkr(e);
  if (!n) return "0 0";
  const i = {
    x: (n.x - t.left) / t.width * 100,
    y: (n.y - t.top) / t.height * 100
  };
  return i.x + "% " + i.y + "%";
}
function ZVy(e, t) {
  let {
      data: {
        value: n
      }
    } = e,
    {
      data: {
        value: i
      }
    } = t;
  return n - i;
}
function QVy(e, t) {
  let {
      data: {
        value: n
      }
    } = e,
    {
      data: {
        value: i
      }
    } = t;
  return i - n;
}
function JVy(e, t) {
  if (!e || e.length === 0) return null;
  const [n] = e;
  return t ? n[t] : n;
}
function lem(e, t, n) {
  return t === void 0 && (t = e.left), n === void 0 && (n = e.top), {
    x: t + e.width * .5,
    y: n + e.height * .5
  };
}
var eqy = e => {
  let {
    collisionRect: t,
    droppableRects: n,
    droppableContainers: i
  } = e;
  const r = lem(t, t.left, t.top),
    s = [];
  for (const o of i) {
    const {
        id: a
      } = o,
      c = n.get(a);
    if (c) {
      const l = YVy(lem(c), r);
      s.push({
        id: a,
        data: {
          droppableContainer: o,
          value: l
        }
      });
    }
  }
  return s.sort(ZVy);
};
function tqy(e, t) {
  const n = Math.max(t.top, e.top),
    i = Math.max(t.left, e.left),
    r = Math.min(t.left + t.width, e.left + e.width),
    s = Math.min(t.top + t.height, e.top + e.height),
    o = r - i,
    a = s - n;
  if (i < r && n < s) {
    const c = t.width * t.height,
      l = e.width * e.height,
      u = o * a,
      h = u / (c + l - u);
    return Number(h.toFixed(4));
  }
  return 0;
}
var nqy = e => {
  let {
    collisionRect: t,
    droppableRects: n,
    droppableContainers: i
  } = e;
  const r = [];
  for (const s of i) {
    const {
        id: o
      } = s,
      a = n.get(o);
    if (a) {
      const c = tqy(a, t);
      c > 0 && r.push({
        id: o,
        data: {
          droppableContainer: s,
          value: c
        }
      });
    }
  }
  return r.sort(QVy);
};
function iqy(e, t, n) {
  return {
    ...e,
    scaleX: t && n ? t.width / n.width : 1,
    scaleY: t && n ? t.height / n.height : 1
  };
}
function uem(e, t) {
  return e && t ? {
    x: e.left - t.left,
    y: e.top - t.top
  } : XIe;
}
function rqy(e) {
  return function (n) {
    for (var i = arguments.length, r = new Array(i > 1 ? i - 1 : 0), s = 1; s < i; s++) r[s - 1] = arguments[s];
    return r.reduce((o, a) => ({
      ...o,
      top: o.top + e * a.y,
      bottom: o.bottom + e * a.y,
      left: o.left + e * a.x,
      right: o.right + e * a.x
    }), {
      ...n
    });
  };
}
var sqy = rqy(1);
function dem(e) {
  if (e.startsWith("matrix3d(")) {
    const t = e.slice(9, -1).split(/, /);
    return {
      x: +t[12],
      y: +t[13],
      scaleX: +t[0],
      scaleY: +t[5]
    };
  } else if (e.startsWith("matrix(")) {
    const t = e.slice(7, -1).split(/, /);
    return {
      x: +t[4],
      y: +t[5],
      scaleX: +t[0],
      scaleY: +t[3]
    };
  }
  return null;
}
function oqy(e, t, n) {
  const i = dem(t);
  if (!i) return e;
  const {
      scaleX: r,
      scaleY: s,
      x: o,
      y: a
    } = i,
    c = e.left - o - (1 - r) * parseFloat(n),
    l = e.top - a - (1 - s) * parseFloat(n.slice(n.indexOf(" ") + 1)),
    u = r ? e.width / r : e.width,
    h = s ? e.height / s : e.height;
  return {
    width: u,
    height: h,
    top: l,
    right: c + u,
    bottom: l + h,
    left: c
  };
}
var aqy = {
  ignoreTransform: !1
};
function qen(e, t) {
  t === void 0 && (t = aqy);
  let n = e.getBoundingClientRect();
  if (t.ignoreTransform) {
    const {
      transform: l,
      transformOrigin: u
    } = Gne(e).getComputedStyle(e);
    l && (n = oqy(n, l, u));
  }
  const {
    top: i,
    left: r,
    width: s,
    height: o,
    bottom: a,
    right: c
  } = n;
  return {
    top: i,
    left: r,
    width: s,
    height: o,
    bottom: a,
    right: c
  };
}
function hem(e) {
  return qen(e, {
    ignoreTransform: !0
  });
}
function cqy(e) {
  const t = e.innerWidth,
    n = e.innerHeight;
  return {
    top: 0,
    left: 0,
    right: t,
    bottom: n,
    width: t,
    height: n
  };
}
function lqy(e, t) {
  return t === void 0 && (t = Gne(e).getComputedStyle(e)), t.position === "fixed";
}
function uqy(e, t) {
  t === void 0 && (t = Gne(e).getComputedStyle(e));
  const n = /(auto|scroll|overlay)/;
  return ["overflow", "overflowX", "overflowY"].some(r => {
    const s = t[r];
    return typeof s == "string" ? n.test(s) : !1;
  });
}
function Xoa(e, t) {
  const n = [];
  function i(r) {
    if (t != null && n.length >= t || !r) return n;
    if (Koa(r) && r.scrollingElement != null && !n.includes(r.scrollingElement)) return n.push(r.scrollingElement), n;
    if (!cVn(r) || rem(r) || n.includes(r)) return n;
    const s = Gne(e).getComputedStyle(r);
    return r !== e && uqy(r, s) && n.push(r), lqy(r, s) ? n : i(r.parentNode);
  }
  return e ? i(e) : n;
}
function pem(e) {
  const [t] = Xoa(e, 1);
  return t ?? null;
}
function Zoa(e) {
  return !kkr || !e ? null : Gen(e) ? e : zoa(e) ? Koa(e) || e === jen(e).scrollingElement ? window : cVn(e) ? e : null : null;
}
function mem(e) {
  return Gen(e) ? e.scrollX : e.scrollLeft;
}
function gem(e) {
  return Gen(e) ? e.scrollY : e.scrollTop;
}
function Qoa(e) {
  return {
    x: mem(e),
    y: gem(e)
  };
}
var yj;
(function (e) {
  e[e.Forward = 1] = "Forward", e[e.Backward = -1] = "Backward";
})(yj || (yj = {}));
function fem(e) {
  return !kkr || !e ? !1 : e === document.scrollingElement;
}
function vem(e) {
  const t = {
      x: 0,
      y: 0
    },
    n = fem(e) ? {
      height: window.innerHeight,
      width: window.innerWidth
    } : {
      height: e.clientHeight,
      width: e.clientWidth
    },
    i = {
      x: e.scrollWidth - n.width,
      y: e.scrollHeight - n.height
    },
    r = e.scrollTop <= t.y,
    s = e.scrollLeft <= t.x,
    o = e.scrollTop >= i.y,
    a = e.scrollLeft >= i.x;
  return {
    isTop: r,
    isLeft: s,
    isBottom: o,
    isRight: a,
    maxScroll: i,
    minScroll: t
  };
}
var dqy = {
  x: .2,
  y: .2
};
function hqy(e, t, n, i, r) {
  let {
    top: s,
    left: o,
    right: a,
    bottom: c
  } = n;
  i === void 0 && (i = 10), r === void 0 && (r = dqy);
  const {
      isTop: l,
      isBottom: u,
      isLeft: h,
      isRight: p
    } = vem(e),
    g = {
      x: 0,
      y: 0
    },
    f = {
      x: 0,
      y: 0
    },
    v = {
      height: t.height * r.y,
      width: t.width * r.x
    };
  return !l && s <= t.top + v.height ? (g.y = yj.Backward, f.y = i * Math.abs((t.top + v.height - s) / v.height)) : !u && c >= t.bottom - v.height && (g.y = yj.Forward, f.y = i * Math.abs((t.bottom - v.height - c) / v.height)), !p && a >= t.right - v.width ? (g.x = yj.Forward, f.x = i * Math.abs((t.right - v.width - a) / v.width)) : !h && o <= t.left + v.width && (g.x = yj.Backward, f.x = i * Math.abs((t.left + v.width - o) / v.width)), {
    direction: g,
    speed: f
  };
}
function pqy(e) {
  if (e === document.scrollingElement) {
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
    top: t,
    left: n,
    right: i,
    bottom: r
  } = e.getBoundingClientRect();
  return {
    top: t,
    left: n,
    right: i,
    bottom: r,
    width: e.clientWidth,
    height: e.clientHeight
  };
}
function _em(e) {
  return e.reduce((t, n) => Ven(t, Qoa(n)), XIe);
}
function mqy(e) {
  return e.reduce((t, n) => t + mem(n), 0);
}
function gqy(e) {
  return e.reduce((t, n) => t + gem(n), 0);
}
function bem(e, t) {
  if (t === void 0 && (t = qen), !e) return;
  const {
    top: n,
    left: i,
    bottom: r,
    right: s
  } = t(e);
  pem(e) && (r <= 0 || s <= 0 || n >= window.innerHeight || i >= window.innerWidth) && e.scrollIntoView({
    block: "center",
    inline: "center"
  });
}
var fqy = [["x", ["left", "right"], mqy], ["y", ["top", "bottom"], gqy]],
  Joa = class {
    constructor(e, t) {
      this.rect = void 0, this.width = void 0, this.height = void 0, this.top = void 0, this.bottom = void 0, this.right = void 0, this.left = void 0;
      const n = Xoa(t),
        i = _em(n);
      this.rect = {
        ...e
      }, this.width = e.width, this.height = e.height;
      for (const [r, s, o] of fqy) for (const a of s) Object.defineProperty(this, a, {
        get: () => {
          const c = o(n),
            l = i[r] - c;
          return this.rect[a] + l;
        },
        enumerable: !0
      });
      Object.defineProperty(this, "rect", {
        enumerable: !1
      });
    }
  },
  hVn = class {
    constructor(e) {
      this.target = void 0, this.listeners = [], this.removeAll = () => {
        this.listeners.forEach(t => {
          var n;
          return (n = this.target) == null ? void 0 : n.removeEventListener(...t);
        });
      }, this.target = e;
    }
    add(e, t, n) {
      var i;
      (i = this.target) == null || i.addEventListener(e, t, n), this.listeners.push([e, t, n]);
    }
  };
function vqy(e) {
  const {
    EventTarget: t
  } = Gne(e);
  return e instanceof t ? e : jen(e);
}
function eaa(e, t) {
  const n = Math.abs(e.x),
    i = Math.abs(e.y);
  return typeof t == "number" ? Math.sqrt(n ** 2 + i ** 2) > t : "x" in t && "y" in t ? n > t.x && i > t.y : "x" in t ? n > t.x : "y" in t ? i > t.y : !1;
}
var ASe;
(function (e) {
  e.Click = "click", e.DragStart = "dragstart", e.Keydown = "keydown", e.ContextMenu = "contextmenu", e.Resize = "resize", e.SelectionChange = "selectionchange", e.VisibilityChange = "visibilitychange";
})(ASe || (ASe = {}));
function yem(e) {
  e.preventDefault();
}
function _qy(e) {
  e.stopPropagation();
}
var GA;
(function (e) {
  e.Space = "Space", e.Down = "ArrowDown", e.Right = "ArrowRight", e.Left = "ArrowLeft", e.Up = "ArrowUp", e.Esc = "Escape", e.Enter = "Enter", e.Tab = "Tab";
})(GA || (GA = {}));
var Sem = {
    start: [GA.Space, GA.Enter],
    cancel: [GA.Esc],
    end: [GA.Space, GA.Enter, GA.Tab]
  },
  bqy = (e, t) => {
    let {
      currentCoordinates: n
    } = t;
    switch (e.code) {
      case GA.Right:
        return {
          ...n,
          x: n.x + 25
        };
      case GA.Left:
        return {
          ...n,
          x: n.x - 25
        };
      case GA.Down:
        return {
          ...n,
          y: n.y + 25
        };
      case GA.Up:
        return {
          ...n,
          y: n.y - 25
        };
    }
  },
  kem = class {
    constructor(e) {
      this.props = void 0, this.autoScrollEnabled = !1, this.referenceCoordinates = void 0, this.listeners = void 0, this.windowListeners = void 0, this.props = e;
      const {
        event: {
          target: t
        }
      } = e;
      this.props = e, this.listeners = new hVn(jen(t)), this.windowListeners = new hVn(Gne(t)), this.handleKeyDown = this.handleKeyDown.bind(this), this.handleCancel = this.handleCancel.bind(this), this.attach();
    }
    attach() {
      this.handleStart(), this.windowListeners.add(ASe.Resize, this.handleCancel), this.windowListeners.add(ASe.VisibilityChange, this.handleCancel), setTimeout(() => this.listeners.add(ASe.Keydown, this.handleKeyDown));
    }
    handleStart() {
      const {
          activeNode: e,
          onStart: t
        } = this.props,
        n = e.node.current;
      n && bem(n), t(XIe);
    }
    handleKeyDown(e) {
      if (Ikr(e)) {
        const {
            active: t,
            context: n,
            options: i
          } = this.props,
          {
            keyboardCodes: r = Sem,
            coordinateGetter: s = bqy,
            scrollBehavior: o = "smooth"
          } = i,
          {
            code: a
          } = e;
        if (r.end.includes(a)) {
          this.handleEnd(e);
          return;
        }
        if (r.cancel.includes(a)) {
          this.handleCancel(e);
          return;
        }
        const {
            collisionRect: c
          } = n.current,
          l = c ? {
            x: c.left,
            y: c.top
          } : XIe;
        this.referenceCoordinates || (this.referenceCoordinates = l);
        const u = s(e, {
          active: t,
          context: n.current,
          currentCoordinates: l
        });
        if (u) {
          const h = Ekr(u, l),
            p = {
              x: 0,
              y: 0
            },
            {
              scrollableAncestors: g
            } = n.current;
          for (const f of g) {
            const v = e.code,
              {
                isTop: b,
                isRight: y,
                isLeft: w,
                isBottom: E,
                maxScroll: x,
                minScroll: A
              } = vem(f),
              M = pqy(f),
              D = {
                x: Math.min(v === GA.Right ? M.right - M.width / 2 : M.right, Math.max(v === GA.Right ? M.left : M.left + M.width / 2, u.x)),
                y: Math.min(v === GA.Down ? M.bottom - M.height / 2 : M.bottom, Math.max(v === GA.Down ? M.top : M.top + M.height / 2, u.y))
              },
              L = v === GA.Right && !y || v === GA.Left && !w,
              O = v === GA.Down && !E || v === GA.Up && !b;
            if (L && D.x !== u.x) {
              const F = f.scrollLeft + h.x,
                H = v === GA.Right && F <= x.x || v === GA.Left && F >= A.x;
              if (H && !h.y) {
                f.scrollTo({
                  left: F,
                  behavior: o
                });
                return;
              }
              H ? p.x = f.scrollLeft - F : p.x = v === GA.Right ? f.scrollLeft - x.x : f.scrollLeft - A.x, p.x && f.scrollBy({
                left: -p.x,
                behavior: o
              });
              break;
            } else if (O && D.y !== u.y) {
              const F = f.scrollTop + h.y,
                H = v === GA.Down && F <= x.y || v === GA.Up && F >= A.y;
              if (H && !h.x) {
                f.scrollTo({
                  top: F,
                  behavior: o
                });
                return;
              }
              H ? p.y = f.scrollTop - F : p.y = v === GA.Down ? f.scrollTop - x.y : f.scrollTop - A.y, p.y && f.scrollBy({
                top: -p.y,
                behavior: o
              });
              break;
            }
          }
          this.handleMove(e, Ven(Ekr(u, this.referenceCoordinates), p));
        }
      }
    }
    handleMove(e, t) {
      const {
        onMove: n
      } = this.props;
      e.preventDefault(), n(t);
    }
    handleEnd(e) {
      const {
        onEnd: t
      } = this.props;
      e.preventDefault(), this.detach(), t();
    }
    handleCancel(e) {
      const {
        onCancel: t
      } = this.props;
      e.preventDefault(), this.detach(), t();
    }
    detach() {
      this.listeners.removeAll(), this.windowListeners.removeAll();
    }
  };
kem.activators = [{
  eventName: "onKeyDown",
  handler: (e, t, n) => {
    let {
        keyboardCodes: i = Sem,
        onActivation: r
      } = t,
      {
        active: s
      } = n;
    const {
      code: o
    } = e.nativeEvent;
    if (i.start.includes(o)) {
      const a = s.activatorNode.current;
      return a && e.target !== a ? !1 : (e.preventDefault(), r?.({
        event: e.nativeEvent
      }), !0);
    }
    return !1;
  }
}];
function wem(e) {
  return !!(e && "distance" in e);
}
function Cem(e) {
  return !!(e && "delay" in e);
}
var taa = class {
    constructor(e, t, n) {
      var i;
      n === void 0 && (n = vqy(e.event.target)), this.props = void 0, this.events = void 0, this.autoScrollEnabled = !0, this.document = void 0, this.activated = !1, this.initialCoordinates = void 0, this.timeoutId = null, this.listeners = void 0, this.documentListeners = void 0, this.windowListeners = void 0, this.props = e, this.events = t;
      const {
          event: r
        } = e,
        {
          target: s
        } = r;
      this.props = e, this.events = t, this.document = jen(s), this.documentListeners = new hVn(this.document), this.listeners = new hVn(n), this.windowListeners = new hVn(Gne(s)), this.initialCoordinates = (i = xkr(r)) != null ? i : XIe, this.handleStart = this.handleStart.bind(this), this.handleMove = this.handleMove.bind(this), this.handleEnd = this.handleEnd.bind(this), this.handleCancel = this.handleCancel.bind(this), this.handleKeydown = this.handleKeydown.bind(this), this.removeTextSelection = this.removeTextSelection.bind(this), this.attach();
    }
    attach() {
      const {
        events: e,
        props: {
          options: {
            activationConstraint: t,
            bypassActivationConstraint: n
          }
        }
      } = this;
      if (this.listeners.add(e.move.name, this.handleMove, {
        passive: !1
      }), this.listeners.add(e.end.name, this.handleEnd), e.cancel && this.listeners.add(e.cancel.name, this.handleCancel), this.windowListeners.add(ASe.Resize, this.handleCancel), this.windowListeners.add(ASe.DragStart, yem), this.windowListeners.add(ASe.VisibilityChange, this.handleCancel), this.windowListeners.add(ASe.ContextMenu, yem), this.documentListeners.add(ASe.Keydown, this.handleKeydown), t) {
        if (n != null && n({
          event: this.props.event,
          activeNode: this.props.activeNode,
          options: this.props.options
        })) return this.handleStart();
        if (Cem(t)) {
          this.timeoutId = setTimeout(this.handleStart, t.delay), this.handlePending(t);
          return;
        }
        if (wem(t)) {
          this.handlePending(t);
          return;
        }
      }
      this.handleStart();
    }
    detach() {
      this.listeners.removeAll(), this.windowListeners.removeAll(), setTimeout(this.documentListeners.removeAll, 50), this.timeoutId !== null && (clearTimeout(this.timeoutId), this.timeoutId = null);
    }
    handlePending(e, t) {
      const {
        active: n,
        onPending: i
      } = this.props;
      i(n, e, this.initialCoordinates, t);
    }
    handleStart() {
      const {
          initialCoordinates: e
        } = this,
        {
          onStart: t
        } = this.props;
      e && (this.activated = !0, this.documentListeners.add(ASe.Click, _qy, {
        capture: !0
      }), this.removeTextSelection(), this.documentListeners.add(ASe.SelectionChange, this.removeTextSelection), t(e));
    }
    handleMove(e) {
      var t;
      const {
          activated: n,
          initialCoordinates: i,
          props: r
        } = this,
        {
          onMove: s,
          options: {
            activationConstraint: o
          }
        } = r;
      if (!i) return;
      const a = (t = xkr(e)) != null ? t : XIe,
        c = Ekr(i, a);
      if (!n && o) {
        if (wem(o)) {
          if (o.tolerance != null && eaa(c, o.tolerance)) return this.handleCancel();
          if (eaa(c, o.distance)) return this.handleStart();
        }
        if (Cem(o) && eaa(c, o.tolerance)) return this.handleCancel();
        this.handlePending(o, c);
        return;
      }
      e.cancelable && e.preventDefault(), s(a);
    }
    handleEnd() {
      const {
        onAbort: e,
        onEnd: t
      } = this.props;
      this.detach(), this.activated || e(this.props.active), t();
    }
    handleCancel() {
      const {
        onAbort: e,
        onCancel: t
      } = this.props;
      this.detach(), this.activated || e(this.props.active), t();
    }
    handleKeydown(e) {
      e.code === GA.Esc && this.handleCancel();
    }
    removeTextSelection() {
      var e;
      (e = this.document.getSelection()) == null || e.removeAllRanges();
    }
  },
  yqy = {
    cancel: {
      name: "pointercancel"
    },
    move: {
      name: "pointermove"
    },
    end: {
      name: "pointerup"
    }
  },
  naa = class extends taa {
    constructor(e) {
      const {
          event: t
        } = e,
        n = jen(t.target);
      super(e, yqy, n);
    }
  };
naa.activators = [{
  eventName: "onPointerDown",
  handler: (e, t) => {
    let {
        nativeEvent: n
      } = e,
      {
        onActivation: i
      } = t;
    return !n.isPrimary || n.button !== 0 ? !1 : (i?.({
      event: n
    }), !0);
  }
}];
var Sqy = {
    move: {
      name: "mousemove"
    },
    end: {
      name: "mouseup"
    }
  },
  iaa;
(function (e) {
  e[e.RightClick = 2] = "RightClick";
})(iaa || (iaa = {}));
var kqy = class extends taa {
  constructor(e) {
    super(e, Sqy, jen(e.event.target));
  }
};
kqy.activators = [{
  eventName: "onMouseDown",
  handler: (e, t) => {
    let {
        nativeEvent: n
      } = e,
      {
        onActivation: i
      } = t;
    return n.button === iaa.RightClick ? !1 : (i?.({
      event: n
    }), !0);
  }
}];
var raa = {
    cancel: {
      name: "touchcancel"
    },
    move: {
      name: "touchmove"
    },
    end: {
      name: "touchend"
    }
  },
  wqy = class extends taa {
    constructor(e) {
      super(e, raa);
    }
    static setup() {
      return window.addEventListener(raa.move.name, e, {
        capture: !1,
        passive: !1
      }), function () {
        window.removeEventListener(raa.move.name, e);
      };
      function e() {}
    }
  };
wqy.activators = [{
  eventName: "onTouchStart",
  handler: (e, t) => {
    let {
        nativeEvent: n
      } = e,
      {
        onActivation: i
      } = t;
    const {
      touches: r
    } = n;
    return r.length > 1 ? !1 : (i?.({
      event: n
    }), !0);
  }
}];
var pVn;
(function (e) {
  e[e.Pointer = 0] = "Pointer", e[e.DraggableRect = 1] = "DraggableRect";
})(pVn || (pVn = {}));
var Rkr;
(function (e) {
  e[e.TreeOrder = 0] = "TreeOrder", e[e.ReversedTreeOrder = 1] = "ReversedTreeOrder";
})(Rkr || (Rkr = {}));
function Cqy(e) {
  let {
    acceleration: t,
    activator: n = pVn.Pointer,
    canScroll: i,
    draggingRect: r,
    enabled: s,
    interval: o = 5,
    order: a = Rkr.TreeOrder,
    pointerCoordinates: c,
    scrollableAncestors: l,
    scrollableAncestorRects: u,
    delta: h,
    threshold: p
  } = e;
  const g = Eqy({
      delta: h,
      disabled: !s
    }),
    [f, v] = DVy(),
    b = qz({
      x: 0,
      y: 0
    }),
    y = qz({
      x: 0,
      y: 0
    }),
    w = h7(() => {
      switch (n) {
        case pVn.Pointer:
          return c ? {
            top: c.y,
            bottom: c.y,
            left: c.x,
            right: c.x
          } : null;
        case pVn.DraggableRect:
          return r;
      }
    }, [n, r, c]),
    E = qz(null),
    x = KIe(() => {
      const M = E.current;
      if (!M) return;
      const D = b.current.x * y.current.x,
        L = b.current.y * y.current.y;
      M.scrollBy(D, L);
    }, []),
    A = h7(() => a === Rkr.TreeOrder ? [...l].reverse() : l, [a, l]);
  d7(() => {
    if (!s || !l.length || !w) {
      v();
      return;
    }
    for (const M of A) {
      if (i?.(M) === !1) continue;
      const D = l.indexOf(M),
        L = u[D];
      if (!L) continue;
      const {
        direction: O,
        speed: F
      } = hqy(M, L, w, t, p);
      for (const H of ["x", "y"]) g[H][O[H]] || (F[H] = 0, O[H] = 0);
      if (F.x > 0 || F.y > 0) {
        v(), E.current = M, f(x, o), b.current = F, y.current = O;
        return;
      }
    }
    b.current = {
      x: 0,
      y: 0
    }, y.current = {
      x: 0,
      y: 0
    }, v();
  }, [t, x, i, v, s, o, JSON.stringify(w), JSON.stringify(g), f, l, A, u, JSON.stringify(p)]);
}
var Tqy = {
  x: {
    [yj.Backward]: !1,
    [yj.Forward]: !1
  },
  y: {
    [yj.Backward]: !1,
    [yj.Forward]: !1
  }
};
function Eqy(e) {
  let {
    delta: t,
    disabled: n
  } = e;
  const i = Tkr(t);
  return uVn(r => {
    if (n || !i || !r) return Tqy;
    const s = {
      x: Math.sign(t.x - i.x),
      y: Math.sign(t.y - i.y)
    };
    return {
      x: {
        [yj.Backward]: r.x[yj.Backward] || s.x === -1,
        [yj.Forward]: r.x[yj.Forward] || s.x === 1
      },
      y: {
        [yj.Backward]: r.y[yj.Backward] || s.y === -1,
        [yj.Forward]: r.y[yj.Forward] || s.y === 1
      }
    };
  }, [n, t, i]);
}
function Iqy(e, t) {
  const n = t != null ? e.get(t) : void 0,
    i = n ? n.node.current : null;
  return uVn(r => {
    var s;
    return t == null ? null : (s = i ?? r) != null ? s : null;
  }, [i, t]);
}
function xqy(e, t) {
  return h7(() => e.reduce((n, i) => {
    const {
        sensor: r
      } = i,
      s = r.activators.map(o => ({
        eventName: o.eventName,
        handler: t(o.handler, i)
      }));
    return [...n, ...s];
  }, []), [e, t]);
}
var mVn;
(function (e) {
  e[e.Always = 0] = "Always", e[e.BeforeDragging = 1] = "BeforeDragging", e[e.WhileDragging = 2] = "WhileDragging";
})(mVn || (mVn = {}));
var saa;
(function (e) {
  e.Optimized = "optimized";
})(saa || (saa = {}));
var Tem = new Map();
function Aqy(e, t) {
  let {
    dragging: n,
    dependencies: i,
    config: r
  } = t;
  const [s, o] = ume(null),
    {
      frequency: a,
      measure: c,
      strategy: l
    } = r,
    u = qz(e),
    h = b(),
    p = lVn(h),
    g = KIe(function (y) {
      y === void 0 && (y = []), !p.current && o(w => w === null ? y : w.concat(y.filter(E => !w.includes(E))));
    }, [p]),
    f = qz(null),
    v = uVn(y => {
      if (h && !n) return Tem;
      if (!y || y === Tem || u.current !== e || s != null) {
        const w = new Map();
        for (let E of e) {
          if (!E) continue;
          if (s && s.length > 0 && !s.includes(E.id) && E.rect.current) {
            w.set(E.id, E.rect.current);
            continue;
          }
          const x = E.node.current,
            A = x ? new Joa(c(x), x) : null;
          E.rect.current = A, A && w.set(E.id, A);
        }
        return w;
      }
      return y;
    }, [e, s, n, h, c]);
  return d7(() => {
    u.current = e;
  }, [e]), d7(() => {
    h || g();
  }, [n, h]), d7(() => {
    s && s.length > 0 && o(null);
  }, [JSON.stringify(s)]), d7(() => {
    h || typeof a != "number" || f.current !== null || (f.current = setTimeout(() => {
      g(), f.current = null;
    }, a));
  }, [a, h, g, ...i]), {
    droppableRects: v,
    measureDroppableContainers: g,
    measuringScheduled: s != null
  };
  function b() {
    switch (l) {
      case mVn.Always:
        return !1;
      case mVn.BeforeDragging:
        return n;
      default:
        return !n;
    }
  }
}
function oaa(e, t) {
  return uVn(n => e ? n || (typeof t == "function" ? t(e) : e) : null, [t, e]);
}
function Rqy(e, t) {
  return oaa(e, t);
}
function Mqy(e) {
  let {
    callback: t,
    disabled: n
  } = e;
  const i = wkr(t),
    r = h7(() => {
      if (n || typeof window > "u" || typeof window.MutationObserver > "u") return;
      const {
        MutationObserver: s
      } = window;
      return new s(i);
    }, [i, n]);
  return d7(() => () => r?.disconnect(), [r]), r;
}
function Mkr(e) {
  let {
    callback: t,
    disabled: n
  } = e;
  const i = wkr(t),
    r = h7(() => {
      if (n || typeof window > "u" || typeof window.ResizeObserver > "u") return;
      const {
        ResizeObserver: s
      } = window;
      return new s(i);
    }, [n]);
  return d7(() => () => r?.disconnect(), [r]), r;
}
function Dqy(e) {
  return new Joa(qen(e), e);
}