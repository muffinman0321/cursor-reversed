var mny = class Cgy extends at {
  constructor(e, n, i, r, s, o, a, l, c, u, d) {
    super(), this.localRepo = e, this.cloudRepo = n, this.draftRepo = i, this.claudeCodeRepo = r, this.systemNotificationService = s, this.reactiveStorageService = o, this.hostService = a, this.clientNumericMetricsService = l, this.backgroundWorkService = c, this.storageService = u, this.analyticsService = d, this._agentHeaderById = new Map(), this._unreadCompletionWatchers = this._register(new ua()), this._lastUnreadById = new Map(), this._heldCloudCompletionBanners = new Map(), this._heldCloudCompletionBannerWorkListener = this._register(new ei()), this._registryWatchedIds = new Set(), this._userMarkUnreadIds = new Set(), this._cloudGeneratingLastSeenMs = new Map(), this._subagentsRunningLastSeenMs = new Map(), this._cloudProjectWorkerDraftPromotions = this._register(new ua()), this._onDidArchiveAgent = this._register(new Ze()), this.onDidArchiveAgent = this._onDidArchiveAgent.event, this._onDidUnarchiveAgent = this._register(new Ze()), this.onDidUnarchiveAgent = this._onDidUnarchiveAgent.event, this._onDidLoadAgent = this._register(new Ze()), this.onDidLoadAgent = this._onDidLoadAgent.event, this._onDidPromoteEmptyStateDraft = this._register(new Ze()), this.onDidPromoteEmptyStateDraft = this._onDidPromoteEmptyStateDraft.event, this._onDidAgentBecomeUnread = this._register(new Ze()), this.onDidAgentBecomeUnread = this._onDidAgentBecomeUnread.event, this._foregroundCloudAgentIdProviders = new Set(), this._settledCloudApprovalIds = new Set(), this._combined = new Spl([e.agents, n.agents, i.agents, r.agents]), this._register({
      dispose: () => this._combined.dispose()
    });
    const h = new eUf(e.agentProjectService, n.agentProjectService);
    this._register(h), this.agentProjectServiceFacade = h, this._rebuildSourceIndex(this._combined.value), this._syncUnreadCompletionWatchers(this._combined.value), this._register(this._combined.onChange(_ => {
      this._rebuildSourceIndex(_), this._syncUnreadCompletionWatchers(_);
    })), this._register(n.onDidChangeCloudSubagentHeaderIdentity(_ => {
      this._syncRegistryUnreadWatcher(_);
    })), this.agents = this._combined, this.whenLocalAgentScanResult = e.whenInitialRefreshResult, this.whenLocalAgentScanComplete = e.whenInitialRefreshComplete, this.whenCloudAgentListInitialFetchComplete = n.whenInitialRefreshComplete;
    const p = n.onDidChangeCloudAgentApprovals?.(_ => this._maybeNotifyCloudAgentApproval(_));
    p !== void 0 && this._register(p), this._register(e.onDidArchiveAgent(_ => this._onDidArchiveAgent.fire(_))), this._register(n.onDidArchiveAgent(_ => this._onDidArchiveAgent.fire(_))), this._register(r.onDidArchiveAgent(_ => this._onDidArchiveAgent.fire(_))), this._register(e.onDidUnarchiveAgent(_ => this._onDidUnarchiveAgent.fire(_))), this._register(n.onDidUnarchiveAgent(_ => this._onDidUnarchiveAgent.fire(_))), this._register(r.onDidUnarchiveAgent(_ => this._onDidUnarchiveAgent.fire(_)));
    const f = () => {
      this._reportCloudAgentsGenerating(), this._reportSubagentsRunning();
    };
    f(), this._register(new JE()).cancelAndSet(f, G5x);
  }
  async syncLocalAgentsFromComposerHeaders() {
    await this.localRepo.syncLocalAgentsFromComposerHeaders();
  }
  async moveWorkspaceAgents(e) {
    return await this.draftRepo.moveDraftsToWorkspace(e.from.id, e.to), this.localRepo.moveWorkspaceAgents(e);
  }
  async createAgent(e, n, i) {
    const r = this.resolveEnvironmentRepo(n),
      s = i.draftId,
      o = s === uh ? hny(this.draftRepo.getEmptyStateDraft()) : void 0,
      a = o === void 0 ? void 0 : {
        environment: n,
        modelConfig: o
      },
      l = s !== void 0 && !tTe(s) ? s : void 0,
      c = l === void 0 ? void 0 : ult(this.draftRepo, l, hny),
      u = s !== void 0 && s !== uh && tTe(s) ? s : void 0,
      d = r === this.cloudRepo,
      h = () => u === void 0 ? Promise.resolve() : this.draftRepo.archiveAgent(u).catch(() => {});
    let p;
    const f = l === void 0 ? void 0 : z5x(this.draftRepo, {
      environment: n,
      modelConfig: c,
      unifiedMode: i.unifiedMode
    });
    let g;
    try {
      g = await r.createAgent(e, n, {
        ...i,
        ...(f !== void 0 ? {
          restoreFirstMessageAfterCreated: f
        } : {}),
        onCreated: _ => {
          l !== void 0 && (p = this.draftRepo.archiveAgent(l).catch(() => {})), i.onCreated?.(_);
        },
        onCreateSucceeded: _ => {
          d && h(), i.onCreateSucceeded?.(_);
        }
      }), await p, d || (await h());
    } catch (_) {
      throw p !== void 0 && f?.({
        text: e,
        richText: i.richText,
        context: i.context ?? Ly(),
        errorDetails: void 0
      }), _;
    }
    try {
      s === uh && this.draftRepo.resetEmptyStateDraft(a);
    } catch (_) {
      throw g.dispose(), _;
    }
    return g;
  }
  getEmptyStateDraft() {
    return this.draftRepo.getEmptyStateDraft();
  }
  resetEmptyStateDraft() {
    this.draftRepo.resetEmptyStateDraft();
  }
  createDraftFromEmptyState(e) {
    return this.draftRepo.createDraftFromEmptyState({
      ...e,
      onCreated: n => {
        this._onDidPromoteEmptyStateDraft.fire({
          draftAgentId: n.header.id,
          remainOnEmptyState: e?.remainOnEmptyState
        }), e?.onCreated?.(n);
      }
    });
  }
  async getOrCreateTileDraft(e, n) {
    return this.draftRepo.getOrCreateTileDraft(e, n);
  }
  createSidebarDraft(e, n) {
    return this.draftRepo.createSidebarDraft(e, n);
  }
  discardDraftIfEmpty(e) {
    return this.draftRepo.discardDraftIfEmpty(e);
  }
  markDraftSeenInSidebar(e) {
    this.draftRepo.markDraftSeenInSidebar(e);
  }
  updateDraftHeader(e, n, i) {
    this.draftRepo.updateDraftHeader(e, n, i);
  }
  async loadAgent(e, n) {
    const i = await this.resolveRepo(e).loadAgent(e, n);
    return this._onDidLoadAgent.fire(i.header.id), i;
  }
  async archiveAgent(e, n) {
    return this.resolveRepo(e).archiveAgent(e, n);
  }
  async unarchiveAgent(e) {
    return this.resolveRepo(e).unarchiveAgent(e);
  }
  async unarchiveAgents(e) {
    const n = new Map();
    for (const s of e) {
      const o = this.resolveRepo(s);
      let a = n.get(o);
      a || (a = [], n.set(o, a)), a.push(s);
    }
    const i = await Promise.allSettled(Array.from(n, ([s, o]) => s.unarchiveAgents(o))),
      r = [];
    for (const s of i) s.status === "fulfilled" && r.push(...s.value);
    return r;
  }
  async hardDeleteAgents(e) {
    const n = new Map();
    for (const r of e) {
      const s = this.resolveRepo(r);
      let o = n.get(s);
      o || (o = [], n.set(s, o)), o.push(r);
    }
    let i = 0;
    for (const [r, s] of n) {
      const o = await r.hardDeleteAgents(s);
      i += o.deletedCount;
    }
    return {
      deletedCount: i
    };
  }
  async markAgentRead(e) {
    return this.resolveRepo(e).markAgentRead(e);
  }
  async markAllAgentsRead() {
    const e = this.agents.value.filter(n => n.hasUnreadMessages.value);
    await Promise.allSettled(e.map(n => this.resolveRepo(n.id).markAgentRead(n.id)));
  }
  async markAgentUnread(e) {
    this._userMarkUnreadIds.add(e);
    try {
      await this.resolveRepo(e).markAgentUnread(e);
    } finally {
      this._userMarkUnreadIds.delete(e);
    }
  }
  advanceAgentReadCursor(e, n) {
    this.resolveRepo(e).advanceAgentReadCursor(e, n);
  }
  applyPublishedCloudRepoUrl(e) {
    wc(e.agentId) && this.cloudRepo.applyPublishedCloudRepoUrl(e);
  }
  getAgentHeader(e) {
    const n = this._agentHeaderById.get(e);
    if (n) return n;
    if (wc(e)) return this.cloudRepo.getAgentHeader(e);
  }
  async ensureLoadableCloudSubagent(e) {
    return this.cloudRepo.ensureLoadableCloudSubagent(e);
  }
  subscribeToCloudSubagentHeader(e, n) {
    return this.cloudRepo.subscribeToCloudSubagentHeader(e, n);
  }
  get onDidChangeCloudSubagentHeaderIdentity() {
    return this.cloudRepo.onDidChangeCloudSubagentHeaderIdentity;
  }
  get onDidChangeCloudSubagentHeaderLineage() {
    return this.cloudRepo.onDidChangeCloudSubagentHeaderLineage;
  }
  getCloudSubagentHeaderIdentityRevision(e) {
    return this.cloudRepo.getCloudSubagentHeaderIdentityRevision(e);
  }
  get onDidChangeCloudAgentApprovals() {
    return this.cloudRepo.onDidChangeCloudAgentApprovals;
  }
  getPendingCloudAgentApprovals(e) {
    return wc(e) ? this.cloudRepo.getPendingCloudAgentApprovals(e) : iPi;
  }
  fetchCloudAgentApproval(e) {
    return this.cloudRepo.fetchCloudAgentApproval(e);
  }
  resolveCloudAgentApproval(e) {
    return this.cloudRepo.resolveCloudAgentApproval(e);
  }
  getManagerPrs(e) {
    return this.cloudRepo.getManagerPrs(e);
  }
  subscribeToManagerPrs(e, n) {
    return this.cloudRepo.subscribeToManagerPrs(e, n);
  }
  async abortCloudAgent(e) {
    return this.cloudRepo.abortCloudAgent(e);
  }
  getAgent(e, n) {
    return this.resolveRepo(e).getAgent(e, n);
  }
  isAgentLoaded(e) {
    return this.resolveRepo(e).isAgentLoaded(e);
  }
  getMaterializedWorkspaceId(e) {
    return this.resolveRepo(e).getMaterializedWorkspaceId(e);
  }
  createAgentPrewarmHandle(e) {
    return this.resolveRepo(e).createAgentPrewarmHandle(e);
  }
  createEnvironmentPrewarmHandle(e) {
    const n = this.resolveEnvironmentTarget(e);
    return n.repo.createEnvironmentPrewarmHandle(n.environment);
  }
  async duplicateAgent(e, n) {
    if (this.resolveIndexedSourceOrCloudFallback(e) === "cloud" || wc(e)) {
      const i = await this.cloudRepo.forkCloudAgent({
        agentId: e
      });
      try {
        return await this.loadAgent(i);
      } catch (r) {
        throw new Ukl(i, {
          cause: r
        });
      }
    }
    return this.localRepo.duplicateAgent(e, n);
  }
  async createSideChat(e, n) {
    return wc(e) ? this.cloudRepo.createSideChat(e, n) : this.localRepo.createSideChat(e, n);
  }
  async createProjectSubagent(e) {
    if (this.resolveIndexedSourceOrCloudFallback(e) !== "cloud") throw new Error("Project threads can only be created under a cloud Project");
    const n = this.getAgentHeader(e);
    if (!n) throw new Error(`Project agent not found: ${e}`);
    const i = await this.draftRepo.createCloudProjectWorkerDraft(e, tAi(n.targetEnvironment)),
      r = i.header.id;
    return i.dispose(), r;
  }
  async reparentAgentIntoProject(e, n, i, r) {
    dny(i);
    let s = this._agentHeaderById.get(e);
    s === void 0 && wc(e) && (await this.cloudRepo.ensureLoadableCloudSubagent(e), s = this.cloudRepo.getAgentHeader(e));
    let o = this._agentHeaderById.get(n);
    if (o === void 0 && wc(n) && (await this.cloudRepo.ensureLoadableCloudSubagent(n), o = this.cloudRepo.getAgentHeader(n)), o === void 0) throw new HCe("Target agent not found");
    if (o.source !== "cloud") throw new HCe("Target must be a cloud Project");
    if (s === void 0) throw new HCe("Source agent not found");
    const a = s.source;
    if (a === "local") throw new HCe("A local agent joins a cloud Project by converting to Remote Control");
    if (a === "draft") throw new HCe("Draft agents cannot be added to a Project");
    if (a === "claude-code") throw new HCe("Claude Code sessions cannot be added to a Project");
    if (a !== "cloud") throw new HCe("Source agent not found");
    if (o.isProject?.value !== !0) throw new HCe("Target must be a Project agent");
    if (o.subagentParentId?.trim()) throw new HCe("Target Project must be a top-level agent");
    if (bVt(o)) throw new HCe(Mrl);
    if (s.isProject?.value === !0) throw new HCe("Project agents cannot be reparented as threads");
    const l = s.subagentParentId?.trim();
    if (l === n) return {
      projectRootId: n,
      outcome: "already-parented"
    };
    if (l) throw new HCe("Cannot move an agent across Projects");
    return dny(i), await this.cloudRepo.reparentAgentIntoProject(e, n, i, r), {
      projectRootId: n,
      outcome: "edge-only"
    };
  }
  promoteCloudProjectWorkerDraft(e, n, i) {
    let r = this._cloudProjectWorkerDraftPromotions.get(e);
    return r || (r = new hJ(), this._cloudProjectWorkerDraftPromotions.set(e, r)), r.run(() => this._promoteCloudProjectWorkerDraft(e, n, i));
  }
  async _promoteCloudProjectWorkerDraft(e, n, i) {
    const r = await this.draftRepo.beginCloudProjectWorkerDraftPromotion(e),
      s = async c => {
        throw await r.rollback(n, {
          richText: i.richText,
          context: i.context,
          unifiedMode: i.unifiedMode
        }), c;
      };
    let o;
    const a = new Promise((c, u) => {
      o = {
        resolve: c,
        reject: u
      };
    });
    a.catch(() => {});
    let l;
    try {
      l = await this.cloudRepo.createAgent(n, r.environment, {
        composerId: e,
        cloudProjectWorkerDraft: r.metadata,
        modelConfig: i.modelConfig,
        richText: i.richText,
        images: i.images,
        documents: i.documents,
        context: i.context,
        unifiedMode: i.unifiedMode,
        activeCustomMode: i.activeCustomMode,
        pendingExitedCustomMode: i.pendingExitedCustomMode,
        submitEventCtx: i.submitEventCtx,
        onCreated: () => {
          r.hideDraft();
        },
        onCreateAccepted: () => {
          o.resolve();
        },
        onCreateSucceeded: () => {
          o.resolve();
        },
        onCreateFailed: (c, u) => {
          o.reject(u ?? new Error("Cloud Project thread creation failed"));
        },
        onCreateCancelled: (c, u) => {
          o.reject(u ?? new Mc());
        }
      });
    } catch (c) {
      return s(c);
    }
    try {
      await a;
    } catch (c) {
      return l.dispose(), s(c);
    }
    await r.commit(), l.dispose();
  }
  async discardSubagentIfEmpty(e) {
    const n = this.resolveIndexedSourceOrCloudFallback(e) ?? "local";
    switch (n) {
      case "local":
        return this.localRepo.discardSubagentIfEmpty(e);
      case "cloud":
        return this.cloudRepo.discardSubagentIfEmpty(e);
      case "draft":
        return this.draftRepo.discardSubagentIfEmpty(e);
      case "claude-code":
        return this.claudeCodeRepo.discardSubagentIfEmpty(e);
      default:
        {
          const i = n;
          throw new Error(`Unknown repository source: ${i}`);
        }
    }
  }
  async exportAgent(e) {
    const n = this.resolveIndexedSourceOrCloudFallback(e);
    if (!n) throw new Error(`Cannot export unknown agent: ${e}`);
    switch (n) {
      case "local":
        return this.localRepo.exportAgent(e);
      case "cloud":
        return this.cloudRepo.exportAgent(e);
      case "draft":
        throw new Error("Draft agents cannot be exported");
      case "claude-code":
        throw new Error("Claude Code sessions cannot be exported");
      default:
        {
          const i = n;
          throw new Error(`Cannot export agent with unknown source: ${String(i)}`);
        }
    }
  }
  async writeAgentExport(e, n, i) {
    const r = this.resolveIndexedSourceOrCloudFallback(e);
    if (!r) throw new Error(`Cannot export unknown agent: ${e}`);
    switch (r) {
      case "local":
        return this.localRepo.writeAgentExport(e, n, i);
      case "cloud":
        return this.cloudRepo.writeAgentExport(e, n, i);
      case "draft":
        throw new Error("Draft agents cannot be exported");
      case "claude-code":
        throw new Error("Claude Code sessions cannot be exported");
      default:
        {
          const s = r;
          throw new Error(`Cannot export agent with unknown source: ${String(s)}`);
        }
    }
  }
  async importAgent(e, n) {
    return this.localRepo.importAgent(e, n);
  }
  async beginMigration(e, n) {
    const i = this.resolveIndexedSourceOrCloudFallback(e);
    if (!i) throw new Error(`Cannot create migration handle for unknown agent: ${e}`);
    switch (i) {
      case "local":
        return this.localRepo.beginMigration(e, n);
      case "cloud":
        return this.cloudRepo.beginMigration(e);
      case "draft":
        throw new Error(`Draft agents cannot be migrated: ${e}`);
      case "claude-code":
        return this.claudeCodeRepo.beginMigration(e, n);
      default:
        {
          const r = i;
          throw new Error(`Unknown repository source: ${r}`);
        }
    }
  }
  async createAgentFromMigration(e, n, i) {
    const r = await this.resolveEnvironmentRepo(n).createAgentFromMigration(e, n, i);
    try {
      e.onDestinationAgentCreated?.({
        agentId: r.header.id,
        destinationSource: r.header.source
      });
    } catch (s) {
      Sr(s);
    }
    return r;
  }
  async loadAgentEnvironment(e) {
    const n = this.resolveEnvironmentTarget(e);
    return n.repo.loadAgentEnvironment(n.environment);
  }
  _rebuildSourceIndex(e) {
    this._agentHeaderById.clear();
    for (const n of e) this._agentHeaderById.set(n.id, n);
  }
  _syncUnreadCompletionWatchers(e) {
    const n = new Set(e.map(i => i.id));
    for (const i of [...this._unreadCompletionWatchers.keys()]) !n.has(i) && !this._registryWatchedIds.has(i) && this._syncRegistryUnreadWatcher(i);
    for (const i of e) {
      if (this._registryWatchedIds.delete(i.id)) this._unreadCompletionWatchers.deleteAndDispose(i.id);else if (this._unreadCompletionWatchers.has(i.id)) continue;
      this._watchUnreadTransitions(i);
    }
  }
  _syncRegistryUnreadWatcher(e) {
    if (this._agentHeaderById.has(e)) {
      this._registryWatchedIds.delete(e);
      return;
    }
    this._unreadCompletionWatchers.deleteAndDispose(e);
    const n = this.getAgentHeader(e);
    if (n === void 0 || !n.subagentParentId?.trim()) {
      this._registryWatchedIds.delete(e), this._lastUnreadById.delete(e);
      return;
    }
    this._registryWatchedIds.add(e), this._watchUnreadTransitions(n);
  }
  _watchUnreadTransitions(e) {
    this._lastUnreadById.set(e.id, e.hasUnreadMessages.value);
    const n = new Pt();
    n.add(e.hasUnreadMessages.onChange(i => {
      this._onUnreadChanged(e, i);
    })), wc(e.id) && (n.add(e.status.onChange(() => {
      this._recheckHeldCloudCompletionBanner(e);
    })), n.add(On(() => this._releaseHeldCloudCompletionBanner(e.id)))), this._unreadCompletionWatchers.set(e.id, n);
  }
  _onUnreadChanged(e, n) {
    const i = this._lastUnreadById.get(e.id) ?? !1;
    if (this._lastUnreadById.set(e.id, n), !n) {
      this._releaseHeldCloudCompletionBanner(e.id);
      return;
    }
    i || this._userMarkUnreadIds.has(e.id) || (this._onDidAgentBecomeUnread.fire(e), this._maybeNotifyCloudAgentCompletion(e));
  }
  _maybeNotifyCloudAgentCompletion(e) {
    if (!(!wc(e.id) || e.isArchived.value) && !e.subagentParentId?.trim()) {
      if (this._isCloudRunStillWorking(e)) {
        this._heldCloudCompletionBanners.set(e.id, e), this._heldCloudCompletionBannerWorkListener.value || (this._heldCloudCompletionBannerWorkListener.value = this.backgroundWorkService.backgroundWorkItems.event(() => {
          for (const n of [...this._heldCloudCompletionBanners.values()]) this._recheckHeldCloudCompletionBanner(n);
        }));
        return;
      }
      this._showCloudAgentCompletionBanner(e);
    }
  }
  _isCloudRunStillWorking(e) {
    return e.status.value === "in_progress" || this.backgroundWorkService.backgroundWorkItems.value.some(n => n.kind === "subagent" && n.composerId === e.id);
  }
  _recheckHeldCloudCompletionBanner(e) {
    !this._heldCloudCompletionBanners.has(e.id) || this._isCloudRunStillWorking(e) || (this._releaseHeldCloudCompletionBanner(e.id), this._maybeNotifyCloudAgentCompletion(e));
  }
  _releaseHeldCloudCompletionBanner(e) {
    this._heldCloudCompletionBanners.delete(e) && this._heldCloudCompletionBanners.size === 0 && this._heldCloudCompletionBannerWorkListener.clear();
  }
  _showCloudAgentCompletionBanner(e) {
    if (!(this.reactiveStorageService.applicationUserPersistentStorage.systemNotificationsEnabled ?? !1) || this.hostService.hasFocus || !this.systemNotificationService.isSupported() || !this.systemNotificationService.hasPermission()) return;
    const i = e.name.value?.trim(),
      r = i ? `Done \u2022 ${i}` : "Cloud agent complete";
    this.systemNotificationService.showNotification({
      title: r,
      body: "Open Cursor to view the agent's output.",
      silent: !0,
      windowId: fD(al()),
      clickAction: {
        commandId: "composer.openComposerFromNotification",
        args: {
          composerId: e.id
        }
      },
      dedupeKey: `cloud-agent-complete:${e.id}`
    }).then(s => {
      s && this.analyticsService?.trackEvent("systemNotification.shown", {
        source: "composer.notifications.cloudCompleted",
        composerId: e.id
      });
    }).catch(Sr);
  }
  _markCloudApprovalSettled(e) {
    if (this._settledCloudApprovalIds.add(e), this._settledCloudApprovalIds.size > Cgy._MAX_SETTLED_CLOUD_APPROVAL_IDS) {
      const n = this._settledCloudApprovalIds.values().next().value;
      n !== void 0 && this._settledCloudApprovalIds.delete(n);
    }
  }
  _isCloudApprovalStillPending(e, n) {
    if (this._settledCloudApprovalIds.has(n)) return !1;
    const i = this.cloudRepo.getPendingCloudAgentApprovals?.(e);
    return i === void 0 || i.some(r => r.approvalId === n);
  }
  setForegroundCloudAgentIdProvider(e) {
    return this._foregroundCloudAgentIdProviders.add(e), On(() => {
      this._foregroundCloudAgentIdProviders.delete(e);
    });
  }
  _isCloudAgentCardOnScreen(e) {
    for (const n of this._foregroundCloudAgentIdProviders) if (n() === e) return !0;
    return !1;
  }
  _maybeNotifyCloudAgentApproval(e) {
    const n = `cloud-agent-approval:${e.approval.approvalId}`;
    if (e.state !== "pending") {
      this._markCloudApprovalSettled(e.approval.approvalId), this.systemNotificationService.closeNotification(n).catch(Sr);
      return;
    }
    this._notifyCloudAgentApprovalPending(e, n).catch(Sr);
  }
  async _notifyCloudAgentApprovalPending(e, n) {
    const i = this.getAgentHeader(e.agentId);
    if (i?.isArchived.value || !(this.reactiveStorageService.applicationUserPersistentStorage.systemNotificationsEnabled ?? !1) || !(await this.hostService.hadLastFocus()) || !this._isCloudApprovalStillPending(e.agentId, e.approval.approvalId) || this.hostService.hasFocus && (this.storageService !== void 0 && !Lh(this.storageService, "cloudAgentApprovalNotificationsWhileFocused") || this._isCloudAgentCardOnScreen(e.agentId)) || !this.systemNotificationService.isSupported() || !this.systemNotificationService.hasPermission()) return;
    const s = i?.name.value?.trim(),
      o = {
        composerId: e.agentId,
        approvalId: e.approval.approvalId
      },
      a = uUf(e.approval);
    (await this.systemNotificationService.showNotification({
      title: efs(e.approval),
      body: s ? `${a}
${s}` : a,
      silent: !1,
      urgency: "critical",
      timeoutType: "never",
      windowId: fD(al()),
      actions: [{
        type: "button",
        text: "Allow"
      }, {
        type: "button",
        text: "Deny"
      }],
      actionCommands: {
        0: {
          commandId: "composer.approveCloudApprovalFromNotification",
          args: o
        },
        1: {
          commandId: "composer.denyCloudApprovalFromNotification",
          args: o
        }
      },
      clickAction: {
        commandId: "composer.openComposerFromNotification",
        args: {
          composerId: e.agentId
        }
      },
      dedupeKey: n,
      dedupeWindowMs: 1800 * 1e3
    })) && this.analyticsService?.trackEvent("systemNotification.shown", {
      source: "composer.notifications.cloudApproval",
      composerId: e.agentId
    }), this._isCloudApprovalStillPending(e.agentId, e.approval.approvalId) || (await this.systemNotificationService.closeNotification(n));
  }
  _reportCloudAgentsGenerating() {
    const e = [];
    for (const i of this.agents.value) i.source === "cloud" && !i.isArchived.value && i.status.value === "in_progress" && e.push(i.id);
    const n = pny(this._cloudGeneratingLastSeenMs, e, Date.now(), uny);
    this.clientNumericMetricsService.report(W5x, n);
  }
  _reportSubagentsRunning() {
    const e = [];
    for (const i of this.backgroundWorkService.backgroundWorkItems.value) i.kind === "subagent" && e.push(i.id);
    const n = pny(this._subagentsRunningLastSeenMs, e, Date.now(), uny);
    this.clientNumericMetricsService.report(q5x, n);
  }
  resolveIndexedSourceOrCloudFallback(e) {
    const n = this._agentHeaderById.get(e)?.source;
    if (n) return n;
    if (tTe(e)) return "draft";
    if (wc(e)) return "cloud";
  }
  resolveRepo(e) {
    const n = this.resolveIndexedSourceOrCloudFallback(e);
    if (!n) return this.localRepo;
    switch (n) {
      case "local":
        return this.localRepo;
      case "cloud":
        return this.cloudRepo;
      case "draft":
        return this.draftRepo;
      case "claude-code":
        return this.claudeCodeRepo;
      default:
        {
          const i = n;
          throw new Error(`Unknown repository source: ${i}`);
        }
    }
  }
  resolveEnvironmentRepo(e) {
    switch (e.type) {
      case "existing":
        return this.localRepo;
      case "new":
        return this.cloudRepo;
      default:
        {
          const n = e;
          throw new Error(`Unknown environment type: ${n.type}`);
        }
    }
  }
  resolveEnvironmentTarget(e) {
    return e.type === "new" && e.environment.usePrivateWorker === !0 && e.environment.privateWorkspaceIdentifier !== void 0 ? {
      repo: this.localRepo,
      environment: {
        type: "existing",
        environment: e.environment.privateWorkspaceIdentifier
      }
    } : {
      repo: this.resolveEnvironmentRepo(e),
      environment: e
    };
  }
};
mny._MAX_SETTLED_CLOUD_APPROVAL_IDS = 256;
var V5x = mny;
vT(), E(), slt(), S5s(), zo(), _i(), Ns(), ho(), Xn(), Kg(), qt(), Ve(), Qc(), Yi(), Sn(), fs(), kt(), er(), wu(), jm(), zp(), wr(), bd(), JVt(), sh(), bs(), qf(), Ss(), Vg(), ATt(), Ug(), S$(), hle(), E(), Ve(), Ug();
var K5x = new aa([]),
  Y5x = new aa([]),
  X5x = new aa([]),
  Q5x = new aa([]),
  Z5x = class extends at {
    constructor() {
      super(...arguments), this.slashMenuItems = K5x, this.mcpServers = Y5x, this.defaultBranches = X5x, this.branchOptionsByRepo = Q5x;
    }
    notifyBranchPickerOpened(t) {}
    applySelectionSideEffects(t, e) {}
    applySkillSelectionSideEffects(t, e) {}
    toggleMcpServer(t, e) {}
    async getMentionItems(t, e) {
      return [];
    }
    async resolvePastChatFirstPrompt(t) {}
  };
function fny() {
  return new Z5x();
}
xn_(), gPf(), zd(), E(), S5s(), Ng(), S5s();
var gny = "glass.claudeCodeSessionRegistry.v1",
  J5x = Ge.object({
    localComposerId: Ge.string(),
    associatedAt: Ge.number(),
    sourceFilePath: Ge.string(),
    sourceMtimeMs: Ge.number()
  }),
  eFx = class extends Error {
    constructor(t) {
      super(`Failed to update Claude Code session registry: ${t.identity.sessionId}`, {
        cause: t.cause
      }), this.name = "ClaudeCodeSessionRegistryWriteError", this.identity = t.identity;
    }
  },
  tFx = Ge.object({
    archivedSessions: Ge.record(Ge.string(), Ge.boolean()),
    composerAssociations: Ge.record(Ge.string(), Ge.array(J5x))
  });
function ddu() {
  return {
    archivedSessions: {},
    composerAssociations: {}
  };
}