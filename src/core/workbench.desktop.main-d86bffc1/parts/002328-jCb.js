function jCb() {
  JS.document ? JS.document.addEventListener("visibilitychange", () => {
    const e = bM();
    if (!e) return;
    const t = _M(e);
    if (JS.document.hidden && t) {
      const n = "cancelled",
        {
          op: i,
          status: r
        } = nv(t);
      $g && Jr.log(`[Tracing] Transaction: ${n} -> since tab moved to the background, op: ${i}`), r || t.setStatus({
        code: A0,
        message: n
      }), t.setAttribute("sentry.cancellation_reason", "document.hidden"), t.end();
    }
  }) : $g && Jr.warn("[Tracing] Could not set up background tab detection due to lack of global document");
}
I(), Xu();
var VCb = 3600,
  CRp = "sentry_previous_trace",
  qCb = "sentry.previous_trace";
function zCb(e, {
  linkPreviousTrace: t,
  consistentTraceSampling: n
}) {
  const i = t === "session-storage";
  let r = i ? XCb() : void 0;
  e.on("spanStart", o => {
    if (_M(o) !== o) return;
    const a = tv().getPropagationContext();
    r = KCb(r, o, a), i && YCb(r);
  });
  let s = !0;
  n && e.on("beforeSampling", o => {
    if (!r) return;
    const a = tv(),
      c = a.getPropagationContext();
    if (s && c.parentSpanId) {
      s = !1;
      return;
    }
    a.setPropagationContext({
      ...c,
      dsc: {
        ...c.dsc,
        sample_rate: String(r.sampleRate),
        sampled: String(QVo(r.spanContext))
      },
      sampleRand: r.sampleRand
    }), o.parentSampled = QVo(r.spanContext), o.parentSampleRate = r.sampleRate, o.spanAttributes = {
      ...o.spanAttributes,
      [Rfn]: r.sampleRate
    };
  });
}
function KCb(e, t, n) {
  const i = nv(t);
  function r() {
    try {
      return Number(n.dsc?.sample_rate) ?? Number(i.data?.[yKe]);
    } catch {
      return 0;
    }
  }
  const s = {
    spanContext: t.spanContext(),
    startTimestamp: i.start_timestamp,
    sampleRate: r(),
    sampleRand: n.sampleRand
  };
  if (!e) return s;
  const o = e.spanContext;
  return o.traceId === i.trace_id ? e : (Date.now() / 1e3 - e.startTimestamp <= VCb && ($g && Jr.log(`Adding previous_trace ${o} link to span ${{
    op: i.op,
    ...t.spanContext()
  }}`), t.addLink({
    context: o,
    attributes: {
      [m_i]: "previous_trace"
    }
  }), t.setAttribute(qCb, `${o.traceId}-${o.spanId}-${QVo(o) ? 1 : 0}`)), s);
}
function YCb(e) {
  try {
    JS.sessionStorage.setItem(CRp, JSON.stringify(e));
  } catch (t) {
    $g && Jr.warn("Could not store previous trace in sessionStorage", t);
  }
}
function XCb() {
  try {
    const e = JS.sessionStorage?.getItem(CRp);
    return JSON.parse(e);
  } catch {
    return;
  }
}
function QVo(e) {
  return e.traceFlags === 1;
}
var ZCb = "BrowserTracing",
  QCb = {
    ...Cmt,
    instrumentNavigation: !0,
    instrumentPageLoad: !0,
    markBackgroundSpan: !0,
    enableLongTask: !0,
    enableLongAnimationFrame: !0,
    enableInp: !0,
    enableElementTiming: !0,
    ignoreResourceSpans: [],
    ignorePerformanceApiSpans: [],
    detectRedirects: !0,
    linkPreviousTrace: "in-memory",
    consistentTraceSampling: !1,
    enableReportPageLoaded: !1,
    _experiments: {},
    ...ZVo
  },
  JCb = (e = {}) => {
    const t = {
        name: void 0,
        source: void 0
      },
      n = JS.document,
      {
        enableInp: i,
        enableElementTiming: r,
        enableLongTask: s,
        enableLongAnimationFrame: o,
        _experiments: {
          enableInteractions: a,
          enableStandaloneClsSpans: c,
          enableStandaloneLcpSpans: l
        },
        beforeStartSpan: u,
        idleTimeout: h,
        finalTimeout: p,
        childSpanTimeout: g,
        markBackgroundSpan: f,
        traceFetch: v,
        traceXHR: b,
        trackFetchStreamPerformance: y,
        shouldCreateSpanForRequest: w,
        enableHTTPTimings: E,
        ignoreResourceSpans: x,
        ignorePerformanceApiSpans: A,
        instrumentPageLoad: M,
        instrumentNavigation: D,
        detectRedirects: L,
        linkPreviousTrace: O,
        consistentTraceSampling: F,
        enableReportPageLoaded: H,
        onRequestSpanStart: B,
        onRequestSpanEnd: G
      } = {
        ...QCb,
        ...e
      };
    let j, q, z;
    function Y(Z, X, K = !0) {
      const Q = X.op === "pageload",
        te = X.name,
        ee = u ? u(X) : X,
        ne = ee.attributes || {};
      if (te !== ee.name && (ne[JL] = "custom", ee.attributes = ne), !K) {
        const le = URe();
        xCe({
          ...ee,
          startTime: le
        }).end(le);
        return;
      }
      t.name = ee.name, t.source = ne[JL];
      const oe = Vfn(ee, {
        idleTimeout: h,
        finalTimeout: p,
        childSpanTimeout: g,
        disableAutoFinish: Q,
        beforeSpanEnd: le => {
          j?.(), $9c(le, {
            recordClsOnPageloadSpan: !c,
            recordLcpOnPageloadSpan: !l,
            ignoreResourceSpans: x,
            ignorePerformanceApiSpans: A
          }), ARp(Z, void 0);
          const ue = tv(),
            de = ue.getPropagationContext();
          ue.setPropagationContext({
            ...de,
            traceId: oe.spanContext().traceId,
            sampled: HRe(oe),
            dsc: Yle(le)
          }), Q && (z = void 0);
        },
        trimIdleSpanEndTimestamp: !H
      });
      Q && H && (z = oe), ARp(Z, oe);
      function ce() {
        n && ["interactive", "complete"].includes(n.readyState) && Z.emit("idleSpanEnableAutoFinish", oe);
      }
      Q && !H && n && (n.addEventListener("readystatechange", () => {
        ce();
      }), ce());
    }
    return {
      name: ZCb,
      setup(Z) {
        if ($fn(), j = O9c({
          recordClsStandaloneSpans: c || !1,
          recordLcpStandaloneSpans: l || !1,
          client: Z
        }), i && D9c(), r && W9c(), o && Og.PerformanceObserver && PerformanceObserver.supportedEntryTypes && PerformanceObserver.supportedEntryTypes.includes("long-animation-frame") ? B9c() : s && F9c(), a && U9c(), L && n) {
          const K = () => {
            q = rR();
          };
          addEventListener("click", K, {
            capture: !0
          }), addEventListener("keydown", K, {
            capture: !0,
            passive: !0
          });
        }
        function X() {
          const K = Y$n(Z);
          K && !nv(K).timestamp && ($g && Jr.log(`[Tracing] Finishing current active span with op: ${nv(K).op}`), K.setAttribute($Re, "cancelled"), K.end());
        }
        Z.on("startNavigationSpan", (K, Q) => {
          if (Gu() !== Z) return;
          if (Q?.isRedirect) {
            $g && Jr.warn("[Tracing] Detected redirect, navigation span will not be the root span, but a child span."), Y(Z, {
              op: "navigation.redirect",
              ...K
            }, !1);
            return;
          }
          q = void 0, X(), fx().setPropagationContext({
            traceId: qle(),
            sampleRand: Math.random(),
            propagationSpanId: i$() ? void 0 : zle()
          });
          const te = tv();
          te.setPropagationContext({
            traceId: qle(),
            sampleRand: Math.random(),
            propagationSpanId: i$() ? void 0 : zle()
          }), te.setSDKProcessingMetadata({
            normalizedRequest: void 0
          }), Y(Z, {
            op: "navigation",
            ...K,
            parentSpan: null,
            forceTransaction: !0
          });
        }), Z.on("startPageLoadSpan", (K, Q = {}) => {
          if (Gu() !== Z) return;
          X();
          const te = Q.sentryTrace || IRp("sentry-trace"),
            ee = Q.baggage || IRp("baggage"),
            ne = f_i(te, ee),
            oe = tv();
          oe.setPropagationContext(ne), i$() || (oe.getPropagationContext().propagationSpanId = zle()), oe.setSDKProcessingMetadata({
            normalizedRequest: WVo()
          }), Y(Z, {
            op: "pageload",
            ...K
          });
        }), Z.on("endPageloadSpan", () => {
          H && z && (z.setAttribute($Re, "reportPageLoaded"), z.end());
        });
      },
      afterAllSetup(Z) {
        let X = jle();
        if (O !== "off" && zCb(Z, {
          linkPreviousTrace: O,
          consistentTraceSampling: F
        }), JS.location) {
          if (M) {
            const K = wU();
            TRp(Z, {
              name: JS.location.pathname,
              startTime: K ? K / 1e3 : void 0,
              attributes: {
                [JL]: "url",
                [VC]: "auto.pageload.browser"
              }
            });
          }
          D && jmt(({
            to: K,
            from: Q
          }) => {
            if (Q === void 0 && X?.indexOf(K) !== -1) {
              X = void 0;
              return;
            }
            X = void 0;
            const te = VOt(K),
              ee = Y$n(Z),
              ne = ee && L && t0b(ee, q);
            ERp(Z, {
              name: te?.pathname || JS.location.pathname,
              attributes: {
                [JL]: "url",
                [VC]: "auto.navigation.browser"
              }
            }, {
              url: K,
              isRedirect: ne
            });
          });
        }
        f && jCb(), a && e0b(Z, h, p, g, t), i && P9c(), kRp(Z, {
          traceFetch: v,
          traceXHR: b,
          trackFetchStreamPerformance: y,
          tracePropagationTargets: Z.getOptions().tracePropagationTargets,
          shouldCreateSpanForRequest: w,
          enableHTTPTimings: E,
          onRequestSpanStart: B,
          onRequestSpanEnd: G
        });
      }
    };
  };
