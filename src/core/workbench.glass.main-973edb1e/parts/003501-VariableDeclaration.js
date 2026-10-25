var SKi = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A) {
    super(), this.instantiationService = t, this.workbenchLayoutService = e, this.layoutService = n, this.viewDescriptorService = i, this.composerDataService = r, this.reactiveStorageService = s, this.viewsService = o, this.terminalService = a, this.editorService = l, this.editorGroupsService = c, this.storageService = u, this.contextKeyService = d, this.workspaceContextService = h, this.composerEventService = p, this.commandService = f, this.configurationService = g, this.backgroundComposerDataService = _, this.appLayoutService = b, this.analyticsService = y, this.voiceInputService = S, this.experimentService = k, this.modelConfigService = w, this.chatEditorGroupService = T, this.embeddedAuxBarEditorPartService = I, this._composerLogService = A, this._inputDelegates = new Map(), this._prevPaneViewVisibility = !1, this._skipReactToLocationOpening = !1, this._cameFromTerminal = !1, this._editors = [], this._composerContainers = [], this._addPillMenuTriggers = new Map(), this._chatEditorGroupToggleChain = Promise.resolve(), this._lastShownTimestamps = new Map(), this._onDidHide = this._register(new Ze()), this.onDidHide = this._onDidHide.event, this._onAddPillMenuTriggerChanged = this._register(new Ze()), this.onAddPillMenuTriggerChanged = this._onAddPillMenuTriggerChanged.event, this._onTriggerModeMenu = this._register(new Ze()), this.onTriggerModeMenu = this._onTriggerModeMenu.event, this._onTriggerModelToggle = this._register(new Ze()), this.onTriggerModelToggle = this._onTriggerModelToggle.event, this._onTriggerAddContextMenu = this._register(new Ze()), this.onTriggerAddContextMenu = this._onTriggerAddContextMenu.event, this._onDidChangeComposerEditorPin = this._register(new Ze()), this.onDidChangeComposerEditorPin = this._onDidChangeComposerEditorPin.event, this._syncingStickyFromStorage = !1, this._composerIdToLocation = new Map(), this._skipUnregisterEditor = new Set(), this._didOpenReviewChangesForSelectedComposer = !1, this._reactivePrimaryBarLocation = "left", this._onReactivePrimaryBarLocationChange = this._register(new Ze()), this.onReactivePrimaryBarLocationChange = this._onReactivePrimaryBarLocationChange.event, this._composerIdToDisposables = this._register(new ua()), this._groupTracker = this._register(new JoI({
      syncComposerEditorsInGroup: z => this.syncComposerEditorsInGroup(z),
      registerEditor: (z, K) => this.registerEditor(z, K),
      deregisterEditor: (z, K) => this.deregisterEditor(z, K),
      syncPinnedStorageFromEditorSticky: (z, K) => this.syncPinnedStorageFromEditorSticky(z, K),
      onGroupWillDispose: z => {
        this._editors = this._editors.filter(K => K.groupId !== z);
      }
    })), this._embeddedPartAddGroupListener = this._register(new ei()), this._onRevealFindWidget = this._register(new Ze()), this.onRevealFindWidget = this._onRevealFindWidget.event, this._onHideFindWidget = this._register(new Ze()), this.onHideFindWidget = this._onHideFindWidget.event, this._onFindNext = this._register(new Ze()), this.onFindNext = this._onFindNext.event, this._onFindPrevious = this._register(new Ze()), this.onFindPrevious = this._onFindPrevious.event, this._findWidgetVisibility = new Map(), this._onModelConfirmationChanged = this._register(new Ze()), this.onModelConfirmationChanged = this._onModelConfirmationChanged.event, this._modelConfirmationStates = new Map();
    const P = "workbench.sideBar.location",
      M = this.configurationService.getValue(P);
    this._reactivePrimaryBarLocation = M === "left" ? "left" : "right", this._register(this.configurationService.onDidChangeConfiguration(z => {
      if (z.affectsConfiguration(P)) {
        const K = this.configurationService.getValue(P);
        this.toggleReactivePrimaryBarLocation(K === "left" ? "left" : "right");
      }
    })), this._register(this.onDidHide(({
      composerId: z
    }) => {
      const K = this.composerDataService.getHandleIfLoaded(z);
      K && this.composerDataService.updateComposerData(K, {
        lastFocusedBubbleId: void 0,
        selectedBubbleId: void 0,
        editingBubbleId: void 0
      });
    })), this._register(this.editorGroupsService.onDidAddGroup(z => {
      this._groupTracker.track(z);
    })), this._register(this.embeddedAuxBarEditorPartService.onDidCreate(z => {
      this.registerEmbeddedPartGroups(z);
    }));
    const N = this.embeddedAuxBarEditorPartService.getPart();
    N && this.registerEmbeddedPartGroups(N), this._register(this.storageService.onDidChangeValue(1, Fki, this._store)(() => {
      this.syncStickyTabsFromPinnedStorage(), this._onDidChangeComposerEditorPin.fire();
    })), this.syncStickyTabsFromPinnedStorage();
    const O = async () => {
      if (await this.composerDataService.whenInitialComposerDataLoaded(), this.isBackgroundComposer) {
        const oe = this.backgroundComposerDataService.bcIdForThisWindow();
        if (oe) {
          const le = await this.createComposerForBcIdIfNeeded(oe);
          if (le) {
            const ce = this.composerDataService.selectedComposerIds;
            this.composerDataService.setAllComposersData("selectedComposerIds", [le]), this.composerDataService.setAllComposersData("lastFocusedComposerIds", [le]);
            for (const ae of ce) ae !== le && this.close(ae);
          }
        }
      }
      const K = this.composerDataService.selectedComposerIds.filter(oe => this.getComposerLocation(oe) === "pane").filter(oe => !this.isComposerOpenInRegularEditorGroup(oe));
      if (NP(this.storageService, this.experimentService)) {
        if (this.composerDataService.selectedComposerIds.length === 0) {
          this.closeComposerPanePart();
          return;
        }
        if (!this.workbenchLayoutService.isVisible("workbench.parts.auxiliarybar")) return;
        this.workbenchLayoutService.setPartHidden(!1, "workbench.parts.auxiliarybar");
        const ce = this.getOrderedSelectedComposerIds().filter(ae => !this.isComposerOpenInRegularEditorGroup(ae));
        ce.length > 0 && (await this.showAllOpenComposersInEditor(ce, {
          restorePreviouslySelected: !1
        }));
        return;
      }
      if (K.length === 0 && this.defaultLocation === "editor") {
        this.closeComposerPanePart();
        return;
      }
      const Y = new Set(),
        Q = this.storageService.get(j1e.initialViewContainersKey, 1, "[]");
      try {
        const oe = JSON.parse(Q);
        for (const le of oe) this.isComposerContainer(le) && Y.add(le);
      } catch {}
      const X = new Set();
      let ee = 0;
      for (const oe of Y) {
        if (!this.isComposerContainer(oe)) continue;
        if (ee >= K.length) break;
        const le = K[ee];
        ee++, this.registerContainerAndViewIfNotAlready(le, oe), X.add(le);
      }
      const te = K.filter(oe => !X.has(oe));
      for (let oe = 0; oe < te.length; oe++) this.registerContainerAndViewIfNotAlready(te[oe]);
      const ie = this.isComposerPanePartVisible(),
        re = this.workspaceContextService.getWorkbenchState(),
        se = this.composerDataService.selectedComposerIdIfAvailable;
      se !== void 0 && ie && (this.isBackgroundComposer || re !== 1) && this.showAndFocus(se, {
        skipFocus: !0
      });
    };
    for (const z of this.composerDataService.selectedComposerIds) this.setComposerLocation(z, this.defaultLocation);
    const U = async () => {
      try {
        for (const K of this.editorGroupsService.getGroups(0)) this._groupTracker.track(K);
        const z = this.embeddedAuxBarEditorPartService.getPart();
        if (z) for (const K of z.groups) this._groupTracker.track(K);
        await this.editorGroupsService.whenRestored;
        for (const K of this.editorGroupsService.getGroups(0)) this.syncComposerEditorsInGroup(K);
        if (z) for (const K of z.groups) this.syncComposerEditorsInGroup(K);
        await O(), this.setupInitialVisibilityHandling();
      } catch (z) {
        this._composerLogService.error("[ComposerViewsService.setupFunc] Error:", z);
      } finally {
        this.composerEventService.fireDidComposerViewsServiceFinishInitializing();
      }
    };
    if (this.editorGroupsService.mainPart.isReady) U();else {
      const z = this.editorGroupsService.mainPart.onDidLayout(() => {
        z.dispose(), U();
      });
    }
    this._register(this.editorGroupsService.onDidAddGroup(z => {
      this._groupTracker.track(z);
    })), this._register(this.editorGroupsService.onDidActivateGroup(z => {
      this._groupTracker.track(z);
    }));
    const j = z => {
      const K = this.viewDescriptorService.getViewContainerById(z);
      if (!K) return;
      const G = this.viewDescriptorService.getViewContainerLocation(K);
      G !== null && G !== 2 && this.viewDescriptorService.moveViewContainerToLocation(K, 2);
    };
    this._register(this.viewDescriptorService.onDidChangeContainerLocation(({
      viewContainer: z,
      from: K,
      to: G
    }) => {
      this.isComposerContainer(z.id) && j(z.id);
    })), j(Uke);
    const $ = () => {
      const z = this.composerDataService.selectedComposerIds,
        K = this.composerDataService.loadedComposers.ids;
      return z.filter(G => K.includes(G));
    };
    this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => $()],
      onChange: ({
        deps: [z]
      }) => {
        for (const K of z) this._composerIdToDisposables.has(K) || this._composerIdToDisposables.set(K, this.setupOnDispose(K));
        for (const K of this._composerIdToDisposables.keys()) z.includes(K) || this._composerIdToDisposables.deleteAndDispose(K);
      },
      runNowToo: !0
    })), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => this.composerDataService.selectedComposerIdIfAvailable],
      onChange: ({
        deps: z,
        prevDeps: K
      }) => {
        const [G] = z,
          [Y] = K ?? [];
        G !== Y && (this._didOpenReviewChangesForSelectedComposer = !1, this.voiceInputService.getState().status === "recording" && this.voiceInputService.stop());
      },
      runNowToo: !1
    })), this._focusedViewContextKey = s7.bindTo(this.contextKeyService), this._composerIsBackgroundModeContextKey = unl.bindTo(this.contextKeyService), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
      deps: [() => this.composerDataService.selectedComposerIdIfAvailable, () => {
        const z = this.composerDataService.selectedComposerIdIfAvailable;
        return z === void 0 ? void 0 : this.composerDataService.getComposerDataIfLoaded(z)?.createdFromBackgroundAgent?.bcId;
      }],
      onChange: ({
        deps: z
      }) => {
        const [, K] = z,
          G = !!K;
        this._composerIsBackgroundModeContextKey?.set(G);
      },
      runNowToo: !0
    })), this._register(this.editorService.onDidActiveEditorChange(() => {
      this.activeEditorHasTextFocus() && this._focusedViewContextKey?.reset();
    })), this._register(this.workspaceContextService.onDidChangeWorkbenchState(() => {
      O();
    }));
    const H = z => {
      z.key === "cursor/unifiedAppLayout" && O();
    };
    this._register(this.storageService.onDidChangeValue(-1, "cursor/unifiedAppLayout", this._store)(H));
    const W = () => {
      const z = NP(this.storageService, this.experimentService),
        K = this.defaultLocation,
        G = this.composerDataService.selectedComposerIds;
      for (const Y of G) this.setComposerLocation(Y, K);
      this._chatEditorGroupToggleChain = this._chatEditorGroupToggleChain.catch(() => {}).then(() => this.runChatEditorGroupToggleMigration(z, O));
    };
    this._register(this.storageService.onDidChangeValue(-1, "cursor/chatEditorGroupEnabled", this._store)(W)), this._register(Yxt(W));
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
    return NP(this.storageService, this.experimentService) ? "editor" : uXr;
  }
  getDefaultLocation() {
    return this.defaultLocation;
  }
  get reactivePrimaryBarLocation() {
    return this._reactivePrimaryBarLocation;
  }
  shouldSkipComposerFocus(t) {
    return t?.skipFocus ?? (t?.skipFocusIfEditorHasFocus === !0 && this.activeEditorHasTextFocus());
  }
  setupOnDispose(t) {
    const e = On(() => {
        this._inputDelegates.get(t) && this._inputDelegates.delete(t);
      }),
      n = On(() => {
        this.closePaneView(t);
      }),
      i = new Pt();
    return i.add(e), i.add(n), i;
  }
  setupInitialVisibilityHandling() {
    const t = tp(this.storageService, "needsComposerInitialOpening"),
      e = this.composerDataService.selectedComposerIdIfAvailable;
    t.get() && this.workspaceContextService.getWorkbenchState() !== 1 && !this.isBackgroundComposer && e && (this.isShowing(e) || this.showAndFocus(e, {
      skipFocusIfEditorHasFocus: !0,
      view: "pane"
    }), t.set(!1, void 0)), t.dispose();
  }
  triggerScrollToBottom(t) {
    queueMicrotask(() => {
      const e = this.composerDataService.getHandleIfLoaded(t.composerId);
      e === t && this.composerDataService.updateComposerDataSetStore(e, n => {
        n("scrollToBottomTrigger", Date.now());
      });
    });
  }
  getComposerPanePartLocation() {
    return "workbench.parts.auxiliarybar";
  }
  isComposerPanePartVisible() {
    const t = this.getComposerPanePartLocation();
    return t ? this.workbenchLayoutService.isVisible(t) : !1;
  }
  ensureComposerSelected(t) {
    if (this.composerDataService.selectedComposerIds.includes(t)) return;
    const e = this.getMaxSelectedComposers();
    this.composerDataService.setAllComposersData("selectedComposerIds", n => {
      const i = (n ?? []).filter(c => c !== t),
        r = [...i, t];
      if (r.length <= e) return r;
      const s = new Set();
      for (const c of i) this.getComposerLocation(c) === "pane" && s.add(c);
      const o = i.filter(c => !s.has(c)),
        a = e - 1 - s.size,
        l = a > 0 ? o.slice(-a) : [];
      return [...s, ...l, t];
    });
  }
  getMaxSelectedComposers() {
    return NP(this.storageService, this.experimentService) ? Number.MAX_SAFE_INTEGER : X7a;
  }
  isSubagentComposer(t) {
    const e = this.composerDataService.getComposerDataIfLoaded(t);
    if (e !== void 0 && qV(e)) return !0;
    const n = this.composerDataService.allComposersData.allComposers.find(i => i.composerId === t);
    return n !== void 0 && qV(n);
  }
  async showAndFocus(t, e) {
    if (this._lastShownTimestamps.set(t, Date.now()), !t) return;
    let n = this.composerDataService.selectedComposerIds.includes(t);
    if (n || (this.ensureComposerSelected(t), n = this.composerDataService.selectedComposerIds.includes(t)), !n) {
      await this.close(t);
      return;
    }
    const i = this.terminalService.getActiveInstance()?.hasFocus ?? !1,
      r = this.activeEditorHasTextFocus();
    (i || r) && (this._cameFromTerminal = i);
    let s = e?.view ?? this.getComposerLocation(t);
    this.isSubagentComposer(t) && (s = "editor");
    const o = s,
      a = NP(this.storageService, this.experimentService);
    if (s === "pane" && a && (s = "editor"), e?.skipShowAndFocus) {
      this.setComposerLocation(t, s);
      return;
    }
    this.isShowing(t) && this.getComposerLocation(t) !== s && (this.getComposerLocation(t) === "editor" && this._skipUnregisterEditor.add(t), await this.close(t)), this.getComposerLocation(t) !== s && (this._skipReactToLocationOpening = !0, this.setComposerLocation(t, s));
    const l = this.shouldSkipComposerFocus(e);
    switch (s) {
      case "pane":
        {
          await this.openAsPaneView(t, l);
          break;
        }
      case "editor":
        {
          await this.openAsEditorView(t, e?.targetGroup, {
            transient: e?.transient
          });
          break;
        }
    }
    l || this.focus(t, e?.focusMainInputBox);
  }
  hideAndBlur(t) {
    this.hide(t), this.blur(t);
  }
  hide(t, e) {
    switch (e = e ?? this.getComposerLocation(t), e) {
      case "pane":
        this.closeComposerPanePart();
        break;
      case "editor":
        this.closeEditorViews(t);
        break;
    }
    this._onDidHide.fire({
      composerId: t
    });
  }
  async close(t) {
    switch (this.getComposerLocation(t)) {
      case "pane":
        this.closePaneView(t);
        break;
      case "editor":
        await this.closeEditorViews(t);
        break;
    }
  }
  focus(t, e, n) {
    const i = this.composerDataService.getComposerDataIfLoaded(t);
    if (i?.createdFromBackgroundAgent?.bcId && i.createdFromBackgroundAgent.shouldStreamMessages === !0) {
      this.backgroundComposerDataService.focusBackgroundComposerFollowUp();
      return;
    }
    const r = this.composerDataService.resolveComposerIdToSelected(t);
    e ? this.getInputDelegate(r).focus(void 0, void 0, n) : this.getLastFocusedInputDelegate(r).focus(void 0, void 0, n);
  }
  blur(t, e) {
    if (this.getLastFocusedInputDelegate(t).getRef()?.blur(), e?.restoreFocus ?? !0) if (this._cameFromTerminal) this._cameFromTerminal = !1, this.terminalService.focusActiveInstance();else {
      const i = this.getEditorGroupForComposer(t);
      i !== void 0 && this.chatEditorGroupService.getChatEditorGroupById(i.id) !== void 0 ? (this.editorGroupsService.mainPart.getGroups(1).find(a => a.count > 0) ?? this.editorGroupsService.mainPart.activeGroup).focus() : this.editorService.activeEditorPane?.focus();
    }
  }
  setComposerLocation(t, e) {
    this.isSubagentComposer(t) && e === "pane" && (e = "editor"), this._composerIdToLocation.set(t, e);
  }
  getComposerLocation(t) {
    return this._composerIdToLocation.get(t) ?? this.defaultLocation;
  }
  isShowing(t, e) {
    const n = this.composerDataService.getHandleIfLoaded(t);
    if (!(n ? this.composerDataService.getComposerData(n) : void 0)) return !1;
    switch (e = e ?? this.getComposerLocation(t), e) {
      case "pane":
        return this.isComposerPanePartVisible();
      case "editor":
        return this.getEditors(t).length > 0;
      default:
        throw new Error(`Invalid location: ${e}`);
    }
  }
  isShowingNonCurrentLocation(t) {
    const e = this.getComposerLocation(t);
    return ["pane", "editor"].filter(i => i !== e).filter(i => this.isShowing(t, i));
  }
  wasRecentlyShown(t) {
    const e = this._lastShownTimestamps.get(t);
    return e === void 0 ? !1 : Date.now() - e < SKi.RECENTLY_SHOWN_THRESHOLD_MS;
  }
  closeComposerPanePart() {
    const t = this.getComposerPanePartLocation();
    if (t) {
      this.workbenchLayoutService.setPartHidden(!0, t);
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
  getLastFocusedInputDelegate(t) {
    const e = this.getOrCreateDelegates(t),
      n = this.composerDataService.getHandleIfLoaded(t),
      i = n ? this.composerDataService.getComposerData(n) : void 0;
    return i?.lastFocusedBubbleId === void 0 || i?.editingBubbleId === void 0 ? e.main : e.secondary;
  }
  getInputDelegate(t) {
    return this.getOrCreateDelegates(t).main;
  }
  getPrevEditingBubbleInputDelegate(t) {
    return this.getOrCreateDelegates(t).secondary;
  }
  createEditorInput(t) {
    if (this.experimentService.checkFeatureGate("composer_reuse_editor_input", {
      disableExposureLog: !1
    })) {
      const e = st.from({
        scheme: Mt.composer,
        path: t
      });
      for (const {
        editor: n
      } of this.editorService.findEditors(e)) if (n instanceof jk && !n.isDisposed()) return n;
    }
    return this.instantiationService.createInstance(jk, t);
  }
  getEditorGroupForComposer(t) {
    const e = this.editorGroupsService.activeGroup;
    if (e?.activeEditor instanceof jk && e.activeEditor.composerId === t) return e;
    for (const n of this.getEditors(t)) {
      const i = this.editorGroupsService.getGroup(n.groupId) ?? this.chatEditorGroupService.getChatEditorGroupById(n.groupId);
      if (i) return i;
    }
  }
  pinComposerEditor(t, e) {
    const n = this.getEditorGroupForComposer(t);
    if (!n) return;
    const i = this.findComposerEditorInput(n, t);
    i && (n.isPinned(i) || n.pinEditor(i));
  }
  pinComposerToSidebar(t) {
    this.addComposerToPinnedStorage(t);
  }
  unpinComposerEditor(t) {
    this.removeComposerFromPinnedStorage(t);
  }
  isComposerEditorPinned(t) {
    return Zwe(this.storageService).includes(t);
  }
  findComposerEditorInput(t, e) {
    return t.editors.find(n => n instanceof jk && n.composerId === e);
  }
  getPinnedComposerEditorIds() {
    return Zwe(this.storageService);
  }
  addComposerToPinnedStorage(t) {
    const e = Zwe(this.storageService);
    return e.includes(t) ? !0 : ygk(e, {
      allComposers: this.composerDataService.allComposersData.allComposers || [],
      backgroundComposers: this.backgroundComposerDataService.data.backgroundComposers || []
    }) >= GXp ? !1 : (Oki(this.storageService, [...e, t]), !0);
  }
  removeComposerFromPinnedStorage(t) {
    const e = Zwe(this.storageService);
    e.includes(t) && Oki(this.storageService, e.filter(n => n !== t));
  }
  syncStickyTabsFromPinnedStorage() {
    const t = new Set(Zwe(this.storageService));
    this._syncingStickyFromStorage = !0;
    try {
      for (const e of this.getTrackedComposerEditorGroups()) for (const n of e.editors) {
        if (n.typeId !== jk.ID) continue;
        const i = n.resource?.path;
        if (!i) continue;
        const r = t.has(i),
          s = e.isSticky(n);
        r && !s ? e.stickEditor(n) : !r && s && e.unstickEditor(n);
      }
    } finally {
      this._syncingStickyFromStorage = !1;
    }
  }
  getTrackedComposerEditorGroups() {
    const t = [],
      e = new Set(),
      n = this.embeddedAuxBarEditorPartService.getPart();
    if (n) for (const i of n.groups) e.has(i.id) || (e.add(i.id), t.push(i));
    for (const i of this._groupTracker.groupIds()) {
      if (e.has(i)) continue;
      const r = this.resolveEditorGroup(i);
      r && (e.add(i), t.push(r));
    }
    return t;
  }
  syncPinnedStorageFromEditorSticky(t, e) {
    if (this._syncingStickyFromStorage) return;
    const n = e.resource?.path;
    if (n) {
      if (t.isSticky(e)) {
        if (!this.addComposerToPinnedStorage(n)) {
          this._syncingStickyFromStorage = !0;
          try {
            t.unstickEditor(e);
          } finally {
            this._syncingStickyFromStorage = !1;
          }
        }
      } else this.removeComposerFromPinnedStorage(n);
      this._onDidChangeComposerEditorPin.fire();
    }
  }
  async openAsEditorView(t, e, n) {
    const i = this.getEditors(t),
      r = n?.transient ? {
        transient: !0
      } : {
        pinned: !0
      };
    if (i.length > 0) {
      const a = i[0].groupId,
        l = this.chatEditorGroupService.getChatEditorGroupById(a),
        c = this.editorGroupsService.getGroup(a) ?? l;
      if (c) {
        if (e && c.id !== e.id) {
          await e.openEditor(this.createEditorInput(t), r);
          return;
        }
        l && !this.workbenchLayoutService.isVisible("workbench.parts.auxiliarybar") && this.workbenchLayoutService.setPartHidden(!1, "workbench.parts.auxiliarybar"), await c.openEditor(this.createEditorInput(t), r);
        return;
      } else this._editors = this._editors.filter(u => u.groupId !== a);
    }
    if (NP(this.storageService, this.experimentService)) {
      if (e) {
        await e.openEditor(this.createEditorInput(t), r);
        return;
      }
      this.workbenchLayoutService.isVisible("workbench.parts.auxiliarybar") || this.workbenchLayoutService.setPartHidden(!1, "workbench.parts.auxiliarybar");
      try {
        await this.chatEditorGroupService.getOrCreateChatEditorGroup().openEditor(this.createEditorInput(t), r), setTimeout(() => {
          this.workbenchLayoutService.layout(), this.chatEditorGroupService.forceEmbeddedPartLayout(), Ut.requestAnimationFrame(() => {
            this.workbenchLayoutService.layout(), this.chatEditorGroupService.forceEmbeddedPartLayout();
          });
        }, 50);
      } catch (a) {
        throw a;
      }
      return;
    }
    let o = e;
    if (!o) {
      const a = this.composerDataService.getLastFocusedComposerIds().filter(l => this.getComposerLocation(l) === "editor" && l !== t);
      if (a.length > 0) {
        const l = a[0];
        if (this.getComposerLocation(l) === "editor") {
          const c = this.getEditors(l);
          c.length > 0 && (o = this.editorGroupsService.getGroup(c[0].groupId));
        }
      }
    }
    o || (o = this.editorGroupsService.activeGroup), await this.editorService?.openEditor(this.createEditorInput(t), r, o);
  }
  closeEditorViews(t, e) {
    const n = e ?? [...this.getEditors(t)];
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
  registerEditor(t, e) {
    if (this.getComposerLocation(e) !== "editor" && this.setComposerLocation(e, "editor"), this.ensureComposerSelected(e), !this._groupTracker.has(t)) {
      const n = this.resolveEditorGroup(t);
      n && this._groupTracker.track(n);
    }
    this.getEditors(e).some(n => n.groupId === t && n.composerId === e) || this._editors.push({
      groupId: t,
      composerId: e
    }), this.closeEditorViews(e, this.getEditors(e).filter(n => n.groupId !== t));
  }
  deregisterEditor(t, e) {
    this._editors = this._editors.filter(r => !(r.groupId === t && r.composerId === e));
    const n = this._editors.filter(r => r.composerId === e),
      i = this.composerDataService.selectedComposerIds.includes(e) && n.length === 0;
    this._skipUnregisterEditor.has(e) ? this._skipUnregisterEditor.delete(e) : (this.instantiationService.invokeFunction(r => {
      r.get(ep).notifyComposerClosed(e, "user_close");
    }), i && setTimeout(() => {
      this._editors.some(r => r.composerId === e) || (this.composerDataService.setAllComposersData("selectedComposerIds", r => r.includes(e) ? r.filter(s => s !== e) : r), this.setComposerLocation(e, this.defaultLocation));
    }, 50));
  }
  resolveEditorGroup(t) {
    return this.editorGroupsService.getGroup(t) ?? this.chatEditorGroupService.getChatEditorGroupById(t);
  }
  registerEmbeddedPartGroups(t) {
    for (const e of t.groups) this._groupTracker.track(e);
    this._embeddedPartAddGroupListener.value = t.onDidAddGroup(e => {
      this._groupTracker.track(e);
    });
  }
  syncComposerEditorsInGroup(t) {
    const e = new Set(Zwe(this.storageService));
    this._syncingStickyFromStorage = !0;
    try {
      for (const n of t.editors) {
        if (n.typeId !== jk.ID) continue;
        const i = n.resource?.path;
        if (!i) continue;
        this.registerEditor(t.id, i);
        const r = e.has(i),
          s = t.isSticky(n);
        r && !s ? t.stickEditor(n) : !r && s && t.unstickEditor(n);
      }
    } finally {
      this._syncingStickyFromStorage = !1;
    }
  }
  isComposerOpenInRegularEditorGroup(t) {
    return this.editorGroupsService.getGroups(1).some(e => e.editors.some(n => n instanceof jk && n.composerId === t));
  }
  focusPrevBubble(t) {
    this.getPrevEditingBubbleInputDelegate(t).focus();
  }
  isFocused(t) {
    return !!this.getInputDelegate(t).isFocused();
  }
  activeEditorHasTextFocus() {
    return this.editorService.activeTextEditorControl?.hasTextFocus() ?? !1;
  }
  isPrevBubbleFocused(t) {
    return !!this.getPrevEditingBubbleInputDelegate(t).isFocused();
  }
  dispose() {
    super.dispose(), this._solidAlwaysComponentsDisposable?.dispose(), this._composerContainers = [];
  }
  getDebugInfo() {
    return {
      solidAlwaysComponentsDisposable: this._solidAlwaysComponentsDisposable,
      inputDelegates: Array.from(this._inputDelegates.entries()).map(([t, e]) => ({
        id: t,
        main: e.main,
        secondary: e.secondary
      })),
      prevPaneViewVisibility: this._prevPaneViewVisibility,
      skipReactToLocationOpening: this._skipReactToLocationOpening,
      cameFromTerminal: this._cameFromTerminal,
      editors: this._editors,
      trackedGroups: Array.from(this._groupTracker.groupIds()),
      skipUnregisterEditor: this._skipUnregisterEditor,
      composerContainers: this._composerContainers.map(t => t.id)
    };
  }
  getOrderedSelectedComposerIds() {
    const t = this.composerDataService.selectedComposerIds,
      e = t.filter(c => this.getComposerLocation(c) === "pane"),
      n = new Map();
    for (const c of e) {
      const u = this.getContainerId(c);
      if (!u) continue;
      const d = this._composerContainers.find(h => h.id === u);
      d && n.set(c, {
        composerId: c,
        order: d.order ?? 0
      });
    }
    const i = Array.from(n.values()).sort((c, u) => c.order - u.order).map(c => c.composerId),
      r = t.filter(c => this.getComposerLocation(c) === "editor"),
      s = new Map();
    this.editorGroupsService.getGroups(0).forEach((c, u) => s.set(c.id, u));
    const o = [];
    for (const c of r) {
      const u = this.getEditors(c);
      if (u.length === 0) continue;
      const d = u[0].groupId,
        h = this.editorGroupsService.getGroup(d);
      if (!h) continue;
      const p = h.editors.findIndex(g => g.typeId === jk.ID && g.resource?.path === c),
        f = s.get(d) ?? Number.MAX_SAFE_INTEGER;
      o.push({
        composerId: c,
        groupIdx: f,
        editorIdx: p === -1 ? Number.MAX_SAFE_INTEGER : p
      });
    }
    const a = o.sort((c, u) => c.groupIdx - u.groupIdx || c.editorIdx - u.editorIdx).map(c => c.composerId),
      l = t.filter(c => !i.includes(c) && !a.includes(c));
    return [...i, ...a, ...l];
  }
  async showAllOpenComposersInEditor(t = this.getOrderedSelectedComposerIds(), e) {
    if (t.length === 0) return;
    let n;
    const i = e?.restorePreviouslySelected === !1 ? void 0 : this.composerDataService.selectedComposerId;
    for (const r of t) {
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
  async runChatEditorGroupToggleMigration(t, e) {
    if (await new Promise(n => queueMicrotask(n)), t) {
      await e();
      return;
    }
    this.chatEditorGroupService.disposeEmbeddedPart(), this.pruneStaleEditorTracking(), await new Promise(n => queueMicrotask(n)), await e();
  }
  pruneStaleEditorTracking() {
    const t = e => this.editorGroupsService.getGroup(e) !== void 0 || this.chatEditorGroupService.getChatEditorGroupById(e) !== void 0;
    this._editors = this._editors.filter(e => t(e.groupId));
    for (const e of Array.from(this._groupTracker.groupIds())) t(e) || this._groupTracker.release(e);
  }
  getOrCreateDelegates(t) {
    let e = t,
      n = this._inputDelegates.get(e);
    return n || (n = {
      main: new sCe(),
      secondary: new sCe()
    }, this._inputDelegates.set(e, n)), n;
  }
  getEditors(t) {
    return this._editors.filter(e => e.composerId === t);
  }
  getViewPaneId(t) {
    return `${pD}.${t}`;
  }
  getViewContainerId() {
    return `${Uke}.${xi()}`;
  }
  getContainerIdUuid(t) {
    return t.match(new RegExp(`^${Uke}.*\\.(.+)$`))?.[1];
  }
  createAdditionalComposerViewContainer(t, e) {
    t = t ?? this.getViewContainerId();
    const n = this.getContainerIdUuid(t),
      i = this._composerContainers.length === 0,
      r = Ui.as(uC.ViewContainersRegistry).registerViewContainer({
        id: t,
        title: {
          original: e ?? k8a,
          value: e ?? k8a
        },
        icon: w8a,
        ctorDescriptor: new qp(Bpt, [t, {
          mergeViewWithContainerWhenSingleView: !0
        }]),
        storageId: `${hQp}${n ? `.${n}` : ""}`,
        hideIfEmpty: !0,
        rejectAddedViews: !0,
        order: Math.max(0, ...this._composerContainers.map(s => s.order ?? 0)) + 1
      }, 2, {
        isDefault: i
      });
    return this._composerContainers.push(r), r;
  }
  createAdditionalComposerViewDescriptor(t) {
    const e = this.composerDataService.getComposerTitle(t);
    return {
      id: this.getViewPaneId(t),
      name: {
        original: e,
        value: e
      },
      containerIcon: w8a,
      ctorDescriptor: new qp(oqc, [t]),
      hideByDefault: !1,
      canToggleVisibility: !0,
      canMoveView: !1,
      collapsed: !1
    };
  }
  registerContainerAndViewIfNotAlready(t, e) {
    const n = this._composerContainers.find(a => Ui.as(uC.ViewsRegistry).getViews(a).some(c => c.id === this.getViewPaneId(t)));
    if (n) return n;
    const i = this.composerDataService.getComposerTitle(t),
      r = this.createAdditionalComposerViewContainer(e, i),
      s = this.createAdditionalComposerViewDescriptor(t),
      o = Ui.as(uC.ViewContainersRegistry);
    return Ui.as(uC.ViewsRegistry).registerViews([s], r), o.registerViewContainerDeletion(r.id, () => {
      const a = this.composerDataService.getComposerIdFromViewContainer(r);
      a && this.commandService.executeCommand(cEn, a);
    }), r;
  }
  async createComposerForBcIdIfNeeded(t) {
    const e = this.composerDataService.scanAllComposersForBackgroundAgentId(t);
    if (e) return e;
    const n = this.backgroundComposerDataService.data.backgroundComposers.find(l => l.bcId === t),
      i = n?.name || n?.branchName || Xqe,
      r = n?.modelDetails;
    let s = n?.kickoffMessageId;
    if (s === void 0 && n?.agentSessionId) {
      const l = this.composerDataService.allComposersData.allComposers?.find(c => c.agentSessionId === n.agentSessionId && c.createdFromBackgroundAgent?.kickoffMessageId !== void 0);
      l?.createdFromBackgroundAgent?.kickoffMessageId !== void 0 && (s = l.createdFromBackgroundAgent.kickoffMessageId);
    }
    const a = await this.instantiationService.invokeFunction(l => l.get(ep)).createComposer({
      unifiedMode: "agent",
      openInNewTab: !1,
      skipSelect: !0,
      partialState: {
        createdFromBackgroundAgent: {
          bcId: t,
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
  async openAsPaneView(t, e) {
    this.registerContainerAndViewIfNotAlready(t), await this.viewsService.openView(this.getViewPaneId(t), !e);
  }
  deregisterContainerAndViews(t) {
    const e = Ui.as(uC.ViewsRegistry),
      n = Ui.as(uC.ViewContainersRegistry),
      i = e.getViews(t);
    i.length > 0 && e.deregisterViews(i, t), n.deregisterViewContainer(t);
  }
  getContainerId(t) {
    return this._composerContainers.find(e => Ui.as(uC.ViewsRegistry).getViews(e).some(i => i.id === this.getViewPaneId(t)))?.id;
  }
  updateComposerTitle(t, e) {
    const n = this.getContainerId(t);
    n && this.viewDescriptorService.updateContainerTitle(n, e);
  }
  closePaneView(t) {
    const e = this._composerContainers.findIndex(n => Ui.as(uC.ViewsRegistry).getViews(n).some(r => r.id === this.getViewPaneId(t)));
    if (e !== -1) {
      const n = this._composerContainers[e],
        r = Ui.as(uC.ViewsRegistry).getViews(n),
        s = this._focusedViewContextKey.get();
      s && r.some(a => a.id === s) && this._focusedViewContextKey.reset(), Ui.as(uC.ViewContainersRegistry).deregisterViewContainerDeletion(n.id), this.deregisterContainerAndViews(n), this._composerContainers.splice(e, 1);
    }
  }
  swapComposerPaneView(t, e) {
    const n = this._composerContainers.findIndex(i => Ui.as(uC.ViewsRegistry).getViews(i).some(s => s.id === this.getViewPaneId(t)));
    if (n !== -1) {
      const i = this._composerContainers[n],
        r = Ui.as(uC.ViewsRegistry),
        s = r.getView(this.getViewPaneId(t));
      if (s) {
        const o = this.createAdditionalComposerViewDescriptor(e);
        r.registerViews([o], i), r.deregisterViews([s], i), this.viewDescriptorService.updateContainerTitle(i.id, this.composerDataService.getComposerTitle(e)), this.updateContainerStatus(i.id, void 0), this.setComposerLocation(e, "pane");
      }
    }
  }
  swapComposerEditorView(t, e) {
    const n = this.getEditors(t);
    if (n.length === 0) return;
    const i = this.createEditorInput(e);
    for (const {
      groupId: r
    } of n) {
      const s = this.editorGroupsService.getGroup(r);
      if (s) {
        const o = this.createEditorInput(t);
        s.replaceEditors([{
          editor: o,
          replacement: i,
          options: {
            pinned: !0
          }
        }]);
      }
    }
    this._editors = this._editors.map(r => r.composerId === t ? {
      ...r,
      composerId: e
    } : r), this.setComposerLocation(e, "editor");
  }
  swapComposerView(t, e) {
    switch (this.getComposerLocation(t)) {
      case "pane":
        this.swapComposerPaneView(t, e);
        break;
      case "editor":
        this.swapComposerEditorView(t, e);
        break;
    }
  }
  updateComposerStatus(t, e) {
    const n = this.getContainerId(t);
    n && this.updateContainerStatus(n, e);
  }
  updateComposerMessageCountSignal(t) {}
  triggerModeMenu(t) {
    this._onTriggerModeMenu.fire({
      composerId: t
    });
  }
  triggerModelToggle(t, e) {
    this._onTriggerModelToggle.fire({
      composerId: t,
      showMaxConfirmation: e?.showMaxConfirmation
    });
  }
  triggerAddContextMenu(t) {
    this._onTriggerAddContextMenu.fire({
      composerId: t
    });
  }
  updateContainerStatus(t, e) {
    const n = Ui.as(uC.ViewContainersRegistry),
      i = n.getViewContainerStatus(t);
    let r;
    e === "generating" ? r = "unread" : r = void 0, i !== r && n.setViewContainerStatus(t, r);
  }
  isComposerContainer(t) {
    return new RegExp(`^${Uke}`).test(t);
  }
  triggerAddPillMenu(t) {
    const e = Date.now();
    this._addPillMenuTriggers.set(t, {
      lastTrigger: e
    }), this._onAddPillMenuTriggerChanged.fire({
      bubbleId: t,
      triggerValue: {
        lastTrigger: e
      }
    });
  }
  getAddPillMenuTrigger(t) {
    return this._addPillMenuTriggers.get(t);
  }
  triggerPositionReset(t) {
    this._composerLogService.info("[ian] triggerPositionReset for composer:", t);
  }
  triggerCollapse(t) {
    this._composerLogService.info("[ian] triggerCollapse for composer:", t);
  }
  toggleReactivePrimaryBarLocation(t) {
    this._reactivePrimaryBarLocation !== t && (this._reactivePrimaryBarLocation = t, this._onReactivePrimaryBarLocationChange.fire(this._reactivePrimaryBarLocation));
  }
  revealFindWidget(t) {
    this._findWidgetVisibility.set(t, !0), this._onRevealFindWidget.fire({
      composerId: t
    });
  }
  hideFindWidget(t) {
    this._findWidgetVisibility.set(t, !1), this._onHideFindWidget.fire({
      composerId: t
    });
  }
  findNext(t) {
    this._onFindNext.fire({
      composerId: t
    });
  }
  findPrevious(t) {
    this._onFindPrevious.fire({
      composerId: t
    });
  }
  isFindWidgetVisible(t) {
    return this._findWidgetVisibility.get(t) ?? !1;
  }
  setModelConfirmation(t, e) {
    e === void 0 ? this._modelConfirmationStates.delete(t) : this._modelConfirmationStates.set(t, e), this._onModelConfirmationChanged.fire({
      composerId: t
    });
  }
  getModelConfirmation(t) {
    return this._modelConfirmationStates.get(t);
  }
};