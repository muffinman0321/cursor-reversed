constructor(n, a, r, s, o, i, l, m) {
    this._tracingService = a, this._logService = r, this._initData = s, this._processMonitor = o, this._eventLoopMonitor = i, this._extensionService = l, this._documentMemoryMonitor = m, this._cursorRulesBatchGeneration = 0, this._cursorRulesBatchSendQueue = Promise.resolve(), this._agentSkillsBatchGeneration = 0, this._agentSkillsBatchSendQueue = Promise.resolve(), this._store = new ke(), this._onDidChangeCursorCreds = new w(), this.onDidChangeCursorCreds = this._onDidChangeCursorCreds.event, this._onDidChangePrivacyMode = new w(), this.onDidChangePrivacyMode = this._onDidChangePrivacyMode.event, this._onDidChangePrivacyModeEnum = new w(), this.onDidChangePrivacyModeEnum = this._onDidChangePrivacyModeEnum.event, this._onDidChangeSnippetLearningEligibility = new w(), this.onDidChangeSnippetLearningEligibility = this._onDidChangeSnippetLearningEligibility.event, this._onDidChangeCursorAuthToken = new w(), this.onDidChangeCursorAuthToken = this._onDidChangeCursorAuthToken.event, this._onDidChangeActiveTeamId = new w(), this.onDidChangeActiveTeamId = this._onDidChangeActiveTeamId.event, this._onDidRequestRepoIndex = new w(), this.onDidRequestRepoIndex = this._onDidRequestRepoIndex.event, this._onDidRequestRepoInterrupt = new w(), this.onDidRequestRepoInterrupt = this._onDidRequestRepoInterrupt.event, this._onDidChangeFileSyncClientEnabled = new w(), this.onDidChangeFileSyncClientEnabled = this._onDidChangeFileSyncClientEnabled.event, this._onDidChangeIndexingGrepEnabled = new w(), this.onDidChangeIndexingGrepEnabled = this._onDidChangeIndexingGrepEnabled.event, this._onDidChangeCppEnabled = new w(), this.onDidChangeCppEnabled = this._onDidChangeCppEnabled.event, this._onDidChangeCppConfig = new w(), this.onDidChangeCppConfig = this._onDidChangeCppConfig.event, this._onDidChangeMembershipType = new w(), this.onDidChangeMembershipType = this._onDidChangeMembershipType.event, this._onDidChangeThirdPartyExtensibilityEnabled = new w(), this.onDidChangeThirdPartyExtensibilityEnabled = this._onDidChangeThirdPartyExtensibilityEnabled.event, this._onDidChangeAllowUserLocalPluginImports = new w(), this.onDidChangeAllowUserLocalPluginImports = this._onDidChangeAllowUserLocalPluginImports.event, this._onDidChangeUseLegacyTerminalTool = new w(), this.onDidChangeUseLegacyTerminalTool = this._onDidChangeUseLegacyTerminalTool.event, this._onProcessConfigUpdate = new w(), this.onProcessConfigUpdate = this._onProcessConfigUpdate.event, this._onDidChangeCursorIgnoredFiles = new w(), this.onDidChangeCursorIgnoredFiles = this._onDidChangeCursorIgnoredFiles.event, this._onDidChangeGates = new w(), this.onDidChangeGates = this._onDidChangeGates.event, this._onDidRegisterMcpProvider = new w(), this.onDidRegisterMcpProvider = this._onDidRegisterMcpProvider.event, this._onDidUnregisterMcpProvider = new w(), this.onDidUnregisterMcpProvider = this._onDidUnregisterMcpProvider.event, this._onDidChangeHooks = new w(), this.onDidChangeHooks = this._onDidChangeHooks.event, this._onDidChangeMcpLease = new w(), this.onDidChangeMcpLease = this._onDidChangeMcpLease.event, this._onDidChangeMcpSnapshots = new w(), this.onDidChangeMcpSnapshots = this._onDidChangeMcpSnapshots.event, this._mcpSnapshotPushConsecutiveFailures = 0, this._mcpSnapshotPushQueued = new Map(), this._mcpLeaseChangeListenerRefCount = 0, this._mcpLeaseElicitationHandlers = new Map(), this.privacyMode = !0, this.privacyModeEnum = Pr.NO_STORAGE, this.eligibleForSnippetLearning = !1, this._isFileSyncClientEnabled = !0, this._indexingGrepEnabled = !1, this._cppEnabled = !0, this._commonMetricTags = {}, this._thirdPartyExtensibilityEnabled = !0, this._allowUserLocalPluginImports = !0, this._traceSampleRate = .01, this._liveRequestTraceRecording = !1, this._liveRequestTraceSpanBuffer = [], this._featureGateCache = new wot({
      ttlMs: Bot
    }), this._featureGateInFlight = new Map(), this._featureGateSnapshot = new Map(), this._featureGateExposureSent = new Set(), this._unresponsiveDiagnosticsGateCacheVersion = 0, this._eldMonitorDisposable = this._store.add(new va()), this._disposed = !1, this._unresponsiveDiagnosticsBufferDisposable = this._store.add(new va()), this._indexingSnapshotInFlight = !1, this._indexingSnapshotPendingCount = 0, this._grepProviderTrackedStateSnapshotDisposable = this._store.add(new va()), this._grepProviderTrackedStateResetDisposable = this._store.add(new va()), this._runCommandsByName = new Map(), this._runAllLocalCommands = [], this._cppSessionIdsByWorkspace = new Map(), this._isAnysphereUser = !1, this._structuredLogger = {
      _serviceBrand: void 0,
      debug: (u, p, _, g) => {
        this._logStructuredDebug(u, p, _, g);
      },
      info: (u, p, _, g) => {
        this._logStructuredInfo(u, p, _, g);
      },
      warn: (u, p, _, g) => {
        this._logStructuredWarn(u, p, _, g);
      },
      error: (u, p, _, g, v) => {
        this._logStructuredError(u, p, _, g, v);
      },
      registerProvider: () => {},
      unregisterProvider: () => {},
      setPlatformTag: () => {}
    }, this._reasonedAbortControllerFactory = new aWe(this._structuredLogger), this._extHostEventLogger = void 0, this._codeAnalyticsListener = void 0, this.DEFAULT_TIMEOUT_FOR_ALL_STREAMS = hU, this._streamIdToStreamController = new Map(), this._sharedConnectStreamIdToStreamController = new Map(), this._sharedConnectStreamCleanup = new Map(), this._connectionTokenProviderOv = new tr(), this._agentExecProviderOv = new tr(), this._agentExecControllers = new Map(), this._agentExecCancelledBeforeStart = new Set(), this._agentExecSessions = new Map(), this._agentExecMcpClients = new Map(), this._agentExecPermissionsEmitters = this._store.add(new Er()), this._localAgentRuntimeProvider = new tr(), this._localAgentExecStreams = new Map(), this._editHistoryProvider = void 0, this._connectTransportProvider = void 0, this._mcpProviders = new Map(), this._cursorRulesProvider = new tr(), this._backgroundShellProvider = new tr(), this._canvasServerProvider = new tr(), this._subagentsProvider = new tr(), this._pluginsProvider = new tr(), this._pluginsSnapshotPushQueued = !1, this._extensionPluginOwners = new Set(), this._extensionPluginPaths = new Map(), this._proxy = n.getProxy(Te.MainThreadCursor), this._aggMetricBatcher = new Rot(u => this._proxy.$aggMetricsBatch(u), {
      onError: u => this._logService.warn("[ExtHostCursor] Failed to flush aggregating metric batch", u)
    }), this._routedGrepProvider = {
      queryContent: (u, p, _) => this._proxy.$queryRegisteredGrepProviderContent(u, p, _),
      warmup: u => (this._proxy.$warmupRegisteredGrepProvider(u), !0),
      getTrackedState: u => this._proxy.$getRegisteredGrepProviderTrackedState(u)
    }, this._processMonitor.onProcessSpawned(u => {
      this._proxy.$onProcessSpawned(u);
    }), this._store.add(this._extensionService.onDidDeactivateExtension(u => {
      this.cleanupExtensionPlugins(u.value).catch(p => {
        this._logService.warn(`[ExtHostCursor] Failed cleaning up extension plugins for '${u.value}'`, p);
      });
    })), this._store.add(eWe("extension", this._tracingService)), this._proxy.$getCursorCreds().then(u => {
      this.cursorCreds = u, this._onDidChangeCursorCreds.fire(u);
    }), this._proxy.$getPrivacyMode().then(u => {
      this.privacyMode = u, this._onDidChangePrivacyMode.fire(u);
    }), this._proxy.$getPrivacyModeEnum().then(u => {
      this.privacyModeEnum = u, this._onDidChangePrivacyModeEnum.fire(u);
    }), this._proxy.$getEligibleForSnippetLearning().then(u => {
      this.eligibleForSnippetLearning = u, this._onDidChangeSnippetLearningEligibility.fire(u);
    }), Promise.all([this._proxy.$getCursorAuthToken(), this._proxy.$getTeamId()]).then(([u, p]) => {
      if (this._activeTeamId = p, this.cursorAuthToken = u, this._onDidChangeCursorAuthToken.fire(u), u === void 0) {
        let v = 0,
          R = !1;
        const E = setInterval(async () => {
            if (v += 500, v > 3e4) {
              S();
              return;
            }
            try {
              const [C, I] = await Promise.all([this._proxy.$getCursorAuthToken(), this._proxy.$getTeamId()]);
              C !== void 0 && (S(), this._activeTeamId = I, this.cursorAuthToken = C, this._onDidChangeCursorAuthToken.fire(C));
            } catch {}
          }, 500),
          S = () => {
            R || (R = !0, clearInterval(E));
          };
        this._store.add(de(S));
      }
    }), Promise.all([this._proxy.$getCursorCreds(), this._proxy.$getCursorAuthToken(), this._proxy.$getPrivacyMode()]).then(([u, p, _]) => {
      u?.backendUrl && p && globalThis._CURSOR_OTEL_INIT_EXPORTER && globalThis._CURSOR_OTEL_INIT_EXPORTER(u.backendUrl, p, _).catch(g => {
        this._logService.warn("[ExtHostCursor] Failed to initialize OTLP exporter", g);
      });
    }).catch(u => {
      this._logService.warn("[ExtHostCursor] Failed to get credentials for OTLP exporter", u);
    });
    const d = () => {
      const u = this.cursorCreds,
        p = this.cursorAuthToken,
        _ = this.privacyMode;
      u?.backendUrl && p && globalThis._CURSOR_OTEL_INIT_EXPORTER && globalThis._CURSOR_OTEL_INIT_EXPORTER(u.backendUrl, p, _).catch(g => {
        this._logService.warn("[ExtHostCursor] Failed to update OTLP exporter", g);
      });
    };
    if (this._store.add(this.onDidChangeCursorCreds(() => {
      d();
    })), this._store.add(this.onDidChangeCursorAuthToken(() => {
      d();
    })), this._store.add(this.onDidChangePrivacyMode(() => {
      d();
    })), this._proxy.$getTraceSampleRate().then(u => {
      this._traceSampleRate = u, globalThis._CURSOR_OTEL_GET_SAMPLE_RATE = () => this._traceSampleRate;
    }).catch(u => {
      this._logService.warn("[ExtHostCursor] Failed to get trace sample rate", u);
    }), this._proxy.$isFileSyncClientEnabled().then(u => {
      this._isFileSyncClientEnabled = u;
    }), this._proxy.$cppEnabled().then(u => {
      this._cppEnabled = u;
    }), this._proxy.$cppConfig().then(u => {
      this._cppConfig = u, this._onDidChangeCppConfig.fire(u);
    }), this._proxy.$membershipType().then(u => {
      this._membershipType = u, this._onDidChangeMembershipType.fire(u);
    }), this._proxy.$preferredEmbeddingModel().then(u => {
      this._preferredEmbeddingModel = u;
    }), this._proxy.$getMachineId().then(u => {
      this._machineId = u;
    }), this._proxy.$getMacMachineId().then(u => {
      this._macMachineId = u;
    }), this._proxy.$getIsAnysphereUser().then(u => {
      this._isAnysphereUser = u;
    }), this._startELDMonitoring(), this._startUnresponsiveDiagnosticsBuffering(), this._startProcessStatsSampler(), this._documentMemoryMonitor !== void 0) {
      const u = Mot(this._initData);
      this._store.add(this._documentMemoryMonitor.start({
        isInternalUser: () => this._isAnysphereUser,
        checkFeatureGate: (p, _) => this.checkFeatureGate(p, _),
        emitDistribution: (p, _, g) => this._aggMetricBatcher.add({
          kind: "distribution",
          stat: p,
          value: _,
          tags: g
        }),
        warn: (p, _) => this._logService.warn(p, _),
        hostTags: u
      }));
    }
  }
  _getCurrentWorkspaceId() {
    return this._initData.environment.windowWorkspaceId ?? this._initData.workspace?.id ?? UMe.id;
  }
  async $updateCppSessionId(n) {
    if (n.sessionId === void 0) {
      this._cppSessionIdsByWorkspace.delete(n.workspaceId);
      return;
    }
    this._cppSessionIdsByWorkspace.set(n.workspaceId, n.sessionId);
  }
  getCurrentWindowWorkspaceId() {
    return this._getCurrentWorkspaceId();
  }
  async $updateCppTelemEnabled(n) {
    this._cppTelemEnabled = n;
  }
  async $changePreferredEmbeddingModel(n) {
    this._preferredEmbeddingModel = n;
  }
  dispose() {
    this._disposed = !0, this._mcpLeaseChangeListenerRefCount > 0 && (this._mcpLeaseChangeListenerRefCount = 0, this._proxy.$unregisterMcpLeaseChangeListener()), this._liveRequestTraceRecording && (this._liveRequestTraceRecording = !1, this._stopLiveRequestTraceForwarding()), this._aggMetricBatcher.dispose(), this._store.dispose();
  }
  _logStructuredDebug(n, a, r, s) {
    this._proxy.$logStructuredDebug(n, a, r, s);
  }
  _logStructuredInfo(n, a, r, s) {
    this._proxy.$logStructuredInfo(n, a, r, s);
  }
  _logStructuredWarn(n, a, r, s) {
    this._proxy.$logStructuredWarn(n, a, r, s);
  }
  _logStructuredError(n, a, r, s, o) {
    const i = r ? vi(r) : void 0;
    this._proxy.$logStructuredError(n, a, i, s, o);
  }
  _startELDMonitoring() {
    const n = this._getExtensionHostKind();
    try {
      this._eldMonitorDisposable.value = this._eventLoopMonitor.startMonitoring(a => {
        const r = {
            ...a.tags,
            ...this._commonMetricTags
          },
          s = {
            ...a,
            tags: r
          };
        this._metricsProviderBatch ? this._metricsProviderBatch([{
          kind: "distribution",
          stat: s.stat,
          value: s.value,
          tags: r
        }]) : this.metricsDistribution(s);
      }, n);
    } catch (a) {
      this._logService.warn("[ExtHostCursor] Failed to start event loop delay monitoring", a);
      return;
    }
    this._proxy.$getExtHostEventLoopLagSummaryConfig().then(a => {
      this._disposed || !a || !(a.intervalMs > 0) || this._eventLoopMonitor.enableLagSummary({
        emitter: r => {
          try {
            this._proxy.$reportExtHostEventLoopLagSummary(r);
          } catch {}
        },
        intervalMs: a.intervalMs,
        minWindowMaxMs: cGe
      });
    }, a => {
      this._logService.warn("[ExtHostCursor] Failed to fetch event loop lag summary config; analytics summary disabled", a);
    });
  }
  _startProcessStatsSampler() {
    const n = globalThis.process;
    if (!n || typeof n.cpuUsage != "function" || typeof n.memoryUsage != "function") return;
    const a = n.cpuUsage.bind(n),
      r = n.memoryUsage.bind(n);
    this._proxy.$getExtHostProcessStatsConfig().then(s => {
      if (this._disposed || !s || !(s.intervalMs > 0)) return;
      const o = 1024 * 1024;
      let i = a(),
        l = Date.now();
      const m = setInterval(() => {
        const d = a(),
          u = Date.now(),
          p = (u - l) * 1e3,
          _ = d.user - i.user + (d.system - i.system);
        if (i = d, l = u, p <= 0) return;
        const g = r();
        try {
          this._proxy.$reportExtHostProcessStats({
            busyCores: _ / p,
            rssMb: g.rss / o,
            heapUsedMb: g.heapUsed / o,
            heapTotalMb: g.heapTotal / o,
            externalMb: g.external / o
          });
        } catch {}
      }, s.intervalMs);
      this._store.add(de(() => clearInterval(m)));
    }, s => {
      this._logService.warn("[ExtHostCursor] Failed to fetch process stats config; sampling disabled", s);
    });
  }
  _startUnresponsiveDiagnosticsBuffering() {
    let o = !1,
      i,
      l = 0,
      m = [],
      d,
      u = 0,
      p = !1,
      _ = "none",
      g = this._unresponsiveDiagnosticsGateCacheVersion;
    const v = async () => {
        g !== this._unresponsiveDiagnosticsGateCacheVersion && (g = this._unresponsiveDiagnosticsGateCacheVersion, u = 0, p = !1, _ = "none");
        const C = Date.now();
        if (_ === "ok" && C - u < 6e4) return p;
        if (_ === "error" && C - u < 5e3) return !1;
        try {
          return p = await this.checkFeatureGate(Pce, {
            disableExposureLog: !0
          }), u = C, _ = "ok", p;
        } catch (I) {
          return p = !1, u = C, _ = "error", this._logService.warn("[ExtHostCursor] Failed to check unresponsive extension host diagnostics gate", I), !1;
        }
      },
      R = () => {
        try {
          const C = Txe();
          if (C === void 0) return;
          d = C, m.push(...C.samples), m.length > C.historySize && (m = m.slice(-C.historySize));
        } catch (C) {
          this._logService.warn("[ExtHostCursor] Failed to collect resource counters for unresponsive extension host diagnostics", C);
        }
      },
      E = C => {
        let I;
        try {
          I = gxe();
        } catch (q) {
          this._logService.warn("[ExtHostCursor] Failed to collect active handles for unresponsive extension host diagnostics", q), I = {
            activeHandles: void 0
          };
        }
        let M;
        try {
          M = KV(I);
        } catch (q) {
          this._logService.warn("[ExtHostCursor] Failed to collect active resource inventory for unresponsive extension host diagnostics", q);
        }
        let N;
        try {
          N = $V(I);
        } catch (q) {
          this._logService.warn("[ExtHostCursor] Failed to collect child process inventory for unresponsive extension host diagnostics", q);
        }
        const U = m;
        m = [];
        const B = U.length > 0 && d !== void 0 ? {
          ...d,
          samples: U
        } : void 0;
        this._proxy.$updateUnresponsiveExtHostDiagnostics({
          schemaVersion: 1,
          extHostPid: C,
          capturedAtTimeMs: Date.now(),
          eventLoopDelayHistory: this._eventLoopMonitor.dumpRecentEventLoopDelay(),
          activeResources: M,
          childProcesses: N,
          ...(B === void 0 ? {} : {
            resourceCounters: B
          })
        });
      },
      S = async C => {
        try {
          if (o) return;
          const I = await v();
          if (o) return;
          if (J4(I), !I) {
            m = [], l = 0;
            return;
          }
          const M = this._getCurrentProcessPid();
          if (M === void 0) return;
          R(), l++, (C || l >= 10) && (l = 0, E(M));
        } catch (I) {
          this._logService.warn("[ExtHostCursor] Failed to collect unresponsive extension host diagnostics", I);
        }
      };
    this._unresponsiveDiagnosticsBufferDisposable.value = de(() => {
      o = !0, J4(!1), i !== void 0 && (clearInterval(i), i = void 0);
    }), i = setInterval(() => {
      S(!1);
    }, 1e3), S(!0);
  }
  _getCurrentProcessPid() {
    const n = globalThis.process?.pid;
    return typeof n == "number" ? n : void 0;
  }
  _getExtensionHostKind() {
    return this._initData.remote.isRemote ? "remote" : this._initData.uiKind === qd.Web ? "webWorker" : "local";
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
  getEffectiveUserPlugins(n) {
    return this._proxy.$getEffectiveUserPlugins(n);
  }
  getManagedSkills() {
    return this._proxy.$getManagedSkills();
  }
  resolveProjectPlugins(n) {
    return this._proxy.$resolveProjectPlugins(n);
  }
  shareCanvasArtifact(n) {
    return this._proxy.$shareCanvasArtifact(n);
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
  shouldBlockUriFromReading(n) {
    return this._proxy.$shouldBlockUriFromReading(n);
  }
  shouldIgnoreUri(n, a) {
    return this._proxy.$shouldIgnoreUri(n, a);
  }
  shouldIgnoreUris(n, a) {
    const s = [];
    for (let o = 0; o < n.length; o += 1e3) s.push(n.slice(o, o + 1e3));
    return Promise.all(s.map(o => this._proxy.$shouldIgnoreUris(o, a))).then(o => o.flat().map(i => i ?? void 0));
  }
  adminBlocklistPath() {
    return this._proxy.$adminBlocklistPath();
  }
  adminUnifiedJsonBlocklistPath() {
    return this._proxy.$adminUnifiedJsonBlocklistPath();
  }
  $changeCursorCreds(n) {
    return this.cursorCreds = n, this._onDidChangeCursorCreds.fire(n), Promise.resolve();
  }
  $changePrivacyMode(n) {
    const a = this.privacyMode;
    return this.privacyMode = n, a !== n && this._onDidChangePrivacyMode.fire(n), Promise.resolve();
  }
  $changePrivacyModeEnum(n) {
    const a = this.privacyModeEnum;
    return this.privacyModeEnum = n, a !== n && this._onDidChangePrivacyModeEnum.fire(n), Promise.resolve();
  }
  $changeSnippetLearningEligibility(n) {
    const a = this.eligibleForSnippetLearning;
    return this.eligibleForSnippetLearning = n, a !== n && this._onDidChangeSnippetLearningEligibility.fire(n), Promise.resolve();
  }
  $triggerCursorIgnoredFilesChange() {
    return this._onDidChangeCursorIgnoredFiles.fire(), Promise.resolve();
  }
  $onDidChangeHooks(n) {
    this._onDidChangeHooks.fire(n);
  }
  $onDidChangeMcpLease(n) {
    this._onDidChangeMcpLease.fire(Hot(n));
  }
  $onDidChangeMcpSnapshots(n) {
    this._onDidChangeMcpSnapshots.fire(n);
  }
  async $requestMcpLeaseElicitation(n, a, r, s) {
    const o = this._mcpLeaseElicitationHandlers.get(n);
    if (!o) return {
      action: "decline"
    };
    try {
      return await o(s);
    } catch {
      return {
        action: "decline"
      };
    }
  }
  $changeCursorAuthToken(n) {
    return this.cursorAuthToken = n, this._onDidChangeCursorAuthToken.fire(n), Promise.resolve();
  }
  $changeActiveTeamId(n) {
    return this._activeTeamId === n || (this._activeTeamId = n, this._onDidChangeActiveTeamId.fire(n)), Promise.resolve();
  }
  $changeTraceSampleRate(n, a) {
    return this._traceSampleRate = n, globalThis._CURSOR_OTEL_GET_SAMPLE_RATE = () => this._traceSampleRate, ua().internalSampleRate = a, Promise.resolve();
  }
  $setLiveRequestTraceRecording(n) {
    return n === this._liveRequestTraceRecording || (this._liveRequestTraceRecording = n, n ? this._startLiveRequestTraceForwarding() : this._stopLiveRequestTraceForwarding()), Promise.resolve();
  }
  _startLiveRequestTraceForwarding() {
    globalThis._CURSOR_OTEL_LIVE_SPAN_SINK = n => {
      this._liveRequestTraceSpanBuffer.length >= Es.LIVE_REQUEST_TRACE_MAX_BUFFER || this._liveRequestTraceSpanBuffer.push(n);
    }, this._liveRequestTraceFlushTimer = setInterval(() => this._flushLiveRequestTraceSpans(), Es.LIVE_REQUEST_TRACE_FLUSH_INTERVAL_MS);
  }
  _stopLiveRequestTraceForwarding() {
    globalThis._CURSOR_OTEL_LIVE_SPAN_SINK = void 0, this._liveRequestTraceFlushTimer !== void 0 && (clearInterval(this._liveRequestTraceFlushTimer), this._liveRequestTraceFlushTimer = void 0), this._flushLiveRequestTraceSpans();
  }
  _flushLiveRequestTraceSpans() {
    if (this._liveRequestTraceSpanBuffer.length === 0) return;
    const n = this._liveRequestTraceSpanBuffer;
    this._liveRequestTraceSpanBuffer = [], this._proxy.$recordLiveRequestTraceSpans(n).catch(() => {});
  }
  $triggerCursorIndex(n) {
    return this._onDidRequestRepoIndex.fire(n), Promise.resolve();
  }
  $triggerCursorInterrupt(n) {
    return this._onDidRequestRepoInterrupt.fire(n), Promise.resolve();
  }
  $changeFileSyncClientEnabled(n) {
    return this._isFileSyncClientEnabled = n, this._onDidChangeFileSyncClientEnabled.fire(n), Promise.resolve();
  }
  $changeIndexingGrepEnabled(n) {
    return this._indexingGrepEnabled = n, this._onDidChangeIndexingGrepEnabled.fire(n), Promise.resolve();
  }
  $changeCppEnabled(n) {
    return this._cppEnabled = n, this._onDidChangeCppEnabled.fire(n), Promise.resolve();
  }
  $changeCppConfig(n) {
    return this._cppConfig = n, this._onDidChangeCppConfig.fire(n), Promise.resolve();
  }
  $changeMembershipType(n) {
    return this._membershipType = n, this._onDidChangeMembershipType.fire(n), Promise.resolve();
  }
  $changeThirdPartyExtensibilityEnabled(n) {
    return this._thirdPartyExtensibilityEnabled = n, this._onDidChangeThirdPartyExtensibilityEnabled.fire(n), Promise.resolve();
  }
  $changeAllowUserLocalPluginImports(n) {
    return this._allowUserLocalPluginImports = n, this._onDidChangeAllowUserLocalPluginImports.fire(n), Promise.resolve();
  }
  $changeUseLegacyTerminalTool(n) {
    return this._onDidChangeUseLegacyTerminalTool.fire(n), Promise.resolve();
  }
  $notifyFeatureGateSnapshot(n) {
    for (const [a, r] of Object.entries(n)) this._featureGateSnapshot.set(a, r), this._featureGateExposureSent.delete(a);
  }
  $notifyExperimentChanges(n, a, r, s) {
    if (this._experimentOverridesForHeader = s, n === void 0) this._featureGateCache.clear(), this._featureGateInFlight.clear(), this._featureGateExposureSent.clear(), this._unresponsiveDiagnosticsGateCacheVersion++;else {
      for (const o of n) {
        const i = o;
        this._featureGateCache.delete(i), this._featureGateInFlight.delete(i), this._featureGateExposureSent.delete(i);
      }
      n.includes(Pce) && this._unresponsiveDiagnosticsGateCacheVersion++;
    }
    return this._onDidChangeGates.fire({
      changedGates: n,
      changedExperiments: a,
      changedConfigs: r
    }), Promise.resolve();
  }
  updateUploadProgress(n, a, r = !1) {
    this._proxy.$updateUploadProgress(n, a, r);
  }
  $getIndexProviderGetGlobalStatus() {
    const n = this._indexProviderGetGlobalStatus;
    return n ? n() : Promise.resolve(void 0);
  }
  $getIndexProviderGetStatus(n) {
    const a = this._indexProviderGetStatus?.(n);
    return a || Promise.resolve(void 0);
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
  $getIndexProviderEncryptPaths(n) {
    return this._indexProvider ? this._indexProvider.encryptPaths(n) : Promise.resolve(n.paths);
  }
  $getIndexProviderDecryptPaths(n) {
    return this._indexProvider ? this._indexProvider.decryptPaths(n) : Promise.resolve(n.paths);
  }
  $getIndexProviderCompileGlobFilter(n) {
    return this._indexProvider ? this._indexProvider.compileGlobFilter(n) : Promise.resolve({
      globFilter: void 0,
      notGlobFilter: void 0
    });
  }
  $getIndexProviderGetCodebases() {
    return this._indexProvider ? this._indexProvider.getCodebases() : Promise.resolve(void 0);
  }
  $getIndexProviderGetIndexingProgress(n) {
    const a = this._indexProviderGetIndexingProgress;
    return a ? a(n) : Promise.resolve(void 0);
  }
  $getIndexProviderGetCurrentJobs(n) {
    const a = this._indexProviderGetCurrentJobs;
    return a ? a(n) : Promise.resolve(void 0);
  }
  $getIndexProviderGetHighLevelFolderDescription() {
    return this._indexProviderGetHighLevelFolderDescription?.() ?? Promise.resolve(void 0);
  }
  async $getIndexProviderGetEmbeddableFilesPath() {
    const n = await this._indexProviderGetEmbeddableFilesPath?.();
    return n ? A.from(n) : void 0;
  }
  async $forceFlushExtHostEventLogger() {
    return this._extHostEventLogger?.forceFlush();
  }
  async $recordExtHostEvent(n) {
    return this._extHostEventLogger?.recordExtHostEvent(n);
  }
  _normalizeAggMetricTags(n) {
    return n ? Array.isArray(n) ? n.reduce((a, r) => {
      const s = r.indexOf(":");
      return s === -1 ? a[r] = "" : a[r.substring(0, s)] = r.substring(s + 1), a;
    }, {}) : n : {};
  }
  $notifyMetricsProviderBatch(n) {
    if (this._metricsProviderBatch) {
      for (let a = 0; a < n.length; a++) {
        const r = n[a].tags;
        (r === void 0 || Array.isArray(r)) && (n[a].tags = this._normalizeAggMetricTags(r));
      }
      this._metricsProviderBatch(n);
    }
  }
  async $flushMetricsProvider() {
    await this._metricsProviderFlush?.();
  }
  $getStructuredLogProviderDebug(n, a, r) {
    const s = this._structuredLogDebug;
    return s && s(n, a, r), Promise.resolve();
  }
  $getStructuredLogProviderInfo(n, a, r) {
    const s = this._structuredLogInfo;
    return s && s(n, a, r), Promise.resolve();
  }
  $getStructuredLogProviderWarn(n, a, r) {
    const s = this._structuredLogWarn;
    return s && s(n, a, r), Promise.resolve();
  }
  $getStructuredLogProviderError(n, a, r, s) {
    const o = this._structuredLogError;
    return o && o(n, a, r, s), Promise.resolve();
  }
  $getDiffingProviderWordDiff(n, a) {
    const r = this._wordDiff;
    return r ? r(n, a) : Promise.resolve({
      changes: [{
        value: a,
        added: !0
      }, {
        value: n,
        removed: !0
      }]
    });
  }
  async $getEverythingProviderRunCommand(n, a, r) {
    const s = this._runCommandsByName.get(n);
    if (!s) return;
    const o = new AbortController(),
      i = r.isCancellationRequested ? void 0 : r.onCancellationRequested(() => o.abort());
    try {
      return r.isCancellationRequested && o.abort(), await fF(Promise.resolve(s(n, a, o.signal)), r);
    } finally {
      i?.dispose();
    }
  }
  async $getEverythingAllLocalProviderRunCommand(n, a) {
    const r = this._runAllLocalCommands.slice();
    if (r.length > 0) {
      const s = [];
      for (const i of r) s.push(i(n, a));
      const o = await Promise.allSettled(s);
      for (const i of o) if (i.status === "fulfilled" && i.value !== void 0) return i.value;
    }
  }
  getCppSessionId(n = this._getCurrentWorkspaceId()) {
    return this._cppSessionIdsByWorkspace.get(n);
  }
  getCppTelemEnabled() {
    return (this._cppTelemEnabled ?? !1) && this.getPrivacyMode() === !1;
  }
  onDidChangeIndexingStatus() {
    return this._scheduleIndexingStatusSnapshot(), de(() => {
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
          const n = await this._collectIndexingStatusSnapshot();
          this._proxy.$onDidChangeIndexingStatus(n);
        } catch (n) {
          this._logService.warn("[ExtHostCursor] Failed to collect indexing status snapshot", n), this._proxy.$onDidChangeIndexingStatus();
        }
      }
    } finally {
      this._indexingSnapshotInFlight = !1, this._indexingSnapshotPendingCount > 0 && (this._indexingSnapshotInFlight = !0, this._runIndexingStatusSnapshotLoop());
    }
  }
  async _collectIndexingStatusSnapshot() {
    const n = this._indexProviderGetGlobalStatus,
      a = n ? await n() : void 0;
    let r;
    const s = {},
      o = {};
    if (a?.case === "indexing" && this._indexProvider && (r = await this._indexProvider.getCodebases(), r !== void 0)) {
      const i = this._indexProviderGetIndexingProgress,
        l = this._indexProviderGetCurrentJobs;
      for (const m of r) {
        const d = i ? await i(m) : void 0;
        d !== void 0 && (s[m] = d);
        const u = l ? await l(m) : void 0;
        u !== void 0 && (o[m] = u);
      }
    }
    return {
      globalStatus: a,
      codebases: r,
      indexingProgressByCodebase: s,
      jobsByCodebase: o
    };
  }
  async triggerRefreshCursorAuthToken() {
    await this._proxy.$triggerRefreshCursorAuthToken(), this.cursorAuthToken = await this._proxy.$getCursorAuthToken();
  }
  registerExtHostEventLogger(n) {
    return this._extHostEventLogger = n, this._proxy.$registerExtHostEventLogger(), de(() => {
      this._proxy.$unregisterExtHostEventLogger(), this._extHostEventLogger = void 0;
    });
  }
  registerIndexProvider(n) {
    return this._indexProviderGetCurrentJobs = n.getCurrentJobs, this._indexProviderGetIndexingProgress = n.getIndexingProgress, this._indexProviderGetStatus = n.getStatus, this._indexProviderGetHighLevelFolderDescription = n.getHighLevelFolderDescription, this._indexProviderGetEmbeddableFilesPath = n.getEmbeddableFilesPath, this._indexProviderGetGlobalStatus = n.getGlobalStatus, this._indexProvider = n, this._proxy.$registerIndexProvider(), de(() => {
      this._proxy.$unregisterIndexProvider(), this._indexProviderGetCurrentJobs = void 0, this._indexProviderGetIndexingProgress = void 0, this._indexProviderGetStatus = void 0, this._indexProviderGetHighLevelFolderDescription = void 0, this._indexProviderGetEmbeddableFilesPath = void 0, this._indexProviderGetGlobalStatus = void 0, this._indexProvider = void 0;
    });
  }
  async $acceptedSuggestion(n) {
    this._codeAnalyticsListener?.acceptedSuggestion?.(n);
  }
  async $generatedSuggestion(n) {
    this._codeAnalyticsListener?.generatedSuggestion?.(n);
  }
  registerCodeAnalyticsListener(n) {
    return this._codeAnalyticsListener = n, this._proxy.$registerCodeAnalyticsListener(), de(() => {
      this._proxy.$unregisterCodeAnalyticsListener(), this._codeAnalyticsListener = void 0;
    });
  }
  registerShadowServerProvider(n) {
    return this._startShadowServer = n.start, this._proxy.$registerShadowServerProvider(), de(() => {
      this._proxy.$unregisterShadowServerProvider(), this._startShadowServer = void 0;
    });
  }
  $getShadowServerProviderStart(n) {
    return this._startShadowServer && this._startShadowServer(n, new Proxy({}, {
      get: (a, r, s) => {
        if (typeof r == "string") {
          const o = vU.methods[r]?.I;
          if (o === void 0) return;
          const i = vU.methods[r]?.O;
          if (i === void 0) return;
          const l = r;
          return async (m, d) => {
            const u = new o(m),
              p = new on();
            d.signal.aborted && p.cancel();
            const _ = () => {
              p.cancel();
            };
            d.signal.addEventListener("abort", _, {
              once: !0
            });
            try {
              const g = await this._proxy.$callShadowServer(l, $.wrap(u.toBinary()), p.token);
              return i.fromBinary(g.buffer);
            } finally {
              d.signal.removeEventListener("abort", _);
            }
          };
        }
      }
    })), Promise.resolve();
  }
  async $callAiConnectTransportProviderUnary(n, a, r, s, o, i) {
    if (this._connectTransportProvider) {
      const l = Cce(n),
        m = l.methods[a],
        d = this._reasonedAbortControllerFactory.create("ext_host_cursor", {
          serviceName: String(n),
          methodName: a,
          context: "ai_connect_transport_unary"
        });
      i.onCancellationRequested(() => {
        d.abort(`${yVe} for ${String(n)}.${a}`);
      });
      const u = d.signal;
      let p;
      try {
        p = m.I.fromBinary(r.buffer);
      } catch (_) {
        throw console.error("CONCERNING!!! PLEASE REPORT TO SUALEH", "ERROR IN THE EXTHOST", _), _;
      }
      try {
        const _ = await this._connectTransportProvider.unary(l, m, u, s, o, p),
          g = Object.fromEntries(_.header),
          v = Object.fromEntries(_.trailer),
          R = rI(g),
          E = rI(v),
          S = new Jd({
            message: _.message.toBinary(),
            header: R,
            trailer: E,
            isError: !1
          });
        return $.wrap(S.toBinary());
      } catch (_) {
        const g = new Jd({
          message: new Uint8Array(0),
          isError: !0,
          connectError: Nce(_)
        });
        return $.wrap(g.toBinary());
      }
    }
    throw new Error("BIG PROBLEM. BIG PROBLEM. BIG PROBLEM. BIG PROBLEM. BIG PROBLEM. BIG PROBLEM. Connect transport provider not initialized. BIG PROBLEM.");
  }