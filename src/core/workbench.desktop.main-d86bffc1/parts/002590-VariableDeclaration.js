var LAt = class extends Error {
    constructor() {
      super("AgentRepositoryService not initialised");
    }
  },
  roS = class extends Ee {
    constructor() {
      super(...arguments), this._emptyAgents = new zd([]), this._delegateDeferred = new $p(), this._emptyAgentProjects = new zd([]), this._onDidArchiveAgent = this._register(new be()), this.onDidArchiveAgent = this._onDidArchiveAgent.event, this._onDidUnarchiveAgent = this._register(new be()), this.onDidUnarchiveAgent = this._onDidUnarchiveAgent.event, this._onDidLoadAgent = this._register(new be()), this.onDidLoadAgent = this._onDidLoadAgent.event, this._onDidPromoteEmptyStateDraft = this._register(new be()), this.onDidPromoteEmptyStateDraft = this._onDidPromoteEmptyStateDraft.event, this._onDidChangeCloudSubagentHeaderIdentity = this._register(new be()), this.onDidChangeCloudSubagentHeaderIdentity = this._onDidChangeCloudSubagentHeaderIdentity.event, this._onDidChangeCloudSubagentHeaderLineage = this._register(new be()), this.onDidChangeCloudSubagentHeaderLineage = this._onDidChangeCloudSubagentHeaderLineage.event, this._onDidAgentBecomeUnread = this._register(new be()), this.onDidAgentBecomeUnread = this._onDidAgentBecomeUnread.event, this._onDidChangeCloudAgentApprovals = this._register(new be()), this.onDidChangeCloudAgentApprovals = this._onDidChangeCloudAgentApprovals.event, this._agentProjectServiceFacadeProxy = {
        _serviceBrand: void 0,
        agentProjects: this._emptyAgentProjects,
        create: async e => (this.delegate ?? (await this._delegateDeferred.p)).agentProjectServiceFacade.create(e),
        get: e => this.delegate?.agentProjectServiceFacade.get(e),
        rename: async (e, t) => (this.delegate ?? (await this._delegateDeferred.p)).agentProjectServiceFacade.rename(e, t),
        archive: async e => (this.delegate ?? (await this._delegateDeferred.p)).agentProjectServiceFacade.archive(e)
      }, this._pendingForegroundProviders = new Set(), this._foregroundProviderRegistrations = this._register(new fo());
    }
    get agents() {
      return this.delegate?.agents ?? this._emptyAgents;
    }
    get agentProjectServiceFacade() {
      return this.delegate ? this.delegate.agentProjectServiceFacade : this._agentProjectServiceFacadeProxy;
    }
    setDelegate(e) {
      if (this._delegateDeferred.isSettled) return;
      this.delegate = e, this._delegateDeferred.complete(e), this._register(e.onDidArchiveAgent(n => this._onDidArchiveAgent.fire(n))), this._register(e.onDidUnarchiveAgent(n => this._onDidUnarchiveAgent.fire(n))), this._register(e.onDidLoadAgent(n => this._onDidLoadAgent.fire(n))), this._register(e.onDidPromoteEmptyStateDraft(n => this._onDidPromoteEmptyStateDraft.fire(n))), this._register(e.onDidChangeCloudSubagentHeaderIdentity(n => this._onDidChangeCloudSubagentHeaderIdentity.fire(n))), this._register(e.onDidChangeCloudSubagentHeaderLineage(n => this._onDidChangeCloudSubagentHeaderLineage.fire(n))), this._register(e.onDidAgentBecomeUnread(n => this._onDidAgentBecomeUnread.fire(n)));
      const t = e.onDidChangeCloudAgentApprovals;
      typeof t == "function" && this._register(t(n => this._onDidChangeCloudAgentApprovals.fire(n)));
      for (const n of this._pendingForegroundProviders) this._foregroundProviderRegistrations.set(n, e.setForegroundCloudAgentIdProvider(n));
      this._pendingForegroundProviders.clear();
    }
    setForegroundCloudAgentIdProvider(e) {
      return this.delegate !== void 0 ? this.delegate.setForegroundCloudAgentIdProvider(e) : (this._pendingForegroundProviders.add(e), {
        dispose: () => {
          if (this._foregroundProviderRegistrations.has(e)) {
            this._foregroundProviderRegistrations.deleteAndDispose(e);
            return;
          }
          this._pendingForegroundProviders.delete(e);
        }
      });
    }
    getPendingCloudAgentApprovals(e) {
      return this.delegate?.getPendingCloudAgentApprovals(e) ?? Kor;
    }
    async fetchCloudAgentApproval(e) {
      return (await this._delegateDeferred.p).fetchCloudAgentApproval(e);
    }
    async resolveCloudAgentApproval(e) {
      return (await this._delegateDeferred.p).resolveCloudAgentApproval(e);
    }
    async withDelegate(e) {
      const t = this.delegate ?? (await this._delegateDeferred.p);
      return e(t);
    }
    get whenLocalAgentScanComplete() {
      return this.delegate?.whenLocalAgentScanComplete ?? this.withDelegate(e => e.whenLocalAgentScanComplete);
    }
    get whenLocalAgentScanResult() {
      return this.delegate?.whenLocalAgentScanResult ?? this.withDelegate(e => e.whenLocalAgentScanResult);
    }
    get whenCloudAgentListInitialFetchComplete() {
      return this.delegate?.whenCloudAgentListInitialFetchComplete ?? this.withDelegate(e => e.whenCloudAgentListInitialFetchComplete);
    }
    async createAgent(e, t, n) {
      return this.withDelegate(i => i.createAgent(e, t, n));
    }
    async loadAgent(e, t) {
      return this.withDelegate(n => n.loadAgent(e, t));
    }
    async archiveAgent(e, t) {
      return this.withDelegate(n => n.archiveAgent(e, t));
    }
    async unarchiveAgent(e) {
      return this.withDelegate(t => t.unarchiveAgent(e));
    }
    async unarchiveAgents(e) {
      return this.withDelegate(t => t.unarchiveAgents(e));
    }
    async hardDeleteAgents(e) {
      return this.withDelegate(t => t.hardDeleteAgents(e));
    }
    async syncLocalAgentsFromComposerHeaders() {
      return this.withDelegate(e => e.syncLocalAgentsFromComposerHeaders());
    }
    async moveWorkspaceAgents(e) {
      return this.withDelegate(t => t.moveWorkspaceAgents(e));
    }
    async markAgentRead(e) {
      return this.withDelegate(t => t.markAgentRead(e));
    }
    async markAllAgentsRead() {
      return this.withDelegate(e => e.markAllAgentsRead());
    }
    async markAgentUnread(e) {
      return this.withDelegate(t => t.markAgentUnread(e));
    }
    advanceAgentReadCursor(e, t) {
      this.delegate?.advanceAgentReadCursor(e, t);
    }
    getAgentHeader(e) {
      return this.delegate?.getAgentHeader(e);
    }
    applyPublishedCloudRepoUrl(e) {
      this.delegate?.applyPublishedCloudRepoUrl(e);
    }
    async ensureLoadableCloudSubagent(e) {
      return this.withDelegate(t => t.ensureLoadableCloudSubagent(e));
    }
    subscribeToCloudSubagentHeader(e, t) {
      let n = !1,
        i;
      return (this.delegate ? Promise.resolve(this.delegate) : this._delegateDeferred.p).then(r => {
        n || (i = r.subscribeToCloudSubagentHeader(e, t));
      }).catch(() => {}), {
        dispose: () => {
          n = !0, i?.dispose(), i = void 0;
        }
      };
    }
    getCloudSubagentHeaderIdentityRevision(e) {
      return this.delegate?.getCloudSubagentHeaderIdentityRevision(e) ?? 0;
    }
    getManagerPrs(e) {
      return this.delegate?.getManagerPrs(e) ?? {
        kind: "failed"
      };
    }
    subscribeToManagerPrs(e, t) {
      let n = !1,
        i;
      return (this.delegate ? Promise.resolve(this.delegate) : this._delegateDeferred.p).then(r => {
        n || (i = r.subscribeToManagerPrs(e, t), t());
      }).catch(() => {}), {
        dispose: () => {
          n = !0, i?.dispose(), i = void 0;
        }
      };
    }
    async abortCloudAgent(e) {
      return this.withDelegate(t => t.abortCloudAgent(e));
    }
    getAgent(e, t) {
      return this.delegate?.getAgent(e, t);
    }
    isAgentLoaded(e) {
      return this.delegate?.isAgentLoaded(e) === !0;
    }
    getMaterializedWorkspaceId(e) {
      return this.delegate?.getMaterializedWorkspaceId(e);
    }
    createAgentPrewarmHandle(e) {
      return this.delegate ? this.delegate.createAgentPrewarmHandle(e) : {
        agentId: e,
        dispose() {}
      };
    }
    createEnvironmentPrewarmHandle(e) {
      return this.delegate ? this.delegate.createEnvironmentPrewarmHandle(e) : {
        dispose() {}
      };
    }
    getEmptyStateDraft() {
      if (!this.delegate) throw new LAt();
      return this.delegate.getEmptyStateDraft();
    }
    resetEmptyStateDraft() {
      if (!this.delegate) throw new LAt();
      this.delegate.resetEmptyStateDraft();
    }
    createDraftFromEmptyState(e) {
      if (!this.delegate) throw new LAt();
      return this.delegate.createDraftFromEmptyState(e);
    }
    async getOrCreateTileDraft(e, t) {
      return this.withDelegate(n => n.getOrCreateTileDraft(e, t));
    }
    createSidebarDraft(e, t) {
      return this.withDelegate(n => n.createSidebarDraft(e, t));
    }
    promoteCloudProjectWorkerDraft(e, t, n) {
      return this.withDelegate(i => i.promoteCloudProjectWorkerDraft(e, t, n));
    }
    discardDraftIfEmpty(e) {
      return this.withDelegate(t => t.discardDraftIfEmpty(e));
    }
    markDraftSeenInSidebar(e) {
      if (!this.delegate) throw new LAt();
      this.delegate.markDraftSeenInSidebar(e);
    }
    updateDraftHeader(e, t, n) {
      if (!this.delegate) throw new LAt();
      this.delegate.updateDraftHeader(e, t, n);
    }
    async loadAgentEnvironment(e) {
      return this.withDelegate(t => t.loadAgentEnvironment(e));
    }
    async duplicateAgent(e, t) {
      return this.withDelegate(n => n.duplicateAgent(e, t));
    }
    async createSideChat(e, t) {
      return this.withDelegate(n => n.createSideChat(e, t));
    }
    async createProjectSubagent(e) {
      return this.withDelegate(t => t.createProjectSubagent(e));
    }
    async reparentAgentIntoProject(e, t, n, i) {
      return this.withDelegate(r => r.reparentAgentIntoProject(e, t, n, i));
    }
    async discardSubagentIfEmpty(e) {
      return this.withDelegate(t => t.discardSubagentIfEmpty(e));
    }
    async exportAgent(e) {
      return this.withDelegate(t => t.exportAgent(e));
    }
    async writeAgentExport(...e) {
      return this.withDelegate(t => t.writeAgentExport(...e));
    }
    async importAgent(e, t) {
      return this.withDelegate(n => n.importAgent(e, t));
    }
    async beginMigration(e, t) {
      return this.withDelegate(n => n.beginMigration(e, t));
    }
    async createAgentFromMigration(e, t, n) {
      return this.withDelegate(i => i.createAgentFromMigration(e, t, n));
    }
  };
