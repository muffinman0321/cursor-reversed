function tub(t) {
  if (pFc) return h_ && so.log("[Profiling] Profiling has been disabled for the duration of the current user session."), !1;
  if (!t.isRecording()) return h_ && so.log("[Profiling] Discarding profile because root span was not sampled."), !1;
  const n = lh()?.getOptions();
  if (!n) return h_ && so.log("[Profiling] Profiling disabled, no options found."), !1;
  const i = n.profilesSampleRate;
  return Zcb(i) ? i ? (i === !0 ? !0 : Math.random() < i) ? !0 : (h_ && so.log(`[Profiling] Discarding profile because it's not included in the random sample (sampling rate = ${Number(i)})`), !1) : (h_ && so.log("[Profiling] Discarding profile because a negative sampling decision was inherited or profileSampleRate is set to 0"), !1) : (h_ && so.warn("[Profiling] Discarding profile because of invalid sample rate."), !1);
}
function DdE(t) {
  if (pFc) return h_ && so.log("[Profiling] Profiling has been disabled for the duration of the current user session."), !1;
  if (t.profileLifecycle !== "trace") return !1;
  const e = t.profileSessionSampleRate;
  return Zcb(e) ? e ? Math.random() <= e : (h_ && so.log("[Profiling] Discarding profile because profileSessionSampleRate is not defined or set to 0"), !1) : (h_ && so.warn("[Profiling] Discarding profile because of invalid profileSessionSampleRate."), !1);
}
function bqs(t) {
  return typeof t.profilesSampleRate < "u";
}
function NdE(t, e, n, i) {
  return PdE(n) ? CdE(t, e, n, i) : null;
}
var Arn = new Map();
function LdE() {
  return Arn.size;
}
function OdE(t) {
  const e = Arn.get(t);
  return e && Arn.delete(t), e;
}
function FdE(t, e) {
  if (Arn.set(t, e), Arn.size > 30) {
    const n = Arn.keys().next().value;
    n !== void 0 && Arn.delete(n);
  }
}
function BdE(t) {
  return !t?.contexts?.profile || !t.contexts || (t.contexts.trace = {
    ...(t.contexts?.trace ?? {}),
    data: {
      ...(t.contexts?.trace?.data ?? {}),
      "thread.id": qDt,
      "thread.name": vqs
    }
  }, t.spans?.forEach(e => {
    e.data = {
      ...(e.data || {}),
      "thread.id": qDt,
      "thread.name": vqs
    };
  })), t;
}
var UdE = 6e4,
  jdE = 3e5,
  $dE = class {
    constructor() {
      this._client = void 0, this._profiler = void 0, this._chunkTimer = void 0, this._activeRootSpanIds = new Set(), this._rootSpanTimeouts = new Map(), this._profilerId = void 0, this._isRunning = !1, this._sessionSampled = !1;
    }
    initialize(t, e) {
      this._profilerId = rM(), h_ && so.log("[Profiling] Initializing profiler (lifecycle='trace')."), this._client = t, this._sessionSampled = e, t.on("spanStart", n => {
        if (!this._sessionSampled) {
          h_ && so.log("[Profiling] Session not sampled because of negative sampling decision.");
          return;
        }
        if (n !== $N(n)) return;
        if (!n.isRecording()) {
          h_ && so.log("[Profiling] Discarding profile because root span was not sampled.");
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
          }, jdE);
        this._rootSpanTimeouts.set(i, s), r === 1 && (h_ && so.log(`[Profiling] Root span with ID ${i} started. Will continue profiling for as long as there are active root spans (currently: ${r}).`), this.start());
      }), t.on("spanEnd", n => {
        if (!this._sessionSampled) return;
        const i = n.spanContext().spanId;
        if (!i || !this._activeRootSpanIds.has(i)) return;
        this._activeRootSpanIds.delete(i);
        const r = this._activeRootSpanIds.size;
        h_ && so.log(`[Profiling] Root span with ID ${i} ended. Will continue profiling for as long as there are active root spans (currently: ${r}).`), r === 0 && (this._collectCurrentChunk().catch(s => {
          h_ && so.error("[Profiling] Failed to collect current profile chunk on `spanEnd`:", s);
        }), this.stop());
      });
    }
    notifyRootSpanActive(t) {
      if (!this._sessionSampled) return;
      const e = t.spanContext().spanId;
      if (!e || this._activeRootSpanIds.has(e)) return;
      this._activeRootSpanIds.add(e);
      const n = this._activeRootSpanIds.size;
      n === 1 && (h_ && so.log("[Profiling] Detected already active root span during setup. Active root spans now:", n), this.start());
    }
    start() {
      if (!this._isRunning) {
        if (this._isRunning = !0, h_ && so.log("[Profiling] Started profiling with profile ID:", this._profilerId), this._startProfilerInstance(), !this._profiler) {
          h_ && so.log("[Profiling] Stopping trace lifecycle profiling."), this._resetProfilerInfo();
          return;
        }
        this._startPeriodicChunking();
      }
    }
    stop() {
      this._isRunning && (this._isRunning = !1, this._chunkTimer && (clearTimeout(this._chunkTimer), this._chunkTimer = void 0), this._clearAllRootSpanTimeouts(), this._collectCurrentChunk().catch(t => {
        h_ && so.error("[Profiling] Failed to collect current profile chunk on `stop()`:", t);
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
      const t = eub();
      if (!t) {
        h_ && so.log("[Profiling] Failed to start JS Profiler in trace lifecycle.");
        return;
      }
      this._profiler = t;
    }
    _startPeriodicChunking() {
      this._isRunning && (this._chunkTimer = setTimeout(() => {
        if (this._collectCurrentChunk().catch(t => {
          h_ && so.error("[Profiling] Failed to collect current profile chunk during periodic chunking:", t);
        }), this._isRunning) {
          if (this._startProfilerInstance(), !this._profiler) {
            this._resetProfilerInfo();
            return;
          }
          this._startPeriodicChunking();
        }
      }, UdE));
    }
    _onRootSpanTimeout(t) {
      if (!this._rootSpanTimeouts.has(t) || (this._rootSpanTimeouts.delete(t), !this._activeRootSpanIds.has(t))) return;
      h_ && so.log(`[Profiling] Reached 5-minute timeout for root span ${t}. You likely started a manual root span that never called \`.end()\`.`), this._activeRootSpanIds.delete(t), this._activeRootSpanIds.size === 0 && this.stop();
    }
    async _collectCurrentChunk() {
      const t = this._profiler;
      if (this._profiler = void 0, !!t) try {
        const e = await t.stop(),
          n = TdE(e, this._client, this._profilerId),
          i = EdE(n);
        if ("reason" in i) {
          h_ && so.log("[Profiling] Discarding invalid profile chunk (this is probably a bug in the SDK):", i.reason);
          return;
        }
        this._sendProfileChunk(n), h_ && so.log("[Profiling] Collected browser profile chunk.");
      } catch (e) {
        h_ && so.log("[Profiling] Error while stopping JS Profiler for chunk:", e);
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
        h_ && so.error("Error while sending profile chunk envelope:", o);
      });
    }
  };
E(), vh();
function nub(t) {
  let e;
  Xcb(t) && (e = R3() * 1e3);
  const n = eub();
  if (!n) return;
  h_ && so.log(`[Profiling] started profiling span: ${zb(t).description}`);
  const i = rM();
  let r = null;
  qb().setContext("profile", {
    profile_id: i,
    start_timestamp: e
  });
  async function s() {
    if (t && n) {
      if (r) {
        h_ && so.log("[Profiling] profile for:", zb(t).description, "already exists, returning early");
        return;
      }
      return n.stop().then(c => {
        if (o && (jw.clearTimeout(o), o = void 0), h_ && so.log(`[Profiling] stopped profiling of span: ${zb(t).description}`), !c) {
          h_ && so.log(`[Profiling] profiler returned null profile for: ${zb(t).description}`, "this may indicate an overlapping span or a call to stopProfiling with a profile title that was never started");
          return;
        }
        r = c, FdE(i, c);
      }).catch(c => {
        h_ && so.log("[Profiling] error while stopping profiler:", c);
      });
    }
  }
  let o = jw.setTimeout(() => {
    h_ && so.log("[Profiling] max profile duration elapsed, stopping profiling for:", zb(t).description), s();
  }, Jcb);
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
var HdE = "BrowserProfiling",
  WdE = () => ({
    name: HdE,
    setup(t) {
      const e = t.getOptions();
      if (!bqs(e) && !e.profileLifecycle && (e.profileLifecycle = "manual"), bqs(e) && !e.profilesSampleRate) {
        h_ && so.log("[Profiling] Profiling disabled, no profiling options found.");
        return;
      }
      const n = HN(),
        i = n && $N(n);
      if (bqs(e) && e.profileSessionSampleRate !== void 0 && h_ && so.warn("[Profiling] Both legacy profiling (`profilesSampleRate`) and UI profiling settings are defined. `profileSessionSampleRate` has no effect when legacy profiling is enabled."), bqs(e)) i && Xcb(i) && tub(i) && nub(i), t.on("spanStart", r => {
        r === $N(r) && tub(r) && nub(r);
      }), t.on("beforeEnvelope", r => {
        if (!LdE()) return;
        const s = RdE(r);
        if (!s.length) return;
        const o = [];
        for (const a of s) {
          const l = a?.contexts,
            c = l?.profile?.profile_id,
            u = l?.profile?.start_timestamp;
          if (typeof c != "string") {
            h_ && so.log("[Profiling] cannot find profile for a span without a profile context");
            continue;
          }
          if (!c) {
            h_ && so.log("[Profiling] cannot find profile for a span without a profile context");
            continue;
          }
          l?.profile && delete l.profile;
          const d = OdE(c);
          if (!d) {
            h_ && so.log(`[Profiling] Could not retrieve profile for span: ${c}`);
            continue;
          }
          const h = NdE(c, u, d, a);
          h && o.push(h);
        }
        AdE(r, o);
      });else {
        const r = DdE(e);
        if (r || h_ && so.log("[Profiling] Session not sampled. Skipping lifecycle profiler initialization."), e.profileLifecycle === "trace") {
          if (!dY(e)) {
            h_ && so.warn("[Profiling] `profileLifecycle` is 'trace' but tracing is disabled. Set a `tracesSampleRate` or `tracesSampler` to enable span tracing.");
            return;
          }
          const o = new $dE();
          o.initialize(t, r), i && o.notifyRootSpanActive(i), jw.setTimeout(() => {
            const a = HN(),
              l = a && $N(a);
            l && o.notifyRootSpanActive(l);
          }, 0);
        }
      }
    },
    processEvent(t) {
      return BdE(t);
    }
  }),
  iub = WdE;
E(), vh(), E(), vh();
var GdE = "WebWorker",
  qdE = ({
    worker: t
  }) => ({
    name: GdE,
    setupOnce: () => {
      (Array.isArray(t) ? t : [t]).forEach(e => rub(e));
    },
    addWorker: e => rub(e)
  });
function rub(t) {
  t.addEventListener("message", e => {
    KdE(e.data) && (e.stopImmediatePropagation(), e.data._sentryDebugIds && (h_ && so.log("Sentry debugId web worker message received", e.data), jw._sentryDebugIds = {
      ...e.data._sentryDebugIds,
      ...jw._sentryDebugIds
    }), e.data._sentryWorkerError && (h_ && so.log("Sentry worker rejection message received", e.data._sentryWorkerError), zdE(e.data._sentryWorkerError)));
  });
}
function zdE(t) {
  const e = lh();
  if (!e) return;
  const n = e.getOptions().stackParser,
    i = e.getOptions().attachStacktrace,
    r = t.reason,
    s = mke(r) ? vcb(r) : gqs(n, r, void 0, i, !0);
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
  }), h_ && so.log("Captured worker unhandled rejection", r);
}
function VdE({
  self: t
}) {
  t.postMessage({
    _sentryMessage: !0,
    _sentryDebugIds: t._sentryDebugIds ?? void 0
  }), t.addEventListener("unhandledrejection", e => {
    const i = {
      reason: gcb(e),
      filename: t.location?.href
    };
    t.postMessage({
      _sentryMessage: !0,
      _sentryWorkerError: i
    }), h_ && so.log("[Sentry Worker] Forwarding unhandled rejection to parent", i);
  }), h_ && so.log("[Sentry Worker] Registered worker with unhandled rejection handling");
}
function KdE(t) {
  if (!Ase(t) || t._sentryMessage !== !0) return !1;
  const e = "_sentryDebugIds" in t,
    n = "_sentryWorkerError" in t;
  return !(!e && !n || e && !(Ase(t._sentryDebugIds) || t._sentryDebugIds === void 0) || n && !Ase(t._sentryWorkerError));
}
E(), vh(), E(), vh();
function mFc() {
  const t = Zge().getScopeData(),
    e = sM().getScopeData(),
    n = qb().getScopeData();
  return $et(t, e), $et(t, n), t.eventProcessors = [], t;
}
function YdE(t) {
  sM().addScopeListener(e => {
    const n = mFc();
    t(n, e);
  }), qb().addScopeListener(e => {
    const n = mFc();
    t(n, e);
  }), Zge().addScopeListener(e => {
    const n = mFc();
    t(n, e);
  });
}
var sub = () => ({
  name: "ScopeToMain",
  setup(t) {
    const e = mqs(t);
    YdE((n, i) => {
      e.sendScope(JSON.stringify(wte(n, 20, 2e3))), i.clearBreadcrumbs(), i.clearAttachments();
    });
  }
});
E(), vh();
var XdE = t => {
  const e = t?.threshold ?? 1e3,
    n = t?.pollInterval || e / 2;
  return {
    name: "EventLoopBlockRenderer",
    setup(i) {
      const r = {
          pollInterval: n,
          anrThreshold: e,
          captureStackTrace: !0,
          ...t
        },
        s = mqs(i);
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
E(), vh();
function oub(t) {
  let e;
  return epn(t, async n => (e || (e = mqs()), e.sendEnvelope(n.body), {
    statusCode: 200
  }));
}
E(), vh();
var QdE = 50,
  [, ZdE] = oFc,
  [, JdE] = Fdd(),
  aub = (t, e = 0) => {
    const n = [];
    for (const i of t.split(`
`).slice(e)) {
      const r = ZdE(i),
        s = JdE(i);
      if (r && s?.in_app !== !1 ? n.push(r) : s && (s.module === void 0 && delete s.module, n.push(s)), n.length >= QdE) break;
    }
    return sAo(n);
  };
E(), vh();
function lub(t) {
  return [...kcb(t).filter(e => e.name !== "BrowserSession"), sub()];
}
function cub(t = {}, e = buE) {
  if (window?.__SENTRY__RENDERER_INIT__) {
    so.warn(`The browser SDK has already been initialized.
If init has been called in the preload and contextIsolation is disabled, is not required to call init in the renderer`);
    return;
  }
  window.__SENTRY__RENDERER_INIT__ = !0, t.sendClientReports = !1, t.defaultIntegrations === void 0 && (t.defaultIntegrations = lub(t)), t.stackParser === void 0 && (t.stackParser = aub), t.ipcNamespace === void 0 && (t.ipcNamespace = "sentry-ipc"), t.dsn === void 0 && (t.dsn = "https://12345@dummy.dsn/12345"), t.transport === void 0 && (t.transport = oub), delete t.initialScope, e(t);
}
Ns(), Xn(), E();
var D8n = globalThis.vscode,
  Cm = D8n.ipcRenderer,
  ehE = D8n.ipcMessagePort,
  thE = D8n.webFrame,
  YF = D8n.process,
  ojR = D8n.context,
  ajR = D8n.webUtils;
cz(), E();
var nhE = /[/\\]\.cursor(?:-dev|-lab|-nightly)?[/\\]extensions[/\\]([a-zA-Z0-9_-]+\.[a-zA-Z0-9_-]+)-[\d.]+[/\\]/,
  ihE = /[/\\]\.cursor-server(?:-dev|-lab|-nightly)?[/\\]extensions[/\\]([a-zA-Z0-9_-]+\.[a-zA-Z0-9_-]+)-[\d.]+(?:-universal)?[/\\]/,
  rhE = /[/\\]vscode[/\\]extensions[/\\]([a-zA-Z0-9_-]+)[/\\]/,
  shE = /[/\\]\.cursor-server(?:-dev|-lab|-nightly)?[/\\]bin[/\\][a-zA-Z0-9_-]+[/\\][a-f0-9]+[/\\]extensions[/\\]([a-zA-Z0-9_-]+)[/\\]/;
function ohE(t) {
  if (!t) return null;
  const e = t.match(nhE);
  if (e) return e[1];
  const n = t.match(ihE);
  if (n) return n[1];
  const i = t.match(rhE);
  if (i) return `vscode.${i[1]}`;
  const r = t.match(shE);
  return r ? `vscode.${r[1]}` : null;
}
function ahE(t) {
  return t.startsWith("anysphere.") || t.startsWith("vscode.");
}
function lhE(t) {
  return !(t.exception?.values?.some(n => n.stacktrace?.frames?.some(i => {
    const r = ohE(i.filename);
    return r && !ahE(r);
  })) ?? !1);
}
lve(), g_(), E(), kfd();
var fFc;
function chE() {
  if (fFc !== void 0) return fFc;
  const t = new yfd();
  return fFc = t, pQy(t), Cm.on(_fd, (e, n) => {
    n === void 0 || typeof n.suspendTime != "number" || typeof n.resumeTime != "number" || t.recordRange(n.suspendTime, n.resumeTime, "powerMonitor");
  }), t;
}
var uub = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t),
  dub = t => {
    throw TypeError(t);
  },
  uhE = (t, e, n) => {
    if (e != null) {
      typeof e != "object" && typeof e != "function" && dub("Object expected");
      var i, r;
      n && (i = e[uub("asyncDispose")]), i === void 0 && (i = e[uub("dispose")], n && (r = i)), typeof i != "function" && dub("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), t.push([n, i, e]);
    } else n && t.push([n]);
    return e;
  },
  dhE = (t, e, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
        return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
      },
      r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = t.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
        } catch (l) {
          r(l);
        }
        if (n) throw e;
      };
    return s();
  };