function TRp(e, t, n) {
  e.emit("startPageLoadSpan", t, n), tv().setTransactionName(t.name);
  const i = Y$n(e);
  return i && e.emit("afterStartPageLoadSpan", i), i;
}
function ERp(e, t, n) {
  const {
    url: i,
    isRedirect: r
  } = n || {};
  e.emit("beforeStartNavigationSpan", t, {
    isRedirect: r
  }), e.emit("startNavigationSpan", t, {
    isRedirect: r
  });
  const s = tv();
  return s.setTransactionName(t.name), i && !r && s.setSDKProcessingMetadata({
    normalizedRequest: {
      ...WVo(),
      url: i
    }
  }), Y$n(e);
}
function IRp(e) {
  return JS.document?.querySelector(`meta[name=${e}]`)?.getAttribute("content") || void 0;
}
function e0b(e, t, n, i, r) {
  const s = JS.document;
  let o;
  const a = () => {
    const c = "ui.action.click",
      l = Y$n(e);
    if (l) {
      const u = nv(l).op;
      if (["navigation", "pageload"].includes(u)) {
        $g && Jr.warn(`[Tracing] Did not create ${c} span because a pageload or navigation span is in progress.`);
        return;
      }
    }
    if (o && (o.setAttribute($Re, "interactionInterrupted"), o.end(), o = void 0), !r.name) {
      $g && Jr.warn(`[Tracing] Did not create ${c} transaction because _latestRouteName is missing.`);
      return;
    }
    o = Vfn({
      name: r.name,
      op: c,
      attributes: {
        [JL]: r.source || "url"
      }
    }, {
      idleTimeout: t,
      finalTimeout: n,
      childSpanTimeout: i
    });
  };
  s && addEventListener("click", a, {
    capture: !0
  });
}
var xRp = "_sentry_idleSpan";
function Y$n(e) {
  return e[xRp];
}
function ARp(e, t) {
  EW(e, xRp, t);
}
var RRp = 1.5;
function t0b(e, t) {
  const n = nv(e),
    i = URe(),
    r = n.start_timestamp;
  return !(i - r > RRp || t && i - t <= RRp);
}
I(), Xu();
function n0b(e = Gu()) {
  e?.emit("endPageloadSpan");
}
I(), Xu();
function i0b(e) {
  const t = bM();
  if (t === e) return;
  const n = tv();
  e.end = new Proxy(e.end, {
    apply(i, r, s) {
      return Cfe(n, t), Reflect.apply(i, r, s);
    }
  }), Cfe(n, e);
}
Xu(), I(), Xu(), I(), Xu(), I(), Xu(), I(), Xu();
var MRp = 1e6,
  r0b = "window" in Og && Og.window === Og && typeof importScripts > "u",
  Gst = String(0),
  ugr = r0b ? "main" : "worker",
  dgr = JS.navigator,
  DRp = "",
  PRp = "",
  LRp = "",
  JVo = dgr?.userAgent || "",
  NRp = "",
  s0b = dgr?.language || dgr?.languages?.[0] || "";
