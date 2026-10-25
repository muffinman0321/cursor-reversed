!function () {
  try {
    var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
      n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "eca3fc3e-eb90-5dbe-94ae-bd255304ce02");
  } catch (e) {}
}();
var cge = Object.create,
  cA = Object.defineProperty,
  dge = Object.getOwnPropertyDescriptor,
  dA = Object.getOwnPropertyNames,
  uge = Object.getPrototypeOf,
  pge = Object.prototype.hasOwnProperty,
  j2 = (e, n) => (n = Symbol[e]) ? n : Symbol.for("Symbol." + e),
  X2 = e => {
    throw TypeError(e);
  },
  di = (e, n) => function () {
    return e && (n = (0, e[dA(e)[0]])(e = 0)), n;
  },
  J2 = (e, n) => function () {
    return n || (0, e[dA(e)[0]])((n = {
      exports: {}
    }).exports, n), n.exports;
  },
  Q2 = (e, n) => {
    for (var a in n) cA(e, a, {
      get: n[a],
      enumerable: !0
    });
  },
  _ge = (e, n, a, r) => {
    if (n && typeof n == "object" || typeof n == "function") for (let s of dA(n)) !pge.call(e, s) && s !== a && cA(e, s, {
      get: () => n[s],
      enumerable: !(r = dge(n, s)) || r.enumerable
    });
    return e;
  },
  uA = (e, n, a) => (a = e != null ? cge(uge(e)) : {}, _ge(n || !e || !e.__esModule ? cA(a, "default", {
    value: e,
    enumerable: !0
  }) : a, e)),
  yc = (e, n, a) => {
    if (n != null) {
      typeof n != "object" && typeof n != "function" && X2("Object expected");
      var r, s;
      a && (r = n[j2("asyncDispose")]), r === void 0 && (r = n[j2("dispose")], a && (s = r)), typeof r != "function" && X2("Object not disposable"), s && (r = function () {
        try {
          s.call(this);
        } catch (o) {
          return Promise.reject(o);
        }
      }), e.push([a, r, n]);
    } else a && e.push([a]);
    return n;
  },
  Cc = (e, n, a) => {
    var r = typeof SuppressedError == "function" ? SuppressedError : function (i, l, m, d) {
        return d = Error(m), d.name = "SuppressedError", d.error = i, d.suppressed = l, d;
      },
      s = i => n = a ? new r(i, n, "An error was suppressed during disposal") : (a = !0, i),
      o = i => {
        for (; i = e.pop();) try {
          var l = i[1] && i[1].call(i[2]);
          if (i[0]) return Promise.resolve(l).then(o, m => (s(m), o()));
        } catch (m) {
          s(m);
        }
        if (a) throw n;
      };
    return o();
  };
