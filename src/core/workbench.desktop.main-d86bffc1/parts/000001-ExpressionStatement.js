!function () {
  try {
    var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
      n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "3eefc733-c214-58a6-9dae-319863691293");
  } catch (e) {}
}();
var _2g = Object.create,
  aZr = Object.defineProperty,
  b2g = Object.getOwnPropertyDescriptor,
  cZr = Object.getOwnPropertyNames,
  y2g = Object.getPrototypeOf,
  S2g = Object.prototype.hasOwnProperty,
  E2c = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
  I2c = e => {
    throw TypeError(e);
  },
  W = (e, t) => function () {
    return e && (t = (0, e[cZr(e)[0]])(e = 0)), t;
  },
  Wy = (e, t) => function () {
    return t || (0, e[cZr(e)[0]])((t = {
      exports: {}
    }).exports, t), t.exports;
  },
  rc = (e, t) => {
    for (var n in t) aZr(e, n, {
      get: t[n],
      enumerable: !0
    });
  },
  k2g = (e, t, n, i) => {
    if (t && typeof t == "object" || typeof t == "function") for (let r of cZr(t)) !S2g.call(e, r) && r !== n && aZr(e, r, {
      get: () => t[r],
      enumerable: !(i = b2g(t, r)) || i.enumerable
    });
    return e;
  },
  lZr = (e, t, n) => (n = e != null ? _2g(y2g(e)) : {}, k2g(t || !e || !e.__esModule ? aZr(n, "default", {
    value: e,
    enumerable: !0
  }) : n, e)),
  YJ = (e, t, n) => {
    if (t != null) {
      typeof t != "object" && typeof t != "function" && I2c("Object expected");
      var i, r;
      n && (i = t[E2c("asyncDispose")]), i === void 0 && (i = t[E2c("dispose")], n && (r = i)), typeof i != "function" && I2c("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), e.push([n, i, t]);
    } else n && e.push([n]);
    return t;
  },
  kfe = (e, t, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
        return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
      },
      r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = e.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
        } catch (c) {
          r(c);
        }
        if (n) throw t;
      };
    return s();
  };
function re(e, t, n, i) {
  var r = arguments.length,
    s = r < 3 ? t : i === null ? i = Object.getOwnPropertyDescriptor(t, n) : i,
    o;
  if (typeof Reflect == "object" && typeof Reflect.decorate == "function") s = Reflect.decorate(e, t, n, i);else for (var a = e.length - 1; a >= 0; a--) (o = e[a]) && (s = (r < 3 ? o(s) : r > 3 ? o(t, n, s) : o(t, n)) || s);
  return r > 3 && s && Object.defineProperty(t, n, s), s;
}
function C(e, t) {
  return function (n, i) {
    t(n, i, e);
  };
}
var uZr,
  I = W({
    "tslib.es6.js"() {
      uZr = Object.create ? (function (e, t, n, i) {
        i === void 0 && (i = n);
        var r = Object.getOwnPropertyDescriptor(t, n);
        (!r || ("get" in r ? !t.__esModule : r.writable || r.configurable)) && (r = {
          enumerable: !0,
          get: function () {
            return t[n];
          }
        }), Object.defineProperty(e, i, r);
      }) : (function (e, t, n, i) {
        i === void 0 && (i = n), e[i] = t[n];
      });
    }
  }),
  np,
  EE = W({
    "debug-build.js"() {
      "use strict";

      I(), np = !1;
    }
  }),
  Og,
  M3 = W({
    "worldwide.js"() {
      "use strict";

      I(), Og = globalThis;
    }
  }),
  kCe,
  dZr = W({
    "version.js"() {
      "use strict";

      I(), kCe = "10.25.0-cursor";
    }
  });
function wCe() {
  return TOt(Og), Og;
}
function TOt(e) {
  const t = e.__SENTRY__ = e.__SENTRY__ || {};
  return t.version = t.version || kCe, t[kCe] = t[kCe] || {};
}
function dmt(e, t, n = Og) {
  const i = n.__SENTRY__ = n.__SENTRY__ || {},
    r = i[kCe] = i[kCe] || {};
  return r[e] || (r[e] = t());
}
var wfe = W({
  "carrier.js"() {
    "use strict";

    I(), dZr(), M3();
  }
});
function ORe(e) {
  if (!("console" in Og)) return e();
  const t = Og.console,
    n = {},
    i = Object.keys(IOt);
  i.forEach(r => {
    const s = IOt[r];
    n[r] = t[r], t[r] = s;
  });
  try {
    return e();
  } finally {
    i.forEach(r => {
      t[r] = n[r];
    });
  }
}
function w2g() {
  pZr().enabled = !0;
}
function C2g() {
  pZr().enabled = !1;
}
function x2c() {
  return pZr().enabled;
}
function T2g(...e) {
  hZr("log", ...e);
}
function E2g(...e) {
  hZr("warn", ...e);
}
function I2g(...e) {
  hZr("error", ...e);
}
function hZr(e, ...t) {
  np && x2c() && ORe(() => {
    Og.console[e](`${A2c}[${e}]:`, ...t);
  });
}
function pZr() {
  return np ? dmt("loggerSettings", () => ({
    enabled: !1
  })) : {
    enabled: !1
  };
}
var EOt,
  A2c,
  IOt,
  Jr,
  tw = W({
    "debug-logger.js"() {
      "use strict";

      I(), wfe(), EE(), M3(), EOt = ["debug", "info", "warn", "error", "log", "assert", "trace"], A2c = "Sentry Logger ", IOt = {}, Jr = {
        enable: w2g,
        disable: C2g,
        isEnabled: x2c,
        log: T2g,
        warn: E2g,
        error: I2g
      };
    }
  });
