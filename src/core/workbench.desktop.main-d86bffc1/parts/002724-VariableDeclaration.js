var e0r = class extends afm {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b) {
    super(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v), this.uiOverlayService = b, this.alwaysOnMnemonics = !1, this.focusInsideMenubar = !1, this.pendingFirstTimeUpdate = !1, this.visible = !0, this.webNavigationMenu = this._register(this.menuService.createMenu(Le.MenubarHomeMenu, this.contextKeyService)), this.reinstallDisposables = this._register(new We()), this.updateActionsDisposables = this._register(new We()), this._onVisibilityChange = this._register(new be()), this._onFocusStateChange = this._register(new be()), this.actionRunner = this._register(new fA()), this.workspacesService.getRecentlyOpened().then(y => {
      this.recentlyOpened = y;
    }), this.registerListeners();
  }
  doUpdateMenubar(e) {
    this.focusInsideMenubar || this.setupCustomMenubar(e), e && (this.pendingFirstTimeUpdate = !0);
  }
  getUpdateAction() {
    switch (this.updateService.state.type) {
      case "idle":
        return new dr("update.check", k(3956, null), void 0, !0, () => this.updateService.checkForUpdates(!0));
      case "checking for updates":
        return new dr("update.checking", k(3957, null), void 0, !1);
      case "available for download":
        return new dr("update.downloadNow", k(3958, null), void 0, !0, () => this.updateService.downloadUpdate());
      case "downloading":
        return new dr("update.downloading", k(3959, null), void 0, !1);
      case "downloaded":
        return Di ? null : new dr("update.install", k(3960, null), void 0, !0, () => this.updateService.applyUpdate());
      case "updating":
        return new dr("update.updating", k(3961, null), void 0, !1);
      case "ready":
        return new dr("update.restart", k(3962, null), void 0, !0, () => this.commandService.executeCommand("update.restartToUpdate", "menubar"));
      default:
        return null;
    }
  }
  get currentMenubarVisibility() {
    return I7e(this.configurationService);
  }
  get currentDisableMenuBarAltFocus() {
    return !0;
  }
  insertActionsBefore(e, t) {
    switch (e.id) {
      case qxt.ID:
        t.push(...this.getOpenRecentActions());
        break;
      case "workbench.action.showAboutDialog":
        if (!Di && !Fl) {
          const n = this.getUpdateAction();
          n && (n.label = Net(n.label), t.push(n), t.push(new Jc()));
        }
        break;
      default:
        break;
    }
  }
  get currentEnableMenuBarMnemonics() {
    let e = this.configurationService.getValue("window.enableMenuBarMnemonics");
    return typeof e != "boolean" && (e = !0), e && (!Fl || yV(rn));
  }
  get currentCompactMenuMode() {
    if (this.currentMenubarVisibility !== "compact") return;
    const t = this.configurationService.getValue("workbench.sideBar.location") === "right" ? Fat.Left : Fat.Right,
      i = this.configurationService.getValue("workbench.activityBar.location") === "bottom" ? Otn.Above : Otn.Below;
    return {
      horizontal: t,
      vertical: i
    };
  }
  onDidVisibilityChange(e) {
    this.visible = e, this.onDidChangeRecentlyOpened(), this._onVisibilityChange.fire(e);
  }
  toActionsArray(e) {
    return yse(e.getActions({
      shouldForwardArgs: !0
    }));
  }
  setupCustomMenubar(e) {
    if (!this.container) return;
    e ? (this.menubar && (Ho && this.uiOverlayService.setMenubarMenuActive(!1), this.reinstallDisposables.clear()), this.menubar = this.reinstallDisposables.add(new x2S(this.container, this.getMenuBarOptions(), chs)), this.accessibilityService.alwaysUnderlineAccessKeys().then(n => {
      this.alwaysOnMnemonics = n, this.menubar?.update(this.getMenuBarOptions());
    }), this.reinstallDisposables.add(this.menubar.onFocusStateChange(n => {
      Ho && this.uiOverlayService.setMenubarMenuActive(n), this._onFocusStateChange.fire(n), n || (this.pendingFirstTimeUpdate ? (this.setupCustomMenubar(!0), this.pendingFirstTimeUpdate = !1) : this.updateMenubar(), this.focusInsideMenubar = !1);
    })), this.reinstallDisposables.add(this.menubar.onVisibilityChange(n => this.onDidVisibilityChange(n))), this.reinstallDisposables.add(Yt(this.container, On.FOCUS_IN, () => {
      this.focusInsideMenubar = !0;
    })), this.reinstallDisposables.add(Yt(this.container, On.FOCUS_OUT, () => {
      this.focusInsideMenubar = !1;
    })), this.menubar.isVisible && this.onDidVisibilityChange(!0)) : this.menubar?.update(this.getMenuBarOptions());
    const t = (n, i, r, s) => {
      i.splice(0);
      for (const o of n) if (this.insertActionsBefore(o, i), o instanceof Jc) i.push(o);else if (o instanceof d2 || o instanceof iv) {
        let a = typeof o.item.title == "string" ? o.item.title : o.item.title.mnemonicTitle ?? o.item.title.value;
        if (o instanceof d2) {
          const c = [];
          t(o.actions, c, r, s), c.length > 0 && i.push(new oN(o.id, Net(a), c));
        } else {
          shs(o.item.toggled) && (a = o.item.toggled.mnemonicTitle ?? o.item.toggled.title ?? a);
          const c = s.add(new dr(o.id, Net(a), o.class, o.enabled, () => this.commandService.executeCommand(o.id)));
          c.tooltip = o.tooltip, c.checked = o.checked, i.push(c);
        }
      }
      if (r === "File" && this.currentCompactMenuMode === void 0) {
        const o = this.getWebNavigationActions();
        o.length && i.push(...o);
      }
    };
    for (const n of Object.keys(this.topLevelTitles)) {
      const i = this.menus[n];
      if (e && i) {
        const s = this.reinstallDisposables.add(new We());
        if (this.reinstallDisposables.add(i.onDidChange(() => {
          if (!this.focusInsideMenubar) {
            const o = [];
            s.clear(), t(this.toActionsArray(i), o, n, s), this.menubar?.updateMenu({
              actions: o,
              label: Net(this.topLevelTitles[n])
            });
          }
        })), i === this.menus.File) {
          const o = this.reinstallDisposables.add(new We());
          this.reinstallDisposables.add(this.webNavigationMenu.onDidChange(() => {
            if (!this.focusInsideMenubar) {
              const a = [];
              o.clear(), t(this.toActionsArray(i), a, n, o), this.menubar?.updateMenu({
                actions: a,
                label: Net(this.topLevelTitles[n])
              });
            }
          }));
        }
      }
      const r = [];
      i && (this.updateActionsDisposables.clear(), t(this.toActionsArray(i), r, n, this.updateActionsDisposables)), this.menubar && (e ? this.menubar.push({
        actions: r,
        label: Net(this.topLevelTitles[n])
      }) : this.menubar.updateMenu({
        actions: r,
        label: Net(this.topLevelTitles[n])
      }));
    }
  }
  dispose() {
    Ho && this.uiOverlayService.setMenubarMenuActive(!1), super.dispose();
  }
  getWebNavigationActions() {
    if (!Fl) return [];
    const e = [];
    for (const t of this.webNavigationMenu.getActions()) {
      const [, n] = t;
      for (const i of n) if (i instanceof iv) {
        const r = typeof i.item.title == "string" ? i.item.title : i.item.title.mnemonicTitle ?? i.item.title.value;
        e.push(new dr(i.id, Net(r), i.class, i.enabled, async s => {
          this.commandService.executeCommand(i.id, s);
        }));
      }
      e.push(new Jc());
    }
    return e.length && e.pop(), e;
  }
  getMenuBarOptions() {
    return {
      enableMnemonics: this.currentEnableMenuBarMnemonics,
      disableAltFocus: this.currentDisableMenuBarAltFocus,
      visibility: this.currentMenubarVisibility,
      actionRunner: this.actionRunner,
      getKeybinding: e => this.lookupMenuKeybinding(e.id),
      alwaysOnMnemonics: this.alwaysOnMnemonics,
      compactMode: this.currentCompactMenuMode,
      getCompactMenuActions: () => Fl ? this.getWebNavigationActions() : []
    };
  }
  onDidChangeWindowFocus(e) {
    this.visible && (super.onDidChangeWindowFocus(e), this.container && (e ? this.container.classList.remove("inactive") : (this.container.classList.add("inactive"), this.menubar?.blur())));
  }
  onUpdateStateChange() {
    this.visible && super.onUpdateStateChange();
  }
  onDidChangeRecentlyOpened() {
    this.visible && super.onDidChangeRecentlyOpened();
  }
  onUpdateKeybindings() {
    this.visible && super.onUpdateKeybindings();
  }
  registerListeners() {
    super.registerListeners(), this._register(Yt(rn, On.RESIZE, () => {
      this.menubar && !(tN && l$.pointerEvents) && this.menubar.blur();
    })), Fl && (this._register(iue(e => {
      e === rn.vscodeWindowId && this.updateMenubar();
    })), this._register(this.webNavigationMenu.onDidChange(() => this.updateMenubar())), this._register(A2S().event(() => this.menubar?.toggleFocus())));
  }
  get onVisibilityChange() {
    return this._onVisibilityChange.event;
  }
  get onFocusStateChange() {
    return this._onFocusStateChange.event;
  }
  getMenubarItemsDimensions() {
    return this.menubar ? new Pc(this.menubar.getWidth(), this.menubar.getHeight()) : new Pc(0, 0);
  }
  create(e) {
    return this.container = e, this.container && this.doUpdateMenubar(!0), this.container;
  }
  layout(e) {
    this.menubar?.update(this.getMenuBarOptions());
  }
  toggleFocus() {
    this.menubar?.toggleFocus();
  }
};
e0r = re([C(0, hu), C(1, JD), C(2, Tn), C(3, Yr), C(4, qt), C(5, pc), C(6, GM), C(7, _n), C(8, pi), C(9, sg), C(10, nr), C(11, Cm), C(12, ec), C(13, Wn), C(14, _a), C(15, d9), C(16, m1)], e0r), Sn(), AF(), zo(), jg(), Hr(), Rb(), I(), ut(), tg(), I();
var uGe = "workbench.actions.manage",
  dGe = "workbench.actions.accounts";
