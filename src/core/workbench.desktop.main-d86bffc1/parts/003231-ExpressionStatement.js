Bti.GITHUB_ACCESS_CACHE_TTL_MS = 60 * 1e3, Bti = re([C(0, ju), C(1, _n), C(2, yv), C(3, Mi), C(4, H0), C(5, tm), C(6, yd), C(7, Wn), C(8, iE), C(9, Ko), C(10, wc), C(11, hn), C(12, Co), C(13, ei), C(14, pi), C(15, Xs), C(16, Ed), C(17, hH), C(18, Vc), C(19, wt), C(20, Om), C(21, Gk), C(22, Oc), C(23, KS), C(24, Jd), C(25, Hh), C(26, Qs), C(27, gc), C(28, Vs), C(29, zs), C(30, Tn), C(31, KE), C(32, N4), C(33, qk), C(34, D1), C(35, KS), C(36, m0), C(37, $R), C(38, S4), C(39, QD), C(40, Sve), C(41, UZ), C(42, iP), C(43, Af), C(44, PC), C(45, Jy), C(46, gcr), C(47, sEt), C(48, kKt), C(49, lZ), C(50, zr), C(51, ec), C(52, Yh), C(53, B0t)], Bti), un(vT, Bti, 2), I(), ni(), BN(), oNe();
var wGm = class nig extends vt {
  constructor() {
    super({
      id: nig.ID,
      title: {
        value: "Open Window for Background Composer",
        original: "Open Window for Background Composer"
      },
      precondition: Fz
    });
  }
  async run(t, n) {
    const i = t.get(vT);
    if (!n?.bcId) throw new Error("bcId is required");
    return await i.openWindowIdForBc(n.bcId);
  }
};
wGm.ID = imh;
var Krw = wGm,
  CGm = class iig extends vt {
    constructor() {
      super({
        id: iig.ID,
        title: {
          value: "Update Window Controls",
          original: "Update Window Controls"
        }
      });
    }
    async run(t, n) {
      const i = t.get(yd);
      if (!n || typeof n.hideTrafficLights != "boolean") throw new Error("hideTrafficLights parameter is required");
      await i.updateWindowControls({
        hideTrafficLights: n.hideTrafficLights
      });
    }
  };
CGm.ID = rmh;
var Yrw = CGm;
Ye(Krw), Ye(Yrw), IBo(), e9(), Y6n(), I(), I(), we(), Mn(), SC(), Wi(), wi(), qp(), O0(), qE(), t9();
var T5a = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.userDataProfilesService = e, this.fileService = t, this.commandService = n, this.aiServerConfigService = i, this.privateInferenceEnablementService = r;
  }
  startTrackingRequest(e) {
    XD(this.privateInferenceEnablementService, "online-metrics") && this.aiServerConfigService.cachedServerConfig.onlineMetricsConfig?.enabled && this.commandService.executeCommand(oeh, e);
  }
};
T5a = re([C(0, zb), C(1, Mi), C(2, Wn), C(3, KS), C(4, A1)], T5a), un(Wym, T5a, 1), I(), I(), LTe(), gn(), Ct(), we(), Mn(), nt(), Xn(), Na(), qp(), Vn(), lT(), zy(), wo(), qE(), t9(), Cw(), eo(), O0(), e_o(), Tp(), Mp(), jr(), ii(), sE(), di(), cE(), I(), Sc(), LTe(), Kw();
var Xrw = "scm_connect_in_app_ad",
  Zrw = "scm_connect_in_app_ad_gitlab",
  TGm = "scm_connect_ad_cheap_probe",
  Qrw = AEi;
