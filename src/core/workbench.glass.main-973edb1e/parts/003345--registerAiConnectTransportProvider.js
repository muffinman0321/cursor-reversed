async $registerAiConnectTransportProvider() {
    const t = this._proxy,
      e = async (o, a, l, c, u, d) => {
        const h = new a.I(d),
          p = Ar.wrap(h.toBinary()),
          f = o.typeName;
        if (!N1b(f)) throw new Error(`Service not recognized by the Connect transport: ${f}`);
        if (this._store.isDisposed) throw new Mc();
        const g = new Al(),
          _ = () => {
            g.cancel();
          };
        l?.addEventListener("abort", _);
        try {
          const b = V1b(a.name),
            y = await t.$callAiConnectTransportProviderUnary(f, b, p, c, u, g.token),
            S = oBt.fromBinary(y.buffer);
          if (S.isError) {
            const A = JSON.parse(S.connectError);
            if (this.isProbablyAConnectError(A)) {
              const P = new Ts(A.rawMessage, A.code, A.metadata, A.details, A.cause);
              this.restoreUInt8ArrayNess(P);
              const M = this.extractRequestIdFromHeaders(u),
                N = this.extractDebugFromDetails(A.details);
              throw this.logConnectTransportError("Connect error in unary AI connect", P, {
                service: o.typeName,
                method: a.name,
                requestId: M ?? "not-found",
                code: A.code,
                errorName: A.name,
                errorMessage: A.message,
                errorDetailsCount: Array.isArray(A.details) ? A.details.length : void 0,
                errorDetailsDebug: N,
                causeCode: A.cause?.code,
                causeSyscall: A.cause?.syscall,
                causeErrno: A.cause?.errno,
                timeoutMs: String(c ?? "undefined")
              }), P;
            }
            throw new Error("Error in the connect call." + S.connectError);
          }
          const k = S.message,
            w = S.header,
            T = S.trailer,
            I = a.O.fromBinary(k);
          return {
            service: o,
            method: a,
            message: I,
            stream: !1,
            header: RKs(w),
            trailer: RKs(T)
          };
        } finally {
          l?.removeEventListener("abort", _), g.dispose(!0);
        }
      },
      n = (o, a) => {
        const l = new Headers(a);
        l.set(Lei, Ayr(o));
        const c = this.experimentService.getOverridesForHeader();
        return c !== void 0 && l.set("X-Dev-Experiment-Overrides", c), Object.fromEntries(l);
      },
      i = e,
      r = this.$streamAiConnect.bind(this),
      s = (o, a) => o.typeName === sKs.typeName ? Lde : fA(`${o.typeName}.${a.name}`);
    this._connectTransportGeneration = this.aiConnectRequestService.registerConnectTransportProvider({
      unary: async (o, a, l, c, u, d, h) => fAe(s(o, a), p => {
        const f = n(p, u);
        return i(o, a, l, c, f, d, h);
      }),
      stream: (o, a, l, c, u, d, h) => fAe(s(o, a), p => {
        const f = n(p, u);
        return r(o, a, l, c, f, d, h);
      })
    });
  }
  async $signalAuthReady(t) {
    this.aiConnectRequestService.signalAuthReady(t), this.structuredLogService.info("auth", "Auth ready signal received from extension host", {
      subkey: "auth_ready_signal_received",
      hasToken: String(t)
    });
  }
  async $callSharedConnectUnary(t, e, n, i, r, s) {
    const o = await this.aiConnectRequestService.transport(),
      a = L1b(t),
      l = a.methods[e];
    if (!l) throw new Error(`Unknown method ${e} on service ${t}`);
    const c = l.I.fromBinary(n.buffer),
      u = new AbortController(),
      d = s.onCancellationRequested(() => u.abort());
    try {
      const h = await o.unary(a, l, u.signal, i, r, c),
        p = new oBt({
          message: h.message.toBinary(),
          header: {
            headers: [...h.header.entries()].map(([f, g]) => ({
              key: f,
              value: g
            }))
          },
          trailer: {
            headers: [...h.trailer.entries()].map(([f, g]) => ({
              key: f,
              value: g
            }))
          }
        });
      return Ar.wrap(p.toBinary());
    } catch (h) {
      if (h instanceof Ts) {
        const p = new oBt({
          isError: !0,
          connectError: F_b(h)
        });
        return Ar.wrap(p.toBinary());
      }
      throw h;
    } finally {
      d.dispose();
    }
  }
  async $callSharedConnectStream(t, e, n, i, r, s, o) {
    const a = L1b(e),
      l = a.methods[n];
    if (!l) throw new Error(`Unknown method ${n} on service ${e}`);
    const c = i ?? GFo,
      u = new mPe(c);
    this._sharedConnectStreamIdToAsyncReturnQueue.set(t, u);
    const d = new AbortController();
    this._sharedConnectStreamIdToAbortController.set(t, d);
    const h = o.onCancellationRequested(() => {
      d.abort(), u.end();
    });
    let p = !1;
    const f = async function* () {
      for await (const g of u) {
        if (d.signal.aborted) break;
        yield l.I.fromBinary(g.buffer);
      }
    };
    try {
      const _ = await (await this.aiConnectRequestService.transport()).stream(a, l, d.signal, i, r, f(), s);
      p = !0, Promise.resolve().then(async () => {
        for await (const y of _.message) this._proxy.$notifyPushSharedConnectTransportStreamChunk(Ar.wrap(y.toBinary()), t, i);
        await this._proxy.$endSharedConnectTransportStreamChunk(t);
      }).catch(y => this._proxy.$endSharedConnectTransportReportError(t, y)).finally(() => {
        u.end(), d.abort(), this._sharedConnectStreamIdToAsyncReturnQueue.delete(t), this._sharedConnectStreamIdToAbortController.delete(t), h.dispose();
      });
      const b = new oBt({
        message: new Uint8Array(0),
        header: {
          headers: [..._.header.entries()].map(([y, S]) => ({
            key: y,
            value: S
          }))
        },
        trailer: {
          headers: [..._.trailer.entries()].map(([y, S]) => ({
            key: y,
            value: S
          }))
        },
        isError: !1
      });
      return Ar.wrap(b.toBinary());
    } catch (g) {
      const _ = new oBt({
        message: new Uint8Array(0),
        isError: !0,
        connectError: F_b(g)
      });
      return Ar.wrap(_.toBinary());
    } finally {
      p || (u.end(), d.abort(), this._sharedConnectStreamIdToAsyncReturnQueue.delete(t), this._sharedConnectStreamIdToAbortController.delete(t), h.dispose());
    }
  }
  async $registerDiffingProvider() {
    const t = (e, n) => this._proxy.$getDiffingProviderWordDiff(e, n);
    this.diffingService.registerDiffingProvider({
      wordDiff: t
    });
  }
  async $unregisterDiffingProvider() {
    this.diffingService.unregisterDiffingProvider();
  }
  async $registerGrepProvider() {
    this.repositoryService.registerGrepProvider({
      queryContent: (t, e, n) => this._proxy.$getGrepProviderQueryContent(t, e, n),
      warmup: t => this._proxy.$getGrepProviderWarmup(t),
      getTrackedState: t => this._proxy.$getGrepProviderGetTrackedState(t)
    }), this.trackedStateSnapshotService.notifyGrepProviderChanged(!0);
  }
  async $unregisterGrepProvider() {
    this.repositoryService.unregisterGrepProvider(), this.trackedStateSnapshotService.notifyGrepProviderChanged(!1);
  }
  async $queryRegisteredGrepProviderContent(t, e, n) {
    const i = this.repositoryService.grepProvider;
    if (i === void 0) return null;
    try {
      return await i.queryContent(t, e, n);
    } catch {
      return null;
    }
  }
  async $getRegisteredGrepProviderTrackedState(t) {
    const e = this.repositoryService.grepProvider;
    if (e === void 0) return null;
    try {
      return await e.getTrackedState(t);
    } catch {
      return null;
    }
  }
  async $warmupRegisteredGrepProvider(t) {
    const e = this.repositoryService.grepProvider;
    if (e === void 0) return !1;
    try {
      return e.warmup(t);
    } catch {
      return !1;
    }
  }
  async $updateTrackedStateSnapshot(t) {
    this.trackedStateSnapshotService.updateTrackedStateSnapshot(t);
  }
  async $resetTrackedStateSnapshot() {
    this.trackedStateSnapshotService.resetTrackedStateSnapshot();
  }
  _ensureCursorRulesProviderRegistered() {
    this._cursorRulesProviderRegistered || (this._cursorRulesProviderRegistered = !0, this._register(this.cursorRulesService.registerCursorRulesProvider({
      reloadRules: () => this._proxy.$reloadCursorRules()
    })));
  }
  async $updateCursorRules(t) {
    this._ensureCursorRulesProviderRegistered(), this._cursorRulesBatchAccumulator = void 0, await this.cursorRulesService.updateRules(t), this._logFirstRequestContextCacheWarm("rules", {
      ruleCount: t.length
    });
  }
  async $updateCursorRulesBatch(t) {
    if (this.logService.info(`[MainThreadCursor] Received Cursor rules batch ${t.batchIndex + 1}/${t.batchCount}`), this._ensureCursorRulesProviderRegistered(), t.batchCount <= 0 || t.batchIndex < 0 || t.batchIndex >= t.batchCount) {
      this.logService.warn(`[MainThreadCursor] Dropping invalid cursor rules batch ${t.batchIndex + 1}/${t.batchCount}`), this._cursorRulesBatchAccumulator = void 0;
      return;
    }
    t.batchIndex === 0 && (this._cursorRulesBatchAccumulator = {
      batchId: t.batchId,
      batchCount: t.batchCount,
      totalRuleCount: t.totalRuleCount,
      nextBatchIndex: 0,
      rules: []
    });
    const e = this._cursorRulesBatchAccumulator;
    if (e === void 0 || e.batchId !== t.batchId) return;
    if (t.batchCount !== e.batchCount || t.totalRuleCount !== e.totalRuleCount || t.batchIndex !== e.nextBatchIndex) {
      this.logService.warn(`[MainThreadCursor] Dropping out-of-order cursor rules batch ${t.batchIndex + 1}/${t.batchCount}`), this._cursorRulesBatchAccumulator = void 0;
      return;
    }
    if (e.rules.push(...t.rules), e.nextBatchIndex++, e.nextBatchIndex !== e.batchCount) return;
    const n = e.rules;
    if (this._cursorRulesBatchAccumulator = void 0, n.length !== e.totalRuleCount) {
      this.logService.warn(`[MainThreadCursor] Dropping incomplete cursor rules batch: expected ${e.totalRuleCount}, got ${n.length}`);
      return;
    }
    await this.cursorRulesService.updateRules(n), this._logFirstRequestContextCacheWarm("rules", {
      ruleCount: n.length
    });
  }
  async $updateAgentSkills(t, e) {
    this._agentSkillsBatchAccumulator = void 0, await this.agentSkillsService.updateAgentSkills(t, e), this._logFirstRequestContextCacheWarm("agentSkills", {
      agentSkillCount: t.length
    });
  }
  async $updateAgentSkillsBatch(t) {
    if (this.logService.info(`[MainThreadCursor] Received agent skills batch ${t.batchIndex + 1}/${t.batchCount}`), t.batchCount <= 0 || t.batchIndex < 0 || t.batchIndex >= t.batchCount) {
      this.logService.warn(`[MainThreadCursor] Dropping invalid agent skills batch ${t.batchIndex + 1}/${t.batchCount}`), this._agentSkillsBatchAccumulator = void 0;
      return;
    }
    t.batchIndex === 0 && (this._agentSkillsBatchAccumulator = {
      batchId: t.batchId,
      batchCount: t.batchCount,
      totalSkillCount: t.totalSkillCount,
      nextBatchIndex: 0,
      skills: [],
      fullSkills: t.fullSkills !== void 0 ? [] : void 0
    });
    const e = this._agentSkillsBatchAccumulator;
    if (e === void 0 || e.batchId !== t.batchId) return;
    if (t.batchCount !== e.batchCount || t.totalSkillCount !== e.totalSkillCount || t.batchIndex !== e.nextBatchIndex || t.fullSkills !== void 0 != (e.fullSkills !== void 0)) {
      this.logService.warn(`[MainThreadCursor] Dropping out-of-order agent skills batch ${t.batchIndex + 1}/${t.batchCount}`), this._agentSkillsBatchAccumulator = void 0;
      return;
    }
    if (e.skills.push(...t.skills), e.fullSkills?.push(...(t.fullSkills ?? [])), e.nextBatchIndex++, e.nextBatchIndex !== e.batchCount) return;
    const n = e.skills,
      i = e.fullSkills;
    if (this._agentSkillsBatchAccumulator = void 0, n.length !== e.totalSkillCount || i !== void 0 && i.length !== e.totalSkillCount) {
      this.logService.warn(`[MainThreadCursor] Dropping incomplete agent skills batch: expected ${e.totalSkillCount}, got ${n.length}`);
      return;
    }
    await this.agentSkillsService.updateAgentSkills(n, i), this._logFirstRequestContextCacheWarm("agentSkills", {
      agentSkillCount: n.length
    });
  }
  async $notifyBackgroundShellProviderRegistered() {
    this._backgroundShellProviderRegistered || (this._backgroundShellProviderRegistered = !0, this._backgroundShellProviderGeneration++, this._backgroundShellKillerDisposable.value = this.backgroundWorkService.registerShellKiller(n => this._proxy.$killBackgroundShell(n)), this._backgroundShellOpenerDisposable.value = this.backgroundWorkService.registerShellOpener(n => this._proxy.$showBackgroundShell(n)));
    const t = this._backgroundShellProviderGeneration,
      e = await this._proxy.$listBackgroundShellWork();
    !this._backgroundShellProviderRegistered || this._backgroundShellProviderGeneration !== t || this.backgroundWorkService.replaceShellWorkSnapshot(e);
  }
  async $notifyBackgroundShellProviderUnregistered() {
    this._backgroundShellProviderRegistered && (this._backgroundShellProviderRegistered = !1, this._backgroundShellProviderGeneration++, this._backgroundShellKillerDisposable.clear(), this._backgroundShellOpenerDisposable.clear(), this.backgroundWorkService.replaceShellWorkSnapshot([]));
  }
  async $upsertBackgroundShellWork(t) {
    this.backgroundWorkService.upsertShellWork(t);
  }
  async $clearBackgroundShellWork(t) {
    const e = this.backgroundWorkService.backgroundWorkItems.value.find(n => n.kind === "shell" && n.id === t);
    e && this.backgroundWorkService.isHostSessionMirrorActive(e.composerId) || this.backgroundWorkService.clearShellWork(t);
  }
  async $enqueueBackgroundTaskCompletion(t) {
    this.backgroundWorkService.enqueueCompletion(t);
  }
  async $enqueueBackgroundWakeup(t) {
    this.backgroundWorkService.enqueue(t);
  }
  _unregisterCanvasServerProvider() {
    this._canvasServerProviderRegistered && (this._canvasServerProviderRegistered = !1, this._canvasServerProviderDisposable.clear());
  }
  async $notifyCanvasServerProviderRegistered() {
    if (!this._canvasServerProviderRegistered) {
      this._canvasServerProviderRegistered = !0;
      const t = this._proxy;
      this._canvasServerProviderDisposable.value = this.canvasService.registerCanvasServerProvider({
        registerCanvas: e => t.$registerCanvas(e),
        getCanvasUrl: (e, n) => t.$getCanvasUrl(e, n),
        destroyCanvas: e => t.$destroyCanvas(e),
        shareCanvas: (e, n, i) => t.$shareCanvas(e, n, i),
        stageCloudCanvasBundle: e => t.$stageCloudCanvasBundle(Ar.wrap(e))
      });
    }
  }
  async $notifyCanvasServerProviderUnregistered() {
    this._unregisterCanvasServerProvider();
  }
  async $notifySubagentsProviderRegistered() {
    this._subagentsProviderRegistered || (this._subagentsProviderRegistered = !0, this._register(this.subagentsService.registerSubagentsProvider({
      getAllSubagents: async () => (await this._proxy.$getAllSubagents()).value.map(n => ign.fromBinary(n.buffer)),
      reload: async () => {
        await this._proxy.$reloadSubagents();
      },
      reloadAndGetAllSubagents: async () => (await this._proxy.$reloadAndGetAllSubagents()).value.map(n => ign.fromBinary(n.buffer))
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
      addGitHubPlugin: t => this._proxy.$addGitHubPlugin(t),
      removeGitHubPlugin: t => this._proxy.$removeGitHubPlugin(t),
      removeLocalPlugin: t => this._proxy.$removeLocalPlugin(t),
      saveLocalPluginVariables: (t, e) => this._proxy.$saveLocalPluginVariables(t, e),
      discoverMarketplacePlugins: (t, e, n) => this._proxy.$discoverMarketplacePlugins(t, e, n),
      parseGitHubRepoForPluginsLocally: (t, e) => this._proxy.$parseGitHubRepoForPluginsLocally(t, e),
      discoverClaudeMarketplacePayloads: t => this._proxy.$discoverClaudeMarketplacePayloads(t),
      installProjectPlugin: t => this._proxy.$installProjectPlugin(t),
      removeProjectPlugin: t => this._proxy.$removeProjectPlugin(t),
      getEffectiveInstalledPlugins: t => this._proxy.$getEffectiveInstalledPlugins(t),
      getPluginsSnapshot: t => this._proxy.$getPluginsSnapshot(t),
      getPluginComponentFiles: () => this._proxy.$getPluginComponentFiles(),
      getPrimitiveAuthorship: t => this._proxy.$getPrimitiveAuthorship(t),
      requestRefresh: () => this._proxy.$requestPluginsRefresh(),
      addExtensionPlugin: t => this._proxy.$addExtensionPlugin(t),
      removeExtensionPlugin: t => this._proxy.$removeExtensionPlugin(t)
    }))), this.pluginsProviderService.notifyProviderReady();
  }
  async $notifyPluginsChanged() {
    this.backendEffectiveUserPluginsService.invalidateCache(), this.pluginsProviderService.notifyPluginsChanged();
  }
  async $updatePluginsSnapshot(t) {
    this.pluginsProviderService.applyPluginsSnapshot(t, void 0, {
      consistency: "replica",
      origin: "push"
    });
  }
  async $registerEverythingProvider(t) {
    const e = t.filter(i => !0),
      n = (i, r, s) => {
        s?.throwIfAborted();
        const o = new Al();
        let a;
        if (s) if (s.aborted) o.cancel();else {
          const l = () => o.cancel();
          s.addEventListener("abort", l), a = () => s.removeEventListener("abort", l);
        }
        return this._proxy.$getEverythingProviderRunCommand(i, r, o.token).finally(() => {
          a?.(), o.dispose();
        });
      };
    this.everythingProviderService.registerEverythingProvider(this._everythingProviderId, {
      supportedCommands: e,
      runCommand: n
    }, e);
  }
  async $unregisterEverythingProvider(t) {
    const e = t.filter(n => !0);
    this.everythingProviderService.unregisterEverythingProvider(this._everythingProviderId, e);
  }
  async $registerEverythingProviderAllLocal() {
    const t = (e, n) => this._proxy.$getEverythingAllLocalProviderRunCommand(e, n);
    this.everythingProviderService.registerEverythingProviderAllLocal({
      runCommand: t
    });
  }
  async $unregisterEverythingProviderAllLocal() {
    this.everythingProviderService.unregisterEverythingProviderAllLocal();
  }
  async $registerAgentExecProvider() {
    const t = this.agentExecProviderService.registerHandler({
      remoteAuthority: this._rpcProtocol.remoteAuthority,
      spawn: (e, n) => this._proxy.$spawnAgentExec(e, n),
      invalidateTeamSettingsCache: () => {
        this._proxy.$invalidateTeamSettingsCache();
      },
      runLocalAgent: async (e, n, i, r) => {
        const s = xi();
        this._agentExecLocalRunCallbacks.set(s, n);
        const o = e.agentExecOptions.composerId,
          a = o !== void 0 ? this._composerExecSessions.resolve(o) : void 0,
          l = new Al(),
          c = () => {
            this.logService.info("[MainThreadCursor] runLocalAgent aborted -> cancelling ext-host run", {
              runId: s
            }), l.cancel();
          };
        r?.aborted ? l.cancel() : r?.addEventListener("abort", c, {
          once: !0
        });
        try {
          await this._proxy.$startLocalAgentRun(s, new eIe({
            ...e,
            sessionId: a
          }), !1, l.token);
        } catch (u) {
          throw this._toLocalAgentRunError(u, r);
        } finally {
          r?.removeEventListener("abort", c), l.dispose(), this._agentExecLocalRunCallbacks.delete(s);
        }
      },
      runLocalInference: e => this._proxy.$runLocalInference(e),
      fetchLocalProviderModels: e => this._proxy.$fetchLocalProviderModels(e),
      createSession: (e, n, i, r, s, o) => {
        const a = xi();
        this._agentExecHandlers.set(a, {
          approvalHandler: e,
          elicitationHandler: n,
          fileChangeHandler: i,
          getPermissions: s
        }), r.composerId !== void 0 && this._composerExecSessions.add(r.composerId, a);
        const l = o(h => {
          this._proxy.$notifyAgentExecPermissionsChanged(a, h);
        });
        this._agentExecPermissionListeners.set(a, l);
        const c = Date.now(),
          u = this._proxy.$initializeAgentExecSession(a, r);
        let d = !1;
        return u.finally(() => {
          d = !0;
        }), {
          createStream: (h, p, f) => {
            const g = xi();
            let _;
            const b = new FQm(void 0, {
              queueHighWatermarkBytes: 1024,
              queueLowWatermarkBytes: 64,
              pollMs: 5,
              shouldContinueWaiting: () => {
                const P = this._agentExecStreamControllers.get(g);
                return !!P && P === _ && !P.cancelled && !this._isDisposed;
              }
            }, {
              maxQueueSize: qFo,
              onOverflow: (P, M) => new Error(`Agent-exec provider stream ${g} buffered ${P} unread chunks (max ${M}); failing the stream to prevent renderer memory exhaustion.`)
            });
            _ = {
              q: b,
              cancelled: !1
            }, this._agentExecStreamControllers.set(g, _);
            const y = this.composerStorageService.shouldUseZeroAgentExecStreamStartTimeout.get() ? 0 : q$E,
              S = () => {
                const P = this._agentExecStreamControllers.get(g);
                P && (P.cancelled = !0), this._proxy.$cancelAgentExecProviderStream(g);
              };
            f?.addEventListener("abort", S, {
              once: !0
            });
            const k = this._agentExecStreamControllers,
              w = this._proxy,
              T = this.structuredLogService,
              I = this._rpcProtocol,
              A = () => this._getRemoteConnectionSnapshot();
            return (async function* () {
              try {
                let P = !1,
                  M = !1;
                const N = () => {
                    const U = k.get(g);
                    U && (U.cancelled = !0);
                  },
                  O = (U, j, $, H) => {
                    let W, z, K;
                    switch (U) {
                      case "timeout":
                        W = D(2733, null), z = D(2734, null), K = ko.EXTENSION_HOST_TIMEOUT;
                        break;
                      case "session_init_failed":
                        W = D(2735, null), z = D(2736, null), K = ko.CUSTOM;
                        break;
                      case "session_not_found":
                        W = D(2737, null), z = D(2738, null), K = ko.CUSTOM;
                        break;
                      case "stream_start_failed":
                        W = D(2739, null), z = D(2740, null), K = ko.CUSTOM;
                        break;
                      default:
                        {
                          const Q = U;
                          throw new Error(`Unexpected error kind: ${Q}`);
                        }
                    }
                    const G = new Mb({
                        error: K,
                        details: {
                          title: W,
                          detail: z,
                          isRetryable: !1,
                          shouldShowImmediateError: !0,
                          buttons: [{
                            label: D(2741, null),
                            action: {
                              case: "reloadWindow",
                              value: new eri()
                            }
                          }]
                        }
                      }),
                      Y = new Ts(W, j, void 0, [G]);
                    return T.error("transport", $, Y, {
                      sessionId: a,
                      streamId: g,
                      conversationId: h.conversationId,
                      requestId: h.requestId,
                      modelName: h.modelName,
                      ...H
                    }), Y;
                  };
                await Promise.race([new Promise((U, j) => setTimeout(() => {
                  if (P) return;
                  M = !0, N(), w.$cancelAgentExecProviderStream(g);
                  let $, H;
                  try {
                    $ = I.getDiagnostics();
                  } catch (G) {
                    H = G instanceof Error ? `${G.name}: ${G.message}` : String(G);
                  }
                  const W = Date.now() - c,
                    z = A(),
                    K = $?.rpcChannelHistory;
                  try {
                    const G = [];
                    K && G.push({
                      filename: "rpc-channel-history.json",
                      data: new TextEncoder().encode(JSON.stringify(K, null, 2)),
                      contentType: "application/json"
                    }), f8(Y => {
                      Y.setLevel("error"), Y.setFingerprint(["agent-exec-stream-start-timeout"]), Y.setTag("error_type", "agent-exec-stream-start-timeout"), Y.setTag("request_id", h.requestId), Y.setTag("timeout_ms", y), Y.setTag("session_init.settled", d), Y.setTag("session_init.elapsed_ms", W), Y.setTag("remote_connection.is_remote", z.isRemote), Y.setTag("remote_connection.remote_name", z.remoteName ?? "unknown"), Y.setTag("remote_connection.has_connection", z.hasConnection), Y.setTag("remote_connection.last_event_type", z.lastEventType ?? "none"), Y.setTag("remote_connection.last_event_age_ms", z.lastEventAgeMs), Y.setTag("remote_connection.millis_since_last_incoming_data", z.millisSinceLastIncomingData), Y.setTag("remote_connection.reconnect_attempt", z.reconnectAttempt), Y.setTag("remote_connection.reconnect_wait_seconds", z.reconnectWaitSeconds), Y.setTag("remote_connection.permanent_failure_handled", z.permanentFailureHandled), H !== void 0 && Y.setTag("ext_host_rpc.diagnostics_error", H), $ && (Y.setTag("ext_host_rpc.responsive_state", $.responsiveState), Y.setTag("ext_host_rpc.pending_rpc_replies_count", $.pendingRPCRepliesCount), Y.setTag("ext_host_rpc.unacknowledged_count", $.unacknowledgedCount), Y.setTag("ext_host_rpc.ms_until_unresponsive", $.msUntilUnresponsive), Y.setTag("ext_host_rpc.distinct_pending_method_count", $.distinctPendingMethodCount), Y.setTag("ext_host_rpc.oldest_pending_method_age_ms", $.oldestPendingMethodAgeMs), Y.setTag("ext_host_rpc.oldest_pending_method_name", $.oldestPendingMethodName)), M3(new Error("Agent exec stream start timeout"), {
                        attachments: G
                      });
                    });
                  } catch {}
                  j(O("timeout", tr.DeadlineExceeded, "Agent exec stream start timeout", {
                    timeoutMs: y,
                    metadata: {
                      sessionInitSettled: d,
                      sessionInitElapsedMs: W,
                      remoteConnectionSnapshot: z
                    }
                  }));
                }, y)), u.catch(U => {
                  throw O("session_init_failed", tr.FailedPrecondition, "Agent exec session initialization failed", {
                    originalError: U?.message ?? String(U)
                  });
                }).then(() => {
                  if (M || f?.aborted) {
                    if (N(), f?.aborted && !M) throw new Ts("Agent exec stream start cancelled", tr.Canceled);
                    return;
                  }
                  return w.$startAgentExecProviderStream(a, g, p, h).catch(U => {
                    const j = U?.message ?? String(U),
                      $ = U?.code;
                    if ($ === SkE) throw new Ts("Agent exec stream start cancelled before start", tr.Canceled);
                    const H = $ === ykE;
                    throw O(H ? "session_not_found" : "stream_start_failed", tr.FailedPrecondition, H ? "Agent exec session not found" : "Agent exec stream start failed", {
                      originalError: j
                    });
                  });
                }).finally(() => {
                  P = !0;
                })]);
                for await (const U of b) yield U;
              } finally {
                f?.removeEventListener("abort", S), k.delete(g);
              }
            })();
          },
          dispose: () => {
            this._agentExecHandlers.delete(a), this._agentExecPermissionListeners.deleteAndDispose(a), r.composerId !== void 0 && this._composerExecSessions.remove(r.composerId, a), this._proxy.$disposeAgentExecSession(a);
          }
        };
      }
    });
    this._agentExecProviderHandleDisposable.value = t;
  }
  async $registerLocalAgentRuntimeProvider() {
    if (this._localAgentRuntimeProviderRegistered) return;
    this._localAgentRuntimeProviderRegistered = !0;
    const t = this.agentExecProviderService.registerLocalAgentRuntimeHandler({
      remoteAuthority: null,
      spawn: () => Promise.reject(new Error("Local runtime provider cannot spawn directly")),
      createSession: () => {
        throw new Error("Local runtime provider does not create workspace exec sessions");
      },
      runLocalAgent: async (e, n, i, r) => {
        if (i === void 0) throw new Error("Dedicated local agent runtime requires renderer resources");
        const s = xi();
        this._dedicatedLocalRunCallbacks.set(s, n), this._dedicatedLocalRunMetadata.set(s, {
          conversationId: e.runOptions.conversationId,
          composerId: e.runOptions.conversationGroupId ?? e.runOptions.conversationId,
          requestId: e.runOptions.generationUUID ?? s,
          modelName: ""
        }), this._localAgentControlledExecManagers.set(s, mis.fromResources(i));
        const o = new Al(),
          a = () => o.cancel();
        r?.aborted ? o.cancel() : r?.addEventListener("abort", a, {
          once: !0
        });
        try {
          await this._proxy.$startLocalAgentRun(s, new eIe(e), !0, o.token);
        } catch (l) {
          throw this._toLocalAgentRunError(l, r);
        } finally {
          r?.removeEventListener("abort", a), o.dispose(), this._localAgentControlledExecManagers.delete(s), this._dedicatedLocalRunCallbacks.delete(s), this._dedicatedLocalRunMetadata.delete(s);
        }
      }
    });
    this._localAgentRuntimeHandlerDisposable.value = t;
  }
  async $unregisterLocalAgentRuntimeProvider() {
    this._localAgentRuntimeProviderRegistered = !1, this._localAgentRuntimeHandlerDisposable.clear(), this._dedicatedLocalRunCallbacks.clear(), this._dedicatedLocalRunMetadata.clear();
  }
  async $unregisterAgentExecProvider() {
    this._agentExecProviderHandleDisposable.clear(), this._agentExecLocalRunCallbacks.clear();
  }
  _getLocalRunCallbacks(t) {
    return this._dedicatedLocalRunCallbacks.get(t) ?? this._agentExecLocalRunCallbacks.get(t);
  }
  _toLocalAgentRunError(t, e) {
    return Ui0(t, {
      signalAborted: e?.aborted === !0,
      hostDisposed: this._isDisposed,
      windowShuttingDown: this._windowShutdownWatcher.isShuttingDown
    });
  }
  async $localAgentSendInteractionUpdate(t, e) {
    const n = this._getLocalRunCallbacks(t);
    if (n === void 0) throw new Error(`Local agent run ${t} not found`);
    await n.sendInteractionUpdate(e);
  }
  async $localAgentQueryInteraction(t, e) {
    const n = this._getLocalRunCallbacks(t);
    if (n === void 0) throw new Error(`Local agent run ${t} not found`);
    return n.queryInteraction(e);
  }
  async $localAgentHandleCheckpoint(t, e) {
    const n = this._getLocalRunCallbacks(t);
    if (n === void 0) throw new Error(`Local agent run ${t} not found`);
    await n.handleCheckpoint(e);
  }
  async $localAgentGetBlob(t, e) {
    const n = this._getLocalRunCallbacks(t);
    if (n === void 0) throw new Error(`Local agent run ${t} not found`);
    return n.getBlob(e);
  }
  async $localAgentSetBlob(t, e, n, i) {
    const r = this._getLocalRunCallbacks(t);
    if (r === void 0) throw new Error(`Local agent run ${t} not found`);
    await r.setBlob(e, n, i);
  }
  async $localAgentUploadPromptQualitySnapshot(t, e, n) {
    const i = this._getLocalRunCallbacks(t);
    if (i === void 0) throw new Error(`Local agent run ${t} not found`);
    await i.uploadPromptQualitySnapshot(e, n);
  }
  async $localAgentReportGatewayRequest(t, e) {
    await this._getLocalRunCallbacks(t)?.reportGatewayRequest(e);
  }
  async $executeRendererSubagent(t, e, n) {
    this.logService.info("[MainThreadCursor] $executeRendererSubagent invoked", {
      parentRunId: t
    });
    try {
      const i = await this.agentExecProviderService.executeLocalSubagent(e.buffer, n);
      return Ar.wrap(i);
    } catch (i) {
      throw this.logService.error("[MainThreadCursor] $executeRendererSubagent failed", {
        parentRunId: t,
        errorType: i instanceof Error ? i.name : "unknown"
      }), i;
    }
  }
  async $forceBackgroundRendererSubagent(t, e) {
    this.logService.info("[MainThreadCursor] $forceBackgroundRendererSubagent invoked", {
      parentRunId: t
    });
    try {
      const n = await this.agentExecProviderService.executeLocalForceBackgroundSubagent(e.buffer);
      return Ar.wrap(n);
    } catch (n) {
      throw this.logService.error("[MainThreadCursor] $forceBackgroundRendererSubagent failed", {
        parentRunId: t,
        errorType: n instanceof Error ? n.name : "unknown"
      }), n;
    }
  }
  async $awaitRendererSubagent(t, e, n) {
    this.logService.info("[MainThreadCursor] $awaitRendererSubagent invoked", {
      parentRunId: t
    });
    try {
      const i = await this.agentExecProviderService.executeLocalSubagentAwait(e.buffer, n);
      return Ar.wrap(i);
    } catch (i) {
      throw this.logService.error("[MainThreadCursor] $awaitRendererSubagent failed", {
        parentRunId: t,
        errorType: i instanceof Error ? i.name : "unknown"
      }), i;
    }
  }
  async $runLocalInference(t) {
    return this._proxy.$runLocalInference(t);
  }
  async $fetchLocalProviderModels(t) {
    return this._proxy.$fetchLocalProviderModels(t);
  }
  async $registerConnectionTokenProvider() {
    const t = this.connectionTokenProviderService.registerHandler({
      getOrCreateConnectionToken: (e, n) => this._proxy.$getOrCreateConnectionToken(e, n),
      getOrCreateCursorServerUrl: (e, n, i) => this._proxy.$getOrCreateCursorServerUrl(e, n, i),
      peekCursorServerUrl: (e, n) => this._proxy.$peekCursorServerUrl(e, n)
    });
    this._connectionTokenProviderDisposable.add(t);
  }
  async $unregisterConnectionTokenProvider() {
    this._connectionTokenProviderDisposable.clear();
  }
  async $connectionTokenProviderGetOrCreate(t, e) {
    return this.connectionTokenProviderService.getOrCreateConnectionToken(t, e);
  }
  async $connectionTokenProviderGetOrCreateCursorServerUrl(t, e, n = !0) {
    return this.connectionTokenProviderService.getOrCreateCursorServerUrl(t, e, n);
  }
  async $requestAgentExecApproval(t, e) {
    const n = this._agentExecHandlers.get(t);
    if (!n) throw new Error(`No approval handler found for session id ${t}`);
    return n.approvalHandler(e);
  }
  async $requestAgentExecElicitation(t, e, n, i, r) {
    const s = this._agentExecHandlers.get(t);
    if (!s) throw new Error(`No elicitation handler found for session id ${t}`);
    return s.elicitationHandler(e, n, i, r);
  }
  async $onAgentExecFileChange(t, e) {
    const n = this._agentExecHandlers.get(t);
    if (!n) throw new Error(`No file change handler found for session id ${t}`);
    await n.fileChangeHandler(e);
  }
  async $pushAgentExecProviderStreamChunk(t, e) {
    const n = this._agentExecStreamControllers.get(e);
    n && (await n.q.push(t));
  }
  async $endAgentExecProviderStream(t) {
    const e = this._agentExecStreamControllers.get(t);
    e && (e.cancelled = !0, e.q.end());
  }
  async $endAgentExecProviderStreamError(t, e) {
    const n = this._agentExecStreamControllers.get(t);
    n && (n.cancelled = !0, n.q.error(new Error(e)));
  }