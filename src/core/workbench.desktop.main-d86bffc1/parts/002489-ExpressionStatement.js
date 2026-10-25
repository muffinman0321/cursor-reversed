re([Zs("ComposerUtilsService.getCodeBlockDataAfterRemovingBubbles")], eme.prototype, "getCodeBlockDataAfterRemovingBubbles", null), re([Zs("ComposerUtilsService.removeMessagesAfterBubble")], eme.prototype, "removeMessagesAfterBubble", null), re([Zs("ComposerUtilsService.selectPrevComposer")], eme.prototype, "selectPrevComposer", null), re([Zs("ComposerUtilsService.computeDiff")], eme.prototype, "computeDiff", null), re([Zs("ComposerUtilsService.computeDiffAndFormat")], eme.prototype, "computeDiffAndFormat", null), re([Zs("ComposerUtilsService.growChunk")], eme.prototype, "growChunk", null), re([Zs("ComposerUtilsService.shouldShowCancel")], eme.prototype, "shouldShowCancel", null), re([Zs("ComposerUtilsService.resumeFromToolFormerBubble")], eme.prototype, "resumeFromToolFormerBubble", null), re([Zs("ComposerUtilsService.getCurrentFile")], eme.prototype, "getCurrentFile", null), re([Zs("ComposerUtilsService.unformatComposerDiff")], eme.prototype, "unformatComposerDiff", null), eme = re([YF(0, Qs), YF(1, pz), YF(2, ei), YF(3, ZC), YF(4, Co), YF(5, lye), YF(6, wt), YF(7, Wn), YF(8, m1), YF(9, Qy), YF(10, YTt), YF(11, ont), YF(12, yp), YF(13, WCt), YF(14, c7e), YF(15, lae), YF(16, ju), YF(17, PC), YF(18, zr), YF(19, Xs), YF(20, xHp), YF(21, mL), YF(22, l$e), YF(23, gb)], eme), un(HR, eme, 1), jr(), di(), fm(), Na(), d0(), I(), nt();
var UHp = Zu("agentHostWorkspaceCatalogService"),
  ixy = class {
    async listWorkspaces() {}
  },
  rxy = 1e3,
  sxy = 1e4,
  oxy = [rxy, sxy];
