function zxk(t) {
  const e = {};
  return t === void 0 || (t.version !== void 0 && CZm(t.version) && (e[TZm] = String(t.version)), t.generation !== void 0 && (e[EZm] = t.generation)), e;
}
var TZm,
  EZm,
  IZm,
  xZm,
  zJa = L({
    "agentHostModuleHeaders.js"() {
      "use strict";

      E(), TZm = "x-cursor-agent-host-module-version", EZm = "x-cursor-agent-host-module-generation", IZm = 0, xZm = 999999999;
    }
  }),
  VJa,
  AZm,
  VFe,
  STt,
  ybe = L({
    "agentHostModuleService.js"() {
      "use strict";

      E(), kt(), VJa = "mixed", AZm = 8, VFe = Qn("agentHostModuleService"), STt = gl("windowAgentHostModuleService");
    }
  }),
  AO,
  wCe,
  CF = L({
    "experimentRefreshService.js"() {
      "use strict";

      E(), kt(), Un(), Ve(), Kg(), qt(), jp(), cC(), UTi(), BTi(), Ns(), ao(), Rs(), Lk(), rp(), bs(), Ri(), Vi(), A_(), au(), jm(), bd(), zJa(), ybe(), AO = gl("experimentRefreshService"), wCe = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
          if (super(), this.environmentService = n, this.authService = i, this.aiServerConfigService = r, this.metricsService = s, this.experimentService = o, this.productService = l, this.structuredLogService = c, this.hostService = u, this.windowAgentHostModuleService = d, this._onDidRefreshStatsigIdentity = this._register(new Ze()), this.onDidRefreshStatsigIdentity = this._onDidRefreshStatsigIdentity.event, this._refreshing = !1, this._currentRefresh = Promise.resolve(), this._startupRefreshComplete = Promise.resolve(), this._pollLoop = this._register(new ei()), this._disposed = !1, this._basePollIntervalMs = wCe.BASE_POLL_INTERVAL_MS, this._cachedAuthId = void 0, this._authIdentityRevision = 0, this._lastInitializedAuthId = void 0, this._ignoreDevStatus = !1, this._authChangeRefreshComplete = Promise.resolve(), this._isDevUserContext = Sm.bindTo(a), this._updateDevUserContext(), n.enableSmokeTestDriver) {
            console.log("[ExperimentRefreshService] Test mode detected (enableSmokeTestDriver) - skipping Statsig network initialization");
            return;
          }
          this.productService.simulateProdOnDev && (!this._isProduction() || this.aiServerConfigService.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers === !0) && (this._ignoreDevStatus = !0), this._basePollIntervalMs = this._calculatePollInterval(n);
          const h = performance.now();
          this._backendClient = this._register(t.createInstance(gb, {
            service: fxn,
            headerInjector: async () => {
              const g = this._agentModuleHeaders();
              return this._sentModuleHeaders = JSON.stringify(g), g;
            }
          })), this._backendClient.createServer(), this._startupRefreshComplete = (async () => {
            for (await this._updateCachedAuthId(); !this._disposed && this._refreshing;) await this._currentRefresh.catch(() => {});
            this._disposed || (await this._refreshBootstrapFromServer("startup"));
          })();
          const p = g => {
            this._authChangeRefreshComplete = (async () => {
              for (await this._updateCachedAuthId(); !this._disposed && this._refreshing;) await this._currentRefresh.catch(() => {});
              this._disposed || (await this._refreshBootstrapFromServer("auth_change"));
            })(), this._authChangeRefreshComplete.catch(() => {});
          };
          this.authService.addLoginChangedListener(p), this._register({
            dispose: () => this.authService.removeLoginChangedListener(p)
          }), this._register(this.windowAgentHostModuleService.onDidChange(() => {
            this._moduleHeadersBootstrapped() || (async () => {
              for (; !this._disposed && this._refreshing;) await this._currentRefresh;
              this._disposed || this._moduleHeadersBootstrapped() || (await this._refreshBootstrapFromServer("module_change"));
            })();
          })), this._register(this.aiServerConfigService.onDidRefreshServerConfig(() => {
            this._updateDevUserContext(), this._basePollIntervalMs = this._calculatePollInterval(n), this._pollLoop.value !== void 0 && this._startPolling();
          })), this._register({
            dispose: () => {
              this._disposed = !0;
            }
          }), e.when(2).then(() => {
            this._startPolling();
          });
          const f = performance.now();
          this.metricsService.distribution({
            stat: "experimentRefreshService.blocking_time",
            value: f - h
          });
        }
        _agentModuleHeaders() {
          return zxk(this.windowAgentHostModuleService.target());
        }
        _moduleHeadersBootstrapped() {
          return JSON.stringify(this._agentModuleHeaders()) === this._bootstrappedModuleHeaders;
        }
        async _refreshBootstrapFromServer(t = "poll") {
          if (this._refreshing) return;
          this._refreshing = !0;
          const e = this._doRefreshBootstrapFromServer(t);
          return this._currentRefresh = e, e;
        }
        async _doRefreshBootstrapFromServer(t) {
          const e = performance.now();
          this._lastStatsigRefreshStartMs !== void 0 && this.metricsService.distribution({
            stat: "experimentRefreshService.statsig_refresh_period_ms",
            value: e - this._lastStatsigRefreshStartMs,
            tags: {
              trigger: t
            }
          }), this._lastStatsigRefreshStartMs = e;
          try {
            const n = await this._backendClient?.get();
            if (!n) return;
            const i = this.aiServerConfigService.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1,
              r = this._isProduction() && !i ? void 0 : this._ignoreDevStatus ? !0 : void 0,
              s = AbortSignal.timeout(300 * 1e3),
              o = this._cachedAuthId,
              a = this._authIdentityRevision,
              l = await n.bootstrapStatsig({
                ignoreDevStatus: r,
                operatingSystem: this._getClientOS()
              }, {
                signal: s
              });
            if (o !== this._cachedAuthId || a !== this._authIdentityRevision) return;
            const c = l.config,
              u = JSON.parse(c);
            let d = u && u.user ? u.user : {};
            o && (d = {
              ...d,
              userID: o
            }), this.experimentService.refreshStatsigConfig(c, d, t), this._lastInitializedAuthId = o, this._bootstrappedModuleHeaders = this._sentModuleHeaders, this._onDidRefreshStatsigIdentity.fire();
            const h = performance.now();
            this.metricsService.distribution({
              stat: "experimentRefreshService.server_refresh_time",
              value: h - e,
              tags: {
                trigger: t
              }
            }), this.metricsService.increment({
              stat: "experimentRefreshService.server_refresh_success",
              tags: {
                trigger: t
              }
            });
          } catch (n) {
            const i = this.experimentService.isInitialized();
            this.metricsService.increment({
              stat: "experimentRefreshService.server_refresh_failure",
              tags: {
                was_initialized: String(i),
                trigger: t
              }
            }), this.structuredLogService.error("experiment_refresh_service", "ExperimentRefreshService: Statsig bootstrap from server failed", n instanceof Error ? n : new Error(String(n)), {
              trigger: t,
              was_initialized: i
            });
          } finally {
            this._refreshing = !1;
          }
        }
        _calculatePollInterval(t) {
          if (!t.isBuilt || t.isExtensionDevelopment) return wCe.MIN_POLL_INTERVAL_MS;
          const e = this.aiServerConfigService.cachedServerConfig.chatConfig?.clientStatsigPollIntervalMs,
            i = typeof e == "number" && Number.isFinite(e) && e > 0 ? e : wCe.BASE_POLL_INTERVAL_MS;
          return Math.max(i, wCe.MIN_POLL_INTERVAL_MS);
        }
        _startPolling() {
          if (this._disposed) return;
          const t = Math.max(this._basePollIntervalMs, wCe.MIN_POLL_INTERVAL_MS),
            e = Math.max(wCe.UNFOCUSED_POLL_INTERVAL_MS, t),
            n = new pX(() => this._refreshBootstrapFromServer("poll"), {
              focusedIntervalMs: t,
              unfocusedIntervalMs: e,
              maxIntervalMs: e,
              focus: this.hostService,
              context: Ut
            });
          this._pollLoop.value = n, n.start();
        }
        async _updateCachedAuthId() {
          try {
            const t = await this.authService.getAccessToken();
            this._setCachedAuthId(t ? this.authService.getAuthIdFromToken(t) : void 0);
          } catch {
            this._setCachedAuthId(void 0);
          }
        }
        _setCachedAuthId(t) {
          this._cachedAuthId !== t && (this._cachedAuthId = t, this._authIdentityRevision += 1, this._lastInitializedAuthId = void 0, this._onDidRefreshStatsigIdentity.fire());
        }
        setIgnoreDevStatus(t) {
          const e = this.aiServerConfigService.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1;
          if (this._isProduction() && !e) {
            console.warn("[ExperimentService] Cannot set ignoreDevStatus in production builds");
            return;
          }
          const n = this._ignoreDevStatus;
          this._ignoreDevStatus = !!t, n !== this._ignoreDevStatus && this._refreshBootstrapFromServer("auth_change");
        }
        getIgnoreDevStatus() {
          const t = this.aiServerConfigService.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1;
          return this._isProduction() && !t ? !1 : this._ignoreDevStatus;
        }
        async refreshStatsigConfig() {
          const t = this.aiServerConfigService.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1;
          if (this._isProduction() && !t) {
            console.warn("[ExperimentService] Cannot manually refresh Statsig config in production builds");
            return;
          }
          await this._refreshBootstrapFromServer("poll");
        }
        whenStartupRefreshComplete() {
          return this._startupRefreshComplete.catch(() => {});
        }
        whenAuthChangeRefreshComplete() {
          return this._authChangeRefreshComplete.catch(() => {});
        }
        isInitializedForIdentity(t) {
          return this.environmentService.enableSmokeTestDriver ? t.length > 0 : t.length > 0 && this.experimentService.isInitialized() && this._lastInitializedAuthId === t;
        }
        _isProduction() {
          return this.environmentService.isBuilt && !this.environmentService.isExtensionDevelopment;
        }
        _getClientOS() {
          switch (Hf) {
            case Ju.Windows:
              return Ozt.CLIENT_OS_WINDOWS;
            case Ju.Macintosh:
              return Ozt.CLIENT_OS_MACOS;
            case Ju.Linux:
              return Ozt.CLIENT_OS_LINUX;
            default:
              return Ozt.CLIENT_OS_UNSPECIFIED;
          }
        }
        _updateDevUserContext() {
          const t = this.aiServerConfigService.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1;
          this._isDevUserContext.set(t);
        }
      }, wCe.MIN_POLL_INTERVAL_MS = 30 * 1e3, wCe.BASE_POLL_INTERVAL_MS = 300 * 1e3, wCe.UNFOCUSED_POLL_INTERVAL_MS = 1800 * 1e3, wCe = Ae([F(0, _n), F(1, Cp), F(2, cs), F(3, ts), F(4, Fy), F(5, Mh), F(6, Pr), F(7, Dr), F(8, _c), F(9, qh), F(10, Ec), F(11, STt)], wCe), Cn(AO, wCe, 0, 1);
    }
  });
