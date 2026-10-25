fg.DEFAULT_PROFILING_INTERACTION_DURATION_THRESHOLD_MS = 100, fg.CAPTURE_MARK_RETENTION_MS = 5 * 6e4, fg.DEFAULT_PROFILER_SAMPLE_INTERVAL_MS = 5, fg.DEFAULT_PROFILING_CAPTURE_INTERVAL_SEC = 30, fg.DEFAULT_PROFILING_MAX_BUFFER_SIZE = 1e4, fg.DEFAULT_METRICS_CAPTURE_INTERVAL_SEC = 120, fg.DEFAULT_CLICK_INP_DROP_HIGHEST_COUNT = 15, fg.DEFAULT_KEYPRESS_INP_DROP_HIGHEST_COUNT = 30, fg.DEFAULT_COMBINED_INP_DROP_HIGHEST_COUNT = 35, fg.DEFAULT_MIN_INTERACTIONS_FOR_LOAF = 5, fg.DEFAULT_MIN_FOREGROUND_TIME_MS = 1e4, fg.DEFAULT_ANALYTICS_SUMMARY_EVERY_N_WINDOWS = 10, fg.DEFAULT_STARTUP_THRESHOLD_SEC = 15, fg.DEFAULT_SLOW_INTERACTION_SENTRY_THRESHOLD_MS = 1e3, fg.SLOW_INTERACTION_SENTRY_FINALIZE_DELAY_MS = 1e3, fg.SLOW_INTERACTION_SUSPEND_SKEW_THRESHOLD_MS = 5e3, fg.CLOCK_SKEW_SAMPLE_INTERVAL_MS = 3e4, fg.CLOCK_SKEW_MAX_SAMPLES = 256, fg.LOAF_ATTRIBUTION_MAX_ENTRIES = 128, fg.METRICS_VERSION = 4, fg.CLICK_TYPES = [vie.CLICK, vie.MOUSEDOWN, vie.MOUSEUP, vie.POINTER], fg.KEYPRESS_TYPES = [vie.KEYDOWN, vie.KEYUP], fg.SURFACE_BY_EVENT_TS_MAX = 128, fg.SURFACE_EVENT_NAMES = ["click", "mousedown", "mouseup", "pointerdown", "pointerup", "keydown", "keyup", "touchstart", "touchend"], fg = re([C(0, Gn), C(1, Ko), C(2, rv), C(3, wt), C(4, yd), C(5, KS), C(6, Xs), C(7, yp), C(8, jh), C(9, Jd), C(10, _n), C(11, pi), C(12, zr), C(13, Yo)], fg);
function rge(e, t) {
  return Pl(e) && e > 0 ? e : t;
}
un(dpw, fg, 1), I(), ni(), ms(), I(), nt();
var Mqm = vn("smoothnessService");
ut(), Uu(), lo(), Qt(), tr(), Ir();
var U6a = class {
  constructor(e) {
    this.smoothnessService = e, this.smoothnessService.isDebugBuild() && Ye(Cpw);
  }
};
U6a = re([C(0, Mqm)], U6a), ls("smoothness.contribution", U6a, ds.Eventually);
var Dqm = class kig extends vt {
  constructor() {
    super({
      id: kig.ID,
      title: De(8492, "View Session Interaction Profiles in Datadog"),
      category: Kn.Developer,
      f1: !0
    });
  }
  async run(t) {
    const n = t.get(Mqm),
      i = t.get(zs),
      r = t.get(pi),
      s = n.getDatadogProfilesUrl();
    Pl(s) ? i.open(Ae.parse(s), {
      openExternal: !0
    }) : r.warn("No session ID found.");
  }
};
Dqm.ID = "workbench.action.openInteractionProfiles";
var Cpw = Dqm;
I(), ti(), we(), gn(), t_(), fv(), ms(), Lhe(), Ks(), jr(), wi(), ro();
var Pqm = "solidjs_stack_trace_limit",
  Tpw = "stackTraceLimitFloor",
  vni = [[1e6, "1m+"], [5e5, "500k"], [2e5, "200k"], [1e5, "100k"], [5e4, "50k"], [2e4, "20k"], [1e4, "10k"], [5e3, "5k"], [2e3, "2k"], [1e3, "1k"]];
