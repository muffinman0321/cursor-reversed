var vIv,
  _Iv,
  bIv,
  Rec,
  Pec,
  sMw = L({
    "browserTracingIntegration.js"() {
      E(), vh(), oZ(), hce(), qX(), QPw(), nMw(), uIv(), vIv = "BrowserTracing", _Iv = {
        ...y4t,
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
        ...TPs
      }, bIv = (t = {}) => {
        const e = {
            name: void 0,
            source: void 0
          },
          n = uS.document,
          {
            enableInp: i,
            enableElementTiming: r,
            enableLongTask: s,
            enableLongAnimationFrame: o,
            _experiments: {
              enableInteractions: a,
              enableStandaloneClsSpans: l,
              enableStandaloneLcpSpans: c
            },
            beforeStartSpan: u,
            idleTimeout: d,
            finalTimeout: h,
            childSpanTimeout: p,
            markBackgroundSpan: f,
            traceFetch: g,
            traceXHR: _,
            trackFetchStreamPerformance: b,
            shouldCreateSpanForRequest: y,
            enableHTTPTimings: S,
            ignoreResourceSpans: k,
            ignorePerformanceApiSpans: w,
            instrumentPageLoad: T,
            instrumentNavigation: I,
            detectRedirects: A,
            linkPreviousTrace: P,
            consistentTraceSampling: M,
            enableReportPageLoaded: N,
            onRequestSpanStart: O,
            onRequestSpanEnd: U
          } = {
            ..._Iv,
            ...t
          };
        let j, $, H;
        function W(z, K, G = !0) {
          const Y = K.op === "pageload",
            Q = K.name,
            X = u ? u(K) : K,
            ee = X.attributes || {};
          if (Q !== X.name && (ee[tF] = "custom", X.attributes = ee), !G) {
            const re = zje();
            POe({
              ...X,
              startTime: re
            }).end(re);
            return;
          }
          e.name = X.name, e.source = ee[tF];
          const te = SJn(X, {
            idleTimeout: d,
            finalTimeout: h,
            childSpanTimeout: p,
            disableAutoFinish: Y,
            beforeSpanEnd: re => {
              j?.(), Mhd(re, {
                recordClsOnPageloadSpan: !l,
                recordLcpOnPageloadSpan: !c,
                ignoreResourceSpans: k,
                ignorePerformanceApiSpans: w
              }), gIv(z, void 0);
              const se = qb(),
                oe = se.getPropagationContext();
              se.setPropagationContext({
                ...oe,
                traceId: te.spanContext().traceId,
                sampled: Kje(te),
                dsc: yke(re)
              }), Y && (H = void 0);
            },
            trimIdleSpanEndTimestamp: !N
          });
          Y && N && (H = te), gIv(z, te);
          function ie() {
            n && ["interactive", "complete"].includes(n.readyState) && z.emit("idleSpanEnableAutoFinish", te);
          }
          Y && !N && n && (n.addEventListener("readystatechange", () => {
            ie();
          }), ie());
        }
        return {
          name: vIv,
          setup(z) {
            if (gJn(), j = xhd({
              recordClsStandaloneSpans: l || !1,
              recordLcpStandaloneSpans: c || !1,
              client: z
            }), i && Chd(), r && Nhd(), o && t_.PerformanceObserver && PerformanceObserver.supportedEntryTypes && PerformanceObserver.supportedEntryTypes.includes("long-animation-frame") ? Rhd() : s && Ahd(), a && Phd(), A && n) {
              const G = () => {
                $ = R3();
              };
              addEventListener("click", G, {
                capture: !0
              }), addEventListener("keydown", G, {
                capture: !0,
                passive: !0
              });
            }
            function K() {
              const G = w4i(z);
              G && !zb(G).timestamp && (Bv && so.log(`[Tracing] Finishing current active span with op: ${zb(G).op}`), G.setAttribute(Vje, "cancelled"), G.end());
            }
            z.on("startNavigationSpan", (G, Y) => {
              if (lh() !== z) return;
              if (Y?.isRedirect) {
                Bv && so.warn("[Tracing] Detected redirect, navigation span will not be the root span, but a child span."), W(z, {
                  op: "navigation.redirect",
                  ...G
                }, !1);
                return;
              }
              $ = void 0, K(), sM().setPropagationContext({
                traceId: vke(),
                sampleRand: Math.random(),
                propagationSpanId: dY() ? void 0 : _ke()
              });
              const Q = qb();
              Q.setPropagationContext({
                traceId: vke(),
                sampleRand: Math.random(),
                propagationSpanId: dY() ? void 0 : _ke()
              }), Q.setSDKProcessingMetadata({
                normalizedRequest: void 0
              }), W(z, {
                op: "navigation",
                ...G,
                parentSpan: null,
                forceTransaction: !0
              });
            }), z.on("startPageLoadSpan", (G, Y = {}) => {
              if (lh() !== z) return;
              K();
              const Q = Y.sentryTrace || fIv("sentry-trace"),
                X = Y.baggage || fIv("baggage"),
                ee = t_r(Q, X),
                te = qb();
              te.setPropagationContext(ee), dY() || (te.getPropagationContext().propagationSpanId = _ke()), te.setSDKProcessingMetadata({
                normalizedRequest: oJl()
              }), W(z, {
                op: "pageload",
                ...G
              });
            }), z.on("endPageloadSpan", () => {
              N && H && (H.setAttribute(Vje, "reportPageLoaded"), H.end());
            });
          },
          afterAllSetup(z) {
            let K = fke();
            if (P !== "off" && ZPw(z, {
              linkPreviousTrace: P,
              consistentTraceSampling: M
            }), uS.location) {
              if (T) {
                const G = az();
                pIv(z, {
                  name: uS.location.pathname,
                  startTime: G ? G / 1e3 : void 0,
                  attributes: {
                    [tF]: "url",
                    [YE]: "auto.pageload.browser"
                  }
                });
              }
              I && j4t(({
                to: G,
                from: Y
              }) => {
                if (Y === void 0 && K?.indexOf(G) !== -1) {
                  K = void 0;
                  return;
                }
                K = void 0;
                const Q = npn(G),
                  X = w4i(z),
                  ee = X && A && rMw(X, $);
                mIv(z, {
                  name: Q?.pathname || uS.location.pathname,
                  attributes: {
                    [tF]: "url",
                    [YE]: "auto.navigation.browser"
                  }
                }, {
                  url: G,
                  isRedirect: ee
                });
              });
            }
            f && XPw(), a && iMw(z, d, h, p, e), i && Thd(), lIv(z, {
              traceFetch: g,
              traceXHR: _,
              trackFetchStreamPerformance: b,
              tracePropagationTargets: z.getOptions().tracePropagationTargets,
              shouldCreateSpanForRequest: y,
              enableHTTPTimings: S,
              onRequestSpanStart: O,
              onRequestSpanEnd: U
            });
          }
        };
      }, Rec = "_sentry_idleSpan", Pec = 1.5;
    }
  });
