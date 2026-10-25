var Iqm = vn("performanceEventService"),
  HB = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u) {
      super(), this.logService = e, this.productService = t, this.metricsService = n, this.telemService = i, this.configurationService = r, this.environmentService = s, this.instantiationService = o, this.authService = a, this.backgroundComposerService = c, this.remoteAgentService = l, this.experimentService = u, this._isTracking = !1, this._eventBuffer = [], this._droppedEvents = 0, this._droppedMetrics = 0, this._flushRequested = !1, this._metricsBuffer = [], this._policy = this._readPolicy(), this._backendClient = this.instantiationService.createInstance(fb, {
        service: k9p
      }), this._shouldTrackEvents() && this.startTracking(), this._register(this.authService.onDidPotentiallyChangePrivacyMode(() => {
        this._handlePrivacyModeChange();
      })), this._register(this.experimentService.onDidChangeGates(h => {
        (!h.changedConfigs || h.changedConfigs.has("performance_events_config")) && this._handleConfigChange();
      }));
    }
    _handleConfigChange() {
      const e = this._policy;
      this._policy = this._readPolicy(), this._trimEventBuffer();
      const t = this._shouldTrackEvents();
      t && !this._isTracking ? (this.logService.debug("PerformanceEventService: Config enabled tracking \u2013 starting"), this.startTracking()) : !t && this._isTracking ? (this.logService.debug("PerformanceEventService: Config disabled tracking \u2013 stopping"), this.stopTracking()) : t && this._isTracking && e.flushIntervalMs !== this._policy.flushIntervalMs && this._flushInterval !== void 0 && (rn.clearInterval(this._flushInterval), this._startFlushInterval());
    }
    _handlePrivacyModeChange() {
      const e = this._shouldTrackEvents();
      e && !this._isTracking ? (this.logService.debug("PerformanceEventService: Privacy mode changed, enabling tracking"), this.startTracking()) : !e && this._isTracking && (this.logService.debug("PerformanceEventService: Privacy mode changed, disabling tracking"), this._eventBuffer = [], this._metricsBuffer = [], this.stopTracking());
    }
    startTracking() {
      this._isTracking || !this._shouldTrackEvents() || (this._isTracking = !0, this.logService.debug("PerformanceEventService: Starting event tracking"), this.startListening(), this._startFlushInterval(), this._metricsInterval = rn.setInterval(() => {
        this._collectMemoryMetrics().catch(e => {
          this.logService.debug("PerformanceEventService: Error in periodic metrics collection", e);
        });
      }, HB.METRICS_INTERVAL_MS), this._collectSystemMetadata().catch(e => {
        this.logService.debug("PerformanceEventService: Error in initial metadata collection", e);
      }), this._collectMemoryMetrics().catch(e => {
        this.logService.debug("PerformanceEventService: Error in initial metrics collection", e);
      }), this.metricsService.increment({
        stat: "renderer.performance_events.tracking_started"
      }));
    }
    stopTracking() {
      this._isTracking && (this._isTracking = !1, this.logService.debug("PerformanceEventService: Stopping event tracking"), this.stopListening(), this._flushInterval && (rn.clearInterval(this._flushInterval), this._flushInterval = void 0), this._metricsInterval && (rn.clearInterval(this._metricsInterval), this._metricsInterval = void 0), this.flushEvents().catch(e => {
        this.logService.debug("PerformanceEventService: Error in final flush", e);
      }), this.metricsService.increment({
        stat: "renderer.performance_events.tracking_stopped"
      }));
    }
    _startFlushInterval() {
      this._flushInterval = rn.setInterval(() => {
        this.flushEvents().catch(e => {
          this.logService.debug("PerformanceEventService: Error flushing events", e);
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
      const e = this._eventBuffer,
        t = this._metricsBuffer,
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
        const o = await this._sendEventsToBackend(e, t, s, r);
        this._trackEventMetrics(o), this.logService.debug(`PerformanceEventService: Flushed ${o.length} events`), this.metricsService.gauge({
          stat: "renderer.performance_events.events_flushed",
          value: o.length
        });
      } catch (s) {
        if (this.logService.debug("PerformanceEventService: Error flushing events", s), this.authService.privacyMode() !== !0) {
          this._requeueEvents(e);
          const o = HB.MAX_METRICS_BUFFER_SIZE - this._metricsBuffer.length;
          this._metricsBuffer.unshift(...t.slice(0, o)), this._droppedMetrics += Math.max(0, t.length - o), this._droppedEvents += n, this._droppedMetrics += i;
        }
        this.metricsService.increment({
          stat: "renderer.performance_events.flush_errors"
        });
      }
    }
    _requeueEvents(e) {
      const t = [...this._eventBuffer, ...e].sort((n, i) => i.duration - n.duration);
      t.length > this._policy.maxEventsPerFlush && (this._droppedEvents += t.length - this._policy.maxEventsPerFlush, t.length = this._policy.maxEventsPerFlush), this._eventBuffer = t;
    }
    isTrackingEnabled() {
      return this._isTracking;
    }
    _shouldTrackEvents() {
      return this.authService.privacyMode() === !0 ? !1 : this._policy.enabled;
    }
    _readPolicy() {
      const e = this.experimentService.getDynamicConfig("performance_events_config", {
        disableExposureLog: !0
      });
      return {
        enabled: e.enabled === !0,
        flushIntervalMs: this._boundedNumber(e.flushIntervalMs, HB.DEFAULT_FLUSH_INTERVAL_MS, 5e3, 5 * 6e4),
        sampleRate: this._boundedNumber(e.sampleRate, 0, 0, 1),
        maxScriptsPerLoaf: this._boundedNumber(e.maxScriptsPerLoaf, HB.DEFAULT_MAX_SCRIPTS_PER_LOAF, 0, HB.DEFAULT_MAX_SCRIPTS_PER_LOAF, !0),
        maxBatchBytes: this._boundedNumber(e.maxBatchBytes, HB.DEFAULT_MAX_BATCH_BYTES, 1024, HB.DEFAULT_MAX_BATCH_BYTES, !0),
        loafThresholdMs: this._boundedNumber(e.loafThresholdMs, HB.DEFAULT_LOAF_THRESHOLD_MS, 50, 5 * 6e4),
        maxEventsPerFlush: this._boundedNumber(e.maxEventsPerFlush, HB.DEFAULT_MAX_EVENTS_PER_FLUSH, 1, HB.DEFAULT_MAX_EVENTS_PER_FLUSH, !0)
      };
    }
    _boundedNumber(e, t, n, i, r = !1) {
      if (!Number.isFinite(e)) return t;
      const s = Math.min(i, Math.max(n, e));
      return r ? Math.floor(s) : s;
    }
    _trimEventBuffer() {
      this._eventBuffer.length <= this._policy.maxEventsPerFlush || (this._eventBuffer.sort((e, t) => t.duration - e.duration), this._droppedEvents += this._eventBuffer.length - this._policy.maxEventsPerFlush, this._eventBuffer.length = this._policy.maxEventsPerFlush);
    }
    _sanitizeScriptField(e) {
      return EDr(e);
    }
    _findFastestBufferedEventIndex() {
      let e = -1,
        t = 1 / 0;
      for (let n = 0; n < this._eventBuffer.length; n++) {
        const i = this._eventBuffer[n].duration ?? 0;
        i < t && (t = i, e = n);
      }
      return e;
    }
    _getWindowType() {
      if (this._cachedWindowType !== void 0) return this._cachedWindowType;
      try {
        const e = this.backgroundComposerService.bcIdForThisWindow();
        this._cachedWindowType = e ? "background" : "foreground";
      } catch (e) {
        this.logService.debug("PerformanceEventService: Error determining window type", e), this._cachedWindowType = "foreground";
      }
      return this._cachedWindowType;
    }
    _getConnectionType() {
      const e = this.remoteAgentService.getConnection();
      return e ? e.remoteAuthority?.startsWith("ssh-remote+") ? "ssh" : "remote" : "local";
    }
    _getReleaseTrackTag() {
      return X_r(this.configurationService);
    }
    _buildPlatformTags() {
      const e = this._getConnectionType(),
        t = e === "local" ? "local" : "remote",
        n = Bfe && Ffe ? `${Bfe}-${Ffe}` : "unknown";
      return j5S({
        product: this.productService,
        releaseTrack: this._getReleaseTrackTag(),
        platform: Bfe ?? "unknown",
        arch: Ffe || "unknown",
        connectionType: t,
        isBackgroundComposer: aG(this.environmentService.remoteAuthority) !== void 0,
        extra: {
          platform_arch: n,
          workspace_connection_type: e
        }
      });
    }
    _setupLongAnimationFrameObserver() {
      const e = rn.PerformanceObserver;
      if (!e || !e.supportedEntryTypes?.includes("long-animation-frame")) {
        this.logService.debug("PerformanceEventService: PerformanceObserver not supported for long-animation-frame");
        return;
      }
      this._longAnimationFrameObserver = new e(t => {
        const n = this._policy;
        for (const i of t.getEntries()) {
          if (i.duration < n.loafThresholdMs || i.blockingDuration < HB.MIN_BLOCKING_DURATION_MS || Math.random() >= n.sampleRate) continue;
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
            eventType: vie.LONG_ANIMATION_FRAME,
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
      } catch (t) {
        this.logService.debug("PerformanceEventService: Failed to set up Long Animation Frame observer", t), this._longAnimationFrameObserver = void 0;
      }
    }
    _addMetric(e) {
      if (this._isTracking) {
        if (this._metricsBuffer.length >= HB.MAX_METRICS_BUFFER_SIZE) {
          this._droppedMetrics += 1;
          return;
        }
        this._metricsBuffer.push(e);
      }
    }
    async _collectSystemMetadata() {
      try {
        const e = {
          timestamp: Date.now(),
          additionalMetadata: {
            platform: this.productService.version.includes("debug") ? "debug" : "production",
            arch: Ffe || "unknown",
            connectionType: this._getConnectionType(),
            windowType: this._getWindowType()
          }
        };
        this._lastMetadata = e, this.logService.debug("PerformanceEventService: Collected initial session metadata");
      } catch (e) {
        this.logService.debug("PerformanceEventService: Error collecting system metadata", e);
      }
    }
    _trackEventMetrics(e) {
      e.length !== 0 && this.metricsService.gauge({
        stat: "renderer.performance_events.event_count",
        value: e.length,
        tags: {
          event_type: "long-animation-frame"
        }
      });
    }
    async _collectMemoryMetrics() {
      try {
        const e = await X2.getProcessMemoryInfo(),
          t = e.residentSet / 1024,
          n = e.private / 1024;
        this._addMetric({
          name: "memory_used_mb",
          value: t,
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
        const i = X2.getHeapStatistics();
        this._lastMetadata && (this._lastMetadata.additionalMetadata || (this._lastMetadata.additionalMetadata = {}), this._lastMetadata.additionalMetadata.heapUsedMB = (i.usedHeapSize / (1024 * 1024)).toFixed(2), this._lastMetadata.additionalMetadata.heapTotalMB = (i.totalHeapSize / (1024 * 1024)).toFixed(2), this._lastMetadata.additionalMetadata.heapLimitMB = (i.heapSizeLimit / (1024 * 1024)).toFixed(2));
      } catch (e) {
        this.logService.debug("PerformanceEventService: Error collecting memory info", e);
      }
    }
    async _sendEventsToBackend(e, t, n, i) {
      if (!this._backendClient) return [];
      try {
        const r = await this._backendClient.get(),
          s = this._fitBatch(e, t, n, i);
        if (!s.request) return this.logService.debug(`PerformanceEventService: Base payload exceeds ${i.maxBatchBytes} bytes; dropping batch`), this._droppedEvents += s.droppedEvents, this._droppedMetrics += s.droppedMetrics, [];
        if (this.authService.privacyMode() === !0) return [];
        const o = await r.submitPerformanceEvents(s.request);
        if (!o.success) throw new Error(`Backend rejected events: ${o.errorMessage || "Unknown error"}`);
        return this._droppedEvents += s.droppedEvents, this._droppedMetrics += s.droppedMetrics, this.logService.debug(`PerformanceEventService: Successfully sent ${o.eventsProcessed} events to backend`), s.events;
      } catch (r) {
        throw this.logService.debug("PerformanceEventService: Failed to send events to backend", r), r;
      }
    }
    _fitBatch(e, t, n, i) {
      const r = [...e].sort((l, u) => u.duration - l.duration).slice(0, i.maxEventsPerFlush),
        s = [...t],
        o = [...n];
      let a = this._createSubmitRequest(r, [...o, ...s]);
      for (a.toBinary().byteLength > i.maxBatchBytes && s.length > 0 && (s.length = 0, a = this._createSubmitRequest(r, o)); a.toBinary().byteLength > i.maxBatchBytes && r.length > 0;) r.pop(), a = this._createSubmitRequest(r, o);
      a.toBinary().byteLength > i.maxBatchBytes && o.length > 0 && (o.length = 0, a = this._createSubmitRequest(r, o));
      const c = a.toBinary().byteLength <= i.maxBatchBytes;
      return {
        request: c ? a : void 0,
        events: c ? r : [],
        droppedEvents: e.length - (c ? r.length : 0),
        droppedMetrics: t.length - (c ? s.length : 0)
      };
    }
    _createSubmitRequest(e, t) {
      const n = t.map(i => new iIo({
        name: i.name,
        value: i.value,
        unit: i.unit,
        timestamp: Mr.fromDate(new Date(i.timestamp)),
        metadata: i.metadata || {}
      }));
      return new ZEo({
        sessionId: this.telemService.getCurrentSessionId(),
        events: e.map(i => this._convertToProtoEvent(i)),
        systemMetadata: this._lastMetadata ? this._convertToProtoMetadata(this._lastMetadata) : void 0,
        clientVersion: this.productService.version,
        clientCommit: this.productService.commit ?? this.productService.devCommit ?? "unknown",
        platformTags: this._buildPlatformTags(),
        windowType: this._getWindowType(),
        metrics: n
      });
    }
    _convertToProtoEvent(e) {
      return new YEo({
        eventType: 7,
        timestamp: Mr.fromDate(new Date(e.timestamp)),
        performanceTimestamp: e.performanceTimestamp,
        duration: e.duration,
        renderStart: e.renderStart,
        styleAndLayoutStart: e.styleAndLayoutStart,
        firstUiEventTimestamp: e.firstUIEventTimestamp,
        blockingDuration: e.blockingDuration,
        metadata: e.metadata || {},
        scripts: e.scripts.map(t => ({
          name: t.name,
          startTime: t.startTime,
          duration: t.duration,
          executionStart: t.executionStart,
          forcedStyleAndLayoutDuration: t.forcedStyleAndLayoutDuration,
          pauseDuration: t.pauseDuration,
          sourceUrl: t.sourceURL,
          sourceFunctionName: t.sourceFunctionName,
          sourceCharPosition: t.sourceCharPosition,
          invoker: t.invoker,
          invokerType: t.invokerType,
          windowAttribution: t.windowAttribution
        }))
      });
    }
    _convertToProtoMetadata(e) {
      return new XEo({
        timestamp: Mr.fromDate(new Date(e.timestamp)),
        memoryUsedMb: e.memoryUsedMB,
        memoryTotalMb: e.memoryTotalMB,
        cpuUsagePercent: e.cpuUsagePercent,
        activeTabsCount: e.activeTabsCount !== void 0 ? Math.round(e.activeTabsCount) : void 0,
        openEditorsCount: e.openEditorsCount !== void 0 ? Math.round(e.openEditorsCount) : void 0,
        windowFocused: e.windowFocused,
        windowSize: e.windowSize,
        additionalMetadata: e.additionalMetadata || {}
      });
    }
    dispose() {
      this.stopTracking(), this.stopListening(), super.dispose();
    }
  };
HB.DEFAULT_FLUSH_INTERVAL_MS = 3e4, HB.DEFAULT_LOAF_THRESHOLD_MS = 1e3, HB.MIN_BLOCKING_DURATION_MS = 50, HB.METRICS_INTERVAL_MS = 3e4, HB.DEFAULT_MAX_SCRIPTS_PER_LOAF = 10, HB.DEFAULT_MAX_BATCH_BYTES = 32 * 1024, HB.DEFAULT_MAX_EVENTS_PER_FLUSH = 20, HB.MAX_METRICS_BUFFER_SIZE = 100, HB = re([C(0, Gn), C(1, Ko), C(2, yp), C(3, lZ), C(4, Une), C(5, nr), C(6, wt), C(7, Xs), C(8, vT), C(9, Jd), C(10, zr)], HB), un(Iqm, HB, 1);
var B6a = class {
  constructor(e) {
    this.performanceEventService = e;
  }
};
B6a = re([C(0, Iqm)], B6a), ls("performanceEvents.contribution", B6a, ds.Eventually), I(), ro(), we(), Mn(), hm(), Xn(), Xa(), nt(), lT(), O0(), I(), we();
var Tan = "other",
  xqm;
function upw() {
  if (xqm === void 0) return Tan;
  try {
    return xqm();
  } catch {
    return Tan;
  }
}
rzt(), E9t(), Tp(), Ir(), Jre(), wo(), gn(), tf(), ap(), Mp(), sd(), Vn(), tr(), Ks(), ea(), fv(), L5o();
var dpw = vn("smoothnessService"),
  hpw = 500,
  ppw = 1e3;
function mpw(e, t) {
  const n = t.perfTs - e.perfTs,
    i = t.wallTs - e.wallTs;
  return n >= hpw || i - n >= ppw;
}
function gpw(e, t, n) {
  let i = 0;
  for (let r = 1; r < e.length; r++) {
    const s = e[r - 1],
      o = e[r];
    if (o.perfTs <= t || s.perfTs >= n) continue;
    const a = o.wallTs - s.wallTs - (o.perfTs - s.perfTs);
    a > i && (i = a);
  }
  return Math.round(i);
}
var fpw = 600 * 1e3,
  vpw = 64;
function _pw(e, t, n, i) {
  let r = 0;
  for (const s of e) r += Math.max(0, Math.min(s.endPerfTs, i) - Math.max(s.startPerfTs, n));
  return t !== void 0 && t < i && (r += i - Math.max(t, n)), Math.round(r);
}
function bpw(e, t) {
  const n = e.filter(i => i.endPerfTs >= t - fpw);
  return n.slice(Math.max(0, n.length - vpw));
}
function ypw(e, t) {
  const n = [];
  for (const i of e) {
    let r = n.length;
    for (; r > 0 && i.duration > n[r - 1].duration;) r--;
    r < t && (n.splice(r, 0, i), n.length > t && n.pop());
  }
  return n;
}
function Spw(e, t, n) {
  let i;
  for (const r of e) r.startTime >= n || r.startTime + r.duration <= t || (!i || r.duration > i.duration) && (i = r);
  return i;
}
var Aqm = class {
  async run(e) {
    for (; this.inFlight;) await this.inFlight;
    const t = (async () => {
      try {
        return await e();
      } finally {
        this.inFlight = void 0;
      }
    })();
    return this.inFlight = t, t;
  }
};
function Rqm(e) {
  return e < 1e3 ? "sub_1s" : e < 2e3 ? "1s_2s" : e < 4e3 ? "2s_4s" : e < 1e4 ? "4s_10s" : e < 3e4 ? "10s_30s" : "30s_plus";
}
function kpw(e, t, n, i, r) {
  if (e.length === 0) return !1;
  const s = [];
  for (const c of e) s.push({
    time: c,
    delta: 1
  });
  for (const c of t) s.push({
    time: c,
    delta: -1
  });
  s.sort((c, l) => c.time - l.time || l.delta - c.delta);
  let o = 0,
    a = 0;
  for (const c of s) {
    const l = o;
    if (o = Math.max(0, o + c.delta), l === 0 && o > 0) a = c.time;else if (l > 0 && o === 0 && a <= i && c.time >= n) return !0;
  }
  return o > 0 && a <= i && r >= n;
}
function wpw(e, t, n, i) {
  const r = Math.max(e.length > 0 ? e[e.length - 1] : 0, t.length > 0 ? t[t.length - 1] : 0);
  return r > 0 && n - r > i;
}