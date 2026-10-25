var Nqk = 5e3,
  ZOa = class extends Ee {
    constructor(e, t, n) {
      super(), this._accessibilitySignalService = n, this._signalLoop = this._register(new on()), this._scheduler = new sc(() => {
        this._signalLoop.value = this._accessibilitySignalService.playSignalLoop(Of.progress, t ?? Nqk);
      }, e), this._scheduler.schedule();
    }
    dispose() {
      super.dispose(), this._scheduler.dispose();
    }
  };
ZOa = re([C(2, P0)], ZOa), Sn(), dn(), jc(), wm(), yu(), Mn(), tr(), pr(), Vn(), ms(), Nc(), Iz(), JNe(), DN(), Ks(), Ul(), wz(), I(), Ct(), we(), L1(), Z4n(), aKh();
var Oqk = class {
  constructor() {
    this.agents = new zd([]), this.pinnedAgentIds = new zd([]), this.cloudAgentListSnapshot = new zd(void 0), this.cloudLoadedCount = 0, this.cloudActiveStreamCount = 0, this.onDidChangeAgentEventSubscriptions = It.None, this.onDidChangeCloudSubagentHeaderIdentity = It.None, this.onDidChangeCloudSubagentHeaderLineage = It.None, this.onDidChangeCloudAgentApprovals = It.None, this.onDidEndCloudAgentTurn = It.None, this.onDidCompleteCloudAgentEdit = It.None;
  }
  getCloudStreamDiagnostics() {
    return {
      total: 0,
      headerOnlyIds: [],
      updatesStreamArmed: !1,
      updatesStreamHealthy: !1
    };
  }
  setMockCloudAgentsForTesting(e) {}
  applyPublishedCloudRepoUrl(e) {}
  applySharedProjectRoot(e) {}
  applyViewerLocks(e) {}
  applyProjectRootArchived(e) {}
  pinAgent(e) {}
  unpinAgent(e) {}
  commitMigratedPinnedAgentIds(e) {}
  removeArchivedPinnedAgentIds(e) {}
  getAgentHeader(e) {}
  clearForSignOut() {}
  async refresh() {}
  async archiveCloudAgentsInScope(e) {
    return [];
  }
  async hasAccountEverUsedCloudAgents() {
    return !0;
  }
  setShowArchivedCloudAgents() {}
  async refreshAndWait() {}
  async refreshIfDue() {}
  async ensureLoadableCloudSubagent(e) {}
  noteCloudSubagentRunDispatched(e) {}
  noteLiveCloudTaskCall(e, t) {}
  noteProjectWorkerDispatch(e, t) {}
  subscribeToCloudSubagentHeader(e, t) {
    return Ee.None;
  }
  getCloudSubagentHeaderIdentityRevision(e) {
    return 0;
  }
  getPendingCloudAgentApprovals(e) {
    return Kor;
  }
  async fetchCloudAgentApproval(e) {
    throw new Error("Cloud agents are unavailable in this window");
  }
  async resolveCloudAgentApproval(e) {
    return !1;
  }
  getProjectWorkerMembership(e) {
    return Car;
  }
  subscribeToProjectWorkerMembership(e, t) {
    return Ee.None;
  }
  async unparentProjectWorker(e, t) {
    throw new Error("Cloud agent repository is disabled outside Glass");
  }
  getManagerPrs(e) {
    return {
      kind: "failed"
    };
  }
  subscribeToManagerPrs(e, t) {
    return Ee.None;
  }
  async abortCloudAgent(e) {
    return "not-handled";
  }
  async forkCloudAgent(e) {
    throw new Error("Cloud agent repository is disabled outside Glass");
  }
  async renameCloudAgent(e) {
    return !1;
  }
  updateCloudAgentAppearance(e, t) {}
  clearCloudAgentAppearance(e) {}
  async updateCloudAgentExperimentalModelOptOut(e) {
    return !1;
  }
  recordPendingCloudModelOverride(e, t) {}
  dismissCloudAgentError(e) {}
  async resumeCloudAgentFromTerminalError(e) {
    throw new Error("Cloud agent repository is disabled outside Glass");
  }
  wakeCloudAgentPod(e, t) {}
  omitsCloudConversationStart(e) {
    return !1;
  }
  async pageOlderCloudConversationTurns(e, t) {}
  getCloudConversationTurnsBeforeWindow(e, t) {
    return {
      count: 0,
      windowStart: void 0
    };
  }
  subscribeCloudConversationTurnsBeforeWindow(e, t) {
    return () => {};
  }
  async loadCloudConversationTurnsFrom(e, t) {
    return !1;
  }
  readCloudConversationTurnPreviews(e, t) {
    return t.map(async () => {});
  }
  getCloudConversationTurnKey(e, t) {}
  debugForceDisconnectCloudAgentStream(e) {
    return {
      ok: !1,
      message: "Cloud agent repository is disabled outside Glass"
    };
  }
  debugFailNextCloudAgentFollowupSubmit(e) {
    return {
      ok: !1,
      message: "Cloud agent repository is disabled outside Glass"
    };
  }
  debugReplayCloudAgentStreamErrorFixture(e, t) {
    return {
      ok: !1,
      message: "Cloud agent repository is disabled outside Glass"
    };
  }
};
ep(), Nd(), Gx(), I(), e_(), Jt(), ro(), Ct(), we(), qn(), Sn(), dn(), sf(), Xa(), voe(), AF(), Hhe(), di(), Id(), uz(), Gc(), $i(), jr(), ep(), Gx(), gL();
var QOa = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    super(), this.contextKeyService = e, this.contextService = t, this.configurationService = n, this.environmentService = i, this.productService = r, this.editorGroupService = s, this.editorService = o, this.layoutService = a, this.paneCompositeService = c, this.workingCopyService = l, this.appLayoutService = u, Eps.bindTo(this.contextKeyService), Ips.bindTo(this.contextKeyService), xve.bindTo(this.contextKeyService), HV.bindTo(this.contextKeyService), Ave.bindTo(this.contextKeyService), xps.bindTo(this.contextKeyService), qrl.bindTo(this.contextKeyService), d2e.bindTo(this.contextKeyService).set(sLe(this.environmentService.remoteAuthority) || ""), this.virtualWorkspaceContext = yrt.bindTo(this.contextKeyService), this.temporaryWorkspaceContext = PBo.bindTo(this.contextKeyService), this.updateWorkspaceContextKeys(), LBo.bindTo(this.contextKeyService).set(SZn.supported(rn)), this.environmentService.isGlass && nI.bindTo(this.contextKeyService).set(!0);
    const h = !this.environmentService.isBuilt || this.environmentService.isExtensionDevelopment || !!this.environmentService.enableSmokeTestDriver;
    wg.bindTo(this.contextKeyService).set(h), (!this.environmentService.isGlass || this.contextService.getWorkbenchState() === 1) && L7g(wg.key, h), zrl.bindTo(this.contextKeyService).set(this.productService.quality || ""), OZh.bindTo(this.contextKeyService).set(r.embedderIdentifier), this.activeEditorGroupEmpty = GYt.bindTo(this.contextKeyService), this.activeEditorGroupIndex = BZh.bindTo(this.contextKeyService), this.activeEditorGroupLast = UZh.bindTo(this.contextKeyService), this.activeEditorGroupLocked = Iye.bindTo(this.contextKeyService), this.multipleEditorGroupsContext = oj.bindTo(this.contextKeyService), this.editorsVisibleContext = HZh.bindTo(this.contextKeyService), this.dirtyWorkingCopiesContext = kcr.bindTo(this.contextKeyService), this.dirtyWorkingCopiesContext.set(this.workingCopyService.hasDirty), this.inputFocusedContext = VU.bindTo(this.contextKeyService), this.documentBodyFocusedContext = qZh.bindTo(this.contextKeyService), this.workbenchStateContext = Ry.bindTo(this.contextKeyService), this.updateWorkbenchStateContextKey(), this.workspaceFolderCountContext = eEt.bindTo(this.contextKeyService), this.updateWorkspaceFolderCountContextKey(), this.openFolderWorkspaceSupportContext = u2e.bindTo(this.contextKeyService), this.openFolderWorkspaceSupportContext.set(rb || typeof this.environmentService.remoteAuthority == "string"), this.emptyWorkspaceSupportContext = HYt.bindTo(this.contextKeyService), this.emptyWorkspaceSupportContext.set(rb || typeof this.environmentService.remoteAuthority == "string"), this.enterMultiRootWorkspaceSupportContext = bpe.bindTo(this.contextKeyService), this.enterMultiRootWorkspaceSupportContext.set(rb || typeof this.environmentService.remoteAuthority == "string"), this.splitEditorsVerticallyContext = WZh.bindTo(this.contextKeyService), this.updateSplitEditorsVerticallyContext(), this.isMainWindowFullscreenContext = MUn.bindTo(this.contextKeyService), this.isAuxiliaryWindowFocusedContext = _T.bindTo(this.contextKeyService), this.inZenModeContext = Tz.bindTo(this.contextKeyService), this.isMainEditorCenteredLayoutContext = Icr.bindTo(this.contextKeyService), this.mainEditorAreaVisibleContext = HBo.bindTo(this.contextKeyService), this.editorTabsVisibleContext = nEt.bindTo(this.contextKeyService), this.sideBarVisibleContext = xye.bindTo(this.contextKeyService), this.updateSideBarContextKeys(), this.titleAreaVisibleContext = WBo.bindTo(this.contextKeyService), this.titleBarStyleContext = VYt.bindTo(this.contextKeyService), this.updateTitleBarContextKeys(), this.panelPositionContext = Crt.bindTo(this.contextKeyService), this.panelPositionContext.set(GTe(this.layoutService.getPanelPosition())), this.panelVisibleContext = Trt.bindTo(this.contextKeyService), this.panelVisibleContext.set(this.layoutService.isVisible("workbench.parts.panel")), this.panelMaximizedContext = qYt.bindTo(this.contextKeyService), this.panelMaximizedContext.set(this.layoutService.isPanelMaximized()), this.panelAlignmentContext = p2e.bindTo(this.contextKeyService), this.panelAlignmentContext.set(this.layoutService.getPanelAlignment()), this.auxiliaryBarVisibleContext = W$e.bindTo(this.contextKeyService), this.auxiliaryBarVisibleContext.set(this.layoutService.isVisible("workbench.parts.auxiliarybar")), this.registerListeners();
  }
  registerListeners() {
    this.editorGroupService.whenReady.then(() => {
      this.updateEditorAreaContextKeys(), this.updateActiveEditorGroupContextKeys(), this.updateVisiblePanesContextKeys();
    }), this._register(this.editorService.onDidActiveEditorChange(() => this.updateActiveEditorGroupContextKeys())), this._register(this.editorService.onDidVisibleEditorsChange(() => this.updateVisiblePanesContextKeys())), this._register(this.editorGroupService.onDidAddGroup(() => this.updateEditorGroupsContextKeys())), this._register(this.editorGroupService.onDidRemoveGroup(() => this.updateEditorGroupsContextKeys())), this._register(this.editorGroupService.onDidChangeGroupIndex(() => this.updateActiveEditorGroupContextKeys())), this._register(this.editorGroupService.onDidChangeGroupLocked(() => this.updateActiveEditorGroupContextKeys())), this._register(this.editorGroupService.onDidChangeEditorPartOptions(() => this.updateEditorAreaContextKeys())), this._register(It.runAndSubscribe(TU, ({
      window: e,
      disposables: t
    }) => {
      const n = t.add(new on());
      t.add(Yt(e, On.FOCUS_IN, () => {
        n.value = new We(), this.updateInputContextKeys(e.document, n.value);
      }, !0));
    }, {
      window: rn,
      disposables: this._store
    })), this._register(It.runAndSubscribe(TU, ({
      window: e,
      disposables: t
    }) => {
      const n = t.add(new on());
      t.add(Yt(e, On.FOCUS_OUT, () => {
        n.value = new We(), this.updateInputContextKeys(e.document, n.value);
      }, !0));
    }, {
      window: rn,
      disposables: this._store
    })), this._register(this.contextService.onDidChangeWorkbenchState(() => this.updateWorkbenchStateContextKey())), this._register(this.contextService.onDidChangeWorkspaceFolders(() => {
      this.updateWorkspaceFolderCountContextKey(), this.updateWorkspaceContextKeys();
    })), this._register(this.configurationService.onDidChangeConfiguration(e => {
      e.affectsConfiguration("workbench.editor.openSideBySideDirection") && this.updateSplitEditorsVerticallyContext();
    })), this._register(this.layoutService.onDidChangeZenMode(e => this.inZenModeContext.set(e))), this._register(this.layoutService.onDidChangeActiveContainer(() => this.isAuxiliaryWindowFocusedContext.set(this.layoutService.activeContainer !== this.layoutService.mainContainer))), this._register(iue(e => {
      e === rn.vscodeWindowId && this.isMainWindowFullscreenContext.set(yV(rn));
    })), this._register(this.layoutService.onDidChangeMainEditorCenteredLayout(e => this.isMainEditorCenteredLayoutContext.set(e))), this._register(this.layoutService.onDidChangePanelPosition(e => this.panelPositionContext.set(e))), this._register(this.layoutService.onDidChangePanelAlignment(e => this.panelAlignmentContext.set(e))), this._register(this.paneCompositeService.onDidPaneCompositeClose(() => this.updateSideBarContextKeys())), this._register(this.paneCompositeService.onDidPaneCompositeOpen(() => this.updateSideBarContextKeys())), this._register(this.layoutService.onDidChangePartVisibility(() => {
      this.mainEditorAreaVisibleContext.set(this.layoutService.isVisible("workbench.parts.editor", rn)), this.panelVisibleContext.set(this.layoutService.isVisible("workbench.parts.panel")), this.panelMaximizedContext.set(this.layoutService.isPanelMaximized()), this.auxiliaryBarVisibleContext.set(this.layoutService.isVisible("workbench.parts.auxiliarybar")), this.updateSideBarContextKeys(), this.updateTitleBarContextKeys();
    })), this._register(this.workingCopyService.onDidChangeDirty(e => this.dirtyWorkingCopiesContext.set(e.isDirty() || this.workingCopyService.hasDirty)));
  }
  updateVisiblePanesContextKeys() {
    this.editorService.visibleEditorPanes.length > 0 ? this.editorsVisibleContext.set(!0) : this.editorsVisibleContext.reset();
  }
  updateActiveEditorGroupContextKeys() {
    this.editorService.activeEditor ? this.activeEditorGroupEmpty.reset() : this.activeEditorGroupEmpty.set(!0);
    const e = this.editorGroupService.activeGroup;
    this.activeEditorGroupIndex.set(e.index + 1), this.activeEditorGroupLocked.set(e.isLocked), this.updateEditorGroupsContextKeys();
  }
  updateEditorGroupsContextKeys() {
    const e = this.editorGroupService.count;
    e > 1 ? this.multipleEditorGroupsContext.set(!0) : this.multipleEditorGroupsContext.reset();
    const t = this.editorGroupService.activeGroup;
    this.activeEditorGroupLast.set(t.index === e - 1);
  }
  updateEditorAreaContextKeys() {
    this.editorTabsVisibleContext.set(this.editorGroupService.partOptions.showTabs === "multiple");
  }
  updateInputContextKeys(e, t) {
    function n() {
      return !!e.activeElement && C5(e.activeElement);
    }
    function i() {
      return e.activeElement === e.body;
    }
    const r = n();
    this.inputFocusedContext.set(r);
    const s = i();
    if (this.documentBodyFocusedContext.set(s), r) {
      const o = t.add(uw(e.activeElement));
      It.once(o.onDidBlur)(() => {
        ua().document === e && (this.inputFocusedContext.set(n()), this.documentBodyFocusedContext.set(i())), t.clear();
      }, void 0, t);
    }
  }
  updateWorkbenchStateContextKey() {
    this.workbenchStateContext.set(this.getWorkbenchStateString());
  }
  updateWorkspaceFolderCountContextKey() {
    this.workspaceFolderCountContext.set(this.contextService.getWorkspace().folders.length);
  }
  updateSplitEditorsVerticallyContext() {
    const e = cDe(this.configurationService);
    this.splitEditorsVerticallyContext.set(e === 1);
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
    const e = this.layoutService.isVisible("workbench.parts.sidebar");
    this.sideBarVisibleContext.set(e);
    const t = this.layoutService.isVisible("workbench.parts.unifiedsidebar"),
      n = rn.document.body;
    n && (e ? (n.classList.add("sidebarvisible"), n.setAttribute("sidebarvisible", "true")) : (n.classList.remove("sidebarvisible"), n.removeAttribute("sidebarvisible")), t ? (n.classList.add("unifiedsidebarvisible"), n.classList.remove("unifiedsidebarhidden"), n.setAttribute("unifiedsidebarvisible", "true"), n.removeAttribute("unifiedsidebarhidden")) : (n.classList.remove("unifiedsidebarvisible"), n.classList.add("unifiedsidebarhidden"), n.removeAttribute("unifiedsidebarvisible"), n.setAttribute("unifiedsidebarhidden", "true")));
  }
  updateTitleBarContextKeys() {
    const e = this.layoutService.isVisible("workbench.parts.titlebar", rn),
      t = iQi(this.configurationService);
    this.titleAreaVisibleContext.get() !== e && this.titleAreaVisibleContext.set(e), this.titleBarStyleContext.get() !== t && this.titleBarStyleContext.set(t);
  }
  updateWorkspaceContextKeys() {
    this.virtualWorkspaceContext.set(Mdh(this.contextService.getWorkspace()) || ""), this.temporaryWorkspaceContext.set(EMe(this.contextService.getWorkspace()));
  }
};
QOa = re([C(0, Tn), C(1, ei), C(2, qt), C(3, nr), C(4, Ko), C(5, ys), C(6, hn), C(7, Vc), C(8, UC), C(9, VM), C(10, d9)], QOa), I(), e_(), Jt(), ro(), br(), gn(), xo(), Ct(), we(), Sx(), qn(), Ir(), Qt(), Dv(), Sn(), dn(), Wi(), Xn(), tr(), sd(), em(), Vn(), us(), AF(), di(), Nc(), Rz(), My(), bd(), JG(), uz(), I();
function Fqk(e, t) {
  const n = i => e.get(i)?.getContainer() !== void 0;
  return t && !n("workbench.parts.activitybar") ? !1 : n("workbench.parts.sidebar") && n("workbench.parts.auxiliarybar") && n("workbench.parts.unifiedsidebar");
}
DN(), Id(), Ty(), EC(), Gc(), $i(), $Z(), mc(), Ul(), ep(), Nd(), M1(), rQ(), I(), JZ(), we();
var O7m = "cursor/layoutControl.autoOpenFlyoutOnFirstWorkspaceLaunch",
  dMr = "cursor/layoutControl.pendingAutoOpenFlyout",
  JOa = "cursor/layoutControl.eligibleAfterOnboarding",
  Bqk = 180;
