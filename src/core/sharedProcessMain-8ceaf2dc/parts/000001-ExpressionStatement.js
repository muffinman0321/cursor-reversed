!function () {
  try {
    var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
      n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "58e2c0dc-083e-5a2d-8dc2-7713ff2ef61d");
  } catch (e) {}
}();
var Xv = Object.create,
  gd = Object.defineProperty,
  Yv = Object.getOwnPropertyDescriptor,
  Wa = Object.getOwnPropertyNames,
  Jv = Object.getPrototypeOf,
  Qv = Object.prototype.hasOwnProperty,
  Zv = (e, t) => function () {
    return e && (t = (0, e[Wa(e)[0]])(e = 0)), t;
  },
  e_ = (e, t) => function () {
    return t || (0, e[Wa(e)[0]])((t = {
      exports: {}
    }).exports, t), t.exports;
  },
  t_ = (e, t, i, r) => {
    if (t && typeof t == "object" || typeof t == "function") for (let s of Wa(t)) !Qv.call(e, s) && s !== i && gd(e, s, {
      get: () => t[s],
      enumerable: !(r = Yv(t, s)) || r.enumerable
    });
    return e;
  },
  i_ = (e, t, i) => (i = e != null ? Xv(Jv(e)) : {}, t_(t || !e || !e.__esModule ? gd(i, "default", {
    value: e,
    enumerable: !0
  }) : i, e));
function C(e, t, i, r) {
  var s = arguments.length,
    n = s < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, i) : r,
    o;
  if (typeof Reflect == "object" && typeof Reflect.decorate == "function") n = Reflect.decorate(e, t, i, r);else for (var a = e.length - 1; a >= 0; a--) (o = e[a]) && (n = (s < 3 ? o(n) : s > 3 ? o(t, i, n) : o(t, i)) || n);
  return s > 3 && n && Object.defineProperty(t, i, n), n;
}
function E(e, t) {
  return function (i, r) {
    t(i, r, e);
  };
}
var g = Zv({
    "tslib.es6.js"() {}
  }),
  r_ = e_({
    "index.js"(e, t) {
      "use strict";

      g();
      function i(n, o) {
        var a = n;
        o.slice(0, -1).forEach(function (l) {
          a = a[l] || {};
        });
        var c = o[o.length - 1];
        return c in a;
      }
      function r(n) {
        return typeof n == "number" || /^0x[0-9a-f]+$/i.test(n) ? !0 : /^[-+]?(?:\d+(?:\.\d*)?|\.\d+)(e[-+]?\d+)?$/.test(n);
      }
      function s(n, o) {
        return o === "constructor" && typeof n[o] == "function" || o === "__proto__";
      }
      t.exports = function (n, o) {
        o || (o = {});
        var a = {
          bools: {},
          strings: {},
          unknownFn: null
        };
        typeof o.unknown == "function" && (a.unknownFn = o.unknown), typeof o.boolean == "boolean" && o.boolean ? a.allBools = !0 : [].concat(o.boolean).filter(Boolean).forEach(function (L) {
          a.bools[L] = !0;
        });
        var c = {};
        function l(L) {
          return c[L].some(function (ee) {
            return a.bools[ee];
          });
        }
        Object.keys(o.alias || {}).forEach(function (L) {
          c[L] = [].concat(o.alias[L]), c[L].forEach(function (ee) {
            c[ee] = [L].concat(c[L].filter(function (xe) {
              return ee !== xe;
            }));
          });
        }), [].concat(o.string).filter(Boolean).forEach(function (L) {
          a.strings[L] = !0, c[L] && [].concat(c[L]).forEach(function (ee) {
            a.strings[ee] = !0;
          });
        });
        var h = o.default || {},
          d = {
            _: []
          };
        function f(L, ee) {
          return a.allBools && /^--[^=]+$/.test(ee) || a.strings[L] || a.bools[L] || c[L];
        }
        function p(L, ee, xe) {
          for (var H = L, Pe = 0; Pe < ee.length - 1; Pe++) {
            var ae = ee[Pe];
            if (s(H, ae)) return;
            H[ae] === void 0 && (H[ae] = {}), (H[ae] === Object.prototype || H[ae] === Number.prototype || H[ae] === String.prototype) && (H[ae] = {}), H[ae] === Array.prototype && (H[ae] = []), H = H[ae];
          }
          var N = ee[ee.length - 1];
          s(H, N) || ((H === Object.prototype || H === Number.prototype || H === String.prototype) && (H = {}), H === Array.prototype && (H = []), H[N] === void 0 || a.bools[N] || typeof H[N] == "boolean" ? H[N] = xe : Array.isArray(H[N]) ? H[N].push(xe) : H[N] = [H[N], xe]);
        }
        function m(L, ee, xe) {
          if (!(xe && a.unknownFn && !f(L, xe) && a.unknownFn(xe) === !1)) {
            var H = !a.strings[L] && r(ee) ? Number(ee) : ee;
            p(d, L.split("."), H), (c[L] || []).forEach(function (Pe) {
              p(d, Pe.split("."), H);
            });
          }
        }
        Object.keys(a.bools).forEach(function (L) {
          m(L, h[L] === void 0 ? !1 : h[L]);
        });
        var v = [];
        n.indexOf("--") !== -1 && (v = n.slice(n.indexOf("--") + 1), n = n.slice(0, n.indexOf("--")));
        for (var w = 0; w < n.length; w++) {
          var S = n[w],
            x,
            k;
          if (/^--.+=/.test(S)) {
            var W = S.match(/^--([^=]+)=([\s\S]*)$/);
            x = W[1];
            var R = W[2];
            a.bools[x] && (R = R !== "false"), m(x, R, S);
          } else if (/^--no-.+/.test(S)) x = S.match(/^--no-(.+)/)[1], m(x, !1, S);else if (/^--.+/.test(S)) x = S.match(/^--(.+)/)[1], k = n[w + 1], k !== void 0 && !/^(-|--)[^-]/.test(k) && !a.bools[x] && !a.allBools && (!c[x] || !l(x)) ? (m(x, k, S), w += 1) : /^(true|false)$/.test(k) ? (m(x, k === "true", S), w += 1) : m(x, a.strings[x] ? "" : !0, S);else if (/^-[^-]+/.test(S)) {
            for (var O = S.slice(1, -1).split(""), U = !1, X = 0; X < O.length; X++) {
              if (k = S.slice(X + 2), k === "-") {
                m(O[X], k, S);
                continue;
              }
              if (/[A-Za-z]/.test(O[X]) && k[0] === "=") {
                m(O[X], k.slice(1), S), U = !0;
                break;
              }
              if (/[A-Za-z]/.test(O[X]) && /-?\d+(\.\d*)?(e-?\d+)?$/.test(k)) {
                m(O[X], k, S), U = !0;
                break;
              }
              if (O[X + 1] && O[X + 1].match(/\W/)) {
                m(O[X], S.slice(X + 2), S), U = !0;
                break;
              } else m(O[X], a.strings[O[X]] ? "" : !0, S);
            }
            x = S.slice(-1)[0], !U && x !== "-" && (n[w + 1] && !/^(-|--)[^-]/.test(n[w + 1]) && !a.bools[x] && (!c[x] || !l(x)) ? (m(x, n[w + 1], S), w += 1) : n[w + 1] && /^(true|false)$/.test(n[w + 1]) ? (m(x, n[w + 1] === "true", S), w += 1) : m(x, a.strings[x] ? "" : !0, S));
          } else if ((!a.unknownFn || a.unknownFn(S) !== !1) && d._.push(a.strings._ || !r(S) ? S : Number(S)), o.stopEarly) {
            d._.push.apply(d._, n.slice(w + 1));
            break;
          }
        }
        return Object.keys(h).forEach(function (L) {
          i(d, L.split(".")) || (p(d, L.split("."), h[L]), (c[L] || []).forEach(function (ee) {
            p(d, ee.split("."), h[L]);
          }));
        }), o["--"] ? d["--"] = v.slice() : v.forEach(function (L) {
          d._.push(L);
        }), d;
      };
    }
  });
