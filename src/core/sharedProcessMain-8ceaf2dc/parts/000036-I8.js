function I8(e, t) {
  function i(p) {
    return !!p.trace_id && !!p.public_key;
  }
  const r = Tn(e[0]),
    s = t?.getDsn(),
    n = t?.getOptions().tunnel,
    o = {
      sent_at: new Date().toISOString(),
      ...(i(r) && {
        trace: r
      }),
      ...(!!n && s && {
        dsn: Xm(s)
      })
    },
    {
      beforeSendSpan: a,
      ignoreSpans: c
    } = t?.getOptions() || {},
    l = c?.length ? e.filter(p => !p8(Nt(p), c)) : e,
    h = e.length - l.length;
  h && t?.recordDroppedEvent("before_send", "span", h);
  const d = a ? p => {
      const m = Nt(p),
        v = a(m);
      return v || (f8(), m);
    } : Nt,
    f = [];
  for (const p of l) {
    const m = d(p);
    m && f.push(b8(m));
  }
  return c0(o, f);
}
g();
function x8(e) {
  if (!le) return;
  const {
      description: t = "< unknown name >",
      op: i = "< unknown op >",
      parent_span_id: r
    } = Nt(e),
    {
      spanId: s
    } = e.spanContext(),
    n = Rn(e),
    o = _r(e),
    a = o === e,
    c = `[Tracing] Starting ${n ? "sampled" : "unsampled"} ${a ? "root " : ""}span`,
    l = [`op: ${i}`, `name: ${t}`, `ID: ${s}`];
  if (r && l.push(`parent ID: ${r}`), !a) {
    const {
      op: h,
      description: d
    } = Nt(o);
    l.push(`root ID: ${o.spanContext().spanId}`), h && l.push(`root op: ${h}`), d && l.push(`root description: ${d}`);
  }
  fe.log(`${c}
  ${l.join(`
  `)}`);
}
function P8(e) {
  if (!le) return;
  const {
      description: t = "< unknown name >",
      op: i = "< unknown op >"
    } = Nt(e),
    {
      spanId: r
    } = e.spanContext(),
    n = _r(e) === e,
    o = `[Tracing] Finishing "${i}" ${n ? "root " : ""}span "${t}" with ID ${r}`;
  fe.log(o);
}
g();
function u0(e) {
  if (!e || e.length === 0) return;
  const t = {};
  return e.forEach(i => {
    const r = i.attributes || {},
      s = r[z7],
      n = r[K7];
    typeof s == "string" && typeof n == "number" && (t[i.name] = {
      value: n,
      unit: s
    });
  }), t;
}
var h0 = 1e3,
  xh = class {
    constructor(e = {}) {
      this._traceId = e.traceId || Sa(), this._spanId = e.spanId || Ea(), this._startTime = e.startTimestamp || bn(), this._links = e.links, this._attributes = {}, this.setAttributes({
        [us]: "manual",
        [Pn]: e.op,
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
        _sampled: i
      } = this;
      return {
        spanId: e,
        traceId: t,
        traceFlags: i ? yh : Jm
      };
    }
    setAttribute(e, t) {
      return t === void 0 ? delete this._attributes[e] : this._attributes[e] = t, this;
    }
    setAttributes(e) {
      return Object.keys(e).forEach(t => this.setAttribute(t, e[t])), this;
    }
    updateStartTime(e) {
      this._startTime = hs(e);
    }
    setStatus(e) {
      return this._status = e, this;
    }
    updateName(e) {
      return this._name = e, this.setAttribute(xa, "custom"), this;
    }
    end(e) {
      this._endTime || (this._endTime = hs(e), P8(this), this._onSpanEnded());
    }
    getSpanJSON() {
      return {
        data: this._attributes,
        description: this._name,
        op: this._attributes[Pn],
        parent_span_id: this._parentSpanId,
        span_id: this._spanId,
        start_timestamp: this._startTime,
        status: t0(this._status),
        timestamp: this._endTime,
        trace_id: this._traceId,
        origin: this._attributes[us],
        profile_id: this._attributes[j7],
        exclusive_time: this._attributes[X7],
        measurements: u0(this._events),
        is_segment: this._isStandaloneSpan && _r(this) === this || void 0,
        segment_id: this._isStandaloneSpan ? _r(this).spanContext().spanId : void 0,
        links: Zm(this._links)
      };
    }
    isRecording() {
      return !this._endTime && !!this._sampled;
    }
    addEvent(e, t, i) {
      le && fe.log("[Tracing] Adding an event to span:", e);
      const r = d0(t) ? t : i || bn(),
        s = d0(t) ? {} : t || {},
        n = {
          name: e,
          time: hs(r),
          attributes: s
        };
      return this._events.push(n), this;
    }
    isStandaloneSpan() {
      return !!this._isStandaloneSpan;
    }
    _onSpanEnded() {
      const e = St();
      if (e && e.emit("spanEnd", this), !(this._isStandaloneSpan || this === _r(this))) return;
      if (this._isStandaloneSpan) {
        this._sampled ? k8(I8([this], e)) : (le && fe.log("[Tracing] Discarding standalone span because its trace was not chosen to be sampled."), e && e.recordDroppedEvent("sample_rate", "span"));
        return;
      }
      const i = this._convertSpanToTransaction();
      i && (Pa(this).scope || Li()).captureEvent(i);
    }
    _convertSpanToTransaction() {
      if (!f0(Nt(this))) return;
      this._name || (le && fe.warn("Transaction has no name, falling back to `<unlabeled transaction>`."), this._name = "<unlabeled transaction>");
      const {
          scope: e,
          isolationScope: t
        } = Pa(this),
        i = e?.getScopeData().sdkProcessingMetadata?.normalizedRequest;
      if (this._sampled !== !0) return;
      const s = d8(this).filter(l => l !== this && !R8(l)).map(l => Nt(l)).filter(f0),
        n = this._attributes[xa];
      delete this._attributes[qm], s.forEach(l => {
        delete l.data[qm];
      });
      const o = {
          contexts: {
            trace: c8(this)
          },
          spans: s.length > h0 ? s.sort((l, h) => l.start_timestamp - h.start_timestamp).slice(0, h0) : s,
          start_timestamp: this._startTime,
          timestamp: this._endTime,
          transaction: this._name,
          type: "transaction",
          sdkProcessingMetadata: {
            capturedSpanScope: e,
            capturedSpanIsolationScope: t,
            dynamicSamplingContext: Tn(this)
          },
          request: i,
          ...(n && {
            transaction_info: {
              source: n
            }
          })
        },
        a = u0(this._events);
      return a && Object.keys(a).length && (le && fe.log("[Measurements] Adding measurements to transaction event", JSON.stringify(a, void 0, 2)), o.measurements = a), o;
    }
  };
function d0(e) {
  return e && typeof e == "number" || e instanceof Date || Array.isArray(e);
}
function f0(e) {
  return !!e.start_timestamp && !!e.timestamp && !!e.span_id && !!e.trace_id;
}
function R8(e) {
  return e instanceof xh && e.isStandaloneSpan();
}
function k8(e) {
  const t = St();
  if (!t) return;
  const i = e[1];
  if (!i || i.length === 0) {
    t.recordDroppedEvent("before_send", "span");
    return;
  }
  t.sendEnvelope(e);
}
g(), g();
function T8(e, t, i = () => {}, r = () => {}) {
  let s;
  try {
    s = e();
  } catch (n) {
    throw t(n), i(), n;
  }
  return A8(s, t, i, r);
}
function A8(e, t, i, r) {
  return hh(e) ? e.then(s => (i(), r(s), s), s => {
    throw t(s), i(), s;
  }) : (i(), r(e), e);
}
g();
function D8(e, t, i) {
  if (!Sh(e)) return [!1];
  let r, s;
  typeof e.tracesSampler == "function" ? (s = e.tracesSampler({
    ...t,
    inheritOrSampleWith: a => typeof t.parentSampleRate == "number" ? t.parentSampleRate : typeof t.parentSampled == "boolean" ? Number(t.parentSampled) : a
  }), r = !0) : t.parentSampled !== void 0 ? s = t.parentSampled : typeof e.tracesSampleRate < "u" && (s = e.tracesSampleRate, r = !0);
  const n = Ym(s);
  if (n === void 0) return le && fe.warn(`[Tracing] Discarding root span because of invalid sample rate. Sample rate must be a boolean or a number between 0 and 1. Got ${JSON.stringify(s)} of type ${JSON.stringify(typeof s)}.`), [!1];
  if (!n) return le && fe.log(`[Tracing] Discarding transaction because ${typeof e.tracesSampler == "function" ? "tracesSampler returned 0 or false" : "a negative sampling decision was inherited or tracesSampleRate is set to 0"}`), [!1, n, r];
  const o = i < n;
  return o || le && fe.log(`[Tracing] Discarding transaction because it's not included in the random sample (sampling rate = ${Number(s)})`), [o, n, r];
}
var p0 = "__SENTRY_SUPPRESS_TRACING__";
function g0(e, t) {
  const i = m0();
  if (i.startSpan) return i.startSpan(e, t);
  const r = O8(e),
    {
      forceTransaction: s,
      parentSpan: n,
      scope: o
    } = e,
    a = o?.clone();
  return Ia(a, () => M8(n)(() => {
    const l = Li(),
      h = F8(l, n),
      f = e.onlyIfParent && !h ? new bh() : L8({
        parentSpan: h,
        spanArguments: r,
        forceTransaction: s,
        scope: l
      });
    return ba(l, f), T8(() => t(f), () => {
      const {
        status: p
      } = Nt(f);
      f.isRecording() && (!p || p === "ok") && f.setStatus({
        code: dt,
        message: "internal_error"
      });
    }, () => {
      f.end();
    });
  }));
}
function C8(e, t) {
  const i = m0();
  return i.withActiveSpan ? i.withActiveSpan(e, t) : Ia(r => (ba(r, e || void 0), t(r)));
}
function L8({
  parentSpan: e,
  spanArguments: t,
  forceTransaction: i,
  scope: r
}) {
  if (!Sh()) {
    const o = new bh();
    if (i || !e) {
      const a = {
        sampled: "false",
        sample_rate: "0",
        transaction: t.name,
        ...Tn(o)
      };
      Eh(o, a);
    }
    return o;
  }
  const s = vr();
  let n;
  if (e && !i) n = N8(e, r, t), i0(e, n);else if (e) {
    const o = Tn(e),
      {
        traceId: a,
        spanId: c
      } = e.spanContext(),
      l = Rn(e);
    n = v0({
      traceId: a,
      parentSpanId: c,
      ...t
    }, r, l), Eh(n, o);
  } else {
    const {
      traceId: o,
      dsc: a,
      parentSpanId: c,
      sampled: l
    } = {
      ...s.getPropagationContext(),
      ...r.getPropagationContext()
    };
    n = v0({
      traceId: o,
      parentSpanId: c,
      ...t
    }, r, l), a && Eh(n, a);
  }
  return x8(n), e8(n, r, s), n;
}
function O8(e) {
  const i = {
    isStandalone: (e.experimental || {}).standalone,
    ...e
  };
  if (e.startTime) {
    const r = {
      ...i
    };
    return r.startTimestamp = hs(e.startTime), delete r.startTime, r;
  }
  return i;
}
function m0() {
  const e = ss();
  return xn(e);
}
function v0(e, t, i) {
  const r = St(),
    s = r?.getOptions() || {},
    {
      name: n = ""
    } = e,
    o = {
      spanAttributes: {
        ...e.attributes
      },
      spanName: n,
      parentSampled: i
    };
  r?.emit("beforeSampling", o, {
    decision: !1
  });
  const a = o.parentSampled ?? i,
    c = o.spanAttributes,
    l = t.getPropagationContext(),
    [h, d, f] = t.getScopeData().sdkProcessingMetadata[p0] ? [!1] : D8(s, {
      name: n,
      parentSampled: a,
      attributes: c,
      parentSampleRate: Ym(l.dsc?.sample_rate)
    }, l.sampleRand),
    p = new xh({
      ...e,
      attributes: {
        [xa]: "custom",
        [Gm]: d !== void 0 && f ? d : void 0,
        ...c
      },
      sampled: h
    });
  return !h && r && (le && fe.log("[Tracing] Discarding root span because its trace was not chosen to be sampled."), r.recordDroppedEvent("sample_rate", "transaction")), r && r.emit("spanStart", p), p;
}
function N8(e, t, i) {
  const {
      spanId: r,
      traceId: s
    } = e.spanContext(),
    n = t.getScopeData().sdkProcessingMetadata[p0] ? !1 : Rn(e),
    o = n ? new xh({
      ...i,
      parentSpanId: r,
      traceId: s,
      sampled: n
    }) : new bh({
      traceId: s
    });
  i0(e, o);
  const a = St();
  return a && (a.emit("spanStart", o), i.endTimestamp && a.emit("spanEnd", o)), o;
}
function F8(e, t) {
  if (t) return t;
  if (t === null) return;
  const i = In(e);
  if (!i) return;
  const r = St();
  return (r ? r.getOptions() : {}).parentSpanIsAlwaysRootSpan ? _r(i) : i;
}
function M8(e) {
  return e !== void 0 ? t => C8(e, t) : t => t();
}
g(), g(), g(), g();
var Ph = 0,
  _0 = 1,
  y0 = 2;
function U8(e) {
  return new w0(t => {
    t(e);
  });
}
function $8(e) {
  return new w0((t, i) => {
    i(e);
  });
}
var w0 = class hd {
  constructor(t) {
    this._state = Ph, this._handlers = [], this._runExecutor(t);
  }
  then(t, i) {
    return new hd((r, s) => {
      this._handlers.push([!1, n => {
        if (!t) r(n);else try {
          r(t(n));
        } catch (o) {
          s(o);
        }
      }, n => {
        if (!i) s(n);else try {
          r(i(n));
        } catch (o) {
          s(o);
        }
      }]), this._executeHandlers();
    });
  }
  catch(t) {
    return this.then(i => i, t);
  }
  finally(t) {
    return new hd((i, r) => {
      let s, n;
      return this.then(o => {
        n = !1, s = o, t && t();
      }, o => {
        n = !0, s = o, t && t();
      }).then(() => {
        if (n) {
          r(s);
          return;
        }
        i(s);
      });
    });
  }
  _executeHandlers() {
    if (this._state === Ph) return;
    const t = this._handlers.slice();
    this._handlers = [], t.forEach(i => {
      i[0] || (this._state === _0 && i[1](this._value), this._state === y0 && i[2](this._value), i[0] = !0);
    });
  }
  _runExecutor(t) {
    const i = (n, o) => {
        if (this._state === Ph) {
          if (hh(o)) {
            o.then(r, s);
            return;
          }
          this._state = n, this._value = o, this._executeHandlers();
        }
      },
      r = n => {
        i(_0, n);
      },
      s = n => {
        i(y0, n);
      };
    try {
      t(r, s);
    } catch (n) {
      s(n);
    }
  }
};
g();
function S0(e, t) {
  const {
    extra: i,
    tags: r,
    user: s,
    contexts: n,
    level: o,
    sdkProcessingMetadata: a,
    breadcrumbs: c,
    fingerprint: l,
    eventProcessors: h,
    attachments: d,
    propagationContext: f,
    transactionName: p,
    span: m
  } = t;
  Ra(e, "extra", i), Ra(e, "tags", r), Ra(e, "user", s), Ra(e, "contexts", n), e.sdkProcessingMetadata = wa(e.sdkProcessingMetadata, a, 2), o && (e.level = o), p && (e.transactionName = p), m && (e.span = m), c.length && (e.breadcrumbs = [...e.breadcrumbs, ...c]), l.length && (e.fingerprint = [...e.fingerprint, ...l]), h.length && (e.eventProcessors = [...e.eventProcessors, ...h]), d.length && (e.attachments = [...e.attachments, ...d]), e.propagationContext = {
    ...e.propagationContext,
    ...f
  };
}
function Ra(e, t, i) {
  e[t] = wa(e[t], i, 1);
}
g();
function W8(e) {
  if (e) return V8(e) ? {
    captureContext: e
  } : G8(e) ? {
    captureContext: e
  } : e;
}
function V8(e) {
  return e instanceof cs || typeof e == "function";
}
var B8 = ["user", "level", "extra", "contexts", "tags", "fingerprint", "propagationContext"];
function G8(e) {
  return Object.keys(e).some(t => B8.includes(t));
}
function An(e, t) {
  return Li().captureException(e, W8(t));
}
function E0(e, t) {
  const i = typeof t == "string" ? t : void 0,
    r = typeof t != "string" ? {
      captureContext: t
    } : void 0;
  return Li().captureMessage(e, i, r);
}
g(), g(), g();
function b0(e) {
  const t = St();
  if (!t) {
    le && fe.warn(`Cannot add integration "${e.name}" because no SDK Client is available.`);
    return;
  }
  t.addIntegration(e);
}
function jk(e) {
  return e;
}
g(), g();
function q8(e, t) {
  return t ? Ia(t, () => {
    const i = r0(),
      r = i ? l8(i) : q7(t);
    return [i ? Tn(i) : v8(e, t), r];
  }) : [void 0, void 0];
}
g();
var H8 = {
  trace: 1,
  debug: 5,
  info: 9,
  warn: 13,
  error: 17,
  fatal: 21
};
g();
function z8(e) {
  return [{
    type: "log",
    item_count: e.length,
    content_type: "application/vnd.sentry.items.log+json"
  }, {
    items: e
  }];
}
function K8(e, t, i, r) {
  const s = {};
  return t?.sdk && (s.sdk = {
    name: t.sdk.name,
    version: t.sdk.version
  }), i && r && (s.dsn = Xm(r)), c0(s, [z8(e)]);
}
var j8 = 100;
function X8(e) {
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
        let t = "";
        try {
          t = JSON.stringify(e) ?? "";
        } catch {}
        return {
          value: t,
          type: "string"
        };
      }
  }
}
function mi(e, t, i, r = !0) {
  i && (!e[t] || r) && (e[t] = i);
}
function Y8(e, t) {
  const i = Rh(),
    r = x0(e);
  r === void 0 ? i.set(e, [t]) : (i.set(e, [...r, t]), r.length >= j8 && J8(e, r));
}
function I0(e, t = Li(), i = Y8) {
  const r = t?.getClient() ?? St();
  if (!r) {
    le && fe.warn("No client available to capture log.");
    return;
  }
  const {
    release: s,
    environment: n,
    enableLogs: o = !1,
    beforeSendLog: a
  } = r.getOptions();
  if (!o) {
    le && fe.warn("logging option not enabled, log will not be captured.");
    return;
  }
  const [, c] = q8(r, t),
    l = {
      ...e.attributes
    },
    {
      user: {
        id: h,
        email: d,
        username: f
      }
    } = Q8(t);
  mi(l, "user.id", h, !1), mi(l, "user.email", d, !1), mi(l, "user.name", f, !1), mi(l, "sentry.release", s), mi(l, "sentry.environment", n);
  const {
    name: p,
    version: m
  } = r.getSdkMetadata()?.sdk ?? {};
  mi(l, "sentry.sdk.name", p), mi(l, "sentry.sdk.version", m);
  const v = r.getIntegrationByName("Replay"),
    w = v?.getReplayId(!0);
  mi(l, "sentry.replay_id", w), w && v?.getRecordingMode() === "buffer" && mi(l, "sentry._internal.replay_is_buffering", !0);
  const S = e.message;
  if (Om(S)) {
    const {
      __sentry_template_string__: ee,
      __sentry_template_values__: xe = []
    } = S;
    xe?.length && (l["sentry.message.template"] = ee), xe.forEach((H, Pe) => {
      l[`sentry.message.parameter.${Pe}`] = H;
    });
  }
  const x = In(t);
  mi(l, "sentry.trace.parent_span_id", x?.spanContext().spanId);
  const k = {
    ...e,
    attributes: l
  };
  r.emit("beforeCaptureLog", k);
  const W = a ? pa(() => a(k)) : k;
  if (!W) {
    r.recordDroppedEvent("before_send", "log_item", 1), le && fe.warn("beforeSendLog returned null, log will not be captured.");
    return;
  }
  const {
      level: R,
      message: O,
      attributes: U = {},
      severityNumber: X
    } = W,
    L = {
      timestamp: bn(),
      level: R,
      body: O,
      trace_id: c?.trace_id,
      severity_number: X ?? H8[R],
      attributes: Object.keys(U).reduce((ee, xe) => (ee[xe] = X8(U[xe]), ee), {})
    };
  i(r, L), r.emit("afterCaptureLog", W);
}
function J8(e, t) {
  const i = t ?? x0(e) ?? [];
  if (i.length === 0) return;
  const r = e.getOptions(),
    s = K8(i, r._metadata, r.tunnel, e.getDsn());
  Rh().set(e, []), e.emit("flushLogs"), e.sendEnvelope(s);
}
function x0(e) {
  return Rh().get(e);
}
function Q8(e) {
  const t = G7().getScopeData();
  return S0(t, vr().getScopeData()), S0(t, e.getScopeData()), t;
}
function Rh() {
  return En("clientToLogBufferMap", () => new WeakMap());
}
g(), g(), g(), g();
function Z8(e) {
  const t = [];
  e.message && t.push(e.message);
  try {
    const i = e.exception.values[e.exception.values.length - 1];
    i?.value && (t.push(i.value), i.type && t.push(`${i.type}: ${i.value}`));
  } catch {}
  return t;
}
g();
var Xk = Symbol.for("SentryInternalError"),
  Yk = Symbol.for("SentryDoNotSendEventError");
