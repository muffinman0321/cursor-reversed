function wGl(t) {
  return t === "y" ? "height" : "width";
}
function EDe(t) {
  const e = t[0];
  return e === "t" || e === "b" ? "y" : "x";
}
function CGl(t) {
  return kGl(EDe(t));
}
function Vrw(t, e, n) {
  n === void 0 && (n = !1);
  const i = Fut(t),
    r = CGl(t),
    s = wGl(r);
  let o = r === "x" ? i === (n ? "end" : "start") ? "right" : "left" : i === "start" ? "bottom" : "top";
  return e.reference[s] > e.floating[s] && (o = qIs(o)), [o, qIs(o)];
}
function Krw(t) {
  const e = qIs(t);
  return [TGl(t), e, TGl(e)];
}
function TGl(t) {
  return t.includes("start") ? t.replace("start", "end") : t.replace("end", "start");
}
function Yrw(t, e, n) {
  switch (t) {
    case "top":
    case "bottom":
      return n ? e ? IGl : EGl : e ? EGl : IGl;
    case "left":
    case "right":
      return e ? Esv : Isv;
    default:
      return [];
  }
}
function Xrw(t, e, n, i) {
  const r = Fut(t);
  let s = Yrw(ZTe(t), n === "start", i);
  return r && (s = s.map(o => o + "-" + r), e && (s = s.concat(s.map(TGl)))), s;
}
function qIs(t) {
  const e = ZTe(t);
  return Tsv[e] + t.slice(e.length);
}
function Qrw(t) {
  var e, n, i, r;
  return {
    top: (e = t.top) != null ? e : 0,
    right: (n = t.right) != null ? n : 0,
    bottom: (i = t.bottom) != null ? i : 0,
    left: (r = t.left) != null ? r : 0
  };
}
function Csv(t) {
  return typeof t != "number" ? Qrw(t) : {
    top: t,
    right: t,
    bottom: t,
    left: t
  };
}
function zIs(t) {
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
var rJt,
  AKe,
  sJt,
  k5i,
  RKe,
  Tsv,
  EGl,
  IGl,
  Esv,
  Isv,
  _Rt = L({
    "floating-ui.utils.mjs"() {
      E(), rJt = Math.min, AKe = Math.max, sJt = Math.round, k5i = Math.floor, RKe = t => ({
        x: t,
        y: t
      }), Tsv = {
        left: "right",
        right: "left",
        bottom: "top",
        top: "bottom"
      }, EGl = ["left", "right"], IGl = ["right", "left"], Esv = ["top", "bottom"], Isv = ["bottom", "top"];
    }
  });
function Zrw(t) {
  return t.visibility === "hidden" || t.visibility === "collapse";
}
function xsv(t, e = t ? Lye(t) : null) {
  return !t || !t.isConnected || !e || Zrw(e) ? !1 : typeof t.checkVisibility == "function" ? t.checkVisibility() : e.display !== "none" && e.display !== "contents";
}
var xGl = L({
  "composite.mjs"() {
    E(), _Rt(), bU();
  }
});
function Jrw(t) {
  const e = t.assignedSlot;
  if (e) return e;
  if (t.parentElement) return t.parentElement;
  const n = t.getRootNode();
  return eOn(n) ? n.host : null;
}
function AGl(t) {
  for (const e of Array.from(t.children)) if (ere(e) === "summary") return e;
  return null;
}
function esw(t, e) {
  const n = AGl(e);
  return !!n && (t === n || XT(n, t));
}
function Asv(t) {
  const e = t ? ere(t) : "";
  return t != null && t.matches(jsv) && (e !== "summary" || t.parentElement != null && ere(t.parentElement) === "details" && AGl(t.parentElement) === t) && (e !== "details" || AGl(t) == null) && (e !== "input" || t.type !== "hidden");
}
function Rsv(t) {
  if (!Asv(t) || !t.isConnected || t.matches(":disabled")) return !1;
  for (let e = t; e; e = Jrw(e)) {
    const n = e !== t,
      i = ere(e) === "slot";
    if (e.hasAttribute("inert") || n && ere(e) === "details" && !e.open && !esw(t, e) || e.hasAttribute("hidden") || !i && !tsw(e, n)) return !1;
  }
  return !0;
}
function tsw(t, e) {
  const n = Lye(t);
  return e ? n.display !== "none" : xsv(t, n);
}
function Psv(t) {
  const e = t.tabIndex;
  if (e < 0) {
    const n = ere(t);
    if (n === "details" || n === "audio" || n === "video" || f7(t) && t.isContentEditable) return 0;
  }
  return e;
}
function RGl(t) {
  if (ere(t) !== "input") return null;
  const e = t;
  return e.type === "radio" && e.name !== "" ? e : null;
}
function nsw(t, e) {
  const n = RGl(t);
  if (!n) return !0;
  const i = e.find(r => {
    const s = RGl(r);
    return s?.name === n.name && s.form === n.form && s.checked;
  });
  return i ? i === n : e.find(r => {
    const s = RGl(r);
    return s?.name === n.name && s.form === n.form;
  }) === n;
}
function Msv(t) {
  if (f7(t) && ere(t) === "slot") {
    const e = t.assignedElements({
      flatten: !0
    });
    if (e.length > 0) return e;
  }
  return f7(t) && t.shadowRoot ? Array.from(t.shadowRoot.children) : Array.from(t.children);
}
function Dsv(t, e) {
  Msv(t).forEach(n => {
    Asv(n) && e.push(n), Dsv(n, e);
  });
}
function Nsv(t, e, n) {
  Msv(t).forEach(i => {
    f7(i) && i.matches(e) && n.push(i), Nsv(i, e, n);
  });
}
function PGl(t) {
  return Rsv(t) && Psv(t) >= 0;
}
function Lsv(t) {
  const e = [];
  return Dsv(t, e), e.filter(Rsv);
}
function w5i(t) {
  const e = Lsv(t);
  return e.filter(n => Psv(n) >= 0 && nsw(n, e));
}
function Osv(t, e) {
  const n = w5i(t),
    i = n.length;
  if (i === 0) return;
  const r = Dut(f5(t)),
    s = n.indexOf(r),
    o = s === -1 ? e === 1 ? 0 : i - 1 : s + e;
  return n[o];
}
function MGl(t) {
  return Osv(f5(t).body, 1) || t;
}
function Fsv(t) {
  return Osv(f5(t).body, -1) || t;
}
function Bsv(t, e) {
  if (!t) return null;
  const n = w5i(f5(t).body),
    i = n.length;
  if (i === 0) return null;
  const r = n.indexOf(t);
  if (r === -1) return null;
  const s = (r + e + i) % i;
  return n[s];
}
function isw(t) {
  return Bsv(t, 1);
}
function rsw(t) {
  return Bsv(t, -1);
}
function iOn(t, e) {
  const n = e || t.currentTarget,
    i = t.relatedTarget;
  return !i || !XT(n, i);
}
function ssw(t) {
  w5i(t).forEach(n => {
    n.dataset.tabindex = n.getAttribute("tabindex") || "", n.setAttribute("tabindex", "-1");
  });
}
function Usv(t) {
  const e = [];
  Nsv(t, "[data-tabindex]", e), e.forEach(n => {
    const i = n.dataset.tabindex;
    delete n.dataset.tabindex, i ? n.setAttribute("tabindex", i) : n.removeAttribute("tabindex");
  });
}
var jsv,
  DGl = L({
    "tabbable.mjs"() {
      E(), bU(), QTe(), Nut(), xGl(), jsv = 'a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]';
    }
  });
function bRt(t, e, n = !0) {
  return t.filter(r => r.parentId === e).flatMap(r => [...(!n || r.context?.open ? [r] : []), ...bRt(t, r.id, n)]);
}
function $sv(t, e) {
  let n = [],
    i = t.find(r => r.id === e)?.parentId;
  for (; i;) {
    const r = t.find(s => s.id === i);
    i = r?.parentId, r && (n = n.concat(r));
  }
  return n;
}
var C5i = L({
  "nodes.mjs"() {
    E();
  }
});
function VIs(t) {
  return `data-base-ui-${t}`;
}
var NGl = L({
  "createAttribute.mjs"() {
    E();
  }
});
function LGl(t, e = {}) {
  const {
    preventScroll: n = !1,
    sync: i = !1,
    shouldFocus: r
  } = e;
  cancelAnimationFrame(T5i);
  function s() {
    r && !r() || t?.focus({
      preventScroll: n
    });
  }
  if (i) return s(), Rut;
  const o = requestAnimationFrame(s);
  return T5i = o, () => {
    T5i === o && (cancelAnimationFrame(o), T5i = 0);
  };
}
var T5i,
  osw = L({
    "enqueueFocus.mjs"() {
      E(), Nye(), T5i = 0;
    }
  });
function asw(t) {
  return YIs[t];
}
function Hsv(t) {
  return t ? eOn(t) ? t.host : Hsv(t.parentNode) : null;
}
function lsw(t, e, n, i, {
  mark: r = !0
}) {
  let s = null;
  i ? s = "inert" : n && (s = "aria-hidden");
  let o = null,
    a = null;
  const l = FGl(e, t),
    c = r ? UGl(e, BGl(l), new Set(l)) : [],
    u = [],
    d = [];
  if (s) {
    const h = KIs[s],
      p = asw(s);
    a = p, o = h;
    const f = FGl(e, Array.from(e.querySelectorAll("[aria-live]"))),
      g = l.concat(f);
    UGl(e, BGl(g), new Set(g)).forEach(b => {
      const y = b.getAttribute(s),
        S = y !== null && y !== "false",
        k = (h.get(b) || 0) + 1;
      h.set(b, k), u.push(b), k === 1 && S && p.add(b), S || b.setAttribute(s, s === "inert" ? "" : "true");
    });
  }
  return r && c.forEach(h => {
    const p = (rOn.get(h) || 0) + 1;
    rOn.set(h, p), d.push(h), p === 1 && h.setAttribute(OGl, "");
  }), XIs += 1, () => {
    o && u.forEach(h => {
      const f = (o.get(h) || 0) - 1;
      o.set(h, f), f || (!a?.has(h) && s && h.removeAttribute(s), a?.delete(h));
    }), r && d.forEach(h => {
      const p = (rOn.get(h) || 0) - 1;
      rOn.set(h, p), p || h.removeAttribute(OGl);
    }), XIs -= 1, XIs || (KIs.inert = new WeakMap(), KIs["aria-hidden"] = new WeakMap(), YIs.inert = new WeakSet(), YIs["aria-hidden"] = new WeakSet(), rOn = new WeakMap());
  };
}
function Wsv(t, e = {}) {
  const {
      ariaHidden: n = !1,
      inert: i = !1,
      mark: r = !0
    } = e,
    s = f5(t[0]).body;
  return lsw(t, s, n, i, {
    mark: r
  });
}
var KIs,
  OGl,
  YIs,
  rOn,
  XIs,
  FGl,
  BGl,
  UGl,
  csw = L({
    "markOthers.mjs"() {
      E(), bU(), QTe(), KIs = {
        inert: new WeakMap(),
        "aria-hidden": new WeakMap()
      }, OGl = "data-base-ui-inert", YIs = {
        inert: new WeakSet(),
        "aria-hidden": new WeakSet()
      }, rOn = new WeakMap(), XIs = 0, FGl = (t, e) => e.map(n => {
        if (t.contains(n)) return n;
        const i = Hsv(n);
        return t.contains(i) ? i : null;
      }).filter(n => n != null), BGl = t => {
        const e = new Set();
        return t.forEach(n => {
          let i = n;
          for (; i && !e.has(i);) e.add(i), i = i.parentNode;
        }), e;
      }, UGl = (t, e, n) => {
        const i = [],
          r = s => {
            !s || n.has(s) || Array.from(s.children).forEach(o => {
              ere(o) !== "script" && (e.has(o) ? r(o) : i.push(o));
            });
          };
        return r(t), i;
      };
    }
  });
import * as Gsv from "./react-runtime/react/esm-index-production.js";
function usw(t, e = "mui") {
  const [n, i] = Gsv.useState(t),
    r = t || n;
  return Gsv.useEffect(() => {
    n == null && (jGl += 1, i(`${e}-${jGl}`));
  }, [n, e]), r;
}
function QIs(t, e) {
  if ($Gl !== void 0) {
    const n = $Gl();
    return t ?? (e ? `${e}-${n}` : n);
  }
  return usw(t, e);
}
var jGl,
  $Gl,
  ZIs = L({
    "useId.mjs"() {
      "use client";

      E(), _Gl(), jGl = 0, $Gl = nOn.useId;
    }
  });
function dsw(t, e) {
  return function (i, ...r) {
    const s = new URL(t);
    return s.searchParams.set("code", i.toString()), r.forEach(o => s.searchParams.append("args[]", o)), `${e} error #${i}; visit ${s} for the full message.`;
  };
}
var qsv,
  PKe,
  MKe = L({
    "formatErrorMessage.mjs"() {
      E(), qsv = dsw("https://base-ui.com/production-error", "Base UI"), PKe = qsv;
    }
  });
import * as hsw from "./react-runtime/react/esm-index-production.js";
function HGl(t) {
  return zsv >= t;
}
var zsv,
  WGl = L({
    "reactVersion.mjs"() {
      E(), zsv = parseInt(hsw.version, 10);
    }
  });
import * as psw from "./react-runtime/react/esm-index-production.js";
function Vsv(t) {
  if (!psw.isValidElement(t)) return null;
  const e = t,
    n = e.props;
  return (HGl(19) ? n?.ref : e.ref) ?? null;
}
var msw = L({
  "getReactElementRef.mjs"() {
    E(), WGl();
  }
});
function GGl(t, e) {
  if (t && !e) return t;
  if (!t && e) return e;
  if (t || e) return {
    ...t,
    ...e
  };
}
var Ksv = L({
  "mergeObjects.mjs"() {
    E();
  }
});
function Ysv(t, e) {
  return function (...i) {
    if (process.env.NODE_ENV !== "production") {
      const r = i.join(" "),
        s = e ? `${e}: ${r}` : r,
        o = `${t}:${s}`;
      qGl.has(o) || (qGl.add(o), t === "warn" ? console.warn(s) : console.error(s));
    }
  };
}
var qGl,
  Xsv = L({
    "createLogOnce.mjs"() {
      E(), process.env.NODE_ENV !== "production" && (qGl = new Set());
    }
  }),
  Qsv,
  fsw = L({
    "warn.mjs"() {
      E(), Xsv(), Qsv = Ysv("warn", "Base UI");
    }
  });
function gsw(t, e) {
  const n = {};
  for (const i in t) {
    const r = t[i];
    if (e?.hasOwnProperty(i)) {
      const s = e[i](r);
      s != null && Object.assign(n, s);
      continue;
    }
    r === !0 ? n[`data-${i.toLowerCase()}`] = "" : r && (n[`data-${i.toLowerCase()}`] = r.toString());
  }
  return n;
}
var vsw = L({
  "getStateAttributesProps.mjs"() {
    E();
  }
});
function _sw(t, e) {
  return typeof t == "function" ? t(e) : t;
}
var bsw = L({
  "resolveClassName.mjs"() {
    E();
  }
});
function ysw(t, e) {
  return typeof t == "function" ? t(e) : t;
}
var Ssw = L({
  "resolveStyle.mjs"() {
    E();
  }
});
function zGl(t, e, n, i, r) {
  if (!n && !i && !r && !t) return JIs(e);
  let s = JIs(t);
  return e && (s = E5i(s, e)), n && (s = E5i(s, n)), i && (s = E5i(s, i)), r && (s = E5i(s, r)), s;
}
function ksw(t) {
  if (t.length === 0) return txs;
  if (t.length === 1) return JIs(t[0]);
  let e = JIs(t[0]);
  for (let n = 1; n < t.length; n += 1) e = E5i(e, t[n]);
  return e;
}
function JIs(t) {
  return VGl(t) ? {
    ...Jsv(t, txs)
  } : wsw(t);
}
function E5i(t, e) {
  return VGl(e) ? Jsv(e, t) : Csw(t, e);
}
function wsw(t) {
  const e = {
    ...t
  };
  for (const n in e) {
    const i = e[n];
    Zsv(n, i) && (e[n] = eov(i));
  }
  return e;
}
function Csw(t, e) {
  if (!e) return t;
  for (const n in e) {
    const i = e[n];
    switch (n) {
      case "style":
        {
          t[n] = GGl(t.style, i);
          break;
        }
      case "className":
        {
          t[n] = tov(t.className, i);
          break;
        }
      default:
        Zsv(n, i) ? t[n] = Tsw(t[n], i) : t[n] = i;
    }
  }
  return t;
}
function Zsv(t, e) {
  const n = t.charCodeAt(0),
    i = t.charCodeAt(1),
    r = t.charCodeAt(2);
  return n === 111 && i === 110 && r >= 65 && r <= 90 && (typeof e == "function" || typeof e > "u");
}
function VGl(t) {
  return typeof t == "function";
}
function Jsv(t, e) {
  return VGl(t) ? t(e) : t ?? txs;
}
function Tsw(t, e) {
  return e ? t ? (...n) => {
    const i = n[0];
    if (nov(i)) {
      const s = i;
      exs(s);
      const o = e(...n);
      return s.baseUIHandlerPrevented || t?.(...n), o;
    }
    const r = e(...n);
    return t?.(...n), r;
  } : eov(e) : t;
}
function eov(t) {
  return t && ((...e) => {
    const n = e[0];
    return nov(n) && exs(n), t(...e);
  });
}
function exs(t) {
  return t.preventBaseUIHandler = () => {
    t.baseUIHandlerPrevented = !0;
  }, t;
}
function tov(t, e) {
  return e ? t ? e + " " + t : e : t;
}
function nov(t) {
  return t != null && typeof t == "object" && "nativeEvent" in t;
}
var txs,
  Esw = L({
    "mergeProps.mjs"() {
      E(), Ksv(), txs = {};
    }
  }),
  iov = L({
    "index.mjs"() {
      E(), Esw();
    }
  });
import * as I5i from "./react-runtime/react/esm-index-production.js";
import { createElement as rov } from "./react-runtime/react/esm-index-production.js";
function DKe(t, e, n = {}) {
  let i = e.render;
  n.enabled !== !1 && (i = Asw(i));
  const r = Isw(e, n, i);
  if (n.enabled === !1) return null;
  const s = n.state ?? Jie;
  return Rsw(t, i, r, s);
}
function Isw(t, e, n) {
  const {
      className: i,
      style: r
    } = t,
    {
      state: s = Jie,
      ref: o,
      props: a,
      stateAttributesMapping: l,
      enabled: c = !0
    } = e,
    u = c ? _sw(i, s) : void 0,
    d = c ? ysw(r, s) : void 0,
    h = c ? gsw(s, l) : Jie,
    p = c && a ? xsw(a) : void 0,
    f = c ? GGl(h, p) ?? {} : Jie;
  return typeof document < "u" && (c ? Array.isArray(o) ? f.ref = Frw([f.ref, Vsv(n), ...o]) : f.ref = WIs(f.ref, Vsv(n), o) : WIs(null, null)), c ? (u !== void 0 && (f.className = tov(f.className, u)), d !== void 0 && (f.style = GGl(f.style, d)), f) : Jie;
}
function xsw(t) {
  return Array.isArray(t) ? ksw(t) : zGl(void 0, t);
}
function Asw(t) {
  if (t?.$$typeof !== sov) return t;
  const e = I5i.Children.toArray(t)[0];
  return I5i.isValidElement(e) ? e : t;
}
function Rsw(t, e, n, i) {
  if (e) {
    if (typeof e == "function") return process.env.NODE_ENV !== "production" && Psw(e), e(n, i);
    const r = zGl(n, e.props);
    if (r.ref = n.ref, process.env.NODE_ENV !== "production" && !I5i.isValidElement(e)) throw new Error(["Base UI: The `render` prop was provided an invalid React element as `React.isValidElement(render)` is `false`.", "A valid React element must be provided to the `render` prop because it is cloned with props to replace the default element.", "https://base-ui.com/r/invalid-render-prop"].join(`
`));
    return I5i.cloneElement(e, r);
  }
  if (t && typeof t == "string") return Msw(t, n);
  throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: Render element or function are not defined." : PKe(8));
}
function Psw(t) {
  const e = t.name;
  e.length !== 0 && oov.test(e) && aov.test(e) && Qsv(`The \`render\` prop received a function named \`${e}\` that starts with an uppercase letter.`, "This usually means a React component was passed directly as `render={Component}`.", "Base UI calls `render` as a plain function, which can break the Rules of Hooks during reconciliation.", "If this is an intentional render callback, rename it to start with a lowercase letter.", "Use `render={<Component />}` or `render={(props) => <Component {...props} />}` instead.", "https://base-ui.com/r/invalid-render-prop");
}
function Msw(t, e) {
  return t === "button" ? rov("button", {
    type: "button",
    ...e,
    key: e.key
  }) : t === "img" ? rov("img", {
    alt: "",
    ...e,
    key: e.key
  }) : I5i.createElement(t, e);
}
var sov,
  oov,
  aov,
  NKe = L({
    "useRenderElement.mjs"() {
      E(), MKe(), _sv(), msw(), Ksv(), fsw(), Nye(), vsw(), bsw(), Ssw(), iov(), sov = Symbol.for("react.lazy"), oov = /^[A-Z][A-Za-z0-9$]*$/, aov = /[a-z]/;
    }
  }),
  lov,
  cov,
  KGl,
  uov,
  dov,
  Dsw,
  Nsw,
  hov,
  pov,
  sOn = L({
    "constants.mjs"() {
      E(), lov = 500, cov = {
        style: {
          transition: "none"
        }
      }, KGl = "data-base-ui-click-trigger", uov = "data-base-ui-swipe-ignore", dov = "data-swipe-ignore", Dsw = `[${uov}]`, Nsw = `[${dov}]`, hov = {
        fallbackAxisSide: "end"
      }, pov = {
        clipPath: "inset(50%)",
        position: "fixed",
        top: 0,
        left: 0
      };
    }
  });
import * as ace from "./react-runtime/react/esm-index-production.js";
import * as mov from "./react-runtime/react-dom/esm-index-production.js";
import { jsx as YGl, jsxs as fov } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Lsw(t = {}) {
  const {
      ref: e,
      container: n,
      componentProps: i = Jie,
      elementProps: r
    } = t,
    s = QIs(),
    a = XGl()?.portalNode,
    [l, c] = ace.useState(null),
    [u, d] = ace.useState(null),
    h = lx(_ => {
      _ !== null && d(_);
    }),
    p = ace.useRef(null);
  sw(() => {
    if (n === null) {
      p.current && (p.current = null, d(null), c(null));
      return;
    }
    const _ = (n && (rGl(n) ? n : n.current)) ?? a ?? document.body;
    if (_ == null) {
      p.current && (p.current = null, d(null), c(null));
      return;
    }
    p.current !== _ && (p.current = _, d(null), c(_));
  }, [n, a]);
  const f = DKe("div", i, {
      ref: [e, h],
      props: [{
        id: s,
        [gov]: ""
      }, r]
    }),
    g = l && f ? mov.createPortal(f, l) : null;
  return {
    node: u,
    nodeId: ace.isValidElement(f) ? f.props.id : void 0,
    subtree: g
  };
}
var nxs,
  XGl,
  gov,
  QGl,
  vov = L({
    "FloatingPortal.mjs"() {
      "use client";

      E(), bU(), iJt(), _5i(), ZIs(), QV(), oce(), Nye(), SGl(), DGl(), RBe(), sce(), NGl(), NKe(), sOn(), nxs = ace.createContext(null), process.env.NODE_ENV !== "production" && (nxs.displayName = "PortalContext"), XGl = () => ace.useContext(nxs), gov = VIs("portal"), QGl = ace.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            children: o,
            container: a,
            portalOwnerRole: l,
            ...c
          } = e,
          {
            node: u,
            nodeId: d,
            subtree: h
          } = Lsw({
            container: a,
            ref: n,
            componentProps: e,
            elementProps: c
          }),
          p = ace.useRef(null),
          f = ace.useRef(null),
          g = ace.useRef(null),
          _ = ace.useRef(null),
          [b, y] = ace.useState(null),
          S = ace.useRef(!1),
          k = b?.modal,
          w = b?.open,
          T = !!b && !b.modal && b.open && !!u;
        ace.useEffect(() => {
          if (!u || k) return;
          function A(P) {
            u && P.relatedTarget && iOn(P) && (P.type === "focusin" ? S.current && (Usv(u), S.current = !1) : (ssw(u), S.current = !0));
          }
          return Lut(MR(u, "focusin", A, !0), MR(u, "focusout", A, !0));
        }, [u, k]), sw(() => {
          !u || w !== !0 || !S.current || (Usv(u), S.current = !1);
        }, [w, u]);
        const I = ace.useMemo(() => ({
          beforeOutsideRef: p,
          afterOutsideRef: f,
          beforeInsideRef: g,
          afterInsideRef: _,
          portalNode: u,
          setFocusManagerState: y
        }), [u]);
        return fov(ace.Fragment, {
          children: [h, fov(nxs.Provider, {
            value: I,
            children: [T && u && YGl(gRt, {
              "data-type": "outside",
              ref: p,
              onFocus: A => {
                if (iOn(A, u)) g.current?.focus();else {
                  const P = b ? b.domReference : null;
                  Fsv(P)?.focus();
                }
              }
            }), T && u && YGl("span", {
              role: l,
              "aria-owns": d,
              style: pov
            }), u && mov.createPortal(o, u), T && u && YGl(gRt, {
              "data-type": "outside",
              ref: f,
              onFocus: A => {
                if (iOn(A, u)) _.current?.focus();else {
                  const P = b ? b.domReference : null;
                  MGl(P)?.focus(), b?.closeOnFocusOut && b?.onOpenChange(!1, QG(PR.focusOut, A.nativeEvent));
                }
              }
            })]
          })]
        });
      }), process.env.NODE_ENV !== "production" && (QGl.displayName = "FloatingPortal");
    }
  });
