var JhI = Symbol("LEAK_SYMBOL"),
  epI = new class {}(),
  tpI = class extends Error {
    constructor(t, e, n) {
      super(`[${t}] retained-after-dispose LEAK detected`), this.className = t, this.retainedCount = e, this.name = "RetainedDisposableLeakError", this.stack = n;
    }
  },
  npI = 500,
  ipI = 1e3,
  rpI = 1e4,
  spI = 100,
  opI = class {
    constructor() {
      this._retained = new Map(), this._pendingSampleBatch = new Map(), this._totalRetained = 0, this._captureCreationStacks = !1, this._creationStacks = new WeakMap(), this._retainedByStack = new Map(), this._stackEpoch = 0, this._stackRegistry = new FinalizationRegistry(t => {
        if (t.epoch !== this._stackEpoch) return;
        const e = this._retainedByStack.get(t.stack);
        e !== void 0 && (e.count > 1 ? e.count-- : this._retainedByStack.delete(t.stack));
      }), this._registry = new FinalizationRegistry(t => {
        const e = typeof t == "string" ? t : t.className,
          n = typeof t == "string" ? 1 : t.weight;
        typeof t != "string" && this._pendingSampleBatch.get(e) === t && this._pendingSampleBatch.delete(e);
        const i = this._retained.get(e);
        i !== void 0 && i > n ? this._retained.set(e, i - n) : this._retained.delete(e), this._totalRetained -= n;
      }), $Xs = this;
    }
    deactivate() {
      $Xs === this && ($Xs = void 0);
    }
    get totalRetained() {
      return this._totalRetained;
    }
    get retainedByClass() {
      return this._retained;
    }
    setCaptureCreationStacks(t) {
      this._captureCreationStacks !== t && (this._captureCreationStacks = t, t || (this._stackEpoch++, this._retainedByStack.clear()));
    }
    topRetainedByStack(t) {
      return [...this._retainedByStack].map(([e, n]) => ({
        className: n.className,
        count: n.count,
        stack: e
      })).sort((e, n) => n.count - e.count).slice(0, t);
    }
    trackDisposable(t) {
      this._captureCreationStacks && this._creationStacks.set(t, new Error().stack ?? "");
    }
    setParent() {}
    markAsDisposed(t) {
      if (t instanceof Pt || t instanceof ei) return;
      const e = t.constructor.name,
        n = (this._retained.get(e) ?? 0) + 1;
      if (this._retained.set(e, n), this._totalRetained++, n <= ipI && this._totalRetained <= rpI) this._registry.register(t, e), this._recordCreationStack(t, e);else {
        const i = this._pendingSampleBatch.get(e);
        if (i === void 0) {
          const r = {
            className: e,
            weight: 1
          };
          this._pendingSampleBatch.set(e, r), this._registry.register(t, r);
        } else ++i.weight >= spI && this._pendingSampleBatch.delete(e);
      }
      try {
        t[JhI] = epI;
      } catch {}
    }
    _recordCreationStack(t, e) {
      if (!this._captureCreationStacks) return;
      const n = this._creationStacks.get(t);
      if (n === void 0 || n.length === 0) return;
      let i = this._retainedByStack.get(n);
      if (i === void 0) {
        if (this._retainedByStack.size >= npI) return;
        i = {
          className: e,
          count: 0
        }, this._retainedByStack.set(n, i);
      }
      i.count++, this._stackRegistry.register(t, {
        stack: n,
        epoch: this._stackEpoch
      });
    }
    markAsSingleton() {}
  };
