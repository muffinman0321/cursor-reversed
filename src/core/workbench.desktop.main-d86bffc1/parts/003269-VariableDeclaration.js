var J4 = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x) {
    super(), this._commandService = e, this._logService = t, this._dialogService = n, this._quickInputService = i, this._tracingService = r, this._clientLoggerService = s, this._progressService = o, this._workspaceContextService = a, this._notificationService = c, this._aiServerConfigService = l, this._cursorAuthService = u, this._metricsService = h, this._experimentService = p, this._extensionManagementService = g, this._extensionEnablementService = f, this._environmentService = v, this._cursorProclistService = b, this._processMainService = y, this._hostService = w, this._userActivityService = E, this._configurationService = x, this._monitorIntervalHandle = void 0, this._highSinceMs = void 0, this._consecutiveHighReadings = 0, this._recentReadings = [], this._lastPromptTimeMs = 0, this._promptsDismissedThisSession = !1, this._isCheckingOrCapturing = !1, this._hasLoggedGateExposure = !1, this._activeIntervalSeconds = void 0, this._register(xi.registerCommand("cpuMonitor.triggerManualSnapshot", () => {
      this._triggerManualSnapshot();
    })), this._register(this._aiServerConfigService.onDidRefreshServerConfig(() => {
      this._startStopMonitoring();
    })), this._register(this._cursorAuthService.onDidPotentiallyChangePrivacyMode(() => {
      this._startStopMonitoring();
    })), this._register(this._experimentService.onDidChangeGates(A => {
      const M = !A.changedGates || A.changedGates.has("cpu_monitor_process_snapshot"),
        D = !A.changedConfigs || A.changedConfigs.has("cpu_monitor_config");
      (M || D) && this._startStopMonitoring();
    })), this._register(this._configurationService.onDidChangeConfiguration(A => {
      A.affectsConfiguration(P6a) && this._startStopMonitoring();
    })), rn.vscodeWindowId === 1 ? this._startStopMonitoring() : this._logService.trace("[CpuMonitor] Not starting monitor: mainWindow ID is not 1.");
  }
  _isDevUser() {
    return this._aiServerConfigService.cachedServerConfig?.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1;
  }
  _isUserActiveInWindow() {
    return this._hostService.hasFocus && this._userActivityService.isActive;
  }
  _isMonitoringEligible() {
    return !(rn.vscodeWindowId !== 1 || this._cursorAuthService.privacyMode() || !this._isDevUser() || !this._environmentService.isBuilt || this._configurationService.getValue(P6a) === !1);
  }
  _stopMonitoring() {
    this._monitorIntervalHandle !== void 0 && (rn.clearInterval(this._monitorIntervalHandle), this._monitorIntervalHandle = void 0), this._activeIntervalSeconds = void 0, this._highSinceMs = void 0, this._consecutiveHighReadings = 0;
  }
  _startStopMonitoring() {
    if (!(this._isMonitoringEligible() && this._isGateEnabled())) {
      this._logService.trace("[CpuMonitor] Not monitoring: eligibility conditions not met."), this._stopMonitoring();
      return;
    }
    const t = this._getMonitorConfig();
    this._monitorIntervalHandle !== void 0 && this._activeIntervalSeconds === t.checkIntervalSeconds || (this._stopMonitoring(), this._logService.debug(`[CpuMonitor] Starting monitoring: total>=${t.totalCpuPercent}% or process>=${t.processCpuPercent}% sustained for ${t.sustainedSeconds}s, interval ${t.checkIntervalSeconds}s.`), this._activeIntervalSeconds = t.checkIntervalSeconds, this._monitorIntervalHandle = rn.setInterval(() => {
      this._checkCpuUsage();
    }, t.checkIntervalSeconds * 1e3), this._checkCpuUsage());
  }
  _isGateEnabled() {
    const e = this._experimentService.checkFeatureGate("cpu_monitor_process_snapshot", {
      disableExposureLog: this._hasLoggedGateExposure
    });
    return this._experimentService.isInitialized() && (this._hasLoggedGateExposure = !0), e;
  }
  _getMonitorConfig() {
    const e = {
        disableExposureLog: !0
      },
      t = this._experimentService.getDynamicConfigParam("cpu_monitor_config", "total_cpu_percent", e),
      n = this._experimentService.getDynamicConfigParam("cpu_monitor_config", "process_cpu_percent", e),
      i = this._experimentService.getDynamicConfigParam("cpu_monitor_config", "sustained_seconds", e),
      r = this._experimentService.getDynamicConfigParam("cpu_monitor_config", "check_interval_seconds", e),
      s = this._experimentService.getDynamicConfigParam("cpu_monitor_config", "cooldown_seconds", e),
      o = this._experimentService.getDynamicConfigParam("cpu_monitor_config", "include_system_processes", e);
    return {
      totalCpuPercent: typeof t == "number" && t > 0 ? t : J4.DEFAULT_TOTAL_CPU_PERCENT,
      processCpuPercent: typeof n == "number" && n > 0 ? n : J4.DEFAULT_PROCESS_CPU_PERCENT,
      sustainedSeconds: typeof i == "number" && i > 0 ? i : J4.DEFAULT_SUSTAINED_SECONDS,
      checkIntervalSeconds: typeof r == "number" && r >= 5 ? r : J4.DEFAULT_CHECK_INTERVAL_SECONDS,
      cooldownSeconds: typeof s == "number" && s > 0 ? s : J4.DEFAULT_COOLDOWN_SECONDS,
      includeSystemProcesses: typeof o == "boolean" ? o : J4.DEFAULT_INCLUDE_SYSTEM_PROCESSES
    };
  }
  _recordReading(e) {
    this._recentReadings.push(e), this._recentReadings.length > J4.MAX_RECENT_READINGS && this._recentReadings.shift();
  }
  async _checkCpuUsage() {
    if (this._isCheckingOrCapturing) {
      this._logService.trace("[CpuMonitor] Skipping check, previous check/capture still in progress.");
      return;
    }
    this._isCheckingOrCapturing = !0;
    try {
      const e = await this._takeLabeledProcessTreeSnapshot();
      if (!e) {
        this._logService.trace("[CpuMonitor] No process tree snapshot available; skipping check."), this._highSinceMs = void 0, this._consecutiveHighReadings = 0;
        return;
      }
      const {
          snapshot: t
        } = e,
        n = {
          timestampMs: t.timestampMs,
          totalCpuPct: t.totalCpuPct,
          maxProcessCpuPct: t.maxProcessCpuPct,
          cpuCount: t.cpuCount,
          webviewGuests: e.webviewGuests
        };
      this._recordReading(n), this._metricsService.gauge({
        stat: "renderer.cpuMonitor.totalCpuPct",
        value: n.totalCpuPct,
        scope: "window"
      });
      const i = this._getMonitorConfig();
      if (!(n.totalCpuPct >= i.totalCpuPercent || n.maxProcessCpuPct >= i.processCpuPercent)) {
        this._highSinceMs = void 0, this._consecutiveHighReadings = 0;
        return;
      }
      const s = Date.now();
      if (this._highSinceMs === void 0 && (this._highSinceMs = s), this._consecutiveHighReadings++, !(this._consecutiveHighReadings >= J4.MIN_CONSECUTIVE_HIGH_READINGS && s - this._highSinceMs >= i.sustainedSeconds * 1e3) || this._promptsDismissedThisSession || s - this._lastPromptTimeMs < i.cooldownSeconds * 1e3) return;
      if (!this._isMonitoringEligible() || !this._isGateEnabled()) {
        this._logService.info("[CpuMonitor] Eligibility changed during check; skipping snapshot prompt."), this._highSinceMs = void 0, this._consecutiveHighReadings = 0;
        return;
      }
      if (!this._isUserActiveInWindow()) {
        this._logService.trace("[CpuMonitor] Sustained high CPU but the user is not active in the window; deferring prompt.");
        return;
      }
      this._lastPromptTimeMs = s, this._logService.info(`[CpuMonitor] Sustained high CPU detected: total ${n.totalCpuPct.toFixed(0)}%, max process ${n.maxProcessCpuPct.toFixed(0)}% (of ${n.cpuCount} cores)${n.webviewGuests ? `, webview guests ${n.webviewGuests.cpuPct.toFixed(0)}% across ${n.webviewGuests.processCount} renderer(s)` : ""}.`), xE("renderer.cpuMonitor.trigger", {
        "cursor.cpumonitor.totalCpuPct": n.totalCpuPct.toFixed(0),
        "cursor.cpumonitor.maxProcessCpuPct": n.maxProcessCpuPct.toFixed(0),
        "cursor.cpumonitor.cpuCount": String(n.cpuCount),
        "cursor.cpumonitor.consecutiveHighReadings": String(this._consecutiveHighReadings),
        ...(n.webviewGuests ? {
          "cursor.cpumonitor.webviewCpuPct": n.webviewGuests.cpuPct.toFixed(0),
          "cursor.cpumonitor.webviewProcessCount": String(n.webviewGuests.processCount)
        } : {})
      }), this._metricsService.distribution({
        stat: "renderer.cpuMonitor.cpuUsageAtTrigger",
        value: n.totalCpuPct,
        tags: {
          level: "sustained"
        },
        scope: "window"
      });
      const a = this._collectProcessSnapshotData(i);
      (await this._showSnapshotPrompt(n, i, a)) || (this._promptsDismissedThisSession = !0, this._logService.info("[CpuMonitor] User dismissed further CPU snapshot prompts for this session.")), this._highSinceMs = void 0, this._consecutiveHighReadings = 0;
    } finally {
      this._isCheckingOrCapturing = !1;
    }
  }
  async _showSnapshotPrompt(e, t, n) {
    const i = e.webviewGuests && e.webviewGuests.processCount > 0 ? `
- Browser webviews: ${e.webviewGuests.cpuPct.toFixed(0)}% across ${e.webviewGuests.processCount} renderer(s)` : "",
      r = `[DEV ONLY] Cursor has been using a lot of CPU for a while. Help the client team by capturing a process snapshot (per-process CPU and memory). This does not include file contents.

CPU usage (of ${e.cpuCount} cores):
- All Cursor processes: ${e.totalCpuPct.toFixed(0)}% (threshold: ${t.totalCpuPercent}%)
- Busiest process: ${e.maxProcessCpuPct.toFixed(0)}% (threshold: ${t.processCpuPercent}%)${i}
`,
      s = await this._dialogService.confirm({
        type: Ws.Warning,
        message: r,
        primaryButton: "Capture and upload snapshot",
        cancelButton: "Ignore for this session"
      });
    if (s.confirmed) {
      const o = {
          prompt: "Process Snapshot Description",
          placeHolder: "Briefly describe what you were doing...",
          ignoreFocusLost: !0
        },
        a = await this._quickInputService.input(o);
      await this._captureAndUploadSnapshot(e, "sustained", a || "[None provided]", n);
    } else this._metricsService.gauge({
      stat: "renderer.cpuMonitor.userDeclined",
      value: 1,
      tags: {
        level: "sustained"
      },
      scope: "window"
    });
    return s.confirmed;
  }
  async _collectProcessSnapshotData(e) {
    let t = null;
    try {
      t = await this._takeLabeledProcessTreeSnapshot();
    } catch (i) {
      this._logService.warn("[CpuMonitor] Failed to take process tree snapshot for capture:", i);
    }
    let n;
    if (e.includeSystemProcesses) try {
      n = await this._cursorProclistService.getSystemProcessList(J4.MAX_SYSTEM_PROCESSES);
    } catch (i) {
      this._logService.warn("[CpuMonitor] Failed to list system processes for capture:", i);
    }
    return {
      capturedAtMs: Date.now(),
      systemProcessesCpuMode: Ho ? "perf-counter-instantaneous" : Di ? "recent-decaying-average" : ff ? "process-lifetime-average" : "unknown",
      recentReadings: [...this._recentReadings],
      cursorProcessTree: t?.snapshot ?? null,
      webviewGuests: t?.webviewGuests,
      systemProcesses: n
    };
  }
  async _takeLabeledProcessTreeSnapshot() {
    const e = await this._cursorProclistService.getCpuProcessTreeSnapshot();
    if (!e) return null;
    try {
      const t = await this._processMainService.getRendererProcessInventory();
      return {
        snapshot: e,
        webviewGuests: Rhw(e.rootProcess, t.roles)
      };
    } catch (t) {
      return this._logService.trace("[CpuMonitor] Renderer process inventory unavailable; tree left unlabeled:", t), {
        snapshot: e,
        webviewGuests: void 0
      };
    }
  }
  async _buildProcessSnapshotJson({
    trigger: e,
    description: t,
    config: n,
    eagerSnapshot: i
  }) {
    let r;
    if (i) try {
      r = await i;
    } catch (s) {
      this._logService.warn("[CpuMonitor] Eager process snapshot collection failed; collecting fresh:", s);
    }
    return r || (r = await this._collectProcessSnapshotData(n)), JSON.stringify({
      capturedAtMs: r.capturedAtMs,
      trigger: e,
      description: t,
      thresholds: {
        totalCpuPercent: n.totalCpuPercent,
        processCpuPercent: n.processCpuPercent,
        sustainedSeconds: n.sustainedSeconds
      },
      systemProcessesCpuMode: r.systemProcessesCpuMode,
      recentReadings: r.recentReadings,
      cursorProcessTree: r.cursorProcessTree,
      webviewGuests: r.webviewGuests,
      systemProcesses: r.systemProcesses
    }, null, 2);
  }
  async _captureSnapshotToDisk({
    trigger: e,
    description: t,
    eagerSnapshot: n
  }) {
    const i = X2.pid,
      r = this._getMonitorConfig();
    return this._progressService.withProgress({
      location: 15,
      title: "Capturing process snapshot...",
      cancellable: !1
    }, async () => {
      const s = await this._buildProcessSnapshotJson({
          trigger: e,
          description: t,
          config: r,
          eagerSnapshot: n
        }),
        o = jGn(this._experimentService),
        a = await Ina(this._extensionManagementService, this._extensionEnablementService),
        c = {
          uploadUrl: "",
          workspaceId: this._workspaceContextService.getWorkspace().id,
          description: t,
          isGlassRenderer: this._environmentService.isGlass,
          captureNewHeapSnapshot: !1,
          excludeUserDirectory: !0,
          includeProcessDiagnostics: !0,
          processSnapshotData: s,
          featureGatesData: o,
          extensionsData: a
        };
      return this._logService.info(`[CpuMonitor] Calling captureAndSendDebuggingData for pid ${i}.`), this._tracingService.captureAndSendDebuggingData(i, c);
    });
  }
  async _uploadSavedSnapshot({
    savedFilePath: e,
    reading: t,
    level: n,
    description: i
  }) {
    try {
      const r = await this._clientLoggerService.getDebuggingDataUploadUrl();
      if (r.url === "") {
        this._logService.warn("[CpuMonitor] Could not get upload URL for snapshot upload."), this._showRevealNotification({
          savedFilePath: e,
          severity: Ws.Warning,
          message: "Could not upload process snapshot: unable to get upload URL."
        });
        return;
      }
      await this._progressService.withProgress({
        location: 15,
        title: "Uploading process snapshot to Cursor...",
        cancellable: !1
      }, async () => {
        if (await this._tracingService.uploadDebuggingData({
          localFilePath: e,
          uploadUrl: r.url
        })) {
          this._logService.info("[CpuMonitor] Successfully uploaded process snapshot."), this._metricsService.gauge({
            stat: "renderer.cpuMonitor.uploadSuccess",
            value: 1,
            scope: "window"
          });
          let o = "";
          try {
            o = new URL(r.url).pathname;
          } catch {}
          xE("renderer.cpuMonitor.upload", {
            level: n,
            status: "success",
            "cursor.cpumonitor.url": "http://go/debugdata" + o,
            "cursor.cpumonitor.description": i,
            "cursor.cpumonitor.totalCpuPct": t ? t.totalCpuPct.toFixed(0) : ""
          }), this._showRevealNotification({
            savedFilePath: e,
            severity: Ws.Info,
            message: "Process snapshot uploaded successfully. Thank you!"
          });
        } else this._logService.warn("[CpuMonitor] Failed to upload process snapshot."), this._metricsService.gauge({
          stat: "renderer.cpuMonitor.uploadFailure",
          value: 1,
          scope: "window"
        }), xE("renderer.cpuMonitor.upload", {
          level: n,
          status: "error",
          reason: "upload_failed",
          "cursor.cpumonitor.totalCpuPct": t ? t.totalCpuPct.toFixed(0) : ""
        }), this._showRevealNotification({
          savedFilePath: e,
          severity: Ws.Warning,
          message: "Process snapshot upload failed. The snapshot is still saved on disk."
        });
      });
    } catch (r) {
      this._logService.error("[CpuMonitor] Error uploading process snapshot:", r), this._metricsService.gauge({
        stat: "renderer.cpuMonitor.uploadFailure",
        value: 1,
        scope: "window"
      }), xE("renderer.cpuMonitor.upload", {
        level: n,
        status: "error",
        reason: "upload_exception",
        "cursor.cpumonitor.description": i,
        "cursor.cpumonitor.totalCpuPct": t ? t.totalCpuPct.toFixed(0) : ""
      }), this._showRevealNotification({
        savedFilePath: e,
        severity: Ws.Warning,
        message: `Process snapshot upload failed: ${r instanceof Error ? r.message : String(r)}. The snapshot is still saved on disk.`
      });
    }
  }
  _showRevealNotification({
    savedFilePath: e,
    severity: t = Ws.Info,
    message: n = "Process snapshot saved to disk."
  }) {
    this._notificationService.prompt(t, n, [{
      label: "Reveal in File Explorer",
      run: () => {
        this._commandService.executeCommand("revealFileInOS", Ae.file(e));
      }
    }]);
  }
  async _captureAndUploadSnapshot(e, t, n, i) {
    this._logService.info(`[CpuMonitor] Snapshot confirmed at ${t} level. Proceeding with capture attempt.`);
    try {
      const r = await this._captureSnapshotToDisk({
        trigger: t,
        description: n,
        eagerSnapshot: i
      });
      if (!r) {
        this._logService.warn("[CpuMonitor] captureAndSendDebuggingData returned no file path.");
        return;
      }
      this._logService.info(`[CpuMonitor] Process snapshot saved locally at ${r}.`), xE("renderer.cpuMonitor.upload", {
        level: t,
        status: "saved_locally",
        "cursor.cpumonitor.description": n,
        "cursor.cpumonitor.totalCpuPct": e ? e.totalCpuPct.toFixed(0) : ""
      }), await this._uploadSavedSnapshot({
        savedFilePath: r,
        reading: e,
        level: t,
        description: n
      });
    } catch (r) {
      this._logService.error("[CpuMonitor] Error during snapshot capture:", r), this._notificationService.error(`An error occurred while capturing the process snapshot: ${r instanceof Error ? r.message : String(r)}`), this._metricsService.gauge({
        stat: "renderer.cpuMonitor.uploadFailure",
        value: 1,
        scope: "window"
      }), xE("renderer.cpuMonitor.upload", {
        level: t,
        status: "error",
        reason: "capture_error"
      });
    }
  }
  async _triggerManualSnapshot() {
    if (this._isCheckingOrCapturing) {
      this._logService.warn("[CpuMonitor] Manual snapshot triggered while a check or capture is in progress. Ignoring.");
      return;
    }
    this._isCheckingOrCapturing = !0;
    try {
      this._logService.info("[CpuMonitor] Manual snapshot requested, proceeding directly to capture."), this._metricsService.gauge({
        stat: "renderer.cpuMonitor.manualTrigger",
        value: 1,
        tags: {
          level: "manual"
        },
        scope: "window"
      });
      const e = this._recentReadings.length > 0 ? this._recentReadings[this._recentReadings.length - 1] : void 0;
      await this._captureAndUploadSnapshot(e, "manual", "[Manual snapshot]");
    } finally {
      this._isCheckingOrCapturing = !1;
    }
  }
  dispose() {
    this._stopMonitoring(), super.dispose();
  }
};
J4.DEFAULT_TOTAL_CPU_PERCENT = 250, J4.DEFAULT_PROCESS_CPU_PERCENT = 95, J4.DEFAULT_SUSTAINED_SECONDS = 60, J4.DEFAULT_CHECK_INTERVAL_SECONDS = 15, J4.DEFAULT_COOLDOWN_SECONDS = 1800, J4.DEFAULT_INCLUDE_SYSTEM_PROCESSES = !0, J4.MIN_CONSECUTIVE_HIGH_READINGS = 3, J4.MAX_RECENT_READINGS = 20, J4.MAX_SYSTEM_PROCESSES = 100, J4 = re([C(0, Wn), C(1, Gn), C(2, Mc), C(3, Vs), C(4, Vae), C(5, gnn), C(6, Om), C(7, ei), C(8, pi), C(9, KS), C(10, Xs), C(11, yp), C(12, zr), C(13, KE), C(14, qk), C(15, yv), C(16, g5a), C(17, Bxe), C(18, ec), C(19, cxt), C(20, qt)], J4), yn.as(Mu.Workbench).registerWorkbenchContribution(J4, 4);
var Dhw = yn.as(gu.Configuration);
Dhw.registerConfiguration({
  ...x9n,
  properties: {
    [P6a]: {
      type: "boolean",
      default: !0,
      scope: 1,
      description: k(5304, null),
      included: rb,
      tags: ["experimental"]
    }
  }
}), I(), ro(), we(), Xn(), pr(), ms(), ea(), Tp(), Ks(), Bte(), I();
var vqm = 1024,
  ADr = {
    guestCount: "renderer.webviewInventory.guestCount",
    workingSet: "renderer.webviewInventory.workingSet",
    processCount: "renderer.webviewInventory.processCount",
    cpuPct: "renderer.webviewInventory.cpuPct"
  };