N_(), fB(), QG(), I();
function frm(e) {
  return [e.getLabel(), e.getUserSettingsLabel(), e.getAriaLabel(), e.getElectronAccelerator()].some(n => typeof n == "string" && /num\s*pad/i.test(n));
}
function soS(e, t) {
  return e.lookupDefaultKeybindingItems(t).slice().reverse().filter(n => {
    const i = n.resolvedKeybinding;
    return i === void 0 ? !1 : !frm(i);
  }).map(n => n.resolvedKeybinding).filter(n => n !== void 0);
}
I(), Ct(), we(), qn(), ni(), I(), dn(), Mn(), nt(), dn();
var vrm = vn("glassContextKeyService"),
  xca = class {
    constructor(e) {
      this._contextKeyService = e;
    }
    get vscodeService() {
      return this._contextKeyService;
    }
    get onDidChangeContext() {
      return this._contextKeyService.onDidChangeContext;
    }
    createKey(e, t) {
      return this._contextKeyService.createKey(e, t);
    }
    getContextKeyValue(e) {
      return this._contextKeyService.getContextKeyValue(e);
    }
    createScoped(e) {
      return this._contextKeyService.createScoped(e);
    }
    createOverlay(e) {
      return this._contextKeyService.createOverlay(e);
    }
    getContext(e) {
      return this._contextKeyService.getContext(e);
    }
    contextMatchesRules(e) {
      return this._contextKeyService.contextMatchesRules(e);
    }
    bindContextKey(e) {
      return e.bindTo(this._contextKeyService);
    }
    createMenu(e, t) {
      return e.createMenu(t, this._contextKeyService);
    }
  };
