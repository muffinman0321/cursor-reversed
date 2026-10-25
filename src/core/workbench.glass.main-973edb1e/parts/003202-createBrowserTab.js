createBrowserTab(t = {}) {
          if (!this.manager.getGroup(Ds)) return !1;
          this._analyticsService.trackEvent("agent_layout.browser_opened");
          const {
              focusOmnibar: n = !0,
              url: i,
              preserveFocus: r = !1,
              inactive: s = !1,
              browserId: o,
              activateLast: a = !1,
              persistencePolicy: l = s ? "afterActivation" : void 0,
              preview: c = !1,
              transient: u = !1,
              targetIndex: d,
              openTrigger: h
            } = t,
            p = w3w(u, this._cursorAuthenticationService),
            f = typeof i == "string" && i.length <= bQ_ ? i : void 0,
            g = this._resolveOpenGroupIdForTrigger({
              kind: Ot.Browser,
              openTrigger: h
            }),
            _ = h === "automatic" && g !== this.panes.getActiveGroupId(),
            b = !s,
            y = !s && !r && !_;
          if (a) {
            const T = this._findLastActiveTabIdForKind({
              kind: Ot.Browser
            });
            if (T) {
              this.manager.setActive({
                groupId: Ds,
                tabId: T
              });
              const I = this.manager.getTab({
                groupId: Ds,
                tabId: T
              });
              return I?.kind === Ot.Browser && (n ? this._onDidRequestOmnibarFocus.fire(I.props.browserId) : r || this._onDidRequestWebviewFocus.fire(I.props.browserId)), !0;
            }
          }
          const S = Lx0({
              agentControlled: t.agentControlled,
              ownerAgentId: t.ownerAgentId,
              fallbackOwnerAgentId: t.agentControlled === !0 && h === "automatic" ? void 0 : this._getCurrentFileOwnerAgentId()
            }),
            k = this._normalizeOptionalAgentId(S.ownerAgentId);
          if (f !== void 0 && o === void 0 && !c && !s && this._navigateEmptyBrowserTabInPlace({
            url: f,
            ownerAgentId: k,
            agentControlled: S.agentControlled,
            openTrigger: h,
            preserveFocus: r,
            persistencePolicy: l,
            transient: p
          })) return !0;
          const w = o ?? `glass-browser-${crypto.randomUUID()}`;
          if (this._resourceOwnershipService.setBrowserOwner(w, $le({
            ownerAgentId: k,
            agentControlled: S.agentControlled
          })), this._runForOpenTrigger(h, () => this._pushToGroup(g, {
            kind: Ot.Browser,
            props: {
              browserId: w,
              ...(f ? {
                initialUrl: f
              } : {}),
              ...(k ? {
                ownerAgentId: k
              } : {}),
              ...(S.agentControlled ? {
                agentControlled: !0
              } : {}),
              ...(l ? {
                persistencePolicy: l
              } : {}),
              ...(c ? {
                preview: !0
              } : {}),
              ...(p ? {
                transient: !0
              } : {})
            },
            label: MDn,
            activate: b,
            targetIndex: d
          })), y) {
            const T = n && !f;
            queueMicrotask(() => {
              T ? this._onDidRequestOmnibarFocus.fire(w) : this._onDidRequestWebviewFocus.fire(w);
            });
          }
          return !0;
        }
        _navigateEmptyBrowserTabInPlace(t) {
          const {
              url: e,
              ownerAgentId: n,
              agentControlled: i,
              openTrigger: r,
              preserveFocus: s,
              persistencePolicy: o,
              transient: a
            } = t,
            l = SXT({
              manager: this.manager,
              ownerAgentId: $le({
                ownerAgentId: n,
                agentControlled: i
              }),
              agentControlled: i,
              resolveBrowserRestoreUrl: (h, p) => this.resolveBrowserRestoreUrl(h, p),
              isTabVisibleForAgent: (h, p) => this.isTabVisibleForAgent(h, p)
            }),
            c = l === void 0 ? void 0 : this.manager.findGroupIdForTab(l.id);
          if (l === void 0 || c === void 0) return !1;
          const u = yXT({
            placeholderProps: l.props,
            ownerAgentId: n,
            agentControlled: i,
            setBrowserOwner: (h, p) => this._resourceOwnershipService.setBrowserOwner(h, p)
          });
          this._runForOpenTrigger(r, () => {
            this.manager.replace({
              groupId: c,
              tabId: l.id,
              kind: Ot.Browser,
              props: {
                ...u,
                initialUrl: e,
                ...(o ? {
                  persistencePolicy: o
                } : {}),
                ...(a ? {
                  transient: !0
                } : {})
              }
            }), this.manager.setActive({
              groupId: c,
              tabId: l.id,
              force: !0
            });
          });
          const d = r === "automatic" && c !== this.panes.getActiveGroupId();
          return !s && !d && (this.panes.tilingManager.setFocusedPanel(c), queueMicrotask(() => {
            this._onDidRequestWebviewFocus.fire(l.props.browserId);
          })), !0;
        }
        requestOmnibarFocus(t) {
          this._onDidRequestOmnibarFocus.fire(t);
        }
        requestBrowserFind(t) {
          this._onDidRequestBrowserFind.fire(t);
        }
        requestTerminalFind(t) {
          this._onDidRequestTerminalFind.fire(t);
        }
        requestOutputFind() {
          this._onDidRequestOutputFind.fire();
        }
        openUrlInBrowser(t) {
          const e = t.url.toString(),
            n = t.focusOmnibar ?? !1,
            i = t.focus ?? !0;
          this.createBrowserTab({
            url: e,
            focusOmnibar: n,
            inactive: !i,
            preserveFocus: !i
          });
        }
        openAgentVncTab(t) {
          return this._openAgentVncTab({
            ...t,
            targetGroupId: this.panes.getActiveGroupId()
          });
        }
        _openAgentVncTab(t) {
          const e = t.bcId.trim();
          if (!e || !this.manager.getGroup(Ds)) return !1;
          const i = t.label?.trim() || `Desktop: ${e}`,
            r = this._normalizeOptionalAgentId(t.ownerAgentId);
          this._revealEditorPanelForOwner(r);
          const s = Hq_(this.manager.getAllTabs(), e, r);
          return s ? (this.manager.replace({
            groupId: t.targetGroupId,
            tabId: s.id,
            kind: Ot.AgentVnc,
            props: {
              bcId: e,
              label: i,
              ...(s.ownerAgentId ? {
                ownerAgentId: s.ownerAgentId
              } : {})
            }
          }), this.manager.setLabel({
            groupId: t.targetGroupId,
            tabId: s.id,
            label: i
          }), this._activateTabInGroup({
            tabId: s.id,
            targetGroupId: t.targetGroupId
          }), !0) : (this._pushToGroup(t.targetGroupId, {
            kind: Ot.AgentVnc,
            props: {
              bcId: e,
              label: i,
              ...(r ? {
                ownerAgentId: r
              } : {})
            },
            label: i,
            activate: !0
          }), !0);
        }
        openAgentChangesTab(t) {
          return this._openAgentChangesTab({
            ...t,
            targetGroupId: this.panes.getActiveGroupId()
          });
        }
        _openAgentChangesTab(t) {
          const e = t.bcId.trim();
          if (!e || !this.manager.getGroup(Ds)) return !1;
          const i = t.label?.trim() || "Agent Changes",
            r = this._normalizeOptionalAgentId(t.ownerAgentId);
          this._revealEditorPanelForOwner(r);
          const s = this.manager.getAllTabs().find(a => a.kind === Ot.AgentChanges && a.props.bcId === e && this._normalizeOptionalAgentId(a.props.ownerAgentId) === r),
            o = {
              bcId: e,
              label: i,
              ...(r ? {
                ownerAgentId: r
              } : {}),
              ...(t.initialFilterScope ? {
                initialFilterScope: t.initialFilterScope,
                initialFilterScopeRequestId: ++this._agentChangesInitialFilterScopeRequestId
              } : {}),
              ...(t.filePath ? {
                presentationRequest: {
                  requestId: ++this._diffPresentationRequestId,
                  filterScope: "lastTurn",
                  filePath: t.filePath
                }
              } : {})
            };
          return s ? (this.manager.replace({
            groupId: t.targetGroupId,
            tabId: s.id,
            kind: Ot.AgentChanges,
            props: o
          }), this.manager.setLabel({
            groupId: t.targetGroupId,
            tabId: s.id,
            label: i
          }), this._activateTabInGroup({
            tabId: s.id,
            targetGroupId: t.targetGroupId
          }), !0) : (this._pushToGroup(t.targetGroupId, {
            kind: Ot.AgentChanges,
            props: o,
            label: i,
            activate: !0
          }), !0);
        }
        openAgentContextTab(t) {
          const e = t.agentId.trim();
          if (!e || !this.manager.getGroup(Ds)) return !1;
          const i = this.panes.getActiveGroupId(),
            r = t.label?.trim() || "Context",
            s = this._normalizeOptionalAgentId(t.ownerAgentId);
          this._revealEditorPanelForOwner(s);
          const o = this.manager.getAllTabs().find(l => l.kind === Ot.AgentContext && l.props.agentId === e && this._normalizeOptionalAgentId(l.props.ownerAgentId) === s),
            a = {
              agentId: e,
              label: r,
              ...(s ? {
                ownerAgentId: s
              } : {})
            };
          return o ? (this.manager.replace({
            groupId: i,
            tabId: o.id,
            kind: Ot.AgentContext,
            props: a
          }), this.manager.setLabel({
            groupId: i,
            tabId: o.id,
            label: r
          }), this._activateTabInGroup({
            tabId: o.id,
            targetGroupId: i
          }), !0) : (this._pushToGroup(i, {
            kind: Ot.AgentContext,
            props: a,
            label: r,
            activate: !0
          }), !0);
        }
        openAgentFilesTab(t) {
          const e = t.bcId.trim(),
            n = this._normalizeOptionalAgentId(t.ownerAgentId.trim());
          if (!e || !n || !this.manager.getGroup(Ds)) return !1;
          const r = this.panes.getActiveGroupId(),
            s = t.label?.trim() || "Files";
          this._revealEditorPanelForOwner(n);
          const o = this._findAgentFilesTab(e, n),
            a = {
              bcId: e,
              label: s,
              ownerAgentId: n,
              ...(t.file ? {
                file: {
                  path: t.file.path,
                  ...(t.file.selection ? {
                    selection: t.file.selection
                  } : {}),
                  requestId: ++this._agentFilesFileRequestId
                }
              } : {})
            };
          return o ? (this.manager.replace({
            groupId: r,
            tabId: o.id,
            kind: Ot.AgentFiles,
            props: a
          }), this.manager.setLabel({
            groupId: r,
            tabId: o.id,
            label: s
          }), this._activateTabInGroup({
            tabId: o.id,
            targetGroupId: r
          }), !0) : (this._pushToGroup(r, {
            kind: Ot.AgentFiles,
            props: a,
            label: s,
            activate: !0
          }), !0);
        }
        isAgentFileShown(t) {
          const e = this._normalizeOptionalAgentId(t.ownerAgentId.trim());
          if (!e) return !1;
          const n = this._findAgentFilesTab(t.bcId.trim(), e);
          if (n?.kind !== Ot.AgentFiles || n.props.file?.path !== t.path) return !1;
          const i = this.manager.findGroupIdForTab(n.id);
          return i !== void 0 && this.manager.getGroup(i)?.activeTabId === n.id;
        }
        beginEditorPanelOpen(t) {
          const e = ++this._editorPanelOpenSequence;
          return this._latestEditorPanelOpens.set(this._editorPanelOpenKey(t), e), this._onDidBeginEditorPanelOpen.fire(), e;
        }
        isLatestEditorPanelOpen(t, e) {
          return this._latestEditorPanelOpens.get(this._editorPanelOpenKey(t)) === e;
        }
        _editorPanelOpenKey(t) {
          const e = t.trim();
          return this._normalizeOptionalAgentId(e) ?? e;
        }
        _findAgentFilesTab(t, e) {
          return this.manager.getAllTabs().find(n => n.kind === Ot.AgentFiles && n.props.bcId === t && this._normalizeOptionalAgentId(n.props.ownerAgentId) === e);
        }
        openMachineTab(t) {
          const e = t.bcId.trim();
          if (!e || !this.manager.getGroup(Ds)) return !1;
          const i = this.panes.getActiveGroupId(),
            r = t.label?.trim() || "Machine Metrics",
            s = this._normalizeOptionalAgentId(t.ownerAgentId);
          this._revealEditorPanelForOwner(s);
          const o = this.manager.getAllTabs().find(l => l.kind === Ot.Machine && l.props.bcId === e && this._normalizeOptionalAgentId(l.props.ownerAgentId) === s),
            a = {
              bcId: e,
              label: r,
              ...(s ? {
                ownerAgentId: s
              } : {})
            };
          return o ? (this.manager.replace({
            groupId: i,
            tabId: o.id,
            kind: Ot.Machine,
            props: a
          }), this.manager.setLabel({
            groupId: i,
            tabId: o.id,
            label: r
          }), this._activateTabInGroup({
            tabId: o.id,
            targetGroupId: i
          }), !0) : (this._pushToGroup(i, {
            kind: Ot.Machine,
            props: a,
            label: r,
            activate: !0
          }), !0);
        }
        openVoiceCallTranscriptTab(t) {
          const e = t.agentId.trim(),
            n = t.callId.trim();
          if (!e || !n || !this.manager.getGroup(Ds)) return !1;
          const r = this.panes.getActiveGroupId(),
            s = c9g(this._realtimeVoiceService.getCall({
              agentId: e,
              callId: n
            })?.startedAtMs);
          this._revealEditorPanelForOwner(e);
          const o = this.manager.getAllTabs().find(l => l.kind === Ot.VoiceCallTranscript && l.props.agentId === e && l.props.callId === n),
            a = {
              agentId: e,
              callId: n,
              ownerAgentId: e
            };
          return o ? (this.manager.replace({
            groupId: r,
            tabId: o.id,
            kind: Ot.VoiceCallTranscript,
            props: a
          }), this.manager.setLabel({
            groupId: r,
            tabId: o.id,
            label: s
          }), this._activateTabInGroup({
            tabId: o.id,
            targetGroupId: r
          }), !0) : (this._pushToGroup(r, {
            kind: Ot.VoiceCallTranscript,
            props: a,
            label: s,
            activate: !0
          }), !0);
        }
        ensureAgentChatTab(t) {
          const e = t.trim();
          if (!e) return !1;
          const n = FRl(e);
          return this.manager.hasTab({
            groupId: Ds,
            tabId: n
          }) ? (this._applyAgentChatTabLabel(e), !1) : this.manager.getGroup(Ds) ? this._pushToGroup(this.panes.getAgentChatOpenGroupId(), {
            tabId: n,
            kind: Ot.AgentChat,
            props: {
              agentId: e,
              ownerAgentId: e
            },
            label: this._agentChatTabLabel(e),
            closable: !1,
            activate: !1,
            targetIndex: 0
          }) !== null : !1;
        }
        releaseAgentChatTab(t) {
          const e = t.trim();
          if (!e) return !1;
          const n = FRl(e);
          return !this.manager.hasTab({
            groupId: Ds,
            tabId: n
          }) || !this.panes.isSoleReasonPaneRenders(n) ? !1 : (this._runWithProgrammaticClose(() => {
            this._closeManagerTab(n, {
              force: !0
            });
          }), !0);
        }
        _agentChatTabLabel(t) {
          return this._agentRepositoryService.getAgentHeader(t)?.name.value?.trim() || "Chat";
        }
        _applyAgentChatTabLabel(t) {
          const e = FRl(t);
          this.manager.hasTab({
            groupId: Ds,
            tabId: e
          }) && this.manager.setLabel({
            groupId: Ds,
            tabId: e,
            label: this._agentChatTabLabel(t)
          });
        }
        _registerAgentChatTabLabelSync() {
          const t = new Pt(),
            e = () => {
              t.clear();
              const n = new Set(this.manager.getAllTabs().filter(i => i.kind === Ot.AgentChat).map(i => i.props.agentId));
              for (const i of this._agentRepositoryService.agents.value) n.has(i.id) && (this._applyAgentChatTabLabel(i.id), t.add(i.name.onChange(() => this._applyAgentChatTabLabel(i.id))));
            };
          e(), this._register(this._agentRepositoryService.agents.onChange(e)), this._register(t), this._register({
            dispose: this.manager.subscribe("tabPushed", ({
              tabId: n
            }) => {
              this.manager.getTab({
                groupId: Ds,
                tabId: n
              })?.kind === Ot.AgentChat && e();
            })
          });
        }
        openSideChatTab(t) {
          const e = t.agentId.trim();
          if (!e) return !1;
          const n = this._agentRepositoryService.getAgentHeader(e);
          if (!n || !LAt(n)) return !1;
          if (!this.manager.getGroup(Ds)) return this._pendingSideChatTabOpens.set(e, {
            ...t,
            agentId: e
          }), !0;
          const r = this._normalizeOptionalAgentId(t.ownerAgentId);
          return this._revealEditorPanelForOwner(r), this._upsertSideChatTab(t, !0);
        }
        openSubagentTab(t) {
          const e = t.agentId.trim(),
            n = this._normalizeOptionalAgentId(t.ownerAgentId);
          if (!e || !n || e === n) return !1;
          const i = this._agentRepositoryService.getAgentHeader(e);
          if (!i || i.isArchived.value === !0) return !1;
          const r = t.label?.trim() || i.name.value?.trim() || "Agent",
            s = {
              agentId: e,
              ownerAgentId: n,
              label: r
            };
          return this.manager.getGroup(Ds) ? (this._revealEditorPanelForOwner(n), this._upsertSideChatTab(s, !0)) : (this._pendingSideChatTabOpens.set(e, s), !0);
        }
        _handOffFullscreenSubagentEditorTabToConversation() {
          var t = [];
          try {
            const i = this._activeGroup()?.activeTabId;
            if (!i) return;
            const r = this.manager.getTab({
              groupId: Ds,
              tabId: i
            });
            if (!r || r.kind !== Ot.SideChat) return;
            const s = typeof r.props.agentId == "string" ? r.props.agentId.trim() : void 0,
              o = this._normalizeOptionalAgentId(typeof r.props.ownerAgentId == "string" ? r.props.ownerAgentId : void 0),
              a = s === void 0 ? void 0 : this._agentRepositoryService.getAgentHeader(s);
            if (!HIT({
              isSideChatTab: !0,
              agentId: s,
              ownerAgentId: o,
              isArchived: a?.isArchived.value === !0,
              isDurableSideChat: a !== void 0 && y1(a)
            }) || s === void 0 || o === void 0) return;
            const l = Jin(t, this._agentRepositoryService.getAgent(o));
            if (!l) return;
            zNn(this._composerDataService, l, s), this._ensureActiveTabVisibleForAgent(o);
          } catch (i) {
            var e = i,
              n = !0;
          } finally {
            ern(t, e, n);
          }
        }
        _upsertSideChatTab(t, e) {
          const n = t.agentId.trim();
          if (!n || !this.manager.getGroup(Ds)) return !1;
          this.restoreSideChat(n);
          const i = t.label?.trim() || "Side Chat",
            r = this._normalizeOptionalAgentId(t.ownerAgentId),
            s = o3i(n),
            o = {
              agentId: n,
              label: i,
              ...(r ? {
                ownerAgentId: r
              } : {})
            };
          if (this.manager.getTab({
            groupId: Ds,
            tabId: s
          })) {
            this.manager.replace({
              groupId: Ds,
              tabId: s,
              kind: Ot.SideChat,
              props: o
            }), this.manager.setLabel({
              groupId: Ds,
              tabId: s,
              label: i
            }), e && this.manager.setActive({
              groupId: Ds,
              tabId: s,
              force: !0
            });
            const u = this.manager.findGroupIdForTab(s);
            return u !== void 0 && this._splitTabRightInFullscreenIfEligible({
              splitRightInFullscreen: t.splitRightInFullscreen,
              targetPaneId: u,
              tabId: s
            }), !0;
          }
          const l = this.panes.getActiveGroupId(),
            c = this._pushToGroup(l, {
              tabId: s,
              kind: Ot.SideChat,
              props: o,
              label: i,
              activate: e
            });
          return c !== null && this._splitTabRightInFullscreenIfEligible({
            splitRightInFullscreen: t.splitRightInFullscreen,
            targetPaneId: l,
            tabId: c
          }), !0;
        }
        _registerSideChatTabLabelSync() {
          const t = new Pt(),
            e = (i, r) => {
              const s = r?.trim();
              s && this.setSideChatTabLabel({
                agentId: i,
                label: s
              });
            },
            n = () => {
              t.clear();
              for (const i of this._agentRepositoryService.agents.value) y1(i) && (e(i.id, i.name.value), t.add(i.name.onChange(r => e(i.id, r))));
            };
          n(), this._register(this._agentRepositoryService.agents.onChange(n)), this._register(t), this._register({
            dispose: this.manager.subscribe("tabPushed", ({
              tabId: i
            }) => {
              const r = this.manager.getTab({
                groupId: Ds,
                tabId: i
              });
              if (!r || r.kind !== Ot.SideChat) return;
              const {
                  agentId: s
                } = r.props,
                o = this._agentRepositoryService.getAgentHeader(s);
              o && y1(o) && e(o.id, o.name.value);
            })
          });
        }
        _registerSideChatTabReconciliation() {
          const t = new Pt(),
            e = () => this._reconcileSideChatEditorTabs(),
            n = () => {
              t.clear();
              for (const i of this._agentRepositoryService.agents.value) y1(i) && t.add(i.isArchived.onChange(e));
              e();
            };
          n(), this._register(this._agentRepositoryService.agents.onChange(n)), this._register(this._agentRepositoryService.onDidArchiveAgent(e)), this._register(this._agentRepositoryService.onDidUnarchiveAgent(e)), this._register(t);
        }
        _reconcileSideChatEditorTabs() {
          if (!this.manager.getGroup(Ds)) return;
          const t = this._getCurrentAgentId(),
            e = t === void 0 ? void 0 : this._agentRepositoryService.getAgentHeader(t);
          let n = !1;
          for (const r of [...this._dismissedSideChatAgentIds]) {
            const s = this._agentRepositoryService.getAgentHeader(r);
            s !== void 0 && (!y1(s) || s.isArchived.value === !0) && (this._dismissedSideChatAgentIds.delete(r), n = !0);
          }
          n && (this._onDidChangeDismissedSideChats.fire(), this._schedulePersist());
          const i = WKC({
            tabs: this.manager.getAllTabs(),
            headers: this._agentRepositoryService.agents.value,
            currentParentId: t,
            autoOpenMissingSideChats: e === void 0 || !jf(e),
            dismissedSideChatAgentIds: this._dismissedSideChatAgentIds,
            isEligibleHeader: LAt
          });
          i.staleTabIds.length > 0 && this._runWithRecentlyClosedSuppressed(() => {
            this._runWithProgrammaticClose(() => {
              for (const r of i.staleTabIds) this._closeManagerTab(r, {
                force: !0
              });
            });
          });
          for (const r of i.tabsToOpen) this._upsertSideChatTab(r, !1);
        }
        setSideChatTabLabel(t) {
          const {
              agentId: e,
              label: n
            } = t,
            i = e.trim(),
            r = n.trim();
          if (!i || !r) return;
          const s = o3i(i),
            o = this.manager.getTab({
              groupId: Ds,
              tabId: s
            });
          if (!o || o.kind !== Ot.SideChat) return;
          const a = o.props;
          if (o.label === r && a.label === r) return;
          a.label !== r && this.manager.replace({
            groupId: Ds,
            tabId: s,
            kind: Ot.SideChat,
            props: {
              ...a,
              label: r
            }
          });
          const l = this.manager.getTab({
            groupId: Ds,
            tabId: s
          });
          l && l.label !== r && this.manager.setLabel({
            groupId: Ds,
            tabId: s,
            label: r
          });
        }
        createOutputTab(t = {}) {
          if (!this.manager.getGroup(Ds)) return;
          const n = t.initialProps ?? {};
          this._analyticsService.trackEvent("agent_layout.output_opened"), this._pushToActiveGroup({
            kind: Ot.Output,
            props: n,
            label: "Output"
          });
        }
        showOutputTab(t) {
          this._layoutService.setEditorPanelVisibility({
            source: "local-user-intent",
            visible: !0
          });
          const e = t ? this._nextOutputOpenRequestId++ : void 0,
            n = UKC(t, e);
          if (!this.manager.getGroup(Ds)) return;
          const i = this._findLastActiveTabIdForKind({
            kind: Ot.Output
          });
          if (i) {
            const r = this.manager.getTab({
                groupId: Ds,
                tabId: i
              }),
              s = r?.kind === Ot.Output && GKC(r.props, n);
            r?.kind === Ot.Output && s && this.manager.replace({
              groupId: Ds,
              tabId: i,
              kind: Ot.Output,
              props: n
            }), this.manager.setActive({
              groupId: Ds,
              tabId: i,
              force: !0
            });
            return;
          }
          this.createOutputTab({
            initialProps: n
          });
        }
        createGalleryTab(t = {}) {
          this._openGalleryTab({
            ...t,
            targetGroupId: this.panes.getActiveGroupId()
          });
        }
        _openGalleryTab(t) {
          if (!this.manager.getGroup(Ds)) return;
          const e = t.section?.trim(),
            n = typeof e == "string" && e.length > 0 ? e : void 0,
            i = this._findLastActiveTabIdForKind({
              kind: Ot.Gallery
            });
          if (i) {
            const r = this.manager.getTab({
              groupId: Ds,
              tabId: i
            });
            r?.kind === Ot.Gallery && r.props.initialSection !== n && this.manager.replace({
              groupId: t.targetGroupId,
              tabId: i,
              kind: Ot.Gallery,
              props: n ? {
                initialSection: n
              } : {}
            }), this._activateTabInGroup({
              tabId: i,
              targetGroupId: t.targetGroupId
            });
            return;
          }
          this._pushToGroup(t.targetGroupId, {
            kind: Ot.Gallery,
            props: n ? {
              initialSection: n
            } : {},
            label: "Gallery"
          });
        }
        createColorReferenceTab() {
          this._openColorReferenceTab({
            targetGroupId: this.panes.getActiveGroupId()
          });
        }
        _openColorReferenceTab(t) {
          if (!this.manager.getGroup(Ds)) return;
          const e = this._findLastActiveTabIdForKind({
            kind: Ot.ColorReference
          });
          if (e) {
            this._activateTabInGroup({
              tabId: e,
              targetGroupId: t.targetGroupId
            });
            return;
          }
          this._pushToGroup(t.targetGroupId, {
            kind: Ot.ColorReference,
            props: {},
            label: "Colors"
          });
        }
        createCanvasTab(t = {}) {
          const e = t.ownerAgentId ?? this._getCurrentAgentId();
          return this._openCanvasTab({
            canvasPath: t.canvasPath,
            cloudCanvasAddress: t.cloudCanvasAddress,
            cloudCanvasTitle: t.cloudCanvasTitle,
            ownerAgentId: this._normalizeOptionalAgentId(e),
            sourceAgentId: t.sourceAgentId?.trim() || void 0,
            sourceResource: t.sourceResource,
            local: t.local,
            openTrigger: t.openTrigger,
            splitRightInFullscreen: t.splitRightInFullscreen,
            targetGroupId: void 0
          });
        }
        _openCanvasTab(t) {
          if (!this.manager.getGroup(Ds)) return !1;
          const n = t.cloudCanvasAddress?.trim() || t.canvasPath,
            i = n !== void 0 ? yTe(n) : void 0,
            r = this._normalizeOptionalAgentId(t.ownerAgentId),
            s = t.sourceAgentId?.trim() || void 0,
            o = t.cloudCanvasTitle?.trim() || void 0,
            a = t.local === !0 ? !0 : void 0,
            l = {
              ...(n ? {
                canvasPath: n
              } : {}),
              ...(r ? {
                ownerAgentId: r
              } : {}),
              ...(s ? {
                sourceAgentId: s
              } : {}),
              ...(t.sourceResource ? {
                sourceResource: t.sourceResource
              } : {}),
              ...(o ? {
                cloudCanvasTitle: o
              } : {}),
              ...(a ? {
                local: a
              } : {})
            },
            c = o ?? (i !== void 0 ? "Canvas" : n ? oit(n) : "Canvas"),
            u = n ? this.manager.getAllTabs() : [];
          if (n) {
            const f = o9e(n) ?? pSt(n),
              g = u.find(_ => {
                if (_.kind !== Ot.Canvas) return !1;
                const b = _.props.canvasPath ?? _.props.cloudCanvasAddress;
                return b === void 0 || (o9e(b) ?? pSt(b)) !== f ? !1 : i !== void 0 ? _.props.sourceAgentId === void 0 : this._normalizeOptionalAgentId(_.props.ownerAgentId) === r && _.props.sourceAgentId === s;
              });
            if (g?.kind === Ot.Canvas) {
              const _ = i !== void 0 && g.props.canvasPath !== void 0 && g.props.canvasPath !== n,
                b = i !== void 0 && !_ && t.openTrigger !== "automatic";
              if (!_ && (b || g.props.canvasPath !== n || g.props.cloudCanvasAddress !== void 0 || g.props.sourceResource !== t.sourceResource || g.props.sourceAgentId !== s || g.props.cloudCanvasTitle !== o || g.props.local !== a)) {
                const {
                  cloudCanvasAddress: y,
                  ...S
                } = g.props;
                this.manager.replace({
                  groupId: this.manager.findGroupIdForTab(g.id) ?? Ds,
                  tabId: g.id,
                  kind: Ot.Canvas,
                  props: {
                    ...S,
                    ...l,
                    ...(b ? {
                      previewEpoch: (g.props.previewEpoch ?? 0) + 1
                    } : {})
                  }
                });
              }
              return t.openTrigger === "automatic" || (this._revealEditorPanelForOwner(i !== void 0 ? this._normalizeOptionalAgentId(g.props.ownerAgentId) : r), this._activateTabInGroup({
                tabId: g.id,
                targetGroupId: t.targetGroupId ?? this.panes.getActiveGroupId()
              })), !0;
            }
          }
          const d = u.find(f => f.kind === Ot.Canvas && !f.props.canvasPath && !f.props.cloudCanvasAddress && this._normalizeOptionalAgentId(f.props.ownerAgentId) === r && (f.props.sourceAgentId === void 0 || f.props.sourceAgentId === s)),
            h = t.targetGroupId ?? this._resolveOpenGroupIdForTrigger({
              kind: Ot.Canvas,
              openTrigger: t.openTrigger
            }),
            p = this._runForOpenTrigger(t.openTrigger, () => d ? (this.manager.replace({
              groupId: h,
              tabId: d.id,
              kind: Ot.Canvas,
              props: l
            }), this.manager.setLabel({
              groupId: h,
              tabId: d.id,
              label: c
            }), this._activateTabInGroup({
              tabId: d.id,
              targetGroupId: h
            }), d.id) : this._pushToGroup(h, {
              kind: Ot.Canvas,
              props: l,
              label: c
            }));
          return p !== null && this._splitTabRightInFullscreenIfEligible({
            splitRightInFullscreen: t.splitRightInFullscreen,
            targetPaneId: h,
            tabId: p
          }), this._revealEditorPanelForOwner(r), !0;
        }
        createUntitledFileTab(t) {
          const e = this._untitledTextEditorService.create().resource;
          this.openGlassFileInNewTab({
            uriString: e.toString(),
            ownerAgentId: t?.ownerAgentId
          });
        }
        createEmptyFilesAppTab(t) {
          if (!this.manager.getGroup(Ds)) return;
          const n = this._normalizeOptionalAgentId(t?.ownerAgentId) ?? this._getCurrentFileOwnerAgentId(),
            i = this._findEmptyFilesAppTab(n);
          if (i) {
            i.props.preview === !0 && this.manager.replace({
              groupId: Ds,
              tabId: i.id,
              kind: Ot.File,
              props: {
                ownerAgentId: n
              }
            }), this.manager.setLabel({
              groupId: Ds,
              tabId: i.id,
              label: uWs
            }), this.manager.setActive({
              groupId: Ds,
              tabId: i.id,
              force: !0
            });
            return;
          }
          this._pushToActiveGroup({
            kind: Ot.File,
            props: {
              ownerAgentId: n
            },
            label: uWs
          });
        }
        _tryReplaceOrFocusExistingPlanTab(t) {
          const {
            planId: e,
            title: n,
            ownerAgentId: i,
            planAgentId: r
          } = t;
          for (const s of this.manager.getAllTabs()) {
            if (s.kind !== Ot.Plan || s.props.planId !== e || this._normalizeOptionalAgentId(s.props.ownerAgentId) !== i) continue;
            const o = {
              planId: e,
              planTitle: n,
              ...(i ? {
                ownerAgentId: i
              } : {}),
              ...(r ? {
                planAgentId: r
              } : {})
            };
            return this.manager.replace({
              groupId: t.targetGroupId,
              tabId: s.id,
              kind: Ot.Plan,
              props: o
            }), this.manager.setLabel({
              groupId: t.targetGroupId,
              tabId: s.id,
              label: n
            }), this._activateTabInGroup({
              tabId: s.id,
              targetGroupId: t.targetGroupId
            }), !0;
          }
          return !1;
        }