function hhE() {
  try {
    const e = rR().enabled ? rR().replaysSessionSampleRate : 0;
    cub({
      ...sQy(),
      replaysSessionSampleRate: e,
      integrations: [ipn(), iub(), E4t(), aFc(), I4t()],
      beforeSend(n) {
        return lhE(n) ? n : null;
      }
    }), wJn("client.version", Qw.version), rR().sentry = icb, phE().catch(n => {
      console.error("Error with running profiler until exit", n);
    });
  } catch (t) {
    console.error("Failed to initialize tracing in renderer process", t);
  }
}
async function phE() {
  let t = !0;
  YF.on("beforeExit", () => {
    t = !1;
  });
  const e = lh()?.getOptions();
  if (e !== void 0) for (; t;) {
    var n = [];
    try {
      const s = rR().profilesSampleRate;
      if (s === void 0 || s <= 0 || Math.random() >= s) {
        await new Promise(a => {
          setTimeout(a, 1e4);
        });
        continue;
      }
      e.profilesSampleRate = 1;
      const o = uhE(n, fA("continuousBackgroundSpanForProfiling", 1));
      e.profilesSampleRate = 0, await new Promise(a => {
        setTimeout(a, 1e4);
      });
    } catch (s) {
      var i = s,
        r = !0;
    } finally {
      dhE(n, i, r);
    }
  }
}
hhE();
try {
  chE();
} catch (t) {
  mv(t);
}
var mhE = new JE(),
  fhE = () => {
    let t;
    const e = () => {
      try {
        const n = {
            ...YF.getHeapStatistics()
          },
          i = performance.memory;
        let r = 0;
        if (i !== void 0) {
          const {
            totalJSHeapSize: s,
            usedJSHeapSize: o,
            jsHeapSizeLimit: a
          } = i;
          s !== void 0 && (n.totalJSHeapSize = s), o !== void 0 && (n.usedJSHeapSize = o), a !== void 0 && (n.jsHeapSizeLimit = a), o !== void 0 && a !== void 0 && a > 0 && (r = 100 * (o / a));
        }
        if (t !== void 0 && r < 50 && Date.now() - t < 15e4) return;
        Pke({
          category: "memoryUsage",
          level: "info",
          message: `memory usage: ${r.toFixed(2)}%`,
          data: n
        }), t = Date.now();
      } catch (n) {
        console.error("Failed to add memory breadcrumb", n);
      }
    };
    mhE.cancelAndSet(e, 3e4, Ut);
  };
