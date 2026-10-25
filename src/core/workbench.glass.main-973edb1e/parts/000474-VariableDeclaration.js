var KHe = L({
  "element.js"() {
    E(), tC(), fM(), Z3r(), cwh(), vaa();
  }
});
function $St(t, e, n = !0) {
  return t.filter(r => r.parentId === e).flatMap(r => [...(!n || r.context?.open ? [r] : []), ...$St(t, r.id, n)]);
}
function hwh(t, e) {
  let n = [],
    i = t.find(r => r.id === e)?.parentId;
  for (; i;) {
    const r = t.find(s => s.id === i);
    i = r?.parentId, r && (n = n.concat(r));
  }
  return n;
}
var rNr = L({
  "nodes.js"() {
    E();
  }
});
function Uz(t) {
  t.preventDefault(), t.stopPropagation();
}
function EC1(t) {
  return "nativeEvent" in t;
}
function sNr(t) {
  return t.pointerType === "" && t.isTrusted ? !0 : l1n && t.pointerType ? t.type === "click" && t.buttons === 1 : t.detail === 0 && !t.pointerType;
}
function waa(t) {
  return Y3r ? !1 : !l1n && t.width === 0 && t.height === 0 || l1n && t.width === 1 && t.height === 1 && t.pressure === 0 && t.detail === 0 && t.pointerType === "mouse" || t.width < 1 && t.height < 1 && t.pressure === 0 && t.detail === 0 && t.pointerType === "touch";
}
function HSt(t, e) {
  const n = ["mouse", "pen"];
  return e || n.push("", void 0), n.includes(t);
}
function IC1(t) {
  const e = t.type;
  return e === "click" || e === "mousedown" || e === "keydown" || e === "keyup";
}
var Loe = L({
  "event.js"() {
    E(), Iit(), vaa();
  }
});
function Caa(t, e, n) {
  return $0e(t, WRe(e, n));
}
function HRe(t, e) {
  return typeof t == "function" ? t(e) : t;
}
function Ooe(t) {
  return t.split("-")[0];
}
function khe(t) {
  return t.split("-")[1];
}
function Taa(t) {
  return t === "x" ? "y" : "x";
}
function oNr(t) {
  return t === "y" ? "height" : "width";
}
function j0e(t) {
  const e = t[0];
  return e === "t" || e === "b" ? "y" : "x";
}
function aNr(t) {
  return Taa(j0e(t));
}
function pwh(t, e, n) {
  n === void 0 && (n = !1);
  const i = khe(t),
    r = aNr(t),
    s = oNr(r);
  let o = r === "x" ? i === (n ? "end" : "start") ? "right" : "left" : i === "start" ? "bottom" : "top";
  return e.reference[s] > e.floating[s] && (o = cNr(o)), [o, cNr(o)];
}
function xC1(t) {
  const e = cNr(t);
  return [lNr(t), e, lNr(e)];
}
function lNr(t) {
  return t.includes("start") ? t.replace("start", "end") : t.replace("end", "start");
}
function AC1(t, e, n) {
  switch (t) {
    case "top":
    case "bottom":
      return n ? e ? Raa : Aaa : e ? Aaa : Raa;
    case "left":
    case "right":
      return e ? fwh : gwh;
    default:
      return [];
  }
}
function RC1(t, e, n, i) {
  const r = khe(t);
  let s = AC1(Ooe(t), n === "start", i);
  return r && (s = s.map(o => o + "-" + r), e && (s = s.concat(s.map(lNr)))), s;
}
function cNr(t) {
  const e = Ooe(t);
  return mwh[e] + t.slice(e.length);
}
function PC1(t) {
  var e, n, i, r;
  return {
    top: (e = t.top) != null ? e : 0,
    right: (n = t.right) != null ? n : 0,
    bottom: (i = t.bottom) != null ? i : 0,
    left: (r = t.left) != null ? r : 0
  };
}
function uNr(t) {
  return typeof t != "number" ? PC1(t) : {
    top: t,
    right: t,
    bottom: t,
    left: t
  };
}
function xit(t) {
  const {
    x: e,
    y: n,
    width: i,
    height: r
  } = t;
  return {
    width: i,
    height: r,
    top: n,
    left: e,
    right: e + i,
    bottom: n + r,
    x: e,
    y: n
  };
}
var Eaa,
  Iaa,
  xaa,
  WRe,
  $0e,
  $Ut,
  YHe,
  XHe,
  mwh,
  Aaa,
  Raa,
  fwh,
  gwh,
  WSt = L({
    "floating-ui.utils.js"() {
      E(), Eaa = ["top", "right", "bottom", "left"], Iaa = ["start", "end"], xaa = Eaa.reduce((t, e) => t.concat(e, e + "-" + Iaa[0], e + "-" + Iaa[1]), []), WRe = Math.min, $0e = Math.max, $Ut = Math.round, YHe = Math.floor, XHe = t => ({
        x: t,
        y: t
      }), mwh = {
        left: "right",
        right: "left",
        bottom: "top",
        top: "bottom"
      }, Aaa = ["left", "right"], Raa = ["right", "left"], fwh = ["top", "bottom"], gwh = ["bottom", "top"];
    }
  });
