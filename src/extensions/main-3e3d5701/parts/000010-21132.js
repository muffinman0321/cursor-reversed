21132(e, t, r) {
      "use strict";

      t.PropagationAPI = void 0;
      const n = r(27976),
        s = r(75582),
        o = r(8414),
        i = r(53827),
        a = r(42505),
        c = r(30071),
        l = "propagation",
        u = new s.NoopTextMapPropagator();
      class d {
        constructor() {
          this.createBaggage = a.createBaggage, this.getBaggage = i.getBaggage, this.getActiveBaggage = i.getActiveBaggage, this.setBaggage = i.setBaggage, this.deleteBaggage = i.deleteBaggage;
        }
        static getInstance() {
          return this._instance || (this._instance = new d()), this._instance;
        }
        setGlobalPropagator(e) {
          return (0, n.registerGlobal)(l, e, c.DiagAPI.instance());
        }
        inject(e, t, r = o.defaultTextMapSetter) {
          return this._getGlobalPropagator().inject(e, t, r);
        }
        extract(e, t, r = o.defaultTextMapGetter) {
          return this._getGlobalPropagator().extract(e, t, r);
        }
        fields() {
          return this._getGlobalPropagator().fields();
        }
        disable() {
          (0, n.unregisterGlobal)(l, c.DiagAPI.instance());
        }
        _getGlobalPropagator() {
          return (0, n.getGlobal)(l) || u;
        }
      }
      t.PropagationAPI = d;
    },
    927(e, t, r) {
      "use strict";

      t.TraceAPI = void 0;
      const n = r(27976),
        s = r(25615),
        o = r(38420),
        i = r(83276),
        a = r(30071),
        c = "trace";
      class l {
        constructor() {
          this._proxyTracerProvider = new s.ProxyTracerProvider(), this.wrapSpanContext = o.wrapSpanContext, this.isSpanContextValid = o.isSpanContextValid, this.deleteSpan = i.deleteSpan, this.getSpan = i.getSpan, this.getActiveSpan = i.getActiveSpan, this.getSpanContext = i.getSpanContext, this.setSpan = i.setSpan, this.setSpanContext = i.setSpanContext;
        }
        static getInstance() {
          return this._instance || (this._instance = new l()), this._instance;
        }
        setGlobalTracerProvider(e) {
          const t = (0, n.registerGlobal)(c, this._proxyTracerProvider, a.DiagAPI.instance());
          return t && this._proxyTracerProvider.setDelegate(e), t;
        }
        getTracerProvider() {
          return (0, n.getGlobal)(c) || this._proxyTracerProvider;
        }
        getTracer(e, t) {
          return this.getTracerProvider().getTracer(e, t);
        }
        disable() {
          (0, n.unregisterGlobal)(c, a.DiagAPI.instance()), this._proxyTracerProvider = new s.ProxyTracerProvider();
        }
      }
      t.TraceAPI = l;
    },
    53827(e, t, r) {
      "use strict";

      t.deleteBaggage = t.setBaggage = t.getActiveBaggage = t.getBaggage = void 0;
      const n = r(3917),
        s = (0, r(92954).createContextKey)("OpenTelemetry Baggage Key");
      function o(e) {
        return e.getValue(s) || void 0;
      }
      t.getBaggage = o, t.getActiveBaggage = function () {
        return o(n.ContextAPI.getInstance().active());
      }, t.setBaggage = function (e, t) {
        return e.setValue(s, t);
      }, t.deleteBaggage = function (e) {
        return e.deleteValue(s);
      };
    },
    91169(e, t) {
      "use strict";

      t.BaggageImpl = void 0;
      class r {
        constructor(e) {
          this._entries = e ? new Map(e) : new Map();
        }
        getEntry(e) {
          const t = this._entries.get(e);
          if (t) return Object.assign({}, t);
        }
        getAllEntries() {
          return Array.from(this._entries.entries()).map(([e, t]) => [e, t]);
        }
        setEntry(e, t) {
          const n = new r(this._entries);
          return n._entries.set(e, t), n;
        }
        removeEntry(e) {
          const t = new r(this._entries);
          return t._entries.delete(e), t;
        }
        removeEntries(...e) {
          const t = new r(this._entries);
          for (const r of e) t._entries.delete(r);
          return t;
        }
        clear() {
          return new r();
        }
      }
      t.BaggageImpl = r;
    },
    7778(e, t) {
      "use strict";

      t.baggageEntryMetadataSymbol = void 0, t.baggageEntryMetadataSymbol = Symbol("BaggageEntryMetadata");
    },
    42505(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.baggageEntryMetadataFromString = t.createBaggage = void 0;
      const n = r(30071),
        s = r(91169),
        o = r(7778),
        i = n.DiagAPI.instance();
      t.createBaggage = function (e = {}) {
        return new s.BaggageImpl(new Map(Object.entries(e)));
      }, t.baggageEntryMetadataFromString = function (e) {
        return "string" != typeof e && (i.error("Cannot create baggage metadata from unknown type: " + typeof e), e = ""), {
          __TYPE__: o.baggageEntryMetadataSymbol,
          toString: () => e
        };
      };
    },
    80327(e, t, r) {
      "use strict";

      t.context = void 0;
      const n = r(3917);
      t.context = n.ContextAPI.getInstance();
    },
    12739(e, t, r) {
      "use strict";

      t.NoopContextManager = void 0;
      const n = r(92954);
      t.NoopContextManager = class {
        active() {
          return n.ROOT_CONTEXT;
        }
        with(e, t, r, ...n) {
          return t.call(r, ...n);
        }
        bind(e, t) {
          return t;
        }
        enable() {
          return this;
        }
        disable() {
          return this;
        }
      };
    },
    92954(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.ROOT_CONTEXT = t.createContextKey = void 0, t.createContextKey = function (e) {
        return Symbol.for(e);
      };
      class r {
        constructor(e) {
          const t = this;
          t._currentContext = e ? new Map(e) : new Map(), t.getValue = e => t._currentContext.get(e), t.setValue = (e, n) => {
            const s = new r(t._currentContext);
            return s._currentContext.set(e, n), s;
          }, t.deleteValue = e => {
            const n = new r(t._currentContext);
            return n._currentContext.delete(e), n;
          };
        }
      }
      t.ROOT_CONTEXT = new r();
    },
    37967(e, t, r) {
      "use strict";

      t.diag = void 0;
      const n = r(30071);
      t.diag = n.DiagAPI.instance();
    },
    14982(e, t, r) {
      "use strict";

      t.DiagComponentLogger = void 0;
      const n = r(27976);
      function s(e, t, r) {
        const s = (0, n.getGlobal)("diag");
        if (s) return r.unshift(t), s[e](...r);
      }
      t.DiagComponentLogger = class {
        constructor(e) {
          this._namespace = e.namespace || "DiagComponentLogger";
        }
        debug(...e) {
          return s("debug", this._namespace, e);
        }
        error(...e) {
          return s("error", this._namespace, e);
        }
        info(...e) {
          return s("info", this._namespace, e);
        }
        warn(...e) {
          return s("warn", this._namespace, e);
        }
        verbose(...e) {
          return s("verbose", this._namespace, e);
        }
      };
    },
    79116(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.DiagConsoleLogger = void 0;
      const r = [{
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
      }];
      t.DiagConsoleLogger = class {
        constructor() {
          function e(e) {
            return function (...t) {
              if (console) {
                let r = console[e];
                if ("function" != typeof r && (r = console.log), "function" == typeof r) return r.apply(console, t);
              }
            };
          }
          for (let t = 0; t < r.length; t++) this[r[t].n] = e(r[t].c);
        }
      };
    },
    74975(e, t, r) {
      "use strict";

      t.createLogLevelDiagLogger = void 0;
      const n = r(89340);
      t.createLogLevelDiagLogger = function (e, t) {
        function r(r, n) {
          const s = t[r];
          return "function" == typeof s && e >= n ? s.bind(t) : function () {};
        }
        return e < n.DiagLogLevel.NONE ? e = n.DiagLogLevel.NONE : e > n.DiagLogLevel.ALL && (e = n.DiagLogLevel.ALL), t = t || {}, {
          error: r("error", n.DiagLogLevel.ERROR),
          warn: r("warn", n.DiagLogLevel.WARN),
          info: r("info", n.DiagLogLevel.INFO),
          debug: r("debug", n.DiagLogLevel.DEBUG),
          verbose: r("verbose", n.DiagLogLevel.VERBOSE)
        };
      };
    },
    89340(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.DiagLogLevel = void 0, function (e) {
        e[e.NONE = 0] = "NONE", e[e.ERROR = 30] = "ERROR", e[e.WARN = 50] = "WARN", e[e.INFO = 60] = "INFO", e[e.DEBUG = 70] = "DEBUG", e[e.VERBOSE = 80] = "VERBOSE", e[e.ALL = 9999] = "ALL";
      }(t.DiagLogLevel || (t.DiagLogLevel = {}));
    },
    30753(e, t, r) {
      "use strict";

      t.uP = t._O = t.sY = t.v8 = void 0;
      var n = r(42505);
      var s = r(92954);
      var o = r(79116);
      var i = r(89340);
      var a = r(26746);
      var c = r(71859);
      var l = r(8414);
      var u = r(7826);
      var d = r(25615);
      var p = r(81315);
      var m = r(51648);
      Object.defineProperty(t, "v8", {
        enumerable: !0,
        get: function () {
          return m.SpanKind;
        }
      });
      var h = r(45525);
      Object.defineProperty(t, "sY", {
        enumerable: !0,
        get: function () {
          return h.SpanStatusCode;
        }
      });
      var f = r(74638);
      var g = r(58148);
      var y = r(38420);
      var w = r(63637);
      const v = r(80327);
      Object.defineProperty(t, "_O", {
        enumerable: !0,
        get: function () {
          return v.context;
        }
      });
      const _ = r(37967);
      const b = r(64765);
      const S = r(710);
      const k = r(40949);
      Object.defineProperty(t, "uP", {
        enumerable: !0,
        get: function () {
          return k.trace;
        }
      }), v.context, _.diag, b.metrics, S.propagation, k.trace;
    },
    27976(e, t, r) {
      "use strict";

      t.unregisterGlobal = t.getGlobal = t.registerGlobal = void 0;
      const n = r(57705),
        s = r(14913),
        o = r(99899),
        i = s.VERSION.split(".")[0],
        a = Symbol.for(`opentelemetry.js.api.${i}`),
        c = n._globalThis;
      t.registerGlobal = function (e, t, r, n = !1) {
        var o;
        const i = c[a] = null !== (o = c[a]) && void 0 !== o ? o : {
          version: s.VERSION
        };
        if (!n && i[e]) {
          const t = new Error(`@opentelemetry/api: Attempted duplicate registration of API: ${e}`);
          return r.error(t.stack || t.message), !1;
        }
        if (i.version !== s.VERSION) {
          const t = new Error(`@opentelemetry/api: Registration of version v${i.version} for ${e} does not match previously registered API v${s.VERSION}`);
          return r.error(t.stack || t.message), !1;
        }
        return i[e] = t, r.debug(`@opentelemetry/api: Registered a global for ${e} v${s.VERSION}.`), !0;
      }, t.getGlobal = function (e) {
        var t, r;
        const n = null === (t = c[a]) || void 0 === t ? void 0 : t.version;
        if (n && (0, o.isCompatible)(n)) return null === (r = c[a]) || void 0 === r ? void 0 : r[e];
      }, t.unregisterGlobal = function (e, t) {
        t.debug(`@opentelemetry/api: Unregistering a global for ${e} v${s.VERSION}.`);
        const r = c[a];
        r && delete r[e];
      };
    },
    99899(e, t, r) {
      "use strict";

      t.isCompatible = void 0;
      const n = r(14913),
        s = /^(\d+)\.(\d+)\.(\d+)(-(.+))?$/;
      function o(e) {
        const t = new Set([e]),
          r = new Set(),
          n = e.match(s);
        if (!n) return () => !1;
        const o = +n[1],
          i = +n[2],
          a = +n[3];
        if (null != n[4]) return function (t) {
          return t === e;
        };
        function c(e) {
          return r.add(e), !1;
        }
        function l(e) {
          return t.add(e), !0;
        }
        return function (e) {
          if (t.has(e)) return !0;
          if (r.has(e)) return !1;
          const n = e.match(s);
          if (!n) return c(e);
          const u = +n[1],
            d = +n[2],
            p = +n[3];
          return null != n[4] || o !== u ? c(e) : 0 === o ? i === d && a <= p ? l(e) : c(e) : i <= d ? l(e) : c(e);
        };
      }
      t.isCompatible = o(n.VERSION);
    },
    64765(e, t, r) {
      "use strict";

      t.metrics = void 0;
      const n = r(70299);
      t.metrics = n.MetricsAPI.getInstance();
    },
    71859(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.ValueType = void 0, function (e) {
        e[e.INT = 0] = "INT", e[e.DOUBLE = 1] = "DOUBLE";
      }(t.ValueType || (t.ValueType = {}));
    },
    26746(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.createNoopMeter = t.NOOP_OBSERVABLE_UP_DOWN_COUNTER_METRIC = t.NOOP_OBSERVABLE_GAUGE_METRIC = t.NOOP_OBSERVABLE_COUNTER_METRIC = t.NOOP_UP_DOWN_COUNTER_METRIC = t.NOOP_HISTOGRAM_METRIC = t.NOOP_GAUGE_METRIC = t.NOOP_COUNTER_METRIC = t.NOOP_METER = t.NoopObservableUpDownCounterMetric = t.NoopObservableGaugeMetric = t.NoopObservableCounterMetric = t.NoopObservableMetric = t.NoopHistogramMetric = t.NoopGaugeMetric = t.NoopUpDownCounterMetric = t.NoopCounterMetric = t.NoopMetric = t.NoopMeter = void 0;
      class r {
        constructor() {}
        createGauge(e, r) {
          return t.NOOP_GAUGE_METRIC;
        }
        createHistogram(e, r) {
          return t.NOOP_HISTOGRAM_METRIC;
        }
        createCounter(e, r) {
          return t.NOOP_COUNTER_METRIC;
        }
        createUpDownCounter(e, r) {
          return t.NOOP_UP_DOWN_COUNTER_METRIC;
        }
        createObservableGauge(e, r) {
          return t.NOOP_OBSERVABLE_GAUGE_METRIC;
        }
        createObservableCounter(e, r) {
          return t.NOOP_OBSERVABLE_COUNTER_METRIC;
        }
        createObservableUpDownCounter(e, r) {
          return t.NOOP_OBSERVABLE_UP_DOWN_COUNTER_METRIC;
        }
        addBatchObservableCallback(e, t) {}
        removeBatchObservableCallback(e) {}
      }
      t.NoopMeter = r;
      class n {}
      t.NoopMetric = n;
      class s extends n {
        add(e, t) {}
      }
      t.NoopCounterMetric = s;
      class o extends n {
        add(e, t) {}
      }
      t.NoopUpDownCounterMetric = o;
      class i extends n {
        record(e, t) {}
      }
      t.NoopGaugeMetric = i;
      class a extends n {
        record(e, t) {}
      }
      t.NoopHistogramMetric = a;
      class c {
        addCallback(e) {}
        removeCallback(e) {}
      }
      t.NoopObservableMetric = c;
      class l extends c {}
      t.NoopObservableCounterMetric = l;
      class u extends c {}
      t.NoopObservableGaugeMetric = u;
      class d extends c {}
      t.NoopObservableUpDownCounterMetric = d, t.NOOP_METER = new r(), t.NOOP_COUNTER_METRIC = new s(), t.NOOP_GAUGE_METRIC = new i(), t.NOOP_HISTOGRAM_METRIC = new a(), t.NOOP_UP_DOWN_COUNTER_METRIC = new o(), t.NOOP_OBSERVABLE_COUNTER_METRIC = new l(), t.NOOP_OBSERVABLE_GAUGE_METRIC = new u(), t.NOOP_OBSERVABLE_UP_DOWN_COUNTER_METRIC = new d(), t.createNoopMeter = function () {
        return t.NOOP_METER;
      };
    },
    41847(e, t, r) {
      "use strict";

      t.NOOP_METER_PROVIDER = void 0;
      const n = r(26746);
      class s {
        getMeter(e, t, r) {
          return n.NOOP_METER;
        }
      }
      t.NOOP_METER_PROVIDER = new s();
    },
    57705(e, t, r) {
      "use strict";

      var n = this && this.__createBinding || (Object.create ? function (e, t, r, n) {
          void 0 === n && (n = r), Object.defineProperty(e, n, {
            enumerable: !0,
            get: function () {
              return t[r];
            }
          });
        } : function (e, t, r, n) {
          void 0 === n && (n = r), e[n] = t[r];
        }),
        s = this && this.__exportStar || function (e, t) {
          for (var r in e) "default" === r || Object.prototype.hasOwnProperty.call(t, r) || n(t, e, r);
        };
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), s(r(79786), t);
    },
    99075(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t._globalThis = void 0, t._globalThis = "object" == typeof globalThis ? globalThis : global;
    },
    79786(e, t, r) {
      "use strict";

      var n = this && this.__createBinding || (Object.create ? function (e, t, r, n) {
          void 0 === n && (n = r), Object.defineProperty(e, n, {
            enumerable: !0,
            get: function () {
              return t[r];
            }
          });
        } : function (e, t, r, n) {
          void 0 === n && (n = r), e[n] = t[r];
        }),
        s = this && this.__exportStar || function (e, t) {
          for (var r in e) "default" === r || Object.prototype.hasOwnProperty.call(t, r) || n(t, e, r);
        };
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), s(r(99075), t);
    },
    710(e, t, r) {
      "use strict";

      t.propagation = void 0;
      const n = r(21132);
      t.propagation = n.PropagationAPI.getInstance();
    },
    75582(e, t) {
      "use strict";

      t.NoopTextMapPropagator = void 0;
      t.NoopTextMapPropagator = class {
        inject(e, t) {}
        extract(e, t) {
          return e;
        }
        fields() {
          return [];
        }
      };
    },
    8414(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.defaultTextMapSetter = t.defaultTextMapGetter = void 0, t.defaultTextMapGetter = {
        get(e, t) {
          if (null != e) return e[t];
        },
        keys: e => null == e ? [] : Object.keys(e)
      }, t.defaultTextMapSetter = {
        set(e, t, r) {
          null != e && (e[t] = r);
        }
      };
    },
    40949(e, t, r) {
      "use strict";

      t.trace = void 0;
      const n = r(927);
      t.trace = n.TraceAPI.getInstance();
    },
    98865(e, t, r) {
      "use strict";

      t.NonRecordingSpan = void 0;
      const n = r(63637);
      t.NonRecordingSpan = class {
        constructor(e = n.INVALID_SPAN_CONTEXT) {
          this._spanContext = e;
        }
        spanContext() {
          return this._spanContext;
        }
        setAttribute(e, t) {
          return this;
        }
        setAttributes(e) {
          return this;
        }
        addEvent(e, t) {
          return this;
        }
        addLink(e) {
          return this;
        }
        addLinks(e) {
          return this;
        }
        setStatus(e) {
          return this;
        }
        updateName(e) {
          return this;
        }
        end(e) {}
        isRecording() {
          return !1;
        }
        recordException(e, t) {}
      };
    },
    91866(e, t, r) {
      "use strict";

      t.NoopTracer = void 0;
      const n = r(3917),
        s = r(83276),
        o = r(98865),
        i = r(38420),
        a = n.ContextAPI.getInstance();
      t.NoopTracer = class {
        startSpan(e, t, r = a.active()) {
          if (Boolean(null == t ? void 0 : t.root)) return new o.NonRecordingSpan();
          const n = r && (0, s.getSpanContext)(r);
          return "object" == typeof (c = n) && "string" == typeof c.spanId && "string" == typeof c.traceId && "number" == typeof c.traceFlags && (0, i.isSpanContextValid)(n) ? new o.NonRecordingSpan(n) : new o.NonRecordingSpan();
          var c;
        }
        startActiveSpan(e, t, r, n) {
          let o, i, c;
          if (arguments.length < 2) return;
          2 === arguments.length ? c = t : 3 === arguments.length ? (o = t, c = r) : (o = t, i = r, c = n);
          const l = null != i ? i : a.active(),
            u = this.startSpan(e, o, l),
            d = (0, s.setSpan)(l, u);
          return a.with(d, c, void 0, u);
        }
      };
    },
    36887(e, t, r) {
      "use strict";

      t.NoopTracerProvider = void 0;
      const n = r(91866);
      t.NoopTracerProvider = class {
        getTracer(e, t, r) {
          return new n.NoopTracer();
        }
      };
    },
    7826(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.ProxyTracer = void 0;
      const n = new (r(91866).NoopTracer)();
      t.ProxyTracer = class {
        constructor(e, t, r, n) {
          this._provider = e, this.name = t, this.version = r, this.options = n;
        }
        startSpan(e, t, r) {
          return this._getTracer().startSpan(e, t, r);
        }
        startActiveSpan(e, t, r, n) {
          const s = this._getTracer();
          return Reflect.apply(s.startActiveSpan, s, arguments);
        }
        _getTracer() {
          if (this._delegate) return this._delegate;
          const e = this._provider.getDelegateTracer(this.name, this.version, this.options);
          return e ? (this._delegate = e, this._delegate) : n;
        }
      };
    },
    25615(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.ProxyTracerProvider = void 0;
      const n = r(7826),
        s = new (r(36887).NoopTracerProvider)();
      t.ProxyTracerProvider = class {
        getTracer(e, t, r) {
          var s;
          return null !== (s = this.getDelegateTracer(e, t, r)) && void 0 !== s ? s : new n.ProxyTracer(this, e, t, r);
        }
        getDelegate() {
          var e;
          return null !== (e = this._delegate) && void 0 !== e ? e : s;
        }
        setDelegate(e) {
          this._delegate = e;
        }
        getDelegateTracer(e, t, r) {
          var n;
          return null === (n = this._delegate) || void 0 === n ? void 0 : n.getTracer(e, t, r);
        }
      };
    },
    81315(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.SamplingDecision = void 0, function (e) {
        e[e.NOT_RECORD = 0] = "NOT_RECORD", e[e.RECORD = 1] = "RECORD", e[e.RECORD_AND_SAMPLED = 2] = "RECORD_AND_SAMPLED";
      }(t.SamplingDecision || (t.SamplingDecision = {}));
    },
    83276(e, t, r) {
      "use strict";

      t.getSpanContext = t.setSpanContext = t.deleteSpan = t.setSpan = t.getActiveSpan = t.getSpan = void 0;
      const n = r(92954),
        s = r(98865),
        o = r(3917),
        i = (0, n.createContextKey)("OpenTelemetry Context Key SPAN");
      function a(e) {
        return e.getValue(i) || void 0;
      }
      function c(e, t) {
        return e.setValue(i, t);
      }
      t.getSpan = a, t.getActiveSpan = function () {
        return a(o.ContextAPI.getInstance().active());
      }, t.setSpan = c, t.deleteSpan = function (e) {
        return e.deleteValue(i);
      }, t.setSpanContext = function (e, t) {
        return c(e, new s.NonRecordingSpan(t));
      }, t.getSpanContext = function (e) {
        var t;
        return null === (t = a(e)) || void 0 === t ? void 0 : t.spanContext();
      };
    },
    36530(e, t, r) {
      "use strict";

      t.TraceStateImpl = void 0;
      const n = r(93039);
      class s {
        constructor(e) {
          this._internalState = new Map(), e && this._parse(e);
        }
        set(e, t) {
          const r = this._clone();
          return r._internalState.has(e) && r._internalState.delete(e), r._internalState.set(e, t), r;
        }
        unset(e) {
          const t = this._clone();
          return t._internalState.delete(e), t;
        }
        get(e) {
          return this._internalState.get(e);
        }
        serialize() {
          return this._keys().reduce((e, t) => (e.push(t + "=" + this.get(t)), e), []).join(",");
        }
        _parse(e) {
          e.length > 512 || (this._internalState = e.split(",").reverse().reduce((e, t) => {
            const r = t.trim(),
              s = r.indexOf("=");
            if (-1 !== s) {
              const o = r.slice(0, s),
                i = r.slice(s + 1, t.length);
              (0, n.validateKey)(o) && (0, n.validateValue)(i) && e.set(o, i);
            }
            return e;
          }, new Map()), this._internalState.size > 32 && (this._internalState = new Map(Array.from(this._internalState.entries()).reverse().slice(0, 32))));
        }
        _keys() {
          return Array.from(this._internalState.keys()).reverse();
        }
        _clone() {
          const e = new s();
          return e._internalState = new Map(this._internalState), e;
        }
      }
      t.TraceStateImpl = s;
    },
    93039(e, t) {
      "use strict";

      t.validateValue = t.validateKey = void 0;
      const r = "[_0-9a-z-*/]",
        n = new RegExp(`^(?:${`[a-z]${r}{0,255}`}|${`[a-z0-9]${r}{0,240}@[a-z]${r}{0,13}`})$`),
        s = /^[ -~]{0,255}[!-~]$/,
        o = /,|=/;
      t.validateKey = function (e) {
        return n.test(e);
      }, t.validateValue = function (e) {
        return s.test(e) && !o.test(e);
      };
    },
    58148(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.createTraceState = void 0;
      const n = r(36530);
      t.createTraceState = function (e) {
        return new n.TraceStateImpl(e);
      };
    },
    63637(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.INVALID_SPAN_CONTEXT = t.INVALID_TRACEID = t.INVALID_SPANID = void 0;
      const n = r(74638);
      t.INVALID_SPANID = "0000000000000000", t.INVALID_TRACEID = "00000000000000000000000000000000", t.INVALID_SPAN_CONTEXT = {
        traceId: t.INVALID_TRACEID,
        spanId: t.INVALID_SPANID,
        traceFlags: n.TraceFlags.NONE
      };
    },
    51648(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.SpanKind = void 0, function (e) {
        e[e.INTERNAL = 0] = "INTERNAL", e[e.SERVER = 1] = "SERVER", e[e.CLIENT = 2] = "CLIENT", e[e.PRODUCER = 3] = "PRODUCER", e[e.CONSUMER = 4] = "CONSUMER";
      }(t.SpanKind || (t.SpanKind = {}));
    },
    38420(e, t, r) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.wrapSpanContext = t.isSpanContextValid = t.isValidSpanId = t.isValidTraceId = void 0;
      const n = r(63637),
        s = r(98865),
        o = /^([0-9a-f]{32})$/i,
        i = /^[0-9a-f]{16}$/i;
      function a(e) {
        return o.test(e) && e !== n.INVALID_TRACEID;
      }
      function c(e) {
        return i.test(e) && e !== n.INVALID_SPANID;
      }
      t.isValidTraceId = a, t.isValidSpanId = c, t.isSpanContextValid = function (e) {
        return a(e.traceId) && c(e.spanId);
      }, t.wrapSpanContext = function (e) {
        return new s.NonRecordingSpan(e);
      };
    },
    45525(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.SpanStatusCode = void 0, function (e) {
        e[e.UNSET = 0] = "UNSET", e[e.OK = 1] = "OK", e[e.ERROR = 2] = "ERROR";
      }(t.SpanStatusCode || (t.SpanStatusCode = {}));
    },
    74638(e, t) {
      "use strict";

      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.TraceFlags = void 0, function (e) {
        e[e.NONE = 0] = "NONE", e[e.SAMPLED = 1] = "SAMPLED";
      }(t.TraceFlags || (t.TraceFlags = {}));
    },
    14913(e, t) {
      "use strict";

      t.VERSION = void 0, t.VERSION = "1.9.0";
    },
    55909(e, t, r) {
      const {
        getSmithyContext: n,
        hasOwn: s
      } = r(11255);
      t.getSmithyContext = n;
      const {
          HttpRequest: o
        } = r(73931),
        {
          requestBuilder: i
        } = r(73931);
      t.requestBuilder = i;
      const {
        HttpApiKeyAuthLocation: a
      } = r(42909);
      const c = (e, t) => (r, s) => async o => {
          const i = ((e, t) => {
              if (!t || 0 === t.length) return e;
              const r = [];
              for (const n of t) for (const t of e) t.schemeId.split("#")[1] === n && r.push(t);
              for (const t of e) r.find(({
                schemeId: e
              }) => e === t.schemeId) || r.push(t);
              return r;
            })(e.httpAuthSchemeProvider(await t.httpAuthSchemeParametersProvider(e, s, o.input)), e.authSchemePreference ? await e.authSchemePreference() : []),
            a = function (e) {
              const t = new Map();
              for (const r of e) t.set(r.schemeId, r);
              return t;
            }(e.httpAuthSchemes),
            c = n(s),
            l = [];
          for (const r of i) {
            const n = a.get(r.schemeId);
            if (!n) {
              l.push(`HttpAuthScheme \`${r.schemeId}\` was not enabled for this service.`);
              continue;
            }
            const o = n.identityProvider(await t.identityProviderConfigProvider(e));
            if (!o) {
              l.push(`HttpAuthScheme \`${r.schemeId}\` did not have an IdentityProvider configured.`);
              continue;
            }
            const {
              identityProperties: i = {},
              signingProperties: u = {}
            } = r.propertiesExtractor?.(e, s) || {};
            r.identityProperties = Object.assign(r.identityProperties || {}, i), r.signingProperties = Object.assign(r.signingProperties || {}, u), c.selectedHttpAuthScheme = {
              httpAuthOption: r,
              identity: await o(r.identityProperties),
              signer: n.signer
            };
            break;
          }
          if (!c.selectedHttpAuthScheme) throw new Error(l.join("\n"));
          return r(o);
        },
        l = {
          step: "serialize",
          tags: ["HTTP_AUTH_SCHEME"],
          name: "httpAuthSchemeMiddleware",
          override: !0,
          relation: "before",
          toMiddleware: "endpointV2Middleware"
        },
        u = {
          step: "serialize",
          tags: ["HTTP_AUTH_SCHEME"],
          name: "httpAuthSchemeMiddleware",
          override: !0,
          relation: "before",
          toMiddleware: "serializerMiddleware"
        },
        d = e => e => {
          throw e;
        },
        p = (e, t) => {},
        m = e => (e, t) => async r => {
          if (!o.isInstance(r.request)) return e(r);
          const s = n(t).selectedHttpAuthScheme;
          if (!s) throw new Error("No HttpAuthScheme was selected: unable to sign request");
          const {
              httpAuthOption: {
                signingProperties: i = {}
              },
              identity: a,
              signer: c
            } = s,
            l = await e({
              ...r,
              request: await c.sign(r.request, a, i)
            }).catch((c.errorHandler || d)(i));
          return (c.successHandler || p)(l.response, i), l;
        },
        h = {
          step: "finalizeRequest",
          tags: ["HTTP_SIGNING"],
          name: "httpSigningMiddleware",
          aliases: ["apiKeyMiddleware", "tokenMiddleware", "awsAuthMiddleware"],
          override: !0,
          relation: "after",
          toMiddleware: "retryMiddleware"
        },
        f = async (e, t, r, n = e => e, ...s) => {
          let o = new e(r);
          return o = n(o) ?? o, await t.send(o, ...s);
        };
      const g = (e, t) => {
        let r = e;
        const n = t.split(".");
        for (const e of n) {
          if (!r || "object" != typeof r) return;
          r = r[e];
        }
        return r;
      };
      const y = e => function (t) {
          return _(t) && t.expiration.getTime() - Date.now() < e;
        },
        w = 3e5,
        v = y(w),
        _ = e => void 0 !== e.expiration;
      t.DefaultIdentityProviderConfig = class {
        authSchemes = new Map();
        constructor(e) {
          for (const t in e) {
            if (!s(e, t)) continue;
            const r = e[t];
            void 0 !== r && this.authSchemes.set(t, r);
          }
        }
        getIdentityProvider(e) {
          return this.authSchemes.get(e);
        }
      }, t.EXPIRATION_MS = w, t.HttpApiKeyAuthSigner = class {
        async sign(e, t, r) {
          if (!r) throw new Error("request could not be signed with `apiKey` since the `name` and `in` signer properties are missing");
          if (!r.name) throw new Error("request could not be signed with `apiKey` since the `name` signer property is missing");
          if (!r.in) throw new Error("request could not be signed with `apiKey` since the `in` signer property is missing");
          if (!t.apiKey) throw new Error("request could not be signed with `apiKey` since the `apiKey` is not defined");
          const n = o.clone(e);
          if (r.in === a.QUERY) n.query[r.name] = t.apiKey;else {
            if (r.in !== a.HEADER) throw new Error("request can only be signed with `apiKey` locations `query` or `header`, but found: `" + r.in + "`");
            n.headers[r.name] = r.scheme ? `${r.scheme} ${t.apiKey}` : t.apiKey;
          }
          return n;
        }
      }, t.HttpBearerAuthSigner = class {
        async sign(e, t, r) {
          const n = o.clone(e);
          if (!t.token) throw new Error("request could not be signed with `token` since the `token` is not defined");
          return n.headers.Authorization = `Bearer ${t.token}`, n;
        }
      }, t.NoAuthSigner = class {
        async sign(e, t, r) {
          return e;
        }
      }, t.createIsIdentityExpiredFunction = y, t.createPaginator = function (e, t, r, n, s) {
        return async function* (o, i, ...a) {
          const c = i;
          let l,
            u = o.startingToken ?? c[r],
            d = !0;
          for (; d;) {
            if (c[r] = u, s && (c[s] = c[s] ?? o.pageSize), !(o.client instanceof e)) throw new Error(`Invalid client, expected instance of ${e.name}`);
            l = await f(t, o.client, i, o.withCommand, ...a), yield l;
            const p = u;
            u = g(l, n), d = !(!u || o.stopOnSameToken && u === p);
          }
        };
      }, t.doesIdentityRequireRefresh = _, t.getHttpAuthSchemeEndpointRuleSetPlugin = (e, {
        httpAuthSchemeParametersProvider: t,
        identityProviderConfigProvider: r
      }) => ({
        applyToStack: n => {
          n.addRelativeTo(c(e, {
            httpAuthSchemeParametersProvider: t,
            identityProviderConfigProvider: r
          }), l);
        }
      }), t.getHttpAuthSchemePlugin = (e, {
        httpAuthSchemeParametersProvider: t,
        identityProviderConfigProvider: r
      }) => ({
        applyToStack: n => {
          n.addRelativeTo(c(e, {
            httpAuthSchemeParametersProvider: t,
            identityProviderConfigProvider: r
          }), u);
        }
      }), t.getHttpSigningPlugin = e => ({
        applyToStack: e => {
          e.addRelativeTo(m(), h);
        }
      }), t.httpAuthSchemeEndpointRuleSetMiddlewareOptions = l, t.httpAuthSchemeMiddleware = c, t.httpAuthSchemeMiddlewareOptions = u, t.httpSigningMiddleware = m, t.httpSigningMiddlewareOptions = h, t.isIdentityExpired = v, t.memoizeIdentityProvider = (e, t, r) => {
        if (void 0 === e) return;
        const n = "function" != typeof e ? async () => Promise.resolve(e) : e;
        let s,
          o,
          i,
          a = !1;
        const c = async e => {
          o || (o = n(e));
          try {
            s = await o, i = !0, a = !1;
          } finally {
            o = void 0;
          }
          return s;
        };
        return void 0 === t ? async e => (i && !e?.forceRefresh || (s = await c(e)), s) : async e => (i && !e?.forceRefresh || (s = await c(e)), a ? s : r(s) ? t(s) ? (await c(e), s) : s : (a = !0, s));
      }, t.normalizeProvider = e => {
        if ("function" == typeof e) return e;
        const t = Promise.resolve(e);
        return () => t;
      }, t.setFeature = function (e, t, r) {
        e.__smithy_context ? e.__smithy_context.features || (e.__smithy_context.features = {}) : e.__smithy_context = {
          features: {}
        }, e.__smithy_context.features[t] = r;
      };
    }