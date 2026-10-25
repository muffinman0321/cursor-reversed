var NRo,
  LRo,
  ORo,
  FRo,
  sld,
  AJn,
  old = L({
    "client.js"() {
      "use strict";

      E(), CRo(), l_r(), nR(), QR(), XAo(), sZ(), IJn(), PRo(), Qvr(), L_t(), Xad(), JC(), AOe(), Ske(), Zad(), Cj(), SAo(), Qge(), fJn(), mRo(), HAo(), iZ(), kJn(), NWy(), NRo = "Not capturing exception because it's already been captured.", LRo = "Discarded session because of missing or non-string release", ORo = Symbol.for("SentryInternalError"), FRo = Symbol.for("SentryDoNotSendEventError"), sld = 5e3, AJn = class {
        constructor(t) {
          if (this._options = t, this._integrations = {}, this._numProcessing = 0, this._outcomes = {}, this._hooks = {}, this._eventProcessors = [], t.dsn ? this._dsn = PAo(t.dsn) : of && so.warn("No DSN provided, client will not send events."), this._dsn) {
            const n = kRo(this._dsn, t.tunnel, t._metadata ? t._metadata.sdk : void 0);
            this._transport = t.transport({
              tunnel: this._options.tunnel,
              recordDroppedEvent: this.recordDroppedEvent.bind(this),
              ...t.transportOptions,
              url: n
            });
          }
          this._options.enableLogs && tld(this, "afterCaptureLog", "flushLogs", BWy, EJn), (this._options.enableMetrics ?? this._options._experiments?.enableMetrics ?? !0) && tld(this, "afterCaptureMetric", "flushMetrics", FWy, xJn);
        }
        captureException(t, e, n) {
          const i = rM();
          if (vAo(t)) return of && so.log(NRo), i;
          const r = {
            event_id: i,
            ...e
          };
          return this._process(this.eventFromException(t, r).then(s => this._captureEvent(s, r, n))), r.event_id;
        }
        captureMessage(t, e, n, i) {
          const r = {
              event_id: rM(),
              ...n
            },
            s = u4t(t) ? t : String(t),
            o = mke(t) ? this.eventFromMessage(s, e, r) : this.eventFromException(t, r);
          return this._process(o.then(a => this._captureEvent(a, r, i))), r.event_id;
        }
        captureEvent(t, e, n) {
          const i = rM();
          if (e?.originalException && vAo(e.originalException)) return of && so.log(NRo), i;
          const r = {
              event_id: i,
              ...e
            },
            s = t.sdkProcessingMetadata || {},
            o = s.capturedSpanScope,
            a = s.capturedSpanIsolationScope;
          return this._process(this._captureEvent(t, r, o || n, a)), r.event_id;
        }
        captureSession(t) {
          this.sendSession(t), d4t(t, {
            init: !1
          });
        }
        getDsn() {
          return this._dsn;
        }
        getOptions() {
          return this._options;
        }
        getSdkMetadata() {
          return this._options._metadata;
        }
        getTransport() {
          return this._transport;
        }
        async flush(t) {
          const e = this._transport;
          if (!e) return !0;
          this.emit("flush");
          const n = await this._isClientDoneProcessing(t),
            i = await e.flush(t);
          return n && i;
        }
        async close(t) {
          const e = await this.flush(t);
          return this.getOptions().enabled = !1, this.emit("close"), e;
        }
        getEventProcessors() {
          return this._eventProcessors;
        }
        addEventProcessor(t) {
          this._eventProcessors.push(t);
        }
        init() {
          (this._isEnabled() || this._options.integrations.some(({
            name: t
          }) => t.startsWith("Spotlight"))) && this._setupIntegrations();
        }
        getIntegrationByName(t) {
          return this._integrations[t];
        }
        addIntegration(t) {
          const e = this._integrations[t.name];
          jad(this, t, this._integrations), e || Uad(this, [t]);
        }
        sendEvent(t, e = {}) {
          this.emit("beforeSendEvent", t, e);
          let n = pad(t, this._dsn, this._options._metadata, this._options.tunnel);
          for (const i of e.attachments || []) n = lad(n, uad(i));
          this.sendEnvelope(n).then(i => this.emit("afterSendEvent", t, i));
        }
        sendSession(t) {
          const {
            release: e,
            environment: n = v4t
          } = this._options;
          if ("aggregates" in t) {
            const r = t.attrs || {};
            if (!r.release && !e) {
              of && so.warn(LRo);
              return;
            }
            r.release = r.release || e, r.environment = r.environment || n, t.attrs = r;
          } else {
            if (!t.release && !e) {
              of && so.warn(LRo);
              return;
            }
            t.release = t.release || e, t.environment = t.environment || n;
          }
          this.emit("beforeSendSession", t);
          const i = had(t, this._dsn, this._options._metadata, this._options.tunnel);
          this.sendEnvelope(i);
        }
        recordDroppedEvent(t, e, n = 1) {
          if (this._options.sendClientReports) {
            const i = `${t}:${e}`;
            of && so.log(`Recording outcome: "${i}"${n > 1 ? ` (${n} times)` : ""}`), this._outcomes[i] = (this._outcomes[i] || 0) + n;
          }
        }
        on(t, e) {
          const n = this._hooks[t] = this._hooks[t] || new Set(),
            i = (...r) => e(...r);
          return n.add(i), () => {
            n.delete(i);
          };
        }
        emit(t, ...e) {
          const n = this._hooks[t];
          n && n.forEach(i => i(...e));
        }
        async sendEnvelope(t) {
          if (this.emit("beforeEnvelope", t), this._isEnabled() && this._transport) try {
            return await this._transport.send(t);
          } catch (e) {
            return of && so.error("Error while sending envelope:", e), {};
          }
          return of && so.error("Transport disabled"), {};
        }
        _setupIntegrations() {
          const {
            integrations: t
          } = this._options;
          this._integrations = vWy(this, t), Uad(this, t);
        }
        _updateSessionFromEvent(t, e) {
          let n = e.level === "fatal",
            i = !1;
          const r = e.exception?.values;
          if (r) {
            i = !0, n = !1;
            for (const a of r) if (a.mechanism?.handled === !1) {
              n = !0;
              break;
            }
          }
          const s = t.status === "ok";
          (s && t.errors === 0 || s && n) && (d4t(t, {
            ...(n && {
              status: "crashed"
            }),
            errors: t.errors || Number(i || n)
          }), this.captureSession(t));
        }
        async _isClientDoneProcessing(t) {
          let e = 0;
          for (; !t || e < t;) {
            if (await new Promise(n => setTimeout(n, 1)), !this._numProcessing) return !0;
            e++;
          }
          return !1;
        }
        _isEnabled() {
          return this.getOptions().enabled !== !1 && this._transport !== void 0;
        }
        _prepareEvent(t, e, n, i) {
          const r = this.getOptions(),
            s = Object.keys(this._integrations);
          return !e.integrations && s?.length && (e.integrations = s), this.emit("preprocessEvent", t, e), t.type || i.setLastEventId(t.event_id || e.event_id), pRo(r, t, e, n, this, i).then(o => {
            if (o === null) return o;
            this.emit("postprocessEvent", o, e), o.contexts = {
              trace: kAo(n),
              ...o.contexts
            };
            const a = u_r(this, n);
            return o.sdkProcessingMetadata = {
              dynamicSamplingContext: a,
              ...o.sdkProcessingMetadata
            }, o;
          });
        }
        _captureEvent(t, e = {}, n = qb(), i = sM()) {
          return of && DRo(t) && so.log(`Captured error event \`${Qad(t)[0] || "<unknown>"}\``), this._processEvent(t, e, n, i).then(r => r.event_id, r => {
            of && (eld(r) ? so.log(r.message) : Jad(r) ? so.warn(r.message) : so.warn(r));
          });
        }
        _processEvent(t, e, n, i) {
          const r = this.getOptions(),
            {
              sampleRate: s
            } = r,
            o = nld(t),
            a = DRo(t),
            l = t.type || "error",
            c = `before send for type \`${l}\``,
            u = typeof s > "u" ? void 0 : M_t(s);
          if (a && typeof u == "number" && Math.random() > u) return this.recordDroppedEvent("sample_rate", "error"), m_r(MRo(`Discarding event because it's not included in the random sample (sampling rate = ${s})`));
          const d = l === "replay_event" ? "replay" : l;
          return this._prepareEvent(t, e, n, i).then(h => {
            if (h === null) throw this.recordDroppedEvent("event_processor", d), MRo("An event processor returned `null`, will not send event.");
            if (e.data && e.data.__sentry__ === !0) return h;
            const f = OWy(this, r, h, e);
            return LWy(f, c);
          }).then(h => {
            if (h === null) {
              if (this.recordDroppedEvent("before_send", d), o) {
                const _ = 1 + (t.spans || []).length;
                this.recordDroppedEvent("before_send", "span", _);
              }
              throw MRo(`${c} returned \`null\`, will not send event.`);
            }
            const p = n.getSession() || i.getSession();
            if (a && p && this._updateSessionFromEvent(p, h), o) {
              const g = h.sdkProcessingMetadata?.spanCountBeforeProcessing || 0,
                _ = h.spans ? h.spans.length : 0,
                b = g - _;
              b > 0 && this.recordDroppedEvent("before_send", "span", b);
            }
            const f = h.transaction_info;
            if (o && f && h.transaction !== t.transaction) {
              const g = "custom";
              h.transaction_info = {
                ...f,
                source: g
              };
            }
            return this.sendEvent(h, e), h;
          }).then(null, h => {
            throw eld(h) || Jad(h) ? h : (this.captureException(h, {
              mechanism: {
                handled: !1,
                type: "internal"
              },
              data: {
                __sentry__: !0
              },
              originalException: h
            }), k_r(`Event processing pipeline threw an error, original event will not be sent. Details have been sent as a new event.
Reason: ${h}`));
          });
        }
        _process(t) {
          this._numProcessing++, t.then(e => (this._numProcessing--, e), e => (this._numProcessing--, e));
        }
        _clearOutcomes() {
          const t = this._outcomes;
          return this._outcomes = {}, Object.entries(t).map(([e, n]) => {
            const [i, r] = e.split(":");
            return {
              reason: i,
              category: r,
              quantity: n
            };
          });
        }
        _flushOutcomes() {
          of && so.log("Flushing outcomes...");
          const t = this._clearOutcomes();
          if (t.length === 0) {
            of && so.log("No outcomes to send");
            return;
          }
          if (!this._dsn) {
            of && so.log("No dsn provided, will not send outcomes");
            return;
          }
          of && so.log("Sending outcomes:", t);
          const e = Yad(t, this._options.tunnel && bke(this._dsn));
          this.sendEnvelope(e);
        }
      };
    }
  });
