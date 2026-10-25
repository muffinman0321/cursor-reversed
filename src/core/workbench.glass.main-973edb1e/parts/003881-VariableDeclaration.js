var Woy = Qn("performanceEventService"),
  ZU = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u) {
      super(), this.logService = t, this.productService = e, this.metricsService = n, this.telemService = i, this.configurationService = r, this.environmentService = s, this.instantiationService = o, this.authService = a, this.backgroundComposerService = l, this.remoteAgentService = c, this.experimentService = u, this._isTracking = !1, this._eventBuffer = [], this._droppedEvents = 0, this._droppedMetrics = 0, this._flushRequested = !1, this._metricsBuffer = [], this._policy = this._readPolicy(), this._backendClient = this.instantiationService.createInstance(gb, {
        service: I_b
      }), this._shouldTrackEvents() && this.startTracking(), this._register(this.authService.onDidPotentiallyChangePrivacyMode(() => {
        this._handlePrivacyModeChange();
      })), this._register(this.experimentService.onDidChangeGates(d => {
        (!d.changedConfigs || d.changedConfigs.has("performance_events_config")) && this._handleConfigChange();
      }));
    }
    _handleConfigChange() {
      const t = this._policy;
      this._policy = this._readPolicy(), this._trimEventBuffer();
      const e = this._shouldTrackEvents();
      e && !this._isTracking ? (this.logService.debug("PerformanceEventService: Config enabled tracking \u2013 starting"), this.startTracking()) : !e && this._isTracking ? (this.logService.debug("PerformanceEventService: Config disabled tracking \u2013 stopping"), this.stopTracking()) : e && this._isTracking && t.flushIntervalMs !== this._policy.flushIntervalMs && this._flushInterval !== void 0 && (Ut.clearInterval(this._flushInterval), this._startFlushInterval());
    }
    _handlePrivacyModeChange() {
      const t = this._shouldTrackEvents();
      t && !this._isTracking ? (this.logService.debug("PerformanceEventService: Privacy mode changed, enabling tracking"), this.startTracking()) : !t && this._isTracking && (this.logService.debug("PerformanceEventService: Privacy mode changed, disabling tracking"), this._eventBuffer = [], this._metricsBuffer = [], this.stopTracking());
    }
    startTracking() {
      this._isTracking || !this._shouldTrackEvents() || (this._isTracking = !0, this.logService.debug("PerformanceEventService: Starting event tracking"), this.startListening(), this._startFlushInterval(), this._metricsInterval = Ut.setInterval(() => {
        this._collectMemoryMetrics().catch(t => {
          this.logService.debug("PerformanceEventService: Error in periodic metrics collection", t);
        });
      }, ZU.METRICS_INTERVAL_MS), this._collectSystemMetadata().catch(t => {
        this.logService.debug("PerformanceEventService: Error in initial metadata collection", t);
      }), this._collectMemoryMetrics().catch(t => {
        this.logService.debug("PerformanceEventService: Error in initial metrics collection", t);
      }), this.metricsService.increment({
        stat: "renderer.performance_events.tracking_started"
      }));
    }
    stopTracking() {
      this._isTracking && (this._isTracking = !1, this.logService.debug("PerformanceEventService: Stopping event tracking"), this.stopListening(), this._flushInterval && (Ut.clearInterval(this._flushInterval), this._flushInterval = void 0), this._metricsInterval && (Ut.clearInterval(this._metricsInterval), this._metricsInterval = void 0), this.flushEvents().catch(t => {
        this.logService.debug("PerformanceEventService: Error in final flush", t);
      }), this.metricsService.increment({
        stat: "renderer.performance_events.tracking_stopped"
      }));
    }
    _startFlushInterval() {
      this._flushInterval = Ut.setInterval(() => {
        this.flushEvents().catch(t => {
          this.logService.debug("PerformanceEventService: Error flushing events", t);
        });
      }, this._policy.flushIntervalMs);
    }
    startListening() {
      this._setupLongAnimationFrameObserver();
    }
    stopListening() {
      this._longAnimationFrameObserver && (this._longAnimationFrameObserver.disconnect(), this._longAnimationFrameObserver = void 0);
    }
    flushEvents() {
      return this._flushRequested = !0, this._flushPromise || (this._flushPromise = this._drainFlushes()), this._flushPromise;
    }
    async _drainFlushes() {
      try {
        do this._flushRequested = !1, await this._flushOnce(); while (this._flushRequested);
      } finally {
        this._flushPromise = void 0, this._flushRequested && this.flushEvents();
      }
    }
    async _flushOnce() {
      if (this.authService.privacyMode() === !0) {
        this._eventBuffer = [], this._metricsBuffer = [], this._droppedEvents = 0, this._droppedMetrics = 0;
        return;
      }
      if (this._eventBuffer.length === 0 && this._metricsBuffer.length === 0) return;
      const t = this._eventBuffer,
        e = this._metricsBuffer,
        n = this._droppedEvents,
        i = this._droppedMetrics,
        r = this._policy;
      this._eventBuffer = [], this._metricsBuffer = [], this._droppedEvents = 0, this._droppedMetrics = 0;
      try {
        const s = [];
        n > 0 && s.push({
          name: "dropped_events",
          value: n,
          unit: "count",
          timestamp: Date.now(),
          metadata: {}
        }), i > 0 && s.push({
          name: "dropped_metrics",
          value: i,
          unit: "count",
          timestamp: Date.now(),
          metadata: {}
        });
        const o = await this._sendEventsToBackend(t, e, s, r);
        this._trackEventMetrics(o), this.logService.debug(`PerformanceEventService: Flushed ${o.length} events`), this.metricsService.gauge({
          stat: "renderer.performance_events.events_flushed",
          value: o.length
        });
      } catch (s) {
        if (this.logService.debug("PerformanceEventService: Error flushing events", s), this.authService.privacyMode() !== !0) {
          this._requeueEvents(t);
          const o = ZU.MAX_METRICS_BUFFER_SIZE - this._metricsBuffer.length;
          this._metricsBuffer.unshift(...e.slice(0, o)), this._droppedMetrics += Math.max(0, e.length - o), this._droppedEvents += n, this._droppedMetrics += i;
        }
        this.metricsService.increment({
          stat: "renderer.performance_events.flush_errors"
        });
      }
    }
    _requeueEvents(t) {
      const e = [...this._eventBuffer, ...t].sort((n, i) => i.duration - n.duration);
      e.length > this._policy.maxEventsPerFlush && (this._droppedEvents += e.length - this._policy.maxEventsPerFlush, e.length = this._policy.maxEventsPerFlush), this._eventBuffer = e;
    }
    isTrackingEnabled() {
      return this._isTracking;
    }
    _shouldTrackEvents() {
      return this.authService.privacyMode() === !0 ? !1 : this._policy.enabled;
    }
    _readPolicy() {
      const t = this.experimentService.getDynamicConfig("performance_events_config", {
        disableExposureLog: !0
      });
      return {
        enabled: t.enabled === !0,
        flushIntervalMs: this._boundedNumber(t.flushIntervalMs, ZU.DEFAULT_FLUSH_INTERVAL_MS, 5e3, 5 * 6e4),
        sampleRate: this._boundedNumber(t.sampleRate, 0, 0, 1),
        maxScriptsPerLoaf: this._boundedNumber(t.maxScriptsPerLoaf, ZU.DEFAULT_MAX_SCRIPTS_PER_LOAF, 0, ZU.DEFAULT_MAX_SCRIPTS_PER_LOAF, !0),
        maxBatchBytes: this._boundedNumber(t.maxBatchBytes, ZU.DEFAULT_MAX_BATCH_BYTES, 1024, ZU.DEFAULT_MAX_BATCH_BYTES, !0),
        loafThresholdMs: this._boundedNumber(t.loafThresholdMs, ZU.DEFAULT_LOAF_THRESHOLD_MS, 50, 5 * 6e4),
        maxEventsPerFlush: this._boundedNumber(t.maxEventsPerFlush, ZU.DEFAULT_MAX_EVENTS_PER_FLUSH, 1, ZU.DEFAULT_MAX_EVENTS_PER_FLUSH, !0)
      };
    }
    _boundedNumber(t, e, n, i, r = !1) {
      if (!Number.isFinite(t)) return e;
      const s = Math.min(i, Math.max(n, t));
      return r ? Math.floor(s) : s;
    }
    _trimEventBuffer() {
      this._eventBuffer.length <= this._policy.maxEventsPerFlush || (this._eventBuffer.sort((t, e) => e.duration - t.duration), this._droppedEvents += this._eventBuffer.length - this._policy.maxEventsPerFlush, this._eventBuffer.length = this._policy.maxEventsPerFlush);
    }
    _sanitizeScriptField(t) {
      return rWn(t);
    }
    _findFastestBufferedEventIndex() {
      let t = -1,
        e = 1 / 0;
      for (let n = 0; n < this._eventBuffer.length; n++) {
        const i = this._eventBuffer[n].duration ?? 0;
        i < e && (e = i, t = n);
      }
      return t;
    }
    _getWindowType() {
      if (this._cachedWindowType !== void 0) return this._cachedWindowType;
      try {
        const t = this.backgroundComposerService.bcIdForThisWindow();
        this._cachedWindowType = t ? "background" : "foreground";
      } catch (t) {
        this.logService.debug("PerformanceEventService: Error determining window type", t), this._cachedWindowType = "foreground";
      }
      return this._cachedWindowType;
    }
    _getConnectionType() {
      const t = this.remoteAgentService.getConnection();
      return t ? t.remoteAuthority?.startsWith("ssh-remote+") ? "ssh" : "remote" : "local";
    }
    _getReleaseTrackTag() {
      return V1s(this.configurationService);
    }
    _buildPlatformTags() {
      const t = this._getConnectionType(),
        e = t === "local" ? "local" : "remote",
        n = aAe && oAe ? `${aAe}-${oAe}` : "unknown";
      return $QE({
        product: this.productService,
        releaseTrack: this._getReleaseTrackTag(),
        platform: aAe ?? "unknown",
        arch: oAe || "unknown",
        connectionType: e,
        isBackgroundComposer: pF(this.environmentService.remoteAuthority) !== void 0,
        extra: {
          platform_arch: n,
          workspace_connection_type: t
        }
      });
    }
    _setupLongAnimationFrameObserver() {
      const t = Ut.PerformanceObserver;
      if (!t || !t.supportedEntryTypes?.includes("long-animation-frame")) {
        this.logService.debug("PerformanceEventService: PerformanceObserver not supported for long-animation-frame");
        return;
      }
      this._longAnimationFrameObserver = new t(e => {
        const n = this._policy;
        for (const i of e.getEntries()) {
          if (i.duration < n.loafThresholdMs || i.blockingDuration < ZU.MIN_BLOCKING_DURATION_MS || Math.random() >= n.sampleRate) continue;
          if (this._eventBuffer.length >= n.maxEventsPerFlush) {
            const s = this._findFastestBufferedEventIndex();
            if (s === -1 || this._eventBuffer[s].duration >= i.duration) {
              this._droppedEvents += 1;
              continue;
            }
            this._eventBuffer.splice(s, 1), this._droppedEvents += 1;
          }
          const r = [...i.scripts].sort((s, o) => o.duration - s.duration).slice(0, n.maxScriptsPerLoaf);
          this._eventBuffer.push({
            eventType: Nfe.LONG_ANIMATION_FRAME,
            timestamp: Date.now(),
            performanceTimestamp: i.startTime,
            duration: i.duration,
            renderStart: i.renderStart,
            styleAndLayoutStart: i.styleAndLayoutStart,
            firstUIEventTimestamp: i.firstUIEventTimestamp,
            blockingDuration: i.blockingDuration,
            scripts: r.map(s => ({
              name: this._sanitizeScriptField(s.name),
              startTime: s.startTime,
              duration: s.duration,
              executionStart: s.executionStart,
              forcedStyleAndLayoutDuration: s.forcedStyleAndLayoutDuration,
              pauseDuration: s.pauseDuration,
              sourceURL: this._sanitizeScriptField(s.sourceURL),
              sourceFunctionName: this._sanitizeScriptField(s.sourceFunctionName),
              sourceCharPosition: s.sourceCharPosition,
              invoker: s.invoker !== void 0 ? this._sanitizeScriptField(s.invoker) : void 0,
              invokerType: s.invokerType,
              windowAttribution: s.windowAttribution
            })),
            metadata: {
              renderStart: i.renderStart.toString(),
              styleAndLayoutStart: i.styleAndLayoutStart.toString(),
              blockingDuration: i.blockingDuration.toString(),
              scriptsCount: i.scripts.length.toString(),
              scriptsIncluded: r.length.toString()
            }
          });
        }
      });
      try {
        this._longAnimationFrameObserver.observe({
          type: "long-animation-frame"
        });
      } catch (e) {
        this.logService.debug("PerformanceEventService: Failed to set up Long Animation Frame observer", e), this._longAnimationFrameObserver = void 0;
      }
    }
    _addMetric(t) {
      if (this._isTracking) {
        if (this._metricsBuffer.length >= ZU.MAX_METRICS_BUFFER_SIZE) {
          this._droppedMetrics += 1;
          return;
        }
        this._metricsBuffer.push(t);
      }
    }
    async _collectSystemMetadata() {
      try {
        const t = {
          timestamp: Date.now(),
          additionalMetadata: {
            platform: this.productService.version.includes("debug") ? "debug" : "production",
            arch: oAe || "unknown",
            connectionType: this._getConnectionType(),
            windowType: this._getWindowType()
          }
        };
        this._lastMetadata = t, this.logService.debug("PerformanceEventService: Collected initial session metadata");
      } catch (t) {
        this.logService.debug("PerformanceEventService: Error collecting system metadata", t);
      }
    }
    _trackEventMetrics(t) {
      t.length !== 0 && this.metricsService.gauge({
        stat: "renderer.performance_events.event_count",
        value: t.length,
        tags: {
          event_type: "long-animation-frame"
        }
      });
    }
    async _collectMemoryMetrics() {
      try {
        const t = await YF.getProcessMemoryInfo(),
          e = t.residentSet / 1024,
          n = t.private / 1024;
        this._addMetric({
          name: "memory_used_mb",
          value: e,
          unit: "MB",
          timestamp: Date.now(),
          metadata: {}
        }), this._addMetric({
          name: "memory_total_mb",
          value: n,
          unit: "MB",
          timestamp: Date.now(),
          metadata: {}
        });
        const i = YF.getHeapStatistics();
        this._lastMetadata && (this._lastMetadata.additionalMetadata || (this._lastMetadata.additionalMetadata = {}), this._lastMetadata.additionalMetadata.heapUsedMB = (i.usedHeapSize / (1024 * 1024)).toFixed(2), this._lastMetadata.additionalMetadata.heapTotalMB = (i.totalHeapSize / (1024 * 1024)).toFixed(2), this._lastMetadata.additionalMetadata.heapLimitMB = (i.heapSizeLimit / (1024 * 1024)).toFixed(2));
      } catch (t) {
        this.logService.debug("PerformanceEventService: Error collecting memory info", t);
      }
    }
    async _sendEventsToBackend(t, e, n, i) {
      if (!this._backendClient) return [];
      try {
        const r = await this._backendClient.get(),
          s = this._fitBatch(t, e, n, i);
        if (!s.request) return this.logService.debug(`PerformanceEventService: Base payload exceeds ${i.maxBatchBytes} bytes; dropping batch`), this._droppedEvents += s.droppedEvents, this._droppedMetrics += s.droppedMetrics, [];
        if (this.authService.privacyMode() === !0) return [];
        const o = await r.submitPerformanceEvents(s.request);
        if (!o.success) throw new Error(`Backend rejected events: ${o.errorMessage || "Unknown error"}`);
        return this._droppedEvents += s.droppedEvents, this._droppedMetrics += s.droppedMetrics, this.logService.debug(`PerformanceEventService: Successfully sent ${o.eventsProcessed} events to backend`), s.events;
      } catch (r) {
        throw this.logService.debug("PerformanceEventService: Failed to send events to backend", r), r;
      }
    }
    _fitBatch(t, e, n, i) {
      const r = [...t].sort((c, u) => u.duration - c.duration).slice(0, i.maxEventsPerFlush),
        s = [...e],
        o = [...n];
      let a = this._createSubmitRequest(r, [...o, ...s]);
      for (a.toBinary().byteLength > i.maxBatchBytes && s.length > 0 && (s.length = 0, a = this._createSubmitRequest(r, o)); a.toBinary().byteLength > i.maxBatchBytes && r.length > 0;) r.pop(), a = this._createSubmitRequest(r, o);
      a.toBinary().byteLength > i.maxBatchBytes && o.length > 0 && (o.length = 0, a = this._createSubmitRequest(r, o));
      const l = a.toBinary().byteLength <= i.maxBatchBytes;
      return {
        request: l ? a : void 0,
        events: l ? r : [],
        droppedEvents: t.length - (l ? r.length : 0),
        droppedMetrics: e.length - (l ? s.length : 0)
      };
    }
    _createSubmitRequest(t, e) {
      const n = e.map(i => new Edl({
        name: i.name,
        value: i.value,
        unit: i.unit,
        timestamp: Fs.fromDate(new Date(i.timestamp)),
        metadata: i.metadata || {}
      }));
      return new ydl({
        sessionId: this.telemService.getCurrentSessionId(),
        events: t.map(i => this._convertToProtoEvent(i)),
        systemMetadata: this._lastMetadata ? this._convertToProtoMetadata(this._lastMetadata) : void 0,
        clientVersion: this.productService.version,
        clientCommit: this.productService.commit ?? this.productService.devCommit ?? "unknown",
        platformTags: this._buildPlatformTags(),
        windowType: this._getWindowType(),
        metrics: n
      });
    }
    _convertToProtoEvent(t) {
      return new _dl({
        eventType: 7,
        timestamp: Fs.fromDate(new Date(t.timestamp)),
        performanceTimestamp: t.performanceTimestamp,
        duration: t.duration,
        renderStart: t.renderStart,
        styleAndLayoutStart: t.styleAndLayoutStart,
        firstUiEventTimestamp: t.firstUIEventTimestamp,
        blockingDuration: t.blockingDuration,
        metadata: t.metadata || {},
        scripts: t.scripts.map(e => ({
          name: e.name,
          startTime: e.startTime,
          duration: e.duration,
          executionStart: e.executionStart,
          forcedStyleAndLayoutDuration: e.forcedStyleAndLayoutDuration,
          pauseDuration: e.pauseDuration,
          sourceUrl: e.sourceURL,
          sourceFunctionName: e.sourceFunctionName,
          sourceCharPosition: e.sourceCharPosition,
          invoker: e.invoker,
          invokerType: e.invokerType,
          windowAttribution: e.windowAttribution
        }))
      });
    }
    _convertToProtoMetadata(t) {
      return new bdl({
        timestamp: Fs.fromDate(new Date(t.timestamp)),
        memoryUsedMb: t.memoryUsedMB,
        memoryTotalMb: t.memoryTotalMB,
        cpuUsagePercent: t.cpuUsagePercent,
        activeTabsCount: t.activeTabsCount !== void 0 ? Math.round(t.activeTabsCount) : void 0,
        openEditorsCount: t.openEditorsCount !== void 0 ? Math.round(t.openEditorsCount) : void 0,
        windowFocused: t.windowFocused,
        windowSize: t.windowSize,
        additionalMetadata: t.additionalMetadata || {}
      });
    }
    dispose() {
      this.stopTracking(), this.stopListening(), super.dispose();
    }
  };
