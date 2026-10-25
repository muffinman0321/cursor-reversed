var hni = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E) {
    super(), this._commandService = e, this._logService = t, this._statusbarService = n, this._dialogService = i, this._quickInputService = r, this._tracingService = s, this._clientLoggerService = o, this._progressService = a, this._workspaceContextService = c, this._notificationService = l, this._cursorAuthService = u, this._profilingService = h, this._metricsService = p, this._experimentService = g, this._extensionManagementService = f, this._extensionEnablementService = v, this._environmentService = b, this._analyticsService = y, this._userActivityService = w, this._processMainService = E, this._monitorIntervalHandle = void 0, this._statusEntryAccessor = void 0, this._warningPromptShownThisSession = !1, this._criticalPromptShownThisSession = !1, this._snapshotWarningsDismissedThisSession = !1, this._userToastShownThisSession = !1, this._isCheckingOrSnapshotting = !1, this._sentryReported = {
      warning: !1,
      critical: !1
    }, this._emergencyProfileInProgress = !1, this._lastEmergencyProfileTime = 0, this._register(xi.registerCommand("memoryMonitor.triggerManualSnapshot", () => {
      this._triggerManualSnapshot();
    })), this._register(this._cursorAuthService.onDidPotentiallyChangePrivacyMode(() => {
      this._startStopMonitoring();
    })), rn.vscodeWindowId === 1 ? (this._liveHeapSampler = this._register(new Ehw(() => this._getHeapStatistics().usedHeapSize * m3e)), this._startStopMonitoring(), this._cursorAuthService.privacyMode() || this._uploadOrphanedEmergencyProfiles()) : this._logService.trace("[MemoryMonitor] Not starting monitor: mainWindow ID is not 1 (this is unexpected).");
  }
  _getMemoryMonitorConfig(e) {
    return this._experimentService.getDynamicConfig("memory_monitor_config", e);
  }
  _stopMonitoring() {
    this._monitorIntervalHandle !== void 0 && (rn.clearInterval(this._monitorIntervalHandle), this._monitorIntervalHandle = void 0), this._statusEntryAccessor && (this._statusEntryAccessor.dispose(), this._statusEntryAccessor = void 0);
  }
  _startStopMonitoring() {
    if (this._stopMonitoring(), this._cursorAuthService.privacyMode()) {
      this._logService.trace("[MemoryMonitor] Skipping monitor: privacy mode enabled.");
      return;
    }
    const e = this._getMemoryMonitorConfig({
        disableExposureLog: !0
      }),
      t = e.base_threshold_mb + e.critical_offset_mb,
      n = hni.DEFAULT_CHECK_INTERVAL_SECONDS;
    this._logService.debug(`[MemoryMonitor] Starting monitoring with thresholds Base=${e.base_threshold_mb}MB, Critical=${t}MB and interval ${n}s.`), this._monitorIntervalHandle = rn.setInterval(() => {
      this._recordRendererExposure(n), this._checkMemoryUsage();
    }, n * 1e3);
  }
  _recordRendererExposure(e) {
    this._getMemoryMonitorConfig({
      disableExposureLog: !0
    }).emit_heap_usage_metric && (this._metricsService.increment({
      stat: "renderer.memoryMonitor.observedSeconds",
      value: e,
      scope: "window"
    }), this._userActivityService.isActive && this._metricsService.increment({
      stat: "renderer.memoryMonitor.activeSeconds",
      value: e,
      scope: "window"
    }));
  }
  async _getMemoryUsage() {
    try {
      const e = Reflect.get(performance, "memory"),
        t = e === null || typeof e != "object" ? void 0 : Reflect.get(e, "usedJSHeapSize"),
        n = e === null || typeof e != "object" ? void 0 : Reflect.get(e, "jsHeapSizeLimit");
      if (typeof t != "number") return null;
      const r = {
        jsHeapUsedMB: t / (1024 * 1024)
      };
      typeof n == "number" && n > 0 && (r.jsHeapSizeLimitMB = n / (1024 * 1024));
      const s = this._liveHeapSampler?.liveBytes(t);
      s !== void 0 && (r.jsHeapLiveMB = s / (1024 * 1024));
      try {
        const a = (await X2.getProcessMemoryInfo()).residentSet / 1024;
        a > 0 && (r.processRssMB = a);
      } catch {}
      return r;
    } catch (e) {
      return this._logService.error("[MemoryMonitor] Error getting memory usage:", e), null;
    }
  }
  _getHeapStatistics() {
    return X2.getHeapStatistics();
  }
  async _getWebviewThresholdContext() {
    try {
      const {
        webviewGuests: e
      } = await this._processMainService.getRendererProcessInventory();
      return {
        guestCount: e.guestCount,
        workingSetMB: e.workingSetKb / m3e
      };
    } catch (e) {
      this._logService.trace("[MemoryMonitor] Renderer process inventory unavailable:", e);
      return;
    }
  }
  _getHeapUsagePercent() {
    const e = Reflect.get(performance, "memory");
    if (e === null || typeof e != "object") return 0;
    const t = Reflect.get(e, "usedJSHeapSize"),
      n = Reflect.get(e, "jsHeapSizeLimit");
    return typeof t == "number" && typeof n == "number" && n > 0 ? t / n : 0;
  }
  async _checkMemoryUsage() {
    if (this._isCheckingOrSnapshotting) {
      this._logService.trace("[MemoryMonitor] Skipping check, previous check/snapshot still in progress.");
      return;
    }
    this._isCheckingOrSnapshotting = !0;
    try {
      const e = this._getMemoryMonitorConfig({
          disableExposureLog: !0
        }),
        t = e.base_threshold_mb,
        n = t + e.critical_offset_mb,
        i = await this._getMemoryUsage();
      if (!i) {
        this._logService.warn("[MemoryMonitor] Unable to retrieve memory usage (initial check). Stopping monitor."), this._stopMonitoring();
        return;
      }
      const r = i.jsHeapLiveMB ?? i.jsHeapUsedMB,
        s = i.jsHeapLiveMB !== void 0 ? e.user_toast_live_heap_percent : e.user_toast_heap_percent,
        o = r > n,
        a = r > t,
        c = i.jsHeapSizeLimitMB !== void 0 && r > i.jsHeapSizeLimitMB * (s / 100);
      if ((a || c) && this._getMemoryMonitorConfig({
        disableExposureLog: !1
      }), e.show_internal_warning_popup && this._environmentService.isBuilt && !this._snapshotWarningsDismissedThisSession) {
        let u;
        if (o && !this._criticalPromptShownThisSession ? (u = "critical", this._criticalPromptShownThisSession = !0) : a && !o && !this._warningPromptShownThisSession && (u = "warning", this._warningPromptShownThisSession = !0), u) {
          const h = u === "critical" ? n : t;
          (await this._showSnapshotPrompt(i, h, u)) || (this._snapshotWarningsDismissedThisSession = !0, this._logService.info("[MemoryMonitor] User dismissed further snapshot warnings for this session."));
        }
      }
      if (!e.show_internal_warning_popup && e.show_user_toast && !this._userToastShownThisSession && i.jsHeapSizeLimitMB !== void 0) {
        const u = i.jsHeapSizeLimitMB;
        c && (this._userToastShownThisSession = !0, this._logService.info(`[MemoryMonitor] User toast triggered: JS heap ${r.toFixed(0)}MB (${i.jsHeapLiveMB !== void 0 ? "live" : "used"}) exceeds ${s}% of V8 limit (${u.toFixed(0)}MB).`), xE("renderer.memoryMonitor.userToast", {
          status: "shown",
          "cursor.memorymonitor.jsHeapUsedMB": i.jsHeapUsedMB.toFixed(0),
          "cursor.memorymonitor.jsHeapLiveMB": i.jsHeapLiveMB?.toFixed(0),
          "cursor.memorymonitor.heapLimitMB": u.toFixed(0),
          "cursor.memorymonitor.thresholdPercent": String(s)
        }), this._notificationService.prompt(Ws.Warning, `Cursor is using a lot of memory (${i.jsHeapUsedMB.toFixed(0)} MB). We can capture a snapshot for debugging, and attempt to free up some memory in the process.`, [{
          label: "Capture Snapshot",
          run: () => {
            xE("renderer.memoryMonitor.userToast", {
              status: "accepted"
            }), this._captureUserSnapshot(i);
          }
        }], {
          sticky: !0,
          priority: Cy.URGENT
        }));
      }
      if (e.show_status_entry) {
        if (a) {
          const u = o ? "CRITICAL" : "WARNING",
            h = o ? n : t,
            p = {
              name: `Memory ${u} Indicator`,
              text: "\u{1F6A8}\u26A0\uFE0F\u{1F6A8}\u26A0\uFE0F\u{1F6A8} HIGH MEMORY USAGE \u{1F6A8}\u26A0\uFE0F\u{1F6A8}\u26A0\uFE0F\u{1F6A8}",
              ariaLabel: `${u} Process Memory Usage (JS: ${i.jsHeapUsedMB.toFixed(2)}MB) exceeds threshold (${h}MB). Consider taking a heap snapshot.`,
              tooltip: `${u} Process Memory Usage (JS: ${i.jsHeapUsedMB.toFixed(2)}MB) exceeds threshold (${h}MB). Consider taking a heap snapshot.`,
              priority: o ? 101 : 100
            };
          this._statusEntryAccessor ? this._statusEntryAccessor.update(p) : this._statusEntryAccessor = this._statusbarService.addEntry(p, "workbench.memoryMonitor.indicator", 0);
        } else this._statusEntryAccessor && (this._statusEntryAccessor.dispose(), this._statusEntryAccessor = void 0);
      } else this._statusEntryAccessor && (this._statusEntryAccessor.dispose(), this._statusEntryAccessor = void 0);
      const l = o ? "critical" : a ? "warning" : void 0;
      if (l && !this._sentryReported[l]) {
        this._sentryReported[l] = !0;
        const u = l === "critical" ? n : t,
          h = await this._getWebviewThresholdContext();
        Jm(new Error(`[MemoryMonitor] ${l} memory threshold exceeded`), {
          captureContext: {
            fingerprint: ["memory-monitor", l],
            tags: {
              client_error_type: "memory_monitor_threshold_exceeded"
            },
            extra: {
              level: l,
              jsHeapUsedMB: i.jsHeapUsedMB.toFixed(2),
              jsHeapLiveMB: i.jsHeapLiveMB?.toFixed(2),
              thresholdMB: u,
              processRssMB: i.processRssMB?.toFixed(2),
              webviewGuestCount: h?.guestCount,
              webviewWorkingSetMB: h?.workingSetMB.toFixed(2)
            }
          }
        }), this._analyticsService.trackEvent("client.memory_threshold_exceeded", {
          level: l,
          jsHeapUsedMB: i.jsHeapUsedMB,
          jsHeapLiveMB: i.jsHeapLiveMB,
          thresholdMB: u,
          processRssMB: i.processRssMB,
          webviewGuestCount: h?.guestCount,
          webviewWorkingSetMB: h?.workingSetMB
        });
      }
      e.emit_heap_usage_metric && (this._metricsService.gauge({
        stat: "renderer.memoryMonitor.jsHeapUsage",
        value: i.jsHeapUsedMB,
        scope: "window"
      }), i.processRssMB !== void 0 && this._metricsService.gauge({
        stat: "renderer.memoryMonitor.processRss",
        value: i.processRssMB,
        scope: "window"
      })), e.emergency_profiling_enabled && this._checkEmergencyProfiling(i, e);
    } finally {
      this._isCheckingOrSnapshotting = !1;
    }
  }
  _getEmergencyProfilingConfig(e) {
    return {
      triggerPercent: e.emergency_profiling_trigger_heap_percent / 100,
      duration: e.emergency_profiling_duration_seconds,
      samplingInterval: e.emergency_profiling_sampling_interval_bytes,
      cooldownMs: e.emergency_profiling_cooldown_seconds * 1e3
    };
  }
  _checkEmergencyProfiling(e, t) {
    const n = this._getHeapUsagePercent(),
      i = this._getEmergencyProfilingConfig(t);
    n >= i.triggerPercent && !this._emergencyProfileInProgress && Date.now() - this._lastEmergencyProfileTime > i.cooldownMs && this._triggerEmergencyProfile(e, n, i);
  }
  async _triggerEmergencyProfile(e, t, n) {
    this._emergencyProfileInProgress = !0, this._lastEmergencyProfileTime = Date.now();
    const {
      duration: i,
      samplingInterval: r
    } = n;
    this._logService.info(`[MemoryMonitor] Triggering emergency heap profile: ${e.jsHeapUsedMB.toFixed(0)}MB (${(t * 100).toFixed(1)}% of limit), duration ${i}s, samplingInterval ${r}b`), nue({
      category: "memory_monitor",
      message: "Emergency heap profile triggered",
      level: "warning",
      data: {
        jsHeapUsedMB: e.jsHeapUsedMB,
        heapUsagePercent: t,
        durationSeconds: i,
        samplingIntervalBytes: r
      }
    }), xE("renderer.memoryMonitor.emergencyProfile.triggered", {
      trigger: "memory_pressure",
      jsHeapUsedMB: e.jsHeapUsedMB.toFixed(0),
      heapUsagePercent: (t * 100).toFixed(1),
      durationSeconds: String(i)
    });
    try {
      const s = this._getHeapStatistics(),
        o = Ihw(s),
        a = {
          trigger: "memory_pressure",
          jsHeapUsedMB: e.jsHeapUsedMB,
          heapUsagePercent: t,
          heapStatistics: s,
          heapStatisticsBytes: o,
          featureGates: jGn(this._experimentService),
          timestamp: Date.now()
        },
        c = await this._profilingService.captureEmergencyProfile({
          processType: "renderer",
          duration: i,
          samplingInterval: r,
          metadata: a
        });
      if (!c) {
        xE("renderer.memoryMonitor.emergencyProfile.captureFailed", {
          trigger: "memory_pressure",
          reason: "null_result"
        });
        return;
      }
      if (xE("renderer.memoryMonitor.emergencyProfile.captured", {
        trigger: "memory_pressure",
        captureId: c.captureId,
        jsHeapUsedMB: e.jsHeapUsedMB.toFixed(0),
        heapUsagePercent: (t * 100).toFixed(1),
        sampleCount: String(c.sampleCount),
        sampledBytes: String(c.sampledBytes),
        usedHeapSizeBytes: String(o.usedHeapSizeBytes),
        heapSizeLimitBytes: String(o.heapSizeLimitBytes)
      }), c.zipPath === void 0) {
        this._logService.warn(`[MemoryMonitor] Emergency profile ${c.captureId} captured zero heap samples and was discarded; nothing to upload.`), xE("renderer.memoryMonitor.emergencyProfile.uploadSkipped", {
          trigger: "memory_pressure",
          captureId: c.captureId,
          reason: "zero_samples"
        });
        return;
      }
      this._logService.info(`[MemoryMonitor] Emergency profile captured: ${c.captureId}, attempting upload...`), this._uploadEmergencyProfile(c.zipPath, c.captureId, "memory_pressure");
    } catch (s) {
      this._logService.error("[MemoryMonitor] Failed to trigger emergency profile:", s), xE("renderer.memoryMonitor.emergencyProfile.captureFailed", {
        trigger: "memory_pressure",
        reason: "exception"
      });
    } finally {
      this._emergencyProfileInProgress = !1;
    }
  }
  async _uploadEmergencyProfile(e, t, n) {
    try {
      const i = await this._clientLoggerService.getDebuggingDataUploadUrl();
      if (i.url === "") {
        this._logService.info("[MemoryMonitor] No upload URL available for emergency profile, will retry on next launch."), xE("renderer.memoryMonitor.emergencyProfile.upload", {
          trigger: n,
          captureId: t,
          status: "no_url"
        });
        return;
      }
      if (!(await this._tracingService.uploadEmergencyProfile(e, i.url))) throw new Error("Emergency profile upload was refused or failed");
      this._logService.info("[MemoryMonitor] Emergency profile uploaded successfully.");
      let r = "";
      try {
        r = new URL(i.url).pathname;
      } catch {}
      xE("renderer.memoryMonitor.emergencyProfile.upload", {
        trigger: n,
        captureId: t,
        status: "success",
        url: "http://go/debugdata" + r
      });
    } catch (i) {
      this._logService.warn("[MemoryMonitor] Failed to upload emergency profile, will retry on next launch:", i), xE("renderer.memoryMonitor.emergencyProfile.upload", {
        trigger: n,
        captureId: t,
        status: "error"
      });
    }
  }
  async _uploadOrphanedEmergencyProfiles() {
    try {
      const e = await this._profilingService.getOrphanedEmergencyProfiles();
      if (e.length === 0) return;
      this._logService.info(`[MemoryMonitor] Found ${e.length} orphaned emergency profile(s) to upload.`), xE("renderer.memoryMonitor.emergencyProfile.orphanedFound", {
        count: String(e.length)
      });
      for (const t of e) try {
        const n = await this._clientLoggerService.getDebuggingDataUploadUrl();
        if (n.url === "") {
          this._logService.info("[MemoryMonitor] No upload URL available for orphaned profiles, keeping on disk."), xE("renderer.memoryMonitor.emergencyProfile.upload", {
            trigger: "post_crash_recovery",
            status: "no_url"
          });
          return;
        }
        if (!(await this._tracingService.uploadEmergencyProfile(t, n.url))) throw new Error("Emergency profile upload was refused or failed");
        this._logService.info(`[MemoryMonitor] Uploaded orphaned emergency profile: ${t}`);
        let i = "";
        try {
          i = new URL(n.url).pathname;
        } catch {}
        xE("renderer.memoryMonitor.emergencyProfile.upload", {
          trigger: "post_crash_recovery",
          status: "success",
          url: "http://go/debugdata" + i
        });
      } catch (n) {
        this._logService.warn(`[MemoryMonitor] Failed to upload orphaned profile ${t}:`, n), xE("renderer.memoryMonitor.emergencyProfile.upload", {
          trigger: "post_crash_recovery",
          status: "error"
        });
      }
    } catch (e) {
      this._logService.warn("[MemoryMonitor] Error scanning for orphaned emergency profiles:", e);
    }
  }
  async _showSnapshotPrompt(e, t, n) {
    if (this._metricsService.distribution({
      stat: "renderer.memoryMonitor.memoryUsageAtTrigger",
      value: e.jsHeapUsedMB,
      tags: {
        level: n
      },
      scope: "window"
    }), n === "manual") return this._logService.info("[MemoryMonitor] Manual snapshot requested, proceeding directly to capture."), await this._captureAndUploadSnapshot(e, n, "[Manual snapshot]"), !0;
    const i = `[DEV ONLY] Your app is using an abnormal amount of memory. Help the client team by capturing a snapshot. It will freeze the app for a moment.

Heap usage:
- JavaScript heap: ${e.jsHeapUsedMB.toFixed(0)}MB
- ${n} threshold: ${t}MB
`,
      r = await this._dialogService.confirm({
        type: Ws.Warning,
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
      await this._captureAndUploadSnapshot(e, n, o || "[None provided]");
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
  async _captureSnapshotToDisk(e) {
    const t = X2.pid,
      n = jGn(this._experimentService),
      i = await Ina(this._extensionManagementService, this._extensionEnablementService);
    return this._progressService.withProgress({
      location: 15,
      title: "Capturing snapshot. The window may briefly freeze.",
      cancellable: !1
    }, async () => {
      const r = {
        uploadUrl: "",
        workspaceId: this._workspaceContextService.getWorkspace().id,
        rendererHeapStatistics: this._getHeapStatistics(),
        description: e,
        isGlassRenderer: this._environmentService.isGlass,
        captureNewHeapSnapshot: !0,
        excludeUserDirectory: !0,
        featureGatesData: n,
        extensionsData: i
      };
      this._logService.info(`[MemoryMonitor] Calling captureAndSendDebuggingData for pid ${t}.`), performance.mark(IDr);
      try {
        return await this._tracingService.captureAndSendDebuggingData(t, r);
      } finally {
        performance.mark(xDr);
      }
    });
  }
  async _uploadSavedSnapshot({
    savedFilePath: e,
    memoryUsage: t,
    level: n,
    description: i
  }) {
    try {
      const r = await this._clientLoggerService.getDebuggingDataUploadUrl();
      if (r.url === "") {
        this._logService.warn("[MemoryMonitor] Could not get upload URL for snapshot upload."), this._showRevealNotification(e, Ws.Info, "Could not upload snapshot: unable to get upload URL.");
        return;
      }
      await this._progressService.withProgress({
        location: 15,
        title: "Uploading snapshot to Cursor...",
        cancellable: !1
      }, async () => {
        if (await this._tracingService.uploadDebuggingData({
          localFilePath: e,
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
          xE("renderer.memoryMonitor.upload", {
            level: n,
            status: "success",
            "cursor.memorymonitor.url": "http://go/debugdata" + o,
            "cursor.memorymonitor.description": i,
            "cursor.memorymonitor.jsHeapUsedMB": t.jsHeapUsedMB.toFixed(0)
          }), this._showRevealNotification(e, Ws.Info, "Snapshot uploaded successfully. Thank you!");
        } else this._logService.warn("[MemoryMonitor] Failed to upload snapshot."), this._metricsService.gauge({
          stat: "renderer.memoryMonitor.uploadFailure",
          value: 1,
          scope: "window"
        }), xE("renderer.memoryMonitor.upload", {
          level: n,
          status: "error",
          reason: "upload_failed",
          "cursor.memorymonitor.jsHeapUsedMB": t.jsHeapUsedMB.toFixed(0)
        }), this._showRevealNotification(e, Ws.Info, "Snapshot upload failed. The snapshot is still saved on disk.");
      });
    } catch (r) {
      this._logService.error("[MemoryMonitor] Error uploading snapshot:", r), this._metricsService.gauge({
        stat: "renderer.memoryMonitor.uploadFailure",
        value: 1,
        scope: "window"
      }), xE("renderer.memoryMonitor.upload", {
        level: n,
        status: "error",
        reason: "upload_exception",
        "cursor.memorymonitor.description": i,
        "cursor.memorymonitor.jsHeapUsedMB": t.jsHeapUsedMB.toFixed(0)
      }), this._showRevealNotification(e, Ws.Info, `Snapshot upload failed: ${r instanceof Error ? r.message : String(r)}. The snapshot is still saved on disk.`);
    }
  }
  _showRevealNotification(e, t = Ws.Info, n = "Heap snapshot saved to disk.") {
    this._notificationService.prompt(t, n, [{
      label: "Reveal in File Explorer",
      run: () => {
        this._commandService.executeCommand("revealFileInOS", Ae.file(e));
      }
    }]);
  }
  async _captureAndUploadSnapshot(e, t, n) {
    this._logService.info(`[MemoryMonitor] Snapshot confirmed at ${t} level. Proceeding with capture attempt.`);
    try {
      const i = await this._captureSnapshotToDisk(n);
      if (!i) {
        this._logService.warn("[MemoryMonitor] captureAndSendDebuggingData returned no file path.");
        return;
      }
      this._logService.info(`[MemoryMonitor] Snapshot saved locally at ${i}.`), xE("renderer.memoryMonitor.upload", {
        level: t,
        status: "saved_locally",
        "cursor.memorymonitor.description": n,
        "cursor.memorymonitor.jsHeapUsedMB": e.jsHeapUsedMB.toFixed(0)
      }), await this._uploadSavedSnapshot({
        savedFilePath: i,
        memoryUsage: e,
        level: t,
        description: n
      });
    } catch (i) {
      this._logService.error("[MemoryMonitor] Error during snapshot capture:", i), this._notificationService.error(`An error occurred while capturing debug snapshot: ${i instanceof Error ? i.message : String(i)}`), this._metricsService.gauge({
        stat: "renderer.memoryMonitor.uploadFailure",
        value: 1,
        scope: "window"
      }), xE("renderer.memoryMonitor.upload", {
        level: t,
        status: "error",
        reason: "capture_error",
        "cursor.memorymonitor.jsHeapUsedMB": e.jsHeapUsedMB.toFixed(0)
      });
    }
  }
  async _captureUserSnapshot(e) {
    const t = "user",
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
      this._logService.info(`[MemoryMonitor] User snapshot saved locally at ${i}`), xE("renderer.memoryMonitor.upload", {
        level: t,
        status: "saved_locally",
        "cursor.memorymonitor.description": n,
        "cursor.memorymonitor.jsHeapUsedMB": e.jsHeapUsedMB.toFixed(0)
      });
      const r = this._cursorAuthService.privacyMode() ?? !1;
      let s = !0;
      r ? await this._dialogService.confirm({
        type: Ws.Info,
        message: "Snapshot saved.",
        detail: `Saved to: "${i}"

Memory snapshots can contain sensitive information; please ask your administrator to share your snapshot with Cursor.`,
        primaryButton: "OK"
      }) : (await this._dialogService.confirm({
        type: Ws.Info,
        message: "Snapshot saved.",
        detail: `Saved to: "${i}"

Sending this snapshot to Cursor will help us diagnose and fix memory issues. Please note that the snapshot may include file contents, conversations, and other workspace data.`,
        primaryButton: "Send to Cursor",
        cancelButton: "No thanks"
      })).confirmed && (s = !1, await this._uploadSavedSnapshot({
        savedFilePath: i,
        memoryUsage: e,
        level: t,
        description: n
      })), s && this._showRevealNotification(i);
    } catch (i) {
      this._logService.error("[MemoryMonitor] Error capturing user snapshot:", i), this._notificationService.error(`An error occurred while capturing the snapshot: ${i instanceof Error ? i.message : String(i)}`), this._metricsService.gauge({
        stat: "renderer.memoryMonitor.uploadFailure",
        value: 1,
        scope: "window"
      }), xE("renderer.memoryMonitor.upload", {
        level: t,
        status: "error",
        reason: "capture_error",
        "cursor.memorymonitor.jsHeapUsedMB": e.jsHeapUsedMB.toFixed(0)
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
      const e = await this._getMemoryUsage();
      if (!e) {
        this._logService.warn("[MemoryMonitor] Unable to retrieve memory usage for manual snapshot. Ignoring.");
        return;
      }
      await this._showSnapshotPrompt(e, 0, "manual"), this._logService.info("[MemoryMonitor] Manual snapshot triggered successfully."), this._metricsService.gauge({
        stat: "renderer.memoryMonitor.manualTrigger",
        value: 1,
        tags: {
          level: "manual"
        },
        scope: "window"
      }), xE("renderer.memoryMonitor.manualTrigger", {
        level: "manual",
        jsHeapUsedMB: e.jsHeapUsedMB.toFixed(0)
      });
    } finally {
      this._isCheckingOrSnapshotting = !1;
    }
  }
  dispose() {
    this._stopMonitoring(), super.dispose();
  }
};
hni.DEFAULT_CHECK_INTERVAL_SECONDS = 10, hni = re([C(0, Wn), C(1, Gn), C(2, CS), C(3, Mc), C(4, Vs), C(5, Vae), C(6, gnn), C(7, Om), C(8, ei), C(9, pi), C(10, Xs), C(11, wti), C(12, yp), C(13, zr), C(14, KE), C(15, qk), C(16, yv), C(17, Yo), C(18, cxt), C(19, Bxe)], hni), yn.as(Mu.Workbench).registerWorkbenchContribution(hni, 4), I(), we(), Qt(), ms(), pr(), Xn(), ro(), jc(), Zp(), tc(), bp(), di(), tr(), O0(), wo(), Tp(), fv(), ut(), Uu(), ni(), wi(), Ks(), Bg(), ES(), I();
var Ahw = {
  webview_guest: "browser webview",
  browser_view: "browser view"
};
function Rhw(e, t) {
  const n = iGm(t),
    i = new Set();
  let r = 0,
    s = 0;
  const o = a => {
    if (i.has(a.pid)) return;
    i.add(a.pid);
    const c = n.get(a.pid);
    c !== void 0 && c !== "window" && (a.name = Ahw[c]), c === "webview_guest" && (r++, s += Number.isFinite(a.cpuPct) ? a.cpuPct : 0);
    for (const l of a.children ?? []) o(l);
  };
  return o(e), {
    processCount: r,
    cpuPct: s
  };
}
Ul(), Sn(), _h(), Ux(), qn();
var P6a = "application.cpuMonitor.enabled",
  fqm = class Sig extends vt {
    constructor() {
      super({
        id: Sig.ID,
        title: De(5305, "Capture and Upload Process Snapshot"),
        category: Kn.Developer,
        f1: !0
      });
    }
    async run(t) {
      await t.get(Wn).executeCommand("cpuMonitor.triggerManualSnapshot");
    }
  };
fqm.ID = "developer.captureAndUploadProcessSnapshot";
var Mhw = fqm;
Ye(Mhw);