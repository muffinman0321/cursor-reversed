!function () {
  try {
    var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
      n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "e9faa409-e29d-5bd0-ba4d-290a7b036b6e");
  } catch (e) {}
}();
var z$y = Object.create,
  Qxo = Object.defineProperty,
  V$y = Object.getOwnPropertyDescriptor,
  Zxo = Object.getOwnPropertyNames,
  K$y = Object.getPrototypeOf,
  Y$y = Object.prototype.hasOwnProperty,
  _od = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t),
  bod = t => {
    throw TypeError(t);
  },
  X$y = (t => typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(t, {
    get: (e, n) => (typeof require < "u" ? require : e)[n]
  }) : t)(function (t) {
    if (typeof require < "u") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + t + '" is not supported');
  }),
  L = (t, e) => function () {
    return t && (e = (0, t[Zxo(t)[0]])(t = 0)), e;
  },
  w0 = (t, e) => function () {
    return e || (0, t[Zxo(t)[0]])((e = {
      exports: {}
    }).exports, e), e.exports;
  },
  fa = (t, e) => {
    for (var n in e) Qxo(t, n, {
      get: e[n],
      enumerable: !0
    });
  },
  Q$y = (t, e, n, i) => {
    if (e && typeof e == "object" || typeof e == "function") for (let r of Zxo(e)) !Y$y.call(t, r) && r !== n && Qxo(t, r, {
      get: () => e[r],
      enumerable: !(i = V$y(e, r)) || i.enumerable
    });
    return t;
  },
  Jxo = (t, e, n) => (n = t != null ? z$y(K$y(t)) : {}, Q$y(e || !t || !t.__esModule ? Qxo(n, "default", {
    value: t,
    enumerable: !0
  }) : n, t)),
  wde = (t, e, n) => {
    if (e != null) {
      typeof e != "object" && typeof e != "function" && bod("Object expected");
      var i, r;
      n && (i = e[_od("asyncDispose")]), i === void 0 && (i = e[_od("dispose")], n && (r = i)), typeof i != "function" && bod("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), t.push([n, i, e]);
    } else n && t.push([n]);
    return e;
  },
  Yxe = (t, e, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
        return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
      },
      r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = t.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
        } catch (l) {
          r(l);
        }
        if (n) throw e;
      };
    return s();
  };
function Ae(t, e, n, i) {
  var r = arguments.length,
    s = r < 3 ? e : i === null ? i = Object.getOwnPropertyDescriptor(e, n) : i,
    o;
  if (typeof Reflect == "object" && typeof Reflect.decorate == "function") s = Reflect.decorate(t, e, n, i);else for (var a = t.length - 1; a >= 0; a--) (o = t[a]) && (s = (r < 3 ? o(s) : r > 3 ? o(e, n, s) : o(e, n)) || s);
  return r > 3 && s && Object.defineProperty(e, n, s), s;
}
function F(t, e) {
  return function (n, i) {
    e(n, i, t);
  };
}
var eAo,
  E = L({
    "tslib.es6.js"() {
      eAo = Object.create ? (function (t, e, n, i) {
        i === void 0 && (i = n);
        var r = Object.getOwnPropertyDescriptor(e, n);
        (!r || ("get" in r ? !e.__esModule : r.writable || r.configurable)) && (r = {
          enumerable: !0,
          get: function () {
            return e[n];
          }
        }), Object.defineProperty(t, i, r);
      }) : (function (t, e, n, i) {
        i === void 0 && (i = n), t[i] = e[n];
      });
    }
  }),
  of,
  QR = L({
    "debug-build.js"() {
      "use strict";

      E(), of = !1;
    }
  }),
  t_,
  m8 = L({
    "worldwide.js"() {
      "use strict";

      E(), t_ = globalThis;
    }
  }),
  TOe,
  tAo = L({
    "version.js"() {
      "use strict";

      E(), TOe = "10.25.0-cursor";
    }
  });
function EOe() {
  return Ohn(t_), t_;
}
function Ohn(t) {
  const e = t.__SENTRY__ = t.__SENTRY__ || {};
  return e.version = e.version || TOe, e[TOe] = e[TOe] || {};
}
function a4t(t, e, n = t_) {
  const i = n.__SENTRY__ = n.__SENTRY__ || {},
    r = i[TOe] = i[TOe] || {};
  return r[t] || (r[t] = e());
}
var Xxe = L({
  "carrier.js"() {
    "use strict";

    E(), tAo(), m8();
  }
});
function Wje(t) {
  if (!("console" in t_)) return t();
  const e = t_.console,
    n = {},
    i = Object.keys(Bhn);
  i.forEach(r => {
    const s = Bhn[r];
    n[r] = e[r], e[r] = s;
  });
  try {
    return t();
  } finally {
    i.forEach(r => {
      e[r] = n[r];
    });
  }
}
function Z$y() {
  iAo().enabled = !0;
}
function J$y() {
  iAo().enabled = !1;
}
function yod() {
  return iAo().enabled;
}
function eHy(...t) {
  nAo("log", ...t);
}
function tHy(...t) {
  nAo("warn", ...t);
}
function nHy(...t) {
  nAo("error", ...t);
}
function nAo(t, ...e) {
  of && yod() && Wje(() => {
    t_.console[t](`${Sod}[${t}]:`, ...e);
  });
}
function iAo() {
  return of ? a4t("loggerSettings", () => ({
    enabled: !1
  })) : {
    enabled: !1
  };
}
var Fhn,
  Sod,
  Bhn,
  so,
  JC = L({
    "debug-logger.js"() {
      "use strict";

      E(), Xxe(), QR(), m8(), Fhn = ["debug", "info", "warn", "error", "log", "assert", "trace"], Sod = "Sentry Logger ", Bhn = {}, so = {
        enable: Z$y,
        disable: J$y,
        isEnabled: yod,
        log: eHy,
        warn: tHy,
        error: nHy
      };
    }
  });