g(), g(), g(), g();
function e3(e, t) {
  return e(t.stack || "", 1);
}
function t3(e, t) {
  const i = {
      type: t.name || t.constructor.name,
      value: t.message
    },
    r = e3(e, t);
  return r.length && (i.stacktrace = {
    frames: r
  }), i;
}
g(), g(), g();
var i3 = Symbol.for("SentryBufferFullError");
function r3(e = 100) {
  const t = new Set();
  function i() {
    return t.size < e;
  }
  function r(o) {
    t.delete(o);
  }
  function s(o) {
    if (!i()) return $8(i3);
    const a = o();
    return t.add(a), a.then(() => r(a), () => r(a)), a;
  }
  function n(o) {
    if (!t.size) return U8(!0);
    const a = Promise.allSettled(Array.from(t)).then(() => !0);
    if (!o) return a;
    const c = [a, new Promise(l => setTimeout(() => l(!1), o))];
    return Promise.race(c);
  }
  return {
    get $() {
      return Array.from(t);
    },
    add: s,
    drain: n
  };
}
g();
var Jk = 60 * 1e3;
g(), g(), g(), g(), g(), g(), g(), g(), g(), g(), g(), g();
var s3 = 100;
function P0(e, t) {
  const i = St(),
    r = vr();
  if (!i) return;
  const {
    beforeBreadcrumb: s = null,
    maxBreadcrumbs: n = s3
  } = i.getOptions();
  if (n <= 0) return;
  const a = {
      timestamp: mh(),
      ...e
    },
    c = s ? pa(() => s(a, t)) : a;
  c !== null && (i.emit && i.emit("beforeAddBreadcrumb", c, t), r.addBreadcrumb(c, n));
}
g();
var R0,
  n3 = "FunctionToString",
  k0 = new WeakMap(),
  o3 = () => ({
    name: n3,
    setupOnce() {
      R0 = Function.prototype.toString;
      try {
        Function.prototype.toString = function (...e) {
          const t = A7(this),
            i = k0.has(St()) && t !== void 0 ? t : this;
          return R0.apply(i, e);
        };
      } catch {}
    },
    setup(e) {
      k0.set(e, !0);
    }
  }),
  Qk = o3;