function Phw(e) {
  const t = [{
      stat: ADr.guestCount,
      value: e.guestCount
    }, {
      stat: ADr.workingSet,
      value: e.workingSetKb / vqm
    }, {
      stat: ADr.processCount,
      value: e.processCount
    }],
    n = e.guestCount === 0 ? 0 : e.cpuPercent;
  return n !== void 0 && t.push({
    stat: ADr.cpuPct,
    value: n
  }), t;
}
function Lhw(e, t) {
  const n = {
    trigger: t,
    guestCount: e.guestCount,
    pageGuestCount: e.pageGuestCount,
    devtoolsGuestCount: e.devtoolsGuestCount,
    blankGuestCount: e.blankGuestCount,
    processCount: e.processCount,
    workingSetMB: e.workingSetKb / vqm
  };
  return e.cpuPercent === void 0 ? n : {
    ...n,
    cpuPercent: e.cpuPercent
  };
}
var Nhw = class {
    observe(e, t) {
      const n = Phw(e),
        i = this._triggerFor(e.guestCount, t);
      return this._lastGuestCount = e.guestCount, i === void 0 ? {
        gauges: n,
        sample: void 0
      } : (this._lastSampleAtMs = t.nowMs, {
        gauges: n,
        sample: Lhw(e, i)
      });
    }
    _triggerFor(e, {
      nowMs: t,
      sampleIntervalMs: n
    }) {
      const i = this._lastGuestCount ?? 0;
      if (i === 0 && e > 0) return "guests_appeared";
      if (i > 0 && e === 0) return "guests_gone";
      if (e > 0 && this._lastSampleAtMs !== void 0 && t - this._lastSampleAtMs >= n) return "interval";
    }
  },
  Ohw = 10,
  Fhw = 1,
  L6a = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this._processMainService = e, this._metricsService = t, this._analyticsService = n, this._experimentService = i, this._logService = r, this._tickInFlight = !1, this._register(s.register("rendererProcessInventory", () => this._processMainService.getRendererProcessInventory())), this._register(this._experimentService.onDidChangeGates(o => {
        (!o.changedConfigs || o.changedConfigs.has("webview_inventory_config")) && this._startStopMonitoring();
      })), this._startStopMonitoring();
    }
    _readConfig() {
      const e = {
        disableExposureLog: !0
      };
      return {
        enabled: this._experimentService.getDynamicConfigParam("webview_inventory_config", "enabled", e),
        metricsIntervalSeconds: Math.max(Ohw, this._experimentService.getDynamicConfigParam("webview_inventory_config", "metrics_interval_seconds", e)),
        sampleIntervalMinutes: Math.max(Fhw, this._experimentService.getDynamicConfigParam("webview_inventory_config", "sample_interval_minutes", e))
      };
    }
    _startStopMonitoring() {
      if (!this._isFirstWindow()) {
        this._stopMonitoring();
        return;
      }
      const e = this._readConfig();
      if (!e.enabled) {
        this._stopMonitoring();
        return;
      }
      if (this._timerHandle !== void 0 && this._activeConfig?.metricsIntervalSeconds === e.metricsIntervalSeconds) {
        this._activeConfig = e;
        return;
      }
      this._timerHandle !== void 0 && rn.clearInterval(this._timerHandle), this._activeConfig = e, this._sampler ??= new Nhw(), this._logService.debug(`[WebviewInventory] Gauging webview guests every ${e.metricsIntervalSeconds}s, sampling every ${e.sampleIntervalMinutes}m.`), this._timerHandle = rn.setInterval(() => {
        this._tick();
      }, e.metricsIntervalSeconds * 1e3), this._tick();
    }
    _stopMonitoring() {
      this._timerHandle !== void 0 && (rn.clearInterval(this._timerHandle), this._timerHandle = void 0), this._activeConfig = void 0, this._sampler = void 0;
    }
    _isFirstWindow() {
      return rn.vscodeWindowId === 1;
    }
    _now() {
      return Date.now();
    }
    get _isMonitoring() {
      return this._timerHandle !== void 0;
    }
    async _tick() {
      if (!this._tickInFlight) {
        this._tickInFlight = !0;
        try {
          const e = await this._processMainService.getRendererProcessInventory(),
            t = this._activeConfig,
            n = this._sampler;
          if (this._store.isDisposed || t === void 0 || n === void 0) return;
          const {
            gauges: i,
            sample: r
          } = n.observe(e.webviewGuests, {
            nowMs: this._now(),
            sampleIntervalMs: t.sampleIntervalMinutes * 6e4
          });
          for (const s of i) this._metricsService.gauge({
            stat: s.stat,
            value: s.value
          });
          r !== void 0 && this._analyticsService.trackEvent("client.webview_inventory_sample", r);
        } catch (e) {
          this._logService.trace("[WebviewInventory] Renderer process inventory unavailable:", e);
        } finally {
          this._tickInFlight = !1;
        }
      }
    }
    dispose() {
      this._stopMonitoring(), super.dispose();
    }
  };