function J(e, n, a, r) {
  var s = arguments.length,
    o = s < 3 ? n : r === null ? r = Object.getOwnPropertyDescriptor(n, a) : r,
    i;
  if (typeof Reflect == "object" && typeof Reflect.decorate == "function") o = Reflect.decorate(e, n, a, r);else for (var l = e.length - 1; l >= 0; l--) (i = e[l]) && (o = (s < 3 ? i(o) : s > 3 ? i(n, a, o) : i(n, a)) || o);
  return s > 3 && o && Object.defineProperty(n, a, o), o;
}
function L(e, n) {
  return function (a, r) {
    n(a, r, e);
  };
}
var T = di({
    "tslib.es6.js"() {}
  }),
  Z2 = J2({
    "index.js"(e, n) {
      "use strict";

      T();
      function a(o, i) {
        var l = o;
        i.slice(0, -1).forEach(function (d) {
          l = l[d] || {};
        });
        var m = i[i.length - 1];
        return m in l;
      }
      function r(o) {
        return typeof o == "number" || /^0x[0-9a-f]+$/i.test(o) ? !0 : /^[-+]?(?:\d+(?:\.\d*)?|\.\d+)(e[-+]?\d+)?$/.test(o);
      }
      function s(o, i) {
        return i === "constructor" && typeof o[i] == "function" || i === "__proto__";
      }
      n.exports = function (o, i) {
        i || (i = {});
        var l = {
          bools: {},
          strings: {},
          unknownFn: null
        };
        typeof i.unknown == "function" && (l.unknownFn = i.unknown), typeof i.boolean == "boolean" && i.boolean ? l.allBools = !0 : [].concat(i.boolean).filter(Boolean).forEach(function (H) {
          l.bools[H] = !0;
        });
        var m = {};
        function d(H) {
          return m[H].some(function (W) {
            return l.bools[W];
          });
        }
        Object.keys(i.alias || {}).forEach(function (H) {
          m[H] = [].concat(i.alias[H]), m[H].forEach(function (W) {
            m[W] = [H].concat(m[H].filter(function (ee) {
              return W !== ee;
            }));
          });
        }), [].concat(i.string).filter(Boolean).forEach(function (H) {
          l.strings[H] = !0, m[H] && [].concat(m[H]).forEach(function (W) {
            l.strings[W] = !0;
          });
        });
        var u = i.default || {},
          p = {
            _: []
          };
        function _(H, W) {
          return l.allBools && /^--[^=]+$/.test(W) || l.strings[H] || l.bools[H] || m[H];
        }
        function g(H, W, ee) {
          for (var re = H, Se = 0; Se < W.length - 1; Se++) {
            var me = W[Se];
            if (s(re, me)) return;
            re[me] === void 0 && (re[me] = {}), (re[me] === Object.prototype || re[me] === Number.prototype || re[me] === String.prototype) && (re[me] = {}), re[me] === Array.prototype && (re[me] = []), re = re[me];
          }
          var Y = W[W.length - 1];
          s(re, Y) || ((re === Object.prototype || re === Number.prototype || re === String.prototype) && (re = {}), re === Array.prototype && (re = []), re[Y] === void 0 || l.bools[Y] || typeof re[Y] == "boolean" ? re[Y] = ee : Array.isArray(re[Y]) ? re[Y].push(ee) : re[Y] = [re[Y], ee]);
        }
        function v(H, W, ee) {
          if (!(ee && l.unknownFn && !_(H, ee) && l.unknownFn(ee) === !1)) {
            var re = !l.strings[H] && r(W) ? Number(W) : W;
            g(p, H.split("."), re), (m[H] || []).forEach(function (Se) {
              g(p, Se.split("."), re);
            });
          }
        }
        Object.keys(l.bools).forEach(function (H) {
          v(H, u[H] === void 0 ? !1 : u[H]);
        });
        var R = [];
        o.indexOf("--") !== -1 && (R = o.slice(o.indexOf("--") + 1), o = o.slice(0, o.indexOf("--")));
        for (var E = 0; E < o.length; E++) {
          var S = o[E],
            C,
            I;
          if (/^--.+=/.test(S)) {
            var M = S.match(/^--([^=]+)=([\s\S]*)$/);
            C = M[1];
            var N = M[2];
            l.bools[C] && (N = N !== "false"), v(C, N, S);
          } else if (/^--no-.+/.test(S)) C = S.match(/^--no-(.+)/)[1], v(C, !1, S);else if (/^--.+/.test(S)) C = S.match(/^--(.+)/)[1], I = o[E + 1], I !== void 0 && !/^(-|--)[^-]/.test(I) && !l.bools[C] && !l.allBools && (!m[C] || !d(C)) ? (v(C, I, S), E += 1) : /^(true|false)$/.test(I) ? (v(C, I === "true", S), E += 1) : v(C, l.strings[C] ? "" : !0, S);else if (/^-[^-]+/.test(S)) {
            for (var U = S.slice(1, -1).split(""), B = !1, q = 0; q < U.length; q++) {
              if (I = S.slice(q + 2), I === "-") {
                v(U[q], I, S);
                continue;
              }
              if (/[A-Za-z]/.test(U[q]) && I[0] === "=") {
                v(U[q], I.slice(1), S), B = !0;
                break;
              }
              if (/[A-Za-z]/.test(U[q]) && /-?\d+(\.\d*)?(e-?\d+)?$/.test(I)) {
                v(U[q], I, S), B = !0;
                break;
              }
              if (U[q + 1] && U[q + 1].match(/\W/)) {
                v(U[q], S.slice(q + 2), S), B = !0;
                break;
              } else v(U[q], l.strings[U[q]] ? "" : !0, S);
            }
            C = S.slice(-1)[0], !B && C !== "-" && (o[E + 1] && !/^(-|--)[^-]/.test(o[E + 1]) && !l.bools[C] && (!m[C] || !d(C)) ? (v(C, o[E + 1], S), E += 1) : o[E + 1] && /^(true|false)$/.test(o[E + 1]) ? (v(C, o[E + 1] === "true", S), E += 1) : v(C, l.strings[C] ? "" : !0, S));
          } else if ((!l.unknownFn || l.unknownFn(S) !== !1) && p._.push(l.strings._ || !r(S) ? S : Number(S)), i.stopEarly) {
            p._.push.apply(p._, o.slice(E + 1));
            break;
          }
        }
        return Object.keys(u).forEach(function (H) {
          a(p, H.split(".")) || (g(p, H.split("."), u[H]), (m[H] || []).forEach(function (W) {
            g(p, W.split("."), u[H]);
          }));
        }), i["--"] ? p["--"] = R.slice() : R.forEach(function (H) {
          p._.push(H);
        }), p;
      };
    }
  });
