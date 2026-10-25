var Ckk = class extends Ee {
    constructor(e, t) {
      super(), this.repository = e, this.history = t, this._value = "", this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._placeholder = "", this._onDidChangePlaceholder = this._register(new be()), this.onDidChangePlaceholder = this._onDidChangePlaceholder.event, this._enabled = !0, this._onDidChangeEnablement = this._register(new be()), this.onDidChangeEnablement = this._onDidChangeEnablement.event, this._visible = !0, this._onDidChangeVisibility = this._register(new be()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, this._onDidChangeFocus = this._register(new be()), this.onDidChangeFocus = this._onDidChangeFocus.event, this._onDidChangeValidationMessage = this._register(new be()), this.onDidChangeValidationMessage = this._onDidChangeValidationMessage.event, this._validateInput = () => Promise.resolve(void 0), this._onDidChangeValidateInput = this._register(new be()), this.onDidChangeValidateInput = this._onDidChangeValidateInput.event, this.didChangeHistory = !1, this.repository.provider.rootUri ? (this.historyNavigator = t.getHistory(this.repository.provider.label, this.repository.provider.rootUri), this._register(this.history.onWillSaveHistory(n => {
        this.historyNavigator.isAtEnd() && this.saveValue(), this.didChangeHistory && n.historyDidIndeedChange(), this.didChangeHistory = !1;
      }))) : this.historyNavigator = new p9t([""], 100), this._value = this.historyNavigator.current();
    }
    get value() {
      return this._value;
    }
    isDisposed() {
      return this._store.isDisposed;
    }
    get placeholder() {
      return this._placeholder;
    }
    set placeholder(e) {
      this._placeholder = e, this._onDidChangePlaceholder.fire(e);
    }
    get enabled() {
      return this._enabled;
    }
    set enabled(e) {
      this._enabled = e, this._onDidChangeEnablement.fire(e);
    }
    get visible() {
      return this._visible;
    }
    set visible(e) {
      this._visible = e, this._onDidChangeVisibility.fire(e);
    }
    setFocus() {
      this._onDidChangeFocus.fire();
    }
    showValidationMessage(e, t) {
      this._onDidChangeValidationMessage.fire({
        message: e,
        type: t
      });
    }
    get validateInput() {
      return this._validateInput;
    }
    set validateInput(e) {
      this._validateInput = e, this._onDidChangeValidateInput.fire();
    }
    setValue(e, t, n) {
      e !== this._value && (t || (this.historyNavigator.replaceLast(this._value), this.historyNavigator.add(e), this.didChangeHistory = !0), this._value = e, this._onDidChange.fire({
        value: e,
        reason: n
      }));
    }
    showNextHistoryValue() {
      if (this.historyNavigator.isAtEnd()) return;
      this.historyNavigator.has(this.value) || (this.saveValue(), this.historyNavigator.resetCursor());
      const e = this.historyNavigator.next();
      this.setValue(e, !0, n6n.HistoryNext);
    }
    showPreviousHistoryValue() {
      this.historyNavigator.isAtEnd() ? this.saveValue() : this.historyNavigator.has(this._value) || (this.saveValue(), this.historyNavigator.resetCursor());
      const e = this.historyNavigator.previous();
      this.setValue(e, !0, n6n.HistoryPrevious);
    }
    saveValue() {
      const e = this.historyNavigator.replaceLast(this._value);
      this.didChangeHistory = this.didChangeHistory || e !== this._value;
    }
  },
  Tkk = class {
    constructor(e, t, n, i) {
      this.id = e, this.provider = t, this.disposables = n, this._selected = !1, this._onDidChangeSelection = new be(), this.onDidChangeSelection = this._onDidChangeSelection.event, this.input = new Ckk(this, i);
    }
    get selected() {
      return this._selected;
    }
    setSelected(e) {
      this._selected !== e && (this._selected = e, this._onDidChangeSelection.fire(e));
    }
    dispose() {
      this.disposables.dispose(), this._onDidChangeSelection.dispose(), this.input.dispose(), this.provider.dispose();
    }
  },
  Ekk = class {
    constructor() {
      this._didChangeHistory = !1;
    }
    get didChangeHistory() {
      return this._didChangeHistory;
    }
    historyDidIndeedChange() {
      this._didChangeHistory = !0;
    }
  },
  MIa = class {
    constructor(e, t) {
      this.storageService = e, this.workspaceContextService = t, this.disposables = new We(), this.histories = new Map(), this._onWillSaveHistory = this.disposables.add(new be()), this.onWillSaveHistory = this._onWillSaveHistory.event, this.histories = new Map();
      const n = this.storageService.getObject("scm.history", 1, []);
      for (const [i, r, s] of n) {
        let o = this.histories.get(i);
        o || (o = new $c(), this.histories.set(i, o)), o.set(r, new p9t(s, 100));
      }
      this.migrateStorage() && this.saveToStorage(), this.disposables.add(this.storageService.onDidChangeValue(1, "scm.history", this.disposables)(i => {
        if (i.external && i.key === "scm.history") {
          const r = this.storageService.getObject("scm.history", 1, []);
          for (const [s, o, a] of r) {
            const c = this.getHistory(s, o);
            for (const l of ba.reverse(a)) c.prepend(l);
          }
        }
      })), this.disposables.add(this.storageService.onWillSaveState(i => {
        const r = new Ekk();
        this._onWillSaveHistory.fire(r), r.didChangeHistory && this.saveToStorage();
      }));
    }
    saveToStorage() {
      const e = [];
      for (const [t, n] of this.histories) for (const [i, r] of n) r.size === 1 && r.current() === "" || e.push([t, i, [...r]]);
      this.storageService.store("scm.history", e, 1, 0);
    }
    getHistory(e, t) {
      let n = this.histories.get(e);
      n || (n = new $c(), this.histories.set(e, n));
      let i = n.get(t);
      return i || (i = new p9t([""], 100), n.set(t, i)), i;
    }
    migrateStorage() {
      let e = !1;
      const t = ba.filter(this.storageService.keys(-1, 1), n => n.startsWith("scm/input:"));
      for (const n of t) try {
        const i = JSON.parse(this.storageService.get(n, -1, "")),
          r = /^scm\/input:([^:]+):(.+)$/.exec(n);
        if (!r || !Array.isArray(i?.history) || !Number.isInteger(i?.timestamp)) {
          this.storageService.remove(n, -1);
          continue;
        }
        const [, s, o] = r,
          a = Ae.file(o);
        if (this.workspaceContextService.getWorkspaceFolder(a)) {
          const c = this.getHistory(s, a);
          for (const l of ba.reverse(i.history)) c.prepend(l);
          e = !0, this.storageService.remove(n, -1);
        }
      } catch {
        this.storageService.remove(n, -1);
      }
      return e;
    }
    dispose() {
      this.disposables.dispose();
    }
  };
MIa = re([C(0, _n), C(1, ei)], MIa);
var DIa = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.logService = e, this.uriIdentityService = r, this._repositories = new Map(), this._onDidAddProvider = this._register(new be()), this.onDidAddRepository = this._onDidAddProvider.event, this._onDidRemoveProvider = this._register(new be()), this.onDidRemoveRepository = this._onDidRemoveProvider.event, this._onDidUpdateProvider = this._register(new be()), this.onDidUpdateRepository = this._onDidUpdateProvider.event, this.inputHistory = this._register(new MIa(i, t)), this.providerCount = n.createKey("scm.providerCount", 0), this.historyProviderCount = n.createKey("scm.historyProviderCount", 0);
  }
  get repositories() {
    return this._repositories.values();
  }
  get repositoryCount() {
    return this._repositories.size;
  }
  registerSCMProvider(e) {
    if (this.logService.trace("SCMService#registerSCMProvider"), this._repositories.has(e.id)) throw new Error(`SCM Provider ${e.id} already exists.`);
    const t = new We(),
      n = () => Array.from(this._repositories.values()).filter(r => !!r.provider.historyProvider.get()).length;
    t.add(en(() => {
      this._repositories.delete(e.id), this._onDidRemoveProvider.fire(i), this.providerCount.set(this._repositories.size), this.historyProviderCount.set(n());
    }));
    const i = new Tkk(e.id, e, t, this.inputHistory);
    return this._repositories.set(e.id, i), t.add(KO(e.historyProvider, () => {
      this.historyProviderCount.set(n());
    })), this.providerCount.set(this._repositories.size), this.historyProviderCount.set(n()), this._onDidAddProvider.fire(i), i;
  }
  getRepository(e) {
    if (typeof e == "string") return this._repositories.get(e);
    if (e.scheme !== ft.file && e.scheme !== ft.vscodeRemote) return;
    let t,
      n = Number.POSITIVE_INFINITY;
    for (const i of this.repositories) {
      const r = i.provider.rootUri;
      if (!r) continue;
      const s = this.uriIdentityService.extUri.relativePath(r, e);
      s !== void 0 && !/^\.\./.test(s) && s.length < n && (t = i, n = s.length);
    }
    return t;
  }
};
DIa = re([C(0, Gn), C(1, ei), C(2, Tn), C(3, _n), C(4, xa)], DIa), jT(), Si(), I(), we(), Ct(), cE(), Ag(), nt(), I(), br(), Ct(), we(), ut(), mm(), ni(), dn(), nt(), XC(), cE();
function d2m(e, t) {
  return e.id === t.id;
}
var bxr = class {
  constructor(e, t) {
    this._actions = [], this._secondaryActions = [], this._onDidChangeTitle = new be(), this.onDidChangeTitle = this._onDidChangeTitle.event, this.disposables = new We(), this.menu = e.createMenu(Le.SCMTitle, t), this.disposables.add(this.menu), this.menu.onDidChange(this.updateTitleActions, this, this.disposables), this.updateTitleActions();
  }
  get actions() {
    return this._actions;
  }
  get secondaryActions() {
    return this._secondaryActions;
  }
  updateTitleActions() {
    const {
      primary: e,
      secondary: t
    } = dN(this.menu.getActions({
      shouldForwardArgs: !0
    }));
    nh(e, this._actions, d2m) && nh(t, this._secondaryActions, d2m) || (this._actions = e, this._secondaryActions = t, this._onDidChangeTitle.fire());
  }
  dispose() {
    this.disposables.dispose();
  }
};
bxr = re([C(0, hu), C(1, Tn)], bxr);
var Ikk = class {
    constructor(e, t) {
      this.contextKeyService = e, this.menuService = t;
    }
    get resourceFolderMenu() {
      return this._resourceFolderMenu || (this._resourceFolderMenu = this.menuService.createMenu(Le.SCMResourceFolderContext, this.contextKeyService)), this._resourceFolderMenu;
    }
    getResourceGroupMenu(e) {
      if (typeof e.contextValue > "u") return this.genericResourceGroupMenu || (this.genericResourceGroupMenu = this.menuService.createMenu(Le.SCMResourceGroupContext, this.contextKeyService)), this.genericResourceGroupMenu;
      this.contextualResourceGroupMenus || (this.contextualResourceGroupMenus = new Map());
      let t = this.contextualResourceGroupMenus.get(e.contextValue);
      if (!t) {
        const n = this.contextKeyService.createOverlay([["scmResourceGroupState", e.contextValue]]),
          i = this.menuService.createMenu(Le.SCMResourceGroupContext, n);
        t = {
          menu: i,
          dispose() {
            i.dispose();
          }
        }, this.contextualResourceGroupMenus.set(e.contextValue, t);
      }
      return t.menu;
    }
    getResourceMenu(e) {
      if (typeof e.contextValue > "u") return this.genericResourceMenu || (this.genericResourceMenu = this.menuService.createMenu(Le.SCMResourceContext, this.contextKeyService)), this.genericResourceMenu;
      this.contextualResourceMenus || (this.contextualResourceMenus = new Map());
      let t = this.contextualResourceMenus.get(e.contextValue);
      if (!t) {
        const n = this.contextKeyService.createOverlay([["scmResourceState", e.contextValue]]),
          i = this.menuService.createMenu(Le.SCMResourceContext, n);
        t = {
          menu: i,
          dispose() {
            i.dispose();
          }
        }, this.contextualResourceMenus.set(e.contextValue, t);
      }
      return t.menu;
    }
    dispose() {
      this.genericResourceGroupMenu?.dispose(), this.genericResourceMenu?.dispose(), this._resourceFolderMenu?.dispose(), this.contextualResourceGroupMenus && (Oo(this.contextualResourceGroupMenus.values()), this.contextualResourceGroupMenus.clear(), this.contextualResourceGroupMenus = void 0), this.contextualResourceMenus && (Oo(this.contextualResourceMenus.values()), this.contextualResourceMenus.clear(), this.contextualResourceMenus = void 0);
    }
  },
  PIa = class {
    constructor(e, t, n, i) {
      this.provider = e, this.menuService = i, this.resourceGroupMenusItems = new Map(), this.disposables = new We(), this.contextKeyService = t.createOverlay([["scmProvider", e.contextValue], ["scmProviderRootUri", e.rootUri?.toString()], ["scmProviderHasRootUri", !!e.rootUri]]);
      const r = new wy([Tn, this.contextKeyService]);
      n = n.createChild(r, this.disposables), this.titleMenu = n.createInstance(bxr), this.disposables.add(this.titleMenu), this.repositoryMenu = i.createMenu(Le.SCMSourceControlInline, this.contextKeyService), this.disposables.add(this.repositoryMenu), e.onDidChangeResourceGroups(this.onDidChangeResourceGroups, this, this.disposables), this.onDidChangeResourceGroups();
    }
    get repositoryContextMenu() {
      return this._repositoryContextMenu || (this._repositoryContextMenu = this.menuService.createMenu(Le.SCMSourceControl, this.contextKeyService), this.disposables.add(this._repositoryContextMenu)), this._repositoryContextMenu;
    }
    getResourceGroupMenu(e) {
      return this.getOrCreateResourceGroupMenusItem(e).getResourceGroupMenu(e);
    }
    getResourceMenu(e) {
      return this.getOrCreateResourceGroupMenusItem(e.resourceGroup).getResourceMenu(e);
    }
    getResourceFolderMenu(e) {
      return this.getOrCreateResourceGroupMenusItem(e).resourceFolderMenu;
    }
    getOrCreateResourceGroupMenusItem(e) {
      let t = this.resourceGroupMenusItems.get(e);
      if (!t) {
        const n = this.contextKeyService.createOverlay([["scmResourceGroup", e.id], ["multiDiffEditorEnableViewChanges", e.multiDiffEditorEnableViewChanges]]);
        t = new Ikk(n, this.menuService), this.resourceGroupMenusItems.set(e, t);
      }
      return t;
    }
    onDidChangeResourceGroups() {
      for (const e of this.resourceGroupMenusItems.keys()) this.provider.groups.includes(e) || (this.resourceGroupMenusItems.get(e)?.dispose(), this.resourceGroupMenusItems.delete(e));
    }
    dispose() {
      this.disposables.dispose(), this.resourceGroupMenusItems.forEach(e => e.dispose());
    }
  };
