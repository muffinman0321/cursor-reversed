var init_context2 = __esm({
  "../../node_modules/.pnpm/@opentelemetry+api@1.9.0/node_modules/@opentelemetry/api/build/esm/api/context.js"() {
    init_NoopContextManager();
    init_global_utils();
    init_diag();
    __read4 = function (o, n) {
      var m2 = typeof Symbol === "function" && o[Symbol.iterator];
      if (!m2) return o;
      var i = m2.call(o),
        r,
        ar2 = [],
        e;
      try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar2.push(r.value);
      } catch (error3) {
        e = {
          error: error3
        };
      } finally {
        try {
          if (r && !r.done && (m2 = i["return"])) m2.call(i);
        } finally {
          if (e) throw e.error;
        }
      }
      return ar2;
    };
    __spreadArray4 = function (to3, from2, pack) {
      if (pack || arguments.length === 2) for (var i = 0, l = from2.length, ar2; i < l; i++) {
        if (ar2 || !(i in from2)) {
          if (!ar2) ar2 = Array.prototype.slice.call(from2, 0, i);
          ar2[i] = from2[i];
        }
      }
      return to3.concat(ar2 || Array.prototype.slice.call(from2));
    };
    API_NAME2 = "context";
    NOOP_CONTEXT_MANAGER = new NoopContextManager();
    ContextAPI = (function () {
      function ContextAPI2() {}
      ContextAPI2.getInstance = function () {
        if (!this._instance) {
          this._instance = new ContextAPI2();
        }
        return this._instance;
      };
      ContextAPI2.prototype.setGlobalContextManager = function (contextManager) {
        return registerGlobal(API_NAME2, contextManager, DiagAPI.instance());
      };
      ContextAPI2.prototype.active = function () {
        return this._getContextManager().active();
      };
      ContextAPI2.prototype.with = function (context2, fn, thisArg) {
        var _a18;
        var args = [];
        for (var _i2 = 3; _i2 < arguments.length; _i2++) {
          args[_i2 - 3] = arguments[_i2];
        }
        return (_a18 = this._getContextManager()).with.apply(_a18, __spreadArray4([context2, fn, thisArg], __read4(args), false));
      };
      ContextAPI2.prototype.bind = function (context2, target) {
        return this._getContextManager().bind(context2, target);
      };
      ContextAPI2.prototype._getContextManager = function () {
        return getGlobal(API_NAME2) || NOOP_CONTEXT_MANAGER;
      };
      ContextAPI2.prototype.disable = function () {
        this._getContextManager().disable();
        unregisterGlobal(API_NAME2, DiagAPI.instance());
      };
      return ContextAPI2;
    })();
  }
});
var TraceFlags;
var init_trace_flags = __esm({
  "../../node_modules/.pnpm/@opentelemetry+api@1.9.0/node_modules/@opentelemetry/api/build/esm/trace/trace_flags.js"() {
    (function (TraceFlags2) {
      TraceFlags2[TraceFlags2["NONE"] = 0] = "NONE";
      TraceFlags2[TraceFlags2["SAMPLED"] = 1] = "SAMPLED";
    })(TraceFlags || (TraceFlags = {}));
  }
});
var INVALID_SPANID, INVALID_TRACEID, INVALID_SPAN_CONTEXT;
var init_invalid_span_constants = __esm({
  "../../node_modules/.pnpm/@opentelemetry+api@1.9.0/node_modules/@opentelemetry/api/build/esm/trace/invalid-span-constants.js"() {
    init_trace_flags();
    INVALID_SPANID = "0000000000000000";
    INVALID_TRACEID = "00000000000000000000000000000000";
    INVALID_SPAN_CONTEXT = {
      traceId: INVALID_TRACEID,
      spanId: INVALID_SPANID,
      traceFlags: TraceFlags.NONE
    };
  }
});
var NonRecordingSpan;
var init_NonRecordingSpan = __esm({
  "../../node_modules/.pnpm/@opentelemetry+api@1.9.0/node_modules/@opentelemetry/api/build/esm/trace/NonRecordingSpan.js"() {
    init_invalid_span_constants();
    NonRecordingSpan = (function () {
      function NonRecordingSpan2(_spanContext) {
        if (_spanContext === void 0) {
          _spanContext = INVALID_SPAN_CONTEXT;
        }
        this._spanContext = _spanContext;
      }
      NonRecordingSpan2.prototype.spanContext = function () {
        return this._spanContext;
      };
      NonRecordingSpan2.prototype.setAttribute = function (_key, _value) {
        return this;
      };
      NonRecordingSpan2.prototype.setAttributes = function (_attributes) {
        return this;
      };
      NonRecordingSpan2.prototype.addEvent = function (_name, _attributes) {
        return this;
      };
      NonRecordingSpan2.prototype.addLink = function (_link) {
        return this;
      };
      NonRecordingSpan2.prototype.addLinks = function (_links) {
        return this;
      };
      NonRecordingSpan2.prototype.setStatus = function (_status) {
        return this;
      };
      NonRecordingSpan2.prototype.updateName = function (_name) {
        return this;
      };
      NonRecordingSpan2.prototype.end = function (_endTime) {};
      NonRecordingSpan2.prototype.isRecording = function () {
        return false;
      };
      NonRecordingSpan2.prototype.recordException = function (_exception, _time) {};
      return NonRecordingSpan2;
    })();
  }
});
function getSpan(context2) {
  return context2.getValue(SPAN_KEY) || void 0;
}
function getActiveSpan() {
  return getSpan(ContextAPI.getInstance().active());
}
function setSpan(context2, span) {
  return context2.setValue(SPAN_KEY, span);
}
function deleteSpan(context2) {
  return context2.deleteValue(SPAN_KEY);
}
function setSpanContext(context2, spanContext) {
  return setSpan(context2, new NonRecordingSpan(spanContext));
}
function getSpanContext(context2) {
  var _a18;
  return (_a18 = getSpan(context2)) === null || _a18 === void 0 ? void 0 : _a18.spanContext();
}
var SPAN_KEY;
var init_context_utils = __esm({
  "../../node_modules/.pnpm/@opentelemetry+api@1.9.0/node_modules/@opentelemetry/api/build/esm/trace/context-utils.js"() {
    init_context();
    init_NonRecordingSpan();
    init_context2();
    SPAN_KEY = createContextKey("OpenTelemetry Context Key SPAN");
  }
});
function isValidTraceId(traceId) {
  return VALID_TRACEID_REGEX.test(traceId) && traceId !== INVALID_TRACEID;
}
function isValidSpanId(spanId) {
  return VALID_SPANID_REGEX.test(spanId) && spanId !== INVALID_SPANID;
}
function isSpanContextValid(spanContext) {
  return isValidTraceId(spanContext.traceId) && isValidSpanId(spanContext.spanId);
}
function wrapSpanContext(spanContext) {
  return new NonRecordingSpan(spanContext);
}
var VALID_TRACEID_REGEX, VALID_SPANID_REGEX;
var init_spancontext_utils = __esm({
  "../../node_modules/.pnpm/@opentelemetry+api@1.9.0/node_modules/@opentelemetry/api/build/esm/trace/spancontext-utils.js"() {
    init_invalid_span_constants();
    init_NonRecordingSpan();
    VALID_TRACEID_REGEX = /^([0-9a-f]{32})$/i;
    VALID_SPANID_REGEX = /^[0-9a-f]{16}$/i;
  }
});
function isSpanContext(spanContext) {
  return typeof spanContext === "object" && typeof spanContext["spanId"] === "string" && typeof spanContext["traceId"] === "string" && typeof spanContext["traceFlags"] === "number";
}
var contextApi, NoopTracer;
var init_NoopTracer = __esm({
  "../../node_modules/.pnpm/@opentelemetry+api@1.9.0/node_modules/@opentelemetry/api/build/esm/trace/NoopTracer.js"() {
    init_context2();
    init_context_utils();
    init_NonRecordingSpan();
    init_spancontext_utils();
    contextApi = ContextAPI.getInstance();
    NoopTracer = (function () {
      function NoopTracer2() {}
      NoopTracer2.prototype.startSpan = function (name17, options2, context2) {
        if (context2 === void 0) {
          context2 = contextApi.active();
        }
        var root = Boolean(options2 === null || options2 === void 0 ? void 0 : options2.root);
        if (root) {
          return new NonRecordingSpan();
        }
        var parentFromContext = context2 && getSpanContext(context2);
        if (isSpanContext(parentFromContext) && isSpanContextValid(parentFromContext)) {
          return new NonRecordingSpan(parentFromContext);
        } else {
          return new NonRecordingSpan();
        }
      };
      NoopTracer2.prototype.startActiveSpan = function (name17, arg2, arg3, arg4) {
        var opts;
        var ctx;
        var fn;
        if (arguments.length < 2) {
          return;
        } else if (arguments.length === 2) {
          fn = arg2;
        } else if (arguments.length === 3) {
          opts = arg2;
          fn = arg3;
        } else {
          opts = arg2;
          ctx = arg3;
          fn = arg4;
        }
        var parentContext = ctx !== null && ctx !== void 0 ? ctx : contextApi.active();
        var span = this.startSpan(name17, opts, parentContext);
        var contextWithSpanSet = setSpan(parentContext, span);
        return contextApi.with(contextWithSpanSet, fn, void 0, span);
      };
      return NoopTracer2;
    })();
  }
});
var NOOP_TRACER, ProxyTracer;
var init_ProxyTracer = __esm({
  "../../node_modules/.pnpm/@opentelemetry+api@1.9.0/node_modules/@opentelemetry/api/build/esm/trace/ProxyTracer.js"() {
    init_NoopTracer();
    NOOP_TRACER = new NoopTracer();
    ProxyTracer = (function () {
      function ProxyTracer2(_provider, name17, version4, options2) {
        this._provider = _provider;
        this.name = name17;
        this.version = version4;
        this.options = options2;
      }
      ProxyTracer2.prototype.startSpan = function (name17, options2, context2) {
        return this._getTracer().startSpan(name17, options2, context2);
      };
      ProxyTracer2.prototype.startActiveSpan = function (_name, _options, _context, _fn) {
        var tracer = this._getTracer();
        return Reflect.apply(tracer.startActiveSpan, tracer, arguments);
      };
      ProxyTracer2.prototype._getTracer = function () {
        if (this._delegate) {
          return this._delegate;
        }
        var tracer = this._provider.getDelegateTracer(this.name, this.version, this.options);
        if (!tracer) {
          return NOOP_TRACER;
        }
        this._delegate = tracer;
        return this._delegate;
      };
      return ProxyTracer2;
    })();
  }
});
var NoopTracerProvider;
var init_NoopTracerProvider = __esm({
  "../../node_modules/.pnpm/@opentelemetry+api@1.9.0/node_modules/@opentelemetry/api/build/esm/trace/NoopTracerProvider.js"() {
    init_NoopTracer();
    NoopTracerProvider = (function () {
      function NoopTracerProvider2() {}
      NoopTracerProvider2.prototype.getTracer = function (_name, _version, _options) {
        return new NoopTracer();
      };
      return NoopTracerProvider2;
    })();
  }
});
var NOOP_TRACER_PROVIDER, ProxyTracerProvider;
var init_ProxyTracerProvider = __esm({
  "../../node_modules/.pnpm/@opentelemetry+api@1.9.0/node_modules/@opentelemetry/api/build/esm/trace/ProxyTracerProvider.js"() {
    init_ProxyTracer();
    init_NoopTracerProvider();
    NOOP_TRACER_PROVIDER = new NoopTracerProvider();
    ProxyTracerProvider = (function () {
      function ProxyTracerProvider2() {}
      ProxyTracerProvider2.prototype.getTracer = function (name17, version4, options2) {
        var _a18;
        return (_a18 = this.getDelegateTracer(name17, version4, options2)) !== null && _a18 !== void 0 ? _a18 : new ProxyTracer(this, name17, version4, options2);
      };
      ProxyTracerProvider2.prototype.getDelegate = function () {
        var _a18;
        return (_a18 = this._delegate) !== null && _a18 !== void 0 ? _a18 : NOOP_TRACER_PROVIDER;
      };
      ProxyTracerProvider2.prototype.setDelegate = function (delegate) {
        this._delegate = delegate;
      };
      ProxyTracerProvider2.prototype.getDelegateTracer = function (name17, version4, options2) {
        var _a18;
        return (_a18 = this._delegate) === null || _a18 === void 0 ? void 0 : _a18.getTracer(name17, version4, options2);
      };
      return ProxyTracerProvider2;
    })();
  }
});
var SpanKind;
var init_span_kind = __esm({
  "../../node_modules/.pnpm/@opentelemetry+api@1.9.0/node_modules/@opentelemetry/api/build/esm/trace/span_kind.js"() {
    (function (SpanKind3) {
      SpanKind3[SpanKind3["INTERNAL"] = 0] = "INTERNAL";
      SpanKind3[SpanKind3["SERVER"] = 1] = "SERVER";
      SpanKind3[SpanKind3["CLIENT"] = 2] = "CLIENT";
      SpanKind3[SpanKind3["PRODUCER"] = 3] = "PRODUCER";
      SpanKind3[SpanKind3["CONSUMER"] = 4] = "CONSUMER";
    })(SpanKind || (SpanKind = {}));
  }
});
var SpanStatusCode;
var init_status = __esm({
  "../../node_modules/.pnpm/@opentelemetry+api@1.9.0/node_modules/@opentelemetry/api/build/esm/trace/status.js"() {
    (function (SpanStatusCode2) {
      SpanStatusCode2[SpanStatusCode2["UNSET"] = 0] = "UNSET";
      SpanStatusCode2[SpanStatusCode2["OK"] = 1] = "OK";
      SpanStatusCode2[SpanStatusCode2["ERROR"] = 2] = "ERROR";
    })(SpanStatusCode || (SpanStatusCode = {}));
  }
});
var context;
var init_context_api = __esm({
  "../../node_modules/.pnpm/@opentelemetry+api@1.9.0/node_modules/@opentelemetry/api/build/esm/context-api.js"() {
    init_context2();
    context = ContextAPI.getInstance();
  }
});
var API_NAME3, TraceAPI;
var init_trace = __esm({
  "../../node_modules/.pnpm/@opentelemetry+api@1.9.0/node_modules/@opentelemetry/api/build/esm/api/trace.js"() {
    init_global_utils();
    init_ProxyTracerProvider();
    init_spancontext_utils();
    init_context_utils();
    init_diag();
    API_NAME3 = "trace";
    TraceAPI = (function () {
      function TraceAPI2() {
        this._proxyTracerProvider = new ProxyTracerProvider();
        this.wrapSpanContext = wrapSpanContext;
        this.isSpanContextValid = isSpanContextValid;
        this.deleteSpan = deleteSpan;
        this.getSpan = getSpan;
        this.getActiveSpan = getActiveSpan;
        this.getSpanContext = getSpanContext;
        this.setSpan = setSpan;
        this.setSpanContext = setSpanContext;
      }
      TraceAPI2.getInstance = function () {
        if (!this._instance) {
          this._instance = new TraceAPI2();
        }
        return this._instance;
      };
      TraceAPI2.prototype.setGlobalTracerProvider = function (provider) {
        var success = registerGlobal(API_NAME3, this._proxyTracerProvider, DiagAPI.instance());
        if (success) {
          this._proxyTracerProvider.setDelegate(provider);
        }
        return success;
      };
      TraceAPI2.prototype.getTracerProvider = function () {
        return getGlobal(API_NAME3) || this._proxyTracerProvider;
      };
      TraceAPI2.prototype.getTracer = function (name17, version4) {
        return this.getTracerProvider().getTracer(name17, version4);
      };
      TraceAPI2.prototype.disable = function () {
        unregisterGlobal(API_NAME3, DiagAPI.instance());
        this._proxyTracerProvider = new ProxyTracerProvider();
      };
      return TraceAPI2;
    })();
  }
});
var trace;
var init_trace_api = __esm({
  "../../node_modules/.pnpm/@opentelemetry+api@1.9.0/node_modules/@opentelemetry/api/build/esm/trace-api.js"() {
    init_trace();
    trace = TraceAPI.getInstance();
  }
});
var init_esm = __esm({
  "../../node_modules/.pnpm/@opentelemetry+api@1.9.0/node_modules/@opentelemetry/api/build/esm/index.js"() {
    init_span_kind();
    init_status();
    init_spancontext_utils();
    init_context_api();
    init_trace_api();
  }
});
var BYTE_TO_HEX, ID_ENTROPY_POOL, idEntropyPoolOffset;
var init_browser_bridge = __esm({
  "../context/dist/browser-bridge.js"() {
    "use strict";

    BYTE_TO_HEX = Array.from({
      length: 256
    }, (_2, byte) => byte.toString(16).padStart(2, "0"));
    ID_ENTROPY_POOL = new Uint8Array(1024);
    idEntropyPoolOffset = ID_ENTROPY_POOL.length;
  }
});
function createKey(name17, defaultValue) {
  return {
    symbol: name17,
    defaultValue
  };
}
function createChildController(parentSignal) {
  const controller = new AbortController();
  if (parentSignal.aborted) {
    controller.abort(parentSignal.reason);
    return controller;
  }
  const propagate = () => controller.abort(parentSignal.reason);
  parentSignal.addEventListener("abort", propagate, {
    once: true
  });
  return {
    signal: controller.signal,
    abort(reason) {
      parentSignal.removeEventListener("abort", propagate);
      controller.abort(reason);
    }
  };
}
function createContext() {
  return new ContextImpl();
}
function wait(ctx) {
  return new Promise(resolve31 => {
    if (ctx.canceled) {
      resolve31();
      return;
    }
    ctx.signal.addEventListener("abort", () => resolve31(), {
      once: true
    });
  });
}
var ContextImpl;
var init_core = __esm({
  "../context/dist/core.js"() {
    "use strict";

    ContextImpl = class _ContextImpl {
      constructor(parent, signal, values, name17) {
        this.parent = parent;
        this.values = values || new Map();
        this.name = name17;
        if (signal) {
          this.signal = signal;
        } else if (parent) {
          this.signal = parent.signal;
        } else {
          this.signal = new AbortController().signal;
        }
      }
      get canceled() {
        return this.signal.aborted;
      }
      get reason() {
        return this.signal.reason;
      }
      get(key) {
        if (this.values.has(key.symbol)) {
          return this.values.get(key.symbol);
        }
        if (this.parent) {
          return this.parent.get(key);
        }
        return key.defaultValue;
      }
      with(key, value) {
        const newValues = new Map(this.values);
        newValues.set(key.symbol, value);
        return new _ContextImpl(this, void 0, newValues);
      }
      withCancel() {
        const controller = createChildController(this.signal);
        const ctx = new _ContextImpl(this, controller.signal);
        return [ctx, reason => controller.abort(reason)];
      }
      withTimeout(ms2) {
        const controller = createChildController(this.signal);
        const ctx = new _ContextImpl(this, controller.signal);
        const timeoutId = setTimeout(() => {
          controller.abort(new Error("context deadline exceeded"));
        }, ms2);
        controller.signal.addEventListener("abort", () => {
          clearTimeout(timeoutId);
        }, {
          once: true
        });
        return ctx;
      }
      withDeadline(deadline) {
        const ms2 = deadline.getTime() - Date.now();
        if (ms2 <= 0) {
          const controller = createChildController(this.signal);
          controller.abort(new Error("context deadline exceeded"));
          return new _ContextImpl(this, controller.signal);
        }
        return this.withTimeout(ms2);
      }
      withTimeoutAndCancel(ms2) {
        const [cancelCtx, cancel] = this.withCancel();
        const timeoutCtx = cancelCtx.withTimeout(ms2);
        return [timeoutCtx, cancel];
      }
      withName(name17) {
        return new _ContextImpl(this, void 0, void 0, name17);
      }
      withDetached() {
        return new _ContextImpl(this, new AbortController().signal);
      }
      getParent() {
        return this.parent;
      }
      getPath() {
        const path57 = [];
        let current = this;
        while (current) {
          if (current.name) {
            path57.unshift(current.name);
          }
          current = current.getParent();
        }
        return path57;
      }
    };
  }
});
function shouldUseColors(useColors) {
  if (typeof useColors === "boolean") {
    return useColors;
  }
  if (typeof process === "undefined") {
    return false;
  }
  const env = process.env ?? {};
  if ("NO_COLOR" in env) {
    return false;
  }
  if (env.TERM === "dumb") {
    return false;
  }
  const forceColor = env.FORCE_COLOR;
  if (forceColor === "1" || forceColor === "true") {
    return true;
  }
  if (forceColor === "0") {
    return false;
  }
  return Boolean(process.stdout?.isTTY);
}
function createColorPalette(enabled) {
  const reset = "\x1B[0m";
  const withCodes = codes => value => enabled ? `\x1B[${codes.join(";")}m${value}${reset}` : value;
  const dim = withCodes([2]);
  const gray = withCodes([90]);
  const red = withCodes([31]);
  const green = withCodes([32]);
  const yellow = withCodes([33]);
  const blue = withCodes([34]);
  const magenta = withCodes([35]);
  const cyan = withCodes([36]);
  const bold = withCodes([1]);
  const boldRed = withCodes([1, 31]);
  return {
    dim,
    gray,
    red,
    green,
    yellow,
    blue,
    magenta,
    cyan,
    bold,
    level: (level, value) => {
      switch (level) {
        case "debug":
          return magenta(value);
        case "info":
          return blue(value);
        case "warn":
          return yellow(value);
        case "error":
          return boldRed(value);
        default:
          {
            const _exhaustiveCheck = level;
            return _exhaustiveCheck;
          }
      }
    }
  };
}
function resolveRenderOptions(options2) {
  return {
    indent: " ".repeat(options2.indent ?? DEFAULT_INDENT),
    maxDepth: options2.maxDepth ?? DEFAULT_MAX_DEPTH,
    maxEntries: options2.maxEntries ?? DEFAULT_MAX_ENTRIES,
    maxArrayLength: options2.maxArrayLength ?? DEFAULT_MAX_ARRAY_LENGTH,
    maxStringLength: options2.maxStringLength ?? DEFAULT_MAX_STRING_LENGTH,
    includeTimestamp: options2.includeTimestamp ?? true,
    includeContextPath: options2.includeContextPath ?? true,
    inlineSerializer: options2.inlineSerializer
  };
}
function formatTimestamp(timestamp2) {
  return timestamp2.toISOString().slice(11, 23);
}
function isContext(value) {
  return typeof value === "object" && value !== null && "getPath" in value && typeof value.getPath === "function";
}
function isErrorLike(value) {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  return "message" in value || "stack" in value || "name" in value || "cause" in value;
}
function isInlineSummary(value) {
  return typeof value === "object" && value !== null && value.kind === "summary" && typeof value.summary === "string";
}
function truncateString(value, maxLength) {
  if (value.length <= maxLength) {
    return value;
  }
  return `${value.slice(0, maxLength)}...`;
}
function applyInlineSerializer(value, options2, path57, depth) {
  if (!options2.inlineSerializer) {
    return value;
  }
  try {
    const serialized = options2.inlineSerializer(value, {
      path: path57,
      depth
    });
    return serialized === void 0 ? value : serialized;
  } catch {
    return value;
  }
}
function formatInlineValue(value, options2, colors, depth, seen, path57) {
  const serialized = applyInlineSerializer(value, options2, path57, depth);
  if (isInlineSummary(serialized)) {
    return colors.dim(`<${serialized.summary}>`);
  }
  value = serialized;
  if (value === null) {
    return colors.gray("null");
  }
  if (value === void 0) {
    return colors.gray("undefined");
  }
  if (typeof value === "string") {
    const truncated = truncateString(value, options2.maxStringLength);
    return colors.green(JSON.stringify(truncated));
  }
  if (typeof value === "number") {
    return colors.yellow(String(value));
  }
  if (typeof value === "boolean") {
    return colors.magenta(String(value));
  }
  if (typeof value === "bigint") {
    return colors.yellow(`${value}n`);
  }
  if (typeof value === "symbol") {
    return colors.cyan(value.toString());
  }
  if (typeof value === "function") {
    const name17 = value.name ? ` ${value.name}` : "";
    return colors.dim(`[Function${name17}]`);
  }
  if (value instanceof Date) {
    const iso = Number.isNaN(value.getTime()) ? "Invalid Date" : value.toISOString();
    return colors.green(iso);
  }
  if (value instanceof RegExp) {
    return colors.cyan(value.toString());
  }
  if (isErrorLike(value)) {
    return formatErrorSummary(value, options2, colors, depth, seen, path57);
  }
  if (Array.isArray(value)) {
    return formatInlineArray(value, options2, colors, depth, seen, path57);
  }
  if (typeof ArrayBuffer !== "undefined" && value instanceof ArrayBuffer) {
    return colors.dim(`ArrayBuffer(${value.byteLength})`);
  }
  if (typeof ArrayBuffer !== "undefined" && typeof ArrayBuffer.isView === "function" && ArrayBuffer.isView(value)) {
    const typedArray = value;
    const label = typedArray.constructor?.name ?? "TypedArray";
    return colors.dim(`${label}(${typedArray.byteLength})`);
  }
  if (value instanceof Map) {
    return formatInlineMap(value, options2, colors, depth, seen, path57);
  }
  if (value instanceof Set) {
    return formatInlineArray(Array.from(value.values()), options2, colors, depth, seen, path57);
  }
  return formatInlineObject(value, options2, colors, depth, seen, path57);
}
function formatErrorSummary(error3, options2, colors, depth, seen, path57) {
  const errorObj = error3;
  if (seen.has(errorObj)) {
    return colors.dim("[Circular]");
  }
  seen.add(errorObj);
  const name17 = typeof error3.name === "string" ? error3.name : "Error";
  const message = typeof error3.message === "string" ? error3.message : "";
  const summary = message ? `${name17}: ${message}` : name17;
  let result = colors.red(summary);
  if ("cause" in error3 && error3.cause !== void 0) {
    const causeValue = formatInlineValue(error3.cause, options2, colors, depth + 1, seen, path57.concat("cause"));
    result = `${result} ${colors.dim("cause=")}${causeValue}`;
  }
  seen.delete(errorObj);
  return result;
}
function formatInlineArray(value, options2, colors, depth, seen, path57) {
  if (depth >= options2.maxDepth) {
    return colors.dim(`[Array(${value.length})]`);
  }
  if (seen.has(value)) {
    return colors.dim("[Circular]");
  }
  seen.add(value);
  if (value.length === 0) {
    const empty = colors.dim("[]");
    seen.delete(value);
    return empty;
  }
  const limit = Math.min(value.length, options2.maxArrayLength);
  const items = value.slice(0, limit).map((entry, index) => formatInlineValue(entry, options2, colors, depth + 1, seen, path57.concat(index)));
  if (value.length > limit) {
    items.push(colors.dim(`... ${value.length - limit} more`));
  }
  const separator = colors.dim(", ");
  const result = `${colors.dim("[")}${items.join(separator)}${colors.dim("]")}`;
  seen.delete(value);
  return result;
}
function formatInlineMap(value, options2, colors, depth, seen, path57) {
  if (depth >= options2.maxDepth) {
    return colors.dim(`Map(${value.size})`);
  }
  if (seen.has(value)) {
    return colors.dim("[Circular]");
  }
  seen.add(value);
  const entries = Array.from(value.entries());
  const limit = Math.min(entries.length, options2.maxEntries);
  const items = entries.slice(0, limit).map(([key, entryValue]) => {
    const keyValue = formatInlineValue(key, options2, colors, depth + 1, seen, path57.concat("<key>"));
    const renderedValue = formatInlineValue(entryValue, options2, colors, depth + 1, seen, path57.concat(String(key)));
    return `${keyValue} ${colors.dim("=>")} ${renderedValue}`;
  });
  if (entries.length > limit) {
    items.push(colors.dim(`... ${entries.length - limit} more`));
  }
  const separator = colors.dim(", ");
  const result = `${colors.dim("Map{")}${items.join(separator)}${colors.dim("}")}`;
  seen.delete(value);
  return result;
}
function formatInlineObject(value, options2, colors, depth, seen, path57) {
  if (depth >= options2.maxDepth) {
    const label = value?.constructor?.name ?? "Object";
    return colors.dim(`[${label}]`);
  }
  if (seen.has(value)) {
    return colors.dim("[Circular]");
  }
  seen.add(value);
  const entries = Object.entries(value);
  if (entries.length === 0) {
    const empty = colors.dim("{}");
    seen.delete(value);
    return empty;
  }
  const limit = Math.min(entries.length, options2.maxEntries);
  const items = entries.slice(0, limit).map(([key, entryValue]) => {
    const renderedValue = formatInlineValue(entryValue, options2, colors, depth + 1, seen, path57.concat(key));
    return `${colors.cyan(key)}: ${renderedValue}`;
  });
  if (entries.length > limit) {
    items.push(colors.dim(`... ${entries.length - limit} more`));
  }
  const separator = colors.dim(", ");
  const result = `${colors.dim("{")}${items.join(separator)}${colors.dim("}")}`;
  seen.delete(value);
  return result;
}
function createPrettyTerminalLoggerBackend(options2 = {}) {
  const renderOptions = resolveRenderOptions(options2);
  const colors = createColorPalette(shouldUseColors(options2.useColors));
  const outputConsole = options2.console ?? console;
  return {
    log: (_ctx, entry) => {
      const parts = [];
      if (renderOptions.includeTimestamp) {
        parts.push(colors.dim(formatTimestamp(entry.timestamp)));
      }
      const levelLabel = entry.level.toUpperCase().padEnd(5);
      parts.push(colors.level(entry.level, levelLabel));
      const message = entry.level === "error" ? colors.bold(entry.message) : entry.message;
      parts.push(message);
      if (renderOptions.includeContextPath && isContext(entry.context)) {
        const path57 = entry.context.getPath();
        if (path57.length > 0) {
          parts.push(colors.dim(`ctx=${path57.join("/")}`));
        }
      }
      const seen = new WeakSet();
      if (!isContext(entry.context) && entry.context && Object.keys(entry.context).length > 0) {
        const contextValue = formatInlineValue(entry.context, renderOptions, colors, 0, seen, ["context"]);
        parts.push(`${colors.dim("context=")}${contextValue}`);
      }
      if (entry.metadata && Object.keys(entry.metadata).length > 0) {
        const metaValue = formatInlineValue(entry.metadata, renderOptions, colors, 0, seen, ["metadata"]);
        parts.push(`${colors.dim("meta=")}${metaValue}`);
      }
      const outputLines = [parts.join(" ")];
      if (entry.error !== void 0) {
        const errorValue = isErrorLike(entry.error) ? formatErrorSummary(entry.error, renderOptions, colors, 0, seen, ["error"]) : formatInlineValue(entry.error, renderOptions, colors, 0, seen, ["error"]);
        outputLines[0] = `${outputLines[0]} ${colors.dim("error=")}${errorValue}`;
        if (isErrorLike(entry.error) && typeof entry.error.stack === "string") {
          const stackLines = entry.error.stack.split("\n").slice(1);
          for (const line of stackLines) {
            const trimmed = line.trim();
            if (trimmed) {
              outputLines.push(`${renderOptions.indent}${colors.dim(trimmed)}`);
            }
          }
        }
      }
      const output = outputLines.join("\n");
      switch (entry.level) {
        case "debug":
        case "info":
          outputConsole.log(output);
          break;
        case "warn":
          outputConsole.warn(output);
          break;
        case "error":
          outputConsole.error(output);
          break;
        default:
          {
            const _exhaustiveCheck = entry.level;
            throw new Error(`Unhandled log level: ${_exhaustiveCheck}`);
          }
      }
    }
  };
}
function setDefaultLoggerBackend(backend) {
  defaultLoggerBackendImpl = backend;
}
function getLoggerBackend(ctx) {
  return ctx.get(loggerKey);
}
function createLogger(name17) {
  function log5(ctx, entry) {
    const timestamp2 = new Date();
    const logger157 = getLoggerBackend(ctx);
    logger157.log(ctx, {
      ...entry,
      timestamp: timestamp2,
      logger: name17
    });
  }
  return {
    debug: (ctx, message, metadata) => {
      log5(ctx, {
        level: "debug",
        message,
        context: ctx,
        metadata
      });
    },
    info: (ctx, message, metadata) => {
      log5(ctx, {
        level: "info",
        message,
        context: ctx,
        metadata
      });
    },
    warn: (ctx, message, metadata) => {
      log5(ctx, {
        level: "warn",
        message,
        context: ctx,
        metadata
      });
    },
    error: (ctx, message, error3, metadata) => {
      log5(ctx, {
        level: "error",
        message,
        context: ctx,
        error: error3,
        metadata
      });
    }
  };
}
function createLoggerMiddleware(backend, attributes) {
  return {
    log: (ctx, entry) => {
      backend.log(ctx, {
        ...entry,
        metadata: {
          ...attributes,
          ...entry.metadata
        }
      });
    }
  };
}
function withLogAttributes(ctx, attributes) {
  return ctx.with(loggerKey, createLoggerMiddleware(ctx.get(loggerKey), {
    ...attributes
  }));
}
var DEFAULT_INDENT, DEFAULT_MAX_DEPTH, DEFAULT_MAX_ENTRIES, DEFAULT_MAX_ARRAY_LENGTH, DEFAULT_MAX_STRING_LENGTH, defaultLoggerBackendImpl, defaultLoggerBackend, loggerKey;
var init_logger = __esm({
  "../context/dist/logger.js"() {
    "use strict";

    init_dist();
    DEFAULT_INDENT = 2;
    DEFAULT_MAX_DEPTH = 6;
    DEFAULT_MAX_ENTRIES = 50;
    DEFAULT_MAX_ARRAY_LENGTH = 40;
    DEFAULT_MAX_STRING_LENGTH = 200;
    defaultLoggerBackendImpl = createPrettyTerminalLoggerBackend();
    defaultLoggerBackend = {
      log: (ctx, entry) => defaultLoggerBackendImpl.log(ctx, entry)
    };
    loggerKey = createKey(Symbol("loggerBackend"), defaultLoggerBackend);
  }
});
function copyInheritableAttributes(span, ctx) {
  const inherited = ctx.get(INHERITABLE_SPAN_ATTRIBUTES_KEY);
  for (const key in inherited) {
    const value = inherited[key];
    if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
      span.setAttribute(key, value);
    }
  }
}
function isChildSpanNameSuppressed(spanName) {
  return childSpanSuppressionPredicate?.(spanName) ?? false;
}
function resolveSpanName(ctx) {
  return ctx.name || "anonymous-context";
}
function isChildSpanSuppressed(ctx, parentSpan) {
  if (!parentSpan) {
    return false;
  }
  return ctx.get(SUPPRESS_CHILD_SPANS_KEY) || isChildSpanNameSuppressed(resolveSpanName(ctx));
}
function getTracer(name17 = "context-tracer") {
  return trace.getTracer(name17);
}
function withSpan(ctx, options2) {
  const tracer = getTracer();
  const parentSpan = ctx.get(SPAN_KEY2);
  if (isChildSpanSuppressed(ctx, parentSpan)) {
    return ctx;
  }
  const spanName = resolveSpanName(ctx);
  let span;
  if (parentSpan) {
    const parentCtx = trace.setSpan(context.active(), parentSpan);
    span = tracer.startSpan(spanName, options2, parentCtx);
  } else {
    span = tracer.startSpan(spanName, options2);
  }
  copyInheritableAttributes(span, ctx);
  const startMs = Date.now();
  let ctxWith = ctx.with(SPAN_KEY2, span);
  if (!parentSpan) {
    ctxWith = ctxWith.with(ROOT_SPAN_KEY, span).with(ROOT_SPAN_START_MS_KEY, startMs);
  }
  return ctxWith;
}
function getSpan2(ctx) {
  return ctx.get(SPAN_KEY2);
}
function withSuppressedChildSpans(ctx) {
  return ctx.with(SUPPRESS_CHILD_SPANS_KEY, true);
}
function withInheritableAttribute(ctx, key, value) {
  const existing = ctx.get(INHERITABLE_SPAN_ATTRIBUTES_KEY);
  const span = getSpan2(ctx);
  if (span && value !== null) {
    span.setAttribute(key, value);
  }
  return ctx.with(INHERITABLE_SPAN_ATTRIBUTES_KEY, {
    ...existing,
    [key]: value
  });
}
function getSpanContextData(ctx) {
  try {
    const span = getSpan2(ctx);
    if (!span) {
      return void 0;
    }
    const sc = span.spanContext();
    const isSuppressed = ctx.get(SUPPRESS_CHILD_SPANS_KEY);
    return {
      traceId: sc.traceId,
      spanId: sc.spanId,
      traceFlags: isSuppressed ? 0 : sc.traceFlags,
      traceState: sc.traceState?.toString()
    };
  } catch {
    return void 0;
  }
}
function activeOtelSpanAls() {
  return globalThis[ACTIVE_OTEL_SPAN_ALS];
}
function runWithActiveOtelSpan(span, fn) {
  const bound = () => context.with(trace.setSpan(context.active(), span), fn);
  const als = activeOtelSpanAls();
  return als === void 0 ? bound() : als.run(span, bound);
}
async function runWithSpan(ctx, fn, options2) {
  const parentSpan = getSpan2(ctx);
  if (parentSpan && isChildSpanSuppressed(ctx, parentSpan)) {
    return runWithActiveOtelSpan(parentSpan, () => fn(ctx, parentSpan));
  }
  const ctxWithSpan = withSpan(ctx, options2);
  const span = getSpan2(ctxWithSpan);
  try {
    const result = await runWithActiveOtelSpan(span, () => fn(ctxWithSpan, span));
    span.setStatus({
      code: 1
    });
    return result;
  } catch (error3) {
    const message = describeThrownValue(error3);
    span.recordException(error3 instanceof Error ? error3 : new Error(message));
    span.setStatus({
      code: 2,
      message
    });
    throw error3;
  } finally {
    span.end();
  }
}
function describeThrownValue(error3) {
  if (error3 instanceof Error) {
    return error3.message;
  }
  if (typeof error3 === "string") {
    return error3;
  }
  if (error3 === null || error3 === void 0) {
    return String(error3);
  }
  if (typeof error3 === "object") {
    const maybeMessage = error3.message;
    if (typeof maybeMessage === "string" && maybeMessage.length > 0) {
      return maybeMessage;
    }
    try {
      const json2 = JSON.stringify(error3);
      if (json2 !== void 0 && json2 !== "{}") {
        return json2;
      }
    } catch {}
  }
  return String(error3);
}