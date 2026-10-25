async createAgent(t, e, n) {
    if (e.type !== "existing") throw new Error("Only existing environments are supported for local agents");
    await this.ensureLocalWorkspaceTrusted(e.environment, n.trustPolicy);
    const {
      onCreated: i,
      onWorktreeSetupComplete: r,
      modelConfig: s,
      richText: o,
      unifiedMode: a,
      submitEventCtx: l
    } = n;
    if (n.destination?.type === "worktree" && n.destination.target === "new") return this.createOptimisticNewWorktreeAgent(t, e, {
      ...n,
      onCreated: i,
      onWorktreeSetupComplete: r,
      modelConfig: s,
      richText: o,
      unifiedMode: a,
      submitEventCtx: l
    });
    const c = n.composerId ?? xi(),
      u = await this.resolveCreateAgentLocation({
        composerId: c,
        environment: e,
        options: n
      }),
      d = u.environment,
      h = new aa(void 0);
    let p, f;
    try {
      const {
        header: g
      } = this.registerLocalAgent({
        composerId: c,
        workspaceIdentifier: d.environment,
        name: kcs({
          prompt: n.promptPreview,
          richText: n.richText
        }),
        createdFromLocalScheduledTask: n.createdFromLocalScheduledTask,
        location: u.location,
        locationHistory: u.locationHistory,
        deferHeaderPublish: Nny(n)
      });
      p = await this.workspaceCollectionService.createWorkspaceReference(d.environment, Oc.Composer);
      const _ = p.object;
      h.set(p);
      const b = n.context ? SS(n.context) : Ly(),
        {
          composerService: y,
          scmService: S,
          agentService: k
        } = _.instantiationService.invokeFunction(G => ({
          composerService: G.get(ep),
          scmService: G.get(OC),
          agentService: G.get(s5)
        })),
        w = await y.createComposer({
          skipSelect: !0,
          partialState: {
            composerId: c,
            modelConfig: s,
            workspaceIdentifier: d.environment,
            createdFromLocalScheduledTask: n.createdFromLocalScheduledTask,
            agentApprovalModeOverride: n.agentApprovalModeOverride
          }
        });
      if (!w) throw new Error("Failed to create composer");
      if (n.skipInitialSubmit || (k.prewarmAgentHostSession(c), await new Promise(G => Mde(G))), w.weakHandle.setData({
        unifiedMode: a ?? "agent",
        agentLocation: u.location,
        agentLocationHistory: u.locationHistory,
        ...yzt(n),
        ...(n.startedAsNewProject ? {
          startedAsNewProject: !0
        } : {}),
        ...(n.firstProjectOnboarding ? {
          firstProjectOnboarding: !0
        } : {})
      }), n.defaultBranch) {
        const G = d.environment,
          Y = Kl(G) ? S.getRepository(G.uri)?.provider.rootUri?.fsPath : void 0;
        Y && this.seedAgentTrackedGitRepoForRepoPath(w.weakHandle, Y);
      }
      const T = n.defaultBranchesByRepo;
      if (T && T.length > 0) for (const G of T) {
        const Y = G.repoPath?.trim();
        Y && this.seedAgentTrackedGitRepoForRepoPath(w.weakHandle, Y);
      }
      const I = this._ensureAgentSessionId(w.weakHandle, c),
        A = mbe(_.instantiationService, c, {
          savedCapabilityData: w.weakHandle.data.capabilities,
          providedHandle: w.weakHandle
        });
      w.weakHandle.setData("capabilities", A);
      const {
        chatService: P,
        repositoryService: M
      } = _.instantiationService.invokeFunction(G => ({
        chatService: G.get(L0),
        repositoryService: G.get(bie)
      }));
      w.weakHandle.setData("context", yMr(b)), this.syncFromHandle(c, g);
      const N = this._createLocalAgentEnvironmentFromWorkbenchRef(p),
        O = this.createMaterializedWorkspaceFactory(h),
        U = new ydu({
          agentId: c,
          workspaceFactory: O
        }),
        j = _.instantiationService.invokeFunction(G => G.get(XPe)),
        $ = _.instantiationService.invokeFunction(G => G.get(kr)),
        H = YFx(this._evictIdleLoadedAgentsIfNeeded.bind(this), this._onLoadedAgentDisposed.bind(this)),
        W = new bdu(c, g, O, {
          workspaceScmService: S,
          workspaceScmViewService: j,
          workspaceContextService: $,
          localAgentPrService: this.localAgentPrService,
          workspaceRef: this.createAgentWorkspaceRef(p, h)
        }, w.weakHandle, N, U, H.onIdle, H.onDispose);
      this._loadedAgents.set(c, W), this._evictIdleLoadedAgentsIfNeeded(c), W.workspaceFactory.load(Oc.Unknown);
      const z = this._createLoadedAgentReference(W, I);
      f = z, this.publishLocalAgentHeader(g);
      const K = () => this.submitInitialLocalAgentMessage({
        composerId: c,
        message: t,
        richText: o,
        context: b,
        chatService: P,
        agentService: k,
        repositoryService: M,
        submitEventCtx: l,
        initialSubmitMetadata: n.initialSubmitMetadata,
        forceBubbleId: n.forceBubbleId,
        conversationActionOverride: n.conversationActionOverride,
        skipFocusAfterSubmission: n.skipFocusAfterSubmission
      });
      return i?.(z), n.skipInitialSubmit || (uZe(n.startupAbortSignal), await n.beforeInitialSubmit?.(z), uZe(n.startupAbortSignal), await K()), u.dispose?.(), z;
    } catch (g) {
      const _ = this._loadedAgents.get(c);
      throw _ && _.forceDispose(), f?.dispose(), this.unregisterLocalAgent(c, d.environment), !_ && p && p.dispose(), await u.cleanupOnFailure?.(), u.dispose?.(), g;
    }
  }
  async _buildMigrationBranchesByRepo(t) {
    const e = this.workspaceMetadataService.getMetadata(t.workspaceIdentifier),
      n = t.headerTrackedGitRepos ?? [],
      i = o => n.find(a => a.repoPath === o)?.repoUrl.value ?? e?.trackedGitRepos.find(a => a.repoPath === o)?.repoUrl;
    if (e && e.paths.length > 1) {
      const o = [];
      for (const a of e.trackedGitRepos) {
        if (!a.repoPath || !a.repoUrl) continue;
        const l = t.composerTrackedGitRepos?.find(u => u.repoPath === a.repoPath),
          c = n1(l?.branches[0]?.branchName);
        o.push({
          repoPath: a.repoPath,
          repoUrl: a.repoUrl,
          ...(c ? {
            branchName: c
          } : {}),
          ...(await t.gitContextService.getDefaultBranch({
            cwd: a.repoPath,
            withoutOrigin: !0
          }).catch(() => {}).then(u => u ? {
            defaultBranch: u
          } : {}))
        });
      }
      if (o.length > 1) return o;
    }
    const r = [];
    for (const o of t.composerTrackedGitRepos ?? []) {
      const a = n1(o.branches[0]?.branchName);
      !a || !o.repoPath || r.push({
        repoPath: o.repoPath,
        ...(i(o.repoPath) ? {
          repoUrl: i(o.repoPath)
        } : {}),
        branchName: a,
        ...(await t.gitContextService.getDefaultBranch({
          cwd: o.repoPath,
          withoutOrigin: !0
        }).catch(() => {}).then(l => l ? {
          defaultBranch: l
        } : {}))
      });
    }
    if (r.length > 0 || !t.primaryBranchName) return r;
    const s = e?.trackedGitRepos[0]?.repoPath ?? (Kl(t.workspaceIdentifier) ? t.workspaceIdentifier.uri.fsPath : void 0);
    return s ? [{
      repoPath: s,
      ...(i(s) ? {
        repoUrl: i(s)
      } : {}),
      branchName: t.primaryBranchName,
      ...(await t.gitContextService.getDefaultBranch({
        cwd: s,
        withoutOrigin: !0
      }).catch(() => {}).then(o => o ? {
        defaultBranch: o
      } : {}))
    }] : [];
  }
  async beginMigration(t, e) {
    var n = [];
    try {
      const s = this.agentMap.get(t);
      if (!s) throw new Error(`Agent not found: ${t}`);
      const o = this.createOptimisticArchiveTransaction(t);
      let a = !1;
      const l = () => {
          const ue = this._loadedAgents.get(t);
          if (ue && !ue.isDisposed) try {
            tqc({
              agentId: t,
              cancelPrBurst: pe => this.localAgentPrService.cancelPrBurst(pe),
              abortChat: () => ue.messageController.abortChat("migration")
            });
          } catch (pe) {
            this.structuredLogService.warn("composer", "Failed to abort local source agent during migration completion", {
              agentId: t,
              error: String(pe)
            });
          }
        },
        c = this._agents.value.find(ue => ue.id === t),
        u = this._loadedAgents.get(t),
        h = yNe(n, await this.workspaceCollectionService.createWorkspaceReference(s.workspaceIdentifier, Oc.Git | Oc.Composer)).object,
        {
          checkoutProviderService: p,
          composerDataService: f,
          gitContextService: g
        } = h.instantiationService.invokeFunction(ue => ({
          checkoutProviderService: ue.get(qze),
          composerDataService: ue.get(no),
          gitContextService: ue.get(ob)
        })),
        _ = u?.composerDataHandle ?? (await f.getComposerHandleById(t));
      if (!_) throw new Error(`Cannot create migration handle for local agent ${t}: no composer handle available`);
      const b = Zgl(_.data),
        y = await this._buildMigrationBranchesByRepo({
          workspaceIdentifier: s.workspaceIdentifier,
          composerTrackedGitRepos: _.data.trackedGitRepos,
          headerTrackedGitRepos: c?.trackedGitRepos.value,
          primaryBranchName: b,
          gitContextService: g
        });
      if (e?.destination) {
        const ue = BMb(y, SKc(e.destination, this.workspaceMetadataService.getMetadata(e.destination)));
        if (ue.kind === "different_repositories") throw new FMb(ue);
      }
      const S = (ue, pe) => {
          const me = ue instanceof Ts ? vL(ue) : void 0,
            fe = me?.details?.detail ?? (ue instanceof Error ? ue.message : void 0),
            be = [ue instanceof Ts ? ue.rawMessage ?? ue.message : ue instanceof Error ? ue.message : "Agent migration failed", ue instanceof Error ? ue.stack : void 0].filter(Boolean).join(`
`);
          _.setData("submitErrorDetails", {
            requestId: pe,
            error: me,
            message: fe,
            stackTrace: be,
            connectCode: ue instanceof Ts ? ue.code : void 0,
            isRetryable: !1
          }), _.setData("status", "completed"), _.setData("generatingBubbleIds", []), _.setData("chatGenerationUUID", void 0);
        },
        k = {
          applyOptimisticArchive: () => {
            o.apply();
          },
          commitArchive: async () => {
            a || (a = !0, l(), await o.commit());
          },
          rollbackOptimisticArchive: (ue, pe) => {
            o.rollback(), ue !== void 0 && S(ue, pe);
          }
        },
        w = u !== void 0 && !u.isDisposed && (_.data.status === "generating" || _.data.chatGenerationUUID !== void 0);
      if (w) {
        l();
        const ue = h.instantiationService.invokeFunction(pe => pe.get(L0));
        await Xd(ue.abortChatAndWaitForFinish(_), 15e3);
      }
      let T;
      if (w) {
        const ue = _.data.fullConversationHeadersOnly ?? [];
        for (let pe = ue.length - 1; pe >= 0; pe--) {
          const me = ue[pe];
          if (me?.type !== qr.HUMAN) continue;
          const fe = _.data.conversationMap[me.bubbleId];
          fe !== void 0 && fe.text.trim().length > 0 && (T = {
            messageId: fe.bubbleId,
            text: fe.text,
            richText: fe.richText,
            context: fe.context ? SS(fe.context) : void 0
          });
          break;
        }
      }
      const I = _.data,
        A = {
          conversationMap: {
            ...(I.conversationMap ?? {})
          },
          fullConversationHeadersOnly: [...(I.fullConversationHeadersOnly ?? [])],
          todos: [...(I.todos ?? [])],
          queueItems: [...(I.queueItems ?? [])],
          status: I.status,
          name: I.name
        },
        P = L7f({
          branchName: b,
          branchesByRepo: y
        }),
        M = Mms({
          branchName: b,
          branchesByRepo: y
        }),
        N = y[0]?.repoPath,
        O = wp0(u?.pullRequestStates?.value ?? [], {
          primaryBranchName: M,
          primaryRepoPath: N
        }),
        U = await g.getDefaultBranch({
          withoutOrigin: !0
        }).catch(() => {}),
        j = D2s(Lh(this.storageService, "agentBranchPrefix")),
        $ = Q2i(y),
        H = M ? {
          repoPath: N,
          branchName: M
        } : void 0,
        W = H || $.length > 0 ? async ue => {
          try {
            const pe = HFx({
              mode: ue?.snapshot ? "snapshot" : "committed",
              isMultiRepo: MYt(y),
              snapshotTarget: H,
              additionalBranches: $
            });
            return await WFx({
              checkoutProvider: p,
              plan: pe,
              branchPrefix: j,
              sourceAgentId: t,
              observer: jny(this.metricsService)
            });
          } catch (pe) {
            throw this.structuredLogService.warn("composer", "Failed to push migration source branch", {
              branchName: M,
              sourceAgentId: t,
              snapshot: ue?.snapshot ?? !1,
              error: String(pe)
            }), pe;
          }
        } : void 0,
        z = this._ensureAgentSessionId(_, t);
      let K = _.data.modelConfig;
      const G = h.instantiationService.createInstance(Kbe, void 0),
        Y = I.conversationState;
      if (!Y) throw new Error(`Cannot create migration handle for local agent ${t}: no conversation state available`);
      const Q = I.fullConversationHeadersOnly ?? [],
        X = KMe(Y) ? void 0 : Q.filter(ue => ue.type === qr.HUMAN).at(-1)?.bubbleId,
        ee = dRg({
          conversationHeaders: Q,
          conversationMap: X === void 0 ? {} : Object.fromEntries(await f.peekBubblesByIds(_, [X])),
          topLevelConversationState: Y
        }).conversationState,
        te = mg.fromBinary(ee.toBinary()),
        ie = I.unifiedMode ?? MKt(te.mode);
      let re;
      const se = s.agentLocation?.type === "worktree" ? s.agentLocation.worktreePath : void 0,
        oe = Kl(s.workspaceIdentifier) && bPe(s.workspaceIdentifier.uri) ? s.workspaceIdentifier.uri.fsPath : void 0,
        le = se ?? oe;
      if (le && b) {
        const ue = I.gitWorktree,
          pe = this.worktreeManagerService.getWorktreeMetadataSnapshot().find(ge => ge.path === le),
          me = ue?.commitHash ?? pe?.commitHash,
          fe = (s.agentLocation?.type === "worktree" ? s.agentLocation.sourceRepoRootPath : void 0) ?? pe?.sourceRepoRootPath;
        let be;
        if (e?.skipWorktreeChangeCapture !== !0) try {
          if (await p.hasDirtyWorkingTree()) {
            const _e = h.instantiationService.invokeFunction(Te => Te.get(ob)),
              Ee = le;
            await _e.executeGitCommand(Ee, ["add", "-A"], {
              caller: "beginMigration.stash"
            }), be = (await _e.executeGitCommand(Ee, ["stash", "create"], {
              caller: "beginMigration.stash"
            }))?.trim() || void 0;
          }
        } catch {}
        re = {
          worktreePath: le,
          commitHash: me ?? "HEAD",
          sourceRepoRootPath: fe,
          stashSha: be
        };
      }
      const ce = this._createLazyMigrationBlobStore({
        composerId: t,
        conversationState: te,
        stateDataPromise: G.getConversationStateForCloudTransfer(t, te)
      });
      let ae;
      if (!e?.planBuild) try {
        const pe = await h.instantiationService.invokeFunction(me => me.get(z4)).getLatestPlanEntryForComposer(t);
        if (pe) {
          let me;
          if (u && !u.isDisposed) try {
            me = await u.planHandler.getPlanContent(pe.id);
          } catch {
            me = void 0;
          }
          if ((!me || me.length === 0) && pe.uri) {
            try {
              me = h.instantiationService.invokeFunction(be => be.get(lv)).files.get(pe.uri)?.textEditorModel?.getValue();
            } catch {
              me = void 0;
            }
            (!me || me.length === 0) && (me = (await this.fileService.readFile(pe.uri)).value.toString());
          }
          me !== void 0 && (ae = {
            planId: pe.id,
            content: me
          });
        }
      } catch (ue) {
        this.structuredLogService.warn("composer", "Failed to snapshot local plan for cloud move", {
          sourceAgentId: t,
          error: String(ue)
        });
      }
      let de;
      if (e?.planBuild) {
        const ue = h.instantiationService.invokeFunction(ge => ge.get(z4)),
          pe = await ue.getRegistryEntryById(e.planBuild.planId);
        if (!pe) throw new Error(`Plan not found: ${e.planBuild.planId}`);
        const me = await ue.prepareCloudPlanBuildTransfer(_, pe.uri, "manual");
        if (!me) throw new Error(`Failed to prepare cloud plan build transfer: ${t}`);
        const fe = me.conversationAction.action.case === "executePlanAction" ? me.conversationAction.action.value : void 0,
          be = fe?.planId && fe.planFileContent ? {
            planId: fe.planId,
            content: fe.planFileContent,
            title: me.planTitle
          } : void 0;
        K = me.modelConfig, de = {
          conversationAction: me.conversationAction,
          planContent: be,
          modelConfig: me.modelConfig
        };
      }
      return {
        conversationState: te,
        blobStore: ce,
        sourceAgentId: t,
        stableId: z,
        sourceBackgroundAgent: I.createdFromBackgroundAgent?.bcId ? {
          bcId: I.createdFromBackgroundAgent.bcId
        } : void 0,
        name: I.name ?? c?.name.value,
        ...P,
        ...(O ? {
          sourceBranchPr: O
        } : {}),
        defaultBranch: U,
        status: I.status,
        unifiedMode: ie,
        ...yzt(I),
        ...(I.startedAsNewProject ? {
          startedAsNewProject: !0
        } : {}),
        prehydratedComposerData: A,
        queueItems: Jms(A.queueItems),
        ...(w ? {
          wasActiveTurn: !0
        } : {}),
        interruptedLastUserMessage: T,
        sourceWorkspaceIdentifier: s.workspaceIdentifier,
        modelConfig: K,
        planSnapshot: ae,
        planBuild: de,
        pushToRemote: W,
        worktreeMigrationData: re,
        sourceFinalizer: k
      };
    } catch (s) {
      var i = s,
        r = !0;
    } finally {
      aft(n, i, r);
    }
  }
  async _materializeFreshWorktreeForMigration(t) {
    const {
        migration: e,
        environment: n,
        composerId: i,
        options: r
      } = t,
      s = c => {
        this.structuredLogService.info("composer", `[AgentMigration] ${c}`, {
          composerId: i
        });
      };
    if (MYt(e.branchesByRepo)) throw new Error("Cannot create a worktree for a multi-repository migration");
    const o = n.environment,
      a = Kl(o) && o.uri.scheme === Mt.file ? o.uri.fsPath : void 0;
    if (!a) throw new Error("Fresh-worktree migration requires a local single-folder mainline checkout");
    r?.onMigrationStageStarted?.({
      stage: "local_worktree_materialize"
    });
    let l;
    try {
      r?.progress?.report({
        message: "Creating worktree..."
      }), s("Materializing fresh worktree for migration");
      const c = Mms(e);
      let u;
      if (c) if (await this.worktreeManagerService.localBranchExists(a, c)) {
        try {
          await this.worktreeManagerService.fetchRemoteBranchToLocal({
            repoPath: a,
            branchName: c
          });
        } catch {
          s("Fast-forward of existing local branch failed; continuing with local state");
        }
        u = c;
      } else u = await Cny(this.worktreeManagerService, {
        repoPath: a,
        branchName: c,
        commitSha: e.commitSha,
        defaultBranch: e.defaultBranch,
        prMerged: e.prMerged
      });
      let d = !1;
      if (u) try {
        l = await this.worktreeManagerService.createWorktree({
          composerId: i,
          checkoutBranch: u,
          worktreeFilePath: a,
          excludeDirtyFiles: !0
        });
      } catch (g) {
        const _ = Oxi(g, u),
          b = $de(e.commitSha) ?? (await this.worktreeManagerService.getRemoteTrackingBranchSha({
            repoPath: a,
            branchName: u
          }).catch(() => {}));
        if (!_ || !b) throw g;
        s("Migration branch checked out elsewhere \u2014 creating worktree detached at the agent commit");
        try {
          l = await this.worktreeManagerService.createWorktree({
            composerId: i,
            baseBranch: b,
            worktreeFilePath: a,
            excludeDirtyFiles: !0
          });
        } catch {
          throw _;
        }
        d = !0;
      } else l = await this.worktreeManagerService.createWorktree({
        composerId: i,
        baseBranch: n1(e.defaultBranch) ?? "HEAD",
        worktreeFilePath: a,
        excludeDirtyFiles: !0
      });
      if (!l) throw new Error("Failed to create worktree for migrated agent");
      const h = l,
        p = await this.workspacesService.getSingleFolderWorkspaceIdentifier(h.uri);
      if (!p) throw new Error(`Failed to resolve workspace identifier for worktree at ${h.path}`);
      this.persistWorktreeWorkspaceMetadata({
        sourceWorkspaceIdentifier: o,
        worktreeIdentifier: p
      });
      const f = await this.resolveLocalTrustUris(p);
      return f.length > 0 && (await this.workspaceTrustManagementService.setUrisTrust(f, !0)), s("Fresh worktree materialized"), r?.onMigrationStageCompleted?.({
        stage: "local_worktree_materialize"
      }), {
        environment: {
          type: "existing",
          environment: p
        },
        mainlineWorkspaceIdentifier: o,
        mainlineRepoPath: a,
        worktreePath: h.path,
        landedDetachedAtAgentCommit: d,
        cleanupOnFailure: () => this._deleteFreshMigrationWorktreeBestEffort({
          worktreePath: h.path,
          composerId: i
        })
      };
    } catch (c) {
      throw r?.onMigrationStageFailed?.({
        stage: "local_worktree_materialize",
        error: c
      }), l && (await this._deleteFreshMigrationWorktreeBestEffort({
        worktreePath: l.path,
        composerId: i
      })), c;
    }
  }
  async _deleteFreshMigrationWorktreeBestEffort(t) {
    await this.worktreeManagerService.deleteCursorManagedWorktree(t.worktreePath).catch(e => {
      this.structuredLogService.warn("composer", "[AgentMigration] Failed to clean up fresh migration worktree after failure", {
        composerId: t.composerId,
        error: e instanceof Error ? e.message : String(e)
      });
    });
  }
  async _runFreshWorktreeSetupScriptBestEffort(t) {
    const {
      workspace: e,
      composerId: n,
      worktreePath: i,
      mainlineRepoPath: r,
      mainlineWorkspaceId: s,
      options: o
    } = t;
    o?.onMigrationStageStarted?.({
      stage: "local_worktree_setup_script"
    });
    try {
      const {
          shellExecService: a,
          composerFileService: l,
          remoteAgentService: c,
          logService: u
        } = e.instantiationService.invokeFunction(h => ({
          shellExecService: h.get(k3t),
          composerFileService: h.get(xG),
          remoteAgentService: h.get(Fh),
          logService: h.get(Ni)
        })),
        d = await Rny({
          composerId: n,
          worktreePath: i,
          rootWorkspacePath: r,
          workspaceId: s,
          shellExecService: a,
          composerFileService: l,
          remoteAgentService: c,
          logService: u
        });
      if (d.scriptFailed) {
        this.structuredLogService.warn("composer", "[AgentMigration] Fresh worktree setup script failed (continuing with migration)", {
          composerId: n,
          error: d.scriptError,
          hadScript: d.hadScript
        }), o?.onMigrationStageFailed?.({
          stage: "local_worktree_setup_script",
          error: new Error(d.scriptError ?? "Worktree setup script failed")
        });
        return;
      }
      o?.onMigrationStageCompleted?.({
        stage: "local_worktree_setup_script"
      });
    } catch (a) {
      this.structuredLogService.warn("composer", "[AgentMigration] Fresh worktree setup run failed (continuing with migration)", {
        composerId: n,
        error: a instanceof Error ? a.message : String(a)
      }), o?.onMigrationStageFailed?.({
        stage: "local_worktree_setup_script",
        error: a
      });
    }
  }