function Jvi(...e) {
  const t = e.sort((n, i) => n[0] - i[0]).map(n => n[1]);
  return (n, i = 0, r = 0) => {
    const s = [],
      o = n.split(`
`);
    for (let a = i; a < o.length; a++) {
      let c = o[a];
      c.length > 1024 && (c = c.slice(0, 1024));
      const l = vZr.test(c) ? c.replace(vZr, "$1") : c;
      if (!l.match(/\S*Error: /)) {
        for (const u of t) {
          const h = u(l);
          if (h) {
            s.push(h);
            break;
          }
        }
        if (s.length >= fZr + r) break;
      }
    }
    return gZr(s.slice(r));
  };
}
function mZr(e) {
  return Array.isArray(e) ? Jvi(...e) : e;
}
function gZr(e) {
  if (!e.length) return [];
  const t = Array.from(e);
  return /sentryWrapped/.test(e_i(t).function || "") && t.pop(), t.reverse(), _Zr.test(e_i(t).function || "") && (t.pop(), _Zr.test(e_i(t).function || "") && t.pop()), t.slice(0, fZr).map(n => ({
    ...n,
    filename: n.filename || e_i(t).filename,
    function: n.function || kU
  }));
}
function e_i(e) {
  return e[e.length - 1] || {};
}
function oY(e) {
  try {
    return !e || typeof e != "function" ? n_i : e.name || n_i;
  } catch {
    return n_i;
  }
}
function t_i(e) {
  const t = e.exception;
  if (t) {
    const n = [];
    try {
      return t.values.forEach(i => {
        i.stacktrace.frames && n.push(...i.stacktrace.frames);
      }), n;
    } catch {
      return;
    }
  }
}
var fZr,
  kU,
  vZr,
  _Zr,
  n_i,
  hmt = W({
    "stacktrace.js"() {
      "use strict";

      I(), fZr = 50, kU = "?", vZr = /\(error: (.*)\)/, _Zr = /captureMessage|captureException/, n_i = "<anonymous>";
    }
  });
function N5e(e, t) {
  pmt[e] = pmt[e] || [], pmt[e].push(t);
}
function x2g() {
  Object.keys(pmt).forEach(e => {
    pmt[e] = void 0;
  });
}
function O5e(e, t) {
  if (!bZr[e]) {
    bZr[e] = !0;
    try {
      t();
    } catch (n) {
      np && Jr.error(`Error while instrumenting ${e}`, n);
    }
  }
}
function Wle(e, t) {
  const n = e && pmt[e];
  if (n) for (const i of n) try {
    i(t);
  } catch (r) {
    np && Jr.error(`Error while triggering instrumentation handler.
Type: ${e}
Name: ${oY(i)}
Error:`, r);
  }
}
var pmt,
  bZr,
  Cfn = W({
    "handlers.js"() {
      "use strict";

      I(), EE(), tw(), hmt(), pmt = {}, bZr = {};
    }
  });
function i_i(e) {
  const t = "error";
  N5e(t, e), O5e(t, A2g);
}
function A2g() {
  r_i = Og.onerror, Og.onerror = function (e, t, n, i, r) {
    return Wle("error", {
      column: i,
      error: r,
      line: n,
      msg: e,
      url: t
    }), r_i ? r_i.apply(this, arguments) : !1;
  }, Og.onerror.__SENTRY_INSTRUMENTED__ = !0;
}
var r_i,
  R2c = W({
    "globalError.js"() {
      "use strict";

      I(), M3(), Cfn(), r_i = null;
    }
  });
function s_i(e) {
  const t = "unhandledrejection";
  N5e(t, e), O5e(t, R2g);
}
function R2g() {
  o_i = Og.onunhandledrejection, Og.onunhandledrejection = function (e) {
    return Wle("unhandledrejection", e), o_i ? o_i.apply(this, arguments) : !0;
  }, Og.onunhandledrejection.__SENTRY_INSTRUMENTED__ = !0;
}
var o_i,
  M2c = W({
    "globalUnhandledRejection.js"() {
      "use strict";

      I(), M3(), Cfn(), o_i = null;
    }
  });