bi(), E();
function apI(t, e, n) {
  return t.enabled && e && n < t.sessionSampleRate;
}
E();
function lpI(t) {
  return t !== "agentWorkspace";
}
E(), Ve();
function cpI(t = "orphan") {
  if (t === "post-dispose") {
    const e = new Pt();
    e.dispose();
    const n = On(() => {});
    return e.add(n), n.dispose(), "post-dispose canary written: the DisposableStore post-dispose warning is above";
  }
  return new Pt(), "orphan canary created: expect one [LEAKED DISPOSABLE] for this frame after the next major GC";
}
ym(), _J(), Wo(smt.ID, smt, {
  lazy: !0
}), Ui.as(Vv.EditorFactory).registerEditorSerializer(Xsn.Id, class {
  canSerialize() {
    return !0;
  }
  serialize() {
    return "";
  }
  deserialize(t) {
    return t.createInstance(Xsn);
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: "perfview.show",
      title: xt(8479, "Startup Performance"),
      category: Zi.Developer,
      f1: !0
    });
  }
  run(t) {
    const e = t.get(mr),
      n = smt.get();
    return e.openEditor(n.getEditorInput(), {
      pinned: !0
    });
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: "perf.insta.printAsyncCycles",
      title: xt(8480, "Print Service Cycles"),
      category: Zi.Developer,
      f1: !0
    });
  }
  run(e) {
    const n = e.get(_n);
    if (n instanceof LVc) {
      const i = n._globalGraph?.findCycleSlow();
      i ? console.warn("CYCLE", i) : console.warn("YEAH, no more cycles");
    }
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: "perf.insta.printTraces",
      title: xt(8481, "Print Service Traces"),
      category: Zi.Developer,
      f1: !0
    });
  }
  run() {
    if (gYi.all.size === 0) {
      console.log("Enable via `instantiationService.ts#_enableAllTracing`");
      return;
    }
    for (const e of gYi.all) console.log(e);
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: "perf.event.profiling",
      title: xt(8482, "Print Emitter Profiles"),
      category: Zi.Developer,
      f1: !0
    });
  }
  run() {
    if (Gbr.all.size === 0) {
      console.log("USE `EmitterOptions._profName` to enable profiling");
      return;
    }
    for (const e of Gbr.all) console.log(`${e.name}: ${e.invocationCount} invocations COST ${e.elapsedOverall}ms, ${e.listenerCount} listeners, avg cost is ${e.durations.reduce((n, i) => n + i, 0) / e.durations.length}ms`);
  }
}), Ui.as(gf.Workbench).registerWorkbenchContribution(OVc, 4);
var upI = 1e4,
  dpI = 15 * 6e4,
  hpI = 10,
  ppI = 2e3,
  mpI = 250,
  fpI = 3,
  iMb = 20,
  vYi = class extends at {
    constructor(t, e, n, i, r) {
      super(), this.storageService = t, this.experimentService = e, this.clientNumericMetricsService = n, this._gcReportingActive = !1, this._leakDiagnosticsEnabled = !1, this._reportedStacks = new Set(), this._stackReportCount = 0, this._ownsProcessTracker = lpI(i.glassWorkspaceRole), this._ownsProcessTracker && (Rl.developmentTooling && this._register(r.register("disposableLeakCanary", cpI)), this._gcTrackerEnabled = this._register(tp(this.storageService, "disposableTrackingEnabled")), this._sync(), this._register(sn.fromObservable(this._gcTrackerEnabled)(this._sync, this)), this._register(this.experimentService.onDidChangeGates(s => {
        const o = !s.changedConfigs || s.changedConfigs.has("leaked_disposables_tracker"),
          a = !s.changedGates || s.changedGates.has("park_inline_diffs");
        (o || a) && this._applyLeakedTrackerConfig();
        const l = !s.changedConfigs || s.changedConfigs.has("gc_disposable_leak_reporting"),
          c = !s.changedGates || s.changedGates.has("disposable_leak_reporting");
        (l || c) && this._applyGcReportingConfig();
      })), this._applyLeakedTrackerConfig(), this._applyGcReportingConfig());
    }
    _getConfig() {
      return this.experimentService.getDynamicConfig("leaked_disposables_tracker", {
        disableExposureLog: !0
      });
    }
    _installTracker(t) {
      Fbr(t);
    }
    _sync() {
      !this._ownsProcessTracker || !this._gcTrackerEnabled || (this._gcTrackerEnabled.get() || this._gcReportingActive ? (this._gcTracker ??= new wpd(), this._installTracker(this._gcTracker)) : (this._gcTracker = void 0, this._installTracker(this._leakedTracker ?? null)));
    }
    _applyGcReportingConfig() {
      if (!this._ownsProcessTracker) return;
      const t = this.experimentService.getDynamicConfig("gc_disposable_leak_reporting", {
          disableExposureLog: !0
        }),
        e = this.experimentService.checkFeatureGate("disposable_leak_reporting", {
          disableExposureLog: !0
        });
      this._gcSessionRoll ??= Math.random();
      const n = apI(t, e, this._gcSessionRoll);
      n !== this._gcReportingActive && (this._gcReportingActive = n, this._sync());
    }
    _applyLeakedTrackerConfig() {
      if (!this._ownsProcessTracker) return;
      const t = this._getConfig();
      if (this._leakDiagnosticsEnabled = this.experimentService.checkFeatureGate("park_inline_diffs", {
        disableExposureLog: !0
      }), t.enabled && !this._leakedTracker) this._leakedTracker = new opI(), this._sync();else if (!t.enabled && this._leakedTracker) {
        this._stopReporting(), this._leakedTracker.deactivate(), this._leakedTracker = void 0, this._sync();
        return;
      }
      t.enabled && this._leakedTracker && (this._leakedTracker.setCaptureCreationStacks(this._leakDiagnosticsEnabled), this._startReporting(t.reportIntervalMs));
    }
    _startReporting(t) {
      this._stopReporting();
      const e = Math.max(upI, Math.min(dpI, t));
      this._reportMetrics(), this._reportInterval = globalThis.setInterval(() => {
        this._reportMetrics();
      }, e);
    }
    _stopReporting() {
      this._reportInterval !== void 0 && (globalThis.clearInterval(this._reportInterval), this._reportInterval = void 0);
    }
    _reportMetrics() {
      if (!this._leakedTracker) return;
      const t = this._leakedTracker.totalRetained;
      if (this.clientNumericMetricsService.report("leaked_disposables.total_retained", t), !this._leakDiagnosticsEnabled || t < ppI) return;
      const e = new Map();
      for (const [i, r] of this._leakedTracker.retainedByClass) {
        const s = i.replace(/[^A-Za-z0-9_]/g, "_").slice(0, 64) || "unknown";
        e.set(s, (e.get(s) ?? 0) + r);
      }
      const n = [...e].sort((i, r) => r[1] - i[1]).slice(0, hpI);
      for (const [i, r] of n) this.clientNumericMetricsService.report(`leaked_disposables.by_class.${i}`, r);
      this._reportLeakStacks();
    }
    _reportLeakStacks() {
      if (!(!this._leakedTracker || this._stackReportCount >= iMb)) {
        for (const {
          className: t,
          count: e,
          stack: n
        } of this._leakedTracker.topRetainedByStack(fpI)) if (!(e < mpI || this._reportedStacks.has(n)) && (this._reportedStacks.add(n), this._stackReportCount++, Sr(new tpI(t, e, n)), this._stackReportCount >= iMb)) return;
      }
    }
    dispose() {
      this._ownsProcessTracker && (this._stopReporting(), this._leakedTracker && (this._leakedTracker.deactivate(), this._leakedTracker = void 0), this._installTracker(null)), super.dispose();
    }
  };
