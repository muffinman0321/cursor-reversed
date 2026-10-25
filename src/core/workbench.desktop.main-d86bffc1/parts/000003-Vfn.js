function Vfn(e, t = {}) {
  const n = new Map();
  let i = !1,
    r,
    s,
    o = NOc,
    a = !t.disableAutoFinish;
  const c = [],
    {
      idleTimeout: l = Cmt.idleTimeout,
      finalTimeout: u = Cmt.finalTimeout,
      childSpanTimeout: h = Cmt.childSpanTimeout,
      beforeSpanEnd: p,
      trimIdleSpanEndTimestamp: g = !0
    } = t,
    f = Gu();
  if (!f || !i$()) {
    const O = new Tfe(),
      F = {
        sample_rate: "0",
        sampled: "false",
        ...Yle(O)
      };
    return C_i(O, F), O;
  }
  const v = tv(),
    b = bM(),
    y = kOg(e);
  y.end = new Proxy(y.end, {
    apply(O, F, H) {
      if (p && p(y), F instanceof Tfe) return;
      const [B, ...G] = H,
        j = B || rR(),
        q = wKe(j),
        z = ymt(y).filter(te => te !== y),
        Y = nv(y);
      if (!z.length || !g) return L(q), Reflect.apply(O, F, [q, ...G]);
      const Z = f.getOptions().ignoreSpans,
        X = z?.reduce((te, ee) => {
          const ne = nv(ee);
          return !ne.timestamp || Z && k_i(ne, Z) ? te : te ? Math.max(te, ne.timestamp) : ne.timestamp;
        }, void 0),
        K = Y.start_timestamp,
        Q = Math.min(K ? K + u / 1e3 : 1 / 0, Math.max(K || -1 / 0, Math.min(q, X || 1 / 0)));
      return L(Q), Reflect.apply(O, F, [Q, ...G]);
    }
  });
  function w() {
    r && (clearTimeout(r), r = void 0);
  }
  function E() {
    s && (clearTimeout(s), s = void 0);
  }
  function x(O) {
    w(), r = setTimeout(() => {
      !i && n.size === 0 && a && (o = POc, y.end(O));
    }, l);
  }
  function A(O) {
    E(), r = setTimeout(() => {
      !i && a && (o = DOc, y.end(O));
    }, h);
  }
  function M(O) {
    w(), n.set(O, !0);
    const F = rR();
    A(F + h / 1e3);
  }
  function D(O) {
    if (n.has(O) && n.delete(O), n.size === 0) {
      const F = rR();
      x(F + l / 1e3), E();
    }
  }
  function L(O) {
    i = !0, n.clear(), c.forEach(q => q()), Cfe(v, b);
    const F = nv(y),
      {
        start_timestamp: H
      } = F;
    if (!H) return;
    F.data[$Re] || y.setAttribute($Re, o), Jr.log(`[Tracing] Idle span "${F.op}" finished`);
    const G = ymt(y).filter(q => q !== y);
    let j = 0;
    G.forEach(q => {
      q.isRecording() && (q.setStatus({
        code: A0,
        message: "cancelled"
      }), q.end(O), np && Jr.log("[Tracing] Cancelling span since span ended early", JSON.stringify(q, void 0, 2)));
      const z = nv(q),
        {
          timestamp: Y = 0,
          start_timestamp: Z = 0
        } = z,
        X = Z <= O,
        K = (u + l) / 1e3,
        Q = Y - Z <= K;
      if (np) {
        const te = JSON.stringify(q, void 0, 2);
        X ? Q || Jr.log("[Tracing] Discarding span since it finished after idle span final timeout", te) : Jr.log("[Tracing] Discarding span since it happened after idle span was finished", te);
      }
      (!Q || !X) && (rOg(y, q), j++);
    }), j > 0 && y.setAttribute("sentry.idle_span_discarded_spans", j);
  }
  return c.push(f.on("spanStart", O => {
    if (i || O === y || nv(O).timestamp || O instanceof $Ot && O.isStandaloneSpan()) return;
    ymt(y).includes(O) && M(O.spanContext().spanId);
  })), c.push(f.on("spanEnd", O => {
    i || D(O.spanContext().spanId);
  })), c.push(f.on("idleSpanEnableAutoFinish", O => {
    O === y && (a = !0, x(), n.size && A());
  })), t.disableAutoFinish || x(), setTimeout(() => {
    i || (y.setStatus({
      code: A0,
      message: "deadline_exceeded"
    }), o = LOc, y.end());
  }, u), y;
}
function kOg(e) {
  const t = xCe(e);
  return Cfe(tv(), t), np && Jr.log("[Tracing] Started span is an idle span"), t;
}
var Cmt,
  DOc,
  POc,
  LOc,
  NOc,
  wOg = W({
    "idleSpan.js"() {
      "use strict";

      I(), UT(), EE(), g6(), tw(), FOt(), QZr(), fmt(), xW(), Vle(), TKe(), E_i(), dQr(), NOt(), HOt(), Cmt = {
        idleTimeout: 1e3,
        finalTimeout: 3e4,
        childSpanTimeout: 15e3
      }, DOc = "heartbeatFailed", POc = "idleTimeout", LOc = "finalTimeout", NOc = "externalFinish";
    }
  }),
  AW = W({
    "index.js"() {
      "use strict";

      I(), sOg(), Ffn(), wOg(), dQr(), E_i(), NOt(), NOt(), HOt(), TKe(), TOc(), AOc(), aQr();
    }
  });
