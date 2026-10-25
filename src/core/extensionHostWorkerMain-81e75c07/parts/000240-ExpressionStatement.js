_ExtHostCursor._CURSOR_RULES_BATCH_MAX_BYTES = 512 * 1024, _ExtHostCursor._CURSOR_RULES_BATCH_DELAY_MS = 1500, _ExtHostCursor._AGENT_SKILLS_BATCH_MAX_BYTES = 512 * 1024, _ExtHostCursor._AGENT_SKILLS_BATCH_DELAY_MS = 1500, _ExtHostCursor.LIVE_REQUEST_TRACE_FLUSH_INTERVAL_MS = 250, _ExtHostCursor.LIVE_REQUEST_TRACE_MAX_BUFFER = 5e3, _ExtHostCursor._agentExecCancelledBeforeStartMaxEntries = 1024, _ExtHostCursor._MAX_SUBAGENTS_PAYLOAD_BYTES = 30 * 1024 * 1024;
var ExtHostCursor = _ExtHostCursor,
  AGENT_HOST_MODULE_SENTRY_CONTEXT = "agent_host_module";
function agentHostModuleSentryContext(e) {
  const {
    identity: a
  } = e;
  return {
    version: a.version,
    generation: a.generation,
    source: a.source,
    channel: a.channel,
    ...(a.commit === void 0 ? {} : {
      commit: a.commit
    }),
    ...(a.built === void 0 ? {} : {
      built: a.built
    }),
    cause: e.cause,
    since: e.since
  };
}
var AgentHostModuleScopeWriter = class {
  constructor(e, a) {
    this._scope = e, this._contextName = a, this._tagKeys = [], this._hasContext = !1;
  }
  write(e, a) {
    const n = e ?? {},
      t = {};
    for (const s of this._tagKeys) Object.hasOwn(n, s) || (t[s] = void 0);
    (this._tagKeys.length > 0 || Object.keys(n).length > 0) && this._scope.setTags({
      ...t,
      ...n
    }), this._tagKeys = Object.keys(n), (a !== void 0 || this._hasContext) && this._scope.setContext(this._contextName, a ?? null), this._hasContext = a !== void 0;
  }
};
function servingModuleTags(e) {
  const {
    identity: a
  } = e;
  return {
    module_version: a.version,
    module_channel: a.channel,
    serving: a.source === "installed" ? "module" : "static",
    ...(a.commit === void 0 ? {} : {
      module_commit: a.commit
    }),
    ...(a.built === void 0 ? {} : {
      module_built: a.built
    })
  };
}
var ExtHostAgentHostModuleSentryScope = class extends Disposable {
  constructor(e, a) {
    super(), this._writer = new AgentHostModuleScopeWriter(a, AGENT_HOST_MODULE_SENTRY_CONTEXT), this._write(e.servingModule), this._register(e.onDidChangeServingModule(n => this._write(n)));
  }
  _write(e) {
    this._writer.write(e === void 0 ? void 0 : servingModuleTags(e), e === void 0 ? void 0 : agentHostModuleSentryContext(e));
  }
};
function withAgentHostModuleTags(e, a) {
  return e === void 0 ? a : {
    ...servingModuleTags(e),
    ...a
  };
}
async function* failedFileRead(e) {
  throw e;
}
function fileReadFailure(e) {
  const {
      code: a,
      rawMessage: n
    } = isObject(e) ? e : {},
    t = isString(n) ? n : e instanceof Error ? e.message : String(e);
  return {
    kind: "failure",
    code: isNumber(a) && Number.isInteger(a) && a >= Code.Canceled && a <= Code.Unauthenticated ? a : Code.Unknown,
    message: t
  };
}
function isAgentHostSessionAlreadyExistsError(e) {
  return e instanceof Error && /agent host session already exists/i.test(e.message);
}
function parseWorkspaceCatalogEntry(e) {
  if (!isObject(e)) return;
  const a = e.workspacePaths,
    n = Array.isArray(a) ? a.filter(r => isString(r) && r.length > 0) : [];
  if (n.length === 0) return;
  const t = e.worktreeMainPath,
    s = e.displayPath;
  return {
    workspacePaths: n,
    ...(isString(t) && t.length > 0 ? {
      worktreeMainPath: t
    } : {}),
    ...(isString(s) && s.length > 0 ? {
      displayPath: s
    } : {})
  };
}
var MAX_UNACKNOWLEDGED_PUSH_BYTES = 256 * 1024,
  PushWindow = class {
    constructor(e) {
      this._maxBytes = e, this._inFlightBytes = 0, this._admission = Promise.resolve();
    }
    send(e, a) {
      const n = this._admission.then(() => this._waitForRoom(e));
      return this._admission = n, n.then(() => {
        const t = a();
        this._inFlightBytes += e;
        const s = () => {
          this._inFlightBytes -= e, this._onReply?.();
        };
        return t.then(s, s), {
          reply: t
        };
      });
    }
    async _waitForRoom(e) {
      for (; this._inFlightBytes > 0 && this._inFlightBytes + e > this._maxBytes;) await new Promise(a => this._onReply = a);
      this._onReply = void 0;
    }
  },
  ExtHostCursorAgentHost = class extends Disposable {
    constructor(e, a = getGlobalScope()) {
      super(), this._provider = new ControlledObservableValue(), this._pushWindow = new PushWindow(MAX_UNACKNOWLEDGED_PUSH_BYTES), this._runtime = new ControlledObservableValue(), this._activeStreams = new Map(), this._fileReads = new Map(), this._permissionsEmitters = this._register(new DisposableMap()), this._onAgentHostSessionCatalogTitleChanged = this._register(new Emitter()), this.onAgentHostSessionCatalogTitleChanged = this._onAgentHostSessionCatalogTitleChanged.event, this._onAgentHostSessionCatalogArchivedChanged = this._register(new Emitter()), this.onAgentHostSessionCatalogArchivedChanged = this._onAgentHostSessionCatalogArchivedChanged.event, this._onAgentHostSessionCatalogModelChanged = this._register(new Emitter()), this.onAgentHostSessionCatalogModelChanged = this._onAgentHostSessionCatalogModelChanged.event, this._onDidChangeServingModule = this._register(new Emitter()), this.onDidChangeServingModule = this._onDidChangeServingModule.event, this._proxy = e.getProxy(MainContext.MainThreadCursorAgentHost), this._moduleProxy = e.getProxy(MainContext.MainThreadAgentHostModule), this._register(new ExtHostAgentHostModuleSentryScope(this, a));
    }
    get servingModule() {
      return this._servingModule;
    }
    setAgentHostServingModule(e) {
      this._servingModule = e, this._onDidChangeServingModule.fire(e), this._moduleProxy.$setAgentHostServingModule(e);
    }
    registerAgentHostProvider(e) {
      this._provider.set(e), this._proxy.$registerAgentHostProvider(e.loop);
      const a = e.onDidChangePrivateInferenceCatalog?.(() => {
        this._proxy.$notifyAgentHostPrivateInferenceCatalogChanged?.();
      });
      return toDisposable(() => {
        a?.dispose(), this._provider.clear();
        for (const n of this._activeStreams.values()) n.cancel(), n.dispose();
        this._activeStreams.clear();
        for (const n of [...this._fileReads.keys()]) this._endFileRead(n);
        this._permissionsEmitters.clearAndDisposeAll(), this._proxy.$unregisterAgentHostProvider();
      });
    }
    registerAgentHostRuntime(e) {
      return this._runtime.set(e), toDisposable(() => {
        this._runtime.clear();
      });
    }
    acquireAgentHostRuntime() {
      return getValue(this._runtime);
    }
    async listAgentHostSessionCatalog(e) {
      const a = await this._proxy.$listAgentHostSessionCatalog(e),
        n = JSON.parse(a.toString());
      if (!Array.isArray(n)) return [];
      const t = [];
      for (const s of n) {
        if (!isObject(s)) continue;
        const r = s.sessionId;
        if (!isString(r) || r.length === 0) continue;
        const o = s.title,
          i = s.updatedAt,
          l = s.modelId,
          m = parseWorkspaceCatalogEntry(s.workspace);
        t.push({
          sessionId: r,
          ...(isString(o) && o.length > 0 ? {
            title: o
          } : {}),
          ...(isNumber(i) && Number.isFinite(i) ? {
            updatedAt: i
          } : {}),
          ...(isString(l) && l.length > 0 ? {
            modelId: l
          } : {}),
          ...(m === void 0 ? {} : {
            workspace: m
          })
        });
      }
      return t;
    }
    async listAgentHostWorkspaceCatalog() {
      const e = await this._proxy.$listAgentHostWorkspaceCatalog();
      if (e === void 0) return;
      const a = JSON.parse(e.toString());
      if (!Array.isArray(a)) return [];
      const n = [];
      for (const t of a) {
        const s = parseWorkspaceCatalogEntry(t);
        s !== void 0 && n.push(s);
      }
      return n;
    }
    async setAgentHostSessionTitle(e, a) {
      await (await getValue(this._provider)).setSessionTitle({
        sessionId: e,
        title: a
      });
    }
    projectAgentHostSessionTitle(e, a) {
      return this._proxy.$projectAgentHostSessionTitle(e, a);
    }
    ensureAgentHostSessionLoaded(e) {
      return this._proxy.$ensureAgentHostSessionLoaded(e);
    }
    hasAgentHostSessionCatalogEntry(e) {
      return this._proxy.$hasAgentHostSessionCatalogEntry(e);
    }
    async $createAgentHostSession(e) {
      return this._createAgentHostSession(e.value, !1);
    }
    async $hydrateAgentHostCatalogSession(e) {
      return this._createAgentHostSession(e.value, !0);
    }
    async _createAgentHostSession({
      request: e,
      initialHistory: a
    }, n) {
      const t = CreateAgentHostSessionRequest.fromBinary(e.buffer),
        s = t.sessionId,
        r = t.sessionOptions?.owningProject?.projectAgentId.trim(),
        o = t.sessionOptions?.owningProject?.projectName?.trim();
      s !== void 0 && !this._permissionsEmitters.has(s) && this._permissionsEmitters.set(s, new Emitter());
      const i = await getValue(this._provider),
        l = this._permissionsEmitters.get(s);
      if (l === void 0) throw new Error(`Failed to initialize permissions for agent-host session ${s}`);
      try {
        return VSBuffer.wrap(await i.createSession({
          sessionId: s,
          workspacePaths: t.sessionOptions?.workspacePaths ?? [],
          worktreeMainPath: t.sessionOptions?.worktreeMainPath,
          isGlassRoot: t.sessionOptions?.isGlassRoot,
          owningProject: r ? {
            projectAgentId: r,
            ...(o ? {
              projectName: o
            } : {})
          } : void 0,
          initialHistory: a?.buffer,
          readCurrentHistory: async () => (await this._proxy.$readAgentHostHistory(s))?.buffer ?? void 0,
          ...(n ? {
            catalogHydrate: !0
          } : {}),
          approvalHandler: async m => {
            const d = VSBuffer.fromString(JSON.stringify(m));
            return JSON.parse((await this._proxy.$requestAgentHostApproval(s, d)).toString());
          },
          mcpElicitationHandler: async (m, d, c, u) => {
            const _ = await this._proxy.$requestAgentHostMcpElicitation(s, VSBuffer.fromString(JSON.stringify({
              serverName: m,
              toolName: d,
              toolCallId: c,
              request: u
            })));
            return JSON.parse(_.toString());
          },
          fileChangeHandler: async m => {
            await this._proxy.$notifyAgentHostFileChange(s, VSBuffer.fromString(JSON.stringify(m)));
          },
          getPermissions: async () => JSON.parse((await this._proxy.$requestAgentHostPermissions(s)).toString()),
          getSavedModelParameters: async (m, d) => {
            const c = await this._proxy.$requestAgentHostSavedModelParameters(s, m, d),
              u = JSON.parse(c.toString());
            return u === null ? void 0 : u;
          },
          getRequiredGlobalCommands: async m => {
            const d = await this._proxy.$requestAgentHostRequiredGlobalCommands(s, {
                subagentType: m
              }),
              c = JSON.parse(d.toString());
            return c === null ? void 0 : c;
          },
          onDidChangePermissions: l.event,
          getBlob: async m => (await this._proxy.$getAgentHostBlob(s, VSBuffer.wrap(m)))?.buffer,
          setBlob: async ({
            blobId: m,
            blobData: d,
            locallyOnly: c
          }) => {
            const {
              reply: u
            } = await this._pushWindow.send(d.byteLength, () => this._proxy.$setAgentHostBlob(s, VSBuffer.wrap(m), VSBuffer.wrap(d), c));
            await u;
          },
          conversationSearchHandler: async m => (await this._proxy.$requestAgentHostConversationSearch(s, VSBuffer.wrap(m))).buffer,
          cloudSubagentBridge: {
            createOrResumeCloudSubagent: async (m, d) => this.withAbortSignal(d, c => this._proxy.$createOrResumeAgentHostCloudSubagent(s, VSBuffer.wrap(m), c)),
            runCloudSubagent: async (m, d, c) => this.withAbortSignal(c, async u => (await this._proxy.$runAgentHostCloudSubagent(s, m, VSBuffer.wrap(d), u)).buffer)
          },
          findSubagentForToolCall: async ({
            toolCallId: m,
            parentSessionId: d
          }) => (await this._proxy.$findAgentHostSubagentForToolCall(s, {
            toolCallId: m,
            parentSessionId: d
          })) ?? void 0,
          requestContextHandler: async (m, d) => (await this._proxy.$requestAgentHostRequestContext(s, VSBuffer.wrap(m), d))?.buffer ?? void 0
        }));
      } catch (m) {
        if (isAgentHostSessionAlreadyExistsError(m)) {
          try {
            const d = await this._proxy.$requestAgentHostPermissions(s);
            l.fire(JSON.parse(d.toString()));
          } catch {}
          throw m;
        }
        throw this._permissionsEmitters.get(s) === l ? this._permissionsEmitters.deleteAndDispose(s) : l.dispose(), m;
      }
    }
    async $listAgentHostSessions(e) {
      const a = await getValue(this._provider);
      return VSBuffer.wrap(await a.listSessions(e.buffer));
    }
    async $listAgentHostWorkspaces(e) {
      const a = await getValue(this._provider);
      return VSBuffer.wrap(await a.listWorkspaces(e.buffer));
    }
    async $sendAgentHostMessage(e, a) {
      const n = await getValue(this._provider);
      return VSBuffer.wrap(await n.sendMessage(e.buffer, a));
    }
    async $sendAgentHostAction(e, a) {
      const n = await getValue(this._provider);
      return VSBuffer.wrap(await n.sendAction(e.buffer, a));
    }
    async $offerAgentHostRequestContextOverlay(e, a) {
      await (await getValue(this._provider)).offerRequestContextOverlay?.(e, a.buffer);
    }
    async $deleteAgentHostSession(e) {
      const a = DeleteAgentHostSessionRequest.fromBinary(e.buffer).sessionId;
      this._permissionsEmitters.deleteAndDispose(a);
      const n = await getValue(this._provider);
      return VSBuffer.wrap(await n.deleteSession(e.buffer));
    }
    async $interruptAgentHostTurn(e) {
      const a = await getValue(this._provider);
      return VSBuffer.wrap(await a.interruptTurn(e.buffer));
    }
    async $cancelQueuedAgentHostTurn(e) {
      const a = await getValue(this._provider);
      return VSBuffer.wrap(await a.cancelQueuedTurn(e.buffer));
    }
    async $respondToAgentHostInteraction(e) {
      const a = await getValue(this._provider);
      if (a.respondToInteraction === void 0) throw new Error("The registered agent-host provider does not support interaction responses");
      return VSBuffer.wrap(await a.respondToInteraction(e.buffer));
    }
    async $abortAgentHostBackgroundWork(e) {
      const a = await getValue(this._provider);
      return VSBuffer.wrap(await a.abortBackgroundWork(e.buffer));
    }
    async $abortAllAgentHostBackgroundWork(e) {
      const a = await getValue(this._provider);
      return VSBuffer.wrap(await a.abortAllBackgroundWork(e.buffer));
    }
    async $getAgentHostSessionBlobs(e) {
      const a = await getValue(this._provider);
      return VSBuffer.wrap(await a.getSessionBlobs(e.buffer));
    }
    async $openAgentHostFileRead(e, a) {
      const n = {
        iterator: void 0,
        cancellation: new CancellationTokenSource()
      };
      this._fileReads.set(a, n);
      const t = await raceCancellation(getValue(this._provider), n.cancellation.token);
      t === void 0 || this._fileReads.get(a) !== n || (n.iterator = t.readFile === void 0 ? failedFileRead(new ConnectError("The registered agent-host provider does not read files", Code.Unimplemented)) : t.readFile(e.buffer, n.cancellation.token)[Symbol.asyncIterator]());
    }
    async $pullAgentHostFileRead(e) {
      const a = this._fileReads.get(e);
      if (a?.iterator === void 0) return new SerializableObjectWithBuffers({
        kind: "failure",
        code: Code.Canceled,
        message: "Agent host file read is closed"
      });
      try {
        const n = await a.iterator.next();
        return n.done ? (this._endFileRead(e), new SerializableObjectWithBuffers({
          kind: "end"
        })) : new SerializableObjectWithBuffers({
          kind: "chunk",
          chunk: VSBuffer.wrap(n.value)
        });
      } catch (n) {
        return this._endFileRead(e), new SerializableObjectWithBuffers(fileReadFailure(n));
      }
    }
    $closeAgentHostFileRead(e) {
      this._endFileRead(e);
    }
    _endFileRead(e) {
      const a = this._fileReads.get(e);
      a !== void 0 && (this._fileReads.delete(e), a.cancellation.cancel(), a.iterator?.return?.()?.catch(() => {}), a.cancellation.dispose());
    }
    async $setAgentHostSessionTitle(e, a) {
      await (await getValue(this._provider)).setSessionTitle({
        sessionId: e,
        title: a
      });
    }
    async $fetchAgentHostPrivateInferenceCatalog() {
      return (await getValue(this._provider)).fetchPrivateInferenceCatalog?.();
    }
    async $fetchAgentHostPromptQualityReport(e) {
      return (await getValue(this._provider)).fetchPromptQualityReport?.(e);
    }
    async $generateAgentHostPrivateInferenceChatTitle(e, a) {
      return (await getValue(this._provider)).generatePrivateInferenceChatTitle?.(e, a);
    }
    async $forkAgentHostSession(e, a) {
      const n = await getValue(this._provider);
      return n.forkSession === void 0 ? !1 : n.forkSession({
        parentSessionId: e.parentSessionId,
        sessionId: e.sessionId,
        history: a.buffer
      });
    }
    $notifyAgentHostSessionCatalogTitleChanged(e, a) {
      e && this._onAgentHostSessionCatalogTitleChanged.fire({
        sessionId: e,
        title: a
      });
    }
    $notifyAgentHostSessionCatalogArchivedChanged(e, a) {
      e && this._onAgentHostSessionCatalogArchivedChanged.fire({
        sessionId: e,
        isArchived: a
      });
    }
    $notifyAgentHostSessionCatalogModelChanged(e, a) {
      e && this._onAgentHostSessionCatalogModelChanged.fire({
        sessionId: e,
        modelId: a
      });
    }
    async $watchAgentHostSessions(e, a, n) {
      this.startStream("watchSessions", e, a, n, async (t, s, r) => {
        for await (const o of t.watchSessions(s, r)) await this._pushStreamChunk(o, a, r);
      });
    }
    async $watchAgentHostSessionInteractions(e, a, n) {
      this.startStream("watchSessionInteractions", e, a, n, async (t, s, r) => {
        for await (const o of t.watchSessionInteractions(s, r)) await this._pushStreamChunk(o, a, r);
      });
    }
    async $watchAgentHostSessionBackgroundWork(e, a, n) {
      this.startStream("watchSessionBackgroundWork", e, a, n, async (t, s, r) => {
        for await (const o of t.watchSessionBackgroundWork(s, r)) await this._pushStreamChunk(o, a, r);
      });
    }
    async $watchAgentHostSessionTurnLifecycle(e, a, n) {
      this.startStream("watchSessionTurnLifecycle", e, a, n, async (t, s, r) => {
        for await (const o of t.watchSessionTurnLifecycle(s, r)) await this._pushStreamChunk(o, a, r);
      });
    }
    async $watchAgentHostTurns(e, a) {
      this.startStream("watchTurns", VSBuffer.alloc(0), e, a, async (n, t, s) => {
        for await (const r of n.watchTurns(s)) await this._pushStreamChunk(r, e, s);
      });
    }
    async $attachAgentHostSession(e, a, n) {
      this.startStream("attachSession", e, a, n, async (t, s, r) => {
        for await (const o of t.attachSession(s, r)) await this._pushStreamChunk(o, a, r);
      });
    }
    async _pushStreamChunk(e, a, n) {
      await this._pushWindow.send(e.byteLength, async () => {
        n.isCancellationRequested || (await this._proxy.$pushAgentHostProviderStreamChunk(VSBuffer.wrap(e), a));
      });
    }
    $cancelAgentHostProviderStream(e) {
      const a = this._activeStreams.get(e);
      a !== void 0 && a.cancel();
    }
    async $onAgentHostPermissionsChanged(e, a) {
      const n = JSON.parse(a.toString()),
        t = this._permissionsEmitters.get(e);
      t && t.fire(n);
      const s = this._provider.getState(),
        r = s.state === "fulfilled" ? s.value : void 0;
      r?.flushPermissionPush !== void 0 && (await r.flushPermissionPush(e));
    }
    async withAbortSignal(e, a) {
      const n = cancellationTokenSourceFromAbortSignal(e);
      try {
        return await a(n.token);
      } finally {
        n.dispose();
      }
    }
    async startStream(e, a, n, t, s) {
      const r = await getValue(this._provider),
        o = new CancellationTokenSource(),
        i = t.onCancellationRequested(() => o.cancel());
      this._activeStreams.set(n, o), (async () => {
        try {
          await s(r, a.buffer, o.token), await this._proxy.$endAgentHostProviderStream(n);
        } catch (l) {
          if (o.token.isCancellationRequested) {
            await this._proxy.$endAgentHostProviderStream(n);
            return;
          }
          await this._proxy.$endAgentHostProviderStreamError(n, l instanceof Error ? l.message : String(l));
        } finally {
          this._activeStreams.delete(n), disposeAll(i, o);
        }
      })();
    }
  },
  ExtHostAgentHostTurns = class {
    constructor(e) {
      this._onDidStartTurn = new Emitter(), this._onDidEndTurn = new Emitter(), this.isWatching = !1, this.watchers = 0, this.proxy = e.getProxy(MainContext.MainThreadAgentHostTurns);
    }
    createWatcher() {
      const e = new DisposableStore(),
        a = e.add(new Emitter()),
        n = e.add(new Emitter());
      e.add(this._onDidStartTurn.event(s => a.fire(s))), e.add(this._onDidEndTurn.event(s => n.fire(s))), this.watchers++ === 0 && this.proxy.$startWatchingAgentHostTurns();
      const t = this;
      return {
        get isWatching() {
          return !e.isDisposed && t.isWatching;
        },
        onDidStartTurn: a.event,
        onDidEndTurn: n.event,
        dispose: () => {
          e.isDisposed || (e.dispose(), --this.watchers === 0 && (this.isWatching = !1, this.proxy.$stopWatchingAgentHostTurns()));
        }
      };
    }
    $acceptAgentHostTurnsWatching(e) {
      this.watchers > 0 && (this.isWatching = e);
    }
    $acceptAgentHostTurnStarted(e) {
      this._onDidStartTurn.fire({
        sessionId: e.sessionId,
        turnId: e.turnId
      });
    }
    $acceptAgentHostTurnEnded(e) {
      this._onDidEndTurn.fire({
        sessionId: e.sessionId,
        turnId: e.turnId
      });
    }
  },
  ExtHostCursorExplorerProviderService = class {
    constructor(e, a) {
      this._logService = a, this._explorerProviderOv = new ControlledObservableValue(), this._proxy = e.getProxy(MainContext.MainThreadCursorExplorerProviderService), this._logService.debug("[ExtHostCursorExplorerProviderService] Initialized");
    }
    registerExplorerProvider(e) {
      const a = this._explorerProviderOv.set(e);
      return this._proxy.$registerExplorerProvider().then(() => {
        this._logService.info("[ExtHostCursorExplorerProviderService] Main thread provider registration acknowledged");
      }).catch(n => {
        this._logService.error("[ExtHostCursorExplorerProviderService] Main thread provider registration failed", n);
      }), this._logService.info("[ExtHostCursorExplorerProviderService] ExplorerProvider registered in ext host"), toDisposable(() => {
        a.dispose(), this._proxy.$unregisterExplorerProvider().then(() => {
          this._logService.info("[ExtHostCursorExplorerProviderService] Main thread provider unregistration acknowledged");
        }).catch(n => {
          this._logService.error("[ExtHostCursorExplorerProviderService] Main thread provider unregistration failed", n);
        }), this._logService.info("[ExtHostCursorExplorerProviderService] ExplorerProvider unregistered in ext host");
      });
    }
    async $findRepositories(e, a) {
      this._explorerProviderOv.getState().state === "pending" && this._logService.warn("[ExtHostCursorExplorerProviderService] findRepositories waiting for ext host provider registration", e), this._logService.info("[ExtHostCursorExplorerProviderService] findRepositories request", e);
      const t = await getValue(this._explorerProviderOv),
        s = new AbortController(),
        r = a.onCancellationRequested(o => {
          s.abort(o ?? new Error("Explorer provider request cancelled"));
        });
      a.isCancellationRequested && s.abort(new Error("Explorer provider request cancelled"));
      try {
        const o = await t({
          ...e,
          signal: s.signal
        });
        return this._logService.info("[ExtHostCursorExplorerProviderService] findRepositories response", {
          count: o.length
        }), o;
      } finally {
        r.dispose();
      }
    }
  },
  exports = {},
  module2 = {
    exports
  };