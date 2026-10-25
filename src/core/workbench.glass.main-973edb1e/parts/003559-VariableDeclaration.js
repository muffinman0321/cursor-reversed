var gyI = class extends at {
    constructor(t, e) {
      super(), this.repository = t, this.history = e, this._value = "", this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._placeholder = "", this._onDidChangePlaceholder = this._register(new Ze()), this.onDidChangePlaceholder = this._onDidChangePlaceholder.event, this._enabled = !0, this._onDidChangeEnablement = this._register(new Ze()), this.onDidChangeEnablement = this._onDidChangeEnablement.event, this._visible = !0, this._onDidChangeVisibility = this._register(new Ze()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, this._onDidChangeFocus = this._register(new Ze()), this.onDidChangeFocus = this._onDidChangeFocus.event, this._onDidChangeValidationMessage = this._register(new Ze()), this.onDidChangeValidationMessage = this._onDidChangeValidationMessage.event, this._validateInput = () => Promise.resolve(void 0), this._onDidChangeValidateInput = this._register(new Ze()), this.onDidChangeValidateInput = this._onDidChangeValidateInput.event, this.didChangeHistory = !1, this.repository.provider.rootUri ? (this.historyNavigator = e.getHistory(this.repository.provider.label, this.repository.provider.rootUri), this._register(this.history.onWillSaveHistory(n => {
        this.historyNavigator.isAtEnd() && this.saveValue(), this.didChangeHistory && n.historyDidIndeedChange(), this.didChangeHistory = !1;
      }))) : this.historyNavigator = new DPr([""], 100), this._value = this.historyNavigator.current();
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
    set placeholder(t) {
      this._placeholder = t, this._onDidChangePlaceholder.fire(t);
    }
    get enabled() {
      return this._enabled;
    }
    set enabled(t) {
      this._enabled = t, this._onDidChangeEnablement.fire(t);
    }
    get visible() {
      return this._visible;
    }
    set visible(t) {
      this._visible = t, this._onDidChangeVisibility.fire(t);
    }
    setFocus() {
      this._onDidChangeFocus.fire();
    }
    showValidationMessage(t, e) {
      this._onDidChangeValidationMessage.fire({
        message: t,
        type: e
      });
    }
    get validateInput() {
      return this._validateInput;
    }
    set validateInput(t) {
      this._validateInput = t, this._onDidChangeValidateInput.fire();
    }
    setValue(t, e, n) {
      t !== this._value && (e || (this.historyNavigator.replaceLast(this._value), this.historyNavigator.add(t), this.didChangeHistory = !0), this._value = t, this._onDidChange.fire({
        value: t,
        reason: n
      }));
    }
    showNextHistoryValue() {
      if (this.historyNavigator.isAtEnd()) return;
      this.historyNavigator.has(this.value) || (this.saveValue(), this.historyNavigator.resetCursor());
      const t = this.historyNavigator.next();
      this.setValue(t, !0, Eus.HistoryNext);
    }
    showPreviousHistoryValue() {
      this.historyNavigator.isAtEnd() ? this.saveValue() : this.historyNavigator.has(this._value) || (this.saveValue(), this.historyNavigator.resetCursor());
      const t = this.historyNavigator.previous();
      this.setValue(t, !0, Eus.HistoryPrevious);
    }
    saveValue() {
      const t = this.historyNavigator.replaceLast(this._value);
      this.didChangeHistory = this.didChangeHistory || t !== this._value;
    }
  },
  vyI = class {
    constructor(t, e, n, i) {
      this.id = t, this.provider = e, this.disposables = n, this._selected = !1, this._onDidChangeSelection = new Ze(), this.onDidChangeSelection = this._onDidChangeSelection.event, this.input = new gyI(this, i);
    }
    get selected() {
      return this._selected;
    }
    setSelected(t) {
      this._selected !== t && (this._selected = t, this._onDidChangeSelection.fire(t));
    }
    dispose() {
      this.disposables.dispose(), this._onDidChangeSelection.dispose(), this.input.dispose(), this.provider.dispose();
    }
  },
  _yI = class {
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
  _Xc = class {
    constructor(t, e) {
      this.storageService = t, this.workspaceContextService = e, this.disposables = new Pt(), this.histories = new Map(), this._onWillSaveHistory = this.disposables.add(new Ze()), this.onWillSaveHistory = this._onWillSaveHistory.event, this.histories = new Map();
      const n = this.storageService.getObject("scm.history", 1, []);
      for (const [i, r, s] of n) {
        let o = this.histories.get(i);
        o || (o = new od(), this.histories.set(i, o)), o.set(r, new DPr(s, 100));
      }
      this.migrateStorage() && this.saveToStorage(), this.disposables.add(this.storageService.onDidChangeValue(1, "scm.history", this.disposables)(i => {
        if (i.external && i.key === "scm.history") {
          const r = this.storageService.getObject("scm.history", 1, []);
          for (const [s, o, a] of r) {
            const l = this.getHistory(s, o);
            for (const c of ip.reverse(a)) l.prepend(c);
          }
        }
      })), this.disposables.add(this.storageService.onWillSaveState(i => {
        const r = new _yI();
        this._onWillSaveHistory.fire(r), r.didChangeHistory && this.saveToStorage();
      }));
    }
    saveToStorage() {
      const t = [];
      for (const [e, n] of this.histories) for (const [i, r] of n) r.size === 1 && r.current() === "" || t.push([e, i, [...r]]);
      this.storageService.store("scm.history", t, 1, 0);
    }
    getHistory(t, e) {
      let n = this.histories.get(t);
      n || (n = new od(), this.histories.set(t, n));
      let i = n.get(e);
      return i || (i = new DPr([""], 100), n.set(e, i)), i;
    }
    migrateStorage() {
      let t = !1;
      const e = ip.filter(this.storageService.keys(-1, 1), n => n.startsWith("scm/input:"));
      for (const n of e) try {
        const i = JSON.parse(this.storageService.get(n, -1, "")),
          r = /^scm\/input:([^:]+):(.+)$/.exec(n);
        if (!r || !Array.isArray(i?.history) || !Number.isInteger(i?.timestamp)) {
          this.storageService.remove(n, -1);
          continue;
        }
        const [, s, o] = r,
          a = st.file(o);
        if (this.workspaceContextService.getWorkspaceFolder(a)) {
          const l = this.getHistory(s, a);
          for (const c of ip.reverse(i.history)) l.prepend(c);
          t = !0, this.storageService.remove(n, -1);
        }
      } catch {
        this.storageService.remove(n, -1);
      }
      return t;
    }
    dispose() {
      this.disposables.dispose();
    }
  };
_Xc = Ae([F(0, yi), F(1, kr)], _Xc);
var bXc = class extends at {
  constructor(t, e, n, i, r) {
    super(), this.logService = t, this.uriIdentityService = r, this._repositories = new Map(), this._onDidAddProvider = this._register(new Ze()), this.onDidAddRepository = this._onDidAddProvider.event, this._onDidRemoveProvider = this._register(new Ze()), this.onDidRemoveRepository = this._onDidRemoveProvider.event, this._onDidUpdateProvider = this._register(new Ze()), this.onDidUpdateRepository = this._onDidUpdateProvider.event, this.inputHistory = this._register(new _Xc(i, e)), this.providerCount = n.createKey("scm.providerCount", 0), this.historyProviderCount = n.createKey("scm.historyProviderCount", 0);
  }
  get repositories() {
    return this._repositories.values();
  }
  get repositoryCount() {
    return this._repositories.size;
  }
  registerSCMProvider(t) {
    if (this.logService.trace("SCMService#registerSCMProvider"), this._repositories.has(t.id)) throw new Error(`SCM Provider ${t.id} already exists.`);
    const e = new Pt(),
      n = () => Array.from(this._repositories.values()).filter(r => !!r.provider.historyProvider.get()).length;
    e.add(On(() => {
      this._repositories.delete(t.id), this._onDidRemoveProvider.fire(i), this.providerCount.set(this._repositories.size), this.historyProviderCount.set(n());
    }));
    const i = new vyI(t.id, t, e, this.inputHistory);
    return this._repositories.set(t.id, i), e.add(lF(t.historyProvider, () => {
      this.historyProviderCount.set(n());
    })), this.providerCount.set(this._repositories.size), this.historyProviderCount.set(n()), this._onDidAddProvider.fire(i), i;
  }
  getRepository(t) {
    if (typeof t == "string") return this._repositories.get(t);
    if (t.scheme !== Mt.file && t.scheme !== Mt.vscodeRemote) return;
    let e,
      n = Number.POSITIVE_INFINITY;
    for (const i of this.repositories) {
      const r = i.provider.rootUri;
      if (!r) continue;
      const s = this.uriIdentityService.extUri.relativePath(r, t);
      s !== void 0 && !/^\.\./.test(s) && s.length < n && (e = i, n = s.length);
    }
    return e;
  }
};
bXc = Ae([F(0, Ni), F(1, kr), F(2, Dr), F(3, yi), F(4, rh)], bXc), b4(), vs(), E(), Ve(), qt(), gL(), PT(), kt(), E(), ho(), qt(), Ve(), Lt(), RC(), ss(), Vi(), kt(), IW(), gL();
function kNb(t, e) {
  return t.id === e.id;
}
var IQs = class {
  constructor(t, e) {
    this._actions = [], this._secondaryActions = [], this._onDidChangeTitle = new Ze(), this.onDidChangeTitle = this._onDidChangeTitle.event, this.disposables = new Pt(), this.menu = t.createMenu(Nt.SCMTitle, e), this.disposables.add(this.menu), this.menu.onDidChange(this.updateTitleActions, this, this.disposables), this.updateTitleActions();
  }
  get actions() {
    return this._actions;
  }
  get secondaryActions() {
    return this._secondaryActions;
  }
  updateTitleActions() {
    const {
      primary: t,
      secondary: e
    } = znt(this.menu.getActions({
      shouldForwardArgs: !0
    }));
    dm(t, this._actions, kNb) && dm(e, this._secondaryActions, kNb) || (this._actions = t, this._secondaryActions = e, this._onDidChangeTitle.fire());
  }
  dispose() {
    this.disposables.dispose();
  }
};
IQs = Ae([F(0, Db), F(1, Dr)], IQs);
var byI = class {
    constructor(t, e) {
      this.contextKeyService = t, this.menuService = e;
    }
    get resourceFolderMenu() {
      return this._resourceFolderMenu || (this._resourceFolderMenu = this.menuService.createMenu(Nt.SCMResourceFolderContext, this.contextKeyService)), this._resourceFolderMenu;
    }
    getResourceGroupMenu(t) {
      if (typeof t.contextValue > "u") return this.genericResourceGroupMenu || (this.genericResourceGroupMenu = this.menuService.createMenu(Nt.SCMResourceGroupContext, this.contextKeyService)), this.genericResourceGroupMenu;
      this.contextualResourceGroupMenus || (this.contextualResourceGroupMenus = new Map());
      let e = this.contextualResourceGroupMenus.get(t.contextValue);
      if (!e) {
        const n = this.contextKeyService.createOverlay([["scmResourceGroupState", t.contextValue]]),
          i = this.menuService.createMenu(Nt.SCMResourceGroupContext, n);
        e = {
          menu: i,
          dispose() {
            i.dispose();
          }
        }, this.contextualResourceGroupMenus.set(t.contextValue, e);
      }
      return e.menu;
    }
    getResourceMenu(t) {
      if (typeof t.contextValue > "u") return this.genericResourceMenu || (this.genericResourceMenu = this.menuService.createMenu(Nt.SCMResourceContext, this.contextKeyService)), this.genericResourceMenu;
      this.contextualResourceMenus || (this.contextualResourceMenus = new Map());
      let e = this.contextualResourceMenus.get(t.contextValue);
      if (!e) {
        const n = this.contextKeyService.createOverlay([["scmResourceState", t.contextValue]]),
          i = this.menuService.createMenu(Nt.SCMResourceContext, n);
        e = {
          menu: i,
          dispose() {
            i.dispose();
          }
        }, this.contextualResourceMenus.set(t.contextValue, e);
      }
      return e.menu;
    }
    dispose() {
      this.genericResourceGroupMenu?.dispose(), this.genericResourceMenu?.dispose(), this._resourceFolderMenu?.dispose(), this.contextualResourceGroupMenus && (Bc(this.contextualResourceGroupMenus.values()), this.contextualResourceGroupMenus.clear(), this.contextualResourceGroupMenus = void 0), this.contextualResourceMenus && (Bc(this.contextualResourceMenus.values()), this.contextualResourceMenus.clear(), this.contextualResourceMenus = void 0);
    }
  },
  yXc = class {
    constructor(t, e, n, i) {
      this.provider = t, this.menuService = i, this.resourceGroupMenusItems = new Map(), this.disposables = new Pt(), this.contextKeyService = e.createOverlay([["scmProvider", t.contextValue], ["scmProviderRootUri", t.rootUri?.toString()], ["scmProviderHasRootUri", !!t.rootUri]]);
      const r = new EW([Dr, this.contextKeyService]);
      n = n.createChild(r, this.disposables), this.titleMenu = n.createInstance(IQs), this.disposables.add(this.titleMenu), this.repositoryMenu = i.createMenu(Nt.SCMSourceControlInline, this.contextKeyService), this.disposables.add(this.repositoryMenu), t.onDidChangeResourceGroups(this.onDidChangeResourceGroups, this, this.disposables), this.onDidChangeResourceGroups();
    }
    get repositoryContextMenu() {
      return this._repositoryContextMenu || (this._repositoryContextMenu = this.menuService.createMenu(Nt.SCMSourceControl, this.contextKeyService), this.disposables.add(this._repositoryContextMenu)), this._repositoryContextMenu;
    }
    getResourceGroupMenu(t) {
      return this.getOrCreateResourceGroupMenusItem(t).getResourceGroupMenu(t);
    }
    getResourceMenu(t) {
      return this.getOrCreateResourceGroupMenusItem(t.resourceGroup).getResourceMenu(t);
    }
    getResourceFolderMenu(t) {
      return this.getOrCreateResourceGroupMenusItem(t).resourceFolderMenu;
    }
    getOrCreateResourceGroupMenusItem(t) {
      let e = this.resourceGroupMenusItems.get(t);
      if (!e) {
        const n = this.contextKeyService.createOverlay([["scmResourceGroup", t.id], ["multiDiffEditorEnableViewChanges", t.multiDiffEditorEnableViewChanges]]);
        e = new byI(n, this.menuService), this.resourceGroupMenusItems.set(t, e);
      }
      return e;
    }
    onDidChangeResourceGroups() {
      for (const t of this.resourceGroupMenusItems.keys()) this.provider.groups.includes(t) || (this.resourceGroupMenusItems.get(t)?.dispose(), this.resourceGroupMenusItems.delete(t));
    }
    dispose() {
      this.disposables.dispose(), this.resourceGroupMenusItems.forEach(t => t.dispose());
    }
  };
yXc = Ae([F(1, Dr), F(2, _n), F(3, Db)], yXc);
var SXc = class {
  constructor(t, e) {
    this.instantiationService = e, this.disposables = new Pt(), this.repositoryMenuDisposables = new Pt(), this.menus = new Map(), this.titleMenu = e.createInstance(IQs), t.onDidRemoveRepository(this.onDidRemoveRepository, this, this.disposables), this.disposables.add(sn.runAndSubscribe(Gi.onDidChangeMenu, n => {
      if (!(n && !n.has(Nt.SCMTitle))) {
        this.repositoryMenuDisposables.clear();
        for (const i of Gi.getMenuItems(Nt.SCMTitle)) this.repositoryMenuDisposables.add(Gi.appendMenuItem(Nt.SCMSourceControlInline, i));
      }
    }));
  }
  onDidRemoveRepository(t) {
    this.menus.get(t.provider)?.dispose(), this.menus.delete(t.provider);
  }
  getRepositoryMenus(t) {
    let e = this.menus.get(t);
    if (!e) {
      const n = this.instantiationService.createInstance(yXc, t);
      e = {
        menus: n,
        dispose: () => {
          n.dispose(), this.menus.delete(t);
        }
      }, this.menus.set(t, e);
    }
    return e.menus;
  }
  dispose() {
    this.disposables.dispose();
  }
};
SXc = Ae([F(0, OC), F(1, _n)], SXc), Gi.appendMenuItem(Nt.SCMResourceContext, {
  title: D(9140, null),
  submenu: Nt.SCMResourceContextShare,
  group: "45_share",
  order: 3
}), er(), uM(), wr(), eAn(), Rr(), ho(), ur(), Vi(), id(), Qc(), $o(), cd(), Gu(), na(), vs(), Lt(), iS();
function kXc(t) {
  return `${t.contextValue}:${t.label}${t.rootUri ? `:${t.rootUri.toString()}` : ""}`;
}
function wNb(t, e) {
  if (!e.provider.rootUri) return e.provider.label;
  const n = t.getWorkspaceFolder(e.provider.rootUri);
  return n?.uri.toString() === e.provider.rootUri.toString() ? n.name : Ta(e.provider.rootUri);
}
var yyI = {
    RepositorySortKey: new pn("scmRepositorySortKey", "discoveryTime")
  },
  wXc = class {
    constructor(t, e, n, i) {
      this._placeHolder = t, this._autoQuickItemDescription = e, this._quickInputService = n, this._scmViewService = i, this._autoQuickPickItem = {
        label: D(9332, null),
        description: this._autoQuickItemDescription,
        repository: "auto"
      };
    }
    async pickRepository() {
      const t = [this._autoQuickPickItem, {
        type: "separator"
      }];
      return t.push(...this._scmViewService.repositories.map(e => ({
        label: e.provider.name,
        description: e.provider.rootUri?.fsPath,
        iconClass: ni.asClassName(yt.repo),
        repository: e
      }))), this._quickInputService.pick(t, {
        placeHolder: this._placeHolder
      });
    }
  };
wXc = Ae([F(2, Pl), F(3, XPe)], wXc);
var CXc = class {
  constructor(t, e, n, i, r, s, o, a, l) {
    this.scmService = t, this.editorService = n, this.configurationService = s, this.storageService = o, this.workspaceContextService = a, this.didFinishLoading = !1, this.didSelectRepository = !1, this.disposables = new Pt(), this._repositories = [], this._onDidChangeRepositories = new Ze(), this.onDidChangeRepositories = this._onDidChangeRepositories.event, this._onDidSetVisibleRepositories = new Ze(), this.onDidChangeVisibleRepositories = sn.any(this._onDidSetVisibleRepositories.event, sn.debounce(this._onDidChangeRepositories.event, (c, u) => {
      if (!c) return u;
      const d = new Set(c.added),
        h = new Set(c.removed);
      for (const p of u.added) h.has(p) ? h.delete(p) : d.add(p);
      for (const p of u.removed) d.has(p) ? d.delete(p) : h.add(p);
      return {
        added: d,
        removed: h
      };
    }, 0, void 0, void 0, void 0, this.disposables)), this._onDidFocusRepository = new Ze(), this.onDidFocusRepository = this._onDidFocusRepository.event, this.menus = r.createInstance(SXc), this._focusedRepositoryObs = zAe({
      owner: this,
      equalsFn: () => !1
    }, this.onDidFocusRepository, () => this.focusedRepository), this._activeEditorObs = zAe({
      owner: this,
      equalsFn: () => !1
    }, this.editorService.onDidActiveEditorChange, () => this.editorService.activeEditor), this._activeEditorRepositoryObs = int(this, (c, u) => {
      const d = this._activeEditorObs.read(c),
        h = $m.getOriginalUri(d);
      if (!h) return u;
      const p = this.scmService.getRepository(h);
      return p ? Object.create(p) : u;
    }), this._agentEditedRepositoryObs = Sc(this, void 0), this.disposables.add(l.onDidAiEditFile(c => {
      const u = this.scmService.getRepository(c.path);
      u && this._agentEditedRepositoryObs.set(Object.create(u), void 0);
    })), this._activeRepositoryPinnedObs = Sc(this, void 0), this._activeRepositoryObs = hl1(this, [this._activeEditorRepositoryObs, this._focusedRepositoryObs, this._agentEditedRepositoryObs]), this.activeRepository = A8({
      owner: this,
      equalsFn: (c, u) => c?.id === u?.id
    }, c => {
      const u = this._activeRepositoryObs.read(c);
      return this._activeRepositoryPinnedObs.read(c) ?? u;
    });
    try {
      this.previousState = JSON.parse(o.get("scm:view:visibleRepositories", 1, ""));
    } catch {}
    this._repositoriesSortKey = this.previousState?.sortKey ?? this.getViewSortOrder(), this._sortKeyContextKey = yyI.RepositorySortKey.bindTo(e), this._sortKeyContextKey.set(this._repositoriesSortKey), t.onDidAddRepository(this.onDidAddRepository, this, this.disposables), t.onDidRemoveRepository(this.onDidRemoveRepository, this, this.disposables);
    for (const c of t.repositories) this.onDidAddRepository(c);
    o.onWillSaveState(this.onWillSaveState, this, this.disposables), i.onWillStop(() => {
      this.onWillSaveState(), this.didFinishLoading = !1;
    }, this, this.disposables);
  }
  get repositories() {
    return this._repositories.map(t => t.repository);
  }
  get visibleRepositories() {
    return this._repositoriesSortKey === "discoveryTime" ? this._repositories.filter(t => t.selectionIndex !== -1).sort((t, e) => t.selectionIndex - e.selectionIndex).map(t => t.repository) : this._repositories.filter(t => t.selectionIndex !== -1).map(t => t.repository);
  }
  set visibleRepositories(t) {
    const e = new Set(t),
      n = new Set(),
      i = new Set();
    for (const r of this._repositories) !e.has(r.repository) && r.selectionIndex !== -1 && (r.selectionIndex = -1, i.add(r.repository)), e.has(r.repository) && (r.selectionIndex === -1 && n.add(r.repository), r.selectionIndex = t.indexOf(r.repository));
    n.size === 0 && i.size === 0 || (this._onDidSetVisibleRepositories.fire({
      added: n,
      removed: i
    }), this._repositories.find(r => r.focused && r.selectionIndex === -1) && this.focus(this._repositories.find(r => r.selectionIndex !== -1)?.repository));
  }
  get focusedRepository() {
    return this._repositories.find(t => t.focused)?.repository;
  }
  onDidAddRepository(t) {
    this.didFinishLoading || this.eventuallyFinishLoading();
    const e = {
      repository: t,
      discoveryTime: Date.now(),
      focused: !1,
      selectionIndex: -1
    };
    let n = ip.empty();
    if (this.previousState && !this.didFinishLoading) {
      const r = this.previousState.all.indexOf(kXc(t.provider));
      if (r === -1) {
        const s = [];
        this.insertRepositoryView(this._repositories, e), this._repositories.forEach((o, a) => {
          o.selectionIndex === -1 && s.push(o.repository), o.selectionIndex = a;
        }), this._onDidChangeRepositories.fire({
          added: s,
          removed: ip.empty()
        }), this.didSelectRepository = !1;
        return;
      }
      if (this.previousState.visible.indexOf(r) === -1) {
        if (this.didSelectRepository) {
          this.insertRepositoryView(this._repositories, e), this._onDidChangeRepositories.fire({
            added: ip.empty(),
            removed: ip.empty()
          });
          return;
        }
      } else this.didSelectRepository || (n = [...this.visibleRepositories], this._repositories.forEach(s => {
        s.focused = !1, s.selectionIndex = -1;
      }), this.didSelectRepository = !0);
    }
    const i = this.getMaxSelectionIndex();
    this.insertRepositoryView(this._repositories, {
      ...e,
      selectionIndex: i + 1
    }), this._onDidChangeRepositories.fire({
      added: [e.repository],
      removed: n
    }), this._repositories.find(r => r.focused) || this.focus(t);
  }
  onDidRemoveRepository(t) {
    this.didFinishLoading || this.eventuallyFinishLoading();
    const e = this._repositories.findIndex(r => r.repository === t);
    if (e === -1) return;
    let n = ip.empty();
    const i = this._repositories.splice(e, 1);
    this._repositories.length > 0 && this.visibleRepositories.length === 0 && (this._repositories[0].selectionIndex = 0, n = [this._repositories[0].repository]), this._onDidChangeRepositories.fire({
      added: n,
      removed: i.map(r => r.repository)
    }), i.length === 1 && i[0].focused && this.visibleRepositories.length > 0 && this.focus(this.visibleRepositories[0]);
  }
  isVisible(t) {
    return this._repositories.find(e => e.repository === t)?.selectionIndex !== -1;
  }
  toggleVisibility(t, e) {
    if (typeof e > "u") e = !this.isVisible(t);else if (this.isVisible(t) === e) return;
    if (e) this.visibleRepositories = [...this.visibleRepositories, t];else {
      const n = this.visibleRepositories.indexOf(t);
      n > -1 && (this.visibleRepositories = [...this.visibleRepositories.slice(0, n), ...this.visibleRepositories.slice(n + 1)]);
    }
  }
  toggleSortKey(t) {
    this._repositoriesSortKey = t, this._sortKeyContextKey.set(this._repositoriesSortKey), this._repositories.sort(this.compareRepositories.bind(this)), this._onDidChangeRepositories.fire({
      added: ip.empty(),
      removed: ip.empty()
    });
  }
  focus(t) {
    t && !this.isVisible(t) || (this._repositories.forEach(e => e.focused = e.repository === t), this._repositories.find(e => e.focused) && this._onDidFocusRepository.fire(t));
  }
  pinActiveRepository(t) {
    this._activeRepositoryPinnedObs.set(t, void 0);
  }
  compareRepositories(t, e) {
    if (this._repositoriesSortKey === "discoveryTime") return t.discoveryTime - e.discoveryTime;
    if (this._repositoriesSortKey === "path" && t.repository.provider.rootUri && e.repository.provider.rootUri) return tss(t.repository.provider.rootUri.fsPath, e.repository.provider.rootUri.fsPath);
    const n = wNb(this.workspaceContextService, t.repository),
      i = wNb(this.workspaceContextService, e.repository),
      r = yat(n, i);
    return r === 0 && t.repository.provider.rootUri && e.repository.provider.rootUri ? tss(t.repository.provider.rootUri.fsPath, e.repository.provider.rootUri.fsPath) : r;
  }
  getMaxSelectionIndex() {
    return this._repositories.length === 0 ? -1 : Math.max(...this._repositories.map(t => t.selectionIndex));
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
  insertRepositoryView(t, e) {
    const n = q_t(t, e, this.compareRepositories.bind(this));
    t.splice(n < 0 ? ~n : n, 0, e);
  }
  onWillSaveState() {
    if (!this.didFinishLoading) return;
    const t = this.repositories.map(n => kXc(n.provider)),
      e = this.visibleRepositories.map(n => t.indexOf(kXc(n.provider)));
    this.previousState = {
      all: t,
      sortKey: this._repositoriesSortKey,
      visible: e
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
Ae([CZ(5e3)], CXc.prototype, "eventuallyFinishLoading", null), CXc = Ae([F(0, OC), F(1, Dr), F(2, mr), F(3, nd), F(4, _n), F(5, fi), F(6, yi), F(7, kr), F(8, Xb)], CXc), kt(), vot(), nQt(), E(), Ve(), Rr(), qt(), zp();
function SyI(t) {
  return (e, n) => {
    if (e.rootUri && !n.rootUri) return -1;
    if (!e.rootUri && n.rootUri) return 1;
    if (!e.rootUri && !n.rootUri) return 0;
    const i = t2(t, e.rootUri),
      r = t2(t, n.rootUri);
    return i && r ? e.rootUri.fsPath.length - n.rootUri.fsPath.length : i ? -1 : r ? 1 : 0;
  };
}
var TXc = class extends at {
  constructor(t) {
    super(), this.uriIdentityService = t, this.quickDiffProviders = new Set(), this._onDidChangeQuickDiffProviders = this._register(new Ze()), this.onDidChangeQuickDiffProviders = this._onDidChangeQuickDiffProviders.event;
  }
  addQuickDiffProvider(t) {
    return this.quickDiffProviders.add(t), this._onDidChangeQuickDiffProviders.fire(), {
      dispose: () => {
        this.quickDiffProviders.delete(t), this._onDidChangeQuickDiffProviders.fire();
      }
    };
  }
  isQuickDiff(t) {
    return !!t.originalResource && typeof t.label == "string" && typeof t.isSCM == "boolean";
  }
  async getQuickDiffs(t, e = "", n = !1) {
    const i = Array.from(this.quickDiffProviders).filter(s => !s.rootUri || this.uriIdentityService.extUri.isEqualOrParent(t, s.rootUri)).sort(SyI(t));
    return (await Promise.all(i.map(async s => ({
      originalResource: (s.selector ? nzs(s.selector, t, e, n, void 0, void 0) : 10) > 0 ? (await s.getOriginalResource(t)) ?? void 0 : void 0,
      label: s.label,
      isSCM: s.isSCM,
      visible: s.visible
    })))).filter(this.isQuickDiff);
  }
};
TXc = Ae([F(0, rh)], TXc);
async function kyI(t, e, n, i) {
  const r = await t.getQuickDiffs(e, n, i);
  return r.length > 0 ? r[0].originalResource : null;
}
qn(), E(), Ve(), Qc(), ur(), uRe(), er(), gL(), Nd(), Iv();
var nXi = class extends at {
  constructor(t, e, n, i, r) {
    super(), this.configurationService = t, this.editorGroupsService = e, this.scmService = n, this.storageService = i, this.layoutService = r, this._repositoryDisposables = new ua(), this._enabledConfig = cRe("scm.workingSets.enabled", !1, this.configurationService), this._store.add(BI((s, o) => {
      if (!this._enabledConfig.read(s)) {
        this.storageService.remove("scm.workingSets", 1), this._repositoryDisposables.clearAndDisposeAll();
        return;
      }
      this._workingSets = this._loadWorkingSets(), this.scmService.onDidAddRepository(this._onDidAddRepository, this, o), this.scmService.onDidRemoveRepository(this._onDidRemoveRepository, this, o);
      for (const a of this.scmService.repositories) this._onDidAddRepository(a);
    }));
  }
  _onDidAddRepository(t) {
    const e = new Pt(),
      n = ea(i => t.provider.historyProvider.read(i)?.historyItemRef.read(i)?.id);
    e.add(eh(async i => {
      const r = n.read(i);
      if (!r) return;
      const s = awE(t.provider),
        o = this._workingSets.get(s);
      if (!o) {
        this._workingSets.set(s, {
          currentHistoryItemGroupId: r,
          editorWorkingSets: new Map()
        });
        return;
      }
      o.currentHistoryItemGroupId !== r && (this._saveWorkingSet(s, r, o), await this._restoreWorkingSet(s, r));
    })), this._repositoryDisposables.set(t, e);
  }
  _onDidRemoveRepository(t) {
    this._repositoryDisposables.deleteAndDispose(t);
  }
  _loadWorkingSets() {
    const t = new Map(),
      e = this.storageService.get("scm.workingSets", 1);
    if (!e) return t;
    for (const n of JSON.parse(e)) t.set(n.providerKey, {
      currentHistoryItemGroupId: n.currentHistoryItemGroupId,
      editorWorkingSets: new Map(n.editorWorkingSets)
    });
    return t;
  }
  _saveWorkingSet(t, e, n) {
    const i = n.currentHistoryItemGroupId,
      r = n.editorWorkingSets,
      s = this.editorGroupsService.saveWorkingSet(i);
    this._workingSets.set(t, {
      currentHistoryItemGroupId: e,
      editorWorkingSets: r.set(i, s)
    });
    const o = [];
    for (const [a, {
      currentHistoryItemGroupId: l,
      editorWorkingSets: c
    }] of this._workingSets) o.push({
      providerKey: a,
      currentHistoryItemGroupId: l,
      editorWorkingSets: [...c]
    });
    this.storageService.store("scm.workingSets", JSON.stringify(o), 1, 1);
  }
  async _restoreWorkingSet(t, e) {
    const n = this._workingSets.get(t);
    if (!n) return;
    let i = n.editorWorkingSets.get(e);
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
nXi.ID = "workbench.contrib.scmWorkingSets", nXi = Ae([F(0, fi), F(1, wa), F(2, OC), F(3, yi), F(4, Td)], nXi), YT(), g2(), FDn(), E(), Lt(), qn(), B3(), gu(), qt(), wg(), xz(), pM(), jl(), Yve(), Ip(), ss(), Fd(), kt(), nu(), E(), sp(), lf(), _Re(), p2(), Vi(), kt(), sb();
var iXi = class extends RZ {
  constructor(t, e, n, i, r, s, o, a, l) {
    super(t, i.getRawOptions(), n, r, s, o, a, l), this._parentEditor = i, this._overwriteOptions = e, super.updateOptions(this._overwriteOptions), this._register(i.onDidChangeConfiguration(c => this._onParentConfigurationChanged(c)));
  }
  getParentEditor() {
    return this._parentEditor;
  }
  _onParentConfigurationChanged(t) {
    super.updateOptions(this._parentEditor.getRawOptions()), super.updateOptions(this._overwriteOptions);
  }
  updateOptions(t) {
    RY(this._overwriteOptions, t, !0), super.updateOptions(this._overwriteOptions);
  }
};
iXi = Ae([F(4, Dr), F(5, _n), F(6, Xu), F(7, Fx), F(8, Jte)], iXi), FDn(), Ve(), Vi(), ur(), aF(), nQt(), lf(), ug(), hf(), NT(), p2(), Cy(), PT(), Rr(), qc(), RC(), na(), v_(), vs(), pb(), Oa(), A0e(), eic();
var CNb = new pn("dirtyDiffVisible", !1),
  EXc = class extends FJo {
    constructor(t, e, n, i, r) {
      const s = e.map(h => ({
        provider: h,
        text: h
      }));
      let o = e.indexOf(n);
      o === -1 && (o = 0);
      const a = {
          ...Dea
        },
        l = r.getColorTheme(),
        c = l.getColor(Jk),
        d = l.getColor(L8t)?.makeOpaque(c) ?? c;
      a.selectBackground = d.lighten(.6).toString(), super(null, t, s, o, i, a, {
        ariaLabel: D(9144, null)
      }), this.optionsItems = s;
    }
    setSelection(t) {
      const e = this.optionsItems.findIndex(n => n.provider === t);
      this.select(e);
    }
    getActionContext(t, e) {
      return this.optionsItems[e];
    }
    render(t) {
      super.render(t), this.setFocusable(!0);
    }
  };
EXc = Ae([F(3, XN), F(4, Ul)], EXc);
var IXc = class j_u extends rl {
  constructor(e) {
    super(j_u.ID, j_u.LABEL, void 0, void 0), this.callback = e;
  }
  async run(e) {
    return this.callback(e);
  }
};
IXc.ID = "quickDiff.base.switch", IXc.LABEL = D(9145, null);
var wyI = IXc,
  CyI = class extends EY {
    runAction(t, e) {
      return t instanceof cF ? t.run(...e) : super.runAction(t, e);
    }
  },
  rXi = class extends rl {
    constructor(t, e, n, i, r) {
      const s = i.lookupKeybinding(e.id),
        o = e.label + (s ? ` (${s.getLabel()})` : "");
      super(e.id, o, n), this.instantiationService = r, this.action = e, this.editor = t;
    }
    run() {
      return Promise.resolve(this.instantiationService.invokeFunction(t => this.action.run(t, this.editor, null)));
    }
  };
rXi = Ae([F(3, Nl), F(4, _n)], rXi);