function dNr(t, e, n) {
  return Math.floor(t / e) !== n;
}
function GSt(t, e) {
  return e < 0 || e >= t.length;
}
function hNr(t, e) {
  return LZ(t.current, {
    disabledIndices: e
  });
}
function Paa(t, e) {
  return LZ(t.current, {
    decrement: !0,
    startingIndex: t.current.length,
    disabledIndices: e
  });
}
function LZ(t, {
  startingIndex: e = -1,
  decrement: n = !1,
  disabledIndices: i,
  amount: r = 1
} = {}) {
  let s = e;
  do s += n ? -r : r; while (s >= 0 && s <= t.length - 1 && qSt(t, s, i));
  return s;
}
function MC1(t, {
  event: e,
  orientation: n,
  loopFocus: i,
  onLoop: r,
  rtl: s,
  cols: o,
  disabledIndices: a,
  minIndex: l,
  maxIndex: c,
  prevIndex: u,
  stopEvent: d = !1
}) {
  let h = u,
    p;
  if (e.key === Q3r ? p = "up" : e.key === Xdi && (p = "down"), p) {
    const f = [],
      g = [];
    let _ = !1,
      b = 0;
    {
      let P = null,
        M = -1;
      t.forEach((N, O) => {
        if (N == null) return;
        b += 1;
        const U = N.closest('[role="row"]');
        U && (_ = !0), (U !== P || M === -1) && (P = U, M += 1, f[M] = []), f[M].push(O), g[O] = M;
      });
    }
    let y = !1,
      S = 0;
    if (_) for (const P of f) {
      const M = P.length;
      M > S && (S = M), M !== o && (y = !0);
    }
    const k = y && b < t.length,
      w = S || o,
      T = P => {
        if (!y || u === -1) return;
        const M = g[u];
        if (M == null) return;
        const N = f[M].indexOf(u),
          O = P === "up" ? -1 : 1;
        for (let U = M + O, j = 0; j < f.length; j += 1, U += O) {
          if (U < 0 || U >= f.length) {
            if (!i || k) return;
            if (U = U < 0 ? f.length - 1 : 0, r) {
              const H = Math.min(N, f[U].length - 1),
                W = f[U][H] ?? f[U][0],
                z = r(e, u, W);
              U = g[z] ?? U;
            }
          }
          const $ = f[U];
          for (let H = Math.min(N, $.length - 1); H >= 0; H -= 1) {
            const W = $[H];
            if (!qSt(t, W, a)) return W;
          }
        }
      },
      I = P => {
        if (!k || u === -1) return;
        const M = u % w,
          N = P === "up" ? -w : w,
          O = c - c % w,
          U = YHe(c / w) + 1;
        for (let j = u - M + N, $ = 0; $ < U; $ += 1, j += N) {
          if (j < 0 || j > c) {
            if (!i) return;
            j = j < 0 ? O : 0;
          }
          const H = Math.min(j + w - 1, c);
          for (let W = Math.min(j + M, H); W >= j; W -= 1) if (!qSt(t, W, a)) return W;
        }
      };
    d && Uz(e);
    const A = T(p) ?? I(p);
    if (A !== void 0) h = A;else if (u === -1) h = p === "up" ? c : l;else if (h = LZ(t, {
      startingIndex: u,
      amount: w,
      decrement: p === "up",
      disabledIndices: a
    }), i) {
      if (p === "up" && (u - w < l || h < 0)) {
        const P = u % w,
          M = c % w,
          N = c - (M - P);
        M === P ? h = c : h = M > P ? N : N - w, r && (h = r(e, u, h));
      }
      p === "down" && u + w > c && (h = LZ(t, {
        startingIndex: u % w - w,
        amount: w,
        disabledIndices: a
      }), r && (h = r(e, u, h)));
    }
    GSt(t, h) && (h = u);
  }
  if (n === "both") {
    const f = YHe(u / o);
    e.key === (s ? BSt : USt) && (d && Uz(e), u % o !== o - 1 ? (h = LZ(t, {
      startingIndex: u,
      disabledIndices: a
    }), i && dNr(h, o, f) && (h = LZ(t, {
      startingIndex: u - u % o - 1,
      disabledIndices: a
    }), r && (h = r(e, u, h)))) : i && (h = LZ(t, {
      startingIndex: u - u % o - 1,
      disabledIndices: a
    }), r && (h = r(e, u, h))), dNr(h, o, f) && (h = u)), e.key === (s ? USt : BSt) && (d && Uz(e), u % o !== 0 ? (h = LZ(t, {
      startingIndex: u,
      decrement: !0,
      disabledIndices: a
    }), i && dNr(h, o, f) && (h = LZ(t, {
      startingIndex: u + (o - u % o),
      decrement: !0,
      disabledIndices: a
    }), r && (h = r(e, u, h)))) : i && (h = LZ(t, {
      startingIndex: u + (o - u % o),
      decrement: !0,
      disabledIndices: a
    }), r && (h = r(e, u, h))), dNr(h, o, f) && (h = u));
    const g = YHe(c / o) === f;
    GSt(t, h) && (i && g ? (h = e.key === (s ? USt : BSt) ? c : LZ(t, {
      startingIndex: u - u % o - 1,
      disabledIndices: a
    }), r && (h = r(e, u, h))) : h = u);
  }
  return h;
}
function qSt(t, e, n) {
  if (typeof n == "function" ? n(e) : n?.includes(e) ?? !1) return !0;
  const r = t[e];
  return r ? !pNr(r) || r.matches(":disabled") ? !0 : !n && (r.hasAttribute("disabled") || r.getAttribute("aria-disabled") === "true") : !1;
}
function DC1(t) {
  return t.visibility === "hidden" || t.visibility === "collapse";
}
function pNr(t, e = t ? Roe(t) : null) {
  return !t || !t.isConnected || !e || DC1(e) ? !1 : typeof t.checkVisibility == "function" ? t.checkVisibility() : e.display !== "none" && e.display !== "contents";
}
var u1n = L({
  "composite.js"() {
    E(), WSt(), tC(), Loe(), Z3r();
  }
});
function NC1(t) {
  const e = t.assignedSlot;
  if (e) return e;
  if (t.parentElement) return t.parentElement;
  const n = t.getRootNode();
  return mSt(n) ? n.host : null;
}
function Maa(t) {
  for (const e of Array.from(t.children)) if (HY(e) === "summary") return e;
  return null;
}
function LC1(t, e) {
  const n = Maa(e);
  return !!n && (t === n || lg(n, t));
}
function vwh(t) {
  const e = t ? HY(t) : "";
  return t != null && t.matches(xwh) && (e !== "summary" || t.parentElement != null && HY(t.parentElement) === "details" && Maa(t.parentElement) === t) && (e !== "details" || Maa(t) == null) && (e !== "input" || t.type !== "hidden");
}
function _wh(t) {
  if (!vwh(t) || !t.isConnected || t.matches(":disabled")) return !1;
  for (let e = t; e; e = NC1(e)) {
    const n = e !== t,
      i = HY(e) === "slot";
    if (e.hasAttribute("inert") || n && HY(e) === "details" && !e.open && !LC1(t, e) || e.hasAttribute("hidden") || !i && !OC1(e, n)) return !1;
  }
  return !0;
}
function OC1(t, e) {
  const n = Roe(t);
  return e ? n.display !== "none" : pNr(t, n);
}
function bwh(t) {
  const e = t.tabIndex;
  if (e < 0) {
    const n = HY(t);
    if (n === "details" || n === "audio" || n === "video" || MC(t) && t.isContentEditable) return 0;
  }
  return e;
}
function Daa(t) {
  if (HY(t) !== "input") return null;
  const e = t;
  return e.type === "radio" && e.name !== "" ? e : null;
}
function FC1(t, e) {
  const n = Daa(t);
  if (!n) return !0;
  const i = e.find(r => {
    const s = Daa(r);
    return s?.name === n.name && s.form === n.form && s.checked;
  });
  return i ? i === n : e.find(r => {
    const s = Daa(r);
    return s?.name === n.name && s.form === n.form;
  }) === n;
}
function ywh(t) {
  if (MC(t) && HY(t) === "slot") {
    const e = t.assignedElements({
      flatten: !0
    });
    if (e.length > 0) return e;
  }
  return MC(t) && t.shadowRoot ? Array.from(t.shadowRoot.children) : Array.from(t.children);
}
function Swh(t, e) {
  ywh(t).forEach(n => {
    vwh(n) && e.push(n), Swh(n, e);
  });
}
function kwh(t, e, n) {
  ywh(t).forEach(i => {
    MC(i) && i.matches(e) && n.push(i), kwh(i, e, n);
  });
}
function Naa(t) {
  return _wh(t) && bwh(t) >= 0;
}
function wwh(t) {
  const e = [];
  return Swh(t, e), e.filter(_wh);
}
function Qdi(t) {
  const e = wwh(t);
  return e.filter(n => bwh(n) >= 0 && FC1(n, e));
}
function Cwh(t, e) {
  const n = Qdi(t),
    i = n.length;
  if (i === 0) return;
  const r = qY(e0(t)),
    s = n.indexOf(r),
    o = s === -1 ? e === 1 ? 0 : i - 1 : s + e;
  return n[o];
}
function Laa(t) {
  return Cwh(e0(t).body, 1) || t;
}
function Twh(t) {
  return Cwh(e0(t).body, -1) || t;
}
function Ewh(t, e) {
  if (!t) return null;
  const n = Qdi(e0(t).body),
    i = n.length;
  if (i === 0) return null;
  const r = n.indexOf(t);
  if (r === -1) return null;
  const s = (r + e + i) % i;
  return n[s];
}
function BC1(t) {
  return Ewh(t, 1);
}
function UC1(t) {
  return Ewh(t, -1);
}
function d1n(t, e) {
  const n = e || t.currentTarget,
    i = t.relatedTarget;
  return !i || !lg(n, i);
}
function jC1(t) {
  Qdi(t).forEach(n => {
    n.dataset.tabindex = n.getAttribute("tabindex") || "", n.setAttribute("tabindex", "-1");
  });
}
function Iwh(t) {
  const e = [];
  kwh(t, "[data-tabindex]", e), e.forEach(n => {
    const i = n.dataset.tabindex;
    delete n.dataset.tabindex, i ? n.setAttribute("tabindex", i) : n.removeAttribute("tabindex");
  });
}
var xwh,
  Oaa = L({
    "tabbable.js"() {
      E(), tC(), H8(), u1n(), fM(), xwh = 'a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]';
    }
  });