function Tge(e) {
  return e instanceof Error ? {
    abortReasonType: "error",
    abortReasonName: e.name,
    abortReasonMessage: e.message
  } : typeof e == "string" ? {
    abortReasonType: "string",
    abortReasonMessage: e
  } : e === void 0 ? {
    abortReasonType: "undefined"
  } : {
    abortReasonType: typeof e
  };
}
var e3 = di({
  "abort-reason.ts"() {
    "use strict";

    T();
  }
});
import { context as pA, SpanKind as gge, SpanStatusCode as Yv, trace as jv } from "@opentelemetry/api";
function n3(e) {
  Ic + e > up.length && (crypto.getRandomValues(up), Ic = 0);
  let n = "";
  const a = Ic + e;
  for (let r = Ic; r < a; r++) n += r3[up[r]];
  return Ic = a, n;
}
function a3(e, n) {
  if (e === void 0) return n;
  if (typeof e == "number") return e;
  if (e instanceof Date) return e.getTime();
  const [a, r] = e;
  return a * 1e3 + r / 1e6;
}
function kge(e, n, a, r) {
  if (dp) {
    uo = r;
    return;
  }
  Xv = e, Jv = n, t3 = a, uo = r;
  try {
    dp = new i3(), jv.setGlobalTracerProvider(dp), console.debug("[browser-bridge] Initialized OTEL provider with collector callback");
  } catch (s) {
    console.error("[browser-bridge] Failed to initialize OTEL provider", s);
  }
}
function vge(e) {
  Jv = e;
}
function hge(e) {
  uo = e;
}
async function fge() {}
async function Ege() {
  dp && (dp = void 0, Xv = void 0, uo = void 0);
}
var dp,
  Xv,
  uo,
  Jv,
  t3,
  r3,
  up,
  Ic,
  s3,
  o3,
  i3,
  l3 = di({
    "browser-bridge.ts"() {
      "use strict";

      T(), Jv = .01, r3 = Array.from({
        length: 256
      }, (e, n) => n.toString(16).padStart(2, "0")), up = new Uint8Array(1024), Ic = up.length, s3 = class {
        constructor(e, n, a, r) {
          if (this._attributes = {}, this._status = {
            code: Yv.UNSET
          }, this._ended = !1, this._name = e, this._traceId = a, this._spanId = n3(8), this._parentSpanId = r, this._kind = n.kind || gge.INTERNAL, this._startTime = a3(n.startTime, Date.now()), n.attributes) for (const [s, o] of Object.entries(n.attributes)) this._attributes[s] = String(o);
          try {
            uo?.spanStarted({
              traceId: this._traceId,
              spanId: this._spanId,
              parentSpanId: this._parentSpanId,
              name: this._name,
              startTime: this._startTime,
              attributes: {
                ...this._attributes
              },
              flags: 1,
              kind: this._kind,
              links: []
            });
          } catch {}
        }
        notifySpanUpdated() {
          try {
            uo?.spanUpdated({
              traceId: this._traceId,
              spanId: this._spanId,
              parentSpanId: this._parentSpanId,
              name: this._name,
              startTime: this._startTime,
              attributes: {
                ...this._attributes
              },
              flags: 1,
              kind: this._kind,
              links: []
            });
          } catch {}
        }
        spanContext() {
          return {
            traceId: this._traceId,
            spanId: this._spanId,
            traceFlags: 1,
            isRemote: !1
          };
        }
        setAttribute(e, n) {
          return this._ended || (this._attributes[e] = String(n), this.notifySpanUpdated()), this;
        }
        setAttributes(e) {
          if (!this._ended) {
            for (const [n, a] of Object.entries(e)) this._attributes[n] = String(a);
            this.notifySpanUpdated();
          }
          return this;
        }
        addEvent() {
          return this;
        }
        addLink() {
          return this;
        }
        addLinks() {
          return this;
        }
        setStatus(e) {
          return this._ended || (this._status = e), this;
        }
        updateName(e) {
          return this._ended || (this._name = e, this.notifySpanUpdated()), this;
        }
        end(e) {
          if (this._ended) return;
          this._ended = !0, this._endTime = a3(e, Date.now());
          const n = this._endTime,
            a = {
              traceId: this._traceId,
              spanId: this._spanId,
              parentSpanId: this._parentSpanId,
              name: this._name,
              startTime: this._startTime,
              endTime: n,
              attributes: {
                ...this._attributes
              },
              error: this._status.code === Yv.ERROR,
              flags: 1,
              kind: this._kind,
              statusCode: this._status.code,
              statusMessage: this._status.message,
              links: []
            };
          try {
            uo?.spanEnded(a);
          } catch {}
          if (Xv) try {
            Xv(a);
          } catch (r) {
            console.error("[browser-bridge] Error in collector callback", r);
          }
        }
        isRecording() {
          return !this._ended;
        }
        recordException() {
          return this;
        }
      }, o3 = class {
        startSpan(e, n, a) {
          const r = a || pA.active(),
            s = jv.getSpanContext(r);
          let o, i, l;
          return s?.traceId ? (o = s.traceId, i = s.spanId, l = (s.traceFlags & 1) === 1 || uo !== void 0) : (l = uo !== void 0 || t3?.(e) || Math.random() < Jv, o = n3(16)), l ? new s3(e, n || {}, o, i) : jv.wrapSpanContext({
            traceId: o,
            spanId: "",
            traceFlags: 0
          });
        }
        startActiveSpan(e, ...n) {
          let a = {},
            r,
            s;
          n.length === 1 ? s = n[0] : n.length === 2 ? (a = n[0], s = n[1]) : (a = n[0], r = n[1], s = n[2]);
          const o = this.startSpan(e, a, r),
            i = jv.setSpan(r || pA.active(), o);
          return pA.with(i, () => {
            try {
              const l = s(o);
              return l && typeof l.then == "function" ? l.then(m => (o.end(), m), m => {
                throw o.setStatus({
                  code: Yv.ERROR,
                  message: m?.message
                }), o.end(), m;
              }) : (o.end(), l);
            } catch (l) {
              throw o.setStatus({
                code: Yv.ERROR,
                message: l?.message
              }), o.end(), l;
            }
          });
        }
      }, i3 = class {
        constructor() {
          this.tracer = new o3();
        }
        getTracer() {
          return this.tracer;
        }
      };
    }
  });