PIa = re([C(1, Tn), C(2, wt), C(3, hu)], PIa);
var LIa = class {
  constructor(e, t) {
    this.instantiationService = t, this.disposables = new We(), this.repositoryMenuDisposables = new We(), this.menus = new Map(), this.titleMenu = t.createInstance(bxr), e.onDidRemoveRepository(this.onDidRemoveRepository, this, this.disposables), this.disposables.add(It.runAndSubscribe(Fn.onDidChangeMenu, n => {
      if (!(n && !n.has(Le.SCMTitle))) {
        this.repositoryMenuDisposables.clear();
        for (const i of Fn.getMenuItems(Le.SCMTitle)) this.repositoryMenuDisposables.add(Fn.appendMenuItem(Le.SCMSourceControlInline, i));
      }
    }));
  }
  onDidRemoveRepository(e) {
    this.menus.get(e.provider)?.dispose(), this.menus.delete(e.provider);
  }
  getRepositoryMenus(e) {
    let t = this.menus.get(e);
    if (!t) {
      const n = this.instantiationService.createInstance(PIa, e);
      t = {
        menus: n,
        dispose: () => {
          n.dispose(), this.menus.delete(e);
        }
      }, this.menus.set(e, t);
    }
    return t.menus;
  }
  dispose() {
    this.disposables.dispose();
  }
};
LIa = re([C(0, H0), C(1, wt)], LIa), Fn.appendMenuItem(Le.SCMResourceContext, {
  title: k(9140, null),
  submenu: Le.SCMResourceContextShare,
  group: "45_share",
  order: 3
}), Vn(), dw(), di(), Fnt(), Ui(), br(), Sn(), dn(), mc(), Ya(), $i(), Nc(), tc(), Ar(), Si(), ut(), EC();
function NIa(e) {
  return `${e.contextValue}:${e.label}${e.rootUri ? `:${e.rootUri.toString()}` : ""}`;
}
function h2m(e, t) {
  if (!t.provider.rootUri) return t.provider.label;
  const n = e.getWorkspaceFolder(t.provider.rootUri);
  return n?.uri.toString() === t.provider.rootUri.toString() ? n.name : _o(t.provider.rootUri);
}
var p2m = {
    RepositorySortKey: new Mt("scmRepositorySortKey", "discoveryTime")
  },
  OIa = class {
    constructor(e, t, n, i) {
      this._placeHolder = e, this._autoQuickItemDescription = t, this._quickInputService = n, this._scmViewService = i, this._autoQuickPickItem = {
        label: k(9332, null),
        description: this._autoQuickItemDescription,
        repository: "auto"
      };
    }
    async pickRepository() {
      const e = [this._autoQuickPickItem, {
        type: "separator"
      }];
      return e.push(...this._scmViewService.repositories.map(t => ({
        label: t.provider.name,
        description: t.provider.rootUri?.fsPath,
        iconClass: Ft.asClassName(Oe.repo),
        repository: t
      }))), this._quickInputService.pick(e, {
        placeHolder: this._placeHolder
      });
    }
  };