function Bvr(...t) {
  const e = t.sort((n, i) => n[0] - i[0]).map(n => n[1]);
  return (n, i = 0, r = 0) => {
    const s = [],
      o = n.split(`
`);
    for (let a = i; a < o.length; a++) {
      let l = o[a];
      l.length > 1024 && (l = l.slice(0, 1024));
      const c = aAo.test(l) ? l.replace(aAo, "$1") : l;
      if (!c.match(/\S*Error: /)) {
        for (const u of e) {
          const d = u(c);
          if (d) {
            s.push(d);
            break;
          }
        }
        if (s.length >= oAo + r) break;
      }
    }
    return sAo(s.slice(r));
  };
}
function rAo(t) {
  return Array.isArray(t) ? Bvr(...t) : t;
}
function sAo(t) {
  if (!t.length) return [];
  const e = Array.from(t);
  return /sentryWrapped/.test(Uvr(e).function || "") && e.pop(), e.reverse(), lAo.test(Uvr(e).function || "") && (e.pop(), lAo.test(Uvr(e).function || "") && e.pop()), e.slice(0, oAo).map(n => ({
    ...n,
    filename: n.filename || Uvr(e).filename,
    function: n.function || oz
  }));
}
function Uvr(t) {
  return t[t.length - 1] || {};
}
function xse(t) {
  try {
    return !t || typeof t != "function" ? $vr : t.name || $vr;
  } catch {
    return $vr;
  }
}
function jvr(t) {
  const e = t.exception;
  if (e) {
    const n = [];
    try {
      return e.values.forEach(i => {
        i.stacktrace.frames && n.push(...i.stacktrace.frames);
      }), n;
    } catch {
      return;
    }
  }
}
var oAo,
  oz,
  aAo,
  lAo,
  $vr,
  l4t = L({
    "stacktrace.js"() {
      "use strict";

      E(), oAo = 50, oz = "?", aAo = /\(error: (.*)\)/, lAo = /captureMessage|captureException/, $vr = "<anonymous>";
    }
  });
function Oet(t, e) {
  c4t[t] = c4t[t] || [], c4t[t].push(e);
}
function iHy() {
  Object.keys(c4t).forEach(t => {
    c4t[t] = void 0;
  });
}
function Fet(t, e) {
  if (!cAo[t]) {
    cAo[t] = !0;
    try {
      e();
    } catch (n) {
      of && so.error(`Error while instrumenting ${t}`, n);
    }
  }
}
function pke(t, e) {
  const n = t && c4t[t];
  if (n) for (const i of n) try {
    i(e);
  } catch (r) {
    of && so.error(`Error while triggering instrumentation handler.
Type: ${t}
Name: ${xse(i)}
Error:`, r);
  }
}
var c4t,
  cAo,
  eJn = L({
    "handlers.js"() {
      "use strict";

      E(), QR(), JC(), l4t(), c4t = {}, cAo = {};
    }
  });
function Hvr(t) {
  const e = "error";
  Oet(e, t), Fet(e, rHy);
}
function rHy() {
  Wvr = t_.onerror, t_.onerror = function (t, e, n, i, r) {
    return pke("error", {
      column: i,
      error: r,
      line: n,
      msg: t,
      url: e
    }), Wvr ? Wvr.apply(this, arguments) : !1;
  }, t_.onerror.__SENTRY_INSTRUMENTED__ = !0;
}
var Wvr,
  kod = L({
    "globalError.js"() {
      "use strict";

      E(), m8(), eJn(), Wvr = null;
    }
  });
function Gvr(t) {
  const e = "unhandledrejection";
  Oet(e, t), Fet(e, sHy);
}
function sHy() {
  qvr = t_.onunhandledrejection, t_.onunhandledrejection = function (t) {
    return pke("unhandledrejection", t), qvr ? qvr.apply(this, arguments) : !0;
  }, t_.onunhandledrejection.__SENTRY_INSTRUMENTED__ = !0;
}
var qvr,
  wod = L({
    "globalUnhandledRejection.js"() {
      "use strict";

      E(), m8(), eJn(), qvr = null;
    }
  });
