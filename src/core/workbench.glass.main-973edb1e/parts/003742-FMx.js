function FMx(t) {
  let e = 0,
    n = 0,
    i = 0;
  const r = new Map(),
    s = [...t.lowWindowEndTimesMs].sort((a, l) => a - l);
  for (const a of t.records) {
    a.endTimeMs >= t.nowMs - t.trailingMs && (e += a.blockingDurationMs);
    let l = 0,
      c = Number.NEGATIVE_INFINITY;
    for (const h of s) {
      const p = Math.max(a.startTimeMs, h - t.windowSpanMs, c),
        f = Math.min(a.endTimeMs, h);
      f > p && (l += f - p, c = f);
    }
    if (l === 0) continue;
    n += 1, i += l;
    const u = a.endTimeMs - a.startTimeMs,
      d = u > 0 ? l / u : 0;
    for (const h of a.scripts) {
      const p = `${h.sourceURL}
${h.sourceFunctionName}
${h.sourceCharPosition}`;
      let f = r.get(p);
      f === void 0 && (f = {
        sourceURL: h.sourceURL,
        sourceFunctionName: h.sourceFunctionName,
        sourceCharPosition: h.sourceCharPosition,
        sumMs: 0,
        blockingMs: 0,
        forcedStyleAndLayoutMs: 0,
        count: 0
      }, r.set(p, f)), f.sumMs += h.durationMs * d, f.blockingMs += Math.max(0, h.durationMs - DMx) * d, f.forcedStyleAndLayoutMs += h.forcedStyleAndLayoutMs * d, f.count += 1;
    }
  }
  const o = [...r.values()].sort((a, l) => l.sumMs - a.sumMs).slice(0, MMx).map(a => ({
    ...a,
    sumMs: Math.round(a.sumMs),
    blockingMs: Math.round(a.blockingMs),
    forcedStyleAndLayoutMs: Math.round(a.forcedStyleAndLayoutMs)
  }));
  return {
    loafCount: n,
    loafCoveredMs: Math.round(i),
    tbtMs: Math.round(e),
    topScripts: o
  };
}
var BMx = class {
    constructor(t) {
      this.dropWindows = [], this.cooldownUntilMs = 0, this.minFps = t.minFps, this.maxDrops = t.maxDrops, this.intervalMs = t.intervalMs;
    }
    onWindow(t, e, n) {
      if (t >= this.minFps) return;
      const i = e - this.intervalMs;
      if (this.dropWindows = this.dropWindows.filter(s => s.timeMs > i), this.dropWindows.push({
        timeMs: e,
        frameDelayHistogram: n
      }), e < this.cooldownUntilMs || this.dropWindows.length <= this.maxDrops) return;
      const r = this.dropWindows;
      return this.dropWindows = [], this.cooldownUntilMs = e + this.intervalMs, {
        dropCount: r.length,
        frameDelayHistogram: NMx(r.map(s => s.frameDelayHistogram)),
        lowWindowEndTimesMs: r.map(s => s.timeMs)
      };
    }
    reset() {
      this.dropWindows = [], this.cooldownUntilMs = 0;
    }
  },
  UMx = 10,
  jMx = 3;
