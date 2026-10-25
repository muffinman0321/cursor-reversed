function wZe(e, t, n = !0) {
  return e.filter(r => r.parentId === t).flatMap(r => [...(!n || r.context?.open ? [r] : []), ...wZe(e, r.id, n)]);
}
function Tyl(e, t) {
  let n = [],
    i = e.find(r => r.id === t)?.parentId;
  for (; i;) {
    const r = e.find(s => s.id === i);
    i = r?.parentId, r && (n = n.concat(r));
  }
  return n;
}
var yAi = W({
  "nodes.js"() {
    I();
  }
});
function t8(e) {
  e.preventDefault(), e.stopPropagation();
}
function eaf(e) {
  return "nativeEvent" in e;
}
function SAi(e) {
  return e.pointerType === "" && e.isTrusted ? !0 : X6t && e.pointerType ? e.type === "click" && e.buttons === 1 : e.detail === 0 && !e.pointerType;
}
function pys(e) {
  return dAi ? !1 : !X6t && e.width === 0 && e.height === 0 || X6t && e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "mouse" || e.width < 1 && e.height < 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "touch";
}
function CZe(e, t) {
  const n = ["mouse", "pen"];
  return t || n.push("", void 0), n.includes(e);
}
function taf(e) {
  const t = e.type;
  return t === "click" || t === "mousedown" || t === "keydown" || t === "keyup";
}
var eX = W({
  "event.js"() {
    I(), X6e(), ays();
  }
});
function mys(e, t, n) {
  return Jue(e, t_e(t, n));
}
function e_e(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function tX(e) {
  return e.split("-")[0];
}
function Lee(e) {
  return e.split("-")[1];
}
function gys(e) {
  return e === "x" ? "y" : "x";
}
function kAi(e) {
  return e === "y" ? "height" : "width";
}
function Que(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function wAi(e) {
  return gys(Que(e));
}
function Eyl(e, t, n) {
  n === void 0 && (n = !1);
  const i = Lee(e),
    r = wAi(e),
    s = kAi(r);
  let o = r === "x" ? i === (n ? "end" : "start") ? "right" : "left" : i === "start" ? "bottom" : "top";
  return t.reference[s] > t.floating[s] && (o = TAi(o)), [o, TAi(o)];
}
function naf(e) {
  const t = TAi(e);
  return [CAi(e), t, CAi(t)];
}
function CAi(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
function iaf(e, t, n) {
  switch (e) {
    case "top":
    case "bottom":
      return n ? t ? yys : bys : t ? bys : yys;
    case "left":
    case "right":
      return t ? xyl : Ayl;
    default:
      return [];
  }
}
function raf(e, t, n, i) {
  const r = Lee(e);
  let s = iaf(tX(e), n === "start", i);
  return r && (s = s.map(o => o + "-" + r), t && (s = s.concat(s.map(CAi)))), s;
}
function TAi(e) {
  const t = tX(e);
  return Iyl[t] + e.slice(t.length);
}
function saf(e) {
  var t, n, i, r;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (i = e.bottom) != null ? i : 0,
    left: (r = e.left) != null ? r : 0
  };
}
function EAi(e) {
  return typeof e != "number" ? saf(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function Z6e(e) {
  const {
    x: t,
    y: n,
    width: i,
    height: r
  } = e;
  return {
    width: i,
    height: r,
    top: n,
    left: t,
    right: t + i,
    bottom: n + r,
    x: t,
    y: n
  };
}
var fys,
  vys,
  _ys,
  t_e,
  Jue,
  C_t,
  bDe,
  yDe,
  Iyl,
  bys,
  yys,
  xyl,
  Ayl,
  TZe = W({
    "floating-ui.utils.js"() {
      I(), fys = ["top", "right", "bottom", "left"], vys = ["start", "end"], _ys = fys.reduce((e, t) => e.concat(t, t + "-" + vys[0], t + "-" + vys[1]), []), t_e = Math.min, Jue = Math.max, C_t = Math.round, bDe = Math.floor, yDe = e => ({
        x: e,
        y: e
      }), Iyl = {
        left: "right",
        right: "left",
        bottom: "top",
        top: "bottom"
      }, bys = ["left", "right"], yys = ["right", "left"], xyl = ["top", "bottom"], Ayl = ["bottom", "top"];
    }
  });
function IAi(e, t, n) {
  return Math.floor(e / t) !== n;
}
function EZe(e, t) {
  return t < 0 || t >= e.length;
}
function xAi(e, t) {
  return dG(e.current, {
    disabledIndices: t
  });
}
function Sys(e, t) {
  return dG(e.current, {
    decrement: !0,
    startingIndex: e.current.length,
    disabledIndices: t
  });
}
function dG(e, {
  startingIndex: t = -1,
  decrement: n = !1,
  disabledIndices: i,
  amount: r = 1
} = {}) {
  let s = t;
  do s += n ? -r : r; while (s >= 0 && s <= e.length - 1 && IZe(e, s, i));
  return s;
}
function oaf(e, {
  event: t,
  orientation: n,
  loopFocus: i,
  onLoop: r,
  rtl: s,
  cols: o,
  disabledIndices: a,
  minIndex: c,
  maxIndex: l,
  prevIndex: u,
  stopEvent: h = !1
}) {
  let p = u,
    g;
  if (t.key === pAi ? g = "up" : t.key === S0n && (g = "down"), g) {
    const f = [],
      v = [];
    let b = !1,
      y = 0;
    {
      let O = null,
        F = -1;
      e.forEach((H, B) => {
        if (H == null) return;
        y += 1;
        const G = H.closest('[role="row"]');
        G && (b = !0), (G !== O || F === -1) && (O = G, F += 1, f[F] = []), f[F].push(B), v[B] = F;
      });
    }
    let w = !1,
      E = 0;
    if (b) for (const O of f) {
      const F = O.length;
      F > E && (E = F), F !== o && (w = !0);
    }
    const x = w && y < e.length,
      A = E || o,
      M = O => {
        if (!w || u === -1) return;
        const F = v[u];
        if (F == null) return;
        const H = f[F].indexOf(u),
          B = O === "up" ? -1 : 1;
        for (let G = F + B, j = 0; j < f.length; j += 1, G += B) {
          if (G < 0 || G >= f.length) {
            if (!i || x) return;
            if (G = G < 0 ? f.length - 1 : 0, r) {
              const z = Math.min(H, f[G].length - 1),
                Y = f[G][z] ?? f[G][0],
                Z = r(t, u, Y);
              G = v[Z] ?? G;
            }
          }
          const q = f[G];
          for (let z = Math.min(H, q.length - 1); z >= 0; z -= 1) {
            const Y = q[z];
            if (!IZe(e, Y, a)) return Y;
          }
        }
      },
      D = O => {
        if (!x || u === -1) return;
        const F = u % A,
          H = O === "up" ? -A : A,
          B = l - l % A,
          G = bDe(l / A) + 1;
        for (let j = u - F + H, q = 0; q < G; q += 1, j += H) {
          if (j < 0 || j > l) {
            if (!i) return;
            j = j < 0 ? B : 0;
          }
          const z = Math.min(j + A - 1, l);
          for (let Y = Math.min(j + F, z); Y >= j; Y -= 1) if (!IZe(e, Y, a)) return Y;
        }
      };
    h && t8(t);
    const L = M(g) ?? D(g);
    if (L !== void 0) p = L;else if (u === -1) p = g === "up" ? l : c;else if (p = dG(e, {
      startingIndex: u,
      amount: A,
      decrement: g === "up",
      disabledIndices: a
    }), i) {
      if (g === "up" && (u - A < c || p < 0)) {
        const O = u % A,
          F = l % A,
          H = l - (F - O);
        F === O ? p = l : p = F > O ? H : H - A, r && (p = r(t, u, p));
      }
      g === "down" && u + A > l && (p = dG(e, {
        startingIndex: u % A - A,
        amount: A,
        disabledIndices: a
      }), r && (p = r(t, u, p)));
    }
    EZe(e, p) && (p = u);
  }
  if (n === "both") {
    const f = bDe(u / o);
    t.key === (s ? bZe : yZe) && (h && t8(t), u % o !== o - 1 ? (p = dG(e, {
      startingIndex: u,
      disabledIndices: a
    }), i && IAi(p, o, f) && (p = dG(e, {
      startingIndex: u - u % o - 1,
      disabledIndices: a
    }), r && (p = r(t, u, p)))) : i && (p = dG(e, {
      startingIndex: u - u % o - 1,
      disabledIndices: a
    }), r && (p = r(t, u, p))), IAi(p, o, f) && (p = u)), t.key === (s ? yZe : bZe) && (h && t8(t), u % o !== 0 ? (p = dG(e, {
      startingIndex: u,
      decrement: !0,
      disabledIndices: a
    }), i && IAi(p, o, f) && (p = dG(e, {
      startingIndex: u + (o - u % o),
      decrement: !0,
      disabledIndices: a
    }), r && (p = r(t, u, p)))) : i && (p = dG(e, {
      startingIndex: u + (o - u % o),
      decrement: !0,
      disabledIndices: a
    }), r && (p = r(t, u, p))), IAi(p, o, f) && (p = u));
    const v = bDe(l / o) === f;
    EZe(e, p) && (i && v ? (p = t.key === (s ? yZe : bZe) ? l : dG(e, {
      startingIndex: u - u % o - 1,
      disabledIndices: a
    }), r && (p = r(t, u, p))) : p = u);
  }
  return p;
}
function IZe(e, t, n) {
  if (typeof n == "function" ? n(t) : n?.includes(t) ?? !1) return !0;
  const r = e[t];
  return r ? !AAi(r) || r.matches(":disabled") ? !0 : !n && (r.hasAttribute("disabled") || r.getAttribute("aria-disabled") === "true") : !1;
}
function aaf(e) {
  return e.visibility === "hidden" || e.visibility === "collapse";
}
function AAi(e, t = e ? zY(e) : null) {
  return !e || !e.isConnected || !t || aaf(t) ? !1 : typeof e.checkVisibility == "function" ? e.checkVisibility() : t.display !== "none" && t.display !== "contents";
}
var Q6t = W({
  "composite.js"() {
    I(), TZe(), Uw(), eX(), mAi();
  }
});
function caf(e) {
  const t = e.assignedSlot;
  if (t) return t;
  if (e.parentElement) return e.parentElement;
  const n = e.getRootNode();
  return JXe(n) ? n.host : null;
}
function kys(e) {
  for (const t of Array.from(e.children)) if (M$(t) === "summary") return t;
  return null;
}
function laf(e, t) {
  const n = kys(t);
  return !!n && (e === n || Gm(n, e));
}
function Ryl(e) {
  const t = e ? M$(e) : "";
  return e != null && e.matches(Hyl) && (t !== "summary" || e.parentElement != null && M$(e.parentElement) === "details" && kys(e.parentElement) === e) && (t !== "details" || kys(e) == null) && (t !== "input" || e.type !== "hidden");
}
function Myl(e) {
  if (!Ryl(e) || !e.isConnected || e.matches(":disabled")) return !1;
  for (let t = e; t; t = caf(t)) {
    const n = t !== e,
      i = M$(t) === "slot";
    if (t.hasAttribute("inert") || n && M$(t) === "details" && !t.open && !laf(e, t) || t.hasAttribute("hidden") || !i && !uaf(t, n)) return !1;
  }
  return !0;
}
function uaf(e, t) {
  const n = zY(e);
  return t ? n.display !== "none" : AAi(e, n);
}
function Dyl(e) {
  const t = e.tabIndex;
  if (t < 0) {
    const n = M$(e);
    if (n === "details" || n === "audio" || n === "video" || Uk(e) && e.isContentEditable) return 0;
  }
  return t;
}
function wys(e) {
  if (M$(e) !== "input") return null;
  const t = e;
  return t.type === "radio" && t.name !== "" ? t : null;
}
function daf(e, t) {
  const n = wys(e);
  if (!n) return !0;
  const i = t.find(r => {
    const s = wys(r);
    return s?.name === n.name && s.form === n.form && s.checked;
  });
  return i ? i === n : t.find(r => {
    const s = wys(r);
    return s?.name === n.name && s.form === n.form;
  }) === n;
}
function Pyl(e) {
  if (Uk(e) && M$(e) === "slot") {
    const t = e.assignedElements({
      flatten: !0
    });
    if (t.length > 0) return t;
  }
  return Uk(e) && e.shadowRoot ? Array.from(e.shadowRoot.children) : Array.from(e.children);
}
function Lyl(e, t) {
  Pyl(e).forEach(n => {
    Ryl(n) && t.push(n), Lyl(n, t);
  });
}
function Nyl(e, t, n) {
  Pyl(e).forEach(i => {
    Uk(i) && i.matches(t) && n.push(i), Nyl(i, t, n);
  });
}
function Cys(e) {
  return Myl(e) && Dyl(e) >= 0;
}
function Oyl(e) {
  const t = [];
  return Lyl(e, t), t.filter(Myl);
}
function k0n(e) {
  const t = Oyl(e);
  return t.filter(n => Dyl(n) >= 0 && daf(n, t));
}
function Fyl(e, t) {
  const n = k0n(e),
    i = n.length;
  if (i === 0) return;
  const r = eq($k(e)),
    s = n.indexOf(r),
    o = s === -1 ? t === 1 ? 0 : i - 1 : s + t;
  return n[o];
}
function Tys(e) {
  return Fyl($k(e).body, 1) || e;
}
function Byl(e) {
  return Fyl($k(e).body, -1) || e;
}
function Uyl(e, t) {
  if (!e) return null;
  const n = k0n($k(e).body),
    i = n.length;
  if (i === 0) return null;
  const r = n.indexOf(e);
  if (r === -1) return null;
  const s = (r + t + i) % i;
  return n[s];
}
function haf(e) {
  return Uyl(e, 1);
}
function paf(e) {
  return Uyl(e, -1);
}
function J6t(e, t) {
  const n = t || e.currentTarget,
    i = e.relatedTarget;
  return !i || !Gm(n, i);
}
function maf(e) {
  k0n(e).forEach(n => {
    n.dataset.tabindex = n.getAttribute("tabindex") || "", n.setAttribute("tabindex", "-1");
  });
}
function $yl(e) {
  const t = [];
  Nyl(e, "[data-tabindex]", t), t.forEach(n => {
    const i = n.dataset.tabindex;
    delete n.dataset.tabindex, i ? n.setAttribute("tabindex", i) : n.removeAttribute("tabindex");
  });
}
var Hyl,
  Eys = W({
    "tabbable.js"() {
      I(), Uw(), O6(), Q6t(), fN(), Hyl = 'a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]';
    }
  });
function Wyl(e, t) {
  const n = CR(e);
  return Bl(() => (t(n), () => {
    t(i => i === n ? void 0 : i);
  }), [n, t]), n;
}
var Gyl = W({
  "useRegisteredLabelId.js"() {
    I(), of(), TR();
  }
});
function gaf(e = {}) {
  const {
      id: t,
      fallbackControlId: n,
      native: i = !1,
      setLabelId: r,
      focusControl: s
    } = e,
    {
      controlId: o,
      setLabelId: a
    } = ZY(),
    c = Dl(g => {
      a(g), r?.(g);
    }),
    l = Wyl(t, c),
    u = o ?? n;
  function h(g) {
    if (s) {
      s(g, u);
      return;
    }
    if (!u) return;
    const f = $k(g.currentTarget).getElementById(u);
    Uk(f) && faf(f);
  }
  function p(g) {
    cF(g.nativeEvent)?.closest("button,input,select,textarea") || (!g.defaultPrevented && g.detail > 1 && g.preventDefault(), !i && h(g));
  }
  return i ? {
    id: l,
    htmlFor: u,
    onMouseDown: p
  } : {
    id: l,
    onClick: p,
    onPointerDown(g) {
      g.preventDefault();
    }
  };
}
function faf(e) {
  e.focus({
    focusVisible: !0
  });
}
var vaf = W({
    "useLabel.js"() {
      I(), Uw(), O6(), ay(), Gyl(), QY(), fN();
    }
  }),
  Iys,
  xZe,
  T_t,
  AZe = W({
    "visuallyHidden.js"() {
      I(), Iys = {
        clipPath: "inset(50%)",
        overflow: "hidden",
        whiteSpace: "nowrap",
        border: 0,
        padding: 0,
        width: 1,
        height: 1,
        margin: -1
      }, xZe = {
        ...Iys,
        position: "fixed",
        top: 0,
        left: 0
      }, T_t = {
        ...Iys,
        position: "absolute"
      };
    }
  });
import * as _af from "./react-runtime/react/esm-index-production.js";
function jyl(e) {
  const t = _af.useRef(!0);
  t.current && (t.current = !1, e());
}
var Vyl = W({
  "useOnFirstRender.js"() {
    I();
  }
});
import * as baf from "./react-runtime/react/esm-index-production.js";
function yaf(e) {
  const [t, n] = baf.useState({
    current: e,
    previous: null
  });
  return Object.is(e, t.current) || n({
    current: e,
    previous: t.current
  }), t.previous;
}
var Saf = W({
  "usePreviousValue.js"() {
    I();
  }
});
function xys(e) {
  return e == null || e.hasAttribute("disabled") || e.getAttribute("aria-disabled") === "true";
}
var Ays = W({
  "isElementDisabled.js"() {
    I();
  }
});
import * as e4t from "./react-runtime/react/esm-index-production.js";
function Nee({
  controlled: e,
  default: t,
  name: n,
  state: i = "value"
}) {
  const {
      current: r
    } = e4t.useRef(e !== void 0),
    [s, o] = e4t.useState(t),
    a = r && e !== void 0 ? e : s;
  if (process.env.NODE_ENV !== "production") {
    e4t.useEffect(() => {
      r !== (e !== void 0) && tZe([`A component is changing the ${r ? "" : "un"}controlled ${i} state of ${n} to be ${r ? "un" : ""}controlled.`, "Elements should not switch from uncontrolled to controlled (or vice versa).", `Decide between using a controlled or uncontrolled ${n} element for the lifetime of the component.`, "The nature of the state is determined during the first render. It's considered controlled if the value is not `undefined`.", "More info: https://fb.me/react-controlled-components"].join(`
`));
    }, [i, n, e]);
    const {
      current: l
    } = e4t.useRef(t);
    e4t.useEffect(() => {
      !r && qyl(l) !== qyl(t) && tZe([`A component is changing the default ${i} state of an uncontrolled ${n} after being initialized. To suppress this warning opt to use a controlled ${n}.`].join(`
`));
    }, [t]);
  }
  const c = e4t.useCallback(l => {
    r || o(l);
  }, []);
  return [a, c];
}
function qyl(e) {
  let t = 0;
  const n = new WeakMap();
  try {
    return JSON.stringify(e, function (s, o) {
      if (!(s === "_owner" && this != null && typeof this == "object" && "$$typeof" in this)) {
        if (typeof o == "bigint") return `__bigint__:${o}`;
        if (o !== null && typeof o == "object") {
          const a = n.get(o);
          if (a !== void 0) return `__object__:${a}`;
          n.set(o, t), t += 1;
        }
        return o;
      }
    }) ?? `__top__:${typeof e}`;
  } catch {
    return "__unserializable__";
  }
}
var n_e = W({
  "useControlled.js"() {
    I(), rIi();
  }
});
function vN(e) {
  const t = oF(kaf, e).current;
  return t.next = e, Bl(t.effect), t;
}
function kaf(e) {
  const t = {
    current: e,
    next: e,
    effect: () => {
      t.current = t.next;
    }
  };
  return t;
}
var SDe = W({
  "useValueAsRef.js"() {
    I(), of(), R$();
  }
});
import * as waf from "./react-runtime/react/esm-index-production.js";
function Caf() {
  return MAi;
}
function Taf(e) {
  RAi.push(e);
}
function t4t(e) {
  const t = (n, i) => {
    const r = oF(Eaf).current;
    let s;
    try {
      MAi = r;
      for (const o of RAi) o.before(r);
      s = e(n, i);
      for (const o of RAi) o.after(r);
      r.didInitialize = !0;
    } finally {
      MAi = void 0;
    }
    return s;
  };
  return t.displayName = e.displayName || e.name, t;
}
function w0n(e) {
  return waf.forwardRef(t4t(e));
}
function Eaf() {
  return {
    didInitialize: !1
  };
}
var RAi,
  MAi,
  P0e = W({
    "fastHooks.js"() {
      I(), R$(), RAi = [], MAi = void 0;
    }
  });
import * as Iaf from "./react-runtime/react/esm-index-production.js";
function zyl(e, t, n, i, r) {
  return Yyl(e, t, n, i, r);
}
function xaf(e, t, n, i, r) {
  const s = Iaf.useCallback(() => t(e.getSnapshot(), n, i, r), [e, t, n, i, r]);
  return h_t.useSyncExternalStore(e.subscribe, s, s);
}
function Aaf(e, t, n, i, r) {
  const s = Caf();
  if (!s) return xaf(e, t, n, i, r);
  const o = s.syncIndex;
  s.syncIndex += 1;
  let a;
  return s.didInitialize ? (a = s.syncHooks[o], (a.store !== e || a.selector !== t || !Object.is(a.a1, n) || !Object.is(a.a2, i) || !Object.is(a.a3, r)) && (a.store !== e && (s.didChangeStore = !0), a.store = e, a.selector = t, a.a1 = n, a.a2 = i, a.a3 = r, a.value = t(e.getSnapshot(), n, i, r))) : (a = {
    store: e,
    selector: t,
    a1: n,
    a2: i,
    a3: r,
    value: t(e.getSnapshot(), n, i, r)
  }, s.syncHooks.push(a)), a.value;
}
function Raf(e, t, n, i, r) {
  return Wbs.useSyncExternalStoreWithSelector(e.subscribe, e.getSnapshot, e.getSnapshot, s => t(s, n, i, r));
}
var Kyl,
  Yyl,
  Xyl = W({
    "useStore.js"() {
      I(), Jxi(), Cbl(), Xgs(), P0e(), Kyl = Ygs(19), Yyl = Kyl ? Aaf : Raf, Taf({
        before(e) {
          e.syncIndex = 0, e.didInitialize || (e.syncTick = 1, e.syncHooks = [], e.didChangeStore = !0, e.getSnapshot = () => {
            let t = !1;
            for (let n = 0; n < e.syncHooks.length; n += 1) {
              const i = e.syncHooks[n],
                r = i.selector(i.store.state, i.a1, i.a2, i.a3);
              Object.is(i.value, r) || (t = !0, i.value = r);
            }
            return t && (e.syncTick += 1), e.syncTick;
          });
        },
        after(e) {
          e.syncHooks.length > 0 && (e.didChangeStore && (e.didChangeStore = !1, e.subscribe = t => {
            const n = new Set();
            for (const r of e.syncHooks) n.add(r.store);
            const i = [];
            for (const r of n) i.push(r.subscribe(t));
            return () => {
              for (const r of i) r();
            };
          }), h_t.useSyncExternalStore(e.subscribe, e.getSnapshot, e.getSnapshot));
        }
      });
    }
  }),
  Zyl,
  Qyl,
  Rys,
  Jyl,
  Maf = W({
    "Store.js"() {
      I(), Xyl(), Zyl = Object.defineProperty, Qyl = (e, t, n) => t in e ? Zyl(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, Rys = (e, t, n) => Qyl(e, typeof t != "symbol" ? t + "" : t, n), Jyl = class {
        constructor(e) {
          Rys(this, "subscribe", t => (this.listeners.add(t), () => {
            this.listeners.delete(t);
          })), Rys(this, "getSnapshot", () => this.state), this.state = e, this.listeners = new Set(), this.updateTick = 0;
        }
        static create(e) {
          return new this(e);
        }
        setState(e) {
          if (this.state === e) return;
          this.state = e, this.updateTick += 1;
          const t = this.updateTick;
          for (const n of this.listeners) {
            if (t !== this.updateTick) return;
            n(e);
          }
        }
        update(e) {
          for (const t in e) if (!Object.is(this.state[t], e[t])) {
            this.setState({
              ...this.state,
              ...e
            });
            return;
          }
        }
        set(e, t) {
          Object.is(this.state[e], t) || this.setState({
            ...this.state,
            [e]: t
          });
        }
        notifyAll() {
          const e = {
            ...this.state
          };
          this.setState(e);
        }
        use(e, t, n, i) {
          return zyl(this, e, t, n, i);
        }
      };
    }
  });
import * as E_t from "./react-runtime/react/esm-index-production.js";
var kDe,
  Q6e = W({
    "ReactStore.js"() {
      I(), Maf(), Xyl(), ay(), of(), e0(), kDe = class extends Jyl {
        constructor(e, t = {}, n) {
          super(e), this.context = t, this.selectors = n;
        }
        useSyncedValue(e, t) {
          E_t.useDebugValue(e);
          const n = this;
          Bl(() => {
            n.state[e] !== t && n.set(e, t);
          }, [n, e, t]);
        }
        useSyncedValueWithCleanup(e, t) {
          const n = this;
          Bl(() => (n.state[e] !== t && n.set(e, t), () => {
            n.set(e, void 0);
          }), [n, e, t]);
        }
        useSyncedValues(e) {
          const t = this;
          if (process.env.NODE_ENV !== "production") {
            E_t.useDebugValue(e, s => Object.keys(s));
            const i = E_t.useRef(Object.keys(e)).current,
              r = Object.keys(e);
            (i.length !== r.length || i.some((s, o) => s !== r[o])) && console.error("ReactStore.useSyncedValues expects the same prop keys on every render. Keys should be stable.");
          }
          const n = Object.values(e);
          Bl(() => {
            t.update(e);
          }, [t, ...n]);
        }
        useControlledProp(e, t) {
          E_t.useDebugValue(e);
          const n = this,
            i = t !== void 0;
          if (Bl(() => {
            i && !Object.is(n.state[e], t) && n.setState({
              ...n.state,
              [e]: t
            });
          }, [n, e, t, i]), process.env.NODE_ENV !== "production") {
            const r = this.controlledValues ?? (this.controlledValues = new Map());
            r.has(e) || r.set(e, i);
            const s = r.get(e);
            s !== void 0 && s !== i && console.error(`A component is changing the ${i ? "" : "un"}controlled state of ${e.toString()} to be ${i ? "un" : ""}controlled. Elements should not switch from uncontrolled to controlled (or vice versa).`);
          }
        }
        select(e, t, n, i) {
          const r = this.selectors[e];
          return r(this.state, t, n, i);
        }
        useState(e, t, n, i) {
          return E_t.useDebugValue(e), zyl(this, this.selectors[e], t, n, i);
        }
        useContextCallback(e, t) {
          E_t.useDebugValue(e);
          const n = Dl(t ?? Bw);
          this.context[e] = n;
        }
        useStateSetter(e) {
          const t = E_t.useRef(void 0);
          return t.current === void 0 && (t.current = n => {
            this.set(e, n);
          }), t.current;
        }
        observe(e, t) {
          let n;
          typeof e == "function" ? n = e : n = this.selectors[e];
          let i = n(this.state);
          return t(i, i, this), this.subscribe(r => {
            const s = n(r);
            if (!Object.is(i, s)) {
              const o = i;
              i = s, t(s, o, this);
            }
          });
        }
      };
    }
  });
function wDe(...e) {
  return () => {
    for (let t = 0; t < e.length; t += 1) {
      const n = e[t];
      n && n();
    }
  };
}
var n4t = W({
  "mergeCleanups.js"() {
    I();
  }
});
function VS(e, t, n, i) {
  return e.addEventListener(t, n, i), () => {
    e.removeEventListener(t, n, i);
  };
}
var ede = W({
  "addEventListener.js"() {
    I();
  }
});
import * as eSl from "./react-runtime/react/esm-index-production.js";
function tSl() {
  const [, e] = eSl.useState({});
  return eSl.useCallback(() => {
    e({});
  }, []);
}
var nSl = W({
  "useForcedRerendering.js"() {
    I();
  }
});
import * as Daf from "./react-runtime/react/esm-index-production.js";
function DAi(e) {
  Daf.useEffect(e, ZU);
}
var PAi = W({
  "useOnMount.js"() {
    I(), e0();
  }
});
function i4t() {
  const e = oF(Dse.create).current;
  return DAi(e.disposeEffect), e;
}
var iSl,
  rSl,
  CDe,
  C0n,
  Mys,
  sSl,
  T0n,
  Dse,
  J6e = W({
    "useAnimationFrame.js"() {
      I(), R$(), PAi(), iSl = Object.defineProperty, rSl = (e, t, n) => t in e ? iSl(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, CDe = (e, t, n) => rSl(e, typeof t != "symbol" ? t + "" : t, n), C0n = null, Mys = globalThis.requestAnimationFrame, sSl = class {
        constructor() {
          CDe(this, "callbacks", []), CDe(this, "callbacksCount", 0), CDe(this, "nextId", 1), CDe(this, "startId", 1), CDe(this, "isScheduled", !1), CDe(this, "tick", e => {
            this.isScheduled = !1;
            const t = this.callbacks,
              n = this.callbacksCount;
            if (this.callbacks = [], this.callbacksCount = 0, this.startId = this.nextId, n > 0) for (let i = 0; i < t.length; i += 1) t[i]?.(e);
          });
        }
        request(e) {
          const t = this.nextId;
          this.nextId += 1, this.callbacks.push(e), this.callbacksCount += 1;
          const n = process.env.NODE_ENV !== "production" && Mys !== requestAnimationFrame && (Mys = requestAnimationFrame, !0);
          return (!this.isScheduled || n) && (requestAnimationFrame(this.tick), this.isScheduled = !0), t;
        }
        cancel(e) {
          const t = e - this.startId;
          t < 0 || t >= this.callbacks.length || this.callbacks[t] !== null && (this.callbacks[t] = null, this.callbacksCount -= 1);
        }
      }, T0n = new sSl(), Dse = class hXm {
        constructor() {
          CDe(this, "currentId", C0n), CDe(this, "cancel", () => {
            this.currentId !== C0n && (T0n.cancel(this.currentId), this.currentId = C0n);
          }), CDe(this, "disposeEffect", () => this.cancel);
        }
        static create() {
          return new hXm();
        }
        static request(t) {
          return T0n.request(t);
        }
        static cancel(t) {
          return T0n.cancel(t);
        }
        request(t) {
          this.cancel(), this.currentId = T0n.request(() => {
            this.currentId = C0n, t();
          });
        }
      };
    }
  });
function tL() {
  const e = oF(i_e.create).current;
  return DAi(e.disposeEffect), e;
}
var oSl,
  aSl,
  LAi,
  r4t,
  i_e,
  lF = W({
    "useTimeout.js"() {
      I(), R$(), PAi(), oSl = Object.defineProperty, aSl = (e, t, n) => t in e ? oSl(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, LAi = (e, t, n) => aSl(e, typeof t != "symbol" ? t + "" : t, n), r4t = 0, i_e = class pXm {
        constructor() {
          LAi(this, "currentId", r4t), LAi(this, "clear", () => {
            this.currentId !== r4t && (clearTimeout(this.currentId), this.currentId = r4t);
          }), LAi(this, "disposeEffect", () => this.clear);
        }
        static create() {
          return new pXm();
        }
        start(t, n) {
          this.clear(), this.currentId = setTimeout(() => {
            this.currentId = r4t, n();
          }, t);
        }
        isStarted() {
          return this.currentId !== r4t;
        }
      };
    }
  });
function Paf(e, t) {
  return t != null && !CZe(t) ? 0 : typeof e == "function" ? e() : e;
}
function I_t(e, t, n) {
  const i = Paf(e, n);
  return typeof i == "number" ? i : i?.[t];
}
function cSl(e) {
  return typeof e == "function" ? e() : e;
}
function lSl(e, t) {
  return t || e === "click" || e === "mousedown";
}
function Laf(e) {
  return e?.includes("mouse") && e !== "mousedown";
}
var NAi = W({
    "useHoverShared.js"() {
      I(), eX();
    }
  }),
  nL,
  r_e,
  w2,
  x_t,
  s4t,
  TDe,
  E0n,
  uSl,
  dSl,
  A_t,
  Pse,
  Dys,
  hSl,
  pSl,
  EDe,
  RZe,
  o4t,
  a4t,
  Pys,
  Lys,
  I0n,
  c4t,
  Nys,
  Oys,
  Fys,
  e4e,
  mSl,
  i_ = W({
    "reason-parts.js"() {
      I(), nL = "none", r_e = "trigger-press", w2 = "trigger-hover", x_t = "trigger-focus", s4t = "outside-press", TDe = "item-press", E0n = "close-press", uSl = "increment-press", dSl = "decrement-press", A_t = "input-change", Pse = "input-clear", Dys = "input-blur", hSl = "input-paste", pSl = "input-press", EDe = "focus-out", RZe = "escape-key", o4t = "list-navigation", a4t = "keyboard", Pys = "pointer", Lys = "wheel", I0n = "cancel-open", c4t = "sibling-open", Nys = "disabled", Oys = "missing", Fys = "initial", e4e = "imperative-action", mSl = "window-resize";
    }
  });
function ih(e, t, n, i) {
  let r = !1,
    s = !1;
  const o = i ?? BE;
  return {
    reason: e,
    event: t ?? new Event("base-ui"),
    cancel() {
      r = !0;
    },
    allowPropagation() {
      s = !0;
    },
    get isCanceled() {
      return r;
    },
    get isPropagationAllowed() {
      return s;
    },
    trigger: n,
    ...o
  };
}
function R_t(e, t, n) {
  const i = n ?? BE;
  return {
    reason: e,
    event: t ?? new Event("base-ui"),
    ...i
  };
}
var Zy = W({
  "createBaseUIEventDetails.js"() {
    I(), e0();
  }
});
import * as IDe from "./react-runtime/react/esm-index-production.js";
import { jsx as Naf } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Oaf(e, t) {
  e.current = t.current;
}
function Faf(e) {
  const {
      children: t,
      delay: n,
      timeoutMs: i = 0
    } = e,
    r = IDe.useRef(n),
    s = IDe.useRef(n),
    o = IDe.useRef(null),
    a = IDe.useRef(null),
    c = tL();
  return Bl(() => {
    if (s.current = n, !o.current) {
      r.current = n;
      return;
    }
    r.current = {
      open: I_t(r.current, "open"),
      close: I_t(n, "close")
    };
  }, [n, o, r, s]), Naf(OAi.Provider, {
    value: IDe.useMemo(() => ({
      hasProvider: !0,
      delayRef: r,
      initialDelayRef: s,
      currentIdRef: o,
      timeoutMs: i,
      currentContextRef: a,
      timeout: c
    }), [i, c]),
    children: t
  });
}
function Baf(e, t = {
  open: !1
}) {
  const {
      open: n
    } = t,
    i = "rootStore" in e ? e.rootStore : e,
    r = i.useState("floatingId"),
    s = IDe.useContext(OAi),
    {
      currentIdRef: o,
      delayRef: a,
      timeoutMs: c,
      initialDelayRef: l,
      currentContextRef: u,
      hasProvider: h,
      timeout: p
    } = s,
    [g, f] = IDe.useState(!1),
    v = IDe.useRef(n);
  return Bl(() => {
    v.current = n;
  }, [n]), Bl(() => {
    function b() {
      u.current?.setIsInstantPhase(!1), o.current = null, u.current = null, a.current = l.current, p.clear();
    }
    if (o.current && !n && o.current === r) {
      if (f(!1), c) {
        const y = r;
        return p.start(c, () => {
          i.select("open") || o.current && o.current !== y || b();
        }), () => {
          (v.current || o.current !== y) && p.clear();
        };
      }
      b();
    }
  }, [n, r, o, a, c, l, u, p, i]), Bl(() => {
    if (!n) return;
    const b = u.current,
      y = o.current;
    p.clear(), u.current = {
      onOpenChange: i.setOpen,
      setIsInstantPhase: f
    }, o.current = r, a.current = {
      open: 0,
      close: I_t(l.current, "close")
    }, y !== null && y !== r ? (f(!0), b?.setIsInstantPhase(!0), b?.onOpenChange(!1, ih(nL))) : (f(!1), b?.setIsInstantPhase(!1));
  }, [n, r, i, o, a, l, u, p]), Bl(() => () => {
    if (o.current === r) {
      if (u.current = null, !v.current) return;
      o.current = null, Oaf(a, l), p.clear();
    }
  }, [u, o, a, r, l, p]), IDe.useMemo(() => ({
    activeIdRef: o,
    hasProvider: h,
    delayRef: a,
    isInstantPhase: g
  }), [o, h, a, g]);
}
var OAi,
  gSl = W({
    "FloatingDelayGroup.js"() {
      I(), lF(), of(), NAi(), Zy(), i_(), OAi = IDe.createContext({
        hasProvider: !1,
        timeoutMs: 0,
        delayRef: {
          current: 0
        },
        initialDelayRef: {
          current: 0
        },
        timeout: new i_e(),
        currentIdRef: {
          current: null
        },
        currentContextRef: {
          current: null
        }
      }), process.env.NODE_ENV !== "production" && (OAi.displayName = "FloatingDelayGroupContext");
    }
  });
import * as fSl from "./react-runtime/react/esm-index-production.js";
import { jsx as Uaf } from "./react-runtime/react/esm-jsx-runtime-production.js";
var xDe,
  FAi = W({
    "FocusGuard.js"() {
      I(), of(), AZe(), dyl(), _Ze(), xDe = fSl.forwardRef(function (t, n) {
        const [i, r] = fSl.useState();
        return Bl(() => {
          oys && _De && r("button");
        }, []), Uaf("span", {
          ...t,
          ref: n,
          style: xZe,
          "aria-hidden": i ? void 0 : !0,
          ...{
            tabIndex: 0,
            role: i
          },
          "data-base-ui-focus-guard": ""
        });
      }), process.env.NODE_ENV !== "production" && (xDe.displayName = "FocusGuard");
    }
  });
function x0n(e) {
  return `data-base-ui-${e}`;
}
var BAi = W({
  "createAttribute.js"() {
    I();
  }
});
function UAi(e, t = {}) {
  const {
    preventScroll: n = !1,
    sync: i = !1,
    shouldFocus: r
  } = t;
  cancelAnimationFrame(A0n);
  function s() {
    r && !r() || e?.focus({
      preventScroll: n
    });
  }
  if (i) return s(), Bw;
  const o = requestAnimationFrame(s);
  return A0n = o, () => {
    A0n === o && (cancelAnimationFrame(o), A0n = 0);
  };
}
var A0n,
  vSl = W({
    "enqueueFocus.js"() {
      I(), e0(), A0n = 0;
    }
  });
function $af(e) {
  return HAi[e];
}
function _Sl(e) {
  return e ? JXe(e) ? e.host : _Sl(e.parentNode) : null;
}
function Haf(e, t, n, i, {
  mark: r = !0
}) {
  let s = null;
  i ? s = "inert" : n && (s = "aria-hidden");
  let o = null,
    a = null;
  const c = Uys(t, e),
    l = r ? Hys(t, $ys(c), new Set(c)) : [],
    u = [],
    h = [];
  if (s) {
    const p = $Ai[s],
      g = $af(s);
    a = g, o = p;
    const f = Uys(t, Array.from(t.querySelectorAll("[aria-live]"))),
      v = c.concat(f);
    Hys(t, $ys(v), new Set(v)).forEach(y => {
      const w = y.getAttribute(s),
        E = w !== null && w !== "false",
        x = (p.get(y) || 0) + 1;
      p.set(y, x), u.push(y), x === 1 && E && g.add(y), E || y.setAttribute(s, s === "inert" ? "" : "true");
    });
  }
  return r && l.forEach(p => {
    const g = (l4t.get(p) || 0) + 1;
    l4t.set(p, g), h.push(p), g === 1 && p.setAttribute(Bys, "");
  }), WAi += 1, () => {
    o && u.forEach(p => {
      const f = (o.get(p) || 0) - 1;
      o.set(p, f), f || (!a?.has(p) && s && p.removeAttribute(s), a?.delete(p));
    }), r && h.forEach(p => {
      const g = (l4t.get(p) || 0) - 1;
      l4t.set(p, g), g || p.removeAttribute(Bys);
    }), WAi -= 1, WAi || ($Ai.inert = new WeakMap(), $Ai["aria-hidden"] = new WeakMap(), HAi.inert = new WeakSet(), HAi["aria-hidden"] = new WeakSet(), l4t = new WeakMap());
  };
}
function bSl(e, t = {}) {
  const {
      ariaHidden: n = !1,
      inert: i = !1,
      mark: r = !0
    } = t,
    s = $k(e[0]).body;
  return Haf(e, s, n, i, {
    mark: r
  });
}