function IOe(t) {
  switch (hAo.call(t)) {
    case "[object Error]":
    case "[object Exception]":
    case "[object DOMException]":
    case "[object WebAssembly.Exception]":
      return !0;
    default:
      return Gje(t, Error);
  }
}
function Uhn(t, e) {
  return hAo.call(t) === `[object ${e}]`;
}
function jhn(t) {
  return Uhn(t, "ErrorEvent");
}
function tJn(t) {
  return Uhn(t, "DOMError");
}
function uAo(t) {
  return Uhn(t, "DOMException");
}
function Cde(t) {
  return Uhn(t, "String");
}
function u4t(t) {
  return typeof t == "object" && t !== null && "__sentry_template_string__" in t && "__sentry_template_values__" in t;
}
function mke(t) {
  return t === null || u4t(t) || typeof t != "object" && typeof t != "function";
}
function Ase(t) {
  return Uhn(t, "Object");
}
function C_t(t) {
  return typeof Event < "u" && Gje(t, Event);
}
function Cod(t) {
  return typeof Element < "u" && Gje(t, Element);
}
function Tod(t) {
  return Uhn(t, "RegExp");
}
function T_t(t) {
  return !!(t?.then && typeof t.then == "function");
}
function Eod(t) {
  return Ase(t) && "nativeEvent" in t && "preventDefault" in t && "stopPropagation" in t;
}
function Gje(t, e) {
  try {
    return t instanceof e;
  } catch {
    return !1;
  }
}
function dAo(t) {
  return !!(typeof t == "object" && t !== null && (t.__isVue || t._isVue));
}
function Iod(t) {
  return typeof Request < "u" && Gje(t, Request);
}
var hAo,
  Cj = L({
    "is.js"() {
      "use strict";

      E(), hAo = Object.prototype.toString;
    }
  });
function Rse(t, e = {}) {
  if (!t) return "<unknown>";
  try {
    let n = t;
    const i = 5,
      r = [];
    let s = 0,
      o = 0;
    const a = " > ",
      l = a.length;
    let c;
    const u = Array.isArray(e) ? e : e.keyAttrs,
      d = !Array.isArray(e) && e.maxStringLength || xod;
    for (; n && s++ < i && (c = oHy(n, u), !(c === "html" || s > 1 && o + r.length * l + c.length >= d));) r.push(c), o += c.length, n = n.parentNode;
    return r.reverse().join(a);
  } catch {
    return "<unknown>";
  }
}
function oHy(t, e) {
  const n = t,
    i = [];
  if (!n?.tagName) return "";
  if (Vvr.HTMLElement && n instanceof HTMLElement && n.dataset) {
    if (n.dataset.sentryComponent) return n.dataset.sentryComponent;
    if (n.dataset.sentryElement) return n.dataset.sentryElement;
  }
  i.push(n.tagName.toLowerCase());
  const r = e?.length ? e.filter(o => n.getAttribute(o)).map(o => [o, n.getAttribute(o)]) : null;
  if (r?.length) r.forEach(o => {
    i.push(`[${o[0]}="${o[1]}"]`);
  });else {
    n.id && i.push(`#${n.id}`);
    const o = n.className;
    if (o && Cde(o)) {
      const a = o.split(/\s+/);
      for (const l of a) i.push(`.${l}`);
    }
  }
  const s = ["aria-label", "type", "name", "title", "alt"];
  for (const o of s) {
    const a = n.getAttribute(o);
    a && i.push(`[${o}="${a}"]`);
  }
  return i.join("");
}
function fke() {
  try {
    return Vvr.document.location.href;
  } catch {
    return "";
  }
}
function zvr(t) {
  if (!Vvr.HTMLElement) return null;
  let e = t;
  const n = 5;
  for (let i = 0; i < n; i++) {
    if (!e) return null;
    if (e instanceof HTMLElement) {
      if (e.dataset.sentryComponent) return e.dataset.sentryComponent;
      if (e.dataset.sentryElement) return e.dataset.sentryElement;
    }
    e = e.parentNode;
  }
  return null;
}
var Vvr,
  xod,
  Aod = L({
    "browser.js"() {
      "use strict";

      E(), Cj(), m8(), Vvr = t_, xod = 80;
    }
  });
