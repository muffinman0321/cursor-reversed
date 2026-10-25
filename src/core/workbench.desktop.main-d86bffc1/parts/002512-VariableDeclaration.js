var YDy = eqp,
  XDy = class extends Ee {
    constructor(e, t = {}) {
      super(), this.dndContext = {
        draggable: null
      }, this.paneItems = [], this.orthogonalSize = 0, this.size = 0, this.animationTimer = void 0, this._onDidDrop = this._register(new be()), this.onDidDrop = this._onDidDrop.event, this.dnd = t.dnd, this.orientation = t.orientation ?? 0, this.element = Ze(e, ze(".monaco-pane-view")), this.splitview = this._register(new $V(this.element, {
        orientation: this.orientation
      })), this.onDidSashReset = this.splitview.onDidSashReset, this.onDidSashChange = this.splitview.onDidSashChange, this.onDidScroll = this.splitview.onDidScroll;
      const n = this._register(new We()),
        i = this._register(new _p(this.element, "keydown")),
        r = It.map(It.filter(i.event, s => cu(s.target) && s.target.classList.contains("pane-header"), n), s => new Cu(s), n);
      this._register(It.filter(r, s => s.keyCode === 16, n)(() => this.focusPrevious())), this._register(It.filter(r, s => s.keyCode === 18, n)(() => this.focusNext()));
    }
    addPane(e, t, n = this.splitview.length) {
      const i = new We();
      e.onDidChangeExpansionState(this.setupAnimation, this, i);
      const r = {
        pane: e,
        disposable: i
      };
      if (this.paneItems.splice(n, 0, r), e.orientation = this.orientation, e.orthogonalSize = this.orthogonalSize, this.splitview.addView(e, t, n), this.dnd) {
        const s = new YDy(e, this.dnd, this.dndContext);
        i.add(s), i.add(s.onDidDrop(this._onDidDrop.fire, this._onDidDrop));
      }
    }
    removePane(e) {
      const t = this.paneItems.findIndex(i => i.pane === e);
      if (t === -1) return;
      this.splitview.removeView(t, e.isExpanded() ? _R.Distribute : void 0), this.paneItems.splice(t, 1)[0].disposable.dispose();
    }
    movePane(e, t) {
      const n = this.paneItems.findIndex(s => s.pane === e),
        i = this.paneItems.findIndex(s => s.pane === t);
      if (n === -1 || i === -1) return;
      const [r] = this.paneItems.splice(n, 1);
      this.paneItems.splice(i, 0, r), this.splitview.moveView(n, i);
    }
    resizePane(e, t) {
      const n = this.paneItems.findIndex(i => i.pane === e);
      n !== -1 && this.splitview.resizeView(n, t);
    }
    getPaneSize(e) {
      const t = this.paneItems.findIndex(n => n.pane === e);
      return t === -1 ? -1 : this.splitview.getViewSize(t);
    }
    layout(e, t) {
      this.orthogonalSize = this.orientation === 0 ? t : e, this.size = this.orientation === 1 ? t : e;
      for (const n of this.paneItems) n.pane.orthogonalSize = this.orthogonalSize;
      this.splitview.layout(this.size);
    }
    setBoundarySashes(e) {
      this.boundarySashes = e, this.updateSplitviewOrthogonalSashes(e);
    }
    updateSplitviewOrthogonalSashes(e) {
      this.orientation === 0 ? (this.splitview.orthogonalStartSash = e?.left, this.splitview.orthogonalEndSash = e?.right) : this.splitview.orthogonalEndSash = e?.bottom;
    }
    flipOrientation(e, t) {
      this.orientation = this.orientation === 0 ? 1 : 0;
      const n = this.paneItems.map(s => this.getPaneSize(s.pane));
      this.splitview.dispose(), Hd(this.element), this.splitview = this._register(new $V(this.element, {
        orientation: this.orientation
      })), this.updateSplitviewOrthogonalSashes(this.boundarySashes);
      const i = this.orientation === 0 ? t : e,
        r = this.orientation === 1 ? t : e;
      this.paneItems.forEach((s, o) => {
        s.pane.orthogonalSize = i, s.pane.orientation = this.orientation;
        const a = this.size === 0 ? 0 : r * n[o] / this.size;
        this.splitview.addView(s.pane, a, o);
      }), this.size = r, this.orthogonalSize = i, this.splitview.layout(this.size);
    }
    setupAnimation() {
      typeof this.animationTimer == "number" && Ii(this.element).clearTimeout(this.animationTimer), this.element.classList.add("animated"), this.animationTimer = Ii(this.element).setTimeout(() => {
        this.animationTimer = void 0, this.element.classList.remove("animated");
      }, 200);
    }
    getPaneHeaderElements() {
      return [...this.element.querySelectorAll(".pane-header")];
    }
    focusPrevious() {
      const e = this.getPaneHeaderElements(),
        t = e.indexOf(this.element.ownerDocument.activeElement);
      t !== -1 && e[Math.max(t - 1, 0)].focus();
    }
    focusNext() {
      const e = this.getPaneHeaderElements(),
        t = e.indexOf(this.element.ownerDocument.activeElement);
      t !== -1 && e[Math.min(t + 1, e.length - 1)].focus();
    }
    dispose() {
      super.dispose(), this.paneItems.forEach(e => e.disposable.dispose());
    }
  };