function o0b(e) {
  return typeof e == "object" && e !== null && "getHighEntropyValues" in e;
}
var ORp = dgr?.userAgentData;
o0b(ORp) && ORp.getHighEntropyValues(["architecture", "model", "platform", "platformVersion", "fullVersionList"]).then(e => {
  if (DRp = e.platform || "", LRp = e.architecture || "", NRp = e.model || "", PRp = e.platformVersion || "", e.fullVersionList?.length) {
    const t = e.fullVersionList[e.fullVersionList.length - 1];
    JVo = `${t.brand} ${t.version}`;
  }
}).catch(e => {});
function a0b(e) {
  return !("thread_metadata" in e);
}
function c0b(e) {
  return a0b(e) ? m0b(e) : e;
}
function l0b(e) {
  const t = e.contexts?.trace?.trace_id;
  return typeof t == "string" && t.length !== 32 && $g && Jr.log(`[Profiling] Invalid traceId: ${t} on profiled event`), typeof t != "string" ? "" : t;
}
function u0b(e, t, n, i) {
  if (i.type !== "transaction") throw new TypeError("Profiling events may only be attached to transactions, this should never occur.");
  if (n == null) throw new TypeError(`Cannot construct profiling event envelope without a valid profile. Got ${n} instead.`);
  const r = l0b(i),
    s = c0b(n),
    o = t || (typeof i.start_timestamp == "number" ? i.start_timestamp * 1e3 : rR() * 1e3),
    a = typeof i.timestamp == "number" ? i.timestamp * 1e3 : rR() * 1e3;
  return {
    event_id: e,
    timestamp: new Date(o).toISOString(),
    platform: "javascript",
    version: "1",
    release: i.release || "",
    environment: i.environment || Smt,
    runtime: {
      name: "javascript",
      version: JS.navigator.userAgent
    },
    os: {
      name: DRp,
      version: PRp,
      build_number: JVo
    },
    device: {
      locale: s0b,
      model: NRp,
      manufacturer: JVo,
      architecture: LRp,
      is_emulator: !1
    },
    debug_meta: {
      images: BRp(n.resources)
    },
    profile: s,
    transactions: [{
      name: i.transaction || "",
      id: i.event_id || gx(),
      trace_id: r,
      active_thread_id: Gst,
      relative_start_ns: "0",
      relative_end_ns: ((a - o) * 1e6).toFixed(0)
    }]
  };
}
function d0b(e, t, n) {
  if (e == null) throw new TypeError(`Cannot construct profiling event envelope without a valid profile. Got ${e} instead.`);
  const i = p0b(e),
    r = t.getOptions(),
    s = t.getSdkMetadata?.()?.sdk;
  return {
    chunk_id: gx(),
    client_sdk: {
      name: s?.name ?? "sentry.javascript.browser",
      version: s?.version ?? "0.0.0"
    },
    profiler_id: n || gx(),
    platform: "javascript",
    version: "2",
    release: r.release ?? "",
    environment: r.environment ?? "production",
    debug_meta: {
      images: BRp(e.resources)
    },
    profile: i
  };
}
function h0b(e) {
  try {
    if (!e || typeof e != "object") return {
      reason: "chunk is not an object"
    };
    const t = i => typeof i == "string" && /^[a-f0-9]{32}$/.test(i);
    if (!t(e.profiler_id)) return {
      reason: "missing or invalid profiler_id"
    };
    if (!t(e.chunk_id)) return {
      reason: "missing or invalid chunk_id"
    };
    if (!e.client_sdk) return {
      reason: "missing client_sdk metadata"
    };
    const n = e.profile;
    return n ? !Array.isArray(n.frames) || !n.frames.length ? {
      reason: "profile has no frames"
    } : !Array.isArray(n.stacks) || !n.stacks.length ? {
      reason: "profile has no stacks"
    } : !Array.isArray(n.samples) || !n.samples.length ? {
      reason: "profile has no samples"
    } : {
      valid: !0
    } : {
      reason: "missing profile data"
    };
  } catch (t) {
    return {
      reason: `unknown validation error: ${t}`
    };
  }
}
function p0b(e) {
  const t = [];
  for (let a = 0; a < e.frames.length; a++) {
    const c = e.frames[a];
    c && (t[a] = {
      function: c.name,
      abs_path: typeof c.resourceId == "number" ? e.resources[c.resourceId] : void 0,
      lineno: c.line,
      colno: c.column
    });
  }
  const n = [];
  for (let a = 0; a < e.stacks.length; a++) {
    const c = e.stacks[a];
    if (!c) continue;
    const l = [];
    let u = c;
    for (; u;) l.push(u.frameId), u = u.parentId === void 0 ? void 0 : e.stacks[u.parentId];
    n[a] = l;
  }
  const i = wU(),
    r = typeof performance.timeOrigin == "number" ? performance.timeOrigin : i || 0,
    s = r - (i || r),
    o = [];
  for (let a = 0; a < e.samples.length; a++) {
    const c = e.samples[a];
    if (!c) continue;
    const l = (r + (c.timestamp - s)) / 1e3;
    o[a] = {
      stack_id: c.stackId ?? 0,
      thread_id: Gst,
      timestamp: l
    };
  }
  return {
    frames: t,
    stacks: n,
    samples: o,
    thread_metadata: {
      [Gst]: {
        name: ugr
      }
    }
  };
}
function FRp(e) {
  return nv(e).op === "pageload";
}
function m0b(e) {
  let t,
    n = 0;
  const i = {
      samples: [],
      stacks: [],
      frames: [],
      thread_metadata: {
        [Gst]: {
          name: ugr
        }
      }
    },
    r = e.samples[0];
  if (!r) return i;
  const s = r.timestamp,
    o = wU(),
    a = typeof performance.timeOrigin == "number" ? performance.timeOrigin : o || 0,
    c = a - (o || a);
  return e.samples.forEach((l, u) => {
    if (l.stackId === void 0) {
      t === void 0 && (t = n, i.stacks[t] = [], n++), i.samples[u] = {
        elapsed_since_start_ns: ((l.timestamp + c - s) * MRp).toFixed(0),
        stack_id: t,
        thread_id: Gst
      };
      return;
    }
    let h = e.stacks[l.stackId];
    const p = [];
    for (; h;) {
      p.push(h.frameId);
      const f = e.frames[h.frameId];
      f && i.frames[h.frameId] === void 0 && (i.frames[h.frameId] = {
        function: f.name,
        abs_path: typeof f.resourceId == "number" ? e.resources[f.resourceId] : void 0,
        lineno: f.line,
        colno: f.column
      }), h = h.parentId === void 0 ? void 0 : e.stacks[h.parentId];
    }
    const g = {
      elapsed_since_start_ns: ((l.timestamp + c - s) * MRp).toFixed(0),
      stack_id: n,
      thread_id: Gst
    };
    i.stacks[n] = p, i.samples[u] = g, n++;
  }), i;
}
function g0b(e, t) {
  if (!t.length) return e;
  for (const n of t) e[1].push([{
    type: "profile"
  }, n]);
  return e;
}
function f0b(e) {
  const t = [];
  return WRe(e, (n, i) => {
    if (i === "transaction") for (let r = 1; r < n.length; r++) n[r]?.contexts?.profile?.profile_id && t.push(n[r]);
  }), t;
}
function BRp(e) {
  const i = Gu()?.getOptions()?.stackParser;
  return i ? kQr(i, e) : [];
}
function URp(e) {
  return typeof e != "number" && typeof e != "boolean" || typeof e == "number" && isNaN(e) ? ($g && Jr.warn(`[Profiling] Invalid sample rate. Sample rate must be a boolean or a number between 0 and 1. Got ${JSON.stringify(e)} of type ${JSON.stringify(typeof e)}.`), !1) : e === !0 || e === !1 ? !0 : e < 0 || e > 1 ? ($g && Jr.warn(`[Profiling] Invalid sample rate. Sample rate must be between 0 and 1. Got ${e}.`), !1) : !0;
}
function v0b(e) {
  return e.samples.length < 2 ? ($g && Jr.log("[Profiling] Discarding profile because it contains less than 2 samples"), !1) : e.frames.length ? !0 : ($g && Jr.log("[Profiling] Discarding profile because it contains no frames"), !1);
}
var eqo = !1,
  $Rp = 3e4;
