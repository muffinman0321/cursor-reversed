var isy = new Wzo({
    maxConcurrentUploads: 50,
    absoluteMaxNumberFiles: 1e5,
    maxFileRetries: 20,
    syncConcurrency: 20,
    autoIndexingMaxNumFiles: 1e4,
    indexingPeriodSeconds: 600,
    copyStatusCheckPeriodSeconds: 1,
    copyTimeoutSeconds: 3600,
    defaultTeamPathEncryptionKey: wTi,
    defaultUserPathEncryptionKey: wTi,
    maxBatchBytes: 2 * 1024 * 1024,
    maxBatchNumRequests: 1,
    maxSyncMerkleBatchSize: 1
  }),
  rsy = new s7t({
    indexingConfig: isy,
    http2Config: Hzo.UNSPECIFIED
  }),
  PHx = 2e4,
  ssy = 1500,
  MHx = 1e3,
  DHx = 6e4,
  Zpu = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h) {
      super(), this.instantiationService = t, this.storageService = e, this.cursorAuthenticationService = n, this.nativeHostService = i, this.metricsService = r, this.remoteAgentService = s, this.reactiveStorageService = o, this.workbenchEnvironmentService = a, this.scmService = l, this.workspaceContextService = c, this.privateInferenceEnablementService = u, this.experimentService = d, this.logService = h, this._onDidRefreshServerConfig = this._register(new Ze()), this.onDidRefreshServerConfig = this._onDidRefreshServerConfig.event, this.scmConnectAdRefreshDelayer = this._register(new OI(MHx)), this.periodicRefreshTimer = this._register(new ZE()), this.scmConnectAdProbeRequests = this._register(new DEt({
        cacheTtlMs: DHx,
        timeoutMs: ssy,
        maxEntries: 2
      })), this.canWeTrackTelem = !1, this.lastRefreshedServerConfig = new Date(0), [this.serverConfigStore, this.setServerConfigStore] = m0e(rsy), this.serverConfigClient = this.instantiationService.createInstance(gb, {
        service: Ayb
      }), this.backgroundComposerClient = this.instantiationService.createInstance(gb, {
        service: sQt
      }), this.dashboardClient = this.instantiationService.createInstance(gb, {
        service: Urn
      }), this.refreshServerConfigFromDisk(), jYy(this.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1), this.metricsService.setIsDevUser(this.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1), this.refreshPeriodicallyFromServer().catch(p => this.logService.error(p)), this._register(this.onDidRefreshServerConfig(async () => {
        const p = cYd(this.cachedServerConfig);
        p.equals(this.lastPersistedServerConfig) || (this.storageService.store(aIr, p.toJsonString(), -1, 1), this.lastPersistedServerConfig = p), this.setServerConfigStore(this.cachedServerConfig), this.cachedServerConfig.metricsConfig && this.metricsService.setMetricsConfig(this.cachedServerConfig.metricsConfig), this.metricsService.setIsDevUser(this.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1);
      })), this.scmConnectAdProbeAuthId = this.cursorAuthenticationService.getCurrentAuthId(), this.loginListener = p => {
        const f = this.cursorAuthenticationService.getCurrentAuthId();
        f !== this.scmConnectAdProbeAuthId && (this.scmConnectAdProbeAuthId = f, this.scmConnectAdProbeRequests.invalidateAll({
          abortInFlight: !0
        })), p && this.forceRefreshServerConfig().catch(g => this.logService.error(g));
      }, this.cursorAuthenticationService.addLoginChangedListener(this.loginListener), this._register(this.scmService.onDidAddRepository(() => {
        this.scheduleScmConnectAdRefresh();
      })), this._register(this.scmService.onDidUpdateRepository(() => {
        this.scheduleScmConnectAdRefresh();
      })), this._register(this.scmService.onDidRemoveRepository(() => {
        this.scheduleScmConnectAdRefresh();
      }));
    }
    resolveScmConnectAdRemote() {
      const t = JXl(this.scmService, this.workspaceContextService).preferred;
      if (t === void 0) return;
      const e = k8n(t.url),
        n = c5c(e),
        i = ToE(n);
      if (i !== void 0) return {
        remoteUrl: e,
        provider: n,
        gate: i
      };
    }
    resolveScmConnectAdTarget() {
      const t = this.resolveScmConnectAdRemote();
      if (t !== void 0 && this.experimentService.checkFeatureGate(t.gate, {
        disableExposureLog: !1
      })) return {
        remoteUrl: t.remoteUrl,
        provider: t.provider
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
        this.lastRefreshedServerConfig.getTime() + 300 * 1e3 < Date.now() && (this.lastRefreshedServerConfig = new Date(), this.forceRefreshServerConfig().catch(t => this.logService.error(t))), this.refreshPeriodicallyFromServerInternal();
      }, Math.min(30 * 1e3, 300 * 1e3 - (Date.now() - this.lastRefreshedServerConfig.getTime())));
    }
    setCachedServerConfig(t) {
      const e = this.cachedServerConfig,
        n = t ?? rsy;
      e.indexingConfig?.defaultUserPathEncryptionKey === wTi && n.indexingConfig && n.indexingConfig.defaultUserPathEncryptionKey !== wTi && this.logService.info("defaultUserPathEncryptionKey updated from placeholder key"), this.updateAgentUrlsFromServerConfig(n.agentUrlConfig), this.setServerConfigStore(new s7t({
        ...n,
        currentInAppAd: n.currentInAppAd,
        indexingConfig: n.indexingConfig ?? isy,
        chatConfig: new Gzo({
          ...n.chatConfig,
          maxRuleLength: n.chatConfig?.maxRuleLength ? n.chatConfig?.maxRuleLength : PHx
        })
      })), this._onDidRefreshServerConfig.fire();
    }
    updateAgentUrlsFromServerConfig(t) {
      if (!t) return;
      const e = t.agentnUrl,
        n = t.localLoopInferenceUrl,
        i = this.reactiveStorageService.applicationUserPersistentStorage.cursorCreds;
      if (i.credentialsDisplayName !== OO.PROD) return;
      const r = i.agentBackendUrlNonPrivacy.default,
        s = i.localLoopInferenceUrl ?? "",
        o = !!e && e !== r,
        a = n !== s;
      !o && !a || (this.logService.info("Agent URLs changed from server config, updating cursorCreds", {
        nonPrivacyChanged: o,
        newNonPrivacyUrl: e,
        currentNonPrivacyDefault: r,
        localLoopInferenceChanged: a,
        newLocalLoopInferenceUrl: n
      }), this.reactiveStorageService.setApplicationUserPersistentStorage("cursorCreds", l => ({
        ...l,
        agentBackendUrlNonPrivacy: o && e ? {
          ...l.agentBackendUrlNonPrivacy,
          default: e
        } : l.agentBackendUrlNonPrivacy,
        localLoopInferenceUrl: n
      })));
    }
    refreshServerConfigFromDisk() {
      try {
        const t = Xzo(this.storageService);
        t && this.setCachedServerConfig(t);
      } catch (t) {
        this.logService.error("Failed to refresh server config from disk:", t);
      }
    }
    async forceRefreshServerConfig(t) {
      if (!this.cursorAuthenticationService.isAuthenticated()) return;
      t?.skipCacheUpdate !== !0 && (this.lastRefreshedServerConfig = new Date());
      const e = await this.serverConfigClient.get(),
        n = t?.inAppAdTrigger ?? wyt.MOUNT,
        i = new AbortController(),
        r = setTimeout(() => i.abort(), 3e4),
        s = this.canWeTrackTelem;
      let o, a;
      try {
        const [d, h] = await Promise.all([this.nativeHostService.getOSStatistics(), this.nativeHostService.getOSProperties()]);
        o = {
          totalmem: d.totalmem,
          freemem: d.freemem,
          loadavg: d.loadavg
        }, a = {
          type: h.type,
          release: h.release,
          arch: h.arch,
          platform: h.platform,
          cpus: h.cpus.map(p => ({
            model: p.model,
            speed: p.speed
          }))
        };
      } catch (d) {
        this.logService.warn("Failed to get system info:", d);
      }
      const l = this.getRemoteAuthorityInfo(),
        c = this.getDevEnvironmentForRequest(),
        u = await this.getScmConnectAdContextForRequest(i.signal);
      try {
        const d = await e.getServerConfig({
            telemEnabled: s,
            osStats: o,
            osProperties: a,
            remoteAuthority: l,
            inAppAdTrigger: n,
            devEnvironment: c,
            clientSurface: this.workbenchEnvironmentService.isGlass === !0 ? Qtt.GLASS : Qtt.EDITOR,
            scmConnectAdContext: u
          }, {
            signal: i.signal,
            headers: bh(t?.requestId ?? xi())
          }),
          h = s7t.fromJson(d.toJson(), {
            ignoreUnknownFields: !0
          });
        return t?.skipCacheUpdate !== !0 && this.setCachedServerConfig(h), h.currentInAppAd;
      } catch (d) {
        if (this.logService.error("Failed to refresh server config from server:", d), t?.rethrow) throw d;
        return;
      } finally {
        clearTimeout(r);
      }
    }
    async resolveNewRepoFlowBackendProbe(t) {
      try {
        const n = await (await this.serverConfigClient.get()).resolveNewRepoFlowBackendProbe({
          method: t.method,
          repoName: t.repoName,
          repoUrl: t.repoUrl,
          previousRepoName: t.previousRepoName ?? ""
        });
        return n.payloadText === "" ? void 0 : n.payloadText;
      } catch (e) {
        this.logService.debug("Failed to resolve New Repository flow backend probe:", e);
        return;
      }
    }
    getRemoteAuthorityInfo() {
      const e = this.remoteAgentService.getConnection()?.remoteAuthority || "";
      if (!e) return new oIr({
        connectionType: Xtt.LOCAL
      });
      let n = Xtt.UNSPECIFIED;
      return e.startsWith("wsl+") || e.includes("@wsl+") ? n = Xtt.WSL : e.startsWith("ssh-remote+") || e.includes("@ssh-remote+") ? n = Xtt.SSH : (e.startsWith("dev-container+") || e.startsWith("attached-container+") || e.includes("@dev-container+")) && (e.includes("ssh-remote") ? n = Xtt.DEVCONTAINER_SSH : e.includes("wsl") ? n = Xtt.DEVCONTAINER_WSL : n = Xtt.DEVCONTAINER), new oIr({
        connectionType: n
      });
    }
    getDevEnvironmentForRequest() {
      const t = this.reactiveStorageService.applicationUserPersistentStorage.cliDetectionStatus;
      return NHx(t);
    }
    isScmConnectAdCheapProbeEnabled() {
      return this.experimentService.checkFeatureGate(u5c, {
        disableExposureLog: !0
      });
    }
    async getScmConnectAdConnectionState(t, e) {
      const n = EoE(t);
      if (n === void 0 || !dL(this.privateInferenceEnablementService, "scm-integration")) return "unknown";
      const i = n.gheApplication === void 0 ? "github" : "gitlab";
      try {
        return (await this.scmConnectAdProbeRequests.get(i, async s => (await (await this.dashboardClient.get()).getScmConnectionStatus(new Vqt({
          gheApplication: n.gheApplication
        }), {
          signal: s
        })).connected === !0, {
          signal: e?.signal
        })) ? "connected" : "not_connected";
      } catch {
        return "unknown";
      }
    }
    async getScmConnectAdContextForRequest(t) {
      if (this.workbenchEnvironmentService.isGlass === !0) return;
      const e = this.resolveScmConnectAdTarget();
      if (e === void 0) return;
      const n = this.isScmConnectAdCheapProbeEnabled() ? IoE(await this.getScmConnectAdConnectionState(e.remoteUrl, {
        signal: t
      })) : await this.getScmAccessState(e.remoteUrl, t);
      if (n !== void 0) return new qzo({
        provider: e.provider,
        remoteUrl: e.remoteUrl,
        connectionState: n
      });
    }
    async getScmAccessState(t, e) {
      const n = new AbortController(),
        i = () => n.abort();
      if (!e.aborted) {
        e.addEventListener("abort", i, {
          once: !0
        });
        try {
          const r = await this.backgroundComposerClient.get(),
            s = AbortSignal.any([e, n.signal]),
            o = await Xd(r.getGithubAccessTokenForRepos({
              mandatoryRepoUrls: [t],
              optionalRepoUrls: [],
              skipCache: !0
            }, {
              signal: s
            }), ssy, () => n.abort());
          return o === void 0 ? r7t.NOT_CONNECTED : o.hasAccess === !0 ? r7t.HAS_ACCESS : r7t.NOT_CONNECTED;
        } catch {
          return;
        } finally {
          e.removeEventListener("abort", i);
        }
      }
    }
  };
