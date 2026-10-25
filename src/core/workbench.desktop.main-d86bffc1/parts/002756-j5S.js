function j5S(e) {
  const t = {
    channel: tnn(e.product),
    release_track: e.releaseTrack
  };
  if (e.platform && (t.platform = e.platform), e.arch && (t.arch = e.arch), e.connectionType !== void 0 && (t.connection_type = e.connectionType), e.isBackgroundComposer !== void 0 && (t.is_background_composer = String(e.isBackgroundComposer)), e.extra) for (const [n, i] of Object.entries(e.extra)) t[n] = i;
  return t;
}
Mp(), k8(), s_o(), jr(), Nd(), I(), Jt(), ro(), gn(), Ct(), we(), Mn(), nt();
var V5S = 3e4,
  q5S = 100,
  z5S = 20,
  O_m = Zu("windowActivityService"),
  K5S = class extends Ee {
    constructor() {
      super(), this._onDidChangeBackgrounded = this._register(new be()), this.onDidChangeBackgrounded = this._onDidChangeBackgrounded.event, this._hysteresisTimer = this._register(new IE()), this._trackedWindows = new Set(), this._windowListeners = this._register(new fo()), this._isBackgrounded = !1;
      for (const {
        window: e
      } of TV()) this._trackWindow(e);
      this._register(TU(({
        window: e
      }) => {
        this._trackWindow(e), this._update();
      })), this._register(WSi(e => {
        this._trackedWindows.delete(e), this._windowListeners.deleteAndDispose(e), this._update();
      })), this._update();
    }
    get isBackgrounded() {
      return this._isBackgrounded;
    }
    _trackWindow(e) {
      if (this._trackedWindows.has(e)) return;
      this._trackedWindows.add(e);
      const t = new We();
      t.add(Yt(e, "focus", () => this._update())), t.add(Yt(e, "blur", () => this._update())), t.add(Yt(e.document, "visibilitychange", () => this._update())), eee(e) && t.add(pMe(e, () => {
        const n = this._hasWindowFocus(e);
        return n && this._update(), n;
      }, q5S, z5S)), this._windowListeners.set(e, t);
    }
    _isDocumentHidden(e) {
      return e.document.hidden;
    }
    _hasWindowFocus(e) {
      return e.document.hasFocus();
    }
    _isInactiveNow() {
      for (const e of this._trackedWindows) if (this._hasWindowFocus(e) && !this._isDocumentHidden(e)) return !1;
      return !0;
    }
    _update() {
      this._isInactiveNow() ? this._hysteresisTimer.setIfNotSet(() => this._setBackgrounded(!0), V5S) : (this._hysteresisTimer.cancel(), this._setBackgrounded(!1));
    }
    _setBackgrounded(e) {
      this._isBackgrounded !== e && (this._isBackgrounded = e, this._onDidChangeBackgrounded.fire(e));
    }
  },
  F_m = class extends Ee {
    constructor(e, t, n) {
      super(), this._runner = t, this._options = n, this._timer = this._register(new CI()), this._register(e.onDidChangeBackgrounded(i => {
        this._arm(i), !i && this._options.runOnForeground && this._runner();
      })), this._arm(e.isBackgrounded);
    }
    _arm(e) {
      this._timer.cancelAndSet(this._runner, e ? this._options.backgroundIntervalMs : this._options.foregroundIntervalMs);
    }
  };
un(O_m, K5S, 1, 1), Ohe(), Tp();
var pRt = 1e3,
  j0r = pRt * 2,
  Y5S = 3e4,
  X5S = 12e4,
  Z5S = 5e3,
  Q5S = 5e3,
  J5S = 500,
  e9S = 1e3,
  t9S = 6e4,
  B_m = 100;
