Rv.DEFAULT_PROFILING_INTERACTION_DURATION_THRESHOLD_MS = 100, Rv.CAPTURE_MARK_RETENTION_MS = 5 * 6e4, Rv.DEFAULT_PROFILER_SAMPLE_INTERVAL_MS = 5, Rv.DEFAULT_PROFILING_CAPTURE_INTERVAL_SEC = 30, Rv.DEFAULT_PROFILING_MAX_BUFFER_SIZE = 1e4, Rv.DEFAULT_METRICS_CAPTURE_INTERVAL_SEC = 120, Rv.DEFAULT_CLICK_INP_DROP_HIGHEST_COUNT = 15, Rv.DEFAULT_KEYPRESS_INP_DROP_HIGHEST_COUNT = 30, Rv.DEFAULT_COMBINED_INP_DROP_HIGHEST_COUNT = 35, Rv.DEFAULT_MIN_INTERACTIONS_FOR_LOAF = 5, Rv.DEFAULT_MIN_FOREGROUND_TIME_MS = 1e4, Rv.DEFAULT_ANALYTICS_SUMMARY_EVERY_N_WINDOWS = 10, Rv.DEFAULT_STARTUP_THRESHOLD_SEC = 15, Rv.DEFAULT_SLOW_INTERACTION_SENTRY_THRESHOLD_MS = 1e3, Rv.SLOW_INTERACTION_SENTRY_FINALIZE_DELAY_MS = 1e3, Rv.SLOW_INTERACTION_SUSPEND_SKEW_THRESHOLD_MS = 5e3, Rv.CLOCK_SKEW_SAMPLE_INTERVAL_MS = 3e4, Rv.CLOCK_SKEW_MAX_SAMPLES = 256, Rv.LOAF_ATTRIBUTION_MAX_ENTRIES = 128, Rv.METRICS_VERSION = 4, Rv.CLICK_TYPES = [Nfe.CLICK, Nfe.MOUSEDOWN, Nfe.MOUSEUP, Nfe.POINTER], Rv.KEYPRESS_TYPES = [Nfe.KEYDOWN, Nfe.KEYUP], Rv.SURFACE_BY_EVENT_TS_MAX = 128, Rv.SURFACE_EVENT_NAMES = ["click", "mousedown", "mouseup", "pointerdown", "pointerup", "keydown", "keyup", "touchstart", "touchend"], Rv = Ae([F(0, Ni), F(1, _c), F(2, oy), F(3, _n), F(4, Ah), F(5, Fy), F(6, ts), F(7, Mh), F(8, Ov), F(9, Fh), F(10, yi), F(11, $r), F(12, Pr), F(13, Zr)], Rv);
function PIe(t, e) {
  return Ym(t) && t > 0 ? t : e;
}
Cn(sKx, Rv, 1), E(), ss(), sa(), E(), kt();
var zoy = Qn("smoothnessService");
Lt(), Wm(), kc(), Sn(), Gs(), Eo();
var Efu = class {
  constructor(t) {
    this.smoothnessService = t, this.smoothnessService.isDebugBuild() && Ht(_Kx);
  }
};
Efu = Ae([F(0, zoy)], Efu), Wo("smoothness.contribution", Efu, Ho.Eventually);
var Voy = class Xgy extends ln {
  constructor() {
    super({
      id: Xgy.ID,
      title: xt(8492, "View Session Interaction Profiles in Datadog"),
      category: Zi.Developer,
      f1: !0
    });
  }
  async run(e) {
    const n = e.get(zoy),
      i = e.get(oc),
      r = e.get($r),
      s = n.getDatadogProfilesUrl();
    Ym(s) ? i.open(st.parse(s), {
      openExternal: !0
    }) : r.warn("No session ID found.");
  }
};
Voy.ID = "workbench.action.openInteractionProfiles";
var _Kx = Voy;
E(), _i(), Ve(), Xn(), yy(), g_(), sa(), Wde(), bs(), ao(), ds(), Ns();
var Koy = "solidjs_stack_trace_limit",
  bKx = "stackTraceLimitFloor",
  Ltr = [[1e6, "1m+"], [5e5, "500k"], [2e5, "200k"], [1e5, "100k"], [5e4, "50k"], [2e4, "20k"], [1e4, "10k"], [5e3, "5k"], [2e3, "2k"], [1e3, "1k"]];
