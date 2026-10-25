var Pmt = class extends pe {
    constructor(e, n, a) {
      super(), this._proxy = e, this.commands = n, this.logService = a, this.treeViews = new Map(), this.treeDragAndDropService = new Omt();
      function r(s) {
        return s && s.$treeViewId && (s.$treeItemHandle || s.$selectedTreeItems || s.$focusedTreeItem);
      }
      n.registerArgumentProcessor({
        processArgument: s => r(s) ? this.convertArgument(s) : Array.isArray(s) && s.length > 0 ? s.map(o => r(o) ? this.convertArgument(o) : o) : s
      });
    }
    registerTreeDataProvider(e, n, a) {
      const r = this.createTreeView(e, {
        treeDataProvider: n
      }, a);
      return {
        dispose: () => r.dispose()
      };
    }
    createTreeView(e, n, a) {
      if (!n || !n.treeDataProvider) throw new Error("Options with treeDataProvider is mandatory");
      const r = n.dragAndDropController?.dropMimeTypes ?? [],
        s = n.dragAndDropController?.dragMimeTypes ?? [],
        o = !!n.dragAndDropController?.handleDrag,
        i = !!n.dragAndDropController?.handleDrop,
        l = this.createExtHostTreeView(e, n, a),
        m = {
          showCollapseAll: !!n.showCollapseAll,
          canSelectMany: !!n.canSelectMany,
          dropMimeTypes: r,
          dragMimeTypes: s,
          hasHandleDrag: o,
          hasHandleDrop: i,
          manuallyManageCheckboxes: !!n.manageCheckboxStateManually
        },
        d = this._proxy.$registerTreeViewDataProvider(e, m),
        u = {
          get onDidCollapseElement() {
            return l.onDidCollapseElement;
          },
          get onDidExpandElement() {
            return l.onDidExpandElement;
          },
          get selection() {
            return l.selectedElements;
          },
          get onDidChangeSelection() {
            return l.onDidChangeSelection;
          },
          get activeItem() {
            return Q(a, "treeViewActiveItem"), l.focusedElement;
          },
          get onDidChangeActiveItem() {
            return Q(a, "treeViewActiveItem"), l.onDidChangeActiveItem;
          },
          get visible() {
            return l.visible;
          },
          get onDidChangeVisibility() {
            return l.onDidChangeVisibility;
          },
          get onDidChangeCheckboxState() {
            return l.onDidChangeCheckboxState;
          },
          get message() {
            return l.message;
          },
          set message(p) {
            Oi(p) && Q(a, "treeViewMarkdownMessage"), l.message = p;
          },
          get title() {
            return l.title;
          },
          set title(p) {
            l.title = p;
          },
          get description() {
            return l.description;
          },
          set description(p) {
            l.description = p;
          },
          get badge() {
            return l.badge;
          },
          set badge(p) {
            p !== void 0 && IO.isViewBadge(p) ? l.badge = {
              value: Math.floor(Math.abs(p.value)),
              tooltip: p.tooltip
            } : p === void 0 && (l.badge = void 0);
          },
          reveal: (p, _) => l.reveal(p, _),
          dispose: async () => {
            await d, this.treeViews.get(e) === l && (this.treeViews.delete(e), this._proxy.$disposeTree(e)), this._store.deleteAndLeak(u), Pl(u), this._store.delete(l);
          }
        };
      return this._register(u), u;
    }
    async $getChildren(e, n) {
      const a = this.treeViews.get(e);
      if (!a) return Promise.reject(new ni(e));
      if (!n) {
        const s = await a.getChildren();
        return s ? [[0, ...s]] : void 0;
      }
      const r = [];
      for (let s = 0; s < n.length; s++) {
        const o = n[s],
          i = await a.getChildren(o);
        i && r.push([s, ...i]);
      }
      return r;
    }
    async $handleDrop(e, n, a, r, s, o, i, l) {
      const m = this.treeViews.get(e);
      if (!m) return Promise.reject(new ni(e));
      const d = xd.toDataTransfer(a, async u => (await this._proxy.$resolveDropFileData(e, n, u)).buffer);
      return i === e && l && (await this.addAdditionalTransferItems(d, m, l, s, o)), m.onDrop(d, r, s);
    }
    async addAdditionalTransferItems(e, n, a, r, s) {
      const o = this.treeDragAndDropService.removeDragOperationTransfer(s);
      if (o) (await o)?.forEach((i, l) => {
        i && e.set(l, i);
      });else if (s && n.handleDrag) {
        const i = n.handleDrag(a, e, r);
        this.treeDragAndDropService.addDragOperationTransfer(s, i), await i;
      }
      return e;
    }
    async $handleDrag(e, n, a, r) {
      const s = this.treeViews.get(e);
      if (!s) return Promise.reject(new ni(e));
      const o = await this.addAdditionalTransferItems(new kd(), s, n, r, a);
      if (!(!o || r.isCancellationRequested)) return xd.from(o);
    }
    async $hasResolve(e) {
      const n = this.treeViews.get(e);
      if (!n) throw new ni(e);
      return n.hasResolve;
    }
    $resolve(e, n, a) {
      const r = this.treeViews.get(e);
      if (!r) throw new ni(e);
      return r.resolveTreeItem(n, a);
    }
    $setExpanded(e, n, a) {
      const r = this.treeViews.get(e);
      if (!r) throw new ni(e);
      r.setExpanded(n, a);
    }
    $setSelectionAndFocus(e, n, a) {
      const r = this.treeViews.get(e);
      if (!r) throw new ni(e);
      r.setSelectionAndFocus(n, a);
    }
    $setVisible(e, n) {
      const a = this.treeViews.get(e);
      if (!a) {
        if (!n) return;
        throw new ni(e);
      }
      a.setVisible(n);
    }
    $changeCheckboxState(e, n) {
      const a = this.treeViews.get(e);
      if (!a) throw new ni(e);
      a.setCheckboxState(n);
    }
    createExtHostTreeView(e, n, a) {
      const r = this._register(new bmt(e, n, this._proxy, this.commands.converter, this.logService, a));
      return this.treeViews.set(e, r), r;
    }
    convertArgument(e) {
      const n = this.treeViews.get(e.$treeViewId);
      return n && "$treeItemHandle" in e ? n.getExtensionElement(e.$treeItemHandle) : n && "$focusedTreeItem" in e && e.$focusedTreeItem ? n.focusedElement : null;
    }
  },
  CI = class xv extends pe {
    constructor(n, a, r, s, o, i) {
      if (super(), this.viewId = n, this.proxy = r, this.commands = s, this.logService = o, this.extension = i, this.roots = void 0, this.elements = new Map(), this.nodes = new Map(), this.childrenFetchTokens = new Map(), this.globalFetchTokenCounter = 0, this._visible = !1, this._selectedHandles = [], this._focusedHandle = void 0, this._onDidExpandElement = this._register(new w()), this.onDidExpandElement = this._onDidExpandElement.event, this._onDidCollapseElement = this._register(new w()), this.onDidCollapseElement = this._onDidCollapseElement.event, this._onDidChangeSelection = this._register(new w()), this.onDidChangeSelection = this._onDidChangeSelection.event, this._onDidChangeActiveItem = this._register(new w()), this.onDidChangeActiveItem = this._onDidChangeActiveItem.event, this._onDidChangeVisibility = this._register(new w()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, this._onDidChangeCheckboxState = this._register(new w()), this.onDidChangeCheckboxState = this._onDidChangeCheckboxState.event, this._onDidChangeData = this._register(new w()), this.refreshPromise = Promise.resolve(), this.refreshQueue = Promise.resolve(), this._message = "", this._title = "", this._refreshCancellationSource = new on(), i.contributes && i.contributes.views) for (const u in i.contributes.views) for (const p of i.contributes.views[u]) p.id === n && (this._title = p.name);
      this.dataProvider = a.treeDataProvider, this.dndController = a.dragAndDropController, this.dataProvider.onDidChangeTreeData && this._register(this.dataProvider.onDidChangeTreeData(u => {
        Array.isArray(u) && u.length === 0 || this._onDidChangeData.fire({
          message: !1,
          element: u
        });
      }));
      let l, m;
      const d = De.debounce(this._onDidChangeData.event, (u, p) => (u || (u = {
        message: !1,
        elements: []
      }), p.element !== !1 && (l || (l = new Promise(_ => m = _), this.refreshPromise = this.refreshPromise.then(() => l)), Array.isArray(p.element) ? u.elements.push(...p.element) : u.elements.push(p.element)), p.message && (u.message = !0), u), 200, !0);
      this._register(d(({
        message: u,
        elements: p
      }) => {
        p.length && (this.refreshQueue = this.refreshQueue.then(() => {
          const _ = m;
          return l = null, this.refresh(p).then(() => _());
        })), u && this.proxy.$setMessage(this.viewId, fn.fromStrict(this._message) ?? "");
      }));
    }
    get visible() {
      return this._visible;
    }
    get selectedElements() {
      return this._selectedHandles.map(n => this.getExtensionElement(n)).filter(n => !pa(n));
    }
    get focusedElement() {
      return this._focusedHandle ? this.getExtensionElement(this._focusedHandle) : void 0;
    }
    async getChildren(n) {
      const a = n ? this.getExtensionElement(n) : void 0;
      if (n && !a) return this.logService.error(`No tree item with id '${n}' found.`), Promise.resolve([]);
      let r = this.getChildrenNodes(n);
      return r || (r = await this.fetchChildrenNodes(a)), r ? r.map(s => s.item) : void 0;
    }
    getExtensionElement(n) {
      return this.elements.get(n);
    }
    reveal(n, a) {
      a = a || {
        select: !0,
        focus: !1
      };
      const r = pa(a.select) ? !0 : a.select,
        s = pa(a.focus) ? !1 : a.focus,
        o = pa(a.expand) ? !1 : a.expand;
      return typeof this.dataProvider.getParent != "function" ? Promise.reject(new Error("Required registered TreeDataProvider to implement 'getParent' method to access 'reveal' method")) : n ? this.refreshPromise.then(() => this.resolveUnknownParentChain(n)).then(i => this.resolveTreeNode(n, i[i.length - 1]).then(l => this.proxy.$reveal(this.viewId, {
        item: l.item,
        parentChain: i.map(m => m.item)
      }, {
        select: r,
        focus: s,
        expand: o
      })), i => this.logService.error(i)) : this.proxy.$reveal(this.viewId, void 0, {
        select: r,
        focus: s,
        expand: o
      });
    }
    get message() {
      return this._message;
    }
    set message(n) {
      this._message = n, this._onDidChangeData.fire({
        message: !0,
        element: !1
      });
    }
    get title() {
      return this._title;
    }
    set title(n) {
      this._title = n, this.proxy.$setTitle(this.viewId, n, this._description);
    }
    get description() {
      return this._description;
    }
    set description(n) {
      this._description = n, this.proxy.$setTitle(this.viewId, this._title, n);
    }
    get badge() {
      return this._badge;
    }
    set badge(n) {
      this._badge?.value === n?.value && this._badge?.tooltip === n?.tooltip || (this._badge = dR.from(n), this.proxy.$setBadge(this.viewId, n));
    }
    setExpanded(n, a) {
      const r = this.getExtensionElement(n);
      r && (a ? this._onDidExpandElement.fire(Object.freeze({
        element: r
      })) : this._onDidCollapseElement.fire(Object.freeze({
        element: r
      })));
    }
    setSelectionAndFocus(n, a) {
      const r = !fr(this._selectedHandles, n);
      this._selectedHandles = n;
      const s = this._focusedHandle !== a;
      this._focusedHandle = a, r && this._onDidChangeSelection.fire(Object.freeze({
        selection: this.selectedElements
      })), s && this._onDidChangeActiveItem.fire(Object.freeze({
        activeItem: this.focusedElement
      }));
    }
    setVisible(n) {
      n !== this._visible && (this._visible = n, this._onDidChangeVisibility.fire(Object.freeze({
        visible: this._visible
      })));
    }
    async setCheckboxState(n) {
      const a = (await Promise.all(n.map(async r => {
        const s = this.getExtensionElement(r.treeItemHandle);
        return s ? {
          extensionItem: s,
          treeItem: await this.dataProvider.getTreeItem(s),
          newState: r.newState ? mm.Checked : mm.Unchecked
        } : Promise.resolve(void 0);
      }))).filter(r => r !== void 0);
      a.forEach(r => {
        r.treeItem.checkboxState = r.newState ? mm.Checked : mm.Unchecked;
      }), this._onDidChangeCheckboxState.fire({
        items: a.map(r => [r.extensionItem, r.newState])
      });
    }
    async handleDrag(n, a, r) {
      const s = [];
      for (const o of n) {
        const i = this.getExtensionElement(o);
        i && s.push(i);
      }
      if (!(!this.dndController?.handleDrag || s.length === 0)) return await this.dndController.handleDrag(s, a, r), a;
    }
    get hasHandleDrag() {
      return !!this.dndController?.handleDrag;
    }
    async onDrop(n, a, r) {
      const s = a ? this.getExtensionElement(a) : void 0;
      if (!(!s && a || !this.dndController?.handleDrop)) return at(() => this.dndController?.handleDrop ? this.dndController.handleDrop(s, n, r) : void 0);
    }
    get hasResolve() {
      return !!this.dataProvider.resolveTreeItem;
    }
    async resolveTreeItem(n, a) {
      if (!this.dataProvider.resolveTreeItem) return;
      const r = this.elements.get(n);
      if (r) {
        const s = this.nodes.get(r);
        if (s) {
          const o = (await this.dataProvider.resolveTreeItem(s.extensionItem, r, a)) ?? s.extensionItem;
          return this.validateTreeItem(o), s.item.tooltip = this.getTooltip(o.tooltip), s.item.command = this.getCommand(s.disposableStore, o.command), s.item;
        }
      }
    }
    resolveUnknownParentChain(n) {
      return this.resolveParent(n).then(a => a ? this.resolveUnknownParentChain(a).then(r => this.resolveTreeNode(a, r[r.length - 1]).then(s => (r.push(s), r))) : Promise.resolve([]));
    }
    resolveParent(n) {
      const a = this.nodes.get(n);
      return a ? Promise.resolve(a.parent ? this.elements.get(a.parent.item.handle) : void 0) : at(() => this.dataProvider.getParent(n));
    }
    resolveTreeNode(n, a) {
      const r = this.nodes.get(n);
      return r ? Promise.resolve(r) : at(() => this.dataProvider.getTreeItem(n)).then(s => this.createHandle(n, s, a, !0)).then(s => this.getChildren(a ? a.item.handle : void 0).then(() => {
        const o = this.getExtensionElement(s);
        if (o) {
          const i = this.nodes.get(o);
          if (i) return Promise.resolve(i);
        }
        throw new Error(`Cannot resolve tree item for element ${s} from extension ${this.extension.identifier.value}`);
      }));
    }
    getChildrenNodes(n) {
      if (n) {
        let a;
        if (typeof n == "string") {
          const r = this.getExtensionElement(n);
          a = r ? this.nodes.get(r) : void 0;
        } else a = n;
        return a && a.children || void 0;
      }
      return this.roots;
    }
    getFetchKey(n) {
      return n ?? xv.ROOT_FETCH_KEY;
    }
    async fetchChildrenNodes(n) {
      this.clearChildren(n);
      const a = this.getFetchKey(n),
        r = ++this.globalFetchTokenCounter;
      this.childrenFetchTokens.set(a, r);
      const s = new on(this._refreshCancellationSource.token);
      try {
        const o = await this.dataProvider.getChildren(n);
        if (this.childrenFetchTokens.get(a) !== r) return;
        const i = n ? this.nodes.get(n) : void 0;
        if (s.token.isCancellationRequested) return;
        const l = ka(o || []),
          m = await Promise.all(ka(l).map(u => this.dataProvider.getTreeItem(u)));
        if (this.childrenFetchTokens.get(a) !== r || s.token.isCancellationRequested) return;
        const d = m.map((u, p) => u ? this.createAndRegisterTreeNode(l[p], u, i) : null);
        return this.childrenFetchTokens.get(a) !== r ? void 0 : ka(d);
      } finally {
        s.dispose();
      }
    }
    refresh(n) {
      if (n.some(r => !r)) return this._refreshCancellationSource.dispose(!0), this._refreshCancellationSource = new on(), this.clearAll(), this.proxy.$refresh(this.viewId);
      {
        const r = this.getHandlesToRefresh(n);
        if (r.length) return this.refreshHandles(r);
      }
      return Promise.resolve(void 0);
    }
    getHandlesToRefresh(n) {
      const a = new Set(),
        r = n.map(o => this.nodes.get(o));
      for (const o of r) if (o && !a.has(o.item.handle)) {
        let i = o;
        for (; i && i.parent && r.findIndex(l => i && i.parent && l && l.item.handle === i.parent.item.handle) === -1;) {
          const l = this.elements.get(i.parent.item.handle);
          i = l ? this.nodes.get(l) : void 0;
        }
        i && !i.parent && a.add(o.item.handle);
      }
      const s = [];
      return a.forEach(o => {
        const i = this.elements.get(o);
        if (i) {
          const l = this.nodes.get(i);
          l && (!l.parent || !a.has(l.parent.item.handle)) && s.push(o);
        }
      }), s;
    }
    refreshHandles(n) {
      const a = {};
      return Promise.all(n.map(r => this.refreshNode(r).then(s => {
        s && (a[r] = s.item);
      }))).then(() => Object.keys(a).length ? this.proxy.$refresh(this.viewId, a) : void 0);
    }
    refreshNode(n) {
      const a = this.getExtensionElement(n);
      if (a) {
        const r = this.nodes.get(a);
        if (r) return this.clearChildren(a), at(() => this.dataProvider.getTreeItem(a)).then(s => {
          if (s) {
            const o = this.createTreeNode(a, s, r.parent);
            return this.updateNodeCache(a, o, r, r.parent), r.dispose(), o;
          }
          return null;
        });
      }
      return Promise.resolve(null);
    }
    createAndRegisterTreeNode(n, a, r) {
      const s = a.id ? `${xv.ID_HANDLE_PREFIX}/${a.id}` : void 0;
      if (s) {
        const i = this.elements.get(s);
        if (i) {
          const l = this.nodes.get(i);
          if (i !== n && this.nodes.delete(i), l) {
            const m = this.createTreeNode(n, a, r);
            return this.updateNodeCache(n, m, l, r), l.dispose(), m;
          }
        }
      }
      const o = this.createTreeNode(n, a, r);
      return this.addNodeToCache(n, o), this.addNodeToParentCache(o, r), o;
    }
    getTooltip(n) {
      return At.isMarkdownString(n) ? fn.from(n) : n;
    }
    getCommand(n, a) {
      return a ? {
        ...this.commands.toInternal(a, n),
        originalId: a.command
      } : void 0;
    }
    getCheckbox(n) {
      if (n.checkboxState === void 0) return;
      let a, r, s;
      return typeof n.checkboxState == "number" ? a = n.checkboxState : (a = n.checkboxState.state, r = n.checkboxState.tooltip, s = n.checkboxState.accessibilityInformation), {
        isChecked: a === mm.Checked,
        tooltip: r,
        accessibilityInformation: s
      };
    }
    validateTreeItem(n) {
      if (!y_.isTreeItem(n, this.extension)) throw new Error(`Extension ${this.extension.identifier.value} has provided an invalid tree item.`);
    }
    createTreeNode(n, a, r) {
      this.validateTreeItem(a);
      const s = new ke(),
        o = this.createHandle(n, a, r),
        i = this.getLightIconPath(a);
      return {
        item: {
          handle: o,
          parentHandle: r ? r.item.handle : void 0,
          label: jde(a.label, this.extension),
          description: a.description,
          resourceUri: a.resourceUri,
          tooltip: this.getTooltip(a.tooltip),
          command: this.getCommand(s, a.command),
          contextValue: a.contextValue,
          icon: i,
          iconDark: this.getDarkIconPath(a) || i,
          themeIcon: this.getThemeIcon(a),
          collapsibleState: pa(a.collapsibleState) ? AO.None : a.collapsibleState,
          accessibilityInformation: a.accessibilityInformation,
          checkbox: this.getCheckbox(a)
        },
        extensionItem: a,
        parent: r,
        children: void 0,
        disposableStore: s,
        dispose() {
          s.dispose();
        }
      };
    }
    getThemeIcon(n) {
      return n.iconPath instanceof gt ? n.iconPath : void 0;
    }
    createHandle(n, {
      id: a,
      label: r,
      resourceUri: s
    }, o, i) {
      if (a) return `${xv.ID_HANDLE_PREFIX}/${a}`;
      const l = jde(r, this.extension),
        m = o ? o.item.handle : xv.LABEL_HANDLE_PREFIX;
      let d = "";
      l && (Oi(l.label) ? d = l.label.value : d = l.label);
      let u = d || (s ? fo(s) : "");
      u = u.indexOf("/") !== -1 ? u.replace("/", "//") : u;
      const p = this.nodes.has(n) ? this.nodes.get(n).item.handle : void 0,
        _ = this.getChildrenNodes(o) || [];
      let g,
        v = 0;
      do {
        if (g = `${m}/${v}:${u}`, i || !this.elements.has(g) || p === g) break;
        v++;
      } while (v <= _.length);
      return g;
    }
    getLightIconPath(n) {
      if (n.iconPath && !(n.iconPath instanceof gt)) return typeof n.iconPath == "string" || A.isUri(n.iconPath) ? this.getIconPath(n.iconPath) : this.getIconPath(n.iconPath.light);
    }
    getDarkIconPath(n) {
      if (n.iconPath && !(n.iconPath instanceof gt) && n.iconPath.dark) return this.getIconPath(n.iconPath.dark);
    }
    getIconPath(n) {
      return A.isUri(n) ? n : A.file(n);
    }
    addNodeToCache(n, a) {
      this.elements.set(a.item.handle, n), this.nodes.set(n, a);
    }
    updateNodeCache(n, a, r, s) {
      this.elements.delete(a.item.handle), this.nodes.delete(n), a.item.handle !== r.item.handle && this.elements.delete(r.item.handle), this.addNodeToCache(n, a);
      const o = this.getChildrenNodes(s) || [],
        i = o.filter(l => l.item.handle === r.item.handle)[0];
      i && o.splice(o.indexOf(i), 1, a);
    }
    addNodeToParentCache(n, a) {
      a ? (a.children || (a.children = []), a.children.push(n)) : (this.roots || (this.roots = []), this.roots.push(n));
    }
    clearChildren(n) {
      if (n) {
        const a = this.nodes.get(n);
        if (a) {
          if (a.children) for (const r of a.children) {
            const s = this.elements.get(r.item.handle);
            s && this.clear(s);
          }
          a.children = void 0;
        }
      } else this.clearAll();
    }
    clear(n) {
      const a = this.nodes.get(n);
      if (a) {
        if (a.children) for (const r of a.children) {
          const s = this.elements.get(r.item.handle);
          s && this.clear(s);
        }
        this.nodes.delete(n), this.elements.delete(a.item.handle), a.dispose();
      }
    }
    clearAll() {
      this.roots = void 0, this.elements.clear(), this.nodes.forEach(n => n.dispose()), this.nodes.clear(), this.childrenFetchTokens.clear();
    }
    dispose() {
      super.dispose(), this._refreshCancellationSource.dispose(), this.clearAll();
    }
  };
CI.LABEL_HANDLE_PREFIX = "0", CI.ID_HANDLE_PREFIX = "1", CI.ROOT_FETCH_KEY = Symbol("extHostTreeViewRoot");
var bmt = CI;
T();
var Xde = class uTe {
  constructor(n) {
    this._openers = new Map(), this._proxy = n.getProxy(Te.MainThreadUriOpeners);
  }
  registerExternalUriOpener(n, a, r, s) {
    if (this._openers.has(a)) throw new Error(`Opener with id '${a}' already registered`);
    const o = s.schemes.find(i => !uTe.supportedSchemes.has(i));
    if (o) throw new Error(`Scheme '${o}' is not supported. Only http and https are currently supported.`);
    return this._openers.set(a, r), this._proxy.$registerUriOpener(a, s.schemes, n, s.label), de(() => {
      this._openers.delete(a), this._proxy.$unregisterUriOpener(a);
    });
  }
  async $canOpenUri(n, a, r) {
    const s = this._openers.get(n);
    if (!s) throw new Error(`Unknown opener with id: ${n}`);
    const o = A.revive(a);
    return s.canOpenExternalUri(o, r);
  }
  async $openUri(n, a, r) {
    const s = this._openers.get(n);
    if (!s) throw new Error(`Unknown opener id: '${n}'`);
    return s.openExternalUri(A.revive(a.resolvedUri), {
      sourceUri: A.revive(a.sourceUri)
    }, r);
  }
};
Xde.supportedSchemes = new Set([ue.http, ue.https]);
var Dmt = Xde;
T();
var Jde = class pTe {
  constructor(n) {
    this.handles = new Jc(), this.handlers = new Map(), this._proxy = n.getProxy(Te.MainThreadUrls);
  }
  registerUriHandler(n, a) {
    const r = n.identifier;
    if (this.handles.has(r)) throw new Error(`Protocol handler already registered for extension ${r}`);
    const s = pTe.HandlePool++;
    return this.handles.add(r), this.handlers.set(s, a), this._proxy.$registerUriHandler(s, r, n.displayName || n.name), de(() => {
      this.handles.delete(r), this.handlers.delete(s), this._proxy.$unregisterUriHandler(s);
    });
  }
  $handleExternalUri(n, a) {
    const r = this.handlers.get(n);
    if (!r) return Promise.resolve(void 0);
    try {
      r.handleUri(A.revive(a));
    } catch (s) {
      On(s);
    }
    return Promise.resolve(void 0);
  }
  async createAppUri(n) {
    return A.revive(await this._proxy.$createAppUri(n));
  }
};
Jde.HandlePool = 0;
var Umt = Jde;
T();
var wmt = class extends pe {
    constructor(e, n, a, r) {
      super(), this.#m = void 0, this.#r = !0, this.#s = !1, this.#o = this._register(new w()), this.onDidDispose = this.#o.event, this.#n = this._register(new w()), this.onDidChangeViewState = this.#n.event, this.#e = e, this.#a = n, this.#i = a, this.#t = r.viewType, this.#l = r.panelOptions, this.#m = r.viewColumn, this.#d = r.title, this.#u = r.active;
    }
    #e;
    #a;
    #t;
    #i;
    #l;
    #d;
    #p;
    #m;
    #r;
    #u;
    #s;
    #o;
    #n;
    dispose() {
      this.#s || (this.#s = !0, this.#o.fire(), this.#a.$disposeWebview(this.#e), this.#i.dispose(), super.dispose());
    }
    get webview() {
      return this.assertNotDisposed(), this.#i;
    }
    get viewType() {
      return this.assertNotDisposed(), this.#t;
    }
    get title() {
      return this.assertNotDisposed(), this.#d;
    }
    set title(e) {
      this.assertNotDisposed(), this.#d !== e && (this.#d = e, this.#a.$setTitle(this.#e, e));
    }
    get iconPath() {
      return this.assertNotDisposed(), this.#p;
    }
    set iconPath(e) {
      this.assertNotDisposed(), this.#p !== e && (this.#p = e, A.isUri(e) ? this.#a.$setIconPath(this.#e, {
        light: e,
        dark: e
      }) : this.#a.$setIconPath(this.#e, e));
    }
    get options() {
      return this.#l;
    }
    get viewColumn() {
      if (this.assertNotDisposed(), !(typeof this.#m == "number" && this.#m < 0)) return this.#m;
    }
    get active() {
      return this.assertNotDisposed(), this.#u;
    }
    get visible() {
      return this.assertNotDisposed(), this.#r;
    }
    _updateViewState(e) {
      this.#s || (this.active !== e.active || this.visible !== e.visible || this.viewColumn !== e.viewColumn) && (this.#u = e.active, this.#r = e.visible, this.#m = e.viewColumn, this.#n.fire({
        webviewPanel: this
      }));
    }
    reveal(e, n) {
      this.assertNotDisposed(), this.#a.$reveal(this.#e, {
        viewColumn: typeof e > "u" ? void 0 : Ma.from(e),
        preserveFocus: !!n
      });
    }
    assertNotDisposed() {
      if (this.#s) throw new Error("Webview is disposed");
    }
  },
  Lmt = class _Te extends pe {
    constructor(n, a, r) {
      super(), this.webviews = a, this.workspace = r, this._webviewPanels = new Map(), this._serializers = new Map(), this._proxy = n.getProxy(Te.MainThreadWebviewPanels);
    }
    static newHandle() {
      return qn();
    }
    dispose() {
      super.dispose(), this._webviewPanels.forEach(n => n.dispose()), this._webviewPanels.clear();
    }
    createWebviewPanel(n, a, r, s, o = {}) {
      const i = typeof s == "object" ? s.viewColumn : s,
        l = {
          viewColumn: Ma.from(i),
          preserveFocus: typeof s == "object" && !!s.preserveFocus
        },
        m = Vu(n),
        d = _Te.newHandle();
      this._proxy.$createWebviewPanel(oI(n), d, a, {
        title: r,
        panelOptions: Gmt(o),
        webviewOptions: xce(n, this.workspace, o),
        serializeBuffersForPostMessage: m
      }, l);
      const u = this.webviews.createNewWebview(d, o, n);
      return this.createNewWebviewPanel(d, a, r, i, o, u, !0);
    }
    $onDidChangeWebviewPanelViewStates(n) {
      const a = Object.keys(n);
      a.sort((r, s) => {
        const o = n[r],
          i = n[s];
        return o.active ? 1 : i.active ? -1 : +o.visible - +i.visible;
      });
      for (const r of a) {
        const s = this.getWebviewPanel(r);
        if (!s) continue;
        const o = n[r];
        s._updateViewState({
          active: o.active,
          visible: o.visible,
          viewColumn: Ma.to(o.position)
        });
      }
    }
    async $onDidDisposeWebviewPanel(n) {
      this.getWebviewPanel(n)?.dispose(), this._webviewPanels.delete(n), this.webviews.deleteWebview(n);
    }
    registerWebviewPanelSerializer(n, a, r) {
      if (this._serializers.has(a)) throw new Error(`Serializer for '${a}' already registered`);
      return this._serializers.set(a, {
        serializer: r,
        extension: n
      }), this._proxy.$registerSerializer(a, {
        serializeBuffersForPostMessage: Vu(n)
      }), new Xe(() => {
        this._serializers.delete(a), this._proxy.$unregisterSerializer(a);
      });
    }
    async $deserializeWebviewPanel(n, a, r, s) {
      const o = this._serializers.get(a);
      if (!o) throw new Error(`No serializer found for '${a}'`);
      const {
          serializer: i,
          extension: l
        } = o,
        m = this.webviews.createNewWebview(n, r.webviewOptions, l),
        d = this.createNewWebviewPanel(n, a, r.title, s, r.panelOptions, m, r.active);
      await i.deserializeWebviewPanel(d, r.state);
    }
    createNewWebviewPanel(n, a, r, s, o, i, l) {
      const m = new wmt(n, this._proxy, i, {
        viewType: a,
        title: r,
        viewColumn: s,
        panelOptions: o,
        active: l
      });
      return this._webviewPanels.set(n, m), m;
    }
    getWebviewPanel(n) {
      return this._webviewPanels.get(n);
    }
  };
