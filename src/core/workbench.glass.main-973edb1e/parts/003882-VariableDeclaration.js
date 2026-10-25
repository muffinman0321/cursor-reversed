var Rv = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p) {
    if (super(), this.logService = t, this.productService = e, this.environmentService = n, this.instantiationService = i, this.nativeHostService = r, this.aiServerConfigService = s, this.cursorAuthService = o, this.metricsService = a, this.telemetryService = l, this.remoteAgentService = c, this.storageService = u, this.notificationService = d, this.experimentService = h, this.analyticsService = p, this.currentConfig = {
      metricsEnabled: !1,
      metricsIntervalSec: Rv.DEFAULT_METRICS_CAPTURE_INTERVAL_SEC,
      metricsMinInteractionsForLoaf: Rv.DEFAULT_MIN_INTERACTIONS_FOR_LOAF,
      metricsMinForegroundTimeMs: Rv.DEFAULT_MIN_FOREGROUND_TIME_MS,
      metricsCombinedInpDropHighestCount: Rv.DEFAULT_COMBINED_INP_DROP_HIGHEST_COUNT,
      metricsClickInpDropHighestCount: Rv.DEFAULT_CLICK_INP_DROP_HIGHEST_COUNT,
      metricsKeypressInpDropHighestCount: Rv.DEFAULT_KEYPRESS_INP_DROP_HIGHEST_COUNT,
      metricsAnalyticsSummaryEveryNWindows: Rv.DEFAULT_ANALYTICS_SUMMARY_EVERY_N_WINDOWS,
      profilingEnabled: !1,
      profilingIntervalSec: Rv.DEFAULT_PROFILING_CAPTURE_INTERVAL_SEC,
      profilingMaxBufferSize: Rv.DEFAULT_PROFILING_MAX_BUFFER_SIZE,
      profilingInteractionDurationThresholdMs: Rv.DEFAULT_PROFILING_INTERACTION_DURATION_THRESHOLD_MS,
      profilingSampleIntervalMs: Rv.DEFAULT_PROFILER_SAMPLE_INTERVAL_MS
    }, this._isPrivacyMode = !1, this._profilerInteractionById = new Map(), this._profileCommonTags = {}, this._metricsInteractionById = new Map(), this._slowestInteractionsByType = new Map(), this._interactionTypeCount = new Map(), this._combinedSlowestInteractions = [], this._foregroundLoAFCount = 0, this._foregroundStartTime = 0, this._totalForegroundTimeMs = 0, this._analyticsWindowsAccumulated = 0, this._analyticsInteractionCount = 0, this._analyticsLoafCount = 0, this._analyticsForegroundTimeMs = 0, this._analyticsMaxInpMsByType = new Map(), this._slowInteractionSentryEnabled = !1, this._slowInteractionSentryThresholdMs = Rv.DEFAULT_SLOW_INTERACTION_SENTRY_THRESHOLD_MS, this._slowInteractionSentryInteractionById = new Map(), this._slowInteractionSentryFinalizeTimeoutById = this._register(new ua()), this._clockSkewSamples = [], this._windowHiddenIntervals = [], this._windowHiddenSincePerfTs = void 0, this._loafAttributionEntries = [], this._slowInteractionSentryCapturedIds = new Set(), this._surfaceByEventTs = new Map(), this._isDevUser = !1, this._isDebug = !1, this._isWindowActive = !0, this._isStartup = !0, this._isFrameTicking = !1, this._configOrPrivacyChangeGate = new Goy(), this._telemetryChangeGate = new Goy(), this._startupBarrier = new b8(), this._backendClient = this._register(this.instantiationService.createInstance(gb, {
      service: A_b
    })), this._isDebug = !this.environmentService.isBuilt || this.productService.version.includes("debug"), this._isPrivacyMode = this.cursorAuthService.privacyMode(), this._computeProfileCommonTags(), this._setupWindowFocusListeners(), this._setupSurfaceEventListeners(), this._isPrivacyMode) this._isStartup = !1, this._startupBarrier.open();else {
      const b = this.aiServerConfigService?.cachedServerConfig?.interactionConfig?.metricsStartupThresholdSec ?? Rv.DEFAULT_STARTUP_THRESHOLD_SEC;
      this._startupTimeout = Ut.setTimeout(async () => {
        if (!this._isPrivacyMode && this.currentConfig.metricsEnabled) try {
          await this._telemetryChangeGate.run(() => this._rotateMetricsWindow());
        } catch (y) {
          this.logService.error("SmoothnessService: Error rotating startup metrics window", y);
        }
        this._isStartup = !1, this._startupBarrier.open();
      }, b * 1e3);
    }
    this._register(this.cursorAuthService.onDidPotentiallyChangePrivacyMode(async b => {
      await this._configOrPrivacyChangeGate.run(() => this._handlePotentialPrivacyModeChange(b));
    })), this._register(this.aiServerConfigService.onDidRefreshServerConfig(() => {
      this._configChangeTimeout = Ut.setTimeout(async () => {
        try {
          await this._startupBarrier.wait(), await this._configOrPrivacyChangeGate.run(() => this._handleServerConfigChange());
        } catch (b) {
          this.logService.error("SmoothnessService: Error handling server config change", b);
        }
      }, 100);
    }));
    const f = this.experimentService.getDynamicConfigParamProperty("renderer_slow_interaction_sentry_config", "enabled"),
      g = this.experimentService.getDynamicConfigParamProperty("renderer_slow_interaction_sentry_config", "threshold_ms");
    this._slowInteractionSentryEnabled = f.nonReactive() ?? !1, this._slowInteractionSentryThresholdMs = PIe(g.nonReactive(), Rv.DEFAULT_SLOW_INTERACTION_SENTRY_THRESHOLD_MS), this._register(f.event(b => {
      const y = this._slowInteractionSentryEnabled;
      this._slowInteractionSentryEnabled = b ?? !1, y !== this._slowInteractionSentryEnabled && this._configOrPrivacyChangeGate.run(() => this._handleSlowInteractionSentryConfigChange());
    })), this._register(g.event(b => {
      this._slowInteractionSentryThresholdMs = PIe(b, Rv.DEFAULT_SLOW_INTERACTION_SENTRY_THRESHOLD_MS);
    }));
    const _ = this.experimentService.getDynamicConfigParamProperty("renderer_slow_interaction_sentry_config", "commit_attribution");
    Dfd(_.nonReactive() === !0), this._register(_.event(b => {
      Dfd(b === !0);
    })), this._configOrPrivacyChangeGate.run(async () => {
      await this._handleServerConfigChange(!0), await this._handleSlowInteractionSentryConfigChange();
    });
  }
  getDatadogProfilesUrl() {
    if (!this.telemetryService.sessionId) return;
    const e = `service%3Acursor-client-%2A%20profile_config%3Aweb%20session_id%3A${encodeURIComponent(this.telemetryService.sessionId)}`,
      i = ["timestamp", "service", "version", "host", "auth_id", "ui.interaction.type", "ui.interaction.duration"].map(o => encodeURIComponent(o)).join("%2C");
    return `https://us5.datadoghq.com/profiling/explorer?${`query=${e}&cols=${i}&profile_type=cpu-time&top_n=100&top_o=top&viz=stream`}`;
  }
  isDebugBuild() {
    return this._isDebug;
  }
  async _handleServerConfigChange(t = !1) {
    Ut.clearTimeout(this._configChangeTimeout);
    const e = this.aiServerConfigService.cachedServerConfig;
    if (!e || e === void 0) return;
    this._isDevUser = e.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers;
    const n = e.interactionConfig;
    if (!n) {
      this.currentConfig.metricsEnabled = !1, this.currentConfig.profilingEnabled = !1, await this._telemetryChangeGate.run(() => this._stopTelemetry()), this._slowInteractionSentryEnabled && (await this._telemetryChangeGate.run(() => this._startTelemetry()));
      return;
    }
    const i = this._processConfig(n);
    bW(this.currentConfig, i) || (this.currentConfig = i, t ? await this._telemetryChangeGate.run(() => this._startTelemetry()) : await this._telemetryChangeGate.run(() => this._stopStartTelemetry()));
  }
  _processConfig(t) {
    let e = !1,
      n = !1;
    if (!t) return e = !1, n = !1, {
      ...this.currentConfig,
      profilingEnabled: e,
      metricsEnabled: n
    };
    let i = PIe(t.metricsIntervalSec, Rv.DEFAULT_METRICS_CAPTURE_INTERVAL_SEC),
      r = PIe(t.metricsMinInteractionsForLoaf, Rv.DEFAULT_MIN_INTERACTIONS_FOR_LOAF),
      s = PIe(t.metricsMinForegroundTimeMs, Rv.DEFAULT_MIN_FOREGROUND_TIME_MS),
      o = PIe(t.metricsCombinedInpDropHighestCount, Rv.DEFAULT_COMBINED_INP_DROP_HIGHEST_COUNT),
      a = PIe(t.metricsClickInpDropHighestCount, Rv.DEFAULT_CLICK_INP_DROP_HIGHEST_COUNT),
      l = PIe(t.metricsKeypressInpDropHighestCount, Rv.DEFAULT_KEYPRESS_INP_DROP_HIGHEST_COUNT),
      c = PIe(t.analyticsSummaryEveryNWindows, Rv.DEFAULT_ANALYTICS_SUMMARY_EVERY_N_WINDOWS),
      u = PIe(t.profilingMaxBufferSize, Rv.DEFAULT_PROFILING_MAX_BUFFER_SIZE),
      d = PIe(t.profilingIntervalSec, Rv.DEFAULT_PROFILING_CAPTURE_INTERVAL_SEC),
      h = PIe(t.profilingInteractionDurationThresholdMs, Rv.DEFAULT_PROFILING_INTERACTION_DURATION_THRESHOLD_MS),
      p = PIe(t.profilingSampleIntervalMs, Rv.DEFAULT_PROFILER_SAMPLE_INTERVAL_MS);
    return typeof globalThis.Profiler != "function" ? (this.logService.debug("SmoothnessService: Profiler is not available, disabling renderer profiling"), e = !1) : e = t.profilingEnabled && d > 0, n = t.metricsEnabled && i > 0, {
      metricsEnabled: n,
      metricsIntervalSec: i,
      metricsMinInteractionsForLoaf: r,
      metricsMinForegroundTimeMs: s,
      metricsCombinedInpDropHighestCount: o,
      metricsClickInpDropHighestCount: a,
      metricsKeypressInpDropHighestCount: l,
      metricsAnalyticsSummaryEveryNWindows: c,
      profilingEnabled: e,
      profilingIntervalSec: d,
      profilingMaxBufferSize: u,
      profilingInteractionDurationThresholdMs: h,
      profilingSampleIntervalMs: p
    };
  }
  async _handlePotentialPrivacyModeChange(t) {
    t && !this._isPrivacyMode ? (this.logService.debug("SmoothnessService: Privacy mode enabled -- stopping"), this._isPrivacyMode = !0, Ym(this._startupTimeout) && (Ut.clearTimeout(this._startupTimeout), this._startupTimeout = void 0, this._isStartup = !1, this._startupBarrier.open()), await this._telemetryChangeGate.run(() => this._stopTelemetry())) : !t && this._isPrivacyMode && (this._isPrivacyMode = !1, await this._telemetryChangeGate.run(() => this._stopStartTelemetry()));
  }
  async _handleSlowInteractionSentryConfigChange() {
    this._clearSlowInteractionSentryState(), !this._isPrivacyMode && (this._slowInteractionSentryEnabled ? await this._telemetryChangeGate.run(() => this._startTelemetry()) : (Ut.clearInterval(this._clockSkewSampleIntervalHandle), this._clockSkewSampleIntervalHandle = void 0, !this.currentConfig.metricsEnabled && !this.currentConfig.profilingEnabled && (await this._telemetryChangeGate.run(() => this._stopTelemetry()))));
  }
  _setupPerformanceObserver() {
    const t = Ut.PerformanceObserver;
    if (!t || !t.supportedEntryTypes?.includes("event")) {
      this.logService.debug("SmoothnessService: PerformanceObserver not supported for events");
      return;
    }
    this._performanceObserver = new t(e => {
      this._recordClockSkewSample();
      for (const n of e.getEntries()) {
        const i = n.target;
        let r = {};
        if (i instanceof Element) {
          const l = i.closest("[data-perf-id], [aria-id]");
          r = {
            element: i.tagName.toLowerCase(),
            id: i.id || void 0,
            className: i.className || void 0,
            ariaLabel: i.getAttribute("aria-label") || void 0,
            ariaId: l?.getAttribute("data-perf-id") ?? l?.getAttribute("aria-id") ?? void 0
          };
        }
        const s = this._mapPerformanceEventType(n.name);
        if (!s || !Ym(n.interactionId)) continue;
        const o = Math.max(0, n.processingStart - n.startTime),
          a = Math.max(0, n.processingEnd - n.processingStart);
        this._addPerformanceEvent(n.interactionId, s, n.startTime, o, a, n.duration, {
          ariaId: r.ariaId,
          surface: this._resolveSurface(n)
        });
      }
    });
    try {
      this._performanceObserver.observe({
        type: "event",
        buffered: !0,
        durationThreshold: 16
      });
    } catch (e) {
      this.logService.debug("SmoothnessService: Could not call observe() with durationThreshold", e);
      try {
        this._performanceObserver.observe({
          type: "event",
          buffered: !0
        });
      } catch (n) {
        this.logService.debug("SmoothnessService: Failed to set up PerformanceObserver", n), this._performanceObserver = void 0;
      }
    }
  }
  static _surfaceForTarget(t) {
    return t instanceof Element ? t.closest("[data-perf-surface]")?.getAttribute("data-perf-surface") ?? void 0 : void 0;
  }
  _resolveSurface(t) {
    const e = Rv._surfaceForTarget(t.target);
    if (e !== void 0) return e;
    const n = Math.round(t.startTime);
    for (let i = 0; i <= 5; i++) {
      const r = this._surfaceByEventTs.get(n + i) ?? this._surfaceByEventTs.get(n - i);
      if (r !== void 0) return r;
    }
  }
  _setupSurfaceEventListeners() {
    const t = n => {
        const i = Rv._surfaceForTarget(n.target);
        i !== void 0 && (this._surfaceByEventTs.set(Math.round(n.timeStamp), i), this._surfaceByEventTs.size > Rv.SURFACE_BY_EVENT_TS_MAX && this._surfaceByEventTs.delete(this._surfaceByEventTs.keys().next().value));
      },
      e = {
        capture: !0,
        passive: !0
      };
    for (const n of Rv.SURFACE_EVENT_NAMES) Ut.addEventListener(n, t, e);
    this._register(On(() => {
      for (const n of Rv.SURFACE_EVENT_NAMES) Ut.removeEventListener(n, t, e);
    }));
  }
  _setupWindowFocusListeners() {
    const t = () => {
        this._isWindowActive || (this._isWindowActive = !0, this._foregroundStartTime = performance.now(), this._windowHiddenSincePerfTs !== void 0 && (this._windowHiddenIntervals.push({
          startPerfTs: this._windowHiddenSincePerfTs,
          endPerfTs: performance.now()
        }), this._windowHiddenIntervals = pKx(this._windowHiddenIntervals, performance.now()), this._windowHiddenSincePerfTs = void 0));
      },
      e = () => {
        this._isWindowActive && (this._isWindowActive = !1, this._totalForegroundTimeMs += performance.now() - this._foregroundStartTime, this._windowHiddenSincePerfTs = performance.now());
      };
    Ut.addEventListener("focus", t), Ut.addEventListener("blur", e), this._register({
      dispose: () => {
        Ut.removeEventListener("focus", t), Ut.removeEventListener("blur", e);
      }
    }), this._isWindowActive && (this._foregroundStartTime = performance.now());
  }
  _setupLongAnimationFrameObserver() {
    const t = Ut.PerformanceObserver;
    if (!t || !t.supportedEntryTypes?.includes("long-animation-frame")) {
      this.logService.debug("PerformanceEventService: PerformanceObserver not supported for long-animation-frame");
      return;
    }
    this._longAnimationFrameObserver = new t(e => {
      this._recordClockSkewSample();
      for (const n of e.getEntries()) this._slowInteractionSentryEnabled && this._recordLoafAttribution(n), this._isWindowActive && this._foregroundLoAFCount++;
    });
    try {
      this._longAnimationFrameObserver.observe({
        type: "long-animation-frame",
        buffered: !0
      });
    } catch (e) {
      this.logService.debug("PerformanceEventService: Failed to set up Long Animation Frame observer", e), this._longAnimationFrameObserver = void 0;
    }
  }
  _recordClockSkewSample() {
    const t = {
        perfTs: performance.now(),
        wallTs: Date.now()
      },
      e = this._clockSkewSamples[this._clockSkewSamples.length - 1];
    e && !lKx(e, t) || (this._clockSkewSamples.push(t), this._clockSkewSamples.length > Rv.CLOCK_SKEW_MAX_SAMPLES && this._clockSkewSamples.shift());
  }
  _recordLoafAttribution(t) {
    let e = 0,
      n = 0;
    for (const i of t.scripts) e += i.duration, n += i.forcedStyleAndLayoutDuration;
    this._loafAttributionEntries.push({
      startTime: t.startTime,
      duration: t.duration,
      scriptCount: t.scripts.length,
      scriptsTotalDurationMs: e,
      scriptsTotalForcedStyleAndLayoutMs: n,
      scripts: mKx(t.scripts, 3).map(i => ({
        url: rWn(i.sourceURL ?? ""),
        functionName: rWn(i.sourceFunctionName ?? ""),
        charPosition: i.sourceCharPosition ?? -1,
        durationMs: Math.round(i.duration),
        forcedStyleAndLayoutMs: Math.round(i.forcedStyleAndLayoutDuration),
        invoker: rWn(i.invoker ?? ""),
        invokerType: i.invokerType ?? ""
      }))
    }), this._loafAttributionEntries.length > Rv.LOAF_ATTRIBUTION_MAX_ENTRIES && this._loafAttributionEntries.shift();
  }
  _stopObservers() {
    this._performanceObserver?.disconnect(), this._performanceObserver = void 0, this._longAnimationFrameObserver?.disconnect(), this._longAnimationFrameObserver = void 0, this._isFrameTicking = !1;
  }
  async _stopStartTelemetry() {
    await this._stopTelemetry(), await this._startTelemetry();
  }
  async _startTelemetry() {
    if (!this._isPrivacyMode && ((this.currentConfig.metricsEnabled || this.currentConfig.profilingEnabled || this._slowInteractionSentryEnabled) && !this._performanceObserver && this._setupPerformanceObserver(), (this.currentConfig.metricsEnabled || this._slowInteractionSentryEnabled) && !this._longAnimationFrameObserver && this._setupLongAnimationFrameObserver(), this._slowInteractionSentryEnabled && !Ym(this._clockSkewSampleIntervalHandle) && (this._recordClockSkewSample(), this._clockSkewSampleIntervalHandle = Ut.setInterval(() => this._recordClockSkewSample(), Rv.CLOCK_SKEW_SAMPLE_INTERVAL_MS)), !(Ym(this._metricsIntervalHandle) || Ym(this._profilingIntervalHandle)) && (this.currentConfig.metricsEnabled && (this.logService.debug("SmoothnessService: Starting UI responsiveness metrics"), this._isWindowActive && (this._foregroundStartTime = performance.now()), this._metricsIntervalHandle = Ut.setInterval(async () => {
      await this._telemetryChangeGate.run(() => this._rotateMetricsWindow());
    }, this.currentConfig.metricsIntervalSec * 1e3)), this.currentConfig.profilingEnabled))) {
      if (this.logService.debug("SmoothnessService: Starting interaction profiling"), await this._startProfiling(), this._isPrivacyMode) {
        await this._stopTelemetry();
        return;
      }
      this._profilingIntervalHandle = Ut.setInterval(async () => {
        await this._telemetryChangeGate.run(() => this._rotateProfilingWindow());
      }, this.currentConfig.profilingIntervalSec * 1e3);
    }
  }
  async _stopTelemetry() {
    Ut.clearInterval(this._profilingIntervalHandle), this._profilingIntervalHandle = void 0, await this._endProfilingWindow(), this.logService.debug("SmoothnessService: Stopped interaction profiling"), this._stopObservers(), Ut.clearInterval(this._clockSkewSampleIntervalHandle), this._clockSkewSampleIntervalHandle = void 0, Ut.clearInterval(this._metricsIntervalHandle), this._metricsIntervalHandle = void 0, await this._rotateMetricsWindow({
      skipAnalytics: !0
    }), this._resetAnalyticsAccumulator(), this.logService.debug("SmoothnessService: Stopped UI responsiveness metrics"), this._clearSlowInteractionSentryState();
  }
  async _rotateProfilingWindow() {
    try {
      await this._endProfilingWindow();
    } catch (t) {
      this.logService.debug("SmoothnessService: Error ending profiling window", t);
    }
    await this._startProfiling();
  }
  async _startProfiling() {
    this._webProfiler && this._profilingStartTimestamp || (this.logService.debug("SmoothnessService: Starting new profiling window"), this._webProfiler = this._newWebProfiler(), this._profilingStartTimestamp = new Date());
  }
  async _endProfilingWindow() {
    if (!this._webProfiler || !this._profilingStartTimestamp) {
      this.logService.debug("SmoothnessService: No active profiling window");
      return;
    }
    const t = await this._webProfiler.stop(),
      e = Array.from(this._profilerInteractionById.values()),
      n = this._profilingStartTimestamp;
    this._webProfiler = void 0, this._profilingStartTimestamp = void 0, this._profilerInteractionById.clear(), this._flushInteractionProfile(t, e, n);
  }
  async _flushInteractionProfile(t, e, n) {
    const i = e.filter(r => r.performanceEndTimestamp - r.performanceStartTimestamp >= this.currentConfig.profilingInteractionDurationThresholdMs);
    i.length > 0 ? this._sendWebProfileToBackend(t, i, n) : this.logService.debug("SmoothnessService: No relevant interactions found in profile");
  }
  async _rotateMetricsWindow(t) {
    if (this._isPrivacyMode) this.logService.trace("SmoothnessService: Skipping UI responsiveness metrics computation -- privacy mode enabled.");else try {
      this._emitMetrics(t?.skipAnalytics ?? !1);
    } catch (e) {
      this.logService.debug("SmoothnessService: Failed to produce UI responsiveness metrics", e);
    }
    this._combinedSlowestInteractions = [], this._slowestInteractionsByType.clear(), this._interactionTypeCount.clear(), this._metricsInteractionById.clear(), this._foregroundLoAFCount = 0, this._totalForegroundTimeMs = 0, this._isWindowActive && (this._foregroundStartTime = performance.now());
  }
  _newWebProfiler() {
    const t = new Profiler({
      sampleInterval: this.currentConfig.profilingSampleIntervalMs,
      maxBufferSize: this.currentConfig.profilingMaxBufferSize
    });
    return t.addEventListener("samplebufferfull", async () => {
      this.logService.debug("SmoothnessService: Profiler stopped because sample buffer is full.");
    }), t;
  }
  async _sendWebProfileToBackend(t, e, n) {
    if (!this._backendClient) {
      this.logService.debug("SmoothnessService: No backend client found, skipping interaction window");
      return;
    }
    this.logService.debug(`SmoothnessService: Flushing profiling window to backend with ${e.length} slow interaction(s)`);
    try {
      const i = await this._backendClient.get(),
        r = e.map(c => new kdl({
          id: c.id.toString(),
          type: this._mapToProtoInteractionType(c.type),
          performanceStartTimestamp: c.performanceStartTimestamp,
          performanceEndTimestamp: c.performanceEndTimestamp
        })),
        s = new TextEncoder().encode(JSON.stringify(t)),
        o = new wdl({
          timestamp: Fs.fromDate(n),
          traceData: s,
          tags: this._profileCommonTags
        }),
        a = new Tdl({
          timeOrigin: Fs.fromDate(new Date(performance.timeOrigin)),
          webProfile: o,
          interactions: r,
          sessionId: this.telemetryService.sessionId
        });
      if (Rl.localMode) return;
      const l = await i.submitInteractionWindow(a);
      if (!l.success) {
        this.logService.debug("SmoothnessService: Failed to send profiling window to backend", l.errorMessage);
        return;
      }
    } catch (i) {
      this.logService.debug("SmoothnessService: Failed to send profiling window to backend", i);
    }
  }
  _emitMetrics(t = !1) {
    const e = this.getWorkspaceType(),
      n = {
        "metrics.version": Rv.METRICS_VERSION.toString(),
        startup: this._isStartup.toString(),
        workspace: e,
        "app-layout": Lh(this.storageService, "unifiedAppLayout")
      },
      i = Array.from(this._slowestInteractionsByType.values()).filter(c => c.length > 0).map(c => {
        const u = c[0].performanceEndTimestamp - c[0].performanceStartTimestamp;
        return {
          type: c[0].type,
          latency: u,
          element: c[0].ariaId,
          surface: c[0].surface,
          surfaceKind: c[0].surfaceAtStart ?? iWn
        };
      });
    if (i.forEach(({
      type: c,
      latency: u,
      element: d,
      surface: h,
      surfaceKind: p
    }) => {
      let f = {
        ...n,
        surface: h ?? "unknown",
        surface_kind: p
      };
      d && (f.element = d), this.metricsService.distribution({
        stat: `renderer.web.inp.${c}`,
        value: u,
        tags: f,
        scope: "window"
      });
    }), this._combinedSlowestInteractions.length > 0) {
      const c = this._combinedSlowestInteractions[0],
        u = c.performanceEndTimestamp - c.performanceStartTimestamp,
        d = {
          ...n,
          surface: c.surface ?? "unknown",
          surface_kind: c.surfaceAtStart ?? iWn
        };
      this.metricsService.distribution({
        stat: "renderer.web.inp",
        value: u,
        tags: d,
        scope: "window"
      }), this.metricsService.distribution({
        stat: "renderer.web.input_delay",
        value: c.performanceProcessingDelayMs,
        tags: d,
        scope: "window"
      });
    }
    if (this._isWindowActive && this._foregroundStartTime > 0 && (this._totalForegroundTimeMs += performance.now() - this._foregroundStartTime), this._totalForegroundTimeMs > 0 && (this._isStartup || this._metricsInteractionById.size > this.currentConfig.metricsMinInteractionsForLoaf && this._totalForegroundTimeMs > this.currentConfig.metricsMinForegroundTimeMs)) {
      const c = this._foregroundLoAFCount / (this._totalForegroundTimeMs / 6e4);
      this.metricsService.distribution({
        stat: "renderer.web.loaf.per_foreground_minute",
        value: c,
        tags: n,
        scope: "window"
      });
    }
    if (t) return;
    const r = this._combinedSlowestInteractions[0],
      s = r ? r.performanceEndTimestamp - r.performanceStartTimestamp : void 0,
      o = r?.performanceProcessingDelayMs,
      a = r ? r.surfaceAtStart ?? iWn : void 0,
      l = new Map(i.map(({
        type: c,
        latency: u
      }) => [c, u]));
    if (this._isStartup) {
      (this._metricsInteractionById.size > 0 || this._foregroundLoAFCount > 0 || this._totalForegroundTimeMs > 0) && this.analyticsService.trackEvent("client.web_vitals_summary", {
        metricsVersion: Rv.METRICS_VERSION,
        startup: !0,
        workspaceType: e,
        inpMs: s,
        inputDelayMs: o,
        surfaceKind: a,
        inpClickMs: l.get(Lfe.CLICK),
        inpKeypressMs: l.get(Lfe.KEYPRESS),
        inpOtherMs: l.get(Lfe.OTHER),
        interactionCount: this._metricsInteractionById.size,
        loafCount: this._foregroundLoAFCount,
        foregroundTimeMs: Math.round(this._totalForegroundTimeMs),
        windowCount: 1
      });
      return;
    }
    this._analyticsWindowsAccumulated++, this._analyticsInteractionCount += this._metricsInteractionById.size, this._analyticsLoafCount += this._foregroundLoAFCount, this._analyticsForegroundTimeMs += this._totalForegroundTimeMs, Ym(s) && (!Ym(this._analyticsMaxInpMs) || s > this._analyticsMaxInpMs) && (this._analyticsMaxInpMs = s, this._analyticsInputDelayAtMaxInpMs = o, this._analyticsSurfaceKindAtMaxInpMs = a);
    for (const {
      type: c,
      latency: u
    } of i) {
      const d = this._analyticsMaxInpMsByType.get(c);
      (!Ym(d) || u > d) && this._analyticsMaxInpMsByType.set(c, u);
    }
    this._analyticsWindowsAccumulated >= this.currentConfig.metricsAnalyticsSummaryEveryNWindows && this._emitAnalyticsSummary();
  }
  _emitAnalyticsSummary() {
    (this._analyticsInteractionCount > 0 || this._analyticsLoafCount > 0) && this.analyticsService.trackEvent("client.web_vitals_summary", {
      metricsVersion: Rv.METRICS_VERSION,
      startup: !1,
      workspaceType: this.getWorkspaceType(),
      inpMs: this._analyticsMaxInpMs,
      inputDelayMs: this._analyticsInputDelayAtMaxInpMs,
      surfaceKind: this._analyticsSurfaceKindAtMaxInpMs,
      inpClickMs: this._analyticsMaxInpMsByType.get(Lfe.CLICK),
      inpKeypressMs: this._analyticsMaxInpMsByType.get(Lfe.KEYPRESS),
      inpOtherMs: this._analyticsMaxInpMsByType.get(Lfe.OTHER),
      interactionCount: this._analyticsInteractionCount,
      loafCount: this._analyticsLoafCount,
      foregroundTimeMs: Math.round(this._analyticsForegroundTimeMs),
      windowCount: this._analyticsWindowsAccumulated
    }), this._resetAnalyticsAccumulator();
  }
  _resetAnalyticsAccumulator() {
    this._analyticsWindowsAccumulated = 0, this._analyticsInteractionCount = 0, this._analyticsLoafCount = 0, this._analyticsForegroundTimeMs = 0, this._analyticsMaxInpMs = void 0, this._analyticsInputDelayAtMaxInpMs = void 0, this._analyticsSurfaceKindAtMaxInpMs = void 0, this._analyticsMaxInpMsByType.clear();
  }
  _addPerformanceEvent(t, e, n, i, r, s, o) {
    if (t === void 0 || s === void 0 || t === 0) return;
    const a = {
      ...o,
      surfaceAtStart: hcu()
    };
    if (this.currentConfig.profilingEnabled && this._updateInteraction(this._profilerInteractionById, t, e, n, i, r, s, a), this._slowInteractionSentryEnabled) {
      const {
        interaction: l
      } = this._updateInteraction(this._slowInteractionSentryInteractionById, t, e, n, i, r, s, a);
      this._scheduleSlowInteractionSentryFinalization(l.id);
    }
    if (this.currentConfig.metricsEnabled) {
      const {
        interaction: l,
        isNew: c
      } = this._updateInteraction(this._metricsInteractionById, t, e, n, i, r, s, a);
      c && this._interactionTypeCount.set(l.type, (this._interactionTypeCount.get(l.type) ?? 0) + 1), this._updateINP(l, c);
    }
  }
  _updateInteraction(t, e, n, i, r, s, o, a) {
    let l = !1,
      c = t.get(e);
    if (!c) c = {
      id: e,
      type: this._mapToInteractionType(n),
      performanceStartTimestamp: i,
      performanceEndTimestamp: i + o,
      performanceProcessingDelayMs: r,
      performanceProcessingDurationMs: s,
      ariaId: a.ariaId,
      surface: a.surface,
      surfaceAtStart: a.surfaceAtStart
    }, t.set(e, c), l = !0;else {
      const u = c.performanceEndTimestamp - c.performanceStartTimestamp;
      o > u && (c.performanceStartTimestamp = i, c.performanceEndTimestamp = i + o, c.performanceProcessingDelayMs = r, c.performanceProcessingDurationMs = s, a.surface !== void 0 && (c.surface = a.surface)), c.type === Lfe.OTHER && (c.type = this._mapToInteractionType(n));
    }
    return {
      interaction: c,
      isNew: l
    };
  }
  _scheduleSlowInteractionSentryFinalization(t) {
    if (this._store.isDisposed) return;
    const e = Ut.setTimeout(() => this._finalizeSlowInteractionSentryEvent(t), Rv.SLOW_INTERACTION_SENTRY_FINALIZE_DELAY_MS);
    this._slowInteractionSentryFinalizeTimeoutById.set(t, On(() => Ut.clearTimeout(e)));
  }
  _finalizeSlowInteractionSentryEvent(t) {
    if (this._slowInteractionSentryFinalizeTimeoutById.deleteAndDispose(t), !this._slowInteractionSentryEnabled || this._isPrivacyMode) {
      this._slowInteractionSentryInteractionById.delete(t);
      return;
    }
    const e = this._slowInteractionSentryInteractionById.get(t);
    if (this._slowInteractionSentryInteractionById.delete(t), !e) return;
    const n = e.performanceEndTimestamp - e.performanceStartTimestamp;
    n < this._slowInteractionSentryThresholdMs || this._slowInteractionSentryCapturedIds.has(t) || (this._slowInteractionSentryCapturedIds.add(t), this._captureSlowInteractionSentryEvent(e, n));
  }
  _captureSlowInteractionSentryEvent(t, e) {
    this._recordClockSkewSample();
    const n = cKx(this._clockSkewSamples, t.performanceStartTimestamp, t.performanceEndTimestamp),
      i = hKx(this._windowHiddenIntervals, this._windowHiddenSincePerfTs, t.performanceStartTimestamp, t.performanceEndTimestamp),
      r = fKx(this._loafAttributionEntries, t.performanceStartTimestamp, t.performanceEndTimestamp),
      s = PQy(t.performanceStartTimestamp, t.performanceEndTimestamp, t.performanceEndTimestamp + Rv.SLOW_INTERACTION_SENTRY_FINALIZE_DELAY_MS),
      o = new Error(`Slow renderer interaction: ${t.type} took ${Math.round(e)}ms`);
    o.name = "SlowRendererInteractionDetected", M3(o, {
      captureContext: {
        fingerprint: ["renderer-slow-interaction", t.type],
        tags: {
          client_error_type: "renderer_slow_interaction",
          interaction_type: t.type,
          interaction_surface: t.surface ?? "unknown",
          duration_tier: qoy(e),
          processing_delay_tier: qoy(t.performanceProcessingDelayMs),
          capture_in_progress: this._wasDebuggingCaptureActive(t.performanceStartTimestamp, t.performanceEndTimestamp).toString(),
          startup: this._isStartup.toString(),
          workspace: this.getWorkspaceType(),
          "app-layout": Lh(this.storageService, "unifiedAppLayout"),
          "user.dev": this._isDevUser.toString(),
          surface_kind: t.surfaceAtStart ?? iWn,
          window_hidden: (i > 0).toString()
        },
        extra: {
          interactionId: t.id,
          durationMs: e,
          processingDelayMs: t.performanceProcessingDelayMs,
          processingDurationMs: t.performanceProcessingDurationMs,
          thresholdMs: this._slowInteractionSentryThresholdMs,
          performanceStartTimestamp: t.performanceStartTimestamp,
          performanceEndTimestamp: t.performanceEndTimestamp,
          perfTimeOrigin: Math.round(Ut.performance.timeOrigin),
          vscodeWindowId: Ut.vscodeWindowId,
          isWindowActive: this._isWindowActive,
          wallPerfSkewMs: n,
          wasSuspended: n >= Rv.SLOW_INTERACTION_SUSPEND_SKEW_THRESHOLD_MS,
          wasHidden: i > 0,
          hiddenMs: i,
          loafDurationMs: r ? Math.round(r.duration) : 0,
          loafScriptUrl: r?.scripts[0]?.url ?? "",
          loafScriptFunction: r?.scripts[0]?.functionName ?? "",
          loafScriptCharPosition: r?.scripts[0]?.charPosition ?? -1,
          loafScriptDurationMs: r?.scripts[0]?.durationMs ?? 0,
          loafForcedStyleAndLayoutMs: r?.scripts[0]?.forcedStyleAndLayoutMs ?? 0,
          loafScriptInvoker: r?.scripts[0]?.invoker ?? "",
          loafScriptInvokerType: r?.scripts[0]?.invokerType ?? "",
          loafScriptCount: r?.scriptCount ?? 0,
          loafScriptsTotalDurationMs: r ? Math.round(r.scriptsTotalDurationMs) : 0,
          loafScriptsTotalForcedStyleAndLayoutMs: r ? Math.round(r.scriptsTotalForcedStyleAndLayoutMs) : 0,
          loafScripts: r?.scripts ?? [],
          ...s
        }
      }
    });
  }
  _wasDebuggingCaptureActive(t, e) {
    const n = performance.now();
    let i = performance.getEntriesByName(Lno, "mark").map(s => s.startTime),
      r = performance.getEntriesByName(Ono, "mark").map(s => s.startTime);
    return vKx(i, r, n, Rv.CAPTURE_MARK_RETENTION_MS) && (performance.clearMarks(Lno), performance.clearMarks(Ono), i = [], r = []), gKx(i, r, t, e, n);
  }
  _clearSlowInteractionSentryState() {
    this._slowInteractionSentryFinalizeTimeoutById.clearAndDisposeAll(), this._slowInteractionSentryInteractionById.clear(), this._clockSkewSamples = [], this._loafAttributionEntries = [];
  }
  _updateINP(t, e) {
    {
      const n = t.type,
        i = this._slowestInteractionsByType.get(n) ?? [];
      if (i.findIndex(s => s.id === t.id) !== -1 || i.push(t), i.sort((s, o) => {
        const a = s.performanceEndTimestamp - s.performanceStartTimestamp;
        return o.performanceEndTimestamp - o.performanceStartTimestamp - a;
      }), i.splice(2), e) {
        const s = this._getDropAfterCount(n);
        (this._interactionTypeCount.get(n) ?? 0) % s === 0 && i.shift();
      }
      this._slowestInteractionsByType.set(n, i);
    }
    this._combinedSlowestInteractions.findIndex(i => i.id === t.id) !== -1 || this._combinedSlowestInteractions.push(t), this._combinedSlowestInteractions.sort((i, r) => {
      const s = i.performanceEndTimestamp - i.performanceStartTimestamp;
      return r.performanceEndTimestamp - r.performanceStartTimestamp - s;
    }), this._combinedSlowestInteractions.splice(2), e && this._metricsInteractionById.size % this.currentConfig.metricsCombinedInpDropHighestCount === 0 && this._combinedSlowestInteractions.shift();
  }
  _getDropAfterCount(t) {
    switch (t) {
      case Lfe.CLICK:
        return this.currentConfig.metricsClickInpDropHighestCount;
      case Lfe.KEYPRESS:
        return this.currentConfig.metricsKeypressInpDropHighestCount;
      default:
        return this.currentConfig.metricsCombinedInpDropHighestCount;
    }
  }
  async _computeProfileCommonTags() {
    if (Object.keys(this._profileCommonTags).length > 0) return;
    let t = {};
    try {
      const n = await this.nativeHostService.getOSProperties();
      t = {
        "os.platform": n.type,
        "os.arch": n.arch,
        "os.release": n.release
      };
    } catch (n) {
      this.logService.warn("SmoothnessService: Failed to compute OS tags", n);
    }
    const e = JUn(this.productService);
    this._profileCommonTags = {
      ...t,
      release_channel: e,
      channel: e,
      client_version: this.productService.version,
      "git.commit.sha": this.productService.realCommit ?? "unknown",
      "git.commit.sha_mangled": this.productService.commit ?? "unknown"
    };
  }
  _mapToInteractionType(t) {
    return Rv.CLICK_TYPES.includes(t) ? Lfe.CLICK : Rv.KEYPRESS_TYPES.includes(t) ? Lfe.KEYPRESS : Lfe.OTHER;
  }
  _mapToProtoInteractionType(t) {
    switch (t) {
      case Lfe.CLICK:
        return Mxi.CLICK;
      case Lfe.KEYPRESS:
        return Mxi.KEYPRESS;
      default:
        return Mxi.UNSPECIFIED;
    }
  }
  _mapPerformanceEventType(t) {
    switch (t) {
      case "click":
        return Nfe.CLICK;
      case "keydown":
        return Nfe.KEYDOWN;
      case "keyup":
        return Nfe.KEYUP;
      case "mousedown":
        return Nfe.MOUSEDOWN;
      case "mouseup":
        return Nfe.MOUSEUP;
      case "pointerdown":
      case "pointerup":
        return Nfe.POINTER;
      case "touchstart":
      case "touchend":
        return Nfe.TOUCH;
      default:
        return;
    }
  }
  getWorkspaceType() {
    const t = this.remoteAgentService.getConnection()?.remoteAuthority;
    return t ? t.startsWith("ssh-remote+") ? "remote_ssh" : "other_remote" : "local";
  }
  dispose() {
    Ut.clearTimeout(this._configChangeTimeout), Ut.clearTimeout(this._startupTimeout), this._clearSlowInteractionSentryState(), this._stopTelemetry(), super.dispose();
  }
};