var D6a = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c) {
    super(), this.logService = t, this.productService = n, this.fileService = i, this.instantiationService = r, this.aiServerConfigService = s, this.cursorAuthService = o, this.hostService = a, this.nativeHostService = c, this._profileCaptureStatusChangeEvent = this._register(new be()), this._isPrivacyMode = !0, this._profileConfigs = [], this._activeProfiles = new Set(), this._scheduledProfiles = this._register(new fo()), this._configFetched = !1, this._lastKnownProfileConfigs = [], this._lastKnownProfileSchedules = [], this._lastFocusTimestamp = Date.now(), this.onProfileCaptureStatusChange = this._profileCaptureStatusChangeEvent.event, this._mainProcessProfilingService = Nx.toService(e.getChannel("continuousProfiling")), this._isPrivacyMode = this.cursorAuthService.privacyMode() ?? !0, this._register(this.cursorAuthService.onDidPotentiallyChangePrivacyMode(l => {
      this.setIsPrivacyMode(l);
    })), this._profilingServiceClient = this._register(this.instantiationService.createInstance(fb, {
      service: w9p
    })), this._mainProcessProfilingService.setRendererContinuousProfilingEnabled(!0), this.logService.debug("ContinuousProfilingService: Starting initialization in renderer process (workbench/contrib)"), this._register(this._mainProcessProfilingService.onProfileCaptureStatusChange(l => {
      this._handleProfileStatusUpdate(l);
    })), this._register(this.aiServerConfigService.onDidRefreshServerConfig(() => {
      this._updateServerConfig();
    })), this._register(this.hostService.onDidChangeFocus(l => {
      l && (this._lastFocusTimestamp = Date.now(), this.logService.trace("ContinuousProfilingService: Window gained focus."));
    })), this.logService.debug("ContinuousProfilingService: Initialization complete in renderer process (workbench/contrib)");
  }
  async _updateServerConfig() {
    try {
      const e = this.aiServerConfigService.cachedServerConfig;
      if (!e || e === void 0) return;
      const n = e.profilingConfig ?? {
        configs: [],
        schedules: [],
        enabled: !1
      };
      let i = [];
      n.configs && n.configs.length > 0 && (i = n.configs.map(c => this._convertServerProfileConfig(c)));
      const r = n.schedules && n.schedules.length > 0 ? n.schedules.map(c => ({
          id: c.id,
          process: c.process,
          configId: c.configId,
          schedule: {
            interval: c.schedule?.interval ?? Number.MAX_SAFE_INTEGER,
            duration: c.schedule?.duration ?? 0
          },
          activityTimeout: c.activityTimeout
        })) : [],
        s = JSON.stringify(i) !== JSON.stringify(this._lastKnownProfileConfigs),
        o = JSON.stringify(r) !== JSON.stringify(this._lastKnownProfileSchedules),
        a = !this._configFetched;
      a || s || o ? (this.logService.debug(`ContinuousProfilingService: Configuration changed (firstFetch: ${a}, configsChanged: ${s}, schedulesChanged: ${o}). Applying new settings.`), this._profileConfigs = i, await this._mainProcessProfilingService.cancelAllProfiles(), this._scheduleProfiles(r), this._lastKnownProfileConfigs = i, this._lastKnownProfileSchedules = r) : this.logService.debug("ContinuousProfilingService: Server configuration unchanged. No rescheduling needed."), this._configFetched = !0, await this._mainProcessProfilingService.setIsPrivacyMode(this._isPrivacyMode), this.logService.debug(`ContinuousProfilingService: Server configuration processed, profiling ${n.enabled ? "enabled" : "disabled"}, privacy mode ${this._isPrivacyMode ? "enabled" : "disabled"}`);
    } catch (e) {
      throw this.logService.error("ContinuousProfilingService: Failed to fetch/process server configuration", e), e;
    }
  }
  async captureProfile(e) {
    if (!this._configFetched) return this.logService.debug("ContinuousProfilingService: Skipping profile capture as configuration has not been fetched yet"), "";
    if (this._isPrivacyMode) return this.logService.debug("ContinuousProfilingService: Skipping profile capture due to privacy mode"), "";
    const t = e.captureId ?? zn();
    if (e.processType === "renderer" && (e.windowId = rn.vscodeWindowId, typeof e.windowId != "number")) return this.logService.debug("ContinuousProfilingService: Could not determine window ID for renderer profile capture."), "";
    try {
      return await this._mainProcessProfilingService.captureProfile(e);
    } catch (n) {
      return this.logService.error("ContinuousProfilingService: failed to capture profile", n), this._profileCaptureStatusChangeEvent.fire({
        state: "error",
        captureId: t,
        error: String(n)
      }), "";
    }
  }
  async captureEmergencyProfile(e) {
    if (this._isPrivacyMode) return this.logService.debug("ContinuousProfilingService: Skipping emergency profile due to privacy mode"), null;
    if (e.processType === "renderer" && (e.windowId = rn.vscodeWindowId, typeof e.windowId != "number")) return this.logService.debug("ContinuousProfilingService: Could not determine window ID for emergency profile."), null;
    try {
      return await this._mainProcessProfilingService.captureEmergencyProfile(e);
    } catch (t) {
      return this.logService.error("ContinuousProfilingService: failed to capture emergency profile", t), null;
    }
  }
  async getOrphanedEmergencyProfiles() {
    try {
      return await this._mainProcessProfilingService.getOrphanedEmergencyProfiles();
    } catch (e) {
      return this.logService.error("ContinuousProfilingService: failed to get orphaned emergency profiles", e), [];
    }
  }
  _convertServerProfileConfig(e) {
    const t = {
      id: e.id
    };
    return e.cpu && (t.cpu = {
      interval: e.cpu.interval
    }), e.heap && (t.heap = {
      samplingInterval: e.heap.samplingInterval,
      includeObjectsCollectedByMajorGC: e.heap.includeObjectsCollectedByMajorGc,
      includeObjectsCollectedByMinorGC: e.heap.includeObjectsCollectedByMinorGc
    }), t;
  }
  async setProfileSchedules(e) {
    this._scheduleProfiles(e);
  }
  async setIsPrivacyMode(e) {
    this._isPrivacyMode = e === void 0 || e, await this._mainProcessProfilingService.setIsPrivacyMode(this._isPrivacyMode);
  }
  _handleProfileStatusUpdate(e) {
    if (this._profileCaptureStatusChangeEvent.fire(e), e.state === "completed") {
      const t = du(e.filePath).toLowerCase().includes("heap") ? "heap" : "cpu";
      this.logService.debug(`ContinuousProfilingService: ${t} profile ${e.captureId} completed, uploading...`), setTimeout(() => {
        this._uploadProfileFile(e.captureId, e.filePath, e.timestamp, e.duration, e.profileConfig, e.bcId).catch(n => {
          this.logService.debug(`ContinuousProfilingService: Upload failed for ${e.captureId} (${t})`, n), this._profileCaptureStatusChangeEvent.fire({
            state: "error",
            captureId: e.captureId,
            error: `Failed to upload ${t} profile: ${n}`
          });
        });
      }, 0);
    } else e.state === "uploaded" || e.state === "error" ? (e.state === "error" && e.cause === "LOCK_CONFLICT" ? this.logService.debug(`ContinuousProfilingService: Profile capture ${e.captureId} skipped due to concurrent profile on target. (${e.error})`) : e.state === "error" ? this.logService.debug(`ContinuousProfilingService: Profile ${e.captureId} finished with error: ${e.error ?? "Unknown error"}`) : this.logService.debug(`ContinuousProfilingService: profile ${e.captureId} finished with state: ${e.state}`), this._activeProfiles.delete(e.captureId)) : e.state === "started" && (this._activeProfiles.add(e.captureId), this.logService.debug(`ContinuousProfilingService: profile ${e.captureId} started.`));
  }
  async _uploadProfileFile(e, t, n, i, r, s) {
    try {
      this.logService.debug(`ContinuousProfilingService: reading profile file ${t} for upload`);
      const o = Ae.file(t),
        c = (await this.fileService.readFile(o)).value.buffer;
      let l = mit.UNSPECIFIED;
      const u = du(t).toLowerCase();
      u.includes("heap") || u.includes("heapprofile") ? (l = mit.ALLOCATION, this.logService.debug(`ContinuousProfilingService: Detected heap profile from filename: ${u}`)) : u.includes("cpu") || u.includes("cpuprofile") ? (l = mit.WALL, this.logService.debug(`ContinuousProfilingService: Detected CPU profile from filename: ${u}`)) : r.heap ? (l = mit.ALLOCATION, this.logService.debug("ContinuousProfilingService: Using heap profile type from configuration")) : r.cpu && (l = mit.WALL, this.logService.debug("ContinuousProfilingService: Using CPU profile type from configuration"));
      const h = tnn(this.productService),
        {
          arch: p,
          type: g
        } = await this.nativeHostService.getOSProperties(),
        f = {
          capture_id: e,
          release_channel: h,
          channel: h,
          profile_config_id: r.id,
          vscode_version: this.productService.version,
          "git.commit.sha": this.productService.realCommit ?? "unknown",
          "git.commit.sha_mangled": this.productService.commit ?? "unknown",
          profile_type: l === mit.ALLOCATION ? "heap" : "cpu",
          filename: du(t),
          bcId: s ?? "unknown",
          "os.platform": g,
          "os.arch": p
        },
        v = Math.floor(i / 1e3),
        b = Math.round(i % 1e3 * 1e6) | 0,
        y = new I9t({
          seconds: BigInt(v),
          nanos: b
        }),
        w = new QEo({
          timestamp: Mr.fromDate(new Date(n)),
          duration: y,
          profileData: c,
          profileConfigId: r.id,
          profileKind: l,
          tags: f
        }),
        E = new tIo({
          profiles: [w]
        });
      if (Dc.localMode) {
        this.logService.debug("ContinuousProfilingService: skipping profile upload in local mode"), this._profileCaptureStatusChangeEvent.fire({
          state: "uploaded",
          captureId: e
        });
        return;
      }
      this.logService.debug(`ContinuousProfilingService: submitting profile ${e} to backend`);
      const A = await (await this._profilingServiceClient.get()).submitProfile(E);
      this.logService.debug(`ContinuousProfilingService: successfully submitted profile ${e}, server assigned ID(s): ${A.profileIds.join(", ")}`), this._profileCaptureStatusChangeEvent.fire({
        state: "uploaded",
        captureId: e
      });
    } catch (o) {
      throw o;
    } finally {
      try {
        const o = Ae.file(t);
        (await this.fileService.exists(o)) && (await this.fileService.del(o), this.logService.debug(`ContinuousProfilingService: Deleted uploaded profile file ${t}`));
      } catch (o) {
        const a = Ae.file(t);
        (await this.fileService.exists(a)) && this.logService.warn(`ContinuousProfilingService: Failed to delete profile file ${t}.`, o);
      }
    }
  }
  _scheduleProfiles(e) {
    this.logService.debug(`ContinuousProfilingService: Re-scheduling ${e.length} profiles based on new configuration.`), this._scheduledProfiles.clearAndDisposeAll();
    for (const t of e) this._createTimerForSchedule(t);
    this.logService.debug(`ContinuousProfilingService: Scheduling complete. ${this._scheduledProfiles.size} timers active.`);
  }
  _createTimerForSchedule(e) {
    const t = this._profileConfigs.find(c => c.id === e.configId);
    if (!t) {
      this.logService.warn(`ContinuousProfilingService: profile config ${e.configId} not found for schedule ${e.id}`);
      return;
    }
    const n = e.activityTimeout ?? 0,
      i = () => {
        if (!this._configFetched) {
          this.logService.debug(`ContinuousProfilingService: Skipping scheduled profile ${e.id} - configuration not fetched`);
          return;
        }
        if (this._isPrivacyMode) {
          this.logService.debug(`ContinuousProfilingService: Skipping scheduled profile ${e.id} - privacy mode enabled`);
          return;
        }
        if (n !== -1 && !this.hostService.hasFocus) {
          const c = this._lastFocusTimestamp,
            u = (Date.now() - c) / 1e3;
          if (u > n) {
            this.logService.debug(`ContinuousProfilingService: Skipping scheduled profile ${e.id} - window not focused and idle time (${u.toFixed(1)}s) exceeds activity timeout (${n}s)`);
            return;
          }
        }
        this._captureScheduledProfile(e, t);
      },
      r = e.schedule.interval * 1e3,
      s = Math.floor(r * (.5 + Math.random() * .5)),
      o = new We(),
      a = rn.setTimeout(() => {
        i();
        const c = new CI();
        c.cancelAndSet(i, r, rn), o.add(c);
      }, s);
    o.add(en(() => rn.clearTimeout(a))), this._scheduledProfiles.set(e.id, o), this.logService.debug(`ContinuousProfilingService: Scheduled profile ${e.id} with interval ${e.schedule.interval}s, duration ${e.schedule.duration}s, activityTimeout: ${n}s, jitter: ${s}ms`);
  }
  async _captureScheduledProfile(e, t) {
    try {
      this.logService.debug(`ContinuousProfilingService: Starting scheduled profile capture (${e.id})`);
      const n = {
        duration: e.schedule.duration,
        processType: e.process,
        processId: 0,
        profileConfig: t
      };
      await this.captureProfile(n);
    } catch (n) {
      this.logService.error("ContinuousProfilingService: error capturing scheduled profile", n);
    }
  }
  async setProfileConfigs(e) {
    this._profileConfigs = e;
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
D6a = re([C(0, YN), C(1, Gn), C(2, Ko), C(3, Mi), C(4, wt), C(5, KS), C(6, Xs), C(7, ec), C(8, yd)], D6a), un(wti, D6a, 1), I(), ut(), ut(), Uu(), ni(), jc(), tr(), bp(), Xn(), pr(), ms(), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.developer.captureProfile",
      title: De(5302, "Capture Performance Profile"),
      category: Kn.Developer,
      f1: !0
    });
  }
  async run(t) {
    const n = t.get(wti),
      i = t.get(Mc),
      r = t.get(Om),
      s = t.get(Gn),
      o = t.get(pi);
    (await i.confirm({
      message: k(5293, null),
      detail: k(5294, null),
      primaryButton: k(5295, null),
      cancelButton: k(5296, null)
    })).confirmed && (await r.withProgress({
      location: 10,
      title: k(5297, null)
    }, async () => {
      try {
        s.info("ContinuousProfilingContribution: Starting manual profile capture");
        const c = await n.captureProfile({
          processType: "renderer",
          processId: X2.pid,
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
        c ? (o.info(k(5298, null, c)), s.info(`ContinuousProfilingContribution: Profile triggered with ID: ${c}`)) : (o.error(k(5299, null)), s.error("ContinuousProfilingContribution: Failed to start profile"));
      } catch (c) {
        o.error(k(5300, null, c.message)), s.error("ContinuousProfilingContribution: Error starting profile", c);
      }
    }));
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.developer.showProfilingStatus",
      title: De(5303, "Show Performance Profiling Status"),
      category: Kn.Developer,
      f1: !0
    });
  }
  async run(t) {
    const n = t.get(pi),
      i = t.get(wti),
      r = i.getActiveProfiles() || 0,
      s = i.getScheduledProfiles() || 0,
      o = i.getIsPrivacyMode() || !1;
    n.info(k(5301, null, o ? "enabled (profiling forbidden)" : "disabled (profiling allowed)", r, s));
  }
});
var Can = class {
  constructor(e) {
    this.continuousProfilingService = e, Can.INSTANCE = this;
  }
  dispose() {
    Can.INSTANCE = null;
  }
};
Can.INSTANCE = null, Can = re([C(0, wti)], Can);
var Chw = yn.as(Mu.Workbench);
Chw.registerWorkbenchContribution(Can, 4), I(), we(), Qt(), ms(), pr(), Xn(), ro(), M1(), jc(), Zp(), tc(), bp(), di(), tr(), wo(), Tp(), Lk(), fv(), ut(), Uu(), ni(), wi(), Ks(), Bg(), ES(), ea(), I(), we();
var Thw = 2,
  Ehw = class extends Ee {
    constructor(e) {
      super(), this._readUsedHeapBytes = e, this._gcsSurvived = 0, this._unregisterToken = {}, this._registry = new FinalizationRegistry(t => this._onCollected(t)), this._register(en(() => this._registry.unregister(this._unregisterToken))), this._arm();
    }
    liveBytes(e) {
      if (this._postMajorGcHeapBytes !== void 0) return this._postMajorGcHeapBytes + Math.max(0, e - this._readUsedHeapBytes());
    }
    _arm() {
      this._sentinel = {}, this._gcsSurvived = 0, this._registry.register({}, "probe", this._unregisterToken);
    }
    _onCollected(e) {
      if (e === "sentinel") {
        this._postMajorGcHeapBytes = this._readUsedHeapBytes(), this._arm();
        return;
      }
      if (this._gcsSurvived++, this._gcsSurvived < Thw) {
        this._registry.register({}, "probe", this._unregisterToken);
        return;
      }
      const t = this._sentinel;
      t && (this._sentinel = void 0, this._registry.register(t, "sentinel", this._unregisterToken));
    }
  },
  m3e = 1024;
function Ihw(e) {
  return {
    totalHeapSizeBytes: e.totalHeapSize * m3e,
    totalHeapSizeExecutableBytes: e.totalHeapSizeExecutable * m3e,
    totalPhysicalSizeBytes: e.totalPhysicalSize * m3e,
    totalAvailableSizeBytes: e.totalAvailableSize * m3e,
    usedHeapSizeBytes: e.usedHeapSize * m3e,
    heapSizeLimitBytes: e.heapSizeLimit * m3e,
    mallocedMemoryBytes: e.mallocedMemory * m3e,
    peakMallocedMemoryBytes: e.peakMallocedMemory * m3e
  };
}
var gqm = class yig extends vt {
  constructor() {
    super({
      id: yig.ID,
      title: De(7707, "Capture and Upload Renderer Heap Snapshot"),
      category: Kn.Developer,
      f1: !0
    });
  }
  async run(t) {
    await t.get(Wn).executeCommand("memoryMonitor.triggerManualSnapshot");
  }
};
gqm.ID = "developer.captureAndUploadRendererHeapSnapshot";
var xhw = gqm;
Ye(xhw);