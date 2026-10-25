Yno = Ae([F(0, kr), F(1, cs), F(2, NM), F(3, nd), F(4, Cp)], Yno);
var euu = class extends at {
  constructor(t, e) {
    super(), t.hasCachedConfigurationDefaultsOverrides() && e.whenInstalledExtensionsRegistered().then(() => t.reloadConfiguration(7));
  }
};
euu = Ae([F(0, fi), F(1, nd)], euu);
var oer = class extends at {
  constructor(t) {
    super(), this.workbenchAssignmentService = t, this.processedExperimentalSettings = new Set(), this.configurationRegistry = Ui.as(_p.Configuration), this.processExperimentalSettings(Object.keys(this.configurationRegistry.getConfigurationProperties())), this._register(this.configurationRegistry.onDidUpdateConfiguration(({
      properties: e
    }) => this.processExperimentalSettings(e)));
  }
  async processExperimentalSettings(t) {
    const e = {},
      n = this.configurationRegistry.getConfigurationProperties();
    for (const i of t) {
      const r = n[i],
        s = r?.tags;
      if (!(!s || !s.some(o => o.toLowerCase() === "onexp")) && !this.processedExperimentalSettings.has(i)) {
        this.processedExperimentalSettings.add(i);
        try {
          const o = await this.workbenchAssignmentService.getTreatment(`config.${i}`);
          !Dv(o) && !Jh(o, r.default) && (e[i] = o);
        } catch {}
      }
    }
    Object.keys(e).length && this.configurationRegistry.registerDefaultConfigurations([{
      overrides: e
    }]);
  }
};
oer.ID = "workbench.contrib.updateExperimentalSettingsDefaults", oer = Ae([F(0, DYs)], oer);
var gey = Ui.as(gf.Workbench);
gey.registerWorkbenchContribution(Yno, 3, {
  disableInGlass: !0
}), gey.registerWorkbenchContribution(euu, 4), Wo(oer.ID, oer, Ho.BlockRestore);
var S3x = Ui.as(_p.Configuration);
S3x.registerConfiguration({
  ...Kpe,
  properties: {
    [k8e]: {
      type: "array",
      description: D(12253, null),
      default: [],
      scope: 1,
      additionalProperties: !0,
      uniqueItems: !0
    }
  }
}), E(), Ns(), bi(), yy(), Ve(), rp();
var k3x = "glass.unhandled_promise_rejection",
  w3x = 5,
  C3x = /\/out\/(vs\/[A-Za-z0-9_./+-]+\.js)/,
  vey = /^[A-Za-z][A-Za-z0-9]{0,63}$/;
