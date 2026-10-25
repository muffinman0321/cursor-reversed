var sPy = k(3998, null),
  oPy = new Mt("customTreeView", !1),
  aPy = class extends qU {},
  dia = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v) {
      super(), this.id = e, this._title = t, this.themeService = n, this.instantiationService = i, this.commandService = r, this.configurationService = s, this.progressService = o, this.contextMenuService = a, this.keybindingService = c, this.notificationService = l, this.viewDescriptorService = u, this.hoverService = h, this.contextKeyService = p, this.activityService = g, this.logService = f, this.openerService = v, this.isVisible = !1, this._hasIconForParentNode = !1, this._hasIconForLeafNode = !1, this.focused = !1, this._canSelectMany = !1, this._manuallyManageCheckboxes = !1, this.elementsToRefresh = [], this.lastSelection = [], this._onDidExpandItem = this._register(new be()), this.onDidExpandItem = this._onDidExpandItem.event, this._onDidCollapseItem = this._register(new be()), this.onDidCollapseItem = this._onDidCollapseItem.event, this._onDidChangeSelectionAndFocus = this._register(new be()), this.onDidChangeSelectionAndFocus = this._onDidChangeSelectionAndFocus.event, this._onDidChangeVisibility = this._register(new be()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, this._onDidChangeActions = this._register(new be()), this.onDidChangeActions = this._onDidChangeActions.event, this._onDidChangeWelcomeState = this._register(new be()), this.onDidChangeWelcomeState = this._onDidChangeWelcomeState.event, this._onDidChangeTitle = this._register(new be()), this.onDidChangeTitle = this._onDidChangeTitle.event, this._onDidChangeDescription = this._register(new be()), this.onDidChangeDescription = this._onDidChangeDescription.event, this._onDidChangeCheckboxState = this._register(new be()), this.onDidChangeCheckboxState = this._onDidChangeCheckboxState.event, this._onDidCompleteRefresh = this._register(new be()), this._isInitialized = !1, this.dataProviderDisposables = this._register(new We()), this._activity = this._register(new on()), this.activated = !1, this.treeDisposables = this._register(new We()), this._height = 0, this._width = 0, this.refreshing = !1, this.root = new uia(), this.lastActive = this.root;
    }
    initialize() {
      this._isInitialized || (this._isInitialized = !0, this.contextKeyService.bufferChangeEvents(() => {
        this.initializeShowCollapseAllAction(), this.initializeCollapseAllToggle(), this.initializeShowRefreshAction();
      }), this.treeViewDnd = this.instantiationService.createInstance(gia, this.id), this._dragAndDropController && (this.treeViewDnd.controller = this._dragAndDropController), this._register(this.configurationService.onDidChangeConfiguration(e => {
        e.affectsConfiguration("explorer.decorations") && this.doRefresh([this.root]);
      })), this._register(this.viewDescriptorService.onDidChangeLocation(({
        views: e,
        from: t,
        to: n
      }) => {
        e.some(i => i.id === this.id) && this.tree?.updateOptions({
          overrideStyles: ria(this.viewLocation).listOverrideStyles
        });
      })), this.registerActions(), this.create());
    }
    getTree() {
      return this.tree;
    }
    get viewContainer() {
      return this.viewDescriptorService.getViewContainerByViewId(this.id);
    }
    get viewLocation() {
      return this.viewDescriptorService.getViewLocationById(this.id);
    }
    get dragAndDropController() {
      return this._dragAndDropController;
    }
    set dragAndDropController(e) {
      this._dragAndDropController = e, this.treeViewDnd && (this.treeViewDnd.controller = e);
    }
    get dataProvider() {
      return this._dataProvider;
    }
    set dataProvider(e) {
      if (this.dataProviderDisposables.clear(), e) {
        this.visible && this.activate();
        const t = this;
        this._dataProvider = new class {
          constructor() {
            this._isEmpty = !0, this._onDidChangeEmpty = new be(), this.onDidChangeEmpty = this._onDidChangeEmpty.event;
          }
          get isTreeEmpty() {
            return this._isEmpty;
          }
          async getChildren(n) {
            return (await this.getChildrenBatch(n ? [n] : void 0))?.[0];
          }
          updateEmptyState(n, i) {
            if (n.length === 1 && n[0] instanceof uia) {
              const r = this._isEmpty;
              this._isEmpty = i.length === 0 || i[0].length === 0, r !== this._isEmpty && this._onDidChangeEmpty.fire();
            }
          }
          findCheckboxesUpdated(n, i) {
            if (i.length === 0) return [];
            const r = [];
            for (let s = 0; s < n.length; s++) {
              const o = n[s],
                a = i[s];
              for (const c of a) c.parent = o, !t.manuallyManageCheckboxes && o?.checkbox?.isChecked === !0 && c.checkbox?.isChecked === !1 && (c.checkbox.isChecked = !0, r.push(c));
            }
            return r;
          }
          async getChildrenBatch(n) {
            let i,
              r = [];
            if (n && n.every(s => !!s.children)) i = n.map(s => s.children);else {
              n = n ?? [t.root];
              const s = await (n.length === 1 && n[0] instanceof uia ? hia(e, void 0) : hia(e, n));
              for (let o = 0; o < n.length; o++) {
                const a = n[o];
                a.children = s ? s[o] : void 0;
              }
              i = s ?? [], r = this.findCheckboxesUpdated(n, i);
            }
            return this.updateEmptyState(n, i), r.length > 0 && t._onDidChangeCheckboxState.fire(r), i;
          }
        }(), this._dataProvider.onDidChangeEmpty && this.dataProviderDisposables.add(this._dataProvider.onDidChangeEmpty(() => {
          this.updateCollapseAllToggle(), this._onDidChangeWelcomeState.fire();
        })), this.updateMessage(), this.refresh();
      } else this._dataProvider = void 0, this.treeDisposables.clear(), this.activated = !1, this.updateMessage();
      this._onDidChangeWelcomeState.fire();
    }
    get message() {
      return this._message;
    }
    set message(e) {
      this._message = e, this.updateMessage(), this._onDidChangeWelcomeState.fire();
    }
    get title() {
      return this._title;
    }
    set title(e) {
      this._title = e, this._onDidChangeTitle.fire(this._title);
    }
    get description() {
      return this._description;
    }
    set description(e) {
      this._description = e, this._onDidChangeDescription.fire(this._description);
    }
    get badge() {
      return this._badge;
    }
    set badge(e) {
      if (!(this._badge?.value === e?.value && this._badge?.tooltip === e?.tooltip)) if (this._badge = e, e) {
        const t = {
          badge: new SQ(e.value, () => e.tooltip),
          priority: 50
        };
        this._activity.value = this.activityService.showViewActivity(this.id, t);
      } else this._activity.clear();
    }
    get canSelectMany() {
      return this._canSelectMany;
    }
    set canSelectMany(e) {
      const t = this._canSelectMany;
      this._canSelectMany = e, this._canSelectMany !== t && this.tree?.updateOptions({
        multipleSelectionSupport: this.canSelectMany
      });
    }
    get manuallyManageCheckboxes() {
      return this._manuallyManageCheckboxes;
    }
    set manuallyManageCheckboxes(e) {
      this._manuallyManageCheckboxes = e;
    }
    get hasIconForParentNode() {
      return this._hasIconForParentNode;
    }
    get hasIconForLeafNode() {
      return this._hasIconForLeafNode;
    }
    get visible() {
      return this.isVisible;
    }
    initializeShowCollapseAllAction(e = !1) {
      return this.collapseAllContext || (this.collapseAllContextKey = new Mt(`treeView.${this.id}.enableCollapseAll`, e, k(3999, null, this.id)), this.collapseAllContext = this.collapseAllContextKey.bindTo(this.contextKeyService)), !0;
    }
    get showCollapseAllAction() {
      return this.initializeShowCollapseAllAction(), !!this.collapseAllContext?.get();
    }
    set showCollapseAllAction(e) {
      this.initializeShowCollapseAllAction(e), this.collapseAllContext?.set(e);
    }
    initializeShowRefreshAction(e = !1) {
      this.refreshContext || (this.refreshContextKey = new Mt(`treeView.${this.id}.enableRefresh`, e, k(4e3, null, this.id)), this.refreshContext = this.refreshContextKey.bindTo(this.contextKeyService));
    }
    get showRefreshAction() {
      return this.initializeShowRefreshAction(), !!this.refreshContext?.get();
    }
    set showRefreshAction(e) {
      this.initializeShowRefreshAction(e), this.refreshContext?.set(e);
    }
    registerActions() {
      const e = this;
      this._register(Ye(class extends vt {
        constructor() {
          super({
            id: `workbench.actions.treeView.${e.id}.refresh`,
            title: k(4001, null),
            menu: {
              id: Le.ViewTitle,
              when: he.and(he.equals("view", e.id), e.refreshContextKey),
              group: "navigation",
              order: Number.MAX_SAFE_INTEGER - 1
            },
            icon: Oe.refresh
          });
        }
        async run() {
          return e.refresh();
        }
      })), this._register(Ye(class extends vt {
        constructor() {
          super({
            id: `workbench.actions.treeView.${e.id}.collapseAll`,
            title: k(4002, null),
            menu: {
              id: Le.ViewTitle,
              when: he.and(he.equals("view", e.id), e.collapseAllContextKey),
              group: "navigation",
              order: Number.MAX_SAFE_INTEGER
            },
            precondition: e.collapseAllToggleContextKey,
            icon: Oe.collapseAll
          });
        }
        async run() {
          if (e.tree) return new nPy(e.tree, !0).run();
        }
      }));
    }
    setVisibility(e) {
      this.initialize(), e = !!e, this.isVisible !== e && (this.isVisible = e, this.tree && (this.isVisible ? Jg(this.tree.getHTMLElement()) : xp(this.tree.getHTMLElement()), this.isVisible && this.elementsToRefresh.length && this.dataProvider && (this.doRefresh(this.elementsToRefresh), this.elementsToRefresh = [])), Gre(() => {
        this.dataProvider && this._onDidChangeVisibility.fire(this.isVisible);
      }), this.visible && this.activate());
    }
    focus(e = !0, t) {
      if (this.tree && this.root.children && this.root.children.length > 0) {
        const n = t ?? this.tree.getSelection()[0];
        n && e && this.tree.reveal(n, .5), this.tree.domFocus();
      } else this.tree && this.treeContainer && !this.treeContainer.classList.contains("hide") ? this.tree.domFocus() : this.domNode.focus();
    }
    show(e) {
      this._container = e, Ze(e, this.domNode);
    }
    create() {
      this.domNode = ze(".tree-explorer-viewlet-tree-view"), this.messageElement = Ze(this.domNode, ze(".message")), this.updateMessage(), this.treeContainer = Ze(this.domNode, ze(".customview-tree")), this.treeContainer.classList.add("file-icon-themable-tree", "show-file-icons");
      const e = this._register(uw(this.domNode));
      this._register(e.onDidFocus(() => this.focused = !0)), this._register(e.onDidBlur(() => this.focused = !1));
    }
    createTree() {
      this.treeDisposables.clear();
      const e = ED.bind(void 0, this.instantiationService),
        t = this.treeDisposables.add(this.instantiationService.createInstance(pia, this.id));
      this.treeLabels = this.treeDisposables.add(this.instantiationService.createInstance(CH, this));
      const n = this.instantiationService.createInstance(uPy, this, l => this.progressService.withProgress({
          location: this.id
        }, () => l)),
        i = this.treeDisposables.add(new dPy(this.themeService)),
        r = this.treeDisposables.add(new rPy()),
        s = this.treeDisposables.add(this.instantiationService.createInstance(qot, this.id, t, this.treeLabels, e, i, r, () => this.manuallyManageCheckboxes));
      this.treeDisposables.add(s.onDidChangeCheckboxState(l => this._onDidChangeCheckboxState.fire(l)));
      const o = this._title;
      this.tree = this.treeDisposables.add(this.instantiationService.createInstance(aPy, this.id, this.treeContainer, new lPy(), [s], n, {
        identityProvider: new cPy(),
        accessibilityProvider: {
          getAriaLabel(l) {
            if (l.accessibilityInformation) return l.accessibilityInformation.label;
            if (ns(l.tooltip)) return l.tooltip;
            {
              if (l.resourceUri && !l.label) return null;
              let u = "";
              if (l.label) {
                const h = JT(l.label.label) ? l.label.label.value : l.label.label;
                u += h + " ";
              }
              return l.description && (u += l.description), u;
            }
          },
          getRole(l) {
            return l.accessibilityInformation?.role ?? "treeitem";
          },
          getWidgetAriaLabel() {
            return o;
          }
        },
        keyboardNavigationLabelProvider: {
          getKeyboardNavigationLabel: l => l.label ? JT(l.label.label) ? l.label.label.value : l.label.label : l.resourceUri ? _o(Ae.revive(l.resourceUri)) : void 0
        },
        expandOnlyOnTwistieClick: l => !!l.command || !!l.checkbox || this.configurationService.getValue("workbench.tree.expandMode") === "doubleClick",
        collapseByDefault: l => l.collapsibleState !== RF.Expanded,
        multipleSelectionSupport: this.canSelectMany,
        dnd: this.treeViewDnd,
        overrideStyles: ria(this.viewLocation).listOverrideStyles
      })), this.treeDisposables.add(s.onDidChangeMenuContext(l => l.forEach(u => this.tree?.rerender(u)))), this.treeDisposables.add(this.tree), t.setContextKeyService(this.tree.contextKeyService), i.tree = this.tree;
      const a = this.treeDisposables.add(new dqp(this.notificationService, () => this.tree.getSelection()));
      s.actionRunner = a, this.tree.contextKeyService.createKey(this.id, !0), oPy.bindTo(this.tree.contextKeyService).set(!0), this.treeDisposables.add(this.tree.onContextMenu(l => this.onContextMenu(t, l, a))), this.treeDisposables.add(this.tree.onDidChangeSelection(l => {
        this.lastSelection = l.elements, this.lastActive = this.tree?.getFocus()[0] ?? this.lastActive, this._onDidChangeSelectionAndFocus.fire({
          selection: this.lastSelection,
          focus: this.lastActive
        });
      })), this.treeDisposables.add(this.tree.onDidChangeFocus(l => {
        l.elements.length && l.elements[0] !== this.lastActive && (this.lastActive = l.elements[0], this.lastSelection = this.tree?.getSelection() ?? this.lastSelection, this._onDidChangeSelectionAndFocus.fire({
          selection: this.lastSelection,
          focus: this.lastActive
        }));
      })), this.treeDisposables.add(this.tree.onDidChangeCollapseState(l => {
        if (!l.node.element) return;
        const u = Array.isArray(l.node.element.element) ? l.node.element.element[0] : l.node.element.element;
        l.node.collapsed ? this._onDidCollapseItem.fire(u) : this._onDidExpandItem.fire(u);
      })), this.tree.setInput(this.root).then(() => this.updateContentAreas()), this.treeDisposables.add(this.tree.onDidOpen(async l => {
        if (!l.browserEvent || l.browserEvent.target && l.browserEvent.target.classList.contains(oqp.checkboxClass)) return;
        const u = this.tree.getSelection(),
          h = await this.resolveCommand(u.length === 1 ? u[0] : void 0);
        if (h && lqp(h, this.contextKeyService)) {
          let p = h.arguments || [];
          (h.id === Bye || h.id === QEe) && (p = [...p, l]);
          try {
            await this.commandService.executeCommand(h.id, ...p);
          } catch (g) {
            this.notificationService.error(g);
          }
        }
      })), this.treeDisposables.add(t.onDidChange(l => {
        this.tree?.hasNode(l) && this.tree?.rerender(l);
      }));
    }
    async resolveCommand(e) {
      let t = e?.command;
      return e && !t && e instanceof fqt && e.hasResolve && (await e.resolve(ur.None), t = e.command), t;
    }
    onContextMenu(e, t, n) {
      this.hoverService.hideHover();
      const i = t.element;
      if (i === null) return;
      const r = t.browserEvent;
      r.preventDefault(), r.stopPropagation(), this.tree.setFocus([i]);
      let s = this.canSelectMany ? this.getSelection() : [];
      s.find(a => a.handle === i.handle) || (s = [i]);
      const o = e.getResourceContextActions(s);
      o.length && this.contextMenuService.showContextMenu({
        getAnchor: () => t.anchor,
        getActions: () => o,
        getActionViewItem: a => {
          const c = this.keybindingService.lookupKeybinding(a.id);
          if (c) return new TM(a, a, {
            label: !0,
            keybinding: c.getLabel()
          });
        },
        onHide: a => {
          a && this.tree.domFocus();
        },
        getActionsContext: () => ({
          $treeViewId: this.id,
          $treeItemHandle: i.handle
        }),
        actionRunner: n
      });
    }
    updateMessage() {
      this._message ? this.showMessage(this._message) : this.dataProvider ? this.hideMessage() : this.showMessage(sPy), this.updateContentAreas();
    }
    processMessage(e, t) {
      const n = e.value.split(`
`),
        i = [];
      let r = !1;
      for (const o of n) {
        const a = DIe(o);
        if (a.nodes.length === 1 && typeof a.nodes[0] != "string") {
          const c = a.nodes[0],
            l = document.createElement("div");
          l.classList.add("button-container");
          const u = new Kx(l, {
            title: c.title,
            secondary: r,
            supportIcons: !0,
            ...RI
          });
          u.label = c.label, u.onDidClick(p => {
            this.openerService.open(c.href, {
              allowCommands: !0
            });
          }, null, t);
          const h = Ae.parse(c.href);
          if (h.scheme === ft.command) {
            const p = cqp(h.path);
            p && (u.enabled = this.contextKeyService.contextMatchesRules(p), t.add(this.contextKeyService.onDidChangeContext(g => {
              g.affectsSome(new Set(p.keys())) && (u.enabled = this.contextKeyService.contextMatchesRules(p));
            })));
          }
          t.add(u), r = !0, i.push(l);
        } else {
          r = !1;
          const c = this.markdownRenderer.render(new Lc(o, {
            isTrusted: e.isTrusted,
            supportThemeIcons: e.supportThemeIcons,
            supportHtml: e.supportHtml
          }));
          i.push(c.element), t.add(c);
        }
      }
      const s = document.createElement("div");
      s.classList.add("rendered-message");
      for (const o of i) cu(o) ? s.appendChild(o) : s.appendChild(o.element);
      return s;
    }
    showMessage(e) {
      if (uqp(this._messageValue) && this._messageValue.disposables.dispose(), JT(e) && !this.markdownRenderer && (this.markdownRenderer = this.instantiationService.createInstance(b2, {})), JT(e)) {
        const t = new We(),
          n = this.processMessage(e, t);
        this._messageValue = {
          element: n,
          disposables: t
        };
      } else this._messageValue = e;
      this.messageElement && (this.messageElement.classList.remove("hide"), this.resetMessageElement(), typeof this._messageValue == "string" && !S5(this._messageValue) ? this.messageElement.textContent = this._messageValue : uqp(this._messageValue) && this.messageElement.appendChild(this._messageValue.element), this.layout(this._height, this._width));
    }
    hideMessage() {
      this.resetMessageElement(), this.messageElement?.classList.add("hide"), this.layout(this._height, this._width);
    }
    resetMessageElement() {
      this.messageElement && Hd(this.messageElement);
    }
    layout(e, t) {
      if (e && t && this.messageElement && this.treeContainer) {
        this._height = e, this._width = t;
        const n = e - uee(this.messageElement);
        this.treeContainer.style.height = n + "px", this.tree?.layout(n, t);
      }
    }
    getOptimalWidth() {
      if (this.tree) {
        const e = this.tree.getHTMLElement(),
          t = [].slice.call(e.querySelectorAll(".outline-item-label > a"));
        return hrs(e, t);
      }
      return 0;
    }
    updateCheckboxes(e) {
      return hqp(e);
    }
    async refresh(e, t) {
      if (this.dataProvider && this.tree) {
        this.refreshing && (await It.toPromise(this._onDidCompleteRefresh.event)), e || (e = [this.root], this.elementsToRefresh = []);
        for (const n of e) n.children = void 0;
        if (this.isVisible) {
          const n = this.updateCheckboxes(t ?? []);
          return this.doRefresh(e.concat(n));
        } else if (this.elementsToRefresh.length) {
          const n = new Set();
          this.elementsToRefresh.forEach(i => n.add(i.handle));
          for (const i of e) n.has(i.handle) || this.elementsToRefresh.push(i);
        } else this.elementsToRefresh.push(...e);
      }
    }
    async expand(e) {
      const t = this.tree;
      if (t) try {
        e = Array.isArray(e) ? e : [e];
        for (const n of e) await t.expand(n, !1);
      } catch {}
    }
    isCollapsed(e) {
      return !!this.tree?.isCollapsed(e);
    }
    setSelection(e) {
      this.tree?.setSelection(e);
    }
    getSelection() {
      return this.tree?.getSelection() ?? [];
    }
    setFocus(e) {
      this.tree && (e ? (this.focus(!0, e), this.tree.setFocus([e])) : this.tree.getFocus().length === 0 && this.tree.setFocus([]));
    }
    async reveal(e) {
      if (this.tree) return this.tree.reveal(e);
    }
    async doRefresh(e) {
      const t = this.tree;
      if (t && this.visible) {
        this.refreshing = !0;
        const n = t.getSelection();
        try {
          await Promise.all(e.map(r => t.updateChildren(r, !0, !0)));
        } catch (r) {
          this.logService.error(r);
        }
        const i = t.getSelection();
        (n.length !== i.length || n.some((r, s) => r.handle !== i[s].handle)) && (this.lastSelection = i, this._onDidChangeSelectionAndFocus.fire({
          selection: this.lastSelection,
          focus: this.lastActive
        })), this.refreshing = !1, this._onDidCompleteRefresh.fire(), this.updateContentAreas(), this.focused && this.focus(!1), this.updateCollapseAllToggle();
      }
    }
    initializeCollapseAllToggle() {
      this.collapseAllToggleContext || (this.collapseAllToggleContextKey = new Mt(`treeView.${this.id}.toggleCollapseAll`, !1, k(4003, null, this.id)), this.collapseAllToggleContext = this.collapseAllToggleContextKey.bindTo(this.contextKeyService));
    }
    updateCollapseAllToggle() {
      this.showCollapseAllAction && (this.initializeCollapseAllToggle(), this.collapseAllToggleContext?.set(!!this.root.children && this.root.children.length > 0 && this.root.children.some(e => e.collapsibleState !== RF.None)));
    }
    updateContentAreas() {
      const e = !this.root.children || this.root.children.length === 0;
      this._messageValue && e && !this.refreshing && this.treeContainer ? (this.dragAndDropController || this.treeContainer.classList.add("hide"), this.domNode.setAttribute("tabindex", "0")) : this.treeContainer && (this.treeContainer.classList.remove("hide"), this.domNode === mS() && this.focus(), this.domNode.removeAttribute("tabindex"));
    }
    get container() {
      return this._container;
    }
    getNodeByHandle(e) {
      if (!this.tree) return null;
      const t = n => {
        if (n.handle === e) return n;
        if (n.children) for (const i of n.children) {
          const r = t(i);
          if (r) return r;
        }
        return null;
      };
      return t(this.root);
    }
  };
