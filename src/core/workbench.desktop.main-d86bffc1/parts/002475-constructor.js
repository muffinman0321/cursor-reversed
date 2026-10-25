constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F, H, B, G, j, q, z, Y, Z, X, K, Q, te, ee, ne, oe, ce, le, ue, de, pe, fe, me, Ce, ye, ke, Re, Ne, Ke, qe, je, it, Ge, Xe, Be) {
    super(), this.reactiveStorageService = t, this.cursorAuthenticationService = n, this.repositoryService = i, this.logService = r, this.telemetryService = s, this.metricsService = o, this.structuredLogService = a, this.diffingService = c, this.everythingProviderService = l, this.shadowWorkspaceService = u, this.shadowWorkspaceServerService = h, this.aiConnectRequestService = p, this.telemService = g, this.cppEventLoggerService = f, this.tracingService = v, this.abuseService = b, this.serverConfigService = y, this.selectedContextService = w, this.cursorIgnoreService = E, this.mcpService = x, this.mcpProviderService = A, this.actionBadgeService = M, this.aiCodeTrackingService = D, this.analyticsService = L, this.agentExecProviderService = O, this.connectionTokenProviderService = F, this.privateWorkerRestartService = H, this.composerModesService = B, this.composerStorageService = G, this.storageService = j, this.adminSettingsService = q, this.experimentService = z, this.cursorExtensionIsolationService = Y, this.pushRequestContextService = Z, this.cursorHooksService = X, this.traceSpanService = K, this.subagentsService = Q, this.backgroundWorkService = te, this.pluginsProviderService = ee, this.backendEffectiveUserPluginsService = ne, this.fileService = oe, this.commandService = ce, this.cursorRulesService = le, this.agentSkillsService = ue, this.configurationService = de, this.workspaceContextService = pe, this.pathService = fe, this.cursorCredsService = me, this.environmentService = Ce, this.trackedStateSnapshotService = ye, this.canvasService = ke, this.remoteAgentService = Re, this.agentPrivateWorkerService = Ne, this.workspaceCollectionService = Ke, this.workbenchMcpOAuthStoreService = qe, this.mcpProcessSnapshotFanoutService = je, this.clientNumericMetricsService = Ge, this._everythingProviderId = zn(), this._broadcastMcpProviderIds = new Set(), this._ownedMcpProviders = new fo(), this._isDisposed = !1, this._cursorRulesProviderRegistered = !1, this._subagentsProviderRegistered = !1, this._backgroundShellProviderRegistered = !1, this._backgroundShellProviderGeneration = 0, this._backgroundShellKillerDisposable = this._register(new on()), this._backgroundShellOpenerDisposable = this._register(new on()), this._pluginsProviderRegistered = !1, this._cursorExtensionIsolationEnabledCache = !1, this._sentFeatureGates = new Map(), this._canvasServerProviderDisposable = this._register(new on()), this._rendererHealthDiagnosticsBufferDisposable = this._register(new on()), this._requestContextCacheWarmStartTimes = new Map([["rules", performance.now()], ["agentSkills", performance.now()], ["env", performance.now()]]), this._requestContextCacheWarmLogged = new Set(), this._extHostEventLoggerDisposable = this._register(new on()), this._codeAnalyticsListenerDisposable = this._register(new on()), this._streamIdToAsyncReturnQueue = new Map(), this._sharedConnectStreamIdToAsyncReturnQueue = new Map(), this._sharedConnectStreamIdToAbortController = new Map(), this._streamIdToTransportMeta = new Map(), this._canvasServerProviderRegistered = !1, this._agentExecProviderHandleDisposable = this._register(new on()), this._agentExecHandlers = new Map(), this._agentExecPermissionListeners = this._register(new fo()), this._composerExecSessions = new F4b(), this._agentExecStreamControllers = new Map(), this._agentExecLocalRunCallbacks = new Map(), this._dedicatedLocalRunCallbacks = new Map(), this._dedicatedLocalRunMetadata = new Map(), this._localAgentRuntimeProviderRegistered = !1, this._localAgentRuntimeHandlerDisposable = this._register(new on()), this._localAgentControlledExecManagers = new Map(), this._connectionTokenProviderDisposable = this._register(new We()), this._privateWorkerRestartProviderRegistration = this._register(new on()), this._mcpLeaseChangeListenerDisposable = this._register(new on()), this._mcpLeaseChangeListenerRefCount = 0, this._mcpLeaseNotifyActive = !1, this._mcpLeaseNotifyFlushScheduled = !1, this._pendingMcpLeaseFull = !1, this._pendingMcpLeaseServerIds = new Set(), this._pendingMcpSnapshotFull = !1, this._pendingMcpSnapshotIds = new Set(), this._windowShutdownWatcher = this._register(new h3h(Be)), it.ensureWatchdog();
    const dt = e.getProxy(og.ExtHostCursor);
    this._proxy = dt, this._rpcProtocol = e, this._syncUnresponsiveExtHostEnhancedDiagnosticsBuffering(), this._registerRemoteConnectionInstrumentation(), this._testBackendUrlOverride = this.environmentService.testBackendUrl;
    const et = this._register(this.reactiveStorageService.createScoped(this));
    et.createImplicitEffect(() => {
      let ht = this.cursorCredsService.getCredentials();
      this._testBackendUrlOverride && (ht = {
        ...ht,
        backendUrl: this._testBackendUrlOverride
      }), this._proxy.$changeCursorCreds(ht);
    }), this._register(It.fromObservableLight(this.repositoryService.indexingData)(() => {
      this._proxy.$changePreferredEmbeddingModel(this.repositoryService.indexingData.get().preferredEmbeddingModel);
    })), this._register(this.cursorIgnoreService.onDidCursorIgnoreChange(() => {
      this._proxy.$triggerCursorIgnoredFilesChange();
    })), this._register(this.cursorHooksService.onDidHooksChange(async () => {
      this._proxy.$onDidChangeHooks(await this.$getConfiguredHooks());
    })), this._register(this.serverConfigService.onDidRefreshServerConfig(() => {
      this._proxy.$changeTraceSampleRate(this.traceSpanService.getSampleRate(), this.traceSpanService.getInternalExtHostSampleRate());
    })), this._proxy.$changeTraceSampleRate(this.traceSpanService.getSampleRate(), this.traceSpanService.getInternalExtHostSampleRate()), this._register(this.traceSpanService.onDidChangeLiveRequestTraceRecording(ht => {
      this._proxy.$setLiveRequestTraceRecording(ht);
    })), this._proxy.$setLiveRequestTraceRecording(this.traceSpanService.isLiveRequestTraceRecording());
    let Qe = this.cursorAuthenticationService.privacyMode(),
      lt = this.cursorAuthenticationService.granularPrivacyModeRawEnum();
    this._proxy.$changePrivacyMode(Qe), this._proxy.$changePrivacyModeEnum(lt), this._register(this.cursorAuthenticationService.onDidPotentiallyChangePrivacyMode(ht => {
      ht !== Qe && (this._proxy.$changePrivacyMode(ht), Qe = ht), this.cursorAuthenticationService.granularPrivacyModeRawEnum() !== lt && (this._proxy.$changePrivacyModeEnum(this.cursorAuthenticationService.granularPrivacyModeRawEnum()), lt = this.cursorAuthenticationService.granularPrivacyModeRawEnum());
    })), this._register(this.cursorAuthenticationService.onDidChangeSnippetLearningEligibility(ht => {
      this._proxy.$changeSnippetLearningEligibility(ht);
    })), et.onChangeEffect({
      onChange: () => {
        this._proxy.$changeFileSyncClientEnabled(this.reactiveStorageService.applicationUserPersistentStorage.isFileSyncClientEnabled), this._proxy.$changeCppEnabled(this.reactiveStorageService.applicationUserPersistentStorage.cppEnabled), this._proxy.$changeCppConfig(this.reactiveStorageService.applicationUserPersistentStorage.cppConfig), this._proxy.$changeMembershipType(this.reactiveStorageService.applicationUserPersistentStorage.membershipType);
      },
      deps: [() => this.reactiveStorageService.applicationUserPersistentStorage.isFileSyncClientEnabled, () => this.reactiveStorageService.applicationUserPersistentStorage.cppEnabled, () => this.reactiveStorageService.applicationUserPersistentStorage.cppConfig, () => this.reactiveStorageService.applicationUserPersistentStorage.membershipType]
    });
    const xe = 10;
    this._streamQueueDebugLogIntervalId = rn.setInterval(() => {
      const ht = Array.from(this._streamIdToAsyncReturnQueue, ([Wt, Ht]) => {
          const Pt = this._streamIdToTransportMeta.get(Wt);
          return {
            streamId: Wt,
            service: Pt?.service ?? "unknown",
            methodName: Pt?.method ?? "unknown",
            reqId: Pt?.requestId ?? "not-found",
            queueSize: Ht.size
          };
        }).filter(Wt => Wt.queueSize >= xe),
        Ot = Array.from(this._sharedConnectStreamIdToAsyncReturnQueue, ([Wt, Ht]) => ({
          streamId: Wt,
          service: "shared_connect_transport",
          methodName: "shared_stream",
          reqId: "not-found",
          queueSize: Ht.size
        })).filter(Wt => Wt.queueSize >= xe),
        Tt = [...ht, ...Ot];
      Tt.length > 0 && this.structuredLogService.debug("transport", "Stream return queues above debug threshold", {
        queueSizeThreshold: xe,
        entries: Tt
      });
    }, 10 * 1e3), this.loginListener = async ht => {
      this._invalidateManagedSkillsCache(), this._proxy.$changeActiveTeamId(this.cursorAuthenticationService.getTeamId()), this._proxy.$changeCursorAuthToken(await this.cursorAuthenticationService.getAccessToken());
    }, this.cursorAuthenticationService.addLoginChangedListener(this.loginListener), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => this.reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamId, () => this.reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds],
      onChange: () => {
        this._invalidateManagedSkillsCache(), this._proxy.$changeActiveTeamId(this.cursorAuthenticationService.getTeamId());
      }
    })), this._register(this.pluginsProviderService.onDidPluginsChange(() => {
      this.backendEffectiveUserPluginsService.invalidateCache();
    })), this._register(this.pluginsProviderService.onDidPluginsChangeWithoutRefetch(() => {
      this.backendEffectiveUserPluginsService.invalidateCache();
    })), this._register(this.repositoryService.onDidRequestRepoIndex(ht => {
      this._proxy.$triggerCursorIndex(ht);
    })), this._register(this.repositoryService.onDidRequestRepoInterrupt(ht => {
      this._proxy.$triggerCursorInterrupt(ht);
    })), this._proxy.$changeIndexingGrepEnabled(this.repositoryService.indexingGrepEnabled);
    const rt = this._register(Rh(this.storageService, "thirdPartyExtensibilityEnabled"));
    this._register(KO(rt, () => {
      this._proxy.$changeThirdPartyExtensibilityEnabled(rt.get() ?? !0);
    })), this._proxy.$changeThirdPartyExtensibilityEnabled(rt.get() ?? !0);
    const Ue = () => {
      const Ot = this.cursorAuthenticationService.getTeamId() ? this.adminSettingsService.getCached().allowUserLocalPluginImports !== !1 : !0;
      this._proxy.$changeAllowUserLocalPluginImports(Ot);
    };
    this._register(this.adminSettingsService.onDidChange(() => {
      Ue();
    })), Ue(), this._register(this.mcpProviderService.onDidChangeProviders(() => {
      if (this._isDisposed) return;
      const ht = this.mcpProviderService.getAllProviders(),
        Ot = new Set(ht.map(Tt => Tt.id));
      for (const Tt of ht) this._broadcastMcpProviderIds.has(Tt.id) || (this._broadcastMcpProviderIds.add(Tt.id), this._proxy.$registerMcpProvider({
        id: Tt.id,
        name: Tt.name,
        featureGateName: Tt.featureGateName,
        instructions: Tt.instructions
      }));
      for (const Tt of Array.from(this._broadcastMcpProviderIds)) Ot.has(Tt) || (this._broadcastMcpProviderIds.delete(Tt), this._proxy.$onDidUnregisterMcpProvider(Tt));
    })), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => this.reactiveStorageService.applicationUserPersistentStorage.composerState.useLegacyTerminalTool],
      onChange: ({
        deps: ht,
        prevDeps: Ot
      }) => {
        const Tt = ht[0] ?? !1,
          Wt = Ot?.[0] ?? !1;
        Tt !== Wt && this._proxy.$changeUseLegacyTerminalTool(Tt);
      }
    })), this._register(this.telemService.onDidChangeCppSessionId(ht => {
      this._proxy.$updateCppSessionId({
        workspaceId: this.workspaceContextService.getWorkspace().id,
        sessionId: ht
      });
    })), this._proxy.$updateCppSessionId({
      workspaceId: this.workspaceContextService.getWorkspace().id,
      sessionId: this.telemService.getCurrentSessionId()
    }), this._register(this.telemService.onDidChangeCppTelemEnabled(ht => {
      this._proxy.$updateCppTelemEnabled(ht);
    })), this._proxy.$updateCppTelemEnabled(this.telemService.canWeTrackTelem), this._register(this.tracingService.onProcessConfigUpdate(this._proxy.$processConfigUpdate)), this._proxy.$changeConfigVersion(this.serverConfigService.cachedServerConfig.configVersion), this._register(this.serverConfigService.onDidRefreshServerConfig(() => {
      this._proxy.$changeConfigVersion(this.serverConfigService.cachedServerConfig.configVersion);
    }));
    const mt = () => {
      this._proxy.$setCommonMetricTags({
        ...this.metricsService.getCommonTags(),
        "user.is_dev": String(this.serverConfigService.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1)
      });
    };
    mt(), this._register(this.serverConfigService.onDidRefreshServerConfig(() => {
      mt();
    })), this._register(Xe.onDidChange(() => {
      mt();
    }));
    const at = this._register(new We());
    this._register(this.storageService.onDidChangeValue(-1, "cursor/unifiedAppLayout", at)(() => {
      mt();
    })), this._register(this.storageService.onDidChangeValue(-1, pWe, at)(() => {
      mt();
    })), this._register(this.configurationService.onDidChangeConfiguration(ht => {
      (ht.affectsConfiguration(gxt) || ht.affectsConfiguration(fxt)) && mt();
    }));
    const Je = this.remoteAgentService.getConnection();
    Je && this._register(Je.onDidStateChange(() => {
      mt();
    })), this._register(this.experimentService.onDidChangeGates(ht => {
      (!ht.changedGates || ht.changedGates.has("unresponsive_ext_host_enhanced_attachments")) && this._syncUnresponsiveExtHostEnhancedDiagnosticsBuffering(), this._sendFeatureGateSnapshot(), this._proxy.$notifyExperimentChanges(ht.changedGates ? Array.from(ht.changedGates) : void 0, ht.changedExperiments ? Array.from(ht.changedExperiments) : void 0, ht.changedConfigs ? Array.from(ht.changedConfigs) : void 0, this.experimentService.getOverridesForHeader());
    })), this._sendFeatureGateSnapshot(), this._proxy.$notifyExperimentChanges([], [], [], this.experimentService.getOverridesForHeader()), this._cursorExtensionIsolationEnabledCache = this.cursorExtensionIsolationService.getCursorExtensionsIsolationEnabled();
  }
  _sendFeatureGateSnapshot() {
    if (!this.experimentService.isInitialized()) return;
    const e = {};
    let t = !1;
    for (const n of Object.keys(KLe)) {
      const i = this.experimentService.checkFeatureGate(n, {
        disableExposureLog: !0
      });
      this._sentFeatureGates.get(n) !== i && (this._sentFeatureGates.set(n, i), e[n] = i, t = !0);
    }
    t && this._proxy.$notifyFeatureGateSnapshot(e);
  }
  _isUnresponsiveExtHostEnhancedDiagnosticsEnabled() {
    try {
      return this.experimentService.checkFeatureGate("unresponsive_ext_host_enhanced_attachments", {
        disableExposureLog: !0
      });
    } catch (e) {
      return this.logService.warn("[MainThreadCursor] Failed to check unresponsive extension host enhanced attachments gate", e), !1;
    }
  }
  _syncUnresponsiveExtHostEnhancedDiagnosticsBuffering() {
    if (this._isUnresponsiveExtHostEnhancedDiagnosticsEnabled()) {
      this._rendererHealthDiagnosticsBufferDisposable.value === void 0 && (this._rendererHealthDiagnosticsBufferDisposable.value = QEy());
      return;
    }
    this._rendererHealthDiagnosticsBufferDisposable.clear(), ZEy();
  }
  _logFirstRequestContextCacheWarm(e, t) {
    if (!this.pushRequestContextService.getPushRequestContextEnabled() || this._requestContextCacheWarmLogged.has(e)) return;
    this._requestContextCacheWarmLogged.add(e);
    const n = this._requestContextCacheWarmStartTimes.get(e) ?? performance.now();
    this.structuredLogService.info("agent_exec", `${uIy} First request-context cache warm completed`, {
      vscodeSessionId: this.telemetryService.sessionId,
      cacheName: e,
      latencyMs: performance.now() - n,
      ...t
    });
  }
  dispose() {
    this._isDisposed = !0, this._connectTransportGeneration !== void 0 && (this.aiConnectRequestService.markTransportUnavailable(this._connectTransportGeneration), this._connectTransportGeneration = void 0), this._mcpLeaseChangeListenerRefCount = 0, this._mcpLeaseNotifyActive = !1, this._mcpLeaseChangeListenerDisposable.clear(), this._backgroundShellProviderRegistered && this.backgroundWorkService.replaceShellWorkSnapshot([]), this._unregisterCanvasServerProvider(), this._backgroundShellKillerDisposable.clear(), this._backgroundShellOpenerDisposable.clear(), this._backgroundShellProviderRegistered = !1, this._backgroundShellProviderGeneration++, super.dispose(), this.cursorAuthenticationService.removeLoginChangedListener(this.loginListener), this._streamQueueDebugLogIntervalId !== void 0 && (rn.clearInterval(this._streamQueueDebugLogIntervalId), this._streamQueueDebugLogIntervalId = void 0);
    for (const [e, t] of this._agentExecStreamControllers) t.q.error(new __o(`MainThreadCursor disposed while stream ${e} was active`));
    this._agentExecStreamControllers.clear();
    for (const [e, t] of this._streamIdToAsyncReturnQueue) t.error(new Wo(`MainThreadCursor disposed while stream ${e} was active`, ps.Canceled));
    this._streamIdToAsyncReturnQueue.clear();
    for (const [e, t] of this._sharedConnectStreamIdToAsyncReturnQueue) t.error(new Wo(`MainThreadCursor disposed while shared stream ${e} was active`, ps.Canceled));
    this._sharedConnectStreamIdToAsyncReturnQueue.clear();
    for (const e of this._sharedConnectStreamIdToAbortController.values()) e.abort();
    this._sharedConnectStreamIdToAbortController.clear(), this._streamIdToTransportMeta.clear();
    for (const e of this._ownedMcpProviders.keys()) this._broadcastMcpProviderIds.delete(e);
    this._ownedMcpProviders.dispose(), this.everythingProviderService.unregisterEverythingProviderById(this._everythingProviderId);
  }
  async $onDidChangeIndexingStatus(e) {
    this.repositoryService.fireOnDidChangeIndexingStatus(e);
  }
  async $unregisterOnDidChangeIndexingStatus() {
    this.repositoryService.unregisterOnDidChangeIndexingStatus();
  }
  async $triggerRefreshCursorAuthToken() {
    await this.cursorAuthenticationService.refreshAuthentication();
  }
  async $triggerCursorIgnoredFilesChange() {
    this._proxy.$triggerCursorIgnoredFilesChange();
  }
  async $registerExtHostEventLogger() {
    this._extHostEventLoggerDisposable.value = this.cppEventLoggerService.registerExtHostEventLogger({
      recordExtHostEvent: e => this._proxy.$recordExtHostEvent(e),
      forceFlush: () => this._proxy.$forceFlushExtHostEventLogger()
    });
  }
  async $unregisterExtHostEventLogger() {
    this._extHostEventLoggerDisposable.clear();
  }
  async $registerCodeAnalyticsListener() {
    this._codeAnalyticsListenerDisposable.value = this.aiCodeTrackingService.registerCodeAnalyticsListener({
      acceptedSuggestion: e => this._proxy.$acceptedSuggestion(e),
      generatedSuggestion: e => this._proxy.$generatedSuggestion(e)
    });
  }
  async $unregisterCodeAnalyticsListener() {
    this._codeAnalyticsListenerDisposable.clear();
  }
  async $registerIndexProvider() {
    const e = () => this._proxy.$getIndexProviderGetGlobalStatus(),
      t = g => this._proxy.$getIndexProviderGetStatus(g),
      n = g => this._proxy.$getIndexProviderGetIndexingProgress(g),
      i = g => this._proxy.$getIndexProviderGetCurrentJobs(g),
      r = () => this._proxy.$getIndexProviderGetCodebases(),
      s = () => this._proxy.$getIndexProviderGetHighLevelFolderDescription(),
      o = () => this._proxy.$getIndexProviderGetEmbeddableFilesPath(),
      a = () => this._proxy.$getIndexProviderGetRepoInfo(),
      c = () => this._proxy.$getIndexProviderGetQueryOnlyRepoInfo(),
      l = () => this._proxy.$getIndexProviderGetPathEncryptionKey(),
      u = g => this._proxy.$getIndexProviderEncryptPaths(g),
      h = g => this._proxy.$getIndexProviderDecryptPaths(g),
      p = g => this._proxy.$getIndexProviderCompileGlobFilter(g);
    this.repositoryService.registerIndexingProvider({
      getGlobalStatus: e,
      getStatus: t,
      getIndexingProgress: n,
      getCurrentJobs: i,
      getHighLevelFolderDescription: s,
      getRepoInfo: a,
      getQueryOnlyRepoInfo: c,
      getEmbeddableFilesPath: o,
      getPathEncryptionKey: l,
      encryptPaths: u,
      decryptPaths: h,
      compileGlobFilter: p,
      getCodebases: r
    });
  }
  async $unregisterIndexProvider() {
    this.repositoryService.unregisterIndexingProvider();
  }
  async $registerMetricsProvider() {
    this.metricsService.registerMetricsProvider({
      batch: e => {
        e.length !== 0 && this._proxy.$notifyMetricsProviderBatch(e);
      },
      flush: () => this._proxy.$flushMetricsProvider()
    });
  }
  async $registerStructuredLogProvider() {
    const e = (r, s, o) => {
        this._proxy.$getStructuredLogProviderDebug(r, s, o);
      },
      t = (r, s, o) => {
        this._proxy.$getStructuredLogProviderInfo(r, s, o);
      },
      n = (r, s, o) => {
        this._proxy.$getStructuredLogProviderWarn(r, s, o);
      },
      i = (r, s, o, a) => {
        this._proxy.$getStructuredLogProviderError(r, s, o, a);
      };
    this.structuredLogService.registerProvider({
      debug: e,
      info: t,
      warn: n,
      error: i
    });
  }
  async $unregisterStructuredLogProvider() {
    this.structuredLogService.unregisterProvider();
  }
  $logStructuredDebug(e, t, n, i) {
    this.structuredLogService.debug(e, t, n, i);
  }
  $logStructuredInfo(e, t, n, i) {
    this.structuredLogService.info(e, t, n, i);
  }
  $logStructuredWarn(e, t, n, i) {
    this.structuredLogService.warn(e, t, n, i);
  }
  $logStructuredError(e, t, n, i, r) {
    const s = n ? hFt(n) : void 0;
    this.structuredLogService.error(e, t, s, i, r);
  }
  async $callShadowServer(e, t, n) {
    try {
      const i = this.shadowWorkspaceServerService.getServer(),
        s = i[e].bind(i),
        a = S9p.methods[e].I.fromBinary(t.buffer),
        c = new AbortController();
      n.isCancellationRequested ? c.abort() : n.onCancellationRequested(() => {
        c.abort();
      });
      const l = await s(a, {
        signal: c.signal
      });
      return Ai.wrap(l.toBinary());
    } catch (i) {
      throw console.error("Error in $callShadowServer", i, i.stack), this.logService.error("Error in $callShadowServer", i, i.stack), i;
    }
  }
  async $registerShadowServerProvider() {
    const e = this.shadowWorkspaceService.getServerSocketPath();
    e && (await this._proxy.$getShadowServerProviderStart(e));
  }
  async $unregisterShadowServerProvider() {}
  async $unregisterMetricsProvider() {
    this.metricsService.unregisterMetricsProvider();
  }
  async $registerEditHistoryProvider() {}
  async $unregisterEditHistoryProvider() {}
  extractRequestIdFromHeaders(e) {
    if (e) {
      if (e instanceof Headers) return e.get("X-Request-ID") || e.get("x-request-id") || void 0;
      if (typeof e == "object" && !Array.isArray(e)) {
        const t = e;
        return t["X-Request-ID"] || t["x-request-id"] || t["request-id"] || void 0;
      }
      if (Array.isArray(e)) return e.find(([n]) => n === "X-Request-ID" || n === "x-request-id" || n === "request-id")?.[1];
    }
  }
  async $streamAiConnect(e, t, n, i, r, s, o) {
    const a = e.typeName;
    if (!iHp(a)) throw new Error(`Service not recognized by the Connect transport: ${a}`);
    const c = zn(),
      l = this.extractRequestIdFromHeaders(r);
    this._streamIdToTransportMeta.set(c, {
      service: e.typeName,
      method: t.name,
      requestId: l
    }), this.structuredLogService.debug("transport", "Initiating stream AI connect", {
      service: e.typeName,
      method: t.name,
      streamId: c,
      requestId: l ?? "not-found",
      timeoutMs: String(i ?? "undefined"),
      hasSignal: String(!!n),
      hasContextValues: String(!!o)
    });
    const u = i ?? Vns,
      h = new ATe(u, {
        maxQueueSize: qns,
        onOverflow: (M, D) => new Wo(`AI Connect transport stream ${c} buffered ${M} unread chunks (max ${D}); consumer is too slow.`, ps.ResourceExhausted)
      });
    this._streamIdToAsyncReturnQueue.set(c, h);
    const p = new So(),
      g = () => {
        this.structuredLogService.info("transport", "Stream cancelled via abort signal", {
          streamId: c,
          requestId: l ?? "not-found",
          service: e.typeName,
          method: t.name
        }), p.cancel(), h.error(new Wo(`Stream ${c} cancelled via abort signal`, ps.Canceled)), this._streamIdToAsyncReturnQueue.delete(c), this._proxy.$cancelAiConnectTransportStreamChunk(c);
      };
    n?.addEventListener("abort", g), n?.aborted && g(), (async () => {
      const M = this.experimentService.checkFeatureGate("ai_connect_stream_encode_yield", {
        disableExposureLog: !1
      });
      let D = 0;
      for await (const L of s) {
        if (p.token.isCancellationRequested) {
          console.info("stopped pushing. Cancelled in $streamAiConnect (aiRequestServiceTransport)");
          break;
        }
        let O;
        try {
          const F = new t.I(L);
          O = Ai.wrap(F.toBinary());
        } catch (F) {
          const H = new Wo(`Serialization error in ${t.I.typeName}`, ps.Internal, void 0, void 0, F);
          this.structuredLogService.error("transport", "Message serialization error in stream", F instanceof Error ? F : void 0, {
            service: e.typeName,
            method: t.name,
            streamId: c,
            requestId: l ?? "not-found",
            typeName: t.I.typeName,
            errorMessage: String(F)
          }), h.error(H);
          break;
        }
        this._proxy.$pushAiConnectTransportStreamChunk(O, c, i).catch(F => {
          this.structuredLogService.error("transport", "Error pushing stream chunk", F instanceof Error ? F : void 0, {
            service: e.typeName,
            method: t.name,
            streamId: c,
            requestId: l ?? "not-found",
            errorMessage: String(F),
            stack: F?.stack?.substring(0, 500)
          }), h.error(F);
        }), M && (D += O.byteLength, D >= aIy && (D = 0, await $l(0)));
      }
      this._proxy.$endAiConnectTransportStreamChunk(c);
    })();
    const f = M => {
      h.error(M), this._streamIdToAsyncReturnQueue.delete(c), this._streamIdToTransportMeta.delete(c), n?.removeEventListener("abort", g), p.dispose(!0);
    };
    let v;
    try {
      v = await this._proxy.$callAiConnectTransportProviderStream(c, a, fHp(t.name), i, r, o, p.token);
    } catch (M) {
      throw f(M instanceof Error ? M : new Error(String(M))), M;
    }
    const b = this._streamIdToAsyncReturnQueue,
      y = this.experimentService.checkFeatureGate("ai_connect_stream_decode_yield", {
        disableExposureLog: !1
      }),
      w = async function* () {
        try {
          let M = 0;
          for await (const D of h) {
            if (p.token.isCancellationRequested) continue;
            yield t.O.fromBinary(D.buffer), y && (M += D.buffer.byteLength, M >= cIy && (M = 0, await $l(0)));
          }
        } catch (M) {
          throw M;
        } finally {
          b.delete(c), n?.removeEventListener("abort", g), p.dispose(!0);
        }
      },
      E = Tvt.fromBinary(v.buffer);
    if (E.isError) {
      const M = JSON.parse(E.connectError);
      if (this.isProbablyAConnectError(M)) {
        const L = new Wo(M.rawMessage, M.code, M.metadata, M.details, M.cause);
        this.restoreUInt8ArrayNess(L);
        const O = this.extractDebugFromDetails(M.details);
        throw this.logConnectTransportError("Connect error in stream AI connect", L, {
          service: e.typeName,
          method: t.name,
          streamId: c,
          requestId: l ?? "not-found",
          code: M.code,
          errorName: M.name,
          errorMessage: M.message,
          errorDetailsCount: Array.isArray(M.details) ? M.details.length : void 0,
          errorDetailsDebug: O,
          causeCode: M.cause?.code,
          causeSyscall: M.cause?.syscall,
          causeErrno: M.cause?.errno,
          timeoutMs: String(i ?? "undefined")
        }), f(L), L;
      }
      this.structuredLogService.error("transport", "Generic error in connect call", void 0, {
        service: e.typeName,
        method: t.name,
        streamId: c,
        requestId: l ?? "not-found",
        connectError: E.connectError.substring(0, 500)
      });
      const D = new Error("Error in the connect call." + E.connectError);
      throw f(D), D;
    }
    const x = Obr(E.header),
      A = Obr(E.trailer);
    return this.structuredLogService.info("transport", "Stream AI connect setup successful", {
      service: e.typeName,
      method: t.name,
      streamId: c,
      requestId: l ?? "not-found",
      timeoutMs: String(i ?? "undefined")
    }), {
      stream: !0,
      service: e,
      method: t,
      message: w(),
      header: x,
      trailer: A
    };
  }
  async $pushAiConnectTransportStreamChunk(e, t) {
    return this.$pushAiConnectTransportStreamChunkBatch([e], t);
  }
  async $pushAiConnectTransportStreamChunkBatch(e, t) {
    const n = this._streamIdToAsyncReturnQueue.get(t),
      i = this._streamIdToTransportMeta.get(t);
    if (n) {
      for (const r of e) n.push(r);
      return {
        success: !0
      };
    } else return this.structuredLogService.warn("transport", "Received chunk for unknown stream", {
      streamId: t,
      service: i?.service,
      method: i?.method,
      requestId: i?.requestId ?? "not-found"
    }), {
      success: !1
    };
  }
  async $endAiConnectTransportStreamChunk(e) {
    const t = this._streamIdToAsyncReturnQueue.get(e),
      n = this._streamIdToTransportMeta.get(e);
    t ? (t.end(), this._streamIdToAsyncReturnQueue.delete(e), this.structuredLogService.info("transport", "Stream completed successfully", {
      streamId: e,
      service: n?.service,
      method: n?.method,
      requestId: n?.requestId ?? "not-found"
    })) : this.structuredLogService.warn("transport", "End called for unknown stream", {
      streamId: e,
      service: n?.service,
      method: n?.method,
      requestId: n?.requestId ?? "not-found"
    }), this._streamIdToTransportMeta.delete(e);
  }
  async $pushSharedConnectTransportStreamChunk(e, t) {
    const n = this._sharedConnectStreamIdToAsyncReturnQueue.get(t);
    return n ? (n.push(e), {
      success: !0
    }) : (this.structuredLogService.warn("transport", "Received shared connect chunk for unknown stream", {
      streamId: t
    }), {
      success: !1
    });
  }
  async $endSharedConnectTransportStreamChunk(e) {
    const t = this._sharedConnectStreamIdToAsyncReturnQueue.get(e);
    t ? (t.end(), this._sharedConnectStreamIdToAsyncReturnQueue.delete(e), this.structuredLogService.info("transport", "Shared stream completed successfully", {
      streamId: e
    })) : this.structuredLogService.warn("transport", "Shared stream end called for unknown stream", {
      streamId: e
    }), this._sharedConnectStreamIdToAbortController.delete(e);
  }
  async $cancelSharedConnectTransportStreamChunk(e) {
    const t = this._sharedConnectStreamIdToAsyncReturnQueue.get(e);
    t && (t.end(), this._sharedConnectStreamIdToAsyncReturnQueue.delete(e)), this._sharedConnectStreamIdToAbortController.get(e)?.abort(), this._sharedConnectStreamIdToAbortController.delete(e);
  }
  async $endSharedConnectTransportReportError(e, t) {
    const n = this._sharedConnectStreamIdToAsyncReturnQueue.get(e);
    n && (n.error(t instanceof Error ? t : new Error(String(t))), this._sharedConnectStreamIdToAsyncReturnQueue.delete(e)), this._sharedConnectStreamIdToAbortController.delete(e);
  }
  isProbablyAConnectError(e) {
    return "name" in e && "rawMessage" in e && "code" in e && e.name === "ConnectError";
  }
  extractDebugFromDetails(e) {
    if (!e) return;
    let t = e;
    if (typeof e == "string") try {
      t = JSON.parse(e);
    } catch {
      return;
    }
    if (Array.isArray(t) && t.length > 0 && t[0]?.debug) try {
      const n = JSON.stringify(t[0].debug);
      return n !== void 0 && n.length > uVt ? n.slice(0, uVt) : n;
    } catch {
      return;
    }
  }
  isSerializedErrorDetails(e) {
    if (!e || typeof e != "object") return !1;
    const t = e;
    return ("error" in t || "details" in t || "isExpected" in t) && !("type" in t && "value" in t);
  }
  restoreUInt8ArrayNess(e) {
    e.details = e.details.map(t => {
      if (this.isSerializedErrorDetails(t)) try {
        return Mb.fromJson(t, {
          ignoreUnknownFields: !0
        });
      } catch (i) {
        this.structuredLogService.warn("transport", "Failed to rehydrate ErrorDetails from serialized connect detail", {
          hasErrorField: String("error" in t),
          hasDetailsField: String("details" in t),
          hasIsExpectedField: String("isExpected" in t),
          rehydrationErrorMessage: i instanceof Error ? i.message : String(i)
        });
      }
      const n = "value" in t && t.value instanceof Uint8Array;
      if ("value" in t && n === !1) {
        const i = Object.values(t.value);
        t.value = Uint8Array.from(i);
      }
      return t;
    });
  }
  getAgentWebSocketDiagnostics(e) {
    if (e === null || typeof e != "object") return {};
    const t = e.agentWebSocketDiagnostics;
    if (t === null || typeof t != "object") return {};
    const n = ["agentWsPhase", "agentWsCloseCode", "agentWsCloseCategory", "agentWsCloseReason", "agentWsOutboundStage", "agentWsElapsedMs", "agentWsClientMessagesQueued", "agentWsClientPayloadBytesQueued"],
      i = {};
    for (const r of n) {
      const s = t[r];
      typeof s == "string" && (i[r] = s.slice(0, 128));
    }
    return i;
  }
  logConnectTransportError(e, t, n) {
    switch (mko(t)) {
      case "debug":
        this.structuredLogService.debug("transport", e, n);
        return;
      case "warn":
        this.structuredLogService.warn("transport", e, n);
        return;
      default:
        this.structuredLogService.error("transport", e, t instanceof Error ? t : void 0, n);
    }
  }
  async $endAiConnectTransportReportError(e, t, n) {
    const i = this._streamIdToAsyncReturnQueue.get(e);
    let r;
    this.isProbablyAConnectError(t) ? (r = new Wo(t.rawMessage, t.code, t.metadata, t.details), this.restoreUInt8ArrayNess(r)) : r = sIy(t);
    const s = this._streamIdToTransportMeta.get(e);
    if (n !== !0) {
      const o = this.extractDebugFromDetails(r.details),
        a = this.extractDebugFromDetails(t?.details);
      this.logConnectTransportError("Stream error reported from extension host", r, {
        streamId: e,
        service: s?.service,
        method: s?.method,
        requestId: s?.requestId ?? "not-found",
        hasQueue: String(!!i),
        isConnectError: String(this.isProbablyAConnectError(t)),
        errorCode: r.code,
        errorMessage: r.message || t?.rawMessage,
        errorDetailsCount: Array.isArray(r.details) ? r.details.length : void 0,
        errorDetailsDebug: o,
        originalErrorMessage: t?.message,
        originalErrorDetailsCount: Array.isArray(t?.details) ? t.details.length : void 0,
        originalErrorDetailsDebug: a,
        errorStack: r.stack,
        originalErrorStack: t?.stack,
        causeCode: r.cause?.code,
        causeSyscall: r.cause?.syscall,
        causeErrno: String(r.cause?.errno),
        ...this.getAgentWebSocketDiagnostics(t)
      });
    }
    i && r !== void 0 && i.error(r), this._streamIdToAsyncReturnQueue.delete(e), this._streamIdToTransportMeta.delete(e);
  }