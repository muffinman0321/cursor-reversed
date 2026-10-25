var ZIa = class extends KI {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b) {
    super({
      ...e,
      titleMenuId: Le.SCMTitle
    }, c, u, g, f, p, h, v, l, b), this.commandService = t, this.editorService = n, this.menuService = i, this.scmService = r, this.scmViewService = s, this.storageService = o, this.uriIdentityService = a, this._onDidChangeViewMode = this._register(new be()), this.onDidChangeViewMode = this._onDidChangeViewMode.event, this._onDidChangeViewSortKey = this._register(new be()), this.onDidChangeViewSortKey = this._onDidChangeViewSortKey.event, this.items = new fo(), this.visibilityDisposables = new We(), this.treeOperationSequencer = new see(), this.revealResourceThrottler = new LW(), this.updateChildrenThrottler = new LW(), this._pendingUpdateRepositories = new Set(), this._updateChildrenScheduler = this._register(new sc(() => this._flushScheduledUpdateChildren(), 100)), this.disposables = new We(), this._viewMode = this.getViewMode(), this._viewSortKey = this.getViewSortKey(), this.viewModeContextKey = V0.SCMViewMode.bindTo(f), this.viewModeContextKey.set(this._viewMode), this.viewSortKeyContextKey = V0.SCMViewSortKey.bindTo(f), this.viewSortKeyContextKey.set(this.viewSortKey), this.areAllRepositoriesCollapsedContextKey = V0.SCMViewAreAllRepositoriesCollapsed.bindTo(f), this.isAnyRepositoryCollapsibleContextKey = V0.SCMViewIsAnyRepositoryCollapsible.bindTo(f), this.scmProviderContextKey = V0.SCMProvider.bindTo(f), this.scmProviderRootUriContextKey = V0.SCMProviderRootUri.bindTo(f), this.scmProviderHasRootUriContextKey = V0.SCMProviderHasRootUri.bindTo(f), this._onDidLayout = this._register(new be()), this.layoutCache = {
      height: void 0,
      width: void 0,
      onDidChange: this._onDidLayout.event
    }, this.storageService.onDidChangeValue(1, void 0, this.disposables)(y => {
      switch (y.key) {
        case "scm.viewMode":
          this.viewMode = this.getViewMode();
          break;
        case "scm.viewSortKey":
          this.viewSortKey = this.getViewSortKey();
          break;
      }
    }, this, this.disposables), this.storageService.onWillSaveState(y => {
      this.viewMode = this.getViewMode(), this.viewSortKey = this.getViewSortKey(), this.storeTreeViewState();
    }, this, this.disposables), It.any(this.scmService.onDidAddRepository, this.scmService.onDidRemoveRepository)(() => this._onDidChangeViewWelcomeState.fire(), this, this.disposables), this.disposables.add(this.revealResourceThrottler), this.disposables.add(this.updateChildrenThrottler);
  }
  get viewMode() {
    return this._viewMode;
  }
  set viewMode(e) {
    this._viewMode !== e && (this._viewMode = e, this.viewSortKey = this.getViewSortKey(), this.updateChildren(), this.onDidActiveEditorChange(), this._onDidChangeViewMode.fire(e), this.viewModeContextKey.set(e), this.updateIndentStyles(this.themeService.getFileIconTheme()), this.storageService.store("scm.viewMode", e, 1, 0));
  }
  get viewSortKey() {
    return this._viewSortKey;
  }
  set viewSortKey(e) {
    this._viewSortKey !== e && (this._viewSortKey = e, this.updateChildren(), this.viewSortKeyContextKey.set(e), this._onDidChangeViewSortKey.fire(e), this._viewMode === k7.List && this.storageService.store("scm.viewSortKey", e, 1, 0));
  }
  layoutBody(e = this.layoutCache.height, t = this.layoutCache.width) {
    e !== void 0 && (t !== void 0 && super.layoutBody(e, t), this.layoutCache.height = e, this.layoutCache.width = t, this._onDidLayout.fire(), this.treeContainer.style.height = `${e}px`, this.tree.layout(e, t));
  }
  renderBody(e) {
    super.renderBody(e), this.treeContainer = Ze(e, ze(".scm-view.show-file-icons")), this.treeContainer.classList.add("file-icon-themable-tree"), this.treeContainer.classList.add("show-file-icons");
    const t = () => this.treeContainer.classList.toggle("show-actions", this.configurationService.getValue("scm.alwaysShowActions"));
    It.filter(this.configurationService.onDidChangeConfiguration, r => r.affectsConfiguration("scm.alwaysShowActions"), this.disposables)(t, this, this.disposables), t();
    const n = () => {
      const r = this.configurationService.getValue("scm.providerCountBadge");
      this.treeContainer.classList.toggle("hide-provider-counts", r === "hidden"), this.treeContainer.classList.toggle("auto-provider-counts", r === "auto");
    };
    It.filter(this.configurationService.onDidChangeConfiguration, r => r.affectsConfiguration("scm.providerCountBadge"), this.disposables)(n, this, this.disposables), n();
    const i = this.loadTreeViewState();
    this.createTree(this.treeContainer, i), this.onDidChangeBodyVisibility(async r => {
      r ? this.treeOperationSequencer.queue(async () => {
        await this.tree.setInput(this.scmViewService, i), It.filter(this.configurationService.onDidChangeConfiguration, s => s.affectsConfiguration("scm.alwaysShowRepositories"), this.visibilityDisposables)(() => {
          this.updateActions(), this.updateChildren();
        }, this, this.visibilityDisposables), It.filter(this.configurationService.onDidChangeConfiguration, s => s.affectsConfiguration("scm.inputMinLineCount") || s.affectsConfiguration("scm.inputMaxLineCount") || s.affectsConfiguration("scm.showActionButton"), this.visibilityDisposables)(() => this.updateChildren(), this, this.visibilityDisposables), this.editorService.onDidActiveEditorChange(this.onDidActiveEditorChange, this, this.visibilityDisposables), this.scmViewService.onDidChangeVisibleRepositories(this.onDidChangeVisibleRepositories, this, this.visibilityDisposables), this.onDidChangeVisibleRepositories({
          added: this.scmViewService.visibleRepositories,
          removed: ba.empty()
        }), typeof this.treeScrollTop == "number" && (this.tree.scrollTop = this.treeScrollTop, this.treeScrollTop = void 0), this.updateRepositoryCollapseAllContextKeys();
      }) : (this.visibilityDisposables.clear(), this.onDidChangeVisibleRepositories({
        added: ba.empty(),
        removed: [...this.items.keys()]
      }), this.treeScrollTop = this.tree.scrollTop, this.updateRepositoryCollapseAllContextKeys());
    }, this, this.disposables), this.disposables.add(this.instantiationService.createInstance(qIa)), this.themeService.onDidFileIconThemeChange(this.updateIndentStyles, this, this.disposables), this.updateIndentStyles(this.themeService.getFileIconTheme());
  }
  createTree(e, t) {
    const n = ze(".scm-overflow-widgets-container.monaco-editor");
    this.inputRenderer = this.instantiationService.createInstance(DFe, this.layoutCache, n, (o, a) => {
      try {
        this.tree.updateElementHeight(o, a);
      } catch {}
    }), this.actionButtonRenderer = this.instantiationService.createInstance(jct), this.listLabels = this.instantiationService.createInstance(CH, {
      onDidChangeVisibility: this.onDidChangeBodyVisibility
    }), this.disposables.add(this.listLabels);
    const i = new T2m(() => this.getSelectedResources());
    i.onWillRun(() => this.tree.domFocus(), this, this.disposables), this.disposables.add(i);
    const r = this.instantiationService.createInstance(GIa, () => this.viewMode);
    this.disposables.add(r);
    const s = JW("scm.compactFolders", !0, this.configurationService);
    this.tree = this.instantiationService.createInstance(_vt, "SCM Tree Repo", e, new uwk(this.inputRenderer), new dwk(), [this.inputRenderer, this.actionButtonRenderer, this.instantiationService.createInstance(Gct, Le.SCMTitle, m_r(this.instantiationService)), this.instantiationService.createInstance(Frn, m_r(this.instantiationService), i), this.disposables.add(this.instantiationService.createInstance(Brn, () => this.viewMode, this.listLabels, m_r(this.instantiationService), i))], r, {
      horizontalScrolling: !1,
      setRowLineHeight: !1,
      transformOptimization: !1,
      filter: new hwk(),
      dnd: new lwk(this.instantiationService),
      identityProvider: new pwk(),
      sorter: new owk(() => this.viewMode, () => this.viewSortKey),
      keyboardNavigationLabelProvider: this.instantiationService.createInstance(jIa, () => this.viewMode),
      overrideStyles: this.getLocationBasedColors().listOverrideStyles,
      compressionEnabled: s.get(),
      collapseByDefault: o => swk(o, t, this.scmViewService.visibleRepositories.length, this.scmViewService.focusedRepository),
      accessibilityProvider: this.instantiationService.createInstance(VIa)
    }), this.disposables.add(this.tree), this.tree.onDidOpen(this.open, this, this.disposables), this.tree.onContextMenu(this.onListContextMenu, this, this.disposables), this.tree.onDidScroll(this.inputRenderer.clearValidation, this.inputRenderer, this.disposables), It.filter(this.tree.onDidChangeCollapseState, o => n7(o.node.element?.element), this.disposables)(this.updateRepositoryCollapseAllContextKeys, this, this.disposables), this.disposables.add(Kc(o => {
      this.tree.updateOptions({
        compressionEnabled: s.read(o)
      });
    })), Ze(e, n);
  }
  async open(e) {
    if (e.element) {
      if (n7(e.element)) {
        this.scmViewService.focus(e.element);
        return;
      } else if (wIe(e.element)) {
        this.scmViewService.focus(e.element.repository);
        const t = this.inputRenderer.getRenderedInputWidget(e.element);
        if (t) {
          t.focus(), this.tree.setFocus([], e.browserEvent);
          const n = this.tree.getSelection();
          n.length === 1 && n[0] === e.element && setTimeout(() => this.tree.setSelection([]));
        }
        return;
      } else if (uOe(e.element)) {
        this.scmViewService.focus(e.element.repository), this.actionButtonRenderer.focusActionButton(e.element), this.tree.setFocus([], e.browserEvent);
        return;
      } else if (DH(e.element)) {
        const t = e.element.provider,
          n = ba.find(this.scmService.repositories, i => i.provider === t);
        n && this.scmViewService.focus(n);
        return;
      } else if (lSe(e.element)) {
        if (e.element.command?.id === Bye || e.element.command?.id === QEe) {
          if (s$c(e.browserEvent) && e.browserEvent.button === 1) {
            const i = e.element.resourceGroup,
              r = `${i.provider.label}: ${i.label}`;
            await C2m.openMultiFileDiffEditor(this.editorService, r, i.provider.rootUri, i.id, {
              ...e.editorOptions,
              viewState: {
                revealData: {
                  resource: {
                    original: e.element.multiDiffEditorOriginalUri,
                    modified: e.element.multiDiffEditorModifiedUri
                  }
                }
              },
              preserveFocus: !0
            });
          } else await this.commandService.executeCommand(e.element.command.id, ...(e.element.command.arguments || []), e);
        } else if (await e.element.open(!!e.editorOptions.preserveFocus), e.editorOptions.pinned) {
          const i = this.editorService.activeEditorPane;
          i?.group.pinEditor(i.input);
        }
        const t = e.element.resourceGroup.provider,
          n = ba.find(this.scmService.repositories, i => i.provider === t);
        n && this.scmViewService.focus(n);
      } else if (vot(e.element)) {
        const t = e.element.context.provider,
          n = ba.find(this.scmService.repositories, i => i.provider === t);
        n && this.scmViewService.focus(n);
        return;
      }
    } else return;
  }
  onDidActiveEditorChange() {
    if (!this.configurationService.getValue("scm.autoReveal")) return;
    const e = Cd.getOriginalUri(this.editorService.activeEditor, {
      supportSideBySide: Qd.PRIMARY
    });
    e && (this.tree.getFocus().some(t => lSe(t) && this.uriIdentityService.extUri.isEqual(t.sourceUri, e)) && this.tree.getSelection().some(t => lSe(t) && this.uriIdentityService.extUri.isEqual(t.sourceUri, e)) || this.revealResourceThrottler.queue(() => this.treeOperationSequencer.queue(async () => {
      for (const t of this.scmViewService.visibleRepositories) if (this.items.get(t)) for (let i = t.provider.groups.length - 1; i >= 0; i--) {
        const r = t.provider.groups[i],
          s = this.viewMode === k7.Tree ? r.resourceTree.getNode(e)?.element : r.resources.find(o => this.uriIdentityService.extUri.isEqual(o.sourceUri, e));
        if (s) {
          await this.tree.expandTo(s), this.tree.reveal(s), this.tree.setSelection([s]), this.tree.setFocus([s]);
          return;
        }
      }
    })));
  }
  onDidChangeVisibleRepositories({
    added: e,
    removed: t
  }) {
    for (const n of e) {
      const i = new We();
      i.add(Kc(o => {
        n.provider.actionButton.read(o), this.updateChildren(n);
      })), i.add(n.input.onDidChangeVisibility(() => this.updateChildren(n))), i.add(n.provider.onDidChangeResourceGroups(() => this.updateChildren(n)));
      const r = i.add(new fo()),
        s = () => {
          for (const [o] of r) n.provider.groups.includes(o) || r.deleteAndDispose(o);
          for (const o of n.provider.groups) if (!r.has(o)) {
            const a = new We();
            a.add(o.onDidChange(() => this.updateChildren(n))), a.add(o.onDidChangeResources(() => this.scheduleUpdateChildren(n))), r.set(o, a);
          }
        };
      i.add(n.provider.onDidChangeResourceGroups(s)), s(), this.items.set(n, i);
    }
    for (const n of t) this.items.deleteAndDispose(n);
    this.updateChildren(), this.onDidActiveEditorChange();
  }
  onListContextMenu(e) {
    if (!e.element) {
      const o = this.menuService.getMenuActions(vje.ViewSort, this.contextKeyService),
        a = yse(o);
      return this.contextMenuService.showContextMenu({
        getAnchor: () => e.anchor,
        getActions: () => a,
        onHide: () => {}
      });
    }
    const t = e.element;
    let n = t,
      i = [];
    const r = new We();
    let s = new T2m(() => this.getSelectedResources());
    if (r.add(s), n7(t)) {
      const a = this.scmViewService.menus.getRepositoryMenus(t.provider).repositoryContextMenu;
      n = t.provider, s = new w2m(() => this.getSelectedRepositories()), r.add(s), i = vJt(a);
    } else if (!(wIe(t) || uOe(t))) {
      if (DH(t)) {
        const a = this.scmViewService.menus.getRepositoryMenus(t.provider).getResourceGroupMenu(t);
        i = vJt(a);
      } else if (lSe(t)) {
        const a = this.scmViewService.menus.getRepositoryMenus(t.resourceGroup.provider).getResourceMenu(t);
        i = vJt(a);
      } else if (vot(t)) if (t.element) {
        const a = this.scmViewService.menus.getRepositoryMenus(t.element.resourceGroup.provider).getResourceMenu(t.element);
        i = vJt(a);
      } else {
        const a = this.scmViewService.menus.getRepositoryMenus(t.context.provider).getResourceFolderMenu(t.context);
        i = vJt(a);
      }
    }
    r.add(s.onWillRun(() => this.tree.domFocus())), this.contextMenuService.showContextMenu({
      actionRunner: s,
      getAnchor: () => e.anchor,
      getActions: () => i,
      getActionsContext: () => n,
      onHide: () => r.dispose()
    });
  }
  getSelectedRepositories() {
    const e = this.tree.getFocus().filter(n => !!n && n7(n)),
      t = this.tree.getSelection().filter(n => !!n && n7(n));
    return Array.from(new Set([...e, ...t]));
  }
  getSelectedResources() {
    return this.tree.getSelection().filter(e => DH(e) || lSe(e) || vot(e));
  }
  getViewMode() {
    let e = this.configurationService.getValue("scm.defaultViewMode") === "list" ? k7.List : k7.Tree;
    const t = this.storageService.get("scm.viewMode", 1);
    return typeof t == "string" && (e = t), e;
  }
  getViewSortKey() {
    if (this._viewMode === k7.Tree) return gje.Path;
    let e;
    switch (this.configurationService.getValue("scm.defaultViewSortKey")) {
      case "name":
        e = gje.Name;
        break;
      case "status":
        e = gje.Status;
        break;
      default:
        e = gje.Path;
        break;
    }
    const n = this.storageService.get("scm.viewSortKey", 1);
    return typeof n == "string" && (e = n), e;
  }
  loadTreeViewState() {
    const e = this.storageService.get("scm.viewState2", 1);
    if (e) try {
      return JSON.parse(e);
    } catch {
      return;
    }
  }
  storeTreeViewState() {
    this.tree && this.storageService.store("scm.viewState2", JSON.stringify(this.tree.getViewState()), 1, 1);
  }
  scheduleUpdateChildren(e) {
    this._pendingUpdateRepositories.add(e), this._updateChildrenScheduler.isScheduled() || this._updateChildrenScheduler.schedule();
  }
  _flushScheduledUpdateChildren() {
    const e = [...this._pendingUpdateRepositories];
    this._pendingUpdateRepositories.clear(), e.length === 1 ? this.updateChildren(e[0]) : e.length > 1 && this.updateChildren();
  }
  updateChildren(e) {
    this.updateChildrenThrottler.queue(() => this.treeOperationSequencer.queue(async () => {
      const t = this.inputRenderer.getFocusedInput();
      e && this.tree.hasNode(e) ? await this.tree.updateChildren(e) : await this.tree.updateChildren(void 0), t && this.inputRenderer.getRenderedInputWidget(t)?.focus(), this.updateScmProviderContextKeys(), this.updateRepositoryCollapseAllContextKeys();
    }));
  }
  updateIndentStyles(e) {
    this.treeContainer.classList.toggle("list-view-mode", this.viewMode === k7.List), this.treeContainer.classList.toggle("tree-view-mode", this.viewMode === k7.Tree), this.treeContainer.classList.toggle("align-icons-and-twisties", this.viewMode === k7.List && e.hasFileIcons || e.hasFileIcons && !e.hasFolderIcons), this.treeContainer.classList.toggle("hide-arrows", this.viewMode === k7.Tree && e.hidesExplorerArrows === !0);
  }
  updateScmProviderContextKeys() {
    if (!this.configurationService.getValue("scm.alwaysShowRepositories") && this.items.size === 1) {
      const t = ba.first(this.items.keys()).provider;
      this.scmProviderContextKey.set(t.contextValue), this.scmProviderRootUriContextKey.set(t.rootUri?.toString()), this.scmProviderHasRootUriContextKey.set(!!t.rootUri);
    } else this.scmProviderContextKey.set(void 0), this.scmProviderRootUriContextKey.set(void 0), this.scmProviderHasRootUriContextKey.set(!1);
  }
  updateRepositoryCollapseAllContextKeys() {
    if (!this.isBodyVisible() || this.items.size === 1) {
      this.isAnyRepositoryCollapsibleContextKey.set(!1), this.areAllRepositoriesCollapsedContextKey.set(!1);
      return;
    }
    this.isAnyRepositoryCollapsibleContextKey.set(this.scmViewService.visibleRepositories.some(e => this.tree.hasNode(e) && this.tree.isCollapsible(e))), this.areAllRepositoriesCollapsedContextKey.set(this.scmViewService.visibleRepositories.every(e => this.tree.hasNode(e) && (!this.tree.isCollapsible(e) || this.tree.isCollapsed(e))));
  }
  collapseAllRepositories() {
    for (const e of this.scmViewService.visibleRepositories) this.tree.isCollapsible(e) && this.tree.collapse(e);
  }
  expandAllRepositories() {
    for (const e of this.scmViewService.visibleRepositories) this.tree.isCollapsible(e) && this.tree.expand(e);
  }
  focusPreviousInput() {
    this.treeOperationSequencer.queue(() => this.focusInput(-1));
  }
  focusNextInput() {
    this.treeOperationSequencer.queue(() => this.focusInput(1));
  }
  async focusInput(e) {
    if (!this.scmViewService.focusedRepository || this.scmViewService.visibleRepositories.length === 0) return;
    let t = this.scmViewService.focusedRepository.input;
    const n = this.scmViewService.visibleRepositories;
    if (!(n.length === 1 && this.inputRenderer.getRenderedInputWidget(t)?.hasFocus() === !0)) {
      if (n.length > 1 && this.inputRenderer.getRenderedInputWidget(t)?.hasFocus() === !0) {
        const i = n.indexOf(this.scmViewService.focusedRepository),
          r = vgt(i + e, n.length);
        t = n[r].input;
      }
      await this.tree.expandTo(t), this.tree.reveal(t), this.inputRenderer.getRenderedInputWidget(t)?.focus();
    }
  }
  focusPreviousResourceGroup() {
    this.treeOperationSequencer.queue(() => this.focusResourceGroup(-1));
  }
  focusNextResourceGroup() {
    this.treeOperationSequencer.queue(() => this.focusResourceGroup(1));
  }
  async focusResourceGroup(e) {
    if (!this.scmViewService.focusedRepository || this.scmViewService.visibleRepositories.length === 0) return;
    const t = yD(this.tree.getHTMLElement()),
      n = this.scmViewService.focusedRepository.provider.groups,
      i = this.tree.getFocus().find(o => DH(o)),
      r = t && i ? n.indexOf(i) : -1;
    let s;
    if (r === -1) {
      for (const o of n) if (this.tree.hasNode(o)) {
        s = o;
        break;
      }
    } else {
      let o = vgt(r + e, n.length);
      for (; o !== r;) {
        if (this.tree.hasNode(n[o])) {
          s = n[o];
          break;
        }
        o = vgt(o + e, n.length);
      }
    }
    s && (await this.tree.expandTo(s), this.tree.reveal(s), this.tree.setSelection([s]), this.tree.setFocus([s]), this.tree.domFocus());
  }
  shouldShowWelcome() {
    return this.scmService.repositoryCount === 0;
  }
  getActionsContext() {
    return this.scmViewService.visibleRepositories.length === 1 ? this.scmViewService.visibleRepositories[0].provider : void 0;
  }
  focus() {
    super.focus(), this.treeOperationSequencer.queue(() => new Promise(e => {
      if (this.isExpanded()) {
        if (this.tree.getFocus().length === 0) for (const t of this.scmViewService.visibleRepositories) {
          const n = this.inputRenderer.getRenderedInputWidget(t.input);
          if (n) {
            n.focus(), e();
            return;
          }
        }
        this.tree.domFocus(), e();
      }
    }));
  }
  dispose() {
    this.visibilityDisposables.dispose(), this.disposables.dispose(), this.items.dispose(), super.dispose();
  }
};
ZIa = re([C(1, Wn), C(2, hn), C(3, hu), C(4, H0), C(5, O8), C(6, _n), C(7, xa), C(8, Yr), C(9, Gr), C(10, Jo), C(11, wt), C(12, ah), C(13, qt), C(14, Tn), C(15, zs), C(16, _a)], ZIa);
var Iwk = class {
  constructor(e, t, n, i) {
    this.container = e, this.contextMenuService = t, this.commandService = n, this.notificationService = i, this.disposables = new on();
  }
  dispose() {
    this.disposables?.dispose();
  }
  setButton(e) {
    if (this.clear(), !!e) {
      if (e.secondaryCommands?.length) {
        const t = [];
        for (let n = 0; n < e.secondaryCommands.length; n++) {
          const i = e.secondaryCommands[n];
          for (const r of i) t.push(uh({
            id: r.id,
            label: r.title,
            enabled: !0,
            run: async () => {
              await this.executeCommand(r.id, ...(r.arguments || []));
            }
          }));
          i.length && t.push(new Jc());
        }
        t.pop(), this.button = new tHn(this.container, {
          actions: t,
          addPrimaryActionToDropdown: !1,
          contextMenuProvider: this.contextMenuService,
          title: e.command.tooltip,
          supportIcons: !0,
          ...RI
        });
      } else this.button = new Kx(this.container, {
        supportIcons: !0,
        supportShortLabel: !!e.command.shortTitle,
        title: e.command.tooltip,
        ...RI
      });
      this.button.enabled = e.enabled, this.button.label = e.command.title, this.button instanceof Kx && e.command.shortTitle && (this.button.labelShort = e.command.shortTitle), this.button.onDidClick(async () => await this.executeCommand(e.command.id, ...(e.command.arguments || [])), null, this.disposables.value), this.disposables.value.add(this.button);
    }
  }
  focus() {
    this.button?.focus();
  }
  clear() {
    this.disposables.value = new We(), this.button = void 0, Hd(this.container);
  }
  async executeCommand(e, ...t) {
    try {
      await this.commandService.executeCommand(e, ...t);
    } catch (n) {
      this.notificationService.error(n);
    }
  }
};
s0m(".scm-view .scm-editor-container"), OE(), tc(), Ct(), Ag(), mA(), b$(), Ls(), Lp(), Ff(), Vn(), mc(), Dfe(), mm(), Ks(), di(), $i(), wo(), qyp(), I1(), Rpr();
var x2m = "workbench.scm.action.graph.pickRepository",
  A2m = "workbench.scm.action.graph.pickHistoryItemRefs",
  xwk = class extends TM {
    constructor(e, t, n) {
      super(null, t, {
        ...n,
        icon: !1,
        label: !0
      }), this._repository = e;
    }
    updateLabel() {
      if (this.options.label && this.label) {
        this.label.classList.add("scm-graph-repository-picker");
        const e = ze(".icon");
        e.classList.add(...Ft.asClassNameArray(Oe.repo));
        const t = ze(".name");
        t.textContent = this._repository.provider.name, Cp(this.label, e, t);
      }
    }
    getTooltip() {
      return this._repository.provider.name;
    }
  },
  Awk = class extends TM {
    constructor(e, t, n, i) {
      super(null, n, {
        ...i,
        icon: !1,
        label: !0
      }), this._repository = e, this._historyItemsFilter = t;
    }
    updateLabel() {
      if (this.options.label && this.label) {
        this.label.classList.add("scm-graph-history-item-picker");
        const e = ze(".icon");
        e.classList.add(...Ft.asClassNameArray(Oe.gitBranch));
        const t = ze(".name");
        this._historyItemsFilter === "all" ? t.textContent = k(9278, null) : this._historyItemsFilter === "auto" ? t.textContent = k(9279, null) : this._historyItemsFilter.length === 1 ? t.textContent = this._historyItemsFilter[0].name : t.textContent = k(9280, null, this._historyItemsFilter.length), Cp(this.label, e, t);
      }
    }
    getTooltip() {
      if (this._historyItemsFilter === "all") return k(9281, null);
      if (this._historyItemsFilter === "auto") {
        const e = this._repository.provider.historyProvider.get();
        return [e?.historyItemRef.get()?.name, e?.historyItemRemoteRef.get()?.name, e?.historyItemBaseRef.get()?.name].filter(t => !!t).join(", ");
      } else return this._historyItemsFilter.length === 1 ? this._historyItemsFilter[0].name : this._historyItemsFilter.map(e => e.name).join(", ");
    }
  };