function cD(t, e, n) {
  if (!(e in t)) return;
  const i = t[e];
  if (typeof i != "function") return;
  const r = n(i);
  typeof r == "function" && Kvr(r, i);
  try {
    t[e] = r;
  } catch {
    of && so.log(`Failed to replace method "${e}" in object`, t);
  }
}
function tZ(t, e, n) {
  try {
    Object.defineProperty(t, e, {
      value: n,
      writable: !0,
      configurable: !0
    });
  } catch {
    of && so.log(`Failed to add non-enumerable property "${e}" to object`, t);
  }
}
function Kvr(t, e) {
  try {
    const n = e.prototype || {};
    t.prototype = e.prototype = n, tZ(t, "__sentry_original__", e);
  } catch {}
}
function $hn(t) {
  return t.__sentry_original__;
}
function pAo(t) {
  if (IOe(t)) return {
    message: t.message,
    name: t.name,
    stack: t.stack,
    ...Pod(t)
  };
  if (C_t(t)) {
    const e = {
      type: t.type,
      target: Rod(t.target),
      currentTarget: Rod(t.currentTarget),
      ...Pod(t)
    };
    return typeof CustomEvent < "u" && Gje(t, CustomEvent) && (e.detail = t.detail), e;
  } else return t;
}
function Rod(t) {
  try {
    return Cod(t) ? Rse(t) : Object.prototype.toString.call(t);
  } catch {
    return "<unknown>";
  }
}
function Pod(t) {
  if (typeof t == "object" && t !== null) {
    const e = {};
    for (const n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
    return e;
  } else return {};
}
function Yvr(t) {
  const e = Object.keys(pAo(t));
  return e.sort(), e[0] ? e.join(", ") : "[object has no keys]";
}
function aHy(t) {
  return mAo(t, new Map());
}
function mAo(t, e) {
  if (t === null || typeof t != "object") return t;
  const n = e.get(t);
  if (n !== void 0) return n;
  if (Array.isArray(t)) {
    const i = [];
    return e.set(t, i), t.forEach(r => {
      i.push(mAo(r, e));
    }), i;
  }
  if (lHy(t)) {
    const i = {};
    return e.set(t, i), Object.keys(t).forEach(s => {
      const o = t[s];
      o !== void 0 && (i[s] = mAo(o, e));
    }), i;
  }
  return t;
}
function lHy(t) {
  const e = t.constructor;
  return e === Object || e === void 0;
}
function cHy(t) {
  let e;
  switch (!0) {
    case t == null:
      e = new String(t);
      break;
    case typeof t == "symbol" || typeof t == "bigint":
      e = Object(t);
      break;
    case mke(t):
      e = new t.constructor(t);
      break;
    default:
      e = t;
      break;
  }
  return e;
}
var Ste = L({
  "object.js"() {
    "use strict";

    E(), QR(), Aod(), JC(), Cj();
  }
});
function uHy(t) {
  return t.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d");
}
var Mod = L({
  "escapeStringForRegex.js"() {
    "use strict";

    E();
  }
});
function Hhn(t, e = 0) {
  return typeof t != "string" || e === 0 || t.length <= e ? t : `${t.slice(0, e)}...`;
}
function Xvr(t, e) {
  let n = t;
  const i = n.length;
  if (i <= 150) return n;
  e > i && (e = i);
  let r = Math.max(e - 60, 0);
  r < 5 && (r = 0);
  let s = Math.min(r + 140, i);
  return s > i - 5 && (s = i), s === i && (r = Math.max(s - 140, 0)), n = n.slice(r, s), r > 0 && (n = `'{snip} ${n}`), s < i && (n += " {snip}"), n;
}
function E_t(t, e) {
  if (!Array.isArray(t)) return "";
  const n = [];
  for (let i = 0; i < t.length; i++) {
    const r = t[i];
    try {
      dAo(r) ? n.push("[VueViewModel]") : n.push(String(r));
    } catch {
      n.push("[value cannot be serialized]");
    }
  }
  return n.join(e);
}
function nJn(t, e, n = !1) {
  return Cde(t) ? Tod(e) ? e.test(t) : Cde(e) ? n ? t === e : t.includes(e) : !1 : !1;
}
function kte(t, e = [], n = !1) {
  return e.some(i => nJn(t, i, n));
}
var qje = L({
  "string.js"() {
    "use strict";

    E(), Cj(), Mod();
  }
});
function dHy() {
  const t = t_;
  return t.crypto || t.msCrypto;
}
function hHy() {
  return Math.random() * 16;
}
function rM(t = dHy()) {
  try {
    if (t?.randomUUID) return t.randomUUID().replace(/-/g, "");
  } catch {}
  return _Ao || (_Ao = "10000000100040008000" + 1e11), _Ao.replace(/[018]/g, e => (e ^ (hHy() & 15) >> e / 4).toString(16));
}
function Dod(t) {
  return t.exception?.values?.[0];
}
function Bet(t) {
  const {
    message: e,
    event_id: n
  } = t;
  if (e) return e;
  const i = Dod(t);
  return i ? i.type && i.value ? `${i.type}: ${i.value}` : i.type || i.value || n || "<unknown>" : n || "<unknown>";
}
function I_t(t, e, n) {
  const i = t.exception = t.exception || {},
    r = i.values = i.values || [],
    s = r[0] = r[0] || {};
  s.value || (s.value = e || ""), s.type || (s.type = n || "Error");
}
function nZ(t, e) {
  const n = Dod(t);
  if (!n) return;
  const i = {
      type: "generic",
      handled: !0
    },
    r = n.mechanism;
  if (n.mechanism = {
    ...i,
    ...r,
    ...e
  }, e && "data" in e) {
    const s = {
      ...r?.data,
      ...e.data
    };
    n.mechanism.data = s;
  }
}
function fAo(t) {
  return parseInt(t || "", 10);
}
function pHy(t) {
  const e = t.match(Nod) || [],
    n = fAo(e[1]),
    i = fAo(e[2]),
    r = fAo(e[3]);
  return {
    buildmetadata: e[5],
    major: isNaN(n) ? void 0 : n,
    minor: isNaN(i) ? void 0 : i,
    patch: isNaN(r) ? void 0 : r,
    prerelease: e[4]
  };
}
function gAo(t, e, n = 5) {
  if (e.lineno === void 0) return;
  const i = t.length,
    r = Math.max(Math.min(i - 1, e.lineno - 1), 0);
  e.pre_context = t.slice(Math.max(0, r - n), r).map(o => Xvr(o, 0));
  const s = Math.min(i - 1, r);
  e.context_line = Xvr(t[s], e.colno || 0), e.post_context = t.slice(Math.min(r + 1, i), r + 1 + n).map(o => Xvr(o, 0));
}
function vAo(t) {
  if (mHy(t)) return !0;
  try {
    tZ(t, "__sentry_captured__", !0);
  } catch {}
  return !1;
}
function mHy(t) {
  try {
    return t.__sentry_captured__;
  } catch {}
}
var _Ao,
  Nod,
  Qge = L({
    "misc.js"() {
      "use strict";

      E(), Ste(), qje(), m8(), Nod = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/;
    }
  });
function zje() {
  return Date.now() / bAo;
}
function fHy() {
  const {
    performance: t
  } = t_;
  if (!t?.now || !t.timeOrigin) return zje;
  const e = t.timeOrigin;
  return () => (e + t.now()) / bAo;
}
function R3() {
  return (Lod ?? (Lod = fHy()))();
}
function gHy() {
  const {
    performance: t
  } = t_;
  if (!t?.now) return [void 0, "none"];
  const e = 3600 * 1e3,
    n = t.now(),
    i = Date.now(),
    r = t.timeOrigin ? Math.abs(t.timeOrigin + n - i) : e,
    s = r < e,
    o = t.timing?.navigationStart,
    l = typeof o == "number" ? Math.abs(o + n - i) : e,
    c = l < e;
  return s || c ? r <= l ? [t.timeOrigin, "timeOrigin"] : [o, "navigationStart"] : [i, "dateNow"];
}
function az() {
  return yAo || (yAo = gHy()), yAo[0];
}
var bAo,
  Lod,
  yAo,
  gke = L({
    "time.js"() {
      "use strict";

      E(), m8(), bAo = 1e3;
    }
  });
function Ood(t) {
  const e = R3(),
    n = {
      sid: rM(),
      init: !0,
      timestamp: e,
      started: e,
      duration: 0,
      status: "ok",
      errors: 0,
      ignoreDuration: !1,
      toJSON: () => vHy(n)
    };
  return t && d4t(n, t), n;
}
function d4t(t, e = {}) {
  if (e.user && (!t.ipAddress && e.user.ip_address && (t.ipAddress = e.user.ip_address), !t.did && !e.did && (t.did = e.user.id || e.user.email || e.user.username)), t.timestamp = e.timestamp || R3(), e.abnormal_mechanism && (t.abnormal_mechanism = e.abnormal_mechanism), e.ignoreDuration && (t.ignoreDuration = e.ignoreDuration), e.sid && (t.sid = e.sid.length === 32 ? e.sid : rM()), e.init !== void 0 && (t.init = e.init), !t.did && e.did && (t.did = `${e.did}`), typeof e.started == "number" && (t.started = e.started), t.ignoreDuration) t.duration = void 0;else if (typeof e.duration == "number") t.duration = e.duration;else {
    const n = t.timestamp - t.started;
    t.duration = n >= 0 ? n : 0;
  }
  e.release && (t.release = e.release), e.environment && (t.environment = e.environment), !t.ipAddress && e.ipAddress && (t.ipAddress = e.ipAddress), !t.userAgent && e.userAgent && (t.userAgent = e.userAgent), typeof e.errors == "number" && (t.errors = e.errors), e.status && (t.status = e.status);
}
function Fod(t, e) {
  let n = {};
  e ? n = {
    status: e
  } : t.status === "ok" && (n = {
    status: "exited"
  }), d4t(t, n);
}
function vHy(t) {
  return {
    sid: `${t.sid}`,
    init: t.init,
    started: new Date(t.started * 1e3).toISOString(),
    timestamp: new Date(t.timestamp * 1e3).toISOString(),
    status: t.status,
    errors: t.errors,
    did: typeof t.did == "number" || typeof t.did == "string" ? `${t.did}` : void 0,
    duration: t.duration,
    abnormal_mechanism: t.abnormal_mechanism,
    attrs: {
      release: t.release,
      environment: t.environment,
      ip_address: t.ipAddress,
      user_agent: t.userAgent
    }
  };
}
var Qvr = L({
  "session.js"() {
    "use strict";

    E(), Qge(), gke();
  }
});
function iJn(t, e, n = 2) {
  if (!e || typeof e != "object" || n <= 0) return e;
  if (t && Object.keys(e).length === 0) return t;
  const i = {
    ...t
  };
  for (const r in e) Object.prototype.hasOwnProperty.call(e, r) && (i[r] = iJn(i[r], e[r], n - 1));
  return i;
}
var SAo = L({
  "merge.js"() {
    "use strict";

    E();
  }
});
function vke() {
  return rM();
}
function _ke() {
  return rM().substring(16);
}
var x_t = L({
  "propagationContext.js"() {
    "use strict";

    E(), Qge();
  }
});
function Qxe(t, e) {
  e ? tZ(t, Zvr, e) : delete t[Zvr];
}
function Whn(t) {
  return t[Zvr];
}
var Zvr,
  h4t = L({
    "spanOnScope.js"() {
      "use strict";

      E(), Ste(), Zvr = "_sentrySpan";
    }
  }),
  Bod,
  xOe,
  rJn = L({
    "scope.js"() {
      "use strict";

      E(), QR(), Qvr(), JC(), Cj(), SAo(), Qge(), x_t(), h4t(), qje(), gke(), Bod = 100, xOe = class ogu {
        constructor() {
          this._notifyingListeners = !1, this._scopeListeners = [], this._eventProcessors = [], this._breadcrumbs = [], this._attachments = [], this._user = {}, this._tags = {}, this._extra = {}, this._contexts = {}, this._sdkProcessingMetadata = {}, this._propagationContext = {
            traceId: vke(),
            sampleRand: Math.random()
          };
        }
        clone() {
          const e = new ogu();
          return e._breadcrumbs = [...this._breadcrumbs], e._tags = {
            ...this._tags
          }, e._extra = {
            ...this._extra
          }, e._contexts = {
            ...this._contexts
          }, this._contexts.flags && (e._contexts.flags = {
            values: [...this._contexts.flags.values]
          }), e._user = this._user, e._level = this._level, e._session = this._session, e._transactionName = this._transactionName, e._fingerprint = this._fingerprint, e._eventProcessors = [...this._eventProcessors], e._attachments = [...this._attachments], e._sdkProcessingMetadata = {
            ...this._sdkProcessingMetadata
          }, e._propagationContext = {
            ...this._propagationContext
          }, e._client = this._client, e._lastEventId = this._lastEventId, Qxe(e, Whn(this)), e;
        }
        setClient(e) {
          this._client = e;
        }
        setLastEventId(e) {
          this._lastEventId = e;
        }
        getClient() {
          return this._client;
        }
        lastEventId() {
          return this._lastEventId;
        }
        addScopeListener(e) {
          this._scopeListeners.push(e);
        }
        addEventProcessor(e) {
          return this._eventProcessors.push(e), this;
        }
        setUser(e) {
          return this._user = e || {
            email: void 0,
            id: void 0,
            ip_address: void 0,
            username: void 0
          }, this._session && d4t(this._session, {
            user: e
          }), this._notifyScopeListeners(), this;
        }
        getUser() {
          return this._user;
        }
        setTags(e) {
          return this._tags = {
            ...this._tags,
            ...e
          }, this._notifyScopeListeners(), this;
        }
        setTag(e, n) {
          return this._tags = {
            ...this._tags,
            [e]: n
          }, this._notifyScopeListeners(), this;
        }
        setExtras(e) {
          return this._extra = {
            ...this._extra,
            ...e
          }, this._notifyScopeListeners(), this;
        }
        setExtra(e, n) {
          return this._extra = {
            ...this._extra,
            [e]: n
          }, this._notifyScopeListeners(), this;
        }
        setFingerprint(e) {
          return this._fingerprint = e, this._notifyScopeListeners(), this;
        }
        setLevel(e) {
          return this._level = e, this._notifyScopeListeners(), this;
        }
        setTransactionName(e) {
          return this._transactionName = e, this._notifyScopeListeners(), this;
        }
        setContext(e, n) {
          return n === null ? delete this._contexts[e] : this._contexts[e] = n, this._notifyScopeListeners(), this;
        }
        setSession(e) {
          return e ? this._session = e : delete this._session, this._notifyScopeListeners(), this;
        }
        getSession() {
          return this._session;
        }
        update(e) {
          if (!e) return this;
          const n = typeof e == "function" ? e(this) : e,
            i = n instanceof ogu ? n.getScopeData() : Ase(n) ? e : void 0,
            {
              tags: r,
              extra: s,
              user: o,
              contexts: a,
              level: l,
              fingerprint: c = [],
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
          }, o && Object.keys(o).length && (this._user = o), l && (this._level = l), c.length && (this._fingerprint = c), u && (this._propagationContext = u), this;
        }
        clear() {
          return this._breadcrumbs = [], this._tags = {}, this._extra = {}, this._user = {}, this._contexts = {}, this._level = void 0, this._transactionName = void 0, this._fingerprint = void 0, this._session = void 0, Qxe(this, void 0), this._attachments = [], this.setPropagationContext({
            traceId: vke(),
            sampleRand: Math.random()
          }), this._notifyScopeListeners(), this;
        }
        addBreadcrumb(e, n) {
          const i = typeof n == "number" ? n : Bod;
          if (i <= 0) return this;
          const r = {
            timestamp: zje(),
            ...e,
            message: e.message ? Hhn(e.message, 2048) : e.message
          };
          return this._breadcrumbs.push(r), this._breadcrumbs.length > i && (this._breadcrumbs = this._breadcrumbs.slice(-i), this._client?.recordDroppedEvent("buffer_overflow", "log_item")), this._notifyScopeListeners(), this;
        }
        getLastBreadcrumb() {
          return this._breadcrumbs[this._breadcrumbs.length - 1];
        }
        clearBreadcrumbs() {
          return this._breadcrumbs = [], this._notifyScopeListeners(), this;
        }
        addAttachment(e) {
          return this._attachments.push(e), this;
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
            span: Whn(this)
          };
        }
        setSDKProcessingMetadata(e) {
          return this._sdkProcessingMetadata = iJn(this._sdkProcessingMetadata, e, 2), this;
        }
        setPropagationContext(e) {
          return this._propagationContext = e, this;
        }
        getPropagationContext() {
          return this._propagationContext;
        }
        captureException(e, n) {
          const i = n?.event_id || rM();
          if (!this._client) return of && so.warn("No client configured on scope - will not capture exception!"), i;
          const r = new Error("Sentry syntheticException");
          return this._client.captureException(e, {
            originalException: e,
            syntheticException: r,
            ...n,
            event_id: i
          }, this), i;
        }
        captureMessage(e, n, i) {
          const r = i?.event_id || rM();
          if (!this._client) return of && so.warn("No client configured on scope - will not capture message!"), r;
          const s = new Error(e);
          return this._client.captureMessage(e, n, {
            originalException: e,
            syntheticException: s,
            ...i,
            event_id: r
          }, this), r;
        }
        captureEvent(e, n) {
          const i = n?.event_id || rM();
          return this._client ? (this._client.captureEvent(e, {
            ...n,
            event_id: i
          }, this), i) : (of && so.warn("No client configured on scope - will not capture event!"), i);
        }
        _notifyScopeListeners() {
          this._notifyingListeners || (this._notifyingListeners = !0, this._scopeListeners.forEach(e => {
            e(this);
          }), this._notifyingListeners = !1);
        }
      };
    }
  });