function CCe(e) {
  switch (kZr.call(e)) {
    case "[object Error]":
    case "[object Exception]":
    case "[object DOMException]":
    case "[object WebAssembly.Exception]":
      return !0;
    default:
      return FRe(e, Error);
  }
}
function xOt(e, t) {
  return kZr.call(e) === `[object ${t}]`;
}
function AOt(e) {
  return xOt(e, "ErrorEvent");
}
function Tfn(e) {
  return xOt(e, "DOMError");
}
function yZr(e) {
  return xOt(e, "DOMException");
}
function XJ(e) {
  return xOt(e, "String");
}
function mmt(e) {
  return typeof e == "object" && e !== null && "__sentry_template_string__" in e && "__sentry_template_values__" in e;
}
function Gle(e) {
  return e === null || mmt(e) || typeof e != "object" && typeof e != "function";
}
function aY(e) {
  return xOt(e, "Object");
}
function mKe(e) {
  return typeof Event < "u" && FRe(e, Event);
}
function D2c(e) {
  return typeof Element < "u" && FRe(e, Element);
}
function P2c(e) {
  return xOt(e, "RegExp");
}
function gKe(e) {
  return !!(e?.then && typeof e.then == "function");
}
function L2c(e) {
  return aY(e) && "nativeEvent" in e && "preventDefault" in e && "stopPropagation" in e;
}
function FRe(e, t) {
  try {
    return e instanceof t;
  } catch {
    return !1;
  }
}
function SZr(e) {
  return !!(typeof e == "object" && e !== null && (e.__isVue || e._isVue));
}
function N2c(e) {
  return typeof Request < "u" && FRe(e, Request);
}
var kZr,
  g5 = W({
    "is.js"() {
      "use strict";

      I(), kZr = Object.prototype.toString;
    }
  });
function cY(e, t = {}) {
  if (!e) return "<unknown>";
  try {
    let n = e;
    const i = 5,
      r = [];
    let s = 0,
      o = 0;
    const a = " > ",
      c = a.length;
    let l;
    const u = Array.isArray(t) ? t : t.keyAttrs,
      h = !Array.isArray(t) && t.maxStringLength || O2c;
    for (; n && s++ < i && (l = M2g(n, u), !(l === "html" || s > 1 && o + r.length * c + l.length >= h));) r.push(l), o += l.length, n = n.parentNode;
    return r.reverse().join(a);
  } catch {
    return "<unknown>";
  }
}
function M2g(e, t) {
  const n = e,
    i = [];
  if (!n?.tagName) return "";
  if (c_i.HTMLElement && n instanceof HTMLElement && n.dataset) {
    if (n.dataset.sentryComponent) return n.dataset.sentryComponent;
    if (n.dataset.sentryElement) return n.dataset.sentryElement;
  }
  i.push(n.tagName.toLowerCase());
  const r = t?.length ? t.filter(o => n.getAttribute(o)).map(o => [o, n.getAttribute(o)]) : null;
  if (r?.length) r.forEach(o => {
    i.push(`[${o[0]}="${o[1]}"]`);
  });else {
    n.id && i.push(`#${n.id}`);
    const o = n.className;
    if (o && XJ(o)) {
      const a = o.split(/\s+/);
      for (const c of a) i.push(`.${c}`);
    }
  }
  const s = ["aria-label", "type", "name", "title", "alt"];
  for (const o of s) {
    const a = n.getAttribute(o);
    a && i.push(`[${o}="${a}"]`);
  }
  return i.join("");
}
function jle() {
  try {
    return c_i.document.location.href;
  } catch {
    return "";
  }
}
function a_i(e) {
  if (!c_i.HTMLElement) return null;
  let t = e;
  const n = 5;
  for (let i = 0; i < n; i++) {
    if (!t) return null;
    if (t instanceof HTMLElement) {
      if (t.dataset.sentryComponent) return t.dataset.sentryComponent;
      if (t.dataset.sentryElement) return t.dataset.sentryElement;
    }
    t = t.parentNode;
  }
  return null;
}
var c_i,
  O2c,
  F2c = W({
    "browser.js"() {
      "use strict";

      I(), g5(), M3(), c_i = Og, O2c = 80;
    }
  });