Ye(class extends Rm {
  constructor() {
    super({
      id: x2m,
      title: k(9282, null),
      viewId: c$e,
      f1: !1,
      menu: {
        id: Le.SCMHistoryTitle,
        when: he.and(he.has("scm.providerCount"), he.greater("scm.providerCount", 1)),
        group: "navigation",
        order: 0
      }
    });
  }
  async runInView(e, t) {
    t.pickRepository();
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: A2m,
      title: k(9283, null),
      icon: Oe.gitBranch,
      viewId: c$e,
      precondition: V0.SCMHistoryItemCount.notEqualsTo(0),
      f1: !1,
      menu: {
        id: Le.SCMHistoryTitle,
        group: "navigation",
        order: 1
      }
    });
  }
  async runInView(e, t) {
    t.pickHistoryItemRef();
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: "workbench.scm.action.graph.revealCurrentHistoryItem",
      title: k(9284, null),
      icon: Oe.target,
      viewId: c$e,
      precondition: he.and(V0.SCMHistoryItemCount.notEqualsTo(0), V0.SCMCurrentHistoryItemRefInFilter.isEqualTo(!0)),
      f1: !1,
      menu: {
        id: Le.SCMHistoryTitle,
        group: "navigation",
        order: 2
      }
    });
  }
  async runInView(e, t) {
    t.revealCurrentHistoryItem();
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: "workbench.scm.action.graph.refresh",
      title: k(9285, null),
      viewId: c$e,
      f1: !1,
      icon: Oe.refresh,
      menu: {
        id: Le.SCMHistoryTitle,
        group: "navigation",
        order: 1e3
      }
    });
  }
  async runInView(e, t) {
    t.refresh();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.scm.action.graph.viewChanges",
      title: k(9286, null),
      f1: !1,
      menu: [{
        id: Le.SCMHistoryItemContext,
        when: he.equals("config.multiDiffEditor.experimental.enabled", !0),
        group: "0_view",
        order: 1
      }]
    });
  }
  async run(e, t, ...n) {
    const i = e.get(Wn);
    if (!t || n.length === 0) return;
    const r = n[0],
      s = n[n.length - 1],
      o = t.historyProvider.get();
    if (n.length > 1) {
      const g = await o?.resolveHistoryItemRefsCommonAncestor([r.id, s.id]);
      if (!g || g !== r.id && g !== s.id) return;
    }
    const a = s.parentIds.length > 0 ? s.parentIds[0] : void 0,
      c = await o?.provideHistoryItemChanges(r.id, a);
    if (!c?.length) return;
    const l = n.length === 1 ? m5p(r) : k(9287, null, s.displayId ?? s.id, r.displayId ?? r.id),
      u = t.rootUri,
      h = u ? u.path : t.label,
      p = Ae.from({
        scheme: "scm-history-item",
        path: `${h}/${a}..${r.id}`
      }, !0);
    i.executeCommand("_workbench.openMultiDiffEditor", {
      title: l,
      multiDiffSourceUri: p,
      resources: c
    });
  }
});
function R2m(e, t) {
  return {
    commitId: e.id,
    commitParentId: e.parentIds[0],
    displayId: e.displayId,
    subject: e.subject,
    message: e.message,
    author: e.author,
    authorEmail: e.authorEmail,
    timestamp: e.timestamp,
    statistics: e.statistics,
    repoRoot: t
  };
}
Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.scm.action.graph.openInCursorBlame",
      title: k(9288, null),
      f1: !1,
      menu: [{
        id: Le.SCMHistoryItemContext,
        group: "0_view",
        order: 2
      }]
    });
  }
  async run(e, t, ...n) {
    if (!e.get(zr).checkFeatureGate("cursor_blame", {
      disableExposureLog: !1
    }) || !e.get(kw).isCursorBlameEnabledForTeam()) return;
    const s = e.get(hn),
      o = e.get(wt);
    if (!t || n.length === 0) return;
    const a = n[0],
      {
        CursorBlameEditorInput: c
      } = await Promise.resolve().then(() => (Mpr(), ZHo)),
      l = o.createInstance(c, R2m(a, xpr(t.rootUri)));
    await s.openEditor(l, {
      pinned: !0
    });
  }
});