g(), g();
import * as Er from "@sentry/node";
g(), g();
var md = {
    extensionIsDev: !1,
    developmentTooling: !1,
    enableTraceSpanCollection: !0,
    enableEmbeddingsModelToggle: !1,
    enableCPPControlTokenToggle: !1,
    cursorPredictionOptions: !1,
    localMode: !1
  },
  s_ = "https://80ec2259ebfad12d8aa2afe6eb4f6dd5@metrics.cursor.sh/4508016051945472",
  n_ = "https://0a7b82d23ca5f4635708bc8e9957e4bd@o4504648565915648.ingest.us.sentry.io/4509635758522369";
function Ke() {
  return globalThis._CURSOR_SENTRY;
}
function o_() {
  return {
    send: function (t) {
      const i = Ke().buffer;
      return i.length < 64 && i.push(t), Promise.resolve({
        statusCode: 200
      });
    },
    flush: function (t) {
      return Promise.resolve(!0);
    }
  };
}
function a_() {
  return {
    send: function (e) {
      return Ke().transport.send(e);
    },
    flush: function (e) {
      return Ke().transport.flush(e);
    }
  };
}
function c_() {
  return {
    defaultIntegrations: [],
    dsn: md.developmentTooling ? n_ : s_,
    maxBreadcrumbs: 200,
    transport: a_
  };
}
globalThis._CURSOR_SENTRY === void 0 && (globalThis._CURSOR_SENTRY = {
  buffer: [],
  enabled: !0,
  allowCrashReportsWhenDisabled: !1,
  loggerSampleRate: 1,
  sentry: void 0,
  trace2SampleRate: md.developmentTooling ? 1 : .01,
  internalSampleRate: 1,
  profilesSampleRate: 0,
  jsonStringifySampleRate: 0,
  replaysSessionSampleRate: 0,
  isInternalUser: !1,
  transport: o_()
});
function l_() {
  try {
    Er.init({
      ...c_(),
      integrations: [Er.eventFiltersIntegration(), Er.functionToStringIntegration(), Er.linkedErrorsIntegration(), Er.dedupeIntegration()]
    }), Ke().sentry = Er;
  } catch (e) {
    console.error("Failed to initialize tracing in shared process", e);
  }
}
l_();
import { hostname as u_, release as h_ } from "os";
g(), g(), g();
function d_(e, t, i = 0, r = e.length) {
  let s = i,
    n = r;
  for (; s < n;) {
    const o = Math.floor((s + n) / 2);
    t(e[o]) ? s = o + 1 : n = o;
  }
  return s - 1;
}
var f_ = class Ev {
  constructor(t) {
    this._array = t, this._findLastMonotonousLastIdx = 0;
  }
  findLastMonotonous(t) {
    if (Ev.assertInvariants) {
      if (this._prevFindLastPredicate) {
        for (const r of this._array) if (this._prevFindLastPredicate(r) && !t(r)) throw new Error("MonotonousArray: current predicate must be weaker than (or equal to) the previous predicate.");
      }
      this._prevFindLastPredicate = t;
    }
    const i = d_(this._array, t, this._findLastMonotonousLastIdx);
    return this._findLastMonotonousLastIdx = i + 1, i === -1 ? void 0 : this._array[i];
  }
};
f_.assertInvariants = !1, g();
var p_ = class {
    constructor() {
      this.listeners = [], this.unexpectedErrorHandler = function (e) {
        setTimeout(() => {
          throw e.stack ? Fi.isErrorNoTelemetry(e) ? new Fi(e.message + `

` + e.stack) : new Error(e.message + `

` + e.stack) : e;
        }, 0);
      };
    }
    addListener(e) {
      return this.listeners.push(e), () => {
        this._removeListener(e);
      };
    }
    emit(e) {
      this.listeners.forEach(t => {
        t(e);
      });
    }
    _removeListener(e) {
      this.listeners.splice(this.listeners.indexOf(e), 1);
    }
    setUnexpectedErrorHandler(e) {
      this.unexpectedErrorHandler = e;
    }
    getUnexpectedErrorHandler() {
      return this.unexpectedErrorHandler;
    }
    onUnexpectedError(e) {
      this.unexpectedErrorHandler(e), this.emit(e);
    }
    onUnexpectedExternalError(e) {
      this.unexpectedErrorHandler(e);
    }
  },
  vd = new p_();