function uan(e) {
  return Doe(e);
}
function Jrw(e) {
  switch (e) {
    case Ebe.GITHUB:
      return Xrw;
    case Ebe.GITLAB:
      return Zrw;
    default:
      return;
  }
}
function E5a(e) {
  try {
    const t = e.includes("://") ? e : `https://${e}`,
      n = new URL(t).hostname.toLowerCase();
    if (n === "github.com" || n.endsWith(".github.com") || n.startsWith("github.")) return Ebe.GITHUB;
    if (n === "gitlab.com" || n.endsWith(".gitlab.com") || n.startsWith("gitlab.")) return Ebe.GITLAB;
  } catch {}
  return Ebe.UNSPECIFIED;
}
function esw(e) {
  const t = uan(e);
  if (t) try {
    const n = t.includes("://") ? t : `https://${t}`,
      i = new URL(n).hostname.toLowerCase();
    if (i === "github.com") return {
      provider: Ebe.GITHUB,
      gheApplication: void 0
    };
    if (i === "gitlab.com") return {
      provider: Ebe.GITLAB,
      gheApplication: Qrw
    };
  } catch {}
}
function tsw(e) {
  switch (e) {
    case "connected":
      return s0t.HAS_ACCESS;
    case "not_connected":
      return s0t.NOT_CONNECTED;
    case "unknown":
      return;
  }
}
Ks(), $u(), G1t();
var EGm = new Vvo({
    maxConcurrentUploads: 50,
    absoluteMaxNumberFiles: 1e5,
    maxFileRetries: 20,
    syncConcurrency: 20,
    autoIndexingMaxNumFiles: 1e4,
    indexingPeriodSeconds: 600,
    copyStatusCheckPeriodSeconds: 1,
    copyTimeoutSeconds: 3600,
    defaultTeamPathEncryptionKey: jFn,
    defaultUserPathEncryptionKey: jFn,
    maxBatchBytes: 2 * 1024 * 1024,
    maxBatchNumRequests: 1,
    maxSyncMerkleBatchSize: 1
  }),
  IGm = new o0t({
    indexingConfig: EGm,
    http2Config: jvo.UNSPECIFIED
  }),
  nsw = 2e4,
  xGm = 1500,
  isw = 1e3,
  rsw = 6e4,
  I5a = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
      super(), this.instantiationService = e, this.storageService = t, this.cursorAuthenticationService = n, this.nativeHostService = i, this.metricsService = r, this.remoteAgentService = s, this.reactiveStorageService = o, this.workbenchEnvironmentService = a, this.scmService = c, this.workspaceContextService = l, this.privateInferenceEnablementService = u, this.experimentService = h, this.logService = p, this._onDidRefreshServerConfig = this._register(new be()), this.onDidRefreshServerConfig = this._onDidRefreshServerConfig.event, this.scmConnectAdRefreshDelayer = this._register(new bg(isw)), this.periodicRefreshTimer = this._register(new IE()), this.scmConnectAdProbeRequests = this._register(new xit({
        cacheTtlMs: rsw,
        timeoutMs: xGm,
        maxEntries: 2
      })), this.canWeTrackTelem = !1, this.lastRefreshedServerConfig = new Date(0), [this.serverConfigStore, this.setServerConfigStore] = DV(IGm), this.serverConfigClient = this.instantiationService.createInstance(fb, {
        service: O7p
      }), this.backgroundComposerClient = this.instantiationService.createInstance(fb, {
        service: rGn
      }), this.dashboardClient = this.instantiationService.createInstance(fb, {
        service: GIt
      }), this.refreshServerConfigFromDisk(), u4g(this.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1), this.metricsService.setIsDevUser(this.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1), this.refreshPeriodicallyFromServer().catch(g => this.logService.error(g)), this._register(this.onDidRefreshServerConfig(async () => {
        const g = Prh(this.cachedServerConfig);
        g.equals(this.lastPersistedServerConfig) || (this.storageService.store(XYi, g.toJsonString(), -1, 1), this.lastPersistedServerConfig = g), this.setServerConfigStore(this.cachedServerConfig), this.cachedServerConfig.metricsConfig && this.metricsService.setMetricsConfig(this.cachedServerConfig.metricsConfig), this.metricsService.setIsDevUser(this.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1);
      })), this.scmConnectAdProbeAuthId = this.cursorAuthenticationService.getCurrentAuthId(), this.loginListener = g => {
        const f = this.cursorAuthenticationService.getCurrentAuthId();
        f !== this.scmConnectAdProbeAuthId && (this.scmConnectAdProbeAuthId = f, this.scmConnectAdProbeRequests.invalidateAll({
          abortInFlight: !0
        })), g && this.forceRefreshServerConfig().catch(v => this.logService.error(v));
      }, this.cursorAuthenticationService.addLoginChangedListener(this.loginListener), this._register(this.scmService.onDidAddRepository(() => {
        this.scheduleScmConnectAdRefresh();
      })), this._register(this.scmService.onDidUpdateRepository(() => {
        this.scheduleScmConnectAdRefresh();
      })), this._register(this.scmService.onDidRemoveRepository(() => {
        this.scheduleScmConnectAdRefresh();
      }));
    }
    resolveScmConnectAdRemote() {
      const e = Wha(this.scmService, this.workspaceContextService).preferred;
      if (e === void 0) return;
      const t = uan(e.url),
        n = E5a(t),
        i = Jrw(n);
      if (i !== void 0) return {
        remoteUrl: t,
        provider: n,
        gate: i
      };
    }
    resolveScmConnectAdTarget() {
      const e = this.resolveScmConnectAdRemote();
      if (e !== void 0 && this.experimentService.checkFeatureGate(e.gate, {
        disableExposureLog: !1
      })) return {
        remoteUrl: e.remoteUrl,
        provider: e.provider
      };
    }
    scheduleScmConnectAdRefresh() {
      this.resolveScmConnectAdRemote() !== void 0 && this.scmConnectAdRefreshDelayer.trigger(async () => {
        await this.forceRefreshServerConfig();
      });
    }
    dispose() {
      super.dispose(), this.cursorAuthenticationService.removeLoginChangedListener(this.loginListener);
    }
    get cachedServerConfig() {
      return this.serverConfigStore;
    }
    async refreshPeriodicallyFromServer() {
      this.lastRefreshedServerConfig = new Date(Date.now() - 300 * 1e3 + 1e4), this.refreshPeriodicallyFromServerInternal();
    }
    refreshPeriodicallyFromServerInternal() {
      this.periodicRefreshTimer.cancelAndSet(() => {
        this.lastRefreshedServerConfig.getTime() + 300 * 1e3 < Date.now() && (this.lastRefreshedServerConfig = new Date(), this.forceRefreshServerConfig().catch(e => this.logService.error(e))), this.refreshPeriodicallyFromServerInternal();
      }, Math.min(30 * 1e3, 300 * 1e3 - (Date.now() - this.lastRefreshedServerConfig.getTime())));
    }
    setCachedServerConfig(e) {
      const t = this.cachedServerConfig,
        n = e ?? IGm;
      t.indexingConfig?.defaultUserPathEncryptionKey === jFn && n.indexingConfig && n.indexingConfig.defaultUserPathEncryptionKey !== jFn && this.logService.info("defaultUserPathEncryptionKey updated from placeholder key"), this.updateAgentUrlsFromServerConfig(n.agentUrlConfig), this.setServerConfigStore(new o0t({
        ...n,
        currentInAppAd: n.currentInAppAd,
        indexingConfig: n.indexingConfig ?? EGm,
        chatConfig: new qvo({
          ...n.chatConfig,
          maxRuleLength: n.chatConfig?.maxRuleLength ? n.chatConfig?.maxRuleLength : nsw
        })
      })), this._onDidRefreshServerConfig.fire();
    }
    updateAgentUrlsFromServerConfig(e) {
      if (!e) return;
      const t = e.agentnUrl,
        n = e.localLoopInferenceUrl,
        i = this.reactiveStorageService.applicationUserPersistentStorage.cursorCreds;
      if (i.credentialsDisplayName !== nP.PROD) return;
      const r = i.agentBackendUrlNonPrivacy.default,
        s = i.localLoopInferenceUrl ?? "",
        o = !!t && t !== r,
        a = n !== s;
      !o && !a || (this.logService.info("Agent URLs changed from server config, updating cursorCreds", {
        nonPrivacyChanged: o,
        newNonPrivacyUrl: t,
        currentNonPrivacyDefault: r,
        localLoopInferenceChanged: a,
        newLocalLoopInferenceUrl: n
      }), this.reactiveStorageService.setApplicationUserPersistentStorage("cursorCreds", c => ({
        ...c,
        agentBackendUrlNonPrivacy: o && t ? {
          ...c.agentBackendUrlNonPrivacy,
          default: t
        } : c.agentBackendUrlNonPrivacy,
        localLoopInferenceUrl: n
      })));
    }
    refreshServerConfigFromDisk() {
      try {
        const e = Qvo(this.storageService);
        e && this.setCachedServerConfig(e);
      } catch (e) {
        this.logService.error("Failed to refresh server config from disk:", e);
      }
    }
    async forceRefreshServerConfig(e) {
      if (!this.cursorAuthenticationService.isAuthenticated()) return;
      e?.skipCacheUpdate !== !0 && (this.lastRefreshedServerConfig = new Date());
      const t = await this.serverConfigClient.get(),
        n = e?.inAppAdTrigger ?? r0t.MOUNT,
        i = new AbortController(),
        r = setTimeout(() => i.abort(), 3e4),
        s = this.canWeTrackTelem;
      let o, a;
      try {
        const [h, p] = await Promise.all([this.nativeHostService.getOSStatistics(), this.nativeHostService.getOSProperties()]);
        o = {
          totalmem: h.totalmem,
          freemem: h.freemem,
          loadavg: h.loadavg
        }, a = {
          type: p.type,
          release: p.release,
          arch: p.arch,
          platform: p.platform,
          cpus: p.cpus.map(g => ({
            model: g.model,
            speed: g.speed
          }))
        };
      } catch (h) {
        this.logService.warn("Failed to get system info:", h);
      }
      const c = this.getRemoteAuthorityInfo(),
        l = this.getDevEnvironmentForRequest(),
        u = await this.getScmConnectAdContextForRequest(i.signal);
      try {
        const h = await t.getServerConfig({
            telemEnabled: s,
            osStats: o,
            osProperties: a,
            remoteAuthority: c,
            inAppAdTrigger: n,
            devEnvironment: l,
            clientSurface: this.workbenchEnvironmentService.isGlass === !0 ? h7e.GLASS : h7e.EDITOR,
            scmConnectAdContext: u
          }, {
            signal: i.signal,
            headers: od(e?.requestId ?? zn())
          }),
          p = o0t.fromJson(h.toJson(), {
            ignoreUnknownFields: !0
          });
        return e?.skipCacheUpdate !== !0 && this.setCachedServerConfig(p), p.currentInAppAd;
      } catch (h) {
        if (this.logService.error("Failed to refresh server config from server:", h), e?.rethrow) throw h;
        return;
      } finally {
        clearTimeout(r);
      }
    }
    async resolveNewRepoFlowBackendProbe(e) {
      try {
        const n = await (await this.serverConfigClient.get()).resolveNewRepoFlowBackendProbe({
          method: e.method,
          repoName: e.repoName,
          repoUrl: e.repoUrl,
          previousRepoName: e.previousRepoName ?? ""
        });
        return n.payloadText === "" ? void 0 : n.payloadText;
      } catch (t) {
        this.logService.debug("Failed to resolve New Repository flow backend probe:", t);
        return;
      }
    }
    getRemoteAuthorityInfo() {
      const t = this.remoteAgentService.getConnection()?.remoteAuthority || "";
      if (!t) return new YYi({
        connectionType: d7e.LOCAL
      });
      let n = d7e.UNSPECIFIED;
      return t.startsWith("wsl+") || t.includes("@wsl+") ? n = d7e.WSL : t.startsWith("ssh-remote+") || t.includes("@ssh-remote+") ? n = d7e.SSH : (t.startsWith("dev-container+") || t.startsWith("attached-container+") || t.includes("@dev-container+")) && (t.includes("ssh-remote") ? n = d7e.DEVCONTAINER_SSH : t.includes("wsl") ? n = d7e.DEVCONTAINER_WSL : n = d7e.DEVCONTAINER), new YYi({
        connectionType: n
      });
    }
    getDevEnvironmentForRequest() {
      const e = this.reactiveStorageService.applicationUserPersistentStorage.cliDetectionStatus;
      return ssw(e);
    }
    isScmConnectAdCheapProbeEnabled() {
      return this.experimentService.checkFeatureGate(TGm, {
        disableExposureLog: !0
      });
    }
    async getScmConnectAdConnectionState(e, t) {
      const n = esw(e);
      if (n === void 0 || !XD(this.privateInferenceEnablementService, "scm-integration")) return "unknown";
      const i = n.gheApplication === void 0 ? "github" : "gitlab";
      try {
        return (await this.scmConnectAdProbeRequests.get(i, async s => (await (await this.dashboardClient.get()).getScmConnectionStatus(new pCt({
          gheApplication: n.gheApplication
        }), {
          signal: s
        })).connected === !0, {
          signal: t?.signal
        })) ? "connected" : "not_connected";
      } catch {
        return "unknown";
      }
    }
    async getScmConnectAdContextForRequest(e) {
      if (this.workbenchEnvironmentService.isGlass === !0) return;
      const t = this.resolveScmConnectAdTarget();
      if (t === void 0) return;
      const n = this.isScmConnectAdCheapProbeEnabled() ? tsw(await this.getScmConnectAdConnectionState(t.remoteUrl, {
        signal: e
      })) : await this.getScmAccessState(t.remoteUrl, e);
      if (n !== void 0) return new zvo({
        provider: t.provider,
        remoteUrl: t.remoteUrl,
        connectionState: n
      });
    }
    async getScmAccessState(e, t) {
      const n = new AbortController(),
        i = () => n.abort();
      if (!t.aborted) {
        t.addEventListener("abort", i, {
          once: !0
        });
        try {
          const r = await this.backgroundComposerClient.get(),
            s = AbortSignal.any([t, n.signal]),
            o = await op(r.getGithubAccessTokenForRepos({
              mandatoryRepoUrls: [e],
              optionalRepoUrls: [],
              skipCache: !0
            }, {
              signal: s
            }), xGm, () => n.abort());
          return o === void 0 ? s0t.NOT_CONNECTED : o.hasAccess === !0 ? s0t.HAS_ACCESS : s0t.NOT_CONNECTED;
        } catch {
          return;
        } finally {
          t.removeEventListener("abort", i);
        }
      }
    }
  };