function Lqm(e) {
  for (let t = 0; t < vni.length; t++) if (e >= vni[t][0]) return t;
  return vni.length;
}
function $6a(e) {
  return e < vni.length ? vni[e][1] : "<1k";
}
function Epw(e) {
  return $6a(Lqm(e));
}
var _ni = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.clientNumericMetricsService = e, this.experimentService = t, this.environmentService = n, this.tracingService = i;
    const r = () => this.experimentService.getDynamicConfigParam(Pqm, Tpw, {
        disableExposureLog: !0
      }),
      s = () => {
        const c = r();
        c > 0 && Error.stackTraceLimit < c && (Error.stackTraceLimit = c);
      };
    if (s(), this._register(new CI()).cancelAndSet(() => {
      s();
    }, 5 * 6e4), this._register(this.experimentService.onDidChangeGates(c => {
      (!c.changedConfigs || c.changedConfigs.has(Pqm)) && s();
    })), typeof zYe != "function") return;
    if (this.experimentService.checkFeatureGate("solidjs_total_observers_metric", {
      disableExposureLog: !1
    })) {
      let c;
      const l = h => {
        const p = Epw(h);
        p !== c && this.tracingService.registerRendererTagsForCrashReporting(rn.vscodeWindowId, {
          "observers.last_bucket": p
        }).then(() => {
          c = p;
        }, () => {});
      };
      l(zYe()), this._register(new CI()).cancelAndSet(() => {
        const h = zYe();
        this.clientNumericMetricsService.report("solidjs.totalObservers", h), typeof tKc == "function" && this.clientNumericMetricsService.report("solidjs.maxObserverFanIn", tKc()), l(h), this.clientNumericMetricsService.report("window.uptime_minutes", Math.floor(performance.now() / 6e4));
      }, 6e4);
    }
    (!this.environmentService.isBuilt || !!this.environmentService.enableSmokeTestDriver) && this._register(xi.registerCommand("solidjs.getTotalObservers", () => zYe()));
  }
};
_ni.ID = "workbench.contrib.solidJSMetrics", _ni = re([C(0, fZ), C(1, zr), C(2, nr), C(3, Vae)], _ni), ls(_ni.ID, _ni, ds.Eventually);
var Nqm = "solidjs_memo_audit_config",
  Ipw = 1e4,
  xpw = 15 * 6e4,
  Oqm = 50,
  Apw = 256,
  H6a = `
...<stack trace truncated>`,
  Fqm = new TextEncoder(),
  Rpw = new TextDecoder();