dia = re([C(2, Gr), C(3, wt), C(4, Wn), C(5, qt), C(6, Om), C(7, Jo), C(8, Yr), C(9, pi), C(10, ah), C(11, _a), C(12, Tn), C(13, MB), C(14, Gn), C(15, zs)], dia);
var cPy = class {
    getId(e) {
      return e.handle;
    }
  },
  lPy = class {
    getHeight(e) {
      return qot.ITEM_HEIGHT;
    }
    getTemplateId(e) {
      return qot.TREE_TEMPLATE_ID;
    }
  };
async function hia(e, t) {
  return e.getChildrenBatch ? e.getChildrenBatch(t) : t ? Promise.all(t.map(n => e.getChildren(n).then(i => i ?? []))) : [await e.getChildren()].filter(n => n !== void 0);
}
var uPy = class {
    constructor(e, t) {
      this.treeView = e, this.withProgress = t;
    }
    hasChildren(e) {
      return !!this.treeView.dataProvider && e.collapsibleState !== RF.None;
    }
    async getChildren(e) {
      const t = this.treeView.dataProvider;
      if (!t) return [];
      this.batch === void 0 ? this.batch = {
        elements: [e],
        promise: void 0
      } : this.batch.elements.push(e);
      const n = this.batch.elements.length - 1,
        i = this.batch;
      return new Promise((r, s) => {
        setTimeout(async () => {
          this.batch = void 0, i.promise || (i.promise = this.withProgress(hia(t, i.elements)));
          try {
            const o = await i.promise;
            r(o && n < o.length ? o[n] : []);
          } catch (o) {
            o.message.startsWith("Bad progress location:") || s(o);
          }
        }, 0);
      });
    }
  },
  qot = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
      super(), this.treeViewId = e, this.menus = t, this.labels = n, this.actionViewItemProvider = i, this.aligner = r, this.checkboxStateHandler = s, this.manuallyManageCheckboxes = o, this.themeService = a, this.configurationService = c, this.labelService = l, this.contextKeyService = u, this.hoverService = h, this._onDidChangeCheckboxState = this._register(new be()), this.onDidChangeCheckboxState = this._onDidChangeCheckboxState.event, this._onDidChangeMenuContext = this._register(new be()), this.onDidChangeMenuContext = this._onDidChangeMenuContext.event, this._hasCheckbox = !1, this._renderedElements = new Map(), this._hoverDelegate = this._register(p.createInstance(Lue, "mouse", void 0, {})), this._register(this.themeService.onDidFileIconThemeChange(() => this.rerender())), this._register(this.themeService.onDidColorThemeChange(() => this.rerender())), this._register(s.onDidChangeCheckboxState(g => {
        this.updateCheckboxes(g);
      })), this._register(this.contextKeyService.onDidChangeContext(g => this.onDidChangeContext(g)));
    }
    get templateId() {
      return qot.TREE_TEMPLATE_ID;
    }
    set actionRunner(e) {
      this._actionRunner = e;
    }
    renderTemplate(e) {
      e.classList.add("custom-view-tree-node-item");
      const t = Ze(e, ze("")),
        n = this.labels.create(e, {
          supportHighlights: !0,
          hoverDelegate: this._hoverDelegate
        }),
        i = BCe(n.element, ze(".custom-view-tree-node-item-icon")),
        r = Ze(n.element, ze(".actions")),
        s = new pm(r, {
          actionViewItemProvider: this.actionViewItemProvider
        });
      return {
        resourceLabel: n,
        icon: i,
        checkboxContainer: t,
        actionBar: s,
        container: e
      };
    }
    getHover(e, t, n) {
      return !(n instanceof fqt) || !n.hasResolve ? t && !n.tooltip ? void 0 : n.tooltip === void 0 ? JT(e) ? {
        markdown: e,
        markdownNotSupportedFallback: e.value
      } : e : ns(n.tooltip) ? n.tooltip !== "" ? n.tooltip : void 0 : {
        markdown: n.tooltip,
        markdownNotSupportedFallback: t ? void 0 : p6e(n.tooltip)
      } : {
        markdown: typeof n.tooltip == "string" ? n.tooltip : i => new Promise(r => {
          n.resolve(i).then(() => r(n.tooltip));
        }),
        markdownNotSupportedFallback: t ? void 0 : e ? JT(e) ? e.value : e : ""
      };
    }
    processLabel(e, t) {
      if (!JT(e)) return {
        label: e
      };
      let n = e.value,
        i = !1,
        r = !1,
        s = !1;
      function o(l) {
        if (t) for (const u of t) u.start -= l, u.end -= l;
      }
      const a = [{
        open: "~~",
        close: "~~",
        mark: () => {
          s = !0;
        }
      }, {
        open: "**",
        close: "**",
        mark: () => {
          i = !0;
        }
      }, {
        open: "*",
        close: "*",
        mark: () => {
          r = !0;
        }
      }, {
        open: "_",
        close: "_",
        mark: () => {
          r = !0;
        }
      }];
      function c() {
        let l = !1;
        for (const u of a) if (n.startsWith(u.open) && n.endsWith(u.close)) {
          if (t && t.some(h => h.start < u.open.length || h.end > n.length - u.close.length)) return !1;
          u.mark(), n = n.substring(u.open.length, n.length - u.close.length), o(u.open.length), l = !0;
        }
        return l;
      }
      for (let l = 0; l < 10 && c(); l++);
      return {
        label: n,
        bold: i,
        italic: r,
        strikethrough: s,
        supportIcons: e.supportThemeIcons
      };
    }
    renderElement(e, t, n) {
      const i = e.element,
        r = i.resourceUri ? Ae.revive(i.resourceUri) : null,
        s = i.label ? i.label : r ? {
          label: _o(r)
        } : void 0,
        o = ns(i.description) ? i.description : r && i.description === !0 ? this.labelService.getUriLabel(fl(r), {
          relative: !0
        }) : void 0,
        a = s ? JT(s.label) ? s.label.value : s.label : void 0,
        c = s?.highlights && a ? s.highlights.map(([A, M]) => {
          if (A < 0 && (A = a.length + A), M < 0 && (M = a.length + M), A >= a.length || M > a.length) return {
            start: 0,
            end: 0
          };
          if (A > M) {
            const D = A;
            A = M, M = D;
          }
          return {
            start: A,
            end: M
          };
        }) : void 0,
        {
          label: l,
          bold: u,
          italic: h,
          strikethrough: p,
          supportIcons: g
        } = this.processLabel(s?.label, c),
        f = this.themeService.getColorTheme().type === ef.LIGHT ? i.icon : i.iconDark,
        v = f ? Ae.revive(f) : void 0,
        b = this.getHover(s?.label, r, i);
      n.actionBar.clear(), n.icon.style.color = "";
      let y = !0;
      i.command && (y = lqp(i.command, this.contextKeyService)), this.renderCheckbox(i, n);
      const w = i;
      if (w.customRenderedDom) {
        n.container.appendChild(w.customRenderedDom.getDom()), n.container.classList.add("custom-rendered-dom");
        const A = n.container.closest(".monaco-list-row");
        A && A.classList.add("custom-tree-view-item-parent"), n.customDisposable = w.customRenderedDom.disposable;
        const M = this._renderedElements.get(e.element.handle) ?? [];
        this._renderedElements.set(e.element.handle, [...M, {
          original: e,
          rendered: n
        }]);
        return;
      }
      if (r) {
        const A = this.configurationService.getValue("explorer.decorations"),
          M = r || Ae.parse("missing:_icon_resource");
        n.resourceLabel.setResource({
          name: l,
          description: o,
          resource: M
        }, {
          fileKind: this.getFileKind(i),
          title: b,
          hideIcon: this.shouldHideResourceLabelIcon(v, i.themeIcon),
          fileDecorations: A,
          extraClasses: ["custom-view-tree-node-item-resourceLabel"],
          matches: c || LE(e.filterData),
          bold: u,
          italic: h,
          strikethrough: p || s?.strikethrough,
          disabledCommand: !y,
          labelEscapeNewLines: !0,
          forceLabel: !!i.label,
          supportIcons: g
        });
      } else n.resourceLabel.setResource({
        name: l,
        description: o
      }, {
        title: b,
        hideIcon: !0,
        extraClasses: ["custom-view-tree-node-item-resourceLabel"],
        matches: c || LE(e.filterData),
        bold: u,
        italic: h,
        strikethrough: p || s?.strikethrough,
        disabledCommand: !y,
        labelEscapeNewLines: !0,
        supportIcons: g
      });
      if (v) n.icon.className = "custom-view-tree-node-item-icon", n.icon.style.backgroundImage = PE(v);else {
        let A;
        this.shouldShowThemeIcon(!!r, i.themeIcon) && (A = Ft.asClassName(i.themeIcon), i.themeIcon.color && (n.icon.style.color = this.themeService.getColorTheme().getColor(i.themeIcon.color.id)?.toString() ?? "")), n.icon.className = A ? `custom-view-tree-node-item-icon ${A}` : "", n.icon.style.backgroundImage = "";
      }
      y || (n.icon.className = n.icon.className + " disabled", n.container.parentElement && (n.container.parentElement.className = n.container.parentElement.className + " disabled")), n.actionBar.context = {
        $treeViewId: this.treeViewId,
        $treeItemHandle: i.handle
      };
      const E = this.menus.getResourceActions([i]);
      n.actionBar.push(E, {
        icon: !0,
        label: !1
      }), this._actionRunner && (n.actionBar.actionRunner = this._actionRunner), this.setAlignment(n.container, i);
      const x = this._renderedElements.get(e.element.handle) ?? [];
      this._renderedElements.set(e.element.handle, [...x, {
        original: e,
        rendered: n
      }]);
    }
    rerender() {
      const e = new Set(this._renderedElements.keys());
      for (const t of e) {
        const n = this._renderedElements.get(t) ?? [];
        for (const i of n) this.disposeElement(i.original, 0, i.rendered), this.renderElement(i.original, 0, i.rendered);
      }
    }
    renderCheckbox(e, t) {
      if (e.checkbox) {
        if (this._hasCheckbox || (this._hasCheckbox = !0, this.rerender()), !t.checkbox) {
          const n = new oqp(t.checkboxContainer, this.checkboxStateHandler, this._hoverDelegate, this.hoverService);
          t.checkbox = n;
        }
        t.checkbox.render(e);
      } else t.checkbox && (t.checkbox.dispose(), t.checkbox = void 0);
    }
    setAlignment(e, t) {
      e.parentElement.classList.toggle("align-icon-with-twisty", !this._hasCheckbox && this.aligner.alignIconWithTwisty(t));
    }
    shouldHideResourceLabelIcon(e, t) {
      return !!e || !!t && !this.isFileKindThemeIcon(t);
    }
    shouldShowThemeIcon(e, t) {
      return t ? !(e && this.isFileKindThemeIcon(t)) : !1;
    }
    isFolderThemeIcon(e) {
      return e?.id === ewi.id;
    }
    isFileKindThemeIcon(e) {
      return e ? e.id === pos.id || this.isFolderThemeIcon(e) : !1;
    }
    getFileKind(e) {
      if (e.themeIcon) switch (e.themeIcon.id) {
        case pos.id:
          return Mg.FILE;
        case ewi.id:
          return Mg.FOLDER;
      }
      return e.collapsibleState === RF.Collapsed || e.collapsibleState === RF.Expanded ? Mg.FOLDER : Mg.FILE;
    }
    onDidChangeContext(e) {
      const t = [];
      for (const [n, i] of this._renderedElements) for (const r of i) (e.affectsSome(this.menus.getElementOverlayContexts(r.original.element)) || e.affectsSome(this.menus.getEntireMenuContexts())) && t.push(r.original.element);
      t.length && this._onDidChangeMenuContext.fire(t);
    }
    updateCheckboxes(e) {
      let t = [];
      this.manuallyManageCheckboxes() ? t = e : t = hqp(e), t.forEach(n => {
        const i = this._renderedElements.get(n.handle);
        i && i.forEach(r => r.rendered.checkbox?.render(n));
      }), this._onDidChangeCheckboxState.fire(t);
    }
    disposeElement(e, t, n) {
      const i = this._renderedElements.get(e.element.handle) ?? [],
        r = i.findIndex(o => n === o.rendered);
      i.length === 1 ? this._renderedElements.delete(e.element.handle) : i.length > 0 && i.splice(r, 1);
      const s = n.customDisposable;
      s && (s.dispose(), delete n.customDisposable, n.container.classList.remove("custom-rendered-dom")), n.checkbox?.dispose(), n.checkbox = void 0;
    }
    disposeTemplate(e) {
      e.resourceLabel.dispose(), e.actionBar.dispose();
    }
  };
qot.ITEM_HEIGHT = 22, qot.TREE_TEMPLATE_ID = "treeExplorer", qot = re([C(7, Gr), C(8, qt), C(9, pc), C(10, Tn), C(11, _a), C(12, wt)], qot);