function g_(e) {
  vd.setUnexpectedErrorHandler(e);
}
function $e(e) {
  ii(e) || vd.onUnexpectedError(e);
}
var Vn = "Canceled";
function ii(e) {
  return e instanceof We ? !0 : e instanceof Error && e.name === Vn && e.message === Vn;
}
var We = class extends Error {
  constructor() {
    if (super(Vn), this.name = this.message, w_ && typeof console < "u" && y_()) {
      const e = new Error().stack ?? "";
      v_.some(t => e.includes(t)) && console.trace("[DebugCancellation] CancellationError created");
    }
  }
};
function Bn() {
  const e = new Error(Vn);
  return e.name = e.message, e;
}
function m_(e) {
  return e ? new Error(`Illegal argument: ${e}`) : new Error("Illegal argument");
}
function _d(e) {
  return e ? new Error(`Illegal state: ${e}`) : new Error("Illegal state");
}
function Z(e) {
  return e ? e.message ? e.message : e.stack ? e.stack.split(`
`)[0] : String(e) : "Error";
}
var Fi = class Zh extends Error {
    constructor(t) {
      super(t), this.name = "CodeExpectedError";
    }
    static fromError(t) {
      if (t instanceof Zh) return t;
      const i = new Zh();
      return i.message = t.message, i.stack = t.stack, i;
    }
    static isErrorNoTelemetry(t) {
      return t.name === "CodeExpectedError";
    }
  },
  Va = class bv extends Error {
    constructor(t) {
      super(t || "An unexpected bug occurred."), Object.setPrototypeOf(this, bv.prototype);
    }
  },
  v_ = ["composerChatService", "composerService", "composerUtilsService", "composerAgentService", "composerCapabilities", "composerDecisionsService", "aiServiceImpl", "toolsV2Service", "toolsV2HandlerRegistryService", "agentCompatService", "mockAgentStreamController", "mockComposerStreamController", "toolFormer", "ToolFormer", "tool", "agent", "Agent", "stream", "Stream", "ComposerFullInputBox", "composerActions", "cancelAll", "abortChatAndWaitForFinish", "abortGenerationUUID"],
  __ = 5e3,
  yd = 0;
