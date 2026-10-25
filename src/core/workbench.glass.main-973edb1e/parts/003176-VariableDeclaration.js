var VX_,
  RXT = L({
    "glass-editor-panel-controller.js"() {
      "use strict";

      E(), _a(), bi(), Sn(), l_(), xen(), rx(), VX_ = class {
        constructor(t) {
          this._host = t;
        }
        activateApp(t, e) {
          const n = e?.agentId ?? this._host.getCurrentAgentId();
          switch (t) {
            case "terminal":
              this._host.activateTerminalTab();
              return;
            case "browser":
              this.activateBrowserApp(n);
              return;
            case "file":
              this.activateFileApp(n ?? this._host.getFileOwnerAgentId(), {
                skipAgentStoreFiles: !0
              });
              return;
            case "plan":
              n ? this.activatePlanApp(n) : this._host.activatePlanTab();
              return;
            case "context":
            case "project":
              {
                this._host.activateStableAppTab("project", {
                  reviveDismissed: e?.activation !== "default"
                }), e?.placement === "first" && this._host.manager.moveTab({
                  groupId: this._host.groupId,
                  tabId: pee.tabId,
                  newIndex: 0
                });
                const i = e?.projectSection;
                if (i !== void 0) {
                  const r = this._host.manager.getTab({
                    groupId: this._host.groupId,
                    tabId: pee.tabId
                  });
                  r?.kind === Ot.Context && r.props.section !== i && this._host.manager.replace({
                    groupId: this._host.groupId,
                    tabId: pee.tabId,
                    kind: Ot.Context,
                    props: {
                      ...r.props,
                      section: i
                    }
                  });
                }
                return;
              }
            case "mainBotTasks":
              this._host.activateStableAppTab(t, {
                reviveDismissed: e?.activation !== "default"
              });
              return;
            default:
              {
                const i = t;
              }
          }
        }
        activateAgentScopedTabKind(t, e) {
          switch (t) {
            case Ot.Browser:
              this._activateBrowserForAgentSwitch(e);
              return;
            case Ot.File:
              this.activateFileApp(e);
              return;
            case Ot.Plan:
              this.activatePlanApp(e);
              return;
            case Ot.Canvas:
              this._activateExistingCanvasTab(e);
              return;
            default:
              return t;
          }
        }
        _activateExistingCanvasTab(t) {
          const e = this._getPreferredExistingArtifactTabId(Ot.Canvas, t);
          e !== void 0 && this._activateTab(e);
        }
        _activateBrowserForAgentSwitch(t) {
          const e = this._getVisibleBrowserTabIds(t),
            n = this._host.findLastActiveTabIdForKind({
              kind: Ot.Browser,
              agentId: t
            });
          if (n && this._hasTab(n)) {
            this._activateTab(n);
            return;
          }
          e.length > 0 && this._activateTab(e[0]);
        }
        _hasTab(t) {
          return this._host.manager.hasTab({
            groupId: this._host.groupId,
            tabId: t
          });
        }
        _activateTab(t) {
          this._host.manager.setActive({
            groupId: this._host.groupId,
            tabId: t,
            force: !0
          });
        }
        _getTab(t) {
          return this._host.manager.getTab({
            groupId: this._host.groupId,
            tabId: t
          });
        }
        activateBrowserApp(t) {
          const e = this._getVisibleBrowserTabIds(t),
            {
              placeholderTabIds: n,
              realTabIds: i
            } = this._partitionBrowserTabIds(e),
            r = this._getPreferredBrowserTabId(t, n);
          if (r && this._hasTab(r)) {
            this._activateTab(r);
            return;
          }
          if (i.length > 0) {
            this._activateTab(i[0]);
            return;
          }
          if (n.length > 0) {
            this._activateTab(n[0]);
            return;
          }
          this._host.createBrowserTab({});
        }
        _getVisibleBrowserTabIds(t) {
          return this._host.getTabIdsForKind({
            kind: Ot.Browser,
            agentId: t
          });
        }
        _isPlaceholderBrowserTab(t) {
          const e = this._getTab(t);
          return e !== void 0 && p1s(e);
        }
        _partitionBrowserTabIds(t) {
          const e = t.filter(n => this._isPlaceholderBrowserTab(n));
          return {
            placeholderTabIds: e,
            realTabIds: t.filter(n => !e.includes(n))
          };
        }
        _getPreferredBrowserTabId(t, e) {
          const n = this._host.findLastActiveTabIdForKind({
            kind: Ot.Browser,
            agentId: t
          });
          if (!(n !== void 0 && e.includes(n))) return n;
        }
        activatePlanApp(t) {
          const e = this._getPreferredExistingArtifactTabId(Ot.Plan, t);
          if (e && this._hasTab(e)) {
            this._activateTab(e);
            return;
          }
          this._host.activatePlanTabAsync().catch(Sr);
        }
        _getPreferredExistingArtifactTabId(t, e) {
          return this._host.getRememberedAgentScopedTabId(t, e) ?? this._host.findLastActiveTabIdForKind({
            kind: t,
            agentId: e
          }) ?? this._host.getTabIdsForKind({
            kind: t,
            agentId: e
          })[0];
        }
        activateFileApp(t, e) {
          const n = this._getPreferredFileTabId(t, e);
          if (n) {
            this._activateTab(n);
            return;
          }
          const i = this._findEmptyFilesAppTabId(t);
          if (i) {
            this._activateTab(i);
            return;
          }
          this._host.createEmptyFilesAppTab({
            ownerAgentId: t
          });
        }
        _getPreferredFileTabId(t, e) {
          const n = this._host.getRememberedAgentScopedTabId(Ot.File, t);
          return n && this._isOpenFileTab(n, e) ? n : this._findLastOpenFileTabId(t, e);
        }
        _findLastOpenFileTabId(t, e) {
          let n,
            i = -1;
          for (const r of this._host.getTabIdsForKind({
            kind: Ot.File,
            agentId: t
          })) {
            if (!this._isOpenFileTab(r, e)) continue;
            const o = this._getTab(r)?.lastActiveTime ?? 0;
            o > i && (i = o, n = r);
          }
          return n;
        }
        _findEmptyFilesAppTabId(t) {
          for (const e of this._host.getTabIdsForKind({
            kind: Ot.File,
            agentId: t
          })) if (this._isEmptyFilesAppTab(e)) return e;
        }
        _isOpenFileTab(t, e) {
          const n = this._getTab(t);
          return !(n?.kind !== Ot.File || !n.props.filePath || e?.skipAgentStoreFiles && xXT(n.props.filePath));
        }
        _isEmptyFilesAppTab(t) {
          const e = this._getTab(t);
          return e?.kind === Ot.File && !e.props.filePath;
        }
      };
    }
  }),
  KX_,
  PXT = L({
    "glass-editor-panel-history-adapter.js"() {
      "use strict";

      E(), qn(), Ns(), Ve(), TFn(), KX_ = class extends at {
        constructor(t, e, n) {
          super(), this._host = t, this._layoutService = e, this._history = n, this._reportsHeld = 0, this._evictingTemporaryTabDepth = 0, this._revealCheck = this._register(new ei()), this._navigationListenerDepth = 0, this._register(this._layoutService.onDidChangeEditorPanelByUserNavigation(() => this._report("deliberate"))), this._register(this._history.onDidNavigateToStep(() => {
            const i = this._host.activeWorkspaceAgentId();
            if (i !== void 0) {
              this._navigationListenerDepth++;
              try {
                this.tryRestore(i);
              } finally {
                this._navigationListenerDepth--;
              }
            }
          }));
        }
        beginTabRestore() {
          this._reportsHeld++;
        }
        endTabRestore() {
          queueMicrotask(() => {
            this._reportsHeld--, this._store.isDisposed || this._report("fill");
          });
        }
        evictTemporaryTab(t) {
          this._evictingTemporaryTabDepth++;
          try {
            t();
          } finally {
            this._evictingTemporaryTabDepth--;
          }
        }
        onTabFileShown(t) {
          this._report(t && !this._host.isProgrammaticTabChange() ? "deliberate" : "silent");
        }
        onActiveTabChanged(t, e = !1) {
          t === null || this._evictingTemporaryTabDepth > 0 || this._host.isClosingTabs() || (t !== this._landingTabId && !e && (this._landingTabId = void 0), this._report(e || this._host.isProgrammaticTabChange() ? "silent" : "deliberate"));
        }
        onPaneFocused() {
          this._host.isClosingTabs() || this._report(this._host.isProgrammaticTabChange() ? "silent" : "deliberate");
        }
        onTabsReorganized() {
          this._report("silent");
        }
        onTabTransferred(t) {
          if (this._host.isReorganizingTabs()) return;
          t === this._landingTabId && (this._landingTabId = void 0);
          const e = this._host.isProgrammaticTabChange() ? "silent" : "deliberate";
          this._reportsHeld++, queueMicrotask(() => {
            this._reportsHeld--, this._store.isDisposed || this._report(e, e === "deliberate" ? t : this._host.activeTabId());
          });
        }
        onPanelVisibilityChanged(t) {
          t ? this._scheduleRevealCheck() : this._landingTabId = void 0;
        }
        onTabClosed(t) {
          if (this._evictingTemporaryTabDepth > 0) return;
          t === this._landingTabId && (this._landingTabId = void 0);
          const e = this._host.activeWorkspaceAgentId(),
            n = e === void 0 ? void 0 : this._history.currentStep;
          if (n?.kind === "agent" && n.agentId === e && n.panel?.open === !0 && n.panel.activeTabId === t && e !== void 0) {
            this._history.keepClosedTabAndShowSuccessor({
              agentId: e,
              panel: this._shownPanelFor(e, this._host.activeTabId())
            });
            return;
          }
          this._report("silent");
        }
        dropClosedTab(t) {
          this._history.releaseUnrecordedTab(t, e => this._host.agentBelongsToThisWorkspace(e));
        }
        tryRestore(t) {
          const e = this._stepWithPanel(t)?.panel;
          return e !== void 0 && this._apply(t, e);
        }
        tryRestoreClosedPanel(t) {
          const e = this._stepWithPanel(t)?.panel;
          e?.open === !1 && this._apply(t, e);
        }
        isLandingTab(t) {
          return this._landingTabId === t;
        }
        _shownPanelFor(t, e) {
          return SZv(this._layoutService.isEditorPanelIntendedVisibleForAgent(t), {
            activeTabId: e,
            previewFile: e === void 0 ? void 0 : this._host.previewFileOf(e)
          });
        }
        _report(t, e = this._host.activeTabId()) {
          if (this._reportsHeld > 0 || this._host.isReorganizingTabs() || this._host.isTransferringTabs() || t === "deliberate" && this._history.isAgentSwitchInFlight()) return;
          const n = this._host.activeWorkspaceAgentId();
          if (n === void 0) return;
          const i = this._shownPanelFor(n, e);
          if (!(t === "fill" && this._stepWithPanel(n) !== void 0)) if (t === "deliberate") {
            if (this._host.isClosingTabs()) return;
            this._history.pushPanelStep({
              agentId: n,
              panel: i
            });
          } else this._history.notePanel({
            agentId: n,
            panel: i
          });
        }
        _scheduleRevealCheck() {
          this._revealCheck.value = sT(Ut, () => {
            const t = this._host.activeWorkspaceAgentId();
            t !== void 0 && this._stepWithPanel(t)?.panel?.open === !1 && this._report("deliberate");
          });
        }
        _apply(t, e) {
          const n = e.open ? e.activeTabId : void 0;
          let i,
            r = !1;
          this._reportsHeld++;
          try {
            if (e.open && n !== void 0) {
              const s = this._host.activateTabForLanding({
                agentId: t,
                tabId: n,
                previewFile: e.previewFile
              });
              s === "unrestorable" ? r = !0 : s !== void 0 && (i = s, this._landingTabId = i);
            }
            r || this._layoutService.setEditorPanelVisibilityForHistoryLanding(t, e.open);
          } finally {
            this._reportsHeld--;
          }
          return r ? (this._navigationListenerDepth > 0 ? this._history.skipUnrestorableStep() : this._history.notePanel({
            agentId: t,
            panel: SZv(!0)
          }), !1) : (n !== void 0 && i !== void 0 && i !== n && (this._history.notePanel({
            agentId: t,
            panel: this._shownPanelFor(t, i)
          }), this._host.hasTab(n) || this._history.retargetTab(n, i, s => this._host.agentBelongsToThisWorkspace(s))), i !== void 0);
        }
        _stepWithPanel(t) {
          const e = this._history.currentStep;
          return e?.kind === "agent" && e.agentId === t && e.panel !== void 0 ? e : void 0;
        }
      };
    }
  });