vYi.Id = "perf.disposableTracking", vYi = Ae([F(0, yi), F(1, Pr), F(2, SY), F(3, cs), F(4, KB)], vYi), Wo(vYi.Id, vYi, Ho.Eventually), E(), ss(), E(), Lt(), ss(), Vi(), A_(), Gu(), Hse(), Gs(), na(), vs(), Wm(), hb(), CF(), bs(), jp(), Lk(), kc(), Sn(), Ns(), E(), Lt();
var gpI = 160;
function Tjn(t, e = gpI) {
  let n;
  try {
    n = JSON.stringify(t) ?? String(t);
  } catch {
    n = String(t);
  }
  return n.length <= e ? n : `${n.slice(0, Math.max(0, e - 1))}\u2026`;
}
function FVc(t, e, n) {
  const i = (o, a) => o.label.localeCompare(a.label),
    r = e.filter(o => o.hasOverride).sort(i),
    s = e.filter(o => !o.hasOverride).sort(i);
  return r.length > 0 && (t.push({
    type: "separator",
    label: D(12578, null, n.overriddenSection, r.length)
  }), t.push(...r)), s.length > 0 && (t.push({
    type: "separator",
    label: n.defaultSection
  }), t.push(...s)), r.length;
}
var BVc = {
    sortByLabel: !1
  },
  rMb = 3e4,
  UVc = "[ToggleStatsigDummyConsoleLoop]",
  _Yi,
  jVc;