function ald(t, e, n, i, r) {
  const s = {
    sent_at: new Date().toISOString()
  };
  n?.sdk && (s.sdk = {
    name: n.sdk.name,
    version: n.sdk.version
  }), i && r && (s.dsn = bke(r)), e && (s.trace = e);
  const o = UWy(t);
  return Tde(s, [o]);
}
function UWy(t) {
  return [{
    type: "check_in"
  }, t];
}
var lld = L({
  "checkin.js"() {
    "use strict";

    E(), AOe(), Ske();
  }
});
function jWy(t) {
  const e = t._metadata?.sdk,
    n = e?.name && e?.version ? `${e?.name}/${e?.version}` : void 0;
  t.transportOptions = {
    ...t.transportOptions,
    headers: {
      ...(n && {
        "user-agent": n
      }),
      ...t.transportOptions?.headers
    }
  };
}
var $Wy = L({
  "userAgent.js"() {
    "use strict";

    E();
  }
});
function BRo(t, e) {
  return t(e.stack || "", 1);
}
function URo(t, e) {
  const n = {
      type: e.name || e.constructor.name,
      value: e.message
    },
    i = BRo(t, e);
  return i.length && (n.stacktrace = {
    frames: i
  }), n;
}
function HWy(t) {
  for (const e in t) if (Object.prototype.hasOwnProperty.call(t, e)) {
    const n = t[e];
    if (n instanceof Error) return n;
  }
}
function WWy(t) {
  if ("name" in t && typeof t.name == "string") {
    let i = `'${t.name}' captured as exception`;
    return "message" in t && typeof t.message == "string" && (i += ` with message '${t.message}'`), i;
  } else if ("message" in t && typeof t.message == "string") return t.message;
  const e = Yvr(t);
  if (jhn(t)) return `Event \`ErrorEvent\` captured as exception with message \`${t.message}\``;
  const n = GWy(t);
  return `${n && n !== "Object" ? `'${n}'` : "Object"} captured as exception with keys: ${e}`;
}
function GWy(t) {
  try {
    const e = Object.getPrototypeOf(t);
    return e ? e.constructor.name : void 0;
  } catch {}
}
function qWy(t, e, n, i) {
  if (IOe(n)) return [n, void 0];
  if (e.synthetic = !0, Ase(n)) {
    const s = t?.getOptions().normalizeDepth,
      o = {
        __serialized__: vJn(n, s)
      },
      a = HWy(n);
    if (a) return [a, o];
    const l = WWy(n),
      c = i?.syntheticException || new Error(l);
    return c.message = l, [c, o];
  }
  const r = i?.syntheticException || new Error(n);
  return r.message = `${n}`, [r, void 0];
}
function cld(t, e, n, i) {
  const s = i?.data && i.data.mechanism || {
      handled: !0,
      type: "generic"
    },
    [o, a] = qWy(t, s, n, i),
    l = {
      exception: {
        values: [URo(e, o)]
      }
    };
  return a && (l.extra = a), I_t(l, void 0, void 0), nZ(l, s), {
    ...l,
    event_id: i?.event_id
  };
}
function uld(t, e, n = "info", i, r) {
  const s = {
    event_id: i?.event_id,
    level: n
  };
  if (r && i?.syntheticException) {
    const o = BRo(t, i.syntheticException);
    o.length && (s.exception = {
      values: [{
        value: e,
        stacktrace: {
          frames: o
        }
      }]
    }, nZ(s, {
      synthetic: !0
    }));
  }
  if (u4t(e)) {
    const {
      __sentry_template_string__: o,
      __sentry_template_values__: a
    } = e;
    return s.logentry = {
      message: o,
      params: a
    }, s;
  }
  return s.message = e, s;
}
var jRo = L({
  "eventbuilder.js"() {
    "use strict";

    E(), Cj(), Qge(), _4t(), Ste();
  }
});
function dld(t) {
  const e = sM().getScopeData().sdkProcessingMetadata.requestSession;
  if (e) {
    const n = t?.mechanism?.handled ?? !0;
    n && e.status !== "crashed" ? e.status = "errored" : n || (e.status = "crashed");
  }
}
var hld,
  zWy = L({
    "server-runtime-client.js"() {
      "use strict";

      E(), lld(), old(), nR(), QR(), rZ(), $Wy(), JC(), jRo(), Qge(), kJn(), xRo(), hld = class extends AJn {
        constructor(t) {
          gJn(), jWy(t), super(t);
        }
        eventFromException(t, e) {
          const n = cld(this, this._options.stackParser, t, e);
          return n.level = "error", jet(n);
        }
        eventFromMessage(t, e = "info", n) {
          return jet(uld(this._options.stackParser, t, e, n, this._options.attachStacktrace));
        }
        captureException(t, e, n) {
          return dld(e), super.captureException(t, e, n);
        }
        captureEvent(t, e, n) {
          return !t.type && t.exception?.values && t.exception.values.length > 0 && dld(e), super.captureEvent(t, e, n);
        }
        captureCheckIn(t, e, n) {
          const i = "checkInId" in t && t.checkInId ? t.checkInId : rM();
          if (!this._isEnabled()) return of && so.warn("SDK not enabled, will not capture check-in."), i;
          const r = this.getOptions(),
            {
              release: s,
              environment: o,
              tunnel: a
            } = r,
            l = {
              check_in_id: i,
              monitor_slug: t.monitorSlug,
              status: t.status,
              release: s,
              environment: o
            };
          "duration" in t && (l.duration = t.duration), e && (l.monitor_config = {
            schedule: e.schedule,
            checkin_margin: e.checkinMargin,
            max_runtime: e.maxRuntime,
            timezone: e.timezone,
            failure_issue_threshold: e.failureIssueThreshold,
            recovery_threshold: e.recoveryThreshold
          });
          const [c, u] = IRo(this, n);
          u && (l.contexts = {
            trace: u
          });
          const d = ald(l, c, this.getSdkMetadata(), a, this.getDsn());
          return of && so.log("Sending checkin:", t.monitorSlug, t.status), this.sendEnvelope(d), i;
        }
        _prepareEvent(t, e, n, i) {
          return this._options.platform && (t.platform = t.platform || this._options.platform), this._options.runtime && (t.contexts = {
            ...t.contexts,
            runtime: t.contexts?.runtime || this._options.runtime
          }), this._options.serverName && (t.server_name = t.server_name || this._options.serverName), super._prepareEvent(t, e, n, i);
        }
      };
    }
  });
