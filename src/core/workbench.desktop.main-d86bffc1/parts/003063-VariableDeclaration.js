var AQn = ze,
  gMa = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
      super(), this._terminalService = t, this._terminalConfigurationService = n, this._terminalGroupService = i, this._instantiationService = r, this._contextMenuService = s, this._configurationService = o, this._storageService = c, this._hoverService = u, this._reactiveStorageService = h, this._sashDisposables = this._register(new We()), this._cancelContextMenu = !1, this._tabContainer = AQn(".tabs-container");
      const p = AQn(".tabs-list-container");
      this._tabListElement = AQn(".tabs-list"), p.appendChild(this._tabListElement), this._tabContainer.appendChild(p), this._instanceMenu = this._register(a.createMenu(Le.TerminalInstanceContext, l)), this._tabsListMenu = this._register(a.createMenu(Le.TerminalTabContext, l)), this._tabsListEmptyMenu = this._register(a.createMenu(Le.TerminalTabEmptyAreaContext, l)), this._tabList = this._register(this._instantiationService.createInstance(H8n, this._tabListElement));
      const g = AQn(".terminal-outer-container");
      this._terminalContainer = AQn(".terminal-groups-container"), g.appendChild(this._terminalContainer), this._register(this._terminalService.onHighlightRequest(f => {
        this._terminalContainer.classList.add("should-highlight"), setTimeout(() => {
          this._terminalContainer.classList.remove("should-highlight");
        }, f.delayInMs);
      })), this._terminalService.setContainers(e, this._terminalContainer), this._terminalIsTabsNarrowContextKey = Or.tabsNarrow.bindTo(l), this._terminalTabsFocusContextKey = Or.tabsFocus.bindTo(l), this._terminalTabsMouseContextKey = Or.tabsMouse.bindTo(l), this._tabTreeIndex = this._terminalConfigurationService.config.tabs.location === "left" ? 0 : 1, this._terminalContainerIndex = this._terminalConfigurationService.config.tabs.location === "left" ? 1 : 0, this._register(o.onDidChangeConfiguration(f => {
        f.affectsConfiguration("terminal.integrated.tabs.enabled") || f.affectsConfiguration("terminal.integrated.tabs.hideCondition") ? this._refreshShowTabs() : f.affectsConfiguration("terminal.integrated.tabs.location") && (this._tabTreeIndex = this._terminalConfigurationService.config.tabs.location === "left" ? 0 : 1, this._terminalContainerIndex = this._terminalConfigurationService.config.tabs.location === "left" ? 1 : 0, this._shouldShowTabs() && (this._splitView.swapViews(0, 1), this._removeSashListener(), this._addSashListener(), this._splitView.resizeView(this._tabTreeIndex, this._getLastListWidth())));
      })), this._register(this._terminalGroupService.onDidChangeInstances(() => this._refreshShowTabs())), this._register(this._terminalGroupService.onDidChangeGroups(() => this._refreshShowTabs())), this._attachEventListeners(e, this._terminalContainer), this._register(this._terminalGroupService.onDidChangePanelOrientation(f => {
        this._panelOrientation = f, this._panelOrientation === Ap.VERTICAL ? this._terminalContainer.classList.add("terminal-side-view") : this._terminalContainer.classList.remove("terminal-side-view");
      })), this._splitView = new $V(e, {
        orientation: Ap.HORIZONTAL,
        proportionalLayout: !1
      }), this._setupSplitView(g);
    }
    _shouldShowTabs() {
      const e = this._terminalConfigurationService.config.tabs.enabled,
        t = this._terminalConfigurationService.config.tabs.hideCondition;
      return e ? t === "never" || t === "singleTerminal" && this._terminalGroupService.instances.length > 1 || t === "singleGroup" && this._terminalGroupService.groups.length > 1 : !1;
    }
    _refreshShowTabs() {
      this._shouldShowTabs() ? this._splitView.length === 1 && (this._addTabTree(), this._addSashListener(), this._splitView.resizeView(this._tabTreeIndex, this._getLastListWidth()), this.rerenderTabs()) : this._splitView.length === 2 && !this._terminalTabsMouseContextKey.get() && (this._splitView.removeView(this._tabTreeIndex), this._plusButton?.remove(), this._removeSashListener());
    }
    _getLastListWidth() {
      const e = this._panelOrientation === Ap.VERTICAL ? "tabs-list-width-vertical" : "tabs-list-width-horizontal",
        t = this._storageService.get(e, 0);
      return !t || !parseInt(t) ? this._panelOrientation === Ap.VERTICAL ? 46 : 120 : parseInt(t);
    }
    _handleOnDidSashReset() {
      let e = 80;
      const t = document.createElement("canvas");
      t.width = 1, t.height = 1;
      const n = t.getContext("2d");
      if (n) {
        const r = Ii(this._tabListElement).getComputedStyle(this._tabListElement);
        n.font = `${r.fontStyle} ${r.fontSize} ${r.fontFamily}`;
        const s = this._terminalGroupService.instances.reduce((o, a) => Math.max(o, n.measureText(a.title + (a.description || "")).width + this._getAdditionalWidth(a)), 0);
        e = Math.ceil(Math.max(s, 80));
      }
      Math.ceil(this._splitView.getViewSize(this._tabTreeIndex)) === e && (e = 46), this._splitView.resizeView(this._tabTreeIndex, e), this._updateListWidth(e);
    }
    _getAdditionalWidth(e) {
      const n = e.statusList.statuses.length > 0 ? 30 : 0;
      return 40 + ((this._terminalGroupService.getGroupForInstance(e)?.terminalInstances.length || 0) > 1 ? 30 : 0) + n;
    }
    _handleOnDidSashChange() {
      const e = this._splitView.getViewSize(this._tabTreeIndex);
      !this._width || e <= 0 || this._updateListWidth(e);
    }
    _updateListWidth(e) {
      e < $8n.MidpointViewWidth && e >= 46 ? (e = 46, this._splitView.resizeView(this._tabTreeIndex, e)) : e >= $8n.MidpointViewWidth && e < 80 && (e = 80, this._splitView.resizeView(this._tabTreeIndex, e)), this.rerenderTabs();
      const t = this._panelOrientation === Ap.VERTICAL ? "tabs-list-width-vertical" : "tabs-list-width-horizontal";
      this._storageService.store(t, e, 0, 0);
    }
    _setupSplitView(e) {
      this._register(this._splitView.onDidSashReset(() => this._handleOnDidSashReset())), this._register(this._splitView.onDidSashChange(() => this._handleOnDidSashChange())), this._shouldShowTabs() && this._addTabTree(), this._splitView.addView({
        element: e,
        layout: t => this._terminalGroupService.groups.forEach(n => n.layout(t, this._height || 0)),
        minimumSize: 120,
        maximumSize: Number.POSITIVE_INFINITY,
        onDidChange: () => Ee.None,
        priority: S6e.High
      }, _R.Distribute, this._terminalContainerIndex), this._shouldShowTabs() && this._addSashListener();
    }
    _addTabTree() {
      this._splitView.addView({
        element: this._tabContainer,
        layout: e => this._tabList.layout(this._height || 0, e),
        minimumSize: 46,
        maximumSize: 500,
        onDidChange: () => Ee.None,
        priority: S6e.Low
      }, _R.Distribute, this._tabTreeIndex), this.rerenderTabs();
    }
    rerenderTabs() {
      this._updateHasText(), this._tabList.refresh();
    }
    _addSashListener() {
      let e;
      this._sashDisposables.clear(), this._sashDisposables.add(this._splitView.sashes[0].onDidStart(t => {
        e = pMe(Ii(this._splitView.el), () => {
          this.rerenderTabs();
        }, 100);
      })), this._sashDisposables.add(this._splitView.sashes[0].onDidEnd(t => {
        e.dispose();
      }));
    }
    _removeSashListener() {
      this._sashDisposables.clear();
    }
    _updateHasText() {
      const e = this._tabListElement.clientWidth > $8n.MidpointViewWidth;
      this._tabContainer.classList.toggle("has-text", e), this._terminalIsTabsNarrowContextKey.set(!e);
    }
    layout(e, t) {
      this._height = t, this._width = e, this._splitView.layout(e), this._shouldShowTabs() && this._splitView.resizeView(this._tabTreeIndex, this._getLastListWidth()), this._updateHasText();
    }
    _attachEventListeners(e, t) {
      this._register(Yt(this._tabContainer, "mouseleave", async n => {
        this._terminalTabsMouseContextKey.set(!1), this._refreshShowTabs(), n.stopPropagation();
      })), this._register(Yt(this._tabContainer, "mouseenter", async n => {
        this._terminalTabsMouseContextKey.set(!0), n.stopPropagation();
      })), this._register(Yt(t, "mousedown", async n => {
        const i = this._terminalGroupService.activeInstance;
        if (this._terminalGroupService.instances.length > 0 && i) {
          const r = await i.handleMouseEvent(n, this._instanceMenu);
          typeof r == "object" && r.cancelContextMenu && (this._cancelContextMenu = !0);
        }
      })), this._register(Yt(t, "contextmenu", n => {
        this._terminalConfigurationService.config.rightClickBehavior === "nothing" && !n.shiftKey && (this._cancelContextMenu = !0), t.focus(), this._cancelContextMenu || B8n(Ii(t), n, this._terminalGroupService.activeInstance, this._instanceMenu, this._contextMenuService), n.preventDefault(), n.stopImmediatePropagation(), this._cancelContextMenu = !1;
      })), this._register(Yt(this._tabContainer, "contextmenu", n => {
        if (this._terminalConfigurationService.config.rightClickBehavior === "nothing" && !n.shiftKey && (this._cancelContextMenu = !0), !this._cancelContextMenu) {
          const r = this._tabList.getFocus().length === 0;
          r || (this._terminalGroupService.lastAccessedMenu = "tab-list");
          const s = this._tabList.getSelectedElements(),
            o = this._tabList.getFocusedElements()?.[0];
          o && (s.splice(s.findIndex(a => a.instanceId === o.instanceId), 1), s.unshift(o)), B8n(Ii(this._tabContainer), n, s, r ? this._tabsListEmptyMenu : this._tabsListMenu, this._contextMenuService, r ? this._getTabActions() : void 0);
        }
        n.preventDefault(), n.stopImmediatePropagation(), this._cancelContextMenu = !1;
      })), this._register(Yt(t.ownerDocument, "keydown", n => {
        t.classList.toggle("alt-active", !!n.altKey);
      })), this._register(Yt(t.ownerDocument, "keyup", n => {
        t.classList.toggle("alt-active", !!n.altKey);
      })), this._register(Yt(e, "keyup", n => {
        n.keyCode === 27 && n.stopPropagation();
      })), this._register(Yt(this._tabContainer, On.FOCUS_IN, () => {
        this._terminalTabsFocusContextKey.set(!0);
      })), this._register(Yt(this._tabContainer, On.FOCUS_OUT, () => {
        this._terminalTabsFocusContextKey.set(!1);
      }));
    }
    _getTabActions() {
      return [new Jc(), this._configurationService.inspect("terminal.integrated.tabs.location").userValue === "left" ? new dr("moveRight", k(10365, null), void 0, void 0, async () => {
        this._configurationService.updateValue("terminal.integrated.tabs.location", "right");
      }) : new dr("moveLeft", k(10366, null), void 0, void 0, async () => {
        this._configurationService.updateValue("terminal.integrated.tabs.location", "left");
      }), new dr("hideTabs", k(10367, null), void 0, void 0, async () => {
        this._configurationService.updateValue("terminal.integrated.tabs.enabled", !1);
      })];
    }
    setEditable(e) {
      e || this._tabList.domFocus(), this._tabList.refresh(!1);
    }
    focusTabs() {
      if (!this._shouldShowTabs()) return;
      this._terminalTabsFocusContextKey.set(!0);
      const e = this._tabList.getSelection();
      this._tabList.domFocus(), e && this._tabList.setFocus(e);
    }
    focus() {
      if (this._terminalService.connectionState === 1) {
        this._focus();
        return;
      }
      const e = this._tabListElement.ownerDocument.activeElement;
      if (e) {
        const t = this._register(It.once(this._terminalService.onDidChangeConnectionState)(() => {
          yD(e) && this._focus(), this._store.delete(t);
        }));
      }
    }
    focusHover() {
      if (this._shouldShowTabs()) {
        this._tabList.focusHover();
        return;
      }
      const e = this._terminalGroupService.activeInstance;
      e && this._hoverService.showInstantHover({
        ...sdr(e, this._storageService),
        target: this._terminalContainer,
        trapFocus: !0
      }, !0);
    }
    _focus() {
      this._terminalGroupService.activeInstance?.focusWhenReady();
    }
  };