ZU.DEFAULT_FLUSH_INTERVAL_MS = 3e4, ZU.DEFAULT_LOAF_THRESHOLD_MS = 1e3, ZU.MIN_BLOCKING_DURATION_MS = 50, ZU.METRICS_INTERVAL_MS = 3e4, ZU.DEFAULT_MAX_SCRIPTS_PER_LOAF = 10, ZU.DEFAULT_MAX_BATCH_BYTES = 32 * 1024, ZU.DEFAULT_MAX_EVENTS_PER_FLUSH = 20, ZU.MAX_METRICS_BUFFER_SIZE = 100, ZU = Ae([F(0, Ni), F(1, _c), F(2, Mh), F(3, Uae), F(4, Fpt), F(5, cs), F(6, _n), F(7, ts), F(8, XS), F(9, Fh), F(10, Pr)], ZU), Cn(Woy, ZU, 1);
var Tfu = class {
  constructor(t) {
    this.performanceEventService = t;
  }
};
Tfu = Ae([F(0, Woy)], Tfu), Wo("performanceEvents.contribution", Tfu, Ho.Eventually), E(), Ns(), Ve(), Un(), ym(), Xi(), au(), kt(), cC(), Lk(), aRn(), Ffn(), rp(), Eo(), x8(), Rs(), Xn(), hb(), zv(), If(), wu(), er(), Gs(), bs(), Ss(), g_(), imn();
var sKx = Qn("smoothnessService"),
  oKx = 500,
  aKx = 1e3;
