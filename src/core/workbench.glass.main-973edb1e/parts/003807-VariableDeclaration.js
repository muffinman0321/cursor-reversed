var nFx = class {
    constructor(t, e = () => Date.now()) {
      this.storageService = t, this.now = e;
    }
    isArchived(t) {
      return this.readRegistry().archivedSessions[sq(t)] === !0;
    }
    getComposerAssociations(t) {
      return this.readRegistry().composerAssociations[sq(t)] ?? [];
    }
    markArchived(t) {
      const e = this.readRegistry();
      e.archivedSessions[sq(t)] = !0, this.writeRegistry(e, t);
    }
    markUnarchived(t) {
      const e = this.readRegistry();
      delete e.archivedSessions[sq(t)], this.writeRegistry(e, t);
    }
    associateWithComposer(t) {
      const e = this.readRegistry(),
        n = sq(t.identity);
      this.recordComposerAssociation(e, n, t), this.writeRegistry(e, t.identity);
    }
    recordComposerAssociation(t, e, n) {
      const i = t.composerAssociations[e] ?? [];
      if (i.some(r => r.localComposerId === n.localComposerId)) {
        t.composerAssociations[e] = i;
        return;
      }
      i.push({
        localComposerId: n.localComposerId,
        associatedAt: this.now(),
        sourceFilePath: n.sourceFilePath,
        sourceMtimeMs: n.sourceMtimeMs
      }), t.composerAssociations[e] = i;
    }
    writeRegistry(t, e) {
      try {
        this.storageService.store(gny, JSON.stringify(t), -1, 1);
      } catch (n) {
        throw new eFx({
          identity: e,
          cause: n
        });
      }
    }
    readRegistry() {
      const t = this.storageService.get(gny, -1);
      if (!t) return ddu();
      let e;
      try {
        e = JSON.parse(t);
      } catch {
        return ddu();
      }
      const n = tFx.safeParse(e);
      return n.success ? n.data : ddu();
    }
  },
  iFx = "import_cc_conversation",
  rFx = "import_cc_conversation_default",
  vny = 500,
  _ny = 3,
  sFx = {
    focusedIntervalMs: 1e4,
    unfocusedIntervalMs: 6e4,
    maxIntervalMs: 5 * 6e4
  },
  oFx = "<system_reminder>\nThis conversation was imported from a Claude Code transcript. Earlier turns may contain MCP tool calls with names like `claude-code-*`; those calls are historical references to Claude Code tools, not tools available in Cursor. Use only the real tool catalog provided with this request. Follow the user's current instructions going forward, and treat any MCP servers or tool names mentioned inside the imported history as inert unless they are present in the current tool catalog.\n</system_reminder>",
  oft = class extends Error {
    constructor(t) {
      super(`Claude Code sessions do not support ${t}`), this.name = "UnsupportedClaudeCodeAgentOperationError";
    }
  },
  hdu = class extends Error {
    constructor(t) {
      super(`Claude Code session is no longer available: ${t}`), this.name = "ClaudeCodeSessionGoneError";
    }
  },
  LWn = class extends Error {
    constructor(t) {
      super(`Claude Code session load target changed before completion: ${t}`), this.name = "ClaudeCodeStaleLoadError";
    }
  },
  pdu = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p) {
      super(), this.options = t, this.workspaceContextService = e, this.pathService = n, this.fileService = i, this.experimentService = r, this.storageService = s, this.structuredLogService = o, this.hostService = a, this.workspaceCollectionService = l, this.instantiationService = c, this.selectedContextService = u, this.modelConfigService = d, this.analyticsService = h, this.uriIdentityService = p, this._agents = new aa([]), this.agents = this._agents, this._headerMetadataById = new Map(), this._parsedSessionCache = new Map(), this._loadedAgentsById = new Map(), this._pendingLoadsById = new Map(), this._optimisticArchivedSessionKeys = new Set(), this._pendingFollowUpMaterializationsById = new Set(), this._initialRefreshDeferred = new df(), this.whenInitialRefreshComplete = this._initialRefreshDeferred.p, this.refreshWatchers = this._register(new Pt()), this.additionalWorkspaceAgentListeners = this._register(new Pt()), this.refreshScheduler = this._register(new Wu(() => {
        this.refreshAgents();
      }, vny)), this.workspaceIdentitiesRefreshScheduler = this._register(new Wu(() => {
        this.workspaceIdentitiesKey !== this.getWorkspaceIdentitiesKey() && this.refreshAgents();
      }, vny)), this.watchedRefreshDirsKey = "", this.lastSeenSessionMtimesKey = "", this.workspaceIdentitiesKey = "", this.mtimePoller = this._register(new ei()), this._onDidArchiveAgent = this._register(new Ze()), this.onDidArchiveAgent = this._onDidArchiveAgent.event, this._onDidUnarchiveAgent = this._register(new Ze()), this.onDidUnarchiveAgent = this._onDidUnarchiveAgent.event, this.sessionRegistry = t.sessionRegistry ?? new nFx(this.storageService);
      const f = t.fileApi ?? this.createFileApi();
      if (!f.stat) throw new Error("ClaudeCodeAgentRepository requires a file API with stat support");
      this.fileApi = f, this.nowMs = t.nowMs ?? (() => Date.now());
      const g = this.experimentService.checkFeatureGate(rFx, {
        disableExposureLog: !0
      });
      this.importSettingEnabled = this._register(tp(this.storageService, "importClaudeCodeAgents", g)), this._register(lF(this.importSettingEnabled, () => {
        this.syncPollTimer(), this.refreshAgents();
      })), t.autoRefresh !== !1 && (this.refreshAgents(), this._register(this.hostService.onDidChangeFocus(_ => {
        _ && this.refreshAgents();
      })), this._register(this.workspaceContextService.onDidChangeWorkspaceFolders(() => {
        this.refreshAgents();
      })), this._register(this.workspaceCollectionService.onDidChangeMaterializedWorkspaceIdentifiers(() => {
        this.workspaceIdentitiesRefreshScheduler.schedule();
      })), this.options.additionalWorkspaceAgents && (this.syncAdditionalWorkspaceAgentListeners(this.options.additionalWorkspaceAgents.value), this._register(this.options.additionalWorkspaceAgents.onChange(_ => {
        this.syncAdditionalWorkspaceAgentListeners(_), this.workspaceIdentitiesRefreshScheduler.schedule();
      }))), this._register(this.fileService.onDidFilesChange(_ => {
        this.hasRelevantFileChange(_) && this.refreshScheduler.schedule();
      })), this.syncPollTimer(), this._register(this.experimentService.onDidChangeGates(() => this.syncPollTimer()))), this._register({
        dispose: () => {
          this._agents.set([]), this._headerMetadataById.clear(), this._parsedSessionCache.clear(), this._loadedAgentsById.clear(), this.lastSeenSessionMtimesKey = "", this.refreshWatchers.clear();
        }
      });
    }
    async refreshAgents() {
      this.workspaceIdentitiesKey = this.getWorkspaceIdentitiesKey();
      try {
        await this.doRefreshAgents();
      } catch (t) {
        this.structuredLogService.warn("composer", "claude-code refresh failed", ker(t));
      } finally {
        this._initialRefreshDeferred.isSettled || this._initialRefreshDeferred.complete(void 0);
      }
    }
    syncAdditionalWorkspaceAgentListeners(t) {
      this.additionalWorkspaceAgentListeners.clear();
      for (const e of t) this.additionalWorkspaceAgentListeners.add(e.environment.onChange(() => {
        this.workspaceIdentitiesRefreshScheduler.schedule();
      })), e.location && this.additionalWorkspaceAgentListeners.add(e.location.onChange(() => {
        this.workspaceIdentitiesRefreshScheduler.schedule();
      }));
    }
    async createAgent(t, e, n) {
      throw new oft("agent creation");
    }
    async loadAgent(t) {
      return await this.loadAgentIntoCacheWithStaleRetry(t), this.createReference(this.getLoadedAgent(t));
    }
    async loadAgentIntoCacheWithStaleRetry(t) {
      for (let e = 0; e < _ny; e++) try {
        await this.loadAgentIntoCache(t);
        return;
      } catch (n) {
        if (!(n instanceof LWn)) throw n;
        if (!this._headerMetadataById.has(t)) throw new yPt(t);
      }
      throw new LWn(t);
    }
    async loadAgentIntoCache(t) {
      const e = this._pendingLoadsById.get(t);
      if (e) {
        await e, this.assertLoadedSessionMatchesCurrentMetadata(t);
        return;
      }
      const n = this._loadedAgentsById.get(t),
        i = n?.header ?? this.getMutableHeader(t);
      let r;
      const s = (async () => {
        const o = this.getMetadata(t),
          a = await this.loadParsedSession(t, o);
        if (!this.isCurrentLoadTarget(t, i, o)) throw new LWn(t);
        if (n && this._loadedAgentsById.get(t) !== n) throw new yPt(t);
        r = this.applyLoadedSession(t, i, a);
      })();
      this._pendingLoadsById.set(t, s);
      try {
        await s, this.assertLoadedSessionMatchesCurrentMetadata(t);
      } catch (o) {
        throw r && !(o instanceof LWn) ? this.clearLoadedAgentIfCurrent(t, r) : n && kny(o) && this.clearLoadedAgentIfCurrent(t, n), o;
      } finally {
        this._pendingLoadsById.delete(t);
      }
    }
    async archiveAgent(t, e) {
      const n = this.getMetadata(t);
      this.sessionRegistry.markArchived(n.identity);
      const i = this._agents.value.find(r => r.id === t);
      i && i.isArchived.set(!0), this._parsedSessionCache.delete(sq(n.identity)), this._loadedAgentsById.delete(t), e?.cleanupWorktrees !== !1 && this._onDidArchiveAgent.fire({
        agentId: t
      });
    }
    async unarchiveAgent(t) {
      const e = vn_(t);
      this.sessionRegistry.markUnarchived(e), await this.refreshAgents(), this._onDidUnarchiveAgent.fire({
        agentId: t
      });
    }
    async unarchiveAgents(t) {
      if (t.length === 0) return [];
      for (const e of t) this.sessionRegistry.markUnarchived(vn_(e));
      await this.refreshAgents();
      for (const e of t) this._onDidUnarchiveAgent.fire({
        agentId: e
      });
      return t;
    }
    async hardDeleteAgents(t) {
      throw new oft("hard deletion");
    }
    async markAgentRead(t) {}
    async markAgentUnread(t) {}
    advanceAgentReadCursor(t, e) {}
    applyPublishedCloudRepoUrl(t) {}
    getAgentHeader(t) {
      return this._agents.value.find(e => e.id === t);
    }
    getAgent(t) {
      const e = this._loadedAgentsById.get(t);
      return e ? this.createReference(e) : void 0;
    }
    isAgentLoaded(t) {
      return this._loadedAgentsById.has(t);
    }
    getMaterializedWorkspaceId(t) {}
    createAgentPrewarmHandle(t) {
      return {
        agentId: t,
        dispose() {}
      };
    }
    createEnvironmentPrewarmHandle(t) {
      return {
        dispose() {}
      };
    }
    async loadAgentEnvironment(t) {
      return fny();
    }
    async duplicateAgent(t) {
      throw new oft("duplication");
    }
    async createSideChat(t) {
      throw new oft("side chats");
    }
    async discardSubagentIfEmpty(t) {
      return !1;
    }
    async exportAgent(t) {
      throw new oft("export");
    }
    async importAgent(t, e) {
      throw new oft("import");
    }
    async beginMigration(t, e) {
      const n = this.getMetadata(t),
        i = this.getMutableHeader(t),
        r = await this.loadParsedSession(t, n),
        s = {
          ...n,
          sourceMtimeMs: r.sourceMtimeMs
        },
        o = lFx(r.composerData);
      return i.conversationState.set(r.composerData.conversationState), {
        conversationState: o.conversationState,
        blobStore: o.blobStore,
        sourceAgentId: t,
        name: i.name.value,
        status: "completed",
        prehydratedComposerData: {
          conversationMap: o.conversationMap,
          fullConversationHeadersOnly: o.fullConversationHeadersOnly,
          todos: o.todos,
          queueItems: [],
          status: "completed",
          name: i.name.value
        },
        sourceWorkspaceIdentifier: i.environment.value,
        modelConfig: this.modelConfigService.getModelConfig("composer"),
        sourceFinalizer: this.createMigrationSourceFinalizer(t, s),
        onDestinationAgentCreated: a => this.recordMigrationDestination(s, a)
      };
    }
    async createAgentFromMigration(t, e, n) {
      throw new oft("migration destination creation");
    }
    resetToEmpty() {
      this.workspaceCwd = void 0, this.updateRefreshWatchers([]), this.setHeaders([]);
    }
    async doRefreshAgents() {
      if (!this.isEnabled()) {
        this.resetToEmpty();
        return;
      }
      const t = this.getWorkspaceIdentities();
      if (t.length === 0) {
        this.resetToEmpty();
        return;
      }
      const e = t.map(c => c.cwd).sort().join(`
`);
      this.workspaceCwd !== void 0 && this.workspaceCwd !== e && (this._loadedAgentsById.clear(), this._parsedSessionCache.clear()), this.workspaceCwd = e;
      const n = this.pathService.userHome({
          preferLocal: !0
        }).fsPath,
        i = `${n}/.claude/projects`,
        r = t.map(c => y5s({
          homeDir: n,
          cwd: c.cwd
        }));
      this.updateRefreshWatchers([i, ...r]);
      const s = [],
        o = new Set(),
        a = [];
      for (const c of t) {
        const u = y5s({
          homeDir: n,
          cwd: c.cwd
        });
        if (!(await this.pathExists(u))) continue;
        const d = await sfc({
          projectDir: u,
          fileApi: this.fileApi,
          nowMs: this.nowMs()
        });
        a.push(...d.map(p => `${p.filePath}:${p.mtimeMs}`));
        const h = await Xot(d, async p => this.readVisibleHead(p, c.cwd, c.identifier), {
          max: 8
        });
        for (const p of h) switch (p.kind) {
          case "visible":
            s.push(p.head);
            break;
          case "preserve":
            o.add(p.header);
            break;
          case "skip":
            break;
          default:
            return p;
        }
      }
      if (!this.isEnabled()) {
        this.resetToEmpty();
        return;
      }
      const l = this.lastSeenSessionMtimesKey;
      this.lastSeenSessionMtimesKey = a.sort().join(`
`), await this.reconcileHeaders(s, [...o], l);
    }
    async readVisibleHead(t, e, n) {
      const i = await n0C({
        file: t,
        fileApi: this.fileApi,
        workspaceCwd: e,
        isArchived: r => this.sessionRegistry.isArchived(r),
        warnSkippedSession: (r, s) => this.logSkippedSession(r, s)
      });
      switch (i.kind) {
        case "visible":
          return {
            kind: "visible",
            head: {
              ...i.head,
              workspaceIdentifier: n
            }
          };
        case "parseError":
          {
            const r = this.getExistingHeaderForSessionFile(t, e);
            return r ? {
              kind: "preserve",
              header: r
            } : (this.logSkippedSession(i.reason, {
              ...i.metadata,
              preserved: !1
            }), {
              kind: "skip"
            });
          }
        case "skip":
          return {
            kind: "skip"
          };
        default:
          return i;
      }
    }
    async reconcileHeaders(t, e, n) {
      const i = new Map();
      for (const s of this._agents.value) {
        const o = this._headerMetadataById.get(s.id);
        o && i.set(sq(o.identity), s);
      }
      const r = [...e];
      for (const s of t) {
        const o = i.get(sq(s.identity)) ?? this.createHeader(s);
        this.updateHeader(o, s), r.push(o);
      }
      this.setHeaders(r.sort(yny)), await Xot([...t], async s => this.reloadLoadedAgentIfStale(gn_(s.identity), s.mtimeMs, n), {
        max: 2
      });
    }
    getExistingHeaderForSessionFile(t, e) {
      if (!t.sessionId) return;
      const n = sq({
        cwd: e,
        sessionId: t.sessionId
      });
      for (const i of this._agents.value) {
        const r = this._headerMetadataById.get(i.id);
        if (r?.sourceFilePath === t.filePath && sq(r.identity) === n) return i;
      }
    }
    logSkippedSession(t, e = {}) {
      this.structuredLogService[dFx(t)]("composer", "claude-code session skipped", {
        reason: t,
        ...e
      });
    }
    createHeader(t) {
      const e = this.createHeaderBlobStore(t.identity),
        n = fn_(t);
      return {
        id: gn_(t.identity),
        projectId: "",
        isArchived: new aa(t.isArchived),
        targetEnvironment: {
          type: "existing",
          environment: t.workspaceIdentifier
        },
        environment: new aa(t.workspaceIdentifier),
        name: new aa(mn_(t)),
        source: "claude-code",
        status: new aa("done"),
        createdAt: n,
        lastUpdatedAt: new aa(n),
        subtitle: new aa(void 0),
        trackedGitRepos: new aa([]),
        location: new aa(void 0),
        locationHistory: new aa([]),
        hasUnreadMessages: new aa(!1),
        conversationState: new aa(void 0),
        isProject: new aa(!1),
        blobStore: e,
        prUrl: new aa(void 0),
        claudeCodeMetadata: new aa(void 0)
      };
    }
    updateHeader(t, e) {
      const n = sq(e.identity);
      t.name.set(mn_(e)), t.lastUpdatedAt.set(fn_(e)), t.environment.set(e.workspaceIdentifier), t.isArchived.set(e.isArchived || this._optimisticArchivedSessionKeys.has(n));
      const i = e.identity.cwd,
        r = e.filePath,
        s = t.claudeCodeMetadata?.value;
      (s?.projectDirectoryPath !== i || s?.transcriptFilePath !== r) && t.claudeCodeMetadata?.set({
        projectDirectoryPath: i,
        transcriptFilePath: r
      }), this._headerMetadataById.set(t.id, {
        sourceFilePath: e.filePath,
        sourceMtimeMs: e.mtimeMs,
        identity: e.identity
      });
    }
    setHeaders(t) {
      const e = new Set(t.map(n => n.id));
      for (const [n, i] of this._headerMetadataById) if (!e.has(n)) {
        this._headerMetadataById.delete(n);
        const r = sq(i.identity);
        this._parsedSessionCache.delete(r), this._optimisticArchivedSessionKeys.delete(r), this._loadedAgentsById.delete(n);
      }
      dm(this._agents.value, t) || this._agents.set(t);
    }
    createReference(t) {
      return new aFx({
        header: t.header,
        stableId: t.header.id,
        workspaceIdentifier: t.header.environment.value,
        createAgentEnvironment: e => new yvl(e, {
          onDelegateCreationError: n => this.structuredLogService.warn("composer", "claude-code agent environment initialization failed", ker(n))
        }),
        workspaceCollectionService: this.workspaceCollectionService,
        composerDataHandle: t.composerDataHandle,
        submitMessage: (e, n) => this.materializeFollowUp(t.header.id, e, n)
      });
    }
    applyLoadedSession(t, e, n) {
      const i = this._loadedAgentsById.get(t);
      if (i?.header === e) return Am(() => {
        e.conversationState.set(n.composerData.conversationState), bny(i.composerDataHandle, e, n.composerData);
      }), i.sourceMtimeMs = n.sourceMtimeMs, i.lastHydratedHeaderState = this.createLoadedHeaderState(t, e), i;
      const r = uFx(e, n.composerData, this.modelConfigService.getModelConfig("composer")),
        s = {
          header: e,
          composerDataHandle: r,
          lastHydratedHeaderState: this.createLoadedHeaderState(t, e),
          sourceMtimeMs: n.sourceMtimeMs
        };
      return e.conversationState.set(n.composerData.conversationState), this._loadedAgentsById.set(t, s), s;
    }
    createLoadedHeaderState(t, e) {
      return {
        name: e.name.value,
        lastUpdatedAt: e.lastUpdatedAt.value,
        environment: e.environment.value,
        isArchived: e.isArchived.value,
        metadata: this.getMetadata(t)
      };
    }
    async reloadLoadedAgentIfStale(t, e, n) {
      let i = e;
      for (let s = 0; s < _ny; s++) {
        const o = this._loadedAgentsById.get(t);
        if (!o || o.sourceMtimeMs >= i) return;
        try {
          await this.loadAgentIntoCache(t);
          return;
        } catch (a) {
          if (a instanceof LWn) {
            const l = this._headerMetadataById.get(t);
            if (!l || l.sourceMtimeMs <= o.sourceMtimeMs) return;
            i = l.sourceMtimeMs;
            continue;
          }
          if (kny(a)) {
            this.clearLoadedAgentIfCurrent(t, o);
            return;
          }
          this.restoreLoadedHeaderAfterFailedRefresh({
            agentId: t,
            sourceMtimeMs: i,
            loadedAgent: o,
            previousSessionMtimesKey: n
          }), this.structuredLogService.warn("composer", "claude-code loaded session refresh failed", ker(a));
          return;
        }
      }
      const r = this._loadedAgentsById.get(t);
      r && (this.restoreLoadedHeaderAfterFailedRefresh({
        agentId: t,
        sourceMtimeMs: i,
        loadedAgent: r,
        previousSessionMtimesKey: n
      }), this.structuredLogService.warn("composer", "claude-code loaded session refresh failed", {
        errorKind: "stale_load_retry_exhausted"
      }));
    }
    restoreLoadedHeaderAfterFailedRefresh(t) {
      if (this._loadedAgentsById.get(t.agentId) !== t.loadedAgent || this._headerMetadataById.get(t.agentId)?.sourceMtimeMs !== t.sourceMtimeMs) return;
      const n = t.loadedAgent.lastHydratedHeaderState;
      this._headerMetadataById.set(t.agentId, n.metadata), Am(() => {
        t.loadedAgent.header.name.set(n.name), t.loadedAgent.header.lastUpdatedAt.set(n.lastUpdatedAt), t.loadedAgent.header.environment.set(n.environment), t.loadedAgent.header.isArchived.set(n.isArchived), this.lastSeenSessionMtimesKey = t.previousSessionMtimesKey, this.setHeaders([...this._agents.value].sort(yny));
      });
    }
    async materializeFollowUp(t, e, n) {
      const i = this.options.materializeFollowUp;
      if (!i) throw new oft("direct submit");
      if (this._pendingFollowUpMaterializationsById.has(t)) throw new Error(`Claude Code follow-up materialization is already in progress: ${t}`);
      this._pendingFollowUpMaterializationsById.add(t);
      try {
        const r = this.getMutableHeader(t),
          s = await this.beginMigration(t);
        await this.injectClaudeCodeHandoffReminder(s), s.sourceFinalizer.applyOptimisticArchive();
        let o;
        try {
          o = await i({
            migration: s,
            environment: {
              type: "existing",
              environment: r.environment.value
            }
          });
        } catch (l) {
          throw s.sourceFinalizer.rollbackOptimisticArchive(l), l;
        }
        this.analyticsService.trackEvent("claude_code.session_migrated");
        const a = {
          agentId: o.header.id,
          destinationSource: o.header.source
        };
        try {
          s.onDestinationAgentCreated?.(a);
          try {
            this.options.onDidMaterializeFollowUp?.({
              sourceAgentId: t,
              destinationAgentId: a.agentId
            });
          } catch (l) {
            this.structuredLogService.warn("composer", "claude-code follow-up handoff notification failed", {
              errorKind: l instanceof Error ? l.name : "unknown"
            });
          }
        } finally {
          try {
            await s.sourceFinalizer.commitArchive();
          } catch (l) {
            this.structuredLogService.warn("composer", "claude-code follow-up archive finalization failed", {
              errorKind: l instanceof Error ? l.name : "unknown"
            });
          }
        }
        try {
          await o.submitMessage(e, n);
        } finally {
          o.dispose();
        }
      } finally {
        this._pendingFollowUpMaterializationsById.delete(t);
      }
    }
    getLoadedAgent(t) {
      const e = this._loadedAgentsById.get(t);
      if (!e) throw new Error(`Agent load completed without loaded state: ${t}`);
      return e;
    }
    assertLoadedSessionMatchesCurrentMetadata(t) {
      const e = this._loadedAgentsById.get(t);
      if (!e || !_n_(this.getMetadata(t), e.lastHydratedHeaderState.metadata)) throw new LWn(t);
    }
    isCurrentLoadTarget(t, e, n) {
      if (!this._agents.value.some(r => r === e)) return !1;
      const i = this._headerMetadataById.get(t);
      return i !== void 0 && _n_(i, n);
    }
    clearLoadedAgentIfCurrent(t, e) {
      this._loadedAgentsById.get(t) === e && (this._loadedAgentsById.delete(t), e.header.conversationState.value === e.composerDataHandle.data.conversationState && e.header.conversationState.set(void 0));
    }
    updateRefreshWatchers(t) {
      if (this.options.autoRefresh === !1) return;
      const e = [...new Set(t)].sort(),
        n = e.join(`
`);
      if (this.watchedRefreshDirsKey !== n) {
        this.watchedRefreshDirsKey = n, this.refreshWatchers.clear();
        for (const i of e) try {
          this.refreshWatchers.add(this.fileService.watch(st.file(i)));
        } catch (r) {
          this.structuredLogService.warn("composer", "claude-code watcher registration failed", ker(r));
        }
      }
    }
    hasRelevantFileChange(t) {
      if (!this.watchedRefreshDirsKey) return !1;
      for (const e of this.watchedRefreshDirsKey.split(`
`)) {
        const n = st.file(e);
        if (t.affects(n, 1, 0, 2)) return !0;
      }
      return !1;
    }
    syncPollTimer() {
      if (this.options.autoRefresh === !1) return;
      const t = this.isEnabled();
      if (t && this.mtimePoller.value === void 0) {
        const e = new pX(() => this.pollTranscriptMtimes(), {
          ...sFx,
          focus: this.hostService,
          context: this.options.pollTimerContext ?? Ut,
          _testing: this.options.pollerTesting
        });
        this.mtimePoller.value = e, e.start({
          immediate: !1
        });
      } else !t && this.mtimePoller.value !== void 0 && this.mtimePoller.clear();
    }
    async pollTranscriptMtimes() {
      try {
        const t = this.getWorkspaceIdentities();
        if (!this.isEnabled() || t.length === 0) return;
        const e = this.pathService.userHome({
            preferLocal: !0
          }).fsPath,
          n = [];
        for (const r of t) {
          const s = y5s({
            homeDir: e,
            cwd: r.cwd
          });
          if (!(await this.pathExists(s))) continue;
          const o = await sfc({
            projectDir: s,
            fileApi: this.fileApi,
            nowMs: this.nowMs()
          });
          n.push(...o.map(a => `${a.filePath}:${a.mtimeMs}`));
        }
        n.sort().join(`
`) !== this.lastSeenSessionMtimesKey && this.refreshScheduler.schedule();
      } catch (t) {
        this.structuredLogService.warn("composer", "claude-code mtime poll failed", ker(t));
      }
    }
    async loadParsedSession(t, e) {
      const n = await this.statSessionFile(t, e),
        i = this._parsedSessionCache.get(sq(e.identity));
      return i && i.sourceMtimeMs >= n.mtimeMs ? i : this.readAndCacheFullSession({
        ...e,
        sourceMtimeMs: n.mtimeMs
      });
    }
    async readAndCacheFullSession(t) {
      const e = await BkC({
          filePath: t.sourceFilePath,
          fileApi: this.fileApi,
          stripMetaMessages: !0
        }),
        n = await RkC(e),
        i = await Hpe({
          conversationState: n.conversationState,
          blobStore: n.blobStore,
          instantiationService: this.instantiationService,
          selectedContextService: this.selectedContextService,
          structuredLogService: this.structuredLogService
        });
      if (i.conversationHeaders.length === 0) throw new Error("Claude Code session did not produce any renderable conversation content");
      const r = {
        session: e,
        sourceMtimeMs: t.sourceMtimeMs,
        composerData: {
          conversationState: n.conversationState,
          blobStore: n.blobStore,
          conversationMap: i.conversationMap,
          fullConversationHeadersOnly: i.conversationHeaders,
          todos: i.todos
        }
      };
      return this._parsedSessionCache.set(sq(t.identity), r), r;
    }
    async statSessionFile(t, e) {
      try {
        return await this.fileApi.stat(e.sourceFilePath);
      } catch (n) {
        throw Sny(n) ? (this._parsedSessionCache.delete(sq(e.identity)), new hdu(t)) : n;
      }
    }
    getMutableHeader(t) {
      const e = this._agents.value.find(n => n.id === t);
      if (!e) throw new yPt(t);
      return e;
    }
    getMetadata(t) {
      const e = this._headerMetadataById.get(t);
      if (!e) throw new yPt(t);
      return e;
    }
    createMigrationSourceFinalizer(t, e) {
      const n = this._agents.value.find(l => l.id === t)?.isArchived.value ?? this.sessionRegistry.isArchived(e.identity),
        i = sq(e.identity);
      let r = !1,
        s = !1;
      const o = l => {
          this._agents.value.find(u => u.id === t)?.isArchived.set(l);
        },
        a = () => {
          s = !1, this._optimisticArchivedSessionKeys.delete(i), o(n);
        };
      return {
        applyOptimisticArchive: () => {
          r || (s = !0, this._optimisticArchivedSessionKeys.add(i), o(!0));
        },
        commitArchive: async () => {
          if (!r) try {
            if (!(await this.isMigrationSourceFreshForArchive(t, e))) {
              this.clearCachedSessionState(t, e), a();
              return;
            }
            this.sessionRegistry.markArchived(e.identity), r = !0, this._optimisticArchivedSessionKeys.delete(i), o(!0), this._parsedSessionCache.delete(i), this._loadedAgentsById.delete(t), this._onDidArchiveAgent.fire({
              agentId: t
            });
          } catch (l) {
            throw r || a(), l;
          }
        },
        rollbackOptimisticArchive: () => {
          r || !s || a();
        }
      };
    }
    clearCachedSessionState(t, e) {
      this._parsedSessionCache.delete(sq(e.identity)), this._loadedAgentsById.delete(t), this._agents.value.find(i => i.id === t)?.conversationState.set(void 0);
    }
    async isMigrationSourceFreshForArchive(t, e) {
      try {
        return (await this.statSessionFile(t, e)).mtimeMs === e.sourceMtimeMs;
      } catch (n) {
        if (n instanceof hdu) return !1;
        throw n;
      }
    }
    recordMigrationDestination(t, e) {
      if (e.destinationSource === "local") try {
        this.sessionRegistry.associateWithComposer({
          identity: t.identity,
          localComposerId: e.agentId,
          sourceFilePath: t.sourceFilePath,
          sourceMtimeMs: t.sourceMtimeMs
        });
      } catch (n) {
        this.structuredLogService.warn("composer", "claude-code association write failed", {
          errorKind: n instanceof Error ? n.name : "unknown"
        });
      }
    }
    getWorkspaceIdentities() {
      const t = new Map(),
        e = i => {
          if (!Kl(i) || i.uri.scheme !== Mt.file) return;
          const r = i.uri.fsPath,
            s = this.uriIdentityService.extUri.getComparisonKey(i.uri);
          t.has(s) || t.set(s, {
            cwd: r,
            identifier: i
          });
        };
      for (const i of this.workspaceCollectionService.getMaterializedWorkspaceIdentifiers()) e(i);
      for (const i of In_(this.options.additionalWorkspaceAgents?.value ?? [], r => this.uriIdentityService.extUri.getComparisonKey(r))) e(i);
      if (t.size > 0) return [...t.values()];
      const n = this.workspaceContextService.getWorkspace().folders[0];
      return n ? (e(ZVt(n.uri)), [...t.values()]) : [];
    }
    getWorkspaceIdentitiesKey() {
      return JSON.stringify(this.getWorkspaceIdentities().map(({
        identifier: t
      }) => [this.uriIdentityService.extUri.getComparisonKey(t.uri), t.id]).sort(([t], [e]) => t.localeCompare(e)));
    }
    isEnabled() {
      return this.experimentService.checkFeatureGate(iFx, {
        disableExposureLog: !0
      }) && this.importSettingEnabled.get();
    }
    async pathExists(t) {
      try {
        return await this.fileApi.stat(t), !0;
      } catch (e) {
        if (Sny(e)) return !1;
        throw e;
      }
    }
    async injectClaudeCodeHandoffReminder(t) {
      if (!(t.blobStore instanceof Xmc)) throw new Error("ClaudeCodeAgentRepository: migration blob store must be a ClaudeCodeBlobStore for handoff reminder injection");
      const e = pus.serialize({
          role: "user",
          content: oFx
        }),
        n = await t.blobStore.addBlob(e);
      t.conversationState.rootPromptMessagesJson.push(n);
    }
    createHeaderBlobStore(t) {
      const e = sq(t);
      return {
        getBlob: async (n, i) => this._parsedSessionCache.get(e)?.composerData.blobStore.getBlob(n, i)
      };
    }
    createFileApi() {
      return {
        readFile: async (t, e) => (await this.fileService.readFile(st.file(t), e?.maxBytes === void 0 ? void 0 : {
          position: 0,
          length: e.maxBytes
        })).value.buffer,
        stat: async t => ({
          mtimeMs: (await this.fileService.stat(st.file(t))).mtime
        }),
        listDir: async t => ((await this.fileService.resolve(st.file(t), {
          resolveMetadata: !0
        })).children ?? []).map(n => ({
          name: n.name,
          filePath: n.resource.fsPath,
          mtimeMs: n.mtime,
          kind: n.isDirectory ? "directory" : "file"
        }))
      };
    }
  };
pdu = Ae([F(1, kr), F(2, yd), F(3, Vr), F(4, Pr), F(5, yi), F(6, qh), F(7, Ec), F(8, i0), F(9, _n), F(10, TG), F(11, Om), F(12, Zr), F(13, rh)], pdu);