L6a = re([C(0, Bxe), C(1, yp), C(2, Yo), C(3, zr), C(4, Gn), C(5, I8)], L6a), yn.as(Mu.Workbench).registerWorkbenchContribution(L6a, 4), I(), we(), pr(), Xn(), Vn(), I(), nt();
var Bhw = "cursor.shutdownHangWatchdog.darwinSigkillEnabled",
  Uhw = "cursor.shutdownHangWatchdog.config",
  _qm = "shutdown_hang_watchdog_darwin_sigkill",
  bqm = "shutdown_hang_watchdog_config",
  hFC = vn("shutdownHangWatchdogService");
ms(), Ks();
var RDr = class extends Ee {
  constructor(e, t, n) {
    super(), this._experimentService = e, this._storageService = t, this._logService = n, this._scheduleSync(), this._register(this._experimentService.onDidChangeGates(i => {
      const r = !i.changedGates || i.changedGates.has(_qm),
        s = !i.changedConfigs || i.changedConfigs.has(bqm);
      (r || s) && this._scheduleSync();
    }));
  }
  _scheduleSync() {
    this._pendingSync = (this._pendingSync ?? Promise.resolve()).then(() => this._sync()).catch(e => this._logService.warn("[ShutdownHangWatchdogGateMirror] Sync failed", e));
  }
  async _sync() {
    const e = this._experimentService.checkFeatureGate(_qm, {
        disableExposureLog: !1
      }),
      t = this._experimentService.getDynamicConfig(bqm, {
        disableExposureLog: !1
      }),
      n = {
        perJoinerWarnMs: t.per_joiner_warn_ms,
        fireOnWillShutdownTotalMs: t.fire_on_will_shutdown_total_ms,
        processExitTotalMs: t.process_exit_total_ms
      };
    this._storageService.store(Bhw, e, -1, 1), this._storageService.store(Uhw, JSON.stringify(n), -1, 1);
    try {
      await this._storageService.flushStorage(-1);
    } catch (i) {
      this._logService.warn("[ShutdownHangWatchdogGateMirror] Failed to flush storage", i);
    }
  }
};
RDr.ID = "workbench.contrib.shutdownHangWatchdogGateMirror", RDr = re([C(0, zr), C(1, _n), C(2, Gn)], RDr), yn.as(Mu.Workbench).registerWorkbenchContribution(RDr, 4), I(), we(), Tbe(), Xn(), Vn(), I();
var $hw = "cursor.updateDiagnostics.config",
  N6a = "update_diagnostics";