function n9S(e) {
  if (!e) return {};
  if (!Array.isArray(e)) return {
    ...e
  };
  const t = {};
  for (const n of e) {
    const i = n.indexOf(":");
    i >= 0 ? t[n.slice(0, i)] = n.slice(i + 1) : t[n] = "";
  }
  return t;
}
function U_m(e, t) {
  const n = Object.keys(t);
  if (n.length === 0) return e;
  if (n.length === 1) {
    const r = n[0];
    return e + "|" + r + ":" + t[r];
  }
  n.sort();
  let i = e + "|" + n[0] + ":" + t[n[0]];
  for (let r = 1; r < n.length; r++) i += "," + n[r] + ":" + t[n[r]];
  return i;
}
function $_m(e, t) {
  if (e.observed += 1, e.samples.length < B_m) {
    e.samples.push(t);
    return;
  }
  const n = Math.floor(Math.random() * e.observed);
  n < B_m && (e.samples[n] = t);
}
function H_m(e, t) {
  return {
    connection_type: e.getConnection() ? "remote" : "local",
    is_background_composer: aG(t.remoteAuthority) === void 0 ? "false" : "true"
  };
}
function Hga(e, t) {
  return Wd(e.agentHostModule, t) ? e : {
    tags: e.tags,
    agentHostModule: t
  };
}
var Wga = class extends Ee {
  constructor(e, t, n, i, r, s, o, a) {
    super(), this.productService = e, this.remoteAgentService = t, this.workbenchEnvironmentService = n, this.storageService = i, this.configurationService = r, this._metricsProvider = void 0, this._metricsConfig = void 0, this._isDevUser = !1, this._agentHostModuleTagKeys = H9t, this._commonTagsCache = void 0, this._stampedTagsCache = new WeakMap(), this._counterBuffer = new Map(), this._gaugeBuffer = new Map(), this._distributionBuffer = new Map(), this._overflowFlushScheduled = !1, this._overflowFlushBuffers = new Set(), this._pendingIdleFlush = this._register(new on()), this.platform = Bfe, this.arch = Ffe, this.channel = tnn(this.productService), this.telemetrySource = this.workbenchEnvironmentService.telemetrySource, this._smokeTestDistributionTap = this.workbenchEnvironmentService.enableSmokeTestDriver === !0 ? new Map() : void 0, this._rootWorkspaceContext = {
      tags: H_m(this.remoteAgentService, this.workbenchEnvironmentService),
      agentHostModule: a.metricTags()
    }, this._register(a.onDidChange(() => {
      this._rootWorkspaceContext = Hga(this._rootWorkspaceContext, a.metricTags());
    })), this._layout = this._computeLayoutTag(), this._register(this.configurationService.onDidChangeConfiguration(l => {
      (l.affectsConfiguration(gxt) || l.affectsConfiguration(fxt)) && (this._commonTagsCache = void 0);
    }));
    const c = this._register(new We());
    this._register(this.storageService.onDidChangeValue(-1, "cursor/unifiedAppLayout", c)(() => {
      this._syncLayoutTag();
    })), this._register(this.storageService.onDidChangeValue(-1, pWe, c)(() => {
      this._syncLayoutTag();
    })), this._register(new F_m(s, () => this._scheduleIdleFlush(), {
      foregroundIntervalMs: Y5S,
      backgroundIntervalMs: X5S,
      runOnForeground: !0
    })), this._register(new F_m(s, () => this._pollRPCStats(), {
      foregroundIntervalMs: Q5S,
      backgroundIntervalMs: t9S
    })), this._register(o.onWillShutdown(() => {
      this._flushAggregatedToProvider();
    }));
  }
  _computeLayoutTag() {
    return pOe({
      isGlass: this.workbenchEnvironmentService.isGlass ?? !1,
      storageService: this.storageService
    });
  }
  _syncLayoutTag() {
    const e = this._computeLayoutTag();
    e !== this._layout && (this._layout = e, this._commonTagsCache = void 0);
  }
  _pollRPCStats() {
    const e = m7e.instance.getPendingRequestsSnapshot();
    for (const [t, n] of e) {
      const i = F0(t);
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
    let e = this._commonTagsCache;
    return e || (e = {
      channel: this.channel,
      release_track: X_r(this.configurationService),
      layout: this._layout,
      "user.is_dev": String(this._isDevUser)
    }, this.platform && (e.platform = this.platform), this.arch && (e.arch = this.arch), this.telemetrySource !== void 0 && (e[$5S] = this.telemetrySource), this._commonTagsCache = e), e;
  }
  _addAgentHostModuleTags(e, t) {
    const n = t.agentHostModule;
    if (n !== void 0) for (const i of this._agentHostModuleTagKeys) e[i] === void 0 && (e[i] = n[i]);
  }
  _stampTags(e, t) {
    const n = this._getStampedCommonTags(),
      i = n9S(e),
      r = i.layout;
    return this._addAgentHostModuleTags(i, t), Object.assign(i, t.tags, n), r !== void 0 && (i.layout = r), i;
  }
  _stampedTagsAndKey(e, t, n) {
    if (t !== void 0 && Object.isFrozen(t)) {
      const r = this._getStampedCommonTags();
      let s = this._stampedTagsCache.get(t);
      (!s || s.commonTags !== r || s.workspaceContext !== n) && (s = {
        workspaceContext: n,
        commonTags: r,
        stamped: this._stampTags(t, n),
        keyByStat: new Map()
      }, this._stampedTagsCache.set(t, s));
      let o = s.keyByStat.get(e);
      return o === void 0 && (o = U_m(e, s.stamped), s.keyByStat.set(e, o)), {
        tagsMap: s.stamped,
        key: o
      };
    }
    const i = this._stampTags(t, n);
    return {
      tagsMap: i,
      key: U_m(e, i)
    };
  }
  getCommonTags(e) {
    const t = {};
    return this._addAgentHostModuleTags(t, e), Object.assign(t, this._getStampedCommonTags(), e.tags), delete t["user.is_dev"], t;
  }
  _shouldStoreMetric() {
    return this._metricsConfig ? this._metricsConfig.enabledInNonPrivacyMode === !0 : !0;
  }
  _emitBatchedMetrics(e, t) {
    if (t.length !== 0) for (let n = 0; n < t.length; n += pRt) e.batch(t.slice(n, n + pRt));
  }
  _flushCounterBuffer() {
    const e = this._metricsProvider;
    if (this._shouldStoreMetric() && e && this._counterBuffer.size > 0) {
      const t = [];
      for (const n of this._counterBuffer.values()) {
        const i = n.tags;
        t.push({
          kind: "increment",
          stat: n.stat,
          value: n.delta,
          tags: i
        });
      }
      this._emitBatchedMetrics(e, t);
    }
    this._counterBuffer.clear();
  }
  _flushGaugeBuffer() {
    const e = this._metricsProvider;
    if (this._shouldStoreMetric() && e && this._gaugeBuffer.size > 0) {
      const t = [];
      for (const n of this._gaugeBuffer.values()) t.push({
        kind: "gauge",
        stat: n.stat,
        value: n.value,
        tags: n.tags
      });
      this._emitBatchedMetrics(e, t);
    }
    this._gaugeBuffer.clear();
  }
  _flushDistributionBuffer() {
    const e = this._metricsProvider;
    if (this._shouldStoreMetric() && e && this._distributionBuffer.size > 0) {
      const t = [];
      for (const n of this._distributionBuffer.values()) t.push({
        kind: "distribution_samples",
        stat: n.stat,
        values: n.samples,
        tags: n.tags
      });
      this._emitBatchedMetrics(e, t);
    }
    this._distributionBuffer.clear();
  }
  _scheduleOverflowFlush(e) {
    this._overflowFlushBuffers.add(e), !this._overflowFlushScheduled && (this._overflowFlushScheduled = !0, rn.setTimeout(() => {
      this._overflowFlushScheduled = !1;
      const t = [...this._overflowFlushBuffers];
      this._overflowFlushBuffers.clear();
      for (const n of t) switch (n) {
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
    this._pendingIdleFlush.value || (this._pendingIdleFlush.value = YO(rn, () => {
      this._pendingIdleFlush.clear(), this._flushAggregatedToProvider();
    }, Z5S));
  }
  _flushAggregatedToProvider() {
    const e = this._metricsProvider;
    if (!this._shouldStoreMetric()) {
      this._counterBuffer.clear(), this._gaugeBuffer.clear(), this._distributionBuffer.clear();
      return;
    }
    e && (this._flushCounterBuffer(), this._flushGaugeBuffer(), this._flushDistributionBuffer());
  }
  recordIncrement(e, t) {
    if (!this._shouldStoreMetric()) return;
    const {
        tagsMap: n,
        key: i
      } = this._stampedTagsAndKey(e.stat, e.tags, t),
      r = e.value ?? 1,
      s = this._counterBuffer.get(i);
    if (s) s.delta += r;else {
      if (this._counterBuffer.size >= pRt && (this._scheduleOverflowFlush("counter"), this._counterBuffer.size >= j0r)) return;
      this._counterBuffer.set(i, {
        stat: e.stat,
        tags: n,
        delta: r
      });
    }
  }
  recordDistribution(e, t) {
    if (this._recordSmokeTestSample(e.stat, e.value), !this._shouldStoreMetric()) return;
    const {
        tagsMap: n,
        key: i
      } = this._stampedTagsAndKey(e.stat, e.tags, t),
      r = this._distributionBuffer.get(i);
    if (r) $_m(r, e.value);else {
      if (this._distributionBuffer.size >= pRt && (this._scheduleOverflowFlush("distribution"), this._distributionBuffer.size >= j0r)) return;
      this._distributionBuffer.set(i, {
        stat: e.stat,
        tags: n,
        samples: [e.value],
        observed: 1
      });
    }
  }
  recordDistributionSamples(e, t) {
    if (this._smokeTestDistributionTap) for (const s of e.values) this._recordSmokeTestSample(e.stat, s);
    if (!this._shouldStoreMetric() || e.values.length === 0) return;
    const {
      tagsMap: n,
      key: i
    } = this._stampedTagsAndKey(e.stat, e.tags, t);
    let r = this._distributionBuffer.get(i);
    if (!r) {
      if (this._distributionBuffer.size >= pRt && (this._scheduleOverflowFlush("distribution"), this._distributionBuffer.size >= j0r)) return;
      r = {
        stat: e.stat,
        tags: n,
        samples: [],
        observed: 0
      }, this._distributionBuffer.set(i, r);
    }
    for (let s = 0; s < e.values.length; s++) $_m(r, e.values[s]);
  }
  _recordSmokeTestSample(e, t) {
    const n = this._smokeTestDistributionTap;
    if (!n) return;
    let i = n.get(e);
    if (!i) {
      if (n.size >= J5S) return;
      i = [], n.set(e, i);
    }
    i.push(t), i.length > e9S && i.shift();
  }
  getDistributionValuesForSmokeTest(e) {
    return [...(this._smokeTestDistributionTap?.get(e) ?? [])];
  }
  recordGauge(e, t) {
    if (!this._shouldStoreMetric()) return;
    const {
        tagsMap: n,
        key: i
      } = this._stampedTagsAndKey(e.stat, e.tags, t),
      r = this._gaugeBuffer.get(i);
    if (r) r.value = e.value;else {
      if (this._gaugeBuffer.size >= pRt && (this._scheduleOverflowFlush("gauge"), this._gaugeBuffer.size >= j0r)) return;
      this._gaugeBuffer.set(i, {
        stat: e.stat,
        tags: n,
        value: e.value
      });
    }
  }
  flush() {
    return this._flushAggregatedToProvider(), this._metricsProvider?.flush?.() ?? Promise.resolve();
  }
  registerMetricsProvider(e) {
    this._metricsProvider && !e && this._flushAggregatedToProvider(), this._metricsProvider = e, e && this._flushAggregatedToProvider();
  }
  unregisterMetricsProvider() {
    this._flushAggregatedToProvider(), this._metricsProvider = void 0;
  }
  setMetricsConfig(e) {
    this._metricsConfig = e;
    const t = H9t.filter(n => !e.excludedAgentHostModuleTagKeys.includes(n));
    nh(t, this._agentHostModuleTagKeys) || (this._agentHostModuleTagKeys = t, this._commonTagsCache = void 0);
  }
  setIsDevUser(e) {
    this._isDevUser !== e && (this._isDevUser = e, this._commonTagsCache = void 0);
  }
  dispose() {
    this._pendingIdleFlush.clear(), this._flushAggregatedToProvider(), super.dispose();
  }
};
Wga = re([C(0, Ko), C(1, Jd), C(2, nr), C(3, _n), C(4, qt), C(5, O_m), C(6, Ed), C(7, mnt)], Wga);
var Gga = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.windowMetricsService = e;
    const s = H_m(t, n);
    this._workspaceContext = {
      tags: s,
      agentHostModule: i.metricTags()
    }, this._windowContext = {
      tags: s,
      agentHostModule: r.metricTags()
    }, this._register(i.onDidChange(() => {
      this._workspaceContext = Hga(this._workspaceContext, i.metricTags());
    })), this._register(r.onDidChange(() => {
      this._windowContext = Hga(this._windowContext, r.metricTags());
    })), this._ownsWindowProvider = !n.isGlass || n.glassWorkspaceRole === "rootWorkspace";
  }
  _contextOf(e) {
    return e.scope === "window" ? this._windowContext : this._workspaceContext;
  }
  increment(e) {
    this.windowMetricsService.recordIncrement(e, this._contextOf(e));
  }
  distribution(e) {
    this.windowMetricsService.recordDistribution(e, this._contextOf(e));
  }
  gauge(e) {
    this.windowMetricsService.recordGauge(e, this._contextOf(e));
  }
  distributionSamples(e) {
    this.windowMetricsService.recordDistributionSamples(e, this._workspaceContext);
  }
  flush() {
    return this.windowMetricsService.flush();
  }
  registerMetricsProvider(e) {
    this._ownsWindowProvider && this.windowMetricsService.registerMetricsProvider(e);
  }
  unregisterMetricsProvider() {
    this._ownsWindowProvider && this.windowMetricsService.unregisterMetricsProvider();
  }
  setMetricsConfig(e) {
    this.windowMetricsService.setMetricsConfig(e);
  }
  setIsDevUser(e) {
    this.windowMetricsService.setIsDevUser(e);
  }
  getCommonTags() {
    return this.windowMetricsService.getCommonTags(this._workspaceContext);
  }
  getDistributionValuesForSmokeTest(e) {
    return this.windowMetricsService.getDistributionValuesForSmokeTest(e);
  }
};
Gga = re([C(0, sXs), C(1, Jd), C(2, nr), C(3, XLe), C(4, mnt)], Gga), un(sXs, Wga, 1, 1), un(yp, Gga, 1), Ks(), tH(), lcr(), I(), nt(), Mn(), we(), ro(), Ks(), Tp();
var i9S = 3e4,
  r9S = Zu("statsigDummyGaugeMetricEmitterService"),
  jga = class extends Ee {
    constructor(e, t) {
      super(), this.experimentService = e, this.metricsService = t;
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
      n(), this._timer = rn.setInterval(n, i9S), this._register({
        dispose: () => {
          this._timer !== void 0 && (rn.clearInterval(this._timer), this._timer = void 0);
        }
      });
    }
  };
jga = re([C(0, zr), C(1, yp)], jga), un(r9S, jga, 0, 1), I(), ro(), Ov(), gn(), Lr(), ii(), Ct(), we(), Mn(), Xn(), lo(), Vn(), Ks(), Ul(), I(), nt();
var s9S = Zu("desktopOutageAlertService");
I();
var o9S = "Cloud Agents",
  a9S = "statuspage:incident",
  c9S = "See status.cursor.com for the latest updates.",
  Vga = 1440 * 60 * 1e3,
  l9S = [{
    id: "rflc60xp5jp2",
    name: "IDE"
  }, {
    id: "mwv1g9sc7kdh",
    name: "Cloud Agents"
  }, {
    id: "jh0714rgjgt4",
    name: "cursor.com"
  }],
  nnn = {
    minor: 1,
    major: 2
  };
function inn(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
function qga(e, t, n, i) {
  return {
    title: e,
    description: t,
    severity: n,
    incidentId: i?.incidentId,
    updateId: i?.updateId,
    updatedAtMs: i?.updatedAtMs
  };
}
function W_m(e) {
  if (e !== "operational") return e === "major_outage" ? "major" : "minor";
}
function u9S(e) {
  return e === "major" || e === "critical" ? "major" : "minor";
}
function d9S(e, t) {
  return t !== void 0 && nnn[t] > nnn[e] ? t : e;
}
function mRt(e) {
  return typeof e == "string" && e.length > 0 ? e : void 0;
}
function zga(e) {
  if (typeof e != "string") return;
  const t = Date.parse(e);
  return Number.isFinite(t) ? t : void 0;
}
function G_m(e) {
  return `${e.title}|${e.description}`;
}
function h9S(e) {
  switch (e) {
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
      return e.replace(/_/g, " ");
  }
}
function j_m(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const n of e) {
    if (!inn(n) || n.group === !0) continue;
    const i = mRt(n.id),
      r = mRt(n.name),
      s = mRt(n.status);
    i !== void 0 && r !== void 0 && s !== void 0 && t.push({
      id: i,
      name: r,
      status: s
    });
  }
  return t;
}
function V_m(e) {
  return l9S.some(t => t.id === e.id || t.name === e.name);
}
function q_m(e) {
  let t;
  for (const n of e) {
    const i = W_m(n.status);
    i !== void 0 && (t === void 0 || nnn[i] > nnn[t.severity]) && (t = {
      component: n,
      severity: i
    });
  }
  return t;
}
function p9S(e) {
  if (!inn(e)) return null;
  const t = mRt(e.name);
  if (t === void 0) return null;
  const n = j_m(e.components),
    i = n.filter(V_m);
  if (i.length === 0) return null;
  const r = q_m(i)?.severity,
    s = i.length === n.length ? d9S(u9S(e.impact), r) : r ?? "minor",
    o = Array.isArray(e.incident_updates) && inn(e.incident_updates[0]) ? e.incident_updates[0] : {};
  return qga(t, mRt(o.body) ?? c9S, s, {
    incidentId: mRt(e.id),
    updateId: mRt(o.id),
    updatedAtMs: zga(o.display_at) ?? zga(o.created_at) ?? zga(e.updated_at)
  });
}
function m9S(e, t) {
  const n = nnn[t.severity] - nnn[e.severity];
  return n !== 0 ? n : (t.updatedAtMs ?? 0) - (e.updatedAtMs ?? 0);
}
function g9S(e) {
  if (!inn(e) || !Array.isArray(e.components) || !Array.isArray(e.incidents)) return;
  const t = j_m(e.components),
    n = t.find(c => c.name === o9S),
    i = n === void 0 ? void 0 : W_m(n.status),
    r = e.incidents.map(p9S).filter(c => c !== null).sort(m9S);
  if (r.length > 0) return {
    candidate: r[0],
    cloudAgentsSeverity: i
  };
  const s = q_m(t.filter(V_m));
  if (s === void 0) return {
    candidate: null,
    cloudAgentsSeverity: i
  };
  const {
    component: o,
    severity: a
  } = s;
  return {
    candidate: qga(o.name, `status.cursor.com reports ${h9S(o.status)} for ${o.name}.`, a, {
      incidentId: `statuspage:component:${o.id}`,
      updateId: void 0,
      updatedAtMs: void 0
    }),
    cloudAgentsSeverity: i
  };
}
function Kga(e) {
  return !e.enabled || !e.title || !e.description ? null : qga(e.title, e.description, "minor");
}
function f9S({
  enabled: e,
  statsigCandidate: t,
  statuspageCandidate: n,
  cloudAgentsSeverity: i,
  previous: r,
  nowMs: s
}) {
  if (!e) return {
    kind: "none"
  };
  const o = t !== null ? "override" : "statuspage",
    a = t ?? n;
  return a !== null ? {
    kind: "incident",
    id: o === "override" ? `override:${a.title}` : a.incidentId ?? a9S,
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
function v9S(e, t) {
  switch (e.kind) {
    case "none":
      return t.kind === "none";
    case "incident":
      return t.kind === "incident" && e.id === t.id && e.updateId === t.updateId && e.severity === t.severity && e.source === t.source && e.title === t.title && e.description === t.description && e.updatedAtMs === t.updatedAtMs && e.cloudAgentsSeverity === t.cloudAgentsSeverity;
    case "resolved":
      return t.kind === "resolved" && e.id === t.id && e.title === t.title && e.resolvedAtMs === t.resolvedAtMs;
  }
}
function _9S(e, t, n) {
  return e.identity === t && n - e.dismissedAtMs < Vga;
}
function b9S({
  statsigConfig: e,
  statuspageCandidate: t,
  dismissals: n,
  nowMs: i
}) {
  const r = Kga(e) ?? t,
    s = r === null ? void 0 : G_m(r);
  return r === null || s === void 0 || n.some(o => _9S(o, s, i)) ? {
    kind: "none"
  } : {
    kind: "visible",
    identity: s,
    title: r.title,
    description: r.description
  };
}
function z_m(e) {
  return !inn(e) || typeof e.identity != "string" || e.identity.length === 0 || typeof e.dismissedAtMs != "number" || !Number.isFinite(e.dismissedAtMs) || e.dismissedAtMs <= 0 ? null : {
    identity: e.identity,
    dismissedAtMs: e.dismissedAtMs
  };
}
function K_m(e) {
  if (e === void 0) return [];
  try {
    const t = JSON.parse(e);
    return Array.isArray(t) ? t.map(z_m).filter(n => n !== null) : [];
  } catch {
    return [];
  }
}
function y9S(e, t) {
  if (e === void 0) return null;
  let n;
  try {
    n = JSON.parse(e);
  } catch {
    return null;
  }
  return typeof n == "string" && n.length > 0 ? {
    identity: n,
    dismissedAtMs: t
  } : inn(n) && typeof n.identity == "string" && n.identity.length > 0 && n.dismissedAtMs === -1 ? {
    identity: n.identity,
    dismissedAtMs: t
  } : z_m(n);
}
function Y_m(e, t, n) {
  let i = t.dismissedAtMs;
  return [...e.filter(s => s.identity === t.identity ? (i = Math.max(i, s.dismissedAtMs), !1) : n - s.dismissedAtMs < Vga), {
    identity: t.identity,
    dismissedAtMs: i
  }];
}
function S9S(e, t) {
  let n;
  for (const i of e) i.identity === t && (n === void 0 || i.dismissedAtMs > n) && (n = i.dismissedAtMs);
  return n === void 0 ? void 0 : n + Vga;
}
var X_m = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
  Z_m = e => {
    throw TypeError(e);
  },
  rnn = (e, t) => (n, i) => t(n, i, e),
  k9S = (e, t, n) => {
    if (t != null) {
      typeof t != "object" && typeof t != "function" && Z_m("Object expected");
      var i, r;
      n && (i = t[X_m("asyncDispose")]), i === void 0 && (i = t[X_m("dispose")], n && (r = i)), typeof i != "function" && Z_m("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), e.push([n, i, t]);
    } else n && e.push([n]);
    return t;
  },
  w9S = (e, t, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
        return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
      },
      r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = e.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
        } catch (c) {
          r(c);
        }
        if (n) throw t;
      };
    return s();
  },
  C9S = "https://status.cursor.com",
  T9S = "https://status.cursor.com/api/v2/summary.json",
  V0r = "cursor/desktopOutageAlert.dismissals.v1",
  E9S = "cursor/glass.outageAlertDismissedIdentity.v1",
  Q_m = "cursor/desktopOutageAlert.legacyGlassMigrationDone.v1",
  I9S = 900 * 1e3,
  x9S = 900 * 1e3,
  A9S = 900 * 1e3,
  J_m = {
    kind: "none"
  },
  R9S = {
    kind: "none"
  },
  ebm = {
    candidate: null,
    cloudAgentsSeverity: void 0
  },
  Yga = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this.requestService = e, this.storageService = n, this.logService = r, this.openerService = s, this._onDidChangeSnapshot = this._register(new be()), this.onDidChangeSnapshot = this._onDidChangeSnapshot.event, this._onDidChangeStatus = this._register(new be()), this.onDidChangeStatus = this._onDidChangeStatus.event, this._expiryScheduler = this._register(new sc(() => this._recomputeSnapshot(), 0)), this._storageListeners = this._register(new We()), this._statuspagePollGeneration = new RTe(), this._snapshot = J_m, this._status = R9S, this._statuspageReport = ebm, this._statsigConfig = {
        enabled: !1,
        title: "",
        description: ""
      }, this._clientOutageBannersEnabled = !1, this._dismissals = K_m(this.storageService.get(V0r, -1)), this._migrateLegacyGlassDismissal(), this._storageListeners.add(this.storageService.onDidChangeValue(-1, V0r, this._storageListeners)(() => {
        this._dismissals = K_m(this.storageService.get(V0r, -1)), this._recomputeSnapshot();
      }));
      const o = t.getDynamicConfigParamProperty("portal_outage_alert", "enabled"),
        a = t.getDynamicConfigParamProperty("portal_outage_alert", "title"),
        c = t.getDynamicConfigParamProperty("portal_outage_alert", "description"),
        l = () => {
          this._statsigConfig = {
            enabled: o.nonReactive(),
            title: a.nonReactive(),
            description: c.nonReactive()
          }, this._recomputeSnapshot();
        };
      this._statsigConfig = {
        enabled: o.nonReactive(),
        title: a.nonReactive(),
        description: c.nonReactive()
      }, this._register(o.event(l)), this._register(a.event(l)), this._register(c.event(l));
      const u = t.getFeatureGateProperty("client_outage_banners");
      this._clientOutageBannersEnabled = u.nonReactive();
      const h = this._register(new qq(g => this._pollStatuspage(g), {
          focusedIntervalMs: I9S,
          unfocusedIntervalMs: x9S,
          maxIntervalMs: A9S,
          focus: i,
          context: rn,
          isCancellation: Ia,
          onTickError: g => r.warn("[desktop outage alert] Statuspage summary refresh failed", g)
        })),
        p = () => {
          const g = this._clientOutageBannersEnabled;
          this._clientOutageBannersEnabled = u.nonReactive(), this._clientOutageBannersEnabled !== g && this._statuspagePollGeneration.bump("statuspage"), this._clientOutageBannersEnabled || (this._statuspageReport = ebm), this._recomputeSnapshot(), this._clientOutageBannersEnabled && !g && h.runNow();
        };
      this._register(u.event(p)), this._recomputeSnapshot(), h.start();
    }
    get snapshot() {
      return this._snapshot;
    }
    get status() {
      return this._status;
    }
    dismiss(e) {
      if (this._snapshot.kind !== "visible" || this._snapshot.identity !== e) return;
      const t = Date.now();
      this._dismissals = Y_m(this._dismissals, {
        identity: e,
        dismissedAtMs: t
      }, t), this._persistDismissals(), this._recomputeSnapshot();
    }
    openStatusPage() {
      this.openerService.open(C9S, {
        openExternal: !0
      }).catch(e => this.logService.warn("[desktop outage alert] Failed to open the status page", e));
    }
    _migrateLegacyGlassDismissal() {
      if (this.storageService.get(Q_m, -1) === "1") return;
      const e = Date.now(),
        t = y9S(this.storageService.get(E9S, -1), e);
      t !== null && (this._dismissals = Y_m(this._dismissals, t, e), this._persistDismissals(), this.storageService.store(Q_m, "1", -1, 1));
    }
    _persistDismissals() {
      this.storageService.store(V0r, JSON.stringify(this._dismissals), -1, 0);
    }
    async _requestJson(e, t) {
      var n = [];
      try {
        const s = k9S(n, Wre(t)),
          o = await this.requestService.request({
            type: "GET",
            url: e
          }, s.token);
        return bot(o);
      } catch (s) {
        var i = s,
          r = !0;
      } finally {
        w9S(n, i, r);
      }
    }
    async _pollStatuspage(e) {
      if (!this._clientOutageBannersEnabled) return;
      const t = this._statuspagePollGeneration.capture("statuspage");
      let n;
      try {
        n = await this._requestJson(T9S, e);
      } catch (r) {
        throw t.throwIfStale(), r;
      }
      t.throwIfStale();
      const i = g9S(n);
      if (i === void 0) throw new Error("Statuspage summary response was unavailable");
      this._statuspageReport = i, this._recomputeSnapshot();
    }
    _recomputeStatus() {
      const e = f9S({
        enabled: this._clientOutageBannersEnabled,
        statsigCandidate: Kga(this._statsigConfig),
        statuspageCandidate: this._statuspageReport.candidate,
        cloudAgentsSeverity: this._statuspageReport.cloudAgentsSeverity,
        previous: this._status,
        nowMs: Date.now()
      });
      v9S(e, this._status) || (this._status = e, this._onDidChangeStatus.fire());
    }
    _recomputeSnapshot() {
      if (this._recomputeStatus(), !this._clientOutageBannersEnabled) {
        this._snapshot.kind !== "none" && (this._snapshot = J_m, this._onDidChangeSnapshot.fire()), this._expiryScheduler.cancel();
        return;
      }
      const e = Date.now(),
        t = b9S({
          statsigConfig: this._statsigConfig,
          statuspageCandidate: this._statuspageReport.candidate,
          dismissals: this._dismissals,
          nowMs: e
        });
      this._expiryScheduler.cancel();
      const n = Kga(this._statsigConfig) ?? this._statuspageReport.candidate;
      if (n !== null) {
        const i = S9S(this._dismissals, G_m(n));
        i !== void 0 && i > e && this._expiryScheduler.schedule(i - e);
      }
      t.kind === this._snapshot.kind && (t.kind === "none" || this._snapshot.kind === "visible" && t.identity === this._snapshot.identity && t.title === this._snapshot.title && t.description === this._snapshot.description) || (this._snapshot = t, this._onDidChangeSnapshot.fire());
    }
  };
Yga = re([rnn(0, Gae), rnn(1, zr), rnn(2, _n), rnn(3, ec), rnn(4, Gn), rnn(5, zs)], Yga), un(s9S, Yga, 1, 1), I(), ut(), gn(), Lr(), Jt(), ro(), we(), Mn(), Xn(), tr(), em(), _4(), A_(), GS(), ii(), Zp(), hi(), di(), L1(), jr(), Ul(), Mp(), x0t(), OR(), Jqt(), I(), we();
var M9S = class extends Ee {
  constructor(e, t, n) {
    super(), this.context = e, this.metricsService = t, this.hostService = n, this.lastState = e.connectionState.value, this._register(e.connectionState.onChange(i => this.onStateChange(i))), this._register(this.hostService.onDidChangeFocus(i => {
      i && this.openIncident && (this.openIncident.everFocused = !0);
    })), this._register(en(() => this.closeIncident("abandoned")));
  }
  closeAsUserGaveUp() {
    this.closeIncident("gave_up");
  }
  noteUserRecoveryAction() {
    this.openIncident && (this.openIncident.userRetried = !0);
  }
  onStateChange(e) {
    const t = this.lastState;
    if (this.lastState = e, this.openIncident === void 0) {
      t === "connected" && (e === "reconnecting" || e === "repairing" || e === "disconnected") && (this.openIncident = {
        startedAtMs: Date.now(),
        sawRepair: e === "repairing",
        sawPermanentFailure: !1,
        permanentFailureKind: void 0,
        beganAsDormancyResume: this.context.isConnectionDormant(),
        everFocused: this.hostService.hasFocus,
        userRetried: !1
      }, this.classifyOpenIncident(e));
      return;
    }
    this.classifyOpenIncident(e);
  }
  classifyOpenIncident(e) {
    const t = this.openIncident;
    if (t) switch (e) {
      case "connected":
        this.closeIncident("recovered");
        break;
      case "repairing":
        t.sawRepair = !0;
        break;
      case "disconnected":
        this.context.getReconnectSuppression() === "user-cancelled" ? this.closeIncident("cancelled") : this.context.getReconnectSuppression() === "permanent-failure" && (t.sawPermanentFailure = !0, t.permanentFailureKind = this.context.getConnectionPermanentFailure() ?? t.permanentFailureKind);
        break;
      default:
        break;
    }
  }
  closeIncident(e) {
    const t = this.openIncident;
    if (!t) return;
    this.openIncident = void 0;
    const n = Date.now() - t.startedAtMs,
      i = {
        remoteName: this.context.remoteName,
        outcome: e,
        path: t.sawRepair ? "repair" : "transport",
        saw_permanent_failure: String(t.sawPermanentFailure),
        permanent_failure_kind: t.permanentFailureKind ?? "none",
        user_retried: String(t.userRetried),
        focused: String(t.everFocused),
        dormancy_resume: String(t.beganAsDormancyResume)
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
I(), gn(), ii(), we(), OR();