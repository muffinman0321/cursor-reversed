constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M, N, O, U, j, $, H, W, z, K, G, Y, Q, X, ee, te, ie, re, se, oe, le, ce) {
      super(), this._instantiationService = t, this._workspaceContextService = e, this._composerFileService = n, this._composerDataService = i, this._composerUtilsService = r, this._composerEventService = s, this._aiService = o, this._remoteAgentService = a, this._agentExecProviderService = l, this._backgroundWorkService = c, this._reactiveStorageService = u, this._aiFileInfoService = d, this._selectedContextService = h, this._structuredLogService = p, this._terminalService = f, this._cursorRulesService = g, this._subagentsService = _, this._experimentService = b, this._pushRequestContextService = y, this._environmentService = S, this._cursorCommandsService = k, this._pathService = w, this._mcpService = T, this._composerModesService = I, this._analyticsService = A, this._gitContextService = P, this._storageService = M, this._notificationService = N, this._reviewChangesService = O, this._fileService = U, this._modelService = j, this._asyncOperationRegistry = $, this._modelConfigService = H, this._openerService = W, this._composerEffectiveAllowlistService = z, this._workspaceMetadataService = K, this._scmService = G, this._metricsService = Y, this._agentHostService = Q, this._agentHostProviderService = X, this._cursorAgentHostEnablementService = ee, this._extensionService = te, this._cursorAuthenticationService = ie, this._commandService = re, this._agentClientService = se, this._glassActiveAgentService = oe, this._composerLogService = le, this._extensionHostExitAlertService = ce, this._pendingFocusPrewarm = this._register(new ei()), this._composerIdToAccessor = this._register(new ua()), this._backgroundShellComposerPins = new Map(), this._requestContextSnapshots = new ADf(), this._onDidChangeResourceAccessor = this._register(new Ze()), this.onDidChangeResourceAccessor = this._onDidChangeResourceAccessor.event, this._onDidSettleWakeupTurn = this._register(new Ze()), this.onDidSettleWakeupTurn = this._onDidSettleWakeupTurn.event, this._composerIdToDisposables = this._register(new ua()), this._autorunSettingsChangeEmitter = this._register(new Ze()), this._permissionsSettingsChangeEmitter = this._register(new Ze()), this._composerIdToExecRouting = this._register(new ua()), this._composerIdToWaitingObservable = new Map(), this._composerIdToInteractionUpdatesEmitter = this._register(new ua()), this._pendingOptimisticUpdatesByComposerId = new Map(), this._completionDispatchInFlightComposerIds = new Set(), this._completionAbortControllers = new Map(), this._subscriptionWakeupAbortControllers = new Map(), this._pendingGoalMutations = new Map(), this._pendingAwaitTaskIdsByComposerId = new Map(), this._agentStoreFilesDirByComposer = new Map(), this._ideStateFileCache = new Map(), this._agentService = this._agentHostService, this._register(this._composerDataService.onDidChangeLastFocusedComposerId(ue => {
        this._pendingFocusPrewarmComposerId = ue, this._pendingFocusPrewarm.value = $l(() => {
          this._pendingFocusPrewarmComposerId = void 0, this._ownsBackgroundCompletion(this._composerDataService.getComposerDataIfLoaded(ue)?.workspaceIdentifier) && (this._agentHostService.prewarmSession(ue, "focus"), this._prewarmLegacyExecHosts("focus"));
        }, zsI);
      })), this._goalReconciler = this._register(new Tef({
        getSnapshot: ue => this._getGoalReconciliationSnapshot(ue),
        dispatchGoalContinuation: async ({
          conversationId: ue,
          candidate: pe,
          abortController: me
        }) => {
          const fe = this._composerDataService.getHandleIfLoaded(ue);
          fe !== void 0 && (await this._runGoalContinuationAction(Yp(), fe, pe, me));
        },
        onError: (ue, pe) => {
          this._structuredLogService.error("composer", "Goal continuation reconciliation failed", pe instanceof Error ? pe : new Error(String(pe)), {
            composerId: ue
          });
        }
      })), this._initializePullRequestTemplateContext(), this._register(this._reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => kR()],
        onChange: () => this._autorunSettingsChangeEmitter.fire()
      })), this._register(this._reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => this._reactiveStorageService.applicationUserPersistentStorage.composerState.yoloCommandAllowlist, () => this._reactiveStorageService.applicationUserPersistentStorage.composerState.mcpAllowedTools, () => this._reactiveStorageService.applicationUserPersistentStorage.composerState.webFetchDomainAllowlist, () => this._reactiveStorageService.applicationUserPersistentStorage.composerState.useLegacyTerminalTool, () => this._reactiveStorageService.applicationUserPersistentStorage.composerState.modes4?.find(ue => ue.id === "agent")?.autoRun ?? !1, () => this._reactiveStorageService.applicationUserPersistentStorage.composerState.modes4?.find(ue => ue.id === "agent")?.fullAutoRun ?? !1, () => this._reactiveStorageService.applicationUserPersistentStorage.composerState.modes4?.find(ue => ue.id === "agent")?.smartModeAutoRun ?? !1, () => this._reactiveStorageService.applicationUserPersistentStorage.composerState.smartAllowlistEnabled],
        onChange: () => this._permissionsSettingsChangeEmitter.fire()
      })), this._sandboxSupportedObservable = this._register(tp(this._storageService, "sandboxSupported")), this._sandboxNetworkDefaultObservable = this._register(tp(this._storageService, "sandboxNetworkDefault")), this._sandboxAutoRunSettingEnabledObservable = this._register(tp(this._storageService, "sandboxAutoRunSettingEnabled")), this._agentReadBoundaryObservable = this._register(tp(this._storageService, "agentReadBoundary")), this._agentReadAllowlistObservable = this._register(tp(this._storageService, "agentReadAllowlist")), this._sandboxSupportedObservable.recomputeInitiallyAndOnChange(this._store, () => this._permissionsSettingsChangeEmitter.fire()), this._sandboxNetworkDefaultObservable.recomputeInitiallyAndOnChange(this._store, () => this._permissionsSettingsChangeEmitter.fire()), this._sandboxAutoRunSettingEnabledObservable.recomputeInitiallyAndOnChange(this._store, () => this._permissionsSettingsChangeEmitter.fire()), this._agentReadBoundaryObservable.recomputeInitiallyAndOnChange(this._store, () => this._permissionsSettingsChangeEmitter.fire()), this._agentReadAllowlistObservable.recomputeInitiallyAndOnChange(this._store, () => this._permissionsSettingsChangeEmitter.fire());
      const ae = () => this._requestContextSnapshots.invalidateAll();
      this._register(this._permissionsSettingsChangeEmitter.event(ae)), this._register(this._autorunSettingsChangeEmitter.event(ae)), this._register(this._composerEffectiveAllowlistService.onDidChangePermissionsFile(ae)), this._register(this._composerEventService.onDidChangeUnifiedMode(ae)), this._register(this._composerEventService.onDidChangeAgentApprovalMode(ae)), this._register(this._reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => this._reactiveStorageService.applicationUserPersistentStorage.composerState.isWebSearchToolEnabled3, () => this._reactiveStorageService.applicationUserPersistentStorage.composerState.isWebFetchToolEnabled, () => this._reactiveStorageService.applicationUserPersistentStorage.lastBrowserConnectionMode],
        onChange: ae
      })), this._register(this._reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => Jc(this._composerDataService.loadedComposers.ids), () => Jc(this._composerDataService.loadedComposers.ids).map(ue => {
          const pe = this._composerDataService.getHandleIfLoaded(ue);
          return pe ? this._composerDataService.getComposerData(pe)?.isNAL : void 0;
        }), () => Jc(this._composerDataService.loadedComposers.ids).map(ue => {
          const pe = this._composerDataService.getHandleIfLoaded(ue);
          return pe ? this._composerDataService.getComposerData(pe)?.workspaceIdentifier?.id : void 0;
        })],
        onChange: ({
          deps: [ue]
        }) => {
          const pe = new Set(ue),
            me = this._workspaceContextService.getWorkspace().id;
          for (const fe of ue) {
            const be = this._composerDataService.getHandleIfLoaded(fe),
              ge = be ? this._composerDataService.getComposerData(be) : void 0,
              _e = ge?.isNAL === !0,
              Ee = Wus({
                isGlass: !!this._environmentService.isGlass,
                currentWorkspaceId: me,
                composerWorkspaceIdentifier: ge?.workspaceIdentifier
              });
            if (_e && !this._composerIdToDisposables.has(fe)) {
              const ye = new Pt();
              this._composerIdToDisposables.set(fe, ye);
              try {
                this._setupComposerWorktreeListener(fe, ye), ye.add(this._dispatchPendingCompletionsOnStatusChange(fe));
              } catch (Te) {
                throw this._composerIdToDisposables.deleteAndDispose(fe), Te;
              }
            }
            _e && Ee && this._backgroundWorkService.hasPendingCompletions(fe) && (this.cancelIdleHooks(fe), this._maybeDispatchBackgroundCompletions(fe));
          }
          for (const fe of this._composerIdToDisposables.keys()) pe.has(fe) || (this._composerIdToDisposables.deleteAndDispose(fe), this._setResourceAccessor(fe, void 0), this._composerIdToExecRouting.deleteAndDispose(fe), this._composerIdToWaitingObservable.delete(fe), this._composerIdToInteractionUpdatesEmitter.deleteAndDispose(fe), this._pendingOptimisticUpdatesByComposerId.delete(fe), this._pendingAwaitTaskIdsByComposerId.delete(fe), this._goalReconciler.cancel(fe), this._backgroundWorkService.clearComposerCompletionState(fe));
          for (const fe of [...this._composerIdToInteractionUpdatesEmitter.keys()]) pe.has(fe) || this._composerIdToInteractionUpdatesEmitter.deleteAndDispose(fe);
          for (const fe of this._pendingOptimisticUpdatesByComposerId.keys()) pe.has(fe) || this._pendingOptimisticUpdatesByComposerId.delete(fe);
        },
        runNowToo: !0
      })), this._initializeIdeStateFileCache(), this._register(this._aiFileInfoService.onDidChangeIdeEditorsState(ue => {
        this._updateIdeStateFileCache(ue);
      })), this._register(this._fileService.onDidFilesChange(ue => {
        for (const pe of this._ideStateFileCache.keys()) {
          const me = this._workspaceContextService.resolveRelativePath(pe);
          ue.affects(me) && this._ideStateFileCache.set(pe, this._processFileForCache(pe));
        }
      })), this._register(this._backgroundWorkService.onDidEnqueueCompletion(({
        composerId: ue
      }) => {
        this.cancelIdleHooks(ue), this._maybeDispatchBackgroundCompletions(ue);
      })), this._cursorAgentHostEnablementService.isCursorAgentHostEnabled() || (this._register(this._backgroundWorkService.backgroundWorkItems.event(() => {
        this._syncBackgroundShellComposerPins();
      })), this._syncBackgroundShellComposerPins()), this._register(this._composerEventService.onDidDeleteComposer(({
        composerId: ue
      }) => {
        this._goalReconciler.cancel(ue), this._pendingFocusPrewarmComposerId === ue && (this._pendingFocusPrewarm.clear(), this._pendingFocusPrewarmComposerId = void 0), this._agentHostService.deleteSession(new QRi({
          sessionId: ue
        }).toBinary()).catch(pe => {
          this._structuredLogService.warn("composer", "Failed to delete the agent host session of a deleted composer", {
            composerId: ue,
            error: String(pe)
          });
        });
      }));
      const de = ue => {
        ue || this._goalReconciler.cancelAll();
      };
      this._cursorAuthenticationService.addLoginChangedListener(de), this._register({
        dispose: () => this._cursorAuthenticationService.removeLoginChangedListener(de)
      });
    }
    get _composerViewsService() {
      return this._instantiationService.invokeFunction(t => t.get(Uy));
    }
    async _initializePullRequestTemplateContext() {
      if (this._pathToPullRequestTemplateFile = void 0, this._pathToPullRequestTemplateDir = void 0, !(this._workspaceContextService.getWorkspace().folders.length > 1)) {
        for (const t of LsI) {
          const e = this._workspaceContextService.resolveRelativePath(t);
          if (await this._composerFileService.exists({
            uri: e,
            composerData: void 0
          })) {
            this._pathToPullRequestTemplateFile = t;
            return;
          }
        }
        for (const t of OsI) {
          const e = this._workspaceContextService.resolveRelativePath(t);
          if (!(!(await this._composerFileService.exists({
            uri: e,
            composerData: void 0
          })) || !(await this._composerFileService.resolve({
            uri: e,
            composerData: void 0,
            options: {
              resolveMetadata: !0
            }
          })).isDirectory)) {
            this._pathToPullRequestTemplateDir = t;
            return;
          }
        }
      }
    }
    async _getLastTurnUserMessageId(t, e, n) {
      if (!n.turns || n.turns.length === 0) return;
      const i = n.turns.at(-1);
      if (!(!i || i.length === 0)) try {
        const r = new UD(this._storageService, e),
          s = await r.getBlob(t, i);
        if (!s) return;
        const o = vW.fromBinary(s);
        if (o.turn.case !== "agentConversationTurn") return;
        const a = o.turn.value.userMessage;
        if (!a || a.length === 0) return;
        const l = await r.getBlob(t, a);
        return l ? Qk.fromBinary(l).messageId : void 0;
      } catch {
        return;
      }
    }
    _getGoalReconciliationCandidate(t, e = "idle-reconciliation") {
      const n = this._getGoalReconciliationSnapshot(t.composerId, e);
      return n === void 0 ? void 0 : wef(n);
    }
    _getGoalReconciliationSnapshot(t, e = "idle-reconciliation") {
      const n = this._composerDataService.getHandleIfLoaded(t);
      if (n === void 0) return;
      const i = this._composerDataService.getComposerData(n),
        r = pKi(i);
      if (i?.isNAL !== !0 || i.isArchived === !0 || r || (i.queueItems?.length ?? 0) > 0 || e === "idle-reconciliation" && (i.status === "generating" || i.chatGenerationUUID !== void 0 || i.conversationActionManager !== void 0 || this._completionDispatchInFlightComposerIds.has(t))) return;
      const s = i.conversationState,
        o = s?.goalState;
      if (o !== void 0 && !(this._backgroundWorkService.getComposerBackgroundWork(t).some(a => a.kind !== "shell") || this._composerDataService.getIsBlockingUserDecision(n) || this._backgroundWorkService.hasPendingCompletions(t))) return {
        conversationId: t,
        agentSessionId: i.agentSessionId?.trim() || void 0,
        goalState: o,
        pendingToolCallMessages: s.pendingToolCalls ?? [],
        featureEnabled: this._experimentService.checkFeatureGate("agent_goal_continuation", {
          disableExposureLog: e === "completion-announcement"
        })
      };
    }
    willContinueGoalAfterTurn(t) {
      const e = this._composerDataService.getHandleIfLoaded(t);
      return e !== void 0 && this._getGoalReconciliationCandidate(e, "completion-announcement") !== void 0;
    }
    async _collectUnconfirmedHumanMessages(t) {
      const {
          ctx: e,
          composerHandle: n,
          lastTurnUserMessageId: i,
          excludeBubbleId: r
        } = t,
        s = n.data.fullConversationHeadersOnly;
      let o = 0;
      if (i !== void 0) {
        for (let l = s.length - 1; l >= 0; l--) if (s[l].bubbleId === i || s[l].serverBubbleId === i) {
          o = l + 1;
          break;
        }
      }
      const a = [];
      for (let l = o; l < s.length; l++) {
        const c = s[l];
        if (!c || c.bubbleId === r || !eTi(c) || gzt(c)) continue;
        const u = this._composerDataService.getComposerBubble(n, c.bubbleId);
        if (!u) continue;
        const d = await this.buildComposerSelectedContext(e, n, {
          bubble: u
        });
        a.push({
          bubble: u,
          selectedContext: d
        });
      }
      return a;
    }
    async _ensureSubmitHumanBodiesLoaded(t, e, n) {
      const {
          fullConversationHeadersOnly: i,
          conversationMap: r
        } = e.data,
        s = KMe(n) ? 1 : 2,
        o = [];
      let a = 0;
      for (let l = i.length - 1; l >= 0 && a < s; l--) {
        const c = i[l];
        if (c.type !== qr.HUMAN || N9t(c.bubbleId) || N9t(c.serverBubbleId)) continue;
        a++;
        const u = r[c.bubbleId];
        (u === void 0 || u.isPlaceholder === !0) && o.push(c.bubbleId);
      }
      o.length > 0 && (await this._composerDataService.ensureBubbleBodies(e, o, BFe(t)));
    }
    _snapshotHumanMessageCheckpoints(t) {
      const e = new Map(),
        n = this._composerDataService.getComposerData(t);
      if (!n) return e;
      for (const i of n.fullConversationHeadersOnly) {
        if (i.type !== qr.HUMAN) continue;
        const r = n.conversationMap[i.bubbleId];
        if (!r) continue;
        const s = {
          conversationState: r.conversationState,
          checkpointId: r.checkpointId
        };
        e.set(i.bubbleId, s);
      }
      return e;
    }
    _restoreHumanMessageCheckpoints(t, e, n) {
      for (const i of e) {
        if (i.type !== qr.HUMAN) continue;
        const r = t[i.bubbleId];
        if (!r) continue;
        const s = n.get(i.bubbleId);
        s && (t[i.bubbleId] = {
          ...r,
          conversationState: s.conversationState,
          checkpointId: s.checkpointId ?? r.checkpointId
        });
      }
    }
    _initializeIdeStateFileCache() {
      const t = this._aiFileInfoService.getLastIdeEditorsState();
      t && this._updateIdeStateFileCache(t);
    }
    _updateIdeStateFileCache(t) {
      if (!t) {
        this._ideStateFileCache.clear();
        return;
      }
      const e = [...(t.visibleFiles ?? []), ...(t.recentlyViewedFiles ?? [])],
        n = new Set();
      for (const i of e) i.relativePath && (n.add(i.relativePath), this._ideStateFileCache.has(i.relativePath) || this._ideStateFileCache.set(i.relativePath, this._processFileForCache(i.relativePath)));
      for (const i of this._ideStateFileCache.keys()) n.has(i) || this._ideStateFileCache.delete(i);
    }
    async _processFileForCache(t, e) {
      const n = this._remoteAgentService.getConnection() !== null,
        i = this._workspaceContextService.resolveRelativePath(t);
      if (!(await this._composerFileService.exists({
        uri: i,
        composerData: void 0,
        traceParent: e
      }))) return;
      const s = iR(i, !0, n),
        o = await this._getFileLineCount(i);
      let a;
      const l = JCt(t);
      if (l) {
        const c = this._terminalService.getInstanceFromId(l.id);
        if (c) {
          const u = c.capabilities.get(2);
          u?.executingCommand && (a = u.executingCommand.trim());
        }
      }
      return new Qgn({
        path: s,
        relativePath: t,
        totalLines: o,
        activeCommand: a
      });
    }
    _dispatchPendingCompletionsOnStatusChange(t) {
      return this._reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => this._composerDataService.loadedComposers.getById(t)?.status],
        onChange: ({
          deps: [e]
        }) => {
          e !== "generating" && this._backgroundWorkService.hasPendingCompletions(t) && (this.cancelIdleHooks(t), this._maybeDispatchBackgroundCompletions(t));
        }
      });
    }
    _setupComposerWorktreeListener(t, e) {
      if (this._store.isDisposed || !ws(() => this._composerDataService.loadedComposers.byId[t])) return at.None;
      e ??= new Pt();
      const i = this._remoteAgentService.getConnection() !== null,
        r = k => {
          const w = k?.gitWorktree ?? k?.reservedWorktree;
          return {
            worktreePath: w?.worktreePath,
            mainWorktreePath: w?.mainWorktreePath
          };
        },
        s = k => {
          const w = k?.workspaceIdentifier;
          if (w === void 0) return;
          const T = this._workspaceMetadataService.getMetadata(w)?.paths;
          if (T !== void 0 && T.length > 0) return T.map(I => iR(I.uri, !0, i));
          if (Kl(w)) return [iR(w.uri, !0, i)];
        },
        o = k => {
          const w = this._workspaceContextService.getWorkspace();
          return vRb({
            hasComposerData: k !== void 0,
            worktreePath: r(k).worktreePath,
            hasFolderPin: hKi(k?.workspaceIdentifier),
            isPinnedElsewhere: !!this._environmentService.isGlass && hKi(k?.workspaceIdentifier) && k?.workspaceIdentifier?.id !== w.id,
            pinnedWorkspacePaths: s(k),
            liveWorkspaceFolderPaths: w.folders.map(T => iR(T.uri, !0, i))
          });
        },
        a = (k, w, T, I) => {
          if (!rR().isInternalUser) return;
          const A = this._workspaceContextService.getWorkspace(),
            P = A.folders.length;
          if (!(k === "workspaceFoldersChanged" || w === void 0 || w.length === 0 || P === 0)) return;
          const N = hKi(T.workspaceIdentifier),
            O = !!this._environmentService.isGlass && N && T.workspaceIdentifier?.id !== A.id,
            U = w === void 0 ? "deferred" : w.length === 0 ? "empty" : "resolved",
            j = I === void 0 ? void 0 : {
              addedCount: I.added.length,
              removedCount: I.removed.length,
              changedCount: I.changed.length
            },
            $ = {
              composerId: t,
              trigger: k,
              isGlass: !!this._environmentService.isGlass,
              isRemote: i,
              currentWorkspaceId: A.id,
              composerWorkspaceId: T.workspaceIdentifier?.id,
              hasFolderPin: N,
              isPinnedElsewhere: O,
              hasWorktreePath: r(T).worktreePath !== void 0,
              routingState: S.state.kind,
              currentWindowFolderPathCount: P,
              pinnedWorkspacePathCount: s(T)?.length,
              resolvedWorkspacePathCount: w?.length,
              resolutionOutcome: U,
              workspaceFolderChange: j
            };
          Pke({
            category: "composer.workspacePaths",
            message: "Composer agent workspace path rebuild",
            level: w?.length === 0 ? "warning" : "info",
            data: $
          }), k !== "initial" && w?.length === 0 && (N || $.hasWorktreePath || P > 0) && mv(new Error("Composer agent workspace paths resolved to none"), {
            captureContext: {
              fingerprint: ["composer-agent-workspace-paths-none"],
              tags: {
                client_error_type: "composer_agent_workspace_paths_none",
                trigger: k,
                is_glass: String(!!this._environmentService.isGlass),
                is_remote: String(i),
                has_folder_pin: String(N),
                is_pinned_elsewhere: String(O),
                routing_state: S.state.kind
              },
              extra: $
            }
          });
        },
        l = () => {
          const k = this._composerEffectiveAllowlistService.getEffectiveTerminalAllowlist().map(be => `Shell(${be})`),
            w = this._composerEffectiveAllowlistService.getEffectiveMcpAllowlist().map(be => `Mcp(${be})`),
            T = (this._reactiveStorageService.applicationUserPersistentStorage.composerState.webFetchDomainAllowlist ?? []).map(be => `WebFetch(${be})`),
            I = this._composerEffectiveAllowlistService.isDashboardTerminalAllowlistOverriddenByPermissionsFile(),
            A = this._composerModesService.getComposerAutoRun(t),
            M = this._composerModesService.getComposerFullAutoRun(t) && !this._composerEffectiveAllowlistService.shouldPermissionsFileConstrainUnrestrictedMode(),
            N = this._composerModesService.getComposerUnifiedMode(t) === "chat",
            U = this._composerDataService.getComposerDataIfLoadedReactive(t)?.subagentInfo?.parentComposerId !== void 0,
            j = N && !U,
            $ = N && U;
          let H;
          M && !j ? H = "unrestricted" : A ? H = "allowlist" : (k.length = 0, w.length = 0, T.length = 0, H = "ask-every-time");
          const W = this._sandboxSupportedObservable.get() ?? !1,
            z = this._sandboxNetworkDefaultObservable.get() ?? "user_config_with_defaults",
            K = this._sandboxAutoRunSettingEnabledObservable.get() ?? !0,
            G = this._reactiveStorageService.applicationUserPersistentStorage.composerState.useLegacyTerminalTool ?? !1,
            Y = H === "allowlist" && A,
            Q = kR(),
            X = Q.sandboxingControls?.sandboxing === "disabled",
            ee = K || Q.isAdminControlled,
            te = W && Y && ee && !G && !X,
            ie = z === "allow_all",
            re = z === "user_config_only",
            se = this._experimentService.checkFeatureGate("sandbox_read_control_portal", {
              disableExposureLog: !0
            }),
            oe = se ? this._composerEffectiveAllowlistService.getSandboxJsonReadBoundary() ?? this._agentReadBoundaryObservable.get() ?? "system" : "system",
            le = this._composerEffectiveAllowlistService.getSandboxJsonReadAllowlist() ?? this._agentReadAllowlistObservable.get() ?? [],
            {
              agentReadBoundary: ce,
              readAllowlistEntries: ae,
              additionalReadPaths: de
            } = sa0({
              localReadBoundary: oe,
              localReadAllowlist: le,
              adminReadBoundary: se ? Q.adminSandboxReadBoundary : void 0,
              adminReadAllowlistPaths: Q.adminSandboxReadAllowlistPaths,
              adminAllowUserOverrideReadAllowlist: Q.adminSandboxAllowUserOverrideReadAllowlist
            });
          let ue;
          j || $ ? ue = {
            type: "workspace_readonly",
            networkAccess: ie,
            skipStatsigDefaults: re,
            readBoundary: ce,
            additionalReadPaths: de
          } : te ? ue = {
            type: "workspace_readwrite",
            networkAccess: ie,
            skipStatsigDefaults: re,
            readBoundary: ce,
            additionalReadPaths: de
          } : ue = {
            type: "insecure_none"
          };
          const pe = [...k, ...w, ...T, ...ae],
            me = [],
            fe = this._experimentService.checkFeatureGate("smart_allowlist_required", {
              disableExposureLog: !1
            }) && (this._reactiveStorageService.applicationUserPersistentStorage.composerState.smartAllowlistEnabled ?? !0);
          return {
            allow: pe,
            deny: me,
            approvalMode: H,
            readBoundary: ce,
            userSandboxDataFolderName: this._composerEffectiveAllowlistService.getUserSandboxDataFolderName(),
            userConfiguredPolicy: ue,
            smartAllowlistEnabled: fe,
            dashboardTerminalAllowlistOverriddenByPermissionsFile: I
          };
        },
        c = new Ze();
      e.add(c);
      let u = JSON.stringify(l()),
        d = !1;
      const h = () => {
        d || (d = !0, setTimeout(() => {
          d = !1;
          const k = l(),
            w = JSON.stringify(k);
          w !== u && (u = w, c.fire(k));
        }, 0));
      };
      e.add(this._permissionsSettingsChangeEmitter.event(h)), e.add(this._autorunSettingsChangeEmitter.event(h)), e.add(this._composerEffectiveAllowlistService.onDidChangePermissionsFile(h)), e.add(this._experimentService.onDidChangeGates(k => {
        (!k.changedGates || k.changedGates.has("sandbox_read_control_portal")) && h();
      })), e.add(this._composerEventService.onDidChangeUnifiedMode(k => {
        k.composerId === t && h();
      })), e.add(this._composerEventService.onDidChangeAgentApprovalMode(k => {
        (k.composerId === t || Sfv({
          composerDataService: this._composerDataService,
          composerId: t,
          ancestorComposerId: k.composerId
        })) && h();
      }));
      const p = new uSl();
      this._composerIdToWaitingObservable.set(t, p.value);
      const f = e.add(new ei()),
        g = () => {
          S.state.kind === "pendingWorkspace" ? f.value || (f.value = p.createDelayedLease(2e3)) : f.clear();
        },
        _ = k => {
          const w = new Set(this._backgroundWorkService.getComposerBackgroundWork(t).filter(I => I.kind === "shell").map(I => I.id));
          if (w.size === 0 || e.isDisposed || this._cursorAgentHostEnablementService.isCursorAgentHostEnabled()) {
            k.dispose();
            return;
          }
          const T = e.add(new Pt());
          T.add(k), T.add(this._backgroundWorkService.backgroundWorkItems.event(I => {
            I.some(A => A.kind === "shell" && w.has(A.id)) || e.delete(T);
          }));
        },
        b = (k, w) => {
          const T = this._detachResourceAccessor(t);
          T !== void 0 && _(T);
          const I = S.state;
          if (I.kind === "pendingWorkspace") return;
          const A = this._composerDataService.loadedComposers.byId[t],
            M = ysI({
              isGlass: !!this._environmentService.isGlass,
              composerId: t,
              isProject: A?.isProject === !0,
              parentComposerId: A?.subagentInfo?.parentComposerId,
              subagentTypeName: A?.subagentInfo?.subagentTypeName
            }) === void 0 && ksI(!!this._environmentService.isGlass, k),
            N = I.provider.createRemoteAccessor(async U => {
              const j = await this._composerDataService.getComposerHandleById(t);
              if (!j) throw new Error(`[ComposerAgentService] Could not get composer handle for composerId: ${t}`);
              return await this._instantiationService.invokeFunction($ => $.get(xYt).handleApprovalRequest(j, U));
            }, async (U, j, $, H) => this._instantiationService.invokeFunction(W => W.get(Iw).handleElicitationRequest(U, j, $, H)), async U => {
              await this._instantiationService.invokeFunction(j => j.get(x2i).handleFileChange(t, U));
            }, {
              composerId: I.isCrossWorkbench ? void 0 : t,
              workspacePaths: k,
              worktreeMainPath: w,
              isGlassRoot: M
            }, () => Promise.resolve(l()), c.event, p, I.authority),
            O = WsI(t, N, this._instantiationService, this._gitContextService, this._composerDataService, this._scmService, this._workspaceContextService, this._composerModesService, this._composerEffectiveAllowlistService, this._experimentService, this._environmentService, this._composerLogService);
          this._setResourceAccessor(t, O), this.runIdleHooks(t);
        },
        y = (k, w) => {
          const T = this._composerDataService.loadedComposers.byId[t];
          if (T === void 0) return;
          S.refresh(T), g();
          const I = o(T);
          if (a(k, I, T, w), I === void 0) return;
          const A = r(T);
          b(I, A.mainWorktreePath);
        },
        S = this._instantiationService.createInstance(FGc, () => y("execRoutingWorkspaceResolved"));
      return this._composerIdToExecRouting.set(t, S), y("initial"), this._workspaceContextService.isDisposed || e.add(this._workspaceContextService.onDidChangeWorkspaceFolders(k => {
        y("workspaceFoldersChanged", k);
      })), e.add(this._reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => r(this._composerDataService.loadedComposers.getById(t)).worktreePath, () => r(this._composerDataService.loadedComposers.getById(t)).mainWorktreePath],
        onChange: ({
          deps: k,
          prevDeps: w
        }) => {
          k?.[0] === w?.[0] && k?.[1] === w?.[1] || y("worktreePathChanged");
        }
      })), e;
    }
    async waitForInFlightToolCalls(t) {
      const e = this._composerIdToAccessor.get(t);
      if (e) return e.waitForInFlightToolCalls();
    }
    async waitForOtherInFlightToolCalls(t, e) {
      const n = this._composerIdToAccessor.get(t);
      if (n) return n.waitForOtherInFlightToolCalls(e);
    }
    async flushTranscriptForConversation(t) {
      await this._agentService.flushTranscriptForConversation(t);
    }
    _gatherCodeSelections(t) {
      return t.selections.map(n => {
        const i = st.revive(n.uri),
          r = this._workspaceContextService.asRelativePath(i),
          s = n.rawText || n.text || "";
        if (!s) return;
        const o = Math.min(n.range.selectionStartLineNumber, n.range.positionLineNumber),
          a = Math.max(n.range.selectionStartLineNumber, n.range.positionLineNumber),
          l = n.range.selectionStartColumn ?? 1,
          c = n.range.positionColumn ?? 1;
        return new $Bt({
          content: s,
          path: i.fsPath,
          relativePath: typeof r == "string" ? r : void 0,
          range: new i6e({
            start: new kY({
              line: o,
              column: l
            }),
            end: new kY({
              line: a,
              column: c
            })
          })
        });
      }).filter(n => n !== void 0);
    }
    async _gatherPlans(t, e) {
      var n = [];
      try {
        const s = CK(n, Oy(t.withName("gatherPlans"))),
          a = (e.fileSelections ?? []).filter(c => st.revive(c.uri).scheme === Mt.cursorPlan);
        return a.length === 0 ? [] : (await Promise.all(a.map(async c => {
          try {
            const u = st.revive(c.uri),
              h = (await this._composerFileService.readFile({
                uri: u,
                composerData: void 0
              })).value.toString();
            if (!h) return;
            const p = u.path.replace(/^\//, "") || "plan.md",
              f = h.split(`
`),
              g = f.length,
              _ = (f[f.length - 1]?.length ?? 0) + 1;
            return new $Bt({
              content: h,
              path: u.toString(),
              relativePath: p,
              range: new i6e({
                start: new kY({
                  line: 1,
                  column: 1
                }),
                end: new kY({
                  line: g,
                  column: _
                })
              })
            });
          } catch (u) {
            this._composerLogService.error(`[composer] Error gathering plan: ${u}`);
            return;
          }
        }))).filter(c => c !== void 0);
      } catch (s) {
        var i = s,
          r = !0;
      } finally {
        Wee(n, i, r);
      }
    }