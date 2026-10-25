function SJn(t, e = {}) {
  const n = new Map();
  let i = !1,
    r,
    s,
    o = Iad,
    a = !e.disableAutoFinish;
  const l = [],
    {
      idleTimeout: c = y4t.idleTimeout,
      finalTimeout: u = y4t.finalTimeout,
      childSpanTimeout: d = y4t.childSpanTimeout,
      beforeSpanEnd: h,
      trimIdleSpanEndTimestamp: p = !0
    } = e,
    f = lh();
  if (!f || !dY()) {
    const P = new Zxe(),
      M = {
        sample_rate: "0",
        sampled: "false",
        ...yke(P)
      };
    return c_r(P, M), P;
  }
  const g = qb(),
    _ = HN(),
    b = QHy(t);
  b.end = new Proxy(b.end, {
    apply(P, M, N) {
      if (h && h(b), M instanceof Zxe) return;
      const [O, ...U] = N,
        j = O || R3(),
        $ = D_t(j),
        H = g4t(b).filter(Q => Q !== b),
        W = zb(b);
      if (!H.length || !p) return A($), Reflect.apply(P, M, [$, ...U]);
      const z = f.getOptions().ignoreSpans,
        K = H?.reduce((Q, X) => {
          const ee = zb(X);
          return !ee.timestamp || z && a_r(ee, z) ? Q : Q ? Math.max(Q, ee.timestamp) : ee.timestamp;
        }, void 0),
        G = W.start_timestamp,
        Y = Math.min(G ? G + u / 1e3 : 1 / 0, Math.max(G || -1 / 0, Math.min($, K || 1 / 0)));
      return A(Y), Reflect.apply(P, M, [Y, ...U]);
    }
  });
  function y() {
    r && (clearTimeout(r), r = void 0);
  }
  function S() {
    s && (clearTimeout(s), s = void 0);
  }
  function k(P) {
    y(), r = setTimeout(() => {
      !i && n.size === 0 && a && (o = Tad, b.end(P));
    }, c);
  }
  function w(P) {
    S(), r = setTimeout(() => {
      !i && a && (o = Cad, b.end(P));
    }, d);
  }
  function T(P) {
    y(), n.set(P, !0);
    const M = R3();
    w(M + d / 1e3);
  }
  function I(P) {
    if (n.has(P) && n.delete(P), n.size === 0) {
      const M = R3();
      k(M + c / 1e3), S();
    }
  }
  function A(P) {
    i = !0, n.clear(), l.forEach($ => $()), Qxe(g, _);
    const M = zb(b),
      {
        start_timestamp: N
      } = M;
    if (!N) return;
    M.data[Vje] || b.setAttribute(Vje, o), so.log(`[Tracing] Idle span "${M.op}" finished`);
    const U = g4t(b).filter($ => $ !== b);
    let j = 0;
    U.forEach($ => {
      $.isRecording() && ($.setStatus({
        code: DI,
        message: "cancelled"
      }), $.end(P), of && so.log("[Tracing] Cancelling span since span ended early", JSON.stringify($, void 0, 2)));
      const H = zb($),
        {
          timestamp: W = 0,
          start_timestamp: z = 0
        } = H,
        K = z <= P,
        G = (u + c) / 1e3,
        Y = W - z <= G;
      if (of) {
        const Q = JSON.stringify($, void 0, 2);
        K ? Y || so.log("[Tracing] Discarding span since it finished after idle span final timeout", Q) : so.log("[Tracing] Discarding span since it happened after idle span was finished", Q);
      }
      (!Y || !K) && (DHy(b, $), j++);
    }), j > 0 && b.setAttribute("sentry.idle_span_discarded_spans", j);
  }
  return l.push(f.on("spanStart", P => {
    if (i || P === b || zb(P).timestamp || P instanceof Qhn && P.isStandaloneSpan()) return;
    g4t(b).includes(P) && T(P.spanContext().spanId);
  })), l.push(f.on("spanEnd", P => {
    i || I(P.spanContext().spanId);
  })), l.push(f.on("idleSpanEnableAutoFinish", P => {
    P === b && (a = !0, k(), n.size && w());
  })), e.disableAutoFinish || k(), setTimeout(() => {
    i || (b.setStatus({
      code: DI,
      message: "deadline_exceeded"
    }), o = Ead, b.end());
  }, u), b;
}
function QHy(t) {
  const e = POe(t);
  return Qxe(qb(), e), of && so.log("[Tracing] Started span is an idle span"), e;
}
var y4t,
  Cad,
  Tad,
  Ead,
  Iad,
  ZHy = L({
    "idleSpan.js"() {
      "use strict";

      E(), nR(), QR(), rW(), JC(), Khn(), HAo(), h4t(), iZ(), gke(), L_t(), d_r(), tRo(), zhn(), Zhn(), y4t = {
        idleTimeout: 1e3,
        finalTimeout: 3e4,
        childSpanTimeout: 15e3
      }, Cad = "heartbeatFailed", Tad = "idleTimeout", Ead = "finalTimeout", Iad = "externalFinish";
    }
  }),
  rZ = L({
    "index.js"() {
      "use strict";

      E(), NHy(), pJn(), ZHy(), tRo(), d_r(), zhn(), zhn(), Zhn(), L_t(), vad(), Sad(), QAo();
    }
  });