function Rl(e, n) {
  return {
    symbol: e,
    defaultValue: n
  };
}
function _A(e) {
  const n = new AbortController();
  if (e.aborted) return n.abort(e.reason), n;
  const a = () => n.abort(e.reason);
  return e.addEventListener("abort", a, {
    once: !0
  }), {
    signal: n.signal,
    abort(r) {
      e.removeEventListener("abort", a), n.abort(r);
    }
  };
}
function Kr() {
  return new m3();
}
async function Rge(e, n) {
  if (e.canceled) throw e.reason || new Error("context canceled");
  return new Promise((a, r) => {
    const s = () => {
      r(e.reason || new Error("context canceled"));
    };
    if (e.signal.aborted) {
      s();
      return;
    }
    e.signal.addEventListener("abort", s), n(e).then(a).catch(r).finally(() => {
      e.signal.removeEventListener("abort", s);
    });
  });
}
function Sge(e) {
  return new Promise(n => {
    if (e.canceled) {
      n();
      return;
    }
    e.signal.addEventListener("abort", () => n(), {
      once: !0
    });
  });
}
var m3,
  TA = di({
    "core.ts"() {
      "use strict";

      T(), m3 = class Tc {
        constructor(n, a, r, s) {
          this.parent = n, this.values = r || new Map(), this.name = s, a ? this.signal = a : n ? this.signal = n.signal : this.signal = new AbortController().signal;
        }
        get canceled() {
          return this.signal.aborted;
        }
        get reason() {
          return this.signal.reason;
        }
        get(n) {
          return this.values.has(n.symbol) ? this.values.get(n.symbol) : this.parent ? this.parent.get(n) : n.defaultValue;
        }
        with(n, a) {
          const r = new Map(this.values);
          return r.set(n.symbol, a), new Tc(this, void 0, r);
        }
        withCancel() {
          const n = _A(this.signal);
          return [new Tc(this, n.signal), r => n.abort(r)];
        }
        withTimeout(n) {
          const a = _A(this.signal),
            r = new Tc(this, a.signal),
            s = setTimeout(() => {
              a.abort(new Error("context deadline exceeded"));
            }, n);
          return a.signal.addEventListener("abort", () => {
            clearTimeout(s);
          }, {
            once: !0
          }), r;
        }
        withDeadline(n) {
          const a = n.getTime() - Date.now();
          if (a <= 0) {
            const r = _A(this.signal);
            return r.abort(new Error("context deadline exceeded")), new Tc(this, r.signal);
          }
          return this.withTimeout(a);
        }
        withTimeoutAndCancel(n) {
          const [a, r] = this.withCancel();
          return [a.withTimeout(n), r];
        }
        withName(n) {
          return new Tc(this, void 0, void 0, n);
        }
        withDetached() {
          return new Tc(this, new AbortController().signal);
        }
        getParent() {
          return this.parent;
        }
        getPath() {
          const n = [];
          let a = this;
          for (; a;) a.name && n.unshift(a.name), a = a.getParent();
          return n;
        }
      };
    }
  });
