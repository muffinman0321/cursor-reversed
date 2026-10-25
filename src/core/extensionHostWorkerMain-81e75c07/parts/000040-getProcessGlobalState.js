function getProcessGlobalState() {
  return globalThis._CURSOR_SENTRY;
}
function makeDefaultTransport() {
  return {
    send: function (a) {
      const n = getProcessGlobalState().buffer;
      return n.length < 64 && n.push(a), Promise.resolve({
        statusCode: 200
      });
    },
    flush: function (a) {
      return Promise.resolve(!0);
    }
  };
}
globalThis._CURSOR_SENTRY === void 0 && (globalThis._CURSOR_SENTRY = {
  buffer: [],
  enabled: !0,
  allowCrashReportsWhenDisabled: !1,
  loggerSampleRate: 1,
  sentry: void 0,
  trace2SampleRate: BuildFlags.developmentTooling ? 1 : .01,
  internalSampleRate: 1,
  profilesSampleRate: 0,
  jsonStringifySampleRate: 0,
  replaysSessionSampleRate: 0,
  isInternalUser: !1,
  transport: makeDefaultTransport()
});
var observer;
function isLiveRequestTraceObserverActive() {
  return observer !== void 0;
}
function shouldForceLiveRequestTraceSpan(e) {
  return observer !== void 0 && e === "agent.request";
}
function snapshotNativeSpan(e) {
  return {
    traceId: e.traceId,
    spanId: e.spanId,
    parentSpanId: e.parentSpanId,
    name: e.name,
    startTime: e.startTime,
    endTime: e.endTime,
    attributes: e.attributes,
    error: e.status?.code === 2
  };
}
function notifyLiveRequestTraceSpanStarted(e) {
  try {
    observer?.spanStarted(snapshotNativeSpan(e));
  } catch {}
}
function notifyLiveRequestTraceSpanEnded(e) {
  try {
    observer?.spanEnded(snapshotNativeSpan(e));
  } catch {}
}
function notifyLiveRequestTraceSpanUpdated(e) {
  try {
    observer?.spanUpdated(snapshotNativeSpan(e));
  } catch {}
}
var DEFAULT_MAX_BUFFER = 1e3,
  DEFAULT_TOP_SPAN_NAMES_LIMIT = 20,
  SpanCollectorInternal = class {
    constructor() {
      this._buffer = [], this._droppedByName = new Map(), this._dropped = 0, this._totalSeen = 0, this._maxBuffer = DEFAULT_MAX_BUFFER, this._random = Math.random;
    }
    configure(e) {
      e.maxBuffer !== void 0 && (this._maxBuffer = e.maxBuffer), e.random !== void 0 && (this._random = e.random);
    }
    collect(e) {
      if (!e || !getProcessGlobalState().enabled) return;
      const a = "traceId" in e && typeof e.traceId == "string" && !("createChild" in e) ? e : this._convert(e);
      if (this._totalSeen++, this._buffer.length < this._maxBuffer) {
        this._buffer.push(a);
        return;
      }
      const n = Math.floor(this._random() * this._totalSeen),
        t = n < this._maxBuffer ? this._replaceAt(n, a) : a;
      this._incrementCount(this._droppedByName, t.name), this._dropped++;
    }
    takeAll() {
      const e = this._buffer,
        a = this._dropped,
        n = new Map();
      for (const r of e) this._incrementCount(n, r.name);
      const t = this._topCounts(n),
        s = this._topCounts(this._droppedByName);
      return this._buffer = [], this._droppedByName.clear(), this._dropped = 0, this._totalSeen = 0, {
        spans: e,
        dropped: a,
        topEmittedNames: t,
        topDroppedNames: s,
        totalEmittedAttributeCount: e.reduce((r, o) => r + Object.keys(o.attributes).length, 0)
      };
    }
    _replaceAt(e, a) {
      const n = this._buffer[e];
      return this._buffer[e] = a, n;
    }
    _convert(e) {
      return {
        traceId: e.traceId,
        spanId: e.spanId,
        parentSpanId: e.parentSpanId,
        name: e.name,
        startTime: e.startTime,
        endTime: e.endTime ?? Date.now(),
        attributes: e.attributes,
        error: e.status?.code === 2,
        traceState: e.traceState,
        flags: e.traceFlags,
        kind: e.kind,
        statusCode: e.status?.code,
        statusMessage: e.status?.message,
        links: e.links.map(a => ({
          traceId: a.traceId,
          spanId: a.spanId,
          attributes: a.attributes,
          traceState: a.traceState,
          flags: a.flags
        }))
      };
    }
    _incrementCount(e, a) {
      e.set(a, (e.get(a) ?? 0) + 1);
    }
    _topCounts(e, a = DEFAULT_TOP_SPAN_NAMES_LIMIT) {
      return [...e.entries()].sort((n, t) => t[1] - n[1] || n[0].localeCompare(t[0])).slice(0, a).map(([n, t]) => ({
        name: n,
        count: t
      }));
    }
  },
  TraceSpanCollector = new SpanCollectorInternal(),
  _registeredRecorder;