function dA(e, t, n) {
  if (!(t in e)) return;
  const i = e[t];
  if (typeof i != "function") return;
  const r = n(i);
  typeof r == "function" && l_i(r, i);
  try {
    e[t] = r;
  } catch {
    np && Jr.log(`Failed to replace method "${t}" in object`, e);
  }
}
function EW(e, t, n) {
  try {
    Object.defineProperty(e, t, {
      value: n,
      writable: !0,
      configurable: !0
    });
  } catch {
    np && Jr.log(`Failed to add non-enumerable property "${t}" to object`, e);
  }
}
function l_i(e, t) {
  try {
    const n = t.prototype || {};
    e.prototype = t.prototype = n, EW(e, "__sentry_original__", t);
  } catch {}
}
function ROt(e) {
  return e.__sentry_original__;
}
function wZr(e) {
  if (CCe(e)) return {
    message: e.message,
    name: e.name,
    stack: e.stack,
    ...U2c(e)
  };
  if (mKe(e)) {
    const t = {
      type: e.type,
      target: B2c(e.target),
      currentTarget: B2c(e.currentTarget),
      ...U2c(e)
    };
    return typeof CustomEvent < "u" && FRe(e, CustomEvent) && (t.detail = e.detail), t;
  } else return e;
}
function B2c(e) {
  try {
    return D2c(e) ? cY(e) : Object.prototype.toString.call(e);
  } catch {
    return "<unknown>";
  }
}
function U2c(e) {
  if (typeof e == "object" && e !== null) {
    const t = {};
    for (const n in e) Object.prototype.hasOwnProperty.call(e, n) && (t[n] = e[n]);
    return t;
  } else return {};
}
function u_i(e) {
  const t = Object.keys(wZr(e));
  return t.sort(), t[0] ? t.join(", ") : "[object has no keys]";
}
function D2g(e) {
  return CZr(e, new Map());
}
function CZr(e, t) {
  if (e === null || typeof e != "object") return e;
  const n = t.get(e);
  if (n !== void 0) return n;
  if (Array.isArray(e)) {
    const i = [];
    return t.set(e, i), e.forEach(r => {
      i.push(CZr(r, t));
    }), i;
  }
  if (P2g(e)) {
    const i = {};
    return t.set(e, i), Object.keys(e).forEach(s => {
      const o = e[s];
      o !== void 0 && (i[s] = CZr(o, t));
    }), i;
  }
  return e;
}
function P2g(e) {
  const t = e.constructor;
  return t === Object || t === void 0;
}
function L2g(e) {
  let t;
  switch (!0) {
    case e == null:
      t = new String(e);
      break;
    case typeof e == "symbol" || typeof e == "bigint":
      t = Object(e);
      break;
    case Gle(e):
      t = new e.constructor(e);
      break;
    default:
      t = e;
      break;
  }
  return t;
}
var pV = W({
  "object.js"() {
    "use strict";

    I(), EE(), F2c(), tw(), g5();
  }
});
function N2g(e) {
  return e.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d");
}
var $2c = W({
  "escapeStringForRegex.js"() {
    "use strict";

    I();
  }
});
function MOt(e, t = 0) {
  return typeof e != "string" || t === 0 || e.length <= t ? e : `${e.slice(0, t)}...`;
}
function d_i(e, t) {
  let n = e;
  const i = n.length;
  if (i <= 150) return n;
  t > i && (t = i);
  let r = Math.max(t - 60, 0);
  r < 5 && (r = 0);
  let s = Math.min(r + 140, i);
  return s > i - 5 && (s = i), s === i && (r = Math.max(s - 140, 0)), n = n.slice(r, s), r > 0 && (n = `'{snip} ${n}`), s < i && (n += " {snip}"), n;
}
function fKe(e, t) {
  if (!Array.isArray(e)) return "";
  const n = [];
  for (let i = 0; i < e.length; i++) {
    const r = e[i];
    try {
      SZr(r) ? n.push("[VueViewModel]") : n.push(String(r));
    } catch {
      n.push("[value cannot be serialized]");
    }
  }
  return n.join(t);
}
function Efn(e, t, n = !1) {
  return XJ(e) ? P2c(t) ? t.test(e) : XJ(t) ? n ? e === t : e.includes(t) : !1 : !1;
}
function mV(e, t = [], n = !1) {
  return t.some(i => Efn(e, i, n));
}
var BRe = W({
  "string.js"() {
    "use strict";

    I(), g5(), $2c();
  }
});
function O2g() {
  const e = Og;
  return e.crypto || e.msCrypto;
}
function F2g() {
  return Math.random() * 16;
}
function gx(e = O2g()) {
  try {
    if (e?.randomUUID) return e.randomUUID().replace(/-/g, "");
  } catch {}
  return xZr || (xZr = "10000000100040008000" + 1e11), xZr.replace(/[018]/g, t => (t ^ (F2g() & 15) >> t / 4).toString(16));
}
function H2c(e) {
  return e.exception?.values?.[0];
}
function F5e(e) {
  const {
    message: t,
    event_id: n
  } = e;
  if (t) return t;
  const i = H2c(e);
  return i ? i.type && i.value ? `${i.type}: ${i.value}` : i.type || i.value || n || "<unknown>" : n || "<unknown>";
}
function vKe(e, t, n) {
  const i = e.exception = e.exception || {},
    r = i.values = i.values || [],
    s = r[0] = r[0] || {};
  s.value || (s.value = t || ""), s.type || (s.type = n || "Error");
}
function IW(e, t) {
  const n = H2c(e);
  if (!n) return;
  const i = {
      type: "generic",
      handled: !0
    },
    r = n.mechanism;
  if (n.mechanism = {
    ...i,
    ...r,
    ...t
  }, t && "data" in t) {
    const s = {
      ...r?.data,
      ...t.data
    };
    n.mechanism.data = s;
  }
}
function TZr(e) {
  return parseInt(e || "", 10);
}
function B2g(e) {
  const t = e.match(W2c) || [],
    n = TZr(t[1]),
    i = TZr(t[2]),
    r = TZr(t[3]);
  return {
    buildmetadata: t[5],
    major: isNaN(n) ? void 0 : n,
    minor: isNaN(i) ? void 0 : i,
    patch: isNaN(r) ? void 0 : r,
    prerelease: t[4]
  };
}
function EZr(e, t, n = 5) {
  if (t.lineno === void 0) return;
  const i = e.length,
    r = Math.max(Math.min(i - 1, t.lineno - 1), 0);
  t.pre_context = e.slice(Math.max(0, r - n), r).map(o => d_i(o, 0));
  const s = Math.min(i - 1, r);
  t.context_line = d_i(e[s], t.colno || 0), t.post_context = e.slice(Math.min(r + 1, i), r + 1 + n).map(o => d_i(o, 0));
}
function IZr(e) {
  if (U2g(e)) return !0;
  try {
    EW(e, "__sentry_captured__", !0);
  } catch {}
  return !1;
}
function U2g(e) {
  try {
    return e.__sentry_captured__;
  } catch {}
}
var xZr,
  W2c,
  Mre = W({
    "misc.js"() {
      "use strict";

      I(), pV(), BRe(), M3(), W2c = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/;
    }
  });