gn(), Ct(), Hr(), we(), Ir(), ut(), mm(), ni(), Sn(), dn(), ka(), nt(), Vn(), oc(), us(), di(), I(), we(), Ct(), ni(), dn(), mm();
var ZDy = class extends Ee {
    constructor(e, t, n, i) {
      super(), this.options = t, this.menuService = n, this.contextKeyService = i, this._primaryActions = [], this._secondaryActions = [], this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this.disposables = this._register(new We()), this.menu = this._register(n.createMenu(e, i)), this._register(this.menu.onDidChange(() => this.updateActions())), this.updateActions();
    }
    get primaryActions() {
      return this._primaryActions;
    }
    get secondaryActions() {
      return this._secondaryActions;
    }
    updateActions() {
      this.disposables.clear();
      const e = dN(this.menu.getActions(this.options));
      this._primaryActions = e.primary, this._secondaryActions = e.secondary, this.disposables.add(this.updateSubmenus([...this._primaryActions, ...this._secondaryActions], {})), this._onDidChange.fire();
    }
    updateSubmenus(e, t) {
      const n = new We();
      for (const i of e) if (i instanceof d2 && !t[i.item.submenu.id]) {
        const r = t[i.item.submenu.id] = n.add(this.menuService.createMenu(i.item.submenu, this.contextKeyService));
        n.add(r.onDidChange(() => this.updateActions())), n.add(this.updateSubmenus(i.actions, t));
      }
      return n;
    }
  },
  een = class extends Ee {
    constructor(e, t, n, i, r) {
      super(), this.menuId = e, this.contextMenuId = t, this.options = n, this.contextKeyService = i, this.menuService = r, this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this.menuActions = this._register(new ZDy(e, this.options, r, i)), this._register(this.menuActions.onDidChange(() => this._onDidChange.fire()));
    }
    getPrimaryActions() {
      return this.menuActions.primaryActions;
    }
    getSecondaryActions() {
      return this.menuActions.secondaryActions;
    }
    getContextMenuActions() {
      if (this.contextMenuId) {
        const e = this.menuService.getMenuActions(this.contextMenuId, this.contextKeyService, this.options);
        return dN(e).secondary;
      }
      return [];
    }
  };
