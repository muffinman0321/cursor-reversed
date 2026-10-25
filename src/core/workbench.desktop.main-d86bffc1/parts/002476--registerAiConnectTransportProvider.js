async $registerAiConnectTransportProvider() {
    const e = this._proxy,
      t = async (o, a, c, l, u, h) => {
        const p = new a.I(h),
          g = Ai.wrap(p.toBinary()),
          f = o.typeName;
        if (!iHp(f)) throw new Error(`Service not recognized by the Connect transport: ${f}`);
        if (this._store.isDisposed) throw new Ml();
        const v = new So(),
          b = () => {
            v.cancel();
          };
        c?.addEventListener("abort", b);
        try {
          const y = fHp(a.name),
            w = await e.$callAiConnectTransportProviderUnary(f, y, g, l, u, v.token),
            E = Tvt.fromBinary(w.buffer);
          if (E.isError) {
            const L = JSON.parse(E.connectError);
            if (this.isProbablyAConnectError(L)) {
              const O = new Wo(L.rawMessage, L.code, L.metadata, L.details, L.cause);
              this.restoreUInt8ArrayNess(O);
              const F = this.extractRequestIdFromHeaders(u),
                H = this.extractDebugFromDetails(L.details);
              throw this.logConnectTransportError("Connect error in unary AI connect", O, {
                service: o.typeName,
                method: a.name,
                requestId: F ?? "not-found",
                code: L.code,
                errorName: L.name,
                errorMessage: L.message,
                errorDetailsCount: Array.isArray(L.details) ? L.details.length : void 0,
                errorDetailsDebug: H,
                causeCode: L.cause?.code,
                causeSyscall: L.cause?.syscall,
                causeErrno: L.cause?.errno,
                timeoutMs: String(l ?? "undefined")
              }), O;
            }
            throw new Error("Error in the connect call." + E.connectError);
          }
          const x = E.message,
            A = E.header,
            M = E.trailer,
            D = a.O.fromBinary(x);
          return {
            service: o,
            method: a,
            message: D,
            stream: !1,
            header: Obr(A),
            trailer: Obr(M)
          };
        } finally {
          c?.removeEventListener("abort", b), v.dispose(!0);
        }
      },
      n = (o, a) => {
        const c = new Headers(a);
        c.set(a_n, Gyi(o));
        const l = this.experimentService.getOverridesForHeader();
        return l !== void 0 && c.set("X-Dev-Experiment-Overrides", l), Object.fromEntries(c);
      },
      i = t,
      r = this.$streamAiConnect.bind(this),
      s = (o, a) => o.typeName === Y_r.typeName ? oee : GT(`${o.typeName}.${a.name}`);
    this._connectTransportGeneration = this.aiConnectRequestService.registerConnectTransportProvider({
      unary: async (o, a, c, l, u, h, p) => Vfe(s(o, a), g => {
        const f = n(g, u);
        return i(o, a, c, l, f, h, p);
      }),
      stream: (o, a, c, l, u, h, p) => Vfe(s(o, a), g => {
        const f = n(g, u);
        return r(o, a, c, l, f, h, p);
      })
    });
  }
  async $signalAuthReady(e) {
    this.aiConnectRequestService.signalAuthReady(e), this.structuredLogService.info("auth", "Auth ready signal received from extension host", {
      subkey: "auth_ready_signal_received",
      hasToken: String(e)
    });
  }
  async $callSharedConnectUnary(e, t, n, i, r, s) {
    const o = await this.aiConnectRequestService.transport(),
      a = rHp(e),
      c = a.methods[t];
    if (!c) throw new Error(`Unknown method ${t} on service ${e}`);
    const l = c.I.fromBinary(n.buffer),
      u = new AbortController(),
      h = s.onCancellationRequested(() => u.abort());
    try {
      const p = await o.unary(a, c, u.signal, i, r, l),
        g = new Tvt({
          message: p.message.toBinary(),
          header: {
            headers: [...p.header.entries()].map(([f, v]) => ({
              key: f,
              value: v
            }))
          },
          trailer: {
            headers: [...p.trailer.entries()].map(([f, v]) => ({
              key: f,
              value: v
            }))
          }
        });
      return Ai.wrap(g.toBinary());
    } catch (p) {
      if (p instanceof Wo) {
        const g = new Tvt({
          isError: !0,
          connectError: H9p(p)
        });
        return Ai.wrap(g.toBinary());
      }
      throw p;
    } finally {
      h.dispose();
    }
  }
  async $callSharedConnectStream(e, t, n, i, r, s, o) {
    const a = rHp(t),
      c = a.methods[n];
    if (!c) throw new Error(`Unknown method ${n} on service ${t}`);
    const l = i ?? Vns,
      u = new ATe(l);
    this._sharedConnectStreamIdToAsyncReturnQueue.set(e, u);
    const h = new AbortController();
    this._sharedConnectStreamIdToAbortController.set(e, h);
    const p = o.onCancellationRequested(() => {
      h.abort(), u.end();
    });
    let g = !1;
    const f = async function* () {
      for await (const v of u) {
        if (h.signal.aborted) break;
        yield c.I.fromBinary(v.buffer);
      }
    };
    try {
      const b = await (await this.aiConnectRequestService.transport()).stream(a, c, h.signal, i, r, f(), s);
      g = !0, Promise.resolve().then(async () => {
        for await (const w of b.message) this._proxy.$notifyPushSharedConnectTransportStreamChunk(Ai.wrap(w.toBinary()), e, i);
        await this._proxy.$endSharedConnectTransportStreamChunk(e);
      }).catch(w => this._proxy.$endSharedConnectTransportReportError(e, w)).finally(() => {
        u.end(), h.abort(), this._sharedConnectStreamIdToAsyncReturnQueue.delete(e), this._sharedConnectStreamIdToAbortController.delete(e), p.dispose();
      });
      const y = new Tvt({
        message: new Uint8Array(0),
        header: {
          headers: [...b.header.entries()].map(([w, E]) => ({
            key: w,
            value: E
          }))
        },
        trailer: {
          headers: [...b.trailer.entries()].map(([w, E]) => ({
            key: w,
            value: E
          }))
        },
        isError: !1
      });
      return Ai.wrap(y.toBinary());
    } catch (v) {
      const b = new Tvt({
        message: new Uint8Array(0),
        isError: !0,
        connectError: H9p(v)
      });
      return Ai.wrap(b.toBinary());
    } finally {
      g || (u.end(), h.abort(), this._sharedConnectStreamIdToAsyncReturnQueue.delete(e), this._sharedConnectStreamIdToAbortController.delete(e), p.dispose());
    }
  }
  async $registerDiffingProvider() {
    const e = (t, n) => this._proxy.$getDiffingProviderWordDiff(t, n);
    this.diffingService.registerDiffingProvider({
      wordDiff: e
    });
  }
  async $unregisterDiffingProvider() {
    this.diffingService.unregisterDiffingProvider();
  }
  async $registerGrepProvider() {
    this.repositoryService.registerGrepProvider({
      queryContent: (e, t, n) => this._proxy.$getGrepProviderQueryContent(e, t, n),
      warmup: e => this._proxy.$getGrepProviderWarmup(e),
      getTrackedState: e => this._proxy.$getGrepProviderGetTrackedState(e)
    }), this.trackedStateSnapshotService.notifyGrepProviderChanged(!0);
  }
  async $unregisterGrepProvider() {
    this.repositoryService.unregisterGrepProvider(), this.trackedStateSnapshotService.notifyGrepProviderChanged(!1);
  }
  async $queryRegisteredGrepProviderContent(e, t, n) {
    const i = this.repositoryService.grepProvider;
    if (i === void 0) return null;
    try {
      return await i.queryContent(e, t, n);
    } catch {
      return null;
    }
  }
  async $getRegisteredGrepProviderTrackedState(e) {
    const t = this.repositoryService.grepProvider;
    if (t === void 0) return null;
    try {
      return await t.getTrackedState(e);
    } catch {
      return null;
    }
  }
  async $warmupRegisteredGrepProvider(e) {
    const t = this.repositoryService.grepProvider;
    if (t === void 0) return !1;
    try {
      return t.warmup(e);
    } catch {
      return !1;
    }
  }
  async $updateTrackedStateSnapshot(e) {
    this.trackedStateSnapshotService.updateTrackedStateSnapshot(e);
  }
  async $resetTrackedStateSnapshot() {
    this.trackedStateSnapshotService.resetTrackedStateSnapshot();
  }
  _ensureCursorRulesProviderRegistered() {
    this._cursorRulesProviderRegistered || (this._cursorRulesProviderRegistered = !0, this._register(this.cursorRulesService.registerCursorRulesProvider({
      reloadRules: () => this._proxy.$reloadCursorRules()
    })));
  }
  async $updateCursorRules(e) {
    this._ensureCursorRulesProviderRegistered(), this._cursorRulesBatchAccumulator = void 0, await this.cursorRulesService.updateRules(e), this._logFirstRequestContextCacheWarm("rules", {
      ruleCount: e.length
    });
  }
  async $updateCursorRulesBatch(e) {
    if (this.logService.info(`[MainThreadCursor] Received Cursor rules batch ${e.batchIndex + 1}/${e.batchCount}`), this._ensureCursorRulesProviderRegistered(), e.batchCount <= 0 || e.batchIndex < 0 || e.batchIndex >= e.batchCount) {
      this.logService.warn(`[MainThreadCursor] Dropping invalid cursor rules batch ${e.batchIndex + 1}/${e.batchCount}`), this._cursorRulesBatchAccumulator = void 0;
      return;
    }
    e.batchIndex === 0 && (this._cursorRulesBatchAccumulator = {
      batchId: e.batchId,
      batchCount: e.batchCount,
      totalRuleCount: e.totalRuleCount,
      nextBatchIndex: 0,
      rules: []
    });
    const t = this._cursorRulesBatchAccumulator;
    if (t === void 0 || t.batchId !== e.batchId) return;
    if (e.batchCount !== t.batchCount || e.totalRuleCount !== t.totalRuleCount || e.batchIndex !== t.nextBatchIndex) {
      this.logService.warn(`[MainThreadCursor] Dropping out-of-order cursor rules batch ${e.batchIndex + 1}/${e.batchCount}`), this._cursorRulesBatchAccumulator = void 0;
      return;
    }
    if (t.rules.push(...e.rules), t.nextBatchIndex++, t.nextBatchIndex !== t.batchCount) return;
    const n = t.rules;
    if (this._cursorRulesBatchAccumulator = void 0, n.length !== t.totalRuleCount) {
      this.logService.warn(`[MainThreadCursor] Dropping incomplete cursor rules batch: expected ${t.totalRuleCount}, got ${n.length}`);
      return;
    }
    await this.cursorRulesService.updateRules(n), this._logFirstRequestContextCacheWarm("rules", {
      ruleCount: n.length
    });
  }
  async $updateAgentSkills(e, t) {
    this._agentSkillsBatchAccumulator = void 0, await this.agentSkillsService.updateAgentSkills(e, t), this._logFirstRequestContextCacheWarm("agentSkills", {
      agentSkillCount: e.length
    });
  }
  async $updateAgentSkillsBatch(e) {
    if (this.logService.info(`[MainThreadCursor] Received agent skills batch ${e.batchIndex + 1}/${e.batchCount}`), e.batchCount <= 0 || e.batchIndex < 0 || e.batchIndex >= e.batchCount) {
      this.logService.warn(`[MainThreadCursor] Dropping invalid agent skills batch ${e.batchIndex + 1}/${e.batchCount}`), this._agentSkillsBatchAccumulator = void 0;
      return;
    }
    e.batchIndex === 0 && (this._agentSkillsBatchAccumulator = {
      batchId: e.batchId,
      batchCount: e.batchCount,
      totalSkillCount: e.totalSkillCount,
      nextBatchIndex: 0,
      skills: [],
      fullSkills: e.fullSkills !== void 0 ? [] : void 0
    });
    const t = this._agentSkillsBatchAccumulator;
    if (t === void 0 || t.batchId !== e.batchId) return;
    if (e.batchCount !== t.batchCount || e.totalSkillCount !== t.totalSkillCount || e.batchIndex !== t.nextBatchIndex || e.fullSkills !== void 0 != (t.fullSkills !== void 0)) {
      this.logService.warn(`[MainThreadCursor] Dropping out-of-order agent skills batch ${e.batchIndex + 1}/${e.batchCount}`), this._agentSkillsBatchAccumulator = void 0;
      return;
    }
    if (t.skills.push(...e.skills), t.fullSkills?.push(...(e.fullSkills ?? [])), t.nextBatchIndex++, t.nextBatchIndex !== t.batchCount) return;
    const n = t.skills,
      i = t.fullSkills;
    if (this._agentSkillsBatchAccumulator = void 0, n.length !== t.totalSkillCount || i !== void 0 && i.length !== t.totalSkillCount) {
      this.logService.warn(`[MainThreadCursor] Dropping incomplete agent skills batch: expected ${t.totalSkillCount}, got ${n.length}`);
      return;
    }
    await this.agentSkillsService.updateAgentSkills(n, i), this._logFirstRequestContextCacheWarm("agentSkills", {
      agentSkillCount: n.length
    });
  }
  async $notifyBackgroundShellProviderRegistered() {
    this._backgroundShellProviderRegistered || (this._backgroundShellProviderRegistered = !0, this._backgroundShellProviderGeneration++, this._backgroundShellKillerDisposable.value = this.backgroundWorkService.registerShellKiller(n => this._proxy.$killBackgroundShell(n)), this._backgroundShellOpenerDisposable.value = this.backgroundWorkService.registerShellOpener(n => this._proxy.$showBackgroundShell(n)));
    const e = this._backgroundShellProviderGeneration,
      t = await this._proxy.$listBackgroundShellWork();
    !this._backgroundShellProviderRegistered || this._backgroundShellProviderGeneration !== e || this.backgroundWorkService.replaceShellWorkSnapshot(t);
  }
  async $notifyBackgroundShellProviderUnregistered() {
    this._backgroundShellProviderRegistered && (this._backgroundShellProviderRegistered = !1, this._backgroundShellProviderGeneration++, this._backgroundShellKillerDisposable.clear(), this._backgroundShellOpenerDisposable.clear(), this.backgroundWorkService.replaceShellWorkSnapshot([]));
  }
  async $upsertBackgroundShellWork(e) {
    this.backgroundWorkService.upsertShellWork(e);
  }
  async $clearBackgroundShellWork(e) {
    const t = this.backgroundWorkService.backgroundWorkItems.value.find(n => n.kind === "shell" && n.id === e);
    t && this.backgroundWorkService.isHostSessionMirrorActive(t.composerId) || this.backgroundWorkService.clearShellWork(e);
  }
  async $enqueueBackgroundTaskCompletion(e) {
    this.backgroundWorkService.enqueueCompletion(e);
  }
  async $enqueueBackgroundWakeup(e) {
    this.backgroundWorkService.enqueue(e);
  }
  _unregisterCanvasServerProvider() {
    this._canvasServerProviderRegistered && (this._canvasServerProviderRegistered = !1, this._canvasServerProviderDisposable.clear());
  }
  async $notifyCanvasServerProviderRegistered() {
    if (!this._canvasServerProviderRegistered) {
      this._canvasServerProviderRegistered = !0;
      const e = this._proxy;
      this._canvasServerProviderDisposable.value = this.canvasService.registerCanvasServerProvider({
        registerCanvas: t => e.$registerCanvas(t),
        getCanvasUrl: (t, n) => e.$getCanvasUrl(t, n),
        destroyCanvas: t => e.$destroyCanvas(t),
        shareCanvas: (t, n, i) => e.$shareCanvas(t, n, i),
        stageCloudCanvasBundle: t => e.$stageCloudCanvasBundle(Ai.wrap(t))
      });
    }
  }
  async $notifyCanvasServerProviderUnregistered() {
    this._unregisterCanvasServerProvider();
  }
  async $notifySubagentsProviderRegistered() {
    this._subagentsProviderRegistered || (this._subagentsProviderRegistered = !0, this._register(this.subagentsService.registerSubagentsProvider({
      getAllSubagents: async () => (await this._proxy.$getAllSubagents()).value.map(n => fHt.fromBinary(n.buffer)),
      reload: async () => {
        await this._proxy.$reloadSubagents();
      },
      reloadAndGetAllSubagents: async () => (await this._proxy.$reloadAndGetAllSubagents()).value.map(n => fHt.fromBinary(n.buffer))
    }))), this.subagentsService.notifyProviderReady();
  }
  async $notifyPluginsProviderRegistered() {
    this._pluginsProviderRegistered || (this._pluginsProviderRegistered = !0, this._register(this.pluginsProviderService.registerPluginsProvider({
      getPluginMcpServers: () => this._proxy.$getPluginMcpServers(),
      getPluginHooks: () => this._proxy.$getPluginHooks(),
      getPluginCommands: () => this._proxy.$getPluginCommands(),
      getLoadedPluginsSummary: () => this._proxy.$getLoadedPluginsSummary(),
      getPluginLoadFailures: () => this._proxy.$getPluginLoadFailures(),
      getPluginSetIncomplete: () => this._proxy.$getPluginSetIncomplete(),
      getInstalledGitHubPlugins: () => this._proxy.$getInstalledGitHubPlugins(),
      addGitHubPlugin: e => this._proxy.$addGitHubPlugin(e),
      removeGitHubPlugin: e => this._proxy.$removeGitHubPlugin(e),
      removeLocalPlugin: e => this._proxy.$removeLocalPlugin(e),
      saveLocalPluginVariables: (e, t) => this._proxy.$saveLocalPluginVariables(e, t),
      discoverMarketplacePlugins: (e, t, n) => this._proxy.$discoverMarketplacePlugins(e, t, n),
      parseGitHubRepoForPluginsLocally: (e, t) => this._proxy.$parseGitHubRepoForPluginsLocally(e, t),
      discoverClaudeMarketplacePayloads: e => this._proxy.$discoverClaudeMarketplacePayloads(e),
      installProjectPlugin: e => this._proxy.$installProjectPlugin(e),
      removeProjectPlugin: e => this._proxy.$removeProjectPlugin(e),
      getEffectiveInstalledPlugins: e => this._proxy.$getEffectiveInstalledPlugins(e),
      getPluginsSnapshot: e => this._proxy.$getPluginsSnapshot(e),
      getPluginComponentFiles: () => this._proxy.$getPluginComponentFiles(),
      getPrimitiveAuthorship: e => this._proxy.$getPrimitiveAuthorship(e),
      requestRefresh: () => this._proxy.$requestPluginsRefresh(),
      addExtensionPlugin: e => this._proxy.$addExtensionPlugin(e),
      removeExtensionPlugin: e => this._proxy.$removeExtensionPlugin(e)
    }))), this.pluginsProviderService.notifyProviderReady();
  }
  async $notifyPluginsChanged() {
    this.backendEffectiveUserPluginsService.invalidateCache(), this.pluginsProviderService.notifyPluginsChanged();
  }
  async $updatePluginsSnapshot(e) {
    this.pluginsProviderService.applyPluginsSnapshot(e, void 0, {
      consistency: "replica",
      origin: "push"
    });
  }
  async $registerEverythingProvider(e) {
    const t = e.filter(i => !0),
      n = (i, r, s) => {
        s?.throwIfAborted();
        const o = new So();
        let a;
        if (s) if (s.aborted) o.cancel();else {
          const c = () => o.cancel();
          s.addEventListener("abort", c), a = () => s.removeEventListener("abort", c);
        }
        return this._proxy.$getEverythingProviderRunCommand(i, r, o.token).finally(() => {
          a?.(), o.dispose();
        });
      };
    this.everythingProviderService.registerEverythingProvider(this._everythingProviderId, {
      supportedCommands: t,
      runCommand: n
    }, t);
  }
  async $unregisterEverythingProvider(e) {
    const t = e.filter(n => !0);
    this.everythingProviderService.unregisterEverythingProvider(this._everythingProviderId, t);
  }
  async $registerEverythingProviderAllLocal() {
    const e = (t, n) => this._proxy.$getEverythingAllLocalProviderRunCommand(t, n);
    this.everythingProviderService.registerEverythingProviderAllLocal({
      runCommand: e
    });
  }
  async $unregisterEverythingProviderAllLocal() {
    this.everythingProviderService.unregisterEverythingProviderAllLocal();
  }
  async $registerAgentExecProvider() {
    const e = this.agentExecProviderService.registerHandler({
      remoteAuthority: this._rpcProtocol.remoteAuthority,
      spawn: (t, n) => this._proxy.$spawnAgentExec(t, n),
      invalidateTeamSettingsCache: () => {
        this._proxy.$invalidateTeamSettingsCache();
      },
      runLocalAgent: async (t, n, i, r) => {
        const s = zn();
        this._agentExecLocalRunCallbacks.set(s, n);
        const o = t.agentExecOptions.composerId,
          a = o !== void 0 ? this._composerExecSessions.resolve(o) : void 0,
          c = new So(),
          l = () => {
            this.logService.info("[MainThreadCursor] runLocalAgent aborted -> cancelling ext-host run", {
              runId: s
            }), c.cancel();
          };
        r?.aborted ? c.cancel() : r?.addEventListener("abort", l, {
          once: !0
        });
        try {
          await this._proxy.$startLocalAgentRun(s, new xne({
            ...t,
            sessionId: a
          }), !1, c.token);
        } catch (u) {
          throw this._toLocalAgentRunError(u, r);
        } finally {
          r?.removeEventListener("abort", l), c.dispose(), this._agentExecLocalRunCallbacks.delete(s);
        }
      },
      runLocalInference: t => this._proxy.$runLocalInference(t),
      fetchLocalProviderModels: t => this._proxy.$fetchLocalProviderModels(t),
      createSession: (t, n, i, r, s, o) => {
        const a = zn();
        this._agentExecHandlers.set(a, {
          approvalHandler: t,
          elicitationHandler: n,
          fileChangeHandler: i,
          getPermissions: s
        }), r.composerId !== void 0 && this._composerExecSessions.add(r.composerId, a);
        const c = o(p => {
          this._proxy.$notifyAgentExecPermissionsChanged(a, p);
        });
        this._agentExecPermissionListeners.set(a, c);
        const l = Date.now(),
          u = this._proxy.$initializeAgentExecSession(a, r);
        let h = !1;
        return u.finally(() => {
          h = !0;
        }), {
          createStream: (p, g, f) => {
            const v = zn();
            let b;
            const y = new ith(void 0, {
              queueHighWatermarkBytes: 1024,
              queueLowWatermarkBytes: 64,
              pollMs: 5,
              shouldContinueWaiting: () => {
                const O = this._agentExecStreamControllers.get(v);
                return !!O && O === b && !O.cancelled && !this._isDisposed;
              }
            }, {
              maxQueueSize: qns,
              onOverflow: (O, F) => new Error(`Agent-exec provider stream ${v} buffered ${O} unread chunks (max ${F}); failing the stream to prevent renderer memory exhaustion.`)
            });
            b = {
              q: y,
              cancelled: !1
            }, this._agentExecStreamControllers.set(v, b);
            const w = this.composerStorageService.shouldUseZeroAgentExecStreamStartTimeout.get() ? 0 : lIy,
              E = () => {
                const O = this._agentExecStreamControllers.get(v);
                O && (O.cancelled = !0), this._proxy.$cancelAgentExecProviderStream(v);
              };
            f?.addEventListener("abort", E, {
              once: !0
            });
            const x = this._agentExecStreamControllers,
              A = this._proxy,
              M = this.structuredLogService,
              D = this._rpcProtocol,
              L = () => this._getRemoteConnectionSnapshot();
            return (async function* () {
              try {
                let O = !1,
                  F = !1;
                const H = () => {
                    const G = x.get(v);
                    G && (G.cancelled = !0);
                  },
                  B = (G, j, q, z) => {
                    let Y, Z, X;
                    switch (G) {
                      case "timeout":
                        Y = k(2733, null), Z = k(2734, null), X = uo.EXTENSION_HOST_TIMEOUT;
                        break;
                      case "session_init_failed":
                        Y = k(2735, null), Z = k(2736, null), X = uo.CUSTOM;
                        break;
                      case "session_not_found":
                        Y = k(2737, null), Z = k(2738, null), X = uo.CUSTOM;
                        break;
                      case "stream_start_failed":
                        Y = k(2739, null), Z = k(2740, null), X = uo.CUSTOM;
                        break;
                      default:
                        {
                          const te = G;
                          throw new Error(`Unexpected error kind: ${te}`);
                        }
                    }
                    const K = new Mb({
                        error: X,
                        details: {
                          title: Y,
                          detail: Z,
                          isRetryable: !1,
                          shouldShowImmediateError: !0,
                          buttons: [{
                            label: k(2741, null),
                            action: {
                              case: "reloadWindow",
                              value: new Own()
                            }
                          }]
                        }
                      }),
                      Q = new Wo(Y, j, void 0, [K]);
                    return M.error("transport", q, Q, {
                      sessionId: a,
                      streamId: v,
                      conversationId: p.conversationId,
                      requestId: p.requestId,
                      modelName: p.modelName,
                      ...z
                    }), Q;
                  };
                await Promise.race([new Promise((G, j) => setTimeout(() => {
                  if (O) return;
                  F = !0, H(), A.$cancelAgentExecProviderStream(v);
                  let q, z;
                  try {
                    q = D.getDiagnostics();
                  } catch (K) {
                    z = K instanceof Error ? `${K.name}: ${K.message}` : String(K);
                  }
                  const Y = Date.now() - l,
                    Z = L(),
                    X = q?.rpcChannelHistory;
                  try {
                    const K = [];
                    X && K.push({
                      filename: "rpc-channel-history.json",
                      data: new TextEncoder().encode(JSON.stringify(X, null, 2)),
                      contentType: "application/json"
                    }), f5(Q => {
                      Q.setLevel("error"), Q.setFingerprint(["agent-exec-stream-start-timeout"]), Q.setTag("error_type", "agent-exec-stream-start-timeout"), Q.setTag("request_id", p.requestId), Q.setTag("timeout_ms", w), Q.setTag("session_init.settled", h), Q.setTag("session_init.elapsed_ms", Y), Q.setTag("remote_connection.is_remote", Z.isRemote), Q.setTag("remote_connection.remote_name", Z.remoteName ?? "unknown"), Q.setTag("remote_connection.has_connection", Z.hasConnection), Q.setTag("remote_connection.last_event_type", Z.lastEventType ?? "none"), Q.setTag("remote_connection.last_event_age_ms", Z.lastEventAgeMs), Q.setTag("remote_connection.millis_since_last_incoming_data", Z.millisSinceLastIncomingData), Q.setTag("remote_connection.reconnect_attempt", Z.reconnectAttempt), Q.setTag("remote_connection.reconnect_wait_seconds", Z.reconnectWaitSeconds), Q.setTag("remote_connection.permanent_failure_handled", Z.permanentFailureHandled), z !== void 0 && Q.setTag("ext_host_rpc.diagnostics_error", z), q && (Q.setTag("ext_host_rpc.responsive_state", q.responsiveState), Q.setTag("ext_host_rpc.pending_rpc_replies_count", q.pendingRPCRepliesCount), Q.setTag("ext_host_rpc.unacknowledged_count", q.unacknowledgedCount), Q.setTag("ext_host_rpc.ms_until_unresponsive", q.msUntilUnresponsive), Q.setTag("ext_host_rpc.distinct_pending_method_count", q.distinctPendingMethodCount), Q.setTag("ext_host_rpc.oldest_pending_method_age_ms", q.oldestPendingMethodAgeMs), Q.setTag("ext_host_rpc.oldest_pending_method_name", q.oldestPendingMethodName)), u2(new Error("Agent exec stream start timeout"), {
                        attachments: K
                      });
                    });
                  } catch {}
                  j(B("timeout", ps.DeadlineExceeded, "Agent exec stream start timeout", {
                    timeoutMs: w,
                    metadata: {
                      sessionInitSettled: h,
                      sessionInitElapsedMs: Y,
                      remoteConnectionSnapshot: Z
                    }
                  }));
                }, w)), u.catch(G => {
                  throw B("session_init_failed", ps.FailedPrecondition, "Agent exec session initialization failed", {
                    originalError: G?.message ?? String(G)
                  });
                }).then(() => {
                  if (F || f?.aborted) {
                    if (H(), f?.aborted && !F) throw new Wo("Agent exec stream start cancelled", ps.Canceled);
                    return;
                  }
                  return A.$startAgentExecProviderStream(a, v, g, p).catch(G => {
                    const j = G?.message ?? String(G),
                      q = G?.code;
                    if (q === h5b) throw new Wo("Agent exec stream start cancelled before start", ps.Canceled);
                    const z = q === d5b;
                    throw B(z ? "session_not_found" : "stream_start_failed", ps.FailedPrecondition, z ? "Agent exec session not found" : "Agent exec stream start failed", {
                      originalError: j
                    });
                  });
                }).finally(() => {
                  O = !0;
                })]);
                for await (const G of y) yield G;
              } finally {
                f?.removeEventListener("abort", E), x.delete(v);
              }
            })();
          },
          dispose: () => {
            this._agentExecHandlers.delete(a), this._agentExecPermissionListeners.deleteAndDispose(a), r.composerId !== void 0 && this._composerExecSessions.remove(r.composerId, a), this._proxy.$disposeAgentExecSession(a);
          }
        };
      }
    });
    this._agentExecProviderHandleDisposable.value = e;
  }
  async $registerLocalAgentRuntimeProvider() {
    if (this._localAgentRuntimeProviderRegistered) return;
    this._localAgentRuntimeProviderRegistered = !0;
    const e = this.agentExecProviderService.registerLocalAgentRuntimeHandler({
      remoteAuthority: null,
      spawn: () => Promise.reject(new Error("Local runtime provider cannot spawn directly")),
      createSession: () => {
        throw new Error("Local runtime provider does not create workspace exec sessions");
      },
      runLocalAgent: async (t, n, i, r) => {
        if (i === void 0) throw new Error("Dedicated local agent runtime requires renderer resources");
        const s = zn();
        this._dedicatedLocalRunCallbacks.set(s, n), this._dedicatedLocalRunMetadata.set(s, {
          conversationId: t.runOptions.conversationId,
          composerId: t.runOptions.conversationGroupId ?? t.runOptions.conversationId,
          requestId: t.runOptions.generationUUID ?? s,
          modelName: ""
        }), this._localAgentControlledExecManagers.set(s, oXi.fromResources(i));
        const o = new So(),
          a = () => o.cancel();
        r?.aborted ? o.cancel() : r?.addEventListener("abort", a, {
          once: !0
        });
        try {
          await this._proxy.$startLocalAgentRun(s, new xne(t), !0, o.token);
        } catch (c) {
          throw this._toLocalAgentRunError(c, r);
        } finally {
          r?.removeEventListener("abort", a), o.dispose(), this._localAgentControlledExecManagers.delete(s), this._dedicatedLocalRunCallbacks.delete(s), this._dedicatedLocalRunMetadata.delete(s);
        }
      }
    });
    this._localAgentRuntimeHandlerDisposable.value = e;
  }
  async $unregisterLocalAgentRuntimeProvider() {
    this._localAgentRuntimeProviderRegistered = !1, this._localAgentRuntimeHandlerDisposable.clear(), this._dedicatedLocalRunCallbacks.clear(), this._dedicatedLocalRunMetadata.clear();
  }
  async $unregisterAgentExecProvider() {
    this._agentExecProviderHandleDisposable.clear(), this._agentExecLocalRunCallbacks.clear();
  }
  _getLocalRunCallbacks(e) {
    return this._dedicatedLocalRunCallbacks.get(e) ?? this._agentExecLocalRunCallbacks.get(e);
  }
  _toLocalAgentRunError(e, t) {
    return SD_(e, {
      signalAborted: t?.aborted === !0,
      hostDisposed: this._isDisposed,
      windowShuttingDown: this._windowShutdownWatcher.isShuttingDown
    });
  }
  async $localAgentSendInteractionUpdate(e, t) {
    const n = this._getLocalRunCallbacks(e);
    if (n === void 0) throw new Error(`Local agent run ${e} not found`);
    await n.sendInteractionUpdate(t);
  }
  async $localAgentQueryInteraction(e, t) {
    const n = this._getLocalRunCallbacks(e);
    if (n === void 0) throw new Error(`Local agent run ${e} not found`);
    return n.queryInteraction(t);
  }
  async $localAgentHandleCheckpoint(e, t) {
    const n = this._getLocalRunCallbacks(e);
    if (n === void 0) throw new Error(`Local agent run ${e} not found`);
    await n.handleCheckpoint(t);
  }
  async $localAgentGetBlob(e, t) {
    const n = this._getLocalRunCallbacks(e);
    if (n === void 0) throw new Error(`Local agent run ${e} not found`);
    return n.getBlob(t);
  }
  async $localAgentSetBlob(e, t, n, i) {
    const r = this._getLocalRunCallbacks(e);
    if (r === void 0) throw new Error(`Local agent run ${e} not found`);
    await r.setBlob(t, n, i);
  }
  async $localAgentUploadPromptQualitySnapshot(e, t, n) {
    const i = this._getLocalRunCallbacks(e);
    if (i === void 0) throw new Error(`Local agent run ${e} not found`);
    await i.uploadPromptQualitySnapshot(t, n);
  }
  async $localAgentReportGatewayRequest(e, t) {
    await this._getLocalRunCallbacks(e)?.reportGatewayRequest(t);
  }
  async $executeRendererSubagent(e, t, n) {
    this.logService.info("[MainThreadCursor] $executeRendererSubagent invoked", {
      parentRunId: e
    });
    try {
      const i = await this.agentExecProviderService.executeLocalSubagent(t.buffer, n);
      return Ai.wrap(i);
    } catch (i) {
      throw this.logService.error("[MainThreadCursor] $executeRendererSubagent failed", {
        parentRunId: e,
        errorType: i instanceof Error ? i.name : "unknown"
      }), i;
    }
  }
  async $forceBackgroundRendererSubagent(e, t) {
    this.logService.info("[MainThreadCursor] $forceBackgroundRendererSubagent invoked", {
      parentRunId: e
    });
    try {
      const n = await this.agentExecProviderService.executeLocalForceBackgroundSubagent(t.buffer);
      return Ai.wrap(n);
    } catch (n) {
      throw this.logService.error("[MainThreadCursor] $forceBackgroundRendererSubagent failed", {
        parentRunId: e,
        errorType: n instanceof Error ? n.name : "unknown"
      }), n;
    }
  }
  async $awaitRendererSubagent(e, t, n) {
    this.logService.info("[MainThreadCursor] $awaitRendererSubagent invoked", {
      parentRunId: e
    });
    try {
      const i = await this.agentExecProviderService.executeLocalSubagentAwait(t.buffer, n);
      return Ai.wrap(i);
    } catch (i) {
      throw this.logService.error("[MainThreadCursor] $awaitRendererSubagent failed", {
        parentRunId: e,
        errorType: i instanceof Error ? i.name : "unknown"
      }), i;
    }
  }
  async $runLocalInference(e) {
    return this._proxy.$runLocalInference(e);
  }
  async $fetchLocalProviderModels(e) {
    return this._proxy.$fetchLocalProviderModels(e);
  }
  async $registerConnectionTokenProvider() {
    const e = this.connectionTokenProviderService.registerHandler({
      getOrCreateConnectionToken: (t, n) => this._proxy.$getOrCreateConnectionToken(t, n),
      getOrCreateCursorServerUrl: (t, n, i) => this._proxy.$getOrCreateCursorServerUrl(t, n, i),
      peekCursorServerUrl: (t, n) => this._proxy.$peekCursorServerUrl(t, n)
    });
    this._connectionTokenProviderDisposable.add(e);
  }
  async $unregisterConnectionTokenProvider() {
    this._connectionTokenProviderDisposable.clear();
  }
  async $connectionTokenProviderGetOrCreate(e, t) {
    return this.connectionTokenProviderService.getOrCreateConnectionToken(e, t);
  }
  async $connectionTokenProviderGetOrCreateCursorServerUrl(e, t, n = !0) {
    return this.connectionTokenProviderService.getOrCreateCursorServerUrl(e, t, n);
  }
  async $requestAgentExecApproval(e, t) {
    const n = this._agentExecHandlers.get(e);
    if (!n) throw new Error(`No approval handler found for session id ${e}`);
    return n.approvalHandler(t);
  }
  async $requestAgentExecElicitation(e, t, n, i, r) {
    const s = this._agentExecHandlers.get(e);
    if (!s) throw new Error(`No elicitation handler found for session id ${e}`);
    return s.elicitationHandler(t, n, i, r);
  }
  async $onAgentExecFileChange(e, t) {
    const n = this._agentExecHandlers.get(e);
    if (!n) throw new Error(`No file change handler found for session id ${e}`);
    await n.fileChangeHandler(t);
  }
  async $pushAgentExecProviderStreamChunk(e, t) {
    const n = this._agentExecStreamControllers.get(t);
    n && (await n.q.push(e));
  }
  async $endAgentExecProviderStream(e) {
    const t = this._agentExecStreamControllers.get(e);
    t && (t.cancelled = !0, t.q.end());
  }
  async $endAgentExecProviderStreamError(e, t) {
    const n = this._agentExecStreamControllers.get(e);
    n && (n.cancelled = !0, n.q.error(new Error(t)));
  }