function _ov() {
  const t = new Map();
  return {
    emit(e, n) {
      t.get(e)?.forEach(i => i(n));
    },
    on(e, n) {
      t.has(e) || t.set(e, new Set()), t.get(e).add(n);
    },
    off(e, n) {
      t.get(e)?.delete(n);
    }
  };
}
var bov = L({
    "createEventEmitter.mjs"() {
      E();
    }
  }),
  yov,
  Osw = L({
    "FloatingTreeStore.mjs"() {
      E(), bov(), yov = class {
        nodesRef = {
          current: []
        };
        events = _ov();
        addNode(t) {
          this.nodesRef.current.push(t);
        }
        removeNode(t) {
          const e = this.nodesRef.current.findIndex(n => n === t);
          e !== -1 && this.nodesRef.current.splice(e, 1);
        }
      };
    }
  });
import * as x5i from "./react-runtime/react/esm-index-production.js";
import { jsx as Sov } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Fsw(t) {
  const e = QIs(),
    n = oJt(t),
    i = A5i();
  return sw(() => {
    if (!e) return;
    const r = {
      id: e,
      parentId: i
    };
    return n?.addNode(r), () => {
      n?.removeNode(r);
    };
  }, [n, e, i]), e;
}
function Bsw(t) {
  const {
      children: e,
      id: n
    } = t,
    i = A5i();
  return Sov(ixs.Provider, {
    value: x5i.useMemo(() => ({
      id: n,
      parentId: i
    }), [n, i]),
    children: e
  });
}
function Usw(t) {
  const {
      children: e,
      externalTree: n
    } = t,
    i = EKe(() => n ?? new yov()).current;
  return Sov(rxs.Provider, {
    value: i,
    children: e
  });
}
var ixs,
  rxs,
  A5i,
  oJt,
  aJt = L({
    "FloatingTree.mjs"() {
      "use client";

      E(), ZIs(), QV(), Aut(), Osw(), ixs = x5i.createContext(null), process.env.NODE_ENV !== "production" && (ixs.displayName = "FloatingNodeContext"), rxs = x5i.createContext(null), process.env.NODE_ENV !== "production" && (rxs.displayName = "FloatingTreeContext"), A5i = () => x5i.useContext(ixs)?.id || null, oJt = t => {
        const e = x5i.useContext(rxs);
        return t ?? e;
      };
    }
  });
