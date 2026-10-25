function dHE(t) {
  switch (t) {
    case nri.SYSTEM:
      return "system";
    case nri.WORKSPACE:
      return "workspace";
    case nri.UNSPECIFIED:
    default:
      return;
  }
}
function hHE(t, e) {
  const n = "[_convertSandboxPolicy]",
    i = dHE(t?.readBoundary);
  if (e.debug(`${n} input policy: ${JSON.stringify({
    type: t?.type,
    typeString: t?.type !== void 0 ? wtt[t.type] : void 0,
    networkAccess: t?.networkAccess,
    skipStatsigDefaults: t?.skipStatsigDefaults,
    additionalReadwritePaths: t?.additionalReadwritePaths,
    additionalReadonlyPaths: t?.additionalReadonlyPaths,
    hasIgnoreMapping: !!t?.ignoreMapping,
    debugOutputDir: t?.debugOutputDir,
    readBoundary: i,
    additionalReadPaths: t?.additionalReadPaths
  })}`), !t) {
    e.debug(`${n} No policy, returning undefined`);
    return;
  }
  let r;
  if (t.ignoreMapping) try {
    r = JSON.stringify(t.ignoreMapping);
  } catch (o) {
    e.warn("[MainThreadShellExec] Failed to serialize ignoreMapping:", o);
  }
  const s = {
    type: wtt[t.type],
    networkAccess: t.networkAccess,
    skipStatsigDefaults: t.skipStatsigDefaults,
    additionalReadwritePaths: t.additionalReadwritePaths ?? [],
    additionalReadonlyPaths: t.additionalReadonlyPaths ?? [],
    ignoreMappingJson: r,
    debugOutputDir: t.debugOutputDir,
    readBoundary: i,
    additionalReadPaths: i === "workspace" ? t.additionalReadPaths ?? [] : void 0
  };
  return e.debug(`${n} converted result: ${JSON.stringify(s)}`), s;
}
function pHE(t) {
  const e = /^(\d+)\.(\d+)/.exec(t);
  if (!e) return;
  const n = parseInt(e[1], 10),
    i = parseInt(e[2], 10);
  if (!(isNaN(n) || isNaN(i))) return [n, i];
}
Cn(k3t, OUc, 0), E(), _a(), Ef(), za(), fo(), qt(), Kg(), Ve(), Sn(), Iie(), Xi(), er(), I$(), Su(), ju(), Hl(), Vg(), g1(), C$(), RYt(), N2n(), qf(), cG(), zRi(), iAt(), ao(), wr(), Gd(), Ja(), Bh(), E(), kt();
var aSb = gl("agentHostWorkspaceCatalogService"),
  mHE = 1e3,
  fHE = 1e4,
  gHE = [mHE, fHE];
function vHE(t, e) {
  for (const n of gHE) if (t >= n && !e.has(n)) return n;
}
var _HE = {
    allow: [],
    deny: [],
    approvalMode: "ask-every-time",
    userConfiguredPolicy: {
      type: "workspace_readwrite",
      networkAccess: !1
    },
    smartAllowlistEnabled: !1,
    dashboardTerminalAllowlistOverriddenByPermissionsFile: !1
  },
  lSb = async () => _HE;
function bHE(t) {
  if (t.hasComposerData) return t.worktreePath ? [t.worktreePath] : [...t.liveWorkspaceFolderPaths];
}
function yHE(t, e) {
  return t && e.length === 0;
}
function w3t(t) {
  return Ar.fromString(JSON.stringify(t));
}
function FUc(t) {
  return JSON.parse(t.toString());
}
var SHE = 50,
  kHE = 200;