function $Mx(t, e) {
  let n = 0,
    i = 0,
    r = 0,
    s = 0,
    o = 0,
    a = 0;
  const l = [],
    c = t.filter(u => u.residentBubbleCount > 0).sort((u, d) => d.residentBubbleCount - u.residentBubbleCount).slice(0, jMx);
  for (const u of t) u.isGenerating && (n++, u.isCloudAgent && i++, u.isSubagent && r++, l.length < UMx && l.push(u.composerId)), u.isBlocked && s++, o += u.residentBubbleCount, a += u.residentTextLength;
  return {
    loadedCount: t.length,
    generatingCount: n,
    generatingCloudCount: i,
    generatingSubagentCount: r,
    generatingIds: l.join(","),
    focusedIsGenerating: e,
    blockedOnDecisionCount: s,
    residentBubbleCount: o,
    residentTextLength: a,
    topResidentIds: c.map(u => u.composerId).join(","),
    topResidentBubbleCounts: c.map(u => String(u.residentBubbleCount)).join(","),
    maxResidentBubbleCount: c[0]?.residentBubbleCount ?? 0
  };
}
var HMx = class {
    constructor(t) {
      this.intervalMs = t.intervalMs, this.sampleRate = t.sampleRate, this.random = t.random ?? Math.random;
    }
    onWindow(t) {
      return this.sampleRate <= 0 ? !1 : this.nextDueMs === void 0 ? (this.nextDueMs = t + this.intervalMs, !1) : t < this.nextDueMs ? !1 : (this.nextDueMs = t + this.intervalMs, this.random() < this.sampleRate);
    }
  },
  bcu = class extends at {
    constructor(t, e, n, i, r, s, o, a, l) {
      super(), this.experimentService = t, this.cursorAuthService = e, this.metricsService = n, this.composerDataService = i, this.backgroundComposerDataService = r, this.glassChatPopoutService = s, this.glassActiveAgentService = o, this.agentRepositoryService = a, this.processMainService = l, this._activationDisposables = this._register(new Pt()), this._lastSampleSequence = 0, this._skipNextVisibleSample = !1, this._loafRecords = [], this._active = !1;
      const c = this.experimentService.getDynamicConfigParamProperty(sWn, "enabled"),
        u = this.experimentService.getDynamicConfigParamProperty(sWn, "min_fps"),
        d = this.experimentService.getDynamicConfigParamProperty(sWn, "max_drops_per_interval"),
        h = this.experimentService.getDynamicConfigParamProperty(sWn, "interval_sec"),
        p = this.experimentService.getDynamicConfigParamProperty(sWn, "baseline_interval_sec"),
        f = this.experimentService.getDynamicConfigParamProperty(sWn, "baseline_sample_rate");
      this._enabled = c.nonReactive() ?? !1, this._minFps = oWn(u.nonReactive(), IJb), this._maxDropsPerInterval = MJb(d.nonReactive(), xJb), this._intervalSec = oWn(h.nonReactive(), AJb), this._baselineIntervalSec = oWn(p.nonReactive(), RJb), this._baselineSampleRate = PJb(f.nonReactive(), 0), this._register(c.event(g => {
        this._enabled = g ?? !1, this._updateActivation();
      })), this._register(u.event(g => {
        this._minFps = oWn(g, IJb), this._recreateTracker();
      })), this._register(d.event(g => {
        this._maxDropsPerInterval = MJb(g, xJb), this._recreateTracker();
      })), this._register(h.event(g => {
        this._intervalSec = oWn(g, AJb), this._recreateTracker();
      })), this._register(p.event(g => {
        const _ = oWn(g, RJb);
        _ !== this._baselineIntervalSec && (this._baselineIntervalSec = _, this._recreateBaselineSampler());
      })), this._register(f.event(g => {
        const _ = PJb(g, 0);
        _ !== this._baselineSampleRate && (this._baselineSampleRate = _, this._recreateBaselineSampler());
      })), this._register(this.cursorAuthService.onDidPotentiallyChangePrivacyMode(() => {
        this._updateActivation();
      })), this._updateActivation();
    }
    _updateActivation() {
      const t = this._enabled && !this.cursorAuthService.privacyMode();
      t !== this._active && (this._active = t, t ? this._activate() : (this._activationDisposables.clear(), this._tracker = void 0, this._baselineSampler = void 0));
    }
    _activate() {
      this._tracker = this._createTracker(), this._baselineSampler = this._createBaselineSampler(), this._skipNextVisibleSample = !0, yQ.acquire(), this._activationDisposables.add(On(() => yQ.release())), this._lastSampleSequence = yQ.getSnapshot().sampleSequence, this._activationDisposables.add(On(yQ.subscribe(() => this._onSample()))), this._setupLoafObserver(), this._activationDisposables.add(si(Ut.document, "visibilitychange", () => {
        this._tracker?.reset(), this._skipNextVisibleSample = !0;
      }));
    }
    _setupLoafObserver() {
      const t = Ut.PerformanceObserver;
      if (!t || !t.supportedEntryTypes?.includes("long-animation-frame")) return;
      const e = new t(n => {
        this._ingestLoafEntries(n.getEntries());
      });
      try {
        e.observe({
          type: "long-animation-frame",
          buffered: !0
        });
      } catch {
        return;
      }
      this._loafObserver = e, this._activationDisposables.add(On(() => {
        e.disconnect(), this._loafObserver = void 0, this._loafRecords = [];
      }));
    }
    _ingestLoafEntries(t) {
      for (const e of t) this._loafRecords.push(LMx(e));
      OMx(this._loafRecords, performance.now(), this._intervalSec * 1e3, PMx);
    }
    _createTracker() {
      return new BMx({
        minFps: this._minFps,
        maxDrops: this._maxDropsPerInterval,
        intervalMs: this._intervalSec * 1e3
      });
    }
    _recreateTracker() {
      this._active && (this._tracker = this._createTracker());
    }
    _createBaselineSampler() {
      return new HMx({
        intervalMs: this._baselineIntervalSec * 1e3,
        sampleRate: this._baselineSampleRate
      });
    }
    _recreateBaselineSampler() {
      this._active && (this._baselineSampler = this._createBaselineSampler());
    }
    _onSample() {
      const t = this._tracker;
      if (t === void 0) return;
      const e = yQ.getSnapshot();
      if (e.sampleSequence === this._lastSampleSequence || (this._lastSampleSequence = e.sampleSequence, Ut.document.visibilityState !== "visible")) return;
      if (this._skipNextVisibleSample) {
        this._skipNextVisibleSample = !1;
        return;
      }
      const n = performance.now(),
        i = t.onWindow(e.fps, n, e.frameDelayHistogram);
      i !== void 0 && this._report(e, i), this._baselineSampler !== void 0 && this._baselineSampler.onWindow(n) && this._reportBaseline(e);
    }
    async _collectWebviewAttribution() {
      const t = {
        webviewGuestCount: Ut.document.querySelectorAll("webview").length
      };
      try {
        const {
          webviewGuests: e
        } = await this.processMainService.getRendererProcessInventory();
        t.webviewProcessCount = e.processCount, t.webviewWorkingSetBytes = e.workingSetKb * 1024, e.cpuPercent !== void 0 && (t.webviewCpuPercent = wQ(e.cpuPercent));
      } catch {}
      return t;
    }
    _collectComposerActivity() {
      return ws(() => {
        const t = this.composerDataService.getComposerRetentionSnapshot(),
          e = this._resolveFocusedComposerId(),
          n = t.map(o => o.composerId);
        e && n.push(e);
        const i = Vl0(this.composerDataService, this.backgroundComposerDataService, n),
          r = e ? i.get(e)?.isGenerating ?? !1 : !1,
          s = t.map(o => {
            const a = i.get(o.composerId);
            return {
              composerId: o.composerId,
              isGenerating: a?.isGenerating ?? !1,
              isBlocked: a?.isBlocked ?? !1,
              isSubagent: a?.isSubagent === !0,
              isCloudAgent: a?.isCloudAgent === !0,
              residentBubbleCount: o.residentBubbleCount,
              residentTextLength: o.residentTextLength
            };
          });
        return $Mx(s, r);
      });
    }
    _resolveFocusedComposerId() {
      const t = this.glassActiveAgentService.getActiveAgentId();
      if (t) {
        const e = FKt(this.agentRepositoryService, t, n => n.composerId);
        if (e !== void 0) return e;
      }
      return this.composerDataService.selectedComposerIdIfAvailable;
    }
    async _report(t, e) {
      const n = performance.now(),
        i = rou();
      this._loafObserver !== void 0 && this._ingestLoafEntries(this._loafObserver.takeRecords());
      const r = FMx({
          records: this._loafRecords,
          lowWindowEndTimesMs: e.lowWindowEndTimesMs,
          windowSpanMs: Fqb,
          nowMs: n,
          trailingMs: this._intervalSec * 1e3
        }),
        s = this._collectComposerActivity(),
        o = hcu(),
        a = new Error(`Glass FPS below threshold: ${t.fps} fps, ${e.dropCount} low windows in ${this._intervalSec}s`);
      a.name = "GlassFpsBelowThreshold";
      const l = e.frameDelayHistogram,
        c = {
          fps: t.fps,
          minFps: this._minFps,
          dropCount: e.dropCount,
          maxDropsPerInterval: this._maxDropsPerInterval,
          intervalSec: this._intervalSec,
          jankPercent: wQ(t.jankPercent),
          maxFrameDelayMs: wQ(t.maxFrameDelayMs),
          heapUsedBytes: wQ(t.heapUsedBytes),
          solidObserverCount: wQ(t.solidObserverCount),
          frameDelayLe33Count: wQ(l.le33Count),
          frameDelay33To100Count: wQ(l.from33To100Count),
          frameDelay100To250Count: wQ(l.from100To250Count),
          frameDelayGt250Count: wQ(l.gt250Count),
          loafCount: r.loafCount,
          loafCoveredMs: r.loafCoveredMs,
          tbtMs: r.tbtMs,
          composerLoadedCount: s.loadedCount,
          composerGeneratingCount: s.generatingCount,
          composerGeneratingCloudCount: s.generatingCloudCount,
          composerGeneratingSubagentCount: s.generatingSubagentCount,
          composerGeneratingIds: s.generatingIds,
          composerFocusedIsGenerating: s.focusedIsGenerating,
          composerBlockedOnDecisionCount: s.blockedOnDecisionCount,
          composerResidentBubbleCount: s.residentBubbleCount,
          composerResidentTextLength: s.residentTextLength,
          composerTopResidentIds: s.topResidentIds,
          composerTopResidentBubbleCounts: s.topResidentBubbleCounts,
          composerMaxResidentBubbleCount: s.maxResidentBubbleCount,
          chatPopoutCount: this.glassChatPopoutService.getOpenChatPopoutCount(),
          mainWindowVisible: Ut.document.visibilityState === "visible"
        };
      r.topScripts.forEach((h, p) => {
        c[`loafTopScript${p + 1}`] = h;
      });
      const [u, d] = await Promise.all([i, this._collectWebviewAttribution()]);
      c.processRssBytes = wQ(u), Object.assign(c, d), M3(a, {
        captureContext: {
          fingerprint: ["glass-fps-below-threshold"],
          tags: {
            client_error_type: "glass_fps_below_threshold",
            window_kind: "drop",
            surface_kind: o
          },
          extra: c
        }
      }), this.metricsService.distribution({
        stat: "glass.fps.below_threshold",
        value: e.dropCount,
        tags: {
          surface_kind: o
        }
      }), this.metricsService.distribution({
        stat: "glass.fps.window",
        value: t.fps,
        tags: {
          window_kind: "drop",
          surface_kind: o
        }
      });
    }
    async _reportBaseline(t) {
      const e = hcu(),
        n = new Error(`Glass FPS baseline: ${t.fps} fps`);
      n.name = "GlassFpsBaseline";
      const i = t.frameDelayHistogram,
        [r, s] = await Promise.all([rou(), this._collectWebviewAttribution()]);
      M3(n, {
        captureContext: {
          fingerprint: ["glass-fps-baseline"],
          tags: {
            client_error_type: "glass_fps_baseline",
            window_kind: "baseline",
            surface_kind: e
          },
          extra: {
            fps: t.fps,
            minFps: this._minFps,
            baselineIntervalSec: this._baselineIntervalSec,
            baselineSampleRate: this._baselineSampleRate,
            jankPercent: wQ(t.jankPercent),
            maxFrameDelayMs: wQ(t.maxFrameDelayMs),
            heapUsedBytes: wQ(t.heapUsedBytes),
            processRssBytes: wQ(r),
            solidObserverCount: wQ(t.solidObserverCount),
            frameDelayLe33Count: wQ(i.le33Count),
            frameDelay33To100Count: wQ(i.from33To100Count),
            frameDelay100To250Count: wQ(i.from100To250Count),
            frameDelayGt250Count: wQ(i.gt250Count),
            ...s
          }
        }
      }), this.metricsService.distribution({
        stat: "glass.fps.window",
        value: t.fps,
        tags: {
          window_kind: "baseline",
          surface_kind: e
        }
      });
    }
  };