function $Ro(t, e) {
  e.debug === !0 && (of ? so.enable() : Wje(() => {
    console.warn("[Sentry] Cannot initialize SDK with `debug` option using a non-debug bundle.");
  })), qb().update(e.initialScope);
  const i = new t(e);
  return w_r(i), i.init(), i;
}
function w_r(t) {
  qb().setClient(t);
}
var VWy = L({
  "sdk.js"() {
    "use strict";

    E(), nR(), QR(), JC();
  }
});
function RJn(t = 100) {
  const e = new Set();
  function n() {
    return e.size < t;
  }
  function i(o) {
    e.delete(o);
  }
  function r(o) {
    if (!n()) return m_r(C_r);
    const a = o();
    return e.add(a), a.then(() => i(a), () => i(a)), a;
  }
  function s(o) {
    if (!e.size) return jet(!0);
    const a = Promise.allSettled(Array.from(e)).then(() => !0);
    if (!o) return a;
    const l = [a, new Promise(c => setTimeout(() => c(!1), o))];
    return Promise.race(l);
  }
  return {
    get $() {
      return Array.from(e);
    },
    add: r,
    drain: s
  };
}
var C_r,
  HRo = L({
    "promisebuffer.js"() {
      "use strict";

      E(), kJn(), C_r = Symbol.for("SentryBufferFullError");
    }
  });
