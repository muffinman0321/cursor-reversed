var xRl,
  $Ve,
  Act = L({
    "agentWindowTabPersistence.js"() {
      "use strict";

      E(), kt(), xRl = "editor-panel-group", $Ve = Qn("glassTabPersistenceService");
    }
  }),
  Oxt,
  aog,
  ARl = L({
    "agentRepositoryServiceProxy.js"() {
      "use strict";

      E(), Xn(), qt(), Ve(), Ug(), cVe(), Oxt = class extends Error {
        constructor() {
          super("AgentRepositoryService not initialised");
        }
      }, aog = class extends at {
        constructor() {
          super(...arguments), this._emptyAgents = new aa([]), this._delegateDeferred = new df(), this._emptyAgentProjects = new aa([]), this._onDidArchiveAgent = this._register(new Ze()), this.onDidArchiveAgent = this._onDidArchiveAgent.event, this._onDidUnarchiveAgent = this._register(new Ze()), this.onDidUnarchiveAgent = this._onDidUnarchiveAgent.event, this._onDidLoadAgent = this._register(new Ze()), this.onDidLoadAgent = this._onDidLoadAgent.event, this._onDidPromoteEmptyStateDraft = this._register(new Ze()), this.onDidPromoteEmptyStateDraft = this._onDidPromoteEmptyStateDraft.event, this._onDidChangeCloudSubagentHeaderIdentity = this._register(new Ze()), this.onDidChangeCloudSubagentHeaderIdentity = this._onDidChangeCloudSubagentHeaderIdentity.event, this._onDidChangeCloudSubagentHeaderLineage = this._register(new Ze()), this.onDidChangeCloudSubagentHeaderLineage = this._onDidChangeCloudSubagentHeaderLineage.event, this._onDidAgentBecomeUnread = this._register(new Ze()), this.onDidAgentBecomeUnread = this._onDidAgentBecomeUnread.event, this._onDidChangeCloudAgentApprovals = this._register(new Ze()), this.onDidChangeCloudAgentApprovals = this._onDidChangeCloudAgentApprovals.event, this._agentProjectServiceFacadeProxy = {
            _serviceBrand: void 0,
            agentProjects: this._emptyAgentProjects,
            create: async t => (this.delegate ?? (await this._delegateDeferred.p)).agentProjectServiceFacade.create(t),
            get: t => this.delegate?.agentProjectServiceFacade.get(t),
            rename: async (t, e) => (this.delegate ?? (await this._delegateDeferred.p)).agentProjectServiceFacade.rename(t, e),
            archive: async t => (this.delegate ?? (await this._delegateDeferred.p)).agentProjectServiceFacade.archive(t)
          }, this._pendingForegroundProviders = new Set(), this._foregroundProviderRegistrations = this._register(new ua());
        }
        get agents() {
          return this.delegate?.agents ?? this._emptyAgents;
        }
        get agentProjectServiceFacade() {
          return this.delegate ? this.delegate.agentProjectServiceFacade : this._agentProjectServiceFacadeProxy;
        }
        setDelegate(t) {
          if (this._delegateDeferred.isSettled) return;
          this.delegate = t, this._delegateDeferred.complete(t), this._register(t.onDidArchiveAgent(n => this._onDidArchiveAgent.fire(n))), this._register(t.onDidUnarchiveAgent(n => this._onDidUnarchiveAgent.fire(n))), this._register(t.onDidLoadAgent(n => this._onDidLoadAgent.fire(n))), this._register(t.onDidPromoteEmptyStateDraft(n => this._onDidPromoteEmptyStateDraft.fire(n))), this._register(t.onDidChangeCloudSubagentHeaderIdentity(n => this._onDidChangeCloudSubagentHeaderIdentity.fire(n))), this._register(t.onDidChangeCloudSubagentHeaderLineage(n => this._onDidChangeCloudSubagentHeaderLineage.fire(n))), this._register(t.onDidAgentBecomeUnread(n => this._onDidAgentBecomeUnread.fire(n)));
          const e = t.onDidChangeCloudAgentApprovals;
          typeof e == "function" && this._register(e(n => this._onDidChangeCloudAgentApprovals.fire(n)));
          for (const n of this._pendingForegroundProviders) this._foregroundProviderRegistrations.set(n, t.setForegroundCloudAgentIdProvider(n));
          this._pendingForegroundProviders.clear();
        }
        setForegroundCloudAgentIdProvider(t) {
          return this.delegate !== void 0 ? this.delegate.setForegroundCloudAgentIdProvider(t) : (this._pendingForegroundProviders.add(t), {
            dispose: () => {
              if (this._foregroundProviderRegistrations.has(t)) {
                this._foregroundProviderRegistrations.deleteAndDispose(t);
                return;
              }
              this._pendingForegroundProviders.delete(t);
            }
          });
        }
        getPendingCloudAgentApprovals(t) {
          return this.delegate?.getPendingCloudAgentApprovals(t) ?? iPi;
        }
        async fetchCloudAgentApproval(t) {
          return (await this._delegateDeferred.p).fetchCloudAgentApproval(t);
        }
        async resolveCloudAgentApproval(t) {
          return (await this._delegateDeferred.p).resolveCloudAgentApproval(t);
        }
        async withDelegate(t) {
          const e = this.delegate ?? (await this._delegateDeferred.p);
          return t(e);
        }
        get whenLocalAgentScanComplete() {
          return this.delegate?.whenLocalAgentScanComplete ?? this.withDelegate(t => t.whenLocalAgentScanComplete);
        }
        get whenLocalAgentScanResult() {
          return this.delegate?.whenLocalAgentScanResult ?? this.withDelegate(t => t.whenLocalAgentScanResult);
        }
        get whenCloudAgentListInitialFetchComplete() {
          return this.delegate?.whenCloudAgentListInitialFetchComplete ?? this.withDelegate(t => t.whenCloudAgentListInitialFetchComplete);
        }
        async createAgent(t, e, n) {
          return this.withDelegate(i => i.createAgent(t, e, n));
        }
        async loadAgent(t, e) {
          return this.withDelegate(n => n.loadAgent(t, e));
        }
        async archiveAgent(t, e) {
          return this.withDelegate(n => n.archiveAgent(t, e));
        }
        async unarchiveAgent(t) {
          return this.withDelegate(e => e.unarchiveAgent(t));
        }
        async unarchiveAgents(t) {
          return this.withDelegate(e => e.unarchiveAgents(t));
        }
        async hardDeleteAgents(t) {
          return this.withDelegate(e => e.hardDeleteAgents(t));
        }
        async syncLocalAgentsFromComposerHeaders() {
          return this.withDelegate(t => t.syncLocalAgentsFromComposerHeaders());
        }
        async moveWorkspaceAgents(t) {
          return this.withDelegate(e => e.moveWorkspaceAgents(t));
        }
        async markAgentRead(t) {
          return this.withDelegate(e => e.markAgentRead(t));
        }
        async markAllAgentsRead() {
          return this.withDelegate(t => t.markAllAgentsRead());
        }
        async markAgentUnread(t) {
          return this.withDelegate(e => e.markAgentUnread(t));
        }
        advanceAgentReadCursor(t, e) {
          this.delegate?.advanceAgentReadCursor(t, e);
        }
        getAgentHeader(t) {
          return this.delegate?.getAgentHeader(t);
        }
        applyPublishedCloudRepoUrl(t) {
          this.delegate?.applyPublishedCloudRepoUrl(t);
        }
        async ensureLoadableCloudSubagent(t) {
          return this.withDelegate(e => e.ensureLoadableCloudSubagent(t));
        }
        subscribeToCloudSubagentHeader(t, e) {
          let n = !1,
            i;
          return (this.delegate ? Promise.resolve(this.delegate) : this._delegateDeferred.p).then(r => {
            n || (i = r.subscribeToCloudSubagentHeader(t, e));
          }).catch(() => {}), {
            dispose: () => {
              n = !0, i?.dispose(), i = void 0;
            }
          };
        }
        getCloudSubagentHeaderIdentityRevision(t) {
          return this.delegate?.getCloudSubagentHeaderIdentityRevision(t) ?? 0;
        }
        getManagerPrs(t) {
          return this.delegate?.getManagerPrs(t) ?? {
            kind: "failed"
          };
        }
        subscribeToManagerPrs(t, e) {
          let n = !1,
            i;
          return (this.delegate ? Promise.resolve(this.delegate) : this._delegateDeferred.p).then(r => {
            n || (i = r.subscribeToManagerPrs(t, e), e());
          }).catch(() => {}), {
            dispose: () => {
              n = !0, i?.dispose(), i = void 0;
            }
          };
        }
        async abortCloudAgent(t) {
          return this.withDelegate(e => e.abortCloudAgent(t));
        }
        getAgent(t, e) {
          return this.delegate?.getAgent(t, e);
        }
        isAgentLoaded(t) {
          return this.delegate?.isAgentLoaded(t) === !0;
        }
        getMaterializedWorkspaceId(t) {
          return this.delegate?.getMaterializedWorkspaceId(t);
        }
        createAgentPrewarmHandle(t) {
          return this.delegate ? this.delegate.createAgentPrewarmHandle(t) : {
            agentId: t,
            dispose() {}
          };
        }
        createEnvironmentPrewarmHandle(t) {
          return this.delegate ? this.delegate.createEnvironmentPrewarmHandle(t) : {
            dispose() {}
          };
        }
        getEmptyStateDraft() {
          if (!this.delegate) throw new Oxt();
          return this.delegate.getEmptyStateDraft();
        }
        resetEmptyStateDraft() {
          if (!this.delegate) throw new Oxt();
          this.delegate.resetEmptyStateDraft();
        }
        createDraftFromEmptyState(t) {
          if (!this.delegate) throw new Oxt();
          return this.delegate.createDraftFromEmptyState(t);
        }
        async getOrCreateTileDraft(t, e) {
          return this.withDelegate(n => n.getOrCreateTileDraft(t, e));
        }
        createSidebarDraft(t, e) {
          return this.withDelegate(n => n.createSidebarDraft(t, e));
        }
        promoteCloudProjectWorkerDraft(t, e, n) {
          return this.withDelegate(i => i.promoteCloudProjectWorkerDraft(t, e, n));
        }
        discardDraftIfEmpty(t) {
          return this.withDelegate(e => e.discardDraftIfEmpty(t));
        }
        markDraftSeenInSidebar(t) {
          if (!this.delegate) throw new Oxt();
          this.delegate.markDraftSeenInSidebar(t);
        }
        updateDraftHeader(t, e, n) {
          if (!this.delegate) throw new Oxt();
          this.delegate.updateDraftHeader(t, e, n);
        }
        async loadAgentEnvironment(t) {
          return this.withDelegate(e => e.loadAgentEnvironment(t));
        }
        async duplicateAgent(t, e) {
          return this.withDelegate(n => n.duplicateAgent(t, e));
        }
        async createSideChat(t, e) {
          return this.withDelegate(n => n.createSideChat(t, e));
        }
        async createProjectSubagent(t) {
          return this.withDelegate(e => e.createProjectSubagent(t));
        }
        async reparentAgentIntoProject(t, e, n, i) {
          return this.withDelegate(r => r.reparentAgentIntoProject(t, e, n, i));
        }
        async discardSubagentIfEmpty(t) {
          return this.withDelegate(e => e.discardSubagentIfEmpty(t));
        }
        async exportAgent(t) {
          return this.withDelegate(e => e.exportAgent(t));
        }
        async writeAgentExport(...t) {
          return this.withDelegate(e => e.writeAgentExport(...t));
        }
        async importAgent(t, e) {
          return this.withDelegate(n => n.importAgent(t, e));
        }
        async beginMigration(t, e) {
          return this.withDelegate(n => n.beginMigration(t, e));
        }
        async createAgentFromMigration(t, e, n) {
          return this.withDelegate(i => i.createAgentFromMigration(t, e, n));
        }
      };
    }
  });