function jTi(t) {
  return t instanceof KJa;
}
function UB(t) {
  try {
    return t.data;
  } catch (e) {
    if (jTi(e)) return;
    throw e;
  }
}
var KJa,
  pJ = L({
    "composerNotLoadedError.js"() {
      "use strict";

      E(), KJa = class extends Error {
        constructor() {
          super("[composer] No loaded composer found"), this.name = "ComposerNotLoadedError";
        }
      };
    }
  });
function Vxk(t) {
  if (t != null) return t instanceof Error ? t.name || "Error" : String(t).slice(0, 80);
}
function Kxk(t) {
  if (!t || t.length === 0) return;
  let e;
  try {
    e = JSON.stringify(t.length === 1 ? t[0] : t, null, 2);
  } catch {
    e = t.map(n => String(n)).join(", ");
  }
  return e === void 0 && (e = t.map(n => String(n)).join(", ")), e.length > YJa ? Yxk(e, YJa) : e;
}
function Yxk(t, e) {
  return ` ${t.slice(0, e)}\u2026`.slice(1);
}
function Xxk(t) {
  if (t != null) return t instanceof Error ? t.stack || t.message || t.name || "Error" : String(t);
}
function RZm(t, e) {
  const n = cis;
  cis = t;
  try {
    return e();
  } finally {
    cis = n;
  }
}
function Qxk(t, e) {
  const n = new Map();
  return new Proxy(t, {
    get(i, r, s) {
      const o = typeof r == "string" ? n.get(r) : void 0;
      if (o !== void 0) return o;
      const a = Reflect.get(i, r, s);
      if (typeof a != "function" || typeof r != "string" || BZm.has(r)) return a;
      const l = r,
        c = function (...u) {
          if (!dat.isEnabled()) return a.apply(i, u);
          const d = dat.begin(l, u, e?.());
          let h;
          try {
            h = a.apply(i, u);
          } catch (p) {
            throw d.settle(!1, p), p;
          }
          return h && typeof h.then == "function" ? h.then(p => (d.settle(!0), p), p => {
            throw d.settle(!1, p), p;
          }) : (d.settle(!0), h);
        };
      return n.set(l, c), c;
    }
  });
}
var PZm,
  MZm,
  YJa,
  DZm,
  NZm,
  LZm,
  OZm,
  cis,
  FZm,
  dat,
  BZm,
  uis = L({
    "gitExtensionRequestRecorder.js"() {
      "use strict";

      E(), Ns(), qt(), PZm = 2e3, MZm = 200, YJa = 4e3, DZm = 2e3, NZm = 60, LZm = {
        settle: () => {}
      }, OZm = {
        enabled: !1,
        recentOps: [],
        aggregates: [],
        totalRequests: 0,
        inFlightCount: 0,
        settledCount: 0,
        errorCount: 0,
        spawnedGitProcessCount: 0,
        runningGitProcessCount: 0,
        series: [],
        startedAt: Date.now(),
        builtAt: Date.now(),
        revision: 0
      }, FZm = class {
        constructor() {
          this.listeners = new Set(), this._onDidSettleOp = new Ze(), this.onDidSettleOp = this._onDidSettleOp.event, this.enabled = !1, this.nextId = 1, this.startedAt = Date.now(), this.recent = [], this.aggregates = new Map(), this.totalRequests = 0, this.inFlightCount = 0, this.settledCount = 0, this.errorCount = 0, this.spawnedGitProcessCount = 0, this.runningGitProcessCount = 0, this.series = [], this.bucketPeakInFlight = 0, this.bucketPeakRunning = 0, this.revision = 0, this.snapshot = OZm, this.subscribe = t => (this.listeners.add(t), () => {
            this.listeners.delete(t);
          }), this.getSnapshot = () => this.snapshot;
        }
        isEnabled() {
          return this.enabled;
        }
        setEnabled(t) {
          this.enabled !== t && (this.enabled = t, t ? (this.bucketPeakInFlight = this.inFlightCount, this.bucketPeakRunning = this.runningGitProcessCount, this.startSampling()) : (this.stopSampling(), this.series.length = 0, this.bucketPeakInFlight = 0, this.bucketPeakRunning = 0), this.flushNow());
        }
        begin(t, e, n) {
          if (!this.enabled) return LZm;
          const i = {
            id: this.nextId++,
            op: t,
            args: Kxk(e),
            workspaceId: n,
            caller: cis,
            startedAt: Date.now(),
            startPerf: performance.now(),
            durationMs: void 0,
            status: "ongoing",
            settled: !1
          };
          this.recent.push(i), this.recent.length > PZm && this.recent.shift(), this.totalRequests++, this.inFlightCount++, this.bucketPeakInFlight = Math.max(this.bucketPeakInFlight, this.inFlightCount);
          const r = this.getOrCreateAggregate(t);
          return r.count++, r.inFlight++, this.scheduleFlush(), {
            settle: (s, o) => this.settle(i, s, o)
          };
        }
        setGitProcessStats(t) {
          const e = Number.isFinite(t.spawnedGitProcessCount) ? t.spawnedGitProcessCount : this.spawnedGitProcessCount,
            n = Number.isFinite(t.runningGitProcessCount) ? t.runningGitProcessCount : this.runningGitProcessCount;
          e === this.spawnedGitProcessCount && n === this.runningGitProcessCount || (this.spawnedGitProcessCount = e, this.runningGitProcessCount = n, this.bucketPeakRunning = Math.max(this.bucketPeakRunning, this.runningGitProcessCount), this.scheduleFlush());
        }
        settle(t, e, n) {
          if (t.settled) return;
          t.settled = !0;
          const i = Math.max(0, Math.round(performance.now() - t.startPerf));
          t.durationMs = i, t.status = e ? "success" : "error";
          const r = e ? void 0 : Vxk(n);
          t.errorName = r, t.errorMessage = e ? void 0 : Xxk(n), this.inFlightCount = Math.max(0, this.inFlightCount - 1), this.settledCount++, e || this.errorCount++;
          const s = this.getOrCreateAggregate(t.op);
          s.inFlight = Math.max(0, s.inFlight - 1), s.totalDurationMs += i, s.maxDurationMs = Math.max(s.maxDurationMs, i), e || s.errorCount++, this._onDidSettleOp.fire({
            op: t.op,
            caller: t.caller,
            durationMs: i,
            success: e,
            errorName: r,
            totalRequests: this.totalRequests,
            inFlightCount: this.inFlightCount,
            spawnedGitProcessCount: this.spawnedGitProcessCount,
            runningGitProcessCount: this.runningGitProcessCount
          }), this.scheduleFlush();
        }
        getOrCreateAggregate(t) {
          let e = this.aggregates.get(t);
          return e || (e = {
            op: t,
            count: 0,
            inFlight: 0,
            errorCount: 0,
            totalDurationMs: 0,
            maxDurationMs: 0
          }, this.aggregates.set(t, e)), e;
        }
        scheduleFlush() {
          this.flushHandle === void 0 && (this.flushHandle = setTimeout(() => {
            this.flushHandle = void 0, this.flushNow();
          }, MZm));
        }
        flushNow() {
          this.flushHandle !== void 0 && (clearTimeout(this.flushHandle), this.flushHandle = void 0), this.revision++;
          const t = [];
          for (let n = this.recent.length - 1; n >= 0; n--) {
            const i = this.recent[n];
            t.push({
              id: i.id,
              op: i.op,
              startedAt: i.startedAt,
              durationMs: i.durationMs,
              status: i.status,
              errorName: i.errorName,
              errorMessage: i.errorMessage,
              args: i.args,
              workspaceId: i.workspaceId,
              caller: i.caller
            });
          }
          const e = [];
          for (const n of this.aggregates.values()) {
            const i = n.count - n.inFlight;
            e.push({
              op: n.op,
              count: n.count,
              inFlight: n.inFlight,
              errorCount: n.errorCount,
              totalDurationMs: n.totalDurationMs,
              maxDurationMs: n.maxDurationMs,
              avgDurationMs: i > 0 ? Math.round(n.totalDurationMs / i) : 0
            });
          }
          e.sort((n, i) => i.count - n.count), this.snapshot = {
            enabled: this.enabled,
            recentOps: t,
            aggregates: e,
            totalRequests: this.totalRequests,
            inFlightCount: this.inFlightCount,
            settledCount: this.settledCount,
            errorCount: this.errorCount,
            spawnedGitProcessCount: this.spawnedGitProcessCount,
            runningGitProcessCount: this.runningGitProcessCount,
            series: this.series.slice(),
            startedAt: this.startedAt,
            builtAt: Date.now(),
            revision: this.revision
          };
          for (const n of this.listeners) n();
          this.updateTick();
        }
        updateTick() {
          const t = this.enabled && this.inFlightCount > 0;
          t && this.tickHandle === void 0 ? this.tickHandle = Ut.setInterval(() => this.flushNow(), 500) : !t && this.tickHandle !== void 0 && (Ut.clearInterval(this.tickHandle), this.tickHandle = void 0);
        }
        startSampling() {
          this.sampleHandle === void 0 && (this.sampleHandle = Ut.setInterval(() => this.sampleSeries(), DZm));
        }
        stopSampling() {
          this.sampleHandle !== void 0 && (Ut.clearInterval(this.sampleHandle), this.sampleHandle = void 0);
        }
        sampleSeries() {
          this.enabled && (this.series.push({
            t: Date.now(),
            inFlight: this.bucketPeakInFlight,
            running: this.bucketPeakRunning
          }), this.series.length > NZm && this.series.shift(), this.bucketPeakInFlight = this.inFlightCount, this.bucketPeakRunning = this.runningGitProcessCount, this.flushNow());
        }
      }, dat = new FZm(), BZm = new Set(["getGitProcessStats"]);
    }
  }),
  hat,
  dis,
  kTt = L({
    "cursorExtensionIsolationService.js"() {
      "use strict";

      E(), Xi(), Un(), kt(), ao(), hat = Qn("cursorExtensionIsolationService"), dis = class {
        constructor(t, e) {
          const n = !!t.isGlass;
          this._isolationEnabled = !n;
          const i = `[CursorExtensionIsolationService] Extension isolation is ${this._isolationEnabled ? "enabled" : "disabled"}` + (n ? " (forced disabled in glass mode)" : "");
          e.info(i);
        }
        getCursorExtensionsIsolationEnabled() {
          return this._isolationEnabled;
        }
      }, dis = Ae([F(0, cs), F(1, Ni)], dis), Cn(hat, dis, 0);
    }
  });
function Zxk(t) {
  return UZm.test(t);
}