function oMw(t = lh()) {
  t?.emit("endPageloadSpan");
}
var aMw = L({
  "reportPageLoaded.js"() {
    E(), vh();
  }
});
function lMw(t) {
  const e = HN();
  if (e === t) return;
  const n = qb();
  t.end = new Proxy(t.end, {
    apply(i, r, s) {
      return Qxe(n, e), Reflect.apply(i, r, s);
    }
  }), Qxe(n, t);
}
var cMw = L({
  "setActiveSpan.js"() {
    E(), vh();
  }
});
function a6n(t) {
  return new Promise((e, n) => {
    t.oncomplete = t.onsuccess = () => e(t.result), t.onabort = t.onerror = () => n(t.error);
  });
}
function uMw(t, e) {
  const n = indexedDB.open(t);
  n.onupgradeneeded = () => n.result.createObjectStore(e);
  const i = a6n(n);
  return r => i.then(s => r(s.transaction(e, "readwrite").objectStore(e)));
}
function Mec(t) {
  return a6n(t.getAllKeys());
}
function dMw(t, e, n) {
  return t(i => Mec(i).then(r => {
    if (!(r.length >= n)) return i.put(e, Math.max(...r, 0) + 1), a6n(i.transaction);
  }));
}
function hMw(t, e, n) {
  return t(i => Mec(i).then(r => {
    if (!(r.length >= n)) return i.put(e, Math.min(...r, 0) - 1), a6n(i.transaction);
  }));
}
function pMw(t) {
  return t(e => Mec(e).then(n => {
    const i = n[0];
    if (i != null) return a6n(e.get(i)).then(r => (e.delete(i), a6n(e.transaction).then(() => r)));
  }));
}
function mMw(t) {
  let e;
  function n() {
    return e == null && (e = uMw(t.dbName || "sentry-offline", t.storeName || "queue")), e;
  }
  return {
    push: async i => {
      try {
        const r = await Yhn(i);
        await dMw(n(), r, t.maxQueueSize || 30);
      } catch {}
    },
    unshift: async i => {
      try {
        const r = await Yhn(i);
        await hMw(n(), r, t.maxQueueSize || 30);
      } catch {}
    },
    shift: async () => {
      try {
        const i = await pMw(n());
        if (i) return VAo(i);
      } catch {}
    }
  };
}
function fMw(t) {
  return e => {
    const n = t({
      ...e,
      createStore: mMw
    });
    return uS.addEventListener("online", async i => {
      await n.flush();
    }), n;
  };
}
function gMw(t = pJl) {
  return fMw(fld(t));
}
var vMw = L({
  "offline.js"() {
    E(), vh(), qX(), mJl();
  }
});
function _Mw(t) {
  return typeof t == "object" && t !== null && "getHighEntropyValues" in t;
}
function bMw(t) {
  return !("thread_metadata" in t);
}
function yMw(t) {
  return bMw(t) ? EMw(t) : t;
}
function SMw(t) {
  const e = t.contexts?.trace?.trace_id;
  return typeof e == "string" && e.length !== 32 && Bv && so.log(`[Profiling] Invalid traceId: ${e} on profiled event`), typeof e != "string" ? "" : e;
}
function kMw(t, e, n, i) {
  if (i.type !== "transaction") throw new TypeError("Profiling events may only be attached to transactions, this should never occur.");
  if (n == null) throw new TypeError(`Cannot construct profiling event envelope without a valid profile. Got ${n} instead.`);
  const r = SMw(i),
    s = yMw(n),
    o = e || (typeof i.start_timestamp == "number" ? i.start_timestamp * 1e3 : R3() * 1e3),
    a = typeof i.timestamp == "number" ? i.timestamp * 1e3 : R3() * 1e3;
  return {
    event_id: t,
    timestamp: new Date(o).toISOString(),
    platform: "javascript",
    version: "1",
    release: i.release || "",
    environment: i.environment || v4t,
    runtime: {
      name: "javascript",
      version: uS.navigator.userAgent
    },
    os: {
      name: Nec,
      version: Lec,
      build_number: IPs
    },
    device: {
      locale: EIv,
      model: Fec,
      manufacturer: IPs,
      architecture: Oec,
      is_emulator: !1
    },
    debug_meta: {
      images: SIv(n.resources)
    },
    profile: s,
    transactions: [{
      name: i.transaction || "",
      id: i.event_id || rM(),
      trace_id: r,
      active_thread_id: ndt,
      relative_start_ns: "0",
      relative_end_ns: ((a - o) * 1e6).toFixed(0)
    }]
  };
}
function wMw(t, e, n) {
  if (t == null) throw new TypeError(`Cannot construct profiling event envelope without a valid profile. Got ${t} instead.`);
  const i = TMw(t),
    r = e.getOptions(),
    s = e.getSdkMetadata?.()?.sdk;
  return {
    chunk_id: rM(),
    client_sdk: {
      name: s?.name ?? "sentry.javascript.browser",
      version: s?.version ?? "0.0.0"
    },
    profiler_id: n || rM(),
    platform: "javascript",
    version: "2",
    release: r.release ?? "",
    environment: r.environment ?? "production",
    debug_meta: {
      images: SIv(t.resources)
    },
    profile: i
  };
}
function CMw(t) {
  try {
    if (!t || typeof t != "object") return {
      reason: "chunk is not an object"
    };
    const e = i => typeof i == "string" && /^[a-f0-9]{32}$/.test(i);
    if (!e(t.profiler_id)) return {
      reason: "missing or invalid profiler_id"
    };
    if (!e(t.chunk_id)) return {
      reason: "missing or invalid chunk_id"
    };
    if (!t.client_sdk) return {
      reason: "missing client_sdk metadata"
    };
    const n = t.profile;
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
  } catch (e) {
    return {
      reason: `unknown validation error: ${e}`
    };
  }
}
function TMw(t) {
  const e = [];
  for (let a = 0; a < t.frames.length; a++) {
    const l = t.frames[a];
    l && (e[a] = {
      function: l.name,
      abs_path: typeof l.resourceId == "number" ? t.resources[l.resourceId] : void 0,
      lineno: l.line,
      colno: l.column
    });
  }
  const n = [];
  for (let a = 0; a < t.stacks.length; a++) {
    const l = t.stacks[a];
    if (!l) continue;
    const c = [];
    let u = l;
    for (; u;) c.push(u.frameId), u = u.parentId === void 0 ? void 0 : t.stacks[u.parentId];
    n[a] = c;
  }
  const i = az(),
    r = typeof performance.timeOrigin == "number" ? performance.timeOrigin : i || 0,
    s = r - (i || r),
    o = [];
  for (let a = 0; a < t.samples.length; a++) {
    const l = t.samples[a];
    if (!l) continue;
    const c = (r + (l.timestamp - s)) / 1e3;
    o[a] = {
      stack_id: l.stackId ?? 0,
      thread_id: ndt,
      timestamp: c
    };
  }
  return {
    frames: e,
    stacks: n,
    samples: o,
    thread_metadata: {
      [ndt]: {
        name: C4i
      }
    }
  };
}
function yIv(t) {
  return zb(t).op === "pageload";
}
function EMw(t) {
  let e,
    n = 0;
  const i = {
      samples: [],
      stacks: [],
      frames: [],
      thread_metadata: {
        [ndt]: {
          name: C4i
        }
      }
    },
    r = t.samples[0];
  if (!r) return i;
  const s = r.timestamp,
    o = az(),
    a = typeof performance.timeOrigin == "number" ? performance.timeOrigin : o || 0,
    l = a - (o || a);
  return t.samples.forEach((c, u) => {
    if (c.stackId === void 0) {
      e === void 0 && (e = n, i.stacks[e] = [], n++), i.samples[u] = {
        elapsed_since_start_ns: ((c.timestamp + l - s) * Dec).toFixed(0),
        stack_id: e,
        thread_id: ndt
      };
      return;
    }
    let d = t.stacks[c.stackId];
    const h = [];
    for (; d;) {
      h.push(d.frameId);
      const f = t.frames[d.frameId];
      f && i.frames[d.frameId] === void 0 && (i.frames[d.frameId] = {
        function: f.name,
        abs_path: typeof f.resourceId == "number" ? t.resources[f.resourceId] : void 0,
        lineno: f.line,
        colno: f.column
      }), d = d.parentId === void 0 ? void 0 : t.stacks[d.parentId];
    }
    const p = {
      elapsed_since_start_ns: ((c.timestamp + l - s) * Dec).toFixed(0),
      stack_id: n,
      thread_id: ndt
    };
    i.stacks[n] = h, i.samples[u] = p, n++;
  }), i;
}
function IMw(t, e) {
  if (!e.length) return t;
  for (const n of e) t[1].push([{
    type: "profile"
  }, n]);
  return t;
}
function xMw(t) {
  const e = [];
  return Yje(t, (n, i) => {
    if (i === "transaction") for (let r = 1; r < n.length; r++) n[r]?.contexts?.profile?.profile_id && e.push(n[r]);
  }), e;
}
function SIv(t) {
  const i = lh()?.getOptions()?.stackParser;
  return i ? hRo(i, t) : [];
}
function kIv(t) {
  return typeof t != "number" && typeof t != "boolean" || typeof t == "number" && isNaN(t) ? (Bv && so.warn(`[Profiling] Invalid sample rate. Sample rate must be a boolean or a number between 0 and 1. Got ${JSON.stringify(t)} of type ${JSON.stringify(typeof t)}.`), !1) : t === !0 || t === !1 ? !0 : t < 0 || t > 1 ? (Bv && so.warn(`[Profiling] Invalid sample rate. Sample rate must be between 0 and 1. Got ${t}.`), !1) : !0;
}
function AMw(t) {
  return t.samples.length < 2 ? (Bv && so.log("[Profiling] Discarding profile because it contains less than 2 samples"), !1) : t.frames.length ? !0 : (Bv && so.log("[Profiling] Discarding profile because it contains no frames"), !1);
}
function RMw(t) {
  return typeof t == "function";
}
function wIv() {
  const t = uS.Profiler;
  if (!RMw(t)) {
    Bv && so.log("[Profiling] Profiling is not supported by this browser, Profiler interface missing on window object.");
    return;
  }
  const e = 10,
    n = Math.floor(Uec / e);
  try {
    return new t({
      sampleInterval: e,
      maxBufferSize: n
    });
  } catch {
    Bv && (so.log("[Profiling] Failed to initialize the Profiling constructor, this is likely due to a missing 'Document-Policy': 'js-profiling' header."), so.log("[Profiling] Disabling profiling for current user session.")), xPs = !0;
  }
}
function CIv(t) {
  if (xPs) return Bv && so.log("[Profiling] Profiling has been disabled for the duration of the current user session."), !1;
  if (!t.isRecording()) return Bv && so.log("[Profiling] Discarding profile because root span was not sampled."), !1;
  const n = lh()?.getOptions();
  if (!n) return Bv && so.log("[Profiling] Profiling disabled, no options found."), !1;
  const i = n.profilesSampleRate;
  return kIv(i) ? i ? (i === !0 ? !0 : Math.random() < i) ? !0 : (Bv && so.log(`[Profiling] Discarding profile because it's not included in the random sample (sampling rate = ${Number(i)})`), !1) : (Bv && so.log("[Profiling] Discarding profile because a negative sampling decision was inherited or profileSampleRate is set to 0"), !1) : (Bv && so.warn("[Profiling] Discarding profile because of invalid sample rate."), !1);
}
function PMw(t) {
  if (xPs) return Bv && so.log("[Profiling] Profiling has been disabled for the duration of the current user session."), !1;
  if (t.profileLifecycle !== "trace") return !1;
  const e = t.profileSessionSampleRate;
  return kIv(e) ? e ? Math.random() <= e : (Bv && so.log("[Profiling] Discarding profile because profileSessionSampleRate is not defined or set to 0"), !1) : (Bv && so.warn("[Profiling] Discarding profile because of invalid profileSessionSampleRate."), !1);
}
function EPs(t) {
  return typeof t.profilesSampleRate < "u";
}
function MMw(t, e, n, i) {
  return AMw(n) ? kMw(t, e, n, i) : null;
}
function DMw() {
  return jRt.size;
}
function NMw(t) {
  const e = jRt.get(t);
  return e && jRt.delete(t), e;
}
function LMw(t, e) {
  if (jRt.set(t, e), jRt.size > 30) {
    const n = jRt.keys().next().value;
    n !== void 0 && jRt.delete(n);
  }
}
function OMw(t) {
  return !t?.contexts?.profile || !t.contexts || (t.contexts.trace = {
    ...(t.contexts?.trace ?? {}),
    data: {
      ...(t.contexts?.trace?.data ?? {}),
      "thread.id": ndt,
      "thread.name": C4i
    }
  }, t.spans?.forEach(e => {
    e.data = {
      ...(e.data || {}),
      "thread.id": ndt,
      "thread.name": C4i
    };
  })), t;
}
var Dec,
  TIv,
  ndt,
  C4i,
  T4i,
  Nec,
  Lec,
  Oec,
  IPs,
  Fec,
  EIv,
  Bec,
  xPs,
  Uec,
  jRt,
  jec = L({
    "utils.js"() {
      E(), vh(), hce(), qX(), Dec = 1e6, TIv = "window" in t_ && t_.window === t_ && typeof importScripts > "u", ndt = String(0), C4i = TIv ? "main" : "worker", T4i = uS.navigator, Nec = "", Lec = "", Oec = "", IPs = T4i?.userAgent || "", Fec = "", EIv = T4i?.language || T4i?.languages?.[0] || "", Bec = T4i?.userAgentData, _Mw(Bec) && Bec.getHighEntropyValues(["architecture", "model", "platform", "platformVersion", "fullVersionList"]).then(t => {
        if (Nec = t.platform || "", Oec = t.architecture || "", Fec = t.model || "", Lec = t.platformVersion || "", t.fullVersionList?.length) {
          const e = t.fullVersionList[t.fullVersionList.length - 1];
          IPs = `${e.brand} ${e.version}`;
        }
      }).catch(t => {}), xPs = !1, Uec = 3e4, jRt = new Map();
    }
  }),
  IIv,
  xIv,
  AIv,
  FMw = L({
    "traceLifecycleProfiler.js"() {
      E(), vh(), hce(), jec(), IIv = 6e4, xIv = 3e5, AIv = class {
        constructor() {
          this._client = void 0, this._profiler = void 0, this._chunkTimer = void 0, this._activeRootSpanIds = new Set(), this._rootSpanTimeouts = new Map(), this._profilerId = void 0, this._isRunning = !1, this._sessionSampled = !1;
        }
        initialize(t, e) {
          this._profilerId = rM(), Bv && so.log("[Profiling] Initializing profiler (lifecycle='trace')."), this._client = t, this._sessionSampled = e, t.on("spanStart", n => {
            if (!this._sessionSampled) {
              Bv && so.log("[Profiling] Session not sampled because of negative sampling decision.");
              return;
            }
            if (n !== $N(n)) return;
            if (!n.isRecording()) {
              Bv && so.log("[Profiling] Discarding profile because root span was not sampled.");
              return;
            }
            Zge().setContext("profile", {
              profiler_id: this._profilerId
            });
            const i = n.spanContext().spanId;
            if (!i || this._activeRootSpanIds.has(i)) return;
            this._activeRootSpanIds.add(i);
            const r = this._activeRootSpanIds.size,
              s = setTimeout(() => {
                this._onRootSpanTimeout(i);
              }, xIv);
            this._rootSpanTimeouts.set(i, s), r === 1 && (Bv && so.log(`[Profiling] Root span with ID ${i} started. Will continue profiling for as long as there are active root spans (currently: ${r}).`), this.start());
          }), t.on("spanEnd", n => {
            if (!this._sessionSampled) return;
            const i = n.spanContext().spanId;
            if (!i || !this._activeRootSpanIds.has(i)) return;
            this._activeRootSpanIds.delete(i);
            const r = this._activeRootSpanIds.size;
            Bv && so.log(`[Profiling] Root span with ID ${i} ended. Will continue profiling for as long as there are active root spans (currently: ${r}).`), r === 0 && (this._collectCurrentChunk().catch(s => {
              Bv && so.error("[Profiling] Failed to collect current profile chunk on `spanEnd`:", s);
            }), this.stop());
          });
        }
        notifyRootSpanActive(t) {
          if (!this._sessionSampled) return;
          const e = t.spanContext().spanId;
          if (!e || this._activeRootSpanIds.has(e)) return;
          this._activeRootSpanIds.add(e);
          const n = this._activeRootSpanIds.size;
          n === 1 && (Bv && so.log("[Profiling] Detected already active root span during setup. Active root spans now:", n), this.start());
        }
        start() {
          if (!this._isRunning) {
            if (this._isRunning = !0, Bv && so.log("[Profiling] Started profiling with profile ID:", this._profilerId), this._startProfilerInstance(), !this._profiler) {
              Bv && so.log("[Profiling] Stopping trace lifecycle profiling."), this._resetProfilerInfo();
              return;
            }
            this._startPeriodicChunking();
          }
        }
        stop() {
          this._isRunning && (this._isRunning = !1, this._chunkTimer && (clearTimeout(this._chunkTimer), this._chunkTimer = void 0), this._clearAllRootSpanTimeouts(), this._collectCurrentChunk().catch(t => {
            Bv && so.error("[Profiling] Failed to collect current profile chunk on `stop()`:", t);
          }));
        }
        _resetProfilerInfo() {
          this._isRunning = !1, Zge().setContext("profile", {});
        }
        _clearAllRootSpanTimeouts() {
          this._rootSpanTimeouts.forEach(t => clearTimeout(t)), this._rootSpanTimeouts.clear();
        }
        _startProfilerInstance() {
          if (this._profiler?.stopped === !1) return;
          const t = wIv();
          if (!t) {
            Bv && so.log("[Profiling] Failed to start JS Profiler in trace lifecycle.");
            return;
          }
          this._profiler = t;
        }
        _startPeriodicChunking() {
          this._isRunning && (this._chunkTimer = setTimeout(() => {
            if (this._collectCurrentChunk().catch(t => {
              Bv && so.error("[Profiling] Failed to collect current profile chunk during periodic chunking:", t);
            }), this._isRunning) {
              if (this._startProfilerInstance(), !this._profiler) {
                this._resetProfilerInfo();
                return;
              }
              this._startPeriodicChunking();
            }
          }, IIv));
        }
        _onRootSpanTimeout(t) {
          if (!this._rootSpanTimeouts.has(t) || (this._rootSpanTimeouts.delete(t), !this._activeRootSpanIds.has(t))) return;
          Bv && so.log(`[Profiling] Reached 5-minute timeout for root span ${t}. You likely started a manual root span that never called \`.end()\`.`), this._activeRootSpanIds.delete(t), this._activeRootSpanIds.size === 0 && this.stop();
        }
        async _collectCurrentChunk() {
          const t = this._profiler;
          if (this._profiler = void 0, !!t) try {
            const e = await t.stop(),
              n = wMw(e, this._client, this._profilerId),
              i = CMw(n);
            if ("reason" in i) {
              Bv && so.log("[Profiling] Discarding invalid profile chunk (this is probably a bug in the SDK):", i.reason);
              return;
            }
            this._sendProfileChunk(n), Bv && so.log("[Profiling] Collected browser profile chunk.");
          } catch (e) {
            Bv && so.log("[Profiling] Error while stopping JS Profiler for chunk:", e);
          }
        }
        _sendProfileChunk(t) {
          const e = this._client,
            n = Xhn(e.getSdkMetadata?.()),
            i = e.getDsn(),
            r = e.getOptions().tunnel,
            s = Tde({
              event_id: rM(),
              sent_at: new Date().toISOString(),
              ...(n && {
                sdk: n
              }),
              ...(!!r && i && {
                dsn: bke(i)
              })
            }, [[{
              type: "profile_chunk"
            }, t]]);
          e.sendEnvelope(s).then(null, o => {
            Bv && so.error("Error while sending profile chunk envelope:", o);
          });
        }
      };
    }
  });
