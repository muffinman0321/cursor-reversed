function sampleSpan(e, a, n) {
  if (!hasSpansEnabled(e)) return [!1];
  let t, s;
  typeof e.tracesSampler == "function" ? (s = e.tracesSampler({
    ...a,
    inheritOrSampleWith: i => typeof a.parentSampleRate == "number" ? a.parentSampleRate : typeof a.parentSampled == "boolean" ? Number(a.parentSampled) : i
  }), t = !0) : a.parentSampled !== void 0 ? s = a.parentSampled : typeof e.tracesSampleRate < "u" && (s = e.tracesSampleRate, t = !0);
  const r = parseSampleRate(s);
  if (r === void 0) return DEBUG_BUILD && debug.warn(`[Tracing] Discarding root span because of invalid sample rate. Sample rate must be a boolean or a number between 0 and 1. Got ${JSON.stringify(s)} of type ${JSON.stringify(typeof s)}.`), [!1];
  if (!r) return DEBUG_BUILD && debug.log(`[Tracing] Discarding transaction because ${typeof e.tracesSampler == "function" ? "tracesSampler returned 0 or false" : "a negative sampling decision was inherited or tracesSampleRate is set to 0"}`), [!1, r, t];
  const o = n < r;
  return o || DEBUG_BUILD && debug.log(`[Tracing] Discarding transaction because it's not included in the random sample (sampling rate = ${Number(s)})`), [o, r, t];
}
var SUPPRESS_TRACING_KEY = "__SENTRY_SUPPRESS_TRACING__";
function startSpan(e, a) {
  const n = getAcs();
  if (n.startSpan) return n.startSpan(e, a);
  const t = parseSentrySpanArguments(e),
    {
      forceTransaction: s,
      parentSpan: r,
      scope: o
    } = e,
    i = o?.clone();
  return withScope2(i, () => getActiveSpanWrapper(r)(() => {
    const m = getCurrentScope(),
      d = getParentSpan(m, r),
      u = e.onlyIfParent && !d ? new SentryNonRecordingSpan() : createChildOrRootSpan({
        parentSpan: d,
        spanArguments: t,
        forceTransaction: s,
        scope: m
      });
    return _setSpanForScope(m, u), handleCallbackErrors(() => a(u), () => {
      const {
        status: _
      } = spanToJSON(u);
      u.isRecording() && (!_ || _ === "ok") && u.setStatus({
        code: SPAN_STATUS_ERROR,
        message: "internal_error"
      });
    }, () => {
      u.end();
    });
  }));
}
function withActiveSpan(e, a) {
  const n = getAcs();
  return n.withActiveSpan ? n.withActiveSpan(e, a) : withScope2(t => (_setSpanForScope(t, e || void 0), a(t)));
}
function createChildOrRootSpan({
  parentSpan: e,
  spanArguments: a,
  forceTransaction: n,
  scope: t
}) {
  if (!hasSpansEnabled()) {
    const o = new SentryNonRecordingSpan();
    if (n || !e) {
      const i = {
        sampled: "false",
        sample_rate: "0",
        transaction: a.name,
        ...getDynamicSamplingContextFromSpan(o)
      };
      freezeDscOnSpan(o, i);
    }
    return o;
  }
  const s = getIsolationScope();
  let r;
  if (e && !n) r = _startChildSpan(e, t, a), addChildSpanToSpan(e, r);else if (e) {
    const o = getDynamicSamplingContextFromSpan(e),
      {
        traceId: i,
        spanId: l
      } = e.spanContext(),
      m = spanIsSampled(e);
    r = _startRootSpan({
      traceId: i,
      parentSpanId: l,
      ...a
    }, t, m), freezeDscOnSpan(r, o);
  } else {
    const {
      traceId: o,
      dsc: i,
      parentSpanId: l,
      sampled: m
    } = {
      ...s.getPropagationContext(),
      ...t.getPropagationContext()
    };
    r = _startRootSpan({
      traceId: o,
      parentSpanId: l,
      ...a
    }, t, m), i && freezeDscOnSpan(r, i);
  }
  return logSpanStart(r), setCapturedScopesOnSpan(r, t, s), r;
}
function parseSentrySpanArguments(e) {
  const n = {
    isStandalone: (e.experimental || {}).standalone,
    ...e
  };
  if (e.startTime) {
    const t = {
      ...n
    };
    return t.startTimestamp = spanTimeInputToSeconds(e.startTime), delete t.startTime, t;
  }
  return n;
}
function getAcs() {
  const e = getMainCarrier();
  return getAsyncContextStrategy(e);
}
function _startRootSpan(e, a, n) {
  const t = getClient(),
    s = t?.getOptions() || {},
    {
      name: r = ""
    } = e,
    o = {
      spanAttributes: {
        ...e.attributes
      },
      spanName: r,
      parentSampled: n
    };
  t?.emit("beforeSampling", o, {
    decision: !1
  });
  const i = o.parentSampled ?? n,
    l = o.spanAttributes,
    m = a.getPropagationContext(),
    [d, c, u] = a.getScopeData().sdkProcessingMetadata[SUPPRESS_TRACING_KEY] ? [!1] : sampleSpan(s, {
      name: r,
      parentSampled: i,
      attributes: l,
      parentSampleRate: parseSampleRate(m.dsc?.sample_rate)
    }, m.sampleRand),
    _ = new SentrySpan({
      ...e,
      attributes: {
        [SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]: "custom",
        [SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE]: c !== void 0 && u ? c : void 0,
        ...l
      },
      sampled: d
    });
  return !d && t && (DEBUG_BUILD && debug.log("[Tracing] Discarding root span because its trace was not chosen to be sampled."), t.recordDroppedEvent("sample_rate", "transaction")), t && t.emit("spanStart", _), _;
}
function _startChildSpan(e, a, n) {
  const {
      spanId: t,
      traceId: s
    } = e.spanContext(),
    r = a.getScopeData().sdkProcessingMetadata[SUPPRESS_TRACING_KEY] ? !1 : spanIsSampled(e),
    o = r ? new SentrySpan({
      ...n,
      parentSpanId: t,
      traceId: s,
      sampled: r
    }) : new SentryNonRecordingSpan({
      traceId: s
    });
  addChildSpanToSpan(e, o);
  const i = getClient();
  return i && (i.emit("spanStart", o), n.endTimestamp && i.emit("spanEnd", o)), o;
}
function getParentSpan(e, a) {
  if (a) return a;
  if (a === null) return;
  const n = _getSpanForScope(e);
  if (!n) return;
  const t = getClient();
  return (t ? t.getOptions() : {}).parentSpanIsAlwaysRootSpan ? getRootSpan(n) : n;
}
function getActiveSpanWrapper(e) {
  return e !== void 0 ? a => withActiveSpan(e, a) : a => a();
}
var STATE_PENDING = 0,
  STATE_RESOLVED = 1,
  STATE_REJECTED = 2;