function Yoy(t) {
  for (let e = 0; e < Ltr.length; e++) if (t >= Ltr[e][0]) return e;
  return Ltr.length;
}
function Ifu(t) {
  return t < Ltr.length ? Ltr[t][1] : "<1k";
}
function yKx(t) {
  return Ifu(Yoy(t));
}
var Otr = class extends at {
  constructor(t, e, n, i) {
    super(), this.clientNumericMetricsService = t, this.experimentService = e, this.environmentService = n, this.tracingService = i;
    const r = () => this.experimentService.getDynamicConfigParam(Koy, bKx, {
        disableExposureLog: !0
      }),
      s = () => {
        const l = r();
        l > 0 && Error.stackTraceLimit < l && (Error.stackTraceLimit = l);
      };
    if (s(), this._register(new JE()).cancelAndSet(() => {
      s();
    }, 5 * 6e4), this._register(this.experimentService.onDidChangeGates(l => {
      (!l.changedConfigs || l.changedConfigs.has(Koy)) && s();
    })), typeof b$e != "function") return;
    if (this.experimentService.checkFeatureGate("solidjs_total_observers_metric", {
      disableExposureLog: !1
    })) {
      let l;
      const c = d => {
        const h = yKx(d);
        h !== l && this.tracingService.registerRendererTagsForCrashReporting(Ut.vscodeWindowId, {
          "observers.last_bucket": h
        }).then(() => {
          l = h;
        }, () => {});
      };
      c(b$e()), this._register(new JE()).cancelAndSet(() => {
        const d = b$e();
        this.clientNumericMetricsService.report("solidjs.totalObservers", d), typeof JCd == "function" && this.clientNumericMetricsService.report("solidjs.maxObserverFanIn", JCd()), c(d), this.clientNumericMetricsService.report("window.uptime_minutes", Math.floor(performance.now() / 6e4));
      }, 6e4);
    }
    (!this.environmentService.isBuilt || !!this.environmentService.enableSmokeTestDriver) && this._register(us.registerCommand("solidjs.getTotalObservers", () => b$e()));
  }
};
Otr.ID = "workbench.contrib.solidJSMetrics", Otr = Ae([F(0, SY), F(1, Pr), F(2, cs), F(3, O1e)], Otr), Wo(Otr.ID, Otr, Ho.Eventually);
var Xoy = "solidjs_memo_audit_config",
  SKx = 1e4,
  kKx = 15 * 6e4,
  Qoy = 50,
  wKx = 256,
  xfu = `
...<stack trace truncated>`,
  Zoy = new TextEncoder(),
  CKx = new TextDecoder();
