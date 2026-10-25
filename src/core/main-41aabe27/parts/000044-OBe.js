function OBe(e) {
  const [t, n] = e;
  let r = JSON.stringify(t);
  function s(i) {
    typeof r == "string" ? r = typeof i == "string" ? r + i : [vB(r), i] : r.push(typeof i == "string" ? vB(i) : i);
  }
  for (const i of n) {
    const [a, o] = i;
    if (s(`
${JSON.stringify(a)}
`), typeof o == "string" || o instanceof Uint8Array) s(o);else {
      let l;
      try {
        l = JSON.stringify(o);
      } catch {
        l = JSON.stringify(TI(o));
      }
      s(l);
    }
  }
  return typeof r == "string" ? r : LBe(r);
}
function LBe(e) {
  const t = e.reduce((s, i) => s + i.length, 0),
    n = new Uint8Array(t);
  let r = 0;
  for (const s of e) n.set(s, r), r += s.length;
  return n;
}
function UBe(e) {
  return [{
    type: "span"
  }, e];
}
var vs = g({
  "envelope.js"() {
    "use strict";

    p(), Bs(), di(), Dc(), mn();
  }
});
function xBe(e, t) {
  function n(v) {
    return !!v.trace_id && !!v.public_key;
  }
  const r = eh(e[0]),
    s = t?.getDsn(),
    i = t?.getOptions().tunnel,
    a = {
      sent_at: new Date().toISOString(),
      ...(n(r) && {
        trace: r
      }),
      ...(!!i && s && {
        dsn: iB(s)
      })
    },
    {
      beforeSendSpan: o,
      ignoreSpans: l
    } = t?.getOptions() || {},
    d = l?.length ? e.filter(v => !RBe(_s(v), l)) : e,
    u = e.length - d.length;
  u && t?.recordDroppedEvent("before_send", "span", u);
  const m = o ? v => {
      const T = _s(v),
        S = o(T);
      return S || (EBe(), T);
    } : _s,
    f = [];
  for (const v of d) {
    const T = m(v);
    T && f.push(UBe(T));
  }
  return _B(a, f);
}
var yI = g({
  "envelope.js"() {
    "use strict";

    p(), go(), di(), vs(), ns(), fI(), ir();
  }
});
function FBe(e) {
  if (!nt) return;
  const {
      description: t = "< unknown name >",
      op: n = "< unknown op >",
      parent_span_id: r
    } = _s(e),
    {
      spanId: s
    } = e.spanContext(),
    i = Zp(e),
    a = Nc(e),
    o = a === e,
    l = `[Tracing] Starting ${i ? "sampled" : "unsampled"} ${o ? "root " : ""}span`,
    d = [`op: ${n}`, `name: ${t}`, `ID: ${s}`];
  if (r && d.push(`parent ID: ${r}`), !o) {
    const {
      op: u,
      description: m
    } = _s(a);
    d.push(`root ID: ${a.spanContext().spanId}`), u && d.push(`root op: ${u}`), m && d.push(`root description: ${m}`);
  }
  ut.log(`${l}
  ${d.join(`
  `)}`);
}
function WBe(e) {
  if (!nt) return;
  const {
      description: t = "< unknown name >",
      op: n = "< unknown op >"
    } = _s(e),
    {
      spanId: r
    } = e.spanContext(),
    i = Nc(e) === e,
    a = `[Tracing] Finishing "${n}" ${i ? "root " : ""}span "${t}" with ID ${r}`;
  ut.log(a);
}
var wI = g({
  "logSpans.js"() {
    "use strict";

    p(), _t(), Ke(), ir();
  }
});
function TB(e) {
  if (!e || e.length === 0) return;
  const t = {};
  return e.forEach(n => {
    const r = n.attributes || {},
      s = r[JW],
      i = r[XW];
    typeof s == "string" && typeof i == "number" && (t[n.name] = {
      value: i,
      unit: s
    });
  }), t;
}
var kB = g({
  "measurement.js"() {
    "use strict";

    p(), _t(), In(), Ke(), ir();
  }
});
function SB(e) {
  return e && typeof e == "number" || e instanceof Date || Array.isArray(e);
}
function yB(e) {
  return !!e.start_timestamp && !!e.timestamp && !!e.span_id && !!e.trace_id;
}
function BBe(e) {
  return e instanceof Kk && e.isStandaloneSpan();
}
function GBe(e) {
  const t = Kn();
  if (!t) return;
  const n = e[1];
  if (!n || n.length === 0) {
    t.recordDroppedEvent("before_send", "span");
    return;
  }
  t.sendEnvelope(e);
}
var EI,
  Kk,
  bI = g({
    "sentrySpan.js"() {
      "use strict";

      p(), mt(), _t(), yI(), In(), Ke(), ho(), ir(), gs(), go(), wI(), kB(), Xp(), EI = 1e3, Kk = class {
        constructor(e = {}) {
          this._traceId = e.traceId || Ok(), this._spanId = e.spanId || Lk(), this._startTime = e.startTimestamp || Hp(), this._links = e.links, this._attributes = {}, this.setAttributes({
            [Pc]: "manual",
            [Id]: e.op,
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
            _sampled: n
          } = this;
          return {
            spanId: e,
            traceId: t,
            traceFlags: n ? Vk : pI
          };
        }
        setAttribute(e, t) {
          return t === void 0 ? delete this._attributes[e] : this._attributes[e] = t, this;
        }
        setAttributes(e) {
          return Object.keys(e).forEach(t => this.setAttribute(t, e[t])), this;
        }
        updateStartTime(e) {
          this._startTime = Pd(e);
        }
        setStatus(e) {
          return this._status = e, this;
        }
        updateName(e) {
          return this._name = e, this.setAttribute(Jp, "custom"), this;
        }
        end(e) {
          this._endTime || (this._endTime = Pd(e), WBe(this), this._onSpanEnded());
        }
        getSpanJSON() {
          return {
            data: this._attributes,
            description: this._name,
            op: this._attributes[Id],
            parent_span_id: this._parentSpanId,
            span_id: this._spanId,
            start_timestamp: this._startTime,
            status: dB(this._status),
            timestamp: this._endTime,
            trace_id: this._traceId,
            origin: this._attributes[Pc],
            profile_id: this._attributes[QW],
            exclusive_time: this._attributes[ZW],
            measurements: TB(this._events),
            is_segment: this._isStandaloneSpan && Nc(this) === this || void 0,
            segment_id: this._isStandaloneSpan ? Nc(this).spanContext().spanId : void 0,
            links: cB(this._links)
          };
        }
        isRecording() {
          return !this._endTime && !!this._sampled;
        }
        addEvent(e, t, n) {
          nt && ut.log("[Tracing] Adding an event to span:", e);
          const r = SB(t) ? t : n || Hp(),
            s = SB(t) ? {} : t || {},
            i = {
              name: e,
              time: Pd(r),
              attributes: s
            };
          return this._events.push(i), this;
        }
        isStandaloneSpan() {
          return !!this._isStandaloneSpan;
        }
        _onSpanEnded() {
          const e = Kn();
          if (e && e.emit("spanEnd", this), !(this._isStandaloneSpan || this === Nc(this))) return;
          if (this._isStandaloneSpan) {
            this._sampled ? GBe(xBe([this], e)) : (nt && ut.log("[Tracing] Discarding standalone span because its trace was not chosen to be sampled."), e && e.recordDroppedEvent("sample_rate", "span"));
            return;
          }
          const n = this._convertSpanToTransaction();
          n && (Bk(this).scope || Ar()).captureEvent(n);
        }
        _convertSpanToTransaction() {
          if (!yB(_s(this))) return;
          this._name || (nt && ut.warn("Transaction has no name, falling back to `<unlabeled transaction>`."), this._name = "<unlabeled transaction>");
          const {
              scope: e,
              isolationScope: t
            } = Bk(this),
            n = e?.getScopeData().sdkProcessingMetadata?.normalizedRequest;
          if (this._sampled !== !0) return;
          const s = wBe(this).filter(d => d !== this && !BBe(d)).map(d => _s(d)).filter(yB),
            i = this._attributes[Jp];
          delete this._attributes[dI], s.forEach(d => {
            delete d.data[dI];
          });
          const a = {
              contexts: {
                trace: TBe(this)
              },
              spans: s.length > EI ? s.sort((d, u) => d.start_timestamp - u.start_timestamp).slice(0, EI) : s,
              start_timestamp: this._startTime,
              timestamp: this._endTime,
              transaction: this._name,
              type: "transaction",
              sdkProcessingMetadata: {
                capturedSpanScope: e,
                capturedSpanIsolationScope: t,
                dynamicSamplingContext: eh(this)
              },
              request: n,
              ...(i && {
                transaction_info: {
                  source: i
                }
              })
            },
            o = TB(this._events);
          return o && Object.keys(o).length && (nt && ut.log("[Measurements] Adding measurements to transaction event", JSON.stringify(o, void 0, 2)), a.measurements = o), a;
        }
      };
    }
  });
function VBe(e, t, n = () => {}, r = () => {}) {
  let s;
  try {
    s = e();
  } catch (i) {
    throw t(i), n(), i;
  }
  return $Be(s, t, n, r);
}
function $Be(e, t, n, r) {
  return eI(e) ? e.then(s => (n(), r(s), s), s => {
    throw t(s), n(), s;
  }) : (n(), r(e), e);
}
var zk = g({
  "handleCallbackErrors.js"() {
    "use strict";

    p(), _n();
  }
});
function jBe(e, t, n) {
  if (!gI(e)) return [!1];
  let r, s;
  typeof e.tracesSampler == "function" ? (s = e.tracesSampler({
    ...t,
    inheritOrSampleWith: o => typeof t.parentSampleRate == "number" ? t.parentSampleRate : typeof t.parentSampled == "boolean" ? Number(t.parentSampled) : o
  }), r = !0) : t.parentSampled !== void 0 ? s = t.parentSampled : typeof e.tracesSampleRate < "u" && (s = e.tracesSampleRate, r = !0);
  const i = oB(s);
  if (i === void 0) return nt && ut.warn(`[Tracing] Discarding root span because of invalid sample rate. Sample rate must be a boolean or a number between 0 and 1. Got ${JSON.stringify(s)} of type ${JSON.stringify(typeof s)}.`), [!1];
  if (!i) return nt && ut.log(`[Tracing] Discarding transaction because ${typeof e.tracesSampler == "function" ? "tracesSampler returned 0 or false" : "a negative sampling decision was inherited or tracesSampleRate is set to 0"}`), [!1, i, r];
  const a = n < i;
  return a || nt && ut.log(`[Tracing] Discarding transaction because it's not included in the random sample (sampling rate = ${Number(s)})`), [a, i, r];
}
var wB = g({
  "sampling.js"() {
    "use strict";

    p(), _t(), Ke(), Dd(), Qp();
  }
});
function EB(e, t) {
  const n = bB();
  if (n.startSpan) return n.startSpan(e, t);
  const r = KBe(e),
    {
      forceTransaction: s,
      parentSpan: i,
      scope: a
    } = e,
    o = a?.clone();
  return Fk(o, () => JBe(i)(() => {
    const d = Ar(),
      u = YBe(d, i),
      f = e.onlyIfParent && !u ? new Hk() : qBe({
        parentSpan: u,
        spanArguments: r,
        forceTransaction: s,
        scope: d
      });
    return Uk(d, f), VBe(() => t(f), () => {
      const {
        status: v
      } = _s(f);
      f.isRecording() && (!v || v === "ok") && f.setStatus({
        code: Tr,
        message: "internal_error"
      });
    }, () => {
      f.end();
    });
  }));
}
function HBe(e, t) {
  const n = bB();
  return n.withActiveSpan ? n.withActiveSpan(e, t) : Fk(r => (Uk(r, e || void 0), t(r)));
}
function qBe({
  parentSpan: e,
  spanArguments: t,
  forceTransaction: n,
  scope: r
}) {
  if (!gI()) {
    const a = new Hk();
    if (n || !e) {
      const o = {
        sampled: "false",
        sample_rate: "0",
        transaction: t.name,
        ...eh(a)
      };
      _I(a, o);
    }
    return a;
  }
  const s = fs();
  let i;
  if (e && !n) i = zBe(e, r, t), uB(e, i);else if (e) {
    const a = eh(e),
      {
        traceId: o,
        spanId: l
      } = e.spanContext(),
      d = Zp(e);
    i = RB({
      traceId: o,
      parentSpanId: l,
      ...t
    }, r, d), _I(i, a);
  } else {
    const {
      traceId: a,
      dsc: o,
      parentSpanId: l,
      sampled: d
    } = {
      ...s.getPropagationContext(),
      ...r.getPropagationContext()
    };
    i = RB({
      traceId: a,
      parentSpanId: l,
      ...t
    }, r, d), o && _I(i, o);
  }
  return FBe(i), pBe(i, r, s), i;
}
function KBe(e) {
  const n = {
    isStandalone: (e.experimental || {}).standalone,
    ...e
  };
  if (e.startTime) {
    const r = {
      ...n
    };
    return r.startTimestamp = Pd(e.startTime), delete r.startTime, r;
  }
  return n;
}
function bB() {
  const e = wd();
  return zp(e);
}
function RB(e, t, n) {
  const r = Kn(),
    s = r?.getOptions() || {},
    {
      name: i = ""
    } = e,
    a = {
      spanAttributes: {
        ...e.attributes
      },
      spanName: i,
      parentSampled: n
    };
  r?.emit("beforeSampling", a, {
    decision: !1
  });
  const o = a.parentSampled ?? n,
    l = a.spanAttributes,
    d = t.getPropagationContext(),
    [u, m, f] = t.getScopeData().sdkProcessingMetadata[RI] ? [!1] : jBe(s, {
      name: i,
      parentSampled: o,
      attributes: l,
      parentSampleRate: oB(d.dsc?.sample_rate)
    }, d.sampleRand),
    v = new Kk({
      ...e,
      attributes: {
        [Jp]: "custom",
        [lI]: m !== void 0 && f ? m : void 0,
        ...l
      },
      sampled: u
    });
  return !u && r && (nt && ut.log("[Tracing] Discarding root span because its trace was not chosen to be sampled."), r.recordDroppedEvent("sample_rate", "transaction")), r && r.emit("spanStart", v), v;
}
function zBe(e, t, n) {
  const {
      spanId: r,
      traceId: s
    } = e.spanContext(),
    i = t.getScopeData().sdkProcessingMetadata[RI] ? !1 : Zp(e),
    a = i ? new Kk({
      ...n,
      parentSpanId: r,
      traceId: s,
      sampled: i
    }) : new Hk({
      traceId: s
    });
  uB(e, a);
  const o = Kn();
  return o && (o.emit("spanStart", a), n.endTimestamp && o.emit("spanEnd", a)), a;
}
function YBe(e, t) {
  if (t) return t;
  if (t === null) return;
  const n = qp(e);
  if (!n) return;
  const r = Kn();
  return (r ? r.getOptions() : {}).parentSpanIsAlwaysRootSpan ? Nc(n) : n;
}
function JBe(e) {
  return e !== void 0 ? t => HBe(e, t) : t => t();
}
var RI,
  Od = g({
    "trace.js"() {
      "use strict";

      p(), Yp(), Bs(), mt(), _t(), In(), Md(), Ke(), zk(), Dd(), Qp(), ho(), Ac(), ir(), Gk(), go(), wI(), wB(), qk(), bI(), Ad(), Xp(), RI = "__SENTRY_SUPPRESS_TRACING__";
    }
  }),
  XBe = g({
    "idleSpan.js"() {
      "use strict";

      p(), mt(), _t(), In(), Ke(), Dd(), fI(), Ac(), ir(), gs(), go(), qk(), bI(), Ad(), Od();
    }
  }),
  ar = g({
    "index.js"() {
      "use strict";

      p(), bBe(), Xp(), XBe(), bI(), qk(), Ad(), Ad(), Od(), go(), kB(), wB(), wI();
    }
  });
function QBe(e) {
  return new AI(t => {
    t(e);
  });
}
function ZBe(e) {
  return new AI((t, n) => {
    n(e);
  });
}
var Yk,
  CI,
  II,
  AI,
  th = g({
    "syncpromise.js"() {
      "use strict";

      p(), _n(), Yk = 0, CI = 1, II = 2, AI = class q4 {
        constructor(t) {
          this._state = Yk, this._handlers = [], this._runExecutor(t);
        }
        then(t, n) {
          return new q4((r, s) => {
            this._handlers.push([!1, i => {
              if (!t) r(i);else try {
                r(t(i));
              } catch (a) {
                s(a);
              }
            }, i => {
              if (!n) s(i);else try {
                r(n(i));
              } catch (a) {
                s(a);
              }
            }]), this._executeHandlers();
          });
        }
        catch(t) {
          return this.then(n => n, t);
        }
        finally(t) {
          return new q4((n, r) => {
            let s, i;
            return this.then(a => {
              i = !1, s = a, t && t();
            }, a => {
              i = !0, s = a, t && t();
            }).then(() => {
              if (i) {
                r(s);
                return;
              }
              n(s);
            });
          });
        }
        _executeHandlers() {
          if (this._state === Yk) return;
          const t = this._handlers.slice();
          this._handlers = [], t.forEach(n => {
            n[0] || (this._state === CI && n[1](this._value), this._state === II && n[2](this._value), n[0] = !0);
          });
        }
        _runExecutor(t) {
          const n = (i, a) => {
              if (this._state === Yk) {
                if (eI(a)) {
                  a.then(r, s);
                  return;
                }
                this._state = i, this._value = a, this._executeHandlers();
              }
            },
            r = i => {
              n(CI, i);
            },
            s = i => {
              n(II, i);
            };
          try {
            t(r, s);
          } catch (i) {
            s(i);
          }
        }
      };
    }
  }),
  CB = g({
    "eventProcessors.js"() {
      "use strict";

      p(), _t(), Ke(), _n(), th();
    }
  });
function IB(e, t) {
  const {
    extra: n,
    tags: r,
    user: s,
    contexts: i,
    level: a,
    sdkProcessingMetadata: o,
    breadcrumbs: l,
    fingerprint: d,
    eventProcessors: u,
    attachments: m,
    propagationContext: f,
    transactionName: v,
    span: T
  } = t;
  Jk(e, "extra", n), Jk(e, "tags", r), Jk(e, "user", s), Jk(e, "contexts", i), e.sdkProcessingMetadata = Dk(e.sdkProcessingMetadata, o, 2), a && (e.level = a), v && (e.transactionName = v), T && (e.span = T), l.length && (e.breadcrumbs = [...e.breadcrumbs, ...l]), d.length && (e.fingerprint = [...e.fingerprint, ...d]), u.length && (e.eventProcessors = [...e.eventProcessors, ...u]), m.length && (e.attachments = [...e.attachments, ...m]), e.propagationContext = {
    ...e.propagationContext,
    ...f
  };
}
function Jk(e, t, n) {
  e[t] = Dk(e[t], n, 1);
}
var Xk = g({
    "applyScopeDataToEvent.js"() {
      "use strict";

      p(), go(), cI(), ir();
    }
  }),
  AB = g({
    "debug-ids.js"() {
      "use strict";

      p(), mn();
    }
  });
function e7e(e) {
  if (e) return t7e(e) ? {
    captureContext: e
  } : n7e(e) ? {
    captureContext: e
  } : e;
}
function t7e(e) {
  return e instanceof Mc || typeof e == "function";
}
function n7e(e) {
  return Object.keys(e).some(t => MB.includes(t));
}
var MB,
  MI = g({
    "prepareEvent.js"() {
      "use strict";

      p(), jk(), mt(), CB(), Kp(), Xk(), AB(), ns(), Dc(), Gi(), gs(), MB = ["user", "level", "extra", "contexts", "tags", "fingerprint", "propagationContext"];
    }
  });
function Ts(e, t) {
  return Ar().captureException(e, e7e(t));
}
function PB(e, t) {
  const n = typeof t == "string" ? t : void 0,
    r = typeof t != "string" ? {
      captureContext: t
    } : void 0;
  return Ar().captureMessage(e, n, r);
}
var jr = g({
  "exports.js"() {
    "use strict";

    p(), mt(), _t(), Nk(), Ke(), _n(), ns(), MI(), gs(), mn();
  }
});
function r7e(e) {
  const t = e.protocol ? `${e.protocol}:` : "",
    n = e.port ? `:${e.port}` : "";
  return `${t}//${e.host}${n}${e.path ? `/${e.path}` : ""}/api/`;
}
function s7e(e) {
  return `${r7e(e)}${e.projectId}/envelope/`;
}
function i7e(e, t) {
  const n = {
    sentry_version: DB
  };
  return e.publicKey && (n.sentry_key = e.publicKey), t && (n.sentry_client = `${t.name}/${t.version}`), new URLSearchParams(n).toString();
}
function NB(e, t, n) {
  return t || `${s7e(e)}?${i7e(e, n)}`;
}
var DB,
  PI = g({
    "api.js"() {
      "use strict";

      p(), di(), DB = "7";
    }
  });
function OB(e) {
  const t = Kn();
  if (!t) {
    nt && ut.warn(`Cannot add integration "${e.name}" because no SDK Client is available.`);
    return;
  }
  t.addIntegration(e);
}
function _vt(e) {
  return e;
}
var or = g({
  "integration.js"() {
    "use strict";

    p(), mt(), _t(), Ke();
  }
});
function a7e(e, t) {
  return t ? Fk(t, () => {
    const n = mB(),
      r = n ? kBe(n) : lBe(t);
    return [n ? eh(n) : IBe(e, t), r];
  }) : [void 0, void 0];
}
var NI = g({
    "trace-info.js"() {
      "use strict";

      p(), mt(), go(), ir();
    }
  }),
  LB,
  o7e = g({
    "constants.js"() {
      "use strict";

      p(), LB = {
        trace: 1,
        debug: 5,
        info: 9,
        warn: 13,
        error: 17,
        fatal: 21
      };
    }
  });
function c7e(e) {
  return [{
    type: "log",
    item_count: e.length,
    content_type: "application/vnd.sentry.items.log+json"
  }, {
    items: e
  }];
}
function l7e(e, t, n, r) {
  const s = {};
  return t?.sdk && (s.sdk = {
    name: t.sdk.name,
    version: t.sdk.version
  }), n && r && (s.dsn = iB(r)), _B(s, [c7e(e)]);
}
var d7e = g({
  "envelope.js"() {
    "use strict";

    p(), di(), vs();
  }
});
function u7e(e) {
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
function Vi(e, t, n, r = !0) {
  n && (!e[t] || r) && (e[t] = n);
}
function m7e(e, t) {
  const n = DI(),
    r = xB(e);
  r === void 0 ? n.set(e, [t]) : (n.set(e, [...r, t]), r.length >= FB && p7e(e, r));
}
function UB(e, t = Ar(), n = m7e) {
  const r = t?.getClient() ?? Kn();
  if (!r) {
    nt && ut.warn("No client available to capture log.");
    return;
  }
  const {
    release: s,
    environment: i,
    enableLogs: a = !1,
    beforeSendLog: o
  } = r.getOptions();
  if (!a) {
    nt && ut.warn("logging option not enabled, log will not be captured.");
    return;
  }
  const [, l] = a7e(r, t),
    d = {
      ...e.attributes
    },
    {
      user: {
        id: u,
        email: m,
        username: f
      }
    } = h7e(t);
  Vi(d, "user.id", u, !1), Vi(d, "user.email", m, !1), Vi(d, "user.name", f, !1), Vi(d, "sentry.release", s), Vi(d, "sentry.environment", i);
  const {
    name: v,
    version: T
  } = r.getSdkMetadata()?.sdk ?? {};
  Vi(d, "sentry.sdk.name", v), Vi(d, "sentry.sdk.version", T);
  const S = r.getIntegrationByName("Replay"),
    k = S?.getReplayId(!0);
  Vi(d, "sentry.replay_id", k), k && S?.getRecordingMode() === "buffer" && Vi(d, "sentry._internal.replay_is_buffering", !0);
  const y = e.message;
  if (OW(y)) {
    const {
      __sentry_template_string__: ue,
      __sentry_template_values__: Ce = []
    } = y;
    Ce?.length && (d["sentry.message.template"] = ue), Ce.forEach((pe, Ht) => {
      d[`sentry.message.parameter.${Ht}`] = pe;
    });
  }
  const b = qp(t);
  Vi(d, "sentry.trace.parent_span_id", b?.spanContext().spanId);
  const I = {
    ...e,
    attributes: d
  };
  r.emit("beforeCaptureLog", I);
  const B = o ? Rk(() => o(I)) : I;
  if (!B) {
    r.recordDroppedEvent("before_send", "log_item", 1), nt && ut.warn("beforeSendLog returned null, log will not be captured.");
    return;
  }
  const {
      level: x,
      message: X,
      attributes: G = {},
      severityNumber: z
    } = B,
    H = {
      timestamp: Hp(),
      level: x,
      body: X,
      trace_id: l?.trace_id,
      severity_number: z ?? LB[x],
      attributes: Object.keys(G).reduce((ue, Ce) => (ue[Ce] = u7e(G[Ce]), ue), {})
    };
  n(r, H), r.emit("afterCaptureLog", B);
}
function p7e(e, t) {
  const n = t ?? xB(e) ?? [];
  if (n.length === 0) return;
  const r = e.getOptions(),
    s = l7e(n, r._metadata, r.tunnel, e.getDsn());
  DI().set(e, []), e.emit("flushLogs"), e.sendEnvelope(s);
}
function xB(e) {
  return DI().get(e);
}
function h7e(e) {
  const t = cBe().getScopeData();
  return IB(t, fs().getScopeData()), IB(t, e.getScopeData()), t;
}
function DI() {
  return Bp("clientToLogBufferMap", () => new WeakMap());
}
var FB,
  nh = g({
    "internal.js"() {
      "use strict";

      p(), Bs(), mt(), _t(), Xk(), Ke(), _n(), Ac(), gs(), NI(), o7e(), d7e(), FB = 100;
    }
  }),
  g7e = g({
    "envelope.js"() {
      "use strict";

      p(), di(), vs();
    }
  }),
  OI = g({
    "internal.js"() {
      "use strict";

      p(), Bs(), mt(), _t(), Xk(), Ke(), Ac(), gs(), NI(), g7e();
    }
  }),
  WB = g({
    "clientreport.js"() {
      "use strict";

      p(), vs(), gs();
    }
  });
function f7e(e) {
  const t = [];
  e.message && t.push(e.message);
  try {
    const n = e.exception.values[e.exception.values.length - 1];
    n?.value && (t.push(n.value), n.type && t.push(`${n.type}: ${n.value}`));
  } catch {}
  return t;
}
var BB = g({
    "eventUtils.js"() {
      "use strict";

      p();
    }
  }),
  _7e = g({
    "transactionEvent.js"() {
      "use strict";

      p(), In();
    }
  }),
  v7e,
  T7e,
  GB = g({
    "client.js"() {
      "use strict";

      p(), PI(), jk(), mt(), _t(), yI(), or(), nh(), OI(), Nk(), go(), WB(), Ke(), di(), vs(), BB(), _n(), cI(), ns(), Qp(), MI(), fI(), ir(), th(), _7e(), v7e = Symbol.for("SentryInternalError"), T7e = Symbol.for("SentryDoNotSendEventError");
    }
  }),
  VB = g({
    "checkin.js"() {
      "use strict";

      p(), di(), vs();
    }
  }),
  k7e = g({
    "userAgent.js"() {
      "use strict";

      p();
    }
  });
function S7e(e, t) {
  return e(t.stack || "", 1);
}
function y7e(e, t) {
  const n = {
      type: t.name || t.constructor.name,
      value: t.message
    },
    r = S7e(e, t);
  return r.length && (n.stacktrace = {
    frames: r
  }), n;
}
var LI = g({
    "eventbuilder.js"() {
      "use strict";

      p(), _n(), ns(), Dc(), vr();
    }
  }),
  w7e = g({
    "server-runtime-client.js"() {
      "use strict";

      p(), VB(), GB(), mt(), _t(), ar(), k7e(), Ke(), LI(), ns(), th(), NI();
    }
  }),
  E7e = g({
    "sdk.js"() {
      "use strict";

      p(), mt(), _t(), Ke();
    }
  });
function b7e(e = 100) {
  const t = new Set();
  function n() {
    return t.size < e;
  }
  function r(a) {
    t.delete(a);
  }
  function s(a) {
    if (!n()) return ZBe($B);
    const o = a();
    return t.add(o), o.then(() => r(o), () => r(o)), o;
  }
  function i(a) {
    if (!t.size) return QBe(!0);
    const o = Promise.allSettled(Array.from(t)).then(() => !0);
    if (!a) return o;
    const l = [o, new Promise(d => setTimeout(() => d(!1), a))];
    return Promise.race(l);
  }
  return {
    get $() {
      return Array.from(t);
    },
    add: s,
    drain: i
  };
}
var $B,
  UI = g({
    "promisebuffer.js"() {
      "use strict";

      p(), th(), $B = Symbol.for("SentryBufferFullError");
    }
  }),
  R7e,
  xI = g({
    "ratelimit.js"() {
      "use strict";

      p(), R7e = 60 * 1e3;
    }
  }),
  C7e = g({
    "base.js"() {
      "use strict";

      p(), _t(), Ke(), vs(), UI(), xI();
    }
  }),
  I7e = g({
    "offline.js"() {
      "use strict";

      p(), _t(), Ke(), vs(), xI();
    }
  }),
  A7e = g({
    "multiplexed.js"() {
      "use strict";

      p(), PI(), di(), vs();
    }
  }),
  Qk = g({
    "url.js"() {
      "use strict";

      p(), In();
    }
  }),
  M7e = g({
    "isSentryRequestUrl.js"() {
      "use strict";

      p(), Qk();
    }
  }),
  jB = g({
    "parameterize.js"() {
      "use strict";

      p();
    }
  }),
  HB = g({
    "ipAddress.js"() {
      "use strict";

      p();
    }
  }),
  P7e = g({
    "sdkMetadata.js"() {
      "use strict";

      p(), zC();
    }
  }),
  FI = g({
    "traceData.js"() {
      "use strict";

      p(), Yp(), Bs(), mt(), jr(), ar(), Md(), Ke(), ir(), Gk();
    }
  }),
  N7e = g({
    "meta.js"() {
      "use strict";

      p(), FI();
    }
  }),
  D7e = g({
    "debounce.js"() {
      "use strict";

      p();
    }
  }),
  O7e = g({
    "request.js"() {
      "use strict";

      p();
    }
  });
function qB(e, t) {
  const n = Kn(),
    r = fs();
  if (!n) return;
  const {
    beforeBreadcrumb: s = null,
    maxBreadcrumbs: i = KB
  } = n.getOptions();
  if (i <= 0) return;
  const o = {
      timestamp: aI(),
      ...e
    },
    l = s ? Rk(() => s(o, t)) : o;
  l !== null && (n.emit && n.emit("beforeAddBreadcrumb", l, t), r.addBreadcrumb(l, i));
}
var KB,
  WI = g({
    "breadcrumbs.js"() {
      "use strict";

      p(), mt(), Ke(), gs(), KB = 100;
    }
  }),
  zB,
  YB,
  BI,
  JB,
  L7e,
  U7e = g({
    "functiontostring.js"() {
      "use strict";

      p(), mt(), or(), vr(), YB = "FunctionToString", BI = new WeakMap(), JB = () => ({
        name: YB,
        setupOnce() {
          zB = Function.prototype.toString;
          try {
            Function.prototype.toString = function (...e) {
              const t = JWe(this),
                n = BI.has(Kn()) && t !== void 0 ? t : this;
              return zB.apply(n, e);
            };
          } catch {}
        },
        setup(e) {
          BI.set(e, !0);
        }
      }), L7e = JB;
    }
  });
function XB(e = {}, t = {}) {
  return {
    allowUrls: [...(e.allowUrls || []), ...(t.allowUrls || [])],
    denyUrls: [...(e.denyUrls || []), ...(t.denyUrls || [])],
    ignoreErrors: [...(e.ignoreErrors || []), ...(t.ignoreErrors || []), ...(e.disableErrorDefaults ? [] : QB)],
    ignoreTransactions: [...(e.ignoreTransactions || []), ...(t.ignoreTransactions || [])]
  };
}
function x7e(e, t) {
  if (e.type) {
    if (e.type === "transaction" && W7e(e, t.ignoreTransactions)) return nt && ut.warn(`Event dropped due to being matched by \`ignoreTransactions\` option.
Event: ${Rd(e)}`), !0;
  } else {
    if (F7e(e, t.ignoreErrors)) return nt && ut.warn(`Event dropped due to being matched by \`ignoreErrors\` option.
Event: ${Rd(e)}`), !0;
    if ($7e(e)) return nt && ut.warn(`Event dropped due to not having an error message, error type or stacktrace.
Event: ${Rd(e)}`), !0;
    if (B7e(e, t.denyUrls)) return nt && ut.warn(`Event dropped due to being matched by \`denyUrls\` option.
Event: ${Rd(e)}.
Url: ${Zk(e)}`), !0;
    if (!G7e(e, t.allowUrls)) return nt && ut.warn(`Event dropped due to not being matched by \`allowUrls\` option.
Event: ${Rd(e)}.
Url: ${Zk(e)}`), !0;
  }
  return !1;
}
function F7e(e, t) {
  return t?.length ? f7e(e).some(n => Pk(n, t)) : !1;
}
function W7e(e, t) {
  if (!t?.length) return !1;
  const n = e.transaction;
  return n ? Pk(n, t) : !1;
}
function B7e(e, t) {
  if (!t?.length) return !1;
  const n = Zk(e);
  return n ? Pk(n, t) : !1;
}
function G7e(e, t) {
  if (!t?.length) return !0;
  const n = Zk(e);
  return n ? Pk(n, t) : !0;
}
function V7e(e = []) {
  for (let t = e.length - 1; t >= 0; t--) {
    const n = e[t];
    if (n && n.filename !== "<anonymous>" && n.filename !== "[native code]") return n.filename || null;
  }
  return null;
}
function Zk(e) {
  try {
    const n = [...(e.exception?.values ?? [])].reverse().find(r => r.mechanism?.parent_id === void 0 && r.stacktrace?.frames?.length)?.stacktrace?.frames;
    return n ? V7e(n) : null;
  } catch {
    return nt && ut.error(`Cannot extract url for event ${Rd(e)}`), null;
  }
}
function $7e(e) {
  return e.exception?.values?.length ? !e.message && !e.exception.values.some(t => t.stacktrace || t.type && t.type !== "Error" || t.value) : !1;
}
var QB,
  ZB,
  e7,
  j7e,
  t7 = g({
    "eventFilters.js"() {
      "use strict";

      p(), _t(), or(), Ke(), BB(), ns(), Gi(), QB = [/^Script error\.?$/, /^Javascript error: Script error\.? on line 0$/, /^ResizeObserver loop completed with undelivered notifications.$/, /^Cannot redefine property: googletag$/, /^Can't find variable: gmo$/, /^undefined is not an object \(evaluating 'a\.[A-Z]'\)$/, `can't redefine non-configurable property "solana"`, "vv().getRestrictions is not a function. (In 'vv().getRestrictions(1,a)', 'vv().getRestrictions' is undefined)", "Can't find variable: _AutofillCallbackHandler", /^Non-Error promise rejection captured with value: Object Not Found Matching Id:\d+, MethodName:simulateEvent, ParamCount:\d+$/, /^Java exception was raised during method invocation$/], ZB = "EventFilters", e7 = (e = {}) => {
        let t;
        return {
          name: ZB,
          setup(n) {
            const r = n.getOptions();
            t = XB(e, r);
          },
          processEvent(n, r, s) {
            if (!t) {
              const i = s.getOptions();
              t = XB(e, i);
            }
            return x7e(n, t) ? null : n;
          }
        };
      }, j7e = (e = {}) => ({
        ...e7(e),
        name: "InboundFilters"
      });
    }
  });
function H7e(e, t, n, r, s, i) {
  if (!s.exception?.values || !i || !Ic(i.originalException, Error)) return;
  const a = s.exception.values.length > 0 ? s.exception.values[s.exception.values.length - 1] : void 0;
  a && (s.exception.values = GI(e, t, r, i.originalException, n, s.exception.values, a, 0));
}
function GI(e, t, n, r, s, i, a, o) {
  if (i.length >= n + 1) return i;
  let l = [...i];
  if (Ic(r[s], Error)) {
    n7(a, o);
    const d = e(t, r[s]),
      u = l.length;
    r7(d, s, u, o), l = GI(e, t, n, r[s], s, [d, ...l], d, u);
  }
  return Array.isArray(r.errors) && r.errors.forEach((d, u) => {
    if (Ic(d, Error)) {
      n7(a, o);
      const m = e(t, d),
        f = l.length;
      r7(m, `errors[${u}]`, f, o), l = GI(e, t, n, d, s, [m, ...l], m, f);
    }
  }), l;
}
function n7(e, t) {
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
function r7(e, t, n, r) {
  e.mechanism = {
    handled: !0,
    ...e.mechanism,
    type: "chained",
    source: t,
    exception_id: n,
    parent_id: r
  };
}
var s7 = g({
    "aggregate-errors.js"() {
      "use strict";

      p(), _n();
    }
  }),
  i7,
  a7,
  o7,
  c7,
  q7e,
  K7e = g({
    "linkederrors.js"() {
      "use strict";

      p(), or(), s7(), LI(), i7 = "cause", a7 = 5, o7 = "LinkedErrors", c7 = (e = {}) => {
        const t = e.limit || a7,
          n = e.key || i7;
        return {
          name: o7,
          preprocessEvent(r, s, i) {
            const a = i.getOptions();
            H7e(y7e, a.stackParser, n, t, r, s);
          }
        };
      }, q7e = c7;
    }
  });
function z7e(e) {
  if (Lt._sentryModuleMetadata) for (const t of Object.keys(Lt._sentryModuleMetadata)) {
    const n = Lt._sentryModuleMetadata[t];
    if ($I.has(t)) continue;
    $I.add(t);
    const r = e(t);
    for (const s of r.reverse()) if (s.filename) {
      VI.set(s.filename, n);
      break;
    }
  }
}
function Y7e(e, t) {
  return z7e(e), VI.get(t);
}
function l7(e, t) {
  t.exception?.values?.forEach(n => {
    n.stacktrace?.frames?.forEach(r => {
      if (!r.filename || r.module_metadata) return;
      const s = Y7e(e, r.filename);
      s && (r.module_metadata = s);
    });
  });
}
function d7(e) {
  e.exception?.values?.forEach(t => {
    t.stacktrace?.frames?.forEach(n => {
      delete n.module_metadata;
    });
  });
}
var VI,
  $I,
  u7 = g({
    "metadata.js"() {
      "use strict";

      p(), mn(), VI = new Map(), $I = new Set();
    }
  }),
  J7e,
  X7e = g({
    "moduleMetadata.js"() {
      "use strict";

      p(), or(), u7(), vs(), J7e = () => ({
        name: "ModuleMetadata",
        setup(e) {
          e.on("beforeEnvelope", t => {
            SI(t, (n, r) => {
              if (r === "event") {
                const s = Array.isArray(n) ? n[1] : void 0;
                s && (d7(s), n[1] = s);
              }
            });
          }), e.on("applyFrameMetadata", t => {
            if (t.type) return;
            const n = e.getOptions().stackParser;
            l7(n, t);
          });
        }
      });
    }
  });
function Q7e(e) {
  const t = {};
  let n = 0;
  for (; n < e.length;) {
    const r = e.indexOf("=", n);
    if (r === -1) break;
    let s = e.indexOf(";", n);
    if (s === -1) s = e.length;else if (s < r) {
      n = e.lastIndexOf(";", r - 1) + 1;
      continue;
    }
    const i = e.slice(n, r).trim();
    if (t[i] === void 0) {
      let a = e.slice(r + 1, s).trim();
      a.charCodeAt(0) === 34 && (a = a.slice(1, -1));
      try {
        t[i] = a.indexOf("%") !== -1 ? decodeURIComponent(a) : a;
      } catch {
        t[i] = a;
      }
    }
    n = s + 1;
  }
  return t;
}
var Z7e = g({
  "cookie.js"() {
    "use strict";

    p();
  }
});
function eGe(e) {
  return jI.map(s => {
    const i = e[s],
      a = Array.isArray(i) ? i.join(";") : i;
    return s === "Forwarded" ? tGe(a) : a?.split(",").map(o => o.trim());
  }).reduce((s, i) => i ? s.concat(i) : s, []).find(s => s !== null && nGe(s)) || null;
}
function tGe(e) {
  if (!e) return null;
  for (const t of e.split(";")) if (t.startsWith("for=")) return t.slice(4);
  return null;
}