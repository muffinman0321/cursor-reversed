var ExtHostTreeViews = class extends Disposable {
    constructor(e, a, n) {
      super(), this._proxy = e, this.commands = a, this.logService = n, this.treeViews = new Map(), this.treeDragAndDropService = new TreeViewsDnDService();
      function t(s) {
        return s && s.$treeViewId && (s.$treeItemHandle || s.$selectedTreeItems || s.$focusedTreeItem);
      }
      a.registerArgumentProcessor({
        processArgument: s => t(s) ? this.convertArgument(s) : Array.isArray(s) && s.length > 0 ? s.map(r => t(r) ? this.convertArgument(r) : r) : s
      });
    }
    registerTreeDataProvider(e, a, n) {
      const t = this.createTreeView(e, {
        treeDataProvider: a
      }, n);
      return {
        dispose: () => t.dispose()
      };
    }
    createTreeView(e, a, n) {
      if (!a || !a.treeDataProvider) throw new Error("Options with treeDataProvider is mandatory");
      const t = a.dragAndDropController?.dropMimeTypes ?? [],
        s = a.dragAndDropController?.dragMimeTypes ?? [],
        r = !!a.dragAndDropController?.handleDrag,
        o = !!a.dragAndDropController?.handleDrop,
        i = this.createExtHostTreeView(e, a, n),
        l = {
          showCollapseAll: !!a.showCollapseAll,
          canSelectMany: !!a.canSelectMany,
          dropMimeTypes: t,
          dragMimeTypes: s,
          hasHandleDrag: r,
          hasHandleDrop: o,
          manuallyManageCheckboxes: !!a.manageCheckboxStateManually
        },
        m = this._proxy.$registerTreeViewDataProvider(e, l),
        d = {
          get onDidCollapseElement() {
            return i.onDidCollapseElement;
          },
          get onDidExpandElement() {
            return i.onDidExpandElement;
          },
          get selection() {
            return i.selectedElements;
          },
          get onDidChangeSelection() {
            return i.onDidChangeSelection;
          },
          get activeItem() {
            return checkProposedApiEnabled(n, "treeViewActiveItem"), i.focusedElement;
          },
          get onDidChangeActiveItem() {
            return checkProposedApiEnabled(n, "treeViewActiveItem"), i.onDidChangeActiveItem;
          },
          get visible() {
            return i.visible;
          },
          get onDidChangeVisibility() {
            return i.onDidChangeVisibility;
          },
          get onDidChangeCheckboxState() {
            return i.onDidChangeCheckboxState;
          },
          get message() {
            return i.message;
          },
          set message(c) {
            isMarkdownString(c) && checkProposedApiEnabled(n, "treeViewMarkdownMessage"), i.message = c;
          },
          get title() {
            return i.title;
          },
          set title(c) {
            i.title = c;
          },
          get description() {
            return i.description;
          },
          set description(c) {
            i.description = c;
          },
          get badge() {
            return i.badge;
          },
          set badge(c) {
            c !== void 0 && ViewBadge.isViewBadge(c) ? i.badge = {
              value: Math.floor(Math.abs(c.value)),
              tooltip: c.tooltip
            } : c === void 0 && (i.badge = void 0);
          },
          reveal: (c, u) => i.reveal(c, u),
          dispose: async () => {
            await m, this.treeViews.get(e) === i && (this.treeViews.delete(e), this._proxy.$disposeTree(e)), this._store.deleteAndLeak(d), markAsDisposed(d), this._store.delete(i);
          }
        };
      return this._register(d), d;
    }
    async $getChildren(e, a) {
      const n = this.treeViews.get(e);
      if (!n) return Promise.reject(new NoTreeViewError(e));
      if (!a) {
        const s = await n.getChildren();
        return s ? [[0, ...s]] : void 0;
      }
      const t = [];
      for (let s = 0; s < a.length; s++) {
        const r = a[s],
          o = await n.getChildren(r);
        o && t.push([s, ...o]);
      }
      return t;
    }
    async $handleDrop(e, a, n, t, s, r, o, i) {
      const l = this.treeViews.get(e);
      if (!l) return Promise.reject(new NoTreeViewError(e));
      const m = DataTransfer2.toDataTransfer(n, async d => (await this._proxy.$resolveDropFileData(e, a, d)).buffer);
      return o === e && i && (await this.addAdditionalTransferItems(m, l, i, s, r)), l.onDrop(m, t, s);
    }
    async addAdditionalTransferItems(e, a, n, t, s) {
      const r = this.treeDragAndDropService.removeDragOperationTransfer(s);
      if (r) (await r)?.forEach((o, i) => {
        o && e.set(i, o);
      });else if (s && a.handleDrag) {
        const o = a.handleDrag(n, e, t);
        this.treeDragAndDropService.addDragOperationTransfer(s, o), await o;
      }
      return e;
    }
    async $handleDrag(e, a, n, t) {
      const s = this.treeViews.get(e);
      if (!s) return Promise.reject(new NoTreeViewError(e));
      const r = await this.addAdditionalTransferItems(new DataTransfer(), s, a, t, n);
      if (!(!r || t.isCancellationRequested)) return DataTransfer2.from(r);
    }
    async $hasResolve(e) {
      const a = this.treeViews.get(e);
      if (!a) throw new NoTreeViewError(e);
      return a.hasResolve;
    }
    $resolve(e, a, n) {
      const t = this.treeViews.get(e);
      if (!t) throw new NoTreeViewError(e);
      return t.resolveTreeItem(a, n);
    }
    $setExpanded(e, a, n) {
      const t = this.treeViews.get(e);
      if (!t) throw new NoTreeViewError(e);
      t.setExpanded(a, n);
    }
    $setSelectionAndFocus(e, a, n) {
      const t = this.treeViews.get(e);
      if (!t) throw new NoTreeViewError(e);
      t.setSelectionAndFocus(a, n);
    }
    $setVisible(e, a) {
      const n = this.treeViews.get(e);
      if (!n) {
        if (!a) return;
        throw new NoTreeViewError(e);
      }
      n.setVisible(a);
    }
    $changeCheckboxState(e, a) {
      const n = this.treeViews.get(e);
      if (!n) throw new NoTreeViewError(e);
      n.setCheckboxState(a);
    }
    createExtHostTreeView(e, a, n) {
      const t = this._register(new ExtHostTreeView(e, a, this._proxy, this.commands.converter, this.logService, n));
      return this.treeViews.set(e, t), t;
    }
    convertArgument(e) {
      const a = this.treeViews.get(e.$treeViewId);
      return a && "$treeItemHandle" in e ? a.getExtensionElement(e.$treeItemHandle) : a && "$focusedTreeItem" in e && e.$focusedTreeItem ? a.focusedElement : null;
    }
  },
  _ExtHostTreeView = class vn extends Disposable {
    constructor(a, n, t, s, r, o) {
      if (super(), this.viewId = a, this.proxy = t, this.commands = s, this.logService = r, this.extension = o, this.roots = void 0, this.elements = new Map(), this.nodes = new Map(), this.childrenFetchTokens = new Map(), this.globalFetchTokenCounter = 0, this._visible = !1, this._selectedHandles = [], this._focusedHandle = void 0, this._onDidExpandElement = this._register(new Emitter()), this.onDidExpandElement = this._onDidExpandElement.event, this._onDidCollapseElement = this._register(new Emitter()), this.onDidCollapseElement = this._onDidCollapseElement.event, this._onDidChangeSelection = this._register(new Emitter()), this.onDidChangeSelection = this._onDidChangeSelection.event, this._onDidChangeActiveItem = this._register(new Emitter()), this.onDidChangeActiveItem = this._onDidChangeActiveItem.event, this._onDidChangeVisibility = this._register(new Emitter()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, this._onDidChangeCheckboxState = this._register(new Emitter()), this.onDidChangeCheckboxState = this._onDidChangeCheckboxState.event, this._onDidChangeData = this._register(new Emitter()), this.refreshPromise = Promise.resolve(), this.refreshQueue = Promise.resolve(), this._message = "", this._title = "", this._refreshCancellationSource = new CancellationTokenSource(), o.contributes && o.contributes.views) for (const d in o.contributes.views) for (const c of o.contributes.views[d]) c.id === a && (this._title = c.name);
      this.dataProvider = n.treeDataProvider, this.dndController = n.dragAndDropController, this.dataProvider.onDidChangeTreeData && this._register(this.dataProvider.onDidChangeTreeData(d => {
        Array.isArray(d) && d.length === 0 || this._onDidChangeData.fire({
          message: !1,
          element: d
        });
      }));
      let i, l;
      const m = Event2.debounce(this._onDidChangeData.event, (d, c) => (d || (d = {
        message: !1,
        elements: []
      }), c.element !== !1 && (i || (i = new Promise(u => l = u), this.refreshPromise = this.refreshPromise.then(() => i)), Array.isArray(c.element) ? d.elements.push(...c.element) : d.elements.push(c.element)), c.message && (d.message = !0), d), 200, !0);
      this._register(m(({
        message: d,
        elements: c
      }) => {
        c.length && (this.refreshQueue = this.refreshQueue.then(() => {
          const u = l;
          return i = null, this.refresh(c).then(() => u());
        })), d && this.proxy.$setMessage(this.viewId, MarkdownString3.fromStrict(this._message) ?? "");
      }));
    }
    get visible() {
      return this._visible;
    }
    get selectedElements() {
      return this._selectedHandles.map(a => this.getExtensionElement(a)).filter(a => !isUndefinedOrNull(a));
    }
    get focusedElement() {
      return this._focusedHandle ? this.getExtensionElement(this._focusedHandle) : void 0;
    }
    async getChildren(a) {
      const n = a ? this.getExtensionElement(a) : void 0;
      if (a && !n) return this.logService.error(`No tree item with id '${a}' found.`), Promise.resolve([]);
      let t = this.getChildrenNodes(a);
      return t || (t = await this.fetchChildrenNodes(n)), t ? t.map(s => s.item) : void 0;
    }
    getExtensionElement(a) {
      return this.elements.get(a);
    }
    reveal(a, n) {
      n = n || {
        select: !0,
        focus: !1
      };
      const t = isUndefinedOrNull(n.select) ? !0 : n.select,
        s = isUndefinedOrNull(n.focus) ? !1 : n.focus,
        r = isUndefinedOrNull(n.expand) ? !1 : n.expand;
      return typeof this.dataProvider.getParent != "function" ? Promise.reject(new Error("Required registered TreeDataProvider to implement 'getParent' method to access 'reveal' method")) : a ? this.refreshPromise.then(() => this.resolveUnknownParentChain(a)).then(o => this.resolveTreeNode(a, o[o.length - 1]).then(i => this.proxy.$reveal(this.viewId, {
        item: i.item,
        parentChain: o.map(l => l.item)
      }, {
        select: t,
        focus: s,
        expand: r
      })), o => this.logService.error(o)) : this.proxy.$reveal(this.viewId, void 0, {
        select: t,
        focus: s,
        expand: r
      });
    }
    get message() {
      return this._message;
    }
    set message(a) {
      this._message = a, this._onDidChangeData.fire({
        message: !0,
        element: !1
      });
    }
    get title() {
      return this._title;
    }
    set title(a) {
      this._title = a, this.proxy.$setTitle(this.viewId, a, this._description);
    }
    get description() {
      return this._description;
    }
    set description(a) {
      this._description = a, this.proxy.$setTitle(this.viewId, this._title, a);
    }
    get badge() {
      return this._badge;
    }
    set badge(a) {
      this._badge?.value === a?.value && this._badge?.tooltip === a?.tooltip || (this._badge = ViewBadge2.from(a), this.proxy.$setBadge(this.viewId, a));
    }
    setExpanded(a, n) {
      const t = this.getExtensionElement(a);
      t && (n ? this._onDidExpandElement.fire(Object.freeze({
        element: t
      })) : this._onDidCollapseElement.fire(Object.freeze({
        element: t
      })));
    }
    setSelectionAndFocus(a, n) {
      const t = !equals(this._selectedHandles, a);
      this._selectedHandles = a;
      const s = this._focusedHandle !== n;
      this._focusedHandle = n, t && this._onDidChangeSelection.fire(Object.freeze({
        selection: this.selectedElements
      })), s && this._onDidChangeActiveItem.fire(Object.freeze({
        activeItem: this.focusedElement
      }));
    }
    setVisible(a) {
      a !== this._visible && (this._visible = a, this._onDidChangeVisibility.fire(Object.freeze({
        visible: this._visible
      })));
    }
    async setCheckboxState(a) {
      const n = (await Promise.all(a.map(async t => {
        const s = this.getExtensionElement(t.treeItemHandle);
        return s ? {
          extensionItem: s,
          treeItem: await this.dataProvider.getTreeItem(s),
          newState: t.newState ? TreeItemCheckboxState.Checked : TreeItemCheckboxState.Unchecked
        } : Promise.resolve(void 0);
      }))).filter(t => t !== void 0);
      n.forEach(t => {
        t.treeItem.checkboxState = t.newState ? TreeItemCheckboxState.Checked : TreeItemCheckboxState.Unchecked;
      }), this._onDidChangeCheckboxState.fire({
        items: n.map(t => [t.extensionItem, t.newState])
      });
    }
    async handleDrag(a, n, t) {
      const s = [];
      for (const r of a) {
        const o = this.getExtensionElement(r);
        o && s.push(o);
      }
      if (!(!this.dndController?.handleDrag || s.length === 0)) return await this.dndController.handleDrag(s, n, t), n;
    }
    get hasHandleDrag() {
      return !!this.dndController?.handleDrag;
    }
    async onDrop(a, n, t) {
      const s = n ? this.getExtensionElement(n) : void 0;
      if (!(!s && n || !this.dndController?.handleDrop)) return asPromise(() => this.dndController?.handleDrop ? this.dndController.handleDrop(s, a, t) : void 0);
    }
    get hasResolve() {
      return !!this.dataProvider.resolveTreeItem;
    }
    async resolveTreeItem(a, n) {
      if (!this.dataProvider.resolveTreeItem) return;
      const t = this.elements.get(a);
      if (t) {
        const s = this.nodes.get(t);
        if (s) {
          const r = (await this.dataProvider.resolveTreeItem(s.extensionItem, t, n)) ?? s.extensionItem;
          return this.validateTreeItem(r), s.item.tooltip = this.getTooltip(r.tooltip), s.item.command = this.getCommand(s.disposableStore, r.command), s.item;
        }
      }
    }
    resolveUnknownParentChain(a) {
      return this.resolveParent(a).then(n => n ? this.resolveUnknownParentChain(n).then(t => this.resolveTreeNode(n, t[t.length - 1]).then(s => (t.push(s), t))) : Promise.resolve([]));
    }
    resolveParent(a) {
      const n = this.nodes.get(a);
      return n ? Promise.resolve(n.parent ? this.elements.get(n.parent.item.handle) : void 0) : asPromise(() => this.dataProvider.getParent(a));
    }
    resolveTreeNode(a, n) {
      const t = this.nodes.get(a);
      return t ? Promise.resolve(t) : asPromise(() => this.dataProvider.getTreeItem(a)).then(s => this.createHandle(a, s, n, !0)).then(s => this.getChildren(n ? n.item.handle : void 0).then(() => {
        const r = this.getExtensionElement(s);
        if (r) {
          const o = this.nodes.get(r);
          if (o) return Promise.resolve(o);
        }
        throw new Error(`Cannot resolve tree item for element ${s} from extension ${this.extension.identifier.value}`);
      }));
    }
    getChildrenNodes(a) {
      if (a) {
        let n;
        if (typeof a == "string") {
          const t = this.getExtensionElement(a);
          n = t ? this.nodes.get(t) : void 0;
        } else n = a;
        return n && n.children || void 0;
      }
      return this.roots;
    }
    getFetchKey(a) {
      return a ?? vn.ROOT_FETCH_KEY;
    }
    async fetchChildrenNodes(a) {
      this.clearChildren(a);
      const n = this.getFetchKey(a),
        t = ++this.globalFetchTokenCounter;
      this.childrenFetchTokens.set(n, t);
      const s = new CancellationTokenSource(this._refreshCancellationSource.token);
      try {
        const r = await this.dataProvider.getChildren(a);
        if (this.childrenFetchTokens.get(n) !== t) return;
        const o = a ? this.nodes.get(a) : void 0;
        if (s.token.isCancellationRequested) return;
        const i = coalesce(r || []),
          l = await Promise.all(coalesce(i).map(d => this.dataProvider.getTreeItem(d)));
        if (this.childrenFetchTokens.get(n) !== t || s.token.isCancellationRequested) return;
        const m = l.map((d, c) => d ? this.createAndRegisterTreeNode(i[c], d, o) : null);
        return this.childrenFetchTokens.get(n) !== t ? void 0 : coalesce(m);
      } finally {
        s.dispose();
      }
    }
    refresh(a) {
      if (a.some(t => !t)) return this._refreshCancellationSource.dispose(!0), this._refreshCancellationSource = new CancellationTokenSource(), this.clearAll(), this.proxy.$refresh(this.viewId);
      {
        const t = this.getHandlesToRefresh(a);
        if (t.length) return this.refreshHandles(t);
      }
      return Promise.resolve(void 0);
    }
    getHandlesToRefresh(a) {
      const n = new Set(),
        t = a.map(r => this.nodes.get(r));
      for (const r of t) if (r && !n.has(r.item.handle)) {
        let o = r;
        for (; o && o.parent && t.findIndex(i => o && o.parent && i && i.item.handle === o.parent.item.handle) === -1;) {
          const i = this.elements.get(o.parent.item.handle);
          o = i ? this.nodes.get(i) : void 0;
        }
        o && !o.parent && n.add(r.item.handle);
      }
      const s = [];
      return n.forEach(r => {
        const o = this.elements.get(r);
        if (o) {
          const i = this.nodes.get(o);
          i && (!i.parent || !n.has(i.parent.item.handle)) && s.push(r);
        }
      }), s;
    }
    refreshHandles(a) {
      const n = {};
      return Promise.all(a.map(t => this.refreshNode(t).then(s => {
        s && (n[t] = s.item);
      }))).then(() => Object.keys(n).length ? this.proxy.$refresh(this.viewId, n) : void 0);
    }
    refreshNode(a) {
      const n = this.getExtensionElement(a);
      if (n) {
        const t = this.nodes.get(n);
        if (t) return this.clearChildren(n), asPromise(() => this.dataProvider.getTreeItem(n)).then(s => {
          if (s) {
            const r = this.createTreeNode(n, s, t.parent);
            return this.updateNodeCache(n, r, t, t.parent), t.dispose(), r;
          }
          return null;
        });
      }
      return Promise.resolve(null);
    }
    createAndRegisterTreeNode(a, n, t) {
      const s = n.id ? `${vn.ID_HANDLE_PREFIX}/${n.id}` : void 0;
      if (s) {
        const o = this.elements.get(s);
        if (o) {
          const i = this.nodes.get(o);
          if (o !== a && this.nodes.delete(o), i) {
            const l = this.createTreeNode(a, n, t);
            return this.updateNodeCache(a, l, i, t), i.dispose(), l;
          }
        }
      }
      const r = this.createTreeNode(a, n, t);
      return this.addNodeToCache(a, r), this.addNodeToParentCache(r, t), r;
    }
    getTooltip(a) {
      return MarkdownString2.isMarkdownString(a) ? MarkdownString3.from(a) : a;
    }
    getCommand(a, n) {
      return n ? {
        ...this.commands.toInternal(n, a),
        originalId: n.command
      } : void 0;
    }
    getCheckbox(a) {
      if (a.checkboxState === void 0) return;
      let n, t, s;
      return typeof a.checkboxState == "number" ? n = a.checkboxState : (n = a.checkboxState.state, t = a.checkboxState.tooltip, s = a.checkboxState.accessibilityInformation), {
        isChecked: n === TreeItemCheckboxState.Checked,
        tooltip: t,
        accessibilityInformation: s
      };
    }
    validateTreeItem(a) {
      if (!TreeItem.isTreeItem(a, this.extension)) throw new Error(`Extension ${this.extension.identifier.value} has provided an invalid tree item.`);
    }
    createTreeNode(a, n, t) {
      this.validateTreeItem(n);
      const s = new DisposableStore(),
        r = this.createHandle(a, n, t),
        o = this.getLightIconPath(n);
      return {
        item: {
          handle: r,
          parentHandle: t ? t.item.handle : void 0,
          label: toTreeItemLabel(n.label, this.extension),
          description: n.description,
          resourceUri: n.resourceUri,
          tooltip: this.getTooltip(n.tooltip),
          command: this.getCommand(s, n.command),
          contextValue: n.contextValue,
          icon: o,
          iconDark: this.getDarkIconPath(n) || o,
          themeIcon: this.getThemeIcon(n),
          collapsibleState: isUndefinedOrNull(n.collapsibleState) ? TreeItemCollapsibleState.None : n.collapsibleState,
          accessibilityInformation: n.accessibilityInformation,
          checkbox: this.getCheckbox(n)
        },
        extensionItem: n,
        parent: t,
        children: void 0,
        disposableStore: s,
        dispose() {
          s.dispose();
        }
      };
    }
    getThemeIcon(a) {
      return a.iconPath instanceof ThemeIcon2 ? a.iconPath : void 0;
    }
    createHandle(a, {
      id: n,
      label: t,
      resourceUri: s
    }, r, o) {
      if (n) return `${vn.ID_HANDLE_PREFIX}/${n}`;
      const i = toTreeItemLabel(t, this.extension),
        l = r ? r.item.handle : vn.LABEL_HANDLE_PREFIX;
      let m = "";
      i && (isMarkdownString(i.label) ? m = i.label.value : m = i.label);
      let d = m || (s ? basename2(s) : "");
      d = d.indexOf("/") !== -1 ? d.replace("/", "//") : d;
      const c = this.nodes.has(a) ? this.nodes.get(a).item.handle : void 0,
        u = this.getChildrenNodes(r) || [];
      let _,
        T = 0;
      do {
        if (_ = `${l}/${T}:${d}`, o || !this.elements.has(_) || c === _) break;
        T++;
      } while (T <= u.length);
      return _;
    }
    getLightIconPath(a) {
      if (a.iconPath && !(a.iconPath instanceof ThemeIcon2)) return typeof a.iconPath == "string" || URI.isUri(a.iconPath) ? this.getIconPath(a.iconPath) : this.getIconPath(a.iconPath.light);
    }
    getDarkIconPath(a) {
      if (a.iconPath && !(a.iconPath instanceof ThemeIcon2) && a.iconPath.dark) return this.getIconPath(a.iconPath.dark);
    }
    getIconPath(a) {
      return URI.isUri(a) ? a : URI.file(a);
    }
    addNodeToCache(a, n) {
      this.elements.set(n.item.handle, a), this.nodes.set(a, n);
    }
    updateNodeCache(a, n, t, s) {
      this.elements.delete(n.item.handle), this.nodes.delete(a), n.item.handle !== t.item.handle && this.elements.delete(t.item.handle), this.addNodeToCache(a, n);
      const r = this.getChildrenNodes(s) || [],
        o = r.filter(i => i.item.handle === t.item.handle)[0];
      o && r.splice(r.indexOf(o), 1, n);
    }
    addNodeToParentCache(a, n) {
      n ? (n.children || (n.children = []), n.children.push(a)) : (this.roots || (this.roots = []), this.roots.push(a));
    }
    clearChildren(a) {
      if (a) {
        const n = this.nodes.get(a);
        if (n) {
          if (n.children) for (const t of n.children) {
            const s = this.elements.get(t.item.handle);
            s && this.clear(s);
          }
          n.children = void 0;
        }
      } else this.clearAll();
    }
    clear(a) {
      const n = this.nodes.get(a);
      if (n) {
        if (n.children) for (const t of n.children) {
          const s = this.elements.get(t.item.handle);
          s && this.clear(s);
        }
        this.nodes.delete(a), this.elements.delete(n.item.handle), n.dispose();
      }
    }
    clearAll() {
      this.roots = void 0, this.elements.clear(), this.nodes.forEach(a => a.dispose()), this.nodes.clear(), this.childrenFetchTokens.clear();
    }
    dispose() {
      super.dispose(), this._refreshCancellationSource.dispose(), this.clearAll();
    }
  };
_ExtHostTreeView.LABEL_HANDLE_PREFIX = "0", _ExtHostTreeView.ID_HANDLE_PREFIX = "1", _ExtHostTreeView.ROOT_FETCH_KEY = Symbol("extHostTreeViewRoot");
var ExtHostTreeView = _ExtHostTreeView,
  _ExtHostUriOpeners = class Fs {
    constructor(a) {
      this._openers = new Map(), this._proxy = a.getProxy(MainContext.MainThreadUriOpeners);
    }
    registerExternalUriOpener(a, n, t, s) {
      if (this._openers.has(n)) throw new Error(`Opener with id '${n}' already registered`);
      const r = s.schemes.find(o => !Fs.supportedSchemes.has(o));
      if (r) throw new Error(`Scheme '${r}' is not supported. Only http and https are currently supported.`);
      return this._openers.set(n, t), this._proxy.$registerUriOpener(n, s.schemes, a, s.label), toDisposable(() => {
        this._openers.delete(n), this._proxy.$unregisterUriOpener(n);
      });
    }
    async $canOpenUri(a, n, t) {
      const s = this._openers.get(a);
      if (!s) throw new Error(`Unknown opener with id: ${a}`);
      const r = URI.revive(n);
      return s.canOpenExternalUri(r, t);
    }
    async $openUri(a, n, t) {
      const s = this._openers.get(a);
      if (!s) throw new Error(`Unknown opener id: '${a}'`);
      return s.openExternalUri(URI.revive(n.resolvedUri), {
        sourceUri: URI.revive(n.sourceUri)
      }, t);
    }
  };
_ExtHostUriOpeners.supportedSchemes = new Set([Schemas.http, Schemas.https]);
var ExtHostUriOpeners = _ExtHostUriOpeners,
  _ExtHostUrls = class qs {
    constructor(a) {
      this.handles = new ExtensionIdentifierSet(), this.handlers = new Map(), this._proxy = a.getProxy(MainContext.MainThreadUrls);
    }
    registerUriHandler(a, n) {
      const t = a.identifier;
      if (this.handles.has(t)) throw new Error(`Protocol handler already registered for extension ${t}`);
      const s = qs.HandlePool++;
      return this.handles.add(t), this.handlers.set(s, n), this._proxy.$registerUriHandler(s, t, a.displayName || a.name), toDisposable(() => {
        this.handles.delete(t), this.handlers.delete(s), this._proxy.$unregisterUriHandler(s);
      });
    }
    $handleExternalUri(a, n) {
      const t = this.handlers.get(a);
      if (!t) return Promise.resolve(void 0);
      try {
        t.handleUri(URI.revive(n));
      } catch (s) {
        onUnexpectedError(s);
      }
      return Promise.resolve(void 0);
    }
    async createAppUri(a) {
      return URI.revive(await this._proxy.$createAppUri(a));
    }
  };
_ExtHostUrls.HandlePool = 0;
var ExtHostUrls = _ExtHostUrls,
  ExtHostWebviewPanel = class extends Disposable {
    constructor(e, a, n, t) {
      super(), this.#o = void 0, this.#l = !0, this.#d = !1, this.#u = this._register(new Emitter()), this.onDidDispose = this.#u.event, this.#c = this._register(new Emitter()), this.onDidChangeViewState = this.#c.event, this.#e = e, this.#a = a, this.#t = n, this.#n = t.viewType, this.#r = t.panelOptions, this.#o = t.viewColumn, this.#s = t.title, this.#m = t.active;
    }
    #e;
    #a;
    #n;
    #t;
    #r;
    #s;
    #i;
    #o;
    #l;
    #m;
    #d;
    #u;
    #c;
    dispose() {
      this.#d || (this.#d = !0, this.#u.fire(), this.#a.$disposeWebview(this.#e), this.#t.dispose(), super.dispose());
    }
    get webview() {
      return this.assertNotDisposed(), this.#t;
    }
    get viewType() {
      return this.assertNotDisposed(), this.#n;
    }
    get title() {
      return this.assertNotDisposed(), this.#s;
    }
    set title(e) {
      this.assertNotDisposed(), this.#s !== e && (this.#s = e, this.#a.$setTitle(this.#e, e));
    }
    get iconPath() {
      return this.assertNotDisposed(), this.#i;
    }
    set iconPath(e) {
      this.assertNotDisposed(), this.#i !== e && (this.#i = e, URI.isUri(e) ? this.#a.$setIconPath(this.#e, {
        light: e,
        dark: e
      }) : this.#a.$setIconPath(this.#e, e));
    }
    get options() {
      return this.#r;
    }
    get viewColumn() {
      if (this.assertNotDisposed(), !(typeof this.#o == "number" && this.#o < 0)) return this.#o;
    }
    get active() {
      return this.assertNotDisposed(), this.#m;
    }
    get visible() {
      return this.assertNotDisposed(), this.#l;
    }
    _updateViewState(e) {
      this.#d || (this.active !== e.active || this.visible !== e.visible || this.viewColumn !== e.viewColumn) && (this.#m = e.active, this.#l = e.visible, this.#o = e.viewColumn, this.#c.fire({
        webviewPanel: this
      }));
    }
    reveal(e, a) {
      this.assertNotDisposed(), this.#a.$reveal(this.#e, {
        viewColumn: typeof e > "u" ? void 0 : ViewColumn2.from(e),
        preserveFocus: !!a
      });
    }
    assertNotDisposed() {
      if (this.#d) throw new Error("Webview is disposed");
    }
  },
  ExtHostWebviewPanels = class Hs extends Disposable {
    constructor(a, n, t) {
      super(), this.webviews = n, this.workspace = t, this._webviewPanels = new Map(), this._serializers = new Map(), this._proxy = a.getProxy(MainContext.MainThreadWebviewPanels);
    }
    static newHandle() {
      return generateUuid();
    }
    dispose() {
      super.dispose(), this._webviewPanels.forEach(a => a.dispose()), this._webviewPanels.clear();
    }
    createWebviewPanel(a, n, t, s, r = {}) {
      const o = typeof s == "object" ? s.viewColumn : s,
        i = {
          viewColumn: ViewColumn2.from(o),
          preserveFocus: typeof s == "object" && !!s.preserveFocus
        },
        l = shouldSerializeBuffersForPostMessage(a),
        m = Hs.newHandle();
      this._proxy.$createWebviewPanel(toExtensionData(a), m, n, {
        title: t,
        panelOptions: serializeWebviewPanelOptions(r),
        webviewOptions: serializeWebviewOptions(a, this.workspace, r),
        serializeBuffersForPostMessage: l
      }, i);
      const d = this.webviews.createNewWebview(m, r, a);
      return this.createNewWebviewPanel(m, n, t, o, r, d, !0);
    }
    $onDidChangeWebviewPanelViewStates(a) {
      const n = Object.keys(a);
      n.sort((t, s) => {
        const r = a[t],
          o = a[s];
        return r.active ? 1 : o.active ? -1 : +r.visible - +o.visible;
      });
      for (const t of n) {
        const s = this.getWebviewPanel(t);
        if (!s) continue;
        const r = a[t];
        s._updateViewState({
          active: r.active,
          visible: r.visible,
          viewColumn: ViewColumn2.to(r.position)
        });
      }
    }
    async $onDidDisposeWebviewPanel(a) {
      this.getWebviewPanel(a)?.dispose(), this._webviewPanels.delete(a), this.webviews.deleteWebview(a);
    }
    registerWebviewPanelSerializer(a, n, t) {
      if (this._serializers.has(n)) throw new Error(`Serializer for '${n}' already registered`);
      return this._serializers.set(n, {
        serializer: t,
        extension: a
      }), this._proxy.$registerSerializer(n, {
        serializeBuffersForPostMessage: shouldSerializeBuffersForPostMessage(a)
      }), new Disposable2(() => {
        this._serializers.delete(n), this._proxy.$unregisterSerializer(n);
      });
    }
    async $deserializeWebviewPanel(a, n, t, s) {
      const r = this._serializers.get(n);
      if (!r) throw new Error(`No serializer found for '${n}'`);
      const {
          serializer: o,
          extension: i
        } = r,
        l = this.webviews.createNewWebview(a, t.webviewOptions, i),
        m = this.createNewWebviewPanel(a, n, t.title, s, t.panelOptions, l, t.active);
      await o.deserializeWebviewPanel(m, t.state);
    }
    createNewWebviewPanel(a, n, t, s, r, o, i) {
      const l = new ExtHostWebviewPanel(a, this._proxy, o, {
        viewType: n,
        title: t,
        viewColumn: s,
        panelOptions: r,
        active: i
      });
      return this._webviewPanels.set(a, l), l;
    }
    getWebviewPanel(a) {
      return this._webviewPanels.get(a);
    }
  };