function resolvedSyncPromise(e) {
  return new SyncPromise(a => {
    a(e);
  });
}
function rejectedSyncPromise(e) {
  return new SyncPromise((a, n) => {
    n(e);
  });
}
var SyncPromise = class tt {
  constructor(a) {
    this._state = STATE_PENDING, this._handlers = [], this._runExecutor(a);
  }
  then(a, n) {
    return new tt((t, s) => {
      this._handlers.push([!1, r => {
        if (!a) t(r);else try {
          t(a(r));
        } catch (o) {
          s(o);
        }
      }, r => {
        if (!n) s(r);else try {
          t(n(r));
        } catch (o) {
          s(o);
        }
      }]), this._executeHandlers();
    });
  }
  catch(a) {
    return this.then(n => n, a);
  }
  finally(a) {
    return new tt((n, t) => {
      let s, r;
      return this.then(o => {
        r = !1, s = o, a && a();
      }, o => {
        r = !0, s = o, a && a();
      }).then(() => {
        if (r) {
          t(s);
          return;
        }
        n(s);
      });
    });
  }
  _executeHandlers() {
    if (this._state === STATE_PENDING) return;
    const a = this._handlers.slice();
    this._handlers = [], a.forEach(n => {
      n[0] || (this._state === STATE_RESOLVED && n[1](this._value), this._state === STATE_REJECTED && n[2](this._value), n[0] = !0);
    });
  }
  _runExecutor(a) {
    const n = (r, o) => {
        if (this._state === STATE_PENDING) {
          if (isThenable2(o)) {
            o.then(t, s);
            return;
          }
          this._state = r, this._value = o, this._executeHandlers();
        }
      },
      t = r => {
        n(STATE_RESOLVED, r);
      },
      s = r => {
        n(STATE_REJECTED, r);
      };
    try {
      a(t, s);
    } catch (r) {
      s(r);
    }
  }
};
function mergeScopeData(e, a) {
  const {
    extra: n,
    tags: t,
    user: s,
    contexts: r,
    level: o,
    sdkProcessingMetadata: i,
    breadcrumbs: l,
    fingerprint: m,
    eventProcessors: d,
    attachments: c,
    propagationContext: u,
    transactionName: _,
    span: T
  } = a;
  mergeAndOverwriteScopeData(e, "extra", n), mergeAndOverwriteScopeData(e, "tags", t), mergeAndOverwriteScopeData(e, "user", s), mergeAndOverwriteScopeData(e, "contexts", r), e.sdkProcessingMetadata = merge(e.sdkProcessingMetadata, i, 2), o && (e.level = o), _ && (e.transactionName = _), T && (e.span = T), l.length && (e.breadcrumbs = [...e.breadcrumbs, ...l]), m.length && (e.fingerprint = [...e.fingerprint, ...m]), d.length && (e.eventProcessors = [...e.eventProcessors, ...d]), c.length && (e.attachments = [...e.attachments, ...c]), e.propagationContext = {
    ...e.propagationContext,
    ...u
  };
}
function mergeAndOverwriteScopeData(e, a, n) {
  e[a] = merge(e[a], n, 1);
}
function parseEventHintOrCaptureContext(e) {
  if (e) return hintIsScopeOrFunction(e) ? {
    captureContext: e
  } : hintIsScopeContext(e) ? {
    captureContext: e
  } : e;
}
function hintIsScopeOrFunction(e) {
  return e instanceof Scope || typeof e == "function";
}
var captureContextKeys = ["user", "level", "extra", "contexts", "tags", "fingerprint", "propagationContext"];
function hintIsScopeContext(e) {
  return Object.keys(e).some(a => captureContextKeys.includes(a));
}
function captureException(e, a) {
  return getCurrentScope().captureException(e, parseEventHintOrCaptureContext(a));
}
function captureMessage(e, a) {
  const n = typeof a == "string" ? a : void 0,
    t = typeof a != "string" ? {
      captureContext: a
    } : void 0;
  return getCurrentScope().captureMessage(e, n, t);
}
function setTag(e, a) {
  getIsolationScope().setTag(e, a);
}
function addIntegration(e) {
  const a = getClient();
  if (!a) {
    DEBUG_BUILD && debug.warn(`Cannot add integration "${e.name}" because no SDK Client is available.`);
    return;
  }
  a.addIntegration(e);
}
function defineIntegration(e) {
  return e;
}
function _getTraceInfoFromScope(e, a) {
  return a ? withScope2(a, () => {
    const n = getActiveSpan(),
      t = n ? spanToTraceContext(n) : getTraceContextFromScope(a);
    return [n ? getDynamicSamplingContextFromSpan(n) : getDynamicSamplingContextFromScope(e, a), t];
  }) : [void 0, void 0];
}
var SEVERITY_TEXT_TO_SEVERITY_NUMBER = {
  trace: 1,
  debug: 5,
  info: 9,
  warn: 13,
  error: 17,
  fatal: 21
};
function createLogContainerEnvelopeItem(e) {
  return [{
    type: "log",
    item_count: e.length,
    content_type: "application/vnd.sentry.items.log+json"
  }, {
    items: e
  }];
}
function createLogEnvelope(e, a, n, t) {
  const s = {};
  return a?.sdk && (s.sdk = {
    name: a.sdk.name,
    version: a.sdk.version
  }), n && t && (s.dsn = dsnToString(t)), createEnvelope(s, [createLogContainerEnvelopeItem(e)]);
}
var MAX_LOG_BUFFER_SIZE = 100;
function logAttributeToSerializedLogAttribute(e) {
  switch (typeof e) {
    case "number":
      return Number.isInteger(e) ? {
        value: e,
        type: "integer"
      } : {
        value: e,
        type: "double"
      };
    case "boolean":
      return {
        value: e,
        type: "boolean"
      };
    case "string":
      return {
        value: e,
        type: "string"
      };
    default:
      {
        let a = "";
        try {
          a = JSON.stringify(e) ?? "";
        } catch {}
        return {
          value: a,
          type: "string"
        };
      }
  }
}
function setLogAttribute(e, a, n, t = !0) {
  n && (!e[a] || t) && (e[a] = n);
}
function _INTERNAL_captureSerializedLog(e, a) {
  const n = _getBufferMap(),
    t = _INTERNAL_getLogBuffer(e);
  t === void 0 ? n.set(e, [a]) : (n.set(e, [...t, a]), t.length >= MAX_LOG_BUFFER_SIZE && _INTERNAL_flushLogsBuffer(e, t));
}
function _INTERNAL_captureLog(e, a = getCurrentScope(), n = _INTERNAL_captureSerializedLog) {
  const t = a?.getClient() ?? getClient();
  if (!t) {
    DEBUG_BUILD && debug.warn("No client available to capture log.");
    return;
  }
  const {
    release: s,
    environment: r,
    enableLogs: o = !1,
    beforeSendLog: i
  } = t.getOptions();
  if (!o) {
    DEBUG_BUILD && debug.warn("logging option not enabled, log will not be captured.");
    return;
  }
  const [, l] = _getTraceInfoFromScope(t, a),
    m = {
      ...e.attributes
    },
    {
      user: {
        id: d,
        email: c,
        username: u
      }
    } = getMergedScopeData(a);
  setLogAttribute(m, "user.id", d, !1), setLogAttribute(m, "user.email", c, !1), setLogAttribute(m, "user.name", u, !1), setLogAttribute(m, "sentry.release", s), setLogAttribute(m, "sentry.environment", r);
  const {
    name: _,
    version: T
  } = t.getSdkMetadata()?.sdk ?? {};
  setLogAttribute(m, "sentry.sdk.name", _), setLogAttribute(m, "sentry.sdk.version", T);
  const v = t.getIntegrationByName("Replay"),
    g = v?.getReplayId(!0);
  setLogAttribute(m, "sentry.replay_id", g), g && v?.getRecordingMode() === "buffer" && setLogAttribute(m, "sentry._internal.replay_is_buffering", !0);
  const h = e.message;
  if (isParameterizedString(h)) {
    const {
      __sentry_template_string__: x,
      __sentry_template_values__: F = []
    } = h;
    F?.length && (m["sentry.message.template"] = x), F.forEach((V, X) => {
      m[`sentry.message.parameter.${X}`] = V;
    });
  }
  const S = _getSpanForScope(a);
  setLogAttribute(m, "sentry.trace.parent_span_id", S?.spanContext().spanId);
  const y = {
    ...e,
    attributes: m
  };
  t.emit("beforeCaptureLog", y);
  const A = i ? consoleSandbox(() => i(y)) : y;
  if (!A) {
    t.recordDroppedEvent("before_send", "log_item", 1), DEBUG_BUILD && debug.warn("beforeSendLog returned null, log will not be captured.");
    return;
  }
  const {
      level: C,
      message: M,
      attributes: b = {},
      severityNumber: U
    } = A,
    G = {
      timestamp: timestampInSeconds(),
      level: C,
      body: M,
      trace_id: l?.trace_id,
      severity_number: U ?? SEVERITY_TEXT_TO_SEVERITY_NUMBER[C],
      attributes: Object.keys(b).reduce((x, F) => (x[F] = logAttributeToSerializedLogAttribute(b[F]), x), {})
    };
  n(t, G), t.emit("afterCaptureLog", A);
}
function _INTERNAL_flushLogsBuffer(e, a) {
  const n = a ?? _INTERNAL_getLogBuffer(e) ?? [];
  if (n.length === 0) return;
  const t = e.getOptions(),
    s = createLogEnvelope(n, t._metadata, t.tunnel, e.getDsn());
  _getBufferMap().set(e, []), e.emit("flushLogs"), e.sendEnvelope(s);
}
function _INTERNAL_getLogBuffer(e) {
  return _getBufferMap().get(e);
}
function getMergedScopeData(e) {
  const a = getGlobalScope().getScopeData();
  return mergeScopeData(a, getIsolationScope().getScopeData()), mergeScopeData(a, e.getScopeData()), a;
}
function _getBufferMap() {
  return getGlobalSingleton("clientToLogBufferMap", () => new WeakMap());
}
function getPossibleEventMessages(e) {
  const a = [];
  e.message && a.push(e.message);
  try {
    const n = e.exception.values[e.exception.values.length - 1];
    n?.value && (a.push(n.value), n.type && a.push(`${n.type}: ${n.value}`));
  } catch {}
  return a;
}
var INTERNAL_ERROR_SYMBOL = Symbol.for("SentryInternalError"),
  DO_NOT_SEND_EVENT_SYMBOL = Symbol.for("SentryDoNotSendEventError");