function Gmt(e) {
  return {
    enableFindWidget: e.enableFindWidget,
    retainContextWhenHidden: e.retainContextWhenHidden
  };
}
T();
var xmt = class extends pe {
    constructor(e, n, a, r, s, o) {
      super(), this.#l = !1, this.#u = this._register(new w()), this.onDidChangeVisibility = this.#u.event, this.#s = this._register(new w()), this.onDidDispose = this.#s.event, this.#t = a, this.#p = r, this.#e = e, this.#a = n, this.#i = s, this.#d = o;
    }
    #e;
    #a;
    #t;
    #i;
    #l;
    #d;
    #p;
    #m;
    #r;
    dispose() {
      this.#l || (this.#l = !0, this.#s.fire(), this.#i.dispose(), super.dispose());
    }
    #u;
    #s;
    get title() {
      return this.assertNotDisposed(), this.#p;
    }
    set title(e) {
      this.assertNotDisposed(), this.#p !== e && (this.#p = e, this.#a.$setWebviewViewTitle(this.#e, e));
    }
    get description() {
      return this.assertNotDisposed(), this.#m;
    }
    set description(e) {
      this.assertNotDisposed(), this.#m !== e && (this.#m = e, this.#a.$setWebviewViewDescription(this.#e, e));
    }
    get visible() {
      return this.#d;
    }
    get webview() {
      return this.#i;
    }
    get viewType() {
      return this.#t;
    }
    _setVisible(e) {
      e === this.#d || this.#l || (this.#d = e, this.#u.fire());
    }
    get badge() {
      return this.assertNotDisposed(), this.#r;
    }
    set badge(e) {
      this.assertNotDisposed(), !(e?.value === this.#r?.value && e?.tooltip === this.#r?.tooltip) && (this.#r = dR.from(e), this.#a.$setWebviewViewBadge(this.#e, e));
    }
    show(e) {
      this.assertNotDisposed(), this.#a.$show(this.#e, !!e);
    }
    assertNotDisposed() {
      if (this.#l) throw new Error("Webview is disposed");
    }
  },
  Bmt = class {
    constructor(e, n) {
      this._extHostWebview = n, this._viewProviders = new Map(), this._webviewViews = new Map(), this._proxy = e.getProxy(Te.MainThreadWebviewViews);
    }
    registerWebviewViewProvider(e, n, a, r) {
      if (this._viewProviders.has(n)) throw new Error(`View provider for '${n}' already registered`);
      return this._viewProviders.set(n, {
        provider: a,
        extension: e
      }), this._proxy.$registerWebviewViewProvider(oI(e), n, {
        retainContextWhenHidden: r?.retainContextWhenHidden,
        serializeBuffersForPostMessage: Vu(e)
      }), new Xe(() => {
        this._viewProviders.delete(n), this._proxy.$unregisterWebviewViewProvider(n);
      });
    }
    async $resolveWebviewView(e, n, a, r, s) {
      const o = this._viewProviders.get(n);
      if (!o) throw new Error(`No view provider found for '${n}'`);
      const {
          provider: i,
          extension: l
        } = o,
        m = this._extHostWebview.createNewWebview(e, {}, l),
        d = new xmt(e, this._proxy, n, a, m, !0);
      this._webviewViews.set(e, d), await i.resolveWebviewView(d, {
        state: r
      }, s);
    }
    async $onDidChangeWebviewViewVisibility(e, n) {
      this.getWebviewView(e)._setVisible(n);
    }
    async $disposeWebviewView(e) {
      const n = this.getWebviewView(e);
      this._webviewViews.delete(e), n.dispose(), this._extHostWebview.deleteWebview(e);
    }
    getWebviewView(e) {
      const n = this._webviewViews.get(e);
      if (!n) throw new Error("No webview found");
      return n;
    }
  },
  Qde = new Dn("anysphere.cursor-agent-exec"),
  qr = new Dn("anysphere.cursor-agent-host"),
  Fmt = new Dn("anysphere.cursor-retrieval");
function or(e, n, a) {
  if (Q(e, "cursorAgentHost"), !e.isBuiltin || !Dn.equals(e.identifier, n)) throw new Error(`${a} is only available to ${n.value}`);
}
var qmt = new Set(["setContext"]);
function Hmt(e) {
  return n => YLe(n, {
    tags: {
      extension_id: e.identifier.value,
      extension_version: e.version
    }
  });
}