var Rtr = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S) {
    super(), this._commandService = t, this._logService = e, this._statusbarService = n, this._dialogService = i, this._quickInputService = r, this._tracingService = s, this._clientLoggerService = o, this._progressService = a, this._workspaceContextService = l, this._notificationService = c, this._cursorAuthService = u, this._profilingService = d, this._metricsService = h, this._experimentService = p, this._extensionManagementService = f, this._extensionEnablementService = g, this._environmentService = _, this._analyticsService = b, this._userActivityService = y, this._processMainService = S, this._monitorIntervalHandle = void 0, this._statusEntryAccessor = void 0, this._warningPromptShownThisSession = !1, this._criticalPromptShownThisSession = !1, this._snapshotWarningsDismissedThisSession = !1, this._userToastShownThisSession = !1, this._isCheckingOrSnapshotting = !1, this._sentryReported = {
      warning: !1,
      critical: !1
    }, this._emergencyProfileInProgress = !1, this._lastEmergencyProfileTime = 0, this._register(us.registerCommand("memoryMonitor.triggerManualSnapshot", () => {
      this._triggerManualSnapshot();
    })), this._register(this._cursorAuthService.onDidPotentiallyChangePrivacyMode(() => {
      this._startStopMonitoring();
    })), Ut.vscodeWindowId === 1 ? (this._liveHeapSampler = this._register(new SVx(() => this._getHeapStatistics().usedHeapSize * fZe)), this._startStopMonitoring(), this._cursorAuthService.privacyMode() || this._uploadOrphanedEmergencyProfiles()) : this._logService.trace("[MemoryMonitor] Not starting monitor: mainWindow ID is not 1 (this is unexpected).");
  }
  _getMemoryMonitorConfig(t) {
    return this._experimentService.getDynamicConfig("memory_monitor_config", t);
  }
  _stopMonitoring() {
    this._monitorIntervalHandle !== void 0 && (Ut.clearInterval(this._monitorIntervalHandle), this._monitorIntervalHandle = void 0), this._statusEntryAccessor && (this._statusEntryAccessor.dispose(), this._statusEntryAccessor = void 0);
  }
  _startStopMonitoring() {
    if (this._stopMonitoring(), this._cursorAuthService.privacyMode()) {
      this._logService.trace("[MemoryMonitor] Skipping monitor: privacy mode enabled.");
      return;
    }
    const t = this._getMemoryMonitorConfig({
        disableExposureLog: !0
      }),
      e = t.base_threshold_mb + t.critical_offset_mb,
      n = Rtr.DEFAULT_CHECK_INTERVAL_SECONDS;
    this._logService.debug(`[MemoryMonitor] Starting monitoring with thresholds Base=${t.base_threshold_mb}MB, Critical=${e}MB and interval ${n}s.`), this._monitorIntervalHandle = Ut.setInterval(() => {
      this._recordRendererExposure(n), this._checkMemoryUsage();
    }, n * 1e3);
  }
  _recordRendererExposure(t) {
    this._getMemoryMonitorConfig({
      disableExposureLog: !0
    }).emit_heap_usage_metric && (this._metricsService.increment({
      stat: "renderer.memoryMonitor.observedSeconds",
      value: t,
      scope: "window"
    }), this._userActivityService.isActive && this._metricsService.increment({
      stat: "renderer.memoryMonitor.activeSeconds",
      value: t,
      scope: "window"
    }));
  }
  async _getMemoryUsage() {
    try {
      const t = Reflect.get(performance, "memory"),
        e = t === null || typeof t != "object" ? void 0 : Reflect.get(t, "usedJSHeapSize"),
        n = t === null || typeof t != "object" ? void 0 : Reflect.get(t, "jsHeapSizeLimit");
      if (typeof e != "number") return null;
      const r = {
        jsHeapUsedMB: e / (1024 * 1024)
      };
      typeof n == "number" && n > 0 && (r.jsHeapSizeLimitMB = n / (1024 * 1024));
      const s = this._liveHeapSampler?.liveBytes(e);
      s !== void 0 && (r.jsHeapLiveMB = s / (1024 * 1024));
      try {
        const a = (await YF.getProcessMemoryInfo()).residentSet / 1024;
        a > 0 && (r.processRssMB = a);
      } catch {}
      return r;
    } catch (t) {
      return this._logService.error("[MemoryMonitor] Error getting memory usage:", t), null;
    }
  }
  _getHeapStatistics() {
    return YF.getHeapStatistics();
  }
  async _getWebviewThresholdContext() {
    try {
      const {
        webviewGuests: t
      } = await this._processMainService.getRendererProcessInventory();
      return {
        guestCount: t.guestCount,
        workingSetMB: t.workingSetKb / fZe
      };
    } catch (t) {
      this._logService.trace("[MemoryMonitor] Renderer process inventory unavailable:", t);
      return;
    }
  }
  _getHeapUsagePercent() {
    const t = Reflect.get(performance, "memory");
    if (t === null || typeof t != "object") return 0;
    const e = Reflect.get(t, "usedJSHeapSize"),
      n = Reflect.get(t, "jsHeapSizeLimit");
    return typeof e == "number" && typeof n == "number" && n > 0 ? e / n : 0;
  }
  async _checkMemoryUsage() {
    if (this._isCheckingOrSnapshotting) {
      this._logService.trace("[MemoryMonitor] Skipping check, previous check/snapshot still in progress.");
      return;
    }
    this._isCheckingOrSnapshotting = !0;
    try {
      const t = this._getMemoryMonitorConfig({
          disableExposureLog: !0
        }),
        e = t.base_threshold_mb,
        n = e + t.critical_offset_mb,
        i = await this._getMemoryUsage();
      if (!i) {
        this._logService.warn("[MemoryMonitor] Unable to retrieve memory usage (initial check). Stopping monitor."), this._stopMonitoring();
        return;
      }
      const r = i.jsHeapLiveMB ?? i.jsHeapUsedMB,
        s = i.jsHeapLiveMB !== void 0 ? t.user_toast_live_heap_percent : t.user_toast_heap_percent,
        o = r > n,
        a = r > e,
        l = i.jsHeapSizeLimitMB !== void 0 && r > i.jsHeapSizeLimitMB * (s / 100);
      if ((a || l) && this._getMemoryMonitorConfig({
        disableExposureLog: !1
      }), t.show_internal_warning_popup && this._environmentService.isBuilt && !this._snapshotWarningsDismissedThisSession) {
        let u;
        if (o && !this._criticalPromptShownThisSession ? (u = "critical", this._criticalPromptShownThisSession = !0) : a && !o && !this._warningPromptShownThisSession && (u = "warning", this._warningPromptShownThisSession = !0), u) {
          const d = u === "critical" ? n : e;
          (await this._showSnapshotPrompt(i, d, u)) || (this._snapshotWarningsDismissedThisSession = !0, this._logService.info("[MemoryMonitor] User dismissed further snapshot warnings for this session."));
        }
      }
      if (!t.show_internal_warning_popup && t.show_user_toast && !this._userToastShownThisSession && i.jsHeapSizeLimitMB !== void 0) {
        const u = i.jsHeapSizeLimitMB;
        l && (this._userToastShownThisSession = !0, this._logService.info(`[MemoryMonitor] User toast triggered: JS heap ${r.toFixed(0)}MB (${i.jsHeapLiveMB !== void 0 ? "live" : "used"}) exceeds ${s}% of V8 limit (${u.toFixed(0)}MB).`), i2("renderer.memoryMonitor.userToast", {
          status: "shown",
          "cursor.memorymonitor.jsHeapUsedMB": i.jsHeapUsedMB.toFixed(0),
          "cursor.memorymonitor.jsHeapLiveMB": i.jsHeapLiveMB?.toFixed(0),
          "cursor.memorymonitor.heapLimitMB": u.toFixed(0),
          "cursor.memorymonitor.thresholdPercent": String(s)
        }), this._notificationService.prompt(Wa.Warning, `Cursor is using a lot of memory (${i.jsHeapUsedMB.toFixed(0)} MB). We can capture a snapshot for debugging, and attempt to free up some memory in the process.`, [{
          label: "Capture Snapshot",
          run: () => {
            i2("renderer.memoryMonitor.userToast", {
              status: "accepted"
            }), this._captureUserSnapshot(i);
          }
        }], {
          sticky: !0,
          priority: $S.URGENT
        }));
      }
      if (t.show_status_entry) {
        if (a) {
          const u = o ? "CRITICAL" : "WARNING",
            d = o ? n : e,
            h = {
              name: `Memory ${u} Indicator`,
              text: "\u{1F6A8}\u26A0\uFE0F\u{1F6A8}\u26A0\uFE0F\u{1F6A8} HIGH MEMORY USAGE \u{1F6A8}\u26A0\uFE0F\u{1F6A8}\u26A0\uFE0F\u{1F6A8}",
              ariaLabel: `${u} Process Memory Usage (JS: ${i.jsHeapUsedMB.toFixed(2)}MB) exceeds threshold (${d}MB). Consider taking a heap snapshot.`,
              tooltip: `${u} Process Memory Usage (JS: ${i.jsHeapUsedMB.toFixed(2)}MB) exceeds threshold (${d}MB). Consider taking a heap snapshot.`,
              priority: o ? 101 : 100
            };
          this._statusEntryAccessor ? this._statusEntryAccessor.update(h) : this._statusEntryAccessor = this._statusbarService.addEntry(h, "workbench.memoryMonitor.indicator", 0);
        } else this._statusEntryAccessor && (this._statusEntryAccessor.dispose(), this._statusEntryAccessor = void 0);
      } else this._statusEntryAccessor && (this._statusEntryAccessor.dispose(), this._statusEntryAccessor = void 0);
      const c = o ? "critical" : a ? "warning" : void 0;
      if (c && !this._sentryReported[c]) {
        this._sentryReported[c] = !0;
        const u = c === "critical" ? n : e,
          d = await this._getWebviewThresholdContext();
        mv(new Error(`[MemoryMonitor] ${c} memory threshold exceeded`), {
          captureContext: {
            fingerprint: ["memory-monitor", c],
            tags: {
              client_error_type: "memory_monitor_threshold_exceeded"
            },
            extra: {
              level: c,
              jsHeapUsedMB: i.jsHeapUsedMB.toFixed(2),
              jsHeapLiveMB: i.jsHeapLiveMB?.toFixed(2),
              thresholdMB: u,
              processRssMB: i.processRssMB?.toFixed(2),
              webviewGuestCount: d?.guestCount,
              webviewWorkingSetMB: d?.workingSetMB.toFixed(2)
            }
          }
        }), this._analyticsService.trackEvent("client.memory_threshold_exceeded", {
          level: c,
          jsHeapUsedMB: i.jsHeapUsedMB,
          jsHeapLiveMB: i.jsHeapLiveMB,
          thresholdMB: u,
          processRssMB: i.processRssMB,
          webviewGuestCount: d?.guestCount,
          webviewWorkingSetMB: d?.workingSetMB
        });
      }
      t.emit_heap_usage_metric && (this._metricsService.gauge({
        stat: "renderer.memoryMonitor.jsHeapUsage",
        value: i.jsHeapUsedMB,
        scope: "window"
      }), i.processRssMB !== void 0 && this._metricsService.gauge({
        stat: "renderer.memoryMonitor.processRss",
        value: i.processRssMB,
        scope: "window"
      })), t.emergency_profiling_enabled && this._checkEmergencyProfiling(i, t);
    } finally {
      this._isCheckingOrSnapshotting = !1;
    }
  }
  _getEmergencyProfilingConfig(t) {
    return {
      triggerPercent: t.emergency_profiling_trigger_heap_percent / 100,
      duration: t.emergency_profiling_duration_seconds,
      samplingInterval: t.emergency_profiling_sampling_interval_bytes,
      cooldownMs: t.emergency_profiling_cooldown_seconds * 1e3
    };
  }
  _checkEmergencyProfiling(t, e) {
    const n = this._getHeapUsagePercent(),
      i = this._getEmergencyProfilingConfig(e);
    n >= i.triggerPercent && !this._emergencyProfileInProgress && Date.now() - this._lastEmergencyProfileTime > i.cooldownMs && this._triggerEmergencyProfile(t, n, i);
  }
  async _triggerEmergencyProfile(t, e, n) {
    this._emergencyProfileInProgress = !0, this._lastEmergencyProfileTime = Date.now();
    const {
      duration: i,
      samplingInterval: r
    } = n;
    this._logService.info(`[MemoryMonitor] Triggering emergency heap profile: ${t.jsHeapUsedMB.toFixed(0)}MB (${(e * 100).toFixed(1)}% of limit), duration ${i}s, samplingInterval ${r}b`), Pke({
      category: "memory_monitor",
      message: "Emergency heap profile triggered",
      level: "warning",
      data: {
        jsHeapUsedMB: t.jsHeapUsedMB,
        heapUsagePercent: e,
        durationSeconds: i,
        samplingIntervalBytes: r
      }
    }), i2("renderer.memoryMonitor.emergencyProfile.triggered", {
      trigger: "memory_pressure",
      jsHeapUsedMB: t.jsHeapUsedMB.toFixed(0),
      heapUsagePercent: (e * 100).toFixed(1),
      durationSeconds: String(i)
    });
    try {
      const s = this._getHeapStatistics(),
        o = kVx(s),
        a = {
          trigger: "memory_pressure",
          jsHeapUsedMB: t.jsHeapUsedMB,
          heapUsagePercent: e,
          heapStatistics: s,
          heapStatisticsBytes: o,
          featureGates: Kzi(this._experimentService),
          timestamp: Date.now()
        },
        l = await this._profilingService.captureEmergencyProfile({
          processType: "renderer",
          duration: i,
          samplingInterval: r,
          metadata: a
        });
      if (!l) {
        i2("renderer.memoryMonitor.emergencyProfile.captureFailed", {
          trigger: "memory_pressure",
          reason: "null_result"
        });
        return;
      }
      if (i2("renderer.memoryMonitor.emergencyProfile.captured", {
        trigger: "memory_pressure",
        captureId: l.captureId,
        jsHeapUsedMB: t.jsHeapUsedMB.toFixed(0),
        heapUsagePercent: (e * 100).toFixed(1),
        sampleCount: String(l.sampleCount),
        sampledBytes: String(l.sampledBytes),
        usedHeapSizeBytes: String(o.usedHeapSizeBytes),
        heapSizeLimitBytes: String(o.heapSizeLimitBytes)
      }), l.zipPath === void 0) {
        this._logService.warn(`[MemoryMonitor] Emergency profile ${l.captureId} captured zero heap samples and was discarded; nothing to upload.`), i2("renderer.memoryMonitor.emergencyProfile.uploadSkipped", {
          trigger: "memory_pressure",
          captureId: l.captureId,
          reason: "zero_samples"
        });
        return;
      }
      this._logService.info(`[MemoryMonitor] Emergency profile captured: ${l.captureId}, attempting upload...`), this._uploadEmergencyProfile(l.zipPath, l.captureId, "memory_pressure");
    } catch (s) {
      this._logService.error("[MemoryMonitor] Failed to trigger emergency profile:", s), i2("renderer.memoryMonitor.emergencyProfile.captureFailed", {
        trigger: "memory_pressure",
        reason: "exception"
      });
    } finally {
      this._emergencyProfileInProgress = !1;
    }
  }
  async _uploadEmergencyProfile(t, e, n) {
    try {
      const i = await this._clientLoggerService.getDebuggingDataUploadUrl();
      if (i.url === "") {
        this._logService.info("[MemoryMonitor] No upload URL available for emergency profile, will retry on next launch."), i2("renderer.memoryMonitor.emergencyProfile.upload", {
          trigger: n,
          captureId: e,
          status: "no_url"
        });
        return;
      }
      if (!(await this._tracingService.uploadEmergencyProfile(t, i.url))) throw new Error("Emergency profile upload was refused or failed");
      this._logService.info("[MemoryMonitor] Emergency profile uploaded successfully.");
      let r = "";
      try {
        r = new URL(i.url).pathname;
      } catch {}
      i2("renderer.memoryMonitor.emergencyProfile.upload", {
        trigger: n,
        captureId: e,
        status: "success",
        url: "http://go/debugdata" + r
      });
    } catch (i) {
      this._logService.warn("[MemoryMonitor] Failed to upload emergency profile, will retry on next launch:", i), i2("renderer.memoryMonitor.emergencyProfile.upload", {
        trigger: n,
        captureId: e,
        status: "error"
      });
    }
  }
  async _uploadOrphanedEmergencyProfiles() {
    try {
      const t = await this._profilingService.getOrphanedEmergencyProfiles();
      if (t.length === 0) return;
      this._logService.info(`[MemoryMonitor] Found ${t.length} orphaned emergency profile(s) to upload.`), i2("renderer.memoryMonitor.emergencyProfile.orphanedFound", {
        count: String(t.length)
      });
      for (const e of t) try {
        const n = await this._clientLoggerService.getDebuggingDataUploadUrl();
        if (n.url === "") {
          this._logService.info("[MemoryMonitor] No upload URL available for orphaned profiles, keeping on disk."), i2("renderer.memoryMonitor.emergencyProfile.upload", {
            trigger: "post_crash_recovery",
            status: "no_url"
          });
          return;
        }
        if (!(await this._tracingService.uploadEmergencyProfile(e, n.url))) throw new Error("Emergency profile upload was refused or failed");
        this._logService.info(`[MemoryMonitor] Uploaded orphaned emergency profile: ${e}`);
        let i = "";
        try {
          i = new URL(n.url).pathname;
        } catch {}
        i2("renderer.memoryMonitor.emergencyProfile.upload", {
          trigger: "post_crash_recovery",
          status: "success",
          url: "http://go/debugdata" + i
        });
      } catch (n) {
        this._logService.warn(`[MemoryMonitor] Failed to upload orphaned profile ${e}:`, n), i2("renderer.memoryMonitor.emergencyProfile.upload", {
          trigger: "post_crash_recovery",
          status: "error"
        });
      }
    } catch (t) {
      this._logService.warn("[MemoryMonitor] Error scanning for orphaned emergency profiles:", t);
    }
  }
  async _showSnapshotPrompt(t, e, n) {
    if (this._metricsService.distribution({
      stat: "renderer.memoryMonitor.memoryUsageAtTrigger",
      value: t.jsHeapUsedMB,
      tags: {
        level: n
      },
      scope: "window"
    }), n === "manual") return this._logService.info("[MemoryMonitor] Manual snapshot requested, proceeding directly to capture."), await this._captureAndUploadSnapshot(t, n, "[Manual snapshot]"), !0;
    const i = `[DEV ONLY] Your app is using an abnormal amount of memory. Help the client team by capturing a snapshot. It will freeze the app for a moment.

Heap usage:
- JavaScript heap: ${t.jsHeapUsedMB.toFixed(0)}MB
- ${n} threshold: ${e}MB
`,
      r = await this._dialogService.confirm({
        type: Wa.Warning,
        message: i,
        primaryButton: "Take and upload snapshot",
        cancelButton: "Ignore for this session"
      });
    if (r.confirmed) {
      const s = {
          prompt: "Heap Snapshot Description",
          placeHolder: "Briefly describe what you were doing...",
          ignoreFocusLost: !0
        },
        o = await this._quickInputService.input(s);
      await this._captureAndUploadSnapshot(t, n, o || "[None provided]");
    } else this._metricsService.gauge({
      stat: "renderer.memoryMonitor.userDeclined",
      value: 1,
      tags: {
        level: n
      },
      scope: "window"
    });
    return r.confirmed;
  }
  async _captureSnapshotToDisk(t) {
    const e = YF.pid,
      n = Kzi(this._experimentService),
      i = await GUc(this._extensionManagementService, this._extensionEnablementService);
    return this._progressService.withProgress({
      location: 15,
      title: "Capturing snapshot. The window may briefly freeze.",
      cancellable: !1
    }, async () => {
      const r = {
        uploadUrl: "",
        workspaceId: this._workspaceContextService.getWorkspace().id,
        rendererHeapStatistics: this._getHeapStatistics(),
        description: t,
        isGlassRenderer: this._environmentService.isGlass,
        captureNewHeapSnapshot: !0,
        excludeUserDirectory: !0,
        featureGatesData: n,
        extensionsData: i
      };
      this._logService.info(`[MemoryMonitor] Calling captureAndSendDebuggingData for pid ${e}.`), performance.mark(Lno);
      try {
        return await this._tracingService.captureAndSendDebuggingData(e, r);
      } finally {
        performance.mark(Ono);
      }
    });
  }
  async _uploadSavedSnapshot({
    savedFilePath: t,
    memoryUsage: e,
    level: n,
    description: i
  }) {
    try {
      const r = await this._clientLoggerService.getDebuggingDataUploadUrl();
      if (r.url === "") {
        this._logService.warn("[MemoryMonitor] Could not get upload URL for snapshot upload."), this._showRevealNotification(t, Wa.Info, "Could not upload snapshot: unable to get upload URL.");
        return;
      }
      await this._progressService.withProgress({
        location: 15,
        title: "Uploading snapshot to Cursor...",
        cancellable: !1
      }, async () => {
        if (await this._tracingService.uploadDebuggingData({
          localFilePath: t,
          uploadUrl: r.url
        })) {
          this._logService.info("[MemoryMonitor] Successfully uploaded snapshot."), this._metricsService.gauge({
            stat: "renderer.memoryMonitor.uploadSuccess",
            value: 1,
            scope: "window"
          });
          let o = "";
          try {
            o = new URL(r.url).pathname;
          } catch {}
          i2("renderer.memoryMonitor.upload", {
            level: n,
            status: "success",
            "cursor.memorymonitor.url": "http://go/debugdata" + o,
            "cursor.memorymonitor.description": i,
            "cursor.memorymonitor.jsHeapUsedMB": e.jsHeapUsedMB.toFixed(0)
          }), this._showRevealNotification(t, Wa.Info, "Snapshot uploaded successfully. Thank you!");
        } else this._logService.warn("[MemoryMonitor] Failed to upload snapshot."), this._metricsService.gauge({
          stat: "renderer.memoryMonitor.uploadFailure",
          value: 1,
          scope: "window"
        }), i2("renderer.memoryMonitor.upload", {
          level: n,
          status: "error",
          reason: "upload_failed",
          "cursor.memorymonitor.jsHeapUsedMB": e.jsHeapUsedMB.toFixed(0)
        }), this._showRevealNotification(t, Wa.Info, "Snapshot upload failed. The snapshot is still saved on disk.");
      });
    } catch (r) {
      this._logService.error("[MemoryMonitor] Error uploading snapshot:", r), this._metricsService.gauge({
        stat: "renderer.memoryMonitor.uploadFailure",
        value: 1,
        scope: "window"
      }), i2("renderer.memoryMonitor.upload", {
        level: n,
        status: "error",
        reason: "upload_exception",
        "cursor.memorymonitor.description": i,
        "cursor.memorymonitor.jsHeapUsedMB": e.jsHeapUsedMB.toFixed(0)
      }), this._showRevealNotification(t, Wa.Info, `Snapshot upload failed: ${r instanceof Error ? r.message : String(r)}. The snapshot is still saved on disk.`);
    }
  }
  _showRevealNotification(t, e = Wa.Info, n = "Heap snapshot saved to disk.") {
    this._notificationService.prompt(e, n, [{
      label: "Reveal in File Explorer",
      run: () => {
        this._commandService.executeCommand("revealFileInOS", st.file(t));
      }
    }]);
  }
  async _captureAndUploadSnapshot(t, e, n) {
    this._logService.info(`[MemoryMonitor] Snapshot confirmed at ${e} level. Proceeding with capture attempt.`);
    try {
      const i = await this._captureSnapshotToDisk(n);
      if (!i) {
        this._logService.warn("[MemoryMonitor] captureAndSendDebuggingData returned no file path.");
        return;
      }
      this._logService.info(`[MemoryMonitor] Snapshot saved locally at ${i}.`), i2("renderer.memoryMonitor.upload", {
        level: e,
        status: "saved_locally",
        "cursor.memorymonitor.description": n,
        "cursor.memorymonitor.jsHeapUsedMB": t.jsHeapUsedMB.toFixed(0)
      }), await this._uploadSavedSnapshot({
        savedFilePath: i,
        memoryUsage: t,
        level: e,
        description: n
      });
    } catch (i) {
      this._logService.error("[MemoryMonitor] Error during snapshot capture:", i), this._notificationService.error(`An error occurred while capturing debug snapshot: ${i instanceof Error ? i.message : String(i)}`), this._metricsService.gauge({
        stat: "renderer.memoryMonitor.uploadFailure",
        value: 1,
        scope: "window"
      }), i2("renderer.memoryMonitor.upload", {
        level: e,
        status: "error",
        reason: "capture_error",
        "cursor.memorymonitor.jsHeapUsedMB": t.jsHeapUsedMB.toFixed(0)
      });
    }
  }
  async _captureUserSnapshot(t) {
    const e = "user",
      n = "[User toast snapshot]";
    if (this._isCheckingOrSnapshotting) {
      this._logService.warn("[MemoryMonitor] User snapshot requested while another check or snapshot is in progress. Ignoring."), this._notificationService.warn("A memory snapshot is already in progress.");
      return;
    }
    this._isCheckingOrSnapshotting = !0, this._logService.info("[MemoryMonitor] User clicked capture snapshot, proceeding immediately.");
    try {
      const i = await this._captureSnapshotToDisk(n);
      if (!i) {
        this._logService.warn("[MemoryMonitor] captureAndSendDebuggingData returned no file path.");
        return;
      }
      this._logService.info(`[MemoryMonitor] User snapshot saved locally at ${i}`), i2("renderer.memoryMonitor.upload", {
        level: e,
        status: "saved_locally",
        "cursor.memorymonitor.description": n,
        "cursor.memorymonitor.jsHeapUsedMB": t.jsHeapUsedMB.toFixed(0)
      });
      const r = this._cursorAuthService.privacyMode() ?? !1;
      let s = !0;
      r ? await this._dialogService.confirm({
        type: Wa.Info,
        message: "Snapshot saved.",
        detail: `Saved to: "${i}"

Memory snapshots can contain sensitive information; please ask your administrator to share your snapshot with Cursor.`,
        primaryButton: "OK"
      }) : (await this._dialogService.confirm({
        type: Wa.Info,
        message: "Snapshot saved.",
        detail: `Saved to: "${i}"

Sending this snapshot to Cursor will help us diagnose and fix memory issues. Please note that the snapshot may include file contents, conversations, and other workspace data.`,
        primaryButton: "Send to Cursor",
        cancelButton: "No thanks"
      })).confirmed && (s = !1, await this._uploadSavedSnapshot({
        savedFilePath: i,
        memoryUsage: t,
        level: e,
        description: n
      })), s && this._showRevealNotification(i);
    } catch (i) {
      this._logService.error("[MemoryMonitor] Error capturing user snapshot:", i), this._notificationService.error(`An error occurred while capturing the snapshot: ${i instanceof Error ? i.message : String(i)}`), this._metricsService.gauge({
        stat: "renderer.memoryMonitor.uploadFailure",
        value: 1,
        scope: "window"
      }), i2("renderer.memoryMonitor.upload", {
        level: e,
        status: "error",
        reason: "capture_error",
        "cursor.memorymonitor.jsHeapUsedMB": t.jsHeapUsedMB.toFixed(0)
      });
    } finally {
      this._isCheckingOrSnapshotting = !1;
    }
  }
  async _triggerManualSnapshot() {
    if (this._isCheckingOrSnapshotting) {
      this._logService.warn("[MemoryMonitor] Manual snapshot triggered while a check or snapshot is in progress. Ignoring.");
      return;
    }
    this._isCheckingOrSnapshotting = !0;
    try {
      const t = await this._getMemoryUsage();
      if (!t) {
        this._logService.warn("[MemoryMonitor] Unable to retrieve memory usage for manual snapshot. Ignoring.");
        return;
      }
      await this._showSnapshotPrompt(t, 0, "manual"), this._logService.info("[MemoryMonitor] Manual snapshot triggered successfully."), this._metricsService.gauge({
        stat: "renderer.memoryMonitor.manualTrigger",
        value: 1,
        tags: {
          level: "manual"
        },
        scope: "window"
      }), i2("renderer.memoryMonitor.manualTrigger", {
        level: "manual",
        jsHeapUsedMB: t.jsHeapUsedMB.toFixed(0)
      });
    } finally {
      this._isCheckingOrSnapshotting = !1;
    }
  }
  dispose() {
    this._stopMonitoring(), super.dispose();
  }
};
Rtr.DEFAULT_CHECK_INTERVAL_SECONDS = 10, Rtr = Ae([F(0, sr), F(1, Ni), F(2, zD), F(3, ud), F(4, Pl), F(5, O1e), F(6, kjn), F(7, HS), F(8, kr), F(9, $r), F(10, ts), F(11, Qer), F(12, Mh), F(13, Pr), F(14, hL), F(15, mU), F(16, wb), F(17, Zr), F(18, gUn), F(19, _Ne)], Rtr), Ui.as(gf.Workbench).registerWorkbenchContribution(Rtr, 4), E(), Ve(), Sn(), sa(), To(), Xi(), Ns(), _d(), rb(), Gu(), sb(), wr(), Gs(), Lk(), Rs(), rp(), g_(), Lt(), Wm(), ss(), ds(), bs(), By(), FA(), E();
var CVx = {
  webview_guest: "browser webview",
  browser_view: "browser view"
};
function TVx(t, e) {
  const n = rzb(e),
    i = new Set();
  let r = 0,
    s = 0;
  const o = a => {
    if (i.has(a.pid)) return;
    i.add(a.pid);
    const l = n.get(a.pid);
    l !== void 0 && l !== "window" && (a.name = CVx[l]), l === "webview_guest" && (r++, s += Number.isFinite(a.cpuPct) ? a.cpuPct : 0);
    for (const c of a.children ?? []) o(c);
  };
  return o(t), {
    processCount: r,
    cpuPct: s
  };
}
bd(), ur(), Jf(), r5(), Ri();
var yfu = "application.cpuMonitor.enabled",
  Moy = class Ygy extends ln {
    constructor() {
      super({
        id: Ygy.ID,
        title: xt(5305, "Capture and Upload Process Snapshot"),
        category: Zi.Developer,
        f1: !0
      });
    }
    async run(e) {
      await e.get(sr).executeCommand("cpuMonitor.triggerManualSnapshot");
    }
  };
Moy.ID = "developer.captureAndUploadProcessSnapshot";
var EVx = Moy;
Ht(EVx);