Zpu = Ae([F(0, _n), F(1, yi), F(2, ts), F(3, Ah), F(4, Mh), F(5, Fh), F(6, ia), F(7, cs), F(8, OC), F(9, kr), F(10, zT), F(11, Pr), F(12, Ni)], Zpu);
function NHx(t) {
  if (t) return new zzo({
    hasAlternativeCli: t.claudeStatus === "installed" || t.codexStatus === "installed",
    hasCursorAgentCli: t.agentStatus === "installed"
  });
}
Cn(Fy, Zpu, 1, 1), E(), Ve(), ur(), sa(), Xi(), bs(), au(), KVe();
var dtr = class extends at {
  constructor(t, e, n, i) {
    if (super(), this.experimentService = t, this.configurationService = e, this.logService = n, this.productService = i, !z1s(this.productService)) {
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
    const t = this.getReleaseTrackOverride();
    if (t == null) {
      this.clearManagedReleaseTrackOverrideIfAuthoritative();
      return;
    }
    if (typeof t != "string") {
      this.logService.warn(`[AiServerUpdateConfig] Invalid managed release track: ${String(t)}`);
      return;
    }
    const e = t.trim();
    if (e === "") {
      this.clearManagedReleaseTrackOverrideIfAuthoritative();
      return;
    }
    if (!Fct(e)) {
      this.logService.warn(`[AiServerUpdateConfig] Invalid managed release track: ${t}`);
      return;
    }
    this.updateManagedReleaseTrackOverride(e);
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
  updateManagedReleaseTrackOverride(t) {
    const e = this.configurationService.getValue(Uct);
    (Fct(e) ? e : void 0) !== t && this.configurationService.updateValue(Uct, t ?? "").catch(i => {
      this.logService.error("[AiServerUpdateConfig] Failed to update managed release track override:", i);
    });
  }
};
dtr.ID = "workbench.contrib.aiServerUpdateConfig", dtr = Ae([F(0, Pr), F(1, fi), F(2, Ni), F(3, _c)], dtr), Wo(dtr.ID, dtr, Ho.Eventually), E(), E(), ba(), lf(), ss(), ds(), By(), Xi(), au(), Hm(), zv(), wr(), Kae(), vs(), Rs(), g$(), S3v(), ur(), Ri(), Sgs(), ym(), sPn(), Xps(), Yy(), n4e(), gL(), jc(), Ss(), Gs(), bs(), aN(), ao(), Ht(class extends ln {
  constructor() {
    super({
      id: "cursor.doupdate",
      title: {
        value: "Attempt Update",
        original: "Attempt Update"
      },
      f1: !0
    });
  }
  run(e, n = "command_palette", ...i) {
    const r = e.get(pL),
      s = e.get(sr);
    r.state.type === "idle" ? s.executeCommand("update.checkForUpdate") : r.state.type === "available for download" ? s.executeCommand("update.downloadUpdate") : r.state.type === "downloaded" ? s.executeCommand("update.installUpdate") : r.state.type === "ready" ? s.executeCommand("update.restartToUpdate", n) : e.get(Ni).info("attemptUpdate: update already in progress");
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: "cursor.useLocalhostUpdateServer",
      title: {
        value: "Developer: Use Localhost Update Server",
        original: "Developer: Use Localhost Update Server"
      },
      f1: !0
    });
  }
  async run(e) {
    const n = e.get(Pr),
      i = e.get(pL),
      r = e.get($r);
    if (!n.checkFeatureGate("update_use_localhost", {
      disableExposureLog: !1
    })) {
      r.error("Cannot use localhost update server: the update_use_localhost feature flag is not enabled.");
      return;
    }
    try {
      await i._setUpdateBaseUrl("http://localhost:1234"), r.info("Update server switched to localhost:1234. Checking for updates..."), await i.checkForUpdates(!0);
    } catch (s) {
      r.error("Failed to switch update server: " + String(s));
    }
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: "cursor.checkonupdate",
      title: {
        value: "Check for Update",
        original: "Check for Update"
      },
      f1: !1
    });
  }
  async run(e, n, ...i) {
    if (w$e.parentWindowId !== void 0) return;
    const r = e.get(_c),
      s = e.get(pL),
      o = e.get(sr),
      a = e.get(Pr),
      l = e.get($Pi),
      c = e.get(fi),
      u = e.get(Zr),
      d = La && c.getValue("update.enableWindowsBackgroundUpdates") && r.target !== "user",
      h = s9w(c) === "silentlyApplyOnQuit",
      p = () => {
        const S = Date.now();
        return {
          eventRecordedAtUnixMs: S,
          recordedTimestamp: new Date(S).toISOString()
        };
      };
    if (!(s.state.type === "ready" && !d || s.state.type === "downloaded" && d)) {
      l.showing.value && (l.setShowing(!1), l.setVersion(void 0)), l.setForceUpdate(!1);
      return;
    }
    const g = s.state.update?.productVersion,
      _ = g || "unknown";
    if (l.lastUpdateHiddenVersion.get() !== r.version && (l.lastUpdateHiddenTimeInUnixSeconds.set(0, void 0), l.clearSnooze(), l.lastPromptTime.set(0, void 0), l.cleanupOldVersionEntries(r.version), l.lastUpdateHiddenVersion.set(r.version, void 0)), l.setForceUpdate(!1), h && !d) {
      o.executeCommand("update.installUpdate");
      return;
    }
    const b = a.getDynamicConfig("update_prompt_config", {
      disableExposureLog: !1
    });
    if (!l.shouldShowPrompt(b, _)) return;
    const y = l.showing.value;
    if (l.setVersion(g), l.setShowing(!0), !y) {
      l.recordPromptShown(_);
      const {
        mode: S,
        source: k
      } = y3v(c);
      u.trackEvent("cursor.update.promptShown", {
        surface: "sidebar",
        updateState: s.state.type,
        updateVersion: s.state.update?.version,
        targetVersion: _,
        currentVersion: r.version,
        isForceUpdate: !1,
        isBackgroundUpdate: h,
        updateMode: S,
        updateModeSource: k,
        ...p()
      });
    }
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: "cursor.publicLogCapture",
      title: {
        value: "Send Event",
        original: "Send Event"
      },
      f1: !1
    });
  }
  async run(e, n) {
    e.get(Ov).publicLogCapture(n);
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: "cursor.mentionLinkToolbar",
      title: {
        value: "Mention Link Toolbar",
        original: "Mention Link Toolbar"
      },
      f1: !1
    });
  }
  async run(e, n, ...i) {
    await e.get(Y_).showMentionLinkToolbar(n);
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: c4o,
      title: {
        value: "Show Usage Pricing Modal",
        original: "Show Usage Pricing Modal"
      },
      f1: !0
    });
  }
  async run(e, ...n) {
    e.get(Y_).showUsageBasedPricingModal("justshow");
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: XFo,
      title: {
        value: "Show Subscription Tiers Modal",
        original: "Show Subscription Tiers Modal"
      },
      f1: !0
    });
  }
  async run(e, ...n) {
    e.get(Y_).showSubscriptionTiersModal();
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: N1l,
      title: {
        value: "Configure Local Agent",
        original: "Configure Local Agent"
      }
    });
  }
  async run(e, ...n) {
    if (!Rl.localMode) return;
    e.get(Y_).showLocalAgentConfigurationModal();
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: L1l,
      title: {
        value: "Open Local Agent Logs",
        original: "Open Local Agent Logs"
      },
      f1: !1
    });
  }
  async run(e, ...n) {
    if (!Rl.localMode) return;
    const i = e.get(gA),
      r = e.get(KT),
      o = e.get(cs).isGlass ? e.get(kr).getWorkspace().id : void 0;
    eu0(i, r, o);
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: eEd,
      title: {
        value: "Open Account Settings",
        original: "Open Account Settings"
      },
      f1: !1
    });
  }
  async run(e, ...n) {
    e.get(ts).settings();
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: "cursor.removevim",
      title: {
        value: "Cursor Vim: Remove Vim Mode",
        original: "Cursor Vim: Remove Vim Mode"
      },
      f1: !0
    });
  }
  async run(e, n, ...i) {
    const r = e.get(hL),
      s = e.get(Ah),
      o = await r.getInstalled();
    for (const a of o) a.identifier.id === "vscodevim.vim" && r.uninstall(a);
    s.reload(void 0);
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: YTd,
      title: {
        value: "Submit Fix",
        original: "Submit Fix"
      },
      f1: !1
    });
  }
  async run(e, ...n) {
    const i = e.get(sr),
      r = e.get(aU),
      s = e.get(Xu),
      [o, a] = n,
      l = s.getActiveCodeEditor(),
      c = l?.getModel();
    if (l === null || c?.uri.toString() !== o.toString() || !c) return;
    const u = Math.max(1, a.startLineNumber - 2),
      d = Math.min(c.getLineCount(), a.endLineNumber + 4);
    await l.setSelection({
      startLineNumber: u,
      startColumn: a.startColumn,
      endLineNumber: d,
      endColumn: a.endColumn
    }), await i.executeCommand(gtt);
    const h = r.getPromptBars().at(-1),
      p = "Please fix";
    h?.data.delegate.setText(p, p);
    let f = 0;
    do await new Promise(g => setTimeout(g, 150)), f++; while ((h?.data.delegate.numSubmitListeners() === 0 || h?.data.delegate.getText()?.trim() !== p) && f < 3);
    h?.data.delegate.submit();
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: "cursor.generateGitCommitMessage",
      title: {
        value: "Generate Commit Message",
        original: "Generate Commit Message"
      },
      f1: !0,
      icon: yt.sparkle
    });
  }
  async run(e, n, i) {
    const r = e.get(Ql),
      s = e.get(OC),
      o = e.get($r);
    try {
      const a = n ? Array.from(s.repositories).find(g => g.provider.rootUri?.toString() === n?.toString()) : Array.from(s.repositories)[0];
      if (!a) throw new Error("No repository found");
      if (n === void 0 && (n = a.provider.rootUri, !n)) throw new Error("No rootUri found");
      if (i === void 0) {
        i = [];
        for (const g of a.provider.groups) i.push({
          resourceGroupId: g.id,
          resources: [...g.resources.map(_ => _.sourceUri)]
        });
      }
      let l = i.filter(g => g.resourceGroupId === "index").flatMap(g => g.resources);
      l.length === 0 && (l = i.filter(g => g.resourceGroupId === "workingTree").flatMap(g => g.resources));
      const u = await e.get(vX).provider?.runCommand(Dns.GetCurrentIndexAndRecentCommits, {
        rawUris: l.map(g => g.toString()),
        rootPath: n.path
      });
      if (!u) throw new Error("No contents found");
      const {
        diffs: d,
        previousCommitMessages: h
      } = u;
      if (d.length === 0) throw new Error("No diffs found");
      const p = await r.getExplicitContext(),
        f = await r.generateCommitMessage({
          diffs: d,
          previousCommitMessages: h,
          explicitContext: p
        });
      a.input.setValue(f, !1);
    } catch (a) {
      const l = a instanceof Error ? a.message : String(a);
      o.error(`Failed to generate commit message: ${l}`);
    }
  }
}), E(), Ve(), qn(), kt(), E(), ut(), ut(), ut(), _i(), nx(), W1();
var LHx = Ct('<div class="flex flex-col gap-2 mr-3 mt-1"><div class=bg-composer-view-zone-container><div class="flex justify-between gap-3 items-center"><div class="text-[12px] font-bold text-foreground">Background Agent Configuration</div><div class="flex gap-1.5 items-center"></div></div><div class=text-pretty>This is the on-disk configuration for your background agents. For more information, see our <span class=underline>our docs</span>.');
function OHx(t, e, n, i) {
  return mC(() => Ie(Bt, {
    when: i,
    get children() {
      return Ie(FHx, {});
    }
  }), t, e);
}
function FHx() {
  const t = as();
  return (() => {
    var e = LHx(),
      n = e.firstChild,
      i = n.firstChild,
      r = i.firstChild,
      s = r.nextSibling,
      o = i.nextSibling,
      a = o.firstChild,
      l = a.nextSibling;
    return e.style.setProperty("padding", "0px"), e.style.setProperty("margin", "0px"), e.style.setProperty("padding-right", "20px"), je(s, Ie(dl, {
      onClick: () => {
        t.backgroundComposerService.openBackgroundComposerSettings();
      },
      children: "Open settings"
    })), o.style.setProperty("font-size", "12px"), l.addEventListener("click", c => {
      c.preventDefault(), c.stopPropagation(), t.openerService.open("https://cursor.com/docs/cloud-agents", {
        openExternal: !0
      });
    }), l.style.setProperty("cursor", "pointer"), e;
  })();
}
E(), ut(), ut(), ut(), _i(), nx(), W1();
var BHx = Ct(`<div class="flex flex-col gap-2 mr-3 mt-1"><div class=bg-composer-view-zone-container><div class="flex justify-between gap-3 items-center"><div class="text-[12px] font-bold text-foreground">Development Dockerfile </div><div class="flex gap-1.5 items-center"></div></div><div>Use this Dockerfile to set up the <i>development environment</i>. Make sure to install tools that a developer needs, not just what's needed in production. Also, do <b>not</b> copy in your code into the container \u2014 we will clone from GitHub after building the Dockerfile.`);
function UHx(t, e, n, i) {
  return mC(() => Ie(Bt, {
    when: i,
    children: r => Ie(jHx, {
      get model() {
        return r();
      }
    })
  }), t, e);
}
function jHx(t) {
  const e = as();
  return (() => {
    var n = BHx(),
      i = n.firstChild,
      r = i.firstChild,
      s = r.firstChild,
      o = s.nextSibling,
      a = r.nextSibling;
    return n.style.setProperty("padding", "0px"), n.style.setProperty("margin", "0px"), je(o, Ie(dl, {
      onClick: () => {
        e.backgroundComposerService.openBackgroundComposerSettings();
      },
      variant: "secondary",
      children: "Open settings"
    }), null), je(o, Ie(dl, {
      onClick: () => {
        e.composerService.checkDockerfile(t.model.uri);
      },
      children: "Verify Dockerfile in Chat"
    }), null), a.style.setProperty("font-size", "12px"), n;
  })();
}
E(), ut(), ut(), _i(), nx();
var $Hx = Ct(`<div class="flex flex-col gap-2 mr-3 mt-1"><div class=bg-composer-view-zone-container><div class="flex justify-between gap-3 items-center"><div class="text-[12px] font-bold text-foreground">Cursor Permissions Configuration</div></div><div class=text-pretty>This file configures Cursor's Auto run mode approvals and block rules.`);
function HHx(t, e, n, i) {
  return mC(() => Ie(Bt, {
    when: i,
    get children() {
      return Ie(WHx, {});
    }
  }), t, e);
}
function WHx() {
  return (() => {
    var t = $Hx(),
      e = t.firstChild,
      n = e.firstChild,
      i = n.nextSibling;
    return t.style.setProperty("padding", "0px"), t.style.setProperty("margin", "0px"), t.style.setProperty("padding-right", "20px"), i.style.setProperty("font-size", "12px"), t;
  })();
}
E(), ut(), ut(), _i(), ba(), nx();
var GHx = Ct('<div class="flex flex-col gap-2 mr-3 mt-1"><div class=bg-composer-view-zone-container><div class="flex justify-between gap-3 items-center"><div class="text-[12px] font-bold text-foreground">Cursor Worktrees Configuration</div></div><div class=text-pretty>This is the configuration for your Cursor-created worktrees. For more information, see <span class=underline>our docs</span>.');
function qHx(t, e, n, i) {
  return mC(() => Ie(Bt, {
    when: i,
    get children() {
      return Ie(zHx, {});
    }
  }), t, e);
}
function zHx() {
  const t = as();
  return (() => {
    var e = GHx(),
      n = e.firstChild,
      i = n.firstChild,
      r = i.nextSibling,
      s = r.firstChild,
      o = s.nextSibling;
    return e.style.setProperty("padding", "0px"), e.style.setProperty("margin", "0px"), e.style.setProperty("padding-right", "20px"), r.style.setProperty("font-size", "12px"), o.addEventListener("click", a => {
      a.preventDefault(), a.stopPropagation(), t.openerService.open(wTd, {
        openExternal: !0
      });
    }), o.style.setProperty("cursor", "pointer"), e;
  })();
}
wr(), Fd(), E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), Fm(), vs(), na(), nx(), jE_();
var VHx = Ct('<div class=mdc-view-zone__input-group><input type=text value="This rule needs to be mentioned to be included"class=mdc-view-zone__input>'),
  KHx = Ct('<div class=mdc-view-zone__input-group><input type=text value="This rule attached to every chat and command+k request"class=mdc-view-zone__input>'),
  YHx = Ct("<div class=mdc-view-zone><div class=mdc-view-zone__content><div class=mdc-view-zone__horizontal-group><div class=mdc-view-zone__dropdown-container></div><div class=mdc-view-zone__secondary-input>"),
  osy = Ct("<div class=mdc-view-zone__label>"),
  asy = Ct('<span class="mdc-view-zone__info-icon codicon codicon-info">'),
  lsy = Ct("<div class=mdc-view-zone__input-header>"),
  XHx = Ct("<div class=mdc-view-zone__input-group><input type=text class=mdc-view-zone__input>"),
  QHx = Ct("<div class=mdc-view-zone__glob-container><div class=mdc-view-zone__glob-input-wrapper><input type=text class=mdc-view-zone__glob-input>"),
  ZHx = Ct('<span class="mdc-view-zone__pill-text mdc-view-zone__pill-text--invalid">'),
  JHx = Ct("<div class=mdc-view-zone__pill><div>"),
  eWx = Ct("<span class=mdc-view-zone__pill-text>"),
  tWx = Ct("<div class=mdc-custom-dropdown__menu>"),
  nWx = Ct("<div class=mdc-custom-dropdown><button class=mdc-custom-dropdown__trigger type=button><span class=mdc-custom-dropdown__trigger-text></span><span>"),
  iWx = Ct("<div class=mdc-custom-dropdown__option-description>"),
  rWx = Ct("<button type=button><div class=mdc-custom-dropdown__option-content><div class=mdc-custom-dropdown__option-header><span class=mdc-custom-dropdown__option-label>"),
  htr = ys({
    type: "manual",
    description: "",
    globs: "",
    alwaysApply: !1
  }),
  sWx = ys(null, (t, e, n) => {
    const i = t(htr);
    Object.entries(n).every(([r, s]) => Object.is(i[r], s)) || e(htr, {
      ...i,
      ...n
    });
  });
function oWx(t, e, n, i) {
  return mC(() => Ie(Bt, {
    when: i,
    children: r => Ie(aWx, {
      get model() {
        return r();
      }
    })
  }), t, e);
}