ms(), Ks();
var pni = class extends Ee {
  constructor(e, t, n) {
    super(), this._experimentService = e, this._storageService = t, this._logService = n, this._scheduleSync(), this._register(this._experimentService.onDidChangeGates(i => {
      (!i.changedConfigs || i.changedConfigs.has(N6a)) && this._scheduleSync();
    }));
  }
  _scheduleSync() {
    this._pendingSync = (this._pendingSync ?? Promise.resolve()).then(() => this._sync()).catch(e => this._logService.warn("[UpdateDiagnosticsConfigMirror] Sync failed", e));
  }
  async _sync() {
    const e = this._experimentService.getDynamicConfig(N6a, {
        disableExposureLog: !0
      }),
      t = zq[N6a].fallbackValues,
      n = {
        enabled: e.enabled ?? t.enabled,
        restartTimeThresholdSeconds: e.restart_time_threshold_seconds ?? t.restart_time_threshold_seconds,
        attachShipItLog: e.attach_ship_it_log ?? t.attach_ship_it_log,
        maxAttachmentBytes: e.max_attachment_bytes ?? t.max_attachment_bytes
      };
    this._storageService.store($hw, JSON.stringify(n), -1, 1);
    try {
      await this._storageService.flushStorage(-1);
    } catch (i) {
      this._logService.warn("[UpdateDiagnosticsConfigMirror] Failed to flush storage", i);
    }
  }
};
pni.ID = "workbench.contrib.updateDiagnosticsConfigMirror", pni = re([C(0, zr), C(1, _n), C(2, Gn)], pni), ls(pni.ID, pni, ds.BlockStartup), I(), we(), Xn(), Vn(), I();
var yqm = "cursor_update_supervisor",
  Hhw = "cursor.updateSupervisor.enabled",
  Sqm = "cursor_update_shipit_cache_reset_kill_switch",
  Whw = "cursor.updateSupervisor.shipItCacheResetKilled";