function y_() {
  const e = Date.now();
  return e < yd ? !1 : (yd = e + __, !0);
}
var w_ = !1;
function br(e, t, i = (r, s) => r === s) {
  if (e === t) return !0;
  if (!e || !t || e.length !== t.length) return !1;
  for (let r = 0, s = e.length; r < s; r++) if (!i(e[r], t[r])) return !1;
  return !0;
}
function Ir(e) {
  return e.filter(t => !!t);
}
function Ba(e) {
  return Array.isArray(e) && e.length > 0;
}
function ri(e, t = i => i) {
  const i = new Set();
  return e.filter(r => {
    const s = t(r);
    return i.has(s) ? !1 : (i.add(s), !0);
  });
}
function wd(e, t) {
  let i;
  if (typeof t == "number") {
    let r = t;
    i = () => {
      const s = Math.sin(r++) * 179426549;
      return s - Math.floor(s);
    };
  } else i = Math.random;
  for (let r = e.length - 1; r > 0; r -= 1) {
    const s = Math.floor(i() * (r + 1)),
      n = e[r];
    e[r] = e[s], e[s] = n;
  }
}
function S_(e) {
  return e[Math.floor(Math.random() * e.length)];
}
var Ga;
(e => {
  function t(n) {
    return n < 0;
  }
  e.isLessThan = t;
  function i(n) {
    return n <= 0;
  }
  e.isLessThanOrEqual = i;
  function r(n) {
    return n > 0;
  }
  e.isGreaterThan = r;
  function s(n) {
    return n === 0;
  }
  e.isNeitherLessOrGreaterThan = s, e.greaterThan = 1, e.lessThan = -1, e.neitherLessOrGreaterThan = 0;
})(Ga || (Ga = {}));
function E_(e, t) {
  return (i, r) => t(e(i), e(r));
}
var b_ = (e, t) => e - t,
  Sd = class ed {
    constructor(t) {
      this.iterate = t;
    }
    forEach(t) {
      this.iterate(i => (t(i), !0));
    }
    toArray() {
      const t = [];
      return this.iterate(i => (t.push(i), !0)), t;
    }
    filter(t) {
      return new ed(i => this.iterate(r => t(r) ? i(r) : !0));
    }
    map(t) {
      return new ed(i => this.iterate(r => i(t(r))));
    }
    some(t) {
      let i = !1;
      return this.iterate(r => (i = t(r), !i)), i;
    }
    findFirst(t) {
      let i;
      return this.iterate(r => t(r) ? (i = r, !1) : !0), i;
    }
    findLast(t) {
      let i;
      return this.iterate(r => (t(r) && (i = r), !0)), i;
    }
    findLastMaxBy(t) {
      let i,
        r = !0;
      return this.iterate(s => ((r || Ga.isGreaterThan(t(s, i))) && (r = !1, i = s), !0)), i;
    }
  };
Sd.empty = new Sd(e => {}), g(), g();
function qa(e, t) {
  if (!e) throw new Error(t ? `Assertion failed (${t})` : "Assertion Failed");
}
function I_(e, t = "unexpected state") {
  if (!e) throw typeof t == "string" ? new Va(`Assertion Failed: ${t}`) : t;
}
function Ce(e) {
  return typeof e == "string";
}
function Ve(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e) && !(e instanceof RegExp) && !(e instanceof Date);
}
function x_(e) {
  const t = Object.getPrototypeOf(Uint8Array);
  return typeof e == "object" && e instanceof t;
}
function Gn(e) {
  return typeof e == "number" && !isNaN(e);
}
function P_(e) {
  return !!e && typeof e[Symbol.iterator] == "function";
}
function zt(e) {
  return e === !0 || e === !1;
}
function si(e) {
  return typeof e > "u";
}
function R_(e) {
  return !ot(e);
}
function ot(e) {
  return si(e) || e === null;
}
function k_(e, t) {
  if (!e) throw new Error(t ? `Unexpected type, expected '${t}'` : "Unexpected type");
}
function Ed(e) {
  return I_(e != null, "Argument is `undefined` or `null`."), e;
}
var T_ = Object.prototype.hasOwnProperty;
function bd(e) {
  if (!Ve(e)) return !1;
  for (const t in e) if (T_.call(e, t)) return !1;
  return !0;
}
function Ha(e) {
  return typeof e == "function";
}
g(), g();
function A_() {
  return globalThis._VSCODE_NLS_MESSAGES;
}
function Id() {
  return globalThis._VSCODE_NLS_LANGUAGE;
}
var D_ = Id() === "pseudo" || typeof document < "u" && document.location && typeof document.location.hash == "string" && document.location.hash.indexOf("pseudo=true") >= 0;
function qn(e, t) {
  let i;
  return t.length === 0 ? i = e : i = e.replace(/\{(\d+)\}/g, (r, s) => {
    const n = parseInt(s, 10),
      o = t[n];
    let a = r;
    return typeof o == "string" ? a = o : (typeof o == "number" || typeof o == "boolean" || o === void 0 || o === null) && (a = String(o)), a;
  }), D_ && (i = "\uFF3B" + i.replace(/[aouei]/g, "$&$&") + "\uFF3D"), i;
}
function y(e, t, ...i) {
  return qn(typeof e == "number" ? xd(e, t) : t, i);
}
function xd(e, t) {
  const i = A_()?.[e];
  if (typeof i != "string") {
    if (typeof t == "string") return t;
    throw new Error(`!!! NLS MISSING: ${e} !!!`);
  }
  return i;
}
function Pd(e, t, ...i) {
  let r;
  typeof e == "number" ? r = xd(e, t) : r = t;
  const s = qn(r, i);
  return {
    value: s,
    original: t === r ? s : qn(t, i)
  };
}
function za(e, t) {
  return t && (e.stack || e.stacktrace) ? y(108, null, kd(e), Rd(e.stack) || Rd(e.stacktrace)) : kd(e);
}
function Rd(e) {
  return Array.isArray(e) ? e.join(`
`) : e;
}
function kd(e) {
  return e.code === "ERR_UNC_HOST_NOT_ALLOWED" ? `${e.message}. Please update the 'security.allowedUNCHosts' setting if you want to allow this host.` : typeof e.code == "string" && typeof e.errno == "number" && typeof e.syscall == "string" ? y(109, null, e.message) : e.message || y(110, null);
}
function _i(e = null, t = !1) {
  if (!e) return y(111, null);
  if (Array.isArray(e)) {
    const i = Ir(e),
      r = _i(i[0], t);
    return i.length > 1 ? y(112, null, r, i.length) : r;
  }
  if (Ce(e)) return e;
  if (e.detail) {
    const i = e.detail;
    if (i.error) return za(i.error, t);
    if (i.exception) return za(i.exception, t);
  }
  return e.stack ? za(e, t) : e.message ? e.message : y(113, null);
}
g(), g();
var Td, Ad;
function C_(e, t) {
  const i = Object.create(null);
  for (const r of e) {
    const s = t(r);
    let n = i[s];
    n || (n = i[s] = []), n.push(r);
  }
  return i;
}
var Fx = class {
  constructor(e, t) {
    this.toKey = t, this._map = new Map(), this[Td] = "SetWithKey";
    for (const i of e) this.add(i);
  }
  get size() {
    return this._map.size;
  }
  add(e) {
    const t = this.toKey(e);
    return this._map.set(t, e), this;
  }
  delete(e) {
    return this._map.delete(this.toKey(e));
  }
  has(e) {
    return this._map.has(this.toKey(e));
  }
  *entries() {
    for (const e of this._map.values()) yield [e, e];
  }
  keys() {
    return this.values();
  }
  *values() {
    for (const e of this._map.values()) yield e;
  }
  clear() {
    this._map.clear();
  }
  forEach(e, t) {
    this._map.forEach(i => e.call(t, i, i, this));
  }
  [(Ad = Symbol.iterator, Td = Symbol.toStringTag, Ad)]() {
    return this.values();
  }
};
g();
var Dd,
  Cd,
  Ld,
  L_ = class {
    constructor(e, t) {
      this.uri = e, this.value = t;
    }
  };