function MXT(t) {
  return XX_.includes(t);
}
function aWs(t, e) {
  return !MXT(t) || e === "all" ? !0 : e === "none" ? !1 : e.some(n => n === t);
}
function PDt(t) {
  return uNc.includes(t);
}
function YX_(t) {
  const e = cNc.find(n => n.tabId === t);
  if (e === void 0) throw new Error(`Unknown flat seeded app tab: ${t}`);
  return e;
}
var cNc,
  uNc,
  XX_,
  QX_,
  DXT = L({
    "glass-flat-seeded-tabs.js"() {
      "use strict";

      E(), l_(), xen(), rx(), cNc = [{
        tabId: WMe,
        availability: "environmentSetup",
        push: t => t.manager.push({
          groupId: t.groupId,
          closable: !0,
          activate: t.activate,
          targetIndex: t.targetIndex,
          tabId: WMe,
          kind: Ot.EnvironmentSetup,
          props: {},
          label: "Environment"
        })
      }, {
        tabId: $O,
        availability: "changes",
        push: t => t.manager.push({
          groupId: t.groupId,
          closable: !0,
          activate: t.activate,
          targetIndex: t.targetIndex,
          tabId: $O,
          kind: Ot.Diff,
          props: {},
          label: "Changes"
        })
      }, {
        tabId: HVe,
        availability: "desktop",
        push: t => t.manager.push({
          groupId: t.groupId,
          closable: !0,
          activate: t.activate,
          targetIndex: t.targetIndex,
          tabId: HVe,
          kind: Ot.Vnc,
          props: {},
          label: "Desktop"
        })
      }, {
        tabId: WVe,
        availability: "browser",
        push: t => {
          t.manager.push({
            groupId: t.groupId,
            closable: !0,
            activate: t.activate,
            targetIndex: t.targetIndex,
            tabId: WVe,
            kind: Ot.Browser,
            props: {
              browserId: t.getSeededBrowserId()
            },
            label: MDn
          });
        }
      }, {
        tabId: pee.tabId,
        availability: "context",
        push: t => t.manager.push({
          groupId: t.groupId,
          closable: pee.closable,
          activate: t.activate,
          targetIndex: t.targetIndex,
          tabId: pee.tabId,
          kind: pee.tabKind,
          props: {},
          label: pee.label
        })
      }, {
        tabId: pEe.tabId,
        availability: "mainBotTasks",
        push: t => t.manager.push({
          groupId: t.groupId,
          closable: pEe.closable,
          activate: t.activate,
          targetIndex: t.targetIndex,
          tabId: pEe.tabId,
          kind: pEe.tabKind,
          props: {},
          label: pEe.label
        })
      }], uNc = cNc.map(t => t.tabId), XX_ = [$O, HVe, WVe], QX_ = class {
        constructor(t) {
          this._deps = t, this._dismissedSeededTabIds = new Set(), this._suppressDismissalDepth = 0, this._availabilityClosedRowIndices = new Map();
        }
        getDismissedTabIds() {
          return Array.from(this._dismissedSeededTabIds);
        }
        isDismissed(t) {
          return this._dismissedSeededTabIds.has(t) && !this._deps.isAppTabPinned(t);
        }
        setDismissedTabIds(t) {
          this._dismissedSeededTabIds.clear();
          for (const e of t) PDt(e) && this._dismissedSeededTabIds.add(e);
        }
        recordUserClose(t, e) {
          PDt(t) && this._recordUserDismissal(t, e);
        }
        _recordUserDismissal(t, e) {
          this._dismissedSeededTabIds.has(t) || (this._dismissedSeededTabIds.add(t), this._deps.onDidChangeDismissedSeededTabIds()), this._deps.onDidUserCloseAppTab(t, e);
        }
        setupDismissalTracking() {
          return this._deps.manager.subscribe("tabClosed", t => {
            PDt(t.tabId) && (this._suppressDismissalDepth > 0 || this._deps.isProgrammaticCloseInProgress() || t.isTransfer || this._recordUserDismissal(t.tabId, t));
          });
        }
        reconcileAppTabs() {
          const t = this._deps.getAppTabAvailability();
          if (!t) return;
          const e = this._deps.manager.getGroup(this._deps.groupId);
          if (!e) return;
          const n = [],
            i = [],
            r = t.panelReplacementAutoSeedPolicy ?? "all";
          for (const s of uNc) {
            const o = this._isAppTabAvailable(t, s),
              a = this._seededRowExists(s),
              l = o && !this.isDismissed(s),
              c = aWs(s, r);
            l && !a && c ? n.push(s) : !o && a && i.push(s);
          }
          for (const s of i) {
            const o = e.tabs.findIndex(a => a.id === s);
            o >= 0 && this._availabilityClosedRowIndices.set(s, o);
          }
          for (const s of i) this._closeWithoutDismissal(s);
          for (const s of n) this._pushAppTab(e, s, !1);
        }
        tryActivateAppTab(t, e = {}) {
          if (e.reviveDismissed === !1 && this.isDismissed(t) || !this.isAppTabActivatable(t)) return !1;
          const n = this._deps.getNewTabGroupId(),
            i = this._deps.manager.getGroup(n) ?? this._deps.manager.getGroup(this._deps.groupId);
          return i ? (this._dismissedSeededTabIds.delete(t) && this._deps.onDidChangeDismissedSeededTabIds(), this._seededRowExists(t) ? (this._deps.manager.setActive({
            groupId: this._deps.groupId,
            tabId: t,
            force: !0
          }), !0) : (this._pushAppTab(i, t, !0), !0)) : !1;
        }
        isAppTabActivatable(t) {
          const e = this._deps.getAppTabAvailability();
          return e ? this._isAppTabAvailable(e, t) : this._deps.isAppTabActivatableFallback(t);
        }
        _seededRowExists(t) {
          return this._deps.manager.hasTab({
            groupId: this._deps.groupId,
            tabId: t
          });
        }
        _closeWithoutDismissal(t) {
          this._suppressDismissalDepth++;
          try {
            this._deps.manager.close({
              groupId: this._deps.groupId,
              tabId: t,
              force: !0
            });
          } finally {
            this._suppressDismissalDepth--;
          }
        }
        _isAppTabAvailable(t, e) {
          return t[YX_(e).availability] === !0;
        }
        _pushAppTab(t, e, n) {
          const i = this._availabilityClosedRowIndices.get(e);
          this._availabilityClosedRowIndices.delete(e);
          const r = i !== void 0 ? Math.min(i, t.tabs.length) : n ? void 0 : Fx0(t.tabs, e);
          YX_(e).push({
            manager: this._deps.manager,
            groupId: t.id,
            activate: n,
            targetIndex: r,
            getSeededBrowserId: () => this._deps.getSeededBrowserId()
          });
        }
      };
    }
  });