function lKx(t, e) {
  const n = e.perfTs - t.perfTs,
    i = e.wallTs - t.wallTs;
  return n >= oKx || i - n >= aKx;
}
function cKx(t, e, n) {
  let i = 0;
  for (let r = 1; r < t.length; r++) {
    const s = t[r - 1],
      o = t[r];
    if (o.perfTs <= e || s.perfTs >= n) continue;
    const a = o.wallTs - s.wallTs - (o.perfTs - s.perfTs);
    a > i && (i = a);
  }
  return Math.round(i);
}
var uKx = 600 * 1e3,
  dKx = 64;
function hKx(t, e, n, i) {
  let r = 0;
  for (const s of t) r += Math.max(0, Math.min(s.endPerfTs, i) - Math.max(s.startPerfTs, n));
  return e !== void 0 && e < i && (r += i - Math.max(e, n)), Math.round(r);
}
function pKx(t, e) {
  const n = t.filter(i => i.endPerfTs >= e - uKx);
  return n.slice(Math.max(0, n.length - dKx));
}
function mKx(t, e) {
  const n = [];
  for (const i of t) {
    let r = n.length;
    for (; r > 0 && i.duration > n[r - 1].duration;) r--;
    r < e && (n.splice(r, 0, i), n.length > e && n.pop());
  }
  return n;
}
function fKx(t, e, n) {
  let i;
  for (const r of t) r.startTime >= n || r.startTime + r.duration <= e || (!i || r.duration > i.duration) && (i = r);
  return i;
}
var Goy = class {
  async run(t) {
    for (; this.inFlight;) await this.inFlight;
    const e = (async () => {
      try {
        return await t();
      } finally {
        this.inFlight = void 0;
      }
    })();
    return this.inFlight = e, e;
  }
};
function qoy(t) {
  return t < 1e3 ? "sub_1s" : t < 2e3 ? "1s_2s" : t < 4e3 ? "2s_4s" : t < 1e4 ? "4s_10s" : t < 3e4 ? "10s_30s" : "30s_plus";
}
function gKx(t, e, n, i, r) {
  if (t.length === 0) return !1;
  const s = [];
  for (const l of t) s.push({
    time: l,
    delta: 1
  });
  for (const l of e) s.push({
    time: l,
    delta: -1
  });
  s.sort((l, c) => l.time - c.time || c.delta - l.delta);
  let o = 0,
    a = 0;
  for (const l of s) {
    const c = o;
    if (o = Math.max(0, o + l.delta), c === 0 && o > 0) a = l.time;else if (c > 0 && o === 0 && a <= i && l.time >= n) return !0;
  }
  return o > 0 && a <= i && r >= n;
}
function vKx(t, e, n, i) {
  const r = Math.max(t.length > 0 ? t[t.length - 1] : 0, e.length > 0 ? e[e.length - 1] : 0);
  return r > 0 && n - r > i;
}