function Awh(t, e) {
  const n = pR(t);
  return Ru(() => (e(n), () => {
    e(i => i === n ? void 0 : i);
  }), [n, e]), n;
}
var Rwh = L({
  "useRegisteredLabelId.js"() {
    E(), Kv(), b2();
  }
});
function $C1(t = {}) {
  const {
      id: e,
      fallbackControlId: n,
      native: i = !1,
      setLabelId: r,
      focusControl: s
    } = t,
    {
      controlId: o,
      setLabelId: a
    } = Fz(),
    l = Uc(p => {
      a(p), r?.(p);
    }),
    c = Awh(e, l),
    u = o ?? n;
  function d(p) {
    if (s) {
      s(p, u);
      return;
    }
    if (!u) return;
    const f = e0(p.currentTarget).getElementById(u);
    MC(f) && HC1(f);
  }
  function h(p) {
    U6(p.nativeEvent)?.closest("button,input,select,textarea") || (!p.defaultPrevented && p.detail > 1 && p.preventDefault(), !i && d(p));
  }
  return i ? {
    id: c,
    htmlFor: u,
    onMouseDown: h
  } : {
    id: c,
    onClick: h,
    onPointerDown(p) {
      p.preventDefault();
    }
  };
}
function HC1(t) {
  t.focus({
    focusVisible: !0
  });
}
var WC1 = L({
    "useLabel.js"() {
      E(), tC(), H8(), L1(), Rwh(), Bz(), fM();
    }
  }),
  Faa,
  J6e,
  zSt,
  QHe = L({
    "visuallyHidden.js"() {
      E(), Faa = {
        clipPath: "inset(50%)",
        overflow: "hidden",
        whiteSpace: "nowrap",
        border: 0,
        padding: 0,
        width: 1,
        height: 1,
        margin: -1
      }, J6e = {
        ...Faa,
        position: "fixed",
        top: 0,
        left: 0
      }, zSt = {
        ...Faa,
        position: "absolute"
      };
    }
  });