I5a = re([C(0, wt), C(1, _n), C(2, Xs), C(3, yd), C(4, yp), C(5, Jd), C(6, Co), C(7, nr), C(8, H0), C(9, ei), C(10, A1), C(11, zr), C(12, Gn)], I5a);
function ssw(e) {
  if (e) return new Kvo({
    hasAlternativeCli: e.claudeStatus === "installed" || e.codexStatus === "installed",
    hasCursorAgentCli: e.agentStatus === "installed"
  });
}
un(KS, I5a, 1, 1), I(), we(), Sn(), ms(), Xn(), Ks(), Xa();
var Uti = class extends Ee {
  constructor(e, t, n, i) {
    if (super(), this.experimentService = e, this.configurationService = t, this.logService = n, this.productService = i, !pJo(this.productService)) {
      this.updateManagedReleaseTrackOverride(void 0);
      return;
    }
    const r = this.experimentService.getDynamicConfigParamProperty("internal_release_track_override", "releaseTrack");
    this._register(r.event(() => {
      this.applyManagedReleaseTrackOverride();
    })), this._register(this.experimentService.onDidChangeGates(s => {
      (!s.changedConfigs || s.changedConfigs.has("internal_release_track_override")) && this.applyManagedReleaseTrackOverride();
    })), this.applyManagedReleaseTrackOverride();
  }
  getReleaseTrackOverride() {
    return this.experimentService.getDynamicConfigParam("internal_release_track_override", "releaseTrack", {
      disableExposureLog: !1
    });
  }
  applyManagedReleaseTrackOverride() {
    const e = this.getReleaseTrackOverride();
    if (e == null) {
      this.clearManagedReleaseTrackOverrideIfAuthoritative();
      return;
    }
    if (typeof e != "string") {
      this.logService.warn(`[AiServerUpdateConfig] Invalid managed release track: ${String(e)}`);
      return;
    }
    const t = e.trim();
    if (t === "") {
      this.clearManagedReleaseTrackOverrideIfAuthoritative();
      return;
    }
    if (!vxt(t)) {
      this.logService.warn(`[AiServerUpdateConfig] Invalid managed release track: ${e}`);
      return;
    }
    this.updateManagedReleaseTrackOverride(t);
  }
  clearManagedReleaseTrackOverrideIfAuthoritative() {
    if (this.experimentService.isInitialized()) {
      if (!this.experimentService.hasAuthenticatedStatsigUser()) {
        this.logService.trace("[AiServerUpdateConfig] Skipping managed release track clear: values were evaluated for a logged-out user");
        return;
      }
      this.updateManagedReleaseTrackOverride(void 0);
    }
  }
  updateManagedReleaseTrackOverride(e) {
    const t = this.configurationService.getValue(fxt);
    (vxt(t) ? t : void 0) !== e && this.configurationService.updateValue(fxt, e ?? "").catch(i => {
      this.logService.error("[AiServerUpdateConfig] Failed to update managed release track override:", i);
    });
  }
};
Uti.ID = "workbench.contrib.aiServerUpdateConfig", Uti = re([C(0, zr), C(1, qt), C(2, Gn), C(3, Ko)], Uti), ls(Uti.ID, Uti, ds.Eventually), I(), we(), pr(), ms(), I(), we(), Jt(), Mn(), ea(), Qt(), Lr(), gn(), kd(), jl(), Fyo(), Na(), Su(), Dv(), wi(), rr(), di(), eo(), J$(), Sc(), wo(), qE(), t9(), ap(), W_(), ya(), lT(), ENe(), nt(), Tp(), qar(), hi(), I(), Su(), I();
var Rlt = class rig {
    constructor(t, n) {
      this.lineNumber = t, this.column = n;
    }
    isAfterOrEqual(t) {
      return this.lineNumber > t.lineNumber || this.lineNumber === t.lineNumber && this.column >= t.column;
    }
    isAfter(t) {
      return this.lineNumber > t.lineNumber || this.lineNumber === t.lineNumber && this.column > t.column;
    }
    isBeforeOrEqual(t) {
      return this.lineNumber < t.lineNumber || this.lineNumber === t.lineNumber && this.column <= t.column;
    }
    isBefore(t) {
      return this.lineNumber < t.lineNumber || this.lineNumber === t.lineNumber && this.column < t.column;
    }
    isLineAfterOrEqual(t) {
      return this.lineNumber >= t;
    }
    isLineAfter(t) {
      return this.lineNumber > t;
    }
    isLineBeforeOrEqual(t) {
      return this.lineNumber <= t;
    }
    isLineBefore(t) {
      return this.lineNumber < t;
    }
    copy() {
      return new rig(this.lineNumber, this.column);
    }
    min(t) {
      return this.isBefore(t) ? this : t;
    }
    max(t) {
      return this.isAfter(t) ? this : t;
    }
  },
  oDr = class qxe {
    constructor(t, n, i, r) {
      if (typeof t == "number" && typeof n == "number" && typeof i == "number" && typeof r == "number") this.start = new Rlt(t, n), this.end = new Rlt(i, r);else if (typeof t == "object" && typeof n == "object") this.start = t, this.end = n;else throw new Error("Invalid arguments for Range constructor");
    }
    numberOfLines() {
      return this.end.lineNumber - this.start.lineNumber + 1;
    }
    getOverlap(t) {
      if (this.start.isAfter(t.end) || this.end.isBefore(t.start)) return 0;
      if (this.start.isBeforeOrEqual(t.start) && this.end.isBeforeOrEqual(t.end)) return 1;
      if (this.start.isAfterOrEqual(t.start) && this.end.isAfterOrEqual(t.end)) return 2;
      if (this.start.isAfterOrEqual(t.start) && this.end.isBeforeOrEqual(t.end)) return 3;
      if (this.start.isBeforeOrEqual(t.start) && this.end.isAfterOrEqual(t.end)) return 4;
      throw new Error("Invalid overlap behaviour");
    }
    getOverlapByLines(t) {
      if (this.start.isLineAfter(t.end.lineNumber) || this.end.isLineBefore(t.start.lineNumber)) return 0;
      if (this.start.isLineBeforeOrEqual(t.start.lineNumber) && this.end.isLineBeforeOrEqual(t.end.lineNumber)) return 1;
      if (this.start.isLineAfterOrEqual(t.start.lineNumber) && this.end.isLineAfterOrEqual(t.end.lineNumber)) return 2;
      if (this.start.isLineAfterOrEqual(t.start.lineNumber) && this.end.isLineBeforeOrEqual(t.end.lineNumber)) return 3;
      if (this.start.isLineBeforeOrEqual(t.start.lineNumber) && this.end.isLineAfterOrEqual(t.end.lineNumber)) return 4;
      throw new Error("Invalid overlap behaviour");
    }
    static merge(t, n) {
      if (t == null && n == null) throw new Error("Cannot merge two null ranges");
      return t == null && n ? n.copy() : n == null && t ? t.copy() : new qxe(t.copy().start.min(n.copy().start), t.end.max(n.copy().end));
    }
    static getRangeExpandedByLines(t, n, i) {
      return new qxe(new Rlt(t.start.lineNumber - n, t.start.column), new Rlt(t.end.lineNumber + i, t.end.column));
    }
    static getRNGRangeOfSizeContainingRange(t, n, i = 100) {
      if (n < t.numberOfLines()) return new qxe(t.start, t.end);
      const r = n - t.numberOfLines();
      let s = Math.round(Math.random() * r),
        o = r - s;
      return s < 0 && (o += Math.abs(s), s = 0), o > i && (o = i), s = Math.max(0, s), o = Math.min(i, o), {
        range: qxe.getRangeExpandedByLines(t, s, o),
        extraLinesOnTop: s,
        extraLinesOnBottom: o
      };
    }
    static getRNGRangesOfSizeContainingRanges(t, n, i, r, s) {
      const o = t.copy(),
        a = n.copy();
      if (i < o.numberOfLines() || i < a.numberOfLines()) return {
        range1: new qxe(o.start, o.end),
        range2: new qxe(a.start, a.end)
      };
      const c = i - o.numberOfLines();
      let l = Math.round(Math.random() * c),
        u = c - l;
      l < 0 && (u += Math.abs(l), l = 0), (u > r || u > s) && (u = Math.min(r, s));
      const h = qxe.getRangeExpandedByLines(o, l, u),
        p = qxe.getRangeExpandedByLines(a, l, u);
      return {
        range1: h,
        range2: p
      };
    }
    asZeroIndexed() {
      return this.start.lineNumber -= 1, this.start.column -= 1, this.end.lineNumber -= 1, this.end.column -= 1, this;
    }
    print() {
      console.log(`[${this.start.lineNumber}-${this.start.column}:${this.end.lineNumber}-${this.end.column}]`);
    }
    toString() {
      return `[${this.start.lineNumber}-${this.start.column}:${this.end.lineNumber}-${this.end.column}]`;
    }
    static createFromIRange(t) {
      return new qxe(t.startLineNumber, t.startColumn, t.endLineNumber, t.endColumn);
    }
    copy() {
      return new qxe(this.start.lineNumber, this.start.column, this.end.lineNumber, this.end.column);
    }
    moveDownByLines(t) {
      return this.start.lineNumber += t, this.end.lineNumber += t, this;
    }
  },
  osw = class H7a {
    constructor(t, n, i) {
      this.relativePath = t, this.content = n, this.hash = i;
    }
    getLines() {
      return this.content.split(`
`);
    }
    numberOfLines() {
      return this.getLines().length;
    }
    updateContent(t) {
      this.content = t.join(`
`);
    }
    applyChange(t) {
      let n = this.getLines(),
        i = t.range.start.lineNumber,
        r = t.range.end.lineNumber;
      i < 0 && (i = 0), r < 0 && (r = 0), i > n.length - 1 && (i = n.length - 1), r > n.length - 1 && (r = n.length - 1);
      try {
        const s = n[i].slice(0, t.range.start.column),
          o = n[r].slice(t.range.end.column);
        n.splice(i, r - i + 1, s + t.text + o), this.updateContent(n);
      } catch (s) {
        throw console.log(s), s;
      }
    }
    setCursorPositionAndSelectionFromOutgoingChange(t) {
      this.cursorPosition = t.range.start, this.selection = t.range;
    }
    static withCursorAndSelection(t, n, i) {
      const r = new H7a(t.relativePath, t.content);
      return r.setCursorPosition(n), r.setSelection(i), r;
    }
    setCursorPosition(t) {
      this.cursorPosition = t;
    }
    setSelection(t) {
      this.selection = t;
    }
    static applyChange(t, n) {
      const i = new H7a(t.relativePath, t.content);
      return i.applyChange(n), i;
    }
    diff(t) {
      const n = this.getLines(),
        i = t.getLines();
      return [];
    }
    getTextInRange(t) {
      const n = this.getLines();
      let i = "";
      for (let r = t.start.lineNumber; r <= t.end.lineNumber && !(r === n.length && r === t.end.lineNumber && t.end.column === 0); r++) {
        const s = n[r];
        r === t.start.lineNumber ? i += s.slice(t.start.column) : r === t.end.lineNumber ? i += s.slice(0, t.end.column) : i += s, r !== t.end.lineNumber && (i += `
`);
      }
      return i;
    }
    getTextInLines(t, n) {
      return this.getLines().slice(t, n + 1).join(`
`);
    }
    getRangeBetweenLines(t, n) {
      const i = this.getLines(),
        r = new Rlt(t, 0);
      if (n >= t) {
        const s = new Rlt(n, i[n].length);
        return new oDr(r, s);
      } else {
        const s = new Rlt(n + 1, 0);
        return new oDr(r, s);
      }
    }
    asCurrentFileInfo() {
      return new JC({
        relativeWorkspacePath: this.relativePath,
        contents: this.content,
        cursorPosition: this.cursorPosition ? {
          line: this.cursorPosition?.lineNumber,
          column: this.cursorPosition?.column
        } : void 0,
        selection: this.selection ? {
          startPosition: {
            line: this.selection.start.lineNumber,
            column: this.selection.start.column
          },
          endPosition: {
            line: this.selection.end.lineNumber,
            column: this.selection.end.column
          }
        } : void 0
      });
    }
    static getNumCommonLinesAtBeginningOfSnapshots(t, n) {
      const i = t.getLines(),
        r = n.getLines();
      let s = 0;
      for (; s < i.length && s < r.length && i[s] === r[s];) s++;
      return s > 0 && (i[s - 1] === void 0 || r[s - 1] === void 0 || i[s - 1] !== r[s - 1]) && s--, s;
    }
    static getNumCommonLinesAtEndOfSnapshots(t, n) {
      const i = t.getLines().reverse(),
        r = n.getLines().reverse();
      let s = 0;
      for (; s < i.length && s < r.length && i[s] === r[s];) s++;
      return s > 0 && (i[s - 1] === void 0 || r[s - 1] === void 0 || i[s - 1] !== r[s - 1]) && s--, s;
    }
    static getSemiAccurateChangeBetweenModelSnapshots(t, n) {
      const i = this.getNumCommonLinesAtBeginningOfSnapshots(t, n),
        r = this.getNumCommonLinesAtEndOfSnapshots(t, n);
      return {
        content1: t.getTextInLines(i, t.numberOfLines() - r - 1),
        content2: n.getTextInLines(i, n.numberOfLines() - r - 1),
        content1Extended: t.getTextInLines(Math.max(i - 5, 0), Math.min(t.numberOfLines() - r - 1 + 5, t.numberOfLines() - 1)),
        content2Extended: n.getTextInLines(Math.max(i - 5, 0), Math.min(n.numberOfLines() - r - 1 + 5, n.numberOfLines() - 1)),
        numCommonLinesAtBeginning: i,
        numCommonLinesAtEnd: r
      };
    }
    static getCommonPrefixAndSuffix(t, n) {
      const i = this.getNumCommonLinesAtBeginningOfSnapshots(t, n),
        r = this.getNumCommonLinesAtEndOfSnapshots(t, n);
      return {
        prefix: t.getTextInLines(0, i - 1),
        suffix: t.getTextInLines(t.numberOfLines() - r, t.numberOfLines() - 1),
        changedInitialText: t.getTextInLines(i, t.numberOfLines() - r - 1),
        changedFinalText: n.getTextInLines(i, n.numberOfLines() - r - 1)
      };
    }
  };
