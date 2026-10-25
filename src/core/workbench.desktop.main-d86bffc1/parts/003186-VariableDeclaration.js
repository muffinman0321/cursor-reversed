var lti = class extends eat {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F) {
    super(e, {
      hasTitle: !1
    }, a, c, l), this.contextMenuService = i, this.configurationService = r, this.environmentService = s, this.instantiationService = o, this.storageService = c, this.contextKeyService = u, this.hostService = h, this.editorGroupService = p, this.menuService = f, this.keybindingService = v, this.commandService = b, this.hoverService = y, this.backgroundComposerDataService = w, this.appLayoutService = E, this.logService = x, this.analyticsService = A, this.experimentService = M, this.cursorAuthenticationService = D, this.productService = L, this.embeddedAuxBarEditorPartService = O, this.updateService = F, this.minimumWidth = 0, this.maximumWidth = Number.POSITIVE_INFINITY, this._onMenubarVisibilityChange = this._register(new be()), this.onMenubarVisibilityChange = this._onMenubarVisibilityChange.event, this._onWillDispose = this._register(new be()), this.onWillDispose = this._onWillDispose.event, this.customMenubar = this._register(new on()), this.customMenubarDisposables = this._register(new We()), this.actionToolBarDisposable = this._register(new We()), this.editorActionsChangeDisposable = this._register(new We()), this.activeGroupModelChangeDisposable = this._register(new We()), this._embeddedPartListeners = this._register(new on()), this.currentActionToolBarMode = "titlebar", this.leftActionToolBarDisposable = this._register(new We()), this.navigationActionsDisposable = this._register(new We()), this.createdRightToolbarActions = this._register(new on()), this.createdLeftToolbarActions = this._register(new on()), this.createdNavigationToolbarActions = this._register(new on()), this.hasGlobalToolbarEntries = !1, this.globalToolbarMenuDisposables = this._register(new We()), this.editorToolbarMenuDisposables = this._register(new We()), this.layoutToolbarMenuDisposables = this._register(new We()), this.leftLayoutToolbarMenuDisposables = this._register(new We()), this.activityToolbarDisposables = this._register(new We()), this.pendingActionToolBarMenusUpdate = this._register(new on()), this.pendingActionToolBarMenusUpdateArgs = !0, this.toolbarUpdateHoldUntil = 0, this.pendingActionsPositioningDelay = this._register(new on()), this.pendingActionsPositioningUpdate = this._register(new on()), this.titleDisposables = this._register(new We()), this.isInactive = !1, this.targetWindow = t, this.titleBarStyle = iQi(this.configurationService), this.globalToolbarMenu = this._register(this.menuService.createMenu(Le.TitleBar, this.contextKeyService)), this.firstWorkspaceLayoutControlFlyoutController = new Wqk({
      storageService: this.storageService,
      commandService: this.commandService,
      targetWindow: t,
      commandId: jxt.ID,
      getAnchor: () => {
        const H = this.actionToolBarElement?.querySelector(`[data-command-id="${jxt.ID}"]`);
        return cu(H) ? H : void 0;
      },
      shouldSkip: () => this.isAuxiliary || this.environmentService.isGlass === !0
    }), this.isAuxiliary = n !== "main", this.editorService = g.createScoped(n, this._store), this.editorGroupsContainer = n === "main" ? p.mainPart : n, this.windowTitle = this._register(o.createInstance(ime, t, n)), this.hoverDelegate = this._register(PV()), this.registerListeners(CU(t));
  }
  get minimumHeight() {
    if (this.isNoTitlebarLayoutActive()) return 0;
    const e = Fl && Vyi();
    let t = ZSo;
    return e && (t = Math.max(t, n8g(Ii(this.element))?.height ?? 0)), t / (this.preventZoom ? aee(Ii(this.element)) : 1);
  }
  get maximumHeight() {
    return this.minimumHeight;
  }
  isChatSurfaceVisible() {
    return this.layoutService.isVisible("workbench.parts.auxiliarybar", this.targetWindow);
  }
  isNoTitlebarLayoutActive() {
    return tat(this.contextKeyService);
  }
  registerListeners(e) {
    this._register(this.hostService.onDidChangeFocus(a => a ? this.onFocus() : this.onBlur())), this._register(this.hostService.onDidChangeActiveWindow(a => a === e ? this.onFocus() : this.onBlur())), this._register(this.configurationService.onDidChangeConfiguration(a => this.onConfigurationChanged(a))), this._register(this.editorGroupService.onDidChangeEditorPartOptions(a => this.onEditorPartConfigurationChange(a)));
    const t = Rh(this.storageService, "unifiedAppLayout");
    this._register(t), t.recomputeInitiallyAndOnChange(this._store, () => {
      this.createTitle(), this._onDidChange.fire(void 0);
    }), this._register(iue(a => {
      a === e && this.updateLeftActionToolbarMargin();
    })), this._register(this.layoutService.onDidLayoutMainContainer(() => {
      this.updateLeftActionToolbarMargin();
    }));
    const n = new Set([nNe, pqt]),
      i = new Set([hqt]),
      r = new Set(["canNavigateBack", "canNavigateForward"]);
    this._register(this.contextKeyService.onDidChangeContext(a => {
      if (a.affectsSome(n)) {
        const c = a.affectsSome(new Set([nNe]));
        c && (this.createTitle(), this._onDidChange.fire(void 0), this.toolbarUpdateHoldUntil = Date.now() + 120, this.scheduleActionToolBarMenusUpdate(!0), this.updateActionsPositioning(), this.updateLeftActionToolbarMargin(), this.setupUnifiedSidebarResizeObserver()), c && (this._onDidChange.fire(void 0), this.updateActionsPositioning(), this.updateLeftActionToolbarMargin(), this.setupUnifiedSidebarResizeObserver(), this.scheduleActionToolBarMenusUpdate({
          layoutActions: !0
        }));
      }
      a.affectsSome(i) && (this.updateLeftActionToolbarMargin(), this.setupUnifiedSidebarResizeObserver(), this.updateActionsPositioning(), this.scheduleActionToolBarMenusUpdate({
        layoutActions: !0
      })), a.affectsSome(new Set([pqt])) && (this.toolbarUpdateHoldUntil = Date.now() + 120, this.scheduleActionToolBarMenusUpdate(!0)), a.affectsSome(new Set([eQi])) && this.scheduleActionToolBarMenusUpdate({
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
    })), this._register(_xt(() => {
      this.updateActionsPositioning(), this.scheduleActionToolBarMenusUpdate({
        layoutActions: !0
      });
    })), this._register(this.storageService.onDidChangeValue(-1, "cursor/unifiedAppLayout", this._store)(() => {
      this.updateActionsPositioning(), this.scheduleActionToolBarMenusUpdate({
        layoutActions: !0
      });
    }));
    const s = new Set([qYt.key]);
    this._register(this.contextKeyService.onDidChangeContext(a => {
      a.affectsSome(s) && this.scheduleDeferredActionsPositioning();
    }));
    const o = new Set([ype.key]);
    this._register(this.contextKeyService.onDidChangeContext(a => {
      a.affectsSome(o) && this.scheduleDeferredActionsPositioning();
    })), this._register(this.embeddedAuxBarEditorPartService.onDidCreate(a => {
      const c = this._embeddedPartListeners.value = new We(),
        l = u => {
          c.add(u.onDidModelChange(() => {
            this.updateActionsPositioning();
          })), this.scheduleDeferredActionsPositioning();
        };
      for (const u of a.groups) l(u);
      c.add(a.onDidAddGroup(u => {
        l(u);
      })), c.add(a.onDidChangeActiveGroup(() => {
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
    oldPartOptions: e,
    newPartOptions: t
  }) {
    (e.editorActionsLocation !== t.editorActionsLocation || e.showTabs !== t.showTabs) && x7e(this.configurationService, this.titleBarStyle) && this.actionToolBar && (this.createActionToolBar(), this.scheduleActionToolBarMenusUpdate({
      editorActions: !0
    }), this._onDidChange.fire(void 0), queueMicrotask(() => {
      this._store.isDisposed || this.updateActionsPositioning();
    }));
  }
  onConfigurationChanged(e) {
    if (!this.isAuxiliary && !E8(this.configurationService, this.titleBarStyle) && (!Di || Fl) && e.affectsConfiguration("window.menuBarVisibility") && (this.currentMenubarVisibility === "compact" ? this.uninstallMenubar() : this.installMenubar()), x7e(this.configurationService, this.titleBarStyle) && this.actionToolBar) {
      const t = e.affectsConfiguration("workbench.layoutControl.enabled"),
        n = e.affectsConfiguration("workbench.activityBar.location");
      (t || n) && (this.scheduleActionToolBarMenusUpdate({
        layoutActions: t,
        activityActions: n
      }), this._onDidChange.fire(void 0));
    }
    e.affectsConfiguration("workbench.sideBar.location") && (this.setupUnifiedSidebarResizeObserver(), this.updateLeftActionToolbarMargin(), this.updateActionsPositioning(), this.scheduleActionToolBarMenusUpdate({
      layoutActions: !0
    })), e.affectsConfiguration("window.commandCenter") && (this.createTitle(), this.scheduleActionToolBarMenusUpdate({
      layoutActions: !0
    }), this._onDidChange.fire(void 0)), (e.affectsConfiguration("workbench.navigationControl.enabled") || e.affectsConfiguration("workbench.agentsWindowButton.enabled")) && this.scheduleActionToolBarMenusUpdate({
      layoutActions: !0
    });
  }
  installMenubar() {
    if (this.menubar) return;
    const e = this.instantiationService.createInstance(e0r);
    this.customMenubar.value = e, this.menubar = Ze(this.leftContent, ze("div.menubar")), this.menubar.setAttribute("role", "menubar"), this.customMenubarDisposables.add(e.onVisibilityChange(t => this.onMenubarVisibilityChanged(t))), e.create(this.menubar);
  }
  uninstallMenubar() {
    this.customMenubarDisposables.clear(), this.customMenubar.clear(), this.menubar?.remove(), this.menubar = void 0, this.onMenubarVisibilityChanged(!1);
  }
  onMenubarVisibilityChanged(e) {
    (Fl || Ho || ff) && (this.lastLayoutDimensions && this.layout(this.lastLayoutDimensions.width, this.lastLayoutDimensions.height), this._onMenubarVisibilityChange.fire(e));
  }
  updateProperties(e) {
    this.windowTitle.updateProperties(e);
  }
  registerVariables(e) {
    this.windowTitle.registerVariables(e);
  }
  resetAgentWindowTitle() {}
  createContentArea(e) {
    if (this.element = e, this.rootContainer = Ze(e, ze(".titlebar-container")), this.leftContent = Ze(this.rootContainer, ze(".titlebar-left")), this.centerContent = Ze(this.rootContainer, ze(".titlebar-center")), this.rightContent = Ze(this.rootContainer, ze(".titlebar-right")), (Ho || ff) && !E8(this.configurationService, this.titleBarStyle) && (this.appIcon = BCe(this.leftContent, ze("a.window-appicon"))), this.dragRegion = BCe(this.rootContainer, ze("div.titlebar-drag-region")), !this.isAuxiliary && !E8(this.configurationService, this.titleBarStyle) && (!Di || Fl) && this.currentMenubarVisibility !== "compact" && this.installMenubar(), this.title = Ze(this.centerContent, ze("div.window-title")), this.createTitle(), x7e(this.configurationService, this.titleBarStyle) && (this.actionToolBarElement = Ze(this.rightContent, ze("div.action-toolbar-container")), this.actionToolBarElement.classList.add("in-titlebar"), this.createActionToolBar(), this.createActionToolBarMenus(), this.scheduleDeferredActionsPositioning()), !E8(this.configurationService, this.titleBarStyle)) {
      let t = Di ? "left" : "right";
      Di && rb && gYe.Locale(X6c)?.textInfo?.direction === "rtl" && (t = "right"), Di && rb && t === "left" || rQi(this.configurationService) === "hidden" || (this.windowControlsContainer = Ze(t === "left" ? this.leftContent : this.rightContent, ze("div.window-controls-container")), Fl && Ze(t === "left" ? this.rightContent : this.leftContent, ze("div.window-controls-container")), Vyi() && this.windowControlsContainer.classList.add("wco-enabled"));
    }
    return x7e(this.configurationService, this.titleBarStyle) && (this.leftActionToolBarElement = Ze(this.leftContent, ze("div.left-action-toolbar-container")), this.createLeftActionToolBar(), this.updateLeftActionToolbarMargin(), this.setupUnifiedSidebarResizeObserver()), this._register(Yt(this.rootContainer, On.CONTEXT_MENU, t => {
      Xc.stop(t);
      let n;
      Di && cu(t.target) && lw(t.target, this.title) ? n = Le.TitleBarTitleContext : n = Le.TitleBarContext, this.onContextMenu(t, n);
    })), Di && this._register(Yt(this.title, On.MOUSE_DOWN, t => {
      t.metaKey && (Xc.stop(t, !0), this.onContextMenu(t, Le.TitleBarTitleContext));
    }, !0)), this.updateStyles(), this.element;
  }
  createTitle() {
    if (this.titleDisposables.clear(), !!this.title) if (this.isCommandCenterVisible) {
      const e = this.instantiationService.createInstance(b3a, this.windowTitle, this.hoverDelegate);
      Cp(this.title, e.element), this.titleDisposables.add(e);
    } else {
      const e = () => {
        for (; this.title.firstChild;) this.title.removeChild(this.title.firstChild);
        if (!!this.windowTitle.workspaceName) {
          const n = this.windowTitle.isCustomTitleFormat() ? this.windowTitle.value || this.productService.nameLong : this.windowTitle.workspaceName,
            i = document.createElement("button");
          i.className = "window-title-text agent-workspace-quickopen", i.type = "button", i.textContent = n, i.setAttribute("aria-label", n), i.style.setProperty("-webkit-app-region", "no-drag");
          const r = async () => {
            await this.commandService.executeCommand("workbench.action.quickOpenWithModes");
          };
          this.titleDisposables.add(Yt(i, On.MOUSE_DOWN, s => {
            s.button === 0 && (Xc.stop(s, !0), r());
          })), this.titleDisposables.add(Yt(i, On.KEY_DOWN, s => {
            const o = s;
            (o.key === "Enter" || o.key === " ") && (Xc.stop(s, !0), r());
          })), this.title.appendChild(i);
        } else {
          const n = document.createElement("span");
          n.className = "window-title-text", n.textContent = this.windowTitle.value || this.productService.nameLong, this.title.appendChild(n);
        }
      };
      e(), this.titleDisposables.add(this.windowTitle.onDidChange(() => {
        const t = this.title.querySelector(".window-title-text"),
          i = !!this.windowTitle.workspaceName,
          r = t?.tagName === "BUTTON";
        if (!t || i !== r) e();else if (i) {
          const s = this.windowTitle.isCustomTitleFormat() ? this.windowTitle.value || this.productService.nameLong : this.windowTitle.workspaceName;
          t.textContent !== s && (t.textContent = s, t.setAttribute("aria-label", s));
        } else t.textContent = this.windowTitle.value || this.productService.nameLong;
        this.lastLayoutDimensions && this.updateLayout(this.lastLayoutDimensions);
      }));
    }
  }
  actionViewItemProvider(e, t) {
    if (e.id === hae) return new UJk(e, t, this.instantiationService);
    if (e.id === LMr) return new $Jk(e, t, this.instantiationService);
    if (e.id === ati) return new HJk(e, t, this.instantiationService);
    if (e.id === jxt.ID) return new HHm(null, e, {
      icon: !0,
      label: !1,
      ...t
    });
    if (e.id === xq) return new HHm(null, e, {
      icon: !0,
      label: !1,
      ...t
    });
    if (!this.isAuxiliary) {
      if (e.id === uGe) return this.instantiationService.createInstance(Fpa, {
        position: () => Al.BELOW
      }, t);
      if (e.id === dGe) return this.instantiationService.createInstance(Opa, {
        position: () => Al.BELOW
      }, t);
    }
    const n = this.editorGroupsContainer.activeGroup?.activeEditorPane;
    if (n && n instanceof jx) {
      const i = n.getActionViewItem(e, t);
      if (i) return i;
    }
    return ED(this.instantiationService, e, {
      ...t,
      menuAsChild: !1
    });
  }
  getKeybinding(e) {
    const t = this.editorGroupsContainer.activeGroup?.activeEditorPane?.scopedContextKeyService ?? this.contextKeyService;
    return e.id === yOe ? this.keybindingService.lookupKeybinding(fyr, t) : e.id === Dna ? this.keybindingService.lookupKeybinding(ejp, t) : this.keybindingService.lookupKeybinding(e.id, t);
  }
  createActionToolBar() {
    this.actionToolBarDisposable.clear(), this.actionToolBarActionsFingerprint = void 0, this.actionToolBar = this.actionToolBarDisposable.add(this.instantiationService.createInstance(MI, this.actionToolBarElement, {
      contextMenu: Le.TitleBarContext,
      orientation: p1.HORIZONTAL,
      ariaLabel: k(3976, null),
      getKeyBinding: t => this.getKeybinding(t),
      overflowBehavior: {
        maxItems: 10,
        exempted: [dGe, uGe, ...P4o]
      },
      anchorAlignmentProvider: () => i7.RIGHT,
      telemetrySource: "titlePart",
      highlightToggledItems: this.editorActionsEnabled,
      actionViewItemProvider: (t, n) => this.actionViewItemProvider(t, n),
      moreActionPlacement: () => "end",
      hoverDelegate: this.hoverDelegate
    })), this.editorActionsEnabled && this.actionToolBarDisposable.add(this.editorGroupsContainer.onDidChangeActiveGroup(() => {
      this.createActionToolBarMenus({
        editorActions: !0
      }), this.updateActionsPositioning();
    }));
    const e = () => {
      this.activeGroupModelChangeDisposable.clear();
      const t = this.editorGroupsContainer.activeGroup;
      t && this.activeGroupModelChangeDisposable.add(t.onDidModelChange(() => {
        this.updateActionsPositioning();
      }));
    };
    e(), this.actionToolBarDisposable.add(this.editorGroupsContainer.onDidChangeActiveGroup(() => {
      e();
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
    const e = Ze(this.leftActionToolBarElement, ze("div.left-other-actions-container"));
    this.leftOtherActionsContainer = e, this.leftOtherActionsContainer.style.setProperty("-webkit-app-region", "no-drag"), this.leftActionToolBar = this.leftActionToolBarDisposable.add(this.instantiationService.createInstance(MI, e, {
      orientation: p1.HORIZONTAL,
      ariaLabel: k(3977, null),
      getKeyBinding: n => this.getKeybinding(n),
      anchorAlignmentProvider: () => i7.LEFT,
      telemetrySource: "titlePartLeft",
      moreActionPlacement: () => "end",
      hoverDelegate: this.hoverDelegate,
      actionViewItemProvider: (n, i) => this.actionViewItemProvider(n, i)
    }));
    const t = Ze(this.leftActionToolBarElement, ze("div.navigation-actions-container"));
    this.navigationActionsContainer = t, this.navigationActionsToolbar = this.navigationActionsDisposable.add(this.instantiationService.createInstance(MI, t, {
      orientation: p1.HORIZONTAL,
      ariaLabel: k(3978, null),
      getKeyBinding: n => this.getKeybinding(n),
      anchorAlignmentProvider: () => i7.LEFT,
      telemetrySource: "titlePartNavigation",
      moreActionPlacement: () => "end",
      hoverDelegate: this.hoverDelegate,
      actionViewItemProvider: (n, i) => this.actionViewItemProvider(n, i)
    })), this.leftActionToolBarDisposable.add(Yt(this.leftOtherActionsContainer, On.CONTEXT_MENU, n => {
      this.showLeftActionsContextMenu(n, this.leftOtherActionsContainer);
    }, !0)), this.navigationActionsDisposable.add(Yt(this.navigationActionsContainer, On.CONTEXT_MENU, n => {
      this.showLeftActionsContextMenu(n, this.navigationActionsContainer);
    }, !0));
  }
  showLeftActionsContextMenu(e, t) {
    e.preventDefault(), e.stopPropagation();
    const n = this.layoutService.getSideBarPosition() === 0,
      i = k(n ? 3979 : 3980, null),
      r = [new dr("workbench.action.toggleSidebarPosition", i, void 0, !0, () => this.commandService.executeCommand("workbench.action.toggleSidebarPosition"))],
      s = new sb(Ii(t ?? e.currentTarget), e);
    this.contextMenuService.showContextMenu({
      getAnchor: () => s,
      getActions: () => r
    });
  }
  createActionToolBarMenus(e = !0) {
    e === !0 && (e = {
      editorActions: !0,
      layoutActions: !0,
      activityActions: !0
    });
    const t = () => {
      const i = this.computeToolbarState(),
        r = {
          primary: [],
          secondary: []
        };
      let s = "";
      if (this.editorActionsEnabled) {
        this.editorActionsChangeDisposable.clear();
        const g = this.editorGroupsContainer.activeGroup;
        if (g) {
          const f = g.createEditorActions(this.editorActionsChangeDisposable);
          r.primary.push(...f.actions.primary), r.secondary.push(...f.actions.secondary), this.editorActionsChangeDisposable.add(f.onDidChange(() => t()));
          const v = Cd.getOriginalUri(g.activeEditor, {
            supportSideBySide: Qd.PRIMARY
          });
          s = `${g.id}${g.activeEditorPane?.getId() ?? ""}${v?.toString() ?? ""}`;
        }
      }
      const o = this.globalToolbarMenu.getActions();
      this.hasGlobalToolbarEntries = o.length > 0, rvt(o, r), this.layoutToolbarMenu && rvt(this.layoutToolbarMenu.getActions(), r, () => !this.editorActionsEnabled), this.actionToolBarElement && this.actionToolBarElement.classList.toggle("hide-overflow-dropdown", i.isChatMaximized);
      const a = this.buildRightToolbarActions(i, r),
        c = r.secondary.filter(g => g.id !== xyr.ID && g.id !== Ayr.ID),
        l = OV(a),
        u = OV(c),
        h = k3a(l, u, s),
        p = T_(...a.filter(g => g instanceof dr));
      if (h !== this.actionToolBarActionsFingerprint ? (this.actionToolBarActionsFingerprint = h, this.actionToolBar.setActions(l, u), this.createdRightToolbarActions.value = p) : p.dispose(), this.leftActionToolBar) {
        this.leftLayoutToolbarMenu || (this.leftLayoutToolbarMenu = this.menuService.createMenu(Le.LayoutControlMenu, this.contextKeyService), this.leftLayoutToolbarMenuDisposables.add(this.leftLayoutToolbarMenu), this.leftLayoutToolbarMenuDisposables.add(this.leftLayoutToolbarMenu.onDidChange(() => {
          this.toolbarUpdateHoldUntil = Date.now() + 120, this.scheduleActionToolBarMenusUpdate(!0);
        })));
        const g = this.buildLeftToolbarActions(i),
          f = new Set([Qot.ID, Zot.ID]),
          v = g.filter(x => f.has(x.id)),
          b = g.filter(x => !f.has(x.id)),
          y = OV(b),
          w = k3a(y, []),
          E = T_(...b.filter(x => x instanceof dr));
        if (w !== this.leftActionToolBarActionsFingerprint ? (this.leftActionToolBarActionsFingerprint = w, this.leftActionToolBar.setActions(y, []), this.createdLeftToolbarActions.value = E) : E.dispose(), this.navigationActionsToolbar) {
          const x = OV(v),
            A = k3a(x, []),
            M = T_(...v.filter(D => D instanceof dr));
          A !== this.navigationActionsToolbarActionsFingerprint ? (this.navigationActionsToolbarActionsFingerprint = A, this.navigationActionsToolbar.setActions(x, []), this.createdNavigationToolbarActions.value = M) : M.dispose();
        } else Oo(v.filter(x => x instanceof dr));
      }
    };
    if (e.editorActions) if (this.editorToolbarMenuDisposables.clear(), this.editorActionsEnabled && this.editorService.activeEditor !== void 0) {
      const i = {
        groupId: this.editorGroupsContainer.activeGroup.id
      };
      this.actionToolBar.actionRunner = this.editorToolbarMenuDisposables.add(new cra(i)), this.actionToolBar.context = i;
    } else this.actionToolBar.actionRunner = this.editorToolbarMenuDisposables.add(new fA()), this.actionToolBar.context = void 0;
    if (e.layoutActions) if (this.layoutToolbarMenuDisposables.clear(), this.layoutControlEnabled || ua().document.body.classList.contains("window-in-window")) {
      this.layoutToolbarMenu = this.menuService.createMenu(Le.LayoutControlMenu, this.contextKeyService), this.layoutToolbarMenuDisposables.add(this.layoutToolbarMenu);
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
    })), e.activityActions && (this.activityToolbarDisposables.clear(), this.activityActionsEnabled && this.activityToolbarDisposables.add(this.storageService.onDidChangeValue(0, pGe.ACCOUNTS_VISIBILITY_PREFERENCE_KEY, this._store)(() => {
      this.toolbarUpdateHoldUntil = Date.now() + 120, this.scheduleActionToolBarMenusUpdate(!0);
    }))), t();
  }
  createNewAgentAction() {
    return new dr(rbe, k(3981, null), `${Ft.asClassName(Oe.addTwo)}`, !0, async () => {
      await this.commandService.executeCommand(rbe);
    });
  }
  computeToolbarState() {
    const t = this.isNoTitlebarLayoutActive(),
      n = this.isCommandCenterVisible,
      i = this.environmentService.isGlass === !0,
      r = this.configurationService.getValue("workbench.agentsWindowButton.enabled") !== !1,
      s = this.updateService.state.type === "ready",
      o = s ? this.experimentService.getExperimentParam("ide_update_ux_exp", "variant", {
        disableExposureLog: !0
      }) : void 0,
      a = s && o === "non_sidebar",
      l = this.contextKeyService.getContextKeyValue(Ry.key) === "empty",
      u = this.layoutService.isAgentsSidebarOnLeft() ? "left" : "right",
      h = this.layoutService.isVisible("workbench.parts.unifiedsidebar"),
      p = this.layoutService.isVisible("workbench.parts.sidebar"),
      g = this.isChatSurfaceVisible(),
      f = this.contextKeyService.getContextKeyValue(ype.key) === !0,
      v = aI(this.storageService, this.experimentService),
      b = this.contextKeyService.getContextKeyValue(pqt) === !0,
      y = this.configurationService.getValue("workbench.navigationControl.enabled") !== !1,
      w = this.activityActionsEnabled,
      E = i0r(this.storageService),
      A = this.cursorAuthenticationService.membershipType() === Ji.FREE && !this.cursorAuthenticationService.isUnifiedV2MembershipRefreshPending();
    return {
      isAgent: !0,
      noTitlebarLayoutActive: t,
      isAuxiliary: this.isAuxiliary,
      commandCenterVisible: n,
      isGlassWindow: i,
      openAgentsTitlebarButtonEnabled: r,
      ideUpdateAvailable: a,
      unifiedSidebarPosition: u,
      unifiedSidebarVisible: h,
      primarySidebarVisible: p,
      auxBarVisible: g,
      isChatMaximized: f,
      chatEditorGroupEnabled: v,
      isEmptyWorkspace: l,
      isOnboardingActive: b,
      navigationControlsEnabled: y,
      activityActionsEnabled: w,
      accountsActionVisible: E,
      shouldPromptUpgrade: A
    };
  }
  createActionForId(e, t) {
    switch (e) {
      case ati:
        return new dr(ati, "Upgrade", void 0, !0, () => {});
      case rbe:
        return this.createNewAgentAction();
      case xq:
        return new dr(xq, k(3982, null), Ft.asClassName(Oe.historyTwo), !0, async () => {
          await this.commandService.executeCommand(xq);
        });
      case hae:
        return new dr(hae, k(3983, null), void 0, !0, async () => {
          await this.commandService.executeCommand(hae, {
            agentsWindowOpenSource: "ide_title_bar_button"
          });
        });
      case LMr:
        return new dr(LMr, k(3984, null), void 0, !0, () => {});
      case PMr:
        return new dr(PMr, k(3985, null), Ft.asClassName(Oe.ellipsisTwo), !0, async n => {
          await this.commandService.executeCommand(CWt, n);
        });
      case fj.ID:
        {
          const n = t.unifiedSidebarPosition === "left",
            i = t.primarySidebarVisible ? n ? CWe : wWe : n ? Tyr : Cyr;
          return new dr(fj.ID, k(3986, null), Ft.asClassName(i), !0, async () => {
            await this.commandService.executeCommand(fj.ID);
          });
        }
      case "workbench.action.togglePanel":
        return;
      case yOe:
        {
          const n = Dna,
            s = `icon cursor-icon ui-icon titlebar-agents-icon ${this.contextKeyService.getContextKeyValue(eQi) === !0 ? "titlebar-agents-icon-filled" : "titlebar-agents-icon-outline"}`;
          return new dr(n, k(3987, null), s, !0, async () => {
            await this.commandService.executeCommand(n, {
              triggered_by: "mouse"
            });
          });
        }
      case jxt.ID:
        return new dr(jxt.ID, k(3988, null), Ft.asClassName(t.isAgent ? Oe.settingsGear : Oe.ellipsis), !0, async () => {
          await this.commandService.executeCommand(cR);
        });
      case dGe:
        return CJk;
      case uGe:
        return TJk;
      case cR:
        return new dr(cR, k(3989, null), Ft.asClassName(Oe.settingsGear), !0, async () => {
          await this.commandService.executeCommand(cR);
        });
      case Qot.ID:
        {
          const n = this.contextKeyService.contextMatchesRules(he.has("canNavigateBack"));
          return new dr(Qot.ID, k(3990, null), `${Ft.asClassName(Oe.arrowLeft)}`, n, async () => {
            await this.commandService.executeCommand(Qot.ID);
          });
        }
      case Zot.ID:
        {
          const n = this.contextKeyService.contextMatchesRules(he.has("canNavigateForward"));
          return new dr(Zot.ID, k(3991, null), `${Ft.asClassName(Oe.arrowRight)}`, n, async () => {
            await this.commandService.executeCommand(Zot.ID);
          });
        }
      default:
        return;
    }
  }
  buildRightToolbarActions(e, t) {
    return FJk(e, (n, i) => this.createActionForId(n, i), t);
  }
  buildLeftToolbarActions(e) {
    return BJk(e, (t, n) => this.createActionForId(t, n));
  }
  scheduleActionToolBarMenusUpdate(e = !0) {
    const t = e === !0 ? {
        editorActions: !0,
        layoutActions: !0,
        activityActions: !0
      } : e,
      n = this.pendingActionToolBarMenusUpdateArgs === !0 ? {
        editorActions: !0,
        layoutActions: !0,
        activityActions: !0
      } : this.pendingActionToolBarMenusUpdateArgs;
    if (this.pendingActionToolBarMenusUpdateArgs = {
      editorActions: !!(t.editorActions || n?.editorActions),
      layoutActions: !!(t.layoutActions || n?.layoutActions),
      activityActions: !!(t.activityActions || n?.activityActions)
    }, this.pendingActionToolBarMenusUpdate.value) return;
    const i = () => {
      if (Date.now() < this.toolbarUpdateHoldUntil) {
        this.pendingActionToolBarMenusUpdate.value = BF(i, void 0, Ii(this.element));
        return;
      }
      this.pendingActionToolBarMenusUpdate.clear();
      const s = this.pendingActionToolBarMenusUpdateArgs;
      this.pendingActionToolBarMenusUpdateArgs = !0, x7e(this.configurationService, this.titleBarStyle) && this.actionToolBar && this.createActionToolBarMenus(s);
    };
    this.pendingActionToolBarMenusUpdate.value = BF(i, void 0, Ii(this.element));
  }
  updateLeftActionToolbarMargin() {
    if (!this.leftActionToolBarElement) return;
    const e = Di ? `max(${Qzp}, 8px)` : "8px";
    this.leftActionToolBarElement.style.marginLeft = e, this.leftOtherActionsContainer;
  }
  setupUnifiedSidebarResizeObserver() {
    if (this.unifiedSidebarResizeObserver && (this.unifiedSidebarResizeObserver.disconnect(), this.unifiedSidebarResizeObserver = void 0), !this.isNoTitlebarLayoutActive()) return;
    const n = this.layoutService.getSideBarPosition() === 0 ? "workbench.parts.sidebar" : "workbench.parts.unifiedsidebar";
    if (!this.layoutService.isVisible(n)) return;
    const i = this.layoutService.getContainer(rn, n);
    i && (this.unifiedSidebarResizeObserver = new ResizeObserver(() => {
      this.updateLeftActionToolbarMargin();
    }), this.unifiedSidebarResizeObserver.observe(i), this.updateLeftActionToolbarMargin());
  }
  getLayoutPositioningState() {
    return sra({
      contextKeyService: this.contextKeyService,
      layoutService: this.layoutService,
      storageService: this.storageService,
      configurationService: this.configurationService,
      experimentService: this.experimentService,
      editorGroupsContainer: this.editorGroupsContainer
    });
  }
  getLayoutActionsPositioningMode() {
    return M2y(this.getLayoutPositioningState());
  }
  findTopRightMostGroup() {
    const e = this.editorGroupsContainer.groups;
    for (const t of e) {
      const n = this.editorGroupsContainer.findGroup({
          direction: 0
        }, t) !== void 0,
        i = this.editorGroupsContainer.findGroup({
          direction: 3
        }, t) !== void 0;
      if (!n && !i) return t;
    }
  }
  getLayoutActionsTargetContainer(e) {
    if (!e) return;
    if (e.isEmpty) {
      const n = e.element.querySelector(".editor-group-container-toolbar .monaco-action-bar");
      if (!n) return;
      let i = n.querySelector(":scope > .layout-actions-container");
      if (!i) {
        i = document.createElement("div"), i.className = "layout-actions-container";
        const r = n.querySelector(":scope > .actions-container");
        r ? r.after(i) : n.appendChild(i);
      }
      return i;
    }
    return e.element.querySelector(".title > .tabs-and-actions-container .layout-actions-container") ?? e.element.querySelector(".title > .title-and-actions-container .layout-actions-container") ?? void 0;
  }
  scheduleDeferredActionsPositioning() {
    $Hm(this._store, this.pendingActionsPositioningDelay, () => this.updateActionsPositioning(), Ii(this.element));
  }
  updateActionsPositioning() {
    $Hm(this._store, this.pendingActionsPositioningUpdate, () => this.doUpdateActionsPositioning(), Ii(this.element));
  }
  doUpdateActionsPositioning() {
    if (this.actionToolBarElement) {
      const e = this.getLayoutActionsPositioningMode(),
        t = this.findTopRightMostGroupIncludingAuxBar(),
        n = e === "titlebar" ? this.rightContent : this.getLayoutActionsTargetContainer(t);
      n && (e === "titlebar" && this.windowControlsContainer?.parentElement === n ? n.insertBefore(this.actionToolBarElement, this.windowControlsContainer) : n.appendChild(this.actionToolBarElement), this.currentActionToolBarMode = e, this.actionToolBarElement.classList.toggle("in-editor-tabs", e === "editor-tabs"), this.actionToolBarElement.classList.toggle("in-titlebar", e === "titlebar"));
    }
    if (this.leftOtherActionsContainer) {
      const e = this.getLeftOtherActionsPositioningMode(),
        t = this.findTopLeftMostGroupIncludingAuxBar(),
        n = e === "titlebar" ? this.leftActionToolBarElement : t?.leftActionsContainer,
        i = e === "editor-tabs" && !n;
      this.leftOtherActionsContainer.style.display = i ? "none" : "", n && (this.navigationActionsContainer?.parentElement === n ? n.insertBefore(this.leftOtherActionsContainer, this.navigationActionsContainer) : n.prepend(this.leftOtherActionsContainer), this.leftOtherActionsContainer.classList.toggle("in-editor-tabs", e === "editor-tabs"), this.leftOtherActionsContainer.classList.toggle("in-titlebar", e === "titlebar"));
    }
    if (this.navigationActionsContainer) {
      const e = this.getNavigationActionsPositioningMode(),
        t = this.findTopLeftMostGroup(),
        n = e === "titlebar" ? this.leftActionToolBarElement : t?.leftActionsContainer,
        i = e === "editor-tabs" && !n;
      this.navigationActionsContainer.style.display = i ? "none" : "", n && (n.appendChild(this.navigationActionsContainer), this.navigationActionsContainer.classList.toggle("in-editor-tabs", e === "editor-tabs"), this.navigationActionsContainer.classList.toggle("in-titlebar", e === "titlebar"));
    }
    this.firstWorkspaceLayoutControlFlyoutController.maybeOpen();
  }
  getNavigationActionsPositioningMode() {
    return R2y(this.getLayoutPositioningState());
  }
  getLeftOtherActionsPositioningMode() {
    return Jzp(this.getLayoutPositioningState());
  }
  findTopLeftMostGroup() {
    const e = this.editorGroupsContainer.groups;
    for (const t of e) {
      const n = this.editorGroupsContainer.findGroup({
          direction: 0
        }, t) !== void 0,
        i = this.editorGroupsContainer.findGroup({
          direction: 2
        }, t) !== void 0;
      if (!n && !i) return t;
    }
  }
  findTopLeftMostGroupIncludingAuxBar() {
    const e = this.getLayoutPositioningState(),
      t = this.findTopLeftMostGroup(),
      n = this.embeddedAuxBarEditorPartService.getFirstGroup();
    return !n || !e.isChatEditorGroupEnabled ? t : t ? e.unifiedSidebarPosition === "left" ? e.isAuxiliaryBarVisible ? n : t : e.isChatMaximized ? n : t : n;
  }
  findTopRightMostGroupIncludingAuxBar() {
    const e = this.getLayoutPositioningState(),
      t = this.findTopRightMostGroup(),
      n = this.embeddedAuxBarEditorPartService.getFirstGroup();
    return !n || !e.isChatEditorGroupEnabled ? t : t ? e.unifiedSidebarPosition === "right" ? e.isAuxiliaryBarVisible ? n : t : e.isChatMaximized ? n : t : n;
  }
  updateStyles() {
    if (super.updateStyles(), this.element) {
      this.isInactive ? this.element.classList.add("inactive") : this.element.classList.remove("inactive");
      const e = this.getColor(this.isInactive ? Irp : BXt, (i, r) => i.isOpaque() ? i : i.makeOpaque(PXt(r))) || "";
      this.element.style.backgroundColor = e, this.appIconBadge && (this.appIconBadge.style.backgroundColor = e), e && Ri.fromHex(e).isLighter() ? this.element.classList.add("light") : this.element.classList.remove("light");
      const t = this.getColor(this.isInactive ? Tur : Pye);
      this.element.style.color = t || "";
      const n = this.getColor(Y6o);
      this.element.style.borderBottom = n ? `1px solid ${n}` : "";
    }
  }
  onContextMenu(e, t) {
    const n = new sb(Ii(this.element), e);
    this.contextMenuService.showContextMenu({
      getAnchor: () => n,
      menuId: t,
      contextKeyService: this.contextKeyService,
      domForShadowRoot: Di && rb ? n.target : void 0
    });
  }
  get currentMenubarVisibility() {
    return this.isAuxiliary ? "hidden" : I7e(this.configurationService);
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
    const e = !(this.currentMenubarVisibility === "hidden" || this.currentMenubarVisibility === "compact" || !Fl && Di),
      t = this.isCommandCenterVisible,
      n = this.hasGlobalToolbarEntries || this.layoutControlEnabled || this.editorActionsEnabled || this.activityActionsEnabled;
    return e || t || n;
  }
  get preventZoom() {
    return !this.hasZoomableElements;
  }
  layout(e, t) {
    this.updateLayout(new Pc(e, t)), super.layoutContents(e, t);
  }
  updateLayout(e) {
    if (this.lastLayoutDimensions = e, x7e(this.configurationService, this.titleBarStyle)) {
      const t = aee(Ii(this.element));
      if (this.element.style.setProperty("--zoom-factor", t.toString()), this.rootContainer.classList.toggle("counter-zoom", this.preventZoom), this.customMenubar.value) {
        const n = new Pc(0, e.height);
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