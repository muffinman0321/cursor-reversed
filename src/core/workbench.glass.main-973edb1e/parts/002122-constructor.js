constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M, N, O, U, j, $, H, W, z, K, G, Y, Q, X, ee, te, ie, re) {
          super(), this.aiService = t, this.configurationService = e, this.composerDataService = n, this.backgroundWorkService = i, this.selectedContextService = r, this.experimentService = s, this.structuredLogService = o, this.metricsService = a, this.notificationService = l, this.openerService = c, this.storageService = u, this.cacheStorageService = d, this.workspaceContextService = h, this.workspaceCollectionService = p, this.workspacesService = f, this.workspaceMetadataService = g, this.instantiationService = _, this.commandService = b, this.fileService = y, this.cursorServerUrlWarmupService = S, this.cursorAuthenticationService = k, this.reactiveStorageService = w, this.productService = T, this.cloudMcpOAuthLoopbackService = I, this.artifactCacheService = A, this.videoAnnotationService = P, this.cloudAgentVoiceCallsService = M, this.cloudAgentStorageService = N, this._cloudAgentCacheService = O, this.modelConfigService = U, this.mcpWellKnownDetectionService = j, this.analyticsService = $, this.pullRequestRepositoryService = H, this.prLifecycleStore = W, this.hostService = z, this.branchMetadataService = K, this.cursorCommandsService = G, this.cursorIgnoreService = Y, this.cloudEnvironmentLogService = Q, this.aiConnectRequestService = X, this.cloudCatalogService = ee, this.pathService = te, this.cursorCredsService = ie, this.cloudWorkspaceFileSearch = re, this._cloudAgents = [], this._updatesStreamHealthy = !1, this._updatesStreamConsecutiveFailures = 0, this._updatesStreamConsecutiveServerDrops = 0, this._updatesStreamLoopRunning = !1, this._updatesStreamBenignAbort = !1, this._updatesStreamAuthRejected = !1, this._updatesStreamTokenChangedDuringAttach = !1, this._admittedServerStatuses = new Map(), this._updatesStreamPatchOverlays = new Map(), this._conversationLivenessReconcileLastAtMs = new Map(), this._updatesStreamReconcilePending = !1, this._listedRowRefetches = new Map(), this._listedRowRefetchPending = !1, this._updatesStreamReconcileRefreshesInFlight = 0, this._updatesStreamDivergenceSuppressedUntilMs = 0, this._nonDurableOptimisticAgentIds = new Set(), this._persistedStartIdentityBcIds = new Set(), this._cacheSaveScheduler = this._register(new Wu(() => this._writePendingCache(), $Yt.CACHE_SAVE_DELAY_MS)), this._dirtyAgentHeaderIds = new Set(), this._dirtyAgentHeaderFlush = this._register(new Wu(() => this._flushDirtyAgentHeaders(), 0)), this._pendingCreationAttachmentsByQueueItemId = new Map(), this._onDemandDisplayedCloudAgentIds = new Set(), this._loadableSubagents = new Map(), this._loadableSubagentHeaders = new Sjf(se => this._onDidChangeCloudSubagentHeaderIdentity.fire(se)), this._projectWorkerStatusSeededHeaderIds = new Set(), this._projectWorkerStatusProjectionById = new Map(), this._retiredLoadableSubagents = new Set(), this._isEvictingRetiredLoadableSubagents = !1, this._rowDerivedHeaderFields = new WeakMap(), this._projectedCloudSubagentStatus = new Map(), this._projectedCloudSubagentTitle = new Map(), this._cloudSubagentWakeupHydration = new Map(), this._sideChatChildrenRefreshedParents = new Set(), this._armedCloudTaskCallIds = new Set(), this._notedProjectWorkerDispatchIds = new Set(), this._inFlightLoadableSubagentFetches = new Map(), this._pendingLoadableSubagentFetches = new Map(), this._cloudListAuthenticationIdentityGeneration = 0, this._isFetching = !1, this._refreshQueuedWhileFetching = !1, this._initialRefreshDeferred = new df(), this.whenInitialRefreshComplete = this._initialRefreshDeferred.p, this._hasServerAgentList = !1, this._generatingOnlyFromCachedList = new Set(), this._agentHeaders = new aa([]), this.agents = this._agentHeaders, this._pinnedAgentIds = new aa([]), this.pinnedAgentIds = this._pinnedAgentIds, this._pinnedAgentCountSampler = this._register(new JE()), this._serverPinnedBcIds = [], this._pinMutationGeneration = 0, this._showArchivedCloudAgents = !1, this._pinSyncAbortController = new AbortController(), this._latestPinOperationByBcId = new Map(), this._pendingPinOverrides = new Map(), this._pinMutationSequencer = new pAe(), this._onDidArchiveAgent = this._register(new Ze()), this.onDidArchiveAgent = this._onDidArchiveAgent.event, this._onDidUnarchiveAgent = this._register(new Ze()), this.onDidUnarchiveAgent = this._onDidUnarchiveAgent.event, this._onDidChangeAgentEventSubscriptions = this._register(new Ze()), this.onDidChangeAgentEventSubscriptions = this._onDidChangeAgentEventSubscriptions.event, this._onDidChangeCloudSubagentHeaderIdentity = this._register(new Ze()), this.onDidChangeCloudSubagentHeaderIdentity = this._onDidChangeCloudSubagentHeaderIdentity.event, this._onDidChangeCloudSubagentHeaderLineage = this._register(new Ze()), this.onDidChangeCloudSubagentHeaderLineage = this._onDidChangeCloudSubagentHeaderLineage.event, this._onDidChangeCloudAgentApprovals = this._register(new Ze()), this.onDidChangeCloudAgentApprovals = this._onDidChangeCloudAgentApprovals.event, this._onDidEndCloudAgentTurn = this._register(new Ze()), this.onDidEndCloudAgentTurn = this._onDidEndCloudAgentTurn.event, this._onDidCompleteCloudAgentEdit = this._register(new Ze()), this.onDidCompleteCloudAgentEdit = this._onDidCompleteCloudAgentEdit.event, this._pendingArchiveOverrides = new Map(), this._pendingReadOverrides = new Map(), this._pendingPublishedRepoUrls = new Map(), this._archiveOperationIds = new Map(), this._archiveOperationChains = new Map(), this._sideChatSyncStates = new Map(), this._sideChatSyncStatesLoaded = !1, this._sideChatSyncStateGeneration = 0, this._sideChatSyncReconciliations = new Set(), this._loadedComposers = Fif(), this._debugFailNextFollowupSubmit = new Set(), this._projectSteeringGateExposureLogged = !1, this._queueItemEditingSequencer = new HOe(), this._followupAdmissionSequencer = new HOe(), this._queueItemEditLeases = new Map(), this._queueItemEditLeaseTimers = this._register(new ua()), this._debugStreamErrorReplayTimers = this._register(new ua()), this._agentRecords = new Map(), this._inFlightCloudAgentLoadPipelines = new Map(), this._pendingCloudAgentLoadWaiters = new Map(), this._cloudAgentLoadSettleDeadlineMs = EWf, this._networkInitialStateWait = mwl, this._nextCloudAgentRenameRequestSequence = 0, this._loadableSubagentStatusPollCursor = 0, this._loadableSubagentOutagePoll = this._register(new ei()), this._loadableSubagentRowRefetches = new Set(), this._loadableSubagentRowRefetchPending = !1, this._loadableSubagentRowRefetchFailures = 0, this._loadableSubagentRowRefetchRetriesSpent = !1, this._loadableSubagentRowMovedRereads = new Map(), this._loadableSubagentRowRefetchTimer = this._register(new ei()), this._loadableSubagentRowRefetchGeneration = 0, this._loadableSubagentRowRefreshes = Promise.resolve(), this._cloudSubagentLeases = this._register(new N7f(se => this._reconcileLoadableSubagentHeaderStream(se))), this._headerLeasesSawUpdatesStreamArmed = !1, this._inFlightCloudAgentStreamAcquisitions = new Map(), this._releasedCloudSubagentStreamFacts = new Mv(SWf), this._reportedCloudRepoContextUrls = new Set(), this._followupComposeWakeThrottle = new k0l(), this._lastHydratedHeaderStateOffsetKeys = new Map(), this._register(this.storageService.onWillSaveState(() => this._cacheSaveScheduler.flush())), this._syncPinnedAgentIds(), this._pinnedAgentCountSampler.cancelAndSet(() => {
            this._reportPinnedAgentCount(this._pinnedAgentIds.value.length, !0);
          }, j8f), this.cloudEnvironmentLogService.setMachineLogAttachPredicate(se => {
            const oe = this._findKnownCloudAgent(se);
            if (oe === void 0) return !0;
            const le = Jgl(oe).kind;
            return le === "owner" || le === "unknown";
          }), this._register(On(() => {
            this._dropAllQueueEditLeases();
          })), this._register(On(() => {
            this._pinSyncAbortController.abort();
          })), this._cloudAgentListSnapshots = new A$f(this.cursorAuthenticationService.getTeamId()), this.cloudAgentListSnapshot = this._cloudAgentListSnapshots.snapshot, this._projectWorkerMembership = this._register(new oHf(this._cloudAgentListSnapshots, o, {
            getMinPollIntervalMs: () => this._updatesStreamHealthy ? this._updatesStreamConfigMs("membership_safety_poll_interval_ms") : this._updatesStreamConfigMs("membership_poll_interval_ms"),
            fetchWorkers: async (se, oe, le) => (await t.backgroundComposerSyncClient.listWorkersForManager(new jVa({
              managerBcId: se
            }), {
              signal: oe,
              headers: bh(le)
            })).memberships.filter(ae => ae.managerBcId === se).map(ae => ({
              workerBcId: ae.workerBcId,
              status: ae.status,
              spawnKind: ae.spawnKind
            })),
            setWorkerStatusSeed: (se, oe, le) => this._setProjectWorkerStatusSeed(se, oe, le),
            clearWorkerStatusSeeds: () => this._clearProjectWorkerStatusSeeds(),
            hydrateWorker: se => {
              this.ensureLoadableCloudSubagent(se);
            },
            isWorkerHydrated: se => this._findKnownCloudAgent(se) !== void 0,
            onMembershipChanged: se => this._onProjectMembershipChanged(se),
            incrementMetric: se => this.metricsService.increment(se)
          })), this._managerPrSource = this._register(new hHf(o, {
            getMinSafetyRefreshIntervalMs: () => this._updatesStreamConfigMs("safety_poll_interval_ms"),
            fetchPrs: async (se, oe) => (await (await t.backgroundComposerClient()).getBackgroundComposerInfo(new xqe({
              bcId: se,
              includeDiff: !1,
              descendantPrsAsRefs: !0
            }), {
              signal: oe
            })).composer?.prs ?? [],
            subscribeToMembership: (se, oe) => this.subscribeToProjectWorkerMembership(se, oe),
            seedScmMetadata: (se, oe) => this.pullRequestRepositoryService.getPullRequestMetadataBatch([...se], {
              callsite: "cloud_agent_pr_state",
              skipCache: oe?.skipCache
            }),
            subscribeToMetadataApplications: se => this.pullRequestRepositoryService.onDidApplyPullRequestMetadata(se),
            onDidChangeFocus: se => this.hostService.onDidChangeFocus(se),
            getPrLifecycle: se => this.prLifecycleStore.getLifecycle(se)
          })), this._agentPrewarmScheduler = this._register(new Jjf()), this._agentPrewarmReferences = this._register(new e$f(se => this._createAgentPrewarmReference(se), this._cloudAgentCacheService.onWillClearAll)), this._loadedAgentMap = new mjf(this._agentRecords, se => this._ensurePerAgent(se), fjf(this.experimentService)), this.agentProjectService = this._register(new Dkl({
            source: "cloud",
            storageService: this.storageService,
            allAgents: this._agentHeaders,
            storageKeys: {
              projects: Z8f,
              membership: J8f
            }
          })), this._register(this.experimentService.onDidChangeGates(se => {
            (se.changedConfigs === void 0 || se.changedConfigs.has(_Pi)) && (this._maybeStartCloudAgentUpdatesStream(), this._syncHeaderLeasesToUpdatesStreamArm(), this._refreshIfCloudAgentListQueryChanged());
          })), this._register(this.storageService.onDidChangeValue(1, Fki, this._store)(() => this._syncPinnedAgentIds())), this._register(this.storageService.onDidChangeValue(0, Hfs, this._store)(se => {
            se.external === !0 && this._reconcileStoredCloudMcpAuthResolution();
          })), this._register(rlt(se => {
            se.stage === "completed" && se.serverId !== void 0 && this._approvePendingCloudMcpAuthForCompletedOAuth(se.serverId);
          })), this._register(qaf(se => this._adoptWorkerWorkspaceRootFromMachine(se))), this._register(Rss(se => {
            if (!this._canFollowWorkerPlacement(se)) return;
            this._adoptWorkerWorkspaceRootFromMachine(se);
            const oe = this._findKnownCloudAgent(se);
            oe !== void 0 && this._followPrivateWorkerWorkspaceRoot(oe);
          })), this._backend = this._register(new jUf(_, o, this.modelConfigService, t, this.selectedContextService, this.instantiationService.invokeFunction(se => se.get(kr)), this._cloudAgentCacheService, this.storageService, {
            onWorkflowStatus: (se, oe, le) => this._handleWorkflowStatusFromStream(se, oe, le),
            onPinnedWorkerOffline: (se, oe) => this._getMutableAgentHeader(se)?.pinnedWorkerOffline?.set(oe),
            getAgentRowUpdatedAtMs: se => this._findKnownCloudAgent(se)?.rowUpdatedAtMs,
            getHydrationBackgroundComposerStatus: se => this._getCloudAgentStatus(se),
            getHydrationBackgroundComposerSource: se => this._cloudAgents.find(oe => oe.bcId === se)?.source ?? this.getAgentHeader(se)?.cloudSource,
            onInteractionUpdateFanout: (se, oe, le) => {
              Sm0({
                agentId: se,
                updateCase: oe.message.case,
                listenerCount: le,
                metricsService: this.metricsService,
                diagnosticLogger: this._createCloudAgentStreamUiDiagnosticLogger(se)
              });
            },
            onAgentName: (se, oe) => {
              const le = this._loadableSubagents.get(se);
              this._applyStreamedCloudAgentName(se, oe), this._noteStreamRowWrite(se, le);
            },
            onStreamOpen: se => this._snapshotTurnWindowForOpen(se),
            onInitialStateHydrated: (se, oe, le, ce) => this._seedHydrationFingerprintFromLoad(se, oe, le, ce),
            getHydrationSideChatSeedTurnCount: se => this._findKnownCloudAgent(se)?.sideChatInfo?.seedTurnCount,
            getHydrationParentAgentId: se => this._conversationParentAgentId(se, this.composerDataService.getHandleIfLoaded(se)),
            getHydrationTurnWindowSize: se => this._perAgentState(se)?.turnWindowSize,
            getHydrationTurnWindowLimit: se => this._perAgentState(se)?.turnWindowLimit,
            onHydrationTurnWindowLimitGrown: (se, oe) => {
              const le = this._perAgentState(se);
              le !== void 0 && (le.turnWindowLimit = Math.max(le.turnWindowLimit ?? 0, oe));
            },
            clientRowKeyHints: se => gIt(this.instantiationService, se)
          })), this._register(this.aiConnectRequestService.onDidChangeTransport(() => {
            this.aiConnectRequestService.isTransportLive() && (this._reconnectActiveStreamsAfterTransportChange(), this._projectWorkerMembership.reconnect());
          })), this._handleManager = this._register(_.createInstance(lEi, this._backend, () => {}, () => {}, this._loadedComposers)), this._cloudSubagentCompletionLedger = new G$f({
            loadRaw: () => dIi(this.storageService, Nfs, 0, this.cursorAuthenticationService.getCurrentAuthId()),
            saveRaw: se => Gss(this.storageService, Nfs, 0, 1, this.cursorAuthenticationService.getCurrentAuthId(), se),
            onSaveError: () => this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to persist cloud subagent completion ledger")
          }), this._pendingModelOverrides = new K$f({
            loadRaw: () => dIi(this.storageService, Lfs, 0, this.cursorAuthenticationService.getCurrentAuthId()),
            saveRaw: se => Gss(this.storageService, Lfs, 0, 1, this.cursorAuthenticationService.getCurrentAuthId(), se),
            onSaveError: () => this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to persist pending cloud model overrides")
          }), this._register(this.backgroundWorkService.onDidSettleCompletion(se => {
            this._recordCloudSubagentCompletionDelivery(se.conversationId, se.taskId, se.toolCallId);
          })), this._loadableSubagentStatusPoller = this._register(new pX(() => this._pollInProgressLoadableSubagentStatuses(), {
            focusedIntervalMs: gWf,
            unfocusedIntervalMs: vWf,
            maxIntervalMs: _Wf,
            focus: this.hostService,
            getErrorBackoffMs: se => zTt(se) ? hrl(se) ?? rIi : void 0,
            context: Ut
          })), this._prStatePoller = new Djf(t, o, this._cloudAgentCacheService, se => {
            const oe = this._perAgentState(se)?.loadedAgent;
            if (!oe) return;
            const le = this._cloudAgents.find(ce => ce.bcId === se);
            return {
              agentId: oe.agentId,
              pullRequestState: oe.pullRequestState,
              isDisposed: oe.isDisposed,
              knownPrUrl: this._getPrUrlForAgent(se),
              knownBranchName: le?.branchName,
              isProjectRoot: oe.header.isProject?.value === !0,
              applyResolvedPullRequestStates: ce => oe.updateResolvedPullRequestStates(ce),
              streamCoveredRowUpdatedAtMs: le !== void 0 && !DA(le.status) && this._updatesStreamHealthy && this._isCoveredByUpdatesStream(le) ? le.rowUpdatedAtMs : void 0
            };
          }, this.pullRequestRepositoryService, this.experimentService, (se, oe, le) => this._syncPullRequestStateToHeaderAndCloudAgents(se, oe, le)), this._register(this.cursorAuthenticationService.onDidChangeAccessToken(se => {
            this._updatesStreamAuthRejected = !1, this._updatesStreamTokenChangedDuringAttach = !0, this._handleCloudListAuthenticationChange(se), this._maybeStartCloudAgentUpdatesStream();
          })), this._initializeCloudListAuthenticationIdentity(), this._register(this.cursorAuthenticationService.onDidChangeTeamIds(() => {
            this._handleCloudListSelectedTeamChange();
          })), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
            deps: [() => this.reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamId],
            onChange: () => {
              this._handleCloudListSelectedTeamChange();
            }
          })), this._loadFromCache({
            deferProjectPersist: !0
          }), this.refresh().catch(se => {
            this.structuredLogService.error("background_composer", "CloudAgentRepository: Initial fetch failed", se instanceof Error ? se : void 0);
          }), this._register(this.hostService.onDidChangeFocus(() => {
            this._handleCloudAgentListPollingStateChange();
          })), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
            deps: [() => this.cursorAuthenticationService.isBackgroundComposerEnabled()],
            onChange: () => {
              this._handleCloudAgentListPollingStateChange();
            }
          })), this._resyncCloudAgentListPollTimer(), this._maybeStartCloudAgentUpdatesStream(), this._register(this.storageService.onDidChangeValue(-1, Txi, this._store)(() => {
            this.refresh().catch(se => {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: Refresh after sidebar settings change failed", {
                error: se instanceof Error ? se : void 0
              });
            });
          })), this._register(_4(Ut, () => {
            this._loadableSubagentStatusPoller.start(), this.agentProjectService.persistAll();
          })), this._register({
            dispose: () => {
              this._updatesStreamAbortController?.abort(), this._clearCloudAgentListPollTimer(), this._prStatePoller.dispose(), this._disposeAllAgentRecords();
            }
          });
        }
        get cloudLoadedCount() {
          return this._loadedComposers.ids.length;
        }
        get cloudActiveStreamCount() {
          return this._backend.activeStreams.size;
        }
        getCloudStreamDiagnostics() {
          const t = [];
          for (const [e, n] of this._agentRecords) n.loadableSubagentHeaderStreamConsumer !== void 0 && n.loadedAgent === void 0 && t.push(e);
          return {
            total: this._backend.activeStreams.size,
            headerOnlyIds: t,
            updatesStreamArmed: this._isUpdatesStreamArmed(),
            updatesStreamHealthy: this._updatesStreamHealthy
          };
        }
        _isUpdatesStreamArmed() {
          return this._updatesStreamLoopRunning && this._isCloudAgentUpdatesStreamEnabled() && this._isCloudAgentUpdatesStreamWanted();
        }
        _isCoveredByUpdatesStream(t) {
          return this._isUpdatesStreamArmed() && t.isOwnedByDifferentTeamMember !== !0;
        }
        _syncHeaderLeasesToUpdatesStreamArm() {
          const t = this._isUpdatesStreamArmed();
          if (t !== this._headerLeasesSawUpdatesStreamArmed) {
            this._headerLeasesSawUpdatesStreamArmed = t;
            for (const e of this._cloudSubagentLeases.idsWith("header")) this._reconcileLoadableSubagentHeaderStream(e);
          }
          this._syncLoadableSubagentOutagePoll?.();
        }
        _reconnectActiveStreamsAfterTransportChange() {
          for (const [t, e] of this._backend.activeStreams) e.isStreamLoopExited?.() ? this._recoverLoadedAgentStreamIfNeeded(t, "transport_change") : e.isTerminalParked?.() !== !0 && e.requestReconnect();
        }
        setNetworkInitialStateWaitForTests(t) {
          this._networkInitialStateWait = t;
        }
        _ensurePerAgent(t) {
          let e = this._agentRecords.get(t);
          return e || (e = new DWf(t), this._agentRecords.set(t, e)), e;
        }
        _perAgentState(t) {
          return this._agentRecords.get(t);
        }
        _snapshotTurnWindowForOpen(t) {
          const e = this._ensurePerAgent(t),
            n = RLf(this.experimentService);
          e.turnWindowSize = n, e.turnWindowLimit === void 0 && (e.turnWindowLimit = n), delete e.turnWindowPageInFlight;
        }
        _readPersistedMigratedPlanContent() {
          const t = this.storageService.get(wPi, 0);
          if (!t) return {};
          try {
            const e = JSON.parse(t);
            if (typeof e != "object" || e === null) return {};
            const n = {};
            for (const [i, r] of Object.entries(e)) {
              if (typeof r != "object" || r === null) continue;
              const s = {};
              for (const [o, a] of Object.entries(r)) typeof a == "string" && (s[o] = a);
              Object.keys(s).length > 0 && (n[i] = s);
            }
            return n;
          } catch {
            return {};
          }
        }
        _writePersistedMigratedPlanContent(t) {
          if (Object.keys(t).length === 0) {
            this.storageService.remove(wPi, 0);
            return;
          }
          this.storageService.store(wPi, JSON.stringify(t), 0, 1);
        }
        _getMigratedPlanContentForAgent(t) {
          const e = this._ensurePerAgent(t);
          if (!e.hasLoadedPersistedMigratedPlanContent) {
            const n = this._readPersistedMigratedPlanContent()[t];
            n !== void 0 && (e.migratedPlanContentByPlanId = new Map(Object.entries(n))), e.hasLoadedPersistedMigratedPlanContent = !0;
          }
          return e.migratedPlanContentByPlanId;
        }
        _persistMigratedPlanContentForAgent(t, e) {
          const n = this._perAgentState(t);
          n && (n.hasLoadedPersistedMigratedPlanContent = !0);
          const i = this._readPersistedMigratedPlanContent();
          e.size === 0 ? delete i[t] : i[t] = Object.fromEntries(e), this._writePersistedMigratedPlanContent(i);
        }
        _deletePersistedMigratedPlanContentForAgent(t) {
          const e = this._readPersistedMigratedPlanContent();
          e[t] !== void 0 && (delete e[t], this._writePersistedMigratedPlanContent(e));
        }
        _clearMigratedPlanContentForAgent(t, e) {
          const n = this._perAgentState(t);
          n?.migratedPlanContentByPlanId?.delete(e), n?.migratedPlanContentByPlanId?.size === 0 && delete n.migratedPlanContentByPlanId;
          const i = this._readPersistedMigratedPlanContent();
          i[t] !== void 0 && (delete i[t][e], Object.keys(i[t]).length === 0 && delete i[t], this._writePersistedMigratedPlanContent(i));
        }
        _newPrivateWorkerBranchGate(t, e, n, i) {
          if ((i ?? t?.privateWorkspaceIdentifier) !== void 0) return new t0l({
            composerDataHandle: e,
            workspaceFactory: n
          });
        }
        _setPrivateWorkerBranchGateForAgent(t, e) {
          this._ensurePerAgent(t).privateWorkerBranchGate = e;
        }
        _getPrivateWorkerBranchGateForAgent(t, e) {
          return this._perAgentState(t)?.privateWorkerBranchGate ?? e?.privateWorkerBranchGate;
        }
        _createLoadedAgentReference(t) {
          this._seedCloudSubagentKickoffPromptIfMissing?.(t.agentId, t.composerDataHandle);
          const e = this._ensureAgentSessionId(t.composerDataHandle),
            n = this._getPrivateWorkerBranchGateForAgent(t.agentId, t),
            i = t.agentId,
            r = new zUf(t, e, {
              ...this._buildAgentReferenceCallbacks(),
              ensureConversationBodies: s => {
                const o = this._perAgentState(i)?.loadedAgent;
                return !o || o.isDisposed ? Promise.resolve() : this.composerDataService.ensureBubbleBodies(o.composerDataHandle, s);
              }
            }, n);
          return this._loadedAgentMap?.markAdopted?.(i), r;
        }
        _attachLoadedAgentPrStateChangeListener(t, e) {
          const n = this._ensurePerAgent(t);
          n.loadedAgentPrStateChangeListener?.dispose(), n.loadedAgentPrStateChangeListener = e.onDidChangePrState(() => {
            const i = e.pullRequestState.value;
            i?.type === "resolved" && i.value && this._syncPullRequestStateToHeaderAndCloudAgents(t, i.value), this._prStatePoller.startBurst(t);
          });
        }
        _ensureAgentSessionId(t) {
          const e = ws(() => t.data.agentSessionId)?.trim();
          if (e) return e;
          const n = xi();
          return t.setData("agentSessionId", n), n;
        }
        _disposeAllAgentRecords() {
          this._dropAllQueueEditLeases();
          for (const t of this._agentRecords.keys()) this._clearForceSubmitStreamGate(t), this._noteSubmitNowGapsStillMissing?.(t, "session_ended");
          this._agentPrewarmReferences.disposeAll(), this._backend.abortAllStreams();
          for (const t of this._agentRecords.values()) W0l(t.pendingCreationQueueState), t.pendingApprovalExpiryTimers?.dispose(), t.pendingApprovalExpiryTimers = void 0, x1(t.interactionConsumer, t.syncDisposable, t.loadableSubagentHeaderStreamConsumer, t.loadedAgentIdleListener, t.loadedAgentPrStateChangeListener);
          this._agentRecords.clear(), this._admittedServerStatuses?.clear(), DLk();
        }
        _createCloudAgentPlanHandler(t) {
          const {
              agentId: e,
              conversationState: n
            } = t,
            i = t.workspaceFactory.noRepo === !0 ? $Hf : t.workspaceFactory,
            r = () => this._perAgentState(e)?.loadedAgent?.composerDataHandle ?? this._handleManager.getHandleIfLoaded(e),
            s = this._createArtifactsStoreForMigration(e);
          let o;
          const a = new $Uf({
            agentId: e,
            aiService: this.aiService,
            structuredLogService: this.structuredLogService,
            conversationState: n,
            getConversationState: () => this._backend.activeStreams.get(e)?.conversationState.value ?? n.value,
            getComposerDataHandle: r,
            workspaceFactory: i,
            getCloudAgentStatus: () => this._getCloudAgentStatus(e),
            getBlobStore: () => this._backend.activeStreams.get(e)?.blobStore ?? this._agentHeaders.value.find(l => l.id === e)?.blobStore,
            getActiveStream: () => this._backend.activeStreams.get(e),
            onActiveStreamAttached: l => this._backend.onActiveStreamAttached(e, l),
            artifactsStore: s,
            getPlanContentSnapshot: l => this._getMigratedPlanContentForAgent(e)?.get(l),
            clearPlanContentSnapshot: l => this._clearMigratedPlanContentForAgent(e, l),
            buildSubmitModelFields: () => c0l(this.modelConfigService, this.aiService, r()?.data.modelConfig ?? this.modelConfigService.getModelConfig("background-composer")),
            beginOptimisticPlanExecution: () => {
              o = this._maybeBeginOptimisticSubmitStatusTransition(e);
            },
            rollbackOptimisticPlanExecution: l => {
              this._rollbackOptimisticBackgroundComposerStatusTransition(e, o), o = void 0;
              const c = r();
              if (!c) {
                this._untrackPendingClientFollowupBubble(e, l);
                return;
              }
              this._rollbackOptimisticSubmitBubbles(c, l, e);
            },
            appendOptimisticPlanExecutionMessage: ({
              bubbleId: l,
              planTitle: c,
              planId: u
            }) => {
              const d = r();
              d && this._appendUserMessageToHandle(d, {
                bubbleId: l,
                serverBubbleId: l,
                text: "",
                richText: "",
                messageFields: {
                  isOptimistic: !0,
                  isPlanExecution: !0,
                  planTitle: c,
                  planId: u
                },
                agentIdForPendingFollowup: e
              });
            }
          });
          return a.onDidRequestLoadedAgentStreamRecovery(l => {
            this._recoverLoadedAgentStreamIfNeeded(e, l);
          }), a;
        }
        _resetPinMutationScope() {
          this._pinMutationGeneration++, this._pinSyncAbortController.abort(), this._pinSyncAbortController = new AbortController(), this._latestPinOperationByBcId.clear(), this._pendingPinOverrides.clear(), this._pinMutationSequencer = new pAe();
        }
        _setServerPinnedBcIds(t) {
          this._writeServerPinnedBcIds([...new Set(t.filter(wc))]), this._syncPinnedAgentIds();
        }
        _writeServerPinnedBcIds(t) {
          this._serverPinnedBcIds = t;
          try {
            Gss(this.storageService, yPi, 0, 1, this.cursorAuthenticationService.getCurrentAuthId(), JSON.stringify(t));
          } catch (e) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to persist server pinned agents", {
              error: e instanceof Error ? e : void 0
            });
          }
        }
        _readCachedServerPinnedBcIds(t) {
          const e = dIi(this.storageService, yPi, 0, t);
          if (e === void 0) return [];
          try {
            return (UXp(JSON.parse(e)) ?? []).filter(wc);
          } catch {
            return [];
          }
        }
        _syncPinnedAgentIds() {
          const e = [...Zwe(this.storageService)],
            n = new Set(e);
          for (const r of this._serverPinnedBcIds) n.has(r) || (n.add(r), e.push(r));
          const i = this._pinSyncAbortController.signal;
          for (const [r, s] of this._latestPinOperationByBcId) s.scopeSignal !== i || s.scopeSignal.aborted || (s.kind === "pin" && !n.has(r) ? (n.add(r), e.push(r)) : s.kind === "unpin" && n.delete(r) && e.splice(e.indexOf(r), 1));
          Jh(this._pinnedAgentIds.value, e) || this._pinnedAgentIds.set(e), this._reportPinnedAgentCount(e.length);
        }
        _reportPinnedAgentCount(t, e = !1) {
          !e && this._lastReportedPinnedAgentCount === t || (this._lastReportedPinnedAgentCount = t, this.metricsService.distribution(xm0(t)));
        }
        _writeLocalPinnedAgentIds(t) {
          try {
            Oki(this.storageService, t), this._syncPinnedAgentIds();
          } catch (e) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to persist local pinned agents", {
              error: e instanceof Error ? e : void 0
            });
          }
        }
        pinAgent(t) {
          const e = this._pinnedAgentIds.value;
          if (e.includes(t)) return;
          this._replacePinnedAgentIds([...e, t], {
            persistMigratedCloudIds: !1
          }), this._pinnedAgentIds.value.includes(t) && this._refreshIfPinnedAgentMissingFromList(t);
        }
        unpinAgent(t) {
          const e = this._pinnedAgentIds.value;
          e.includes(t) && this._replacePinnedAgentIds(e.filter(n => n !== t), {
            persistMigratedCloudIds: !1
          });
        }
        commitMigratedPinnedAgentIds(t) {
          this._replacePinnedAgentIds(t, {
            persistMigratedCloudIds: !0
          });
        }
        _replacePinnedAgentIds(t, e) {
          if (new Set(t).size !== t.length) return;
          const n = this._pinnedAgentIds.value,
            i = new Set(n),
            r = new Set(t),
            s = t.filter(d => !i.has(d));
          if (s.length > 0 && t.length > sEn) return;
          const o = n.filter(d => wc(d) && !r.has(d)),
            a = s.filter(wc),
            l = Zwe(this.storageService),
            c = uv0(l, t);
          let u = c;
          if (e.persistMigratedCloudIds) {
            const d = new Set([...c, ...a]);
            u = t.filter(h => d.has(h));
            for (const h of c) u.includes(h) || u.push(h);
          }
          o.length > 0 && this._queueInteractiveCloudPinOperation("unpin", o), a.length > 0 && this._queueInteractiveCloudPinOperation("pin", a), Jh(l, u) ? (o.length > 0 || a.length > 0) && this._syncPinnedAgentIds() : this._writeLocalPinnedAgentIds(u);
        }
        removeArchivedPinnedAgentIds(t) {
          const e = [...new Set(t)];
          if (e.length === 0) return;
          const n = new Set(e),
            i = Zwe(this.storageService),
            r = i.filter(h => !n.has(h)),
            s = new Set(i),
            o = new Set(this._serverPinnedBcIds),
            a = this._pinSyncAbortController.signal,
            l = e.filter(h => {
              if (!wc(h)) return !1;
              if (s.has(h) || o.has(h)) return !0;
              const p = this._latestPinOperationByBcId.get(h);
              return p?.kind === "pin" && p.scopeSignal === a && !p.scopeSignal.aborted;
            }),
            c = l.length > 0 ? {
              source: "archive",
              kind: "unpin",
              bcIds: l,
              scopeSignal: a
            } : void 0;
          let u = !1;
          if (c !== void 0) {
            for (const h of c.bcIds) this._latestPinOperationByBcId.set(h, c);
            u = !0;
          }
          if (!Jh(i, r)) try {
            Oki(this.storageService, r), u = !0;
          } catch (h) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to persist local pinned agents", {
              error: h instanceof Error ? h : void 0
            });
          }
          const d = this._serverPinnedBcIds.filter(h => !n.has(h));
          Jh(this._serverPinnedBcIds, d) || (this._writeServerPinnedBcIds(d), u = !0), u && this._pinMutationGeneration++, this._syncPinnedAgentIds(), c !== void 0 && this._pinMutationSequencer.queue(() => this._runCloudPinOperation(c));
        }
        _queueInteractiveCloudPinOperation(t, e) {
          const n = {
            source: "interactive",
            kind: t,
            bcIds: [...new Set(e)],
            scopeSignal: this._pinSyncAbortController.signal,
            retryCount: 0
          };
          for (const i of n.bcIds) this._latestPinOperationByBcId.set(i, n);
          this._pinMutationGeneration++, this._pinMutationSequencer.queue(() => this._runCloudPinOperation(n));
        }
        _isCurrentPinMutationScope(t) {
          return !t.scopeSignal.aborted && t.scopeSignal === this._pinSyncAbortController.signal;
        }
        _bcIdsWithLatestPinOperation(t) {
          return t.bcIds.filter(e => this._latestPinOperationByBcId.get(e) === t);
        }