function Uqk(e, t) {
  return t.isGlass || t.isEmptyWorkspace || !t.isUnified || hMr(e) ? !1 : (e.store(dMr, "true", -1, 1), !0);
}
function $qk(e) {
  hMr(e) || e.store(JOa, "true", -1, 1);
}
function Hqk(e, t) {
  if (e.get(JOa, -1) !== "true") return;
  (Uqk(e, t) || hMr(e)) && e.store(JOa, "false", -1, 1);
}
var Wqk = class {
  constructor(e) {
    this.options = e, this.pendingRetry = new on(), this.retryFrames = 0;
  }
  maybeOpen() {
    if (this.options.shouldSkip()) {
      this.clearPendingRetry();
      return;
    }
    if (hMr(this.options.storageService)) {
      this.clearPendingRetry();
      return;
    }
    if (this.options.storageService.get(dMr, -1) !== "true") {
      this.clearPendingRetry();
      return;
    }
    const e = this.options.getAnchor();
    if (!e || !e.isConnected) {
      this.scheduleRetry();
      return;
    }
    const t = e.getBoundingClientRect();
    if (t.width <= 0 || t.height <= 0) {
      this.scheduleRetry();
      return;
    }
    this.clearPendingRetry(), this.options.storageService.store(dMr, "false", -1, 1), this.options.storageService.store(O7m, "true", -1, 1), this.options.commandService.executeCommand(this.options.commandId);
  }
  dispose() {
    this.pendingRetry.dispose(), this.retryFrames = 0;
  }
  clearPendingRetry() {
    this.pendingRetry.clear(), this.retryFrames = 0;
  }
  scheduleRetry() {
    if (!this.pendingRetry.value) {
      if (this.retryFrames >= Bqk) {
        this.options.storageService.store(dMr, "false", -1, 1);
        return;
      }
      this.retryFrames++, this.pendingRetry.value = BF(() => {
        this.pendingRetry.clear(), this.maybeOpen();
      }, void 0, this.options.targetWindow);
    }
  }
};
function hMr(e) {
  return e.get(O7m, -1) === "true";
}
I(), Jt(), ro(), xo(), Ir(), Sn(), nt(), sd(), Vn(), oc(), us(), di(), My(), I(), Ve(), Ve(), Ve(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Hf(), Nu(), Jt(), JZ(), gn(), A_(), Si(), we(), Ar(), pN(), gFo(), lpe(), $N(), m9(), I(), A_(), ut(), Mn(), nt(), Kw();
function Gqk(e) {
  const t = new Map();
  for (const s of e) t.set(s.id, s);
  const n = new Map(),
    i = [];
  for (const s of e) {
    const o = s.parentId?.trim();
    if (o && o !== s.id && t.has(o)) {
      const a = n.get(o);
      a ? a.push(s) : n.set(o, [s]);
      continue;
    }
    i.push(s);
  }
  const r = s => ({
    ...s,
    children: (n.get(s.id) ?? []).map(r)
  });
  return i.map(r);
}
function jqk(e) {
  return e === 1 ? {
    title: k(4024, null),
    detail: k(4025, null)
  } : {
    title: k(4026, null, e),
    detail: k(4027, null)
  };
}
var F7m = vn("windowQuitConfirmationOverrideService"),
  Vqk = class {
    tryConfirm() {}
  };
function qqk(e, {
  autoContinueEnabled: t
}) {
  if (t) switch (e) {
    case "close":
      return {
        label: k(4032, null),
        destructive: !1
      };
    case "quit":
      return {
        label: k(4033, null),
        destructive: !1
      };
    case "reload":
      return {
        label: k(4034, null),
        destructive: !1
      };
    case "load":
      return {
        label: k(4035, null),
        destructive: !1
      };
  }
  switch (e) {
    case "close":
      return {
        label: k(4036, null),
        destructive: !0
      };
    case "quit":
      return {
        label: k(4037, null),
        destructive: !0
      };
    case "reload":
      return {
        label: k(4038, null),
        destructive: !0
      };
    case "load":
      return {
        label: k(4039, null),
        destructive: !0
      };
  }
}
function zqk() {
  return {
    title: k(4040, null),
    detail: k(4041, null),
    confirmLabel: k(4042, null)
  };
}
function Kqk(e) {
  const t = [];
  for (const n of e.getLoadedComposers()) {
    const i = e.getHandleIfLoaded(n);
    if (!i) continue;
    const r = e.getComposerData(i);
    if (r?.status === "generating") {
      const s = r.isBestOfNSubcomposer ? void 0 : r.subagentInfo?.parentComposerId?.trim();
      t.push({
        id: n,
        title: e.getComposerTitle(n),
        ...(s ? {
          parentId: s
        } : {})
      });
    }
  }
  return t;
}
function Yqk(e) {
  const t = [];
  for (const n of e.agents.value) {
    if (n.isArchived.value || n.status.value !== "in_progress") continue;
    const i = n.subagentParentId?.trim();
    t.push({
      id: n.id,
      title: n.name.value,
      ...(i && i !== n.id ? {
        parentId: i
      } : {})
    });
  }
  return t;
}
function Xqk(e, t) {
  const n = [];
  for (const i of e.backgroundWorkItems.value) {
    if (i.kind !== "subagent") continue;
    const r = i.subagentComposerId ?? i.id,
      s = i.composerId?.trim();
    n.push({
      id: r,
      title: t.getComposerTitle(r),
      ...(s && s !== r ? {
        parentId: s
      } : {})
    });
  }
  return n;
}
function Zqk(e, t, n) {
  if (t) return t.source === "local";
  if (Im(e)) return !1;
  const i = n.getHandleIfLoaded(e),
    r = i ? n.getComposerData(i) : void 0;
  return !r || !WG(r) && !r.pendingBackgroundAgent;
}
function B7m(e, t, n) {
  const i = new Map();
  for (const s of [...Kqk(e), ...Yqk(n), ...Xqk(t, e)]) i.has(s.id) || i.set(s.id, s);
  const r = new Map(n.agents.value.map(s => [s.id, s]));
  return [...i.values()].filter(s => Zqk(s.id, r.get(s.id), e));
}
function Qqk(e) {
  return e === 1 ? {
    title: k(4043, null),
    detail: k(4044, null)
  } : {
    title: k(4045, null, e),
    detail: k(4046, null)
  };
}
function Jqk(e, t) {
  const n = [];
  for (const i of e.backgroundWorkItems.value) i.kind === "shell" && n.push({
    id: i.id,
    terminalTitle: i.title,
    chatTitle: t.getComposerTitle(i.composerId),
    composerId: i.composerId,
    startTimeMs: i.startTimeMs
  });
  return n;
}
function eFa(e) {
  let t = 0,
    n = 0;
  for (const i of e.backgroundWorkItems.value) switch (i.kind) {
    case "shell":
      t++;
      break;
    case "subagent":
      if (Im(i.subagentComposerId ?? i.id)) break;
      n++;
      break;
  }
  return {
    shellCount: t,
    subagentCount: n,
    totalCount: t + n
  };
}
function ezk(e) {
  return eFa(e).totalCount > 0;
}
async function tzk(e, t, n) {
  return B7m(e, t, n).length > 0 || eFa(t).shellCount > 0;
}
un(F7m, Vqk, 1, 0), oNe(), DN(), ent(), Cae(), I(), uP(), I(), mi(), mne(), Ec(), Rae();
import { useCallback as U7m } from "./react-runtime/react/esm-index-production.js";
import { jsx as tFa, jsxs as nzk } from "./react-runtime/react/esm-jsx-runtime-production.js";
var izk = 12,
  rzk = 2,
  szk = 2,
  ozk = 3,
  azk = 4;
function czk({
  hiddenFromAssistiveTech: e,
  onClick: t
} = {}) {
  const n = b0(pne),
    i = U7m(() => {
      const a = n?.getState();
      return a?.phase === "live" ? a.connectedAtMs : void 0;
    }, [n]),
    r = zx(n?.onDidChangeState, i),
    s = U7m(() => n?.getState().phase === "live" ? n.getLineAudio()?.speaker : void 0, [n]),
    o = zx(n?.onDidChangeState, s);
  return nzk("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-2lah0s glass-rar8zy glass-v853mj glass-196pc8s glass-1i4c3av glass-1ske5n1 glass-70xvah glass-1wm8ruf glass-spwq11 glass-k50ysn glass-uxw1ft",
    "aria-hidden": e || void 0,
    "aria-label": "Voice chat in progress",
    "data-component": "realtime-voice-sidebar-chip",
    onClick: t,
    role: "img",
    children: [tFa("span", {
      className: "glass-78zum5 glass-6s0dn4 glass-2lah0s glass-1kpxq89",
      "aria-hidden": !0,
      children: tFa(MMn, {
        barColor: "var(--cursor-text-invert)",
        barCount: azk,
        barGap: szk,
        barHeight: ozk,
        barRadius: 9999,
        barWidth: rzk,
        fadeEdges: !1,
        fallback: "simulated",
        height: izk,
        mode: "spectrum",
        sensitivity: .8,
        ...(o === void 0 ? {} : {
          stream: o
        })
      })
    }), r === void 0 ? null : tFa(P4i, {
      connectedAtMs: r
    })]
  });
}
Rae();
import { jsx as $7m } from "./react-runtime/react/esm-jsx-runtime-production.js";
function lzk(e) {
  return ST(THe) ? $7m(uzk, {
    ...e
  }) : null;
}
function uzk({
  agentId: e,
  isOnScreen: t
}) {
  return h4y(e) && !t ? $7m(czk, {}) : null;
}
v0(), ho(), bL(), SH(), iIt(), TBn(), I(), vEo();
function H7m(e) {
  const t = e.get(W5n, -1);
  if (t === void 0) return !0;
  let n;
  try {
    n = JSON.parse(t);
  } catch {
    return !0;
  }
  if (typeof n != "object" || n === null || !("subtitle" in n)) return !0;
  const {
    subtitle: i
  } = n;
  return typeof i == "object" && i !== null && "timestamp" in i && typeof i.timestamp == "boolean" ? i.timestamp : !0;
}
function dzk(e, t) {
  return e.onDidChangeValue(-1, W5n, t);
}
I();
var Non = 6,
  hzk = [{
    key: "today",
    label: "Today"
  }, {
    key: "yesterday",
    label: "Yesterday"
  }, {
    key: "last_7_days",
    label: "Last 7 Days"
  }, {
    key: "last_30_days",
    label: "Last 30 Days"
  }, {
    key: "older",
    label: "Older"
  }],
  Oei = [{
    key: "pinned",
    label: "Pinned"
  }, ...hzk, {
    key: "archived",
    label: "Archived"
  }];