function sMb() {
  _Yi !== void 0 && (Ut.clearInterval(_Yi), _Yi = void 0), jVc?.dispose(), jVc = void 0;
}
var oMb = class Mfy extends ln {
  constructor() {
    super({
      id: Mfy.ID,
      title: xt(12572, "Manage Feature Flag Overrides"),
      category: Zi.Developer,
      f1: !0,
      precondition: ft.or(ch, Sm),
      metadata: {
        description: xt(12573, "Manage feature flag overrides for development and testing")
      }
    });
  }
  async run(e) {
    const n = e.get(Pl),
      i = e.get(Pr),
      r = e.get($r),
      s = e.get(oy),
      o = e.get(AO),
      a = e.get(Fy),
      l = e.get(oc),
      c = a.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1;
    if (s.isBuilt && !s.isExtensionDevelopment && !c) {
      r.warn(D(12509, null));
      return;
    }
    if (Rbt.length === 0) {
      r.info(D(12510, null));
      return;
    }
    await this.showFeatureFlagList(n, i, o, r, l);
  }
  async showFeatureFlagList(e, n, i, r, s) {
    const o = n.getFeatureFlagOverrides(),
      a = Rbt.map(d => {
        const h = n.checkFeatureGate(d, {
            disableExposureLog: !0
          }),
          p = n.hasFeatureFlagOverride(d),
          f = p ? o.get(d) : void 0;
        let g, _;
        return p ? (g = f ? yt.circleFilled : yt.circleSlash, _ = D(12511, null, f ? "Enabled" : "Disabled")) : (g = h ? yt.check : yt.x, _ = D(12512, null, h ? "Enabled" : "Disabled")), {
          label: d,
          description: _,
          detail: p ? D(12513, null, EAe[d].default ? "enabled" : "disabled") : D(12514, null),
          flag: d,
          currentValue: h,
          hasOverride: p,
          overrideValue: f,
          iconClass: ni.asClassName(g)
        };
      }),
      l = [],
      c = FVc(l, a, {
        overriddenSection: D(12515, null),
        defaultSection: D(12516, null)
      });
    l.push({
      type: "separator",
      label: D(12517, null)
    }), l.push({
      label: D(12518, null),
      description: D(12519, null),
      currentValue: !1,
      hasOverride: !1,
      iconClass: ni.asClassName(yt.sync)
    }, {
      label: D(12520, null),
      description: D(12521, null),
      currentValue: !1,
      hasOverride: !1,
      iconClass: ni.asClassName(yt.package)
    }), c > 0 && l.push({
      label: D(12522, null),
      description: D(12523, null, c),
      currentValue: !1,
      hasOverride: !1,
      iconClass: ni.asClassName(yt.trash)
    });
    const u = await e.pick(l, {
      placeHolder: c > 0 ? D(12524, null, c) : D(12525, null),
      title: D(12526, null),
      matchOnDescription: !0,
      ...BVc
    });
    if (u) {
      if (u.label === D(12527, null)) {
        r.info(D(12528, null));
        try {
          await i.refreshStatsigConfig(), r.info(D(12529, null));
        } catch (d) {
          r.error(D(12530, null, d.message || String(d)));
        }
        await this.showFeatureFlagList(e, n, i, r, s);
        return;
      }
      if (u.label === D(12531, null)) {
        await this.setAllToBundledValues(e, n, r), await this.showFeatureFlagList(e, n, i, r, s);
        return;
      }
      if (u.label === D(12532, null)) {
        await this.clearAllOverrides(e, n, i, r), await this.showFeatureFlagList(e, n, i, r, s);
        return;
      }
      u.flag && (await this.manageFlagOverride(u, e, n, r, s), await this.showFeatureFlagList(e, n, i, r, s));
    }
  }
  async manageFlagOverride(e, n, i, r, s) {
    const o = e.flag;
    if (o === void 0) return;
    const a = e.hasOverride ? (e.overrideValue ? "enabled" : "disabled") + " (overridden)" : (e.currentValue ? "enabled" : "disabled") + " (current)",
      l = [];
    l.push({
      label: D(12533, null),
      description: D(12534, null),
      iconClass: ni.asClassName(yt.linkExternal)
    }), e.hasOverride && l.push({
      label: D(12535, null),
      description: D(12536, null),
      iconClass: ni.asClassName(yt.discard)
    }), l.push({
      label: D(12537, null),
      description: D(12538, null),
      iconClass: ni.asClassName(yt.check)
    }, {
      label: D(12539, null),
      description: D(12540, null),
      iconClass: ni.asClassName(yt.x)
    });
    const c = await n.pick(l, {
      placeHolder: D(12541, null, o, a),
      title: D(12542, null, o)
    });
    if (c) if (c.label === D(12543, null)) {
      const u = `https://console.statsig.com/5oWaLs1Xr8U2ei9Hq2R45w/gates/${o}`;
      s.open(st.parse(u));
    } else c.label === D(12544, null) ? (i.setFeatureFlagOverride(o, !0), r.info(D(12545, null, o))) : c.label === D(12546, null) ? (i.setFeatureFlagOverride(o, !1), r.info(D(12547, null, o))) : c.label === D(12548, null) && (i.clearFeatureFlagOverride(o), r.info(D(12549, null, o)));
  }
  async setAllToBundledValues(e, n, i) {
    const r = Rbt.length,
      s = [{
        label: D(12550, null),
        description: D(12551, null, r),
        iconClass: ni.asClassName(yt.check)
      }, {
        label: D(12552, null),
        description: D(12553, null),
        iconClass: ni.asClassName(yt.x)
      }],
      o = await e.pick(s, {
        placeHolder: D(12554, null),
        title: D(12555, null)
      });
    if (!o || o.label !== D(12556, null)) return;
    let a = 0;
    for (const l of Rbt) {
      const c = EAe[l].default;
      n.setFeatureFlagOverride(l, c), a++;
    }
    i.info(D(12557, null, a));
  }
  async clearAllOverrides(e, n, i, r) {
    const o = n.getFeatureFlagOverrides().size,
      a = [{
        label: D(12558, null),
        description: D(12559, null, o),
        iconClass: ni.asClassName(yt.check)
      }, {
        label: D(12560, null),
        description: D(12561, null),
        iconClass: ni.asClassName(yt.x)
      }],
      l = await e.pick(a, {
        placeHolder: D(12562, null, o),
        title: D(12563, null)
      });
    !l || l.label !== D(12564, null) || (n.clearAllFeatureFlagOverrides(), r.info(D(12565, null, o)));
  }
};
oMb.ID = "workbench.action.manageFeatureFlagOverrides";
var vpI = oMb,
  aMb = class Dfy extends ln {
    constructor() {
      super({
        id: Dfy.ID,
        title: xt(12574, "Toggle Simulate Production Mode"),
        category: Zi.Developer,
        f1: !0,
        precondition: ft.or(ch, Sm),
        metadata: {
          description: xt(12575, "Toggle simulate production mode (ignore dev/internal targeting in Statsig evaluations)")
        }
      });
    }
    async run(e) {
      const n = e.get(AO),
        i = e.get($r),
        r = e.get(oy),
        o = e.get(Fy).cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1;
      if (r.isBuilt && !r.isExtensionDevelopment && !o) {
        i.warn(D(12566, null));
        return;
      }
      const a = n.getIgnoreDevStatus();
      n.setIgnoreDevStatus(!a), a ? i.info(D(12568, null)) : i.info(D(12567, null));
    }
  };
