constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F, H, B, G, j, q, z, Y, Z, X, K, Q, te, ee, ne, oe, ce, le, ue, de, pe, fe) {
      super(), this._instantiationService = e, this._workspaceContextService = t, this._composerFileService = n, this._composerDataService = i, this._composerUtilsService = r, this._composerEventService = s, this._aiService = o, this._remoteAgentService = a, this._agentExecProviderService = c, this._backgroundWorkService = l, this._reactiveStorageService = u, this._aiFileInfoService = h, this._selectedContextService = p, this._structuredLogService = g, this._terminalService = f, this._cursorRulesService = v, this._subagentsService = b, this._experimentService = y, this._pushRequestContextService = w, this._environmentService = E, this._cursorCommandsService = x, this._pathService = A, this._mcpService = M, this._composerModesService = D, this._analyticsService = L, this._gitContextService = O, this._storageService = F, this._notificationService = H, this._reviewChangesService = B, this._fileService = G, this._modelService = j, this._asyncOperationRegistry = q, this._modelConfigService = z, this._openerService = Y, this._composerEffectiveAllowlistService = Z, this._workspaceMetadataService = X, this._scmService = K, this._metricsService = Q, this._agentHostService = te, this._agentHostProviderService = ee, this._cursorAgentHostEnablementService = ne, this._extensionService = oe, this._cursorAuthenticationService = ce, this._commandService = le, this._agentClientService = ue, this._glassActiveAgentService = de, this._composerLogService = pe, this._extensionHostExitAlertService = fe, this._pendingFocusPrewarm = this._register(new on()), this._composerIdToAccessor = this._register(new fo()), this._backgroundShellComposerPins = new Map(), this._requestContextSnapshots = new n5h(), this._onDidChangeResourceAccessor = this._register(new be()), this.onDidChangeResourceAccessor = this._onDidChangeResourceAccessor.event, this._onDidSettleWakeupTurn = this._register(new be()), this.onDidSettleWakeupTurn = this._onDidSettleWakeupTurn.event, this._composerIdToDisposables = this._register(new fo()), this._autorunSettingsChangeEmitter = this._register(new be()), this._permissionsSettingsChangeEmitter = this._register(new be()), this._composerIdToExecRouting = this._register(new fo()), this._composerIdToWaitingObservable = new Map(), this._composerIdToInteractionUpdatesEmitter = this._register(new fo()), this._pendingOptimisticUpdatesByComposerId = new Map(), this._completionDispatchInFlightComposerIds = new Set(), this._completionAbortControllers = new Map(), this._subscriptionWakeupAbortControllers = new Map(), this._pendingGoalMutations = new Map(), this._pendingAwaitTaskIdsByComposerId = new Map(), this._agentStoreFilesDirByComposer = new Map(), this._ideStateFileCache = new Map(), this._agentService = this._agentHostService, this._register(this._composerDataService.onDidChangeLastFocusedComposerId(ye => {
        this._pendingFocusPrewarmComposerId = ye, this._pendingFocusPrewarm.value = nl(() => {
          this._pendingFocusPrewarmComposerId = void 0, this._ownsBackgroundCompletion(this._composerDataService.getComposerDataIfLoaded(ye)?.workspaceIdentifier) && (this._agentHostService.prewarmSession(ye, "focus"), this._prewarmLegacyExecHosts("focus"));
        }, f$S);
      })), this._goalReconciler = this._register(new Eah({
        getSnapshot: ye => this._getGoalReconciliationSnapshot(ye),
        dispatchGoalContinuation: async ({
          conversationId: ye,
          candidate: ke,
          abortController: Re
        }) => {
          const Ne = this._composerDataService.getHandleIfLoaded(ye);
          Ne !== void 0 && (await this._runGoalContinuationAction(Vh(), Ne, ke, Re));
        },
        onError: (ye, ke) => {
          this._structuredLogService.error("composer", "Goal continuation reconciliation failed", ke instanceof Error ? ke : new Error(String(ke)), {
            composerId: ye
          });
        }
      })), this._initializePullRequestTemplateContext(), this._register(this._reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => lE()],
        onChange: () => this._autorunSettingsChangeEmitter.fire()
      })), this._register(this._reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => this._reactiveStorageService.applicationUserPersistentStorage.composerState.yoloCommandAllowlist, () => this._reactiveStorageService.applicationUserPersistentStorage.composerState.mcpAllowedTools, () => this._reactiveStorageService.applicationUserPersistentStorage.composerState.webFetchDomainAllowlist, () => this._reactiveStorageService.applicationUserPersistentStorage.composerState.useLegacyTerminalTool, () => this._reactiveStorageService.applicationUserPersistentStorage.composerState.modes4?.find(ye => ye.id === "agent")?.autoRun ?? !1, () => this._reactiveStorageService.applicationUserPersistentStorage.composerState.modes4?.find(ye => ye.id === "agent")?.fullAutoRun ?? !1, () => this._reactiveStorageService.applicationUserPersistentStorage.composerState.modes4?.find(ye => ye.id === "agent")?.smartModeAutoRun ?? !1, () => this._reactiveStorageService.applicationUserPersistentStorage.composerState.smartAllowlistEnabled],
        onChange: () => this._permissionsSettingsChangeEmitter.fire()
      })), this._sandboxSupportedObservable = this._register(Rh(this._storageService, "sandboxSupported")), this._sandboxNetworkDefaultObservable = this._register(Rh(this._storageService, "sandboxNetworkDefault")), this._sandboxAutoRunSettingEnabledObservable = this._register(Rh(this._storageService, "sandboxAutoRunSettingEnabled")), this._agentReadBoundaryObservable = this._register(Rh(this._storageService, "agentReadBoundary")), this._agentReadAllowlistObservable = this._register(Rh(this._storageService, "agentReadAllowlist")), this._sandboxSupportedObservable.recomputeInitiallyAndOnChange(this._store, () => this._permissionsSettingsChangeEmitter.fire()), this._sandboxNetworkDefaultObservable.recomputeInitiallyAndOnChange(this._store, () => this._permissionsSettingsChangeEmitter.fire()), this._sandboxAutoRunSettingEnabledObservable.recomputeInitiallyAndOnChange(this._store, () => this._permissionsSettingsChangeEmitter.fire()), this._agentReadBoundaryObservable.recomputeInitiallyAndOnChange(this._store, () => this._permissionsSettingsChangeEmitter.fire()), this._agentReadAllowlistObservable.recomputeInitiallyAndOnChange(this._store, () => this._permissionsSettingsChangeEmitter.fire());
      const me = () => this._requestContextSnapshots.invalidateAll();
      this._register(this._permissionsSettingsChangeEmitter.event(me)), this._register(this._autorunSettingsChangeEmitter.event(me)), this._register(this._composerEffectiveAllowlistService.onDidChangePermissionsFile(me)), this._register(this._composerEventService.onDidChangeUnifiedMode(me)), this._register(this._composerEventService.onDidChangeAgentApprovalMode(me)), this._register(this._reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => this._reactiveStorageService.applicationUserPersistentStorage.composerState.isWebSearchToolEnabled3, () => this._reactiveStorageService.applicationUserPersistentStorage.composerState.isWebFetchToolEnabled, () => this._reactiveStorageService.applicationUserPersistentStorage.lastBrowserConnectionMode],
        onChange: me
      })), this._register(this._reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => xl(this._composerDataService.loadedComposers.ids), () => xl(this._composerDataService.loadedComposers.ids).map(ye => {
          const ke = this._composerDataService.getHandleIfLoaded(ye);
          return ke ? this._composerDataService.getComposerData(ke)?.isNAL : void 0;
        }), () => xl(this._composerDataService.loadedComposers.ids).map(ye => {
          const ke = this._composerDataService.getHandleIfLoaded(ye);
          return ke ? this._composerDataService.getComposerData(ke)?.workspaceIdentifier?.id : void 0;
        })],
        onChange: ({
          deps: [ye]
        }) => {
          const ke = new Set(ye),
            Re = this._workspaceContextService.getWorkspace().id;
          for (const Ne of ye) {
            const Ke = this._composerDataService.getHandleIfLoaded(Ne),
              qe = Ke ? this._composerDataService.getComposerData(Ke) : void 0,
              je = qe?.isNAL === !0,
              it = nir({
                isGlass: !!this._environmentService.isGlass,
                currentWorkspaceId: Re,
                composerWorkspaceIdentifier: qe?.workspaceIdentifier
              });
            if (je && !this._composerIdToDisposables.has(Ne)) {
              const Ge = new We();
              this._composerIdToDisposables.set(Ne, Ge);
              try {
                this._setupComposerWorktreeListener(Ne, Ge), Ge.add(this._dispatchPendingCompletionsOnStatusChange(Ne));
              } catch (Xe) {
                throw this._composerIdToDisposables.deleteAndDispose(Ne), Xe;
              }
            }
            je && it && this._backgroundWorkService.hasPendingCompletions(Ne) && (this.cancelIdleHooks(Ne), this._maybeDispatchBackgroundCompletions(Ne));
          }
          for (const Ne of this._composerIdToDisposables.keys()) ke.has(Ne) || (this._composerIdToDisposables.deleteAndDispose(Ne), this._setResourceAccessor(Ne, void 0), this._composerIdToExecRouting.deleteAndDispose(Ne), this._composerIdToWaitingObservable.delete(Ne), this._composerIdToInteractionUpdatesEmitter.deleteAndDispose(Ne), this._pendingOptimisticUpdatesByComposerId.delete(Ne), this._pendingAwaitTaskIdsByComposerId.delete(Ne), this._goalReconciler.cancel(Ne), this._backgroundWorkService.clearComposerCompletionState(Ne));
          for (const Ne of [...this._composerIdToInteractionUpdatesEmitter.keys()]) ke.has(Ne) || this._composerIdToInteractionUpdatesEmitter.deleteAndDispose(Ne);
          for (const Ne of this._pendingOptimisticUpdatesByComposerId.keys()) ke.has(Ne) || this._pendingOptimisticUpdatesByComposerId.delete(Ne);
        },
        runNowToo: !0
      })), this._initializeIdeStateFileCache(), this._register(this._aiFileInfoService.onDidChangeIdeEditorsState(ye => {
        this._updateIdeStateFileCache(ye);
      })), this._register(this._fileService.onDidFilesChange(ye => {
        for (const ke of this._ideStateFileCache.keys()) {
          const Re = this._workspaceContextService.resolveRelativePath(ke);
          ye.affects(Re) && this._ideStateFileCache.set(ke, this._processFileForCache(ke));
        }
      })), this._register(this._backgroundWorkService.onDidEnqueueCompletion(({
        composerId: ye
      }) => {
        this.cancelIdleHooks(ye), this._maybeDispatchBackgroundCompletions(ye);
      })), this._cursorAgentHostEnablementService.isCursorAgentHostEnabled() || (this._register(this._backgroundWorkService.backgroundWorkItems.event(() => {
        this._syncBackgroundShellComposerPins();
      })), this._syncBackgroundShellComposerPins()), this._register(this._composerEventService.onDidDeleteComposer(({
        composerId: ye
      }) => {
        this._goalReconciler.cancel(ye), this._pendingFocusPrewarmComposerId === ye && (this._pendingFocusPrewarm.clear(), this._pendingFocusPrewarmComposerId = void 0), this._agentHostService.deleteSession(new i4n({
          sessionId: ye
        }).toBinary()).catch(ke => {
          this._structuredLogService.warn("composer", "Failed to delete the agent host session of a deleted composer", {
            composerId: ye,
            error: String(ke)
          });
        });
      }));
      const Ce = ye => {
        ye || this._goalReconciler.cancelAll();
      };
      this._cursorAuthenticationService.addLoginChangedListener(Ce), this._register({
        dispose: () => this._cursorAuthenticationService.removeLoginChangedListener(Ce)
      });
    }
    get _composerViewsService() {
      return this._instantiationService.invokeFunction(e => e.get(v_));
    }
    async _initializePullRequestTemplateContext() {
      if (this._pathToPullRequestTemplateFile = void 0, this._pathToPullRequestTemplateDir = void 0, !(this._workspaceContextService.getWorkspace().folders.length > 1)) {
        for (const e of s$S) {
          const t = this._workspaceContextService.resolveRelativePath(e);
          if (await this._composerFileService.exists({
            uri: t,
            composerData: void 0
          })) {
            this._pathToPullRequestTemplateFile = e;
            return;
          }
        }
        for (const e of o$S) {
          const t = this._workspaceContextService.resolveRelativePath(e);
          if (!(!(await this._composerFileService.exists({
            uri: t,
            composerData: void 0
          })) || !(await this._composerFileService.resolve({
            uri: t,
            composerData: void 0,
            options: {
              resolveMetadata: !0
            }
          })).isDirectory)) {
            this._pathToPullRequestTemplateDir = e;
            return;
          }
        }
      }
    }
    async _getLastTurnUserMessageId(e, t, n) {
      if (!n.turns || n.turns.length === 0) return;
      const i = n.turns.at(-1);
      if (!(!i || i.length === 0)) try {
        const r = new AN(this._storageService, t),
          s = await r.getBlob(e, i);
        if (!s) return;
        const o = LG.fromBinary(s);
        if (o.turn.case !== "agentConversationTurn") return;
        const a = o.turn.value.userMessage;
        if (!a || a.length === 0) return;
        const c = await r.getBlob(e, a);
        return c ? o0.fromBinary(c).messageId : void 0;
      } catch {
        return;
      }
    }
    _getGoalReconciliationCandidate(e, t = "idle-reconciliation") {
      const n = this._getGoalReconciliationSnapshot(e.composerId, t);
      return n === void 0 ? void 0 : wah(n);
    }
    _getGoalReconciliationSnapshot(e, t = "idle-reconciliation") {
      const n = this._composerDataService.getHandleIfLoaded(e);
      if (n === void 0) return;
      const i = this._composerDataService.getComposerData(n),
        r = Wzn(i);
      if (i?.isNAL !== !0 || i.isArchived === !0 || r || (i.queueItems?.length ?? 0) > 0 || t === "idle-reconciliation" && (i.status === "generating" || i.chatGenerationUUID !== void 0 || i.conversationActionManager !== void 0 || this._completionDispatchInFlightComposerIds.has(e))) return;
      const s = i.conversationState,
        o = s?.goalState;
      if (o !== void 0 && !(this._backgroundWorkService.getComposerBackgroundWork(e).some(a => a.kind !== "shell") || this._composerDataService.getIsBlockingUserDecision(n) || this._backgroundWorkService.hasPendingCompletions(e))) return {
        conversationId: e,
        agentSessionId: i.agentSessionId?.trim() || void 0,
        goalState: o,
        pendingToolCallMessages: s.pendingToolCalls ?? [],
        featureEnabled: this._experimentService.checkFeatureGate("agent_goal_continuation", {
          disableExposureLog: t === "completion-announcement"
        })
      };
    }
    willContinueGoalAfterTurn(e) {
      const t = this._composerDataService.getHandleIfLoaded(e);
      return t !== void 0 && this._getGoalReconciliationCandidate(t, "completion-announcement") !== void 0;
    }
    async _collectUnconfirmedHumanMessages(e) {
      const {
          ctx: t,
          composerHandle: n,
          lastTurnUserMessageId: i,
          excludeBubbleId: r
        } = e,
        s = n.data.fullConversationHeadersOnly;
      let o = 0;
      if (i !== void 0) {
        for (let c = s.length - 1; c >= 0; c--) if (s[c].bubbleId === i || s[c].serverBubbleId === i) {
          o = c + 1;
          break;
        }
      }
      const a = [];
      for (let c = o; c < s.length; c++) {
        const l = s[c];
        if (!l || l.bubbleId === r || !TFn(l) || PCt(l)) continue;
        const u = this._composerDataService.getComposerBubble(n, l.bubbleId);
        if (!u) continue;
        const h = await this.buildComposerSelectedContext(t, n, {
          bubble: u
        });
        a.push({
          bubble: u,
          selectedContext: h
        });
      }
      return a;
    }
    async _ensureSubmitHumanBodiesLoaded(e, t, n) {
      const {
          fullConversationHeadersOnly: i,
          conversationMap: r
        } = t.data,
        s = IIe(n) ? 1 : 2,
        o = [];
      let a = 0;
      for (let c = i.length - 1; c >= 0 && a < s; c--) {
        const l = i[c];
        if (l.type !== kr.HUMAN || Avt(l.bubbleId) || Avt(l.serverBubbleId)) continue;
        a++;
        const u = r[l.bubbleId];
        (u === void 0 || u.isPlaceholder === !0) && o.push(l.bubbleId);
      }
      o.length > 0 && (await this._composerDataService.ensureBubbleBodies(t, o, bTe(e)));
    }
    _snapshotHumanMessageCheckpoints(e) {
      const t = new Map(),
        n = this._composerDataService.getComposerData(e);
      if (!n) return t;
      for (const i of n.fullConversationHeadersOnly) {
        if (i.type !== kr.HUMAN) continue;
        const r = n.conversationMap[i.bubbleId];
        if (!r) continue;
        const s = {
          conversationState: r.conversationState,
          checkpointId: r.checkpointId
        };
        t.set(i.bubbleId, s);
      }
      return t;
    }
    _restoreHumanMessageCheckpoints(e, t, n) {
      for (const i of t) {
        if (i.type !== kr.HUMAN) continue;
        const r = e[i.bubbleId];
        if (!r) continue;
        const s = n.get(i.bubbleId);
        s && (e[i.bubbleId] = {
          ...r,
          conversationState: s.conversationState,
          checkpointId: s.checkpointId ?? r.checkpointId
        });
      }
    }
    _initializeIdeStateFileCache() {
      const e = this._aiFileInfoService.getLastIdeEditorsState();
      e && this._updateIdeStateFileCache(e);
    }
    _updateIdeStateFileCache(e) {
      if (!e) {
        this._ideStateFileCache.clear();
        return;
      }
      const t = [...(e.visibleFiles ?? []), ...(e.recentlyViewedFiles ?? [])],
        n = new Set();
      for (const i of t) i.relativePath && (n.add(i.relativePath), this._ideStateFileCache.has(i.relativePath) || this._ideStateFileCache.set(i.relativePath, this._processFileForCache(i.relativePath)));
      for (const i of this._ideStateFileCache.keys()) n.has(i) || this._ideStateFileCache.delete(i);
    }
    async _processFileForCache(e, t) {
      const n = this._remoteAgentService.getConnection() !== null,
        i = this._workspaceContextService.resolveRelativePath(e);
      if (!(await this._composerFileService.exists({
        uri: i,
        composerData: void 0,
        traceParent: t
      }))) return;
      const s = aR(i, !0, n),
        o = await this._getFileLineCount(i);
      let a;
      const c = Wtt(e);
      if (c) {
        const l = this._terminalService.getInstanceFromId(c.id);
        if (l) {
          const u = l.capabilities.get(2);
          u?.executingCommand && (a = u.executingCommand.trim());
        }
      }
      return new RGt({
        path: s,
        relativePath: e,
        totalLines: o,
        activeCommand: a
      });
    }
    _dispatchPendingCompletionsOnStatusChange(e) {
      return this._reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => this._composerDataService.loadedComposers.getById(e)?.status],
        onChange: ({
          deps: [t]
        }) => {
          t !== "generating" && this._backgroundWorkService.hasPendingCompletions(e) && (this.cancelIdleHooks(e), this._maybeDispatchBackgroundCompletions(e));
        }
      });
    }
    _setupComposerWorktreeListener(e, t) {
      if (this._store.isDisposed || !yr(() => this._composerDataService.loadedComposers.byId[e])) return Ee.None;
      t ??= new We();
      const i = this._remoteAgentService.getConnection() !== null,
        r = x => {
          const A = x?.gitWorktree ?? x?.reservedWorktree;
          return {
            worktreePath: A?.worktreePath,
            mainWorktreePath: A?.mainWorktreePath
          };
        },
        s = x => {
          const A = x?.workspaceIdentifier;
          if (A === void 0) return;
          const M = this._workspaceMetadataService.getMetadata(A)?.paths;
          if (M !== void 0 && M.length > 0) return M.map(D => aR(D.uri, !0, i));
          if (hp(A)) return [aR(A.uri, !0, i)];
        },
        o = x => {
          const A = this._workspaceContextService.getWorkspace();
          return BSm({
            hasComposerData: x !== void 0,
            worktreePath: r(x).worktreePath,
            hasFolderPin: Hzn(x?.workspaceIdentifier),
            isPinnedElsewhere: !!this._environmentService.isGlass && Hzn(x?.workspaceIdentifier) && x?.workspaceIdentifier?.id !== A.id,
            pinnedWorkspacePaths: s(x),
            liveWorkspaceFolderPaths: A.folders.map(M => aR(M.uri, !0, i))
          });
        },
        a = (x, A, M, D) => {
          if (!WT().isInternalUser) return;
          const L = this._workspaceContextService.getWorkspace(),
            O = L.folders.length;
          if (!(x === "workspaceFoldersChanged" || A === void 0 || A.length === 0 || O === 0)) return;
          const H = Hzn(M.workspaceIdentifier),
            B = !!this._environmentService.isGlass && H && M.workspaceIdentifier?.id !== L.id,
            G = A === void 0 ? "deferred" : A.length === 0 ? "empty" : "resolved",
            j = D === void 0 ? void 0 : {
              addedCount: D.added.length,
              removedCount: D.removed.length,
              changedCount: D.changed.length
            },
            q = {
              composerId: e,
              trigger: x,
              isGlass: !!this._environmentService.isGlass,
              isRemote: i,
              currentWorkspaceId: L.id,
              composerWorkspaceId: M.workspaceIdentifier?.id,
              hasFolderPin: H,
              isPinnedElsewhere: B,
              hasWorktreePath: r(M).worktreePath !== void 0,
              routingState: E.state.kind,
              currentWindowFolderPathCount: O,
              pinnedWorkspacePathCount: s(M)?.length,
              resolvedWorkspacePathCount: A?.length,
              resolutionOutcome: G,
              workspaceFolderChange: j
            };
          nue({
            category: "composer.workspacePaths",
            message: "Composer agent workspace path rebuild",
            level: A?.length === 0 ? "warning" : "info",
            data: q
          }), x !== "initial" && A?.length === 0 && (H || q.hasWorktreePath || O > 0) && Jm(new Error("Composer agent workspace paths resolved to none"), {
            captureContext: {
              fingerprint: ["composer-agent-workspace-paths-none"],
              tags: {
                client_error_type: "composer_agent_workspace_paths_none",
                trigger: x,
                is_glass: String(!!this._environmentService.isGlass),
                is_remote: String(i),
                has_folder_pin: String(H),
                is_pinned_elsewhere: String(B),
                routing_state: E.state.kind
              },
              extra: q
            }
          });
        },
        c = () => {
          const x = this._composerEffectiveAllowlistService.getEffectiveTerminalAllowlist().map(Ke => `Shell(${Ke})`),
            A = this._composerEffectiveAllowlistService.getEffectiveMcpAllowlist().map(Ke => `Mcp(${Ke})`),
            M = (this._reactiveStorageService.applicationUserPersistentStorage.composerState.webFetchDomainAllowlist ?? []).map(Ke => `WebFetch(${Ke})`),
            D = this._composerEffectiveAllowlistService.isDashboardTerminalAllowlistOverriddenByPermissionsFile(),
            L = this._composerModesService.getComposerAutoRun(e),
            F = this._composerModesService.getComposerFullAutoRun(e) && !this._composerEffectiveAllowlistService.shouldPermissionsFileConstrainUnrestrictedMode(),
            H = this._composerModesService.getComposerUnifiedMode(e) === "chat",
            G = this._composerDataService.getComposerDataIfLoadedReactive(e)?.subagentInfo?.parentComposerId !== void 0,
            j = H && !G,
            q = H && G;
          let z;
          F && !j ? z = "unrestricted" : L ? z = "allowlist" : (x.length = 0, A.length = 0, M.length = 0, z = "ask-every-time");
          const Y = this._sandboxSupportedObservable.get() ?? !1,
            Z = this._sandboxNetworkDefaultObservable.get() ?? "user_config_with_defaults",
            X = this._sandboxAutoRunSettingEnabledObservable.get() ?? !0,
            K = this._reactiveStorageService.applicationUserPersistentStorage.composerState.useLegacyTerminalTool ?? !1,
            Q = z === "allowlist" && L,
            te = lE(),
            ee = te.sandboxingControls?.sandboxing === "disabled",
            ne = X || te.isAdminControlled,
            oe = Y && Q && ne && !K && !ee,
            ce = Z === "allow_all",
            le = Z === "user_config_only",
            ue = this._experimentService.checkFeatureGate("sandbox_read_control_portal", {
              disableExposureLog: !0
            }),
            de = ue ? this._composerEffectiveAllowlistService.getSandboxJsonReadBoundary() ?? this._agentReadBoundaryObservable.get() ?? "system" : "system",
            pe = this._composerEffectiveAllowlistService.getSandboxJsonReadAllowlist() ?? this._agentReadAllowlistObservable.get() ?? [],
            {
              agentReadBoundary: fe,
              readAllowlistEntries: me,
              additionalReadPaths: Ce
            } = WN_({
              localReadBoundary: de,
              localReadAllowlist: pe,
              adminReadBoundary: ue ? te.adminSandboxReadBoundary : void 0,
              adminReadAllowlistPaths: te.adminSandboxReadAllowlistPaths,
              adminAllowUserOverrideReadAllowlist: te.adminSandboxAllowUserOverrideReadAllowlist
            });
          let ye;
          j || q ? ye = {
            type: "workspace_readonly",
            networkAccess: ce,
            skipStatsigDefaults: le,
            readBoundary: fe,
            additionalReadPaths: Ce
          } : oe ? ye = {
            type: "workspace_readwrite",
            networkAccess: ce,
            skipStatsigDefaults: le,
            readBoundary: fe,
            additionalReadPaths: Ce
          } : ye = {
            type: "insecure_none"
          };
          const ke = [...x, ...A, ...M, ...me],
            Re = [],
            Ne = this._experimentService.checkFeatureGate("smart_allowlist_required", {
              disableExposureLog: !1
            }) && (this._reactiveStorageService.applicationUserPersistentStorage.composerState.smartAllowlistEnabled ?? !0);
          return {
            allow: ke,
            deny: Re,
            approvalMode: z,
            readBoundary: fe,
            userSandboxDataFolderName: this._composerEffectiveAllowlistService.getUserSandboxDataFolderName(),
            userConfiguredPolicy: ye,
            smartAllowlistEnabled: Ne,
            dashboardTerminalAllowlistOverriddenByPermissionsFile: D
          };
        },
        l = new be();
      t.add(l);
      let u = JSON.stringify(c()),
        h = !1;
      const p = () => {
        h || (h = !0, setTimeout(() => {
          h = !1;
          const x = c(),
            A = JSON.stringify(x);
          A !== u && (u = A, l.fire(x));
        }, 0));
      };
      t.add(this._permissionsSettingsChangeEmitter.event(p)), t.add(this._autorunSettingsChangeEmitter.event(p)), t.add(this._composerEffectiveAllowlistService.onDidChangePermissionsFile(p)), t.add(this._experimentService.onDidChangeGates(x => {
        (!x.changedGates || x.changedGates.has("sandbox_read_control_portal")) && p();
      })), t.add(this._composerEventService.onDidChangeUnifiedMode(x => {
        x.composerId === e && p();
      })), t.add(this._composerEventService.onDidChangeAgentApprovalMode(x => {
        (x.composerId === e || M1S({
          composerDataService: this._composerDataService,
          composerId: e,
          ancestorComposerId: x.composerId
        })) && p();
      }));
      const g = new eOo();
      this._composerIdToWaitingObservable.set(e, g.value);
      const f = t.add(new on()),
        v = () => {
          E.state.kind === "pendingWorkspace" ? f.value || (f.value = g.createDelayedLease(2e3)) : f.clear();
        },
        b = x => {
          const A = new Set(this._backgroundWorkService.getComposerBackgroundWork(e).filter(D => D.kind === "shell").map(D => D.id));
          if (A.size === 0 || t.isDisposed || this._cursorAgentHostEnablementService.isCursorAgentHostEnabled()) {
            x.dispose();
            return;
          }
          const M = t.add(new We());
          M.add(x), M.add(this._backgroundWorkService.backgroundWorkItems.event(D => {
            D.some(L => L.kind === "shell" && A.has(L.id)) || t.delete(M);
          }));
        },
        y = (x, A) => {
          const M = this._detachResourceAccessor(e);
          M !== void 0 && b(M);
          const D = E.state;
          if (D.kind === "pendingWorkspace") return;
          const L = this._composerDataService.loadedComposers.byId[e],
            F = j7S({
              isGlass: !!this._environmentService.isGlass,
              composerId: e,
              isProject: L?.isProject === !0,
              parentComposerId: L?.subagentInfo?.parentComposerId,
              subagentTypeName: L?.subagentInfo?.subagentTypeName
            }) === void 0 && q7S(!!this._environmentService.isGlass, x),
            H = D.provider.createRemoteAccessor(async G => {
              const j = await this._composerDataService.getComposerHandleById(e);
              if (!j) throw new Error(`[ComposerAgentService] Could not get composer handle for composerId: ${e}`);
              return await this._instantiationService.invokeFunction(q => q.get(NTt).handleApprovalRequest(j, G));
            }, async (G, j, q, z) => this._instantiationService.invokeFunction(Y => Y.get($0).handleElicitationRequest(G, j, q, z)), async G => {
              await this._instantiationService.invokeFunction(j => j.get(M4n).handleFileChange(e, G));
            }, {
              composerId: D.isCrossWorkbench ? void 0 : e,
              workspacePaths: x,
              worktreeMainPath: A,
              isGlassRoot: F
            }, () => Promise.resolve(c()), l.event, g, D.authority),
            B = p$S(e, H, this._instantiationService, this._gitContextService, this._composerDataService, this._scmService, this._workspaceContextService, this._composerModesService, this._composerEffectiveAllowlistService, this._experimentService, this._environmentService, this._composerLogService);
          this._setResourceAccessor(e, B), this.runIdleHooks(e);
        },
        w = (x, A) => {
          const M = this._composerDataService.loadedComposers.byId[e];
          if (M === void 0) return;
          E.refresh(M), v();
          const D = o(M);
          if (a(x, D, M, A), D === void 0) return;
          const L = r(M);
          y(D, L.mainWorktreePath);
        },
        E = this._instantiationService.createInstance(_va, () => w("execRoutingWorkspaceResolved"));
      return this._composerIdToExecRouting.set(e, E), w("initial"), this._workspaceContextService.isDisposed || t.add(this._workspaceContextService.onDidChangeWorkspaceFolders(x => {
        w("workspaceFoldersChanged", x);
      })), t.add(this._reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => r(this._composerDataService.loadedComposers.getById(e)).worktreePath, () => r(this._composerDataService.loadedComposers.getById(e)).mainWorktreePath],
        onChange: ({
          deps: x,
          prevDeps: A
        }) => {
          x?.[0] === A?.[0] && x?.[1] === A?.[1] || w("worktreePathChanged");
        }
      })), t;
    }
    async waitForInFlightToolCalls(e) {
      const t = this._composerIdToAccessor.get(e);
      if (t) return t.waitForInFlightToolCalls();
    }
    async waitForOtherInFlightToolCalls(e, t) {
      const n = this._composerIdToAccessor.get(e);
      if (n) return n.waitForOtherInFlightToolCalls(t);
    }
    async flushTranscriptForConversation(e) {
      await this._agentService.flushTranscriptForConversation(e);
    }
    _gatherCodeSelections(e) {
      return e.selections.map(n => {
        const i = Ae.revive(n.uri),
          r = this._workspaceContextService.asRelativePath(i),
          s = n.rawText || n.text || "";
        if (!s) return;
        const o = Math.min(n.range.selectionStartLineNumber, n.range.positionLineNumber),
          a = Math.max(n.range.selectionStartLineNumber, n.range.positionLineNumber),
          c = n.range.selectionStartColumn ?? 1,
          l = n.range.positionColumn ?? 1;
        return new Lwt({
          content: s,
          path: i.fsPath,
          relativePath: typeof r == "string" ? r : void 0,
          range: new G1e({
            start: new q$({
              line: o,
              column: c
            }),
            end: new q$({
              line: a,
              column: l
            })
          })
        });
      }).filter(n => n !== void 0);
    }
    async _gatherPlans(e, t) {
      var n = [];
      try {
        const s = g7(n, qv(e.withName("gatherPlans"))),
          a = (t.fileSelections ?? []).filter(l => Ae.revive(l.uri).scheme === ft.cursorPlan);
        return a.length === 0 ? [] : (await Promise.all(a.map(async l => {
          try {
            const u = Ae.revive(l.uri),
              p = (await this._composerFileService.readFile({
                uri: u,
                composerData: void 0
              })).value.toString();
            if (!p) return;
            const g = u.path.replace(/^\//, "") || "plan.md",
              f = p.split(`
`),
              v = f.length,
              b = (f[f.length - 1]?.length ?? 0) + 1;
            return new Lwt({
              content: p,
              path: u.toString(),
              relativePath: g,
              range: new G1e({
                start: new q$({
                  line: 1,
                  column: 1
                }),
                end: new q$({
                  line: v,
                  column: b
                })
              })
            });
          } catch (u) {
            this._composerLogService.error(`[composer] Error gathering plan: ${u}`);
            return;
          }
        }))).filter(l => l !== void 0);
      } catch (s) {
        var i = s,
          r = !0;
      } finally {
        Cj(n, i, r);
      }
    }