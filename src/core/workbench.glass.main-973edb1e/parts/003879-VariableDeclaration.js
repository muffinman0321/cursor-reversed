var Nq = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k) {
    super(), this._commandService = t, this._logService = e, this._dialogService = n, this._quickInputService = i, this._tracingService = r, this._clientLoggerService = s, this._progressService = o, this._workspaceContextService = a, this._notificationService = l, this._aiServerConfigService = c, this._cursorAuthService = u, this._metricsService = d, this._experimentService = h, this._extensionManagementService = p, this._extensionEnablementService = f, this._environmentService = g, this._cursorProclistService = _, this._processMainService = b, this._hostService = y, this._userActivityService = S, this._configurationService = k, this._monitorIntervalHandle = void 0, this._highSinceMs = void 0, this._consecutiveHighReadings = 0, this._recentReadings = [], this._lastPromptTimeMs = 0, this._promptsDismissedThisSession = !1, this._isCheckingOrCapturing = !1, this._hasLoggedGateExposure = !1, this._activeIntervalSeconds = void 0, this._register(us.registerCommand("cpuMonitor.triggerManualSnapshot", () => {
      this._triggerManualSnapshot();
    })), this._register(this._aiServerConfigService.onDidRefreshServerConfig(() => {
      this._startStopMonitoring();
    })), this._register(this._cursorAuthService.onDidPotentiallyChangePrivacyMode(() => {
      this._startStopMonitoring();
    })), this._register(this._experimentService.onDidChangeGates(w => {
      const T = !w.changedGates || w.changedGates.has("cpu_monitor_process_snapshot"),
        I = !w.changedConfigs || w.changedConfigs.has("cpu_monitor_config");
      (T || I) && this._startStopMonitoring();
    })), this._register(this._configurationService.onDidChangeConfiguration(w => {
      w.affectsConfiguration(yfu) && this._startStopMonitoring();
    })), Ut.vscodeWindowId === 1 ? this._startStopMonitoring() : this._logService.trace("[CpuMonitor] Not starting monitor: mainWindow ID is not 1.");
  }
  _isDevUser() {
    return this._aiServerConfigService.cachedServerConfig?.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1;
  }
  _isUserActiveInWindow() {
    return this._hostService.hasFocus && this._userActivityService.isActive;
  }
  _isMonitoringEligible() {
    return !(Ut.vscodeWindowId !== 1 || this._cursorAuthService.privacyMode() || !this._isDevUser() || !this._environmentService.isBuilt || this._configurationService.getValue(yfu) === !1);
  }
  _stopMonitoring() {
    this._monitorIntervalHandle !== void 0 && (Ut.clearInterval(this._monitorIntervalHandle), this._monitorIntervalHandle = void 0), this._activeIntervalSeconds = void 0, this._highSinceMs = void 0, this._consecutiveHighReadings = 0;
  }
  _startStopMonitoring() {
    if (!(this._isMonitoringEligible() && this._isGateEnabled())) {
      this._logService.trace("[CpuMonitor] Not monitoring: eligibility conditions not met."), this._stopMonitoring();
      return;
    }
    const e = this._getMonitorConfig();
    this._monitorIntervalHandle !== void 0 && this._activeIntervalSeconds === e.checkIntervalSeconds || (this._stopMonitoring(), this._logService.debug(`[CpuMonitor] Starting monitoring: total>=${e.totalCpuPercent}% or process>=${e.processCpuPercent}% sustained for ${e.sustainedSeconds}s, interval ${e.checkIntervalSeconds}s.`), this._activeIntervalSeconds = e.checkIntervalSeconds, this._monitorIntervalHandle = Ut.setInterval(() => {
      this._checkCpuUsage();
    }, e.checkIntervalSeconds * 1e3), this._checkCpuUsage());
  }
  _isGateEnabled() {
    const t = this._experimentService.checkFeatureGate("cpu_monitor_process_snapshot", {
      disableExposureLog: this._hasLoggedGateExposure
    });
    return this._experimentService.isInitialized() && (this._hasLoggedGateExposure = !0), t;
  }
  _getMonitorConfig() {
    const t = {
        disableExposureLog: !0
      },
      e = this._experimentService.getDynamicConfigParam("cpu_monitor_config", "total_cpu_percent", t),
      n = this._experimentService.getDynamicConfigParam("cpu_monitor_config", "process_cpu_percent", t),
      i = this._experimentService.getDynamicConfigParam("cpu_monitor_config", "sustained_seconds", t),
      r = this._experimentService.getDynamicConfigParam("cpu_monitor_config", "check_interval_seconds", t),
      s = this._experimentService.getDynamicConfigParam("cpu_monitor_config", "cooldown_seconds", t),
      o = this._experimentService.getDynamicConfigParam("cpu_monitor_config", "include_system_processes", t);
    return {
      totalCpuPercent: typeof e == "number" && e > 0 ? e : Nq.DEFAULT_TOTAL_CPU_PERCENT,
      processCpuPercent: typeof n == "number" && n > 0 ? n : Nq.DEFAULT_PROCESS_CPU_PERCENT,
      sustainedSeconds: typeof i == "number" && i > 0 ? i : Nq.DEFAULT_SUSTAINED_SECONDS,
      checkIntervalSeconds: typeof r == "number" && r >= 5 ? r : Nq.DEFAULT_CHECK_INTERVAL_SECONDS,
      cooldownSeconds: typeof s == "number" && s > 0 ? s : Nq.DEFAULT_COOLDOWN_SECONDS,
      includeSystemProcesses: typeof o == "boolean" ? o : Nq.DEFAULT_INCLUDE_SYSTEM_PROCESSES
    };
  }
  _recordReading(t) {
    this._recentReadings.push(t), this._recentReadings.length > Nq.MAX_RECENT_READINGS && this._recentReadings.shift();
  }
  async _checkCpuUsage() {
    if (this._isCheckingOrCapturing) {
      this._logService.trace("[CpuMonitor] Skipping check, previous check/capture still in progress.");
      return;
    }
    this._isCheckingOrCapturing = !0;
    try {
      const t = await this._takeLabeledProcessTreeSnapshot();
      if (!t) {
        this._logService.trace("[CpuMonitor] No process tree snapshot available; skipping check."), this._highSinceMs = void 0, this._consecutiveHighReadings = 0;
        return;
      }
      const {
          snapshot: e
        } = t,
        n = {
          timestampMs: e.timestampMs,
          totalCpuPct: e.totalCpuPct,
          maxProcessCpuPct: e.maxProcessCpuPct,
          cpuCount: e.cpuCount,
          webviewGuests: t.webviewGuests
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
      if (this._highSinceMs === void 0 && (this._highSinceMs = s), this._consecutiveHighReadings++, !(this._consecutiveHighReadings >= Nq.MIN_CONSECUTIVE_HIGH_READINGS && s - this._highSinceMs >= i.sustainedSeconds * 1e3) || this._promptsDismissedThisSession || s - this._lastPromptTimeMs < i.cooldownSeconds * 1e3) return;
      if (!this._isMonitoringEligible() || !this._isGateEnabled()) {
        this._logService.info("[CpuMonitor] Eligibility changed during check; skipping snapshot prompt."), this._highSinceMs = void 0, this._consecutiveHighReadings = 0;
        return;
      }
      if (!this._isUserActiveInWindow()) {
        this._logService.trace("[CpuMonitor] Sustained high CPU but the user is not active in the window; deferring prompt.");
        return;
      }
      this._lastPromptTimeMs = s, this._logService.info(`[CpuMonitor] Sustained high CPU detected: total ${n.totalCpuPct.toFixed(0)}%, max process ${n.maxProcessCpuPct.toFixed(0)}% (of ${n.cpuCount} cores)${n.webviewGuests ? `, webview guests ${n.webviewGuests.cpuPct.toFixed(0)}% across ${n.webviewGuests.processCount} renderer(s)` : ""}.`), i2("renderer.cpuMonitor.trigger", {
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
  async _showSnapshotPrompt(t, e, n) {
    const i = t.webviewGuests && t.webviewGuests.processCount > 0 ? `
- Browser webviews: ${t.webviewGuests.cpuPct.toFixed(0)}% across ${t.webviewGuests.processCount} renderer(s)` : "",
      r = `[DEV ONLY] Cursor has been using a lot of CPU for a while. Help the client team by capturing a process snapshot (per-process CPU and memory). This does not include file contents.

CPU usage (of ${t.cpuCount} cores):
- All Cursor processes: ${t.totalCpuPct.toFixed(0)}% (threshold: ${e.totalCpuPercent}%)
- Busiest process: ${t.maxProcessCpuPct.toFixed(0)}% (threshold: ${e.processCpuPercent}%)${i}
`,
      s = await this._dialogService.confirm({
        type: Wa.Warning,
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
      await this._captureAndUploadSnapshot(t, "sustained", a || "[None provided]", n);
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
  async _collectProcessSnapshotData(t) {
    let e = null;
    try {
      e = await this._takeLabeledProcessTreeSnapshot();
    } catch (i) {
      this._logService.warn("[CpuMonitor] Failed to take process tree snapshot for capture:", i);
    }
    let n;
    if (t.includeSystemProcesses) try {
      n = await this._cursorProclistService.getSystemProcessList(Nq.MAX_SYSTEM_PROCESSES);
    } catch (i) {
      this._logService.warn("[CpuMonitor] Failed to list system processes for capture:", i);
    }
    return {
      capturedAtMs: Date.now(),
      systemProcessesCpuMode: La ? "perf-counter-instantaneous" : vr ? "recent-decaying-average" : n_ ? "process-lifetime-average" : "unknown",
      recentReadings: [...this._recentReadings],
      cursorProcessTree: e?.snapshot ?? null,
      webviewGuests: e?.webviewGuests,
      systemProcesses: n
    };
  }
  async _takeLabeledProcessTreeSnapshot() {
    const t = await this._cursorProclistService.getCpuProcessTreeSnapshot();
    if (!t) return null;
    try {
      const e = await this._processMainService.getRendererProcessInventory();
      return {
        snapshot: t,
        webviewGuests: TVx(t.rootProcess, e.roles)
      };
    } catch (e) {
      return this._logService.trace("[CpuMonitor] Renderer process inventory unavailable; tree left unlabeled:", e), {
        snapshot: t,
        webviewGuests: void 0
      };
    }
  }
  async _buildProcessSnapshotJson({
    trigger: t,
    description: e,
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
      trigger: t,
      description: e,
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
    trigger: t,
    description: e,
    eagerSnapshot: n
  }) {
    const i = YF.pid,
      r = this._getMonitorConfig();
    return this._progressService.withProgress({
      location: 15,
      title: "Capturing process snapshot...",
      cancellable: !1
    }, async () => {
      const s = await this._buildProcessSnapshotJson({
          trigger: t,
          description: e,
          config: r,
          eagerSnapshot: n
        }),
        o = Kzi(this._experimentService),
        a = await GUc(this._extensionManagementService, this._extensionEnablementService),
        l = {
          uploadUrl: "",
          workspaceId: this._workspaceContextService.getWorkspace().id,
          description: e,
          isGlassRenderer: this._environmentService.isGlass,
          captureNewHeapSnapshot: !1,
          excludeUserDirectory: !0,
          includeProcessDiagnostics: !0,
          processSnapshotData: s,
          featureGatesData: o,
          extensionsData: a
        };
      return this._logService.info(`[CpuMonitor] Calling captureAndSendDebuggingData for pid ${i}.`), this._tracingService.captureAndSendDebuggingData(i, l);
    });
  }
  async _uploadSavedSnapshot({
    savedFilePath: t,
    reading: e,
    level: n,
    description: i
  }) {
    try {
      const r = await this._clientLoggerService.getDebuggingDataUploadUrl();
      if (r.url === "") {
        this._logService.warn("[CpuMonitor] Could not get upload URL for snapshot upload."), this._showRevealNotification({
          savedFilePath: t,
          severity: Wa.Warning,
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
          localFilePath: t,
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
          i2("renderer.cpuMonitor.upload", {
            level: n,
            status: "success",
            "cursor.cpumonitor.url": "http://go/debugdata" + o,
            "cursor.cpumonitor.description": i,
            "cursor.cpumonitor.totalCpuPct": e ? e.totalCpuPct.toFixed(0) : ""
          }), this._showRevealNotification({
            savedFilePath: t,
            severity: Wa.Info,
            message: "Process snapshot uploaded successfully. Thank you!"
          });
        } else this._logService.warn("[CpuMonitor] Failed to upload process snapshot."), this._metricsService.gauge({
          stat: "renderer.cpuMonitor.uploadFailure",
          value: 1,
          scope: "window"
        }), i2("renderer.cpuMonitor.upload", {
          level: n,
          status: "error",
          reason: "upload_failed",
          "cursor.cpumonitor.totalCpuPct": e ? e.totalCpuPct.toFixed(0) : ""
        }), this._showRevealNotification({
          savedFilePath: t,
          severity: Wa.Warning,
          message: "Process snapshot upload failed. The snapshot is still saved on disk."
        });
      });
    } catch (r) {
      this._logService.error("[CpuMonitor] Error uploading process snapshot:", r), this._metricsService.gauge({
        stat: "renderer.cpuMonitor.uploadFailure",
        value: 1,
        scope: "window"
      }), i2("renderer.cpuMonitor.upload", {
        level: n,
        status: "error",
        reason: "upload_exception",
        "cursor.cpumonitor.description": i,
        "cursor.cpumonitor.totalCpuPct": e ? e.totalCpuPct.toFixed(0) : ""
      }), this._showRevealNotification({
        savedFilePath: t,
        severity: Wa.Warning,
        message: `Process snapshot upload failed: ${r instanceof Error ? r.message : String(r)}. The snapshot is still saved on disk.`
      });
    }
  }
  _showRevealNotification({
    savedFilePath: t,
    severity: e = Wa.Info,
    message: n = "Process snapshot saved to disk."
  }) {
    this._notificationService.prompt(e, n, [{
      label: "Reveal in File Explorer",
      run: () => {
        this._commandService.executeCommand("revealFileInOS", st.file(t));
      }
    }]);
  }
  async _captureAndUploadSnapshot(t, e, n, i) {
    this._logService.info(`[CpuMonitor] Snapshot confirmed at ${e} level. Proceeding with capture attempt.`);
    try {
      const r = await this._captureSnapshotToDisk({
        trigger: e,
        description: n,
        eagerSnapshot: i
      });
      if (!r) {
        this._logService.warn("[CpuMonitor] captureAndSendDebuggingData returned no file path.");
        return;
      }
      this._logService.info(`[CpuMonitor] Process snapshot saved locally at ${r}.`), i2("renderer.cpuMonitor.upload", {
        level: e,
        status: "saved_locally",
        "cursor.cpumonitor.description": n,
        "cursor.cpumonitor.totalCpuPct": t ? t.totalCpuPct.toFixed(0) : ""
      }), await this._uploadSavedSnapshot({
        savedFilePath: r,
        reading: t,
        level: e,
        description: n
      });
    } catch (r) {
      this._logService.error("[CpuMonitor] Error during snapshot capture:", r), this._notificationService.error(`An error occurred while capturing the process snapshot: ${r instanceof Error ? r.message : String(r)}`), this._metricsService.gauge({
        stat: "renderer.cpuMonitor.uploadFailure",
        value: 1,
        scope: "window"
      }), i2("renderer.cpuMonitor.upload", {
        level: e,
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
      const t = this._recentReadings.length > 0 ? this._recentReadings[this._recentReadings.length - 1] : void 0;
      await this._captureAndUploadSnapshot(t, "manual", "[Manual snapshot]");
    } finally {
      this._isCheckingOrCapturing = !1;
    }
  }
  dispose() {
    this._stopMonitoring(), super.dispose();
  }
};
Nq.DEFAULT_TOTAL_CPU_PERCENT = 250, Nq.DEFAULT_PROCESS_CPU_PERCENT = 95, Nq.DEFAULT_SUSTAINED_SECONDS = 60, Nq.DEFAULT_CHECK_INTERVAL_SECONDS = 15, Nq.DEFAULT_COOLDOWN_SECONDS = 1800, Nq.DEFAULT_INCLUDE_SYSTEM_PROCESSES = !0, Nq.MIN_CONSECUTIVE_HIGH_READINGS = 3, Nq.MAX_RECENT_READINGS = 20, Nq.MAX_SYSTEM_PROCESSES = 100, Nq = Ae([F(0, sr), F(1, Ni), F(2, ud), F(3, Pl), F(4, O1e), F(5, kjn), F(6, HS), F(7, kr), F(8, $r), F(9, Fy), F(10, ts), F(11, Mh), F(12, Pr), F(13, hL), F(14, mU), F(15, wb), F(16, rJi), F(17, _Ne), F(18, Ec), F(19, gUn), F(20, fi)], Nq), Ui.as(gf.Workbench).registerWorkbenchContribution(Nq, 4);
var IVx = Ui.as(_p.Configuration);
IVx.registerConfiguration({
  ...hAi,
  properties: {
    [yfu]: {
      type: "boolean",
      default: !0,
      scope: 1,
      description: D(5304, null),
      included: vw,
      tags: ["experimental"]
    }
  }
}), E(), Ns(), Ve(), Xi(), To(), sa(), Ss(), rp(), bs(), _J(), E();
var Doy = 1024,
  yro = {
    guestCount: "renderer.webviewInventory.guestCount",
    workingSet: "renderer.webviewInventory.workingSet",
    processCount: "renderer.webviewInventory.processCount",
    cpuPct: "renderer.webviewInventory.cpuPct"
  };
function xVx(t) {
  const e = [{
      stat: yro.guestCount,
      value: t.guestCount
    }, {
      stat: yro.workingSet,
      value: t.workingSetKb / Doy
    }, {
      stat: yro.processCount,
      value: t.processCount
    }],
    n = t.guestCount === 0 ? 0 : t.cpuPercent;
  return n !== void 0 && e.push({
    stat: yro.cpuPct,
    value: n
  }), e;
}
function AVx(t, e) {
  const n = {
    trigger: e,
    guestCount: t.guestCount,
    pageGuestCount: t.pageGuestCount,
    devtoolsGuestCount: t.devtoolsGuestCount,
    blankGuestCount: t.blankGuestCount,
    processCount: t.processCount,
    workingSetMB: t.workingSetKb / Doy
  };
  return t.cpuPercent === void 0 ? n : {
    ...n,
    cpuPercent: t.cpuPercent
  };
}
var RVx = class {
    observe(t, e) {
      const n = xVx(t),
        i = this._triggerFor(t.guestCount, e);
      return this._lastGuestCount = t.guestCount, i === void 0 ? {
        gauges: n,
        sample: void 0
      } : (this._lastSampleAtMs = e.nowMs, {
        gauges: n,
        sample: AVx(t, i)
      });
    }
    _triggerFor(t, {
      nowMs: e,
      sampleIntervalMs: n
    }) {
      const i = this._lastGuestCount ?? 0;
      if (i === 0 && t > 0) return "guests_appeared";
      if (i > 0 && t === 0) return "guests_gone";
      if (t > 0 && this._lastSampleAtMs !== void 0 && e - this._lastSampleAtMs >= n) return "interval";
    }
  },
  PVx = 10,
  MVx = 1,
  Sfu = class extends at {
    constructor(t, e, n, i, r, s) {
      super(), this._processMainService = t, this._metricsService = e, this._analyticsService = n, this._experimentService = i, this._logService = r, this._tickInFlight = !1, this._register(s.register("rendererProcessInventory", () => this._processMainService.getRendererProcessInventory())), this._register(this._experimentService.onDidChangeGates(o => {
        (!o.changedConfigs || o.changedConfigs.has("webview_inventory_config")) && this._startStopMonitoring();
      })), this._startStopMonitoring();
    }
    _readConfig() {
      const t = {
        disableExposureLog: !0
      };
      return {
        enabled: this._experimentService.getDynamicConfigParam("webview_inventory_config", "enabled", t),
        metricsIntervalSeconds: Math.max(PVx, this._experimentService.getDynamicConfigParam("webview_inventory_config", "metrics_interval_seconds", t)),
        sampleIntervalMinutes: Math.max(MVx, this._experimentService.getDynamicConfigParam("webview_inventory_config", "sample_interval_minutes", t))
      };
    }
    _startStopMonitoring() {
      if (!this._isFirstWindow()) {
        this._stopMonitoring();
        return;
      }
      const t = this._readConfig();
      if (!t.enabled) {
        this._stopMonitoring();
        return;
      }
      if (this._timerHandle !== void 0 && this._activeConfig?.metricsIntervalSeconds === t.metricsIntervalSeconds) {
        this._activeConfig = t;
        return;
      }
      this._timerHandle !== void 0 && Ut.clearInterval(this._timerHandle), this._activeConfig = t, this._sampler ??= new RVx(), this._logService.debug(`[WebviewInventory] Gauging webview guests every ${t.metricsIntervalSeconds}s, sampling every ${t.sampleIntervalMinutes}m.`), this._timerHandle = Ut.setInterval(() => {
        this._tick();
      }, t.metricsIntervalSeconds * 1e3), this._tick();
    }
    _stopMonitoring() {
      this._timerHandle !== void 0 && (Ut.clearInterval(this._timerHandle), this._timerHandle = void 0), this._activeConfig = void 0, this._sampler = void 0;
    }
    _isFirstWindow() {
      return Ut.vscodeWindowId === 1;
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
          const t = await this._processMainService.getRendererProcessInventory(),
            e = this._activeConfig,
            n = this._sampler;
          if (this._store.isDisposed || e === void 0 || n === void 0) return;
          const {
            gauges: i,
            sample: r
          } = n.observe(t.webviewGuests, {
            nowMs: this._now(),
            sampleIntervalMs: e.sampleIntervalMinutes * 6e4
          });
          for (const s of i) this._metricsService.gauge({
            stat: s.stat,
            value: s.value
          });
          r !== void 0 && this._analyticsService.trackEvent("client.webview_inventory_sample", r);
        } catch (t) {
          this._logService.trace("[WebviewInventory] Renderer process inventory unavailable:", t);
        } finally {
          this._tickInFlight = !1;
        }
      }
    }
    dispose() {
      this._stopMonitoring(), super.dispose();
    }
  };
Sfu = Ae([F(0, _Ne), F(1, Mh), F(2, Zr), F(3, Pr), F(4, Ni), F(5, KB)], Sfu), Ui.as(gf.Workbench).registerWorkbenchContribution(Sfu, 4), E(), Ve(), To(), Xi(), er(), E(), kt();
var DVx = "cursor.shutdownHangWatchdog.darwinSigkillEnabled",
  NVx = "cursor.shutdownHangWatchdog.config",
  Noy = "shutdown_hang_watchdog_darwin_sigkill",
  Loy = "shutdown_hang_watchdog_config",
  Rd2 = Qn("shutdownHangWatchdogService");
sa(), bs();
var Sro = class extends at {
  constructor(t, e, n) {
    super(), this._experimentService = t, this._storageService = e, this._logService = n, this._scheduleSync(), this._register(this._experimentService.onDidChangeGates(i => {
      const r = !i.changedGates || i.changedGates.has(Noy),
        s = !i.changedConfigs || i.changedConfigs.has(Loy);
      (r || s) && this._scheduleSync();
    }));
  }
  _scheduleSync() {
    this._pendingSync = (this._pendingSync ?? Promise.resolve()).then(() => this._sync()).catch(t => this._logService.warn("[ShutdownHangWatchdogGateMirror] Sync failed", t));
  }
  async _sync() {
    const t = this._experimentService.checkFeatureGate(Noy, {
        disableExposureLog: !1
      }),
      e = this._experimentService.getDynamicConfig(Loy, {
        disableExposureLog: !1
      }),
      n = {
        perJoinerWarnMs: e.per_joiner_warn_ms,
        fireOnWillShutdownTotalMs: e.fire_on_will_shutdown_total_ms,
        processExitTotalMs: e.process_exit_total_ms
      };
    this._storageService.store(DVx, t, -1, 1), this._storageService.store(NVx, JSON.stringify(n), -1, 1);
    try {
      await this._storageService.flushStorage(-1);
    } catch (i) {
      this._logService.warn("[ShutdownHangWatchdogGateMirror] Failed to flush storage", i);
    }
  }
};
Sro.ID = "workbench.contrib.shutdownHangWatchdogGateMirror", Sro = Ae([F(0, Pr), F(1, yi), F(2, Ni)], Sro), Ui.as(gf.Workbench).registerWorkbenchContribution(Sro, 4), E(), Ve(), Hse(), Xi(), er(), E();
var LVx = "cursor.updateDiagnostics.config",
  kfu = "update_diagnostics";
sa(), bs();
var Ptr = class extends at {
  constructor(t, e, n) {
    super(), this._experimentService = t, this._storageService = e, this._logService = n, this._scheduleSync(), this._register(this._experimentService.onDidChangeGates(i => {
      (!i.changedConfigs || i.changedConfigs.has(kfu)) && this._scheduleSync();
    }));
  }
  _scheduleSync() {
    this._pendingSync = (this._pendingSync ?? Promise.resolve()).then(() => this._sync()).catch(t => this._logService.warn("[UpdateDiagnosticsConfigMirror] Sync failed", t));
  }
  async _sync() {
    const t = this._experimentService.getDynamicConfig(kfu, {
        disableExposureLog: !0
      }),
      e = Ate[kfu].fallbackValues,
      n = {
        enabled: t.enabled ?? e.enabled,
        restartTimeThresholdSeconds: t.restart_time_threshold_seconds ?? e.restart_time_threshold_seconds,
        attachShipItLog: t.attach_ship_it_log ?? e.attach_ship_it_log,
        maxAttachmentBytes: t.max_attachment_bytes ?? e.max_attachment_bytes
      };
    this._storageService.store(LVx, JSON.stringify(n), -1, 1);
    try {
      await this._storageService.flushStorage(-1);
    } catch (i) {
      this._logService.warn("[UpdateDiagnosticsConfigMirror] Failed to flush storage", i);
    }
  }
};
Ptr.ID = "workbench.contrib.updateDiagnosticsConfigMirror", Ptr = Ae([F(0, Pr), F(1, yi), F(2, Ni)], Ptr), Wo(Ptr.ID, Ptr, Ho.BlockStartup), E(), Ve(), Xi(), er(), E();
var Ooy = "cursor_update_supervisor",
  OVx = "cursor.updateSupervisor.enabled",
  Foy = "cursor_update_shipit_cache_reset_kill_switch",
  FVx = "cursor.updateSupervisor.shipItCacheResetKilled";
sa(), bs();
var Mtr = class extends at {
  constructor(t, e, n) {
    super(), this.experimentService = t, this.storageService = e, this.logService = n, this.scheduleSync("initial"), this._register(this.experimentService.onDidChangeGates(i => {
      (!i.changedGates || i.changedGates.has(Ooy) || i.changedGates.has(Foy)) && this.scheduleSync("gate-change");
    }));
  }
  scheduleSync(t) {
    this.pendingSync = (this.pendingSync ?? Promise.resolve()).then(() => this.sync(t)).catch(e => this.logService.warn("[UpdateSupervisorGateMirror] Sync failed", e));
  }
  async sync(t) {
    const e = this.experimentService.checkFeatureGate(Ooy, {
        disableExposureLog: !0
      }),
      n = this.experimentService.checkFeatureGate(Foy, {
        disableExposureLog: !0
      });
    this.storageService.store(OVx, e, -1, 1), this.storageService.store(FVx, n, -1, 1), this.logService.info(`[UpdateSupervisorGateMirror] Mirrored gates (reason=${t}, enabled=${e}, shipItCacheResetKilled=${n})`);
    try {
      await this.storageService.flushStorage(-1);
    } catch (i) {
      this.logService.warn("[UpdateSupervisorGateMirror] Failed to flush storage", i);
    }
  }
};
Mtr.ID = "workbench.contrib.updateSupervisorGateMirror", Mtr = Ae([F(0, Pr), F(1, yi), F(2, Ni)], Mtr), Wo(Mtr.ID, Mtr, Ho.Eventually), E(), Ve(), Xi(), To(), E();
var BVx = "cursor_auth_token_encryption_at_rest",
  UVx = "cursor.storage.authTokenEncryptionAtRest";
E();
var jVx = "sqlite_incremental_auto_vacuum_on_close",
  $Vx = "cursor.storage.sqliteIncrementalAutoVacuumOnClose";
E();
var HVx = "disable_sqlite_storage_backup",
  WVx = "cursor.storage.disableSqliteStorageBackup";
er(), sa(), bs();
var Boy = [{
    gate: HVx,
    storageKey: WVx
  }, {
    gate: jVx,
    storageKey: $Vx
  }, {
    gate: BVx,
    storageKey: UVx
  }],
  kro = class extends at {
    constructor(t, e, n) {
      super(), this._experimentService = t, this._storageService = e, this._logService = n, this._scheduleSync(), this._register(this._experimentService.onDidChangeGates(i => {
        (!i.changedGates || Boy.some(({
          gate: r
        }) => i.changedGates?.has(r))) && this._scheduleSync();
      }));
    }
    _scheduleSync() {
      this._pendingSync = (this._pendingSync ?? Promise.resolve()).then(() => this._sync()).catch(t => this._logService.warn("[StorageBackupGateMirror] Sync failed", t));
    }
    _sync() {
      for (const {
        gate: t,
        storageKey: e
      } of Boy) {
        const n = this._experimentService.checkFeatureGate(t, {
          disableExposureLog: !1
        });
        this._storageService.store(e, n, -1, 1);
      }
    }
  };
kro.ID = "workbench.contrib.storageBackupGateMirror", kro = Ae([F(0, Pr), F(1, yi), F(2, Ni)], kro), Ui.as(gf.Workbench).registerWorkbenchContribution(kro, 4), E(), Ve(), Xi(), To(), E();
var wfu = "renderer_ping_config",
  GVx = "cursor.rendererPing.config",
  Uoy = "vscode:rendererPing",
  qVx = "vscode:rendererPong",
  joy = "vscode:rendererBlockedAnalytics",
  zVx = 15e3,
  VVx = 3e3;
er(), sa(), bs(), Hse(), Ss();
var wro = class extends at {
  constructor(t, e, n, i) {
    super(), this._experimentService = t, this._storageService = e, this._logService = n, this._analyticsService = i;
    const r = () => Cm.send(qVx);
    Cm.on(Uoy, r), this._register({
      dispose: () => Cm.removeListener(Uoy, r)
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
    Cm.on(joy, s), this._register({
      dispose: () => Cm.removeListener(joy, s)
    }), this._scheduleSync(), this._register(this._experimentService.onDidChangeGates(o => {
      (!o.changedConfigs || o.changedConfigs.has(wfu)) && this._scheduleSync();
    }));
  }
  _scheduleSync() {
    this._pendingSync = (this._pendingSync ?? Promise.resolve()).then(() => this._syncConfig()).catch(t => this._logService.warn("[RendererPing] Config sync failed", t));
  }
  async _syncConfig() {
    const t = this._experimentService.getDynamicConfig(wfu, {
        disableExposureLog: !0
      }),
      e = Ate[wfu].fallbackValues,
      n = {
        enabled: t.enabled ?? e.enabled,
        pingIntervalMs: t.ping_interval_ms ?? e.ping_interval_ms,
        blockThresholdMs: t.block_threshold_ms ?? e.block_threshold_ms,
        collectStackTraces: t.collect_stack_traces ?? e.collect_stack_traces
      },
      i = t.report_rpc_drain ?? e.report_rpc_drain ?? !1,
      r = Number.isFinite(n.blockThresholdMs) && n.blockThresholdMs > 0 ? Math.max(n.blockThresholdMs, VVx) : zVx;
    UZE(i ? r : 0), this._storageService.store(GVx, JSON.stringify(n), -1, 1);
    try {
      await this._storageService.flushStorage(-1);
    } catch (s) {
      this._logService.warn("[RendererPing] Failed to flush storage", s);
    }
  }
};
wro.ID = "workbench.contrib.rendererPing", wro = Ae([F(0, Pr), F(1, yi), F(2, Ni), F(3, Zr)], wro), Ui.as(gf.Workbench).registerWorkbenchContribution(wro, 4), E(), Ve(), Xi(), To(), E();
var Cfu = "main_watcher_stall_probe_config",
  KVx = "cursor.mainWatcherStallProbe.config";
er(), sa(), bs(), Hse();
var Cro = class extends at {
  constructor(t, e, n) {
    super(), this._experimentService = t, this._storageService = e, this._logService = n, this._scheduleSync(), this._register(this._experimentService.onDidChangeGates(i => {
      (!i.changedConfigs || i.changedConfigs.has(Cfu)) && this._scheduleSync();
    }));
  }
  _scheduleSync() {
    this._pendingSync = (this._pendingSync ?? Promise.resolve()).then(() => this._syncConfig()).catch(t => this._logService.warn("[MainWatcherStallProbe] Config sync failed", t));
  }
  async _syncConfig() {
    const t = this._experimentService.getDynamicConfig(Cfu, {
        disableExposureLog: !0
      }),
      e = Ate[Cfu].fallbackValues,
      n = {
        enabled: t.enabled ?? e.enabled,
        flushThresholdMs: t.flush_threshold_ms ?? e.flush_threshold_ms,
        anchorIntervalMs: t.anchor_interval_ms ?? e.anchor_interval_ms,
        anchorLagMs: t.anchor_lag_ms ?? e.anchor_lag_ms,
        cooldownMs: t.cooldown_ms ?? e.cooldown_ms,
        sessionCap: t.session_cap ?? e.session_cap
      };
    this._storageService.store(KVx, JSON.stringify(n), -1, 1);
    try {
      await this._storageService.flushStorage(-1);
    } catch (i) {
      this._logService.warn("[MainWatcherStallProbe] Failed to flush storage", i);
    }
  }
};
Cro.ID = "workbench.contrib.mainWatcherStallProbeConfig", Cro = Ae([F(0, Pr), F(1, yi), F(2, Ni)], Cro), Ui.as(gf.Workbench).registerWorkbenchContribution(Cro, 4), E(), Ve(), Hse(), Zw(), sa(), bs();