aMb.ID = "workbench.action.toggleSimulateProd";
var _pI = aMb,
  lMb = class Nfy extends ln {
    constructor() {
      super({
        id: Nfy.ID,
        title: xt(12576, "Toggle Statsig Dummy Config Console Loop"),
        category: Zi.Developer,
        f1: !0,
        precondition: ft.or(ch, Sm),
        metadata: {
          description: xt(12577, "Start or stop logging statsig_dummy_gauge_config.dummy to the developer console on an interval (metrics always on)")
        }
      });
    }
    async run(e) {
      const n = e.get(Pr),
        i = e.get($r),
        r = e.get(oy),
        s = e.get(Fy),
        o = e.get(Cp),
        a = s.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1;
      if (r.isBuilt && !r.isExtensionDevelopment && !a) {
        i.warn(D(12569, null));
        return;
      }
      let l;
      _Yi !== void 0 ? (sMb(), console.warn(UVc, "console loop stopped"), l = !1) : (jVc = o.onWillShutdown(() => sMb()), _Yi = Ut.setInterval(() => {
        const c = n.getDynamicConfigParam("statsig_dummy_gauge_config", "dummy", {
          disableExposureLog: !1
        });
        console.warn(UVc, "statsig_dummy_gauge_config.dummy =", c);
      }, rMb), console.warn(UVc, "console loop started (every " + rMb + "ms); statsig.dummy_gauge_config emits every 30s regardless"), l = !0), l ? i.info(D(12570, null)) : i.info(D(12571, null));
    }
  };