function WRo(t, e = Date.now()) {
  const n = parseInt(`${t}`, 10);
  if (!isNaN(n)) return n * 1e3;
  const i = Date.parse(`${t}`);
  return isNaN(i) ? zRo : i - e;
}
function pld(t, e) {
  return t[e] || t.all || 0;
}
function GRo(t, e, n = Date.now()) {
  return pld(t, e) > n;
}
function qRo(t, {
  statusCode: e,
  headers: n
}, i = Date.now()) {
  const r = {
      ...t
    },
    s = n?.["x-sentry-rate-limits"],
    o = n?.["retry-after"];
  if (s) for (const a of s.trim().split(",")) {
    const [l, c,,, u] = a.split(":", 5),
      d = parseInt(l, 10),
      h = (isNaN(d) ? 60 : d) * 1e3;
    if (!c) r.all = i + h;else for (const p of c.split(";")) p === "metric_bucket" ? (!u || u.split(";").includes("custom")) && (r[p] = i + h) : r[p] = i + h;
  } else o ? r.all = i + WRo(o, i) : e === 429 && (r.all = i + 60 * 1e3);
  return r;
}
var zRo,
  VRo = L({
    "ratelimit.js"() {
      "use strict";

      E(), zRo = 60 * 1e3;
    }
  });