bcu = Ae([F(0, Pr), F(1, ts), F(2, Mh), F(3, no), F(4, RA), F(5, z1e), F(6, Jp), F(7, oa), F(8, _Ne)], bcu), Cn(EJb, bcu, 1, 1);
var ycu = class {
  constructor(t) {}
};
ycu = Ae([F(0, EJb)], ycu), Wo("glass.fpsMonitor", ycu, Ho.Eventually), E(), sa(), PO_(), fu();
var Scu = class {
  constructor(t) {
    YgT(t);
  }
};
Scu = Ae([F(0, Vu)], Scu), Wo("glass.prChecksCacheSweep", Scu, Ho.Eventually), E(), Ve(), sa(), WG(), Dw();
var kcu = class extends at {
  constructor(t, e) {
    super(), this._register(t.onEmitted("migrationHandoffRequested", ({
      oldAgentId: n,
      newAgentId: i
    }) => e.moveAgent({
      fromAgentId: n,
      toAgentId: i
    }))), this._register(t.onEmitted("migrationRollbackRequested", ({
      failedAgentId: n,
      restoredAgentId: i
    }) => e.moveAgent({
      fromAgentId: n,
      toAgentId: i
    })));
  }
};
kcu = Ae([F(0, ll), F(1, HG)], kcu), Wo("glass.realtimeVoiceAgentMove", kcu, Ho.BlockRestore), E(), Ve(), Qc(), wu(), sa(), K9i(), jc(), thc(), Rs(), Cu(), fu();
var WMx = "glassRemoteControlKeepAwakeWhilePluggedIn",
  wcu = class extends at {
    constructor(t, e, n, i, r) {
      super(), this._aiService = e, this._keepAwakeService = n, this._logService = i, this._cursorAuthenticationService = r, this._disposed = !1, this._settingEnabled = !1, this._remoteControlEnabled = !1, this._remoteControlFetchToken = 0, this._privacyModeFetched = !1, this._register(On(() => {
        this._disposed = !0;
      }));
      const s = this._register(tp(t, WMx));
      this._register(eh(o => {
        this._settingEnabled = s.read(o), this._reconcile();
      })), this._register(aFn.onDidChange(o => {
        this._remoteControlFetchToken++, this._remoteControlEnabled = o, this._reconcile();
      })), this._register(vC.onDidChange(() => this._reconcile())), this._register(this._cursorAuthenticationService.onDidPotentiallyChangePrivacyMode(() => {
        this._privacyModeFetched = !0, this._reconcile();
      })), this._cursorAuthenticationService.awaitInitialPrivacyModeFetch().then(() => {
        this._disposed || (this._privacyModeFetched = !0, this._reconcile());
      }), this._fetchRemoteControlEnabled();
    }
    _reconcile() {
      if (this._disposed) return;
      const t = this._remoteControlEnabled && (!this._privacyModeFetched || this._cursorAuthenticationService.isBackgroundComposerEnabled()),
        e = this._settingEnabled && (t || vC.enrolled);
      this._keepAwakeService.setKeepAwakeWhilePluggedIn(e);
    }
    _fetchRemoteControlEnabled() {
      const t = ++this._remoteControlFetchToken;
      (async () => {
        try {
          const e = await this._aiService.getBackgroundComposerUserSettings();
          if (this._disposed || t !== this._remoteControlFetchToken) return;
          this._remoteControlEnabled = e.remoteControlEnabled === !0, this._reconcile();
        } catch (e) {
          if (this._disposed || t !== this._remoteControlFetchToken) return;
          this._remoteControlEnabled = !1, this._reconcile(), this._logService.warn(`[remote-control-keep-awake] failed to load remote control setting: ${e instanceof Error ? e.message : String(e)}`);
        }
      })();
    }
  };