function serializeWebviewPanelOptions(e) {
  return {
    enableFindWidget: e.enableFindWidget,
    retainContextWhenHidden: e.retainContextWhenHidden
  };
}
var ExtHostWebviewView = class extends Disposable {
    constructor(e, a, n, t, s, r) {
      super(), this.#r = !1, this.#m = this._register(new Emitter()), this.onDidChangeVisibility = this.#m.event, this.#d = this._register(new Emitter()), this.onDidDispose = this.#d.event, this.#n = n, this.#i = t, this.#e = e, this.#a = a, this.#t = s, this.#s = r;
    }
    #e;
    #a;
    #n;
    #t;
    #r;
    #s;
    #i;
    #o;
    #l;
    dispose() {
      this.#r || (this.#r = !0, this.#d.fire(), this.#t.dispose(), super.dispose());
    }
    #m;
    #d;
    get title() {
      return this.assertNotDisposed(), this.#i;
    }
    set title(e) {
      this.assertNotDisposed(), this.#i !== e && (this.#i = e, this.#a.$setWebviewViewTitle(this.#e, e));
    }
    get description() {
      return this.assertNotDisposed(), this.#o;
    }
    set description(e) {
      this.assertNotDisposed(), this.#o !== e && (this.#o = e, this.#a.$setWebviewViewDescription(this.#e, e));
    }
    get visible() {
      return this.#s;
    }
    get webview() {
      return this.#t;
    }
    get viewType() {
      return this.#n;
    }
    _setVisible(e) {
      e === this.#s || this.#r || (this.#s = e, this.#m.fire());
    }
    get badge() {
      return this.assertNotDisposed(), this.#l;
    }
    set badge(e) {
      this.assertNotDisposed(), !(e?.value === this.#l?.value && e?.tooltip === this.#l?.tooltip) && (this.#l = ViewBadge2.from(e), this.#a.$setWebviewViewBadge(this.#e, e));
    }
    show(e) {
      this.assertNotDisposed(), this.#a.$show(this.#e, !!e);
    }
    assertNotDisposed() {
      if (this.#r) throw new Error("Webview is disposed");
    }
  },
  ExtHostWebviewViews = class {
    constructor(e, a) {
      this._extHostWebview = a, this._viewProviders = new Map(), this._webviewViews = new Map(), this._proxy = e.getProxy(MainContext.MainThreadWebviewViews);
    }
    registerWebviewViewProvider(e, a, n, t) {
      if (this._viewProviders.has(a)) throw new Error(`View provider for '${a}' already registered`);
      return this._viewProviders.set(a, {
        provider: n,
        extension: e
      }), this._proxy.$registerWebviewViewProvider(toExtensionData(e), a, {
        retainContextWhenHidden: t?.retainContextWhenHidden,
        serializeBuffersForPostMessage: shouldSerializeBuffersForPostMessage(e)
      }), new Disposable2(() => {
        this._viewProviders.delete(a), this._proxy.$unregisterWebviewViewProvider(a);
      });
    }
    async $resolveWebviewView(e, a, n, t, s) {
      const r = this._viewProviders.get(a);
      if (!r) throw new Error(`No view provider found for '${a}'`);
      const {
          provider: o,
          extension: i
        } = r,
        l = this._extHostWebview.createNewWebview(e, {}, i),
        m = new ExtHostWebviewView(e, this._proxy, a, n, l, !0);
      this._webviewViews.set(e, m), await o.resolveWebviewView(m, {
        state: t
      }, s);
    }
    async $onDidChangeWebviewViewVisibility(e, a) {
      this.getWebviewView(e)._setVisible(a);
    }
    async $disposeWebviewView(e) {
      const a = this.getWebviewView(e);
      this._webviewViews.delete(e), a.dispose(), this._extHostWebview.deleteWebview(e);
    }
    getWebviewView(e) {
      const a = this._webviewViews.get(e);
      if (!a) throw new Error("No webview found");
      return a;
    }
  },
  cursorAgentExecExtensionId = new ExtensionIdentifier("anysphere.cursor-agent-exec"),
  cursorAgentHostExtensionId = new ExtensionIdentifier("anysphere.cursor-agent-host"),
  cursorRetrievalExtensionId = new ExtensionIdentifier("anysphere.cursor-retrieval");
function checkCursorAgentHostRuntimeAccess(e, a, n) {
  if (checkProposedApiEnabled(e, "cursorAgentHost"), !e.isBuiltin || !ExtensionIdentifier.equals(e.identifier, a)) throw new Error(`${n} is only available to ${a.value}`);
}
var COALESCED_COMMANDS = new Set(["setContext"]);
function createExtensionScopedCaptureException(e) {
  return a => captureException2(a, {
    tags: {
      extension_id: e.identifier.value,
      extension_version: e.version
    }
  });
}