import * as GC1 from "./react-runtime/react/esm-index-production.js";
function Pwh(t) {
  const e = GC1.useRef(!0);
  e.current && (e.current = !1, t());
}
var Mwh = L({
  "useOnFirstRender.js"() {
    E();
  }
});
import * as qC1 from "./react-runtime/react/esm-index-production.js";
function zC1(t) {
  const [e, n] = qC1.useState({
    current: t,
    previous: null
  });
  return Object.is(t, e.current) || n({
    current: t,
    previous: e.current
  }), e.previous;
}
var VC1 = L({
  "usePreviousValue.js"() {
    E();
  }
});
function Baa(t) {
  return t == null || t.hasAttribute("disabled") || t.getAttribute("aria-disabled") === "true";
}
var Uaa = L({
  "isElementDisabled.js"() {
    E();
  }
});
import * as h1n from "./react-runtime/react/esm-index-production.js";
function fne({
  controlled: t,
  default: e,
  name: n,
  state: i = "value"
}) {
  const {
      current: r
    } = h1n.useRef(t !== void 0),
    [s, o] = h1n.useState(e),
    a = r && t !== void 0 ? t : s;
  if (process.env.NODE_ENV !== "production") {
    h1n.useEffect(() => {
      r !== (t !== void 0) && gSt([`A component is changing the ${r ? "" : "un"}controlled ${i} state of ${n} to be ${r ? "un" : ""}controlled.`, "Elements should not switch from uncontrolled to controlled (or vice versa).", `Decide between using a controlled or uncontrolled ${n} element for the lifetime of the component.`, "The nature of the state is determined during the first render. It's considered controlled if the value is not `undefined`.", "More info: https://fb.me/react-controlled-components"].join(`
`));
    }, [i, n, t]);
    const {
      current: c
    } = h1n.useRef(e);
    h1n.useEffect(() => {
      !r && Dwh(c) !== Dwh(e) && gSt([`A component is changing the default ${i} state of an uncontrolled ${n} after being initialized. To suppress this warning opt to use a controlled ${n}.`].join(`
`));
    }, [e]);
  }
  const l = h1n.useCallback(c => {
    r || o(c);
  }, []);
  return [a, l];
}
function Dwh(t) {
  let e = 0;
  const n = new WeakMap();
  try {
    return JSON.stringify(t, function (s, o) {
      if (!(s === "_owner" && this != null && typeof this == "object" && "$$typeof" in this)) {
        if (typeof o == "bigint") return `__bigint__:${o}`;
        if (o !== null && typeof o == "object") {
          const a = n.get(o);
          if (a !== void 0) return `__object__:${a}`;
          n.set(o, e), e += 1;
        }
        return o;
      }
    }) ?? `__top__:${typeof t}`;
  } catch {
    return "__unserializable__";
  }
}
var r_e = L({
  "useControlled.js"() {
    E(), BMr();
  }
});
function j6(t) {
  const e = pB(KC1, t).current;
  return e.next = t, Ru(e.effect), e;
}
function KC1(t) {
  const e = {
    current: t,
    next: t,
    effect: () => {
      e.current = e.next;
    }
  };
  return e;
}
var e5e = L({
  "useValueAsRef.js"() {
    E(), Kv(), $Y();
  }
});
import * as YC1 from "./react-runtime/react/esm-index-production.js";
function XC1() {
  return fNr;
}
function QC1(t) {
  mNr.push(t);
}
function p1n(t) {
  const e = (n, i) => {
    const r = pB(ZC1).current;
    let s;
    try {
      fNr = r;
      for (const o of mNr) o.before(r);
      s = t(n, i);
      for (const o of mNr) o.after(r);
      r.didInitialize = !0;
    } finally {
      fNr = void 0;
    }
    return s;
  };
  return e.displayName = t.displayName || t.name, e;
}
function Zdi(t) {
  return YC1.forwardRef(p1n(t));
}
function ZC1() {
  return {
    didInitialize: !1
  };
}
var mNr,
  fNr,
  t5e = L({
    "fastHooks.js"() {
      E(), $Y(), mNr = [], fNr = void 0;
    }
  });