function NXT(t) {
  return {
    navSessionId: xi(),
    sessionStartedAtMs: t,
    seenSurfaces: new Set()
  };
}
function LXT(t) {
  return t.lastSurface === void 0 ? t : {
    navSessionId: t.navSessionId,
    sessionStartedAtMs: t.sessionStartedAtMs,
    seenSurfaces: t.seenSurfaces
  };
}
function OXT(t, e, n, i) {
  if (t.lastTabId === n) return {
    nextState: t,
    skipped: !0
  };
  const r = !t.seenSurfaces.has(e),
    s = new Set(t.seenSurfaces);
  s.add(e);
  const o = {
      navSessionId: t.navSessionId,
      sessionStartedAtMs: t.sessionStartedAtMs,
      lastTabId: n,
      lastSurface: e,
      lastSurfaceAtMs: i,
      seenSurfaces: s
    },
    a = t.lastSurface !== void 0 && t.lastSurfaceAtMs !== void 0 ? {
      previousSurface: t.lastSurface,
      msSincePreviousSurface: i - t.lastSurfaceAtMs
    } : {};
  return {
    nextState: o,
    eventPayloadFields: {
      surface: e,
      ...a,
      navSessionId: t.navSessionId,
      msSinceSessionStart: i - t.sessionStartedAtMs,
      isFirstOfSurfaceInSession: r
    }
  };
}
function FXT(t, e, n, i) {
  const r = t.seenSurfaces.has(e) ? t.seenSurfaces : new Set([...t.seenSurfaces, e]);
  return {
    nextState: {
      navSessionId: t.navSessionId,
      sessionStartedAtMs: t.sessionStartedAtMs,
      lastTabId: n,
      lastSurface: e,
      lastSurfaceAtMs: i,
      seenSurfaces: r
    },
    eventPayloadFields: {
      surface: e,
      navSessionId: t.navSessionId,
      msSinceSessionStart: i - t.sessionStartedAtMs,
      isFirstOfSurfaceInSession: !t.seenSurfaces.has(e)
    }
  };
}
function dNc(t, e) {
  lWs.has(t) || lWs.set(t, e);
}
function ZX_(t, e) {
  const n = YWi.get(t);
  if (n !== void 0) return n;
  const i = NXT(lWs.get(t) ?? e);
  return YWi.set(t, i), i;
}
function BXT(t) {
  return YWi.get(t);
}
function JX_(t, e) {
  YWi.set(t, e);
}
function UXT() {
  return tQ_;
}
function eQ_(t) {
  tQ_ = t;
}
var YWi,
  lWs,
  tQ_,
  nQ_ = L({
    "glass-nav-session.js"() {
      "use strict";

      E(), ta(), YWi = new Map(), lWs = new Map();
    }
  });