function epn(t, e, n = RJn(t.bufferSize || mld)) {
  let i = {};
  const r = o => n.drain(o);
  function s(o) {
    const a = [];
    if (Yje(o, (d, h) => {
      const p = KAo(h);
      GRo(i, p) ? t.recordDroppedEvent("ratelimit_backoff", p) : a.push(d);
    }), a.length === 0) return Promise.resolve({});
    const l = Tde(o[0], a),
      c = d => {
        Yje(l, (h, p) => {
          t.recordDroppedEvent(d, KAo(p));
        });
      },
      u = () => e({
        body: Yhn(l)
      }).then(d => (d.statusCode !== void 0 && (d.statusCode < 200 || d.statusCode >= 300) && of && so.warn(`Sentry responded with status code ${d.statusCode} to sent event.`), i = qRo(i, d), d), d => {
        throw c("network_error"), of && so.error("Encountered error running transport request:", d), d;
      });
    return n.add(u).then(d => d, d => {
      if (d === C_r) return of && so.error("Skipped sending event because buffer is full."), c("queue_overflow"), Promise.resolve({});
      throw d;
    });
  }
  return {
    send: s,
    flush: r
  };
}
var mld,
  KWy = L({
    "base.js"() {
      "use strict";

      E(), QR(), JC(), Ske(), HRo(), VRo(), mld = 64;
    }
  });
function fld(t) {
  function e(...n) {
    of && so.log("[Offline]:", ...n);
  }
  return n => {
    const i = t(n);
    if (!n.createStore) throw new Error("No `createStore` function was provided");
    const r = n.createStore(n);
    let s = E_r,
      o;
    function a(d, h, p) {
      return zAo(d, ["client_report"]) ? !1 : n.shouldStore ? n.shouldStore(d, h, p) : !0;
    }
    function l(d) {
      o && clearTimeout(o), o = setTimeout(async () => {
        o = void 0;
        const h = await r.shift();
        h && (e("Attempting to send previously queued event"), h[0].sent_at = new Date().toISOString(), u(h, !0).catch(p => {
          e("Failed to retry sending", p);
        }));
      }, d), typeof o != "number" && o.unref && o.unref();
    }
    function c() {
      o || (l(s), s = Math.min(s * 2, gld));
    }
    async function u(d, h = !1) {
      if (!h && zAo(d, ["replay_event", "replay_recording"])) return await r.push(d), l(T_r), {};
      try {
        if (n.shouldSend && (await n.shouldSend(d)) === !1) throw new Error("Envelope not sent because `shouldSend` callback returned false");
        const p = await i.send(d);
        let f = T_r;
        if (p) {
          if (p.headers?.["retry-after"]) f = WRo(p.headers["retry-after"]);else if (p.headers?.["x-sentry-rate-limits"]) f = 6e4;else if ((p.statusCode || 0) >= 400) return p;
        }
        return l(f), s = E_r, p;
      } catch (p) {
        if (await a(d, p, s)) return h ? await r.unshift(d) : await r.push(d), c(), e("Error sending. Event queued.", p), {};
        throw p;
      }
    }
    return n.flushAtStartup && c(), {
      send: u,
      flush: d => (d === void 0 && (s = E_r, l(T_r)), i.flush(d))
    };
  };
}
var T_r,
  E_r,
  gld,
  YWy = L({
    "offline.js"() {
      "use strict";

      E(), QR(), JC(), Ske(), VRo(), T_r = 100, E_r = 5e3, gld = 36e5;
    }
  });