function parseStackFrames(e, a) {
  return e(a.stack || "", 1);
}
function exceptionFromError(e, a) {
  const n = {
      type: a.name || a.constructor.name,
      value: a.message
    },
    t = parseStackFrames(e, a);
  return t.length && (n.stacktrace = {
    frames: t
  }), n;
}
var SENTRY_BUFFER_FULL_ERROR = Symbol.for("SentryBufferFullError");
function makePromiseBuffer(e = 100) {
  const a = new Set();
  function n() {
    return a.size < e;
  }
  function t(o) {
    a.delete(o);
  }
  function s(o) {
    if (!n()) return rejectedSyncPromise(SENTRY_BUFFER_FULL_ERROR);
    const i = o();
    return a.add(i), i.then(() => t(i), () => t(i)), i;
  }
  function r(o) {
    if (!a.size) return resolvedSyncPromise(!0);
    const i = Promise.allSettled(Array.from(a)).then(() => !0);
    if (!o) return i;
    const l = [i, new Promise(m => setTimeout(() => m(!1), o))];
    return Promise.race(l);
  }
  return {
    get $() {
      return Array.from(a);
    },
    add: s,
    drain: r
  };
}
var DEFAULT_RETRY_AFTER = 60 * 1e3,
  DEFAULT_BREADCRUMBS = 100;
