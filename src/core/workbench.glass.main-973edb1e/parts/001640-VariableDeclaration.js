var CVm = L({
    "abort-reason.ts"() {
      "use strict";

      E();
    }
  }),
  iCk = w0({
    "globalThis.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t._globalThis = void 0, t._globalThis = typeof globalThis == "object" ? globalThis : global;
    }
  }),
  rCk = w0({
    "index.js"(t) {
      "use strict";

      E();
      var e = t && t.__exportStar || function (n, i) {
        for (var r in n) r !== "default" && !Object.prototype.hasOwnProperty.call(i, r) && eAo(i, n, r);
      };
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), e(iCk(), t);
    }
  }),
  sCk = w0({
    "index.js"(t) {
      "use strict";

      E();
      var e = t && t.__exportStar || function (n, i) {
        for (var r in n) r !== "default" && !Object.prototype.hasOwnProperty.call(i, r) && eAo(i, n, r);
      };
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), e(rCk(), t);
    }
  }),
  TVm = w0({
    "version.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.VERSION = void 0, t.VERSION = "1.9.0";
    }
  }),
  oCk = w0({
    "semver.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.isCompatible = t._makeCompatibilityCheck = void 0;
      var e = TVm(),
        n = /^(\d+)\.(\d+)\.(\d+)(-(.+))?$/;
      function i(r) {
        const s = new Set([r]),
          o = new Set(),
          a = r.match(n);
        if (!a) return () => !1;
        const l = {
          major: +a[1],
          minor: +a[2],
          patch: +a[3],
          prerelease: a[4]
        };
        if (l.prerelease != null) return function (h) {
          return h === r;
        };
        function c(d) {
          return o.add(d), !1;
        }
        function u(d) {
          return s.add(d), !0;
        }
        return function (h) {
          if (s.has(h)) return !0;
          if (o.has(h)) return !1;
          const p = h.match(n);
          if (!p) return c(h);
          const f = {
            major: +p[1],
            minor: +p[2],
            patch: +p[3],
            prerelease: p[4]
          };
          return f.prerelease != null || l.major !== f.major ? c(h) : l.major === 0 ? l.minor === f.minor && l.patch <= f.patch ? u(h) : c(h) : l.minor <= f.minor ? u(h) : c(h);
        };
      }
      t._makeCompatibilityCheck = i, t.isCompatible = i(e.VERSION);
    }
  }),
  YIn = w0({
    "global-utils.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.unregisterGlobal = t.getGlobal = t.registerGlobal = void 0;
      var e = sCk(),
        n = TVm(),
        i = oCk(),
        r = n.VERSION.split(".")[0],
        s = Symbol.for(`opentelemetry.js.api.${r}`),
        o = e._globalThis;
      function a(u, d, h, p = !1) {
        var f;
        const g = o[s] = (f = o[s]) !== null && f !== void 0 ? f : {
          version: n.VERSION
        };
        if (!p && g[u]) {
          const _ = new Error(`@opentelemetry/api: Attempted duplicate registration of API: ${u}`);
          return h.error(_.stack || _.message), !1;
        }
        if (g.version !== n.VERSION) {
          const _ = new Error(`@opentelemetry/api: Registration of version v${g.version} for ${u} does not match previously registered API v${n.VERSION}`);
          return h.error(_.stack || _.message), !1;
        }
        return g[u] = d, h.debug(`@opentelemetry/api: Registered a global for ${u} v${n.VERSION}.`), !0;
      }
      t.registerGlobal = a;
      function l(u) {
        var d, h;
        const p = (d = o[s]) === null || d === void 0 ? void 0 : d.version;
        if (!(!p || !(0, i.isCompatible)(p))) return (h = o[s]) === null || h === void 0 ? void 0 : h[u];
      }
      t.getGlobal = l;
      function c(u, d) {
        d.debug(`@opentelemetry/api: Unregistering a global for ${u} v${n.VERSION}.`);
        const h = o[s];
        h && delete h[u];
      }
      t.unregisterGlobal = c;
    }
  }),
  aCk = w0({
    "ComponentLogger.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.DiagComponentLogger = void 0;
      var e = YIn(),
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
      t.DiagComponentLogger = n;
      function i(r, s, o) {
        const a = (0, e.getGlobal)("diag");
        if (a) return o.unshift(s), a[r](...o);
      }
    }
  }),
  ZQa = w0({
    "types.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.DiagLogLevel = void 0;
      var e;
      (function (n) {
        n[n.NONE = 0] = "NONE", n[n.ERROR = 30] = "ERROR", n[n.WARN = 50] = "WARN", n[n.INFO = 60] = "INFO", n[n.DEBUG = 70] = "DEBUG", n[n.VERBOSE = 80] = "VERBOSE", n[n.ALL = 9999] = "ALL";
      })(e = t.DiagLogLevel || (t.DiagLogLevel = {}));
    }
  }),
  lCk = w0({
    "logLevelLogger.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.createLogLevelDiagLogger = void 0;
      var e = ZQa();
      function n(i, r) {
        i < e.DiagLogLevel.NONE ? i = e.DiagLogLevel.NONE : i > e.DiagLogLevel.ALL && (i = e.DiagLogLevel.ALL), r = r || {};
        function s(o, a) {
          const l = r[o];
          return typeof l == "function" && i >= a ? l.bind(r) : function () {};
        }
        return {
          error: s("error", e.DiagLogLevel.ERROR),
          warn: s("warn", e.DiagLogLevel.WARN),
          info: s("info", e.DiagLogLevel.INFO),
          debug: s("debug", e.DiagLogLevel.DEBUG),
          verbose: s("verbose", e.DiagLogLevel.VERBOSE)
        };
      }
      t.createLogLevelDiagLogger = n;
    }
  }),
  XIn = w0({
    "diag.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.DiagAPI = void 0;
      var e = aCk(),
        n = lCk(),
        i = ZQa(),
        r = YIn(),
        s = "diag",
        o = class bdy {
          constructor() {
            function l(d) {
              return function (...h) {
                const p = (0, r.getGlobal)("diag");
                if (p) return p[d](...h);
              };
            }
            const c = this,
              u = (d, h = {
                logLevel: i.DiagLogLevel.INFO
              }) => {
                var p, f, g;
                if (d === c) {
                  const y = new Error("Cannot use diag as the logger for itself. Please use a DiagLogger implementation like ConsoleDiagLogger or a custom implementation");
                  return c.error((p = y.stack) !== null && p !== void 0 ? p : y.message), !1;
                }
                typeof h == "number" && (h = {
                  logLevel: h
                });
                const _ = (0, r.getGlobal)("diag"),
                  b = (0, n.createLogLevelDiagLogger)((f = h.logLevel) !== null && f !== void 0 ? f : i.DiagLogLevel.INFO, d);
                if (_ && !h.suppressOverrideMessage) {
                  const y = (g = new Error().stack) !== null && g !== void 0 ? g : "<failed to generate stacktrace>";
                  _.warn(`Current logger will be overwritten from ${y}`), b.warn(`Current logger will overwrite one already registered from ${y}`);
                }
                return (0, r.registerGlobal)("diag", b, c, !0);
              };
            c.setLogger = u, c.disable = () => {
              (0, r.unregisterGlobal)(s, c);
            }, c.createComponentLogger = d => new e.DiagComponentLogger(d), c.verbose = l("verbose"), c.debug = l("debug"), c.info = l("info"), c.warn = l("warn"), c.error = l("error");
          }
          static instance() {
            return this._instance || (this._instance = new bdy()), this._instance;
          }
        };
      t.DiagAPI = o;
    }
  }),
  cCk = w0({
    "baggage-impl.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.BaggageImpl = void 0;
      var e = class Fir {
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
          const s = new Fir(this._entries);
          return s._entries.set(i, r), s;
        }
        removeEntry(i) {
          const r = new Fir(this._entries);
          return r._entries.delete(i), r;
        }
        removeEntries(...i) {
          const r = new Fir(this._entries);
          for (const s of i) r._entries.delete(s);
          return r;
        }
        clear() {
          return new Fir();
        }
      };
      t.BaggageImpl = e;
    }
  }),
  uCk = w0({
    "symbol.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.baggageEntryMetadataSymbol = void 0, t.baggageEntryMetadataSymbol = Symbol("BaggageEntryMetadata");
    }
  }),
  EVm = w0({
    "utils.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.baggageEntryMetadataFromString = t.createBaggage = void 0;
      var e = XIn(),
        n = cCk(),
        i = uCk(),
        r = e.DiagAPI.instance();
      function s(a = {}) {
        return new n.BaggageImpl(new Map(Object.entries(a)));
      }
      t.createBaggage = s;
      function o(a) {
        return typeof a != "string" && (r.error(`Cannot create baggage metadata from unknown type: ${typeof a}`), a = ""), {
          __TYPE__: i.baggageEntryMetadataSymbol,
          toString() {
            return a;
          }
        };
      }
      t.baggageEntryMetadataFromString = o;
    }
  }),
  Kts = w0({
    "context.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.ROOT_CONTEXT = t.createContextKey = void 0;
      function e(i) {
        return Symbol.for(i);
      }
      t.createContextKey = e;
      var n = class wvu {
        constructor(r) {
          const s = this;
          s._currentContext = r ? new Map(r) : new Map(), s.getValue = o => s._currentContext.get(o), s.setValue = (o, a) => {
            const l = new wvu(s._currentContext);
            return l._currentContext.set(o, a), l;
          }, s.deleteValue = o => {
            const a = new wvu(s._currentContext);
            return a._currentContext.delete(o), a;
          };
        }
      };
      t.ROOT_CONTEXT = new n();
    }
  }),
  dCk = w0({
    "consoleLogger.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.DiagConsoleLogger = void 0;
      var e = [{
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
            for (let r = 0; r < e.length; r++) this[e[r].n] = i(e[r].c);
          }
        };
      t.DiagConsoleLogger = n;
    }
  }),
  IVm = w0({
    "NoopMeter.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.createNoopMeter = t.NOOP_OBSERVABLE_UP_DOWN_COUNTER_METRIC = t.NOOP_OBSERVABLE_GAUGE_METRIC = t.NOOP_OBSERVABLE_COUNTER_METRIC = t.NOOP_UP_DOWN_COUNTER_METRIC = t.NOOP_HISTOGRAM_METRIC = t.NOOP_GAUGE_METRIC = t.NOOP_COUNTER_METRIC = t.NOOP_METER = t.NoopObservableUpDownCounterMetric = t.NoopObservableGaugeMetric = t.NoopObservableCounterMetric = t.NoopObservableMetric = t.NoopHistogramMetric = t.NoopGaugeMetric = t.NoopUpDownCounterMetric = t.NoopCounterMetric = t.NoopMetric = t.NoopMeter = void 0;
      var e = class {
        constructor() {}
        createGauge(h, p) {
          return t.NOOP_GAUGE_METRIC;
        }
        createHistogram(h, p) {
          return t.NOOP_HISTOGRAM_METRIC;
        }
        createCounter(h, p) {
          return t.NOOP_COUNTER_METRIC;
        }
        createUpDownCounter(h, p) {
          return t.NOOP_UP_DOWN_COUNTER_METRIC;
        }
        createObservableGauge(h, p) {
          return t.NOOP_OBSERVABLE_GAUGE_METRIC;
        }
        createObservableCounter(h, p) {
          return t.NOOP_OBSERVABLE_COUNTER_METRIC;
        }
        createObservableUpDownCounter(h, p) {
          return t.NOOP_OBSERVABLE_UP_DOWN_COUNTER_METRIC;
        }
        addBatchObservableCallback(h, p) {}
        removeBatchObservableCallback(h) {}
      };
      t.NoopMeter = e;
      var n = class {};
      t.NoopMetric = n;
      var i = class extends n {
        add(h, p) {}
      };
      t.NoopCounterMetric = i;
      var r = class extends n {
        add(h, p) {}
      };
      t.NoopUpDownCounterMetric = r;
      var s = class extends n {
        record(h, p) {}
      };
      t.NoopGaugeMetric = s;
      var o = class extends n {
        record(h, p) {}
      };
      t.NoopHistogramMetric = o;
      var a = class {
        addCallback(h) {}
        removeCallback(h) {}
      };
      t.NoopObservableMetric = a;
      var l = class extends a {};
      t.NoopObservableCounterMetric = l;
      var c = class extends a {};
      t.NoopObservableGaugeMetric = c;
      var u = class extends a {};
      t.NoopObservableUpDownCounterMetric = u, t.NOOP_METER = new e(), t.NOOP_COUNTER_METRIC = new i(), t.NOOP_GAUGE_METRIC = new s(), t.NOOP_HISTOGRAM_METRIC = new o(), t.NOOP_UP_DOWN_COUNTER_METRIC = new r(), t.NOOP_OBSERVABLE_COUNTER_METRIC = new l(), t.NOOP_OBSERVABLE_GAUGE_METRIC = new c(), t.NOOP_OBSERVABLE_UP_DOWN_COUNTER_METRIC = new u();
      function d() {
        return t.NOOP_METER;
      }
      t.createNoopMeter = d;
    }
  }),
  hCk = w0({
    "Metric.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.ValueType = void 0;
      var e;
      (function (n) {
        n[n.INT = 0] = "INT", n[n.DOUBLE = 1] = "DOUBLE";
      })(e = t.ValueType || (t.ValueType = {}));
    }
  }),
  xVm = w0({
    "TextMapPropagator.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.defaultTextMapSetter = t.defaultTextMapGetter = void 0, t.defaultTextMapGetter = {
        get(e, n) {
          if (e != null) return e[n];
        },
        keys(e) {
          return e == null ? [] : Object.keys(e);
        }
      }, t.defaultTextMapSetter = {
        set(e, n, i) {
          e != null && (e[n] = i);
        }
      };
    }
  }),
  pCk = w0({
    "NoopContextManager.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.NoopContextManager = void 0;
      var e = Kts(),
        n = class {
          active() {
            return e.ROOT_CONTEXT;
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
      t.NoopContextManager = n;
    }
  }),
  Yts = w0({
    "context.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.ContextAPI = void 0;
      var e = pCk(),
        n = YIn(),
        i = XIn(),
        r = "context",
        s = new e.NoopContextManager(),
        o = class ydy {
          constructor() {}
          static getInstance() {
            return this._instance || (this._instance = new ydy()), this._instance;
          }
          setGlobalContextManager(l) {
            return (0, n.registerGlobal)(r, l, i.DiagAPI.instance());
          }
          active() {
            return this._getContextManager().active();
          }
          with(l, c, u, ...d) {
            return this._getContextManager().with(l, c, u, ...d);
          }
          bind(l, c) {
            return this._getContextManager().bind(l, c);
          }
          _getContextManager() {
            return (0, n.getGlobal)(r) || s;
          }
          disable() {
            this._getContextManager().disable(), (0, n.unregisterGlobal)(r, i.DiagAPI.instance());
          }
        };
      t.ContextAPI = o;
    }
  }),
  AVm = w0({
    "trace_flags.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.TraceFlags = void 0;
      var e;
      (function (n) {
        n[n.NONE = 0] = "NONE", n[n.SAMPLED = 1] = "SAMPLED";
      })(e = t.TraceFlags || (t.TraceFlags = {}));
    }
  }),
  JQa = w0({
    "invalid-span-constants.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.INVALID_SPAN_CONTEXT = t.INVALID_TRACEID = t.INVALID_SPANID = void 0;
      var e = AVm();
      t.INVALID_SPANID = "0000000000000000", t.INVALID_TRACEID = "00000000000000000000000000000000", t.INVALID_SPAN_CONTEXT = {
        traceId: t.INVALID_TRACEID,
        spanId: t.INVALID_SPANID,
        traceFlags: e.TraceFlags.NONE
      };
    }
  }),
  eZa = w0({
    "NonRecordingSpan.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.NonRecordingSpan = void 0;
      var e = JQa(),
        n = class {
          constructor(i = e.INVALID_SPAN_CONTEXT) {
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
      t.NonRecordingSpan = n;
    }
  }),
  RVm = w0({
    "context-utils.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.getSpanContext = t.setSpanContext = t.deleteSpan = t.setSpan = t.getActiveSpan = t.getSpan = void 0;
      var e = Kts(),
        n = eZa(),
        i = Yts(),
        r = (0, e.createContextKey)("OpenTelemetry Context Key SPAN");
      function s(d) {
        return d.getValue(r) || void 0;
      }
      t.getSpan = s;
      function o() {
        return s(i.ContextAPI.getInstance().active());
      }
      t.getActiveSpan = o;
      function a(d, h) {
        return d.setValue(r, h);
      }
      t.setSpan = a;
      function l(d) {
        return d.deleteValue(r);
      }
      t.deleteSpan = l;
      function c(d, h) {
        return a(d, new n.NonRecordingSpan(h));
      }
      t.setSpanContext = c;
      function u(d) {
        var h;
        return (h = s(d)) === null || h === void 0 ? void 0 : h.spanContext();
      }
      t.getSpanContext = u;
    }
  }),
  tZa = w0({
    "spancontext-utils.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.wrapSpanContext = t.isSpanContextValid = t.isValidSpanId = t.isValidTraceId = void 0;
      var e = JQa(),
        n = eZa(),
        i = /^([0-9a-f]{32})$/i,
        r = /^[0-9a-f]{16}$/i;
      function s(c) {
        return i.test(c) && c !== e.INVALID_TRACEID;
      }
      t.isValidTraceId = s;
      function o(c) {
        return r.test(c) && c !== e.INVALID_SPANID;
      }
      t.isValidSpanId = o;
      function a(c) {
        return s(c.traceId) && o(c.spanId);
      }
      t.isSpanContextValid = a;
      function l(c) {
        return new n.NonRecordingSpan(c);
      }
      t.wrapSpanContext = l;
    }
  }),
  PVm = w0({
    "NoopTracer.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.NoopTracer = void 0;
      var e = Yts(),
        n = RVm(),
        i = eZa(),
        r = tZa(),
        s = e.ContextAPI.getInstance(),
        o = class {
          startSpan(l, c, u = s.active()) {
            if (!!c?.root) return new i.NonRecordingSpan();
            const h = u && (0, n.getSpanContext)(u);
            return a(h) && (0, r.isSpanContextValid)(h) ? new i.NonRecordingSpan(h) : new i.NonRecordingSpan();
          }
          startActiveSpan(l, c, u, d) {
            let h, p, f;
            if (arguments.length < 2) return;
            arguments.length === 2 ? f = c : arguments.length === 3 ? (h = c, f = u) : (h = c, p = u, f = d);
            const g = p ?? s.active(),
              _ = this.startSpan(l, h, g),
              b = (0, n.setSpan)(g, _);
            return s.with(b, f, void 0, _);
          }
        };
      t.NoopTracer = o;
      function a(l) {
        return typeof l == "object" && typeof l.spanId == "string" && typeof l.traceId == "string" && typeof l.traceFlags == "number";
      }
    }
  }),
  MVm = w0({
    "ProxyTracer.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.ProxyTracer = void 0;
      var e = PVm(),
        n = new e.NoopTracer(),
        i = class {
          constructor(r, s, o, a) {
            this._provider = r, this.name = s, this.version = o, this.options = a;
          }
          startSpan(r, s, o) {
            return this._getTracer().startSpan(r, s, o);
          }
          startActiveSpan(r, s, o, a) {
            const l = this._getTracer();
            return Reflect.apply(l.startActiveSpan, l, arguments);
          }
          _getTracer() {
            if (this._delegate) return this._delegate;
            const r = this._provider.getDelegateTracer(this.name, this.version, this.options);
            return r ? (this._delegate = r, this._delegate) : n;
          }
        };
      t.ProxyTracer = i;
    }
  }),
  mCk = w0({
    "NoopTracerProvider.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.NoopTracerProvider = void 0;
      var e = PVm(),
        n = class {
          getTracer(i, r, s) {
            return new e.NoopTracer();
          }
        };
      t.NoopTracerProvider = n;
    }
  }),
  DVm = w0({
    "ProxyTracerProvider.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.ProxyTracerProvider = void 0;
      var e = MVm(),
        n = mCk(),
        i = new n.NoopTracerProvider(),
        r = class {
          getTracer(s, o, a) {
            var l;
            return (l = this.getDelegateTracer(s, o, a)) !== null && l !== void 0 ? l : new e.ProxyTracer(this, s, o, a);
          }
          getDelegate() {
            var s;
            return (s = this._delegate) !== null && s !== void 0 ? s : i;
          }
          setDelegate(s) {
            this._delegate = s;
          }
          getDelegateTracer(s, o, a) {
            var l;
            return (l = this._delegate) === null || l === void 0 ? void 0 : l.getTracer(s, o, a);
          }
        };
      t.ProxyTracerProvider = r;
    }
  }),
  fCk = w0({
    "SamplingResult.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.SamplingDecision = void 0;
      var e;
      (function (n) {
        n[n.NOT_RECORD = 0] = "NOT_RECORD", n[n.RECORD = 1] = "RECORD", n[n.RECORD_AND_SAMPLED = 2] = "RECORD_AND_SAMPLED";
      })(e = t.SamplingDecision || (t.SamplingDecision = {}));
    }
  }),
  gCk = w0({
    "span_kind.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.SpanKind = void 0;
      var e;
      (function (n) {
        n[n.INTERNAL = 0] = "INTERNAL", n[n.SERVER = 1] = "SERVER", n[n.CLIENT = 2] = "CLIENT", n[n.PRODUCER = 3] = "PRODUCER", n[n.CONSUMER = 4] = "CONSUMER";
      })(e = t.SpanKind || (t.SpanKind = {}));
    }
  }),
  vCk = w0({
    "status.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.SpanStatusCode = void 0;
      var e;
      (function (n) {
        n[n.UNSET = 0] = "UNSET", n[n.OK = 1] = "OK", n[n.ERROR = 2] = "ERROR";
      })(e = t.SpanStatusCode || (t.SpanStatusCode = {}));
    }
  }),
  _Ck = w0({
    "tracestate-validators.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.validateValue = t.validateKey = void 0;
      var e = "[_0-9a-z-*/]",
        n = `[a-z]${e}{0,255}`,
        i = `[a-z0-9]${e}{0,240}@[a-z]${e}{0,13}`,
        r = new RegExp(`^(?:${n}|${i})$`),
        s = /^[ -~]{0,255}[!-~]$/,
        o = /,|=/;
      function a(c) {
        return r.test(c);
      }
      t.validateKey = a;
      function l(c) {
        return s.test(c) && !o.test(c);
      }
      t.validateValue = l;
    }
  }),
  bCk = w0({
    "tracestate-impl.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.TraceStateImpl = void 0;
      var e = _Ck(),
        n = 32,
        i = 512,
        r = ",",
        s = "=",
        o = class Sdy {
          constructor(l) {
            this._internalState = new Map(), l && this._parse(l);
          }
          set(l, c) {
            const u = this._clone();
            return u._internalState.has(l) && u._internalState.delete(l), u._internalState.set(l, c), u;
          }
          unset(l) {
            const c = this._clone();
            return c._internalState.delete(l), c;
          }
          get(l) {
            return this._internalState.get(l);
          }
          serialize() {
            return this._keys().reduce((l, c) => (l.push(c + s + this.get(c)), l), []).join(r);
          }
          _parse(l) {
            l.length > i || (this._internalState = l.split(r).reverse().reduce((c, u) => {
              const d = u.trim(),
                h = d.indexOf(s);
              if (h !== -1) {
                const p = d.slice(0, h),
                  f = d.slice(h + 1, u.length);
                (0, e.validateKey)(p) && (0, e.validateValue)(f) && c.set(p, f);
              }
              return c;
            }, new Map()), this._internalState.size > n && (this._internalState = new Map(Array.from(this._internalState.entries()).reverse().slice(0, n))));
          }
          _keys() {
            return Array.from(this._internalState.keys()).reverse();
          }
          _clone() {
            const l = new Sdy();
            return l._internalState = new Map(this._internalState), l;
          }
        };
      t.TraceStateImpl = o;
    }
  }),
  yCk = w0({
    "utils.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.createTraceState = void 0;
      var e = bCk();
      function n(i) {
        return new e.TraceStateImpl(i);
      }
      t.createTraceState = n;
    }
  }),
  SCk = w0({
    "context-api.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.context = void 0;
      var e = Yts();
      t.context = e.ContextAPI.getInstance();
    }
  }),
  kCk = w0({
    "diag-api.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.diag = void 0;
      var e = XIn();
      t.diag = e.DiagAPI.instance();
    }
  }),
  wCk = w0({
    "NoopMeterProvider.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.NOOP_METER_PROVIDER = t.NoopMeterProvider = void 0;
      var e = IVm(),
        n = class {
          getMeter(i, r, s) {
            return e.NOOP_METER;
          }
        };
      t.NoopMeterProvider = n, t.NOOP_METER_PROVIDER = new n();
    }
  }),
  CCk = w0({
    "metrics.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.MetricsAPI = void 0;
      var e = wCk(),
        n = YIn(),
        i = XIn(),
        r = "metrics",
        s = class kdy {
          constructor() {}
          static getInstance() {
            return this._instance || (this._instance = new kdy()), this._instance;
          }
          setGlobalMeterProvider(a) {
            return (0, n.registerGlobal)(r, a, i.DiagAPI.instance());
          }
          getMeterProvider() {
            return (0, n.getGlobal)(r) || e.NOOP_METER_PROVIDER;
          }
          getMeter(a, l, c) {
            return this.getMeterProvider().getMeter(a, l, c);
          }
          disable() {
            (0, n.unregisterGlobal)(r, i.DiagAPI.instance());
          }
        };
      t.MetricsAPI = s;
    }
  }),
  TCk = w0({
    "metrics-api.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.metrics = void 0;
      var e = CCk();
      t.metrics = e.MetricsAPI.getInstance();
    }
  }),
  ECk = w0({
    "NoopTextMapPropagator.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.NoopTextMapPropagator = void 0;
      var e = class {
        inject(n, i) {}
        extract(n, i) {
          return n;
        }
        fields() {
          return [];
        }
      };
      t.NoopTextMapPropagator = e;
    }
  }),
  ICk = w0({
    "context-helpers.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.deleteBaggage = t.setBaggage = t.getActiveBaggage = t.getBaggage = void 0;
      var e = Yts(),
        n = Kts(),
        i = (0, n.createContextKey)("OpenTelemetry Baggage Key");
      function r(l) {
        return l.getValue(i) || void 0;
      }
      t.getBaggage = r;
      function s() {
        return r(e.ContextAPI.getInstance().active());
      }
      t.getActiveBaggage = s;
      function o(l, c) {
        return l.setValue(i, c);
      }
      t.setBaggage = o;
      function a(l) {
        return l.deleteValue(i);
      }
      t.deleteBaggage = a;
    }
  }),
  xCk = w0({
    "propagation.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.PropagationAPI = void 0;
      var e = YIn(),
        n = ECk(),
        i = xVm(),
        r = ICk(),
        s = EVm(),
        o = XIn(),
        a = "propagation",
        l = new n.NoopTextMapPropagator(),
        c = class wdy {
          constructor() {
            this.createBaggage = s.createBaggage, this.getBaggage = r.getBaggage, this.getActiveBaggage = r.getActiveBaggage, this.setBaggage = r.setBaggage, this.deleteBaggage = r.deleteBaggage;
          }
          static getInstance() {
            return this._instance || (this._instance = new wdy()), this._instance;
          }
          setGlobalPropagator(d) {
            return (0, e.registerGlobal)(a, d, o.DiagAPI.instance());
          }
          inject(d, h, p = i.defaultTextMapSetter) {
            return this._getGlobalPropagator().inject(d, h, p);
          }
          extract(d, h, p = i.defaultTextMapGetter) {
            return this._getGlobalPropagator().extract(d, h, p);
          }
          fields() {
            return this._getGlobalPropagator().fields();
          }
          disable() {
            (0, e.unregisterGlobal)(a, o.DiagAPI.instance());
          }
          _getGlobalPropagator() {
            return (0, e.getGlobal)(a) || l;
          }
        };
      t.PropagationAPI = c;
    }
  }),
  ACk = w0({
    "propagation-api.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.propagation = void 0;
      var e = xCk();
      t.propagation = e.PropagationAPI.getInstance();
    }
  }),
  RCk = w0({
    "trace.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.TraceAPI = void 0;
      var e = YIn(),
        n = DVm(),
        i = tZa(),
        r = RVm(),
        s = XIn(),
        o = "trace",
        a = class Cdy {
          constructor() {
            this._proxyTracerProvider = new n.ProxyTracerProvider(), this.wrapSpanContext = i.wrapSpanContext, this.isSpanContextValid = i.isSpanContextValid, this.deleteSpan = r.deleteSpan, this.getSpan = r.getSpan, this.getActiveSpan = r.getActiveSpan, this.getSpanContext = r.getSpanContext, this.setSpan = r.setSpan, this.setSpanContext = r.setSpanContext;
          }
          static getInstance() {
            return this._instance || (this._instance = new Cdy()), this._instance;
          }
          setGlobalTracerProvider(c) {
            const u = (0, e.registerGlobal)(o, this._proxyTracerProvider, s.DiagAPI.instance());
            return u && this._proxyTracerProvider.setDelegate(c), u;
          }
          getTracerProvider() {
            return (0, e.getGlobal)(o) || this._proxyTracerProvider;
          }
          getTracer(c, u) {
            return this.getTracerProvider().getTracer(c, u);
          }
          disable() {
            (0, e.unregisterGlobal)(o, s.DiagAPI.instance()), this._proxyTracerProvider = new n.ProxyTracerProvider();
          }
        };
      t.TraceAPI = a;
    }
  }),
  PCk = w0({
    "trace-api.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.trace = void 0;
      var e = RCk();
      t.trace = e.TraceAPI.getInstance();
    }
  }),
  nZa = w0({
    "index.js"(t) {
      "use strict";

      E(), Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.trace = t.propagation = t.metrics = t.diag = t.context = t.INVALID_SPAN_CONTEXT = t.INVALID_TRACEID = t.INVALID_SPANID = t.isValidSpanId = t.isValidTraceId = t.isSpanContextValid = t.createTraceState = t.TraceFlags = t.SpanStatusCode = t.SpanKind = t.SamplingDecision = t.ProxyTracerProvider = t.ProxyTracer = t.defaultTextMapSetter = t.defaultTextMapGetter = t.ValueType = t.createNoopMeter = t.DiagLogLevel = t.DiagConsoleLogger = t.ROOT_CONTEXT = t.createContextKey = t.baggageEntryMetadataFromString = void 0;
      var e = EVm();
      Object.defineProperty(t, "baggageEntryMetadataFromString", {
        enumerable: !0,
        get: function () {
          return e.baggageEntryMetadataFromString;
        }
      });
      var n = Kts();
      Object.defineProperty(t, "createContextKey", {
        enumerable: !0,
        get: function () {
          return n.createContextKey;
        }
      }), Object.defineProperty(t, "ROOT_CONTEXT", {
        enumerable: !0,
        get: function () {
          return n.ROOT_CONTEXT;
        }
      });
      var i = dCk();
      Object.defineProperty(t, "DiagConsoleLogger", {
        enumerable: !0,
        get: function () {
          return i.DiagConsoleLogger;
        }
      });
      var r = ZQa();
      Object.defineProperty(t, "DiagLogLevel", {
        enumerable: !0,
        get: function () {
          return r.DiagLogLevel;
        }
      });
      var s = IVm();
      Object.defineProperty(t, "createNoopMeter", {
        enumerable: !0,
        get: function () {
          return s.createNoopMeter;
        }
      });
      var o = hCk();
      Object.defineProperty(t, "ValueType", {
        enumerable: !0,
        get: function () {
          return o.ValueType;
        }
      });
      var a = xVm();
      Object.defineProperty(t, "defaultTextMapGetter", {
        enumerable: !0,
        get: function () {
          return a.defaultTextMapGetter;
        }
      }), Object.defineProperty(t, "defaultTextMapSetter", {
        enumerable: !0,
        get: function () {
          return a.defaultTextMapSetter;
        }
      });
      var l = MVm();
      Object.defineProperty(t, "ProxyTracer", {
        enumerable: !0,
        get: function () {
          return l.ProxyTracer;
        }
      });
      var c = DVm();
      Object.defineProperty(t, "ProxyTracerProvider", {
        enumerable: !0,
        get: function () {
          return c.ProxyTracerProvider;
        }
      });
      var u = fCk();
      Object.defineProperty(t, "SamplingDecision", {
        enumerable: !0,
        get: function () {
          return u.SamplingDecision;
        }
      });
      var d = gCk();
      Object.defineProperty(t, "SpanKind", {
        enumerable: !0,
        get: function () {
          return d.SpanKind;
        }
      });
      var h = vCk();
      Object.defineProperty(t, "SpanStatusCode", {
        enumerable: !0,
        get: function () {
          return h.SpanStatusCode;
        }
      });
      var p = AVm();
      Object.defineProperty(t, "TraceFlags", {
        enumerable: !0,
        get: function () {
          return p.TraceFlags;
        }
      });
      var f = yCk();
      Object.defineProperty(t, "createTraceState", {
        enumerable: !0,
        get: function () {
          return f.createTraceState;
        }
      });
      var g = tZa();
      Object.defineProperty(t, "isSpanContextValid", {
        enumerable: !0,
        get: function () {
          return g.isSpanContextValid;
        }
      }), Object.defineProperty(t, "isValidTraceId", {
        enumerable: !0,
        get: function () {
          return g.isValidTraceId;
        }
      }), Object.defineProperty(t, "isValidSpanId", {
        enumerable: !0,
        get: function () {
          return g.isValidSpanId;
        }
      });
      var _ = JQa();
      Object.defineProperty(t, "INVALID_SPANID", {
        enumerable: !0,
        get: function () {
          return _.INVALID_SPANID;
        }
      }), Object.defineProperty(t, "INVALID_TRACEID", {
        enumerable: !0,
        get: function () {
          return _.INVALID_TRACEID;
        }
      }), Object.defineProperty(t, "INVALID_SPAN_CONTEXT", {
        enumerable: !0,
        get: function () {
          return _.INVALID_SPAN_CONTEXT;
        }
      });
      var b = SCk();
      Object.defineProperty(t, "context", {
        enumerable: !0,
        get: function () {
          return b.context;
        }
      });
      var y = kCk();
      Object.defineProperty(t, "diag", {
        enumerable: !0,
        get: function () {
          return y.diag;
        }
      });
      var S = TCk();
      Object.defineProperty(t, "metrics", {
        enumerable: !0,
        get: function () {
          return S.metrics;
        }
      });
      var k = ACk();
      Object.defineProperty(t, "propagation", {
        enumerable: !0,
        get: function () {
          return k.propagation;
        }
      });
      var w = PCk();
      Object.defineProperty(t, "trace", {
        enumerable: !0,
        get: function () {
          return w.trace;
        }
      }), t.default = {
        context: b.context,
        diag: y.diag,
        metrics: S.metrics,
        propagation: k.propagation,
        trace: w.trace
      };
    }
  });