xca = re([C(0, Tn)], xca), un(vrm, xca, 1), Id(), ob(), N_(), QG(), Yw(), I(), m9();
var _rm = new Mt("glassNoModalOpen", !0),
  cCC = new Mt("glassActiveModal", ""),
  lCC = new Mt("glassPaletteNestedViewOpen", !1),
  uCC = new Mt("glassBlockingOverlayOpen", !1),
  ooS = new Mt("glassActiveAgentWorkspaceIsRemoteSsh", !1),
  dCC = new Mt("glassHasWorkspaceTasksJson", !1),
  aoS = new Mt("glassActiveAgentIsCloud", !1),
  coS = new Mt("isGlassEmptyWorkspace", !1),
  loS = new Mt("isGlassAgentWorkspace", !1),
  hCC = new Mt("glassSidebarVisible", !1),
  pCC = new Mt("glassEditorPanelVisible", !1),
  mCC = new Mt("glassEditorPanelFullscreen", !1),
  gCC = new Mt("glassEditorPanelFocused", !1),
  fCC = new Mt("glassEditorPanelFullscreenAvailable", !1),
  vCC = new Mt("isGlassSidebarShowMoreFocused", !1),
  _CC = new Mt("glassAutomationsPanelActive", !1),
  bCC = new Mt("glassCustomizePanelActive", !1),
  yCC = new Mt("glassAutomationsBackEnabled", !1),
  SCC = new Mt("glassAutomationsSaveEnabled", !1),
  kCC = new Mt("isGlassSidebarAgentHovered", !1),
  wCC = new Mt("glassSidebarHoveredAgentId", void 0),
  CCC = new Mt("isGlassAgentSelected", !1),
  TCC = new Mt("glassActiveConversationTabClosable", !1),
  ECC = new Mt("glassFocusedProjectPaneAgentId", void 0),
  ICC = new Mt("glassProjectConversationPanesActive", !1),
  xCC = new Mt("glassCustomThemeSupportEnabled", !1),
  ACC = new Mt("glassComputerUseEnabled", !1),
  RCC = new Mt("glassActiveTabId", null),
  MCC = new Mt("glassActiveTabKind", null),
  DCC = new Mt("glassCanvasRenderedView", !1),
  PCC = new Mt("glassHasLatestPlan", !1),
  LCC = new Mt("glassActiveDiffScope", null),
  NCC = new Mt("glassDiffLineSelectionActive", !1),
  uoS = new Mt("glassPromptInputFocused", !1),
  OCC = new Mt("glassProjectAgentActive", !1),
  FCC = new Mt("glassHideRootCoordinatorApps", !1),
  brm = new Mt("glassPromptInputCursorInList", !1),
  doS = new Mt("glassPromptInputEmpty", !1),
  BCC = new Mt("glassProjectConversationTabReopenAvailable", !1),
  UCC = new Mt("glassProjectSubagentCreationAvailable", !1),
  $CC = new Mt("glassFindInputFocused", !1),
  hoS = new Mt("glassEditorFindWidgetFocused", !1),
  poS = new Mt("glassTranscriptFocused", !1),
  HCC = new Mt("glassChatFindBarVisible", !1),
  WCC = new Mt("glassChatFindInputFocused", !1),
  GCC = new Mt("glassProjectCreationAvailable", !1),
  jCC = new Mt("glassWorkspaceSearchVisible", !1),
  VCC = new Mt("glassWorkspaceSearchInputFocused", !1),
  qCC = new Mt("glassPlanEditorFocused", !1),
  zCC = new Mt("glassMarkdownFormattingSelection", !1),
  KCC = new Mt("glassPlanFindBarVisible", !1),
  YCC = new Mt("glassFileGoToLineBarVisible", !1),
  XCC = new Mt("glassMarkdownPreviewFindBarVisible", !1),
  ZCC = new Mt("glassChatSubmitOnCmdEnterActive", !1),
  QCC = new Mt("glassTopActionableTray", null),
  JCC = new Mt("glassBranchMismatchTrayViewChangesAvailable", !1),
  e0C = new Mt("glassQueueRowFocused", !1),
  t0C = new Mt("glassDevToolsEnabled", !1),
  n0C = new Mt("glassDesignModeInputFocused", !1),
  i0C = new Mt("glassDesignModePillVisible", !1),
  r0C = new Mt(pPo, !1),
  s0C = new Mt("glassImagePreviewFocused", !1),
  o0C = new Mt("isGlassFileTabEditor", !1),
  a0C = new Mt("glassWorkspaceLspEnabled", !1),
  c0C = new Mt("glassRemoteFileLinkAvailable", !1),
  l0C = new Mt("glassTilesetPaneFocused", !1),
  u0C = new Mt("glassTilesetRemovableTileFocused", !1),
  d0C = new Mt("glassTilesetsMode", "standalone"),
  h0C = new Mt("glassChatStatusBarVisible", !0);
