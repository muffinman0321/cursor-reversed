constructor(t) {
      super(), this.parent = t, this._onDidChangeZenMode = this._register(new be()), this.onDidChangeZenMode = this._onDidChangeZenMode.event, this._onDidChangeMainEditorCenteredLayout = this._register(new be()), this.onDidChangeMainEditorCenteredLayout = this._onDidChangeMainEditorCenteredLayout.event, this._onDidChangePanelAlignment = this._register(new be()), this.onDidChangePanelAlignment = this._onDidChangePanelAlignment.event, this._onDidChangeWindowMaximized = this._register(new be()), this.onDidChangeWindowMaximized = this._onDidChangeWindowMaximized.event, this._onDidChangePanelPosition = this._register(new be()), this.onDidChangePanelPosition = this._onDidChangePanelPosition.event, this._onDidChangePartVisibility = this._register(new be()), this.onDidChangePartVisibility = this._onDidChangePartVisibility.event, this._onDidChangeNotificationsVisibility = this._register(new be()), this.onDidChangeNotificationsVisibility = this._onDidChangeNotificationsVisibility.event, this._onDidLayoutMainContainer = this._register(new be()), this.onDidLayoutMainContainer = this._onDidLayoutMainContainer.event, this._onDidChangeWorkbenchInsets = this._register(new be()), this.onDidChangeWorkbenchInsets = this._onDidChangeWorkbenchInsets.event, this._onDidLayoutActiveContainer = this._register(new be()), this.onDidLayoutActiveContainer = this._onDidLayoutActiveContainer.event, this._onDidLayoutContainer = this._register(new be()), this.onDidLayoutContainer = this._onDidLayoutContainer.event, this._onDidAddContainer = this._register(new be()), this.onDidAddContainer = this._onDidAddContainer.event, this._onDidChangeActiveContainer = this._register(new be()), this.onDidChangeActiveContainer = this._onDidChangeActiveContainer.event, this.wasMaximized = !1, this.panelHeightPercentageBeforeMaximize = void 0, this.panelVisibleBeforeMaximize = void 0, this.sidebarWidthPercentageBeforeMaximize = void 0, this.sidebarVisibleBeforeMaximize = void 0, this.auxiliaryBarWidthPercentageBeforeMaximize = void 0, this.unifiedSidebarWidthPercentageBeforeMaximize = void 0, this.onboardingAgentIntroLayoutOnStartup = !1, this.startupTimestampMs = Date.now(), this.hasLoggedEarlySidebarVisualFlip = !1, this.mainContainer = document.createElement("div"), this.containerStylesLoaded = new Map(), this.parts = new Map(), this.initialized = !1, this.isTogglingUnifiedMaximization = !1, this.agentModeTabsEnforcement = void 0, this.disposed = !1, this._openedDefaultEditors = !1, this.whenReadyPromise = new $p(), this.whenReady = this.whenReadyPromise.p, this.whenRestoredPromise = new $p(), this.whenRestored = this.whenRestoredPromise.p, this.restored = !1;
    }
    get activityBarDirection() {
      return this.configurationService.getValue(u9e);
    }
    get activeContainer() {
      return this.getContainerFromDocument(_C());
    }
    get containers() {
      const t = [];
      for (const {
        window: n
      } of TV()) t.push(this.getContainerFromDocument(n.document));
      return t;
    }
    getContainerFromDocument(t) {
      return t === this.mainContainer.ownerDocument ? this.mainContainer : t.body.getElementsByClassName("monaco-workbench")[0];
    }
    whenContainerStylesLoaded(t) {
      return this.containerStylesLoaded.get(t.vscodeWindowId);
    }
    get mainContainerDimension() {
      return this._mainContainerDimension;
    }
    get activeContainerDimension() {
      return this.getContainerDimension(this.activeContainer);
    }
    getContainerDimension(t) {
      return t === this.mainContainer ? this.mainContainerDimension : wV(t);
    }
    get mainContainerOffset() {
      return this.computeContainerOffset(rn);
    }
    get activeContainerOffset() {
      return this.computeContainerOffset(Ii(this.activeContainer));
    }
    computeContainerOffset(t) {
      let n = 0,
        i = 0;
      this.isVisible("workbench.parts.banner") && (n = this.getPart("workbench.parts.banner").maximumHeight, i = n);
      const r = this.isVisible("workbench.parts.titlebar", t),
        s = this.isNoTitlebarLayoutActive(),
        o = s ? 0 : this.getPart("workbench.parts.titlebar").maximumHeight;
      return n += o, i = n, r && !s && this.configurationService.getValue("window.commandCenter") !== !1 && (i = 6), {
        top: n,
        quickPickTop: i
      };
    }
    isNoTitlebarLayoutActive() {
      return tat(this.contextKeyService);
    }
    toggleMaximizedPanel() {
      const t = this.workbenchGrid.getViewSize(this.panelPartView),
        n = this.getPanelPosition(),
        i = this.isPanelMaximized();
      if (i) this.setEditorHidden(!1), this.workbenchGrid.resizeView(this.panelPartView, {
        width: U2(n) ? t.width : this.stateModel.getRuntimeValue(Sa.PANEL_LAST_NON_MAXIMIZED_WIDTH),
        height: U2(n) ? this.stateModel.getRuntimeValue(Sa.PANEL_LAST_NON_MAXIMIZED_HEIGHT) : t.height
      });else {
        const s = this.isUnifiedMode() && !U2(n) && this.isVisible("workbench.parts.auxiliarybar") ? this.getSize("workbench.parts.auxiliarybar").width : void 0;
        this.isVisible("workbench.parts.panel") && (U2(n) ? this.stateModel.setRuntimeValue(Sa.PANEL_LAST_NON_MAXIMIZED_HEIGHT, t.height) : this.stateModel.setRuntimeValue(Sa.PANEL_LAST_NON_MAXIMIZED_WIDTH, t.width)), this.setEditorHidden(!0), s !== void 0 && Number.isFinite(s) && s > 0 && this.isVisible("workbench.parts.auxiliarybar") && this.setSize("workbench.parts.auxiliarybar", {
          width: s,
          height: this.getSize("workbench.parts.auxiliarybar").height
        });
      }
      this.stateModel.setRuntimeValue(Sa.PANEL_WAS_LAST_MAXIMIZED, !i), this.updatePanelMaximizedClass();
    }
    wouldLeaveOnlyStatusBarVisible(t) {
      const n = ["workbench.parts.editor", "workbench.parts.panel", "workbench.parts.sidebar", "workbench.parts.auxiliarybar", "workbench.parts.unifiedsidebar"];
      let i = 0;
      for (const r of n) r !== t && this.isVisible(r) && i++;
      return i === 0;
    }
    async toggleUnifiedMaximizeState() {
      const t = this.agentChatMaximizedContext?.get() ?? this.wasMaximized ?? !this.isVisible("workbench.parts.editor");
      await this.setUnifiedMaximizeState(!t);
    }
    toggleExpandAuxiliaryBar() {
      const t = !!this.workbenchGrid,
        n = !!this.auxiliaryBarPartView,
        i = this.isVisible("workbench.parts.auxiliarybar"),
        r = t && n ? this.workbenchGrid.isViewExpanded(this.auxiliaryBarPartView) : !1;
      !t || !n || !i || (r ? this.workbenchGrid.distributeViewSizes() : this.workbenchGrid.expandView(this.auxiliaryBarPartView));
    }
    async setUnifiedMaximizeState(t, n) {
      if (!this.workbenchGrid) {
        this.wasMaximized = t, this.agentChatMaximizedContext?.set(t);
        return;
      }
      if (this.isTogglingUnifiedMaximization = !0, t) {
        const i = this.workbenchGrid.getViewSize(this.panelPartView);
        this.mainContainerDimension.height > 0 ? this.panelHeightPercentageBeforeMaximize = i.height / this.mainContainerDimension.height : this.panelHeightPercentageBeforeMaximize = void 0, this.panelVisibleBeforeMaximize = this.isVisible("workbench.parts.panel");
        const r = this.isVisible("workbench.parts.sidebar"),
          s = this.workbenchGrid.getViewSize(this.sideBarPartView);
        if (this.sidebarVisibleBeforeMaximize = r, r ? this.mainContainerDimension.width > 0 && (this.sidebarWidthPercentageBeforeMaximize = s.width / this.mainContainerDimension.width) : this.sidebarWidthPercentageBeforeMaximize = void 0, this.isVisible("workbench.parts.auxiliarybar")) {
          const a = this.workbenchGrid.getViewSize(this.auxiliaryBarPartView);
          this.mainContainerDimension.width > 0 && (this.auxiliaryBarWidthPercentageBeforeMaximize = a.width / this.mainContainerDimension.width);
        }
        if (this.isVisible("workbench.parts.unifiedsidebar")) {
          const a = this.workbenchGrid.getViewSize(this.unifiedSidebarPartView);
          this.mainContainerDimension.width > 0 && (this.unifiedSidebarWidthPercentageBeforeMaximize = a.width / this.mainContainerDimension.width);
        } else this.unifiedSidebarWidthPercentageBeforeMaximize = void 0;
        await this.chatEditorGroupService.ensureChatVisibleOrCreate(), n?.skipHideSidebar || this.setSideBarHidden(!0, !0), this.setPanelHidden(!0, !0), this.setEditorHidden(!0, !0), n?.skipHideSidebar && this.isVisible("workbench.parts.sidebar") && this.setSize("workbench.parts.sidebar", {
          width: s.width,
          height: this.getSize("workbench.parts.sidebar").height
        });
      } else {
        const i = this.isVisible("workbench.parts.sidebar"),
          r = this.getSize("workbench.parts.sidebar").width,
          s = this.isVisible("workbench.parts.panel"),
          o = this.isVisible("workbench.parts.unifiedsidebar") ? this.getSize("workbench.parts.unifiedsidebar").width / this.mainContainerDimension.width : 0,
          c = (this.unifiedSidebarWidthPercentageBeforeMaximize ?? 0) - o;
        this.setEditorHidden(!1, !0);
        const l = (this.auxiliaryBarWidthPercentageBeforeMaximize ?? .4) + c / 2;
        if (this.isVisible("workbench.parts.auxiliarybar") && l) {
          const p = Math.floor(this.mainContainerDimension.width * l);
          this.setSize("workbench.parts.auxiliarybar", {
            width: p,
            height: this.getSize("workbench.parts.auxiliarybar").height
          });
        }
        if (s || (this.panelVisibleBeforeMaximize ?? !1)) {
          const p = this.mainContainerDimension.height,
            g = this.panelHeightPercentageBeforeMaximize ?? .3,
            f = g > .8 || g < .1 ? .3 : g,
            v = p * f;
          this.setSize("workbench.parts.panel", {
            width: this.getSize("workbench.parts.panel").width,
            height: v
          }), this.setPanelHidden(!1, !0);
        } else this.setPanelHidden(!0, !0);
        if (i || (this.sidebarVisibleBeforeMaximize ?? !1)) {
          if (this.setSideBarHidden(!1, !0), i) this.setSize("workbench.parts.sidebar", {
            width: r,
            height: this.getSize("workbench.parts.sidebar").height
          });else {
            const p = this.sidebarWidthPercentageBeforeMaximize ?? .2,
              g = Math.floor(this.mainContainerDimension.width * p);
            this.setSize("workbench.parts.sidebar", {
              width: g,
              height: this.getSize("workbench.parts.sidebar").height
            });
          }
        } else this.setSideBarHidden(!0, !0);
      }
      this.wasMaximized = t, this.agentChatMaximizedContext?.set(t), this.stateModel.save(!0, !1), queueMicrotask(() => {
        this.isTogglingUnifiedMaximization = !1;
      });
    }
    initLayout(t) {
      this.environmentService = t.get(fH), this.configurationService = t.get(qt), this.hostService = t.get(ec), this.contextService = t.get(ei), this.storageService = t.get(_n), this.workingCopyBackupService = t.get(wH), this.themeService = t.get(Gr), this.extensionService = t.get(Ua), this.logService = t.get(Gn), this.structuredLogService = t.get(Yh), this.auxiliaryWindowService = t.get(den), this.contextKeyService = t.get(Tn), this.experimentService = t.get(zr), this.chatEditorGroupService = t.get(Fne), this.agentChatMaximizedContext = ype.bindTo(this.contextKeyService), this.editorService = t.get(hn), this.mainPartEditorService = this.editorService.createScoped("main", this._store), this.editorGroupService = t.get(ys), this.viewDescriptorService = t.get(ah), this.titleService = t.get(men), this.notificationService = t.get(pi), this.statusBarService = t.get(CS), this.composerEventService = t.get(Qy), this.agentLayoutService = t.get(LN), this.composerService = t.get(Hh), this.appLayoutService = t.get(d9), this.agentLayoutService = t.get(LN), t.get(Uat), this.unifiedSidebarVisibleContextKey = kBn.bindTo(this.contextKeyService), this.agentSurfaceVisibleContextKey = wBn.bindTo(this.contextKeyService), this.updateUnifiedSidebarVisibleContextKey(), this.registerLayoutListeners(), this.initLayoutState(t.get(Ed), t.get(Mi));
    }
    registerLayoutListeners() {
      const t = () => {
        const i = [...this.composerService.composerIdToAiOpenedFiles.values()],
          r = new Set();
        for (const c of i) for (const l of c) r.add(l);
        const s = this.editorGroupService.mainPart.activeGroup;
        if (s?.editors.length === 1) for (const c of s.editors) {
          const l = c.resource?.toString();
          if (l && r.has(l)) return;
        }
        if (this.isTogglingUnifiedMaximization) return;
        const o = this.editorGroupService.mainPart.groups.some(c => c.editors.length);
        !this.isVisible("workbench.parts.editor") && o && this.setUnifiedMaximizeState(!1);
      };
      this.editorGroupService.whenRestored.then(() => {
        this._register(this.mainPartEditorService.onDidActiveEditorChange(t)), this._register(this.editorGroupService.mainPart.onDidActivateGroup(t)), this._register(this.mainPartEditorService.onWillOpenEditor(() => t())), this._register(this.mainPartEditorService.onDidActiveEditorChange(() => this.centerMainEditorLayout(this.stateModel.getRuntimeValue(Sa.MAIN_EDITOR_CENTERED))));
        const i = async () => {
            if (!fJo(this.storageService) || this.isTogglingUnifiedMaximization || this.isVisible("workbench.parts.panel", rn) || !this.isVisible("workbench.parts.auxiliarybar", rn)) return;
            !this.editorGroupService.mainPart.groups.some(c => c.count > 0) && this.isVisible("workbench.parts.editor", rn) && (await this.setUnifiedMaximizeState(!0, {
              skipHideSidebar: !0
            }));
          },
          r = a => {
            const c = new We();
            c.add(a.onDidCloseEditor(() => {
              queueMicrotask(() => {
                i().catch(l => {
                  this.logService.error("[Layout] Error in autoHideMainEditorWhenEmpty:", l);
                });
              });
            })), c.add(It.once(a.onWillDispose)(() => {
              c.dispose();
            }));
          };
        for (const a of this.editorGroupService.mainPart.groups) r(a);
        this._register(this.editorGroupService.mainPart.onDidAddGroup(a => {
          r(a);
        }));
        let s = this.isVisible("workbench.parts.panel", rn),
          o = this.isVisible("workbench.parts.auxiliarybar", rn);
        this._register(this.onDidChangePartVisibility(() => {
          const a = this.isVisible("workbench.parts.panel", rn),
            c = s && !a;
          s = a;
          const l = this.isVisible("workbench.parts.auxiliarybar", rn),
            u = !o && l;
          o = l, !(!c && !u) && queueMicrotask(() => {
            i().catch(h => {
              this.logService.error("[Layout] Error in autoHideMainEditorWhenEmpty:", h);
            });
          });
        }));
      }), this._register(this.configurationService.onDidChangeConfiguration(i => {
        [...HKk, "workbench.sideBar.location", "workbench.statusBar.visible"].some(r => i.affectsConfiguration(r)) && this.doUpdateLayoutConfiguration();
      })), this._register(this.composerEventService.onWindowInWindowChangedTitleBar(() => {
        this.stateModel.fireChangedState(Sa.STATUSBAR_HIDDEN), this.doUpdateLayoutConfiguration();
      })), this._register(this.onDidChangePartVisibility(() => {
        this.updateCustomTitleBarVisibility();
      })), this._register(iue(i => this.onFullscreenChanged(i))), ara(rn, yV(rn)), this._register(tYe(() => {
        ara(rn, yV(rn));
      })), this._register(iue(() => {
        ara(rn, yV(rn));
      })), this._register(this.editorGroupService.mainPart.onDidAddGroup(() => this.centerMainEditorLayout(this.stateModel.getRuntimeValue(Sa.MAIN_EDITOR_CENTERED)))), this._register(this.editorGroupService.mainPart.onDidRemoveGroup(() => this.centerMainEditorLayout(this.stateModel.getRuntimeValue(Sa.MAIN_EDITOR_CENTERED)))), this._register(this.editorGroupService.mainPart.onDidChangeGroupMaximized(() => this.centerMainEditorLayout(this.stateModel.getRuntimeValue(Sa.MAIN_EDITOR_CENTERED)))), this._register(Yt(this.mainContainer, On.SCROLL, () => this.mainContainer.scrollTop = 0)), (Ho || ff || Fl) && !E8(this.configurationService) && this._register(this.titleService.onMenubarVisibilityChange(i => this.onMenubarToggled(i))), this._register(this.themeService.onDidColorThemeChange(() => this.updateWindowsBorder())), this._register(this.hostService.onDidChangeFocus(i => this.onWindowFocusChanged(i))), this._register(this.hostService.onDidChangeActiveWindow(() => this.onActiveWindowChanged())), Fl && typeof navigator.windowControlsOverlay == "object" && this._register(Yt(navigator.windowControlsOverlay, "geometrychange", () => this.onDidChangeWCO())), this._register(this.auxiliaryWindowService.onDidOpenAuxiliaryWindow(({
        window: i,
        disposables: r
      }) => {
        const s = i.window.vscodeWindowId;
        this.containerStylesLoaded.set(s, i.whenStylesHaveLoaded), i.whenStylesHaveLoaded.then(() => this.containerStylesLoaded.delete(s)), r.add(en(() => this.containerStylesLoaded.delete(s)));
        const o = r.add(new We());
        this._onDidAddContainer.fire({
          container: i.container,
          disposables: o
        }), r.add(i.onDidLayout(a => this.handleContainerDidLayout(i.container, a)));
      }));
    }
    onMenubarToggled(t) {
      if (t !== this.state.runtime.menuBar.toggled) {
        this.state.runtime.menuBar.toggled = t;
        const n = I7e(this.configurationService);
        Fl && n === "toggle" ? this.workbenchGrid.setViewVisible(this.titleBarPartView, this.shouldShowTitleBar(this.state.runtime.menuBar.toggled, rn)) : this.state.runtime.mainWindowFullscreen && (n === "toggle" || n === "classic") && this.workbenchGrid.setViewVisible(this.titleBarPartView, this.shouldShowTitleBar(this.state.runtime.menuBar.toggled, rn)), this.handleContainerDidLayout(this.mainContainer, this._mainContainerDimension);
      }
    }
    handleContainerDidLayout(t, n) {
      t === this.mainContainer && this._onDidLayoutMainContainer.fire(n), e$c(t) && this._onDidLayoutActiveContainer.fire(n), this._onDidLayoutContainer.fire({
        container: t,
        dimension: n
      });
    }
    onFullscreenChanged(t) {
      t === rn.vscodeWindowId && (this.state.runtime.mainWindowFullscreen = yV(rn), this.state.runtime.mainWindowFullscreen ? this.mainContainer.classList.add("fullscreen") : (this.mainContainer.classList.remove("fullscreen"), this.stateModel.getRuntimeValue(Sa.ZEN_MODE_EXIT_INFO).transitionedToFullScreen && this.isZenModeActive() && this.toggleZenMode()), this.workbenchGrid && (this.workbenchGrid.edgeSnapping = this.state.runtime.mainWindowFullscreen), this.workbenchGrid && x7e(this.configurationService) && (this.workbenchGrid.setViewVisible(this.titleBarPartView, this.shouldShowTitleBar(this.state.runtime.menuBar.toggled, rn)), this.updateWindowsBorder(!0)));
    }
    onActiveWindowChanged() {
      const t = this.getActiveContainerId();
      this.state.runtime.activeContainerId !== t && (this.state.runtime.activeContainerId = t, this.updateWindowsBorder(), this._onDidChangeActiveContainer.fire());
    }
    onWindowFocusChanged(t) {
      this.state.runtime.hasFocus !== t && (this.state.runtime.hasFocus = t, this.updateWindowsBorder());
    }
    getActiveContainerId() {
      const t = this.activeContainer;
      return Ii(t).vscodeWindowId;
    }
    isUnifiedMode() {
      return ph(this.storageService, "unifiedAppLayout") === N3.Agent;
    }
    doUpdateLayoutConfiguration(t) {
      this.updateCustomTitleBarVisibility(), this.mainContainer.classList.toggle("native-titlebar", E8(this.configurationService)), this.updateMenubarVisibility(!!t), this.editorGroupService.whenRestored.then(() => this.centerMainEditorLayout(this.stateModel.getRuntimeValue(Sa.MAIN_EDITOR_CENTERED), t));
    }
    setSideBarPosition(t) {
      if (!Fqk(this.parts, this.activityBarDirection === "vertical")) {
        this.stateModel.setRuntimeValue(Sa.SIDEBAR_POSITION, t);
        return;
      }
      const n = this.activityBarDirection === "vertical" ? this.getPart("workbench.parts.activitybar") : void 0,
        i = this.getPart("workbench.parts.sidebar"),
        r = this.getPart("workbench.parts.auxiliarybar"),
        s = this.getPart("workbench.parts.unifiedsidebar"),
        o = t === 0 ? "left" : "right",
        a = t === 1 ? "left" : "right",
        c = this.getPanelAlignment(),
        l = this.getPanelPosition();
      this.stateModel.setRuntimeValue(Sa.SIDEBAR_POSITION, t);
      const u = n ? al(n.getContainer()) : void 0,
        h = al(i.getContainer()),
        p = al(r.getContainer()),
        g = al(s.getContainer()),
        f = rn.document.body,
        v = f?.getAttribute("data-sidebar-position"),
        b = h.classList.contains("left") ? "left" : h.classList.contains("right") ? "right" : void 0,
        y = v === "left" || v === "right" ? v : b;
      this.maybeLogEarlySidebarVisualFlip(y, o, {
        previousBodySidebarPosition: v,
        previousSidebarClassPosition: b,
        panelAlignment: c,
        panelPosition: l
      }), u?.classList.remove(a), h.classList.remove(a), u?.classList.add(o), h.classList.add(o), p.classList.remove(o), p.classList.add(a), g.classList.remove(o), g.classList.add(a), f && f.setAttribute("data-sidebar-position", o), n?.updateStyles(), i.updateStyles(), r.updateStyles(), s.updateStyles(), this.adjustPartPositions(t, c, l);
    }
    maybeLogEarlySidebarVisualFlip(t, n, i) {
      const r = Date.now() - this.startupTimestampMs;
      this.hasLoggedEarlySidebarVisualFlip || t === void 0 || t === n || r > L7a.EARLY_SIDEBAR_VISUAL_FLIP_WINDOW_MS || (this.hasLoggedEarlySidebarVisualFlip = !0, this.structuredLogService.error("layout", "Layout.setSideBarPosition early visual sidebar flip detected", void 0, {
        previousVisualSidebarPosition: t,
        nextVisualSidebarPosition: n,
        elapsedSinceStartupMs: r,
        startupSwitchWindowMs: L7a.EARLY_SIDEBAR_VISUAL_FLIP_WINDOW_MS,
        ...i
      }));
    }
    updateWindowsBorder(t = !1) {
      if (Fl || Ho || (Ho || ff) && sQi(this.configurationService) || E8(this.configurationService)) return;
      const n = this.themeService.getColorTheme(),
        i = n.getColor(Q6o),
        r = n.getColor(J6o),
        s = this.hasMainWindowBorder();
      for (const o of this.containers) {
        const a = o === this.mainContainer,
          c = this.activeContainer === o;
        let l = !1;
        if (!this.state.runtime.mainWindowFullscreen && (i || r)) {
          l = !0;
          const u = c && this.state.runtime.hasFocus ? i : r ?? i;
          o.style.setProperty("--window-border-color", u?.toString() ?? "transparent");
        }
        a && (this.state.runtime.mainWindowBorder = l), o.classList.toggle("border", l);
      }
      !t && s !== this.hasMainWindowBorder() && this.layout();
    }
    initLayoutState(t, n) {
      this._mainContainerDimension = wV(this.parent, o$m), this.stateModel = this._register(new GKk(this.storageService, this.configurationService, this.contextService, this.agentLayoutService, this.experimentService, this.environmentService, this.structuredLogService)), this.stateModel.load(this._mainContainerDimension);
      const i = this.getSideBarPosition(),
        r = rn.document.body;
      r && r.setAttribute("data-sidebar-position", i === 0 ? "left" : "right");
      const s = this.contextService.getWorkbenchState() === 1,
        o = this.isUnifiedMode();
      if (Hqk(this.storageService, {
        isGlass: this.environmentService.isGlass === !0,
        isEmptyWorkspace: s,
        isUnified: o === !0
      }), o && s && (this.stateModel.setRuntimeValue(Sa.SIDEBAR_HIDDEN, !0), this.stateModel.setRuntimeValue(Sa.PANEL_HIDDEN, !0), this.stateModel.setRuntimeValue(Sa.AUXILIARYBAR_HIDDEN, !0), this.stateModel.setRuntimeValue(Sa.EDITOR_HIDDEN, !1)), !this.environmentService.isGlass && this.storageService.get(iYe, -1) === "true") {
        const v = this.storageService.get(_gt, -1);
        let b = !1;
        if (v) try {
          b = this.contextService.isCurrentWorkspace(Ae.parse(v));
        } catch {
          this.storageService.remove(_gt, -1), this.storageService.store(iYe, "false", -1, 1);
        } else this.storageService.store(iYe, "false", -1, 1);
        b && (this.onboardingAgentIntroLayoutOnStartup = !0, this.storageService.store(iYe, "false", -1, 1), this.storageService.remove(_gt, -1), this.storageService.store("workbench.unifiedSidebar.hidden", "true", 1, 1), this.stateModel.setRuntimeValue(Sa.SIDEBAR_HIDDEN, !0), this.stateModel.setRuntimeValue(Sa.PANEL_HIDDEN, !0), this.stateModel.setRuntimeValue(Sa.AUXILIARYBAR_HIDDEN, !1), this.stateModel.setRuntimeValue(Sa.EDITOR_HIDDEN, !1));
      }
      const a = this.storageService.get(r7.STATUS_BAR_VISIBLE, 1);
      a === "false" ? (this.stateModel.setRuntimeValue(Sa.STATUSBAR_HIDDEN, !0), this.configurationService.updateValue("workbench.statusBar.visible", !1)) : a === "true" && (this.stateModel.setRuntimeValue(Sa.STATUSBAR_HIDDEN, !1), this.configurationService.updateValue("workbench.statusBar.visible", !0));
      const c = D9p({
        layoutService: this,
        storageService: this.storageService,
        experimentService: this.experimentService
      });
      c === "auxiliaryBar" && !this.environmentService.isGlass ? this.stateModel.setRuntimeValue(Sa.AUXILIARYBAR_HIDDEN, !1) : (c === "editor" || this.environmentService.isGlass) && (this.stateModel.setRuntimeValue(Sa.EDITOR_HIDDEN, !1), this.environmentService.isGlass && (this.stateModel.setRuntimeValue(Sa.AUXILIARYBAR_HIDDEN, !0), this.stateModel.setRuntimeValue(Sa.SIDEBAR_HIDDEN, !0))), this._register(this.stateModel.onDidChangeState(f => {
        f.key === Sa.ACTIVITYBAR_HIDDEN && this.setActivityBarHidden(f.value), f.key === Sa.STATUSBAR_HIDDEN && this.setStatusBarHidden(f.value), f.key === Sa.SIDEBAR_POSITION && this.setSideBarPosition(f.value), f.key === Sa.PANEL_POSITION && this.setPanelPosition(f.value), f.key === Sa.PANEL_ALIGNMENT && this.setPanelAlignment(f.value), this.doUpdateLayoutConfiguration();
      }));
      const l = this.getInitialEditorsState();
      l && this.logService.trace("Initial editor state", l);
      const u = {
          layout: {
            editors: l?.layout
          },
          editor: {
            restoreEditors: this.shouldRestoreEditors(this.contextService, l),
            editorsToOpen: this.resolveEditorsToOpen(n, l)
          },
          views: {
            defaults: this.getDefaultLayoutViews(this.environmentService, this.storageService),
            containerToRestore: {}
          }
        },
        h = {
          activeContainerId: this.getActiveContainerId(),
          mainWindowFullscreen: yV(rn),
          maximized: new Set(),
          hasFocus: this.hostService.hasFocus,
          mainWindowBorder: !1,
          menuBar: {
            toggled: !1
          },
          zenMode: {
            transitionDisposables: new fo()
          },
          workbenchInsets: {
            top: 0,
            right: 0,
            bottom: 0,
            left: 0
          }
        };
      this.state = {
        initialization: u,
        runtime: h
      };
      const p = t.startupKind === 1,
        g = this.configurationService.getValue("workbench.activityBar.location") !== "default";
      if (this.isVisible("workbench.parts.sidebar")) {
        let f;
        !this.environmentService.isBuilt || t.startupKind === 3 || this.environmentService.isExtensionDevelopment && !this.environmentService.extensionTestsLocationURI ? f = this.storageService.get(eRt.activeViewletSettingsKey, 1, this.viewDescriptorService.getDefaultViewContainer(0)?.id) : f = this.viewDescriptorService.getDefaultViewContainer(0)?.id, f ? this.state.initialization.views.containerToRestore.sideBar = f : this.stateModel.setRuntimeValue(Sa.SIDEBAR_HIDDEN, !0);
      } else if (p && g && !this.stateModel.getRuntimeValue(Sa.SIDEBAR_HIDDEN)) {
        const v = this.storageService.get(eRt.activeViewletSettingsKey, 1, this.viewDescriptorService.getDefaultViewContainer(0)?.id);
        v && (this.state.initialization.views.containerToRestore.sideBar = v);
      }
      if (this.isVisible("workbench.parts.panel")) {
        const f = this.storageService.get(Ltn.activePanelSettingsKey, 1, this.viewDescriptorService.getDefaultViewContainer(1)?.id);
        f ? this.state.initialization.views.containerToRestore.panel = f : this.stateModel.setRuntimeValue(Sa.PANEL_HIDDEN, !0);
      }
      if (this.isVisible("workbench.parts.auxiliarybar")) {
        let f = this.storageService.get(qne.activeViewSettingsKey, 1, this.viewDescriptorService.getDefaultViewContainer(2)?.id);
        if (f) this.state.initialization.views.containerToRestore.auxiliaryBar = f;else {
          const v = this.isUnifiedMode(),
            b = this.stateModel.getRuntimeValue(Sa.EDITOR_HIDDEN),
            y = aI(this.storageService, this.experimentService);
          v && b || y || this.stateModel.setRuntimeValue(Sa.AUXILIARYBAR_HIDDEN, !0);
        }
      }
      this.updateWindowsBorder(!0);
    }
    getDefaultLayoutViews(t, n) {
      const i = t.options?.defaultLayout;
      if (!i || !i.force && !n.isNew(1)) return;
      const {
        views: r
      } = i;
      if (r?.length) return r.map(s => s.id);
    }
    shouldRestoreEditors(t, n) {
      return EMe(t.getWorkspace()) ? !1 : !!(this.configurationService.getValue("window.restoreWindows") === "preserve") || n === void 0;
    }
    willRestoreEditors() {
      return this.state.initialization.editor.restoreEditors;
    }
    async resolveEditorsToOpen(t, n) {
      if (n) {
        const i = id(await $Ei(n.filesToMerge, t, this.logService));
        if (i.length === 4 && A$(i[0]) && A$(i[1]) && A$(i[2]) && A$(i[3])) return [{
          editor: {
            input1: {
              resource: i[0].resource
            },
            input2: {
              resource: i[1].resource
            },
            base: {
              resource: i[2].resource
            },
            result: {
              resource: i[3].resource
            },
            options: {
              pinned: !0
            }
          }
        }];
        const r = id(await $Ei(n.filesToDiff, t, this.logService));
        if (r.length === 2) return [{
          editor: {
            original: {
              resource: r[0].resource
            },
            modified: {
              resource: r[1].resource
            },
            options: {
              pinned: !0
            }
          }
        }];
        const s = [],
          o = await $Ei(n.filesToOpenOrCreate, t, this.logService);
        for (let a = 0; a < o.length; a++) {
          const c = o[a];
          c && s.push({
            editor: c,
            viewColumn: n.filesToOpenOrCreate?.[a].viewColumn
          });
        }
        return s;
      } else if (this.contextService.getWorkbenchState() === 1 && this.configurationService.getValue("workbench.startupEditor") === "newUntitledFile") return this.editorGroupService.hasRestorableState ? [] : (await this.workingCopyBackupService.hasBackups()) ? [] : [{
        editor: {
          resource: void 0
        }
      }];
      return [];
    }
    get openedDefaultEditors() {
      return this._openedDefaultEditors;
    }
    getInitialEditorsState() {
      const t = this.environmentService.options?.defaultLayout;
      if ((t?.editors?.length || t?.layout?.editors) && (t.force || this.storageService.isNew(1))) return this._openedDefaultEditors = !0, {
        layout: t.layout?.editors,
        filesToOpenOrCreate: t?.editors?.map(s => ({
          viewColumn: s.viewColumn,
          fileUri: Ae.revive(s.uri),
          openOnlyIfExists: s.openOnlyIfExists,
          options: s.options
        }))
      };
      const {
        filesToOpenOrCreate: n,
        filesToDiff: i,
        filesToMerge: r
      } = this.environmentService;
      if (n || i || r) return {
        filesToOpenOrCreate: n,
        filesToDiff: i,
        filesToMerge: r
      };
    }
    isRestored() {
      return this.restored;
    }