function _0b(e) {
  return typeof e == "function";
}
function HRp() {
  const e = JS.Profiler;
  if (!_0b(e)) {
    $g && Jr.log("[Profiling] Profiling is not supported by this browser, Profiler interface missing on window object.");
    return;
  }
  const t = 10,
    n = Math.floor($Rp / t);
  try {
    return new e({
      sampleInterval: t,
      maxBufferSize: n
    });
  } catch {
    $g && (Jr.log("[Profiling] Failed to initialize the Profiling constructor, this is likely due to a missing 'Document-Policy': 'js-profiling' header."), Jr.log("[Profiling] Disabling profiling for current user session.")), eqo = !0;
  }
}
function WRp(e) {
  if (eqo) return $g && Jr.log("[Profiling] Profiling has been disabled for the duration of the current user session."), !1;
  if (!e.isRecording()) return $g && Jr.log("[Profiling] Discarding profile because root span was not sampled."), !1;
  const n = Gu()?.getOptions();
  if (!n) return $g && Jr.log("[Profiling] Profiling disabled, no options found."), !1;
  const i = n.profilesSampleRate;
  return URp(i) ? i ? (i === !0 ? !0 : Math.random() < i) ? !0 : ($g && Jr.log(`[Profiling] Discarding profile because it's not included in the random sample (sampling rate = ${Number(i)})`), !1) : ($g && Jr.log("[Profiling] Discarding profile because a negative sampling decision was inherited or profileSampleRate is set to 0"), !1) : ($g && Jr.warn("[Profiling] Discarding profile because of invalid sample rate."), !1);
}
function b0b(e) {
  if (eqo) return $g && Jr.log("[Profiling] Profiling has been disabled for the duration of the current user session."), !1;
  if (e.profileLifecycle !== "trace") return !1;
  const t = e.profileSessionSampleRate;
  return URp(t) ? t ? Math.random() <= t : ($g && Jr.log("[Profiling] Discarding profile because profileSessionSampleRate is not defined or set to 0"), !1) : ($g && Jr.warn("[Profiling] Discarding profile because of invalid profileSessionSampleRate."), !1);
}
function hgr(e) {
  return typeof e.profilesSampleRate < "u";
}
function y0b(e, t, n, i) {
  return v0b(n) ? u0b(e, t, n, i) : null;
}
var CIt = new Map();
function S0b() {
  return CIt.size;
}
function k0b(e) {
  const t = CIt.get(e);
  return t && CIt.delete(e), t;
}
function w0b(e, t) {
  if (CIt.set(e, t), CIt.size > 30) {
    const n = CIt.keys().next().value;
    n !== void 0 && CIt.delete(n);
  }
}
function C0b(e) {
  return !e?.contexts?.profile || !e.contexts || (e.contexts.trace = {
    ...(e.contexts?.trace ?? {}),
    data: {
      ...(e.contexts?.trace?.data ?? {}),
      "thread.id": Gst,
      "thread.name": ugr
    }
  }, e.spans?.forEach(t => {
    t.data = {
      ...(t.data || {}),
      "thread.id": Gst,
      "thread.name": ugr
    };
  })), e;
}
var T0b = 6e4,
  E0b = 3e5,
  I0b = class {
    constructor() {
      this._client = void 0, this._profiler = void 0, this._chunkTimer = void 0, this._activeRootSpanIds = new Set(), this._rootSpanTimeouts = new Map(), this._profilerId = void 0, this._isRunning = !1, this._sessionSampled = !1;
    }
    initialize(e, t) {
      this._profilerId = gx(), $g && Jr.log("[Profiling] Initializing profiler (lifecycle='trace')."), this._client = e, this._sessionSampled = t, e.on("spanStart", n => {
        if (!this._sessionSampled) {
          $g && Jr.log("[Profiling] Session not sampled because of negative sampling decision.");
          return;
        }
        if (n !== _M(n)) return;
        if (!n.isRecording()) {
          $g && Jr.log("[Profiling] Discarding profile because root span was not sampled.");
          return;
        }
        Dre().setContext("profile", {
          profiler_id: this._profilerId
        });
        const i = n.spanContext().spanId;
        if (!i || this._activeRootSpanIds.has(i)) return;
        this._activeRootSpanIds.add(i);
        const r = this._activeRootSpanIds.size,
          s = setTimeout(() => {
            this._onRootSpanTimeout(i);
          }, E0b);
        this._rootSpanTimeouts.set(i, s), r === 1 && ($g && Jr.log(`[Profiling] Root span with ID ${i} started. Will continue profiling for as long as there are active root spans (currently: ${r}).`), this.start());
      }), e.on("spanEnd", n => {
        if (!this._sessionSampled) return;
        const i = n.spanContext().spanId;
        if (!i || !this._activeRootSpanIds.has(i)) return;
        this._activeRootSpanIds.delete(i);
        const r = this._activeRootSpanIds.size;
        $g && Jr.log(`[Profiling] Root span with ID ${i} ended. Will continue profiling for as long as there are active root spans (currently: ${r}).`), r === 0 && (this._collectCurrentChunk().catch(s => {
          $g && Jr.error("[Profiling] Failed to collect current profile chunk on `spanEnd`:", s);
        }), this.stop());
      });
    }
    notifyRootSpanActive(e) {
      if (!this._sessionSampled) return;
      const t = e.spanContext().spanId;
      if (!t || this._activeRootSpanIds.has(t)) return;
      this._activeRootSpanIds.add(t);
      const n = this._activeRootSpanIds.size;
      n === 1 && ($g && Jr.log("[Profiling] Detected already active root span during setup. Active root spans now:", n), this.start());
    }
    start() {
      if (!this._isRunning) {
        if (this._isRunning = !0, $g && Jr.log("[Profiling] Started profiling with profile ID:", this._profilerId), this._startProfilerInstance(), !this._profiler) {
          $g && Jr.log("[Profiling] Stopping trace lifecycle profiling."), this._resetProfilerInfo();
          return;
        }
        this._startPeriodicChunking();
      }
    }
    stop() {
      this._isRunning && (this._isRunning = !1, this._chunkTimer && (clearTimeout(this._chunkTimer), this._chunkTimer = void 0), this._clearAllRootSpanTimeouts(), this._collectCurrentChunk().catch(e => {
        $g && Jr.error("[Profiling] Failed to collect current profile chunk on `stop()`:", e);
      }));
    }
    _resetProfilerInfo() {
      this._isRunning = !1, Dre().setContext("profile", {});
    }
    _clearAllRootSpanTimeouts() {
      this._rootSpanTimeouts.forEach(e => clearTimeout(e)), this._rootSpanTimeouts.clear();
    }
    _startProfilerInstance() {
      if (this._profiler?.stopped === !1) return;
      const e = HRp();
      if (!e) {
        $g && Jr.log("[Profiling] Failed to start JS Profiler in trace lifecycle.");
        return;
      }
      this._profiler = e;
    }
    _startPeriodicChunking() {
      this._isRunning && (this._chunkTimer = setTimeout(() => {
        if (this._collectCurrentChunk().catch(e => {
          $g && Jr.error("[Profiling] Failed to collect current profile chunk during periodic chunking:", e);
        }), this._isRunning) {
          if (this._startProfilerInstance(), !this._profiler) {
            this._resetProfilerInfo();
            return;
          }
          this._startPeriodicChunking();
        }
      }, T0b));
    }
    _onRootSpanTimeout(e) {
      if (!this._rootSpanTimeouts.has(e) || (this._rootSpanTimeouts.delete(e), !this._activeRootSpanIds.has(e))) return;
      $g && Jr.log(`[Profiling] Reached 5-minute timeout for root span ${e}. You likely started a manual root span that never called \`.end()\`.`), this._activeRootSpanIds.delete(e), this._activeRootSpanIds.size === 0 && this.stop();
    }
    async _collectCurrentChunk() {
      const e = this._profiler;
      if (this._profiler = void 0, !!e) try {
        const t = await e.stop(),
          n = d0b(t, this._client, this._profilerId),
          i = h0b(n);
        if ("reason" in i) {
          $g && Jr.log("[Profiling] Discarding invalid profile chunk (this is probably a bug in the SDK):", i.reason);
          return;
        }
        this._sendProfileChunk(n), $g && Jr.log("[Profiling] Collected browser profile chunk.");
      } catch (t) {
        $g && Jr.log("[Profiling] Error while stopping JS Profiler for chunk:", t);
      }
    }
    _sendProfileChunk(e) {
      const t = this._client,
        n = UOt(t.getSdkMetadata?.()),
        i = t.getDsn(),
        r = t.getOptions().tunnel,
        s = ZJ({
          event_id: gx(),
          sent_at: new Date().toISOString(),
          ...(n && {
            sdk: n
          }),
          ...(!!r && i && {
            dsn: Kle(i)
          })
        }, [[{
          type: "profile_chunk"
        }, e]]);
      t.sendEnvelope(s).then(null, o => {
        $g && Jr.error("Error while sending profile chunk envelope:", o);
      });
    }
  };
