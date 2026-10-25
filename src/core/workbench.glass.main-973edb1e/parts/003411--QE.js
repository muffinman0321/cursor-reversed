function $QE(t) {
  const e = {
    channel: JUn(t.product),
    release_track: t.releaseTrack
  };
  if (t.platform && (e.platform = t.platform), t.arch && (e.arch = t.arch), t.connectionType !== void 0 && (e.connection_type = t.connectionType), t.isBackgroundComposer !== void 0 && (e.is_background_composer = String(t.isBackgroundComposer)), t.extra) for (const [n, i] of Object.entries(t.extra)) e[n] = i;
  return e;
}
KVe(), If(), cV(), sis(), ao(), _L(), jp(), E(), qn(), Ns(), Xn(), qt(), Ve(), Un(), kt();
var HQE = 3e4,
  WQE = 100,
  GQE = 20,
  oWc = gl("windowActivityService"),
  qQE = class extends at {
    constructor() {
      super(), this._onDidChangeBackgrounded = this._register(new Ze()), this.onDidChangeBackgrounded = this._onDidChangeBackgrounded.event, this._hysteresisTimer = this._register(new ZE()), this._trackedWindows = new Set(), this._windowListeners = this._register(new ua()), this._isBackgrounded = !1;
      for (const {
        window: t
      } of qte()) this._trackWindow(t);
      this._register(kW(({
        window: t
      }) => {
        this._trackWindow(t), this._update();
      })), this._register(NIr(t => {
        this._trackedWindows.delete(t), this._windowListeners.deleteAndDispose(t), this._update();
      })), this._update();
    }
    get isBackgrounded() {
      return this._isBackgrounded;
    }
    _trackWindow(t) {
      if (this._trackedWindows.has(t)) return;
      this._trackedWindows.add(t);
      const e = new Pt();
      e.add(si(t, "focus", () => this._update())), e.add(si(t, "blur", () => this._update())), e.add(si(t.document, "visibilitychange", () => this._update())), Mse(t) && e.add(ont(t, () => {
        const n = this._hasWindowFocus(t);
        return n && this._update(), n;
      }, WQE, GQE)), this._windowListeners.set(t, e);
    }
    _isDocumentHidden(t) {
      return t.document.hidden;
    }
    _hasWindowFocus(t) {
      return t.document.hasFocus();
    }
    _isInactiveNow() {
      for (const t of this._trackedWindows) if (this._hasWindowFocus(t) && !this._isDocumentHidden(t)) return !1;
      return !0;
    }
    _update() {
      this._isInactiveNow() ? this._hysteresisTimer.setIfNotSet(() => this._setBackgrounded(!0), HQE) : (this._hysteresisTimer.cancel(), this._setBackgrounded(!1));
    }
    _setBackgrounded(t) {
      this._isBackgrounded !== t && (this._isBackgrounded = t, this._onDidChangeBackgrounded.fire(t));
    }
  },
  YTb = class extends at {
    constructor(t, e, n) {
      super(), this._runner = e, this._options = n, this._timer = this._register(new JE()), this._register(t.onDidChangeBackgrounded(i => {
        this._arm(i), !i && this._options.runOnForeground && this._runner();
      })), this._arm(t.isBackgrounded);
    }
    _arm(t) {
      this._timer.cancelAndSet(this._runner, t ? this._options.backgroundIntervalMs : this._options.foregroundIntervalMs);
    }
  };
Cn(oWc, qQE, 1, 1), ybe(), rp();
var Osn = 1e3,
  KYs = Osn * 2,
  zQE = 3e4,
  VQE = 12e4,
  KQE = 5e3,
  YQE = 5e3,
  XQE = 500,
  QQE = 1e3,
  ZQE = 6e4,
  XTb = 100;