fhE(), E(), Ve(), kt(), imn(), g_(), sa(), E(), imn();
var hub = 0,
  pub = 1,
  mub = 3,
  fub = 11,
  gub = 15,
  gFc = Array.from({
    length: Pyr + 1
  }, (t, e) => ({
    kind: "state",
    statefulHook: e
  })),
  vub = {
    kind: "context",
    statefulHook: 0
  },
  ghE = {
    kind: "deferred",
    statefulHook: 0
  },
  vhE = {
    displayName: "HostRoot"
  };
function _ub(t) {
  return typeof t == "object" && t !== null && "queue" in t && "next" in t;
}
function _hE(t) {
  return typeof t == "object" && t !== null && "create" in t && "deps" in t;
}
function vFc(t) {
  return typeof t == "function" || typeof t == "object" && t !== null;
}
function bub(t) {
  if (!vFc(t)) return;
  const e = Reflect.get(t, "displayName");
  return typeof e == "string" && e !== "" ? e : void 0;
}
function yub(t) {
  if (!vFc(t)) return;
  const e = Reflect.get(t, "name");
  return typeof e == "string" && e !== "" ? e : void 0;
}
function bhE(t, e) {
  let n = _ub(t.memoizedState) ? t.memoizedState : null,
    i = _ub(e.memoizedState) ? e.memoizedState : null,
    r = 0,
    s = !1;
  for (; n !== null && i !== null;) {
    const o = n.memoizedState !== i.memoizedState;
    if (n.queue !== null) {
      if (o) return gFc[Math.min(r, Pyr)];
      r++;
    } else o && !Array.isArray(n.memoizedState) && !_hE(n.memoizedState) && (s = !0);
    n = n.next, i = i.next;
  }
  if (t.memoizedProps === e.memoizedProps) return s ? ghE : vub;
}
function Sub(t) {
  switch (t.tag) {
    case hub:
    case pub:
    case fub:
    case gub:
      return !0;
    default:
      return !1;
  }
}
function yhE(t) {
  const e = t.alternate;
  if (e !== null) switch (t.tag) {
    case hub:
    case fub:
    case gub:
      return bhE(t, e);
    case pub:
      return t.memoizedState !== e.memoizedState ? gFc[0] : t.memoizedProps === e.memoizedProps ? vub : void 0;
    case mub:
      return t.memoizedState !== e.memoizedState ? gFc[0] : void 0;
    default:
      return;
  }
}
function kub(t) {
  if (t.tag === mub) return vhE;
  const e = t.elementType ?? t.type;
  return vFc(e) ? e : void 0;
}
function wub(t) {
  const e = Reflect.get(t, "type") ?? Reflect.get(t, "render");
  return bub(t) ?? bub(e) ?? yub(t) ?? yub(e) ?? "anonymous";
}
var ShE = 1,
  yqs = 2e3,
  khE = 16384,
  whE = 1e4,
  ChE = 20,
  _Fc = {
    commits: 30,
    mounts: 200,
    commitFibers: 500
  },
  oqi = !1,
  Cub = !1,
  Tub = 0,
  bFc = 0,
  yFc = 0,
  Sqs = 0,
  kqs = 0,
  SFc = 0,
  kFc = 0,
  wqs = 0,
  wFc = 0,
  aqi = 0;
