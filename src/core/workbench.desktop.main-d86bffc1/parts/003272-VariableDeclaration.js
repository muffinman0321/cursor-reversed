var fg = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
    if (super(), this.logService = e, this.productService = t, this.environmentService = n, this.instantiationService = i, this.nativeHostService = r, this.aiServerConfigService = s, this.cursorAuthService = o, this.metricsService = a, this.telemetryService = c, this.remoteAgentService = l, this.storageService = u, this.notificationService = h, this.experimentService = p, this.analyticsService = g, this.currentConfig = {
      metricsEnabled: !1,
      metricsIntervalSec: fg.DEFAULT_METRICS_CAPTURE_INTERVAL_SEC,
      metricsMinInteractionsForLoaf: fg.DEFAULT_MIN_INTERACTIONS_FOR_LOAF,
      metricsMinForegroundTimeMs: fg.DEFAULT_MIN_FOREGROUND_TIME_MS,
      metricsCombinedInpDropHighestCount: fg.DEFAULT_COMBINED_INP_DROP_HIGHEST_COUNT,
      metricsClickInpDropHighestCount: fg.DEFAULT_CLICK_INP_DROP_HIGHEST_COUNT,
      metricsKeypressInpDropHighestCount: fg.DEFAULT_KEYPRESS_INP_DROP_HIGHEST_COUNT,
      metricsAnalyticsSummaryEveryNWindows: fg.DEFAULT_ANALYTICS_SUMMARY_EVERY_N_WINDOWS,
      profilingEnabled: !1,
      profilingIntervalSec: fg.DEFAULT_PROFILING_CAPTURE_INTERVAL_SEC,
      profilingMaxBufferSize: fg.DEFAULT_PROFILING_MAX_BUFFER_SIZE,
      profilingInteractionDurationThresholdMs: fg.DEFAULT_PROFILING_INTERACTION_DURATION_THRESHOLD_MS,
      profilingSampleIntervalMs: fg.DEFAULT_PROFILER_SAMPLE_INTERVAL_MS
    }, this._isPrivacyMode = !1, this._profilerInteractionById = new Map(), this._profileCommonTags = {}, this._metricsInteractionById = new Map(), this._slowestInteractionsByType = new Map(), this._interactionTypeCount = new Map(), this._combinedSlowestInteractions = [], this._foregroundLoAFCount = 0, this._foregroundStartTime = 0, this._totalForegroundTimeMs = 0, this._analyticsWindowsAccumulated = 0, this._analyticsInteractionCount = 0, this._analyticsLoafCount = 0, this._analyticsForegroundTimeMs = 0, this._analyticsMaxInpMsByType = new Map(), this._slowInteractionSentryEnabled = !1, this._slowInteractionSentryThresholdMs = fg.DEFAULT_SLOW_INTERACTION_SENTRY_THRESHOLD_MS, this._slowInteractionSentryInteractionById = new Map(), this._slowInteractionSentryFinalizeTimeoutById = this._register(new fo()), this._clockSkewSamples = [], this._windowHiddenIntervals = [], this._windowHiddenSincePerfTs = void 0, this._loafAttributionEntries = [], this._slowInteractionSentryCapturedIds = new Set(), this._surfaceByEventTs = new Map(), this._isDevUser = !1, this._isDebug = !1, this._isWindowActive = !0, this._isStartup = !0, this._isFrameTicking = !1, this._configOrPrivacyChangeGate = new Aqm(), this._telemetryChangeGate = new Aqm(), this._startupBarrier = new L3(), this._backendClient = this._register(this.instantiationService.createInstance(fb, {
      service: C9p
    })), this._isDebug = !this.environmentService.isBuilt || this.productService.version.includes("debug"), this._isPrivacyMode = this.cursorAuthService.privacyMode(), this._computeProfileCommonTags(), this._setupWindowFocusListeners(), this._setupSurfaceEventListeners(), this._isPrivacyMode) this._isStartup = !1, this._startupBarrier.open();else {
      const y = this.aiServerConfigService?.cachedServerConfig?.interactionConfig?.metricsStartupThresholdSec ?? fg.DEFAULT_STARTUP_THRESHOLD_SEC;
      this._startupTimeout = rn.setTimeout(async () => {
        if (!this._isPrivacyMode && this.currentConfig.metricsEnabled) try {
          await this._telemetryChangeGate.run(() => this._rotateMetricsWindow());
        } catch (w) {
          this.logService.error("SmoothnessService: Error rotating startup metrics window", w);
        }
        this._isStartup = !1, this._startupBarrier.open();
      }, y * 1e3);
    }
    this._register(this.cursorAuthService.onDidPotentiallyChangePrivacyMode(async y => {
      await this._configOrPrivacyChangeGate.run(() => this._handlePotentialPrivacyModeChange(y));
    })), this._register(this.aiServerConfigService.onDidRefreshServerConfig(() => {
      this._configChangeTimeout = rn.setTimeout(async () => {
        try {
          await this._startupBarrier.wait(), await this._configOrPrivacyChangeGate.run(() => this._handleServerConfigChange());
        } catch (y) {
          this.logService.error("SmoothnessService: Error handling server config change", y);
        }
      }, 100);
    }));
    const f = this.experimentService.getDynamicConfigParamProperty("renderer_slow_interaction_sentry_config", "enabled"),
      v = this.experimentService.getDynamicConfigParamProperty("renderer_slow_interaction_sentry_config", "threshold_ms");
    this._slowInteractionSentryEnabled = f.nonReactive() ?? !1, this._slowInteractionSentryThresholdMs = rge(v.nonReactive(), fg.DEFAULT_SLOW_INTERACTION_SENTRY_THRESHOLD_MS), this._register(f.event(y => {
      const w = this._slowInteractionSentryEnabled;
      this._slowInteractionSentryEnabled = y ?? !1, w !== this._slowInteractionSentryEnabled && this._configOrPrivacyChangeGate.run(() => this._handleSlowInteractionSentryConfigChange());
    })), this._register(v.event(y => {
      this._slowInteractionSentryThresholdMs = rge(y, fg.DEFAULT_SLOW_INTERACTION_SENTRY_THRESHOLD_MS);
    }));
    const b = this.experimentService.getDynamicConfigParamProperty("renderer_slow_interaction_sentry_config", "commit_attribution");
    jJh(b.nonReactive() === !0), this._register(b.event(y => {
      jJh(y === !0);
    })), this._configOrPrivacyChangeGate.run(async () => {
      await this._handleServerConfigChange(!0), await this._handleSlowInteractionSentryConfigChange();
    });
  }
  getDatadogProfilesUrl() {
    if (!this.telemetryService.sessionId) return;
    const t = `service%3Acursor-client-%2A%20profile_config%3Aweb%20session_id%3A${encodeURIComponent(this.telemetryService.sessionId)}`,
      i = ["timestamp", "service", "version", "host", "auth_id", "ui.interaction.type", "ui.interaction.duration"].map(o => encodeURIComponent(o)).join("%2C");
    return `https://us5.datadoghq.com/profiling/explorer?${`query=${t}&cols=${i}&profile_type=cpu-time&top_n=100&top_o=top&viz=stream`}`;
  }
  isDebugBuild() {
    return this._isDebug;
  }
  async _handleServerConfigChange(e = !1) {
    rn.clearTimeout(this._configChangeTimeout);
    const t = this.aiServerConfigService.cachedServerConfig;
    if (!t || t === void 0) return;
    this._isDevUser = t.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers;
    const n = t.interactionConfig;
    if (!n) {
      this.currentConfig.metricsEnabled = !1, this.currentConfig.profilingEnabled = !1, await this._telemetryChangeGate.run(() => this._stopTelemetry()), this._slowInteractionSentryEnabled && (await this._telemetryChangeGate.run(() => this._startTelemetry()));
      return;
    }
    const i = this._processConfig(n);
    h9e(this.currentConfig, i) || (this.currentConfig = i, e ? await this._telemetryChangeGate.run(() => this._startTelemetry()) : await this._telemetryChangeGate.run(() => this._stopStartTelemetry()));
  }
  _processConfig(e) {
    let t = !1,
      n = !1;
    if (!e) return t = !1, n = !1, {
      ...this.currentConfig,
      profilingEnabled: t,
      metricsEnabled: n
    };
    let i = rge(e.metricsIntervalSec, fg.DEFAULT_METRICS_CAPTURE_INTERVAL_SEC),
      r = rge(e.metricsMinInteractionsForLoaf, fg.DEFAULT_MIN_INTERACTIONS_FOR_LOAF),
      s = rge(e.metricsMinForegroundTimeMs, fg.DEFAULT_MIN_FOREGROUND_TIME_MS),
      o = rge(e.metricsCombinedInpDropHighestCount, fg.DEFAULT_COMBINED_INP_DROP_HIGHEST_COUNT),
      a = rge(e.metricsClickInpDropHighestCount, fg.DEFAULT_CLICK_INP_DROP_HIGHEST_COUNT),
      c = rge(e.metricsKeypressInpDropHighestCount, fg.DEFAULT_KEYPRESS_INP_DROP_HIGHEST_COUNT),
      l = rge(e.analyticsSummaryEveryNWindows, fg.DEFAULT_ANALYTICS_SUMMARY_EVERY_N_WINDOWS),
      u = rge(e.profilingMaxBufferSize, fg.DEFAULT_PROFILING_MAX_BUFFER_SIZE),
      h = rge(e.profilingIntervalSec, fg.DEFAULT_PROFILING_CAPTURE_INTERVAL_SEC),
      p = rge(e.profilingInteractionDurationThresholdMs, fg.DEFAULT_PROFILING_INTERACTION_DURATION_THRESHOLD_MS),
      g = rge(e.profilingSampleIntervalMs, fg.DEFAULT_PROFILER_SAMPLE_INTERVAL_MS);
    return typeof globalThis.Profiler != "function" ? (this.logService.debug("SmoothnessService: Profiler is not available, disabling renderer profiling"), t = !1) : t = e.profilingEnabled && h > 0, n = e.metricsEnabled && i > 0, {
      metricsEnabled: n,
      metricsIntervalSec: i,
      metricsMinInteractionsForLoaf: r,
      metricsMinForegroundTimeMs: s,
      metricsCombinedInpDropHighestCount: o,
      metricsClickInpDropHighestCount: a,
      metricsKeypressInpDropHighestCount: c,
      metricsAnalyticsSummaryEveryNWindows: l,
      profilingEnabled: t,
      profilingIntervalSec: h,
      profilingMaxBufferSize: u,
      profilingInteractionDurationThresholdMs: p,
      profilingSampleIntervalMs: g
    };
  }
  async _handlePotentialPrivacyModeChange(e) {
    e && !this._isPrivacyMode ? (this.logService.debug("SmoothnessService: Privacy mode enabled -- stopping"), this._isPrivacyMode = !0, Pl(this._startupTimeout) && (rn.clearTimeout(this._startupTimeout), this._startupTimeout = void 0, this._isStartup = !1, this._startupBarrier.open()), await this._telemetryChangeGate.run(() => this._stopTelemetry())) : !e && this._isPrivacyMode && (this._isPrivacyMode = !1, await this._telemetryChangeGate.run(() => this._stopStartTelemetry()));
  }
  async _handleSlowInteractionSentryConfigChange() {
    this._clearSlowInteractionSentryState(), !this._isPrivacyMode && (this._slowInteractionSentryEnabled ? await this._telemetryChangeGate.run(() => this._startTelemetry()) : (rn.clearInterval(this._clockSkewSampleIntervalHandle), this._clockSkewSampleIntervalHandle = void 0, !this.currentConfig.metricsEnabled && !this.currentConfig.profilingEnabled && (await this._telemetryChangeGate.run(() => this._stopTelemetry()))));
  }
  _setupPerformanceObserver() {
    const e = rn.PerformanceObserver;
    if (!e || !e.supportedEntryTypes?.includes("event")) {
      this.logService.debug("SmoothnessService: PerformanceObserver not supported for events");
      return;
    }
    this._performanceObserver = new e(t => {
      this._recordClockSkewSample();
      for (const n of t.getEntries()) {
        const i = n.target;
        let r = {};
        if (i instanceof Element) {
          const c = i.closest("[data-perf-id], [aria-id]");
          r = {
            element: i.tagName.toLowerCase(),
            id: i.id || void 0,
            className: i.className || void 0,
            ariaLabel: i.getAttribute("aria-label") || void 0,
            ariaId: c?.getAttribute("data-perf-id") ?? c?.getAttribute("aria-id") ?? void 0
          };
        }
        const s = this._mapPerformanceEventType(n.name);
        if (!s || !Pl(n.interactionId)) continue;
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
    } catch (t) {
      this.logService.debug("SmoothnessService: Could not call observe() with durationThreshold", t);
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
  static _surfaceForTarget(e) {
    return e instanceof Element ? e.closest("[data-perf-surface]")?.getAttribute("data-perf-surface") ?? void 0 : void 0;
  }
  _resolveSurface(e) {
    const t = fg._surfaceForTarget(e.target);
    if (t !== void 0) return t;
    const n = Math.round(e.startTime);
    for (let i = 0; i <= 5; i++) {
      const r = this._surfaceByEventTs.get(n + i) ?? this._surfaceByEventTs.get(n - i);
      if (r !== void 0) return r;
    }
  }
  _setupSurfaceEventListeners() {
    const e = n => {
        const i = fg._surfaceForTarget(n.target);
        i !== void 0 && (this._surfaceByEventTs.set(Math.round(n.timeStamp), i), this._surfaceByEventTs.size > fg.SURFACE_BY_EVENT_TS_MAX && this._surfaceByEventTs.delete(this._surfaceByEventTs.keys().next().value));
      },
      t = {
        capture: !0,
        passive: !0
      };
    for (const n of fg.SURFACE_EVENT_NAMES) rn.addEventListener(n, e, t);
    this._register(en(() => {
      for (const n of fg.SURFACE_EVENT_NAMES) rn.removeEventListener(n, e, t);
    }));
  }
  _setupWindowFocusListeners() {
    const e = () => {
        this._isWindowActive || (this._isWindowActive = !0, this._foregroundStartTime = performance.now(), this._windowHiddenSincePerfTs !== void 0 && (this._windowHiddenIntervals.push({
          startPerfTs: this._windowHiddenSincePerfTs,
          endPerfTs: performance.now()
        }), this._windowHiddenIntervals = bpw(this._windowHiddenIntervals, performance.now()), this._windowHiddenSincePerfTs = void 0));
      },
      t = () => {
        this._isWindowActive && (this._isWindowActive = !1, this._totalForegroundTimeMs += performance.now() - this._foregroundStartTime, this._windowHiddenSincePerfTs = performance.now());
      };
    rn.addEventListener("focus", e), rn.addEventListener("blur", t), this._register({
      dispose: () => {
        rn.removeEventListener("focus", e), rn.removeEventListener("blur", t);
      }
    }), this._isWindowActive && (this._foregroundStartTime = performance.now());
  }
  _setupLongAnimationFrameObserver() {
    const e = rn.PerformanceObserver;
    if (!e || !e.supportedEntryTypes?.includes("long-animation-frame")) {
      this.logService.debug("PerformanceEventService: PerformanceObserver not supported for long-animation-frame");
      return;
    }
    this._longAnimationFrameObserver = new e(t => {
      this._recordClockSkewSample();
      for (const n of t.getEntries()) this._slowInteractionSentryEnabled && this._recordLoafAttribution(n), this._isWindowActive && this._foregroundLoAFCount++;
    });
    try {
      this._longAnimationFrameObserver.observe({
        type: "long-animation-frame",
        buffered: !0
      });
    } catch (t) {
      this.logService.debug("PerformanceEventService: Failed to set up Long Animation Frame observer", t), this._longAnimationFrameObserver = void 0;
    }
  }
  _recordClockSkewSample() {
    const e = {
        perfTs: performance.now(),
        wallTs: Date.now()
      },
      t = this._clockSkewSamples[this._clockSkewSamples.length - 1];
    t && !mpw(t, e) || (this._clockSkewSamples.push(e), this._clockSkewSamples.length > fg.CLOCK_SKEW_MAX_SAMPLES && this._clockSkewSamples.shift());
  }
  _recordLoafAttribution(e) {
    let t = 0,
      n = 0;
    for (const i of e.scripts) t += i.duration, n += i.forcedStyleAndLayoutDuration;
    this._loafAttributionEntries.push({
      startTime: e.startTime,
      duration: e.duration,
      scriptCount: e.scripts.length,
      scriptsTotalDurationMs: t,
      scriptsTotalForcedStyleAndLayoutMs: n,
      scripts: ypw(e.scripts, 3).map(i => ({
        url: EDr(i.sourceURL ?? ""),
        functionName: EDr(i.sourceFunctionName ?? ""),
        charPosition: i.sourceCharPosition ?? -1,
        durationMs: Math.round(i.duration),
        forcedStyleAndLayoutMs: Math.round(i.forcedStyleAndLayoutDuration),
        invoker: EDr(i.invoker ?? ""),
        invokerType: i.invokerType ?? ""
      }))
    }), this._loafAttributionEntries.length > fg.LOAF_ATTRIBUTION_MAX_ENTRIES && this._loafAttributionEntries.shift();
  }
  _stopObservers() {
    this._performanceObserver?.disconnect(), this._performanceObserver = void 0, this._longAnimationFrameObserver?.disconnect(), this._longAnimationFrameObserver = void 0, this._isFrameTicking = !1;
  }
  async _stopStartTelemetry() {
    await this._stopTelemetry(), await this._startTelemetry();
  }
  async _startTelemetry() {
    if (!this._isPrivacyMode && ((this.currentConfig.metricsEnabled || this.currentConfig.profilingEnabled || this._slowInteractionSentryEnabled) && !this._performanceObserver && this._setupPerformanceObserver(), (this.currentConfig.metricsEnabled || this._slowInteractionSentryEnabled) && !this._longAnimationFrameObserver && this._setupLongAnimationFrameObserver(), this._slowInteractionSentryEnabled && !Pl(this._clockSkewSampleIntervalHandle) && (this._recordClockSkewSample(), this._clockSkewSampleIntervalHandle = rn.setInterval(() => this._recordClockSkewSample(), fg.CLOCK_SKEW_SAMPLE_INTERVAL_MS)), !(Pl(this._metricsIntervalHandle) || Pl(this._profilingIntervalHandle)) && (this.currentConfig.metricsEnabled && (this.logService.debug("SmoothnessService: Starting UI responsiveness metrics"), this._isWindowActive && (this._foregroundStartTime = performance.now()), this._metricsIntervalHandle = rn.setInterval(async () => {
      await this._telemetryChangeGate.run(() => this._rotateMetricsWindow());
    }, this.currentConfig.metricsIntervalSec * 1e3)), this.currentConfig.profilingEnabled))) {
      if (this.logService.debug("SmoothnessService: Starting interaction profiling"), await this._startProfiling(), this._isPrivacyMode) {
        await this._stopTelemetry();
        return;
      }
      this._profilingIntervalHandle = rn.setInterval(async () => {
        await this._telemetryChangeGate.run(() => this._rotateProfilingWindow());
      }, this.currentConfig.profilingIntervalSec * 1e3);
    }
  }
  async _stopTelemetry() {
    rn.clearInterval(this._profilingIntervalHandle), this._profilingIntervalHandle = void 0, await this._endProfilingWindow(), this.logService.debug("SmoothnessService: Stopped interaction profiling"), this._stopObservers(), rn.clearInterval(this._clockSkewSampleIntervalHandle), this._clockSkewSampleIntervalHandle = void 0, rn.clearInterval(this._metricsIntervalHandle), this._metricsIntervalHandle = void 0, await this._rotateMetricsWindow({
      skipAnalytics: !0
    }), this._resetAnalyticsAccumulator(), this.logService.debug("SmoothnessService: Stopped UI responsiveness metrics"), this._clearSlowInteractionSentryState();
  }
  async _rotateProfilingWindow() {
    try {
      await this._endProfilingWindow();
    } catch (e) {
      this.logService.debug("SmoothnessService: Error ending profiling window", e);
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
    const e = await this._webProfiler.stop(),
      t = Array.from(this._profilerInteractionById.values()),
      n = this._profilingStartTimestamp;
    this._webProfiler = void 0, this._profilingStartTimestamp = void 0, this._profilerInteractionById.clear(), this._flushInteractionProfile(e, t, n);
  }
  async _flushInteractionProfile(e, t, n) {
    const i = t.filter(r => r.performanceEndTimestamp - r.performanceStartTimestamp >= this.currentConfig.profilingInteractionDurationThresholdMs);
    i.length > 0 ? this._sendWebProfileToBackend(e, i, n) : this.logService.debug("SmoothnessService: No relevant interactions found in profile");
  }
  async _rotateMetricsWindow(e) {
    if (this._isPrivacyMode) this.logService.trace("SmoothnessService: Skipping UI responsiveness metrics computation -- privacy mode enabled.");else try {
      this._emitMetrics(e?.skipAnalytics ?? !1);
    } catch (t) {
      this.logService.debug("SmoothnessService: Failed to produce UI responsiveness metrics", t);
    }
    this._combinedSlowestInteractions = [], this._slowestInteractionsByType.clear(), this._interactionTypeCount.clear(), this._metricsInteractionById.clear(), this._foregroundLoAFCount = 0, this._totalForegroundTimeMs = 0, this._isWindowActive && (this._foregroundStartTime = performance.now());
  }
  _newWebProfiler() {
    const e = new Profiler({
      sampleInterval: this.currentConfig.profilingSampleIntervalMs,
      maxBufferSize: this.currentConfig.profilingMaxBufferSize
    });
    return e.addEventListener("samplebufferfull", async () => {
      this.logService.debug("SmoothnessService: Profiler stopped because sample buffer is full.");
    }), e;
  }
  async _sendWebProfileToBackend(e, t, n) {
    if (!this._backendClient) {
      this.logService.debug("SmoothnessService: No backend client found, skipping interaction window");
      return;
    }
    this.logService.debug(`SmoothnessService: Flushing profiling window to backend with ${t.length} slow interaction(s)`);
    try {
      const i = await this._backendClient.get(),
        r = t.map(l => new JEo({
          id: l.id.toString(),
          type: this._mapToProtoInteractionType(l.type),
          performanceStartTimestamp: l.performanceStartTimestamp,
          performanceEndTimestamp: l.performanceEndTimestamp
        })),
        s = new TextEncoder().encode(JSON.stringify(e)),
        o = new eIo({
          timestamp: Mr.fromDate(n),
          traceData: s,
          tags: this._profileCommonTags
        }),
        a = new nIo({
          timeOrigin: Mr.fromDate(new Date(performance.timeOrigin)),
          webProfile: o,
          interactions: r,
          sessionId: this.telemetryService.sessionId
        });
      if (Dc.localMode) return;
      const c = await i.submitInteractionWindow(a);
      if (!c.success) {
        this.logService.debug("SmoothnessService: Failed to send profiling window to backend", c.errorMessage);
        return;
      }
    } catch (i) {
      this.logService.debug("SmoothnessService: Failed to send profiling window to backend", i);
    }
  }
  _emitMetrics(e = !1) {
    const t = this.getWorkspaceType(),
      n = {
        "metrics.version": fg.METRICS_VERSION.toString(),
        startup: this._isStartup.toString(),
        workspace: t,
        "app-layout": ph(this.storageService, "unifiedAppLayout")
      },
      i = Array.from(this._slowestInteractionsByType.values()).filter(l => l.length > 0).map(l => {
        const u = l[0].performanceEndTimestamp - l[0].performanceStartTimestamp;
        return {
          type: l[0].type,
          latency: u,
          element: l[0].ariaId,
          surface: l[0].surface,
          surfaceKind: l[0].surfaceAtStart ?? Tan
        };
      });
    if (i.forEach(({
      type: l,
      latency: u,
      element: h,
      surface: p,
      surfaceKind: g
    }) => {
      let f = {
        ...n,
        surface: p ?? "unknown",
        surface_kind: g
      };
      h && (f.element = h), this.metricsService.distribution({
        stat: `renderer.web.inp.${l}`,
        value: u,
        tags: f,
        scope: "window"
      });
    }), this._combinedSlowestInteractions.length > 0) {
      const l = this._combinedSlowestInteractions[0],
        u = l.performanceEndTimestamp - l.performanceStartTimestamp,
        h = {
          ...n,
          surface: l.surface ?? "unknown",
          surface_kind: l.surfaceAtStart ?? Tan
        };
      this.metricsService.distribution({
        stat: "renderer.web.inp",
        value: u,
        tags: h,
        scope: "window"
      }), this.metricsService.distribution({
        stat: "renderer.web.input_delay",
        value: l.performanceProcessingDelayMs,
        tags: h,
        scope: "window"
      });
    }
    if (this._isWindowActive && this._foregroundStartTime > 0 && (this._totalForegroundTimeMs += performance.now() - this._foregroundStartTime), this._totalForegroundTimeMs > 0 && (this._isStartup || this._metricsInteractionById.size > this.currentConfig.metricsMinInteractionsForLoaf && this._totalForegroundTimeMs > this.currentConfig.metricsMinForegroundTimeMs)) {
      const l = this._foregroundLoAFCount / (this._totalForegroundTimeMs / 6e4);
      this.metricsService.distribution({
        stat: "renderer.web.loaf.per_foreground_minute",
        value: l,
        tags: n,
        scope: "window"
      });
    }
    if (e) return;
    const r = this._combinedSlowestInteractions[0],
      s = r ? r.performanceEndTimestamp - r.performanceStartTimestamp : void 0,
      o = r?.performanceProcessingDelayMs,
      a = r ? r.surfaceAtStart ?? Tan : void 0,
      c = new Map(i.map(({
        type: l,
        latency: u
      }) => [l, u]));
    if (this._isStartup) {
      (this._metricsInteractionById.size > 0 || this._foregroundLoAFCount > 0 || this._totalForegroundTimeMs > 0) && this.analyticsService.trackEvent("client.web_vitals_summary", {
        metricsVersion: fg.METRICS_VERSION,
        startup: !0,
        workspaceType: t,
        inpMs: s,
        inputDelayMs: o,
        surfaceKind: a,
        inpClickMs: c.get(_ie.CLICK),
        inpKeypressMs: c.get(_ie.KEYPRESS),
        inpOtherMs: c.get(_ie.OTHER),
        interactionCount: this._metricsInteractionById.size,
        loafCount: this._foregroundLoAFCount,
        foregroundTimeMs: Math.round(this._totalForegroundTimeMs),
        windowCount: 1
      });
      return;
    }
    this._analyticsWindowsAccumulated++, this._analyticsInteractionCount += this._metricsInteractionById.size, this._analyticsLoafCount += this._foregroundLoAFCount, this._analyticsForegroundTimeMs += this._totalForegroundTimeMs, Pl(s) && (!Pl(this._analyticsMaxInpMs) || s > this._analyticsMaxInpMs) && (this._analyticsMaxInpMs = s, this._analyticsInputDelayAtMaxInpMs = o, this._analyticsSurfaceKindAtMaxInpMs = a);
    for (const {
      type: l,
      latency: u
    } of i) {
      const h = this._analyticsMaxInpMsByType.get(l);
      (!Pl(h) || u > h) && this._analyticsMaxInpMsByType.set(l, u);
    }
    this._analyticsWindowsAccumulated >= this.currentConfig.metricsAnalyticsSummaryEveryNWindows && this._emitAnalyticsSummary();
  }
  _emitAnalyticsSummary() {
    (this._analyticsInteractionCount > 0 || this._analyticsLoafCount > 0) && this.analyticsService.trackEvent("client.web_vitals_summary", {
      metricsVersion: fg.METRICS_VERSION,
      startup: !1,
      workspaceType: this.getWorkspaceType(),
      inpMs: this._analyticsMaxInpMs,
      inputDelayMs: this._analyticsInputDelayAtMaxInpMs,
      surfaceKind: this._analyticsSurfaceKindAtMaxInpMs,
      inpClickMs: this._analyticsMaxInpMsByType.get(_ie.CLICK),
      inpKeypressMs: this._analyticsMaxInpMsByType.get(_ie.KEYPRESS),
      inpOtherMs: this._analyticsMaxInpMsByType.get(_ie.OTHER),
      interactionCount: this._analyticsInteractionCount,
      loafCount: this._analyticsLoafCount,
      foregroundTimeMs: Math.round(this._analyticsForegroundTimeMs),
      windowCount: this._analyticsWindowsAccumulated
    }), this._resetAnalyticsAccumulator();
  }
  _resetAnalyticsAccumulator() {
    this._analyticsWindowsAccumulated = 0, this._analyticsInteractionCount = 0, this._analyticsLoafCount = 0, this._analyticsForegroundTimeMs = 0, this._analyticsMaxInpMs = void 0, this._analyticsInputDelayAtMaxInpMs = void 0, this._analyticsSurfaceKindAtMaxInpMs = void 0, this._analyticsMaxInpMsByType.clear();
  }
  _addPerformanceEvent(e, t, n, i, r, s, o) {
    if (e === void 0 || s === void 0 || e === 0) return;
    const a = {
      ...o,
      surfaceAtStart: upw()
    };
    if (this.currentConfig.profilingEnabled && this._updateInteraction(this._profilerInteractionById, e, t, n, i, r, s, a), this._slowInteractionSentryEnabled) {
      const {
        interaction: c
      } = this._updateInteraction(this._slowInteractionSentryInteractionById, e, t, n, i, r, s, a);
      this._scheduleSlowInteractionSentryFinalization(c.id);
    }
    if (this.currentConfig.metricsEnabled) {
      const {
        interaction: c,
        isNew: l
      } = this._updateInteraction(this._metricsInteractionById, e, t, n, i, r, s, a);
      l && this._interactionTypeCount.set(c.type, (this._interactionTypeCount.get(c.type) ?? 0) + 1), this._updateINP(c, l);
    }
  }
  _updateInteraction(e, t, n, i, r, s, o, a) {
    let c = !1,
      l = e.get(t);
    if (!l) l = {
      id: t,
      type: this._mapToInteractionType(n),
      performanceStartTimestamp: i,
      performanceEndTimestamp: i + o,
      performanceProcessingDelayMs: r,
      performanceProcessingDurationMs: s,
      ariaId: a.ariaId,
      surface: a.surface,
      surfaceAtStart: a.surfaceAtStart
    }, e.set(t, l), c = !0;else {
      const u = l.performanceEndTimestamp - l.performanceStartTimestamp;
      o > u && (l.performanceStartTimestamp = i, l.performanceEndTimestamp = i + o, l.performanceProcessingDelayMs = r, l.performanceProcessingDurationMs = s, a.surface !== void 0 && (l.surface = a.surface)), l.type === _ie.OTHER && (l.type = this._mapToInteractionType(n));
    }
    return {
      interaction: l,
      isNew: c
    };
  }
  _scheduleSlowInteractionSentryFinalization(e) {
    if (this._store.isDisposed) return;
    const t = rn.setTimeout(() => this._finalizeSlowInteractionSentryEvent(e), fg.SLOW_INTERACTION_SENTRY_FINALIZE_DELAY_MS);
    this._slowInteractionSentryFinalizeTimeoutById.set(e, en(() => rn.clearTimeout(t)));
  }
  _finalizeSlowInteractionSentryEvent(e) {
    if (this._slowInteractionSentryFinalizeTimeoutById.deleteAndDispose(e), !this._slowInteractionSentryEnabled || this._isPrivacyMode) {
      this._slowInteractionSentryInteractionById.delete(e);
      return;
    }
    const t = this._slowInteractionSentryInteractionById.get(e);
    if (this._slowInteractionSentryInteractionById.delete(e), !t) return;
    const n = t.performanceEndTimestamp - t.performanceStartTimestamp;
    n < this._slowInteractionSentryThresholdMs || this._slowInteractionSentryCapturedIds.has(e) || (this._slowInteractionSentryCapturedIds.add(e), this._captureSlowInteractionSentryEvent(t, n));
  }
  _captureSlowInteractionSentryEvent(e, t) {
    this._recordClockSkewSample();
    const n = gpw(this._clockSkewSamples, e.performanceStartTimestamp, e.performanceEndTimestamp),
      i = _pw(this._windowHiddenIntervals, this._windowHiddenSincePerfTs, e.performanceStartTimestamp, e.performanceEndTimestamp),
      r = Spw(this._loafAttributionEntries, e.performanceStartTimestamp, e.performanceEndTimestamp),
      s = LW_(e.performanceStartTimestamp, e.performanceEndTimestamp, e.performanceEndTimestamp + fg.SLOW_INTERACTION_SENTRY_FINALIZE_DELAY_MS),
      o = new Error(`Slow renderer interaction: ${e.type} took ${Math.round(t)}ms`);
    o.name = "SlowRendererInteractionDetected", u2(o, {
      captureContext: {
        fingerprint: ["renderer-slow-interaction", e.type],
        tags: {
          client_error_type: "renderer_slow_interaction",
          interaction_type: e.type,
          interaction_surface: e.surface ?? "unknown",
          duration_tier: Rqm(t),
          processing_delay_tier: Rqm(e.performanceProcessingDelayMs),
          capture_in_progress: this._wasDebuggingCaptureActive(e.performanceStartTimestamp, e.performanceEndTimestamp).toString(),
          startup: this._isStartup.toString(),
          workspace: this.getWorkspaceType(),
          "app-layout": ph(this.storageService, "unifiedAppLayout"),
          "user.dev": this._isDevUser.toString(),
          surface_kind: e.surfaceAtStart ?? Tan,
          window_hidden: (i > 0).toString()
        },
        extra: {
          interactionId: e.id,
          durationMs: t,
          processingDelayMs: e.performanceProcessingDelayMs,
          processingDurationMs: e.performanceProcessingDurationMs,
          thresholdMs: this._slowInteractionSentryThresholdMs,
          performanceStartTimestamp: e.performanceStartTimestamp,
          performanceEndTimestamp: e.performanceEndTimestamp,
          perfTimeOrigin: Math.round(rn.performance.timeOrigin),
          vscodeWindowId: rn.vscodeWindowId,
          isWindowActive: this._isWindowActive,
          wallPerfSkewMs: n,
          wasSuspended: n >= fg.SLOW_INTERACTION_SUSPEND_SKEW_THRESHOLD_MS,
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
  _wasDebuggingCaptureActive(e, t) {
    const n = performance.now();
    let i = performance.getEntriesByName(IDr, "mark").map(s => s.startTime),
      r = performance.getEntriesByName(xDr, "mark").map(s => s.startTime);
    return wpw(i, r, n, fg.CAPTURE_MARK_RETENTION_MS) && (performance.clearMarks(IDr), performance.clearMarks(xDr), i = [], r = []), kpw(i, r, e, t, n);
  }
  _clearSlowInteractionSentryState() {
    this._slowInteractionSentryFinalizeTimeoutById.clearAndDisposeAll(), this._slowInteractionSentryInteractionById.clear(), this._clockSkewSamples = [], this._loafAttributionEntries = [];
  }
  _updateINP(e, t) {
    {
      const n = e.type,
        i = this._slowestInteractionsByType.get(n) ?? [];
      if (i.findIndex(s => s.id === e.id) !== -1 || i.push(e), i.sort((s, o) => {
        const a = s.performanceEndTimestamp - s.performanceStartTimestamp;
        return o.performanceEndTimestamp - o.performanceStartTimestamp - a;
      }), i.splice(2), t) {
        const s = this._getDropAfterCount(n);
        (this._interactionTypeCount.get(n) ?? 0) % s === 0 && i.shift();
      }
      this._slowestInteractionsByType.set(n, i);
    }
    this._combinedSlowestInteractions.findIndex(i => i.id === e.id) !== -1 || this._combinedSlowestInteractions.push(e), this._combinedSlowestInteractions.sort((i, r) => {
      const s = i.performanceEndTimestamp - i.performanceStartTimestamp;
      return r.performanceEndTimestamp - r.performanceStartTimestamp - s;
    }), this._combinedSlowestInteractions.splice(2), t && this._metricsInteractionById.size % this.currentConfig.metricsCombinedInpDropHighestCount === 0 && this._combinedSlowestInteractions.shift();
  }
  _getDropAfterCount(e) {
    switch (e) {
      case _ie.CLICK:
        return this.currentConfig.metricsClickInpDropHighestCount;
      case _ie.KEYPRESS:
        return this.currentConfig.metricsKeypressInpDropHighestCount;
      default:
        return this.currentConfig.metricsCombinedInpDropHighestCount;
    }
  }
  async _computeProfileCommonTags() {
    if (Object.keys(this._profileCommonTags).length > 0) return;
    let e = {};
    try {
      const n = await this.nativeHostService.getOSProperties();
      e = {
        "os.platform": n.type,
        "os.arch": n.arch,
        "os.release": n.release
      };
    } catch (n) {
      this.logService.warn("SmoothnessService: Failed to compute OS tags", n);
    }
    const t = tnn(this.productService);
    this._profileCommonTags = {
      ...e,
      release_channel: t,
      channel: t,
      client_version: this.productService.version,
      "git.commit.sha": this.productService.realCommit ?? "unknown",
      "git.commit.sha_mangled": this.productService.commit ?? "unknown"
    };
  }
  _mapToInteractionType(e) {
    return fg.CLICK_TYPES.includes(e) ? _ie.CLICK : fg.KEYPRESS_TYPES.includes(e) ? _ie.KEYPRESS : _ie.OTHER;
  }
  _mapToProtoInteractionType(e) {
    switch (e) {
      case _ie.CLICK:
        return Q5n.CLICK;
      case _ie.KEYPRESS:
        return Q5n.KEYPRESS;
      default:
        return Q5n.UNSPECIFIED;
    }
  }
  _mapPerformanceEventType(e) {
    switch (e) {
      case "click":
        return vie.CLICK;
      case "keydown":
        return vie.KEYDOWN;
      case "keyup":
        return vie.KEYUP;
      case "mousedown":
        return vie.MOUSEDOWN;
      case "mouseup":
        return vie.MOUSEUP;
      case "pointerdown":
      case "pointerup":
        return vie.POINTER;
      case "touchstart":
      case "touchend":
        return vie.TOUCH;
      default:
        return;
    }
  }
  getWorkspaceType() {
    const e = this.remoteAgentService.getConnection()?.remoteAuthority;
    return e ? e.startsWith("ssh-remote+") ? "remote_ssh" : "other_remote" : "local";
  }
  dispose() {
    rn.clearTimeout(this._configChangeTimeout), rn.clearTimeout(this._startupTimeout), this._clearSlowInteractionSentryState(), this._stopTelemetry(), super.dispose();
  }
};