function jXT(t) {
  switch (t) {
    case null:
      return;
    case Ot.File:
    case Ot.AgentFiles:
      return "files";
    case Ot.Diff:
    case Ot.AgentChanges:
      return "changes";
    case Ot.Terminal:
      return "terminals";
    case Ot.Browser:
      return "browsers";
    case Ot.Canvas:
      return "canvases";
    case Ot.Plan:
      return "plan";
    case Ot.Pr:
      return "prs";
    case Ot.Context:
      return "projects";
    case Ot.SideChat:
      return "sideChats";
    case Ot.Vnc:
    case Ot.AgentVnc:
      return "desktop";
    case Ot.Output:
      return "output";
    default:
      return "other";
  }
}
var $XT = L({
    "glass-nav-surface.js"() {
      "use strict";

      E(), l_();
    }
  }),
  iQ_,
  HXT = L({
    "glass-nav-surface-tracker.js"() {
      "use strict";

      E(), nQ_(), $XT(), iQ_ = class {
        constructor(t) {
          this._host = t, this._pendingPanelShown = !1, this._suppressActivation = !1;
          const e = this._host.getActiveAgentId();
          e !== void 0 && dNc(e, this._host.nowMs()), this._host.activeAgentBelongsToThisWorkspace() && this.anchorActiveAgentSession();
        }
        anchorActiveAgentSession() {
          const t = this._host.getActiveAgentId();
          t !== void 0 && (dNc(t, this._host.nowMs()), ZX_(t, this._host.nowMs()));
        }
        beginSuppressedActivation() {
          this._suppressActivation = !0;
        }
        endSuppressedActivation() {
          this._suppressActivation = !1, this.handleActiveTabMaybeChanged();
        }
        handleActiveTabMaybeChanged(t = "tab-change") {
          if (t === "panel-shown" && (this._pendingPanelShown = !0), this._suppressActivation) return;
          if (this._host.isRestoring()) {
            this._pendingPanelShown = !0;
            return;
          }
          if (!this._host.isEditorPanelVisible() || !this._host.activeAgentBelongsToThisWorkspace()) return;
          const e = this._host.getActiveAgentId();
          if (e === void 0) return;
          const n = UXT(),
            i = n !== void 0 && n !== e,
            r = this._host.getActiveTabId();
          if (r === null) {
            const p = BXT(e);
            p !== void 0 && JX_(e, LXT(p)), i && eQ_(e);
            return;
          }
          const s = this._host.getActiveTabKind(r);
          if (s === void 0) return;
          const o = jXT(s);
          if (o === void 0) return;
          const a = this._host.nowMs(),
            l = ZX_(e, a),
            c = OXT(l, o, r, a),
            u = "skipped" in c && i ? FXT(l, o, r, a) : c;
          if (JX_(e, u.nextState), "skipped" in u) return;
          const d = u.eventPayloadFields,
            h = i ? "agent_switch" : this._pendingPanelShown ? "panel_shown" : "tab_change";
          this._pendingPanelShown = !1, eQ_(e), this._host.trackEvent({
            ...d,
            trigger: h,
            tabKind: s
          });
        }
      };
    }
  });
function WXT(t, e) {
  return t.length !== e.length ? !1 : t.every((n, i) => {
    const r = e[i];
    return r === void 0 || n.kind !== r.kind || n.prUrl !== r.prUrl || n.tabId !== r.tabId || n.label !== r.label || n.sourceAgentId !== r.sourceAgentId || n.ownerAgentId !== r.ownerAgentId || n.prTitle !== r.prTitle || n.prStatusIcon !== r.prStatusIcon || n.recencyAtMs !== r.recencyAtMs || n.createdAtMs !== r.createdAtMs ? !1 : n.kind === "headerSeed" || r.kind === "headerSeed" ? !0 : Stc.every(s => n.status?.[s] === r.status?.[s]) && n.branchName === r.branchName && n.repoPath === r.repoPath && n.repoUrl === r.repoUrl;
  });
}