function addBreadcrumb(e, a) {
  const n = getClient(),
    t = getIsolationScope();
  if (!n) return;
  const {
    beforeBreadcrumb: s = null,
    maxBreadcrumbs: r = DEFAULT_BREADCRUMBS
  } = n.getOptions();
  if (r <= 0) return;
  const i = {
      timestamp: dateTimestampInSeconds(),
      ...e
    },
    l = s ? consoleSandbox(() => s(i, a)) : i;
  l !== null && (n.emit && n.emit("beforeAddBreadcrumb", l, a), t.addBreadcrumb(l, r));
}
var originalFunctionToString,
  INTEGRATION_NAME = "FunctionToString",
  SETUP_CLIENTS = new WeakMap(),
  _functionToStringIntegration = () => ({
    name: INTEGRATION_NAME,
    setupOnce() {
      originalFunctionToString = Function.prototype.toString;
      try {
        Function.prototype.toString = function (...e) {
          const a = getOriginalFunction(this),
            n = SETUP_CLIENTS.has(getClient()) && a !== void 0 ? a : this;
          return originalFunctionToString.apply(n, e);
        };
      } catch {}
    },
    setup(e) {
      SETUP_CLIENTS.set(e, !0);
    }
  }),
  functionToStringIntegration = _functionToStringIntegration,
  DEFAULT_IGNORE_ERRORS = [/^Script error\.?$/, /^Javascript error: Script error\.? on line 0$/, /^ResizeObserver loop completed with undelivered notifications.$/, /^Cannot redefine property: googletag$/, /^Can't find variable: gmo$/, /^undefined is not an object \(evaluating 'a\.[A-Z]'\)$/, `can't redefine non-configurable property "solana"`, "vv().getRestrictions is not a function. (In 'vv().getRestrictions(1,a)', 'vv().getRestrictions' is undefined)", "Can't find variable: _AutofillCallbackHandler", /^Non-Error promise rejection captured with value: Object Not Found Matching Id:\d+, MethodName:simulateEvent, ParamCount:\d+$/, /^Java exception was raised during method invocation$/],
  INTEGRATION_NAME2 = "EventFilters",
  eventFiltersIntegration = (e = {}) => {
    let a;
    return {
      name: INTEGRATION_NAME2,
      setup(n) {
        const t = n.getOptions();
        a = _mergeOptions(e, t);
      },
      processEvent(n, t, s) {
        if (!a) {
          const r = s.getOptions();
          a = _mergeOptions(e, r);
        }
        return _shouldDropEvent(n, a) ? null : n;
      }
    };
  },
  inboundFiltersIntegration = (e = {}) => ({
    ...eventFiltersIntegration(e),
    name: "InboundFilters"
  });
function _mergeOptions(e = {}, a = {}) {
  return {
    allowUrls: [...(e.allowUrls || []), ...(a.allowUrls || [])],
    denyUrls: [...(e.denyUrls || []), ...(a.denyUrls || [])],
    ignoreErrors: [...(e.ignoreErrors || []), ...(a.ignoreErrors || []), ...(e.disableErrorDefaults ? [] : DEFAULT_IGNORE_ERRORS)],
    ignoreTransactions: [...(e.ignoreTransactions || []), ...(a.ignoreTransactions || [])]
  };
}
function _shouldDropEvent(e, a) {
  if (e.type) {
    if (e.type === "transaction" && _isIgnoredTransaction(e, a.ignoreTransactions)) return DEBUG_BUILD && debug.warn(`Event dropped due to being matched by \`ignoreTransactions\` option.
Event: ${getEventDescription(e)}`), !0;
  } else {
    if (_isIgnoredError(e, a.ignoreErrors)) return DEBUG_BUILD && debug.warn(`Event dropped due to being matched by \`ignoreErrors\` option.
Event: ${getEventDescription(e)}`), !0;
    if (_isUselessError(e)) return DEBUG_BUILD && debug.warn(`Event dropped due to not having an error message, error type or stacktrace.
Event: ${getEventDescription(e)}`), !0;
    if (_isDeniedUrl(e, a.denyUrls)) return DEBUG_BUILD && debug.warn(`Event dropped due to being matched by \`denyUrls\` option.
Event: ${getEventDescription(e)}.
Url: ${_getEventFilterUrl(e)}`), !0;
    if (!_isAllowedUrl(e, a.allowUrls)) return DEBUG_BUILD && debug.warn(`Event dropped due to not being matched by \`allowUrls\` option.
Event: ${getEventDescription(e)}.
Url: ${_getEventFilterUrl(e)}`), !0;
  }
  return !1;
}
function _isIgnoredError(e, a) {
  return a?.length ? getPossibleEventMessages(e).some(n => stringMatchesSomePattern(n, a)) : !1;
}
function _isIgnoredTransaction(e, a) {
  if (!a?.length) return !1;
  const n = e.transaction;
  return n ? stringMatchesSomePattern(n, a) : !1;
}
function _isDeniedUrl(e, a) {
  if (!a?.length) return !1;
  const n = _getEventFilterUrl(e);
  return n ? stringMatchesSomePattern(n, a) : !1;
}
function _isAllowedUrl(e, a) {
  if (!a?.length) return !0;
  const n = _getEventFilterUrl(e);
  return n ? stringMatchesSomePattern(n, a) : !0;
}
function _getLastValidUrl(e = []) {
  for (let a = e.length - 1; a >= 0; a--) {
    const n = e[a];
    if (n && n.filename !== "<anonymous>" && n.filename !== "[native code]") return n.filename || null;
  }
  return null;
}
function _getEventFilterUrl(e) {
  try {
    const n = [...(e.exception?.values ?? [])].reverse().find(t => t.mechanism?.parent_id === void 0 && t.stacktrace?.frames?.length)?.stacktrace?.frames;
    return n ? _getLastValidUrl(n) : null;
  } catch {
    return DEBUG_BUILD && debug.error(`Cannot extract url for event ${getEventDescription(e)}`), null;
  }
}
function _isUselessError(e) {
  return e.exception?.values?.length ? !e.message && !e.exception.values.some(a => a.stacktrace || a.type && a.type !== "Error" || a.value) : !1;
}
function applyAggregateErrorsToEvent(e, a, n, t, s, r) {
  if (!s.exception?.values || !r || !isInstanceOf(r.originalException, Error)) return;
  const o = s.exception.values.length > 0 ? s.exception.values[s.exception.values.length - 1] : void 0;
  o && (s.exception.values = aggregateExceptionsFromError(e, a, t, r.originalException, n, s.exception.values, o, 0));
}
function aggregateExceptionsFromError(e, a, n, t, s, r, o, i) {
  if (r.length >= n + 1) return r;
  let l = [...r];
  if (isInstanceOf(t[s], Error)) {
    applyExceptionGroupFieldsForParentException(o, i);
    const m = e(a, t[s]),
      d = l.length;
    applyExceptionGroupFieldsForChildException(m, s, d, i), l = aggregateExceptionsFromError(e, a, n, t[s], s, [m, ...l], m, d);
  }
  return Array.isArray(t.errors) && t.errors.forEach((m, d) => {
    if (isInstanceOf(m, Error)) {
      applyExceptionGroupFieldsForParentException(o, i);
      const c = e(a, m),
        u = l.length;
      applyExceptionGroupFieldsForChildException(c, `errors[${d}]`, u, i), l = aggregateExceptionsFromError(e, a, n, m, s, [c, ...l], c, u);
    }
  }), l;
}
function applyExceptionGroupFieldsForParentException(e, a) {
  e.mechanism = {
    handled: !0,
    type: "auto.core.linked_errors",
    ...e.mechanism,
    ...(e.type === "AggregateError" && {
      is_exception_group: !0
    }),
    exception_id: a
  };
}
function applyExceptionGroupFieldsForChildException(e, a, n, t) {
  e.mechanism = {
    handled: !0,
    ...e.mechanism,
    type: "chained",
    source: a,
    exception_id: n,
    parent_id: t
  };
}
var DEFAULT_KEY = "cause",
  DEFAULT_LIMIT = 5,
  INTEGRATION_NAME3 = "LinkedErrors",
  _linkedErrorsIntegration = (e = {}) => {
    const a = e.limit || DEFAULT_LIMIT,
      n = e.key || DEFAULT_KEY;
    return {
      name: INTEGRATION_NAME3,
      preprocessEvent(t, s, r) {
        const o = r.getOptions();
        applyAggregateErrorsToEvent(exceptionFromError, o.stackParser, n, a, t, s);
      }
    };
  },
  linkedErrorsIntegration = _linkedErrorsIntegration,
  filenameMetadataMap = new Map(),
  parsedStacks = new Set();
