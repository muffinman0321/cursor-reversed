var tio = class extends wey {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _) {
    super(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g), this.uiOverlayService = _, this.alwaysOnMnemonics = !1, this.focusInsideMenubar = !1, this.pendingFirstTimeUpdate = !1, this.visible = !0, this.webNavigationMenu = this._register(this.menuService.createMenu(Nt.MenubarHomeMenu, this.contextKeyService)), this.reinstallDisposables = this._register(new Pt()), this.updateActionsDisposables = this._register(new Pt()), this._onVisibilityChange = this._register(new Ze()), this._onFocusStateChange = this._register(new Ze()), this.actionRunner = this._register(new EY()), this.workspacesService.getRecentlyOpened().then(b => {
      this.recentlyOpened = b;
    }), this.registerListeners();
  }
  doUpdateMenubar(t) {
    this.focusInsideMenubar || this.setupCustomMenubar(t), t && (this.pendingFirstTimeUpdate = !0);
  }
  getUpdateAction() {
    switch (this.updateService.state.type) {
      case "idle":
        return new rl("update.check", D(3956, null), void 0, !0, () => this.updateService.checkForUpdates(!0));
      case "checking for updates":
        return new rl("update.checking", D(3957, null), void 0, !1);
      case "available for download":
        return new rl("update.downloadNow", D(3958, null), void 0, !0, () => this.updateService.downloadUpdate());
      case "downloading":
        return new rl("update.downloading", D(3959, null), void 0, !1);
      case "downloaded":
        return vr ? null : new rl("update.install", D(3960, null), void 0, !0, () => this.updateService.applyUpdate());
      case "updating":
        return new rl("update.updating", D(3961, null), void 0, !1);
      case "ready":
        return new rl("update.restart", D(3962, null), void 0, !0, () => this.commandService.executeCommand("update.restartToUpdate", "menubar"));
      default:
        return null;
    }
  }
  get currentMenubarVisibility() {
    return Sat(this.configurationService);
  }
  get currentDisableMenuBarAltFocus() {
    return !0;
  }
  insertActionsBefore(t, e) {
    switch (t.id) {
      case FKs.ID:
        e.push(...this.getOpenRecentActions());
        break;
      case "workbench.action.showAboutDialog":
        if (!vr && !ih) {
          const n = this.getUpdateAction();
          n && (n.label = _ot(n.label), e.push(n), e.push(new Qh()));
        }
        break;
      default:
        break;
    }
  }
  get currentEnableMenuBarMnemonics() {
    let t = this.configurationService.getValue("window.enableMenuBarMnemonics");
    return typeof t != "boolean" && (t = !0), t && (!ih || TY(Ut));
  }
  get currentCompactMenuMode() {
    if (this.currentMenubarVisibility !== "compact") return;
    const e = this.configurationService.getValue("workbench.sideBar.location") === "right" ? fLt.Left : fLt.Right,
      i = this.configurationService.getValue("workbench.activityBar.location") === "bottom" ? vWn.Above : vWn.Below;
    return {
      horizontal: e,
      vertical: i
    };
  }
  onDidVisibilityChange(t) {
    this.visible = t, this.onDidChangeRecentlyOpened(), this._onVisibilityChange.fire(t);
  }
  toActionsArray(t) {
    return Pbn(t.getActions({
      shouldForwardArgs: !0
    }));
  }
  setupCustomMenubar(t) {
    if (!this.container) return;
    t ? (this.menubar && (La && this.uiOverlayService.setMenubarMenuActive(!1), this.reinstallDisposables.clear()), this.menubar = this.reinstallDisposables.add(new W3x(this.container, this.getMenuBarOptions(), Nea)), this.accessibilityService.alwaysUnderlineAccessKeys().then(n => {
      this.alwaysOnMnemonics = n, this.menubar?.update(this.getMenuBarOptions());
    }), this.reinstallDisposables.add(this.menubar.onFocusStateChange(n => {
      La && this.uiOverlayService.setMenubarMenuActive(n), this._onFocusStateChange.fire(n), n || (this.pendingFirstTimeUpdate ? (this.setupCustomMenubar(!0), this.pendingFirstTimeUpdate = !1) : this.updateMenubar(), this.focusInsideMenubar = !1);
    })), this.reinstallDisposables.add(this.menubar.onVisibilityChange(n => this.onDidVisibilityChange(n))), this.reinstallDisposables.add(si(this.container, Mr.FOCUS_IN, () => {
      this.focusInsideMenubar = !0;
    })), this.reinstallDisposables.add(si(this.container, Mr.FOCUS_OUT, () => {
      this.focusInsideMenubar = !1;
    })), this.menubar.isVisible && this.onDidVisibilityChange(!0)) : this.menubar?.update(this.getMenuBarOptions());
    const e = (n, i, r, s) => {
      i.splice(0);
      for (const o of n) if (this.insertActionsBefore(o, i), o instanceof Qh) i.push(o);else if (o instanceof mZ || o instanceof cF) {
        let a = typeof o.item.title == "string" ? o.item.title : o.item.title.mnemonicTitle ?? o.item.title.value;
        if (o instanceof mZ) {
          const l = [];
          e(o.actions, l, r, s), l.length > 0 && i.push(new yz(o.id, _ot(a), l));
        } else {
          Rea(o.item.toggled) && (a = o.item.toggled.mnemonicTitle ?? o.item.toggled.title ?? a);
          const l = s.add(new rl(o.id, _ot(a), o.class, o.enabled, () => this.commandService.executeCommand(o.id)));
          l.tooltip = o.tooltip, l.checked = o.checked, i.push(l);
        }
      }
      if (r === "File" && this.currentCompactMenuMode === void 0) {
        const o = this.getWebNavigationActions();
        o.length && i.push(...o);
      }
    };
    for (const n of Object.keys(this.topLevelTitles)) {
      const i = this.menus[n];
      if (t && i) {
        const s = this.reinstallDisposables.add(new Pt());
        if (this.reinstallDisposables.add(i.onDidChange(() => {
          if (!this.focusInsideMenubar) {
            const o = [];
            s.clear(), e(this.toActionsArray(i), o, n, s), this.menubar?.updateMenu({
              actions: o,
              label: _ot(this.topLevelTitles[n])
            });
          }
        })), i === this.menus.File) {
          const o = this.reinstallDisposables.add(new Pt());
          this.reinstallDisposables.add(this.webNavigationMenu.onDidChange(() => {
            if (!this.focusInsideMenubar) {
              const a = [];
              o.clear(), e(this.toActionsArray(i), a, n, o), this.menubar?.updateMenu({
                actions: a,
                label: _ot(this.topLevelTitles[n])
              });
            }
          }));
        }
      }
      const r = [];
      i && (this.updateActionsDisposables.clear(), e(this.toActionsArray(i), r, n, this.updateActionsDisposables)), this.menubar && (t ? this.menubar.push({
        actions: r,
        label: _ot(this.topLevelTitles[n])
      }) : this.menubar.updateMenu({
        actions: r,
        label: _ot(this.topLevelTitles[n])
      }));
    }
  }
  dispose() {
    La && this.uiOverlayService.setMenubarMenuActive(!1), super.dispose();
  }
  getWebNavigationActions() {
    if (!ih) return [];
    const t = [];
    for (const e of this.webNavigationMenu.getActions()) {
      const [, n] = e;
      for (const i of n) if (i instanceof cF) {
        const r = typeof i.item.title == "string" ? i.item.title : i.item.title.mnemonicTitle ?? i.item.title.value;
        t.push(new rl(i.id, _ot(r), i.class, i.enabled, async s => {
          this.commandService.executeCommand(i.id, s);
        }));
      }
      t.push(new Qh());
    }
    return t.length && t.pop(), t;
  }
  getMenuBarOptions() {
    return {
      enableMnemonics: this.currentEnableMenuBarMnemonics,
      disableAltFocus: this.currentDisableMenuBarAltFocus,
      visibility: this.currentMenubarVisibility,
      actionRunner: this.actionRunner,
      getKeybinding: t => this.lookupMenuKeybinding(t.id),
      alwaysOnMnemonics: this.alwaysOnMnemonics,
      compactMode: this.currentCompactMenuMode,
      getCompactMenuActions: () => ih ? this.getWebNavigationActions() : []
    };
  }
  onDidChangeWindowFocus(t) {
    this.visible && (super.onDidChangeWindowFocus(t), this.container && (t ? this.container.classList.remove("inactive") : (this.container.classList.add("inactive"), this.menubar?.blur())));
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
    super.registerListeners(), this._register(si(Ut, Mr.RESIZE, () => {
      this.menubar && !(pY && jte.pointerEvents) && this.menubar.blur();
    })), ih && (this._register(Zde(t => {
      t === Ut.vscodeWindowId && this.updateMenubar();
    })), this._register(this.webNavigationMenu.onDidChange(() => this.updateMenubar())), this._register(G3x().event(() => this.menubar?.toggleFocus())));
  }
  get onVisibilityChange() {
    return this._onVisibilityChange.event;
  }
  get onFocusStateChange() {
    return this._onFocusStateChange.event;
  }
  getMenubarItemsDimensions() {
    return this.menubar ? new ed(this.menubar.getWidth(), this.menubar.getHeight()) : new ed(0, 0);
  }
  create(t) {
    return this.container = t, this.container && this.doUpdateMenubar(!0), this.container;
  }
  layout(t) {
    this.menubar?.update(this.getMenuBarOptions());
  }
  toggleFocus() {
    this.menubar?.toggleFocus();
  }
};
tio = Ae([F(0, Db), F(1, sN), F(2, Dr), F(3, Nl), F(4, fi), F(5, Kp), F(6, pL), F(7, yi), F(8, $r), F(9, xy), F(10, cs), F(11, Q1), F(12, Ec), F(13, sr), F(14, iv), F(15, EG), F(16, Y_)], tio), ur(), zB(), gu(), iT(), Oa(), x0(), E(), Lt(), FT(), E();
var gLt = "workbench.actions.manage",
  vLt = "workbench.actions.accounts";
