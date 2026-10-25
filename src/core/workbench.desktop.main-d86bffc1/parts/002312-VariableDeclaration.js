var A1p,
  R1p,
  M1p,
  QGo,
  JGo,
  llb = W({
    "browserTracingIntegration.js"() {
      I(), Xu(), MW(), uQ(), IH(), tlb(), olb(), k1p(), A1p = "BrowserTracing", R1p = {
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
        ..._mr
      }, M1p = (e = {}) => {
        const t = {
            name: void 0,
            source: void 0
          },
          n = Q_.document,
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
            ...R1p,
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
              }), x1p(Z, void 0);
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
          Q && H && (z = oe), x1p(Z, oe);
          function ce() {
            n && ["interactive", "complete"].includes(n.readyState) && Z.emit("idleSpanEnableAutoFinish", oe);
          }
          Q && !H && n && (n.addEventListener("readystatechange", () => {
            ce();
          }), ce());
        }
        return {
          name: A1p,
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
              const K = E$n(Z);
              K && !nv(K).timestamp && (Eg && Jr.log(`[Tracing] Finishing current active span with op: ${nv(K).op}`), K.setAttribute($Re, "cancelled"), K.end());
            }
            Z.on("startNavigationSpan", (K, Q) => {
              if (Gu() !== Z) return;
              if (Q?.isRedirect) {
                Eg && Jr.warn("[Tracing] Detected redirect, navigation span will not be the root span, but a child span."), Y(Z, {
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
              const te = Q.sentryTrace || I1p("sentry-trace"),
                ee = Q.baggage || I1p("baggage"),
                ne = f_i(te, ee),
                oe = tv();
              oe.setPropagationContext(ne), i$() || (oe.getPropagationContext().propagationSpanId = zle()), oe.setSDKProcessingMetadata({
                normalizedRequest: xWo()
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
            if (O !== "off" && nlb(Z, {
              linkPreviousTrace: O,
              consistentTraceSampling: F
            }), Q_.location) {
              if (M) {
                const K = wU();
                T1p(Z, {
                  name: Q_.location.pathname,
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
                  ee = E$n(Z),
                  ne = ee && L && clb(ee, q);
                E1p(Z, {
                  name: te?.pathname || Q_.location.pathname,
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
            f && elb(), a && alb(Z, h, p, g, t), i && P9c(), y1p(Z, {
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
      }, QGo = "_sentry_idleSpan", JGo = 1.5;
    }
  });
function ulb(e = Gu()) {
  e?.emit("endPageloadSpan");
}
var dlb = W({
  "reportPageLoaded.js"() {
    I(), Xu();
  }
});
function hlb(e) {
  const t = bM();
  if (t === e) return;
  const n = tv();
  e.end = new Proxy(e.end, {
    apply(i, r, s) {
      return Cfe(n, t), Reflect.apply(i, r, s);
    }
  }), Cfe(n, e);
}
var plb = W({
  "setActiveSpan.js"() {
    I(), Xu();
  }
});
function eQt(e) {
  return new Promise((t, n) => {
    e.oncomplete = e.onsuccess = () => t(e.result), e.onabort = e.onerror = () => n(e.error);
  });
}
function mlb(e, t) {
  const n = indexedDB.open(e);
  n.onupgradeneeded = () => n.result.createObjectStore(t);
  const i = eQt(n);
  return r => i.then(s => r(s.transaction(t, "readwrite").objectStore(t)));
}
function ejo(e) {
  return eQt(e.getAllKeys());
}
function glb(e, t, n) {
  return e(i => ejo(i).then(r => {
    if (!(r.length >= n)) return i.put(t, Math.max(...r, 0) + 1), eQt(i.transaction);
  }));
}
function flb(e, t, n) {
  return e(i => ejo(i).then(r => {
    if (!(r.length >= n)) return i.put(t, Math.min(...r, 0) - 1), eQt(i.transaction);
  }));
}
function vlb(e) {
  return e(t => ejo(t).then(n => {
    const i = n[0];
    if (i != null) return eQt(t.get(i)).then(r => (t.delete(i), eQt(t.transaction).then(() => r)));
  }));
}
function _lb(e) {
  let t;
  function n() {
    return t == null && (t = mlb(e.dbName || "sentry-offline", e.storeName || "queue")), t;
  }
  return {
    push: async i => {
      try {
        const r = await BOt(i);
        await glb(n(), r, e.maxQueueSize || 30);
      } catch {}
    },
    unshift: async i => {
      try {
        const r = await BOt(i);
        await flb(n(), r, e.maxQueueSize || 30);
      } catch {}
    },
    shift: async () => {
      try {
        const i = await vlb(n());
        if (i) return iQr(i);
      } catch {}
    }
  };
}
function blb(e) {
  return t => {
    const n = e({
      ...t,
      createStore: _lb
    });
    return Q_.addEventListener("online", async i => {
      await n.flush();
    }), n;
  };
}
function ylb(e = NWo) {
  return blb(wFc(e));
}
var Slb = W({
  "offline.js"() {
    I(), Xu(), IH(), OWo();
  }
});
function klb(e) {
  return typeof e == "object" && e !== null && "getHighEntropyValues" in e;
}
function wlb(e) {
  return !("thread_metadata" in e);
}
function Clb(e) {
  return wlb(e) ? Rlb(e) : e;
}
function Tlb(e) {
  const t = e.contexts?.trace?.trace_id;
  return typeof t == "string" && t.length !== 32 && Eg && Jr.log(`[Profiling] Invalid traceId: ${t} on profiled event`), typeof t != "string" ? "" : t;
}
function Elb(e, t, n, i) {
  if (i.type !== "transaction") throw new TypeError("Profiling events may only be attached to transactions, this should never occur.");
  if (n == null) throw new TypeError(`Cannot construct profiling event envelope without a valid profile. Got ${n} instead.`);
  const r = Tlb(i),
    s = Clb(n),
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
      version: Q_.navigator.userAgent
    },
    os: {
      name: njo,
      version: ijo,
      build_number: ymr
    },
    device: {
      locale: B1p,
      model: sjo,
      manufacturer: ymr,
      architecture: rjo,
      is_emulator: !1
    },
    debug_meta: {
      images: P1p(n.resources)
    },
    profile: s,
    transactions: [{
      name: i.transaction || "",
      id: i.event_id || gx(),
      trace_id: r,
      active_thread_id: DHe,
      relative_start_ns: "0",
      relative_end_ns: ((a - o) * 1e6).toFixed(0)
    }]
  };
}
function Ilb(e, t, n) {
  if (e == null) throw new TypeError(`Cannot construct profiling event envelope without a valid profile. Got ${e} instead.`);
  const i = Alb(e),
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
      images: P1p(e.resources)
    },
    profile: i
  };
}
function xlb(e) {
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
function Alb(e) {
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
      thread_id: DHe,
      timestamp: l
    };
  }
  return {
    frames: t,
    stacks: n,
    samples: o,
    thread_metadata: {
      [DHe]: {
        name: I$n
      }
    }
  };
}
function D1p(e) {
  return nv(e).op === "pageload";
}
function Rlb(e) {
  let t,
    n = 0;
  const i = {
      samples: [],
      stacks: [],
      frames: [],
      thread_metadata: {
        [DHe]: {
          name: I$n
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
        elapsed_since_start_ns: ((l.timestamp + c - s) * tjo).toFixed(0),
        stack_id: t,
        thread_id: DHe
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
      elapsed_since_start_ns: ((l.timestamp + c - s) * tjo).toFixed(0),
      stack_id: n,
      thread_id: DHe
    };
    i.stacks[n] = p, i.samples[u] = g, n++;
  }), i;
}
function Mlb(e, t) {
  if (!t.length) return e;
  for (const n of t) e[1].push([{
    type: "profile"
  }, n]);
  return e;
}
function Dlb(e) {
  const t = [];
  return WRe(e, (n, i) => {
    if (i === "transaction") for (let r = 1; r < n.length; r++) n[r]?.contexts?.profile?.profile_id && t.push(n[r]);
  }), t;
}
function P1p(e) {
  const i = Gu()?.getOptions()?.stackParser;
  return i ? kQr(i, e) : [];
}
function L1p(e) {
  return typeof e != "number" && typeof e != "boolean" || typeof e == "number" && isNaN(e) ? (Eg && Jr.warn(`[Profiling] Invalid sample rate. Sample rate must be a boolean or a number between 0 and 1. Got ${JSON.stringify(e)} of type ${JSON.stringify(typeof e)}.`), !1) : e === !0 || e === !1 ? !0 : e < 0 || e > 1 ? (Eg && Jr.warn(`[Profiling] Invalid sample rate. Sample rate must be between 0 and 1. Got ${e}.`), !1) : !0;
}
function Plb(e) {
  return e.samples.length < 2 ? (Eg && Jr.log("[Profiling] Discarding profile because it contains less than 2 samples"), !1) : e.frames.length ? !0 : (Eg && Jr.log("[Profiling] Discarding profile because it contains no frames"), !1);
}
function Llb(e) {
  return typeof e == "function";
}
function N1p() {
  const e = Q_.Profiler;
  if (!Llb(e)) {
    Eg && Jr.log("[Profiling] Profiling is not supported by this browser, Profiler interface missing on window object.");
    return;
  }
  const t = 10,
    n = Math.floor(ajo / t);
  try {
    return new e({
      sampleInterval: t,
      maxBufferSize: n
    });
  } catch {
    Eg && (Jr.log("[Profiling] Failed to initialize the Profiling constructor, this is likely due to a missing 'Document-Policy': 'js-profiling' header."), Jr.log("[Profiling] Disabling profiling for current user session.")), Smr = !0;
  }
}
function O1p(e) {
  if (Smr) return Eg && Jr.log("[Profiling] Profiling has been disabled for the duration of the current user session."), !1;
  if (!e.isRecording()) return Eg && Jr.log("[Profiling] Discarding profile because root span was not sampled."), !1;
  const n = Gu()?.getOptions();
  if (!n) return Eg && Jr.log("[Profiling] Profiling disabled, no options found."), !1;
  const i = n.profilesSampleRate;
  return L1p(i) ? i ? (i === !0 ? !0 : Math.random() < i) ? !0 : (Eg && Jr.log(`[Profiling] Discarding profile because it's not included in the random sample (sampling rate = ${Number(i)})`), !1) : (Eg && Jr.log("[Profiling] Discarding profile because a negative sampling decision was inherited or profileSampleRate is set to 0"), !1) : (Eg && Jr.warn("[Profiling] Discarding profile because of invalid sample rate."), !1);
}
function Nlb(e) {
  if (Smr) return Eg && Jr.log("[Profiling] Profiling has been disabled for the duration of the current user session."), !1;
  if (e.profileLifecycle !== "trace") return !1;
  const t = e.profileSessionSampleRate;
  return L1p(t) ? t ? Math.random() <= t : (Eg && Jr.log("[Profiling] Discarding profile because profileSessionSampleRate is not defined or set to 0"), !1) : (Eg && Jr.warn("[Profiling] Discarding profile because of invalid profileSessionSampleRate."), !1);
}
function bmr(e) {
  return typeof e.profilesSampleRate < "u";
}
function Olb(e, t, n, i) {
  return Plb(n) ? Elb(e, t, n, i) : null;
}
function Flb() {
  return Dst.size;
}
function Blb(e) {
  const t = Dst.get(e);
  return t && Dst.delete(e), t;
}
function Ulb(e, t) {
  if (Dst.set(e, t), Dst.size > 30) {
    const n = Dst.keys().next().value;
    n !== void 0 && Dst.delete(n);
  }
}
function $lb(e) {
  return !e?.contexts?.profile || !e.contexts || (e.contexts.trace = {
    ...(e.contexts?.trace ?? {}),
    data: {
      ...(e.contexts?.trace?.data ?? {}),
      "thread.id": DHe,
      "thread.name": I$n
    }
  }, e.spans?.forEach(t => {
    t.data = {
      ...(t.data || {}),
      "thread.id": DHe,
      "thread.name": I$n
    };
  })), e;
}
var tjo,
  F1p,
  DHe,
  I$n,
  x$n,
  njo,
  ijo,
  rjo,
  ymr,
  sjo,
  B1p,
  ojo,
  Smr,
  ajo,
  Dst,
  cjo = W({
    "utils.js"() {
      I(), Xu(), uQ(), IH(), tjo = 1e6, F1p = "window" in Og && Og.window === Og && typeof importScripts > "u", DHe = String(0), I$n = F1p ? "main" : "worker", x$n = Q_.navigator, njo = "", ijo = "", rjo = "", ymr = x$n?.userAgent || "", sjo = "", B1p = x$n?.language || x$n?.languages?.[0] || "", ojo = x$n?.userAgentData, klb(ojo) && ojo.getHighEntropyValues(["architecture", "model", "platform", "platformVersion", "fullVersionList"]).then(e => {
        if (njo = e.platform || "", rjo = e.architecture || "", sjo = e.model || "", ijo = e.platformVersion || "", e.fullVersionList?.length) {
          const t = e.fullVersionList[e.fullVersionList.length - 1];
          ymr = `${t.brand} ${t.version}`;
        }
      }).catch(e => {}), Smr = !1, ajo = 3e4, Dst = new Map();
    }
  }),
  U1p,
  $1p,
  H1p,
  Hlb = W({
    "traceLifecycleProfiler.js"() {
      I(), Xu(), uQ(), cjo(), U1p = 6e4, $1p = 3e5, H1p = class {
        constructor() {
          this._client = void 0, this._profiler = void 0, this._chunkTimer = void 0, this._activeRootSpanIds = new Set(), this._rootSpanTimeouts = new Map(), this._profilerId = void 0, this._isRunning = !1, this._sessionSampled = !1;
        }
        initialize(e, t) {
          this._profilerId = gx(), Eg && Jr.log("[Profiling] Initializing profiler (lifecycle='trace')."), this._client = e, this._sessionSampled = t, e.on("spanStart", n => {
            if (!this._sessionSampled) {
              Eg && Jr.log("[Profiling] Session not sampled because of negative sampling decision.");
              return;
            }
            if (n !== _M(n)) return;
            if (!n.isRecording()) {
              Eg && Jr.log("[Profiling] Discarding profile because root span was not sampled.");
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
              }, $1p);
            this._rootSpanTimeouts.set(i, s), r === 1 && (Eg && Jr.log(`[Profiling] Root span with ID ${i} started. Will continue profiling for as long as there are active root spans (currently: ${r}).`), this.start());
          }), e.on("spanEnd", n => {
            if (!this._sessionSampled) return;
            const i = n.spanContext().spanId;
            if (!i || !this._activeRootSpanIds.has(i)) return;
            this._activeRootSpanIds.delete(i);
            const r = this._activeRootSpanIds.size;
            Eg && Jr.log(`[Profiling] Root span with ID ${i} ended. Will continue profiling for as long as there are active root spans (currently: ${r}).`), r === 0 && (this._collectCurrentChunk().catch(s => {
              Eg && Jr.error("[Profiling] Failed to collect current profile chunk on `spanEnd`:", s);
            }), this.stop());
          });
        }
        notifyRootSpanActive(e) {
          if (!this._sessionSampled) return;
          const t = e.spanContext().spanId;
          if (!t || this._activeRootSpanIds.has(t)) return;
          this._activeRootSpanIds.add(t);
          const n = this._activeRootSpanIds.size;
          n === 1 && (Eg && Jr.log("[Profiling] Detected already active root span during setup. Active root spans now:", n), this.start());
        }
        start() {
          if (!this._isRunning) {
            if (this._isRunning = !0, Eg && Jr.log("[Profiling] Started profiling with profile ID:", this._profilerId), this._startProfilerInstance(), !this._profiler) {
              Eg && Jr.log("[Profiling] Stopping trace lifecycle profiling."), this._resetProfilerInfo();
              return;
            }
            this._startPeriodicChunking();
          }
        }
        stop() {
          this._isRunning && (this._isRunning = !1, this._chunkTimer && (clearTimeout(this._chunkTimer), this._chunkTimer = void 0), this._clearAllRootSpanTimeouts(), this._collectCurrentChunk().catch(e => {
            Eg && Jr.error("[Profiling] Failed to collect current profile chunk on `stop()`:", e);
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
          const e = N1p();
          if (!e) {
            Eg && Jr.log("[Profiling] Failed to start JS Profiler in trace lifecycle.");
            return;
          }
          this._profiler = e;
        }
        _startPeriodicChunking() {
          this._isRunning && (this._chunkTimer = setTimeout(() => {
            if (this._collectCurrentChunk().catch(e => {
              Eg && Jr.error("[Profiling] Failed to collect current profile chunk during periodic chunking:", e);
            }), this._isRunning) {
              if (this._startProfilerInstance(), !this._profiler) {
                this._resetProfilerInfo();
                return;
              }
              this._startPeriodicChunking();
            }
          }, U1p));
        }
        _onRootSpanTimeout(e) {
          if (!this._rootSpanTimeouts.has(e) || (this._rootSpanTimeouts.delete(e), !this._activeRootSpanIds.has(e))) return;
          Eg && Jr.log(`[Profiling] Reached 5-minute timeout for root span ${e}. You likely started a manual root span that never called \`.end()\`.`), this._activeRootSpanIds.delete(e), this._activeRootSpanIds.size === 0 && this.stop();
        }
        async _collectCurrentChunk() {
          const e = this._profiler;
          if (this._profiler = void 0, !!e) try {
            const t = await e.stop(),
              n = Ilb(t, this._client, this._profilerId),
              i = xlb(n);
            if ("reason" in i) {
              Eg && Jr.log("[Profiling] Discarding invalid profile chunk (this is probably a bug in the SDK):", i.reason);
              return;
            }
            this._sendProfileChunk(n), Eg && Jr.log("[Profiling] Collected browser profile chunk.");
          } catch (t) {
            Eg && Jr.log("[Profiling] Error while stopping JS Profiler for chunk:", t);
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
            Eg && Jr.error("Error while sending profile chunk envelope:", o);
          });
        }
      };
    }
  });
function W1p(e) {
  let t;
  D1p(e) && (t = rR() * 1e3);
  const n = N1p();
  if (!n) return;
  Eg && Jr.log(`[Profiling] started profiling span: ${nv(e).description}`);
  const i = gx();
  let r = null;
  tv().setContext("profile", {
    profile_id: i,
    start_timestamp: t
  });
  async function s() {
    if (e && n) {
      if (r) {
        Eg && Jr.log("[Profiling] profile for:", nv(e).description, "already exists, returning early");
        return;
      }
      return n.stop().then(l => {
        if (o && (Q_.clearTimeout(o), o = void 0), Eg && Jr.log(`[Profiling] stopped profiling of span: ${nv(e).description}`), !l) {
          Eg && Jr.log(`[Profiling] profiler returned null profile for: ${nv(e).description}`, "this may indicate an overlapping span or a call to stopProfiling with a profile title that was never started");
          return;
        }
        r = l, Ulb(i, l);
      }).catch(l => {
        Eg && Jr.log("[Profiling] error while stopping profiler:", l);
      });
    }
  }
  let o = Q_.setTimeout(() => {
    Eg && Jr.log("[Profiling] max profile duration elapsed, stopping profiling for:", nv(e).description), s();
  }, ajo);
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
var Wlb = W({
    "startProfileForSpan.js"() {
      I(), Xu(), uQ(), IH(), cjo();
    }
  }),
  G1p,
  j1p,
  V1p,
  Glb = W({
    "integration.js"() {
      I(), Xu(), uQ(), IH(), Hlb(), Wlb(), cjo(), G1p = "BrowserProfiling", j1p = () => ({
        name: G1p,
        setup(e) {
          const t = e.getOptions();
          if (!bmr(t) && !t.profileLifecycle && (t.profileLifecycle = "manual"), bmr(t) && !t.profilesSampleRate) {
            Eg && Jr.log("[Profiling] Profiling disabled, no profiling options found.");
            return;
          }
          const n = bM(),
            i = n && _M(n);
          if (bmr(t) && t.profileSessionSampleRate !== void 0 && Eg && Jr.warn("[Profiling] Both legacy profiling (`profilesSampleRate`) and UI profiling settings are defined. `profileSessionSampleRate` has no effect when legacy profiling is enabled."), bmr(t)) i && D1p(i) && O1p(i) && W1p(i), e.on("spanStart", r => {
            r === _M(r) && O1p(r) && W1p(r);
          }), e.on("beforeEnvelope", r => {
            if (!Flb()) return;
            const s = Dlb(r);
            if (!s.length) return;
            const o = [];
            for (const a of s) {
              const c = a?.contexts,
                l = c?.profile?.profile_id,
                u = c?.profile?.start_timestamp;
              if (typeof l != "string") {
                Eg && Jr.log("[Profiling] cannot find profile for a span without a profile context");
                continue;
              }
              if (!l) {
                Eg && Jr.log("[Profiling] cannot find profile for a span without a profile context");
                continue;
              }
              c?.profile && delete c.profile;
              const h = Blb(l);
              if (!h) {
                Eg && Jr.log(`[Profiling] Could not retrieve profile for span: ${l}`);
                continue;
              }
              const p = Olb(l, u, h, a);
              p && o.push(p);
            }
            Mlb(r, o);
          });else {
            const r = Nlb(t);
            if (r || Eg && Jr.log("[Profiling] Session not sampled. Skipping lifecycle profiler initialization."), t.profileLifecycle === "trace") {
              if (!i$(t)) {
                Eg && Jr.warn("[Profiling] `profileLifecycle` is 'trace' but tracing is disabled. Set a `tracesSampleRate` or `tracesSampler` to enable span tracing.");
                return;
              }
              const o = new H1p();
              o.initialize(e, r), i && o.notifyRootSpanActive(i), Q_.setTimeout(() => {
                const a = bM(),
                  c = a && _M(a);
                c && o.notifyRootSpanActive(c);
              }, 0);
            }
          }
        },
        processEvent(e) {
          return $lb(e);
        }
      }), V1p = j1p;
    }
  });
function jlb() {
  return {
    name: "sentry-flag-auditor",
    type: "flag-used",
    synchronous: !0,
    method: (e, t, n) => {
      IKe(e, t.value), xKe(e, t.value);
    }
  };
}
var q1p,
  Vlb = W({
    "integration.js"() {
      I(), Xu(), q1p = () => ({
        name: "LaunchDarkly",
        processEvent(e, t, n) {
          return Dmt(e);
        }
      });
    }
  }),
  z1p,
  K1p,
  qlb = W({
    "integration.js"() {
      I(), Xu(), z1p = () => ({
        name: "OpenFeature",
        processEvent(e, t, n) {
          return Dmt(e);
        }
      }), K1p = class {
        after(e, t) {
          IKe(t.flagKey, t.value), xKe(t.flagKey, t.value);
        }
        error(e, t, n) {
          IKe(e.flagKey, e.defaultValue), xKe(e.flagKey, e.defaultValue);
        }
      };
    }
  });
function zlb(e) {
  return function (...t) {
    const n = t[0],
      i = e.apply(this, t);
    return typeof n == "string" && typeof i == "boolean" ? (IKe(n, i), xKe(n, i)) : Eg && Jr.error(`[Feature Flags] UnleashClient.isEnabled does not match expected signature. arg0: ${n} (${typeof n}), result: ${i} (${typeof i})`), i;
  };
}
var Y1p,
  Klb = W({
    "integration.js"() {
      I(), Xu(), uQ(), Y1p = ({
        featureFlagClientClass: e
      }) => ({
        name: "Unleash",
        setupOnce() {
          const t = e.prototype;
          dA(t, "isEnabled", zlb);
        },
        processEvent(t, n, i) {
          return Dmt(t);
        }
      });
    }
  }),
  X1p,
  Ylb = W({
    "integration.js"() {
      I(), Xu(), X1p = ({
        growthbookClass: e
      }) => wJr({
        growthbookClass: e
      });
    }
  }),
  Z1p,
  Xlb = W({
    "integration.js"() {
      I(), Xu(), Z1p = ({
        featureFlagClient: e
      }) => ({
        name: "Statsig",
        setup(t) {
          e.on("gate_evaluation", n => {
            IKe(n.gate.name, n.gate.value), xKe(n.gate.name, n.gate.value);
          });
        },
        processEvent(t, n, i) {
          return Dmt(t);
        }
      });
    }
  });
async function Zlb() {
  const e = Gu();
  if (!e) return "no-client-active";
  if (!e.getDsn()) return "no-dsn-configured";
  try {
    await hQr(() => fetch("https://o447951.ingest.sentry.io/api/4509632503087104/envelope/?sentry_version=7&sentry_key=c1dfb07d783ad5325c245c1fd3725390&sentry_client=sentry.javascript.browser%2F1.33.7", {
      body: "{}",
      method: "POST",
      mode: "cors",
      credentials: "omit"
    }));
  } catch {
    return "sentry-unreachable";
  }
}
var Qlb = W({
  "diagnose-sdk.js"() {
    I(), Xu();
  }
});
function Q1p(e) {
  e.addEventListener("message", t => {
    tub(t.data) && (t.stopImmediatePropagation(), t.data._sentryDebugIds && (Eg && Jr.log("Sentry debugId web worker message received", t.data), Q_._sentryDebugIds = {
      ...t.data._sentryDebugIds,
      ...Q_._sentryDebugIds
    }), t.data._sentryWorkerError && (Eg && Jr.log("Sentry worker rejection message received", t.data._sentryWorkerError), Jlb(t.data._sentryWorkerError)));
  });
}
function Jlb(e) {
  const t = Gu();
  if (!t) return;
  const n = t.getOptions().stackParser,
    i = t.getOptions().attachStacktrace,
    r = e.reason,
    s = Gle(r) ? xwp(r) : Gpr(n, r, void 0, i, !0);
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
  }), Eg && Jr.log("Captured worker unhandled rejection", r);
}
function eub({
  self: e
}) {
  e.postMessage({
    _sentryMessage: !0,
    _sentryDebugIds: e._sentryDebugIds ?? void 0
  }), e.addEventListener("unhandledrejection", t => {
    const i = {
      reason: Iwp(t),
      filename: e.location?.href
    };
    e.postMessage({
      _sentryMessage: !0,
      _sentryWorkerError: i
    }), Eg && Jr.log("[Sentry Worker] Forwarding unhandled rejection to parent", i);
  }), Eg && Jr.log("[Sentry Worker] Registered worker with unhandled rejection handling");
}
function tub(e) {
  if (!aY(e) || e._sentryMessage !== !0) return !1;
  const t = "_sentryDebugIds" in e,
    n = "_sentryWorkerError" in e;
  return !(!t && !n || t && !(aY(e._sentryDebugIds) || e._sentryDebugIds === void 0) || n && !aY(e._sentryWorkerError));
}
var J1p,
  eTp,
  nub = W({
    "webWorker.js"() {
      I(), Xu(), uQ(), u$n(), IH(), qWo(), J1p = "WebWorker", eTp = ({
        worker: e
      }) => ({
        name: J1p,
        setupOnce: () => {
          (Array.isArray(e) ? e : [e]).forEach(t => Q1p(t));
        },
        addWorker: t => Q1p(t)
      });
    }
  }),
  tTp = {};