ms(), Ks();
var mni = class extends Ee {
  constructor(e, t, n) {
    super(), this.experimentService = e, this.storageService = t, this.logService = n, this.scheduleSync("initial"), this._register(this.experimentService.onDidChangeGates(i => {
      (!i.changedGates || i.changedGates.has(yqm) || i.changedGates.has(Sqm)) && this.scheduleSync("gate-change");
    }));
  }
  scheduleSync(e) {
    this.pendingSync = (this.pendingSync ?? Promise.resolve()).then(() => this.sync(e)).catch(t => this.logService.warn("[UpdateSupervisorGateMirror] Sync failed", t));
  }
  async sync(e) {
    const t = this.experimentService.checkFeatureGate(yqm, {
        disableExposureLog: !0
      }),
      n = this.experimentService.checkFeatureGate(Sqm, {
        disableExposureLog: !0
      });
    this.storageService.store(Hhw, t, -1, 1), this.storageService.store(Whw, n, -1, 1), this.logService.info(`[UpdateSupervisorGateMirror] Mirrored gates (reason=${e}, enabled=${t}, shipItCacheResetKilled=${n})`);
    try {
      await this.storageService.flushStorage(-1);
    } catch (i) {
      this.logService.warn("[UpdateSupervisorGateMirror] Failed to flush storage", i);
    }
  }
};
mni.ID = "workbench.contrib.updateSupervisorGateMirror", mni = re([C(0, zr), C(1, _n), C(2, Gn)], mni), ls(mni.ID, mni, ds.Eventually), I(), we(), Xn(), pr(), I();
var Ghw = "cursor_auth_token_encryption_at_rest",
  jhw = "cursor.storage.authTokenEncryptionAtRest";