I(), Xu();
function GRp(e) {
  let t;
  FRp(e) && (t = rR() * 1e3);
  const n = HRp();
  if (!n) return;
  $g && Jr.log(`[Profiling] started profiling span: ${nv(e).description}`);
  const i = gx();
  let r = null;
  tv().setContext("profile", {
    profile_id: i,
    start_timestamp: t
  });
  async function s() {
    if (e && n) {
      if (r) {
        $g && Jr.log("[Profiling] profile for:", nv(e).description, "already exists, returning early");
        return;
      }
      return n.stop().then(l => {
        if (o && (JS.clearTimeout(o), o = void 0), $g && Jr.log(`[Profiling] stopped profiling of span: ${nv(e).description}`), !l) {
          $g && Jr.log(`[Profiling] profiler returned null profile for: ${nv(e).description}`, "this may indicate an overlapping span or a call to stopProfiling with a profile title that was never started");
          return;
        }
        r = l, w0b(i, l);
      }).catch(l => {
        $g && Jr.log("[Profiling] error while stopping profiler:", l);
      });
    }
  }
  let o = JS.setTimeout(() => {
    $g && Jr.log("[Profiling] max profile duration elapsed, stopping profiling for:", nv(e).description), s();
  }, $Rp);
  const a = e.end.bind(e);
  function c() {
    return e ? (s().then(() => {
      a();
    }, () => {
      a();
    }), e) : a();
  }
  e.end = c;
}
var x0b = "BrowserProfiling",
  A0b = () => ({
    name: x0b,
    setup(e) {
      const t = e.getOptions();
      if (!hgr(t) && !t.profileLifecycle && (t.profileLifecycle = "manual"), hgr(t) && !t.profilesSampleRate) {
        $g && Jr.log("[Profiling] Profiling disabled, no profiling options found.");
        return;
      }
      const n = bM(),
        i = n && _M(n);
      if (hgr(t) && t.profileSessionSampleRate !== void 0 && $g && Jr.warn("[Profiling] Both legacy profiling (`profilesSampleRate`) and UI profiling settings are defined. `profileSessionSampleRate` has no effect when legacy profiling is enabled."), hgr(t)) i && FRp(i) && WRp(i) && GRp(i), e.on("spanStart", r => {
        r === _M(r) && WRp(r) && GRp(r);
      }), e.on("beforeEnvelope", r => {
        if (!S0b()) return;
        const s = f0b(r);
        if (!s.length) return;
        const o = [];
        for (const a of s) {
          const c = a?.contexts,
            l = c?.profile?.profile_id,
            u = c?.profile?.start_timestamp;
          if (typeof l != "string") {
            $g && Jr.log("[Profiling] cannot find profile for a span without a profile context");
            continue;
          }
          if (!l) {
            $g && Jr.log("[Profiling] cannot find profile for a span without a profile context");
            continue;
          }
          c?.profile && delete c.profile;
          const h = k0b(l);
          if (!h) {
            $g && Jr.log(`[Profiling] Could not retrieve profile for span: ${l}`);
            continue;
          }
          const p = y0b(l, u, h, a);
          p && o.push(p);
        }
        g0b(r, o);
      });else {
        const r = b0b(t);
        if (r || $g && Jr.log("[Profiling] Session not sampled. Skipping lifecycle profiler initialization."), t.profileLifecycle === "trace") {
          if (!i$(t)) {
            $g && Jr.warn("[Profiling] `profileLifecycle` is 'trace' but tracing is disabled. Set a `tracesSampleRate` or `tracesSampler` to enable span tracing.");
            return;
          }
          const o = new I0b();
          o.initialize(e, r), i && o.notifyRootSpanActive(i), JS.setTimeout(() => {
            const a = bM(),
              c = a && _M(a);
            c && o.notifyRootSpanActive(c);
          }, 0);
        }
      }
    },
    processEvent(e) {
      return C0b(e);
    }
  }),
  jRp = A0b;