function ensureMetadataStacksAreParsed(e) {
  if (GLOBAL_OBJ._sentryModuleMetadata) for (const a of Object.keys(GLOBAL_OBJ._sentryModuleMetadata)) {
    const n = GLOBAL_OBJ._sentryModuleMetadata[a];
    if (parsedStacks.has(a)) continue;
    parsedStacks.add(a);
    const t = e(a);
    for (const s of t.reverse()) if (s.filename) {
      filenameMetadataMap.set(s.filename, n);
      break;
    }
  }
}
function getMetadataForUrl(e, a) {
  return ensureMetadataStacksAreParsed(e), filenameMetadataMap.get(a);
}
function addMetadataToStackFrames(e, a) {
  a.exception?.values?.forEach(n => {
    n.stacktrace?.frames?.forEach(t => {
      if (!t.filename || t.module_metadata) return;
      const s = getMetadataForUrl(e, t.filename);
      s && (t.module_metadata = s);
    });
  });
}
function stripMetadataFromStackFrames(e) {
  e.exception?.values?.forEach(a => {
    a.stacktrace?.frames?.forEach(n => {
      delete n.module_metadata;
    });
  });
}
var moduleMetadataIntegration = () => ({
  name: "ModuleMetadata",
  setup(e) {
    e.on("beforeEnvelope", a => {
      forEachEnvelopeItem(a, (n, t) => {
        if (t === "event") {
          const s = Array.isArray(n) ? n[1] : void 0;
          s && (stripMetadataFromStackFrames(s), n[1] = s);
        }
      });
    }), e.on("applyFrameMetadata", a => {
      if (a.type) return;
      const n = e.getOptions().stackParser;
      addMetadataToStackFrames(n, a);
    });
  }
});
function parseCookie(e) {
  const a = {};
  let n = 0;
  for (; n < e.length;) {
    const t = e.indexOf("=", n);
    if (t === -1) break;
    let s = e.indexOf(";", n);
    if (s === -1) s = e.length;else if (s < t) {
      n = e.lastIndexOf(";", t - 1) + 1;
      continue;
    }
    const r = e.slice(n, t).trim();
    if (a[r] === void 0) {
      let o = e.slice(t + 1, s).trim();
      o.charCodeAt(0) === 34 && (o = o.slice(1, -1));
      try {
        a[r] = o.indexOf("%") !== -1 ? decodeURIComponent(o) : o;
      } catch {
        a[r] = o;
      }
    }
    n = s + 1;
  }
  return a;
}
var ipHeaderNames = ["X-Client-IP", "X-Forwarded-For", "Fly-Client-IP", "CF-Connecting-IP", "Fastly-Client-Ip", "True-Client-Ip", "X-Real-IP", "X-Cluster-Client-IP", "X-Forwarded", "Forwarded-For", "Forwarded", "X-Vercel-Forwarded-For"];
function getClientIPAddress(e) {
  return ipHeaderNames.map(s => {
    const r = e[s],
      o = Array.isArray(r) ? r.join(";") : r;
    return s === "Forwarded" ? parseForwardedHeader(o) : o?.split(",").map(i => i.trim());
  }).reduce((s, r) => r ? s.concat(r) : s, []).find(s => s !== null && isIP(s)) || null;
}
function parseForwardedHeader(e) {
  if (!e) return null;
  for (const a of e.split(";")) if (a.startsWith("for=")) return a.slice(4);
  return null;
}
function isIP(e) {
  return /(?:^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}$)|(?:^(?:(?:[a-fA-F\d]{1,4}:){7}(?:[a-fA-F\d]{1,4}|:)|(?:[a-fA-F\d]{1,4}:){6}(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|:[a-fA-F\d]{1,4}|:)|(?:[a-fA-F\d]{1,4}:){5}(?::(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,2}|:)|(?:[a-fA-F\d]{1,4}:){4}(?:(?::[a-fA-F\d]{1,4}){0,1}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,3}|:)|(?:[a-fA-F\d]{1,4}:){3}(?:(?::[a-fA-F\d]{1,4}){0,2}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,4}|:)|(?:[a-fA-F\d]{1,4}:){2}(?:(?::[a-fA-F\d]{1,4}){0,3}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,5}|:)|(?:[a-fA-F\d]{1,4}:){1}(?:(?::[a-fA-F\d]{1,4}){0,4}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,6}|:)|(?::(?:(?::[a-fA-F\d]{1,4}){0,5}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,7}|:)))(?:%[0-9a-zA-Z]{1,})?$)/.test(e);
}
var DEFAULT_INCLUDE = {
    cookies: !0,
    data: !0,
    headers: !0,
    query_string: !0,
    url: !0
  },
  INTEGRATION_NAME4 = "RequestData",
  _requestDataIntegration = (e = {}) => {
    const a = {
      ...DEFAULT_INCLUDE,
      ...e.include
    };
    return {
      name: INTEGRATION_NAME4,
      processEvent(n, t, s) {
        const {
            sdkProcessingMetadata: r = {}
          } = n,
          {
            normalizedRequest: o,
            ipAddress: i
          } = r,
          l = {
            ...a,
            ip: a.ip ?? s.getOptions().sendDefaultPii
          };
        return o && addNormalizedRequestDataToEvent(n, o, {
          ipAddress: i
        }, l), n;
      }
    };
  },
  requestDataIntegration = _requestDataIntegration;