function Afu(t, e) {
  const n = Zoy.encode(t);
  if (n.byteLength <= e) return t;
  const i = Zoy.encode(xfu).byteLength;
  if (i >= e) return xfu.substring(0, e);
  let r = e - i;
  for (; r > 0 && (n[r] & 192) === 128;) r--;
  return CKx.decode(n.subarray(0, r)) + xfu;
}
function Joy(t) {
  const e = t.split(`
`),
    n = [],
    i = new Set();
  for (const r of e) {
    if (r.includes("external/solid") || r.includes("solid-js") || r.includes("dom-expressions")) continue;
    const s = r.match(/vscode-file:\/\/[^\/]+\/.*\/([^\/]+)\.js/);
    if (s) {
      const o = s[1];
      if (o === "solid") continue;
      i.has(o) || (i.add(o), n.push(o));
    }
  }
  return n.join("/");
}
function eay(t, e) {
  let n = e;
  try {
    const i = JSON.stringify(t, (r, s) => {
      if (n -= typeof s == "string" ? s.length + 2 : 4, n < 0) throw new Error("over budget");
      return s;
    });
    return i !== void 0 && i.length <= e ? i : void 0;
  } catch {
    return;
  }
}
var Ftr = class extends at {
  constructor(t, e) {
    super(), this.clientNumericMetricsService = t, this.experimentService = e, this._reportTimer = this._register(new JE()), this._active = !1, this._appliedConfigKey = "", this._seenMemos = new WeakSet(), this._recomputes = 0, this._redundant = 0, this._deepEqualNewRef = 0, this._sampledMemos = 0, this._overheadUsAccumulated = 0, this._eventsThisFlush = 0, this._stackCaptureActive = !1, this._trackedCreationCount = 0, this._stackReportsThisSession = 0, this._stackReportsSinceFlush = 0, typeof EFo == "function" && (this._register(this.experimentService.onDidChangeGates(n => {
      n.changedConfigs && !n.changedConfigs.has(Xoy) || this._apply();
    })), this._apply());
  }
  _apply() {
    const t = this.experimentService.getDynamicConfig(Xoy, {
        disableExposureLog: !0
      }),
      e = (r, s) => typeof r == "number" && Number.isFinite(r) ? r : s,
      n = t.enabled === !0 ? {
        sampleRate: Math.min(Math.max(e(t.sampleRate, 1), 0), 1),
        maxEventsPerFlush: Math.max(1, Math.floor(e(t.maxEventsPerFlush, 5e4))),
        reportIntervalMs: Math.max(SKx, Math.min(kKx, e(t.reportIntervalMs, 6e4))),
        deepProbe: t.deepProbe === !0,
        deepProbeSampleRate: Math.min(Math.max(e(t.deepProbeSampleRate, 0), 0), 1),
        deepProbeMaxBytes: Math.max(0, Math.floor(e(t.deepProbeMaxBytes, 16384))),
        stackAttribution: t.stackAttribution === !0,
        stackCreationSampleRate: Math.min(Math.max(e(t.stackCreationSampleRate, .02), 0), 1),
        stackRedundantThreshold: Math.max(1, Math.floor(e(t.stackRedundantThreshold, 2))),
        maxTrackedCreationStacks: Math.max(0, Math.floor(e(t.maxTrackedCreationStacks, 500))),
        maxStackReportsPerSession: Math.max(0, Math.floor(e(t.maxStackReportsPerSession, 10))),
        maxStackBytes: Math.max(wKx, Math.floor(e(t.maxStackBytes, 4e3)))
      } : void 0,
      i = n ? JSON.stringify(n) : "off";
    i !== this._appliedConfigKey && (this._appliedConfigKey = i, this._deactivate(), n && this._install(n));
  }
  _install(t) {
    this._resetCounters(), this._seenMemos = new WeakSet(), this._installStackCapture(t), EFo((e, n, i, r) => {
      try {
        if (this._eventsThisFlush >= t.maxEventsPerFlush || (!n && this._stackCaptureActive && this._maybeEmitStackReport(e, t), t.sampleRate < 1 && Math.random() >= t.sampleRate)) return;
        const s = performance.now();
        if (this._eventsThisFlush++, this._recomputes++, n || this._redundant++, this._seenMemos.has(e) || (this._seenMemos.add(e), this._sampledMemos++), n && t.deepProbe && i !== r && typeof i == "object" && i !== null && typeof r == "object" && r !== null && (t.deepProbeSampleRate >= 1 || Math.random() < t.deepProbeSampleRate)) {
          const o = eay(i, t.deepProbeMaxBytes);
          if (o !== void 0) {
            const a = eay(r, t.deepProbeMaxBytes);
            a !== void 0 && o === a && this._deepEqualNewRef++;
          }
        }
        this._overheadUsAccumulated += (performance.now() - s) * 1e3;
      } catch {
        this._deactivate();
      }
    }), this._active = !0, this._reportTimer.cancelAndSet(() => this._flush(), t.reportIntervalMs);
  }
  _installStackCapture(t) {
    !t.stackAttribution || t.stackCreationSampleRate <= 0 || t.maxTrackedCreationStacks <= 0 || t.maxStackReportsPerSession <= 0 || typeof a0r != "function" || (this._creationStacks = new WeakMap(), this._seenStackHashes = new Set(), a0r(e => {
      try {
        if (this._trackedCreationCount >= t.maxTrackedCreationStacks || t.stackCreationSampleRate < 1 && Math.random() >= t.stackCreationSampleRate) return;
        const n = Error.stackTraceLimit;
        let i;
        try {
          typeof n == "number" && n < Qoy && (Error.stackTraceLimit = Qoy), i = new Error("[SOLIDJS MEMO AUDIT] redundant memo recompute");
        } finally {
          Error.stackTraceLimit = n;
        }
        this._creationStacks.set(e, {
          stack: Afu(i.stack ?? "", t.maxStackBytes),
          hits: 0
        }), this._trackedCreationCount++;
      } catch {
        this._deactivate();
      }
    }), this._stackCaptureActive = !0);
  }
  _maybeEmitStackReport(t, e) {
    const n = this._creationStacks.get(t);
    if (!n || ++n.hits < e.stackRedundantThreshold || (this._creationStacks.delete(t), this._stackReportsThisSession >= e.maxStackReportsPerSession)) return;
    const i = n.stack;
    if (!i) return;
    const r = Ode(i, 0);
    if (this._seenStackHashes.has(r)) return;
    this._seenStackHashes.add(r), this._stackReportsThisSession++, this._stackReportsSinceFlush++;
    const s = Afu(new Error().stack ?? "", e.maxStackBytes);
    this._emitStackReport(i, s, n.hits, Joy(i));
  }
  _emitStackReport(t, e, n, i) {
    const r = new Error("[SOLIDJS MEMO AUDIT] redundant memo recompute");
    r.stack = t, M3(r, {
      extra: {
        triggerStack: e,
        redundantHits: n
      }
    });
    const s = new Error("SOLIDJS REDUNDANT MEMO");
    s.stack = t, ubt(s, {
      "cursor.solidjs.memoAudit.type": "redundant_memo",
      "cursor.solidjs.memoAudit.redundantHits": n,
      "cursor.solidjs.memoAudit.stackKey": i
    });
  }
  _deactivate() {
    this._active && (EFo(null), typeof a0r == "function" && a0r(null), this._reportTimer.cancel(), this._resetCounters(), this._stackCaptureActive = !1, this._creationStacks = void 0, this._seenStackHashes = void 0, this._trackedCreationCount = 0, this._stackReportsThisSession = 0, this._active = !1);
  }
  _resetCounters() {
    this._recomputes = 0, this._redundant = 0, this._deepEqualNewRef = 0, this._sampledMemos = 0, this._overheadUsAccumulated = 0, this._eventsThisFlush = 0, this._stackReportsSinceFlush = 0;
  }
  _flush() {
    this.clientNumericMetricsService.report("solidjs.memoAudit.recomputes", this._recomputes), this.clientNumericMetricsService.report("solidjs.memoAudit.redundant", this._redundant), this.clientNumericMetricsService.report("solidjs.memoAudit.deepEqualNewRef", this._deepEqualNewRef), this.clientNumericMetricsService.report("solidjs.memoAudit.sampledMemos", this._sampledMemos), this.clientNumericMetricsService.report("solidjs.memoAudit.auditOverheadUs", Math.round(this._overheadUsAccumulated)), this._stackCaptureActive && this.clientNumericMetricsService.report("solidjs.memoAudit.stackReportsEmitted", this._stackReportsSinceFlush), this._resetCounters();
  }
  dispose() {
    this._deactivate(), super.dispose();
  }
};
Ftr.ID = "workbench.contrib.solidJSMemoAudit", Ftr = Ae([F(0, SY), F(1, Pr)], Ftr), Wo(Ftr.ID, Ftr, Ho.Eventually);
var tay = "solidjs_listener_stacks_config",
  nay = 50,
  TKx = 256,
  iay = -1,
  EKx = 6e4,
  Btr = class extends at {
    constructor(t, e) {
      super(), this.clientNumericMetricsService = t, this.experimentService = e, this._active = !1, this._appliedConfigKey = "", this._decidedSourceCount = 0, this._reportsThisSession = 0, this._firstReportsThisSession = 0, this._totalTriggerTimer = this._register(new JE()), this._effectiveThreshold = Number.MAX_SAFE_INTEGER, this._effectiveMaxReports = 0, typeof IFo == "function" && (this._register(this.experimentService.onDidChangeGates(n => {
        n.changedConfigs && !n.changedConfigs.has(tay) || this._apply();
      })), this._apply());
    }
    _apply() {
      const t = this.experimentService.getDynamicConfig(tay, {
          disableExposureLog: !0
        }),
        e = (r, s) => typeof r == "number" && Number.isFinite(r) ? r : s,
        n = t.enabled === !0 ? {
          sampleRate: Math.min(Math.max(e(t.sampleRate, 1), 0), 1),
          observerThreshold: Math.max(1, Math.floor(e(t.observerThreshold, 2e3))),
          maxTrackedSources: Math.max(0, Math.floor(e(t.maxTrackedSources, 500))),
          maxReportsPerSession: Math.max(0, Math.floor(e(t.maxReportsPerSession, 10))),
          maxStackBytes: Math.max(TKx, Math.floor(e(t.maxStackBytes, 4e3))),
          totalObserverThreshold: Math.max(0, Math.floor(e(t.totalObserverThreshold, 0))),
          totalTriggeredSourceFloor: Math.max(1, Math.floor(e(t.totalTriggeredSourceFloor, e(t.observerThreshold, 2e3)))),
          totalTriggeredMaxReports: Math.max(0, Math.floor(e(t.totalTriggeredMaxReports, e(t.maxReportsPerSession, 10))))
        } : void 0,
        i = n ? JSON.stringify(n) : "off";
      i !== this._appliedConfigKey && (this._appliedConfigKey = i, this._deactivate(), !(!n || n.maxTrackedSources <= 0 || n.maxReportsPerSession <= 0) && this._install(n));
    }
    _install(t) {
      if (this._sourceBuckets = new WeakMap(), this._seenStackHashes = new Set(), this._effectiveThreshold = t.observerThreshold, this._effectiveMaxReports = t.maxReportsPerSession, IFo((e, n) => {
        n < this._effectiveThreshold || this._handleThresholdCrossing(e, n, t);
      }), this._active = !0, t.totalObserverThreshold > 0 && typeof b$e == "function") {
        const e = () => {
          const n = b$e() >= t.totalObserverThreshold;
          this._effectiveThreshold = n ? t.totalTriggeredSourceFloor : t.observerThreshold, this._effectiveMaxReports = Math.max(this._effectiveMaxReports, n ? t.totalTriggeredMaxReports : t.maxReportsPerSession), this.clientNumericMetricsService.report("solidjs.listenerAudit.totalTriggered", n ? 1 : 0), this.clientNumericMetricsService.report("solidjs.listenerAudit.decidedSources", this._decidedSourceCount);
        };
        e(), this._totalTriggerTimer.cancelAndSet(e, EKx);
      }
    }
    _handleThresholdCrossing(t, e, n) {
      try {
        ws(() => this._handleListenerCount(t, e, n));
      } catch {}
    }
    _handleListenerCount(t, e, n) {
      if (e < this._effectiveThreshold) return;
      const i = this._sourceBuckets.get(t);
      if (i === iay) return;
      const r = Yoy(e);
      if (i === void 0) {
        if (this._sourceBuckets.set(t, iay), this._firstReportsThisSession >= this._effectiveMaxReports || this._decidedSourceCount >= n.maxTrackedSources || (this._decidedSourceCount++, n.sampleRate < 1 && Math.random() >= n.sampleRate)) return;
        this._emitListenerReport(t, e, Ifu(r), n) && (this._firstReportsThisSession++, this._sourceBuckets.set(t, r));
        return;
      }
      r >= i || (this._sourceBuckets.set(t, r), this._emitListenerReport(t, e, Ifu(r), n));
    }
    _emitListenerReport(t, e, n, i) {
      const r = Error.stackTraceLimit;
      let s;
      try {
        typeof r == "number" && r < nay && (Error.stackTraceLimit = nay), s = new Error(`[SOLIDJS LISTENER AUDIT] high listener count on source (${n})`);
      } finally {
        Error.stackTraceLimit = r;
      }
      const o = Afu(s.stack ?? "", i.maxStackBytes);
      if (!o) return !1;
      const a = Ode(`${n}
${o}`, 0);
      if (this._seenStackHashes.has(a)) return !1;
      this._seenStackHashes.add(a), this._reportsThisSession++;
      const l = typeof t.value;
      s.stack = o, M3(s, {
        extra: {
          observerCount: e,
          valueType: l
        }
      });
      const c = new Error("SOLIDJS HIGH LISTENER COUNT");
      return c.stack = o, ubt(c, {
        "cursor.solidjs.listenerAudit.type": "high_listener_count",
        "cursor.solidjs.listenerAudit.observerBucket": n,
        "cursor.solidjs.listenerAudit.valueType": l,
        "cursor.solidjs.listenerAudit.stackKey": Joy(o)
      }), this.clientNumericMetricsService.report("solidjs.listenerAudit.stackReportsEmitted", this._reportsThisSession), !0;
    }
    _deactivate() {
      this._active && (IFo(null), this._totalTriggerTimer.cancel(), this._sourceBuckets = void 0, this._seenStackHashes = void 0, this._decidedSourceCount = 0, this._reportsThisSession = 0, this._firstReportsThisSession = 0, this._effectiveThreshold = Number.MAX_SAFE_INTEGER, this._effectiveMaxReports = 0, this._active = !1);
    }
    dispose() {
      this._deactivate(), super.dispose();
    }
  };