I();
var Vhw = "sqlite_incremental_auto_vacuum_on_close",
  qhw = "cursor.storage.sqliteIncrementalAutoVacuumOnClose";
I();
var zhw = "disable_sqlite_storage_backup",
  Khw = "cursor.storage.disableSqliteStorageBackup";
Vn(), ms(), Ks();
var kqm = [{
    gate: zhw,
    storageKey: Khw
  }, {
    gate: Vhw,
    storageKey: qhw
  }, {
    gate: Ghw,
    storageKey: jhw
  }],
  MDr = class extends Ee {
    constructor(e, t, n) {
      super(), this._experimentService = e, this._storageService = t, this._logService = n, this._scheduleSync(), this._register(this._experimentService.onDidChangeGates(i => {
        (!i.changedGates || kqm.some(({
          gate: r
        }) => i.changedGates?.has(r))) && this._scheduleSync();
      }));
    }
    _scheduleSync() {
      this._pendingSync = (this._pendingSync ?? Promise.resolve()).then(() => this._sync()).catch(e => this._logService.warn("[StorageBackupGateMirror] Sync failed", e));
    }
    _sync() {
      for (const {
        gate: e,
        storageKey: t
      } of kqm) {
        const n = this._experimentService.checkFeatureGate(e, {
          disableExposureLog: !1
        });
        this._storageService.store(t, n, -1, 1);
      }
    }
  };