function addNormalizedRequestDataToEvent(e, a, n, t) {
  if (e.request = {
    ...e.request,
    ...extractNormalizedRequestData(a, t)
  }, t.ip) {
    const s = a.headers && getClientIPAddress(a.headers) || n.ipAddress;
    s && (e.user = {
      ...e.user,
      ip_address: s
    });
  }
}
function extractNormalizedRequestData(e, a) {
  const n = {},
    t = {
      ...e.headers
    };
  if (a.headers && (n.headers = t, a.cookies || delete t.cookie, a.ip || ipHeaderNames.forEach(s => {
    delete t[s];
  })), n.method = e.method, a.url && (n.url = e.url), a.cookies) {
    const s = e.cookies || (t?.cookie ? parseCookie(t.cookie) : void 0);
    n.cookies = s || {};
  }
  return a.query_string && (n.query_string = e.query_string), a.data && (n.data = e.data), n;
}
var isHandlingConsoleInstrumentation = !1;
function addConsoleInstrumentationHandler(e) {
  const a = "console";
  addHandler(a, e), maybeInstrument(a, instrumentConsole);
}
function instrumentConsole() {
  "console" in GLOBAL_OBJ && CONSOLE_LEVELS.forEach(function (e) {
    e in GLOBAL_OBJ.console && fill(GLOBAL_OBJ.console, e, function (a) {
      return originalConsoleMethods[e] = a, function (...n) {
        const t = originalConsoleMethods[e];
        if (isHandlingConsoleInstrumentation) {
          t?.apply(GLOBAL_OBJ.console, n);
          return;
        }
        const s = {
          args: n,
          level: e
        };
        isHandlingConsoleInstrumentation = !0;
        try {
          triggerHandlers("console", s);
        } finally {
          isHandlingConsoleInstrumentation = !1;
        }
        t?.apply(GLOBAL_OBJ.console, n);
      };
    });
  });
}
function severityLevelFromString(e) {
  return e === "warn" ? "warning" : ["fatal", "error", "warning", "log", "info", "debug"].includes(e) ? e : "log";
}
var INTEGRATION_NAME5 = "CaptureConsole",
  _captureConsoleIntegration = (e = {}) => {
    const a = e.levels || CONSOLE_LEVELS,
      n = e.handled ?? !0;
    return {
      name: INTEGRATION_NAME5,
      setup(t) {
        "console" in GLOBAL_OBJ && addConsoleInstrumentationHandler(({
          args: s,
          level: r
        }) => {
          getClient() !== t || !a.includes(r) || consoleHandler(s, r, n);
        });
      }
    };
  },
  captureConsoleIntegration = _captureConsoleIntegration;