function U5e(e) {
  return new M_i(t => {
    t(e);
  });
}
function A_i(e) {
  return new M_i((t, n) => {
    n(e);
  });
}
var R_i,
  _Qr,
  bQr,
  M_i,
  qfn = W({
    "syncpromise.js"() {
      "use strict";

      I(), g5(), R_i = 0, _Qr = 1, bQr = 2, M_i = class S4a {
        constructor(t) {
          this._state = R_i, this._handlers = [], this._runExecutor(t);
        }
        then(t, n) {
          return new S4a((i, r) => {
            this._handlers.push([!1, s => {
              if (!t) i(s);else try {
                i(t(s));
              } catch (o) {
                r(o);
              }
            }, s => {
              if (!n) r(s);else try {
                i(n(s));
              } catch (o) {
                r(o);
              }
            }]), this._executeHandlers();
          });
        }
        catch(t) {
          return this.then(n => n, t);
        }
        finally(t) {
          return new S4a((n, i) => {
            let r, s;
            return this.then(o => {
              s = !1, r = o, t && t();
            }, o => {
              s = !0, r = o, t && t();
            }).then(() => {
              if (s) {
                i(r);
                return;
              }
              n(r);
            });
          });
        }
        _executeHandlers() {
          if (this._state === R_i) return;
          const t = this._handlers.slice();
          this._handlers = [], t.forEach(n => {
            n[0] || (this._state === _Qr && n[1](this._value), this._state === bQr && n[2](this._value), n[0] = !0);
          });
        }
        _runExecutor(t) {
          const n = (s, o) => {
              if (this._state === R_i) {
                if (gKe(o)) {
                  o.then(i, r);
                  return;
                }
                this._state = s, this._value = o, this._executeHandlers();
              }
            },
            i = s => {
              n(_Qr, s);
            },
            r = s => {
              n(bQr, s);
            };
          try {
            t(i, r);
          } catch (s) {
            r(s);
          }
        }
      };
    }
  });
