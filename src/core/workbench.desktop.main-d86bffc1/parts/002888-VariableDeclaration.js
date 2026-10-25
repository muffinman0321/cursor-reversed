var qya,
  WYS = Symbol("LEAK_SYMBOL"),
  GYS = new class {}(),
  jYS = class extends Error {
    constructor(e, t, n) {
      super(`[${e}] retained-after-dispose LEAK detected`), this.className = e, this.retainedCount = t, this.name = "RetainedDisposableLeakError", this.stack = n;
    }
  },
  VYS = 500,
  qYS = 1e3,
  zYS = 1e4,
  KYS = 100,
  YYS = class {
    constructor() {
      this._retained = new Map(), this._pendingSampleBatch = new Map(), this._totalRetained = 0, this._captureCreationStacks = !1, this._creationStacks = new WeakMap(), this._retainedByStack = new Map(), this._stackEpoch = 0, this._stackRegistry = new FinalizationRegistry(e => {
        if (e.epoch !== this._stackEpoch) return;
        const t = this._retainedByStack.get(e.stack);
        t !== void 0 && (t.count > 1 ? t.count-- : this._retainedByStack.delete(e.stack));
      }), this._registry = new FinalizationRegistry(e => {
        const t = typeof e == "string" ? e : e.className,
          n = typeof e == "string" ? 1 : e.weight;
        typeof e != "string" && this._pendingSampleBatch.get(t) === e && this._pendingSampleBatch.delete(t);
        const i = this._retained.get(t);
        i !== void 0 && i > n ? this._retained.set(t, i - n) : this._retained.delete(t), this._totalRetained -= n;
      }), qya = this;
    }
    deactivate() {
      qya === this && (qya = void 0);
    }
    get totalRetained() {
      return this._totalRetained;
    }
    get retainedByClass() {
      return this._retained;
    }
    setCaptureCreationStacks(e) {
      this._captureCreationStacks !== e && (this._captureCreationStacks = e, e || (this._stackEpoch++, this._retainedByStack.clear()));
    }
    topRetainedByStack(e) {
      return [...this._retainedByStack].map(([t, n]) => ({
        className: n.className,
        count: n.count,
        stack: t
      })).sort((t, n) => n.count - t.count).slice(0, e);
    }
    trackDisposable(e) {
      this._captureCreationStacks && this._creationStacks.set(e, new Error().stack ?? "");
    }
    setParent() {}
    markAsDisposed(e) {
      if (e instanceof We || e instanceof on) return;
      const t = e.constructor.name,
        n = (this._retained.get(t) ?? 0) + 1;
      if (this._retained.set(t, n), this._totalRetained++, n <= qYS && this._totalRetained <= zYS) this._registry.register(e, t), this._recordCreationStack(e, t);else {
        const i = this._pendingSampleBatch.get(t);
        if (i === void 0) {
          const r = {
            className: t,
            weight: 1
          };
          this._pendingSampleBatch.set(t, r), this._registry.register(e, r);
        } else ++i.weight >= KYS && this._pendingSampleBatch.delete(t);
      }
      try {
        e[WYS] = GYS;
      } catch {}
    }
    _recordCreationStack(e, t) {
      if (!this._captureCreationStacks) return;
      const n = this._creationStacks.get(e);
      if (n === void 0 || n.length === 0) return;
      let i = this._retainedByStack.get(n);
      if (i === void 0) {
        if (this._retainedByStack.size >= VYS) return;
        i = {
          className: t,
          count: 0
        }, this._retainedByStack.set(n, i);
      }
      i.count++, this._stackRegistry.register(e, {
        stack: n,
        epoch: this._stackEpoch
      });
    }
    markAsSingleton() {}
  };
