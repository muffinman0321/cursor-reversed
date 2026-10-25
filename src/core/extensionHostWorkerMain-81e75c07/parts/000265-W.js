function W(p) {
      return (k, R, q) => {
        const ee = p(ie => {
          try {
            k.call(R, ie);
          } catch (In) {
            onUnexpectedExternalError(new ExtensionError(f.identifier, In, "FAILED to handle event"));
          }
        });
        return q?.push(ee), ee;
      };
    }
    const se = (function () {
      let p = !f.isUnderDevelopment;
      function k() {
        p || (T.info(`Extension '${f.identifier.value}' uses a document selector without scheme. Learn more about this: https://go.microsoft.com/fwlink/?linkid=872305`), p = !0);
      }
      return function R(q) {
        if (Array.isArray(q)) q.forEach(R);else if (typeof q == "string") k();else {
          const ee = q;
          typeof ee.scheme > "u" && k(), typeof ee.exclusive == "boolean" && checkProposedApiEnabled(f, "documentFiltersExclusive");
        }
        return q;
      };
    })();
    function jn(p, k, ...R) {
      return checkProposedApiEnabled(f, p), k(...R);
    }
    let Qe;
    const nr = {
        ClientInfoSaved: "client_info_saved",
        TokensSaved: "tokens_saved",
        Cleared: "cleared"
      },
      tr = {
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
      sr = {
        LocalIde: "localIde",
        RemoteExtensionHost: "remoteExtensionHost"
      },
      rr = {
        Skipped: "skipped",
        WouldAcquire: "would_acquire",
        WouldWait: "would_wait",
        RedisError: "redis_error"
      },
      ir = {
        Complete: "complete",
        Error: "error",
        Abandoned: "abandoned"
      },
      lr = {
        Snapshots: "cursor_mcp_lease_snapshot_store",
        Status: "cursor_mcp_lease_server_status",
        Settings: "cursor_mcp_lease_settings",
        Providers: "cursor_mcp_lease_providers",
        Unknown: "cursor_mcp_lease_unknown"
      },
      bt = makePublicAPI(f, O),
      Pe = {
        rgPath: D.rgPath,
        get onDidChangeCursorCreds() {
          return O.onDidChangeCursorCreds;
        },
        get productCommit() {
          return a.commit;
        },
        get cursorServerCommit() {
          return a.cursorServerCommit;
        },
        get rendererPerformanceTimeOrigin() {
          return a.rendererPerformanceTimeOrigin;
        },
        get onDidChangePrivacyMode() {
          return O.onDidChangePrivacyMode;
        },
        get onDidChangePrivacyModeEnum() {
          return O.onDidChangePrivacyModeEnum;
        },
        get onDidChangeSnippetLearningEligibility() {
          return O.onDidChangeSnippetLearningEligibility;
        },
        get onDidChangeCursorAuthToken() {
          return O.onDidChangeCursorAuthToken;
        },
        get onDidChangeActiveTeamId() {
          return O.onDidChangeActiveTeamId;
        },
        get onDidRequestRepoIndex() {
          return O.onDidRequestRepoIndex;
        },
        get onDidRequestRepoInterrupt() {
          return O.onDidRequestRepoInterrupt;
        },
        get onDidChangeFileSyncClientEnabled() {
          return O.onDidChangeFileSyncClientEnabled;
        },
        get onDidChangeIndexingGrepEnabled() {
          return O.onDidChangeIndexingGrepEnabled;
        },
        get onDidChangeCppEnabled() {
          return O.onDidChangeCppEnabled;
        },
        get onDidChangeCppConfig() {
          return O.onDidChangeCppConfig;
        },
        get onDidChangeMembershipType() {
          return O.onDidChangeMembershipType;
        },
        get onDidChangeThirdPartyExtensibilityEnabled() {
          return O.onDidChangeThirdPartyExtensibilityEnabled;
        },
        get onDidChangeAllowUserLocalPluginImports() {
          return O.onDidChangeAllowUserLocalPluginImports;
        },
        get onDidChangeUseLegacyTerminalTool() {
          return O.onDidChangeUseLegacyTerminalTool;
        },
        triggerRefreshCursorAuthToken: () => O.triggerRefreshCursorAuthToken(),
        get onDidChangeCursorIgnoredFiles() {
          return O.onDidChangeCursorIgnoredFiles;
        },
        get onDidChangeGates() {
          return O.onDidChangeGates;
        },
        get onDidRegisterMcpProvider() {
          return O.onDidRegisterMcpProvider;
        },
        get onDidUnregisterMcpProvider() {
          return O.onDidUnregisterMcpProvider;
        },
        onDidChangeIndexingStatus: () => O.onDidChangeIndexingStatus(),
        getCppSessionId: () => O.getCppSessionId(),
        getCppTelemEnabled: () => O.getCppTelemEnabled(),
        getCursorCreds: () => O.getCursorCreds(),
        getPrivacyMode: () => O.getPrivacyMode(),
        getPrivacyModeEnum: () => O.getPrivacyModeEnum(),
        getCommitAttributionEnabled: () => O.getCommitAttributionEnabled(),
        waitForTeamPrivacyModeFetched: () => O.waitForTeamPrivacyModeFetched(),
        isFileSyncClientEnabled: () => O.isFileSyncClientEnabled(),
        cppEnabled: () => O.cppEnabled(),
        cppConfig: () => O.cppConfig(),
        membershipType: () => O.membershipType(),
        getThirdPartyExtensibilityEnabled: () => O.getThirdPartyExtensibilityEnabled(),
        getAllowUserLocalPluginImports: () => O.getAllowUserLocalPluginImports(),
        preferredEmbeddingModel: () => O.preferredEmbeddingModel(),
        indexingGrepEnabled: () => O.indexingGrepEnabled(),
        getCursorAuthToken: () => O.getCursorAuthToken(),
        getAuthId: () => O.getAuthId(),
        getUserId: () => O.getUserId(),
        getTeamId: () => O.getTeamId(),
        getActiveTeamId: () => O.getActiveTeamId(),
        getPrivateInferenceEnablement: () => O.getPrivateInferenceEnablement(),
        getRepoInfo: () => O.getRepoInfo(),
        getPathEncryptionKey: () => O.getPathEncryptionKey(),
        getTeamAdminSettings: () => O.getTeamAdminSettings(),
        getTeamRepos: () => O.getTeamRepos(),
        getEffectiveUserPlugins: p => O.getEffectiveUserPlugins(p),
        getManagedSkills: () => O.getManagedSkills(),
        resolveProjectPlugins: p => O.resolveProjectPlugins(p),
        shareCanvasArtifact: p => O.shareCanvasArtifact(p),
        getUseLegacyTerminalTool: () => O.getUseLegacyTerminalTool(),
        updateUploadProgress(p, k, R = !1) {
          return O.updateUploadProgress(p, k, R);
        },
        registerIndexProvider(p) {
          return O.registerIndexProvider(p);
        },
        registerExtHostEventLogger(p) {
          return O.registerExtHostEventLogger(p);
        },
        registerShadowServerProvider(p) {
          return O.registerShadowServerProvider(p);
        },
        registerMetricsProvider(p) {
          return Qe = p, O.registerMetricsProvider(p);
        },
        metricsIncrement(p) {
          O.metricsIncrement(p);
        },
        captureException(p, k, R) {
          O.captureException(p, withAgentHostModuleTags(ve.servingModule, k), R);
        },
        metricsDistribution(p) {
          O.metricsDistribution(p);
        },
        metricsGauge(p) {
          O.metricsGauge(p);
        },
        registerStructuredLogProvider(p) {
          return O.registerStructuredLogProvider(p);
        },
        logStructuredDebug(p, k, R, q) {
          O.logStructuredDebug(p, k, R, q);
        },
        logStructuredInfo(p, k, R, q) {
          O.logStructuredInfo(p, k, R, q);
        },
        logStructuredWarn(p, k, R, q) {
          O.logStructuredWarn(p, k, R, q);
        },
        logStructuredError(p, k, R, q, ee) {
          O.logStructuredError(p, k, R, q, ee);
        },
        logMcpAllowlist(p) {
          O.logMcpAllowlist(p);
        },
        registerDiffingProvider(p) {
          return O.registerDiffingProvider(p);
        },
        registerGrepProvider(p) {
          return O.registerGrepProvider(p);
        },
        getGrepProvider: () => O.getGrepProvider(),
        updateCursorRules: p => O.updateCursorRules(p),
        updateCursorRulesInBatches: p => O.updateCursorRulesInBatches(p),
        updateAgentSkills: (p, k) => O.updateAgentSkills(p, k),
        updateAgentSkillsInBatches: (p, k) => O.updateAgentSkillsInBatches(p, k),
        registerEverythingProvider(p) {
          return O.registerEverythingProvider(p);
        },
        registerEverythingProviderAllLocal(p) {
          return O.registerEverythingProviderAllLocal(p);
        },
        registerAgentExecProvider(p) {
          return O.registerAgentExecProvider(p);
        },
        registerAgentHostProvider(p) {
          return checkProposedApiEnabled(f, "cursorAgentHost"), ve.registerAgentHostProvider(p);
        },
        createAgentHostTurnWatcher() {
          return checkCursorAgentHostRuntimeAccess(f, cursorRetrievalExtensionId, "createAgentHostTurnWatcher"), Ws.createWatcher();
        },
        registerAgentHostRuntime(p) {
          return checkCursorAgentHostRuntimeAccess(f, cursorAgentExecExtensionId, "registerAgentHostRuntime"), ve.registerAgentHostRuntime(p);
        },
        acquireAgentHostRuntime() {
          return checkCursorAgentHostRuntimeAccess(f, cursorAgentHostExtensionId, "acquireAgentHostRuntime"), ve.acquireAgentHostRuntime();
        },
        getCursorAgentExecSecretStorage() {
          return checkCursorAgentHostRuntimeAccess(f, cursorAgentHostExtensionId, "getCursorAgentExecSecretStorage"), Pt ??= new ExtensionSecrets({
            identifier: cursorAgentExecExtensionId
          }, S), Pt;
        },
        listAgentHostSessionCatalog(p) {
          return checkCursorAgentHostRuntimeAccess(f, cursorAgentHostExtensionId, "listAgentHostSessionCatalog"), ve.listAgentHostSessionCatalog(p);
        },
        listAgentHostWorkspaceCatalog() {
          return checkCursorAgentHostRuntimeAccess(f, cursorAgentHostExtensionId, "listAgentHostWorkspaceCatalog"), ve.listAgentHostWorkspaceCatalog();
        },
        ensureAgentHostSessionLoaded(p) {
          return checkCursorAgentHostRuntimeAccess(f, cursorAgentHostExtensionId, "ensureAgentHostSessionLoaded"), ve.ensureAgentHostSessionLoaded(p);
        },
        hasAgentHostSessionCatalogEntry(p) {
          return checkCursorAgentHostRuntimeAccess(f, cursorAgentHostExtensionId, "hasAgentHostSessionCatalogEntry"), ve.hasAgentHostSessionCatalogEntry(p);
        },
        setAgentHostSessionTitle(p, k) {
          return checkCursorAgentHostRuntimeAccess(f, cursorAgentHostExtensionId, "setAgentHostSessionTitle"), ve.setAgentHostSessionTitle(p, k);
        },
        projectAgentHostSessionTitle(p, k) {
          return checkCursorAgentHostRuntimeAccess(f, cursorAgentHostExtensionId, "projectAgentHostSessionTitle"), ve.projectAgentHostSessionTitle(p, k);
        },
        setAgentHostServingModule(p) {
          checkCursorAgentHostRuntimeAccess(f, cursorAgentHostExtensionId, "setAgentHostServingModule"), ve.setAgentHostServingModule(p);
        },
        onDidChangeAgentHostSessionCatalogTitle(p) {
          return checkCursorAgentHostRuntimeAccess(f, cursorAgentHostExtensionId, "onDidChangeAgentHostSessionCatalogTitle"), ve.onAgentHostSessionCatalogTitleChanged(p);
        },
        onDidChangeAgentHostSessionCatalogArchived(p) {
          return checkCursorAgentHostRuntimeAccess(f, cursorAgentHostExtensionId, "onDidChangeAgentHostSessionCatalogArchived"), ve.onAgentHostSessionCatalogArchivedChanged(p);
        },
        onDidChangeAgentHostSessionCatalogModel(p) {
          return checkCursorAgentHostRuntimeAccess(f, cursorAgentHostExtensionId, "onDidChangeAgentHostSessionCatalogModel"), ve.onAgentHostSessionCatalogModelChanged(p);
        },
        registerLocalAgentRuntimeProvider(p) {
          return O.registerLocalAgentRuntimeProvider(p);
        },
        registerConnectionTokenProvider(p) {
          return O.registerConnectionTokenProvider(p);
        },
        registerCheckoutProvider(p) {
          return At.registerCheckoutProvider(p);
        },
        get connectionTokenProvider() {
          return O.getConnectionTokenProvider();
        },
        registerExplorerProvider(p) {
          return Ks.registerExplorerProvider(p);
        },
        invalidateTeamSettingsCache() {
          return O.invalidateTeamSettingsCache();
        },
        getEnabledMcpServerIds: () => O.getEnabledMcpServerIds(),
        getEnabledMcpTools: p => O.getEnabledMcpTools(p),
        getMcpToolEnablementPolicy: () => O.getMcpToolEnablementPolicy(),
        onDidChangeMcpLease: O.onDidChangeMcpLease,
        getMcpServerTools: (p, k, R) => O.getMcpServerTools(p, k, R),
        getMcpLeaseInstructions: (p, k) => O.getMcpLeaseInstructions(p, k),
        getMcpLeaseServers: () => O.getMcpLeaseServers(),
        getMcpLeaseClientState: p => O.getMcpLeaseClientState(p),
        callMcpLeaseTool: (p, k, R, q, ee, ie, In, Or) => {
          const Pr = In ? async Dr => await In(Dr) : void 0;
          return O.callMcpLeaseTool(p, k, R, q, ee, ie, Pr, Or);
        },
        registerMcpLeaseChangeListener: () => O.registerMcpLeaseChangeListener(),
        getMcpLeaseResources: (p, k) => O.getMcpLeaseResources(p, k),
        readMcpLeaseResource: (p, k, R, q) => O.readMcpLeaseResource(p, k, R, q),
        getMcpLeasePrompts: (p, k) => O.getMcpLeasePrompts(p, k),
        getMcpLeasePrompt: (p, k, R, q, ee) => O.getMcpLeasePrompt(p, k, R, q, ee),
        getHookExecutor: () => O.getHookExecutor(),
        getConfiguredHooks: p => O.getConfiguredHooks(p),
        onDidChangeHooks: O.onDidChangeHooks,
        registerEditHistoryProvider(p) {
          return O.registerEditHistoryProvider(p);
        },
        registerMcpProvider(p) {
          return O.registerMcpProvider(p);
        },
        pushMcpSnapshots(p) {
          O.pushMcpSnapshots(p);
        },
        pushMcpFileSystemDescriptors(p) {
          O.pushMcpFileSystemDescriptors(p);
        },
        pushMcpWorkspaceProjectDir(p) {
          O.pushMcpWorkspaceProjectDir(p);
        },
        pushSandboxNetworkFileEntries(p) {
          O.pushSandboxNetworkFileEntries(p);
        },
        pushEnvStaticData(p) {
          O.pushEnvStaticData(p);
        },
        pushGitWorkspaceCaches(p) {
          O.pushGitWorkspaceCaches(p);
        },
        onDidChangeMcpSnapshots: O.onDidChangeMcpSnapshots,
        getMcpSnapshots(p) {
          return O.getMcpSnapshots(p);
        },
        getMcpSnapshot(p, k) {
          return O.getMcpSnapshot(p, k);
        },
        getMcpSnapshotTools(p) {
          return O.getMcpSnapshotTools(p);
        },
        mcpSharedOAuth: {
          get: p => (checkProposedApiEnabled(f, "cursor"), O.cursorMcpSharedOAuthGet(f.identifier.value, p).then(k => k.entries)),
          store: p => (checkProposedApiEnabled(f, "cursor"), O.cursorMcpSharedOAuthStore(f.identifier.value, p)),
          delete: p => (checkProposedApiEnabled(f, "cursor"), O.cursorMcpSharedOAuthDelete(f.identifier.value, p)),
          notifyStateChanged: p => (checkProposedApiEnabled(f, "cursor"), O.cursorMcpSharedOAuthNotifyStateChanged(f.identifier.value, p)),
          refreshLockBegin: p => (checkProposedApiEnabled(f, "cursor"), O.cursorMcpSharedOAuthRefreshLockBegin(f.identifier.value, p).then(k => ({
            ...k,
            outcome: k.outcome
          }))),
          refreshLockRelease: p => (checkProposedApiEnabled(f, "cursor"), O.cursorMcpSharedOAuthRefreshLockRelease(f.identifier.value, p))
        },
        mcpOAuthStore: {
          call: p => (checkProposedApiEnabled(f, "cursor"), O.cursorMcpOAuthStoreCall(f.identifier.value, p).then(k => k))
        },
        registerCursorRulesProvider: p => O.registerCursorRulesProvider(p),
        registerSubagentsProvider: p => O.registerSubagentsProvider(p),
        registerBackgroundShellProvider: p => O.registerBackgroundShellProvider(p),
        registerCanvasServerProvider: p => O.registerCanvasServerProvider(p),
        upsertBackgroundShellWork: p => O.upsertBackgroundShellWork(p),
        clearBackgroundShellWork: p => O.clearBackgroundShellWork(p),
        enqueueBackgroundTaskCompletion: p => O.enqueueBackgroundTaskCompletion(p),
        enqueueBackgroundWakeup: p => O.enqueueBackgroundWakeup(p),
        registerPluginsProvider: p => O.registerPluginsProvider(p),
        notifyPluginsChanged: () => {
          O.notifyPluginsChanged();
        },
        getAllMcpProviders: async () => await O.getAllMcpProviders(),
        isGlass: Rn,
        isLocalMode: n,
        glassSupportsNotificationLinks: !0,
        glassWorkspaceRole: a.environment.glassWorkspaceRole,
        nativeWindowId: a.environment.nativeWindowId,
        windowWorkspaceId: a.environment.windowWorkspaceId,
        get cursorAgentHostEnabled() {
          return checkProposedApiEnabled(f, "cursorAgentHost"), !!a.environment.cursorAgentHostEnabled;
        },
        registerConnectTransportProvider: p => O.registerConnectTransportProvider(p),
        get connectTransport() {
          return O.getSharedConnectTransport();
        },
        signalAuthReady: p => O.signalAuthReady(p),
        workspaceId: () => O.getCurrentWindowWorkspaceId(),
        getAllRequestHeadersExceptAccessToken: p => {
          const k = O.getCurrentWindowWorkspaceId(),
            R = a.environment.clientLayoutTag,
            q = Rn ? "glass" : R === "unifiedAgent" ? "unifiedAgent" : "editor";
          getRequestHeadersExceptAccessToken({
            req: p.req,
            machineId: O.getMachineId() ?? yn.machineId,
            macMachineId: O.getMacMachineId() ?? yn.macMachineId,
            base64Fn: ie => encodeBase64(VSBuffer.wrap(ie), !1, !0),
            cursorVersion: a.version,
            privacyMode: O.getPrivacyMode(),
            eligibleForSnippetLearning: O.getEligibleForSnippetLearning(),
            sessionId: O.getCppSessionId(k),
            backupRequestId: p.backupRequestId,
            clientKey: p.clientKey,
            configVersion: O.getConfigVersion(),
            isAnysphereUser: O.getIsAnysphereUser(),
            clientType: Rn ? "glass" : "ide",
            clientLayout: q,
            clientOs: platformString,
            clientArch: arch,
            localCliMode: n
          });
          const ee = O.getExperimentOverridesForHeader();
          ee !== void 0 && p.req.header.set("x-dev-experiment-overrides", ee);
          try {
            p.req.header.has(TRACEPARENT_HEADER_NAME) || p.req.header.set(TRACEPARENT_HEADER_NAME, getTraceparent());
          } catch {}
        },
        publicLogCapture(p) {
          O.publicLogCapture(p);
        },
        shouldBlockUriFromReading: p => O.shouldBlockUriFromReading(p),
        shouldIgnoreUri: (p, k) => O.shouldIgnoreUri(p, k),
        shouldIgnoreUris: (p, k) => O.shouldIgnoreUris(p, k),
        adminBlocklistPath: () => O.adminBlocklistPath(),
        adminUnifiedJsonBlocklistPath: () => O.adminUnifiedJsonBlocklistPath(),
        checkFeatureGate: (p, k) => O.checkFeatureGate(p, k),
        getMcpSharedProcessRoutingEnabled: () => O.getMcpSharedProcessRoutingEnabled(),
        getMcpSharedProcessGateEnabled: () => O.getMcpSharedProcessGateEnabled(),
        awaitMcpSharedProcessRoutingReady: () => O.awaitMcpSharedProcessRoutingReady(),
        setAgentPrivateWorkerId: p => O.setAgentPrivateWorkerId(p),
        getCursorAgentWorkerWorkspaceRoots: () => O.getCursorAgentWorkerWorkspaceRoots(),
        registerPrivateWorkerRestartProvider: p => O.registerPrivateWorkerRestartProvider(p),
        getCursorExtensionsIsolationEnabled: () => O.getCursorExtensionsIsolationEnabled(),
        getPushRequestContextEnabled: () => O.getPushRequestContextEnabled(),
        getDynamicConfigValue: p => O.getDynamicConfigValue(p),
        getSearchExcludes: p => O.getSearchExcludes(p),
        registerSocketConnectionProvider: p => Kn.registerSocketConnectionProvider(p),
        registerSocketServerProvider: p => Kn.registerSocketServerProvider(p),
        createTcpConnection: p => fn.createTcpConnection(p),
        createTcpServer: (p, k) => fn.createTcpServer(p, k),
        createSocketConsumerTunnelFactory: p => fn.createSocketConsumerTunnelFactory(p.makeConnection, p.connectionToken, p.endpoint),
        createFileSystemWatcher: (p, k) => we.createFileSystemWatcher(o, Ve, f, p, {
          excludes: k?.excludes,
          ignoreCreateEvents: k?.ignoreCreateEvents,
          ignoreChangeEvents: k?.ignoreChangeEvents,
          ignoreDeleteEvents: k?.ignoreDeleteEvents
        }),
        McpSharedOAuthStateChange: nr,
        McpSharedOAuthStateChangeCause: tr,
        McpSharedOAuthRefreshLockExecutorKind: sr,
        McpSharedOAuthRefreshLockBeginOutcome: rr,
        McpSharedOAuthRefreshLockReleaseReason: ir,
        McpLeaseChangeReason: lr,
        ...bt
      },
      mr = new Set(Object.keys(bt));
    for (const p of Object.keys(Pe)) {
      if (mr.has(p)) continue;
      const k = p;
      let R = Object.getOwnPropertyDescriptor(Pe, k);
      if (R?.get) {
        let q = R.get;
        Object.defineProperty(Pe, k, {
          get: () => jn("cursor", q.bind(Pe)),
          enumerable: !0,
          configurable: !0
        });
      } else if (typeof Pe[k] == "function") {
        let q = Pe[k];
        if (typeof q == "function") {
          const ee = q;
          Object.defineProperty(Pe, k, {
            value: (...ie) => jn("cursor", ee.bind(Pe), ...ie),
            enumerable: !0,
            configurable: !0
          });
        }
      }
    }
    const Sn = {
      addBreadcrumb: addBreadcrumb2,
      captureException: createExtensionScopedCaptureException(f),
      getTraceparent: getTraceparent2,
      runInSpan,
      span,
      withSpan: withSpan2,
      increment: (p, k, R) => {
        Qe?.batch([{
          kind: "increment",
          stat: p,
          value: k,
          tags: R
        }]);
      },
      decrement: (p, k, R) => {
        Qe?.batch([{
          kind: "increment",
          stat: p,
          value: -k,
          tags: R
        }]);
      },
      distribution: (p, k, R) => {
        Qe?.batch([{
          kind: "distribution",
          stat: p,
          value: k,
          tags: R
        }]);
      },
      gauge: (p, k, R) => {
        Qe?.batch([{
          kind: "gauge",
          stat: p,
          value: k,
          tags: R
        }]);
      }
    };
    for (const p of Object.keys(Sn)) {
      const k = p,
        R = Sn[k];
      typeof R == "function" && (Sn[k] = (...q) => jn("cursorTracing", R, ...q));
    }
    setTag("ext_host.kind", a.remote.isRemote ? "remote" : "local");
    const dr = {
        getSession(p, k, R) {
          if ((typeof R?.forceNewSession == "object" && R.forceNewSession.learnMore || typeof R?.createIfNone == "object" && R.createIfNone.learnMore) && checkProposedApiEnabled(f, "authLearnMore"), !Array.isArray(k)) throw new Error("Cursor does not support WWW-Authenticate for getSession");
          return C.getSession(f, p, k, R);
        },
        getAccounts(p) {
          return C.getAccounts(p);
        },
        async hasSession(p, k) {
          return checkProposedApiEnabled(f, "authSession"), !!(await C.getSession(f, p, k, {
            silent: !0
          }));
        },
        get onDidChangeSessions() {
          return W(C.getExtensionScopedSessionsEvent(f.identifier.value));
        },
        registerAuthenticationProvider(p, k, R, q) {
          return C.registerAuthenticationProvider(p, k, R, q);
        }
      },
      cr = new BurstCoalescer((p, k) => V.executeCommand(p, ...k)),
      ur = {
        registerCommand(p, k, R) {
          return V.registerCommand(!0, p, k, R, void 0, f);
        },
        registerTextEditorCommand(p, k, R) {
          return V.registerCommand(!0, p, (...q) => {
            const ee = te.getActiveTextEditor();
            if (!ee) {
              T.warn("Cannot execute " + p + " because there is no active text editor.");
              return;
            }
            return ee.edit(ie => {
              k.apply(R, [ee, ie, ...q]);
            }).then(ie => {
              ie || T.warn("Edits from command " + p + " were not applied.");
            }, ie => {
              T.warn("An error occurred while running command " + p, ie);
            });
          }, void 0, void 0, f);
        },
        registerDiffInformationCommand: (p, k, R) => (checkProposedApiEnabled(f, "diffCommand"), V.registerCommand(!0, p, async (...q) => {
          const ee = F.activeEditor(!0);
          if (!ee) {
            T.warn("Cannot execute " + p + " because there is no active text editor.");
            return;
          }
          const ie = await te.getDiffInformation(ee.id);
          k.apply(R, [ie, ...q]);
        }, void 0, void 0, f)),
        executeCommand(p, ...k) {
          return COALESCED_COMMANDS.has(p) ? cr.queue(p, k) : V.executeCommand(p, ...k);
        },
        getCommands(p = !1) {
          return V.getCommands(p);
        }
      },
      pr = f.identifier.value === "ms-python.vscode-pylance",
      yn = {
        get machineId() {
          return a.telemetryInfo.machineId;
        },
        get macMachineId() {
          return a.telemetryInfo.macMachineId;
        },
        get sessionId() {
          return a.telemetryInfo.sessionId;
        },
        get language() {
          return a.environment.appLanguage;
        },
        get appName() {
          return pr ? "Visual Studio Code" : a.environment.appName;
        },
        get appRoot() {
          return a.environment.appRoot?.fsPath ?? "";
        },
        get appHost() {
          return a.environment.appHost;
        },
        get uriScheme() {
          return a.environment.appUriScheme;
        },
        get clipboard() {
          return ar.value;
        },
        get shell() {
          return X.getDefaultShell(!1);
        },
        get onDidChangeShell() {
          return W(X.onDidChangeShell);
        },
        get isTelemetryEnabled() {
          return i.getTelemetryConfiguration();
        },
        get onDidChangeTelemetryEnabled() {
          return W(i.onDidChangeTelemetryEnabled);
        },
        get telemetryConfiguration() {
          return checkProposedApiEnabled(f, "telemetry"), i.getTelemetryDetails();
        },
        get onDidChangeTelemetryConfiguration() {
          return checkProposedApiEnabled(f, "telemetry"), W(i.onDidChangeTelemetryConfiguration);
        },
        get isNewAppInstall() {
          return isNewAppInstall(a.telemetryInfo.firstSessionDate);
        },
        createTelemetryLogger(p, k) {
          return ExtHostTelemetryLogger.validateSender(p), i.instantiateLogger(f, p, k);
        },
        openExternal(p, k) {
          return h.openUri(p, {
            allowTunneling: !!a.remote.authority,
            allowContributedOpeners: k?.allowContributedOpeners
          });
        },
        async asExternalUri(p) {
          if (p.scheme === a.environment.appUriScheme) return K.createAppUri(p);
          try {
            return await h.asExternalUri(p, {
              allowTunneling: !!a.remote.authority
            });
          } catch (k) {
            if (matchesScheme(p, Schemas.http) || matchesScheme(p, Schemas.https)) return p;
            throw k;
          }
        },
        bundledNodePath() {
          return a.environment.bundledNodePath;
        },
        get remoteName() {
          return getRemoteName(a.remote.authority);
        },
        get remoteAuthority() {
          return checkProposedApiEnabled(f, "resolvers"), a.remote.authority;
        },
        get uiKind() {
          return a.uiKind;
        },
        get logLevel() {
          return T.getLevel();
        },
        get onDidChangeLogLevel() {
          return W(T.onDidChangeLogLevel);
        },
        get appQuality() {
          return checkProposedApiEnabled(f, "resolvers"), a.quality;
        },
        get appCommit() {
          return checkProposedApiEnabled(f, "resolvers"), a.commit;
        },
        get isAppPortable() {
          return a.environment.isPortable ?? !1;
        }
      };
    a.environment.extensionTestsLocationURI || Object.freeze(yn);