I();
var asw = class sig {
  constructor(t, n, i, r, s, o) {
    this.text = t, this.range = n, this.finalModelHash = s, this.relativePath = i, this.timestamp = r, this.finalModelRange = o;
  }
  turnToZeroIndexed() {
    this.range.start.lineNumber -= 1, this.range.start.column -= 1, this.range.end.lineNumber -= 1, this.range.end.column -= 1;
  }
  getFinalModelRange() {
    const t = this.text.split(`
`),
      n = this.range.start.copy(),
      i = new Rlt(n.lineNumber + t.length - 1, t[t.length - 1].length);
    return new oDr(n, i);
  }
  moveDownByLines(t) {
    return this.range.moveDownByLines(t), this;
  }
  lineDelta() {
    return this.text.split(`
`).length - this.range.numberOfLines();
  }
  toString() {
    return `${this.relativePath}, ${this.range.toString()}, ${this.timestamp}, numNewLines: ${this.text.split(`
`).length}`;
  }
  copy() {
    return new sig(this.text, this.range.copy(), this.relativePath, this.timestamp, this.finalModelHash, this.finalModelRange?.copy());
  }
  updateTimestamp(t) {
    this.timestamp = t;
  }
};
w0t(), I(), I(), ya(), rr();
function csw(e, t, n) {
  const i = new Yn(t.range.endLineNumber, t.range.endColumn),
    r = new Yn(e.range.startLineNumber, e.range.startColumn),
    s = _t.fromPositions(i, r),
    o = n.getValueInRange(s);
  return {
    range: new _t(t.range.startLineNumber, t.range.startColumn, e.range.endLineNumber, e.range.endColumn),
    text: t.text + o + e.text
  };
}
function lsw(e) {
  return [...e].sort((t, n) => {
    const i = new Yn(t.range.startLineNumber, t.range.startColumn),
      r = new Yn(n.range.startLineNumber, n.range.startColumn);
    return i.isBeforeOrEqual(r) ? 1 : -1;
  });
}
function x5a(e, t) {
  const n = lsw(e),
    i = n[0];
  return n.slice(1).reduce((r, s) => csw(r, s, t), i);
}
function usw(e) {
  const t = new Yn(e.range.startLineNumber, e.range.startColumn),
    n = e.text.trimEnd(),
    i = n.split(`
`);
  if (i.length === 1) return t.delta(0, n.length);
  {
    const r = i.length - 1,
      s = i[r].length + 1;
    return new Yn(t.lineNumber + r, s);
  }
}
function dsw(e, t) {
  return e.getDecorationRange(t.decorationId);
}
function hsw(e, t) {
  return e.map(n => t.getValueInRange(n));
}
function psw(e) {
  return e.text.split(`
`).length - 1 - (e.range.endLineNumber - e.range.startLineNumber);
}
function msw(e) {
  const t = e.event.changes.at(0);
  if (!t) return !1;
  const n = e.proposedSuggestion.diffText,
    i = {
      startColumn: e.proposedSuggestion.startingSuggestionRange.startColumn,
      startLineNumber: e.proposedSuggestion.startingSuggestionRange.startLineNumber,
      endColumn: t.range.startColumn,
      endLineNumber: t.range.startLineNumber
    },
    r = e.previousModelValue.getValueInRange(i);
  return !!(n.startsWith(r) && n.slice(r.length).startsWith(e.event.changes[0].text));
}
function AGm(e) {
  const t = e.at(0);
  return t ? e.length === 1 && t.text.startsWith(`
`) && t.text.split(`
`).length === 2 && t.text.trim().length === 0 && t.range.startLineNumber === t.range.endLineNumber && t.range.startColumn === t.range.endColumn : !1;
}
function gsw({
  event: e,
  model: t,
  proposedSuggestion: n,
  previousModelValue: i
}) {
  let r;
  if (AGm(e.changes)) return msw({
    event: e,
    model: t,
    proposedSuggestion: n,
    previousModelValue: i
  });
  if (e.changes.length !== 1 ? r = x5a(e.changes, i) : r = e.changes[0], r.range.endLineNumber - r.range.startLineNumber > 0 || psw(r) !== 0) return !1;
  const o = dsw(t, n);
  if (o === null) return !1;
  const a = o,
    c = {
      startColumn: a.startColumn,
      startLineNumber: a.startLineNumber,
      endColumn: r.range.startColumn,
      endLineNumber: r.range.startLineNumber
    },
    l = {
      startColumn: r.range.endColumn,
      startLineNumber: r.range.endLineNumber,
      endColumn: a.endColumn,
      endLineNumber: a.endLineNumber
    },
    u = hsw([r.range, c, l], i);
  if (u === void 0) return !1;
  const [h, p, g] = u,
    f = g.replace(/\n+$/, "");
  if (!r.text.startsWith(h)) return !1;
  const v = r.text,
    b = n.replaceText,
    y = p + v + f,
    w = fsw(v, b, p);
  if (w === !0) return !0;
  if (w === !1 || b === y) return !1;
  function E(D) {
    return "`/" + D.replaceAll(" ", "`/").replaceAll("	", ",/");
  }
  const x = TKo(E(p + f), E(b), {}),
    A = TKo(E(y), E(b), {});
  return vsw(x, A);
}
function fsw(e, t, n) {
  if (e === "()") {
    const i = t.indexOf(n + "(");
    return i !== -1 && t.indexOf(")", i + (n.length + 1)) !== -1 ? i === t.indexOf(n) : !1;
  }
  if (e === "{}") {
    const i = t.indexOf(n + "{");
    return i !== -1 && t.indexOf("}", i + (n.length + 1)) !== -1 ? i === t.indexOf(n) : !1;
  }
  if (e === "[]") {
    const i = t.indexOf(n + "[");
    return i !== -1 && t.indexOf("]", i + (n.length + 1)) !== -1 ? i === t.indexOf(n) : !1;
  }
  if (e === '""') {
    const i = t.indexOf(n + '"');
    return i !== -1 && t.indexOf('"', i + (n.length + 1)) !== -1 ? i === t.indexOf(n) : !1;
  }
  if (e === "''") {
    const i = t.indexOf(n + "'");
    return i !== -1 && t.indexOf("'", i + (n.length + 1)) !== -1 ? i === t.indexOf(n) : !1;
  }
}
function vsw(e, t) {
  if (e.length !== t.length) return bsw(e, t);
  for (let n = 0; n < e.length; n++) if (e[n].added) {
    if (!t[n].added || !e[n].value.includes(t[n].value)) return !1;
  } else if (e[n].removed) {
    if (!t[n].removed || e[n].value !== t[n].value) return !1;
  } else if (t[n].added || t[n].removed || !t[n].value.includes(e[n].value)) return !1;
  return !0;
}
function _sw(e, t) {
  return e.added === t.added && e.removed === t.removed && e.value === t.value;
}
function RGm(e) {
  return !e.added && !e.removed;
}
function bsw(e, t) {
  if (!(t.length < e.length)) return !1;
  for (let n = 0; n < e.length; n++) {
    if (n >= t.length) return !1;
    if (!_sw(e[n], t[n])) return !RGm(e[n]) || !RGm(t[n]) ? !1 : ysw(t[n].value, e.slice(n), t.slice(n + 1));
  }
  return !0;
}
function ysw(e, t, n) {
  let i = t.length;
  for (const [s, o] of t.entries()) {
    if (o.removed) return !1;
    if (!e.startsWith(o.value)) return !1;
    if (e = e.slice(o.value.length), e.length === 0) {
      i = s + 1;
      break;
    }
  }
  if (e.length !== 0) return !1;
  const r = t.slice(i);
  return n.length === r.length;
}
I();
var aDr = {
    current: !1
  },
  MGm = "cpp-suggestion-green-background";
OTe(), nZi(), Ih(), I(), we(), Mn(), nt(), OTe(), ga();