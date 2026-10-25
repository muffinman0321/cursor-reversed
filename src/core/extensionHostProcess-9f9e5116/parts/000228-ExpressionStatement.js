Xo._CURSOR_RULES_BATCH_MAX_BYTES = 512 * 1024, Xo._CURSOR_RULES_BATCH_DELAY_MS = 1500, Xo._AGENT_SKILLS_BATCH_MAX_BYTES = 512 * 1024, Xo._AGENT_SKILLS_BATCH_DELAY_MS = 1500, Xo.LIVE_REQUEST_TRACE_FLUSH_INTERVAL_MS = 250, Xo.LIVE_REQUEST_TRACE_MAX_BUFFER = 5e3, Xo._agentExecCancelledBeforeStartMaxEntries = 1024, Xo._MAX_SUBAGENTS_PAYLOAD_BYTES = 30 * 1024 * 1024;
var Kot = Xo;
T(), T();
var $ot = "agent_host_module";
function zot(e) {
  const {
    identity: n
  } = e;
  return {
    version: n.version,
    generation: n.generation,
    source: n.source,
    channel: n.channel,
    ...(n.commit === void 0 ? {} : {
      commit: n.commit
    }),
    ...(n.built === void 0 ? {} : {
      built: n.built
    }),
    cause: e.cause,
    since: e.since
  };
}
var Yot = class {
  constructor(e, n) {
    this._scope = e, this._contextName = n, this._tagKeys = [], this._hasContext = !1;
  }
  write(e, n) {
    const a = e ?? {},
      r = {};
    for (const s of this._tagKeys) Object.hasOwn(a, s) || (r[s] = void 0);
    (this._tagKeys.length > 0 || Object.keys(a).length > 0) && this._scope.setTags({
      ...r,
      ...a
    }), this._tagKeys = Object.keys(a), (n !== void 0 || this._hasContext) && this._scope.setContext(this._contextName, n ?? null), this._hasContext = n !== void 0;
  }
};
function Dce(e) {
  const {
    identity: n
  } = e;
  return {
    module_version: n.version,
    module_channel: n.channel,
    serving: n.source === "installed" ? "module" : "static",
    ...(n.commit === void 0 ? {} : {
      module_commit: n.commit
    }),
    ...(n.built === void 0 ? {} : {
      module_built: n.built
    })
  };
}
var jot = class extends pe {
  constructor(e, n) {
    super(), this._writer = new Yot(n, $ot), this._write(e.servingModule), this._register(e.onDidChangeServingModule(a => this._write(a)));
  }
  _write(e) {
    this._writer.write(e === void 0 ? void 0 : Dce(e), e === void 0 ? void 0 : zot(e));
  }
};
function Xot(e, n) {
  return e === void 0 ? n : {
    ...Dce(e),
    ...n
  };
}
T();
async function* Jot(e) {
  throw e;
}
function Qot(e) {
  const {
      code: n,
      rawMessage: a
    } = Hn(e) ? e : {},
    r = Ke(a) ? a : e instanceof Error ? e.message : String(e);
  return {
    kind: "failure",
    code: Ht(n) && Number.isInteger(n) && n >= Dt.Canceled && n <= Dt.Unauthenticated ? n : Dt.Unknown,
    message: r
  };
}
function Zot(e) {
  return e instanceof Error && /agent host session already exists/i.test(e.message);
}
function Uce(e) {
  if (!Hn(e)) return;
  const n = e.workspacePaths,
    a = Array.isArray(n) ? n.filter(o => Ke(o) && o.length > 0) : [];
  if (a.length === 0) return;
  const r = e.worktreeMainPath,
    s = e.displayPath;
  return {
    workspacePaths: a,
    ...(Ke(r) && r.length > 0 ? {
      worktreeMainPath: r
    } : {}),
    ...(Ke(s) && s.length > 0 ? {
      displayPath: s
    } : {})
  };
}
var eit = 256 * 1024,
  nit = class {
    constructor(e) {
      this._maxBytes = e, this._inFlightBytes = 0, this._admission = Promise.resolve();
    }
    send(e, n) {
      const a = this._admission.then(() => this._waitForRoom(e));
      return this._admission = a, a.then(() => {
        const r = n();
        this._inFlightBytes += e;
        const s = () => {
          this._inFlightBytes -= e, this._onReply?.();
        };
        return r.then(s, s), {
          reply: r
        };
      });
    }
    async _waitForRoom(e) {
      for (; this._inFlightBytes > 0 && this._inFlightBytes + e > this._maxBytes;) await new Promise(n => this._onReply = n);
      this._onReply = void 0;
    }
  },
  ait = class extends pe {
    constructor(e, n = P5()) {
      super(), this._provider = new tr(), this._pushWindow = new nit(eit), this._runtime = new tr(), this._activeStreams = new Map(), this._fileReads = new Map(), this._permissionsEmitters = this._register(new Er()), this._onAgentHostSessionCatalogTitleChanged = this._register(new w()), this.onAgentHostSessionCatalogTitleChanged = this._onAgentHostSessionCatalogTitleChanged.event, this._onAgentHostSessionCatalogArchivedChanged = this._register(new w()), this.onAgentHostSessionCatalogArchivedChanged = this._onAgentHostSessionCatalogArchivedChanged.event, this._onAgentHostSessionCatalogModelChanged = this._register(new w()), this.onAgentHostSessionCatalogModelChanged = this._onAgentHostSessionCatalogModelChanged.event, this._onDidChangeServingModule = this._register(new w()), this.onDidChangeServingModule = this._onDidChangeServingModule.event, this._proxy = e.getProxy(Te.MainThreadCursorAgentHost), this._moduleProxy = e.getProxy(Te.MainThreadAgentHostModule), this._register(new jot(this, n));
    }
    get servingModule() {
      return this._servingModule;
    }
    setAgentHostServingModule(e) {
      this._servingModule = e, this._onDidChangeServingModule.fire(e), this._moduleProxy.$setAgentHostServingModule(e);
    }
    registerAgentHostProvider(e) {
      this._provider.set(e), this._proxy.$registerAgentHostProvider(e.loop);
      const n = e.onDidChangePrivateInferenceCatalog?.(() => {
        this._proxy.$notifyAgentHostPrivateInferenceCatalogChanged?.();
      });
      return de(() => {
        n?.dispose(), this._provider.clear();
        for (const a of this._activeStreams.values()) a.cancel(), a.dispose();
        this._activeStreams.clear();
        for (const a of [...this._fileReads.keys()]) this._endFileRead(a);
        this._permissionsEmitters.clearAndDisposeAll(), this._proxy.$unregisterAgentHostProvider();
      });
    }
    registerAgentHostRuntime(e) {
      return this._runtime.set(e), de(() => {
        this._runtime.clear();
      });
    }
    acquireAgentHostRuntime() {
      return nn(this._runtime);
    }
    async listAgentHostSessionCatalog(e) {
      const n = await this._proxy.$listAgentHostSessionCatalog(e),
        a = JSON.parse(n.toString());
      if (!Array.isArray(a)) return [];
      const r = [];
      for (const s of a) {
        if (!Hn(s)) continue;
        const o = s.sessionId;
        if (!Ke(o) || o.length === 0) continue;
        const i = s.title,
          l = s.updatedAt,
          m = s.modelId,
          d = Uce(s.workspace);
        r.push({
          sessionId: o,
          ...(Ke(i) && i.length > 0 ? {
            title: i
          } : {}),
          ...(Ht(l) && Number.isFinite(l) ? {
            updatedAt: l
          } : {}),
          ...(Ke(m) && m.length > 0 ? {
            modelId: m
          } : {}),
          ...(d === void 0 ? {} : {
            workspace: d
          })
        });
      }
      return r;
    }
    async listAgentHostWorkspaceCatalog() {
      const e = await this._proxy.$listAgentHostWorkspaceCatalog();
      if (e === void 0) return;
      const n = JSON.parse(e.toString());
      if (!Array.isArray(n)) return [];
      const a = [];
      for (const r of n) {
        const s = Uce(r);
        s !== void 0 && a.push(s);
      }
      return a;
    }
    async setAgentHostSessionTitle(e, n) {
      await (await nn(this._provider)).setSessionTitle({
        sessionId: e,
        title: n
      });
    }
    projectAgentHostSessionTitle(e, n) {
      return this._proxy.$projectAgentHostSessionTitle(e, n);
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
      initialHistory: n
    }, a) {
      const r = qj.fromBinary(e.buffer),
        s = r.sessionId,
        o = r.sessionOptions?.owningProject?.projectAgentId.trim(),
        i = r.sessionOptions?.owningProject?.projectName?.trim();
      s !== void 0 && !this._permissionsEmitters.has(s) && this._permissionsEmitters.set(s, new w());
      const l = await nn(this._provider),
        m = this._permissionsEmitters.get(s);
      if (m === void 0) throw new Error(`Failed to initialize permissions for agent-host session ${s}`);
      try {
        return $.wrap(await l.createSession({
          sessionId: s,
          workspacePaths: r.sessionOptions?.workspacePaths ?? [],
          worktreeMainPath: r.sessionOptions?.worktreeMainPath,
          isGlassRoot: r.sessionOptions?.isGlassRoot,
          owningProject: o ? {
            projectAgentId: o,
            ...(i ? {
              projectName: i
            } : {})
          } : void 0,
          initialHistory: n?.buffer,
          readCurrentHistory: async () => (await this._proxy.$readAgentHostHistory(s))?.buffer ?? void 0,
          ...(a ? {
            catalogHydrate: !0
          } : {}),
          approvalHandler: async d => {
            const u = $.fromString(JSON.stringify(d));
            return JSON.parse((await this._proxy.$requestAgentHostApproval(s, u)).toString());
          },
          mcpElicitationHandler: async (d, u, p, _) => {
            const g = await this._proxy.$requestAgentHostMcpElicitation(s, $.fromString(JSON.stringify({
              serverName: d,
              toolName: u,
              toolCallId: p,
              request: _
            })));
            return JSON.parse(g.toString());
          },
          fileChangeHandler: async d => {
            await this._proxy.$notifyAgentHostFileChange(s, $.fromString(JSON.stringify(d)));
          },
          getPermissions: async () => JSON.parse((await this._proxy.$requestAgentHostPermissions(s)).toString()),
          getSavedModelParameters: async (d, u) => {
            const p = await this._proxy.$requestAgentHostSavedModelParameters(s, d, u),
              _ = JSON.parse(p.toString());
            return _ === null ? void 0 : _;
          },
          getRequiredGlobalCommands: async d => {
            const u = await this._proxy.$requestAgentHostRequiredGlobalCommands(s, {
                subagentType: d
              }),
              p = JSON.parse(u.toString());
            return p === null ? void 0 : p;
          },
          onDidChangePermissions: m.event,
          getBlob: async d => (await this._proxy.$getAgentHostBlob(s, $.wrap(d)))?.buffer,
          setBlob: async ({
            blobId: d,
            blobData: u,
            locallyOnly: p
          }) => {
            const {
              reply: _
            } = await this._pushWindow.send(u.byteLength, () => this._proxy.$setAgentHostBlob(s, $.wrap(d), $.wrap(u), p));
            await _;
          },
          conversationSearchHandler: async d => (await this._proxy.$requestAgentHostConversationSearch(s, $.wrap(d))).buffer,
          cloudSubagentBridge: {
            createOrResumeCloudSubagent: async (d, u) => this.withAbortSignal(u, p => this._proxy.$createOrResumeAgentHostCloudSubagent(s, $.wrap(d), p)),
            runCloudSubagent: async (d, u, p) => this.withAbortSignal(p, async _ => (await this._proxy.$runAgentHostCloudSubagent(s, d, $.wrap(u), _)).buffer)
          },
          findSubagentForToolCall: async ({
            toolCallId: d,
            parentSessionId: u
          }) => (await this._proxy.$findAgentHostSubagentForToolCall(s, {
            toolCallId: d,
            parentSessionId: u
          })) ?? void 0,
          requestContextHandler: async (d, u) => (await this._proxy.$requestAgentHostRequestContext(s, $.wrap(d), u))?.buffer ?? void 0
        }));
      } catch (d) {
        if (Zot(d)) {
          try {
            const u = await this._proxy.$requestAgentHostPermissions(s);
            m.fire(JSON.parse(u.toString()));
          } catch {}
          throw d;
        }
        throw this._permissionsEmitters.get(s) === m ? this._permissionsEmitters.deleteAndDispose(s) : m.dispose(), d;
      }
    }
    async $listAgentHostSessions(e) {
      const n = await nn(this._provider);
      return $.wrap(await n.listSessions(e.buffer));
    }
    async $listAgentHostWorkspaces(e) {
      const n = await nn(this._provider);
      return $.wrap(await n.listWorkspaces(e.buffer));
    }
    async $sendAgentHostMessage(e, n) {
      const a = await nn(this._provider);
      return $.wrap(await a.sendMessage(e.buffer, n));
    }
    async $sendAgentHostAction(e, n) {
      const a = await nn(this._provider);
      return $.wrap(await a.sendAction(e.buffer, n));
    }
    async $offerAgentHostRequestContextOverlay(e, n) {
      await (await nn(this._provider)).offerRequestContextOverlay?.(e, n.buffer);
    }
    async $deleteAgentHostSession(e) {
      const n = Vj.fromBinary(e.buffer).sessionId;
      this._permissionsEmitters.deleteAndDispose(n);
      const a = await nn(this._provider);
      return $.wrap(await a.deleteSession(e.buffer));
    }
    async $interruptAgentHostTurn(e) {
      const n = await nn(this._provider);
      return $.wrap(await n.interruptTurn(e.buffer));
    }
    async $cancelQueuedAgentHostTurn(e) {
      const n = await nn(this._provider);
      return $.wrap(await n.cancelQueuedTurn(e.buffer));
    }
    async $respondToAgentHostInteraction(e) {
      const n = await nn(this._provider);
      if (n.respondToInteraction === void 0) throw new Error("The registered agent-host provider does not support interaction responses");
      return $.wrap(await n.respondToInteraction(e.buffer));
    }
    async $abortAgentHostBackgroundWork(e) {
      const n = await nn(this._provider);
      return $.wrap(await n.abortBackgroundWork(e.buffer));
    }
    async $abortAllAgentHostBackgroundWork(e) {
      const n = await nn(this._provider);
      return $.wrap(await n.abortAllBackgroundWork(e.buffer));
    }
    async $getAgentHostSessionBlobs(e) {
      const n = await nn(this._provider);
      return $.wrap(await n.getSessionBlobs(e.buffer));
    }
    async $openAgentHostFileRead(e, n) {
      const a = {
        iterator: void 0,
        cancellation: new on()
      };
      this._fileReads.set(n, a);
      const r = await ufe(nn(this._provider), a.cancellation.token);
      r === void 0 || this._fileReads.get(n) !== a || (a.iterator = r.readFile === void 0 ? Jot(new VT("The registered agent-host provider does not read files", Dt.Unimplemented)) : r.readFile(e.buffer, a.cancellation.token)[Symbol.asyncIterator]());
    }
    async $pullAgentHostFileRead(e) {
      const n = this._fileReads.get(e);
      if (n?.iterator === void 0) return new Aa({
        kind: "failure",
        code: Dt.Canceled,
        message: "Agent host file read is closed"
      });
      try {
        const a = await n.iterator.next();
        return a.done ? (this._endFileRead(e), new Aa({
          kind: "end"
        })) : new Aa({
          kind: "chunk",
          chunk: $.wrap(a.value)
        });
      } catch (a) {
        return this._endFileRead(e), new Aa(Qot(a));
      }
    }
    $closeAgentHostFileRead(e) {
      this._endFileRead(e);
    }
    _endFileRead(e) {
      const n = this._fileReads.get(e);
      n !== void 0 && (this._fileReads.delete(e), n.cancellation.cancel(), n.iterator?.return?.()?.catch(() => {}), n.cancellation.dispose());
    }
    async $setAgentHostSessionTitle(e, n) {
      await (await nn(this._provider)).setSessionTitle({
        sessionId: e,
        title: n
      });
    }
    async $fetchAgentHostPrivateInferenceCatalog() {
      return (await nn(this._provider)).fetchPrivateInferenceCatalog?.();
    }
    async $fetchAgentHostPromptQualityReport(e) {
      return (await nn(this._provider)).fetchPromptQualityReport?.(e);
    }
    async $generateAgentHostPrivateInferenceChatTitle(e, n) {
      return (await nn(this._provider)).generatePrivateInferenceChatTitle?.(e, n);
    }
    async $forkAgentHostSession(e, n) {
      const a = await nn(this._provider);
      return a.forkSession === void 0 ? !1 : a.forkSession({
        parentSessionId: e.parentSessionId,
        sessionId: e.sessionId,
        history: n.buffer
      });
    }
    $notifyAgentHostSessionCatalogTitleChanged(e, n) {
      e && this._onAgentHostSessionCatalogTitleChanged.fire({
        sessionId: e,
        title: n
      });
    }
    $notifyAgentHostSessionCatalogArchivedChanged(e, n) {
      e && this._onAgentHostSessionCatalogArchivedChanged.fire({
        sessionId: e,
        isArchived: n
      });
    }
    $notifyAgentHostSessionCatalogModelChanged(e, n) {
      e && this._onAgentHostSessionCatalogModelChanged.fire({
        sessionId: e,
        modelId: n
      });
    }
    async $watchAgentHostSessions(e, n, a) {
      this.startStream("watchSessions", e, n, a, async (r, s, o) => {
        for await (const i of r.watchSessions(s, o)) await this._pushStreamChunk(i, n, o);
      });
    }
    async $watchAgentHostSessionInteractions(e, n, a) {
      this.startStream("watchSessionInteractions", e, n, a, async (r, s, o) => {
        for await (const i of r.watchSessionInteractions(s, o)) await this._pushStreamChunk(i, n, o);
      });
    }
    async $watchAgentHostSessionBackgroundWork(e, n, a) {
      this.startStream("watchSessionBackgroundWork", e, n, a, async (r, s, o) => {
        for await (const i of r.watchSessionBackgroundWork(s, o)) await this._pushStreamChunk(i, n, o);
      });
    }
    async $watchAgentHostSessionTurnLifecycle(e, n, a) {
      this.startStream("watchSessionTurnLifecycle", e, n, a, async (r, s, o) => {
        for await (const i of r.watchSessionTurnLifecycle(s, o)) await this._pushStreamChunk(i, n, o);
      });
    }
    async $watchAgentHostTurns(e, n) {
      this.startStream("watchTurns", $.alloc(0), e, n, async (a, r, s) => {
        for await (const o of a.watchTurns(s)) await this._pushStreamChunk(o, e, s);
      });
    }
    async $attachAgentHostSession(e, n, a) {
      this.startStream("attachSession", e, n, a, async (r, s, o) => {
        for await (const i of r.attachSession(s, o)) await this._pushStreamChunk(i, n, o);
      });
    }
    async _pushStreamChunk(e, n, a) {
      await this._pushWindow.send(e.byteLength, async () => {
        a.isCancellationRequested || (await this._proxy.$pushAgentHostProviderStreamChunk($.wrap(e), n));
      });
    }
    $cancelAgentHostProviderStream(e) {
      const n = this._activeStreams.get(e);
      n !== void 0 && n.cancel();
    }
    async $onAgentHostPermissionsChanged(e, n) {
      const a = JSON.parse(n.toString()),
        r = this._permissionsEmitters.get(e);
      r && r.fire(a);
      const s = this._provider.getState(),
        o = s.state === "fulfilled" ? s.value : void 0;
      o?.flushPermissionPush !== void 0 && (await o.flushPermissionPush(e));
    }
    async withAbortSignal(e, n) {
      const a = Uve(e);
      try {
        return await n(a.token);
      } finally {
        a.dispose();
      }
    }
    async startStream(e, n, a, r, s) {
      const o = await nn(this._provider),
        i = new on(),
        l = r.onCancellationRequested(() => i.cancel());
      this._activeStreams.set(a, i), (async () => {
        try {
          await s(o, n.buffer, i.token), await this._proxy.$endAgentHostProviderStream(a);
        } catch (m) {
          if (i.token.isCancellationRequested) {
            await this._proxy.$endAgentHostProviderStream(a);
            return;
          }
          await this._proxy.$endAgentHostProviderStreamError(a, m instanceof Error ? m.message : String(m));
        } finally {
          this._activeStreams.delete(a), CB(l, i);
        }
      })();
    }
  };