een = re([C(3, Tn), C(4, hu)], een), olr(), My(), bd(), Op(), Id(), mc(), ep(), Xn();
var njn = new Le("Views");
Fn.appendMenuItem(Le.ViewContainerTitle, {
  submenu: njn,
  title: k(4010, null),
  order: 1
});
var tqp = class WJm extends GW {
  constructor(t, n, i, r, s) {
    super(s), this.paneElement = t, this.orientation = n, this.bounds = i, this.location = r, this.cleanupOverlayScheduler = this._register(new sc(() => this.dispose(), 300)), this.create();
  }
  get currentDropOperation() {
    return this._currentDropOperation;
  }
  get disposed() {
    return !!this._disposed;
  }
  create() {
    this.container = ze("div", {
      id: WJm.OVERLAY_ID
    }), this.container.style.top = "0px", this.paneElement.appendChild(this.container), this.paneElement.classList.add("dragged-over"), this._register(en(() => {
      this.container.remove(), this.paneElement.classList.remove("dragged-over");
    })), this.overlay = ze(".pane-overlay-indicator"), this.container.appendChild(this.overlay), this.registerListeners(), this.updateStyles();
  }
  updateStyles() {
    this.overlay.style.backgroundColor = this.getColor(this.location === 1 ? Cur : IEt) || "";
    const t = this.getColor(qb);
    this.overlay.style.outlineColor = t || "", this.overlay.style.outlineOffset = t ? "-2px" : "", this.overlay.style.outlineStyle = t ? "dashed" : "", this.overlay.style.outlineWidth = t ? "2px" : "", this.overlay.style.borderColor = t || "", this.overlay.style.borderStyle = "solid", this.overlay.style.borderWidth = "0px";
  }
  registerListeners() {
    this._register(new BW(this.container, {
      onDragOver: t => {
        this.positionOverlay(t.offsetX, t.offsetY), this.cleanupOverlayScheduler.isScheduled() && this.cleanupOverlayScheduler.cancel();
      },
      onDragLeave: t => this.dispose(),
      onDragEnd: t => this.dispose(),
      onDrop: t => {
        this.dispose();
      }
    })), this._register(Yt(this.container, On.MOUSE_OVER, () => {
      this.cleanupOverlayScheduler.isScheduled() || this.cleanupOverlayScheduler.schedule();
    }));
  }
  positionOverlay(t, n) {
    const i = this.paneElement.clientWidth,
      r = this.paneElement.clientHeight,
      s = i / 2,
      o = r / 2;
    let a;
    switch (this.orientation === Ap.VERTICAL ? n < o ? a = 0 : n >= o && (a = 1) : this.orientation === Ap.HORIZONTAL && (t < s ? a = 2 : t >= s && (a = 3)), a) {
      case 0:
        this.doPositionOverlay({
          top: "0",
          left: "0",
          width: "100%",
          height: "50%"
        });
        break;
      case 1:
        this.doPositionOverlay({
          bottom: "0",
          left: "0",
          width: "100%",
          height: "50%"
        });
        break;
      case 2:
        this.doPositionOverlay({
          top: "0",
          left: "0",
          width: "50%",
          height: "100%"
        });
        break;
      case 3:
        this.doPositionOverlay({
          top: "0",
          right: "0",
          width: "50%",
          height: "100%"
        });
        break;
      default:
        {
          let c = "0",
            l = "0",
            u = "100%",
            h = "100%";
          if (this.bounds) {
            const p = this.container.getBoundingClientRect();
            c = `${this.bounds.top - p.top}px`, l = `${this.bounds.left - p.left}px`, h = `${this.bounds.bottom - this.bounds.top}px`, u = `${this.bounds.right - this.bounds.left}px`;
          }
          this.doPositionOverlay({
            top: c,
            left: l,
            width: u,
            height: h
          });
        }
    }
    this.orientation === Ap.VERTICAL && r <= 25 || this.orientation === Ap.HORIZONTAL && i <= 25 ? this.doUpdateOverlayBorder(a) : this.doUpdateOverlayBorder(void 0), this.overlay.style.opacity = "1", setTimeout(() => this.overlay.classList.add("overlay-move-transition"), 0), this._currentDropOperation = a;
  }
  doUpdateOverlayBorder(t) {
    this.overlay.style.borderTopWidth = t === 0 ? "2px" : "0px", this.overlay.style.borderLeftWidth = t === 2 ? "2px" : "0px", this.overlay.style.borderBottomWidth = t === 1 ? "2px" : "0px", this.overlay.style.borderRightWidth = t === 3 ? "2px" : "0px";
  }
  doPositionOverlay(t) {
    this.container.style.height = "100%", this.overlay.style.top = t.top || "", this.overlay.style.left = t.left || "", this.overlay.style.bottom = t.bottom || "", this.overlay.style.right = t.right || "", this.overlay.style.width = t.width, this.overlay.style.height = t.height;
  }
  contains(t) {
    return t === this.container || t === this.overlay;
  }
  dispose() {
    super.dispose(), this._disposed = !0;
  }
};
tqp.OVERLAY_ID = "monaco-pane-drop-overlay";
var Hyr = tqp,
  eia = class extends een {
    constructor(e, t, n, i, r) {
      const s = i.createScoped(e);
      s.createKey("viewContainer", t.id);
      const o = s.createKey("viewContainerLocation", Unt(n.getViewContainerLocation(t)));
      super(Le.ViewContainerTitle, Le.ViewContainerTitleContext, {
        shouldForwardArgs: !0,
        renderShortTitle: !0
      }, s, r), this._register(s), this._register(It.filter(n.onDidChangeContainerLocation, a => a.viewContainer === t)(() => o.set(Unt(n.getViewContainerLocation(t)))));
    }
  };