function W6a(e, t) {
  const n = Fqm.encode(e);
  if (n.byteLength <= t) return e;
  const i = Fqm.encode(H6a).byteLength;
  if (i >= t) return H6a.substring(0, t);
  let r = t - i;
  for (; r > 0 && (n[r] & 192) === 128;) r--;
  return Rpw.decode(n.subarray(0, r)) + H6a;
}
function Bqm(e) {
  const t = e.split(`
`),
    n = [],
    i = new Set();
  for (const r of t) {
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
function Uqm(e, t) {
  let n = t;
  try {
    const i = JSON.stringify(e, (r, s) => {
      if (n -= typeof s == "string" ? s.length + 2 : 4, n < 0) throw new Error("over budget");
      return s;
    });
    return i !== void 0 && i.length <= t ? i : void 0;
  } catch {
    return;
  }
}
var bni = class extends Ee {
  constructor(e, t) {
    super(), this.clientNumericMetricsService = e, this.experimentService = t, this._reportTimer = this._register(new CI()), this._active = !1, this._appliedConfigKey = "", this._seenMemos = new WeakSet(), this._recomputes = 0, this._redundant = 0, this._deepEqualNewRef = 0, this._sampledMemos = 0, this._overheadUsAccumulated = 0, this._eventsThisFlush = 0, this._stackCaptureActive = !1, this._trackedCreationCount = 0, this._stackReportsThisSession = 0, this._stackReportsSinceFlush = 0, typeof ncs == "function" && (this._register(this.experimentService.onDidChangeGates(n => {
      n.changedConfigs && !n.changedConfigs.has(Nqm) || this._apply();
    })), this._apply());
  }
  _apply() {
    const e = this.experimentService.getDynamicConfig(Nqm, {
        disableExposureLog: !0
      }),
      t = (r, s) => typeof r == "number" && Number.isFinite(r) ? r : s,
      n = e.enabled === !0 ? {
        sampleRate: Math.min(Math.max(t(e.sampleRate, 1), 0), 1),
        maxEventsPerFlush: Math.max(1, Math.floor(t(e.maxEventsPerFlush, 5e4))),
        reportIntervalMs: Math.max(Ipw, Math.min(xpw, t(e.reportIntervalMs, 6e4))),
        deepProbe: e.deepProbe === !0,
        deepProbeSampleRate: Math.min(Math.max(t(e.deepProbeSampleRate, 0), 0), 1),
        deepProbeMaxBytes: Math.max(0, Math.floor(t(e.deepProbeMaxBytes, 16384))),
        stackAttribution: e.stackAttribution === !0,
        stackCreationSampleRate: Math.min(Math.max(t(e.stackCreationSampleRate, .02), 0), 1),
        stackRedundantThreshold: Math.max(1, Math.floor(t(e.stackRedundantThreshold, 2))),
        maxTrackedCreationStacks: Math.max(0, Math.floor(t(e.maxTrackedCreationStacks, 500))),
        maxStackReportsPerSession: Math.max(0, Math.floor(t(e.maxStackReportsPerSession, 10))),
        maxStackBytes: Math.max(Apw, Math.floor(t(e.maxStackBytes, 4e3)))
      } : void 0,
      i = n ? JSON.stringify(n) : "off";
    i !== this._appliedConfigKey && (this._appliedConfigKey = i, this._deactivate(), n && this._install(n));
  }
  _install(e) {
    this._resetCounters(), this._seenMemos = new WeakSet(), this._installStackCapture(e), ncs((t, n, i, r) => {
      try {
        if (this._eventsThisFlush >= e.maxEventsPerFlush || (!n && this._stackCaptureActive && this._maybeEmitStackReport(t, e), e.sampleRate < 1 && Math.random() >= e.sampleRate)) return;
        const s = performance.now();
        if (this._eventsThisFlush++, this._recomputes++, n || this._redundant++, this._seenMemos.has(t) || (this._seenMemos.add(t), this._sampledMemos++), n && e.deepProbe && i !== r && typeof i == "object" && i !== null && typeof r == "object" && r !== null && (e.deepProbeSampleRate >= 1 || Math.random() < e.deepProbeSampleRate)) {
          const o = Uqm(i, e.deepProbeMaxBytes);
          if (o !== void 0) {
            const a = Uqm(r, e.deepProbeMaxBytes);
            a !== void 0 && o === a && this._deepEqualNewRef++;
          }
        }
        this._overheadUsAccumulated += (performance.now() - s) * 1e3;
      } catch {
        this._deactivate();
      }
    }), this._active = !0, this._reportTimer.cancelAndSet(() => this._flush(), e.reportIntervalMs);
  }
  _installStackCapture(e) {
    !e.stackAttribution || e.stackCreationSampleRate <= 0 || e.maxTrackedCreationStacks <= 0 || e.maxStackReportsPerSession <= 0 || typeof Jwi != "function" || (this._creationStacks = new WeakMap(), this._seenStackHashes = new Set(), Jwi(t => {
      try {
        if (this._trackedCreationCount >= e.maxTrackedCreationStacks || e.stackCreationSampleRate < 1 && Math.random() >= e.stackCreationSampleRate) return;
        const n = Error.stackTraceLimit;
        let i;
        try {
          typeof n == "number" && n < Oqm && (Error.stackTraceLimit = Oqm), i = new Error("[SOLIDJS MEMO AUDIT] redundant memo recompute");
        } finally {
          Error.stackTraceLimit = n;
        }
        this._creationStacks.set(t, {
          stack: W6a(i.stack ?? "", e.maxStackBytes),
          hits: 0
        }), this._trackedCreationCount++;
      } catch {
        this._deactivate();
      }
    }), this._stackCaptureActive = !0);
  }
  _maybeEmitStackReport(e, t) {
    const n = this._creationStacks.get(e);
    if (!n || ++n.hits < t.stackRedundantThreshold || (this._creationStacks.delete(e), this._stackReportsThisSession >= t.maxStackReportsPerSession)) return;
    const i = n.stack;
    if (!i) return;
    const r = cee(i, 0);
    if (this._seenStackHashes.has(r)) return;
    this._seenStackHashes.add(r), this._stackReportsThisSession++, this._stackReportsSinceFlush++;
    const s = W6a(new Error().stack ?? "", t.maxStackBytes);
    this._emitStackReport(i, s, n.hits, Bqm(i));
  }
  _emitStackReport(e, t, n, i) {
    const r = new Error("[SOLIDJS MEMO AUDIT] redundant memo recompute");
    r.stack = e, u2(r, {
      extra: {
        triggerStack: t,
        redundantHits: n
      }
    });
    const s = new Error("SOLIDJS REDUNDANT MEMO");
    s.stack = e, JKe(s, {
      "cursor.solidjs.memoAudit.type": "redundant_memo",
      "cursor.solidjs.memoAudit.redundantHits": n,
      "cursor.solidjs.memoAudit.stackKey": i
    });
  }
  _deactivate() {
    this._active && (ncs(null), typeof Jwi == "function" && Jwi(null), this._reportTimer.cancel(), this._resetCounters(), this._stackCaptureActive = !1, this._creationStacks = void 0, this._seenStackHashes = void 0, this._trackedCreationCount = 0, this._stackReportsThisSession = 0, this._active = !1);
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
bni.ID = "workbench.contrib.solidJSMemoAudit", bni = re([C(0, fZ), C(1, zr)], bni), ls(bni.ID, bni, ds.Eventually);
var $qm = "solidjs_listener_stacks_config",
  Hqm = 50,
  Mpw = 256,
  Wqm = -1,
  Dpw = 6e4,
  yni = class extends Ee {
    constructor(e, t) {
      super(), this.clientNumericMetricsService = e, this.experimentService = t, this._active = !1, this._appliedConfigKey = "", this._decidedSourceCount = 0, this._reportsThisSession = 0, this._firstReportsThisSession = 0, this._totalTriggerTimer = this._register(new CI()), this._effectiveThreshold = Number.MAX_SAFE_INTEGER, this._effectiveMaxReports = 0, typeof ics == "function" && (this._register(this.experimentService.onDidChangeGates(n => {
        n.changedConfigs && !n.changedConfigs.has($qm) || this._apply();
      })), this._apply());
    }
    _apply() {
      const e = this.experimentService.getDynamicConfig($qm, {
          disableExposureLog: !0
        }),
        t = (r, s) => typeof r == "number" && Number.isFinite(r) ? r : s,
        n = e.enabled === !0 ? {
          sampleRate: Math.min(Math.max(t(e.sampleRate, 1), 0), 1),
          observerThreshold: Math.max(1, Math.floor(t(e.observerThreshold, 2e3))),
          maxTrackedSources: Math.max(0, Math.floor(t(e.maxTrackedSources, 500))),
          maxReportsPerSession: Math.max(0, Math.floor(t(e.maxReportsPerSession, 10))),
          maxStackBytes: Math.max(Mpw, Math.floor(t(e.maxStackBytes, 4e3))),
          totalObserverThreshold: Math.max(0, Math.floor(t(e.totalObserverThreshold, 0))),
          totalTriggeredSourceFloor: Math.max(1, Math.floor(t(e.totalTriggeredSourceFloor, t(e.observerThreshold, 2e3)))),
          totalTriggeredMaxReports: Math.max(0, Math.floor(t(e.totalTriggeredMaxReports, t(e.maxReportsPerSession, 10))))
        } : void 0,
        i = n ? JSON.stringify(n) : "off";
      i !== this._appliedConfigKey && (this._appliedConfigKey = i, this._deactivate(), !(!n || n.maxTrackedSources <= 0 || n.maxReportsPerSession <= 0) && this._install(n));
    }
    _install(e) {
      if (this._sourceBuckets = new WeakMap(), this._seenStackHashes = new Set(), this._effectiveThreshold = e.observerThreshold, this._effectiveMaxReports = e.maxReportsPerSession, ics((t, n) => {
        n < this._effectiveThreshold || this._handleThresholdCrossing(t, n, e);
      }), this._active = !0, e.totalObserverThreshold > 0 && typeof zYe == "function") {
        const t = () => {
          const n = zYe() >= e.totalObserverThreshold;
          this._effectiveThreshold = n ? e.totalTriggeredSourceFloor : e.observerThreshold, this._effectiveMaxReports = Math.max(this._effectiveMaxReports, n ? e.totalTriggeredMaxReports : e.maxReportsPerSession), this.clientNumericMetricsService.report("solidjs.listenerAudit.totalTriggered", n ? 1 : 0), this.clientNumericMetricsService.report("solidjs.listenerAudit.decidedSources", this._decidedSourceCount);
        };
        t(), this._totalTriggerTimer.cancelAndSet(t, Dpw);
      }
    }
    _handleThresholdCrossing(e, t, n) {
      try {
        yr(() => this._handleListenerCount(e, t, n));
      } catch {}
    }
    _handleListenerCount(e, t, n) {
      if (t < this._effectiveThreshold) return;
      const i = this._sourceBuckets.get(e);
      if (i === Wqm) return;
      const r = Lqm(t);
      if (i === void 0) {
        if (this._sourceBuckets.set(e, Wqm), this._firstReportsThisSession >= this._effectiveMaxReports || this._decidedSourceCount >= n.maxTrackedSources || (this._decidedSourceCount++, n.sampleRate < 1 && Math.random() >= n.sampleRate)) return;
        this._emitListenerReport(e, t, $6a(r), n) && (this._firstReportsThisSession++, this._sourceBuckets.set(e, r));
        return;
      }
      r >= i || (this._sourceBuckets.set(e, r), this._emitListenerReport(e, t, $6a(r), n));
    }
    _emitListenerReport(e, t, n, i) {
      const r = Error.stackTraceLimit;
      let s;
      try {
        typeof r == "number" && r < Hqm && (Error.stackTraceLimit = Hqm), s = new Error(`[SOLIDJS LISTENER AUDIT] high listener count on source (${n})`);
      } finally {
        Error.stackTraceLimit = r;
      }
      const o = W6a(s.stack ?? "", i.maxStackBytes);
      if (!o) return !1;
      const a = cee(`${n}
${o}`, 0);
      if (this._seenStackHashes.has(a)) return !1;
      this._seenStackHashes.add(a), this._reportsThisSession++;
      const c = typeof e.value;
      s.stack = o, u2(s, {
        extra: {
          observerCount: t,
          valueType: c
        }
      });
      const l = new Error("SOLIDJS HIGH LISTENER COUNT");
      return l.stack = o, JKe(l, {
        "cursor.solidjs.listenerAudit.type": "high_listener_count",
        "cursor.solidjs.listenerAudit.observerBucket": n,
        "cursor.solidjs.listenerAudit.valueType": c,
        "cursor.solidjs.listenerAudit.stackKey": Bqm(o)
      }), this.clientNumericMetricsService.report("solidjs.listenerAudit.stackReportsEmitted", this._reportsThisSession), !0;
    }
    _deactivate() {
      this._active && (ics(null), this._totalTriggerTimer.cancel(), this._sourceBuckets = void 0, this._seenStackHashes = void 0, this._decidedSourceCount = 0, this._reportsThisSession = 0, this._firstReportsThisSession = 0, this._effectiveThreshold = Number.MAX_SAFE_INTEGER, this._effectiveMaxReports = 0, this._active = !1);
    }
    dispose() {
      this._deactivate(), super.dispose();
    }
  };
yni.ID = "workbench.contrib.solidJSListenerAudit", yni = re([C(0, fZ), C(1, zr)], yni), ls(yni.ID, yni, ds.Eventually), I(), we(), gn(), ms(), Ohe(), Lhe(), Ks(), $i(), Gl();
var Gqm = "renderer_heap_metrics",
  Ppw = 6e4,
  G6a = 1024 * 1024;
function jqm() {
  return performance.memory;
}
var Sni = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.clientNumericMetricsService = e, this.windowAgentHostModuleService = t, this.experimentService = n, this.editorService = i, this.modelService = r, this.reportTimer = this._register(new CI()), this.reporting = !1, typeof jqm()?.usedJSHeapSize == "number" && (this.startStopReporting(!1), this._register(this.experimentService.onDidChangeGates(s => {
      (!s.changedGates || s.changedGates.has(Gqm)) && this.startStopReporting(!0);
    })));
  }
  startStopReporting(e) {
    const t = this.experimentService.checkFeatureGate(Gqm, {
      disableExposureLog: e
    });
    t !== this.reporting && (this.reporting = t, t ? (this.reportHeapMetrics(), this.reportTimer.cancelAndSet(() => this.reportHeapMetrics(), Ppw)) : this.reportTimer.cancel());
  }
  report(e, t) {
    this.clientNumericMetricsService.report(e, t, this.windowAgentHostModuleService.metricTags());
  }
  reportHeapMetrics() {
    const e = jqm(),
      t = e?.usedJSHeapSize;
    if (typeof t != "number" || t < 0) return;
    this.report("renderer.heap.used_mb", t / G6a);
    const n = e?.jsHeapSizeLimit;
    typeof n == "number" && n > 0 && this.report("renderer.heap.limit_mb", n / G6a);
    const i = e?.totalJSHeapSize;
    typeof i == "number" && i > 0 && this.report("renderer.heap.total_mb", i / G6a), this.report("window.editors.count", this.editorService.editors.length), this.report("window.textModels.count", this.modelService.getModels().length), this.reportProcessMemory();
  }
  async reportProcessMemory() {
    try {
      const e = await X2.getProcessMemoryInfo();
      if (!this.reporting || this._store.isDisposed) return;
      e.residentSet > 0 && this.report("renderer.process.resident_set_mb", e.residentSet / 1024), e.private > 0 && this.report("renderer.process.private_mb", e.private / 1024), e.shared > 0 && this.report("renderer.process.shared_mb", e.shared / 1024);
    } catch {}
  }
};
Sni.ID = "workbench.contrib.rendererHealthMetrics", Sni = re([C(0, fZ), C(1, mnt), C(2, zr), C(3, hn), C(4, yc)], Sni), ls(Sni.ID, Sni, ds.Eventually), I(), wm(), I();
var Lpw = class {
    constructor() {
      this._discovery = [];
    }
    register(e) {
      this._discovery.push(e);
    }
    getAll() {
      return this._discovery;
    }
  },
  Npw = new Lpw();
I(), NR(), Sn(), Wi(), nt(), xu(), Xn(), I(), nt();
var pFC = vn("INativeMcpDiscoveryHelperService"),
  Opw = "NativeMcpDiscoveryHelper";
em(), S1t(), I(), gn(), we(), hi(), Ya(), Qt(), ut(), Sn(), Wi(), nt(), xu(), b$(), I(), qn(), Qt();
function Fpw(e, t, n) {
  let i;
  try {
    i = JSON.parse(t.toString());
  } catch {
    return;
  }
  return Object.entries(i.mcpServers).map(([r, s]) => ({
    id: `${e}.${r}`,
    label: r,
    launch: s.url ? {
      type: 2,
      uri: Ae.parse(s.url),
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
var j6a = class {
    constructor(e) {
      this.remoteAuthority = e, this.order = 400, this.discoverySource = "claude-desktop", this.id = `claude-desktop.${this.remoteAuthority}`;
    }
    getFilePath({
      platform: e,
      winAppData: t,
      xdgHome: n,
      homedir: i
    }) {
      if (e === dS.Windows) {
        const r = t || Ae.joinPath(i, "AppData", "Roaming");
        return Ae.joinPath(r, "Claude", "claude_desktop_config.json");
      } else {
        if (e === dS.Mac) return Ae.joinPath(i, "Library", "Application Support", "Claude", "claude_desktop_config.json");
        {
          const r = n || Ae.joinPath(i, ".config");
          return Ae.joinPath(r, "Claude", "claude_desktop_config.json");
        }
      }
    }
    adaptFile(e, {
      homedir: t
    }) {
      return Fpw(this.id, e, t);
    }
  },
  Bpw = class extends j6a {
    constructor(e) {
      super(e), this.discoverySource = "windsurf", this.id = `windsurf.${this.remoteAuthority}`;
    }
    getFilePath({
      homedir: e
    }) {
      return Ae.joinPath(e, ".codeium", "windsurf", "mcp_config.json");
    }
  },
  Upw = class extends j6a {
    constructor(e) {
      super(e), this.discoverySource = "cursor-global", this.id = `cursor.${this.remoteAuthority}`;
    }
    getFilePath({
      homedir: e
    }) {
      return Ae.joinPath(e, ".cursor", "mcp.json");
    }
  },
  V6a = class extends Ee {
    constructor(e, t, n) {
      super(), this._fileService = t, this._mcpRegistry = n, this._fsDiscoveryEnabled = JW(vIy, !0, e);
    }
    _isDiscoveryEnabled(e, t) {
      const n = this._fsDiscoveryEnabled.read(e);
      return typeof n == "boolean" ? n : !(t && n[t] === !1);
    }
    watchFile(e, t, n, i) {
      const r = new We(),
        s = r.add(new on()),
        o = async () => {
          let a = [];
          try {
            const c = await this._fileService.readFile(e);
            a = i(c.value) || [];
          } catch {}
          a.length ? (t.serverDefinitions.set(a, void 0), s.value || (s.value = this._mcpRegistry.registerCollection(t))) : s.clear();
        };
      return r.add(aw((a, c) => {
        if (!this._isDiscoveryEnabled(a, n)) {
          s.clear();
          return;
        }
        const l = c.add(new sc(o, 500)),
          u = c.add(this._fileService.createWatcher(e, {
            recursive: !1,
            excludes: []
          }));
        c.add(u.onDidChange(() => l.schedule())), o();
      })), r;
    }
  };
V6a = re([C(0, qt), C(1, Mi), C(2, Dxt)], V6a);
var q6a = class extends V6a {
  constructor(e, t, n, i, r, s) {
    super(s, n, r), this.suffix = "", e && (this.suffix = " " + k(7670, null, t.getHostLabel(ft.vscodeRemote, e))), this.adapters = [i.createInstance(j6a, e), i.createInstance(Upw, e), i.createInstance(Bpw, e)];
  }
  setDetails(e) {
    if (!e) return;
    const t = {
      ...e,
      homedir: Ae.revive(e.homedir),
      xdgHome: e.xdgHome ? Ae.revive(e.xdgHome) : void 0,
      winAppData: e.winAppData ? Ae.revive(e.winAppData) : void 0
    };
    for (const n of this.adapters) {
      const i = n.getFilePath(t);
      if (!i) continue;
      const r = {
        id: n.id,
        label: fIy[n.discoverySource] + this.suffix,
        remoteAuthority: n.remoteAuthority,
        scope: 0,
        isTrustedByDefault: !1,
        serverDefinitions: Qo(this, []),
        presentation: {
          origin: i,
          order: n.order + (n.remoteAuthority ? -50 : 0)
        }
      };
      this._register(this.watchFile(i, r, n.discoverySource, s => n.adaptFile(s, t)));
    }
  }
};
q6a = re([C(1, pc), C(2, Mi), C(3, wt), C(4, Dxt), C(5, qt)], q6a);
var z6a = class extends q6a {
  constructor(e, t, n, i, r, s, o, a) {
    super(null, i, r, s, o, a), this.mainProcess = e, this.logService = t, this.structuredLogService = n;
  }
  start() {
    Nx.toService(this.mainProcess.getChannel(Opw)).load().then(t => this.setDetails(t), t => {
      this.logService.warn("Error getting main process MCP environment", t), hy(this.structuredLogService, "warn", "[NativeMcpDiscovery] Error getting main process MCP environment", t instanceof Error ? t : void 0, {
        subkey: "native_discovery"
      }), this.setDetails(void 0);
    });
  }
};
z6a = re([C(0, YN), C(1, Gn), C(2, Yh), C(3, pc), C(4, Mi), C(5, wt), C(6, Dxt), C(7, qt)], z6a), Npw.register(new uc(z6a)), I(), ut(), ni(), Uu(), tr(), tf(), Qt(), hi(), Ks();
var Vqm = "fs_watcher_debug_logging",
  qqm = class wig extends vt {
    constructor() {
      super({
        id: wig.ID,
        title: De(12838, "Start File Watch Recording"),
        category: Kn.Developer,
        f1: !0
      });
    }
    async run(t) {
      const n = t.get(pi),
        i = t.get(VZo),
        r = t.get(yd),
        s = t.get(rv);
      if (!t.get(zr).checkFeatureGate(Vqm, {
        disableExposureLog: !1
      })) {
        n.warn(k(12831, null, Vqm));
        return;
      }
      if (i.isRecording) {
        const l = await i.stopRecording();
        n.info(k(12832, null, l.changedPaths.length, l.watcherStats.length));
        return;
      }
      i.startRecording();
      const a = {
          id: "stopFileWatchRecording",
          label: k(12833, null),
          tooltip: k(12834, null),
          enabled: !0,
          class: "codicon codicon-stop",
          run: async () => {
            a.enabled = !1;
            const l = await i.stopRecording();
            c.close();
            const u = Ae.joinPath(s.userDataSyncHome, "..", "file-watch-recordings");
            n.prompt(_i.Info, k(12835, null, l.changedPaths.length, l.totalEventsReceived, l.watcherStats.length), [{
              label: k(12836, null),
              run: () => r.showItemInFolder(u.with({
                scheme: ft.file
              }).fsPath)
            }]);
          }
        },
        c = await n.notify({
          severity: _i.Info,
          message: k(12837, null),
          progress: {
            infinite: !0
          },
          actions: {
            primary: [a]
          }
        });
    }
  };
qqm.ID = "workbench.action.startFileWatchRecording";
var $pw = qqm;
Ye($pw), I(), Ct(), we(), Ui(), Mn(), Na(), di(), rl();
var K6a = class extends Ee {
  constructor(e, t, n) {
    super(), this.workspaceContextService = e, this.composerDataService = t, this.reactiveStorageService = n, this._onDidChangeContent = this._register(new be()), this.onDidChangeContent = this._onDidChangeContent.event;
    const i = () => this._onDidChangeContent.fire();
    this._register(this.workspaceContextService.onDidChangeWorkbenchState(i)), this._register(this.workspaceContextService.onDidChangeWorkspaceFolders(i)), this._register(this.workspaceContextService.onDidChangeWorkspaceName(i)), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => this.composerDataService.allComposersData.allComposers],
      onChange: i
    }));
  }
  async createContent({
    profileId: e
  }) {
    const t = this.workspaceContextService.getWorkspace(),
      n = NYk(this.composerDataService.allComposersData.allComposers ?? [], i => ik.hasComposerNotification(i));
    return {
      producerId: `classic:${e}:${t.id}`,
      cloudDiscoveryScopes: [],
      sections: n.items.length === 0 ? [] : [{
        id: `workspace:${t.id}`,
        label: this.getWorkspaceLabel(),
        items: n.items
      }],
      notificationCandidates: n.notificationCandidates
    };
  }
  getWorkspaceLabel() {
    const e = this.workspaceContextService.getWorkspace();
    if (e.configuration) {
      const t = _o(e.configuration);
      return t.endsWith(ove) ? t.slice(0, -ove.length) : t;
    }
    return e.folders.length === 1 ? _o(e.folders[0].uri) : e.folders.length > 1 ? "Workspace" : "Home";
  }
};
K6a = re([C(0, ei), C(1, Qs), C(2, Co)], K6a), un(C$m, K6a, 1, 1), I(), Mn(), VNe();
var Hpw = class {
  emit(e) {}
};
un(dae, Hpw, 1, 1), I(), ms(), ep(), we(), Xn(), Ul(), ea(), ro(), Ir();
var Y6a = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.layoutService = e, this.hostService = t, this.logService = n, this.analyticsService = i, this.AGENT_VISIBILITY_CAPTURE_INTERVAL_SEC = 1200, this._fgAgentPaneVisible = !1, this._totalAgentPaneVisibleTimeSec = 0, this._totalForegroundTimeSec = 0, this._focusEventHandle = this._register(new on()), this._partChangeHandle = this._register(new on()), this._trackAgentPaneVisibility();
  }
  _initializeStartTimes() {
    this.hostService.hasFocus && (this._foregroundStartTime = Date.now()), this._fgAgentPaneVisible = this.layoutService.isVisible("workbench.parts.auxiliarybar"), this.hostService.hasFocus && this._fgAgentPaneVisible && (this._agentVisibleStartTime = Date.now());
  }
  _trackAgentPaneVisibility() {
    Pl(this._agentVisibilityCaptureIntervalHandle) || (this._totalAgentPaneVisibleTimeSec = 0, this._totalForegroundTimeSec = 0, this._initializeStartTimes(), this._partChangeHandle.value = this.layoutService.onDidChangePartVisibility(() => {
      this._handleVisibility(this.layoutService.isVisible("workbench.parts.auxiliarybar"));
    }), this._setupWindowFocusListeners(), this._agentVisibilityCaptureIntervalHandle = rn.setInterval(() => {
      this._recordSummary();
    }, this.AGENT_VISIBILITY_CAPTURE_INTERVAL_SEC * 1e3));
  }
  _recordSummary() {
    if (this._fgAgentPaneVisible && Pl(this._agentVisibleStartTime)) {
      const e = Date.now();
      this._totalAgentPaneVisibleTimeSec += (e - this._agentVisibleStartTime) / 1e3, this._agentVisibleStartTime = e;
    }
    if (Pl(this._foregroundStartTime)) {
      const e = Date.now();
      this._totalForegroundTimeSec += (e - this._foregroundStartTime) / 1e3, this._foregroundStartTime = e;
    }
    this.analyticsService.trackEvent("composer.visibility_summary", {
      totalApplicationForegroundTimeSec: this._totalForegroundTimeSec,
      visibleTimeSec: this._totalAgentPaneVisibleTimeSec
    }), this._totalAgentPaneVisibleTimeSec = 0, this._totalForegroundTimeSec = 0;
  }
  _handleVisibility(e) {
    if (e && !this._fgAgentPaneVisible) Pl(this._foregroundStartTime) && (this._agentVisibleStartTime = Date.now()), this._fgAgentPaneVisible = !0;else if (!e && this._fgAgentPaneVisible) {
      if (!Pl(this._agentVisibleStartTime)) {
        this.logService.warn("AgentsTelemetry: agentVisibleStartTime is undefined -- agent pane is already hidden.");
        return;
      }
      this._totalAgentPaneVisibleTimeSec += (Date.now() - this._agentVisibleStartTime) / 1e3, this._agentVisibleStartTime = void 0, this._fgAgentPaneVisible = !1;
    }
  }
  _setupWindowFocusListeners() {
    this._focusEventHandle.value = this.hostService.onDidChangeFocus(e => {
      e && !Pl(this._foregroundStartTime) ? (this._fgAgentPaneVisible && (this._agentVisibleStartTime = Date.now()), this._foregroundStartTime = Date.now()) : !e && Pl(this._foregroundStartTime) && (this._fgAgentPaneVisible && Pl(this._agentVisibleStartTime) && (this._totalAgentPaneVisibleTimeSec += (Date.now() - this._agentVisibleStartTime) / 1e3, this._agentVisibleStartTime = void 0), this._totalForegroundTimeSec += (Date.now() - this._foregroundStartTime) / 1e3, this._foregroundStartTime = void 0);
    });
  }
  _untrackAgentPaneVisibility() {
    this._agentVisibilityCaptureIntervalHandle && (rn.clearInterval(this._agentVisibilityCaptureIntervalHandle), this._agentVisibilityCaptureIntervalHandle = void 0, this._agentVisibleStartTime = void 0), this._focusEventHandle.value && (this._focusEventHandle.clear(), this._foregroundStartTime = void 0), this._partChangeHandle.value && this._partChangeHandle.clear();
  }
  dispose() {
    this._untrackAgentPaneVisibility(), super.dispose();
  }
};
Y6a = re([C(0, Vc), C(1, ec), C(2, Gn), C(3, Yo)], Y6a), ls("agentsTelemetry", Y6a, ds.Eventually), I(), we(), Ir(), ro(), ms(), Ul(), Xn(), ea(), uz(), Vn(), Ks();
var X6a = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this.appLayoutService = e, this.hostService = t, this.logService = n, this.analyticsService = i, this.experimentService = r, this.storageService = s, this.AGENT_LAYOUT_VISIBILITY_CAPTURE_INTERVAL_SEC = 1200, this._totalAgentLayoutVisibleTimeSec = 0, this._totalForegroundTimeSec = 0, this._focusEventHandle = this._register(new on()), this._trackAgentLayoutVisibility();
  }
  _initializeStartTimes() {
    const e = this.hostService.hasFocus,
      t = mSe(this.storageService);
    e && (this._foregroundStartTime = Date.now()), t && e && (this._agentLayoutVisibleStartTime = Date.now());
  }
  _trackAgentLayoutVisibility() {
    Pl(this._agentLayoutVisibilityCaptureIntervalHandle) || (this._totalAgentLayoutVisibleTimeSec = 0, this._totalForegroundTimeSec = 0, this._initializeStartTimes(), this._setupWindowFocusListeners(), this._agentLayoutVisibilityCaptureIntervalHandle = rn.setInterval(() => {
      this._recordSummary();
    }, this.AGENT_LAYOUT_VISIBILITY_CAPTURE_INTERVAL_SEC * 1e3));
  }
  _recordSummary() {
    const e = mSe(this.storageService);
    if (e && Pl(this._agentLayoutVisibleStartTime)) {
      const t = Date.now(),
        n = (t - this._agentLayoutVisibleStartTime) / 1e3;
      this._totalAgentLayoutVisibleTimeSec += n, this._agentLayoutVisibleStartTime = t;
    }
    if (Pl(this._foregroundStartTime)) {
      const t = Date.now(),
        n = (t - this._foregroundStartTime) / 1e3;
      this._totalForegroundTimeSec += n, this._foregroundStartTime = t;
    }
    e && this.analyticsService.trackEvent("agent_layout.visibility_summary", {
      totalApplicationForegroundTimeSec: this._totalForegroundTimeSec,
      visibleTimeSec: this._totalAgentLayoutVisibleTimeSec
    }), this._totalAgentLayoutVisibleTimeSec = 0, this._totalForegroundTimeSec = 0;
  }
  _setupWindowFocusListeners() {
    const e = mSe(this.storageService);
    this._focusEventHandle.value = this.hostService.onDidChangeFocus(t => {
      if (t && !Pl(this._foregroundStartTime)) e && (this._agentLayoutVisibleStartTime = Date.now()), this._foregroundStartTime = Date.now();else if (!t && Pl(this._foregroundStartTime)) {
        if (e && Pl(this._agentLayoutVisibleStartTime)) {
          const i = (Date.now() - this._agentLayoutVisibleStartTime) / 1e3;
          this._totalAgentLayoutVisibleTimeSec += i, this._agentLayoutVisibleStartTime = void 0;
        }
        const n = (Date.now() - this._foregroundStartTime) / 1e3;
        this._totalForegroundTimeSec += n, this._foregroundStartTime = void 0;
      }
    });
  }
  _untrackAgentLayoutVisibility() {
    this._agentLayoutVisibilityCaptureIntervalHandle && (rn.clearInterval(this._agentLayoutVisibilityCaptureIntervalHandle), this._agentLayoutVisibilityCaptureIntervalHandle = void 0, this._agentLayoutVisibleStartTime = void 0), this._focusEventHandle.value && (this._focusEventHandle.clear(), this._foregroundStartTime = void 0);
  }
  dispose() {
    this._untrackAgentLayoutVisibility(), super.dispose();
  }
};
X6a = re([C(0, d9), C(1, ec), C(2, Gn), C(3, Yo), C(4, zr), C(5, _n)], X6a), ls("appLayoutTelemetry", X6a, ds.Eventually), I(), we(), Xn(), Vn(), ms(), wo(), jr();