I(), Xu(), I(), Xu();
var R0b = "WebWorker",
  M0b = ({
    worker: e
  }) => ({
    name: R0b,
    setupOnce: () => {
      (Array.isArray(e) ? e : [e]).forEach(t => VRp(t));
    },
    addWorker: t => VRp(t)
  });
function VRp(e) {
  e.addEventListener("message", t => {
    L0b(t.data) && (t.stopImmediatePropagation(), t.data._sentryDebugIds && ($g && Jr.log("Sentry debugId web worker message received", t.data), JS._sentryDebugIds = {
      ...t.data._sentryDebugIds,
      ...JS._sentryDebugIds
    }), t.data._sentryWorkerError && ($g && Jr.log("Sentry worker rejection message received", t.data._sentryWorkerError), D0b(t.data._sentryWorkerError)));
  });
}
function D0b(e) {
  const t = Gu();
  if (!t) return;
  const n = t.getOptions().stackParser,
    i = t.getOptions().attachStacktrace,
    r = e.reason,
    s = Gle(r) ? rRp(r) : lgr(n, r, void 0, i, !0);
  s.level = "error", e.filename && (s.contexts = {
    ...s.contexts,
    worker: {
      filename: e.filename
    }
  }), Zle(s, {
    originalException: r,
    mechanism: {
      handled: !1,
      type: "auto.browser.web_worker.onunhandledrejection"
    }
  }), $g && Jr.log("Captured worker unhandled rejection", r);
}
function P0b({
  self: e
}) {
  e.postMessage({
    _sentryMessage: !0,
    _sentryDebugIds: e._sentryDebugIds ?? void 0
  }), e.addEventListener("unhandledrejection", t => {
    const i = {
      reason: iRp(t),
      filename: e.location?.href
    };
    e.postMessage({
      _sentryMessage: !0,
      _sentryWorkerError: i
    }), $g && Jr.log("[Sentry Worker] Forwarding unhandled rejection to parent", i);
  }), $g && Jr.log("[Sentry Worker] Registered worker with unhandled rejection handling");
}
function L0b(e) {
  if (!aY(e) || e._sentryMessage !== !0) return !1;
  const t = "_sentryDebugIds" in e,
    n = "_sentryWorkerError" in e;
  return !(!t && !n || t && !(aY(e._sentryDebugIds) || e._sentryDebugIds === void 0) || n && !aY(e._sentryWorkerError));
}
I(), Xu(), I(), Xu();
function tqo() {
  const e = Dre().getScopeData(),
    t = fx().getScopeData(),
    n = tv().getScopeData();
  return $5e(e, t), $5e(e, n), e.eventProcessors = [], e;
}
function N0b(e) {
  fx().addScopeListener(t => {
    const n = tqo();
    e(n, t);
  }), tv().addScopeListener(t => {
    const n = tqo();
    e(n, t);
  }), Dre().addScopeListener(t => {
    const n = tqo();
    e(n, t);
  });
}
var qRp = () => ({
  name: "ScopeToMain",
  setup(e) {
    const t = agr(e);
    N0b((n, i) => {
      t.sendScope(JSON.stringify(gV(n, 20, 2e3))), i.clearBreadcrumbs(), i.clearAttachments();
    });
  }
});
I(), Xu();
var O0b = e => {
  const t = e?.threshold ?? 1e3,
    n = e?.pollInterval || t / 2;
  return {
    name: "EventLoopBlockRenderer",
    setup(i) {
      const r = {
          pollInterval: n,
          anrThreshold: t,
          captureStackTrace: !0,
          ...e
        },
        s = agr(i);
      s.sendStatus({
        status: document.visibilityState,
        config: r
      }), setInterval(() => {
        s.sendStatus({
          status: "alive",
          config: r
        });
      }, r.pollInterval);
    }
  };
};
I(), Xu();
function zRp(e) {
  let t;
  return GOt(e, async n => (t || (t = agr()), t.sendEnvelope(n.body), {
    statusCode: 200
  }));
}
I(), Xu();
var F0b = 50,
  [, B0b] = zVo,
  [, U0b] = V5c(),
  KRp = (e, t = 0) => {
    const n = [];
    for (const i of e.split(`
`).slice(t)) {
      const r = B0b(i),
        s = U0b(i);
      if (r && s?.in_app !== !1 ? n.push(r) : s && (s.module === void 0 && delete s.module, n.push(s)), n.length >= F0b) break;
    }
    return gZr(n);
  };