import * as JC1 from "./react-runtime/react/esm-index-production.js";
function Nwh(t, e, n, i, r) {
  return Owh(t, e, n, i, r);
}
function eT1(t, e, n, i, r) {
  const s = JC1.useCallback(() => e(t.getSnapshot(), n, i, r), [t, e, n, i, r]);
  return RUt.useSyncExternalStore(t.subscribe, s, s);
}
function tT1(t, e, n, i, r) {
  const s = XC1();
  if (!s) return eT1(t, e, n, i, r);
  const o = s.syncIndex;
  s.syncIndex += 1;
  let a;
  return s.didInitialize ? (a = s.syncHooks[o], (a.store !== t || a.selector !== e || !Object.is(a.a1, n) || !Object.is(a.a2, i) || !Object.is(a.a3, r)) && (a.store !== t && (s.didChangeStore = !0), a.store = t, a.selector = e, a.a1 = n, a.a2 = i, a.a3 = r, a.value = e(t.getSnapshot(), n, i, r))) : (a = {
    store: t,
    selector: e,
    a1: n,
    a2: i,
    a3: r,
    value: e(t.getSnapshot(), n, i, r)
  }, s.syncHooks.push(a)), a.value;
}
function nT1(t, e, n, i, r) {
  return Zoa.useSyncExternalStoreWithSelector(t.subscribe, t.getSnapshot, t.getSnapshot, s => e(s, n, i, r));
}
var Lwh,
  Owh,
  Fwh = L({
    "useStore.js"() {
      E(), O3r(), n0h(), sia(), t5e(), Lwh = ria(19), Owh = Lwh ? tT1 : nT1, QC1({
        before(t) {
          t.syncIndex = 0, t.didInitialize || (t.syncTick = 1, t.syncHooks = [], t.didChangeStore = !0, t.getSnapshot = () => {
            let e = !1;
            for (let n = 0; n < t.syncHooks.length; n += 1) {
              const i = t.syncHooks[n],
                r = i.selector(i.store.state, i.a1, i.a2, i.a3);
              Object.is(i.value, r) || (e = !0, i.value = r);
            }
            return e && (t.syncTick += 1), t.syncTick;
          });
        },
        after(t) {
          t.syncHooks.length > 0 && (t.didChangeStore && (t.didChangeStore = !1, t.subscribe = e => {
            const n = new Set();
            for (const r of t.syncHooks) n.add(r.store);
            const i = [];
            for (const r of n) i.push(r.subscribe(e));
            return () => {
              for (const r of i) r();
            };
          }), RUt.useSyncExternalStore(t.subscribe, t.getSnapshot, t.getSnapshot));
        }
      });
    }
  }),
  Bwh,
  Uwh,
  jaa,
  jwh,
  iT1 = L({
    "Store.js"() {
      E(), Fwh(), Bwh = Object.defineProperty, Uwh = (t, e, n) => e in t ? Bwh(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, jaa = (t, e, n) => Uwh(t, typeof e != "symbol" ? e + "" : e, n), jwh = class {
        constructor(t) {
          jaa(this, "subscribe", e => (this.listeners.add(e), () => {
            this.listeners.delete(e);
          })), jaa(this, "getSnapshot", () => this.state), this.state = t, this.listeners = new Set(), this.updateTick = 0;
        }
        static create(t) {
          return new this(t);
        }
        setState(t) {
          if (this.state === t) return;
          this.state = t, this.updateTick += 1;
          const e = this.updateTick;
          for (const n of this.listeners) {
            if (e !== this.updateTick) return;
            n(t);
          }
        }
        update(t) {
          for (const e in t) if (!Object.is(this.state[e], t[e])) {
            this.setState({
              ...this.state,
              ...t
            });
            return;
          }
        }
        set(t, e) {
          Object.is(this.state[t], e) || this.setState({
            ...this.state,
            [t]: e
          });
        }
        notifyAll() {
          const t = {
            ...this.state
          };
          this.setState(t);
        }
        use(t, e, n, i) {
          return Nwh(this, t, e, n, i);
        }
      };
    }
  });
import * as HUt from "./react-runtime/react/esm-index-production.js";
var ZHe,
  Ait = L({
    "ReactStore.js"() {
      E(), iT1(), Fwh(), L1(), Kv(), kE(), ZHe = class extends jwh {
        constructor(t, e = {}, n) {
          super(t), this.context = e, this.selectors = n;
        }
        useSyncedValue(t, e) {
          HUt.useDebugValue(t);
          const n = this;
          Ru(() => {
            n.state[t] !== e && n.set(t, e);
          }, [n, t, e]);
        }
        useSyncedValueWithCleanup(t, e) {
          const n = this;
          Ru(() => (n.state[t] !== e && n.set(t, e), () => {
            n.set(t, void 0);
          }), [n, t, e]);
        }
        useSyncedValues(t) {
          const e = this;
          if (process.env.NODE_ENV !== "production") {
            HUt.useDebugValue(t, s => Object.keys(s));
            const i = HUt.useRef(Object.keys(t)).current,
              r = Object.keys(t);
            (i.length !== r.length || i.some((s, o) => s !== r[o])) && console.error("ReactStore.useSyncedValues expects the same prop keys on every render. Keys should be stable.");
          }
          const n = Object.values(t);
          Ru(() => {
            e.update(t);
          }, [e, ...n]);
        }
        useControlledProp(t, e) {
          HUt.useDebugValue(t);
          const n = this,
            i = e !== void 0;
          if (Ru(() => {
            i && !Object.is(n.state[t], e) && n.setState({
              ...n.state,
              [t]: e
            });
          }, [n, t, e, i]), process.env.NODE_ENV !== "production") {
            const r = this.controlledValues ?? (this.controlledValues = new Map());
            r.has(t) || r.set(t, i);
            const s = r.get(t);
            s !== void 0 && s !== i && console.error(`A component is changing the ${i ? "" : "un"}controlled state of ${t.toString()} to be ${i ? "un" : ""}controlled. Elements should not switch from uncontrolled to controlled (or vice versa).`);
          }
        }
        select(t, e, n, i) {
          const r = this.selectors[t];
          return r(this.state, e, n, i);
        }
        useState(t, e, n, i) {
          return HUt.useDebugValue(t), Nwh(this, this.selectors[t], e, n, i);
        }
        useContextCallback(t, e) {
          HUt.useDebugValue(t);
          const n = Uc(e ?? eC);
          this.context[t] = n;
        }
        useStateSetter(t) {
          const e = HUt.useRef(void 0);
          return e.current === void 0 && (e.current = n => {
            this.set(t, n);
          }), e.current;
        }
        observe(t, e) {
          let n;
          typeof t == "function" ? n = t : n = this.selectors[t];
          let i = n(this.state);
          return e(i, i, this), this.subscribe(r => {
            const s = n(r);
            if (!Object.is(i, s)) {
              const o = i;
              i = s, e(s, o, this);
            }
          });
        }
      };
    }
  });
function JHe(...t) {
  return () => {
    for (let e = 0; e < t.length; e += 1) {
      const n = t[e];
      n && n();
    }
  };
}
var m1n = L({
  "mergeCleanups.js"() {
    E();
  }
});
function Z0(t, e, n, i) {
  return t.addEventListener(e, n, i), () => {
    t.removeEventListener(e, n, i);
  };
}
var s_e = L({
  "addEventListener.js"() {
    E();
  }
});
import * as $wh from "./react-runtime/react/esm-index-production.js";
function Hwh() {
  const [, t] = $wh.useState({});
  return $wh.useCallback(() => {
    t({});
  }, []);
}
var Wwh = L({
  "useForcedRerendering.js"() {
    E();
  }
});
import * as rT1 from "./react-runtime/react/esm-index-production.js";
function gNr(t) {
  rT1.useEffect(t, Dz);
}
var vNr = L({
  "useOnMount.js"() {
    E(), kE();
  }
});
function WUt() {
  const t = pB(o_e.create).current;
  return gNr(t.disposeEffect), t;
}
var Gwh,
  qwh,
  eWe,
  Jdi,
  $aa,
  zwh,
  ehi,
  o_e,
  tWe = L({
    "useAnimationFrame.js"() {
      E(), $Y(), vNr(), Gwh = Object.defineProperty, qwh = (t, e, n) => e in t ? Gwh(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, eWe = (t, e, n) => qwh(t, typeof e != "symbol" ? e + "" : e, n), Jdi = null, $aa = globalThis.requestAnimationFrame, zwh = class {
        constructor() {
          eWe(this, "callbacks", []), eWe(this, "callbacksCount", 0), eWe(this, "nextId", 1), eWe(this, "startId", 1), eWe(this, "isScheduled", !1), eWe(this, "tick", t => {
            this.isScheduled = !1;
            const e = this.callbacks,
              n = this.callbacksCount;
            if (this.callbacks = [], this.callbacksCount = 0, this.startId = this.nextId, n > 0) for (let i = 0; i < e.length; i += 1) e[i]?.(t);
          });
        }
        request(t) {
          const e = this.nextId;
          this.nextId += 1, this.callbacks.push(t), this.callbacksCount += 1;
          const n = process.env.NODE_ENV !== "production" && $aa !== requestAnimationFrame && ($aa = requestAnimationFrame, !0);
          return (!this.isScheduled || n) && (requestAnimationFrame(this.tick), this.isScheduled = !0), e;
        }
        cancel(t) {
          const e = t - this.startId;
          e < 0 || e >= this.callbacks.length || this.callbacks[e] !== null && (this.callbacks[e] = null, this.callbacksCount -= 1);
        }
      }, ehi = new zwh(), o_e = class Fuy {
        constructor() {
          eWe(this, "currentId", Jdi), eWe(this, "cancel", () => {
            this.currentId !== Jdi && (ehi.cancel(this.currentId), this.currentId = Jdi);
          }), eWe(this, "disposeEffect", () => this.cancel);
        }
        static create() {
          return new Fuy();
        }
        static request(e) {
          return ehi.request(e);
        }
        static cancel(e) {
          return ehi.cancel(e);
        }
        request(e) {
          this.cancel(), this.currentId = ehi.request(() => {
            this.currentId = Jdi, e();
          });
        }
      };
    }
  });
function $6() {
  const t = pB(GRe.create).current;
  return gNr(t.disposeEffect), t;
}
var Vwh,
  Kwh,
  _Nr,
  f1n,
  GRe,
  fB = L({
    "useTimeout.js"() {
      E(), $Y(), vNr(), Vwh = Object.defineProperty, Kwh = (t, e, n) => e in t ? Vwh(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, _Nr = (t, e, n) => Kwh(t, typeof e != "symbol" ? e + "" : e, n), f1n = 0, GRe = class Buy {
        constructor() {
          _Nr(this, "currentId", f1n), _Nr(this, "clear", () => {
            this.currentId !== f1n && (clearTimeout(this.currentId), this.currentId = f1n);
          }), _Nr(this, "disposeEffect", () => this.clear);
        }
        static create() {
          return new Buy();
        }
        start(e, n) {
          this.clear(), this.currentId = setTimeout(() => {
            this.currentId = f1n, n();
          }, e);
        }
        isStarted() {
          return this.currentId !== f1n;
        }
      };
    }
  });
function sT1(t, e) {
  return e != null && !HSt(e) ? 0 : typeof t == "function" ? t() : t;
}
function GUt(t, e, n) {
  const i = sT1(t, n);
  return typeof i == "number" ? i : i?.[e];
}
function Ywh(t) {
  return typeof t == "function" ? t() : t;
}
function Xwh(t, e) {
  return e || t === "click" || t === "mousedown";
}
function oT1(t) {
  return t?.includes("mouse") && t !== "mousedown";
}
var bNr = L({
    "useHoverShared.js"() {
      E(), Loe();
    }
  }),
  ZN,
  qRe,
  C4,
  qUt,
  g1n,
  nWe,
  thi,
  Haa,
  Qwh,
  Zwh,
  VSt,
  a_e,
  Waa,
  Jwh,
  Gaa,
  iWe,
  KSt,
  v1n,
  zUt,
  qaa,
  eCh,
  zaa,
  nhi,
  _1n,
  Vaa,
  Kaa,
  Yaa,
  Rit,
  tCh,
  Kb = L({
    "reason-parts.js"() {
      E(), ZN = "none", qRe = "trigger-press", C4 = "trigger-hover", qUt = "trigger-focus", g1n = "outside-press", nWe = "item-press", thi = "close-press", Haa = "track-press", Qwh = "increment-press", Zwh = "decrement-press", VSt = "input-change", a_e = "input-clear", Waa = "input-blur", Jwh = "input-paste", Gaa = "input-press", iWe = "focus-out", KSt = "escape-key", v1n = "list-navigation", zUt = "keyboard", qaa = "pointer", eCh = "drag", zaa = "wheel", nhi = "cancel-open", _1n = "sibling-open", Vaa = "disabled", Kaa = "missing", Yaa = "initial", Rit = "imperative-action", tCh = "window-resize";
    }
  });
function fp(t, e, n, i) {
  let r = !1,
    s = !1;
  const o = i ?? SA;
  return {
    reason: t,
    event: e ?? new Event("base-ui"),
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
function Pit(t, e, n) {
  const i = n ?? SA;
  return {
    reason: t,
    event: e ?? new Event("base-ui"),
    ...i
  };
}
var WS = L({
  "createBaseUIEventDetails.js"() {
    E(), kE();
  }
});
import * as rWe from "./react-runtime/react/esm-index-production.js";
import { jsx as aT1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
function lT1(t, e) {
  t.current = e.current;
}
function cT1(t) {
  const {
      children: e,
      delay: n,
      timeoutMs: i = 0
    } = t,
    r = rWe.useRef(n),
    s = rWe.useRef(n),
    o = rWe.useRef(null),
    a = rWe.useRef(null),
    l = $6();
  return Ru(() => {
    if (s.current = n, !o.current) {
      r.current = n;
      return;
    }
    r.current = {
      open: GUt(r.current, "open"),
      close: GUt(n, "close")
    };
  }, [n, o, r, s]), aT1(yNr.Provider, {
    value: rWe.useMemo(() => ({
      hasProvider: !0,
      delayRef: r,
      initialDelayRef: s,
      currentIdRef: o,
      timeoutMs: i,
      currentContextRef: a,
      timeout: l
    }), [i, l]),
    children: e
  });
}
function uT1(t, e = {
  open: !1
}) {
  const {
      open: n
    } = e,
    i = "rootStore" in t ? t.rootStore : t,
    r = i.useState("floatingId"),
    s = rWe.useContext(yNr),
    {
      currentIdRef: o,
      delayRef: a,
      timeoutMs: l,
      initialDelayRef: c,
      currentContextRef: u,
      hasProvider: d,
      timeout: h
    } = s,
    [p, f] = rWe.useState(!1),
    g = rWe.useRef(n);
  return Ru(() => {
    g.current = n;
  }, [n]), Ru(() => {
    function _() {
      u.current?.setIsInstantPhase(!1), o.current = null, u.current = null, a.current = c.current, h.clear();
    }
    if (o.current && !n && o.current === r) {
      if (f(!1), l) {
        const b = r;
        return h.start(l, () => {
          i.select("open") || o.current && o.current !== b || _();
        }), () => {
          (g.current || o.current !== b) && h.clear();
        };
      }
      _();
    }
  }, [n, r, o, a, l, c, u, h, i]), Ru(() => {
    if (!n) return;
    const _ = u.current,
      b = o.current;
    h.clear(), u.current = {
      onOpenChange: i.setOpen,
      setIsInstantPhase: f
    }, o.current = r, a.current = {
      open: 0,
      close: GUt(c.current, "close")
    }, b !== null && b !== r ? (f(!0), _?.setIsInstantPhase(!0), _?.onOpenChange(!1, fp(ZN))) : (f(!1), _?.setIsInstantPhase(!1));
  }, [n, r, i, o, a, c, u, h]), Ru(() => () => {
    if (o.current === r) {
      if (u.current = null, !g.current) return;
      o.current = null, lT1(a, c), h.clear();
    }
  }, [u, o, a, r, c, h]), rWe.useMemo(() => ({
    activeIdRef: o,
    hasProvider: d,
    delayRef: a,
    isInstantPhase: p
  }), [o, d, a, p]);
}
var yNr,
  nCh = L({
    "FloatingDelayGroup.js"() {
      E(), fB(), Kv(), bNr(), WS(), Kb(), yNr = rWe.createContext({
        hasProvider: !1,
        timeoutMs: 0,
        delayRef: {
          current: 0
        },
        initialDelayRef: {
          current: 0
        },
        timeout: new GRe(),
        currentIdRef: {
          current: null
        },
        currentContextRef: {
          current: null
        }
      }), process.env.NODE_ENV !== "production" && (yNr.displayName = "FloatingDelayGroupContext");
    }
  });
import * as iCh from "./react-runtime/react/esm-index-production.js";
import { jsx as dT1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
var sWe,
  SNr = L({
    "FocusGuard.js"() {
      E(), Kv(), QHe(), X0h(), FSt(), sWe = iCh.forwardRef(function (e, n) {
        const [i, r] = iCh.useState();
        return Ru(() => {
          gaa && VHe && r("button");
        }, []), dT1("span", {
          ...e,
          ref: n,
          style: J6e,
          "aria-hidden": i ? void 0 : !0,
          ...{
            tabIndex: 0,
            role: i
          },
          "data-base-ui-focus-guard": ""
        });
      }), process.env.NODE_ENV !== "production" && (sWe.displayName = "FocusGuard");
    }
  });
function ihi(t) {
  return `data-base-ui-${t}`;
}
var kNr = L({
  "createAttribute.js"() {
    E();
  }
});
function wNr(t, e = {}) {
  const {
    preventScroll: n = !1,
    sync: i = !1,
    shouldFocus: r
  } = e;
  cancelAnimationFrame(rhi);
  function s() {
    r && !r() || t?.focus({
      preventScroll: n
    });
  }
  if (i) return s(), eC;
  const o = requestAnimationFrame(s);
  return rhi = o, () => {
    rhi === o && (cancelAnimationFrame(o), rhi = 0);
  };
}
var rhi,
  rCh = L({
    "enqueueFocus.js"() {
      E(), kE(), rhi = 0;
    }
  });
function hT1(t) {
  return TNr[t];
}
function sCh(t) {
  return t ? mSt(t) ? t.host : sCh(t.parentNode) : null;
}
function pT1(t, e, n, i, {
  mark: r = !0
}) {
  let s = null;
  i ? s = "inert" : n && (s = "aria-hidden");
  let o = null,
    a = null;
  const l = Qaa(e, t),
    c = r ? Jaa(e, Zaa(l), new Set(l)) : [],
    u = [],
    d = [];
  if (s) {
    const h = CNr[s],
      p = hT1(s);
    a = p, o = h;
    const f = Qaa(e, Array.from(e.querySelectorAll("[aria-live]"))),
      g = l.concat(f);
    Jaa(e, Zaa(g), new Set(g)).forEach(b => {
      const y = b.getAttribute(s),
        S = y !== null && y !== "false",
        k = (h.get(b) || 0) + 1;
      h.set(b, k), u.push(b), k === 1 && S && p.add(b), S || b.setAttribute(s, s === "inert" ? "" : "true");
    });
  }
  return r && c.forEach(h => {
    const p = (b1n.get(h) || 0) + 1;
    b1n.set(h, p), d.push(h), p === 1 && h.setAttribute(Xaa, "");
  }), ENr += 1, () => {
    o && u.forEach(h => {
      const f = (o.get(h) || 0) - 1;
      o.set(h, f), f || (!a?.has(h) && s && h.removeAttribute(s), a?.delete(h));
    }), r && d.forEach(h => {
      const p = (b1n.get(h) || 0) - 1;
      b1n.set(h, p), p || h.removeAttribute(Xaa);
    }), ENr -= 1, ENr || (CNr.inert = new WeakMap(), CNr["aria-hidden"] = new WeakMap(), TNr.inert = new WeakSet(), TNr["aria-hidden"] = new WeakSet(), b1n = new WeakMap());
  };
}
function oCh(t, e = {}) {
  const {
      ariaHidden: n = !1,
      inert: i = !1,
      mark: r = !0
    } = e,
    s = e0(t[0]).body;
  return pT1(t, s, n, i, {
    mark: r
  });
}