function But(t) {
  return t == null ? t : "current" in t ? t.current : t;
}
var kov = L({
  "resolveRef.mjs"() {
    E();
  }
});
import * as JTe from "./react-runtime/react/esm-index-production.js";
import { jsx as wov, jsxs as jsw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function $sw(t, e) {
  const n = XG(ABe(t));
  return t instanceof n.KeyboardEvent ? "keyboard" : t instanceof n.FocusEvent ? e || "keyboard" : "pointerType" in t ? t.pointerType || "keyboard" : "touches" in t ? "touch" : t instanceof n.MouseEvent ? e || (t.detail === 0 ? "keyboard" : "mouse") : "";
}
function ZGl() {
  Uut = Uut.filter(t => t.deref()?.isConnected);
}
function Cov(t) {
  ZGl(), t && ere(t) !== "body" && (Uut.push(new WeakRef(t)), Uut.length > JGl && (Uut = Uut.slice(-JGl)));
}
function Tov() {
  return ZGl(), Uut[Uut.length - 1]?.deref();
}
function Hsw(t) {
  return t ? PGl(t) ? t : w5i(t)[0] || t : null;
}
function Eov(t) {
  if (t.hasAttribute("tabindex") && !t.hasAttribute("data-tabindex") || !t.getAttribute("role")?.includes("dialog")) return;
  const n = Lsv(t).filter(r => {
      const s = r.getAttribute("data-tabindex") || "";
      return PGl(r) || r.hasAttribute("data-tabindex") && !s.startsWith("-");
    }),
    i = t.getAttribute("tabindex");
  n.length === 0 ? i !== "0" && (t.setAttribute("tabindex", "0"), t.setAttribute("data-tabindex", "0")) : (i !== "-1" || t.hasAttribute("data-tabindex") && t.getAttribute("data-tabindex") !== "-1") && (t.setAttribute("tabindex", "-1"), t.setAttribute("data-tabindex", "-1"));
}
function Wsw(t) {
  const {
      context: e,
      children: n,
      disabled: i = !1,
      initialFocus: r = !0,
      returnFocus: s = !0,
      restoreFocus: o = !1,
      modal: a = !0,
      closeOnFocusOut: l = !0,
      openInteractionType: c = "",
      nextFocusableElement: u,
      previousFocusableElement: d,
      beforeContentFocusGuardRef: h,
      externalTree: p,
      getInsideElements: f
    } = t,
    g = "rootStore" in e ? e.rootStore : e,
    _ = g.useState("open"),
    b = g.useState("domReferenceElement"),
    y = g.useState("floatingElement"),
    {
      events: S,
      dataRef: k
    } = g.context,
    w = lx(() => k.current.floatingContext?.nodeId),
    T = r === !1,
    I = Rrv(b) && T,
    A = Oye(r),
    P = Oye(s),
    M = Oye(c),
    N = Oye(_),
    O = oJt(p),
    U = XGl(),
    j = JTe.useRef(!1),
    $ = JTe.useRef(!1),
    H = JTe.useRef(!1),
    W = JTe.useRef(null),
    z = JTe.useRef(""),
    K = JTe.useRef(""),
    G = JTe.useRef(null),
    Y = JTe.useRef(null),
    Q = WIs(G, h, U?.beforeInsideRef),
    X = WIs(Y, U?.afterInsideRef),
    ee = XLn(),
    te = XLn(),
    ie = b5i(),
    re = U != null,
    se = Prv(y),
    oe = lx((ae = se) => ae ? w5i(ae) : []),
    le = lx(() => f?.().filter(ae => ae != null) ?? []);
  JTe.useEffect(() => {
    if (i || !a) return;
    function ae(ue) {
      ue.key === "Tab" && XT(se, Dut(f5(se))) && oe().length === 0 && !I && Srw(ue);
    }
    const de = f5(se);
    return MR(de, "keydown", ae);
  }, [i, se, a, I, oe]), JTe.useEffect(() => {
    if (i || !_) return;
    const ae = f5(se);
    function de() {
      H.current = !1;
    }
    function ue(me) {
      const fe = ABe(me),
        be = le(),
        ge = XT(y, fe) || XT(b, fe) || XT(U?.portalNode, fe) || be.some(_e => _e === fe || XT(_e, fe));
      H.current = !ge, K.current = me.pointerType || "keyboard", fe?.closest(`[${KGl}]`) && ($.current = !0, te.start(0, () => {
        $.current = !1;
      }));
    }
    function pe() {
      K.current = "keyboard";
    }
    return Lut(MR(ae, "pointerdown", ue, !0), MR(ae, "pointerup", de, !0), MR(ae, "pointercancel", de, !0), MR(ae, "keydown", pe, !0), de);
  }, [i, y, b, se, _, U, te, le]), JTe.useEffect(() => {
    if (i || !l) return;
    const ae = f5(se);
    function de() {
      $.current = !0, te.start(0, () => {
        $.current = !1;
      });
    }
    function ue(be) {
      const ge = ABe(be);
      PGl(ge) && (W.current = ge);
    }
    function pe(be) {
      const ge = be.relatedTarget,
        _e = be.currentTarget,
        Ee = ABe(be);
      a && ge == null && Ee != null && XT(y, Ee) && Cov(Ee), queueMicrotask(() => {
        const ye = w(),
          Te = g.context.triggerElements,
          Ce = le(),
          De = ge?.hasAttribute(VIs("focus-guard")) && [G.current, Y.current, U?.beforeInsideRef.current, U?.afterInsideRef.current, U?.beforeOutsideRef.current, U?.afterOutsideRef.current, But(d), But(u)].includes(ge),
          Re = !(XT(b, ge) || XT(y, ge) || XT(ge, y) || XT(U?.portalNode, ge) || Ce.some(Me => Me === ge || XT(Me, ge)) || Te.hasMatchingElement(Me => XT(Me, ge)) || De || O && (bRt(O.nodesRef.current, ye).find(Me => XT(Me.context?.elements.floating, ge) || XT(Me.context?.elements.domReference, ge)) || $sv(O.nodesRef.current, ye).find(Me => [Me.context?.elements.floating, Prv(Me.context?.elements.floating)].includes(ge) || Me.context?.elements.domReference === ge)));
        if (_e === b && se && Eov(se), o && _e !== b && !xsv(Ee) && Dut(ae) === ae.body) {
          if (f7(se) && (se.focus(), o === "popup")) {
            ie.request(() => {
              se.focus();
            });
            return;
          }
          const Me = oe(),
            Fe = W.current,
            we = (Fe && Me.includes(Fe) ? Fe : null) || Me[Me.length - 1] || se;
          f7(we) && we.focus();
        }
        if (k.current.insideReactTree) {
          k.current.insideReactTree = !1;
          return;
        }
        (I || !a) && ge && Re && !$.current && (I || ge !== Tov()) && (j.current = !0, g.setOpen(!1, QG(PR.focusOut, be)));
      });
    }
    function me() {
      H.current || (k.current.insideReactTree = !0, ee.start(0, () => {
        k.current.insideReactTree = !1;
      }));
    }
    const fe = f7(b) ? b : null;
    if (!(!y && !fe)) return Lut(fe && MR(fe, "focusout", pe), fe && MR(fe, "pointerdown", de), y && MR(y, "focusin", ue), y && MR(y, "focusout", pe), y && U && MR(y, "focusout", me, !0));
  }, [i, b, y, se, a, O, U, g, l, o, oe, I, w, k, ee, te, ie, u, d, le]), JTe.useEffect(() => {
    if (i || !y || !_) return;
    const ae = Array.from(U?.portalNode?.querySelectorAll(`[${VIs("portal")}]`) || []),
      ue = (O ? $sv(O.nodesRef.current, w()) : []).find(_e => Rrv(_e.context?.elements.domReference || null))?.context?.elements.domReference,
      me = [...[y, ...ae, G.current, Y.current, U?.beforeOutsideRef.current, U?.afterOutsideRef.current, ...le()], ue, But(d), But(u), I ? b : null].filter(_e => _e != null),
      fe = Wsv(me, {
        ariaHidden: a || I,
        mark: !1
      }),
      be = [y, ...ae].filter(_e => _e != null),
      ge = Wsv(be);
    return () => {
      ge(), fe();
    };
  }, [_, i, b, y, a, U, I, O, w, u, d, le]), sw(() => {
    if (!_ || i || !f7(se)) return;
    z.current = "", K.current = "";
    const ae = f5(se),
      de = Dut(ae);
    queueMicrotask(() => {
      const ue = A.current,
        pe = typeof ue == "function" ? ue(M.current || "") : ue;
      if (pe === void 0 || pe === !1 || XT(se, de)) return;
      let fe = null;
      const be = () => (fe == null && (fe = oe(se)), fe[0] || se);
      let ge;
      pe === !0 || pe === null ? ge = be() : ge = But(pe), ge = ge || be();
      const _e = XT(se, Dut(ae));
      LGl(ge, {
        preventScroll: ge === se,
        shouldFocus() {
          if (!N.current) return !1;
          if (_e) return !0;
          const Ee = Dut(ae);
          return !(Ee !== ge && XT(se, Ee));
        }
      });
    });
  }, [i, _, se, oe, A, M, N]), sw(() => {
    if (i || !se) return;
    const ae = f5(se),
      de = Dut(ae),
      ue = M.current == null;
    Cov(de);
    function pe(fe) {
      if (fe.open || (z.current = $sw(fe.nativeEvent, K.current)), fe.reason === PR.triggerHover && fe.nativeEvent.type === "mouseleave" && (j.current = !0), fe.reason === PR.outsidePress) if (fe.nested) j.current = !1;else if (arv(fe.nativeEvent) || lrv(fe.nativeEvent)) j.current = !1;else {
        let be = !1;
        f5(se).createElement("div").focus({
          get preventScroll() {
            return be = !0, !1;
          }
        }), be ? j.current = !1 : j.current = !0;
      }
    }
    S.on("openchange", pe);
    function me(fe) {
      const be = P.current;
      let ge = typeof be == "function" ? be(fe) : be;
      if (ge === void 0 || ge === !1) return null;
      ge === null && (ge = !0);
      const _e = b?.isConnected ? b : null,
        Ee = de?.isConnected && ere(de) !== "body" ? de : null;
      let ye = ue ? Ee || _e : _e || Ee;
      return ye || (ye = Tov() || null), typeof ge == "boolean" ? ye : But(ge) || ye || null;
    }
    return () => {
      S.off("openchange", pe);
      const fe = Dut(ae),
        be = le(),
        ge = XT(y, fe) || be.some(Te => Te === fe || XT(Te, fe)) || O && bRt(O.nodesRef.current, w(), !1).some(Te => XT(Te.context?.elements.floating, fe)),
        _e = P.current,
        Ee = z.current,
        ye = me(Ee);
      queueMicrotask(() => {
        const Te = Hsw(ye),
          Ce = typeof _e != "boolean";
        if (_e && !j.current && f7(Te) && (!(!Ce && Te !== fe && fe !== ae.body) || ge)) {
          const De = {
            preventScroll: !0
          };
          Ee === "keyboard" && (De.focusVisible = !0), Te.focus(De);
        }
        j.current = !1;
      });
    };
  }, [i, y, se, P, M, S, O, b, w, le]), sw(() => {
    if (!TDe.engine.webkit || _ || !y) return;
    const ae = Dut(f5(y));
    !f7(ae) || !fGl(ae) || XT(y, ae) && ae.blur();
  }, [_, y]), sw(() => {
    if (!(i || !U)) return U.setFocusManagerState({
      modal: a,
      closeOnFocusOut: l,
      open: _,
      onOpenChange: g.setOpen,
      domReference: b
    }), () => {
      U.setFocusManagerState(null);
    };
  }, [i, U, a, _, g, l, b]), sw(() => {
    if (!(i || !se)) return Eov(se), () => {
      queueMicrotask(ZGl);
    };
  }, [i, se]);
  const ce = !i && (a ? !I : !0) && (re || a);
  return jsw(JTe.Fragment, {
    children: [ce && wov(gRt, {
      "data-type": "inside",
      ref: Q,
      onFocus: ae => {
        if (a) {
          const de = oe();
          LGl(de[de.length - 1]);
        } else U?.portalNode && (j.current = !1, iOn(ae, U.portalNode) ? MGl(b)?.focus() : But(d ?? U.beforeOutsideRef)?.focus());
      }
    }), n, ce && wov(gRt, {
      "data-type": "inside",
      ref: X,
      onFocus: ae => {
        a ? LGl(oe()[0]) : U?.portalNode && (l && (j.current = !0), iOn(ae, U.portalNode) ? Fsv(b)?.focus() : But(u ?? U.afterOutsideRef)?.focus());
      }
    })]
  });
}
var JGl,
  Uut,
  Gsw = L({
    "FloatingFocusManager.mjs"() {
      "use client";

      E(), bU(), iJt(), _5i(), _sv(), vGl(), oce(), QV(), Put(), nJt(), Out(), QTe(), SGl(), Nut(), JLn(), DGl(), C5i(), xGl(), RBe(), sce(), NGl(), osw(), csw(), vov(), aJt(), sOn(), kov(), JGl = 20, Uut = [];
    }
  });
import * as eql from "./react-runtime/react/esm-index-production.js";