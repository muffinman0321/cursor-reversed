_removeAgentsFromInMemoryState(t) {
    for (const e of t) this._loadedAgents.get(e)?.forceDispose(), this._composerHandleSyncByAgentId.deleteAndDispose(e), this.agentMap.delete(e);
    this._hideAgentsFromRepositoryLists(t);
  }
  async _persistAgentArchivedState(t, e, n = !e, i) {
    return this._persistAgentsArchivedState([t], e, new Map([[t.composerId, n]]), i);
  }
  async _persistAgentsArchivedState(t, e, n = new Map(), i = Date.now()) {
    if (t.length === 0) return;
    const r = new Map();
    for (const h of t) {
      const p = h.workspaceIdentifier.id;
      let f = r.get(p);
      f || (f = {
        workspaceIdentifier: h.workspaceIdentifier,
        agents: []
      }, r.set(p, f)), f.agents.push(h);
    }
    const s = [];
    try {
      const h = new Set(this.workspaceCollectionService.getMaterializedWorkspaceIdentifiers().map(p => p.id));
      for (const {
        workspaceIdentifier: p,
        agents: f
      } of r.values()) {
        var o = [];
        try {
          const g = new Set();
          if (!h.has(p.id)) {
            let I = !1;
            for (const A of f) {
              if (!(await this.composerDataService.persistComposerArchivedState(A.composerId, e))) {
                I = !0;
                break;
              }
              g.add(A.composerId), s.push({
                composerId: A.composerId,
                workspaceIdentifier: p,
                previousIsArchived: n.get(A.composerId) ?? !e,
                persistedWithoutWorkspaceRef: !0
              });
            }
            if (!I) {
              if (e) for (const A of f) this.storageService.cursorDiskKVClearPrefix(`${hTt}${A.composerId}:`).catch(() => {});
              continue;
            }
          }
          const b = yNe(o, await this.workspaceCollectionService.createWorkspaceReference(p, Oc.Composer)).object,
            {
              composerDataService: y,
              storageService: S
            } = b.instantiationService.invokeFunction(I => ({
              composerDataService: I.get(no),
              storageService: I.get(yi)
            })),
            k = new Set(f.map(I => I.composerId)),
            w = new Set(y.allComposersData.allComposers.map(I => I.composerId)),
            T = new Set(g);
          for (const I of f) {
            if (g.has(I.composerId) || !(I.subagentParentComposerId !== void 0) && w.has(I.composerId)) continue;
            if (!(await y.persistComposerArchivedState(I.composerId, e))) throw new Error(`Composer archive state could not be persisted: ${I.composerId}`);
            T.add(I.composerId), s.push({
              composerId: I.composerId,
              workspaceIdentifier: p,
              previousIsArchived: n.get(I.composerId) ?? !e,
              persistedWithoutWorkspaceRef: !1
            });
          }
          if (y.setAllComposersData("allComposers", I => k.has(I.composerId) && !T.has(I.composerId), {
            isArchived: e,
            lastUpdatedAt: i
          }), await y.saveComposers(), e) for (const I of f) S.cursorDiskKVClearPrefix(`${hTt}${I.composerId}:`).catch(() => {});
          await S.flush();
        } catch (g) {
          var a = g,
            l = !0;
        } finally {
          aft(o, a, l);
        }
      }
    } catch (h) {
      for (const p of s.reverse()) try {
        var c = [];
        try {
          if (p.persistedWithoutWorkspaceRef) {
            if (!(await this.composerDataService.persistComposerArchivedState(p.composerId, p.previousIsArchived))) throw new Error(`Composer archive rollback could not be persisted: ${p.composerId}`);
            continue;
          }
          if (!(await yNe(c, await this.workspaceCollectionService.createWorkspaceReference(p.workspaceIdentifier, Oc.Composer)).object.instantiationService.invokeFunction(b => b.get(no)).persistComposerArchivedState(p.composerId, p.previousIsArchived))) throw new Error(`Composer archive rollback could not be persisted: ${p.composerId}`);
        } catch (f) {
          var u = f,
            d = !0;
        } finally {
          aft(c, u, d);
        }
      } catch (f) {
        this.logService.error(`[LocalAgentRepository] Failed to roll back composer archive state for ${p.composerId}`, f);
      }
      throw h;
    }
  }
  async markAgentRead(t) {
    return this.setAgentReadStatus(t, !1);
  }
  async markAgentUnread(t) {
    return this.setAgentReadStatus(t, !0);
  }
  advanceAgentReadCursor(t, e) {
    const n = this.composerDataService.getHandleIfLoaded(t);
    n && e > (n.data.lastReadAtMs ?? -1 / 0) && this.composerDataService.updateComposerData(n, {
      lastReadAtMs: e
    });
  }
  applyPublishedCloudRepoUrl(t) {}
  getAgentHeader(t) {
    return this._agents.value.find(e => e.id === t);
  }
  getAgent(t) {
    const e = this._loadedAgents.get(t);
    if (!e || !this._isLiveLoadedAgent(e)) return;
    const n = this._ensureAgentSessionId(e.composerDataHandle, t);
    return this._createLoadedAgentReference(e, n);
  }
  isAgentLoaded(t) {
    const e = this._loadedAgents.get(t);
    return e !== void 0 && this._isLiveLoadedAgent(e);
  }
  getMaterializedWorkspaceId(t) {
    const e = this._loadedAgents.get(t);
    if (!(!e || !this._isLiveLoadedAgent(e))) return e.workspaceFactory.workspace.value?.workspaceIdentifier.id;
  }
  _isLiveLoadedAgent(t) {
    return !t.isDisposed && !t.isPendingDisposal && UB(t.composerDataHandle) !== void 0;
  }
  createAgentPrewarmHandle(t) {
    return {
      agentId: t,
      dispose() {}
    };
  }
  createEnvironmentPrewarmHandle(t) {
    if (t.type !== "existing") return {
      dispose() {}
    };
    let e,
      n = !1,
      i;
    const r = s => {
      const o = Ter.ENV_PREWARM_DISPOSE_DELAY_MS;
      i = setTimeout(() => {
        s.dispose();
      }, o);
    };
    return (async () => {
      try {
        const s = await this.workspaceCollectionService.createWorkspaceReference(t.environment, Oc.Unknown);
        if (n) {
          r(s);
          return;
        }
        e = s;
      } catch (s) {
        this.structuredLogService.warn("composer", "Failed to prewarm environment workspace", {
          error: String(s)
        });
      }
    })(), {
      dispose: () => {
        n || (n = !0, e && r(e));
      }
    };
  }
  async loadAgentEnvironment(t) {
    if (t.type !== "existing") throw new Error("Only existing environments are supported for local agents");
    const e = await this.workspaceCollectionService.createWorkspaceReference(t.environment, Oc.Customizations | Oc.Mcp | Oc.Git);
    let n;
    try {
      await this._awaitRemoteAgentWorkspaceReady(e.object, t.environment), n = new GAi(e, {
        agentKind: "local"
      });
    } catch (i) {
      throw e.dispose(), i;
    }
    return n;
  }
  async _awaitRemoteAgentWorkspaceReady(t, e) {
    await t.instantiationService.invokeFunction(async n => {
      if (!n.get(cs).remoteAuthority) return;
      const i = n.get(Fh),
        r = n.get(kr),
        s = n.get(OC),
        o = n.get(tg);
      await i.getRawEnvironment().catch(() => {});
      const a = (o.getMetadata(e)?.trackedGitRepos ?? []).map(c => c.repoPath.trim()).filter(c => c.length > 0),
        l = () => {
          if (r.getWorkspace().folders.length > 0) return !0;
          for (const c of a) for (const u of s.repositories) if (u.provider.rootUri?.fsPath?.trim() === c) return !0;
          return !1;
        };
      l() || (await Promise.race([sn.toPromise(sn.any(sn.filter(r.onDidChangeWorkspaceFolders, () => l()), sn.filter(s.onDidAddRepository, () => l()), sn.filter(s.onDidUpdateRepository, () => l()))), pd(15e3)]));
    });
  }
  _createLocalAgentEnvironmentFromWorkbenchRef(t) {
    try {
      const e = {
        object: t.object,
        dispose() {},
        [Symbol.dispose]() {}
      };
      return new GAi(e, {
        agentKind: "local"
      });
    } catch (e) {
      return this.structuredLogService.warn("composer", "Failed to initialize local agent environment from existing workbench", {
        error: String(e)
      }), fny();
    }
  }
  _createAndRegisterLoadedAgentFromHandle(t) {
    const {
        agentId: e,
        header: n,
        workbenchRef: i,
        workbenchReactive: r,
        handle: s,
        onWorkspaceRelease: o
      } = t,
      a = i.object,
      l = this._ensureAgentSessionId(s, e),
      c = mbe(a.instantiationService, e, {
        savedCapabilityData: s.data.capabilities,
        providedHandle: s
      });
    s.setData("capabilities", c), this._wireMigratedAgentPlaceholderResolution(s, a), this.syncFromHandle(e);
    const u = a.instantiationService.invokeFunction(b => b.get(OC)),
      d = a.instantiationService.invokeFunction(b => b.get(XPe)),
      h = a.instantiationService.invokeFunction(b => b.get(kr)),
      p = this._createLocalAgentEnvironmentFromWorkbenchRef(i),
      f = this.createMaterializedWorkspaceFactory(r),
      g = new ydu({
        agentId: e,
        workspaceFactory: f
      }),
      _ = new bdu(e, n, f, {
        workspaceScmService: u,
        workspaceScmViewService: d,
        workspaceContextService: h,
        localAgentPrService: this.localAgentPrService,
        workspaceRef: this.createAgentWorkspaceRef(i, r, o),
        submitReadiness: this.whenParentGroundedChildForked(e)
      }, s, p, g, () => this._evictIdleLoadedAgentsIfNeeded(), b => this._onLoadedAgentDisposed(b));
    return this._loadedAgents.set(e, _), this._evictIdleLoadedAgentsIfNeeded(e), _.workspaceFactory.load(Oc.Unknown), this._createLoadedAgentReference(_, l);
  }
  _ensureAgentSessionId(t, e) {
    const n = ws(() => t.data.agentSessionId)?.trim();
    return n || (t.setData("agentSessionId", e), e);
  }
  _createLoadedAgentReference(t, e) {
    const n = new a4x(t, e, {
      ensureConversationBodies: i => this.composerDataService.ensureBubbleBodies(t.composerDataHandle, i),
      submitMessage: (i, r, s) => t.messageController.submitMessage(r, s),
      getQueueItems: i => t.queueController.getQueueItems(),
      removeFromQueue: (i, r) => t.queueController.removeFromQueue(r),
      updateQueueItem: (i, r, s) => t.queueController.updateQueueItem(r, s),
      setQueueItemEditing: ({
        queueItemId: i,
        editing: r
      }) => t.queueController.setQueueItemEditing(i, r),
      submitQueueItemNow: (i, r) => t.queueController.submitQueueItemNow(r),
      isQueueSteeringAvailable: i => t.queueController.isQueueSteeringAvailable(),
      promoteQueueItemToSteer: (i, r) => t.queueController.promoteQueueItemToSteer(r),
      reorderQueue: (i, r, s, o) => t.queueController.reorderQueue(r, s, o),
      getLatestPlan: async () => t.planHandler.getLatestPlan(),
      getPlanForUri: async (i, r) => t.planHandler.getPlanForUri(r),
      onDidPlanChange: (i, r) => t.planHandler.onDidPlanChange(r),
      getPlanBuildStatus: (i, r) => t.planHandler.getPlanBuildStatus(r),
      getPlanDerivedStatus: (i, r) => t.planHandler.getPlanDerivedStatus(r),
      onDidPlanContentChange: (i, r, s) => t.planHandler.onDidPlanContentChange(r, s),
      getPlanContent: (i, r) => t.planHandler.getPlanContent(r),
      setPlanContent: (i, r, s) => t.planHandler.setPlanContent(r, s),
      createPlanContentModelReference: (i, r) => t.planHandler.createPlanContentModelReference(r),
      savePlanContent: (i, r) => t.planHandler.savePlanContent(r),
      executePlan: (i, {
        planId: r,
        unifiedMode: s,
        skipSubmission: o
      }) => t.planHandler.executePlan(r, s, o),
      hasDiff: () => this._hasDiffForAgent(t),
      abortChat: i => tqc({
        agentId: t.agentId,
        cancelPrBurst: r => this.localAgentPrService.cancelPrBurst(r),
        abortChat: () => t.messageController.abortChat(i)
      }),
      createPullRequest: (i, r) => this._createPullRequestForAgent(t.agentId, i, r),
      markAsReady: i => this._markPullRequestReadyForAgent(t.agentId, i),
      merge: (i, r, s) => this._mergePullRequestForAgent(t.agentId, i, r, s),
      enableAutoMerge: (i, r) => this._enablePullRequestAutoMergeForAgent(t.agentId, i, r),
      disableAutoMerge: i => this._disablePullRequestAutoMergeForAgent(t.agentId, i),
      useCurrentBranchForAgent: i => t.messageController.useCurrentBranchForAgent(i),
      startPullRequestStateBurst: (i, r) => t.startPullRequestStateBurst(i, r),
      refreshPullRequestStateNow: (i, r) => t.refreshPullRequestStateNow(i, r)
    });
    return this._replayQuestionnaireDecisionsOnAttach(t), n;
  }
  async _replayQuestionnaireDecisionsOnAttach(t) {
    if (!this._questionnaireReplayAttachedAgents.has(t)) {
      this._questionnaireReplayAttachedAgents.add(t);
      try {
        const e = await t.workspaceFactory.load(Oc.Composer);
        if (t.isDisposed || t.isPendingDisposal) return;
        const n = oMe(t.composerDataHandle);
        if (!n) {
          this._questionnaireReplayAttachedAgents.delete(t);
          return;
        }
        const i = t.composerDataHandle.data.fullConversationHeadersOnly ?? [],
          r = e.instantiationService.invokeFunction(a => a.get(L0)),
          s = KKt({
            handle: t.composerDataHandle,
            composerChatService: r
          });
        let o = t.composerDataHandle.data.latestChatGenerationUUID ?? t.composerDataHandle.data.chatGenerationUUID;
        await zPf({
          capability: n,
          headers: i,
          completedToolCallIds: Lvl({
            capability: n,
            headers: i
          }),
          isCurrentGeneration: () => !t.isDisposed && !t.isPendingDisposal && (t.composerDataHandle.data.latestChatGenerationUUID ?? t.composerDataHandle.data.chatGenerationUUID) === o,
          enqueueCompletion: async a => {
            await s.resume(a), o = t.composerDataHandle.data.latestChatGenerationUUID ?? t.composerDataHandle.data.chatGenerationUUID;
          }
        });
      } catch (e) {
        this._questionnaireReplayAttachedAgents.delete(t), this.logService.error("[LocalAgentRepository] Failed to replay ask_question decision on attach", e);
      }
    }
  }
  _evictIdleLoadedAgentsIfNeeded(t) {
    for (; this._loadedAgents.size > this._maxLoadedAgents;) {
      const e = this._findIdleLoadedAgentWithOldestLru(t);
      if (!e) return;
      e.forceDispose();
    }
  }
  _findIdleLoadedAgentWithOldestLru(t) {
    let e,
      n = 1 / 0;
    for (const i of this._loadedAgents.values()) {
      if (i.isDisposed || i.hasActiveReferences || t !== void 0 && i.agentId === t) continue;
      const r = i.header.lastUpdatedAt.value;
      r < n && (n = r, e = i);
    }
    return e;
  }
  _onLoadedAgentDisposed(t) {
    const e = this._loadedAgents.get(t);
    e && !e.isDisposed || (this.localAgentPrService.cancelPrBurst(t), this._loadedAgents.delete(t), this._composerHandleSyncByAgentId.deleteAndDispose(t), this._pendingCanonicalReconciliationIds.delete(t) && this.syncNewAgentsFromCanonicalComposerHeaders());
  }
  _hasDiffForAgent(t) {
    return t.isDisposed ? !1 : t.hasDiff(() => zEk(t.composerDataHandle.data, e => this.composerDataService.getHandleIfLoadedReactive(e)?.data));
  }
  async _createPullRequestForAgent(t, e, n) {
    const i = this._loadedAgents.get(t);
    if (!i || i.isDisposed) throw new Error(`Cannot create pull request: missing loaded agent ${t}`);
    const r = i.header.trackedGitRepos.value,
      s = SYk(r, e),
      o = s ?? e,
      a = i.getRepoPullRequestState(o)?.value;
    if (a?.prUrl) {
      this.structuredLogService.warn("composer", "LocalAgentRepository: Create PR requested but a pull request already exists; refreshing state", {
        agentId: t,
        matchedTrackedRepo: s !== void 0
      }), i.refreshPullRequestStateNow(o, a.branchName);
      return;
    }
    const l = s ? r.find(f => f.repoPath === s) : void 0,
      c = l?.repoUrl.value?.trim() || void 0,
      u = a?.branchName.trim() || l?.activeBranchName.value?.trim() || void 0,
      d = a?.baseBranch.trim() || void 0,
      h = this.experimentService.checkFeatureGate("enable_forge_source_pr_creation_setting", {
        disableExposureLog: !1
      }),
      p = await FRb({
        repoUrl: c,
        resolveViaBackend: ORb(this.cursorAuthenticationService)
      });
    await BRb({
      repoUrl: p.repoUrl ?? c,
      branchName: u,
      baseBranch: d,
      forge: p.forge,
      enablePrCreationForgeGuidance: h,
      switchedFromRepoUrl: p.switched ? c : void 0,
      options: n,
      submitMessage: (f, g) => i.messageController.submitMessage(f, g),
      startPrBurst: () => {
        u && this.localAgentPrService.startPrBurst(t, [{
          repoPath: o,
          branchName: u
        }]);
      }
    });
  }
  _burstForPrUrl(t, e) {
    const n = this._loadedAgents.get(t),
      i = n?.findBurstTargetForPrUrl(e);
    i && n.startPullRequestStateBurst(i.repoPath, i.branchName);
  }
  async _markPullRequestReadyForAgent(t, e) {
    await this.localAgentPrService.markPullRequestReady(e), this._burstForPrUrl(t, e);
  }
  async _mergePullRequestForAgent(t, e, n, i) {
    const r = await this.localAgentPrService.mergePullRequest(e, n, i);
    return this._burstForPrUrl(t, e), r;
  }
  async _enablePullRequestAutoMergeForAgent(t, e, n) {
    await this.localAgentPrService.enablePullRequestAutoMerge(e, n), this._burstForPrUrl(t, e);
  }
  async _disablePullRequestAutoMergeForAgent(t, e) {
    await this.localAgentPrService.disablePullRequestAutoMerge(e), this._burstForPrUrl(t, e);
  }
  async setAgentReadStatus(t, e) {
    if (!this.agentMap.get(t)) return;
    this._agents.value.find(r => r.id === t)?.hasUnreadMessages.set(e), this.composerDataService.setAllComposersData("allComposers", r => r.composerId === t, {
      hasUnreadMessages: e
    });
    const i = this.composerDataService.getHandleIfLoaded(t);
    i && this.composerDataService.updateComposerData(i, {
      hasUnreadMessages: e
    });
  }
  async duplicateAgent(t, e) {
    var n = [];
    try {
      const s = this.agentMap.get(t);
      if (!s) throw new Error(`Agent not found: ${t}`);
      const o = this._loadedAgents.get(t),
        a = yNe(n, o?.composerDataHandle ? void 0 : await this.loadAgent(t)),
        l = o ?? this._loadedAgents.get(t),
        c = l?.header.environment.value ?? s.workspaceIdentifier,
        u = BWn(l?.composerDataHandle.data.trackedGitRepos ?? s.trackedGitRepos),
        d = l.composerDataHandle,
        h = d.data,
        p = xi(),
        f = h.name ?? "Chat",
        g = f.match(/^\((\d+)\)\s+(.+)$/),
        _ = g ? `(${parseInt(g[1], 10) + 1}) ${g[2]}` : `(1) ${f}`,
        b = {
          composerId: p,
          workspaceIdentifier: c,
          trackedGitRepos: u,
          name: _,
          createdAt: Date.now(),
          lastUpdatedAt: Date.now()
        };
      this.agentMap.set(p, b);
      const y = this.makeAgentHeader(b);
      this._agents.set([y, ...this._agents.value]);
      const S = yNe(n, await this.workspaceCollectionService.createWorkspaceReference(c, Oc.Composer));
      try {
        const k = S.object,
          {
            composerService: w,
            composerUtilsService: T,
            composerDataService: I,
            storageService: A
          } = k.instantiationService.invokeFunction(O => ({
            composerService: O.get(ep),
            composerUtilsService: O.get(FM),
            composerDataService: O.get(no),
            storageService: O.get(yi)
          })),
          P = e?.forkAfterBubbleId ? await XFx(d, I, e.forkAfterBubbleId) : h,
          M = await T.deepCloneComposer(P, p);
        if (M.name = _, M.createdAt = Date.now(), M.lastUpdatedAt = Date.now(), M.workspaceIdentifier = c, M.createdFromLocalScheduledTask = void 0, M.isProject = void 0, M.projectAppearance = void 0, M.projectConversationModel = void 0, !(await w.createComposer({
          openInNewTab: !1,
          partialState: M
        }))) throw new Error("Failed to create composer for duplicated agent");
        await this._copyArtifacts({
          storageService: A,
          sourceAgentId: t,
          destAgentId: p
        }), this.isHostSessionHydrationEnabled() && (await this._forkHostSession({
          sourceAgentId: t,
          destAgentId: p,
          cut: M.conversationState,
          workbenchRef: S
        }));
      } catch (k) {
        throw this.agentMap.delete(p), this._agents.set(this._agents.value.filter(w => w.id !== p)), k;
      }
      return this.loadAgent(p);
    } catch (s) {
      var i = s,
        r = !0;
    } finally {
      aft(n, i, r);
    }
  }
  async _forkHostSession({
    sourceAgentId: t,
    destAgentId: e,
    cut: n,
    workbenchRef: i
  }) {
    if (!(n === void 0 || (n.turns?.length ?? 0) === 0)) try {
      const r = i.object.instantiationService.invokeFunction(a => a.get(AV));
      await r.waitForProviderRegistration(AbortSignal.timeout(vIt));
      const s = (n instanceof mg ? n : new mg(n)).toBinary(),
        o = await r.forkSession({
          parentSessionId: t,
          sessionId: e
        }, s);
      this.logService?.info(`[localAgentRepository] fork ${e} of ${t}: ${o ? "the Host seeded the fork's host-owned store from the cut" : "the Host declined; the fork stays renderer-owned"}`);
    } catch (r) {
      this.logService?.warn(`[localAgentRepository] fork ${e} of ${t}: the Host fork step failed; keeping the renderer fork`, r);
    }
  }
  async createSideChat(t, e) {
    const n = this.getInteractiveChildParent(t);
    if (n.subagentTypeName === tI) throw new Error("Cannot create a side chat inside a side chat. Return to the main thread first.");
    const i = e?.groundedInAgentId?.trim();
    if (i && i !== t && this.getInteractiveChildParent(i).subagentTypeName === tI) throw new Error("Cannot ground a side chat in another side chat. Return to the main thread first.");
    const r = e?.name?.trim() || YOe;
    return this.createParentGroundedChild(t, n, {
      agentId: e?.agentId,
      groundedInAgentId: i,
      initialPrompt: e?.initialPrompt,
      name: r,
      subagentTypeName: tI
    });
  }
  async discardSubagentIfEmpty(t) {
    if (this.getAgentHeader(t)?.subagentTypeName !== tI) return !1;
    await this.whenParentGroundedChildForked(t);
    const e = await this.composerDataService.getComposerHandleById(t);
    if (!e || this.composerDataService.getDisplayConversationHeaders(e).length > 0) return !1;
    const {
      deletedCount: n
    } = await this.hardDeleteAgents([t]);
    return n === 1;
  }
  getInteractiveChildParent(t) {
    const e = this.agentMap.get(t);
    if (!e) throw new Error(`Agent not found: ${t}`);
    return e;
  }
  async createParentGroundedChild(t, e, n) {
    var i = [];
    try {
      const o = t,
        a = n.groundedInAgentId?.trim() || o;
      let l = e;
      if (a !== o && (l = this.getInteractiveChildParent(a), l.subagentParentComposerId !== o)) throw new Error(`Cannot create side chat under ${o} grounded in ${a}: grounded agent must be the stamp parent or its direct child`);
      const c = this._loadedAgents.get(o),
        u = yNe(i, c?.composerDataHandle ? void 0 : await this.loadAgent(o)),
        d = a === o ? void 0 : this._loadedAgents.get(a),
        h = yNe(i, a === o || d?.composerDataHandle ? void 0 : await this.loadAgent(a)),
        p = c ?? this._loadedAgents.get(o),
        f = a === o ? p : d ?? this._loadedAgents.get(a),
        g = p?.header.environment.value ?? e.workspaceIdentifier,
        _ = f.composerDataHandle,
        b = _.data,
        y = BWn(b.trackedGitRepos ?? l.trackedGitRepos),
        S = n.agentId?.trim() || xi();
      if (this.agentMap.has(S)) throw new Error(`Cannot create side chat: agent id already exists: ${S}`);
      const {
          initialPrompt: k,
          name: w,
          subagentTypeName: T
        } = n,
        I = {
          composerId: S,
          workspaceIdentifier: g,
          trackedGitRepos: y,
          name: w,
          createdAt: Date.now(),
          lastUpdatedAt: Date.now(),
          subagentParentComposerId: o,
          subagentTypeName: T
        };
      this.agentMap.set(S, I);
      const A = this.makeAgentHeader(I);
      this._deferredHeaderPublishIds.add(S);
      const P = yNe(i, await this.workspaceCollectionService.createWorkspaceReference(g, Oc.Composer));
      try {
        const M = P.object,
          {
            composerService: N,
            modelConfigService: O
          } = M.instantiationService.invokeFunction(W => ({
            composerService: W.get(ep),
            modelConfigService: W.get(Om)
          })),
          U = O.getEffectiveModelConfigForComposer(_),
          j = {
            composerId: S,
            name: w,
            text: k?.text ?? "",
            richText: k?.richText ?? "",
            createdAt: Date.now(),
            lastUpdatedAt: Date.now(),
            workspaceIdentifier: g,
            modelConfig: U ? bRi({
              ...U
            }) : void 0,
            unifiedMode: "agent",
            context: Ly(),
            subagentInfo: {
              subagentType: Qse.UNSPECIFIED,
              additionalData: {},
              parentComposerId: o,
              ...(a !== o ? {
                forkedFromComposerId: a
              } : {}),
              conversationLengthAtSpawn: 0,
              subagentTypeName: T
            }
          };
        let $;
        this._parentGroundedChildForkPromises.set(S, new Promise(W => {
          $ = W;
        }));
        let H;
        try {
          H = await N.createComposer({
            openInNewTab: !1,
            partialState: j
          });
        } catch (W) {
          throw $?.(), W;
        }
        if (!H) throw $?.(), new Error("Failed to create composer for side chat");
        this.publishLocalAgentHeader(A), wxi(o, W => {
          const z = W === o ? p?.composerDataHandle ?? this.composerDataService.getHandleIfLoaded(W) : this.composerDataService.getHandleIfLoaded(W);
          if (!(z === void 0 || z.data.hasInteractiveChildInboxActivity === !0)) return {
            hasInteractiveChildInboxActivity: z.data.hasInteractiveChildInboxActivity,
            stamp: () => {
              this.composerDataService.updateComposerData(z, {
                hasInteractiveChildInboxActivity: !0
              });
            }
          };
        }), $ && this._startParentGroundedChildFork({
          parentAgentId: a,
          destAgentId: S,
          parentWorkspaceIdentifier: f?.header.environment.value ?? l.workspaceIdentifier,
          name: w,
          subagentTypeName: T,
          onForkSettled: $
        });
      } catch (M) {
        throw this.agentMap.delete(S), this._agents.set(this._agents.value.filter(N => N.id !== S)), this._deferredHeaderPublishIds.delete(S), this._parentGroundedChildForkPromises.delete(S), M;
      }
      return this.loadAgent(S);
    } catch (o) {
      var r = o,
        s = !0;
    } finally {
      aft(i, r, s);
    }
  }
  whenParentGroundedChildForked(t) {
    return this._parentGroundedChildForkPromises.get(t) ?? Promise.resolve();
  }
  _startParentGroundedChildFork(t) {
    const {
      parentAgentId: e,
      destAgentId: n,
      parentWorkspaceIdentifier: i,
      name: r,
      subagentTypeName: s,
      onForkSettled: o
    } = t;
    (async () => {
      var a = [];
      try {
        const d = yNe(a, await this.workspaceCollectionService.createWorkspaceReference(i, Oc.Composer)).object,
          {
            composerDataService: h,
            storageService: p
          } = d.instantiationService.invokeFunction(S => ({
            composerDataService: S.get(no),
            storageService: S.get(yi)
          })),
          f = await h.getComposerHandleById(n);
        if (!f || f.data.subagentInfo?.sideChatSeedTurnCount !== void 0) return;
        const g = await h.getComposerHandleById(e);
        if (!g) return;
        const _ = g.data.conversationState;
        if (_.turns.length === 0) {
          const S = f.data,
            k = S.subagentInfo;
          k && k.sideChatSeedTurnCount === void 0 && f.setData({
            ...S,
            subagentInfo: {
              ...k,
              sideChatSeedTurnCount: 0
            }
          });
          return;
        }
        const b = f.data,
          y = esI({
            existing: b,
            parentConversationState: _,
            parentAgentId: e,
            parentWorkspaceIdentifier: i,
            name: r,
            subagentTypeName: s
          });
        f.setData(this.agentMap.get(n)?.isArchived === !0 ? {
          ...y,
          isArchived: !0
        } : y), await this._copyArtifacts({
          storageService: p,
          sourceAgentId: e,
          destAgentId: n
        }), await h.saveComposers();
      } catch (u) {
        var l = u,
          c = !0;
      } finally {
        aft(a, l, c);
      }
    })().catch(a => {
      this.logService.error("[LocalAgentRepository] Failed to fork parent into interactive child", a);
    }).finally(() => {
      o(), this._parentGroundedChildForkPromises.delete(n);
    });
  }
  async exportAgent(t) {
    const e = await this.prepareAgentExport(t);
    try {
      return await jyf(e.conversationState, e.hydrationBlobStore, e.name);
    } finally {
      e.dispose();
    }
  }
  async writeAgentExport(t, e, n) {
    const i = await this.prepareAgentExport(t);
    try {
      await Cul({
        conversationState: i.conversationState,
        blobStore: i.hydrationBlobStore,
        name: i.name,
        fileUri: e,
        fileService: n
      });
    } finally {
      await i.dispose();
    }
    const r = await this._writePromptQualityReportForExport(t, e, n);
    return r === void 0 ? {} : {
      promptQuality: r
    };
  }
  async _writePromptQualityReportForExport(t, e, n) {
    var i = [];
    try {
      if (!exb(this.privateInferenceEnablementService.enablement)) return;
      const o = this.agentMap.get(t);
      if (!o) return;
      const a = o.workspaceIdentifier.id;
      if (!this.workspaceCollectionService.getMaterializedWorkspaceIdentifiers().some(p => p.id === a)) {
        this.logService.info(`[localAgentRepository] export ${t}: workspace ${a} is not open in this window; exporting without the prompt-quality report`);
        return;
      }
      const u = yNe(i, await this.workspaceCollectionService.createWorkspaceReference(o.workspaceIdentifier, Oc.Composer)).object.instantiationService.invokeFunction(p => p.get(AV)),
        d = await nxb({
          agentHostProviderService: u,
          conversationId: t,
          logService: this.logService,
          logPrefix: `[localAgentRepository] export ${t}`
        });
      if (d === void 0) return;
      const h = txb(e);
      return await n.writeFile(h, Ar.fromString(d.json)), {
        fileUri: h,
        invocationCount: d.invocationCount
      };
    } catch (o) {
      var r = o,
        s = !0;
    } finally {
      aft(i, r, s);
    }
  }
  async prepareAgentExport(t) {
    if (!this.agentMap.get(t)) throw new Error(`Agent not found: ${t}`);
    const n = new Pt();
    try {
      this._loadedAgents.get(t)?.composerDataHandle || (await sve(this.loadAgent(t), n));
      const s = this._loadedAgents.get(t).composerDataHandle.data,
        o = new UD(this.storageService, s.composerId);
      let a = 0,
        l = !1,
        c;
      const u = new Promise(p => {
          c = p;
        }),
        d = () => {
          !l || a > 0 || (n.dispose(), c?.());
        },
        h = {
          async getBlob(p, f) {
            a++;
            try {
              if (l) throw new Error("Chat export resources disposed");
              const g = await o.getBlob(p, f);
              if (l) throw new Error("Chat export resources disposed");
              if (!g) throw new Error(`Missing blob: ${av(f)}`);
              return g;
            } finally {
              a--, d();
            }
          }
        };
      return {
        conversationState: s.conversationState,
        hydrationBlobStore: h,
        name: Iat(s.name),
        dispose: async () => {
          l = !0, d(), a > 0 && (await u);
        }
      };
    } catch (i) {
      throw n.dispose(), i;
    }
  }
  async importAgent(t, e) {
    var n = [];
    try {
      if (t.version !== 1) throw new Error(`Unsupported export version: ${t.version}`);
      if (e.type !== "existing") throw new Error("Import requires an existing local environment");
      const s = xi(),
        o = t.name || "Chat",
        a = o.match(/^\((\d+)\)\s+(.+)$/),
        l = a ? `(${parseInt(a[1], 10) + 1}) ${a[2]}` : `(1) ${o}`,
        c = e.environment,
        u = {
          composerId: s,
          workspaceIdentifier: c,
          name: l,
          createdAt: Date.now(),
          lastUpdatedAt: Date.now()
        };
      this.agentMap.set(s, u);
      const d = this.makeAgentHeader(u);
      this._agents.set([d, ...this._agents.value]);
      const h = yNe(n, await this.workspaceCollectionService.createWorkspaceReference(c, Oc.Composer));
      try {
        const p = h.object,
          {
            composerService: f,
            composerDataService: g,
            selectedContextService: _,
            storageService: b
          } = p.instantiationService.invokeFunction(I => ({
            composerService: I.get(ep),
            composerDataService: I.get(no),
            selectedContextService: I.get(TG),
            storageService: I.get(yi)
          })),
          y = mg.fromBinary(P3(t.conversationState).buffer);
        y.goalState = void 0;
        const S = new Map();
        for (const [I, A] of Object.entries(t.blobs)) S.set(I, new Uint8Array(P3(A).buffer));
        const k = this._createMapBackedMigrationBlobStore(S);
        await this._persistMigrationBlobs({
          composerId: s,
          conversationState: y,
          sourceBlobStore: k,
          storageService: b
        });
        const w = await f.createComposer({
          skipSelect: !0,
          partialState: {
            composerId: s,
            workspaceIdentifier: c
          }
        });
        if (!w) throw new Error("Failed to create composer for imported agent");
        const T = await Hpe({
          conversationState: y,
          blobStore: k,
          instantiationService: p.instantiationService,
          selectedContextService: _,
          structuredLogService: this.structuredLogService,
          enableLazyStepLoading: !0,
          onlyLastStepForCompletedTurns: !1,
          lastTurnPending: !0,
          skipLeadingTurns: utt(w.weakHandle.data.subagentInfo?.sideChatSeedTurnCount, y.turns.length)
        });
        w.weakHandle.setData("conversationState", y), w.weakHandle.setData("conversationMap", T.conversationMap), w.weakHandle.setData("fullConversationHeadersOnly", T.conversationHeaders), w.weakHandle.setData("todos", T.todos), w.weakHandle.setData("status", "completed"), w.weakHandle.setData("name", l), await g.saveComposers(), await b.flush();
      } catch (p) {
        throw this.agentMap.delete(s), this._agents.set(this._agents.value.filter(f => f.id !== s)), p;
      }
      return this.loadAgent(s);
    } catch (s) {
      var i = s,
        r = !0;
    } finally {
      aft(n, i, r);
    }
  }
  _createMapBackedMigrationBlobStore(t, e) {
    const n = e ? this._describeMigrationBlobReferences(t, e) : new Map(),
      i = e ? this._getMigrationStateBlobCounts(e) : void 0;
    return {
      getBlob: async (r, s) => {
        const o = av(s),
          a = t.get(o);
        if (!a) {
          const l = n.get(o),
            c = l?.length ? `; referenceTypes=${l.join(",")}` : "; referenceTypes=unknown",
            u = i ? `; stateBlobCounts=${JSON.stringify(i)}` : "";
          throw this.structuredLogService.warn("composer", "Missing blob while creating migration handle", {
            blobId: o,
            referenceTypes: l,
            availableBlobCount: t.size,
            stateBlobCounts: i
          }), new Error(`Missing blob while creating migration handle: ${o}${c}; availableBlobCount=${t.size}${u}`);
        }
        return a;
      },
      hasBlobCached: r => t.has(av(r))
    };
  }
  _createLazyMigrationBlobStore({
    composerId: t,
    conversationState: e,
    stateDataPromise: n
  }) {
    const i = n.then(r => {
      if (!r) throw new Error(`Cannot create migration handle for local agent ${t}: no conversation state available`);
      return this._createMapBackedMigrationBlobStore(r.blobs, e);
    });
    return i.catch(() => {}), {
      getBlob: async (r, s) => (await i).getBlob(r, s),
      hasBlobCached: () => !1
    };
  }