g();
var a3 = [/^Script error\.?$/, /^Javascript error: Script error\.? on line 0$/, /^ResizeObserver loop completed with undelivered notifications.$/, /^Cannot redefine property: googletag$/, /^Can't find variable: gmo$/, /^undefined is not an object \(evaluating 'a\.[A-Z]'\)$/, `can't redefine non-configurable property "solana"`, "vv().getRestrictions is not a function. (In 'vv().getRestrictions(1,a)', 'vv().getRestrictions' is undefined)", "Can't find variable: _AutofillCallbackHandler", /^Non-Error promise rejection captured with value: Object Not Found Matching Id:\d+, MethodName:simulateEvent, ParamCount:\d+$/, /^Java exception was raised during method invocation$/],
  c3 = "EventFilters",
  l3 = (e = {}) => {
    let t;
    return {
      name: c3,
      setup(i) {
        const r = i.getOptions();
        t = T0(e, r);
      },
      processEvent(i, r, s) {
        if (!t) {
          const n = s.getOptions();
          t = T0(e, n);
        }
        return u3(i, t) ? null : i;
      }
    };
  },
  Zk = (e = {}) => ({
    ...l3(e),
    name: "InboundFilters"
  });
function T0(e = {}, t = {}) {
  return {
    allowUrls: [...(e.allowUrls || []), ...(t.allowUrls || [])],
    denyUrls: [...(e.denyUrls || []), ...(t.denyUrls || [])],
    ignoreErrors: [...(e.ignoreErrors || []), ...(t.ignoreErrors || []), ...(e.disableErrorDefaults ? [] : a3)],
    ignoreTransactions: [...(e.ignoreTransactions || []), ...(t.ignoreTransactions || [])]
  };
}
function u3(e, t) {
  if (e.type) {
    if (e.type === "transaction" && d3(e, t.ignoreTransactions)) return le && fe.warn(`Event dropped due to being matched by \`ignoreTransactions\` option.
Event: ${as(e)}`), !0;
  } else {
    if (h3(e, t.ignoreErrors)) return le && fe.warn(`Event dropped due to being matched by \`ignoreErrors\` option.
Event: ${as(e)}`), !0;
    if (m3(e)) return le && fe.warn(`Event dropped due to not having an error message, error type or stacktrace.
Event: ${as(e)}`), !0;
    if (f3(e, t.denyUrls)) return le && fe.warn(`Event dropped due to being matched by \`denyUrls\` option.
Event: ${as(e)}.
Url: ${ka(e)}`), !0;
    if (!p3(e, t.allowUrls)) return le && fe.warn(`Event dropped due to not being matched by \`allowUrls\` option.
Event: ${as(e)}.
Url: ${ka(e)}`), !0;
  }
  return !1;
}
function h3(e, t) {
  return t?.length ? Z8(e).some(i => ya(i, t)) : !1;
}
function d3(e, t) {
  if (!t?.length) return !1;
  const i = e.transaction;
  return i ? ya(i, t) : !1;
}
function f3(e, t) {
  if (!t?.length) return !1;
  const i = ka(e);
  return i ? ya(i, t) : !1;
}
function p3(e, t) {
  if (!t?.length) return !0;
  const i = ka(e);
  return i ? ya(i, t) : !0;
}
function g3(e = []) {
  for (let t = e.length - 1; t >= 0; t--) {
    const i = e[t];
    if (i && i.filename !== "<anonymous>" && i.filename !== "[native code]") return i.filename || null;
  }
  return null;
}
function ka(e) {
  try {
    const i = [...(e.exception?.values ?? [])].reverse().find(r => r.mechanism?.parent_id === void 0 && r.stacktrace?.frames?.length)?.stacktrace?.frames;
    return i ? g3(i) : null;
  } catch {
    return le && fe.error(`Cannot extract url for event ${as(e)}`), null;
  }
}
function m3(e) {
  return e.exception?.values?.length ? !e.message && !e.exception.values.some(t => t.stacktrace || t.type && t.type !== "Error" || t.value) : !1;
}
g(), g();
function v3(e, t, i, r, s, n) {
  if (!s.exception?.values || !n || !mr(n.originalException, Error)) return;
  const o = s.exception.values.length > 0 ? s.exception.values[s.exception.values.length - 1] : void 0;
  o && (s.exception.values = kh(e, t, r, n.originalException, i, s.exception.values, o, 0));
}
function kh(e, t, i, r, s, n, o, a) {
  if (n.length >= i + 1) return n;
  let c = [...n];
  if (mr(r[s], Error)) {
    A0(o, a);
    const l = e(t, r[s]),
      h = c.length;
    D0(l, s, h, a), c = kh(e, t, i, r[s], s, [l, ...c], l, h);
  }
  return Array.isArray(r.errors) && r.errors.forEach((l, h) => {
    if (mr(l, Error)) {
      A0(o, a);
      const d = e(t, l),
        f = c.length;
      D0(d, `errors[${h}]`, f, a), c = kh(e, t, i, l, s, [d, ...c], d, f);
    }
  }), c;
}
function A0(e, t) {
  e.mechanism = {
    handled: !0,
    type: "auto.core.linked_errors",
    ...e.mechanism,
    ...(e.type === "AggregateError" && {
      is_exception_group: !0
    }),
    exception_id: t
  };
}
function D0(e, t, i, r) {
  e.mechanism = {
    handled: !0,
    ...e.mechanism,
    type: "chained",
    source: t,
    exception_id: i,
    parent_id: r
  };
}
var _3 = "cause",
  y3 = 5,
  w3 = "LinkedErrors",
  S3 = (e = {}) => {
    const t = e.limit || y3,
      i = e.key || _3;
    return {
      name: w3,
      preprocessEvent(r, s, n) {
        const o = n.getOptions();
        v3(t3, o.stackParser, i, t, r, s);
      }
    };
  },
  eT = S3;