function O_(e) {
  return Array.isArray(e);
}
var Od = class On {
  constructor(t, i) {
    if (this[Dd] = "ResourceMap", t instanceof On) this.map = new Map(t.map), this.toKey = i ?? On.defaultToKey;else if (O_(t)) {
      this.map = new Map(), this.toKey = i ?? On.defaultToKey;
      for (const [r, s] of t) this.set(r, s);
    } else this.map = new Map(), this.toKey = t ?? On.defaultToKey;
  }
  set(t, i) {
    return this.map.set(this.toKey(t), new L_(t, i)), this;
  }
  get(t) {
    return this.map.get(this.toKey(t))?.value;
  }
  has(t) {
    return this.map.has(this.toKey(t));
  }
  get size() {
    return this.map.size;
  }
  clear() {
    this.map.clear();
  }
  delete(t) {
    return this.map.delete(this.toKey(t));
  }
  forEach(t, i) {
    typeof i < "u" && (t = t.bind(i));
    for (const [r, s] of this.map) t(s.value, s.uri, this);
  }
  *values() {
    for (const t of this.map.values()) yield t.value;
  }
  *keys() {
    for (const t of this.map.values()) yield t.uri;
  }
  *entries() {
    for (const t of this.map.values()) yield [t.uri, t.value];
  }
  *[(Dd = Symbol.toStringTag, Symbol.iterator)]() {
    for (const [, t] of this.map) yield [t.uri, t.value];
  }
};
Od.defaultToKey = e => e.toString();
var at = Od,
  Ka = class {
    constructor(e, t) {
      this[Cd] = "ResourceSet", !e || typeof e == "function" ? this._map = new at(e) : (this._map = new at(t), e.forEach(this.add, this));
    }
    get size() {
      return this._map.size;
    }
    add(e) {
      return this._map.set(e, e), this;
    }
    clear() {
      this._map.clear();
    }
    delete(e) {
      return this._map.delete(e);
    }
    forEach(e, t) {
      this._map.forEach((i, r) => e.call(t, r, r, this));
    }
    has(e) {
      return this._map.has(e);
    }
    *entries() {
      for (const e of this._map.entries()) yield e;
    }
    *keys() {
      yield* this._map.keys();
    }
    *values() {
      yield* this._map.keys();
    }
    [(Cd = Symbol.toStringTag, Symbol.iterator)]() {
      return this.keys();
    }
  },
  N_ = class {
    constructor() {
      this[Ld] = "LinkedMap", this._map = new Map(), this._head = void 0, this._tail = void 0, this._size = 0, this._state = 0;
    }
    clear() {
      this._map.clear(), this._head = void 0, this._tail = void 0, this._size = 0, this._state++;
    }
    isEmpty() {
      return !this._head && !this._tail;
    }
    get size() {
      return this._size;
    }
    get first() {
      return this._head?.value;
    }
    get last() {
      return this._tail?.value;
    }
    has(e) {
      return this._map.has(e);
    }
    get(e, t = 0) {
      const i = this._map.get(e);
      if (i) return t !== 0 && this.touch(i, t), i.value;
    }
    set(e, t, i = 0) {
      let r = this._map.get(e);
      if (r) r.value = t, i !== 0 && this.touch(r, i);else {
        switch (r = {
          key: e,
          value: t,
          next: void 0,
          previous: void 0
        }, i) {
          case 0:
            this.addItemLast(r);
            break;
          case 1:
            this.addItemFirst(r);
            break;
          case 2:
            this.addItemLast(r);
            break;
          default:
            this.addItemLast(r);
            break;
        }
        this._map.set(e, r), this._size++;
      }
      return this;
    }
    delete(e) {
      return !!this.remove(e);
    }
    remove(e) {
      const t = this._map.get(e);
      if (t) return this._map.delete(e), this.removeItem(t), this._size--, t.value;
    }
    shift() {
      if (!this._head && !this._tail) return;
      if (!this._head || !this._tail) throw new Error("Invalid list");
      const e = this._head;
      return this._map.delete(e.key), this.removeItem(e), this._size--, e.value;
    }
    forEach(e, t) {
      const i = this._state;
      let r = this._head;
      for (; r;) {
        if (t ? e.bind(t)(r.value, r.key, this) : e(r.value, r.key, this), this._state !== i) throw new Error("LinkedMap got modified during iteration.");
        r = r.next;
      }
    }
    keys() {
      return this.iterateLinked(this._state, this._head, e => e.key);
    }
    values() {
      return this.iterateLinked(this._state, this._head, e => e.value);
    }
    entries() {
      return this.iterateLinked(this._state, this._head, e => [e.key, e.value]);
    }
    *iterateLinked(e, t, i) {
      for (;;) {
        if (this._state !== e) throw new Error("LinkedMap got modified during iteration.");
        if (!t) return;
        const r = i(t);
        t = t.next, yield r;
      }
    }
    [(Ld = Symbol.toStringTag, Symbol.iterator)]() {
      return this.entries();
    }
    trimOld(e) {
      if (e >= this.size) return;
      if (e === 0) {
        this.clear();
        return;
      }
      let t = this._head,
        i = this.size;
      for (; t && i > e;) this._map.delete(t.key), t = t.next, i--;
      this._head = t, this._size = i, t && (t.previous = void 0), this._state++;
    }
    trimNew(e) {
      if (e >= this.size) return;
      if (e === 0) {
        this.clear();
        return;
      }
      let t = this._tail,
        i = this.size;
      for (; t && i > e;) this._map.delete(t.key), t = t.previous, i--;
      this._tail = t, this._size = i, t && (t.next = void 0), this._state++;
    }
    addItemFirst(e) {
      if (!this._head && !this._tail) this._tail = e;else if (this._head) e.next = this._head, this._head.previous = e;else throw new Error("Invalid list");
      this._head = e, this._state++;
    }
    addItemLast(e) {
      if (!this._head && !this._tail) this._head = e;else if (this._tail) e.previous = this._tail, this._tail.next = e;else throw new Error("Invalid list");
      this._tail = e, this._state++;
    }
    removeItem(e) {
      if (e === this._head && e === this._tail) this._head = void 0, this._tail = void 0;else if (e === this._head) {
        if (!e.next) throw new Error("Invalid list");
        e.next.previous = void 0, this._head = e.next;
      } else if (e === this._tail) {
        if (!e.previous) throw new Error("Invalid list");
        e.previous.next = void 0, this._tail = e.previous;
      } else {
        const t = e.next,
          i = e.previous;
        if (!t || !i) throw new Error("Invalid list");
        t.previous = i, i.next = t;
      }
      e.next = void 0, e.previous = void 0, this._state++;
    }
    touch(e, t) {
      if (!this._head || !this._tail) throw new Error("Invalid list");
      if (!(t !== 1 && t !== 2)) {
        if (t === 1) {
          if (e === this._head) return;
          const i = e.next,
            r = e.previous;
          e === this._tail ? (r.next = void 0, this._tail = r) : (i.previous = r, r.next = i), e.previous = void 0, e.next = this._head, this._head.previous = e, this._head = e, this._state++;
        } else if (t === 2) {
          if (e === this._tail) return;
          const i = e.next,
            r = e.previous;
          e === this._head ? (i.previous = void 0, this._head = i) : (i.previous = r, r.next = i), e.next = void 0, e.previous = this._tail, this._tail.next = e, this._tail = e, this._state++;
        }
      }
    }
    toJSON() {
      const e = [];
      return this.forEach((t, i) => {
        e.push([i, t]);
      }), e;
    }
    fromJSON(e) {
      this.clear();
      for (const [t, i] of e) this.set(t, i);
    }
  },
  F_ = class extends N_ {
    constructor(e, t = 1) {
      super(), this._limit = e, this._ratio = Math.min(Math.max(0, t), 1);
    }
    get limit() {
      return this._limit;
    }
    set limit(e) {
      this._limit = e, this.checkTrim();
    }
    get ratio() {
      return this._ratio;
    }
    set ratio(e) {
      this._ratio = Math.min(Math.max(0, e), 1), this.checkTrim();
    }
    get(e, t = 2) {
      return super.get(e, t);
    }
    peek(e) {
      return super.get(e, 0);
    }
    set(e, t) {
      return super.set(e, t, 2), this;
    }
    checkTrim() {
      this.size > this._limit && this.trim(Math.round(this._limit * this._ratio));
    }
  },
  Hn = class extends F_ {
    constructor(e, t = 1) {
      super(e, t);
    }
    trim(e) {
      this.trimOld(e);
    }
    set(e, t) {
      return super.set(e, t), this.checkTrim(), this;
    }
  },
  M_ = class {
    constructor() {
      this.map = new Map();
    }
    add(e, t) {
      let i = this.map.get(e);
      i || (i = new Set(), this.map.set(e, i)), i.add(t);
    }
    delete(e, t) {
      const i = this.map.get(e);
      i && (i.delete(t), i.size === 0 && this.map.delete(e));
    }
    forEach(e, t) {
      const i = this.map.get(e);
      i && i.forEach(t);
    }
    get(e) {
      const t = this.map.get(e);
      return t || new Set();
    }
  };