ii(), I();
function XYS(e, t, n) {
  return e.enabled && t && n < e.sessionSampleRate;
}
I();
function ZYS(e) {
  return e !== "agentWorkspace";
}
I(), we();
function QYS(e = "orphan") {
  if (e === "post-dispose") {
    const t = new We();
    t.dispose();
    const n = en(() => {});
    return t.add(n), n.dispose(), "post-dispose canary written: the DisposableStore post-dispose warning is above";
  }
  return new We(), "orphan canary created: expect one [LEAKED DISPOSABLE] for this frame after the next major GC";
}
hm(), Bte(), ls(NGe.ID, NGe, {
  lazy: !0
}), yn.as(Bh.EditorFactory).registerEditorSerializer(MRt.Id, class {
  canSerialize() {
    return !0;
  }
  serialize() {
    return "";
  }
  deserialize(e) {
    return e.createInstance(MRt);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "perfview.show",
      title: De(8479, "Startup Performance"),
      category: Kn.Developer,
      f1: !0
    });
  }
  run(e) {
    const t = e.get(hn),
      n = NGe.get();
    return t.openEditor(n.getEditorInput(), {
      pinned: !0
    });
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "perf.insta.printAsyncCycles",
      title: De(8480, "Print Service Cycles"),
      category: Kn.Developer,
      f1: !0
    });
  }
  run(t) {
    const n = t.get(wt);
    if (n instanceof i1m) {
      const i = n._globalGraph?.findCycleSlow();
      i ? console.warn("CYCLE", i) : console.warn("YEAH, no more cycles");
    }
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "perf.insta.printTraces",
      title: De(8481, "Print Service Traces"),
      category: Kn.Developer,
      f1: !0
    });
  }
  run() {
    if (nYn.all.size === 0) {
      console.log("Enable via `instantiationService.ts#_enableAllTracing`");
      return;
    }
    for (const t of nYn.all) console.log(t);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "perf.event.profiling",
      title: De(8482, "Print Emitter Profiles"),
      category: Kn.Developer,
      f1: !0
    });
  }
  run() {
    if (ryi.all.size === 0) {
      console.log("USE `EmitterOptions._profName` to enable profiling");
      return;
    }
    for (const t of ryi.all) console.log(`${t.name}: ${t.invocationCount} invocations COST ${t.elapsedOverall}ms, ${t.listenerCount} listeners, avg cost is ${t.durations.reduce((n, i) => n + i, 0) / t.durations.length}ms`);
  }
}), yn.as(Mu.Workbench).registerWorkbenchContribution(Vya, 4);
var JYS = 1e4,
  eXS = 15 * 6e4,
  tXS = 10,
  nXS = 2e3,
  iXS = 250,
  rXS = 3,
  s1m = 20,
  iYn = class extends Ee {
    constructor(e, t, n, i, r) {
      super(), this.storageService = e, this.experimentService = t, this.clientNumericMetricsService = n, this._gcReportingActive = !1, this._leakDiagnosticsEnabled = !1, this._reportedStacks = new Set(), this._stackReportCount = 0, this._ownsProcessTracker = ZYS(i.glassWorkspaceRole), this._ownsProcessTracker && (Dc.developmentTooling && this._register(r.register("disposableLeakCanary", QYS)), this._gcTrackerEnabled = this._register(Rh(this.storageService, "disposableTrackingEnabled")), this._sync(), this._register(It.fromObservable(this._gcTrackerEnabled)(this._sync, this)), this._register(this.experimentService.onDidChangeGates(s => {
        const o = !s.changedConfigs || s.changedConfigs.has("leaked_disposables_tracker"),
          a = !s.changedGates || s.changedGates.has("park_inline_diffs");
        (o || a) && this._applyLeakedTrackerConfig();
        const c = !s.changedConfigs || s.changedConfigs.has("gc_disposable_leak_reporting"),
          l = !s.changedGates || s.changedGates.has("disposable_leak_reporting");
        (c || l) && this._applyGcReportingConfig();
      })), this._applyLeakedTrackerConfig(), this._applyGcReportingConfig());
    }
    _getConfig() {
      return this.experimentService.getDynamicConfig("leaked_disposables_tracker", {
        disableExposureLog: !0
      });
    }
    _installTracker(e) {
      Qbi(e);
    }
    _sync() {
      !this._ownsProcessTracker || !this._gcTrackerEnabled || (this._gcTrackerEnabled.get() || this._gcReportingActive ? (this._gcTracker ??= new x6c(), this._installTracker(this._gcTracker)) : (this._gcTracker = void 0, this._installTracker(this._leakedTracker ?? null)));
    }
    _applyGcReportingConfig() {
      if (!this._ownsProcessTracker) return;
      const e = this.experimentService.getDynamicConfig("gc_disposable_leak_reporting", {
          disableExposureLog: !0
        }),
        t = this.experimentService.checkFeatureGate("disposable_leak_reporting", {
          disableExposureLog: !0
        });
      this._gcSessionRoll ??= Math.random();
      const n = XYS(e, t, this._gcSessionRoll);
      n !== this._gcReportingActive && (this._gcReportingActive = n, this._sync());
    }
    _applyLeakedTrackerConfig() {
      if (!this._ownsProcessTracker) return;
      const e = this._getConfig();
      if (this._leakDiagnosticsEnabled = this.experimentService.checkFeatureGate("park_inline_diffs", {
        disableExposureLog: !0
      }), e.enabled && !this._leakedTracker) this._leakedTracker = new YYS(), this._sync();else if (!e.enabled && this._leakedTracker) {
        this._stopReporting(), this._leakedTracker.deactivate(), this._leakedTracker = void 0, this._sync();
        return;
      }
      e.enabled && this._leakedTracker && (this._leakedTracker.setCaptureCreationStacks(this._leakDiagnosticsEnabled), this._startReporting(e.reportIntervalMs));
    }
    _startReporting(e) {
      this._stopReporting();
      const t = Math.max(JYS, Math.min(eXS, e));
      this._reportMetrics(), this._reportInterval = globalThis.setInterval(() => {
        this._reportMetrics();
      }, t);
    }
    _stopReporting() {
      this._reportInterval !== void 0 && (globalThis.clearInterval(this._reportInterval), this._reportInterval = void 0);
    }
    _reportMetrics() {
      if (!this._leakedTracker) return;
      const e = this._leakedTracker.totalRetained;
      if (this.clientNumericMetricsService.report("leaked_disposables.total_retained", e), !this._leakDiagnosticsEnabled || e < nXS) return;
      const t = new Map();
      for (const [i, r] of this._leakedTracker.retainedByClass) {
        const s = i.replace(/[^A-Za-z0-9_]/g, "_").slice(0, 64) || "unknown";
        t.set(s, (t.get(s) ?? 0) + r);
      }
      const n = [...t].sort((i, r) => r[1] - i[1]).slice(0, tXS);
      for (const [i, r] of n) this.clientNumericMetricsService.report(`leaked_disposables.by_class.${i}`, r);
      this._reportLeakStacks();
    }
    _reportLeakStacks() {
      if (!(!this._leakedTracker || this._stackReportCount >= s1m)) {
        for (const {
          className: e,
          count: t,
          stack: n
        } of this._leakedTracker.topRetainedByStack(rXS)) if (!(t < iXS || this._reportedStacks.has(n)) && (this._reportedStacks.add(n), this._stackReportCount++, Vr(new jYS(e, t, n)), this._stackReportCount >= s1m)) return;
      }
    }
    dispose() {
      this._ownsProcessTracker && (this._stopReporting(), this._leakedTracker && (this._leakedTracker.deactivate(), this._leakedTracker = void 0), this._installTracker(null)), super.dispose();
    }
  };