function OOc(e, t, n, i = 0) {
  try {
    const r = yQr(t, n, e, i);
    return gKe(r) ? r : U5e(r);
  } catch (r) {
    return A_i(r);
  }
}
function yQr(e, t, n, i) {
  const r = n[i];
  if (!e || !r) return e;
  const s = r({
    ...e
  }, t);
  return np && s === null && Jr.log(`Event processor "${r.id || "?"}" dropped event`), gKe(s) ? s.then(o => yQr(o, t, n, i + 1)) : yQr(s, t, n, i + 1);
}
var FOc = W({
  "eventProcessors.js"() {
    "use strict";

    I(), EE(), tw(), g5(), qfn();
  }
});
function BOc(e, t) {
  const {
    fingerprint: n,
    span: i,
    breadcrumbs: r,
    sdkProcessingMetadata: s
  } = t;
  COg(e, t), i && IOg(e, i), xOg(e, n), TOg(e, r), EOg(e, s);
}
function $5e(e, t) {
  const {
    extra: n,
    tags: i,
    user: r,
    contexts: s,
    level: o,
    sdkProcessingMetadata: a,
    breadcrumbs: c,
    fingerprint: l,
    eventProcessors: u,
    attachments: h,
    propagationContext: p,
    transactionName: g,
    span: f
  } = t;
  D_i(e, "extra", n), D_i(e, "tags", i), D_i(e, "user", r), D_i(e, "contexts", s), e.sdkProcessingMetadata = Ifn(e.sdkProcessingMetadata, a, 2), o && (e.level = o), g && (e.transactionName = g), f && (e.span = f), c.length && (e.breadcrumbs = [...e.breadcrumbs, ...c]), l.length && (e.fingerprint = [...e.fingerprint, ...l]), u.length && (e.eventProcessors = [...e.eventProcessors, ...u]), h.length && (e.attachments = [...e.attachments, ...h]), e.propagationContext = {
    ...e.propagationContext,
    ...p
  };
}
function D_i(e, t, n) {
  e[t] = Ifn(e[t], n, 1);
}
function COg(e, t) {
  const {
    extra: n,
    tags: i,
    user: r,
    contexts: s,
    level: o,
    transactionName: a
  } = t;
  Object.keys(n).length && (e.extra = {
    ...n,
    ...e.extra
  }), Object.keys(i).length && (e.tags = {
    ...i,
    ...e.tags
  }), Object.keys(r).length && (e.user = {
    ...r,
    ...e.user
  }), Object.keys(s).length && (e.contexts = {
    ...s,
    ...e.contexts
  }), o && (e.level = o), a && e.type !== "transaction" && (e.transaction = a);
}
function TOg(e, t) {
  const n = [...(e.breadcrumbs || []), ...t];
  e.breadcrumbs = n.length ? n : void 0;
}
function EOg(e, t) {
  e.sdkProcessingMetadata = {
    ...e.sdkProcessingMetadata,
    ...t
  };
}
function IOg(e, t) {
  e.contexts = {
    trace: GZr(t),
    ...e.contexts
  }, e.sdkProcessingMetadata = {
    dynamicSamplingContext: Yle(t),
    ...e.sdkProcessingMetadata
  };
  const n = _M(t),
    i = nv(n).description;
  i && !e.transaction && e.type === "transaction" && (e.transaction = i);
}
function xOg(e, t) {
  e.fingerprint = e.fingerprint ? Array.isArray(e.fingerprint) ? e.fingerprint : [e.fingerprint] : [], t && (e.fingerprint = e.fingerprint.concat(t)), e.fingerprint.length || delete e.fingerprint;
}
var P_i = W({
  "applyScopeDataToEvent.js"() {
    "use strict";

    I(), TKe(), MZr(), xW();
  }
});
function SQr(e) {
  const t = Og._sentryDebugIds,
    n = Og._debugIds;
  if (!t && !n) return {};
  const i = t ? Object.keys(t) : [],
    r = n ? Object.keys(n) : [];
  if (EKe && i.length === UOc && r.length === $Oc) return EKe;
  UOc = i.length, $Oc = r.length, EKe = {}, Tmt || (Tmt = {});
  const s = (o, a) => {
    for (const c of o) {
      const l = a[c],
        u = Tmt?.[c];
      if (u && EKe && l) EKe[u[0]] = l, Tmt && (Tmt[c] = [u[0], l]);else if (l) {
        const h = e(c);
        for (let p = h.length - 1; p >= 0; p--) {
          const f = h[p]?.filename;
          if (f && EKe && Tmt) {
            EKe[f] = l, Tmt[c] = [f, l];
            break;
          }
        }
      }
    }
  };
  return t && s(i, t), n && s(r, n), EKe;
}
function kQr(e, t) {
  const n = SQr(e);
  if (!n) return [];
  const i = [];
  for (const r of t) r && n[r] && i.push({
    type: "sourcemap",
    code_file: r,
    debug_id: n[r]
  });
  return i;
}
var Tmt,
  UOc,
  $Oc,
  EKe,
  HOc = W({
    "debug-ids.js"() {
      "use strict";

      I(), M3();
    }
  });