function log(t) {
  return bog.has(t);
}
function i3i(t, e) {
  if (log(t)) {
    if (!e) throw new Error(`Per-workspace key "${t}" requires a workspaceId`);
    return `${t}/${e}`;
  }
  return t;
}
function cog(t) {
  return `glass/cursor.editorPanelVisibility.agent/${t}`;
}
function RRl(t) {
  return `cursor/glass.editorPanelFullscreen/${t}`;
}
function yx0(t) {
  return `cursor/glass.rightPane/${t}`;
}
function uog(t) {
  return `cursor/glass.tabs.v2/${t}`;
}
function dog(t) {
  return `${uog(t)}/state.json`;
}
function Sx0(t, e) {
  return `${uog(t)}/${e}`;
}
function hog(t, e) {
  return `${Sx0(t, e)}/state.json`;
}
function Fxt(t, e) {
  const n = e?.trim() ?? "";
  if (n.length !== 0) return `${t}/${encodeURIComponent(n)}`;
}
function kx0(t) {
  return Fxt("cursor/glass.ciInvestigationFindings", t);
}
function pog(t) {
  return Fxt("cursor/glass.prChecksCache", t);
}
function wx0(t) {
  return Fxt("cursor/glass.prFileViewState", t);
}
function Cx0(t) {
  return Fxt("cursor/glass.subagentTray.dismissedCompletedChildAgentIds.v1", t);
}
function Tx0(t) {
  return Fxt("cursor/glass.branchUnassociatedWarningIgnored.v1", t);
}
function Ex0(t) {
  return Fxt("cursor/glass.connectVercelPillUsed.v1", t);
}
function Ix0(t) {
  return Fxt("cursor/glass.connectVercelPublishRequested.v1", t);
}
function xx0(t) {
  return Fxt("cursor/glass.connectVercelPublishDismissed.v1", t);
}
function Ax0({
  agentId: t,
  latchKey: e
}) {
  const n = t?.trim() ?? "",
    i = e.trim();
  if (!(n.length === 0 || i.length === 0)) return `cursor/glass.newRepoFlowLatch.v1/${encodeURIComponent(i)}/${encodeURIComponent(n)}`;
}
var Uh,
  mog,
  fog,
  gog,
  vog,
  _og,
  bog,
  F_ = L({
    "storage-keys.js"() {
      "use strict";

      E(), Uh = (t => (t.TAB_PERSISTENCE = "cursor/glass.tabs.v2", t.EDITOR_PANEL_VISIBLE = "cursor/glass.rightPane", t.EDITOR_PANEL_VISIBILITY_GLOBAL = "glass/cursor.editorPanelVisibility.global", t.EDITOR_PANEL_VISIBILITY_AGENT = "glass/cursor.editorPanelVisibility.agent", t.SIDEBAR_VISIBLE = "cursor/glass.sidebarVisible", t.COLLAPSED_APPS_RAIL_MINIMIZED = "cursor/glass.collapsedAppsRailMinimized", t.SIDEBAR_SETTINGS = "cursor/glassSidebarSettings", t.PROJECT_AGENT_DISCLOSURE_STATE = "cursor/glass.projectAgentDisclosureState.v1", t.PROJECT_SUBAGENT_OPEN_STATE = "cursor/glass.projectSubagentOpenState.v1", t.DESIGN_ANNOTATION_QUEUES = "cursor/glass.designAnnotationQueues.v1", t.DESIGN_ANNOTATION_BROWSER_PAGES = "cursor/glass.designAnnotationBrowserPages.v1", t.AGENT_SUBAGENT_OPEN_STATE = "cursor/glass.agentSubagentOpenState.v1", t.PROJECT_NOTES_VIEW_MODE = "cursor/glass.projectNotesViewMode.v1", t.PROJECT_NOTES_COLLAPSED_SECTIONS = "cursor/glass.projectNotesCollapsedSections.v1", t.ADDITIONAL_PROJECTS = "cursor/glass.additionalProjects", t.REMOVED_PROJECTS = "cursor/glass.removedProjects", t.REMOVED_RECENT_PROJECTS = "cursor/glass.removedRecentProjects", t.PINNED_AGENTS = "cursor/pinnedComposers", t.SELECTED_AGENT = "cursor/glass.selectedAgent", t.FILE_TAB_VIEW_STATE = "cursor/glass.fileTab.viewState", t.FILE_TAB_MARKDOWN_PREVIEW_VIEW_STATE = "cursor/glass.fileTab.markdownPreviewViewState", t.DIFF_PANEL_FILTER_SCOPE = "cursor/glass.diffPanelFilterScope", t.DIFF_PANEL_FILTER_SCOPE_CLOUD = "cursor/glass.diffPanelFilterScope.cloud", t.EDITOR_PREFERENCES = "cursor/glass.editorPreferences", t.EDITOR_PANEL_PANE_SIDEBAR = "cursor/glass.editorPanelPaneSidebar.v1", t.SVG_VIEW_MODE = "cursor/glass.svgViewMode", t.TEX_VIEW_MODE = "cursor/glass.texViewMode", t.PALETTE_RECENTS = "cursor/glass.paletteRecents", t.DIFF_TAB_DEFAULT_ACTION = "cursor/glass.diffTabDefaultAction", t.DIFF_TAB_CREATE_PR_PREFERENCE = "cursor/glass.diffTabCreatePrPreference", t.DIFF_TAB_MERGE_METHOD = "cursor/glass.diffTabMergeMethod", t.DIFF_TAB_ORIGIN_MERGE_METHOD = "cursor/glass.diffTabOriginMergeMethod", t.FIRST_LAUNCH_SPLASH_SHOWN = "cursor/glass.firstLaunchSplashShown", t.GITHUB_CONNECT_DIFF_PANEL_NUDGE_LAST_PROMPT_AT_MS = "cursor/glass.githubConnectDiffPanelNudgeLastPromptAtMs", t.TILESETS = "cursor/glass.tilesets", t.SHOW_TILE_DRAFTS = "cursor/glass.showTileDrafts", t.CI_INVESTIGATION_FINDINGS = "cursor/glass.ciInvestigationFindings", t.PR_CHECKS_CACHE = "cursor/glass.prChecksCache", t.PR_FILE_VIEW_STATE = "cursor/glass.prFileViewState", t.PR_FILE_TREE_FILTERS = "cursor/glass.prFileTreeFilters", t.PINNED_ITEMS = "cursor/glass.pinnedItems.v1", t.EMPTY_STATE_SEEN_TIP_IDS = "cursor/glass.emptyStateSeenTipIds.v1", t.RECOMMENDED_ACTIONS_CACHE = "cursor/glass.recommendedActionsCache.v1", t.DEFAULT_WEB_USERS_CLOUD_IN_GLASS_CONSUMED = "cursor/glass.defaultWebUsersCloudInGlass.applied.v1", t.SUBAGENT_TRAY_DISMISSED_COMPLETED_CHILD_AGENT_IDS = "cursor/glass.subagentTray.dismissedCompletedChildAgentIds.v1", t.EDITOR_PANEL_FULLSCREEN = "cursor/glass.editorPanelFullscreen", t.EDITOR_PANEL_FULLSCREEN_PROMPT_HIDDEN = "cursor/glass.editorPanelFullscreenPromptHidden", t.PROJECT_SELECTOR_RECENT_PRIVATE_WORKERS = "cursor/glass.projectSelector.recentPrivateWorkers", t.PROJECT_SELECTOR_RECENT_CLOUD_TARGETS = "cursor/glass.projectSelector.recentCloudTargets", t.PROJECT_SELECTOR_PRIVATE_WORKER_LIST = "cursor/glass.projectSelector.privateWorkerList", t.FTUX_WIZARD_IMPRESSION_SEEN = "cursor/glass.ftuxWizard.impressionSeen", t.FTUX_WIZARD_FORCE_NEXT_LAUNCH = "cursor/glass.ftuxWizard.forceNextLaunch", t.LOCAL_AGENT_INTERRUPTION_LAST_SHOWN_AT_MS = "cursor/glass.localAgentInterruption.lastShownAtMs", t.PARALLEL_AGENTS_CLOUD_NUDGE_CADENCE_V1 = "cursor/glass.parallelAgentsCloudNudge.cadence.v1", t.RUNNING_SESSION_CLOUD_SETUP_CTA_LAST_ACTION_AT_MS = "cursor/glass.runningSessionCloudSetupCta.lastActionAtMs", t.RUNNING_SESSION_CLOUD_SETUP_MULTI_REPO_OWNER_USER_ID = "cursor/glass.runningSessionCloudSetupCta.multiRepoOwnerUserId", t.STEER_FROM_PHONE_PILL_CADENCE = "cursor/glass.steerFromPhonePill.cadence.v1", t.STEER_QUEUE_NUX_CADENCE = "cursor/glass.steerQueueNux.cadence.v1", t.STEER_FROM_PHONE_PILL_PERMANENTLY_SUPPRESSED = "cursor/glass.steerFromPhonePill.permanentlySuppressed.v1", t.ENV_SETUP_PROMO_SIDEBAR_DISMISSED_AT_MS = "cursor/glass.envSetupPromo.sidebarDismissedAtMs", t.OUTAGE_STATUS_CARD_STATE = "cursor/glass.outageStatusCard.v1", t.BRANCH_UNASSOCIATED_WARNING_IGNORED = "cursor/glass.branchUnassociatedWarningIgnored.v1", t.CONNECT_VERCEL_PILL_USED = "cursor/glass.connectVercelPillUsed.v1", t.CONNECT_VERCEL_PUBLISH_REQUESTED = "cursor/glass.connectVercelPublishRequested.v1", t.CONNECT_VERCEL_PUBLISH_DISMISSED = "cursor/glass.connectVercelPublishDismissed.v1", t.NEW_REPO_FLOW_LATCH = "cursor/glass.newRepoFlowLatch.v1", t.CREATE_PROJECT_DRAFT = "cursor/glass.createProjectDraft.v1", t))(Uh || {}), mog = "automations.recentRepos", fog = "recentRepositories", gog = [fog, "recentLogicalEnvironments"], vog = [mog, ...gog], _og = ["cursor/glass.fileTab.viewState", "cursor/glass.fileTab.markdownPreviewViewState", "cursor/glass.diffPanelFilterScope"], bog = new Set(_og);
    }
  });