Btr.ID = "workbench.contrib.solidJSListenerAudit", Btr = Ae([F(0, SY), F(1, Pr)], Btr), Wo(Btr.ID, Btr, Ho.Eventually), E(), Ve(), Xn(), sa(), ybe(), Wde(), bs(), $o(), Ep();
var ray = "renderer_heap_metrics",
  IKx = 6e4,
  Rfu = 1024 * 1024;
function say() {
  return performance.memory;
}
var Utr = class extends at {
  constructor(t, e, n, i, r) {
    super(), this.clientNumericMetricsService = t, this.windowAgentHostModuleService = e, this.experimentService = n, this.editorService = i, this.modelService = r, this.reportTimer = this._register(new JE()), this.reporting = !1, typeof say()?.usedJSHeapSize == "number" && (this.startStopReporting(!1), this._register(this.experimentService.onDidChangeGates(s => {
      (!s.changedGates || s.changedGates.has(ray)) && this.startStopReporting(!0);
    })));
  }
  startStopReporting(t) {
    const e = this.experimentService.checkFeatureGate(ray, {
      disableExposureLog: t
    });
    e !== this.reporting && (this.reporting = e, e ? (this.reportHeapMetrics(), this.reportTimer.cancelAndSet(() => this.reportHeapMetrics(), IKx)) : this.reportTimer.cancel());
  }
  report(t, e) {
    this.clientNumericMetricsService.report(t, e, this.windowAgentHostModuleService.metricTags());
  }
  reportHeapMetrics() {
    const t = say(),
      e = t?.usedJSHeapSize;
    if (typeof e != "number" || e < 0) return;
    this.report("renderer.heap.used_mb", e / Rfu);
    const n = t?.jsHeapSizeLimit;
    typeof n == "number" && n > 0 && this.report("renderer.heap.limit_mb", n / Rfu);
    const i = t?.totalJSHeapSize;
    typeof i == "number" && i > 0 && this.report("renderer.heap.total_mb", i / Rfu), this.report("window.editors.count", this.editorService.editors.length), this.report("window.textModels.count", this.modelService.getModels().length), this.reportProcessMemory();
  }
  async reportProcessMemory() {
    try {
      const t = await YF.getProcessMemoryInfo();
      if (!this.reporting || this._store.isDisposed) return;
      t.residentSet > 0 && this.report("renderer.process.resident_set_mb", t.residentSet / 1024), t.private > 0 && this.report("renderer.process.private_mb", t.private / 1024), t.shared > 0 && this.report("renderer.process.shared_mb", t.shared / 1024);
    } catch {}
  }
};
Utr.ID = "workbench.contrib.rendererHealthMetrics", Utr = Ae([F(0, SY), F(1, STt), F(2, Pr), F(3, mr), F(4, ld)], Utr), Wo(Utr.ID, Utr, Ho.Eventually), E(), US(), E();
var xKx = class {
    constructor() {
      this._discovery = [];
    }
    register(t) {
      this._discovery.push(t);
    }
    getAll() {
      return this._discovery;
    }
  },
  AKx = new xKx();
