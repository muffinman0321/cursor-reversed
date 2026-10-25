var bfu = class extends at {
  constructor(t, e, n, i, r, s, o, a, l) {
    super(), this.logService = e, this.productService = n, this.fileService = i, this.instantiationService = r, this.aiServerConfigService = s, this.cursorAuthService = o, this.hostService = a, this.nativeHostService = l, this._profileCaptureStatusChangeEvent = this._register(new Ze()), this._isPrivacyMode = !0, this._profileConfigs = [], this._activeProfiles = new Set(), this._scheduledProfiles = this._register(new ua()), this._configFetched = !1, this._lastKnownProfileConfigs = [], this._lastKnownProfileSchedules = [], this._lastFocusTimestamp = Date.now(), this.onProfileCaptureStatusChange = this._profileCaptureStatusChangeEvent.event, this._mainProcessProfilingService = EP.toService(t.getChannel("continuousProfiling")), this._isPrivacyMode = this.cursorAuthService.privacyMode() ?? !0, this._register(this.cursorAuthService.onDidPotentiallyChangePrivacyMode(c => {
      this.setIsPrivacyMode(c);
    })), this._profilingServiceClient = this._register(this.instantiationService.createInstance(gb, {
      service: x_b
    })), this._mainProcessProfilingService.setRendererContinuousProfilingEnabled(!0), this.logService.debug("ContinuousProfilingService: Starting initialization in renderer process (workbench/contrib)"), this._register(this._mainProcessProfilingService.onProfileCaptureStatusChange(c => {
      this._handleProfileStatusUpdate(c);
    })), this._register(this.aiServerConfigService.onDidRefreshServerConfig(() => {
      this._updateServerConfig();
    })), this._register(this.hostService.onDidChangeFocus(c => {
      c && (this._lastFocusTimestamp = Date.now(), this.logService.trace("ContinuousProfilingService: Window gained focus."));
    })), this.logService.debug("ContinuousProfilingService: Initialization complete in renderer process (workbench/contrib)");
  }
  async _updateServerConfig() {
    try {
      const t = this.aiServerConfigService.cachedServerConfig;
      if (!t || t === void 0) return;
      const n = t.profilingConfig ?? {
        configs: [],
        schedules: [],
        enabled: !1
      };
      let i = [];
      n.configs && n.configs.length > 0 && (i = n.configs.map(l => this._convertServerProfileConfig(l)));
      const r = n.schedules && n.schedules.length > 0 ? n.schedules.map(l => ({
          id: l.id,
          process: l.process,
          configId: l.configId,
          schedule: {
            interval: l.schedule?.interval ?? Number.MAX_SAFE_INTEGER,
            duration: l.schedule?.duration ?? 0
          },
          activityTimeout: l.activityTimeout
        })) : [],
        s = JSON.stringify(i) !== JSON.stringify(this._lastKnownProfileConfigs),
        o = JSON.stringify(r) !== JSON.stringify(this._lastKnownProfileSchedules),
        a = !this._configFetched;
      a || s || o ? (this.logService.debug(`ContinuousProfilingService: Configuration changed (firstFetch: ${a}, configsChanged: ${s}, schedulesChanged: ${o}). Applying new settings.`), this._profileConfigs = i, await this._mainProcessProfilingService.cancelAllProfiles(), this._scheduleProfiles(r), this._lastKnownProfileConfigs = i, this._lastKnownProfileSchedules = r) : this.logService.debug("ContinuousProfilingService: Server configuration unchanged. No rescheduling needed."), this._configFetched = !0, await this._mainProcessProfilingService.setIsPrivacyMode(this._isPrivacyMode), this.logService.debug(`ContinuousProfilingService: Server configuration processed, profiling ${n.enabled ? "enabled" : "disabled"}, privacy mode ${this._isPrivacyMode ? "enabled" : "disabled"}`);
    } catch (t) {
      throw this.logService.error("ContinuousProfilingService: Failed to fetch/process server configuration", t), t;
    }
  }
  async captureProfile(t) {
    if (!this._configFetched) return this.logService.debug("ContinuousProfilingService: Skipping profile capture as configuration has not been fetched yet"), "";
    if (this._isPrivacyMode) return this.logService.debug("ContinuousProfilingService: Skipping profile capture due to privacy mode"), "";
    const e = t.captureId ?? xi();
    if (t.processType === "renderer" && (t.windowId = Ut.vscodeWindowId, typeof t.windowId != "number")) return this.logService.debug("ContinuousProfilingService: Could not determine window ID for renderer profile capture."), "";
    try {
      return await this._mainProcessProfilingService.captureProfile(t);
    } catch (n) {
      return this.logService.error("ContinuousProfilingService: failed to capture profile", n), this._profileCaptureStatusChangeEvent.fire({
        state: "error",
        captureId: e,
        error: String(n)
      }), "";
    }
  }
  async captureEmergencyProfile(t) {
    if (this._isPrivacyMode) return this.logService.debug("ContinuousProfilingService: Skipping emergency profile due to privacy mode"), null;
    if (t.processType === "renderer" && (t.windowId = Ut.vscodeWindowId, typeof t.windowId != "number")) return this.logService.debug("ContinuousProfilingService: Could not determine window ID for emergency profile."), null;
    try {
      return await this._mainProcessProfilingService.captureEmergencyProfile(t);
    } catch (e) {
      return this.logService.error("ContinuousProfilingService: failed to capture emergency profile", e), null;
    }
  }
  async getOrphanedEmergencyProfiles() {
    try {
      return await this._mainProcessProfilingService.getOrphanedEmergencyProfiles();
    } catch (t) {
      return this.logService.error("ContinuousProfilingService: failed to get orphaned emergency profiles", t), [];
    }
  }
  _convertServerProfileConfig(t) {
    const e = {
      id: t.id
    };
    return t.cpu && (e.cpu = {
      interval: t.cpu.interval
    }), t.heap && (e.heap = {
      samplingInterval: t.heap.samplingInterval,
      includeObjectsCollectedByMajorGC: t.heap.includeObjectsCollectedByMajorGc,
      includeObjectsCollectedByMinorGC: t.heap.includeObjectsCollectedByMinorGc
    }), e;
  }
  async setProfileSchedules(t) {
    this._scheduleProfiles(t);
  }
  async setIsPrivacyMode(t) {
    this._isPrivacyMode = t === void 0 || t, await this._mainProcessProfilingService.setIsPrivacyMode(this._isPrivacyMode);
  }
  _handleProfileStatusUpdate(t) {
    if (this._profileCaptureStatusChangeEvent.fire(t), t.state === "completed") {
      const e = Yu(t.filePath).toLowerCase().includes("heap") ? "heap" : "cpu";
      this.logService.debug(`ContinuousProfilingService: ${e} profile ${t.captureId} completed, uploading...`), setTimeout(() => {
        this._uploadProfileFile(t.captureId, t.filePath, t.timestamp, t.duration, t.profileConfig, t.bcId).catch(n => {
          this.logService.debug(`ContinuousProfilingService: Upload failed for ${t.captureId} (${e})`, n), this._profileCaptureStatusChangeEvent.fire({
            state: "error",
            captureId: t.captureId,
            error: `Failed to upload ${e} profile: ${n}`
          });
        });
      }, 0);
    } else t.state === "uploaded" || t.state === "error" ? (t.state === "error" && t.cause === "LOCK_CONFLICT" ? this.logService.debug(`ContinuousProfilingService: Profile capture ${t.captureId} skipped due to concurrent profile on target. (${t.error})`) : t.state === "error" ? this.logService.debug(`ContinuousProfilingService: Profile ${t.captureId} finished with error: ${t.error ?? "Unknown error"}`) : this.logService.debug(`ContinuousProfilingService: profile ${t.captureId} finished with state: ${t.state}`), this._activeProfiles.delete(t.captureId)) : t.state === "started" && (this._activeProfiles.add(t.captureId), this.logService.debug(`ContinuousProfilingService: profile ${t.captureId} started.`));
  }
  async _uploadProfileFile(t, e, n, i, r, s) {
    try {
      this.logService.debug(`ContinuousProfilingService: reading profile file ${e} for upload`);
      const o = st.file(e),
        l = (await this.fileService.readFile(o)).value.buffer;
      let c = vEt.UNSPECIFIED;
      const u = Yu(e).toLowerCase();
      u.includes("heap") || u.includes("heapprofile") ? (c = vEt.ALLOCATION, this.logService.debug(`ContinuousProfilingService: Detected heap profile from filename: ${u}`)) : u.includes("cpu") || u.includes("cpuprofile") ? (c = vEt.WALL, this.logService.debug(`ContinuousProfilingService: Detected CPU profile from filename: ${u}`)) : r.heap ? (c = vEt.ALLOCATION, this.logService.debug("ContinuousProfilingService: Using heap profile type from configuration")) : r.cpu && (c = vEt.WALL, this.logService.debug("ContinuousProfilingService: Using CPU profile type from configuration"));
      const d = JUn(this.productService),
        {
          arch: h,
          type: p
        } = await this.nativeHostService.getOSProperties(),
        f = {
          capture_id: t,
          release_channel: d,
          channel: d,
          profile_config_id: r.id,
          vscode_version: this.productService.version,
          "git.commit.sha": this.productService.realCommit ?? "unknown",
          "git.commit.sha_mangled": this.productService.commit ?? "unknown",
          profile_type: c === vEt.ALLOCATION ? "heap" : "cpu",
          filename: Yu(e),
          bcId: s ?? "unknown",
          "os.platform": p,
          "os.arch": h
        },
        g = Math.floor(i / 1e3),
        _ = Math.round(i % 1e3 * 1e6) | 0,
        b = new Bfn({
          seconds: BigInt(g),
          nanos: _
        }),
        y = new Sdl({
          timestamp: Fs.fromDate(new Date(n)),
          duration: b,
          profileData: l,
          profileConfigId: r.id,
          profileKind: c,
          tags: f
        }),
        S = new Cdl({
          profiles: [y]
        });
      if (Rl.localMode) {
        this.logService.debug("ContinuousProfilingService: skipping profile upload in local mode"), this._profileCaptureStatusChangeEvent.fire({
          state: "uploaded",
          captureId: t
        });
        return;
      }
      this.logService.debug(`ContinuousProfilingService: submitting profile ${t} to backend`);
      const w = await (await this._profilingServiceClient.get()).submitProfile(S);
      this.logService.debug(`ContinuousProfilingService: successfully submitted profile ${t}, server assigned ID(s): ${w.profileIds.join(", ")}`), this._profileCaptureStatusChangeEvent.fire({
        state: "uploaded",
        captureId: t
      });
    } catch (o) {
      throw o;
    } finally {
      try {
        const o = st.file(e);
        (await this.fileService.exists(o)) && (await this.fileService.del(o), this.logService.debug(`ContinuousProfilingService: Deleted uploaded profile file ${e}`));
      } catch (o) {
        const a = st.file(e);
        (await this.fileService.exists(a)) && this.logService.warn(`ContinuousProfilingService: Failed to delete profile file ${e}.`, o);
      }
    }
  }
  _scheduleProfiles(t) {
    this.logService.debug(`ContinuousProfilingService: Re-scheduling ${t.length} profiles based on new configuration.`), this._scheduledProfiles.clearAndDisposeAll();
    for (const e of t) this._createTimerForSchedule(e);
    this.logService.debug(`ContinuousProfilingService: Scheduling complete. ${this._scheduledProfiles.size} timers active.`);
  }
  _createTimerForSchedule(t) {
    const e = this._profileConfigs.find(l => l.id === t.configId);
    if (!e) {
      this.logService.warn(`ContinuousProfilingService: profile config ${t.configId} not found for schedule ${t.id}`);
      return;
    }
    const n = t.activityTimeout ?? 0,
      i = () => {
        if (!this._configFetched) {
          this.logService.debug(`ContinuousProfilingService: Skipping scheduled profile ${t.id} - configuration not fetched`);
          return;
        }
        if (this._isPrivacyMode) {
          this.logService.debug(`ContinuousProfilingService: Skipping scheduled profile ${t.id} - privacy mode enabled`);
          return;
        }
        if (n !== -1 && !this.hostService.hasFocus) {
          const l = this._lastFocusTimestamp,
            u = (Date.now() - l) / 1e3;
          if (u > n) {
            this.logService.debug(`ContinuousProfilingService: Skipping scheduled profile ${t.id} - window not focused and idle time (${u.toFixed(1)}s) exceeds activity timeout (${n}s)`);
            return;
          }
        }
        this._captureScheduledProfile(t, e);
      },
      r = t.schedule.interval * 1e3,
      s = Math.floor(r * (.5 + Math.random() * .5)),
      o = new Pt(),
      a = Ut.setTimeout(() => {
        i();
        const l = new JE();
        l.cancelAndSet(i, r, Ut), o.add(l);
      }, s);
    o.add(On(() => Ut.clearTimeout(a))), this._scheduledProfiles.set(t.id, o), this.logService.debug(`ContinuousProfilingService: Scheduled profile ${t.id} with interval ${t.schedule.interval}s, duration ${t.schedule.duration}s, activityTimeout: ${n}s, jitter: ${s}ms`);
  }
  async _captureScheduledProfile(t, e) {
    try {
      this.logService.debug(`ContinuousProfilingService: Starting scheduled profile capture (${t.id})`);
      const n = {
        duration: t.schedule.duration,
        processType: t.process,
        processId: 0,
        profileConfig: e
      };
      await this.captureProfile(n);
    } catch (n) {
      this.logService.error("ContinuousProfilingService: error capturing scheduled profile", n);
    }
  }
  async setProfileConfigs(t) {
    this._profileConfigs = t;
  }
  getIsPrivacyMode() {
    return this._isPrivacyMode;
  }
  getActiveProfiles() {
    return this._activeProfiles.size;
  }
  getScheduledProfiles() {
    return this._scheduledProfiles.size;
  }
  dispose() {
    this._scheduleProfiles([]), super.dispose();
  }
};
bfu = Ae([F(0, XF), F(1, Ni), F(2, _c), F(3, Vr), F(4, _n), F(5, Fy), F(6, ts), F(7, Ec), F(8, Ah)], bfu), Cn(Qer, bfu, 1), E(), Lt(), Lt(), Wm(), ss(), _d(), Gs(), sb(), Xi(), To(), sa(), Ht(class extends ln {
  constructor() {
    super({
      id: "workbench.action.developer.captureProfile",
      title: xt(5302, "Capture Performance Profile"),
      category: Zi.Developer,
      f1: !0
    });
  }
  async run(e) {
    const n = e.get(Qer),
      i = e.get(ud),
      r = e.get(HS),
      s = e.get(Ni),
      o = e.get($r);
    (await i.confirm({
      message: D(5293, null),
      detail: D(5294, null),
      primaryButton: D(5295, null),
      cancelButton: D(5296, null)
    })).confirmed && (await r.withProgress({
      location: 10,
      title: D(5297, null)
    }, async () => {
      try {
        s.info("ContinuousProfilingContribution: Starting manual profile capture");
        const l = await n.captureProfile({
          processType: "renderer",
          processId: YF.pid,
          duration: 10,
          profileConfig: {
            id: "manual-profile",
            cpu: {
              interval: 1e3
            },
            heap: {
              samplingInterval: 32 * 1024
            }
          }
        });
        l ? (o.info(D(5298, null, l)), s.info(`ContinuousProfilingContribution: Profile triggered with ID: ${l}`)) : (o.error(D(5299, null)), s.error("ContinuousProfilingContribution: Failed to start profile"));
      } catch (l) {
        o.error(D(5300, null, l.message)), s.error("ContinuousProfilingContribution: Error starting profile", l);
      }
    }));
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: "workbench.action.developer.showProfilingStatus",
      title: xt(5303, "Show Performance Profiling Status"),
      category: Zi.Developer,
      f1: !0
    });
  }
  async run(e) {
    const n = e.get($r),
      i = e.get(Qer),
      r = i.getActiveProfiles() || 0,
      s = i.getScheduledProfiles() || 0,
      o = i.getIsPrivacyMode() || !1;
    n.info(D(5301, null, o ? "enabled (profiling forbidden)" : "disabled (profiling allowed)", r, s));
  }
});
var rGn = class {
  constructor(t) {
    this.continuousProfilingService = t, rGn.INSTANCE = this;
  }
  dispose() {
    rGn.INSTANCE = null;
  }
};
rGn.INSTANCE = null, rGn = Ae([F(0, Qer)], rGn);
var bVx = Ui.as(gf.Workbench);
bVx.registerWorkbenchContribution(rGn, 4), E(), Ve(), Sn(), sa(), To(), Xi(), Ns(), fL(), _d(), rb(), Gu(), sb(), wr(), Gs(), Rs(), rp(), Zw(), g_(), Lt(), Wm(), ss(), ds(), bs(), By(), FA(), Ss(), E(), Ve();
var yVx = 2,
  SVx = class extends at {
    constructor(t) {
      super(), this._readUsedHeapBytes = t, this._gcsSurvived = 0, this._unregisterToken = {}, this._registry = new FinalizationRegistry(e => this._onCollected(e)), this._register(On(() => this._registry.unregister(this._unregisterToken))), this._arm();
    }
    liveBytes(t) {
      if (this._postMajorGcHeapBytes !== void 0) return this._postMajorGcHeapBytes + Math.max(0, t - this._readUsedHeapBytes());
    }
    _arm() {
      this._sentinel = {}, this._gcsSurvived = 0, this._registry.register({}, "probe", this._unregisterToken);
    }
    _onCollected(t) {
      if (t === "sentinel") {
        this._postMajorGcHeapBytes = this._readUsedHeapBytes(), this._arm();
        return;
      }
      if (this._gcsSurvived++, this._gcsSurvived < yVx) {
        this._registry.register({}, "probe", this._unregisterToken);
        return;
      }
      const e = this._sentinel;
      e && (this._sentinel = void 0, this._registry.register(e, "sentinel", this._unregisterToken));
    }
  },
  fZe = 1024;
function kVx(t) {
  return {
    totalHeapSizeBytes: t.totalHeapSize * fZe,
    totalHeapSizeExecutableBytes: t.totalHeapSizeExecutable * fZe,
    totalPhysicalSizeBytes: t.totalPhysicalSize * fZe,
    totalAvailableSizeBytes: t.totalAvailableSize * fZe,
    usedHeapSizeBytes: t.usedHeapSize * fZe,
    heapSizeLimitBytes: t.heapSizeLimit * fZe,
    mallocedMemoryBytes: t.mallocedMemory * fZe,
    peakMallocedMemoryBytes: t.peakMallocedMemory * fZe
  };
}
var Poy = class Kgy extends ln {
  constructor() {
    super({
      id: Kgy.ID,
      title: xt(7707, "Capture and Upload Renderer Heap Snapshot"),
      category: Zi.Developer,
      f1: !0
    });
  }
  async run(e) {
    await e.get(sr).executeCommand("memoryMonitor.triggerManualSnapshot");
  }
};
Poy.ID = "developer.captureAndUploadRendererHeapSnapshot";
var wVx = Poy;
Ht(wVx);