g();
function ja(e, t) {
  const i = this;
  let r = !1,
    s;
  return function () {
    if (r) return s;
    if (r = !0, t) try {
      s = e.apply(i, arguments);
    } finally {
      t();
    } else s = e.apply(i, arguments);
    return s;
  };
}
g();
var xr;
(e => {
  function t(R) {
    return R && typeof R == "object" && typeof R[Symbol.iterator] == "function";
  }
  e.is = t;
  const i = Object.freeze([]);
  function r() {
    return i;
  }
  e.empty = r;
  function* s(R) {
    yield R;
  }
  e.single = s;
  function n(R) {
    return t(R) ? R : s(R);
  }
  e.wrap = n;
  function o(R) {
    return R || i;
  }
  e.from = o;
  function* a(R) {
    for (let O = R.length - 1; O >= 0; O--) yield R[O];
  }
  e.reverse = a;
  function c(R) {
    return !R || R[Symbol.iterator]().next().done === !0;
  }
  e.isEmpty = c;
  function l(R) {
    return R[Symbol.iterator]().next().value;
  }
  e.first = l;
  function h(R, O) {
    let U = 0;
    for (const X of R) if (O(X, U++)) return !0;
    return !1;
  }
  e.some = h;
  function d(R, O) {
    for (const U of R) if (O(U)) return U;
  }
  e.find = d;
  function* f(R, O) {
    for (const U of R) O(U) && (yield U);
  }
  e.filter = f;
  function* p(R, O) {
    let U = 0;
    for (const X of R) yield O(X, U++);
  }
  e.map = p;
  function* m(R, O) {
    let U = 0;
    for (const X of R) yield* O(X, U++);
  }
  e.flatMap = m;
  function* v(...R) {
    for (const O of R) P_(O) ? yield* O : yield O;
  }
  e.concat = v;
  function w(R, O, U) {
    let X = U;
    for (const L of R) X = O(X, L);
    return X;
  }
  e.reduce = w;
  function S(R) {
    let O = 0;
    for (const U of R) O++;
    return O;
  }
  e.length = S;
  function* x(R, O, U = R.length) {
    for (O < -R.length && (O = 0), O < 0 && (O += R.length), U < 0 ? U += R.length : U > R.length && (U = R.length); O < U; O++) yield R[O];
  }
  e.slice = x;
  function k(R, O = Number.POSITIVE_INFINITY) {
    const U = [];
    if (O === 0) return [U, R];
    const X = R[Symbol.iterator]();
    for (let L = 0; L < O; L++) {
      const ee = X.next();
      if (ee.done) return [U, e.empty()];
      U.push(ee.value);
    }
    return [U, {
      [Symbol.iterator]() {
        return X;
      }
    }];
  }
  e.consume = k;
  async function W(R) {
    const O = [];
    for await (const U of R) O.push(U);
    return Promise.resolve(O);
  }
  e.asyncToArray = W;
})(xr || (xr = {}));
var Nd = void 0,
  Xa = new Set(),
  U_ = 50;