function wQr(e, t, n, i, r, s) {
  const {
      normalizeDepth: o = 3,
      normalizeMaxBreadth: a = 1e3
    } = e,
    c = {
      ...t,
      event_id: t.event_id || n.event_id || gx(),
      timestamp: t.timestamp || URe()
    },
    l = n.integrations || e.integrations.map(b => b.name);
  AOg(c, e), DOg(c, l), r && r.emit("applyFrameMetadata", t), t.type === void 0 && ROg(c, e.stackParser);
  const u = LOg(i, n.captureContext);
  n.mechanism && IW(c, n.mechanism);
  const h = r ? r.getEventProcessors() : [],
    p = Dre().getScopeData();
  if (s) {
    const b = s.getScopeData();
    $5e(p, b);
  }
  if (u) {
    const b = u.getScopeData();
    $5e(p, b);
  }
  const g = [...(n.attachments || []), ...p.attachments];
  g.length && (n.attachments = g), BOc(c, p);
  const f = [...h, ...p.eventProcessors];
  return OOc(f, c, n).then(b => (b && MOg(b), typeof o == "number" && o > 0 ? POg(b, o, a) : b));
}
function AOg(e, t) {
  const {
    environment: n,
    release: i,
    dist: r,
    maxValueLength: s
  } = t;
  e.environment = e.environment || n || Smt, !e.release && i && (e.release = i), !e.dist && r && (e.dist = r);
  const o = e.request;
  o?.url && (o.url = s ? MOt(o.url, s) : o.url);
}
function ROg(e, t) {
  const n = SQr(t);
  e.exception?.values?.forEach(i => {
    i.stacktrace?.frames?.forEach(r => {
      r.filename && (r.debug_id = n[r.filename]);
    });
  });
}
function MOg(e) {
  const t = {};
  if (e.exception?.values?.forEach(i => {
    i.stacktrace?.frames?.forEach(r => {
      r.debug_id && (r.abs_path ? t[r.abs_path] = r.debug_id : r.filename && (t[r.filename] = r.debug_id), delete r.debug_id);
    });
  }), Object.keys(t).length === 0) return;
  e.debug_meta = e.debug_meta || {}, e.debug_meta.images = e.debug_meta.images || [];
  const n = e.debug_meta.images;
  Object.entries(t).forEach(([i, r]) => {
    n.push({
      type: "sourcemap",
      code_file: i,
      debug_id: r
    });
  });
}
function DOg(e, t) {
  t.length > 0 && (e.sdk = e.sdk || {}, e.sdk.integrations = [...(e.sdk.integrations || []), ...t]);
}
function POg(e, t, n) {
  if (!e) return null;
  const i = {
    ...e,
    ...(e.breadcrumbs && {
      breadcrumbs: e.breadcrumbs.map(r => ({
        ...r,
        ...(r.data && {
          data: gV(r.data, t, n)
        })
      }))
    }),
    ...(e.user && {
      user: gV(e.user, t, n)
    }),
    ...(e.contexts && {
      contexts: gV(e.contexts, t, n)
    }),
    ...(e.extra && {
      extra: gV(e.extra, t, n)
    })
  };
  return e.contexts?.trace && i.contexts && (i.contexts.trace = e.contexts.trace, e.contexts.trace.data && (i.contexts.trace.data = gV(e.contexts.trace.data, t, n))), e.spans && (i.spans = e.spans.map(r => ({
    ...r,
    ...(r.data && {
      data: gV(r.data, t, n)
    })
  }))), e.contexts?.flags && i.contexts && (i.contexts.flags = gV(e.contexts.flags, 3, n)), i;
}
function LOg(e, t) {
  if (!t) return e;
  const n = e ? e.clone() : new TCe();
  return n.update(t), n;
}
function NOg(e) {
  if (e) return OOg(e) ? {
    captureContext: e
  } : FOg(e) ? {
    captureContext: e
  } : e;
}
function OOg(e) {
  return e instanceof TCe || typeof e == "function";
}
function FOg(e) {
  return Object.keys(e).some(t => WOc.includes(t));
}
var WOc,
  CQr = W({
    "prepareEvent.js"() {
      "use strict";

      I(), w_i(), UT(), FOc(), xfn(), P_i(), HOc(), Mre(), kmt(), BRe(), Vle(), WOc = ["user", "level", "extra", "contexts", "tags", "fingerprint", "propagationContext"];
    }
  });