function JQE(t) {
  if (!t) return {};
  if (!Array.isArray(t)) return {
    ...t
  };
  const e = {};
  for (const n of t) {
    const i = n.indexOf(":");
    i >= 0 ? e[n.slice(0, i)] = n.slice(i + 1) : e[n] = "";
  }
  return e;
}
function QTb(t, e) {
  const n = Object.keys(e);
  if (n.length === 0) return t;
  if (n.length === 1) {
    const r = n[0];
    return t + "|" + r + ":" + e[r];
  }
  n.sort();
  let i = t + "|" + n[0] + ":" + e[n[0]];
  for (let r = 1; r < n.length; r++) i += "," + n[r] + ":" + e[n[r]];
  return i;
}
function ZTb(t, e) {
  if (t.observed += 1, t.samples.length < XTb) {
    t.samples.push(e);
    return;
  }
  const n = Math.floor(Math.random() * t.observed);
  n < XTb && (t.samples[n] = e);
}
function JTb(t, e) {
  return {
    connection_type: t.getConnection() ? "remote" : "local",
    is_background_composer: pF(e.remoteAuthority) === void 0 ? "false" : "true"
  };
}
function aWc(t, e) {
  return Jh(t.agentHostModule, e) ? t : {
    tags: t.tags,
    agentHostModule: e
  };
}
var lWc = class extends at {
  constructor(t, e, n, i, r, s, o, a) {
    super(), this.productService = t, this.remoteAgentService = e, this.workbenchEnvironmentService = n, this.storageService = i, this.configurationService = r, this._metricsProvider = void 0, this._metricsConfig = void 0, this._isDevUser = !1, this._agentHostModuleTagKeys = xmn, this._commonTagsCache = void 0, this._stampedTagsCache = new WeakMap(), this._counterBuffer = new Map(), this._gaugeBuffer = new Map(), this._distributionBuffer = new Map(), this._overflowFlushScheduled = !1, this._overflowFlushBuffers = new Set(), this._pendingIdleFlush = this._register(new ei()), this.platform = aAe, this.arch = oAe, this.channel = JUn(this.productService), this.telemetrySource = this.workbenchEnvironmentService.telemetrySource, this._smokeTestDistributionTap = this.workbenchEnvironmentService.enableSmokeTestDriver === !0 ? new Map() : void 0, this._rootWorkspaceContext = {
      tags: JTb(this.remoteAgentService, this.workbenchEnvironmentService),
      agentHostModule: a.metricTags()
    }, this._register(a.onDidChange(() => {
      this._rootWorkspaceContext = aWc(this._rootWorkspaceContext, a.metricTags());
    })), this._layout = this._computeLayoutTag(), this._register(this.configurationService.onDidChangeConfiguration(c => {
      (c.affectsConfiguration(Bct) || c.affectsConfiguration(Uct)) && (this._commonTagsCache = void 0);
    }));
    const l = this._register(new Pt());
    this._register(this.storageService.onDidChangeValue(-1, "cursor/unifiedAppLayout", l)(() => {
      this._syncLayoutTag();
    })), this._register(this.storageService.onDidChangeValue(-1, iQt, l)(() => {
      this._syncLayoutTag();
    })), this._register(new YTb(s, () => this._scheduleIdleFlush(), {
      foregroundIntervalMs: zQE,
      backgroundIntervalMs: VQE,
      runOnForeground: !0
    })), this._register(new YTb(s, () => this._pollRPCStats(), {
      foregroundIntervalMs: YQE,
      backgroundIntervalMs: ZQE
    })), this._register(o.onWillShutdown(() => {
      this._flushAggregatedToProvider();
    }));
  }
  _computeLayoutTag() {
    return YVe({
      isGlass: this.workbenchEnvironmentService.isGlass ?? !1,
      storageService: this.storageService
    });
  }
  _syncLayoutTag() {
    const t = this._computeLayoutTag();
    t !== this._layout && (this._layout = t, this._commonTagsCache = void 0);
  }
  _pollRPCStats() {
    const t = bbe.instance.getPendingRequestsSnapshot();
    for (const [e, n] of t) {
      const i = XI(e);
      this.recordDistribution({
        stat: "renderer.exthost.rpc.pending_request_count",
        value: n.total,
        tags: {
          kind: i
        }
      }, this._rootWorkspaceContext);
    }
  }
  _getStampedCommonTags() {
    let t = this._commonTagsCache;
    return t || (t = {
      channel: this.channel,
      release_track: V1s(this.configurationService),
      layout: this._layout,
      "user.is_dev": String(this._isDevUser)
    }, this.platform && (t.platform = this.platform), this.arch && (t.arch = this.arch), this.telemetrySource !== void 0 && (t[FQE] = this.telemetrySource), this._commonTagsCache = t), t;
  }
  _addAgentHostModuleTags(t, e) {
    const n = e.agentHostModule;
    if (n !== void 0) for (const i of this._agentHostModuleTagKeys) t[i] === void 0 && (t[i] = n[i]);
  }
  _stampTags(t, e) {
    const n = this._getStampedCommonTags(),
      i = JQE(t),
      r = i.layout;
    return this._addAgentHostModuleTags(i, e), Object.assign(i, e.tags, n), r !== void 0 && (i.layout = r), i;
  }
  _stampedTagsAndKey(t, e, n) {
    if (e !== void 0 && Object.isFrozen(e)) {
      const r = this._getStampedCommonTags();
      let s = this._stampedTagsCache.get(e);
      (!s || s.commonTags !== r || s.workspaceContext !== n) && (s = {
        workspaceContext: n,
        commonTags: r,
        stamped: this._stampTags(e, n),
        keyByStat: new Map()
      }, this._stampedTagsCache.set(e, s));
      let o = s.keyByStat.get(t);
      return o === void 0 && (o = QTb(t, s.stamped), s.keyByStat.set(t, o)), {
        tagsMap: s.stamped,
        key: o
      };
    }
    const i = this._stampTags(e, n);
    return {
      tagsMap: i,
      key: QTb(t, i)
    };
  }
  getCommonTags(t) {
    const e = {};
    return this._addAgentHostModuleTags(e, t), Object.assign(e, this._getStampedCommonTags(), t.tags), delete e["user.is_dev"], e;
  }
  _shouldStoreMetric() {
    return this._metricsConfig ? this._metricsConfig.enabledInNonPrivacyMode === !0 : !0;
  }
  _emitBatchedMetrics(t, e) {
    if (e.length !== 0) for (let n = 0; n < e.length; n += Osn) t.batch(e.slice(n, n + Osn));
  }
  _flushCounterBuffer() {
    const t = this._metricsProvider;
    if (this._shouldStoreMetric() && t && this._counterBuffer.size > 0) {
      const e = [];
      for (const n of this._counterBuffer.values()) {
        const i = n.tags;
        e.push({
          kind: "increment",
          stat: n.stat,
          value: n.delta,
          tags: i
        });
      }
      this._emitBatchedMetrics(t, e);
    }
    this._counterBuffer.clear();
  }
  _flushGaugeBuffer() {
    const t = this._metricsProvider;
    if (this._shouldStoreMetric() && t && this._gaugeBuffer.size > 0) {
      const e = [];
      for (const n of this._gaugeBuffer.values()) e.push({
        kind: "gauge",
        stat: n.stat,
        value: n.value,
        tags: n.tags
      });
      this._emitBatchedMetrics(t, e);
    }
    this._gaugeBuffer.clear();
  }
  _flushDistributionBuffer() {
    const t = this._metricsProvider;
    if (this._shouldStoreMetric() && t && this._distributionBuffer.size > 0) {
      const e = [];
      for (const n of this._distributionBuffer.values()) e.push({
        kind: "distribution_samples",
        stat: n.stat,
        values: n.samples,
        tags: n.tags
      });
      this._emitBatchedMetrics(t, e);
    }
    this._distributionBuffer.clear();
  }
  _scheduleOverflowFlush(t) {
    this._overflowFlushBuffers.add(t), !this._overflowFlushScheduled && (this._overflowFlushScheduled = !0, Ut.setTimeout(() => {
      this._overflowFlushScheduled = !1;
      const e = [...this._overflowFlushBuffers];
      this._overflowFlushBuffers.clear();
      for (const n of e) switch (n) {
        case "counter":
          this._flushCounterBuffer();
          break;
        case "gauge":
          this._flushGaugeBuffer();
          break;
        case "distribution":
          this._flushDistributionBuffer();
          break;
        default:
          {
            const i = n;
            throw new Error(`Unexpected buffer kind: ${i}`);
          }
      }
    }, 0));
  }
  _scheduleIdleFlush() {
    this._pendingIdleFlush.value || (this._pendingIdleFlush.value = _4(Ut, () => {
      this._pendingIdleFlush.clear(), this._flushAggregatedToProvider();
    }, KQE));
  }
  _flushAggregatedToProvider() {
    const t = this._metricsProvider;
    if (!this._shouldStoreMetric()) {
      this._counterBuffer.clear(), this._gaugeBuffer.clear(), this._distributionBuffer.clear();
      return;
    }
    t && (this._flushCounterBuffer(), this._flushGaugeBuffer(), this._flushDistributionBuffer());
  }
  recordIncrement(t, e) {
    if (!this._shouldStoreMetric()) return;
    const {
        tagsMap: n,
        key: i
      } = this._stampedTagsAndKey(t.stat, t.tags, e),
      r = t.value ?? 1,
      s = this._counterBuffer.get(i);
    if (s) s.delta += r;else {
      if (this._counterBuffer.size >= Osn && (this._scheduleOverflowFlush("counter"), this._counterBuffer.size >= KYs)) return;
      this._counterBuffer.set(i, {
        stat: t.stat,
        tags: n,
        delta: r
      });
    }
  }
  recordDistribution(t, e) {
    if (this._recordSmokeTestSample(t.stat, t.value), !this._shouldStoreMetric()) return;
    const {
        tagsMap: n,
        key: i
      } = this._stampedTagsAndKey(t.stat, t.tags, e),
      r = this._distributionBuffer.get(i);
    if (r) ZTb(r, t.value);else {
      if (this._distributionBuffer.size >= Osn && (this._scheduleOverflowFlush("distribution"), this._distributionBuffer.size >= KYs)) return;
      this._distributionBuffer.set(i, {
        stat: t.stat,
        tags: n,
        samples: [t.value],
        observed: 1
      });
    }
  }
  recordDistributionSamples(t, e) {
    if (this._smokeTestDistributionTap) for (const s of t.values) this._recordSmokeTestSample(t.stat, s);
    if (!this._shouldStoreMetric() || t.values.length === 0) return;
    const {
      tagsMap: n,
      key: i
    } = this._stampedTagsAndKey(t.stat, t.tags, e);
    let r = this._distributionBuffer.get(i);
    if (!r) {
      if (this._distributionBuffer.size >= Osn && (this._scheduleOverflowFlush("distribution"), this._distributionBuffer.size >= KYs)) return;
      r = {
        stat: t.stat,
        tags: n,
        samples: [],
        observed: 0
      }, this._distributionBuffer.set(i, r);
    }
    for (let s = 0; s < t.values.length; s++) ZTb(r, t.values[s]);
  }
  _recordSmokeTestSample(t, e) {
    const n = this._smokeTestDistributionTap;
    if (!n) return;
    let i = n.get(t);
    if (!i) {
      if (n.size >= XQE) return;
      i = [], n.set(t, i);
    }
    i.push(e), i.length > QQE && i.shift();
  }
  getDistributionValuesForSmokeTest(t) {
    return [...(this._smokeTestDistributionTap?.get(t) ?? [])];
  }
  recordGauge(t, e) {
    if (!this._shouldStoreMetric()) return;
    const {
        tagsMap: n,
        key: i
      } = this._stampedTagsAndKey(t.stat, t.tags, e),
      r = this._gaugeBuffer.get(i);
    if (r) r.value = t.value;else {
      if (this._gaugeBuffer.size >= Osn && (this._scheduleOverflowFlush("gauge"), this._gaugeBuffer.size >= KYs)) return;
      this._gaugeBuffer.set(i, {
        stat: t.stat,
        tags: n,
        value: t.value
      });
    }
  }
  flush() {
    return this._flushAggregatedToProvider(), this._metricsProvider?.flush?.() ?? Promise.resolve();
  }
  registerMetricsProvider(t) {
    this._metricsProvider && !t && this._flushAggregatedToProvider(), this._metricsProvider = t, t && this._flushAggregatedToProvider();
  }
  unregisterMetricsProvider() {
    this._flushAggregatedToProvider(), this._metricsProvider = void 0;
  }
  setMetricsConfig(t) {
    this._metricsConfig = t;
    const e = xmn.filter(n => !t.excludedAgentHostModuleTagKeys.includes(n));
    dm(e, this._agentHostModuleTagKeys) || (this._agentHostModuleTagKeys = e, this._commonTagsCache = void 0);
  }
  setIsDevUser(t) {
    this._isDevUser !== t && (this._isDevUser = t, this._commonTagsCache = void 0);
  }
  dispose() {
    this._pendingIdleFlush.clear(), this._flushAggregatedToProvider(), super.dispose();
  }
};
lWc = Ae([F(0, _c), F(1, Fh), F(2, cs), F(3, yi), F(4, fi), F(5, oWc), F(6, Cp), F(7, STt)], lWc);
var cWc = class extends at {
  constructor(t, e, n, i, r) {
    super(), this.windowMetricsService = t;
    const s = JTb(e, n);
    this._workspaceContext = {
      tags: s,
      agentHostModule: i.metricTags()
    }, this._windowContext = {
      tags: s,
      agentHostModule: r.metricTags()
    }, this._register(i.onDidChange(() => {
      this._workspaceContext = aWc(this._workspaceContext, i.metricTags());
    })), this._register(r.onDidChange(() => {
      this._windowContext = aWc(this._windowContext, r.metricTags());
    })), this._ownsWindowProvider = !n.isGlass || n.glassWorkspaceRole === "rootWorkspace";
  }
  _contextOf(t) {
    return t.scope === "window" ? this._windowContext : this._workspaceContext;
  }
  increment(t) {
    this.windowMetricsService.recordIncrement(t, this._contextOf(t));
  }
  distribution(t) {
    this.windowMetricsService.recordDistribution(t, this._contextOf(t));
  }
  gauge(t) {
    this.windowMetricsService.recordGauge(t, this._contextOf(t));
  }
  distributionSamples(t) {
    this.windowMetricsService.recordDistributionSamples(t, this._workspaceContext);
  }
  flush() {
    return this.windowMetricsService.flush();
  }
  registerMetricsProvider(t) {
    this._ownsWindowProvider && this.windowMetricsService.registerMetricsProvider(t);
  }
  unregisterMetricsProvider() {
    this._ownsWindowProvider && this.windowMetricsService.unregisterMetricsProvider();
  }
  setMetricsConfig(t) {
    this.windowMetricsService.setMetricsConfig(t);
  }
  setIsDevUser(t) {
    this.windowMetricsService.setIsDevUser(t);
  }
  getCommonTags() {
    return this.windowMetricsService.getCommonTags(this._workspaceContext);
  }
  getDistributionValuesForSmokeTest(t) {
    return this.windowMetricsService.getDistributionValuesForSmokeTest(t);
  }
};
cWc = Ae([F(0, wFo), F(1, Fh), F(2, cs), F(3, VFe), F(4, STt)], cWc), Cn(wFo, lWc, 1, 1), Cn(Mh, cWc, 1), bs(), CF(), vgs(), E(), kt(), Un(), Ve(), Ns(), bs(), rp();
var eZE = 3e4,
  tZE = gl("statsigDummyGaugeMetricEmitterService"),
  uWc = class extends at {
    constructor(t, e) {
      super(), this.experimentService = t, this.metricsService = e;
      const n = () => {
        const i = this.experimentService.getDynamicConfigParam("statsig_dummy_gauge_config", "dummy", {
          disableExposureLog: !1
        });
        typeof i != "number" || !Number.isFinite(i) || this.metricsService.increment({
          stat: "statsig_dummy_value_client",
          value: 1,
          tags: {
            statsigdummyvalue: String(i)
          }
        });
      };
      n(), this._timer = Ut.setInterval(n, eZE), this._register({
        dispose: () => {
          this._timer !== void 0 && (Ut.clearInterval(this._timer), this._timer = void 0);
        }
      });
    }
  };