import { context as pp, SpanKind as yge, trace as Ac } from "@opentelemetry/api";
function c3(e, n) {
  const a = n.get(Tp);
  for (const r in a) {
    const s = a[r];
    (typeof s == "string" || typeof s == "number" || typeof s == "boolean") && e.setAttribute(r, s);
  }
}
function Cge(e) {
  T3 = e;
}
function d3(e) {
  return T3?.(e) ?? !1;
}
function u3(e) {
  return e.name || "anonymous-context";
}
function Qv(e, n) {
  return n ? e.get(_p) || d3(u3(e)) : !1;
}
function Zv(e = "context-tracer") {
  return Ac.getTracer(e);
}
function eh(e, n) {
  const a = Zv(),
    r = e.get(ui);
  if (Qv(e, r)) return e;
  const s = u3(e);
  let o;
  if (r) {
    const m = Ac.setSpan(pp.active(), r);
    o = a.startSpan(s, n, m);
  } else o = a.startSpan(s, n);
  c3(o, e);
  const i = Date.now();
  let l = e.with(ui, o);
  return r || (l = l.with(nh, o).with(ah, i)), l;
}
function ys(e) {
  return e.get(ui);
}
function Ige(e) {
  return e.with(_p, !0);
}
function Age(e, n, a) {
  const r = e.get(Tp),
    s = ys(e);
  return s && a !== null && s.setAttribute(n, a), e.with(Tp, {
    ...r,
    [n]: a
  });
}
function Nge(e) {
  try {
    const n = ys(e);
    if (!n) return;
    const a = n.spanContext(),
      r = e.get(_p);
    return {
      traceId: a.traceId,
      spanId: a.spanId,
      traceFlags: r ? 0 : a.traceFlags,
      traceState: a.traceState?.toString()
    };
  } catch {
    return;
  }
}
function p3() {
  return globalThis[kA];
}
function Mge() {
  return p3()?.getStore();
}
function gA(e, n) {
  const a = () => pp.with(Ac.setSpan(pp.active(), e), n),
    r = p3();
  return r === void 0 ? a() : r.run(e, a);
}
async function Oge(e, n, a) {
  const r = ys(e);
  if (r && Qv(e, r)) return gA(r, () => n(e, r));
  const s = eh(e, a),
    o = ys(s);
  try {
    const i = await gA(o, () => n(s, o));
    return o.setStatus({
      code: 1
    }), i;
  } catch (i) {
    const l = _3(i);
    throw o.recordException(i instanceof Error ? i : new Error(l)), o.setStatus({
      code: 2,
      message: l
    }), i;
  } finally {
    o.end();
  }
}
function _3(e) {
  if (e instanceof Error) return e.message;
  if (typeof e == "string") return e;
  if (e == null) return String(e);
  if (typeof e == "object") {
    const n = e.message;
    if (typeof n == "string" && n.length > 0) return n;
    try {
      const a = JSON.stringify(e);
      if (a !== void 0 && a !== "{}") return a;
    } catch {}
  }
  return String(e);
}
function po(e, n) {
  try {
    const a = Zv(),
      r = ys(e);
    if (!r) return;
    const s = Ac.setSpan(pp.active(), r),
      o = a.startSpan(n, void 0, s);
    c3(o, e);
    const i = Date.now(),
      l = e.get(ah),
      m = typeof l == "number" ? i - l : 0,
      d = `event.${n}`;
    (e.get(nh) ?? r).setAttribute(d, m), o.setAttribute(d, m), o.end();
  } catch {}
}
function Pge(e, n) {
  return (n ? Kr().withName(n) : Kr()).with(ui, e);
}
function bge(e, n, a) {
  const r = Zv(),
    s = {
      traceId: e.traceId,
      spanId: e.spanId,
      traceFlags: e.traceFlags,
      isRemote: !0
    },
    o = Ac.setSpanContext(pp.active(), s),
    i = n || "child.span",
    l = r.startSpan(i, {
      kind: yge.INTERNAL
    }, o),
    m = a ?? Kr();
  return (n ? m.withName(n) : m).with(ui, l);
}
function Dge(e, n, a) {
  const r = Ac.wrapSpanContext({
      traceId: e.traceId,
      spanId: e.spanId,
      traceFlags: e.traceFlags,
      isRemote: !0
    }),
    s = a ?? Kr();
  return (n ? s.withName(n) : s).with(ui, r);
}
function Sl(e, n) {
  const a = ys(e),
    r = Qv(e, a),
    s = eh(e, n),
    o = ys(s);
  return new vA(s, o, !r);
}
function Uge(e, n, a) {
  const r = ys(e);
  if (!r || Qv(e, r)) return;
  const s = eh(e, n),
    o = ys(s);
  return o.end(a), o;
}
var ui,
  nh,
  ah,
  _p,
  Tp,
  T3,
  kA,
  vA,
  g3 = di({
    "otel.ts"() {
      "use strict";

      T(), TA(), ui = Rl(Symbol("otel.span"), void 0), nh = Rl(Symbol("otel.root_span"), void 0), ah = Rl(Symbol("otel.root_start_ms"), void 0), _p = Rl(Symbol("otel.suppress_child_spans"), !1), Tp = Rl(Symbol("otel.inheritable_span_attributes"), {}), kA = Symbol.for("anysphere.context.activeOtelSpanAls"), vA = class {
        constructor(e, n, a = !0) {
          this.ctx = e, this.span = n, this.shouldEnd = a;
        }
        [Symbol.dispose]() {
          this.shouldEnd && this.span.end();
        }
      };
    }
  }),
  wge = di({
    "index.ts"() {
      "use strict";

      T(), e3(), l3(), TA(), M3(), g3();
    }
  });