function URe() {
  return Date.now() / AZr;
}
function $2g() {
  const {
    performance: e
  } = Og;
  if (!e?.now || !e.timeOrigin) return URe;
  const t = e.timeOrigin;
  return () => (t + e.now()) / AZr;
}
function rR() {
  return (G2c ?? (G2c = $2g()))();
}
function H2g() {
  const {
    performance: e
  } = Og;
  if (!e?.now) return [void 0, "none"];
  const t = 3600 * 1e3,
    n = e.now(),
    i = Date.now(),
    r = e.timeOrigin ? Math.abs(e.timeOrigin + n - i) : t,
    s = r < t,
    o = e.timing?.navigationStart,
    c = typeof o == "number" ? Math.abs(o + n - i) : t,
    l = c < t;
  return s || l ? r <= c ? [e.timeOrigin, "timeOrigin"] : [o, "navigationStart"] : [i, "dateNow"];
}
function wU() {
  return RZr || (RZr = H2g()), RZr[0];
}
var AZr,
  G2c,
  RZr,
  Vle = W({
    "time.js"() {
      "use strict";

      I(), M3(), AZr = 1e3;
    }
  });
function j2c(e) {
  const t = rR(),
    n = {
      sid: gx(),
      init: !0,
      timestamp: t,
      started: t,
      duration: 0,
      status: "ok",
      errors: 0,
      ignoreDuration: !1,
      toJSON: () => W2g(n)
    };
  return e && gmt(n, e), n;
}
function gmt(e, t = {}) {
  if (t.user && (!e.ipAddress && t.user.ip_address && (e.ipAddress = t.user.ip_address), !e.did && !t.did && (e.did = t.user.id || t.user.email || t.user.username)), e.timestamp = t.timestamp || rR(), t.abnormal_mechanism && (e.abnormal_mechanism = t.abnormal_mechanism), t.ignoreDuration && (e.ignoreDuration = t.ignoreDuration), t.sid && (e.sid = t.sid.length === 32 ? t.sid : gx()), t.init !== void 0 && (e.init = t.init), !e.did && t.did && (e.did = `${t.did}`), typeof t.started == "number" && (e.started = t.started), e.ignoreDuration) e.duration = void 0;else if (typeof t.duration == "number") e.duration = t.duration;else {
    const n = e.timestamp - e.started;
    e.duration = n >= 0 ? n : 0;
  }
  t.release && (e.release = t.release), t.environment && (e.environment = t.environment), !e.ipAddress && t.ipAddress && (e.ipAddress = t.ipAddress), !e.userAgent && t.userAgent && (e.userAgent = t.userAgent), typeof t.errors == "number" && (e.errors = t.errors), t.status && (e.status = t.status);
}
function V2c(e, t) {
  let n = {};
  t ? n = {
    status: t
  } : e.status === "ok" && (n = {
    status: "exited"
  }), gmt(e, n);
}
function W2g(e) {
  return {
    sid: `${e.sid}`,
    init: e.init,
    started: new Date(e.started * 1e3).toISOString(),
    timestamp: new Date(e.timestamp * 1e3).toISOString(),
    status: e.status,
    errors: e.errors,
    did: typeof e.did == "number" || typeof e.did == "string" ? `${e.did}` : void 0,
    duration: e.duration,
    abnormal_mechanism: e.abnormal_mechanism,
    attrs: {
      release: e.release,
      environment: e.environment,
      ip_address: e.ipAddress,
      user_agent: e.userAgent
    }
  };
}
var h_i = W({
  "session.js"() {
    "use strict";

    I(), Mre(), Vle();
  }
});
function Ifn(e, t, n = 2) {
  if (!t || typeof t != "object" || n <= 0) return t;
  if (e && Object.keys(t).length === 0) return e;
  const i = {
    ...e
  };
  for (const r in t) Object.prototype.hasOwnProperty.call(t, r) && (i[r] = Ifn(i[r], t[r], n - 1));
  return i;
}
var MZr = W({
  "merge.js"() {
    "use strict";

    I();
  }
});
function qle() {
  return gx();
}
function zle() {
  return gx().substring(16);
}
var _Ke = W({
  "propagationContext.js"() {
    "use strict";

    I(), Mre();
  }
});
function Cfe(e, t) {
  t ? EW(e, p_i, t) : delete e[p_i];
}
function DOt(e) {
  return e[p_i];
}
var p_i,
  fmt = W({
    "spanOnScope.js"() {
      "use strict";

      I(), pV(), p_i = "_sentrySpan";
    }
  }),
  q2c,
  TCe,
  xfn = W({
    "scope.js"() {
      "use strict";

      I(), EE(), h_i(), tw(), g5(), MZr(), Mre(), _Ke(), fmt(), BRe(), Vle(), q2c = 100, TCe = class y4a {
        constructor() {
          this._notifyingListeners = !1, this._scopeListeners = [], this._eventProcessors = [], this._breadcrumbs = [], this._attachments = [], this._user = {}, this._tags = {}, this._extra = {}, this._contexts = {}, this._sdkProcessingMetadata = {}, this._propagationContext = {
            traceId: qle(),
            sampleRand: Math.random()
          };
        }
        clone() {
          const t = new y4a();
          return t._breadcrumbs = [...this._breadcrumbs], t._tags = {
            ...this._tags
          }, t._extra = {
            ...this._extra
          }, t._contexts = {
            ...this._contexts
          }, this._contexts.flags && (t._contexts.flags = {
            values: [...this._contexts.flags.values]
          }), t._user = this._user, t._level = this._level, t._session = this._session, t._transactionName = this._transactionName, t._fingerprint = this._fingerprint, t._eventProcessors = [...this._eventProcessors], t._attachments = [...this._attachments], t._sdkProcessingMetadata = {
            ...this._sdkProcessingMetadata
          }, t._propagationContext = {
            ...this._propagationContext
          }, t._client = this._client, t._lastEventId = this._lastEventId, Cfe(t, DOt(this)), t;
        }
        setClient(t) {
          this._client = t;
        }
        setLastEventId(t) {
          this._lastEventId = t;
        }
        getClient() {
          return this._client;
        }
        lastEventId() {
          return this._lastEventId;
        }
        addScopeListener(t) {
          this._scopeListeners.push(t);
        }
        addEventProcessor(t) {
          return this._eventProcessors.push(t), this;
        }
        setUser(t) {
          return this._user = t || {
            email: void 0,
            id: void 0,
            ip_address: void 0,
            username: void 0
          }, this._session && gmt(this._session, {
            user: t
          }), this._notifyScopeListeners(), this;
        }
        getUser() {
          return this._user;
        }
        setTags(t) {
          return this._tags = {
            ...this._tags,
            ...t
          }, this._notifyScopeListeners(), this;
        }
        setTag(t, n) {
          return this._tags = {
            ...this._tags,
            [t]: n
          }, this._notifyScopeListeners(), this;
        }
        setExtras(t) {
          return this._extra = {
            ...this._extra,
            ...t
          }, this._notifyScopeListeners(), this;
        }
        setExtra(t, n) {
          return this._extra = {
            ...this._extra,
            [t]: n
          }, this._notifyScopeListeners(), this;
        }
        setFingerprint(t) {
          return this._fingerprint = t, this._notifyScopeListeners(), this;
        }
        setLevel(t) {
          return this._level = t, this._notifyScopeListeners(), this;
        }
        setTransactionName(t) {
          return this._transactionName = t, this._notifyScopeListeners(), this;
        }
        setContext(t, n) {
          return n === null ? delete this._contexts[t] : this._contexts[t] = n, this._notifyScopeListeners(), this;
        }
        setSession(t) {
          return t ? this._session = t : delete this._session, this._notifyScopeListeners(), this;
        }
        getSession() {
          return this._session;
        }
        update(t) {
          if (!t) return this;
          const n = typeof t == "function" ? t(this) : t,
            i = n instanceof y4a ? n.getScopeData() : aY(n) ? t : void 0,
            {
              tags: r,
              extra: s,
              user: o,
              contexts: a,
              level: c,
              fingerprint: l = [],
              propagationContext: u
            } = i || {};
          return this._tags = {
            ...this._tags,
            ...r
          }, this._extra = {
            ...this._extra,
            ...s
          }, this._contexts = {
            ...this._contexts,
            ...a
          }, o && Object.keys(o).length && (this._user = o), c && (this._level = c), l.length && (this._fingerprint = l), u && (this._propagationContext = u), this;
        }
        clear() {
          return this._breadcrumbs = [], this._tags = {}, this._extra = {}, this._user = {}, this._contexts = {}, this._level = void 0, this._transactionName = void 0, this._fingerprint = void 0, this._session = void 0, Cfe(this, void 0), this._attachments = [], this.setPropagationContext({
            traceId: qle(),
            sampleRand: Math.random()
          }), this._notifyScopeListeners(), this;
        }
        addBreadcrumb(t, n) {
          const i = typeof n == "number" ? n : q2c;
          if (i <= 0) return this;
          const r = {
            timestamp: URe(),
            ...t,
            message: t.message ? MOt(t.message, 2048) : t.message
          };
          return this._breadcrumbs.push(r), this._breadcrumbs.length > i && (this._breadcrumbs = this._breadcrumbs.slice(-i), this._client?.recordDroppedEvent("buffer_overflow", "log_item")), this._notifyScopeListeners(), this;
        }
        getLastBreadcrumb() {
          return this._breadcrumbs[this._breadcrumbs.length - 1];
        }
        clearBreadcrumbs() {
          return this._breadcrumbs = [], this._notifyScopeListeners(), this;
        }
        addAttachment(t) {
          return this._attachments.push(t), this;
        }
        clearAttachments() {
          return this._attachments = [], this;
        }
        getScopeData() {
          return {
            breadcrumbs: this._breadcrumbs,
            attachments: this._attachments,
            contexts: this._contexts,
            tags: this._tags,
            extra: this._extra,
            user: this._user,
            level: this._level,
            fingerprint: this._fingerprint || [],
            eventProcessors: this._eventProcessors,
            propagationContext: this._propagationContext,
            sdkProcessingMetadata: this._sdkProcessingMetadata,
            transactionName: this._transactionName,
            span: DOt(this)
          };
        }
        setSDKProcessingMetadata(t) {
          return this._sdkProcessingMetadata = Ifn(this._sdkProcessingMetadata, t, 2), this;
        }
        setPropagationContext(t) {
          return this._propagationContext = t, this;
        }
        getPropagationContext() {
          return this._propagationContext;
        }
        captureException(t, n) {
          const i = n?.event_id || gx();
          if (!this._client) return np && Jr.warn("No client configured on scope - will not capture exception!"), i;
          const r = new Error("Sentry syntheticException");
          return this._client.captureException(t, {
            originalException: t,
            syntheticException: r,
            ...n,
            event_id: i
          }, this), i;
        }
        captureMessage(t, n, i) {
          const r = i?.event_id || gx();
          if (!this._client) return np && Jr.warn("No client configured on scope - will not capture message!"), r;
          const s = new Error(t);
          return this._client.captureMessage(t, n, {
            originalException: t,
            syntheticException: s,
            ...i,
            event_id: r
          }, this), r;
        }
        captureEvent(t, n) {
          const i = n?.event_id || gx();
          return this._client ? (this._client.captureEvent(t, {
            ...n,
            event_id: i
          }, this), i) : (np && Jr.warn("No client configured on scope - will not capture event!"), i);
        }
        _notifyScopeListeners() {
          this._notifyingListeners || (this._notifyingListeners = !0, this._scopeListeners.forEach(t => {
            t(this);
          }), this._notifyingListeners = !1);
        }
      };
    }
  });