function Eub(t, e) {
  Tub++;
  const n = Object.assign(new Error(`glass react commit churn (${t})`), {
    name: "GlassReactCommitChurn"
  });
  M3(n, {
    captureContext: {
      fingerprint: ["glass-react-commit-churn", t],
      tags: {
        client_error_type: "react_commit_churn",
        churn_kind: t
      },
      extra: e
    }
  });
}
function Iub(t) {
  bFc = t, Sqs = kqs = SFc = kFc = wqs = wFc = aqi = yFc = 0;
}
function xub(t, e) {
  const n = yhE(t);
  if (n === void 0) return;
  const i = kub(t);
  i !== void 0 && Lfd(Nfd(i, wub), n.kind, n.statefulHook, e);
}
function ThE(t, e) {
  if (!Sub(t)) return;
  for (let i = t.return; i !== null && i.alternate === null; i = i.return) if (Sub(i)) return;
  const n = kub(t);
  n !== void 0 && Lfd(Nfd(n, wub), "mount", 0, e);
}
function Aub(t) {
  const e = AQy(),
    n = oqi && Tub < ChE;
  if (!e && !n) return;
  const i = performance.now(),
    r = e ? khE : yqs;
  let s = 0,
    o = 0,
    a = 0;
  try {
    e && xub(t.current, i);
    let c = t.current.child;
    for (; c !== null && s < r;) {
      s++;
      const u = n && s <= yqs;
      c.alternate === null ? (u && kqs++, e && (o++, ThE(c, i))) : c.flags & ShE && (u && (SFc++, c.updateQueue?.memoCache != null && kFc++), e && (a++, xub(c, i)));
      let d = c.child !== null && (c.alternate === null || c.child !== c.alternate.child) ? c.child : null;
      if (d === null) {
        let h = c;
        for (; h !== null && h !== t.current && h.sibling === null;) h = h.return;
        d = h !== null && h !== t.current ? h.sibling : null;
      }
      c = d;
    }
  } finally {
    if (e) {
      const c = Math.round((performance.now() - i) * 1e3);
      RQy(i, c, s >= r, o, a);
    }
  }
  if (!n) return;
  const l = Math.min(s, yqs);
  Sqs++, yFc += performance.now() - i, l >= yqs && wFc++, l > aqi && (aqi = l), Cub || (Cub = !0, Eub("alive", {
    commitFibers: l
  })), !(i - bFc < whE) && ((Sqs > _Fc.commits || kqs > _Fc.mounts || aqi > _Fc.commitFibers) && Eub("churn", {
    commits: Sqs,
    mounts: kqs,
    updates: SFc,
    compiledUpdates: kFc,
    unmounts: wqs,
    cappedCommits: wFc,
    maxCommitFibers: aqi,
    walkMs: Math.round(yFc * 10) / 10,
    windowMs: Math.round(i - bFc)
  }), Iub(i));
}
function Rub(t) {
  const e = t?.renderers instanceof Map ? t.renderers : new Map(),
    n = typeof t?.inject == "function" ? t.inject.bind(t) : void 0,
    i = typeof t?.onCommitFiberRoot == "function" ? t.onCommitFiberRoot.bind(t) : void 0,
    r = typeof t?.onCommitFiberUnmount == "function" ? t.onCommitFiberUnmount.bind(t) : void 0;
  return {
    ...t,
    renderers: e,
    supportsFiber: !0,
    inject: s => {
      let o;
      if (n) o = n(s);else for (o = 1; e.has(o);) o++;
      return e.set(o, s), o;
    },
    onCommitFiberRoot: (s, o, ...a) => {
      try {
        i?.(s, o, ...a);
      } catch {}
      try {
        Aub(o);
      } catch {}
    },
    onCommitFiberUnmount: (s, o, ...a) => {
      try {
        r?.(s, o, ...a);
      } catch {}
      oqi && wqs++;
    }
  };
}
function EhE(t) {
  const e = typeof t.onCommitFiberRoot == "function" ? t.onCommitFiberRoot.bind(t) : void 0,
    n = typeof t.onCommitFiberUnmount == "function" ? t.onCommitFiberUnmount.bind(t) : void 0,
    i = (s, o, ...a) => {
      try {
        e?.(s, o, ...a);
      } catch {}
      try {
        Aub(o);
      } catch {}
    },
    r = (s, o, ...a) => {
      try {
        n?.(s, o, ...a);
      } catch {}
      oqi && wqs++;
    };
  try {
    t.onCommitFiberRoot = i, t.onCommitFiberUnmount = r;
  } catch {
    return !1;
  }
  return t.onCommitFiberRoot === i && t.onCommitFiberUnmount === r;
}
var CFc = globalThis,
  TFc = CFc.__REACT_DEVTOOLS_GLOBAL_HOOK__;