lMb.ID = "workbench.action.toggleStatsigDummyConsoleLoop";
var bpI = lMb;
E(), Lt(), ss(), Vi(), A_(), Gu(), bs(), Hse(), $xv(), E();
function ypI(t, e, n) {
  return {
    ...(e.hasExperimentOverride(t) ? e.getExperimentOverrides().get(t) : e.getExperiment(t, {
      disableExposureLog: !0
    })),
    ...n
  };
}
function SpI(t, e) {
  return e.hasExperimentOverride(t) ? e.getExperimentOverrides().get(t) : e.getExperiment(t, {
    disableExposureLog: !0
  });
}
Gs(), na(), vs(), Wm(), hb(), CF(), Lk();
var cMb = class Lfy extends ln {
  constructor() {
    super({
      id: Lfy.ID,
      title: xt(12507, "Manage Experiment Overrides"),
      category: Zi.Developer,
      f1: !0,
      precondition: ft.or(ch, Sm),
      metadata: {
        description: xt(12508, "Manage experiment parameter overrides for development and testing")
      }
    });
  }
  async run(e) {
    const n = e.get(Pl),
      i = e.get(Pr),
      r = e.get($r),
      s = e.get(oy),
      o = e.get(AO),
      l = e.get(Fy).cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1;
    if (s.isBuilt && !s.isExtensionDevelopment && !l) {
      r.warn(D(12458, null));
      return;
    }
    if (Object.keys(ZOe).length === 0) {
      r.info(D(12459, null));
      return;
    }
    await this.showExperimentList(n, i, o, r);
  }
  async showExperimentList(e, n, i, r) {
    const s = n.getExperimentOverrides(),
      o = afn.map(u => {
        const d = n.getExperiment(u, {
            disableExposureLog: !0
          }),
          h = n.hasExperimentOverride(u),
          p = h ? s.get(u) : void 0;
        let f, g;
        if (h) {
          f = yt.edit;
          const b = Tjn(p ?? d);
          g = D(12460, null, b);
        } else f = yt.check, g = D(12461, null, Tjn(d));
        return {
          label: u,
          description: g,
          detail: h ? D(12462, null, Tjn(ZOe[u].fallbackValues, 240)) : D(12463, null),
          experiment: u,
          currentValue: d,
          hasOverride: h,
          overrideValue: p,
          iconClass: ni.asClassName(f)
        };
      }),
      a = [],
      l = FVc(a, o, {
        overriddenSection: D(12464, null),
        defaultSection: D(12465, null)
      });
    a.push({
      type: "separator",
      label: D(12466, null)
    }), a.push({
      label: D(12467, null),
      description: D(12468, null),
      currentValue: void 0,
      hasOverride: !1,
      iconClass: ni.asClassName(yt.package)
    }), l > 0 && a.push({
      label: D(12469, null),
      description: D(12470, null, l),
      currentValue: void 0,
      hasOverride: !1,
      iconClass: ni.asClassName(yt.trash)
    });
    const c = await e.pick(a, {
      placeHolder: l > 0 ? D(12471, null, l) : D(12472, null),
      title: D(12473, null),
      matchOnDescription: !0,
      ...BVc
    });
    if (c) {
      if (c.label === D(12474, null)) {
        await this.setAllToBundledValues(e, n, r), await this.showExperimentList(e, n, i, r);
        return;
      }
      if (c.label === D(12475, null)) {
        await this.clearAllOverrides(e, n, i, r), await this.showExperimentList(e, n, i, r);
        return;
      }
      c.experiment && (await this.manageExperimentOverride(c, e, n, r), await this.showExperimentList(e, n, i, r));
    }
  }
  async manageExperimentOverride(e, n, i, r) {
    const s = e.experiment;
    if (s === void 0) return;
    const o = [];
    e.hasOverride && o.push({
      action: "remove",
      label: D(12476, null),
      description: D(12477, null),
      iconClass: ni.asClassName(yt.discard)
    });
    const a = Uxv(s);
    for (const u of a) {
      const d = otc(s, u);
      if (d !== void 0) for (const h of d) {
        const p = String(h);
        o.push({
          action: "enum",
          paramName: u,
          enumValue: h,
          label: D(12478, null, u, p),
          description: D(12479, null),
          iconClass: ni.asClassName(yt.check)
        });
      }
    }
    o.push({
      action: "json",
      label: D(12480, null),
      description: D(12481, null),
      iconClass: ni.asClassName(yt.edit)
    });
    const l = await n.pick(o, {
      placeHolder: D(12482, null, s),
      title: D(12483, null, s)
    });
    if (!l) return;
    const c = l;
    if (c.action === "remove") {
      i.clearExperimentOverride(s), r.info(D(12484, null, s));
      return;
    }
    if (c.action === "enum" && c.paramName !== void 0) {
      const u = c.paramName,
        d = ypI(s, i, {
          [u]: c.enumValue
        });
      i.setExperimentOverride(s, d), r.info(D(12485, null, s, u, String(c.enumValue)));
      return;
    }
    if (c.action === "json") {
      const u = JSON.stringify(SpI(s, i), null, 2),
        d = await n.input({
          title: D(12486, null, s),
          prompt: D(12487, null),
          value: u,
          validateInput: async h => {
            try {
              JSON.parse(h);
              return;
            } catch (p) {
              return D(12488, null, p.message || String(p));
            }
          }
        });
      if (d) try {
        const h = JSON.parse(d);
        i.setExperimentOverride(s, h), r.info(D(12489, null, s));
      } catch (h) {
        r.error(D(12490, null, h.message || String(h)));
      }
    }
  }
  async setAllToBundledValues(e, n, i) {
    const r = afn.length,
      s = [{
        label: D(12491, null),
        description: D(12492, null, r),
        iconClass: ni.asClassName(yt.check)
      }, {
        label: D(12493, null),
        description: D(12494, null),
        iconClass: ni.asClassName(yt.x)
      }],
      o = await e.pick(s, {
        placeHolder: D(12495, null),
        title: D(12496, null)
      });
    if (!o || o.label !== D(12497, null)) return;
    let a = 0;
    for (const l of afn) {
      const c = ZOe[l].fallbackValues;
      n.setExperimentOverride(l, c), a++;
    }
    i.info(D(12498, null, a));
  }
  async clearAllOverrides(e, n, i, r) {
    const s = n.getExperimentOverrides(),
      o = s.size,
      a = [{
        label: D(12499, null),
        description: D(12500, null, o),
        iconClass: ni.asClassName(yt.check)
      }, {
        label: D(12501, null),
        description: D(12502, null),
        iconClass: ni.asClassName(yt.x)
      }],
      l = await e.pick(a, {
        placeHolder: D(12503, null, o),
        title: D(12504, null)
      });
    if (!(!l || l.label !== D(12505, null))) {
      for (const c of s.keys()) n.clearExperimentOverride(c);
      r.info(D(12506, null, o));
    }
  }
};
cMb.ID = "workbench.action.manageExperimentOverrides";
var kpI = cMb;
E(), Lt(), ss(), Vi(), A_(), Gu(), bs(), Hse(), Gs(), na(), vs(), Wm(), hb(), CF(), Lk();
var uMb = class Ofy extends ln {
  constructor() {
    super({
      id: Ofy.ID,
      title: xt(12456, "Manage Dynamic Config Overrides"),
      category: Zi.Developer,
      f1: !0,
      precondition: ft.or(ch, Sm),
      metadata: {
        description: xt(12457, "Manage dynamic config parameter overrides for development and testing")
      }
    });
  }
  async run(e) {
    const n = e.get(Pl),
      i = e.get(Pr),
      r = e.get($r),
      s = e.get(oy),
      o = e.get(AO),
      l = e.get(Fy).cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1;
    if (s.isBuilt && !s.isExtensionDevelopment && !l) {
      r.warn(D(12408, null));
      return;
    }
    if (Object.keys(Ate).length === 0) {
      r.info(D(12409, null));
      return;
    }
    await this.showDynamicConfigList(n, i, o, r);
  }
  async showDynamicConfigList(e, n, i, r) {
    const s = n.getDynamicConfigOverrides(),
      o = lfn.map(u => {
        const d = n.getDynamicConfig(u, {
            disableExposureLog: !0
          }),
          h = n.hasDynamicConfigOverride(u),
          p = h ? s.get(u) : void 0;
        let f, g;
        if (h) {
          f = yt.edit;
          const b = Tjn(p ?? d);
          g = D(12410, null, b);
        } else f = yt.check, g = D(12411, null, Tjn(d));
        return {
          label: u,
          description: g,
          detail: h ? D(12412, null, Tjn(Ate[u].fallbackValues, 240)) : D(12413, null),
          config: u,
          currentValue: d,
          hasOverride: h,
          overrideValue: p,
          iconClass: ni.asClassName(f)
        };
      }),
      a = [],
      l = FVc(a, o, {
        overriddenSection: D(12414, null),
        defaultSection: D(12415, null)
      });
    a.push({
      type: "separator",
      label: D(12416, null)
    }), a.push({
      label: D(12417, null),
      description: D(12418, null),
      currentValue: void 0,
      hasOverride: !1,
      iconClass: ni.asClassName(yt.package)
    }), l > 0 && a.push({
      label: D(12419, null),
      description: D(12420, null, l),
      currentValue: void 0,
      hasOverride: !1,
      iconClass: ni.asClassName(yt.trash)
    });
    const c = await e.pick(a, {
      placeHolder: l > 0 ? D(12421, null, l) : D(12422, null),
      title: D(12423, null),
      matchOnDescription: !0,
      ...BVc
    });
    if (c) {
      if (c.label === D(12424, null)) {
        await this.setAllToBundledValues(e, n, r), await this.showDynamicConfigList(e, n, i, r);
        return;
      }
      if (c.label === D(12425, null)) {
        await this.clearAllOverrides(e, n, i, r), await this.showDynamicConfigList(e, n, i, r);
        return;
      }
      c.config && (await this.manageConfigOverride(c, e, n, r), await this.showDynamicConfigList(e, n, i, r));
    }
  }
  async manageConfigOverride(e, n, i, r) {
    const s = e.config;
    if (s === void 0) return;
    const o = [];
    e.hasOverride && o.push({
      label: D(12426, null),
      description: D(12427, null),
      iconClass: ni.asClassName(yt.discard)
    }), o.push({
      label: D(12428, null),
      description: D(12429, null),
      iconClass: ni.asClassName(yt.edit)
    });
    const a = await n.pick(o, {
      placeHolder: D(12430, null, s),
      title: D(12431, null, s)
    });
    if (a) {
      if (a.label === D(12432, null)) {
        i.clearDynamicConfigOverride(s), r.info(D(12433, null, s));
        return;
      }
      if (a.label === D(12434, null)) {
        const l = e.hasOverride ? JSON.stringify(e.overrideValue, null, 2) : JSON.stringify(Ate[s].fallbackValues, null, 2),
          c = await n.input({
            title: D(12435, null, s),
            prompt: D(12436, null),
            value: l,
            validateInput: async u => {
              try {
                JSON.parse(u);
                return;
              } catch (d) {
                return D(12437, null, d.message || String(d));
              }
            }
          });
        if (c) try {
          const u = JSON.parse(c);
          i.setDynamicConfigOverride(s, u), r.info(D(12438, null, s));
        } catch (u) {
          r.error(D(12439, null, u.message || String(u)));
        }
      }
    }
  }
  async setAllToBundledValues(e, n, i) {
    const r = lfn.length,
      s = [{
        label: D(12440, null),
        description: D(12441, null, r),
        iconClass: ni.asClassName(yt.check)
      }, {
        label: D(12442, null),
        description: D(12443, null),
        iconClass: ni.asClassName(yt.x)
      }],
      o = await e.pick(s, {
        placeHolder: D(12444, null),
        title: D(12445, null)
      });
    if (!o || o.label !== D(12446, null)) return;
    let a = 0;
    for (const l of lfn) {
      const c = Ate[l].fallbackValues;
      n.setDynamicConfigOverride(l, c), a++;
    }
    i.info(D(12447, null, a));
  }
  async clearAllOverrides(e, n, i, r) {
    const s = n.getDynamicConfigOverrides(),
      o = s.size,
      a = [{
        label: D(12448, null),
        description: D(12449, null, o),
        iconClass: ni.asClassName(yt.check)
      }, {
        label: D(12450, null),
        description: D(12451, null),
        iconClass: ni.asClassName(yt.x)
      }],
      l = await e.pick(a, {
        placeHolder: D(12452, null, o),
        title: D(12453, null)
      });
    if (!(!l || l.label !== D(12454, null))) {
      for (const c of s.keys()) n.clearDynamicConfigOverride(c);
      r.info(D(12455, null, o));
    }
  }
};
uMb.ID = "workbench.action.manageDynamicConfigOverrides";
var wpI = uMb;
sa(), CF(), E(), zo(), za(), Ve(), Sn(), fs(), wr(), sh(), ao(), bs(), A2();
var bYi = class extends at {
  constructor(t, e, n, i, r) {
    super(), this.experimentService = t, this.environmentService = e, this.fileService = n, this.pathService = i, this.workspaceContextService = r, this.syncQueue = Promise.resolve(), this.shouldSyncLocalOverrides() && (this.scheduleSync(), this._register(this.experimentService.onDidChangeGates(() => this.scheduleSync())));
  }
  shouldSyncLocalOverrides() {
    return this.environmentService.remoteAuthority === void 0;
  }
  scheduleSync() {
    this.syncQueue = this.syncQueue.then(() => this.syncOverridesToFile()).catch(t => {
      console.warn("[LocalExperimentOverridesSyncContribution] Failed to sync local experiment overrides", t);
    });
  }
  async syncOverridesToFile() {
    const t = this.workspaceContextService.getWorkspace();
    if (t.folders.length === 0 && t.configuration === void 0) return;
    const e = await SX(t, this.pathService),
      n = st.joinPath(e, uzm),
      i = this.experimentService.getOverridesForHeader();
    if (i === void 0) {
      (await this.fileService.exists(n)) && (await this.fileService.del(n));
      return;
    }
    (await this.fileService.exists(e)) || (await this.fileService.createFolder(e)), await this.fileService.writeFile(n, Ar.fromString(i));
  }
};
bYi.ID = "workbench.contrib.localExperimentOverridesSyncContribution", bYi = Ae([F(0, Pr), F(1, cs), F(2, Vr), F(3, yd), F(4, kr)], bYi);
var yYi = class {
  constructor(t) {
    this.experimentRefreshService = t;
  }
};
yYi.ID = "workbench.contrib.experimentContribution", yYi = Ae([F(0, AO)], yYi), Wo(yYi.ID, yYi, Ho.AfterRestored), Wo(bYi.ID, bYi, Ho.AfterRestored), Ht(vpI), Ht(kpI), Ht(wpI), Ht(_pI), Ht(bpI), E(), bi(), Sn(), ba(), ds(), er(), wr(), sa(), _ut(), E(), Ve(), Sn(), bi(), ju(), og(), _d(), fs(), er(), g1(), Vg(), Hl(), $o(), bd(), Iv(), sh(), ba();
var CpI = 1500,
  dMb = 1e3,
  TpI = 24,
  EpI = 120,
  IpI = "\u200B".repeat(160);
function xpI() {
  return [{
    type: "thinking",
    shimmerMs: dMb,
    thinkingDurationMs: dMb
  }, {
    type: "text",
    content: `Hi there! Welcome to Cursor.

Cursor is the best way to code with agents.

I can read your code, make edits, run commands, and help you build features end-to-end.

What do you want to work on?`
  }];
}
function ApI(t) {
  return t.length === 0 ? 1 : Math.max(1, Math.min(EpI, Math.ceil(t.length / 2)));
}