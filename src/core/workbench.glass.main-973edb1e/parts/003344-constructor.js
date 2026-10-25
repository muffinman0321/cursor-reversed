constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M, N, O, U, j, $, H, W, z, K, G, Y, Q, X, ee, te, ie, re, se, oe, le, ce, ae, de, ue, pe, me, fe, be, ge, _e, Ee, ye, Te, Ce) {
    super(), this.reactiveStorageService = e, this.cursorAuthenticationService = n, this.repositoryService = i, this.logService = r, this.telemetryService = s, this.metricsService = o, this.structuredLogService = a, this.diffingService = l, this.everythingProviderService = c, this.shadowWorkspaceService = u, this.shadowWorkspaceServerService = d, this.aiConnectRequestService = h, this.telemService = p, this.cppEventLoggerService = f, this.tracingService = g, this.abuseService = _, this.serverConfigService = b, this.selectedContextService = y, this.cursorIgnoreService = S, this.mcpService = k, this.mcpProviderService = w, this.actionBadgeService = T, this.aiCodeTrackingService = I, this.analyticsService = A, this.agentExecProviderService = P, this.connectionTokenProviderService = M, this.privateWorkerRestartService = N, this.composerModesService = O, this.composerStorageService = U, this.storageService = j, this.adminSettingsService = $, this.experimentService = H, this.cursorExtensionIsolationService = W, this.pushRequestContextService = z, this.cursorHooksService = K, this.traceSpanService = G, this.subagentsService = Y, this.backgroundWorkService = Q, this.pluginsProviderService = X, this.backendEffectiveUserPluginsService = ee, this.fileService = te, this.commandService = ie, this.cursorRulesService = re, this.agentSkillsService = se, this.configurationService = oe, this.workspaceContextService = le, this.pathService = ce, this.cursorCredsService = ae, this.environmentService = de, this.trackedStateSnapshotService = ue, this.canvasService = pe, this.remoteAgentService = me, this.agentPrivateWorkerService = fe, this.workspaceCollectionService = be, this.workbenchMcpOAuthStoreService = ge, this.mcpProcessSnapshotFanoutService = _e, this.clientNumericMetricsService = ye, this._everythingProviderId = xi(), this._broadcastMcpProviderIds = new Set(), this._ownedMcpProviders = new ua(), this._isDisposed = !1, this._cursorRulesProviderRegistered = !1, this._subagentsProviderRegistered = !1, this._backgroundShellProviderRegistered = !1, this._backgroundShellProviderGeneration = 0, this._backgroundShellKillerDisposable = this._register(new ei()), this._backgroundShellOpenerDisposable = this._register(new ei()), this._pluginsProviderRegistered = !1, this._cursorExtensionIsolationEnabledCache = !1, this._sentFeatureGates = new Map(), this._canvasServerProviderDisposable = this._register(new ei()), this._rendererHealthDiagnosticsBufferDisposable = this._register(new ei()), this._requestContextCacheWarmStartTimes = new Map([["rules", performance.now()], ["agentSkills", performance.now()], ["env", performance.now()]]), this._requestContextCacheWarmLogged = new Set(), this._extHostEventLoggerDisposable = this._register(new ei()), this._codeAnalyticsListenerDisposable = this._register(new ei()), this._streamIdToAsyncReturnQueue = new Map(), this._sharedConnectStreamIdToAsyncReturnQueue = new Map(), this._sharedConnectStreamIdToAbortController = new Map(), this._streamIdToTransportMeta = new Map(), this._canvasServerProviderRegistered = !1, this._agentExecProviderHandleDisposable = this._register(new ei()), this._agentExecHandlers = new Map(), this._agentExecPermissionListeners = this._register(new ua()), this._composerExecSessions = new vCE(), this._agentExecStreamControllers = new Map(), this._agentExecLocalRunCallbacks = new Map(), this._dedicatedLocalRunCallbacks = new Map(), this._dedicatedLocalRunMetadata = new Map(), this._localAgentRuntimeProviderRegistered = !1, this._localAgentRuntimeHandlerDisposable = this._register(new ei()), this._localAgentControlledExecManagers = new Map(), this._connectionTokenProviderDisposable = this._register(new Pt()), this._privateWorkerRestartProviderRegistration = this._register(new ei()), this._mcpLeaseChangeListenerDisposable = this._register(new ei()), this._mcpLeaseChangeListenerRefCount = 0, this._mcpLeaseNotifyActive = !1, this._mcpLeaseNotifyFlushScheduled = !1, this._pendingMcpLeaseFull = !1, this._pendingMcpLeaseServerIds = new Set(), this._pendingMcpSnapshotFull = !1, this._pendingMcpSnapshotIds = new Set(), this._windowShutdownWatcher = this._register(new eMf(Ce)), Ee.ensureWatchdog();
    const De = t.getProxy(kb.ExtHostCursor);
    this._proxy = De, this._rpcProtocol = t, this._syncUnresponsiveExtHostEnhancedDiagnosticsBuffering(), this._registerRemoteConnectionInstrumentation(), this._testBackendUrlOverride = this.environmentService.testBackendUrl;
    const Re = this._register(this.reactiveStorageService.createScoped(this));
    Re.createImplicitEffect(() => {
      let Oe = this.cursorCredsService.getCredentials();
      this._testBackendUrlOverride && (Oe = {
        ...Oe,
        backendUrl: this._testBackendUrlOverride
      }), this._proxy.$changeCursorCreds(Oe);
    }), this._register(sn.fromObservableLight(this.repositoryService.indexingData)(() => {
      this._proxy.$changePreferredEmbeddingModel(this.repositoryService.indexingData.get().preferredEmbeddingModel);
    })), this._register(this.cursorIgnoreService.onDidCursorIgnoreChange(() => {
      this._proxy.$triggerCursorIgnoredFilesChange();
    })), this._register(this.cursorHooksService.onDidHooksChange(async () => {
      this._proxy.$onDidChangeHooks(await this.$getConfiguredHooks());
    })), this._register(this.serverConfigService.onDidRefreshServerConfig(() => {
      this._proxy.$changeTraceSampleRate(this.traceSpanService.getSampleRate(), this.traceSpanService.getInternalExtHostSampleRate());
    })), this._proxy.$changeTraceSampleRate(this.traceSpanService.getSampleRate(), this.traceSpanService.getInternalExtHostSampleRate()), this._register(this.traceSpanService.onDidChangeLiveRequestTraceRecording(Oe => {
      this._proxy.$setLiveRequestTraceRecording(Oe);
    })), this._proxy.$setLiveRequestTraceRecording(this.traceSpanService.isLiveRequestTraceRecording());
    let Me = this.cursorAuthenticationService.privacyMode(),
      Fe = this.cursorAuthenticationService.granularPrivacyModeRawEnum();
    this._proxy.$changePrivacyMode(Me), this._proxy.$changePrivacyModeEnum(Fe), this._register(this.cursorAuthenticationService.onDidPotentiallyChangePrivacyMode(Oe => {
      Oe !== Me && (this._proxy.$changePrivacyMode(Oe), Me = Oe), this.cursorAuthenticationService.granularPrivacyModeRawEnum() !== Fe && (this._proxy.$changePrivacyModeEnum(this.cursorAuthenticationService.granularPrivacyModeRawEnum()), Fe = this.cursorAuthenticationService.granularPrivacyModeRawEnum());
    })), this._register(this.cursorAuthenticationService.onDidChangeSnippetLearningEligibility(Oe => {
      this._proxy.$changeSnippetLearningEligibility(Oe);
    })), Re.onChangeEffect({
      onChange: () => {
        this._proxy.$changeFileSyncClientEnabled(this.reactiveStorageService.applicationUserPersistentStorage.isFileSyncClientEnabled), this._proxy.$changeCppEnabled(this.reactiveStorageService.applicationUserPersistentStorage.cppEnabled), this._proxy.$changeCppConfig(this.reactiveStorageService.applicationUserPersistentStorage.cppConfig), this._proxy.$changeMembershipType(this.reactiveStorageService.applicationUserPersistentStorage.membershipType);
      },
      deps: [() => this.reactiveStorageService.applicationUserPersistentStorage.isFileSyncClientEnabled, () => this.reactiveStorageService.applicationUserPersistentStorage.cppEnabled, () => this.reactiveStorageService.applicationUserPersistentStorage.cppConfig, () => this.reactiveStorageService.applicationUserPersistentStorage.membershipType]
    });
    const we = 10;
    this._streamQueueDebugLogIntervalId = Ut.setInterval(() => {
      const Oe = Array.from(this._streamIdToAsyncReturnQueue, ([rt, Ke]) => {
          const nt = this._streamIdToTransportMeta.get(rt);
          return {
            streamId: rt,
            service: nt?.service ?? "unknown",
            methodName: nt?.method ?? "unknown",
            reqId: nt?.requestId ?? "not-found",
            queueSize: Ke.size
          };
        }).filter(rt => rt.queueSize >= we),
        Je = Array.from(this._sharedConnectStreamIdToAsyncReturnQueue, ([rt, Ke]) => ({
          streamId: rt,
          service: "shared_connect_transport",
          methodName: "shared_stream",
          reqId: "not-found",
          queueSize: Ke.size
        })).filter(rt => rt.queueSize >= we),
        it = [...Oe, ...Je];
      it.length > 0 && this.structuredLogService.debug("transport", "Stream return queues above debug threshold", {
        queueSizeThreshold: we,
        entries: it
      });
    }, 10 * 1e3), this.loginListener = async Oe => {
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
    })), this._register(this.repositoryService.onDidRequestRepoIndex(Oe => {
      this._proxy.$triggerCursorIndex(Oe);
    })), this._register(this.repositoryService.onDidRequestRepoInterrupt(Oe => {
      this._proxy.$triggerCursorInterrupt(Oe);
    })), this._proxy.$changeIndexingGrepEnabled(this.repositoryService.indexingGrepEnabled);
    const $e = this._register(tp(this.storageService, "thirdPartyExtensibilityEnabled"));
    this._register(lF($e, () => {
      this._proxy.$changeThirdPartyExtensibilityEnabled($e.get() ?? !0);
    })), this._proxy.$changeThirdPartyExtensibilityEnabled($e.get() ?? !0);
    const Le = () => {
      const Je = this.cursorAuthenticationService.getTeamId() ? this.adminSettingsService.getCached().allowUserLocalPluginImports !== !1 : !0;
      this._proxy.$changeAllowUserLocalPluginImports(Je);
    };
    this._register(this.adminSettingsService.onDidChange(() => {
      Le();
    })), Le(), this._register(this.mcpProviderService.onDidChangeProviders(() => {
      if (this._isDisposed) return;
      const Oe = this.mcpProviderService.getAllProviders(),
        Je = new Set(Oe.map(it => it.id));
      for (const it of Oe) this._broadcastMcpProviderIds.has(it.id) || (this._broadcastMcpProviderIds.add(it.id), this._proxy.$registerMcpProvider({
        id: it.id,
        name: it.name,
        featureGateName: it.featureGateName,
        instructions: it.instructions
      }));
      for (const it of Array.from(this._broadcastMcpProviderIds)) Je.has(it) || (this._broadcastMcpProviderIds.delete(it), this._proxy.$onDidUnregisterMcpProvider(it));
    })), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => this.reactiveStorageService.applicationUserPersistentStorage.composerState.useLegacyTerminalTool],
      onChange: ({
        deps: Oe,
        prevDeps: Je
      }) => {
        const it = Oe[0] ?? !1,
          rt = Je?.[0] ?? !1;
        it !== rt && this._proxy.$changeUseLegacyTerminalTool(it);
      }
    })), this._register(this.telemService.onDidChangeCppSessionId(Oe => {
      this._proxy.$updateCppSessionId({
        workspaceId: this.workspaceContextService.getWorkspace().id,
        sessionId: Oe
      });
    })), this._proxy.$updateCppSessionId({
      workspaceId: this.workspaceContextService.getWorkspace().id,
      sessionId: this.telemService.getCurrentSessionId()
    }), this._register(this.telemService.onDidChangeCppTelemEnabled(Oe => {
      this._proxy.$updateCppTelemEnabled(Oe);
    })), this._proxy.$updateCppTelemEnabled(this.telemService.canWeTrackTelem), this._register(this.tracingService.onProcessConfigUpdate(this._proxy.$processConfigUpdate)), this._proxy.$changeConfigVersion(this.serverConfigService.cachedServerConfig.configVersion), this._register(this.serverConfigService.onDidRefreshServerConfig(() => {
      this._proxy.$changeConfigVersion(this.serverConfigService.cachedServerConfig.configVersion);
    }));
    const qe = () => {
      this._proxy.$setCommonMetricTags({
        ...this.metricsService.getCommonTags(),
        "user.is_dev": String(this.serverConfigService.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1)
      });
    };
    qe(), this._register(this.serverConfigService.onDidRefreshServerConfig(() => {
      qe();
    })), this._register(Te.onDidChange(() => {
      qe();
    }));
    const Ue = this._register(new Pt());
    this._register(this.storageService.onDidChangeValue(-1, "cursor/unifiedAppLayout", Ue)(() => {
      qe();
    })), this._register(this.storageService.onDidChangeValue(-1, iQt, Ue)(() => {
      qe();
    })), this._register(this.configurationService.onDidChangeConfiguration(Oe => {
      (Oe.affectsConfiguration(Bct) || Oe.affectsConfiguration(Uct)) && qe();
    }));
    const Pe = this.remoteAgentService.getConnection();
    Pe && this._register(Pe.onDidStateChange(() => {
      qe();
    })), this._register(this.experimentService.onDidChangeGates(Oe => {
      (!Oe.changedGates || Oe.changedGates.has("unresponsive_ext_host_enhanced_attachments")) && this._syncUnresponsiveExtHostEnhancedDiagnosticsBuffering(), this._sendFeatureGateSnapshot(), this._proxy.$notifyExperimentChanges(Oe.changedGates ? Array.from(Oe.changedGates) : void 0, Oe.changedExperiments ? Array.from(Oe.changedExperiments) : void 0, Oe.changedConfigs ? Array.from(Oe.changedConfigs) : void 0, this.experimentService.getOverridesForHeader());
    })), this._sendFeatureGateSnapshot(), this._proxy.$notifyExperimentChanges([], [], [], this.experimentService.getOverridesForHeader()), this._cursorExtensionIsolationEnabledCache = this.cursorExtensionIsolationService.getCursorExtensionsIsolationEnabled();
  }
  _sendFeatureGateSnapshot() {
    if (!this.experimentService.isInitialized()) return;
    const t = {};
    let e = !1;
    for (const n of Object.keys(EAe)) {
      const i = this.experimentService.checkFeatureGate(n, {
        disableExposureLog: !0
      });
      this._sentFeatureGates.get(n) !== i && (this._sentFeatureGates.set(n, i), t[n] = i, e = !0);
    }
    e && this._proxy.$notifyFeatureGateSnapshot(t);
  }
  _isUnresponsiveExtHostEnhancedDiagnosticsEnabled() {
    try {
      return this.experimentService.checkFeatureGate("unresponsive_ext_host_enhanced_attachments", {
        disableExposureLog: !0
      });
    } catch (t) {
      return this.logService.warn("[MainThreadCursor] Failed to check unresponsive extension host enhanced attachments gate", t), !1;
    }
  }
  _syncUnresponsiveExtHostEnhancedDiagnosticsBuffering() {
    if (this._isUnresponsiveExtHostEnhancedDiagnosticsEnabled()) {
      this._rendererHealthDiagnosticsBufferDisposable.value === void 0 && (this._rendererHealthDiagnosticsBufferDisposable.value = N$E());
      return;
    }
    this._rendererHealthDiagnosticsBufferDisposable.clear(), D$E();
  }
  _logFirstRequestContextCacheWarm(t, e) {
    if (!this.pushRequestContextService.getPushRequestContextEnabled() || this._requestContextCacheWarmLogged.has(t)) return;
    this._requestContextCacheWarmLogged.add(t);
    const n = this._requestContextCacheWarmStartTimes.get(t) ?? performance.now();
    this.structuredLogService.info("agent_exec", `${z$E} First request-context cache warm completed`, {
      vscodeSessionId: this.telemetryService.sessionId,
      cacheName: t,
      latencyMs: performance.now() - n,
      ...e
    });
  }
  dispose() {
    this._isDisposed = !0, this._connectTransportGeneration !== void 0 && (this.aiConnectRequestService.markTransportUnavailable(this._connectTransportGeneration), this._connectTransportGeneration = void 0), this._mcpLeaseChangeListenerRefCount = 0, this._mcpLeaseNotifyActive = !1, this._mcpLeaseChangeListenerDisposable.clear(), this._backgroundShellProviderRegistered && this.backgroundWorkService.replaceShellWorkSnapshot([]), this._unregisterCanvasServerProvider(), this._backgroundShellKillerDisposable.clear(), this._backgroundShellOpenerDisposable.clear(), this._backgroundShellProviderRegistered = !1, this._backgroundShellProviderGeneration++, super.dispose(), this.cursorAuthenticationService.removeLoginChangedListener(this.loginListener), this._streamQueueDebugLogIntervalId !== void 0 && (Ut.clearInterval(this._streamQueueDebugLogIntervalId), this._streamQueueDebugLogIntervalId = void 0);
    for (const [t, e] of this._agentExecStreamControllers) e.q.error(new QJa(`MainThreadCursor disposed while stream ${t} was active`));
    this._agentExecStreamControllers.clear();
    for (const [t, e] of this._streamIdToAsyncReturnQueue) e.error(new Ts(`MainThreadCursor disposed while stream ${t} was active`, tr.Canceled));
    this._streamIdToAsyncReturnQueue.clear();
    for (const [t, e] of this._sharedConnectStreamIdToAsyncReturnQueue) e.error(new Ts(`MainThreadCursor disposed while shared stream ${t} was active`, tr.Canceled));
    this._sharedConnectStreamIdToAsyncReturnQueue.clear();
    for (const t of this._sharedConnectStreamIdToAbortController.values()) t.abort();
    this._sharedConnectStreamIdToAbortController.clear(), this._streamIdToTransportMeta.clear();
    for (const t of this._ownedMcpProviders.keys()) this._broadcastMcpProviderIds.delete(t);
    this._ownedMcpProviders.dispose(), this.everythingProviderService.unregisterEverythingProviderById(this._everythingProviderId);
  }
  async $onDidChangeIndexingStatus(t) {
    this.repositoryService.fireOnDidChangeIndexingStatus(t);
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
      recordExtHostEvent: t => this._proxy.$recordExtHostEvent(t),
      forceFlush: () => this._proxy.$forceFlushExtHostEventLogger()
    });
  }
  async $unregisterExtHostEventLogger() {
    this._extHostEventLoggerDisposable.clear();
  }
  async $registerCodeAnalyticsListener() {
    this._codeAnalyticsListenerDisposable.value = this.aiCodeTrackingService.registerCodeAnalyticsListener({
      acceptedSuggestion: t => this._proxy.$acceptedSuggestion(t),
      generatedSuggestion: t => this._proxy.$generatedSuggestion(t)
    });
  }
  async $unregisterCodeAnalyticsListener() {
    this._codeAnalyticsListenerDisposable.clear();
  }
  async $registerIndexProvider() {
    const t = () => this._proxy.$getIndexProviderGetGlobalStatus(),
      e = p => this._proxy.$getIndexProviderGetStatus(p),
      n = p => this._proxy.$getIndexProviderGetIndexingProgress(p),
      i = p => this._proxy.$getIndexProviderGetCurrentJobs(p),
      r = () => this._proxy.$getIndexProviderGetCodebases(),
      s = () => this._proxy.$getIndexProviderGetHighLevelFolderDescription(),
      o = () => this._proxy.$getIndexProviderGetEmbeddableFilesPath(),
      a = () => this._proxy.$getIndexProviderGetRepoInfo(),
      l = () => this._proxy.$getIndexProviderGetQueryOnlyRepoInfo(),
      c = () => this._proxy.$getIndexProviderGetPathEncryptionKey(),
      u = p => this._proxy.$getIndexProviderEncryptPaths(p),
      d = p => this._proxy.$getIndexProviderDecryptPaths(p),
      h = p => this._proxy.$getIndexProviderCompileGlobFilter(p);
    this.repositoryService.registerIndexingProvider({
      getGlobalStatus: t,
      getStatus: e,
      getIndexingProgress: n,
      getCurrentJobs: i,
      getHighLevelFolderDescription: s,
      getRepoInfo: a,
      getQueryOnlyRepoInfo: l,
      getEmbeddableFilesPath: o,
      getPathEncryptionKey: c,
      encryptPaths: u,
      decryptPaths: d,
      compileGlobFilter: h,
      getCodebases: r
    });
  }
  async $unregisterIndexProvider() {
    this.repositoryService.unregisterIndexingProvider();
  }
  async $registerMetricsProvider() {
    this.metricsService.registerMetricsProvider({
      batch: t => {
        t.length !== 0 && this._proxy.$notifyMetricsProviderBatch(t);
      },
      flush: () => this._proxy.$flushMetricsProvider()
    });
  }
  async $registerStructuredLogProvider() {
    const t = (r, s, o) => {
        this._proxy.$getStructuredLogProviderDebug(r, s, o);
      },
      e = (r, s, o) => {
        this._proxy.$getStructuredLogProviderInfo(r, s, o);
      },
      n = (r, s, o) => {
        this._proxy.$getStructuredLogProviderWarn(r, s, o);
      },
      i = (r, s, o, a) => {
        this._proxy.$getStructuredLogProviderError(r, s, o, a);
      };
    this.structuredLogService.registerProvider({
      debug: t,
      info: e,
      warn: n,
      error: i
    });
  }
  async $unregisterStructuredLogProvider() {
    this.structuredLogService.unregisterProvider();
  }
  $logStructuredDebug(t, e, n, i) {
    this.structuredLogService.debug(t, e, n, i);
  }
  $logStructuredInfo(t, e, n, i) {
    this.structuredLogService.info(t, e, n, i);
  }
  $logStructuredWarn(t, e, n, i) {
    this.structuredLogService.warn(t, e, n, i);
  }
  $logStructuredError(t, e, n, i, r) {
    const s = n ? kpn(n) : void 0;
    this.structuredLogService.error(t, e, s, i, r);
  }
  async $callShadowServer(t, e, n) {
    try {
      const i = this.shadowWorkspaceServerService.getServer(),
        s = i[t].bind(i),
        a = E_b.methods[t].I.fromBinary(e.buffer),
        l = new AbortController();
      n.isCancellationRequested ? l.abort() : n.onCancellationRequested(() => {
        l.abort();
      });
      const c = await s(a, {
        signal: l.signal
      });
      return Ar.wrap(c.toBinary());
    } catch (i) {
      throw console.error("Error in $callShadowServer", i, i.stack), this.logService.error("Error in $callShadowServer", i, i.stack), i;
    }
  }
  async $registerShadowServerProvider() {
    const t = this.shadowWorkspaceService.getServerSocketPath();
    t && (await this._proxy.$getShadowServerProviderStart(t));
  }
  async $unregisterShadowServerProvider() {}
  async $unregisterMetricsProvider() {
    this.metricsService.unregisterMetricsProvider();
  }
  async $registerEditHistoryProvider() {}
  async $unregisterEditHistoryProvider() {}
  extractRequestIdFromHeaders(t) {
    if (t) {
      if (t instanceof Headers) return t.get("X-Request-ID") || t.get("x-request-id") || void 0;
      if (typeof t == "object" && !Array.isArray(t)) {
        const e = t;
        return e["X-Request-ID"] || e["x-request-id"] || e["request-id"] || void 0;
      }
      if (Array.isArray(t)) return t.find(([n]) => n === "X-Request-ID" || n === "x-request-id" || n === "request-id")?.[1];
    }
  }
  async $streamAiConnect(t, e, n, i, r, s, o) {
    const a = t.typeName;
    if (!N1b(a)) throw new Error(`Service not recognized by the Connect transport: ${a}`);
    const l = xi(),
      c = this.extractRequestIdFromHeaders(r);
    this._streamIdToTransportMeta.set(l, {
      service: t.typeName,
      method: e.name,
      requestId: c
    }), this.structuredLogService.debug("transport", "Initiating stream AI connect", {
      service: t.typeName,
      method: e.name,
      streamId: l,
      requestId: c ?? "not-found",
      timeoutMs: String(i ?? "undefined"),
      hasSignal: String(!!n),
      hasContextValues: String(!!o)
    });
    const u = i ?? GFo,
      d = new mPe(u, {
        maxQueueSize: qFo,
        onOverflow: (T, I) => new Ts(`AI Connect transport stream ${l} buffered ${T} unread chunks (max ${I}); consumer is too slow.`, tr.ResourceExhausted)
      });
    this._streamIdToAsyncReturnQueue.set(l, d);
    const h = new Al(),
      p = () => {
        this.structuredLogService.info("transport", "Stream cancelled via abort signal", {
          streamId: l,
          requestId: c ?? "not-found",
          service: t.typeName,
          method: e.name
        }), h.cancel(), d.error(new Ts(`Stream ${l} cancelled via abort signal`, tr.Canceled)), this._streamIdToAsyncReturnQueue.delete(l), this._proxy.$cancelAiConnectTransportStreamChunk(l);
      };
    n?.addEventListener("abort", p), n?.aborted && p(), (async () => {
      const T = this.experimentService.checkFeatureGate("ai_connect_stream_encode_yield", {
        disableExposureLog: !1
      });
      let I = 0;
      for await (const A of s) {
        if (h.token.isCancellationRequested) {
          console.info("stopped pushing. Cancelled in $streamAiConnect (aiRequestServiceTransport)");
          break;
        }
        let P;
        try {
          const M = new e.I(A);
          P = Ar.wrap(M.toBinary());
        } catch (M) {
          const N = new Ts(`Serialization error in ${e.I.typeName}`, tr.Internal, void 0, void 0, M);
          this.structuredLogService.error("transport", "Message serialization error in stream", M instanceof Error ? M : void 0, {
            service: t.typeName,
            method: e.name,
            streamId: l,
            requestId: c ?? "not-found",
            typeName: e.I.typeName,
            errorMessage: String(M)
          }), d.error(N);
          break;
        }
        this._proxy.$pushAiConnectTransportStreamChunk(P, l, i).catch(M => {
          this.structuredLogService.error("transport", "Error pushing stream chunk", M instanceof Error ? M : void 0, {
            service: t.typeName,
            method: e.name,
            streamId: l,
            requestId: c ?? "not-found",
            errorMessage: String(M),
            stack: M?.stack?.substring(0, 500)
          }), d.error(M);
        }), T && (I += P.byteLength, I >= W$E && (I = 0, await pd(0)));
      }
      this._proxy.$endAiConnectTransportStreamChunk(l);
    })();
    const f = T => {
      d.error(T), this._streamIdToAsyncReturnQueue.delete(l), this._streamIdToTransportMeta.delete(l), n?.removeEventListener("abort", p), h.dispose(!0);
    };
    let g;
    try {
      g = await this._proxy.$callAiConnectTransportProviderStream(l, a, V1b(e.name), i, r, o, h.token);
    } catch (T) {
      throw f(T instanceof Error ? T : new Error(String(T))), T;
    }
    const _ = this._streamIdToAsyncReturnQueue,
      b = this.experimentService.checkFeatureGate("ai_connect_stream_decode_yield", {
        disableExposureLog: !1
      }),
      y = async function* () {
        try {
          let T = 0;
          for await (const I of d) {
            if (h.token.isCancellationRequested) continue;
            yield e.O.fromBinary(I.buffer), b && (T += I.buffer.byteLength, T >= G$E && (T = 0, await pd(0)));
          }
        } catch (T) {
          throw T;
        } finally {
          _.delete(l), n?.removeEventListener("abort", p), h.dispose(!0);
        }
      },
      S = oBt.fromBinary(g.buffer);
    if (S.isError) {
      const T = JSON.parse(S.connectError);
      if (this.isProbablyAConnectError(T)) {
        const A = new Ts(T.rawMessage, T.code, T.metadata, T.details, T.cause);
        this.restoreUInt8ArrayNess(A);
        const P = this.extractDebugFromDetails(T.details);
        throw this.logConnectTransportError("Connect error in stream AI connect", A, {
          service: t.typeName,
          method: e.name,
          streamId: l,
          requestId: c ?? "not-found",
          code: T.code,
          errorName: T.name,
          errorMessage: T.message,
          errorDetailsCount: Array.isArray(T.details) ? T.details.length : void 0,
          errorDetailsDebug: P,
          causeCode: T.cause?.code,
          causeSyscall: T.cause?.syscall,
          causeErrno: T.cause?.errno,
          timeoutMs: String(i ?? "undefined")
        }), f(A), A;
      }
      this.structuredLogService.error("transport", "Generic error in connect call", void 0, {
        service: t.typeName,
        method: e.name,
        streamId: l,
        requestId: c ?? "not-found",
        connectError: S.connectError.substring(0, 500)
      });
      const I = new Error("Error in the connect call." + S.connectError);
      throw f(I), I;
    }
    const k = RKs(S.header),
      w = RKs(S.trailer);
    return this.structuredLogService.info("transport", "Stream AI connect setup successful", {
      service: t.typeName,
      method: e.name,
      streamId: l,
      requestId: c ?? "not-found",
      timeoutMs: String(i ?? "undefined")
    }), {
      stream: !0,
      service: t,
      method: e,
      message: y(),
      header: k,
      trailer: w
    };
  }
  async $pushAiConnectTransportStreamChunk(t, e) {
    return this.$pushAiConnectTransportStreamChunkBatch([t], e);
  }
  async $pushAiConnectTransportStreamChunkBatch(t, e) {
    const n = this._streamIdToAsyncReturnQueue.get(e),
      i = this._streamIdToTransportMeta.get(e);
    if (n) {
      for (const r of t) n.push(r);
      return {
        success: !0
      };
    } else return this.structuredLogService.warn("transport", "Received chunk for unknown stream", {
      streamId: e,
      service: i?.service,
      method: i?.method,
      requestId: i?.requestId ?? "not-found"
    }), {
      success: !1
    };
  }
  async $endAiConnectTransportStreamChunk(t) {
    const e = this._streamIdToAsyncReturnQueue.get(t),
      n = this._streamIdToTransportMeta.get(t);
    e ? (e.end(), this._streamIdToAsyncReturnQueue.delete(t), this.structuredLogService.info("transport", "Stream completed successfully", {
      streamId: t,
      service: n?.service,
      method: n?.method,
      requestId: n?.requestId ?? "not-found"
    })) : this.structuredLogService.warn("transport", "End called for unknown stream", {
      streamId: t,
      service: n?.service,
      method: n?.method,
      requestId: n?.requestId ?? "not-found"
    }), this._streamIdToTransportMeta.delete(t);
  }
  async $pushSharedConnectTransportStreamChunk(t, e) {
    const n = this._sharedConnectStreamIdToAsyncReturnQueue.get(e);
    return n ? (n.push(t), {
      success: !0
    }) : (this.structuredLogService.warn("transport", "Received shared connect chunk for unknown stream", {
      streamId: e
    }), {
      success: !1
    });
  }
  async $endSharedConnectTransportStreamChunk(t) {
    const e = this._sharedConnectStreamIdToAsyncReturnQueue.get(t);
    e ? (e.end(), this._sharedConnectStreamIdToAsyncReturnQueue.delete(t), this.structuredLogService.info("transport", "Shared stream completed successfully", {
      streamId: t
    })) : this.structuredLogService.warn("transport", "Shared stream end called for unknown stream", {
      streamId: t
    }), this._sharedConnectStreamIdToAbortController.delete(t);
  }
  async $cancelSharedConnectTransportStreamChunk(t) {
    const e = this._sharedConnectStreamIdToAsyncReturnQueue.get(t);
    e && (e.end(), this._sharedConnectStreamIdToAsyncReturnQueue.delete(t)), this._sharedConnectStreamIdToAbortController.get(t)?.abort(), this._sharedConnectStreamIdToAbortController.delete(t);
  }
  async $endSharedConnectTransportReportError(t, e) {
    const n = this._sharedConnectStreamIdToAsyncReturnQueue.get(t);
    n && (n.error(e instanceof Error ? e : new Error(String(e))), this._sharedConnectStreamIdToAsyncReturnQueue.delete(t)), this._sharedConnectStreamIdToAbortController.delete(t);
  }
  isProbablyAConnectError(t) {
    return "name" in t && "rawMessage" in t && "code" in t && t.name === "ConnectError";
  }
  extractDebugFromDetails(t) {
    if (!t) return;
    let e = t;
    if (typeof t == "string") try {
      e = JSON.parse(t);
    } catch {
      return;
    }
    if (Array.isArray(e) && e.length > 0 && e[0]?.debug) try {
      const n = JSON.stringify(e[0].debug);
      return n !== void 0 && n.length > cfn ? n.slice(0, cfn) : n;
    } catch {
      return;
    }
  }
  isSerializedErrorDetails(t) {
    if (!t || typeof t != "object") return !1;
    const e = t;
    return ("error" in e || "details" in e || "isExpected" in e) && !("type" in e && "value" in e);
  }
  restoreUInt8ArrayNess(t) {
    t.details = t.details.map(e => {
      if (this.isSerializedErrorDetails(e)) try {
        return Mb.fromJson(e, {
          ignoreUnknownFields: !0
        });
      } catch (i) {
        this.structuredLogService.warn("transport", "Failed to rehydrate ErrorDetails from serialized connect detail", {
          hasErrorField: String("error" in e),
          hasDetailsField: String("details" in e),
          hasIsExpectedField: String("isExpected" in e),
          rehydrationErrorMessage: i instanceof Error ? i.message : String(i)
        });
      }
      const n = "value" in e && e.value instanceof Uint8Array;
      if ("value" in e && n === !1) {
        const i = Object.values(e.value);
        e.value = Uint8Array.from(i);
      }
      return e;
    });
  }
  getAgentWebSocketDiagnostics(t) {
    if (t === null || typeof t != "object") return {};
    const e = t.agentWebSocketDiagnostics;
    if (e === null || typeof e != "object") return {};
    const n = ["agentWsPhase", "agentWsCloseCode", "agentWsCloseCategory", "agentWsCloseReason", "agentWsOutboundStage", "agentWsElapsedMs", "agentWsClientMessagesQueued", "agentWsClientPayloadBytesQueued"],
      i = {};
    for (const r of n) {
      const s = e[r];
      typeof s == "string" && (i[r] = s.slice(0, 128));
    }
    return i;
  }
  logConnectTransportError(t, e, n) {
    switch (arl(e)) {
      case "debug":
        this.structuredLogService.debug("transport", t, n);
        return;
      case "warn":
        this.structuredLogService.warn("transport", t, n);
        return;
      default:
        this.structuredLogService.error("transport", t, e instanceof Error ? e : void 0, n);
    }
  }
  async $endAiConnectTransportReportError(t, e, n) {
    const i = this._streamIdToAsyncReturnQueue.get(t);
    let r;
    this.isProbablyAConnectError(e) ? (r = new Ts(e.rawMessage, e.code, e.metadata, e.details), this.restoreUInt8ArrayNess(r)) : r = $$E(e);
    const s = this._streamIdToTransportMeta.get(t);
    if (n !== !0) {
      const o = this.extractDebugFromDetails(r.details),
        a = this.extractDebugFromDetails(e?.details);
      this.logConnectTransportError("Stream error reported from extension host", r, {
        streamId: t,
        service: s?.service,
        method: s?.method,
        requestId: s?.requestId ?? "not-found",
        hasQueue: String(!!i),
        isConnectError: String(this.isProbablyAConnectError(e)),
        errorCode: r.code,
        errorMessage: r.message || e?.rawMessage,
        errorDetailsCount: Array.isArray(r.details) ? r.details.length : void 0,
        errorDetailsDebug: o,
        originalErrorMessage: e?.message,
        originalErrorDetailsCount: Array.isArray(e?.details) ? e.details.length : void 0,
        originalErrorDetailsDebug: a,
        errorStack: r.stack,
        originalErrorStack: e?.stack,
        causeCode: r.cause?.code,
        causeSyscall: r.cause?.syscall,
        causeErrno: String(r.cause?.errno),
        ...this.getAgentWebSocketDiagnostics(e)
      });
    }
    i && r !== void 0 && i.error(r), this._streamIdToAsyncReturnQueue.delete(t), this._streamIdToTransportMeta.delete(t);
  }