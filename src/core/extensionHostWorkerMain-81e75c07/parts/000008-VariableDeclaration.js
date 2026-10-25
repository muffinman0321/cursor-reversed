var DEFAULT_MAX_BREADCRUMBS = 100,
  Scope = class nt {
    constructor() {
      this._notifyingListeners = !1, this._scopeListeners = [], this._eventProcessors = [], this._breadcrumbs = [], this._attachments = [], this._user = {}, this._tags = {}, this._extra = {}, this._contexts = {}, this._sdkProcessingMetadata = {}, this._propagationContext = {
        traceId: generateTraceId(),
        sampleRand: Math.random()
      };
    }
    clone() {
      const a = new nt();
      return a._breadcrumbs = [...this._breadcrumbs], a._tags = {
        ...this._tags
      }, a._extra = {
        ...this._extra
      }, a._contexts = {
        ...this._contexts
      }, this._contexts.flags && (a._contexts.flags = {
        values: [...this._contexts.flags.values]
      }), a._user = this._user, a._level = this._level, a._session = this._session, a._transactionName = this._transactionName, a._fingerprint = this._fingerprint, a._eventProcessors = [...this._eventProcessors], a._attachments = [...this._attachments], a._sdkProcessingMetadata = {
        ...this._sdkProcessingMetadata
      }, a._propagationContext = {
        ...this._propagationContext
      }, a._client = this._client, a._lastEventId = this._lastEventId, _setSpanForScope(a, _getSpanForScope(this)), a;
    }
    setClient(a) {
      this._client = a;
    }
    setLastEventId(a) {
      this._lastEventId = a;
    }
    getClient() {
      return this._client;
    }
    lastEventId() {
      return this._lastEventId;
    }
    addScopeListener(a) {
      this._scopeListeners.push(a);
    }
    addEventProcessor(a) {
      return this._eventProcessors.push(a), this;
    }
    setUser(a) {
      return this._user = a || {
        email: void 0,
        id: void 0,
        ip_address: void 0,
        username: void 0
      }, this._session && updateSession(this._session, {
        user: a
      }), this._notifyScopeListeners(), this;
    }
    getUser() {
      return this._user;
    }
    setTags(a) {
      return this._tags = {
        ...this._tags,
        ...a
      }, this._notifyScopeListeners(), this;
    }
    setTag(a, n) {
      return this._tags = {
        ...this._tags,
        [a]: n
      }, this._notifyScopeListeners(), this;
    }
    setExtras(a) {
      return this._extra = {
        ...this._extra,
        ...a
      }, this._notifyScopeListeners(), this;
    }
    setExtra(a, n) {
      return this._extra = {
        ...this._extra,
        [a]: n
      }, this._notifyScopeListeners(), this;
    }
    setFingerprint(a) {
      return this._fingerprint = a, this._notifyScopeListeners(), this;
    }
    setLevel(a) {
      return this._level = a, this._notifyScopeListeners(), this;
    }
    setTransactionName(a) {
      return this._transactionName = a, this._notifyScopeListeners(), this;
    }
    setContext(a, n) {
      return n === null ? delete this._contexts[a] : this._contexts[a] = n, this._notifyScopeListeners(), this;
    }
    setSession(a) {
      return a ? this._session = a : delete this._session, this._notifyScopeListeners(), this;
    }
    getSession() {
      return this._session;
    }
    update(a) {
      if (!a) return this;
      const n = typeof a == "function" ? a(this) : a,
        t = n instanceof nt ? n.getScopeData() : isPlainObject(n) ? a : void 0,
        {
          tags: s,
          extra: r,
          user: o,
          contexts: i,
          level: l,
          fingerprint: m = [],
          propagationContext: d
        } = t || {};
      return this._tags = {
        ...this._tags,
        ...s
      }, this._extra = {
        ...this._extra,
        ...r
      }, this._contexts = {
        ...this._contexts,
        ...i
      }, o && Object.keys(o).length && (this._user = o), l && (this._level = l), m.length && (this._fingerprint = m), d && (this._propagationContext = d), this;
    }
    clear() {
      return this._breadcrumbs = [], this._tags = {}, this._extra = {}, this._user = {}, this._contexts = {}, this._level = void 0, this._transactionName = void 0, this._fingerprint = void 0, this._session = void 0, _setSpanForScope(this, void 0), this._attachments = [], this.setPropagationContext({
        traceId: generateTraceId(),
        sampleRand: Math.random()
      }), this._notifyScopeListeners(), this;
    }
    addBreadcrumb(a, n) {
      const t = typeof n == "number" ? n : DEFAULT_MAX_BREADCRUMBS;
      if (t <= 0) return this;
      const s = {
        timestamp: dateTimestampInSeconds(),
        ...a,
        message: a.message ? truncate(a.message, 2048) : a.message
      };
      return this._breadcrumbs.push(s), this._breadcrumbs.length > t && (this._breadcrumbs = this._breadcrumbs.slice(-t), this._client?.recordDroppedEvent("buffer_overflow", "log_item")), this._notifyScopeListeners(), this;
    }
    getLastBreadcrumb() {
      return this._breadcrumbs[this._breadcrumbs.length - 1];
    }
    clearBreadcrumbs() {
      return this._breadcrumbs = [], this._notifyScopeListeners(), this;
    }
    addAttachment(a) {
      return this._attachments.push(a), this;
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
        span: _getSpanForScope(this)
      };
    }
    setSDKProcessingMetadata(a) {
      return this._sdkProcessingMetadata = merge(this._sdkProcessingMetadata, a, 2), this;
    }
    setPropagationContext(a) {
      return this._propagationContext = a, this;
    }
    getPropagationContext() {
      return this._propagationContext;
    }
    captureException(a, n) {
      const t = n?.event_id || uuid4();
      if (!this._client) return DEBUG_BUILD && debug.warn("No client configured on scope - will not capture exception!"), t;
      const s = new Error("Sentry syntheticException");
      return this._client.captureException(a, {
        originalException: a,
        syntheticException: s,
        ...n,
        event_id: t
      }, this), t;
    }
    captureMessage(a, n, t) {
      const s = t?.event_id || uuid4();
      if (!this._client) return DEBUG_BUILD && debug.warn("No client configured on scope - will not capture message!"), s;
      const r = new Error(a);
      return this._client.captureMessage(a, n, {
        originalException: a,
        syntheticException: r,
        ...t,
        event_id: s
      }, this), s;
    }
    captureEvent(a, n) {
      const t = n?.event_id || uuid4();
      return this._client ? (this._client.captureEvent(a, {
        ...n,
        event_id: t
      }, this), t) : (DEBUG_BUILD && debug.warn("No client configured on scope - will not capture event!"), t);
    }
    _notifyScopeListeners() {
      this._notifyingListeners || (this._notifyingListeners = !0, this._scopeListeners.forEach(a => {
        a(this);
      }), this._notifyingListeners = !1);
    }
  };