function consoleHandler(e, a, n) {
  const t = {
    level: severityLevelFromString(a),
    extra: {
      arguments: e
    }
  };
  withScope2(s => {
    if (s.addEventProcessor(i => (i.logger = "console", addExceptionMechanism(i, {
      handled: n,
      type: "auto.core.capture_console"
    }), i)), a === "assert") {
      if (!e[0]) {
        const i = `Assertion failed: ${safeJoin(e.slice(1), " ") || "console.assert"}`;
        s.setExtra("arguments", e.slice(1)), captureMessage(i, t);
      }
      return;
    }
    const r = e.find(i => i instanceof Error);
    if (r) {
      captureException(r, t);
      return;
    }
    const o = safeJoin(e, " ");
    captureMessage(o, t);
  });
}
var INTEGRATION_NAME6 = "Dedupe",
  _dedupeIntegration = () => {
    let e;
    return {
      name: INTEGRATION_NAME6,
      processEvent(a) {
        if (a.type) return a;
        try {
          if (_shouldDropEvent2(a, e)) return DEBUG_BUILD && debug.warn("Event dropped due to being a duplicate of previously captured event."), null;
        } catch {}
        return e = a;
      }
    };
  },
  dedupeIntegration = _dedupeIntegration;
function _shouldDropEvent2(e, a) {
  return a ? !!(_isSameMessageEvent(e, a) || _isSameExceptionEvent(e, a)) : !1;
}
function _isSameMessageEvent(e, a) {
  const n = e.message,
    t = a.message;
  return !(!n && !t || n && !t || !n && t || n !== t || !_isSameFingerprint(e, a) || !_isSameStacktrace(e, a));
}
function _isSameExceptionEvent(e, a) {
  const n = _getExceptionFromEvent(a),
    t = _getExceptionFromEvent(e);
  return !(!n || !t || n.type !== t.type || n.value !== t.value || !_isSameFingerprint(e, a) || !_isSameStacktrace(e, a));
}
function _isSameStacktrace(e, a) {
  let n = getFramesFromEvent(e),
    t = getFramesFromEvent(a);
  if (!n && !t) return !0;
  if (n && !t || !n && t || (n = n, t = t, t.length !== n.length)) return !1;
  for (let s = 0; s < t.length; s++) {
    const r = t[s],
      o = n[s];
    if (r.filename !== o.filename || r.lineno !== o.lineno || r.colno !== o.colno || r.function !== o.function) return !1;
  }
  return !0;
}
function _isSameFingerprint(e, a) {
  let n = e.fingerprint,
    t = a.fingerprint;
  if (!n && !t) return !0;
  if (n && !t || !n && t) return !1;
  n = n, t = t;
  try {
    return n.join("") === t.join("");
  } catch {
    return !1;
  }
}
function _getExceptionFromEvent(e) {
  return e.exception?.values?.[0];
}
var INTEGRATION_NAME7 = "ExtraErrorData",
  _extraErrorDataIntegration = (e = {}) => {
    const {
      depth: a = 3,
      captureErrorCause: n = !0
    } = e;
    return {
      name: INTEGRATION_NAME7,
      processEvent(t, s, r) {
        const {
          maxValueLength: o
        } = r.getOptions();
        return _enhanceEventWithErrorData(t, s, a, n, o);
      }
    };
  },
  extraErrorDataIntegration = _extraErrorDataIntegration;