uWc = Ae([F(0, Pr), F(1, Mh)], uWc), Cn(tZE, uWc, 0, 1), E(), Ns(), Kg(), Xn(), fo(), bi(), qt(), Ve(), Un(), Xi(), kc(), er(), bs(), bd(), p2s(), E();
var nZE = "Cloud Agents",
  iZE = "statuspage:incident",
  rZE = "See status.cursor.com for the latest updates.",
  dWc = 1440 * 60 * 1e3,
  sZE = [{
    id: "rflc60xp5jp2",
    name: "IDE"
  }, {
    id: "mwv1g9sc7kdh",
    name: "Cloud Agents"
  }, {
    id: "jh0714rgjgt4",
    name: "cursor.com"
  }],
  ejn = {
    minor: 1,
    major: 2
  };
function tjn(t) {
  return t !== null && typeof t == "object" && !Array.isArray(t);
}
function hWc(t, e, n, i) {
  return {
    title: t,
    description: e,
    severity: n,
    incidentId: i?.incidentId,
    updateId: i?.updateId,
    updatedAtMs: i?.updatedAtMs
  };
}
function eEb(t) {
  if (t !== "operational") return t === "major_outage" ? "major" : "minor";
}
function oZE(t) {
  return t === "major" || t === "critical" ? "major" : "minor";
}
function aZE(t, e) {
  return e !== void 0 && ejn[e] > ejn[t] ? e : t;
}
function Fsn(t) {
  return typeof t == "string" && t.length > 0 ? t : void 0;
}
function pWc(t) {
  if (typeof t != "string") return;
  const e = Date.parse(t);
  return Number.isFinite(e) ? e : void 0;
}
function tEb(t) {
  return `${t.title}|${t.description}`;
}
function lZE(t) {
  switch (t) {
    case "operational":
      return "operational";
    case "degraded_performance":
      return "degraded performance";
    case "partial_outage":
      return "a partial outage";
    case "major_outage":
      return "a major outage";
    case "under_maintenance":
      return "maintenance";
    default:
      return t.replace(/_/g, " ");
  }
}
function nEb(t) {
  if (!Array.isArray(t)) return [];
  const e = [];
  for (const n of t) {
    if (!tjn(n) || n.group === !0) continue;
    const i = Fsn(n.id),
      r = Fsn(n.name),
      s = Fsn(n.status);
    i !== void 0 && r !== void 0 && s !== void 0 && e.push({
      id: i,
      name: r,
      status: s
    });
  }
  return e;
}
function iEb(t) {
  return sZE.some(e => e.id === t.id || e.name === t.name);
}
function rEb(t) {
  let e;
  for (const n of t) {
    const i = eEb(n.status);
    i !== void 0 && (e === void 0 || ejn[i] > ejn[e.severity]) && (e = {
      component: n,
      severity: i
    });
  }
  return e;
}
function cZE(t) {
  if (!tjn(t)) return null;
  const e = Fsn(t.name);
  if (e === void 0) return null;
  const n = nEb(t.components),
    i = n.filter(iEb);
  if (i.length === 0) return null;
  const r = rEb(i)?.severity,
    s = i.length === n.length ? aZE(oZE(t.impact), r) : r ?? "minor",
    o = Array.isArray(t.incident_updates) && tjn(t.incident_updates[0]) ? t.incident_updates[0] : {};
  return hWc(e, Fsn(o.body) ?? rZE, s, {
    incidentId: Fsn(t.id),
    updateId: Fsn(o.id),
    updatedAtMs: pWc(o.display_at) ?? pWc(o.created_at) ?? pWc(t.updated_at)
  });
}
function uZE(t, e) {
  const n = ejn[e.severity] - ejn[t.severity];
  return n !== 0 ? n : (e.updatedAtMs ?? 0) - (t.updatedAtMs ?? 0);
}
function dZE(t) {
  if (!tjn(t) || !Array.isArray(t.components) || !Array.isArray(t.incidents)) return;
  const e = nEb(t.components),
    n = e.find(l => l.name === nZE),
    i = n === void 0 ? void 0 : eEb(n.status),
    r = t.incidents.map(cZE).filter(l => l !== null).sort(uZE);
  if (r.length > 0) return {
    candidate: r[0],
    cloudAgentsSeverity: i
  };
  const s = rEb(e.filter(iEb));
  if (s === void 0) return {
    candidate: null,
    cloudAgentsSeverity: i
  };
  const {
    component: o,
    severity: a
  } = s;
  return {
    candidate: hWc(o.name, `status.cursor.com reports ${lZE(o.status)} for ${o.name}.`, a, {
      incidentId: `statuspage:component:${o.id}`,
      updateId: void 0,
      updatedAtMs: void 0
    }),
    cloudAgentsSeverity: i
  };
}
function mWc(t) {
  return !t.enabled || !t.title || !t.description ? null : hWc(t.title, t.description, "minor");
}
function hZE({
  enabled: t,
  statsigCandidate: e,
  statuspageCandidate: n,
  cloudAgentsSeverity: i,
  previous: r,
  nowMs: s
}) {
  if (!t) return {
    kind: "none"
  };
  const o = e !== null ? "override" : "statuspage",
    a = e ?? n;
  return a !== null ? {
    kind: "incident",
    id: o === "override" ? `override:${a.title}` : a.incidentId ?? iZE,
    updateId: a.updateId ?? a.description,
    severity: a.severity,
    source: o,
    title: a.title,
    description: a.description,
    updatedAtMs: a.updatedAtMs,
    cloudAgentsSeverity: i
  } : r.kind === "incident" ? {
    kind: "resolved",
    id: r.id,
    title: r.title,
    resolvedAtMs: s
  } : r;
}
function pZE(t, e) {
  switch (t.kind) {
    case "none":
      return e.kind === "none";
    case "incident":
      return e.kind === "incident" && t.id === e.id && t.updateId === e.updateId && t.severity === e.severity && t.source === e.source && t.title === e.title && t.description === e.description && t.updatedAtMs === e.updatedAtMs && t.cloudAgentsSeverity === e.cloudAgentsSeverity;
    case "resolved":
      return e.kind === "resolved" && t.id === e.id && t.title === e.title && t.resolvedAtMs === e.resolvedAtMs;
  }
}
function mZE(t, e, n) {
  return t.identity === e && n - t.dismissedAtMs < dWc;
}
function fZE({
  statsigConfig: t,
  statuspageCandidate: e,
  dismissals: n,
  nowMs: i
}) {
  const r = mWc(t) ?? e,
    s = r === null ? void 0 : tEb(r);
  return r === null || s === void 0 || n.some(o => mZE(o, s, i)) ? {
    kind: "none"
  } : {
    kind: "visible",
    identity: s,
    title: r.title,
    description: r.description
  };
}
function sEb(t) {
  return !tjn(t) || typeof t.identity != "string" || t.identity.length === 0 || typeof t.dismissedAtMs != "number" || !Number.isFinite(t.dismissedAtMs) || t.dismissedAtMs <= 0 ? null : {
    identity: t.identity,
    dismissedAtMs: t.dismissedAtMs
  };
}
function oEb(t) {
  if (t === void 0) return [];
  try {
    const e = JSON.parse(t);
    return Array.isArray(e) ? e.map(sEb).filter(n => n !== null) : [];
  } catch {
    return [];
  }
}
function gZE(t, e) {
  if (t === void 0) return null;
  let n;
  try {
    n = JSON.parse(t);
  } catch {
    return null;
  }
  return typeof n == "string" && n.length > 0 ? {
    identity: n,
    dismissedAtMs: e
  } : tjn(n) && typeof n.identity == "string" && n.identity.length > 0 && n.dismissedAtMs === -1 ? {
    identity: n.identity,
    dismissedAtMs: e
  } : sEb(n);
}
function aEb(t, e, n) {
  let i = e.dismissedAtMs;
  return [...t.filter(s => s.identity === e.identity ? (i = Math.max(i, s.dismissedAtMs), !1) : n - s.dismissedAtMs < dWc), {
    identity: e.identity,
    dismissedAtMs: i
  }];
}
function vZE(t, e) {
  let n;
  for (const i of t) i.identity === e && (n === void 0 || i.dismissedAtMs > n) && (n = i.dismissedAtMs);
  return n === void 0 ? void 0 : n + dWc;
}
var lEb = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t),
  cEb = t => {
    throw TypeError(t);
  },
  njn = (t, e) => (n, i) => e(n, i, t),
  _ZE = (t, e, n) => {
    if (e != null) {
      typeof e != "object" && typeof e != "function" && cEb("Object expected");
      var i, r;
      n && (i = e[lEb("asyncDispose")]), i === void 0 && (i = e[lEb("dispose")], n && (r = i)), typeof i != "function" && cEb("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), t.push([n, i, e]);
    } else n && t.push([n]);
    return e;
  },
  bZE = (t, e, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
        return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
      },
      r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = t.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
        } catch (l) {
          r(l);
        }
        if (n) throw e;
      };
    return s();
  },
  yZE = "https://status.cursor.com",
  SZE = "https://status.cursor.com/api/v2/summary.json",
  YYs = "cursor/desktopOutageAlert.dismissals.v1",
  kZE = "cursor/glass.outageAlertDismissedIdentity.v1",
  uEb = "cursor/desktopOutageAlert.legacyGlassMigrationDone.v1",
  wZE = 900 * 1e3,
  CZE = 900 * 1e3,
  TZE = 900 * 1e3,
  dEb = {
    kind: "none"
  },
  EZE = {
    kind: "none"
  },
  hEb = {
    candidate: null,
    cloudAgentsSeverity: void 0
  },
  fWc = class extends at {
    constructor(t, e, n, i, r, s) {
      super(), this.requestService = t, this.storageService = n, this.logService = r, this.openerService = s, this._onDidChangeSnapshot = this._register(new Ze()), this.onDidChangeSnapshot = this._onDidChangeSnapshot.event, this._onDidChangeStatus = this._register(new Ze()), this.onDidChangeStatus = this._onDidChangeStatus.event, this._expiryScheduler = this._register(new Wu(() => this._recomputeSnapshot(), 0)), this._storageListeners = this._register(new Pt()), this._statuspagePollGeneration = new fPe(), this._snapshot = dEb, this._status = EZE, this._statuspageReport = hEb, this._statsigConfig = {
        enabled: !1,
        title: "",
        description: ""
      }, this._clientOutageBannersEnabled = !1, this._dismissals = oEb(this.storageService.get(YYs, -1)), this._migrateLegacyGlassDismissal(), this._storageListeners.add(this.storageService.onDidChangeValue(-1, YYs, this._storageListeners)(() => {
        this._dismissals = oEb(this.storageService.get(YYs, -1)), this._recomputeSnapshot();
      }));
      const o = e.getDynamicConfigParamProperty("portal_outage_alert", "enabled"),
        a = e.getDynamicConfigParamProperty("portal_outage_alert", "title"),
        l = e.getDynamicConfigParamProperty("portal_outage_alert", "description"),
        c = () => {
          this._statsigConfig = {
            enabled: o.nonReactive(),
            title: a.nonReactive(),
            description: l.nonReactive()
          }, this._recomputeSnapshot();
        };
      this._statsigConfig = {
        enabled: o.nonReactive(),
        title: a.nonReactive(),
        description: l.nonReactive()
      }, this._register(o.event(c)), this._register(a.event(c)), this._register(l.event(c));
      const u = e.getFeatureGateProperty("client_outage_banners");
      this._clientOutageBannersEnabled = u.nonReactive();
      const d = this._register(new pX(p => this._pollStatuspage(p), {
          focusedIntervalMs: wZE,
          unfocusedIntervalMs: CZE,
          maxIntervalMs: TZE,
          focus: i,
          context: Ut,
          isCancellation: Ra,
          onTickError: p => r.warn("[desktop outage alert] Statuspage summary refresh failed", p)
        })),
        h = () => {
          const p = this._clientOutageBannersEnabled;
          this._clientOutageBannersEnabled = u.nonReactive(), this._clientOutageBannersEnabled !== p && this._statuspagePollGeneration.bump("statuspage"), this._clientOutageBannersEnabled || (this._statuspageReport = hEb), this._recomputeSnapshot(), this._clientOutageBannersEnabled && !p && d.runNow();
        };
      this._register(u.event(h)), this._recomputeSnapshot(), d.start();
    }
    get snapshot() {
      return this._snapshot;
    }
    get status() {
      return this._status;
    }
    dismiss(t) {
      if (this._snapshot.kind !== "visible" || this._snapshot.identity !== t) return;
      const e = Date.now();
      this._dismissals = aEb(this._dismissals, {
        identity: t,
        dismissedAtMs: e
      }, e), this._persistDismissals(), this._recomputeSnapshot();
    }
    openStatusPage() {
      this.openerService.open(yZE, {
        openExternal: !0
      }).catch(t => this.logService.warn("[desktop outage alert] Failed to open the status page", t));
    }
    _migrateLegacyGlassDismissal() {
      if (this.storageService.get(uEb, -1) === "1") return;
      const t = Date.now(),
        e = gZE(this.storageService.get(kZE, -1), t);
      e !== null && (this._dismissals = aEb(this._dismissals, e, t), this._persistDismissals(), this.storageService.store(uEb, "1", -1, 1));
    }
    _persistDismissals() {
      this.storageService.store(YYs, JSON.stringify(this._dismissals), -1, 0);
    }
    async _requestJson(t, e) {
      var n = [];
      try {
        const s = _ZE(n, Pde(e)),
          o = await this.requestService.request({
            type: "GET",
            url: t
          }, s.token);
        return m3t(o);
      } catch (s) {
        var i = s,
          r = !0;
      } finally {
        bZE(n, i, r);
      }
    }
    async _pollStatuspage(t) {
      if (!this._clientOutageBannersEnabled) return;
      const e = this._statuspagePollGeneration.capture("statuspage");
      let n;
      try {
        n = await this._requestJson(SZE, t);
      } catch (r) {
        throw e.throwIfStale(), r;
      }
      e.throwIfStale();
      const i = dZE(n);
      if (i === void 0) throw new Error("Statuspage summary response was unavailable");
      this._statuspageReport = i, this._recomputeSnapshot();
    }
    _recomputeStatus() {
      const t = hZE({
        enabled: this._clientOutageBannersEnabled,
        statsigCandidate: mWc(this._statsigConfig),
        statuspageCandidate: this._statuspageReport.candidate,
        cloudAgentsSeverity: this._statuspageReport.cloudAgentsSeverity,
        previous: this._status,
        nowMs: Date.now()
      });
      pZE(t, this._status) || (this._status = t, this._onDidChangeStatus.fire());
    }
    _recomputeSnapshot() {
      if (this._recomputeStatus(), !this._clientOutageBannersEnabled) {
        this._snapshot.kind !== "none" && (this._snapshot = dEb, this._onDidChangeSnapshot.fire()), this._expiryScheduler.cancel();
        return;
      }
      const t = Date.now(),
        e = fZE({
          statsigConfig: this._statsigConfig,
          statuspageCandidate: this._statuspageReport.candidate,
          dismissals: this._dismissals,
          nowMs: t
        });
      this._expiryScheduler.cancel();
      const n = mWc(this._statsigConfig) ?? this._statuspageReport.candidate;
      if (n !== null) {
        const i = vZE(this._dismissals, tEb(n));
        i !== void 0 && i > t && this._expiryScheduler.schedule(i - t);
      }
      e.kind === this._snapshot.kind && (e.kind === "none" || this._snapshot.kind === "visible" && e.identity === this._snapshot.identity && e.title === this._snapshot.title && e.description === this._snapshot.description) || (this._snapshot = e, this._onDidChangeSnapshot.fire());
    }
  };