function Uod() {
  return a4t("defaultCurrentScope", () => new xOe());
}
function jod() {
  return a4t("defaultIsolationScope", () => new xOe());
}
var $od = L({
  "defaultScopes.js"() {
    "use strict";

    E(), Xxe(), rJn();
  }
});
function Ghn() {
  const t = EOe(),
    e = Ohn(t);
  return e.stack = e.stack || new Wod(Uod(), jod());
}
function _Hy(t) {
  return Ghn().withScope(t);
}
function bHy(t, e) {
  const n = Ghn();
  return n.withScope(() => (n.getStackTop().scope = t, e(t)));
}
function Hod(t) {
  return Ghn().withScope(() => t(Ghn().getIsolationScope()));
}
function yHy() {
  return {
    withIsolationScope: Hod,
    withScope: _Hy,
    withSetScope: bHy,
    withSetIsolationScope: (t, e) => Hod(e),
    getCurrentScope: () => Ghn().getScope(),
    getIsolationScope: () => Ghn().getIsolationScope()
  };
}
var Wod,
  SHy = L({
    "stackStrategy.js"() {
      "use strict";

      E(), $od(), rJn(), Cj(), Xxe(), Wod = class {
        constructor(t, e) {
          let n;
          t ? n = t : n = new xOe();
          let i;
          e ? i = e : i = new xOe(), this._stack = [{
            scope: n
          }], this._isolationScope = i;
        }
        withScope(t) {
          const e = this._pushScope();
          let n;
          try {
            n = t(e);
          } catch (i) {
            throw this._popScope(), i;
          }
          return T_t(n) ? n.then(i => (this._popScope(), i), i => {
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
          const t = this.getScope().clone();
          return this._stack.push({
            client: this.getClient(),
            scope: t
          }), t;
        }
        _popScope() {
          return this._stack.length <= 1 ? !1 : !!this._stack.pop();
        }
      };
    }
  });
function kHy(t) {
  const e = EOe(),
    n = Ohn(e);
  n.acs = t;
}
function A_t(t) {
  const e = Ohn(t);
  return e.acs ? e.acs : yHy();
}
var sJn = L({
  "index.js"() {
    "use strict";

    E(), Xxe(), SHy();
  }
});
function qb() {
  const t = EOe();
  return A_t(t).getCurrentScope();
}
function sM() {
  const t = EOe();
  return A_t(t).getIsolationScope();
}
function Zge() {
  return a4t("globalScope", () => new xOe());
}
function f8(...t) {
  const e = EOe(),
    n = A_t(e);
  if (t.length === 2) {
    const [i, r] = t;
    return i ? n.withSetScope(i, r) : n.withScope(r);
  }
  return n.withScope(t[0]);
}
function qhn(...t) {
  const e = EOe(),
    n = A_t(e);
  if (t.length === 2) {
    const [i, r] = t;
    return i ? n.withSetIsolationScope(i, r) : n.withIsolationScope(r);
  }
  return n.withIsolationScope(t[0]);
}
function lh() {
  return qb().getClient();
}
function kAo(t) {
  const e = t.getPropagationContext(),
    {
      traceId: n,
      parentSpanId: i,
      propagationSpanId: r
    } = e,
    s = {
      trace_id: n,
      span_id: r || _ke()
    };
  return i && (s.parent_span_id = i), s;
}
var nR = L({
    "currentScopes.js"() {
      "use strict";

      E(), sJn(), Xxe(), rJn(), x_t();
    }
  }),
  tF,
  R_t,
  oJn,
  Ax,
  YE,
  Vje,
  p4t,
  m4t,
  aJn,
  lJn,
  P_t,
  God,
  qod,
  zod,
  cJn,
  uJn,
  Jvr,
  rW = L({
    "semanticAttributes.js"() {
      "use strict";

      E(), tF = "sentry.source", R_t = "sentry.sample_rate", oJn = "sentry.previous_trace_sample_rate", Ax = "sentry.op", YE = "sentry.origin", Vje = "sentry.idle_span_finish_reason", p4t = "sentry.measurement_unit", m4t = "sentry.measurement_value", aJn = "sentry.custom_span_name", lJn = "sentry.profile_id", P_t = "sentry.exclusive_time", God = "cache.hit", qod = "cache.key", zod = "cache.item_size", cJn = "http.request.method", uJn = "url.full", Jvr = "sentry.link.type";
    }
  });
function wAo(t) {
  if (t < 400 && t >= 100) return {
    code: dJn
  };
  if (t >= 400 && t < 500) switch (t) {
    case 401:
      return {
        code: DI,
        message: "unauthenticated"
      };
    case 403:
      return {
        code: DI,
        message: "permission_denied"
      };
    case 404:
      return {
        code: DI,
        message: "not_found"
      };
    case 409:
      return {
        code: DI,
        message: "already_exists"
      };
    case 413:
      return {
        code: DI,
        message: "failed_precondition"
      };
    case 429:
      return {
        code: DI,
        message: "resource_exhausted"
      };
    case 499:
      return {
        code: DI,
        message: "cancelled"
      };
    default:
      return {
        code: DI,
        message: "invalid_argument"
      };
  }
  if (t >= 500 && t < 600) switch (t) {
    case 501:
      return {
        code: DI,
        message: "unimplemented"
      };
    case 503:
      return {
        code: DI,
        message: "unavailable"
      };
    case 504:
      return {
        code: DI,
        message: "deadline_exceeded"
      };
    default:
      return {
        code: DI,
        message: "internal_error"
      };
  }
  return {
    code: DI,
    message: "internal_error"
  };
}
function f4t(t, e) {
  t.setAttribute("http.response.status_code", e);
  const n = wAo(e);
  n.message !== "unknown_error" && t.setStatus(n);
}
var CAo,
  dJn,
  DI,
  zhn = L({
    "spanstatus.js"() {
      "use strict";

      E(), CAo = 0, dJn = 1, DI = 2;
    }
  });
function wHy(t) {
  try {
    const e = t_.WeakRef;
    if (typeof e == "function") return new e(t);
  } catch {}
  return t;
}
function CHy(t) {
  if (t) {
    if (typeof t == "object" && "deref" in t && typeof t.deref == "function") try {
      return t.deref();
    } catch {
      return;
    }
    return t;
  }
}
function Vod(t, e, n) {
  t && (tZ(t, EAo, wHy(n)), tZ(t, TAo, e));
}
function hJn(t) {
  const e = t;
  return {
    scope: e[TAo],
    isolationScope: CHy(e[EAo])
  };
}
var TAo,
  EAo,
  pJn = L({
    "utils.js"() {
      "use strict";

      E(), Ste(), m8(), TAo = "_sentryScope", EAo = "_sentryIsolationScope";
    }
  });
function e_r(t) {
  const e = Kod(t);
  if (!e) return;
  const n = Object.entries(e).reduce((i, [r, s]) => {
    if (r.match(xAo)) {
      const o = r.slice(mJn.length);
      i[o] = s;
    }
    return i;
  }, {});
  if (Object.keys(n).length > 0) return n;
}
function IAo(t) {
  if (!t) return;
  const e = Object.entries(t).reduce((n, [i, r]) => (r && (n[`${mJn}${i}`] = r), n), {});
  return Xod(e);
}