g(), g();
var C0 = new Map(),
  L0 = new Set();
function E3(e) {
  if (Te._sentryModuleMetadata) for (const t of Object.keys(Te._sentryModuleMetadata)) {
    const i = Te._sentryModuleMetadata[t];
    if (L0.has(t)) continue;
    L0.add(t);
    const r = e(t);
    for (const s of r.reverse()) if (s.filename) {
      C0.set(s.filename, i);
      break;
    }
  }
}
function b3(e, t) {
  return E3(e), C0.get(t);
}
function O0(e, t) {
  t.exception?.values?.forEach(i => {
    i.stacktrace?.frames?.forEach(r => {
      if (!r.filename || r.module_metadata) return;
      const s = b3(e, r.filename);
      s && (r.module_metadata = s);
    });
  });
}
function N0(e) {
  e.exception?.values?.forEach(t => {
    t.stacktrace?.frames?.forEach(i => {
      delete i.module_metadata;
    });
  });
}
var tT = () => ({
  name: "ModuleMetadata",
  setup(e) {
    e.on("beforeEnvelope", t => {
      l0(t, (i, r) => {
        if (r === "event") {
          const s = Array.isArray(i) ? i[1] : void 0;
          s && (N0(s), i[1] = s);
        }
      });
    }), e.on("applyFrameMetadata", t => {
      if (t.type) return;
      const i = e.getOptions().stackParser;
      O0(i, t);
    });
  }
});
g(), g();
function I3(e) {
  const t = {};
  let i = 0;
  for (; i < e.length;) {
    const r = e.indexOf("=", i);
    if (r === -1) break;
    let s = e.indexOf(";", i);
    if (s === -1) s = e.length;else if (s < r) {
      i = e.lastIndexOf(";", r - 1) + 1;
      continue;
    }
    const n = e.slice(i, r).trim();
    if (t[n] === void 0) {
      let o = e.slice(r + 1, s).trim();
      o.charCodeAt(0) === 34 && (o = o.slice(1, -1));
      try {
        t[n] = o.indexOf("%") !== -1 ? decodeURIComponent(o) : o;
      } catch {
        t[n] = o;
      }
    }
    i = s + 1;
  }
  return t;
}
g();
var F0 = ["X-Client-IP", "X-Forwarded-For", "Fly-Client-IP", "CF-Connecting-IP", "Fastly-Client-Ip", "True-Client-Ip", "X-Real-IP", "X-Cluster-Client-IP", "X-Forwarded", "Forwarded-For", "Forwarded", "X-Vercel-Forwarded-For"];
function x3(e) {
  return F0.map(s => {
    const n = e[s],
      o = Array.isArray(n) ? n.join(";") : n;
    return s === "Forwarded" ? P3(o) : o?.split(",").map(a => a.trim());
  }).reduce((s, n) => n ? s.concat(n) : s, []).find(s => s !== null && R3(s)) || null;
}
function P3(e) {
  if (!e) return null;
  for (const t of e.split(";")) if (t.startsWith("for=")) return t.slice(4);
  return null;
}
function R3(e) {
  return /(?:^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}$)|(?:^(?:(?:[a-fA-F\d]{1,4}:){7}(?:[a-fA-F\d]{1,4}|:)|(?:[a-fA-F\d]{1,4}:){6}(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|:[a-fA-F\d]{1,4}|:)|(?:[a-fA-F\d]{1,4}:){5}(?::(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,2}|:)|(?:[a-fA-F\d]{1,4}:){4}(?:(?::[a-fA-F\d]{1,4}){0,1}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,3}|:)|(?:[a-fA-F\d]{1,4}:){3}(?:(?::[a-fA-F\d]{1,4}){0,2}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,4}|:)|(?:[a-fA-F\d]{1,4}:){2}(?:(?::[a-fA-F\d]{1,4}){0,3}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,5}|:)|(?:[a-fA-F\d]{1,4}:){1}(?:(?::[a-fA-F\d]{1,4}){0,4}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,6}|:)|(?::(?:(?::[a-fA-F\d]{1,4}){0,5}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-fA-F\d]{1,4}){1,7}|:)))(?:%[0-9a-zA-Z]{1,})?$)/.test(e);
}
var k3 = {
    cookies: !0,
    data: !0,
    headers: !0,
    query_string: !0,
    url: !0
  },
  T3 = "RequestData",
  A3 = (e = {}) => {
    const t = {
      ...k3,
      ...e.include
    };
    return {
      name: T3,
      processEvent(i, r, s) {
        const {
            sdkProcessingMetadata: n = {}
          } = i,
          {
            normalizedRequest: o,
            ipAddress: a
          } = n,
          c = {
            ...t,
            ip: t.ip ?? s.getOptions().sendDefaultPii
          };
        return o && D3(i, o, {
          ipAddress: a
        }, c), i;
      }
    };
  },
  iT = A3;
