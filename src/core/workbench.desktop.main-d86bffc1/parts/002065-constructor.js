constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F, H, B, G, j, q, z, Y, Z, X, K, Q, te, ee, ne, oe, ce, le) {
          super(), this.aiService = e, this.configurationService = t, this.composerDataService = n, this.backgroundWorkService = i, this.selectedContextService = r, this.experimentService = s, this.structuredLogService = o, this.metricsService = a, this.notificationService = c, this.openerService = l, this.storageService = u, this.cacheStorageService = h, this.workspaceContextService = p, this.workspaceCollectionService = g, this.workspacesService = f, this.workspaceMetadataService = v, this.instantiationService = b, this.commandService = y, this.fileService = w, this.cursorServerUrlWarmupService = E, this.cursorAuthenticationService = x, this.reactiveStorageService = A, this.productService = M, this.cloudMcpOAuthLoopbackService = D, this.artifactCacheService = L, this.videoAnnotationService = O, this.cloudAgentVoiceCallsService = F, this.cloudAgentStorageService = H, this._cloudAgentCacheService = B, this.modelConfigService = G, this.mcpWellKnownDetectionService = j, this.analyticsService = q, this.pullRequestRepositoryService = z, this.prLifecycleStore = Y, this.hostService = Z, this.branchMetadataService = X, this.cursorCommandsService = K, this.cursorIgnoreService = Q, this.cloudEnvironmentLogService = te, this.aiConnectRequestService = ee, this.cloudCatalogService = ne, this.pathService = oe, this.cursorCredsService = ce, this.cloudWorkspaceFileSearch = le, this._cloudAgents = [], this._updatesStreamHealthy = !1, this._updatesStreamConsecutiveFailures = 0, this._updatesStreamConsecutiveServerDrops = 0, this._updatesStreamLoopRunning = !1, this._updatesStreamBenignAbort = !1, this._updatesStreamAuthRejected = !1, this._updatesStreamTokenChangedDuringAttach = !1, this._admittedServerStatuses = new Map(), this._updatesStreamPatchOverlays = new Map(), this._conversationLivenessReconcileLastAtMs = new Map(), this._updatesStreamReconcilePending = !1, this._listedRowRefetches = new Map(), this._listedRowRefetchPending = !1, this._updatesStreamReconcileRefreshesInFlight = 0, this._updatesStreamDivergenceSuppressedUntilMs = 0, this._nonDurableOptimisticAgentIds = new Set(), this._persistedStartIdentityBcIds = new Set(), this._cacheSaveScheduler = this._register(new sc(() => this._writePendingCache(), VTt.CACHE_SAVE_DELAY_MS)), this._dirtyAgentHeaderIds = new Set(), this._dirtyAgentHeaderFlush = this._register(new sc(() => this._flushDirtyAgentHeaders(), 0)), this._pendingCreationAttachmentsByQueueItemId = new Map(), this._onDemandDisplayedCloudAgentIds = new Set(), this._loadableSubagents = new Map(), this._loadableSubagentHeaders = new wqh(ue => this._onDidChangeCloudSubagentHeaderIdentity.fire(ue)), this._projectWorkerStatusSeededHeaderIds = new Set(), this._projectWorkerStatusProjectionById = new Map(), this._retiredLoadableSubagents = new Set(), this._isEvictingRetiredLoadableSubagents = !1, this._rowDerivedHeaderFields = new WeakMap(), this._projectedCloudSubagentStatus = new Map(), this._projectedCloudSubagentTitle = new Map(), this._cloudSubagentWakeupHydration = new Map(), this._sideChatChildrenRefreshedParents = new Set(), this._armedCloudTaskCallIds = new Set(), this._notedProjectWorkerDispatchIds = new Set(), this._inFlightLoadableSubagentFetches = new Map(), this._pendingLoadableSubagentFetches = new Map(), this._cloudListAuthenticationIdentityGeneration = 0, this._isFetching = !1, this._refreshQueuedWhileFetching = !1, this._initialRefreshDeferred = new $p(), this.whenInitialRefreshComplete = this._initialRefreshDeferred.p, this._hasServerAgentList = !1, this._generatingOnlyFromCachedList = new Set(), this._agentHeaders = new zd([]), this.agents = this._agentHeaders, this._pinnedAgentIds = new zd([]), this.pinnedAgentIds = this._pinnedAgentIds, this._pinnedAgentCountSampler = this._register(new CI()), this._serverPinnedBcIds = [], this._pinMutationGeneration = 0, this._showArchivedCloudAgents = !1, this._pinSyncAbortController = new AbortController(), this._latestPinOperationByBcId = new Map(), this._pendingPinOverrides = new Map(), this._pinMutationSequencer = new see(), this._onDidArchiveAgent = this._register(new be()), this.onDidArchiveAgent = this._onDidArchiveAgent.event, this._onDidUnarchiveAgent = this._register(new be()), this.onDidUnarchiveAgent = this._onDidUnarchiveAgent.event, this._onDidChangeAgentEventSubscriptions = this._register(new be()), this.onDidChangeAgentEventSubscriptions = this._onDidChangeAgentEventSubscriptions.event, this._onDidChangeCloudSubagentHeaderIdentity = this._register(new be()), this.onDidChangeCloudSubagentHeaderIdentity = this._onDidChangeCloudSubagentHeaderIdentity.event, this._onDidChangeCloudSubagentHeaderLineage = this._register(new be()), this.onDidChangeCloudSubagentHeaderLineage = this._onDidChangeCloudSubagentHeaderLineage.event, this._onDidChangeCloudAgentApprovals = this._register(new be()), this.onDidChangeCloudAgentApprovals = this._onDidChangeCloudAgentApprovals.event, this._onDidEndCloudAgentTurn = this._register(new be()), this.onDidEndCloudAgentTurn = this._onDidEndCloudAgentTurn.event, this._onDidCompleteCloudAgentEdit = this._register(new be()), this.onDidCompleteCloudAgentEdit = this._onDidCompleteCloudAgentEdit.event, this._pendingArchiveOverrides = new Map(), this._pendingReadOverrides = new Map(), this._pendingPublishedRepoUrls = new Map(), this._archiveOperationIds = new Map(), this._archiveOperationChains = new Map(), this._sideChatSyncStates = new Map(), this._sideChatSyncStatesLoaded = !1, this._sideChatSyncStateGeneration = 0, this._sideChatSyncReconciliations = new Set(), this._loadedComposers = juh(), this._debugFailNextFollowupSubmit = new Set(), this._projectSteeringGateExposureLogged = !1, this._queueItemEditingSequencer = new rMe(), this._followupAdmissionSequencer = new rMe(), this._queueItemEditLeases = new Map(), this._queueItemEditLeaseTimers = this._register(new fo()), this._debugStreamErrorReplayTimers = this._register(new fo()), this._agentRecords = new Map(), this._inFlightCloudAgentLoadPipelines = new Map(), this._pendingCloudAgentLoadWaiters = new Map(), this._cloudAgentLoadSettleDeadlineMs = IYh, this._networkInitialStateWait = O3o, this._nextCloudAgentRenameRequestSequence = 0, this._loadableSubagentStatusPollCursor = 0, this._loadableSubagentOutagePoll = this._register(new on()), this._loadableSubagentRowRefetches = new Set(), this._loadableSubagentRowRefetchPending = !1, this._loadableSubagentRowRefetchFailures = 0, this._loadableSubagentRowRefetchRetriesSpent = !1, this._loadableSubagentRowMovedRereads = new Map(), this._loadableSubagentRowRefetchTimer = this._register(new on()), this._loadableSubagentRowRefetchGeneration = 0, this._loadableSubagentRowRefreshes = Promise.resolve(), this._cloudSubagentLeases = this._register(new sjh(ue => this._reconcileLoadableSubagentHeaderStream(ue))), this._headerLeasesSawUpdatesStreamArmed = !1, this._inFlightCloudAgentStreamAcquisitions = new Map(), this._releasedCloudSubagentStreamFacts = new ug(kYh), this._reportedCloudRepoContextUrls = new Set(), this._followupComposeWakeThrottle = new KFo(), this._lastHydratedHeaderStateOffsetKeys = new Map(), this._register(this.storageService.onWillSaveState(() => this._cacheSaveScheduler.flush())), this._syncPinnedAgentIds(), this._pinnedAgentCountSampler.cancelAndSet(() => {
            this._reportPinnedAgentCount(this._pinnedAgentIds.value.length, !0);
          }, rVh), this.cloudEnvironmentLogService.setMachineLogAttachPredicate(ue => {
            const de = this._findKnownCloudAgent(ue);
            if (de === void 0) return !0;
            const pe = JMo(de).kind;
            return pe === "owner" || pe === "unknown";
          }), this._register(en(() => {
            this._dropAllQueueEditLeases();
          })), this._register(en(() => {
            this._pinSyncAbortController.abort();
          })), this._cloudAgentListSnapshots = new Dzh(this.cursorAuthenticationService.getTeamId()), this.cloudAgentListSnapshot = this._cloudAgentListSnapshots.snapshot, this._projectWorkerMembership = this._register(new oKh(this._cloudAgentListSnapshots, o, {
            getMinPollIntervalMs: () => this._updatesStreamHealthy ? this._updatesStreamConfigMs("membership_safety_poll_interval_ms") : this._updatesStreamConfigMs("membership_poll_interval_ms"),
            fetchWorkers: async (ue, de, pe) => (await e.backgroundComposerSyncClient.listWorkersForManager(new Ado({
              managerBcId: ue
            }), {
              signal: de,
              headers: od(pe)
            })).memberships.filter(me => me.managerBcId === ue).map(me => ({
              workerBcId: me.workerBcId,
              status: me.status,
              spawnKind: me.spawnKind
            })),
            setWorkerStatusSeed: (ue, de, pe) => this._setProjectWorkerStatusSeed(ue, de, pe),
            clearWorkerStatusSeeds: () => this._clearProjectWorkerStatusSeeds(),
            hydrateWorker: ue => {
              this.ensureLoadableCloudSubagent(ue);
            },
            isWorkerHydrated: ue => this._findKnownCloudAgent(ue) !== void 0,
            onMembershipChanged: ue => this._onProjectMembershipChanged(ue),
            incrementMetric: ue => this.metricsService.increment(ue)
          })), this._managerPrSource = this._register(new pKh(o, {
            getMinSafetyRefreshIntervalMs: () => this._updatesStreamConfigMs("safety_poll_interval_ms"),
            fetchPrs: async (ue, de) => (await (await e.backgroundComposerClient()).getBackgroundComposerInfo(new Y8e({
              bcId: ue,
              includeDiff: !1,
              descendantPrsAsRefs: !0
            }), {
              signal: de
            })).composer?.prs ?? [],
            subscribeToMembership: (ue, de) => this.subscribeToProjectWorkerMembership(ue, de),
            seedScmMetadata: (ue, de) => this.pullRequestRepositoryService.getPullRequestMetadataBatch([...ue], {
              callsite: "cloud_agent_pr_state",
              skipCache: de?.skipCache
            }),
            subscribeToMetadataApplications: ue => this.pullRequestRepositoryService.onDidApplyPullRequestMetadata(ue),
            onDidChangeFocus: ue => this.hostService.onDidChangeFocus(ue),
            getPrLifecycle: ue => this.prLifecycleStore.getLifecycle(ue)
          })), this._agentPrewarmScheduler = this._register(new nzh()), this._agentPrewarmReferences = this._register(new izh(ue => this._createAgentPrewarmReference(ue), this._cloudAgentCacheService.onWillClearAll)), this._loadedAgentMap = new _qh(this._agentRecords, ue => this._ensurePerAgent(ue), C4_(this.experimentService)), this.agentProjectService = this._register(new fVh({
            source: "cloud",
            storageService: this.storageService,
            allAgents: this._agentHeaders,
            storageKeys: {
              projects: mVh,
              membership: gVh
            }
          })), this._register(this.experimentService.onDidChangeGates(ue => {
            (ue.changedConfigs === void 0 || ue.changedConfigs.has(cUn)) && (this._maybeStartCloudAgentUpdatesStream(), this._syncHeaderLeasesToUpdatesStreamArm(), this._refreshIfCloudAgentListQueryChanged());
          })), this._register(this.storageService.onDidChangeValue(1, eLn, this._store)(() => this._syncPinnedAgentIds())), this._register(this.storageService.onDidChangeValue(0, Aar, this._store)(ue => {
            ue.external === !0 && this._reconcileStoredCloudMcpAuthResolution();
          })), this._register(L1t(ue => {
            ue.stage === "completed" && ue.serverId !== void 0 && this._approvePendingCloudMcpAuthForCompletedOAuth(ue.serverId);
          })), this._register(Vmh(ue => this._adoptWorkerWorkspaceRootFromMachine(ue))), this._register(hko(ue => {
            if (!this._canFollowWorkerPlacement(ue)) return;
            this._adoptWorkerWorkspaceRootFromMachine(ue);
            const de = this._findKnownCloudAgent(ue);
            de !== void 0 && this._followPrivateWorkerWorkspaceRoot(de);
          })), this._backend = this._register(new KVh(b, o, this.modelConfigService, e, this.selectedContextService, this.instantiationService.invokeFunction(ue => ue.get(ei)), this._cloudAgentCacheService, this.storageService, {
            onWorkflowStatus: (ue, de, pe) => this._handleWorkflowStatusFromStream(ue, de, pe),
            onPinnedWorkerOffline: (ue, de) => this._getMutableAgentHeader(ue)?.pinnedWorkerOffline?.set(de),
            getAgentRowUpdatedAtMs: ue => this._findKnownCloudAgent(ue)?.rowUpdatedAtMs,
            getHydrationBackgroundComposerStatus: ue => this._getCloudAgentStatus(ue),
            getHydrationBackgroundComposerSource: ue => this._cloudAgents.find(de => de.bcId === ue)?.source ?? this.getAgentHeader(ue)?.cloudSource,
            onInteractionUpdateFanout: (ue, de, pe) => {
              c6_({
                agentId: ue,
                updateCase: de.message.case,
                listenerCount: pe,
                metricsService: this.metricsService,
                diagnosticLogger: this._createCloudAgentStreamUiDiagnosticLogger(ue)
              });
            },
            onAgentName: (ue, de) => {
              const pe = this._loadableSubagents.get(ue);
              this._applyStreamedCloudAgentName(ue, de), this._noteStreamRowWrite(ue, pe);
            },
            onStreamOpen: ue => this._snapshotTurnWindowForOpen(ue),
            onInitialStateHydrated: (ue, de, pe, fe) => this._seedHydrationFingerprintFromLoad(ue, de, pe, fe),
            getHydrationSideChatSeedTurnCount: ue => this._findKnownCloudAgent(ue)?.sideChatInfo?.seedTurnCount,
            getHydrationParentAgentId: ue => this._conversationParentAgentId(ue, this.composerDataService.getHandleIfLoaded(ue)),
            getHydrationTurnWindowSize: ue => this._perAgentState(ue)?.turnWindowSize,
            getHydrationTurnWindowLimit: ue => this._perAgentState(ue)?.turnWindowLimit,
            onHydrationTurnWindowLimitGrown: (ue, de) => {
              const pe = this._perAgentState(ue);
              pe !== void 0 && (pe.turnWindowLimit = Math.max(pe.turnWindowLimit ?? 0, de));
            },
            clientRowKeyHints: ue => art(this.instantiationService, ue)
          })), this._register(this.aiConnectRequestService.onDidChangeTransport(() => {
            this.aiConnectRequestService.isTransportLive() && (this._reconnectActiveStreamsAfterTransportChange(), this._projectWorkerMembership.reconnect());
          })), this._handleManager = this._register(b.createInstance($3n, this._backend, () => {}, () => {}, this._loadedComposers)), this._cloudSubagentCompletionLedger = new jzh({
            loadRaw: () => WBn(this.storageService, kar, 0, this.cursorAuthenticationService.getCurrentAuthId()),
            saveRaw: ue => DQi(this.storageService, kar, 0, 1, this.cursorAuthenticationService.getCurrentAuthId(), ue),
            onSaveError: () => this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to persist cloud subagent completion ledger")
          }), this._pendingModelOverrides = new Kzh({
            loadRaw: () => WBn(this.storageService, war, 0, this.cursorAuthenticationService.getCurrentAuthId()),
            saveRaw: ue => DQi(this.storageService, war, 0, 1, this.cursorAuthenticationService.getCurrentAuthId(), ue),
            onSaveError: () => this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to persist pending cloud model overrides")
          }), this._register(this.backgroundWorkService.onDidSettleCompletion(ue => {
            this._recordCloudSubagentCompletionDelivery(ue.conversationId, ue.taskId, ue.toolCallId);
          })), this._loadableSubagentStatusPoller = this._register(new qq(() => this._pollInProgressLoadableSubagentStatuses(), {
            focusedIntervalMs: vYh,
            unfocusedIntervalMs: _Yh,
            maxIntervalMs: bYh,
            focus: this.hostService,
            getErrorBackoffMs: ue => jnt(ue) ? bko(ue) ?? OBn : void 0,
            context: rn
          })), this._prStatePoller = new Oqh(e, o, this._cloudAgentCacheService, ue => {
            const de = this._perAgentState(ue)?.loadedAgent;
            if (!de) return;
            const pe = this._cloudAgents.find(fe => fe.bcId === ue);
            return {
              agentId: de.agentId,
              pullRequestState: de.pullRequestState,
              isDisposed: de.isDisposed,
              knownPrUrl: this._getPrUrlForAgent(ue),
              knownBranchName: pe?.branchName,
              isProjectRoot: de.header.isProject?.value === !0,
              applyResolvedPullRequestStates: fe => de.updateResolvedPullRequestStates(fe),
              streamCoveredRowUpdatedAtMs: pe !== void 0 && !mT(pe.status) && this._updatesStreamHealthy && this._isCoveredByUpdatesStream(pe) ? pe.rowUpdatedAtMs : void 0
            };
          }, this.pullRequestRepositoryService, this.experimentService, (ue, de, pe) => this._syncPullRequestStateToHeaderAndCloudAgents(ue, de, pe)), this._register(this.cursorAuthenticationService.onDidChangeAccessToken(ue => {
            this._updatesStreamAuthRejected = !1, this._updatesStreamTokenChangedDuringAttach = !0, this._handleCloudListAuthenticationChange(ue), this._maybeStartCloudAgentUpdatesStream();
          })), this._initializeCloudListAuthenticationIdentity(), this._register(this.cursorAuthenticationService.onDidChangeTeamIds(() => {
            this._handleCloudListSelectedTeamChange();
          })), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
            deps: [() => this.reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamId],
            onChange: () => {
              this._handleCloudListSelectedTeamChange();
            }
          })), this._loadFromCache({
            deferProjectPersist: !0
          }), this.refresh().catch(ue => {
            this.structuredLogService.error("background_composer", "CloudAgentRepository: Initial fetch failed", ue instanceof Error ? ue : void 0);
          }), this._register(this.hostService.onDidChangeFocus(() => {
            this._handleCloudAgentListPollingStateChange();
          })), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
            deps: [() => this.cursorAuthenticationService.isBackgroundComposerEnabled()],
            onChange: () => {
              this._handleCloudAgentListPollingStateChange();
            }
          })), this._resyncCloudAgentListPollTimer(), this._maybeStartCloudAgentUpdatesStream(), this._register(this.storageService.onDidChangeValue(-1, W5n, this._store)(() => {
            this.refresh().catch(ue => {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: Refresh after sidebar settings change failed", {
                error: ue instanceof Error ? ue : void 0
              });
            });
          })), this._register(YO(rn, () => {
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
          const e = [];
          for (const [t, n] of this._agentRecords) n.loadableSubagentHeaderStreamConsumer !== void 0 && n.loadedAgent === void 0 && e.push(t);
          return {
            total: this._backend.activeStreams.size,
            headerOnlyIds: e,
            updatesStreamArmed: this._isUpdatesStreamArmed(),
            updatesStreamHealthy: this._updatesStreamHealthy
          };
        }
        _isUpdatesStreamArmed() {
          return this._updatesStreamLoopRunning && this._isCloudAgentUpdatesStreamEnabled() && this._isCloudAgentUpdatesStreamWanted();
        }
        _isCoveredByUpdatesStream(e) {
          return this._isUpdatesStreamArmed() && e.isOwnedByDifferentTeamMember !== !0;
        }
        _syncHeaderLeasesToUpdatesStreamArm() {
          const e = this._isUpdatesStreamArmed();
          if (e !== this._headerLeasesSawUpdatesStreamArmed) {
            this._headerLeasesSawUpdatesStreamArmed = e;
            for (const t of this._cloudSubagentLeases.idsWith("header")) this._reconcileLoadableSubagentHeaderStream(t);
          }
          this._syncLoadableSubagentOutagePoll?.();
        }
        _reconnectActiveStreamsAfterTransportChange() {
          for (const [e, t] of this._backend.activeStreams) t.isStreamLoopExited?.() ? this._recoverLoadedAgentStreamIfNeeded(e, "transport_change") : t.isTerminalParked?.() !== !0 && t.requestReconnect();
        }
        setNetworkInitialStateWaitForTests(e) {
          this._networkInitialStateWait = e;
        }
        _ensurePerAgent(e) {
          let t = this._agentRecords.get(e);
          return t || (t = new LYh(e), this._agentRecords.set(e, t)), t;
        }
        _perAgentState(e) {
          return this._agentRecords.get(e);
        }
        _snapshotTurnWindowForOpen(e) {
          const t = this._ensurePerAgent(e),
            n = i4h(this.experimentService);
          t.turnWindowSize = n, t.turnWindowLimit === void 0 && (t.turnWindowLimit = n), delete t.turnWindowPageInFlight;
        }
        _readPersistedMigratedPlanContent() {
          const e = this.storageService.get(pUn, 0);
          if (!e) return {};
          try {
            const t = JSON.parse(e);
            if (typeof t != "object" || t === null) return {};
            const n = {};
            for (const [i, r] of Object.entries(t)) {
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
        _writePersistedMigratedPlanContent(e) {
          if (Object.keys(e).length === 0) {
            this.storageService.remove(pUn, 0);
            return;
          }
          this.storageService.store(pUn, JSON.stringify(e), 0, 1);
        }
        _getMigratedPlanContentForAgent(e) {
          const t = this._ensurePerAgent(e);
          if (!t.hasLoadedPersistedMigratedPlanContent) {
            const n = this._readPersistedMigratedPlanContent()[e];
            n !== void 0 && (t.migratedPlanContentByPlanId = new Map(Object.entries(n))), t.hasLoadedPersistedMigratedPlanContent = !0;
          }
          return t.migratedPlanContentByPlanId;
        }
        _persistMigratedPlanContentForAgent(e, t) {
          const n = this._perAgentState(e);
          n && (n.hasLoadedPersistedMigratedPlanContent = !0);
          const i = this._readPersistedMigratedPlanContent();
          t.size === 0 ? delete i[e] : i[e] = Object.fromEntries(t), this._writePersistedMigratedPlanContent(i);
        }
        _deletePersistedMigratedPlanContentForAgent(e) {
          const t = this._readPersistedMigratedPlanContent();
          t[e] !== void 0 && (delete t[e], this._writePersistedMigratedPlanContent(t));
        }
        _clearMigratedPlanContentForAgent(e, t) {
          const n = this._perAgentState(e);
          n?.migratedPlanContentByPlanId?.delete(t), n?.migratedPlanContentByPlanId?.size === 0 && delete n.migratedPlanContentByPlanId;
          const i = this._readPersistedMigratedPlanContent();
          i[e] !== void 0 && (delete i[e][t], Object.keys(i[e]).length === 0 && delete i[e], this._writePersistedMigratedPlanContent(i));
        }
        _newPrivateWorkerBranchGate(e, t, n, i) {
          if ((i ?? e?.privateWorkspaceIdentifier) !== void 0) return new gqh({
            composerDataHandle: t,
            workspaceFactory: n
          });
        }
        _setPrivateWorkerBranchGateForAgent(e, t) {
          this._ensurePerAgent(e).privateWorkerBranchGate = t;
        }
        _getPrivateWorkerBranchGateForAgent(e, t) {
          return this._perAgentState(e)?.privateWorkerBranchGate ?? t?.privateWorkerBranchGate;
        }
        _createLoadedAgentReference(e) {
          this._seedCloudSubagentKickoffPromptIfMissing?.(e.agentId, e.composerDataHandle);
          const t = this._ensureAgentSessionId(e.composerDataHandle),
            n = this._getPrivateWorkerBranchGateForAgent(e.agentId, e),
            i = e.agentId,
            r = new eqh(e, t, {
              ...this._buildAgentReferenceCallbacks(),
              ensureConversationBodies: s => {
                const o = this._perAgentState(i)?.loadedAgent;
                return !o || o.isDisposed ? Promise.resolve() : this.composerDataService.ensureBubbleBodies(o.composerDataHandle, s);
              }
            }, n);
          return this._loadedAgentMap?.markAdopted?.(i), r;
        }
        _attachLoadedAgentPrStateChangeListener(e, t) {
          const n = this._ensurePerAgent(e);
          n.loadedAgentPrStateChangeListener?.dispose(), n.loadedAgentPrStateChangeListener = t.onDidChangePrState(() => {
            const i = t.pullRequestState.value;
            i?.type === "resolved" && i.value && this._syncPullRequestStateToHeaderAndCloudAgents(e, i.value), this._prStatePoller.startBurst(e);
          });
        }
        _ensureAgentSessionId(e) {
          const t = yr(() => e.data.agentSessionId)?.trim();
          if (t) return t;
          const n = zn();
          return e.setData("agentSessionId", n), n;
        }
        _disposeAllAgentRecords() {
          this._dropAllQueueEditLeases();
          for (const e of this._agentRecords.keys()) this._clearForceSubmitStreamGate(e), this._noteSubmitNowGapsStillMissing?.(e, "session_ended");
          this._agentPrewarmReferences.disposeAll(), this._backend.abortAllStreams();
          for (const e of this._agentRecords.values()) d3o(e.pendingCreationQueueState), e.pendingApprovalExpiryTimers?.dispose(), e.pendingApprovalExpiryTimers = void 0, Mk(e.interactionConsumer, e.syncDisposable, e.loadableSubagentHeaderStreamConsumer, e.loadedAgentIdleListener, e.loadedAgentPrStateChangeListener);
          this._agentRecords.clear(), this._admittedServerStatuses?.clear(), ac_();
        }
        _createCloudAgentPlanHandler(e) {
          const {
              agentId: t,
              conversationState: n
            } = e,
            i = e.workspaceFactory.noRepo === !0 ? WKh : e.workspaceFactory,
            r = () => this._perAgentState(t)?.loadedAgent?.composerDataHandle ?? this._handleManager.getHandleIfLoaded(t),
            s = this._createArtifactsStoreForMigration(t);
          let o;
          const a = new YVh({
            agentId: t,
            aiService: this.aiService,
            structuredLogService: this.structuredLogService,
            conversationState: n,
            getConversationState: () => this._backend.activeStreams.get(t)?.conversationState.value ?? n.value,
            getComposerDataHandle: r,
            workspaceFactory: i,
            getCloudAgentStatus: () => this._getCloudAgentStatus(t),
            getBlobStore: () => this._backend.activeStreams.get(t)?.blobStore ?? this._agentHeaders.value.find(c => c.id === t)?.blobStore,
            getActiveStream: () => this._backend.activeStreams.get(t),
            onActiveStreamAttached: c => this._backend.onActiveStreamAttached(t, c),
            artifactsStore: s,
            getPlanContentSnapshot: c => this._getMigratedPlanContentForAgent(t)?.get(c),
            clearPlanContentSnapshot: c => this._clearMigratedPlanContentForAgent(t, c),
            buildSubmitModelFields: () => NFo(this.modelConfigService, this.aiService, r()?.data.modelConfig ?? this.modelConfigService.getModelConfig("background-composer")),
            beginOptimisticPlanExecution: () => {
              o = this._maybeBeginOptimisticSubmitStatusTransition(t);
            },
            rollbackOptimisticPlanExecution: c => {
              this._rollbackOptimisticBackgroundComposerStatusTransition(t, o), o = void 0;
              const l = r();
              if (!l) {
                this._untrackPendingClientFollowupBubble(t, c);
                return;
              }
              this._rollbackOptimisticSubmitBubbles(l, c, t);
            },
            appendOptimisticPlanExecutionMessage: ({
              bubbleId: c,
              planTitle: l,
              planId: u
            }) => {
              const h = r();
              h && this._appendUserMessageToHandle(h, {
                bubbleId: c,
                serverBubbleId: c,
                text: "",
                richText: "",
                messageFields: {
                  isOptimistic: !0,
                  isPlanExecution: !0,
                  planTitle: l,
                  planId: u
                },
                agentIdForPendingFollowup: t
              });
            }
          });
          return a.onDidRequestLoadedAgentStreamRecovery(c => {
            this._recoverLoadedAgentStreamIfNeeded(t, c);
          }), a;
        }
        _resetPinMutationScope() {
          this._pinMutationGeneration++, this._pinSyncAbortController.abort(), this._pinSyncAbortController = new AbortController(), this._latestPinOperationByBcId.clear(), this._pendingPinOverrides.clear(), this._pinMutationSequencer = new see();
        }
        _setServerPinnedBcIds(e) {
          this._writeServerPinnedBcIds([...new Set(e.filter(Im))]), this._syncPinnedAgentIds();
        }
        _writeServerPinnedBcIds(e) {
          this._serverPinnedBcIds = e;
          try {
            DQi(this.storageService, uUn, 0, 1, this.cursorAuthenticationService.getCurrentAuthId(), JSON.stringify(e));
          } catch (t) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to persist server pinned agents", {
              error: t instanceof Error ? t : void 0
            });
          }
        }
        _readCachedServerPinnedBcIds(e) {
          const t = WBn(this.storageService, uUn, 0, e);
          if (t === void 0) return [];
          try {
            return (cBu(JSON.parse(t)) ?? []).filter(Im);
          } catch {
            return [];
          }
        }
        _syncPinnedAgentIds() {
          const t = [...K1e(this.storageService)],
            n = new Set(t);
          for (const r of this._serverPinnedBcIds) n.has(r) || (n.add(r), t.push(r));
          const i = this._pinSyncAbortController.signal;
          for (const [r, s] of this._latestPinOperationByBcId) s.scopeSignal !== i || s.scopeSignal.aborted || (s.kind === "pin" && !n.has(r) ? (n.add(r), t.push(r)) : s.kind === "unpin" && n.delete(r) && t.splice(t.indexOf(r), 1));
          Wd(this._pinnedAgentIds.value, t) || this._pinnedAgentIds.set(t), this._reportPinnedAgentCount(t.length);
        }
        _reportPinnedAgentCount(e, t = !1) {
          !t && this._lastReportedPinnedAgentCount === e || (this._lastReportedPinnedAgentCount = e, this.metricsService.distribution(v6_(e)));
        }
        _writeLocalPinnedAgentIds(e) {
          try {
            q$i(this.storageService, e), this._syncPinnedAgentIds();
          } catch (t) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to persist local pinned agents", {
              error: t instanceof Error ? t : void 0
            });
          }
        }
        pinAgent(e) {
          const t = this._pinnedAgentIds.value;
          if (t.includes(e)) return;
          this._replacePinnedAgentIds([...t, e], {
            persistMigratedCloudIds: !1
          }), this._pinnedAgentIds.value.includes(e) && this._refreshIfPinnedAgentMissingFromList(e);
        }
        unpinAgent(e) {
          const t = this._pinnedAgentIds.value;
          t.includes(e) && this._replacePinnedAgentIds(t.filter(n => n !== e), {
            persistMigratedCloudIds: !1
          });
        }
        commitMigratedPinnedAgentIds(e) {
          this._replacePinnedAgentIds(e, {
            persistMigratedCloudIds: !0
          });
        }
        _replacePinnedAgentIds(e, t) {
          if (new Set(e).size !== e.length) return;
          const n = this._pinnedAgentIds.value,
            i = new Set(n),
            r = new Set(e),
            s = e.filter(h => !i.has(h));
          if (s.length > 0 && e.length > K$i) return;
          const o = n.filter(h => Im(h) && !r.has(h)),
            a = s.filter(Im),
            c = K1e(this.storageService),
            l = y8_(c, e);
          let u = l;
          if (t.persistMigratedCloudIds) {
            const h = new Set([...l, ...a]);
            u = e.filter(p => h.has(p));
            for (const p of l) u.includes(p) || u.push(p);
          }
          o.length > 0 && this._queueInteractiveCloudPinOperation("unpin", o), a.length > 0 && this._queueInteractiveCloudPinOperation("pin", a), Wd(c, u) ? (o.length > 0 || a.length > 0) && this._syncPinnedAgentIds() : this._writeLocalPinnedAgentIds(u);
        }
        removeArchivedPinnedAgentIds(e) {
          const t = [...new Set(e)];
          if (t.length === 0) return;
          const n = new Set(t),
            i = K1e(this.storageService),
            r = i.filter(p => !n.has(p)),
            s = new Set(i),
            o = new Set(this._serverPinnedBcIds),
            a = this._pinSyncAbortController.signal,
            c = t.filter(p => {
              if (!Im(p)) return !1;
              if (s.has(p) || o.has(p)) return !0;
              const g = this._latestPinOperationByBcId.get(p);
              return g?.kind === "pin" && g.scopeSignal === a && !g.scopeSignal.aborted;
            }),
            l = c.length > 0 ? {
              source: "archive",
              kind: "unpin",
              bcIds: c,
              scopeSignal: a
            } : void 0;
          let u = !1;
          if (l !== void 0) {
            for (const p of l.bcIds) this._latestPinOperationByBcId.set(p, l);
            u = !0;
          }
          if (!Wd(i, r)) try {
            q$i(this.storageService, r), u = !0;
          } catch (p) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to persist local pinned agents", {
              error: p instanceof Error ? p : void 0
            });
          }
          const h = this._serverPinnedBcIds.filter(p => !n.has(p));
          Wd(this._serverPinnedBcIds, h) || (this._writeServerPinnedBcIds(h), u = !0), u && this._pinMutationGeneration++, this._syncPinnedAgentIds(), l !== void 0 && this._pinMutationSequencer.queue(() => this._runCloudPinOperation(l));
        }
        _queueInteractiveCloudPinOperation(e, t) {
          const n = {
            source: "interactive",
            kind: e,
            bcIds: [...new Set(t)],
            scopeSignal: this._pinSyncAbortController.signal,
            retryCount: 0
          };
          for (const i of n.bcIds) this._latestPinOperationByBcId.set(i, n);
          this._pinMutationGeneration++, this._pinMutationSequencer.queue(() => this._runCloudPinOperation(n));
        }
        _isCurrentPinMutationScope(e) {
          return !e.scopeSignal.aborted && e.scopeSignal === this._pinSyncAbortController.signal;
        }
        _bcIdsWithLatestPinOperation(e) {
          return e.bcIds.filter(t => this._latestPinOperationByBcId.get(t) === e);
        }