kt(), Ve(), jl(), er(), id(), vs(), na(), v_(), gu(), ss(), qn(), iT(), l2(), lO(), cP(), RC(), ur(), Vi(), wg(), nu(), Xi(), au(), SMe(), ao(), f1(), jp(), Rw(), E(), vs(), Lt(), v_();
var nio = Xa("settings-view-bar-icon", yt.settingsGear, D(13338, null)),
  $u2 = [nio, yt.vm, yt.server, yt.recordKeys, yt.deviceMobile, yt.watch, yt.vr, yt.piano, yt.ruby, yt.code, yt.coffee, yt.snake, yt.project, yt.window, yt.library, yt.extensions, yt.terminal, yt.terminalDebian, yt.terminalLinux, yt.terminalUbuntu, yt.beaker, yt.package, yt.cloud, yt.book, yt.globe, yt.database, yt.notebook, yt.robot, yt.game, yt.chip, yt.music, yt.remoteExplorer, yt.github, yt.azure, yt.vscode, yt.copilot, yt.gift, yt.send, yt.bookmark, yt.briefcase, yt.megaphone, yt.comment, yt.telescope, yt.creditCard, yt.map, yt.deviceCameraVideo, yt.unmute, yt.law, yt.graphLine, yt.heart, yt.home, yt.inbox, yt.mortarBoard, yt.rocket, yt.magnet, yt.lock, yt.milestone, yt.tag, yt.pulse, yt.radioTower, yt.smiley, yt.zap, yt.squirrel, yt.symbolColor, yt.mail, yt.key, yt.pieChart, yt.organization, yt.preview, yt.wand, yt.starEmpty, yt.lightbulb, yt.symbolRuler, yt.dashboard, yt.calendar, yt.shield, yt.verified, yt.debug, yt.flame, yt.compass, yt.paintcan, yt.archive, yt.mic, yt.jersey];