function z2c() {
  return dmt("defaultCurrentScope", () => new TCe());
}
function K2c() {
  return dmt("defaultIsolationScope", () => new TCe());
}
var Y2c = W({
  "defaultScopes.js"() {
    "use strict";

    I(), wfe(), xfn();
  }
});
function POt() {
  const e = wCe(),
    t = TOt(e);
  return t.stack = t.stack || new Z2c(z2c(), K2c());
}
function G2g(e) {
  return POt().withScope(e);
}
function j2g(e, t) {
  const n = POt();
  return n.withScope(() => (n.getStackTop().scope = e, t(e)));
}
function X2c(e) {
  return POt().withScope(() => e(POt().getIsolationScope()));
}
function V2g() {
  return {
    withIsolationScope: X2c,
    withScope: G2g,
    withSetScope: j2g,
    withSetIsolationScope: (e, t) => X2c(t),
    getCurrentScope: () => POt().getScope(),
    getIsolationScope: () => POt().getIsolationScope()
  };
}
var Z2c,
  q2g = W({
    "stackStrategy.js"() {
      "use strict";

      I(), Y2c(), xfn(), g5(), wfe(), Z2c = class {
        constructor(e, t) {
          let n;
          e ? n = e : n = new TCe();
          let i;
          t ? i = t : i = new TCe(), this._stack = [{
            scope: n
          }], this._isolationScope = i;
        }
        withScope(e) {
          const t = this._pushScope();
          let n;
          try {
            n = e(t);
          } catch (i) {
            throw this._popScope(), i;
          }
          return gKe(n) ? n.then(i => (this._popScope(), i), i => {
            throw this._popScope(), i;
          }) : (this._popScope(), n);
        }
        getClient() {
          return this.getStackTop().client;
        }
        getScope() {
          return this.getStackTop().scope;
        }
        getIsolationScope() {
          return this._isolationScope;
        }
        getStackTop() {
          return this._stack[this._stack.length - 1];
        }
        _pushScope() {
          const e = this.getScope().clone();
          return this._stack.push({
            client: this.getClient(),
            scope: e
          }), e;
        }
        _popScope() {
          return this._stack.length <= 1 ? !1 : !!this._stack.pop();
        }
      };
    }
  });