function RIv(t) {
  let e;
  yIv(t) && (e = R3() * 1e3);
  const n = wIv();
  if (!n) return;
  Bv && so.log(`[Profiling] started profiling span: ${zb(t).description}`);
  const i = rM();
  let r = null;
  qb().setContext("profile", {
    profile_id: i,
    start_timestamp: e
  });
  async function s() {
    if (t && n) {
      if (r) {
        Bv && so.log("[Profiling] profile for:", zb(t).description, "already exists, returning early");
        return;
      }
      return n.stop().then(c => {
        if (o && (uS.clearTimeout(o), o = void 0), Bv && so.log(`[Profiling] stopped profiling of span: ${zb(t).description}`), !c) {
          Bv && so.log(`[Profiling] profiler returned null profile for: ${zb(t).description}`, "this may indicate an overlapping span or a call to stopProfiling with a profile title that was never started");
          return;
        }
        r = c, LMw(i, c);
      }).catch(c => {
        Bv && so.log("[Profiling] error while stopping profiler:", c);
      });
    }
  }
  let o = uS.setTimeout(() => {
    Bv && so.log("[Profiling] max profile duration elapsed, stopping profiling for:", zb(t).description), s();
  }, Uec);
  const a = t.end.bind(t);
  function l() {
    return t ? (s().then(() => {
      a();
    }, () => {
      a();
    }), t) : a();
  }
  t.end = l;
}
var BMw = L({
    "startProfileForSpan.js"() {
      E(), vh(), hce(), qX(), jec();
    }
  }),
  PIv,
  MIv,
  DIv,
  UMw = L({
    "integration.js"() {
      E(), vh(), hce(), qX(), FMw(), BMw(), jec(), PIv = "BrowserProfiling", MIv = () => ({
        name: PIv,
        setup(t) {
          const e = t.getOptions();
          if (!EPs(e) && !e.profileLifecycle && (e.profileLifecycle = "manual"), EPs(e) && !e.profilesSampleRate) {
            Bv && so.log("[Profiling] Profiling disabled, no profiling options found.");
            return;
          }
          const n = HN(),
            i = n && $N(n);
          if (EPs(e) && e.profileSessionSampleRate !== void 0 && Bv && so.warn("[Profiling] Both legacy profiling (`profilesSampleRate`) and UI profiling settings are defined. `profileSessionSampleRate` has no effect when legacy profiling is enabled."), EPs(e)) i && yIv(i) && CIv(i) && RIv(i), t.on("spanStart", r => {
            r === $N(r) && CIv(r) && RIv(r);
          }), t.on("beforeEnvelope", r => {
            if (!DMw()) return;
            const s = xMw(r);
            if (!s.length) return;
            const o = [];
            for (const a of s) {
              const l = a?.contexts,
                c = l?.profile?.profile_id,
                u = l?.profile?.start_timestamp;
              if (typeof c != "string") {
                Bv && so.log("[Profiling] cannot find profile for a span without a profile context");
                continue;
              }
              if (!c) {
                Bv && so.log("[Profiling] cannot find profile for a span without a profile context");
                continue;
              }
              l?.profile && delete l.profile;
              const d = NMw(c);
              if (!d) {
                Bv && so.log(`[Profiling] Could not retrieve profile for span: ${c}`);
                continue;
              }
              const h = MMw(c, u, d, a);
              h && o.push(h);
            }
            IMw(r, o);
          });else {
            const r = PMw(e);
            if (r || Bv && so.log("[Profiling] Session not sampled. Skipping lifecycle profiler initialization."), e.profileLifecycle === "trace") {
              if (!dY(e)) {
                Bv && so.warn("[Profiling] `profileLifecycle` is 'trace' but tracing is disabled. Set a `tracesSampleRate` or `tracesSampler` to enable span tracing.");
                return;
              }
              const o = new AIv();
              o.initialize(t, r), i && o.notifyRootSpanActive(i), uS.setTimeout(() => {
                const a = HN(),
                  l = a && $N(a);
                l && o.notifyRootSpanActive(l);
              }, 0);
            }
          }
        },
        processEvent(t) {
          return OMw(t);
        }
      }), DIv = MIv;
    }
  });
