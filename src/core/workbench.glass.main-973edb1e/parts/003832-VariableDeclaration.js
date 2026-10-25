var jer = class extends DUn {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M) {
    super(t, {
      hasTitle: !1
    }, a, l, c), this.contextMenuService = i, this.configurationService = r, this.environmentService = s, this.instantiationService = o, this.storageService = l, this.contextKeyService = u, this.hostService = d, this.editorGroupService = h, this.menuService = f, this.keybindingService = g, this.commandService = _, this.hoverService = b, this.backgroundComposerDataService = y, this.appLayoutService = S, this.logService = k, this.analyticsService = w, this.experimentService = T, this.cursorAuthenticationService = I, this.productService = A, this.embeddedAuxBarEditorPartService = P, this.updateService = M, this.minimumWidth = 0, this.maximumWidth = Number.POSITIVE_INFINITY, this._onMenubarVisibilityChange = this._register(new Ze()), this.onMenubarVisibilityChange = this._onMenubarVisibilityChange.event, this._onWillDispose = this._register(new Ze()), this.onWillDispose = this._onWillDispose.event, this.customMenubar = this._register(new ei()), this.customMenubarDisposables = this._register(new Pt()), this.actionToolBarDisposable = this._register(new Pt()), this.editorActionsChangeDisposable = this._register(new Pt()), this.activeGroupModelChangeDisposable = this._register(new Pt()), this._embeddedPartListeners = this._register(new ei()), this.currentActionToolBarMode = "titlebar", this.leftActionToolBarDisposable = this._register(new Pt()), this.navigationActionsDisposable = this._register(new Pt()), this.createdRightToolbarActions = this._register(new ei()), this.createdLeftToolbarActions = this._register(new ei()), this.createdNavigationToolbarActions = this._register(new ei()), this.hasGlobalToolbarEntries = !1, this.globalToolbarMenuDisposables = this._register(new Pt()), this.editorToolbarMenuDisposables = this._register(new Pt()), this.layoutToolbarMenuDisposables = this._register(new Pt()), this.leftLayoutToolbarMenuDisposables = this._register(new Pt()), this.activityToolbarDisposables = this._register(new Pt()), this.pendingActionToolBarMenusUpdate = this._register(new ei()), this.pendingActionToolBarMenusUpdateArgs = !0, this.toolbarUpdateHoldUntil = 0, this.pendingActionsPositioningDelay = this._register(new ei()), this.pendingActionsPositioningUpdate = this._register(new ei()), this.titleDisposables = this._register(new Pt()), this.isInactive = !1, this.targetWindow = e, this.titleBarStyle = hss(this.configurationService), this.globalToolbarMenu = this._register(this.menuService.createMenu(Nt.TitleBar, this.contextKeyService)), this.firstWorkspaceLayoutControlFlyoutController = new $3x({
      storageService: this.storageService,
      commandService: this.commandService,
      targetWindow: e,
      commandId: sAt.ID,
      getAnchor: () => {
        const N = this.actionToolBarElement?.querySelector(`[data-command-id="${sAt.ID}"]`);
        return Vc(N) ? N : void 0;
      },
      shouldSkip: () => this.isAuxiliary || this.environmentService.isGlass === !0
    }), this.isAuxiliary = n !== "main", this.editorService = p.createScoped(n, this._store), this.editorGroupsContainer = n === "main" ? h.mainPart : n, this.windowTitle = this._register(o.createInstance(nIe, e, n)), this.hoverDelegate = this._register(yHe()), this.registerListeners(fD(e));
  }
  get minimumHeight() {
    if (this.isNoTitlebarLayoutActive()) return 0;
    const t = ih && lIr();
    let e = qil;
    return t && (e = Math.max(e, Ba1(Qr(this.element))?.height ?? 0)), e / (this.preventZoom ? E8(Qr(this.element)) : 1);
  }
  get maximumHeight() {
    return this.minimumHeight;
  }
  isChatSurfaceVisible() {
    return this.layoutService.isVisible("workbench.parts.auxiliarybar", this.targetWindow);
  }
  isNoTitlebarLayoutActive() {
    return L3t(this.contextKeyService);
  }
  registerListeners(t) {
    this._register(this.hostService.onDidChangeFocus(a => a ? this.onFocus() : this.onBlur())), this._register(this.hostService.onDidChangeActiveWindow(a => a === t ? this.onFocus() : this.onBlur())), this._register(this.configurationService.onDidChangeConfiguration(a => this.onConfigurationChanged(a))), this._register(this.editorGroupService.onDidChangeEditorPartOptions(a => this.onEditorPartConfigurationChange(a)));
    const e = tp(this.storageService, "unifiedAppLayout");
    this._register(e), e.recomputeInitiallyAndOnChange(this._store, () => {
      this.createTitle(), this._onDidChange.fire(void 0);
    }), this._register(Zde(a => {
      a === t && this.updateLeftActionToolbarMargin();
    })), this._register(this.layoutService.onDidLayoutMainContainer(() => {
      this.updateLeftActionToolbarMargin();
    }));
    const n = new Set([Kqe, iAn]),
      i = new Set([nAn]),
      r = new Set(["canNavigateBack", "canNavigateForward"]);
    this._register(this.contextKeyService.onDidChangeContext(a => {
      if (a.affectsSome(n)) {
        const l = a.affectsSome(new Set([Kqe]));
        l && (this.createTitle(), this._onDidChange.fire(void 0), this.toolbarUpdateHoldUntil = Date.now() + 120, this.scheduleActionToolBarMenusUpdate(!0), this.updateActionsPositioning(), this.updateLeftActionToolbarMargin(), this.setupUnifiedSidebarResizeObserver()), l && (this._onDidChange.fire(void 0), this.updateActionsPositioning(), this.updateLeftActionToolbarMargin(), this.setupUnifiedSidebarResizeObserver(), this.scheduleActionToolBarMenusUpdate({
          layoutActions: !0
        }));
      }
      a.affectsSome(i) && (this.updateLeftActionToolbarMargin(), this.setupUnifiedSidebarResizeObserver(), this.updateActionsPositioning(), this.scheduleActionToolBarMenusUpdate({
        layoutActions: !0
      })), a.affectsSome(new Set([iAn])) && (this.toolbarUpdateHoldUntil = Date.now() + 120, this.scheduleActionToolBarMenusUpdate(!0)), a.affectsSome(new Set([css])) && this.scheduleActionToolBarMenusUpdate({
        layoutActions: !0
      }), a.affectsSome(r) && this.scheduleActionToolBarMenusUpdate({
        layoutActions: !0
      });
    })), this._register(this.layoutService.onDidChangePartVisibility(() => {
      this.updateLeftActionToolbarMargin(), this.updateActionsPositioning(), this.setupUnifiedSidebarResizeObserver(), this.scheduleActionToolBarMenusUpdate(!0);
    })), this._register(this.layoutService.onDidChangePanelPosition(() => {
      this.updateActionsPositioning();
    })), this._register(this.cursorAuthenticationService.onDidChangeSubscription(() => {
      this.scheduleActionToolBarMenusUpdate({
        layoutActions: !0
      });
    })), this._register(this.updateService.onStateChange(() => {
      this.scheduleActionToolBarMenusUpdate({
        layoutActions: !0
      });
    })), this._register(this.experimentService.onDidChangeGates(a => {
      (!a.changedExperiments || a.changedExperiments.has("ide_update_ux_exp")) && this.scheduleActionToolBarMenusUpdate({
        layoutActions: !0
      });
    })), this._register(this.storageService.onDidChangeValue(-1, "cursor/chatEditorGroupEnabled", this._store)(() => {
      this.updateActionsPositioning(), this.scheduleActionToolBarMenusUpdate({
        layoutActions: !0
      });
    })), this._register(Yxt(() => {
      this.updateActionsPositioning(), this.scheduleActionToolBarMenusUpdate({
        layoutActions: !0
      });
    })), this._register(this.storageService.onDidChangeValue(-1, "cursor/unifiedAppLayout", this._store)(() => {
      this.updateActionsPositioning(), this.scheduleActionToolBarMenusUpdate({
        layoutActions: !0
      });
    }));
    const s = new Set([ZPn.key]);
    this._register(this.contextKeyService.onDidChangeContext(a => {
      a.affectsSome(s) && this.scheduleDeferredActionsPositioning();
    }));
    const o = new Set([vTe.key]);
    this._register(this.contextKeyService.onDidChangeContext(a => {
      a.affectsSome(o) && this.scheduleDeferredActionsPositioning();
    })), this._register(this.embeddedAuxBarEditorPartService.onDidCreate(a => {
      const l = this._embeddedPartListeners.value = new Pt(),
        c = u => {
          l.add(u.onDidModelChange(() => {
            this.updateActionsPositioning();
          })), this.scheduleDeferredActionsPositioning();
        };
      for (const u of a.groups) c(u);
      l.add(a.onDidAddGroup(u => {
        c(u);
      })), l.add(a.onDidChangeActiveGroup(() => {
        this.scheduleDeferredActionsPositioning();
      })), this.scheduleDeferredActionsPositioning();
    })), this._register(this.embeddedAuxBarEditorPartService.onDidDispose(() => {
      this._embeddedPartListeners.clear(), this.updateActionsPositioning(), this.scheduleActionToolBarMenusUpdate({
        layoutActions: !0
      });
    }));
  }
  onBlur() {
    this.isInactive = !0, this.updateStyles();
  }
  onFocus() {
    this.isInactive = !1, this.updateStyles();
  }
  onEditorPartConfigurationChange({
    oldPartOptions: t,
    newPartOptions: e
  }) {
    (t.editorActionsLocation !== e.editorActionsLocation || t.showTabs !== e.showTabs) && kat(this.configurationService, this.titleBarStyle) && this.actionToolBar && (this.createActionToolBar(), this.scheduleActionToolBarMenusUpdate({
      editorActions: !0
    }), this._onDidChange.fire(void 0), queueMicrotask(() => {
      this._store.isDisposed || this.updateActionsPositioning();
    }));
  }
  onConfigurationChanged(t) {
    if (!this.isAuxiliary && !hG(this.configurationService, this.titleBarStyle) && (!vr || ih) && t.affectsConfiguration("window.menuBarVisibility") && (this.currentMenubarVisibility === "compact" ? this.uninstallMenubar() : this.installMenubar()), kat(this.configurationService, this.titleBarStyle) && this.actionToolBar) {
      const e = t.affectsConfiguration("workbench.layoutControl.enabled"),
        n = t.affectsConfiguration("workbench.activityBar.location");
      (e || n) && (this.scheduleActionToolBarMenusUpdate({
        layoutActions: e,
        activityActions: n
      }), this._onDidChange.fire(void 0));
    }
    t.affectsConfiguration("workbench.sideBar.location") && (this.setupUnifiedSidebarResizeObserver(), this.updateLeftActionToolbarMargin(), this.updateActionsPositioning(), this.scheduleActionToolBarMenusUpdate({
      layoutActions: !0
    })), t.affectsConfiguration("window.commandCenter") && (this.createTitle(), this.scheduleActionToolBarMenusUpdate({
      layoutActions: !0
    }), this._onDidChange.fire(void 0)), (t.affectsConfiguration("workbench.navigationControl.enabled") || t.affectsConfiguration("workbench.agentsWindowButton.enabled")) && this.scheduleActionToolBarMenusUpdate({
      layoutActions: !0
    });
  }
  installMenubar() {
    if (this.menubar) return;
    const t = this.instantiationService.createInstance(tio);
    this.customMenubar.value = t, this.menubar = gr(this.leftContent, wi("div.menubar")), this.menubar.setAttribute("role", "menubar"), this.customMenubarDisposables.add(t.onVisibilityChange(e => this.onMenubarVisibilityChanged(e))), t.create(this.menubar);
  }
  uninstallMenubar() {
    this.customMenubarDisposables.clear(), this.customMenubar.clear(), this.menubar?.remove(), this.menubar = void 0, this.onMenubarVisibilityChanged(!1);
  }
  onMenubarVisibilityChanged(t) {
    (ih || La || n_) && (this.lastLayoutDimensions && this.layout(this.lastLayoutDimensions.width, this.lastLayoutDimensions.height), this._onMenubarVisibilityChange.fire(t));
  }
  updateProperties(t) {
    this.windowTitle.updateProperties(t);
  }
  registerVariables(t) {
    this.windowTitle.registerVariables(t);
  }
  resetAgentWindowTitle() {}
  createContentArea(t) {
    if (this.element = t, this.rootContainer = gr(t, wi(".titlebar-container")), this.leftContent = gr(this.rootContainer, wi(".titlebar-left")), this.centerContent = gr(this.rootContainer, wi(".titlebar-center")), this.rightContent = gr(this.rootContainer, wi(".titlebar-right")), (La || n_) && !hG(this.configurationService, this.titleBarStyle) && (this.appIcon = eHe(this.leftContent, wi("a.window-appicon"))), this.dragRegion = eHe(this.rootContainer, wi("div.titlebar-drag-region")), !this.isAuxiliary && !hG(this.configurationService, this.titleBarStyle) && (!vr || ih) && this.currentMenubarVisibility !== "compact" && this.installMenubar(), this.title = gr(this.centerContent, wi("div.window-title")), this.createTitle(), kat(this.configurationService, this.titleBarStyle) && (this.actionToolBarElement = gr(this.rightContent, wi("div.action-toolbar-container")), this.actionToolBarElement.classList.add("in-titlebar"), this.createActionToolBar(), this.createActionToolBarMenus(), this.scheduleDeferredActionsPositioning()), !hG(this.configurationService, this.titleBarStyle)) {
      let e = vr ? "left" : "right";
      vr && vw && C7t.Locale(Vpd)?.textInfo?.direction === "rtl" && (e = "right"), vr && vw && e === "left" || pss(this.configurationService) === "hidden" || (this.windowControlsContainer = gr(e === "left" ? this.leftContent : this.rightContent, wi("div.window-controls-container")), ih && gr(e === "left" ? this.rightContent : this.leftContent, wi("div.window-controls-container")), lIr() && this.windowControlsContainer.classList.add("wco-enabled"));
    }
    return kat(this.configurationService, this.titleBarStyle) && (this.leftActionToolBarElement = gr(this.leftContent, wi("div.left-action-toolbar-container")), this.createLeftActionToolBar(), this.updateLeftActionToolbarMargin(), this.setupUnifiedSidebarResizeObserver()), this._register(si(this.rootContainer, Mr.CONTEXT_MENU, e => {
      Md.stop(e);
      let n;
      vr && Vc(e.target) && iI(e.target, this.title) ? n = Nt.TitleBarTitleContext : n = Nt.TitleBarContext, this.onContextMenu(e, n);
    })), vr && this._register(si(this.title, Mr.MOUSE_DOWN, e => {
      e.metaKey && (Md.stop(e, !0), this.onContextMenu(e, Nt.TitleBarTitleContext));
    }, !0)), this.updateStyles(), this.element;
  }
  createTitle() {
    if (this.titleDisposables.clear(), !!this.title) if (this.isCommandCenterVisible) {
      const t = this.instantiationService.createInstance(uhu, this.windowTitle, this.hoverDelegate);
      yE(this.title, t.element), this.titleDisposables.add(t);
    } else {
      const t = () => {
        for (; this.title.firstChild;) this.title.removeChild(this.title.firstChild);
        if (!!this.windowTitle.workspaceName) {
          const n = this.windowTitle.isCustomTitleFormat() ? this.windowTitle.value || this.productService.nameLong : this.windowTitle.workspaceName,
            i = document.createElement("button");
          i.className = "window-title-text agent-workspace-quickopen", i.type = "button", i.textContent = n, i.setAttribute("aria-label", n), i.style.setProperty("-webkit-app-region", "no-drag");
          const r = async () => {
            await this.commandService.executeCommand("workbench.action.quickOpenWithModes");
          };
          this.titleDisposables.add(si(i, Mr.MOUSE_DOWN, s => {
            s.button === 0 && (Md.stop(s, !0), r());
          })), this.titleDisposables.add(si(i, Mr.KEY_DOWN, s => {
            const o = s;
            (o.key === "Enter" || o.key === " ") && (Md.stop(s, !0), r());
          })), this.title.appendChild(i);
        } else {
          const n = document.createElement("span");
          n.className = "window-title-text", n.textContent = this.windowTitle.value || this.productService.nameLong, this.title.appendChild(n);
        }
      };
      t(), this.titleDisposables.add(this.windowTitle.onDidChange(() => {
        const e = this.title.querySelector(".window-title-text"),
          i = !!this.windowTitle.workspaceName,
          r = e?.tagName === "BUTTON";
        if (!e || i !== r) t();else if (i) {
          const s = this.windowTitle.isCustomTitleFormat() ? this.windowTitle.value || this.productService.nameLong : this.windowTitle.workspaceName;
          e.textContent !== s && (e.textContent = s, e.setAttribute("aria-label", s));
        } else e.textContent = this.windowTitle.value || this.productService.nameLong;
        this.lastLayoutDimensions && this.updateLayout(this.lastLayoutDimensions);
      }));
    }
  }
  actionViewItemProvider(t, e) {
    if (t.id === ime) return new w7x(t, e, this.instantiationService);
    if (t.id === jio) return new C7x(t, e, this.instantiationService);
    if (t.id === Ber) return new T7x(t, e, this.instantiationService);
    if (t.id === sAt.ID) return new Riy(null, t, {
      icon: !0,
      label: !1,
      ...e
    });
    if (t.id === Jne) return new Riy(null, t, {
      icon: !0,
      label: !1,
      ...e
    });
    if (!this.isAuxiliary) {
      if (t.id === gLt) return this.instantiationService.createInstance(uuu, {
        position: () => $u.BELOW
      }, e);
      if (t.id === vLt) return this.instantiationService.createInstance(cuu, {
        position: () => $u.BELOW
      }, e);
    }
    const n = this.editorGroupsContainer.activeGroup?.activeEditorPane;
    if (n && n instanceof xX) {
      const i = n.getActionViewItem(t, e);
      if (i) return i;
    }
    return vRe(this.instantiationService, t, {
      ...e,
      menuAsChild: !1
    });
  }
  getKeybinding(t) {
    const e = this.editorGroupsContainer.activeGroup?.activeEditorPane?.scopedContextKeyService ?? this.contextKeyService;
    return t.id === V9e ? this.keybindingService.lookupKeybinding(hNi, e) : t.id === XSs ? this.keybindingService.lookupKeybinding(fNl, e) : this.keybindingService.lookupKeybinding(t.id, e);
  }
  createActionToolBar() {
    this.actionToolBarDisposable.clear(), this.actionToolBarActionsFingerprint = void 0, this.actionToolBar = this.actionToolBarDisposable.add(this.instantiationService.createInstance(Soe, this.actionToolBarElement, {
      contextMenu: Nt.TitleBarContext,
      orientation: hM.HORIZONTAL,
      ariaLabel: D(3976, null),
      getKeyBinding: e => this.getKeybinding(e),
      overflowBehavior: {
        maxItems: 10,
        exempted: [vLt, gLt, ...wAl]
      },
      anchorAlignmentProvider: () => V3e.RIGHT,
      telemetrySource: "titlePart",
      highlightToggledItems: this.editorActionsEnabled,
      actionViewItemProvider: (e, n) => this.actionViewItemProvider(e, n),
      moreActionPlacement: () => "end",
      hoverDelegate: this.hoverDelegate
    })), this.editorActionsEnabled && this.actionToolBarDisposable.add(this.editorGroupsContainer.onDidChangeActiveGroup(() => {
      this.createActionToolBarMenus({
        editorActions: !0
      }), this.updateActionsPositioning();
    }));
    const t = () => {
      this.activeGroupModelChangeDisposable.clear();
      const e = this.editorGroupsContainer.activeGroup;
      e && this.activeGroupModelChangeDisposable.add(e.onDidModelChange(() => {
        this.updateActionsPositioning();
      }));
    };
    t(), this.actionToolBarDisposable.add(this.editorGroupsContainer.onDidChangeActiveGroup(() => {
      t();
    })), this.actionToolBarDisposable.add(this.editorGroupsContainer.onDidAddGroup(() => {
      this.scheduleDeferredActionsPositioning();
    })), this.actionToolBarDisposable.add(this.editorGroupsContainer.onDidRemoveGroup(() => {
      this.scheduleDeferredActionsPositioning();
    })), this.actionToolBarDisposable.add(this.editorGroupsContainer.onDidMoveGroup(() => {
      this.scheduleDeferredActionsPositioning();
    })), this.actionToolBarDisposable.add(this.editorService.onDidVisibleEditorsChange(() => {
      this.scheduleDeferredActionsPositioning();
    }));
  }
  createLeftActionToolBar() {
    for (const n of Array.from(this.leftActionToolBarElement.querySelectorAll("div.left-other-actions-container"))) n.remove();
    for (const n of Array.from(this.leftActionToolBarElement.querySelectorAll("div.navigation-actions-container"))) n.remove();
    this.leftActionToolBarDisposable.clear(), this.navigationActionsDisposable.clear(), this.leftActionToolBarActionsFingerprint = void 0, this.navigationActionsToolbarActionsFingerprint = void 0;
    const t = gr(this.leftActionToolBarElement, wi("div.left-other-actions-container"));
    this.leftOtherActionsContainer = t, this.leftOtherActionsContainer.style.setProperty("-webkit-app-region", "no-drag"), this.leftActionToolBar = this.leftActionToolBarDisposable.add(this.instantiationService.createInstance(Soe, t, {
      orientation: hM.HORIZONTAL,
      ariaLabel: D(3977, null),
      getKeyBinding: n => this.getKeybinding(n),
      anchorAlignmentProvider: () => V3e.LEFT,
      telemetrySource: "titlePartLeft",
      moreActionPlacement: () => "end",
      hoverDelegate: this.hoverDelegate,
      actionViewItemProvider: (n, i) => this.actionViewItemProvider(n, i)
    }));
    const e = gr(this.leftActionToolBarElement, wi("div.navigation-actions-container"));
    this.navigationActionsContainer = e, this.navigationActionsToolbar = this.navigationActionsDisposable.add(this.instantiationService.createInstance(Soe, e, {
      orientation: hM.HORIZONTAL,
      ariaLabel: D(3978, null),
      getKeyBinding: n => this.getKeybinding(n),
      anchorAlignmentProvider: () => V3e.LEFT,
      telemetrySource: "titlePartNavigation",
      moreActionPlacement: () => "end",
      hoverDelegate: this.hoverDelegate,
      actionViewItemProvider: (n, i) => this.actionViewItemProvider(n, i)
    })), this.leftActionToolBarDisposable.add(si(this.leftOtherActionsContainer, Mr.CONTEXT_MENU, n => {
      this.showLeftActionsContextMenu(n, this.leftOtherActionsContainer);
    }, !0)), this.navigationActionsDisposable.add(si(this.navigationActionsContainer, Mr.CONTEXT_MENU, n => {
      this.showLeftActionsContextMenu(n, this.navigationActionsContainer);
    }, !0));
  }
  showLeftActionsContextMenu(t, e) {
    t.preventDefault(), t.stopPropagation();
    const n = this.layoutService.getSideBarPosition() === 0,
      i = D(n ? 3979 : 3980, null),
      r = [new rl("workbench.action.toggleSidebarPosition", i, void 0, !0, () => this.commandService.executeCommand("workbench.action.toggleSidebarPosition"))],
      s = new rT(Qr(e ?? t.currentTarget), t);
    this.contextMenuService.showContextMenu({
      getAnchor: () => s,
      getActions: () => r
    });
  }
  createActionToolBarMenus(t = !0) {
    t === !0 && (t = {
      editorActions: !0,
      layoutActions: !0,
      activityActions: !0
    });
    const e = () => {
      const i = this.computeToolbarState(),
        r = {
          primary: [],
          secondary: []
        };
      let s = "";
      if (this.editorActionsEnabled) {
        this.editorActionsChangeDisposable.clear();
        const p = this.editorGroupsContainer.activeGroup;
        if (p) {
          const f = p.createEditorActions(this.editorActionsChangeDisposable);
          r.primary.push(...f.actions.primary), r.secondary.push(...f.actions.secondary), this.editorActionsChangeDisposable.add(f.onDidChange(() => e()));
          const g = $m.getOriginalUri(p.activeEditor, {
            supportSideBySide: Mm.PRIMARY
          });
          s = `${p.id}${p.activeEditorPane?.getId() ?? ""}${g?.toString() ?? ""}`;
        }
      }
      const o = this.globalToolbarMenu.getActions();
      this.hasGlobalToolbarEntries = o.length > 0, H2r(o, r), this.layoutToolbarMenu && H2r(this.layoutToolbarMenu.getActions(), r, () => !this.editorActionsEnabled), this.actionToolBarElement && this.actionToolBarElement.classList.toggle("hide-overflow-dropdown", i.isChatMaximized);
      const a = this.buildRightToolbarActions(i, r),
        l = r.secondary.filter(p => p.id !== TNi.ID && p.id !== ENi.ID),
        c = phe(a),
        u = phe(l),
        d = phu(c, u, s),
        h = bS(...a.filter(p => p instanceof rl));
      if (d !== this.actionToolBarActionsFingerprint ? (this.actionToolBarActionsFingerprint = d, this.actionToolBar.setActions(c, u), this.createdRightToolbarActions.value = h) : h.dispose(), this.leftActionToolBar) {
        this.leftLayoutToolbarMenu || (this.leftLayoutToolbarMenu = this.menuService.createMenu(Nt.LayoutControlMenu, this.contextKeyService), this.leftLayoutToolbarMenuDisposables.add(this.leftLayoutToolbarMenu), this.leftLayoutToolbarMenuDisposables.add(this.leftLayoutToolbarMenu.onDidChange(() => {
          this.toolbarUpdateHoldUntil = Date.now() + 120, this.scheduleActionToolBarMenusUpdate(!0);
        })));
        const p = this.buildLeftToolbarActions(i),
          f = new Set([P3t.ID, R3t.ID]),
          g = p.filter(k => f.has(k.id)),
          _ = p.filter(k => !f.has(k.id)),
          b = phe(_),
          y = phu(b, []),
          S = bS(..._.filter(k => k instanceof rl));
        if (y !== this.leftActionToolBarActionsFingerprint ? (this.leftActionToolBarActionsFingerprint = y, this.leftActionToolBar.setActions(b, []), this.createdLeftToolbarActions.value = S) : S.dispose(), this.navigationActionsToolbar) {
          const k = phe(g),
            w = phu(k, []),
            T = bS(...g.filter(I => I instanceof rl));
          w !== this.navigationActionsToolbarActionsFingerprint ? (this.navigationActionsToolbarActionsFingerprint = w, this.navigationActionsToolbar.setActions(k, []), this.createdNavigationToolbarActions.value = T) : T.dispose();
        } else Bc(g.filter(k => k instanceof rl));
      }
    };
    if (t.editorActions) if (this.editorToolbarMenuDisposables.clear(), this.editorActionsEnabled && this.editorService.activeEditor !== void 0) {
      const i = {
        groupId: this.editorGroupsContainer.activeGroup.id
      };
      this.actionToolBar.actionRunner = this.editorToolbarMenuDisposables.add(new f$c(i)), this.actionToolBar.context = i;
    } else this.actionToolBar.actionRunner = this.editorToolbarMenuDisposables.add(new EY()), this.actionToolBar.context = void 0;
    if (t.layoutActions) if (this.layoutToolbarMenuDisposables.clear(), this.layoutControlEnabled || al().document.body.classList.contains("window-in-window")) {
      this.layoutToolbarMenu = this.menuService.createMenu(Nt.LayoutControlMenu, this.contextKeyService), this.layoutToolbarMenuDisposables.add(this.layoutToolbarMenu);
      let i;
      this.layoutToolbarMenuDisposables.add(this.layoutToolbarMenu.onDidChange(() => {
        i !== void 0 && clearTimeout(i), i = setTimeout(() => {
          i = void 0, this.toolbarUpdateHoldUntil = Date.now() + 120, this.scheduleActionToolBarMenusUpdate(!0);
        }, 16);
      }));
    } else this.layoutToolbarMenu = void 0;
    this.globalToolbarMenuDisposables.clear();
    let n;
    this.globalToolbarMenuDisposables.add(this.globalToolbarMenu.onDidChange(() => {
      n !== void 0 && clearTimeout(n), n = setTimeout(() => {
        n = void 0, this.toolbarUpdateHoldUntil = Date.now() + 120, this.scheduleActionToolBarMenusUpdate(!0);
      }, 16);
    })), t.activityActions && (this.activityToolbarDisposables.clear(), this.activityActionsEnabled && this.activityToolbarDisposables.add(this.storageService.onDidChangeValue(0, nft.ACCOUNTS_VISIBILITY_PREFERENCE_KEY, this._store)(() => {
      this.toolbarUpdateHoldUntil = Date.now() + 120, this.scheduleActionToolBarMenusUpdate(!0);
    }))), e();
  }
  createNewAgentAction() {
    return new rl(Q2e, D(3981, null), `${ni.asClassName(yt.addTwo)}`, !0, async () => {
      await this.commandService.executeCommand(Q2e);
    });
  }
  computeToolbarState() {
    const e = this.isNoTitlebarLayoutActive(),
      n = this.isCommandCenterVisible,
      i = this.environmentService.isGlass === !0,
      r = this.configurationService.getValue("workbench.agentsWindowButton.enabled") !== !1,
      s = this.updateService.state.type === "ready",
      o = s ? this.experimentService.getExperimentParam("ide_update_ux_exp", "variant", {
        disableExposureLog: !0
      }) : void 0,
      a = s && o === "non_sidebar",
      c = this.contextKeyService.getContextKeyValue(Y4.key) === "empty",
      u = this.layoutService.isAgentsSidebarOnLeft() ? "left" : "right",
      d = this.layoutService.isVisible("workbench.parts.unifiedsidebar"),
      h = this.layoutService.isVisible("workbench.parts.sidebar"),
      p = this.isChatSurfaceVisible(),
      f = this.contextKeyService.getContextKeyValue(vTe.key) === !0,
      g = NP(this.storageService, this.experimentService),
      _ = this.contextKeyService.getContextKeyValue(iAn) === !0,
      b = this.configurationService.getValue("workbench.navigationControl.enabled") !== !1,
      y = this.activityActionsEnabled,
      S = sio(this.storageService),
      w = this.cursorAuthenticationService.membershipType() === Ur.FREE && !this.cursorAuthenticationService.isUnifiedV2MembershipRefreshPending();
    return {
      isAgent: !0,
      noTitlebarLayoutActive: e,
      isAuxiliary: this.isAuxiliary,
      commandCenterVisible: n,
      isGlassWindow: i,
      openAgentsTitlebarButtonEnabled: r,
      ideUpdateAvailable: a,
      unifiedSidebarPosition: u,
      unifiedSidebarVisible: d,
      primarySidebarVisible: h,
      auxBarVisible: p,
      isChatMaximized: f,
      chatEditorGroupEnabled: g,
      isEmptyWorkspace: c,
      isOnboardingActive: _,
      navigationControlsEnabled: b,
      activityActionsEnabled: y,
      accountsActionVisible: S,
      shouldPromptUpgrade: w
    };
  }
  createActionForId(t, e) {
    switch (t) {
      case Ber:
        return new rl(Ber, "Upgrade", void 0, !0, () => {});
      case Q2e:
        return this.createNewAgentAction();
      case Jne:
        return new rl(Jne, D(3982, null), ni.asClassName(yt.historyTwo), !0, async () => {
          await this.commandService.executeCommand(Jne);
        });
      case ime:
        return new rl(ime, D(3983, null), void 0, !0, async () => {
          await this.commandService.executeCommand(ime, {
            agentsWindowOpenSource: "ide_title_bar_button"
          });
        });
      case jio:
        return new rl(jio, D(3984, null), void 0, !0, () => {});
      case Uio:
        return new rl(Uio, D(3985, null), ni.asClassName(yt.ellipsisTwo), !0, async n => {
          await this.commandService.executeCommand(gEn, n);
        });
      case OX.ID:
        {
          const n = e.unifiedSidebarPosition === "left",
            i = e.primarySidebarVisible ? n ? nKe : tKe : n ? bNi : _Ni;
          return new rl(OX.ID, D(3986, null), ni.asClassName(i), !0, async () => {
            await this.commandService.executeCommand(OX.ID);
          });
        }
      case "workbench.action.togglePanel":
        return;
      case V9e:
        {
          const n = XSs,
            s = `icon cursor-icon ui-icon titlebar-agents-icon ${this.contextKeyService.getContextKeyValue(css) === !0 ? "titlebar-agents-icon-filled" : "titlebar-agents-icon-outline"}`;
          return new rl(n, D(3987, null), s, !0, async () => {
            await this.commandService.executeCommand(n, {
              triggered_by: "mouse"
            });
          });
        }
      case sAt.ID:
        return new rl(sAt.ID, D(3988, null), ni.asClassName(e.isAgent ? yt.settingsGear : yt.ellipsis), !0, async () => {
          await this.commandService.executeCommand(hP);
        });
      case vLt:
        return l7x;
      case gLt:
        return c7x;
      case hP:
        return new rl(hP, D(3989, null), ni.asClassName(yt.settingsGear), !0, async () => {
          await this.commandService.executeCommand(hP);
        });
      case P3t.ID:
        {
          const n = this.contextKeyService.contextMatchesRules(ft.has("canNavigateBack"));
          return new rl(P3t.ID, D(3990, null), `${ni.asClassName(yt.arrowLeft)}`, n, async () => {
            await this.commandService.executeCommand(P3t.ID);
          });
        }
      case R3t.ID:
        {
          const n = this.contextKeyService.contextMatchesRules(ft.has("canNavigateForward"));
          return new rl(R3t.ID, D(3991, null), `${ni.asClassName(yt.arrowRight)}`, n, async () => {
            await this.commandService.executeCommand(R3t.ID);
          });
        }
      default:
        return;
    }
  }
  buildRightToolbarActions(t, e) {
    return S7x(t, (n, i) => this.createActionForId(n, i), e);
  }
  buildLeftToolbarActions(t) {
    return k7x(t, (e, n) => this.createActionForId(e, n));
  }
  scheduleActionToolBarMenusUpdate(t = !0) {
    const e = t === !0 ? {
        editorActions: !0,
        layoutActions: !0,
        activityActions: !0
      } : t,
      n = this.pendingActionToolBarMenusUpdateArgs === !0 ? {
        editorActions: !0,
        layoutActions: !0,
        activityActions: !0
      } : this.pendingActionToolBarMenusUpdateArgs;
    if (this.pendingActionToolBarMenusUpdateArgs = {
      editorActions: !!(e.editorActions || n?.editorActions),
      layoutActions: !!(e.layoutActions || n?.layoutActions),
      activityActions: !!(e.activityActions || n?.activityActions)
    }, this.pendingActionToolBarMenusUpdate.value) return;
    const i = () => {
      if (Date.now() < this.toolbarUpdateHoldUntil) {
        this.pendingActionToolBarMenusUpdate.value = H1(i, void 0, Qr(this.element));
        return;
      }
      this.pendingActionToolBarMenusUpdate.clear();
      const s = this.pendingActionToolBarMenusUpdateArgs;
      this.pendingActionToolBarMenusUpdateArgs = !0, kat(this.configurationService, this.titleBarStyle) && this.actionToolBar && this.createActionToolBarMenus(s);
    };
    this.pendingActionToolBarMenusUpdate.value = H1(i, void 0, Qr(this.element));
  }
  updateLeftActionToolbarMargin() {
    if (!this.leftActionToolBarElement) return;
    const t = vr ? `max(${Wwb}, 8px)` : "8px";
    this.leftActionToolBarElement.style.marginLeft = t, this.leftOtherActionsContainer;
  }
  setupUnifiedSidebarResizeObserver() {
    if (this.unifiedSidebarResizeObserver && (this.unifiedSidebarResizeObserver.disconnect(), this.unifiedSidebarResizeObserver = void 0), !this.isNoTitlebarLayoutActive()) return;
    const n = this.layoutService.getSideBarPosition() === 0 ? "workbench.parts.sidebar" : "workbench.parts.unifiedsidebar";
    if (!this.layoutService.isVisible(n)) return;
    const i = this.layoutService.getContainer(Ut, n);
    i && (this.unifiedSidebarResizeObserver = new ResizeObserver(() => {
      this.updateLeftActionToolbarMargin();
    }), this.unifiedSidebarResizeObserver.observe(i), this.updateLeftActionToolbarMargin());
  }
  getLayoutPositioningState() {
    return c$c({
      contextKeyService: this.contextKeyService,
      layoutService: this.layoutService,
      storageService: this.storageService,
      configurationService: this.configurationService,
      experimentService: this.experimentService,
      editorGroupsContainer: this.editorGroupsContainer
    });
  }
  getLayoutActionsPositioningMode() {
    return RVE(this.getLayoutPositioningState());
  }
  findTopRightMostGroup() {
    const t = this.editorGroupsContainer.groups;
    for (const e of t) {
      const n = this.editorGroupsContainer.findGroup({
          direction: 0
        }, e) !== void 0,
        i = this.editorGroupsContainer.findGroup({
          direction: 3
        }, e) !== void 0;
      if (!n && !i) return e;
    }
  }
  getLayoutActionsTargetContainer(t) {
    if (!t) return;
    if (t.isEmpty) {
      const n = t.element.querySelector(".editor-group-container-toolbar .monaco-action-bar");
      if (!n) return;
      let i = n.querySelector(":scope > .layout-actions-container");
      if (!i) {
        i = document.createElement("div"), i.className = "layout-actions-container";
        const r = n.querySelector(":scope > .actions-container");
        r ? r.after(i) : n.appendChild(i);
      }
      return i;
    }
    return t.element.querySelector(".title > .tabs-and-actions-container .layout-actions-container") ?? t.element.querySelector(".title > .title-and-actions-container .layout-actions-container") ?? void 0;
  }
  scheduleDeferredActionsPositioning() {
    Aiy(this._store, this.pendingActionsPositioningDelay, () => this.updateActionsPositioning(), Qr(this.element));
  }
  updateActionsPositioning() {
    Aiy(this._store, this.pendingActionsPositioningUpdate, () => this.doUpdateActionsPositioning(), Qr(this.element));
  }
  doUpdateActionsPositioning() {
    if (this.actionToolBarElement) {
      const t = this.getLayoutActionsPositioningMode(),
        e = this.findTopRightMostGroupIncludingAuxBar(),
        n = t === "titlebar" ? this.rightContent : this.getLayoutActionsTargetContainer(e);
      n && (t === "titlebar" && this.windowControlsContainer?.parentElement === n ? n.insertBefore(this.actionToolBarElement, this.windowControlsContainer) : n.appendChild(this.actionToolBarElement), this.currentActionToolBarMode = t, this.actionToolBarElement.classList.toggle("in-editor-tabs", t === "editor-tabs"), this.actionToolBarElement.classList.toggle("in-titlebar", t === "titlebar"));
    }
    if (this.leftOtherActionsContainer) {
      const t = this.getLeftOtherActionsPositioningMode(),
        e = this.findTopLeftMostGroupIncludingAuxBar(),
        n = t === "titlebar" ? this.leftActionToolBarElement : e?.leftActionsContainer,
        i = t === "editor-tabs" && !n;
      this.leftOtherActionsContainer.style.display = i ? "none" : "", n && (this.navigationActionsContainer?.parentElement === n ? n.insertBefore(this.leftOtherActionsContainer, this.navigationActionsContainer) : n.prepend(this.leftOtherActionsContainer), this.leftOtherActionsContainer.classList.toggle("in-editor-tabs", t === "editor-tabs"), this.leftOtherActionsContainer.classList.toggle("in-titlebar", t === "titlebar"));
    }
    if (this.navigationActionsContainer) {
      const t = this.getNavigationActionsPositioningMode(),
        e = this.findTopLeftMostGroup(),
        n = t === "titlebar" ? this.leftActionToolBarElement : e?.leftActionsContainer,
        i = t === "editor-tabs" && !n;
      this.navigationActionsContainer.style.display = i ? "none" : "", n && (n.appendChild(this.navigationActionsContainer), this.navigationActionsContainer.classList.toggle("in-editor-tabs", t === "editor-tabs"), this.navigationActionsContainer.classList.toggle("in-titlebar", t === "titlebar"));
    }
    this.firstWorkspaceLayoutControlFlyoutController.maybeOpen();
  }
  getNavigationActionsPositioningMode() {
    return AVE(this.getLayoutPositioningState());
  }
  getLeftOtherActionsPositioningMode() {
    return Gwb(this.getLayoutPositioningState());
  }
  findTopLeftMostGroup() {
    const t = this.editorGroupsContainer.groups;
    for (const e of t) {
      const n = this.editorGroupsContainer.findGroup({
          direction: 0
        }, e) !== void 0,
        i = this.editorGroupsContainer.findGroup({
          direction: 2
        }, e) !== void 0;
      if (!n && !i) return e;
    }
  }
  findTopLeftMostGroupIncludingAuxBar() {
    const t = this.getLayoutPositioningState(),
      e = this.findTopLeftMostGroup(),
      n = this.embeddedAuxBarEditorPartService.getFirstGroup();
    return !n || !t.isChatEditorGroupEnabled ? e : e ? t.unifiedSidebarPosition === "left" ? t.isAuxiliaryBarVisible ? n : e : t.isChatMaximized ? n : e : n;
  }
  findTopRightMostGroupIncludingAuxBar() {
    const t = this.getLayoutPositioningState(),
      e = this.findTopRightMostGroup(),
      n = this.embeddedAuxBarEditorPartService.getFirstGroup();
    return !n || !t.isChatEditorGroupEnabled ? e : e ? t.unifiedSidebarPosition === "right" ? t.isAuxiliaryBarVisible ? n : e : t.isChatMaximized ? n : e : n;
  }
  updateStyles() {
    if (super.updateStyles(), this.element) {
      this.isInactive ? this.element.classList.add("inactive") : this.element.classList.remove("inactive");
      const t = this.getColor(this.isInactive ? bng : XMn, (i, r) => i.isOpaque() ? i : i.makeOpaque(hbs(r))) || "";
      this.element.style.backgroundColor = t, this.appIconBadge && (this.appIconBadge.style.backgroundColor = t), t && hs.fromHex(t).isLighter() ? this.element.classList.add("light") : this.element.classList.remove("light");
      const e = this.getColor(this.isInactive ? Sbs : LMe);
      this.element.style.color = e || "";
      const n = this.getColor(Wxl);
      this.element.style.borderBottom = n ? `1px solid ${n}` : "";
    }
  }
  onContextMenu(t, e) {
    const n = new rT(Qr(this.element), t);
    this.contextMenuService.showContextMenu({
      getAnchor: () => n,
      menuId: e,
      contextKeyService: this.contextKeyService,
      domForShadowRoot: vr && vw ? n.target : void 0
    });
  }
  get currentMenubarVisibility() {
    return this.isAuxiliary ? "hidden" : Sat(this.configurationService);
  }
  get layoutControlEnabled() {
    return !this.isAuxiliary && this.configurationService.getValue("workbench.layoutControl.enabled") !== !1;
  }
  get isCommandCenterVisible() {
    return !this.isNoTitlebarLayoutActive() && this.configurationService.getValue("window.commandCenter") !== !1;
  }
  get editorActionsEnabled() {
    return this.editorGroupService.partOptions.editorActionsLocation === "titleBar" || this.editorGroupService.partOptions.editorActionsLocation === "default" && this.editorGroupService.partOptions.showTabs === "none";
  }
  get activityActionsEnabled() {
    return !1;
  }
  get hasZoomableElements() {
    const t = !(this.currentMenubarVisibility === "hidden" || this.currentMenubarVisibility === "compact" || !ih && vr),
      e = this.isCommandCenterVisible,
      n = this.hasGlobalToolbarEntries || this.layoutControlEnabled || this.editorActionsEnabled || this.activityActionsEnabled;
    return t || e || n;
  }
  get preventZoom() {
    return !this.hasZoomableElements;
  }
  layout(t, e) {
    this.updateLayout(new ed(t, e)), super.layoutContents(t, e);
  }
  updateLayout(t) {
    if (this.lastLayoutDimensions = t, kat(this.configurationService, this.titleBarStyle)) {
      const e = E8(Qr(this.element));
      if (this.element.style.setProperty("--zoom-factor", e.toString()), this.rootContainer.classList.toggle("counter-zoom", this.preventZoom), this.customMenubar.value) {
        const n = new ed(0, t.height);
        this.customMenubar.value.layout(n);
      }
    }
  }
  focus() {
    this.customMenubar.value ? this.customMenubar.value.toggleFocus() : this.element.querySelector('[tabindex]:not([tabindex="-1"])')?.focus();
  }
  toJSON() {
    return {
      type: "workbench.parts.titlebar"
    };
  }
  dispose() {
    this._onWillDispose.fire(), this.unifiedSidebarResizeObserver && (this.unifiedSidebarResizeObserver.disconnect(), this.unifiedSidebarResizeObserver = void 0), this.firstWorkspaceLayoutControlFlyoutController.dispose(), this._embeddedPartListeners.clear(), super.dispose();
  }
};