function jet(t) {
  return new g_r(e => {
    e(t);
  });
}
function m_r(t) {
  return new g_r((e, n) => {
    n(t);
  });
}
var f_r,
  lRo,
  cRo,
  g_r,
  kJn = L({
    "syncpromise.js"() {
      "use strict";

      E(), Cj(), f_r = 0, lRo = 1, cRo = 2, g_r = class agu {
        constructor(e) {
          this._state = f_r, this._handlers = [], this._runExecutor(e);
        }
        then(e, n) {
          return new agu((i, r) => {
            this._handlers.push([!1, s => {
              if (!e) i(s);else try {
                i(e(s));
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
        catch(e) {
          return this.then(n => n, e);
        }
        finally(e) {
          return new agu((n, i) => {
            let r, s;
            return this.then(o => {
              s = !1, r = o, e && e();
            }, o => {
              s = !0, r = o, e && e();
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
          if (this._state === f_r) return;
          const e = this._handlers.slice();
          this._handlers = [], e.forEach(n => {
            n[0] || (this._state === lRo && n[1](this._value), this._state === cRo && n[2](this._value), n[0] = !0);
          });
        }
        _runExecutor(e) {
          const n = (s, o) => {
              if (this._state === f_r) {
                if (T_t(o)) {
                  o.then(i, r);
                  return;
                }
                this._state = s, this._value = o, this._executeHandlers();
              }
            },
            i = s => {
              n(lRo, s);
            },
            r = s => {
              n(cRo, s);
            };
          try {
            e(i, r);
          } catch (s) {
            r(s);
          }
        }
      };
    }
  });
function xad(t, e, n, i = 0) {
  try {
    const r = uRo(e, n, t, i);
    return T_t(r) ? r : jet(r);
  } catch (r) {
    return m_r(r);
  }
}
function uRo(t, e, n, i) {
  const r = n[i];
  if (!t || !r) return t;
  const s = r({
    ...t
  }, e);
  return of && s === null && so.log(`Event processor "${r.id || "?"}" dropped event`), T_t(s) ? s.then(o => uRo(o, e, n, i + 1)) : uRo(s, e, n, i + 1);
}
var Aad = L({
  "eventProcessors.js"() {
    "use strict";

    E(), QR(), JC(), Cj(), kJn();
  }
});
function Rad(t, e) {
  const {
    fingerprint: n,
    span: i,
    breadcrumbs: r,
    sdkProcessingMetadata: s
  } = e;
  JHy(t, e), i && nWy(t, i), iWy(t, n), eWy(t, r), tWy(t, s);
}
function $et(t, e) {
  const {
    extra: n,
    tags: i,
    user: r,
    contexts: s,
    level: o,
    sdkProcessingMetadata: a,
    breadcrumbs: l,
    fingerprint: c,
    eventProcessors: u,
    attachments: d,
    propagationContext: h,
    transactionName: p,
    span: f
  } = e;
  v_r(t, "extra", n), v_r(t, "tags", i), v_r(t, "user", r), v_r(t, "contexts", s), t.sdkProcessingMetadata = iJn(t.sdkProcessingMetadata, a, 2), o && (t.level = o), p && (t.transactionName = p), f && (t.span = f), l.length && (t.breadcrumbs = [...t.breadcrumbs, ...l]), c.length && (t.fingerprint = [...t.fingerprint, ...c]), u.length && (t.eventProcessors = [...t.eventProcessors, ...u]), d.length && (t.attachments = [...t.attachments, ...d]), t.propagationContext = {
    ...t.propagationContext,
    ...h
  };
}
function v_r(t, e, n) {
  t[e] = iJn(t[e], n, 1);
}
function JHy(t, e) {
  const {
    extra: n,
    tags: i,
    user: r,
    contexts: s,
    level: o,
    transactionName: a
  } = e;
  Object.keys(n).length && (t.extra = {
    ...n,
    ...t.extra
  }), Object.keys(i).length && (t.tags = {
    ...i,
    ...t.tags
  }), Object.keys(r).length && (t.user = {
    ...r,
    ...t.user
  }), Object.keys(s).length && (t.contexts = {
    ...s,
    ...t.contexts
  }), o && (t.level = o), a && t.type !== "transaction" && (t.transaction = a);
}
function eWy(t, e) {
  const n = [...(t.breadcrumbs || []), ...e];
  t.breadcrumbs = n.length ? n : void 0;
}
function tWy(t, e) {
  t.sdkProcessingMetadata = {
    ...t.sdkProcessingMetadata,
    ...e
  };
}
function nWy(t, e) {
  t.contexts = {
    trace: DAo(e),
    ...t.contexts
  }, t.sdkProcessingMetadata = {
    dynamicSamplingContext: yke(e),
    ...t.sdkProcessingMetadata
  };
  const n = $N(e),
    i = zb(n).description;
  i && !t.transaction && t.type === "transaction" && (t.transaction = i);
}
function iWy(t, e) {
  t.fingerprint = t.fingerprint ? Array.isArray(t.fingerprint) ? t.fingerprint : [t.fingerprint] : [], e && (t.fingerprint = t.fingerprint.concat(e)), t.fingerprint.length || delete t.fingerprint;
}
var __r = L({
  "applyScopeDataToEvent.js"() {
    "use strict";

    E(), L_t(), SAo(), iZ();
  }
});
function dRo(t) {
  const e = t_._sentryDebugIds,
    n = t_._debugIds;
  if (!e && !n) return {};
  const i = e ? Object.keys(e) : [],
    r = n ? Object.keys(n) : [];
  if (O_t && i.length === Pad && r.length === Mad) return O_t;
  Pad = i.length, Mad = r.length, O_t = {}, S4t || (S4t = {});
  const s = (o, a) => {
    for (const l of o) {
      const c = a[l],
        u = S4t?.[l];
      if (u && O_t && c) O_t[u[0]] = c, S4t && (S4t[l] = [u[0], c]);else if (c) {
        const d = t(l);
        for (let h = d.length - 1; h >= 0; h--) {
          const f = d[h]?.filename;
          if (f && O_t && S4t) {
            O_t[f] = c, S4t[l] = [f, c];
            break;
          }
        }
      }
    }
  };
  return e && s(i, e), n && s(r, n), O_t;
}
function hRo(t, e) {
  const n = dRo(t);
  if (!n) return [];
  const i = [];
  for (const r of e) r && n[r] && i.push({
    type: "sourcemap",
    code_file: r,
    debug_id: n[r]
  });
  return i;
}
var S4t,
  Pad,
  Mad,
  O_t,
  Dad = L({
    "debug-ids.js"() {
      "use strict";

      E(), m8();
    }
  });
function pRo(t, e, n, i, r, s) {
  const {
      normalizeDepth: o = 3,
      normalizeMaxBreadth: a = 1e3
    } = t,
    l = {
      ...e,
      event_id: e.event_id || n.event_id || rM(),
      timestamp: e.timestamp || zje()
    },
    c = n.integrations || t.integrations.map(_ => _.name);
  rWy(l, t), aWy(l, c), r && r.emit("applyFrameMetadata", e), e.type === void 0 && sWy(l, t.stackParser);
  const u = cWy(i, n.captureContext);
  n.mechanism && nZ(l, n.mechanism);
  const d = r ? r.getEventProcessors() : [],
    h = Zge().getScopeData();
  if (s) {
    const _ = s.getScopeData();
    $et(h, _);
  }
  if (u) {
    const _ = u.getScopeData();
    $et(h, _);
  }
  const p = [...(n.attachments || []), ...h.attachments];
  p.length && (n.attachments = p), Rad(l, h);
  const f = [...d, ...h.eventProcessors];
  return xad(f, l, n).then(_ => (_ && oWy(_), typeof o == "number" && o > 0 ? lWy(_, o, a) : _));
}
function rWy(t, e) {
  const {
    environment: n,
    release: i,
    dist: r,
    maxValueLength: s
  } = e;
  t.environment = t.environment || n || v4t, !t.release && i && (t.release = i), !t.dist && r && (t.dist = r);
  const o = t.request;
  o?.url && (o.url = s ? Hhn(o.url, s) : o.url);
}
function sWy(t, e) {
  const n = dRo(e);
  t.exception?.values?.forEach(i => {
    i.stacktrace?.frames?.forEach(r => {
      r.filename && (r.debug_id = n[r.filename]);
    });
  });
}
function oWy(t) {
  const e = {};
  if (t.exception?.values?.forEach(i => {
    i.stacktrace?.frames?.forEach(r => {
      r.debug_id && (r.abs_path ? e[r.abs_path] = r.debug_id : r.filename && (e[r.filename] = r.debug_id), delete r.debug_id);
    });
  }), Object.keys(e).length === 0) return;
  t.debug_meta = t.debug_meta || {}, t.debug_meta.images = t.debug_meta.images || [];
  const n = t.debug_meta.images;
  Object.entries(e).forEach(([i, r]) => {
    n.push({
      type: "sourcemap",
      code_file: i,
      debug_id: r
    });
  });
}
function aWy(t, e) {
  e.length > 0 && (t.sdk = t.sdk || {}, t.sdk.integrations = [...(t.sdk.integrations || []), ...e]);
}
function lWy(t, e, n) {
  if (!t) return null;
  const i = {
    ...t,
    ...(t.breadcrumbs && {
      breadcrumbs: t.breadcrumbs.map(r => ({
        ...r,
        ...(r.data && {
          data: wte(r.data, e, n)
        })
      }))
    }),
    ...(t.user && {
      user: wte(t.user, e, n)
    }),
    ...(t.contexts && {
      contexts: wte(t.contexts, e, n)
    }),
    ...(t.extra && {
      extra: wte(t.extra, e, n)
    })
  };
  return t.contexts?.trace && i.contexts && (i.contexts.trace = t.contexts.trace, t.contexts.trace.data && (i.contexts.trace.data = wte(t.contexts.trace.data, e, n))), t.spans && (i.spans = t.spans.map(r => ({
    ...r,
    ...(r.data && {
      data: wte(r.data, e, n)
    })
  }))), t.contexts?.flags && i.contexts && (i.contexts.flags = wte(t.contexts.flags, 3, n)), i;
}
function cWy(t, e) {
  if (!e) return t;
  const n = t ? t.clone() : new xOe();
  return n.update(e), n;
}
function uWy(t) {
  if (t) return dWy(t) ? {
    captureContext: t
  } : hWy(t) ? {
    captureContext: t
  } : t;
}
function dWy(t) {
  return t instanceof xOe || typeof t == "function";
}
function hWy(t) {
  return Object.keys(t).some(e => Nad.includes(e));
}
var Nad,
  mRo = L({
    "prepareEvent.js"() {
      "use strict";

      E(), l_r(), nR(), Aad(), rJn(), __r(), Dad(), Qge(), _4t(), qje(), gke(), Nad = ["user", "level", "extra", "contexts", "tags", "fingerprint", "propagationContext"];
    }
  });
function mv(t, e) {
  return qb().captureException(t, uWy(e));
}
function Jxe(t, e) {
  const n = typeof e == "string" ? e : void 0,
    i = typeof e != "string" ? {
      captureContext: e
    } : void 0;
  return qb().captureMessage(t, n, i);
}
function kke(t, e) {
  return qb().captureEvent(t, e);
}
function b_r(t, e) {
  sM().setContext(t, e);
}
function fRo(t) {
  sM().setExtras(t);
}
function gRo(t, e) {
  sM().setExtra(t, e);
}
function vRo(t) {
  sM().setTags(t);
}
function wJn(t, e) {
  sM().setTag(t, e);
}
function _Ro(t) {
  sM().setUser(t);
}
function CJn() {
  return sM().lastEventId();
}
function bRo(t, e) {
  const n = qb(),
    i = lh();
  if (!i) of && so.warn("Cannot capture check-in. No client defined.");else if (!i.captureCheckIn) of && so.warn("Cannot capture check-in. Client does not support sending check-ins.");else return i.captureCheckIn(t, e, n);
  return rM();
}
function pWy(t, e, n) {
  const i = bRo({
      monitorSlug: t,
      status: "in_progress"
    }, n),
    r = R3();
  function s(o) {
    bRo({
      monitorSlug: t,
      status: o,
      checkInId: i,
      duration: R3() - r
    });
  }
  return qhn(() => {
    let o;
    try {
      o = e();
    } catch (a) {
      throw s("error"), a;
    }
    return T_t(o) ? o.then(a => (s("ok"), a), a => {
      throw s("error"), a;
    }) : (s("ok"), o);
  });
}
async function yRo(t) {
  const e = lh();
  return e ? e.flush(t) : (of && so.warn("Cannot flush events. No client defined."), Promise.resolve(!1));
}
async function Lad(t) {
  const e = lh();
  return e ? e.close(t) : (of && so.warn("Cannot flush events and disable SDK. No client defined."), Promise.resolve(!1));
}
function SRo() {
  return !!lh();
}
function y_r() {
  const t = lh();
  return t?.getOptions().enabled !== !1 && !!t?.getTransport();
}
function S_r(t) {
  sM().addEventProcessor(t);
}
function k4t(t) {
  const e = sM(),
    n = qb(),
    {
      userAgent: i
    } = t_.navigator || {},
    r = Ood({
      user: n.getUser() || e.getUser(),
      ...(i && {
        userAgent: i
      }),
      ...t
    }),
    s = e.getSession();
  return s?.status === "ok" && d4t(s, {
    status: "exited"
  }), TJn(), e.setSession(r), r;
}
function TJn() {
  const t = sM(),
    n = qb().getSession() || t.getSession();
  n && Fod(n), Oad(), t.setSession();
}
function Oad() {
  const t = sM(),
    e = lh(),
    n = t.getSession();
  n && e && e.captureSession(n);
}
function w4t(t = !1) {
  if (t) {
    TJn();
    return;
  }
  Oad();
}
var Ede = L({
  "exports.js"() {
    "use strict";

    E(), nR(), QR(), Qvr(), JC(), Cj(), Qge(), mRo(), gke(), m8();
  }
});
function Fad(t) {
  const e = t.protocol ? `${t.protocol}:` : "",
    n = t.port ? `:${t.port}` : "";
  return `${e}//${t.host}${n}${t.path ? `/${t.path}` : ""}/api/`;
}
function mWy(t) {
  return `${Fad(t)}${t.projectId}/envelope/`;
}
function fWy(t, e) {
  const n = {
    sentry_version: Bad
  };
  return t.publicKey && (n.sentry_key = t.publicKey), e && (n.sentry_client = `${e.name}/${e.version}`), new URLSearchParams(n).toString();
}
function kRo(t, e, n) {
  return e || `${mWy(t)}?${fWy(t, n)}`;
}
function wRo(t, e) {
  const n = PAo(t);
  if (!n) return "";
  const i = `${Fad(n)}embed/error-page/`;
  let r = `dsn=${bke(n)}`;
  for (const s in e) if (s !== "dsn" && s !== "onClose") if (s === "user") {
    const o = e.user;
    if (!o) continue;
    o.name && (r += `&name=${encodeURIComponent(o.name)}`), o.email && (r += `&email=${encodeURIComponent(o.email)}`);
  } else r += `&${encodeURIComponent(s)}=${encodeURIComponent(e[s])}`;
  return `${i}?${r}`;
}
var Bad,
  CRo = L({
    "api.js"() {
      "use strict";

      E(), AOe(), Bad = "7";
    }
  });
function gWy(t) {
  const e = {};
  return t.forEach(n => {
    const {
        name: i
      } = n,
      r = e[i];
    r && !r.isDefaultInstance && n.isDefaultInstance || (e[i] = n);
  }), Object.values(e);
}
function TRo(t) {
  const e = t.defaultIntegrations || [],
    n = t.integrations;
  e.forEach(r => {
    r.isDefaultInstance = !0;
  });
  let i;
  if (Array.isArray(n)) i = [...e, ...n];else if (typeof n == "function") {
    const r = n(e);
    i = Array.isArray(r) ? r : [r];
  } else i = e;
  return gWy(i);
}
function vWy(t, e) {
  const n = {};
  return e.forEach(i => {
    i && jad(t, i, n);
  }), n;
}
function Uad(t, e) {
  for (const n of e) n?.afterAllSetup && n.afterAllSetup(t);
}
function jad(t, e, n) {
  if (n[e.name]) {
    of && so.log(`Integration skipped because it was already installed: ${e.name}`);
    return;
  }
  if (n[e.name] = e, ERo.indexOf(e.name) === -1 && typeof e.setupOnce == "function" && (e.setupOnce(), ERo.push(e.name)), e.setup && typeof e.setup == "function" && e.setup(t), typeof e.preprocessEvent == "function") {
    const i = e.preprocessEvent.bind(e);
    t.on("preprocessEvent", (r, s) => i(r, s, t));
  }
  if (typeof e.processEvent == "function") {
    const i = e.processEvent.bind(e),
      r = Object.assign((s, o) => i(s, o, t), {
        id: e.name
      });
    t.addEventProcessor(r);
  }
  of && so.log(`Integration installed: ${e.name}`);
}
function C4t(t) {
  const e = lh();
  if (!e) {
    of && so.warn(`Cannot add integration "${t.name}" because no SDK Client is available.`);
    return;
  }
  e.addIntegration(t);
}
function _Wy(t) {
  return t;
}
var ERo,
  sZ = L({
    "integration.js"() {
      "use strict";

      E(), nR(), QR(), JC(), ERo = [];
    }
  });
function IRo(t, e) {
  return e ? f8(e, () => {
    const n = HN(),
      i = n ? DAo(n) : kAo(e);
    return [n ? yke(n) : u_r(t, e), i];
  }) : [void 0, void 0];
}
var xRo = L({
    "trace-info.js"() {
      "use strict";

      E(), nR(), L_t(), iZ();
    }
  }),
  $ad,
  bWy = L({
    "constants.js"() {
      "use strict";

      E(), $ad = {
        trace: 1,
        debug: 5,
        info: 9,
        warn: 13,
        error: 17,
        fatal: 21
      };
    }
  });
function yWy(t) {
  return [{
    type: "log",
    item_count: t.length,
    content_type: "application/vnd.sentry.items.log+json"
  }, {
    items: t
  }];
}
function SWy(t, e, n, i) {
  const r = {};
  return e?.sdk && (r.sdk = {
    name: e.sdk.name,
    version: e.sdk.version
  }), n && i && (r.dsn = bke(i)), Tde(r, [yWy(t)]);
}
var kWy = L({
  "envelope.js"() {
    "use strict";

    E(), AOe(), Ske();
  }
});
function wWy(t) {
  switch (typeof t) {
    case "number":
      return Number.isInteger(t) ? {
        value: t,
        type: "integer"
      } : {
        value: t,
        type: "double"
      };
    case "boolean":
      return {
        value: t,
        type: "boolean"
      };
    case "string":
      return {
        value: t,
        type: "string"
      };
    default:
      {
        let e = "";
        try {
          e = JSON.stringify(t) ?? "";
        } catch {}
        return {
          value: e,
          type: "string"
        };
      }
  }
}
function Xje(t, e, n, i = !0) {
  n && (!t[e] || i) && (t[e] = n);
}
function Had(t, e) {
  const n = ARo(),
    i = Wad(t);
  i === void 0 ? n.set(t, [e]) : (n.set(t, [...i, e]), i.length >= Gad && EJn(t, i));
}
function Jhn(t, e = qb(), n = Had) {
  const i = e?.getClient() ?? lh();
  if (!i) {
    of && so.warn("No client available to capture log.");
    return;
  }
  const {
    release: r,
    environment: s,
    enableLogs: o = !1,
    beforeSendLog: a
  } = i.getOptions();
  if (!o) {
    of && so.warn("logging option not enabled, log will not be captured.");
    return;
  }
  const [, l] = IRo(i, e),
    c = {
      ...t.attributes
    },
    {
      user: {
        id: u,
        email: d,
        username: h
      }
    } = CWy(e);
  Xje(c, "user.id", u, !1), Xje(c, "user.email", d, !1), Xje(c, "user.name", h, !1), Xje(c, "sentry.release", r), Xje(c, "sentry.environment", s);
  const {
    name: p,
    version: f
  } = i.getSdkMetadata()?.sdk ?? {};
  Xje(c, "sentry.sdk.name", p), Xje(c, "sentry.sdk.version", f);
  const g = i.getIntegrationByName("Replay"),
    _ = g?.getReplayId(!0);
  Xje(c, "sentry.replay_id", _), _ && g?.getRecordingMode() === "buffer" && Xje(c, "sentry._internal.replay_is_buffering", !0);
  const b = t.message;
  if (u4t(b)) {
    const {
      __sentry_template_string__: M,
      __sentry_template_values__: N = []
    } = b;
    N?.length && (c["sentry.message.template"] = M), N.forEach((O, U) => {
      c[`sentry.message.parameter.${U}`] = O;
    });
  }
  const y = Whn(e);
  Xje(c, "sentry.trace.parent_span_id", y?.spanContext().spanId);
  const S = {
    ...t,
    attributes: c
  };
  i.emit("beforeCaptureLog", S);
  const k = a ? Wje(() => a(S)) : S;
  if (!k) {
    i.recordDroppedEvent("before_send", "log_item", 1), of && so.warn("beforeSendLog returned null, log will not be captured.");
    return;
  }
  const {
      level: w,
      message: T,
      attributes: I = {},
      severityNumber: A
    } = k,
    P = {
      timestamp: R3(),
      level: w,
      body: T,
      trace_id: l?.trace_id,
      severity_number: A ?? $ad[w],
      attributes: Object.keys(I).reduce((M, N) => (M[N] = wWy(I[N]), M), {})
    };
  n(i, P), i.emit("afterCaptureLog", k);
}
function EJn(t, e) {
  const n = e ?? Wad(t) ?? [];
  if (n.length === 0) return;
  const i = t.getOptions(),
    r = SWy(n, i._metadata, i.tunnel, t.getDsn());
  ARo().set(t, []), t.emit("flushLogs"), t.sendEnvelope(r);
}
function Wad(t) {
  return ARo().get(t);
}
function CWy(t) {
  const e = Zge().getScopeData();
  return $et(e, sM().getScopeData()), $et(e, t.getScopeData()), e;
}
function ARo() {
  return a4t("clientToLogBufferMap", () => new WeakMap());
}
var Gad,
  IJn = L({
    "internal.js"() {
      "use strict";

      E(), Xxe(), nR(), QR(), __r(), JC(), Cj(), h4t(), gke(), xRo(), bWy(), kWy(), Gad = 100;
    }
  });
function TWy(t) {
  return [{
    type: "trace_metric",
    item_count: t.length,
    content_type: "application/vnd.sentry.items.trace-metric+json"
  }, {
    items: t
  }];
}
function EWy(t, e, n, i) {
  const r = {};
  return e?.sdk && (r.sdk = {
    name: e.sdk.name,
    version: e.sdk.version
  }), n && i && (r.dsn = bke(i)), Tde(r, [TWy(t)]);
}
var IWy = L({
  "envelope.js"() {
    "use strict";

    E(), AOe(), Ske();
  }
});
function xWy(t) {
  switch (typeof t) {
    case "number":
      return Number.isInteger(t) ? {
        value: t,
        type: "integer"
      } : {
        value: t,
        type: "double"
      };
    case "boolean":
      return {
        value: t,
        type: "boolean"
      };
    case "string":
      return {
        value: t,
        type: "string"
      };
    default:
      {
        let e = "";
        try {
          e = JSON.stringify(t) ?? "";
        } catch {}
        return {
          value: e,
          type: "string"
        };
      }
  }
}
function Het(t, e, n, i = !0) {
  n && (i || !(e in t)) && (t[e] = n);
}
function qad(t, e) {
  const n = RRo(),
    i = Vad(t);
  i === void 0 ? n.set(t, [e]) : (n.set(t, [...i, e]), i.length >= Kad && xJn(t, i));
}
function AWy(t, e, n) {
  const {
      release: i,
      environment: r
    } = e.getOptions(),
    s = {
      ...t.attributes
    },
    {
      user: {
        id: o,
        email: a,
        username: l
      }
    } = PWy(n);
  Het(s, "user.id", o, !1), Het(s, "user.email", a, !1), Het(s, "user.name", l, !1), Het(s, "sentry.release", i), Het(s, "sentry.environment", r);
  const {
    name: c,
    version: u
  } = e.getSdkMetadata()?.sdk ?? {};
  Het(s, "sentry.sdk.name", c), Het(s, "sentry.sdk.version", u);
  const d = e.getIntegrationByName("Replay"),
    h = d?.getReplayId(!0);
  return Het(s, "sentry.replay_id", h), h && d?.getRecordingMode() === "buffer" && Het(s, "sentry._internal.replay_is_buffering", !0), {
    ...t,
    attributes: s
  };
}
function RWy(t, e, n) {
  const i = {};
  for (const l in t.attributes) t.attributes[l] !== void 0 && (i[l] = xWy(t.attributes[l]));
  const [, r] = IRo(e, n),
    s = Whn(n),
    o = s ? s.spanContext().traceId : r?.trace_id,
    a = s ? s.spanContext().spanId : void 0;
  return {
    timestamp: R3(),
    trace_id: o ?? "",
    span_id: a,
    name: t.name,
    type: t.type,
    unit: t.unit,
    value: t.value,
    attributes: i
  };
}
function zad(t, e) {
  const n = e?.scope ?? qb(),
    i = e?.captureSerializedMetric ?? qad,
    r = n?.getClient() ?? lh();
  if (!r) {
    of && so.warn("No client available to capture metric.");
    return;
  }
  const {
    _experiments: s,
    enableMetrics: o,
    beforeSendMetric: a
  } = r.getOptions();
  if (!(o ?? s?.enableMetrics ?? !0)) {
    of && so.warn("metrics option not enabled, metric will not be captured.");
    return;
  }
  const c = AWy(t, r, n),
    u = a || s?.beforeSendMetric,
    d = u ? u(c) : c;
  if (!d) {
    of && so.log("`beforeSendMetric` returned `null`, will not send metric.");
    return;
  }
  const h = RWy(d, r, n);
  of && so.log("[Metric]", h), i(r, h), r.emit("afterCaptureMetric", c);
}
function xJn(t, e) {
  const n = e ?? Vad(t) ?? [];
  if (n.length === 0) return;
  const i = t.getOptions(),
    r = EWy(n, i._metadata, i.tunnel, t.getDsn());
  RRo().set(t, []), t.emit("flushMetrics"), t.sendEnvelope(r);
}
function Vad(t) {
  return RRo().get(t);
}
function PWy(t) {
  const e = Zge().getScopeData();
  return $et(e, sM().getScopeData()), $et(e, t.getScopeData()), e;
}
function RRo() {
  return a4t("clientToMetricBufferMap", () => new WeakMap());
}
var Kad,
  PRo = L({
    "internal.js"() {
      "use strict";

      E(), Xxe(), nR(), QR(), __r(), JC(), h4t(), gke(), xRo(), IWy(), Kad = 1e3;
    }
  });
function Yad(t, e, n) {
  const i = [{
    type: "client_report"
  }, {
    timestamp: n || zje(),
    discarded_events: t
  }];
  return Tde(e ? {
    dsn: e
  } : {}, [i]);
}
var Xad = L({
  "clientreport.js"() {
    "use strict";

    E(), Ske(), gke();
  }
});
function Qad(t) {
  const e = [];
  t.message && e.push(t.message);
  try {
    const n = t.exception.values[t.exception.values.length - 1];
    n?.value && (e.push(n.value), n.type && e.push(`${n.type}: ${n.value}`));
  } catch {}
  return e;
}
var Zad = L({
  "eventUtils.js"() {
    "use strict";

    E();
  }
});
function MWy(t) {
  const {
    trace_id: e,
    parent_span_id: n,
    span_id: i,
    status: r,
    origin: s,
    data: o,
    op: a
  } = t.contexts?.trace ?? {};
  return {
    data: o ?? {},
    description: t.transaction,
    op: a,
    parent_span_id: n,
    span_id: i ?? "",
    start_timestamp: t.start_timestamp ?? 0,
    status: r,
    timestamp: t.timestamp,
    trace_id: e ?? "",
    origin: s,
    profile_id: o?.[lJn],
    exclusive_time: o?.[P_t],
    measurements: t.measurements,
    is_segment: !0
  };
}
function DWy(t) {
  return {
    type: "transaction",
    timestamp: t.timestamp,
    start_timestamp: t.start_timestamp,
    transaction: t.description,
    contexts: {
      trace: {
        trace_id: t.trace_id,
        span_id: t.span_id,
        parent_span_id: t.parent_span_id,
        op: t.op,
        status: t.status,
        origin: t.origin,
        data: {
          ...t.data,
          ...(t.profile_id && {
            [lJn]: t.profile_id
          }),
          ...(t.exclusive_time && {
            [P_t]: t.exclusive_time
          })
        }
      }
    },
    measurements: t.measurements
  };
}
var NWy = L({
  "transactionEvent.js"() {
    "use strict";

    E(), rW();
  }
});
function k_r(t) {
  return {
    message: t,
    [ORo]: !0
  };
}
function MRo(t) {
  return {
    message: t,
    [FRo]: !0
  };
}
function Jad(t) {
  return !!t && typeof t == "object" && ORo in t;
}
function eld(t) {
  return !!t && typeof t == "object" && FRo in t;
}
function tld(t, e, n, i, r) {
  let s = 0,
    o;
  t.on(n, () => {
    s = 0, clearTimeout(o);
  }), t.on(e, a => {
    s += i(a), s >= 8e5 ? r(t) : (clearTimeout(o), o = setTimeout(() => {
      r(t);
    }, sld));
  }), t.on("flush", () => {
    r(t);
  });
}
function LWy(t, e) {
  const n = `${e} must return \`null\` or a valid event.`;
  if (T_t(t)) return t.then(i => {
    if (!Ase(i) && i !== null) throw k_r(n);
    return i;
  }, i => {
    throw k_r(`${e} rejected with ${i}`);
  });
  if (!Ase(t) && t !== null) throw k_r(n);
  return t;
}
function OWy(t, e, n, i) {
  const {
    beforeSend: r,
    beforeSendTransaction: s,
    beforeSendSpan: o,
    ignoreSpans: a
  } = e;
  let l = n;
  if (DRo(l) && r) return r(l, i);
  if (nld(l)) {
    if (o || a) {
      const c = MWy(l);
      if (a?.length && a_r(c, a)) return null;
      if (o) {
        const u = o(c);
        u ? l = iJn(n, DWy(u)) : FAo();
      }
      if (l.spans) {
        const u = [],
          d = l.spans;
        for (const p of d) {
          if (a?.length && a_r(p, a)) {
            LHy(d, p);
            continue;
          }
          if (o) {
            const f = o(p);
            f ? u.push(f) : (FAo(), u.push(p));
          } else u.push(p);
        }
        const h = l.spans.length - u.length;
        h && t.recordDroppedEvent("before_send", "span", h), l.spans = u;
      }
    }
    if (s) {
      if (l.spans) {
        const c = l.spans.length;
        l.sdkProcessingMetadata = {
          ...n.sdkProcessingMetadata,
          spanCountBeforeProcessing: c
        };
      }
      return s(l, i);
    }
  }
  return l;
}
function DRo(t) {
  return t.type === void 0;
}
function nld(t) {
  return t.type === "transaction";
}
function FWy(t) {
  let e = 0;
  return t.name && (e += t.name.length * 2), e += 8, e + ild(t.attributes);
}
function BWy(t) {
  let e = 0;
  return t.message && (e += t.message.length * 2), e + ild(t.attributes);
}
function ild(t) {
  if (!t) return 0;
  let e = 0;
  return Object.values(t).forEach(n => {
    Array.isArray(n) ? e += n.length * rld(n[0]) : mke(n) ? e += rld(n) : e += 100;
  }), e;
}
function rld(t) {
  return typeof t == "string" ? t.length * 2 : typeof t == "number" ? 8 : typeof t == "boolean" ? 4 : 0;
}