gMa = re([C(1, Af), C(2, N8), C(3, rP), C(4, wt), C(5, Jo), C(6, qt), C(7, hu), C(8, _n), C(9, Tn), C(10, _a), C(11, Co)], gMa), odr(), AF();
var fMa = class extends KI {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x) {
    super(e, t, s, r, n, i, o, f, u, h), this._contextKeyService = n, this._configurationService = r, this._contextMenuService = s, this._instantiationService = o, this._terminalService = a, this._terminalConfigurationService = c, this._terminalGroupService = l, this._notificationService = p, this._keybindingService = g, this._menuService = v, this._terminalProfileService = b, this._terminalProfileResolverService = y, this._themeService = w, this._accessibilityService = E, this._actionBadgeService = x, this._isInitialized = !1, this._isTerminalBeingCreated = !1, this._newDropdown = this._register(new on()), this._disposableStore = this._register(new We()), this._renderBodyListeners = this._register(new We()), this._actionDisposables = this._register(new fo()), this._register(this._terminalService.onDidRegisterProcessSupport(() => {
      this._onDidChangeViewWelcomeState.fire();
    })), this._register(this._terminalService.onDidChangeInstances(() => {
      this._hasWelcomeScreen() && this._terminalGroupService.instances.length <= 1 && this._onDidChangeViewWelcomeState.fire(), this._parentDomElement && (this._terminalTabbedView || this._createTabsView(), this._terminalGroupService.instances.length === 1 && this.layoutBody(this._parentDomElement.offsetHeight, this._parentDomElement.offsetWidth));
    })), this._dropdownMenu = this._register(this._menuService.createMenu(Le.TerminalNewDropdownContext, this._contextKeyService)), this._singleTabMenu = this._register(this._menuService.createMenu(Le.TerminalTabContext, this._contextKeyService)), this._hasContributionActionsContextKey = Or.hasContributionActions.bindTo(this._contextKeyService), this._register(this._terminalProfileService.onDidChangeAvailableProfiles(D => this._updateTabActionBar(D)));
    const A = () => {
      this._hasContributionActionsContextKey.set(this._terminalGroupService.activeInstance?.hasContributedActions === !0);
    };
    this._register(It.any(this._terminalGroupService.onDidChangeActiveInstance, this._terminalService.onDidChangeInstances, It.map(this._terminalService.onAnyInstanceIconChange, D => D.instance))(() => A())), A(), this._viewShowing = Or.viewShowing.bindTo(this._contextKeyService), this._register(this.onDidChangeBodyVisibility(D => {
      D && this._terminalTabbedView?.rerenderTabs();
    })), this._register(this._configurationService.onDidChangeConfiguration(D => {
      this._parentDomElement && (D.affectsConfiguration("terminal.integrated.shellIntegration.decorationsEnabled") || D.affectsConfiguration("terminal.integrated.shellIntegration.enabled")) && this._updateForShellIntegration(this._parentDomElement);
    }));
    const M = this._register(new on());
    M.value = this._terminalService.onAnyInstanceAddedCapabilityType(D => {
      D === 2 && this._gutterDecorationsEnabled() && (this._parentDomElement?.classList.add("shell-integration"), M.clear());
    });
  }
  get terminalTabbedView() {
    return this._terminalTabbedView;
  }
  _updateForShellIntegration(e) {
    e.classList.toggle("shell-integration", this._gutterDecorationsEnabled());
  }
  _gutterDecorationsEnabled() {
    const e = this._configurationService.getValue("terminal.integrated.shellIntegration.decorationsEnabled");
    return (e === "both" || e === "gutter") && this._configurationService.getValue("terminal.integrated.shellIntegration.enabled");
  }
  _initializeTerminal(e) {
    if (this.isBodyVisible() && this._terminalService.isProcessSupportRegistered && this._terminalService.connectionState === 1) {
      const t = this._isInitialized;
      this._isInitialized = !0;
      let n = "never";
      t || (n = this._configurationService.getValue("terminal.integrated.hideOnStartup"), n === "always" && this._terminalGroupService.hidePanel());
      let i = this._terminalGroupService.groups.length === 0;
      if (e && (i &&= this._terminalService.restoredGroupCount === 0), !i) return;
      if (!t) {
        switch (n) {
          case "never":
            this._isTerminalBeingCreated = !0, this._terminalService.createTerminal({
              location: Mf.Panel
            }).finally(() => this._isTerminalBeingCreated = !1);
            break;
          case "whenEmpty":
            this._terminalService.restoredGroupCount === 0 && this._terminalGroupService.hidePanel();
            break;
        }
        return;
      }
      this._isTerminalBeingCreated || (this._isTerminalBeingCreated = !0, this._terminalService.createTerminal({
        location: Mf.Panel
      }).finally(() => this._isTerminalBeingCreated = !1));
    }
  }
  renderBody(e) {
    super.renderBody(e), this._parentDomElement || this._updateForShellIntegration(e), this._parentDomElement = e, this._parentDomElement.classList.add("integrated-terminal"), pS(this._parentDomElement), this._instantiationService.createInstance(yMa, this._parentDomElement), this.shouldShowWelcome() || this._createTabsView(), this._renderBodyListeners.clear(), this._renderBodyListeners.add(this.configurationService.onDidChangeConfiguration(t => {
      if ((t.affectsConfiguration("terminal.integrated.fontFamily") || t.affectsConfiguration("editor.fontFamily")) && !this._terminalConfigurationService.configFontIsMonospace()) {
        const n = [{
          label: k(10383, null),
          run: () => this.configurationService.updateValue("terminal.integrated.fontFamily", "monospace")
        }];
        this._notificationService.prompt(_i.Warning, k(10384, null), n);
      }
    })), this._renderBodyListeners.add(this.onDidChangeBodyVisibility(async t => {
      if (this._viewShowing.set(t), t) this._hasWelcomeScreen() && this._onDidChangeViewWelcomeState.fire(), this._initializeTerminal(!1), this._terminalGroupService.showPanel(!1);else for (const n of this._terminalGroupService.instances) n.resetFocusContextKey();
      this._terminalGroupService.updateVisibility();
    })), this._renderBodyListeners.add(this._terminalService.onDidChangeConnectionState(() => this._initializeTerminal(!0))), this.layoutBody(this._parentDomElement.offsetHeight, this._parentDomElement.offsetWidth);
  }
  _createTabsView() {
    this._parentDomElement && (this._terminalTabbedView = this._register(this.instantiationService.createInstance(gMa, this._parentDomElement)));
  }
  layoutBody(e, t) {
    super.layoutBody(e, t), this._terminalTabbedView?.layout(t, e);
  }
  createActionViewItem(e, t) {
    switch (e.id) {
      case "workbench.action.terminal.split":
        {
          const n = this,
            i = new We(),
            r = i.add(new class extends dr {
              constructor() {
                super(e.id, e.label, e.class, e.enabled), this.checked = e.checked, this.tooltip = e.tooltip;
              }
              async run() {
                const o = n._terminalGroupService.activeInstance;
                if (o) return (await n._terminalService.createTerminal({
                  location: {
                    parentTerminal: o
                  }
                }))?.focusWhenReady();
              }
            }()),
            s = i.add(new TM(e, r, {
              ...t,
              icon: !0,
              label: !1,
              keybinding: this._getKeybindingLabel(e)
            }));
          return this._actionDisposables.set(e.id, i), s;
        }
      case "workbench.action.terminal.switchTerminal":
        {
          const n = this._instantiationService.createInstance(vMa, e);
          return this._actionDisposables.set(e.id, n), n;
        }
      case "workbench.action.terminal.focus":
        {
          if (e instanceof iv) {
            const n = yse(this._singleTabMenu.getActions({
                shouldForwardArgs: !0
              })),
              i = this._instantiationService.createInstance(bMa, e, n);
            return this._actionDisposables.set(e.id, i), i;
          }
          break;
        }
      case "workbench.action.terminal.new":
        if (e instanceof iv) {
          this._disposableStore.clear();
          const n = Jxr(Mf.Panel, this._terminalProfileService.availableProfiles, this._getDefaultProfileName(), this._terminalProfileService.contributedProfiles, this._terminalService, this._dropdownMenu, this._disposableStore);
          return this._newDropdown.value = new GGe(e, n.dropdownAction, n.dropdownMenuActions, n.className, {
            hoverDelegate: t.hoverDelegate
          }, this._contextMenuService, this._keybindingService, this._notificationService, this._contextKeyService, this._themeService, this._accessibilityService, this._actionBadgeService), this._newDropdown.value?.update(n.dropdownAction, n.dropdownMenuActions), this._newDropdown.value;
        }
      case "workbench.action.terminal.externalAgentActions":
        {
          if (e instanceof iv) {
            const n = this._instantiationService.createInstance(_Ma, e, t);
            return this._actionDisposables.set(e.id, n), n;
          }
          break;
        }
    }
    return super.createActionViewItem(e, t);
  }
  _getDefaultProfileName() {
    let e;
    try {
      e = this._terminalProfileService.getDefaultProfileName();
    } catch {
      e = this._terminalProfileResolverService.defaultProfileName;
    }
    return e;
  }
  _getKeybindingLabel(e) {
    return this._keybindingService.lookupKeybinding(e.id)?.getLabel() ?? void 0;
  }
  _updateTabActionBar(e) {
    this._disposableStore.clear();
    const t = Jxr(Mf.Panel, e, this._getDefaultProfileName(), this._terminalProfileService.contributedProfiles, this._terminalService, this._dropdownMenu, this._disposableStore);
    this._newDropdown.value?.update(t.dropdownAction, t.dropdownMenuActions);
  }
  focus() {
    if (super.focus(), this._terminalService.connectionState === 1) {
      this._terminalGroupService.instances.length === 0 && !this._isTerminalBeingCreated && (this._isTerminalBeingCreated = !0, this._terminalService.createTerminal({
        location: Mf.Panel
      }).finally(() => this._isTerminalBeingCreated = !1)), this._terminalGroupService.showPanel(!0);
      return;
    }
    const e = this.element.ownerDocument.activeElement;
    if (e) {
      const t = this._register(It.once(this._terminalService.onDidChangeConnectionState)(() => {
        e && yD(e) && this._terminalGroupService.showPanel(!0), this._store.delete(t);
      }));
    }
  }
  _hasWelcomeScreen() {
    return !this._terminalService.isProcessSupportRegistered;
  }
  shouldShowWelcome() {
    return this._hasWelcomeScreen() && this._terminalService.instances.length === 0;
  }
};
fMa = re([C(1, Yr), C(2, Tn), C(3, ah), C(4, qt), C(5, Jo), C(6, wt), C(7, Af), C(8, N8), C(9, rP), C(10, Gr), C(11, _a), C(12, pi), C(13, Yr), C(14, zs), C(15, hu), C(16, Cye), C(17, lne), C(18, Gr), C(19, Cm), C(20, Sve)], fMa);
var vMa = class extends MSn {
  constructor(e, t, n, i, r, s) {
    super(null, e, qFm(t, n), n.activeGroupIndex, i, m0e, {
      ariaLabel: k(10385, null),
      optionsAsChildren: !0,
      useCustomDrawn: !Uph(s)
    }), this._terminalService = t, this._terminalGroupService = n, this._register(t.onDidChangeInstances(() => this._updateItems(), this)), this._register(t.onDidChangeActiveGroup(() => this._updateItems(), this)), this._register(t.onDidChangeActiveInstance(() => this._updateItems(), this)), this._register(t.onAnyInstanceTitleChange(() => this._updateItems(), this)), this._register(n.onDidChangeGroups(() => this._updateItems(), this)), this._register(t.onDidChangeConnectionState(() => this._updateItems(), this)), this._register(r.onDidChangeAvailableProfiles(() => this._updateItems(), this)), this._register(t.onAnyInstancePrimaryStatusChange(() => this._updateItems(), this));
  }
  render(e) {
    super.render(e), e.classList.add("switch-terminal"), e.style.borderColor = Ps(EYe);
  }
  _updateItems() {
    const e = qFm(this._terminalService, this._terminalGroupService);
    this.setOptions(e, this._terminalGroupService.activeGroupIndex);
  }
};
vMa = re([C(1, Af), C(2, rP), C(3, Mv), C(4, Cye), C(5, qt)], vMa);
function qFm(e, t) {
  let n;
  return e.connectionState === 1 ? n = t.getGroupLabels().map(i => ({
    text: i
  })) : n = [{
    text: k(10386, null)
  }], n.push({
    text: q4o,
    isDisabled: !0
  }), n.push({
    text: z4o
  }), n;
}
var _Ma = class extends YP {
  constructor(e, t, n, i, r, s, o, a, c) {
    super(null, e, t), this._commandService = n, this._terminalService = i, this._terminalGroupService = r, this._themeService = s, this._contextMenuService = c, this._menu = this._register(o.createMenu(Le.for("TerminalExternalAgentActions"), a)), this._register(It.any(this._terminalGroupService.onDidChangeActiveInstance, this._terminalService.onDidChangeInstances, It.map(this._terminalService.onAnyInstanceIconChange, l => l.instance), this._themeService.onDidColorThemeChange)(() => this._renderButton()));
  }
  render(e) {
    super.render(e), this.element = Ze(e, ze("button.terminal-external-agent-toolbar-dropdown")), this.element.setAttribute("aria-haspopup", "menu"), this.element.title = k(10387, null), this.element.setAttribute("aria-label", this.element.title), this._renderButton();
  }
  onClick(e) {
    Xc.stop(e, !0), this._commandService.executeCommand("workbench.action.terminal.externalAgentActions"), this._contextMenuService.showContextMenu({
      getAnchor: () => this.element,
      getActions: () => yse(this._menu.getActions({
        shouldForwardArgs: !0
      }))
    });
  }
  _renderButton() {
    if (!this.element) return;
    const e = this._terminalGroupService.activeInstance?.icon;
    if (e instanceof Ae) {
      const t = this.element.ownerDocument.createElement("img");
      t.className = "terminal-external-agent-toolbar-icon", t.alt = "", t.setAttribute("aria-hidden", "true"), t.src = $d.uriToBrowserUri(e).toString(!0);
      const n = ze("span.terminal-external-agent-toolbar-chevron.codicon.codicon-chevron-down");
      n.setAttribute("aria-hidden", "true"), Cp(this.element, t, n);
      return;
    }
    Cp(this.element, ...bS("$(chevron-down)"));
  }
};
_Ma = re([C(2, Wn), C(3, Af), C(4, rP), C(5, Gr), C(6, hu), C(7, Tn), C(8, Jo)], _Ma);
var bMa = class extends V3 {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
    super(e, {
      draggable: !0,
      hoverDelegate: h.createInstance(SMa)
    }, n, i, r, s, l, p, g), this._actions = t, this._terminalService = o, this._terminaConfigurationService = a, this._terminalGroupService = c, this._commandService = u, this._instantiationService = h, this._elementDisposables = this._register(new We()), this._elementEventListenersAdded = !1, this._register(It.debounce(It.any(this._terminalService.onAnyInstancePrimaryStatusChange, this._terminalGroupService.onDidChangeActiveInstance, It.map(this._terminalService.onAnyInstanceIconChange, f => f.instance), this._terminalService.onAnyInstanceTitleChange, this._terminalService.onDidChangeInstanceCapability), (f, v) => (f || (f = new Set()), v && f.add(v), f), agt)(f => {
      for (const v of f) this.updateLabel(v);
    })), this._register(s.onDidColorThemeChange(() => this.updateLabel()));
  }
  async onClick(e) {
    this._terminalGroupService.lastAccessedMenu = "inline-tab", e.altKey && this._menuItemAction.alt ? this._commandService.executeCommand(this._menuItemAction.alt.id, {
      location: Mf.Panel
    }) : this._openContextMenu();
  }
  updateLabel(e) {
    if (!(e && e !== this._terminalGroupService.activeInstance) && (!this._elementEventListenersAdded && this.element && this.label && (this._elementEventListenersAdded = !0, this._elementDisposables.add(Yt(this.element, On.CONTEXT_MENU, t => {
      t.button === 2 && (this._openContextMenu(), t.preventDefault());
    })), this._elementDisposables.add(Yt(this.element, On.AUXCLICK, t => {
      if (t.button === 1) {
        const n = this._terminalGroupService.activeInstance;
        n && this._terminalService.safeDisposeTerminal(n), t.preventDefault();
      }
    })), this._elementDisposables.add(Yt(this.element, On.DRAG_START, t => {
      const n = this._terminalGroupService.activeInstance;
      t.dataTransfer && n && t.dataTransfer.setData("Terminals", JSON.stringify([n.resource.toString()]));
    }))), this.label)) {
      const t = this.label,
        n = this._terminalGroupService.activeInstance;
      if (!n) {
        Cp(t, "");
        return;
      }
      t.classList.add("single-terminal-tab");
      let i = "";
      const r = n.statusList.primary;
      if (r) {
        const a = Usp(r.severity);
        this._themeService.getColorTheme();
        const c = this._themeService.getColorTheme().getColor(a);
        c && (i = c.toString());
      }
      t.style.color = i, Cp(t, ...bS(this._instantiationService.invokeFunction(uEk, n, this._terminaConfigurationService.config.tabs.separator, Ft.isThemeIcon(this._commandAction.item.icon) ? this._commandAction.item.icon : void 0))), this._altCommand && (t.classList.remove(this._altCommand), this._altCommand = void 0), this._color && (t.classList.remove(this._color), this._color = void 0), this._class && (t.classList.remove(this._class), t.classList.remove("terminal-uri-icon"), this._class = void 0);
      const s = Uye(n);
      s && (this._color = s, t.classList.add(s));
      const o = ist(n, this._themeService.getColorTheme().type);
      o && (this._class = o?.[0], t.classList.add(...o)), this._commandAction.item.icon && (this._altCommand = "alt-command", t.classList.add(this._altCommand)), this.updateTooltip();
    }
  }
  _openContextMenu() {
    const e = new edr();
    this._contextMenuService.showContextMenu({
      actionRunner: e,
      getAnchor: () => this.element,
      getActions: () => this._actions,
      getActionsContext: () => {
        const t = this._terminalGroupService.activeInstance;
        return t ? [new YXt(t)] : [];
      },
      onHide: () => e.dispose()
    });
  }
};
bMa = re([C(2, Yr), C(3, pi), C(4, Tn), C(5, Gr), C(6, Af), C(7, N8), C(8, rP), C(9, Jo), C(10, Wn), C(11, wt), C(12, Cm), C(13, Sve)], bMa);
function uEk(e, t, n, i) {
  if (!t || !t.title) return "";
  const r = dEk(t) && Ft.isThemeIcon(t.icon) ? t.icon.id : e.get(lne).getDefaultIcon().id,
    s = `$(${i?.id || r}) ${hEk(t, n)}`,
    o = t.statusList.primary;
  return o?.icon ? `${s} $(${o.icon.id})` : s;
}
function dEk(e) {
  return !e.hasContributedActions && !e.hasContributedAttention;
}
function hEk(e, t) {
  return e ? e.description ? `${e.title} ${t} ${e.description}` : e.title : "";
}
var yMa = class extends GW {
  constructor(e, t, n, i) {
    super(t), this._themeService = t, this._terminalService = n, this._terminalGroupService = i, this._registerListeners(), this._styleElement = pS(e), this._register(en(() => this._styleElement.remove())), this.updateStyles();
  }
  _registerListeners() {
    this._register(this._terminalService.onAnyInstanceIconChange(() => this.updateStyles())), this._register(this._terminalService.onDidChangeInstances(() => this.updateStyles())), this._register(this._terminalGroupService.onDidChangeGroups(() => this.updateStyles()));
  }
  updateStyles() {
    super.updateStyles();
    const e = this._themeService.getColorTheme();
    let t = "";
    for (const n of this._terminalService.instances) {
      const i = n.icon;
      if (!i) continue;
      let r;
      i instanceof Ae ? r = i : i instanceof Object && "light" in i && "dark" in i && (r = e.type === ef.LIGHT ? i.light : i.dark);
      const s = ist(n, e.type);
      r instanceof Ae && s && s.length > 1 && (t += `.monaco-workbench .${s[0]} .monaco-highlighted-label .codicon, .monaco-action-bar .${s[0]}.terminal-uri-icon.single-terminal-tab.action-label:not(.alt-command) .codicon:first-child{background-image: ${PE(r)};}`);
    }
    for (const n of this._terminalService.instances) {
      const i = Uye(n);
      if (!i || !n.color) continue;
      const r = e.getColor(n.color);
      r && (t += `.monaco-workbench .${i} .codicon:first-child:not(.codicon-split-horizontal):not(.codicon-trashcan):not(.file-icon):not(.codicon-rerun-task){ color: ${r} !important; }`);
    }
    this._styleElement.textContent = t;
  }
};
yMa = re([C(1, Gr), C(2, Af), C(3, rP)], yMa);
var SMa = class {
  constructor(e, t, n, i) {
    this._configurationService = e, this._hoverService = t, this._storageService = n, this._terminalGroupService = i, this._lastHoverHideTime = 0, this.placement = "element";
  }
  get delay() {
    return Date.now() - this._lastHoverHideTime < 200 ? 0 : this._configurationService.getValue("workbench.hover.delay");
  }
  showHover(e, t) {
    const n = this._terminalGroupService.activeInstance;
    if (!n) return;
    const i = sdr(n, this._storageService);
    return this._hoverService.showInstantHover({
      ...e,
      content: i.content,
      actions: i.actions
    }, t);
  }
  onDidHideHover() {
    this._lastHoverHideTime = Date.now();
  }
};
SMa = re([C(0, qt), C(1, _a), C(2, _n), C(3, rP)], SMa);
var pEk = yn.as(Am.ViewContainersRegistry).registerViewContainer({
  id: O1,
  title: De(10207, "Terminal"),
  icon: $4o,
  ctorDescriptor: new uc(s7, [O1, {
    mergeViewWithContainerWhenSingleView: !0
  }]),
  storageId: O1,
  hideIfEmpty: !0,
  order: 3
}, 1, {
  doNotRegisterOpenCommand: !0,
  isDefault: !0
});
yn.as(Am.ViewsRegistry).registerViews([{
  id: O1,
  name: De(10208, "Terminal"),
  containerIcon: $4o,
  canToggleVisibility: !0,
  canMoveView: !0,
  ctorDescriptor: new uc(fMa),
  openCommandActionDescriptor: {
    id: "workbench.action.terminal.toggleTerminal",
    mnemonicTitle: k(10206, null),
    keybindings: {
      primary: Me.CtrlCmd | ve.Backquote,
      mac: {
        primary: Me.WinCtrl | ve.Backquote
      }
    },
    order: 3
  }
}], pEk), I(), I(), I(), Ct(), dw(), Vn(), mc(), Sop(), j8n(), we();
var RQn = class extends Ee {
  constructor(e, t) {
    super(), this._extensionService = e, this._storageService = t, this.collections = new Map(), this._onDidChangeCollections = this._register(new be()), this._storageService.remove("terminal.integrated.environmentVariableCollections", 1);
    const n = this._storageService.get("terminal.integrated.environmentVariableCollectionsV2", 1);
    n && (JSON.parse(n).forEach(r => this.collections.set(r.extensionIdentifier, {
      persistent: !0,
      map: Y4o(r.collection),
      descriptionMap: X4o(r.description)
    })), this._invalidateExtensionCollections()), this.mergedCollection = this._resolveMergedCollection(), this._register(this._extensionService.onDidChangeExtensions(() => this._invalidateExtensionCollections()));
  }
  get onDidChangeCollections() {
    return this._onDidChangeCollections.event;
  }
  set(e, t) {
    this.collections.set(e, t), this._updateCollections();
  }
  delete(e) {
    this.collections.delete(e), this._updateCollections();
  }
  _updateCollections() {
    this._persistCollectionsEventually(), this.mergedCollection = this._resolveMergedCollection(), this._notifyCollectionUpdatesEventually();
  }
  _persistCollectionsEventually() {
    this._persistCollections();
  }
  _persistCollections() {
    const e = [];
    this.collections.forEach((n, i) => {
      n.persistent && e.push({
        extensionIdentifier: i,
        collection: pdr(this.collections.get(i).map),
        description: K4o(n.descriptionMap)
      });
    });
    const t = JSON.stringify(e);
    this._storageService.store("terminal.integrated.environmentVariableCollectionsV2", t, 1, 1);
  }
  _notifyCollectionUpdatesEventually() {
    this._notifyCollectionUpdates();
  }
  _notifyCollectionUpdates() {
    this._onDidChangeCollections.fire(this.mergedCollection);
  }
  _resolveMergedCollection() {
    return new eUo(this.collections);
  }
  async _invalidateExtensionCollections() {
    await this._extensionService.whenInstalledExtensionsRegistered();
    const e = this._extensionService.extensions;
    let t = !1;
    this.collections.forEach((n, i) => {
      e.some(s => s.identifier.value === i) || (this.collections.delete(i), t = !0);
    }), t && this._updateCollections();
  }
};
re([Bft(1e3)], RQn.prototype, "_persistCollectionsEventually", null), re([FU(1e3)], RQn.prototype, "_notifyCollectionUpdatesEventually", null), RQn = re([C(0, Ua), C(1, _n)], RQn), Mn(), z8n(), un(eZt, RQn, 1), I(), Mn(), un(VFm, oEk, 1), I(), Ct(), Hr(), we(), qn(), ya(), ut(), Hp(), QT(), ni(), Sn(), dn(), nt(), K8n(), npe(), rg(), wB(), E4(), jI(), I(), we(), Sn(), Tw();