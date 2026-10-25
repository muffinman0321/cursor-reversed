var KR = 100,
  Tn = class ph {
    constructor() {
      this._notifyingListeners = !1, this._scopeListeners = [], this._eventProcessors = [], this._breadcrumbs = [], this._attachments = [], this._user = {}, this._tags = {}, this._extra = {}, this._contexts = {}, this._sdkProcessingMetadata = {}, this._propagationContext = {
        traceId: Wo(),
        sampleRand: Math.random()
      };
    }
    clone() {
      const t = new ph();
      return t._breadcrumbs = [...this._breadcrumbs], t._tags = {
        ...this._tags
      }, t._extra = {
        ...this._extra
      }, t._contexts = {
        ...this._contexts
      }, this._contexts.flags && (t._contexts.flags = {
        values: [...this._contexts.flags.values]
      }), t._user = this._user, t._level = this._level, t._session = this._session, t._transactionName = this._transactionName, t._fingerprint = this._fingerprint, t._eventProcessors = [...this._eventProcessors], t._attachments = [...this._attachments], t._sdkProcessingMetadata = {
        ...this._sdkProcessingMetadata
      }, t._propagationContext = {
        ...this._propagationContext
      }, t._client = this._client, t._lastEventId = this._lastEventId, Ko(t, Ns(this)), t;
    }
    setClient(t) {
      this._client = t;
    }
    setLastEventId(t) {
      this._lastEventId = t;
    }
    getClient() {
      return this._client;
    }
    lastEventId() {
      return this._lastEventId;
    }
    addScopeListener(t) {
      this._scopeListeners.push(t);
    }
    addEventProcessor(t) {
      return this._eventProcessors.push(t), this;
    }
    setUser(t) {
      return this._user = t || {
        email: void 0,
        id: void 0,
        ip_address: void 0,
        username: void 0
      }, this._session && GR(this._session, {
        user: t
      }), this._notifyScopeListeners(), this;
    }
    getUser() {
      return this._user;
    }
    setTags(t) {
      return this._tags = {
        ...this._tags,
        ...t
      }, this._notifyScopeListeners(), this;
    }
    setTag(t, r) {
      return this._tags = {
        ...this._tags,
        [t]: r
      }, this._notifyScopeListeners(), this;
    }
    setExtras(t) {
      return this._extra = {
        ...this._extra,
        ...t
      }, this._notifyScopeListeners(), this;
    }
    setExtra(t, r) {
      return this._extra = {
        ...this._extra,
        [t]: r
      }, this._notifyScopeListeners(), this;
    }
    setFingerprint(t) {
      return this._fingerprint = t, this._notifyScopeListeners(), this;
    }
    setLevel(t) {
      return this._level = t, this._notifyScopeListeners(), this;
    }
    setTransactionName(t) {
      return this._transactionName = t, this._notifyScopeListeners(), this;
    }
    setContext(t, r) {
      return r === null ? delete this._contexts[t] : this._contexts[t] = r, this._notifyScopeListeners(), this;
    }
    setSession(t) {
      return t ? this._session = t : delete this._session, this._notifyScopeListeners(), this;
    }
    getSession() {
      return this._session;
    }
    update(t) {
      if (!t) return this;
      const r = typeof t == "function" ? t(this) : t,
        n = r instanceof ph ? r.getScopeData() : Fo(r) ? t : void 0,
        {
          tags: s,
          extra: i,
          user: o,
          contexts: a,
          level: c,
          fingerprint: l = [],
          propagationContext: u
        } = n || {};
      return this._tags = {
        ...this._tags,
        ...s
      }, this._extra = {
        ...this._extra,
        ...i
      }, this._contexts = {
        ...this._contexts,
        ...a
      }, o && Object.keys(o).length && (this._user = o), c && (this._level = c), l.length && (this._fingerprint = l), u && (this._propagationContext = u), this;
    }
    clear() {
      return this._breadcrumbs = [], this._tags = {}, this._extra = {}, this._user = {}, this._contexts = {}, this._level = void 0, this._transactionName = void 0, this._fingerprint = void 0, this._session = void 0, Ko(this, void 0), this._attachments = [], this.setPropagationContext({
        traceId: Wo(),
        sampleRand: Math.random()
      }), this._notifyScopeListeners(), this;
    }
    addBreadcrumb(t, r) {
      const n = typeof r == "number" ? r : KR;
      if (n <= 0) return this;
      const s = {
        timestamp: sd(),
        ...t,
        message: t.message ? td(t.message, 2048) : t.message
      };
      return this._breadcrumbs.push(s), this._breadcrumbs.length > n && (this._breadcrumbs = this._breadcrumbs.slice(-n), this._client?.recordDroppedEvent("buffer_overflow", "log_item")), this._notifyScopeListeners(), this;
    }
    getLastBreadcrumb() {
      return this._breadcrumbs[this._breadcrumbs.length - 1];
    }
    clearBreadcrumbs() {
      return this._breadcrumbs = [], this._notifyScopeListeners(), this;
    }
    addAttachment(t) {
      return this._attachments.push(t), this;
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
        span: Ns(this)
      };
    }
    setSDKProcessingMetadata(t) {
      return this._sdkProcessingMetadata = zo(this._sdkProcessingMetadata, t, 2), this;
    }
    setPropagationContext(t) {
      return this._propagationContext = t, this;
    }
    getPropagationContext() {
      return this._propagationContext;
    }
    captureException(t, r) {
      const n = r?.event_id || An();
      if (!this._client) return V && re.warn("No client configured on scope - will not capture exception!"), n;
      const s = new Error("Sentry syntheticException");
      return this._client.captureException(t, {
        originalException: t,
        syntheticException: s,
        ...r,
        event_id: n
      }, this), n;
    }
    captureMessage(t, r, n) {
      const s = n?.event_id || An();
      if (!this._client) return V && re.warn("No client configured on scope - will not capture message!"), s;
      const i = new Error(t);
      return this._client.captureMessage(t, r, {
        originalException: t,
        syntheticException: i,
        ...n,
        event_id: s
      }, this), s;
    }
    captureEvent(t, r) {
      const n = r?.event_id || An();
      return this._client ? (this._client.captureEvent(t, {
        ...r,
        event_id: n
      }, this), n) : (V && re.warn("No client configured on scope - will not capture event!"), n);
    }
    _notifyScopeListeners() {
      this._notifyingListeners || (this._notifyingListeners = !0, this._scopeListeners.forEach(t => {
        t(this);
      }), this._notifyingListeners = !1);
    }
  };