function Lge(e) {
  return {
    kind: "summary",
    summary: e
  };
}
function Gge(e) {
  if (typeof e == "boolean") return e;
  if (typeof process > "u") return !1;
  const n = process.env ?? {};
  if ("NO_COLOR" in n || n.TERM === "dumb") return !1;
  const a = n.FORCE_COLOR;
  return a === "1" || a === "true" ? !0 : a === "0" ? !1 : !!process.stdout?.isTTY;
}
function xge(e) {
  const n = "\x1B[0m",
    a = g => v => e ? `\x1B[${g.join(";")}m${v}${n}` : v,
    r = a([2]),
    s = a([90]),
    o = a([31]),
    i = a([32]),
    l = a([33]),
    m = a([34]),
    d = a([35]),
    u = a([36]),
    p = a([1]),
    _ = a([1, 31]);
  return {
    dim: r,
    gray: s,
    red: o,
    green: i,
    yellow: l,
    blue: m,
    magenta: d,
    cyan: u,
    bold: p,
    level: (g, v) => {
      switch (g) {
        case "debug":
          return d(v);
        case "info":
          return m(v);
        case "warn":
          return l(v);
        case "error":
          return _(v);
        default:
          return g;
      }
    }
  };
}
function Bge(e) {
  return {
    indent: " ".repeat(e.indent ?? R3),
    maxDepth: e.maxDepth ?? S3,
    maxEntries: e.maxEntries ?? y3,
    maxArrayLength: e.maxArrayLength ?? C3,
    maxStringLength: e.maxStringLength ?? I3,
    includeTimestamp: e.includeTimestamp ?? !0,
    includeContextPath: e.includeContextPath ?? !0,
    inlineSerializer: e.inlineSerializer
  };
}
function Fge(e) {
  return e.toISOString().slice(11, 23);
}
function k3(e) {
  return typeof e == "object" && e !== null && "getPath" in e && typeof e.getPath == "function";
}
function hA(e) {
  return typeof e != "object" || e === null ? !1 : "message" in e || "stack" in e || "name" in e || "cause" in e;
}
function qge(e) {
  return typeof e == "object" && e !== null && e.kind === "summary" && typeof e.summary == "string";
}
function Hge(e, n) {
  return e.length <= n ? e : `${e.slice(0, n)}...`;
}
function Vge(e, n, a, r) {
  if (!n.inlineSerializer) return e;
  try {
    const s = n.inlineSerializer(e, {
      path: a,
      depth: r
    });
    return s === void 0 ? e : s;
  } catch {
    return e;
  }
}
function pi(e, n, a, r, s, o) {
  const i = Vge(e, n, o, r);
  if (qge(i)) return a.dim(`<${i.summary}>`);
  if (e = i, e === null) return a.gray("null");
  if (e === void 0) return a.gray("undefined");
  if (typeof e == "string") {
    const l = Hge(e, n.maxStringLength);
    return a.green(JSON.stringify(l));
  }
  if (typeof e == "number") return a.yellow(String(e));
  if (typeof e == "boolean") return a.magenta(String(e));
  if (typeof e == "bigint") return a.yellow(`${e}n`);
  if (typeof e == "symbol") return a.cyan(e.toString());
  if (typeof e == "function") {
    const l = e.name ? ` ${e.name}` : "";
    return a.dim(`[Function${l}]`);
  }
  if (e instanceof Date) {
    const l = Number.isNaN(e.getTime()) ? "Invalid Date" : e.toISOString();
    return a.green(l);
  }
  if (e instanceof RegExp) return a.cyan(e.toString());
  if (hA(e)) return v3(e, n, a, r, s, o);
  if (Array.isArray(e)) return h3(e, n, a, r, s, o);
  if (typeof ArrayBuffer < "u" && e instanceof ArrayBuffer) return a.dim(`ArrayBuffer(${e.byteLength})`);
  if (typeof ArrayBuffer < "u" && typeof ArrayBuffer.isView == "function" && ArrayBuffer.isView(e)) {
    const l = e,
      m = l.constructor?.name ?? "TypedArray";
    return a.dim(`${m}(${l.byteLength})`);
  }
  return e instanceof Map ? Wge(e, n, a, r, s, o) : e instanceof Set ? h3(Array.from(e.values()), n, a, r, s, o) : Kge(e, n, a, r, s, o);
}
function v3(e, n, a, r, s, o) {
  const i = e;
  if (s.has(i)) return a.dim("[Circular]");
  s.add(i);
  const l = typeof e.name == "string" ? e.name : "Error",
    m = typeof e.message == "string" ? e.message : "",
    d = m ? `${l}: ${m}` : l;
  let u = a.red(d);
  if ("cause" in e && e.cause !== void 0) {
    const p = pi(e.cause, n, a, r + 1, s, o.concat("cause"));
    u = `${u} ${a.dim("cause=")}${p}`;
  }
  return s.delete(i), u;
}
function h3(e, n, a, r, s, o) {
  if (r >= n.maxDepth) return a.dim(`[Array(${e.length})]`);
  if (s.has(e)) return a.dim("[Circular]");
  if (s.add(e), e.length === 0) {
    const u = a.dim("[]");
    return s.delete(e), u;
  }
  const i = Math.min(e.length, n.maxArrayLength),
    l = e.slice(0, i).map((u, p) => pi(u, n, a, r + 1, s, o.concat(p)));
  e.length > i && l.push(a.dim(`... ${e.length - i} more`));
  const m = a.dim(", "),
    d = `${a.dim("[")}${l.join(m)}${a.dim("]")}`;
  return s.delete(e), d;
}
function Wge(e, n, a, r, s, o) {
  if (r >= n.maxDepth) return a.dim(`Map(${e.size})`);
  if (s.has(e)) return a.dim("[Circular]");
  s.add(e);
  const i = Array.from(e.entries()),
    l = Math.min(i.length, n.maxEntries),
    m = i.slice(0, l).map(([p, _]) => {
      const g = pi(p, n, a, r + 1, s, o.concat("<key>")),
        v = pi(_, n, a, r + 1, s, o.concat(String(p)));
      return `${g} ${a.dim("=>")} ${v}`;
    });
  i.length > l && m.push(a.dim(`... ${i.length - l} more`));
  const d = a.dim(", "),
    u = `${a.dim("Map{")}${m.join(d)}${a.dim("}")}`;
  return s.delete(e), u;
}
function Kge(e, n, a, r, s, o) {
  if (r >= n.maxDepth) {
    const p = e?.constructor?.name ?? "Object";
    return a.dim(`[${p}]`);
  }
  if (s.has(e)) return a.dim("[Circular]");
  s.add(e);
  const i = Object.entries(e);
  if (i.length === 0) {
    const p = a.dim("{}");
    return s.delete(e), p;
  }
  const l = Math.min(i.length, n.maxEntries),
    m = i.slice(0, l).map(([p, _]) => {
      const g = pi(_, n, a, r + 1, s, o.concat(p));
      return `${a.cyan(p)}: ${g}`;
    });
  i.length > l && m.push(a.dim(`... ${i.length - l} more`));
  const d = a.dim(", "),
    u = `${a.dim("{")}${m.join(d)}${a.dim("}")}`;
  return s.delete(e), u;
}
function f3(e = {}) {
  const n = Bge(e),
    a = xge(Gge(e.useColors)),
    r = e.console ?? console;
  return {
    log: (s, o) => {
      const i = [];
      n.includeTimestamp && i.push(a.dim(Fge(o.timestamp)));
      const l = o.level.toUpperCase().padEnd(5);
      i.push(a.level(o.level, l));
      const m = o.level === "error" ? a.bold(o.message) : o.message;
      if (i.push(m), n.includeContextPath && k3(o.context)) {
        const _ = o.context.getPath();
        _.length > 0 && i.push(a.dim(`ctx=${_.join("/")}`));
      }
      const d = new WeakSet();
      if (!k3(o.context) && o.context && Object.keys(o.context).length > 0) {
        const _ = pi(o.context, n, a, 0, d, ["context"]);
        i.push(`${a.dim("context=")}${_}`);
      }
      if (o.metadata && Object.keys(o.metadata).length > 0) {
        const _ = pi(o.metadata, n, a, 0, d, ["metadata"]);
        i.push(`${a.dim("meta=")}${_}`);
      }
      const u = [i.join(" ")];
      if (o.error !== void 0) {
        const _ = hA(o.error) ? v3(o.error, n, a, 0, d, ["error"]) : pi(o.error, n, a, 0, d, ["error"]);
        if (u[0] = `${u[0]} ${a.dim("error=")}${_}`, hA(o.error) && typeof o.error.stack == "string") {
          const g = o.error.stack.split(`
`).slice(1);
          for (const v of g) {
            const R = v.trim();
            R && u.push(`${n.indent}${a.dim(R)}`);
          }
        }
      }
      const p = u.join(`
`);
      switch (o.level) {
        case "debug":
        case "info":
          r.log(p);
          break;
        case "warn":
          r.warn(p);
          break;
        case "error":
          r.error(p);
          break;
        default:
          {
            const _ = o.level;
            throw new Error(`Unhandled log level: ${_}`);
          }
      }
    }
  };
}
function $ge(e) {
  th = e;
}
function zge() {
  return th;
}
function Yge(e) {
  return e.get(_i);
}
function E3(e) {
  function n(a, r) {
    const s = new Date();
    Yge(a).log(a, {
      ...r,
      timestamp: s,
      logger: e
    });
  }
  return {
    debug: (a, r, s) => {
      n(a, {
        level: "debug",
        message: r,
        context: a,
        metadata: s
      });
    },
    info: (a, r, s) => {
      n(a, {
        level: "info",
        message: r,
        context: a,
        metadata: s
      });
    },
    warn: (a, r, s) => {
      n(a, {
        level: "warn",
        message: r,
        context: a,
        metadata: s
      });
    },
    error: (a, r, s, o) => {
      n(a, {
        level: "error",
        message: r,
        context: a,
        error: s,
        metadata: o
      });
    }
  };
}
function fA(e, n) {
  return {
    log: (a, r) => {
      e.log(a, {
        ...r,
        metadata: {
          ...n,
          ...r.metadata
        }
      });
    }
  };
}
function jge(e, n, a) {
  return e.with(_i, fA(e.get(_i), {
    [n]: a
  }));
}
function Xge(e, n) {
  return e.with(_i, fA(e.get(_i), {
    ...n
  }));
}
var R3,
  S3,
  y3,
  C3,
  I3,
  th,
  A3,
  _i,
  N3,
  M3 = di({
    "logger.ts"() {
      "use strict";

      T(), wge(), R3 = 2, S3 = 6, y3 = 50, C3 = 40, I3 = 200, th = f3(), A3 = {
        log: (e, n) => th.log(e, n)
      }, _i = Rl(Symbol("loggerBackend"), A3), N3 = class {
        constructor(e) {
          this.backends = e;
        }
        log(e, n) {
          for (const a of this.backends) a.log(e, n);
        }
      };
    }
  }),
  O3 = {};