wcu = Ae([F(0, Vu), F(1, Ql), F(2, MZb), F(3, Lc), F(4, ts)], wcu), Wo("glass.remoteControlKeepAwakeSettingContribution", wcu, Ho.Eventually, {
  skipIdleQueue: !0
}), E(), s0(), A_(), pDs(), IR(), xc();
var DJb = ft.or(ch, Sm);
Ir({
  id: "skillMigration.forceBanner",
  title: "Force Skill Migration Banner",
  icon: "sparkle",
  glassCategory: "Developer",
  keywords: ["skill", "skills", "migration", "banner", "agent store", "sync"],
  f1: {
    when: DJb
  },
  run: async t => {
    await A4b({
      notificationService: t.get(el),
      skillMigrationService: t.get(UDe)
    });
  }
}), Ir({
  id: "skillMigration.clearForcedBanner",
  title: "Clear Forced Skill Migration Banner",
  icon: "trash",
  glassCategory: "Developer",
  keywords: ["skill", "skills", "migration", "banner", "agent store", "sync"],
  f1: {
    when: DJb
  },
  run: async t => {
    await R4b({
      notificationService: t.get(el),
      skillMigrationService: t.get(UDe)
    });
  }
}), E(), bi(), s0(), SDe(), sa(), gDn();
var Ccu = class {
  constructor(t, e) {
    gU.getXtermConstructor(t.vscodeService, e.vscodeService).then(void 0, Sr);
  }
};
Ccu = Ae([F(0, Pye), F(1, QD)], Ccu), Wo("glass.terminalWarmup", Ccu, Ho.Eventually), E(), Xn(), Ve(), Un(), kce();
var Tcu = class extends at {
  constructor(t) {
    super(), this.glassModalService = t, this.promptQueue = new pAe(), this.pendingByPaths = new Map(), this.displacementGeneration = 0, this.nextPromptId = 0;
  }
  prompt(t) {
    const e = JSON.stringify([...t.workspacePaths].sort()),
      n = this.pendingByPaths.get(e);
    if (n) return n;
    const i = this.displacementGeneration,
      r = this.promptQueue.queue(() => i === this.displacementGeneration ? this.showPrompt(t) : Promise.resolve("dismissed")).finally(() => {
        this.pendingByPaths.get(e) === r && this.pendingByPaths.delete(e);
      });
    return this.pendingByPaths.set(e, r), r;
  }
  showPrompt(t) {
    return new Promise(e => {
      let n = !1;
      const i = (r, s) => {
        n || (n = !0, s && this.glassModalService.closeModal("workspace-trust"), e(r));
      };
      this.glassModalService.openModal("workspace-trust", {
        promptId: this.nextPromptId++,
        workspacePaths: t.workspacePaths,
        onResolve: r => i(r, !0),
        onClose: () => {
          this.displacementGeneration++, i("dismissed", !1);
        }
      });
    });
  }
};
Tcu = Ae([F(0, Nw)], Tcu), Cn(kJs, Tcu, 1, 1), ul(), sVt(), Ja(), rnn(), E(), Ve(), Un(), kt();
var NJb = Qn("glassLanguageConfigurationService"),
  Ecu = class extends at {
    constructor(t) {
      super(), this._register(t.createInstance(tzi));
    }
  };