function T3x(t) {
  const e = E3x(t),
    n = x3x(t instanceof Error ? t.stack : void 0),
    i = n.length > 0 ? (Ode(n.join(`
`), 0) >>> 0).toString(16) : "no_product_frames",
    r = n.length > 0 ? R3x(n[0]) : "none";
  return {
    fingerprint: i,
    errorName: e,
    topFrame: r,
    productFrames: n
  };
}
function E3x(t) {
  if (t == null) return "nullish";
  if (t instanceof Error) {
    const n = t.name || "Error";
    return vey.test(n) ? n : "Error";
  }
  const e = typeof t;
  return vey.test(e) ? e : "unknown";
}
function I3x(t) {
  return !Ra(t);
}
function x3x(t) {
  if (!t) return [];
  const e = [],
    n = new Set();
  for (const i of t.split(`
`)) {
    const r = i.match(C3x);
    if (!r) continue;
    const s = r[1],
      o = A3x(i),
      a = o ? `${o}@${s}` : s;
    if (!n.has(a) && (n.add(a), e.push(a), e.length >= w3x)) break;
  }
  return e;
}
function A3x(t) {
  const e = t.match(/^\s*at\s+(?:async\s+)?([^\s(/]+)/);
  if (!e) return;
  const n = e[1];
  if (!(n.includes("://") || n.includes("/") || n.includes("\\")) && /^[A-Za-z0-9_$.<>]{1,128}$/.test(n)) return n;
}
function R3x(t) {
  const e = t.includes("@") ? t.slice(t.indexOf("@") + 1) : t,
    n = e.lastIndexOf("/"),
    i = n >= 0 ? e.slice(n + 1) : e;
  return i.endsWith(".js") ? i.slice(0, -3) : i;
}
var Xno = class extends at {
  constructor(t) {
    super();
    const e = new WeakRef(t);
    Ut.addEventListener("unhandledrejection", n => {
      if (!I3x(n.reason)) return;
      const i = e.deref();
      if (i) try {
        const {
          fingerprint: r,
          errorName: s,
          topFrame: o
        } = T3x(n.reason);
        i.increment({
          stat: k3x,
          tags: {
            fingerprint: r,
            error_name: s,
            top_frame: o
          }
        });
      } catch {}
    });
  }
};
Xno.ID = "workbench.contrib.glassUnhandledPromiseRejectionTelemetry", Xno = Ae([F(0, Mh)], Xno), xv(), l9e(), C2(), E(), mp(), c4n(), aFs(), _I(), fu();
var tuu = class {
  constructor(t, e) {
    this._storageService = t, this._environmentService = e;
  }
  get mouseEventsRequireAlt() {
    return v2(this._environmentService.remoteAuthority) !== void 0;
  }
  getCodeFont() {
    return dxC(this._storageService.get(q8i, qo.APPLICATION));
  }
};
tuu = Ae([F(0, Vu), F(1, jC)], tuu), E(), Ve(), Hyc(), tf_();
var P3x = class extends bXi {
  constructor() {
    super(...arguments), this._ownedLocalBackend = this._register(new ei());
  }
  async getBackend(t) {
    if (t !== void 0) return super.getBackend(t);
    if (!this._ownedLocalBackend.value) {
      if (this._store.isDisposed || this._workbenchHasShutdown) return;
      const e = CSI(this._instantiationService);
      if (!e) return super.getBackend(t);
      this._ownedLocalBackend.value = e, this.didRegisterBackend(e);
    }
    return this._ownedLocalBackend.value;
  }
  *getRegisteredBackends() {
    for (const t of super.getRegisteredBackends()) t.remoteAuthority === void 0 && this._ownedLocalBackend.value !== void 0 || (yield t);
    this._ownedLocalBackend.value && (yield this._ownedLocalBackend.value);
  }
  createInstance(t, e) {
    const n = this.convertProfileToShellLaunchConfig(t),
      i = D8C(n),
      r = this._instantiationService.createInstance(Gyc, this._terminalShellTypeContextKey, i);
    return r.target = e, this._onDidCreateInstance.fire(r), r;
  }
  _onWorkbenchShutdown() {
    super._onWorkbenchShutdown(), this._ownedLocalBackend.clear();
  }
};
E(), $Xt();
var M3x = class extends WJ {
  _initInstanceListeners(t) {
    super._initInstanceListeners(t), t.onDidFocus(() => {
      this._lastFocusedInstance = t;
    }, void 0, t.store);
  }
  get activeInstance() {
    return this._lastFocusedInstance?.isDisposed && (this._lastFocusedInstance = void 0), this._lastFocusedInstance?.hasFocus ? this._lastFocusedInstance : super.activeInstance;
  }
};
E(), qt(), Vi(), kt(), Fae(), ug(), F4(), MRt(), iS(), Bg(), nce();
var nuu = class {
  constructor(t, e, n) {
    this._instantiationService = t, this.onDidHide = sn.None, this.onTriggerModeMenu = sn.None, this.onTriggerModelToggle = sn.None, this.onTriggerAddContextMenu = sn.None, this.onAddPillMenuTriggerChanged = sn.None, this.onReactivePrimaryBarLocationChange = sn.None, this.onRevealFindWidget = sn.None, this.onHideFindWidget = sn.None, this.onFindNext = sn.None, this.onFindPrevious = sn.None, this.onModelConfirmationChanged = sn.None, this.didOpenReviewChangesForSelectedComposer = !1, this.reactivePrimaryBarLocation = "left", this._inputDelegates = new Map(), this.onDidChangeComposerEditorPin = sn.None, s7.bindTo(n), unl.bindTo(n), e.fireDidComposerViewsServiceFinishInitializing();
  }
  async showAndFocus(t, e) {}
  hideAndBlur(t) {}
  hide(t, e) {}
  async close(t) {}
  focus(t, e, n) {
    but(t)?.focus({
      focusMode: "instant"
    });
  }
  focusPrevBubble(t) {
    this.getPrevEditingBubbleInputDelegate(t).focus();
  }
  blur(t, e) {}
  isFocused(t) {
    return !1;
  }
  activeEditorHasTextFocus() {
    return !1;
  }
  isPrevBubbleFocused(t) {
    return !!this.getPrevEditingBubbleInputDelegate(t).isFocused();
  }
  isShowing(t, e) {
    return !1;
  }
  wasRecentlyShown(t) {
    return !1;
  }
  isShowingNonCurrentLocation(t) {
    return [];
  }
  triggerScrollToBottom(t) {}
  getContainerId(t) {}
  updateComposerTitle(t, e) {}
  updateComposerStatus(t, e) {}
  updateComposerMessageCountSignal(t) {}
  createEditorInput(t) {
    return this._instantiationService.createInstance(jk, t);
  }
  getEditorGroupForComposer(t) {}
  triggerAddPillMenu(t) {}
  getAddPillMenuTrigger(t) {}
  setComposerLocation(t, e) {}
  getComposerLocation(t) {
    return uXr;
  }
  getDefaultLocation() {
    return uXr;
  }
  getOrderedSelectedComposerIds() {
    return [];
  }
  getInputDelegate(t) {
    return this.getOrCreateDelegates(t).main;
  }
  getPrevEditingBubbleInputDelegate(t) {
    return this.getOrCreateDelegates(t).secondary;
  }
  getOrCreateDelegates(t) {
    let e = this._inputDelegates.get(t);
    return e || (e = {
      main: new sCe(),
      secondary: new sCe()
    }, this._inputDelegates.set(t, e)), e;
  }
  swapComposerView(t, e) {}
  triggerModeMenu(t) {}
  triggerModelToggle(t, e) {}
  triggerAddContextMenu(t) {}
  triggerPositionReset(t) {}
  triggerCollapse(t) {}
  getDebugInfo() {
    return {
      glassNoop: !0
    };
  }
  registerEditor(t, e) {}
  deregisterEditor(t, e) {}
  markReviewChangesOpenedForSelectedComposer() {}
  revealFindWidget(t) {}
  hideFindWidget(t) {}
  findNext(t) {}
  findPrevious(t) {}
  isFindWidgetVisible(t) {
    return !1;
  }
  setModelConfirmation(t, e) {}
  getModelConfirmation(t) {}
  pinComposerEditor(t, e) {}
  pinComposerToSidebar(t) {}
  unpinComposerEditor(t) {}
  isComposerEditorPinned(t) {
    return !1;
  }
  getPinnedComposerEditorIds() {
    return [];
  }
};
nuu = Ae([F(0, _n), F(1, Xb), F(2, Dr)], nuu), g1(), E(), Ve();
var D3x = class extends qE {
  _setupLinesChangedSync() {
    return at.None;
  }
};
E(), R_(), qn(), Fli(), gD(), RW(), lR(), EJf(), Cbe(), Ns(), ho(), Xn(), ba(), nT(), bi(), qt(), Ve(), uP(), Ri(), bQo(), zAr(), u8t(), E(), Xn(), Ve(), p2();
var N3x = 5e3,
  iuu = class extends at {
    constructor(t, e, n) {
      super(), this._accessibilitySignalService = n, this._signalLoop = this._register(new ei()), this._scheduler = new Wu(() => {
        this._signalLoop.value = this._accessibilitySignalService.playSignalLoop(Nb.progress, e ?? N3x);
      }, t), this._scheduler.schedule();
    }
    dispose() {
      super.dispose(), this._scheduler.dispose();
    }
  };
iuu = Ae([F(2, Fx)], iuu), ur(), Vi(), _d(), US(), f1(), Un(), Gs(), To(), er(), sa(), cd(), l9e(), _L(), xS(), j4(), I2s(), bs(), bd(), vT(), E(), qt(), Ve(), Ug(), cVe(), N0l();
var L3x = class {
  constructor() {
    this.agents = new aa([]), this.pinnedAgentIds = new aa([]), this.cloudAgentListSnapshot = new aa(void 0), this.cloudLoadedCount = 0, this.cloudActiveStreamCount = 0, this.onDidChangeAgentEventSubscriptions = sn.None, this.onDidChangeCloudSubagentHeaderIdentity = sn.None, this.onDidChangeCloudSubagentHeaderLineage = sn.None, this.onDidChangeCloudAgentApprovals = sn.None, this.onDidEndCloudAgentTurn = sn.None, this.onDidCompleteCloudAgentEdit = sn.None;
  }
  getCloudStreamDiagnostics() {
    return {
      total: 0,
      headerOnlyIds: [],
      updatesStreamArmed: !1,
      updatesStreamHealthy: !1
    };
  }
  setMockCloudAgentsForTesting(t) {}
  applyPublishedCloudRepoUrl(t) {}
  applySharedProjectRoot(t) {}
  applyViewerLocks(t) {}
  applyProjectRootArchived(t) {}
  pinAgent(t) {}
  unpinAgent(t) {}
  commitMigratedPinnedAgentIds(t) {}
  removeArchivedPinnedAgentIds(t) {}
  getAgentHeader(t) {}
  clearForSignOut() {}
  async refresh() {}
  async archiveCloudAgentsInScope(t) {
    return [];
  }
  async hasAccountEverUsedCloudAgents() {
    return !0;
  }
  setShowArchivedCloudAgents() {}
  async refreshAndWait() {}
  async refreshIfDue() {}
  async ensureLoadableCloudSubagent(t) {}
  noteCloudSubagentRunDispatched(t) {}
  noteLiveCloudTaskCall(t, e) {}
  noteProjectWorkerDispatch(t, e) {}
  subscribeToCloudSubagentHeader(t, e) {
    return at.None;
  }
  getCloudSubagentHeaderIdentityRevision(t) {
    return 0;
  }
  getPendingCloudAgentApprovals(t) {
    return iPi;
  }
  async fetchCloudAgentApproval(t) {
    throw new Error("Cloud agents are unavailable in this window");
  }
  async resolveCloudAgentApproval(t) {
    return !1;
  }
  getProjectWorkerMembership(t) {
    return Ffs;
  }
  subscribeToProjectWorkerMembership(t, e) {
    return at.None;
  }
  async unparentProjectWorker(t, e) {
    throw new Error("Cloud agent repository is disabled outside Glass");
  }
  getManagerPrs(t) {
    return {
      kind: "failed"
    };
  }
  subscribeToManagerPrs(t, e) {
    return at.None;
  }
  async abortCloudAgent(t) {
    return "not-handled";
  }
  async forkCloudAgent(t) {
    throw new Error("Cloud agent repository is disabled outside Glass");
  }
  async renameCloudAgent(t) {
    return !1;
  }
  updateCloudAgentAppearance(t, e) {}
  clearCloudAgentAppearance(t) {}
  async updateCloudAgentExperimentalModelOptOut(t) {
    return !1;
  }
  recordPendingCloudModelOverride(t, e) {}
  dismissCloudAgentError(t) {}
  async resumeCloudAgentFromTerminalError(t) {
    throw new Error("Cloud agent repository is disabled outside Glass");
  }
  wakeCloudAgentPod(t, e) {}
  omitsCloudConversationStart(t) {
    return !1;
  }
  async pageOlderCloudConversationTurns(t, e) {}
  getCloudConversationTurnsBeforeWindow(t, e) {
    return {
      count: 0,
      windowStart: void 0
    };
  }
  subscribeCloudConversationTurnsBeforeWindow(t, e) {
    return () => {};
  }
  async loadCloudConversationTurnsFrom(t, e) {
    return !1;
  }
  readCloudConversationTurnPreviews(t, e) {
    return e.map(async () => {});
  }
  getCloudConversationTurnKey(t, e) {}
  debugForceDisconnectCloudAgentStream(t) {
    return {
      ok: !1,
      message: "Cloud agent repository is disabled outside Glass"
    };
  }
  debugFailNextCloudAgentFollowupSubmit(t) {
    return {
      ok: !1,
      message: "Cloud agent repository is disabled outside Glass"
    };
  }
  debugReplayCloudAgentStreamErrorFixture(t, e) {
    return {
      ok: !1,
      message: "Cloud agent repository is disabled outside Glass"
    };
  }
};
Iv(), jp(), r7(), E(), R_(), qn(), Ns(), qt(), Ve(), Ri(), ur(), Vi(), A_(), au(), ape(), zB(), Hqe(), wr(), ug(), ple(), Nd(), $o(), ao(), Iv(), r7(), G4();
var Qno = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u) {
    super(), this.contextKeyService = t, this.contextService = e, this.configurationService = n, this.environmentService = i, this.productService = r, this.editorGroupService = s, this.editorService = o, this.layoutService = a, this.paneCompositeService = l, this.workingCopyService = c, this.appLayoutService = u, gni.bindTo(this.contextKeyService), XCd.bindTo(this.contextKeyService), _$e.bindTo(this.contextKeyService), vve.bindTo(this.contextKeyService), uZ.bindTo(this.contextKeyService), TFo.bindTo(this.contextKeyService), QCd.bindTo(this.contextKeyService), XYt.bindTo(this.contextKeyService).set(xFe(this.environmentService.remoteAuthority) || ""), this.virtualWorkspaceContext = VPn.bindTo(this.contextKeyService), this.temporaryWorkspaceContext = uCl.bindTo(this.contextKeyService), this.updateWorkspaceContextKeys(), dCl.bindTo(this.contextKeyService).set(gQs.supported(Ut)), this.environmentService.isGlass && BA.bindTo(this.contextKeyService).set(!0);
    const d = !this.environmentService.isBuilt || this.environmentService.isExtensionDevelopment || !!this.environmentService.enableSmokeTestDriver;
    ch.bindTo(this.contextKeyService).set(d), (!this.environmentService.isGlass || this.contextService.getWorkbenchState() === 1) && UQy(ch.key, d), ZCd.bindTo(this.contextKeyService).set(this.productService.quality || ""), Nqf.bindTo(this.contextKeyService).set(r.embedderIdentifier), this.activeEditorGroupEmpty = YPn.bindTo(this.contextKeyService), this.activeEditorGroupIndex = Oqf.bindTo(this.contextKeyService), this.activeEditorGroupLast = Fqf.bindTo(this.contextKeyService), this.activeEditorGroupLocked = kMe.bindTo(this.contextKeyService), this.multipleEditorGroupsContext = Mie.bindTo(this.contextKeyService), this.editorsVisibleContext = Uqf.bindTo(this.contextKeyService), this.dirtyWorkingCopiesContext = Igs.bindTo(this.contextKeyService), this.dirtyWorkingCopiesContext.set(this.workingCopyService.hasDirty), this.inputFocusedContext = uW.bindTo(this.contextKeyService), this.documentBodyFocusedContext = Gqf.bindTo(this.contextKeyService), this.workbenchStateContext = Y4.bindTo(this.contextKeyService), this.updateWorkbenchStateContextKey(), this.workspaceFolderCountContext = qPn.bindTo(this.contextKeyService), this.updateWorkspaceFolderCountContextKey(), this.openFolderWorkspaceSupportContext = DIt.bindTo(this.contextKeyService), this.openFolderWorkspaceSupportContext.set(vw || typeof this.environmentService.remoteAuthority == "string"), this.emptyWorkspaceSupportContext = zPn.bindTo(this.contextKeyService), this.emptyWorkspaceSupportContext.set(vw || typeof this.environmentService.remoteAuthority == "string"), this.enterMultiRootWorkspaceSupportContext = gTe.bindTo(this.contextKeyService), this.enterMultiRootWorkspaceSupportContext.set(vw || typeof this.environmentService.remoteAuthority == "string"), this.splitEditorsVerticallyContext = jqf.bindTo(this.contextKeyService), this.updateSplitEditorsVerticallyContext(), this.isMainWindowFullscreenContext = KPi.bindTo(this.contextKeyService), this.isAuxiliaryWindowFocusedContext = FE.bindTo(this.contextKeyService), this.inZenModeContext = Die.bindTo(this.contextKeyService), this.isMainEditorCenteredLayoutContext = Mgs.bindTo(this.contextKeyService), this.mainEditorAreaVisibleContext = _Cl.bindTo(this.contextKeyService), this.editorTabsVisibleContext = ZYt.bindTo(this.contextKeyService), this.sideBarVisibleContext = wMe.bindTo(this.contextKeyService), this.updateSideBarContextKeys(), this.titleAreaVisibleContext = bCl.bindTo(this.contextKeyService), this.titleBarStyleContext = QPn.bindTo(this.contextKeyService), this.updateTitleBarContextKeys(), this.panelPositionContext = OIt.bindTo(this.contextKeyService), this.panelPositionContext.set(a4e(this.layoutService.getPanelPosition())), this.panelVisibleContext = FIt.bindTo(this.contextKeyService), this.panelVisibleContext.set(this.layoutService.isVisible("workbench.parts.panel")), this.panelMaximizedContext = ZPn.bindTo(this.contextKeyService), this.panelMaximizedContext.set(this.layoutService.isPanelMaximized()), this.panelAlignmentContext = _Ve.bindTo(this.contextKeyService), this.panelAlignmentContext.set(this.layoutService.getPanelAlignment()), this.auxiliaryBarVisibleContext = Vlt.bindTo(this.contextKeyService), this.auxiliaryBarVisibleContext.set(this.layoutService.isVisible("workbench.parts.auxiliarybar")), this.registerListeners();
  }
  registerListeners() {
    this.editorGroupService.whenReady.then(() => {
      this.updateEditorAreaContextKeys(), this.updateActiveEditorGroupContextKeys(), this.updateVisiblePanesContextKeys();
    }), this._register(this.editorService.onDidActiveEditorChange(() => this.updateActiveEditorGroupContextKeys())), this._register(this.editorService.onDidVisibleEditorsChange(() => this.updateVisiblePanesContextKeys())), this._register(this.editorGroupService.onDidAddGroup(() => this.updateEditorGroupsContextKeys())), this._register(this.editorGroupService.onDidRemoveGroup(() => this.updateEditorGroupsContextKeys())), this._register(this.editorGroupService.onDidChangeGroupIndex(() => this.updateActiveEditorGroupContextKeys())), this._register(this.editorGroupService.onDidChangeGroupLocked(() => this.updateActiveEditorGroupContextKeys())), this._register(this.editorGroupService.onDidChangeEditorPartOptions(() => this.updateEditorAreaContextKeys())), this._register(sn.runAndSubscribe(kW, ({
      window: t,
      disposables: e
    }) => {
      const n = e.add(new ei());
      e.add(si(t, Mr.FOCUS_IN, () => {
        n.value = new Pt(), this.updateInputContextKeys(t.document, n.value);
      }, !0));
    }, {
      window: Ut,
      disposables: this._store
    })), this._register(sn.runAndSubscribe(kW, ({
      window: t,
      disposables: e
    }) => {
      const n = e.add(new ei());
      e.add(si(t, Mr.FOCUS_OUT, () => {
        n.value = new Pt(), this.updateInputContextKeys(t.document, n.value);
      }, !0));
    }, {
      window: Ut,
      disposables: this._store
    })), this._register(this.contextService.onDidChangeWorkbenchState(() => this.updateWorkbenchStateContextKey())), this._register(this.contextService.onDidChangeWorkspaceFolders(() => {
      this.updateWorkspaceFolderCountContextKey(), this.updateWorkspaceContextKeys();
    })), this._register(this.configurationService.onDidChangeConfiguration(t => {
      t.affectsConfiguration("workbench.editor.openSideBySideDirection") && this.updateSplitEditorsVerticallyContext();
    })), this._register(this.layoutService.onDidChangeZenMode(t => this.inZenModeContext.set(t))), this._register(this.layoutService.onDidChangeActiveContainer(() => this.isAuxiliaryWindowFocusedContext.set(this.layoutService.activeContainer !== this.layoutService.mainContainer))), this._register(Zde(t => {
      t === Ut.vscodeWindowId && this.isMainWindowFullscreenContext.set(TY(Ut));
    })), this._register(this.layoutService.onDidChangeMainEditorCenteredLayout(t => this.isMainEditorCenteredLayoutContext.set(t))), this._register(this.layoutService.onDidChangePanelPosition(t => this.panelPositionContext.set(t))), this._register(this.layoutService.onDidChangePanelAlignment(t => this.panelAlignmentContext.set(t))), this._register(this.paneCompositeService.onDidPaneCompositeClose(() => this.updateSideBarContextKeys())), this._register(this.paneCompositeService.onDidPaneCompositeOpen(() => this.updateSideBarContextKeys())), this._register(this.layoutService.onDidChangePartVisibility(() => {
      this.mainEditorAreaVisibleContext.set(this.layoutService.isVisible("workbench.parts.editor", Ut)), this.panelVisibleContext.set(this.layoutService.isVisible("workbench.parts.panel")), this.panelMaximizedContext.set(this.layoutService.isPanelMaximized()), this.auxiliaryBarVisibleContext.set(this.layoutService.isVisible("workbench.parts.auxiliarybar")), this.updateSideBarContextKeys(), this.updateTitleBarContextKeys();
    })), this._register(this.workingCopyService.onDidChangeDirty(t => this.dirtyWorkingCopiesContext.set(t.isDirty() || this.workingCopyService.hasDirty)));
  }
  updateVisiblePanesContextKeys() {
    this.editorService.visibleEditorPanes.length > 0 ? this.editorsVisibleContext.set(!0) : this.editorsVisibleContext.reset();
  }
  updateActiveEditorGroupContextKeys() {
    this.editorService.activeEditor ? this.activeEditorGroupEmpty.reset() : this.activeEditorGroupEmpty.set(!0);
    const t = this.editorGroupService.activeGroup;
    this.activeEditorGroupIndex.set(t.index + 1), this.activeEditorGroupLocked.set(t.isLocked), this.updateEditorGroupsContextKeys();
  }
  updateEditorGroupsContextKeys() {
    const t = this.editorGroupService.count;
    t > 1 ? this.multipleEditorGroupsContext.set(!0) : this.multipleEditorGroupsContext.reset();
    const e = this.editorGroupService.activeGroup;
    this.activeEditorGroupLast.set(e.index === t - 1);
  }
  updateEditorAreaContextKeys() {
    this.editorTabsVisibleContext.set(this.editorGroupService.partOptions.showTabs === "multiple");
  }
  updateInputContextKeys(t, e) {
    function n() {
      return !!t.activeElement && Gte(t.activeElement);
    }
    function i() {
      return t.activeElement === t.body;
    }
    const r = n();
    this.inputFocusedContext.set(r);
    const s = i();
    if (this.documentBodyFocusedContext.set(s), r) {
      const o = e.add(U3(t.activeElement));
      sn.once(o.onDidBlur)(() => {
        al().document === t && (this.inputFocusedContext.set(n()), this.documentBodyFocusedContext.set(i())), e.clear();
      }, void 0, e);
    }
  }
  updateWorkbenchStateContextKey() {
    this.workbenchStateContext.set(this.getWorkbenchStateString());
  }
  updateWorkspaceFolderCountContextKey() {
    this.workspaceFolderCountContext.set(this.contextService.getWorkspace().folders.length);
  }
  updateSplitEditorsVerticallyContext() {
    const t = BHe(this.configurationService);
    this.splitEditorsVerticallyContext.set(t === 1);
  }
  getWorkbenchStateString() {
    switch (this.contextService.getWorkbenchState()) {
      case 1:
        return "empty";
      case 2:
        return "folder";
      case 3:
        return "workspace";
    }
  }
  updateSideBarContextKeys() {
    const t = this.layoutService.isVisible("workbench.parts.sidebar");
    this.sideBarVisibleContext.set(t);
    const e = this.layoutService.isVisible("workbench.parts.unifiedsidebar"),
      n = Ut.document.body;
    n && (t ? (n.classList.add("sidebarvisible"), n.setAttribute("sidebarvisible", "true")) : (n.classList.remove("sidebarvisible"), n.removeAttribute("sidebarvisible")), e ? (n.classList.add("unifiedsidebarvisible"), n.classList.remove("unifiedsidebarhidden"), n.setAttribute("unifiedsidebarvisible", "true"), n.removeAttribute("unifiedsidebarhidden")) : (n.classList.remove("unifiedsidebarvisible"), n.classList.add("unifiedsidebarhidden"), n.removeAttribute("unifiedsidebarvisible"), n.setAttribute("unifiedsidebarhidden", "true")));
  }
  updateTitleBarContextKeys() {
    const t = this.layoutService.isVisible("workbench.parts.titlebar", Ut),
      e = hss(this.configurationService);
    this.titleAreaVisibleContext.get() !== t && this.titleAreaVisibleContext.set(t), this.titleBarStyleContext.get() !== e && this.titleBarStyleContext.set(e);
  }
  updateWorkspaceContextKeys() {
    this.virtualWorkspaceContext.set(Crf(this.contextService.getWorkspace()) || ""), this.temporaryWorkspaceContext.set(ybt(this.contextService.getWorkspace()));
  }
};
Qno = Ae([F(0, Dr), F(1, kr), F(2, fi), F(3, cs), F(4, _c), F(5, wa), F(6, mr), F(7, Td), F(8, jO), F(9, i5), F(10, EG)], Qno), E(), R_(), qn(), Ns(), ho(), Xn(), ba(), qt(), Ve(), uP(), Ri(), Eo(), Sn(), A0(), ur(), Vi(), fs(), Xi(), Gs(), wu(), jm(), kNi(), er(), jl(), zB(), wr(), cd(), Fle(), L2(), dk(), nme(), ple(), pNi(), E();
function O3x(t, e) {
  const n = i => t.get(i)?.getContainer() !== void 0;
  return e && !n("workbench.parts.activitybar") ? !1 : n("workbench.parts.sidebar") && n("workbench.parts.auxiliarybar") && n("workbench.parts.unifiedsidebar");
}
j4(), ug(), g1(), iS(), Nd(), $o(), _le(), id(), bd(), Iv(), jp(), fL(), oye(), E(), CR(), Ve();
var _ey = "cursor/layoutControl.autoOpenFlyoutOnFirstWorkspaceLaunch",
  Zno = "cursor/layoutControl.pendingAutoOpenFlyout",
  ruu = "cursor/layoutControl.eligibleAfterOnboarding",
  F3x = 180;