function vld(t, e) {
  let n;
  return Yje(t, (i, r) => (e.includes(r) && (n = Array.isArray(i) ? i[1] : void 0), !!n)), n;
}
function XWy(t, e) {
  return n => {
    const i = t(n);
    return {
      ...i,
      send: async r => {
        const s = vld(r, ["event", "transaction", "profile", "replay_event"]);
        return s && (s.release = e), i.send(r);
      }
    };
  };
}
function QWy(t, e) {
  return Tde(e ? {
    ...t[0],
    dsn: e
  } : t[0], t[1]);
}
function _ld(t, e) {
  return n => {
    const i = t(n),
      r = new Map();
    function s(l, c) {
      const u = c ? `${l}:${c}` : l;
      let d = r.get(u);
      if (!d) {
        const h = RAo(l);
        if (!h) return;
        const p = kRo(h, n.tunnel);
        d = c ? XWy(t, c)({
          ...n,
          url: p
        }) : t({
          ...n,
          url: p
        }), r.set(u, d);
      }
      return [l, d];
    }
    async function o(l) {
      function c(p) {
        const f = p?.length ? p : ["event"];
        return vld(l, f);
      }
      const u = e({
          envelope: l,
          getEvent: c
        }).map(p => typeof p == "string" ? s(p, void 0) : s(p.dsn, p.release)).filter(p => !!p),
        d = u.length ? u : [["", i]];
      return (await Promise.all(d.map(([p, f]) => f.send(QWy(l, p)))))[0];
    }
    async function a(l) {
      const c = [...r.values(), i];
      return (await Promise.all(c.map(d => d.flush(l)))).every(d => d);
    }
    return {
      send: o,
      flush: a
    };
  };
}
var ZWy = L({
  "multiplexed.js"() {
    "use strict";

    E(), CRo(), AOe(), Ske();
  }
});
function tpn(t) {
  return "isRelative" in t;
}
function npn(t, e) {
  const n = t.indexOf("://") <= 0 && t.indexOf("//") !== 0,
    i = e ?? (n ? bld : void 0);
  try {
    if ("canParse" in URL && !URL.canParse(t, i)) return;
    const r = new URL(t, i);
    return n ? {
      isRelative: n,
      pathname: r.pathname,
      search: r.search,
      hash: r.hash
    } : r;
  } catch {}
}
function KRo(t) {
  if (tpn(t)) return t.pathname;
  const e = new URL(t);
  return e.search = "", e.hash = "", ["80", "443"].includes(e.port) && (e.port = ""), e.password && (e.password = "%filtered%"), e.username && (e.username = "%filtered%"), e.toString();
}
function JWy(t, e, n, i) {
  const r = n?.method?.toUpperCase() ?? "GET",
    s = i || (t ? e === "client" ? KRo(t) : t.pathname : "/");
  return `${r} ${s}`;
}
function eGy(t, e, n, i, r) {
  const s = {
    [YE]: n,
    [tF]: "url"
  };
  return r && (s[e === "server" ? "http.route" : "url.template"] = r, s[tF] = "route"), i?.method && (s[cJn] = i.method.toUpperCase()), t && (t.search && (s["url.query"] = t.search), t.hash && (s["url.fragment"] = t.hash), t.pathname && (s["url.path"] = t.pathname, t.pathname === "/" && (s[tF] = "route")), tpn(t) || (s[uJn] = t.href, t.port && (s["url.port"] = t.port), t.protocol && (s["url.scheme"] = t.protocol), t.hostname && (s[e === "server" ? "server.address" : "url.domain"] = t.hostname))), [JWy(t, e, i, r), s];
}
function Jge(t) {
  if (!t) return {};
  const e = t.match(/^(([^:/?#]+):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?$/);
  if (!e) return {};
  const n = e[6] || "",
    i = e[8] || "";
  return {
    host: e[4],
    path: e[5],
    protocol: e[2],
    search: n,
    hash: i,
    relative: e[5] + n + i
  };
}
function PJn(t) {
  return t.split(/[?#]/, 1)[0];
}
function tGy(t) {
  const {
      protocol: e,
      host: n,
      path: i
    } = t,
    r = n?.replace(/^.*@/, "[filtered]:[filtered]@").replace(/(:80)$/, "").replace(/(:443)$/, "") || "";
  return `${e ? `${e}://` : ""}${r}${i}`;
}
var bld,
  I_r = L({
    "url.js"() {
      "use strict";

      E(), rW(), bld = "thismessage:/";
    }
  });
function x_r(t, e) {
  const n = e?.getDsn(),
    i = e?.getOptions().tunnel;
  return iGy(t, n) || nGy(t, i);
}
function nGy(t, e) {
  return e ? yld(t) === yld(e) : !1;
}
function iGy(t, e) {
  const n = npn(t);
  return !n || tpn(n) ? !1 : e ? n.host.includes(e.host) && /(^|&|\?)sentry_key=/.test(n.search) : !1;
}
function yld(t) {
  return t[t.length - 1] === "/" ? t.slice(0, -1) : t;
}
var rGy = L({
  "isSentryRequestUrl.js"() {
    "use strict";

    E(), I_r();
  }
});
function A_r(t, ...e) {
  const n = new String(String.raw(t, ...e));
  return n.__sentry_template_string__ = t.join("\0").replace(/%/g, "%%").replace(/\0/g, "%s"), n.__sentry_template_values__ = e, n;
}
var R_r,
  Sld = L({
    "parameterize.js"() {
      "use strict";

      E(), R_r = A_r;
    }
  });
function sGy(t) {
  t.user?.ip_address === void 0 && (t.user = {
    ...t.user,
    ip_address: "{{auto}}"
  });
}
function YRo(t) {
  "aggregates" in t ? t.attrs?.ip_address === void 0 && (t.attrs = {
    ...t.attrs,
    ip_address: "{{auto}}"
  }) : t.ipAddress === void 0 && (t.ipAddress = "{{auto}}");
}
var kld = L({
  "ipAddress.js"() {
    "use strict";

    E();
  }
});
function XRo(t, e, n = [e], i = "npm") {
  const r = t._metadata || {};
  r.sdk || (r.sdk = {
    name: `sentry.javascript.${e}`,
    packages: n.map(s => ({
      name: `${i}:@sentry/${s}`,
      version: TOe
    })),
    version: TOe
  }), t._metadata = r;
}
var oGy = L({
  "sdkMetadata.js"() {
    "use strict";

    E(), tAo();
  }
});
function T4t(t = {}) {
  const e = t.client || lh();
  if (!y_r() || !e) return {};
  const n = EOe(),
    i = A_t(n);
  if (i.getTraceData) return i.getTraceData(t);
  const r = t.scope || qb(),
    s = t.span || HN(),
    o = s ? r_r(s) : aGy(r),
    a = s ? yke(s) : u_r(e, r),
    l = IAo(a);
  if (!n_r.test(o)) return so.warn("Invalid sentry-trace data. Cannot generate trace data"), {};
  const u = {
    "sentry-trace": o,
    baggage: l
  };
  if (t.propagateTraceparent) {
    const d = s ? RHy(s) : lGy(r);
    d && (u.traceparent = d);
  }
  return u;
}
function aGy(t) {
  const {
    traceId: e,
    sampled: n,
    propagationSpanId: i
  } = t.getPropagationContext();
  return MAo(e, i, n);
}
function lGy(t) {
  const {
    traceId: e,
    sampled: n,
    propagationSpanId: i
  } = t.getPropagationContext();
  return nad(e, i, n);
}
var QRo = L({
  "traceData.js"() {
    "use strict";

    E(), sJn(), Xxe(), nR(), Ede(), rZ(), Vhn(), JC(), iZ(), i_r();
  }
});
function cGy(t) {
  return Object.entries(t || T4t()).map(([e, n]) => `<meta name="${e}" content="${n}"/>`).join(`
`);
}
var uGy = L({
  "meta.js"() {
    "use strict";

    E(), QRo();
  }
});
function wld(t, e, n) {
  let i, r, s;
  const o = n?.maxWait ? Math.max(n.maxWait, e) : 0,
    a = n?.setTimeoutImpl || setTimeout;
  function l() {
    return c(), i = t(), i;
  }
  function c() {
    r !== void 0 && clearTimeout(r), s !== void 0 && clearTimeout(s), r = s = void 0;
  }
  function u() {
    return r !== void 0 || s !== void 0 ? l() : i;
  }
  function d() {
    return r && clearTimeout(r), r = a(l, e), o && s === void 0 && (s = a(l, o)), i;
  }
  return d.cancel = c, d.flush = u, d;
}
var dGy = L({
  "debounce.js"() {
    "use strict";

    E();
  }
});
function Cld(t) {
  const e = {};
  try {
    t.forEach((n, i) => {
      typeof n == "string" && (e[i] = n);
    });
  } catch {}
  return e;
}
function Tld(t) {
  const e = Object.create(null);
  try {
    Object.entries(t).forEach(([n, i]) => {
      typeof i == "string" && (e[n] = i);
    });
  } catch {}
  return e;
}
function hGy(t) {
  const e = Cld(t.headers);
  return {
    method: t.method,
    url: t.url,
    query_string: ZRo(t.url),
    headers: e
  };
}
function pGy(t) {
  const e = t.headers || {},
    i = (typeof e["x-forwarded-host"] == "string" ? e["x-forwarded-host"] : void 0) || (typeof e.host == "string" ? e.host : void 0),
    s = (typeof e["x-forwarded-proto"] == "string" ? e["x-forwarded-proto"] : void 0) || t.protocol || (t.socket?.encrypted ? "https" : "http"),
    o = t.url || "",
    a = mGy({
      url: o,
      host: i,
      protocol: s
    }),
    l = t.body || void 0,
    c = t.cookies;
  return {
    url: a,
    method: t.method,
    query_string: ZRo(o),
    headers: Tld(e),
    cookies: c,
    data: l
  };
}
function mGy({
  url: t,
  protocol: e,
  host: n
}) {
  if (t?.startsWith("http")) return t;
  if (t && n) return `${e}://${n}${t}`;
}
function fGy(t, e = !1) {
  const n = {};
  try {
    Object.entries(t).forEach(([i, r]) => {
      if (r !== void 0) {
        const s = i.toLowerCase();
        if (!e && Eld.some(a => s.includes(a))) return;
        const o = `http.request.header.${s.replace(/-/g, "_")}`;
        Array.isArray(r) ? n[o] = r.map(a => a != null ? String(a) : a).join(";") : typeof r == "string" && (n[o] = r);
      }
    });
  } catch {}
  return n;
}
function ZRo(t) {
  if (t) try {
    const e = new URL(t, "http://s.io").search.slice(1);
    return e.length ? e : void 0;
  } catch {
    return;
  }
}
var Eld,
  gGy = L({
    "request.js"() {
      "use strict";

      E(), Eld = ["auth", "token", "secret", "cookie", "-user", "password", "key"];
    }
  });
function Tj(t, e) {
  const n = lh(),
    i = sM();
  if (!n) return;
  const {
    beforeBreadcrumb: r = null,
    maxBreadcrumbs: s = Ild
  } = n.getOptions();
  if (s <= 0) return;
  const a = {
      timestamp: zje(),
      ...t
    },
    l = r ? Wje(() => r(a, e)) : a;
  l !== null && (n.emit && n.emit("beforeAddBreadcrumb", l, e), i.addBreadcrumb(l, s));
}
var Ild,
  JRo = L({
    "breadcrumbs.js"() {
      "use strict";

      E(), nR(), JC(), gke(), Ild = 100;
    }
  }),
  xld,
  Ald,
  e2o,
  Rld,
  E4t,
  vGy = L({
    "functiontostring.js"() {
      "use strict";

      E(), nR(), sZ(), Ste(), Ald = "FunctionToString", e2o = new WeakMap(), Rld = () => ({
        name: Ald,
        setupOnce() {
          xld = Function.prototype.toString;
          try {
            Function.prototype.toString = function (...t) {
              const e = $hn(this),
                n = e2o.has(lh()) && e !== void 0 ? e : this;
              return xld.apply(n, t);
            };
          } catch {}
        },
        setup(t) {
          e2o.set(t, !0);
        }
      }), E4t = Rld;
    }
  });
function Pld(t = {}, e = {}) {
  return {
    allowUrls: [...(t.allowUrls || []), ...(e.allowUrls || [])],
    denyUrls: [...(t.denyUrls || []), ...(e.denyUrls || [])],
    ignoreErrors: [...(t.ignoreErrors || []), ...(e.ignoreErrors || []), ...(t.disableErrorDefaults ? [] : Mld)],
    ignoreTransactions: [...(t.ignoreTransactions || []), ...(e.ignoreTransactions || [])]
  };
}
function _Gy(t, e) {
  if (t.type) {
    if (t.type === "transaction" && yGy(t, e.ignoreTransactions)) return of && so.warn(`Event dropped due to being matched by \`ignoreTransactions\` option.
Event: ${Bet(t)}`), !0;
  } else {
    if (bGy(t, e.ignoreErrors)) return of && so.warn(`Event dropped due to being matched by \`ignoreErrors\` option.
Event: ${Bet(t)}`), !0;
    if (CGy(t)) return of && so.warn(`Event dropped due to not having an error message, error type or stacktrace.
Event: ${Bet(t)}`), !0;
    if (SGy(t, e.denyUrls)) return of && so.warn(`Event dropped due to being matched by \`denyUrls\` option.
Event: ${Bet(t)}.
Url: ${P_r(t)}`), !0;
    if (!kGy(t, e.allowUrls)) return of && so.warn(`Event dropped due to not being matched by \`allowUrls\` option.
Event: ${Bet(t)}.
Url: ${P_r(t)}`), !0;
  }
  return !1;
}
function bGy(t, e) {
  return e?.length ? Qad(t).some(n => kte(n, e)) : !1;
}
function yGy(t, e) {
  if (!e?.length) return !1;
  const n = t.transaction;
  return n ? kte(n, e) : !1;
}
function SGy(t, e) {
  if (!e?.length) return !1;
  const n = P_r(t);
  return n ? kte(n, e) : !1;
}
function kGy(t, e) {
  if (!e?.length) return !0;
  const n = P_r(t);
  return n ? kte(n, e) : !0;
}
function wGy(t = []) {
  for (let e = t.length - 1; e >= 0; e--) {
    const n = t[e];
    if (n && n.filename !== "<anonymous>" && n.filename !== "[native code]") return n.filename || null;
  }
  return null;
}
function P_r(t) {
  try {
    const n = [...(t.exception?.values ?? [])].reverse().find(i => i.mechanism?.parent_id === void 0 && i.stacktrace?.frames?.length)?.stacktrace?.frames;
    return n ? wGy(n) : null;
  } catch {
    return of && so.error(`Cannot extract url for event ${Bet(t)}`), null;
  }
}
function CGy(t) {
  return t.exception?.values?.length ? !t.message && !t.exception.values.some(e => e.stacktrace || e.type && e.type !== "Error" || e.value) : !1;
}
var Mld,
  Dld,
  ipn,
  rpn,
  Nld = L({
    "eventFilters.js"() {
      "use strict";

      E(), QR(), sZ(), JC(), Zad(), Qge(), qje(), Mld = [/^Script error\.?$/, /^Javascript error: Script error\.? on line 0$/, /^ResizeObserver loop completed with undelivered notifications.$/, /^Cannot redefine property: googletag$/, /^Can't find variable: gmo$/, /^undefined is not an object \(evaluating 'a\.[A-Z]'\)$/, `can't redefine non-configurable property "solana"`, "vv().getRestrictions is not a function. (In 'vv().getRestrictions(1,a)', 'vv().getRestrictions' is undefined)", "Can't find variable: _AutofillCallbackHandler", /^Non-Error promise rejection captured with value: Object Not Found Matching Id:\d+, MethodName:simulateEvent, ParamCount:\d+$/, /^Java exception was raised during method invocation$/], Dld = "EventFilters", ipn = (t = {}) => {
        let e;
        return {
          name: Dld,
          setup(n) {
            const i = n.getOptions();
            e = Pld(t, i);
          },
          processEvent(n, i, r) {
            if (!e) {
              const s = r.getOptions();
              e = Pld(t, s);
            }
            return _Gy(n, e) ? null : n;
          }
        };
      }, rpn = (t = {}) => ({
        ...ipn(t),
        name: "InboundFilters"
      });
    }
  });
function M_r(t, e, n, i, r, s) {
  if (!r.exception?.values || !s || !Gje(s.originalException, Error)) return;
  const o = r.exception.values.length > 0 ? r.exception.values[r.exception.values.length - 1] : void 0;
  o && (r.exception.values = t2o(t, e, i, s.originalException, n, r.exception.values, o, 0));
}