function Jm(e, t) {
  return tv().captureException(e, NOg(t));
}
function Efe(e, t) {
  const n = typeof t == "string" ? t : void 0,
    i = typeof t != "string" ? {
      captureContext: t
    } : void 0;
  return tv().captureMessage(e, n, i);
}
function Zle(e, t) {
  return tv().captureEvent(e, t);
}
function L_i(e, t) {
  fx().setContext(e, t);
}
function TQr(e) {
  fx().setExtras(e);
}
function EQr(e, t) {
  fx().setExtra(e, t);
}
function IQr(e) {
  fx().setTags(e);
}
function zfn(e, t) {
  fx().setTag(e, t);
}
function xQr(e) {
  fx().setUser(e);
}
function Kfn() {
  return fx().lastEventId();
}
function AQr(e, t) {
  const n = tv(),
    i = Gu();
  if (!i) np && Jr.warn("Cannot capture check-in. No client defined.");else if (!i.captureCheckIn) np && Jr.warn("Cannot capture check-in. Client does not support sending check-ins.");else return i.captureCheckIn(e, t, n);
  return gx();
}
function BOg(e, t, n) {
  const i = AQr({
      monitorSlug: e,
      status: "in_progress"
    }, n),
    r = rR();
  function s(o) {
    AQr({
      monitorSlug: e,
      status: o,
      checkInId: i,
      duration: rR() - r
    });
  }
  return LOt(() => {
    let o;
    try {
      o = t();
    } catch (a) {
      throw s("error"), a;
    }
    return gKe(o) ? o.then(a => (s("ok"), a), a => {
      throw s("error"), a;
    }) : (s("ok"), o);
  });
}
async function RQr(e) {
  const t = Gu();
  return t ? t.flush(e) : (np && Jr.warn("Cannot flush events. No client defined."), Promise.resolve(!1));
}
async function GOc(e) {
  const t = Gu();
  return t ? t.close(e) : (np && Jr.warn("Cannot flush events and disable SDK. No client defined."), Promise.resolve(!1));
}
function MQr() {
  return !!Gu();
}
function N_i() {
  const e = Gu();
  return e?.getOptions().enabled !== !1 && !!e?.getTransport();
}
function O_i(e) {
  fx().addEventProcessor(e);
}
function Emt(e) {
  const t = fx(),
    n = tv(),
    {
      userAgent: i
    } = Og.navigator || {},
    r = j2c({
      user: n.getUser() || t.getUser(),
      ...(i && {
        userAgent: i
      }),
      ...e
    }),
    s = t.getSession();
  return s?.status === "ok" && gmt(s, {
    status: "exited"
  }), Yfn(), t.setSession(r), r;
}
function Yfn() {
  const e = fx(),
    n = tv().getSession() || e.getSession();
  n && V2c(n), jOc(), e.setSession();
}
function jOc() {
  const e = fx(),
    t = Gu(),
    n = e.getSession();
  n && t && t.captureSession(n);
}
function Imt(e = !1) {
  if (e) {
    Yfn();
    return;
  }
  jOc();
}
var QJ = W({
  "exports.js"() {
    "use strict";

    I(), UT(), EE(), h_i(), tw(), g5(), Mre(), CQr(), Vle(), M3();
  }
});
function VOc(e) {
  const t = e.protocol ? `${e.protocol}:` : "",
    n = e.port ? `:${e.port}` : "";
  return `${t}//${e.host}${n}${e.path ? `/${e.path}` : ""}/api/`;
}
function UOg(e) {
  return `${VOc(e)}${e.projectId}/envelope/`;
}
function $Og(e, t) {
  const n = {
    sentry_version: qOc
  };
  return e.publicKey && (n.sentry_key = e.publicKey), t && (n.sentry_client = `${t.name}/${t.version}`), new URLSearchParams(n).toString();
}
function DQr(e, t, n) {
  return t || `${UOg(e)}?${$Og(e, n)}`;
}
function PQr(e, t) {
  const n = HZr(e);
  if (!n) return "";
  const i = `${VOc(n)}embed/error-page/`;
  let r = `dsn=${Kle(n)}`;
  for (const s in t) if (s !== "dsn" && s !== "onClose") if (s === "user") {
    const o = t.user;
    if (!o) continue;
    o.name && (r += `&name=${encodeURIComponent(o.name)}`), o.email && (r += `&email=${encodeURIComponent(o.email)}`);
  } else r += `&${encodeURIComponent(s)}=${encodeURIComponent(t[s])}`;
  return `${i}?${r}`;
}
var qOc,
  LQr = W({
    "api.js"() {
      "use strict";

      I(), ECe(), qOc = "7";
    }
  });
function HOg(e) {
  const t = {};
  return e.forEach(n => {
    const {
        name: i
      } = n,
      r = t[i];
    r && !r.isDefaultInstance && n.isDefaultInstance || (t[i] = n);
  }), Object.values(t);
}
function NQr(e) {
  const t = e.defaultIntegrations || [],
    n = e.integrations;
  t.forEach(r => {
    r.isDefaultInstance = !0;
  });
  let i;
  if (Array.isArray(n)) i = [...t, ...n];else if (typeof n == "function") {
    const r = n(t);
    i = Array.isArray(r) ? r : [r];
  } else i = t;
  return HOg(i);
}
function WOg(e, t) {
  const n = {};
  return t.forEach(i => {
    i && KOc(e, i, n);
  }), n;
}
function zOc(e, t) {
  for (const n of t) n?.afterAllSetup && n.afterAllSetup(e);
}
function KOc(e, t, n) {
  if (n[t.name]) {
    np && Jr.log(`Integration skipped because it was already installed: ${t.name}`);
    return;
  }
  if (n[t.name] = t, OQr.indexOf(t.name) === -1 && typeof t.setupOnce == "function" && (t.setupOnce(), OQr.push(t.name)), t.setup && typeof t.setup == "function" && t.setup(e), typeof t.preprocessEvent == "function") {
    const i = t.preprocessEvent.bind(t);
    e.on("preprocessEvent", (r, s) => i(r, s, e));
  }
  if (typeof t.processEvent == "function") {
    const i = t.processEvent.bind(t),
      r = Object.assign((s, o) => i(s, o, e), {
        id: t.name
      });
    e.addEventProcessor(r);
  }
  np && Jr.log(`Integration installed: ${t.name}`);
}
function xmt(e) {
  const t = Gu();
  if (!t) {
    np && Jr.warn(`Cannot add integration "${e.name}" because no SDK Client is available.`);
    return;
  }
  t.addIntegration(e);
}
function GOg(e) {
  return e;
}
var OQr,
  RW = W({
    "integration.js"() {
      "use strict";

      I(), UT(), EE(), tw(), OQr = [];
    }
  });
