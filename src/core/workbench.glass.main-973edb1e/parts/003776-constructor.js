constructor(e) {
      super(), this.parent = e, this._onDidChangeZenMode = this._register(new Ze()), this.onDidChangeZenMode = this._onDidChangeZenMode.event, this._onDidChangeMainEditorCenteredLayout = this._register(new Ze()), this.onDidChangeMainEditorCenteredLayout = this._onDidChangeMainEditorCenteredLayout.event, this._onDidChangePanelAlignment = this._register(new Ze()), this.onDidChangePanelAlignment = this._onDidChangePanelAlignment.event, this._onDidChangeWindowMaximized = this._register(new Ze()), this.onDidChangeWindowMaximized = this._onDidChangeWindowMaximized.event, this._onDidChangePanelPosition = this._register(new Ze()), this.onDidChangePanelPosition = this._onDidChangePanelPosition.event, this._onDidChangePartVisibility = this._register(new Ze()), this.onDidChangePartVisibility = this._onDidChangePartVisibility.event, this._onDidChangeNotificationsVisibility = this._register(new Ze()), this.onDidChangeNotificationsVisibility = this._onDidChangeNotificationsVisibility.event, this._onDidLayoutMainContainer = this._register(new Ze()), this.onDidLayoutMainContainer = this._onDidLayoutMainContainer.event, this._onDidChangeWorkbenchInsets = this._register(new Ze()), this.onDidChangeWorkbenchInsets = this._onDidChangeWorkbenchInsets.event, this._onDidLayoutActiveContainer = this._register(new Ze()), this.onDidLayoutActiveContainer = this._onDidLayoutActiveContainer.event, this._onDidLayoutContainer = this._register(new Ze()), this.onDidLayoutContainer = this._onDidLayoutContainer.event, this._onDidAddContainer = this._register(new Ze()), this.onDidAddContainer = this._onDidAddContainer.event, this._onDidChangeActiveContainer = this._register(new Ze()), this.onDidChangeActiveContainer = this._onDidChangeActiveContainer.event, this.wasMaximized = !1, this.panelHeightPercentageBeforeMaximize = void 0, this.panelVisibleBeforeMaximize = void 0, this.sidebarWidthPercentageBeforeMaximize = void 0, this.sidebarVisibleBeforeMaximize = void 0, this.auxiliaryBarWidthPercentageBeforeMaximize = void 0, this.unifiedSidebarWidthPercentageBeforeMaximize = void 0, this.onboardingAgentIntroLayoutOnStartup = !1, this.startupTimestampMs = Date.now(), this.hasLoggedEarlySidebarVisualFlip = !1, this.mainContainer = document.createElement("div"), this.containerStylesLoaded = new Map(), this.parts = new Map(), this.initialized = !1, this.isTogglingUnifiedMaximization = !1, this.agentModeTabsEnforcement = void 0, this.disposed = !1, this._openedDefaultEditors = !1, this.whenReadyPromise = new df(), this.whenReady = this.whenReadyPromise.p, this.whenRestoredPromise = new df(), this.whenRestored = this.whenRestoredPromise.p, this.restored = !1;
    }
    get activityBarDirection() {
      return this.configurationService.getValue(Nbt);
    }
    get activeContainer() {
      return this.getContainerFromDocument(bE());
    }
    get containers() {
      const e = [];
      for (const {
        window: n
      } of qte()) e.push(this.getContainerFromDocument(n.document));
      return e;
    }
    getContainerFromDocument(e) {
      return e === this.mainContainer.ownerDocument ? this.mainContainer : e.body.getElementsByClassName("monaco-workbench")[0];
    }
    whenContainerStylesLoaded(e) {
      return this.containerStylesLoaded.get(e.vscodeWindowId);
    }
    get mainContainerDimension() {
      return this._mainContainerDimension;
    }
    get activeContainerDimension() {
      return this.getContainerDimension(this.activeContainer);
    }
    getContainerDimension(e) {
      return e === this.mainContainer ? this.mainContainerDimension : ehe(e);
    }
    get mainContainerOffset() {
      return this.computeContainerOffset(Ut);
    }
    get activeContainerOffset() {
      return this.computeContainerOffset(Qr(this.activeContainer));
    }
    computeContainerOffset(e) {
      let n = 0,
        i = 0;
      this.isVisible("workbench.parts.banner") && (n = this.getPart("workbench.parts.banner").maximumHeight, i = n);
      const r = this.isVisible("workbench.parts.titlebar", e),
        s = this.isNoTitlebarLayoutActive(),
        o = s ? 0 : this.getPart("workbench.parts.titlebar").maximumHeight;
      return n += o, i = n, r && !s && this.configurationService.getValue("window.commandCenter") !== !1 && (i = 6), {
        top: n,
        quickPickTop: i
      };
    }
    isNoTitlebarLayoutActive() {
      return L3t(this.contextKeyService);
    }
    toggleMaximizedPanel() {
      const e = this.workbenchGrid.getViewSize(this.panelPartView),
        n = this.getPanelPosition(),
        i = this.isPanelMaximized();
      if (i) this.setEditorHidden(!1), this.workbenchGrid.resizeView(this.panelPartView, {
        width: $4(n) ? e.width : this.stateModel.getRuntimeValue(Yl.PANEL_LAST_NON_MAXIMIZED_WIDTH),
        height: $4(n) ? this.stateModel.getRuntimeValue(Yl.PANEL_LAST_NON_MAXIMIZED_HEIGHT) : e.height
      });else {
        const s = this.isUnifiedMode() && !$4(n) && this.isVisible("workbench.parts.auxiliarybar") ? this.getSize("workbench.parts.auxiliarybar").width : void 0;
        this.isVisible("workbench.parts.panel") && ($4(n) ? this.stateModel.setRuntimeValue(Yl.PANEL_LAST_NON_MAXIMIZED_HEIGHT, e.height) : this.stateModel.setRuntimeValue(Yl.PANEL_LAST_NON_MAXIMIZED_WIDTH, e.width)), this.setEditorHidden(!0), s !== void 0 && Number.isFinite(s) && s > 0 && this.isVisible("workbench.parts.auxiliarybar") && this.setSize("workbench.parts.auxiliarybar", {
          width: s,
          height: this.getSize("workbench.parts.auxiliarybar").height
        });
      }
      this.stateModel.setRuntimeValue(Yl.PANEL_WAS_LAST_MAXIMIZED, !i), this.updatePanelMaximizedClass();
    }
    wouldLeaveOnlyStatusBarVisible(e) {
      const n = ["workbench.parts.editor", "workbench.parts.panel", "workbench.parts.sidebar", "workbench.parts.auxiliarybar", "workbench.parts.unifiedsidebar"];
      let i = 0;
      for (const r of n) r !== e && this.isVisible(r) && i++;
      return i === 0;
    }
    async toggleUnifiedMaximizeState() {
      const e = this.agentChatMaximizedContext?.get() ?? this.wasMaximized ?? !this.isVisible("workbench.parts.editor");
      await this.setUnifiedMaximizeState(!e);
    }
    toggleExpandAuxiliaryBar() {
      const e = !!this.workbenchGrid,
        n = !!this.auxiliaryBarPartView,
        i = this.isVisible("workbench.parts.auxiliarybar"),
        r = e && n ? this.workbenchGrid.isViewExpanded(this.auxiliaryBarPartView) : !1;
      !e || !n || !i || (r ? this.workbenchGrid.distributeViewSizes() : this.workbenchGrid.expandView(this.auxiliaryBarPartView));
    }
    async setUnifiedMaximizeState(e, n) {
      if (!this.workbenchGrid) {
        this.wasMaximized = e, this.agentChatMaximizedContext?.set(e);
        return;
      }
      if (this.isTogglingUnifiedMaximization = !0, e) {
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
          l = (this.unifiedSidebarWidthPercentageBeforeMaximize ?? 0) - o;
        this.setEditorHidden(!1, !0);
        const c = (this.auxiliaryBarWidthPercentageBeforeMaximize ?? .4) + l / 2;
        if (this.isVisible("workbench.parts.auxiliarybar") && c) {
          const h = Math.floor(this.mainContainerDimension.width * c);
          this.setSize("workbench.parts.auxiliarybar", {
            width: h,
            height: this.getSize("workbench.parts.auxiliarybar").height
          });
        }
        if (s || (this.panelVisibleBeforeMaximize ?? !1)) {
          const h = this.mainContainerDimension.height,
            p = this.panelHeightPercentageBeforeMaximize ?? .3,
            f = p > .8 || p < .1 ? .3 : p,
            g = h * f;
          this.setSize("workbench.parts.panel", {
            width: this.getSize("workbench.parts.panel").width,
            height: g
          }), this.setPanelHidden(!1, !0);
        } else this.setPanelHidden(!0, !0);
        if (i || (this.sidebarVisibleBeforeMaximize ?? !1)) {
          if (this.setSideBarHidden(!1, !0), i) this.setSize("workbench.parts.sidebar", {
            width: r,
            height: this.getSize("workbench.parts.sidebar").height
          });else {
            const h = this.sidebarWidthPercentageBeforeMaximize ?? .2,
              p = Math.floor(this.mainContainerDimension.width * h);
            this.setSize("workbench.parts.sidebar", {
              width: p,
              height: this.getSize("workbench.parts.sidebar").height
            });
          }
        } else this.setSideBarHidden(!0, !0);
      }
      this.wasMaximized = e, this.agentChatMaximizedContext?.set(e), this.stateModel.save(!0, !1), queueMicrotask(() => {
        this.isTogglingUnifiedMaximization = !1;
      });
    }
    initLayout(e) {
      this.environmentService = e.get(wX), this.configurationService = e.get(fi), this.hostService = e.get(Ec), this.contextService = e.get(kr), this.storageService = e.get(yi), this.workingCopyBackupService = e.get(mme), this.themeService = e.get(Ul), this.extensionService = e.get(nd), this.logService = e.get(Ni), this.structuredLogService = e.get(qh), this.auxiliaryWindowService = e.get(N3t), this.contextKeyService = e.get(Dr), this.experimentService = e.get(Pr), this.chatEditorGroupService = e.get(zle), this.agentChatMaximizedContext = vTe.bindTo(this.contextKeyService), this.editorService = e.get(mr), this.mainPartEditorService = this.editorService.createScoped("main", this._store), this.editorGroupService = e.get(wa), this.viewDescriptorService = e.get(KS), this.titleService = e.get(BUn), this.notificationService = e.get($r), this.statusBarService = e.get(zD), this.composerEventService = e.get(Xb), this.agentLayoutService = e.get(E$), this.composerService = e.get(ep), this.appLayoutService = e.get(EG), this.agentLayoutService = e.get(E$), e.get(mzs), this.unifiedSidebarVisibleContextKey = zEi.bindTo(this.contextKeyService), this.agentSurfaceVisibleContextKey = VEi.bindTo(this.contextKeyService), this.updateUnifiedSidebarVisibleContextKey(), this.registerLayoutListeners(), this.initLayoutState(e.get(Cp), e.get(Vr));
    }
    registerLayoutListeners() {
      const e = () => {
        const i = [...this.composerService.composerIdToAiOpenedFiles.values()],
          r = new Set();
        for (const l of i) for (const c of l) r.add(c);
        const s = this.editorGroupService.mainPart.activeGroup;
        if (s?.editors.length === 1) for (const l of s.editors) {
          const c = l.resource?.toString();
          if (c && r.has(c)) return;
        }
        if (this.isTogglingUnifiedMaximization) return;
        const o = this.editorGroupService.mainPart.groups.some(l => l.editors.length);
        !this.isVisible("workbench.parts.editor") && o && this.setUnifiedMaximizeState(!1);
      };
      this.editorGroupService.whenRestored.then(() => {
        this._register(this.mainPartEditorService.onDidActiveEditorChange(e)), this._register(this.editorGroupService.mainPart.onDidActivateGroup(e)), this._register(this.mainPartEditorService.onWillOpenEditor(() => e())), this._register(this.mainPartEditorService.onDidActiveEditorChange(() => this.centerMainEditorLayout(this.stateModel.getRuntimeValue(Yl.MAIN_EDITOR_CENTERED))));
        const i = async () => {
            if (!N2l(this.storageService) || this.isTogglingUnifiedMaximization || this.isVisible("workbench.parts.panel", Ut) || !this.isVisible("workbench.parts.auxiliarybar", Ut)) return;
            !this.editorGroupService.mainPart.groups.some(l => l.count > 0) && this.isVisible("workbench.parts.editor", Ut) && (await this.setUnifiedMaximizeState(!0, {
              skipHideSidebar: !0
            }));
          },
          r = a => {
            const l = new Pt();
            l.add(a.onDidCloseEditor(() => {
              queueMicrotask(() => {
                i().catch(c => {
                  this.logService.error("[Layout] Error in autoHideMainEditorWhenEmpty:", c);
                });
              });
            })), l.add(sn.once(a.onWillDispose)(() => {
              l.dispose();
            }));
          };
        for (const a of this.editorGroupService.mainPart.groups) r(a);
        this._register(this.editorGroupService.mainPart.onDidAddGroup(a => {
          r(a);
        }));
        let s = this.isVisible("workbench.parts.panel", Ut),
          o = this.isVisible("workbench.parts.auxiliarybar", Ut);
        this._register(this.onDidChangePartVisibility(() => {
          const a = this.isVisible("workbench.parts.panel", Ut),
            l = s && !a;
          s = a;
          const c = this.isVisible("workbench.parts.auxiliarybar", Ut),
            u = !o && c;
          o = c, !(!l && !u) && queueMicrotask(() => {
            i().catch(d => {
              this.logService.error("[Layout] Error in autoHideMainEditorWhenEmpty:", d);
            });
          });
        }));
      }), this._register(this.configurationService.onDidChangeConfiguration(i => {
        [...LLx, "workbench.sideBar.location", "workbench.statusBar.visible"].some(r => i.affectsConfiguration(r)) && this.doUpdateLayoutConfiguration();
      })), this._register(this.composerEventService.onWindowInWindowChangedTitleBar(() => {
        this.stateModel.fireChangedState(Yl.STATUSBAR_HIDDEN), this.doUpdateLayoutConfiguration();
      })), this._register(this.onDidChangePartVisibility(() => {
        this.updateCustomTitleBarVisibility();
      })), this._register(Zde(i => this.onFullscreenChanged(i))), d$c(Ut, TY(Ut)), this._register(GAe(() => {
        d$c(Ut, TY(Ut));
      })), this._register(Zde(() => {
        d$c(Ut, TY(Ut));
      })), this._register(this.editorGroupService.mainPart.onDidAddGroup(() => this.centerMainEditorLayout(this.stateModel.getRuntimeValue(Yl.MAIN_EDITOR_CENTERED)))), this._register(this.editorGroupService.mainPart.onDidRemoveGroup(() => this.centerMainEditorLayout(this.stateModel.getRuntimeValue(Yl.MAIN_EDITOR_CENTERED)))), this._register(this.editorGroupService.mainPart.onDidChangeGroupMaximized(() => this.centerMainEditorLayout(this.stateModel.getRuntimeValue(Yl.MAIN_EDITOR_CENTERED)))), this._register(si(this.mainContainer, Mr.SCROLL, () => this.mainContainer.scrollTop = 0)), (La || n_ || ih) && !hG(this.configurationService) && this._register(this.titleService.onMenubarVisibilityChange(i => this.onMenubarToggled(i))), this._register(this.themeService.onDidColorThemeChange(() => this.updateWindowsBorder())), this._register(this.hostService.onDidChangeFocus(i => this.onWindowFocusChanged(i))), this._register(this.hostService.onDidChangeActiveWindow(() => this.onActiveWindowChanged())), ih && typeof navigator.windowControlsOverlay == "object" && this._register(si(navigator.windowControlsOverlay, "geometrychange", () => this.onDidChangeWCO())), this._register(this.auxiliaryWindowService.onDidOpenAuxiliaryWindow(({
        window: i,
        disposables: r
      }) => {
        const s = i.window.vscodeWindowId;
        this.containerStylesLoaded.set(s, i.whenStylesHaveLoaded), i.whenStylesHaveLoaded.then(() => this.containerStylesLoaded.delete(s)), r.add(On(() => this.containerStylesLoaded.delete(s)));
        const o = r.add(new Pt());
        this._onDidAddContainer.fire({
          container: i.container,
          disposables: o
        }), r.add(i.onDidLayout(a => this.handleContainerDidLayout(i.container, a)));
      }));
    }
    onMenubarToggled(e) {
      if (e !== this.state.runtime.menuBar.toggled) {
        this.state.runtime.menuBar.toggled = e;
        const n = Sat(this.configurationService);
        ih && n === "toggle" ? this.workbenchGrid.setViewVisible(this.titleBarPartView, this.shouldShowTitleBar(this.state.runtime.menuBar.toggled, Ut)) : this.state.runtime.mainWindowFullscreen && (n === "toggle" || n === "classic") && this.workbenchGrid.setViewVisible(this.titleBarPartView, this.shouldShowTitleBar(this.state.runtime.menuBar.toggled, Ut)), this.handleContainerDidLayout(this.mainContainer, this._mainContainerDimension);
      }
    }
    handleContainerDidLayout(e, n) {
      e === this.mainContainer && this._onDidLayoutMainContainer.fire(n), MXd(e) && this._onDidLayoutActiveContainer.fire(n), this._onDidLayoutContainer.fire({
        container: e,
        dimension: n
      });
    }
    onFullscreenChanged(e) {
      e === Ut.vscodeWindowId && (this.state.runtime.mainWindowFullscreen = TY(Ut), this.state.runtime.mainWindowFullscreen ? this.mainContainer.classList.add("fullscreen") : (this.mainContainer.classList.remove("fullscreen"), this.stateModel.getRuntimeValue(Yl.ZEN_MODE_EXIT_INFO).transitionedToFullScreen && this.isZenModeActive() && this.toggleZenMode()), this.workbenchGrid && (this.workbenchGrid.edgeSnapping = this.state.runtime.mainWindowFullscreen), this.workbenchGrid && kat(this.configurationService) && (this.workbenchGrid.setViewVisible(this.titleBarPartView, this.shouldShowTitleBar(this.state.runtime.menuBar.toggled, Ut)), this.updateWindowsBorder(!0)));
    }
    onActiveWindowChanged() {
      const e = this.getActiveContainerId();
      this.state.runtime.activeContainerId !== e && (this.state.runtime.activeContainerId = e, this.updateWindowsBorder(), this._onDidChangeActiveContainer.fire());
    }
    onWindowFocusChanged(e) {
      this.state.runtime.hasFocus !== e && (this.state.runtime.hasFocus = e, this.updateWindowsBorder());
    }
    getActiveContainerId() {
      const e = this.activeContainer;
      return Qr(e).vscodeWindowId;
    }
    isUnifiedMode() {
      return Lh(this.storageService, "unifiedAppLayout") === Mj.Agent;
    }
    doUpdateLayoutConfiguration(e) {
      this.updateCustomTitleBarVisibility(), this.mainContainer.classList.toggle("native-titlebar", hG(this.configurationService)), this.updateMenubarVisibility(!!e), this.editorGroupService.whenRestored.then(() => this.centerMainEditorLayout(this.stateModel.getRuntimeValue(Yl.MAIN_EDITOR_CENTERED), e));
    }
    setSideBarPosition(e) {
      if (!O3x(this.parts, this.activityBarDirection === "vertical")) {
        this.stateModel.setRuntimeValue(Yl.SIDEBAR_POSITION, e);
        return;
      }
      const n = this.activityBarDirection === "vertical" ? this.getPart("workbench.parts.activitybar") : void 0,
        i = this.getPart("workbench.parts.sidebar"),
        r = this.getPart("workbench.parts.auxiliarybar"),
        s = this.getPart("workbench.parts.unifiedsidebar"),
        o = e === 0 ? "left" : "right",
        a = e === 1 ? "left" : "right",
        l = this.getPanelAlignment(),
        c = this.getPanelPosition();
      this.stateModel.setRuntimeValue(Yl.SIDEBAR_POSITION, e);
      const u = n ? Pd(n.getContainer()) : void 0,
        d = Pd(i.getContainer()),
        h = Pd(r.getContainer()),
        p = Pd(s.getContainer()),
        f = Ut.document.body,
        g = f?.getAttribute("data-sidebar-position"),
        _ = d.classList.contains("left") ? "left" : d.classList.contains("right") ? "right" : void 0,
        b = g === "left" || g === "right" ? g : _;
      this.maybeLogEarlySidebarVisualFlip(b, o, {
        previousBodySidebarPosition: g,
        previousSidebarClassPosition: _,
        panelAlignment: l,
        panelPosition: c
      }), u?.classList.remove(a), d.classList.remove(a), u?.classList.add(o), d.classList.add(o), h.classList.remove(o), h.classList.add(a), p.classList.remove(o), p.classList.add(a), f && f.setAttribute("data-sidebar-position", o), n?.updateStyles(), i.updateStyles(), r.updateStyles(), s.updateStyles(), this.adjustPartPositions(e, l, c);
    }
    maybeLogEarlySidebarVisualFlip(e, n, i) {
      const r = Date.now() - this.startupTimestampMs;
      this.hasLoggedEarlySidebarVisualFlip || e === void 0 || e === n || r > abu.EARLY_SIDEBAR_VISUAL_FLIP_WINDOW_MS || (this.hasLoggedEarlySidebarVisualFlip = !0, this.structuredLogService.error("layout", "Layout.setSideBarPosition early visual sidebar flip detected", void 0, {
        previousVisualSidebarPosition: e,
        nextVisualSidebarPosition: n,
        elapsedSinceStartupMs: r,
        startupSwitchWindowMs: abu.EARLY_SIDEBAR_VISUAL_FLIP_WINDOW_MS,
        ...i
      }));
    }
    updateWindowsBorder(e = !1) {
      if (ih || La || (La || n_) && mss(this.configurationService) || hG(this.configurationService)) return;
      const n = this.themeService.getColorTheme(),
        i = n.getColor(zxl),
        r = n.getColor(Vxl),
        s = this.hasMainWindowBorder();
      for (const o of this.containers) {
        const a = o === this.mainContainer,
          l = this.activeContainer === o;
        let c = !1;
        if (!this.state.runtime.mainWindowFullscreen && (i || r)) {
          c = !0;
          const u = l && this.state.runtime.hasFocus ? i : r ?? i;
          o.style.setProperty("--window-border-color", u?.toString() ?? "transparent");
        }
        a && (this.state.runtime.mainWindowBorder = c), o.classList.toggle("border", c);
      }
      !e && s !== this.hasMainWindowBorder() && this.layout();
    }
    initLayoutState(e, n) {
      this._mainContainerDimension = ehe(this.parent, Vey), this.stateModel = this._register(new FLx(this.storageService, this.configurationService, this.contextService, this.agentLayoutService, this.experimentService, this.environmentService, this.structuredLogService)), this.stateModel.load(this._mainContainerDimension);
      const i = this.getSideBarPosition(),
        r = Ut.document.body;
      r && r.setAttribute("data-sidebar-position", i === 0 ? "left" : "right");
      const s = this.contextService.getWorkbenchState() === 1,
        o = this.isUnifiedMode();
      if (j3x(this.storageService, {
        isGlass: this.environmentService.isGlass === !0,
        isEmptyWorkspace: s,
        isUnified: o === !0
      }), o && s && (this.stateModel.setRuntimeValue(Yl.SIDEBAR_HIDDEN, !0), this.stateModel.setRuntimeValue(Yl.PANEL_HIDDEN, !0), this.stateModel.setRuntimeValue(Yl.AUXILIARYBAR_HIDDEN, !0), this.stateModel.setRuntimeValue(Yl.EDITOR_HIDDEN, !1)), !this.environmentService.isGlass && this.storageService.get(Mbt, -1) === "true") {
        const g = this.storageService.get(Y9t, -1);
        let _ = !1;
        if (g) try {
          _ = this.contextService.isCurrentWorkspace(st.parse(g));
        } catch {
          this.storageService.remove(Y9t, -1), this.storageService.store(Mbt, "false", -1, 1);
        } else this.storageService.store(Mbt, "false", -1, 1);
        _ && (this.onboardingAgentIntroLayoutOnStartup = !0, this.storageService.store(Mbt, "false", -1, 1), this.storageService.remove(Y9t, -1), this.storageService.store("workbench.unifiedSidebar.hidden", "true", 1, 1), this.stateModel.setRuntimeValue(Yl.SIDEBAR_HIDDEN, !0), this.stateModel.setRuntimeValue(Yl.PANEL_HIDDEN, !0), this.stateModel.setRuntimeValue(Yl.AUXILIARYBAR_HIDDEN, !1), this.stateModel.setRuntimeValue(Yl.EDITOR_HIDDEN, !1));
      }
      const a = this.storageService.get($G.STATUS_BAR_VISIBLE, 1);
      a === "false" ? (this.stateModel.setRuntimeValue(Yl.STATUSBAR_HIDDEN, !0), this.configurationService.updateValue("workbench.statusBar.visible", !1)) : a === "true" && (this.stateModel.setRuntimeValue(Yl.STATUSBAR_HIDDEN, !1), this.configurationService.updateValue("workbench.statusBar.visible", !0));
      const l = Xag({
        layoutService: this,
        storageService: this.storageService,
        experimentService: this.experimentService
      });
      l === "auxiliaryBar" && !this.environmentService.isGlass ? this.stateModel.setRuntimeValue(Yl.AUXILIARYBAR_HIDDEN, !1) : (l === "editor" || this.environmentService.isGlass) && (this.stateModel.setRuntimeValue(Yl.EDITOR_HIDDEN, !1), this.environmentService.isGlass && (this.stateModel.setRuntimeValue(Yl.AUXILIARYBAR_HIDDEN, !0), this.stateModel.setRuntimeValue(Yl.SIDEBAR_HIDDEN, !0))), this._register(this.stateModel.onDidChangeState(f => {
        f.key === Yl.ACTIVITYBAR_HIDDEN && this.setActivityBarHidden(f.value), f.key === Yl.STATUSBAR_HIDDEN && this.setStatusBarHidden(f.value), f.key === Yl.SIDEBAR_POSITION && this.setSideBarPosition(f.value), f.key === Yl.PANEL_POSITION && this.setPanelPosition(f.value), f.key === Yl.PANEL_ALIGNMENT && this.setPanelAlignment(f.value), this.doUpdateLayoutConfiguration();
      }));
      const c = this.getInitialEditorsState();
      c && this.logService.trace("Initial editor state", c);
      const u = {
          layout: {
            editors: c?.layout
          },
          editor: {
            restoreEditors: this.shouldRestoreEditors(this.contextService, c),
            editorsToOpen: this.resolveEditorsToOpen(n, c)
          },
          views: {
            defaults: this.getDefaultLayoutViews(this.environmentService, this.storageService),
            containerToRestore: {}
          }
        },
        d = {
          activeContainerId: this.getActiveContainerId(),
          mainWindowFullscreen: TY(Ut),
          maximized: new Set(),
          hasFocus: this.hostService.hasFocus,
          mainWindowBorder: !1,
          menuBar: {
            toggled: !1
          },
          zenMode: {
            transitionDisposables: new ua()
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
        runtime: d
      };
      const h = e.startupKind === 1,
        p = this.configurationService.getValue("workbench.activityBar.location") !== "default";
      if (this.isVisible("workbench.parts.sidebar")) {
        let f;
        !this.environmentService.isBuilt || e.startupKind === 3 || this.environmentService.isExtensionDevelopment && !this.environmentService.extensionTestsLocationURI ? f = this.storageService.get(bWn.activeViewletSettingsKey, 1, this.viewDescriptorService.getDefaultViewContainer(0)?.id) : f = this.viewDescriptorService.getDefaultViewContainer(0)?.id, f ? this.state.initialization.views.containerToRestore.sideBar = f : this.stateModel.setRuntimeValue(Yl.SIDEBAR_HIDDEN, !0);
      } else if (h && p && !this.stateModel.getRuntimeValue(Yl.SIDEBAR_HIDDEN)) {
        const g = this.storageService.get(bWn.activeViewletSettingsKey, 1, this.viewDescriptorService.getDefaultViewContainer(0)?.id);
        g && (this.state.initialization.views.containerToRestore.sideBar = g);
      }
      if (this.isVisible("workbench.parts.panel")) {
        const f = this.storageService.get(aer.activePanelSettingsKey, 1, this.viewDescriptorService.getDefaultViewContainer(1)?.id);
        f ? this.state.initialization.views.containerToRestore.panel = f : this.stateModel.setRuntimeValue(Yl.PANEL_HIDDEN, !0);
      }
      if (this.isVisible("workbench.parts.auxiliarybar")) {
        let f = this.storageService.get(j1e.activeViewSettingsKey, 1, this.viewDescriptorService.getDefaultViewContainer(2)?.id);
        if (f) this.state.initialization.views.containerToRestore.auxiliaryBar = f;else {
          const g = this.isUnifiedMode(),
            _ = this.stateModel.getRuntimeValue(Yl.EDITOR_HIDDEN),
            b = NP(this.storageService, this.experimentService);
          g && _ || b || this.stateModel.setRuntimeValue(Yl.AUXILIARYBAR_HIDDEN, !0);
        }
      }
      this.updateWindowsBorder(!0);
    }
    getDefaultLayoutViews(e, n) {
      const i = e.options?.defaultLayout;
      if (!i || !i.force && !n.isNew(1)) return;
      const {
        views: r
      } = i;
      if (r?.length) return r.map(s => s.id);
    }
    shouldRestoreEditors(e, n) {
      return ybt(e.getWorkspace()) ? !1 : !!(this.configurationService.getValue("window.restoreWindows") === "preserve") || n === void 0;
    }
    willRestoreEditors() {
      return this.state.initialization.editor.restoreEditors;
    }
    async resolveEditorsToOpen(e, n) {
      if (n) {
        const i = xm(await mMr(n.filesToMerge, e, this.logService));
        if (i.length === 4 && jY(i[0]) && jY(i[1]) && jY(i[2]) && jY(i[3])) return [{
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
        const r = xm(await mMr(n.filesToDiff, e, this.logService));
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
          o = await mMr(n.filesToOpenOrCreate, e, this.logService);
        for (let a = 0; a < o.length; a++) {
          const l = o[a];
          l && s.push({
            editor: l,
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
      const e = this.environmentService.options?.defaultLayout;
      if ((e?.editors?.length || e?.layout?.editors) && (e.force || this.storageService.isNew(1))) return this._openedDefaultEditors = !0, {
        layout: e.layout?.editors,
        filesToOpenOrCreate: e?.editors?.map(s => ({
          viewColumn: s.viewColumn,
          fileUri: st.revive(s.uri),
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