function axy(e, t) {
  for (const n of oxy) if (e >= n && !t.has(n)) return n;
}
var cxy = {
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
  $Hp = async () => cxy;
function lxy(e) {
  if (e.hasComposerData) return e.worktreePath ? [e.worktreePath] : [...e.liveWorkspaceFolderPaths];
}
function uxy(e, t) {
  return e && t.length === 0;
}
function Dot(e) {
  return Ai.fromString(JSON.stringify(e));
}
function ata(e) {
  return JSON.parse(e.toString());
}
var dxy = 50,
  hxy = 200;
function pxy(e) {
  return e === void 0 || !Number.isFinite(e) || e <= 0 ? dxy : Math.min(Math.floor(e), hxy);
}
function HHp(e, t) {
  const n = _or(e);
  return n !== void 0 && IIe(n) ? n.toBinary() : t ? (n ?? new ig()).toBinary() : void 0;
}
function WHp(e) {
  return e.subagentInfo !== void 0 || e.isArchived === !0 ? !1 : MJt(e);
}
function MJt(e) {
  return !(!e.composerId || e.createdFromBackgroundAgent !== void 0 || e.isEphemeral === !0 || e.isBestOfNSubcomposer === !0 || e.isDraft === !0);
}
function mxy(e) {
  return e instanceof Error && /agent host session already exists/i.test(e.message);
}
function GHp(e) {
  const t = e?.trim();
  return t !== void 0 && t.length > 0 ? t : void 0;
}
var jHp = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
    super(), this.logService = t, this.agentHostProviderService = n, this.composerDataService = i, this.composerService = r, this.composerAgentService = s, this.storageService = o, this.workspaceContextService = a, this.environmentService = c, this.reactiveStorageService = l, this.subagentComposerService = u, this.modelConfigService = h, this.workspaceMetadataService = p, this.workspaceCatalogService = g, this._streams = new Map(), this._sessions = new Map(), this._ensureLoadedInFlight = new Map(), this._createSessionInFlight = new Map(), this._permissionPushInFlight = new Map(), this._permissionPushEpoch = new Map(), this._suppressCatalogTitleNotify = new Set(), this._catalogHeaderTitleBySessionId = new Map(), this._archivedCatalogSessionIds = new Set(), this._catalogModelIdBySessionId = new Map(), this._catalogModelBaselineSeeded = !1, this._handlerRegistration = this._register(new on()), this._onDidChangePrivateInferenceCatalog = this._register(new be()), this.onDidChangePrivateInferenceCatalog = this._onDidChangePrivateInferenceCatalog.event, this._proxy = e.getProxy(og.ExtHostCursorAgentHost), this._register(this.composerAgentService.onDidChangeResourceAccessor(f => {
      this._syncSessionCallbacksToAccessor(f);
    })), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => this.composerDataService.allComposersData.allComposers.map(f => `${f.composerId}\0${f.name ?? ""}\0${f.isArchived === !0 ? 1 : 0}`)],
      onChange: () => {
        this._notifyCatalogArchivedChanges();
        const f = new Set();
        for (const v of this.composerDataService.allComposersData.allComposers) {
          if (!WHp(v)) continue;
          const b = v.composerId;
          f.add(b);
          const y = v.name?.trim(),
            w = GHp(y);
          if (this._suppressCatalogTitleNotify.has(b)) {
            this._catalogHeaderTitleBySessionId.set(b, w);
            continue;
          }
          this._catalogHeaderTitleBySessionId.get(b) !== w && (this._catalogHeaderTitleBySessionId.set(b, w), this._proxy.$notifyAgentHostSessionCatalogTitleChanged(b, w));
        }
        for (const v of this._catalogHeaderTitleBySessionId.keys()) f.has(v) || this._catalogHeaderTitleBySessionId.delete(v);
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
    const e = new Set();
    for (const t of this.composerDataService.loadedComposers.ids) {
      e.add(t);
      const n = this.selectedModelIdForLoadedComposer(t),
        i = this._catalogModelIdBySessionId.has(t),
        r = this._catalogModelIdBySessionId.get(t);
      this._catalogModelIdBySessionId.set(t, n), this._catalogModelBaselineSeeded && ((i ? r === n : n === void 0) || this._proxy.$notifyAgentHostSessionCatalogModelChanged(t, n));
    }
    for (const t of this._catalogModelIdBySessionId.keys()) e.has(t) || this._catalogModelIdBySessionId.delete(t);
    this._catalogModelBaselineSeeded = !0;
  }
  _notifyCatalogArchivedChanges() {
    const e = new Set();
    for (const t of this.composerDataService.allComposersData.allComposers) {
      if (!MJt(t)) continue;
      const n = t.composerId;
      e.add(n);
      const i = t.isArchived === !0;
      this._archivedCatalogSessionIds.has(n) !== i && (i ? this._archivedCatalogSessionIds.add(n) : this._archivedCatalogSessionIds.delete(n), this._proxy.$notifyAgentHostSessionCatalogArchivedChanged(n, i));
    }
    for (const t of this._archivedCatalogSessionIds) e.has(t) || this._archivedCatalogSessionIds.delete(t);
  }
  async ensureLoaded(e) {
    return this.$ensureAgentHostSessionLoaded(e);
  }
  async createSession(e, t) {
    if (this.logService.debug("[MainThreadCursorAgentHost] createSession", {
      sessionId: e,
      workspacePaths: t.workspacePaths,
      worktreeMainPath: t.worktreeMainPath,
      catalogHydrate: t.catalogHydrate === !0
    }), t.catalogHydrate === !0 && this._sessions.has(e)) {
      this.logService.debug(`[MainThreadCursorAgentHost] createSession: skip catalog hydrate; already bound ${e}`), await this._awaitCreateSessionInFlight(e);
      return;
    }
    const n = this._sessions.has(e);
    if (this._bindSessionCallbacks(e, t), n) {
      if (this.logService.debug(`[MainThreadCursorAgentHost] createSession: session already hosted ${e}; rebound callbacks, skip host create`), await this._awaitCreateSessionInFlight(e), this._sessions.has(e)) {
        await this._pushBoundSessionPermissions(e, t);
        return;
      }
      this.logService.debug(`[MainThreadCursorAgentHost] createSession: in-flight create failed for ${e}; creating host session`), this._bindSessionCallbacks(e, t);
    }
    const r = (async () => {
      try {
        const s = Ai.wrap(new iLo({
            sessionId: e,
            sessionOptions: new rLo({
              workspacePaths: t.workspacePaths,
              worktreeMainPath: t.worktreeMainPath,
              isGlassRoot: t.isGlassRoot,
              owningProject: t.owningProject === void 0 ? void 0 : new sLo(t.owningProject)
            })
          }).toBinary()),
          o = new xne({
            request: s,
            initialHistory: t.initialHistory === void 0 ? void 0 : Ai.wrap(t.initialHistory)
          });
        t.catalogHydrate === !0 && this._proxy.$hydrateAgentHostCatalogSession !== void 0 ? await this._proxy.$hydrateAgentHostCatalogSession(o) : await this._proxy.$createAgentHostSession(o), t.catalogHydrate !== !0 && (await this._pushBoundSessionPermissions(e, t));
      } catch (s) {
        if (mxy(s)) {
          if (this.logService.debug(`[MainThreadCursorAgentHost] createSession: session already hosted ${e}; keeping callbacks`), t.catalogHydrate === !0) return;
          const o = this._sessions.get(e);
          o !== void 0 && (o.hostPermissions.value = null), await this._pushBoundSessionPermissions(e, t);
          return;
        }
        throw this._disposeSession(e), s;
      }
    })().finally(() => {
      this._createSessionInFlight.get(e) === r && this._createSessionInFlight.delete(e);
    });
    this._createSessionInFlight.set(e, r), await r;
  }
  async _pushBoundSessionPermissions(e, t) {
    try {
      const i = await (this._sessions.get(e)?.getPermissions ?? t.getPermissions)(),
        r = JSON.stringify(i),
        s = this._permissionPushInFlight.get(e);
      if (s !== void 0 && (await s), this._sessions.get(e)?.hostPermissions.value === r) return;
      await this._pushPermissions(e, i);
    } catch {}
  }
  _pushPermissions(e, t) {
    const n = this._sessions.get(e)?.hostPermissions,
      i = JSON.stringify(t),
      r = (this._permissionPushEpoch.get(e) ?? 0) + 1;
    this._permissionPushEpoch.set(e, r);
    const s = this._proxy.$onAgentHostPermissionsChanged(e, Ai.fromString(i)).then(() => {
      n !== void 0 && this._permissionPushEpoch.get(e) === r && (n.value = i);
    }, () => {
      n !== void 0 && this._permissionPushEpoch.get(e) === r && (n.value = null);
    });
    return this._permissionPushInFlight.set(e, s), s.finally(() => {
      this._permissionPushInFlight.get(e) === s && this._permissionPushInFlight.delete(e);
    }), s;
  }
  async _awaitCreateSessionInFlight(e) {
    for (;;) {
      const t = this._createSessionInFlight.get(e);
      if (t === void 0) return;
      try {
        await t;
      } catch {}
    }
  }
  async _syncSessionCallbacksToAccessor(e) {
    await this._awaitCreateSessionInFlight(e);
    const t = this._sessions.get(e),
      n = this.composerAgentService.getResourceAccessor(e)?.agentHostSessionOptionsBase;
    if (t === void 0 || n === void 0) return;
    const i = {
      ...n,
      getBlob: t.getBlob,
      setBlob: t.setBlob
    };
    this._bindSessionCallbacks(e, i), this.logService.debug(`[MainThreadCursorAgentHost] rebound session ${e} to its resource accessor`), await this._pushBoundSessionPermissions(e, i);
  }
  _bindSessionCallbacks(e, t) {
    const n = t.getPermissions === $Hp ? {
      value: null
    } : this._sessions.get(e)?.hostPermissions ?? {
      value: void 0
    };
    this._disposeSession(e);
    const i = t.onDidChangePermissions(r => {
      this._pushPermissions(e, r);
    });
    this._sessions.set(e, {
      hostPermissions: n,
      approvalHandler: t.approvalHandler,
      mcpElicitationHandler: t.mcpElicitationHandler,
      fileChangeHandler: t.fileChangeHandler,
      getPermissions: t.getPermissions,
      ...(t.getSavedModelParameters === void 0 ? {} : {
        getSavedModelParameters: t.getSavedModelParameters
      }),
      ...(t.getRequiredGlobalCommands === void 0 ? {} : {
        getRequiredGlobalCommands: t.getRequiredGlobalCommands
      }),
      permissionsChangedDisposable: i,
      getBlob: t.getBlob,
      setBlob: t.setBlob,
      conversationSearchHandler: t.conversationSearchHandler,
      cloudSubagentBridge: t.cloudSubagentBridge,
      ...(t.requestContextHandler === void 0 ? {} : {
        requestContextHandler: t.requestContextHandler
      })
    });
  }
  async listSessions(e) {
    return (await this._proxy.$listAgentHostSessions(Ai.wrap(e))).buffer;
  }
  async listWorkspaces(e) {
    return (await this._proxy.$listAgentHostWorkspaces(Ai.wrap(e))).buffer;
  }
  async sendMessage(e, t) {
    return (await this._proxy.$sendAgentHostMessage(Ai.wrap(e), t)).buffer;
  }
  async sendAction(e, t) {
    return (await this._proxy.$sendAgentHostAction(Ai.wrap(e), t)).buffer;
  }
  async offerRequestContextOverlay(e, t) {
    await this._proxy.$offerAgentHostRequestContextOverlay?.(e, Ai.wrap(t));
  }
  async deleteSession(e) {
    const t = i4n.fromBinary(e);
    return this._disposeSession(t.sessionId), (await this._proxy.$deleteAgentHostSession(Ai.wrap(e))).buffer;
  }
  async interruptTurn(e) {
    return (await this._proxy.$interruptAgentHostTurn(Ai.wrap(e))).buffer;
  }
  async cancelQueuedTurn(e) {
    return (await this._proxy.$cancelQueuedAgentHostTurn(Ai.wrap(e))).buffer;
  }
  async respondToInteraction(e) {
    if (this._proxy.$respondToAgentHostInteraction === void 0) throw new Error("The agent-host extension does not support interaction responses");
    return (await this._proxy.$respondToAgentHostInteraction(Ai.wrap(e))).buffer;
  }
  async *watchSessionInteractions(e) {
    yield* this.startStream("watchSessionInteractions", e);
  }
  async abortBackgroundWork(e) {
    return (await this._proxy.$abortAgentHostBackgroundWork(Ai.wrap(e))).buffer;
  }
  async abortAllBackgroundWork(e) {
    return (await this._proxy.$abortAllAgentHostBackgroundWork(Ai.wrap(e))).buffer;
  }
  async getSessionBlobs(e) {
    return (await this._proxy.$getAgentHostSessionBlobs(Ai.wrap(e))).buffer;
  }
  async *readFile(e, t) {
    const n = `readFile-${crypto.randomUUID()}`;
    let i = !1;
    const r = () => {
        i || (i = !0, this._proxy.$closeAgentHostFileRead(n));
      },
      s = t?.onCancellationRequested(r),
      o = () => t?.isCancellationRequested === !0;
    try {
      for (await this._proxy.$openAgentHostFileRead(Ai.wrap(e), n); !o();) {
        const a = (await this._proxy.$pullAgentHostFileRead(n)).value;
        if (a.kind === "chunk") {
          yield a.chunk.buffer;
          continue;
        }
        if (a.kind === "end" || o()) return;
        throw new Wo(a.message, a.code);
      }
    } finally {
      s?.dispose(), r();
    }
  }
  async setSessionTitle(e) {
    await this._proxy.$setAgentHostSessionTitle(e.sessionId, e.title);
  }
  async fetchPrivateInferenceCatalog() {
    return this._proxy.$fetchAgentHostPrivateInferenceCatalog();
  }
  $notifyAgentHostPrivateInferenceCatalogChanged() {
    this._onDidChangePrivateInferenceCatalog.fire();
  }
  async fetchPromptQualityReport(e) {
    return this._proxy.$fetchAgentHostPromptQualityReport(e);
  }
  async generatePrivateInferenceChatTitle(e, t) {
    return this._proxy.$generateAgentHostPrivateInferenceChatTitle({
      ...e,
      modelParameters: e.modelParameters.map(n => ({
        id: n.id,
        value: n.value
      }))
    }, t);
  }
  async forkSession(e, t) {
    return !e.parentSessionId || !e.sessionId ? !1 : (await this.$ensureAgentHostSessionLoaded(e.parentSessionId)) ? this._proxy.$forkAgentHostSession(e, Ai.wrap(t)) : (this.logService.info(`[MainThreadCursorAgentHost] forkSession: parent ${e.parentSessionId} is not hosted; fork ${e.sessionId} stays renderer-owned`), !1);
  }
  async *watchSessions(e, t) {
    yield* this.startStream("watchSessions", e, t);
  }
  async *watchSessionBackgroundWork(e) {
    yield* this.startStream("watchSessionBackgroundWork", e);
  }
  async *watchSessionTurnLifecycle(e) {
    yield* this.startStream("watchSessionTurnLifecycle", e);
  }
  async *watchTurns(e) {
    yield* this.startStream("watchTurns", new Uint8Array(), e);
  }
  async *attachSession(e, t) {
    const n = y$e.fromBinary(e).sessionId;
    if (n && !(await this.$ensureAgentHostSessionLoaded(n)) && this._isKnownNonHostableComposer(n)) throw new Error(`Agent host session not found: ${n} (the renderer knows it as a non-hostable composer)`);
    yield* this.startStream("attachSession", e, t);
  }
  get loop() {
    return this._loop;
  }
  async $registerAgentHostProvider(e) {
    this._loop = bXg(e), e !== void 0 && this._loop === void 0 && this.logService.warn(`[MainThreadCursorAgentHost] dropped a provider loop report that does not parse: ${String(e)}`), this.logService.debug(`[MainThreadCursorAgentHost] provider registered (loop: ${this._loop ?? "unreported"})`), this._handlerRegistration.value = this.agentHostProviderService.registerHandler(this);
    for (const t of this._archivedCatalogSessionIds) this._proxy.$notifyAgentHostSessionCatalogArchivedChanged(t, !0);
  }
  async $unregisterAgentHostProvider() {
    this._handlerRegistration.clear(), this._loop = void 0;
    for (const e of this._sessions.keys()) this._disposeSession(e);
    this._terminateStreams("Agent host provider disconnected");
  }
  async $pushAgentHostProviderStreamChunk(e, t) {
    const n = this._streams.get(t);
    n && (n.queue.push(e), this._maybeWarnAgentHostStreamDepth(t, n));
  }
  _maybeWarnAgentHostStreamDepth(e, t) {
    const n = t.queue.size,
      i = axy(n, t.warnedDepthThresholds);
    i !== void 0 && (t.warnedDepthThresholds.add(i), this.logService.warn(`[MainThreadCursorAgentHost] agent-host stream ${e} (${t.kind}) unread depth ${n} crossed warn threshold ${i}`));
  }
  async $endAgentHostProviderStream(e) {
    this._streams.get(e)?.queue.end();
  }
  async $endAgentHostProviderStreamError(e, t) {
    this._streams.get(e)?.queue.error(new Error(t));
  }
  $cancelAgentHostProviderStream(e) {
    this._streams.get(e)?.cancellation.cancel();
  }
  async $requestAgentHostPermissions(e) {
    const t = this._sessions.get(e);
    if (!t) throw new Error(`No agent-host session callbacks for ${e}`);
    const n = JSON.stringify(await t.getPermissions());
    return t.hostPermissions.value === void 0 && !this._createSessionInFlight.has(e) && (t.hostPermissions.value = n), Ai.fromString(n);
  }
  async $requestAgentHostSavedModelParameters(e, t, n) {
    const i = this._sessions.get(e);
    if (!i) throw new Error(`No agent-host session callbacks for ${e}`);
    return i.getSavedModelParameters === void 0 ? Dot(null) : Dot((await i.getSavedModelParameters(t, n)) ?? null);
  }
  async $requestAgentHostRequiredGlobalCommands(e, t) {
    const n = this._sessions.get(e);
    if (!n) throw new Error(`No agent-host session callbacks for ${e}`);
    return n.getRequiredGlobalCommands === void 0 ? Dot(null) : Dot((await n.getRequiredGlobalCommands(t.subagentType)) ?? null);
  }
  async $requestAgentHostApproval(e, t) {
    const n = this._sessions.get(e);
    if (!n) throw new Error(`No agent-host session callbacks for ${e}`);
    return Dot(await n.approvalHandler(ata(t)));
  }
  async $requestAgentHostMcpElicitation(e, t) {
    const n = this._sessions.get(e);
    if (!n) throw new Error(`No agent-host session callbacks for ${e}`);
    const i = ata(t);
    return Dot(await n.mcpElicitationHandler(i.serverName, i.toolName, i.toolCallId, i.request));
  }
  async $getAgentHostBlob(e, t) {
    const n = this._sessions.get(e);
    if (!n) throw new Error(`No agent-host session callbacks for ${e}`);
    const i = await n.getBlob(t.buffer);
    return i === void 0 ? void 0 : Ai.wrap(i);
  }
  async $setAgentHostBlob(e, t, n, i) {
    const r = this._sessions.get(e);
    if (!r) throw new Error(`No agent-host session callbacks for ${e}`);
    await r.setBlob({
      blobId: t.buffer,
      blobData: n.buffer,
      locallyOnly: i
    });
  }
  async $notifyAgentHostFileChange(e, t) {
    const n = this._sessions.get(e);
    if (!n) throw new Error(`No agent-host session callbacks for ${e}`);
    await n.fileChangeHandler(ata(t));
  }
  async $requestAgentHostConversationSearch(e, t) {
    const n = this._sessions.get(e);
    if (!n) throw new Error(`No agent-host session callbacks for ${e}`);
    return Ai.wrap(await n.conversationSearchHandler(t.buffer));
  }
  async $requestAgentHostRequestContext(e, t, n) {
    const i = this._sessions.get(e);
    if (!i) throw new Error(`No agent-host session callbacks for ${e}`);
    if (i.requestContextHandler === void 0) return;
    const r = await i.requestContextHandler(t.buffer, n);
    return r === void 0 ? void 0 : Ai.wrap(r);
  }
  async $createOrResumeAgentHostCloudSubagent(e, t, n) {
    return this._getCloudSubagentBridge(e).createOrResumeCloudSubagent(t.buffer, n);
  }
  async $runAgentHostCloudSubagent(e, t, n, i) {
    const r = this._getCloudSubagentBridge(e);
    return Ai.wrap(await r.runCloudSubagent(t, n.buffer, i));
  }
  async $findAgentHostSubagentForToolCall(e, t) {
    if (t.toolCallId) return this.subagentComposerService.findSubagentForToolCall(t.toolCallId, t.parentSessionId ?? e);
  }
  async $listAgentHostSessionCatalog(e) {
    const t = this.composerDataService.allComposersData.allComposers,
      n = [];
    for (const i of t) {
      if (!WHp(i) || !this._isWorkspaceServedByThisHost(i)) continue;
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
    return n.sort((i, r) => (r.updatedAt ?? 0) - (i.updatedAt ?? 0)), Dot(n.slice(0, pxy(e)));
  }
  async $listAgentHostWorkspaceCatalog() {
    const e = await this.workspaceCatalogService.listWorkspaces();
    return e === void 0 ? void 0 : Dot(e);
  }
  catalogWorkspaceForHeader(e) {
    const t = GCe(e.workspaceIdentifier);
    if (t === void 0) return;
    const n = GAh(this.workspaceMetadataService, t, this._isRemoteWorkspace());
    if (n === void 0 || n.length === 0) return;
    const i = this.workspaceMetadataService.getMetadata(t)?.displayPath;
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
  _isWorkspaceServedByThisHost(e) {
    const t = GCe(e.workspaceIdentifier);
    return t === void 0 ? !0 : Jte(this.workspaceMetadataService, t) === this.environmentService.remoteAuthority;
  }
  selectedModelIdForLoadedComposer(e) {
    const t = this.composerDataService.getHandleIfLoaded(e);
    if (t === void 0) return;
    const n = this.modelConfigService.getSelectedModelsForComposer(t)[0]?.modelId;
    return n || void 0;
  }
  async $projectAgentHostSessionTitle(e, t) {
    if (!e) return;
    const n = this._findComposerHeader(e);
    if (!n || !MJt(n)) return;
    const i = GHp(t),
      r = i ?? "",
      s = n.name !== r;
    this._suppressCatalogTitleNotify.add(e);
    try {
      s && (this.composerDataService.setAllComposersData("allComposers", o => o.composerId === e, {
        name: r
      }), await this.composerService.renameComposer(e, r)), await this.composerDataService.manuallyPersistComposerOrThrow(e), await this.composerDataService.saveComposers(), await this.storageService.flush(), this._catalogHeaderTitleBySessionId.set(e, i);
    } finally {
      this._suppressCatalogTitleNotify.delete(e);
    }
  }
  async $hasAgentHostSessionCatalogEntry(e) {
    if (!e) return !1;
    const t = this._findComposerHeader(e);
    return t !== void 0 && MJt(t) && this._isWorkspaceServedByThisHost(t);
  }
  async $ensureAgentHostSessionLoaded(e) {
    if (!e) return !1;
    const t = this._ensureLoadedInFlight.get(e);
    if (t !== void 0) return t;
    const n = this._ensureAgentHostSessionLoaded(e).finally(() => {
      this._ensureLoadedInFlight.delete(e);
    });
    return this._ensureLoadedInFlight.set(e, n), n;
  }
  async _ensureAgentHostSessionLoaded(e) {
    if (await this._awaitCreateSessionInFlight(e), this._sessions.has(e)) return !0;
    const t = this._findComposerHeader(e);
    if (!t) return this.logService.info(`[MainThreadCursorAgentHost] ensureLoaded: no composer header for ${e} in the header window or on a loaded handle; not hydrating`), !1;
    if (!MJt(t)) return this.logService.info(`[MainThreadCursorAgentHost] ensureLoaded: ${e} is not a loadable session (draft, ephemeral, phantom, or best-of-N child); not hydrating`), !1;
    if (!this._hydratesByExactId(t)) return this.logService.info(`[MainThreadCursorAgentHost] ensureLoaded: ${e} is not this workbench's to hydrate`), !1;
    const n = await this.composerDataService.getComposerHandleById(e);
    if (!n) return this.logService.warn(`[MainThreadCursorAgentHost] ensureLoaded: composer handle missing for ${e}`), !1;
    if (await this._awaitCreateSessionInFlight(e), this._sessions.has(e)) return !0;
    const {
      conversationState: i,
      definitivelyEmpty: r
    } = await this._resolveDurableConversationState(n);
    if (await this._awaitCreateSessionInFlight(e), this._sessions.has(e)) return !0;
    const s = this._buildCatalogHydrateSessionOptions(e, n, i, r);
    return s === void 0 ? (this.logService.warn(`[MainThreadCursorAgentHost] ensureLoaded: refusing cold hydrate with unresolved workspace paths for ${e}`), !1) : (await this.createSession(e, s), this.logService.info(`[MainThreadCursorAgentHost] ensureLoaded: created host session ${e}`, {
      turnCount: i?.turns?.length ?? 0,
      coldBootstrap: this.composerAgentService.getResourceAccessor(e)?.agentHostSessionOptionsBase === void 0,
      workspacePaths: s.workspacePaths
    }), !0);
  }
  _isKnownNonHostableComposer(e) {
    if (this._sessions.has(e)) return !1;
    const t = this._findComposerHeader(e);
    return t !== void 0 && !MJt(t);
  }
  _findComposerHeader(e) {
    const t = this.composerDataService.allComposersData.allComposers.find(i => i.composerId === e);
    if (t !== void 0) return t;
    const n = this.composerDataService.getHandleIfLoaded(e);
    return n === void 0 ? void 0 : xhe(n.data);
  }
  _hydratesByExactId(e) {
    const t = e.subagentInfo?.parentComposerId;
    return t ? this._sessions.has(t) : nir({
      isGlass: !!this.environmentService.isGlass,
      currentWorkspaceId: this.workspaceContextService.getWorkspace().id,
      composerWorkspaceIdentifier: GCe(e.workspaceIdentifier) ?? p$
    });
  }
  _buildCatalogHydrateSessionOptions(e, t, n, i) {
    const r = new AN(this.storageService, e),
      s = this.composerDataService.getComposerData(t),
      o = K5h({
        composerId: e,
        composer: s,
        getComposer: b => this.composerDataService.getHandleIfLoaded(b)?.data
      }),
      a = HHp(n, i),
      c = {
        ...(a === void 0 ? {} : {
          initialHistory: a
        }),
        ...(o === void 0 ? {} : {
          owningProject: o
        }),
        getBlob: b => r.getBlob(Vh(), b),
        setBlob: async ({
          blobId: b,
          blobData: y,
          locallyOnly: w
        }) => {
          if (w) {
            await r.setBlobLocallyOnly(Vh(), b, y);
            return;
          }
          await r.setBlob(Vh(), b, y);
        },
        catalogHydrate: !0
      },
      l = this.composerAgentService.getResourceAccessor(e)?.agentHostSessionOptionsBase;
    if (l !== void 0) return {
      ...l,
      ...c
    };
    const u = s?.gitWorktree ?? s?.reservedWorktree,
      h = this._isRemoteWorkspace(),
      p = this.workspaceContextService.getWorkspace().folders.map(b => aR(b.uri, !0, h)),
      g = lxy({
        hasComposerData: s !== void 0,
        worktreePath: u?.worktreePath,
        liveWorkspaceFolderPaths: p
      }),
      f = !!this.environmentService.isGlass;
    if (g === void 0) return;
    const v = uxy(f, g);
    if (!(g.length === 0 && !v)) return this.logService.debug(`[MainThreadCursorAgentHost] ensureLoaded: cold bootstrap for ${e}`, {
      workspacePaths: g,
      worktreeMainPath: u?.mainWorktreePath,
      isGlassRoot: v
    }), {
      workspacePaths: g,
      ...(u?.mainWorktreePath !== void 0 ? {
        worktreeMainPath: u.mainWorktreePath
      } : {}),
      ...(v ? {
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
      getPermissions: $Hp,
      onDidChangePermissions: It.None,
      conversationSearchHandler: async () => new Uint8Array(),
      ...c
    };
  }
  async $readAgentHostHistory(e) {
    if (!e) return;
    const t = await this.composerDataService.getComposerHandleById(e);
    if (!t) return;
    const {
        conversationState: n,
        definitivelyEmpty: i
      } = await this._resolveDurableConversationState(t),
      r = HHp(n, i);
    return r === void 0 ? void 0 : Ai.wrap(r);
  }
  async _resolveDurableConversationState(e) {
    const t = this.composerDataService.getComposerData(e);
    if (!t) return {
      conversationState: void 0,
      definitivelyEmpty: !1
    };
    if (IIe(t.conversationState)) return {
      conversationState: t.conversationState,
      definitivelyEmpty: !1
    };
    const n = t.fullConversationHeadersOnly;
    if (n.length === 0 && !G4n(t.conversationState)) return {
      conversationState: t.conversationState,
      definitivelyEmpty: !0
    };
    if (t.status === "generating" && n.length === 1 && n[0]?.type === kr.HUMAN && !G4n(t.conversationState)) return {
      conversationState: t.conversationState ?? new ig(),
      definitivelyEmpty: !0
    };
    const i = [];
    for (let o = n.length - 1; o >= 0 && i.length < 8; o--) {
      const a = n[o];
      a?.type === kr.HUMAN && i.push(a.bubbleId);
    }
    i.length > 0 && (await this.composerDataService.ensureBubbleBodies(e, i));
    const r = this.composerDataService.getComposerData(e);
    if (!r) return {
      conversationState: t.conversationState,
      definitivelyEmpty: !1
    };
    const s = FHp({
      allHeaders: r.fullConversationHeadersOnly,
      retainedHeaders: r.fullConversationHeadersOnly,
      retainedConversationMap: r.conversationMap,
      topLevelConversationState: r.conversationState ?? new ig()
    });
    return IIe(s.conversationState) ? s.source !== "top-level-tail" && s.source !== "top-level-fallback" && this.logService.info(`[MainThreadCursorAgentHost] ensureLoaded: recovered conversationState from ${s.source} for ${e.composerId}`, {
      turnCount: s.conversationState.turns.length
    }) : this.logService.warn(`[MainThreadCursorAgentHost] ensureLoaded: transcript without checkpoint-backed conversationState for ${e.composerId}`, {
      resolutionSource: s.source,
      headerCount: n.length
    }), {
      conversationState: s.conversationState,
      definitivelyEmpty: !1
    };
  }
  _getCloudSubagentBridge(e) {
    const t = this._sessions.get(e)?.cloudSubagentBridge;
    if (t === void 0) throw new Error(`Cloud subagent bridge is not available for agent-host session ${e}.`);
    return t;
  }
  _disposeSession(e) {
    const t = this._sessions.get(e);
    t && (t.permissionsChangedDisposable.dispose(), this._sessions.delete(e));
  }
  dispose() {
    this._handlerRegistration.clear();
    for (const e of [...this._sessions.keys()]) this._disposeSession(e);
    this._permissionPushInFlight.clear(), this._permissionPushEpoch.clear(), this._terminateStreams("Agent host bridge disposed"), super.dispose();
  }
  _terminateStreams(e) {
    const t = [...this._streams.entries()];
    this._streams.clear();
    for (const [n, i] of t) i.queue.error(new Error(`${e} while ${n} was active; please retry.`)), i.cancellation.cancel(), i.cancellation.dispose();
  }
  async *startStream(e, t, n) {
    const i = `${e}-${crypto.randomUUID()}`,
      r = new So(n),
      s = new ATe(void 0),
      o = new Set();
    this._streams.set(i, {
      kind: e,
      queue: s,
      warnedDepthThresholds: o,
      cancellation: r
    });
    const a = r.token.onCancellationRequested(() => this._proxy.$cancelAgentHostProviderStream(i)),
      u = {
        watchSessions: () => this._proxy.$watchAgentHostSessions(Ai.wrap(t), i, r.token),
        watchSessionInteractions: () => this._proxy.$watchAgentHostSessionInteractions(Ai.wrap(t), i, r.token),
        watchSessionBackgroundWork: () => this._proxy.$watchAgentHostSessionBackgroundWork(Ai.wrap(t), i, r.token),
        watchSessionTurnLifecycle: () => this._proxy.$watchAgentHostSessionTurnLifecycle(Ai.wrap(t), i, r.token),
        watchTurns: () => this._proxy.$watchAgentHostTurns(i, r.token),
        attachSession: () => this._proxy.$attachAgentHostSession(Ai.wrap(t), i, r.token)
      }[e]().catch(h => s.error(h instanceof Error ? h : new Error(String(h))));
    try {
      for await (const h of s) yield h.buffer;
      await u;
    } finally {
      r.cancel(), a.dispose(), this._streams.delete(i), r.dispose();
    }
  }
};
jHp = re([Wg(zp.MainThreadCursorAgentHost), C(1, Gn), C(2, hpe), C(3, Qs), C(4, Hh), C(5, S4), C(6, _n), C(7, ei), C(8, nr), C(9, Co), C(10, Zit), C(11, Jy), C(12, G2), C(13, UHp)], jHp), I(), Sc(), we(), h_o(), Xn(), Ohe();
var VHp = class extends Ee {
  constructor(e, t, n) {
    super(), this.agentHostModuleService = t, this.logService = n;
  }
  $setAgentHostServingModule(e) {
    const t = yXg(e);
    e !== void 0 && t === void 0 && this.logService.warn("[agent host] dropped a serving module report that does not parse"), this.agentHostModuleService.report(this, t, t === void 0 ? void 0 : tJv(e));
  }
  dispose() {
    this.agentHostModuleService.reporterGone(this), super.dispose();
  }
};
VHp = re([Wg(zp.MainThreadAgentHostModule), C(1, XLe), C(2, Gn)], VHp), I(), we(), I(), ej(), gn(), Lr(), ii(), Ct(), we(), Mn(), nt(), Xn(), dye();
var qHp = vn("agentHostTurnsService"),
  zHp = [1e3, 5e3, 15e3, 6e4],
  cta = class extends Ee {
    constructor(e, t) {
      super(), this.providerService = e, this.logService = t, this._onDidChangeWatching = this._register(new be()), this.onDidChangeWatching = this._onDidChangeWatching.event, this._onDidStartTurn = this._register(new be()), this.onDidStartTurn = this._onDidStartTurn.event, this._onDidEndTurn = this._register(new be()), this.onDidEndTurn = this._onDidEndTurn.event, this._isWatching = !1, this.watches = 0, this._register(this.providerService.onDidChangeRegistration(() => {
        this.stop(), this.watches > 0 && this.start();
      })), this._register(en(() => this.stop()));
    }
    get isWatching() {
      return this._isWatching;
    }
    watch() {
      this.watches++ === 0 && this.start();
      let e = !1;
      return en(() => {
        e || (e = !0, --this.watches === 0 && this.stop());
      });
    }
    start() {
      if (!this.providerService.hasProvider()) return;
      const e = new So();
      this.stream = e, this.run(e.token);
    }
    stop() {
      this.stream?.dispose(!0), this.stream = void 0, this.setWatching(!1);
    }
    async run(e) {
      let t = 0;
      for (; !e.isCancellationRequested;) {
        let n;
        try {
          for await (const i of this.providerService.watchTurns(e)) {
            if (e.isCancellationRequested) return;
            const {
              event: r
            } = ELo.fromBinary(i);
            if (r.case === "ready") t = 0, this.setWatching(!0);else if (r.case === "turn") {
              const {
                sessionId: s,
                event: o
              } = r.value;
              o.case === "started" ? this._onDidStartTurn.fire({
                sessionId: s,
                turnId: o.value.turnId
              }) : o.case === "settled" && this._onDidEndTurn.fire({
                sessionId: s,
                turnId: o.value.turnId
              });
            }
          }
        } catch (i) {
          n = i;
        }
        if (e.isCancellationRequested) return;
        this.setWatching(!1), t === 0 && this.logService.warn(`[AgentHostTurns] Turn stream ${n === void 0 ? "ended" : `failed: ${Wm(n)}`}; retrying`);
        try {
          await $l(zHp[Math.min(t, zHp.length - 1)], e);
        } catch {
          return;
        }
        t++;
      }
    }
    setWatching(e) {
      this._isWatching !== e && (this._isWatching = e, this._onDidChangeWatching.fire(e));
    }
  };
cta = re([C(0, hpe), C(1, Gn)], cta), un(qHp, cta, 1);