Ecu = Ae([F(0, _n)], Ecu), Cn(NJb, Ecu, 0, 0), E();
var Fno = new Map([["files.simpleDialog.enable", !1], ["workbench.colorCustomizations", {}]]),
  GMx = class {
    constructor(t) {
      this.delegate = t, this.onDidChangeConfiguration = t.onDidChangeConfiguration, this.onDidChangeRestrictedSettings = t.onDidChangeRestrictedSettings;
    }
    get restrictedSettings() {
      return this.delegate.restrictedSettings;
    }
    get isDisposed() {
      return this.delegate.isDisposed === !0;
    }
    hasCachedConfigurationDefaultsOverrides() {
      return this.delegate.hasCachedConfigurationDefaultsOverrides();
    }
    getConfigurationData() {
      return this.delegate.getConfigurationData();
    }
    getValue(t, e) {
      return typeof t == "string" && Fno.has(t) ? Fno.get(t) : this.delegate.getValue(t, e);
    }
    updateValue(t, e, n, i, r) {
      return this.delegate.updateValue(t, e, n, i, r);
    }
    inspect(t, e) {
      return Fno.has(t) ? {
        ...this.delegate.inspect(t, e),
        value: Fno.get(t)
      } : this.delegate.inspect(t, e);
    }
    reloadConfiguration(t) {
      return this.delegate.reloadConfiguration(t);
    }
    keys() {
      return this.delegate.keys();
    }
    whenRemoteConfigurationLoaded() {
      return this.delegate.whenRemoteConfigurationLoaded();
    }
    initialize(t) {
      return this.delegate.initialize(t);
    }
    isSettingAppliedForAllProfiles(t) {
      return this.delegate.isSettingAppliedForAllProfiles(t);
    }
    acquireInstantiationService(t) {
      this.delegate.acquireInstantiationService?.(t);
    }
  };
