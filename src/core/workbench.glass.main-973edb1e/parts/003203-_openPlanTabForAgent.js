_openPlanTabForAgent(t) {
          if (!this.manager.getGroup(Ds)) return;
          const e = this._normalizeOptionalAgentId(t.ownerAgentId),
            n = t.ownerAgentId !== e ? t.ownerAgentId : void 0,
            i = t.targetGroupId ?? this._resolveOpenGroupIdForTrigger({
              kind: Ot.Plan,
              openTrigger: t.openTrigger
            });
          this._runForOpenTrigger(t.openTrigger, () => {
            this._tryReplaceOrFocusExistingPlanTab({
              planId: t.planId,
              title: t.title,
              ownerAgentId: e,
              planAgentId: n,
              targetGroupId: i
            }) || this._pushToGroup(i, {
              kind: Ot.Plan,
              props: {
                planId: t.planId,
                planTitle: t.title,
                ...(e ? {
                  ownerAgentId: e
                } : {}),
                ...(n ? {
                  planAgentId: n
                } : {})
              },
              label: t.title,
              activate: !0
            });
          }), this._revealEditorPanelForOwner(e);
        }
        openPlanTab(t) {
          this._analyticsService.trackEvent("agent_layout.plan_opened");
          const e = t.ownerAgentId?.trim() || this._getCurrentAgentId();
          this._openPlanTabForAgent({
            planId: t.planId,
            title: t.title,
            ownerAgentId: e,
            openTrigger: t.openTrigger
          });
        }
        async openLatestPlanForAgent(t) {
          const e = this._normalizeOptionalAgentId(t.agentId);
          if (!e) return;
          const n = await this._composerPlanService.getLatestPlanEntryForComposer(e);
          n && this._getCurrentAgentId() === e && (this._layoutService.setEditorPanelVisibility({
            source: "local-user-intent",
            visible: !0
          }), this.openPlanTab({
            ownerAgentId: e,
            planId: n.id,
            title: n.name
          }));
        }
        activatePlanTab() {
          this._activatePlanTabAsync().catch(Sr);
        }
        reconcileEditorPanelAppTabs(t) {
          this._restrictEditorPanelToConfiguration = t.restrictEditorPanelToConfiguration;
          const e = t.restrictEditorPanelToMainBot === !0 && this._experimentService.checkFeatureGate("glass_enable_main_bot", {
            disableExposureLog: !0
          });
          this._restrictEditorPanelToMainBot = e, this._flatAppTabAvailability = e ? {
            ...t,
            mainBotTasks: !0
          } : t, this._panelReplacementAutoSeedPolicy = t.panelReplacementAutoSeedPolicy, this._projectAppTabPinned = t.projectAppPinned, this._flatSeededTabs.reconcileAppTabs(), this._refreshRecentlyClosedTabs(), this._syncProjectAppTabPin();
          const n = this._activeGroup();
          n && !n.activeTabId && n.activeSelectionScope === void 0 && this._ensureActiveTab();
        }
        clearEditorPanelAppTabAvailability() {
          this._flatAppTabAvailability = void 0, this._restrictEditorPanelToMainBot = !1, this._refreshRecentlyClosedTabs();
        }
        ensureActiveEditorTab() {
          this._ensureActiveTab();
        }
        activateEnvironmentSetupTab(t) {
          return this._flatSeededTabs.tryActivateAppTab(WMe, {
            reviveDismissed: t?.reviveDismissed
          });
        }
        canActivateEnvironmentSetupTab() {
          return this._flatSeededTabs.isAppTabActivatable(WMe);
        }
        activateDesktopTab() {
          return this._flatSeededTabs.tryActivateAppTab(HVe);
        }
        _activateStableAppTab(t, e) {
          const n = Izw(t);
          this._flatSeededTabs.tryActivateAppTab(n.tabId, {
            reviveDismissed: e.reviveDismissed
          });
        }
        async _activatePlanTabAsync() {
          const t = this._getCurrentAgentId();
          if (!t) return;
          const e = await this._composerPlanService.getLatestPlanEntryForComposer(t);
          e && this._getCurrentAgentId() === t && this._openPlanTabForAgent({
            planId: e.id,
            title: e.name,
            ownerAgentId: t
          });
        }
        activateDiffTab(t) {
          if (!this._isChangesTabActivatable() || (this._analyticsService.trackEvent("agent_layout.diff_opened"), !this._flatSeededTabs.tryActivateAppTab($O))) return !1;
          this._clearAutomaticChangesDefaultLatch();
          const e = t?.filterScope ?? (t?.scope ? MuC(t.scope) : void 0);
          if (e) {
            const n = this.manager.getTab({
              groupId: Ds,
              tabId: $O
            });
            if (n?.kind === Ot.Diff) {
              const i = {
                ...n.props,
                presentationRequest: {
                  requestId: ++this._diffPresentationRequestId,
                  filterScope: e,
                  ...(t?.filePath ? {
                    filePath: t.filePath
                  } : {}),
                  ...(t?.revealMode ? {
                    revealMode: t.revealMode
                  } : {})
                }
              };
              this.manager.replace({
                groupId: Ds,
                tabId: $O,
                kind: Ot.Diff,
                props: i
              });
            }
          }
          return e || this._onDidRequestDefaultDiffScope.fire(), !0;
        }
        completeDiffTabPresentationRequest(t, e) {
          const n = this.manager.getTab({
            groupId: Ds,
            tabId: t
          });
          switch (n?.kind) {
            case Ot.Diff:
              if (n.props.presentationRequest?.requestId !== e) return;
              this.manager.replace({
                groupId: Ds,
                tabId: t,
                kind: Ot.Diff,
                props: {
                  ...n.props,
                  presentationRequest: void 0
                }
              });
              return;
            case Ot.AgentChanges:
              if (n.props.presentationRequest?.requestId !== e) return;
              this.manager.replace({
                groupId: Ds,
                tabId: t,
                kind: Ot.AgentChanges,
                props: {
                  ...n.props,
                  presentationRequest: void 0
                }
              });
              return;
            default:
              return;
          }
        }
        _collapseFileTreeSidebarForMediaPreview(t, e) {
          if (e || !KKw(t)) return;
          const n = Ict(this._storageService.get(Uh.EDITOR_PREFERENCES, qo.APPLICATION), jle, pye),
            i = Mx0(n);
          i && this._storageService.store(Uh.EDITOR_PREFERENCES, JSON.stringify(i), qo.APPLICATION, qg.USER);
        }
        _openRegularFileTab(t) {
          if (!this.manager.getGroup(Ds)) return;
          const {
            editorType: e,
            preview: n,
            selection: i,
            uriString: r,
            ownerAgentId: s,
            targetIndex: o,
            preserveFileTreeSidebar: a
          } = t;
          this._collapseFileTreeSidebarForMediaPreview(r, a);
          const l = this._normalizeOptionalAgentId(s) ?? this._getCurrentFileOwnerAgentId();
          this._persistenceBackend.cancelPendingAgentScopedActiveTarget(), this.ensureAgentTabStateLoaded(l);
          const c = this._findFileTab(r, l),
            u = this._findEmptyFilesAppTab(l);
          if (c?.kind === Ot.File) {
            u && this._runWithRecentlyClosedSuppressed(() => {
              this._runWithProgrammaticClose(() => {
                this._closeManagerTab(u.id, {
                  force: !0
                });
              });
            });
            const d = {
              ...c.props,
              filePath: r,
              selection: i,
              ...(e ? {
                editorType: e
              } : {})
            };
            !n && c.props.preview && (d.preview = !1), this.manager.replace({
              groupId: Ds,
              tabId: c.id,
              kind: Ot.File,
              props: d
            }), this.manager.setActive({
              groupId: Ds,
              tabId: c.id,
              force: !0
            });
            return;
          }
          if (u) {
            this.manager.replace({
              groupId: Ds,
              tabId: u.id,
              kind: Ot.File,
              props: {
                filePath: r,
                ownerAgentId: l,
                selection: i,
                ...(e ? {
                  editorType: e
                } : {}),
                ...(n ? {
                  preview: !0
                } : {})
              }
            }), this.manager.setActive({
              groupId: Ds,
              tabId: u.id,
              force: !0
            }), n && this._reportTabFileShown(!0);
            return;
          }
          if (n) {
            const d = Atc({
              tabs: this._getPreviewSlotTabs(Ot.File, l),
              isTarget: () => !1,
              isTemporary: h => this._isPreviewTab(h)
            });
            if (d.kind === "replace") {
              const h = d.evictTabId;
              this._swapPreviewFileTab({
                tabId: h,
                uriString: r,
                ownerAgentId: l,
                selection: i,
                editorType: e
              }), this.manager.setActive({
                groupId: Ds,
                tabId: h,
                force: !0
              }), this._reportTabFileShown(!0);
              return;
            }
          }
          this._pushToActiveGroup({
            kind: Ot.File,
            props: {
              filePath: r,
              ownerAgentId: l,
              selection: i,
              ...(e ? {
                editorType: e
              } : {}),
              ...(n ? {
                preview: !0
              } : {})
            },
            label: this.manager.definitions[Ot.File].defaultLabel,
            targetIndex: o
          });
        }
        activateFileTab(t) {
          this._analyticsService.trackEvent("client.file_opened", {
            source: "glass",
            reason: "stable_tab"
          }), this._openRegularFileTab({
            ...t,
            preview: !1
          });
        }
        _flushPendingSideChatTabOpens() {
          if (this._pendingSideChatTabOpens.size === 0 || !this.manager.getGroup(Ds)) return;
          const t = [...this._pendingSideChatTabOpens.values()];
          this._pendingSideChatTabOpens.clear();
          for (const e of t) {
            const n = this._agentRepositoryService.getAgentHeader(e.agentId);
            n && LAt(n) ? this.openSideChatTab(e) : this.openSubagentTab(e);
          }
        }
        _isDirtyFileTab(t) {
          return t.dirty === !0 || this._editorService.getHandle(t.id)?.getSnapshot().isDirty === !0;
        }
        _findEmptyFilesAppTab(t) {
          for (const e of this._getTabIdsForKind({
            kind: Ot.File,
            agentId: t
          })) {
            const n = this.manager.getTab({
              groupId: Ds,
              tabId: e
            });
            if (n?.kind === Ot.File && !n.props.filePath && n.props.ownerAgentId === t) return n;
          }
        }
        _findFileTab(t, e) {
          for (const n of this._getTabIdsForKind({
            kind: Ot.File,
            agentId: e
          })) {
            const i = this.manager.getTab({
              groupId: Ds,
              tabId: n
            });
            if (i?.kind === Ot.File && i.props.filePath === t) return i;
          }
        }
        openPreviewFileTab(t) {
          this._analyticsService.trackEvent("client.file_opened", {
            source: "glass",
            reason: "preview_tab"
          }), this._openRegularFileTab({
            ...t,
            preview: !0
          });
        }
        showFileInPreviewTab({
          tabId: t,
          uriString: e,
          selection: n
        }) {
          const i = this.manager.getTab({
            groupId: Ds,
            tabId: t
          });
          return i?.kind !== Ot.File || !this._isPreviewTab(i) ? !1 : (this._swapPreviewFileTab({
            tabId: t,
            uriString: e,
            ownerAgentId: i.props.ownerAgentId,
            selection: n
          }), this._reportTabFileShown(!1), !0);
        }
        _swapPreviewFileTab({
          tabId: t,
          uriString: e,
          ownerAgentId: n,
          selection: i,
          editorType: r
        }) {
          this.manager.replace({
            groupId: Ds,
            tabId: t,
            kind: Ot.File,
            props: {
              filePath: e,
              ownerAgentId: n,
              selection: i,
              ...(r ? {
                editorType: r
              } : {}),
              preview: !0
            }
          });
        }
        retargetOpenFileTabsOnRename(t) {
          const {
            sourceUriString: e,
            targetUriString: n
          } = t;
          if (!this.manager.getGroup(Ds) || e === n) return;
          let i, r;
          try {
            i = st.parse(e), r = st.parse(n);
          } catch {
            return;
          }
          for (const s of this.manager.getAllTabs()) {
            if (s.kind !== Ot.File || !s.props.filePath) continue;
            let o;
            try {
              o = st.parse(s.props.filePath);
            } catch {
              continue;
            }
            if (!t2(o, i)) continue;
            let a;
            if (Xc(o, i)) a = r;else {
              const l = hD(i, o);
              a = l ? js(r, l) : void 0;
            }
            a && this.manager.replace({
              groupId: Ds,
              tabId: s.id,
              kind: Ot.File,
              props: {
                ...s.props,
                filePath: a.toString()
              }
            });
          }
        }
        closeOpenFileTabsOnDelete(t) {
          const {
              deletedUriString: e
            } = t,
            n = this._activeGroup();
          if (!n) return;
          const i = st.parse(e),
            r = [];
          for (const o of this.manager.getAllTabs()) {
            if (o.kind !== Ot.File || typeof o.props.filePath != "string") continue;
            const a = st.parse(o.props.filePath);
            t2(a, i) && r.push(o.id);
          }
          if (r.length === 0) return;
          const s = n.activeTabId !== null && r.includes(n.activeTabId) ? n.activeTabId : void 0;
          for (const o of r) o !== s && this._closeTabNow(o);
          s && this._closeTabNow(s);
        }
        openGlassFileInNewTab(t) {
          this._analyticsService.trackEvent("client.file_opened", {
            source: "glass",
            reason: "new_tab"
          }), this._openRegularFileTab({
            ...t,
            preview: !1
          });
        }
        activateAgentScopedTabKind(t, e) {
          t === Ot.File && this._normalizeLegacyUntitledFilesLauncher(e), this._editorPanelController.activateAgentScopedTabKind(t, e);
        }
        activateTerminalResource(t) {
          return this._terminalTabs.activateTerminalResource(t);
        }
        openPreviewTerminalTab(t) {
          this._terminalTabs.activateTerminalResource(t);
        }
        renameTerminalTab(t) {
          this._terminalTabs.renameTerminalTab(t);
        }
        pinTabToWorkspace(t) {
          const e = this.manager.getTab({
            groupId: Ds,
            tabId: t
          });
          !e || !Bog(e) || this.manager.replace({
            groupId: Ds,
            tabId: t,
            kind: e.kind,
            props: {
              ...e.props,
              ownerAgentId: void 0
            }
          });
        }
        _pinTemporaryTabOnUserMove(t) {
          const e = this.manager.getTab({
            groupId: Ds,
            tabId: t
          });
          !e || !this._isPreviewTab(e) || !j4i(this._experimentService) || this.pinTab(t);
        }
        pinTab(t) {
          const e = this.manager.getTab({
            groupId: Ds,
            tabId: t
          });
          if (!(!e || !this._isPreviewTab(e))) switch (e.kind) {
            case Ot.Browser:
              {
                this.manager.replace({
                  groupId: Ds,
                  tabId: t,
                  kind: Ot.Browser,
                  props: {
                    browserId: e.props.browserId,
                    ...(e.props.initialUrl ? {
                      initialUrl: e.props.initialUrl
                    } : {}),
                    ...(e.props.ownerAgentId ? {
                      ownerAgentId: e.props.ownerAgentId
                    } : {}),
                    ...(e.props.agentControlled ? {
                      agentControlled: !0
                    } : {}),
                    ...(e.props.transient ? {
                      transient: !0
                    } : {})
                  }
                });
                return;
              }
            case Ot.File:
              {
                this.manager.replace({
                  groupId: Ds,
                  tabId: t,
                  kind: Ot.File,
                  props: {
                    ...(e.props.ownerAgentId ? {
                      ownerAgentId: e.props.ownerAgentId
                    } : {}),
                    ...(e.props.editorType ? {
                      editorType: e.props.editorType
                    } : {}),
                    ...(e.props.filePath ? {
                      filePath: e.props.filePath
                    } : {}),
                    ...(e.props.selection ? {
                      selection: e.props.selection
                    } : {})
                  }
                });
                return;
              }
            case Ot.Terminal:
              {
                this.manager.replace({
                  groupId: Ds,
                  tabId: t,
                  kind: Ot.Terminal,
                  props: {
                    ...(e.props.customLabel ? {
                      customLabel: e.props.customLabel
                    } : {}),
                    ...(e.props.ownerAgentId ? {
                      ownerAgentId: e.props.ownerAgentId
                    } : {}),
                    ...(e.props.terminalId !== void 0 ? {
                      terminalId: e.props.terminalId
                    } : {}),
                    ...(e.props.workspaceGroupKey ? {
                      workspaceGroupKey: e.props.workspaceGroupKey
                    } : {}),
                    ...(e.props.agentControlled ? {
                      agentControlled: !0
                    } : {})
                  }
                });
                return;
              }
            case Ot.Pr:
              {
                const {
                  preview: n,
                  ...i
                } = e.props;
                this.manager.replace({
                  groupId: Ds,
                  tabId: t,
                  kind: Ot.Pr,
                  props: i
                });
                return;
              }
            case Ot.Canvas:
            case Ot.AgentChanges:
            case Ot.AgentVnc:
            case Ot.Diff:
            case Ot.EnvironmentSetup:
            case Ot.Gallery:
            case Ot.ColorReference:
            case Ot.Output:
            case Ot.Plan:
            case Ot.Vnc:
              return;
          }
        }
        scheduleDraftPromotion(t, e) {
          UP._pendingDraftPromotions.set(e, t);
        }
        _settleDraftTabOwnership(t, e) {
          let n;
          if (e) {
            const r = e;
            n = UP._pendingDraftPromotions.get(r), n && (this.promoteNewAgentTabs(n, e), queueMicrotask(() => UP._pendingDraftPromotions.delete(r)));
          }
          const i = VKC({
            previousAgentId: t,
            nextAgentId: e,
            promotedDraftId: n
          });
          if (i !== void 0) for (const r of this.manager.getAllTabs()) r.kind === Ot.Browser && r.props.ownerAgentId === i && $le(r.props) === void 0 && this._setBrowserTabOwner(r, void 0);
        }
        promoteNewAgentTabs(t, e, n = {}) {
          if (t === e) return !0;
          this._deletePendingMigratedTabsForAgent(t);
          let i = !1;
          const r = [],
            s = [],
            o = new Map(),
            a = this.manager.getGroup(Ds),
            l = this._activeGroup()?.activeTabId ?? void 0,
            c = l ? this.manager.getTab({
              groupId: Ds,
              tabId: l
            }) : void 0,
            u = {
              transitionId: xi(),
              sourceAgentId: t,
              targetAgentId: e,
              sourceWorkspaceId: this._workspaceIdentifier.id,
              targetWorkspaceId: n.targetWorkspaceIdentifier?.id,
              isCrossWorkspaceHandoff: n.isCrossWorkspaceHandoff,
              targetIsLocal: n.targetIsLocal,
              activeTabId: c !== void 0 ? this._getSafeMigrationTabId(c) : l ? this._getSafeMigrationTabIdFromId(l) : void 0,
              activeTabKind: c?.kind
            };
          let d = this._getMigratedActiveFallbackTabId({
            activeTabId: l,
            targetIsLocal: n.targetIsLocal === !0
          });
          const h = n.preserveSourceStateForStagedHandoff !== !0 && (n.isCrossWorkspaceHandoff !== !0 || n.targetWorkspaceIdentifier?.id === this._workspaceIdentifier.id);
          if (n.isCrossWorkspaceHandoff === !0 && n.targetWorkspaceIdentifier === void 0) return this._warnMigrationTabTransition("promote_skipped_missing_target_workspace", u, {
            reason: "cross_workspace_handoff_requires_target_workspace",
            activeFallbackTabId: d
          }), !1;
          if (a) for (const g of this.manager.getAllTabs()) {
            const _ = n.isCrossWorkspaceHandoff === !0 && g.kind === Ot.Browser && this._isPersistableWorkspaceTab(g) ? "migrate" : zKC({
              tab: g,
              sourceAgentId: t,
              shouldRetargetLiveTabs: h
            });
            switch (_) {
              case "skip":
                continue;
              case "rehome":
                i = this._setBrowserTabOwner(g, e) || i;
                continue;
              case "migrate":
                break;
              default:
                return _;
            }
            const b = this._retargetMigratedAgentTab({
              tab: g,
              sourceAgentId: t,
              targetAgentId: e,
              targetWorkspaceIdentifier: n.targetWorkspaceIdentifier,
              requireTargetWorkspace: n.isCrossWorkspaceHandoff === !0,
              isCrossWorkspaceHandoff: n.isCrossWorkspaceHandoff === !0,
              shouldRetargetLiveTabs: h,
              targetIsLocal: n.targetIsLocal
            });
            if (b.kind === "skipped") {
              this._warnMigrationTabTransition("tab_skipped", u, {
                reason: b.reason,
                activeTabSkipped: g.id === l,
                tab: this._getMigrationTabSnapshot(g)
              }), g.id === l && (d ??= $O);
              continue;
            }
            const y = b.tab;
            if (h) try {
              this._replaceMigratedAgentTab({
                sourceTab: g,
                migratedTab: y,
                wasActive: g.id === l,
                targetIndex: a.tabs.findIndex(S => S.id === g.id)
              });
            } catch (S) {
              this._errorMigrationTabTransition("tab_replace_failed", u, {
                sourceTab: this._getMigrationTabSnapshot(g),
                targetTab: this._getMigrationTabSnapshot(y)
              }, S), g.id === l && (d ??= $O);
              continue;
            }
            r.push(y), s.push(g.id), o.set(g.id, y.id), i = !0;
          } else return this._warnMigrationTabTransition("promote_missing_group", u, {
            reason: "editor_group_missing_before_promotion"
          }), !1;
          const p = this._agentScopedAppTabIds.get(t),
            f = this._retargetMigratedAppMemory(p, o);
          if (f && (h && (this._agentScopedAppTabIds.set(e, f), this._agentScopedAppTabIds.delete(t)), i = !0), !i && !d) return this._warnMigrationTabTransition("promote_noop", u, {
            reason: "no_tabs_or_active_fallback_to_promote",
            hadSourceMemory: p !== void 0
          }), !0;
          if (h && p && !f && this._agentScopedAppTabIds.delete(t), r.length > 0 || d || f) {
            const g = u.transitionId,
              _ = n.preserveSourceStateForStagedHandoff === !0 ? void 0 : setTimeout(() => {
                this._deletePendingMigratedTabsForAgent(e, g);
              }, _Nc),
              b = {
                tabs: r,
                visibleSourceTabIds: s,
                activeTabId: l ? o.get(l) : void 0,
                activeFallbackTabId: d,
                rememberedAppTabIds: f,
                preservedSourceAppMemory: n.preserveSourceStateForStagedHandoff === !0,
                transitionContext: u,
                restoredServiceInstanceIds: [],
                cleanupTimer: _
              };
            UP._pendingMigratedTabsByAgentId.set(e, b), UP._onDidChangeMigrationHandoffReadOnly.fire(), !h && p && n.preserveSourceStateForStagedHandoff !== !0 && this._agentScopedAppTabIds.delete(t);
          }
          if (h) try {
            this.flush();
          } catch (g) {
            throw this._errorMigrationTabTransition("promote_flush_failed", u, {
              pendingTabCount: r.length,
              activeFallbackTabId: d
            }, g), g;
          }
          return this._deletePendingMigratedTabsForAgent(t), !0;
        }
        _setBrowserTabOwner(t, e) {
          const n = this.manager.findGroupIdForTab(t.id);
          if (t.kind !== Ot.Browser || n === void 0) return !1;
          const {
            ownerAgentId: i,
            ...r
          } = t.props;
          return this.manager.replace({
            groupId: n,
            tabId: t.id,
            kind: Ot.Browser,
            props: e === void 0 ? r : {
              ...r,
              ownerAgentId: e
            }
          }), !0;
        }
        static hasPendingMigratedTabsReplayForAgent(t) {
          return UP._pendingMigratedTabsByAgentId.has(t);
        }
        static armPendingMigratedTabsReplayCleanupForAgent(t) {
          const e = UP._pendingMigratedTabsByAgentId.get(t);
          if (!e) return !1;
          if (e.cleanupTimer !== void 0) return !0;
          const n = e.transitionContext.transitionId,
            i = setTimeout(() => {
              UP._deletePendingMigratedTabsForAgentStatic(t, n);
            }, _Nc);
          return UP._pendingMigratedTabsByAgentId.set(t, {
            ...e,
            cleanupTimer: i
          }), !0;
        }
        static discardPendingMigratedTabsReplayForAgent(t) {
          UP._deletePendingMigratedTabsForAgentStatic(t);
        }
        _shouldRestorePendingMigratedTabs(t) {
          if (t.restoredServiceInstanceIds.includes(this._instanceId)) return !1;
          const {
            transitionContext: e
          } = t;
          return e.targetWorkspaceId ? e.targetWorkspaceId === this._workspaceIdentifier.id : e.isCrossWorkspaceHandoff !== !0;
        }
        _getPendingMigrationFromThisWorkspaceToAgent(t) {
          const e = UP._pendingMigratedTabsByAgentId.get(t);
          if (!e) return;
          const {
            transitionContext: n
          } = e;
          if (n.isCrossWorkspaceHandoff === !0 && n.sourceWorkspaceId === this._workspaceIdentifier.id && n.targetWorkspaceId !== this._workspaceIdentifier.id) return e;
        }
        _isPendingMigratedSourceTabVisibleForAgent(t, e) {
          const n = this._getPendingMigrationFromThisWorkspaceToAgent(e);
          return n ? t.id !== void 0 && n.visibleSourceTabIds.includes(t.id) && t.props.ownerAgentId === n.transitionContext.sourceAgentId : !1;
        }
        _deletePendingMigratedTabsForAgent(t, e) {
          UP._deletePendingMigratedTabsForAgentStatic(t, e);
        }
        static _deletePendingMigratedTabsForAgentStatic(t, e) {
          const n = UP._pendingMigratedTabsByAgentId.get(t);
          n && (e !== void 0 && n.transitionContext.transitionId !== e || (n.cleanupTimer !== void 0 && clearTimeout(n.cleanupTimer), UP._pendingMigratedTabsByAgentId.delete(t), UP._onDidChangeMigrationHandoffReadOnly.fire()));
        }
        _consumePendingMigratedTabsIfCurrent(t, e) {
          UP._pendingMigratedTabsByAgentId.get(t) === e && this._deletePendingMigratedTabsForAgent(t);
        }
        _finishPendingMigratedTabsRestore(t, e) {
          if (UP._pendingMigratedTabsByAgentId.get(t) === e) {
            if (e.transitionContext.isCrossWorkspaceHandoff === !0 && e.transitionContext.targetIsLocal === !1 && e.restoredServiceInstanceIds.length === 0) {
              UP._pendingMigratedTabsByAgentId.set(t, {
                ...e,
                restoredServiceInstanceIds: [this._instanceId]
              }), UP._onDidChangeMigrationHandoffReadOnly.fire();
              return;
            }
            this._consumePendingMigratedTabsIfCurrent(t, e);
          }
        }
        _isDismissedPendingPullRequestTab(t) {
          return t.kind !== Ot.Pr ? !1 : this.isDismissedPullRequestTabUrl(t.props.prUrl ?? aEe(t.id));
        }
        _restorePendingMigratedTabs(t) {
          const e = UP._pendingMigratedTabsByAgentId.get(t),
            n = this.manager.getGroup(Ds);
          if (!e || !this._shouldRestorePendingMigratedTabs(e)) return !1;
          const i = e.transitionContext;
          if (!n) return this._errorMigrationTabTransition("restore_missing_group", i, {
            pendingTabCount: e.tabs.length,
            agentId: t
          }, new Error("Editor group missing while restoring migrated tabs")), !1;
          for (const r of e.tabs) if (!this._isDismissedPendingPullRequestTab(r)) try {
            const s = {
              ...r,
              groupId: Ds
            };
            this.manager.restore(s), s.kind === Ot.File && this._validateRestoredFileTab(s);
          } catch (s) {
            this._errorMigrationTabTransition("tab_restore_failed", i, {
              tab: this._getMigrationTabSnapshot(r)
            }, s);
          }
          if (e.rememberedAppTabIds) {
            const r = this._agentScopedAppTabIds.get(t) ?? {};
            for (const s of [Ot.Browser, Ot.File, Ot.Plan, Ot.Canvas]) {
              const o = e.rememberedAppTabIds[s];
              o && (r[s] = o);
            }
            this._agentScopedAppTabIds.set(t, r), e.preservedSourceAppMemory && this._agentScopedAppTabIds.delete(e.transitionContext.sourceAgentId);
          }
          if (e.activeTabId && this.manager.hasTab({
            groupId: Ds,
            tabId: e.activeTabId
          })) {
            try {
              this.manager.setActive({
                groupId: Ds,
                tabId: e.activeTabId,
                force: !0
              });
            } catch (r) {
              return this._errorMigrationTabTransition("restore_set_active_failed", i, {
                attemptedActiveTabId: this._getSafeMigrationTabIdFromId(e.activeTabId)
              }, r), this._consumePendingMigratedTabsIfCurrent(t, e), !1;
            }
            try {
              this.flush();
            } catch (r) {
              throw this._errorMigrationTabTransition("restore_flush_failed", i, {
                pendingTabCount: e.tabs.length,
                activeTabId: e.activeTabId ? this._getSafeMigrationTabIdFromId(e.activeTabId) : void 0
              }, r), r;
            }
            return this._finishPendingMigratedTabsRestore(t, e), !0;
          } else if (e.activeFallbackTabId) {
            try {
              this._activateMigratedFallbackTab(e.activeFallbackTabId);
            } catch (r) {
              return this._errorMigrationTabTransition("restore_fallback_active_failed", i, {
                attemptedFallbackTabId: e.activeFallbackTabId
              }, r), this._consumePendingMigratedTabsIfCurrent(t, e), !1;
            }
            try {
              this.flush();
            } catch (r) {
              throw this._errorMigrationTabTransition("restore_fallback_flush_failed", i, {
                pendingTabCount: e.tabs.length,
                activeFallbackTabId: e.activeFallbackTabId
              }, r), r;
            }
            return this._finishPendingMigratedTabsRestore(t, e), !0;
          }
          this._warnMigrationTabTransition("restore_active_target_missing", i, {
            pendingTabCount: e.tabs.length,
            activeTabId: e.activeTabId ? this._getSafeMigrationTabIdFromId(e.activeTabId) : void 0,
            activeFallbackTabId: e.activeFallbackTabId
          });
          try {
            this.flush();
          } catch (r) {
            throw this._errorMigrationTabTransition("restore_no_active_flush_failed", i, {
              pendingTabCount: e.tabs.length
            }, r), r;
          }
          return this._finishPendingMigratedTabsRestore(t, e), !1;
        }
        closeAgentOwnedFileAndBrowserTabs(t) {
          if (!this.manager.getGroup(Ds)) return;
          const e = this.manager.getAllTabs().filter(n => n.kind === Ot.File && n.props.ownerAgentId === t || n.kind === Ot.Browser && $le(n.props) === t).map(n => n.id);
          e.length !== 0 && this._closeManagerTabs(e);
        }
        _retargetSavedUntitledFileTabs(t, e) {
          if (this.manager.getGroup(Ds)) for (const n of this.manager.getAllTabs()) {
            if (n.kind !== Ot.File) continue;
            const i = qKC(n.props, t, e);
            i && this.manager.replace({
              groupId: Ds,
              tabId: n.id,
              kind: Ot.File,
              props: i
            });
          }
        }
        activateNextTab() {
          this._navigateTab(1);
        }
        activatePreviousTab() {
          this._navigateTab(-1);
        }
        activateTabAtIndex(t) {
          const e = this._getOrderedTabIds();
          if (t < 0 || t >= e.length) return;
          const n = e[t];
          this.manager.setActive({
            groupId: Ds,
            tabId: n,
            force: !0
          }), this._focusTab(n);
        }
        getFocusedEditorPanelTabKind() {
          const e = this._activeGroup()?.activeTabId;
          if (!e) return null;
          const n = this.manager.getTab({
            groupId: Ds,
            tabId: e
          });
          return !n || n.kind === Ot.Output ? null : n.kind;
        }
        getFocusedProjectAppSection() {
          const t = this._activeGroup()?.activeTabId;
          if (!t) return;
          const e = this.manager.getTab({
            groupId: Ds,
            tabId: t
          });
          return e?.kind === Ot.Context ? e.props.section : void 0;
        }
        requestRefocusForActiveEditorPanelTab() {
          this._onDidRequestEditorPanelFocus.fire();
          const t = this._activeGroup()?.activeTabId ?? null;
          t && this.manager.focusTab({
            groupId: Ds,
            tabId: t
          });
        }
        _getOrderedTabIds() {
          const t = this._activeGroup();
          if (!t) return [];
          const e = this._getCurrentAgentId();
          return t.tabs.filter(n => !e || this.isTabVisibleForAgent(n, e)).map(n => n.id);
        }
        _navigateTab(t) {
          const e = this._getOrderedTabIds();
          if (e.length === 0) return;
          const i = this._activeGroup()?.activeTabId,
            r = i ? e.indexOf(i) : -1,
            s = r === -1 ? 0 : (r + t + e.length) % e.length,
            o = e[s];
          this.manager.setActive({
            groupId: Ds,
            tabId: o,
            force: !0
          }), this._focusTab(o);
        }
        _focusTab(t) {
          if (!t || !this.manager.hasTab({
            groupId: Ds,
            tabId: t
          })) return;
          this.manager.focusTab({
            groupId: Ds,
            tabId: t
          }) || this._onDidRequestEditorPanelFocus.fire();
        }
        _focusTabWhenReady(t) {
          t && this.manager.hasTab({
            groupId: Ds,
            tabId: t
          }) && this.manager.focusTabWhenReady({
            groupId: Ds,
            tabId: t
          });
        }