function FQr(e, t) {
  return t ? f5(t, () => {
    const n = bM(),
      i = n ? GZr(n) : DZr(t);
    return [n ? Yle(n) : T_i(e, t), i];
  }) : [void 0, void 0];
}
var BQr = W({
    "trace-info.js"() {
      "use strict";

      I(), UT(), TKe(), xW();
    }
  }),
  YOc,
  jOg = W({
    "constants.js"() {
      "use strict";

      I(), YOc = {
        trace: 1,
        debug: 5,
        info: 9,
        warn: 13,
        error: 17,
        fatal: 21
      };
    }
  });
function VOg(e) {
  return [{
    type: "log",
    item_count: e.length,
    content_type: "application/vnd.sentry.items.log+json"
  }, {
    items: e
  }];
}
function qOg(e, t, n, i) {
  const r = {};
  return t?.sdk && (r.sdk = {
    name: t.sdk.name,
    version: t.sdk.version
  }), n && i && (r.dsn = Kle(i)), ZJ(r, [VOg(e)]);
}
var zOg = W({
  "envelope.js"() {
    "use strict";

    I(), ECe(), Xle();
  }
});
function KOg(e) {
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
function GRe(e, t, n, i = !0) {
  n && (!e[t] || i) && (e[t] = n);
}
function XOc(e, t) {
  const n = UQr(),
    i = ZOc(e);
  i === void 0 ? n.set(e, [t]) : (n.set(e, [...i, t]), i.length >= QOc && Xfn(e, i));
}
function WOt(e, t = tv(), n = XOc) {
  const i = t?.getClient() ?? Gu();
  if (!i) {
    np && Jr.warn("No client available to capture log.");
    return;
  }
  const {
    release: r,
    environment: s,
    enableLogs: o = !1,
    beforeSendLog: a
  } = i.getOptions();
  if (!o) {
    np && Jr.warn("logging option not enabled, log will not be captured.");
    return;
  }
  const [, c] = FQr(i, t),
    l = {
      ...e.attributes
    },
    {
      user: {
        id: u,
        email: h,
        username: p
      }
    } = YOg(t);
  GRe(l, "user.id", u, !1), GRe(l, "user.email", h, !1), GRe(l, "user.name", p, !1), GRe(l, "sentry.release", r), GRe(l, "sentry.environment", s);
  const {
    name: g,
    version: f
  } = i.getSdkMetadata()?.sdk ?? {};
  GRe(l, "sentry.sdk.name", g), GRe(l, "sentry.sdk.version", f);
  const v = i.getIntegrationByName("Replay"),
    b = v?.getReplayId(!0);
  GRe(l, "sentry.replay_id", b), b && v?.getRecordingMode() === "buffer" && GRe(l, "sentry._internal.replay_is_buffering", !0);
  const y = e.message;
  if (mmt(y)) {
    const {
      __sentry_template_string__: F,
      __sentry_template_values__: H = []
    } = y;
    H?.length && (l["sentry.message.template"] = F), H.forEach((B, G) => {
      l[`sentry.message.parameter.${G}`] = B;
    });
  }
  const w = DOt(t);
  GRe(l, "sentry.trace.parent_span_id", w?.spanContext().spanId);
  const E = {
    ...e,
    attributes: l
  };
  i.emit("beforeCaptureLog", E);
  const x = a ? ORe(() => a(E)) : E;
  if (!x) {
    i.recordDroppedEvent("before_send", "log_item", 1), np && Jr.warn("beforeSendLog returned null, log will not be captured.");
    return;
  }
  const {
      level: A,
      message: M,
      attributes: D = {},
      severityNumber: L
    } = x,
    O = {
      timestamp: rR(),
      level: A,
      body: M,
      trace_id: c?.trace_id,
      severity_number: L ?? YOc[A],
      attributes: Object.keys(D).reduce((F, H) => (F[H] = KOg(D[H]), F), {})
    };
  n(i, O), i.emit("afterCaptureLog", x);
}
function Xfn(e, t) {
  const n = t ?? ZOc(e) ?? [];
  if (n.length === 0) return;
  const i = e.getOptions(),
    r = qOg(n, i._metadata, i.tunnel, e.getDsn());
  UQr().set(e, []), e.emit("flushLogs"), e.sendEnvelope(r);
}
function ZOc(e) {
  return UQr().get(e);
}
function YOg(e) {
  const t = Dre().getScopeData();
  return $5e(t, fx().getScopeData()), $5e(t, e.getScopeData()), t;
}
function UQr() {
  return dmt("clientToLogBufferMap", () => new WeakMap());
}
var QOc,
  Zfn = W({
    "internal.js"() {
      "use strict";

      I(), wfe(), UT(), EE(), P_i(), tw(), g5(), fmt(), Vle(), BQr(), jOg(), zOg(), QOc = 100;
    }
  });
function XOg(e) {
  return [{
    type: "trace_metric",
    item_count: e.length,
    content_type: "application/vnd.sentry.items.trace-metric+json"
  }, {
    items: e
  }];
}
function ZOg(e, t, n, i) {
  const r = {};
  return t?.sdk && (r.sdk = {
    name: t.sdk.name,
    version: t.sdk.version
  }), n && i && (r.dsn = Kle(i)), ZJ(r, [XOg(e)]);
}
var QOg = W({
  "envelope.js"() {
    "use strict";

    I(), ECe(), Xle();
  }
});
function JOg(e) {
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
function H5e(e, t, n, i = !0) {
  n && (i || !(t in e)) && (e[t] = n);
}
function JOc(e, t) {
  const n = $Qr(),
    i = tFc(e);
  i === void 0 ? n.set(e, [t]) : (n.set(e, [...i, t]), i.length >= nFc && Qfn(e, i));
}
function eFg(e, t, n) {
  const {
      release: i,
      environment: r
    } = t.getOptions(),
    s = {
      ...e.attributes
    },
    {
      user: {
        id: o,
        email: a,
        username: c
      }
    } = nFg(n);
  H5e(s, "user.id", o, !1), H5e(s, "user.email", a, !1), H5e(s, "user.name", c, !1), H5e(s, "sentry.release", i), H5e(s, "sentry.environment", r);
  const {
    name: l,
    version: u
  } = t.getSdkMetadata()?.sdk ?? {};
  H5e(s, "sentry.sdk.name", l), H5e(s, "sentry.sdk.version", u);
  const h = t.getIntegrationByName("Replay"),
    p = h?.getReplayId(!0);
  return H5e(s, "sentry.replay_id", p), p && h?.getRecordingMode() === "buffer" && H5e(s, "sentry._internal.replay_is_buffering", !0), {
    ...e,
    attributes: s
  };
}
function tFg(e, t, n) {
  const i = {};
  for (const c in e.attributes) e.attributes[c] !== void 0 && (i[c] = JOg(e.attributes[c]));
  const [, r] = FQr(t, n),
    s = DOt(n),
    o = s ? s.spanContext().traceId : r?.trace_id,
    a = s ? s.spanContext().spanId : void 0;
  return {
    timestamp: rR(),
    trace_id: o ?? "",
    span_id: a,
    name: e.name,
    type: e.type,
    unit: e.unit,
    value: e.value,
    attributes: i
  };
}
function eFc(e, t) {
  const n = t?.scope ?? tv(),
    i = t?.captureSerializedMetric ?? JOc,
    r = n?.getClient() ?? Gu();
  if (!r) {
    np && Jr.warn("No client available to capture metric.");
    return;
  }
  const {
    _experiments: s,
    enableMetrics: o,
    beforeSendMetric: a
  } = r.getOptions();
  if (!(o ?? s?.enableMetrics ?? !0)) {
    np && Jr.warn("metrics option not enabled, metric will not be captured.");
    return;
  }
  const l = eFg(e, r, n),
    u = a || s?.beforeSendMetric,
    h = u ? u(l) : l;
  if (!h) {
    np && Jr.log("`beforeSendMetric` returned `null`, will not send metric.");
    return;
  }
  const p = tFg(h, r, n);
  np && Jr.log("[Metric]", p), i(r, p), r.emit("afterCaptureMetric", l);
}
function Qfn(e, t) {
  const n = t ?? tFc(e) ?? [];
  if (n.length === 0) return;
  const i = e.getOptions(),
    r = ZOg(n, i._metadata, i.tunnel, e.getDsn());
  $Qr().set(e, []), e.emit("flushMetrics"), e.sendEnvelope(r);
}
function tFc(e) {
  return $Qr().get(e);
}
function nFg(e) {
  const t = Dre().getScopeData();
  return $5e(t, fx().getScopeData()), $5e(t, e.getScopeData()), t;
}
function $Qr() {
  return dmt("clientToMetricBufferMap", () => new WeakMap());
}
var nFc,
  HQr = W({
    "internal.js"() {
      "use strict";

      I(), wfe(), UT(), EE(), P_i(), tw(), fmt(), Vle(), BQr(), QOg(), nFc = 1e3;
    }
  });
function iFc(e, t, n) {
  const i = [{
    type: "client_report"
  }, {
    timestamp: n || URe(),
    discarded_events: e
  }];
  return ZJ(t ? {
    dsn: t
  } : {}, [i]);
}
var rFc = W({
  "clientreport.js"() {
    "use strict";

    I(), Xle(), Vle();
  }
});
function sFc(e) {
  const t = [];
  e.message && t.push(e.message);
  try {
    const n = e.exception.values[e.exception.values.length - 1];
    n?.value && (t.push(n.value), n.type && t.push(`${n.type}: ${n.value}`));
  } catch {}
  return t;
}
var oFc = W({
  "eventUtils.js"() {
    "use strict";

    I();
  }
});
function iFg(e) {
  const {
    trace_id: t,
    parent_span_id: n,
    span_id: i,
    status: r,
    origin: s,
    data: o,
    op: a
  } = e.contexts?.trace ?? {};
  return {
    data: o ?? {},
    description: e.transaction,
    op: a,
    parent_span_id: n,
    span_id: i ?? "",
    start_timestamp: e.start_timestamp ?? 0,
    status: r,
    timestamp: e.timestamp,
    trace_id: t ?? "",
    origin: s,
    profile_id: o?.[Dfn],
    exclusive_time: o?.[SKe],
    measurements: e.measurements,
    is_segment: !0
  };
}
function rFg(e) {
  return {
    type: "transaction",
    timestamp: e.timestamp,
    start_timestamp: e.start_timestamp,
    transaction: e.description,
    contexts: {
      trace: {
        trace_id: e.trace_id,
        span_id: e.span_id,
        parent_span_id: e.parent_span_id,
        op: e.op,
        status: e.status,
        origin: e.origin,
        data: {
          ...e.data,
          ...(e.profile_id && {
            [Dfn]: e.profile_id
          }),
          ...(e.exclusive_time && {
            [SKe]: e.exclusive_time
          })
        }
      }
    },
    measurements: e.measurements
  };
}
var sFg = W({
  "transactionEvent.js"() {
    "use strict";

    I(), g6();
  }
});
function F_i(e) {
  return {
    message: e,
    [qQr]: !0
  };
}
function WQr(e) {
  return {
    message: e,
    [zQr]: !0
  };
}
function aFc(e) {
  return !!e && typeof e == "object" && qQr in e;
}
function cFc(e) {
  return !!e && typeof e == "object" && zQr in e;
}
function lFc(e, t, n, i, r) {
  let s = 0,
    o;
  e.on(n, () => {
    s = 0, clearTimeout(o);
  }), e.on(t, a => {
    s += i(a), s >= 8e5 ? r(e) : (clearTimeout(o), o = setTimeout(() => {
      r(e);
    }, pFc));
  }), e.on("flush", () => {
    r(e);
  });
}
function oFg(e, t) {
  const n = `${t} must return \`null\` or a valid event.`;
  if (gKe(e)) return e.then(i => {
    if (!aY(i) && i !== null) throw F_i(n);
    return i;
  }, i => {
    throw F_i(`${t} rejected with ${i}`);
  });
  if (!aY(e) && e !== null) throw F_i(n);
  return e;
}
function aFg(e, t, n, i) {
  const {
    beforeSend: r,
    beforeSendTransaction: s,
    beforeSendSpan: o,
    ignoreSpans: a
  } = t;
  let c = n;
  if (GQr(c) && r) return r(c, i);
  if (uFc(c)) {
    if (o || a) {
      const l = iFg(c);
      if (a?.length && k_i(l, a)) return null;
      if (o) {
        const u = o(l);
        u ? c = Ifn(n, rFg(u)) : zZr();
      }
      if (c.spans) {
        const u = [],
          h = c.spans;
        for (const g of h) {
          if (a?.length && k_i(g, a)) {
            oOg(h, g);
            continue;
          }
          if (o) {
            const f = o(g);
            f ? u.push(f) : (zZr(), u.push(g));
          } else u.push(g);
        }
        const p = c.spans.length - u.length;
        p && e.recordDroppedEvent("before_send", "span", p), c.spans = u;
      }
    }
    if (s) {
      if (c.spans) {
        const l = c.spans.length;
        c.sdkProcessingMetadata = {
          ...n.sdkProcessingMetadata,
          spanCountBeforeProcessing: l
        };
      }
      return s(c, i);
    }
  }
  return c;
}
function GQr(e) {
  return e.type === void 0;
}
function uFc(e) {
  return e.type === "transaction";
}
function cFg(e) {
  let t = 0;
  return e.name && (t += e.name.length * 2), t += 8, t + dFc(e.attributes);
}
function lFg(e) {
  let t = 0;
  return e.message && (t += e.message.length * 2), t + dFc(e.attributes);
}
function dFc(e) {
  if (!e) return 0;
  let t = 0;
  return Object.values(e).forEach(n => {
    Array.isArray(n) ? t += n.length * hFc(n[0]) : Gle(n) ? t += hFc(n) : t += 100;
  }), t;
}
function hFc(e) {
  return typeof e == "string" ? e.length * 2 : typeof e == "number" ? 8 : typeof e == "boolean" ? 4 : 0;
}