function D3(e, t, i, r) {
  if (e.request = {
    ...e.request,
    ...C3(t, r)
  }, r.ip) {
    const s = t.headers && x3(t.headers) || i.ipAddress;
    s && (e.user = {
      ...e.user,
      ip_address: s
    });
  }
}
function C3(e, t) {
  const i = {},
    r = {
      ...e.headers
    };
  if (t.headers && (i.headers = r, t.cookies || delete r.cookie, t.ip || F0.forEach(s => {
    delete r[s];
  })), i.method = e.method, t.url && (i.url = e.url), t.cookies) {
    const s = e.cookies || (r?.cookie ? I3(r.cookie) : void 0);
    i.cookies = s || {};
  }
  return t.query_string && (i.query_string = e.query_string), t.data && (i.data = e.data), i;
}
g(), g();
var Th = !1;
function Ah(e) {
  const t = "console";
  v7(t, e), _7(t, L3);
}
function L3() {
  "console" in Te && da.forEach(function (e) {
    e in Te.console && dh(Te.console, e, function (t) {
      return fa[e] = t, function (...i) {
        const r = fa[e];
        if (Th) {
          r?.apply(Te.console, i);
          return;
        }
        const s = {
          args: i,
          level: e
        };
        Th = !0;
        try {
          y7("console", s);
        } finally {
          Th = !1;
        }
        r?.apply(Te.console, i);
      };
    });
  });
}
g();
function M0(e) {
  return e === "warn" ? "warning" : ["fatal", "error", "warning", "log", "info", "debug"].includes(e) ? e : "log";
}
var O3 = "CaptureConsole",
  N3 = (e = {}) => {
    const t = e.levels || da,
      i = e.handled ?? !0;
    return {
      name: O3,
      setup(r) {
        "console" in Te && Ah(({
          args: s,
          level: n
        }) => {
          St() !== r || !t.includes(n) || F3(s, n, i);
        });
      }
    };
  },
  rT = N3;