Q2(O3, {
  ACTIVE_OTEL_SPAN_ALS: () => kA,
  ChainLoggerBackend: () => N3,
  DisposableSpan: () => vA,
  INHERITABLE_SPAN_ATTRIBUTES_KEY: () => Tp,
  ROOT_SPAN_KEY: () => nh,
  ROOT_SPAN_START_MS_KEY: () => ah,
  SPAN_KEY: () => ui,
  SUPPRESS_CHILD_SPANS_KEY: () => _p,
  createContext: () => Kr,
  createContextFromRemoteSpanContext: () => Dge,
  createContextFromSpan: () => Pge,
  createContextFromSpanContext: () => bge,
  createKey: () => Rl,
  createLogger: () => E3,
  createLoggerMiddleware: () => fA,
  createPrettyTerminalLoggerBackend: () => f3,
  createSpan: () => Sl,
  describeThrownValue: () => _3,
  forceFlush: () => fge,
  getAbortReasonInfo: () => Tge,
  getActiveOtelSpan: () => Mge,
  getDefaultLoggerBackend: () => zge,
  getSpan: () => ys,
  getSpanContextData: () => Nge,
  getTracer: () => Zv,
  initializeBrowserBridge: () => kge,
  inlineSummary: () => Lge,
  isChildSpanNameSuppressed: () => d3,
  loggerKey: () => _i,
  recordCompletedSpanIfParented: () => Uge,
  reportEvent: () => po,
  run: () => Rge,
  runWithActiveOtelSpan: () => gA,
  runWithSpan: () => Oge,
  setChildSpanSuppressionPredicate: () => Cge,
  setDefaultLoggerBackend: () => $ge,
  shutdown: () => Ege,
  updateLiveSpanObserver: () => hge,
  updateSampleRate: () => vge,
  wait: () => Sge,
  withInheritableAttribute: () => Age,
  withLogAttribute: () => jge,
  withLogAttributes: () => Xge,
  withSpan: () => eh,
  withSuppressedChildSpans: () => Ige
});