function wHE(t) {
  return t === void 0 || !Number.isFinite(t) || t <= 0 ? SHE : Math.min(Math.floor(t), kHE);
}
function cSb(t, e) {
  const n = q2i(t);
  return n !== void 0 && KMe(n) ? n.toBinary() : e ? (n ?? new mg()).toBinary() : void 0;
}
function uSb(t) {
  return t.subagentInfo !== void 0 || t.isArchived === !0 ? !1 : wUn(t);
}
function wUn(t) {
  return !(!t.composerId || t.createdFromBackgroundAgent !== void 0 || t.isEphemeral === !0 || t.isBestOfNSubcomposer === !0 || t.isDraft === !0);
}
function CHE(t) {
  return t instanceof Error && /agent host session already exists/i.test(t.message);
}
function dSb(t) {
  const e = t?.trim();
  return e !== void 0 && e.length > 0 ? e : void 0;
}
var hSb = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p) {
    super(), this.logService = e, this.agentHostProviderService = n, this.composerDataService = i, this.composerService = r, this.composerAgentService = s, this.storageService = o, this.workspaceContextService = a, this.environmentService = l, this.reactiveStorageService = c, this.subagentComposerService = u, this.modelConfigService = d, this.workspaceMetadataService = h, this.workspaceCatalogService = p, this._streams = new Map(), this._sessions = new Map(), this._ensureLoadedInFlight = new Map(), this._createSessionInFlight = new Map(), this._permissionPushInFlight = new Map(), this._permissionPushEpoch = new Map(), this._suppressCatalogTitleNotify = new Set(), this._catalogHeaderTitleBySessionId = new Map(), this._archivedCatalogSessionIds = new Set(), this._catalogModelIdBySessionId = new Map(), this._catalogModelBaselineSeeded = !1, this._handlerRegistration = this._register(new ei()), this._onDidChangePrivateInferenceCatalog = this._register(new Ze()), this.onDidChangePrivateInferenceCatalog = this._onDidChangePrivateInferenceCatalog.event, this._proxy = t.getProxy(kb.ExtHostCursorAgentHost), this._register(this.composerAgentService.onDidChangeResourceAccessor(f => {
      this._syncSessionCallbacksToAccessor(f);
    })), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => this.composerDataService.allComposersData.allComposers.map(f => `${f.composerId}\0${f.name ?? ""}\0${f.isArchived === !0 ? 1 : 0}`)],
      onChange: () => {
        this._notifyCatalogArchivedChanges();
        const f = new Set();
        for (const g of this.composerDataService.allComposersData.allComposers) {
          if (!uSb(g)) continue;
          const _ = g.composerId;
          f.add(_);
          const b = g.name?.trim(),
            y = dSb(b);
          if (this._suppressCatalogTitleNotify.has(_)) {
            this._catalogHeaderTitleBySessionId.set(_, y);
            continue;
          }
          this._catalogHeaderTitleBySessionId.get(_) !== y && (this._catalogHeaderTitleBySessionId.set(_, y), this._proxy.$notifyAgentHostSessionCatalogTitleChanged(_, y));
        }
        for (const g of this._catalogHeaderTitleBySessionId.keys()) f.has(g) || this._catalogHeaderTitleBySessionId.delete(g);
      }
    })), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => this.composerDataService.loadedComposers.ids.map(f => `${f}\0${this.selectedModelIdForLoadedComposer(f) ?? ""}`)],
      onChange: () => {
        this._notifyCatalogModelChanges();
      },
      runNowToo: !0
    }));
  }
  _notifyCatalogModelChanges() {
    const t = new Set();
    for (const e of this.composerDataService.loadedComposers.ids) {
      t.add(e);
      const n = this.selectedModelIdForLoadedComposer(e),
        i = this._catalogModelIdBySessionId.has(e),
        r = this._catalogModelIdBySessionId.get(e);
      this._catalogModelIdBySessionId.set(e, n), this._catalogModelBaselineSeeded && ((i ? r === n : n === void 0) || this._proxy.$notifyAgentHostSessionCatalogModelChanged(e, n));
    }
    for (const e of this._catalogModelIdBySessionId.keys()) t.has(e) || this._catalogModelIdBySessionId.delete(e);
    this._catalogModelBaselineSeeded = !0;
  }
  _notifyCatalogArchivedChanges() {
    const t = new Set();
    for (const e of this.composerDataService.allComposersData.allComposers) {
      if (!wUn(e)) continue;
      const n = e.composerId;
      t.add(n);
      const i = e.isArchived === !0;
      this._archivedCatalogSessionIds.has(n) !== i && (i ? this._archivedCatalogSessionIds.add(n) : this._archivedCatalogSessionIds.delete(n), this._proxy.$notifyAgentHostSessionCatalogArchivedChanged(n, i));
    }
    for (const e of this._archivedCatalogSessionIds) t.has(e) || this._archivedCatalogSessionIds.delete(e);
  }
  async ensureLoaded(t) {
    return this.$ensureAgentHostSessionLoaded(t);
  }
  async createSession(t, e) {
    if (this.logService.debug("[MainThreadCursorAgentHost] createSession", {
      sessionId: t,
      workspacePaths: e.workspacePaths,
      worktreeMainPath: e.worktreeMainPath,
      catalogHydrate: e.catalogHydrate === !0
    }), e.catalogHydrate === !0 && this._sessions.has(t)) {
      this.logService.debug(`[MainThreadCursorAgentHost] createSession: skip catalog hydrate; already bound ${t}`), await this._awaitCreateSessionInFlight(t);
      return;
    }
    const n = this._sessions.has(t);
    if (this._bindSessionCallbacks(t, e), n) {
      if (this.logService.debug(`[MainThreadCursorAgentHost] createSession: session already hosted ${t}; rebound callbacks, skip host create`), await this._awaitCreateSessionInFlight(t), this._sessions.has(t)) {
        await this._pushBoundSessionPermissions(t, e);
        return;
      }
      this.logService.debug(`[MainThreadCursorAgentHost] createSession: in-flight create failed for ${t}; creating host session`), this._bindSessionCallbacks(t, e);
    }
    const r = (async () => {
      try {
        const s = Ar.wrap(new R2n({
            sessionId: t,
            sessionOptions: new Phs({
              workspacePaths: e.workspacePaths,
              worktreeMainPath: e.worktreeMainPath,
              isGlassRoot: e.isGlassRoot,
              owningProject: e.owningProject === void 0 ? void 0 : new hbl(e.owningProject)
            })
          }).toBinary()),
          o = new eIe({
            request: s,
            initialHistory: e.initialHistory === void 0 ? void 0 : Ar.wrap(e.initialHistory)
          });
        e.catalogHydrate === !0 && this._proxy.$hydrateAgentHostCatalogSession !== void 0 ? await this._proxy.$hydrateAgentHostCatalogSession(o) : await this._proxy.$createAgentHostSession(o), e.catalogHydrate !== !0 && (await this._pushBoundSessionPermissions(t, e));
      } catch (s) {
        if (CHE(s)) {
          if (this.logService.debug(`[MainThreadCursorAgentHost] createSession: session already hosted ${t}; keeping callbacks`), e.catalogHydrate === !0) return;
          const o = this._sessions.get(t);
          o !== void 0 && (o.hostPermissions.value = null), await this._pushBoundSessionPermissions(t, e);
          return;
        }
        throw this._disposeSession(t), s;
      }
    })().finally(() => {
      this._createSessionInFlight.get(t) === r && this._createSessionInFlight.delete(t);
    });
    this._createSessionInFlight.set(t, r), await r;
  }
  async _pushBoundSessionPermissions(t, e) {
    try {
      const i = await (this._sessions.get(t)?.getPermissions ?? e.getPermissions)(),
        r = JSON.stringify(i),
        s = this._permissionPushInFlight.get(t);
      if (s !== void 0 && (await s), this._sessions.get(t)?.hostPermissions.value === r) return;
      await this._pushPermissions(t, i);
    } catch {}
  }
  _pushPermissions(t, e) {
    const n = this._sessions.get(t)?.hostPermissions,
      i = JSON.stringify(e),
      r = (this._permissionPushEpoch.get(t) ?? 0) + 1;
    this._permissionPushEpoch.set(t, r);
    const s = this._proxy.$onAgentHostPermissionsChanged(t, Ar.fromString(i)).then(() => {
      n !== void 0 && this._permissionPushEpoch.get(t) === r && (n.value = i);
    }, () => {
      n !== void 0 && this._permissionPushEpoch.get(t) === r && (n.value = null);
    });
    return this._permissionPushInFlight.set(t, s), s.finally(() => {
      this._permissionPushInFlight.get(t) === s && this._permissionPushInFlight.delete(t);
    }), s;
  }
  async _awaitCreateSessionInFlight(t) {
    for (;;) {
      const e = this._createSessionInFlight.get(t);
      if (e === void 0) return;
      try {
        await e;
      } catch {}
    }
  }
  async _syncSessionCallbacksToAccessor(t) {
    await this._awaitCreateSessionInFlight(t);
    const e = this._sessions.get(t),
      n = this.composerAgentService.getResourceAccessor(t)?.agentHostSessionOptionsBase;
    if (e === void 0 || n === void 0) return;
    const i = {
      ...n,
      getBlob: e.getBlob,
      setBlob: e.setBlob
    };
    this._bindSessionCallbacks(t, i), this.logService.debug(`[MainThreadCursorAgentHost] rebound session ${t} to its resource accessor`), await this._pushBoundSessionPermissions(t, i);
  }
  _bindSessionCallbacks(t, e) {
    const n = e.getPermissions === lSb ? {
      value: null
    } : this._sessions.get(t)?.hostPermissions ?? {
      value: void 0
    };
    this._disposeSession(t);
    const i = e.onDidChangePermissions(r => {
      this._pushPermissions(t, r);
    });
    this._sessions.set(t, {
      hostPermissions: n,
      approvalHandler: e.approvalHandler,
      mcpElicitationHandler: e.mcpElicitationHandler,
      fileChangeHandler: e.fileChangeHandler,
      getPermissions: e.getPermissions,
      ...(e.getSavedModelParameters === void 0 ? {} : {
        getSavedModelParameters: e.getSavedModelParameters
      }),
      ...(e.getRequiredGlobalCommands === void 0 ? {} : {
        getRequiredGlobalCommands: e.getRequiredGlobalCommands
      }),
      permissionsChangedDisposable: i,
      getBlob: e.getBlob,
      setBlob: e.setBlob,
      conversationSearchHandler: e.conversationSearchHandler,
      cloudSubagentBridge: e.cloudSubagentBridge,
      ...(e.requestContextHandler === void 0 ? {} : {
        requestContextHandler: e.requestContextHandler
      })
    });
  }
  async listSessions(t) {
    return (await this._proxy.$listAgentHostSessions(Ar.wrap(t))).buffer;
  }
  async listWorkspaces(t) {
    return (await this._proxy.$listAgentHostWorkspaces(Ar.wrap(t))).buffer;
  }
  async sendMessage(t, e) {
    return (await this._proxy.$sendAgentHostMessage(Ar.wrap(t), e)).buffer;
  }
  async sendAction(t, e) {
    return (await this._proxy.$sendAgentHostAction(Ar.wrap(t), e)).buffer;
  }
  async offerRequestContextOverlay(t, e) {
    await this._proxy.$offerAgentHostRequestContextOverlay?.(t, Ar.wrap(e));
  }
  async deleteSession(t) {
    const e = QRi.fromBinary(t);
    return this._disposeSession(e.sessionId), (await this._proxy.$deleteAgentHostSession(Ar.wrap(t))).buffer;
  }
  async interruptTurn(t) {
    return (await this._proxy.$interruptAgentHostTurn(Ar.wrap(t))).buffer;
  }
  async cancelQueuedTurn(t) {
    return (await this._proxy.$cancelQueuedAgentHostTurn(Ar.wrap(t))).buffer;
  }
  async respondToInteraction(t) {
    if (this._proxy.$respondToAgentHostInteraction === void 0) throw new Error("The agent-host extension does not support interaction responses");
    return (await this._proxy.$respondToAgentHostInteraction(Ar.wrap(t))).buffer;
  }
  async *watchSessionInteractions(t) {
    yield* this.startStream("watchSessionInteractions", t);
  }
  async abortBackgroundWork(t) {
    return (await this._proxy.$abortAgentHostBackgroundWork(Ar.wrap(t))).buffer;
  }
  async abortAllBackgroundWork(t) {
    return (await this._proxy.$abortAllAgentHostBackgroundWork(Ar.wrap(t))).buffer;
  }
  async getSessionBlobs(t) {
    return (await this._proxy.$getAgentHostSessionBlobs(Ar.wrap(t))).buffer;
  }
  async *readFile(t, e) {
    const n = `readFile-${crypto.randomUUID()}`;
    let i = !1;
    const r = () => {
        i || (i = !0, this._proxy.$closeAgentHostFileRead(n));
      },
      s = e?.onCancellationRequested(r),
      o = () => e?.isCancellationRequested === !0;
    try {
      for (await this._proxy.$openAgentHostFileRead(Ar.wrap(t), n); !o();) {
        const a = (await this._proxy.$pullAgentHostFileRead(n)).value;
        if (a.kind === "chunk") {
          yield a.chunk.buffer;
          continue;
        }
        if (a.kind === "end" || o()) return;
        throw new Ts(a.message, a.code);
      }
    } finally {
      s?.dispose(), r();
    }
  }
  async setSessionTitle(t) {
    await this._proxy.$setAgentHostSessionTitle(t.sessionId, t.title);
  }
  async fetchPrivateInferenceCatalog() {
    return this._proxy.$fetchAgentHostPrivateInferenceCatalog();
  }
  $notifyAgentHostPrivateInferenceCatalogChanged() {
    this._onDidChangePrivateInferenceCatalog.fire();
  }
  async fetchPromptQualityReport(t) {
    return this._proxy.$fetchAgentHostPromptQualityReport(t);
  }
  async generatePrivateInferenceChatTitle(t, e) {
    return this._proxy.$generateAgentHostPrivateInferenceChatTitle({
      ...t,
      modelParameters: t.modelParameters.map(n => ({
        id: n.id,
        value: n.value
      }))
    }, e);
  }
  async forkSession(t, e) {
    return !t.parentSessionId || !t.sessionId ? !1 : (await this.$ensureAgentHostSessionLoaded(t.parentSessionId)) ? this._proxy.$forkAgentHostSession(t, Ar.wrap(e)) : (this.logService.info(`[MainThreadCursorAgentHost] forkSession: parent ${t.parentSessionId} is not hosted; fork ${t.sessionId} stays renderer-owned`), !1);
  }
  async *watchSessions(t, e) {
    yield* this.startStream("watchSessions", t, e);
  }
  async *watchSessionBackgroundWork(t) {
    yield* this.startStream("watchSessionBackgroundWork", t);
  }
  async *watchSessionTurnLifecycle(t) {
    yield* this.startStream("watchSessionTurnLifecycle", t);
  }
  async *watchTurns(t) {
    yield* this.startStream("watchTurns", new Uint8Array(), t);
  }
  async *attachSession(t, e) {
    const n = Qze.fromBinary(t).sessionId;
    if (n && !(await this.$ensureAgentHostSessionLoaded(n)) && this._isKnownNonHostableComposer(n)) throw new Error(`Agent host session not found: ${n} (the renderer knows it as a non-hostable composer)`);
    yield* this.startStream("attachSession", t, e);
  }
  get loop() {
    return this._loop;
  }
  async $registerAgentHostProvider(t) {
    this._loop = hJy(t), t !== void 0 && this._loop === void 0 && this.logService.warn(`[MainThreadCursorAgentHost] dropped a provider loop report that does not parse: ${String(t)}`), this.logService.debug(`[MainThreadCursorAgentHost] provider registered (loop: ${this._loop ?? "unreported"})`), this._handlerRegistration.value = this.agentHostProviderService.registerHandler(this);
    for (const e of this._archivedCatalogSessionIds) this._proxy.$notifyAgentHostSessionCatalogArchivedChanged(e, !0);
  }
  async $unregisterAgentHostProvider() {
    this._handlerRegistration.clear(), this._loop = void 0;
    for (const t of this._sessions.keys()) this._disposeSession(t);
    this._terminateStreams("Agent host provider disconnected");
  }
  async $pushAgentHostProviderStreamChunk(t, e) {
    const n = this._streams.get(e);
    n && (n.queue.push(t), this._maybeWarnAgentHostStreamDepth(e, n));
  }
  _maybeWarnAgentHostStreamDepth(t, e) {
    const n = e.queue.size,
      i = vHE(n, e.warnedDepthThresholds);
    i !== void 0 && (e.warnedDepthThresholds.add(i), this.logService.warn(`[MainThreadCursorAgentHost] agent-host stream ${t} (${e.kind}) unread depth ${n} crossed warn threshold ${i}`));
  }
  async $endAgentHostProviderStream(t) {
    this._streams.get(t)?.queue.end();
  }
  async $endAgentHostProviderStreamError(t, e) {
    this._streams.get(t)?.queue.error(new Error(e));
  }
  $cancelAgentHostProviderStream(t) {
    this._streams.get(t)?.cancellation.cancel();
  }
  async $requestAgentHostPermissions(t) {
    const e = this._sessions.get(t);
    if (!e) throw new Error(`No agent-host session callbacks for ${t}`);
    const n = JSON.stringify(await e.getPermissions());
    return e.hostPermissions.value === void 0 && !this._createSessionInFlight.has(t) && (e.hostPermissions.value = n), Ar.fromString(n);
  }
  async $requestAgentHostSavedModelParameters(t, e, n) {
    const i = this._sessions.get(t);
    if (!i) throw new Error(`No agent-host session callbacks for ${t}`);
    return i.getSavedModelParameters === void 0 ? w3t(null) : w3t((await i.getSavedModelParameters(e, n)) ?? null);
  }
  async $requestAgentHostRequiredGlobalCommands(t, e) {
    const n = this._sessions.get(t);
    if (!n) throw new Error(`No agent-host session callbacks for ${t}`);
    return n.getRequiredGlobalCommands === void 0 ? w3t(null) : w3t((await n.getRequiredGlobalCommands(e.subagentType)) ?? null);
  }
  async $requestAgentHostApproval(t, e) {
    const n = this._sessions.get(t);
    if (!n) throw new Error(`No agent-host session callbacks for ${t}`);
    return w3t(await n.approvalHandler(FUc(e)));
  }
  async $requestAgentHostMcpElicitation(t, e) {
    const n = this._sessions.get(t);
    if (!n) throw new Error(`No agent-host session callbacks for ${t}`);
    const i = FUc(e);
    return w3t(await n.mcpElicitationHandler(i.serverName, i.toolName, i.toolCallId, i.request));
  }
  async $getAgentHostBlob(t, e) {
    const n = this._sessions.get(t);
    if (!n) throw new Error(`No agent-host session callbacks for ${t}`);
    const i = await n.getBlob(e.buffer);
    return i === void 0 ? void 0 : Ar.wrap(i);
  }
  async $setAgentHostBlob(t, e, n, i) {
    const r = this._sessions.get(t);
    if (!r) throw new Error(`No agent-host session callbacks for ${t}`);
    await r.setBlob({
      blobId: e.buffer,
      blobData: n.buffer,
      locallyOnly: i
    });
  }
  async $notifyAgentHostFileChange(t, e) {
    const n = this._sessions.get(t);
    if (!n) throw new Error(`No agent-host session callbacks for ${t}`);
    await n.fileChangeHandler(FUc(e));
  }
  async $requestAgentHostConversationSearch(t, e) {
    const n = this._sessions.get(t);
    if (!n) throw new Error(`No agent-host session callbacks for ${t}`);
    return Ar.wrap(await n.conversationSearchHandler(e.buffer));
  }
  async $requestAgentHostRequestContext(t, e, n) {
    const i = this._sessions.get(t);
    if (!i) throw new Error(`No agent-host session callbacks for ${t}`);
    if (i.requestContextHandler === void 0) return;
    const r = await i.requestContextHandler(e.buffer, n);
    return r === void 0 ? void 0 : Ar.wrap(r);
  }
  async $createOrResumeAgentHostCloudSubagent(t, e, n) {
    return this._getCloudSubagentBridge(t).createOrResumeCloudSubagent(e.buffer, n);
  }
  async $runAgentHostCloudSubagent(t, e, n, i) {
    const r = this._getCloudSubagentBridge(t);
    return Ar.wrap(await r.runCloudSubagent(e, n.buffer, i));
  }
  async $findAgentHostSubagentForToolCall(t, e) {
    if (e.toolCallId) return this.subagentComposerService.findSubagentForToolCall(e.toolCallId, e.parentSessionId ?? t);
  }
  async $listAgentHostSessionCatalog(t) {
    const e = this.composerDataService.allComposersData.allComposers,
      n = [];
    for (const i of e) {
      if (!uSb(i) || !this._isWorkspaceServedByThisHost(i)) continue;
      const r = i.lastUpdatedAt ?? i.conversationCheckpointLastUpdatedAt,
        s = this.selectedModelIdForLoadedComposer(i.composerId),
        o = this.catalogWorkspaceForHeader(i);
      n.push({
        sessionId: i.composerId,
        ...(i.name ? {
          title: i.name
        } : {}),
        ...(r === void 0 ? {} : {
          updatedAt: r
        }),
        ...(s === void 0 ? {} : {
          modelId: s
        }),
        ...(o === void 0 ? {} : {
          workspace: o
        })
      });
    }
    return n.sort((i, r) => (r.updatedAt ?? 0) - (i.updatedAt ?? 0)), w3t(n.slice(0, wHE(t)));
  }
  async $listAgentHostWorkspaceCatalog() {
    const t = await this.workspaceCatalogService.listWorkspaces();
    return t === void 0 ? void 0 : w3t(t);
  }
  catalogWorkspaceForHeader(t) {
    const e = Y9(t.workspaceIdentifier);
    if (e === void 0) return;
    const n = Ecs(this.workspaceMetadataService, e, this._isRemoteWorkspace());
    if (n === void 0 || n.length === 0) return;
    const i = this.workspaceMetadataService.getMetadata(e)?.displayPath;
    return {
      workspacePaths: n,
      ...(i === void 0 ? {} : {
        displayPath: i
      })
    };
  }
  _isRemoteWorkspace() {
    return !!this.environmentService.remoteAuthority;
  }
  _isWorkspaceServedByThisHost(t) {
    const e = Y9(t.workspaceIdentifier);
    return e === void 0 ? !0 : N0(this.workspaceMetadataService, e) === this.environmentService.remoteAuthority;
  }
  selectedModelIdForLoadedComposer(t) {
    const e = this.composerDataService.getHandleIfLoaded(t);
    if (e === void 0) return;
    const n = this.modelConfigService.getSelectedModelsForComposer(e)[0]?.modelId;
    return n || void 0;
  }
  async $projectAgentHostSessionTitle(t, e) {
    if (!t) return;
    const n = this._findComposerHeader(t);
    if (!n || !wUn(n)) return;
    const i = dSb(e),
      r = i ?? "",
      s = n.name !== r;
    this._suppressCatalogTitleNotify.add(t);
    try {
      s && (this.composerDataService.setAllComposersData("allComposers", o => o.composerId === t, {
        name: r
      }), await this.composerService.renameComposer(t, r)), await this.composerDataService.manuallyPersistComposerOrThrow(t), await this.composerDataService.saveComposers(), await this.storageService.flush(), this._catalogHeaderTitleBySessionId.set(t, i);
    } finally {
      this._suppressCatalogTitleNotify.delete(t);
    }
  }
  async $hasAgentHostSessionCatalogEntry(t) {
    if (!t) return !1;
    const e = this._findComposerHeader(t);
    return e !== void 0 && wUn(e) && this._isWorkspaceServedByThisHost(e);
  }
  async $ensureAgentHostSessionLoaded(t) {
    if (!t) return !1;
    const e = this._ensureLoadedInFlight.get(t);
    if (e !== void 0) return e;
    const n = this._ensureAgentHostSessionLoaded(t).finally(() => {
      this._ensureLoadedInFlight.delete(t);
    });
    return this._ensureLoadedInFlight.set(t, n), n;
  }
  async _ensureAgentHostSessionLoaded(t) {
    if (await this._awaitCreateSessionInFlight(t), this._sessions.has(t)) return !0;
    const e = this._findComposerHeader(t);
    if (!e) return this.logService.info(`[MainThreadCursorAgentHost] ensureLoaded: no composer header for ${t} in the header window or on a loaded handle; not hydrating`), !1;
    if (!wUn(e)) return this.logService.info(`[MainThreadCursorAgentHost] ensureLoaded: ${t} is not a loadable session (draft, ephemeral, phantom, or best-of-N child); not hydrating`), !1;
    if (!this._hydratesByExactId(e)) return this.logService.info(`[MainThreadCursorAgentHost] ensureLoaded: ${t} is not this workbench's to hydrate`), !1;
    const n = await this.composerDataService.getComposerHandleById(t);
    if (!n) return this.logService.warn(`[MainThreadCursorAgentHost] ensureLoaded: composer handle missing for ${t}`), !1;
    if (await this._awaitCreateSessionInFlight(t), this._sessions.has(t)) return !0;
    const {
      conversationState: i,
      definitivelyEmpty: r
    } = await this._resolveDurableConversationState(n);
    if (await this._awaitCreateSessionInFlight(t), this._sessions.has(t)) return !0;
    const s = this._buildCatalogHydrateSessionOptions(t, n, i, r);
    return s === void 0 ? (this.logService.warn(`[MainThreadCursorAgentHost] ensureLoaded: refusing cold hydrate with unresolved workspace paths for ${t}`), !1) : (await this.createSession(t, s), this.logService.info(`[MainThreadCursorAgentHost] ensureLoaded: created host session ${t}`, {
      turnCount: i?.turns?.length ?? 0,
      coldBootstrap: this.composerAgentService.getResourceAccessor(t)?.agentHostSessionOptionsBase === void 0,
      workspacePaths: s.workspacePaths
    }), !0);
  }
  _isKnownNonHostableComposer(t) {
    if (this._sessions.has(t)) return !1;
    const e = this._findComposerHeader(t);
    return e !== void 0 && !wUn(e);
  }
  _findComposerHeader(t) {
    const e = this.composerDataService.allComposersData.allComposers.find(i => i.composerId === t);
    if (e !== void 0) return e;
    const n = this.composerDataService.getHandleIfLoaded(t);
    return n === void 0 ? void 0 : _Ce(n.data);
  }
  _hydratesByExactId(t) {
    const e = t.subagentInfo?.parentComposerId;
    return e ? this._sessions.has(e) : Wus({
      isGlass: !!this.environmentService.isGlass,
      currentWorkspaceId: this.workspaceContextService.getWorkspace().id,
      composerWorkspaceIdentifier: Y9(t.workspaceIdentifier) ?? eI
    });
  }
  _buildCatalogHydrateSessionOptions(t, e, n, i) {
    const r = new UD(this.storageService, t),
      s = this.composerDataService.getComposerData(e),
      o = w3f({
        composerId: t,
        composer: s,
        getComposer: _ => this.composerDataService.getHandleIfLoaded(_)?.data
      }),
      a = cSb(n, i),
      l = {
        ...(a === void 0 ? {} : {
          initialHistory: a
        }),
        ...(o === void 0 ? {} : {
          owningProject: o
        }),
        getBlob: _ => r.getBlob(Yp(), _),
        setBlob: async ({
          blobId: _,
          blobData: b,
          locallyOnly: y
        }) => {
          if (y) {
            await r.setBlobLocallyOnly(Yp(), _, b);
            return;
          }
          await r.setBlob(Yp(), _, b);
        },
        catalogHydrate: !0
      },
      c = this.composerAgentService.getResourceAccessor(t)?.agentHostSessionOptionsBase;
    if (c !== void 0) return {
      ...c,
      ...l
    };
    const u = s?.gitWorktree ?? s?.reservedWorktree,
      d = this._isRemoteWorkspace(),
      h = this.workspaceContextService.getWorkspace().folders.map(_ => iR(_.uri, !0, d)),
      p = bHE({
        hasComposerData: s !== void 0,
        worktreePath: u?.worktreePath,
        liveWorkspaceFolderPaths: h
      }),
      f = !!this.environmentService.isGlass;
    if (p === void 0) return;
    const g = yHE(f, p);
    if (!(p.length === 0 && !g)) return this.logService.debug(`[MainThreadCursorAgentHost] ensureLoaded: cold bootstrap for ${t}`, {
      workspacePaths: p,
      worktreeMainPath: u?.mainWorktreePath,
      isGlassRoot: g
    }), {
      workspacePaths: p,
      ...(u?.mainWorktreePath !== void 0 ? {
        worktreeMainPath: u.mainWorktreePath
      } : {}),
      ...(g ? {
        isGlassRoot: !0
      } : {}),
      approvalHandler: async () => ({
        approved: !1,
        reason: "Agent host session was hydrated from catalog before local exec was ready"
      }),
      mcpElicitationHandler: async () => ({
        action: "cancel"
      }),
      fileChangeHandler: async () => {},
      getPermissions: lSb,
      onDidChangePermissions: sn.None,
      conversationSearchHandler: async () => new Uint8Array(),
      ...l
    };
  }
  async $readAgentHostHistory(t) {
    if (!t) return;
    const e = await this.composerDataService.getComposerHandleById(t);
    if (!e) return;
    const {
        conversationState: n,
        definitivelyEmpty: i
      } = await this._resolveDurableConversationState(e),
      r = cSb(n, i);
    return r === void 0 ? void 0 : Ar.wrap(r);
  }
  async _resolveDurableConversationState(t) {
    const e = this.composerDataService.getComposerData(t);
    if (!e) return {
      conversationState: void 0,
      definitivelyEmpty: !1
    };
    if (KMe(e.conversationState)) return {
      conversationState: e.conversationState,
      definitivelyEmpty: !1
    };
    const n = e.fullConversationHeadersOnly;
    if (n.length === 0 && !G2i(e.conversationState)) return {
      conversationState: e.conversationState,
      definitivelyEmpty: !0
    };
    if (e.status === "generating" && n.length === 1 && n[0]?.type === qr.HUMAN && !G2i(e.conversationState)) return {
      conversationState: e.conversationState ?? new mg(),
      definitivelyEmpty: !0
    };
    const i = [];
    for (let o = n.length - 1; o >= 0 && i.length < 8; o--) {
      const a = n[o];
      a?.type === qr.HUMAN && i.push(a.bubbleId);
    }
    i.length > 0 && (await this.composerDataService.ensureBubbleBodies(t, i));
    const r = this.composerDataService.getComposerData(t);
    if (!r) return {
      conversationState: e.conversationState,
      definitivelyEmpty: !1
    };
    const s = uRg({
      allHeaders: r.fullConversationHeadersOnly,
      retainedHeaders: r.fullConversationHeadersOnly,
      retainedConversationMap: r.conversationMap,
      topLevelConversationState: r.conversationState ?? new mg()
    });
    return KMe(s.conversationState) ? s.source !== "top-level-tail" && s.source !== "top-level-fallback" && this.logService.info(`[MainThreadCursorAgentHost] ensureLoaded: recovered conversationState from ${s.source} for ${t.composerId}`, {
      turnCount: s.conversationState.turns.length
    }) : this.logService.warn(`[MainThreadCursorAgentHost] ensureLoaded: transcript without checkpoint-backed conversationState for ${t.composerId}`, {
      resolutionSource: s.source,
      headerCount: n.length
    }), {
      conversationState: s.conversationState,
      definitivelyEmpty: !1
    };
  }
  _getCloudSubagentBridge(t) {
    const e = this._sessions.get(t)?.cloudSubagentBridge;
    if (e === void 0) throw new Error(`Cloud subagent bridge is not available for agent-host session ${t}.`);
    return e;
  }
  _disposeSession(t) {
    const e = this._sessions.get(t);
    e && (e.permissionsChangedDisposable.dispose(), this._sessions.delete(t));
  }
  dispose() {
    this._handlerRegistration.clear();
    for (const t of [...this._sessions.keys()]) this._disposeSession(t);
    this._permissionPushInFlight.clear(), this._permissionPushEpoch.clear(), this._terminateStreams("Agent host bridge disposed"), super.dispose();
  }
  _terminateStreams(t) {
    const e = [...this._streams.entries()];
    this._streams.clear();
    for (const [n, i] of e) i.queue.error(new Error(`${t} while ${n} was active; please retry.`)), i.cancellation.cancel(), i.cancellation.dispose();
  }
  async *startStream(t, e, n) {
    const i = `${t}-${crypto.randomUUID()}`,
      r = new Al(n),
      s = new mPe(void 0),
      o = new Set();
    this._streams.set(i, {
      kind: t,
      queue: s,
      warnedDepthThresholds: o,
      cancellation: r
    });
    const a = r.token.onCancellationRequested(() => this._proxy.$cancelAgentHostProviderStream(i)),
      u = {
        watchSessions: () => this._proxy.$watchAgentHostSessions(Ar.wrap(e), i, r.token),
        watchSessionInteractions: () => this._proxy.$watchAgentHostSessionInteractions(Ar.wrap(e), i, r.token),
        watchSessionBackgroundWork: () => this._proxy.$watchAgentHostSessionBackgroundWork(Ar.wrap(e), i, r.token),
        watchSessionTurnLifecycle: () => this._proxy.$watchAgentHostSessionTurnLifecycle(Ar.wrap(e), i, r.token),
        watchTurns: () => this._proxy.$watchAgentHostTurns(i, r.token),
        attachSession: () => this._proxy.$attachAgentHostSession(Ar.wrap(e), i, r.token)
      }[t]().catch(d => s.error(d instanceof Error ? d : new Error(String(d))));
    try {
      for await (const d of s) yield d.buffer;
      await u;
    } finally {
      r.cancel(), a.dispose(), this._streams.delete(i), r.dispose();
    }
  }
};
hSb = Ae([Uv(hg.MainThreadCursorAgentHost), F(1, Ni), F(2, AV), F(3, no), F(4, ep), F(5, s5), F(6, yi), F(7, kr), F(8, cs), F(9, ia), F(10, Zze), F(11, Om), F(12, tg), F(13, aSb)], hSb), E(), _a(), Ve(), zJa(), Xi(), ybe();
var pSb = class extends at {
  constructor(t, e, n) {
    super(), this.agentHostModuleService = e, this.logService = n;
  }
  $setAgentHostServingModule(t) {
    const e = pJy(t);
    t !== void 0 && e === void 0 && this.logService.warn("[agent host] dropped a serving module report that does not parse"), this.agentHostModuleService.report(this, e, e === void 0 ? void 0 : Gxk(t));
  }
  dispose() {
    this.agentHostModuleService.reporterGone(this), super.dispose();
  }
};
pSb = Ae([Uv(hg.MainThreadAgentHostModule), F(1, VFe), F(2, Ni)], pSb), E(), Ve(), E(), I$(), Xn(), fo(), bi(), qt(), Ve(), Un(), kt(), Xi(), Iie();