eia = re([C(2, ah), C(3, Tn), C(4, hu)], eia);
var s7 = class extends nXt {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
    super(e, a, c), this.options = t, this.instantiationService = n, this.configurationService = i, this.layoutService = r, this.contextMenuService = s, this.extensionService = o, this.storageService = c, this.contextService = l, this.viewDescriptorService = u, this.logService = h, this.paneItems = [], this.visible = !1, this.areExtensionsReady = !1, this.didLayout = !1, this._onTitleAreaUpdate = this._register(new be()), this.onTitleAreaUpdate = this._onTitleAreaUpdate.event, this._onDidChangeVisibility = this._register(new be()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, this._onDidAddViews = this._register(new be()), this.onDidAddViews = this._onDidAddViews.event, this._onDidRemoveViews = this._register(new be()), this.onDidRemoveViews = this._onDidRemoveViews.event, this._onDidChangeViewVisibility = this._register(new be()), this.onDidChangeViewVisibility = this._onDidChangeViewVisibility.event, this._onDidFocusView = this._register(new be()), this.onDidFocusView = this._onDidFocusView.event, this._onDidBlurView = this._register(new be()), this.onDidBlurView = this._onDidBlurView.event;
    const p = this.viewDescriptorService.getViewContainerById(e);
    if (!p) throw new Error("Could not find container");
    this.viewContainer = p, this.visibleViewsStorageId = `${e}.numberOfVisibleViews`, this.visibleViewsCountFromCache = this.storageService.getNumber(this.visibleViewsStorageId, 1, void 0), this.viewContainerModel = this.viewDescriptorService.getViewContainerModel(p);
  }
  get onDidSashChange() {
    return al(this.paneview).onDidSashChange;
  }
  get panes() {
    return this.paneItems.map(e => e.pane);
  }
  get views() {
    return this.panes;
  }
  get length() {
    return this.paneItems.length;
  }
  get menuActions() {
    return this._menuActions;
  }
  create(e) {
    const t = this.options;
    t.orientation = this.orientation, this.paneview = this._register(new XDy(e, this.options)), this._boundarySashes && this.paneview.setBoundarySashes(this._boundarySashes), this._register(this.paneview.onDidDrop(({
      from: a,
      to: c
    }) => this.movePane(a, c))), this._register(this.paneview.onDidScroll(a => this.onDidScrollPane())), this._register(this.paneview.onDidSashReset(a => this.onDidSashReset(a))), this._register(Yt(e, On.CONTEXT_MENU, a => this.showContextMenu(new sb(Ii(e), a)))), this._register(ZT.addTarget(e)), this._register(Yt(e, sv.Contextmenu, a => this.showContextMenu(new sb(Ii(e), a)))), this._menuActions = this._register(this.instantiationService.createInstance(eia, this.paneview.element, this.viewContainer)), this._register(this._menuActions.onDidChange(() => this.updateTitleArea()));
    let n;
    const i = () => {
        const a = e.getBoundingClientRect(),
          c = this.panes[this.panes.length - 1].element.getBoundingClientRect(),
          l = this.orientation === Ap.VERTICAL ? c.bottom : a.top,
          u = this.orientation === Ap.HORIZONTAL ? c.right : a.left;
        return {
          top: l,
          bottom: a.bottom,
          left: u,
          right: a.right
        };
      },
      r = (a, c) => c.x >= a.left && c.x <= a.right && c.y >= a.top && c.y <= a.bottom;
    let s;
    this._register(tWe.INSTANCE.registerTarget(e, {
      onDragEnter: a => {
        if (s = i(), n && n.disposed && (n = void 0), !n && r(s, a.eventData)) {
          const c = a.dragAndDropData.getData();
          if (c.type === "view") {
            const l = this.viewDescriptorService.getViewContainerByViewId(c.id),
              u = this.viewDescriptorService.getViewDescriptorById(c.id);
            if (l !== this.viewContainer && (!u || !u.canMoveView || this.viewContainer.rejectAddedViews)) return;
            n = new Hyr(e, void 0, s, this.viewDescriptorService.getViewContainerLocation(this.viewContainer), this.themeService);
          }
          if (c.type === "composite" && c.id !== this.viewContainer.id) {
            const l = this.viewDescriptorService.getViewContainerById(c.id),
              u = this.viewDescriptorService.getViewContainerModel(l).allViewDescriptors;
            !u.some(h => !h.canMoveView) && u.length > 0 && (n = new Hyr(e, void 0, s, this.viewDescriptorService.getViewContainerLocation(this.viewContainer), this.themeService));
          }
        }
      },
      onDragOver: a => {
        n && n.disposed && (n = void 0), n && !r(s, a.eventData) && (n.dispose(), n = void 0), r(s, a.eventData) && zIt(a.eventData.dataTransfer, "move", n !== void 0);
      },
      onDragLeave: a => {
        n?.dispose(), n = void 0;
      },
      onDrop: a => {
        if (n) {
          const c = a.dragAndDropData.getData(),
            l = [];
          if (c.type === "composite" && c.id !== this.viewContainer.id) {
            const h = this.viewDescriptorService.getViewContainerById(c.id),
              p = this.viewDescriptorService.getViewContainerModel(h).allViewDescriptors;
            p.some(g => !g.canMoveView) || l.push(...p);
          } else if (c.type === "view") {
            const h = this.viewDescriptorService.getViewContainerByViewId(c.id),
              p = this.viewDescriptorService.getViewDescriptorById(c.id);
            h !== this.viewContainer && p && p.canMoveView && this.viewDescriptorService.moveViewsToContainer([p], this.viewContainer, void 0, "dnd");
          }
          const u = this.panes.length;
          if (l.length > 0 && this.viewDescriptorService.moveViewsToContainer(l, this.viewContainer, void 0, "dnd"), u > 0) for (const h of l) {
            const p = this.panes.find(g => g.id === h.id);
            p && this.movePane(p, this.panes[this.panes.length - 1]);
          }
        }
        n?.dispose(), n = void 0;
      }
    })), this._register(this.onDidSashChange(() => this.saveViewSizes())), this._register(this.viewContainerModel.onDidAddVisibleViewDescriptors(a => this.onDidAddViewDescriptors(a))), this._register(this.viewContainerModel.onDidRemoveVisibleViewDescriptors(a => this.onDidRemoveViewDescriptors(a)));
    const o = this.viewContainerModel.visibleViewDescriptors.map((a, c) => {
      const l = this.viewContainerModel.getSize(a.id),
        u = this.viewContainerModel.isCollapsed(a.id);
      return {
        viewDescriptor: a,
        index: c,
        size: l,
        collapsed: u
      };
    });
    o.length && this.onDidAddViewDescriptors(o), this.extensionService.whenInstalledExtensionsRegistered().then(() => {
      this._store.isDisposed || (this.areExtensionsReady = !0, this.panes.length && (this.updateTitleArea(), this.updateViewHeaders()), this._register(this.configurationService.onDidChangeConfiguration(a => {
        a.affectsConfiguration("workbench.activityBar.location") && this.updateViewHeaders();
      })));
    }), this._register(this.viewContainerModel.onDidChangeActiveViewDescriptors(() => this._onTitleAreaUpdate.fire()));
  }
  getTitle() {
    const e = this.viewContainerModel.title;
    if (this.isViewMergedWithContainer()) {
      const t = this.paneItems[0].pane.singleViewPaneContainerTitle;
      if (t) return t;
      const n = this.paneItems[0].pane.title;
      return e === n ? n : n ? `${n}` : e;
    }
    return e;
  }
  showContextMenu(e) {
    for (const t of this.paneItems) if (lw(e.target, t.pane.element)) return;
    e.stopPropagation(), e.preventDefault(), this.contextMenuService.showContextMenu({
      getAnchor: () => e,
      getActions: () => this.menuActions?.getContextMenuActions() ?? []
    });
  }
  getActionsContext() {
    if (this.isViewMergedWithContainer()) return this.panes[0].getActionsContext();
  }
  getActionViewItem(e, t) {
    return this.isViewMergedWithContainer() ? this.paneItems[0].pane.createActionViewItem(e, t) : ED(this.instantiationService, e, t);
  }
  focus() {
    let e;
    if (this.lastFocusedPane) e = this.lastFocusedPane;else if (this.paneItems.length > 0) {
      for (const {
        pane: t
      } of this.paneItems) if (t.isExpanded()) {
        e = t;
        break;
      }
    }
    e && e.focus();
  }
  get orientation() {
    switch (this.viewDescriptorService.getViewContainerLocation(this.viewContainer)) {
      case 0:
      case 2:
        return Ap.VERTICAL;
      case 1:
        return U2(this.layoutService.getPanelPosition()) ? Ap.HORIZONTAL : Ap.VERTICAL;
    }
    return Ap.VERTICAL;
  }
  layout(e) {
    this.paneview && (this.paneview.orientation !== this.orientation && this.paneview.flipOrientation(e.height, e.width), this.paneview.layout(e.height, e.width)), this.dimension = e, this.didLayout ? this.saveViewSizes() : (this.didLayout = !0, this.restoreViewSizes());
  }
  setBoundarySashes(e) {
    this._boundarySashes = e, this.paneview?.setBoundarySashes(e);
  }
  getOptimalWidth() {
    return Math.max(...this.panes.map(n => n.getOptimalWidth() || 0)) + 16;
  }
  addPanes(e) {
    const t = this.isViewMergedWithContainer();
    for (const {
      pane: n,
      size: i,
      index: r,
      disposable: s
    } of e) this.addPane(n, i, s, r);
    this.updateViewHeaders(), this.isViewMergedWithContainer() !== t && this.updateTitleArea(), this._onDidAddViews.fire(e.map(({
      pane: n
    }) => n));
  }
  setVisible(e) {
    this.visible !== !!e && (this.visible = e, this._onDidChangeVisibility.fire(e)), this.panes.filter(t => t.isVisible() !== e).map(t => t.setVisible(e));
  }
  isVisible() {
    return this.visible;
  }
  updateTitleArea() {
    this._onTitleAreaUpdate.fire();
  }
  createView(e, t) {
    return this.instantiationService.createInstance(e.ctorDescriptor.ctor, ...(e.ctorDescriptor.staticArguments || []), t);
  }
  getView(e) {
    return this.panes.filter(t => t.id === e)[0];
  }
  saveViewSizes() {
    this.didLayout && this.viewContainerModel.setSizes(this.panes.map(e => ({
      id: e.id,
      size: this.getPaneSize(e)
    })));
  }
  restoreViewSizes() {
    if (this.didLayout) {
      let e;
      for (let t = 0; t < this.viewContainerModel.visibleViewDescriptors.length; t++) {
        const n = this.panes[t],
          i = this.viewContainerModel.visibleViewDescriptors[t],
          r = this.viewContainerModel.getSize(i.id);
        typeof r == "number" ? this.resizePane(n, r) : (e = e || this.computeInitialSizes(), this.resizePane(n, e.get(n.id) || 200));
      }
    }
  }
  computeInitialSizes() {
    const e = new Map();
    if (this.dimension) {
      const t = this.viewContainerModel.visibleViewDescriptors.reduce((n, {
        weight: i
      }) => n + (i || 20), 0);
      for (const n of this.viewContainerModel.visibleViewDescriptors) this.orientation === Ap.VERTICAL ? e.set(n.id, this.dimension.height * (n.weight || 20) / t) : e.set(n.id, this.dimension.width * (n.weight || 20) / t);
    }
    return e;
  }
  saveState() {
    this.panes.forEach(e => e.saveState()), this.storageService.store(this.visibleViewsStorageId, this.length, 1, 1);
  }
  onContextMenu(e, t) {
    e.stopPropagation(), e.preventDefault();
    const n = t.menuActions.getContextMenuActions();
    this.contextMenuService.showContextMenu({
      getAnchor: () => e,
      getActions: () => n
    });
  }
  openView(e, t) {
    let n = this.getView(e);
    return n || this.toggleViewVisibility(e), n = this.getView(e), n && (n.setExpanded(!0), t && n.focus()), n;
  }
  onDidAddViewDescriptors(e) {
    const t = [];
    for (const {
      viewDescriptor: i,
      collapsed: r,
      index: s,
      size: o
    } of e) {
      const a = this.createView(i, {
        id: i.id,
        title: i.name.value,
        fromExtensionId: i.extensionId,
        expanded: !r,
        singleViewPaneContainerTitle: i.singleViewPaneContainerTitle
      });
      try {
        a.render();
      } catch (c) {
        this.logService.error(`Fail to render view ${i.id}`, c);
        continue;
      }
      if (a.draggableElement) {
        const c = Yt(a.draggableElement, "contextmenu", u => {
            u.stopPropagation(), u.preventDefault(), this.onContextMenu(new sb(Ii(a.draggableElement), u), a);
          }),
          l = It.latch(It.map(a.onDidChange, () => !a.isExpanded()))(u => {
            this.viewContainerModel.setCollapsed(i.id, u);
          });
        t.push({
          pane: a,
          size: o || a.minimumSize,
          index: s,
          disposable: T_(c, l)
        });
      }
    }
    this.addPanes(t), this.restoreViewSizes();
    const n = [];
    for (const {
      pane: i
    } of t) i.setVisible(this.isVisible()), n.push(i);
    return n;
  }
  onDidRemoveViewDescriptors(e) {
    e = e.sort((n, i) => i.index - n.index);
    const t = [];
    for (const {
      index: n
    } of e) this.paneItems[n] && t.push(this.paneItems[n].pane);
    if (t.length) {
      this.removePanes(t);
      for (const n of t) n.setVisible(!1);
    }
  }
  toggleViewVisibility(e) {
    if (this.viewContainerModel.activeViewDescriptors.some(t => t.id === e)) {
      const t = !this.viewContainerModel.isVisible(e);
      this.viewContainerModel.setVisible(e, t);
    }
  }
  addPane(e, t, n, i = this.paneItems.length - 1) {
    const r = e.onDidFocus(() => {
        this._onDidFocusView.fire(e), this.lastFocusedPane = e;
      }),
      s = e.onDidBlur(() => this._onDidBlurView.fire(e)),
      o = e.onDidChangeTitleArea(() => {
        this.isViewMergedWithContainer() && this.updateTitleArea();
      }),
      a = e.onDidChangeBodyVisibility(() => this._onDidChangeViewVisibility.fire(e)),
      c = e.onDidChange(() => {
        e === this.lastFocusedPane && !e.isExpanded() && (this.lastFocusedPane = void 0);
      }),
      l = this.viewDescriptorService.getViewContainerLocation(this.viewContainer) === 1;
    e.style({
      headerForeground: Ps(l ? hrp : wrp),
      headerBackground: Ps(l ? drp : krp),
      headerBorder: Ps(l ? prp : K6o),
      dropBackground: Ps(l ? Cur : IEt),
      leftBorder: l ? Ps(q6o) : void 0
    });
    const u = new We();
    u.add(n), u.add(T_(e, r, s, o, c, a));
    const h = {
      pane: e,
      disposable: u
    };
    this.paneItems.splice(i, 0, h), al(this.paneview).addPane(e, t, i);
    let p;
    e.draggableElement && u.add(tWe.INSTANCE.registerDraggable(e.draggableElement, () => ({
      type: "view",
      id: e.id
    }), {})), u.add(tWe.INSTANCE.registerTarget(e.dropTargetElement, {
      onDragEnter: g => {
        if (!p) {
          const f = g.dragAndDropData.getData();
          if (f.type === "view" && f.id !== e.id) {
            const v = this.viewDescriptorService.getViewContainerByViewId(f.id),
              b = this.viewDescriptorService.getViewDescriptorById(f.id);
            if (v !== this.viewContainer && (!b || !b.canMoveView || this.viewContainer.rejectAddedViews)) return;
            p = new Hyr(e.dropTargetElement, this.orientation ?? Ap.VERTICAL, void 0, this.viewDescriptorService.getViewContainerLocation(this.viewContainer), this.themeService);
          }
          if (f.type === "composite" && f.id !== this.viewContainer.id && !this.viewContainer.rejectAddedViews) {
            const v = this.viewDescriptorService.getViewContainerById(f.id),
              b = this.viewDescriptorService.getViewContainerModel(v).allViewDescriptors;
            !b.some(y => !y.canMoveView) && b.length > 0 && (p = new Hyr(e.dropTargetElement, this.orientation ?? Ap.VERTICAL, void 0, this.viewDescriptorService.getViewContainerLocation(this.viewContainer), this.themeService));
          }
        }
      },
      onDragOver: g => {
        zIt(g.eventData.dataTransfer, "move", p !== void 0);
      },
      onDragLeave: g => {
        p?.dispose(), p = void 0;
      },
      onDrop: g => {
        if (p) {
          const f = g.dragAndDropData.getData(),
            v = [];
          let b;
          if (f.type === "composite" && f.id !== this.viewContainer.id && !this.viewContainer.rejectAddedViews) {
            const y = this.viewDescriptorService.getViewContainerById(f.id),
              w = this.viewDescriptorService.getViewContainerModel(y).allViewDescriptors;
            w.length > 0 && !w.some(E => !E.canMoveView) && (v.push(...w), b = w[0]);
          } else if (f.type === "view") {
            const y = this.viewDescriptorService.getViewContainerByViewId(f.id),
              w = this.viewDescriptorService.getViewDescriptorById(f.id);
            y !== this.viewContainer && w && w.canMoveView && !this.viewContainer.rejectAddedViews && v.push(w), w && (b = w);
          }
          if (v && this.viewDescriptorService.moveViewsToContainer(v, this.viewContainer, void 0, "dnd"), b) {
            if (p.currentDropOperation === 1 || p.currentDropOperation === 3) {
              const y = this.panes.findIndex(E => E.id === b.id);
              let w = this.panes.findIndex(E => E.id === e.id);
              y >= 0 && w >= 0 && (y > w && w++, w < this.panes.length && w !== y && this.movePane(this.panes[y], this.panes[w]));
            }
            if (p.currentDropOperation === 0 || p.currentDropOperation === 2) {
              const y = this.panes.findIndex(E => E.id === b.id);
              let w = this.panes.findIndex(E => E.id === e.id);
              y >= 0 && w >= 0 && (y < w && w--, w >= 0 && w !== y && this.movePane(this.panes[y], this.panes[w]));
            }
            v.length > 1 && v.slice(1).forEach(y => {
              let w = this.panes.findIndex(x => x.id === b.id);
              const E = this.panes.findIndex(x => x.id === y.id);
              E >= 0 && w >= 0 && (E > w && w++, w < this.panes.length && w !== E && (this.movePane(this.panes[E], this.panes[w]), b = y));
            });
          }
        }
        p?.dispose(), p = void 0;
      }
    }));
  }
  removePanes(e) {
    const t = this.isViewMergedWithContainer();
    e.forEach(n => this.removePane(n)), this.updateViewHeaders(), t !== this.isViewMergedWithContainer() && this.updateTitleArea(), this._onDidRemoveViews.fire(e);
  }
  removePane(e) {
    const t = this.paneItems.findIndex(i => i.pane === e);
    if (t === -1) return;
    this.lastFocusedPane === e && (this.lastFocusedPane = void 0), al(this.paneview).removePane(e);
    const [n] = this.paneItems.splice(t, 1);
    n.disposable.dispose();
  }
  movePane(e, t) {
    const n = this.paneItems.findIndex(a => a.pane === e),
      i = this.paneItems.findIndex(a => a.pane === t),
      r = this.viewContainerModel.visibleViewDescriptors[n],
      s = this.viewContainerModel.visibleViewDescriptors[i];
    if (n < 0 || n >= this.paneItems.length || i < 0 || i >= this.paneItems.length) return;
    const [o] = this.paneItems.splice(n, 1);
    this.paneItems.splice(i, 0, o), al(this.paneview).movePane(e, t), this.viewContainerModel.move(r.id, s.id), this.updateTitleArea();
  }
  resizePane(e, t) {
    al(this.paneview).resizePane(e, t);
  }
  getPaneSize(e) {
    return al(this.paneview).getPaneSize(e);
  }
  updateViewHeaders() {
    this.isViewMergedWithContainer() ? (this.paneItems[0].pane.isExpanded() ? this.lastMergedCollapsedPane = void 0 : (this.lastMergedCollapsedPane = this.paneItems[0].pane, this.paneItems[0].pane.setExpanded(!0)), this.paneItems[0].pane.headerVisible = !1, this.paneItems[0].pane.collapsible = !0) : (this.paneItems.length === 1 ? (this.paneItems[0].pane.headerVisible = !0, this.paneItems[0].pane === this.lastMergedCollapsedPane && this.paneItems[0].pane.setExpanded(!1), this.paneItems[0].pane.collapsible = !1) : this.paneItems.forEach(e => {
      e.pane.headerVisible = !0, e.pane.collapsible = !0, e.pane === this.lastMergedCollapsedPane && e.pane.setExpanded(!1);
    }), this.lastMergedCollapsedPane = void 0, this.paneItems.length === 1 ? this.paneItems[0].pane.setIsAlone(!0) : this.paneItems.length > 1 && this.paneItems.forEach(e => e.pane.setIsAlone(!1)));
  }
  isViewMergedWithContainer() {
    return !(this.options.mergeViewWithContainerWhenSingleView && this.paneItems.length === 1) || this.viewDescriptorService.getViewContainerLocation(this.viewContainer) === 0 && this.layoutService.activityBarDirection !== "vertical" ? !1 : this.areExtensionsReady ? !0 : this.visibleViewsCountFromCache === void 0 ? this.paneItems[0].pane.isExpanded() : this.paneItems[0].pane.isExpanded() ? !0 : this.visibleViewsCountFromCache === 1;
  }
  onDidScrollPane() {
    for (const e of this.panes) e.onDidScrollRoot();
  }
  onDidSashReset(e) {
    let t, n;
    for (let i = e; i >= 0; i--) if (this.paneItems[i].pane?.isVisible() && this.paneItems[i]?.pane.isExpanded()) {
      t = this.paneItems[i].pane;
      break;
    }
    for (let i = e + 1; i < this.paneItems.length; i++) if (this.paneItems[i].pane?.isVisible() && this.paneItems[i]?.pane.isExpanded()) {
      n = this.paneItems[i].pane;
      break;
    }
    if (t && n) {
      const i = this.getPaneSize(t),
        r = this.getPaneSize(n),
        s = Math.ceil((i + r) / 2),
        o = Math.floor((i + r) / 2);
      i > r ? (this.resizePane(t, s), this.resizePane(n, o)) : (this.resizePane(n, o), this.resizePane(t, s));
    }
  }
  dispose() {
    super.dispose(), this.paneItems.forEach(e => e.disposable.dispose()), this.paneview && this.paneview.dispose();
  }
};
s7 = re([C(2, wt), C(3, qt), C(4, Vc), C(5, Jo), C(6, Ua), C(7, Gr), C(8, _n), C(9, ei), C(10, ah), C(11, Gn)], s7);
var nqp = class extends vt {
    constructor(e) {
      super(e), this.desc = e;
    }
    run(e, ...t) {
      const n = e.get(Oc).getActiveViewPaneContainerWithId(this.desc.viewPaneContainerId);
      if (n) return this.runInViewPaneContainer(e, n, ...t);
    }
  },
  Wyr = class extends vt {
    constructor(e, t) {
      super(e), this.offset = t;
    }
    async run(e) {
      const t = e.get(ah),
        n = e.get(Tn),
        i = bT.getValue(n);
      if (i === void 0) return;
      const r = t.getViewContainerByViewId(i),
        s = t.getViewContainerModel(r),
        o = s.visibleViewDescriptors.find(l => l.id === i),
        a = s.visibleViewDescriptors.indexOf(o);
      if (a + this.offset < 0 || a + this.offset >= s.visibleViewDescriptors.length) return;
      const c = s.visibleViewDescriptors[a + this.offset];
      s.move(o.id, c.id);
    }
  };
