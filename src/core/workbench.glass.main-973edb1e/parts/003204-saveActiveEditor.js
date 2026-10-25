async saveActiveEditor() {
          const e = this._activeGroup()?.activeTabId;
          if (!e) return {
            handled: !1
          };
          if (this.manager.getTab({
            groupId: Ds,
            tabId: e
          })?.kind !== Ot.File) return {
            handled: !1
          };
          const i = this._editorService.getHandle(e);
          return i ? i.isReadOnly ? {
            handled: !0,
            saved: !1,
            reason: "read-only"
          } : {
            handled: !0,
            saved: await i.save()
          } : {
            handled: !1
          };
        }
        async saveAllEditors() {
          const t = this._getStripAgentId(),
            e = [];
          for (const n of this.manager.getAllTabs()) {
            if (n.kind !== Ot.File || !this._isTabVisibleInStrip(n, t)) continue;
            const i = this._editorService.getHandle(n.id);
            i && (i.flushOverlayPendingContent(), this._isDirtyFileTab(n) && e.push(i.save()));
          }
          await x_.settled(e);
        }
        _isTabVisibleInStrip(t, e) {
          return this._restrictEditorPanelToConfiguration && !MRl(t.kind) || t.kind === Ot.MainBotTasks !== this._restrictEditorPanelToMainBot ? !1 : this.isTabVisibleForAgent(t, e);
        }
        _getStripAgentId() {
          return this._getCurrentFileOwnerAgentId();
        }
        _closeEditorPanelAfterLastVisibleTabClosed(t) {
          if (this._layoutService.getSnapshot().editorPanelFullscreen) return;
          const e = this._getStripAgentId();
          this._isTabVisibleInStrip(t, e) && (this._getVisibleTabsForAgent(e).length > 0 || this._layoutService.setEditorPanelVisibility({
            source: "local-user-intent",
            visible: !1
          }));
        }
        _noteClosedTabForHistory(t) {
          this._historyAdapter.onTabClosed(t.tabId), !(t.isTransfer || PDt(t.tabId)) && this._toRecentlyClosedTabEntry(t) === void 0 && this._historyAdapter.dropClosedTab(t.tabId);
        }
        _setupTabCloseCleanup() {
          const t = this.manager.subscribe("tabClosed", e => {
            const n = HKC(e, {
              isProgrammaticCloseInProgress: this._programmaticCloseDepth > 0,
              isTransfer: e.isTransfer
            });
            if (n && (this.dismissSideChat(n), this._closeProjectThread(e.props, n)), !e.isTransfer && (this._editorService.releaseHandle(e.tabId), this._closeEditorPanelAfterLastVisibleTabClosed({
              kind: e.kind,
              props: e.props
            }), this._noteClosedTabForHistory(e), e.kind === Ot.File && typeof e.props.ownerAgentId == "string")) {
              const i = e.props.ownerAgentId;
              queueMicrotask(() => {
                this._getTabIdsForKind({
                  kind: Ot.File,
                  agentId: i
                }).length > 0 || this._fileTreeService.releaseController(y1_(i));
              });
            }
          });
          this._register({
            dispose: t
          });
        }
        isTabVisibleForAgent(t, e) {
          if (t.kind === Ot.SideChat) {
            const n = typeof t.props.agentId == "string" ? t.props.agentId.trim() : void 0,
              i = n === void 0 ? void 0 : this._agentRepositoryService.getAgentHeader(n);
            if (i === void 0 || i.isArchived.value === !0) return !1;
            const r = typeof t.props.ownerAgentId == "string" ? t.props.ownerAgentId : e;
            if (y1(i)) {
              const s = this._normalizeOptionalAgentId(typeof t.props.ownerAgentId == "string" ? t.props.ownerAgentId : void 0),
                o = this._normalizeOptionalAgentId(e);
              return $IT({
                ownerAgentId: s,
                stripAgentId: o ?? ""
              });
            }
            return jIT({
              editorPanelFullscreen: this._layoutService.getSnapshot().editorPanelFullscreen,
              ownerAgentId: r,
              stripAgentId: e
            });
          }
          return t.kind === Ot.Context ? this._isContextTabEnabledForAgent(e) : KKC(t, e, {
            agentWorkspaceGroupKey: this._terminalWorkspaceTargetForAgent(e)?.key
          }) || this._isPendingMigratedSourceTabVisibleForAgent(t, e);
        }
        isTabReadOnlyForMigrationHandoff(t, e) {
          const n = this._getCurrentAgentId();
          return n ? this._isPendingMigratedSourceTabVisibleForAgent({
            id: t,
            kind: Ot.File,
            props: {
              ownerAgentId: e
            }
          }, n) : !1;
        }
        _getVisibleTabsForAgent(t) {
          return this.manager.getGroup(Ds) ? this.manager.getAllTabs().filter(e => this._isTabVisibleInStrip(e, t)) : [];
        }
        dispose() {
          this._throttleTimer !== void 0 && (clearTimeout(this._throttleTimer), this._throttleTimer = void 0, this.flush()), super.dispose();
        }