Eo(), Oa(), L2(), ds();
var tft = class extends at {
  constructor(t, e, n, i, r, s, o) {
    super(), this.contextMenuActionsProvider = t, this.colors = e, this.activityHoverOptions = n, this.instantiationService = r, this.storageService = s, this.extensionService = o, this.globalActivityAction = this._register(new rl(gLt)), this.accountAction = this._register(new rl(vLt)), this.element = wi("div");
    const a = () => ({
      anchorAlignment: i.getValue("workbench.sideBar.location") === "left" ? V3e.RIGHT : V3e.LEFT,
      anchorAxisAlignment: p$c.HORIZONTAL
    });
    this.globalActivityActionBar = this._register(new cR(this.element, {
      actionViewItemProvider: (l, c) => {
        if (l.id === gLt) return this.instantiationService.createInstance(rio, this.contextMenuActionsProvider, {
          ...c,
          colors: this.colors,
          hoverOptions: this.activityHoverOptions
        }, a);
        if (l.id === vLt) return this.instantiationService.createInstance(nft, this.contextMenuActionsProvider, {
          ...c,
          colors: this.colors,
          hoverOptions: this.activityHoverOptions
        }, a, u => {
          u.unshift(Cf({
            id: "hideAccounts",
            label: D(3789, null),
            run: () => oio(s, !1)
          }), new Qh());
        });
        throw new Error(`No view item for action '${l.id}'`);
      },
      orientation: hM.VERTICAL,
      ariaLabel: D(3790, null),
      preventLoopNavigation: !0
    })), this.accountsVisibilityPreference && this.globalActivityActionBar.push(this.accountAction, {
      index: tft.ACCOUNTS_ACTION_INDEX
    }), this.globalActivityActionBar.push(this.globalActivityAction), this.registerListeners();
  }
  registerListeners() {
    this.extensionService.whenInstalledExtensionsRegistered().then(() => {
      this._store.isDisposed || this._register(this.storageService.onDidChangeValue(0, nft.ACCOUNTS_VISIBILITY_PREFERENCE_KEY, this._store)(() => this.toggleAccountsActivity()));
    });
  }
  create(t) {
    t.appendChild(this.element);
  }
  focus() {
    this.globalActivityActionBar.focus(!0);
  }
  size() {
    return this.globalActivityActionBar.viewItems.length;
  }
  getContextMenuActions() {
    return [Cf({
      id: "toggleAccountsVisibility",
      label: D(3791, null),
      checked: this.accountsVisibilityPreference,
      run: () => this.accountsVisibilityPreference = !this.accountsVisibilityPreference
    })];
  }
  toggleAccountsActivity() {
    this.globalActivityActionBar.length() === 2 && this.accountsVisibilityPreference || (this.globalActivityActionBar.length() === 2 ? this.globalActivityActionBar.pull(tft.ACCOUNTS_ACTION_INDEX) : this.globalActivityActionBar.push(this.accountAction, {
      index: tft.ACCOUNTS_ACTION_INDEX
    }));
  }
  get accountsVisibilityPreference() {
    return sio(this.storageService);
  }
  set accountsVisibilityPreference(t) {
    oio(this.storageService, t);
  }
};
tft.ACCOUNTS_ACTION_INDEX = 0, tft.ACCOUNTS_ICON = Xa("accounts-view-bar-icon", yt.account, D(3788, null)), tft = Ae([F(3, fi), F(4, _n), F(5, yi), F(6, nd)], tft);
var iio = class extends yKi {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p) {
    super(e, {
      draggable: !1,
      icon: !0,
      hasPopup: !0,
      ...n
    }, () => !0, s, o, u, d, p), this.menuId = t, this.contextMenuActionsProvider = i, this.contextMenuAlignmentOptions = r, this.menuService = a, this.contextMenuService = l, this.contextKeyService = c, this.activityService = h, this._renderListeners = this._register(new Pt()), this.updateItemActivity(), this._register(this.activityService.onDidChangeActivity(f => {
      Zo(f) && f === this.compositeBarActionItem.id && this.updateItemActivity();
    }));
  }
  updateItemActivity() {
    this.action.activities = this.activityService.getActivity(this.compositeBarActionItem.id);
  }
  render(t) {
    super.render(t), this._renderListeners.clear(), this._renderListeners.add(si(this.container, Mr.MOUSE_DOWN, async e => {
      Md.stop(e, !0), e?.button !== 2 && this.run();
    })), this._renderListeners.add(si(this.container, Mr.CONTEXT_MENU, async e => {
      e.stopPropagation();
      const n = new Pt(),
        i = await this.resolveContextMenuActions(n),
        r = new rT(Qr(this.container), e);
      this.contextMenuService.showContextMenu({
        getAnchor: () => r,
        getActions: () => i,
        onHide: () => n.dispose()
      });
    })), this._renderListeners.add(si(this.container, Mr.KEY_UP, e => {
      const n = new tv(e);
      (n.equals(Xe.Enter) || n.equals(Xe.Space)) && (Md.stop(e, !0), this.run());
    })), this._renderListeners.add(si(this.container, m1.Tap, e => {
      Md.stop(e, !0), this.run();
    }));
  }
  async resolveContextMenuActions(t) {
    return this.contextMenuActionsProvider();
  }
  async run() {
    const t = new Pt(),
      e = t.add(this.menuService.createMenu(this.menuId, this.contextKeyService)),
      n = await this.resolveMainMenuActions(e, t),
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
      onHide: () => t.dispose(),
      menuActionOptions: {
        renderShortTitle: !0
      }
    });
  }
  async resolveMainMenuActions(t, e) {
    return znt(t.getActions({
      renderShortTitle: !0
    })).secondary;
  }
};
iio = Ae([F(5, Ul), F(6, iv), F(7, Db), F(8, Og), F(9, Dr), F(10, fi), F(11, Nl), F(12, Ere), F(13, sr)], iio);
var nft = class extends iio {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S) {
    const k = y.createInstance(mjn, {
      id: vLt,
      name: D(3792, null),
      classNames: ni.asClassNameArray(tft.ACCOUNTS_ICON)
    });
    super(Nt.AccountsContext, k, e, t, n, r, o, l, a, c, p, f, b, S), this.fillContextMenuActions = i, this.lifecycleService = s, this.authenticationService = u, this.productService = h, this.secretStorageService = g, this.logService = _, this.commandService = S, this.groupedAccounts = new Map(), this.problematicProviders = new Set(), this.initialized = !1, this.sessionFromEmbedder = new A1(() => cCE(this.secretStorageService, this.productService)), this._register(k), this.registerListeners(), this.initialize();
  }
  registerListeners() {
    this._register(this.authenticationService.onDidRegisterAuthenticationProvider(async t => {
      await this.addAccountsFromProvider(t.id);
    })), this._register(this.authenticationService.onDidUnregisterAuthenticationProvider(t => {
      this.groupedAccounts.delete(t.id), this.problematicProviders.delete(t.id);
    })), this._register(this.authenticationService.onDidChangeSessions(async t => {
      if (t.event.removed) for (const e of t.event.removed) this.removeAccount(t.providerId, e.account);
      for (const e of [...(t.event.changed ?? []), ...(t.event.added ?? [])]) try {
        await this.addOrUpdateAccount(t.providerId, e.account);
      } catch (n) {
        this.logService.error(n);
      }
    }));
  }
  async initialize() {
    if (await this.lifecycleService.when(3), this._store.isDisposed) return;
    const t = this._register(_4(Qr(this.element), async () => {
      await this.doInitialize(), t.dispose();
    }));
  }
  async doInitialize() {
    const t = this.authenticationService.getProviderIds(),
      e = await Promise.allSettled(t.map(n => this.addAccountsFromProvider(n)));
    for (const n of e) n.status === "rejected" && this.logService.error(n.reason);
    this.initialized = !0;
  }
  async resolveMainMenuActions(t, e) {
    await super.resolveMainMenuActions(t, e);
    const n = this.authenticationService.getProviderIds(),
      i = t.getActions();
    let r = [];
    for (const s of n) {
      if (!this.initialized) {
        const l = e.add(new rl("noAccountsAvailable", D(3793, null), void 0, !1));
        r.push(l);
        break;
      }
      const o = this.authenticationService.getProvider(s).label,
        a = this.groupedAccounts.get(s);
      if (!a) {
        if (this.problematicProviders.has(s)) {
          const l = e.add(new rl("providerUnavailable", D(3794, null, o), void 0, !1));
          r.push(l);
          try {
            await this.addAccountsFromProvider(s);
          } catch (c) {
            this.logService.error(c);
          }
        }
        continue;
      }
      for (const l of a) {
        const u = [Cf({
          id: `configureSessions${l.label}`,
          label: D(3795, null),
          enabled: !0,
          run: () => this.commandService.executeCommand("_manageTrustedExtensionsForAccount", {
            providerId: s,
            accountLabel: l.label
          })
        })];
        l.canSignOut && u.push(Cf({
          id: "signOut",
          label: D(3796, null),
          enabled: !0,
          run: () => this.commandService.executeCommand("_signOutOfAccount", {
            providerId: s,
            accountLabel: l.label
          })
        }));
        const d = new yz("activitybar.submenu", `${l.label} (${o})`, u);
        r.push(d);
      }
    }
    if (n.length && !r.length) {
      const s = e.add(new rl("noAccountsAvailable", D(3797, null), void 0, !1));
      r.push(s);
    }
    return r.length && i.length && r.push(new Qh()), i.forEach((s, o) => {
      const a = s[1];
      r = r.concat(a), o !== i.length - 1 && r.push(new Qh());
    }), r;
  }
  async resolveContextMenuActions(t) {
    const e = await super.resolveContextMenuActions(t);
    return this.fillContextMenuActions(e), e;
  }
  async addOrUpdateAccount(t, e) {
    let n = this.groupedAccounts.get(t);
    n || (n = [], this.groupedAccounts.set(t, n));
    const i = await this.sessionFromEmbedder.value;
    let r = !0;
    i && !i.canSignOut && (await this.authenticationService.getSessions(t)).some(o => o.id === i.id && o.account.id === e.id) && (r = !1);
    const s = n.find(o => o.label === e.label);
    s ? r || (s.canSignOut = r) : n.push({
      ...e,
      canSignOut: r
    });
  }
  removeAccount(t, e) {
    const n = this.groupedAccounts.get(t);
    if (!n) return;
    const i = n.findIndex(r => r.id === e.id);
    i !== -1 && (n.splice(i, 1), n.length === 0 && this.groupedAccounts.delete(t));
  }
  async addAccountsFromProvider(t) {
    try {
      const e = await this.authenticationService.getSessions(t);
      this.problematicProviders.delete(t);
      for (const n of e) try {
        await this.addOrUpdateAccount(t, n.account);
      } catch (i) {
        this.logService.error(i);
      }
    } catch (e) {
      this.logService.error(e), this.problematicProviders.add(t);
    }
  }
};
nft.ACCOUNTS_VISIBILITY_PREFERENCE_KEY = "workbench.activity.showAccounts", nft = Ae([F(4, Ul), F(5, Cp), F(6, iv), F(7, Og), F(8, Db), F(9, Dr), F(10, Ple), F(11, cs), F(12, _c), F(13, fi), F(14, Nl), F(15, S3t), F(16, Ni), F(17, Ere), F(18, _n), F(19, sr)], nft);
var rio = class extends iio {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f) {
    const g = h.createInstance(mjn, {
      id: gLt,
      name: D(3798, null),
      classNames: ni.asClassNameArray(i.currentProfile.icon ? ni.fromId(i.currentProfile.icon) : nio)
    });
    super(Nt.GlobalActivity, g, e, t, n, r, s, o, a, l, c, d, p, f), this.userDataProfileService = i, this.commandService = f, this._register(g), this._register(this.userDataProfileService.onDidChangeCurrentProfile(_ => {
      g.compositeBarActionItem = {
        ...g.compositeBarActionItem,
        classNames: ni.asClassNameArray(i.currentProfile.icon ? ni.fromId(i.currentProfile.icon) : nio)
      };
    }));
  }
  render(t) {
    super.render(t), this.profileBadge = gr(t, wi(".profile-badge")), this.profileBadgeContent = gr(this.profileBadge, wi(".profile-badge-content")), this.updateProfileBadge();
  }
  updateProfileBadge() {
    !this.profileBadge || !this.profileBadgeContent || (ay(this.profileBadgeContent), P1(this.profileBadge), !this.userDataProfileService.currentProfile.isDefault && (this.userDataProfileService.currentProfile.icon && this.userDataProfileService.currentProfile.icon !== nio.id || this.action.activities.length > 0 || (bw(this.profileBadge), this.profileBadgeContent.classList.add("profile-text-overlay"), this.profileBadgeContent.textContent = this.userDataProfileService.currentProfile.name.substring(0, 2).toUpperCase())));
  }
  updateActivity() {
    super.updateActivity(), this.updateProfileBadge();
  }
  computeTitle() {
    return this.userDataProfileService.currentProfile.isDefault ? super.computeTitle() : D(3799, null, this.userDataProfileService.currentProfile.name);
  }
};
rio = Ae([F(3, O0), F(4, Ul), F(5, iv), F(6, Db), F(7, Og), F(8, Dr), F(9, fi), F(10, cs), F(11, Nl), F(12, _n), F(13, Ere), F(14, sr)], rio);
var cuu = class extends nft {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y) {
    super(() => Cey(f, !0), {
      ...e,
      colors: S => ({
        badgeBackground: S.getColor(dct),
        badgeForeground: S.getColor(hct)
      }),
      hoverOptions: t,
      compact: !0
    }, () => {}, S => S, n, i, r, s, o, a, l, c, u, d, h, p, g, _, b, y);
  }
};
cuu = Ae([F(2, Ul), F(3, Cp), F(4, iv), F(5, Og), F(6, Db), F(7, Dr), F(8, Ple), F(9, cs), F(10, _c), F(11, fi), F(12, Nl), F(13, S3t), F(14, yi), F(15, Ni), F(16, Ere), F(17, _n), F(18, sr)], cuu);
var uuu = class extends rio {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f) {
    super(() => Cey(p, !1), {
      ...e,
      colors: g => ({
        badgeBackground: g.getColor(dct),
        badgeForeground: g.getColor(hct)
      }),
      hoverOptions: t,
      compact: !0
    }, () => {}, n, i, r, s, o, a, l, c, u, d, h, f);
  }
};
uuu = Ae([F(2, O0), F(3, Ul), F(4, iv), F(5, Db), F(6, Og), F(7, Dr), F(8, fi), F(9, cs), F(10, Nl), F(11, _n), F(12, Ere), F(13, yi), F(14, sr)], uuu);
function Cey(t, e) {
  const n = [];
  return e && n.push(Cf({
    id: "hideAccounts",
    label: D(3800, null),
    run: () => oio(t, !1)
  }), new Qh()), [...n, Cf({
    id: "toggle.hideAccounts",
    label: D(3801, null),
    checked: sio(t),
    run: () => oio(t, !sio(t))
  }), Cf({
    id: "toggle.hideManage",
    label: D(3802, null),
    checked: !0,
    enabled: !1,
    run: () => {
      throw new Error('"Manage" can not be hidden');
    }
  })];
}
function sio(t) {
  return t.getBoolean(nft.ACCOUNTS_VISIBILITY_PREFERENCE_KEY, 0, !0);
}
function oio(t, e) {
  t.store(nft.ACCOUNTS_VISIBILITY_PREFERENCE_KEY, e, 0, 0);
}
er(), ss(), Vi(), Wm(), dk(), id(), ao(), YT(), QSs(), ba(), _d(), iS();
var Ofe = class extends DUn {
  constructor(t, e, n, i, r) {
    super("workbench.parts.activitybar", {
      hasTitle: !1
    }, i, r, n), this.paneCompositePart = t, this.instantiationService = e, this.minimumWidth = 48, this.maximumWidth = 48, this.minimumHeight = 0, this.maximumHeight = Number.POSITIVE_INFINITY, this.compositeBar = this._register(new ei());
  }
  createCompositeBar() {
    return this.instantiationService.createInstance(aio, {
      partContainerClass: "activitybar",
      pinnedViewContainersKey: Ofe.pinnedViewContainersKey,
      placeholderViewContainersKey: Ofe.placeholderViewContainersKey,
      viewContainersWorkspaceStateKey: Ofe.viewContainersWorkspaceStateKey,
      orientation: hM.VERTICAL,
      icon: !0,
      iconSize: 24,
      activityHoverOptions: {
        position: () => this.layoutService.getSideBarPosition() === 0 ? $u.RIGHT : $u.LEFT
      },
      preventLoopNavigation: !0,
      recomputeSizes: !1,
      fillExtraContextMenuActions: (t, e) => {},
      compositeSize: 52,
      colors: t => ({
        activeForegroundColor: t.getColor(lxt),
        inactiveForegroundColor: t.getColor(Ztg),
        activeBorderColor: t.getColor(Dxl),
        activeBackground: t.getColor(Nxl),
        badgeBackground: t.getColor(dct),
        badgeForeground: t.getColor(hct),
        dragAndDropBorder: t.getColor(eng),
        activeBackgroundColor: void 0,
        inactiveBackgroundColor: void 0,
        activeBorderBottomColor: void 0
      }),
      overflowActionSize: Ofe.ACTION_HEIGHT
    }, "workbench.parts.activitybar", this.paneCompositePart, !0);
  }
  createContentArea(t) {
    return this.element = t, this.content = gr(this.element, wi(".content")), this.layoutService.isVisible("workbench.parts.activitybar") && this.show(), this.content;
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
    const t = Pd(this.getContainer()),
      e = this.getColor(Pxl) || "";
    t.style.backgroundColor = e;
    const n = this.getColor(Mxl) || this.getColor(Id) || "";
    t.classList.toggle("bordered", !!n), t.style.borderColor = n || "";
  }
  show(t) {
    this.content && (this.compositeBar.value || (this.compositeBar.value = this.createCompositeBar(), this.compositeBar.value.create(this.content), this.dimension && this.layout(this.dimension.width, this.dimension.height)), t && this.focus());
  }
  hide() {
    this.compositeBar.value && (this.compositeBar.clear(), this.content && ay(this.content));
  }
  layout(t, e) {
    if (super.layout(t, e, 0, 0), !this.compositeBar.value) return;
    const n = super.layoutContents(t, e).contentSize;
    this.compositeBar.value.layout(t, n.height);
  }
  toJSON() {
    return {
      type: "workbench.parts.activitybar"
    };
  }
};
Ofe.ACTION_HEIGHT = 48, Ofe.pinnedViewContainersKey = "workbench.activity.pinnedViewlets2", Ofe.placeholderViewContainersKey = "workbench.activity.placeholderViewlets", Ofe.viewContainersWorkspaceStateKey = "workbench.activity.viewletsWorkspaceState", Ofe = Ae([F(1, _n), F(2, Td), F(3, Ul), F(4, yi)], Ofe);
var aio = class extends fXs {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p) {
    super({
      ...t,
      fillExtraContextMenuActions: (f, g) => {
        t.fillExtraContextMenuActions(f, g), this.fillContextMenuActions(f, g);
      }
    }, e, n, r, s, o, a, l, c, u, h, p), this.configurationService = d, this.menuBar = this._register(new ei()), this.keyboardNavigationDisposables = this._register(new Pt()), i && (this.globalCompositeBar = this._register(r.createInstance(tft, () => this.getContextMenuActions(), f => this.options.colors(f), this.options.activityHoverOptions))), this._register(this.configurationService.onDidChangeConfiguration(f => {
      f.affectsConfiguration("window.menuBarVisibility") && (Sat(this.configurationService) === "compact" ? this.installMenubar() : this.uninstallMenubar());
    }));
  }
  fillContextMenuActions(t, e) {
    const n = Sat(this.configurationService);
    (n === "compact" || n === "hidden" || n === "toggle") && t.unshift(Cf({
      id: "toggleMenuVisibility",
      label: D(3249, null),
      checked: n === "compact",
      run: () => this.configurationService.updateValue("window.menuBarVisibility", n === "compact" ? "toggle" : "compact")
    }), new Qh()), n === "compact" && this.menuBarContainer && e?.target && iI(e.target, this.menuBarContainer) && t.unshift(Cf({
      id: "hideCompactMenu",
      label: D(3250, null),
      run: () => this.configurationService.updateValue("window.menuBarVisibility", "toggle")
    }), new Qh()), this.globalCompositeBar && (t.push(new Qh()), t.push(...this.globalCompositeBar.getContextMenuActions())), t.push(new Qh()), t.push(...this.getActivityBarContextMenuActions());
  }
  uninstallMenubar() {
    this.menuBar.value && (this.menuBar.value = void 0), this.menuBarContainer && (this.menuBarContainer.remove(), this.menuBarContainer = void 0);
  }
  installMenubar() {
    if (this.menuBar.value) return;
    this.menuBarContainer = wi(".menubar"), Pd(this.element).prepend(this.menuBarContainer), this.menuBar.value = this.instantiationService.createInstance(tio), this.menuBar.value.create(this.menuBarContainer);
  }
  registerKeyboardNavigationListeners() {
    this.keyboardNavigationDisposables.clear(), this.menuBarContainer && this.keyboardNavigationDisposables.add(si(this.menuBarContainer, Mr.KEY_DOWN, t => {
      const e = new tv(t);
      (e.equals(Xe.DownArrow) || e.equals(Xe.RightArrow)) && this.focus();
    })), this.compositeBarContainer && this.keyboardNavigationDisposables.add(si(this.compositeBarContainer, Mr.KEY_DOWN, t => {
      const e = new tv(t);
      e.equals(Xe.DownArrow) || e.equals(Xe.RightArrow) ? this.globalCompositeBar?.focus() : (e.equals(Xe.UpArrow) || e.equals(Xe.LeftArrow)) && this.menuBar.value?.toggleFocus();
    })), this.globalCompositeBar && this.keyboardNavigationDisposables.add(si(this.globalCompositeBar.element, Mr.KEY_DOWN, t => {
      const e = new tv(t);
      (e.equals(Xe.UpArrow) || e.equals(Xe.LeftArrow)) && this.focus(this.getVisiblePaneCompositeIds().length - 1);
    }));
  }
  create(t) {
    return this.element = t, Sat(this.configurationService) === "compact" && this.installMenubar(), this.compositeBarContainer = super.create(this.element), this.globalCompositeBar && this.globalCompositeBar.create(this.element), this.registerKeyboardNavigationListeners(), this.compositeBarContainer;
  }
  layout(t, e) {
    this.menuBarContainer && (this.options.orientation === hM.VERTICAL ? e -= this.menuBarContainer.clientHeight : t -= this.menuBarContainer.clientWidth), this.globalCompositeBar && (this.options.orientation === hM.VERTICAL ? e -= this.globalCompositeBar.size() * Ofe.ACTION_HEIGHT : t -= this.globalCompositeBar.element.clientWidth), super.layout(t, e);
  }
  getActivityBarContextMenuActions() {
    const t = [Cf({
      id: rAt.ID,
      label: rAt.getLabel(this.layoutService),
      run: () => this.instantiationService.invokeFunction(e => new rAt().run(e))
    })];
    return this.part === "workbench.parts.sidebar" && t.push(Cf({
      id: OX.ID,
      label: OX.LABEL,
      run: () => this.instantiationService.invokeFunction(e => new OX().run(e))
    })), t;
  }
};
aio = Ae([F(4, _n), F(5, yi), F(6, nd), F(7, KS), F(8, bb), F(9, Dr), F(10, cs), F(11, fi), F(12, Td), F(13, Xb)], aio), Ht(class extends vQt {
  constructor() {
    super({
      id: "workbench.action.previousSideBarView",
      title: xt(3252, "Previous Primary Side Bar View"),
      category: Zi.View,
      f1: !0
    }, 0, -1);
  }
}), Ht(class extends vQt {
  constructor() {
    super({
      id: "workbench.action.nextSideBarView",
      title: xt(3253, "Next Primary Side Bar View"),
      category: Zi.View,
      f1: !0
    }, 0, 1);
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: "workbench.action.focusActivityBar",
      title: xt(3254, "Focus Activity Bar"),
      category: Zi.View,
      f1: !0,
      precondition: ft.equals(`config.${Nbt}`, "vertical")
    });
  }
  async run(e) {
    const n = e.get(Td);
    n.setPartHidden(!1, "workbench.parts.activitybar");
    try {
      n.focusPart("workbench.parts.activitybar");
    } catch {
      e.get(ud).confirm({
        message: D(3251, null),
        type: "info"
      });
    }
  }
}), Yte((t, e) => {
  const n = t.getColor(Dxl);
  n && e.addRule(`
			.monaco-workbench .activitybar > .content :not(.monaco-menu) > .monaco-action-bar .action-item.checked .active-item-indicator:before {
				border-left-color: ${n};
			}
		`);
  const i = t.getColor(Jtg);
  i && e.addRule(`
			.monaco-workbench .activitybar > .content :not(.monaco-menu) > .monaco-action-bar .action-item.checked:focus::before {
				visibility: hidden;
			}

			.monaco-workbench .activitybar > .content :not(.monaco-menu) > .monaco-action-bar .action-item.checked:focus .active-item-indicator:before {
				visibility: visible;
				border-left-color: ${i};
			}
		`);
  const r = t.getColor(Nxl);
  r && e.addRule(`
			.monaco-workbench .activitybar > .content :not(.monaco-menu) > .monaco-action-bar .action-item.checked .active-item-indicator {
				z-index: 0;
				background-color: ${r};
			}
		`);
  const s = t.getColor(xk);
  if (s) e.addRule(`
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
    const o = t.getColor(rhe);
    o && e.addRule(`
				.monaco-workbench .activitybar > .content :not(.monaco-menu) > .monaco-action-bar .action-item:focus .active-item-indicator::before {
						border-left-color: ${o};
					}
				`);
  }
}), E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), qn(), FT(), vs(), ba(), na(), Sn(), RC(), C0e(), Xk(), uye(), v_(), nx(), W1(), E();