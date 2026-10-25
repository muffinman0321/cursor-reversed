_closeManagerTabs(t) {
          this.manager.closeTabs({
            groupId: Ds,
            tabIds: [...t],
            resolveNextActiveTabId: e => this._resolveAtomicCloseTarget(e.tabIds)
          });
        }
        _closeTabInStrip(t, e) {
          const n = e.activeTabId === t,
            i = this._getStripAgentId(),
            r = n && e.id === this.panes.getActiveGroupId() ? this.panes.findPreviousVisitedTabId({
              excludedTabIds: new Set([t]),
              isTabShown: o => this._isTabVisibleInStrip(o, i)
            }) : void 0,
            s = r !== void 0 && e.hasTab(r);
          this._runWithProgrammaticClose(() => {
            this._closeManagerTab(t, {
              nextActiveTabId: s ? r : void 0
            });
          }), r !== void 0 && !s && this._runRestoreSelection(() => this.panes.returnToVisitedTab(r)), n && this._focusTab(r ?? e.activeTabId ?? null);
        }
        async _confirmDirtyFileTabClose(t, e) {
          const n = this._editorService.getHandle(t);
          if (!this._isDirtyFileTab(e)) return !0;
          const i = n?.getSnapshot().currentFilePath ?? e.props.filePath,
            r = await this._glassAlertDialogService.prompt({
              title: `Do you want to save the changes you made to ${this._getDirtyFileClosePromptFilename(i)}?`,
              description: "Your changes will be lost if you don't save them.",
              suggestedAction: {
                label: "Save",
                result: "save"
              },
              normalAction: {
                label: "Don't Save",
                result: "dont-save"
              },
              regretAction: {
                label: "Cancel",
                result: "cancel"
              },
              onDismissResult: "cancel"
            });
          if (r === "save") try {
            return (await n?.save()) === !0;
          } catch (s) {
            return Sr(s), !1;
          }
          if (r === "dont-save") {
            try {
              await n?.revert();
            } catch (s) {
              Sr(s);
            }
            return !0;
          }
          return !1;
        }
        _getDirtyFileClosePromptFilename(t) {
          return t ? _8(st.parse(t)) || t : "Untitled";
        }
        _resetTab(t) {
          const e = this.manager.getTab({
            groupId: Ds,
            tabId: t
          });
          if (!e) return;
          const n = e.kind;
          switch (n) {
            case Ot.Browser:
              this._browserLifecycleManager.destroyBrowserView(this.stableBrowserId), this.manager.replace({
                groupId: Ds,
                tabId: t,
                kind: Ot.Browser,
                props: {
                  browserId: this.stableBrowserId
                }
              });
              return;
            case Ot.File:
              this.manager.replace({
                groupId: Ds,
                tabId: t,
                kind: Ot.File,
                props: {}
              });
              return;
            case Ot.Terminal:
              this._terminalTabs.resetTerminalTab(t);
              return;
            case Ot.Canvas:
            case Ot.AgentChanges:
            case Ot.AgentFiles:
            case Ot.AgentVnc:
            case Ot.Diff:
            case Ot.AgentChat:
            case Ot.EnvironmentSetup:
            case Ot.Output:
            case Ot.Plan:
            case Ot.Gallery:
            case Ot.ColorReference:
            case Ot.Pr:
            case Ot.Vnc:
            case Ot.SideChat:
            case Ot.Context:
            case Ot.MainBotTasks:
            case Ot.AgentContext:
            case Ot.Machine:
            case Ot.VoiceCallTranscript:
              return;
            default:
              {
                const i = n;
                return;
              }
          }
        }
        _isUntitledFilePath(t) {
          if (!t) return !1;
          try {
            return st.parse(t).scheme === Mt.untitled;
          } catch {
            return !1;
          }
        }
        _normalizeLegacyUntitledFilesLauncher(t) {
          for (const e of this._getTabIdsForKind({
            kind: Ot.File,
            agentId: t
          })) {
            const n = this.manager.getTab({
              groupId: Ds,
              tabId: e
            });
            if (!(n?.kind !== Ot.File || n.props.preview !== !0 || !this._isUntitledFilePath(n.props.filePath) || this._isDirtyFileTab(n))) {
              this.manager.replace({
                groupId: Ds,
                tabId: e,
                kind: Ot.File,
                props: {
                  ownerAgentId: t
                }
              }), this.manager.setLabel({
                groupId: Ds,
                tabId: e,
                label: uWs
              });
              return;
            }
          }
        }
        _retargetFilePathForMigration(t, e, n) {
          if (!t) return {
            kind: "failed",
            reason: "missing_file_path"
          };
          if (e === void 0) return n.requireTargetWorkspace ? {
            kind: "failed",
            reason: "missing_target_workspace"
          } : {
            kind: "retargeted",
            filePath: t
          };
          if (e.id === this._workspaceIdentifier.id) return {
            kind: "retargeted",
            filePath: t
          };
          if (!Kl(this._workspaceIdentifier) || !Kl(e)) return {
            kind: "failed",
            reason: "unsupported_workspace_shape"
          };
          let i;
          try {
            i = st.parse(t);
          } catch {
            return {
              kind: "failed",
              reason: "invalid_file_uri"
            };
          }
          const r = sbt(this._workspaceIdentifier.uri);
          i = sbt(i);
          const s = sbt(e.uri);
          if (Xc(i, r)) return {
            kind: "retargeted",
            filePath: s.toString()
          };
          if (!t2(i, r)) return {
            kind: "failed",
            reason: "file_outside_source_workspace"
          };
          const o = hD(r, i);
          if (!o) return {
            kind: "failed",
            reason: "missing_relative_path"
          };
          const a = sbt(js(s, o));
          return t2(a, s) ? {
            kind: "retargeted",
            filePath: a.toString()
          } : {
            kind: "failed",
            reason: "file_outside_target_workspace"
          };
        }
        _isLocalhostBrowserUrl(t) {
          if (!t) return !1;
          try {
            const e = new URL(t);
            return s4e(e.hostname) || TPe(e.hostname);
          } catch {
            return !1;
          }
        }
        _retargetMigratedAgentTab(t) {
          const {
            tab: e,
            sourceAgentId: n,
            targetAgentId: i,
            targetWorkspaceIdentifier: r,
            requireTargetWorkspace: s,
            isCrossWorkspaceHandoff: o,
            shouldRetargetLiveTabs: a,
            targetIsLocal: l
          } = t;
          switch (e.kind) {
            case Ot.Browser:
              {
                if (e.props.transient === !0 || zkc({
                  tabKind: e.kind,
                  isPreview: this._isPreviewTab(e),
                  isCrossWorkspaceHandoff: o
                })) return {
                  kind: "skipped",
                  reason: e.props.transient === !0 ? "transient_browser" : "preview_browser"
                };
                const c = this._browserViewStore.getView(e.props.browserId)?.getURL().trim() || e.props.initialUrl;
                return !a && this._isLocalhostBrowserUrl(c) ? {
                  kind: "skipped",
                  reason: "cross_workspace_localhost_browser_url"
                } : {
                  kind: "retargeted",
                  tab: {
                    ...e,
                    props: {
                      ...e.props,
                      browserId: a ? e.props.browserId : `glass-browser-${xi()}`,
                      ...(e.props.ownerAgentId === n ? {
                        ownerAgentId: i
                      } : {}),
                      ...(c ? {
                        initialUrl: c
                      } : {})
                    }
                  }
                };
              }
            case Ot.File:
              {
                if (zkc({
                  tabKind: e.kind,
                  isPreview: this._isPreviewTab(e),
                  isCrossWorkspaceHandoff: o
                })) return {
                  kind: "skipped",
                  reason: "preview_file"
                };
                const c = this._retargetFilePathForMigration(e.props.filePath, r, {
                  requireTargetWorkspace: s
                });
                return c.kind === "failed" ? {
                  kind: "skipped",
                  reason: `file_path_${c.reason}`
                } : {
                  kind: "retargeted",
                  tab: {
                    ...e,
                    props: {
                      ...e.props,
                      filePath: c.filePath,
                      ownerAgentId: i,
                      ...(!a && l === !0 ? {
                        migrationRequiresWorkspaceContainment: !0
                      } : {})
                    }
                  }
                };
              }
            case Ot.Plan:
              return zkc({
                tabKind: e.kind,
                isPreview: this._isPreviewTab(e),
                isCrossWorkspaceHandoff: o
              }) ? {
                kind: "skipped",
                reason: "preview_plan"
              } : {
                kind: "retargeted",
                tab: {
                  ...e,
                  props: {
                    ...e.props,
                    ownerAgentId: i
                  }
                }
              };
            case Ot.VoiceCallTranscript:
              return {
                kind: "retargeted",
                tab: {
                  ...e,
                  props: {
                    ...e.props,
                    agentId: i,
                    ownerAgentId: i
                  }
                }
              };
            case Ot.Pr:
              {
                const c = dN(e.props.prUrl ?? aEe(e.id));
                return {
                  kind: "retargeted",
                  tab: {
                    ...e,
                    id: c ? ZXt(c, i) : e.id,
                    props: {
                      ...e.props,
                      ...(c ? {
                        prUrl: c
                      } : {}),
                      ownerAgentId: i
                    }
                  }
                };
              }
            case Ot.AgentChanges:
            case Ot.AgentFiles:
            case Ot.AgentVnc:
            case Ot.Terminal:
            case Ot.Canvas:
            case Ot.Diff:
            case Ot.EnvironmentSetup:
            case Ot.Gallery:
            case Ot.ColorReference:
            case Ot.Output:
            case Ot.Vnc:
            case Ot.SideChat:
            case Ot.AgentChat:
            case Ot.Context:
            case Ot.MainBotTasks:
            case Ot.AgentContext:
            case Ot.Machine:
              return {
                kind: "skipped",
                reason: `unsupported_tab_kind:${e.kind}`
              };
            default:
              {
                const c = e;
                return {
                  kind: "skipped",
                  reason: "unknown_tab_kind"
                };
              }
          }
        }
        _getMigratedActiveFallbackTabId(t) {
          const {
            activeTabId: e,
            targetIsLocal: n
          } = t;
          if (!e) return;
          const i = this.manager.getTab({
            groupId: Ds,
            tabId: e
          });
          switch (i?.kind) {
            case Ot.Diff:
            case Ot.AgentChanges:
              return $O;
            case Ot.Pr:
              return m1s;
            case Ot.EnvironmentSetup:
              return n ? $O : WMe;
            case Ot.Vnc:
            case Ot.AgentVnc:
              return n ? $O : HVe;
            case Ot.Browser:
            case Ot.File:
            case Ot.Plan:
            case Ot.Terminal:
            case Ot.Canvas:
            case Ot.Gallery:
            case Ot.ColorReference:
            case Ot.Output:
            case Ot.SideChat:
            case Ot.AgentChat:
            case Ot.Context:
            case Ot.MainBotTasks:
            case Ot.AgentContext:
            case Ot.AgentFiles:
            case Ot.Machine:
            case Ot.VoiceCallTranscript:
            case void 0:
              return;
            default:
              {
                const r = i;
                return;
              }
          }
        }
        _activateMigratedFallbackTab(t) {
          if (!(PDt(t) && this._flatSeededTabs.tryActivateAppTab(t))) {
            if (this.manager.hasTab({
              groupId: Ds,
              tabId: t
            })) {
              this.manager.setActive({
                groupId: Ds,
                tabId: t,
                force: !0
              });
              return;
            }
            this._ensureActiveTab();
          }
        }
        _getSafeMigrationTabIdFromId(t) {
          return t.startsWith(Rct) ? `${Rct}<redacted>` : t;
        }
        _getSafeMigrationTabId(t) {
          return t.kind === Ot.Pr ? `${Rct}<redacted>` : this._getSafeMigrationTabIdFromId(t.id);
        }
        _getMigrationFilePathSnapshot(t) {
          if (typeof t == "string") try {
            const e = st.parse(t);
            return {
              hasFilePath: !0,
              filePathScheme: e.scheme,
              filePathUnderCurrentWorkspace: Kl(this._workspaceIdentifier) && (Xc(e, this._workspaceIdentifier.uri) || t2(e, this._workspaceIdentifier.uri))
            };
          } catch {
            return {
              hasFilePath: !0,
              filePathParseFailed: !0
            };
          }
        }
        _getMigrationPrUrlSnapshot(t) {
          if (typeof t != "string") return;
          const e = dN(t);
          if (e) try {
            return {
              hasPrUrl: !0,
              prUrlHost: new URL(e).host,
              prNumber: sV(e)
            };
          } catch {
            return {
              hasPrUrl: !0,
              prNumber: sV(e)
            };
          }
        }
        _getMigrationTabSnapshot(t) {
          const e = t.props;
          return {
            tabId: this._getSafeMigrationTabId(t),
            kind: t.kind,
            ownerAgentId: typeof e.ownerAgentId == "string" ? e.ownerAgentId : void 0,
            ...this._getMigrationFilePathSnapshot(e.filePath),
            browserId: typeof e.browserId == "string" ? e.browserId : void 0,
            ...this._getMigrationPrUrlSnapshot(e.prUrl),
            preview: e.preview === !0,
            transient: e.transient === !0
          };
        }
        _formatMigrationTabTransitionLogPayload(t, e) {
          return JSON.stringify({
            ...t,
            ...e
          });
        }
        _warnMigrationTabTransition(t, e, n) {
          this._logService.warn(`[GlassTabPersistenceService] migration_tab_transition.${t} ${this._formatMigrationTabTransitionLogPayload(e, n)}`);
        }
        _errorMigrationTabTransition(t, e, n, i) {
          this._logService.error(`[GlassTabPersistenceService] migration_tab_transition.${t} ${this._formatMigrationTabTransitionLogPayload(e, n)}`, i);
        }
        _replaceMigratedAgentTab(t) {
          const {
            sourceTab: e,
            migratedTab: n,
            wasActive: i,
            targetIndex: r
          } = t;
          if (e.id === n.id) {
            this.manager.replace({
              groupId: Ds,
              tabId: e.id,
              kind: n.kind,
              props: n.props
            });
            return;
          }
          this.manager.hasTab({
            groupId: Ds,
            tabId: n.id
          }) ? this.manager.replace({
            groupId: Ds,
            tabId: n.id,
            kind: n.kind,
            props: n.props
          }) : this.manager.push({
            groupId: this.manager.findGroupIdForTab(e.id) ?? Ds,
            tabId: n.id,
            kind: n.kind,
            props: n.props,
            label: n.label,
            labelSecondary: n.labelSecondary,
            closable: n.closable,
            activate: !1,
            targetIndex: r
          }), n.dirty !== void 0 && this.manager.setDirty({
            groupId: Ds,
            tabId: n.id,
            dirty: n.dirty
          }), n.iconUrl && this.manager.setIconUrl({
            groupId: Ds,
            tabId: n.id,
            iconUrl: n.iconUrl
          }), this._runWithRecentlyClosedSuppressed(() => {
            this._runWithProgrammaticClose(() => {
              this._closeManagerTab(e.id, {
                force: !0
              });
            });
          }), i && this.manager.setActive({
            groupId: Ds,
            tabId: n.id,
            force: !0
          });
        }
        _retargetMigratedAppMemory(t, e) {
          if (!t) return;
          const n = {};
          for (const i of [Ot.Browser, Ot.File, Ot.Plan, Ot.Canvas]) {
            const r = t[i];
            if (!r) continue;
            const s = e.get(r);
            s && (n[i] = s);
          }
          return Object.keys(n).length > 0 ? n : void 0;
        }
        async reopenLastClosed() {
          if (!this.manager.getGroup(Ds)) return;
          const t = this._popRecentlyClosedTabForActiveAgent();
          if (!t) return;
          if (t.kind === Ot.File && t.props.filePath) {
            let n;
            try {
              n = st.parse(t.props.filePath);
            } catch {}
            if (n && n.scheme !== Mt.untitled && this._fileService.hasProvider(n) && !(await this._fileService.exists(n).catch(() => !1))) {
              await this.reopenLastClosed();
              return;
            }
          }
          const e = t.kind === "seededApp" ? Ds : this._resolveOpenGroupId(t.groupId);
          (await this._reopenRecentlyClosedEntry(t, e)) === !1 && (await this.reopenLastClosed());
        }
        _reopenRecentlyClosedEntry(t, e, n) {
          if (t.kind === "seededApp") return this._reopenSeededAppTab(t);
          if (this.manager.getTab({
            groupId: Ds,
            tabId: t.tabId
          })) {
            this._activateTabInGroup({
              tabId: t.tabId,
              targetGroupId: e
            });
            return;
          }
          switch (t.kind) {
            case Ot.Browser:
              this._reopenBrowserTab(t, e);
              return;
            case Ot.Terminal:
              return this.createTerminal({
                targetGroupId: e,
                targetIndex: t.index,
                onTabCreated: n
              });
            case Ot.File:
              this._pushToGroup(e, {
                tabId: t.tabId,
                targetIndex: t.index,
                kind: Ot.File,
                props: t.props,
                label: this.manager.definitions[Ot.File].defaultLabel,
                activate: !0
              });
              return;
            case Ot.Output:
              this._analyticsService.trackEvent("agent_layout.output_opened"), this._pushToGroup(e, {
                kind: Ot.Output,
                props: t.props,
                label: "Output",
                activate: !0
              });
              return;
            case Ot.Gallery:
              this._openGalleryTab({
                section: t.props.initialSection,
                targetGroupId: e
              });
              return;
            case Ot.ColorReference:
              this._openColorReferenceTab({
                targetGroupId: e
              });
              return;
            case Ot.Canvas:
              this._openCanvasTab({
                canvasPath: t.props.canvasPath,
                cloudCanvasAddress: t.props.cloudCanvasAddress,
                cloudCanvasTitle: t.props.cloudCanvasTitle,
                ownerAgentId: this._normalizeOptionalAgentId(t.props.ownerAgentId),
                sourceAgentId: t.props.sourceAgentId,
                sourceResource: t.props.sourceResource,
                local: t.props.local,
                targetGroupId: e
              });
              return;
            case Ot.Vnc:
              this._pushToGroup(e, {
                kind: Ot.Vnc,
                props: t.props,
                label: "Desktop",
                activate: !0
              });
              return;
            case Ot.AgentVnc:
              this._openAgentVncTab({
                ...t.props,
                targetGroupId: e
              });
              return;
            case Ot.AgentChanges:
              this._openAgentChangesTab({
                ...t.props,
                targetGroupId: e
              });
              return;
            case Ot.Plan:
              if (!t.props.planId) return !1;
              this._analyticsService.trackEvent("agent_layout.plan_opened"), this._openPlanTabForAgent({
                planId: t.props.planId,
                title: t.props.planTitle?.trim() ? t.props.planTitle : "Plan",
                ownerAgentId: this._normalizeOptionalAgentId(t.props.ownerAgentId),
                targetGroupId: e
              });
              return;
            case Ot.Pr:
              this._reopenPrTab(t, e);
              return;
            case Ot.SideChat:
              {
                if (!S1_({
                  props: t.props,
                  activeAgentId: this._getCurrentAgentId(),
                  getAgentHeader: l => this._agentRepositoryService.getAgentHeader(l),
                  normalizeOwnerAgentId: l => this._normalizeOptionalAgentId(l)
                })) return !1;
                const r = typeof t.props.agentId == "string" ? t.props.agentId.trim() : "",
                  s = qkc({
                    props: t.props,
                    getAgentHeader: l => this._agentRepositoryService.getAgentHeader(l),
                    normalizeOwnerAgentId: l => this._normalizeOptionalAgentId(l)
                  }),
                  o = typeof t.props.label == "string" ? t.props.label : void 0;
                if (!r || !s || (this._revealEditorPanelForOwner(s), !this._upsertSideChatTab({
                  agentId: r,
                  ownerAgentId: s,
                  ...(o?.trim() ? {
                    label: o.trim()
                  } : {})
                }, !0))) return !1;
                this._reopenProjectThread(r);
                return;
              }
            case Ot.AgentContext:
              return this.openAgentContextTab(t.props);
            case Ot.AgentFiles:
              return this.openAgentFilesTab(t.props);
            case Ot.Machine:
              return this.openMachineTab(t.props);
            case Ot.VoiceCallTranscript:
              return this.openVoiceCallTranscriptTab(t.props);
            default:
              return t;
          }
        }
        _reopenSeededAppTab(t) {
          const {
              tabId: e,
              projectSection: n
            } = t,
            i = e === $O ? this.activateDiffTab() : this._flatSeededTabs.tryActivateAppTab(e);
          if (!i || n === void 0) return i;
          const r = this.manager.getTab({
            groupId: Ds,
            tabId: e
          });
          return r?.kind === Ot.Context && r.props.section !== n && this.manager.replace({
            groupId: Ds,
            tabId: e,
            kind: Ot.Context,
            props: {
              ...r.props,
              section: n
            }
          }), !0;
        }
        async createTerminal(t) {
          await this._terminalTabs.createTerminal(t);
        }
        async runCommandInTerminal(t) {
          await this._terminalTabs.runCommandInTerminal(t);
        }
        async attachTmuxSession(t) {
          await this._terminalTabs.attachTmuxSession(t);
        }
        activateTerminalTab() {
          this._terminalTabs.activateTerminalTab();
        }
        openTerminalFromShortcut(t) {
          const e = this.panes.getTerminalShortcutPlacement(),
            n = this._findTerminalShortcutTabId(e, t),
            i = ZGw({
              placement: e,
              mode: t,
              existingTerminalTabId: n
            });
          switch (i.kind) {
            case "split-existing-down":
              this.panes.splitPaneWithTab({
                targetPaneId: i.sourcePaneId,
                zone: "bottom",
                tabId: i.tabId
              }), this.manager.setActive({
                groupId: Ds,
                tabId: i.tabId,
                force: !0
              }), this._focusTabWhenReady(i.tabId);
              return;
            case "create-and-split-down":
              this._terminalTabs.createTerminal({
                targetGroupId: i.sourcePaneId,
                onTabCreated: r => {
                  this.panes.splitPaneWithTab({
                    targetPaneId: i.sourcePaneId,
                    zone: "bottom",
                    tabId: r
                  });
                }
              }).catch(Sr);
              return;
            case "create-in-pane":
              this._terminalTabs.createTerminal({
                targetGroupId: i.paneId
              }).catch(Sr);
              return;
            case "activate-tab":
              this.manager.setActive({
                groupId: Ds,
                tabId: i.tabId,
                force: !0
              }), this._focusTabWhenReady(i.tabId);
              return;
            case "activate-default":
              this.activateTerminalTab();
              return;
            case "create-default":
              this.createTerminal().catch(Sr);
              return;
            default:
              {
                const r = i;
                throw new Error(`Unexpected terminal shortcut action: ${JSON.stringify(r)}`);
              }
          }
        }
        _findTerminalShortcutTabId(t, e) {
          if (t.kind === "default") return;
          const n = t.kind === "split-down" ? t.sourcePaneId : t.paneId;
          if (e === "create") {
            const i = this.getActiveTabId();
            if (i && this._isVisibleTerminalInPane(i, n)) return i;
          }
          return t.kind === "split-down" ? this._findTerminalTabInPane(n) : this._terminalTabs.findMostRecentTerminalTab(n)?.id;
        }
        _isVisibleTerminalInPane(t, e) {
          const n = this.manager.getTab({
            groupId: Ds,
            tabId: t
          });
          if (n?.kind !== Ot.Terminal || this.manager.findGroupIdForTab(t) !== e) return !1;
          const i = this._getCurrentAgentId();
          return i === void 0 || this.isTabVisibleForAgent(n, i);
        }
        _findTerminalTabInPane(t) {
          const e = this.manager.getGroup(t);
          if (!e) return;
          const n = this._getCurrentAgentId();
          return XGw(e.tabs.map(i => ({
            id: i.id,
            kind: i.kind,
            lastActiveTime: i.lastActiveTime,
            visible: n === void 0 || this.isTabVisibleForAgent(i, n)
          })));
        }
        resetWorkspaceTerminalTabs(t) {
          return this._currentBcId() !== t ? Promise.resolve() : this._terminalTabs.resetAllTerminalTabs();
        }
        _findRecentlyClosedByTabId(t) {
          return this._recentlyClosedTabs?.findLast(e => e.tabId === t);
        }
        _reopenClosedTabForHistory(t) {
          const e = this._findRecentlyClosedByTabId(t);
          if (e === void 0) return;
          const n = e.kind === "seededApp" ? Ds : this._resolveOpenGroupId(e.groupId),
            i = this.manager.getGroup(n)?.activeTabId ?? void 0;
          let r;
          const s = this._runRestoreSelection(() => this._reopenRecentlyClosedEntry(e, n, a => {
            r = a;
          }));
          if (s instanceof Promise) s.catch(Sr);else if (s === !1) return "unrestorable";
          r !== void 0 && this._activateTabInGroup({
            tabId: r,
            targetGroupId: n
          });
          const o = this._tabIdPlacedByReopen(e, {
            createdTabId: r,
            activeBefore: i
          });
          return o === void 0 ? "unrestorable" : (o !== e.tabId && this._retargetRecentlyClosedTab(e, o), o);
        }
        _retargetRecentlyClosedTab(t, e) {
          const n = this._recentlyClosedTabs.lastIndexOf(t),
            i = n < 0 ? void 0 : this._recentlyClosedTabs[n];
          i === void 0 || i.kind === "seededApp" || (this._recentlyClosedTabs[n] = {
            ...i,
            tabId: e
          });
        }
        _tabIdPlacedByReopen(t, e) {
          if (e?.createdTabId !== void 0 && this.manager.getTab({
            groupId: Ds,
            tabId: e.createdTabId
          })) return e.createdTabId;
          if (this.manager.getTab({
            groupId: Ds,
            tabId: t.tabId
          })) return t.tabId;
          if (t.kind === "seededApp") return;
          const n = this.manager.getGroup(this._resolveOpenGroupId(t.groupId))?.activeTabId,
            i = n ? this.manager.getTab({
              groupId: Ds,
              tabId: n
            }) : void 0;
          if (i?.kind === t.kind && !(t.kind === Ot.Terminal && i.id === e?.activeBefore)) return i.id;
        }
        _activateHistoryTab({
          agentId: t,
          tabId: e,
          previewFile: n
        }) {
          let i = this.manager.getTab({
            groupId: Ds,
            tabId: e
          });
          const r = i === void 0 ? aEe(e) : void 0;
          r !== void 0 && (this._runRestoreSelection(() => this._prTabLifecycleManager.showPullRequestTab(r, {
            preview: !0
          })), i = this.manager.getTab({
            groupId: Ds,
            tabId: e
          }) ?? O4i(this.manager.getAllTabs(), {
            prUrl: r,
            ownerAgentId: t
          }));
          const s = i === void 0,
            o = s ? this._reopenClosedTabForHistory(e) : void 0;
          if (o === "unrestorable") return "unrestorable";
          if (typeof o == "string" && (i = this.manager.getTab({
            groupId: Ds,
            tabId: o
          })), i === void 0 && n !== void 0 && (this._runRestoreSelection(() => this._openRegularFileTab({
            uriString: n,
            ownerAgentId: t,
            preview: !0,
            preserveFileTreeSidebar: !0
          })), i = this._findFileTab(n, t)), i === void 0) return s && o === void 0 && n === void 0 ? void 0 : "unrestorable";
          if (!this.isTabVisibleForAgent(i, t)) return;
          if (n !== void 0 && i.kind === Ot.File) {
            const l = n;
            i.props.filePath !== l && (this._isPreviewTab(i) ? this.showFileInPreviewTab({
              tabId: e,
              uriString: l
            }) : (this._runRestoreSelection(() => this._openRegularFileTab({
              uriString: l,
              ownerAgentId: t,
              preview: !0,
              preserveFileTreeSidebar: !0
            })), i = this._findFileTab(l, t) ?? i));
          }
          const a = i.id;
          return this._runRestoreSelection(() => {
            if (!this.manager.setActive({
              groupId: Ds,
              tabId: a,
              force: !0
            })) return;
            const l = this.manager.findGroupIdForTab(a);
            return l !== void 0 && this.panes.isTilingActive && this.panes.tilingManager.getPanelData(l) !== void 0 && this.panes.tilingManager.setFocusedPanel(l), a;
          });
        }
        _previewFileOf(t) {
          const e = this.manager.getTab({
            groupId: Ds,
            tabId: t
          });
          return e?.kind === Ot.File && this._isPreviewTab(e) && j4i(this._experimentService) ? e.props.filePath : void 0;
        }
        _reportTabFileShown(t) {
          j4i(this._experimentService) && this._historyAdapter.onTabFileShown(t);
        }
        _tryRestoreCachedAgentTab(t) {
          const e = this._recentAgentTabCache.get(t),
            n = rXT(this._experimentService).agentTabSelectionTTL;
          if (!e || Date.now() - e.at > n) return this._recentAgentTabCache.delete(t), !1;
          if (h1s({
            tabId: e.tabId,
            automaticDefaultLatched: this._automaticChangesDefaultAgentIds.has(t),
            kind: this._editorPanelTabKind(e.tabId)
          })) return this._recentAgentTabCache.delete(t), !1;
          let i = this.manager.getTab({
            groupId: Ds,
            tabId: e.tabId
          });
          const r = PDt(e.tabId) ? e.tabId : void 0,
            s = lQ_({
              tabId: e.tabId,
              isPresent: i !== void 0,
              isDismissed: this._flatSeededTabs.isDismissed(e.tabId),
              isSeedEligible: r !== void 0,
              panelIntentVisible: this._layoutService.isEditorPanelIntendedVisibleForAgent(t),
              trigger: "agent-switch-cached-selection"
            });
          if (s.action === "skip") return this._recentAgentTabCache.delete(t), !1;
          if (s.action === "revive-then-activate") {
            if (r === void 0 || !this._flatSeededTabs.tryActivateAppTab(r)) return this._recentAgentTabCache.delete(t), !1;
            i = this.manager.getTab({
              groupId: Ds,
              tabId: e.tabId
            });
          }
          if (!i || !this.isTabVisibleForAgent(i, t)) return this._recentAgentTabCache.delete(t), !1;
          const o = this.manager.setActive({
            groupId: Ds,
            tabId: e.tabId,
            force: !0
          });
          return o && s.openPanel && this._layoutService.setEditorPanelVisibilityForAgent(t, !0), o;
        }
        _ensureActiveTabVisibleForAgent(t) {
          const e = this._activeGroup();
          if (!e) return;
          const n = e.activeTabId ? this.manager.getTab({
              groupId: e.id,
              tabId: e.activeTabId
            }) : void 0,
            i = n !== void 0 && this.isTabVisibleForAgent(n, t);
          if (e.activeSelectionScope !== void 0 && (n === void 0 || i)) return;
          if (!n) {
            this._ensureActiveTab();
            return;
          }
          if (i) {
            const c = this._getCurrentAgentId();
            h1s({
              tabId: n.id,
              automaticDefaultLatched: this._automaticChangesDefaultAgentIds.has(t),
              kind: n.kind
            }) && c !== void 0 && this._automaticChangesDefaultAgentIds.has(c) && this._findPreferredPrTabId() !== void 0 && this._ensureActiveTab(), this._maybeStealAutomaticChangesDefaultToPrTab();
            return;
          }
          const r = [...e.tabs, ...this.manager.getAllTabs().filter(c => !e.hasTab(c.id))],
            s = this._getFallbackActiveTabId(this._isContextTabEnabledForAgent(t), this.manager.getGroup(Ds)),
            o = r.filter(c => this.isTabVisibleForAgent(c, t)),
            a = o.find(c => c.id === s) ?? o.find(c => c.kind !== Ot.Pr && c.id !== WVe);
          if (a) {
            this._runAutomaticDefaultActivation(() => {
              this.manager.setActive({
                groupId: Ds,
                tabId: a.id,
                force: !0
              }) && this._noteAutomaticDefaultIfActivated(a.id);
            });
            return;
          }
          const l = this.manager.getGroup(Ds);
          for (const [, c] of l?.stableTabs ?? []) if (c.registered && this.isTabVisibleForAgent(c, t)) {
            this.manager.setActive({
              groupId: Ds,
              tabId: c.id,
              force: !0
            });
            return;
          }
          this._ensureActiveTab();
        }
        focusBrowserTabForUrl(t) {
          const e = this._normalizeOptionalAgentId(t.ownerAgentId) ?? this._getCurrentFileOwnerAgentId();
          return kXT({
            manager: this.manager,
            url: t.url,
            ownerAgentId: e,
            resolveBrowserRestoreUrl: (n, i) => this.resolveBrowserRestoreUrl(n, i),
            isTabVisibleForAgent: (n, i) => this.isTabVisibleForAgent(n, i),
            focusPane: n => this.panes.tilingManager.setFocusedPanel(n)
          });
        }