nt(), we(), us(), Vn(), mc(), Si(), Ar(), hh(), zo(), ni(), Jt(), jg(), ow(), xI(), zC(), mm(), Sn(), dn(), ka(), ao(), Xn(), Xa(), vpe(), jr(), yu(), Nd(), py(), I(), Si(), ut(), hh();
var JAt = Fi("settings-view-bar-icon", Oe.settingsGear, k(13338, null)),
  R2S = [JAt, Oe.vm, Oe.server, Oe.recordKeys, Oe.deviceMobile, Oe.watch, Oe.vr, Oe.piano, Oe.ruby, Oe.code, Oe.coffee, Oe.snake, Oe.project, Oe.window, Oe.library, Oe.extensions, Oe.terminal, Oe.terminalDebian, Oe.terminalLinux, Oe.terminalUbuntu, Oe.beaker, Oe.package, Oe.cloud, Oe.book, Oe.globe, Oe.database, Oe.notebook, Oe.robot, Oe.game, Oe.chip, Oe.music, Oe.remoteExplorer, Oe.github, Oe.azure, Oe.vscode, Oe.copilot, Oe.gift, Oe.send, Oe.bookmark, Oe.briefcase, Oe.megaphone, Oe.comment, Oe.telescope, Oe.creditCard, Oe.map, Oe.deviceCameraVideo, Oe.unmute, Oe.law, Oe.graphLine, Oe.heart, Oe.home, Oe.inbox, Oe.mortarBoard, Oe.rocket, Oe.magnet, Oe.lock, Oe.milestone, Oe.tag, Oe.pulse, Oe.radioTower, Oe.smiley, Oe.zap, Oe.squirrel, Oe.symbolColor, Oe.mail, Oe.key, Oe.pieChart, Oe.organization, Oe.preview, Oe.wand, Oe.starEmpty, Oe.lightbulb, Oe.symbolRuler, Oe.dashboard, Oe.calendar, Oe.shield, Oe.verified, Oe.debug, Oe.flame, Oe.compass, Oe.paintcan, Oe.archive, Oe.mic, Oe.jersey];