OIa = re([C(2, Vs), C(3, O8)], OIa);
var yxr = class {
  constructor(e, t, n, i, r, s, o, a, c) {
    this.scmService = e, this.editorService = n, this.configurationService = s, this.storageService = o, this.workspaceContextService = a, this.didFinishLoading = !1, this.didSelectRepository = !1, this.disposables = new We(), this._repositories = [], this._onDidChangeRepositories = new be(), this.onDidChangeRepositories = this._onDidChangeRepositories.event, this._onDidSetVisibleRepositories = new be(), this.onDidChangeVisibleRepositories = It.any(this._onDidSetVisibleRepositories.event, It.debounce(this._onDidChangeRepositories.event, (l, u) => {
      if (!l) return u;
      const h = new Set(l.added),
        p = new Set(l.removed);
      for (const g of u.added) p.has(g) ? p.delete(g) : h.add(g);
      for (const g of u.removed) h.has(g) ? h.delete(g) : p.add(g);
      return {
        added: h,
        removed: p
      };
    }, 0, void 0, void 0, void 0, this.disposables)), this._onDidFocusRepository = new be(), this.onDidFocusRepository = this._onDidFocusRepository.event, this.menus = r.createInstance(LIa), this._focusedRepositoryObs = Kfe({
      owner: this,
      equalsFn: () => !1
    }, this.onDidFocusRepository, () => this.focusedRepository), this._activeEditorObs = Kfe({
      owner: this,
      equalsFn: () => !1
    }, this.editorService.onDidActiveEditorChange, () => this.editorService.activeEditor), this._activeEditorRepositoryObs = v9e(this, (l, u) => {
      const h = this._activeEditorObs.read(l),
        p = Cd.getOriginalUri(h);
      if (!p) return u;
      const g = this.scmService.getRepository(p);
      return g ? Object.create(g) : u;
    }), this._agentEditedRepositoryObs = Qo(this, void 0), this.disposables.add(c.onDidAiEditFile(l => {
      const u = this.scmService.getRepository(l.path);
      u && this._agentEditedRepositoryObs.set(Object.create(u), void 0);
    })), this._activeRepositoryPinnedObs = Qo(this, void 0), this._activeRepositoryObs = k7c(this, [this._activeEditorRepositoryObs, this._focusedRepositoryObs, this._agentEditedRepositoryObs]), this.activeRepository = O3({
      owner: this,
      equalsFn: (l, u) => l?.id === u?.id
    }, l => {
      const u = this._activeRepositoryObs.read(l);
      return this._activeRepositoryPinnedObs.read(l) ?? u;
    });
    try {
      this.previousState = JSON.parse(o.get("scm:view:visibleRepositories", 1, ""));
    } catch {}
    this._repositoriesSortKey = this.previousState?.sortKey ?? this.getViewSortOrder(), this._sortKeyContextKey = p2m.RepositorySortKey.bindTo(t), this._sortKeyContextKey.set(this._repositoriesSortKey), e.onDidAddRepository(this.onDidAddRepository, this, this.disposables), e.onDidRemoveRepository(this.onDidRemoveRepository, this, this.disposables);
    for (const l of e.repositories) this.onDidAddRepository(l);
    o.onWillSaveState(this.onWillSaveState, this, this.disposables), i.onWillStop(() => {
      this.onWillSaveState(), this.didFinishLoading = !1;
    }, this, this.disposables);
  }
  get repositories() {
    return this._repositories.map(e => e.repository);
  }
  get visibleRepositories() {
    return this._repositoriesSortKey === "discoveryTime" ? this._repositories.filter(e => e.selectionIndex !== -1).sort((e, t) => e.selectionIndex - t.selectionIndex).map(e => e.repository) : this._repositories.filter(e => e.selectionIndex !== -1).map(e => e.repository);
  }
  set visibleRepositories(e) {
    const t = new Set(e),
      n = new Set(),
      i = new Set();
    for (const r of this._repositories) !t.has(r.repository) && r.selectionIndex !== -1 && (r.selectionIndex = -1, i.add(r.repository)), t.has(r.repository) && (r.selectionIndex === -1 && n.add(r.repository), r.selectionIndex = e.indexOf(r.repository));
    n.size === 0 && i.size === 0 || (this._onDidSetVisibleRepositories.fire({
      added: n,
      removed: i
    }), this._repositories.find(r => r.focused && r.selectionIndex === -1) && this.focus(this._repositories.find(r => r.selectionIndex !== -1)?.repository));
  }
  get focusedRepository() {
    return this._repositories.find(e => e.focused)?.repository;
  }
  onDidAddRepository(e) {
    this.didFinishLoading || this.eventuallyFinishLoading();
    const t = {
      repository: e,
      discoveryTime: Date.now(),
      focused: !1,
      selectionIndex: -1
    };
    let n = ba.empty();
    if (this.previousState && !this.didFinishLoading) {
      const r = this.previousState.all.indexOf(NIa(e.provider));
      if (r === -1) {
        const s = [];
        this.insertRepositoryView(this._repositories, t), this._repositories.forEach((o, a) => {
          o.selectionIndex === -1 && s.push(o.repository), o.selectionIndex = a;
        }), this._onDidChangeRepositories.fire({
          added: s,
          removed: ba.empty()
        }), this.didSelectRepository = !1;
        return;
      }
      if (this.previousState.visible.indexOf(r) === -1) {
        if (this.didSelectRepository) {
          this.insertRepositoryView(this._repositories, t), this._onDidChangeRepositories.fire({
            added: ba.empty(),
            removed: ba.empty()
          });
          return;
        }
      } else this.didSelectRepository || (n = [...this.visibleRepositories], this._repositories.forEach(s => {
        s.focused = !1, s.selectionIndex = -1;
      }), this.didSelectRepository = !0);
    }
    const i = this.getMaxSelectionIndex();
    this.insertRepositoryView(this._repositories, {
      ...t,
      selectionIndex: i + 1
    }), this._onDidChangeRepositories.fire({
      added: [t.repository],
      removed: n
    }), this._repositories.find(r => r.focused) || this.focus(e);
  }
  onDidRemoveRepository(e) {
    this.didFinishLoading || this.eventuallyFinishLoading();
    const t = this._repositories.findIndex(r => r.repository === e);
    if (t === -1) return;
    let n = ba.empty();
    const i = this._repositories.splice(t, 1);
    this._repositories.length > 0 && this.visibleRepositories.length === 0 && (this._repositories[0].selectionIndex = 0, n = [this._repositories[0].repository]), this._onDidChangeRepositories.fire({
      added: n,
      removed: i.map(r => r.repository)
    }), i.length === 1 && i[0].focused && this.visibleRepositories.length > 0 && this.focus(this.visibleRepositories[0]);
  }
  isVisible(e) {
    return this._repositories.find(t => t.repository === e)?.selectionIndex !== -1;
  }
  toggleVisibility(e, t) {
    if (typeof t > "u") t = !this.isVisible(e);else if (this.isVisible(e) === t) return;
    if (t) this.visibleRepositories = [...this.visibleRepositories, e];else {
      const n = this.visibleRepositories.indexOf(e);
      n > -1 && (this.visibleRepositories = [...this.visibleRepositories.slice(0, n), ...this.visibleRepositories.slice(n + 1)]);
    }
  }
  toggleSortKey(e) {
    this._repositoriesSortKey = e, this._sortKeyContextKey.set(this._repositoriesSortKey), this._repositories.sort(this.compareRepositories.bind(this)), this._onDidChangeRepositories.fire({
      added: ba.empty(),
      removed: ba.empty()
    });
  }
  focus(e) {
    e && !this.isVisible(e) || (this._repositories.forEach(t => t.focused = t.repository === e), this._repositories.find(t => t.focused) && this._onDidFocusRepository.fire(e));
  }
  pinActiveRepository(e) {
    this._activeRepositoryPinnedObs.set(e, void 0);
  }
  compareRepositories(e, t) {
    if (this._repositoriesSortKey === "discoveryTime") return e.discoveryTime - t.discoveryTime;
    if (this._repositoriesSortKey === "path" && e.repository.provider.rootUri && t.repository.provider.rootUri) return vBn(e.repository.provider.rootUri.fsPath, t.repository.provider.rootUri.fsPath);
    const n = h2m(this.workspaceContextService, e.repository),
      i = h2m(this.workspaceContextService, t.repository),
      r = eNe(n, i);
    return r === 0 && e.repository.provider.rootUri && t.repository.provider.rootUri ? vBn(e.repository.provider.rootUri.fsPath, t.repository.provider.rootUri.fsPath) : r;
  }
  getMaxSelectionIndex() {
    return this._repositories.length === 0 ? -1 : Math.max(...this._repositories.map(e => e.selectionIndex));
  }
  getViewSortOrder() {
    switch (this.configurationService.getValue("scm.repositories.sortOrder")) {
      case "discovery time":
        return "discoveryTime";
      case "name":
        return "name";
      case "path":
        return "path";
      default:
        return "discoveryTime";
    }
  }
  insertRepositoryView(e, t) {
    const n = V5e(e, t, this.compareRepositories.bind(this));
    e.splice(n < 0 ? ~n : n, 0, t);
  }
  onWillSaveState() {
    if (!this.didFinishLoading) return;
    const e = this.repositories.map(n => NIa(n.provider)),
      t = this.visibleRepositories.map(n => e.indexOf(NIa(n.provider)));
    this.previousState = {
      all: e,
      sortKey: this._repositoriesSortKey,
      visible: t
    }, this.storageService.store("scm:view:visibleRepositories", JSON.stringify(this.previousState), 1, 1);
  }
  eventuallyFinishLoading() {
    this.finishLoading();
  }
  finishLoading() {
    this.didFinishLoading || (this.didFinishLoading = !0);
  }
  dispose() {
    this.disposables.dispose(), this._onDidChangeRepositories.dispose(), this._onDidSetVisibleRepositories.dispose();
  }
};
re([FU(5e3)], yxr.prototype, "eventuallyFinishLoading", null), yxr = re([C(0, H0), C(1, Tn), C(2, hn), C(3, Ua), C(4, wt), C(5, qt), C(6, _n), C(7, ei), C(8, Qy)], yxr), nt(), I(), we(), Ui(), Ct(), ul();
function xkk(e) {
  return (t, n) => {
    if (t.rootUri && !n.rootUri) return -1;
    if (!t.rootUri && n.rootUri) return 1;
    if (!t.rootUri && !n.rootUri) return 0;
    const i = P3(e, t.rootUri),
      r = P3(e, n.rootUri);
    return i && r ? t.rootUri.fsPath.length - n.rootUri.fsPath.length : i ? -1 : r ? 1 : 0;
  };
}
var FIa = class extends Ee {
  constructor(e) {
    super(), this.uriIdentityService = e, this.quickDiffProviders = new Set(), this._onDidChangeQuickDiffProviders = this._register(new be()), this.onDidChangeQuickDiffProviders = this._onDidChangeQuickDiffProviders.event;
  }
  addQuickDiffProvider(e) {
    return this.quickDiffProviders.add(e), this._onDidChangeQuickDiffProviders.fire(), {
      dispose: () => {
        this.quickDiffProviders.delete(e), this._onDidChangeQuickDiffProviders.fire();
      }
    };
  }
  isQuickDiff(e) {
    return !!e.originalResource && typeof e.label == "string" && typeof e.isSCM == "boolean";
  }
  async getQuickDiffs(e, t = "", n = !1) {
    const i = Array.from(this.quickDiffProviders).filter(s => !s.rootUri || this.uriIdentityService.extUri.isEqualOrParent(e, s.rootUri)).sort(xkk(e));
    return (await Promise.all(i.map(async s => ({
      originalResource: (s.selector ? LHn(s.selector, e, t, n, void 0, void 0) : 10) > 0 ? (await s.getOriginalResource(e)) ?? void 0 : void 0,
      label: s.label,
      isSCM: s.isSCM,
      visible: s.visible
    })))).filter(this.isQuickDiff);
  }
};
FIa = re([C(0, xa)], FIa);
async function Akk(e, t, n, i) {
  const r = await e.getQuickDiffs(t, n, i);
  return r.length > 0 ? r[0].originalResource : null;
}
Jt(), I(), we(), Ya(), Sn(), b$(), Vn(), cE(), Gc(), ep();
var VZn = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.configurationService = e, this.editorGroupsService = t, this.scmService = n, this.storageService = i, this.layoutService = r, this._repositoryDisposables = new fo(), this._enabledConfig = JW("scm.workingSets.enabled", !1, this.configurationService), this._store.add(aw((s, o) => {
      if (!this._enabledConfig.read(s)) {
        this.storageService.remove("scm.workingSets", 1), this._repositoryDisposables.clearAndDisposeAll();
        return;
      }
      this._workingSets = this._loadWorkingSets(), this.scmService.onDidAddRepository(this._onDidAddRepository, this, o), this.scmService.onDidRemoveRepository(this._onDidRemoveRepository, this, o);
      for (const a of this.scmService.repositories) this._onDidAddRepository(a);
    }));
  }
  _onDidAddRepository(e) {
    const t = new We(),
      n = Os(i => e.provider.historyProvider.read(i)?.historyItemRef.read(i)?.id);
    t.add(Kc(async i => {
      const r = n.read(i);
      if (!r) return;
      const s = oxt(e.provider),
        o = this._workingSets.get(s);
      if (!o) {
        this._workingSets.set(s, {
          currentHistoryItemGroupId: r,
          editorWorkingSets: new Map()
        });
        return;
      }
      o.currentHistoryItemGroupId !== r && (this._saveWorkingSet(s, r, o), await this._restoreWorkingSet(s, r));
    })), this._repositoryDisposables.set(e, t);
  }
  _onDidRemoveRepository(e) {
    this._repositoryDisposables.deleteAndDispose(e);
  }
  _loadWorkingSets() {
    const e = new Map(),
      t = this.storageService.get("scm.workingSets", 1);
    if (!t) return e;
    for (const n of JSON.parse(t)) e.set(n.providerKey, {
      currentHistoryItemGroupId: n.currentHistoryItemGroupId,
      editorWorkingSets: new Map(n.editorWorkingSets)
    });
    return e;
  }
  _saveWorkingSet(e, t, n) {
    const i = n.currentHistoryItemGroupId,
      r = n.editorWorkingSets,
      s = this.editorGroupsService.saveWorkingSet(i);
    this._workingSets.set(e, {
      currentHistoryItemGroupId: t,
      editorWorkingSets: r.set(i, s)
    });
    const o = [];
    for (const [a, {
      currentHistoryItemGroupId: c,
      editorWorkingSets: l
    }] of this._workingSets) o.push({
      providerKey: a,
      currentHistoryItemGroupId: c,
      editorWorkingSets: [...l]
    });
    this.storageService.store("scm.workingSets", JSON.stringify(o), 1, 1);
  }
  async _restoreWorkingSet(e, t) {
    const n = this._workingSets.get(e);
    if (!n) return;
    let i = n.editorWorkingSets.get(t);
    if (!i && this.configurationService.getValue("scm.workingSets.default") === "empty" && (i = "empty"), i) {
      const r = this.layoutService.hasFocus("workbench.parts.panel");
      await this.editorGroupsService.applyWorkingSet(i, {
        preserveFocus: r
      });
    }
  }
  dispose() {
    this._repositoryDisposables.dispose(), super.dispose();
  }
};
VZn.ID = "workbench.contrib.scmWorkingSets", VZn = re([C(0, qt), C(1, ys), C(2, H0), C(3, _n), C(4, Vc)], VZn), Op(), Em(), I(), ut(), Jt(), cw(), zo(), Ct(), ka(), OE(), rf(), us(), UU(), oc(), ni(), Cc(), nt(), ao(), we(), dn(), Sn(), mA(), kd(), Id(), wd(), ob(), QT(), Hp(), Ag(), Ui(), ya(), mm(), Ar(), hh(), Si(), Tm(), Hr(), E$();
var m2m = new Mt("dirtyDiffVisible", !1),
  BIa = class extends MSn {
    constructor(e, t, n, i, r) {
      const s = t.map(p => ({
        provider: p,
        text: p
      }));
      let o = t.indexOf(n);
      o === -1 && (o = 0);
      const a = {
          ...m0e
        },
        c = r.getColorTheme(),
        l = c.getColor(Fh),
        h = c.getColor(DXe)?.makeOpaque(l) ?? l;
      a.selectBackground = h.lighten(.6).toString(), super(null, e, s, o, i, a, {
        ariaLabel: k(9144, null)
      }), this.optionsItems = s;
    }
    setSelection(e) {
      const t = this.optionsItems.findIndex(n => n.provider === e);
      this.select(t);
    }
    getActionContext(e, t) {
      return this.optionsItems[t];
    }
    render(e) {
      super.render(e), this.setFocusable(!0);
    }
  };
BIa = re([C(3, Mv), C(4, Gr)], BIa);
var UIa = class s7a extends dr {
  constructor(t) {
    super(s7a.ID, s7a.LABEL, void 0, void 0), this.callback = t;
  }
  async run(t) {
    return this.callback(t);
  }
};
UIa.ID = "quickDiff.base.switch", UIa.LABEL = k(9145, null);
var Rkk = UIa,
  Mkk = class extends fA {
    runAction(e, t) {
      return e instanceof iv ? e.run(...t) : super.runAction(e, t);
    }
  },
  qZn = class extends dr {
    constructor(e, t, n, i, r) {
      const s = i.lookupKeybinding(t.id),
        o = t.label + (s ? ` (${s.getLabel()})` : "");
      super(t.id, o, n), this.instantiationService = r, this.action = t, this.editor = e;
    }
    run() {
      return Promise.resolve(this.instantiationService.invokeFunction(e => this.action.run(e, this.editor, null)));
    }
  };
qZn = re([C(3, Yr), C(4, wt)], qZn);