function ms(e, t) {
  if (Mi?.onLifecycleMisuse?.(e, t), !Nd) return;
  const i = `${t}\0${e.stack ?? ""}`;
  Xa.has(i) || Xa.size >= U_ || (Xa.add(i), Nd(e, t));
}
function Ya(e) {
  ms(e, "disposable_post_dispose_set");
}
var $_ = !1,
  Mi = null,
  W_ = class Iv {
    constructor() {
      this.livingDisposables = new Map();
    }
    getDisposableData(t) {
      let i = this.livingDisposables.get(t);
      return i || (i = {
        parent: null,
        source: null,
        isSingleton: !1,
        value: t,
        idx: Iv.idx++
      }, this.livingDisposables.set(t, i)), i;
    }
    trackDisposable(t) {
      const i = this.getDisposableData(t);
      i.source || (i.source = new Error().stack);
    }
    setParent(t, i) {
      const r = this.getDisposableData(t);
      r.parent = i;
    }
    markAsDisposed(t) {
      this.livingDisposables.delete(t);
    }
    markAsSingleton(t) {
      this.getDisposableData(t).isSingleton = !0;
    }
    getRootParent(t, i) {
      const r = i.get(t);
      if (r) return r;
      const s = t.parent ? this.getRootParent(this.getDisposableData(t.parent), i) : t;
      return i.set(t, s), s;
    }
    getTrackedDisposables() {
      const t = new Map();
      return [...this.livingDisposables.entries()].filter(([, r]) => r.source !== null && !this.getRootParent(r, t).isSingleton).flatMap(([r]) => r);
    }
    computeLeakingDisposables(t = 10, i) {
      let r;
      if (i) r = i;else {
        const c = new Map(),
          l = [...this.livingDisposables.values()].filter(d => d.source !== null && !this.getRootParent(d, c).isSingleton);
        if (l.length === 0) return;
        const h = new Set(l.map(d => d.value));
        if (r = l.filter(d => !(d.parent && h.has(d.parent))), r.length === 0) throw new Error("There are cyclic diposable chains!");
      }
      if (!r) return;
      function s(c) {
        function l(d, f) {
          for (; d.length > 0 && f.some(p => typeof p == "string" ? p === d[0] : d[0].match(p));) d.shift();
        }
        const h = c.source.split(`
`).map(d => d.trim().replace("at ", "")).filter(d => d !== "");
        return l(h, ["Error", /^trackDisposable \(.*\)$/, /^DisposableTracker.trackDisposable \(.*\)$/]), h.reverse();
      }
      const n = new M_();
      for (const c of r) {
        const l = s(c);
        for (let h = 0; h <= l.length; h++) n.add(l.slice(0, h).join(`
`), c);
      }
      r.sort(E_(c => c.idx, b_));
      let o = "",
        a = 0;
      for (const c of r.slice(0, t)) {
        a++;
        const l = s(c),
          h = [];
        for (let d = 0; d < l.length; d++) {
          let f = l[d];
          f = `(shared with ${n.get(l.slice(0, d + 1).join(`
`)).size}/${r.length} leaks) at ${f}`;
          const m = n.get(l.slice(0, d).join(`
`)),
            v = C_([...m].map(w => s(w)[d]), w => w);
          delete v[l[d]];
          for (const [w, S] of Object.entries(v)) h.unshift(`    - stacktraces of ${S.length} other leaks continue with ${w}`);
          h.unshift(f);
        }
        o += `


==================== Leaking disposable ${a}/${r.length}: ${c.value.constructor.name} ====================
${h.join(`
`)}
============================================================

`;
      }
      return r.length > t && (o += `


... and ${r.length - t} more leaking disposables

`), {
        leaks: r,
        details: o
      };
    }
  };