E(), Ns(), mp(), ba(), EYe(), EL(), ux(), Ri(), ta(), By(), E();
var qMx = new Set(["rust-lang.rust-analyzer"]);
function zMx(t) {
  if (t?.some(e => e.startsWith("workspaceContains:"))) return t.filter(e => !e.startsWith("workspaceContains:"));
}
function VMx(t) {
  if (!qMx.has(t.identifier.id.toLowerCase())) return t;
  const e = zMx(t.manifest.activationEvents);
  return e ? {
    ...t,
    manifest: {
      ...t.manifest,
      activationEvents: e
    }
  } : t;
}
vv(), kt(), Iin(), Ja(), AM(), jm(), zv(), Sd(), qx(), ybe(), Wde(), rp(), bs(), FA(), Ype(), uI(), kTt(), NTe(), d5(), E(), qn(), Ns(), fo(), bi(), Yi(), uP(), Ri(), Lt(), Wm(), ss(), ds(), ur(), _d(), By(), M0(), fs(), Un(), kt(), Xi(), Gs(), kc(), au(), AM(), ape(), zv(), wr(), qx(), FA(), E(), qn(), oVo(), Ns(), Xn(), za(), bi(), qt(), Ve(), Yi(), Ri(), Rr(), Sn(), ta(), Lt(), ym(), Xf(), ED(), Xi(), au(), er(), zv(), wV(), g_(), s2(), wr(), mp(), _L(), _le(), uI(), E(), za(), Ri();
var lWn = (t => (t[t.Desktop = 1] = "Desktop", t[t.Web = 2] = "Web", t))(lWn || {}),
  KMx = new Set([3221226091, 1073807364]);