function F3(e, t, i) {
  const r = {
    level: M0(t),
    extra: {
      arguments: e
    }
  };
  Ia(s => {
    if (s.addEventProcessor(a => (a.logger = "console", $m(a, {
      handled: i,
      type: "auto.core.capture_console"
    }), a)), t === "assert") {
      if (!e[0]) {
        const a = `Assertion failed: ${ph(e.slice(1), " ") || "console.assert"}`;
        s.setExtra("arguments", e.slice(1)), E0(a, r);
      }
      return;
    }
    const n = e.find(a => a instanceof Error);
    if (n) {
      An(n, r);
      return;
    }
    const o = ph(e, " ");
    E0(o, r);
  });
}
g();
var M3 = "Dedupe",
  U3 = () => {
    let e;
    return {
      name: M3,
      processEvent(t) {
        if (t.type) return t;
        try {
          if ($3(t, e)) return le && fe.warn("Event dropped due to being a duplicate of previously captured event."), null;
        } catch {}
        return e = t;
      }
    };
  },
  sT = U3;
function $3(e, t) {
  return t ? !!(W3(e, t) || V3(e, t)) : !1;
}
function W3(e, t) {
  const i = e.message,
    r = t.message;
  return !(!i && !r || i && !r || !i && r || i !== r || !$0(e, t) || !U0(e, t));
}
function V3(e, t) {
  const i = W0(t),
    r = W0(e);
  return !(!i || !r || i.type !== r.type || i.value !== r.value || !$0(e, t) || !U0(e, t));
}
function U0(e, t) {
  let i = lh(e),
    r = lh(t);
  if (!i && !r) return !0;
  if (i && !r || !i && r || (i = i, r = r, r.length !== i.length)) return !1;
  for (let s = 0; s < r.length; s++) {
    const n = r[s],
      o = i[s];
    if (n.filename !== o.filename || n.lineno !== o.lineno || n.colno !== o.colno || n.function !== o.function) return !1;
  }
  return !0;
}
function $0(e, t) {
  let i = e.fingerprint,
    r = t.fingerprint;
  if (!i && !r) return !0;
  if (i && !r || !i && r) return !1;
  i = i, r = r;
  try {
    return i.join("") === r.join("");
  } catch {
    return !1;
  }
}
function W0(e) {
  return e.exception?.values?.[0];
}
g();
var B3 = "ExtraErrorData",
  G3 = (e = {}) => {
    const {
      depth: t = 3,
      captureErrorCause: i = !0
    } = e;
    return {
      name: B3,
      processEvent(r, s, n) {
        const {
          maxValueLength: o
        } = n.getOptions();
        return q3(r, s, t, i, o);
      }
    };
  },
  nT = G3;