function qR() {
  return Ms("defaultCurrentScope", () => new Tn());
}
function jR() {
  return Ms("defaultIsolationScope", () => new Tn());
}
var VR = class {
  constructor(e, t) {
    let r;
    e ? r = e : r = new Tn();
    let n;
    t ? n = t : n = new Tn(), this._stack = [{
      scope: r
    }], this._isolationScope = n;
  }
  withScope(e) {
    const t = this._pushScope();
    let r;
    try {
      r = e(t);
    } catch (n) {
      throw this._popScope(), n;
    }
    return Wv(r) ? r.then(n => (this._popScope(), n), n => {
      throw this._popScope(), n;
    }) : (this._popScope(), r);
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
function kn() {
  const e = wn(),
    t = Vu(e);
  return t.stack = t.stack || new VR(qR(), jR());
}
function YR(e) {
  return kn().withScope(e);
}
function XR(e, t) {
  const r = kn();
  return r.withScope(() => (r.getStackTop().scope = e, t(e)));
}
function Jv(e) {
  return kn().withScope(() => e(kn().getIsolationScope()));
}
function JR() {
  return {
    withIsolationScope: Jv,
    withScope: YR,
    withSetScope: XR,
    withSetIsolationScope: (e, t) => Jv(t),
    getCurrentScope: () => kn().getScope(),
    getIsolationScope: () => kn().getIsolationScope()
  };
}
function Us(e) {
  const t = Vu(e);
  return t.acs ? t.acs : JR();
}
h();
function Ht() {
  const e = wn();
  return Us(e).getCurrentScope();
}
function od() {
  const e = wn();
  return Us(e).getIsolationScope();
}
function ZR() {
  return Ms("globalScope", () => new Tn());
}
function qo(...e) {
  const t = wn(),
    r = Us(t);
  if (e.length === 2) {
    const [n, s] = e;
    return n ? r.withSetScope(n, s) : r.withScope(s);
  }
  return r.withScope(e[0]);
}
function tt() {
  return Ht().getClient();
}
function QR(e) {
  const t = e.getPropagationContext(),
    {
      traceId: r,
      parentSpanId: n,
      propagationSpanId: s
    } = t,
    i = {
      trace_id: r,
      span_id: s || Go()
    };
  return n && (i.parent_span_id = n), i;
}
h();
var jo = "sentry.source",
  Zv = "sentry.sample_rate",
  eT = "sentry.previous_trace_sample_rate",
  $s = "sentry.op",
  In = "sentry.origin",
  tT = "sentry.measurement_unit",
  rT = "sentry.measurement_value",
  Qv = "sentry.custom_span_name",
  nT = "sentry.profile_id",
  sT = "sentry.exclusive_time";
h();
var iT = 0,
  ad = 1,
  Fe = 2;
function oT(e) {
  if (e < 400 && e >= 100) return {
    code: ad
  };
  if (e >= 400 && e < 500) switch (e) {
    case 401:
      return {
        code: Fe,
        message: "unauthenticated"
      };
    case 403:
      return {
        code: Fe,
        message: "permission_denied"
      };
    case 404:
      return {
        code: Fe,
        message: "not_found"
      };
    case 409:
      return {
        code: Fe,
        message: "already_exists"
      };
    case 413:
      return {
        code: Fe,
        message: "failed_precondition"
      };
    case 429:
      return {
        code: Fe,
        message: "resource_exhausted"
      };
    case 499:
      return {
        code: Fe,
        message: "cancelled"
      };
    default:
      return {
        code: Fe,
        message: "invalid_argument"
      };
  }
  if (e >= 500 && e < 600) switch (e) {
    case 501:
      return {
        code: Fe,
        message: "unimplemented"
      };
    case 503:
      return {
        code: Fe,
        message: "unavailable"
      };
    case 504:
      return {
        code: Fe,
        message: "deadline_exceeded"
      };
    default:
      return {
        code: Fe,
        message: "internal_error"
      };
  }
  return {
    code: Fe,
    message: "internal_error"
  };
}
function ey(e, t) {
  e.setAttribute("http.response.status_code", t);
  const r = oT(t);
  r.message !== "unknown_error" && e.setStatus(r);
}
h();
var ty = "_sentryScope",
  ry = "_sentryIsolationScope";
function aT(e) {
  try {
    const t = ge.WeakRef;
    if (typeof t == "function") return new t(e);
  } catch {}
  return e;
}
function cT(e) {
  if (e) {
    if (typeof e == "object" && "deref" in e && typeof e.deref == "function") try {
      return e.deref();
    } catch {
      return;
    }
    return e;
  }
}
function lT(e, t, r) {
  e && (cr(e, ry, aT(r)), cr(e, ty, t));
}
function Vo(e) {
  const t = e;
  return {
    scope: t[ty],
    isolationScope: cT(t[ry])
  };
}
h(), h();
var uT = "sentry-",
  dT = /^sentry-/;
function hT(e) {
  const t = fT(e);
  if (!t) return;
  const r = Object.entries(t).reduce((n, [s, i]) => {
    if (s.match(dT)) {
      const o = s.slice(uT.length);
      n[o] = i;
    }
    return n;
  }, {});
  if (Object.keys(r).length > 0) return r;
}
function fT(e) {
  if (!(!e || !$o(e) && !Array.isArray(e))) return Array.isArray(e) ? e.reduce((t, r) => {
    const n = ny(r);
    return Object.entries(n).forEach(([s, i]) => {
      t[s] = i;
    }), t;
  }, {}) : ny(e);
}
function ny(e) {
  return e.split(",").map(t => {
    const r = t.indexOf("=");
    if (r === -1) return [];
    const n = t.slice(0, r),
      s = t.slice(r + 1);
    return [n, s].map(i => {
      try {
        return decodeURIComponent(i.trim());
      } catch {
        return;
      }
    });
  }).reduce((t, [r, n]) => (r && n && (t[r] = n), t), {});
}
h();
var pT = /^o(\d+)\./;
function sy(e, t = !1) {
  const {
    host: r,
    path: n,
    pass: s,
    port: i,
    projectId: o,
    protocol: a,
    publicKey: c
  } = e;
  return `${a}://${c}${t && s ? `:${s}` : ""}@${r}${i ? `:${i}` : ""}/${n && `${n}/`}${o}`;
}
function gT(e) {
  return e.match(pT)?.[1];
}
function _T(e) {
  const t = e.getOptions(),
    {
      host: r
    } = e.getDsn() || {};
  let n;
  return t.orgId ? n = String(t.orgId) : r && (n = gT(r)), n;
}
h();
function iy(e) {
  if (typeof e == "boolean") return Number(e);
  const t = typeof e == "string" ? parseFloat(e) : e;
  if (!(typeof t != "number" || isNaN(t) || t < 0 || t > 1)) return t;
}
var Gx = new RegExp("^[ \\t]*([0-9a-f]{32})?-?([0-9a-f]{16})?-?([01])?[ \\t]*$"),
  oy = 0,
  cd = 1,
  ay = !1;
function mT(e) {
  const {
      spanId: t,
      traceId: r
    } = e.spanContext(),
    {
      data: n,
      op: s,
      parent_span_id: i,
      status: o,
      origin: a,
      links: c
    } = rt(e);
  return {
    parent_span_id: i,
    span_id: t,
    trace_id: r,
    data: n,
    op: s,
    status: o,
    origin: a,
    links: c
  };
}
function vT(e) {
  const {
      spanId: t,
      traceId: r,
      isRemote: n
    } = e.spanContext(),
    s = n ? t : rt(e).parent_span_id,
    i = Vo(e).scope,
    o = n ? i?.getPropagationContext().propagationSpanId || Go() : t;
  return {
    parent_span_id: s,
    span_id: o,
    trace_id: r
  };
}
function cy(e) {
  if (e && e.length > 0) return e.map(({
    context: {
      spanId: t,
      traceId: r,
      traceFlags: n,
      ...s
    },
    attributes: i
  }) => ({
    span_id: t,
    trace_id: r,
    sampled: n === cd,
    attributes: i,
    ...s
  }));
}
function Pn(e) {
  return typeof e == "number" ? ly(e) : Array.isArray(e) ? e[0] + e[1] / 1e9 : e instanceof Date ? ly(e.getTime()) : Ds();
}
function ly(e) {
  return e > 9999999999 ? e / 1e3 : e;
}
function rt(e) {
  if (ST(e)) return e.getSpanJSON();
  const {
    spanId: t,
    traceId: r
  } = e.spanContext();
  if (yT(e)) {
    const {
        attributes: n,
        startTime: s,
        name: i,
        endTime: o,
        status: a,
        links: c
      } = e,
      l = "parentSpanId" in e ? e.parentSpanId : "parentSpanContext" in e ? e.parentSpanContext?.spanId : void 0;
    return {
      span_id: t,
      trace_id: r,
      data: n,
      description: i,
      parent_span_id: l,
      start_timestamp: Pn(s),
      timestamp: Pn(o) || void 0,
      status: uy(a),
      op: n[$s],
      origin: n[In],
      links: cy(c)
    };
  }
  return {
    span_id: t,
    trace_id: r,
    start_timestamp: 0,
    data: {}
  };
}
function yT(e) {
  const t = e;
  return !!t.attributes && !!t.startTime && !!t.name && !!t.endTime && !!t.status;
}
function ST(e) {
  return typeof e.getSpanJSON == "function";
}
function Fs(e) {
  const {
    traceFlags: t
  } = e.spanContext();
  return t === cd;
}
function uy(e) {
  if (!(!e || e.code === iT)) return e.code === ad ? "ok" : e.message || "internal_error";
}
var Hs = "_sentryChildSpans",
  ld = "_sentryRootSpan";
function dy(e, t) {
  const r = e[ld] || e;
  cr(t, ld, r), e[Hs] ? e[Hs].add(t) : cr(e, Hs, new Set([t]));
}
function bT(e) {
  const t = new Set();
  function r(n) {
    if (!t.has(n) && Fs(n)) {
      t.add(n);
      const s = n[Hs] ? Array.from(n[Hs]) : [];
      for (const i of s) r(i);
    }
  }
  return r(e), Array.from(t);
}
function xr(e) {
  return e[ld] || e;
}
function hy() {
  const e = wn(),
    t = Us(e);
  return t.getActiveSpan ? t.getActiveSpan() : Ns(Ht());
}
function wT() {
  ay || (No(() => {
    console.warn("[Sentry] Returning null from `beforeSendSpan` is disallowed. To drop certain spans, configure the respective integrations directly or use `ignoreSpans`.");
  }), ay = !0);
}
h(), h();
function ud(e) {
  if (typeof __SENTRY_TRACING__ == "boolean" && !__SENTRY_TRACING__) return !1;
  const t = e || tt()?.getOptions();
  return !!t && (t.tracesSampleRate != null || !!t.tracesSampler);
}
h();
function fy(e) {
  re.log(`Ignoring span ${e.op} - ${e.description} because it matches \`ignoreSpans\`.`);
}
function ET(e, t) {
  if (!t?.length || !e.description) return !1;
  for (const r of t) {
    if (AT(r)) {
      if (Ho(e.description, r)) return V && fy(e), !0;
      continue;
    }
    if (!r.name && !r.op) continue;
    const n = r.name ? Ho(e.description, r.name) : !0,
      s = r.op ? e.op && Ho(e.op, r.op) : !0;
    if (n && s) return V && fy(e), !0;
  }
  return !1;
}
function AT(e) {
  return typeof e == "string" || e instanceof RegExp;
}
h(), h();
var RT = "production",
  py = "_frozenDsc";
function dd(e, t) {
  cr(e, py, t);
}
function gy(e, t) {
  const r = t.getOptions(),
    {
      publicKey: n
    } = t.getDsn() || {},
    s = {
      environment: r.environment || RT,
      release: r.release,
      public_key: n,
      trace_id: e,
      org_id: _T(t)
    };
  return t.emit("createDsc", s), s;
}
function TT(e, t) {
  const r = t.getPropagationContext();
  return r.dsc || gy(r.traceId, e);
}
function Bs(e) {
  const t = tt();
  if (!t) return {};
  const r = xr(e),
    n = rt(r),
    s = n.data,
    i = r.spanContext().traceState,
    o = i?.get("sentry.sample_rate") ?? s[Zv] ?? s[eT];
  function a(g) {
    return (typeof o == "number" || typeof o == "string") && (g.sample_rate = `${o}`), g;
  }
  const c = r[py];
  if (c) return a(c);
  const l = i?.get("sentry.dsc"),
    u = l && hT(l);
  if (u) return a(u);
  const d = gy(e.spanContext().traceId, t),
    f = s[jo],
    p = n.description;
  return f !== "url" && p && (d.transaction = p), ud() && (d.sampled = String(Fs(r)), d.sample_rand = i?.get("sentry.sample_rand") ?? Vo(r).scope?.getPropagationContext().sampleRand.toString()), a(d), t.emit("createDsc", d, r), d;
}
h();
var hd = class {
  constructor(e = {}) {
    this._traceId = e.traceId || Wo(), this._spanId = e.spanId || Go();
  }
  spanContext() {
    return {
      spanId: this._spanId,
      traceId: this._traceId,
      traceFlags: oy
    };
  }
  end(e) {}
  setAttribute(e, t) {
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
  addEvent(e, t, r) {
    return this;
  }
  addLink(e) {
    return this;
  }
  addLinks(e) {
    return this;
  }
  recordException(e, t) {}
};
h(), h(), h(), h();
var kT = "solid-proxy";
function _y(e, t = 100, r = 1 / 0) {
  try {
    return fd("", e, t, r);
  } catch (n) {
    return {
      ERROR: `**non-serializable** (${n})`
    };
  }
}
function fd(e, t, r = 1 / 0, n = 1 / 0, s = LT()) {
  const [i, o] = s;
  if (t == null || ["boolean", "string"].includes(typeof t) || typeof t == "number" && Number.isFinite(t)) return t;
  if (PT(t)) return "[SolidStore]";
  const a = IT(e, t);
  if (!a.startsWith("[object ")) return a;
  if (t.__sentry_skip_normalization__) return t;
  const c = typeof t.__sentry_override_normalization_depth__ == "number" ? t.__sentry_override_normalization_depth__ : r;
  if (c === 0) return a.replace("object ", "");
  if (i(t)) return "[Circular ~]";
  const l = t;
  if (l && typeof l.toJSON == "function") try {
    const p = l.toJSON();
    return fd("", p, c - 1, n, s);
  } catch {}
  const u = Array.isArray(t) ? [] : {};
  let d = 0;
  const f = HR(t);
  for (const p in f) {
    if (!Object.prototype.hasOwnProperty.call(f, p)) continue;
    if (d >= n) {
      u[p] = "[MaxProperties ~]";
      break;
    }
    const g = Object.getOwnPropertyDescriptor(f, p);
    if (p === "children" && g && !("value" in g)) {
      u[p] = "[Getter]", d++;
      continue;
    }
    const _ = f[p];
    u[p] = fd(p, _, c - 1, n, s), d++;
  }
  return o(t), u;
}
function IT(e, t) {
  try {
    if (e === "domain" && t && typeof t == "object" && t._events) return "[Domain]";
    if (e === "domainEmitter") return "[DomainEmitter]";
    if (typeof global < "u" && t === global) return "[Global]";
    if (typeof window < "u" && t === window) return "[Window]";
    if (typeof document < "u" && t === document) return "[Document]";
    if (Gv(t)) return "[VueViewModel]";
    if (xR(t)) return "[SyntheticEvent]";
    if (typeof t == "number" && !Number.isFinite(t)) return `[${t}]`;
    if (typeof t == "function") return `[Function: ${Fv(t)}]`;
    if (typeof t == "symbol") return `[${String(t)}]`;
    if (typeof t == "bigint") return `[BigInt: ${String(t)}]`;
    const r = OT(t);
    return /^HTML(\w*)Element$/.test(r) ? `[HTMLElement: ${r}]` : `[object ${r}]`;
  } catch (r) {
    return `**non-serializable** (${r})`;
  }
}
function PT(e) {
  if (e === null || typeof e != "object") return !1;
  try {
    return Object.getOwnPropertySymbols(e).some(t => t.description === kT);
  } catch {
    return !1;
  }
}
function OT(e) {
  const t = Object.getPrototypeOf(e);
  return t?.constructor ? t.constructor.name : "null prototype";
}
function LT() {
  const e = new WeakSet();
  function t(n) {
    return e.has(n) ? !0 : (e.add(n), !1);
  }
  function r(n) {
    e.delete(n);
  }
  return [t, r];
}
function my(e, t = []) {
  return [e, t];
}
function vy(e, t) {
  const r = e[1];
  for (const n of r) {
    const s = n[0].type;
    if (t(n, s)) return !0;
  }
  return !1;
}
function CT(e) {
  return [{
    type: "span"
  }, e];
}
function xT(e, t) {
  function r(p) {
    return !!p.trace_id && !!p.public_key;
  }
  const n = Bs(e[0]),
    s = t?.getDsn(),
    i = t?.getOptions().tunnel,
    o = {
      sent_at: new Date().toISOString(),
      ...(r(n) && {
        trace: n
      }),
      ...(!!i && s && {
        dsn: sy(s)
      })
    },
    {
      beforeSendSpan: a,
      ignoreSpans: c
    } = t?.getOptions() || {},
    l = c?.length ? e.filter(p => !ET(rt(p), c)) : e,
    u = e.length - l.length;
  u && t?.recordDroppedEvent("before_send", "span", u);
  const d = a ? p => {
      const g = rt(p),
        _ = a(g);
      return _ || (wT(), g);
    } : rt,
    f = [];
  for (const p of l) {
    const g = d(p);
    g && f.push(CT(g));
  }
  return my(o, f);
}
h();
function MT(e) {
  if (!V) return;
  const {
      description: t = "< unknown name >",
      op: r = "< unknown op >",
      parent_span_id: n
    } = rt(e),
    {
      spanId: s
    } = e.spanContext(),
    i = Fs(e),
    o = xr(e),
    a = o === e,
    c = `[Tracing] Starting ${i ? "sampled" : "unsampled"} ${a ? "root " : ""}span`,
    l = [`op: ${r}`, `name: ${t}`, `ID: ${s}`];
  if (n && l.push(`parent ID: ${n}`), !a) {
    const {
      op: u,
      description: d
    } = rt(o);
    l.push(`root ID: ${o.spanContext().spanId}`), u && l.push(`root op: ${u}`), d && l.push(`root description: ${d}`);
  }
  re.log(`${c}
  ${l.join(`
  `)}`);
}
function DT(e) {
  if (!V) return;
  const {
      description: t = "< unknown name >",
      op: r = "< unknown op >"
    } = rt(e),
    {
      spanId: n
    } = e.spanContext(),
    i = xr(e) === e,
    o = `[Tracing] Finishing "${r}" ${i ? "root " : ""}span "${t}" with ID ${n}`;
  re.log(o);
}
h();
function yy(e) {
  if (!e || e.length === 0) return;
  const t = {};
  return e.forEach(r => {
    const n = r.attributes || {},
      s = n[tT],
      i = n[rT];
    typeof s == "string" && typeof i == "number" && (t[r.name] = {
      value: i,
      unit: s
    });
  }), t;
}
var Sy = 1e3,
  pd = class {
    constructor(e = {}) {
      this._traceId = e.traceId || Wo(), this._spanId = e.spanId || Go(), this._startTime = e.startTimestamp || Ds(), this._links = e.links, this._attributes = {}, this.setAttributes({
        [In]: "manual",
        [$s]: e.op,
        ...e.attributes
      }), this._name = e.name, e.parentSpanId && (this._parentSpanId = e.parentSpanId), "sampled" in e && (this._sampled = e.sampled), e.endTimestamp && (this._endTime = e.endTimestamp), this._events = [], this._isStandaloneSpan = e.isStandalone, this._endTime && this._onSpanEnded();
    }
    addLink(e) {
      return this._links ? this._links.push(e) : this._links = [e], this;
    }
    addLinks(e) {
      return this._links ? this._links.push(...e) : this._links = e, this;
    }
    recordException(e, t) {}
    spanContext() {
      const {
        _spanId: e,
        _traceId: t,
        _sampled: r
      } = this;
      return {
        spanId: e,
        traceId: t,
        traceFlags: r ? cd : oy
      };
    }
    setAttribute(e, t) {
      return t === void 0 ? delete this._attributes[e] : this._attributes[e] = t, this;
    }
    setAttributes(e) {
      return Object.keys(e).forEach(t => this.setAttribute(t, e[t])), this;
    }
    updateStartTime(e) {
      this._startTime = Pn(e);
    }
    setStatus(e) {
      return this._status = e, this;
    }
    updateName(e) {
      return this._name = e, this.setAttribute(jo, "custom"), this;
    }
    end(e) {
      this._endTime || (this._endTime = Pn(e), DT(this), this._onSpanEnded());
    }
    getSpanJSON() {
      return {
        data: this._attributes,
        description: this._name,
        op: this._attributes[$s],
        parent_span_id: this._parentSpanId,
        span_id: this._spanId,
        start_timestamp: this._startTime,
        status: uy(this._status),
        timestamp: this._endTime,
        trace_id: this._traceId,
        origin: this._attributes[In],
        profile_id: this._attributes[nT],
        exclusive_time: this._attributes[sT],
        measurements: yy(this._events),
        is_segment: this._isStandaloneSpan && xr(this) === this || void 0,
        segment_id: this._isStandaloneSpan ? xr(this).spanContext().spanId : void 0,
        links: cy(this._links)
      };
    }
    isRecording() {
      return !this._endTime && !!this._sampled;
    }
    addEvent(e, t, r) {
      V && re.log("[Tracing] Adding an event to span:", e);
      const n = by(t) ? t : r || Ds(),
        s = by(t) ? {} : t || {},
        i = {
          name: e,
          time: Pn(n),
          attributes: s
        };
      return this._events.push(i), this;
    }
    isStandaloneSpan() {
      return !!this._isStandaloneSpan;
    }
    _onSpanEnded() {
      const e = tt();
      if (e && e.emit("spanEnd", this), !(this._isStandaloneSpan || this === xr(this))) return;
      if (this._isStandaloneSpan) {
        this._sampled ? UT(xT([this], e)) : (V && re.log("[Tracing] Discarding standalone span because its trace was not chosen to be sampled."), e && e.recordDroppedEvent("sample_rate", "span"));
        return;
      }
      const r = this._convertSpanToTransaction();
      r && (Vo(this).scope || Ht()).captureEvent(r);
    }
    _convertSpanToTransaction() {
      if (!wy(rt(this))) return;
      this._name || (V && re.warn("Transaction has no name, falling back to `<unlabeled transaction>`."), this._name = "<unlabeled transaction>");
      const {
          scope: e,
          isolationScope: t
        } = Vo(this),
        r = e?.getScopeData().sdkProcessingMetadata?.normalizedRequest;
      if (this._sampled !== !0) return;
      const s = bT(this).filter(l => l !== this && !NT(l)).map(l => rt(l)).filter(wy),
        i = this._attributes[jo];
      delete this._attributes[Qv], s.forEach(l => {
        delete l.data[Qv];
      });
      const o = {
          contexts: {
            trace: mT(this)
          },
          spans: s.length > Sy ? s.sort((l, u) => l.start_timestamp - u.start_timestamp).slice(0, Sy) : s,
          start_timestamp: this._startTime,
          timestamp: this._endTime,
          transaction: this._name,
          type: "transaction",
          sdkProcessingMetadata: {
            capturedSpanScope: e,
            capturedSpanIsolationScope: t,
            dynamicSamplingContext: Bs(this)
          },
          request: r,
          ...(i && {
            transaction_info: {
              source: i
            }
          })
        },
        a = yy(this._events);
      return a && Object.keys(a).length && (V && re.log("[Measurements] Adding measurements to transaction event", JSON.stringify(a, void 0, 2)), o.measurements = a), o;
    }
  };
function by(e) {
  return e && typeof e == "number" || e instanceof Date || Array.isArray(e);
}
function wy(e) {
  return !!e.start_timestamp && !!e.timestamp && !!e.span_id && !!e.trace_id;
}
function NT(e) {
  return e instanceof pd && e.isStandaloneSpan();
}
function UT(e) {
  const t = tt();
  if (!t) return;
  const r = e[1];
  if (!r || r.length === 0) {
    t.recordDroppedEvent("before_send", "span");
    return;
  }
  t.sendEnvelope(e);
}
h(), h();
function $T(e, t, r = () => {}, n = () => {}) {
  let s;
  try {
    s = e();
  } catch (i) {
    throw t(i), r(), i;
  }
  return FT(s, t, r, n);
}
function FT(e, t, r, n) {
  return Wv(e) ? e.then(s => (r(), n(s), s), s => {
    throw t(s), r(), s;
  }) : (r(), n(e), e);
}
h();
function HT(e, t, r) {
  if (!ud(e)) return [!1];
  let n, s;
  typeof e.tracesSampler == "function" ? (s = e.tracesSampler({
    ...t,
    inheritOrSampleWith: a => typeof t.parentSampleRate == "number" ? t.parentSampleRate : typeof t.parentSampled == "boolean" ? Number(t.parentSampled) : a
  }), n = !0) : t.parentSampled !== void 0 ? s = t.parentSampled : typeof e.tracesSampleRate < "u" && (s = e.tracesSampleRate, n = !0);
  const i = iy(s);
  if (i === void 0) return V && re.warn(`[Tracing] Discarding root span because of invalid sample rate. Sample rate must be a boolean or a number between 0 and 1. Got ${JSON.stringify(s)} of type ${JSON.stringify(typeof s)}.`), [!1];
  if (!i) return V && re.log(`[Tracing] Discarding transaction because ${typeof e.tracesSampler == "function" ? "tracesSampler returned 0 or false" : "a negative sampling decision was inherited or tracesSampleRate is set to 0"}`), [!1, i, n];
  const o = r < i;
  return o || V && re.log(`[Tracing] Discarding transaction because it's not included in the random sample (sampling rate = ${Number(s)})`), [o, i, n];
}
var Ey = "__SENTRY_SUPPRESS_TRACING__";
function Ay(e, t) {
  const r = Ry();
  if (r.startSpan) return r.startSpan(e, t);
  const n = WT(e),
    {
      forceTransaction: s,
      parentSpan: i,
      scope: o
    } = e,
    a = o?.clone();
  return qo(a, () => qT(i)(() => {
    const l = Ht(),
      u = KT(l, i),
      f = e.onlyIfParent && !u ? new hd() : zT({
        parentSpan: u,
        spanArguments: n,
        forceTransaction: s,
        scope: l
      });
    return Ko(l, f), $T(() => t(f), () => {
      const {
        status: p
      } = rt(f);
      f.isRecording() && (!p || p === "ok") && f.setStatus({
        code: Fe,
        message: "internal_error"
      });
    }, () => {
      f.end();
    });
  }));
}
function BT(e, t) {
  const r = Ry();
  return r.withActiveSpan ? r.withActiveSpan(e, t) : qo(n => (Ko(n, e || void 0), t(n)));
}
function zT({
  parentSpan: e,
  spanArguments: t,
  forceTransaction: r,
  scope: n
}) {
  if (!ud()) {
    const o = new hd();
    if (r || !e) {
      const a = {
        sampled: "false",
        sample_rate: "0",
        transaction: t.name,
        ...Bs(o)
      };
      dd(o, a);
    }
    return o;
  }
  const s = od();
  let i;
  if (e && !r) i = GT(e, n, t), dy(e, i);else if (e) {
    const o = Bs(e),
      {
        traceId: a,
        spanId: c
      } = e.spanContext(),
      l = Fs(e);
    i = Ty({
      traceId: a,
      parentSpanId: c,
      ...t
    }, n, l), dd(i, o);
  } else {
    const {
      traceId: o,
      dsc: a,
      parentSpanId: c,
      sampled: l
    } = {
      ...s.getPropagationContext(),
      ...n.getPropagationContext()
    };
    i = Ty({
      traceId: o,
      parentSpanId: c,
      ...t
    }, n, l), a && dd(i, a);
  }
  return MT(i), lT(i, n, s), i;
}
function WT(e) {
  const r = {
    isStandalone: (e.experimental || {}).standalone,
    ...e
  };
  if (e.startTime) {
    const n = {
      ...r
    };
    return n.startTimestamp = Pn(e.startTime), delete n.startTime, n;
  }
  return r;
}
function Ry() {
  const e = wn();
  return Us(e);
}
function Ty(e, t, r) {
  const n = tt(),
    s = n?.getOptions() || {},
    {
      name: i = ""
    } = e,
    o = {
      spanAttributes: {
        ...e.attributes
      },
      spanName: i,
      parentSampled: r
    };
  n?.emit("beforeSampling", o, {
    decision: !1
  });
  const a = o.parentSampled ?? r,
    c = o.spanAttributes,
    l = t.getPropagationContext(),
    [u, d, f] = t.getScopeData().sdkProcessingMetadata[Ey] ? [!1] : HT(s, {
      name: i,
      parentSampled: a,
      attributes: c,
      parentSampleRate: iy(l.dsc?.sample_rate)
    }, l.sampleRand),
    p = new pd({
      ...e,
      attributes: {
        [jo]: "custom",
        [Zv]: d !== void 0 && f ? d : void 0,
        ...c
      },
      sampled: u
    });
  return !u && n && (V && re.log("[Tracing] Discarding root span because its trace was not chosen to be sampled."), n.recordDroppedEvent("sample_rate", "transaction")), n && n.emit("spanStart", p), p;
}
function GT(e, t, r) {
  const {
      spanId: n,
      traceId: s
    } = e.spanContext(),
    i = t.getScopeData().sdkProcessingMetadata[Ey] ? !1 : Fs(e),
    o = i ? new pd({
      ...r,
      parentSpanId: n,
      traceId: s,
      sampled: i
    }) : new hd({
      traceId: s
    });
  dy(e, o);
  const a = tt();
  return a && (a.emit("spanStart", o), r.endTimestamp && a.emit("spanEnd", o)), o;
}
function KT(e, t) {
  if (t) return t;
  if (t === null) return;
  const r = Ns(e);
  if (!r) return;
  const n = tt();
  return (n ? n.getOptions() : {}).parentSpanIsAlwaysRootSpan ? xr(r) : r;
}
function qT(e) {
  return e !== void 0 ? t => BT(e, t) : t => t();
}
h(), h(), h(), h(), h();
function ky(e, t) {
  const {
    extra: r,
    tags: n,
    user: s,
    contexts: i,
    level: o,
    sdkProcessingMetadata: a,
    breadcrumbs: c,
    fingerprint: l,
    eventProcessors: u,
    attachments: d,
    propagationContext: f,
    transactionName: p,
    span: g
  } = t;
  Yo(e, "extra", r), Yo(e, "tags", n), Yo(e, "user", s), Yo(e, "contexts", i), e.sdkProcessingMetadata = zo(e.sdkProcessingMetadata, a, 2), o && (e.level = o), p && (e.transactionName = p), g && (e.span = g), c.length && (e.breadcrumbs = [...e.breadcrumbs, ...c]), l.length && (e.fingerprint = [...e.fingerprint, ...l]), u.length && (e.eventProcessors = [...e.eventProcessors, ...u]), d.length && (e.attachments = [...e.attachments, ...d]), e.propagationContext = {
    ...e.propagationContext,
    ...f
  };
}
function Yo(e, t, r) {
  e[t] = zo(e[t], r, 1);
}
h();
function jT(e) {
  if (e) return VT(e) ? {
    captureContext: e
  } : XT(e) ? {
    captureContext: e
  } : e;
}
function VT(e) {
  return e instanceof Tn || typeof e == "function";
}
var YT = ["user", "level", "extra", "contexts", "tags", "fingerprint", "propagationContext"];
function XT(e) {
  return Object.keys(e).some(t => YT.includes(t));
}
function zs(e, t) {
  return Ht().captureException(e, jT(t));
}
function Iy(e, t) {
  const r = typeof t == "string" ? t : void 0,
    n = typeof t != "string" ? {
      captureContext: t
    } : void 0;
  return Ht().captureMessage(e, r, n);
}
h(), h(), h();
function Kx(e) {
  return e;
}
h(), h();
function JT(e, t) {
  return t ? qo(t, () => {
    const r = hy(),
      n = r ? vT(r) : QR(t);
    return [r ? Bs(r) : TT(e, t), n];
  }) : [void 0, void 0];
}
h();
var ZT = {
  trace: 1,
  debug: 5,
  info: 9,
  warn: 13,
  error: 17,
  fatal: 21
};
h();
function QT(e) {
  return [{
    type: "log",
    item_count: e.length,
    content_type: "application/vnd.sentry.items.log+json"
  }, {
    items: e
  }];
}
function ek(e, t, r, n) {
  const s = {};
  return t?.sdk && (s.sdk = {
    name: t.sdk.name,
    version: t.sdk.version
  }), r && n && (s.dsn = sy(n)), my(s, [QT(e)]);
}
var tk = 100;