_createPersistenceRuntime() {
          return {
            manager: this.manager,
            stableBrowserId: this.stableBrowserId,
            browserViewStore: this._browserViewStore,
            getDismissedPullRequestTabUrls: () => this.getDismissedPullRequestTabUrls(),
            setDismissedPullRequestTabUrls: t => this._setDismissedPullRequestTabUrls(t),
            isDismissedPullRequestTabUrl: t => this.isDismissedPullRequestTabUrl(t),
            getDismissedSideChatAgentIds: () => this.getDismissedSideChatAgentIds(),
            setDismissedSideChatAgentIds: t => this._setDismissedSideChatAgentIds(t),
            getCurrentAgentId: () => this._getCurrentAgentId(),
            ensureActiveTab: () => this._ensureActiveTab(),
            activateAgentScopedTabKind: (t, e) => this.activateAgentScopedTabKind(t, e),
            shouldSkipWorkspaceTabRestore: t => vQ_(t) || t.id === SQ_ || t.kind === Ot.SideChat && typeof t.props.agentId == "string" && this._dismissedSideChatAgentIds.has(t.props.agentId.trim()) ? !0 : this._shouldSkipPersistence(t.kind),
            isPreviewTab: t => this._isPreviewTab(t),
            isPersistableWorkspaceTab: t => this._isPersistableWorkspaceTab(t),
            isPersistableOwnedBrowserTabForAgent: (t, e) => this._isPersistableOwnedBrowserTabForAgent(t, e),
            isPersistableOwnedFileTabForAgent: (t, e) => this._isPersistableOwnedFileTabForAgent(t, e),
            validateRestoredFileTab: t => this._validateRestoredFileTab(t),
            isPersistableOwnedPlanTabForAgent: (t, e) => this._isPersistableOwnedPlanTabForAgent(t, e),
            isPersistableOwnedCanvasTabForAgent: (t, e) => this._isPersistableOwnedCanvasTabForAgent(t, e),
            getAgentScopedAppTabIds: t => this._agentScopedAppTabIds.get(t),
            setAgentScopedAppTabIds: (t, e) => {
              if (e === void 0) {
                this._agentScopedAppTabIds.delete(t);
                return;
              }
              this._agentScopedAppTabIds.set(t, {
                ...e
              });
            },
            getRememberedAgentTerminalSelections: () => this._terminalTabs.getRememberedAgentTerminalSelectionsSnapshot(),
            setRememberedAgentTerminalSelections: t => this._terminalTabs.setRememberedAgentTerminalSelectionsFromPersistence(t),
            isWorkspaceBrowserTab: t => Uog(t),
            runWhileRestoring: t => this._runWhileRestoring(t),
            getDismissedSeededTabIds: () => this._flatSeededTabs.getDismissedTabIds(),
            setDismissedSeededTabIds: t => this._flatSeededTabs.setDismissedTabIds(t),
            shouldSkipStableTabRestore: () => !0
          };
        }
        _runWhileRestoring(t) {
          const e = this._isRestoring;
          this._isRestoring = !0;
          try {
            return t();
          } finally {
            this._isRestoring = e, e || this._navSurfaceTracker?.handleActiveTabMaybeChanged("panel-shown");
          }
        }
        _runRestoreSelection(t) {
          this._restoreSelectionDepth++;
          try {
            return t();
          } finally {
            this._restoreSelectionDepth--;
          }
        }
        _validateRestoredFileTab(t) {
          const e = t.props.filePath;
          if (!e || t.dirty === !0) return;
          let n;
          try {
            n = st.parse(e);
          } catch {
            return;
          }
          if (n.scheme === Mt.untitled) return;
          const i = async () => {
            if (!this._fileService.hasProvider(n)) return !1;
            try {
              return await this._fileService.stat(n), !0;
            } catch (s) {
              if ((s instanceof Error ? aM(s) : Ude.FILE_OTHER_ERROR) !== Ude.FILE_NOT_FOUND) return !0;
            }
            const r = this.manager.getTab({
              groupId: Ds,
              tabId: t.id
            });
            return r?.kind !== Ot.File || r.props.filePath !== e || this._isDirtyFileTab(r) || this._closeTabNow(t.id), !0;
          };
          i().then(r => {
            if (r) return;
            const s = new Pt();
            this._pendingRestoredFileTabValidations.set(t.id, s);
            const o = () => {
                this._pendingRestoredFileTabValidations.get(t.id) === s ? this._pendingRestoredFileTabValidations.deleteAndDispose(t.id) : s.dispose();
              },
              a = () => {
                i().catch(Sr).finally(o);
              };
            s.add(this._fileService.onDidChangeFileSystemProviderRegistrations(l => {
              l.scheme === n.scheme && l.added && a();
            })), i().then(l => {
              l && o();
            }, Sr);
          }).catch(Sr);
        }
        _getCurrentAgentId() {
          return this._glassActiveAgentService.getActiveAgentId();
        }
        _getComposerParentId(t) {
          const e = this._composerDataService.getHandleIfLoaded(t),
            n = e ? this._composerDataService.getComposerData(e)?.subagentInfo?.parentComposerId : void 0;
          return n !== void 0 ? n : this._composerDataService.allComposersData.allComposers.find(i => i.composerId === t)?.subagentInfo?.parentComposerId;
        }
        _getCurrentFileOwnerAgentId() {
          return this._getCurrentAgentId() ?? uh;
        }
        _normalizeOptionalAgentId(t) {
          if (!(t === void 0 || t === "")) return L9e(t, e => this._agentRepositoryService.getAgentHeader(e));
        }
        _revealEditorPanelForOwner(t) {
          if (t) {
            this._layoutService.setEditorPanelVisibilityForAgent(t, !0);
            return;
          }
          this._layoutService.setEditorPanelVisibility({
            source: "local-user-intent",
            visible: !0
          });
        }
        _getTabIdsForKind(t) {
          if (!this.manager.getGroup(Ds)) return [];
          const n = this._normalizeOptionalAgentId(t.agentId) ?? (t.kind === Ot.File || t.kind === Ot.Browser ? this._getCurrentFileOwnerAgentId() : this._getCurrentAgentId());
          return this.manager.getAllTabs().filter(i => {
            if (i.kind !== t.kind) return !1;
            switch (i.kind) {
              case Ot.Browser:
                return n !== void 0 && this.isTabVisibleForAgent(i, n);
              case Ot.File:
              case Ot.Plan:
              case Ot.Pr:
              case Ot.Canvas:
                return i.props.ownerAgentId === void 0 ? !0 : n !== void 0 && (i.props.ownerAgentId === n || this._isPendingMigratedSourceTabVisibleForAgent(i, n));
              case Ot.AgentChanges:
              case Ot.AgentVnc:
                return i.props.ownerAgentId === void 0 || i.props.ownerAgentId === n || n !== void 0 && this._isPendingMigratedSourceTabVisibleForAgent(i, n);
              default:
                return !0;
            }
          }).map(i => i.id);
        }
        _findLastActiveTabIdForKind(t) {
          const e = this._getTabIdsForKind(t),
            n = t.kind;
          let i,
            r = -1;
          for (const s of e) {
            const o = this.manager.getTab({
              groupId: Ds,
              tabId: s
            });
            if (!o || o.kind !== n) continue;
            const a = o.lastActiveTime ?? 0;
            a > r && (r = a, i = o.id);
          }
          return i;
        }
        _getRememberedAgentScopedTabId(t, e) {
          const n = this._agentScopedAppTabIds.get(e)?.[t];
          if (n && this._getTabIdsForKind({
            kind: t,
            agentId: e
          }).includes(n)) return n;
        }
        _rememberAgentScopedActiveTab(t) {
          const e = this.manager.getTab({
            groupId: Ds,
            tabId: t
          });
          if (e) switch (e.kind) {
            case Ot.Plan:
              {
                const n = this._getCurrentAgentId();
                if (!n) return;
                const i = this._agentScopedAppTabIds.get(n) ?? {};
                i[Ot.Plan] = t, this._agentScopedAppTabIds.set(n, i);
                return;
              }
            case Ot.Browser:
            case Ot.File:
            case Ot.Canvas:
              {
                const n = e.kind === Ot.Browser ? $le(e.props) : e.props.ownerAgentId;
                if (!n) return;
                const i = this._agentScopedAppTabIds.get(n) ?? {};
                i[e.kind] = t, this._agentScopedAppTabIds.set(n, i);
                return;
              }
            default:
              return;
          }
        }
        _isPreviewTab(t) {
          if (!t) return !1;
          switch (t.kind) {
            case Ot.Browser:
            case Ot.File:
            case Ot.Terminal:
            case Ot.Pr:
              return "preview" in t.props && t.props.preview === !0;
            case Ot.Canvas:
            case Ot.AgentChanges:
            case Ot.AgentFiles:
            case Ot.AgentVnc:
            case Ot.AgentChat:
            case Ot.Diff:
            case Ot.EnvironmentSetup:
            case Ot.Gallery:
            case Ot.ColorReference:
            case Ot.Output:
            case Ot.Plan:
            case Ot.Vnc:
            case Ot.SideChat:
            case Ot.Context:
            case Ot.MainBotTasks:
            case Ot.AgentContext:
            case Ot.Machine:
            case Ot.VoiceCallTranscript:
              return !1;
            default:
              return t.kind;
          }
        }
        _getPreviewSlotTabs(t, e) {
          return this.manager.getAllTabs().filter(n => n.kind !== t ? !1 : n.kind === Ot.Browser ? $le(n.props) === e : n.kind === Ot.File ? n.props.ownerAgentId === e : !0);
        }
        _shouldSkipPersistence(t) {
          return $KC(t);
        }
        _isPersistableOwnedBrowserTabForAgent(t, e) {
          return t.kind === Ot.Browser && $le(t.props) === e && t.props.persistencePolicy !== "afterActivation" && t.props.transient !== !0 && !this._isPreviewTab(t);
        }
        _isPersistableOwnedFileTabForAgent(t, e) {
          return t.kind === Ot.File && t.props.ownerAgentId === e && !this._isPreviewTab(t);
        }
        _isPersistableOwnedPlanTabForAgent(t, e) {
          return t.kind === Ot.Plan && t.props.ownerAgentId === e && !this._isPreviewTab(t);
        }
        _isPersistableOwnedCanvasTabForAgent(t, e) {
          return t.kind === Ot.Canvas && t.props.ownerAgentId === e;
        }
        _isPersistableWorkspaceTab(t) {
          if (this._shouldSkipPersistence(t.kind)) return !1;
          switch (t.kind) {
            case Ot.File:
              return t.props.ownerAgentId === void 0 && !this._isPreviewTab(t);
            case Ot.Browser:
              return Uog(t) && !this._isPreviewTab(t);
            case Ot.Terminal:
              return !this._isPreviewTab(t) && t.props.agentControlled !== !0 && typeof t.props.terminalPersistenceId == "string" && t.props.terminalPersistenceId.length > 0;
            case Ot.Canvas:
              return t.props.ownerAgentId === void 0;
            case Ot.Diff:
            case Ot.EnvironmentSetup:
            case Ot.Gallery:
            case Ot.ColorReference:
            case Ot.Output:
            case Ot.Vnc:
            case Ot.SideChat:
            case Ot.AgentChat:
              return !0;
            case Ot.Pr:
              return !this._isPreviewTab(t);
            case Ot.AgentChanges:
            case Ot.AgentVnc:
            case Ot.AgentContext:
            case Ot.Machine:
              return t.props.ownerAgentId === void 0;
            case Ot.AgentFiles:
              return !1;
            case Ot.Plan:
              return t.props.ownerAgentId === void 0 && !this._isPreviewTab(t);
            case Ot.VoiceCallTranscript:
              return !0;
            case Ot.Context:
            case Ot.MainBotTasks:
              return !0;
            default:
              return t;
          }
        }
        _restore() {
          this._persistenceBackend.restore();
        }
        _restoreRegisteredEditorGroup() {
          this._historyAdapter.beginTabRestore();
          try {
            this._restore();
            const t = this._getCurrentAgentId();
            let e = !1;
            t && (this._persistenceBackend.ensureAgentTabStateLoaded(t), e = this._restorePendingMigratedTabs(t)), this.panes.initializeFromPersisted(this._persistenceBackend.getPersistedPanels()), this._flushPendingSideChatTabOpens(), this._reconcileSideChatEditorTabs(), this._terminalTabs.fullReconcileTerminalTabs(), this._browserLifecycleManager.fullReconcile(), this._reconcileSeededRows(), this._prTabLifecycleManager.reconcileNow();
            const n = t && !e ? this._terminalTabs.tryRestoreRememberedAgentTerminal(t) : !1;
            this._runRestoreSelection(() => TXT({
              tryRestoreHistoryPanel: i => this._historyAdapter.tryRestore(i),
              getActiveTabId: () => this._activeGroup()?.activeTabId,
              ensureActiveTab: () => this._ensureActiveTab(),
              revealPanelForRestoredTerminal: () => {
                this._layoutService.isEditorPanelIntendedVisibleForAgent(t) && this._layoutService.setEditorPanelVisibility({
                  source: "local-user-intent",
                  visible: !0
                });
              }
            }, {
              activeAgentId: t,
              didRestoreRememberedTerminal: n
            }));
          } finally {
            this._historyAdapter.endTabRestore();
          }
          this._maybeRememberActiveFile(), this._navSurfaceTracker.handleActiveTabMaybeChanged("panel-shown");
        }
        ensureAgentTabStateLoaded(t) {
          this._persistenceBackend.ensureAgentTabStateLoaded(t), this._runRestoreSelection(() => this.panes.redistributeClaimedTabs()), this._browserLifecycleManager.fullReconcile();
        }
        ensureAgentTabStatesLoaded(t) {
          this._persistenceBackend.ensureAgentTabStatesLoaded(t), this._runRestoreSelection(() => this.panes.redistributeClaimedTabs()), this._browserLifecycleManager.fullReconcile();
        }
        isBrowserViewWarm(t) {
          return this._browserLifecycleManager.isBrowserWarm(t);
        }
        ensureBrowserViewRegistered(t, e) {
          this._browserLifecycleManager.ensureBrowserViewRegistered(t, e);
        }
        resolveBrowserRestoreUrl(t, e) {
          return this._browserLifecycleManager.resolveRestoreUrl(t, e);
        }
        _schedulePersist() {
          if (!this._isShuttingDown) {
            if (this._isFlushing) {
              this._shouldFlushAgain = !0;
              return;
            }
            this._throttleTimer === void 0 && (this._throttleTimer = setTimeout(() => {
              this._throttleTimer = void 0, this._isFlushing = !0;
              try {
                this.flush();
              } finally {
                this._isFlushing = !1;
              }
              this._shouldFlushAgain && (this._shouldFlushAgain = !1, this._schedulePersist());
            }, qog));
          }
        }
        _prepareForShutdown() {
          this._isShuttingDown || (this._isShuttingDown = !0, this._throttleTimer !== void 0 && (clearTimeout(this._throttleTimer), this._throttleTimer = void 0), this._shouldFlushAgain = !1, this.flush());
        }
        flush() {
          if (this._isRestoring) return;
          const t = this.manager.getGroup(Ds);
          t && this._persistenceBackend.flush({
            tabs: this.panes.getTabsInPaneOrder(),
            stableTabs: t.stableTabs,
            activeTabId: this._persistedActiveTabId(),
            panels: this.panes.buildPersistedPanels()
          });
        }
        _persistedActiveTabId() {
          const t = this._activeGroup()?.activeTabId ?? null,
            e = this._getCurrentAgentId();
          return h1s({
            tabId: t,
            automaticDefaultLatched: e !== void 0 && this._automaticChangesDefaultAgentIds.has(e),
            kind: t === null ? void 0 : this._editorPanelTabKind(t)
          }) ? null : t;
        }
        _activeGroup() {
          return this.manager.getGroup(this.panes.getActiveGroupId()) ?? this.manager.getGroup(Ds);
        }
        getActiveTabId() {
          return this._activeGroup()?.activeTabId ?? null;
        }
        shouldTabTakeFocusOnMount(t) {
          return this._historyAdapter.isLandingTab(t) ? !1 : !this.panes.isTilingActive || this.manager.findGroupIdForTab(t) === this.panes.getActiveGroupId();
        }
        _pushToActiveGroup(t) {
          return this._pushToGroup(this.panes.getActiveGroupId(), t);
        }
        _resolveOpenGroupId(t) {
          if (t && this.manager.getGroup(t)) return t;
          const e = this.panes.getActiveGroupId();
          return this.manager.getGroup(e) ? e : Ds;
        }
        _resolveOpenGroupIdForTrigger(t) {
          if (t.openTrigger !== "automatic") return this.panes.getActiveGroupId();
          const e = this.panes.resolveAutomaticOpenGroup(t.kind);
          return this._logService.trace(`[GlassTabPersistence] automatic ${t.kind} open placed in '${e.groupId}' (rule: ${e.ruleId})`), e.groupId;
        }
        _runForOpenTrigger(t, e) {
          return t === "automatic" ? this.panes.runAsAutomaticOpen(e) : e();
        }
        _splitTabRightInFullscreenIfEligible(t) {
          t.splitRightInFullscreen !== !0 || !this.panes.isTilingActive || !this._layoutService.getSnapshot().editorPanelFullscreen || Ut.innerWidth < _Q_ || this.panes.tilingManager.getPanelIds().length !== 1 || this.panes.splitPaneWithTab({
            targetPaneId: t.targetPaneId,
            zone: "right",
            tabId: t.tabId
          });
        }
        _pushToGroup(t, e) {
          return this.manager.push({
            ...e,
            groupId: this._resolveOpenGroupId(t)
          });
        }
        _maybeRememberActiveFile() {
          const t = this._activeGroup()?.activeTabId;
          if (this._isRestoring) return;
          if (!t) {
            this._lastObservedActiveFileUri = void 0;
            return;
          }
          const e = this.manager.getTab({
            groupId: Ds,
            tabId: t
          });
          if (e?.kind !== Ot.File) {
            this._lastObservedActiveFileUri = void 0;
            return;
          }
          const n = e.props.filePath;
          !n || n === this._lastObservedActiveFileUri || (this._lastObservedActiveFileUri = n, this._historyService.addToHistory({
            resource: st.parse(n)
          }));
        }
        _setupProjectAppTabPin() {
          this._register({
            dispose: this.manager.subscribe("tabPushed", ({
              tabId: t
            }) => {
              t === GMe && this._syncProjectAppTabPin();
            })
          });
        }
        _syncProjectAppTabPin() {
          const t = this.manager.findGroupIdForTab(GMe);
          t !== void 0 && this.manager.setPinned({
            groupId: t,
            tabId: GMe,
            pinned: this._projectAppTabPinned
          });
        }
        _setupRecentlyClosedTabs() {
          const t = this.manager.subscribe("tabClosed", e => {
            if (e.isTransfer || PDt(e.tabId)) return;
            const n = this._toRecentlyClosedTabEntry(e);
            n && this._rememberRecentlyClosedTab(n);
          });
          this._register({
            dispose: t
          });
        }
        _rememberClosedSeededAppTab(t, e) {
          const n = e.kind === Ot.Context ? e.props.section : void 0;
          this._rememberRecentlyClosedTab({
            kind: "seededApp",
            tabId: t,
            ...(n !== void 0 ? {
              projectSection: n
            } : {})
          });
        }
        _rememberRecentlyClosedTab(t) {
          if (this._suppressRecentlyClosedDepth > 0) return;
          this._recentlyClosedTabs.push({
            ...t,
            sequence: RFv()
          });
          const e = this._recentlyClosedTabs.length - qRl;
          e > 0 && this._recentlyClosedTabs.splice(0, e), this._refreshRecentlyClosedTabs();
        }
        _refreshRecentlyClosedTabs() {
          const t = this.newestRestorableRecentlyClosedSequence();
          t !== this._lastReportedRestorableSequence && (this._lastReportedRestorableSequence = t, this._onDidChangeRecentlyClosedTabs.fire());
        }
        _toRecentlyClosedTabEntry(t) {
          const e = {
            groupId: t.groupId,
            tabId: t.tabId,
            index: t.index ?? 0
          };
          switch (t.kind) {
            case Ot.Browser:
              return t.props.transient || t.props.preview ? void 0 : {
                ...e,
                kind: Ot.Browser,
                url: this.resolveBrowserRestoreUrl(t.props.browserId, t.props.initialUrl),
                props: t.props
              };
            case Ot.Terminal:
              return t.props.preview ? void 0 : {
                ...e,
                kind: Ot.Terminal,
                props: t.props
              };
            case Ot.File:
              return t.props.preview ? void 0 : {
                ...e,
                kind: Ot.File,
                props: t.props
              };
            case Ot.Output:
              return {
                ...e,
                kind: Ot.Output,
                props: t.props
              };
            case Ot.Canvas:
              return {
                ...e,
                kind: Ot.Canvas,
                props: t.props
              };
            case Ot.Gallery:
              return {
                ...e,
                kind: Ot.Gallery,
                props: t.props
              };
            case Ot.ColorReference:
              return {
                ...e,
                kind: Ot.ColorReference,
                props: t.props
              };
            case Ot.Vnc:
              return {
                ...e,
                kind: Ot.Vnc,
                props: t.props
              };
            case Ot.AgentVnc:
              return {
                ...e,
                kind: Ot.AgentVnc,
                props: t.props
              };
            case Ot.AgentChanges:
              return {
                ...e,
                kind: Ot.AgentChanges,
                props: t.props
              };
            case Ot.AgentFiles:
              return {
                ...e,
                kind: Ot.AgentFiles,
                props: t.props
              };
            case Ot.Plan:
              return {
                ...e,
                kind: Ot.Plan,
                props: t.props
              };
            case Ot.Pr:
              {
                const n = t.props.prUrl?.trim() || this._normalizePullRequestTabUrl(aEe(t.tabId) ?? ""),
                  i = sV(n),
                  {
                    preview: r,
                    ...s
                  } = t.props;
                return {
                  ...e,
                  kind: Ot.Pr,
                  ...(i ? {
                    label: `PR #${i}`
                  } : {}),
                  ...(n ? {
                    prUrl: n
                  } : {}),
                  props: s
                };
              }
            case Ot.Diff:
            case Ot.EnvironmentSetup:
            case Ot.Context:
            case Ot.MainBotTasks:
              return;
            case Ot.SideChat:
              return (typeof t.props.agentId == "string" ? t.props.agentId.trim() : "") ? {
                ...e,
                kind: Ot.SideChat,
                props: t.props
              } : void 0;
            case Ot.AgentChat:
              return;
            case Ot.VoiceCallTranscript:
              return {
                ...e,
                kind: Ot.VoiceCallTranscript,
                props: t.props
              };
            case Ot.AgentContext:
              return {
                ...e,
                kind: Ot.AgentContext,
                props: t.props
              };
            case Ot.Machine:
              return {
                ...e,
                kind: Ot.Machine,
                props: t.props
              };
            default:
              return t;
          }
        }
        newestRestorableRecentlyClosedSequence() {
          return this._recentlyClosedTabs[this._findRestorableRecentlyClosedIndex()]?.sequence;
        }
        _findRestorableRecentlyClosedIndex() {
          for (let t = this._recentlyClosedTabs.length - 1; t >= 0; t--) {
            const e = this._recentlyClosedTabs[t];
            if (e && this._isRecentlyClosedTabVisibleInCurrentContext(e)) return t;
          }
          return -1;
        }
        _popRecentlyClosedTabForActiveAgent() {
          const t = this._findRestorableRecentlyClosedIndex();
          if (t < 0) return;
          const [e] = this._recentlyClosedTabs.splice(t, 1);
          return this._refreshRecentlyClosedTabs(), e;
        }
        _isRecentlyClosedTabVisibleInCurrentContext(t) {
          if (t.kind === "seededApp") return this._flatSeededTabs.isDismissed(t.tabId) && this._flatSeededTabs.isAppTabActivatable(t.tabId);
          const e = this._getCurrentAgentId();
          return t.kind === Ot.SideChat ? S1_({
            props: t.props,
            activeAgentId: e,
            getAgentHeader: n => this._agentRepositoryService.getAgentHeader(n),
            normalizeOwnerAgentId: n => this._normalizeOptionalAgentId(n)
          }) : e ? this.isTabVisibleForAgent({
            kind: t.kind,
            props: t.props
          }, e) : t.kind === Ot.Browser && $le(t.props) === void 0 ? !0 : this.isTabVisibleForAgent({
            kind: t.kind,
            props: t.props
          }, this._getCurrentFileOwnerAgentId());
        }
        _activateTabInGroup(t) {
          const e = this.manager.getGroup(t.targetGroupId),
            n = this.manager.findGroupIdForTab(t.tabId);
          e && n && n !== t.targetGroupId && this.panes.runWithoutHomeRecording(() => this.manager.transferTab({
            sourceGroupId: n,
            targetGroupId: t.targetGroupId,
            tabId: t.tabId,
            targetIndex: e.tabs.length,
            activate: !1
          })), this.manager.setActive({
            groupId: t.targetGroupId,
            tabId: t.tabId,
            force: !0
          });
        }
        _reopenBrowserTab(t, e) {
          const n = `glass-browser-${crypto.randomUUID()}`,
            i = this._normalizeOptionalAgentId(t.props.ownerAgentId ?? this._getCurrentFileOwnerAgentId());
          this._pushToGroup(e, {
            tabId: t.tabId,
            targetIndex: t.index,
            kind: Ot.Browser,
            props: {
              browserId: n,
              ...(t.url ? {
                initialUrl: t.url
              } : {}),
              ...(i ? {
                ownerAgentId: i
              } : {})
            },
            label: MDn,
            activate: !0
          }), queueMicrotask(() => {
            this._onDidRequestWebviewFocus.fire(n);
          });
        }
        _reopenPrTab(t, e) {
          const n = t.prUrl;
          if (n && this.manager.runAsUserOpen(() => this.restorePullRequestTab(n)), this.manager.getTab({
            groupId: e,
            tabId: t.tabId
          })?.kind === Ot.Pr) {
            this.manager.findGroupIdForTab(t.tabId) !== e && this.panes.runWithoutHomeRecording(() => this.panes.transferTabToPane({
              paneId: e,
              tabId: t.tabId,
              activate: !1
            })), this.manager.setActive({
              groupId: e,
              tabId: t.tabId,
              force: !0
            });
            return;
          }
          if (n) {
            const r = (typeof t.props.ownerAgentId == "string" ? t.props.ownerAgentId : void 0) ?? this._getCurrentAgentId(),
              s = O4i(this.manager.getAllTabs(), {
                prUrl: n,
                ownerAgentId: r
              });
            if (s) {
              this.manager.setActive({
                groupId: this.manager.findGroupIdForTab(s.id) ?? e,
                tabId: s.id,
                force: !0
              });
              return;
            }
          }
          this._pushToGroup(e, {
            tabId: t.tabId,
            targetIndex: t.index,
            kind: Ot.Pr,
            props: t.props,
            ...(t.label ? {
              label: t.label
            } : {}),
            activate: !0
          });
        }
        closeActiveTab() {
          const t = this._activeGroup();
          !t || !t.activeTabId || this.closeTab(t.activeTabId);
        }
        async closeAllFileTabs() {
          if (!this.manager.getGroup(Ds)) return;
          const t = this._getStripAgentId(),
            e = [],
            n = [];
          for (const i of this.manager.getAllTabs()) {
            if (i.kind !== Ot.File || !this._isTabVisibleInStrip(i, t)) continue;
            const r = this._editorService.getHandle(i.id);
            r?.flushOverlayPendingContent(), i.dirty === !0 || r?.getSnapshot().isDirty === !0 ? n.push(i) : e.push(i.id);
          }
          e.length > 0 && this._closeManagerTabs(e);
          for (const i of n) if (this.manager.hasTab({
            groupId: Ds,
            tabId: i.id
          }) && !this._tabsWithCloseInProgress.has(i.id)) {
            this._tabsWithCloseInProgress.add(i.id);
            try {
              if (!(await this._confirmDirtyFileTabClose(i.id, i))) return;
              this._closeTabNow(i.id);
            } finally {
              this._tabsWithCloseInProgress.delete(i.id);
            }
          }
        }
        closeTab(t) {
          this._closeTabEntry(t);
        }
        _closeTabEntry(t, e) {
          const n = this.manager.getGroup(Ds),
            i = this.manager.getTab({
              groupId: Ds,
              tabId: t
            }),
            r = i?.kind === Ot.File ? this._editorService.getHandle(t) : void 0;
          r?.flushOverlayPendingContent();
          const s = i?.kind === Ot.File && r?.getSnapshot().isDirty === !0,
            o = i?.kind === Ot.Terminal && n?.stableTabs.has(t) !== !0 && i.props.agentControlled !== !0,
            a = i?.kind === Ot.SideChat ? lBs(i) : void 0,
            l = i?.kind === Ot.SideChat && this._isSideChatAgentRunning(a);
          if (i?.kind === Ot.File && (i.dirty === !0 || s) || o || l) {
            this._closeTab(t, e);
            return;
          }
          i?.kind === Ot.Terminal && this._terminalTabs.forgetAgentTerminalSelectionForTab(i), this._closeTabNow(t, e);
        }
        async _closeTab(t, e) {
          if (!this._tabsWithCloseInProgress.has(t)) {
            this._tabsWithCloseInProgress.add(t);
            try {
              const n = this.manager.getGroup(Ds);
              if (!n) return;
              const i = this.manager.getTab({
                groupId: Ds,
                tabId: t
              });
              if (!i || i.kind === Ot.File && !(await this._confirmDirtyFileTabClose(t, i))) return;
              if (i.kind === Ot.Terminal && n.stableTabs.has(t) !== !0 && i.props.agentControlled !== !0) {
                if (!(await this._terminalTabs.confirmBusyTerminalTabClose(i))) return;
                this._terminalTabs.forgetAgentTerminalSelectionForTab(i), this._closeTabNow(t, e);
                return;
              }
              if (i.kind === Ot.SideChat) {
                const r = lBs(i);
                if (!(await this._confirmDismissRunningSideChat(r))) return;
                this._closeTabNow(t, e);
                return;
              }
              i.kind === Ot.Terminal && this._terminalTabs.forgetAgentTerminalSelectionForTab(i), this._closeTabNow(t, e);
            } finally {
              this._tabsWithCloseInProgress.delete(t);
            }
          }
        }
        _closeTabNow(t, e) {
          const n = () => {
            const i = this.manager.findGroupIdForTab(t) ?? Ds,
              r = this.manager.getGroup(i);
            if (!r) return;
            const s = this.manager.getTab({
              groupId: Ds,
              tabId: t
            });
            if (s?.pinned) return;
            if (r.stableTabs.has(t)) {
              s && !fQ_(s.kind) && this._resetTab(t), this._layoutService.setEditorPanelVisibleByUserNavigation({
                source: "local-user-intent",
                visible: !1
              });
              return;
            }
            if ((!s || fQ_(s.kind)) && s?.kind !== Ot.Plan) {
              if (s?.kind !== Ot.Pr) {
                if (!(s && PDt(t))) return;
              }
            }
            const a = !e?.asReconciler;
            a && s && this._flatSeededTabs.recordUserClose(t, s), this._closeTabInStrip(t, r);
            const l = lBs(s);
            l && (this.dismissSideChat(l), a && this._closeProjectThread(s.props, l));
          };
          if (e?.asReconciler) {
            this._runReconcilerTabClose(n);
            return;
          }
          n();
        }
        _closeProjectThread(t, e) {
          const n = qkc({
            props: t,
            getAgentHeader: i => this._agentRepositoryService.getAgentHeader(i),
            normalizeOwnerAgentId: i => this._normalizeOptionalAgentId(i)
          });
          if (!(n === void 0 || !this._projectSubagentOpenStateService.getOpenSubagentIds(n).includes(e)) && (this._projectSubagentOpenStateService.close({
            parentAgentId: n,
            subagentId: e
          }), this._projectThreadsClosedByTab.delete(e), this._projectThreadsClosedByTab.set(e, n), this._projectThreadsClosedByTab.size > qRl)) {
            const [i] = this._projectThreadsClosedByTab.keys();
            i !== void 0 && this._projectThreadsClosedByTab.delete(i);
          }
        }
        _reopenProjectThread(t) {
          const e = this._projectThreadsClosedByTab.get(t);
          e !== void 0 && (this._projectThreadsClosedByTab.delete(t), this._projectSubagentOpenStateService.open({
            parentAgentId: e,
            subagentId: t
          }));
        }
        _isSideChatAgentRunning(t) {
          var e = [];
          try {
            if (!t) return !1;
            const r = Jin(e, this._agentRepositoryService.getAgent(t)),
              s = this._agentRepositoryService.getAgentHeader(t);
            return aXT({
              source: s?.source ?? r?.header.source,
              hasComposerHandle: r !== void 0,
              composerStatus: r?.composerDataHandle.data.status,
              headerStatus: s?.status.value,
              backgroundComposerData: r?.backgroundComposerData
            });
          } catch (r) {
            var n = r,
              i = !0;
          } finally {
            ern(e, n, i);
          }
        }
        async _confirmDismissRunningSideChat(t) {
          if (!t) return !0;
          const e = await lXT({
            isRunning: this._isSideChatAgentRunning(t),
            prettyDialogService: this._prettyDialogService
          });
          if (e === "cancel") return !1;
          if (e === "stop-and-close") {
            var n = [];
            try {
              Jin(n, this._agentRepositoryService.getAgent(t))?.abortChat();
            } catch (s) {
              var i = s,
                r = !0;
            } finally {
              ern(n, i, r);
            }
          }
          return !0;
        }
        _resolveAtomicCloseTarget(t) {
          const e = (t[0] !== void 0 ? this.manager.findGroupIdForTab(t[0]) : void 0) ?? Ds,
            n = this.manager.getGroup(e);
          if (!n || !n.activeTabId || !t.includes(n.activeTabId)) return;
          const i = this._getStripAgentId(),
            r = new Set(t),
            s = c => this._isTabVisibleInStrip(c, i),
            o = n.findPreviousActiveTabId({
              excludedTabIds: r,
              isTabVisible: s
            });
          if (o) return o;
          const a = n.tabs.filter(c => s(c) && n.isTabEligibleForActiveSelection(c)),
            l = a.findIndex(c => c.id === n.activeTabId);
          if (l >= 0) {
            for (let c = l + 1; c < a.length; c++) if (!r.has(a[c].id)) return a[c].id;
            for (let c = l - 1; c >= 0; c--) if (!r.has(a[c].id)) return a[c].id;
          } else {
            const c = a.find(u => !r.has(u.id));
            if (c) return c.id;
          }
          return null;
        }
        _closeManagerTab(t, e) {
          this.manager.close({
            groupId: Ds,
            tabId: t,
            force: e?.force,
            nextActiveTabId: e?.nextActiveTabId ?? this._resolveAtomicCloseTarget([t])
          });
        }