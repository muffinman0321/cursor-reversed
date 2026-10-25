constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w) {
    super(), this.localAgentStorageService = t, this.workspaceCollectionService = e, this.workspaceMetadataService = n, this.storageService = i, this.structuredLogService = r, this.metricsService = s, this.localAgentPrService = o, this.backgroundWorkService = a, this.experimentService = l, this.composerDataService = c, this.workspacesService = u, this.worktreeManagerService = d, this.logService = h, this.workspaceTrustManagementService = p, this.fileService = f, this.uriIdentityService = g, this.commandService = _, this.workspaceTrustPromptService = b, this.cursorAuthenticationService = y, this.configurationService = S, this.cursorAgentHostEnablementService = k, this.privateInferenceEnablementService = w, this._agents = new aa([]), this.agents = this._agents, this.agentMap = new Map(), this._deferredHeaderPublishIds = new Set(), this._composerHandleSyncByAgentId = this._register(new ua()), this._loadedAgents = new Map(), this.worktreeCreateTimeoutMs = KFx, this._questionnaireReplayAttachedAgents = new WeakSet(), this._pendingCanonicalReconciliationIds = new Set(), this._parentGroundedChildForkPromises = new Map(), this._pendingAgentLoadById = new Map(), this._pendingMigratedAgentIds = new Set(), this.headersByWorkspaceId = new Map(), this._hostRecoveredAgentIds = new Set(), this._initialRefreshResultDeferred = new df(), this.whenInitialRefreshComplete = this._initialRefreshResultDeferred.p.then(() => {}), this.whenInitialRefreshResult = this._initialRefreshResultDeferred.p, this._onDidArchiveAgent = this._register(new Ze()), this.onDidArchiveAgent = this._onDidArchiveAgent.event, this._onDidUnarchiveAgent = this._register(new Ze()), this.onDidUnarchiveAgent = this._onDidUnarchiveAgent.event, this._maxLoadedAgents = fjf(this.experimentService), this.agentProjectService = this._register(new Dkl({
      source: "local",
      storageService: this.storageService,
      allAgents: this._agents,
      readOnly: !0,
      storageKeys: {
        projects: X8f,
        membership: Q8f
      },
      repairWorkspaceIdentifier: I => wny(I, {
        getMetadataById: A => this.workspaceMetadataService.getMetadata({
          id: A
        })
      })
    })), this._register(this.workspaceMetadataService.onDidChangeMetadata(I => {
      I.kind === "updated" && this.updateRepoUrlsForWorkspace(I.metadata);
    }));
    const T = this._register(new Pt());
    this._register(this.storageService.onDidChangeValue(-1, sns, T)(() => {
      this.syncNewAgentsFromCanonicalComposerHeaders();
    })), this._register(this.backgroundWorkService.backgroundWorkItems.event(() => {
      this._syncUnloadedHeaderStatusesFromBackgroundWork();
    })), this.refreshAgents();
  }
  followNewerCanonicalPlacement(t, e) {
    const n = this.agentMap.get(t.composerId),
      i = Y9(t.workspaceIdentifier);
    if (!n || !i || xio(t) <= kdu(e)) return;
    const r = {
      workspaceIdentifier: i,
      agentLocation: t.agentLocation
    };
    i4x(n, r) && (this.followAgentPlacement(n, e, r), this.composerDataService.getHandleIfLoaded(n.composerId)?.setData(r));
  }
  followAgentPlacement(t, e, n) {
    const i = t.workspaceIdentifier.id;
    if (t.workspaceIdentifier = n.workspaceIdentifier, t.agentLocation = n.agentLocation, !!e) {
      if (i !== n.workspaceIdentifier.id) {
        const r = (this.headersByWorkspaceId.get(i) ?? []).filter(s => s.id !== t.composerId);
        r.length > 0 ? this.headersByWorkspaceId.set(i, r) : this.headersByWorkspaceId.delete(i);
      }
      e.location.value !== n.agentLocation && e.location.set(n.agentLocation), e.targetEnvironment = Aio(t, this.workspaceMetadataService), e.environment.value !== n.workspaceIdentifier && e.environment.set(n.workspaceIdentifier), this._ensureHeaderInWorkspaceIndex(e, n.workspaceIdentifier.id);
    }
  }
  updateRepoUrlsForWorkspace(t) {
    const e = new Set();
    for (const r of lle(t)) e.add(r);
    const n = t.worktreeInfo?.cursorManagedWorktreeRepoUrl;
    if (n && e.add(n), e.size === 0) return;
    const i = new Map((this.headersByWorkspaceId.get(t.workspaceId) ?? []).map(r => [r.id, r]));
    if (t.worktreeInfo?.cursorManagedWorktreeRepoUrl) for (const r of this._agents.value) this.matchesCursorManagedWorktreeMetadata(t, r.environment.value) && i.set(r.id, r);
    for (const r of i.values()) {
      const s = r.trackedGitRepos;
      let o = s.value;
      for (const a of e) o.some(l => l.repoUrl.value === a) || (o = ti0(o, a));
      o !== s.value && s.set(o);
    }
  }
  async resolveLocalTrustUris(t) {
    if (Kl(t)) return xdu(t.uri) ? [t.uri] : [];
    if (Eh(t) && xdu(t.configPath)) {
      let e = [];
      try {
        const n = (await this.fileService.readFile(t.configPath)).value.toString(),
          i = VT(n);
        if (i && Array.isArray(i.folders)) {
          const r = i.folders.filter(Jrs);
          e = $Ei(r, t.configPath, this.uriIdentityService.extUri).map(s => s.uri).filter(xdu);
        }
      } catch {}
      return [t.configPath, ...e];
    }
    return [];
  }
  async ensureLocalWorkspaceTrusted(t, e = "interactive") {
    await wJs(await this.resolveLocalTrustUris(t), e, this.workspaceTrustManagementService, this.workspaceTrustPromptService);
  }
  matchesCursorManagedWorktreeMetadata(t, e) {
    return Kl(e) && t.folderUri === e.uri.toString();
  }
  async resolveCreateAgentLocation(t) {
    const {
      composerId: e,
      environment: n,
      options: i
    } = t;
    if (n.type !== "existing") throw new Error("Local agent creation requires an existing workspace environment");
    const r = i.destination;
    if (r?.type === "worktree") return r.target === "existing" ? this.resolveExistingWorktreeAgentLocation(n, r.existingWorktreePath) : this.createNewWorktreeAgentLocation(e, n, i);
    const s = {
      type: "local",
      environment: n.environment,
      status: "active"
    };
    return {
      environment: n,
      location: s,
      locationHistory: [Cer({
        type: "local"
      }, s, "created")]
    };
  }
  async resolveExistingWorktreeAgentLocation(t, e) {
    const n = await this.resolveExistingWorktreeAgentLocationFromPath({
      environment: t,
      existingWorktreePath: e,
      historyReason: "created",
      sourceEnvironment: e === void 0 ? void 0 : t.environment
    });
    if (!n) throw new Error("Cannot resolve existing worktree agent location");
    return n;
  }
  async resolveMigrationTargetWorktreeAgentLocation(t) {
    if (Kl(t.environment)) try {
      return await this.resolveExistingWorktreeAgentLocationFromPath({
        environment: t,
        existingWorktreePath: void 0,
        historyReason: "moved",
        requireWorktreeTarget: !0
      });
    } catch {
      return;
    }
  }
  async resolveExistingWorktreeAgentLocationFromPath(t) {
    const {
        environment: e,
        existingWorktreePath: n,
        historyReason: i,
        requireWorktreeTarget: r
      } = t,
      s = n ?? this.getSingleFolderFilePath(e.environment);
    if (!s) throw new Error("Cannot create a worktree agent without an existing worktree path");
    const o = await this.workspacesService.getSingleFolderWorkspaceIdentifier(this.getSingleFolderUriForFilePath(s, e.environment));
    if (!o) throw new Error(`Failed to resolve workspace identifier for worktree at ${s}`);
    const a = await this.worktreeManagerService.getWorktree(s);
    if (!a) throw new Error(`Cannot resolve existing worktree at ${s}`);
    const l = bPe(o.uri),
      c = a.ownership ?? (l ? "cursor-managed" : "unknown"),
      u = c === "cursor-managed" ? a.retentionPolicy ?? (l ? "taskScoped" : void 0) : void 0;
    if (r && c !== "cursor-managed" && !a.sourceRepoRootPath) return;
    const d = t.sourceEnvironment ?? (n === void 0 ? a.sourceRepoRootPath ? IPi(this.getSingleFolderUriForFilePath(a.sourceRepoRootPath, e.environment), this.workspaceMetadataService) : void 0 : e.environment),
      h = {
        type: "worktree",
        environment: o,
        worktreePath: s,
        worktreeId: a.id,
        sourceRepoRootPath: a.sourceRepoRootPath,
        ...(d ? {
          sourceEnvironment: d
        } : {}),
        ownership: c,
        retentionPolicy: u,
        status: a.status ?? "active"
      };
    return {
      environment: {
        type: "existing",
        environment: o
      },
      location: h,
      locationHistory: [Cer({
        type: "worktree",
        target: "existing",
        existingWorktreePath: s
      }, h, i)],
      branchName: a.branchName && a.branchName !== "HEAD" ? a.branchName : void 0
    };
  }
  async createNewWorktreeAgentLocation(t, e, n) {
    const i = this.getSingleFolderFilePath(e.environment);
    if (!i) throw new Error("Worktree agent creation requires a file or remote single-folder workspace");
    let r, s, o;
    try {
      r = await this.workspaceCollectionService.createWorkspaceReference(e.environment, Oc.Git), s = r.object.instantiationService.invokeFunction(T => T.get(JB));
      const {
          shellExecService: a,
          composerFileService: l,
          remoteAgentService: c,
          logService: u,
          gitContextService: d
        } = r.object.instantiationService.invokeFunction(T => ({
          shellExecService: T.get(k3t),
          composerFileService: T.get(xG),
          remoteAgentService: T.get(Fh),
          logService: T.get(Ni),
          gitContextService: T.get(ob)
        })),
        h = n.defaultBranch ? this.createWorktreeBranchName(t) : void 0,
        p = await this.shouldExcludeDirtyFilesFromWorktree({
          sourceRepoRootPath: i,
          baseBranch: n.defaultBranch,
          gitContextService: d
        }),
        f = T => {
          const I = this._loadedAgents.get(t);
          if (!I) return;
          const A = I.composerDataHandle.data.localWorktreeSetupState,
            P = A?.status === "setting-up" || A?.status === "running-script" ? A.phaseState : void 0;
          if (!P) return;
          const M = Tew(P, T),
            N = T === "runningSetupScript" ? "running-script" : "setting-up";
          I.composerDataHandle.setData("localWorktreeSetupState", {
            status: N,
            phaseState: M
          });
        },
        g = s.createWorktree({
          composerId: t,
          baseBranch: n.defaultBranch,
          branchName: h,
          worktreeFilePath: i,
          excludeDirtyFiles: p
        });
      let _ = !1;
      const b = await Xd(g.catch(T => {
        if (!_) throw T;
        this.structuredLogService.warn("composer", "Worktree creation settled with an error after timing out", {
          composerId: t,
          error: T instanceof Error ? T.message : String(T)
        });
      }), this.worktreeCreateTimeoutMs, () => {
        _ = !0;
      });
      if (_) {
        const T = Kl(e.environment) && e.environment.uri.scheme === Mt.vscodeRemote;
        throw new Error(`Timed out creating the worktree after ${Math.round(this.worktreeCreateTimeoutMs / 6e4)} minutes.` + (T ? " Check the connection to the remote host and try again." : " Try again."));
      }
      if (!b) throw new Error("Failed to create worktree for local agent");
      o = b;
      const y = p ? void 0 : await this.captureCarriedWorktreeChanges({
          composerId: t,
          gitContextService: d,
          worktreePath: b.path
        }),
        S = await Rny({
          composerId: t,
          worktreePath: b.path,
          rootWorkspacePath: i,
          workspaceId: e.environment.id,
          shellExecService: a,
          composerFileService: l,
          remoteAgentService: c,
          logService: u,
          onPhaseChange: f
        });
      if (S.scriptFailed) {
        this.structuredLogService.warn("composer", "Worktree setup script failed (continuing with agent creation)", {
          composerId: t,
          error: S.scriptError,
          hadScript: S.hadScript
        });
        const T = this._loadedAgents.get(t);
        if (T) {
          const I = T.composerDataHandle.data.localWorktreeSetupState,
            A = I?.status === "setting-up" || I?.status === "running-script" ? I.phaseState : void 0;
          if (A) {
            const P = Xjl(A, "failed", {
                failureMessage: S.scriptError,
                scriptOutput: S.scriptOutput
              }),
              M = T.composerDataHandle.data.agentSetupHistory ?? [];
            T.composerDataHandle.setData("agentSetupHistory", [...M, P]);
          }
          T.composerDataHandle.setData("localWorktreeSetupState", {
            status: "failed",
            message: S.scriptError ?? "Setup script failed",
            scriptOutput: S.scriptOutput,
            failedPhase: "runningSetupScript"
          });
        }
      } else {
        S.hadScript && this.structuredLogService.info("composer", "Worktree setup script completed successfully", {
          composerId: t
        });
        const T = this._loadedAgents.get(t);
        if (T) {
          const I = T.composerDataHandle.data.localWorktreeSetupState,
            A = I?.status === "setting-up" || I?.status === "running-script" ? I.phaseState : void 0;
          if (A) {
            const P = Xjl(A, "success"),
              M = T.composerDataHandle.data.agentSetupHistory ?? [];
            T.composerDataHandle.setData("agentSetupHistory", [...M, P]);
          }
        }
      }
      const k = await this.workspacesService.getSingleFolderWorkspaceIdentifier(b.uri);
      if (!k) throw new Error(`Failed to resolve workspace identifier for worktree at ${b.path}`);
      this.persistWorktreeWorkspaceMetadata({
        sourceWorkspaceIdentifier: e.environment,
        worktreeIdentifier: k
      });
      const w = {
        type: "worktree",
        environment: k,
        worktreePath: b.path,
        worktreeId: b.id,
        sourceRepoRootPath: b.sourceRepoRootPath ?? i,
        sourceEnvironment: e.environment,
        ownership: b.ownership ?? "cursor-managed",
        retentionPolicy: b.retentionPolicy ?? "taskScoped",
        status: b.status ?? "active",
        ...(y ? {
          carriedChanges: y
        } : {})
      };
      return {
        environment: {
          type: "existing",
          environment: k
        },
        location: w,
        locationHistory: [Cer({
          type: "worktree",
          target: "new"
        }, w, "created")],
        branchName: b.branchName ?? h,
        cleanupOnFailure: async () => {
          await s?.deleteCursorManagedWorktree(b.path).catch(T => {
            this.structuredLogService.warn("composer", "Failed to clean up new local agent worktree after agent creation failure", {
              worktreePath: b.path,
              error: T instanceof Error ? T.message : String(T)
            });
          });
        },
        dispose: () => r?.dispose()
      };
    } catch (a) {
      if (o) {
        const l = o.path;
        await s?.deleteCursorManagedWorktree(l).catch(c => {
          this.structuredLogService.warn("composer", "Failed to clean up new local agent worktree after materialization failure", {
            worktreePath: l,
            error: c instanceof Error ? c.message : String(c)
          });
        });
      }
      throw r?.dispose(), a;
    }
  }
  getSingleFolderFilePath(t) {
    if (Kl(t) && !(t.uri.scheme !== Mt.file && t.uri.scheme !== Mt.vscodeRemote)) return t.uri.scheme === Mt.vscodeRemote ? iR(t.uri, !0, !0) : t.uri.fsPath || t.uri.path;
  }
  getSingleFolderUriForFilePath(t, e) {
    return Cdu(t, Fny(e));
  }
  createWorktreeBranchName(t) {
    return `${D2s(Lh(this.storageService, "agentBranchPrefix"))}${t.slice(0, 8)}`;
  }
  async shouldExcludeDirtyFilesFromWorktree(t) {
    const {
        sourceRepoRootPath: e,
        baseBranch: n,
        gitContextService: i
      } = t,
      r = n?.trim();
    if (!r) return !1;
    const o = (await i.getOrFetchCurrentBranch({
      cwd: e
    }).catch(() => {}))?.trim();
    return !o || o === "HEAD" ? !0 : o !== r;
  }
  async captureCarriedWorktreeChanges(t) {
    const {
      composerId: e,
      gitContextService: n,
      worktreePath: i
    } = t;
    try {
      return await mbC((r, s) => n.executeGitCommand(i, [...r], {
        env: s,
        caller: "LocalAgentRepository.captureCarriedWorktreeChanges"
      }));
    } catch (r) {
      this.structuredLogService.warn("composer", "Could not record the files a new worktree copied", {
        composerId: e,
        error: r instanceof Error ? r.message : String(r)
      });
      return;
    }
  }
  persistWorktreeWorkspaceMetadata(t) {
    const {
        sourceWorkspaceIdentifier: e,
        worktreeIdentifier: n
      } = t,
      i = this.workspaceMetadataService.getMetadata(e),
      r = i?.worktreeInfo?.cursorManagedWorktreeRepoUrl ?? lle(i)[0],
      s = Kl(n) ? n.uri.fsPath : "";
    this.workspaceMetadataService.updateMetadata(n, {
      trackedGitRepos: r && s ? [{
        repoPath: s,
        repoUrl: r
      }] : void 0,
      worktreeInfo: {
        isWorktree: !0,
        spawnedFromRepo: r,
        cursorManagedWorktreeRepoUrl: r
      }
    });
  }
  seedAgentTrackedGitRepoForRepoPath(t, e) {
    const n = e.trim();
    if (!n) return;
    const i = t.data.trackedGitRepos ?? [];
    i.some(r => r.repoPath === n) || t.setData("trackedGitRepos", [...i, {
      repoPath: n,
      branches: []
    }]);
  }
  setAgentBranchAffinity(t, e, n) {
    const i = e.trim();
    if (!i || i === "HEAD") return;
    const r = t.data.workspaceIdentifier,
      s = r && Kl(r) ? n?.getRepository(r.uri)?.provider.rootUri?.fsPath : void 0;
    s && this.setAgentBranchAffinityForRepoPath(t, s, i);
  }
  setAgentBranchAffinityForRepoPath(t, e, n) {
    const i = n.trim();
    if (!i || i === "HEAD") return;
    const r = Hae(e.trim(), i, Date.now(), t.data.trackedGitRepos);
    t.setData("trackedGitRepos", r);
  }
  registerLocalAgent(t) {
    const e = {
      composerId: t.composerId,
      workspaceIdentifier: t.workspaceIdentifier,
      name: t.name,
      createdFromLocalScheduledTask: t.createdFromLocalScheduledTask,
      createdAt: Date.now(),
      lastUpdatedAt: Date.now(),
      agentLocation: t.location,
      agentLocationHistory: t.locationHistory
    };
    this.agentMap.set(t.composerId, e);
    const n = this.makeAgentHeader(e);
    return t.deferHeaderPublish ? this._deferredHeaderPublishIds?.add(t.composerId) : this._agents.set([n, ...this._agents.value]), {
      header: n
    };
  }
  publishLocalAgentHeader(t) {
    if (!this._deferredHeaderPublishIds?.has(t.id)) return;
    this._deferredHeaderPublishIds.delete(t.id);
    const e = this._agents.value.filter(n => n.id !== t.id);
    this._agents.set([t, ...e]);
  }
  unregisterLocalAgent(t, e) {
    this.agentMap.delete(t), this._deferredHeaderPublishIds?.delete(t), this._agents.set(this._agents.value.filter(s => s.id !== t));
    const n = e.id,
      i = this.headersByWorkspaceId.get(n);
    if (!i) return;
    const r = i.filter(s => s.id !== t);
    r.length > 0 ? this.headersByWorkspaceId.set(n, r) : this.headersByWorkspaceId.delete(n);
  }
  createMaterializedWorkspaceFactory(t) {
    return {
      load: async () => {
        const e = t.value?.object;
        if (e === void 0) throw new Error("Cannot load workspace: local workspace reference not materialized");
        return e;
      },
      workspace: kds(t)
    };
  }
  createAgentWorkspaceRef(t, e, n) {
    return On(() => {
      n?.(), e.set(void 0), t.dispose();
    });
  }
  async submitInitialLocalAgentMessage(t) {
    t.repositoryService.grepProvider?.warmup();
    const e = t.forceBubbleId ?? crypto.randomUUID();
    t.agentService.fireOptimisticUserMessageAppended(t.composerId, t.message, e, t.richText, t.initialSubmitMetadata?.simulatedMsgReason), t.chatService.submitChatMaybeAbortCurrent(t.composerId, t.message, {
      forceBubbleId: e,
      richText: t.richText,
      contextOverride: t.context,
      submitEventCtx: t.submitEventCtx,
      ...t.initialSubmitMetadata,
      conversationActionOverride: t.conversationActionOverride,
      skipFocusAfterSubmission: t.skipFocusAfterSubmission
    });
  }
  async createOptimisticNewWorktreeAgent(t, e, n) {
    const i = xi(),
      r = {
        type: "local",
        environment: e.environment,
        status: "active"
      },
      s = [Cer({
        type: "local"
      }, r, "created")],
      o = new aa(void 0);
    let a, l;
    try {
      const {
        header: c
      } = this.registerLocalAgent({
        composerId: i,
        workspaceIdentifier: e.environment,
        name: kcs({
          prompt: n.promptPreview,
          richText: n.richText
        }),
        createdFromLocalScheduledTask: n.createdFromLocalScheduledTask,
        location: r,
        locationHistory: s,
        deferHeaderPublish: Nny(n)
      });
      a = await this.workspaceCollectionService.createWorkspaceReference(e.environment, Oc.Composer);
      const u = a.object;
      o.set(a);
      const d = n.context ? SS(n.context) : Ly(),
        h = yMr(d),
        {
          composerService: p,
          scmService: f,
          chatService: g
        } = u.instantiationService.invokeFunction(U => ({
          composerService: U.get(ep),
          scmService: U.get(OC),
          chatService: U.get(L0)
        })),
        _ = await p.createComposer({
          skipSelect: !0,
          partialState: {
            composerId: i,
            modelConfig: n.modelConfig,
            workspaceIdentifier: e.environment,
            createdFromLocalScheduledTask: n.createdFromLocalScheduledTask,
            agentApprovalModeOverride: n.agentApprovalModeOverride
          }
        });
      if (!_) throw new Error("Failed to create optimistic worktree composer");
      _.weakHandle.setData({
        unifiedMode: n.unifiedMode ?? "agent",
        agentLocation: r,
        agentLocationHistory: s,
        localWorktreeSetupState: {
          status: "setting-up",
          phaseState: Cew()
        },
        context: h,
        status: "generating",
        ...yzt(n),
        ...(n.startedAsNewProject ? {
          startedAsNewProject: !0
        } : {}),
        ...(n.firstProjectOnboarding ? {
          firstProjectOnboarding: !0
        } : {})
      });
      const b = this._ensureAgentSessionId(_.weakHandle, i),
        y = mbe(u.instantiationService, i, {
          savedCapabilityData: _.weakHandle.data.capabilities,
          providedHandle: _.weakHandle
        });
      _.weakHandle.setData("capabilities", y), await g.appendQueuedHumanMessage(_.weakHandle, t, {
        richText: n.richText,
        contextOverride: d
      });
      const S = _.weakHandle.data.fullConversationHeadersOnly.at(-1)?.bubbleId,
        k = new df(),
        w = g.renameComposerIfNeeded(_.weakHandle, {
          onNamed: () => void k.complete()
        }).catch(U => {
          this.structuredLogService.warn("composer", "Failed to name optimistic local worktree agent", {
            agentId: i,
            error: String(U)
          });
        }).finally(() => void k.complete());
      _.weakHandle.setData("status", "generating"), this.syncFromHandle(i, c);
      const T = this._createLocalAgentEnvironmentFromWorkbenchRef(a),
        I = this.createMaterializedWorkspaceFactory(o),
        A = new ydu({
          agentId: i,
          workspaceFactory: I
        }),
        P = u.instantiationService.invokeFunction(U => U.get(XPe)),
        M = u.instantiationService.invokeFunction(U => U.get(kr)),
        N = new bdu(i, c, I, {
          workspaceScmService: f,
          workspaceScmViewService: P,
          workspaceContextService: M,
          localAgentPrService: this.localAgentPrService,
          workspaceRef: this.createAgentWorkspaceRef(a, o)
        }, _.weakHandle, T, A, () => this._evictIdleLoadedAgentsIfNeeded(), U => this._onLoadedAgentDisposed(U));
      this._loadedAgents.set(i, N), this._evictIdleLoadedAgentsIfNeeded(i), N.workspaceFactory.load(Oc.Unknown);
      const O = this._createLoadedAgentReference(N, b);
      return l = O, this.publishLocalAgentHeader(c), n.onCreated?.(O), this.completeOptimisticNewWorktreeAgent({
        stubAgentId: i,
        environment: e,
        options: n,
        kickoffBubbleId: S,
        titleGenerationReadiness: k.p,
        titleGeneration: w
      }), O;
    } catch (c) {
      const u = this._loadedAgents.get(i);
      throw u && u.forceDispose(), l?.dispose(), this.unregisterLocalAgent(i, e.environment), u || a?.dispose(), c;
    }
  }
  async completeOptimisticNewWorktreeAgent(t) {
    let e,
      n,
      i = !1;
    try {
      e = await this.createNewWorktreeAgentLocation(t.stubAgentId, t.environment, t.options), i = !0;
      const r = await this.resolveLocalTrustUris(e.environment.environment);
      r.length > 0 && (await this.workspaceTrustManagementService.setUrisTrust(r, !0)), t.titleGenerationReadiness && (await Xd(t.titleGenerationReadiness.then(() => !0), Ony)) !== !0 && this.structuredLogService.warn("composer", "Timed out waiting for optimistic local worktree agent title generation before migration", {
        agentId: t.stubAgentId,
        timeoutMs: Ony
      });
      const s = this._loadedAgents.get(t.stubAgentId)?.composerDataHandle.data.agentSetupHistory,
        o = await this.beginMigration(t.stubAgentId);
      n = await this.createAgentFromMigration(o, e.environment, {
        modelConfig: t.options.modelConfig,
        createdFromLocalScheduledTask: t.options.createdFromLocalScheduledTask,
        resumeLastMessage: !0,
        startupAbortSignal: t.options.startupAbortSignal,
        deferComplete: !0,
        submitOptions: {
          forceBubbleId: t.kickoffBubbleId,
          richText: t.options.richText,
          images: t.options.images,
          context: t.options.context,
          submitEventCtx: t.options.submitEventCtx,
          ...(t.options.skipFocusAfterSubmission ? {
            skipFocusAfterSubmission: !0
          } : {})
        },
        ...(t.options.beforeInitialSubmit ? {
          beforeInitialSubmit: t.options.beforeInitialSubmit
        } : {})
      }), i = !1, t.titleGeneration && this.carryLateTitleToMigratedAgent({
        titleGeneration: t.titleGeneration,
        stubAgentId: t.stubAgentId,
        migratedAgentId: n.header.id,
        migratedName: n.composerDataHandle.data.name
      }), await this.applyResolvedAgentLocation({
        agentId: n.header.id,
        handle: n.composerDataHandle,
        materializedLocation: e
      }), s && s.length > 0 && n.composerDataHandle.setData("agentSetupHistory", s), this.transferPinnedStateForOptimisticWorktreeMigration({
        sourceAgentId: t.stubAgentId,
        migratedAgentId: n.header.id
      });
      try {
        t.options.onWorktreeSetupComplete?.(n);
      } catch (a) {
        this.structuredLogService.warn("composer", "Worktree setup completion callback failed", {
          agentId: n.header.id,
          error: String(a)
        });
      }
      try {
        await o.sourceFinalizer.commitArchive();
      } catch (a) {
        this.structuredLogService.warn("composer", "Failed to archive optimistic worktree source after migration", {
          agentId: n.header.id,
          error: String(a)
        });
      }
    } catch (r) {
      const s = Ra(r);
      if (this.markOptimisticWorktreeSetupFailed(t.stubAgentId, r, !s), i) try {
        await e?.cleanupOnFailure?.();
      } catch (o) {
        this.structuredLogService.warn("composer", "Failed to clean up worktree after setup failure", {
          agentId: t.stubAgentId,
          error: String(o)
        });
      }
      try {
        t.options.onWorktreeSetupFailed?.(t.stubAgentId, r);
      } catch (o) {
        this.structuredLogService.warn("composer", "Worktree setup failure callback failed", {
          agentId: t.stubAgentId,
          error: String(o)
        });
      }
      s || this.structuredLogService.warn("composer", "Failed to finish optimistic local worktree agent creation", {
        agentId: t.stubAgentId,
        error: String(r)
      });
    } finally {
      n?.dispose(), e?.dispose?.();
    }
  }
  carryLateTitleToMigratedAgent(t) {
    t.titleGeneration.then(async () => {
      const n = (await this.composerDataService.getComposerHandleById(t.stubAgentId))?.data.name;
      if (!n || n === t.migratedName) return;
      const i = await this.composerDataService.getComposerHandleById(t.migratedAgentId);
      !i || i.data.name !== t.migratedName || i.setData("name", n);
    }).catch(e => {
      this.structuredLogService.warn("composer", "Failed to carry a late title to the migrated worktree agent", {
        agentId: t.migratedAgentId,
        error: String(e)
      });
    });
  }
  transferPinnedStateForOptimisticWorktreeMigration(t) {
    const {
      sourceAgentId: e,
      migratedAgentId: n
    } = t;
    try {
      const i = Zwe(this.storageService),
        r = jXp({
          ids: i,
          oldAgentId: e,
          newAgentId: n
        });
      if (r === i) return;
      Oki(this.storageService, r);
    } catch (i) {
      this.structuredLogService.warn("composer", "Failed to transfer pinned state for optimistic local worktree agent migration", {
        sourceAgentId: e,
        migratedAgentId: n,
        error: String(i)
      });
    }
  }
  async applyResolvedAgentLocation(t) {
    const {
        agentId: e,
        handle: n,
        materializedLocation: i
      } = t,
      r = this.agentMap.get(e);
    r && (r.agentLocation = i.location, r.agentLocationHistory = i.locationHistory);
    const s = this._agents.value.find(d => d.id === e);
    if (s?.location.set(i.location), s?.locationHistory.set(i.locationHistory), r && s) {
      s.targetEnvironment = Aio(r, this.workspaceMetadataService);
      const d = this.workspaceMetadataService.getMetadata(Edu(s, this.workspaceMetadataService)),
        h = l2n(n.data.trackedGitRepos, d),
        {
          rows: p,
          didReplaceList: f
        } = c2n(s.trackedGitRepos.value, h);
      f && s.trackedGitRepos.set(p);
    }
    n.setData({
      agentLocation: i.location,
      agentLocationHistory: i.locationHistory
    });
    const o = i.branchName?.trim(),
      a = o && o !== "HEAD" ? o : void 0;
    if (i.location.type === "worktree") {
      const {
          worktreePath: d
        } = i.location,
        h = n.data.trackedGitRepos ?? [],
        p = a ? Hae(d, a, Date.now(), h) : h.some(f => f.repoPath === d) ? h : [...h, {
          repoPath: d,
          branches: []
        }];
      p !== h && n.setData("trackedGitRepos", p);
    }
    if (a) {
      const d = n.data.workspaceIdentifier;
      if (d) {
        var l = [];
        try {
          const f = yNe(l, await this.workspaceCollectionService.createWorkspaceReference(d, Oc.Git)).object.instantiationService.invokeFunction(g => g.get(OC));
          this.setAgentBranchAffinity(n, a, f);
        } catch (h) {
          var c = h,
            u = !0;
        } finally {
          aft(l, c, u);
        }
      }
    }
    r && (r.trackedGitRepos = BWn(n.data.trackedGitRepos));
  }
  markOptimisticWorktreeSetupFailed(t, e, n = !0) {
    const i = this._loadedAgents.get(t);
    if (!i || i.isDisposed) return;
    const r = e instanceof Error ? e.message : "Failed to set up worktree.";
    i.composerDataHandle.setData("status", "aborted");
    const s = i.composerDataHandle.data.localWorktreeSetupState,
      o = s?.status === "setting-up" || s?.status === "running-script" ? s.phaseState : void 0;
    if (o) {
      const a = Xjl(o, "failed", {
          failureMessage: r
        }),
        l = i.composerDataHandle.data.agentSetupHistory ?? [];
      i.composerDataHandle.setData("agentSetupHistory", [...l, a]);
    }
    i.composerDataHandle.setData("localWorktreeSetupState", {
      status: "failed",
      message: r
    }), n && this.structuredLogService.warn("composer", "Optimistic worktree setup failed", {
      agentId: t,
      error: String(e)
    });
  }