MDr.ID = "workbench.contrib.storageBackupGateMirror", MDr = re([C(0, zr), C(1, _n), C(2, Gn)], MDr), yn.as(Mu.Workbench).registerWorkbenchContribution(MDr, 4), I(), we(), Xn(), pr(), I();
var O6a = "renderer_ping_config",
  Yhw = "cursor.rendererPing.config",
  wqm = "vscode:rendererPing",
  Xhw = "vscode:rendererPong",
  Cqm = "vscode:rendererBlockedAnalytics",
  Zhw = 15e3,
  Qhw = 3e3;
Vn(), ms(), Ks(), Tbe(), ea();
var DDr = class extends Ee {
  constructor(e, t, n, i) {
    super(), this._experimentService = e, this._storageService = t, this._logService = n, this._analyticsService = i;
    const r = () => $h.send(Xhw);
    $h.on(wqm, r), this._register({
      dispose: () => $h.removeListener(wqm, r)
    });
    const s = (o, a) => {
      this._analyticsService.trackEvent("client.renderer_blocked", {
        blocked_ms: a.blockedMs,
        was_suspended: a.wasSuspended,
        report_count: a.reportCount,
        window_count: a.windowCount,
        ping_interval_ms: a.pingIntervalMs,
        block_threshold_ms: a.blockThresholdMs
      });
    };
    $h.on(Cqm, s), this._register({
      dispose: () => $h.removeListener(Cqm, s)
    }), this._scheduleSync(), this._register(this._experimentService.onDidChangeGates(o => {
      (!o.changedConfigs || o.changedConfigs.has(O6a)) && this._scheduleSync();
    }));
  }
  _scheduleSync() {
    this._pendingSync = (this._pendingSync ?? Promise.resolve()).then(() => this._syncConfig()).catch(e => this._logService.warn("[RendererPing] Config sync failed", e));
  }
  async _syncConfig() {
    const e = this._experimentService.getDynamicConfig(O6a, {
        disableExposureLog: !0
      }),
      t = zq[O6a].fallbackValues,
      n = {
        enabled: e.enabled ?? t.enabled,
        pingIntervalMs: e.ping_interval_ms ?? t.ping_interval_ms,
        blockThresholdMs: e.block_threshold_ms ?? t.block_threshold_ms,
        collectStackTraces: e.collect_stack_traces ?? t.collect_stack_traces
      },
      i = e.report_rpc_drain ?? t.report_rpc_drain ?? !1,
      r = Number.isFinite(n.blockThresholdMs) && n.blockThresholdMs > 0 ? Math.max(n.blockThresholdMs, Qhw) : Zhw;
    G9S(i ? r : 0), this._storageService.store(Yhw, JSON.stringify(n), -1, 1);
    try {
      await this._storageService.flushStorage(-1);
    } catch (s) {
      this._logService.warn("[RendererPing] Failed to flush storage", s);
    }
  }
};
DDr.ID = "workbench.contrib.rendererPing", DDr = re([C(0, zr), C(1, _n), C(2, Gn), C(3, Yo)], DDr), yn.as(Mu.Workbench).registerWorkbenchContribution(DDr, 4), I(), we(), Xn(), pr(), I();
var F6a = "main_watcher_stall_probe_config",
  Jhw = "cursor.mainWatcherStallProbe.config";