function getSpanSleepWakeRecorder() {
  return _registeredRecorder;
}
var StatusCode = (e => (e[e.UNSPECIFIED = 0] = "UNSPECIFIED", e[e.OK = 1] = "OK", e[e.ERROR = 2] = "ERROR", e))(StatusCode || {}),
  spanPerformanceTraceDelegate,
  HEX_LOOKUP = new Array(256);
for (let e = 0; e < 256; e++) HEX_LOOKUP[e] = (e < 16 ? "0" : "") + e.toString(16);
var ENTROPY_POOL_SIZE = 4096,
  ENTROPY_POOL_HEX_SIZE = ENTROPY_POOL_SIZE * 2,
  hexPool = "",
  hexOffset = ENTROPY_POOL_HEX_SIZE;
function fillEntropyPool() {
  const e = new Uint8Array(ENTROPY_POOL_SIZE);
  crypto.getRandomValues(e);
  let a = "";
  for (let n = 0; n < ENTROPY_POOL_SIZE; n++) a += HEX_LOOKUP[e[n]];
  hexPool = a, hexOffset = 0;
}
function generateRandomHexString(e) {
  if (e > ENTROPY_POOL_HEX_SIZE) {
    const n = new Uint8Array(e / 2);
    crypto.getRandomValues(n);
    let t = "";
    for (let s = 0; s < n.length; s++) t += HEX_LOOKUP[n[s]];
    return t;
  }
  hexOffset + e > ENTROPY_POOL_HEX_SIZE && fillEntropyPool();
  const a = hexPool.slice(hexOffset, hexOffset + e);
  return hexOffset += e, a;
}
var Span = class is {
  constructor(a) {
    if (this._attributes = {}, this._inheritableAttributes = {}, this._kind = 1, this._links = [], this._traceFlags = 1, this._ended = !1, this._name = a.name, this._traceId = a.traceId || this._generateTraceId(), this._spanId = a.spanId || this._generateSpanId(), this._parentSpanId = a.parentSpanId, this._kind = a.kind || 1, this._startTime = a.startTime || Date.now(), this._traceFlags = a.traceFlags || 1, this._performanceTraceName = `span/${this._name}/${this._traceId}/${this._spanId}`, a.inheritableAttributes) {
      this._inheritableAttributes = {
        ...a.inheritableAttributes
      };
      for (const [n, t] of Object.entries(this._inheritableAttributes)) this._attributes[n] = t;
    }
    try {
      spanPerformanceTraceDelegate?.mark(this._performanceTraceName, "start");
    } catch {}
    notifyLiveRequestTraceSpanStarted(this);
  }
  spanContext() {
    return {
      traceId: this._traceId,
      spanId: this._spanId,
      traceFlags: this._traceFlags,
      traceState: this._traceState,
      isRemote: !1
    };
  }
  end(a) {
    if (!this._ended) {
      this._endTime = a || Date.now(), this._ended = !0;
      try {
        this._attachOverlappingSleepSummary();
      } catch {}
      try {
        spanPerformanceTraceDelegate?.mark(this._performanceTraceName, "end"), spanPerformanceTraceDelegate?.measure(this._performanceTraceName);
      } catch {}
      notifyLiveRequestTraceSpanEnded(this);
    }
  }
  _attachOverlappingSleepSummary() {
    const a = this._endTime;
    if (a === void 0) return;
    const n = getSpanSleepWakeRecorder();
    if (n === void 0) return;
    const t = n.getEventsInRange(this._startTime, a);
    if (t.length === 0) return;
    let s = 0;
    const r = new Set();
    for (const l of t) {
      const m = Math.max(this._startTime, l.suspendTime),
        d = Math.min(a, l.resumeTime);
      s += Math.max(0, d - m), r.add(l.source);
    }
    const o = Math.max(0, a - this._startTime),
      i = Math.max(0, o - s);
    this._attributes["cursor.os.suspended"] = "true", this._attributes["cursor.os.suspend_count"] = String(t.length), this._attributes["cursor.os.suspended_duration_ms"] = String(s), this._attributes["cursor.os.active_duration_ms"] = String(i), this._attributes["cursor.os.sleep_sources"] = [...r].sort().join(",");
  }
  setAttribute(a, n) {
    return n === void 0 ? delete this._attributes[a] : this._attributes[a] = String(n), notifyLiveRequestTraceSpanUpdated(this), this;
  }
  setAttributes(a) {
    for (const [n, t] of Object.entries(a)) this.setAttribute(n, t);
    return this;
  }
  setInheritableAttribute(a, n) {
    const t = String(n);
    return this._attributes[a] = t, this._inheritableAttributes[a] = t, notifyLiveRequestTraceSpanUpdated(this), this;
  }
  setStatus(a) {
    return this._status = a, this;
  }
  updateName(a) {
    return this._name = a, this;
  }
  isRecording() {
    return !this._ended;
  }
  addLink(a) {
    return this._links.push(a), this;
  }
  createChild(a, n) {
    return new is({
      name: a,
      traceId: this._traceId,
      parentSpanId: this._spanId,
      kind: n || 1,
      inheritableAttributes: this._inheritableAttributes
    });
  }
  get name() {
    return this._name;
  }
  get traceId() {
    return this._traceId;
  }
  get spanId() {
    return this._spanId;
  }
  get parentSpanId() {
    return this._parentSpanId;
  }
  get startTime() {
    return this._startTime;
  }
  get endTime() {
    return this._endTime;
  }
  get attributes() {
    return {
      ...this._attributes
    };
  }
  get status() {
    return this._status;
  }
  get kind() {
    return this._kind;
  }
  get links() {
    return [...this._links];
  }
  get traceState() {
    return this._traceState;
  }
  get traceFlags() {
    return this._traceFlags;
  }
  get ended() {
    return this._ended;
  }
  _generateTraceId() {
    return generateRandomHexString(32);
  }
  _generateSpanId() {
    return generateRandomHexString(16);
  }
  addEvent(a) {
    return this;
  }
  addLinks(a) {
    return this;
  }
  recordException(a, n) {}
};
function createRootSpan(e, a) {
  return new Span({
    name: e,
    kind: a
  });
}
function createChildSpan(e, a, n) {
  return e.createChild(a, n);
}
var ALWAYS_SAMPLED_PREFIXES = ["renderer.debuggingData.", "renderer.memoryMonitor.", "client.ttft", "client.network_ttft"];
function isAlwaysSampled(e) {
  for (const a of ALWAYS_SAMPLED_PREFIXES) if (e.startsWith(a)) return !0;
  return !1;
}
function getEffectiveSampleRate() {
  const e = getProcessGlobalState();
  return e.isInternalUser ? e.internalSampleRate : e.trace2SampleRate;
}
function getRootSpanSampleRate(e) {
  return isAlwaysSampled(e) ? 1 : getEffectiveSampleRate();
}
function generateRandomTraceId() {
  const e = new Uint8Array(16);
  return crypto.getRandomValues(e), Array.from(e, a => a.toString(16).padStart(2, "0")).join("");
}
function generateRandomSpanId() {
  const e = new Uint8Array(8);
  return crypto.getRandomValues(e), Array.from(e, a => a.toString(16).padStart(2, "0")).join("");
}
var TRACEPARENT_HEADER_NAME = "traceparent",
  TRACE_FLAG_SAMPLED2 = 1;