iYn.Id = "perf.disposableTracking", iYn = re([C(0, _n), C(1, zr), C(2, fZ), C(3, nr), C(4, I8)], iYn), ls(iYn.Id, iYn, ds.Eventually), I(), ni(), I(), ut(), ni(), dn(), sf(), tc(), Tbe(), tr(), Ar(), Si(), Uu(), tf(), tH(), Ks(), Nd(), O0(), lo(), Qt(), ro(), I(), ut();
var sXS = 160;
function Inn(e, t = sXS) {
  let n;
  try {
    n = JSON.stringify(e) ?? String(e);
  } catch {
    n = String(e);
  }
  return n.length <= t ? n : `${n.slice(0, Math.max(0, t - 1))}\u2026`;
}
function zya(e, t, n) {
  const i = (o, a) => o.label.localeCompare(a.label),
    r = t.filter(o => o.hasOverride).sort(i),
    s = t.filter(o => !o.hasOverride).sort(i);
  return r.length > 0 && (e.push({
    type: "separator",
    label: k(12578, null, n.overriddenSection, r.length)
  }), e.push(...r)), s.length > 0 && (e.push({
    type: "separator",
    label: n.defaultSection
  }), e.push(...s)), r.length;
}
var Kya = {
    sortByLabel: !1
  },
  o1m = 3e4,
  Yya = "[ToggleStatsigDummyConsoleLoop]",
  rYn,
  Xya;