I(), Xu();
function YRp(e) {
  return [...lRp(e).filter(t => t.name !== "BrowserSession"), qRp()];
}
function XRp(e = {}, t = sCb) {
  if (window?.__SENTRY__RENDERER_INIT__) {
    Jr.warn(`The browser SDK has already been initialized.
If init has been called in the preload and contextIsolation is disabled, is not required to call init in the renderer`);
    return;
  }
  window.__SENTRY__RENDERER_INIT__ = !0, e.sendClientReports = !1, e.defaultIntegrations === void 0 && (e.defaultIntegrations = YRp(e)), e.stackParser === void 0 && (e.stackParser = KRp), e.ipcNamespace === void 0 && (e.ipcNamespace = "sentry-ipc"), e.dsn === void 0 && (e.dsn = "https://12345@dummy.dsn/12345"), e.transport === void 0 && (e.transport = zRp), delete e.initialScope, t(e);
}
ro(), gn(), I();
var vQt = globalThis.vscode,
  $h = vQt.ipcRenderer,
  $0b = vQt.ipcMessagePort,
  H0b = vQt.webFrame,
  X2 = vQt.process,
  DfC = vQt.context,
  PfC = vQt.webUtils;
OW(), I();
var W0b = /[/\\]\.cursor(?:-dev|-lab|-nightly)?[/\\]extensions[/\\]([a-zA-Z0-9_-]+\.[a-zA-Z0-9_-]+)-[\d.]+[/\\]/,
  G0b = /[/\\]\.cursor-server(?:-dev|-lab|-nightly)?[/\\]extensions[/\\]([a-zA-Z0-9_-]+\.[a-zA-Z0-9_-]+)-[\d.]+(?:-universal)?[/\\]/,
  j0b = /[/\\]vscode[/\\]extensions[/\\]([a-zA-Z0-9_-]+)[/\\]/,
  V0b = /[/\\]\.cursor-server(?:-dev|-lab|-nightly)?[/\\]bin[/\\][a-zA-Z0-9_-]+[/\\][a-f0-9]+[/\\]extensions[/\\]([a-zA-Z0-9_-]+)[/\\]/;
function q0b(e) {
  if (!e) return null;
  const t = e.match(W0b);
  if (t) return t[1];
  const n = e.match(G0b);
  if (n) return n[1];
  const i = e.match(j0b);
  if (i) return `vscode.${i[1]}`;
  const r = e.match(V0b);
  return r ? `vscode.${r[1]}` : null;
}
function z0b(e) {
  return e.startsWith("anysphere.") || e.startsWith("vscode.");
}
function K0b(e) {
  return !(e.exception?.values?.some(n => n.stacktrace?.frames?.some(i => {
    const r = q0b(i.filename);
    return r && !z0b(r);
  })) ?? !1);
}
Kre(), fv(), I(), CUc();
var nqo;