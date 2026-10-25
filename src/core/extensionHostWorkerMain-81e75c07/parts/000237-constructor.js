constructor(a, n, t, s, r, o, i, l) {
    this._tracingService = n, this._logService = t, this._initData = s, this._processMonitor = r, this._eventLoopMonitor = o, this._extensionService = i, this._documentMemoryMonitor = l, this._cursorRulesBatchGeneration = 0, this._cursorRulesBatchSendQueue = Promise.resolve(), this._agentSkillsBatchGeneration = 0, this._agentSkillsBatchSendQueue = Promise.resolve(), this._store = new DisposableStore(), this._onDidChangeCursorCreds = new Emitter(), this.onDidChangeCursorCreds = this._onDidChangeCursorCreds.event, this._onDidChangePrivacyMode = new Emitter(), this.onDidChangePrivacyMode = this._onDidChangePrivacyMode.event, this._onDidChangePrivacyModeEnum = new Emitter(), this.onDidChangePrivacyModeEnum = this._onDidChangePrivacyModeEnum.event, this._onDidChangeSnippetLearningEligibility = new Emitter(), this.onDidChangeSnippetLearningEligibility = this._onDidChangeSnippetLearningEligibility.event, this._onDidChangeCursorAuthToken = new Emitter(), this.onDidChangeCursorAuthToken = this._onDidChangeCursorAuthToken.event, this._onDidChangeActiveTeamId = new Emitter(), this.onDidChangeActiveTeamId = this._onDidChangeActiveTeamId.event, this._onDidRequestRepoIndex = new Emitter(), this.onDidRequestRepoIndex = this._onDidRequestRepoIndex.event, this._onDidRequestRepoInterrupt = new Emitter(), this.onDidRequestRepoInterrupt = this._onDidRequestRepoInterrupt.event, this._onDidChangeFileSyncClientEnabled = new Emitter(), this.onDidChangeFileSyncClientEnabled = this._onDidChangeFileSyncClientEnabled.event, this._onDidChangeIndexingGrepEnabled = new Emitter(), this.onDidChangeIndexingGrepEnabled = this._onDidChangeIndexingGrepEnabled.event, this._onDidChangeCppEnabled = new Emitter(), this.onDidChangeCppEnabled = this._onDidChangeCppEnabled.event, this._onDidChangeCppConfig = new Emitter(), this.onDidChangeCppConfig = this._onDidChangeCppConfig.event, this._onDidChangeMembershipType = new Emitter(), this.onDidChangeMembershipType = this._onDidChangeMembershipType.event, this._onDidChangeThirdPartyExtensibilityEnabled = new Emitter(), this.onDidChangeThirdPartyExtensibilityEnabled = this._onDidChangeThirdPartyExtensibilityEnabled.event, this._onDidChangeAllowUserLocalPluginImports = new Emitter(), this.onDidChangeAllowUserLocalPluginImports = this._onDidChangeAllowUserLocalPluginImports.event, this._onDidChangeUseLegacyTerminalTool = new Emitter(), this.onDidChangeUseLegacyTerminalTool = this._onDidChangeUseLegacyTerminalTool.event, this._onProcessConfigUpdate = new Emitter(), this.onProcessConfigUpdate = this._onProcessConfigUpdate.event, this._onDidChangeCursorIgnoredFiles = new Emitter(), this.onDidChangeCursorIgnoredFiles = this._onDidChangeCursorIgnoredFiles.event, this._onDidChangeGates = new Emitter(), this.onDidChangeGates = this._onDidChangeGates.event, this._onDidRegisterMcpProvider = new Emitter(), this.onDidRegisterMcpProvider = this._onDidRegisterMcpProvider.event, this._onDidUnregisterMcpProvider = new Emitter(), this.onDidUnregisterMcpProvider = this._onDidUnregisterMcpProvider.event, this._onDidChangeHooks = new Emitter(), this.onDidChangeHooks = this._onDidChangeHooks.event, this._onDidChangeMcpLease = new Emitter(), this.onDidChangeMcpLease = this._onDidChangeMcpLease.event, this._onDidChangeMcpSnapshots = new Emitter(), this.onDidChangeMcpSnapshots = this._onDidChangeMcpSnapshots.event, this._mcpSnapshotPushConsecutiveFailures = 0, this._mcpSnapshotPushQueued = new Map(), this._mcpLeaseChangeListenerRefCount = 0, this._mcpLeaseElicitationHandlers = new Map(), this.privacyMode = !0, this.privacyModeEnum = PrivacyMode.NO_STORAGE, this.eligibleForSnippetLearning = !1, this._isFileSyncClientEnabled = !0, this._indexingGrepEnabled = !1, this._cppEnabled = !0, this._commonMetricTags = {}, this._thirdPartyExtensibilityEnabled = !0, this._allowUserLocalPluginImports = !0, this._traceSampleRate = .01, this._liveRequestTraceRecording = !1, this._liveRequestTraceSpanBuffer = [], this._featureGateCache = new TTLCache({
      ttlMs: FEATURE_GATE_CACHE_TTL_MS
    }), this._featureGateInFlight = new Map(), this._featureGateSnapshot = new Map(), this._featureGateExposureSent = new Set(), this._unresponsiveDiagnosticsGateCacheVersion = 0, this._eldMonitorDisposable = this._store.add(new MutableDisposable()), this._disposed = !1, this._unresponsiveDiagnosticsBufferDisposable = this._store.add(new MutableDisposable()), this._indexingSnapshotInFlight = !1, this._indexingSnapshotPendingCount = 0, this._grepProviderTrackedStateSnapshotDisposable = this._store.add(new MutableDisposable()), this._grepProviderTrackedStateResetDisposable = this._store.add(new MutableDisposable()), this._runCommandsByName = new Map(), this._runAllLocalCommands = [], this._cppSessionIdsByWorkspace = new Map(), this._isAnysphereUser = !1, this._structuredLogger = {
      _serviceBrand: void 0,
      debug: (d, c, u, _) => {
        this._logStructuredDebug(d, c, u, _);
      },
      info: (d, c, u, _) => {
        this._logStructuredInfo(d, c, u, _);
      },
      warn: (d, c, u, _) => {
        this._logStructuredWarn(d, c, u, _);
      },
      error: (d, c, u, _, T) => {
        this._logStructuredError(d, c, u, _, T);
      },
      registerProvider: () => {},
      unregisterProvider: () => {},
      setPlatformTag: () => {}
    }, this._reasonedAbortControllerFactory = new ReasonedAbortControllerFactory(this._structuredLogger), this._extHostEventLogger = void 0, this._codeAnalyticsListener = void 0, this.DEFAULT_TIMEOUT_FOR_ALL_STREAMS = AI_CONNECT_TRANSPORT_RPC_TIMEOUT_MS, this._streamIdToStreamController = new Map(), this._sharedConnectStreamIdToStreamController = new Map(), this._sharedConnectStreamCleanup = new Map(), this._connectionTokenProviderOv = new ControlledObservableValue(), this._agentExecProviderOv = new ControlledObservableValue(), this._agentExecControllers = new Map(), this._agentExecCancelledBeforeStart = new Set(), this._agentExecSessions = new Map(), this._agentExecMcpClients = new Map(), this._agentExecPermissionsEmitters = this._store.add(new DisposableMap()), this._localAgentRuntimeProvider = new ControlledObservableValue(), this._localAgentExecStreams = new Map(), this._editHistoryProvider = void 0, this._connectTransportProvider = void 0, this._mcpProviders = new Map(), this._cursorRulesProvider = new ControlledObservableValue(), this._backgroundShellProvider = new ControlledObservableValue(), this._canvasServerProvider = new ControlledObservableValue(), this._subagentsProvider = new ControlledObservableValue(), this._pluginsProvider = new ControlledObservableValue(), this._pluginsSnapshotPushQueued = !1, this._extensionPluginOwners = new Set(), this._extensionPluginPaths = new Map(), this._proxy = a.getProxy(MainContext.MainThreadCursor), this._aggMetricBatcher = new AggregatingMetricsBatcher(d => this._proxy.$aggMetricsBatch(d), {
      onError: d => this._logService.warn("[ExtHostCursor] Failed to flush aggregating metric batch", d)
    }), this._routedGrepProvider = {
      queryContent: (d, c, u) => this._proxy.$queryRegisteredGrepProviderContent(d, c, u),
      warmup: d => (this._proxy.$warmupRegisteredGrepProvider(d), !0),
      getTrackedState: d => this._proxy.$getRegisteredGrepProviderTrackedState(d)
    }, this._processMonitor.onProcessSpawned(d => {
      this._proxy.$onProcessSpawned(d);
    }), this._store.add(this._extensionService.onDidDeactivateExtension(d => {
      this.cleanupExtensionPlugins(d.value).catch(c => {
        this._logService.warn(`[ExtHostCursor] Failed cleaning up extension plugins for '${d.value}'`, c);
      });
    })), this._store.add(registerTracingService("extension", this._tracingService)), this._proxy.$getCursorCreds().then(d => {
      this.cursorCreds = d, this._onDidChangeCursorCreds.fire(d);
    }), this._proxy.$getPrivacyMode().then(d => {
      this.privacyMode = d, this._onDidChangePrivacyMode.fire(d);
    }), this._proxy.$getPrivacyModeEnum().then(d => {
      this.privacyModeEnum = d, this._onDidChangePrivacyModeEnum.fire(d);
    }), this._proxy.$getEligibleForSnippetLearning().then(d => {
      this.eligibleForSnippetLearning = d, this._onDidChangeSnippetLearningEligibility.fire(d);
    }), Promise.all([this._proxy.$getCursorAuthToken(), this._proxy.$getTeamId()]).then(([d, c]) => {
      if (this._activeTeamId = c, this.cursorAuthToken = d, this._onDidChangeCursorAuthToken.fire(d), d === void 0) {
        let T = 0,
          v = !1;
        const g = setInterval(async () => {
            if (T += 500, T > 3e4) {
              h();
              return;
            }
            try {
              const [S, y] = await Promise.all([this._proxy.$getCursorAuthToken(), this._proxy.$getTeamId()]);
              S !== void 0 && (h(), this._activeTeamId = y, this.cursorAuthToken = S, this._onDidChangeCursorAuthToken.fire(S));
            } catch {}
          }, 500),
          h = () => {
            v || (v = !0, clearInterval(g));
          };
        this._store.add(toDisposable(h));
      }
    }), Promise.all([this._proxy.$getCursorCreds(), this._proxy.$getCursorAuthToken(), this._proxy.$getPrivacyMode()]).then(([d, c, u]) => {
      d?.backendUrl && c && globalThis._CURSOR_OTEL_INIT_EXPORTER && globalThis._CURSOR_OTEL_INIT_EXPORTER(d.backendUrl, c, u).catch(_ => {
        this._logService.warn("[ExtHostCursor] Failed to initialize OTLP exporter", _);
      });
    }).catch(d => {
      this._logService.warn("[ExtHostCursor] Failed to get credentials for OTLP exporter", d);
    });
    const m = () => {
      const d = this.cursorCreds,
        c = this.cursorAuthToken,
        u = this.privacyMode;
      d?.backendUrl && c && globalThis._CURSOR_OTEL_INIT_EXPORTER && globalThis._CURSOR_OTEL_INIT_EXPORTER(d.backendUrl, c, u).catch(_ => {
        this._logService.warn("[ExtHostCursor] Failed to update OTLP exporter", _);
      });
    };
    if (this._store.add(this.onDidChangeCursorCreds(() => {
      m();
    })), this._store.add(this.onDidChangeCursorAuthToken(() => {
      m();
    })), this._store.add(this.onDidChangePrivacyMode(() => {
      m();
    })), this._proxy.$getTraceSampleRate().then(d => {
      this._traceSampleRate = d, globalThis._CURSOR_OTEL_GET_SAMPLE_RATE = () => this._traceSampleRate;
    }).catch(d => {
      this._logService.warn("[ExtHostCursor] Failed to get trace sample rate", d);
    }), this._proxy.$isFileSyncClientEnabled().then(d => {
      this._isFileSyncClientEnabled = d;
    }), this._proxy.$cppEnabled().then(d => {
      this._cppEnabled = d;
    }), this._proxy.$cppConfig().then(d => {
      this._cppConfig = d, this._onDidChangeCppConfig.fire(d);
    }), this._proxy.$membershipType().then(d => {
      this._membershipType = d, this._onDidChangeMembershipType.fire(d);
    }), this._proxy.$preferredEmbeddingModel().then(d => {
      this._preferredEmbeddingModel = d;
    }), this._proxy.$getMachineId().then(d => {
      this._machineId = d;
    }), this._proxy.$getMacMachineId().then(d => {
      this._macMachineId = d;
    }), this._proxy.$getIsAnysphereUser().then(d => {
      this._isAnysphereUser = d;
    }), this._startELDMonitoring(), this._startUnresponsiveDiagnosticsBuffering(), this._startProcessStatsSampler(), this._documentMemoryMonitor !== void 0) {
      const d = getExtHostDocumentMemoryHostTags(this._initData);
      this._store.add(this._documentMemoryMonitor.start({
        isInternalUser: () => this._isAnysphereUser,
        checkFeatureGate: (c, u) => this.checkFeatureGate(c, u),
        emitDistribution: (c, u, _) => this._aggMetricBatcher.add({
          kind: "distribution",
          stat: c,
          value: u,
          tags: _
        }),
        warn: (c, u) => this._logService.warn(c, u),
        hostTags: d
      }));
    }
  }
  _getCurrentWorkspaceId() {
    return this._initData.environment.windowWorkspaceId ?? this._initData.workspace?.id ?? UNKNOWN_EMPTY_WINDOW_WORKSPACE.id;
  }
  async $updateCppSessionId(a) {
    if (a.sessionId === void 0) {
      this._cppSessionIdsByWorkspace.delete(a.workspaceId);
      return;
    }
    this._cppSessionIdsByWorkspace.set(a.workspaceId, a.sessionId);
  }
  getCurrentWindowWorkspaceId() {
    return this._getCurrentWorkspaceId();
  }
  async $updateCppTelemEnabled(a) {
    this._cppTelemEnabled = a;
  }
  async $changePreferredEmbeddingModel(a) {
    this._preferredEmbeddingModel = a;
  }
  dispose() {
    this._disposed = !0, this._mcpLeaseChangeListenerRefCount > 0 && (this._mcpLeaseChangeListenerRefCount = 0, this._proxy.$unregisterMcpLeaseChangeListener()), this._liveRequestTraceRecording && (this._liveRequestTraceRecording = !1, this._stopLiveRequestTraceForwarding()), this._aggMetricBatcher.dispose(), this._store.dispose();
  }
  _logStructuredDebug(a, n, t, s) {
    this._proxy.$logStructuredDebug(a, n, t, s);
  }
  _logStructuredInfo(a, n, t, s) {
    this._proxy.$logStructuredInfo(a, n, t, s);
  }
  _logStructuredWarn(a, n, t, s) {
    this._proxy.$logStructuredWarn(a, n, t, s);
  }
  _logStructuredError(a, n, t, s, r) {
    const o = t ? transformErrorForSerialization(t) : void 0;
    this._proxy.$logStructuredError(a, n, o, s, r);
  }
  _startELDMonitoring() {
    const a = this._getExtensionHostKind();
    try {
      this._eldMonitorDisposable.value = this._eventLoopMonitor.startMonitoring(n => {
        const t = {
            ...n.tags,
            ...this._commonMetricTags
          },
          s = {
            ...n,
            tags: t
          };
        this._metricsProviderBatch ? this._metricsProviderBatch([{
          kind: "distribution",
          stat: s.stat,
          value: s.value,
          tags: t
        }]) : this.metricsDistribution(s);
      }, a);
    } catch (n) {
      this._logService.warn("[ExtHostCursor] Failed to start event loop delay monitoring", n);
      return;
    }
    this._proxy.$getExtHostEventLoopLagSummaryConfig().then(n => {
      this._disposed || !n || !(n.intervalMs > 0) || this._eventLoopMonitor.enableLagSummary({
        emitter: t => {
          try {
            this._proxy.$reportExtHostEventLoopLagSummary(t);
          } catch {}
        },
        intervalMs: n.intervalMs,
        minWindowMaxMs: ELD_SUMMARY_MIN_WINDOW_MAX_MS
      });
    }, n => {
      this._logService.warn("[ExtHostCursor] Failed to fetch event loop lag summary config; analytics summary disabled", n);
    });
  }
  _startProcessStatsSampler() {
    const a = globalThis.process;
    if (!a || typeof a.cpuUsage != "function" || typeof a.memoryUsage != "function") return;
    const n = a.cpuUsage.bind(a),
      t = a.memoryUsage.bind(a);
    this._proxy.$getExtHostProcessStatsConfig().then(s => {
      if (this._disposed || !s || !(s.intervalMs > 0)) return;
      const r = 1024 * 1024;
      let o = n(),
        i = Date.now();
      const l = setInterval(() => {
        const m = n(),
          d = Date.now(),
          c = (d - i) * 1e3,
          u = m.user - o.user + (m.system - o.system);
        if (o = m, i = d, c <= 0) return;
        const _ = t();
        try {
          this._proxy.$reportExtHostProcessStats({
            busyCores: u / c,
            rssMb: _.rss / r,
            heapUsedMb: _.heapUsed / r,
            heapTotalMb: _.heapTotal / r,
            externalMb: _.external / r
          });
        } catch {}
      }, s.intervalMs);
      this._store.add(toDisposable(() => clearInterval(l)));
    }, s => {
      this._logService.warn("[ExtHostCursor] Failed to fetch process stats config; sampling disabled", s);
    });
  }
  _startUnresponsiveDiagnosticsBuffering() {
    let r = !1,
      o,
      i = 0,
      l = [],
      m,
      d = 0,
      c = !1,
      u = "none",
      _ = this._unresponsiveDiagnosticsGateCacheVersion;
    const T = async () => {
        _ !== this._unresponsiveDiagnosticsGateCacheVersion && (_ = this._unresponsiveDiagnosticsGateCacheVersion, d = 0, c = !1, u = "none");
        const S = Date.now();
        if (u === "ok" && S - d < 6e4) return c;
        if (u === "error" && S - d < 5e3) return !1;
        try {
          return c = await this.checkFeatureGate(UNRESPONSIVE_EXT_HOST_ENHANCED_ATTACHMENTS_GATE, {
            disableExposureLog: !0
          }), d = S, u = "ok", c;
        } catch (y) {
          return c = !1, d = S, u = "error", this._logService.warn("[ExtHostCursor] Failed to check unresponsive extension host diagnostics gate", y), !1;
        }
      },
      v = () => {
        try {
          const S = collectExtHostResourceCountersHistorySnapshot();
          if (S === void 0) return;
          m = S, l.push(...S.samples), l.length > S.historySize && (l = l.slice(-S.historySize));
        } catch (S) {
          this._logService.warn("[ExtHostCursor] Failed to collect resource counters for unresponsive extension host diagnostics", S);
        }
      },
      g = S => {
        let y;
        try {
          y = collectExtHostActiveHandlesSnapshot();
        } catch (U) {
          this._logService.warn("[ExtHostCursor] Failed to collect active handles for unresponsive extension host diagnostics", U), y = {
            activeHandles: void 0
          };
        }
        let A;
        try {
          A = collectExtHostActiveResourcesSnapshot(y);
        } catch (U) {
          this._logService.warn("[ExtHostCursor] Failed to collect active resource inventory for unresponsive extension host diagnostics", U);
        }
        let C;
        try {
          C = collectExtHostChildProcessesSnapshot(y);
        } catch (U) {
          this._logService.warn("[ExtHostCursor] Failed to collect child process inventory for unresponsive extension host diagnostics", U);
        }
        const M = l;
        l = [];
        const b = M.length > 0 && m !== void 0 ? {
          ...m,
          samples: M
        } : void 0;
        this._proxy.$updateUnresponsiveExtHostDiagnostics({
          schemaVersion: 1,
          extHostPid: S,
          capturedAtTimeMs: Date.now(),
          eventLoopDelayHistory: this._eventLoopMonitor.dumpRecentEventLoopDelay(),
          activeResources: A,
          childProcesses: C,
          ...(b === void 0 ? {} : {
            resourceCounters: b
          })
        });
      },
      h = async S => {
        try {
          if (r) return;
          const y = await T();
          if (r) return;
          if (setRpcRequestStartedReportingEnabled(y), !y) {
            l = [], i = 0;
            return;
          }
          const A = this._getCurrentProcessPid();
          if (A === void 0) return;
          v(), i++, (S || i >= 10) && (i = 0, g(A));
        } catch (y) {
          this._logService.warn("[ExtHostCursor] Failed to collect unresponsive extension host diagnostics", y);
        }
      };
    this._unresponsiveDiagnosticsBufferDisposable.value = toDisposable(() => {
      r = !0, setRpcRequestStartedReportingEnabled(!1), o !== void 0 && (clearInterval(o), o = void 0);
    }), o = setInterval(() => {
      h(!1);
    }, 1e3), h(!0);
  }
  _getCurrentProcessPid() {
    const a = globalThis.process?.pid;
    return typeof a == "number" ? a : void 0;
  }
  _getExtensionHostKind() {
    return this._initData.remote.isRemote ? "remote" : this._initData.uiKind === UIKind.Web ? "webWorker" : "local";
  }
  getCursorCreds() {
    return this.cursorCreds;
  }
  getPrivacyMode() {
    return this.privacyMode;
  }
  getPrivacyModeEnum() {
    return this.privacyModeEnum;
  }
  getCommitAttributionEnabled() {
    return this._proxy.$getCommitAttributionEnabled();
  }
  getEligibleForSnippetLearning() {
    return this.eligibleForSnippetLearning;
  }
  isFileSyncClientEnabled() {
    return this._isFileSyncClientEnabled;
  }
  cppEnabled() {
    return this._cppEnabled;
  }
  cppConfig() {
    return this._cppConfig;
  }
  membershipType() {
    return this._membershipType;
  }
  getThirdPartyExtensibilityEnabled() {
    return this._thirdPartyExtensibilityEnabled;
  }
  getAllowUserLocalPluginImports() {
    return this._allowUserLocalPluginImports;
  }
  preferredEmbeddingModel() {
    return this._preferredEmbeddingModel;
  }
  indexingGrepEnabled() {
    return this._indexingGrepEnabled;
  }
  getCursorAuthToken() {
    return this.cursorAuthToken;
  }
  getAuthId() {
    return this._proxy.$getAuthId();
  }
  getUserId() {
    return this._proxy.$getUserId();
  }
  getRepoInfo() {
    return this._proxy.$getRepoInfo();
  }
  getPathEncryptionKey() {
    return this._proxy.$getPathEncryptionKey();
  }
  getTeamAdminSettings() {
    return this._proxy.$getTeamAdminSettings();
  }
  getTeamRepos() {
    return this._proxy.$getTeamRepos();
  }
  getEffectiveUserPlugins(a) {
    return this._proxy.$getEffectiveUserPlugins(a);
  }
  getManagedSkills() {
    return this._proxy.$getManagedSkills();
  }
  resolveProjectPlugins(a) {
    return this._proxy.$resolveProjectPlugins(a);
  }
  shareCanvasArtifact(a) {
    return this._proxy.$shareCanvasArtifact(a);
  }
  getUseLegacyTerminalTool() {
    return this._proxy.$getUseLegacyTerminalTool();
  }
  getMachineId() {
    return this._machineId;
  }
  getMacMachineId() {
    return this._macMachineId;
  }
  getIsAnysphereUser() {
    return this._isAnysphereUser;
  }
  getTeamId() {
    return this._activeTeamId;
  }
  getActiveTeamId() {
    return this._proxy.$getTeamId();
  }
  getPrivateInferenceEnablement() {
    return this._initData.environment.privateInferenceEnabled ? "enabled" : "disabled";
  }
  shouldBlockUriFromReading(a) {
    return this._proxy.$shouldBlockUriFromReading(a);
  }
  shouldIgnoreUri(a, n) {
    return this._proxy.$shouldIgnoreUri(a, n);
  }
  shouldIgnoreUris(a, n) {
    const s = [];
    for (let r = 0; r < a.length; r += 1e3) s.push(a.slice(r, r + 1e3));
    return Promise.all(s.map(r => this._proxy.$shouldIgnoreUris(r, n))).then(r => r.flat().map(o => o ?? void 0));
  }
  adminBlocklistPath() {
    return this._proxy.$adminBlocklistPath();
  }
  adminUnifiedJsonBlocklistPath() {
    return this._proxy.$adminUnifiedJsonBlocklistPath();
  }
  $changeCursorCreds(a) {
    return this.cursorCreds = a, this._onDidChangeCursorCreds.fire(a), Promise.resolve();
  }
  $changePrivacyMode(a) {
    const n = this.privacyMode;
    return this.privacyMode = a, n !== a && this._onDidChangePrivacyMode.fire(a), Promise.resolve();
  }
  $changePrivacyModeEnum(a) {
    const n = this.privacyModeEnum;
    return this.privacyModeEnum = a, n !== a && this._onDidChangePrivacyModeEnum.fire(a), Promise.resolve();
  }
  $changeSnippetLearningEligibility(a) {
    const n = this.eligibleForSnippetLearning;
    return this.eligibleForSnippetLearning = a, n !== a && this._onDidChangeSnippetLearningEligibility.fire(a), Promise.resolve();
  }
  $triggerCursorIgnoredFilesChange() {
    return this._onDidChangeCursorIgnoredFiles.fire(), Promise.resolve();
  }
  $onDidChangeHooks(a) {
    this._onDidChangeHooks.fire(a);
  }
  $onDidChangeMcpLease(a) {
    this._onDidChangeMcpLease.fire(mcpLeaseDeltaDtoToCursorEvent(a));
  }
  $onDidChangeMcpSnapshots(a) {
    this._onDidChangeMcpSnapshots.fire(a);
  }
  async $requestMcpLeaseElicitation(a, n, t, s) {
    const r = this._mcpLeaseElicitationHandlers.get(a);
    if (!r) return {
      action: "decline"
    };
    try {
      return await r(s);
    } catch {
      return {
        action: "decline"
      };
    }
  }
  $changeCursorAuthToken(a) {
    return this.cursorAuthToken = a, this._onDidChangeCursorAuthToken.fire(a), Promise.resolve();
  }
  $changeActiveTeamId(a) {
    return this._activeTeamId === a || (this._activeTeamId = a, this._onDidChangeActiveTeamId.fire(a)), Promise.resolve();
  }
  $changeTraceSampleRate(a, n) {
    return this._traceSampleRate = a, globalThis._CURSOR_OTEL_GET_SAMPLE_RATE = () => this._traceSampleRate, getProcessGlobalState().internalSampleRate = n, Promise.resolve();
  }
  $setLiveRequestTraceRecording(a) {
    return a === this._liveRequestTraceRecording || (this._liveRequestTraceRecording = a, a ? this._startLiveRequestTraceForwarding() : this._stopLiveRequestTraceForwarding()), Promise.resolve();
  }
  _startLiveRequestTraceForwarding() {
    globalThis._CURSOR_OTEL_LIVE_SPAN_SINK = a => {
      this._liveRequestTraceSpanBuffer.length >= Ie.LIVE_REQUEST_TRACE_MAX_BUFFER || this._liveRequestTraceSpanBuffer.push(a);
    }, this._liveRequestTraceFlushTimer = setInterval(() => this._flushLiveRequestTraceSpans(), Ie.LIVE_REQUEST_TRACE_FLUSH_INTERVAL_MS);
  }
  _stopLiveRequestTraceForwarding() {
    globalThis._CURSOR_OTEL_LIVE_SPAN_SINK = void 0, this._liveRequestTraceFlushTimer !== void 0 && (clearInterval(this._liveRequestTraceFlushTimer), this._liveRequestTraceFlushTimer = void 0), this._flushLiveRequestTraceSpans();
  }
  _flushLiveRequestTraceSpans() {
    if (this._liveRequestTraceSpanBuffer.length === 0) return;
    const a = this._liveRequestTraceSpanBuffer;
    this._liveRequestTraceSpanBuffer = [], this._proxy.$recordLiveRequestTraceSpans(a).catch(() => {});
  }
  $triggerCursorIndex(a) {
    return this._onDidRequestRepoIndex.fire(a), Promise.resolve();
  }
  $triggerCursorInterrupt(a) {
    return this._onDidRequestRepoInterrupt.fire(a), Promise.resolve();
  }
  $changeFileSyncClientEnabled(a) {
    return this._isFileSyncClientEnabled = a, this._onDidChangeFileSyncClientEnabled.fire(a), Promise.resolve();
  }
  $changeIndexingGrepEnabled(a) {
    return this._indexingGrepEnabled = a, this._onDidChangeIndexingGrepEnabled.fire(a), Promise.resolve();
  }
  $changeCppEnabled(a) {
    return this._cppEnabled = a, this._onDidChangeCppEnabled.fire(a), Promise.resolve();
  }
  $changeCppConfig(a) {
    return this._cppConfig = a, this._onDidChangeCppConfig.fire(a), Promise.resolve();
  }
  $changeMembershipType(a) {
    return this._membershipType = a, this._onDidChangeMembershipType.fire(a), Promise.resolve();
  }
  $changeThirdPartyExtensibilityEnabled(a) {
    return this._thirdPartyExtensibilityEnabled = a, this._onDidChangeThirdPartyExtensibilityEnabled.fire(a), Promise.resolve();
  }
  $changeAllowUserLocalPluginImports(a) {
    return this._allowUserLocalPluginImports = a, this._onDidChangeAllowUserLocalPluginImports.fire(a), Promise.resolve();
  }
  $changeUseLegacyTerminalTool(a) {
    return this._onDidChangeUseLegacyTerminalTool.fire(a), Promise.resolve();
  }
  $notifyFeatureGateSnapshot(a) {
    for (const [n, t] of Object.entries(a)) this._featureGateSnapshot.set(n, t), this._featureGateExposureSent.delete(n);
  }
  $notifyExperimentChanges(a, n, t, s) {
    if (this._experimentOverridesForHeader = s, a === void 0) this._featureGateCache.clear(), this._featureGateInFlight.clear(), this._featureGateExposureSent.clear(), this._unresponsiveDiagnosticsGateCacheVersion++;else {
      for (const r of a) {
        const o = r;
        this._featureGateCache.delete(o), this._featureGateInFlight.delete(o), this._featureGateExposureSent.delete(o);
      }
      a.includes(UNRESPONSIVE_EXT_HOST_ENHANCED_ATTACHMENTS_GATE) && this._unresponsiveDiagnosticsGateCacheVersion++;
    }
    return this._onDidChangeGates.fire({
      changedGates: a,
      changedExperiments: n,
      changedConfigs: t
    }), Promise.resolve();
  }
  updateUploadProgress(a, n, t = !1) {
    this._proxy.$updateUploadProgress(a, n, t);
  }
  $getIndexProviderGetGlobalStatus() {
    const a = this._indexProviderGetGlobalStatus;
    return a ? a() : Promise.resolve(void 0);
  }
  $getIndexProviderGetStatus(a) {
    const n = this._indexProviderGetStatus?.(a);
    return n || Promise.resolve(void 0);
  }
  $getIndexProviderGetRepoInfo() {
    return this._indexProvider ? this._indexProvider.getRepoInfo() : Promise.resolve(void 0);
  }
  $getIndexProviderGetQueryOnlyRepoInfo() {
    return this._indexProvider ? this._indexProvider.getQueryOnlyRepoInfo() : Promise.resolve(void 0);
  }
  $getIndexProviderGetPathEncryptionKey() {
    return this._indexProvider ? this._indexProvider.getPathEncryptionKey() : Promise.resolve(void 0);
  }
  $getIndexProviderEncryptPaths(a) {
    return this._indexProvider ? this._indexProvider.encryptPaths(a) : Promise.resolve(a.paths);
  }
  $getIndexProviderDecryptPaths(a) {
    return this._indexProvider ? this._indexProvider.decryptPaths(a) : Promise.resolve(a.paths);
  }
  $getIndexProviderCompileGlobFilter(a) {
    return this._indexProvider ? this._indexProvider.compileGlobFilter(a) : Promise.resolve({
      globFilter: void 0,
      notGlobFilter: void 0
    });
  }
  $getIndexProviderGetCodebases() {
    return this._indexProvider ? this._indexProvider.getCodebases() : Promise.resolve(void 0);
  }
  $getIndexProviderGetIndexingProgress(a) {
    const n = this._indexProviderGetIndexingProgress;
    return n ? n(a) : Promise.resolve(void 0);
  }
  $getIndexProviderGetCurrentJobs(a) {
    const n = this._indexProviderGetCurrentJobs;
    return n ? n(a) : Promise.resolve(void 0);
  }
  $getIndexProviderGetHighLevelFolderDescription() {
    return this._indexProviderGetHighLevelFolderDescription?.() ?? Promise.resolve(void 0);
  }
  async $getIndexProviderGetEmbeddableFilesPath() {
    const a = await this._indexProviderGetEmbeddableFilesPath?.();
    return a ? URI.from(a) : void 0;
  }
  async $forceFlushExtHostEventLogger() {
    return this._extHostEventLogger?.forceFlush();
  }
  async $recordExtHostEvent(a) {
    return this._extHostEventLogger?.recordExtHostEvent(a);
  }
  _normalizeAggMetricTags(a) {
    return a ? Array.isArray(a) ? a.reduce((n, t) => {
      const s = t.indexOf(":");
      return s === -1 ? n[t] = "" : n[t.substring(0, s)] = t.substring(s + 1), n;
    }, {}) : a : {};
  }
  $notifyMetricsProviderBatch(a) {
    if (this._metricsProviderBatch) {
      for (let n = 0; n < a.length; n++) {
        const t = a[n].tags;
        (t === void 0 || Array.isArray(t)) && (a[n].tags = this._normalizeAggMetricTags(t));
      }
      this._metricsProviderBatch(a);
    }
  }
  async $flushMetricsProvider() {
    await this._metricsProviderFlush?.();
  }
  $getStructuredLogProviderDebug(a, n, t) {
    const s = this._structuredLogDebug;
    return s && s(a, n, t), Promise.resolve();
  }
  $getStructuredLogProviderInfo(a, n, t) {
    const s = this._structuredLogInfo;
    return s && s(a, n, t), Promise.resolve();
  }
  $getStructuredLogProviderWarn(a, n, t) {
    const s = this._structuredLogWarn;
    return s && s(a, n, t), Promise.resolve();
  }
  $getStructuredLogProviderError(a, n, t, s) {
    const r = this._structuredLogError;
    return r && r(a, n, t, s), Promise.resolve();
  }
  $getDiffingProviderWordDiff(a, n) {
    const t = this._wordDiff;
    return t ? t(a, n) : Promise.resolve({
      changes: [{
        value: n,
        added: !0
      }, {
        value: a,
        removed: !0
      }]
    });
  }
  async $getEverythingProviderRunCommand(a, n, t) {
    const s = this._runCommandsByName.get(a);
    if (!s) return;
    const r = new AbortController(),
      o = t.isCancellationRequested ? void 0 : t.onCancellationRequested(() => r.abort());
    try {
      return t.isCancellationRequested && r.abort(), await raceCancellationError(Promise.resolve(s(a, n, r.signal)), t);
    } finally {
      o?.dispose();
    }
  }
  async $getEverythingAllLocalProviderRunCommand(a, n) {
    const t = this._runAllLocalCommands.slice();
    if (t.length > 0) {
      const s = [];
      for (const o of t) s.push(o(a, n));
      const r = await Promise.allSettled(s);
      for (const o of r) if (o.status === "fulfilled" && o.value !== void 0) return o.value;
    }
  }
  getCppSessionId(a = this._getCurrentWorkspaceId()) {
    return this._cppSessionIdsByWorkspace.get(a);
  }
  getCppTelemEnabled() {
    return (this._cppTelemEnabled ?? !1) && this.getPrivacyMode() === !1;
  }
  onDidChangeIndexingStatus() {
    return this._scheduleIndexingStatusSnapshot(), toDisposable(() => {
      this._proxy.$unregisterOnDidChangeIndexingStatus();
    });
  }
  _scheduleIndexingStatusSnapshot() {
    this._indexingSnapshotPendingCount++, !this._indexingSnapshotInFlight && (this._indexingSnapshotInFlight = !0, this._runIndexingStatusSnapshotLoop());
  }
  async _runIndexingStatusSnapshotLoop() {
    try {
      for (; this._indexingSnapshotPendingCount > 0;) {
        this._indexingSnapshotPendingCount--;
        try {
          const a = await this._collectIndexingStatusSnapshot();
          this._proxy.$onDidChangeIndexingStatus(a);
        } catch (a) {
          this._logService.warn("[ExtHostCursor] Failed to collect indexing status snapshot", a), this._proxy.$onDidChangeIndexingStatus();
        }
      }
    } finally {
      this._indexingSnapshotInFlight = !1, this._indexingSnapshotPendingCount > 0 && (this._indexingSnapshotInFlight = !0, this._runIndexingStatusSnapshotLoop());
    }
  }
  async _collectIndexingStatusSnapshot() {
    const a = this._indexProviderGetGlobalStatus,
      n = a ? await a() : void 0;
    let t;
    const s = {},
      r = {};
    if (n?.case === "indexing" && this._indexProvider && (t = await this._indexProvider.getCodebases(), t !== void 0)) {
      const o = this._indexProviderGetIndexingProgress,
        i = this._indexProviderGetCurrentJobs;
      for (const l of t) {
        const m = o ? await o(l) : void 0;
        m !== void 0 && (s[l] = m);
        const d = i ? await i(l) : void 0;
        d !== void 0 && (r[l] = d);
      }
    }
    return {
      globalStatus: n,
      codebases: t,
      indexingProgressByCodebase: s,
      jobsByCodebase: r
    };
  }
  async triggerRefreshCursorAuthToken() {
    await this._proxy.$triggerRefreshCursorAuthToken(), this.cursorAuthToken = await this._proxy.$getCursorAuthToken();
  }
  registerExtHostEventLogger(a) {
    return this._extHostEventLogger = a, this._proxy.$registerExtHostEventLogger(), toDisposable(() => {
      this._proxy.$unregisterExtHostEventLogger(), this._extHostEventLogger = void 0;
    });
  }
  registerIndexProvider(a) {
    return this._indexProviderGetCurrentJobs = a.getCurrentJobs, this._indexProviderGetIndexingProgress = a.getIndexingProgress, this._indexProviderGetStatus = a.getStatus, this._indexProviderGetHighLevelFolderDescription = a.getHighLevelFolderDescription, this._indexProviderGetEmbeddableFilesPath = a.getEmbeddableFilesPath, this._indexProviderGetGlobalStatus = a.getGlobalStatus, this._indexProvider = a, this._proxy.$registerIndexProvider(), toDisposable(() => {
      this._proxy.$unregisterIndexProvider(), this._indexProviderGetCurrentJobs = void 0, this._indexProviderGetIndexingProgress = void 0, this._indexProviderGetStatus = void 0, this._indexProviderGetHighLevelFolderDescription = void 0, this._indexProviderGetEmbeddableFilesPath = void 0, this._indexProviderGetGlobalStatus = void 0, this._indexProvider = void 0;
    });
  }
  async $acceptedSuggestion(a) {
    this._codeAnalyticsListener?.acceptedSuggestion?.(a);
  }
  async $generatedSuggestion(a) {
    this._codeAnalyticsListener?.generatedSuggestion?.(a);
  }
  registerCodeAnalyticsListener(a) {
    return this._codeAnalyticsListener = a, this._proxy.$registerCodeAnalyticsListener(), toDisposable(() => {
      this._proxy.$unregisterCodeAnalyticsListener(), this._codeAnalyticsListener = void 0;
    });
  }
  registerShadowServerProvider(a) {
    return this._startShadowServer = a.start, this._proxy.$registerShadowServerProvider(), toDisposable(() => {
      this._proxy.$unregisterShadowServerProvider(), this._startShadowServer = void 0;
    });
  }
  $getShadowServerProviderStart(a) {
    return this._startShadowServer && this._startShadowServer(a, new Proxy({}, {
      get: (n, t, s) => {
        if (typeof t == "string") {
          const r = ShadowWorkspaceService.methods[t]?.I;
          if (r === void 0) return;
          const o = ShadowWorkspaceService.methods[t]?.O;
          if (o === void 0) return;
          const i = t;
          return async (l, m) => {
            const d = new r(l),
              c = new CancellationTokenSource();
            m.signal.aborted && c.cancel();
            const u = () => {
              c.cancel();
            };
            m.signal.addEventListener("abort", u, {
              once: !0
            });
            try {
              const _ = await this._proxy.$callShadowServer(i, VSBuffer.wrap(d.toBinary()), c.token);
              return o.fromBinary(_.buffer);
            } finally {
              m.signal.removeEventListener("abort", u);
            }
          };
        }
      }
    })), Promise.resolve();
  }