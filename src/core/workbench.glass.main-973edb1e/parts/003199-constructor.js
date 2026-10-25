constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M, N, O, U, j, $, H, W) {
          super(), this._storageService = t, this._fileService = r, this._browserAutomationService = a, this._layoutService = l, this._fileTreeService = c, this._editorService = u, this._glassAlertDialogService = d, this._prettyDialogService = h, this._analyticsService = p, this._logService = f, this._glassActiveAgentService = g, this._agentRepositoryService = _, this._prLifecycleStore = b, this._branchMetadataService = y, this._resourceOwnershipService = S, this._composerTerminalService = k, this._historyService = w, this._untitledTextEditorService = T, this._experimentService = I, this._composerPlanService = A, this._tmuxSessionService = P, this._workspaceConnectionService = M, this._cursorAuthenticationService = N, this._composerDataService = O, this._projectSubagentOpenStateService = $, this._realtimeVoiceService = H, this._automaticChangesDefaultAgentIds = new Set(), this._automaticDefaultActivationDepth = 0, this._reconcilerTabCloseDepth = 0, this._instanceId = xi(), this._isRestoring = !1, this._restoreSelectionDepth = 0, this._isFlushing = !1, this._shouldFlushAgain = !1, this._isShuttingDown = !1, this._recentlyClosedTabs = [], this._projectThreadsClosedByTab = new Map(), this._onDidChangeRecentlyClosedTabs = this._register(new Ze()), this.onDidChangeRecentlyClosedTabs = this._onDidChangeRecentlyClosedTabs.event, this._agentScopedAppTabIds = new Map(), this._recentAgentTabCache = new Map(), this._suppressRecentlyClosedDepth = 0, this._agentSwitchHeldForClosingCard = !1, this._projectAppTabPinned = !1, this._restrictEditorPanelToConfiguration = !1, this._restrictEditorPanelToMainBot = !1, this._nextOutputOpenRequestId = 1, this._pendingSideChatTabOpens = new Map(), this._tabsWithCloseInProgress = new Set(), this._dismissedPullRequestTabsByKey = new Map(), this._dismissedSideChatAgentIds = new Set(), this._pendingRestoredFileTabValidations = this._register(new ua()), this._onDidChangeDismissedPullRequestTabs = this._register(new Ze()), this._onDidChangeDismissedSideChats = this._register(new Ze()), this._programmaticCloseDepth = 0, this._onDidRequestOmnibarFocus = this._register(new Ze()), this._onDidRequestBrowserFind = this._register(new Ze()), this._onDidRequestTerminalFind = this._register(new Ze()), this._onDidRequestOutputFind = this._register(new Ze()), this._onDidRequestWebviewFocus = this._register(new Ze()), this._onDidRequestEditorPanelFocus = this._register(new Ze()), this._onDidRequestDefaultDiffScope = this._register(new Ze()), this.onDidRequestDefaultDiffScope = this._onDidRequestDefaultDiffScope.event, this._diffPresentationRequestId = 0, this._agentChangesInitialFilterScopeRequestId = 0, this._agentFilesFileRequestId = 0, this._editorPanelOpenSequence = 0, this._latestEditorPanelOpens = new Map(), this._onDidBeginEditorPanelOpen = this._register(new Ze()), this.onDidBeginEditorPanelOpen = this._onDidBeginEditorPanelOpen.event, this.onDidRequestOmnibarFocus = this._onDidRequestOmnibarFocus.event, this.onDidRequestBrowserFind = this._onDidRequestBrowserFind.event, this.onDidRequestTerminalFind = this._onDidRequestTerminalFind.event, this.onDidRequestOutputFind = this._onDidRequestOutputFind.event, this.onDidRequestWebviewFocus = this._onDidRequestWebviewFocus.event, this.onDidRequestEditorPanelFocus = this._onDidRequestEditorPanelFocus.event, this.onDidChangeDismissedPullRequestTabs = this._onDidChangeDismissedPullRequestTabs.event, this.onDidChangeDismissedSideChats = this._onDidChangeDismissedSideChats.event, this.onDidChangeMigrationHandoffReadOnlyState = UP._onDidChangeMigrationHandoffReadOnly.event, this._register(uXT(j, this._editorService, this)), this._register(e.onBeforeShutdown(() => {
            this._prepareForShutdown();
          })), this._register(e.onShutdownVeto(() => {
            this._isShuttingDown = !1, this._terminalTabs.resumeReconcileAfterVetoedShutdown();
          })), this._register(e.onBeforeShutdownError(() => {
            this._isShuttingDown = !1, this._terminalTabs.resumeReconcileAfterVetoedShutdown();
          })), this._terminalService = s, this._browserViewStore = o, this._workspaceContextService = i;
          const z = i.getWorkspace();
          this._workspaceIdentifier = _w(z), this._terminalWorkspaceGroupKey = EKt(z), this._isCloud = _b(this._workspaceIdentifier), this._isLocal = n.remoteAuthority === void 0, this.stableBrowserId = `${zog}/${z.id}`, this.manager = new xFv(this._experimentService.checkFeatureGate("glass_lazy_file_tabs", {
            disableExposureLog: !1
          }) ? oNc : Zin), this._historyAdapter = this._register(new KX_({
            activeWorkspaceAgentId: () => this._activeAgentBelongsToThisWorkspace() ? this._getCurrentAgentId() : void 0,
            agentBelongsToThisWorkspace: ee => this._agentBelongsToThisWorkspace(ee),
            activeTabId: () => this.getActiveTabId() ?? void 0,
            isProgrammaticTabChange: () => !this._isDeliberateTabActivation(),
            isReorganizingTabs: () => this.panes.isReorganizingTabs,
            isClosingTabs: () => this.manager.isClosingTabs,
            isTransferringTabs: () => this.manager.isTransferringTabs,
            previewFileOf: ee => this._previewFileOf(ee),
            hasTab: ee => this.manager.getTab({
              groupId: Ds,
              tabId: ee
            }) !== void 0,
            activateTabForLanding: ee => this._activateHistoryTab(ee)
          }, this._layoutService, U)), this.panes = new eoc({
            manager: this.manager,
            isTabVisibleInActiveContext: ee => {
              const te = this._getCurrentAgentId();
              return te === void 0 ? !0 : this.isTabVisibleForAgent(ee, te);
            },
            schedulePersist: () => this._schedulePersist(),
            runWhileRestoring: ee => this._runWhileRestoring(ee),
            onDidReorganizeTabs: () => this._historyAdapter.onTabsReorganized()
          }), this._register({
            dispose: () => this.panes.dispose()
          }), this._flatSeededTabs = new QX_({
            manager: this.manager,
            groupId: Ds,
            getNewTabGroupId: () => this.panes.getActiveGroupId(),
            getAppTabAvailability: () => this._flatAppTabAvailability,
            isAppTabActivatableFallback: ee => this._isFlatAppTabActivatableFallback(ee),
            getSeededBrowserId: () => this.stableBrowserId,
            isAppTabPinned: ee => ee === GMe && this._projectAppTabPinned,
            isProgrammaticCloseInProgress: () => this._programmaticCloseDepth > 0,
            onDidChangeDismissedSeededTabIds: () => {
              this._schedulePersist(), this._refreshRecentlyClosedTabs();
            },
            onDidUserCloseAppTab: (ee, te) => this._rememberClosedSeededAppTab(ee, te)
          }), this._editorPanelController = new VX_({
            manager: this.manager,
            groupId: Ds,
            getCurrentAgentId: () => this._getCurrentAgentId(),
            getFileOwnerAgentId: () => this._getCurrentFileOwnerAgentId(),
            createEmptyFilesAppTab: ee => this.createEmptyFilesAppTab(ee),
            getTabIdsForKind: ee => this._getTabIdsForKind(ee),
            findLastActiveTabIdForKind: ee => this._findLastActiveTabIdForKind(ee),
            getRememberedAgentScopedTabId: (ee, te) => this._getRememberedAgentScopedTabId(ee, te),
            createBrowserTab: ee => this.createBrowserTab(ee),
            activatePlanTab: () => this.activatePlanTab(),
            activateTerminalTab: () => this.activateTerminalTab(),
            activateStableAppTab: (ee, te) => this._activateStableAppTab(ee, te),
            activatePlanTabAsync: () => this._activatePlanTabAsync()
          }), this._persistenceBackend = this._createPersistenceBackend(this._storageService, z.id), this._browserLifecycleManager = this._register(new HX_({
            browserViewStore: o,
            getCurrentAgentId: () => this._getCurrentAgentId(),
            onDidChangeCurrentAgent: this._glassActiveAgentService.onDidChangeActiveAgentId,
            getComposerParentId: ee => this._getComposerParentId(ee),
            getPersistedBrowserSessions: () => this.getPersistedBrowserSessions(),
            getSavedUrl: ee => this._browserAutomationService.getLastUrl(ee),
            isAgentArchived: ee => this._agentRepositoryService.getAgentHeader(ee)?.isArchived.value,
            manager: this.manager,
            onDidArchiveAgent: this._agentRepositoryService.onDidArchiveAgent,
            resourceOwnershipService: this._resourceOwnershipService,
            schedulePersist: () => this._schedulePersist(),
            stableBrowserId: this.stableBrowserId,
            onDidCloseBrowserTab: ee => W.forgetBrowserTab(ee)
          })), this.onDidChangeBrowserWarmState = this._browserLifecycleManager.onDidChangeWarmState, this._terminalTabs = this._register(new cQ_({
            host: {
              isLocal: this._isLocal,
              isCloud: this._isCloud,
              getTerminalWorkspaceTarget: () => this.getTerminalWorkspaceTarget(),
              terminalWorkspaceTargetForAgent: ee => this._terminalWorkspaceTargetForAgent(ee),
              workspaceTerminalCwd: () => this._workspaceTerminalCwd(),
              activeAgentBelongsToThisWorkspace: () => this._activeAgentBelongsToThisWorkspace(),
              getCurrentAgentId: () => this._getCurrentAgentId(),
              currentBcId: () => this._currentBcId(),
              normalizeOptionalAgentId: ee => this._normalizeOptionalAgentId(ee),
              isTabVisibleForAgent: (ee, te) => this.isTabVisibleForAgent(ee, te),
              isRestoring: () => this._isRestoring,
              isShuttingDown: () => this._isShuttingDown,
              closeManagerTab: ee => this._closeManagerTab(ee),
              focusTabWhenReady: ee => this._focusTabWhenReady(ee),
              schedulePersist: () => this._schedulePersist(),
              getNewTabGroupId: () => this.panes.getActiveGroupId()
            },
            manager: this.manager,
            terminalService: this._terminalService,
            composerTerminalService: this._composerTerminalService,
            tmuxSessionService: this._tmuxSessionService,
            experimentService: this._experimentService,
            analyticsService: this._analyticsService,
            logService: this._logService,
            layoutService: this._layoutService,
            glassActiveAgentService: this._glassActiveAgentService,
            resourceOwnershipService: this._resourceOwnershipService,
            workspaceConnectionService: this._workspaceConnectionService,
            prettyDialogService: this._prettyDialogService
          })), this.onDidChangePtyConnecting = this._terminalTabs.onDidChangePtyConnecting, this._prTabLifecycleManager = this._register(new aQ_({
            manager: this.manager,
            glassActiveAgentService: this._glassActiveAgentService,
            agentRepositoryService: this._agentRepositoryService,
            prLifecycleStore: this._prLifecycleStore,
            branchMetadataService: this._branchMetadataService,
            getDismissedPullRequestTabUrls: () => this.getDismissedPullRequestTabUrls(),
            onDidChangeDismissedPullRequestTabs: this._onDidChangeDismissedPullRequestTabs.event,
            dismissPullRequestTab: ee => this.dismissPullRequestTab(ee),
            restorePullRequestTab: ee => this.restorePullRequestTab(ee),
            closeTab: ee => this.closeTab(ee),
            closeTabAsReconciler: ee => this._closeTabEntry(ee, {
              asReconciler: !0
            }),
            evictTemporaryTab: ee => this._historyAdapter.evictTemporaryTab(() => this._runWithRecentlyClosedSuppressed(() => this._closeTabEntry(ee, {
              asReconciler: !0
            }))),
            isTemporaryPullRequestTabsEnabled: () => j4i(this._experimentService),
            runAsReconciler: ee => this._runReconcilerTabClose(ee),
            flush: () => this.flush(),
            onDidMaterializePullRequestTabs: () => this._maybeStealAutomaticChangesDefaultToPrTab()
          })), this._navSurfaceTracker = new iQ_({
            getActiveTabId: () => this.getActiveTabId(),
            getActiveTabKind: ee => this.manager.getTab({
              groupId: Ds,
              tabId: ee
            })?.kind,
            isRestoring: () => this._isRestoring || this._restoreSelectionDepth > 0,
            isEditorPanelVisible: () => this._layoutService.getSnapshot().editorPanelVisible,
            getActiveAgentId: () => this._getCurrentAgentId(),
            activeAgentBelongsToThisWorkspace: () => {
              const ee = this._getCurrentAgentId();
              if (!ee) return !1;
              const te = this._agentWorkspaceIdentifier(ee);
              return te !== void 0 && te.id === this._workspaceIdentifier.id;
            },
            trackEvent: ee => this._analyticsService.trackEvent("glass.nav.surface_activated", ee),
            nowMs: () => Date.now()
          });
          const K = this.panes.tilingManager.subscribeAll(ee => {
            ee.type === "panel-focused" && (this._navSurfaceTracker.handleActiveTabMaybeChanged(), this._historyAdapter.onPaneFocused());
          });
          this._register({
            dispose: K
          });
          {
            const ee = this._layoutService.getSnapshot();
            let te = ee.editorPanelVisible,
              ie = ee.editorPanelFullscreen;
            this._register(this._layoutService.onDidChange(re => {
              const se = re.editorPanelVisible;
              se && !te && this._navSurfaceTracker.handleActiveTabMaybeChanged("panel-shown"), se !== te && this._historyAdapter.onPanelVisibilityChanged(se), ie && !re.editorPanelFullscreen && this._handOffFullscreenSubagentEditorTabToConversation(), te = se, ie = re.editorPanelFullscreen;
            }));
          }
          this._registerSideChatTabLabelSync(), this._registerSideChatTabReconciliation(), this._registerAgentChatTabLabelSync();
          const G = this.manager.subscribe("groupRegistered", ee => {
            ee.groupId === Ds && this._restoreRegisteredEditorGroup();
          });
          this._register({
            dispose: G
          }), this._register(this._glassActiveAgentService.onDidChangeActiveAgentId(ee => this._handleActiveAgentChanged(ee))), this._setupRecentlyClosedTabs(), this._setupProjectAppTabPin(), this._terminalTabs.initialize(), this._browserLifecycleManager.initialize(), this._setupTabCloseCleanup(), this._register({
            dispose: this._flatSeededTabs.setupDismissalTracking()
          }), this._register(this._untitledTextEditorService.onDidSave(({
            source: ee,
            target: te
          }) => {
            this._retargetSavedUntitledFileTabs(ee.toString(), te.toString());
          }));
          const Y = this.manager.subscribeAll(() => {
            this._maybeRememberActiveFile(), this._schedulePersist();
          });
          this._register({
            dispose: Y
          });
          const Q = this.manager.subscribe("activeTabIdChanged", ee => this._handleActiveTabIdChanged(ee));
          this._register({
            dispose: Q
          });
          const X = this.manager.subscribe("tabTransferred", ({
            tabId: ee
          }) => this._historyAdapter.onTabTransferred(ee));
          this._register({
            dispose: X
          }), this._register({
            dispose: D3w(this.manager, {
              isUserMove: () => this.panes.isUserTabMove,
              pin: ee => this._pinTemporaryTabOnUserMove(ee)
            })
          }), this.manager.registerGroup({
            name: jRl,
            groupId: Ds
          }), this._navSurfaceTracker.handleActiveTabMaybeChanged("panel-shown"), this._lastActiveAgentId = this._getCurrentAgentId();
        }
        get isPtyConnecting() {
          return this._terminalTabs.isPtyConnecting;
        }
        getPersistedBrowserSessions() {
          return this._persistenceBackend.getPersistedBrowserSessions();
        }
        get perBranchPrTabDescriptors() {
          return this._prTabLifecycleManager.descriptors;
        }
        showPullRequestTab(t, e) {
          this._revealEditorPanelForOwner(this._normalizeOptionalAgentId(this._getCurrentAgentId()) ?? uh), this._prTabLifecycleManager.showPullRequestTab(t, e);
        }
        openPullRequestTab(t) {
          this._prTabLifecycleManager.openPullRequestTab(t);
        }
        getDismissedPullRequestTabUrls() {
          return [...this._dismissedPullRequestTabsByKey.values()];
        }
        isDismissedPullRequestTabUrl(t) {
          const e = this._pullRequestTabDismissKey(t);
          return e !== void 0 && this._dismissedPullRequestTabsByKey.has(e);
        }
        dismissPullRequestTab(t) {
          const e = this._normalizePullRequestTabUrl(t),
            n = this._pullRequestTabDismissKey(t);
          !e || n === void 0 || this._dismissedPullRequestTabsByKey.has(n) || (this._dismissedPullRequestTabsByKey.set(n, e), this._onDidChangeDismissedPullRequestTabs.fire(), this._schedulePersist());
        }
        restorePullRequestTab(t) {
          const e = this._pullRequestTabDismissKey(t);
          e === void 0 || !this._dismissedPullRequestTabsByKey.delete(e) || (this._onDidChangeDismissedPullRequestTabs.fire(), this._schedulePersist());
        }
        _setDismissedPullRequestTabUrls(t) {
          const e = new Map();
          for (const n of t) {
            const i = this._normalizePullRequestTabUrl(n),
              r = this._pullRequestTabDismissKey(n);
            i && r !== void 0 && !e.has(r) && e.set(r, i);
          }
          if (!gQ_(new Set(this._dismissedPullRequestTabsByKey.keys()), new Set(e.keys()))) {
            this._dismissedPullRequestTabsByKey.clear();
            for (const [n, i] of e) this._dismissedPullRequestTabsByKey.set(n, i);
            this._onDidChangeDismissedPullRequestTabs.fire();
          }
        }
        _pullRequestTabDismissKey(t) {
          return Wye(this._normalizePullRequestTabUrl(t ?? ""));
        }
        _normalizePullRequestTabUrl(t) {
          return dN(t);
        }
        getDismissedSideChatAgentIds() {
          return [...this._dismissedSideChatAgentIds];
        }
        dismissSideChat(t) {
          oXT({
            agentId: t,
            agentRepositoryService: this._agentRepositoryService,
            dismissSideChat: e => this._recordDismissedSideChat(e),
            restoreSideChat: e => this.restoreSideChat(e),
            onError: Sr
          });
        }
        _recordDismissedSideChat(t) {
          const e = t.trim();
          if (!e || this._dismissedSideChatAgentIds.has(e)) return;
          const n = this._agentRepositoryService.getAgentHeader(e);
          !n || !y1(n) || n.isArchived.value === !0 || (this._dismissedSideChatAgentIds.add(e), this._onDidChangeDismissedSideChats.fire(), this._schedulePersist());
        }
        restoreSideChat(t) {
          const e = t.trim();
          !e || !this._dismissedSideChatAgentIds.delete(e) || (this._onDidChangeDismissedSideChats.fire(), this._schedulePersist());
        }
        _setDismissedSideChatAgentIds(t) {
          const e = new Set();
          for (const n of t) {
            const i = n.trim();
            i && e.add(i);
          }
          if (!gQ_(this._dismissedSideChatAgentIds, e)) {
            this._dismissedSideChatAgentIds.clear();
            for (const n of e) this._dismissedSideChatAgentIds.add(n);
            this._onDidChangeDismissedSideChats.fire();
          }
        }
        _handleActiveAgentChanged(t) {
          t && dNc(t, Date.now()), this._agentSwitchHeldForClosingCard ||= this._isClosingCardHoldingTabs(), this._agentSwitchHeldForClosingCard ? t && this._historyAdapter.tryRestoreClosedPanel(t) : this._switchTabsToAgent(t);
        }
        _isClosingCardHoldingTabs() {
          const t = this._layoutService.getSnapshot();
          return t.historyLandingHidesEditorPanel && t.editorPanelVisible && this._activeGroup()?.activeSelectionScope !== void 0;
        }
        applyAgentSwitchHeldForClosingCard() {
          this._agentSwitchHeldForClosingCard && (this._agentSwitchHeldForClosingCard = !1, this._switchTabsToAgent(this._getCurrentAgentId()));
        }
        _switchTabsToAgent(t) {
          this._navSurfaceTracker.beginSuppressedActivation(), this._historyAdapter.beginTabRestore();
          try {
            t && this._agentWorkspaceIdentifier(t)?.id === this._workspaceIdentifier.id && this._navSurfaceTracker.anchorActiveAgentSession();
            const e = this._lastActiveAgentId;
            this._lastActiveAgentId = t;
            const n = this._activeGroup();
            e && n?.activeTabId && (h1s({
              tabId: n.activeTabId,
              automaticDefaultLatched: this._automaticChangesDefaultAgentIds.has(e),
              kind: this._editorPanelTabKind(n.activeTabId)
            }) || this._recentAgentTabCache.set(e, {
              tabId: n.activeTabId,
              at: Date.now()
            })), this._settleDraftTabOwnership(e, t);
            let i = !1;
            t && (i = this._restorePendingMigratedTabs(t)), this._runRestoreSelection(() => {
              this._reconcileSeededRows(), this._reconcileSideChatEditorTabs(), t ? CXT({
                hasPendingMigrationFromThisWorkspace: r => this._getPendingMigrationFromThisWorkspaceToAgent(r) !== void 0,
                tryRestoreHistoryPanel: r => this._historyAdapter.tryRestore(r),
                tryRestoreCachedAgentTab: r => this._tryRestoreCachedAgentTab(r),
                tryRestoreRememberedAgentTerminal: r => this._terminalTabs.tryRestoreRememberedAgentTerminal(r),
                ensureActiveTabVisibleForAgent: r => this._ensureActiveTabVisibleForAgent(r)
              }, t, {
                didRestoreMigratedTabs: i
              }) : this._ensureActiveTabVisibleForAgent(uh);
            });
          } finally {
            this._historyAdapter.endTabRestore(), this._navSurfaceTracker.endSuppressedActivation();
          }
          UP._onDidChangeMigrationHandoffReadOnly.fire();
        }
        _maybeTrackBrowserActivated(t) {
          const e = this.manager.getTab({
            groupId: Ds,
            tabId: t
          });
          jKC({
            isRestoring: this._isRestoring,
            activatedTabKind: e?.kind
          }) && this._analyticsService.trackEvent("glass.browser.activated");
        }
        _markBrowserTabActivatedForPersistence(t) {
          const e = this.manager.getTab({
            groupId: Ds,
            tabId: t
          });
          if (e?.kind !== Ot.Browser || e.props.persistencePolicy !== "afterActivation") return;
          const {
            persistencePolicy: n,
            ...i
          } = e.props;
          this.manager.replace({
            groupId: Ds,
            tabId: t,
            kind: Ot.Browser,
            props: i
          });
        }
        _ensureActiveTab() {
          const t = this._activeGroup();
          if (!t) return;
          if (t.activeSelectionScope !== void 0) {
            t.ensureActiveTab();
            return;
          }
          this._cleanupLegacyPersistedRows();
          const e = this._isContextTabEnabledForAgent(this._getCurrentAgentId()),
            n = this._getFallbackActiveTabId(e);
          let i = t.tabs.find(s => s.id === n)?.id;
          if (i === void 0) {
            if (e && t.id === Ds && this._restoreSeededAppRow(GMe, "active-tab-fallback")) return;
            const s = t.tabs.find(o => o.kind !== Ot.Pr && (!e || o.id !== $O))?.id;
            s !== void 0 && s !== WVe && (i = s);
          }
          if (i) {
            this._runAutomaticDefaultActivation(() => {
              this.manager.setActive({
                groupId: t.id,
                tabId: i,
                force: !0
              }), this._noteAutomaticDefaultIfActivated(i);
            });
            return;
          }
          if (t.id !== Ds) return;
          const r = this._panelReplacementAutoSeedPolicy;
          if (r !== void 0) {
            if (!e && aWs($O, r)) {
              let s = !1;
              if (this._runAutomaticDefaultActivation(() => {
                s = this._restoreSeededAppRow($O, "active-tab-fallback"), s && this._noteAutomaticDefaultIfActivated($O);
              }), s) return;
            }
            aWs(WVe, r) && this._restoreSeededAppRow(WVe, "active-tab-fallback");
          }
        }
        _getFallbackActiveTabId(t, e = this._activeGroup()) {
          return Bx0({
            isCloud: this._isCloud,
            hasPullRequestTab: this.manager.hasTab({
              groupId: Ds,
              tabId: m1s
            }),
            prefersEnvironmentSetupTab: this._shouldPreferEnvironmentSetupFallbackTab(),
            prefersProjectAppTab: t,
            changesTabAvailable: this._isChangesTabActivatable(),
            preferChangesAsDefault: this._panelReplacementAutoSeedPolicy !== void 0 && aWs($O, this._panelReplacementAutoSeedPolicy),
            preferredPrTabId: this._findPreferredPrTabId(e)
          });
        }
        _findPreferredPrTabId(t = this._activeGroup()) {
          if (t !== void 0) return Ux0(t.tabs, this._getCurrentAgentId());
        }
        _editorPanelTabKind(t) {
          const e = this.manager.findGroupIdForTab(t) ?? Ds;
          return this.manager.getTab({
            groupId: e,
            tabId: t
          })?.kind;
        }
        _runAutomaticDefaultActivation(t) {
          this._automaticDefaultActivationDepth += 1;
          try {
            t();
          } finally {
            this._automaticDefaultActivationDepth -= 1;
          }
        }
        _runReconcilerTabClose(t) {
          this._reconcilerTabCloseDepth += 1;
          try {
            t();
          } finally {
            this._reconcilerTabCloseDepth -= 1;
          }
        }
        _noteAutomaticDefaultIfActivated(t) {
          const e = this._getCurrentAgentId();
          if (e === void 0) return;
          if (t === $O) {
            this._automaticChangesDefaultAgentIds.add(e);
            return;
          }
          const n = this.manager.findGroupIdForTab(t);
          (n === void 0 ? void 0 : this.manager.getTab({
            groupId: n,
            tabId: t
          }))?.kind === Ot.Pr && this._automaticChangesDefaultAgentIds.add(e);
        }
        _clearAutomaticChangesDefaultLatch() {
          const t = this._getCurrentAgentId();
          t !== void 0 && this._automaticChangesDefaultAgentIds.delete(t);
        }
        _isAutomaticOrReconcilerActivation() {
          return this._automaticDefaultActivationDepth > 0 || this._reconcilerTabCloseDepth > 0;
        }
        _handleActiveTabIdChanged(t) {
          if (t.tabId === null) {
            if (t.groupId === Ds) {
              const n = this.manager.getGroup(Ds);
              n && n.activeTabId === null && n.activeSelectionScope === void 0 && this._ensureActiveTab(), this._navSurfaceTracker.handleActiveTabMaybeChanged();
            }
            this._historyAdapter.onActiveTabChanged(null);
            return;
          }
          !t.isScopeReselection && this._isDeliberateTabActivation() && (this._persistenceBackend.cancelPendingAgentScopedActiveTarget(), this._clearAutomaticDefaultLatchIfUserChoseTab()), this._terminalTabs.syncRememberedTerminalSelectionForActiveTab(t.tabId), this._markBrowserTabActivatedForPersistence(t.tabId), this._maybeTrackBrowserActivated(t.tabId), this._navSurfaceTracker.handleActiveTabMaybeChanged(), this._rememberAgentScopedActiveTab(t.tabId), this._historyAdapter.onActiveTabChanged(t.tabId, t.isScopeReselection);
        }
        _isDeliberateTabActivation() {
          return !this._isRestoring && this._restoreSelectionDepth === 0 && !this._isAutomaticOrReconcilerActivation();
        }
        _clearAutomaticDefaultLatchIfUserChoseTab() {
          this._isAutomaticOrReconcilerActivation() || this._clearAutomaticChangesDefaultLatch();
        }
        _maybeStealAutomaticChangesDefaultToPrTab() {
          const t = this._getCurrentAgentId();
          if (t === void 0 || !this._automaticChangesDefaultAgentIds.has(t)) return;
          const e = this.manager.getGroup(Ds);
          if (e === void 0) return;
          if (e.activeTabId !== null && e.activeTabId !== $O) {
            this.manager.getTab({
              groupId: Ds,
              tabId: e.activeTabId
            })?.kind !== Ot.Pr && this._automaticChangesDefaultAgentIds.delete(t);
            return;
          }
          const n = this._findPreferredPrTabId(e);
          n !== void 0 && this._runAutomaticDefaultActivation(() => {
            this.manager.setActive({
              groupId: Ds,
              tabId: n,
              force: !0
            });
          });
        }
        _isChangesTabActivatable() {
          const t = this._getCurrentAgentId();
          if (!t) return !0;
          const e = this._agentRepositoryService.getAgentHeader(t)?.environment.value;
          return !bA(e);
        }
        _shouldPreferEnvironmentSetupFallbackTab() {
          var t = [];
          try {
            if (!this._isCloud) return !1;
            const i = this._getCurrentAgentId();
            if (!i) return !1;
            const r = Jin(t, this._agentRepositoryService.getAgent(i));
            return r ? Ien(r) : !1;
          } catch (i) {
            var e = i,
              n = !0;
          } finally {
            ern(t, e, n);
          }
        }
        _runWithProgrammaticClose(t) {
          this._programmaticCloseDepth++;
          try {
            return t();
          } finally {
            this._programmaticCloseDepth--;
          }
        }
        _runWithRecentlyClosedSuppressed(t) {
          this._suppressRecentlyClosedDepth++;
          try {
            return t();
          } finally {
            this._suppressRecentlyClosedDepth--;
          }
        }
        _reconcileSeededRows() {
          this._flatSeededTabs.reconcileAppTabs(), this._cleanupLegacyPersistedRows();
        }
        _cleanupLegacyPersistedRows() {
          if (!this.manager.getGroup(Ds)) return;
          const t = new Set();
          for (const e of this.manager.getAllTabs()) vQ_(e) && t.add(e.id);
          t.size !== 0 && this._runWithProgrammaticClose(() => {
            for (const e of t) this._closeManagerTab(e, {
              force: !0
            });
          });
        }
        _isFlatAppTabActivatableFallback(t) {
          switch (t) {
            case GMe:
              return this._isContextTabEnabledForAgent(this._getCurrentAgentId());
            case WMe:
              {
                const r = this._getCurrentAgentId();
                return this._shouldPreferEnvironmentSetupFallbackTab() || r !== void 0 && d9v(r);
              }
            case $O:
              return this._isChangesTabActivatable();
            case HVe:
              return this._isCloud;
            case WVe:
              {
                var e = [];
                try {
                  const r = this._getCurrentAgentId();
                  if (!r) return !0;
                  const s = Jin(e, this._agentRepositoryService.getAgent(r));
                  return p9v(s);
                } catch (r) {
                  var n = r,
                    i = !0;
                } finally {
                  ern(e, n, i);
                }
              }
            case HRl:
              return !1;
          }
        }
        _isContextTabEnabledForAgent(t) {
          if (t === void 0) return !1;
          const e = this._agentRepositoryService.getAgentHeader(t);
          if (e === void 0) return !1;
          const n = e.subagentParentId?.trim(),
            i = n !== void 0 && n.length > 0 ? this._agentRepositoryService.getAgentHeader(n) : void 0;
          return GX_({
            header: e,
            parentHeader: i
          });
        }
        getTerminalWorkspaceTarget() {
          return this._terminalWorkspaceTargetForIdentifier(this._workspaceIdentifier);
        }
        _workspaceTerminalCwd() {
          return this.getTerminalWorkspaceTarget().cwd;
        }
        _activeAgentBelongsToThisWorkspace() {
          const t = this._glassActiveAgentService.getActiveAgentId();
          return t ? this._agentBelongsToThisWorkspace(t) : !0;
        }
        _agentBelongsToThisWorkspace(t) {
          const e = this._agentWorkspaceIdentifier(t);
          return e ? e.id === this._workspaceIdentifier.id : !0;
        }
        _restoreSeededAppRow(t, e) {
          return lQ_({
            tabId: t,
            isPresent: this.manager.hasTab({
              groupId: Ds,
              tabId: t
            }),
            isDismissed: this._flatSeededTabs.isDismissed(t),
            isSeedEligible: !0,
            panelIntentVisible: !1,
            trigger: e
          }).action === "skip" ? !1 : this._flatSeededTabs.tryActivateAppTab(t);
        }
        _agentWorkspaceIdentifier(t) {
          var e = [];
          try {
            const r = this._agentRepositoryService.getAgentHeader(t)?.environment.value;
            return r || Jin(e, this._agentRepositoryService.getAgent(t))?.workspaceIdentifier;
          } catch (r) {
            var n = r,
              i = !0;
          } finally {
            ern(e, n, i);
          }
        }
        _terminalWorkspaceTargetForAgent(t) {
          const e = this._agentWorkspaceIdentifier(t);
          if (e) return this._terminalWorkspaceTargetForIdentifier(e);
        }
        _terminalWorkspaceTargetForIdentifier(t) {
          return ZXT(t, this._workspaceContextService.getWorkspace().folders[0]?.uri);
        }
        _currentBcId() {
          const t = this._workspaceContextService.getWorkspace(),
            e = _w(t),
            n = Kl(e) ? e.uri : Eh(e) ? e.configPath : void 0;
          return pF(n?.authority);
        }
        activateApp(t, e) {
          if (t === "file") {
            const n = e?.agentId ?? this._getCurrentFileOwnerAgentId();
            this._normalizeLegacyUntitledFilesLauncher(n);
            const i = this._currentBcId();
            i && this._analyticsService.trackEvent("agent_layout.cloud_workspace_viewed", {
              bcId: i
            });
          }
          this._editorPanelController.activateApp(t, e);
        }
        _createPersistenceBackend(t, e) {
          const n = this._createPersistenceRuntime();
          return new mQ_(t, e, n);
        }