I(), I(), wi(), Mn(), nt(), wi();
var mwr = vn("glassCommandService"),
  Aca = class {
    constructor(e) {
      this._commandService = e;
    }
    get vscodeService() {
      return this._commandService;
    }
    get onDidExecuteCommand() {
      return this._commandService.onDidExecuteCommand;
    }
    executeCommand(e, ...t) {
      return this._commandService.executeCommand(e, ...t);
    }
  };
Aca = re([C(0, Wn)], Aca), un(mwr, Aca, 1), I(), ii(), nt(), gst(), k6n(), f$e(), R6n(), fB(), Yw(), I();
var moS = "automations.recentRepos",
  goS = "recentRepositories",
  foS = [goS, "recentLogicalEnvironments"],
  p0C = [moS, ...foS],
  voS = ["cursor/glass.fileTab.viewState", "cursor/glass.fileTab.markdownPreviewViewState", "cursor/glass.diffPanelFilterScope"],
  m0C = new Set(voS);
I(), PM();
var _oS = ["default", "vim", "emacs"],
  g0C = Object.freeze({
    vim: Object.freeze(["vscodevim.vim", "asvetliakov.vscode-neovim"]),
    emacs: Object.freeze(["tuttieee.emacs-mcx"])
  }),
  boS = ["unified", "split"],
  yoS = ["lastTurn", "uncommitted", "unstaged", "staged", "branch"],
  SoS = Pe.object({
    lineNumbersVisible: Pe.boolean().default(!0),
    wordWrapEnabled: Pe.boolean().default(!1),
    autoSaveEnabled: Pe.boolean().optional(),
    keybindings: Pe.enum(_oS).default("default"),
    cursorTabEnabled: Pe.boolean().default(!0),
    fileTreeSidebarExpanded: Pe.boolean().default(!0),
    fileTreeSidebarExpandedExplicitlySet: Pe.boolean().default(!1),
    fileTreeSidebarWidth: Pe.number().min(180).max(460).default(220),
    diffTreeSidebarExpanded: Pe.boolean().default(!1),
    prTreeSidebarExpanded: Pe.boolean().default(!1),
    diffTreeSidebarWidth: Pe.number().min(180).max(460).default(220),
    diffViewMode: Pe.enum(boS).default("unified"),
    diffPanelFilterScope: Pe.enum(yoS).optional(),
    diffIgnoreWhitespace: Pe.boolean().default(!1),
    diffWordWrap: Pe.boolean().default(!1),
    terminalTreeExpanded: Pe.boolean().default(!1),
    terminalTreeWidth: Pe.number().min(180).max(460).default(220),
    browserSidebarExpanded: Pe.boolean().default(!1),
    browserSidebarWidth: Pe.number().min(180).max(460).default(220),
    canvasSidebarExpanded: Pe.boolean().default(!1)
  }),
  f0C = Object.freeze(SoS.parse({})),
  v0C = Object.freeze({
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
I(), nt();
var koS = toa;
I(), Mn(), nt(), Vn(), Vn();
var Rca = vn("glassStorageService"),
  Mca = class {
    constructor(e) {
      this._storageService = e;
    }
    get vscodeService() {
      return this._storageService;
    }
    get(e, t, n) {
      return this._storageService.get(e, t, n);
    }
    getBoolean(e, t, n) {
      return this._storageService.getBoolean(e, t, n);
    }
    getNumber(e, t, n) {
      return this._storageService.getNumber(e, t, n);
    }
    store(e, t, n, i) {
      this._storageService.store(e, t, n, i);
    }
    remove(e, t) {
      this._storageService.remove(e, t);
    }
    keys(e, t) {
      return this._storageService.keys(e, t);
    }
    onDidChangeValue(e, t, n) {
      return this._storageService.onDidChangeValue(e, t, n);
    }
    flush(e) {
      return this._storageService.flush(e);
    }
    isNew(e) {
      return this._storageService.isNew(e);
    }
    optimize(e, t) {
      return this._storageService.optimize(e, t);
    }
    getVacuumState(e) {
      return this._storageService.getVacuumState(e);
    }
    getStorageSizeBreakdown(e, t) {
      return this._storageService.getStorageSizeBreakdown(e, t);
    }
    cancelStorageSizeBreakdown(e) {
      return this._storageService.cancelStorageSizeBreakdown(e);
    }
    collectionQuery(e, t) {
      return this._storageService.collectionQuery(e, t);
    }
    cursorDiskKVGet(e, t) {
      return this._storageService.cursorDiskKVGet(e, t);
    }
    cursorDiskKVGetBatch(e) {
      return this._storageService.cursorDiskKVGetBatch(e);
    }
    cursorDiskKVSet(e, t) {
      return this._storageService.cursorDiskKVSet(e, t);
    }
    cursorDiskKVSetIfAbsent(e, t) {
      return this._storageService.cursorDiskKVSetIfAbsent(e, t);
    }
    cursorDiskKVReplaceIfEquals(e, t, n) {
      return this._storageService.cursorDiskKVReplaceIfEquals(e, t, n);
    }
    cursorDiskKVGetPrefixKeys(e) {
      return this._storageService.cursorDiskKVGetPrefixKeys(e);
    }
    cursorDiskKVClearPrefix(e) {
      return this._storageService.cursorDiskKVClearPrefix(e);
    }
    cursorDiskKVGetBinary(e) {
      return this._storageService.cursorDiskKVGetBinary(e);
    }
    cursorDiskKVSetBinaryBatch(e) {
      return this._storageService.cursorDiskKVSetBinaryBatch(e);
    }
    cursorDiskKVSetBatch(e, t) {
      return this._storageService.cursorDiskKVSetBatch(e, t);
    }
  };
Mca = re([C(0, _n)], Mca), un(Rca, Mca, 1), I(), I(), jl(), Mn(), nt();
var Dca = vn("glassTextModelService"),
  Pca = class {
    constructor(e) {
      this._textModelService = e;
    }
    get vscodeService() {
      return this._textModelService;
    }
    createModelReference(e, t) {
      return this._textModelService.createModelReference(e, t);
    }
    resolveWith(e) {
      return e.resolve(this._textModelService);
    }
  };
Pca = re([C(0, wc)], Pca), un(Dca, Pca, 1), gn(), Lr(), Ct(), ZD(), we(), hi(), Ui(), Qt(), rr(), I(), Wi(), Mn(), nt(), Wi();
var Lca = vn("glassFileService"),
  Nca = class {
    constructor(e) {
      this._fileService = e;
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
    registerProvider(e, t) {
      return this._fileService.registerProvider(e, t);
    }
    canHandleResource(e) {
      return this._fileService.canHandleResource(e);
    }
    hasProvider(e) {
      return this._fileService.hasProvider(e);
    }
    getProvider(e) {
      return this._fileService.getProvider(e);
    }
    hasCapability(e, t) {
      return this._fileService.hasCapability(e, t);
    }
    resolve(e, t) {
      return this._fileService.resolve(e, t);
    }
    stat(e) {
      return this._fileService.stat(e);
    }
    exists(e) {
      return this._fileService.exists(e);
    }
    readFile(e, t, n) {
      return this._fileService.readFile(e, t, n);
    }
    readFileStream(e, t, n) {
      return this._fileService.readFileStream(e, t, n);
    }
    writeFile(e, t, n) {
      return this._fileService.writeFile(e, t, n);
    }
    copy(e, t, n) {
      return this._fileService.copy(e, t, n);
    }
    createFile(e, t, n) {
      return this._fileService.createFile(e, t, n);
    }
    createFolder(e) {
      return this._fileService.createFolder(e);
    }
    del(e, t) {
      return this._fileService.del(e, t);
    }
    createWatcher(e, t) {
      return this._fileService.createWatcher(e, t);
    }
    watch(e, t) {
      return this._fileService.watch(e, t);
    }
    realpath(e) {
      return this._fileService.realpath(e);
    }
  };
Nca = re([C(0, Mi)], Nca), un(Lca, Nca, 1), Mn(), nt(), Nc(), vEe(), QG(), mc(), Xte(), I(), Ls(), jy(), b5u();
var Oca = class {
  constructor(e, t, n) {
    this._hasParameters = !1, this._replacePattern = e;
    let i, r;
    typeof t == "boolean" ? (r = t, this._regExp = n) : (i = t, r = !!i.isRegExp, this._regExp = Yvn(i.pattern, !!i.isRegExp, {
      matchCase: i.isCaseSensitive,
      wholeWord: i.isWordMatch,
      multiline: i.isMultiline,
      global: !1,
      unicode: !0
    })), r && this.parseReplaceString(e), this._regExp.global && (this._regExp = Yvn(this._regExp.source, !0, {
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
  getReplaceString(e, t) {
    this._regExp.lastIndex = 0;
    const n = this._regExp.exec(e);
    if (n) {
      if (this.hasParameters) {
        const i = this.replaceWithCaseOperations(e, this._regExp, this.buildReplaceString(n, t));
        return n[0] === e ? i : i.substr(n.index, n[0].length - (e.length - i.length));
      }
      return this.buildReplaceString(n, t);
    }
    return null;
  }
  replaceWithCaseOperations(e, t, n) {
    if (!/\\[uUlL]/.test(n)) return e.replace(t, n);
    const i = t.exec(e);
    if (i === null) return e.replace(t, n);
    let r,
      s = "",
      o = 0,
      a = "";
    for (; (r = this._caseOpsRegExp.exec(n)) !== null;) {
      o = r.index;
      const c = r[0];
      a = c;
      let l = r[2];
      const u = r[3];
      if (!l) {
        s += c;
        continue;
      }
      const h = i[parseInt(u.slice(1))];
      if (!h) {
        s += c;
        continue;
      }
      const p = h.length;
      s += r[1], l = l.replace(/\\/g, "");
      let g = 0;
      for (; g < l.length; g++) switch (l[g]) {
        case "U":
          s += h.slice(g).toUpperCase(), g = p;
          break;
        case "u":
          s += h[g].toUpperCase();
          break;
        case "L":
          s += h.slice(g).toLowerCase(), g = p;
          break;
        case "l":
          s += h[g].toLowerCase();
          break;
      }
      g < p && (s += h.slice(g)), s += r[4];
    }
    return s += n.slice(o + a.length), e.replace(t, s);
  }
  buildReplaceString(e, t) {
    return t ? fXs(e, this._replacePattern) : this._replacePattern;
  }
  parseReplaceString(e) {
    if (!e || e.length === 0) return;
    let t = 0,
      n = "";
    for (let i = 0, r = e.length; i < r; i++) {
      const s = e.charCodeAt(i);
      if (s === Cn.Backslash) {
        if (i++, i >= r) break;
        const o = e.charCodeAt(i);
        let a = null;
        switch (o) {
          case Cn.Backslash:
            a = "\\";
            break;
          case Cn.n:
            a = `
`;
            break;
          case Cn.t:
            a = "	";
            break;
        }
        a && (n += e.substring(t, i - 1) + a, t = i + 1);
      }
      if (s === Cn.DollarSign) {
        if (i++, i >= r) break;
        const o = e.charCodeAt(i);
        let a = null;
        switch (o) {
          case Cn.Digit0:
            a = "$&", this._hasParameters = !0;
            break;
          case Cn.BackTick:
          case Cn.SingleQuote:
            this._hasParameters = !0;
            break;
          default:
            {
              if (!this.between(o, Cn.Digit1, Cn.Digit9)) break;
              if (i === e.length - 1) {
                this._hasParameters = !0;
                break;
              }
              let c = e.charCodeAt(++i);
              if (!this.between(c, Cn.Digit0, Cn.Digit9)) {
                this._hasParameters = !0, --i;
                break;
              }
              if (i === e.length - 1) {
                this._hasParameters = !0;
                break;
              }
              if (c = e.charCodeAt(++i), !this.between(c, Cn.Digit0, Cn.Digit9)) {
                this._hasParameters = !0, --i;
                break;
              }
              break;
            }
        }
        a && (n += e.substring(t, i - 1) + a, t = i + 1);
      }
    }
    t !== 0 && (this._replacePattern = n + e.substring(t));
  }
  between(e, t, n) {
    return t <= e && e <= n;
  }
};
pT(), Dg(), Jqt(), I();
var B1 = (e => (e.Terminal = "terminal", e.Browser = "browser", e.File = "file", e.Gallery = "gallery", e.ColorReference = "colorReference", e.Plan = "plan", e.EnvironmentSetup = "environmentSetup", e.Vnc = "vnc", e.AgentVnc = "agentVnc", e.Diff = "diff", e.AgentChanges = "agentChanges", e.AgentFiles = "agentFiles", e.Output = "output", e.Pr = "pr", e.Canvas = "canvas", e.SideChat = "sideChat", e.AgentChat = "agentChat", e.Context = "context", e.AgentContext = "agentContext", e.Machine = "machine", e.VoiceCallTranscript = "voiceCallTranscript", e.MainBotTasks = "mainBotTasks", e))(B1 || {}),
  woS = ["browser", "file"],
  _0C = [...woS, "output"];
I(), gn(), Ct(), we(), Qt(), ya(), Ih(), Qkt(), $Xe(), Mn(), nt();
var yrm = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
  Srm = e => {
    throw TypeError(e);
  },
  krm = (e, t) => (n, i) => t(n, i, e),
  CoS = (e, t, n) => {
    if (t != null) {
      typeof t != "object" && typeof t != "function" && Srm("Object expected");
      var i, r;
      n && (i = t[yrm("asyncDispose")]), i === void 0 && (i = t[yrm("dispose")], n && (r = i)), typeof i != "function" && Srm("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), e.push([n, i, t]);
    } else n && e.push([n]);
    return t;
  },
  ToS = (e, t, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
        return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
      },
      r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = e.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
        } catch (c) {
          r(c);
        }
        if (n) throw t;
      };
    return s();
  },
  wrm = vn("glassReferencesService"),
  Fca = class extends Ee {
    constructor(e, t) {
      super(), this._languageFeaturesService = e, this._textModelService = t, this._requestId = 0, this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event;
    }
    get session() {
      return this._session;
    }
    findReferences(e) {
      this._run({
        kind: "references",
        ...e
      });
    }
    findImplementations(e) {
      this._run({
        kind: "implementations",
        ...e
      });
    }
    refresh() {
      const e = this._session?.query;
      e && this._run({
        kind: e.kind,
        uriString: e.uriString,
        position: e.position,
        word: e.word
      });
    }
    clear() {
      ++this._requestId, this._cancelInflight(), this._disposeCurrentModel(), this._session !== void 0 && (this._session = void 0, this._onDidChange.fire());
    }
    _cancelInflight() {
      this._inflight?.cancel(), this._inflight = void 0;
    }
    _disposeCurrentModel() {
      this._session?.state === "loaded" && this._session.model.dispose();
    }
    async _run(e) {
      this._cancelInflight(), this._disposeCurrentModel();
      const t = ++this._requestId,
        n = {
          kind: e.kind,
          uriString: e.uriString,
          position: {
            lineNumber: e.position.lineNumber,
            column: e.position.column
          },
          word: e.word
        };
      this._session = {
        state: "loading",
        query: n
      }, this._onDidChange.fire();
      let i;
      try {
        i = await this._textModelService.createModelReference(Ae.parse(e.uriString));
      } catch {
        i = void 0;
      }
      if (this._requestId !== t) {
        i?.dispose();
        return;
      }
      if (!i) {
        this._session = {
          state: "error",
          query: n,
          error: "Could not open the file for the selected symbol."
        }, this._onDidChange.fire();
        return;
      }
      let r, s;
      {
        var o = [];
        try {
          const u = CoS(o, i).object.textEditorModel,
            h = Yn.lift(e.position),
            p = Vb(async g => {
              const f = e.kind === "implementations" ? await gLn(this._languageFeaturesService.implementationProvider, u, h, !1, g) : await EWt(this._languageFeaturesService.referenceProvider, u, h, !0, !1, g);
              if (!g.isCancellationRequested) return new GY(f, e.kind === "implementations" ? "Implementations" : "References");
            });
          this._inflight = p;
          try {
            r = await p;
          } catch (g) {
            this._requestId === t && (s = g instanceof Error ? g.message : "Failed to find references.");
          }
        } catch (l) {
          var a = l,
            c = !0;
        } finally {
          ToS(o, a, c);
        }
      }
      if (this._requestId !== t) {
        r?.dispose();
        return;
      }
      if (this._inflight = void 0, s !== void 0) {
        this._session = {
          state: "error",
          query: n,
          error: s
        }, this._onDidChange.fire();
        return;
      }
      if (!r) {
        this._session = void 0, this._onDidChange.fire();
        return;
      }
      this._session = {
        state: "loaded",
        query: n,
        model: r
      }, this._onDidChange.fire();
    }
    dispose() {
      ++this._requestId, this._cancelInflight(), this._disposeCurrentModel(), this._session = void 0, super.dispose();
    }
  };
Fca = re([krm(0, sl), krm(1, Dca)], Fca), un(wrm, Fca, 1), I(), gst(), I();
function Crm(e, t, n = {}) {
  const i = e.trim();
  if (!i) return e;
  const r = n.activeAgentId?.trim() || void 0;
  let s = i;
  const o = new Set();
  for (; !o.has(s) && (o.add(s), s !== r);) {
    const a = t(s)?.subagentParentId?.trim();
    if (!a || a === s) break;
    s = a;
  }
  return s;
}
function Trm(e) {
  switch (e.kind) {
    case B1.File:
    case B1.Plan:
    case B1.Pr:
    case B1.Canvas:
    case B1.AgentChanges:
    case B1.AgentFiles:
    case B1.AgentVnc:
    case B1.SideChat:
    case B1.AgentChat:
    case B1.AgentContext:
    case B1.Machine:
    case B1.VoiceCallTranscript:
      return typeof e.props.ownerAgentId == "string";
    case B1.Browser:
    case B1.Terminal:
      return e.props.agentControlled === !0;
    default:
      return !1;
  }
}
var b0C = new Set([B1.File, B1.Plan, B1.Canvas]);
function EoS(e, t, n = {}) {
  if (!Trm(e)) switch (e.kind) {
    case B1.Browser:
    case B1.Terminal:
      return typeof n.agentWorkspaceGroupKey == "string" && typeof e.props.workspaceGroupKey == "string" ? e.props.workspaceGroupKey === n.agentWorkspaceGroupKey : !0;
    default:
      return !0;
  }
  return (e.kind === B1.Terminal || e.kind === B1.Browser) && e.props.agentControlled === !0 && typeof e.props.ownerAgentId != "string" ? !0 : e.props.ownerAgentId === t;
}
var Bca = ngp,
  IoS = "stable-environment-setup",
  Erm = "stable-diff",
  gwr = "pr:",
  xoS = 4096,
  OVn = new Map();
function FVn(e) {
  const t = e?.trim();
  if (!t) return;
  if (OVn.has(t)) return OVn.get(t);
  let n;
  try {
    const i = new URL(t);
    i.hash = "", i.search = "", i.pathname = i.pathname.replace(/\/+$/, ""), n = i.toString();
  } catch {
    n = t.replace(/\/+$/, "") || void 0;
  }
  return OVn.size >= xoS && OVn.clear(), OVn.set(t, n), n;
}
function Uca(e, t) {
  const n = encodeURIComponent(FVn(e) ?? e);
  return t ? `${gwr}${encodeURIComponent(t)}:${n}` : `${gwr}${n}`;
}
function AoS(e) {
  return e.startsWith(gwr);
}
var RoS = "stable-vnc",
  MoS = "stable-context",
  DoS = "glass-flat-browser-new-tab",
  Irm = [MoS, IoS, Erm, RoS, DoS],
  y0C = new Map(Irm.map((e, t) => [e, t])),
  S0C = Irm.indexOf(Erm) - .5,
  PoS = [B1.Diff, B1.Output, B1.Plan, B1.EnvironmentSetup, B1.Gallery, B1.ColorReference, B1.Context, B1.Pr, B1.Vnc],
  k0C = new Set(PoS);
gst(), I(), gn(), we(), hi();
var LoS = "Workspace stopped responding. Search again once it recovers.",
  NoS = 5e3,
  OoS = 3e3;
function FoS(e) {
  return e.find(t => t.scheme === ft.vscodeRemote)?.authority;
}
function BoS(e, t, n, i) {
  const r = new We(),
    s = new Promise((o, a) => {
      r.add(new CI()).cancelAndSet(() => {
        e.healthcheckRemoteExtensionHosts(t, OoS).catch(() => {
          r.isDisposed || a(new Error(LoS));
        });
      }, NoS);
    });
  return r.add(n.onCancellationRequested(() => r.dispose())), Promise.race([i, s]).finally(() => r.dispose());
}