function jMw() {
  return {
    name: "sentry-flag-auditor",
    type: "flag-used",
    synchronous: !0,
    method: (t, e, n) => {
      F_t(t, e.value), B_t(t, e.value);
    }
  };
}
var NIv,
  $Mw = L({
    "integration.js"() {
      E(), vh(), NIv = () => ({
        name: "LaunchDarkly",
        processEvent(t, e, n) {
          return x4t(t);
        }
      });
    }
  }),
  LIv,
  OIv,
  HMw = L({
    "integration.js"() {
      E(), vh(), LIv = () => ({
        name: "OpenFeature",
        processEvent(t, e, n) {
          return x4t(t);
        }
      }), OIv = class {
        after(t, e) {
          F_t(e.flagKey, e.value), B_t(e.flagKey, e.value);
        }
        error(t, e, n) {
          F_t(t.flagKey, t.defaultValue), B_t(t.flagKey, t.defaultValue);
        }
      };
    }
  });
function WMw(t) {
  return function (...e) {
    const n = e[0],
      i = t.apply(this, e);
    return typeof n == "string" && typeof i == "boolean" ? (F_t(n, i), B_t(n, i)) : Bv && so.error(`[Feature Flags] UnleashClient.isEnabled does not match expected signature. arg0: ${n} (${typeof n}), result: ${i} (${typeof i})`), i;
  };
}
var FIv,
  GMw = L({
    "integration.js"() {
      E(), vh(), hce(), FIv = ({
        featureFlagClientClass: t
      }) => ({
        name: "Unleash",
        setupOnce() {
          const e = t.prototype;
          cD(e, "isEnabled", WMw);
        },
        processEvent(e, n, i) {
          return x4t(e);
        }
      });
    }
  }),
  BIv,
  qMw = L({
    "integration.js"() {
      E(), vh(), BIv = ({
        growthbookClass: t
      }) => p2o({
        growthbookClass: t
      });
    }
  }),
  UIv,
  zMw = L({
    "integration.js"() {
      E(), vh(), UIv = ({
        featureFlagClient: t
      }) => ({
        name: "Statsig",
        setup(e) {
          t.on("gate_evaluation", n => {
            F_t(n.gate.name, n.gate.value), B_t(n.gate.name, n.gate.value);
          });
        },
        processEvent(e, n, i) {
          return x4t(e);
        }
      });
    }
  });
