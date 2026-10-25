var qXd = W({
    "abort-reason.ts"() {
      "use strict";

      I();
    }
  }),
  nzv = Wy({
    "globalThis.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e._globalThis = void 0, e._globalThis = typeof globalThis == "object" ? globalThis : global;
    }
  }),
  izv = Wy({
    "index.js"(e) {
      "use strict";

      I();
      var t = e && e.__exportStar || function (n, i) {
        for (var r in n) r !== "default" && !Object.prototype.hasOwnProperty.call(i, r) && uZr(i, n, r);
      };
      Object.defineProperty(e, "__esModule", {
        value: !0
      }), t(nzv(), e);
    }
  }),
  rzv = Wy({
    "index.js"(e) {
      "use strict";

      I();
      var t = e && e.__exportStar || function (n, i) {
        for (var r in n) r !== "default" && !Object.prototype.hasOwnProperty.call(i, r) && uZr(i, n, r);
      };
      Object.defineProperty(e, "__esModule", {
        value: !0
      }), t(izv(), e);
    }
  }),
  zXd = Wy({
    "version.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.VERSION = void 0, e.VERSION = "1.9.0";
    }
  }),
  szv = Wy({
    "semver.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.isCompatible = e._makeCompatibilityCheck = void 0;
      var t = zXd(),
        n = /^(\d+)\.(\d+)\.(\d+)(-(.+))?$/;
      function i(r) {
        const s = new Set([r]),
          o = new Set(),
          a = r.match(n);
        if (!a) return () => !1;
        const c = {
          major: +a[1],
          minor: +a[2],
          patch: +a[3],
          prerelease: a[4]
        };
        if (c.prerelease != null) return function (p) {
          return p === r;
        };
        function l(h) {
          return o.add(h), !1;
        }
        function u(h) {
          return s.add(h), !0;
        }
        return function (p) {
          if (s.has(p)) return !0;
          if (o.has(p)) return !1;
          const g = p.match(n);
          if (!g) return l(p);
          const f = {
            major: +g[1],
            minor: +g[2],
            patch: +g[3],
            prerelease: g[4]
          };
          return f.prerelease != null || c.major !== f.major ? l(p) : c.major === 0 ? c.minor === f.minor && c.patch <= f.patch ? u(p) : l(p) : c.minor <= f.minor ? u(p) : l(p);
        };
      }
      e._makeCompatibilityCheck = i, e.isCompatible = i(t.VERSION);
    }
  }),
  zjt = Wy({
    "global-utils.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.unregisterGlobal = e.getGlobal = e.registerGlobal = void 0;
      var t = rzv(),
        n = zXd(),
        i = szv(),
        r = n.VERSION.split(".")[0],
        s = Symbol.for(`opentelemetry.js.api.${r}`),
        o = t._globalThis;
      function a(u, h, p, g = !1) {
        var f;
        const v = o[s] = (f = o[s]) !== null && f !== void 0 ? f : {
          version: n.VERSION
        };
        if (!g && v[u]) {
          const b = new Error(`@opentelemetry/api: Attempted duplicate registration of API: ${u}`);
          return p.error(b.stack || b.message), !1;
        }
        if (v.version !== n.VERSION) {
          const b = new Error(`@opentelemetry/api: Registration of version v${v.version} for ${u} does not match previously registered API v${n.VERSION}`);
          return p.error(b.stack || b.message), !1;
        }
        return v[u] = h, p.debug(`@opentelemetry/api: Registered a global for ${u} v${n.VERSION}.`), !0;
      }
      e.registerGlobal = a;
      function c(u) {
        var h, p;
        const g = (h = o[s]) === null || h === void 0 ? void 0 : h.version;
        if (!(!g || !(0, i.isCompatible)(g))) return (p = o[s]) === null || p === void 0 ? void 0 : p[u];
      }
      e.getGlobal = c;
      function l(u, h) {
        h.debug(`@opentelemetry/api: Unregistering a global for ${u} v${n.VERSION}.`);
        const p = o[s];
        p && delete p[u];
      }
      e.unregisterGlobal = l;
    }
  }),
  ozv = Wy({
    "ComponentLogger.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.DiagComponentLogger = void 0;
      var t = zjt(),
        n = class {
          constructor(r) {
            this._namespace = r.namespace || "DiagComponentLogger";
          }
          debug(...r) {
            return i("debug", this._namespace, r);
          }
          error(...r) {
            return i("error", this._namespace, r);
          }
          info(...r) {
            return i("info", this._namespace, r);
          }
          warn(...r) {
            return i("warn", this._namespace, r);
          }
          verbose(...r) {
            return i("verbose", this._namespace, r);
          }
        };
      e.DiagComponentLogger = n;
      function i(r, s, o) {
        const a = (0, t.getGlobal)("diag");
        if (a) return o.unshift(s), a[r](...o);
      }
    }
  }),
  jmo = Wy({
    "types.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.DiagLogLevel = void 0;
      var t;
      (function (n) {
        n[n.NONE = 0] = "NONE", n[n.ERROR = 30] = "ERROR", n[n.WARN = 50] = "WARN", n[n.INFO = 60] = "INFO", n[n.DEBUG = 70] = "DEBUG", n[n.VERBOSE = 80] = "VERBOSE", n[n.ALL = 9999] = "ALL";
      })(t = e.DiagLogLevel || (e.DiagLogLevel = {}));
    }
  }),
  azv = Wy({
    "logLevelLogger.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.createLogLevelDiagLogger = void 0;
      var t = jmo();
      function n(i, r) {
        i < t.DiagLogLevel.NONE ? i = t.DiagLogLevel.NONE : i > t.DiagLogLevel.ALL && (i = t.DiagLogLevel.ALL), r = r || {};
        function s(o, a) {
          const c = r[o];
          return typeof c == "function" && i >= a ? c.bind(r) : function () {};
        }
        return {
          error: s("error", t.DiagLogLevel.ERROR),
          warn: s("warn", t.DiagLogLevel.WARN),
          info: s("info", t.DiagLogLevel.INFO),
          debug: s("debug", t.DiagLogLevel.DEBUG),
          verbose: s("verbose", t.DiagLogLevel.VERBOSE)
        };
      }
      e.createLogLevelDiagLogger = n;
    }
  }),
  Kjt = Wy({
    "diag.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.DiagAPI = void 0;
      var t = ozv(),
        n = azv(),
        i = jmo(),
        r = zjt(),
        s = "diag",
        o = class VXm {
          constructor() {
            function c(h) {
              return function (...p) {
                const g = (0, r.getGlobal)("diag");
                if (g) return g[h](...p);
              };
            }
            const l = this,
              u = (h, p = {
                logLevel: i.DiagLogLevel.INFO
              }) => {
                var g, f, v;
                if (h === l) {
                  const w = new Error("Cannot use diag as the logger for itself. Please use a DiagLogger implementation like ConsoleDiagLogger or a custom implementation");
                  return l.error((g = w.stack) !== null && g !== void 0 ? g : w.message), !1;
                }
                typeof p == "number" && (p = {
                  logLevel: p
                });
                const b = (0, r.getGlobal)("diag"),
                  y = (0, n.createLogLevelDiagLogger)((f = p.logLevel) !== null && f !== void 0 ? f : i.DiagLogLevel.INFO, h);
                if (b && !p.suppressOverrideMessage) {
                  const w = (v = new Error().stack) !== null && v !== void 0 ? v : "<failed to generate stacktrace>";
                  b.warn(`Current logger will be overwritten from ${w}`), y.warn(`Current logger will overwrite one already registered from ${w}`);
                }
                return (0, r.registerGlobal)("diag", y, l, !0);
              };
            l.setLogger = u, l.disable = () => {
              (0, r.unregisterGlobal)(s, l);
            }, l.createComponentLogger = h => new t.DiagComponentLogger(h), l.verbose = c("verbose"), l.debug = c("debug"), l.info = c("info"), l.warn = c("warn"), l.error = c("error");
          }
          static instance() {
            return this._instance || (this._instance = new VXm()), this._instance;
          }
        };
      e.DiagAPI = o;
    }
  }),
  czv = Wy({
    "baggage-impl.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.BaggageImpl = void 0;
      var t = class fri {
        constructor(i) {
          this._entries = i ? new Map(i) : new Map();
        }
        getEntry(i) {
          const r = this._entries.get(i);
          if (r) return Object.assign({}, r);
        }
        getAllEntries() {
          return Array.from(this._entries.entries()).map(([i, r]) => [i, r]);
        }
        setEntry(i, r) {
          const s = new fri(this._entries);
          return s._entries.set(i, r), s;
        }
        removeEntry(i) {
          const r = new fri(this._entries);
          return r._entries.delete(i), r;
        }
        removeEntries(...i) {
          const r = new fri(this._entries);
          for (const s of i) r._entries.delete(s);
          return r;
        }
        clear() {
          return new fri();
        }
      };
      e.BaggageImpl = t;
    }
  }),
  lzv = Wy({
    "symbol.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.baggageEntryMetadataSymbol = void 0, e.baggageEntryMetadataSymbol = Symbol("BaggageEntryMetadata");
    }
  }),
  KXd = Wy({
    "utils.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.baggageEntryMetadataFromString = e.createBaggage = void 0;
      var t = Kjt(),
        n = czv(),
        i = lzv(),
        r = t.DiagAPI.instance();
      function s(a = {}) {
        return new n.BaggageImpl(new Map(Object.entries(a)));
      }
      e.createBaggage = s;
      function o(a) {
        return typeof a != "string" && (r.error(`Cannot create baggage metadata from unknown type: ${typeof a}`), a = ""), {
          __TYPE__: i.baggageEntryMetadataSymbol,
          toString() {
            return a;
          }
        };
      }
      e.baggageEntryMetadataFromString = o;
    }
  }),
  hKi = Wy({
    "context.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.ROOT_CONTEXT = e.createContextKey = void 0;
      function t(i) {
        return Symbol.for(i);
      }
      e.createContextKey = t;
      var n = class DUa {
        constructor(r) {
          const s = this;
          s._currentContext = r ? new Map(r) : new Map(), s.getValue = o => s._currentContext.get(o), s.setValue = (o, a) => {
            const c = new DUa(s._currentContext);
            return c._currentContext.set(o, a), c;
          }, s.deleteValue = o => {
            const a = new DUa(s._currentContext);
            return a._currentContext.delete(o), a;
          };
        }
      };
      e.ROOT_CONTEXT = new n();
    }
  }),
  uzv = Wy({
    "consoleLogger.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.DiagConsoleLogger = void 0;
      var t = [{
          n: "error",
          c: "error"
        }, {
          n: "warn",
          c: "warn"
        }, {
          n: "info",
          c: "info"
        }, {
          n: "debug",
          c: "debug"
        }, {
          n: "verbose",
          c: "trace"
        }],
        n = class {
          constructor() {
            function i(r) {
              return function (...s) {
                if (console) {
                  let o = console[r];
                  if (typeof o != "function" && (o = console.log), typeof o == "function") return o.apply(console, s);
                }
              };
            }
            for (let r = 0; r < t.length; r++) this[t[r].n] = i(t[r].c);
          }
        };
      e.DiagConsoleLogger = n;
    }
  }),
  YXd = Wy({
    "NoopMeter.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.createNoopMeter = e.NOOP_OBSERVABLE_UP_DOWN_COUNTER_METRIC = e.NOOP_OBSERVABLE_GAUGE_METRIC = e.NOOP_OBSERVABLE_COUNTER_METRIC = e.NOOP_UP_DOWN_COUNTER_METRIC = e.NOOP_HISTOGRAM_METRIC = e.NOOP_GAUGE_METRIC = e.NOOP_COUNTER_METRIC = e.NOOP_METER = e.NoopObservableUpDownCounterMetric = e.NoopObservableGaugeMetric = e.NoopObservableCounterMetric = e.NoopObservableMetric = e.NoopHistogramMetric = e.NoopGaugeMetric = e.NoopUpDownCounterMetric = e.NoopCounterMetric = e.NoopMetric = e.NoopMeter = void 0;
      var t = class {
        constructor() {}
        createGauge(p, g) {
          return e.NOOP_GAUGE_METRIC;
        }
        createHistogram(p, g) {
          return e.NOOP_HISTOGRAM_METRIC;
        }
        createCounter(p, g) {
          return e.NOOP_COUNTER_METRIC;
        }
        createUpDownCounter(p, g) {
          return e.NOOP_UP_DOWN_COUNTER_METRIC;
        }
        createObservableGauge(p, g) {
          return e.NOOP_OBSERVABLE_GAUGE_METRIC;
        }
        createObservableCounter(p, g) {
          return e.NOOP_OBSERVABLE_COUNTER_METRIC;
        }
        createObservableUpDownCounter(p, g) {
          return e.NOOP_OBSERVABLE_UP_DOWN_COUNTER_METRIC;
        }
        addBatchObservableCallback(p, g) {}
        removeBatchObservableCallback(p) {}
      };
      e.NoopMeter = t;
      var n = class {};
      e.NoopMetric = n;
      var i = class extends n {
        add(p, g) {}
      };
      e.NoopCounterMetric = i;
      var r = class extends n {
        add(p, g) {}
      };
      e.NoopUpDownCounterMetric = r;
      var s = class extends n {
        record(p, g) {}
      };
      e.NoopGaugeMetric = s;
      var o = class extends n {
        record(p, g) {}
      };
      e.NoopHistogramMetric = o;
      var a = class {
        addCallback(p) {}
        removeCallback(p) {}
      };
      e.NoopObservableMetric = a;
      var c = class extends a {};
      e.NoopObservableCounterMetric = c;
      var l = class extends a {};
      e.NoopObservableGaugeMetric = l;
      var u = class extends a {};
      e.NoopObservableUpDownCounterMetric = u, e.NOOP_METER = new t(), e.NOOP_COUNTER_METRIC = new i(), e.NOOP_GAUGE_METRIC = new s(), e.NOOP_HISTOGRAM_METRIC = new o(), e.NOOP_UP_DOWN_COUNTER_METRIC = new r(), e.NOOP_OBSERVABLE_COUNTER_METRIC = new c(), e.NOOP_OBSERVABLE_GAUGE_METRIC = new l(), e.NOOP_OBSERVABLE_UP_DOWN_COUNTER_METRIC = new u();
      function h() {
        return e.NOOP_METER;
      }
      e.createNoopMeter = h;
    }
  }),
  dzv = Wy({
    "Metric.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.ValueType = void 0;
      var t;
      (function (n) {
        n[n.INT = 0] = "INT", n[n.DOUBLE = 1] = "DOUBLE";
      })(t = e.ValueType || (e.ValueType = {}));
    }
  }),
  XXd = Wy({
    "TextMapPropagator.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.defaultTextMapSetter = e.defaultTextMapGetter = void 0, e.defaultTextMapGetter = {
        get(t, n) {
          if (t != null) return t[n];
        },
        keys(t) {
          return t == null ? [] : Object.keys(t);
        }
      }, e.defaultTextMapSetter = {
        set(t, n, i) {
          t != null && (t[n] = i);
        }
      };
    }
  }),
  hzv = Wy({
    "NoopContextManager.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.NoopContextManager = void 0;
      var t = hKi(),
        n = class {
          active() {
            return t.ROOT_CONTEXT;
          }
          with(i, r, s, ...o) {
            return r.call(s, ...o);
          }
          bind(i, r) {
            return r;
          }
          enable() {
            return this;
          }
          disable() {
            return this;
          }
        };
      e.NoopContextManager = n;
    }
  }),
  pKi = Wy({
    "context.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.ContextAPI = void 0;
      var t = hzv(),
        n = zjt(),
        i = Kjt(),
        r = "context",
        s = new t.NoopContextManager(),
        o = class qXm {
          constructor() {}
          static getInstance() {
            return this._instance || (this._instance = new qXm()), this._instance;
          }
          setGlobalContextManager(c) {
            return (0, n.registerGlobal)(r, c, i.DiagAPI.instance());
          }
          active() {
            return this._getContextManager().active();
          }
          with(c, l, u, ...h) {
            return this._getContextManager().with(c, l, u, ...h);
          }
          bind(c, l) {
            return this._getContextManager().bind(c, l);
          }
          _getContextManager() {
            return (0, n.getGlobal)(r) || s;
          }
          disable() {
            this._getContextManager().disable(), (0, n.unregisterGlobal)(r, i.DiagAPI.instance());
          }
        };
      e.ContextAPI = o;
    }
  }),
  ZXd = Wy({
    "trace_flags.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.TraceFlags = void 0;
      var t;
      (function (n) {
        n[n.NONE = 0] = "NONE", n[n.SAMPLED = 1] = "SAMPLED";
      })(t = e.TraceFlags || (e.TraceFlags = {}));
    }
  }),
  Vmo = Wy({
    "invalid-span-constants.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.INVALID_SPAN_CONTEXT = e.INVALID_TRACEID = e.INVALID_SPANID = void 0;
      var t = ZXd();
      e.INVALID_SPANID = "0000000000000000", e.INVALID_TRACEID = "00000000000000000000000000000000", e.INVALID_SPAN_CONTEXT = {
        traceId: e.INVALID_TRACEID,
        spanId: e.INVALID_SPANID,
        traceFlags: t.TraceFlags.NONE
      };
    }
  }),
  qmo = Wy({
    "NonRecordingSpan.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.NonRecordingSpan = void 0;
      var t = Vmo(),
        n = class {
          constructor(i = t.INVALID_SPAN_CONTEXT) {
            this._spanContext = i;
          }
          spanContext() {
            return this._spanContext;
          }
          setAttribute(i, r) {
            return this;
          }
          setAttributes(i) {
            return this;
          }
          addEvent(i, r) {
            return this;
          }
          addLink(i) {
            return this;
          }
          addLinks(i) {
            return this;
          }
          setStatus(i) {
            return this;
          }
          updateName(i) {
            return this;
          }
          end(i) {}
          isRecording() {
            return !1;
          }
          recordException(i, r) {}
        };
      e.NonRecordingSpan = n;
    }
  }),
  QXd = Wy({
    "context-utils.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.getSpanContext = e.setSpanContext = e.deleteSpan = e.setSpan = e.getActiveSpan = e.getSpan = void 0;
      var t = hKi(),
        n = qmo(),
        i = pKi(),
        r = (0, t.createContextKey)("OpenTelemetry Context Key SPAN");
      function s(h) {
        return h.getValue(r) || void 0;
      }
      e.getSpan = s;
      function o() {
        return s(i.ContextAPI.getInstance().active());
      }
      e.getActiveSpan = o;
      function a(h, p) {
        return h.setValue(r, p);
      }
      e.setSpan = a;
      function c(h) {
        return h.deleteValue(r);
      }
      e.deleteSpan = c;
      function l(h, p) {
        return a(h, new n.NonRecordingSpan(p));
      }
      e.setSpanContext = l;
      function u(h) {
        var p;
        return (p = s(h)) === null || p === void 0 ? void 0 : p.spanContext();
      }
      e.getSpanContext = u;
    }
  }),
  zmo = Wy({
    "spancontext-utils.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.wrapSpanContext = e.isSpanContextValid = e.isValidSpanId = e.isValidTraceId = void 0;
      var t = Vmo(),
        n = qmo(),
        i = /^([0-9a-f]{32})$/i,
        r = /^[0-9a-f]{16}$/i;
      function s(l) {
        return i.test(l) && l !== t.INVALID_TRACEID;
      }
      e.isValidTraceId = s;
      function o(l) {
        return r.test(l) && l !== t.INVALID_SPANID;
      }
      e.isValidSpanId = o;
      function a(l) {
        return s(l.traceId) && o(l.spanId);
      }
      e.isSpanContextValid = a;
      function c(l) {
        return new n.NonRecordingSpan(l);
      }
      e.wrapSpanContext = c;
    }
  }),
  JXd = Wy({
    "NoopTracer.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.NoopTracer = void 0;
      var t = pKi(),
        n = QXd(),
        i = qmo(),
        r = zmo(),
        s = t.ContextAPI.getInstance(),
        o = class {
          startSpan(c, l, u = s.active()) {
            if (!!l?.root) return new i.NonRecordingSpan();
            const p = u && (0, n.getSpanContext)(u);
            return a(p) && (0, r.isSpanContextValid)(p) ? new i.NonRecordingSpan(p) : new i.NonRecordingSpan();
          }
          startActiveSpan(c, l, u, h) {
            let p, g, f;
            if (arguments.length < 2) return;
            arguments.length === 2 ? f = l : arguments.length === 3 ? (p = l, f = u) : (p = l, g = u, f = h);
            const v = g ?? s.active(),
              b = this.startSpan(c, p, v),
              y = (0, n.setSpan)(v, b);
            return s.with(y, f, void 0, b);
          }
        };
      e.NoopTracer = o;
      function a(c) {
        return typeof c == "object" && typeof c.spanId == "string" && typeof c.traceId == "string" && typeof c.traceFlags == "number";
      }
    }
  }),
  eZd = Wy({
    "ProxyTracer.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.ProxyTracer = void 0;
      var t = JXd(),
        n = new t.NoopTracer(),
        i = class {
          constructor(r, s, o, a) {
            this._provider = r, this.name = s, this.version = o, this.options = a;
          }
          startSpan(r, s, o) {
            return this._getTracer().startSpan(r, s, o);
          }
          startActiveSpan(r, s, o, a) {
            const c = this._getTracer();
            return Reflect.apply(c.startActiveSpan, c, arguments);
          }
          _getTracer() {
            if (this._delegate) return this._delegate;
            const r = this._provider.getDelegateTracer(this.name, this.version, this.options);
            return r ? (this._delegate = r, this._delegate) : n;
          }
        };
      e.ProxyTracer = i;
    }
  }),
  pzv = Wy({
    "NoopTracerProvider.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.NoopTracerProvider = void 0;
      var t = JXd(),
        n = class {
          getTracer(i, r, s) {
            return new t.NoopTracer();
          }
        };
      e.NoopTracerProvider = n;
    }
  }),
  tZd = Wy({
    "ProxyTracerProvider.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.ProxyTracerProvider = void 0;
      var t = eZd(),
        n = pzv(),
        i = new n.NoopTracerProvider(),
        r = class {
          getTracer(s, o, a) {
            var c;
            return (c = this.getDelegateTracer(s, o, a)) !== null && c !== void 0 ? c : new t.ProxyTracer(this, s, o, a);
          }
          getDelegate() {
            var s;
            return (s = this._delegate) !== null && s !== void 0 ? s : i;
          }
          setDelegate(s) {
            this._delegate = s;
          }
          getDelegateTracer(s, o, a) {
            var c;
            return (c = this._delegate) === null || c === void 0 ? void 0 : c.getTracer(s, o, a);
          }
        };
      e.ProxyTracerProvider = r;
    }
  }),
  mzv = Wy({
    "SamplingResult.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.SamplingDecision = void 0;
      var t;
      (function (n) {
        n[n.NOT_RECORD = 0] = "NOT_RECORD", n[n.RECORD = 1] = "RECORD", n[n.RECORD_AND_SAMPLED = 2] = "RECORD_AND_SAMPLED";
      })(t = e.SamplingDecision || (e.SamplingDecision = {}));
    }
  }),
  gzv = Wy({
    "span_kind.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.SpanKind = void 0;
      var t;
      (function (n) {
        n[n.INTERNAL = 0] = "INTERNAL", n[n.SERVER = 1] = "SERVER", n[n.CLIENT = 2] = "CLIENT", n[n.PRODUCER = 3] = "PRODUCER", n[n.CONSUMER = 4] = "CONSUMER";
      })(t = e.SpanKind || (e.SpanKind = {}));
    }
  }),
  fzv = Wy({
    "status.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.SpanStatusCode = void 0;
      var t;
      (function (n) {
        n[n.UNSET = 0] = "UNSET", n[n.OK = 1] = "OK", n[n.ERROR = 2] = "ERROR";
      })(t = e.SpanStatusCode || (e.SpanStatusCode = {}));
    }
  }),
  vzv = Wy({
    "tracestate-validators.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.validateValue = e.validateKey = void 0;
      var t = "[_0-9a-z-*/]",
        n = `[a-z]${t}{0,255}`,
        i = `[a-z0-9]${t}{0,240}@[a-z]${t}{0,13}`,
        r = new RegExp(`^(?:${n}|${i})$`),
        s = /^[ -~]{0,255}[!-~]$/,
        o = /,|=/;
      function a(l) {
        return r.test(l);
      }
      e.validateKey = a;
      function c(l) {
        return s.test(l) && !o.test(l);
      }
      e.validateValue = c;
    }
  }),
  _zv = Wy({
    "tracestate-impl.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.TraceStateImpl = void 0;
      var t = vzv(),
        n = 32,
        i = 512,
        r = ",",
        s = "=",
        o = class zXm {
          constructor(c) {
            this._internalState = new Map(), c && this._parse(c);
          }
          set(c, l) {
            const u = this._clone();
            return u._internalState.has(c) && u._internalState.delete(c), u._internalState.set(c, l), u;
          }
          unset(c) {
            const l = this._clone();
            return l._internalState.delete(c), l;
          }
          get(c) {
            return this._internalState.get(c);
          }
          serialize() {
            return this._keys().reduce((c, l) => (c.push(l + s + this.get(l)), c), []).join(r);
          }
          _parse(c) {
            c.length > i || (this._internalState = c.split(r).reverse().reduce((l, u) => {
              const h = u.trim(),
                p = h.indexOf(s);
              if (p !== -1) {
                const g = h.slice(0, p),
                  f = h.slice(p + 1, u.length);
                (0, t.validateKey)(g) && (0, t.validateValue)(f) && l.set(g, f);
              }
              return l;
            }, new Map()), this._internalState.size > n && (this._internalState = new Map(Array.from(this._internalState.entries()).reverse().slice(0, n))));
          }
          _keys() {
            return Array.from(this._internalState.keys()).reverse();
          }
          _clone() {
            const c = new zXm();
            return c._internalState = new Map(this._internalState), c;
          }
        };
      e.TraceStateImpl = o;
    }
  }),
  bzv = Wy({
    "utils.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.createTraceState = void 0;
      var t = _zv();
      function n(i) {
        return new t.TraceStateImpl(i);
      }
      e.createTraceState = n;
    }
  }),
  yzv = Wy({
    "context-api.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.context = void 0;
      var t = pKi();
      e.context = t.ContextAPI.getInstance();
    }
  }),
  Szv = Wy({
    "diag-api.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.diag = void 0;
      var t = Kjt();
      e.diag = t.DiagAPI.instance();
    }
  }),
  kzv = Wy({
    "NoopMeterProvider.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.NOOP_METER_PROVIDER = e.NoopMeterProvider = void 0;
      var t = YXd(),
        n = class {
          getMeter(i, r, s) {
            return t.NOOP_METER;
          }
        };
      e.NoopMeterProvider = n, e.NOOP_METER_PROVIDER = new n();
    }
  }),
  wzv = Wy({
    "metrics.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.MetricsAPI = void 0;
      var t = kzv(),
        n = zjt(),
        i = Kjt(),
        r = "metrics",
        s = class KXm {
          constructor() {}
          static getInstance() {
            return this._instance || (this._instance = new KXm()), this._instance;
          }
          setGlobalMeterProvider(a) {
            return (0, n.registerGlobal)(r, a, i.DiagAPI.instance());
          }
          getMeterProvider() {
            return (0, n.getGlobal)(r) || t.NOOP_METER_PROVIDER;
          }
          getMeter(a, c, l) {
            return this.getMeterProvider().getMeter(a, c, l);
          }
          disable() {
            (0, n.unregisterGlobal)(r, i.DiagAPI.instance());
          }
        };
      e.MetricsAPI = s;
    }
  }),
  Czv = Wy({
    "metrics-api.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.metrics = void 0;
      var t = wzv();
      e.metrics = t.MetricsAPI.getInstance();
    }
  }),
  Tzv = Wy({
    "NoopTextMapPropagator.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.NoopTextMapPropagator = void 0;
      var t = class {
        inject(n, i) {}
        extract(n, i) {
          return n;
        }
        fields() {
          return [];
        }
      };
      e.NoopTextMapPropagator = t;
    }
  }),
  Ezv = Wy({
    "context-helpers.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.deleteBaggage = e.setBaggage = e.getActiveBaggage = e.getBaggage = void 0;
      var t = pKi(),
        n = hKi(),
        i = (0, n.createContextKey)("OpenTelemetry Baggage Key");
      function r(c) {
        return c.getValue(i) || void 0;
      }
      e.getBaggage = r;
      function s() {
        return r(t.ContextAPI.getInstance().active());
      }
      e.getActiveBaggage = s;
      function o(c, l) {
        return c.setValue(i, l);
      }
      e.setBaggage = o;
      function a(c) {
        return c.deleteValue(i);
      }
      e.deleteBaggage = a;
    }
  }),
  Izv = Wy({
    "propagation.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.PropagationAPI = void 0;
      var t = zjt(),
        n = Tzv(),
        i = XXd(),
        r = Ezv(),
        s = KXd(),
        o = Kjt(),
        a = "propagation",
        c = new n.NoopTextMapPropagator(),
        l = class YXm {
          constructor() {
            this.createBaggage = s.createBaggage, this.getBaggage = r.getBaggage, this.getActiveBaggage = r.getActiveBaggage, this.setBaggage = r.setBaggage, this.deleteBaggage = r.deleteBaggage;
          }
          static getInstance() {
            return this._instance || (this._instance = new YXm()), this._instance;
          }
          setGlobalPropagator(h) {
            return (0, t.registerGlobal)(a, h, o.DiagAPI.instance());
          }
          inject(h, p, g = i.defaultTextMapSetter) {
            return this._getGlobalPropagator().inject(h, p, g);
          }
          extract(h, p, g = i.defaultTextMapGetter) {
            return this._getGlobalPropagator().extract(h, p, g);
          }
          fields() {
            return this._getGlobalPropagator().fields();
          }
          disable() {
            (0, t.unregisterGlobal)(a, o.DiagAPI.instance());
          }
          _getGlobalPropagator() {
            return (0, t.getGlobal)(a) || c;
          }
        };
      e.PropagationAPI = l;
    }
  }),
  xzv = Wy({
    "propagation-api.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.propagation = void 0;
      var t = Izv();
      e.propagation = t.PropagationAPI.getInstance();
    }
  }),
  Azv = Wy({
    "trace.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.TraceAPI = void 0;
      var t = zjt(),
        n = tZd(),
        i = zmo(),
        r = QXd(),
        s = Kjt(),
        o = "trace",
        a = class XXm {
          constructor() {
            this._proxyTracerProvider = new n.ProxyTracerProvider(), this.wrapSpanContext = i.wrapSpanContext, this.isSpanContextValid = i.isSpanContextValid, this.deleteSpan = r.deleteSpan, this.getSpan = r.getSpan, this.getActiveSpan = r.getActiveSpan, this.getSpanContext = r.getSpanContext, this.setSpan = r.setSpan, this.setSpanContext = r.setSpanContext;
          }
          static getInstance() {
            return this._instance || (this._instance = new XXm()), this._instance;
          }
          setGlobalTracerProvider(l) {
            const u = (0, t.registerGlobal)(o, this._proxyTracerProvider, s.DiagAPI.instance());
            return u && this._proxyTracerProvider.setDelegate(l), u;
          }
          getTracerProvider() {
            return (0, t.getGlobal)(o) || this._proxyTracerProvider;
          }
          getTracer(l, u) {
            return this.getTracerProvider().getTracer(l, u);
          }
          disable() {
            (0, t.unregisterGlobal)(o, s.DiagAPI.instance()), this._proxyTracerProvider = new n.ProxyTracerProvider();
          }
        };
      e.TraceAPI = a;
    }
  }),
  Rzv = Wy({
    "trace-api.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.trace = void 0;
      var t = Azv();
      e.trace = t.TraceAPI.getInstance();
    }
  }),
  Kmo = Wy({
    "index.js"(e) {
      "use strict";

      I(), Object.defineProperty(e, "__esModule", {
        value: !0
      }), e.trace = e.propagation = e.metrics = e.diag = e.context = e.INVALID_SPAN_CONTEXT = e.INVALID_TRACEID = e.INVALID_SPANID = e.isValidSpanId = e.isValidTraceId = e.isSpanContextValid = e.createTraceState = e.TraceFlags = e.SpanStatusCode = e.SpanKind = e.SamplingDecision = e.ProxyTracerProvider = e.ProxyTracer = e.defaultTextMapSetter = e.defaultTextMapGetter = e.ValueType = e.createNoopMeter = e.DiagLogLevel = e.DiagConsoleLogger = e.ROOT_CONTEXT = e.createContextKey = e.baggageEntryMetadataFromString = void 0;
      var t = KXd();
      Object.defineProperty(e, "baggageEntryMetadataFromString", {
        enumerable: !0,
        get: function () {
          return t.baggageEntryMetadataFromString;
        }
      });
      var n = hKi();
      Object.defineProperty(e, "createContextKey", {
        enumerable: !0,
        get: function () {
          return n.createContextKey;
        }
      }), Object.defineProperty(e, "ROOT_CONTEXT", {
        enumerable: !0,
        get: function () {
          return n.ROOT_CONTEXT;
        }
      });
      var i = uzv();
      Object.defineProperty(e, "DiagConsoleLogger", {
        enumerable: !0,
        get: function () {
          return i.DiagConsoleLogger;
        }
      });
      var r = jmo();
      Object.defineProperty(e, "DiagLogLevel", {
        enumerable: !0,
        get: function () {
          return r.DiagLogLevel;
        }
      });
      var s = YXd();
      Object.defineProperty(e, "createNoopMeter", {
        enumerable: !0,
        get: function () {
          return s.createNoopMeter;
        }
      });
      var o = dzv();
      Object.defineProperty(e, "ValueType", {
        enumerable: !0,
        get: function () {
          return o.ValueType;
        }
      });
      var a = XXd();
      Object.defineProperty(e, "defaultTextMapGetter", {
        enumerable: !0,
        get: function () {
          return a.defaultTextMapGetter;
        }
      }), Object.defineProperty(e, "defaultTextMapSetter", {
        enumerable: !0,
        get: function () {
          return a.defaultTextMapSetter;
        }
      });
      var c = eZd();
      Object.defineProperty(e, "ProxyTracer", {
        enumerable: !0,
        get: function () {
          return c.ProxyTracer;
        }
      });
      var l = tZd();
      Object.defineProperty(e, "ProxyTracerProvider", {
        enumerable: !0,
        get: function () {
          return l.ProxyTracerProvider;
        }
      });
      var u = mzv();
      Object.defineProperty(e, "SamplingDecision", {
        enumerable: !0,
        get: function () {
          return u.SamplingDecision;
        }
      });
      var h = gzv();
      Object.defineProperty(e, "SpanKind", {
        enumerable: !0,
        get: function () {
          return h.SpanKind;
        }
      });
      var p = fzv();
      Object.defineProperty(e, "SpanStatusCode", {
        enumerable: !0,
        get: function () {
          return p.SpanStatusCode;
        }
      });
      var g = ZXd();
      Object.defineProperty(e, "TraceFlags", {
        enumerable: !0,
        get: function () {
          return g.TraceFlags;
        }
      });
      var f = bzv();
      Object.defineProperty(e, "createTraceState", {
        enumerable: !0,
        get: function () {
          return f.createTraceState;
        }
      });
      var v = zmo();
      Object.defineProperty(e, "isSpanContextValid", {
        enumerable: !0,
        get: function () {
          return v.isSpanContextValid;
        }
      }), Object.defineProperty(e, "isValidTraceId", {
        enumerable: !0,
        get: function () {
          return v.isValidTraceId;
        }
      }), Object.defineProperty(e, "isValidSpanId", {
        enumerable: !0,
        get: function () {
          return v.isValidSpanId;
        }
      });
      var b = Vmo();
      Object.defineProperty(e, "INVALID_SPANID", {
        enumerable: !0,
        get: function () {
          return b.INVALID_SPANID;
        }
      }), Object.defineProperty(e, "INVALID_TRACEID", {
        enumerable: !0,
        get: function () {
          return b.INVALID_TRACEID;
        }
      }), Object.defineProperty(e, "INVALID_SPAN_CONTEXT", {
        enumerable: !0,
        get: function () {
          return b.INVALID_SPAN_CONTEXT;
        }
      });
      var y = yzv();
      Object.defineProperty(e, "context", {
        enumerable: !0,
        get: function () {
          return y.context;
        }
      });
      var w = Szv();
      Object.defineProperty(e, "diag", {
        enumerable: !0,
        get: function () {
          return w.diag;
        }
      });
      var E = Czv();
      Object.defineProperty(e, "metrics", {
        enumerable: !0,
        get: function () {
          return E.metrics;
        }
      });
      var x = xzv();
      Object.defineProperty(e, "propagation", {
        enumerable: !0,
        get: function () {
          return x.propagation;
        }
      });
      var A = Rzv();
      Object.defineProperty(e, "trace", {
        enumerable: !0,
        get: function () {
          return A.trace;
        }
      }), e.default = {
        context: y.context,
        diag: w.diag,
        metrics: E.metrics,
        propagation: x.propagation,
        trace: A.trace
      };
    }
  });