function _enhanceEventWithErrorData(e, a = {}, n, t, s) {
  if (!a.originalException || !isError(a.originalException)) return e;
  const r = a.originalException.name || a.originalException.constructor.name,
    o = _extractErrorData(a.originalException, t, s);
  if (o) {
    const i = {
        ...e.contexts
      },
      l = normalize2(o, n);
    return isPlainObject(l) && (addNonEnumerableProperty(l, "__sentry_skip_normalization__", !0), i[r] = l), {
      ...e,
      contexts: i
    };
  }
  return e;
}
function _extractErrorData(e, a, n) {
  try {
    const t = ["name", "message", "stack", "line", "column", "fileName", "lineNumber", "columnNumber", "toJSON"],
      s = {};
    for (const r of Object.keys(e)) {
      if (t.indexOf(r) !== -1) continue;
      const o = e[r];
      s[r] = isError(o) || typeof o == "string" ? n ? truncate(`${o}`, n) : `${o}` : o;
    }
    if (a && e.cause !== void 0) if (isError(e.cause)) {
      const r = e.cause.name || e.cause.constructor.name;
      s.cause = {
        [r]: _extractErrorData(e.cause, !1, n)
      };
    } else s.cause = e.cause;
    if (typeof e.toJSON == "function") {
      const r = e.toJSON();
      for (const o of Object.keys(r)) {
        const i = r[o];
        s[o] = isError(i) ? i.toString() : i;
      }
    }
    return s;
  } catch (t) {
    DEBUG_BUILD && debug.error("Unable to extract extra data from the Error object:", t);
  }
  return null;
}
function normalizeArray(e, a) {
  let n = 0;
  for (let t = e.length - 1; t >= 0; t--) {
    const s = e[t];
    s === "." ? e.splice(t, 1) : s === ".." ? (e.splice(t, 1), n++) : n && (e.splice(t, 1), n--);
  }
  if (a) for (; n--; n) e.unshift("..");
  return e;
}
var splitPathRe = /^(\S+:\\|\/?)([\s\S]*?)((?:\.{1,2}|[^/\\]+?|)(\.[^./\\]*|))(?:[/\\]*)$/;
function splitPath(e) {
  const a = e.length > 1024 ? `<truncated>${e.slice(-1024)}` : e,
    n = splitPathRe.exec(a);
  return n ? n.slice(1) : [];
}
function resolve2(...e) {
  let a = "",
    n = !1;
  for (let t = e.length - 1; t >= -1 && !n; t--) {
    const s = t >= 0 ? e[t] : "/";
    s && (a = `${s}/${a}`, n = s.charAt(0) === "/");
  }
  return a = normalizeArray(a.split("/").filter(t => !!t), !n).join("/"), (n ? "/" : "") + a || ".";
}
function trim(e) {
  let a = 0;
  for (; a < e.length && e[a] === ""; a++);
  let n = e.length - 1;
  for (; n >= 0 && e[n] === ""; n--);
  return a > n ? [] : e.slice(a, n - a + 1);
}
function relative2(e, a) {
  e = resolve2(e).slice(1), a = resolve2(a).slice(1);
  const n = trim(e.split("/")),
    t = trim(a.split("/")),
    s = Math.min(n.length, t.length);
  let r = s;
  for (let i = 0; i < s; i++) if (n[i] !== t[i]) {
    r = i;
    break;
  }
  let o = [];
  for (let i = r; i < n.length; i++) o.push("..");
  return o = o.concat(t.slice(r)), o.join("/");
}
function basename3(e, a) {
  let n = splitPath(e)[2] || "";
  return a && n.slice(a.length * -1) === a && (n = n.slice(0, n.length - a.length)), n;
}