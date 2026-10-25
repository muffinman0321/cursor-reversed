_schedulePushMcpSnapshots() {
    this._mcpSnapshotPushInFlight || this._mcpSnapshotPushRetryTimer || (this._mcpSnapshotPushInFlight = (async () => {
      for (;;) {
        const n = Array.from(this._mcpSnapshotPushQueued.values());
        if (this._mcpSnapshotPushQueued.clear(), n.length === 0) break;
        try {
          await this._proxy.$receiveMcpSnapshots(n), this._mcpSnapshotPushConsecutiveFailures = 0;
        } catch (a) {
          this._mcpSnapshotPushConsecutiveFailures++, bce(this._mcpSnapshotPushQueued, n);
          const {
            retryMode: r,
            delayMs: s
          } = Fot(this._mcpSnapshotPushConsecutiveFailures);
          r === "fallback" && this.metricsIncrement({
            stat: "mcp.snapshot.push_guardrail_fallback_mode",
            value: 1,
            tags: ["mcp_version:snapshots"]
          }), this._logService.warn(`[ExtHostCursor] Failed to push MCP snapshots (attempt ${this._mcpSnapshotPushConsecutiveFailures}, mode=${r}), retrying`, a), this._logStructuredWarn("mcp", "[ExtHostCursor] Snapshot push retry scheduled", {
            subkey: "snapshot_push_retry_scheduled",
            attempt: this._mcpSnapshotPushConsecutiveFailures,
            retryMode: r,
            delayMs: s,
            serverIdentifiers: n.map(o => o.serverIdentifier).join(","),
            snapshotEpochs: n.map(o => String(o.snapshotEpoch)).join(","),
            snapshotRevisions: n.map(o => String(o.snapshotRevision)).join(","),
            error: a instanceof Error ? a.message : String(a)
          }, {
            disableConsoleFallback: !0
          }), this._scheduleMcpSnapshotRetry(s);
          break;
        }
      }
    })().finally(() => {
      this._mcpSnapshotPushInFlight = void 0, !this._mcpSnapshotPushRetryTimer && this._mcpSnapshotPushQueued.size > 0 && this._schedulePushMcpSnapshots();
    }));
  }
  _scheduleMcpSnapshotRetry(n) {
    this._mcpSnapshotPushRetryTimer || (this._mcpSnapshotPushRetryTimer = setTimeout(() => {
      this._mcpSnapshotPushRetryTimer = void 0, this._schedulePushMcpSnapshots();
    }, n));
  }
  async getMcpLeaseResources(n, a) {
    return this._proxy.$getMcpLeaseResources(n, a);
  }
  async readMcpLeaseResource(n, a, r, s) {
    return this._proxy.$readMcpLeaseResource(n, a, r, s);
  }
  async getMcpLeasePrompts(n, a) {
    return this._proxy.$getMcpLeasePrompts(n, a);
  }
  async getMcpLeasePrompt(n, a, r, s, o) {
    return this._proxy.$getMcpLeasePrompt(n, a, r, s, o);
  }
  getHookExecutor() {
    return {
      executeHookForStep: async (n, a) => this._proxy.$executeHookForStep(n, a)
    };
  }
  async getConfiguredHooks(n) {
    return this._proxy.$getConfiguredHooks(n);
  }
  registerEditHistoryProvider(n) {
    return this._editHistoryProvider = n, this._proxy.$registerEditHistoryProvider(), de(() => {
      this._proxy.$unregisterEditHistoryProvider(), this._editHistoryProvider = void 0;
    });
  }
  async $getEditHistoryProviderCompileGlobalDiffTrajectories(n) {
    const a = this._editHistoryProvider;
    if (a) return a.compileGlobalDiffTrajectories(n);
  }
  async $getEditHistoryProviderHasProcessedTextModelUptilVersion(n) {
    const a = this._editHistoryProvider;
    if (a) return a.hasProcessedTextModelUptilVersion(n);
  }
  async $getEditHistoryProviderInitModel(n) {
    const a = this._editHistoryProvider;
    if (a) return a.initModel(n);
  }
  registerMcpProvider(n) {
    return this._mcpProviders.set(n.id, n), this._proxy.$registerMcpProvider(n.id, n.featureGateName, n.instructions, n.name), this._onDidRegisterMcpProvider.fire(n), de(() => {
      this._mcpProviders.delete(n.id), this._proxy.$unregisterMcpProvider(n.id);
    });
  }
  buildProxyMcpProvider(n) {
    return {
      id: n.id,
      name: n.name,
      featureGateName: n.featureGateName,
      instructions: n.instructions,
      listOfferings: async () => this._proxy.$mcpProviderListOfferings(n.id),
      callTool: async (a, r, s) => this._proxy.$mcpProviderCallTool(n.id, a, r, s)
    };
  }
  async getAllMcpProviders() {
    return this._proxy.$getAllMcpProviderDefinitions().then(n => n.map(this.buildProxyMcpProvider.bind(this)));
  }
  async $registerMcpProvider(n) {
    if (this._mcpProviders.has(n.id)) return;
    const a = this.buildProxyMcpProvider(n);
    this._mcpProviders.set(n.id, a), this._onDidRegisterMcpProvider.fire(a);
  }
  async $onDidUnregisterMcpProvider(n) {
    this._mcpProviders.has(n) && (this._mcpProviders.delete(n), this._onDidUnregisterMcpProvider.fire(n));
  }
  registerConnectTransportProvider(n) {
    this._connectTransportProvider = n, this._proxy.$registerAiConnectTransportProvider();
  }
  signalAuthReady(n) {
    this._proxy.$signalAuthReady(n);
  }
  getSharedConnectTransport() {
    const n = this._proxy,
      a = this;
    return {
      async unary(r, s, o, i, l, m) {
        const d = r.typeName;
        if (!yce(d)) throw new Error(`Service not recognized by the shared Connect transport: ${String(d)}`);
        const u = s.name.charAt(0).toLowerCase() + s.name.slice(1),
          p = new s.I(m),
          _ = $.wrap(p.toBinary()),
          g = new on(),
          v = () => {
            g.cancel();
          };
        o?.addEventListener("abort", v);
        try {
          const R = await n.$callSharedConnectUnary(d, u, _, i, l, g.token),
            E = Jd.fromBinary(R.buffer);
          if (E.isError) {
            const M = JSON.parse(E.connectError);
            throw new VT(M.rawMessage, M.code, M.metadata, M.details, M.cause);
          }
          const S = s.O.fromBinary(E.message),
            C = new Headers();
          if (E.header) for (const M of E.header.headers) C.append(M.key, M.value);
          const I = new Headers();
          if (E.trailer) for (const M of E.trailer.headers) I.append(M.key, M.value);
          return {
            service: r,
            method: s,
            message: S,
            stream: !1,
            header: C,
            trailer: I
          };
        } finally {
          o?.removeEventListener("abort", v), g.dispose(!0);
        }
      },
      async stream(r, s, o, i, l, m, d) {
        const u = qn(),
          p = r.typeName;
        if (!yce(p)) throw new Error(`Service not recognized by the shared Connect transport: ${String(p)}`);
        const _ = s.name.charAt(0).toLowerCase() + s.name.slice(1),
          g = new on(),
          v = () => {
            g.cancel(), n.$cancelSharedConnectTransportStreamChunk(u);
          };
        o?.addEventListener("abort", v);
        const R = i ?? hU,
          E = new Y1(R);
        a._sharedConnectStreamIdToStreamController.set(u, {
          promiseQueue: E,
          canceller: a._reasonedAbortControllerFactory.create("ext_host_cursor", {
            context: "shared_connect_transport"
          })
        });
        let S = !1;
        const C = () => {
          S || (S = !0, a._sharedConnectStreamIdToStreamController.delete(u), a._sharedConnectStreamCleanup.delete(u), o?.removeEventListener("abort", v), g.dispose(!0));
        };
        a._sharedConnectStreamCleanup.set(u, C), (async () => {
          try {
            for await (const I of m) {
              if (g.token.isCancellationRequested) break;
              const M = new s.I(I),
                N = $.wrap(M.toBinary());
              if (!(await n.$pushSharedConnectTransportStreamChunk(N, u, i)).success) throw new Error(`Shared connect stream chunk rejected for unknown stream ${u}`);
            }
            await n.$endSharedConnectTransportStreamChunk(u);
          } catch (I) {
            await n.$endSharedConnectTransportReportError(u, I);
          }
        })();
        try {
          const I = await n.$callSharedConnectStream(u, p, _, i, l, d, g.token),
            M = Jd.fromBinary(I.buffer);
          if (M.isError) {
            const q = JSON.parse(M.connectError);
            throw new VT(q.rawMessage, q.code, q.metadata, q.details, q.cause);
          }
          const N = async function* () {
              try {
                for await (const q of E) {
                  if (g.token.isCancellationRequested) continue;
                  yield s.O.fromBinary(q.buffer);
                }
              } finally {
                C();
              }
            },
            U = new Headers();
          if (M.header) for (const q of M.header.headers) U.append(q.key, q.value);
          const B = new Headers();
          if (M.trailer) for (const q of M.trailer.headers) B.append(q.key, q.value);
          return {
            stream: !0,
            service: r,
            method: s,
            message: N(),
            header: U,
            trailer: B
          };
        } catch (I) {
          throw C(), I;
        }
      }
    };
  }
  publicLogCapture(n) {
    this._proxy.$publicLogCapture(n);
  }
  async $processConfigUpdate(n) {
    await this._tracingService.processConfigUpdate(n);
  }
  async $changeConfigVersion(n) {
    this._configVersion = n;
  }
  async $setCommonMetricTags(n) {
    this._commonMetricTags = n;
  }
  getConfigVersion() {
    return this._configVersion;
  }
  getExperimentOverridesForHeader() {
    return this._experimentOverridesForHeader;
  }
  async registerMCPServer(n, a) {
    return this._proxy.$registerMCPServer(n, a);
  }
  async unregisterMCPServer(n, a) {
    return this._proxy.$unregisterMCPServer(n, a);
  }
  async addExtensionPlugin({
    path: n,
    extensionId: a
  }) {
    if (!n || typeof n != "string") throw new Error("Plugin path must be a non-empty string");
    if (!Sr(n)) throw new Error(`Plugin path must be absolute, got: ${n}`);
    await this._proxy.$addExtensionPlugin({
      path: n,
      extensionId: a
    }), this._extensionPluginOwners.add(a);
    let r = this._extensionPluginPaths.get(a);
    r || (r = new Set(), this._extensionPluginPaths.set(a, r)), r.add(n);
  }
  async removeExtensionPlugin({
    path: n,
    extensionId: a
  }) {
    await this._proxy.$removeExtensionPlugin({
      path: n,
      extensionId: a
    });
    const r = this._extensionPluginPaths.get(a);
    r && (r.delete(n), r.size === 0 && (this._extensionPluginPaths.delete(a), this._extensionPluginOwners.delete(a)));
  }
  async cleanupExtensionPlugins(n) {
    if (!this._extensionPluginOwners.has(n)) return;
    const a = this._extensionPluginPaths.get(n);
    if (!a || a.size === 0) {
      this._extensionPluginOwners.delete(n);
      return;
    }
    const r = [...a];
    for (const s of r) try {
      await this._proxy.$removeExtensionPlugin({
        path: s,
        extensionId: n
      });
    } catch {}
    this._extensionPluginPaths.delete(n), this._extensionPluginOwners.delete(n);
  }
  async waitForTeamPrivacyModeFetched() {
    await this._proxy.$waitForTeamPrivacyModeFetched();
  }
  async $mcpListOfferings(n) {
    const a = this._mcpProviders.get(n);
    if (!a) throw new Error(`MCP provider with id '${n}' not found`);
    return a.listOfferings();
  }
  async $mcpCallTool(n, a, r, s) {
    const o = this._mcpProviders.get(n);
    if (!o) throw new Error(`MCP provider with id '${n}' not found`);
    return o.callTool(a, r, s);
  }
  async $mcpTurnEnded(n, a) {
    await this._mcpProviders.get(n)?.onTurnEnded?.(a);
  }
  async checkFeatureGate(n, a) {
    const r = this._featureGateSnapshot.get(n);
    if (r !== void 0) return a?.disableExposureLog !== !0 && !this._featureGateExposureSent.has(n) && (this._featureGateExposureSent.add(n), this._proxy.$checkFeatureGate(n, a).catch(() => {})), r;
    const s = this._featureGateCache.get(n);
    if (s !== void 0) return s;
    const o = this._featureGateInFlight.get(n);
    if (o) return o;
    const i = a?.disableExposureLog === !0,
      l = this._proxy.$checkFeatureGate(n, a).then(m => (!i && this._featureGateInFlight.get(n) === l && this._featureGateCache.set(n, m), m)).finally(() => {
        this._featureGateInFlight.get(n) === l && this._featureGateInFlight.delete(n);
      });
    return i || this._featureGateInFlight.set(n, l), l;
  }
  async getMcpSharedProcessRoutingEnabled() {
    return this._proxy.$getMcpSharedProcessRoutingEnabled();
  }
  async getMcpSharedProcessGateEnabled() {
    return this._proxy.$getMcpSharedProcessGateEnabled();
  }
  async awaitMcpSharedProcessRoutingReady() {
    return this._proxy.$awaitMcpSharedProcessRoutingReady();
  }
  async getCursorExtensionsIsolationEnabled() {
    return this._cursorExtensionsIsolationEnabledPromise === void 0 && (this._cursorExtensionsIsolationEnabledPromise = this._proxy.$getCursorExtensionsIsolationEnabled()), this._cursorExtensionsIsolationEnabledPromise;
  }
  async getPushRequestContextEnabled() {
    return this._pushRequestContextEnabledPromise === void 0 && (this._pushRequestContextEnabledPromise = this._proxy.$getPushRequestContextEnabled()), this._pushRequestContextEnabledPromise;
  }
  async getDynamicConfigValue(n, a) {
    return await this._proxy.$getDynamicConfigValue(n, a);
  }
  async setAgentPrivateWorkerId(n) {
    await this._proxy.$setAgentPrivateWorkerId(n);
  }
  async getCursorAgentWorkerWorkspaceRoots() {
    return this._proxy.$getCursorAgentWorkerWorkspaceRoots();
  }
  registerPrivateWorkerRestartProvider(n) {
    const a = {
      restarter: n
    };
    return this._privateWorkerRestartRegistration = a, this._proxy.$registerPrivateWorkerRestartProvider(), de(() => {
      this._privateWorkerRestartRegistration === a && (this._privateWorkerRestartRegistration = void 0, this._proxy.$unregisterPrivateWorkerRestartProvider());
    });
  }
  get _privateWorkerRestarter() {
    const n = this._privateWorkerRestartRegistration;
    if (!n) throw new Error("No private worker restart provider is registered");
    return n.restarter;
  }
  async $restartOfflineWorkers(n) {
    return this._privateWorkerRestarter.restartOfflineWorkers(n);
  }
  async $startWorkerForFolder(n) {
    return this._privateWorkerRestarter.startWorkerForFolder(A.revive(n));
  }
  async $listRecordedWorkers() {
    return this._privateWorkerRestarter.listRecordedWorkers();
  }
  async getSearchExcludes(n) {
    return this._proxy.$getSearchExcludes(n);
  }
  metricsIncrement(n) {
    this._aggMetricBatcher.add({
      kind: "increment",
      stat: n.stat,
      value: n.value ?? 1,
      ...(n.tags !== void 0 ? {
        tags: n.tags
      } : {})
    });
  }
  captureException(n, a, r) {
    this._proxy.$captureException(vi(n), a, r);
  }
  metricsDistribution(n) {
    this._aggMetricBatcher.add({
      kind: "distribution",
      stat: n.stat,
      value: n.value,
      ...(n.tags !== void 0 ? {
        tags: n.tags
      } : {})
    });
  }
  metricsGauge(n) {
    this._aggMetricBatcher.add({
      kind: "gauge",
      stat: n.stat,
      value: n.value,
      ...(n.tags !== void 0 ? {
        tags: n.tags
      } : {})
    });
  }
  logStructuredDebug(n, a, r, s) {
    this._proxy.$logStructuredDebug(n, a, r, s);
  }
  logStructuredInfo(n, a, r, s) {
    this._proxy.$logStructuredInfo(n, a, r, s);
  }
  logStructuredWarn(n, a, r, s) {
    this._proxy.$logStructuredWarn(n, a, r, s);
  }
  logStructuredError(n, a, r, s, o) {
    const i = r ? vi(r) : void 0;
    this._proxy.$logStructuredError(n, a, i, s, o);
  }
  async $reloadCursorRules() {
    await (await nn(this._cursorRulesProvider)).reloadRules();
  }
  registerCursorRulesProvider(n) {
    return this._cursorRulesProvider.set(n), de(() => {
      this._cursorRulesProvider.clear();
    });
  }
  registerBackgroundShellProvider(n) {
    return this._backgroundShellProvider.set(n), this._proxy.$notifyBackgroundShellProviderRegistered().catch(a => {
      this._logService.warn("[ExtHostCursor] Failed to notify background shell provider registered", a);
    }), de(() => {
      const a = this._backgroundShellProvider.getState();
      a.state !== "fulfilled" || a.value !== n || (this._backgroundShellProvider.clear(), this._proxy.$notifyBackgroundShellProviderUnregistered().catch(r => {
        this._logService.warn("[ExtHostCursor] Failed to notify background shell provider unregistered", r);
      }));
    });
  }
  async upsertBackgroundShellWork(n) {
    await this._proxy.$upsertBackgroundShellWork(n);
  }
  async clearBackgroundShellWork(n) {
    await this._proxy.$clearBackgroundShellWork(n);
  }
  async enqueueBackgroundTaskCompletion(n) {
    await this._proxy.$enqueueBackgroundTaskCompletion(n);
  }
  async enqueueBackgroundWakeup(n) {
    await this._proxy.$enqueueBackgroundWakeup(n);
  }
  async $listBackgroundShellWork(n) {
    const a = this._backgroundShellProvider.getState();
    return a.state === "fulfilled" ? a.value.listBackgroundShellWork(n) : [];
  }
  async $killBackgroundShell(n) {
    const a = this._backgroundShellProvider.getState();
    return a.state === "fulfilled" ? a.value.killBackgroundShell(n) : !1;
  }
  async $showBackgroundShell(n) {
    const a = this._backgroundShellProvider.getState();
    return a.state === "fulfilled" ? a.value.showBackgroundShell?.(n) ?? !1 : !1;
  }
  registerCanvasServerProvider(n) {
    return this._canvasServerProvider.set(n), this._proxy.$notifyCanvasServerProviderRegistered().catch(a => {
      this._logService.warn("[ExtHostCursor] Failed to notify canvas server provider registered", a);
    }), de(() => {
      const a = this._canvasServerProvider.getState();
      a.state !== "fulfilled" || a.value !== n || (this._canvasServerProvider.clear(), this._proxy.$notifyCanvasServerProviderUnregistered().catch(r => {
        this._logService.warn("[ExtHostCursor] Failed to notify canvas server provider unregistered", r);
      }));
    });
  }
  async $registerCanvas(n) {
    const a = this._canvasServerProvider.getState();
    if (a.state === "fulfilled") return a.value.registerCanvas(n);
    throw new Error("Canvas server provider is not registered");
  }
  async $getCanvasUrl(n, a) {
    const r = this._canvasServerProvider.getState();
    if (r.state === "fulfilled") return r.value.getCanvasUrl(n, a);
  }
  async $destroyCanvas(n) {
    const a = this._canvasServerProvider.getState();
    a.state === "fulfilled" && (await a.value.destroyCanvas(n));
  }
  async $shareCanvas(n, a, r) {
    const s = this._canvasServerProvider.getState();
    if (s.state === "fulfilled") return s.value.shareCanvas(n, a, r);
    throw new Error("Canvas server provider is not registered");
  }
  async $stageCloudCanvasBundle(n) {
    const a = this._canvasServerProvider.getState();
    if (a.state === "fulfilled") return a.value.stageCloudCanvasBundle(n.buffer);
    throw new Error("Canvas server provider is not registered");
  }
  _serializeSubagentsWithBudget(n) {
    const a = [];
    let r = 0;
    for (const s of n) {
      const o = $.wrap(s.toBinary());
      if (r + o.byteLength > Es._MAX_SUBAGENTS_PAYLOAD_BYTES) {
        const i = n.length - a.length;
        this._logService.warn(`[ExtHostCursor] Subagent payload would exceed ${Es._MAX_SUBAGENTS_PAYLOAD_BYTES} bytes (${r} bytes used), skipping remaining ${i} subagent(s)`), this.captureException(new Error("Subagent payload exceeded size limit"), {
          totalBytes: String(r),
          totalSubagents: String(n.length),
          skippedSubagents: String(i)
        });
        break;
      }
      r += o.byteLength, a.push(o);
    }
    return a;
  }
  async $getAllSubagents() {
    const n = this._subagentsProvider.getState();
    if (n.state === "fulfilled") {
      const a = await n.value.getAllSubagents(),
        s = (await this.getPushRequestContextEnabled()) ? this._serializeSubagentsWithBudget(a) : a.map(o => $.wrap(o.toBinary()));
      return new Aa(s);
    }
    return new Aa([]);
  }
  async $reloadSubagents() {
    const n = this._subagentsProvider.getState();
    n.state === "fulfilled" && (await n.value.reload());
  }
  async $reloadAndGetAllSubagents() {
    const n = this._subagentsProvider.getState();
    if (n.state === "fulfilled") {
      const a = await n.value.reloadAndGetAllSubagents();
      return new Aa(this._serializeSubagentsWithBudget(a));
    }
    return new Aa([]);
  }
  registerSubagentsProvider(n) {
    return this._subagentsProvider.set(n), this._proxy.$notifySubagentsProviderRegistered().catch(a => {
      this._logService.warn("[ExtHostCursor] Failed to notify subagents provider registered", a);
    }), de(() => {
      this._subagentsProvider.clear();
    });
  }
  registerPluginsProvider(n) {
    return this._pluginsProvider.set(n), this._proxy.$notifyPluginsProviderRegistered().catch(a => {
      this._logService.warn("[ExtHostCursor] Failed to notify plugins provider registered", a);
    }), this._schedulePushPluginsSnapshot(), de(() => {
      this._pluginsProvider.clear();
    });
  }
  notifyPluginsChanged() {
    this._proxy.$notifyPluginsChanged().catch(n => {
      this._logService.warn("[ExtHostCursor] Failed to notify plugins changed", n);
    }), this._schedulePushPluginsSnapshot();
  }
  async _getPluginsProvider() {
    return nn(this._pluginsProvider);
  }
  async $getPluginMcpServers() {
    return (await this._getPluginsProvider()).getPluginMcpServers();
  }
  async $getPluginHooks() {
    return (await this._getPluginsProvider()).getPluginHooks();
  }
  async $getPluginCommands() {
    return (await this._getPluginsProvider()).getPluginCommands();
  }
  async $getLoadedPluginsSummary() {
    return (await this._getPluginsProvider()).getLoadedPluginsSummary();
  }
  async $getPluginSetIncomplete() {
    return (await nn(this._pluginsProvider)).getPluginSetIncomplete();
  }
  async $getPluginLoadFailures() {
    return (await this._getPluginsProvider()).getPluginLoadFailures();
  }
  async $getInstalledGitHubPlugins() {
    return (await this._getPluginsProvider()).getInstalledGitHubPlugins();
  }
  async $addGitHubPlugin(n) {
    return (await this._getPluginsProvider()).addGitHubPlugin(n);
  }
  async $removeGitHubPlugin(n) {
    return (await this._getPluginsProvider()).removeGitHubPlugin(n);
  }
  async $removeLocalPlugin(n) {
    return (await this._getPluginsProvider()).removeLocalPlugin(n);
  }
  async $saveLocalPluginVariables(n, a) {
    return (await this._getPluginsProvider()).saveLocalPluginVariables(n, a);
  }
  async $discoverMarketplacePlugins(n, a, r) {
    return (await this._getPluginsProvider()).discoverMarketplacePlugins(n, a, r);
  }
  async $parseGitHubRepoForPluginsLocally(n, a) {
    return (await this._getPluginsProvider()).parseGitHubRepoForPluginsLocally(n, a);
  }
  async $discoverClaudeMarketplacePayloads(n) {
    return (await this._getPluginsProvider()).discoverClaudeMarketplacePayloads(n);
  }
  async $installProjectPlugin(n) {
    return (await this._getPluginsProvider()).installProjectPlugin(n);
  }
  async $removeProjectPlugin(n) {
    return (await this._getPluginsProvider()).removeProjectPlugin(n);
  }
  async $getEffectiveInstalledPlugins(n) {
    return (await this._getPluginsProvider()).getEffectiveInstalledPlugins(n);
  }
  async $getPluginsSnapshot(n) {
    return (await this._getPluginsProvider()).getPluginsSnapshot(n);
  }
  async $getPluginComponentFiles() {
    return (await this._getPluginsProvider()).getPluginComponentFiles();
  }
  async $getPrimitiveAuthorship(n) {
    return (await this._getPluginsProvider()).getPrimitiveAuthorship(n);
  }
  async $requestPluginsRefresh() {
    await (await this._getPluginsProvider()).requestRefresh();
  }
  async $addExtensionPlugin(n) {
    return (await this._getPluginsProvider()).addExtensionPlugin(n);
  }
  async $removeExtensionPlugin(n) {
    return (await this._getPluginsProvider()).removeExtensionPlugin(n);
  }
  _schedulePushPluginsSnapshot() {
    if (this._pluginsSnapshotPushInFlight) {
      this._pluginsSnapshotPushQueued = !0;
      return;
    }
    this._pluginsSnapshotPushInFlight = (async () => {
      do {
        this._pluginsSnapshotPushQueued = !1;
        const n = this._pluginsProvider.getState();
        if (n.state === "fulfilled") try {
          const a = await n.value.getPluginsSnapshot(!0);
          await this._proxy.$updatePluginsSnapshot(a);
        } catch (a) {
          this._logService.warn("[ExtHostCursor] Failed to push plugins snapshot", a);
        }
      } while (this._pluginsSnapshotPushQueued);
    })().finally(() => {
      this._pluginsSnapshotPushInFlight = void 0;
    });
  }