T();
var tit = class {
  constructor(e) {
    this._onDidStartTurn = new w(), this._onDidEndTurn = new w(), this.isWatching = !1, this.watchers = 0, this.proxy = e.getProxy(Te.MainThreadAgentHostTurns);
  }
  createWatcher() {
    const e = new ke(),
      n = e.add(new w()),
      a = e.add(new w());
    e.add(this._onDidStartTurn.event(s => n.fire(s))), e.add(this._onDidEndTurn.event(s => a.fire(s))), this.watchers++ === 0 && this.proxy.$startWatchingAgentHostTurns();
    const r = this;
    return {
      get isWatching() {
        return !e.isDisposed && r.isWatching;
      },
      onDidStartTurn: n.event,
      onDidEndTurn: a.event,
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
};
T();
var rit = class {
  constructor(e, n) {
    this._logService = n, this._explorerProviderOv = new tr(), this._proxy = e.getProxy(Te.MainThreadCursorExplorerProviderService), this._logService.debug("[ExtHostCursorExplorerProviderService] Initialized");
  }
  registerExplorerProvider(e) {
    const n = this._explorerProviderOv.set(e);
    return this._proxy.$registerExplorerProvider().then(() => {
      this._logService.info("[ExtHostCursorExplorerProviderService] Main thread provider registration acknowledged");
    }).catch(a => {
      this._logService.error("[ExtHostCursorExplorerProviderService] Main thread provider registration failed", a);
    }), this._logService.info("[ExtHostCursorExplorerProviderService] ExplorerProvider registered in ext host"), de(() => {
      n.dispose(), this._proxy.$unregisterExplorerProvider().then(() => {
        this._logService.info("[ExtHostCursorExplorerProviderService] Main thread provider unregistration acknowledged");
      }).catch(a => {
        this._logService.error("[ExtHostCursorExplorerProviderService] Main thread provider unregistration failed", a);
      }), this._logService.info("[ExtHostCursorExplorerProviderService] ExplorerProvider unregistered in ext host");
    });
  }
  async $findRepositories(e, n) {
    this._explorerProviderOv.getState().state === "pending" && this._logService.warn("[ExtHostCursorExplorerProviderService] findRepositories waiting for ext host provider registration", e), this._logService.info("[ExtHostCursorExplorerProviderService] findRepositories request", e);
    const r = await nn(this._explorerProviderOv),
      s = new AbortController(),
      o = n.onCancellationRequested(i => {
        s.abort(i ?? new Error("Explorer provider request cancelled"));
      });
    n.isCancellationRequested && s.abort(new Error("Explorer provider request cancelled"));
    try {
      const i = await r({
        ...e,
        signal: s.signal
      });
      return this._logService.info("[ExtHostCursorExplorerProviderService] findRepositories response", {
        count: i.length
      }), i;
    } finally {
      o.dispose();
    }
  }
};
T(), T(), T(), T();
var sI = {},
  cn = {
    exports: sI
  };