function YMx(t) {
  return t >>> 0;
}
function LJb(t) {
  return t == null ? !1 : KMx.has(YMx(t));
}
function XMx({
  status: t,
  os: e
}) {
  return e === Ju.Windows || t <= 255 || t > 65280 || (t & 255) !== 0 ? t : t >> 8;
}
function OJb(t) {
  const e = Ar.alloc(1);
  switch (t) {
    case 0:
      e.writeUInt8(1, 0);
      break;
    case 1:
      e.writeUInt8(2, 0);
      break;
    case 2:
      e.writeUInt8(3, 0);
      break;
  }
  return e;
}
function cWn(t, e) {
  if (t.byteLength !== 1) return !1;
  switch (t.readUInt8(0)) {
    case 1:
      return e === 0;
    case 2:
      return e === 1;
    case 3:
      return e === 2;
    default:
      return !1;
  }
}
var Icu = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p) {
    super(), this.runningLocation = t, this.startup = e, this._initDataProvider = n, this._telemetryService = i, this._contextService = r, this._labelService = s, this._logService = o, this._loggerService = a, this._environmentService = l, this._userDataProfilesService = c, this._productService = u, this._layoutService = d, this._storageService = h, this._privateInferenceEnablementService = p, this.pid = null, this.remoteAuthority = null, this.role = void 0, this.extensions = null, this._onDidExit = this._register(new Ze()), this.onExit = this._onDidExit.event, this._isTerminating = !1, this._protocolPromise = null, this._protocol = null, this._extensionHostLogsLocation = js(this._environmentService.extHostLogsPath, "webWorker");
  }
  async _getWebWorkerExtensionHostIframeSrc() {
    const t = new URLSearchParams();
    this._environmentService.debugExtensionHost && this._environmentService.debugRenderer && t.set("debugged", "1"), Tei.addSearchParam(t, !0, !0);
    const e = `?${t.toString()}`,
      n = "vs/workbench/services/extensions/worker/webWorkerExtensionHostIframe.html";
    if (ih) {
      const r = this._productService.webEndpointUrlTemplate,
        s = this._productService.commit,
        o = this._productService.quality;
      if (r && s && o) {
        const a = "webWorkerExtensionHostIframeStableOriginUUID";
        let l = this._storageService.get(a, 1);
        typeof l > "u" && (l = xi(), this._storageService.store(a, l, 1, 1));
        const c = await _Yd(Ut.origin, l),
          u = r.replace("{{uuid}}", `v--${c}`).replace("{{commit}}", s).replace("{{quality}}", o),
          d = new URL(`${u}/out/${n}${e}`);
        return d.searchParams.set("parentOrigin", Ut.origin), d.searchParams.set("salt", l), d.toString();
      }
      console.warn("The web worker extension host is started in a same-origin iframe!");
    }
    return `${Gp.asBrowserUri(n).toString(!0)}${e}`;
  }
  async start() {
    return this._protocolPromise || (this._protocolPromise = this._startInsideIframe(), this._protocolPromise.then(t => this._protocol = t)), this._protocolPromise;
  }
  async _startInsideIframe() {
    const t = await this._getWebWorkerExtensionHostIframeSrc(),
      e = this._register(new Ze()),
      n = document.createElement("iframe");
    n.setAttribute("class", "web-worker-ext-host-iframe"), n.setAttribute("sandbox", "allow-scripts allow-same-origin"), n.setAttribute("allow", "usb; serial; hid; cross-origin-isolated;"), n.setAttribute("aria-hidden", "true"), n.style.display = "none";
    const i = xi();
    n.setAttribute("src", `${t}&vscodeWebWorkerExtHostId=${i}`);
    const r = new b8();
    let s,
      o = null,
      a = !1,
      l = null;
    const c = (f, g, _) => {
        M3(f, {
          captureContext: {
            tags: {
              client_error_type: "local_web_worker_startup_failure",
              extension_host_kind: "LocalWebWorker",
              extension_host_startup: String(this.startup),
              extension_host_affinity: String(this.runningLocation.affinity)
            },
            extra: {
              iframeSrc: t,
              vscodeWebWorkerExtHostId: i,
              exitCode: g,
              startup: this.startup,
              runningLocation: this.runningLocation.asString(),
              remoteAuthority: this._environmentService.remoteAuthority,
              workerErrorData: _?.errorData
            },
            fingerprint: ["local-web-worker-startup-failure", f.name || "Error"]
          }
        });
      },
      u = (f, g, _) => {
        o = g, a = !0, Sr(o), c(o, f, _), clearTimeout(l), this._logService.error(`[LocalWebWorker][${i}] Failed to start extension host from ${t}`), this._logService.error(g), this._onDidExit.fire({
          code: f,
          signal: o.message || o.name || "Unknown LocalWebWorker startup error"
        }), r.open();
      },
      d = f => {
        s = f, clearTimeout(l), r.open();
      };
    if (l = setTimeout(() => {
      const f = `[LocalWebWorker][${i}] The Web Worker Extension Host did not start in 60s. iframeSrc=${t}`;
      console.warn(f), this._logService.warn(f);
    }, 6e4), this._register(si(Ut, "message", f => {
      if (f.source !== n.contentWindow || f.data.vscodeWebWorkerExtHostId !== i) return;
      if (f.data.error) {
        const _ = f.data.error,
          b = [_.source ? `source=${_.source}` : void 0, _.filename ? `filename=${_.filename}` : void 0, typeof _.lineno == "number" && _.lineno > 0 ? `line=${_.lineno}` : void 0, typeof _.colno == "number" && _.colno > 0 ? `column=${_.colno}` : void 0].filter(Boolean),
          y = new Error();
        return y.message = b.length > 0 ? `${_.message || _.name || "Unknown LocalWebWorker startup error"} [${b.join(", ")}]` : _.message || _.name || "Unknown LocalWebWorker startup error", y.name = _.name || "WebWorkerExtensionHostError", y.stack = _.stack || y.stack, this._logService.error(`[LocalWebWorker][${i}] Error received from extension host iframe while starting`, _), u(81, y, {
          errorData: _
        });
      }
      if (f.data.type === "vscode.bootstrap.nls") {
        n.contentWindow.postMessage({
          type: f.data.type,
          data: {
            workerUrl: Gp.asBrowserUri("vs/workbench/api/worker/extensionHostWorkerMain.js").toString(!0),
            fileRoot: globalThis._VSCODE_FILE_ROOT,
            nls: {
              messages: iMo(),
              language: fei()
            }
          }
        }, "*");
        return;
      }
      const {
        data: g
      } = f.data;
      if (r.isOpen() || !(g instanceof MessagePort)) {
        console.warn("UNEXPECTED message", f);
        const _ = new Error("UNEXPECTED message");
        return u(81, _);
      }
      d(g);
    })), this._layoutService.mainContainer.appendChild(n), this._register(On(() => n.remove())), await r.wait(), a) throw o;
    const h = this._environmentService.options?.messagePorts ?? new Map();
    n.contentWindow.postMessage({
      type: "vscode.init",
      data: h
    }, "*", [...h.values()]), s.onmessage = f => {
      const {
        data: g
      } = f;
      if (!(g instanceof ArrayBuffer)) {
        console.warn("UNKNOWN data received", g), this._onDidExit.fire({
          code: 77,
          signal: "UNKNOWN data received"
        });
        return;
      }
      e.fire(Ar.wrap(new Uint8Array(g, 0, g.byteLength)));
    }, this._register(On(() => {
      s.onmessage = null;
    }));
    const p = {
      onMessage: e.event,
      send: f => {
        const g = f.buffer,
          _ = g.buffer;
        if (_ instanceof ArrayBuffer && g.byteOffset === 0 && g.byteLength === _.byteLength) s.postMessage(_, [_]);else {
          const b = _.slice(g.byteOffset, g.byteOffset + g.byteLength);
          s.postMessage(b, [b]);
        }
      }
    };
    return this._performHandshake(p);
  }
  async _performHandshake(t) {
    if (await sn.toPromise(sn.filter(t.onMessage, e => cWn(e, 1))), this._isTerminating || (t.send(Ar.fromString(JSON.stringify(await this._createExtHostInitData()))), this._isTerminating) || (await sn.toPromise(sn.filter(t.onMessage, e => cWn(e, 0))), this._isTerminating)) throw DOe();
    return t;
  }
  dispose() {
    this._isTerminating || (this._isTerminating = !0, this._protocol?.send(OJb(2)), super.dispose(), this._protocol = null, this._protocolPromise = null);
  }
  getInspectPort() {}
  enableInspectPort() {
    return Promise.resolve(!1);
  }
  crashForDev() {
    return Promise.resolve(null);
  }
  async ready() {}
  async _createExtHostInitData() {
    const t = await this._initDataProvider.getInitData();
    this.extensions = t.extensions;
    const e = this._contextService.getWorkspace(),
      n = this._productService.extensionsGallery?.nlsBaseUrl;
    let i;
    return n && this._productService.commit && !Eke.isDefaultVariant() && (i = st.joinPath(st.parse(n), this._productService.commit, this._productService.version, Eke.value())), {
      commit: this._productService.commit,
      cursorServerCommit: this._productService.nightlyCommit,
      version: this._productService.version,
      vscodeVersion: this._productService.vscodeVersion,
      rendererPerformanceTimeOrigin: performance.timeOrigin,
      quality: this._productService.quality,
      parentPid: 0,
      environment: {
        isExtensionDevelopmentDebug: this._environmentService.debugRenderer,
        appName: this._productService.nameLong,
        appHost: this._productService.embedderIdentifier ?? (ih ? "web" : "desktop"),
        appUriScheme: this._productService.urlProtocol,
        appLanguage: oM,
        isExtensionTelemetryLoggingOnly: Ipl(this._productService, this._environmentService),
        windowWorkspaceId: e.id,
        nativeWindowId: "window" in this._environmentService && typeof this._environmentService.window?.id == "number" ? this._environmentService.window.id : void 0,
        shadowWindowForWorkspaceId: this._environmentService.shadowWindowForWorkspaceId,
        bcIdForThisWindow: v2(this._environmentService.remoteAuthority),
        extensionDevelopmentLocationURI: this._environmentService.extensionDevelopmentLocationURI,
        extensionTestsLocationURI: this._environmentService.extensionTestsLocationURI,
        globalStorageHome: this._userDataProfilesService.defaultProfile.globalStorageHome,
        workspaceStorageHome: this._environmentService.workspaceStorageHome,
        extensionLogLevel: this._environmentService.extensionLogLevel,
        clientLocalMode: Rl.localMode,
        isGlass: this._environmentService.isGlass || void 0,
        clientLayoutTag: YVe({
          isGlass: this._environmentService.isGlass ?? !1,
          storageService: this._storageService
        }),
        privateInferenceEnabled: this._privateInferenceEnablementService.enablement === "enabled"
      },
      workspace: this._contextService.getWorkbenchState() === 1 ? void 0 : {
        configuration: e.configuration || void 0,
        id: e.id,
        name: this._labelService.getWorkspaceLabel(e),
        transient: e.transient
      },
      consoleForward: {
        includeStack: !1,
        logNative: this._environmentService.debugRenderer
      },
      extensions: this.extensions.toSnapshot(),
      nlsBaseUrl: i,
      telemetryInfo: {
        sessionId: this._telemetryService.sessionId,
        machineId: this._telemetryService.machineId,
        macMachineId: this._telemetryService.macMachineId,
        sqmId: this._telemetryService.sqmId,
        devDeviceId: this._telemetryService.devDeviceId,
        firstSessionDate: this._telemetryService.firstSessionDate,
        msftInternal: this._telemetryService.msftInternal
      },
      logLevel: this._logService.getLevel(),
      loggers: [...this._loggerService.getRegisteredLoggers()],
      logsLocation: this._extensionHostLogsLocation,
      autoStart: this.startup === 1,
      remote: {
        authority: this._environmentService.remoteAuthority,
        connectionData: null,
        isRemote: !1
      },
      uiKind: ih ? lWn.Web : lWn.Desktop
    };
  }
};
Icu = Ae([F(3, Ov), F(4, kr), F(5, Kp), F(6, Ni), F(7, gA), F(8, wX), F(9, dP), F(10, _c), F(11, WI), F(12, yi), F(13, zT)], Icu), E(), Xn(), nT(), qt(), Rk(), fo(), Ve(), Yi(), uP(), Ri(), E(), kt();
var FJb = Qn("processSamplerService");
E(), Gl(), kt();
var Bno = Qn("IV8InspectProfilingService"),
  uWn;