W_.idx = 0;
function V_(e) {
  Mi = e;
}
if ($_) {
  const e = "__is_disposable_tracked__";
  V_(new class {
    trackDisposable(t) {
      const i = new Error("Potentially leaked disposable").stack;
      setTimeout(() => {
        t[e] || console.log(i);
      }, 3e3);
    }
    setParent(t, i) {
      if (t && t !== $.None) try {
        t[e] = !0;
      } catch {}
    }
    markAsDisposed(t) {
      if (t && t !== $.None) try {
        t[e] = !0;
      } catch {}
    }
    markAsSingleton(t) {}
  }());
}
function vs(e) {
  return Mi?.trackDisposable(e), e;
}
function _s(e) {
  Mi?.markAsDisposed(e);
}
function ys(e, t) {
  Mi?.setParent(e, t);
}
function B_(e, t) {
  if (Mi) for (const i of e) Mi.setParent(i, t);
}
function Fd(e) {
  return Mi?.markAsSingleton(e), e;
}
function zn(e) {
  return typeof e == "object" && e !== null && typeof e.dispose == "function" && e.dispose.length === 0;
}
function ni(e) {
  if (xr.is(e)) {
    let t;
    for (const i of e) if (i) try {
      i.dispose();
    } catch (r) {
      (t ??= []).push(r);
    }
    if (t !== void 0) throw t.length === 1 ? t[0] : new AggregateError(t, "Encountered errors while disposing of store");
    return Array.isArray(e) ? [] : e;
  } else if (e) return e.dispose(), e;
}
function Ja(...e) {
  const t = pe(() => ni(e));
  return B_(e, t), t;
}
function pe(e) {
  const t = vs({
    dispose: ja(() => {
      _s(t), e();
    })
  });
  return t;
}
var Md = class td {
  constructor() {
    this._toDispose = new Set(), this._isDisposed = !1, vs(this);
  }
  dispose() {
    this._isDisposed || (_s(this), this._isDisposed = !0, this.clear());
  }
  [Symbol.dispose]() {
    this.dispose();
  }
  get isDisposed() {
    return this._isDisposed;
  }
  has(t) {
    return this._toDispose.has(t);
  }
  get size() {
    return this._toDispose.size;
  }
  clear() {
    if (this._toDispose.size !== 0) try {
      ni(this._toDispose);
    } finally {
      this._toDispose.clear();
    }
  }
  add(t) {
    if (!t) return t;
    if (t === this) throw new Error("Cannot register a disposable on itself!");
    if (ys(t, this), this._isDisposed) {
      const i = new Error("Trying to add a disposable to a DisposableStore that has already been disposed of. The added object will be leaked!");
      td.DISABLE_DISPOSED_WARNING || console.warn(i.stack), Ya(i);
    } else this._toDispose.add(t);
    return t;
  }
  delete(t) {
    if (t) {
      if (t === this) throw new Error("Cannot dispose a disposable on itself!");
      this._toDispose.delete(t), t.dispose();
    }
  }
  deleteAndLeak(t) {
    t && this._toDispose.has(t) && (this._toDispose.delete(t), ys(t, null));
  }
  transferOut(t) {
    if (this._isDisposed) {
      const i = new Error("Trying to transfer a disposable out of a DisposableStore that has already been disposed of. The value may already be disposed!");
      td.DISABLE_DISPOSED_WARNING || console.warn(i.stack), ms(i, "disposable_use_after_dispose");
    }
    return this.deleteAndLeak(t), t;
  }
};
Md.DISABLE_DISPOSED_WARNING = !1;