Vn(), ms(), Ks(), Tbe();
var PDr = class extends Ee {
  constructor(e, t, n) {
    super(), this._experimentService = e, this._storageService = t, this._logService = n, this._scheduleSync(), this._register(this._experimentService.onDidChangeGates(i => {
      (!i.changedConfigs || i.changedConfigs.has(F6a)) && this._scheduleSync();
    }));
  }
  _scheduleSync() {
    this._pendingSync = (this._pendingSync ?? Promise.resolve()).then(() => this._syncConfig()).catch(e => this._logService.warn("[MainWatcherStallProbe] Config sync failed", e));
  }
  async _syncConfig() {
    const e = this._experimentService.getDynamicConfig(F6a, {
        disableExposureLog: !0
      }),
      t = zq[F6a].fallbackValues,
      n = {
        enabled: e.enabled ?? t.enabled,
        flushThresholdMs: e.flush_threshold_ms ?? t.flush_threshold_ms,
        anchorIntervalMs: e.anchor_interval_ms ?? t.anchor_interval_ms,
        anchorLagMs: e.anchor_lag_ms ?? t.anchor_lag_ms,
        cooldownMs: e.cooldown_ms ?? t.cooldown_ms,
        sessionCap: e.session_cap ?? t.session_cap
      };
    this._storageService.store(Jhw, JSON.stringify(n), -1, 1);
    try {
      await this._storageService.flushStorage(-1);
    } catch (i) {
      this._logService.warn("[MainWatcherStallProbe] Failed to flush storage", i);
    }
  }
};
PDr.ID = "workbench.contrib.mainWatcherStallProbeConfig", PDr = re([C(0, zr), C(1, _n), C(2, Gn)], PDr), yn.as(Mu.Workbench).registerWorkbenchContribution(PDr, 4), I(), we(), Tbe(), Lk(), ms(), Ks();