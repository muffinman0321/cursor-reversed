async $startLocalAgentExec(e, t, n, i) {
    const r = this._localAgentControlledExecManagers.get(e);
    if (r === void 0) throw new Error(`No controlled exec manager for local agent run ${e}`);
    const s = wte.fromBinary(n.buffer),
      o = this._dedicatedLocalRunMetadata.get(e),
      a = o === void 0 ? Vh() : Vh().with(ort, o),
      c = i.onCancellationRequested(() => {
        r.handleControlMessage(new ZGt({
          message: {
            case: "abort",
            value: new hio({
              id: s.id
            })
          }
        }));
      });
    try {
      for await (const l of r.handle(a, s)) {
        const u = l instanceof cTe ? "M" : l instanceof Ioe ? "C" : void 0;
        if (u === void 0) throw new Error("Unexpected controlled exec response type");
        const h = l.toBinary(),
          p = new Uint8Array(h.length + 1);
        p[0] = u.charCodeAt(0), p.set(h, 1), await this._proxy.$pushLocalAgentExecStreamChunk(e, t, Ai.wrap(p));
      }
      await this._proxy.$endLocalAgentExecStream(e, t);
    } catch (l) {
      await this._proxy.$endLocalAgentExecStreamError(e, t, l instanceof Error ? l.message : String(l));
    } finally {
      c.dispose();
    }
  }
  $cancelLocalAgentExec(e, t) {}
  async $getAgentExecPermissions(e) {
    const t = this._agentExecHandlers.get(e);
    if (!t) throw new Error(`No permissions handler found for session id ${e}`);
    return t.getPermissions();
  }
  async $spawnAgentExec(e, t) {
    return this._proxy.$spawnAgentExec(e, t);
  }
  async $executeHookForStep(e, t) {
    if (!Object.values(Au).includes(e)) {
      this.logService.error(`Invalid hook step: ${e}`);
      return;
    }
    const n = e,
      i = t;
    return this.cursorHooksService.executeHookForStep(n, i);
  }
  async $getConfiguredHooks(e) {
    const t = this._reconstructContext(e, "MainThreadCursor.$getConfiguredHooks");
    if (t) {
      var n = [];
      try {
        const s = mHp(n, qv(t));
        return this.cursorHooksService.getAllConfiguredHooks();
      } catch (s) {
        var i = s,
          r = !0;
      } finally {
        gHp(n, i, r);
      }
    }
    return this.cursorHooksService.getAllConfiguredHooks();
  }
  async $getEnabledMcpServerIds() {
    return this.mcpService.allServers().filter(t => this.mcpService.isServerEnabled(t)).map(t => t.identifier);
  }
  async $getEnabledMcpTools(e) {
    return this._tracedAsyncIpc("main_thread.get_enabled_tools", () => this._doGetEnabledMcpTools(), {
      serializableContext: e
    });
  }
  async $getMcpToolEnablementPolicy() {
    const e = [],
      t = {},
      n = {},
      i = {};
    for (const r of this.mcpService.allServers()) {
      if (!this.mcpService.isServerEnabled(r)) continue;
      e.push(r.identifier);
      const s = this.mcpService.getEffectiveEnabledTools(r);
      Array.isArray(s) && (t[r.identifier] = [...s]);
      const o = this.mcpService.getAdminToolPolicy(r);
      o !== void 0 && (n[r.identifier] = oIy(o)), i[r.identifier] = this.mcpService.getUserToolGroupPolicy(r);
    }
    return {
      enabledServerIds: e,
      toolAllowlistByServer: t,
      userDisabledToolKeys: [...(this.reactiveStorageService.applicationUserPersistentStorage.mcpDisabledTools ?? [])],
      adminToolPolicyByServer: n,
      userToolGroupPolicyByServer: i
    };
  }
  async _doGetEnabledMcpTools() {
    const e = {};
    let t = this.mcpService.allServers(),
      n = this.mcpService.toolsCache(),
      i = !1;
    for (const r of t) {
      if (!this.mcpService.isServerEnabled(r) || this.mcpService.statusCache()[r.identifier]?.type !== "connected") continue;
      if (n[r.identifier] === void 0) {
        i = !0;
        continue;
      }
    }
    for (const r of t) {
      if (!this.mcpService.isServerEnabled(r)) continue;
      const s = n[r.identifier];
      if (!s) continue;
      const o = [];
      for (const a of s) this.mcpService.isToolDisabled(r, a.name) || o.push(a.name);
      e[r.identifier] = o;
    }
    return e;
  }
  $logMcpAllowlist(e) {
    this.mcpService.mcpAllowlistLogger.info(e);
  }
  async $cursorMcpSharedOAuthGet(e, t) {
    return bxt(e), this.mcpService.dashboardMcpSharedOAuthGet(t);
  }
  async $cursorMcpOAuthStoreCall(e, t) {
    return bxt(e), this.workbenchMcpOAuthStoreService.call(t);
  }
  async $cursorMcpSharedOAuthStore(e, t) {
    return bxt(e), this.mcpService.dashboardMcpSharedOAuthStore(t);
  }
  async $cursorMcpSharedOAuthDelete(e, t) {
    bxt(e), await this.mcpService.dashboardMcpSharedOAuthDelete(t);
  }
  async $cursorMcpSharedOAuthNotifyStateChanged(e, t) {
    bxt(e), await this.mcpService.dashboardMcpSharedOAuthNotifyStateChanged(t);
  }
  async $cursorMcpSharedOAuthRefreshLockBegin(e, t) {
    return bxt(e), this.mcpService.dashboardMcpOAuthRefreshLockBegin(t);
  }
  async $cursorMcpSharedOAuthRefreshLockRelease(e, t) {
    bxt(e), await this.mcpService.dashboardMcpOAuthRefreshLockRelease(t);
  }
  async $registerMCPServer(e, t) {
    const n = e.name;
    let i;
    if ("url" in e.server) i = {
      url: e.server.url
    };else if ("command" in e.server && "args" in e.server && "env" in e.server) i = {
      command: e.server.command,
      args: e.server.args,
      env: e.server.env
    };else throw new Error(`Invalid MCP server config: expected either {name, server: {url}} or {name, server: {command, args, env}}, got ${JSON.stringify(e)}`);
    return this.mcpService.registerMCPServer(n, i, t);
  }
  async $unregisterMCPServer(e, t) {
    return this.mcpService.unregisterMCPServer(e, t);
  }
  async $addExtensionPlugin(e) {
    return this.pluginsProviderService.addExtensionPlugin(e);
  }
  async $removeExtensionPlugin(e) {
    return this.pluginsProviderService.removeExtensionPlugin(e);
  }
  async $updateUploadProgress(e, t, n = !1) {}
  async $getCursorAuthToken() {
    return await this.cursorAuthenticationService.getAccessToken();
  }
  async $getAuthId() {
    const e = await this.cursorAuthenticationService.getAccessToken();
    return e ? this.cursorAuthenticationService.getAuthIdFromToken(e) : void 0;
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
  async $recordLiveRequestTraceSpans(e) {
    this.traceSpanService.recordForwardedSpans(e);
  }
  async $getCursorCreds() {
    let e = this.cursorCredsService.getCredentials();
    return this._testBackendUrlOverride && (e = {
      ...e,
      backendUrl: this._testBackendUrlOverride
    }), e;
  }
  async $getRepoInfo() {
    if (!this.repositoryService.isIndexedRepository()) return;
    const e = this.repositoryService.indexingProvider;
    if (e?.getRepoInfo) return e.getRepoInfo();
  }
  async $getPathEncryptionKey() {
    if (!this.repositoryService.isIndexedRepository()) return;
    const e = this.repositoryService.indexingProvider;
    if (e?.getPathEncryptionKey) return e.getPathEncryptionKey();
  }
  async $getTeamAdminSettings() {
    return await (await this.cursorAuthenticationService.dashboardClient()).getTeamAdminSettingsOrEmptyIfNotInTeam(new NVi({}));
  }
  async $getTeamRepos() {
    return await (await this.cursorAuthenticationService.dashboardClient()).getTeamReposOrEmptyIfNotInTeam(new LVi({}));
  }
  async $getEffectiveUserPlugins(e) {
    return this.backendEffectiveUserPluginsService.getEffectiveUserPlugins(e);
  }
  _invalidateManagedSkillsCache() {
    this._managedSkillsReplicaCache = void 0, this._managedSkillsInFlight = void 0;
  }
  async $getManagedSkills() {
    const e = this._managedSkillsReplicaCache;
    if (e && e.expiresAt > Date.now()) return e.value;
    const t = this._managedSkillsInFlight;
    if (t) return t;
    const i = (async () => (await this.cursorAuthenticationService.dashboardClient()).getManagedSkills(new Eqi({})))().then(r => (this._managedSkillsInFlight === i && (this._managedSkillsReplicaCache = {
      value: r,
      expiresAt: Date.now() + Fbr.MANAGED_SKILLS_CACHE_TTL_MS
    }), r)).finally(() => {
      this._managedSkillsInFlight === i && (this._managedSkillsInFlight = void 0);
    });
    return this._managedSkillsInFlight = i, i;
  }
  async $resolveProjectPlugins(e) {
    if (!this.cursorAuthenticationService.isAuthenticated()) return new wqi({});
    try {
      return await (await this.cursorAuthenticationService.dashboardClient()).resolvePluginsByRef(new Ouo({
        refs: e.map(i => new Nuo({
          name: i.name,
          marketplaceName: i.marketplaceName
        }))
      }));
    } catch {
      return new wqi({});
    }
  }
  async $shareCanvasArtifact(e) {
    if (Dc.localMode) throw this.logService.warn("[MainThreadCursor] Blocked canvas share artifact upload in local mode"), new Error("Canvas sharing is not available in local mode.");
    if (this.cursorAuthenticationService.granularPrivacyModeRawEnum() === bl.NO_STORAGE) throw this.logService.warn("[MainThreadCursor] Blocked canvas share artifact upload in NO_STORAGE privacy mode"), new Error("Canvas sharing requires data storage.");
    const t = (() => {
        switch (e.visibility) {
          case "team":
            return pjt.TEAM;
          default:
            return e.visibility;
        }
      })(),
      n = await this.cursorAuthenticationService.dashboardClient(),
      i = new TextEncoder().encode(JSON.stringify(e.dataJson)),
      r = new Uint8Array(iN(e.appJs).buffer),
      s = await this._computeCanvasKey(e.canvasPath);
    if (s === void 0) throw this.logService.warn("[MainThreadCursor] Blocked canvas share because canvas_key could not be computed"), new Error("Canvas sharing is unavailable until authentication is ready.");
    return {
      shareUrl: (await n.shareCanvas(new tuo({
        title: e.title,
        visibility: t,
        appJs: r,
        dataJson: i,
        canvasKey: s
      }))).shareUrl
    };
  }
  async _computeCanvasKey(e) {
    try {
      const t = await this.cursorAuthenticationService.getAccessToken();
      if (t === void 0) {
        this.logService.warn("[MainThreadCursor] No access token available; blocking canvas share because canvas_key could not be computed");
        return;
      }
      const n = this.cursorAuthenticationService.getAuthIdFromToken(t);
      if (n === void 0) {
        this.logService.warn("[MainThreadCursor] Could not derive authId; blocking canvas share because canvas_key could not be computed");
        return;
      }
      const i = Pul(this.storageService);
      return await Dul({
        authId: n,
        canvasPath: e,
        localSalt: i
      });
    } catch (t) {
      const n = t instanceof Error ? t.name : typeof t;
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
    return !this.adminSettingsService.isAttributionDisabledByAdmin() && (ph(this.storageService, "attributeCommitsToAgent") ?? !1);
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
    return this.repositoryService.indexingData.get().preferredEmbeddingModel === eL.UNSPECIFIED && this.reactiveStorageService.applicationUserPersistentStorage.preferredEmbeddingModel !== eL.UNSPECIFIED && (this.repositoryService.indexingData.set({
      preferredEmbeddingModel: this.reactiveStorageService.applicationUserPersistentStorage.preferredEmbeddingModel
    }, void 0), this.reactiveStorageService.setApplicationUserPersistentStorage("preferredEmbeddingModel", eL.UNSPECIFIED)), this.repositoryService.indexingData.get().preferredEmbeddingModel;
  }
  $publicLogCapture(e) {
    this.telemetryService.publicLogCapture(e);
  }
  async $shouldBlockUriFromReading(e) {
    return this.cursorIgnoreService.shouldBlockUriFromReading(e);
  }
  async $shouldIgnoreUri(e, t) {
    if (e instanceof Ae || (e = Ae.from(e)), !(e instanceof Ae)) throw new Error(`Failed to parse URI: ${e}`);
    return t?.skipRealpath ? Yea(this.cursorIgnoreService.shouldIgnoreUriSync(e)) : Yea(await this.cursorIgnoreService.shouldIgnoreUri(e));
  }
  async $shouldIgnoreUris(e, t) {
    return Promise.all(e.map(async n => {
      const i = n instanceof Ae ? n : Ae.from(n),
        r = t?.skipRealpath ? this.cursorIgnoreService.shouldIgnoreUriSync(i) : await this.cursorIgnoreService.shouldIgnoreUri(i);
      return Yea(r) ?? null;
    }));
  }
  async $adminBlocklistPath() {
    return (await this.cursorAuthenticationService.adminBlocklistPath()).fsPath;
  }
  async $adminUnifiedJsonBlocklistPath() {
    return (await this.cursorAuthenticationService.adminUnifiedJsonBlocklistPath()).fsPath;
  }
  async $sendEnvelope(e, t) {
    await this.tracingService.sendEnvelope(e, iQr(typeof t == "string" ? t : t.buffer));
  }
  async $sendScopeUpdate(e, t) {
    await this.tracingService.sendScopeUpdate(e, t);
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
  async $registerMcpProvider(e, t, n, i) {
    const r = {
      id: e,
      name: i,
      featureGateName: t,
      instructions: n,
      listOfferings: async () => this._proxy.$mcpListOfferings(e),
      callTool: async (s, o, a) => this._proxy.$mcpCallTool(e, s, o, a),
      onTurnEnded: s => this._proxy.$mcpTurnEnded(e, s)
    };
    this._ownedMcpProviders.set(e, this.mcpProviderService.registerMcpProvider(r)), this._proxy.$registerMcpProvider({
      id: e,
      name: i,
      featureGateName: t,
      instructions: n
    });
  }
  async $getAllMcpProviderDefinitions() {
    return this.mcpProviderService.getAllProviders().map(e => ({
      id: e.id,
      name: e.name,
      featureGateName: e.featureGateName,
      instructions: e.instructions
    }));
  }
  async $mcpProviderListOfferings(e) {
    return this.mcpProviderService.getMcpProvider(e)?.listOfferings();
  }
  async $mcpProviderCallTool(e, t, n, i) {
    return this.mcpProviderService.getMcpProvider(e)?.callTool(t, n, i);
  }
  async $unregisterMcpProvider(e) {
    this._ownedMcpProviders.deleteAndDispose(e), this._proxy.$onDidUnregisterMcpProvider(e);
  }
  $onProcessSpawned(e) {
    rn.vscode?.ipcRenderer && rn.vscode.ipcRenderer.send("vscode:extensionProcessSpawned", {
      spawnedPid: e.spawnedPid,
      extHostPid: e.extHostPid,
      stackTrace: e.stackTrace
    });
  }
  $updateUnresponsiveExtHostDiagnostics(e) {
    this._isUnresponsiveExtHostEnhancedDiagnosticsEnabled() && XEy(e);
  }
  async $getExtHostEventLoopLagSummaryConfig() {
    const e = this.serverConfigService.cachedServerConfig?.interactionConfig?.extHostLagSummaryIntervalSec;
    return e === void 0 ? {
      intervalMs: j4b
    } : {
      intervalMs: Math.max(0, e) * 1e3
    };
  }
  $reportExtHostEventLoopLagSummary(e) {
    this.analyticsService.trackEvent("client.exthost_event_loop_lag_summary", {
      extensionHostKind: F0(this._rpcProtocol.extensionHostKind),
      extensionHostRole: this._rpcProtocol.extensionHostRole !== void 0 ? dL(this._rpcProtocol.extensionHostRole) : void 0,
      maxMs: e.maxMs,
      captureMaxMsP50: e.captureMaxMsP50,
      captureMaxMsP95: e.captureMaxMsP95,
      captureCount: e.captureCount,
      windowDurationMs: e.windowDurationMs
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
  $reportExtHostProcessStats(e) {
    if (!this.experimentService.checkFeatureGate("renderer_heap_metrics", {
      disableExposureLog: !0
    })) return;
    const t = `exthost.${$rh(this._rpcProtocol.extensionHostRole)}`;
    this.clientNumericMetricsService.report(`${t}.cpu.busy_cores`, e.busyCores), this.clientNumericMetricsService.report(`${t}.rss_mb`, e.rssMb), this.clientNumericMetricsService.report(`${t}.heap.used_mb`, e.heapUsedMb), this.clientNumericMetricsService.report(`${t}.heap.total_mb`, e.heapTotalMb), this.clientNumericMetricsService.report(`${t}.mem.external_mb`, e.externalMb);
  }
  $metricsIncrement(e) {
    this.metricsService.increment(e);
  }
  $metricsDistribution(e) {
    this.metricsService.distribution(e);
  }
  $metricsGauge(e) {
    this.metricsService.gauge(e);
  }
  $captureException(e, t, n) {
    const i = hFt(e);
    if (n === void 0) {
      u2(i, {
        ...(t !== void 0 ? {
          tags: t
        } : {})
      });
      return;
    }
    const r = {};
    t !== void 0 && (r.tags = t), n.extra !== void 0 && (r.extra = n.extra), n.fingerprint !== void 0 && (r.fingerprint = [...n.fingerprint]), n.level !== void 0 && (r.level = n.level);
    const s = n.jsonAttachments?.map(o => ({
      filename: o.filename,
      data: new TextEncoder().encode(o.json),
      contentType: "application/json"
    }));
    u2(i, {
      ...(Object.keys(r).length > 0 ? {
        captureContext: r
      } : {}),
      ...(s !== void 0 && s.length > 0 ? {
        attachments: s
      } : {})
    });
  }
  $aggMetricsBatch(e) {
    for (const t of e) switch (t.kind) {
      case "increment":
        this.metricsService.increment({
          stat: t.stat,
          value: t.value,
          tags: t.tags
        });
        break;
      case "gauge":
        this.metricsService.gauge({
          stat: t.stat,
          value: t.value,
          tags: t.tags
        });
        break;
      case "distribution":
        this.metricsService.distribution({
          stat: t.stat,
          value: t.value,
          tags: t.tags
        });
        break;
      case "distribution_samples":
        this.metricsService.distributionSamples({
          stat: t.stat,
          values: t.values,
          tags: t.tags
        });
        break;
    }
  }
  async $checkFeatureGate(e, t) {
    try {
      return this.experimentService.checkFeatureGate(e, {
        disableExposureLog: t?.disableExposureLog ?? !1
      });
    } catch (n) {
      return this.logService.error(`[MainThreadCursor] Error checking feature gate "${e}":`, n), !1;
    }
  }
  async $getMcpSharedProcessRoutingEnabled() {
    const e = this.workspaceContextService.getWorkspace().id;
    return this.mcpProcessSnapshotFanoutService.isSharedProcessRoutingAllowed(e);
  }
  async $getMcpSharedProcessGateEnabled() {
    const e = this.workspaceContextService.getWorkspace().id;
    return this.mcpProcessSnapshotFanoutService.isSharedProcessGateEnabled(e);
  }
  async $awaitMcpSharedProcessRoutingReady() {
    const e = this.workspaceContextService.getWorkspace().id;
    await this.mcpProcessSnapshotFanoutService.whenSharedProcessRoutingReady(e);
  }
  async $setAgentPrivateWorkerId(e) {
    this.agentPrivateWorkerService.setWorkerId(e);
  }
  async $registerPrivateWorkerRestartProvider() {
    this._privateWorkerRestartProviderRegistration.value = this.privateWorkerRestartService.registerProvider({
      restartOfflineWorkers: e => this._proxy.$restartOfflineWorkers(e),
      startWorkerForFolder: e => this._proxy.$startWorkerForFolder(e),
      listRecordedWorkers: () => this._proxy.$listRecordedWorkers()
    });
  }
  async $unregisterPrivateWorkerRestartProvider() {
    this._privateWorkerRestartProviderRegistration.clear();
  }
  async $getCursorAgentWorkerWorkspaceRoots() {
    return O4b(this.workspaceContextService, this.environmentService, this.workspaceCollectionService);
  }
  async $getCursorExtensionsIsolationEnabled() {
    return this._cursorExtensionIsolationEnabledCache;
  }
  async $getPushRequestContextEnabled() {
    return this.pushRequestContextService.getPushRequestContextEnabled();
  }
  async $getDynamicConfigValue(e, t) {
    try {
      return this.experimentService.getDynamicConfig(e, {
        disableExposureLog: t?.disableExposureLog ?? !1
      });
    } catch (n) {
      this.logService.error(`[MainThreadCursor] Error getting dynamic config value for "${e}":`, n);
      return;
    }
  }
  async $getSearchExcludes(e) {
    const t = Ae.revive(e),
      n = this.configurationService.getValue({
        resource: t
      }),
      i = Jer(n);
    return i !== void 0 ? Lk_(void 0, i) : void 0;
  }
  _scheduleMcpExtHostNotifyFlush() {
    this._mcpLeaseNotifyFlushScheduled || (this._mcpLeaseNotifyFlushScheduled = !0, queueMicrotask(() => this._flushMcpExtHostLeaseAndSnapshotCoalesced()));
  }
  _queueMcpLeaseFull(e) {
    this._pendingMcpLeaseFull = !0, this._pendingMcpLeaseServerIds.clear(), this._pendingMcpLeaseReason = e, this._scheduleMcpExtHostNotifyFlush();
  }
  _queueMcpLeaseStatus(e) {
    this._pendingMcpLeaseFull || (this._pendingMcpLeaseServerIds.add(e), this._pendingMcpLeaseReason = "cursor_mcp_lease_server_status"), this._scheduleMcpExtHostNotifyFlush();
  }
  _queueMcpSnapshotChange(e) {
    if (!e?.length) this._pendingMcpSnapshotFull = !0, this._pendingMcpSnapshotIds.clear();else if (!this._pendingMcpSnapshotFull) for (const t of e) this._pendingMcpSnapshotIds.add(t);
    this._scheduleMcpExtHostNotifyFlush();
  }
  _flushMcpExtHostLeaseAndSnapshotCoalesced() {
    if (this._mcpLeaseNotifyFlushScheduled = !1, !this._mcpLeaseNotifyActive || this._isDisposed) {
      this._pendingMcpLeaseFull = !1, this._pendingMcpLeaseServerIds.clear(), this._pendingMcpLeaseReason = void 0, this._pendingMcpSnapshotFull = !1, this._pendingMcpSnapshotIds.clear();
      return;
    }
    if (this._pendingMcpSnapshotFull || this._pendingMcpSnapshotIds.size > 0) {
      const e = this._pendingMcpSnapshotFull ? void 0 : [...this._pendingMcpSnapshotIds];
      this._pendingMcpSnapshotFull = !1, this._pendingMcpSnapshotIds.clear();
      try {
        this._proxy.$onDidChangeMcpSnapshots(e);
      } catch (t) {
        this.logService.warn(`[MainThreadCursor] $onDidChangeMcpSnapshots failed: ${t instanceof Error ? t.message : String(t)}`);
      }
    }
    if (this._pendingMcpLeaseFull || this._pendingMcpLeaseServerIds.size > 0) {
      let e;
      this._pendingMcpLeaseFull ? e = this._pendingMcpLeaseReason ? {
        reason: this._pendingMcpLeaseReason
      } : void 0 : e = {
        serverIdentifiers: [...this._pendingMcpLeaseServerIds],
        reason: this._pendingMcpLeaseReason ?? "cursor_mcp_lease_server_status"
      }, this._pendingMcpLeaseFull = !1, this._pendingMcpLeaseServerIds.clear(), this._pendingMcpLeaseReason = void 0;
      try {
        this._proxy.$onDidChangeMcpLease(e);
      } catch (t) {
        this.logService.warn(`[MainThreadCursor] $onDidChangeMcpLease failed: ${t instanceof Error ? t.message : String(t)}`);
      }
    }
  }
  _reconstructContext(e, t) {
    if (e?.spanContext) try {
      const n = ego({
        traceId: e.spanContext.traceId,
        spanId: e.spanContext.spanId,
        traceFlags: e.spanContext.traceFlags
      });
      return t ? n.withName(t) : n;
    } catch {
      return;
    }
  }
  async $getMcpServerTools(e, t, n) {
    return n.isCancellationRequested ? [] : this._tracedAsyncIpc("main_thread.get_server_tools", () => this._doGetMcpServerTools(e), {
      serializableContext: t,
      spanAttrs: {
        "mcp.ipc.server_identifier": e
      }
    });
  }
  async _doGetMcpServerTools(e) {
    return (await this.mcpService.getToolsRawForServer(e)).map(n => ({
      name: n.name,
      description: n.description,
      inputSchema: n.inputSchema,
      outputSchema: n.outputSchema,
      annotations: n.annotations
    }));
  }
  async $getMcpLeaseInstructions(e, t) {
    return t.isCancellationRequested ? [] : this._tracedAsyncIpc("main_thread.get_lease_instructions", () => this._doGetMcpLeaseInstructions(), {
      serializableContext: e
    });
  }
  async _doGetMcpLeaseInstructions() {
    try {
      return (await this.mcpService.getInstructionsForComposer()).map(t => ({
        serverName: t.serverName ?? "",
        serverIdentifier: t.serverIdentifier ?? "",
        instructions: t.instructions ?? ""
      }));
    } catch (e) {
      return this.logService.error("[MainThreadCursor] Error getting MCP lease instructions:", e), [];
    }
  }
  async $getMcpLeaseServers(e) {
    return this._tracedAsyncIpc("main_thread.get_lease_servers", () => this._doGetMcpLeaseServers(), {
      serializableContext: e
    });
  }
  async _doGetMcpLeaseServers() {
    const e = this.mcpService.allServers(),
      t = [];
    for (const n of e) {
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
      })), t.push(s);
    }
    return t;
  }
  async $getMcpLeaseClientState(e, t) {
    return this._tracedAsyncIpc("main_thread.get_lease_client_state", async () => {
      const i = this.mcpService.allServers().find(s => s.identifier === e);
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
      serializableContext: t,
      spanAttrs: {
        "mcp.ipc.server_identifier": e
      }
    });
  }
  async $callMcpLeaseTool(e, t, n, i, r, s, o, a) {
    return this._tracedAsyncIpc("main_thread.call_lease_tool", () => this._doCallMcpLeaseTool(e, t, n, {
      toolCallId: i,
      cancellationToken: a,
      elicitationCallId: s,
      conversationId: r?.conversationId,
      composerId: o
    }), {
      serializableContext: r,
      spanAttrs: {
        "mcp.ipc.tool_name": t,
        "mcp.ipc.server_identifier": e
      }
    });
  }
  async _doCallMcpLeaseTool(e, t, n, i) {
    const {
        cancellationToken: r,
        elicitationCallId: s,
        toolCallId: o
      } = i,
      a = new AbortController();
    let c;
    if (r) {
      if (r.isCancellationRequested) throw new Ml();
      c = r.onCancellationRequested(() => {
        a.abort();
      });
    }
    const l = o ?? zn();
    if (s) {
      const p = this.mcpService.allServers().find(g => g.identifier === e)?.name ?? e;
      this.mcpService.registerLeaseElicitationHandler(l, async g => {
        try {
          return await this._proxy.$requestMcpLeaseElicitation(s, p, t, {
            message: g.message,
            requestedSchema: g.requestedSchema ?? {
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
      const u = await this.mcpService.callToolForLease(e, t, n, {
        useLeaseElicitation: s !== void 0,
        toolCallId: l,
        abortSignal: a.signal,
        conversationId: i.conversationId,
        composerId: i.composerId
      });
      return U4b(u);
    } catch (u) {
      if (u instanceof Ml || a.signal.aborted) throw new Ml();
      return {
        content: [{
          type: "text",
          text: u instanceof Error ? u.message : String(u)
        }],
        isError: !0
      };
    } finally {
      c?.dispose(), s && this.mcpService.unregisterLeaseElicitationHandler(l);
      const u = this.mcpService.getElicitationRequestForToolCall(l);
      u && (this.logService.debug("[MainThreadCursor] Resolving pending elicitation request with cancel on teardown"), this.mcpService.resolveElicitationRequest(u.id, {
        action: "cancel"
      }));
    }
  }
  $receiveMcpSnapshots(e) {
    this.mcpService.receiveMcpSnapshots(e, {
      source: "extension_host"
    });
  }
  $receiveMcpFileSystemDescriptors(e) {
    this.mcpService.receiveMcpFileSystemDescriptors(e);
  }
  $receiveMcpWorkspaceProjectDir(e) {
    this.mcpService.receiveMcpWorkspaceProjectDir(e);
  }
  $receiveSandboxNetworkFileEntries(e) {
    this.pushRequestContextService.updateSandboxNetworkFileEntries(e);
  }
  $receiveEnvStaticData(e) {
    this.pushRequestContextService.updateEnvStaticData(e), this._logFirstRequestContextCacheWarm("env", {
      workspaceCount: this.workspaceContextService.getWorkspace().folders.length,
      projectDirPresent: e.projectDir.length > 0,
      isWorkingDirHomeDir: e.isWorkingDirHomeDir
    });
  }
  $receiveGitWorkspaceCaches(e) {
    this.pushRequestContextService.updateGitWorkspaceCaches(e);
  }
  _registerRemoteConnectionInstrumentation() {
    const e = this.remoteAgentService.getConnection();
    e && this._register(e.onDidStateChange(t => {
      const n = this._remoteConnectionEventToSnapshot(t);
      this._lastRemoteConnectionEventSnapshot = n;
      const r = {
        remoteName: sLe(e.remoteAuthority) ?? "unknown",
        eventType: n.eventType,
        millisSinceLastIncomingData: n.millisSinceLastIncomingData,
        attempt: n.attempt,
        durationSeconds: n.durationSeconds,
        handled: n.handled
      };
      v5({
        category: "remote.connection",
        message: "Remote connection state changed",
        level: n.eventType === "reconnection_permanent_failure" ? "error" : "info",
        data: r
      });
    }));
  }
  _remoteConnectionEventToSnapshot(e) {
    switch (e.type) {
      case 0:
        return {
          eventType: "connection_lost",
          observedAtMs: Date.now(),
          millisSinceLastIncomingData: e.millisSinceLastIncomingData
        };
      case 1:
        return {
          eventType: "reconnection_wait",
          observedAtMs: Date.now(),
          millisSinceLastIncomingData: e.millisSinceLastIncomingData,
          durationSeconds: e.durationSeconds
        };
      case 2:
        return {
          eventType: "reconnection_running",
          observedAtMs: Date.now(),
          millisSinceLastIncomingData: e.millisSinceLastIncomingData,
          attempt: e.attempt
        };
      case 4:
        return {
          eventType: "connection_gain",
          observedAtMs: Date.now(),
          millisSinceLastIncomingData: e.millisSinceLastIncomingData,
          attempt: e.attempt
        };
      case 3:
        return {
          eventType: "reconnection_permanent_failure",
          observedAtMs: Date.now(),
          millisSinceLastIncomingData: e.millisSinceLastIncomingData,
          attempt: e.attempt,
          handled: e.handled
        };
      default:
        {
          const t = e;
          throw new Error(`Unexpected remote connection event: ${t}`);
        }
    }
  }
  _getRemoteConnectionSnapshot() {
    const e = this.environmentService.remoteAuthority,
      t = this.remoteAgentService.getConnection(),
      n = this._lastRemoteConnectionEventSnapshot;
    return {
      isRemote: e !== void 0,
      remoteName: sLe(e) ?? "local",
      hasConnection: t !== null,
      lastEventType: n?.eventType,
      lastEventAgeMs: n ? Date.now() - n.observedAtMs : void 0,
      millisSinceLastIncomingData: n?.millisSinceLastIncomingData,
      reconnectAttempt: n?.attempt,
      reconnectWaitSeconds: n?.durationSeconds,
      permanentFailureHandled: n?.handled
    };
  }
  _emitIpcMetrics(e, t, n, i) {
    try {
      const r = {
        name: e,
        outcome: n
      };
      this.metricsService.distribution({
        stat: "mcp.ipc.duration_ms",
        value: t,
        tags: r
      }), this.metricsService.increment({
        stat: "mcp.ipc.count",
        tags: r
      }), i !== void 0 && this.metricsService.distribution({
        stat: "mcp.ipc.result_count",
        value: i,
        tags: {
          name: e
        }
      });
    } catch {}
  }
  get _connectionType() {
    return this.environmentService.remoteAuthority ? "remote" : "local";
  }
  _tracedIpc(e, t, n) {
    return this._tracedAsyncIpc(e, async () => t(), n);
  }
  async _tracedAsyncIpc(e, t, n) {
    var i = [];
    try {
      const o = n?.serializableContext ? this._reconstructContext(n.serializableContext, e) : void 0,
        a = mHp(i, qv((o ?? Vh()).withName(e)));
      a.span.setAttribute("mcp.ipc.connection_type", this._connectionType);
      const c = performance.now();
      try {
        const l = await t(),
          u = performance.now() - c;
        if (this._emitIpcMetrics(e, u, "success", Array.isArray(l) ? l.length : void 0), a.span.setAttribute("mcp.ipc.duration_ms", String(u)), n?.spanAttrs) for (const [h, p] of Object.entries(n.spanAttrs)) a.span.setAttribute(h, p);
        return Array.isArray(l) && a.span.setAttribute("mcp.ipc.result_count", String(l.length)), l;
      } catch (l) {
        const u = performance.now() - c;
        throw this._emitIpcMetrics(e, u, "error"), a.span.setAttribute("mcp.ipc.duration_ms", String(u)), a.span.setAttribute("mcp.ipc.error", "true"), l;
      }
    } catch (o) {
      var r = o,
        s = !0;
    } finally {
      gHp(i, r, s);
    }
  }
  async $getMcpSnapshots(e) {
    return this._tracedIpc("main_thread.get_snapshots", () => this.mcpService.getResolvedMcpSnapshots(), {
      serializableContext: e
    });
  }
  async $getMcpSnapshot(e, t) {
    return this._tracedIpc("main_thread.get_snapshot", () => this.mcpService.getResolvedMcpSnapshot(e), {
      spanAttrs: {
        "mcp.ipc.server_identifier": e
      },
      serializableContext: t
    });
  }
  async $getMcpSnapshotTools(e) {
    return this._tracedIpc("main_thread.get_snapshot_tools", () => this.mcpService.getResolvedMcpSnapshotTools(), {
      serializableContext: e
    });
  }
  async $registerMcpLeaseChangeListener() {
    if (this._mcpLeaseChangeListenerRefCount++, this._mcpLeaseChangeListenerRefCount > 1) {
      this._mcpLeaseNotifyActive = !0;
      return;
    }
    this._mcpLeaseChangeListenerDisposable.clear(), this._mcpLeaseNotifyActive = !0;
    const e = this.mcpService.onDidChangeServerStatus(r => {
        this._queueMcpLeaseStatus(r.identifier);
      }),
      t = this.mcpService.onSettingsChanged(() => {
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
        Mk(e, t, n, i);
      }
    };
  }