function formatTraceparent(e) {
  const a = e?.traceId ?? generateRandomTraceId(),
    n = e?.spanId ?? generateRandomSpanId(),
    t = e?.traceFlags === TRACE_FLAG_SAMPLED2 ? "01" : "00";
  return `00-${a}-${n}-${t}`;
}
function runInSpanLifecycle(e, a) {
  try {
    const n = a(e);
    return isThenable(n) ? Promise.resolve(n).catch(t => {
      throw e.setError(t instanceof Error ? t : String(t)), t;
    }).finally(() => {
      e.end();
    }) : (e.end(), n);
  } catch (n) {
    throw e.setError(n instanceof Error ? n : String(n)), e.end(), n;
  }
}
var _a4, _b4;
typeof Symbol.dispose != "symbol" && Object.defineProperty(Symbol, "dispose", {
  value: Symbol("Symbol.dispose")
}), typeof Symbol.asyncDispose != "symbol" && Object.defineProperty(Symbol, "asyncDispose", {
  value: Symbol("Symbol.asyncDispose")
});
function isTracingDisabled() {
  return !getProcessGlobalState().enabled;
}
function isSpanCreationDisabled() {
  return isTracingDisabled() && !isLiveRequestTraceObserverActive();
}
function isCrashDiagnosticBreadcrumbAllowedWhenTracingDisabled(e) {
  if (!getProcessGlobalState().allowCrashReportsWhenDisabled) return !1;
  switch (e.category) {
    case "memoryUsage":
    case "memory_monitor":
      return !0;
    case "composers":
      return e.message === "composerState";
    default:
      return !1;
  }
}
function attachAttributes(e, a, n) {
  if (e.setAttribute("cursor.eventType", a), !!n) for (const [t, s] of Object.entries(n)) e.setAttribute(t, s === void 0 ? "undefined" : s);
}
function span2(e, a) {
  let n;
  return a ? n = createChildSpan(a, e) : n = createRootSpan(e), new NativeSpanWrapper(n);
}
function withSpan(e) {
  return function (a, n, t) {
    const s = t.value,
      r = e ?? n;
    return t.value = function (...o) {
      return runInSpanLifecycle(startRootSpan(r), () => s.apply(this, o));
    }, t;
  };
}
var TRACING_CTX_MARKER = "__tracingCtx",
  EmptyTraceContext = class {
    constructor() {
      this[_a4] = !0;
    }
    spanContext() {}
    setAttribute(e, a) {}
    setInheritableAttribute(e, a) {}
    setError(e) {}
    end() {}
    startSpan(e) {
      return NONE;
    }
    reportEvent(e, a) {}
    reportException(e, a) {}
    [(_a4 = TRACING_CTX_MARKER, Symbol.dispose)]() {}
  },
  NONE = new EmptyTraceContext(),
  NativeSpanWrapper = class {
    constructor(e, a = !1) {
      this[_b4] = !0, this._ended = !1, this._doNotReport = !1, this._span = e, this._doNotReport = a;
    }
    end() {
      this._ended || (this._span?.end(), this._doNotReport || TraceSpanCollector.collect(this._span), this._ended = !0);
    }
    spanContext() {
      const e = this._span?.spanContext();
      if (e) return {
        traceId: e.traceId,
        spanId: e.spanId,
        traceFlags: e.traceFlags
      };
    }
    setAttribute(e, a) {
      this._span?.setAttribute(e, a);
    }
    setInheritableAttribute(e, a) {
      this._span?.setInheritableAttribute(e, a);
    }
    setError(e) {
      if (!this._span) return;
      let a = "internal_error";
      e instanceof Error ? (a = e.message || a, this._span.setAttribute("error.stack", e.stack ?? ""), this._span.setAttribute("error.type", e.name ?? e.constructor?.name ?? "Error")) : typeof e == "string" ? a = e : e != null && (a = String(e)), this._span.setAttribute("error.message", a), this._span.setStatus({
        code: StatusCode.ERROR,
        message: a
      });
    }
    startSpan(e) {
      return span2(e, this._span);
    }
    reportEvent(e, a) {
      if (isTracingDisabled()) return;
      const n = this._span ? createChildSpan(this._span, e) : createRootSpan(e);
      attachAttributes(n, "event", a), n.end(), TraceSpanCollector.collect(n);
    }
    reportException(e, a) {
      if (isTracingDisabled()) return;
      const n = this._span ? createChildSpan(this._span, "exception") : createRootSpan("exception");
      let t = "internal_error",
        s = "",
        r = "Error";
      e instanceof Error ? (t = e.message || t, s = e.stack ?? "", r = e.name ?? e.constructor?.name ?? r) : (t = String(e), r = "StringError"), attachAttributes(n, "error", a), n.setAttribute("error.message", t), n.setAttribute("error.stack", s), n.setAttribute("error.type", r), n.setStatus({
        code: StatusCode.ERROR,
        message: t
      }), n.end(), TraceSpanCollector.collect(n);
    }
    [(_b4 = TRACING_CTX_MARKER, Symbol.dispose)]() {
      this.end();
    }
  };