function z2g(e) {
  const t = wCe(),
    n = TOt(t);
  n.acs = e;
}
function bKe(e) {
  const t = TOt(e);
  return t.acs ? t.acs : V2g();
}
var Afn = W({
  "index.js"() {
    "use strict";

    I(), wfe(), q2g();
  }
});
function tv() {
  const e = wCe();
  return bKe(e).getCurrentScope();
}
function fx() {
  const e = wCe();
  return bKe(e).getIsolationScope();
}
function Dre() {
  return dmt("globalScope", () => new TCe());
}
function f5(...e) {
  const t = wCe(),
    n = bKe(t);
  if (e.length === 2) {
    const [i, r] = e;
    return i ? n.withSetScope(i, r) : n.withScope(r);
  }
  return n.withScope(e[0]);
}
function LOt(...e) {
  const t = wCe(),
    n = bKe(t);
  if (e.length === 2) {
    const [i, r] = e;
    return i ? n.withSetIsolationScope(i, r) : n.withIsolationScope(r);
  }
  return n.withIsolationScope(e[0]);
}
function Gu() {
  return tv().getClient();
}
function DZr(e) {
  const t = e.getPropagationContext(),
    {
      traceId: n,
      parentSpanId: i,
      propagationSpanId: r
    } = t,
    s = {
      trace_id: n,
      span_id: r || zle()
    };
  return i && (s.parent_span_id = i), s;
}
var UT = W({
    "currentScopes.js"() {
      "use strict";

      I(), Afn(), wfe(), xfn(), _Ke();
    }
  }),
  JL,
  yKe,
  Rfn,
  r1,
  VC,
  $Re,
  vmt,
  _mt,
  Mfn,
  Dfn,
  SKe,
  Q2c,
  J2c,
  eOc,
  Pfn,
  Lfn,
  m_i,
  g6 = W({
    "semanticAttributes.js"() {
      "use strict";

      I(), JL = "sentry.source", yKe = "sentry.sample_rate", Rfn = "sentry.previous_trace_sample_rate", r1 = "sentry.op", VC = "sentry.origin", $Re = "sentry.idle_span_finish_reason", vmt = "sentry.measurement_unit", _mt = "sentry.measurement_value", Mfn = "sentry.custom_span_name", Dfn = "sentry.profile_id", SKe = "sentry.exclusive_time", Q2c = "cache.hit", J2c = "cache.key", eOc = "cache.item_size", Pfn = "http.request.method", Lfn = "url.full", m_i = "sentry.link.type";
    }
  });