E(), jD(), ur(), fs(), kt(), Xf(), Xi(), E(), kt();
var Pd2 = Qn("INativeMcpDiscoveryHelperService"),
  RKx = "NativeMcpDiscoveryHelper";
jm(), sKt(), E(), Xn(), Ve(), Yi(), Qc(), Sn(), Lt(), ur(), fs(), kt(), Xf(), uRe(), E(), Ri(), Sn();
function PKx(t, e, n) {
  let i;
  try {
    i = JSON.parse(e.toString());
  } catch {
    return;
  }
  return Object.entries(i.mcpServers).map(([r, s]) => ({
    id: `${t}.${r}`,
    label: r,
    launch: s.url ? {
      type: 2,
      uri: st.parse(s.url),
      headers: []
    } : {
      type: 1,
      args: s.args || [],
      command: s.command,
      env: s.env || {},
      envFile: void 0,
      cwd: n
    }
  }));
}
var Pfu = class {
    constructor(t) {
      this.remoteAuthority = t, this.order = 400, this.discoverySource = "claude-desktop", this.id = `claude-desktop.${this.remoteAuthority}`;
    }
    getFilePath({
      platform: t,
      winAppData: e,
      xdgHome: n,
      homedir: i
    }) {
      if (t === EC.Windows) {
        const r = e || st.joinPath(i, "AppData", "Roaming");
        return st.joinPath(r, "Claude", "claude_desktop_config.json");
      } else {
        if (t === EC.Mac) return st.joinPath(i, "Library", "Application Support", "Claude", "claude_desktop_config.json");
        {
          const r = n || st.joinPath(i, ".config");
          return st.joinPath(r, "Claude", "claude_desktop_config.json");
        }
      }
    }
    adaptFile(t, {
      homedir: e
    }) {
      return PKx(this.id, t, e);
    }
  },
  MKx = class extends Pfu {
    constructor(t) {
      super(t), this.discoverySource = "windsurf", this.id = `windsurf.${this.remoteAuthority}`;
    }
    getFilePath({
      homedir: t
    }) {
      return st.joinPath(t, ".codeium", "windsurf", "mcp_config.json");
    }
  },
  DKx = class extends Pfu {
    constructor(t) {
      super(t), this.discoverySource = "cursor-global", this.id = `cursor.${this.remoteAuthority}`;
    }
    getFilePath({
      homedir: t
    }) {
      return st.joinPath(t, ".cursor", "mcp.json");
    }
  },
  Mfu = class extends at {
    constructor(t, e, n) {
      super(), this._fileService = e, this._mcpRegistry = n, this._fsDiscoveryEnabled = cRe(J$E, !0, t);
    }
    _isDiscoveryEnabled(t, e) {
      const n = this._fsDiscoveryEnabled.read(t);
      return typeof n == "boolean" ? n : !(e && n[e] === !1);
    }
    watchFile(t, e, n, i) {
      const r = new Pt(),
        s = r.add(new ei()),
        o = async () => {
          let a = [];
          try {
            const l = await this._fileService.readFile(t);
            a = i(l.value) || [];
          } catch {}
          a.length ? (e.serverDefinitions.set(a, void 0), s.value || (s.value = this._mcpRegistry.registerCollection(e))) : s.clear();
        };
      return r.add(BI((a, l) => {
        if (!this._isDiscoveryEnabled(a, n)) {
          s.clear();
          return;
        }
        const c = l.add(new Wu(o, 500)),
          u = l.add(this._fileService.createWatcher(t, {
            recursive: !1,
            excludes: []
          }));
        l.add(u.onDidChange(() => c.schedule())), o();
      })), r;
    }
  };
