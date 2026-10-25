var sjn = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A) {
    super(), this.instantiationService = t, this.composerEventService = e, this.backgroundComposerDataService = n, this.composerDataService = i, this.editorGroupsService = r, this.composerModesService = s, this.analyticsService = o, this.commandService = a, this.terminalService = l, this.agentLayoutEventService = c, this.lifecycleService = u, this.logService = d, this.experimentService = h, this.configurationService = p, this.storageService = f, this.editorService = g, this.layoutService = _, this.contextKeyService = b, this.workspaceContextService = y, this.viewsService = S, this.viewDescriptorService = k, this.chatEditorGroupService = w, this.composerNotificationService = T, this.environmentService = I, this.structuredLogService = A, this.suppressSidebarPositionReactions = 0, this.showDebugTabs = Sc("AgentLayoutService.showDebugTabs", !1), this.enterKeyListenerDisposables = this._register(new Pt()), this.disablingUnification = !1, this.enablingUnification = !1, this.wasMaximizedBeforeDisablingUnification = !1, this.unifiedSidebarStartupTimestampMs = Date.now(), this.hasLoggedStartupUnifiedSidebarSwitch = !1, this.onEnterKey = j => {
      r0e(j) && j.target === j.currentTarget && j.key === "Enter" && !this.isInputFocused() && (j.preventDefault(), this.focusComposerInput());
    }, this.localUnificationModeState = H9e(this.storageService);
    const P = this.configurationService.getValue("workbench.sideBar.location"),
      M = this.normalizeSidebarPreference(P);
    this.defaultSidebarPosition = Sc("AgentLayoutService.defaultSidebarState", M);
    const N = this.storageService.get(cS.SIDEBAR_LOCATION, 1);
    if (!this.isValidAgentSidebarLocation(N)) {
      const j = this.storageService.get(cS.SIDEBAR_LOCATION_AGENT_OVERRIDE, -1);
      if (this.isValidAgentSidebarLocation(j)) this.structuredLogService.error("layout", "AgentLayoutService constructor restored missing SIDEBAR_LOCATION from agent override", void 0, {
        previousSidebarLocation: N,
        agentOverride: j,
        normalizedSidebarLocation: M
      }), this.storageService.store(cS.SIDEBAR_LOCATION, j, 1, 1);else {
        const $ = this.storageService.get(cS.SIDEBAR_LOCATION, -1);
        if (this.isValidAgentSidebarLocation($)) this.structuredLogService.error("layout", "AgentLayoutService constructor restored missing SIDEBAR_LOCATION from legacy application scope", void 0, {
          previousSidebarLocation: N,
          agentOverride: j,
          legacyApplicationSidebarLocation: $,
          normalizedSidebarLocation: M,
          reason: "legacy_application_sidebar_location_recovery"
        }), this.storageService.store(cS.SIDEBAR_LOCATION, $, 1, 1), this.storageService.store(cS.SIDEBAR_LOCATION_AGENT_OVERRIDE, $, -1, 0);else {
          const H = M === "left" ? "right" : "left";
          this.structuredLogService.info("layout", "AgentLayoutService constructor initialized missing SIDEBAR_LOCATION from primary config fallback", {
            previousSidebarLocation: N,
            agentOverride: j,
            legacyApplicationSidebarLocation: $,
            normalizedSidebarLocation: M,
            fallbackUnifiedSidebarLocation: H
          }), this.storageService.store(cS.SIDEBAR_LOCATION, H, 1, 1);
        }
      }
    }
    const O = ass.bindTo(this.contextKeyService),
      U = () => {
        const j = this.storageService.get(cS.SIDEBAR_LOCATION, 1);
        let $;
        if (j === "left" || j === "right") $ = j;else try {
          $ = (this.layoutService.getSideBarPosition?.() ?? 0) === 0 ? "right" : "left";
        } catch {
          $ = "right";
        }
        O.set($);
      };
    U(), this._register(this.storageService.onDidChangeValue(1, cS.SIDEBAR_LOCATION, this._store)(j => {
      j?.external !== !0 && U();
    })), this._register(this.storageService.onDidChangeValue(-1, "cursor/unifiedAppLayout", this._store)(j => {
      if (j?.external !== !0 || this.isTogglingUnificationMode(!1)) return;
      const $ = H9e(this.storageService),
        H = this.localUnificationModeState ?? !1;
      if (this.structuredLogService.error("layout", "AgentLayoutService observed external unifiedAppLayout change", void 0, {
        isGlass: this.environmentService.isGlass,
        workbenchState: this.workspaceContextService.getWorkbenchState(),
        isEmptyWorkspace: this.workspaceContextService.getWorkbenchState() === 1,
        migrateEditorModeEnabled: oR0(this.experimentService),
        migrateForceUnified: this.storageService.getBoolean(iQt, -1, !1),
        externalEvent: j?.external === !0,
        currentUnifiedAppLayout: Lh(this.storageService, "unifiedAppLayout"),
        shouldBeAgentMode: $,
        wasAgentMode: H,
        isTogglingLocally: this.isTogglingUnificationMode(!1)
      }), $ && !H) {
        if (this.localUnificationModeState = !0, this.environmentService.isGlass) return;
        this.enableUnificationMode().then(() => {
          this.storageService.get("workbench.unifiedSidebar.hidden", 1) === "true" || this.layoutService.setPartHidden(!1, "workbench.parts.unifiedsidebar");
        });
      }
    })), this._register(this.configurationService.onDidChangeConfiguration(j => {
      if (!j.affectsConfiguration("workbench.sideBar.location") || this.suppressSidebarPositionReactions > 0 || SIb()) return;
      const $ = this.configurationService.getValue("workbench.sideBar.location");
      if (!$) return;
      const H = $ === "left" ? "left" : "right";
      if (H9e(this.storageService)) {
        const z = H === "left" ? "right" : "left",
          K = this.storageService.get(cS.SIDEBAR_LOCATION, 1);
        if (K === z) return;
        const Y = this.layoutService.getSideBarPosition() === 0 ? "right" : "left";
        if (this.isValidAgentSidebarLocation(K) && K === Y) return;
        this.storageService.store(cS.SIDEBAR_LOCATION, z, 1, 1), this.storageService.store(cS.SIDEBAR_LOCATION_AGENT_OVERRIDE, z, -1, 0);
        return;
      }
      this.defaultSidebarPosition.set(H, void 0);
    })), this._register(this.editorService.onDidActiveEditorChange(() => {
      const j = this.editorService.activeEditor;
      j instanceof jk && this.selectComposer(j.composerId, "foreground", "tab-click");
    })), this.setupAnalytics(), this._register(this.layoutService.onDidChangePartVisibility(() => {
      this.layoutService.isVisible("workbench.parts.panel") || this.isInputFocused() || (this.chatEditorGroupService.hasVisibleChat() ? this.focusComposerInput() : this.layoutService.isVisible("workbench.parts.editor", Ut) && this.editorGroupsService.mainPart.activeGroup.focus());
    })), this._register(this.lifecycleService.onBeforeShutdown(() => {
      this.storeLayoutState("agent"), this._storeUnifiedSidebarWidth();
      const $ = Xag({
        layoutService: this.layoutService,
        storageService: this.storageService,
        experimentService: this.experimentService
      });
      if ($ === "auxiliaryBar") this.layoutService.setPartHidden(!1, "workbench.parts.auxiliarybar");else if ($ === "editor") {
        this.layoutService.setPartHidden(!1, "workbench.parts.editor", Ut), this.layoutService.isVisible("workbench.parts.panel") || this.layoutService.setPartHidden(!0, "workbench.parts.panel");
        const H = _.mainContainerDimension.width;
        this.layoutService.setSize("workbench.parts.editor", {
          width: H * .5,
          height: this.layoutService.getSize("workbench.parts.editor").height
        });
      }
    })), this.setupEnterKeyListeners(), this._register(this.viewsService.onDidChangeViewContainerVisibility(({
      id: j,
      visible: $,
      location: H
    }) => {
      if (!$ || H !== 2) return;
      const W = this.viewDescriptorService.getViewContainerById(j);
      if (!W) return;
      const z = this.composerDataService.getComposerIdFromViewContainer(W);
      z && this.selectComposer(z, "foreground", "tab-click");
    }));
  }
  get composerViewsService() {
    return this.instantiationService.invokeFunction(t => t.get(Uy));
  }
  get composerService() {
    return this.instantiationService.invokeFunction(t => t.get(ep));
  }
  get composerUtilsService() {
    return this.instantiationService.invokeFunction(t => t.get(FM));
  }
  get backgroundComposerService() {
    return this.instantiationService.invokeFunction(t => t.get(XS));
  }
  dispose() {
    this.clearEnterKeyListeners(), super.dispose();
  }
  isTogglingUnificationMode(t = !0) {
    return this.enablingUnification || this.disablingUnification ? !0 : t ? this.storageService.get("cursor/unificationToggleInProgress", -1) === "true" : !1;
  }
  markTogglingStart(t) {
    t ? this.enablingUnification = !0 : this.disablingUnification = !0, this.storageService.store("cursor/unificationToggleInProgress", "true", -1, 1);
  }
  clearGlobalTogglingFlag() {
    this.storageService.store("cursor/unificationToggleInProgress", "false", -1, 1);
  }
  _storeUnifiedSidebarWidth() {
    const t = this.storageService.get("workbench.unifiedSidebar.size", 1),
      e = t !== void 0 ? Number(t) : void 0,
      n = this.layoutService.mainContainerDimension.width,
      i = Math.min(n * .2, 260),
      r = e ? Math.min(e, i) : i;
    r > 0 && Number.isFinite(r) && this.storageService.store("workbench.unifiedSidebar.size", String(r), 1, 1);
  }
  ensureTitlebarVisibilityPreferenceInitialized() {
    _Iw(this.storageService, "show");
  }
  async setUnifiedSidebarLocation(t) {
    this.setUnifiedSidebarLocationPromise && (await this.setUnifiedSidebarLocationPromise), this.setUnifiedSidebarLocationPromise = this._setUnifiedSidebarLocationImpl(t);
    try {
      await this.setUnifiedSidebarLocationPromise;
    } finally {
      this.setUnifiedSidebarLocationPromise = void 0;
    }
  }
  async _setUnifiedSidebarLocationImpl(t) {
    const e = this.storageService.get(cS.SIDEBAR_LOCATION, 1),
      n = t === "left" ? 1 : 0,
      i = this.layoutService.getSideBarPosition(),
      r = H9e(this.storageService);
    if (i === n) {
      e !== t && !SIb() && (this.storageService.store(cS.SIDEBAR_LOCATION, t, 1, 1), this.storageService.store(cS.SIDEBAR_LOCATION_AGENT_OVERRIDE, t, -1, 0));
      return;
    }
    const s = i === 0 ? "right" : "left";
    this.maybeLogStartupUnifiedSidebarSwitch(s, t, {
      currentStoredLocation: e,
      isUnified: r
    }), this.storageService.store(cS.SIDEBAR_LOCATION, t, 1, 1), this.storageService.store(cS.SIDEBAR_LOCATION_AGENT_OVERRIDE, t, -1, 0);
    const o = t === "left" ? "right" : "left",
      a = async () => {
        this.layoutService.getSideBarPosition() !== n && (await this.commandService.executeCommand(rAt.ID)), r && this.configurationService.getValue("workbench.sideBar.location") !== o && (await this.configurationService.updateValue("workbench.sideBar.location", o, 8));
      };
    r ? await this.withSidebarOverride(a) : await a();
  }
  maybeLogStartupUnifiedSidebarSwitch(t, e, n) {
    if (this.hasLoggedStartupUnifiedSidebarSwitch || t === e) return;
    const i = Date.now() - this.unifiedSidebarStartupTimestampMs;
    i > sjn.UNIFIED_SIDEBAR_STARTUP_SWITCH_WINDOW_MS || (this.hasLoggedStartupUnifiedSidebarSwitch = !0, this.structuredLogService.error("layout", "AgentLayoutService unified sidebar switched sides shortly after startup", void 0, {
      fromUnifiedLocation: t,
      toUnifiedLocation: e,
      elapsedSinceStartupMs: i,
      startupSwitchWindowMs: sjn.UNIFIED_SIDEBAR_STARTUP_SWITCH_WINDOW_MS,
      currentStoredLocation: n.currentStoredLocation,
      isUnified: n.isUnified
    }));
  }
  async withSidebarOverride(t) {
    this.suppressSidebarPositionReactions++;
    try {
      return await t();
    } finally {
      this.suppressSidebarPositionReactions--;
    }
  }
  setupAnalytics() {
    const t = this.environmentService.isGlass ? sn.filter(this.composerEventService.onDidSendRequestForWorkspace, n => n.workspaceIdentifier.id === this.workspaceContextService.getWorkspace().id) : this.composerEventService.onDidSendRequest,
      e = sn.filter(t, n => n.origin !== "wakeup");
    this._register(e(n => {
      this.analyticsService.trackEvent("agent_layout.submit", {
        invocationID: n.generationUUID
      });
    })), this._register(DeI(this.terminalService, this.analyticsService));
  }
  shouldMaximizeAfterOpeningComposerInUnifiedMode() {
    return N2l(this.storageService) && !this.layoutService.isVisible("workbench.parts.auxiliarybar") && this.layoutService.isVisible("workbench.parts.editor", Ut) && !this.layoutService.isVisible("workbench.parts.panel") && this.editorGroupsService.mainPart.groups.every(t => t.count === 0);
  }
  async openComposer(t) {
    if (H9e(this.storageService) && t.type === "local") {
      const s = t.targetGroup,
        o = !s && this.shouldMaximizeAfterOpeningComposerInUnifiedMode(),
        a = this.composerViewsService.getDefaultLocation();
      await this.backgroundComposerService.showWindowForBcId({
        bcId: "root",
        skipFullScreenBcIdClear: !0
      });
      const l = NP(this.storageService, this.experimentService),
        c = l ? t.openInNewTab ?? !1 : !0;
      if (!c && (l || s)) {
        const u = s ?? this.chatEditorGroupService.getOrCreateChatEditorGroup(),
          d = u.activeEditor;
        if (d instanceof jk && d.composerId !== t.id) {
          const p = d.composerId;
          await u.replaceEditors([{
            editor: d,
            replacement: this.composerViewsService.createEditorInput(t.id),
            options: {
              pinned: !0
            }
          }]), this.composerDataService.setAllComposersData("selectedComposerIds", f => [...f.filter(g => g !== p && g !== t.id), t.id]);
        } else {
          const p = u.editors.find(f => f instanceof jk && f.composerId === t.id);
          await u.openEditor(p ?? this.composerViewsService.createEditorInput(t.id), {
            pinned: !0
          }), this.composerDataService.selectedComposerIds.includes(t.id) || this.composerDataService.setAllComposersData("selectedComposerIds", f => [...f.filter(g => g !== t.id), t.id]);
        }
        if (this.composerViewsService.setComposerLocation(t.id, "editor"), t.insertSelection) {
          const p = this.terminalService.getActiveInstance()?.hasFocus ?? !1;
          await this.composerService.insertSelectionIntoComposer(t.id, {
            origin: p ? "terminal" : "editor"
          });
        }
        this.chatEditorGroupService.getChatEditorGroupById(u.id) !== void 0 && !this.layoutService.isVisible("workbench.parts.auxiliarybar") && this.layoutService.setPartHidden(!1, "workbench.parts.auxiliarybar");
      } else await this.composerService.openComposer(t.id, {
        insertSelection: t.insertSelection,
        view: s ? "editor" : a,
        openInNewTab: c,
        transient: t.transient,
        targetGroup: s
      });
      if (t.mode !== void 0) {
        const u = this.composerDataService.getHandleIfLoaded(t.id);
        u && this.composerModesService.setComposerUnifiedMode(u, t.mode);
      }
      o && this.layoutService.isVisible("workbench.parts.auxiliarybar") && (await this.layoutService.setUnifiedMaximizeState(!0, {
        skipHideSidebar: !0
      })), this.selectComposer(t.id, "foreground", "programmatic"), this.composerViewsService.focus(t.id, !0);
      return;
    }
    if (t.type === "local" && this.composerService.shouldShowAcceptRejectAll(t.id) || (await this.commandService.executeCommand(HXl.ID)), t.type === "local") {
      await this.backgroundComposerService.showWindowForBcId({
        bcId: "root",
        skipFullScreenBcIdClear: !0
      }), await this.composerService.openComposer(t.id, {
        insertSelection: t.insertSelection,
        view: "pane",
        openInNewTab: !0
      });
      const s = this.composerDataService.selectedComposerId;
      if (t.id !== s && this.selectComposer(t.id, "foreground", "programmatic"), t.mode !== void 0) {
        const o = this.composerDataService.getHandleIfLoaded(t.id);
        o && this.composerModesService.setComposerUnifiedMode(o, t.mode);
      }
      this.composerViewsService.focus(t.id, !0), this.backgroundComposerDataService.setData("fullScreenWindowBcId", void 0);
      return;
    }
    await this.backgroundComposerService.openBackgroundComposerAsChat(t.id);
    const i = this.composerDataService.scanAllComposersForBackgroundAgentId(t.id);
    this.selectComposer(t.id, "background", "programmatic"), i && this.composerViewsService.focus(i, !0), this.backgroundComposerDataService.getDisplayPreference(t.id) === "machine" ? setTimeout(() => {
      this.backgroundComposerService.focusWindowForBcId({
        bcId: "root"
      });
    }, 10) : this.backgroundComposerService.showWindowForBcId({
      bcId: "root",
      skipFullScreenBcIdClear: !0
    });
  }
  async archiveOrUnarchiveBackgroundComposer(t, e, n) {
    if (this.backgroundComposerDataService.data.backgroundComposers.find(r => r.bcId === t)) {
      if (n && e) {
        await this.createNewComposer({}), this.backgroundComposerService.archiveBackgroundComposer(t);
        return;
      }
      e ? this.backgroundComposerService.archiveBackgroundComposer(t) : this.backgroundComposerService.unarchiveBackgroundComposer(t);
    }
  }
  async updateFocusedComposer(t) {
    const e = this.composerViewsService.getDefaultLocation();
    await this.composerService.openComposer(t, {
      view: e
    }), this.focusComposerInput();
  }
  canReuseEmptyComposerForDedup(t, e) {
    if (!t) return !0;
    const n = this.composerViewsService.getComposerLocation(t),
      i = this.composerViewsService.getComposerLocation(e);
    if (n !== i) return !1;
    if (n === "editor") {
      const r = this.composerViewsService.getEditorGroupForComposer(t),
        s = this.composerViewsService.getEditorGroupForComposer(e);
      return !!r && !!s && r.id === s.id;
    }
    return !0;
  }
  async createNewComposer(t) {
    this.composerNotificationService.clearNotification();
    const e = t?.initialLoad,
      n = t?.openInNewTab ?? !0,
      i = t?.targetGroup,
      r = t?.source ?? "keyboard_shortcut",
      s = {
        source: r
      };
    r === "keyboard_shortcut" && t?.keybinding && (s.keybinding = t.keybinding), this.analyticsService.trackEvent("agent_layout.new_agent_clicked", s);
    const o = H9e(this.storageService),
      a = o && !i && this.shouldMaximizeAfterOpeningComposerInUnifiedMode(),
      l = this.composerDataService.selectedComposerId,
      c = l ? this.composerDataService.getComposerDataIfLoaded(l) : void 0,
      u = c?.isSpec === !0;
    if (!e && !i) {
      let I;
      if (!u && c && iTi(c)) I = l;else {
        const A = this.composerDataService.selectedComposerIds;
        for (const P of A) {
          if (P === l) continue;
          const M = this.composerDataService.getComposerDataIfLoaded(P);
          if (M && !M.isSpec && !M.isProject && iTi(M)) {
            if (!this.canReuseEmptyComposerForDedup(l, P)) continue;
            I = P;
            break;
          }
        }
      }
      if (I) {
        await this.updateFocusedComposer(I), this.composerViewsService.focus(I, !0), this.selectComposer(I, "foreground", "programmatic"), a && this.layoutService.isVisible("workbench.parts.auxiliarybar") && (await this.layoutService.setUnifiedMaximizeState(!0, {
          skipHideSidebar: !0
        }));
        const A = this.composerDataService.getHandleIfLoaded(I);
        if (A && !this.composerUtilsService.isComposerEmpty(A)) {
          const P = A.data;
          if (P && Fts(P)) {
            const M = Bts(P);
            this.composerDataService.updateComposerData(A, {
              subtitle: M,
              isDraft: !0
            });
          }
          this.composerUtilsService.clearText(A);
        }
        return;
      }
    }
    const d = l ? this.composerModesService.getComposerUnifiedMode(l) : void 0,
      h = (c?.fullConversationHeadersOnly?.length ?? 0) === 0,
      p = !!c && !qIn(c),
      _ = {
        unifiedMode: !h && p && (d === "plan" || d === "debug" || d === "chat" || d === "multitask") ? d : "agent"
      };
    (c?.pendingCreateWorktree === !0 || c?.userPinnedWorktree === !0) && (_.pendingCreateWorktree = c.pendingCreateWorktree, _.userPinnedWorktree = c.userPinnedWorktree), !h && c && (_.richText = c.richText, _.text = c.text, _.context = SS(c.context));
    const b = this.composerViewsService.getDefaultLocation(),
      y = c ? qV(c) : !1,
      S = y ? void 0 : i,
      k = y ? "pane" : S ? "editor" : o ? b : "editor",
      w = y ? !0 : n,
      T = await this.composerService.createComposer({
        ignoreEmptyCheck: e === !0,
        openInNewTab: w,
        view: k,
        partialState: _,
        targetGroup: S
      });
    T ? (S || (await this.updateFocusedComposer(T.composerId)), this.selectComposer(T.composerId, "foreground", "programmatic"), this.composerViewsService.focus(T.composerId, !0), a && this.layoutService.isVisible("workbench.parts.auxiliarybar") && (await this.layoutService.setUnifiedMaximizeState(!0, {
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
    const t = this.composerDataService.selectedComposerId;
    this.composerViewsService.focus(t, !0);
  }
  fireComposerChange(t, e, n) {
    if (!t || this._currentActiveComposerId === t && this._currentActiveComposerType === e) return;
    const i = {
      previousComposerId: this._currentActiveComposerId,
      previousType: this._currentActiveComposerType,
      currentComposerId: t,
      currentType: e,
      source: n
    };
    this._currentActiveComposerId = t, this._currentActiveComposerType = e, this.composerNotificationService.clearNotification(), this.agentLayoutEventService.fireDidChangeActiveComposer(i);
  }
  selectComposer(t, e, n = "sidebar-click") {
    this.fireComposerChange(t, e, n), e === "foreground" && this.composerDataService.setLastFocusedComposerId(t);
  }
  isInputFocused() {
    const t = Ut.document.activeElement;
    return g7t(t) || ant(t) || t?.getAttribute("contenteditable") === "true";
  }
  addEnterKeyListener(t) {
    t && this.enterKeyListenerDisposables.add(MeI(t, this.onEnterKey));
  }
  setupEnterKeyListeners() {
    this.clearEnterKeyListeners(), this.addEnterKeyListener(Ut.document.querySelector(".agents-pane")), this.addEnterKeyListener(Ut.document.querySelector(".composer-pane") ?? Ut.document.querySelector(".agent-layout")), this.addEnterKeyListener(Ut.document.querySelector(".composer-messages-container")), this.addEnterKeyListener(Ut.document.body);
  }
  clearEnterKeyListeners() {
    this.enterKeyListenerDisposables.clear();
  }
  storeLayoutState(t, e) {
    const n = t === "editor" ? $G : cS,
      i = this.layoutService.isVisible("workbench.parts.sidebar");
    this.storageService.store(n.SIDEBAR_VISIBLE, i, 1, 0);
    const r = i ? this.layoutService.getSize("workbench.parts.sidebar").width : this.layoutService.getCachedVisibleSize("workbench.parts.sidebar");
    r && this.storageService.store(n.SIDEBAR_WIDTH, r, 1, 0);
    const s = this.layoutService.isVisible("workbench.parts.panel");
    this.storageService.store(n.PANEL_VISIBLE, s, 1, 0);
    let o, a;
    s && (o = this.layoutService.getSize("workbench.parts.panel").width, a = e?.panelHeight ?? this.layoutService.getSize("workbench.parts.panel").height, o && this.storageService.store(n.PANEL_WIDTH, o, 1, 0), a && this.storageService.store(n.PANEL_HEIGHT, a, 1, 0));
    const l = this.layoutService.isVisible("workbench.parts.editor", Ut);
    t === "agent" && this.storageService.store(cS.EDITOR_VISIBLE, l, 1, 0);
    let c;
    (l || t === "editor") && (c = this.layoutService.getSize("workbench.parts.editor").width, c && this.storageService.store(n.EDITOR_WIDTH, c, 1, 0));
    const u = this.layoutService.isVisible("workbench.parts.auxiliarybar");
    t === "editor" && this.storageService.store($G.AUXILIARYBAR_VISIBLE, u, 1, 0), t === "agent" && this.storageService.store(cS.AUXILIARYBAR_VISIBLE, u, 1, 0);
    let d;
    (u || t === "agent") && (d = this.layoutService.getSize("workbench.parts.auxiliarybar").width, d && this.storageService.store(n.AUXILIARYBAR_WIDTH, d, 1, 0));
    const h = this.layoutService.isVisible("workbench.parts.statusbar", Ut);
    this.storageService.store($G.STATUS_BAR_VISIBLE, h, 1, 0);
  }
  async enableUnificationMode(t) {
    if (this.enablingUnificationPromise) {
      await this.enablingUnificationPromise;
      return;
    }
    this.ensureTitlebarVisibilityPreferenceInitialized(), this.enablingUnificationPromise = (async () => {
      this.enablingUnification = !0, this.localUnificationModeState = !0;
      try {
        this.editorGroupsService.activeGroup?.focus(), this.storeLayoutState("editor", t), this.layoutService.setPartHidden(!0, "workbench.parts.auxiliarybar");
        const n = (this.storageService.get(cS.SIDEBAR_LOCATION, 1) ?? this.storageService.get(cS.SIDEBAR_LOCATION_AGENT_OVERRIDE, -1)) === "right" ? "right" : "left";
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
        }), this.focusComposerInput()), Ut.requestAnimationFrame(() => {
          this.storageService.get("workbench.unifiedSidebar.hidden", 1) === void 0 && this.storageService.store("workbench.unifiedSidebar.hidden", "false", 1, 1), this.wasMaximizedBeforeDisablingUnification && (this.layoutService.setUnifiedMaximizeState(!0), this.wasMaximizedBeforeDisablingUnification = !1);
        });
        return;
      } catch (e) {
        throw this.logService.error("[agent-layout] Failed to atomically enable unification mode:", e), e;
      } finally {
        setTimeout(() => {
          this.enablingUnification = !1, this.enablingUnificationPromise = void 0, this.clearGlobalTogglingFlag();
        }, 200);
      }
    })(), await this.enablingUnificationPromise;
  }
  normalizeSidebarPreference(t) {
    return t === "left" || t === void 0 ? "left" : "right";
  }
  isValidAgentSidebarLocation(t) {
    return t === "left" || t === "right";
  }
};
sjn.UNIFIED_SIDEBAR_STARTUP_SWITCH_WINDOW_MS = 3e4, sjn = Ae([F(0, _n), F(1, Xb), F(2, RA), F(3, no), F(4, wa), F(5, hk), F(6, Zr), F(7, sr), F(8, uy), F(9, UIt), F(10, Cp), F(11, Ni), F(12, Pr), F(13, fi), F(14, yi), F(15, mr), F(16, Td), F(17, Dr), F(18, kr), F(19, bb), F(20, KS), F(21, zle), F(22, pTt), F(23, cs), F(24, qh)], sjn), Cn(E$, sjn, 1), E(), Ve(), Yi(), ds(), US(), kt(), kc(), To(), Q4(), sa(), cd(), LF(), mFi(), E(), Ef(), _z(), qu(), ba(), Xn(), Kg(), qt(), Gl(), Ve(), Qc(), Rr(), Ri(), GN(), Da(), Sn(), ta(), yPe(), Kae(), fs(), Un(), kt(), Xi(), Gs(), kc(), wu(), Hm(), er(), jm(), g_(), wr(), lFi(), Ss(), j1(), hgs(), S3n(), uAt(), Nd(), $na(), $o(), ao(), bs(), sh(), A2(), $B(), jRi(), cG(), Lzt(), eTe(), Hl(), Fze(), t7(), C2(), LC(), Bze(), Fqe(), BB(), mFi(), Gpv(), uFi(), E(), Ri();
var LeI = 1e3,
  OeI = 256 * 1024;
