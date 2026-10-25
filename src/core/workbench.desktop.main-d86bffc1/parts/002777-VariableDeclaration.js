var ann = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L) {
    super(), this.instantiationService = e, this.composerEventService = t, this.backgroundComposerDataService = n, this.composerDataService = i, this.editorGroupsService = r, this.composerModesService = s, this.analyticsService = o, this.commandService = a, this.terminalService = c, this.agentLayoutEventService = l, this.lifecycleService = u, this.logService = h, this.experimentService = p, this.configurationService = g, this.storageService = f, this.editorService = v, this.layoutService = b, this.contextKeyService = y, this.workspaceContextService = w, this.viewsService = E, this.viewDescriptorService = x, this.chatEditorGroupService = A, this.composerNotificationService = M, this.environmentService = D, this.structuredLogService = L, this.suppressSidebarPositionReactions = 0, this.showDebugTabs = Qo("AgentLayoutService.showDebugTabs", !1), this.enterKeyListenerDisposables = this._register(new We()), this.disablingUnification = !1, this.enablingUnification = !1, this.wasMaximizedBeforeDisablingUnification = !1, this.unifiedSidebarStartupTimestampMs = Date.now(), this.hasLoggedStartupUnifiedSidebarSwitch = !1, this.onEnterKey = j => {
      CV(j) && j.target === j.currentTarget && j.key === "Enter" && !this.isInputFocused() && (j.preventDefault(), this.focusComposerInput());
    }, this.localUnificationModeState = mSe(this.storageService);
    const O = this.configurationService.getValue("workbench.sideBar.location"),
      F = this.normalizeSidebarPreference(O);
    this.defaultSidebarPosition = Qo("AgentLayoutService.defaultSidebarState", F);
    const H = this.storageService.get($v.SIDEBAR_LOCATION, 1);
    if (!this.isValidAgentSidebarLocation(H)) {
      const j = this.storageService.get($v.SIDEBAR_LOCATION_AGENT_OVERRIDE, -1);
      if (this.isValidAgentSidebarLocation(j)) this.structuredLogService.error("layout", "AgentLayoutService constructor restored missing SIDEBAR_LOCATION from agent override", void 0, {
        previousSidebarLocation: H,
        agentOverride: j,
        normalizedSidebarLocation: F
      }), this.storageService.store($v.SIDEBAR_LOCATION, j, 1, 1);else {
        const q = this.storageService.get($v.SIDEBAR_LOCATION, -1);
        if (this.isValidAgentSidebarLocation(q)) this.structuredLogService.error("layout", "AgentLayoutService constructor restored missing SIDEBAR_LOCATION from legacy application scope", void 0, {
          previousSidebarLocation: H,
          agentOverride: j,
          legacyApplicationSidebarLocation: q,
          normalizedSidebarLocation: F,
          reason: "legacy_application_sidebar_location_recovery"
        }), this.storageService.store($v.SIDEBAR_LOCATION, q, 1, 1), this.storageService.store($v.SIDEBAR_LOCATION_AGENT_OVERRIDE, q, -1, 0);else {
          const z = F === "left" ? "right" : "left";
          this.structuredLogService.info("layout", "AgentLayoutService constructor initialized missing SIDEBAR_LOCATION from primary config fallback", {
            previousSidebarLocation: H,
            agentOverride: j,
            legacyApplicationSidebarLocation: q,
            normalizedSidebarLocation: F,
            fallbackUnifiedSidebarLocation: z
          }), this.storageService.store($v.SIDEBAR_LOCATION, z, 1, 1);
        }
      }
    }
    const B = QZi.bindTo(this.contextKeyService),
      G = () => {
        const j = this.storageService.get($v.SIDEBAR_LOCATION, 1);
        let q;
        if (j === "left" || j === "right") q = j;else try {
          q = (this.layoutService.getSideBarPosition?.() ?? 0) === 0 ? "right" : "left";
        } catch {
          q = "right";
        }
        B.set(q);
      };
    G(), this._register(this.storageService.onDidChangeValue(1, $v.SIDEBAR_LOCATION, this._store)(j => {
      j?.external !== !0 && G();
    })), this._register(this.storageService.onDidChangeValue(-1, "cursor/unifiedAppLayout", this._store)(j => {
      if (j?.external !== !0 || this.isTogglingUnificationMode(!1)) return;
      const q = mSe(this.storageService),
        z = this.localUnificationModeState ?? !1;
      if (this.structuredLogService.error("layout", "AgentLayoutService observed external unifiedAppLayout change", void 0, {
        isGlass: this.environmentService.isGlass,
        workbenchState: this.workspaceContextService.getWorkbenchState(),
        isEmptyWorkspace: this.workspaceContextService.getWorkbenchState() === 1,
        migrateEditorModeEnabled: M4b(this.experimentService),
        migrateForceUnified: this.storageService.getBoolean(pWe, -1, !1),
        externalEvent: j?.external === !0,
        currentUnifiedAppLayout: ph(this.storageService, "unifiedAppLayout"),
        shouldBeAgentMode: q,
        wasAgentMode: z,
        isTogglingLocally: this.isTogglingUnificationMode(!1)
      }), q && !z) {
        if (this.localUnificationModeState = !0, this.environmentService.isGlass) return;
        this.enableUnificationMode().then(() => {
          this.storageService.get("workbench.unifiedSidebar.hidden", 1) === "true" || this.layoutService.setPartHidden(!1, "workbench.parts.unifiedsidebar");
        });
      }
    })), this._register(this.configurationService.onDidChangeConfiguration(j => {
      if (!j.affectsConfiguration("workbench.sideBar.location") || this.suppressSidebarPositionReactions > 0 || Eym()) return;
      const q = this.configurationService.getValue("workbench.sideBar.location");
      if (!q) return;
      const z = q === "left" ? "left" : "right";
      if (mSe(this.storageService)) {
        const Z = z === "left" ? "right" : "left",
          X = this.storageService.get($v.SIDEBAR_LOCATION, 1);
        if (X === Z) return;
        const Q = this.layoutService.getSideBarPosition() === 0 ? "right" : "left";
        if (this.isValidAgentSidebarLocation(X) && X === Q) return;
        this.storageService.store($v.SIDEBAR_LOCATION, Z, 1, 1), this.storageService.store($v.SIDEBAR_LOCATION_AGENT_OVERRIDE, Z, -1, 0);
        return;
      }
      this.defaultSidebarPosition.set(z, void 0);
    })), this._register(this.editorService.onDidActiveEditorChange(() => {
      const j = this.editorService.activeEditor;
      j instanceof eS && this.selectComposer(j.composerId, "foreground", "tab-click");
    })), this.setupAnalytics(), this._register(this.layoutService.onDidChangePartVisibility(() => {
      this.layoutService.isVisible("workbench.parts.panel") || this.isInputFocused() || (this.chatEditorGroupService.hasVisibleChat() ? this.focusComposerInput() : this.layoutService.isVisible("workbench.parts.editor", rn) && this.editorGroupsService.mainPart.activeGroup.focus());
    })), this._register(this.lifecycleService.onBeforeShutdown(() => {
      this.storeLayoutState("agent"), this._storeUnifiedSidebarWidth();
      const q = D9p({
        layoutService: this.layoutService,
        storageService: this.storageService,
        experimentService: this.experimentService
      });
      if (q === "auxiliaryBar") this.layoutService.setPartHidden(!1, "workbench.parts.auxiliarybar");else if (q === "editor") {
        this.layoutService.setPartHidden(!1, "workbench.parts.editor", rn), this.layoutService.isVisible("workbench.parts.panel") || this.layoutService.setPartHidden(!0, "workbench.parts.panel");
        const z = b.mainContainerDimension.width;
        this.layoutService.setSize("workbench.parts.editor", {
          width: z * .5,
          height: this.layoutService.getSize("workbench.parts.editor").height
        });
      }
    })), this.setupEnterKeyListeners(), this._register(this.viewsService.onDidChangeViewContainerVisibility(({
      id: j,
      visible: q,
      location: z
    }) => {
      if (!q || z !== 2) return;
      const Y = this.viewDescriptorService.getViewContainerById(j);
      if (!Y) return;
      const Z = this.composerDataService.getComposerIdFromViewContainer(Y);
      Z && this.selectComposer(Z, "foreground", "tab-click");
    }));
  }
  get composerViewsService() {
    return this.instantiationService.invokeFunction(e => e.get(v_));
  }
  get composerService() {
    return this.instantiationService.invokeFunction(e => e.get(Hh));
  }
  get composerUtilsService() {
    return this.instantiationService.invokeFunction(e => e.get(HR));
  }
  get backgroundComposerService() {
    return this.instantiationService.invokeFunction(e => e.get(vT));
  }
  dispose() {
    this.clearEnterKeyListeners(), super.dispose();
  }
  isTogglingUnificationMode(e = !0) {
    return this.enablingUnification || this.disablingUnification ? !0 : e ? this.storageService.get("cursor/unificationToggleInProgress", -1) === "true" : !1;
  }
  markTogglingStart(e) {
    e ? this.enablingUnification = !0 : this.disablingUnification = !0, this.storageService.store("cursor/unificationToggleInProgress", "true", -1, 1);
  }
  clearGlobalTogglingFlag() {
    this.storageService.store("cursor/unificationToggleInProgress", "false", -1, 1);
  }
  _storeUnifiedSidebarWidth() {
    const e = this.storageService.get("workbench.unifiedSidebar.size", 1),
      t = e !== void 0 ? Number(e) : void 0,
      n = this.layoutService.mainContainerDimension.width,
      i = Math.min(n * .2, 260),
      r = t ? Math.min(t, i) : i;
    r > 0 && Number.isFinite(r) && this.storageService.store("workbench.unifiedSidebar.size", String(r), 1, 1);
  }
  ensureTitlebarVisibilityPreferenceInitialized() {
    Cym(this.storageService, "show");
  }
  async setUnifiedSidebarLocation(e) {
    this.setUnifiedSidebarLocationPromise && (await this.setUnifiedSidebarLocationPromise), this.setUnifiedSidebarLocationPromise = this._setUnifiedSidebarLocationImpl(e);
    try {
      await this.setUnifiedSidebarLocationPromise;
    } finally {
      this.setUnifiedSidebarLocationPromise = void 0;
    }
  }
  async _setUnifiedSidebarLocationImpl(e) {
    const t = this.storageService.get($v.SIDEBAR_LOCATION, 1),
      n = e === "left" ? 1 : 0,
      i = this.layoutService.getSideBarPosition(),
      r = mSe(this.storageService);
    if (i === n) {
      t !== e && !Eym() && (this.storageService.store($v.SIDEBAR_LOCATION, e, 1, 1), this.storageService.store($v.SIDEBAR_LOCATION_AGENT_OVERRIDE, e, -1, 0));
      return;
    }
    const s = i === 0 ? "right" : "left";
    this.maybeLogStartupUnifiedSidebarSwitch(s, e, {
      currentStoredLocation: t,
      isUnified: r
    }), this.storageService.store($v.SIDEBAR_LOCATION, e, 1, 1), this.storageService.store($v.SIDEBAR_LOCATION_AGENT_OVERRIDE, e, -1, 0);
    const o = e === "left" ? "right" : "left",
      a = async () => {
        this.layoutService.getSideBarPosition() !== n && (await this.commandService.executeCommand(Gxt.ID)), r && this.configurationService.getValue("workbench.sideBar.location") !== o && (await this.configurationService.updateValue("workbench.sideBar.location", o, 8));
      };
    r ? await this.withSidebarOverride(a) : await a();
  }
  maybeLogStartupUnifiedSidebarSwitch(e, t, n) {
    if (this.hasLoggedStartupUnifiedSidebarSwitch || e === t) return;
    const i = Date.now() - this.unifiedSidebarStartupTimestampMs;
    i > ann.UNIFIED_SIDEBAR_STARTUP_SWITCH_WINDOW_MS || (this.hasLoggedStartupUnifiedSidebarSwitch = !0, this.structuredLogService.error("layout", "AgentLayoutService unified sidebar switched sides shortly after startup", void 0, {
      fromUnifiedLocation: e,
      toUnifiedLocation: t,
      elapsedSinceStartupMs: i,
      startupSwitchWindowMs: ann.UNIFIED_SIDEBAR_STARTUP_SWITCH_WINDOW_MS,
      currentStoredLocation: n.currentStoredLocation,
      isUnified: n.isUnified
    }));
  }
  async withSidebarOverride(e) {
    this.suppressSidebarPositionReactions++;
    try {
      return await e();
    } finally {
      this.suppressSidebarPositionReactions--;
    }
  }
  setupAnalytics() {
    const e = this.environmentService.isGlass ? It.filter(this.composerEventService.onDidSendRequestForWorkspace, n => n.workspaceIdentifier.id === this.workspaceContextService.getWorkspace().id) : this.composerEventService.onDidSendRequest,
      t = It.filter(e, n => n.origin !== "wakeup");
    this._register(t(n => {
      this.analyticsService.trackEvent("agent_layout.submit", {
        invocationID: n.generationUUID
      });
    })), this._register(hUS(this.terminalService, this.analyticsService));
  }
  shouldMaximizeAfterOpeningComposerInUnifiedMode() {
    return fJo(this.storageService) && !this.layoutService.isVisible("workbench.parts.auxiliarybar") && this.layoutService.isVisible("workbench.parts.editor", rn) && !this.layoutService.isVisible("workbench.parts.panel") && this.editorGroupsService.mainPart.groups.every(e => e.count === 0);
  }
  async openComposer(e) {
    if (mSe(this.storageService) && e.type === "local") {
      const s = e.targetGroup,
        o = !s && this.shouldMaximizeAfterOpeningComposerInUnifiedMode(),
        a = this.composerViewsService.getDefaultLocation();
      await this.backgroundComposerService.showWindowForBcId({
        bcId: "root",
        skipFullScreenBcIdClear: !0
      });
      const c = aI(this.storageService, this.experimentService),
        l = c ? e.openInNewTab ?? !1 : !0;
      if (!l && (c || s)) {
        const u = s ?? this.chatEditorGroupService.getOrCreateChatEditorGroup(),
          h = u.activeEditor;
        if (h instanceof eS && h.composerId !== e.id) {
          const g = h.composerId;
          await u.replaceEditors([{
            editor: h,
            replacement: this.composerViewsService.createEditorInput(e.id),
            options: {
              pinned: !0
            }
          }]), this.composerDataService.setAllComposersData("selectedComposerIds", f => [...f.filter(v => v !== g && v !== e.id), e.id]);
        } else {
          const g = u.editors.find(f => f instanceof eS && f.composerId === e.id);
          await u.openEditor(g ?? this.composerViewsService.createEditorInput(e.id), {
            pinned: !0
          }), this.composerDataService.selectedComposerIds.includes(e.id) || this.composerDataService.setAllComposersData("selectedComposerIds", f => [...f.filter(v => v !== e.id), e.id]);
        }
        if (this.composerViewsService.setComposerLocation(e.id, "editor"), e.insertSelection) {
          const g = this.terminalService.getActiveInstance()?.hasFocus ?? !1;
          await this.composerService.insertSelectionIntoComposer(e.id, {
            origin: g ? "terminal" : "editor"
          });
        }
        this.chatEditorGroupService.getChatEditorGroupById(u.id) !== void 0 && !this.layoutService.isVisible("workbench.parts.auxiliarybar") && this.layoutService.setPartHidden(!1, "workbench.parts.auxiliarybar");
      } else await this.composerService.openComposer(e.id, {
        insertSelection: e.insertSelection,
        view: s ? "editor" : a,
        openInNewTab: l,
        transient: e.transient,
        targetGroup: s
      });
      if (e.mode !== void 0) {
        const u = this.composerDataService.getHandleIfLoaded(e.id);
        u && this.composerModesService.setComposerUnifiedMode(u, e.mode);
      }
      o && this.layoutService.isVisible("workbench.parts.auxiliarybar") && (await this.layoutService.setUnifiedMaximizeState(!0, {
        skipHideSidebar: !0
      })), this.selectComposer(e.id, "foreground", "programmatic"), this.composerViewsService.focus(e.id, !0);
      return;
    }
    if (e.type === "local" && this.composerService.shouldShowAcceptRejectAll(e.id) || (await this.commandService.executeCommand(Opm.ID)), e.type === "local") {
      await this.backgroundComposerService.showWindowForBcId({
        bcId: "root",
        skipFullScreenBcIdClear: !0
      }), await this.composerService.openComposer(e.id, {
        insertSelection: e.insertSelection,
        view: "pane",
        openInNewTab: !0
      });
      const s = this.composerDataService.selectedComposerId;
      if (e.id !== s && this.selectComposer(e.id, "foreground", "programmatic"), e.mode !== void 0) {
        const o = this.composerDataService.getHandleIfLoaded(e.id);
        o && this.composerModesService.setComposerUnifiedMode(o, e.mode);
      }
      this.composerViewsService.focus(e.id, !0), this.backgroundComposerDataService.setData("fullScreenWindowBcId", void 0);
      return;
    }
    await this.backgroundComposerService.openBackgroundComposerAsChat(e.id);
    const i = this.composerDataService.scanAllComposersForBackgroundAgentId(e.id);
    this.selectComposer(e.id, "background", "programmatic"), i && this.composerViewsService.focus(i, !0), this.backgroundComposerDataService.getDisplayPreference(e.id) === "machine" ? setTimeout(() => {
      this.backgroundComposerService.focusWindowForBcId({
        bcId: "root"
      });
    }, 10) : this.backgroundComposerService.showWindowForBcId({
      bcId: "root",
      skipFullScreenBcIdClear: !0
    });
  }
  async archiveOrUnarchiveBackgroundComposer(e, t, n) {
    if (this.backgroundComposerDataService.data.backgroundComposers.find(r => r.bcId === e)) {
      if (n && t) {
        await this.createNewComposer({}), this.backgroundComposerService.archiveBackgroundComposer(e);
        return;
      }
      t ? this.backgroundComposerService.archiveBackgroundComposer(e) : this.backgroundComposerService.unarchiveBackgroundComposer(e);
    }
  }
  async updateFocusedComposer(e) {
    const t = this.composerViewsService.getDefaultLocation();
    await this.composerService.openComposer(e, {
      view: t
    }), this.focusComposerInput();
  }
  canReuseEmptyComposerForDedup(e, t) {
    if (!e) return !0;
    const n = this.composerViewsService.getComposerLocation(e),
      i = this.composerViewsService.getComposerLocation(t);
    if (n !== i) return !1;
    if (n === "editor") {
      const r = this.composerViewsService.getEditorGroupForComposer(e),
        s = this.composerViewsService.getEditorGroupForComposer(t);
      return !!r && !!s && r.id === s.id;
    }
    return !0;
  }
  async createNewComposer(e) {
    this.composerNotificationService.clearNotification();
    const t = e?.initialLoad,
      n = e?.openInNewTab ?? !0,
      i = e?.targetGroup,
      r = e?.source ?? "keyboard_shortcut",
      s = {
        source: r
      };
    r === "keyboard_shortcut" && e?.keybinding && (s.keybinding = e.keybinding), this.analyticsService.trackEvent("agent_layout.new_agent_clicked", s);
    const o = mSe(this.storageService),
      a = o && !i && this.shouldMaximizeAfterOpeningComposerInUnifiedMode(),
      c = this.composerDataService.selectedComposerId,
      l = c ? this.composerDataService.getComposerDataIfLoaded(c) : void 0,
      u = l?.isSpec === !0;
    if (!t && !i) {
      let D;
      if (!u && l && IFn(l)) D = c;else {
        const L = this.composerDataService.selectedComposerIds;
        for (const O of L) {
          if (O === c) continue;
          const F = this.composerDataService.getComposerDataIfLoaded(O);
          if (F && !F.isSpec && !F.isProject && IFn(F)) {
            if (!this.canReuseEmptyComposerForDedup(c, O)) continue;
            D = O;
            break;
          }
        }
      }
      if (D) {
        await this.updateFocusedComposer(D), this.composerViewsService.focus(D, !0), this.selectComposer(D, "foreground", "programmatic"), a && this.layoutService.isVisible("workbench.parts.auxiliarybar") && (await this.layoutService.setUnifiedMaximizeState(!0, {
          skipHideSidebar: !0
        }));
        const L = this.composerDataService.getHandleIfLoaded(D);
        if (L && !this.composerUtilsService.isComposerEmpty(L)) {
          const O = L.data;
          if (O && tKi(O)) {
            const F = nKi(O);
            this.composerDataService.updateComposerData(L, {
              subtitle: F,
              isDraft: !0
            });
          }
          this.composerUtilsService.clearText(L);
        }
        return;
      }
    }
    const h = c ? this.composerModesService.getComposerUnifiedMode(c) : void 0,
      p = (l?.fullConversationHeadersOnly?.length ?? 0) === 0,
      g = !!l && !Gjt(l),
      b = {
        unifiedMode: !p && g && (h === "plan" || h === "debug" || h === "chat" || h === "multitask") ? h : "agent"
      };
    (l?.pendingCreateWorktree === !0 || l?.userPinnedWorktree === !0) && (b.pendingCreateWorktree = l.pendingCreateWorktree, b.userPinnedWorktree = l.userPinnedWorktree), !p && l && (b.richText = l.richText, b.text = l.text, b.context = PI(l.context));
    const y = this.composerViewsService.getDefaultLocation(),
      w = l ? o7(l) : !1,
      E = w ? void 0 : i,
      x = w ? "pane" : E ? "editor" : o ? y : "editor",
      A = w ? !0 : n,
      M = await this.composerService.createComposer({
        ignoreEmptyCheck: t === !0,
        openInNewTab: A,
        view: x,
        partialState: b,
        targetGroup: E
      });
    M ? (E || (await this.updateFocusedComposer(M.composerId)), this.selectComposer(M.composerId, "foreground", "programmatic"), this.composerViewsService.focus(M.composerId, !0), a && this.layoutService.isVisible("workbench.parts.auxiliarybar") && (await this.layoutService.setUnifiedMaximizeState(!0, {
      skipHideSidebar: !0
    }))) : this.logService.warn("[agent-mode] Failed to create new agent");
  }
  getActiveComposer() {
    if (this._currentActiveComposerId) return {
      id: this._currentActiveComposerId,
      type: this._currentActiveComposerType
    };
  }
  focusComposerInput() {
    const e = this.composerDataService.selectedComposerId;
    this.composerViewsService.focus(e, !0);
  }
  fireComposerChange(e, t, n) {
    if (!e || this._currentActiveComposerId === e && this._currentActiveComposerType === t) return;
    const i = {
      previousComposerId: this._currentActiveComposerId,
      previousType: this._currentActiveComposerType,
      currentComposerId: e,
      currentType: t,
      source: n
    };
    this._currentActiveComposerId = e, this._currentActiveComposerType = t, this.composerNotificationService.clearNotification(), this.agentLayoutEventService.fireDidChangeActiveComposer(i);
  }
  selectComposer(e, t, n = "sidebar-click") {
    this.fireComposerChange(e, t, n), t === "foreground" && this.composerDataService.setLastFocusedComposerId(e);
  }
  isInputFocused() {
    const e = rn.document.activeElement;
    return z_n(e) || Lgt(e) || e?.getAttribute("contenteditable") === "true";
  }
  addEnterKeyListener(e) {
    e && this.enterKeyListenerDisposables.add(dUS(e, this.onEnterKey));
  }
  setupEnterKeyListeners() {
    this.clearEnterKeyListeners(), this.addEnterKeyListener(rn.document.querySelector(".agents-pane")), this.addEnterKeyListener(rn.document.querySelector(".composer-pane") ?? rn.document.querySelector(".agent-layout")), this.addEnterKeyListener(rn.document.querySelector(".composer-messages-container")), this.addEnterKeyListener(rn.document.body);
  }
  clearEnterKeyListeners() {
    this.enterKeyListenerDisposables.clear();
  }
  storeLayoutState(e, t) {
    const n = e === "editor" ? r7 : $v,
      i = this.layoutService.isVisible("workbench.parts.sidebar");
    this.storageService.store(n.SIDEBAR_VISIBLE, i, 1, 0);
    const r = i ? this.layoutService.getSize("workbench.parts.sidebar").width : this.layoutService.getCachedVisibleSize("workbench.parts.sidebar");
    r && this.storageService.store(n.SIDEBAR_WIDTH, r, 1, 0);
    const s = this.layoutService.isVisible("workbench.parts.panel");
    this.storageService.store(n.PANEL_VISIBLE, s, 1, 0);
    let o, a;
    s && (o = this.layoutService.getSize("workbench.parts.panel").width, a = t?.panelHeight ?? this.layoutService.getSize("workbench.parts.panel").height, o && this.storageService.store(n.PANEL_WIDTH, o, 1, 0), a && this.storageService.store(n.PANEL_HEIGHT, a, 1, 0));
    const c = this.layoutService.isVisible("workbench.parts.editor", rn);
    e === "agent" && this.storageService.store($v.EDITOR_VISIBLE, c, 1, 0);
    let l;
    (c || e === "editor") && (l = this.layoutService.getSize("workbench.parts.editor").width, l && this.storageService.store(n.EDITOR_WIDTH, l, 1, 0));
    const u = this.layoutService.isVisible("workbench.parts.auxiliarybar");
    e === "editor" && this.storageService.store(r7.AUXILIARYBAR_VISIBLE, u, 1, 0), e === "agent" && this.storageService.store($v.AUXILIARYBAR_VISIBLE, u, 1, 0);
    let h;
    (u || e === "agent") && (h = this.layoutService.getSize("workbench.parts.auxiliarybar").width, h && this.storageService.store(n.AUXILIARYBAR_WIDTH, h, 1, 0));
    const p = this.layoutService.isVisible("workbench.parts.statusbar", rn);
    this.storageService.store(r7.STATUS_BAR_VISIBLE, p, 1, 0);
  }
  async enableUnificationMode(e) {
    if (this.enablingUnificationPromise) {
      await this.enablingUnificationPromise;
      return;
    }
    this.ensureTitlebarVisibilityPreferenceInitialized(), this.enablingUnificationPromise = (async () => {
      this.enablingUnification = !0, this.localUnificationModeState = !0;
      try {
        this.editorGroupsService.activeGroup?.focus(), this.storeLayoutState("editor", e), this.layoutService.setPartHidden(!0, "workbench.parts.auxiliarybar");
        const n = (this.storageService.get($v.SIDEBAR_LOCATION, 1) ?? this.storageService.get($v.SIDEBAR_LOCATION_AGENT_OVERRIDE, -1)) === "right" ? "right" : "left";
        await this.setUnifiedSidebarLocation(n);
        const i = this.composerDataService.allComposersData.allComposers;
        let r = this.composerDataService.selectedComposerId,
          s;
        if (!r && i.length > 0 && (r = i[0].composerId), r) await this.composerViewsService.close(r), await this.updateFocusedComposer(r), s = r;else {
          const o = await this.composerService.createComposer({
            view: "pane",
            unifiedMode: "agent",
            openInNewTab: !0,
            skipClose: !0
          });
          o && (await this.composerService.openComposer(o.composerId, {
            view: "pane"
          }), s = o.composerId);
        }
        s && (await this.composerService.openComposer(s, {
          view: "pane"
        }), this.focusComposerInput()), rn.requestAnimationFrame(() => {
          this.storageService.get("workbench.unifiedSidebar.hidden", 1) === void 0 && this.storageService.store("workbench.unifiedSidebar.hidden", "false", 1, 1), this.wasMaximizedBeforeDisablingUnification && (this.layoutService.setUnifiedMaximizeState(!0), this.wasMaximizedBeforeDisablingUnification = !1);
        });
        return;
      } catch (t) {
        throw this.logService.error("[agent-layout] Failed to atomically enable unification mode:", t), t;
      } finally {
        setTimeout(() => {
          this.enablingUnification = !1, this.enablingUnificationPromise = void 0, this.clearGlobalTogglingFlag();
        }, 200);
      }
    })(), await this.enablingUnificationPromise;
  }
  normalizeSidebarPreference(e) {
    return e === "left" || e === void 0 ? "left" : "right";
  }
  isValidAgentSidebarLocation(e) {
    return e === "left" || e === "right";
  }
};
ann.UNIFIED_SIDEBAR_STARTUP_SWITCH_WINDOW_MS = 3e4, ann = re([C(0, wt), C(1, Qy), C(2, iE), C(3, Qs), C(4, ys), C(5, PC), C(6, Yo), C(7, Wn), C(8, Af), C(9, rEt), C(10, Ed), C(11, Gn), C(12, zr), C(13, qt), C(14, _n), C(15, hn), C(16, Vc), C(17, Tn), C(18, ei), C(19, Oc), C(20, ah), C(21, Fne), C(22, Qtt), C(23, nr), C(24, Yh)], ann), un(LN, ann, 1), I(), we(), hi(), wi(), wm(), nt(), lo(), pr(), W0(), ms(), Nc(), qx(), I(), Np(), J$(), Su(), xo(), gn(), Ov(), Ct(), ga(), we(), Ya(), Ui(), qn(), sR(), Ls(), Qt(), eo(), Mbe(), yZ(), Wi(), Mn(), nt(), Xn(), tr(), lo(), sd(), qp(), Vn(), em(), fv(), di(), ea(), B0(), icr(), Gc(), aEi(), $i(), jr(), Ks(), Tu(), UR(), dB(), Y6n(), y8(), XCt(), upe(), rl(), HNe(), p9(), WI(), CC(), h$e(), GLe(), wF(), z7n(), I(), qn();
var fUS = 1e3,
  vUS = 256 * 1024;