(t => {
  function e(r) {
    return !!(r.samples && r.timeDeltas);
  }
  t.isValidProfile = e;
  function n(r, s = "noAbsolutePaths") {
    for (const o of r.nodes) o.callFrame && o.callFrame.url && (Aj(o.callFrame.url) || /^\w[\w\d+.-]*:\/\/\/?/.test(o.callFrame.url)) && (o.callFrame.url = MT(s, Yu(o.callFrame.url)));
    return r;
  }
  t.rewriteAbsolutePaths = n;
  function i(r, s = "noAbsolutePaths") {
    const o = a => {
      a.callFrame.url && (Aj(a.callFrame.url) || /^\w[\w\d+.-]*:\/\/\/?/.test(a.callFrame.url)) && (a.callFrame.url = MT(s, Yu(a.callFrame.url)));
      for (const l of a.children) o(l);
    };
    return o(r.head), r;
  }
  t.rewriteAbsolutePathsInHeapProfile = i;
})(uWn || (uWn = {})), za(), Rr(), ds(), GN(), Eo(), Lt(), ur(), _d(), Rpl(), M0(), fs(), US(), kt(), gFl(), Xi(), Gs(), au(), To(), AM(), zv(), wV(), wr(), ao(), FA(), er(), E(), M0(), qt(), Gl(), Ve(), Xn();