function q3(e, t = {}, i, r, s) {
  if (!t.originalException || !ns(t.originalException)) return e;
  const n = t.originalException.name || t.originalException.constructor.name,
    o = V0(t.originalException, r, s);
  if (o) {
    const a = {
        ...e.contexts
      },
      c = a0(o, i);
    return va(c) && (er(c, "__sentry_skip_normalization__", !0), a[n] = c), {
      ...e,
      contexts: a
    };
  }
  return e;
}
function V0(e, t, i) {
  try {
    const r = ["name", "message", "stack", "line", "column", "fileName", "lineNumber", "columnNumber", "toJSON"],
      s = {};
    for (const n of Object.keys(e)) {
      if (r.indexOf(n) !== -1) continue;
      const o = e[n];
      s[n] = ns(o) || typeof o == "string" ? i ? fh(`${o}`, i) : `${o}` : o;
    }
    if (t && e.cause !== void 0) if (ns(e.cause)) {
      const n = e.cause.name || e.cause.constructor.name;
      s.cause = {
        [n]: V0(e.cause, !1, i)
      };
    } else s.cause = e.cause;
    if (typeof e.toJSON == "function") {
      const n = e.toJSON();
      for (const o of Object.keys(n)) {
        const a = n[o];
        s[o] = ns(a) ? a.toString() : a;
      }
    }
    return s;
  } catch (r) {
    le && fe.error("Unable to extract extra data from the Error object:", r);
  }
  return null;
}
g(), g();
function H3(e, t) {
  let i = 0;
  for (let r = e.length - 1; r >= 0; r--) {
    const s = e[r];
    s === "." ? e.splice(r, 1) : s === ".." ? (e.splice(r, 1), i++) : i && (e.splice(r, 1), i--);
  }
  if (t) for (; i--; i) e.unshift("..");
  return e;
}
var z3 = /^(\S+:\\|\/?)([\s\S]*?)((?:\.{1,2}|[^/\\]+?|)(\.[^./\\]*|))(?:[/\\]*)$/;
function K3(e) {
  const t = e.length > 1024 ? `<truncated>${e.slice(-1024)}` : e,
    i = z3.exec(t);
  return i ? i.slice(1) : [];
}
function B0(...e) {
  let t = "",
    i = !1;
  for (let r = e.length - 1; r >= -1 && !i; r--) {
    const s = r >= 0 ? e[r] : "/";
    s && (t = `${s}/${t}`, i = s.charAt(0) === "/");
  }
  return t = H3(t.split("/").filter(r => !!r), !i).join("/"), (i ? "/" : "") + t || ".";
}