Mfu = Ae([F(0, fi), F(1, Vr), F(2, lsn)], Mfu);
var Dfu = class extends Mfu {
  constructor(t, e, n, i, r, s) {
    super(s, n, r), this.suffix = "", t && (this.suffix = " " + D(7670, null, e.getHostLabel(Mt.vscodeRemote, t))), this.adapters = [i.createInstance(Pfu, t), i.createInstance(DKx, t), i.createInstance(MKx, t)];
  }
  setDetails(t) {
    if (!t) return;
    const e = {
      ...t,
      homedir: st.revive(t.homedir),
      xdgHome: t.xdgHome ? st.revive(t.xdgHome) : void 0,
      winAppData: t.winAppData ? st.revive(t.winAppData) : void 0
    };
    for (const n of this.adapters) {
      const i = n.getFilePath(e);
      if (!i) continue;
      const r = {
        id: n.id,
        label: Z$E[n.discoverySource] + this.suffix,
        remoteAuthority: n.remoteAuthority,
        scope: 0,
        isTrustedByDefault: !1,
        serverDefinitions: Sc(this, []),
        presentation: {
          origin: i,
          order: n.order + (n.remoteAuthority ? -50 : 0)
        }
      };
      this._register(this.watchFile(i, r, n.discoverySource, s => n.adaptFile(s, e)));
    }
  }
};
Dfu = Ae([F(1, Kp), F(2, Vr), F(3, _n), F(4, lsn), F(5, fi)], Dfu);
var Nfu = class extends Dfu {
  constructor(t, e, n, i, r, s, o, a) {
    super(null, i, r, s, o, a), this.mainProcess = t, this.logService = e, this.structuredLogService = n;
  }
  start() {
    EP.toService(this.mainProcess.getChannel(RKx)).load().then(e => this.setDetails(e), e => {
      this.logService.warn("Error getting main process MCP environment", e), Ok(this.structuredLogService, "warn", "[NativeMcpDiscovery] Error getting main process MCP environment", e instanceof Error ? e : void 0, {
        subkey: "native_discovery"
      }), this.setDetails(void 0);
    });
  }
};
Nfu = Ae([F(0, XF), F(1, Ni), F(2, qh), F(3, Kp), F(4, Vr), F(5, _n), F(6, lsn), F(7, fi)], Nfu), AKx.register(new qp(Nfu)), E(), Lt(), ss(), Wm(), Gs(), hb(), Sn(), Yi(), bs();
var oay = "fs_watcher_debug_logging",
  aay = class Qgy extends ln {
    constructor() {
      super({
        id: Qgy.ID,
        title: xt(12838, "Start File Watch Recording"),
        category: Zi.Developer,
        f1: !0
      });
    }
    async run(e) {
      const n = e.get($r),
        i = e.get(aVs),
        r = e.get(Ah),
        s = e.get(oy);
      if (!e.get(Pr).checkFeatureGate(oay, {
        disableExposureLog: !1
      })) {
        n.warn(D(12831, null, oay));
        return;
      }
      if (i.isRecording) {
        const c = await i.stopRecording();
        n.info(D(12832, null, c.changedPaths.length, c.watcherStats.length));
        return;
      }
      i.startRecording();
      const a = {
          id: "stopFileWatchRecording",
          label: D(12833, null),
          tooltip: D(12834, null),
          enabled: !0,
          class: "codicon codicon-stop",
          run: async () => {
            a.enabled = !1;
            const c = await i.stopRecording();
            l.close();
            const u = st.joinPath(s.userDataSyncHome, "..", "file-watch-recordings");
            n.prompt(ii.Info, D(12835, null, c.changedPaths.length, c.totalEventsReceived, c.watcherStats.length), [{
              label: D(12836, null),
              run: () => r.showItemInFolder(u.with({
                scheme: Mt.file
              }).fsPath)
            }]);
          }
        },
        l = await n.notify({
          severity: ii.Info,
          message: D(12837, null),
          progress: {
            infinite: !0
          },
          actions: {
            primary: [a]
          }
        });
    }
  };