function xym(e) {
  const t = e.beforeFileContents ?? "",
    n = e.afterFileContents ?? "",
    i = Aym(e.added),
    r = Aym(e.removed);
  return i !== void 0 && r !== void 0 && (i > 0 || r > 0) ? {
    linesAdded: i,
    linesRemoved: r,
    skipLineCounts: !0
  } : _US(t, n) ? {
    skipLineCounts: !1
  } : {
    linesAdded: i ?? 0,
    linesRemoved: r ?? 0,
    skipLineCounts: !0
  };
}
function Aym(e) {
  if (!(typeof e != "number" || !Number.isInteger(e) || e < 0)) return e;
}
function _US(e, t) {
  return e.length + t.length === 0 || e.length + t.length > vUS ? !1 : e.indexOf("\0") === -1 && t.indexOf("\0") === -1;
}
var Bfa = class {
  constructor(e = Date.now, t = fUS, n = () => new Promise(i => Gre(i))) {
    this.now = e, this.budgetMs = t, this.yieldFn = n, this.sliceStartedAt = this.now();
  }
  async afterItem(e) {
    if (e?.aborted) throw new DOMException("Operation was aborted", "AbortError");
    this.now() - this.sliceStartedAt <= this.budgetMs || (await this.yieldFn(), this.sliceStartedAt = this.now());
  }
};
function Ufa(e) {
  return e instanceof DOMException && e.name === "AbortError";
}
I();
function bUS(e) {
  if (!e) return e;
  let t = e;
  return t = t.replace(/<!--[\s\S]*?-->/g, ""), t = t.replace(/<details>[\s\S]*?<summary>[\s\S]*?Additional Locations[\s\S]*?<\/summary>[\s\S]*?<\/details>/gi, ""), t = t.replace(/<a[^>]*>[\s\S]*?<picture>[\s\S]*?<\/picture>[\s\S]*?<\/a>/gi, ""), t = t.replace(/<a[^>]*>[\s\S]*?<img[^>]*alt="Fix in (?:Cursor|Web)"[^>]*>[\s\S]*?<\/a>/gi, ""), t = t.replace(/&nbsp;/g, " "), t = t.replace(/\s*@PR:\s*[^\n]*$/gm, ""), t = t.replace(/\n{3,}/g, `

`), t = t.trim(), t;
}
I(), Qt();
function Rym(e, t) {
  if (t.scheme === "file") return Ae.file(e);
  const n = e.replace(/\\/g, "/"),
    i = n.startsWith("/") ? n : `/${n}`;
  return Ae.from({
    scheme: t.scheme,
    authority: t.authority,
    path: i
  });
}
I(), Fo(), Qt();
async function yUS(e, t, n) {
  const {
    prNumber: i,
    prUrl: r,
    owner: s,
    repo: o,
    title: a,
    description: c,
    headRef: l,
    baseRef: u,
    resources: h,
    prDir: p,
    commentThreads: g
  } = n;
  try {
    (await e.exists(p)) && (await e.del(p, {
      recursive: !0,
      useTrash: !1
    })), await e.createFolder(p);
    const f = Ae.joinPath(p, "diffs");
    await e.createFolder(f);
    const v = [],
      b = [],
      y = new Set();
    for (const F of h) try {
      const H = F.modifiedUri?.path || F.originalUri?.path || "unknown",
        B = SUS(H, y),
        G = await kUS(H, F.originalContents ?? "", F.modifiedContents ?? "", F.status, t),
        j = Ae.joinPath(f, `${B}.diff`);
      await e.writeFile(j, Ai.fromString(G)), v.push(G), b.push({
        path: H.replace(/^\//, ""),
        diffFileName: `${B}.diff`,
        status: F.status ?? "modified",
        diffSizeChars: G.length,
        diffLines: G.split(`
`).length,
        originalSizeChars: (F.originalContents ?? "").length
      });
    } catch {}
    const w = v.join(`

`),
      E = Ae.joinPath(p, "all.diff");
    await e.writeFile(E, Ai.fromString(w));
    const x = w.length,
      A = w.split(`
`).length;
    let M = 0,
      D = 0;
    if (g && g.length > 0) {
      M = g.length, D = g.filter(G => !G.isResolved).length;
      const F = {};
      for (const G of g) {
        const j = G.path;
        F[j] || (F[j] = []), F[j].push(G);
      }
      for (const G of Object.keys(F)) F[G].sort((j, q) => (j.line ?? 0) - (q.line ?? 0));
      const H = {
          prNumber: i,
          url: r,
          fetchedAt: new Date().toISOString(),
          totalThreads: M,
          unresolvedThreads: D,
          resolvedThreads: M - D,
          threadsByFile: F
        },
        B = Ae.joinPath(p, "comments.json");
      await e.writeFile(B, Ai.fromString(JSON.stringify(H, null, 2)));
    }
    const L = {
        prNumber: i,
        url: r,
        owner: s,
        repo: o,
        title: a,
        description: c,
        headRef: l,
        baseRef: u,
        fetchedAt: new Date().toISOString(),
        totalFiles: h.length,
        totalDiffSizeChars: x,
        totalDiffLines: A,
        files: b,
        totalCommentThreads: M,
        unresolvedCommentThreads: D
      },
      O = Ae.joinPath(p, "summary.json");
    return await e.writeFile(O, Ai.fromString(JSON.stringify(L, null, 2))), p.fsPath;
  } catch {
    return;
  }
}
function SUS(e, t) {
  let n = e.replace(/^\//, "").replace(/\//g, "__").replace(/[^a-zA-Z0-9_.-]/g, "_"),
    i = n,
    r = 1;
  for (; t.has(i);) i = `${n}_${r}`, r++;
  return t.add(i), i;
}
async function kUS(e, t, n, i, r) {
  let s = "";
  if (s += `--- a${e}
`, s += `+++ b${e}
`, i === "added") s += `@@ NEW FILE @@
`, s += n.split(`
`).map(o => `+${o}`).join(`
`);else if (i === "deleted") s += `@@ DELETED FILE @@
`, s += t.split(`
`).map(o => `-${o}`).join(`
`);else {
    const o = await r.computeDiffAndFormat(t, n);
    if (o && o.chunks.length > 0) for (const a of o.chunks) s += a.diffString + `
`;else s += `@@ MODIFIED FILE @@
`, s += `--- Original content ---
${t}
`, s += `--- Modified content ---
${n}
`;
  }
  return s;
}
function $fa(e) {
  try {
    const n = new URL(e).pathname.split("/").filter(Boolean),
      i = n.findIndex(r => r.toLowerCase() === "pull" || r.toLowerCase() === "pulls");
    if (n.length >= 4 && i >= 2) {
      const r = n[0],
        s = n[1].replace(/\.git$/, ""),
        o = n[i + 1],
        a = Number(o);
      return !r || !s || !Number.isFinite(a) ? void 0 : {
        owner: r,
        repo: s,
        number: a
      };
    }
    return;
  } catch {
    return;
  }
}
p$e();