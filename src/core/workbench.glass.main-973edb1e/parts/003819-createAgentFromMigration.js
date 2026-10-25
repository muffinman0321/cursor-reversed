async createAgentFromMigration(t, e, n) {
    if (e.type !== "existing") throw new Error("Only existing environments are supported for local agent migration");
    if (n?.startupAbortSignal && n.deferComplete !== !0) throw new Error("Cancelable agent migration requires deferred source finalization");
    uZe(n?.startupAbortSignal), await this.ensureLocalWorkspaceTrusted(e.environment), uZe(n?.startupAbortSignal);
    const i = xi(),
      r = e.glassWorktreePicker?.mode === "fresh" ? await this._materializeFreshWorktreeForMigration({
        migration: t,
        environment: e,
        composerId: i,
        options: n
      }) : void 0,
      s = r?.environment ?? e,
      o = t.name ?? "Migrated Agent";
    let a;
    try {
      uZe(n?.startupAbortSignal);
      const _ = {
        type: "local",
        environment: s.environment,
        status: "active"
      };
      a = (await this.resolveMigrationTargetWorktreeAgentLocation(s)) ?? {
        environment: s,
        location: _,
        locationHistory: [Cer({
          type: "local"
        }, _, "moved")]
      };
    } catch (_) {
      throw await r?.cleanupOnFailure(), _;
    }
    const l = Date.now(),
      c = s.environment,
      u = a.location,
      d = a.locationHistory,
      h = {
        composerId: i,
        workspaceIdentifier: c,
        name: o,
        createdFromLocalScheduledTask: n?.createdFromLocalScheduledTask,
        createdAt: l,
        lastUpdatedAt: l,
        agentLocation: u,
        agentLocationHistory: d
      };
    this._pendingMigratedAgentIds.add(i), n?.progress?.report({
      message: "Opening destination workspace..."
    });
    const p = new aa(void 0);
    let f, g;
    try {
      f = await this.workspaceCollectionService.createWorkspaceReference(c, Oc.Composer);
      const _ = f.object;
      p.set(f);
      const {
          composerService: b,
          composerDataService: y,
          selectedContextService: S,
          storageService: k,
          modelConfigService: w,
          checkoutProviderService: T,
          composerPlanService: I,
          scmService: A,
          worktreeManagerService: P,
          notificationService: M
        } = _.instantiationService.invokeFunction(ce => ({
          composerService: ce.get(ep),
          composerDataService: ce.get(no),
          selectedContextService: ce.get(TG),
          storageService: ce.get(yi),
          modelConfigService: ce.get(Om),
          checkoutProviderService: ce.get(qze),
          composerPlanService: ce.get(z4),
          scmService: ce.get(OC),
          worktreeManagerService: ce.get(JB),
          notificationService: ce.get($r)
        })),
        N = n?.submitOptions?.modelConfig ?? n?.modelConfig ?? t.modelConfig,
        O = N ? w.fixupModelConfigForCurrentFlag(N) : void 0,
        U = n?.targetLabel?.trim() || RF(s.environment);
      n?.progress?.report({
        message: `Migrating agent to ${U}...`
      });
      const j = t.sourceBackgroundAgent !== void 0 ? {
          bcId: t.sourceBackgroundAgent.bcId,
          shouldStreamMessages: !1
        } : void 0,
        $ = {
          composerId: i,
          workspaceIdentifier: c,
          createdFromLocalScheduledTask: n?.createdFromLocalScheduledTask,
          ...(O ? {
            modelConfig: O
          } : {}),
          ...(j ? {
            createdFromBackgroundAgent: j
          } : {})
        },
        H = await b.createComposer({
          skipSelect: !0,
          partialState: $
        });
      if (!H) throw new Error("Failed to create composer for migrated agent");
      H.weakHandle.setData({
        agentLocation: u,
        agentLocationHistory: d,
        ...yzt(t),
        ...(t.startedAsNewProject ? {
          startedAsNewProject: !0
        } : {})
      }), u.type === "worktree" && this.seedAgentTrackedGitRepoForRepoPath(H.weakHandle, u.worktreePath), H.weakHandle.setData("unifiedMode", t.unifiedMode ?? MKt(t.conversationState.mode));
      let W = Mms(t);
      const z = ce => {
          this.structuredLogService.info("composer", `[AgentMigration] ${ce}`, {
            composerId: i
          });
        },
        K = jny(this.metricsService),
        G = this._resolveMultiRepoMigrationRepoTargets(c, t.branchesByRepo, t.sourceAgentId),
        Y = this._resolveMigrationBranchImportTargets(c, t.branchesByRepo, t.sourceAgentId),
        Q = hFx(G),
        X = pFx({
          branchImportTargets: Y,
          checkoutTargets: Q,
          checkoutBranchName: W
        }),
        ee = t.worktreeMigrationData !== void 0 && Kl(c) ? c.uri.fsPath : void 0,
        te = u.type === "worktree" ? u.worktreePath : Kl(c) ? c.uri.fsPath : void 0;
      let ie = !1,
        re;
      const se = (ce, ae) => ({
          ...ce,
          onDidSendRequest: () => (ie = !0, ae?.(), ce?.onDidSendRequest?.())
        }),
        oe = SFx({
          branchName: W,
          commitSha: t.commitSha,
          prMerged: t.prMerged,
          defaultBranch: t.defaultBranch,
          worktreeMigrationData: t.worktreeMigrationData,
          mainlineRepoPath: ee,
          destinationRepoPath: te,
          destinationIsWorktree: u.type === "worktree",
          isMultiRepoDestination: G.length > 0,
          checkoutTargets: Q,
          freshWorktreeLandedDetachedAtAgentCommit: r?.landedDetachedAtAgentCommit === !0,
          skipMigrationRemoteRefresh: n?.skipMigrationRemoteRefresh,
          targetConflictResolution: n?.targetConflictResolution,
          ignoreWorktreeDetachFailure: n?.ignoreWorktreeDetachFailure
        });
      let le;
      try {
        le = await DFx({
          plan: oe,
          workspaceScopedWorktreeManager: P,
          repositoryWorktreeManager: this.worktreeManagerService,
          checkoutProvider: T,
          warn: (Ee, ye) => this.structuredLogService.warn("composer", Ee, ye),
          composerId: i,
          stableId: t.stableId ?? i,
          resolveConflict: Ee => this._resolveMigrationCheckoutConflict({
            workspace: _,
            branchName: Ee
          }),
          isReconcileEnabled: () => this.experimentService.checkFeatureGate(fFx, {
            disableExposureLog: !0
          }),
          logMigrationStep: z,
          observer: K,
          reportProgress: Ee => {
            n?.progress?.report({
              message: Ee
            });
          },
          onNoConflictDetected: () => {
            n?.progress?.report({
              message: "No checkout conflicts detected. Switching branch..."
            });
          },
          onMigrationStageStarted: n?.onMigrationStageStarted,
          onMigrationStageCompleted: n?.onMigrationStageCompleted,
          onMigrationStageFailed: n?.onMigrationStageFailed
        }), W = le.finalBranchName;
        for (const Ee of le.notices) switch (Ee.kind) {
          case "freshWorktreeAlreadyDetached":
            M.info(`Branch "${Ee.branchName}" is checked out in another workspace, so the new worktree was opened at the agent's commit. Your other checkout is untouched.`);
            break;
          case "mergedPrBaseLanded":
            M.info(`Branch "${Ee.mergedAgentBranch}" was already merged. Checked out "${Ee.baseBranch}", which contains this agent's work.`);
            break;
          case "divergedLandingOffBranch":
            M.info(`Your local "${Ee.branchName}" has commits the agent's version doesn't include, so the agent's version of the branch was opened instead. Your local branch is untouched \u2014 merge or switch back when ready.`);
            break;
          default:
            throw Ee;
        }
        const ce = X.length > 0 ? (async () => {
            z("Importing migration PR branches");
            const Ee = await mFx({
              targets: X,
              fetcher: this.worktreeManagerService,
              observer: K
            });
            for (const Te of Ee.failureCategories) this.structuredLogService.debug("composer", "[AgentMigration] Skipping secondary PR branch import after failure", {
              composerId: i,
              failureCategory: Te
            });
            let ye = H.weakHandle.data.trackedGitRepos;
            for (const Te of Ee.importedBranches) ye = Hae(Te.repoPath, Te.branchName, Date.now(), ye);
            H.weakHandle.setData("trackedGitRepos", ye), z("Migration PR branch import complete");
          })() : Promise.resolve(),
          ae = r ? this._runFreshWorktreeSetupScriptBestEffort({
            workspace: _,
            composerId: i,
            worktreePath: r.worktreePath,
            mainlineRepoPath: r.mainlineRepoPath,
            mainlineWorkspaceId: r.mainlineWorkspaceIdentifier.id,
            options: n
          }) : Promise.resolve();
        z("Starting conversation restoration");
        const de = t.artifactsStore ? this._persistMigrationArtifacts({
            composerId: i,
            artifactsStore: t.artifactsStore,
            storageService: k,
            composerPlanService: I
          }).catch(() => {}) : Promise.resolve(),
          ue = (async () => {
            n?.progress?.report({
              message: "Restoring conversation history..."
            }), await this._persistMigrationBlobs({
              composerId: i,
              conversationState: t.conversationState,
              sourceBlobStore: t.blobStore,
              storageService: k
            });
            let Ee, ye, Te;
            if (t.prehydratedComposerData) Ee = {
              ...t.prehydratedComposerData.conversationMap
            }, ye = [...t.prehydratedComposerData.fullConversationHeadersOnly], Te = [...t.prehydratedComposerData.todos];else {
              const De = await Hpe({
                conversationState: t.conversationState,
                blobStore: t.blobStore,
                instantiationService: _.instantiationService,
                selectedContextService: S,
                structuredLogService: this.structuredLogService,
                enableLazyStepLoading: !0,
                onlyLastStepForCompletedTurns: !1,
                lastTurnPending: !0,
                skipLeadingTurns: utt(H.weakHandle.data.subagentInfo?.sideChatSeedTurnCount, t.conversationState.turns.length)
              });
              Ee = De.conversationMap, ye = De.conversationHeaders, Te = De.todos;
            }
            H.weakHandle.setData("conversationState", t.conversationState), H.weakHandle.setData(Jus(t.conversationState.tokenDetails, H.weakHandle.data.modelConfig.modelName !== "default")), H.weakHandle.setData("conversationMap", Ee), H.weakHandle.setData("fullConversationHeadersOnly", ye), H.weakHandle.setData("todos", Te), H.weakHandle.setData("queueItems", Jms(t.queueItems ?? t.prehydratedComposerData?.queueItems ?? []));
            const Ce = t.prehydratedComposerData?.status ?? t.status ?? "completed";
            H.weakHandle.setData("status", Ce === "generating" ? "aborted" : Ce), H.weakHandle.setData("name", t.prehydratedComposerData?.name ?? t.name ?? "Migrated Agent"), H.weakHandle.setData("agentSessionId", t.stableId ?? i);
          })();
        if (z("Awaiting conversation + artifact promises"), await Promise.all([ue, de, ae, ce]), z("Conversation restoration complete"), z("Setting branch affinity"), le.landedBranchesByRepo.length > 0) {
          let Ee = H.weakHandle.data.trackedGitRepos;
          for (const ye of le.landedBranchesByRepo) Ee = Hae(ye.repoPath, ye.branchName, Date.now(), Ee);
          H.weakHandle.setData("trackedGitRepos", Ee);
        } else if (G.length === 0 && W && le.migrationBranchPlaced) if (ee) {
          const Ee = Hae(ee, W, Date.now(), H.weakHandle.data.trackedGitRepos);
          H.weakHandle.setData("trackedGitRepos", Ee);
        } else this.setAgentBranchAffinity(H.weakHandle, W, A);
        n?.progress?.report({
          message: "Saving migrated agent..."
        }), await y.saveComposers();
        try {
          await k.flush();
        } catch (Ee) {
          this.structuredLogService.warn("composer", "[AgentMigration] storage flush failed after saveComposers; continuing migration", {
            composerId: i,
            error: Ee instanceof Error ? Ee.message : String(Ee)
          });
        }
        z("Finalizing \u2014 registering agent and completing migration"), n?.progress?.report({
          message: "Finalizing migration..."
        }), h.trackedGitRepos = BWn(H.weakHandle.data.trackedGitRepos);
        let pe;
        n?.deferPublication === !0 ? (pe = this._prepareMigratedAgentForDeferredPublication(h), n.onDeferredPublicationReady?.(() => {
          this._publishDeferredMigratedAgent(h, pe);
        })) : pe = this._registerMigratedAgent(h), n?.deferComplete || (await t.sourceFinalizer.commitArchive()), g = this._createAndRegisterLoadedAgentFromHandle({
          agentId: i,
          header: pe,
          workbenchRef: f,
          workbenchReactive: p,
          handle: H.weakHandle
        });
        const me = g;
        re = me;
        const fe = _.instantiationService.invokeFunction(Ee => Ee.get(L0));
        uZe(n?.startupAbortSignal), await n?.beforeInitialSubmit?.(me), uZe(n?.startupAbortSignal);
        let be = !1,
          ge = !1,
          _e = !1;
        if (le.reconcileFailures.length > 0) {
          const Ee = bFx(le.reconcileFailures),
            ye = n?.message !== void 0 && !n.resumeLastMessage ? {
              id: xi(),
              query: n.message,
              richText: n.submitOptions?.richText,
              contextOverride: n.submitOptions?.context ? SS(n.submitOptions.context) : void 0,
              modelOverride: n.submitOptions?.modelConfig?.modelName,
              maxModeOverride: n.submitOptions?.modelConfig?.maxMode,
              skipFocusAfterSubmission: n.submitOptions?.skipFocusAfterSubmission
            } : void 0;
          ye && H.weakHandle.setData("queueItems", [ye, ...(H.weakHandle.data.queueItems ?? [])]), n?.onMigrationStageStarted?.({
            stage: "local_agentic_reconcile"
          });
          try {
            uZe(n?.startupAbortSignal);
            const Te = n?.submitOptions?.skipFocusAfterSubmission ? {
                ...Ee.submitOptions,
                skipFocusAfterSubmission: !0
              } : Ee.submitOptions,
              Ce = new df(),
              De = me.submitMessage(Ee.message, se(Te, () => {
                Ce.complete();
              })).then(() => ({
                kind: "completed"
              }), Me => ({
                kind: "failed",
                error: Me
              })),
              Re = await Promise.race([De, Ce.p.then(() => ({
                kind: "dispatched"
              }))]);
            if (Re.kind === "failed") throw Re.error;
            Re.kind === "dispatched" && De.then(Me => {
              Me.kind === "failed" && !Ra(Me.error) && this.structuredLogService.warn("composer", "[AgentMigration] Agentic git reconcile kickoff failed after migration handoff", {
                composerId: i
              });
            }), n?.onMigrationStageCompleted?.({
              stage: "local_agentic_reconcile"
            }), z("Agentic git reconcile kickoff submitted"), ge = !0, _e = !0, be = ye !== void 0;
          } catch (Te) {
            if (Ra(Te)) throw Te;
            n?.onMigrationStageFailed?.({
              stage: "local_agentic_reconcile",
              error: Te
            }), z("Agentic git reconcile kickoff failed to submit"), ye && H.weakHandle.setData("queueItems", (H.weakHandle.data.queueItems ?? []).filter(Ce => Ce.id !== ye.id));
          }
        }
        if (n?.resumeLastMessage) {
          uZe(n.startupAbortSignal);
          const Ee = n.message;
          Ee !== void 0 && H.weakHandle.setData("queueItems", [...(H.weakHandle.data.queueItems ?? []), {
            id: xi(),
            query: Ee,
            richText: n.submitOptions?.richText,
            contextOverride: n.submitOptions?.context ? SS(n.submitOptions.context) : void 0,
            modelOverride: n.submitOptions?.modelConfig?.modelName,
            maxModeOverride: n.submitOptions?.modelConfig?.maxMode,
            skipFocusAfterSubmission: n.submitOptions?.skipFocusAfterSubmission
          }]), _e || fe.resumeChat(H.weakHandle, r4x(se(Ee !== void 0 ? void 0 : n.submitOptions))), ge = !0;
        } else if (n?.message !== void 0 && !be) {
          uZe(n.startupAbortSignal);
          const Ee = new df(),
            ye = me.submitMessage(n.message, se(n.submitOptions, () => {
              Ee.complete();
            })).then(() => ({
              kind: "completed"
            }), Ce => ({
              kind: "failed",
              error: Ce
            })),
            Te = await Promise.race([ye, Ee.p.then(() => ({
              kind: "dispatched"
            }))]);
          if (Te.kind === "failed") throw Te.error;
          ge = !0, Te.kind === "dispatched" && ye.then(Ce => {
            Ce.kind === "failed" && !Ra(Ce.error) && this.structuredLogService.warn("composer", "[AgentMigration] Initial submission failed after migration handoff", {
              composerId: i
            });
          });
        }
        return !ge && (H.weakHandle.data.queueItems?.length ?? 0) > 0 && (z("Dispatching transferred queue (migration started no turn)"), H.weakHandle.data.capabilities?.find(ye => ye.type === lo.QUEUING)?.tryDispatchNextQueueItem()), z("Migration complete"), me;
      } catch (ce) {
        if (ie && re !== void 0) return Ra(ce) ? z("Initial submission was canceled after dispatch \u2014 preserving migrated agent") : (z("Initial submission failed after dispatch \u2014 preserving migrated agent"), this.structuredLogService.warn("composer", "[AgentMigration] Initial submission failed after migration handoff", {
          composerId: i
        })), re;
        throw z("Migration failed \u2014 restoring state"), await le?.rollback(), ce;
      }
    } catch (_) {
      const b = this._loadedAgents.get(i);
      b && b.forceDispose(), g?.dispose(), this.agentMap.delete(i), this._agents.set(this._agents.value.filter(k => k.id !== i));
      const y = s.environment.id,
        S = this.headersByWorkspaceId.get(y);
      if (S) {
        const k = S.filter(w => w.id !== i);
        k.length > 0 ? this.headersByWorkspaceId.set(y, k) : this.headersByWorkspaceId.delete(y);
      }
      throw b || f?.dispose(), await r?.cleanupOnFailure(), _;
    } finally {
      this._pendingMigratedAgentIds.delete(i);
    }
  }
  async _resolveMigrationCheckoutConflict(t) {
    const e = t.workspace.instantiationService.invokeFunction(o => o.get(Pl)),
      n = [{
        label: "Stash Changes",
        description: "Save changes to a stash and restore them later",
        id: "stash"
      }, {
        label: "Commit Changes",
        description: "Create a checkpoint commit with your current changes",
        id: "commit"
      }, {
        label: "Discard Changes",
        description: "Permanently discard your current changes before switching branches",
        id: "discard"
      }, {
        label: "Cancel",
        description: "Cancel the checkout operation",
        id: xHe
      }],
      i = `Local changes detected before checking out ${t.branchName}.`,
      r = {
        description: i,
        placeHolder: i,
        ignoreFocusLost: !0
      };
    return (await e.pick(n, r))?.id ?? xHe;
  }
  _resolveMultiRepoMigrationRepoTargets(t, e, n) {
    if (!MYt(e)) return [];
    if (!(n === void 0 || wc(n))) {
      const a = BMb(e, SKc(t, this.workspaceMetadataService.getMetadata(t)));
      if (a.kind === "different_repositories") throw new Error(OMb);
      return a.kind === "projected" ? [...a.targets] : [];
    }
    if (!Eh(t)) throw new Error("Cannot pull a multi-repo cloud agent into a single-folder workspace");
    const r = this.workspaceMetadataService.getMetadata(t);
    if (!r || r.paths.length <= 1) throw new Error("Cannot pull a multi-repo cloud agent without a multi-root local workspace");
    const s = new Map();
    for (const a of r.trackedGitRepos) {
      const l = a.repoUrl ? cg(a.repoUrl) : "";
      !l || s.has(l) || s.set(l, {
        repoPath: a.repoPath,
        repoUrl: a.repoUrl
      });
    }
    const o = dkl(e);
    if (o.length !== s.size || o.some(a => !s.has(a))) throw new Error("Cannot pull a multi-repo cloud agent into a workspace with different repositories");
    return (e ?? []).flatMap(a => {
      const l = cg(a.repoUrl ?? "");
      if (!l) return [];
      const c = s.get(l);
      if (!c) throw new Error("Cannot pull a multi-repo cloud agent: missing local repository");
      return [{
        ...a,
        repoPath: c.repoPath,
        repoUrl: c.repoUrl
      }];
    });
  }
  _resolveMigrationBranchImportTargets(t, e, n) {
    const i = Q2i(e);
    if (i.length === 0) return [];
    if (MYt(e)) return this._resolveMultiRepoMigrationRepoTargets(t, e, n);
    const r = dkl(e)[0];
    if (Kl(t)) return i.map(l => ({
      ...l,
      repoPath: t.uri.fsPath,
      ...(r ? {
        repoUrl: r
      } : {})
    }));
    if (!Eh(t)) return [];
    const s = this.workspaceMetadataService.getMetadata(t),
      o = r ? cg(r) : "",
      a = o ? s?.trackedGitRepos.find(l => l.repoUrl && cg(l.repoUrl) === o) : s?.trackedGitRepos.length === 1 ? s.trackedGitRepos[0] : void 0;
    if (!a?.repoPath) throw new Error("Cannot import cloud agent PR branches: missing local repository");
    return i.map(l => ({
      ...l,
      repoPath: a.repoPath,
      ...(a.repoUrl ?? l.repoUrl ? {
        repoUrl: a.repoUrl ?? l.repoUrl
      } : {})
    }));
  }
  _ensureHeaderInWorkspaceIndex(t, e) {
    const n = this.headersByWorkspaceId.get(e) ?? [];
    n.some(i => i.id === t.id) || this.headersByWorkspaceId.set(e, [...n, t]);
  }
  _prepareMigratedAgentForDeferredPublication(t) {
    return this.agentMap.set(t.composerId, t), this.makeAgentHeader(t, void 0, {
      indexByWorkspace: !1
    });
  }
  _publishDeferredMigratedAgent(t, e) {
    const n = this._registerMigratedAgent(t, e);
    this.syncFromHandle(t.composerId, n);
  }
  _registerMigratedAgent(t, e) {
    const n = this.agentMap.get(t.composerId);
    n ? (n.name = t.name, n.createdAt = t.createdAt, n.lastUpdatedAt = t.lastUpdatedAt, n.workspaceIdentifier = t.workspaceIdentifier, n.subtitle = t.subtitle, n.hasUnreadMessages = t.hasUnreadMessages, n.conversationCheckpointLastUpdatedAt = t.conversationCheckpointLastUpdatedAt) : this.agentMap.set(t.composerId, t);
    const i = this._agents.value.find(s => s.id === t.composerId);
    if (i) return i;
    const r = e ?? this.makeAgentHeader(t);
    return e && this._ensureHeaderInWorkspaceIndex(e, t.workspaceIdentifier.id), this._agents.set([r, ...this._agents.value]), r;
  }
  async loadAgent(t, e) {
    const n = this._loadedAgents.get(t);
    if (n && this._isLiveLoadedAgent(n)) {
      if (!n.workspaceFactory.workspace.value) throw new Error(`Agent ${t} has no workbench`);
      const c = this._ensureAgentSessionId(n.composerDataHandle, t);
      return this._createLoadedAgentReference(n, c);
    }
    n?.forceDispose();
    const i = this._pendingAgentLoadById.get(t);
    if (i) return this._createReferenceAfterPendingLoad(t, i);
    const r = this.agentMap.get(t);
    if (!r) throw new Error(`Agent not found: ${t}`);
    const s = this._agents.value.find(l => l.id === t);
    if (!s) throw new Error(`Agent header not found: ${t}`);
    const o = new aa(void 0),
      a = this._loadNewAgentReference({
        agent: r,
        agentId: t,
        header: s,
        workbenchReactive: o,
        traceParent: e?.traceParent
      });
    this._pendingAgentLoadById.set(t, a);
    try {
      return await a;
    } finally {
      this._pendingAgentLoadById.get(t) === a && this._pendingAgentLoadById.delete(t);
    }
  }
  isHostSessionHydrationEnabled() {
    if (!this.cursorAgentHostEnablementService.isCursorAgentHostEnabled()) return !1;
    try {
      if (this.experimentService.checkFeatureGate(VFx, {
        disableExposureLog: !1
      })) return !0;
    } catch {}
    if (this.configurationService.getValue(qFx) === !0) return !0;
    const t = dD[zFx];
    return t === "1" || t?.toLowerCase() === "true";
  }
  async _hydrateComposerFromHostSession(t, e, n, i) {
    try {
      i?.throwIfAborted();
      const {
          selectedContextService: r,
          workspaceAgentHostService: s,
          workspaceAgentHostProviderService: o
        } = n.object.instantiationService.invokeFunction(h => ({
          selectedContextService: h.get(TG),
          workspaceAgentHostService: h.get(PYt),
          workspaceAgentHostProviderService: h.get(AV)
        })),
        a = Date.now(),
        l = AbortSignal.timeout(vIt);
      try {
        await o.waitForProviderRegistration(i === void 0 ? l : AbortSignal.any([i, l]));
      } catch (h) {
        i?.throwIfAborted(), this.logService.warn(`[localAgentRepository] workspace Host for ${t} did not register within the ${vIt}ms open-hydrate deadline; keeping renderer-loaded content`, h);
        return;
      }
      i?.throwIfAborted();
      const c = vIt - (Date.now() - a);
      if (c <= 0) return;
      const u = Sdu(e),
        d = await hBf(t, {
          agentHostService: s,
          instantiationService: n.object.instantiationService,
          selectedContextService: r,
          mirror: new UD(this.storageService, t),
          structuredLogService: this.structuredLogService,
          logService: this.logService,
          existingTranscript: u,
          signal: i
        }, c);
      if (i?.throwIfAborted(), d === void 0) return;
      if (!LSl(d.checkpoint, Sdu(e))) {
        this.logService.info(`[localAgentRepository] skipping host open hydrate for ${t}: renderer transcript appeared during hydrate`);
        return;
      }
      this.composerDataService.updateComposerDataSetStore(e, h => {
        h("conversationState", d.checkpoint), h("conversationMap", d.hydrated.conversationMap), h("fullConversationHeadersOnly", d.hydrated.conversationHeaders), h("todos", d.hydrated.todos);
      }, {
        reason: "host_hydrate",
        hostOwned: "unknown"
      });
    } catch (r) {
      if (i?.aborted === !0) {
        this.logService.trace(`[localAgentRepository] host open hydrate for ${t} stopped: agent disposed`);
        return;
      }
      this.logService.warn("[localAgentRepository] host open hydrate failed; keeping renderer-loaded content", t, r);
    }
  }
  async _recreateComposerRowForHostRecoveredAgent(t, e, n) {
    try {
      const i = n.object.instantiationService.invokeFunction(o => o.get(Om).getModelConfig("composer")),
        r = {
          ...wF(i, t),
          workspaceIdentifier: e.workspaceIdentifier,
          ...(e.name ? {
            name: e.name
          } : {})
        },
        s = await this.composerDataService.appendComposer_DO_NOT_CALL_UNLESS_YOU_KNOW_WHAT_YOURE_DOING(r);
      return s === void 0 ? void 0 : (this._hostRecoveredAgentIds.delete(t), s);
    } catch (i) {
      this.logService.warn("[localAgentRepository] failed to re-materialize composer row for host-recovered session", t, i);
      return;
    }
  }
  async _createReferenceAfterPendingLoad(t, e) {
    await e;
    const n = this.getAgent(t);
    if (!n) throw new Error(`Agent load completed without a loaded reference: ${t}`);
    return n;
  }
  async _loadNewAgentReference(t) {
    const {
        agent: e,
        agentId: n,
        header: i,
        workbenchReactive: r,
        traceParent: s
      } = t,
      o = Date.now(),
      a = this.workspaceCollectionService.createWorkspaceReference(e.workspaceIdentifier, Oc.Unknown).finally(() => {
        gAe({
          parentSpanContext: s,
          name: "glass.chat_switch.load.workspace_ref",
          startTimeMs: o,
          endTimeMs: Date.now()
        });
      }),
      l = this.composerDataService.getComposerHandleById(n, s),
      [c, u] = await Promise.allSettled([a, l]);
    if (c.status === "rejected") throw c.reason;
    const d = c.value;
    if (u.status === "rejected") throw d.dispose(), u.reason;
    let h = u.value;
    if (!h && this._hostRecoveredAgentIds.has(n) && (h = await this._recreateComposerRowForHostRecoveredAgent(n, e, d)), !h) throw d.dispose(), new Error(`Failed to load composer data for agent: ${n}`);
    let p = !1;
    try {
      if (this.isHostSessionHydrationEnabled() && (p = this._hostOpenHydrateRunsAfterPaint(n, h), !p)) {
        const b = Date.now();
        try {
          await this._hydrateComposerFromHostSession(n, h, d);
        } finally {
          gAe({
            parentSpanContext: s,
            name: "glass.chat_switch.load.host_hydrate",
            startTimeMs: b,
            endTimeMs: Date.now()
          });
        }
      }
    } catch (b) {
      this.logService?.warn("[localAgentRepository] host open hydrate gate failed; keeping renderer-loaded content", n, b);
    }
    try {
      r.set(d);
    } catch (b) {
      throw d.dispose(), b;
    }
    const f = new AbortController(),
      g = Date.now();
    let _;
    try {
      _ = this._createAndRegisterLoadedAgentFromHandle({
        agentId: n,
        header: i,
        workbenchRef: d,
        workbenchReactive: r,
        handle: h,
        onWorkspaceRelease: () => f.abort()
      });
    } finally {
      gAe({
        parentSpanContext: s,
        name: "glass.chat_switch.load.construct",
        startTimeMs: g,
        endTimeMs: Date.now()
      });
    }
    return p && this._hydrateComposerFromHostSession(n, h, d, f.signal), _;
  }
  _hostOpenHydrateRunsAfterPaint(t, e) {
    try {
      return OSl(Sdu(e));
    } catch (n) {
      return this.logService.info(`[localAgentRepository] could not read the renderer transcript for ${t}; attaching after the paint`, n), !0;
    }
  }
  async archiveAgent(t, e) {
    const n = this.agentMap.get(t),
      i = this._agents.value.find(h => h.id === t),
      r = n?.isArchived === !0,
      s = i?.isArchived.value === !0,
      o = i?.lastUpdatedAt.value,
      a = Date.now();
    i && (i.isArchived.set(!0), i.lastUpdatedAt.set(a));
    const l = this._loadedAgents.get(t),
      c = l && !l.isDisposed ? l.composerDataHandle : void 0;
    if (c?.setData({
      isArchived: !0,
      lastUpdatedAt: a
    }), l && !l.isDisposed) try {
      tqc({
        agentId: t,
        cancelPrBurst: h => this.localAgentPrService.cancelPrBurst(h),
        abortChat: () => l.messageController.abortChat("user")
      });
    } catch (h) {
      this.structuredLogService.warn("composer", "Failed to abort local agent during archive", {
        agentId: t,
        error: String(h)
      });
    }
    const u = c?.composerId ?? n?.composerId ?? t,
      d = l && !l.isDisposed ? l.workspaceFactory?.workspace.value : void 0;
    if (d) try {
      d.instantiationService.invokeFunction(h => {
        h.get(s5).silenceBackgroundCompletionsForArchivedComposer(u);
      });
    } catch (h) {
      this.structuredLogService.warn("composer", "Failed to silence background completions during archive", {
        agentId: t,
        error: String(h)
      }), this.backgroundWorkService.muteComposerCompletions(u);
    } else this.backgroundWorkService.muteComposerCompletions(u);
    if (this._killBackgroundShellsForArchive(t, u), this._loadedAgents.get(t)?.forceDispose(), this._composerHandleSyncByAgentId.deleteAndDispose(t), n) {
      const h = n.lastUpdatedAt;
      n.isArchived = !0, n.lastUpdatedAt = a;
      try {
        await this._persistAgentArchivedState(n, !0, r, a);
      } catch (p) {
        throw n.isArchived = r, n.lastUpdatedAt = h, i && (i.isArchived.set(s), o !== void 0 && i.lastUpdatedAt.set(o)), c?.setData({
          isArchived: r,
          lastUpdatedAt: Date.now()
        }), p;
      }
    }
    e?.cleanupWorktrees !== !1 && this._onDidArchiveAgent.fire({
      agentId: t
    });
  }
  _killBackgroundShellsForArchive(t, e) {
    for (const n of this.backgroundWorkService.getComposerBackgroundWork(e)) n.kind === "shell" && (this.backgroundWorkService.markAwaitedCompletion(e, n.id), this.backgroundWorkService.killBackgroundWork(n).then(i => {
      i || (this.backgroundWorkService.unmarkAwaitedCompletion(e, n.id), this.structuredLogService.warn("composer", "Background shell was not killed during archive", {
        agentId: t,
        shellId: n.id
      }));
    }, i => {
      this.backgroundWorkService.unmarkAwaitedCompletion(e, n.id), this.structuredLogService.warn("composer", "Failed to kill background shell during archive", {
        agentId: t,
        shellId: n.id,
        error: String(i)
      });
    }));
  }
  async unarchiveAgent(t) {
    await this.unarchiveAgents([t]);
  }
  async unarchiveAgents(t) {
    if (t.length === 0) return [];
    const e = [],
      n = [],
      i = new Map(),
      r = [];
    for (const s of t) {
      const o = this.agentMap.get(s),
        a = this._agents.value.find(u => u.id === s),
        l = o?.isArchived,
        c = a?.isArchived.value;
      a && a.isArchived.set(!1), o && (i.set(o.composerId, o.isArchived === !0), o.isArchived = !1, n.push(o), r.push(s)), e.push({
        agent: o,
        header: a,
        previousAgentArchived: l,
        previousHeaderArchived: c
      });
    }
    try {
      await this._persistAgentsArchivedState(n, !1, i);
    } catch (s) {
      for (const {
        agent: o,
        header: a,
        previousAgentArchived: l,
        previousHeaderArchived: c
      } of e) o && l !== void 0 && (o.isArchived = l), a && c !== void 0 && a.isArchived.set(c);
      throw s;
    }
    for (const s of r) {
      const o = this.agentMap.get(s);
      this.backgroundWorkService.unmuteComposerCompletions(o?.composerId ?? s), this._onDidUnarchiveAgent.fire({
        agentId: s
      });
    }
    return r;
  }
  async hardDeleteAgents(t) {
    if (t.length === 0) return {
      deletedCount: 0
    };
    let e = 0;
    await this.composerDataService.tombstoneDeletedComposers(t);
    const n = new Set(t);
    this.composerDataService.setAllComposersData("allComposers", r => r.filter(s => !n.has(s.composerId))), this.composerDataService.allComposersData.selectedComposerIds.some(r => n.has(r)) && this.composerDataService.setAllComposersData("selectedComposerIds", r => r.filter(s => !n.has(s))), this._removeAgentsFromInMemoryState(n);
    const i = await Promise.allSettled(t.map(async r => {
      await new UD(this.storageService, r).clearLegacyCheckpoints(), await this.composerDataService.deleteComposer_DO_NOT_CALL_UNLESS_YOU_KNOW_WHAT_YOURE_DOING(r, !0);
    }));
    for (const r of i) r.status === "fulfilled" ? e++ : this.structuredLogService.error("composer", "hardDeleteAgents: failed to delete agent", r.reason instanceof Error ? r.reason : void 0);
    return e > 0 && (await this.composerDataService.saveComposers(), await this.storageService.flush()), {
      deletedCount: e
    };
  }
  createOptimisticArchiveTransaction(t) {
    const e = this.agentMap.get(t),
      n = this._agents.value.findIndex(h => h.id === t),
      i = n >= 0 ? this._agents.value[n] : void 0;
    if (!e || !i) throw new Error(`Agent not found: ${t}`);
    const r = e.isArchived === !0,
      s = e.workspaceIdentifier.id,
      o = this.headersByWorkspaceId.get(s)?.findIndex(h => h.id === t) ?? -1;
    let a = !1,
      l = !1;
    const c = () => {
      a || l || (this._hideAgentsFromRepositoryLists(new Set([t])), a = !0);
    };
    return {
      apply: c,
      commit: async () => {
        l || (a || c(), l = !0, this._removeAgentsFromInMemoryState(new Set([t])), e.isArchived = !0, await this._persistAgentArchivedState(e, !0, r));
      },
      rollback: () => {
        if (!a || l) return;
        if (l = !0, this.agentMap.set(t, e), !this._agents.value.some(p => p.id === t)) {
          const p = [...this._agents.value],
            f = n >= 0 && n <= p.length ? n : p.length;
          p.splice(f, 0, i), this._agents.set(p);
        }
        const h = this.headersByWorkspaceId.get(s) ?? [];
        if (!h.some(p => p.id === t)) {
          const p = [...h],
            f = o >= 0 && o <= p.length ? o : p.length;
          p.splice(f, 0, i), this.headersByWorkspaceId.set(s, p);
        }
      }
    };
  }
  _hideAgentsFromRepositoryLists(t) {
    const e = this._agents.value.filter(n => !t.has(n.id));
    e.length !== this._agents.value.length && this._agents.set(e);
    for (const [n, i] of this.headersByWorkspaceId) {
      const r = i.filter(s => !t.has(s.id));
      r.length !== i.length && (r.length > 0 ? this.headersByWorkspaceId.set(n, r) : this.headersByWorkspaceId.delete(n));
    }
  }