function a1m() {
  rYn !== void 0 && (rn.clearInterval(rYn), rYn = void 0), Xya?.dispose(), Xya = void 0;
}
var c1m = class ctg extends vt {
  constructor() {
    super({
      id: ctg.ID,
      title: De(12572, "Manage Feature Flag Overrides"),
      category: Kn.Developer,
      f1: !0,
      precondition: he.or(wg, sy),
      metadata: {
        description: De(12573, "Manage feature flag overrides for development and testing")
      }
    });
  }
  async run(t) {
    const n = t.get(Vs),
      i = t.get(zr),
      r = t.get(pi),
      s = t.get(rv),
      o = t.get(w8),
      a = t.get(KS),
      c = t.get(zs),
      l = a.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1;
    if (s.isBuilt && !s.isExtensionDevelopment && !l) {
      r.warn(k(12509, null));
      return;
    }
    if (m3n.length === 0) {
      r.info(k(12510, null));
      return;
    }
    await this.showFeatureFlagList(n, i, o, r, c);
  }
  async showFeatureFlagList(t, n, i, r, s) {
    const o = n.getFeatureFlagOverrides(),
      a = m3n.map(h => {
        const p = n.checkFeatureGate(h, {
            disableExposureLog: !0
          }),
          g = n.hasFeatureFlagOverride(h),
          f = g ? o.get(h) : void 0;
        let v, b;
        return g ? (v = f ? Oe.circleFilled : Oe.circleSlash, b = k(12511, null, f ? "Enabled" : "Disabled")) : (v = p ? Oe.check : Oe.x, b = k(12512, null, p ? "Enabled" : "Disabled")), {
          label: h,
          description: b,
          detail: g ? k(12513, null, KLe[h].default ? "enabled" : "disabled") : k(12514, null),
          flag: h,
          currentValue: p,
          hasOverride: g,
          overrideValue: f,
          iconClass: Ft.asClassName(v)
        };
      }),
      c = [],
      l = zya(c, a, {
        overriddenSection: k(12515, null),
        defaultSection: k(12516, null)
      });
    c.push({
      type: "separator",
      label: k(12517, null)
    }), c.push({
      label: k(12518, null),
      description: k(12519, null),
      currentValue: !1,
      hasOverride: !1,
      iconClass: Ft.asClassName(Oe.sync)
    }, {
      label: k(12520, null),
      description: k(12521, null),
      currentValue: !1,
      hasOverride: !1,
      iconClass: Ft.asClassName(Oe.package)
    }), l > 0 && c.push({
      label: k(12522, null),
      description: k(12523, null, l),
      currentValue: !1,
      hasOverride: !1,
      iconClass: Ft.asClassName(Oe.trash)
    });
    const u = await t.pick(c, {
      placeHolder: l > 0 ? k(12524, null, l) : k(12525, null),
      title: k(12526, null),
      matchOnDescription: !0,
      ...Kya
    });
    if (u) {
      if (u.label === k(12527, null)) {
        r.info(k(12528, null));
        try {
          await i.refreshStatsigConfig(), r.info(k(12529, null));
        } catch (h) {
          r.error(k(12530, null, h.message || String(h)));
        }
        await this.showFeatureFlagList(t, n, i, r, s);
        return;
      }
      if (u.label === k(12531, null)) {
        await this.setAllToBundledValues(t, n, r), await this.showFeatureFlagList(t, n, i, r, s);
        return;
      }
      if (u.label === k(12532, null)) {
        await this.clearAllOverrides(t, n, i, r), await this.showFeatureFlagList(t, n, i, r, s);
        return;
      }
      u.flag && (await this.manageFlagOverride(u, t, n, r, s), await this.showFeatureFlagList(t, n, i, r, s));
    }
  }
  async manageFlagOverride(t, n, i, r, s) {
    const o = t.flag;
    if (o === void 0) return;
    const a = t.hasOverride ? (t.overrideValue ? "enabled" : "disabled") + " (overridden)" : (t.currentValue ? "enabled" : "disabled") + " (current)",
      c = [];
    c.push({
      label: k(12533, null),
      description: k(12534, null),
      iconClass: Ft.asClassName(Oe.linkExternal)
    }), t.hasOverride && c.push({
      label: k(12535, null),
      description: k(12536, null),
      iconClass: Ft.asClassName(Oe.discard)
    }), c.push({
      label: k(12537, null),
      description: k(12538, null),
      iconClass: Ft.asClassName(Oe.check)
    }, {
      label: k(12539, null),
      description: k(12540, null),
      iconClass: Ft.asClassName(Oe.x)
    });
    const l = await n.pick(c, {
      placeHolder: k(12541, null, o, a),
      title: k(12542, null, o)
    });
    if (l) if (l.label === k(12543, null)) {
      const u = `https://console.statsig.com/5oWaLs1Xr8U2ei9Hq2R45w/gates/${o}`;
      s.open(Ae.parse(u));
    } else l.label === k(12544, null) ? (i.setFeatureFlagOverride(o, !0), r.info(k(12545, null, o))) : l.label === k(12546, null) ? (i.setFeatureFlagOverride(o, !1), r.info(k(12547, null, o))) : l.label === k(12548, null) && (i.clearFeatureFlagOverride(o), r.info(k(12549, null, o)));
  }
  async setAllToBundledValues(t, n, i) {
    const r = m3n.length,
      s = [{
        label: k(12550, null),
        description: k(12551, null, r),
        iconClass: Ft.asClassName(Oe.check)
      }, {
        label: k(12552, null),
        description: k(12553, null),
        iconClass: Ft.asClassName(Oe.x)
      }],
      o = await t.pick(s, {
        placeHolder: k(12554, null),
        title: k(12555, null)
      });
    if (!o || o.label !== k(12556, null)) return;
    let a = 0;
    for (const c of m3n) {
      const l = KLe[c].default;
      n.setFeatureFlagOverride(c, l), a++;
    }
    i.info(k(12557, null, a));
  }
  async clearAllOverrides(t, n, i, r) {
    const o = n.getFeatureFlagOverrides().size,
      a = [{
        label: k(12558, null),
        description: k(12559, null, o),
        iconClass: Ft.asClassName(Oe.check)
      }, {
        label: k(12560, null),
        description: k(12561, null),
        iconClass: Ft.asClassName(Oe.x)
      }],
      c = await t.pick(a, {
        placeHolder: k(12562, null, o),
        title: k(12563, null)
      });
    !c || c.label !== k(12564, null) || (n.clearAllFeatureFlagOverrides(), r.info(k(12565, null, o)));
  }
};
c1m.ID = "workbench.action.manageFeatureFlagOverrides";
var oXS = c1m,
  l1m = class ltg extends vt {
    constructor() {
      super({
        id: ltg.ID,
        title: De(12574, "Toggle Simulate Production Mode"),
        category: Kn.Developer,
        f1: !0,
        precondition: he.or(wg, sy),
        metadata: {
          description: De(12575, "Toggle simulate production mode (ignore dev/internal targeting in Statsig evaluations)")
        }
      });
    }
    async run(t) {
      const n = t.get(w8),
        i = t.get(pi),
        r = t.get(rv),
        o = t.get(KS).cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1;
      if (r.isBuilt && !r.isExtensionDevelopment && !o) {
        i.warn(k(12566, null));
        return;
      }
      const a = n.getIgnoreDevStatus();
      n.setIgnoreDevStatus(!a), a ? i.info(k(12568, null)) : i.info(k(12567, null));
    }
  };