if (TFc === void 0 || !EhE(TFc)) {
  let t = Rub(TFc);
  try {
    Object.defineProperty(CFc, "__REACT_DEVTOOLS_GLOBAL_HOOK__", {
      configurable: !0,
      get: () => t,
      set: e => {
        const n = t.renderers;
        t = Rub(e);
        for (const [i, r] of n) t.renderers.has(i) || t.renderers.set(i, r);
      }
    });
  } catch {
    CFc.__REACT_DEVTOOLS_GLOBAL_HOOK__ = t;
  }
}
var lqi = class extends at {
  constructor(t) {
    super(), this._instantiationService = t, Promise.resolve().then(() => (bs(), uYd)).then(e => {
      this._instantiationService.invokeFunction(n => {
        const i = n.get(e.IExperimentService),
          r = () => {
            const s = i.checkFeatureGate("glass_react_commit_churn", {
              disableExposureLog: !0
            });
            s && !oqi && Iub(performance.now()), oqi = s;
          };
        r(), this._register(i.onDidChangeGates(r));
      });
    }, () => {});
  }
};
lqi.ID = "workbench.contrib.glassReactCommitChurn", lqi = Ae([F(0, _n)], lqi), Wo(lqi.ID, lqi, Ho.Eventually), E(), E(), Zvn(), boe(), E(), vs(), E(), qn(), vs(), Oa(), Fd(), lf(), _Re(), hf(), Lt(), ss(), ur(), Vi(), y2r();
var IhE = class extends ln {
    constructor() {
      super({
        id: "diffEditor.toggleCollapseUnchangedRegions",
        title: xt(204, "Toggle Collapse Unchanged Regions"),
        icon: yt.map,
        toggled: ft.has("config.diffEditor.hideUnchangedRegions.enabled"),
        precondition: ft.has("isInDiffEditor"),
        menu: {
          when: ft.has("isInDiffEditor"),
          id: Nt.EditorTitle,
          order: 22,
          group: "navigation"
        }
      });
    }
    run(t, ...e) {
      const n = t.get(fi),
        i = !n.getValue("diffEditor.hideUnchangedRegions.enabled");
      n.updateValue("diffEditor.hideUnchangedRegions.enabled", i);
    }
  },
  Pub = class extends ln {
    constructor() {
      super({
        id: "diffEditor.toggleShowMovedCodeBlocks",
        title: xt(205, "Toggle Show Moved Code Blocks"),
        precondition: ft.has("isInDiffEditor")
      });
    }
    run(t, ...e) {
      const n = t.get(fi),
        i = !n.getValue("diffEditor.experimental.showMoves");
      n.updateValue("diffEditor.experimental.showMoves", i);
    }
  },
  Mub = class extends ln {
    constructor() {
      super({
        id: "diffEditor.toggleUseInlineViewWhenSpaceIsLimited",
        title: xt(206, "Toggle Use Inline View When Space Is Limited"),
        precondition: ft.has("isInDiffEditor")
      });
    }
    run(t, ...e) {
      const n = t.get(fi),
        i = !n.getValue("diffEditor.useInlineViewWhenSpaceIsLimited");
      n.updateValue("diffEditor.useInlineViewWhenSpaceIsLimited", i);
    }
  },
  cqi = xt(207, "Diff Editor"),
  xhE = class extends fP {
    constructor() {
      super({
        id: "diffEditor.switchSide",
        title: xt(208, "Switch Side"),
        icon: yt.arrowSwap,
        precondition: ft.has("isInDiffEditor"),
        f1: !0,
        category: cqi
      });
    }
    runEditorCommand(t, e, n) {
      const i = N8n(t);
      if (i instanceof RZ) {
        if (n && n.dryRun) return {
          destinationSelection: i.mapToOtherSide().destinationSelection
        };
        i.switchSide();
      }
    }
  },
  AhE = class extends fP {
    constructor() {
      super({
        id: "diffEditor.exitCompareMove",
        title: xt(209, "Exit Compare Move"),
        icon: yt.close,
        precondition: ui.comparingMovedCode,
        f1: !1,
        category: cqi,
        keybinding: {
          weight: 1e4,
          primary: Xe.Escape
        }
      });
    }
    runEditorCommand(t, e, ...n) {
      const i = N8n(t);
      i instanceof RZ && i.exitCompareMove();
    }
  },
  RhE = class extends fP {
    constructor() {
      super({
        id: "diffEditor.collapseAllUnchangedRegions",
        title: xt(210, "Collapse All Unchanged Regions"),
        icon: yt.fold,
        precondition: ft.has("isInDiffEditor"),
        f1: !0,
        category: cqi
      });
    }
    runEditorCommand(t, e, ...n) {
      const i = N8n(t);
      i instanceof RZ && i.collapseAllUnchangedRegions();
    }
  },
  PhE = class extends fP {
    constructor() {
      super({
        id: "diffEditor.showAllUnchangedRegions",
        title: xt(211, "Show All Unchanged Regions"),
        icon: yt.unfold,
        precondition: ft.has("isInDiffEditor"),
        f1: !0,
        category: cqi
      });
    }
    runEditorCommand(t, e, ...n) {
      const i = N8n(t);
      i instanceof RZ && i.showAllUnchangedRegions();
    }
  },
  EFc = class extends ln {
    constructor() {
      super({
        id: "diffEditor.revert",
        title: xt(212, "Revert"),
        f1: !1,
        category: cqi
      });
    }
    run(t, e) {
      const n = MhE(t, e.originalUri, e.modifiedUri);
      n instanceof RZ && n.revertRangeMappings(e.mapping.innerChanges ?? []);
    }
  },
  Dub = xt(213, "Accessible Diff Viewer"),
  Nub = class vpy extends ln {
    constructor() {
      super({
        id: vpy.id,
        title: xt(214, "Go to Next Difference"),
        category: Dub,
        precondition: ft.has("isInDiffEditor"),
        keybinding: {
          primary: Xe.F7,
          weight: 100
        },
        f1: !0
      });
    }
    run(e) {
      N8n(e)?.accessibleDiffViewerNext();
    }
  };