fWc = Ae([njn(0, D1e), njn(1, Pr), njn(2, yi), njn(3, Ec), njn(4, Ni), njn(5, oc)], fWc), Cn(UOn, fWc, 1, 1), E(), Lt(), Xn(), fo(), qn(), Ns(), Ve(), Un(), Xi(), Gs(), jm(), wV(), mp(), nT(), bi(), rb(), Yi(), wr(), Ug(), ao(), bd(), If(), FTt(), AM(), Wpe(), E(), Ve();
var IZE = class extends at {
  constructor(t, e, n) {
    super(), this.context = t, this.metricsService = e, this.hostService = n, this.lastState = t.connectionState.value, this._register(t.connectionState.onChange(i => this.onStateChange(i))), this._register(this.hostService.onDidChangeFocus(i => {
      i && this.openIncident && (this.openIncident.everFocused = !0);
    })), this._register(On(() => this.closeIncident("abandoned")));
  }
  closeAsUserGaveUp() {
    this.closeIncident("gave_up");
  }
  noteUserRecoveryAction() {
    this.openIncident && (this.openIncident.userRetried = !0);
  }
  onStateChange(t) {
    const e = this.lastState;
    if (this.lastState = t, this.openIncident === void 0) {
      e === "connected" && (t === "reconnecting" || t === "repairing" || t === "disconnected") && (this.openIncident = {
        startedAtMs: Date.now(),
        sawRepair: t === "repairing",
        sawPermanentFailure: !1,
        permanentFailureKind: void 0,
        beganAsDormancyResume: this.context.isConnectionDormant(),
        everFocused: this.hostService.hasFocus,
        userRetried: !1
      }, this.classifyOpenIncident(t));
      return;
    }
    this.classifyOpenIncident(t);
  }
  classifyOpenIncident(t) {
    const e = this.openIncident;
    if (e) switch (t) {
      case "connected":
        this.closeIncident("recovered");
        break;
      case "repairing":
        e.sawRepair = !0;
        break;
      case "disconnected":
        this.context.getReconnectSuppression() === "user-cancelled" ? this.closeIncident("cancelled") : this.context.getReconnectSuppression() === "permanent-failure" && (e.sawPermanentFailure = !0, e.permanentFailureKind = this.context.getConnectionPermanentFailure() ?? e.permanentFailureKind);
        break;
      default:
        break;
    }
  }
  closeIncident(t) {
    const e = this.openIncident;
    if (!e) return;
    this.openIncident = void 0;
    const n = Date.now() - e.startedAtMs,
      i = {
        remoteName: this.context.remoteName,
        outcome: t,
        path: e.sawRepair ? "repair" : "transport",
        saw_permanent_failure: String(e.sawPermanentFailure),
        permanent_failure_kind: e.permanentFailureKind ?? "none",
        user_retried: String(e.userRetried),
        focused: String(e.everFocused),
        dormancy_resume: String(e.beganAsDormancyResume)
      };
    this.metricsService.increment({
      stat: "remote.workspace.disconnect_incident",
      tags: i
    }), this.metricsService.distribution({
      stat: "remote.workspace.disconnect_incident.duration_ms",
      value: n,
      tags: i
    });
  }
};
E(), Xn(), bi(), Ve(), AM();