l1m.ID = "workbench.action.toggleSimulateProd";
var aXS = l1m,
  u1m = class utg extends vt {
    constructor() {
      super({
        id: utg.ID,
        title: De(12576, "Toggle Statsig Dummy Config Console Loop"),
        category: Kn.Developer,
        f1: !0,
        precondition: he.or(wg, sy),
        metadata: {
          description: De(12577, "Start or stop logging statsig_dummy_gauge_config.dummy to the developer console on an interval (metrics always on)")
        }
      });
    }
    async run(t) {
      const n = t.get(zr),
        i = t.get(pi),
        r = t.get(rv),
        s = t.get(KS),
        o = t.get(Ed),
        a = s.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1;
      if (r.isBuilt && !r.isExtensionDevelopment && !a) {
        i.warn(k(12569, null));
        return;
      }
      let c;
      rYn !== void 0 ? (a1m(), console.warn(Yya, "console loop stopped"), c = !1) : (Xya = o.onWillShutdown(() => a1m()), rYn = rn.setInterval(() => {
        const l = n.getDynamicConfigParam("statsig_dummy_gauge_config", "dummy", {
          disableExposureLog: !1
        });
        console.warn(Yya, "statsig_dummy_gauge_config.dummy =", l);
      }, o1m), console.warn(Yya, "console loop started (every " + o1m + "ms); statsig.dummy_gauge_config emits every 30s regardless"), c = !0), c ? i.info(k(12570, null)) : i.info(k(12571, null));
    }
  };