async function VMw() {
  const t = lh();
  if (!t) return "no-client-active";
  if (!t.getDsn()) return "no-dsn-configured";
  try {
    await nRo(() => fetch("https://o447951.ingest.sentry.io/api/4509632503087104/envelope/?sentry_version=7&sentry_key=c1dfb07d783ad5325c245c1fd3725390&sentry_client=sentry.javascript.browser%2F1.33.7", {
      body: "{}",
      method: "POST",
      mode: "cors",
      credentials: "omit"
    }));
  } catch {
    return "sentry-unreachable";
  }
}
var KMw = L({
  "diagnose-sdk.js"() {
    E(), vh();
  }
});
function jIv(t) {
  t.addEventListener("message", e => {
    QMw(e.data) && (e.stopImmediatePropagation(), e.data._sentryDebugIds && (Bv && so.log("Sentry debugId web worker message received", e.data), uS._sentryDebugIds = {
      ...e.data._sentryDebugIds,
      ...uS._sentryDebugIds
    }), e.data._sentryWorkerError && (Bv && so.log("Sentry worker rejection message received", e.data._sentryWorkerError), YMw(e.data._sentryWorkerError)));
  });
}
function YMw(t) {
  const e = lh();
  if (!e) return;
  const n = e.getOptions().stackParser,
    i = e.getOptions().attachStacktrace,
    r = t.reason,
    s = mke(r) ? gCv(r) : X2s(n, r, void 0, i, !0);
  s.level = "error", t.filename && (s.contexts = {
    ...s.contexts,
    worker: {
      filename: t.filename
    }
  }), kke(s, {
    originalException: r,
    mechanism: {
      handled: !1,
      type: "auto.browser.web_worker.onunhandledrejection"
    }
  }), Bv && so.log("Captured worker unhandled rejection", r);
}
function XMw({
  self: t
}) {
  t.postMessage({
    _sentryMessage: !0,
    _sentryDebugIds: t._sentryDebugIds ?? void 0
  }), t.addEventListener("unhandledrejection", e => {
    const i = {
      reason: fCv(e),
      filename: t.location?.href
    };
    t.postMessage({
      _sentryMessage: !0,
      _sentryWorkerError: i
    }), Bv && so.log("[Sentry Worker] Forwarding unhandled rejection to parent", i);
  }), Bv && so.log("[Sentry Worker] Registered worker with unhandled rejection handling");
}
function QMw(t) {
  if (!Ase(t) || t._sentryMessage !== !0) return !1;
  const e = "_sentryDebugIds" in t,
    n = "_sentryWorkerError" in t;
  return !(!e && !n || e && !(Ase(t._sentryDebugIds) || t._sentryDebugIds === void 0) || n && !Ase(t._sentryWorkerError));
}
var $Iv,
  HIv,
  ZMw = L({
    "webWorker.js"() {
      E(), vh(), hce(), a4i(), qX(), CJl(), $Iv = "WebWorker", HIv = ({
        worker: t
      }) => ({
        name: $Iv,
        setupOnce: () => {
          (Array.isArray(t) ? t : [t]).forEach(e => jIv(e));
        },
        addWorker: e => jIv(e)
      });
    }
  }),
  WIv = {};