function PZr(e) {
  if (e < 400 && e >= 100) return {
    code: Nfn
  };
  if (e >= 400 && e < 500) switch (e) {
    case 401:
      return {
        code: A0,
        message: "unauthenticated"
      };
    case 403:
      return {
        code: A0,
        message: "permission_denied"
      };
    case 404:
      return {
        code: A0,
        message: "not_found"
      };
    case 409:
      return {
        code: A0,
        message: "already_exists"
      };
    case 413:
      return {
        code: A0,
        message: "failed_precondition"
      };
    case 429:
      return {
        code: A0,
        message: "resource_exhausted"
      };
    case 499:
      return {
        code: A0,
        message: "cancelled"
      };
    default:
      return {
        code: A0,
        message: "invalid_argument"
      };
  }
  if (e >= 500 && e < 600) switch (e) {
    case 501:
      return {
        code: A0,
        message: "unimplemented"
      };
    case 503:
      return {
        code: A0,
        message: "unavailable"
      };
    case 504:
      return {
        code: A0,
        message: "deadline_exceeded"
      };
    default:
      return {
        code: A0,
        message: "internal_error"
      };
  }
  return {
    code: A0,
    message: "internal_error"
  };
}
function bmt(e, t) {
  e.setAttribute("http.response.status_code", t);
  const n = PZr(t);
  n.message !== "unknown_error" && e.setStatus(n);
}
var LZr,
  Nfn,
  A0,
  NOt = W({
    "spanstatus.js"() {
      "use strict";

      I(), LZr = 0, Nfn = 1, A0 = 2;
    }
  });
function K2g(e) {
  try {
    const t = Og.WeakRef;
    if (typeof t == "function") return new t(e);
  } catch {}
  return e;
}
function Y2g(e) {
  if (e) {
    if (typeof e == "object" && "deref" in e && typeof e.deref == "function") try {
      return e.deref();
    } catch {
      return;
    }
    return e;
  }
}
function tOc(e, t, n) {
  e && (EW(e, OZr, K2g(n)), EW(e, NZr, t));
}
function Ofn(e) {
  const t = e;
  return {
    scope: t[NZr],
    isolationScope: Y2g(t[OZr])
  };
}
var NZr,
  OZr,
  Ffn = W({
    "utils.js"() {
      "use strict";

      I(), pV(), M3(), NZr = "_sentryScope", OZr = "_sentryIsolationScope";
    }
  });
function g_i(e) {
  const t = nOc(e);
  if (!t) return;
  const n = Object.entries(t).reduce((i, [r, s]) => {
    if (r.match(BZr)) {
      const o = r.slice(Bfn.length);
      i[o] = s;
    }
    return i;
  }, {});
  if (Object.keys(n).length > 0) return n;
}
function FZr(e) {
  if (!e) return;
  const t = Object.entries(e).reduce((n, [i, r]) => (r && (n[`${Bfn}${i}`] = r), n), {});
  return rOc(t);
}
function nOc(e) {
  if (!(!e || !XJ(e) && !Array.isArray(e))) return Array.isArray(e) ? e.reduce((t, n) => {
    const i = iOc(n);
    return Object.entries(i).forEach(([r, s]) => {
      t[r] = s;
    }), t;
  }, {}) : iOc(e);
}