u1m.ID = "workbench.action.toggleStatsigDummyConsoleLoop";
var cXS = u1m;
I(), ut(), ni(), dn(), sf(), tc(), Ks(), Tbe(), I(), Tbe();
var lXS = [!1, !0];
function d1m(e, t) {
  const n = PTe[e],
    r = n?.parseValue?.[t]?.enumValues;
  if (r !== void 0 && r.length > 0) return r;
  if (typeof n?.fallbackValues?.[t] == "boolean") return lXS;
}
function uXS(e) {
  const t = PTe[e]?.parseValue;
  return t === void 0 ? [] : Object.keys(t).filter(n => d1m(e, n) !== void 0);
}
I();
function dXS(e, t, n) {
  return {
    ...(t.hasExperimentOverride(e) ? t.getExperimentOverrides().get(e) : t.getExperiment(e, {
      disableExposureLog: !0
    })),
    ...n
  };
}
function hXS(e, t) {
  return t.hasExperimentOverride(e) ? t.getExperimentOverrides().get(e) : t.getExperiment(e, {
    disableExposureLog: !0
  });
}
tr(), Ar(), Si(), Uu(), tf(), tH(), O0();
var h1m = class dtg extends vt {
  constructor() {
    super({
      id: dtg.ID,
      title: De(12507, "Manage Experiment Overrides"),
      category: Kn.Developer,
      f1: !0,
      precondition: he.or(wg, sy),
      metadata: {
        description: De(12508, "Manage experiment parameter overrides for development and testing")
      }
    });
  }
  async run(t) {
    const n = t.get(Vs),
      i = t.get(zr),
      r = t.get(pi),
      s = t.get(rv),
      o = t.get(w8),
      c = t.get(KS).cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1;
    if (s.isBuilt && !s.isExtensionDevelopment && !c) {
      r.warn(k(12458, null));
      return;
    }
    if (Object.keys(PTe).length === 0) {
      r.info(k(12459, null));
      return;
    }
    await this.showExperimentList(n, i, o, r);
  }
  async showExperimentList(t, n, i, r) {
    const s = n.getExperimentOverrides(),
      o = HYi.map(u => {
        const h = n.getExperiment(u, {
            disableExposureLog: !0
          }),
          p = n.hasExperimentOverride(u),
          g = p ? s.get(u) : void 0;
        let f, v;
        if (p) {
          f = Oe.edit;
          const y = Inn(g ?? h);
          v = k(12460, null, y);
        } else f = Oe.check, v = k(12461, null, Inn(h));
        return {
          label: u,
          description: v,
          detail: p ? k(12462, null, Inn(PTe[u].fallbackValues, 240)) : k(12463, null),
          experiment: u,
          currentValue: h,
          hasOverride: p,
          overrideValue: g,
          iconClass: Ft.asClassName(f)
        };
      }),
      a = [],
      c = zya(a, o, {
        overriddenSection: k(12464, null),
        defaultSection: k(12465, null)
      });
    a.push({
      type: "separator",
      label: k(12466, null)
    }), a.push({
      label: k(12467, null),
      description: k(12468, null),
      currentValue: void 0,
      hasOverride: !1,
      iconClass: Ft.asClassName(Oe.package)
    }), c > 0 && a.push({
      label: k(12469, null),
      description: k(12470, null, c),
      currentValue: void 0,
      hasOverride: !1,
      iconClass: Ft.asClassName(Oe.trash)
    });
    const l = await t.pick(a, {
      placeHolder: c > 0 ? k(12471, null, c) : k(12472, null),
      title: k(12473, null),
      matchOnDescription: !0,
      ...Kya
    });
    if (l) {
      if (l.label === k(12474, null)) {
        await this.setAllToBundledValues(t, n, r), await this.showExperimentList(t, n, i, r);
        return;
      }
      if (l.label === k(12475, null)) {
        await this.clearAllOverrides(t, n, i, r), await this.showExperimentList(t, n, i, r);
        return;
      }
      l.experiment && (await this.manageExperimentOverride(l, t, n, r), await this.showExperimentList(t, n, i, r));
    }
  }
  async manageExperimentOverride(t, n, i, r) {
    const s = t.experiment;
    if (s === void 0) return;
    const o = [];
    t.hasOverride && o.push({
      action: "remove",
      label: k(12476, null),
      description: k(12477, null),
      iconClass: Ft.asClassName(Oe.discard)
    });
    const a = uXS(s);
    for (const u of a) {
      const h = d1m(s, u);
      if (h !== void 0) for (const p of h) {
        const g = String(p);
        o.push({
          action: "enum",
          paramName: u,
          enumValue: p,
          label: k(12478, null, u, g),
          description: k(12479, null),
          iconClass: Ft.asClassName(Oe.check)
        });
      }
    }
    o.push({
      action: "json",
      label: k(12480, null),
      description: k(12481, null),
      iconClass: Ft.asClassName(Oe.edit)
    });
    const c = await n.pick(o, {
      placeHolder: k(12482, null, s),
      title: k(12483, null, s)
    });
    if (!c) return;
    const l = c;
    if (l.action === "remove") {
      i.clearExperimentOverride(s), r.info(k(12484, null, s));
      return;
    }
    if (l.action === "enum" && l.paramName !== void 0) {
      const u = l.paramName,
        h = dXS(s, i, {
          [u]: l.enumValue
        });
      i.setExperimentOverride(s, h), r.info(k(12485, null, s, u, String(l.enumValue)));
      return;
    }
    if (l.action === "json") {
      const u = JSON.stringify(hXS(s, i), null, 2),
        h = await n.input({
          title: k(12486, null, s),
          prompt: k(12487, null),
          value: u,
          validateInput: async p => {
            try {
              JSON.parse(p);
              return;
            } catch (g) {
              return k(12488, null, g.message || String(g));
            }
          }
        });
      if (h) try {
        const p = JSON.parse(h);
        i.setExperimentOverride(s, p), r.info(k(12489, null, s));
      } catch (p) {
        r.error(k(12490, null, p.message || String(p)));
      }
    }
  }
  async setAllToBundledValues(t, n, i) {
    const r = HYi.length,
      s = [{
        label: k(12491, null),
        description: k(12492, null, r),
        iconClass: Ft.asClassName(Oe.check)
      }, {
        label: k(12493, null),
        description: k(12494, null),
        iconClass: Ft.asClassName(Oe.x)
      }],
      o = await t.pick(s, {
        placeHolder: k(12495, null),
        title: k(12496, null)
      });
    if (!o || o.label !== k(12497, null)) return;
    let a = 0;
    for (const c of HYi) {
      const l = PTe[c].fallbackValues;
      n.setExperimentOverride(c, l), a++;
    }
    i.info(k(12498, null, a));
  }
  async clearAllOverrides(t, n, i, r) {
    const s = n.getExperimentOverrides(),
      o = s.size,
      a = [{
        label: k(12499, null),
        description: k(12500, null, o),
        iconClass: Ft.asClassName(Oe.check)
      }, {
        label: k(12501, null),
        description: k(12502, null),
        iconClass: Ft.asClassName(Oe.x)
      }],
      c = await t.pick(a, {
        placeHolder: k(12503, null, o),
        title: k(12504, null)
      });
    if (!(!c || c.label !== k(12505, null))) {
      for (const l of s.keys()) n.clearExperimentOverride(l);
      r.info(k(12506, null, o));
    }
  }
};
h1m.ID = "workbench.action.manageExperimentOverrides";
var pXS = h1m;
I(), ut(), ni(), dn(), sf(), tc(), Ks(), Tbe(), tr(), Ar(), Si(), Uu(), tf(), tH(), O0();
var p1m = class htg extends vt {
  constructor() {
    super({
      id: htg.ID,
      title: De(12456, "Manage Dynamic Config Overrides"),
      category: Kn.Developer,
      f1: !0,
      precondition: he.or(wg, sy),
      metadata: {
        description: De(12457, "Manage dynamic config parameter overrides for development and testing")
      }
    });
  }
  async run(t) {
    const n = t.get(Vs),
      i = t.get(zr),
      r = t.get(pi),
      s = t.get(rv),
      o = t.get(w8),
      c = t.get(KS).cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1;
    if (s.isBuilt && !s.isExtensionDevelopment && !c) {
      r.warn(k(12408, null));
      return;
    }
    if (Object.keys(zq).length === 0) {
      r.info(k(12409, null));
      return;
    }
    await this.showDynamicConfigList(n, i, o, r);
  }
  async showDynamicConfigList(t, n, i, r) {
    const s = n.getDynamicConfigOverrides(),
      o = jYi.map(u => {
        const h = n.getDynamicConfig(u, {
            disableExposureLog: !0
          }),
          p = n.hasDynamicConfigOverride(u),
          g = p ? s.get(u) : void 0;
        let f, v;
        if (p) {
          f = Oe.edit;
          const y = Inn(g ?? h);
          v = k(12410, null, y);
        } else f = Oe.check, v = k(12411, null, Inn(h));
        return {
          label: u,
          description: v,
          detail: p ? k(12412, null, Inn(zq[u].fallbackValues, 240)) : k(12413, null),
          config: u,
          currentValue: h,
          hasOverride: p,
          overrideValue: g,
          iconClass: Ft.asClassName(f)
        };
      }),
      a = [],
      c = zya(a, o, {
        overriddenSection: k(12414, null),
        defaultSection: k(12415, null)
      });
    a.push({
      type: "separator",
      label: k(12416, null)
    }), a.push({
      label: k(12417, null),
      description: k(12418, null),
      currentValue: void 0,
      hasOverride: !1,
      iconClass: Ft.asClassName(Oe.package)
    }), c > 0 && a.push({
      label: k(12419, null),
      description: k(12420, null, c),
      currentValue: void 0,
      hasOverride: !1,
      iconClass: Ft.asClassName(Oe.trash)
    });
    const l = await t.pick(a, {
      placeHolder: c > 0 ? k(12421, null, c) : k(12422, null),
      title: k(12423, null),
      matchOnDescription: !0,
      ...Kya
    });
    if (l) {
      if (l.label === k(12424, null)) {
        await this.setAllToBundledValues(t, n, r), await this.showDynamicConfigList(t, n, i, r);
        return;
      }
      if (l.label === k(12425, null)) {
        await this.clearAllOverrides(t, n, i, r), await this.showDynamicConfigList(t, n, i, r);
        return;
      }
      l.config && (await this.manageConfigOverride(l, t, n, r), await this.showDynamicConfigList(t, n, i, r));
    }
  }
  async manageConfigOverride(t, n, i, r) {
    const s = t.config;
    if (s === void 0) return;
    const o = [];
    t.hasOverride && o.push({
      label: k(12426, null),
      description: k(12427, null),
      iconClass: Ft.asClassName(Oe.discard)
    }), o.push({
      label: k(12428, null),
      description: k(12429, null),
      iconClass: Ft.asClassName(Oe.edit)
    });
    const a = await n.pick(o, {
      placeHolder: k(12430, null, s),
      title: k(12431, null, s)
    });
    if (a) {
      if (a.label === k(12432, null)) {
        i.clearDynamicConfigOverride(s), r.info(k(12433, null, s));
        return;
      }
      if (a.label === k(12434, null)) {
        const c = t.hasOverride ? JSON.stringify(t.overrideValue, null, 2) : JSON.stringify(zq[s].fallbackValues, null, 2),
          l = await n.input({
            title: k(12435, null, s),
            prompt: k(12436, null),
            value: c,
            validateInput: async u => {
              try {
                JSON.parse(u);
                return;
              } catch (h) {
                return k(12437, null, h.message || String(h));
              }
            }
          });
        if (l) try {
          const u = JSON.parse(l);
          i.setDynamicConfigOverride(s, u), r.info(k(12438, null, s));
        } catch (u) {
          r.error(k(12439, null, u.message || String(u)));
        }
      }
    }
  }
  async setAllToBundledValues(t, n, i) {
    const r = jYi.length,
      s = [{
        label: k(12440, null),
        description: k(12441, null, r),
        iconClass: Ft.asClassName(Oe.check)
      }, {
        label: k(12442, null),
        description: k(12443, null),
        iconClass: Ft.asClassName(Oe.x)
      }],
      o = await t.pick(s, {
        placeHolder: k(12444, null),
        title: k(12445, null)
      });
    if (!o || o.label !== k(12446, null)) return;
    let a = 0;
    for (const c of jYi) {
      const l = zq[c].fallbackValues;
      n.setDynamicConfigOverride(c, l), a++;
    }
    i.info(k(12447, null, a));
  }
  async clearAllOverrides(t, n, i, r) {
    const s = n.getDynamicConfigOverrides(),
      o = s.size,
      a = [{
        label: k(12448, null),
        description: k(12449, null, o),
        iconClass: Ft.asClassName(Oe.check)
      }, {
        label: k(12450, null),
        description: k(12451, null),
        iconClass: Ft.asClassName(Oe.x)
      }],
      c = await t.pick(a, {
        placeHolder: k(12452, null, o),
        title: k(12453, null)
      });
    if (!(!c || c.label !== k(12454, null))) {
      for (const l of s.keys()) n.clearDynamicConfigOverride(l);
      r.info(k(12455, null, o));
    }
  }
};
p1m.ID = "workbench.action.manageDynamicConfigOverrides";
var mXS = p1m;
ms(), tH(), I(), Il(), Fo(), we(), Qt(), Wi(), di(), Tu(), jr(), Ks(), UR();
var sYn = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.experimentService = e, this.environmentService = t, this.fileService = n, this.pathService = i, this.workspaceContextService = r, this.syncQueue = Promise.resolve(), this.shouldSyncLocalOverrides() && (this.scheduleSync(), this._register(this.experimentService.onDidChangeGates(() => this.scheduleSync())));
  }
  shouldSyncLocalOverrides() {
    return this.environmentService.remoteAuthority === void 0;
  }
  scheduleSync() {
    this.syncQueue = this.syncQueue.then(() => this.syncOverridesToFile()).catch(e => {
      console.warn("[LocalExperimentOverridesSyncContribution] Failed to sync local experiment overrides", e);
    });
  }
  async syncOverridesToFile() {
    const e = this.workspaceContextService.getWorkspace();
    if (e.folders.length === 0 && e.configuration === void 0) return;
    const t = await mH(e, this.pathService),
      n = Ae.joinPath(t, AYd),
      i = this.experimentService.getOverridesForHeader();
    if (i === void 0) {
      (await this.fileService.exists(n)) && (await this.fileService.del(n));
      return;
    }
    (await this.fileService.exists(t)) || (await this.fileService.createFolder(t)), await this.fileService.writeFile(n, Ai.fromString(i));
  }
};
sYn.ID = "workbench.contrib.localExperimentOverridesSyncContribution", sYn = re([C(0, zr), C(1, nr), C(2, Mi), C(3, ql), C(4, ei)], sYn);
var oYn = class {
  constructor(e) {
    this.experimentRefreshService = e;
  }
};
oYn.ID = "workbench.contrib.experimentContribution", oYn = re([C(0, w8)], oYn), ls(oYn.ID, oYn, ds.AfterRestored), ls(sYn.ID, sYn, ds.AfterRestored), Ye(oXS), Ye(pXS), Ye(mXS), Ye(aXS), Ye(cXS), I(), ii(), Qt(), xo(), wi(), Vn(), di(), ms(), I(), we(), Qt(), ii(), Nu(), qm(), jc(), Wi(), Vn(), Ty(), If(), rl(), $i(), Ul(), ep(), Tu(), xo();
var gXS = 1500,
  m1m = 1e3,
  fXS = 24,
  vXS = 120,
  _XS = "\u200B".repeat(160);
function bXS() {
  return [{
    type: "thinking",
    shimmerMs: m1m,
    thinkingDurationMs: m1m
  }, {
    type: "text",
    content: `Hi there! Welcome to Cursor.

Cursor is the best way to code with agents.

I can read your code, make edits, run commands, and help you build features end-to-end.

What do you want to work on?`
  }];
}
function yXS(e) {
  return e.length === 0 ? 1 : Math.max(1, Math.min(vXS, Math.ceil(e.length / 2)));
}