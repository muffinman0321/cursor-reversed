async callMcpLeaseTool(a, n, t, s, r, o, i, l) {
    let m;
    i && (m = `elicit-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`, this._mcpLeaseElicitationHandlers.set(m, i));
    try {
      return await this._proxy.$callMcpLeaseTool(a, n, t, s, r, m, l, o);
    } finally {
      m && this._mcpLeaseElicitationHandlers.delete(m);
    }
  }
  registerMcpLeaseChangeListener() {
    this._mcpLeaseChangeListenerRefCount++ === 0 && this._proxy.$registerMcpLeaseChangeListener();
    let a = !1;
    return toDisposable(() => {
      a || (a = !0, this._mcpLeaseChangeListenerRefCount !== 0 && (this._mcpLeaseChangeListenerRefCount--, this._mcpLeaseChangeListenerRefCount === 0 && this._proxy.$unregisterMcpLeaseChangeListener()));
    });
  }
  async getMcpSnapshots(a) {
    return this._proxy.$getMcpSnapshots(a);
  }
  async getMcpSnapshot(a, n) {
    return this._proxy.$getMcpSnapshot(a, n);
  }
  async getMcpSnapshotTools(a) {
    return this._proxy.$getMcpSnapshotTools(a);
  }
  pushMcpSnapshots(a) {
    if (a.length === 0) {
      this._proxy.$receiveMcpSnapshots([]);
      return;
    }
    requeueMcpSnapshotBatch(this._mcpSnapshotPushQueued, a), this._schedulePushMcpSnapshots();
  }
  pushMcpFileSystemDescriptors(a) {
    this._proxy.$receiveMcpFileSystemDescriptors(a);
  }
  pushMcpWorkspaceProjectDir(a) {
    this._proxy.$receiveMcpWorkspaceProjectDir(a);
  }
  pushSandboxNetworkFileEntries(a) {
    this._proxy.$receiveSandboxNetworkFileEntries(a);
  }
  pushEnvStaticData(a) {
    this._proxy.$receiveEnvStaticData(a);
  }
  pushGitWorkspaceCaches(a) {
    this._proxy.$receiveGitWorkspaceCaches(a);
  }
  _schedulePushMcpSnapshots() {
    this._mcpSnapshotPushInFlight || this._mcpSnapshotPushRetryTimer || (this._mcpSnapshotPushInFlight = (async () => {
      for (;;) {
        const a = Array.from(this._mcpSnapshotPushQueued.values());
        if (this._mcpSnapshotPushQueued.clear(), a.length === 0) break;
        try {
          await this._proxy.$receiveMcpSnapshots(a), this._mcpSnapshotPushConsecutiveFailures = 0;
        } catch (n) {
          this._mcpSnapshotPushConsecutiveFailures++, requeueMcpSnapshotBatch(this._mcpSnapshotPushQueued, a);
          const {
            retryMode: t,
            delayMs: s
          } = getMcpSnapshotRetrySchedule(this._mcpSnapshotPushConsecutiveFailures);
          t === "fallback" && this.metricsIncrement({
            stat: "mcp.snapshot.push_guardrail_fallback_mode",
            value: 1,
            tags: ["mcp_version:snapshots"]
          }), this._logService.warn(`[ExtHostCursor] Failed to push MCP snapshots (attempt ${this._mcpSnapshotPushConsecutiveFailures}, mode=${t}), retrying`, n), this._logStructuredWarn("mcp", "[ExtHostCursor] Snapshot push retry scheduled", {
            subkey: "snapshot_push_retry_scheduled",
            attempt: this._mcpSnapshotPushConsecutiveFailures,
            retryMode: t,
            delayMs: s,
            serverIdentifiers: a.map(r => r.serverIdentifier).join(","),
            snapshotEpochs: a.map(r => String(r.snapshotEpoch)).join(","),
            snapshotRevisions: a.map(r => String(r.snapshotRevision)).join(","),
            error: n instanceof Error ? n.message : String(n)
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
  _scheduleMcpSnapshotRetry(a) {
    this._mcpSnapshotPushRetryTimer || (this._mcpSnapshotPushRetryTimer = setTimeout(() => {
      this._mcpSnapshotPushRetryTimer = void 0, this._schedulePushMcpSnapshots();
    }, a));
  }
  async getMcpLeaseResources(a, n) {
    return this._proxy.$getMcpLeaseResources(a, n);
  }
  async readMcpLeaseResource(a, n, t, s) {
    return this._proxy.$readMcpLeaseResource(a, n, t, s);
  }
  async getMcpLeasePrompts(a, n) {
    return this._proxy.$getMcpLeasePrompts(a, n);
  }
  async getMcpLeasePrompt(a, n, t, s, r) {
    return this._proxy.$getMcpLeasePrompt(a, n, t, s, r);
  }
  getHookExecutor() {
    return {
      executeHookForStep: async (a, n) => this._proxy.$executeHookForStep(a, n)
    };
  }
  async getConfiguredHooks(a) {
    return this._proxy.$getConfiguredHooks(a);
  }
  registerEditHistoryProvider(a) {
    return this._editHistoryProvider = a, this._proxy.$registerEditHistoryProvider(), toDisposable(() => {
      this._proxy.$unregisterEditHistoryProvider(), this._editHistoryProvider = void 0;
    });
  }
  async $getEditHistoryProviderCompileGlobalDiffTrajectories(a) {
    const n = this._editHistoryProvider;
    if (n) return n.compileGlobalDiffTrajectories(a);
  }
  async $getEditHistoryProviderHasProcessedTextModelUptilVersion(a) {
    const n = this._editHistoryProvider;
    if (n) return n.hasProcessedTextModelUptilVersion(a);
  }
  async $getEditHistoryProviderInitModel(a) {
    const n = this._editHistoryProvider;
    if (n) return n.initModel(a);
  }
  registerMcpProvider(a) {
    return this._mcpProviders.set(a.id, a), this._proxy.$registerMcpProvider(a.id, a.featureGateName, a.instructions, a.name), this._onDidRegisterMcpProvider.fire(a), toDisposable(() => {
      this._mcpProviders.delete(a.id), this._proxy.$unregisterMcpProvider(a.id);
    });
  }
  buildProxyMcpProvider(a) {
    return {
      id: a.id,
      name: a.name,
      featureGateName: a.featureGateName,
      instructions: a.instructions,
      listOfferings: async () => this._proxy.$mcpProviderListOfferings(a.id),
      callTool: async (n, t, s) => this._proxy.$mcpProviderCallTool(a.id, n, t, s)
    };
  }
  async getAllMcpProviders() {
    return this._proxy.$getAllMcpProviderDefinitions().then(a => a.map(this.buildProxyMcpProvider.bind(this)));
  }
  async $registerMcpProvider(a) {
    if (this._mcpProviders.has(a.id)) return;
    const n = this.buildProxyMcpProvider(a);
    this._mcpProviders.set(a.id, n), this._onDidRegisterMcpProvider.fire(n);
  }
  async $onDidUnregisterMcpProvider(a) {
    this._mcpProviders.has(a) && (this._mcpProviders.delete(a), this._onDidUnregisterMcpProvider.fire(a));
  }
  registerConnectTransportProvider(a) {
    this._connectTransportProvider = a, this._proxy.$registerAiConnectTransportProvider();
  }
  signalAuthReady(a) {
    this._proxy.$signalAuthReady(a);
  }
  getSharedConnectTransport() {
    const a = this._proxy,
      n = this;
    return {
      async unary(t, s, r, o, i, l) {
        const m = t.typeName;
        if (!isConnectTransportServiceName(m)) throw new Error(`Service not recognized by the shared Connect transport: ${String(m)}`);
        const d = s.name.charAt(0).toLowerCase() + s.name.slice(1),
          c = new s.I(l),
          u = VSBuffer.wrap(c.toBinary()),
          _ = new CancellationTokenSource(),
          T = () => {
            _.cancel();
          };
        r?.addEventListener("abort", T);
        try {
          const v = await a.$callSharedConnectUnary(m, d, u, o, i, _.token),
            g = SimpleUnaryCrossExtensionHostMessage.fromBinary(v.buffer);
          if (g.isError) {
            const A = JSON.parse(g.connectError);
            throw new ConnectError(A.rawMessage, A.code, A.metadata, A.details, A.cause);
          }
          const h = s.O.fromBinary(g.message),
            S = new Headers();
          if (g.header) for (const A of g.header.headers) S.append(A.key, A.value);
          const y = new Headers();
          if (g.trailer) for (const A of g.trailer.headers) y.append(A.key, A.value);
          return {
            service: t,
            method: s,
            message: h,
            stream: !1,
            header: S,
            trailer: y
          };
        } finally {
          r?.removeEventListener("abort", T), _.dispose(!0);
        }
      },
      async stream(t, s, r, o, i, l, m) {
        const d = generateUuid(),
          c = t.typeName;
        if (!isConnectTransportServiceName(c)) throw new Error(`Service not recognized by the shared Connect transport: ${String(c)}`);
        const u = s.name.charAt(0).toLowerCase() + s.name.slice(1),
          _ = new CancellationTokenSource(),
          T = () => {
            _.cancel(), a.$cancelSharedConnectTransportStreamChunk(d);
          };
        r?.addEventListener("abort", T);
        const v = o ?? AI_CONNECT_TRANSPORT_RPC_TIMEOUT_MS,
          g = new AsyncIterPushable(v);
        n._sharedConnectStreamIdToStreamController.set(d, {
          promiseQueue: g,
          canceller: n._reasonedAbortControllerFactory.create("ext_host_cursor", {
            context: "shared_connect_transport"
          })
        });
        let h = !1;
        const S = () => {
          h || (h = !0, n._sharedConnectStreamIdToStreamController.delete(d), n._sharedConnectStreamCleanup.delete(d), r?.removeEventListener("abort", T), _.dispose(!0));
        };
        n._sharedConnectStreamCleanup.set(d, S), (async () => {
          try {
            for await (const y of l) {
              if (_.token.isCancellationRequested) break;
              const A = new s.I(y),
                C = VSBuffer.wrap(A.toBinary());
              if (!(await a.$pushSharedConnectTransportStreamChunk(C, d, o)).success) throw new Error(`Shared connect stream chunk rejected for unknown stream ${d}`);
            }
            await a.$endSharedConnectTransportStreamChunk(d);
          } catch (y) {
            await a.$endSharedConnectTransportReportError(d, y);
          }
        })();
        try {
          const y = await a.$callSharedConnectStream(d, c, u, o, i, m, _.token),
            A = SimpleUnaryCrossExtensionHostMessage.fromBinary(y.buffer);
          if (A.isError) {
            const U = JSON.parse(A.connectError);
            throw new ConnectError(U.rawMessage, U.code, U.metadata, U.details, U.cause);
          }
          const C = async function* () {
              try {
                for await (const U of g) {
                  if (_.token.isCancellationRequested) continue;
                  yield s.O.fromBinary(U.buffer);
                }
              } finally {
                S();
              }
            },
            M = new Headers();
          if (A.header) for (const U of A.header.headers) M.append(U.key, U.value);
          const b = new Headers();
          if (A.trailer) for (const U of A.trailer.headers) b.append(U.key, U.value);
          return {
            stream: !0,
            service: t,
            method: s,
            message: C(),
            header: M,
            trailer: b
          };
        } catch (y) {
          throw S(), y;
        }
      }
    };
  }
  publicLogCapture(a) {
    this._proxy.$publicLogCapture(a);
  }
  async $processConfigUpdate(a) {
    await this._tracingService.processConfigUpdate(a);
  }
  async $changeConfigVersion(a) {
    this._configVersion = a;
  }
  async $setCommonMetricTags(a) {
    this._commonMetricTags = a;
  }
  getConfigVersion() {
    return this._configVersion;
  }
  getExperimentOverridesForHeader() {
    return this._experimentOverridesForHeader;
  }
  async registerMCPServer(a, n) {
    return this._proxy.$registerMCPServer(a, n);
  }
  async unregisterMCPServer(a, n) {
    return this._proxy.$unregisterMCPServer(a, n);
  }
  async addExtensionPlugin({
    path: a,
    extensionId: n
  }) {
    if (!a || typeof a != "string") throw new Error("Plugin path must be a non-empty string");
    if (!isAbsolute(a)) throw new Error(`Plugin path must be absolute, got: ${a}`);
    await this._proxy.$addExtensionPlugin({
      path: a,
      extensionId: n
    }), this._extensionPluginOwners.add(n);
    let t = this._extensionPluginPaths.get(n);
    t || (t = new Set(), this._extensionPluginPaths.set(n, t)), t.add(a);
  }
  async removeExtensionPlugin({
    path: a,
    extensionId: n
  }) {
    await this._proxy.$removeExtensionPlugin({
      path: a,
      extensionId: n
    });
    const t = this._extensionPluginPaths.get(n);
    t && (t.delete(a), t.size === 0 && (this._extensionPluginPaths.delete(n), this._extensionPluginOwners.delete(n)));
  }
  async cleanupExtensionPlugins(a) {
    if (!this._extensionPluginOwners.has(a)) return;
    const n = this._extensionPluginPaths.get(a);
    if (!n || n.size === 0) {
      this._extensionPluginOwners.delete(a);
      return;
    }
    const t = [...n];
    for (const s of t) try {
      await this._proxy.$removeExtensionPlugin({
        path: s,
        extensionId: a
      });
    } catch {}
    this._extensionPluginPaths.delete(a), this._extensionPluginOwners.delete(a);
  }
  async waitForTeamPrivacyModeFetched() {
    await this._proxy.$waitForTeamPrivacyModeFetched();
  }
  async $mcpListOfferings(a) {
    const n = this._mcpProviders.get(a);
    if (!n) throw new Error(`MCP provider with id '${a}' not found`);
    return n.listOfferings();
  }
  async $mcpCallTool(a, n, t, s) {
    const r = this._mcpProviders.get(a);
    if (!r) throw new Error(`MCP provider with id '${a}' not found`);
    return r.callTool(n, t, s);
  }
  async $mcpTurnEnded(a, n) {
    await this._mcpProviders.get(a)?.onTurnEnded?.(n);
  }
  async checkFeatureGate(a, n) {
    const t = this._featureGateSnapshot.get(a);
    if (t !== void 0) return n?.disableExposureLog !== !0 && !this._featureGateExposureSent.has(a) && (this._featureGateExposureSent.add(a), this._proxy.$checkFeatureGate(a, n).catch(() => {})), t;
    const s = this._featureGateCache.get(a);
    if (s !== void 0) return s;
    const r = this._featureGateInFlight.get(a);
    if (r) return r;
    const o = n?.disableExposureLog === !0,
      i = this._proxy.$checkFeatureGate(a, n).then(l => (!o && this._featureGateInFlight.get(a) === i && this._featureGateCache.set(a, l), l)).finally(() => {
        this._featureGateInFlight.get(a) === i && this._featureGateInFlight.delete(a);
      });
    return o || this._featureGateInFlight.set(a, i), i;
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
  async getDynamicConfigValue(a, n) {
    return await this._proxy.$getDynamicConfigValue(a, n);
  }
  async setAgentPrivateWorkerId(a) {
    await this._proxy.$setAgentPrivateWorkerId(a);
  }
  async getCursorAgentWorkerWorkspaceRoots() {
    return this._proxy.$getCursorAgentWorkerWorkspaceRoots();
  }
  registerPrivateWorkerRestartProvider(a) {
    const n = {
      restarter: a
    };
    return this._privateWorkerRestartRegistration = n, this._proxy.$registerPrivateWorkerRestartProvider(), toDisposable(() => {
      this._privateWorkerRestartRegistration === n && (this._privateWorkerRestartRegistration = void 0, this._proxy.$unregisterPrivateWorkerRestartProvider());
    });
  }
  get _privateWorkerRestarter() {
    const a = this._privateWorkerRestartRegistration;
    if (!a) throw new Error("No private worker restart provider is registered");
    return a.restarter;
  }
  async $restartOfflineWorkers(a) {
    return this._privateWorkerRestarter.restartOfflineWorkers(a);
  }
  async $startWorkerForFolder(a) {
    return this._privateWorkerRestarter.startWorkerForFolder(URI.revive(a));
  }
  async $listRecordedWorkers() {
    return this._privateWorkerRestarter.listRecordedWorkers();
  }
  async getSearchExcludes(a) {
    return this._proxy.$getSearchExcludes(a);
  }
  metricsIncrement(a) {
    this._aggMetricBatcher.add({
      kind: "increment",
      stat: a.stat,
      value: a.value ?? 1,
      ...(a.tags !== void 0 ? {
        tags: a.tags
      } : {})
    });
  }
  captureException(a, n, t) {
    this._proxy.$captureException(transformErrorForSerialization(a), n, t);
  }
  metricsDistribution(a) {
    this._aggMetricBatcher.add({
      kind: "distribution",
      stat: a.stat,
      value: a.value,
      ...(a.tags !== void 0 ? {
        tags: a.tags
      } : {})
    });
  }
  metricsGauge(a) {
    this._aggMetricBatcher.add({
      kind: "gauge",
      stat: a.stat,
      value: a.value,
      ...(a.tags !== void 0 ? {
        tags: a.tags
      } : {})
    });
  }
  logStructuredDebug(a, n, t, s) {
    this._proxy.$logStructuredDebug(a, n, t, s);
  }
  logStructuredInfo(a, n, t, s) {
    this._proxy.$logStructuredInfo(a, n, t, s);
  }
  logStructuredWarn(a, n, t, s) {
    this._proxy.$logStructuredWarn(a, n, t, s);
  }
  logStructuredError(a, n, t, s, r) {
    const o = t ? transformErrorForSerialization(t) : void 0;
    this._proxy.$logStructuredError(a, n, o, s, r);
  }
  async $reloadCursorRules() {
    await (await getValue(this._cursorRulesProvider)).reloadRules();
  }
  registerCursorRulesProvider(a) {
    return this._cursorRulesProvider.set(a), toDisposable(() => {
      this._cursorRulesProvider.clear();
    });
  }
  registerBackgroundShellProvider(a) {
    return this._backgroundShellProvider.set(a), this._proxy.$notifyBackgroundShellProviderRegistered().catch(n => {
      this._logService.warn("[ExtHostCursor] Failed to notify background shell provider registered", n);
    }), toDisposable(() => {
      const n = this._backgroundShellProvider.getState();
      n.state !== "fulfilled" || n.value !== a || (this._backgroundShellProvider.clear(), this._proxy.$notifyBackgroundShellProviderUnregistered().catch(t => {
        this._logService.warn("[ExtHostCursor] Failed to notify background shell provider unregistered", t);
      }));
    });
  }
  async upsertBackgroundShellWork(a) {
    await this._proxy.$upsertBackgroundShellWork(a);
  }
  async clearBackgroundShellWork(a) {
    await this._proxy.$clearBackgroundShellWork(a);
  }
  async enqueueBackgroundTaskCompletion(a) {
    await this._proxy.$enqueueBackgroundTaskCompletion(a);
  }
  async enqueueBackgroundWakeup(a) {
    await this._proxy.$enqueueBackgroundWakeup(a);
  }
  async $listBackgroundShellWork(a) {
    const n = this._backgroundShellProvider.getState();
    return n.state === "fulfilled" ? n.value.listBackgroundShellWork(a) : [];
  }
  async $killBackgroundShell(a) {
    const n = this._backgroundShellProvider.getState();
    return n.state === "fulfilled" ? n.value.killBackgroundShell(a) : !1;
  }
  async $showBackgroundShell(a) {
    const n = this._backgroundShellProvider.getState();
    return n.state === "fulfilled" ? n.value.showBackgroundShell?.(a) ?? !1 : !1;
  }
  registerCanvasServerProvider(a) {
    return this._canvasServerProvider.set(a), this._proxy.$notifyCanvasServerProviderRegistered().catch(n => {
      this._logService.warn("[ExtHostCursor] Failed to notify canvas server provider registered", n);
    }), toDisposable(() => {
      const n = this._canvasServerProvider.getState();
      n.state !== "fulfilled" || n.value !== a || (this._canvasServerProvider.clear(), this._proxy.$notifyCanvasServerProviderUnregistered().catch(t => {
        this._logService.warn("[ExtHostCursor] Failed to notify canvas server provider unregistered", t);
      }));
    });
  }
  async $registerCanvas(a) {
    const n = this._canvasServerProvider.getState();
    if (n.state === "fulfilled") return n.value.registerCanvas(a);
    throw new Error("Canvas server provider is not registered");
  }
  async $getCanvasUrl(a, n) {
    const t = this._canvasServerProvider.getState();
    if (t.state === "fulfilled") return t.value.getCanvasUrl(a, n);
  }
  async $destroyCanvas(a) {
    const n = this._canvasServerProvider.getState();
    n.state === "fulfilled" && (await n.value.destroyCanvas(a));
  }
  async $shareCanvas(a, n, t) {
    const s = this._canvasServerProvider.getState();
    if (s.state === "fulfilled") return s.value.shareCanvas(a, n, t);
    throw new Error("Canvas server provider is not registered");
  }
  async $stageCloudCanvasBundle(a) {
    const n = this._canvasServerProvider.getState();
    if (n.state === "fulfilled") return n.value.stageCloudCanvasBundle(a.buffer);
    throw new Error("Canvas server provider is not registered");
  }
  _serializeSubagentsWithBudget(a) {
    const n = [];
    let t = 0;
    for (const s of a) {
      const r = VSBuffer.wrap(s.toBinary());
      if (t + r.byteLength > Ie._MAX_SUBAGENTS_PAYLOAD_BYTES) {
        const o = a.length - n.length;
        this._logService.warn(`[ExtHostCursor] Subagent payload would exceed ${Ie._MAX_SUBAGENTS_PAYLOAD_BYTES} bytes (${t} bytes used), skipping remaining ${o} subagent(s)`), this.captureException(new Error("Subagent payload exceeded size limit"), {
          totalBytes: String(t),
          totalSubagents: String(a.length),
          skippedSubagents: String(o)
        });
        break;
      }
      t += r.byteLength, n.push(r);
    }
    return n;
  }
  async $getAllSubagents() {
    const a = this._subagentsProvider.getState();
    if (a.state === "fulfilled") {
      const n = await a.value.getAllSubagents(),
        s = (await this.getPushRequestContextEnabled()) ? this._serializeSubagentsWithBudget(n) : n.map(r => VSBuffer.wrap(r.toBinary()));
      return new SerializableObjectWithBuffers(s);
    }
    return new SerializableObjectWithBuffers([]);
  }
  async $reloadSubagents() {
    const a = this._subagentsProvider.getState();
    a.state === "fulfilled" && (await a.value.reload());
  }
  async $reloadAndGetAllSubagents() {
    const a = this._subagentsProvider.getState();
    if (a.state === "fulfilled") {
      const n = await a.value.reloadAndGetAllSubagents();
      return new SerializableObjectWithBuffers(this._serializeSubagentsWithBudget(n));
    }
    return new SerializableObjectWithBuffers([]);
  }
  registerSubagentsProvider(a) {
    return this._subagentsProvider.set(a), this._proxy.$notifySubagentsProviderRegistered().catch(n => {
      this._logService.warn("[ExtHostCursor] Failed to notify subagents provider registered", n);
    }), toDisposable(() => {
      this._subagentsProvider.clear();
    });
  }
  registerPluginsProvider(a) {
    return this._pluginsProvider.set(a), this._proxy.$notifyPluginsProviderRegistered().catch(n => {
      this._logService.warn("[ExtHostCursor] Failed to notify plugins provider registered", n);
    }), this._schedulePushPluginsSnapshot(), toDisposable(() => {
      this._pluginsProvider.clear();
    });
  }
  notifyPluginsChanged() {
    this._proxy.$notifyPluginsChanged().catch(a => {
      this._logService.warn("[ExtHostCursor] Failed to notify plugins changed", a);
    }), this._schedulePushPluginsSnapshot();
  }
  async _getPluginsProvider() {
    return getValue(this._pluginsProvider);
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
    return (await getValue(this._pluginsProvider)).getPluginSetIncomplete();
  }
  async $getPluginLoadFailures() {
    return (await this._getPluginsProvider()).getPluginLoadFailures();
  }
  async $getInstalledGitHubPlugins() {
    return (await this._getPluginsProvider()).getInstalledGitHubPlugins();
  }
  async $addGitHubPlugin(a) {
    return (await this._getPluginsProvider()).addGitHubPlugin(a);
  }
  async $removeGitHubPlugin(a) {
    return (await this._getPluginsProvider()).removeGitHubPlugin(a);
  }
  async $removeLocalPlugin(a) {
    return (await this._getPluginsProvider()).removeLocalPlugin(a);
  }
  async $saveLocalPluginVariables(a, n) {
    return (await this._getPluginsProvider()).saveLocalPluginVariables(a, n);
  }
  async $discoverMarketplacePlugins(a, n, t) {
    return (await this._getPluginsProvider()).discoverMarketplacePlugins(a, n, t);
  }
  async $parseGitHubRepoForPluginsLocally(a, n) {
    return (await this._getPluginsProvider()).parseGitHubRepoForPluginsLocally(a, n);
  }
  async $discoverClaudeMarketplacePayloads(a) {
    return (await this._getPluginsProvider()).discoverClaudeMarketplacePayloads(a);
  }
  async $installProjectPlugin(a) {
    return (await this._getPluginsProvider()).installProjectPlugin(a);
  }
  async $removeProjectPlugin(a) {
    return (await this._getPluginsProvider()).removeProjectPlugin(a);
  }
  async $getEffectiveInstalledPlugins(a) {
    return (await this._getPluginsProvider()).getEffectiveInstalledPlugins(a);
  }
  async $getPluginsSnapshot(a) {
    return (await this._getPluginsProvider()).getPluginsSnapshot(a);
  }
  async $getPluginComponentFiles() {
    return (await this._getPluginsProvider()).getPluginComponentFiles();
  }
  async $getPrimitiveAuthorship(a) {
    return (await this._getPluginsProvider()).getPrimitiveAuthorship(a);
  }
  async $requestPluginsRefresh() {
    await (await this._getPluginsProvider()).requestRefresh();
  }
  async $addExtensionPlugin(a) {
    return (await this._getPluginsProvider()).addExtensionPlugin(a);
  }
  async $removeExtensionPlugin(a) {
    return (await this._getPluginsProvider()).removeExtensionPlugin(a);
  }
  _schedulePushPluginsSnapshot() {
    if (this._pluginsSnapshotPushInFlight) {
      this._pluginsSnapshotPushQueued = !0;
      return;
    }
    this._pluginsSnapshotPushInFlight = (async () => {
      do {
        this._pluginsSnapshotPushQueued = !1;
        const a = this._pluginsProvider.getState();
        if (a.state === "fulfilled") try {
          const n = await a.value.getPluginsSnapshot(!0);
          await this._proxy.$updatePluginsSnapshot(n);
        } catch (n) {
          this._logService.warn("[ExtHostCursor] Failed to push plugins snapshot", n);
        }
      } while (this._pluginsSnapshotPushQueued);
    })().finally(() => {
      this._pluginsSnapshotPushInFlight = void 0;
    });
  }