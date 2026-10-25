var jQr,
  VQr,
  qQr,
  zQr,
  pFc,
  Jfn,
  mFc = W({
    "client.js"() {
      "use strict";

      I(), LQr(), w_i(), UT(), EE(), oQr(), RW(), Zfn(), HQr(), h_i(), TKe(), rFc(), tw(), ECe(), Xle(), oFc(), g5(), MZr(), Mre(), Ufn(), CQr(), QZr(), xW(), qfn(), sFg(), jQr = "Not capturing exception because it's already been captured.", VQr = "Discarded session because of missing or non-string release", qQr = Symbol.for("SentryInternalError"), zQr = Symbol.for("SentryDoNotSendEventError"), pFc = 5e3, Jfn = class {
        constructor(e) {
          if (this._options = e, this._integrations = {}, this._numProcessing = 0, this._outcomes = {}, this._hooks = {}, this._eventProcessors = [], e.dsn ? this._dsn = HZr(e.dsn) : np && Jr.warn("No DSN provided, client will not send events."), this._dsn) {
            const n = DQr(this._dsn, e.tunnel, e._metadata ? e._metadata.sdk : void 0);
            this._transport = e.transport({
              tunnel: this._options.tunnel,
              recordDroppedEvent: this.recordDroppedEvent.bind(this),
              ...e.transportOptions,
              url: n
            });
          }
          this._options.enableLogs && lFc(this, "afterCaptureLog", "flushLogs", lFg, Xfn), (this._options.enableMetrics ?? this._options._experiments?.enableMetrics ?? !0) && lFc(this, "afterCaptureMetric", "flushMetrics", cFg, Qfn);
        }
        captureException(e, t, n) {
          const i = gx();
          if (IZr(e)) return np && Jr.log(jQr), i;
          const r = {
            event_id: i,
            ...t
          };
          return this._process(this.eventFromException(e, r).then(s => this._captureEvent(s, r, n))), r.event_id;
        }
        captureMessage(e, t, n, i) {
          const r = {
              event_id: gx(),
              ...n
            },
            s = mmt(e) ? e : String(e),
            o = Gle(e) ? this.eventFromMessage(s, t, r) : this.eventFromException(e, r);
          return this._process(o.then(a => this._captureEvent(a, r, i))), r.event_id;
        }
        captureEvent(e, t, n) {
          const i = gx();
          if (t?.originalException && IZr(t.originalException)) return np && Jr.log(jQr), i;
          const r = {
              event_id: i,
              ...t
            },
            s = e.sdkProcessingMetadata || {},
            o = s.capturedSpanScope,
            a = s.capturedSpanIsolationScope;
          return this._process(this._captureEvent(e, r, o || n, a)), r.event_id;
        }
        captureSession(e) {
          this.sendSession(e), gmt(e, {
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
        async flush(e) {
          const t = this._transport;
          if (!t) return !0;
          this.emit("flush");
          const n = await this._isClientDoneProcessing(e),
            i = await t.flush(e);
          return n && i;
        }
        async close(e) {
          const t = await this.flush(e);
          return this.getOptions().enabled = !1, this.emit("close"), t;
        }
        getEventProcessors() {
          return this._eventProcessors;
        }
        addEventProcessor(e) {
          this._eventProcessors.push(e);
        }
        init() {
          (this._isEnabled() || this._options.integrations.some(({
            name: e
          }) => e.startsWith("Spotlight"))) && this._setupIntegrations();
        }
        getIntegrationByName(e) {
          return this._integrations[e];
        }
        addIntegration(e) {
          const t = this._integrations[e.name];
          KOc(this, e, this._integrations), t || zOc(this, [e]);
        }
        sendEvent(e, t = {}) {
          this.emit("beforeSendEvent", e, t);
          let n = SOc(e, this._dsn, this._options._metadata, this._options.tunnel);
          for (const i of t.attachments || []) n = fOc(n, _Oc(i));
          this.sendEnvelope(n).then(i => this.emit("afterSendEvent", e, i));
        }
        sendSession(e) {
          const {
            release: t,
            environment: n = Smt
          } = this._options;
          if ("aggregates" in e) {
            const r = e.attrs || {};
            if (!r.release && !t) {
              np && Jr.warn(VQr);
              return;
            }
            r.release = r.release || t, r.environment = r.environment || n, e.attrs = r;
          } else {
            if (!e.release && !t) {
              np && Jr.warn(VQr);
              return;
            }
            e.release = e.release || t, e.environment = e.environment || n;
          }
          this.emit("beforeSendSession", e);
          const i = yOc(e, this._dsn, this._options._metadata, this._options.tunnel);
          this.sendEnvelope(i);
        }
        recordDroppedEvent(e, t, n = 1) {
          if (this._options.sendClientReports) {
            const i = `${e}:${t}`;
            np && Jr.log(`Recording outcome: "${i}"${n > 1 ? ` (${n} times)` : ""}`), this._outcomes[i] = (this._outcomes[i] || 0) + n;
          }
        }
        on(e, t) {
          const n = this._hooks[e] = this._hooks[e] || new Set(),
            i = (...r) => t(...r);
          return n.add(i), () => {
            n.delete(i);
          };
        }
        emit(e, ...t) {
          const n = this._hooks[e];
          n && n.forEach(i => i(...t));
        }
        async sendEnvelope(e) {
          if (this.emit("beforeEnvelope", e), this._isEnabled() && this._transport) try {
            return await this._transport.send(e);
          } catch (t) {
            return np && Jr.error("Error while sending envelope:", t), {};
          }
          return np && Jr.error("Transport disabled"), {};
        }
        _setupIntegrations() {
          const {
            integrations: e
          } = this._options;
          this._integrations = WOg(this, e), zOc(this, e);
        }
        _updateSessionFromEvent(e, t) {
          let n = t.level === "fatal",
            i = !1;
          const r = t.exception?.values;
          if (r) {
            i = !0, n = !1;
            for (const a of r) if (a.mechanism?.handled === !1) {
              n = !0;
              break;
            }
          }
          const s = e.status === "ok";
          (s && e.errors === 0 || s && n) && (gmt(e, {
            ...(n && {
              status: "crashed"
            }),
            errors: e.errors || Number(i || n)
          }), this.captureSession(e));
        }
        async _isClientDoneProcessing(e) {
          let t = 0;
          for (; !e || t < e;) {
            if (await new Promise(n => setTimeout(n, 1)), !this._numProcessing) return !0;
            t++;
          }
          return !1;
        }
        _isEnabled() {
          return this.getOptions().enabled !== !1 && this._transport !== void 0;
        }
        _prepareEvent(e, t, n, i) {
          const r = this.getOptions(),
            s = Object.keys(this._integrations);
          return !t.integrations && s?.length && (t.integrations = s), this.emit("preprocessEvent", e, t), e.type || i.setLastEventId(e.event_id || t.event_id), wQr(r, e, t, n, this, i).then(o => {
            if (o === null) return o;
            this.emit("postprocessEvent", o, t), o.contexts = {
              trace: DZr(n),
              ...o.contexts
            };
            const a = T_i(this, n);
            return o.sdkProcessingMetadata = {
              dynamicSamplingContext: a,
              ...o.sdkProcessingMetadata
            }, o;
          });
        }
        _captureEvent(e, t = {}, n = tv(), i = fx()) {
          return np && GQr(e) && Jr.log(`Captured error event \`${sFc(e)[0] || "<unknown>"}\``), this._processEvent(e, t, n, i).then(r => r.event_id, r => {
            np && (cFc(r) ? Jr.log(r.message) : aFc(r) ? Jr.warn(r.message) : Jr.warn(r));
          });
        }
        _processEvent(e, t, n, i) {
          const r = this.getOptions(),
            {
              sampleRate: s
            } = r,
            o = uFc(e),
            a = GQr(e),
            c = e.type || "error",
            l = `before send for type \`${c}\``,
            u = typeof s > "u" ? void 0 : kKe(s);
          if (a && typeof u == "number" && Math.random() > u) return this.recordDroppedEvent("sample_rate", "error"), A_i(WQr(`Discarding event because it's not included in the random sample (sampling rate = ${s})`));
          const h = c === "replay_event" ? "replay" : c;
          return this._prepareEvent(e, t, n, i).then(p => {
            if (p === null) throw this.recordDroppedEvent("event_processor", h), WQr("An event processor returned `null`, will not send event.");
            if (t.data && t.data.__sentry__ === !0) return p;
            const f = aFg(this, r, p, t);
            return oFg(f, l);
          }).then(p => {
            if (p === null) {
              if (this.recordDroppedEvent("before_send", h), o) {
                const b = 1 + (e.spans || []).length;
                this.recordDroppedEvent("before_send", "span", b);
              }
              throw WQr(`${l} returned \`null\`, will not send event.`);
            }
            const g = n.getSession() || i.getSession();
            if (a && g && this._updateSessionFromEvent(g, p), o) {
              const v = p.sdkProcessingMetadata?.spanCountBeforeProcessing || 0,
                b = p.spans ? p.spans.length : 0,
                y = v - b;
              y > 0 && this.recordDroppedEvent("before_send", "span", y);
            }
            const f = p.transaction_info;
            if (o && f && p.transaction !== e.transaction) {
              const v = "custom";
              p.transaction_info = {
                ...f,
                source: v
              };
            }
            return this.sendEvent(p, t), p;
          }).then(null, p => {
            throw cFc(p) || aFc(p) ? p : (this.captureException(p, {
              mechanism: {
                handled: !1,
                type: "internal"
              },
              data: {
                __sentry__: !0
              },
              originalException: p
            }), F_i(`Event processing pipeline threw an error, original event will not be sent. Details have been sent as a new event.
Reason: ${p}`));
          });
        }
        _process(e) {
          this._numProcessing++, e.then(t => (this._numProcessing--, t), t => (this._numProcessing--, t));
        }
        _clearOutcomes() {
          const e = this._outcomes;
          return this._outcomes = {}, Object.entries(e).map(([t, n]) => {
            const [i, r] = t.split(":");
            return {
              reason: i,
              category: r,
              quantity: n
            };
          });
        }
        _flushOutcomes() {
          np && Jr.log("Flushing outcomes...");
          const e = this._clearOutcomes();
          if (e.length === 0) {
            np && Jr.log("No outcomes to send");
            return;
          }
          if (!this._dsn) {
            np && Jr.log("No dsn provided, will not send outcomes");
            return;
          }
          np && Jr.log("Sending outcomes:", e);
          const t = iFc(e, this._options.tunnel && Kle(this._dsn));
          this.sendEnvelope(t);
        }
      };
    }
  });
function gFc(e, t, n, i, r) {
  const s = {
    sent_at: new Date().toISOString()
  };
  n?.sdk && (s.sdk = {
    name: n.sdk.name,
    version: n.sdk.version
  }), i && r && (s.dsn = Kle(r)), t && (s.trace = t);
  const o = uFg(e);
  return ZJ(s, [o]);
}
function uFg(e) {
  return [{
    type: "check_in"
  }, e];
}
var fFc = W({
  "checkin.js"() {
    "use strict";

    I(), ECe(), Xle();
  }
});
function dFg(e) {
  const t = e._metadata?.sdk,
    n = t?.name && t?.version ? `${t?.name}/${t?.version}` : void 0;
  e.transportOptions = {
    ...e.transportOptions,
    headers: {
      ...(n && {
        "user-agent": n
      }),
      ...e.transportOptions?.headers
    }
  };
}
var hFg = W({
  "userAgent.js"() {
    "use strict";

    I();
  }
});
function KQr(e, t) {
  return e(t.stack || "", 1);
}
function YQr(e, t) {
  const n = {
      type: t.name || t.constructor.name,
      value: t.message
    },
    i = KQr(e, t);
  return i.length && (n.stacktrace = {
    frames: i
  }), n;
}
function pFg(e) {
  for (const t in e) if (Object.prototype.hasOwnProperty.call(e, t)) {
    const n = e[t];
    if (n instanceof Error) return n;
  }
}
function mFg(e) {
  if ("name" in e && typeof e.name == "string") {
    let i = `'${e.name}' captured as exception`;
    return "message" in e && typeof e.message == "string" && (i += ` with message '${e.message}'`), i;
  } else if ("message" in e && typeof e.message == "string") return e.message;
  const t = u_i(e);
  if (AOt(e)) return `Event \`ErrorEvent\` captured as exception with message \`${e.message}\``;
  const n = gFg(e);
  return `${n && n !== "Object" ? `'${n}'` : "Object"} captured as exception with keys: ${t}`;
}
function gFg(e) {
  try {
    const t = Object.getPrototypeOf(e);
    return t ? t.constructor.name : void 0;
  } catch {}
}
function fFg(e, t, n, i) {
  if (CCe(n)) return [n, void 0];
  if (t.synthetic = !0, aY(n)) {
    const s = e?.getOptions().normalizeDepth,
      o = {
        __serialized__: Hfn(n, s)
      },
      a = pFg(n);
    if (a) return [a, o];
    const c = mFg(n),
      l = i?.syntheticException || new Error(c);
    return l.message = c, [l, o];
  }
  const r = i?.syntheticException || new Error(n);
  return r.message = `${n}`, [r, void 0];
}
function vFc(e, t, n, i) {
  const s = i?.data && i.data.mechanism || {
      handled: !0,
      type: "generic"
    },
    [o, a] = fFg(e, s, n, i),
    c = {
      exception: {
        values: [YQr(t, o)]
      }
    };
  return a && (c.extra = a), vKe(c, void 0, void 0), IW(c, s), {
    ...c,
    event_id: i?.event_id
  };
}
function _Fc(e, t, n = "info", i, r) {
  const s = {
    event_id: i?.event_id,
    level: n
  };
  if (r && i?.syntheticException) {
    const o = KQr(e, i.syntheticException);
    o.length && (s.exception = {
      values: [{
        value: t,
        stacktrace: {
          frames: o
        }
      }]
    }, IW(s, {
      synthetic: !0
    }));
  }
  if (mmt(t)) {
    const {
      __sentry_template_string__: o,
      __sentry_template_values__: a
    } = t;
    return s.logentry = {
      message: o,
      params: a
    }, s;
  }
  return s.message = t, s;
}
var XQr = W({
  "eventbuilder.js"() {
    "use strict";

    I(), g5(), Mre(), kmt(), pV();
  }
});
function bFc(e) {
  const t = fx().getScopeData().sdkProcessingMetadata.requestSession;
  if (t) {
    const n = e?.mechanism?.handled ?? !0;
    n && t.status !== "crashed" ? t.status = "errored" : n || (t.status = "crashed");
  }
}
var yFc,
  vFg = W({
    "server-runtime-client.js"() {
      "use strict";

      I(), fFc(), mFc(), UT(), EE(), AW(), hFg(), tw(), XQr(), Mre(), qfn(), BQr(), yFc = class extends Jfn {
        constructor(e) {
          $fn(), dFg(e), super(e);
        }
        eventFromException(e, t) {
          const n = vFc(this, this._options.stackParser, e, t);
          return n.level = "error", U5e(n);
        }
        eventFromMessage(e, t = "info", n) {
          return U5e(_Fc(this._options.stackParser, e, t, n, this._options.attachStacktrace));
        }
        captureException(e, t, n) {
          return bFc(t), super.captureException(e, t, n);
        }
        captureEvent(e, t, n) {
          return !e.type && e.exception?.values && e.exception.values.length > 0 && bFc(t), super.captureEvent(e, t, n);
        }
        captureCheckIn(e, t, n) {
          const i = "checkInId" in e && e.checkInId ? e.checkInId : gx();
          if (!this._isEnabled()) return np && Jr.warn("SDK not enabled, will not capture check-in."), i;
          const r = this.getOptions(),
            {
              release: s,
              environment: o,
              tunnel: a
            } = r,
            c = {
              check_in_id: i,
              monitor_slug: e.monitorSlug,
              status: e.status,
              release: s,
              environment: o
            };
          "duration" in e && (c.duration = e.duration), t && (c.monitor_config = {
            schedule: t.schedule,
            checkin_margin: t.checkinMargin,
            max_runtime: t.maxRuntime,
            timezone: t.timezone,
            failure_issue_threshold: t.failureIssueThreshold,
            recovery_threshold: t.recoveryThreshold
          });
          const [l, u] = FQr(this, n);
          u && (c.contexts = {
            trace: u
          });
          const h = gFc(c, l, this.getSdkMetadata(), a, this.getDsn());
          return np && Jr.log("Sending checkin:", e.monitorSlug, e.status), this.sendEnvelope(h), i;
        }
        _prepareEvent(e, t, n, i) {
          return this._options.platform && (e.platform = e.platform || this._options.platform), this._options.runtime && (e.contexts = {
            ...e.contexts,
            runtime: e.contexts?.runtime || this._options.runtime
          }), this._options.serverName && (e.server_name = e.server_name || this._options.serverName), super._prepareEvent(e, t, n, i);
        }
      };
    }
  });
function ZQr(e, t) {
  t.debug === !0 && (np ? Jr.enable() : ORe(() => {
    console.warn("[Sentry] Cannot initialize SDK with `debug` option using a non-debug bundle.");
  })), tv().update(t.initialScope);
  const i = new e(t);
  return B_i(i), i.init(), i;
}
function B_i(e) {
  tv().setClient(e);
}
var _Fg = W({
  "sdk.js"() {
    "use strict";

    I(), UT(), EE(), tw();
  }
});
function evn(e = 100) {
  const t = new Set();
  function n() {
    return t.size < e;
  }
  function i(o) {
    t.delete(o);
  }
  function r(o) {
    if (!n()) return A_i(U_i);
    const a = o();
    return t.add(a), a.then(() => i(a), () => i(a)), a;
  }
  function s(o) {
    if (!t.size) return U5e(!0);
    const a = Promise.allSettled(Array.from(t)).then(() => !0);
    if (!o) return a;
    const c = [a, new Promise(l => setTimeout(() => l(!1), o))];
    return Promise.race(c);
  }
  return {
    get $() {
      return Array.from(t);
    },
    add: r,
    drain: s
  };
}
var U_i,
  QQr = W({
    "promisebuffer.js"() {
      "use strict";

      I(), qfn(), U_i = Symbol.for("SentryBufferFullError");
    }
  });
function JQr(e, t = Date.now()) {
  const n = parseInt(`${e}`, 10);
  if (!isNaN(n)) return n * 1e3;
  const i = Date.parse(`${e}`);
  return isNaN(i) ? nJr : i - t;
}
function SFc(e, t) {
  return e[t] || e.all || 0;
}
function eJr(e, t, n = Date.now()) {
  return SFc(e, t) > n;
}
function tJr(e, {
  statusCode: t,
  headers: n
}, i = Date.now()) {
  const r = {
      ...e
    },
    s = n?.["x-sentry-rate-limits"],
    o = n?.["retry-after"];
  if (s) for (const a of s.trim().split(",")) {
    const [c, l,,, u] = a.split(":", 5),
      h = parseInt(c, 10),
      p = (isNaN(h) ? 60 : h) * 1e3;
    if (!l) r.all = i + p;else for (const g of l.split(";")) g === "metric_bucket" ? (!u || u.split(";").includes("custom")) && (r[g] = i + p) : r[g] = i + p;
  } else o ? r.all = i + JQr(o, i) : t === 429 && (r.all = i + 60 * 1e3);
  return r;
}
var nJr,
  iJr = W({
    "ratelimit.js"() {
      "use strict";

      I(), nJr = 60 * 1e3;
    }
  });
function GOt(e, t, n = evn(e.bufferSize || kFc)) {
  let i = {};
  const r = o => n.drain(o);
  function s(o) {
    const a = [];
    if (WRe(o, (h, p) => {
      const g = rQr(p);
      eJr(i, g) ? e.recordDroppedEvent("ratelimit_backoff", g) : a.push(h);
    }), a.length === 0) return Promise.resolve({});
    const c = ZJ(o[0], a),
      l = h => {
        WRe(c, (p, g) => {
          e.recordDroppedEvent(h, rQr(g));
        });
      },
      u = () => t({
        body: BOt(c)
      }).then(h => (h.statusCode !== void 0 && (h.statusCode < 200 || h.statusCode >= 300) && np && Jr.warn(`Sentry responded with status code ${h.statusCode} to sent event.`), i = tJr(i, h), h), h => {
        throw l("network_error"), np && Jr.error("Encountered error running transport request:", h), h;
      });
    return n.add(u).then(h => h, h => {
      if (h === U_i) return np && Jr.error("Skipped sending event because buffer is full."), l("queue_overflow"), Promise.resolve({});
      throw h;
    });
  }
  return {
    send: s,
    flush: r
  };
}
var kFc,
  bFg = W({
    "base.js"() {
      "use strict";

      I(), EE(), tw(), Xle(), QQr(), iJr(), kFc = 64;
    }
  });
function wFc(e) {
  function t(...n) {
    np && Jr.log("[Offline]:", ...n);
  }
  return n => {
    const i = e(n);
    if (!n.createStore) throw new Error("No `createStore` function was provided");
    const r = n.createStore(n);
    let s = H_i,
      o;
    function a(h, p, g) {
      return nQr(h, ["client_report"]) ? !1 : n.shouldStore ? n.shouldStore(h, p, g) : !0;
    }
    function c(h) {
      o && clearTimeout(o), o = setTimeout(async () => {
        o = void 0;
        const p = await r.shift();
        p && (t("Attempting to send previously queued event"), p[0].sent_at = new Date().toISOString(), u(p, !0).catch(g => {
          t("Failed to retry sending", g);
        }));
      }, h), typeof o != "number" && o.unref && o.unref();
    }
    function l() {
      o || (c(s), s = Math.min(s * 2, CFc));
    }
    async function u(h, p = !1) {
      if (!p && nQr(h, ["replay_event", "replay_recording"])) return await r.push(h), c($_i), {};
      try {
        if (n.shouldSend && (await n.shouldSend(h)) === !1) throw new Error("Envelope not sent because `shouldSend` callback returned false");
        const g = await i.send(h);
        let f = $_i;
        if (g) {
          if (g.headers?.["retry-after"]) f = JQr(g.headers["retry-after"]);else if (g.headers?.["x-sentry-rate-limits"]) f = 6e4;else if ((g.statusCode || 0) >= 400) return g;
        }
        return c(f), s = H_i, g;
      } catch (g) {
        if (await a(h, g, s)) return p ? await r.unshift(h) : await r.push(h), l(), t("Error sending. Event queued.", g), {};
        throw g;
      }
    }
    return n.flushAtStartup && l(), {
      send: u,
      flush: h => (h === void 0 && (s = H_i, c($_i)), i.flush(h))
    };
  };
}
var $_i,
  H_i,
  CFc,
  yFg = W({
    "offline.js"() {
      "use strict";

      I(), EE(), tw(), Xle(), iJr(), $_i = 100, H_i = 5e3, CFc = 36e5;
    }
  });
function TFc(e, t) {
  let n;
  return WRe(e, (i, r) => (t.includes(r) && (n = Array.isArray(i) ? i[1] : void 0), !!n)), n;
}
function SFg(e, t) {
  return n => {
    const i = e(n);
    return {
      ...i,
      send: async r => {
        const s = TFc(r, ["event", "transaction", "profile", "replay_event"]);
        return s && (s.release = t), i.send(r);
      }
    };
  };
}
function kFg(e, t) {
  return ZJ(t ? {
    ...e[0],
    dsn: t
  } : e[0], e[1]);
}
function EFc(e, t) {
  return n => {
    const i = e(n),
      r = new Map();
    function s(c, l) {
      const u = l ? `${c}:${l}` : c;
      let h = r.get(u);
      if (!h) {
        const p = $Zr(c);
        if (!p) return;
        const g = DQr(p, n.tunnel);
        h = l ? SFg(e, l)({
          ...n,
          url: g
        }) : e({
          ...n,
          url: g
        }), r.set(u, h);
      }
      return [c, h];
    }
    async function o(c) {
      function l(g) {
        const f = g?.length ? g : ["event"];
        return TFc(c, f);
      }
      const u = t({
          envelope: c,
          getEvent: l
        }).map(g => typeof g == "string" ? s(g, void 0) : s(g.dsn, g.release)).filter(g => !!g),
        h = u.length ? u : [["", i]];
      return (await Promise.all(h.map(([g, f]) => f.send(kFg(c, g)))))[0];
    }
    async function a(c) {
      const l = [...r.values(), i];
      return (await Promise.all(l.map(h => h.flush(c)))).every(h => h);
    }
    return {
      send: o,
      flush: a
    };
  };
}
var wFg = W({
  "multiplexed.js"() {
    "use strict";

    I(), LQr(), ECe(), Xle();
  }
});
function jOt(e) {
  return "isRelative" in e;
}
function VOt(e, t) {
  const n = e.indexOf("://") <= 0 && e.indexOf("//") !== 0,
    i = t ?? (n ? IFc : void 0);
  try {
    if ("canParse" in URL && !URL.canParse(e, i)) return;
    const r = new URL(e, i);
    return n ? {
      isRelative: n,
      pathname: r.pathname,
      search: r.search,
      hash: r.hash
    } : r;
  } catch {}
}
function rJr(e) {
  if (jOt(e)) return e.pathname;
  const t = new URL(e);
  return t.search = "", t.hash = "", ["80", "443"].includes(t.port) && (t.port = ""), t.password && (t.password = "%filtered%"), t.username && (t.username = "%filtered%"), t.toString();
}
function CFg(e, t, n, i) {
  const r = n?.method?.toUpperCase() ?? "GET",
    s = i || (e ? t === "client" ? rJr(e) : e.pathname : "/");
  return `${r} ${s}`;
}
function TFg(e, t, n, i, r) {
  const s = {
    [VC]: n,
    [JL]: "url"
  };
  return r && (s[t === "server" ? "http.route" : "url.template"] = r, s[JL] = "route"), i?.method && (s[Pfn] = i.method.toUpperCase()), e && (e.search && (s["url.query"] = e.search), e.hash && (s["url.fragment"] = e.hash), e.pathname && (s["url.path"] = e.pathname, e.pathname === "/" && (s[JL] = "route")), jOt(e) || (s[Lfn] = e.href, e.port && (s["url.port"] = e.port), e.protocol && (s["url.scheme"] = e.protocol), e.hostname && (s[t === "server" ? "server.address" : "url.domain"] = e.hostname))), [CFg(e, t, i, r), s];
}
function Pre(e) {
  if (!e) return {};
  const t = e.match(/^(([^:/?#]+):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?$/);
  if (!t) return {};
  const n = t[6] || "",
    i = t[8] || "";
  return {
    host: t[4],
    path: t[5],
    protocol: t[2],
    search: n,
    hash: i,
    relative: t[5] + n + i
  };
}
function tvn(e) {
  return e.split(/[?#]/, 1)[0];
}
function EFg(e) {
  const {
      protocol: t,
      host: n,
      path: i
    } = e,
    r = n?.replace(/^.*@/, "[filtered]:[filtered]@").replace(/(:80)$/, "").replace(/(:443)$/, "") || "";
  return `${t ? `${t}://` : ""}${r}${i}`;
}
var IFc,
  W_i = W({
    "url.js"() {
      "use strict";

      I(), g6(), IFc = "thismessage:/";
    }
  });
function G_i(e, t) {
  const n = t?.getDsn(),
    i = t?.getOptions().tunnel;
  return xFg(e, n) || IFg(e, i);
}
function IFg(e, t) {
  return t ? xFc(e) === xFc(t) : !1;
}
function xFg(e, t) {
  const n = VOt(e);
  return !n || jOt(n) ? !1 : t ? n.host.includes(t.host) && /(^|&|\?)sentry_key=/.test(n.search) : !1;
}
function xFc(e) {
  return e[e.length - 1] === "/" ? e.slice(0, -1) : e;
}
var AFg = W({
  "isSentryRequestUrl.js"() {
    "use strict";

    I(), W_i();
  }
});
function j_i(e, ...t) {
  const n = new String(String.raw(e, ...t));
  return n.__sentry_template_string__ = e.join("\0").replace(/%/g, "%%").replace(/\0/g, "%s"), n.__sentry_template_values__ = t, n;
}
var V_i,
  AFc = W({
    "parameterize.js"() {
      "use strict";

      I(), V_i = j_i;
    }
  });
function RFg(e) {
  e.user?.ip_address === void 0 && (e.user = {
    ...e.user,
    ip_address: "{{auto}}"
  });
}
function sJr(e) {
  "aggregates" in e ? e.attrs?.ip_address === void 0 && (e.attrs = {
    ...e.attrs,
    ip_address: "{{auto}}"
  }) : e.ipAddress === void 0 && (e.ipAddress = "{{auto}}");
}
var RFc = W({
  "ipAddress.js"() {
    "use strict";

    I();
  }
});
function oJr(e, t, n = [t], i = "npm") {
  const r = e._metadata || {};
  r.sdk || (r.sdk = {
    name: `sentry.javascript.${t}`,
    packages: n.map(s => ({
      name: `${i}:@sentry/${s}`,
      version: kCe
    })),
    version: kCe
  }), e._metadata = r;
}
var MFg = W({
  "sdkMetadata.js"() {
    "use strict";

    I(), dZr();
  }
});
function Amt(e = {}) {
  const t = e.client || Gu();
  if (!N_i() || !t) return {};
  const n = wCe(),
    i = bKe(n);
  if (i.getTraceData) return i.getTraceData(e);
  const r = e.scope || tv(),
    s = e.span || bM(),
    o = s ? b_i(s) : DFg(r),
    a = s ? Yle(s) : T_i(t, r),
    c = FZr(a);
  if (!v_i.test(o)) return Jr.warn("Invalid sentry-trace data. Cannot generate trace data"), {};
  const u = {
    "sentry-trace": o,
    baggage: c
  };
  if (e.propagateTraceparent) {
    const h = s ? tOg(s) : PFg(r);
    h && (u.traceparent = h);
  }
  return u;
}
function DFg(e) {
  const {
    traceId: t,
    sampled: n,
    propagationSpanId: i
  } = e.getPropagationContext();
  return WZr(t, i, n);
}
function PFg(e) {
  const {
    traceId: t,
    sampled: n,
    propagationSpanId: i
  } = e.getPropagationContext();
  return uOc(t, i, n);
}
var aJr = W({
  "traceData.js"() {
    "use strict";

    I(), Afn(), wfe(), UT(), QJ(), AW(), OOt(), tw(), xW(), __i();
  }
});
function LFg(e) {
  return Object.entries(e || Amt()).map(([t, n]) => `<meta name="${t}" content="${n}"/>`).join(`
`);
}
var NFg = W({
  "meta.js"() {
    "use strict";

    I(), aJr();
  }
});
function MFc(e, t, n) {
  let i, r, s;
  const o = n?.maxWait ? Math.max(n.maxWait, t) : 0,
    a = n?.setTimeoutImpl || setTimeout;
  function c() {
    return l(), i = e(), i;
  }
  function l() {
    r !== void 0 && clearTimeout(r), s !== void 0 && clearTimeout(s), r = s = void 0;
  }
  function u() {
    return r !== void 0 || s !== void 0 ? c() : i;
  }
  function h() {
    return r && clearTimeout(r), r = a(c, t), o && s === void 0 && (s = a(c, o)), i;
  }
  return h.cancel = l, h.flush = u, h;
}
var OFg = W({
  "debounce.js"() {
    "use strict";

    I();
  }
});
function DFc(e) {
  const t = {};
  try {
    e.forEach((n, i) => {
      typeof n == "string" && (t[i] = n);
    });
  } catch {}
  return t;
}
function PFc(e) {
  const t = Object.create(null);
  try {
    Object.entries(e).forEach(([n, i]) => {
      typeof i == "string" && (t[n] = i);
    });
  } catch {}
  return t;
}
function FFg(e) {
  const t = DFc(e.headers);
  return {
    method: e.method,
    url: e.url,
    query_string: cJr(e.url),
    headers: t
  };
}
function BFg(e) {
  const t = e.headers || {},
    i = (typeof t["x-forwarded-host"] == "string" ? t["x-forwarded-host"] : void 0) || (typeof t.host == "string" ? t.host : void 0),
    s = (typeof t["x-forwarded-proto"] == "string" ? t["x-forwarded-proto"] : void 0) || e.protocol || (e.socket?.encrypted ? "https" : "http"),
    o = e.url || "",
    a = UFg({
      url: o,
      host: i,
      protocol: s
    }),
    c = e.body || void 0,
    l = e.cookies;
  return {
    url: a,
    method: e.method,
    query_string: cJr(o),
    headers: PFc(t),
    cookies: l,
    data: c
  };
}
function UFg({
  url: e,
  protocol: t,
  host: n
}) {
  if (e?.startsWith("http")) return e;
  if (e && n) return `${t}://${n}${e}`;
}
function $Fg(e, t = !1) {
  const n = {};
  try {
    Object.entries(e).forEach(([i, r]) => {
      if (r !== void 0) {
        const s = i.toLowerCase();
        if (!t && LFc.some(a => s.includes(a))) return;
        const o = `http.request.header.${s.replace(/-/g, "_")}`;
        Array.isArray(r) ? n[o] = r.map(a => a != null ? String(a) : a).join(";") : typeof r == "string" && (n[o] = r);
      }
    });
  } catch {}
  return n;
}
function cJr(e) {
  if (e) try {
    const t = new URL(e, "http://s.io").search.slice(1);
    return t.length ? t : void 0;
  } catch {
    return;
  }
}
var LFc,
  HFg = W({
    "request.js"() {
      "use strict";

      I(), LFc = ["auth", "token", "secret", "cookie", "-user", "password", "key"];
    }
  });
function v5(e, t) {
  const n = Gu(),
    i = fx();
  if (!n) return;
  const {
    beforeBreadcrumb: r = null,
    maxBreadcrumbs: s = NFc
  } = n.getOptions();
  if (s <= 0) return;
  const a = {
      timestamp: URe(),
      ...e
    },
    c = r ? ORe(() => r(a, t)) : a;
  c !== null && (n.emit && n.emit("beforeAddBreadcrumb", c, t), i.addBreadcrumb(c, s));
}
var NFc,
  lJr = W({
    "breadcrumbs.js"() {
      "use strict";

      I(), UT(), tw(), Vle(), NFc = 100;
    }
  }),
  OFc,
  FFc,
  uJr,
  BFc,
  Rmt,
  WFg = W({
    "functiontostring.js"() {
      "use strict";

      I(), UT(), RW(), pV(), FFc = "FunctionToString", uJr = new WeakMap(), BFc = () => ({
        name: FFc,
        setupOnce() {
          OFc = Function.prototype.toString;
          try {
            Function.prototype.toString = function (...e) {
              const t = ROt(this),
                n = uJr.has(Gu()) && t !== void 0 ? t : this;
              return OFc.apply(n, e);
            };
          } catch {}
        },
        setup(e) {
          uJr.set(e, !0);
        }
      }), Rmt = BFc;
    }
  });
function UFc(e = {}, t = {}) {
  return {
    allowUrls: [...(e.allowUrls || []), ...(t.allowUrls || [])],
    denyUrls: [...(e.denyUrls || []), ...(t.denyUrls || [])],
    ignoreErrors: [...(e.ignoreErrors || []), ...(t.ignoreErrors || []), ...(e.disableErrorDefaults ? [] : $Fc)],
    ignoreTransactions: [...(e.ignoreTransactions || []), ...(t.ignoreTransactions || [])]
  };
}
function GFg(e, t) {
  if (e.type) {
    if (e.type === "transaction" && VFg(e, t.ignoreTransactions)) return np && Jr.warn(`Event dropped due to being matched by \`ignoreTransactions\` option.
Event: ${F5e(e)}`), !0;
  } else {
    if (jFg(e, t.ignoreErrors)) return np && Jr.warn(`Event dropped due to being matched by \`ignoreErrors\` option.
Event: ${F5e(e)}`), !0;
    if (YFg(e)) return np && Jr.warn(`Event dropped due to not having an error message, error type or stacktrace.
Event: ${F5e(e)}`), !0;
    if (qFg(e, t.denyUrls)) return np && Jr.warn(`Event dropped due to being matched by \`denyUrls\` option.
Event: ${F5e(e)}.
Url: ${q_i(e)}`), !0;
    if (!zFg(e, t.allowUrls)) return np && Jr.warn(`Event dropped due to not being matched by \`allowUrls\` option.
Event: ${F5e(e)}.
Url: ${q_i(e)}`), !0;
  }
  return !1;
}
function jFg(e, t) {
  return t?.length ? sFc(e).some(n => mV(n, t)) : !1;
}
function VFg(e, t) {
  if (!t?.length) return !1;
  const n = e.transaction;
  return n ? mV(n, t) : !1;
}
function qFg(e, t) {
  if (!t?.length) return !1;
  const n = q_i(e);
  return n ? mV(n, t) : !1;
}
function zFg(e, t) {
  if (!t?.length) return !0;
  const n = q_i(e);
  return n ? mV(n, t) : !0;
}
function KFg(e = []) {
  for (let t = e.length - 1; t >= 0; t--) {
    const n = e[t];
    if (n && n.filename !== "<anonymous>" && n.filename !== "[native code]") return n.filename || null;
  }
  return null;
}
function q_i(e) {
  try {
    const n = [...(e.exception?.values ?? [])].reverse().find(i => i.mechanism?.parent_id === void 0 && i.stacktrace?.frames?.length)?.stacktrace?.frames;
    return n ? KFg(n) : null;
  } catch {
    return np && Jr.error(`Cannot extract url for event ${F5e(e)}`), null;
  }
}
function YFg(e) {
  return e.exception?.values?.length ? !e.message && !e.exception.values.some(t => t.stacktrace || t.type && t.type !== "Error" || t.value) : !1;
}
var $Fc,
  HFc,
  qOt,
  zOt,
  WFc = W({
    "eventFilters.js"() {
      "use strict";

      I(), EE(), RW(), tw(), oFc(), Mre(), BRe(), $Fc = [/^Script error\.?$/, /^Javascript error: Script error\.? on line 0$/, /^ResizeObserver loop completed with undelivered notifications.$/, /^Cannot redefine property: googletag$/, /^Can't find variable: gmo$/, /^undefined is not an object \(evaluating 'a\.[A-Z]'\)$/, `can't redefine non-configurable property "solana"`, "vv().getRestrictions is not a function. (In 'vv().getRestrictions(1,a)', 'vv().getRestrictions' is undefined)", "Can't find variable: _AutofillCallbackHandler", /^Non-Error promise rejection captured with value: Object Not Found Matching Id:\d+, MethodName:simulateEvent, ParamCount:\d+$/, /^Java exception was raised during method invocation$/], HFc = "EventFilters", qOt = (e = {}) => {
        let t;
        return {
          name: HFc,
          setup(n) {
            const i = n.getOptions();
            t = UFc(e, i);
          },
          processEvent(n, i, r) {
            if (!t) {
              const s = r.getOptions();
              t = UFc(e, s);
            }
            return GFg(n, t) ? null : n;
          }
        };
      }, zOt = (e = {}) => ({
        ...qOt(e),
        name: "InboundFilters"
      });
    }
  });
function z_i(e, t, n, i, r, s) {
  if (!r.exception?.values || !s || !FRe(s.originalException, Error)) return;
  const o = r.exception.values.length > 0 ? r.exception.values[r.exception.values.length - 1] : void 0;
  o && (r.exception.values = dJr(e, t, i, s.originalException, n, r.exception.values, o, 0));
}