Ir(), Hr(), My(), wi();
var hGe = class extends Ee {
  constructor(e, t, n, i, r, s, o) {
    super(), this.contextMenuActionsProvider = e, this.colors = t, this.activityHoverOptions = n, this.instantiationService = r, this.storageService = s, this.extensionService = o, this.globalActivityAction = this._register(new dr(uGe)), this.accountAction = this._register(new dr(dGe)), this.element = ze("div");
    const a = () => ({
      anchorAlignment: i.getValue("workbench.sideBar.location") === "left" ? i7.RIGHT : i7.LEFT,
      anchorAxisAlignment: Xta.HORIZONTAL
    });
    this.globalActivityActionBar = this._register(new pm(this.element, {
      actionViewItemProvider: (c, l) => {
        if (c.id === uGe) return this.instantiationService.createInstance(n0r, this.contextMenuActionsProvider, {
          ...l,
          colors: this.colors,
          hoverOptions: this.activityHoverOptions
        }, a);
        if (c.id === dGe) return this.instantiationService.createInstance(pGe, this.contextMenuActionsProvider, {
          ...l,
          colors: this.colors,
          hoverOptions: this.activityHoverOptions
        }, a, u => {
          u.unshift(uh({
            id: "hideAccounts",
            label: k(3789, null),
            run: () => r0r(s, !1)
          }), new Jc());
        });
        throw new Error(`No view item for action '${c.id}'`);
      },
      orientation: p1.VERTICAL,
      ariaLabel: k(3790, null),
      preventLoopNavigation: !0
    })), this.accountsVisibilityPreference && this.globalActivityActionBar.push(this.accountAction, {
      index: hGe.ACCOUNTS_ACTION_INDEX
    }), this.globalActivityActionBar.push(this.globalActivityAction), this.registerListeners();
  }
  registerListeners() {
    this.extensionService.whenInstalledExtensionsRegistered().then(() => {
      this._store.isDisposed || this._register(this.storageService.onDidChangeValue(0, pGe.ACCOUNTS_VISIBILITY_PREFERENCE_KEY, this._store)(() => this.toggleAccountsActivity()));
    });
  }
  create(e) {
    e.appendChild(this.element);
  }
  focus() {
    this.globalActivityActionBar.focus(!0);
  }
  size() {
    return this.globalActivityActionBar.viewItems.length;
  }
  getContextMenuActions() {
    return [uh({
      id: "toggleAccountsVisibility",
      label: k(3791, null),
      checked: this.accountsVisibilityPreference,
      run: () => this.accountsVisibilityPreference = !this.accountsVisibilityPreference
    })];
  }
  toggleAccountsActivity() {
    this.globalActivityActionBar.length() === 2 && this.accountsVisibilityPreference || (this.globalActivityActionBar.length() === 2 ? this.globalActivityActionBar.pull(hGe.ACCOUNTS_ACTION_INDEX) : this.globalActivityActionBar.push(this.accountAction, {
      index: hGe.ACCOUNTS_ACTION_INDEX
    }));
  }
  get accountsVisibilityPreference() {
    return i0r(this.storageService);
  }
  set accountsVisibilityPreference(e) {
    r0r(this.storageService, e);
  }
};
hGe.ACCOUNTS_ACTION_INDEX = 0, hGe.ACCOUNTS_ICON = Fi("accounts-view-bar-icon", Oe.account, k(3788, null)), hGe = re([C(3, qt), C(4, wt), C(5, _n), C(6, Ua)], hGe);
var t0r = class extends Oqn {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
    super(t, {
      draggable: !1,
      icon: !0,
      hasPopup: !0,
      ...n
    }, () => !0, s, o, u, h, g), this.menuId = e, this.contextMenuActionsProvider = i, this.contextMenuAlignmentOptions = r, this.menuService = a, this.contextMenuService = c, this.contextKeyService = l, this.activityService = p, this._renderListeners = this._register(new We()), this.updateItemActivity(), this._register(this.activityService.onDidChangeActivity(f => {
      ns(f) && f === this.compositeBarActionItem.id && this.updateItemActivity();
    }));
  }
  updateItemActivity() {
    this.action.activities = this.activityService.getActivity(this.compositeBarActionItem.id);
  }
  render(e) {
    super.render(e), this._renderListeners.clear(), this._renderListeners.add(Yt(this.container, On.MOUSE_DOWN, async t => {
      Xc.stop(t, !0), t?.button !== 2 && this.run();
    })), this._renderListeners.add(Yt(this.container, On.CONTEXT_MENU, async t => {
      t.stopPropagation();
      const n = new We(),
        i = await this.resolveContextMenuActions(n),
        r = new sb(Ii(this.container), t);
      this.contextMenuService.showContextMenu({
        getAnchor: () => r,
        getActions: () => i,
        onHide: () => n.dispose()
      });
    })), this._renderListeners.add(Yt(this.container, On.KEY_UP, t => {
      const n = new Cu(t);
      (n.equals(ve.Enter) || n.equals(ve.Space)) && (Xc.stop(t, !0), this.run());
    })), this._renderListeners.add(Yt(this.container, sv.Tap, t => {
      Xc.stop(t, !0), this.run();
    }));
  }
  async resolveContextMenuActions(e) {
    return this.contextMenuActionsProvider();
  }
  async run() {
    const e = new We(),
      t = e.add(this.menuService.createMenu(this.menuId, this.contextKeyService)),
      n = await this.resolveMainMenuActions(t, e),
      {
        anchorAlignment: i,
        anchorAxisAlignment: r
      } = this.contextMenuAlignmentOptions() ?? {
        anchorAlignment: void 0,
        anchorAxisAlignment: void 0
      };
    this.contextMenuService.showContextMenu({
      getAnchor: () => this.label,
      anchorAlignment: i,
      anchorAxisAlignment: r,
      getActions: () => n,
      onHide: () => e.dispose(),
      menuActionOptions: {
        renderShortTitle: !0
      }
    });
  }
  async resolveMainMenuActions(e, t) {
    return dN(e.getActions({
      renderShortTitle: !0
    })).secondary;
  }
};
t0r = re([C(5, Gr), C(6, _a), C(7, hu), C(8, Jo), C(9, Tn), C(10, qt), C(11, Yr), C(12, MB), C(13, Wn)], t0r);
var pGe = class extends t0r {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E) {
    const x = w.createInstance(Dtn, {
      id: dGe,
      name: k(3792, null),
      classNames: Ft.asClassNameArray(hGe.ACCOUNTS_ICON)
    });
    super(Le.AccountsContext, x, t, e, n, r, o, c, a, l, g, f, y, E), this.fillContextMenuActions = i, this.lifecycleService = s, this.authenticationService = u, this.productService = p, this.secretStorageService = v, this.logService = b, this.commandService = E, this.groupedAccounts = new Map(), this.problematicProviders = new Set(), this.initialized = !1, this.sessionFromEmbedder = new zf(() => y4b(this.secretStorageService, this.productService)), this._register(x), this.registerListeners(), this.initialize();
  }
  registerListeners() {
    this._register(this.authenticationService.onDidRegisterAuthenticationProvider(async e => {
      await this.addAccountsFromProvider(e.id);
    })), this._register(this.authenticationService.onDidUnregisterAuthenticationProvider(e => {
      this.groupedAccounts.delete(e.id), this.problematicProviders.delete(e.id);
    })), this._register(this.authenticationService.onDidChangeSessions(async e => {
      if (e.event.removed) for (const t of e.event.removed) this.removeAccount(e.providerId, t.account);
      for (const t of [...(e.event.changed ?? []), ...(e.event.added ?? [])]) try {
        await this.addOrUpdateAccount(e.providerId, t.account);
      } catch (n) {
        this.logService.error(n);
      }
    }));
  }
  async initialize() {
    if (await this.lifecycleService.when(3), this._store.isDisposed) return;
    const e = this._register(YO(Ii(this.element), async () => {
      await this.doInitialize(), e.dispose();
    }));
  }
  async doInitialize() {
    const e = this.authenticationService.getProviderIds(),
      t = await Promise.allSettled(e.map(n => this.addAccountsFromProvider(n)));
    for (const n of t) n.status === "rejected" && this.logService.error(n.reason);
    this.initialized = !0;
  }
  async resolveMainMenuActions(e, t) {
    await super.resolveMainMenuActions(e, t);
    const n = this.authenticationService.getProviderIds(),
      i = e.getActions();
    let r = [];
    for (const s of n) {
      if (!this.initialized) {
        const c = t.add(new dr("noAccountsAvailable", k(3793, null), void 0, !1));
        r.push(c);
        break;
      }
      const o = this.authenticationService.getProvider(s).label,
        a = this.groupedAccounts.get(s);
      if (!a) {
        if (this.problematicProviders.has(s)) {
          const c = t.add(new dr("providerUnavailable", k(3794, null, o), void 0, !1));
          r.push(c);
          try {
            await this.addAccountsFromProvider(s);
          } catch (l) {
            this.logService.error(l);
          }
        }
        continue;
      }
      for (const c of a) {
        const u = [uh({
          id: `configureSessions${c.label}`,
          label: k(3795, null),
          enabled: !0,
          run: () => this.commandService.executeCommand("_manageTrustedExtensionsForAccount", {
            providerId: s,
            accountLabel: c.label
          })
        })];
        c.canSignOut && u.push(uh({
          id: "signOut",
          label: k(3796, null),
          enabled: !0,
          run: () => this.commandService.executeCommand("_signOutOfAccount", {
            providerId: s,
            accountLabel: c.label
          })
        }));
        const h = new oN("activitybar.submenu", `${c.label} (${o})`, u);
        r.push(h);
      }
    }
    if (n.length && !r.length) {
      const s = t.add(new dr("noAccountsAvailable", k(3797, null), void 0, !1));
      r.push(s);
    }
    return r.length && i.length && r.push(new Jc()), i.forEach((s, o) => {
      const a = s[1];
      r = r.concat(a), o !== i.length - 1 && r.push(new Jc());
    }), r;
  }
  async resolveContextMenuActions(e) {
    const t = await super.resolveContextMenuActions(e);
    return this.fillContextMenuActions(t), t;
  }
  async addOrUpdateAccount(e, t) {
    let n = this.groupedAccounts.get(e);
    n || (n = [], this.groupedAccounts.set(e, n));
    const i = await this.sessionFromEmbedder.value;
    let r = !0;
    i && !i.canSignOut && (await this.authenticationService.getSessions(e)).some(o => o.id === i.id && o.account.id === t.id) && (r = !1);
    const s = n.find(o => o.label === t.label);
    s ? r || (s.canSignOut = r) : n.push({
      ...t,
      canSignOut: r
    });
  }
  removeAccount(e, t) {
    const n = this.groupedAccounts.get(e);
    if (!n) return;
    const i = n.findIndex(r => r.id === t.id);
    i !== -1 && (n.splice(i, 1), n.length === 0 && this.groupedAccounts.delete(e));
  }
  async addAccountsFromProvider(e) {
    try {
      const t = await this.authenticationService.getSessions(e);
      this.problematicProviders.delete(e);
      for (const n of t) try {
        await this.addOrUpdateAccount(e, n.account);
      } catch (i) {
        this.logService.error(i);
      }
    } catch (t) {
      this.logService.error(t), this.problematicProviders.add(e);
    }
  }
};
pGe.ACCOUNTS_VISIBILITY_PREFERENCE_KEY = "workbench.activity.showAccounts", pGe = re([C(4, Gr), C(5, Ed), C(6, _a), C(7, Jo), C(8, hu), C(9, Tn), C(10, Cz), C(11, nr), C(12, Ko), C(13, qt), C(14, Yr), C(15, Mxt), C(16, Gn), C(17, MB), C(18, wt), C(19, Wn)], pGe);
var n0r = class extends t0r {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f) {
    const v = p.createInstance(Dtn, {
      id: uGe,
      name: k(3798, null),
      classNames: Ft.asClassNameArray(i.currentProfile.icon ? Ft.fromId(i.currentProfile.icon) : JAt)
    });
    super(Le.GlobalActivity, v, t, e, n, r, s, o, a, c, l, h, g, f), this.userDataProfileService = i, this.commandService = f, this._register(v), this._register(this.userDataProfileService.onDidChangeCurrentProfile(b => {
      v.compositeBarActionItem = {
        ...v.compositeBarActionItem,
        classNames: Ft.asClassNameArray(i.currentProfile.icon ? Ft.fromId(i.currentProfile.icon) : JAt)
      };
    }));
  }
  render(e) {
    super.render(e), this.profileBadge = Ze(e, ze(".profile-badge")), this.profileBadgeContent = Ze(this.profileBadge, ze(".profile-badge-content")), this.updateProfileBadge();
  }
  updateProfileBadge() {
    !this.profileBadge || !this.profileBadgeContent || (Hd(this.profileBadgeContent), xp(this.profileBadge), !this.userDataProfileService.currentProfile.isDefault && (this.userDataProfileService.currentProfile.icon && this.userDataProfileService.currentProfile.icon !== JAt.id || this.action.activities.length > 0 || (Jg(this.profileBadge), this.profileBadgeContent.classList.add("profile-text-overlay"), this.profileBadgeContent.textContent = this.userDataProfileService.currentProfile.name.substring(0, 2).toUpperCase())));
  }
  updateActivity() {
    super.updateActivity(), this.updateProfileBadge();
  }
  computeTitle() {
    return this.userDataProfileService.currentProfile.isDefault ? super.computeTitle() : k(3799, null, this.userDataProfileService.currentProfile.name);
  }
};
n0r = re([C(3, Z_), C(4, Gr), C(5, _a), C(6, hu), C(7, Jo), C(8, Tn), C(9, qt), C(10, nr), C(11, Yr), C(12, wt), C(13, MB), C(14, Wn)], n0r);
var Opa = class extends pGe {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w) {
    super(() => cfm(f, !0), {
      ...t,
      colors: E => ({
        badgeBackground: E.getColor(aHe),
        badgeForeground: E.getColor(cHe)
      }),
      hoverOptions: e,
      compact: !0
    }, () => {}, E => E, n, i, r, s, o, a, c, l, u, h, p, g, v, b, y, w);
  }
};
Opa = re([C(2, Gr), C(3, Ed), C(4, _a), C(5, Jo), C(6, hu), C(7, Tn), C(8, Cz), C(9, nr), C(10, Ko), C(11, qt), C(12, Yr), C(13, Mxt), C(14, _n), C(15, Gn), C(16, MB), C(17, wt), C(18, Wn)], Opa);
var Fpa = class extends n0r {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f) {
    super(() => cfm(g, !1), {
      ...t,
      colors: v => ({
        badgeBackground: v.getColor(aHe),
        badgeForeground: v.getColor(cHe)
      }),
      hoverOptions: e,
      compact: !0
    }, () => {}, n, i, r, s, o, a, c, l, u, h, p, f);
  }
};
Fpa = re([C(2, Z_), C(3, Gr), C(4, _a), C(5, hu), C(6, Jo), C(7, Tn), C(8, qt), C(9, nr), C(10, Yr), C(11, wt), C(12, MB), C(13, _n), C(14, Wn)], Fpa);
function cfm(e, t) {
  const n = [];
  return t && n.push(uh({
    id: "hideAccounts",
    label: k(3800, null),
    run: () => r0r(e, !1)
  }), new Jc()), [...n, uh({
    id: "toggle.hideAccounts",
    label: k(3801, null),
    checked: i0r(e),
    run: () => r0r(e, !i0r(e))
  }), uh({
    id: "toggle.hideManage",
    label: k(3802, null),
    checked: !0,
    enabled: !1,
    run: () => {
      throw new Error('"Manage" can not be hidden');
    }
  })];
}
function i0r(e) {
  return e.getBoolean(pGe.ACCOUNTS_VISIBILITY_PREFERENCE_KEY, 0, !0);
}
function r0r(e, t) {
  e.store(pGe.ACCOUNTS_VISIBILITY_PREFERENCE_KEY, t, 0, 0);
}
Vn(), ni(), dn(), Uu(), bd(), mc(), jr(), Op(), xo(), jc(), EC();
var zne = class extends eat {
  constructor(e, t, n, i, r) {
    super("workbench.parts.activitybar", {
      hasTitle: !1
    }, i, r, n), this.paneCompositePart = e, this.instantiationService = t, this.minimumWidth = 48, this.maximumWidth = 48, this.minimumHeight = 0, this.maximumHeight = Number.POSITIVE_INFINITY, this.compositeBar = this._register(new on());
  }
  createCompositeBar() {
    return this.instantiationService.createInstance(s0r, {
      partContainerClass: "activitybar",
      pinnedViewContainersKey: zne.pinnedViewContainersKey,
      placeholderViewContainersKey: zne.placeholderViewContainersKey,
      viewContainersWorkspaceStateKey: zne.viewContainersWorkspaceStateKey,
      orientation: p1.VERTICAL,
      icon: !0,
      iconSize: 24,
      activityHoverOptions: {
        position: () => this.layoutService.getSideBarPosition() === 0 ? Al.RIGHT : Al.LEFT
      },
      preventLoopNavigation: !0,
      recomputeSizes: !1,
      fillExtraContextMenuActions: (e, t) => {},
      compositeSize: 52,
      colors: e => ({
        activeForegroundColor: e.getColor(Grt),
        inactiveForegroundColor: e.getColor(srp),
        activeBorderColor: e.getColor(B6o),
        activeBackground: e.getColor(U6o),
        badgeBackground: e.getColor(aHe),
        badgeForeground: e.getColor(cHe),
        dragAndDropBorder: e.getColor(arp),
        activeBackgroundColor: void 0,
        inactiveBackgroundColor: void 0,
        activeBorderBottomColor: void 0
      }),
      overflowActionSize: zne.ACTION_HEIGHT
    }, "workbench.parts.activitybar", this.paneCompositePart, !0);
  }
  createContentArea(e) {
    return this.element = e, this.content = Ze(this.element, ze(".content")), this.layoutService.isVisible("workbench.parts.activitybar") && this.show(), this.content;
  }
  getPinnedPaneCompositeIds() {
    return this.compositeBar.value?.getPinnedPaneCompositeIds() ?? [];
  }
  getVisiblePaneCompositeIds() {
    return this.compositeBar.value?.getVisiblePaneCompositeIds() ?? [];
  }
  getPaneCompositeIds() {
    return this.compositeBar.value?.getPaneCompositeIds() ?? [];
  }
  focus() {
    this.compositeBar.value?.focus();
  }
  updateStyles() {
    super.updateStyles();
    const e = al(this.getContainer()),
      t = this.getColor(O6o) || "";
    e.style.backgroundColor = t;
    const n = this.getColor(F6o) || this.getColor(hc) || "";
    e.classList.toggle("bordered", !!n), e.style.borderColor = n || "";
  }
  show(e) {
    this.content && (this.compositeBar.value || (this.compositeBar.value = this.createCompositeBar(), this.compositeBar.value.create(this.content), this.dimension && this.layout(this.dimension.width, this.dimension.height)), e && this.focus());
  }
  hide() {
    this.compositeBar.value && (this.compositeBar.clear(), this.content && Hd(this.content));
  }
  layout(e, t) {
    if (super.layout(e, t, 0, 0), !this.compositeBar.value) return;
    const n = super.layoutContents(e, t).contentSize;
    this.compositeBar.value.layout(e, n.height);
  }
  toJSON() {
    return {
      type: "workbench.parts.activitybar"
    };
  }
};
zne.ACTION_HEIGHT = 48, zne.pinnedViewContainersKey = "workbench.activity.pinnedViewlets2", zne.placeholderViewContainersKey = "workbench.activity.placeholderViewlets", zne.viewContainersWorkspaceStateKey = "workbench.activity.viewletsWorkspaceState", zne = re([C(1, wt), C(2, Vc), C(3, Gr), C(4, _n)], zne);
var s0r = class extends QCr {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
    super({
      ...e,
      fillExtraContextMenuActions: (f, v) => {
        e.fillExtraContextMenuActions(f, v), this.fillContextMenuActions(f, v);
      }
    }, t, n, r, s, o, a, c, l, u, p, g), this.configurationService = h, this.menuBar = this._register(new on()), this.keyboardNavigationDisposables = this._register(new We()), i && (this.globalCompositeBar = this._register(r.createInstance(hGe, () => this.getContextMenuActions(), f => this.options.colors(f), this.options.activityHoverOptions))), this._register(this.configurationService.onDidChangeConfiguration(f => {
      f.affectsConfiguration("window.menuBarVisibility") && (I7e(this.configurationService) === "compact" ? this.installMenubar() : this.uninstallMenubar());
    }));
  }
  fillContextMenuActions(e, t) {
    const n = I7e(this.configurationService);
    (n === "compact" || n === "hidden" || n === "toggle") && e.unshift(uh({
      id: "toggleMenuVisibility",
      label: k(3249, null),
      checked: n === "compact",
      run: () => this.configurationService.updateValue("window.menuBarVisibility", n === "compact" ? "toggle" : "compact")
    }), new Jc()), n === "compact" && this.menuBarContainer && t?.target && lw(t.target, this.menuBarContainer) && e.unshift(uh({
      id: "hideCompactMenu",
      label: k(3250, null),
      run: () => this.configurationService.updateValue("window.menuBarVisibility", "toggle")
    }), new Jc()), this.globalCompositeBar && (e.push(new Jc()), e.push(...this.globalCompositeBar.getContextMenuActions())), e.push(new Jc()), e.push(...this.getActivityBarContextMenuActions());
  }
  uninstallMenubar() {
    this.menuBar.value && (this.menuBar.value = void 0), this.menuBarContainer && (this.menuBarContainer.remove(), this.menuBarContainer = void 0);
  }
  installMenubar() {
    if (this.menuBar.value) return;
    this.menuBarContainer = ze(".menubar"), al(this.element).prepend(this.menuBarContainer), this.menuBar.value = this.instantiationService.createInstance(e0r), this.menuBar.value.create(this.menuBarContainer);
  }
  registerKeyboardNavigationListeners() {
    this.keyboardNavigationDisposables.clear(), this.menuBarContainer && this.keyboardNavigationDisposables.add(Yt(this.menuBarContainer, On.KEY_DOWN, e => {
      const t = new Cu(e);
      (t.equals(ve.DownArrow) || t.equals(ve.RightArrow)) && this.focus();
    })), this.compositeBarContainer && this.keyboardNavigationDisposables.add(Yt(this.compositeBarContainer, On.KEY_DOWN, e => {
      const t = new Cu(e);
      t.equals(ve.DownArrow) || t.equals(ve.RightArrow) ? this.globalCompositeBar?.focus() : (t.equals(ve.UpArrow) || t.equals(ve.LeftArrow)) && this.menuBar.value?.toggleFocus();
    })), this.globalCompositeBar && this.keyboardNavigationDisposables.add(Yt(this.globalCompositeBar.element, On.KEY_DOWN, e => {
      const t = new Cu(e);
      (t.equals(ve.UpArrow) || t.equals(ve.LeftArrow)) && this.focus(this.getVisiblePaneCompositeIds().length - 1);
    }));
  }
  create(e) {
    return this.element = e, I7e(this.configurationService) === "compact" && this.installMenubar(), this.compositeBarContainer = super.create(this.element), this.globalCompositeBar && this.globalCompositeBar.create(this.element), this.registerKeyboardNavigationListeners(), this.compositeBarContainer;
  }
  layout(e, t) {
    this.menuBarContainer && (this.options.orientation === p1.VERTICAL ? t -= this.menuBarContainer.clientHeight : e -= this.menuBarContainer.clientWidth), this.globalCompositeBar && (this.options.orientation === p1.VERTICAL ? t -= this.globalCompositeBar.size() * zne.ACTION_HEIGHT : e -= this.globalCompositeBar.element.clientWidth), super.layout(e, t);
  }
  getActivityBarContextMenuActions() {
    const e = [uh({
      id: Gxt.ID,
      label: Gxt.getLabel(this.layoutService),
      run: () => this.instantiationService.invokeFunction(t => new Gxt().run(t))
    })];
    return this.part === "workbench.parts.sidebar" && e.push(uh({
      id: fj.ID,
      label: fj.LABEL,
      run: () => this.instantiationService.invokeFunction(t => new fj().run(t))
    })), e;
  }
};
s0r = re([C(4, wt), C(5, _n), C(6, Ua), C(7, ah), C(8, Oc), C(9, Tn), C(10, nr), C(11, qt), C(12, Vc), C(13, Qy)], s0r), Ye(class extends VJt {
  constructor() {
    super({
      id: "workbench.action.previousSideBarView",
      title: De(3252, "Previous Primary Side Bar View"),
      category: Kn.View,
      f1: !0
    }, 0, -1);
  }
}), Ye(class extends VJt {
  constructor() {
    super({
      id: "workbench.action.nextSideBarView",
      title: De(3253, "Next Primary Side Bar View"),
      category: Kn.View,
      f1: !0
    }, 0, 1);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.focusActivityBar",
      title: De(3254, "Focus Activity Bar"),
      category: Kn.View,
      f1: !0,
      precondition: he.equals(`config.${u9e}`, "vertical")
    });
  }
  async run(t) {
    const n = t.get(Vc);
    n.setPartHidden(!1, "workbench.parts.activitybar");
    try {
      n.focusPart("workbench.parts.activitybar");
    } catch {
      t.get(Mc).confirm({
        message: k(3251, null),
        type: "info"
      });
    }
  }
}), yx((e, t) => {
  const n = e.getColor(B6o);
  n && t.addRule(`
			.monaco-workbench .activitybar > .content :not(.monaco-menu) > .monaco-action-bar .action-item.checked .active-item-indicator:before {
				border-left-color: ${n};
			}
		`);
  const i = e.getColor(orp);
  i && t.addRule(`
			.monaco-workbench .activitybar > .content :not(.monaco-menu) > .monaco-action-bar .action-item.checked:focus::before {
				visibility: hidden;
			}

			.monaco-workbench .activitybar > .content :not(.monaco-menu) > .monaco-action-bar .action-item.checked:focus .active-item-indicator:before {
				visibility: visible;
				border-left-color: ${i};
			}
		`);
  const r = e.getColor(U6o);
  r && t.addRule(`
			.monaco-workbench .activitybar > .content :not(.monaco-menu) > .monaco-action-bar .action-item.checked .active-item-indicator {
				z-index: 0;
				background-color: ${r};
			}
		`);
  const s = e.getColor(qb);
  if (s) t.addRule(`
			.monaco-workbench .activitybar > .content :not(.monaco-menu) > .monaco-action-bar .action-item .action-label::before{
				padding: 6px;
			}

			.monaco-workbench .activitybar > .content :not(.monaco-menu) > .monaco-action-bar .action-item.active .action-label::before,
			.monaco-workbench .activitybar > .content :not(.monaco-menu) > .monaco-action-bar .action-item.active:hover .action-label::before,
			.monaco-workbench .activitybar > .content :not(.monaco-menu) > .monaco-action-bar .action-item.checked .action-label::before,
			.monaco-workbench .activitybar > .content :not(.monaco-menu) > .monaco-action-bar .action-item.checked:hover .action-label::before {
				outline: 1px solid ${s};
			}

			.monaco-workbench .activitybar > .content :not(.monaco-menu) > .monaco-action-bar .action-item:hover .action-label::before {
				outline: 1px dashed ${s};
			}

			.monaco-workbench .activitybar > .content :not(.monaco-menu) > .monaco-action-bar .action-item:focus .active-item-indicator:before {
				border-left-color: ${s};
			}
		`);else {
    const o = e.getColor(cN);
    o && t.addRule(`
				.monaco-workbench .activitybar > .content :not(.monaco-menu) > .monaco-action-bar .action-item:focus .active-item-indicator::before {
						border-left-color: ${o};
					}
				`);
  }
}), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Jt(), tg(), Si(), xo(), Ar(), Qt(), mm(), ID(), Yy(), xae(), hh(), _0(), Jw(), I();