function B3x(t, e) {
  return e.isGlass || e.isEmptyWorkspace || !e.isUnified || Jno(t) ? !1 : (t.store(Zno, "true", -1, 1), !0);
}
function U3x(t) {
  Jno(t) || t.store(ruu, "true", -1, 1);
}
function j3x(t, e) {
  if (t.get(ruu, -1) !== "true") return;
  (B3x(t, e) || Jno(t)) && t.store(ruu, "false", -1, 1);
}
var $3x = class {
  constructor(t) {
    this.options = t, this.pendingRetry = new ei(), this.retryFrames = 0;
  }
  maybeOpen() {
    if (this.options.shouldSkip()) {
      this.clearPendingRetry();
      return;
    }
    if (Jno(this.options.storageService)) {
      this.clearPendingRetry();
      return;
    }
    if (this.options.storageService.get(Zno, -1) !== "true") {
      this.clearPendingRetry();
      return;
    }
    const t = this.options.getAnchor();
    if (!t || !t.isConnected) {
      this.scheduleRetry();
      return;
    }
    const e = t.getBoundingClientRect();
    if (e.width <= 0 || e.height <= 0) {
      this.scheduleRetry();
      return;
    }
    this.clearPendingRetry(), this.options.storageService.store(Zno, "false", -1, 1), this.options.storageService.store(_ey, "true", -1, 1), this.options.commandService.executeCommand(this.options.commandId);
  }
  dispose() {
    this.pendingRetry.dispose(), this.retryFrames = 0;
  }
  clearPendingRetry() {
    this.pendingRetry.clear(), this.retryFrames = 0;
  }
  scheduleRetry() {
    if (!this.pendingRetry.value) {
      if (this.retryFrames >= F3x) {
        this.options.storageService.store(Zno, "false", -1, 1);
        return;
      }
      this.retryFrames++, this.pendingRetry.value = H1(() => {
        this.pendingRetry.clear(), this.maybeOpen();
      }, void 0, this.options.targetWindow);
    }
  }
};
function Jno(t) {
  return t.get(_ey, -1) === "true";
}
E(), qn(), FT(), x0(), gu(), Eo(), Lt(), RC(), ss(), ds(), ur(), Vi(), wg(), f1(), kt(), nu(), Gs(), er(), Ip(), jl(), ug(), L2(), dk(), Ss(), bs(), id(), Iv(), PRg(), nks();
var aer = class extends qsn {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g) {
    super("workbench.parts.panel", {
      hasTitle: !0
    }, aer.activePanelSettingsKey, Wqf.bindTo(c), QPi.bindTo(c), "panel", "panel", void 0, tng, t, e, n, i, r, s, o, a, l, c, u, h, f, g, p), this.commandService = d, this.minimumWidth = 300, this.maximumWidth = Number.POSITIVE_INFINITY, this.minimumHeight = 77, this.maximumHeight = Number.POSITIVE_INFINITY, this._register(this.configurationService.onDidChangeConfiguration(_ => {
      _.affectsConfiguration("workbench.panel.showLabels") && this.updateCompositeBar(!0);
    }));
  }
  get snap() {
    return super.snap;
  }
  get preferredHeight() {
    return this.layoutService.mainContainerDimension.height * .4;
  }
  get preferredWidth() {
    const t = this.getActivePaneComposite();
    if (!t) return;
    const e = t.getOptimalWidth();
    if (typeof e == "number") return Math.max(e, 300);
  }
  createTitleArea(t) {
    const e = super.createTitleArea(t);
    return this.isNoTitlebarLayoutActive() && (this.layoutActionsContainer = void 0), e;
  }
  getLayoutActionsContainer() {
    if (!this.isNoTitlebarLayoutActive()) return this.layoutActionsContainer;
  }
  isNoTitlebarLayoutActive() {
    return L3t(this.contextKeyService);
  }
  updateStyles() {
    super.updateStyles();
    const t = Pd(this.getContainer());
    t.style.backgroundColor = this.getColor(pct) || "";
    const e = this.getColor(k9e) || this.getColor(Id) || "";
    t.style.borderLeftColor = e, t.style.borderRightColor = e, t.style.borderBottomColor = e;
    const n = this.getTitleArea();
    n && (n.style.borderTopColor = this.getColor(k9e) || this.getColor(Id) || "");
  }
  getCompositeBarOptions() {
    return {
      partContainerClass: "panel",
      pinnedViewContainersKey: "workbench.panel.pinnedPanels",
      placeholderViewContainersKey: "workbench.panel.placeholderPanels",
      viewContainersWorkspaceStateKey: "workbench.panel.viewContainersWorkspaceState",
      icon: this.configurationService.getValue("workbench.panel.showLabels") === !1,
      orientation: hM.HORIZONTAL,
      recomputeSizes: !0,
      activityHoverOptions: {
        position: () => this.layoutService.getPanelPosition() === 2 && !this.layoutService.isPanelMaximized() ? $u.ABOVE : $u.BELOW
      },
      fillExtraContextMenuActions: t => this.fillExtraContextMenuActions(t),
      compositeSize: 0,
      iconSize: 16,
      compact: !0,
      overflowActionSize: 44,
      colors: t => ({
        activeBackgroundColor: t.getColor(pct),
        inactiveBackgroundColor: t.getColor(pct),
        activeBorderBottomColor: t.getColor(Uxl),
        activeForegroundColor: t.getColor(uxt),
        inactiveForegroundColor: t.getColor(Bxl),
        badgeBackground: t.getColor(nng),
        badgeForeground: t.getColor(ing),
        dragAndDropBorder: t.getColor(jxl)
      })
    };
  }
  fillExtraContextMenuActions(t) {
    if (this.getCompositeBarPosition() === hQ.TITLE) {
      const a = this.getViewsSubmenuAction();
      a && (t.push(new Qh()), t.push(a));
    }
    const e = this.menuService.getMenuActions(Nt.PanelPositionMenu, this.contextKeyService, {
        shouldForwardArgs: !0
      }),
      n = this.menuService.getMenuActions(Nt.PanelAlignmentMenu, this.contextKeyService, {
        shouldForwardArgs: !0
      }),
      i = $2r(e).secondary,
      r = $2r(n).secondary,
      s = this.configurationService.getValue("workbench.panel.showLabels"),
      o = Cf({
        id: "workbench.action.panel.toggleShowLabels",
        label: D(s ? 3920 : 3921, null),
        run: () => this.configurationService.updateValue("workbench.panel.showLabels", !s)
      });
    t.push(new Qh(), new yz("workbench.action.panel.position", D(3922, null), i), new yz("workbench.action.panel.align", D(3923, null), r), o, Cf({
      id: _Qt.ID,
      label: D(3924, null),
      run: () => this.commandService.executeCommand(_Qt.ID)
    }));
  }
  layout(t, e, n, i) {
    let r;
    switch (this.layoutService.getPanelPosition()) {
      case 1:
        r = new ed(t - 1, e);
        break;
      case 3:
        r = new ed(t, e - 1);
        break;
      default:
        r = new ed(t, e);
        break;
    }
    super.layout(r.width, r.height, n, i);
  }
  shouldShowCompositeBar() {
    return !0;
  }
  getCompositeBarPosition() {
    return hQ.TITLE;
  }
  toJSON() {
    return {
      type: "workbench.parts.panel"
    };
  }
};
aer.activePanelSettingsKey = "workbench.panelpart.activepanelid", aer = Ae([F(0, $r), F(1, yi), F(2, Og), F(3, Td), F(4, Nl), F(5, iv), F(6, _n), F(7, Ul), F(8, KS), F(9, Dr), F(10, nd), F(11, sr), F(12, Db), F(13, fi), F(14, Zr), F(15, Pr)], aer), E(), FT(), x0(), Ns(), gu(), Ve(), Eo(), Lt(), ss(), ur(), Vi(), wg(), _d(), f1(), kt(), nu(), Gs(), er(), Ip(), jl(), ug(), L2(), dk(), Ss(), bs(), id(), Iv(), oAt(), E(), Lt(), FT(), Iv(), kt(), Ve(), oAt(), jl(), L2(), Ip(), qn(), Eo(), E(), Lt(), ss(), zB(), Vi(), ug(), gu(), qn(), nu(), Ri(), ur(), qt(), Ve(), HD(), Xn(), Xf(), g$(), er(), Gs(), jM(), ao(), E(), R_(), qn(), iT(), l2(), lO(), E(), R_(), lO(), qn(), B3(), iT(), l2(), FT(), xz(), aB(), gu(), Xn(), vs(), $Ir(), na(), pRe(), Ve(), Ri(), Da();