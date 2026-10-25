function Ae(f) {
      return (y, b, ye) => {
        const Qe = f(Qn => {
          try {
            y.call(b, Qn);
          } catch (zv) {
            rB(new a8(P.identifier, zv, "FAILED to handle event"));
          }
        });
        return ye?.push(Qe), Qe;
      };
    }
    const An = (function () {
      let f = !P.isUnderDevelopment;
      function y() {
        f || (v.info(`Extension '${P.identifier.value}' uses a document selector without scheme. Learn more about this: https://go.microsoft.com/fwlink/?linkid=872305`), f = !0);
      }
      return function b(ye) {
        if (Array.isArray(ye)) ye.forEach(b);else if (typeof ye == "string") y();else {
          const Qe = ye;
          typeof Qe.scheme > "u" && y(), typeof Qe.exclusive == "boolean" && Q(P, "documentFiltersExclusive");
        }
        return ye;
      };
    })();
    function mA(f, y, ...b) {
      return Q(P, f), y(...b);
    }
    let cp;
    const wTe = {
        ClientInfoSaved: "client_info_saved",
        TokensSaved: "tokens_saved",
        Cleared: "cleared"
      },
      LTe = {
        Authenticate: "authenticate",
        ConfigServerModified: "config_server_modified",
        ConfigServerRemoved: "config_server_removed",
        ClearAllTokens: "clear_all_tokens",
        ExtensionServerUnregistered: "extension_server_unregistered",
        ManualOrExternal: "manual_or_external",
        OAuthStorageCleared: "oauth_storage_cleared",
        ServerRemoved: "server_removed",
        TeamServerRemovedOrChanged: "team_server_removed_or_changed",
        UserLogout: "user_logout"
      },
      GTe = {
        LocalIde: "localIde",
        RemoteExtensionHost: "remoteExtensionHost"
      },
      xTe = {
        Skipped: "skipped",
        WouldAcquire: "would_acquire",
        WouldWait: "would_wait",
        RedisError: "redis_error"
      },
      BTe = {
        Complete: "complete",
        Error: "error",
        Abandoned: "abandoned"
      },
      FTe = {
        Snapshots: "cursor_mcp_lease_snapshot_store",
        Status: "cursor_mcp_lease_server_status",
        Settings: "cursor_mcp_lease_settings",
        Providers: "cursor_mcp_lease_providers",
        Unknown: "cursor_mcp_lease_unknown"
      },
      z2 = L5e(P, K),
      co = {
        rgPath: j.rgPath,
        get onDidChangeCursorCreds() {
          return K.onDidChangeCursorCreds;
        },
        get productCommit() {
          return n.commit;
        },
        get cursorServerCommit() {
          return n.cursorServerCommit;
        },
        get rendererPerformanceTimeOrigin() {
          return n.rendererPerformanceTimeOrigin;
        },
        get onDidChangePrivacyMode() {
          return K.onDidChangePrivacyMode;
        },
        get onDidChangePrivacyModeEnum() {
          return K.onDidChangePrivacyModeEnum;
        },
        get onDidChangeSnippetLearningEligibility() {
          return K.onDidChangeSnippetLearningEligibility;
        },
        get onDidChangeCursorAuthToken() {
          return K.onDidChangeCursorAuthToken;
        },
        get onDidChangeActiveTeamId() {
          return K.onDidChangeActiveTeamId;
        },
        get onDidRequestRepoIndex() {
          return K.onDidRequestRepoIndex;
        },
        get onDidRequestRepoInterrupt() {
          return K.onDidRequestRepoInterrupt;
        },
        get onDidChangeFileSyncClientEnabled() {
          return K.onDidChangeFileSyncClientEnabled;
        },
        get onDidChangeIndexingGrepEnabled() {
          return K.onDidChangeIndexingGrepEnabled;
        },
        get onDidChangeCppEnabled() {
          return K.onDidChangeCppEnabled;
        },
        get onDidChangeCppConfig() {
          return K.onDidChangeCppConfig;
        },
        get onDidChangeMembershipType() {
          return K.onDidChangeMembershipType;
        },
        get onDidChangeThirdPartyExtensibilityEnabled() {
          return K.onDidChangeThirdPartyExtensibilityEnabled;
        },
        get onDidChangeAllowUserLocalPluginImports() {
          return K.onDidChangeAllowUserLocalPluginImports;
        },
        get onDidChangeUseLegacyTerminalTool() {
          return K.onDidChangeUseLegacyTerminalTool;
        },
        triggerRefreshCursorAuthToken: () => K.triggerRefreshCursorAuthToken(),
        get onDidChangeCursorIgnoredFiles() {
          return K.onDidChangeCursorIgnoredFiles;
        },
        get onDidChangeGates() {
          return K.onDidChangeGates;
        },
        get onDidRegisterMcpProvider() {
          return K.onDidRegisterMcpProvider;
        },
        get onDidUnregisterMcpProvider() {
          return K.onDidUnregisterMcpProvider;
        },
        onDidChangeIndexingStatus: () => K.onDidChangeIndexingStatus(),
        getCppSessionId: () => K.getCppSessionId(),
        getCppTelemEnabled: () => K.getCppTelemEnabled(),
        getCursorCreds: () => K.getCursorCreds(),
        getPrivacyMode: () => K.getPrivacyMode(),
        getPrivacyModeEnum: () => K.getPrivacyModeEnum(),
        getCommitAttributionEnabled: () => K.getCommitAttributionEnabled(),
        waitForTeamPrivacyModeFetched: () => K.waitForTeamPrivacyModeFetched(),
        isFileSyncClientEnabled: () => K.isFileSyncClientEnabled(),
        cppEnabled: () => K.cppEnabled(),
        cppConfig: () => K.cppConfig(),
        membershipType: () => K.membershipType(),
        getThirdPartyExtensibilityEnabled: () => K.getThirdPartyExtensibilityEnabled(),
        getAllowUserLocalPluginImports: () => K.getAllowUserLocalPluginImports(),
        preferredEmbeddingModel: () => K.preferredEmbeddingModel(),
        indexingGrepEnabled: () => K.indexingGrepEnabled(),
        getCursorAuthToken: () => K.getCursorAuthToken(),
        getAuthId: () => K.getAuthId(),
        getUserId: () => K.getUserId(),
        getTeamId: () => K.getTeamId(),
        getActiveTeamId: () => K.getActiveTeamId(),
        getPrivateInferenceEnablement: () => K.getPrivateInferenceEnablement(),
        getRepoInfo: () => K.getRepoInfo(),
        getPathEncryptionKey: () => K.getPathEncryptionKey(),
        getTeamAdminSettings: () => K.getTeamAdminSettings(),
        getTeamRepos: () => K.getTeamRepos(),
        getEffectiveUserPlugins: f => K.getEffectiveUserPlugins(f),
        getManagedSkills: () => K.getManagedSkills(),
        resolveProjectPlugins: f => K.resolveProjectPlugins(f),
        shareCanvasArtifact: f => K.shareCanvasArtifact(f),
        getUseLegacyTerminalTool: () => K.getUseLegacyTerminalTool(),
        updateUploadProgress(f, y, b = !1) {
          return K.updateUploadProgress(f, y, b);
        },
        registerIndexProvider(f) {
          return K.registerIndexProvider(f);
        },
        registerExtHostEventLogger(f) {
          return K.registerExtHostEventLogger(f);
        },
        registerShadowServerProvider(f) {
          return K.registerShadowServerProvider(f);
        },
        registerMetricsProvider(f) {
          return cp = f, K.registerMetricsProvider(f);
        },
        metricsIncrement(f) {
          K.metricsIncrement(f);
        },
        captureException(f, y, b) {
          K.captureException(f, Xot(xt.servingModule, y), b);
        },
        metricsDistribution(f) {
          K.metricsDistribution(f);
        },
        metricsGauge(f) {
          K.metricsGauge(f);
        },
        registerStructuredLogProvider(f) {
          return K.registerStructuredLogProvider(f);
        },
        logStructuredDebug(f, y, b, ye) {
          K.logStructuredDebug(f, y, b, ye);
        },
        logStructuredInfo(f, y, b, ye) {
          K.logStructuredInfo(f, y, b, ye);
        },
        logStructuredWarn(f, y, b, ye) {
          K.logStructuredWarn(f, y, b, ye);
        },
        logStructuredError(f, y, b, ye, Qe) {
          K.logStructuredError(f, y, b, ye, Qe);
        },
        logMcpAllowlist(f) {
          K.logMcpAllowlist(f);
        },
        registerDiffingProvider(f) {
          return K.registerDiffingProvider(f);
        },
        registerGrepProvider(f) {
          return K.registerGrepProvider(f);
        },
        getGrepProvider: () => K.getGrepProvider(),
        updateCursorRules: f => K.updateCursorRules(f),
        updateCursorRulesInBatches: f => K.updateCursorRulesInBatches(f),
        updateAgentSkills: (f, y) => K.updateAgentSkills(f, y),
        updateAgentSkillsInBatches: (f, y) => K.updateAgentSkillsInBatches(f, y),
        registerEverythingProvider(f) {
          return K.registerEverythingProvider(f);
        },
        registerEverythingProviderAllLocal(f) {
          return K.registerEverythingProviderAllLocal(f);
        },
        registerAgentExecProvider(f) {
          return K.registerAgentExecProvider(f);
        },
        registerAgentHostProvider(f) {
          return Q(P, "cursorAgentHost"), xt.registerAgentHostProvider(f);
        },
        createAgentHostTurnWatcher() {
          return or(P, Fmt, "createAgentHostTurnWatcher"), STe.createWatcher();
        },
        registerAgentHostRuntime(f) {
          return or(P, Qde, "registerAgentHostRuntime"), xt.registerAgentHostRuntime(f);
        },
        acquireAgentHostRuntime() {
          return or(P, qr, "acquireAgentHostRuntime"), xt.acquireAgentHostRuntime();
        },
        getCursorAgentExecSecretStorage() {
          return or(P, qr, "getCursorAgentExecSecretStorage"), $2 ??= new VV({
            identifier: Qde
          }, C), $2;
        },
        listAgentHostSessionCatalog(f) {
          return or(P, qr, "listAgentHostSessionCatalog"), xt.listAgentHostSessionCatalog(f);
        },
        listAgentHostWorkspaceCatalog() {
          return or(P, qr, "listAgentHostWorkspaceCatalog"), xt.listAgentHostWorkspaceCatalog();
        },
        ensureAgentHostSessionLoaded(f) {
          return or(P, qr, "ensureAgentHostSessionLoaded"), xt.ensureAgentHostSessionLoaded(f);
        },
        hasAgentHostSessionCatalogEntry(f) {
          return or(P, qr, "hasAgentHostSessionCatalogEntry"), xt.hasAgentHostSessionCatalogEntry(f);
        },
        setAgentHostSessionTitle(f, y) {
          return or(P, qr, "setAgentHostSessionTitle"), xt.setAgentHostSessionTitle(f, y);
        },
        projectAgentHostSessionTitle(f, y) {
          return or(P, qr, "projectAgentHostSessionTitle"), xt.projectAgentHostSessionTitle(f, y);
        },
        setAgentHostServingModule(f) {
          or(P, qr, "setAgentHostServingModule"), xt.setAgentHostServingModule(f);
        },
        onDidChangeAgentHostSessionCatalogTitle(f) {
          return or(P, qr, "onDidChangeAgentHostSessionCatalogTitle"), xt.onAgentHostSessionCatalogTitleChanged(f);
        },
        onDidChangeAgentHostSessionCatalogArchived(f) {
          return or(P, qr, "onDidChangeAgentHostSessionCatalogArchived"), xt.onAgentHostSessionCatalogArchivedChanged(f);
        },
        onDidChangeAgentHostSessionCatalogModel(f) {
          return or(P, qr, "onDidChangeAgentHostSessionCatalogModel"), xt.onAgentHostSessionCatalogModelChanged(f);
        },
        registerLocalAgentRuntimeProvider(f) {
          return K.registerLocalAgentRuntimeProvider(f);
        },
        registerConnectionTokenProvider(f) {
          return K.registerConnectionTokenProvider(f);
        },
        registerCheckoutProvider(f) {
          return H2.registerCheckoutProvider(f);
        },
        get connectionTokenProvider() {
          return K.getConnectionTokenProvider();
        },
        registerExplorerProvider(f) {
          return yTe.registerExplorerProvider(f);
        },
        invalidateTeamSettingsCache() {
          return K.invalidateTeamSettingsCache();
        },
        getEnabledMcpServerIds: () => K.getEnabledMcpServerIds(),
        getEnabledMcpTools: f => K.getEnabledMcpTools(f),
        getMcpToolEnablementPolicy: () => K.getMcpToolEnablementPolicy(),
        onDidChangeMcpLease: K.onDidChangeMcpLease,
        getMcpServerTools: (f, y, b) => K.getMcpServerTools(f, y, b),
        getMcpLeaseInstructions: (f, y) => K.getMcpLeaseInstructions(f, y),
        getMcpLeaseServers: () => K.getMcpLeaseServers(),
        getMcpLeaseClientState: f => K.getMcpLeaseClientState(f),
        callMcpLeaseTool: (f, y, b, ye, Qe, Qn, zv, ige) => {
          const lge = zv ? async mge => await zv(mge) : void 0;
          return K.callMcpLeaseTool(f, y, b, ye, Qe, Qn, lge, ige);
        },
        registerMcpLeaseChangeListener: () => K.registerMcpLeaseChangeListener(),
        getMcpLeaseResources: (f, y) => K.getMcpLeaseResources(f, y),
        readMcpLeaseResource: (f, y, b, ye) => K.readMcpLeaseResource(f, y, b, ye),
        getMcpLeasePrompts: (f, y) => K.getMcpLeasePrompts(f, y),
        getMcpLeasePrompt: (f, y, b, ye, Qe) => K.getMcpLeasePrompt(f, y, b, ye, Qe),
        getHookExecutor: () => K.getHookExecutor(),
        getConfiguredHooks: f => K.getConfiguredHooks(f),
        onDidChangeHooks: K.onDidChangeHooks,
        registerEditHistoryProvider(f) {
          return K.registerEditHistoryProvider(f);
        },
        registerMcpProvider(f) {
          return K.registerMcpProvider(f);
        },
        pushMcpSnapshots(f) {
          K.pushMcpSnapshots(f);
        },
        pushMcpFileSystemDescriptors(f) {
          K.pushMcpFileSystemDescriptors(f);
        },
        pushMcpWorkspaceProjectDir(f) {
          K.pushMcpWorkspaceProjectDir(f);
        },
        pushSandboxNetworkFileEntries(f) {
          K.pushSandboxNetworkFileEntries(f);
        },
        pushEnvStaticData(f) {
          K.pushEnvStaticData(f);
        },
        pushGitWorkspaceCaches(f) {
          K.pushGitWorkspaceCaches(f);
        },
        onDidChangeMcpSnapshots: K.onDidChangeMcpSnapshots,
        getMcpSnapshots(f) {
          return K.getMcpSnapshots(f);
        },
        getMcpSnapshot(f, y) {
          return K.getMcpSnapshot(f, y);
        },
        getMcpSnapshotTools(f) {
          return K.getMcpSnapshotTools(f);
        },
        mcpSharedOAuth: {
          get: f => (Q(P, "cursor"), K.cursorMcpSharedOAuthGet(P.identifier.value, f).then(y => y.entries)),
          store: f => (Q(P, "cursor"), K.cursorMcpSharedOAuthStore(P.identifier.value, f)),
          delete: f => (Q(P, "cursor"), K.cursorMcpSharedOAuthDelete(P.identifier.value, f)),
          notifyStateChanged: f => (Q(P, "cursor"), K.cursorMcpSharedOAuthNotifyStateChanged(P.identifier.value, f)),
          refreshLockBegin: f => (Q(P, "cursor"), K.cursorMcpSharedOAuthRefreshLockBegin(P.identifier.value, f).then(y => ({
            ...y,
            outcome: y.outcome
          }))),
          refreshLockRelease: f => (Q(P, "cursor"), K.cursorMcpSharedOAuthRefreshLockRelease(P.identifier.value, f))
        },
        mcpOAuthStore: {
          call: f => (Q(P, "cursor"), K.cursorMcpOAuthStoreCall(P.identifier.value, f).then(y => y))
        },
        registerCursorRulesProvider: f => K.registerCursorRulesProvider(f),
        registerSubagentsProvider: f => K.registerSubagentsProvider(f),
        registerBackgroundShellProvider: f => K.registerBackgroundShellProvider(f),
        registerCanvasServerProvider: f => K.registerCanvasServerProvider(f),
        upsertBackgroundShellWork: f => K.upsertBackgroundShellWork(f),
        clearBackgroundShellWork: f => K.clearBackgroundShellWork(f),
        enqueueBackgroundTaskCompletion: f => K.enqueueBackgroundTaskCompletion(f),
        enqueueBackgroundWakeup: f => K.enqueueBackgroundWakeup(f),
        registerPluginsProvider: f => K.registerPluginsProvider(f),
        notifyPluginsChanged: () => {
          K.notifyPluginsChanged();
        },
        getAllMcpProviders: async () => await K.getAllMcpProviders(),
        isGlass: Vv,
        isLocalMode: a,
        glassSupportsNotificationLinks: !0,
        glassWorkspaceRole: n.environment.glassWorkspaceRole,
        nativeWindowId: n.environment.nativeWindowId,
        windowWorkspaceId: n.environment.windowWorkspaceId,
        get cursorAgentHostEnabled() {
          return Q(P, "cursorAgentHost"), !!n.environment.cursorAgentHostEnabled;
        },
        registerConnectTransportProvider: f => K.registerConnectTransportProvider(f),
        get connectTransport() {
          return K.getSharedConnectTransport();
        },
        signalAuthReady: f => K.signalAuthReady(f),
        workspaceId: () => K.getCurrentWindowWorkspaceId(),
        getAllRequestHeadersExceptAccessToken: f => {
          const y = K.getCurrentWindowWorkspaceId(),
            b = n.environment.clientLayoutTag,
            ye = Vv ? "glass" : b === "unifiedAgent" ? "unifiedAgent" : "editor";
          I5e({
            req: f.req,
            machineId: K.getMachineId() ?? Kv.machineId,
            macMachineId: K.getMacMachineId() ?? Kv.macMachineId,
            base64Fn: Qn => Ap($.wrap(Qn), !1, !0),
            cursorVersion: n.version,
            privacyMode: K.getPrivacyMode(),
            eligibleForSnippetLearning: K.getEligibleForSnippetLearning(),
            sessionId: K.getCppSessionId(y),
            backupRequestId: f.backupRequestId,
            clientKey: f.clientKey,
            configVersion: K.getConfigVersion(),
            isAnysphereUser: K.getIsAnysphereUser(),
            clientType: Vv ? "glass" : "ide",
            clientLayout: ye,
            clientOs: fke,
            clientArch: hke,
            localCliMode: a
          });
          const Qe = K.getExperimentOverridesForHeader();
          Qe !== void 0 && f.req.header.set("x-dev-experiment-overrides", Qe);
          try {
            f.req.header.has(WH) || f.req.header.set(WH, jLe());
          } catch {}
        },
        publicLogCapture(f) {
          K.publicLogCapture(f);
        },
        shouldBlockUriFromReading: f => K.shouldBlockUriFromReading(f),
        shouldIgnoreUri: (f, y) => K.shouldIgnoreUri(f, y),
        shouldIgnoreUris: (f, y) => K.shouldIgnoreUris(f, y),
        adminBlocklistPath: () => K.adminBlocklistPath(),
        adminUnifiedJsonBlocklistPath: () => K.adminUnifiedJsonBlocklistPath(),
        checkFeatureGate: (f, y) => K.checkFeatureGate(f, y),
        getMcpSharedProcessRoutingEnabled: () => K.getMcpSharedProcessRoutingEnabled(),
        getMcpSharedProcessGateEnabled: () => K.getMcpSharedProcessGateEnabled(),
        awaitMcpSharedProcessRoutingReady: () => K.awaitMcpSharedProcessRoutingReady(),
        setAgentPrivateWorkerId: f => K.setAgentPrivateWorkerId(f),
        getCursorAgentWorkerWorkspaceRoots: () => K.getCursorAgentWorkerWorkspaceRoots(),
        registerPrivateWorkerRestartProvider: f => K.registerPrivateWorkerRestartProvider(f),
        getCursorExtensionsIsolationEnabled: () => K.getCursorExtensionsIsolationEnabled(),
        getPushRequestContextEnabled: () => K.getPushRequestContextEnabled(),
        getDynamicConfigValue: f => K.getDynamicConfigValue(f),
        getSearchExcludes: f => K.getSearchExcludes(f),
        registerSocketConnectionProvider: f => sA.registerSocketConnectionProvider(f),
        registerSocketServerProvider: f => sA.registerSocketServerProvider(f),
        createTcpConnection: f => Hv.createTcpConnection(f),
        createTcpServer: (f, y) => Hv.createTcpServer(f, y),
        createSocketConsumerTunnelFactory: f => Hv.createSocketConsumerTunnelFactory(f.makeConnection, f.connectionToken, f.endpoint),
        createFileSystemWatcher: (f, y) => ci.createFileSystemWatcher(i, Sc, P, f, {
          excludes: y?.excludes,
          ignoreCreateEvents: y?.ignoreCreateEvents,
          ignoreChangeEvents: y?.ignoreChangeEvents,
          ignoreDeleteEvents: y?.ignoreDeleteEvents
        }),
        McpSharedOAuthStateChange: wTe,
        McpSharedOAuthStateChangeCause: LTe,
        McpSharedOAuthRefreshLockExecutorKind: GTe,
        McpSharedOAuthRefreshLockBeginOutcome: xTe,
        McpSharedOAuthRefreshLockReleaseReason: BTe,
        McpLeaseChangeReason: FTe,
        ...z2
      },
      qTe = new Set(Object.keys(z2));
    for (const f of Object.keys(co)) {
      if (qTe.has(f)) continue;
      const y = f;
      let b = Object.getOwnPropertyDescriptor(co, y);
      if (b?.get) {
        let ye = b.get;
        Object.defineProperty(co, y, {
          get: () => mA("cursor", ye.bind(co)),
          enumerable: !0,
          configurable: !0
        });
      } else if (typeof co[y] == "function") {
        let ye = co[y];
        if (typeof ye == "function") {
          const Qe = ye;
          Object.defineProperty(co, y, {
            value: (...Qn) => mA("cursor", Qe.bind(co), ...Qn),
            enumerable: !0,
            configurable: !0
          });
        }
      }
    }
    const Wv = {
      addBreadcrumb: zLe,
      captureException: Hmt(P),
      getTraceparent: P5e,
      runInSpan: E$,
      span: f$,
      withSpan: O5e,
      increment: (f, y, b) => {
        cp?.batch([{
          kind: "increment",
          stat: f,
          value: y,
          tags: b
        }]);
      },
      decrement: (f, y, b) => {
        cp?.batch([{
          kind: "increment",
          stat: f,
          value: -y,
          tags: b
        }]);
      },
      distribution: (f, y, b) => {
        cp?.batch([{
          kind: "distribution",
          stat: f,
          value: y,
          tags: b
        }]);
      },
      gauge: (f, y, b) => {
        cp?.batch([{
          kind: "gauge",
          stat: f,
          value: y,
          tags: b
        }]);
      }
    };
    for (const f of Object.keys(Wv)) {
      const y = f,
        b = Wv[y];
      typeof b == "function" && (Wv[y] = (...ye) => mA("cursorTracing", b, ...ye));
    }
    o1e("ext_host.kind", n.remote.isRemote ? "remote" : "local");
    const HTe = {
        getSession(f, y, b) {
          if ((typeof b?.forceNewSession == "object" && b.forceNewSession.learnMore || typeof b?.createIfNone == "object" && b.createIfNone.learnMore) && Q(P, "authLearnMore"), !Array.isArray(y)) throw new Error("Cursor does not support WWW-Authenticate for getSession");
          return N.getSession(P, f, y, b);
        },
        getAccounts(f) {
          return N.getAccounts(f);
        },
        async hasSession(f, y) {
          return Q(P, "authSession"), !!(await N.getSession(P, f, y, {
            silent: !0
          }));
        },
        get onDidChangeSessions() {
          return Ae(N.getExtensionScopedSessionsEvent(P.identifier.value));
        },
        registerAuthenticationProvider(f, y, b, ye) {
          return N.registerAuthenticationProvider(f, y, b, ye);
        }
      },
      VTe = new g5e((f, y) => re.executeCommand(f, ...y)),
      WTe = {
        registerCommand(f, y, b) {
          return re.registerCommand(!0, f, y, b, void 0, P);
        },
        registerTextEditorCommand(f, y, b) {
          return re.registerCommand(!0, f, (...ye) => {
            const Qe = we.getActiveTextEditor();
            if (!Qe) {
              v.warn("Cannot execute " + f + " because there is no active text editor.");
              return;
            }
            return Qe.edit(Qn => {
              y.apply(b, [Qe, Qn, ...ye]);
            }).then(Qn => {
              Qn || v.warn("Edits from command " + f + " were not applied.");
            }, Qn => {
              v.warn("An error occurred while running command " + f, Qn);
            });
          }, void 0, void 0, P);
        },
        registerDiffInformationCommand: (f, y, b) => (Q(P, "diffCommand"), re.registerCommand(!0, f, async (...ye) => {
          const Qe = ee.activeEditor(!0);
          if (!Qe) {
            v.warn("Cannot execute " + f + " because there is no active text editor.");
            return;
          }
          const Qn = await we.getDiffInformation(Qe.id);
          y.apply(b, [Qn, ...ye]);
        }, void 0, void 0, P)),
        executeCommand(f, ...y) {
          return qmt.has(f) ? VTe.queue(f, y) : re.executeCommand(f, ...y);
        },
        getCommands(f = !1) {
          return re.getCommands(f);
        }
      },
      KTe = P.identifier.value === "ms-python.vscode-pylance",
      Kv = {
        get machineId() {
          return n.telemetryInfo.machineId;
        },
        get macMachineId() {
          return n.telemetryInfo.macMachineId;
        },
        get sessionId() {
          return n.telemetryInfo.sessionId;
        },
        get language() {
          return n.environment.appLanguage;
        },
        get appName() {
          return KTe ? "Visual Studio Code" : n.environment.appName;
        },
        get appRoot() {
          return n.environment.appRoot?.fsPath ?? "";
        },
        get appHost() {
          return n.environment.appHost;
        },
        get uriScheme() {
          return n.environment.appUriScheme;
        },
        get clipboard() {
          return UTe.value;
        },
        get shell() {
          return Se.getDefaultShell(!1);
        },
        get onDidChangeShell() {
          return Ae(Se.onDidChangeShell);
        },
        get isTelemetryEnabled() {
          return l.getTelemetryConfiguration();
        },
        get onDidChangeTelemetryEnabled() {
          return Ae(l.onDidChangeTelemetryEnabled);
        },
        get telemetryConfiguration() {
          return Q(P, "telemetry"), l.getTelemetryDetails();
        },
        get onDidChangeTelemetryConfiguration() {
          return Q(P, "telemetry"), Ae(l.onDidChangeTelemetryConfiguration);
        },
        get isNewAppInstall() {
          return n7(n.telemetryInfo.firstSessionDate);
        },
        createTelemetryLogger(f, y) {
          return e7.validateSender(f), l.instantiateLogger(P, f, y);
        },
        openExternal(f, y) {
          return S.openUri(f, {
            allowTunneling: !!n.remote.authority,
            allowContributedOpeners: y?.allowContributedOpeners
          });
        },
        async asExternalUri(f) {
          if (f.scheme === n.environment.appUriScheme) return Ce.createAppUri(f);
          try {
            return await S.asExternalUri(f, {
              allowTunneling: !!n.remote.authority
            });
          } catch (y) {
            if (oN(f, ue.http) || oN(f, ue.https)) return f;
            throw y;
          }
        },
        bundledNodePath() {
          return n.environment.bundledNodePath;
        },
        get remoteName() {
          return lM(n.remote.authority);
        },
        get remoteAuthority() {
          return Q(P, "resolvers"), n.remote.authority;
        },
        get uiKind() {
          return n.uiKind;
        },
        get logLevel() {
          return v.getLevel();
        },
        get onDidChangeLogLevel() {
          return Ae(v.onDidChangeLogLevel);
        },
        get appQuality() {
          return Q(P, "resolvers"), n.quality;
        },
        get appCommit() {
          return Q(P, "resolvers"), n.commit;
        },
        get isAppPortable() {
          return n.environment.isPortable ?? !1;
        }
      };
    n.environment.extensionTestsLocationURI || Object.freeze(Kv);