function addBreadcrumb2(e) {
  isTracingDisabled() && !isCrashDiagnosticBreadcrumbAllowedWhenTracingDisabled(e) || addBreadcrumb(e);
}
function captureException2(e, a) {
  isCancellationError(e) || ErrorNoTelemetry.isErrorNoTelemetry(e) || captureException(e, a);
}
function getTraceparent(e) {
  return formatTraceparent(e?.spanContext());
}
function startRootSpan(e, a) {
  if (isSpanCreationDisabled()) return NONE;
  const n = a ?? (isAlwaysSampled(e) || shouldForceLiveRequestTraceSpan(e) ? 1 : getEffectiveSampleRate());
  return Math.random() >= n ? NONE : new NativeSpanWrapper(new Span({
    name: e
  }));
}
var canASAR = !1,
  DefineCall = class {
    constructor(e, a, n) {
      this.id = e, this.dependencies = a, this.callback = n;
    }
  },
  _AMDModuleImporter = class {
    constructor() {
      this._isWebWorker = typeof self == "object" && self.constructor && self.constructor.name === "DedicatedWorkerGlobalScope", this._isRenderer = typeof document == "object", this._defineCalls = [], this._state = 1;
    }
    _initialize() {
      if (this._state === 1) {
        if (globalThis.define) {
          this._state = 3;
          return;
        }
      } else return;
      this._state = 2, globalThis.define = (a, n, t) => {
        typeof a != "string" && (t = n, n = a, a = null), (typeof n != "object" || !Array.isArray(n)) && (t = n, n = null), this._defineCalls.push(new DefineCall(a, n, t));
      }, globalThis.define.amd = !0, this._isRenderer ? this._amdPolicy = globalThis._VSCODE_WEB_PACKAGE_TTP ?? window.trustedTypes?.createPolicy("amdLoader", {
        createScriptURL(a) {
          if (a.startsWith(window.location.origin) || a.startsWith(`${Schemas.vscodeFileResource}://${VSCODE_AUTHORITY}`)) return a;
          throw new Error(`[trusted_script_src] Invalid script url: ${a}`);
        }
      }) : this._isWebWorker && (this._amdPolicy = globalThis._VSCODE_WEB_PACKAGE_TTP ?? globalThis.trustedTypes?.createPolicy("amdLoader", {
        createScriptURL(a) {
          return a;
        }
      }));
    }
    async load(a) {
      if (this._initialize(), this._state === 3) return new Promise(o => {
        const i = generateUuid();
        globalThis.define(i, [a], function (l) {
          o(l);
        });
      });
      const n = await (this._isWebWorker ? this._workerLoadScript(a) : this._isRenderer ? this._rendererLoadScript(a) : this._nodeJSLoadScript(a));
      if (!n) {
        console.warn(`Did not receive a define call from script ${a}`);
        return;
      }
      const t = {},
        s = [],
        r = [];
      if (Array.isArray(n.dependencies)) for (const o of n.dependencies) o === "exports" ? s.push(t) : r.push(o);
      if (r.length > 0) throw new Error(`Cannot resolve dependencies for script ${a}. The dependencies are: ${r.join(", ")}`);
      return typeof n.callback == "function" ? n.callback(...s) ?? t : n.callback;
    }
    _rendererLoadScript(a) {
      return new Promise((n, t) => {
        const s = document.createElement("script");
        s.setAttribute("async", "async"), s.setAttribute("type", "text/javascript");
        const r = () => {
            s.removeEventListener("load", o), s.removeEventListener("error", i);
          },
          o = l => {
            r(), n(this._defineCalls.pop());
          },
          i = l => {
            r(), t(l);
          };
        s.addEventListener("load", o), s.addEventListener("error", i), this._amdPolicy && (a = this._amdPolicy.createScriptURL(a)), s.setAttribute("src", a), window.document.getElementsByTagName("head")[0].appendChild(s);
      });
    }
    async _workerLoadScript(a) {
      return this._amdPolicy && (a = this._amdPolicy.createScriptURL(a)), await import(a), this._defineCalls.pop();
    }
    async _nodeJSLoadScript(a) {
      try {
        const n = (await import("fs")).default,
          t = (await import("vm")).default,
          s = (await import("module")).default,
          r = URI.parse(a).fsPath,
          o = n.readFileSync(r).toString(),
          i = s.wrap(o.replace(/^#!.*/, ""));
        return new t.Script(i).runInThisContext().apply(), this._defineCalls.pop();
      } catch (n) {
        throw n;
      }
    }
  };
_AMDModuleImporter.INSTANCE = new _AMDModuleImporter();
var AMDModuleImporter = _AMDModuleImporter,
  cache = new Map();
async function importAMDNodeModule(e, a, n) {
  n === void 0 && (n = !!(globalThis._VSCODE_PRODUCT_JSON ?? globalThis.vscode?.context?.configuration()?.product)?.commit);
  const t = a ? `${e}/${a}` : e;
  if (cache.has(t)) return cache.get(t);
  let s;
  if (/^\w[\w\d+.-]*:\/\//.test(t)) s = t;else {
    const l = `${canASAR && n && !isWeb ? nodeModulesAsarPath : nodeModulesPath}/${t}`;
    s = FileAccess.asBrowserUri(l).toString(!0);
  }
  const r = AMDModuleImporter.INSTANCE.load(s);
  return cache.set(t, r), r;
}
var UTF8 = "utf8",
  UTF8_with_bom = "utf8bom",
  UTF16be = "utf16be",
  UTF16le = "utf16le",
  UTF16be_BOM = [254, 255],
  UTF16le_BOM = [255, 254],
  UTF8_BOM = [239, 187, 191],
  ZERO_BYTE_DETECTION_BUFFER_MAX_LEN = 512,
  NO_ENCODING_GUESS_MIN_BYTES = 512,
  AUTO_ENCODING_GUESS_MIN_BYTES = 512 * 8,
  AUTO_ENCODING_GUESS_MAX_BYTES = 512 * 128,
  DecodeStreamError = class extends Error {
    constructor(e, a) {
      super(e), this.decodeStreamErrorKind = a;
    }
  },
  DecoderStream = class ls {
    constructor(a) {
      this.iconvLiteDecoder = a;
    }
    static async create(a) {
      let n;
      if (a !== UTF8) n = (await importAMDNodeModule("@vscode/iconv-lite-umd", "lib/iconv-lite-umd.js")).getDecoder(toNodeEncoding(a));else {
        const t = new TextDecoder();
        n = {
          write(s) {
            return t.decode(s, {
              stream: !0
            });
          },
          end() {
            return t.decode();
          }
        };
      }
      return new ls(n);
    }
    write(a) {
      return this.iconvLiteDecoder.write(a);
    }
    end() {
      return this.iconvLiteDecoder.end();
    }
  };
function toDecodeStream(e, a) {
  const n = a.minBytesRequiredForDetection ?? a.guessEncoding ? AUTO_ENCODING_GUESS_MIN_BYTES : NO_ENCODING_GUESS_MIN_BYTES;
  return new Promise((t, s) => {
    const r = newWriteableStream(u => u.join("")),
      o = [];
    let i = 0,
      l,
      m;
    const d = new CancellationTokenSource(),
      c = async () => {
        try {
          const u = o.length,
            _ = VSBuffer.concat(o),
            T = await detectEncodingFromBuffer({
              buffer: _,
              bytesRead: i
            }, a.guessEncoding, a.candidateGuessEncodings);
          if (T.seemsBinary && a.acceptTextOnly) throw new DecodeStreamError("Stream is binary but only text is accepted for decoding", 1);
          T.encoding = await a.overwriteEncoding(T.encoding), l = await DecoderStream.create(T.encoding);
          const v = l.write(_.buffer);
          r.write(v);
          for (let g = u; g < o.length; g++) r.write(l.write(o[g].buffer));
          o.length = 0, i = 0, t({
            stream: r,
            detected: T
          });
        } catch (u) {
          d.cancel(), r.destroy(), s(u);
        }
      };
    listenStream(e, {
      onData: async u => {
        l ? r.write(l.write(u.buffer)) : (o.push(u), i += u.byteLength, i >= n && (e.pause(), await (m ??= c()), setTimeout(() => e.resume())));
      },
      onError: u => r.error(u),
      onEnd: async () => {
        l || (await (m ??= c())), r.end(l?.end());
      }
    }, d.token);
  });
}
async function toEncodeReadable(e, a, n) {
  const s = (await importAMDNodeModule("@vscode/iconv-lite-umd", "lib/iconv-lite-umd.js")).getEncoder(toNodeEncoding(a), n);
  let r = !1,
    o = !1;
  return {
    read() {
      if (o) return null;
      const i = e.read();
      if (typeof i != "string") {
        if (o = !0, !r && n?.addBOM) switch (a) {
          case UTF8:
          case UTF8_with_bom:
            return VSBuffer.wrap(Uint8Array.from(UTF8_BOM));
          case UTF16be:
            return VSBuffer.wrap(Uint8Array.from(UTF16be_BOM));
          case UTF16le:
            return VSBuffer.wrap(Uint8Array.from(UTF16le_BOM));
        }
        const l = s.end();
        return l && l.length > 0 ? (r = !0, VSBuffer.wrap(l)) : null;
      }
      return r = !0, VSBuffer.wrap(s.write(i));
    }
  };
}
function toNodeEncoding(e) {
  return e === UTF8_with_bom || e === null ? UTF8 : e;
}
function detectEncodingByBOMFromBuffer(e, a) {
  if (!e || a < UTF16be_BOM.length) return null;
  const n = e.readUInt8(0),
    t = e.readUInt8(1);
  if (n === UTF16be_BOM[0] && t === UTF16be_BOM[1]) return UTF16be;
  if (n === UTF16le_BOM[0] && t === UTF16le_BOM[1]) return UTF16le;
  if (a < UTF8_BOM.length) return null;
  const s = e.readUInt8(2);
  return n === UTF8_BOM[0] && t === UTF8_BOM[1] && s === UTF8_BOM[2] ? UTF8_with_bom : null;
}
var IGNORE_ENCODINGS = ["ascii", "utf-16", "utf-32"];
async function guessEncodingByBuffer(e, a) {
  const n = await importAMDNodeModule("jschardet", "dist/jschardet.min.js"),
    t = e.slice(0, AUTO_ENCODING_GUESS_MAX_BYTES),
    s = encodeLatin1(t.buffer);
  a && (a = coalesce(a.map(i => toJschardetEncoding(i))), a.length === 0 && (a = void 0));
  let r;
  try {
    r = n.detect(s, a ? {
      detectEncodings: a
    } : void 0);
  } catch {
    return null;
  }
  if (!r || !r.encoding) return null;
  const o = r.encoding.toLowerCase();
  return 0 <= IGNORE_ENCODINGS.indexOf(o) ? null : toIconvLiteEncoding(r.encoding);
}
var JSCHARDET_TO_ICONV_ENCODINGS = {
  ibm866: "cp866",
  big5: "cp950"
};
function normalizeEncoding(e) {
  return e.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
}
function toIconvLiteEncoding(e) {
  const a = normalizeEncoding(e);
  return JSCHARDET_TO_ICONV_ENCODINGS[a] || a;
}
function toJschardetEncoding(e) {
  const a = normalizeEncoding(e),
    n = GUESSABLE_ENCODINGS[a];
  return n ? n.guessableName : void 0;
}
function encodeLatin1(e) {
  let a = "";
  for (let n = 0; n < e.length; n++) a += String.fromCharCode(e[n]);
  return a;
}
function detectEncodingFromBuffer({
  buffer: e,
  bytesRead: a
}, n, t) {
  let s = detectEncodingByBOMFromBuffer(e, a),
    r = !1;
  if (s !== UTF16be && s !== UTF16le && e) {
    let o = !0,
      i = !0,
      l = !1;
    for (let m = 0; m < a && m < ZERO_BYTE_DETECTION_BUFFER_MAX_LEN; m++) {
      const d = m % 2 === 1,
        c = e.readUInt8(m) === 0;
      if (c && (l = !0), o && (d && !c || !d && c) && (o = !1), i && (d && c || !d && !c) && (i = !1), c && !o && !i) break;
    }
    l && (o ? s = UTF16le : i ? s = UTF16be : r = !0);
  }
  return n && !r && !s && e ? guessEncodingByBuffer(e.slice(0, a), t).then(o => ({
    seemsBinary: !1,
    encoding: o
  })) : {
    seemsBinary: r,
    encoding: s
  };
}
var SUPPORTED_ENCODINGS = {
    utf8: {
      labelLong: "UTF-8",
      labelShort: "UTF-8",
      order: 1,
      alias: "utf8bom",
      guessableName: "UTF-8"
    },
    utf8bom: {
      labelLong: "UTF-8 with BOM",
      labelShort: "UTF-8 with BOM",
      encodeOnly: !0,
      order: 2,
      alias: "utf8"
    },
    utf16le: {
      labelLong: "UTF-16 LE",
      labelShort: "UTF-16 LE",
      order: 3,
      guessableName: "UTF-16LE"
    },
    utf16be: {
      labelLong: "UTF-16 BE",
      labelShort: "UTF-16 BE",
      order: 4,
      guessableName: "UTF-16BE"
    },
    windows1252: {
      labelLong: "Western (Windows 1252)",
      labelShort: "Windows 1252",
      order: 5,
      guessableName: "windows-1252"
    },
    iso88591: {
      labelLong: "Western (ISO 8859-1)",
      labelShort: "ISO 8859-1",
      order: 6
    },
    iso88593: {
      labelLong: "Western (ISO 8859-3)",
      labelShort: "ISO 8859-3",
      order: 7
    },
    iso885915: {
      labelLong: "Western (ISO 8859-15)",
      labelShort: "ISO 8859-15",
      order: 8
    },
    macroman: {
      labelLong: "Western (Mac Roman)",
      labelShort: "Mac Roman",
      order: 9
    },
    cp437: {
      labelLong: "DOS (CP 437)",
      labelShort: "CP437",
      order: 10
    },
    windows1256: {
      labelLong: "Arabic (Windows 1256)",
      labelShort: "Windows 1256",
      order: 11
    },
    iso88596: {
      labelLong: "Arabic (ISO 8859-6)",
      labelShort: "ISO 8859-6",
      order: 12
    },
    windows1257: {
      labelLong: "Baltic (Windows 1257)",
      labelShort: "Windows 1257",
      order: 13
    },
    iso88594: {
      labelLong: "Baltic (ISO 8859-4)",
      labelShort: "ISO 8859-4",
      order: 14
    },
    iso885914: {
      labelLong: "Celtic (ISO 8859-14)",
      labelShort: "ISO 8859-14",
      order: 15
    },
    windows1250: {
      labelLong: "Central European (Windows 1250)",
      labelShort: "Windows 1250",
      order: 16,
      guessableName: "windows-1250"
    },
    iso88592: {
      labelLong: "Central European (ISO 8859-2)",
      labelShort: "ISO 8859-2",
      order: 17,
      guessableName: "ISO-8859-2"
    },
    cp852: {
      labelLong: "Central European (CP 852)",
      labelShort: "CP 852",
      order: 18
    },
    windows1251: {
      labelLong: "Cyrillic (Windows 1251)",
      labelShort: "Windows 1251",
      order: 19,
      guessableName: "windows-1251"
    },
    cp866: {
      labelLong: "Cyrillic (CP 866)",
      labelShort: "CP 866",
      order: 20,
      guessableName: "IBM866"
    },
    cp1125: {
      labelLong: "Cyrillic (CP 1125)",
      labelShort: "CP 1125",
      order: 21,
      guessableName: "IBM1125"
    },
    iso88595: {
      labelLong: "Cyrillic (ISO 8859-5)",
      labelShort: "ISO 8859-5",
      order: 22,
      guessableName: "ISO-8859-5"
    },
    koi8r: {
      labelLong: "Cyrillic (KOI8-R)",
      labelShort: "KOI8-R",
      order: 23,
      guessableName: "KOI8-R"
    },
    koi8u: {
      labelLong: "Cyrillic (KOI8-U)",
      labelShort: "KOI8-U",
      order: 24
    },
    iso885913: {
      labelLong: "Estonian (ISO 8859-13)",
      labelShort: "ISO 8859-13",
      order: 25
    },
    windows1253: {
      labelLong: "Greek (Windows 1253)",
      labelShort: "Windows 1253",
      order: 26,
      guessableName: "windows-1253"
    },
    iso88597: {
      labelLong: "Greek (ISO 8859-7)",
      labelShort: "ISO 8859-7",
      order: 27,
      guessableName: "ISO-8859-7"
    },
    windows1255: {
      labelLong: "Hebrew (Windows 1255)",
      labelShort: "Windows 1255",
      order: 28,
      guessableName: "windows-1255"
    },
    iso88598: {
      labelLong: "Hebrew (ISO 8859-8)",
      labelShort: "ISO 8859-8",
      order: 29,
      guessableName: "ISO-8859-8"
    },
    iso885910: {
      labelLong: "Nordic (ISO 8859-10)",
      labelShort: "ISO 8859-10",
      order: 30
    },
    iso885916: {
      labelLong: "Romanian (ISO 8859-16)",
      labelShort: "ISO 8859-16",
      order: 31
    },
    windows1254: {
      labelLong: "Turkish (Windows 1254)",
      labelShort: "Windows 1254",
      order: 32
    },
    iso88599: {
      labelLong: "Turkish (ISO 8859-9)",
      labelShort: "ISO 8859-9",
      order: 33
    },
    windows1258: {
      labelLong: "Vietnamese (Windows 1258)",
      labelShort: "Windows 1258",
      order: 34
    },
    gbk: {
      labelLong: "Simplified Chinese (GBK)",
      labelShort: "GBK",
      order: 35
    },
    gb18030: {
      labelLong: "Simplified Chinese (GB18030)",
      labelShort: "GB18030",
      order: 36
    },
    cp950: {
      labelLong: "Traditional Chinese (Big5)",
      labelShort: "Big5",
      order: 37,
      guessableName: "Big5"
    },
    big5hkscs: {
      labelLong: "Traditional Chinese (Big5-HKSCS)",
      labelShort: "Big5-HKSCS",
      order: 38
    },
    shiftjis: {
      labelLong: "Japanese (Shift JIS)",
      labelShort: "Shift JIS",
      order: 39,
      guessableName: "SHIFT_JIS"
    },
    eucjp: {
      labelLong: "Japanese (EUC-JP)",
      labelShort: "EUC-JP",
      order: 40,
      guessableName: "EUC-JP"
    },
    euckr: {
      labelLong: "Korean (EUC-KR)",
      labelShort: "EUC-KR",
      order: 41,
      guessableName: "EUC-KR"
    },
    windows874: {
      labelLong: "Thai (Windows 874)",
      labelShort: "Windows 874",
      order: 42
    },
    iso885911: {
      labelLong: "Latin/Thai (ISO 8859-11)",
      labelShort: "ISO 8859-11",
      order: 43
    },
    koi8ru: {
      labelLong: "Cyrillic (KOI8-RU)",
      labelShort: "KOI8-RU",
      order: 44
    },
    koi8t: {
      labelLong: "Tajik (KOI8-T)",
      labelShort: "KOI8-T",
      order: 45
    },
    gb2312: {
      labelLong: "Simplified Chinese (GB 2312)",
      labelShort: "GB 2312",
      order: 46,
      guessableName: "GB2312"
    },
    cp865: {
      labelLong: "Nordic DOS (CP 865)",
      labelShort: "CP 865",
      order: 47
    },
    cp850: {
      labelLong: "Western European DOS (CP 850)",
      labelShort: "CP 850",
      order: 48
    }
  },
  GUESSABLE_ENCODINGS = (() => {
    const e = {};
    for (const a in SUPPORTED_ENCODINGS) SUPPORTED_ENCODINGS[a].guessableName && (e[a] = SUPPORTED_ENCODINGS[a]);
    return e;
  })(),
  ITextFileService = createDecorator("textFileService");
function stringToSnapshot(e) {
  let a = !1;
  return {
    read() {
      return a ? null : (a = !0, e);
    }
  };
}
function isFolderEqual(e, a, n) {
  return new ExtUri(t => ignorePathCasing(t, n)).isEqual(e, a);
}
function compareWorkspaceFolderByUri(e, a, n) {
  return isFolderEqual(e.uri, a.uri, n) ? 0 : compare(e.uri.toString(), a.uri.toString());
}
function compareWorkspaceFolderByUriAndNameAndIndex(e, a, n) {
  return e.index !== a.index ? e.index < a.index ? -1 : 1 : isFolderEqual(e.uri, a.uri, n) ? compare(e.name, a.name) : compare(e.uri.toString(), a.uri.toString());
}
function delta2(e, a, n, t) {
  const s = e.slice(0).sort((o, i) => n(o, i, t)),
    r = a.slice(0).sort((o, i) => n(o, i, t));
  return delta(s, r, (o, i) => n(o, i, t));
}
function ignorePathCasing(e, a) {
  const n = a.getCapabilities(e.scheme);
  return !(n && n & 1024);
}