function getDefaultCurrentScope() {
  return getGlobalSingleton("defaultCurrentScope", () => new Scope());
}
function getDefaultIsolationScope() {
  return getGlobalSingleton("defaultIsolationScope", () => new Scope());
}
var AsyncContextStack = class {
  constructor(e, a) {
    let n;
    e ? n = e : n = new Scope();
    let t;
    a ? t = a : t = new Scope(), this._stack = [{
      scope: n
    }], this._isolationScope = t;
  }
  withScope(e) {
    const a = this._pushScope();
    let n;
    try {
      n = e(a);
    } catch (t) {
      throw this._popScope(), t;
    }
    return isThenable2(n) ? n.then(t => (this._popScope(), t), t => {
      throw this._popScope(), t;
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
function getAsyncContextStack() {
  const e = getMainCarrier(),
    a = getSentryCarrier(e);
  return a.stack = a.stack || new AsyncContextStack(getDefaultCurrentScope(), getDefaultIsolationScope());
}
function withScope(e) {
  return getAsyncContextStack().withScope(e);
}
function withSetScope(e, a) {
  const n = getAsyncContextStack();
  return n.withScope(() => (n.getStackTop().scope = e, a(e)));
}
function withIsolationScope(e) {
  return getAsyncContextStack().withScope(() => e(getAsyncContextStack().getIsolationScope()));
}
function getStackAsyncContextStrategy() {
  return {
    withIsolationScope,
    withScope,
    withSetScope,
    withSetIsolationScope: (e, a) => withIsolationScope(a),
    getCurrentScope: () => getAsyncContextStack().getScope(),
    getIsolationScope: () => getAsyncContextStack().getIsolationScope()
  };
}
function getAsyncContextStrategy(e) {
  const a = getSentryCarrier(e);
  return a.acs ? a.acs : getStackAsyncContextStrategy();
}
function getCurrentScope() {
  const e = getMainCarrier();
  return getAsyncContextStrategy(e).getCurrentScope();
}
function getIsolationScope() {
  const e = getMainCarrier();
  return getAsyncContextStrategy(e).getIsolationScope();
}
function getGlobalScope() {
  return getGlobalSingleton("globalScope", () => new Scope());
}
function withScope2(...e) {
  const a = getMainCarrier(),
    n = getAsyncContextStrategy(a);
  if (e.length === 2) {
    const [t, s] = e;
    return t ? n.withSetScope(t, s) : n.withScope(s);
  }
  return n.withScope(e[0]);
}
function getClient() {
  return getCurrentScope().getClient();
}
function getTraceContextFromScope(e) {
  const a = e.getPropagationContext(),
    {
      traceId: n,
      parentSpanId: t,
      propagationSpanId: s
    } = a,
    r = {
      trace_id: n,
      span_id: s || generateSpanId()
    };
  return t && (r.parent_span_id = t), r;
}
var SEMANTIC_ATTRIBUTE_SENTRY_SOURCE = "sentry.source",
  SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE = "sentry.sample_rate",
  SEMANTIC_ATTRIBUTE_SENTRY_PREVIOUS_TRACE_SAMPLE_RATE = "sentry.previous_trace_sample_rate",
  SEMANTIC_ATTRIBUTE_SENTRY_OP = "sentry.op",
  SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN = "sentry.origin",
  SEMANTIC_ATTRIBUTE_SENTRY_MEASUREMENT_UNIT = "sentry.measurement_unit",
  SEMANTIC_ATTRIBUTE_SENTRY_MEASUREMENT_VALUE = "sentry.measurement_value",
  SEMANTIC_ATTRIBUTE_SENTRY_CUSTOM_SPAN_NAME = "sentry.custom_span_name",
  SEMANTIC_ATTRIBUTE_PROFILE_ID = "sentry.profile_id",
  SEMANTIC_ATTRIBUTE_EXCLUSIVE_TIME = "sentry.exclusive_time",
  SPAN_STATUS_UNSET = 0,
  SPAN_STATUS_OK = 1,
  SPAN_STATUS_ERROR = 2;
function getSpanStatusFromHttpCode(e) {
  if (e < 400 && e >= 100) return {
    code: SPAN_STATUS_OK
  };
  if (e >= 400 && e < 500) switch (e) {
    case 401:
      return {
        code: SPAN_STATUS_ERROR,
        message: "unauthenticated"
      };
    case 403:
      return {
        code: SPAN_STATUS_ERROR,
        message: "permission_denied"
      };
    case 404:
      return {
        code: SPAN_STATUS_ERROR,
        message: "not_found"
      };
    case 409:
      return {
        code: SPAN_STATUS_ERROR,
        message: "already_exists"
      };
    case 413:
      return {
        code: SPAN_STATUS_ERROR,
        message: "failed_precondition"
      };
    case 429:
      return {
        code: SPAN_STATUS_ERROR,
        message: "resource_exhausted"
      };
    case 499:
      return {
        code: SPAN_STATUS_ERROR,
        message: "cancelled"
      };
    default:
      return {
        code: SPAN_STATUS_ERROR,
        message: "invalid_argument"
      };
  }
  if (e >= 500 && e < 600) switch (e) {
    case 501:
      return {
        code: SPAN_STATUS_ERROR,
        message: "unimplemented"
      };
    case 503:
      return {
        code: SPAN_STATUS_ERROR,
        message: "unavailable"
      };
    case 504:
      return {
        code: SPAN_STATUS_ERROR,
        message: "deadline_exceeded"
      };
    default:
      return {
        code: SPAN_STATUS_ERROR,
        message: "internal_error"
      };
  }
  return {
    code: SPAN_STATUS_ERROR,
    message: "internal_error"
  };
}
function setHttpStatus(e, a) {
  e.setAttribute("http.response.status_code", a);
  const n = getSpanStatusFromHttpCode(a);
  n.message !== "unknown_error" && e.setStatus(n);
}
var SCOPE_ON_START_SPAN_FIELD = "_sentryScope",
  ISOLATION_SCOPE_ON_START_SPAN_FIELD = "_sentryIsolationScope";
function wrapScopeWithWeakRef(e) {
  try {
    const a = GLOBAL_OBJ.WeakRef;
    if (typeof a == "function") return new a(e);
  } catch {}
  return e;
}
function unwrapScopeFromWeakRef(e) {
  if (e) {
    if (typeof e == "object" && "deref" in e && typeof e.deref == "function") try {
      return e.deref();
    } catch {
      return;
    }
    return e;
  }
}
function setCapturedScopesOnSpan(e, a, n) {
  e && (addNonEnumerableProperty(e, ISOLATION_SCOPE_ON_START_SPAN_FIELD, wrapScopeWithWeakRef(n)), addNonEnumerableProperty(e, SCOPE_ON_START_SPAN_FIELD, a));
}
function getCapturedScopesOnSpan(e) {
  const a = e;
  return {
    scope: a[SCOPE_ON_START_SPAN_FIELD],
    isolationScope: unwrapScopeFromWeakRef(a[ISOLATION_SCOPE_ON_START_SPAN_FIELD])
  };
}
var SENTRY_BAGGAGE_KEY_PREFIX = "sentry-",
  SENTRY_BAGGAGE_KEY_PREFIX_REGEX = /^sentry-/;
function baggageHeaderToDynamicSamplingContext(e) {
  const a = parseBaggageHeader(e);
  if (!a) return;
  const n = Object.entries(a).reduce((t, [s, r]) => {
    if (s.match(SENTRY_BAGGAGE_KEY_PREFIX_REGEX)) {
      const o = s.slice(SENTRY_BAGGAGE_KEY_PREFIX.length);
      t[o] = r;
    }
    return t;
  }, {});
  if (Object.keys(n).length > 0) return n;
}
function parseBaggageHeader(e) {
  if (!(!e || !isString2(e) && !Array.isArray(e))) return Array.isArray(e) ? e.reduce((a, n) => {
    const t = baggageHeaderToObject(n);
    return Object.entries(t).forEach(([s, r]) => {
      a[s] = r;
    }), a;
  }, {}) : baggageHeaderToObject(e);
}
function baggageHeaderToObject(e) {
  return e.split(",").map(a => {
    const n = a.indexOf("=");
    if (n === -1) return [];
    const t = a.slice(0, n),
      s = a.slice(n + 1);
    return [t, s].map(r => {
      try {
        return decodeURIComponent(r.trim());
      } catch {
        return;
      }
    });
  }).reduce((a, [n, t]) => (n && t && (a[n] = t), a), {});
}
var ORG_ID_REGEX = /^o(\d+)\./;
function dsnToString(e, a = !1) {
  const {
    host: n,
    path: t,
    pass: s,
    port: r,
    projectId: o,
    protocol: i,
    publicKey: l
  } = e;
  return `${i}://${l}${a && s ? `:${s}` : ""}@${n}${r ? `:${r}` : ""}/${t && `${t}/`}${o}`;
}
function extractOrgIdFromDsnHost(e) {
  return e.match(ORG_ID_REGEX)?.[1];
}
function extractOrgIdFromClient(e) {
  const a = e.getOptions(),
    {
      host: n
    } = e.getDsn() || {};
  let t;
  return a.orgId ? t = String(a.orgId) : n && (t = extractOrgIdFromDsnHost(n)), t;
}
function parseSampleRate(e) {
  if (typeof e == "boolean") return Number(e);
  const a = typeof e == "string" ? parseFloat(e) : e;
  if (!(typeof a != "number" || isNaN(a) || a < 0 || a > 1)) return a;
}
var TRACEPARENT_REGEXP = new RegExp("^[ \\t]*([0-9a-f]{32})?-?([0-9a-f]{16})?-?([01])?[ \\t]*$"),
  TRACE_FLAG_NONE = 0,
  TRACE_FLAG_SAMPLED = 1,
  hasShownSpanDropWarning = !1;
function spanToTransactionTraceContext(e) {
  const {
      spanId: a,
      traceId: n
    } = e.spanContext(),
    {
      data: t,
      op: s,
      parent_span_id: r,
      status: o,
      origin: i,
      links: l
    } = spanToJSON(e);
  return {
    parent_span_id: r,
    span_id: a,
    trace_id: n,
    data: t,
    op: s,
    status: o,
    origin: i,
    links: l
  };
}
function spanToTraceContext(e) {
  const {
      spanId: a,
      traceId: n,
      isRemote: t
    } = e.spanContext(),
    s = t ? a : spanToJSON(e).parent_span_id,
    r = getCapturedScopesOnSpan(e).scope,
    o = t ? r?.getPropagationContext().propagationSpanId || generateSpanId() : a;
  return {
    parent_span_id: s,
    span_id: o,
    trace_id: n
  };
}
function convertSpanLinksForEnvelope(e) {
  if (e && e.length > 0) return e.map(({
    context: {
      spanId: a,
      traceId: n,
      traceFlags: t,
      ...s
    },
    attributes: r
  }) => ({
    span_id: a,
    trace_id: n,
    sampled: t === TRACE_FLAG_SAMPLED,
    attributes: r,
    ...s
  }));
}
function spanTimeInputToSeconds(e) {
  return typeof e == "number" ? ensureTimestampInSeconds(e) : Array.isArray(e) ? e[0] + e[1] / 1e9 : e instanceof Date ? ensureTimestampInSeconds(e.getTime()) : timestampInSeconds();
}
function ensureTimestampInSeconds(e) {
  return e > 9999999999 ? e / 1e3 : e;
}
function spanToJSON(e) {
  if (spanIsSentrySpan(e)) return e.getSpanJSON();
  const {
    spanId: a,
    traceId: n
  } = e.spanContext();
  if (spanIsOpenTelemetrySdkTraceBaseSpan(e)) {
    const {
        attributes: t,
        startTime: s,
        name: r,
        endTime: o,
        status: i,
        links: l
      } = e,
      m = "parentSpanId" in e ? e.parentSpanId : "parentSpanContext" in e ? e.parentSpanContext?.spanId : void 0;
    return {
      span_id: a,
      trace_id: n,
      data: t,
      description: r,
      parent_span_id: m,
      start_timestamp: spanTimeInputToSeconds(s),
      timestamp: spanTimeInputToSeconds(o) || void 0,
      status: getStatusMessage(i),
      op: t[SEMANTIC_ATTRIBUTE_SENTRY_OP],
      origin: t[SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN],
      links: convertSpanLinksForEnvelope(l)
    };
  }
  return {
    span_id: a,
    trace_id: n,
    start_timestamp: 0,
    data: {}
  };
}
function spanIsOpenTelemetrySdkTraceBaseSpan(e) {
  const a = e;
  return !!a.attributes && !!a.startTime && !!a.name && !!a.endTime && !!a.status;
}
function spanIsSentrySpan(e) {
  return typeof e.getSpanJSON == "function";
}
function spanIsSampled(e) {
  const {
    traceFlags: a
  } = e.spanContext();
  return a === TRACE_FLAG_SAMPLED;
}
function getStatusMessage(e) {
  if (!(!e || e.code === SPAN_STATUS_UNSET)) return e.code === SPAN_STATUS_OK ? "ok" : e.message || "internal_error";
}
var CHILD_SPANS_FIELD = "_sentryChildSpans",
  ROOT_SPAN_FIELD = "_sentryRootSpan";
function addChildSpanToSpan(e, a) {
  const n = e[ROOT_SPAN_FIELD] || e;
  addNonEnumerableProperty(a, ROOT_SPAN_FIELD, n), e[CHILD_SPANS_FIELD] ? e[CHILD_SPANS_FIELD].add(a) : addNonEnumerableProperty(e, CHILD_SPANS_FIELD, new Set([a]));
}
function getSpanDescendants(e) {
  const a = new Set();
  function n(t) {
    if (!a.has(t) && spanIsSampled(t)) {
      a.add(t);
      const s = t[CHILD_SPANS_FIELD] ? Array.from(t[CHILD_SPANS_FIELD]) : [];
      for (const r of s) n(r);
    }
  }
  return n(e), Array.from(a);
}
function getRootSpan(e) {
  return e[ROOT_SPAN_FIELD] || e;
}
function getActiveSpan() {
  const e = getMainCarrier(),
    a = getAsyncContextStrategy(e);
  return a.getActiveSpan ? a.getActiveSpan() : _getSpanForScope(getCurrentScope());
}
function showSpanDropWarning() {
  hasShownSpanDropWarning || (consoleSandbox(() => {
    console.warn("[Sentry] Returning null from `beforeSendSpan` is disallowed. To drop certain spans, configure the respective integrations directly or use `ignoreSpans`.");
  }), hasShownSpanDropWarning = !0);
}
function hasSpansEnabled(e) {
  if (typeof __SENTRY_TRACING__ == "boolean" && !__SENTRY_TRACING__) return !1;
  const a = e || getClient()?.getOptions();
  return !!a && (a.tracesSampleRate != null || !!a.tracesSampler);
}
function logIgnoredSpan(e) {
  debug.log(`Ignoring span ${e.op} - ${e.description} because it matches \`ignoreSpans\`.`);
}
function shouldIgnoreSpan(e, a) {
  if (!a?.length || !e.description) return !1;
  for (const n of a) {
    if (isStringOrRegExp(n)) {
      if (isMatchingPattern(e.description, n)) return DEBUG_BUILD && logIgnoredSpan(e), !0;
      continue;
    }
    if (!n.name && !n.op) continue;
    const t = n.name ? isMatchingPattern(e.description, n.name) : !0,
      s = n.op ? e.op && isMatchingPattern(e.op, n.op) : !0;
    if (t && s) return DEBUG_BUILD && logIgnoredSpan(e), !0;
  }
  return !1;
}
function isStringOrRegExp(e) {
  return typeof e == "string" || e instanceof RegExp;
}
var DEFAULT_ENVIRONMENT = "production",
  FROZEN_DSC_FIELD = "_frozenDsc";
function freezeDscOnSpan(e, a) {
  addNonEnumerableProperty(e, FROZEN_DSC_FIELD, a);
}
function getDynamicSamplingContextFromClient(e, a) {
  const n = a.getOptions(),
    {
      publicKey: t
    } = a.getDsn() || {},
    s = {
      environment: n.environment || DEFAULT_ENVIRONMENT,
      release: n.release,
      public_key: t,
      trace_id: e,
      org_id: extractOrgIdFromClient(a)
    };
  return a.emit("createDsc", s), s;
}
function getDynamicSamplingContextFromScope(e, a) {
  const n = a.getPropagationContext();
  return n.dsc || getDynamicSamplingContextFromClient(n.traceId, e);
}
function getDynamicSamplingContextFromSpan(e) {
  const a = getClient();
  if (!a) return {};
  const n = getRootSpan(e),
    t = spanToJSON(n),
    s = t.data,
    r = n.spanContext().traceState,
    o = r?.get("sentry.sample_rate") ?? s[SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE] ?? s[SEMANTIC_ATTRIBUTE_SENTRY_PREVIOUS_TRACE_SAMPLE_RATE];
  function i(T) {
    return (typeof o == "number" || typeof o == "string") && (T.sample_rate = `${o}`), T;
  }
  const l = n[FROZEN_DSC_FIELD];
  if (l) return i(l);
  const m = r?.get("sentry.dsc"),
    d = m && baggageHeaderToDynamicSamplingContext(m);
  if (d) return i(d);
  const c = getDynamicSamplingContextFromClient(e.spanContext().traceId, a),
    u = s[SEMANTIC_ATTRIBUTE_SENTRY_SOURCE],
    _ = t.description;
  return u !== "url" && _ && (c.transaction = _), hasSpansEnabled() && (c.sampled = String(spanIsSampled(n)), c.sample_rand = r?.get("sentry.sample_rand") ?? getCapturedScopesOnSpan(n).scope?.getPropagationContext().sampleRand.toString()), i(c), a.emit("createDsc", c, n), c;
}
var SentryNonRecordingSpan = class {
    constructor(e = {}) {
      this._traceId = e.traceId || generateTraceId(), this._spanId = e.spanId || generateSpanId();
    }
    spanContext() {
      return {
        spanId: this._spanId,
        traceId: this._traceId,
        traceFlags: TRACE_FLAG_NONE
      };
    }
    end(e) {}
    setAttribute(e, a) {
      return this;
    }
    setAttributes(e) {
      return this;
    }
    setStatus(e) {
      return this;
    }
    updateName(e) {
      return this;
    }
    isRecording() {
      return !1;
    }
    addEvent(e, a, n) {
      return this;
    }
    addLink(e) {
      return this;
    }
    addLinks(e) {
      return this;
    }
    recordException(e, a) {}
  },
  SOLID_PROXY_SYMBOL_DESCRIPTION = "solid-proxy";
function normalize2(e, a = 100, n = 1 / 0) {
  try {
    return visit("", e, a, n);
  } catch (t) {
    return {
      ERROR: `**non-serializable** (${t})`
    };
  }
}
function visit(e, a, n = 1 / 0, t = 1 / 0, s = memoBuilder()) {
  const [r, o] = s;
  if (a == null || ["boolean", "string"].includes(typeof a) || typeof a == "number" && Number.isFinite(a)) return a;
  if (isSolidStoreProxy(a)) return "[SolidStore]";
  const i = stringifyValue(e, a);
  if (!i.startsWith("[object ")) return i;
  if (a.__sentry_skip_normalization__) return a;
  const l = typeof a.__sentry_override_normalization_depth__ == "number" ? a.__sentry_override_normalization_depth__ : n;
  if (l === 0) return i.replace("object ", "");
  if (r(a)) return "[Circular ~]";
  const m = a;
  if (m && typeof m.toJSON == "function") try {
    const _ = m.toJSON();
    return visit("", _, l - 1, t, s);
  } catch {}
  const d = Array.isArray(a) ? [] : {};
  let c = 0;
  const u = convertToPlainObject(a);
  for (const _ in u) {
    if (!Object.prototype.hasOwnProperty.call(u, _)) continue;
    if (c >= t) {
      d[_] = "[MaxProperties ~]";
      break;
    }
    const T = Object.getOwnPropertyDescriptor(u, _);
    if (_ === "children" && T && !("value" in T)) {
      d[_] = "[Getter]", c++;
      continue;
    }
    const v = u[_];
    d[_] = visit(_, v, l - 1, t, s), c++;
  }
  return o(a), d;
}
function stringifyValue(e, a) {
  try {
    if (e === "domain" && a && typeof a == "object" && a._events) return "[Domain]";
    if (e === "domainEmitter") return "[DomainEmitter]";
    if (typeof global < "u" && a === global) return "[Global]";
    if (typeof window < "u" && a === window) return "[Window]";
    if (typeof document < "u" && a === document) return "[Document]";
    if (isVueViewModel(a)) return "[VueViewModel]";
    if (isSyntheticEvent(a)) return "[SyntheticEvent]";
    if (typeof a == "number" && !Number.isFinite(a)) return `[${a}]`;
    if (typeof a == "function") return `[Function: ${getFunctionName(a)}]`;
    if (typeof a == "symbol") return `[${String(a)}]`;
    if (typeof a == "bigint") return `[BigInt: ${String(a)}]`;
    const n = getConstructorName(a);
    return /^HTML(\w*)Element$/.test(n) ? `[HTMLElement: ${n}]` : `[object ${n}]`;
  } catch (n) {
    return `**non-serializable** (${n})`;
  }
}
function isSolidStoreProxy(e) {
  if (e === null || typeof e != "object") return !1;
  try {
    return Object.getOwnPropertySymbols(e).some(a => a.description === SOLID_PROXY_SYMBOL_DESCRIPTION);
  } catch {
    return !1;
  }
}
function getConstructorName(e) {
  const a = Object.getPrototypeOf(e);
  return a?.constructor ? a.constructor.name : "null prototype";
}
function memoBuilder() {
  const e = new WeakSet();
  function a(t) {
    return e.has(t) ? !0 : (e.add(t), !1);
  }
  function n(t) {
    e.delete(t);
  }
  return [a, n];
}
function createEnvelope(e, a = []) {
  return [e, a];
}
function forEachEnvelopeItem(e, a) {
  const n = e[1];
  for (const t of n) {
    const s = t[0].type;
    if (a(t, s)) return !0;
  }
  return !1;
}
function encodeUTF8(e) {
  const a = getSentryCarrier(GLOBAL_OBJ);
  return a.encodePolyfill ? a.encodePolyfill(e) : new TextEncoder().encode(e);
}
function serializeEnvelope(e) {
  const [a, n] = e;
  let t = JSON.stringify(a);
  function s(r) {
    typeof t == "string" ? t = typeof r == "string" ? t + r : [encodeUTF8(t), r] : t.push(typeof r == "string" ? encodeUTF8(r) : r);
  }
  for (const r of n) {
    const [o, i] = r;
    if (s(`
${JSON.stringify(o)}
`), typeof i == "string" || i instanceof Uint8Array) s(i);else {
      let l;
      try {
        l = JSON.stringify(i);
      } catch {
        l = JSON.stringify(normalize2(i));
      }
      s(l);
    }
  }
  return typeof t == "string" ? t : concatBuffers(t);
}
function concatBuffers(e) {
  const a = e.reduce((s, r) => s + r.length, 0),
    n = new Uint8Array(a);
  let t = 0;
  for (const s of e) n.set(s, t), t += s.length;
  return n;
}
function createSpanEnvelopeItem(e) {
  return [{
    type: "span"
  }, e];
}
function createSpanEnvelope(e, a) {
  function n(_) {
    return !!_.trace_id && !!_.public_key;
  }
  const t = getDynamicSamplingContextFromSpan(e[0]),
    s = a?.getDsn(),
    r = a?.getOptions().tunnel,
    o = {
      sent_at: new Date().toISOString(),
      ...(n(t) && {
        trace: t
      }),
      ...(!!r && s && {
        dsn: dsnToString(s)
      })
    },
    {
      beforeSendSpan: i,
      ignoreSpans: l
    } = a?.getOptions() || {},
    m = l?.length ? e.filter(_ => !shouldIgnoreSpan(spanToJSON(_), l)) : e,
    d = e.length - m.length;
  d && a?.recordDroppedEvent("before_send", "span", d);
  const c = i ? _ => {
      const T = spanToJSON(_),
        v = i(T);
      return v || (showSpanDropWarning(), T);
    } : spanToJSON,
    u = [];
  for (const _ of m) {
    const T = c(_);
    T && u.push(createSpanEnvelopeItem(T));
  }
  return createEnvelope(o, u);
}
function logSpanStart(e) {
  if (!DEBUG_BUILD) return;
  const {
      description: a = "< unknown name >",
      op: n = "< unknown op >",
      parent_span_id: t
    } = spanToJSON(e),
    {
      spanId: s
    } = e.spanContext(),
    r = spanIsSampled(e),
    o = getRootSpan(e),
    i = o === e,
    l = `[Tracing] Starting ${r ? "sampled" : "unsampled"} ${i ? "root " : ""}span`,
    m = [`op: ${n}`, `name: ${a}`, `ID: ${s}`];
  if (t && m.push(`parent ID: ${t}`), !i) {
    const {
      op: d,
      description: c
    } = spanToJSON(o);
    m.push(`root ID: ${o.spanContext().spanId}`), d && m.push(`root op: ${d}`), c && m.push(`root description: ${c}`);
  }
  debug.log(`${l}
  ${m.join(`
  `)}`);
}
function logSpanEnd(e) {
  if (!DEBUG_BUILD) return;
  const {
      description: a = "< unknown name >",
      op: n = "< unknown op >"
    } = spanToJSON(e),
    {
      spanId: t
    } = e.spanContext(),
    r = getRootSpan(e) === e,
    o = `[Tracing] Finishing "${n}" ${r ? "root " : ""}span "${a}" with ID ${t}`;
  debug.log(o);
}
function timedEventsToMeasurements(e) {
  if (!e || e.length === 0) return;
  const a = {};
  return e.forEach(n => {
    const t = n.attributes || {},
      s = t[SEMANTIC_ATTRIBUTE_SENTRY_MEASUREMENT_UNIT],
      r = t[SEMANTIC_ATTRIBUTE_SENTRY_MEASUREMENT_VALUE];
    typeof s == "string" && typeof r == "number" && (a[n.name] = {
      value: r,
      unit: s
    });
  }), a;
}
var MAX_SPAN_COUNT = 1e3,
  SentrySpan = class {
    constructor(e = {}) {
      this._traceId = e.traceId || generateTraceId(), this._spanId = e.spanId || generateSpanId(), this._startTime = e.startTimestamp || timestampInSeconds(), this._links = e.links, this._attributes = {}, this.setAttributes({
        [SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "manual",
        [SEMANTIC_ATTRIBUTE_SENTRY_OP]: e.op,
        ...e.attributes
      }), this._name = e.name, e.parentSpanId && (this._parentSpanId = e.parentSpanId), "sampled" in e && (this._sampled = e.sampled), e.endTimestamp && (this._endTime = e.endTimestamp), this._events = [], this._isStandaloneSpan = e.isStandalone, this._endTime && this._onSpanEnded();
    }
    addLink(e) {
      return this._links ? this._links.push(e) : this._links = [e], this;
    }
    addLinks(e) {
      return this._links ? this._links.push(...e) : this._links = e, this;
    }
    recordException(e, a) {}
    spanContext() {
      const {
        _spanId: e,
        _traceId: a,
        _sampled: n
      } = this;
      return {
        spanId: e,
        traceId: a,
        traceFlags: n ? TRACE_FLAG_SAMPLED : TRACE_FLAG_NONE
      };
    }
    setAttribute(e, a) {
      return a === void 0 ? delete this._attributes[e] : this._attributes[e] = a, this;
    }
    setAttributes(e) {
      return Object.keys(e).forEach(a => this.setAttribute(a, e[a])), this;
    }
    updateStartTime(e) {
      this._startTime = spanTimeInputToSeconds(e);
    }
    setStatus(e) {
      return this._status = e, this;
    }
    updateName(e) {
      return this._name = e, this.setAttribute(SEMANTIC_ATTRIBUTE_SENTRY_SOURCE, "custom"), this;
    }
    end(e) {
      this._endTime || (this._endTime = spanTimeInputToSeconds(e), logSpanEnd(this), this._onSpanEnded());
    }
    getSpanJSON() {
      return {
        data: this._attributes,
        description: this._name,
        op: this._attributes[SEMANTIC_ATTRIBUTE_SENTRY_OP],
        parent_span_id: this._parentSpanId,
        span_id: this._spanId,
        start_timestamp: this._startTime,
        status: getStatusMessage(this._status),
        timestamp: this._endTime,
        trace_id: this._traceId,
        origin: this._attributes[SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN],
        profile_id: this._attributes[SEMANTIC_ATTRIBUTE_PROFILE_ID],
        exclusive_time: this._attributes[SEMANTIC_ATTRIBUTE_EXCLUSIVE_TIME],
        measurements: timedEventsToMeasurements(this._events),
        is_segment: this._isStandaloneSpan && getRootSpan(this) === this || void 0,
        segment_id: this._isStandaloneSpan ? getRootSpan(this).spanContext().spanId : void 0,
        links: convertSpanLinksForEnvelope(this._links)
      };
    }
    isRecording() {
      return !this._endTime && !!this._sampled;
    }
    addEvent(e, a, n) {
      DEBUG_BUILD && debug.log("[Tracing] Adding an event to span:", e);
      const t = isSpanTimeInput(a) ? a : n || timestampInSeconds(),
        s = isSpanTimeInput(a) ? {} : a || {},
        r = {
          name: e,
          time: spanTimeInputToSeconds(t),
          attributes: s
        };
      return this._events.push(r), this;
    }
    isStandaloneSpan() {
      return !!this._isStandaloneSpan;
    }
    _onSpanEnded() {
      const e = getClient();
      if (e && e.emit("spanEnd", this), !(this._isStandaloneSpan || this === getRootSpan(this))) return;
      if (this._isStandaloneSpan) {
        this._sampled ? sendSpanEnvelope(createSpanEnvelope([this], e)) : (DEBUG_BUILD && debug.log("[Tracing] Discarding standalone span because its trace was not chosen to be sampled."), e && e.recordDroppedEvent("sample_rate", "span"));
        return;
      }
      const n = this._convertSpanToTransaction();
      n && (getCapturedScopesOnSpan(this).scope || getCurrentScope()).captureEvent(n);
    }
    _convertSpanToTransaction() {
      if (!isFullFinishedSpan(spanToJSON(this))) return;
      this._name || (DEBUG_BUILD && debug.warn("Transaction has no name, falling back to `<unlabeled transaction>`."), this._name = "<unlabeled transaction>");
      const {
          scope: e,
          isolationScope: a
        } = getCapturedScopesOnSpan(this),
        n = e?.getScopeData().sdkProcessingMetadata?.normalizedRequest;
      if (this._sampled !== !0) return;
      const s = getSpanDescendants(this).filter(m => m !== this && !isStandaloneSpan(m)).map(m => spanToJSON(m)).filter(isFullFinishedSpan),
        r = this._attributes[SEMANTIC_ATTRIBUTE_SENTRY_SOURCE];
      delete this._attributes[SEMANTIC_ATTRIBUTE_SENTRY_CUSTOM_SPAN_NAME], s.forEach(m => {
        delete m.data[SEMANTIC_ATTRIBUTE_SENTRY_CUSTOM_SPAN_NAME];
      });
      const o = {
          contexts: {
            trace: spanToTransactionTraceContext(this)
          },
          spans: s.length > MAX_SPAN_COUNT ? s.sort((m, d) => m.start_timestamp - d.start_timestamp).slice(0, MAX_SPAN_COUNT) : s,
          start_timestamp: this._startTime,
          timestamp: this._endTime,
          transaction: this._name,
          type: "transaction",
          sdkProcessingMetadata: {
            capturedSpanScope: e,
            capturedSpanIsolationScope: a,
            dynamicSamplingContext: getDynamicSamplingContextFromSpan(this)
          },
          request: n,
          ...(r && {
            transaction_info: {
              source: r
            }
          })
        },
        i = timedEventsToMeasurements(this._events);
      return i && Object.keys(i).length && (DEBUG_BUILD && debug.log("[Measurements] Adding measurements to transaction event", JSON.stringify(i, void 0, 2)), o.measurements = i), o;
    }
  };
function isSpanTimeInput(e) {
  return e && typeof e == "number" || e instanceof Date || Array.isArray(e);
}
function isFullFinishedSpan(e) {
  return !!e.start_timestamp && !!e.timestamp && !!e.span_id && !!e.trace_id;
}
function isStandaloneSpan(e) {
  return e instanceof SentrySpan && e.isStandaloneSpan();
}
function sendSpanEnvelope(e) {
  const a = getClient();
  if (!a) return;
  const n = e[1];
  if (!n || n.length === 0) {
    a.recordDroppedEvent("before_send", "span");
    return;
  }
  a.sendEnvelope(e);
}
function handleCallbackErrors(e, a, n = () => {}, t = () => {}) {
  let s;
  try {
    s = e();
  } catch (r) {
    throw a(r), n(), r;
  }
  return maybeHandlePromiseRejection(s, a, n, t);
}
function maybeHandlePromiseRejection(e, a, n, t) {
  return isThenable2(e) ? e.then(s => (n(), t(s), s), s => {
    throw a(s), n(), s;
  }) : (n(), t(e), e);
}