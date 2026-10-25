var Yzn = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L) {
    super(), this.instantiationService = e, this.workbenchLayoutService = t, this.layoutService = n, this.viewDescriptorService = i, this.composerDataService = r, this.reactiveStorageService = s, this.viewsService = o, this.terminalService = a, this.editorService = c, this.editorGroupsService = l, this.storageService = u, this.contextKeyService = h, this.workspaceContextService = p, this.composerEventService = g, this.commandService = f, this.configurationService = v, this.backgroundComposerDataService = b, this.appLayoutService = y, this.analyticsService = w, this.voiceInputService = E, this.experimentService = x, this.modelConfigService = A, this.chatEditorGroupService = M, this.embeddedAuxBarEditorPartService = D, this._composerLogService = L, this._inputDelegates = new Map(), this._prevPaneViewVisibility = !1, this._skipReactToLocationOpening = !1, this._cameFromTerminal = !1, this._editors = [], this._composerContainers = [], this._addPillMenuTriggers = new Map(), this._chatEditorGroupToggleChain = Promise.resolve(), this._lastShownTimestamps = new Map(), this._onDidHide = this._register(new be()), this.onDidHide = this._onDidHide.event, this._onAddPillMenuTriggerChanged = this._register(new be()), this.onAddPillMenuTriggerChanged = this._onAddPillMenuTriggerChanged.event, this._onTriggerModeMenu = this._register(new be()), this.onTriggerModeMenu = this._onTriggerModeMenu.event, this._onTriggerModelToggle = this._register(new be()), this.onTriggerModelToggle = this._onTriggerModelToggle.event, this._onTriggerAddContextMenu = this._register(new be()), this.onTriggerAddContextMenu = this._onTriggerAddContextMenu.event, this._onDidChangeComposerEditorPin = this._register(new be()), this.onDidChangeComposerEditorPin = this._onDidChangeComposerEditorPin.event, this._syncingStickyFromStorage = !1, this._composerIdToLocation = new Map(), this._skipUnregisterEditor = new Set(), this._didOpenReviewChangesForSelectedComposer = !1, this._reactivePrimaryBarLocation = "left", this._onReactivePrimaryBarLocationChange = this._register(new be()), this.onReactivePrimaryBarLocationChange = this._onReactivePrimaryBarLocationChange.event, this._composerIdToDisposables = this._register(new fo()), this._groupTracker = this._register(new yHS({
      syncComposerEditorsInGroup: Z => this.syncComposerEditorsInGroup(Z),
      registerEditor: (Z, X) => this.registerEditor(Z, X),
      deregisterEditor: (Z, X) => this.deregisterEditor(Z, X),
      syncPinnedStorageFromEditorSticky: (Z, X) => this.syncPinnedStorageFromEditorSticky(Z, X),
      onGroupWillDispose: Z => {
        this._editors = this._editors.filter(X => X.groupId !== Z);
      }
    })), this._embeddedPartAddGroupListener = this._register(new on()), this._onRevealFindWidget = this._register(new be()), this.onRevealFindWidget = this._onRevealFindWidget.event, this._onHideFindWidget = this._register(new be()), this.onHideFindWidget = this._onHideFindWidget.event, this._onFindNext = this._register(new be()), this.onFindNext = this._onFindNext.event, this._onFindPrevious = this._register(new be()), this.onFindPrevious = this._onFindPrevious.event, this._findWidgetVisibility = new Map(), this._onModelConfirmationChanged = this._register(new be()), this.onModelConfirmationChanged = this._onModelConfirmationChanged.event, this._modelConfirmationStates = new Map();
    const O = "workbench.sideBar.location",
      F = this.configurationService.getValue(O);
    this._reactivePrimaryBarLocation = F === "left" ? "left" : "right", this._register(this.configurationService.onDidChangeConfiguration(Z => {
      if (Z.affectsConfiguration(O)) {
        const X = this.configurationService.getValue(O);
        this.toggleReactivePrimaryBarLocation(X === "left" ? "left" : "right");
      }
    })), this._register(this.onDidHide(({
      composerId: Z
    }) => {
      const X = this.composerDataService.getHandleIfLoaded(Z);
      X && this.composerDataService.updateComposerData(X, {
        lastFocusedBubbleId: void 0,
        selectedBubbleId: void 0,
        editingBubbleId: void 0
      });
    })), this._register(this.editorGroupsService.onDidAddGroup(Z => {
      this._groupTracker.track(Z);
    })), this._register(this.embeddedAuxBarEditorPartService.onDidCreate(Z => {
      this.registerEmbeddedPartGroups(Z);
    }));
    const H = this.embeddedAuxBarEditorPartService.getPart();
    H && this.registerEmbeddedPartGroups(H), this._register(this.storageService.onDidChangeValue(1, eLn, this._store)(() => {
      this.syncStickyTabsFromPinnedStorage(), this._onDidChangeComposerEditorPin.fire();
    })), this.syncStickyTabsFromPinnedStorage();
    const B = async () => {
      if (await this.composerDataService.whenInitialComposerDataLoaded(), this.isBackgroundComposer) {
        const de = this.backgroundComposerDataService.bcIdForThisWindow();
        if (de) {
          const pe = await this.createComposerForBcIdIfNeeded(de);
          if (pe) {
            const fe = this.composerDataService.selectedComposerIds;
            this.composerDataService.setAllComposersData("selectedComposerIds", [pe]), this.composerDataService.setAllComposersData("lastFocusedComposerIds", [pe]);
            for (const me of fe) me !== pe && this.close(me);
          }
        }
      }
      const X = this.composerDataService.selectedComposerIds.filter(de => this.getComposerLocation(de) === "pane").filter(de => !this.isComposerOpenInRegularEditorGroup(de));
      if (aI(this.storageService, this.experimentService)) {
        if (this.composerDataService.selectedComposerIds.length === 0) {
          this.closeComposerPanePart();
          return;
        }
        if (!this.workbenchLayoutService.isVisible("workbench.parts.auxiliarybar")) return;
        this.workbenchLayoutService.setPartHidden(!1, "workbench.parts.auxiliarybar");
        const fe = this.getOrderedSelectedComposerIds().filter(me => !this.isComposerOpenInRegularEditorGroup(me));
        fe.length > 0 && (await this.showAllOpenComposersInEditor(fe, {
          restorePreviouslySelected: !1
        }));
        return;
      }
      if (X.length === 0 && this.defaultLocation === "editor") {
        this.closeComposerPanePart();
        return;
      }
      const Q = new Set(),
        te = this.storageService.get(qne.initialViewContainersKey, 1, "[]");
      try {
        const de = JSON.parse(te);
        for (const pe of de) this.isComposerContainer(pe) && Q.add(pe);
      } catch {}
      const ee = new Set();
      let ne = 0;
      for (const de of Q) {
        if (!this.isComposerContainer(de)) continue;
        if (ne >= X.length) break;
        const pe = X[ne];
        ne++, this.registerContainerAndViewIfNotAlready(pe, de), ee.add(pe);
      }
      const oe = X.filter(de => !ee.has(de));
      for (let de = 0; de < oe.length; de++) this.registerContainerAndViewIfNotAlready(oe[de]);
      const ce = this.isComposerPanePartVisible(),
        le = this.workspaceContextService.getWorkbenchState(),
        ue = this.composerDataService.selectedComposerIdIfAvailable;
      ue !== void 0 && ce && (this.isBackgroundComposer || le !== 1) && this.showAndFocus(ue, {
        skipFocus: !0
      });
    };
    for (const Z of this.composerDataService.selectedComposerIds) this.setComposerLocation(Z, this.defaultLocation);
    const G = async () => {
      try {
        for (const X of this.editorGroupsService.getGroups(0)) this._groupTracker.track(X);
        const Z = this.embeddedAuxBarEditorPartService.getPart();
        if (Z) for (const X of Z.groups) this._groupTracker.track(X);
        await this.editorGroupsService.whenRestored;
        for (const X of this.editorGroupsService.getGroups(0)) this.syncComposerEditorsInGroup(X);
        if (Z) for (const X of Z.groups) this.syncComposerEditorsInGroup(X);
        await B(), this.setupInitialVisibilityHandling();
      } catch (Z) {
        this._composerLogService.error("[ComposerViewsService.setupFunc] Error:", Z);
      } finally {
        this.composerEventService.fireDidComposerViewsServiceFinishInitializing();
      }
    };
    if (this.editorGroupsService.mainPart.isReady) G();else {
      const Z = this.editorGroupsService.mainPart.onDidLayout(() => {
        Z.dispose(), G();
      });
    }
    this._register(this.editorGroupsService.onDidAddGroup(Z => {
      this._groupTracker.track(Z);
    })), this._register(this.editorGroupsService.onDidActivateGroup(Z => {
      this._groupTracker.track(Z);
    }));
    const j = Z => {
      const X = this.viewDescriptorService.getViewContainerById(Z);
      if (!X) return;
      const K = this.viewDescriptorService.getViewContainerLocation(X);
      K !== null && K !== 2 && this.viewDescriptorService.moveViewContainerToLocation(X, 2);
    };
    this._register(this.viewDescriptorService.onDidChangeContainerLocation(({
      viewContainer: Z,
      from: X,
      to: K
    }) => {
      this.isComposerContainer(Z.id) && j(Z.id);
    })), j(cue);
    const q = () => {
      const Z = this.composerDataService.selectedComposerIds,
        X = this.composerDataService.loadedComposers.ids;
      return Z.filter(K => X.includes(K));
    };
    this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => q()],
      onChange: ({
        deps: [Z]
      }) => {
        for (const X of Z) this._composerIdToDisposables.has(X) || this._composerIdToDisposables.set(X, this.setupOnDispose(X));
        for (const X of this._composerIdToDisposables.keys()) Z.includes(X) || this._composerIdToDisposables.deleteAndDispose(X);
      },
      runNowToo: !0
    })), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => this.composerDataService.selectedComposerIdIfAvailable],
      onChange: ({
        deps: Z,
        prevDeps: X
      }) => {
        const [K] = Z,
          [Q] = X ?? [];
        K !== Q && (this._didOpenReviewChangesForSelectedComposer = !1, this.voiceInputService.getState().status === "recording" && this.voiceInputService.stop());
      },
      runNowToo: !1
    })), this._focusedViewContextKey = bT.bindTo(this.contextKeyService), this._composerIsBackgroundModeContextKey = udh.bindTo(this.contextKeyService), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => this.composerDataService.selectedComposerIdIfAvailable, () => {
        const Z = this.composerDataService.selectedComposerIdIfAvailable;
        return Z === void 0 ? void 0 : this.composerDataService.getComposerDataIfLoaded(Z)?.createdFromBackgroundAgent?.bcId;
      }],
      onChange: ({
        deps: Z
      }) => {
        const [, X] = Z,
          K = !!X;
        this._composerIsBackgroundModeContextKey?.set(K);
      },
      runNowToo: !0
    })), this._register(this.editorService.onDidActiveEditorChange(() => {
      this.activeEditorHasTextFocus() && this._focusedViewContextKey?.reset();
    })), this._register(this.workspaceContextService.onDidChangeWorkbenchState(() => {
      B();
    }));
    const z = Z => {
      Z.key === "cursor/unifiedAppLayout" && B();
    };
    this._register(this.storageService.onDidChangeValue(-1, "cursor/unifiedAppLayout", this._store)(z));
    const Y = () => {
      const Z = aI(this.storageService, this.experimentService),
        X = this.defaultLocation,
        K = this.composerDataService.selectedComposerIds;
      for (const Q of K) this.setComposerLocation(Q, X);
      this._chatEditorGroupToggleChain = this._chatEditorGroupToggleChain.catch(() => {}).then(() => this.runChatEditorGroupToggleMigration(Z, B));
    };
    this._register(this.storageService.onDidChangeValue(-1, "cursor/chatEditorGroupEnabled", this._store)(Y)), this._register(_xt(Y));
  }
  get didOpenReviewChangesForSelectedComposer() {
    return this._didOpenReviewChangesForSelectedComposer;
  }
  markReviewChangesOpenedForSelectedComposer() {
    this._didOpenReviewChangesForSelectedComposer = !0;
  }
  get isBackgroundComposer() {
    return this.backgroundComposerDataService.bcIdForThisWindow() !== void 0;
  }
  get defaultLocation() {
    return aI(this.storageService, this.experimentService) ? "editor" : e5u;
  }
  getDefaultLocation() {
    return this.defaultLocation;
  }
  get reactivePrimaryBarLocation() {
    return this._reactivePrimaryBarLocation;
  }
  shouldSkipComposerFocus(e) {
    return e?.skipFocus ?? (e?.skipFocusIfEditorHasFocus === !0 && this.activeEditorHasTextFocus());
  }
  setupOnDispose(e) {
    const t = en(() => {
        this._inputDelegates.get(e) && this._inputDelegates.delete(e);
      }),
      n = en(() => {
        this.closePaneView(e);
      }),
      i = new We();
    return i.add(t), i.add(n), i;
  }
  setupInitialVisibilityHandling() {
    const e = Rh(this.storageService, "needsComposerInitialOpening"),
      t = this.composerDataService.selectedComposerIdIfAvailable;
    e.get() && this.workspaceContextService.getWorkbenchState() !== 1 && !this.isBackgroundComposer && t && (this.isShowing(t) || this.showAndFocus(t, {
      skipFocusIfEditorHasFocus: !0,
      view: "pane"
    }), e.set(!1, void 0)), e.dispose();
  }
  triggerScrollToBottom(e) {
    queueMicrotask(() => {
      const t = this.composerDataService.getHandleIfLoaded(e.composerId);
      t === e && this.composerDataService.updateComposerDataSetStore(t, n => {
        n("scrollToBottomTrigger", Date.now());
      });
    });
  }
  getComposerPanePartLocation() {
    return "workbench.parts.auxiliarybar";
  }
  isComposerPanePartVisible() {
    const e = this.getComposerPanePartLocation();
    return e ? this.workbenchLayoutService.isVisible(e) : !1;
  }
  ensureComposerSelected(e) {
    if (this.composerDataService.selectedComposerIds.includes(e)) return;
    const t = this.getMaxSelectedComposers();
    this.composerDataService.setAllComposersData("selectedComposerIds", n => {
      const i = (n ?? []).filter(l => l !== e),
        r = [...i, e];
      if (r.length <= t) return r;
      const s = new Set();
      for (const l of i) this.getComposerLocation(l) === "pane" && s.add(l);
      const o = i.filter(l => !s.has(l)),
        a = t - 1 - s.size,
        c = a > 0 ? o.slice(-a) : [];
      return [...s, ...c, e];
    });
  }
  getMaxSelectedComposers() {
    return aI(this.storageService, this.experimentService) ? Number.MAX_SAFE_INTEGER : bYs;
  }
  isSubagentComposer(e) {
    const t = this.composerDataService.getComposerDataIfLoaded(e);
    if (t !== void 0 && o7(t)) return !0;
    const n = this.composerDataService.allComposersData.allComposers.find(i => i.composerId === e);
    return n !== void 0 && o7(n);
  }
  async showAndFocus(e, t) {
    if (this._lastShownTimestamps.set(e, Date.now()), !e) return;
    let n = this.composerDataService.selectedComposerIds.includes(e);
    if (n || (this.ensureComposerSelected(e), n = this.composerDataService.selectedComposerIds.includes(e)), !n) {
      await this.close(e);
      return;
    }
    const i = this.terminalService.getActiveInstance()?.hasFocus ?? !1,
      r = this.activeEditorHasTextFocus();
    (i || r) && (this._cameFromTerminal = i);
    let s = t?.view ?? this.getComposerLocation(e);
    this.isSubagentComposer(e) && (s = "editor");
    const o = s,
      a = aI(this.storageService, this.experimentService);
    if (s === "pane" && a && (s = "editor"), t?.skipShowAndFocus) {
      this.setComposerLocation(e, s);
      return;
    }
    this.isShowing(e) && this.getComposerLocation(e) !== s && (this.getComposerLocation(e) === "editor" && this._skipUnregisterEditor.add(e), await this.close(e)), this.getComposerLocation(e) !== s && (this._skipReactToLocationOpening = !0, this.setComposerLocation(e, s));
    const c = this.shouldSkipComposerFocus(t);
    switch (s) {
      case "pane":
        {
          await this.openAsPaneView(e, c);
          break;
        }
      case "editor":
        {
          await this.openAsEditorView(e, t?.targetGroup, {
            transient: t?.transient
          });
          break;
        }
    }
    c || this.focus(e, t?.focusMainInputBox);
  }
  hideAndBlur(e) {
    this.hide(e), this.blur(e);
  }
  hide(e, t) {
    switch (t = t ?? this.getComposerLocation(e), t) {
      case "pane":
        this.closeComposerPanePart();
        break;
      case "editor":
        this.closeEditorViews(e);
        break;
    }
    this._onDidHide.fire({
      composerId: e
    });
  }
  async close(e) {
    switch (this.getComposerLocation(e)) {
      case "pane":
        this.closePaneView(e);
        break;
      case "editor":
        await this.closeEditorViews(e);
        break;
    }
  }
  focus(e, t, n) {
    const i = this.composerDataService.getComposerDataIfLoaded(e);
    if (i?.createdFromBackgroundAgent?.bcId && i.createdFromBackgroundAgent.shouldStreamMessages === !0) {
      this.backgroundComposerDataService.focusBackgroundComposerFollowUp();
      return;
    }
    const r = this.composerDataService.resolveComposerIdToSelected(e);
    t ? this.getInputDelegate(r).focus(void 0, void 0, n) : this.getLastFocusedInputDelegate(r).focus(void 0, void 0, n);
  }
  blur(e, t) {
    if (this.getLastFocusedInputDelegate(e).getRef()?.blur(), t?.restoreFocus ?? !0) if (this._cameFromTerminal) this._cameFromTerminal = !1, this.terminalService.focusActiveInstance();else {
      const i = this.getEditorGroupForComposer(e);
      i !== void 0 && this.chatEditorGroupService.getChatEditorGroupById(i.id) !== void 0 ? (this.editorGroupsService.mainPart.getGroups(1).find(a => a.count > 0) ?? this.editorGroupsService.mainPart.activeGroup).focus() : this.editorService.activeEditorPane?.focus();
    }
  }
  setComposerLocation(e, t) {
    this.isSubagentComposer(e) && t === "pane" && (t = "editor"), this._composerIdToLocation.set(e, t);
  }
  getComposerLocation(e) {
    return this._composerIdToLocation.get(e) ?? this.defaultLocation;
  }
  isShowing(e, t) {
    const n = this.composerDataService.getHandleIfLoaded(e);
    if (!(n ? this.composerDataService.getComposerData(n) : void 0)) return !1;
    switch (t = t ?? this.getComposerLocation(e), t) {
      case "pane":
        return this.isComposerPanePartVisible();
      case "editor":
        return this.getEditors(e).length > 0;
      default:
        throw new Error(`Invalid location: ${t}`);
    }
  }
  isShowingNonCurrentLocation(e) {
    const t = this.getComposerLocation(e);
    return ["pane", "editor"].filter(i => i !== t).filter(i => this.isShowing(e, i));
  }
  wasRecentlyShown(e) {
    const t = this._lastShownTimestamps.get(e);
    return t === void 0 ? !1 : Date.now() - t < Yzn.RECENTLY_SHOWN_THRESHOLD_MS;
  }
  closeComposerPanePart() {
    const e = this.getComposerPanePartLocation();
    if (e) {
      this.workbenchLayoutService.setPartHidden(!0, e);
      try {
        this.analyticsService.trackEvent("ai_pane.closed", {
          source: "other"
        }), this.analyticsService.trackEvent("ai_pane.state_changed", {
          isOpen: !1,
          source: "other"
        });
      } catch {}
      this._focusedViewContextKey.reset();
    }
  }
  getLastFocusedInputDelegate(e) {
    const t = this.getOrCreateDelegates(e),
      n = this.composerDataService.getHandleIfLoaded(e),
      i = n ? this.composerDataService.getComposerData(n) : void 0;
    return i?.lastFocusedBubbleId === void 0 || i?.editingBubbleId === void 0 ? t.main : t.secondary;
  }
  getInputDelegate(e) {
    return this.getOrCreateDelegates(e).main;
  }
  getPrevEditingBubbleInputDelegate(e) {
    return this.getOrCreateDelegates(e).secondary;
  }
  createEditorInput(e) {
    if (this.experimentService.checkFeatureGate("composer_reuse_editor_input", {
      disableExposureLog: !1
    })) {
      const t = Ae.from({
        scheme: ft.composer,
        path: e
      });
      for (const {
        editor: n
      } of this.editorService.findEditors(t)) if (n instanceof eS && !n.isDisposed()) return n;
    }
    return this.instantiationService.createInstance(eS, e);
  }
  getEditorGroupForComposer(e) {
    const t = this.editorGroupsService.activeGroup;
    if (t?.activeEditor instanceof eS && t.activeEditor.composerId === e) return t;
    for (const n of this.getEditors(e)) {
      const i = this.editorGroupsService.getGroup(n.groupId) ?? this.chatEditorGroupService.getChatEditorGroupById(n.groupId);
      if (i) return i;
    }
  }
  pinComposerEditor(e, t) {
    const n = this.getEditorGroupForComposer(e);
    if (!n) return;
    const i = this.findComposerEditorInput(n, e);
    i && (n.isPinned(i) || n.pinEditor(i));
  }
  pinComposerToSidebar(e) {
    this.addComposerToPinnedStorage(e);
  }
  unpinComposerEditor(e) {
    this.removeComposerFromPinnedStorage(e);
  }
  isComposerEditorPinned(e) {
    return K1e(this.storageService).includes(e);
  }
  findComposerEditorInput(e, t) {
    return e.editors.find(n => n instanceof eS && n.composerId === t);
  }
  getPinnedComposerEditorIds() {
    return K1e(this.storageService);
  }
  addComposerToPinnedStorage(e) {
    const t = K1e(this.storageService);
    return t.includes(e) ? !0 : G8v(t, {
      allComposers: this.composerDataService.allComposersData.allComposers || [],
      backgroundComposers: this.backgroundComposerDataService.data.backgroundComposers || []
    }) >= hBu ? !1 : (q$i(this.storageService, [...t, e]), !0);
  }
  removeComposerFromPinnedStorage(e) {
    const t = K1e(this.storageService);
    t.includes(e) && q$i(this.storageService, t.filter(n => n !== e));
  }
  syncStickyTabsFromPinnedStorage() {
    const e = new Set(K1e(this.storageService));
    this._syncingStickyFromStorage = !0;
    try {
      for (const t of this.getTrackedComposerEditorGroups()) for (const n of t.editors) {
        if (n.typeId !== eS.ID) continue;
        const i = n.resource?.path;
        if (!i) continue;
        const r = e.has(i),
          s = t.isSticky(n);
        r && !s ? t.stickEditor(n) : !r && s && t.unstickEditor(n);
      }
    } finally {
      this._syncingStickyFromStorage = !1;
    }
  }
  getTrackedComposerEditorGroups() {
    const e = [],
      t = new Set(),
      n = this.embeddedAuxBarEditorPartService.getPart();
    if (n) for (const i of n.groups) t.has(i.id) || (t.add(i.id), e.push(i));
    for (const i of this._groupTracker.groupIds()) {
      if (t.has(i)) continue;
      const r = this.resolveEditorGroup(i);
      r && (t.add(i), e.push(r));
    }
    return e;
  }
  syncPinnedStorageFromEditorSticky(e, t) {
    if (this._syncingStickyFromStorage) return;
    const n = t.resource?.path;
    if (n) {
      if (e.isSticky(t)) {
        if (!this.addComposerToPinnedStorage(n)) {
          this._syncingStickyFromStorage = !0;
          try {
            e.unstickEditor(t);
          } finally {
            this._syncingStickyFromStorage = !1;
          }
        }
      } else this.removeComposerFromPinnedStorage(n);
      this._onDidChangeComposerEditorPin.fire();
    }
  }
  async openAsEditorView(e, t, n) {
    const i = this.getEditors(e),
      r = n?.transient ? {
        transient: !0
      } : {
        pinned: !0
      };
    if (i.length > 0) {
      const a = i[0].groupId,
        c = this.chatEditorGroupService.getChatEditorGroupById(a),
        l = this.editorGroupsService.getGroup(a) ?? c;
      if (l) {
        if (t && l.id !== t.id) {
          await t.openEditor(this.createEditorInput(e), r);
          return;
        }
        c && !this.workbenchLayoutService.isVisible("workbench.parts.auxiliarybar") && this.workbenchLayoutService.setPartHidden(!1, "workbench.parts.auxiliarybar"), await l.openEditor(this.createEditorInput(e), r);
        return;
      } else this._editors = this._editors.filter(u => u.groupId !== a);
    }
    if (aI(this.storageService, this.experimentService)) {
      if (t) {
        await t.openEditor(this.createEditorInput(e), r);
        return;
      }
      this.workbenchLayoutService.isVisible("workbench.parts.auxiliarybar") || this.workbenchLayoutService.setPartHidden(!1, "workbench.parts.auxiliarybar");
      try {
        await this.chatEditorGroupService.getOrCreateChatEditorGroup().openEditor(this.createEditorInput(e), r), setTimeout(() => {
          this.workbenchLayoutService.layout(), this.chatEditorGroupService.forceEmbeddedPartLayout(), rn.requestAnimationFrame(() => {
            this.workbenchLayoutService.layout(), this.chatEditorGroupService.forceEmbeddedPartLayout();
          });
        }, 50);
      } catch (a) {
        throw a;
      }
      return;
    }
    let o = t;
    if (!o) {
      const a = this.composerDataService.getLastFocusedComposerIds().filter(c => this.getComposerLocation(c) === "editor" && c !== e);
      if (a.length > 0) {
        const c = a[0];
        if (this.getComposerLocation(c) === "editor") {
          const l = this.getEditors(c);
          l.length > 0 && (o = this.editorGroupsService.getGroup(l[0].groupId));
        }
      }
    }
    o || (o = this.editorGroupsService.activeGroup), await this.editorService?.openEditor(this.createEditorInput(e), r, o);
  }
  closeEditorViews(e, t) {
    const n = t ?? [...this.getEditors(e)];
    return this._editors = this._editors.filter(i => !n.some(r => r.groupId === i.groupId && r.composerId === i.composerId)), Promise.all(n.map(({
      groupId: i,
      composerId: r
    }) => {
      const s = this.resolveEditorGroup(i);
      if (!s) return;
      const o = this.findComposerEditorInput(s, r);
      return o ? s.closeEditor(o) : void 0;
    }));
  }
  registerEditor(e, t) {
    if (this.getComposerLocation(t) !== "editor" && this.setComposerLocation(t, "editor"), this.ensureComposerSelected(t), !this._groupTracker.has(e)) {
      const n = this.resolveEditorGroup(e);
      n && this._groupTracker.track(n);
    }
    this.getEditors(t).some(n => n.groupId === e && n.composerId === t) || this._editors.push({
      groupId: e,
      composerId: t
    }), this.closeEditorViews(t, this.getEditors(t).filter(n => n.groupId !== e));
  }
  deregisterEditor(e, t) {
    this._editors = this._editors.filter(r => !(r.groupId === e && r.composerId === t));
    const n = this._editors.filter(r => r.composerId === t),
      i = this.composerDataService.selectedComposerIds.includes(t) && n.length === 0;
    this._skipUnregisterEditor.has(t) ? this._skipUnregisterEditor.delete(t) : (this.instantiationService.invokeFunction(r => {
      r.get(Hh).notifyComposerClosed(t, "user_close");
    }), i && setTimeout(() => {
      this._editors.some(r => r.composerId === t) || (this.composerDataService.setAllComposersData("selectedComposerIds", r => r.includes(t) ? r.filter(s => s !== t) : r), this.setComposerLocation(t, this.defaultLocation));
    }, 50));
  }
  resolveEditorGroup(e) {
    return this.editorGroupsService.getGroup(e) ?? this.chatEditorGroupService.getChatEditorGroupById(e);
  }
  registerEmbeddedPartGroups(e) {
    for (const t of e.groups) this._groupTracker.track(t);
    this._embeddedPartAddGroupListener.value = e.onDidAddGroup(t => {
      this._groupTracker.track(t);
    });
  }
  syncComposerEditorsInGroup(e) {
    const t = new Set(K1e(this.storageService));
    this._syncingStickyFromStorage = !0;
    try {
      for (const n of e.editors) {
        if (n.typeId !== eS.ID) continue;
        const i = n.resource?.path;
        if (!i) continue;
        this.registerEditor(e.id, i);
        const r = t.has(i),
          s = e.isSticky(n);
        r && !s ? e.stickEditor(n) : !r && s && e.unstickEditor(n);
      }
    } finally {
      this._syncingStickyFromStorage = !1;
    }
  }
  isComposerOpenInRegularEditorGroup(e) {
    return this.editorGroupsService.getGroups(1).some(t => t.editors.some(n => n instanceof eS && n.composerId === e));
  }
  focusPrevBubble(e) {
    this.getPrevEditingBubbleInputDelegate(e).focus();
  }
  isFocused(e) {
    return !!this.getInputDelegate(e).isFocused();
  }
  activeEditorHasTextFocus() {
    return this.editorService.activeTextEditorControl?.hasTextFocus() ?? !1;
  }
  isPrevBubbleFocused(e) {
    return !!this.getPrevEditingBubbleInputDelegate(e).isFocused();
  }
  dispose() {
    super.dispose(), this._solidAlwaysComponentsDisposable?.dispose(), this._composerContainers = [];
  }
  getDebugInfo() {
    return {
      solidAlwaysComponentsDisposable: this._solidAlwaysComponentsDisposable,
      inputDelegates: Array.from(this._inputDelegates.entries()).map(([e, t]) => ({
        id: e,
        main: t.main,
        secondary: t.secondary
      })),
      prevPaneViewVisibility: this._prevPaneViewVisibility,
      skipReactToLocationOpening: this._skipReactToLocationOpening,
      cameFromTerminal: this._cameFromTerminal,
      editors: this._editors,
      trackedGroups: Array.from(this._groupTracker.groupIds()),
      skipUnregisterEditor: this._skipUnregisterEditor,
      composerContainers: this._composerContainers.map(e => e.id)
    };
  }
  getOrderedSelectedComposerIds() {
    const e = this.composerDataService.selectedComposerIds,
      t = e.filter(l => this.getComposerLocation(l) === "pane"),
      n = new Map();
    for (const l of t) {
      const u = this.getContainerId(l);
      if (!u) continue;
      const h = this._composerContainers.find(p => p.id === u);
      h && n.set(l, {
        composerId: l,
        order: h.order ?? 0
      });
    }
    const i = Array.from(n.values()).sort((l, u) => l.order - u.order).map(l => l.composerId),
      r = e.filter(l => this.getComposerLocation(l) === "editor"),
      s = new Map();
    this.editorGroupsService.getGroups(0).forEach((l, u) => s.set(l.id, u));
    const o = [];
    for (const l of r) {
      const u = this.getEditors(l);
      if (u.length === 0) continue;
      const h = u[0].groupId,
        p = this.editorGroupsService.getGroup(h);
      if (!p) continue;
      const g = p.editors.findIndex(v => v.typeId === eS.ID && v.resource?.path === l),
        f = s.get(h) ?? Number.MAX_SAFE_INTEGER;
      o.push({
        composerId: l,
        groupIdx: f,
        editorIdx: g === -1 ? Number.MAX_SAFE_INTEGER : g
      });
    }
    const a = o.sort((l, u) => l.groupIdx - u.groupIdx || l.editorIdx - u.editorIdx).map(l => l.composerId),
      c = e.filter(l => !i.includes(l) && !a.includes(l));
    return [...i, ...a, ...c];
  }
  async showAllOpenComposersInEditor(e = this.getOrderedSelectedComposerIds(), t) {
    if (e.length === 0) return;
    let n;
    const i = t?.restorePreviouslySelected === !1 ? void 0 : this.composerDataService.selectedComposerId;
    for (const r of e) {
      const s = this.getEditorGroupForComposer(r);
      await this.showAndFocus(r, {
        skipFocus: !0,
        view: "editor",
        targetGroup: s ?? n
      }), n || (n = this.getEditorGroupForComposer(r));
    }
    i && (await this.showAndFocus(i, {
      skipFocus: !0,
      view: "editor"
    }));
  }
  async runChatEditorGroupToggleMigration(e, t) {
    if (await new Promise(n => queueMicrotask(n)), e) {
      await t();
      return;
    }
    this.chatEditorGroupService.disposeEmbeddedPart(), this.pruneStaleEditorTracking(), await new Promise(n => queueMicrotask(n)), await t();
  }
  pruneStaleEditorTracking() {
    const e = t => this.editorGroupsService.getGroup(t) !== void 0 || this.chatEditorGroupService.getChatEditorGroupById(t) !== void 0;
    this._editors = this._editors.filter(t => e(t.groupId));
    for (const t of Array.from(this._groupTracker.groupIds())) e(t) || this._groupTracker.release(t);
  }
  getOrCreateDelegates(e) {
    let t = e,
      n = this._inputDelegates.get(t);
    return n || (n = {
      main: new hbe(),
      secondary: new hbe()
    }, this._inputDelegates.set(t, n)), n;
  }
  getEditors(e) {
    return this._editors.filter(t => t.composerId === e);
  }
  getViewPaneId(e) {
    return `${gA}.${e}`;
  }
  getViewContainerId() {
    return `${cue}.${zn()}`;
  }
  getContainerIdUuid(e) {
    return e.match(new RegExp(`^${cue}.*\\.(.+)$`))?.[1];
  }
  createAdditionalComposerViewContainer(e, t) {
    e = e ?? this.getViewContainerId();
    const n = this.getContainerIdUuid(e),
      i = this._composerContainers.length === 0,
      r = yn.as(Am.ViewContainersRegistry).registerViewContainer({
        id: e,
        title: {
          original: t ?? zYs,
          value: t ?? zYs
        },
        icon: KYs,
        ctorDescriptor: new uc(s7, [e, {
          mergeViewWithContainerWhenSingleView: !0
        }]),
        storageId: `${LBu}${n ? `.${n}` : ""}`,
        hideIfEmpty: !0,
        rejectAddedViews: !0,
        order: Math.max(0, ...this._composerContainers.map(s => s.order ?? 0)) + 1
      }, 2, {
        isDefault: i
      });
    return this._composerContainers.push(r), r;
  }
  createAdditionalComposerViewDescriptor(e) {
    const t = this.composerDataService.getComposerTitle(e);
    return {
      id: this.getViewPaneId(e),
      name: {
        original: t,
        value: t
      },
      containerIcon: KYs,
      ctorDescriptor: new uc(Bva, [e]),
      hideByDefault: !1,
      canToggleVisibility: !0,
      canMoveView: !1,
      collapsed: !1
    };
  }
  registerContainerAndViewIfNotAlready(e, t) {
    const n = this._composerContainers.find(a => yn.as(Am.ViewsRegistry).getViews(a).some(l => l.id === this.getViewPaneId(e)));
    if (n) return n;
    const i = this.composerDataService.getComposerTitle(e),
      r = this.createAdditionalComposerViewContainer(t, i),
      s = this.createAdditionalComposerViewDescriptor(e),
      o = yn.as(Am.ViewContainersRegistry);
    return yn.as(Am.ViewsRegistry).registerViews([s], r), o.registerViewContainerDeletion(r.id, () => {
      const a = this.composerDataService.getComposerIdFromViewContainer(r);
      a && this.commandService.executeCommand(vWt, a);
    }), r;
  }
  async createComposerForBcIdIfNeeded(e) {
    const t = this.composerDataService.scanAllComposersForBackgroundAgentId(e);
    if (t) return t;
    const n = this.backgroundComposerDataService.data.backgroundComposers.find(c => c.bcId === e),
      i = n?.name || n?.branchName || sNe,
      r = n?.modelDetails;
    let s = n?.kickoffMessageId;
    if (s === void 0 && n?.agentSessionId) {
      const c = this.composerDataService.allComposersData.allComposers?.find(l => l.agentSessionId === n.agentSessionId && l.createdFromBackgroundAgent?.kickoffMessageId !== void 0);
      c?.createdFromBackgroundAgent?.kickoffMessageId !== void 0 && (s = c.createdFromBackgroundAgent.kickoffMessageId);
    }
    const a = await this.instantiationService.invokeFunction(c => c.get(Hh)).createComposer({
      unifiedMode: "agent",
      openInNewTab: !1,
      skipSelect: !0,
      partialState: {
        createdFromBackgroundAgent: {
          bcId: e,
          shouldStreamMessages: !0,
          kickoffMessageId: s
        },
        name: i,
        ...(r && {
          modelDetails: r
        }),
        createdAt: n?.createdAt,
        lastUpdatedAt: n?.updatedAt ?? n?.createdAt,
        isSpec: !1,
        subagentInfo: void 0
      }
    });
    return a && r && this.modelConfigService.setModelConfigForComposer(a.weakHandle, {
      modelName: r.modelName ?? "default",
      maxMode: r.maxMode ?? !1
    }), a?.composerId;
  }
  async openAsPaneView(e, t) {
    this.registerContainerAndViewIfNotAlready(e), await this.viewsService.openView(this.getViewPaneId(e), !t);
  }
  deregisterContainerAndViews(e) {
    const t = yn.as(Am.ViewsRegistry),
      n = yn.as(Am.ViewContainersRegistry),
      i = t.getViews(e);
    i.length > 0 && t.deregisterViews(i, e), n.deregisterViewContainer(e);
  }
  getContainerId(e) {
    return this._composerContainers.find(t => yn.as(Am.ViewsRegistry).getViews(t).some(i => i.id === this.getViewPaneId(e)))?.id;
  }
  updateComposerTitle(e, t) {
    const n = this.getContainerId(e);
    n && this.viewDescriptorService.updateContainerTitle(n, t);
  }
  closePaneView(e) {
    const t = this._composerContainers.findIndex(n => yn.as(Am.ViewsRegistry).getViews(n).some(r => r.id === this.getViewPaneId(e)));
    if (t !== -1) {
      const n = this._composerContainers[t],
        r = yn.as(Am.ViewsRegistry).getViews(n),
        s = this._focusedViewContextKey.get();
      s && r.some(a => a.id === s) && this._focusedViewContextKey.reset(), yn.as(Am.ViewContainersRegistry).deregisterViewContainerDeletion(n.id), this.deregisterContainerAndViews(n), this._composerContainers.splice(t, 1);
    }
  }
  swapComposerPaneView(e, t) {
    const n = this._composerContainers.findIndex(i => yn.as(Am.ViewsRegistry).getViews(i).some(s => s.id === this.getViewPaneId(e)));
    if (n !== -1) {
      const i = this._composerContainers[n],
        r = yn.as(Am.ViewsRegistry),
        s = r.getView(this.getViewPaneId(e));
      if (s) {
        const o = this.createAdditionalComposerViewDescriptor(t);
        r.registerViews([o], i), r.deregisterViews([s], i), this.viewDescriptorService.updateContainerTitle(i.id, this.composerDataService.getComposerTitle(t)), this.updateContainerStatus(i.id, void 0), this.setComposerLocation(t, "pane");
      }
    }
  }
  swapComposerEditorView(e, t) {
    const n = this.getEditors(e);
    if (n.length === 0) return;
    const i = this.createEditorInput(t);
    for (const {
      groupId: r
    } of n) {
      const s = this.editorGroupsService.getGroup(r);
      if (s) {
        const o = this.createEditorInput(e);
        s.replaceEditors([{
          editor: o,
          replacement: i,
          options: {
            pinned: !0
          }
        }]);
      }
    }
    this._editors = this._editors.map(r => r.composerId === e ? {
      ...r,
      composerId: t
    } : r), this.setComposerLocation(t, "editor");
  }
  swapComposerView(e, t) {
    switch (this.getComposerLocation(e)) {
      case "pane":
        this.swapComposerPaneView(e, t);
        break;
      case "editor":
        this.swapComposerEditorView(e, t);
        break;
    }
  }
  updateComposerStatus(e, t) {
    const n = this.getContainerId(e);
    n && this.updateContainerStatus(n, t);
  }
  updateComposerMessageCountSignal(e) {}
  triggerModeMenu(e) {
    this._onTriggerModeMenu.fire({
      composerId: e
    });
  }
  triggerModelToggle(e, t) {
    this._onTriggerModelToggle.fire({
      composerId: e,
      showMaxConfirmation: t?.showMaxConfirmation
    });
  }
  triggerAddContextMenu(e) {
    this._onTriggerAddContextMenu.fire({
      composerId: e
    });
  }
  updateContainerStatus(e, t) {
    const n = yn.as(Am.ViewContainersRegistry),
      i = n.getViewContainerStatus(e);
    let r;
    t === "generating" ? r = "unread" : r = void 0, i !== r && n.setViewContainerStatus(e, r);
  }
  isComposerContainer(e) {
    return new RegExp(`^${cue}`).test(e);
  }
  triggerAddPillMenu(e) {
    const t = Date.now();
    this._addPillMenuTriggers.set(e, {
      lastTrigger: t
    }), this._onAddPillMenuTriggerChanged.fire({
      bubbleId: e,
      triggerValue: {
        lastTrigger: t
      }
    });
  }
  getAddPillMenuTrigger(e) {
    return this._addPillMenuTriggers.get(e);
  }
  triggerPositionReset(e) {
    this._composerLogService.info("[ian] triggerPositionReset for composer:", e);
  }
  triggerCollapse(e) {
    this._composerLogService.info("[ian] triggerCollapse for composer:", e);
  }
  toggleReactivePrimaryBarLocation(e) {
    this._reactivePrimaryBarLocation !== e && (this._reactivePrimaryBarLocation = e, this._onReactivePrimaryBarLocationChange.fire(this._reactivePrimaryBarLocation));
  }
  revealFindWidget(e) {
    this._findWidgetVisibility.set(e, !0), this._onRevealFindWidget.fire({
      composerId: e
    });
  }
  hideFindWidget(e) {
    this._findWidgetVisibility.set(e, !1), this._onHideFindWidget.fire({
      composerId: e
    });
  }
  findNext(e) {
    this._onFindNext.fire({
      composerId: e
    });
  }
  findPrevious(e) {
    this._onFindPrevious.fire({
      composerId: e
    });
  }
  isFindWidgetVisible(e) {
    return this._findWidgetVisibility.get(e) ?? !1;
  }
  setModelConfirmation(e, t) {
    t === void 0 ? this._modelConfirmationStates.delete(e) : this._modelConfirmationStates.set(e, t), this._onModelConfirmationChanged.fire({
      composerId: e
    });
  }
  getModelConfirmation(e) {
    return this._modelConfirmationStates.get(e);
  }
};