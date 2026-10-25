var uGE = D(3998, null),
  dGE = new pn("customTreeView", !1),
  hGE = class extends LHe {},
  _jc = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g) {
      super(), this.id = t, this._title = e, this.themeService = n, this.instantiationService = i, this.commandService = r, this.configurationService = s, this.progressService = o, this.contextMenuService = a, this.keybindingService = l, this.notificationService = c, this.viewDescriptorService = u, this.hoverService = d, this.contextKeyService = h, this.activityService = p, this.logService = f, this.openerService = g, this.isVisible = !1, this._hasIconForParentNode = !1, this._hasIconForLeafNode = !1, this.focused = !1, this._canSelectMany = !1, this._manuallyManageCheckboxes = !1, this.elementsToRefresh = [], this.lastSelection = [], this._onDidExpandItem = this._register(new Ze()), this.onDidExpandItem = this._onDidExpandItem.event, this._onDidCollapseItem = this._register(new Ze()), this.onDidCollapseItem = this._onDidCollapseItem.event, this._onDidChangeSelectionAndFocus = this._register(new Ze()), this.onDidChangeSelectionAndFocus = this._onDidChangeSelectionAndFocus.event, this._onDidChangeVisibility = this._register(new Ze()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, this._onDidChangeActions = this._register(new Ze()), this.onDidChangeActions = this._onDidChangeActions.event, this._onDidChangeWelcomeState = this._register(new Ze()), this.onDidChangeWelcomeState = this._onDidChangeWelcomeState.event, this._onDidChangeTitle = this._register(new Ze()), this.onDidChangeTitle = this._onDidChangeTitle.event, this._onDidChangeDescription = this._register(new Ze()), this.onDidChangeDescription = this._onDidChangeDescription.event, this._onDidChangeCheckboxState = this._register(new Ze()), this.onDidChangeCheckboxState = this._onDidChangeCheckboxState.event, this._onDidCompleteRefresh = this._register(new Ze()), this._isInitialized = !1, this.dataProviderDisposables = this._register(new Pt()), this._activity = this._register(new ei()), this.activated = !1, this.treeDisposables = this._register(new Pt()), this._height = 0, this._width = 0, this.refreshing = !1, this.root = new vjc(), this.lastActive = this.root;
    }
    initialize() {
      this._isInitialized || (this._isInitialized = !0, this.contextKeyService.bufferChangeEvents(() => {
        this.initializeShowCollapseAllAction(), this.initializeCollapseAllToggle(), this.initializeShowRefreshAction();
      }), this.treeViewDnd = this.instantiationService.createInstance(kjc, this.id), this._dragAndDropController && (this.treeViewDnd.controller = this._dragAndDropController), this._register(this.configurationService.onDidChangeConfiguration(t => {
        t.affectsConfiguration("explorer.decorations") && this.doRefresh([this.root]);
      })), this._register(this.viewDescriptorService.onDidChangeLocation(({
        views: t,
        from: e,
        to: n
      }) => {
        t.some(i => i.id === this.id) && this.tree?.updateOptions({
          overrideStyles: hjc(this.viewLocation).listOverrideStyles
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
    set dragAndDropController(t) {
      this._dragAndDropController = t, this.treeViewDnd && (this.treeViewDnd.controller = t);
    }
    get dataProvider() {
      return this._dataProvider;
    }
    set dataProvider(t) {
      if (this.dataProviderDisposables.clear(), t) {
        this.visible && this.activate();
        const e = this;
        this._dataProvider = new class {
          constructor() {
            this._isEmpty = !0, this._onDidChangeEmpty = new Ze(), this.onDidChangeEmpty = this._onDidChangeEmpty.event;
          }
          get isTreeEmpty() {
            return this._isEmpty;
          }
          async getChildren(n) {
            return (await this.getChildrenBatch(n ? [n] : void 0))?.[0];
          }
          updateEmptyState(n, i) {
            if (n.length === 1 && n[0] instanceof vjc) {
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
              for (const l of a) l.parent = o, !e.manuallyManageCheckboxes && o?.checkbox?.isChecked === !0 && l.checkbox?.isChecked === !1 && (l.checkbox.isChecked = !0, r.push(l));
            }
            return r;
          }
          async getChildrenBatch(n) {
            let i,
              r = [];
            if (n && n.every(s => !!s.children)) i = n.map(s => s.children);else {
              n = n ?? [e.root];
              const s = await (n.length === 1 && n[0] instanceof vjc ? bjc(t, void 0) : bjc(t, n));
              for (let o = 0; o < n.length; o++) {
                const a = n[o];
                a.children = s ? s[o] : void 0;
              }
              i = s ?? [], r = this.findCheckboxesUpdated(n, i);
            }
            return this.updateEmptyState(n, i), r.length > 0 && e._onDidChangeCheckboxState.fire(r), i;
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
    set message(t) {
      this._message = t, this.updateMessage(), this._onDidChangeWelcomeState.fire();
    }
    get title() {
      return this._title;
    }
    set title(t) {
      this._title = t, this._onDidChangeTitle.fire(this._title);
    }
    get description() {
      return this._description;
    }
    set description(t) {
      this._description = t, this._onDidChangeDescription.fire(this._description);
    }
    get badge() {
      return this._badge;
    }
    set badge(t) {
      if (!(this._badge?.value === t?.value && this._badge?.tooltip === t?.tooltip)) if (this._badge = t, t) {
        const e = {
          badge: new g8e(t.value, () => t.tooltip),
          priority: 50
        };
        this._activity.value = this.activityService.showViewActivity(this.id, e);
      } else this._activity.clear();
    }
    get canSelectMany() {
      return this._canSelectMany;
    }
    set canSelectMany(t) {
      const e = this._canSelectMany;
      this._canSelectMany = t, this._canSelectMany !== e && this.tree?.updateOptions({
        multipleSelectionSupport: this.canSelectMany
      });
    }
    get manuallyManageCheckboxes() {
      return this._manuallyManageCheckboxes;
    }
    set manuallyManageCheckboxes(t) {
      this._manuallyManageCheckboxes = t;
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
    initializeShowCollapseAllAction(t = !1) {
      return this.collapseAllContext || (this.collapseAllContextKey = new pn(`treeView.${this.id}.enableCollapseAll`, t, D(3999, null, this.id)), this.collapseAllContext = this.collapseAllContextKey.bindTo(this.contextKeyService)), !0;
    }
    get showCollapseAllAction() {
      return this.initializeShowCollapseAllAction(), !!this.collapseAllContext?.get();
    }
    set showCollapseAllAction(t) {
      this.initializeShowCollapseAllAction(t), this.collapseAllContext?.set(t);
    }
    initializeShowRefreshAction(t = !1) {
      this.refreshContext || (this.refreshContextKey = new pn(`treeView.${this.id}.enableRefresh`, t, D(4e3, null, this.id)), this.refreshContext = this.refreshContextKey.bindTo(this.contextKeyService));
    }
    get showRefreshAction() {
      return this.initializeShowRefreshAction(), !!this.refreshContext?.get();
    }
    set showRefreshAction(t) {
      this.initializeShowRefreshAction(t), this.refreshContext?.set(t);
    }
    registerActions() {
      const t = this;
      this._register(Ht(class extends ln {
        constructor() {
          super({
            id: `workbench.actions.treeView.${t.id}.refresh`,
            title: D(4001, null),
            menu: {
              id: Nt.ViewTitle,
              when: ft.and(ft.equals("view", t.id), t.refreshContextKey),
              group: "navigation",
              order: Number.MAX_SAFE_INTEGER - 1
            },
            icon: yt.refresh
          });
        }
        async run() {
          return t.refresh();
        }
      })), this._register(Ht(class extends ln {
        constructor() {
          super({
            id: `workbench.actions.treeView.${t.id}.collapseAll`,
            title: D(4002, null),
            menu: {
              id: Nt.ViewTitle,
              when: ft.and(ft.equals("view", t.id), t.collapseAllContextKey),
              group: "navigation",
              order: Number.MAX_SAFE_INTEGER
            },
            precondition: t.collapseAllToggleContextKey,
            icon: yt.collapseAll
          });
        }
        async run() {
          if (t.tree) return new lGE(t.tree, !0).run();
        }
      }));
    }
    setVisibility(t) {
      this.initialize(), t = !!t, this.isVisible !== t && (this.isVisible = t, this.tree && (this.isVisible ? bw(this.tree.getHTMLElement()) : P1(this.tree.getHTMLElement()), this.isVisible && this.elementsToRefresh.length && this.dataProvider && (this.doRefresh(this.elementsToRefresh), this.elementsToRefresh = [])), Mde(() => {
        this.dataProvider && this._onDidChangeVisibility.fire(this.isVisible);
      }), this.visible && this.activate());
    }
    focus(t = !0, e) {
      if (this.tree && this.root.children && this.root.children.length > 0) {
        const n = e ?? this.tree.getSelection()[0];
        n && t && this.tree.reveal(n, .5), this.tree.domFocus();
      } else this.tree && this.treeContainer && !this.treeContainer.classList.contains("hide") ? this.tree.domFocus() : this.domNode.focus();
    }
    show(t) {
      this._container = t, gr(t, this.domNode);
    }
    create() {
      this.domNode = wi(".tree-explorer-viewlet-tree-view"), this.messageElement = gr(this.domNode, wi(".message")), this.updateMessage(), this.treeContainer = gr(this.domNode, wi(".customview-tree")), this.treeContainer.classList.add("file-icon-themable-tree", "show-file-icons");
      const t = this._register(U3(this.domNode));
      this._register(t.onDidFocus(() => this.focused = !0)), this._register(t.onDidBlur(() => this.focused = !1));
    }
    createTree() {
      this.treeDisposables.clear();
      const t = vRe.bind(void 0, this.instantiationService),
        e = this.treeDisposables.add(this.instantiationService.createInstance(yjc, this.id));
      this.treeLabels = this.treeDisposables.add(this.instantiationService.createInstance(kct, this));
      const n = this.instantiationService.createInstance(fGE, this, c => this.progressService.withProgress({
          location: this.id
        }, () => c)),
        i = this.treeDisposables.add(new gGE(this.themeService)),
        r = this.treeDisposables.add(new cGE()),
        s = this.treeDisposables.add(this.instantiationService.createInstance(T3t, this.id, e, this.treeLabels, t, i, r, () => this.manuallyManageCheckboxes));
      this.treeDisposables.add(s.onDidChangeCheckboxState(c => this._onDidChangeCheckboxState.fire(c)));
      const o = this._title;
      this.tree = this.treeDisposables.add(this.instantiationService.createInstance(hGE, this.id, this.treeContainer, new mGE(), [s], n, {
        identityProvider: new pGE(),
        accessibilityProvider: {
          getAriaLabel(c) {
            if (c.accessibilityInformation) return c.accessibilityInformation.label;
            if (Zo(c.tooltip)) return c.tooltip;
            {
              if (c.resourceUri && !c.label) return null;
              let u = "";
              if (c.label) {
                const d = cO(c.label.label) ? c.label.label.value : c.label.label;
                u += d + " ";
              }
              return c.description && (u += c.description), u;
            }
          },
          getRole(c) {
            return c.accessibilityInformation?.role ?? "treeitem";
          },
          getWidgetAriaLabel() {
            return o;
          }
        },
        keyboardNavigationLabelProvider: {
          getKeyboardNavigationLabel: c => c.label ? cO(c.label.label) ? c.label.label.value : c.label.label : c.resourceUri ? Ta(st.revive(c.resourceUri)) : void 0
        },
        expandOnlyOnTwistieClick: c => !!c.command || !!c.checkbox || this.configurationService.getValue("workbench.tree.expandMode") === "doubleClick",
        collapseByDefault: c => c.collapsibleState !== VB.Expanded,
        multipleSelectionSupport: this.canSelectMany,
        dnd: this.treeViewDnd,
        overrideStyles: hjc(this.viewLocation).listOverrideStyles
      })), this.treeDisposables.add(s.onDidChangeMenuContext(c => c.forEach(u => this.tree?.rerender(u)))), this.treeDisposables.add(this.tree), e.setContextKeyService(this.tree.contextKeyService), i.tree = this.tree;
      const a = this.treeDisposables.add(new n0b(this.notificationService, () => this.tree.getSelection()));
      s.actionRunner = a, this.tree.contextKeyService.createKey(this.id, !0), dGE.bindTo(this.tree.contextKeyService).set(!0), this.treeDisposables.add(this.tree.onContextMenu(c => this.onContextMenu(e, c, a))), this.treeDisposables.add(this.tree.onDidChangeSelection(c => {
        this.lastSelection = c.elements, this.lastActive = this.tree?.getFocus()[0] ?? this.lastActive, this._onDidChangeSelectionAndFocus.fire({
          selection: this.lastSelection,
          focus: this.lastActive
        });
      })), this.treeDisposables.add(this.tree.onDidChangeFocus(c => {
        c.elements.length && c.elements[0] !== this.lastActive && (this.lastActive = c.elements[0], this.lastSelection = this.tree?.getSelection() ?? this.lastSelection, this._onDidChangeSelectionAndFocus.fire({
          selection: this.lastSelection,
          focus: this.lastActive
        }));
      })), this.treeDisposables.add(this.tree.onDidChangeCollapseState(c => {
        if (!c.node.element) return;
        const u = Array.isArray(c.node.element.element) ? c.node.element.element[0] : c.node.element.element;
        c.node.collapsed ? this._onDidCollapseItem.fire(u) : this._onDidExpandItem.fire(u);
      })), this.tree.setInput(this.root).then(() => this.updateContentAreas()), this.treeDisposables.add(this.tree.onDidOpen(async c => {
        if (!c.browserEvent || c.browserEvent.target && c.browserEvent.target.classList.contains(Qkb.checkboxClass)) return;
        const u = this.tree.getSelection(),
          d = await this.resolveCommand(u.length === 1 ? u[0] : void 0);
        if (d && e0b(d, this.contextKeyService)) {
          let h = d.arguments || [];
          (d.id === yct || d.id === Sct) && (h = [...h, c]);
          try {
            await this.commandService.executeCommand(d.id, ...h);
          } catch (p) {
            this.notificationService.error(p);
          }
        }
      })), this.treeDisposables.add(e.onDidChange(c => {
        this.tree?.hasNode(c) && this.tree?.rerender(c);
      }));
    }
    async resolveCommand(t) {
      let e = t?.command;
      return t && !e && t instanceof oAn && t.hasResolve && (await t.resolve(Qs.None), e = t.command), e;
    }
    onContextMenu(t, e, n) {
      this.hoverService.hideHover();
      const i = e.element;
      if (i === null) return;
      const r = e.browserEvent;
      r.preventDefault(), r.stopPropagation(), this.tree.setFocus([i]);
      let s = this.canSelectMany ? this.getSelection() : [];
      s.find(a => a.handle === i.handle) || (s = [i]);
      const o = t.getResourceContextActions(s);
      o.length && this.contextMenuService.showContextMenu({
        getAnchor: () => e.anchor,
        getActions: () => o,
        getActionViewItem: a => {
          const l = this.keybindingService.lookupKeybinding(a.id);
          if (l) return new Gve(a, a, {
            label: !0,
            keybinding: l.getLabel()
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
      this._message ? this.showMessage(this._message) : this.dataProvider ? this.hideMessage() : this.showMessage(uGE), this.updateContentAreas();
    }
    processMessage(t, e) {
      const n = t.value.split(`
`),
        i = [];
      let r = !1;
      for (const o of n) {
        const a = lNi(o);
        if (a.nodes.length === 1 && typeof a.nodes[0] != "string") {
          const l = a.nodes[0],
            c = document.createElement("div");
          c.classList.add("button-container");
          const u = new yRe(c, {
            title: l.title,
            secondary: r,
            supportIcons: !0,
            ...X1t
          });
          u.label = l.label, u.onDidClick(h => {
            this.openerService.open(l.href, {
              allowCommands: !0
            });
          }, null, e);
          const d = st.parse(l.href);
          if (d.scheme === Mt.command) {
            const h = Jkb(d.path);
            h && (u.enabled = this.contextKeyService.contextMatchesRules(h), e.add(this.contextKeyService.onDidChangeContext(p => {
              p.affectsSome(new Set(h.keys())) && (u.enabled = this.contextKeyService.contextMatchesRules(h));
            })));
          }
          e.add(u), r = !0, i.push(c);
        } else {
          r = !1;
          const l = this.markdownRenderer.render(new zg(o, {
            isTrusted: t.isTrusted,
            supportThemeIcons: t.supportThemeIcons,
            supportHtml: t.supportHtml
          }));
          i.push(l.element), e.add(l);
        }
      }
      const s = document.createElement("div");
      s.classList.add("rendered-message");
      for (const o of i) Vc(o) ? s.appendChild(o) : s.appendChild(o.element);
      return s;
    }
    showMessage(t) {
      if (t0b(this._messageValue) && this._messageValue.disposables.dispose(), cO(t) && !this.markdownRenderer && (this.markdownRenderer = this.instantiationService.createInstance(FY, {})), cO(t)) {
        const e = new Pt(),
          n = this.processMessage(t, e);
        this._messageValue = {
          element: n,
          disposables: e
        };
      } else this._messageValue = t;
      this.messageElement && (this.messageElement.classList.remove("hide"), this.resetMessageElement(), typeof this._messageValue == "string" && !lz(this._messageValue) ? this.messageElement.textContent = this._messageValue : t0b(this._messageValue) && this.messageElement.appendChild(this._messageValue.element), this.layout(this._height, this._width));
    }
    hideMessage() {
      this.resetMessageElement(), this.messageElement?.classList.add("hide"), this.layout(this._height, this._width);
    }
    resetMessageElement() {
      this.messageElement && ay(this.messageElement);
    }
    layout(t, e) {
      if (t && e && this.messageElement && this.treeContainer) {
        this._height = t, this._width = e;
        const n = t - YAe(this.messageElement);
        this.treeContainer.style.height = n + "px", this.tree?.layout(n, e);
      }
    }
    getOptimalWidth() {
      if (this.tree) {
        const t = this.tree.getHTMLElement(),
          e = [].slice.call(t.querySelectorAll(".outline-item-label > a"));
        return jl1(t, e);
      }
      return 0;
    }
    updateCheckboxes(t) {
      return i0b(t);
    }
    async refresh(t, e) {
      if (this.dataProvider && this.tree) {
        this.refreshing && (await sn.toPromise(this._onDidCompleteRefresh.event)), t || (t = [this.root], this.elementsToRefresh = []);
        for (const n of t) n.children = void 0;
        if (this.isVisible) {
          const n = this.updateCheckboxes(e ?? []);
          return this.doRefresh(t.concat(n));
        } else if (this.elementsToRefresh.length) {
          const n = new Set();
          this.elementsToRefresh.forEach(i => n.add(i.handle));
          for (const i of t) n.has(i.handle) || this.elementsToRefresh.push(i);
        } else this.elementsToRefresh.push(...t);
      }
    }
    async expand(t) {
      const e = this.tree;
      if (e) try {
        t = Array.isArray(t) ? t : [t];
        for (const n of t) await e.expand(n, !1);
      } catch {}
    }
    isCollapsed(t) {
      return !!this.tree?.isCollapsed(t);
    }
    setSelection(t) {
      this.tree?.setSelection(t);
    }
    getSelection() {
      return this.tree?.getSelection() ?? [];
    }
    setFocus(t) {
      this.tree && (t ? (this.focus(!0, t), this.tree.setFocus([t])) : this.tree.getFocus().length === 0 && this.tree.setFocus([]));
    }
    async reveal(t) {
      if (this.tree) return this.tree.reveal(t);
    }
    async doRefresh(t) {
      const e = this.tree;
      if (e && this.visible) {
        this.refreshing = !0;
        const n = e.getSelection();
        try {
          await Promise.all(t.map(r => e.updateChildren(r, !0, !0)));
        } catch (r) {
          this.logService.error(r);
        }
        const i = e.getSelection();
        (n.length !== i.length || n.some((r, s) => r.handle !== i[s].handle)) && (this.lastSelection = i, this._onDidChangeSelectionAndFocus.fire({
          selection: this.lastSelection,
          focus: this.lastActive
        })), this.refreshing = !1, this._onDidCompleteRefresh.fire(), this.updateContentAreas(), this.focused && this.focus(!1), this.updateCollapseAllToggle();
      }
    }
    initializeCollapseAllToggle() {
      this.collapseAllToggleContext || (this.collapseAllToggleContextKey = new pn(`treeView.${this.id}.toggleCollapseAll`, !1, D(4003, null, this.id)), this.collapseAllToggleContext = this.collapseAllToggleContextKey.bindTo(this.contextKeyService));
    }
    updateCollapseAllToggle() {
      this.showCollapseAllAction && (this.initializeCollapseAllToggle(), this.collapseAllToggleContext?.set(!!this.root.children && this.root.children.length > 0 && this.root.children.some(t => t.collapsibleState !== VB.None)));
    }
    updateContentAreas() {
      const t = !this.root.children || this.root.children.length === 0;
      this._messageValue && t && !this.refreshing && this.treeContainer ? (this.dragAndDropController || this.treeContainer.classList.add("hide"), this.domNode.setAttribute("tabindex", "0")) : this.treeContainer && (this.treeContainer.classList.remove("hide"), this.domNode === Y0() && this.focus(), this.domNode.removeAttribute("tabindex"));
    }
    get container() {
      return this._container;
    }
    getNodeByHandle(t) {
      if (!this.tree) return null;
      const e = n => {
        if (n.handle === t) return n;
        if (n.children) for (const i of n.children) {
          const r = e(i);
          if (r) return r;
        }
        return null;
      };
      return e(this.root);
    }
  };
_jc = Ae([F(2, Ul), F(3, _n), F(4, sr), F(5, fi), F(6, HS), F(7, Og), F(8, Nl), F(9, $r), F(10, KS), F(11, iv), F(12, Dr), F(13, Ere), F(14, Ni), F(15, oc)], _jc);
var pGE = class {
    getId(t) {
      return t.handle;
    }
  },
  mGE = class {
    getHeight(t) {
      return T3t.ITEM_HEIGHT;
    }
    getTemplateId(t) {
      return T3t.TREE_TEMPLATE_ID;
    }
  };
async function bjc(t, e) {
  return t.getChildrenBatch ? t.getChildrenBatch(e) : e ? Promise.all(e.map(n => t.getChildren(n).then(i => i ?? []))) : [await t.getChildren()].filter(n => n !== void 0);
}
var fGE = class {
    constructor(t, e) {
      this.treeView = t, this.withProgress = e;
    }
    hasChildren(t) {
      return !!this.treeView.dataProvider && t.collapsibleState !== VB.None;
    }
    async getChildren(t) {
      const e = this.treeView.dataProvider;
      if (!e) return [];
      this.batch === void 0 ? this.batch = {
        elements: [t],
        promise: void 0
      } : this.batch.elements.push(t);
      const n = this.batch.elements.length - 1,
        i = this.batch;
      return new Promise((r, s) => {
        setTimeout(async () => {
          this.batch = void 0, i.promise || (i.promise = this.withProgress(bjc(e, i.elements)));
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
  T3t = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h) {
      super(), this.treeViewId = t, this.menus = e, this.labels = n, this.actionViewItemProvider = i, this.aligner = r, this.checkboxStateHandler = s, this.manuallyManageCheckboxes = o, this.themeService = a, this.configurationService = l, this.labelService = c, this.contextKeyService = u, this.hoverService = d, this._onDidChangeCheckboxState = this._register(new Ze()), this.onDidChangeCheckboxState = this._onDidChangeCheckboxState.event, this._onDidChangeMenuContext = this._register(new Ze()), this.onDidChangeMenuContext = this._onDidChangeMenuContext.event, this._hasCheckbox = !1, this._renderedElements = new Map(), this._hoverDelegate = this._register(h.createInstance(Knt, "mouse", void 0, {})), this._register(this.themeService.onDidFileIconThemeChange(() => this.rerender())), this._register(this.themeService.onDidColorThemeChange(() => this.rerender())), this._register(s.onDidChangeCheckboxState(p => {
        this.updateCheckboxes(p);
      })), this._register(this.contextKeyService.onDidChangeContext(p => this.onDidChangeContext(p)));
    }
    get templateId() {
      return T3t.TREE_TEMPLATE_ID;
    }
    set actionRunner(t) {
      this._actionRunner = t;
    }
    renderTemplate(t) {
      t.classList.add("custom-view-tree-node-item");
      const e = gr(t, wi("")),
        n = this.labels.create(t, {
          supportHighlights: !0,
          hoverDelegate: this._hoverDelegate
        }),
        i = eHe(n.element, wi(".custom-view-tree-node-item-icon")),
        r = gr(n.element, wi(".actions")),
        s = new cR(r, {
          actionViewItemProvider: this.actionViewItemProvider
        });
      return {
        resourceLabel: n,
        icon: i,
        checkboxContainer: e,
        actionBar: s,
        container: t
      };
    }
    getHover(t, e, n) {
      return !(n instanceof oAn) || !n.hasResolve ? e && !n.tooltip ? void 0 : n.tooltip === void 0 ? cO(t) ? {
        markdown: t,
        markdownNotSupportedFallback: t.value
      } : t : Zo(n.tooltip) ? n.tooltip !== "" ? n.tooltip : void 0 : {
        markdown: n.tooltip,
        markdownNotSupportedFallback: e ? void 0 : dci(n.tooltip)
      } : {
        markdown: typeof n.tooltip == "string" ? n.tooltip : i => new Promise(r => {
          n.resolve(i).then(() => r(n.tooltip));
        }),
        markdownNotSupportedFallback: e ? void 0 : t ? cO(t) ? t.value : t : ""
      };
    }
    processLabel(t, e) {
      if (!cO(t)) return {
        label: t
      };
      let n = t.value,
        i = !1,
        r = !1,
        s = !1;
      function o(c) {
        if (e) for (const u of e) u.start -= c, u.end -= c;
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
      function l() {
        let c = !1;
        for (const u of a) if (n.startsWith(u.open) && n.endsWith(u.close)) {
          if (e && e.some(d => d.start < u.open.length || d.end > n.length - u.close.length)) return !1;
          u.mark(), n = n.substring(u.open.length, n.length - u.close.length), o(u.open.length), c = !0;
        }
        return c;
      }
      for (let c = 0; c < 10 && l(); c++);
      return {
        label: n,
        bold: i,
        italic: r,
        strikethrough: s,
        supportIcons: t.supportThemeIcons
      };
    }
    renderElement(t, e, n) {
      const i = t.element,
        r = i.resourceUri ? st.revive(i.resourceUri) : null,
        s = i.label ? i.label : r ? {
          label: Ta(r)
        } : void 0,
        o = Zo(i.description) ? i.description : r && i.description === !0 ? this.labelService.getUriLabel(Dc(r), {
          relative: !0
        }) : void 0,
        a = s ? cO(s.label) ? s.label.value : s.label : void 0,
        l = s?.highlights && a ? s.highlights.map(([w, T]) => {
          if (w < 0 && (w = a.length + w), T < 0 && (T = a.length + T), w >= a.length || T > a.length) return {
            start: 0,
            end: 0
          };
          if (w > T) {
            const I = w;
            w = T, T = I;
          }
          return {
            start: w,
            end: T
          };
        }) : void 0,
        {
          label: c,
          bold: u,
          italic: d,
          strikethrough: h,
          supportIcons: p
        } = this.processLabel(s?.label, l),
        f = this.themeService.getColorTheme().type === Lg.LIGHT ? i.icon : i.iconDark,
        g = f ? st.revive(f) : void 0,
        _ = this.getHover(s?.label, r, i);
      n.actionBar.clear(), n.icon.style.color = "";
      let b = !0;
      i.command && (b = e0b(i.command, this.contextKeyService)), this.renderCheckbox(i, n);
      const y = i;
      if (y.customRenderedDom) {
        n.container.appendChild(y.customRenderedDom.getDom()), n.container.classList.add("custom-rendered-dom");
        const w = n.container.closest(".monaco-list-row");
        w && w.classList.add("custom-tree-view-item-parent"), n.customDisposable = y.customRenderedDom.disposable;
        const T = this._renderedElements.get(t.element.handle) ?? [];
        this._renderedElements.set(t.element.handle, [...T, {
          original: t,
          rendered: n
        }]);
        return;
      }
      if (r) {
        const w = this.configurationService.getValue("explorer.decorations"),
          T = r || st.parse("missing:_icon_resource");
        n.resourceLabel.setResource({
          name: c,
          description: o,
          resource: T
        }, {
          fileKind: this.getFileKind(i),
          title: _,
          hideIcon: this.shouldHideResourceLabelIcon(g, i.themeIcon),
          fileDecorations: w,
          extraClasses: ["custom-view-tree-node-item-resourceLabel"],
          matches: l || _0e(t.filterData),
          bold: u,
          italic: d,
          strikethrough: h || s?.strikethrough,
          disabledCommand: !b,
          labelEscapeNewLines: !0,
          forceLabel: !!i.label,
          supportIcons: p
        });
      } else n.resourceLabel.setResource({
        name: c,
        description: o
      }, {
        title: _,
        hideIcon: !0,
        extraClasses: ["custom-view-tree-node-item-resourceLabel"],
        matches: l || _0e(t.filterData),
        bold: u,
        italic: d,
        strikethrough: h || s?.strikethrough,
        disabledCommand: !b,
        labelEscapeNewLines: !0,
        supportIcons: p
      });
      if (g) n.icon.className = "custom-view-tree-node-item-icon", n.icon.style.backgroundImage = Iz(g);else {
        let w;
        this.shouldShowThemeIcon(!!r, i.themeIcon) && (w = ni.asClassName(i.themeIcon), i.themeIcon.color && (n.icon.style.color = this.themeService.getColorTheme().getColor(i.themeIcon.color.id)?.toString() ?? "")), n.icon.className = w ? `custom-view-tree-node-item-icon ${w}` : "", n.icon.style.backgroundImage = "";
      }
      b || (n.icon.className = n.icon.className + " disabled", n.container.parentElement && (n.container.parentElement.className = n.container.parentElement.className + " disabled")), n.actionBar.context = {
        $treeViewId: this.treeViewId,
        $treeItemHandle: i.handle
      };
      const S = this.menus.getResourceActions([i]);
      n.actionBar.push(S, {
        icon: !0,
        label: !1
      }), this._actionRunner && (n.actionBar.actionRunner = this._actionRunner), this.setAlignment(n.container, i);
      const k = this._renderedElements.get(t.element.handle) ?? [];
      this._renderedElements.set(t.element.handle, [...k, {
        original: t,
        rendered: n
      }]);
    }
    rerender() {
      const t = new Set(this._renderedElements.keys());
      for (const e of t) {
        const n = this._renderedElements.get(e) ?? [];
        for (const i of n) this.disposeElement(i.original, 0, i.rendered), this.renderElement(i.original, 0, i.rendered);
      }
    }
    renderCheckbox(t, e) {
      if (t.checkbox) {
        if (this._hasCheckbox || (this._hasCheckbox = !0, this.rerender()), !e.checkbox) {
          const n = new Qkb(e.checkboxContainer, this.checkboxStateHandler, this._hoverDelegate, this.hoverService);
          e.checkbox = n;
        }
        e.checkbox.render(t);
      } else e.checkbox && (e.checkbox.dispose(), e.checkbox = void 0);
    }
    setAlignment(t, e) {
      t.parentElement.classList.toggle("align-icon-with-twisty", !this._hasCheckbox && this.aligner.alignIconWithTwisty(e));
    }
    shouldHideResourceLabelIcon(t, e) {
      return !!t || !!e && !this.isFileKindThemeIcon(e);
    }
    shouldShowThemeIcon(t, e) {
      return e ? !(t && this.isFileKindThemeIcon(e)) : !1;
    }
    isFolderThemeIcon(t) {
      return t?.id === Uxr.id;
    }
    isFileKindThemeIcon(t) {
      return t ? t.id === dYo.id || this.isFolderThemeIcon(t) : !1;
    }
    getFileKind(t) {
      if (t.themeIcon) switch (t.themeIcon.id) {
        case dYo.id:
          return Ek.FILE;
        case Uxr.id:
          return Ek.FOLDER;
      }
      return t.collapsibleState === VB.Collapsed || t.collapsibleState === VB.Expanded ? Ek.FOLDER : Ek.FILE;
    }
    onDidChangeContext(t) {
      const e = [];
      for (const [n, i] of this._renderedElements) for (const r of i) (t.affectsSome(this.menus.getElementOverlayContexts(r.original.element)) || t.affectsSome(this.menus.getEntireMenuContexts())) && e.push(r.original.element);
      e.length && this._onDidChangeMenuContext.fire(e);
    }
    updateCheckboxes(t) {
      let e = [];
      this.manuallyManageCheckboxes() ? e = t : e = i0b(t), e.forEach(n => {
        const i = this._renderedElements.get(n.handle);
        i && i.forEach(r => r.rendered.checkbox?.render(n));
      }), this._onDidChangeCheckboxState.fire(e);
    }
    disposeElement(t, e, n) {
      const i = this._renderedElements.get(t.element.handle) ?? [],
        r = i.findIndex(o => n === o.rendered);
      i.length === 1 ? this._renderedElements.delete(t.element.handle) : i.length > 0 && i.splice(r, 1);
      const s = n.customDisposable;
      s && (s.dispose(), delete n.customDisposable, n.container.classList.remove("custom-rendered-dom")), n.checkbox?.dispose(), n.checkbox = void 0;
    }
    disposeTemplate(t) {
      t.resourceLabel.dispose(), t.actionBar.dispose();
    }
  };
T3t.ITEM_HEIGHT = 22, T3t.TREE_TEMPLATE_ID = "treeExplorer", T3t = Ae([F(7, Ul), F(8, fi), F(9, Kp), F(10, Dr), F(11, iv), F(12, _n)], T3t);