Ye(class extends Wyr {
  constructor() {
    super({
      id: "views.moveViewUp",
      title: k(4011, null),
      keybinding: {
        primary: Js(Pd, ve.UpArrow),
        mac: {
          primary: Js(Th, ve.UpArrow)
        },
        weight: 201,
        when: bT.notEqualsTo("")
      }
    }, -1);
  }
}), Ye(class extends Wyr {
  constructor() {
    super({
      id: "views.moveViewLeft",
      title: k(4012, null),
      keybinding: {
        primary: Js(Pd, ve.LeftArrow),
        mac: {
          primary: Js(Th, ve.LeftArrow)
        },
        weight: 201,
        when: bT.notEqualsTo("")
      }
    }, -1);
  }
}), Ye(class extends Wyr {
  constructor() {
    super({
      id: "views.moveViewDown",
      title: k(4013, null),
      keybinding: {
        primary: Js(Pd, ve.DownArrow),
        mac: {
          primary: Js(Th, ve.DownArrow)
        },
        weight: 201,
        when: bT.notEqualsTo("")
      }
    }, 1);
  }
}), Ye(class extends Wyr {
  constructor() {
    super({
      id: "views.moveViewRight",
      title: k(4014, null),
      keybinding: {
        primary: Js(Pd, ve.RightArrow),
        mac: {
          primary: Js(Th, ve.RightArrow)
        },
        weight: 201,
        when: bT.notEqualsTo("")
      }
    }, 1);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "vscode.moveViews",
      title: k(4015, null)
    });
  }
  async run(t, n) {
    if (!Array.isArray(n?.viewIds) || typeof n?.destinationId != "string") return Promise.reject("Invalid arguments");
    const i = t.get(ah),
      r = i.getViewContainerById(n.destinationId);
    if (r) {
      for (const s of n.viewIds) {
        const o = i.getViewDescriptorById(s);
        o?.canMoveView && i.moveViewsToContainer([o], r, $nt.Default, this.desc.id);
      }
      await t.get(Oc).openViewContainer(r.id, !0);
    }
  }
}), mc(), I(), ut(), Ct(), oc(), Jt(), cw(), eF(), we(), zo(), tg(), pr(), ao(), ka(), us(), Ar(), Sn(), bd(), Op(), dn(), Ir(), nt(), ni(), mm(), lo(), UY(), kx(), A5(), Qt(), hh(), Si(), ID(), I(), gn(), Jt(), Hr(), ka(), we(), oc(), ut(), nt(), X1e(), dn(), Si(), ao(), OWt(), ni(), ID(), mm(), QO(), Ct(), rf();
var iqp = new Le("menu.view.filter"),
  ySe = new Le("submenu.view.filter");
Fn.appendMenuItem(iqp, {
  submenu: ySe,
  title: k(4005, null),
  group: "navigation",
  icon: Oe.filter
});