function Rx0(t, e) {
  return t === "default" ? !0 : xog[t].some(n => e.has(n));
}
function yog(t) {
  return t === "vim" ? void 0 : "line";
}
function Sog(t) {
  return t ? "mouseover" : "never";
}
function kog(t) {
  return t ? void 0 : 10;
}
function wog(t) {
  return t ? void 0 : 0;
}
function Px0(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function pye(t) {
  const e = ADn.safeParse(t);
  if (e.success) return e.data;
  if (!Px0(t)) return;
  const n = {};
  for (const r of Object.keys(ADn.shape)) {
    if (!Object.prototype.hasOwnProperty.call(t, r)) continue;
    const s = ADn.shape[r].safeParse(t[r]);
    s.success && (n[r] = s.data);
  }
  const i = ADn.safeParse(n);
  return i.success ? i.data : void 0;
}
function Cog(t) {
  return t.fileTreeSidebarExpandedExplicitlySet;
}
function Tog(t) {
  return Cog(t) && t.fileTreeSidebarExpanded;
}
function xDn(t, e) {
  return {
    ...t,
    fileTreeSidebarExpanded: e,
    fileTreeSidebarExpandedExplicitlySet: !0
  };
}
function Mx0(t) {
  if (!(Cog(t) && !t.fileTreeSidebarExpanded)) return xDn(t, !1);
}
function Eog(t, e) {
  return t ?? e;
}
var Iog,
  xog,
  Aog,
  Rog,
  ADn,
  jle,
  Pog,
  fme = L({
    "glass-editor-service.types.js"() {
      "use strict";

      E(), Ng(), Iog = ["default", "vim", "emacs"], xog = Object.freeze({
        vim: Object.freeze(["vscodevim.vim", "asvetliakov.vscode-neovim"]),
        emacs: Object.freeze(["tuttieee.emacs-mcx"])
      }), Aog = ["unified", "split"], Rog = ["lastTurn", "uncommitted", "unstaged", "staged", "branch"], ADn = Ge.object({
        lineNumbersVisible: Ge.boolean().default(!0),
        wordWrapEnabled: Ge.boolean().default(!1),
        autoSaveEnabled: Ge.boolean().optional(),
        keybindings: Ge.enum(Iog).default("default"),
        cursorTabEnabled: Ge.boolean().default(!0),
        fileTreeSidebarExpanded: Ge.boolean().default(!0),
        fileTreeSidebarExpandedExplicitlySet: Ge.boolean().default(!1),
        fileTreeSidebarWidth: Ge.number().min(180).max(460).default(220),
        diffTreeSidebarExpanded: Ge.boolean().default(!1),
        prTreeSidebarExpanded: Ge.boolean().default(!1),
        diffTreeSidebarWidth: Ge.number().min(180).max(460).default(220),
        diffViewMode: Ge.enum(Aog).default("unified"),
        diffPanelFilterScope: Ge.enum(Rog).optional(),
        diffIgnoreWhitespace: Ge.boolean().default(!1),
        diffWordWrap: Ge.boolean().default(!1),
        terminalTreeExpanded: Ge.boolean().default(!1),
        terminalTreeWidth: Ge.number().min(180).max(460).default(220),
        browserSidebarExpanded: Ge.boolean().default(!1),
        browserSidebarWidth: Ge.number().min(180).max(460).default(220),
        canvasSidebarExpanded: Ge.boolean().default(!1)
      }), jle = Object.freeze(ADn.parse({})), Pog = Object.freeze({
        currentFilePath: void 0,
        isLoading: !1,
        isDirty: !1,
        error: void 0,
        contentType: "text",
        imageDataUrl: void 0,
        videoDataUrl: void 0,
        audioDataUrl: void 0,
        pdfBytesGeneration: void 0,
        largeFileGate: void 0
      });
    }
  }),
  s1s,
  PRl = L({
    "agentWindowLayout.js"() {
      "use strict";

      E(), kt(), s1s = gl("glassLayoutService");
    }
  }),
  Mw,
  Oie = L({
    "glass-layout-service.contract.js"() {
      "use strict";

      E(), kt(), PRl(), Mw = s1s;
    }
  }),
  Bxt,
  o1s,
  QXt = L({
    "glass-text-model-service.js"() {
      "use strict";

      E(), Pm(), Un(), kt(), Bxt = Qn("glassTextModelService"), o1s = class {
        constructor(t) {
          this._textModelService = t;
        }
        get vscodeService() {
          return this._textModelService;
        }
        createModelReference(t, e) {
          return this._textModelService.createModelReference(t, e);
        }
        resolveWith(t) {
          return t.resolve(this._textModelService);
        }
      }, o1s = Ae([F(0, zh)], o1s), Cn(Bxt, o1s, 1);
    }
  }),
  a_,
  a1s,
  vv = L({
    "glass-file-service.js"() {
      "use strict";

      E(), fs(), Un(), kt(), fs(), a_ = Qn("glassFileService"), a1s = class {
        constructor(t) {
          this._fileService = t;
        }
        get vscodeService() {
          return this._fileService;
        }
        get isDisposed() {
          return this._fileService.isDisposed;
        }
        get onDidChangeFileSystemProviderRegistrations() {
          return this._fileService.onDidChangeFileSystemProviderRegistrations;
        }
        get onDidChangeFileSystemProviderCapabilities() {
          return this._fileService.onDidChangeFileSystemProviderCapabilities;
        }
        get onDidFilesChange() {
          return this._fileService.onDidFilesChange;
        }
        get onDidRunOperation() {
          return this._fileService.onDidRunOperation;
        }
        registerProvider(t, e) {
          return this._fileService.registerProvider(t, e);
        }
        canHandleResource(t) {
          return this._fileService.canHandleResource(t);
        }
        hasProvider(t) {
          return this._fileService.hasProvider(t);
        }
        getProvider(t) {
          return this._fileService.getProvider(t);
        }
        hasCapability(t, e) {
          return this._fileService.hasCapability(t, e);
        }
        resolve(t, e) {
          return this._fileService.resolve(t, e);
        }
        stat(t) {
          return this._fileService.stat(t);
        }
        exists(t) {
          return this._fileService.exists(t);
        }
        readFile(t, e, n) {
          return this._fileService.readFile(t, e, n);
        }
        readFileStream(t, e, n) {
          return this._fileService.readFileStream(t, e, n);
        }
        writeFile(t, e, n) {
          return this._fileService.writeFile(t, e, n);
        }
        copy(t, e, n) {
          return this._fileService.copy(t, e, n);
        }
        createFile(t, e, n) {
          return this._fileService.createFile(t, e, n);
        }
        createFolder(t) {
          return this._fileService.createFolder(t);
        }
        del(t, e) {
          return this._fileService.del(t, e);
        }
        createWatcher(t, e) {
          return this._fileService.createWatcher(t, e);
        }
        watch(t, e) {
          return this._fileService.watch(t, e);
        }
        realpath(t) {
          return this._fileService.realpath(t);
        }
      }, a1s = Ae([F(0, Vr)], a1s), Cn(a_, a1s, 1);
    }
  }),
  J_,
  r3i,
  Sd = L({
    "glass-workspace-context-service.js"() {
      "use strict";

      E(), Un(), kt(), wr(), wr(), J_ = Qn("glassWorkspaceContextService"), r3i = class {
        constructor(t) {
          this._workspaceContextService = t;
        }
        get vscodeService() {
          return this._workspaceContextService;
        }
        get isDisposed() {
          return this._workspaceContextService.isDisposed;
        }
        get onDidChangeWorkspaceName() {
          return this._workspaceContextService.onDidChangeWorkspaceName;
        }
        get onDidChangeWorkspaceFolders() {
          return this._workspaceContextService.onDidChangeWorkspaceFolders;
        }
        getWorkspace() {
          return this._workspaceContextService.getWorkspace();
        }
        getWorkspaceFolder(t) {
          return this._workspaceContextService.getWorkspaceFolder(t);
        }
        asRelativePath(t, e) {
          return this._workspaceContextService.asRelativePath(t, e);
        }
        resolveRelativePath(t, e) {
          return this._workspaceContextService.resolveRelativePath(t, e);
        }
        isInsideWorkspace(t) {
          return this._workspaceContextService.isInsideWorkspace(t);
        }
      }, r3i = Ae([F(0, kr)], r3i), Cn(J_, r3i, 1);
    }
  }),
  l1s,
  Mog = L({
    "replace.js"() {
      "use strict";

      E(), Da(), T0(), ZQp(), l1s = class {
        constructor(t, e, n) {
          this._hasParameters = !1, this._replacePattern = t;
          let i, r;
          typeof e == "boolean" ? (r = e, this._regExp = n) : (i = e, r = !!i.isRegExp, this._regExp = iyr(i.pattern, !!i.isRegExp, {
            matchCase: i.isCaseSensitive,
            wholeWord: i.isWordMatch,
            multiline: i.isMultiline,
            global: !1,
            unicode: !0
          })), r && this.parseReplaceString(t), this._regExp.global && (this._regExp = iyr(this._regExp.source, !0, {
            matchCase: !this._regExp.ignoreCase,
            wholeWord: !1,
            multiline: this._regExp.multiline,
            global: !1
          })), this._caseOpsRegExp = new RegExp(/([\s\S]*?)((?:\\[uUlL])+?|)(\$[0-9]+)([\s\S]*?)/g);
        }
        get hasParameters() {
          return this._hasParameters;
        }
        get pattern() {
          return this._replacePattern;
        }
        get regExp() {
          return this._regExp;
        }
        getReplaceString(t, e) {
          this._regExp.lastIndex = 0;
          const n = this._regExp.exec(t);
          if (n) {
            if (this.hasParameters) {
              const i = this.replaceWithCaseOperations(t, this._regExp, this.buildReplaceString(n, e));
              return n[0] === t ? i : i.substr(n.index, n[0].length - (t.length - i.length));
            }
            return this.buildReplaceString(n, e);
          }
          return null;
        }
        replaceWithCaseOperations(t, e, n) {
          if (!/\\[uUlL]/.test(n)) return t.replace(e, n);
          const i = e.exec(t);
          if (i === null) return t.replace(e, n);
          let r,
            s = "",
            o = 0,
            a = "";
          for (; (r = this._caseOpsRegExp.exec(n)) !== null;) {
            o = r.index;
            const l = r[0];
            a = l;
            let c = r[2];
            const u = r[3];
            if (!c) {
              s += l;
              continue;
            }
            const d = i[parseInt(u.slice(1))];
            if (!d) {
              s += l;
              continue;
            }
            const h = d.length;
            s += r[1], c = c.replace(/\\/g, "");
            let p = 0;
            for (; p < c.length; p++) switch (c[p]) {
              case "U":
                s += d.slice(p).toUpperCase(), p = h;
                break;
              case "u":
                s += d[p].toUpperCase();
                break;
              case "L":
                s += d.slice(p).toLowerCase(), p = h;
                break;
              case "l":
                s += d[p].toLowerCase();
                break;
            }
            p < h && (s += d.slice(p)), s += r[4];
          }
          return s += n.slice(o + a.length), t.replace(e, s);
        }
        buildReplaceString(t, e) {
          return e ? q8a(t, this._replacePattern) : this._replacePattern;
        }
        parseReplaceString(t) {
          if (!t || t.length === 0) return;
          let e = 0,
            n = "";
          for (let i = 0, r = t.length; i < r; i++) {
            const s = t.charCodeAt(i);
            if (s === li.Backslash) {
              if (i++, i >= r) break;
              const o = t.charCodeAt(i);
              let a = null;
              switch (o) {
                case li.Backslash:
                  a = "\\";
                  break;
                case li.n:
                  a = `
`;
                  break;
                case li.t:
                  a = "	";
                  break;
              }
              a && (n += t.substring(e, i - 1) + a, e = i + 1);
            }
            if (s === li.DollarSign) {
              if (i++, i >= r) break;
              const o = t.charCodeAt(i);
              let a = null;
              switch (o) {
                case li.Digit0:
                  a = "$&", this._hasParameters = !0;
                  break;
                case li.BackTick:
                case li.SingleQuote:
                  this._hasParameters = !0;
                  break;
                default:
                  {
                    if (!this.between(o, li.Digit1, li.Digit9)) break;
                    if (i === t.length - 1) {
                      this._hasParameters = !0;
                      break;
                    }
                    let l = t.charCodeAt(++i);
                    if (!this.between(l, li.Digit0, li.Digit9)) {
                      this._hasParameters = !0, --i;
                      break;
                    }
                    if (i === t.length - 1) {
                      this._hasParameters = !0;
                      break;
                    }
                    if (l = t.charCodeAt(++i), !this.between(l, li.Digit0, li.Digit9)) {
                      this._hasParameters = !0, --i;
                      break;
                    }
                    break;
                  }
              }
              a && (n += t.substring(e, i - 1) + a, e = i + 1);
            }
          }
          e !== 0 && (this._replacePattern = n + t.substring(e));
        }
        between(t, e, n) {
          return e <= t && t <= n;
        }
      };
    }
  });
function MRl(t) {
  return Nog.includes(t);
}
function Dx0(t) {
  if (t === null) return !1;
  for (const e of Log) if (e === t) return !0;
  return !1;
}