function pzk(e) {
  const t = new Date(e);
  return `${t.getFullYear()}-${t.getMonth()}-${t.getDate()}`;
}
function W7m({
  updatedAt: e,
  now: t
}) {
  const i = (t - e) / (1e3 * 60 * 60 * 24),
    r = new Date(e),
    s = new Date(t);
  if (r.getFullYear() === s.getFullYear() && r.getMonth() === s.getMonth() && r.getDate() === s.getDate()) return "today";
  const a = new Date(t);
  return a.setDate(a.getDate() - 1), r.getFullYear() === a.getFullYear() && r.getMonth() === a.getMonth() && r.getDate() === a.getDate() ? "yesterday" : i < 7 ? "last_7_days" : i < 30 ? "last_30_days" : "older";
}
I(), a_(), mi();
import { jsx as Clt } from "./react-runtime/react/esm-jsx-runtime-production.js";
function mzk({
  status: e,
  source: t,
  progressColorId: n,
  hasUnreadMessages: i,
  isArchived: r,
  isMigrating: s,
  syncAnimationInstanceKey: o
}) {
  const a = Dh_({
    status: e,
    source: t,
    isArchived: r,
    isMigrating: s
  });
  switch (a) {
    case "progress":
      return Clt("span", {
        className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-ek66a6 glass-1q5geii",
        "aria-label": "In progress",
        role: "img",
        children: Clt(SFi, {
          shape: "sine_3x3",
          size: "xs",
          style: n === void 0 ? void 0 : {
            color: Ah_(n)
          },
          syncAnimationInstanceKey: o
        })
      });
    case "archived":
      return Clt("span", {
        className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-ek66a6 glass-1q5geii",
        "aria-label": "Archived",
        role: "img",
        children: Clt(ki, {
          name: "archive",
          size: "sm"
        })
      });
    case "draft":
      return Clt(G7m, {
        label: "Draft",
        variant: "draft"
      });
    case "dot":
      {
        const c = Mh_({
          status: e,
          hasUnreadMessages: i
        });
        return c === void 0 ? null : Clt(G7m, {
          label: gzk(c),
          variant: c
        });
      }
    default:
      return a;
  }
}
function gzk(e) {
  switch (e) {
    case "needs-attention":
      return "Needs attention";
    case "error":
      return "Error";
    case "done-unseen":
      return "Completed, unread";
    case "done-seen":
      return "Completed";
    default:
      return e;
  }
}
function G7m({
  label: e,
  variant: t
}) {
  return Clt("span", {
    ...{
      0: {
        className: "glass-3nfvp2 glass-ek66a6 glass-1q5geii"
      },
      1: {
        className: "glass-3nfvp2 glass-ek66a6 glass-1q5geii glass-61iblb"
      }
    }[(t === "done-unseen") << 0],
    "aria-label": e,
    "data-sidebar-status-subdued": t === "done-unseen" || void 0,
    role: "img",
    children: Clt(_Wf, {
      variant: t
    })
  });
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Rb(), ut(), ho(), kB(), V7n(), v0(), I(), mi();
import { useCallback as fzk } from "./react-runtime/react/esm-index-production.js";
import { jsx as s3e, jsxs as vzk } from "./react-runtime/react/esm-jsx-runtime-production.js";
var _zk = [{
  value: "cloud",
  label: "Cloud",
  icon: "cloud"
}, {
  value: "local",
  label: "Local",
  icon: "laptop"
}];
function bzk({
  filterActive: e
}) {
  return s3e(Pi.Trigger, {
    children: s3e(Zh, {
      content: s3e(cy, {
        title: "Filter by Environment"
      }),
      placement: "top",
      sameAxisOnly: !0,
      children: s3e(rp, {
        "aria-label": "Filter by Environment",
        icon: "list-filter",
        size: "sm",
        tone: e ? "accent" : void 0
      })
    })
  });
}
function yzk({
  option: e,
  isSelected: t,
  onSelect: n
}) {
  const i = fzk(() => {
    n(e.value);
  }, [e.value, n]);
  return s3e(Pi.CheckboxItem, {
    checked: t,
    closeOnSelect: !1,
    indicator: "check",
    leading: s3e(ki, {
      name: e.icon
    }),
    onChange: i,
    children: e.label
  });
}
function Szk({
  selectedValues: e,
  onToggleValue: t
}) {
  const n = opa(e);
  return vzk(Pi, {
    children: [s3e(bzk, {
      filterActive: !n.isAllSelected
    }), s3e(Pi.Content, {
      "aria-label": "Environment filters",
      placement: "top-end",
      children: s3e(Pi.Section, {
        children: _zk.map(i => s3e(yzk, {
          isSelected: Nat(n, i.value),
          onSelect: t,
          option: i
        }, i.value))
      })
    })]
  });
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), mi(), ti(), Rb(), ho(), kB();
var kzk = Et("<i>"),
  wzk = Et("<div class=agent-sidebar-cell-icon-hover>"),
  Czk = Et("<input type=text class=agent-sidebar-cell-rename-input>"),
  Tzk = Et("<span class=agent-sidebar-cell-shortcut>"),
  Ezk = Et("<div class=agent-sidebar-cell-trailing-icon>"),
  Izk = Et("<div class=agent-sidebar-cell-actions>"),
  xzk = Et("<div class=agent-sidebar-cell><div class=agent-sidebar-cell-leading><div><div class=agent-sidebar-cell-icon-default></div></div><div class=agent-sidebar-cell-content-wrapper><div class=agent-sidebar-cell-content></div></div></div><div class=agent-sidebar-cell-trailing><div class=agent-sidebar-cell-trailing-content>"),
  Azk = Et("<span>");
function jje(e) {
  return (() => {
    var t = kzk();
    return Dn(n => {
      var i = `cursor-icon ui-icon ${e.class ?? ""}`,
        r = {
          "--cursor-icon-content": `"${Aee(e.name, e.variant)}"`,
          "--icon-size": `${e.size ?? 14}px`
        };
      return i !== n.e && Ki(t, n.e = i), n.t = Oa(t, r, n.t), n;
    }, {
      e: void 0,
      t: void 0
    }), t;
  })();
}
var j7m = pR({
  lastShownTime: () => 0,
  setLastShownTime: () => {}
});
function yDt(e) {
  const t = () => e.isTertiary ? "agent-sidebar-cell-text tertiary" : "agent-sidebar-cell-text",
    n = () => e.isTertiary ? "tertiary" : "",
    i = xr(),
    r = gk(j7m),
    {
      showHover: s,
      hideHover: o,
      hoverWidget: a
    } = SB(500);
  let c, l;
  sn(() => {
    a() && r.setLastShownTime(Date.now());
  });
  const u = () => {
      if (e.onMouseEnter?.(), !c || !l) return;
      const p = l.scrollWidth > l.clientWidth;
      if (!e.hoverContent && !p) return;
      const f = i.workbenchLayoutService.getSideBarPosition() === 0 ? Al.LEFT : Al.RIGHT,
        b = Date.now() - r.lastShownTime() < 500 ? 0 : void 0;
      s({
        content: e.hoverContent ?? e.name,
        target: c,
        appearance: {
          compact: !0
        },
        position: {
          hoverPosition: f
        }
      }, b);
    },
    h = () => {
      o();
    };
  return (() => {
    var p = xzk(),
      g = p.firstChild,
      f = g.firstChild,
      v = f.firstChild,
      b = f.nextSibling,
      y = b.firstChild,
      w = g.nextSibling,
      E = w.firstChild;
    return p.addEventListener("mouseleave", h), p.addEventListener("mouseenter", u), p.addEventListener("contextmenu", x => e.onContextMenu?.(x)), p.addEventListener("dblclick", x => {
      e.onDblClick && (x.preventDefault(), x.stopPropagation(), e.onDblClick());
    }), p.addEventListener("click", x => e.onClick?.(x)), ou(x => {
      c = x, x && e.dragRef && e.dragRef(x);
    }, p), Fe(v, () => e.icon), Fe(f, _e(Dt, {
      get when() {
        return e.hoverIcon;
      },
      get children() {
        var x = wzk();
        return Fe(x, () => e.hoverIcon), x;
      }
    }), null), Fe(y, _e(Dt, {
      get when() {
        return e.isRenaming;
      },
      get fallback() {
        return (() => {
          var x = Azk(),
            A = l;
          return typeof A == "function" ? ou(A, x) : l = x, Fe(x, () => e.name), Dn(() => Ki(x, t())), x;
        })();
      },
      get children() {
        var x = Czk();
        x.addEventListener("mousedown", M => M.stopPropagation()), x.addEventListener("dblclick", M => M.stopPropagation()), x.addEventListener("click", M => M.stopPropagation()), x.addEventListener("blur", () => e.onRenameBlur?.()), x.addEventListener("keydown", M => e.onRenameKeyDown?.(M)), x.addEventListener("input", M => e.onRenameValueChange?.(M.currentTarget.value));
        var A = e.setRenameInputRef;
        return typeof A == "function" ? ou(A, x) : e.setRenameInputRef = x, Dn(() => x.value = e.renameValue ?? ""), x;
      }
    })), Fe(w, _e(Dt, {
      get when() {
        return e.shortcutLabel !== void 0;
      },
      get children() {
        var x = Tzk();
        return Fe(x, () => e.shortcutLabel), x;
      }
    }), E), Fe(w, _e(Dt, {
      get when() {
        return e.trailingIcon;
      },
      get children() {
        var x = Ezk();
        return Fe(x, () => e.trailingIcon), x;
      }
    }), E), Fe(E, () => e.trailingContent), Fe(w, _e(Dt, {
      get when() {
        return e.hoverActions;
      },
      get children() {
        var x = Izk();
        return Fe(x, () => e.hoverActions), x;
      }
    }), null), Dn(x => {
      var A = !!e.dragRef,
        M = e.isSelected ? "true" : "false",
        D = e.isHighlighted ? "true" : "false",
        L = e.showTrailingContentAtRest ? "true" : "false",
        O = e.hoverActions ? "true" : "false",
        F = e.hoverIcon ? "true" : "false",
        H = e.isRenaming ? "true" : "false",
        B = `agent-sidebar-cell-icon ${n()}`;
      return A !== x.e && Bs(p, "draggable", x.e = A), M !== x.t && Bs(p, "data-selected", x.t = M), D !== x.a && Bs(p, "data-highlighted", x.a = D), L !== x.o && Bs(p, "data-trailing-content-at-rest", x.o = L), O !== x.i && Bs(p, "data-has-hover-actions", x.i = O), F !== x.n && Bs(p, "data-has-hover-icon", x.n = F), H !== x.s && Bs(p, "data-renaming", x.s = H), B !== x.h && Ki(f, x.h = B), x;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0,
      s: void 0,
      h: void 0
    }), p;
  })();
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Hf(), ti(), Rb(), ut(), l4(), $N(), ho(), kB(), b_();
var Rzk = Et('<svg class=agent-sidebar-update-button-spinner width=13 height=13 viewBox="0 0 16 16"fill=none aria-hidden=true><circle class=agent-sidebar-update-button-spinner-track cx=8 cy=8 r=6 stroke=currentColor stroke-width=1.5 fill=none></circle><circle class=agent-sidebar-update-button-spinner-fill cx=8 cy=8 r=6 stroke=currentColor stroke-width=1.5 stroke-dasharray="6.03 31.67"stroke-linecap=round fill=none>'),
  Mzk = Et("<button class=agent-sidebar-update-button type=button><span class=agent-sidebar-update-button-label>"),
  Dzk = k(4746, null);
function Pzk(e) {
  return e === void 0 ? Dzk : k(4747, null, e);
}
var Lzk = k(4748, null),
  V7m = k(4749, null),
  q7m = k(4750, null),
  Nzk = 300,
  nFa = To(!1),
  iFa = To(void 0),
  Fei = To(void 0),
  Ozk = To(null, (e, t, n) => {
    const i = e(Fei);
    i !== void 0 && clearTimeout(i), t(nFa, !0), t(Fei, n.armRestartTimer());
  });