function kIb(t) {
  const e = t.beforeFileContents ?? "",
    n = t.afterFileContents ?? "",
    i = wIb(t.added),
    r = wIb(t.removed);
  return i !== void 0 && r !== void 0 && (i > 0 || r > 0) ? {
    linesAdded: i,
    linesRemoved: r,
    skipLineCounts: !0
  } : FeI(e, n) ? {
    skipLineCounts: !1
  } : {
    linesAdded: i ?? 0,
    linesRemoved: r ?? 0,
    skipLineCounts: !0
  };
}
function wIb(t) {
  if (!(typeof t != "number" || !Number.isInteger(t) || t < 0)) return t;
}
function FeI(t, e) {
  return t.length + e.length === 0 || t.length + e.length > OeI ? !1 : t.indexOf("\0") === -1 && e.indexOf("\0") === -1;
}
var YWc = class {
  constructor(t = Date.now, e = LeI, n = () => new Promise(i => Mde(i))) {
    this.now = t, this.budgetMs = e, this.yieldFn = n, this.sliceStartedAt = this.now();
  }
  async afterItem(t) {
    if (t?.aborted) throw new DOMException("Operation was aborted", "AbortError");
    this.now() - this.sliceStartedAt <= this.budgetMs || (await this.yieldFn(), this.sliceStartedAt = this.now());
  }
};
function XWc(t) {
  return t instanceof DOMException && t.name === "AbortError";
}
E();
function BeI(t) {
  if (!t) return t;
  let e = t;
  return e = e.replace(/<!--[\s\S]*?-->/g, ""), e = e.replace(/<details>[\s\S]*?<summary>[\s\S]*?Additional Locations[\s\S]*?<\/summary>[\s\S]*?<\/details>/gi, ""), e = e.replace(/<a[^>]*>[\s\S]*?<picture>[\s\S]*?<\/picture>[\s\S]*?<\/a>/gi, ""), e = e.replace(/<a[^>]*>[\s\S]*?<img[^>]*alt="Fix in (?:Cursor|Web)"[^>]*>[\s\S]*?<\/a>/gi, ""), e = e.replace(/&nbsp;/g, " "), e = e.replace(/\s*@PR:\s*[^\n]*$/gm, ""), e = e.replace(/\n{3,}/g, `

`), e = e.trim(), e;
}
E(), Sn();
function CIb(t, e) {
  if (e.scheme === "file") return st.file(t);
  const n = t.replace(/\\/g, "/"),
    i = n.startsWith("/") ? n : `/${n}`;
  return st.from({
    scheme: e.scheme,
    authority: e.authority,
    path: i
  });
}
E(), za(), Sn();
async function UeI(t, e, n) {
  const {
    prNumber: i,
    prUrl: r,
    owner: s,
    repo: o,
    title: a,
    description: l,
    headRef: c,
    baseRef: u,
    resources: d,
    prDir: h,
    commentThreads: p
  } = n;
  try {
    (await t.exists(h)) && (await t.del(h, {
      recursive: !0,
      useTrash: !1
    })), await t.createFolder(h);
    const f = st.joinPath(h, "diffs");
    await t.createFolder(f);
    const g = [],
      _ = [],
      b = new Set();
    for (const M of d) try {
      const N = M.modifiedUri?.path || M.originalUri?.path || "unknown",
        O = jeI(N, b),
        U = await $eI(N, M.originalContents ?? "", M.modifiedContents ?? "", M.status, e),
        j = st.joinPath(f, `${O}.diff`);
      await t.writeFile(j, Ar.fromString(U)), g.push(U), _.push({
        path: N.replace(/^\//, ""),
        diffFileName: `${O}.diff`,
        status: M.status ?? "modified",
        diffSizeChars: U.length,
        diffLines: U.split(`
`).length,
        originalSizeChars: (M.originalContents ?? "").length
      });
    } catch {}
    const y = g.join(`

`),
      S = st.joinPath(h, "all.diff");
    await t.writeFile(S, Ar.fromString(y));
    const k = y.length,
      w = y.split(`
`).length;
    let T = 0,
      I = 0;
    if (p && p.length > 0) {
      T = p.length, I = p.filter(U => !U.isResolved).length;
      const M = {};
      for (const U of p) {
        const j = U.path;
        M[j] || (M[j] = []), M[j].push(U);
      }
      for (const U of Object.keys(M)) M[U].sort((j, $) => (j.line ?? 0) - ($.line ?? 0));
      const N = {
          prNumber: i,
          url: r,
          fetchedAt: new Date().toISOString(),
          totalThreads: T,
          unresolvedThreads: I,
          resolvedThreads: T - I,
          threadsByFile: M
        },
        O = st.joinPath(h, "comments.json");
      await t.writeFile(O, Ar.fromString(JSON.stringify(N, null, 2)));
    }
    const A = {
        prNumber: i,
        url: r,
        owner: s,
        repo: o,
        title: a,
        description: l,
        headRef: c,
        baseRef: u,
        fetchedAt: new Date().toISOString(),
        totalFiles: d.length,
        totalDiffSizeChars: k,
        totalDiffLines: w,
        files: _,
        totalCommentThreads: T,
        unresolvedCommentThreads: I
      },
      P = st.joinPath(h, "summary.json");
    return await t.writeFile(P, Ar.fromString(JSON.stringify(A, null, 2))), h.fsPath;
  } catch {
    return;
  }
}
function jeI(t, e) {
  let n = t.replace(/^\//, "").replace(/\//g, "__").replace(/[^a-zA-Z0-9_.-]/g, "_"),
    i = n,
    r = 1;
  for (; e.has(i);) i = `${n}_${r}`, r++;
  return e.add(i), i;
}
async function $eI(t, e, n, i, r) {
  let s = "";
  if (s += `--- a${t}
`, s += `+++ b${t}
`, i === "added") s += `@@ NEW FILE @@
`, s += n.split(`
`).map(o => `+${o}`).join(`
`);else if (i === "deleted") s += `@@ DELETED FILE @@
`, s += e.split(`
`).map(o => `-${o}`).join(`
`);else {
    const o = await r.computeDiffAndFormat(e, n);
    if (o && o.chunks.length > 0) for (const a of o.chunks) s += a.diffString + `
`;else s += `@@ MODIFIED FILE @@
`, s += `--- Original content ---
${e}
`, s += `--- Modified content ---
${n}
`;
  }
  return s;
}
function QWc(t) {
  try {
    const n = new URL(t).pathname.split("/").filter(Boolean),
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
flt();