aay.ID = "workbench.action.startFileWatchRecording";
var NKx = aay;
Ht(NKx), E(), qt(), Ve(), Rr(), Un(), Ja(), wr(), Hl();
var Lfu = class extends at {
  constructor(t, e, n) {
    super(), this.workspaceContextService = t, this.composerDataService = e, this.reactiveStorageService = n, this._onDidChangeContent = this._register(new Ze()), this.onDidChangeContent = this._onDidChangeContent.event;
    const i = () => this._onDidChangeContent.fire();
    this._register(this.workspaceContextService.onDidChangeWorkbenchState(i)), this._register(this.workspaceContextService.onDidChangeWorkspaceFolders(i)), this._register(this.workspaceContextService.onDidChangeWorkspaceName(i)), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => this.composerDataService.allComposersData.allComposers],
      onChange: i
    }));
  }
  async createContent({
    profileId: t
  }) {
    const e = this.workspaceContextService.getWorkspace(),
      n = JNI(this.composerDataService.allComposersData.allComposers ?? [], i => cw.hasComposerNotification(i));
    return {
      producerId: `classic:${t}:${e.id}`,
      cloudDiscoveryScopes: [],
      sections: n.items.length === 0 ? [] : [{
        id: `workspace:${e.id}`,
        label: this.getWorkspaceLabel(),
        items: n.items
      }],
      notificationCandidates: n.notificationCandidates
    };
  }
  getWorkspaceLabel() {
    const t = this.workspaceContextService.getWorkspace();
    if (t.configuration) {
      const e = Ta(t.configuration);
      return e.endsWith(VOe) ? e.slice(0, -VOe.length) : e;
    }
    return t.folders.length === 1 ? Ta(t.folders[0].uri) : t.folders.length > 1 ? "Workspace" : "Home";
  }
};
Lfu = Ae([F(0, kr), F(1, no), F(2, ia)], Lfu), Cn(iZi, Lfu, 1, 1), E(), sa(), Iv(), Ve(), Xi(), bd(), Ss(), Ns(), Eo();
var Ofu = class extends at {
  constructor(t, e, n, i) {
    super(), this.layoutService = t, this.hostService = e, this.logService = n, this.analyticsService = i, this.AGENT_VISIBILITY_CAPTURE_INTERVAL_SEC = 1200, this._fgAgentPaneVisible = !1, this._totalAgentPaneVisibleTimeSec = 0, this._totalForegroundTimeSec = 0, this._focusEventHandle = this._register(new ei()), this._partChangeHandle = this._register(new ei()), this._trackAgentPaneVisibility();
  }
  _initializeStartTimes() {
    this.hostService.hasFocus && (this._foregroundStartTime = Date.now()), this._fgAgentPaneVisible = this.layoutService.isVisible("workbench.parts.auxiliarybar"), this.hostService.hasFocus && this._fgAgentPaneVisible && (this._agentVisibleStartTime = Date.now());
  }
  _trackAgentPaneVisibility() {
    Ym(this._agentVisibilityCaptureIntervalHandle) || (this._totalAgentPaneVisibleTimeSec = 0, this._totalForegroundTimeSec = 0, this._initializeStartTimes(), this._partChangeHandle.value = this.layoutService.onDidChangePartVisibility(() => {
      this._handleVisibility(this.layoutService.isVisible("workbench.parts.auxiliarybar"));
    }), this._setupWindowFocusListeners(), this._agentVisibilityCaptureIntervalHandle = Ut.setInterval(() => {
      this._recordSummary();
    }, this.AGENT_VISIBILITY_CAPTURE_INTERVAL_SEC * 1e3));
  }
  _recordSummary() {
    if (this._fgAgentPaneVisible && Ym(this._agentVisibleStartTime)) {
      const t = Date.now();
      this._totalAgentPaneVisibleTimeSec += (t - this._agentVisibleStartTime) / 1e3, this._agentVisibleStartTime = t;
    }
    if (Ym(this._foregroundStartTime)) {
      const t = Date.now();
      this._totalForegroundTimeSec += (t - this._foregroundStartTime) / 1e3, this._foregroundStartTime = t;
    }
    this.analyticsService.trackEvent("composer.visibility_summary", {
      totalApplicationForegroundTimeSec: this._totalForegroundTimeSec,
      visibleTimeSec: this._totalAgentPaneVisibleTimeSec
    }), this._totalAgentPaneVisibleTimeSec = 0, this._totalForegroundTimeSec = 0;
  }
  _handleVisibility(t) {
    if (t && !this._fgAgentPaneVisible) Ym(this._foregroundStartTime) && (this._agentVisibleStartTime = Date.now()), this._fgAgentPaneVisible = !0;else if (!t && this._fgAgentPaneVisible) {
      if (!Ym(this._agentVisibleStartTime)) {
        this.logService.warn("AgentsTelemetry: agentVisibleStartTime is undefined -- agent pane is already hidden.");
        return;
      }
      this._totalAgentPaneVisibleTimeSec += (Date.now() - this._agentVisibleStartTime) / 1e3, this._agentVisibleStartTime = void 0, this._fgAgentPaneVisible = !1;
    }
  }
  _setupWindowFocusListeners() {
    this._focusEventHandle.value = this.hostService.onDidChangeFocus(t => {
      t && !Ym(this._foregroundStartTime) ? (this._fgAgentPaneVisible && (this._agentVisibleStartTime = Date.now()), this._foregroundStartTime = Date.now()) : !t && Ym(this._foregroundStartTime) && (this._fgAgentPaneVisible && Ym(this._agentVisibleStartTime) && (this._totalAgentPaneVisibleTimeSec += (Date.now() - this._agentVisibleStartTime) / 1e3, this._agentVisibleStartTime = void 0), this._totalForegroundTimeSec += (Date.now() - this._foregroundStartTime) / 1e3, this._foregroundStartTime = void 0);
    });
  }
  _untrackAgentPaneVisibility() {
    this._agentVisibilityCaptureIntervalHandle && (Ut.clearInterval(this._agentVisibilityCaptureIntervalHandle), this._agentVisibilityCaptureIntervalHandle = void 0, this._agentVisibleStartTime = void 0), this._focusEventHandle.value && (this._focusEventHandle.clear(), this._foregroundStartTime = void 0), this._partChangeHandle.value && this._partChangeHandle.clear();
  }
  dispose() {
    this._untrackAgentPaneVisibility(), super.dispose();
  }
};
Ofu = Ae([F(0, Td), F(1, Ec), F(2, Ni), F(3, Zr)], Ofu), Wo("agentsTelemetry", Ofu, Ho.Eventually), E(), Ve(), Eo(), Ns(), sa(), bd(), Xi(), Ss(), ple(), _L(), er(), bs();
var Ffu = class extends at {
  constructor(t, e, n, i, r, s) {
    super(), this.appLayoutService = t, this.hostService = e, this.logService = n, this.analyticsService = i, this.experimentService = r, this.storageService = s, this.AGENT_LAYOUT_VISIBILITY_CAPTURE_INTERVAL_SEC = 1200, this._totalAgentLayoutVisibleTimeSec = 0, this._totalForegroundTimeSec = 0, this._focusEventHandle = this._register(new ei()), this._trackAgentLayoutVisibility();
  }
  _initializeStartTimes() {
    const t = this.hostService.hasFocus,
      e = H9e(this.storageService);
    t && (this._foregroundStartTime = Date.now()), e && t && (this._agentLayoutVisibleStartTime = Date.now());
  }
  _trackAgentLayoutVisibility() {
    Ym(this._agentLayoutVisibilityCaptureIntervalHandle) || (this._totalAgentLayoutVisibleTimeSec = 0, this._totalForegroundTimeSec = 0, this._initializeStartTimes(), this._setupWindowFocusListeners(), this._agentLayoutVisibilityCaptureIntervalHandle = Ut.setInterval(() => {
      this._recordSummary();
    }, this.AGENT_LAYOUT_VISIBILITY_CAPTURE_INTERVAL_SEC * 1e3));
  }
  _recordSummary() {
    const t = H9e(this.storageService);
    if (t && Ym(this._agentLayoutVisibleStartTime)) {
      const e = Date.now(),
        n = (e - this._agentLayoutVisibleStartTime) / 1e3;
      this._totalAgentLayoutVisibleTimeSec += n, this._agentLayoutVisibleStartTime = e;
    }
    if (Ym(this._foregroundStartTime)) {
      const e = Date.now(),
        n = (e - this._foregroundStartTime) / 1e3;
      this._totalForegroundTimeSec += n, this._foregroundStartTime = e;
    }
    t && this.analyticsService.trackEvent("agent_layout.visibility_summary", {
      totalApplicationForegroundTimeSec: this._totalForegroundTimeSec,
      visibleTimeSec: this._totalAgentLayoutVisibleTimeSec
    }), this._totalAgentLayoutVisibleTimeSec = 0, this._totalForegroundTimeSec = 0;
  }
  _setupWindowFocusListeners() {
    const t = H9e(this.storageService);
    this._focusEventHandle.value = this.hostService.onDidChangeFocus(e => {
      if (e && !Ym(this._foregroundStartTime)) t && (this._agentLayoutVisibleStartTime = Date.now()), this._foregroundStartTime = Date.now();else if (!e && Ym(this._foregroundStartTime)) {
        if (t && Ym(this._agentLayoutVisibleStartTime)) {
          const i = (Date.now() - this._agentLayoutVisibleStartTime) / 1e3;
          this._totalAgentLayoutVisibleTimeSec += i, this._agentLayoutVisibleStartTime = void 0;
        }
        const n = (Date.now() - this._foregroundStartTime) / 1e3;
        this._totalForegroundTimeSec += n, this._foregroundStartTime = void 0;
      }
    });
  }
  _untrackAgentLayoutVisibility() {
    this._agentLayoutVisibilityCaptureIntervalHandle && (Ut.clearInterval(this._agentLayoutVisibilityCaptureIntervalHandle), this._agentLayoutVisibilityCaptureIntervalHandle = void 0, this._agentLayoutVisibleStartTime = void 0), this._focusEventHandle.value && (this._focusEventHandle.clear(), this._foregroundStartTime = void 0);
  }
  dispose() {
    this._untrackAgentLayoutVisibility(), super.dispose();
  }
};
Ffu = Ae([F(0, EG), F(1, Ec), F(2, Ni), F(3, Zr), F(4, Pr), F(5, yi)], Ffu), Wo("appLayoutTelemetry", Ffu, Ho.Eventually), E(), Ve(), Xi(), er(), sa(), Rs(), ao();