Nub.id = "editor.action.accessibleDiffViewer.next";
var Cqs = Nub,
  Lub = class _py extends ln {
    constructor() {
      super({
        id: _py.id,
        title: xt(215, "Go to Previous Difference"),
        category: Dub,
        precondition: ft.has("isInDiffEditor"),
        keybinding: {
          primary: dt.Shift | Xe.F7,
          weight: 100
        },
        f1: !0
      });
    }
    run(e) {
      N8n(e)?.accessibleDiffViewerPrev();
    }
  };
Lub.id = "editor.action.accessibleDiffViewer.prev";
var IFc = Lub;
function MhE(t, e, n) {
  return t.get(Xu).listDiffEditors().find(s => {
    const o = s.getModifiedEditor(),
      a = s.getOriginalEditor();
    return o && o.getModel()?.uri.toString() === n.toString() && a && a.getModel()?.uri.toString() === e.toString();
  }) || null;
}
function N8n(t) {
  const n = t.get(Xu).listDiffEditors(),
    i = Y0();
  if (i) {
    for (const r of n) if (r.getContainerDomNode().contains(i)) return r;
  }
  return null;
}
function DhE(t, e) {
  if (!e.getOption(63)) return null;
  const n = t.get(Xu);
  for (const i of n.listDiffEditors()) {
    const r = i.getOriginalEditor(),
      s = i.getModifiedEditor();
    if (r === e || s === e) return i;
  }
  return null;
}
hf(), Lt(), ss(), ds(), Vi(), y2r(), Ht(IhE), Ht(Pub), Ht(Mub), Gi.appendMenuItem(Nt.EditorTitle, {
  command: {
    id: new Mub().desc.id,
    title: D(238, null),
    toggled: ft.has("config.diffEditor.useInlineViewWhenSpaceIsLimited"),
    precondition: ft.has("isInDiffEditor")
  },
  order: 11,
  group: "1_diff",
  when: ft.and(ui.diffEditorRenderSideBySideInlineBreakpointReached, ft.has("isInDiffEditor"))
}), Gi.appendMenuItem(Nt.EditorTitle, {
  command: {
    id: new Pub().desc.id,
    title: D(239, null),
    icon: yt.move,
    toggled: p9t.create("config.diffEditor.experimental.showMoves", !0),
    precondition: ft.has("isInDiffEditor")
  },
  order: 10,
  group: "1_diff",
  when: ft.has("isInDiffEditor")
}), Ht(EFc);
for (const t of [{
  icon: yt.arrowRight,
  key: ui.diffEditorInlineMode.toNegated()
}, {
  icon: yt.discard,
  key: ui.diffEditorInlineMode
}]) Gi.appendMenuItem(Nt.DiffEditorHunkToolbar, {
  command: {
    id: new EFc().desc.id,
    title: D(240, null),
    icon: t.icon
  },
  when: ft.and(ui.diffEditorModifiedWritable, t.key),
  order: 5,
  group: "primary"
}), Gi.appendMenuItem(Nt.DiffEditorSelectionToolbar, {
  command: {
    id: new EFc().desc.id,
    title: D(241, null),
    icon: t.icon
  },
  when: ft.and(ui.diffEditorModifiedWritable, t.key),
  order: 5,
  group: "primary"
});
Ht(xhE), Ht(AhE), Ht(RhE), Ht(PhE), Gi.appendMenuItem(Nt.EditorTitle, {
  command: {
    id: Cqs.id,
    title: D(242, null),
    precondition: ft.has("isInDiffEditor")
  },
  order: 10,
  group: "2_diff",
  when: ft.and(ui.accessibleDiffViewerVisible.negate(), ft.has("isInDiffEditor"))
}), us.registerCommandAlias("editor.action.diffReview.next", Cqs.id), Ht(Cqs), us.registerCommandAlias("editor.action.diffReview.prev", IFc.id), Ht(IFc), E(), Xn(), Oa(), Ve(), Fd(), qc(), Js(), wy(), hf(), Jw(), AC(), Lt(), ss(), Ip(), jl();