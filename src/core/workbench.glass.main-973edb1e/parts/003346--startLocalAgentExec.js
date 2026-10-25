async $startLocalAgentExec(t, e, n, i) {
    const r = this._localAgentControlledExecManagers.get(t);
    if (r === void 0) throw new Error(`No controlled exec manager for local agent run ${t}`);
    const s = Qde.fromBinary(n.buffer),
      o = this._dedicatedLocalRunMetadata.get(t),
      a = o === void 0 ? Yp() : Yp().with(mIt, o),
      l = i.onCancellationRequested(() => {
        r.handleControlMessage(new hvn({
          message: {
            case: "abort",
            value: new CGo({
              id: s.id
            })
          }
        }));
      });
    try {
      for await (const c of r.handle(a, s)) {
        const u = c instanceof m6e ? "M" : c instanceof Eve ? "C" : void 0;
        if (u === void 0) throw new Error("Unexpected controlled exec response type");
        const d = c.toBinary(),
          h = new Uint8Array(d.length + 1);
        h[0] = u.charCodeAt(0), h.set(d, 1), await this._proxy.$pushLocalAgentExecStreamChunk(t, e, Ar.wrap(h));
      }
      await this._proxy.$endLocalAgentExecStream(t, e);
    } catch (c) {
      await this._proxy.$endLocalAgentExecStreamError(t, e, c instanceof Error ? c.message : String(c));
    } finally {
      l.dispose();
    }
  }
  $cancelLocalAgentExec(t, e) {}
  async $getAgentExecPermissions(t) {
    const e = this._agentExecHandlers.get(t);
    if (!e) throw new Error(`No permissions handler found for session id ${t}`);
    return e.getPermissions();
  }
  async $spawnAgentExec(t, e) {
    return this._proxy.$spawnAgentExec(t, e);
  }
  async $executeHookForStep(t, e) {
    if (!Object.values(qd).includes(t)) {
      this.logService.error(`Invalid hook step: ${t}`);
      return;
    }
    const n = t,
      i = e;
    return this.cursorHooksService.executeHookForStep(n, i);
  }
  async $getConfiguredHooks(t) {
    const e = this._reconstructContext(t, "MainThreadCursor.$getConfiguredHooks");
    if (e) {
      var n = [];
      try {
        const s = q1b(n, Oy(e));
        return this.cursorHooksService.getAllConfiguredHooks();
      } catch (s) {
        var i = s,
          r = !0;
      } finally {
        z1b(n, i, r);
      }
    }
    return this.cursorHooksService.getAllConfiguredHooks();
  }
  async $getEnabledMcpServerIds() {
    return this.mcpService.allServers().filter(e => this.mcpService.isServerEnabled(e)).map(e => e.identifier);
  }
  async $getEnabledMcpTools(t) {
    return this._tracedAsyncIpc("main_thread.get_enabled_tools", () => this._doGetEnabledMcpTools(), {
      serializableContext: t
    });
  }
  async $getMcpToolEnablementPolicy() {
    const t = [],
      e = {},
      n = {},
      i = {};
    for (const r of this.mcpService.allServers()) {
      if (!this.mcpService.isServerEnabled(r)) continue;
      t.push(r.identifier);
      const s = this.mcpService.getEffectiveEnabledTools(r);
      Array.isArray(s) && (e[r.identifier] = [...s]);
      const o = this.mcpService.getAdminToolPolicy(r);
      o !== void 0 && (n[r.identifier] = H$E(o)), i[r.identifier] = this.mcpService.getUserToolGroupPolicy(r);
    }
    return {
      enabledServerIds: t,
      toolAllowlistByServer: e,
      userDisabledToolKeys: [...(this.reactiveStorageService.applicationUserPersistentStorage.mcpDisabledTools ?? [])],
      adminToolPolicyByServer: n,
      userToolGroupPolicyByServer: i
    };
  }
  async _doGetEnabledMcpTools() {
    const t = {};
    let e = this.mcpService.allServers(),
      n = this.mcpService.toolsCache(),
      i = !1;
    for (const r of e) {
      if (!this.mcpService.isServerEnabled(r) || this.mcpService.statusCache()[r.identifier]?.type !== "connected") continue;
      if (n[r.identifier] === void 0) {
        i = !0;
        continue;
      }
    }
    for (const r of e) {
      if (!this.mcpService.isServerEnabled(r)) continue;
      const s = n[r.identifier];
      if (!s) continue;
      const o = [];
      for (const a of s) this.mcpService.isToolDisabled(r, a.name) || o.push(a.name);
      t[r.identifier] = o;
    }
    return t;
  }
  $logMcpAllowlist(t) {
    this.mcpService.mcpAllowlistLogger.info(t);
  }
  async $cursorMcpSharedOAuthGet(t, e) {
    return tsn(t), this.mcpService.dashboardMcpSharedOAuthGet(e);
  }
  async $cursorMcpOAuthStoreCall(t, e) {
    return tsn(t), this.workbenchMcpOAuthStoreService.call(e);
  }
  async $cursorMcpSharedOAuthStore(t, e) {
    return tsn(t), this.mcpService.dashboardMcpSharedOAuthStore(e);
  }
  async $cursorMcpSharedOAuthDelete(t, e) {
    tsn(t), await this.mcpService.dashboardMcpSharedOAuthDelete(e);
  }
  async $cursorMcpSharedOAuthNotifyStateChanged(t, e) {
    tsn(t), await this.mcpService.dashboardMcpSharedOAuthNotifyStateChanged(e);
  }
  async $cursorMcpSharedOAuthRefreshLockBegin(t, e) {
    return tsn(t), this.mcpService.dashboardMcpOAuthRefreshLockBegin(e);
  }
  async $cursorMcpSharedOAuthRefreshLockRelease(t, e) {
    tsn(t), await this.mcpService.dashboardMcpOAuthRefreshLockRelease(e);
  }
  async $registerMCPServer(t, e) {
    const n = t.name;
    let i;
    if ("url" in t.server) i = {
      url: t.server.url
    };else if ("command" in t.server && "args" in t.server && "env" in t.server) i = {
      command: t.server.command,
      args: t.server.args,
      env: t.server.env
    };else throw new Error(`Invalid MCP server config: expected either {name, server: {url}} or {name, server: {command, args, env}}, got ${JSON.stringify(t)}`);
    return this.mcpService.registerMCPServer(n, i, e);
  }
  async $unregisterMCPServer(t, e) {
    return this.mcpService.unregisterMCPServer(t, e);
  }
  async $addExtensionPlugin(t) {
    return this.pluginsProviderService.addExtensionPlugin(t);
  }
  async $removeExtensionPlugin(t) {
    return this.pluginsProviderService.removeExtensionPlugin(t);
  }
  async $updateUploadProgress(t, e, n = !1) {}
  async $getCursorAuthToken() {
    return await this.cursorAuthenticationService.getAccessToken();
  }
  async $getAuthId() {
    const t = await this.cursorAuthenticationService.getAccessToken();
    return t ? this.cursorAuthenticationService.getAuthIdFromToken(t) : void 0;
  }
  async $getUserId() {
    return this.cursorAuthenticationService.getNumericUserId();
  }
  async $getTeamId() {
    return this.cursorAuthenticationService.getTeamId();
  }
  async $getTraceSampleRate() {
    return this.traceSpanService.getSampleRate();
  }
  async $recordLiveRequestTraceSpans(t) {
    this.traceSpanService.recordForwardedSpans(t);
  }
  async $getCursorCreds() {
    let t = this.cursorCredsService.getCredentials();
    return this._testBackendUrlOverride && (t = {
      ...t,
      backendUrl: this._testBackendUrlOverride
    }), t;
  }
  async $getRepoInfo() {
    if (!this.repositoryService.isIndexedRepository()) return;
    const t = this.repositoryService.indexingProvider;
    if (t?.getRepoInfo) return t.getRepoInfo();
  }
  async $getPathEncryptionKey() {
    if (!this.repositoryService.isIndexedRepository()) return;
    const t = this.repositoryService.indexingProvider;
    if (t?.getPathEncryptionKey) return t.getPathEncryptionKey();
  }
  async $getTeamAdminSettings() {
    return await (await this.cursorAuthenticationService.dashboardClient()).getTeamAdminSettingsOrEmptyIfNotInTeam(new FZr({}));
  }
  async $getTeamRepos() {
    return await (await this.cursorAuthenticationService.dashboardClient()).getTeamReposOrEmptyIfNotInTeam(new OZr({}));
  }
  async $getEffectiveUserPlugins(t) {
    return this.backendEffectiveUserPluginsService.getEffectiveUserPlugins(t);
  }
  _invalidateManagedSkillsCache() {
    this._managedSkillsReplicaCache = void 0, this._managedSkillsInFlight = void 0;
  }
  async $getManagedSkills() {
    const t = this._managedSkillsReplicaCache;
    if (t && t.expiresAt > Date.now()) return t.value;
    const e = this._managedSkillsInFlight;
    if (e) return e;
    const i = (async () => (await this.cursorAuthenticationService.dashboardClient()).getManagedSkills(new RJr({})))().then(r => (this._managedSkillsInFlight === i && (this._managedSkillsReplicaCache = {
      value: r,
      expiresAt: Date.now() + PKs.MANAGED_SKILLS_CACHE_TTL_MS
    }), r)).finally(() => {
      this._managedSkillsInFlight === i && (this._managedSkillsInFlight = void 0);
    });
    return this._managedSkillsInFlight = i, i;
  }
  async $resolveProjectPlugins(t) {
    if (!this.cursorAuthenticationService.isAuthenticated()) return new IJr({});
    try {
      return await (await this.cursorAuthenticationService.dashboardClient()).resolvePluginsByRef(new Fza({
        refs: t.map(i => new Oza({
          name: i.name,
          marketplaceName: i.marketplaceName
        }))
      }));
    } catch {
      return new IJr({});
    }
  }
  async $shareCanvasArtifact(t) {
    if (Rl.localMode) throw this.logService.warn("[MainThreadCursor] Blocked canvas share artifact upload in local mode"), new Error("Canvas sharing is not available in local mode.");
    if (this.cursorAuthenticationService.granularPrivacyModeRawEnum() === uu.NO_STORAGE) throw this.logService.warn("[MainThreadCursor] Blocked canvas share artifact upload in NO_STORAGE privacy mode"), new Error("Canvas sharing requires data storage.");
    const e = (() => {
        switch (t.visibility) {
          case "team":
            return cIn.TEAM;
          default:
            return t.visibility;
        }
      })(),
      n = await this.cursorAuthenticationService.dashboardClient(),
      i = new TextEncoder().encode(JSON.stringify(t.dataJson)),
      r = new Uint8Array(P3(t.appJs).buffer),
      s = await this._computeCanvasKey(t.canvasPath);
    if (s === void 0) throw this.logService.warn("[MainThreadCursor] Blocked canvas share because canvas_key could not be computed"), new Error("Canvas sharing is unavailable until authentication is ready.");
    return {
      shareUrl: (await n.shareCanvas(new nza({
        title: t.title,
        visibility: e,
        appJs: r,
        dataJson: i,
        canvasKey: s
      }))).shareUrl
    };
  }
  async _computeCanvasKey(t) {
    try {
      const e = await this.cursorAuthenticationService.getAccessToken();
      if (e === void 0) {
        this.logService.warn("[MainThreadCursor] No access token available; blocking canvas share because canvas_key could not be computed");
        return;
      }
      const n = this.cursorAuthenticationService.getAuthIdFromToken(e);
      if (n === void 0) {
        this.logService.warn("[MainThreadCursor] Could not derive authId; blocking canvas share because canvas_key could not be computed");
        return;
      }
      const i = Qmh(this.storageService);
      return await Xmh({
        authId: n,
        canvasPath: t,
        localSalt: i
      });
    } catch (e) {
      const n = e instanceof Error ? e.name : typeof e;
      this.logService.warn(`[MainThreadCursor] Failed to compute canvas_key (${n}); blocking canvas share`);
      return;
    }
  }
  async $getPrivacyMode() {
    return Promise.resolve(this.cursorAuthenticationService.privacyMode());
  }
  async $getPrivacyModeEnum() {
    return Promise.resolve(this.cursorAuthenticationService.granularPrivacyModeRawEnum());
  }
  async $getCommitAttributionEnabled() {
    return !this.adminSettingsService.isAttributionDisabledByAdmin() && (Lh(this.storageService, "attributeCommitsToAgent") ?? !1);
  }
  async $getUseLegacyTerminalTool() {
    return this.reactiveStorageService.applicationUserPersistentStorage.composerState.useLegacyTerminalTool ?? !1;
  }
  async $getEligibleForSnippetLearning() {
    return Promise.resolve(this.cursorAuthenticationService.eligibleForSnippetLearning());
  }
  async $isFileSyncClientEnabled() {
    return this.reactiveStorageService.applicationUserPersistentStorage.isFileSyncClientEnabled;
  }
  async $cppEnabled() {
    return this.reactiveStorageService.applicationUserPersistentStorage.cppEnabled;
  }
  async $cppConfig() {
    return this.reactiveStorageService.applicationUserPersistentStorage.cppConfig;
  }
  async $membershipType() {
    return this.reactiveStorageService.applicationUserPersistentStorage.membershipType;
  }
  async $getIsAnysphereUser() {
    return this.reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds?.includes(1) ?? !1;
  }
  async $preferredEmbeddingModel() {
    return this.repositoryService.indexingData.get().preferredEmbeddingModel === M6.UNSPECIFIED && this.reactiveStorageService.applicationUserPersistentStorage.preferredEmbeddingModel !== M6.UNSPECIFIED && (this.repositoryService.indexingData.set({
      preferredEmbeddingModel: this.reactiveStorageService.applicationUserPersistentStorage.preferredEmbeddingModel
    }, void 0), this.reactiveStorageService.setApplicationUserPersistentStorage("preferredEmbeddingModel", M6.UNSPECIFIED)), this.repositoryService.indexingData.get().preferredEmbeddingModel;
  }
  $publicLogCapture(t) {
    this.telemetryService.publicLogCapture(t);
  }
  async $shouldBlockUriFromReading(t) {
    return this.cursorIgnoreService.shouldBlockUriFromReading(t);
  }
  async $shouldIgnoreUri(t, e) {
    if (t instanceof st || (t = st.from(t)), !(t instanceof st)) throw new Error(`Failed to parse URI: ${t}`);
    return e?.skipRealpath ? IUc(this.cursorIgnoreService.shouldIgnoreUriSync(t)) : IUc(await this.cursorIgnoreService.shouldIgnoreUri(t));
  }
  async $shouldIgnoreUris(t, e) {
    return Promise.all(t.map(async n => {
      const i = n instanceof st ? n : st.from(n),
        r = e?.skipRealpath ? this.cursorIgnoreService.shouldIgnoreUriSync(i) : await this.cursorIgnoreService.shouldIgnoreUri(i);
      return IUc(r) ?? null;
    }));
  }
  async $adminBlocklistPath() {
    return (await this.cursorAuthenticationService.adminBlocklistPath()).fsPath;
  }
  async $adminUnifiedJsonBlocklistPath() {
    return (await this.cursorAuthenticationService.adminUnifiedJsonBlocklistPath()).fsPath;
  }
  async $sendEnvelope(t, e) {
    await this.tracingService.sendEnvelope(t, VAo(typeof e == "string" ? e : e.buffer));
  }
  async $sendScopeUpdate(t, e) {
    await this.tracingService.sendScopeUpdate(t, e);
  }
  async $getMachineId() {
    return this.abuseService.getMachineId();
  }
  async $getMacMachineId() {
    return this.abuseService.getMacMachineId();
  }
  async $waitForTeamPrivacyModeFetched() {
    return this.cursorAuthenticationService.waitForTeamPrivacyModeFetched();
  }
  async $registerMcpProvider(t, e, n, i) {
    const r = {
      id: t,
      name: i,
      featureGateName: e,
      instructions: n,
      listOfferings: async () => this._proxy.$mcpListOfferings(t),
      callTool: async (s, o, a) => this._proxy.$mcpCallTool(t, s, o, a),
      onTurnEnded: s => this._proxy.$mcpTurnEnded(t, s)
    };
    this._ownedMcpProviders.set(t, this.mcpProviderService.registerMcpProvider(r)), this._proxy.$registerMcpProvider({
      id: t,
      name: i,
      featureGateName: e,
      instructions: n
    });
  }
  async $getAllMcpProviderDefinitions() {
    return this.mcpProviderService.getAllProviders().map(t => ({
      id: t.id,
      name: t.name,
      featureGateName: t.featureGateName,
      instructions: t.instructions
    }));
  }
  async $mcpProviderListOfferings(t) {
    return this.mcpProviderService.getMcpProvider(t)?.listOfferings();
  }
  async $mcpProviderCallTool(t, e, n, i) {
    return this.mcpProviderService.getMcpProvider(t)?.callTool(e, n, i);
  }
  async $unregisterMcpProvider(t) {
    this._ownedMcpProviders.deleteAndDispose(t), this._proxy.$onDidUnregisterMcpProvider(t);
  }
  $onProcessSpawned(t) {
    Ut.vscode?.ipcRenderer && Ut.vscode.ipcRenderer.send("vscode:extensionProcessSpawned", {
      spawnedPid: t.spawnedPid,
      extHostPid: t.extHostPid,
      stackTrace: t.stackTrace
    });
  }
  $updateUnresponsiveExtHostDiagnostics(t) {
    this._isUnresponsiveExtHostEnhancedDiagnosticsEnabled() && M$E(t);
  }
  async $getExtHostEventLoopLagSummaryConfig() {
    const t = this.serverConfigService.cachedServerConfig?.interactionConfig?.extHostLagSummaryIntervalSec;
    return t === void 0 ? {
      intervalMs: CCE
    } : {
      intervalMs: Math.max(0, t) * 1e3
    };
  }
  $reportExtHostEventLoopLagSummary(t) {
    this.analyticsService.trackEvent("client.exthost_event_loop_lag_summary", {
      extensionHostKind: XI(this._rpcProtocol.extensionHostKind),
      extensionHostRole: this._rpcProtocol.extensionHostRole !== void 0 ? J6(this._rpcProtocol.extensionHostRole) : void 0,
      maxMs: t.maxMs,
      captureMaxMsP50: t.captureMaxMsP50,
      captureMaxMsP95: t.captureMaxMsP95,
      captureCount: t.captureCount,
      windowDurationMs: t.windowDurationMs
    });
  }
  async $getExtHostProcessStatsConfig() {
    return this._rpcProtocol.extensionHostKind !== 1 ? {
      intervalMs: 0
    } : {
      intervalMs: this.experimentService.checkFeatureGate("renderer_heap_metrics", {
        disableExposureLog: !0
      }) ? 6e4 : 0
    };
  }
  $reportExtHostProcessStats(t) {
    if (!this.experimentService.checkFeatureGate("renderer_heap_metrics", {
      disableExposureLog: !0
    })) return;
    const e = `exthost.${GQm(this._rpcProtocol.extensionHostRole)}`;
    this.clientNumericMetricsService.report(`${e}.cpu.busy_cores`, t.busyCores), this.clientNumericMetricsService.report(`${e}.rss_mb`, t.rssMb), this.clientNumericMetricsService.report(`${e}.heap.used_mb`, t.heapUsedMb), this.clientNumericMetricsService.report(`${e}.heap.total_mb`, t.heapTotalMb), this.clientNumericMetricsService.report(`${e}.mem.external_mb`, t.externalMb);
  }
  $metricsIncrement(t) {
    this.metricsService.increment(t);
  }
  $metricsDistribution(t) {
    this.metricsService.distribution(t);
  }
  $metricsGauge(t) {
    this.metricsService.gauge(t);
  }
  $captureException(t, e, n) {
    const i = kpn(t);
    if (n === void 0) {
      M3(i, {
        ...(e !== void 0 ? {
          tags: e
        } : {})
      });
      return;
    }
    const r = {};
    e !== void 0 && (r.tags = e), n.extra !== void 0 && (r.extra = n.extra), n.fingerprint !== void 0 && (r.fingerprint = [...n.fingerprint]), n.level !== void 0 && (r.level = n.level);
    const s = n.jsonAttachments?.map(o => ({
      filename: o.filename,
      data: new TextEncoder().encode(o.json),
      contentType: "application/json"
    }));
    M3(i, {
      ...(Object.keys(r).length > 0 ? {
        captureContext: r
      } : {}),
      ...(s !== void 0 && s.length > 0 ? {
        attachments: s
      } : {})
    });
  }
  $aggMetricsBatch(t) {
    for (const e of t) switch (e.kind) {
      case "increment":
        this.metricsService.increment({
          stat: e.stat,
          value: e.value,
          tags: e.tags
        });
        break;
      case "gauge":
        this.metricsService.gauge({
          stat: e.stat,
          value: e.value,
          tags: e.tags
        });
        break;
      case "distribution":
        this.metricsService.distribution({
          stat: e.stat,
          value: e.value,
          tags: e.tags
        });
        break;
      case "distribution_samples":
        this.metricsService.distributionSamples({
          stat: e.stat,
          values: e.values,
          tags: e.tags
        });
        break;
    }
  }
  async $checkFeatureGate(t, e) {
    try {
      return this.experimentService.checkFeatureGate(t, {
        disableExposureLog: e?.disableExposureLog ?? !1
      });
    } catch (n) {
      return this.logService.error(`[MainThreadCursor] Error checking feature gate "${t}":`, n), !1;
    }
  }
  async $getMcpSharedProcessRoutingEnabled() {
    const t = this.workspaceContextService.getWorkspace().id;
    return this.mcpProcessSnapshotFanoutService.isSharedProcessRoutingAllowed(t);
  }
  async $getMcpSharedProcessGateEnabled() {
    const t = this.workspaceContextService.getWorkspace().id;
    return this.mcpProcessSnapshotFanoutService.isSharedProcessGateEnabled(t);
  }
  async $awaitMcpSharedProcessRoutingReady() {
    const t = this.workspaceContextService.getWorkspace().id;
    await this.mcpProcessSnapshotFanoutService.whenSharedProcessRoutingReady(t);
  }
  async $setAgentPrivateWorkerId(t) {
    this.agentPrivateWorkerService.setWorkerId(t);
  }
  async $registerPrivateWorkerRestartProvider() {
    this._privateWorkerRestartProviderRegistration.value = this.privateWorkerRestartService.registerProvider({
      restartOfflineWorkers: t => this._proxy.$restartOfflineWorkers(t),
      startWorkerForFolder: t => this._proxy.$startWorkerForFolder(t),
      listRecordedWorkers: () => this._proxy.$listRecordedWorkers()
    });
  }
  async $unregisterPrivateWorkerRestartProvider() {
    this._privateWorkerRestartProviderRegistration.clear();
  }
  async $getCursorAgentWorkerWorkspaceRoots() {
    return gCE(this.workspaceContextService, this.environmentService, this.workspaceCollectionService);
  }
  async $getCursorExtensionsIsolationEnabled() {
    return this._cursorExtensionIsolationEnabledCache;
  }
  async $getPushRequestContextEnabled() {
    return this.pushRequestContextService.getPushRequestContextEnabled();
  }
  async $getDynamicConfigValue(t, e) {
    try {
      return this.experimentService.getDynamicConfig(t, {
        disableExposureLog: e?.disableExposureLog ?? !1
      });
    } catch (n) {
      this.logService.error(`[MainThreadCursor] Error getting dynamic config value for "${t}":`, n);
      return;
    }
  }
  async $getSearchExcludes(t) {
    const e = st.revive(t),
      n = this.configurationService.getValue({
        resource: e
      }),
      i = odl(n);
    return i !== void 0 ? lzk(void 0, i) : void 0;
  }
  _scheduleMcpExtHostNotifyFlush() {
    this._mcpLeaseNotifyFlushScheduled || (this._mcpLeaseNotifyFlushScheduled = !0, queueMicrotask(() => this._flushMcpExtHostLeaseAndSnapshotCoalesced()));
  }
  _queueMcpLeaseFull(t) {
    this._pendingMcpLeaseFull = !0, this._pendingMcpLeaseServerIds.clear(), this._pendingMcpLeaseReason = t, this._scheduleMcpExtHostNotifyFlush();
  }
  _queueMcpLeaseStatus(t) {
    this._pendingMcpLeaseFull || (this._pendingMcpLeaseServerIds.add(t), this._pendingMcpLeaseReason = "cursor_mcp_lease_server_status"), this._scheduleMcpExtHostNotifyFlush();
  }
  _queueMcpSnapshotChange(t) {
    if (!t?.length) this._pendingMcpSnapshotFull = !0, this._pendingMcpSnapshotIds.clear();else if (!this._pendingMcpSnapshotFull) for (const e of t) this._pendingMcpSnapshotIds.add(e);
    this._scheduleMcpExtHostNotifyFlush();
  }
  _flushMcpExtHostLeaseAndSnapshotCoalesced() {
    if (this._mcpLeaseNotifyFlushScheduled = !1, !this._mcpLeaseNotifyActive || this._isDisposed) {
      this._pendingMcpLeaseFull = !1, this._pendingMcpLeaseServerIds.clear(), this._pendingMcpLeaseReason = void 0, this._pendingMcpSnapshotFull = !1, this._pendingMcpSnapshotIds.clear();
      return;
    }
    if (this._pendingMcpSnapshotFull || this._pendingMcpSnapshotIds.size > 0) {
      const t = this._pendingMcpSnapshotFull ? void 0 : [...this._pendingMcpSnapshotIds];
      this._pendingMcpSnapshotFull = !1, this._pendingMcpSnapshotIds.clear();
      try {
        this._proxy.$onDidChangeMcpSnapshots(t);
      } catch (e) {
        this.logService.warn(`[MainThreadCursor] $onDidChangeMcpSnapshots failed: ${e instanceof Error ? e.message : String(e)}`);
      }
    }
    if (this._pendingMcpLeaseFull || this._pendingMcpLeaseServerIds.size > 0) {
      let t;
      this._pendingMcpLeaseFull ? t = this._pendingMcpLeaseReason ? {
        reason: this._pendingMcpLeaseReason
      } : void 0 : t = {
        serverIdentifiers: [...this._pendingMcpLeaseServerIds],
        reason: this._pendingMcpLeaseReason ?? "cursor_mcp_lease_server_status"
      }, this._pendingMcpLeaseFull = !1, this._pendingMcpLeaseServerIds.clear(), this._pendingMcpLeaseReason = void 0;
      try {
        this._proxy.$onDidChangeMcpLease(t);
      } catch (e) {
        this.logService.warn(`[MainThreadCursor] $onDidChangeMcpLease failed: ${e instanceof Error ? e.message : String(e)}`);
      }
    }
  }
  _reconstructContext(t, e) {
    if (t?.spanContext) try {
      const n = lZa({
        traceId: t.spanContext.traceId,
        spanId: t.spanContext.spanId,
        traceFlags: t.spanContext.traceFlags
      });
      return e ? n.withName(e) : n;
    } catch {
      return;
    }
  }
  async $getMcpServerTools(t, e, n) {
    return n.isCancellationRequested ? [] : this._tracedAsyncIpc("main_thread.get_server_tools", () => this._doGetMcpServerTools(t), {
      serializableContext: e,
      spanAttrs: {
        "mcp.ipc.server_identifier": t
      }
    });
  }
  async _doGetMcpServerTools(t) {
    return (await this.mcpService.getToolsRawForServer(t)).map(n => ({
      name: n.name,
      description: n.description,
      inputSchema: n.inputSchema,
      outputSchema: n.outputSchema,
      annotations: n.annotations
    }));
  }
  async $getMcpLeaseInstructions(t, e) {
    return e.isCancellationRequested ? [] : this._tracedAsyncIpc("main_thread.get_lease_instructions", () => this._doGetMcpLeaseInstructions(), {
      serializableContext: t
    });
  }
  async _doGetMcpLeaseInstructions() {
    try {
      return (await this.mcpService.getInstructionsForComposer()).map(e => ({
        serverName: e.serverName ?? "",
        serverIdentifier: e.serverIdentifier ?? "",
        instructions: e.instructions ?? ""
      }));
    } catch (t) {
      return this.logService.error("[MainThreadCursor] Error getting MCP lease instructions:", t), [];
    }
  }
  async $getMcpLeaseServers(t) {
    return this._tracedAsyncIpc("main_thread.get_lease_servers", () => this._doGetMcpLeaseServers(), {
      serializableContext: t
    });
  }
  async _doGetMcpLeaseServers() {
    const t = this.mcpService.allServers(),
      e = [];
    for (const n of t) {
      if (!this.mcpService.isServerEnabled(n)) continue;
      const i = n.name,
        r = await this.mcpService.statusOfServer(n),
        s = {
          identifier: n.identifier,
          name: i,
          plugin: n.pluginName,
          marketplace: n.marketplace,
          pluginId: n.pluginId,
          marketplaceId: n.marketplaceId,
          type: n.type ?? "unknown",
          status: r.type
        };
      (n.url?.startsWith("mcp-provider://") ?? !1) || (n.command ? s.config = {
        command: n.command,
        args: n.args
      } : n.url && (s.config = {
        url: n.url
      })), e.push(s);
    }
    return e;
  }
  async $getMcpLeaseClientState(t, e) {
    return this._tracedAsyncIpc("main_thread.get_lease_client_state", async () => {
      const i = this.mcpService.allServers().find(s => s.identifier === t);
      if (!i) return {
        kind: "loading"
      };
      const r = await this.mcpService.statusOfServer(i);
      switch (r.type) {
        case "connected":
        case "degraded":
          return {
            kind: "ready"
          };
        case "needsAuth":
          return {
            kind: "requires_authentication",
            url: r.authorizationUrl
          };
        case "error":
          return {
            kind: "error",
            message: r.error
          };
        case "initializing":
        case "disconnected":
          return {
            kind: "loading"
          };
        default:
          {
            const s = r;
            return {
              kind: "loading"
            };
          }
      }
    }, {
      serializableContext: e,
      spanAttrs: {
        "mcp.ipc.server_identifier": t
      }
    });
  }
  async $callMcpLeaseTool(t, e, n, i, r, s, o, a) {
    return this._tracedAsyncIpc("main_thread.call_lease_tool", () => this._doCallMcpLeaseTool(t, e, n, {
      toolCallId: i,
      cancellationToken: a,
      elicitationCallId: s,
      conversationId: r?.conversationId,
      composerId: o
    }), {
      serializableContext: r,
      spanAttrs: {
        "mcp.ipc.tool_name": e,
        "mcp.ipc.server_identifier": t
      }
    });
  }
  async _doCallMcpLeaseTool(t, e, n, i) {
    const {
        cancellationToken: r,
        elicitationCallId: s,
        toolCallId: o
      } = i,
      a = new AbortController();
    let l;
    if (r) {
      if (r.isCancellationRequested) throw new Mc();
      l = r.onCancellationRequested(() => {
        a.abort();
      });
    }
    const c = o ?? xi();
    if (s) {
      const h = this.mcpService.allServers().find(p => p.identifier === t)?.name ?? t;
      this.mcpService.registerLeaseElicitationHandler(c, async p => {
        try {
          return await this._proxy.$requestMcpLeaseElicitation(s, h, e, {
            message: p.message,
            requestedSchema: p.requestedSchema ?? {
              type: "object"
            }
          });
        } catch (f) {
          return this.logService.error("[MainThreadCursor] Error routing elicitation to ext host:", f), {
            action: "decline"
          };
        }
      });
    }
    try {
      const u = await this.mcpService.callToolForLease(t, e, n, {
        useLeaseElicitation: s !== void 0,
        toolCallId: c,
        abortSignal: a.signal,
        conversationId: i.conversationId,
        composerId: i.composerId
      });
      return bCE(u);
    } catch (u) {
      if (u instanceof Mc || a.signal.aborted) throw new Mc();
      return {
        content: [{
          type: "text",
          text: u instanceof Error ? u.message : String(u)
        }],
        isError: !0
      };
    } finally {
      l?.dispose(), s && this.mcpService.unregisterLeaseElicitationHandler(c);
      const u = this.mcpService.getElicitationRequestForToolCall(c);
      u && (this.logService.debug("[MainThreadCursor] Resolving pending elicitation request with cancel on teardown"), this.mcpService.resolveElicitationRequest(u.id, {
        action: "cancel"
      }));
    }
  }
  $receiveMcpSnapshots(t) {
    this.mcpService.receiveMcpSnapshots(t, {
      source: "extension_host"
    });
  }
  $receiveMcpFileSystemDescriptors(t) {
    this.mcpService.receiveMcpFileSystemDescriptors(t);
  }
  $receiveMcpWorkspaceProjectDir(t) {
    this.mcpService.receiveMcpWorkspaceProjectDir(t);
  }
  $receiveSandboxNetworkFileEntries(t) {
    this.pushRequestContextService.updateSandboxNetworkFileEntries(t);
  }
  $receiveEnvStaticData(t) {
    this.pushRequestContextService.updateEnvStaticData(t), this._logFirstRequestContextCacheWarm("env", {
      workspaceCount: this.workspaceContextService.getWorkspace().folders.length,
      projectDirPresent: t.projectDir.length > 0,
      isWorkingDirHomeDir: t.isWorkingDirHomeDir
    });
  }
  $receiveGitWorkspaceCaches(t) {
    this.pushRequestContextService.updateGitWorkspaceCaches(t);
  }
  _registerRemoteConnectionInstrumentation() {
    const t = this.remoteAgentService.getConnection();
    t && this._register(t.onDidStateChange(e => {
      const n = this._remoteConnectionEventToSnapshot(e);
      this._lastRemoteConnectionEventSnapshot = n;
      const r = {
        remoteName: xFe(t.remoteAuthority) ?? "unknown",
        eventType: n.eventType,
        millisSinceLastIncomingData: n.millisSinceLastIncomingData,
        attempt: n.attempt,
        durationSeconds: n.durationSeconds,
        handled: n.handled
      };
      Tj({
        category: "remote.connection",
        message: "Remote connection state changed",
        level: n.eventType === "reconnection_permanent_failure" ? "error" : "info",
        data: r
      });
    }));
  }
  _remoteConnectionEventToSnapshot(t) {
    switch (t.type) {
      case 0:
        return {
          eventType: "connection_lost",
          observedAtMs: Date.now(),
          millisSinceLastIncomingData: t.millisSinceLastIncomingData
        };
      case 1:
        return {
          eventType: "reconnection_wait",
          observedAtMs: Date.now(),
          millisSinceLastIncomingData: t.millisSinceLastIncomingData,
          durationSeconds: t.durationSeconds
        };
      case 2:
        return {
          eventType: "reconnection_running",
          observedAtMs: Date.now(),
          millisSinceLastIncomingData: t.millisSinceLastIncomingData,
          attempt: t.attempt
        };
      case 4:
        return {
          eventType: "connection_gain",
          observedAtMs: Date.now(),
          millisSinceLastIncomingData: t.millisSinceLastIncomingData,
          attempt: t.attempt
        };
      case 3:
        return {
          eventType: "reconnection_permanent_failure",
          observedAtMs: Date.now(),
          millisSinceLastIncomingData: t.millisSinceLastIncomingData,
          attempt: t.attempt,
          handled: t.handled
        };
      default:
        {
          const e = t;
          throw new Error(`Unexpected remote connection event: ${e}`);
        }
    }
  }
  _getRemoteConnectionSnapshot() {
    const t = this.environmentService.remoteAuthority,
      e = this.remoteAgentService.getConnection(),
      n = this._lastRemoteConnectionEventSnapshot;
    return {
      isRemote: t !== void 0,
      remoteName: xFe(t) ?? "local",
      hasConnection: e !== null,
      lastEventType: n?.eventType,
      lastEventAgeMs: n ? Date.now() - n.observedAtMs : void 0,
      millisSinceLastIncomingData: n?.millisSinceLastIncomingData,
      reconnectAttempt: n?.attempt,
      reconnectWaitSeconds: n?.durationSeconds,
      permanentFailureHandled: n?.handled
    };
  }
  _emitIpcMetrics(t, e, n, i) {
    try {
      const r = {
        name: t,
        outcome: n
      };
      this.metricsService.distribution({
        stat: "mcp.ipc.duration_ms",
        value: e,
        tags: r
      }), this.metricsService.increment({
        stat: "mcp.ipc.count",
        tags: r
      }), i !== void 0 && this.metricsService.distribution({
        stat: "mcp.ipc.result_count",
        value: i,
        tags: {
          name: t
        }
      });
    } catch {}
  }
  get _connectionType() {
    return this.environmentService.remoteAuthority ? "remote" : "local";
  }
  _tracedIpc(t, e, n) {
    return this._tracedAsyncIpc(t, async () => e(), n);
  }
  async _tracedAsyncIpc(t, e, n) {
    var i = [];
    try {
      const o = n?.serializableContext ? this._reconstructContext(n.serializableContext, t) : void 0,
        a = q1b(i, Oy((o ?? Yp()).withName(t)));
      a.span.setAttribute("mcp.ipc.connection_type", this._connectionType);
      const l = performance.now();
      try {
        const c = await e(),
          u = performance.now() - l;
        if (this._emitIpcMetrics(t, u, "success", Array.isArray(c) ? c.length : void 0), a.span.setAttribute("mcp.ipc.duration_ms", String(u)), n?.spanAttrs) for (const [d, h] of Object.entries(n.spanAttrs)) a.span.setAttribute(d, h);
        return Array.isArray(c) && a.span.setAttribute("mcp.ipc.result_count", String(c.length)), c;
      } catch (c) {
        const u = performance.now() - l;
        throw this._emitIpcMetrics(t, u, "error"), a.span.setAttribute("mcp.ipc.duration_ms", String(u)), a.span.setAttribute("mcp.ipc.error", "true"), c;
      }
    } catch (o) {
      var r = o,
        s = !0;
    } finally {
      z1b(i, r, s);
    }
  }
  async $getMcpSnapshots(t) {
    return this._tracedIpc("main_thread.get_snapshots", () => this.mcpService.getResolvedMcpSnapshots(), {
      serializableContext: t
    });
  }
  async $getMcpSnapshot(t, e) {
    return this._tracedIpc("main_thread.get_snapshot", () => this.mcpService.getResolvedMcpSnapshot(t), {
      spanAttrs: {
        "mcp.ipc.server_identifier": t
      },
      serializableContext: e
    });
  }
  async $getMcpSnapshotTools(t) {
    return this._tracedIpc("main_thread.get_snapshot_tools", () => this.mcpService.getResolvedMcpSnapshotTools(), {
      serializableContext: t
    });
  }
  async $registerMcpLeaseChangeListener() {
    if (this._mcpLeaseChangeListenerRefCount++, this._mcpLeaseChangeListenerRefCount > 1) {
      this._mcpLeaseNotifyActive = !0;
      return;
    }
    this._mcpLeaseChangeListenerDisposable.clear(), this._mcpLeaseNotifyActive = !0;
    const t = this.mcpService.onDidChangeServerStatus(r => {
        this._queueMcpLeaseStatus(r.identifier);
      }),
      e = this.mcpService.onSettingsChanged(() => {
        this._queueMcpLeaseFull("cursor_mcp_lease_settings");
      }),
      n = this.mcpProviderService.onDidChangeProviders(() => {
        this._isDisposed || this._queueMcpLeaseFull("cursor_mcp_lease_providers");
      }),
      i = this.mcpService.onDidChangeMcpSnapshots(r => {
        this._queueMcpSnapshotChange(r);
      });
    this._mcpLeaseChangeListenerDisposable.value = {
      dispose: () => {
        x1(t, e, n, i);
      }
    };
  }