var tGE = Wkb,
  nGE = class extends at {
    constructor(t, e = {}) {
      super(), this.dndContext = {
        draggable: null
      }, this.paneItems = [], this.orthogonalSize = 0, this.size = 0, this.animationTimer = void 0, this._onDidDrop = this._register(new Ze()), this.onDidDrop = this._onDidDrop.event, this.dnd = e.dnd, this.orientation = e.orientation ?? 0, this.element = gr(t, wi(".monaco-pane-view")), this.splitview = this._register(new kRe(this.element, {
        orientation: this.orientation
      })), this.onDidSashReset = this.splitview.onDidSashReset, this.onDidSashChange = this.splitview.onDidSashChange, this.onDidScroll = this.splitview.onDidScroll;
      const n = this._register(new Pt()),
        i = this._register(new Yf(this.element, "keydown")),
        r = sn.map(sn.filter(i.event, s => Vc(s.target) && s.target.classList.contains("pane-header"), n), s => new tv(s), n);
      this._register(sn.filter(r, s => s.keyCode === 16, n)(() => this.focusPrevious())), this._register(sn.filter(r, s => s.keyCode === 18, n)(() => this.focusNext()));
    }
    addPane(t, e, n = this.splitview.length) {
      const i = new Pt();
      t.onDidChangeExpansionState(this.setupAnimation, this, i);
      const r = {
        pane: t,
        disposable: i
      };
      if (this.paneItems.splice(n, 0, r), t.orientation = this.orientation, t.orthogonalSize = this.orthogonalSize, this.splitview.addView(t, e, n), this.dnd) {
        const s = new tGE(t, this.dnd, this.dndContext);
        i.add(s), i.add(s.onDidDrop(this._onDidDrop.fire, this._onDidDrop));
      }
    }
    removePane(t) {
      const e = this.paneItems.findIndex(i => i.pane === t);
      if (e === -1) return;
      this.splitview.removeView(e, t.isExpanded() ? B8.Distribute : void 0), this.paneItems.splice(e, 1)[0].disposable.dispose();
    }
    movePane(t, e) {
      const n = this.paneItems.findIndex(s => s.pane === t),
        i = this.paneItems.findIndex(s => s.pane === e);
      if (n === -1 || i === -1) return;
      const [r] = this.paneItems.splice(n, 1);
      this.paneItems.splice(i, 0, r), this.splitview.moveView(n, i);
    }
    resizePane(t, e) {
      const n = this.paneItems.findIndex(i => i.pane === t);
      n !== -1 && this.splitview.resizeView(n, e);
    }
    getPaneSize(t) {
      const e = this.paneItems.findIndex(n => n.pane === t);
      return e === -1 ? -1 : this.splitview.getViewSize(e);
    }
    layout(t, e) {
      this.orthogonalSize = this.orientation === 0 ? e : t, this.size = this.orientation === 1 ? e : t;
      for (const n of this.paneItems) n.pane.orthogonalSize = this.orthogonalSize;
      this.splitview.layout(this.size);
    }
    setBoundarySashes(t) {
      this.boundarySashes = t, this.updateSplitviewOrthogonalSashes(t);
    }
    updateSplitviewOrthogonalSashes(t) {
      this.orientation === 0 ? (this.splitview.orthogonalStartSash = t?.left, this.splitview.orthogonalEndSash = t?.right) : this.splitview.orthogonalEndSash = t?.bottom;
    }
    flipOrientation(t, e) {
      this.orientation = this.orientation === 0 ? 1 : 0;
      const n = this.paneItems.map(s => this.getPaneSize(s.pane));
      this.splitview.dispose(), ay(this.element), this.splitview = this._register(new kRe(this.element, {
        orientation: this.orientation
      })), this.updateSplitviewOrthogonalSashes(this.boundarySashes);
      const i = this.orientation === 0 ? e : t,
        r = this.orientation === 1 ? e : t;
      this.paneItems.forEach((s, o) => {
        s.pane.orthogonalSize = i, s.pane.orientation = this.orientation;
        const a = this.size === 0 ? 0 : r * n[o] / this.size;
        this.splitview.addView(s.pane, a, o);
      }), this.size = r, this.orthogonalSize = i, this.splitview.layout(this.size);
    }
    setupAnimation() {
      typeof this.animationTimer == "number" && Qr(this.element).clearTimeout(this.animationTimer), this.element.classList.add("animated"), this.animationTimer = Qr(this.element).setTimeout(() => {
        this.animationTimer = void 0, this.element.classList.remove("animated");
      }, 200);
    }
    getPaneHeaderElements() {
      return [...this.element.querySelectorAll(".pane-header")];
    }
    focusPrevious() {
      const t = this.getPaneHeaderElements(),
        e = t.indexOf(this.element.ownerDocument.activeElement);
      e !== -1 && t[Math.max(e - 1, 0)].focus();
    }
    focusNext() {
      const t = this.getPaneHeaderElements(),
        e = t.indexOf(this.element.ownerDocument.activeElement);
      e !== -1 && t[Math.min(e + 1, t.length - 1)].focus();
    }
    dispose() {
      super.dispose(), this.paneItems.forEach(t => t.disposable.dispose());
    }
  };
Xn(), qt(), Oa(), Ve(), Eo(), Lt(), RC(), ss(), ur(), Vi(), wg(), kt(), er(), Ip(), jl(), wr(), E(), Ve(), qt(), ss(), Vi(), RC();
var iGE = class extends at {
    constructor(t, e, n, i) {
      super(), this.options = e, this.menuService = n, this.contextKeyService = i, this._primaryActions = [], this._secondaryActions = [], this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this.disposables = this._register(new Pt()), this.menu = this._register(n.createMenu(t, i)), this._register(this.menu.onDidChange(() => this.updateActions())), this.updateActions();
    }
    get primaryActions() {
      return this._primaryActions;
    }
    get secondaryActions() {
      return this._secondaryActions;
    }
    updateActions() {
      this.disposables.clear();
      const t = znt(this.menu.getActions(this.options));
      this._primaryActions = t.primary, this._secondaryActions = t.secondary, this.disposables.add(this.updateSubmenus([...this._primaryActions, ...this._secondaryActions], {})), this._onDidChange.fire();
    }
    updateSubmenus(t, e) {
      const n = new Pt();
      for (const i of t) if (i instanceof mZ && !e[i.item.submenu.id]) {
        const r = e[i.item.submenu.id] = n.add(this.menuService.createMenu(i.item.submenu, this.contextKeyService));
        n.add(r.onDidChange(() => this.updateActions())), n.add(this.updateSubmenus(i.actions, e));
      }
      return n;
    }
  },
  TUn = class extends at {
    constructor(t, e, n, i, r) {
      super(), this.menuId = t, this.contextMenuId = e, this.options = n, this.contextKeyService = i, this.menuService = r, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this.menuActions = this._register(new iGE(t, this.options, r, i)), this._register(this.menuActions.onDidChange(() => this._onDidChange.fire()));
    }
    getPrimaryActions() {
      return this.menuActions.primaryActions;
    }
    getSecondaryActions() {
      return this.menuActions.secondaryActions;
    }
    getContextMenuActions() {
      if (this.contextMenuId) {
        const t = this.menuService.getMenuActions(this.contextMenuId, this.contextKeyService, this.options);
        return znt(t).secondary;
      }
      return [];
    }
  };
TUn = Ae([F(3, Dr), F(4, Db)], TUn), PTe(), nTl(), L2(), dk(), YT(), ug(), id(), Iv(), Xi();
var WKs = new Nt("Views");
Gi.appendMenuItem(Nt.ViewContainerTitle, {
  submenu: WKs,
  title: D(4010, null),
  order: 1
});
var Gkb = class Nmy extends eRe {
  constructor(e, n, i, r, s) {
    super(s), this.paneElement = e, this.orientation = n, this.bounds = i, this.location = r, this.cleanupOverlayScheduler = this._register(new Wu(() => this.dispose(), 300)), this.create();
  }
  get currentDropOperation() {
    return this._currentDropOperation;
  }
  get disposed() {
    return !!this._disposed;
  }
  create() {
    this.container = wi("div", {
      id: Nmy.OVERLAY_ID
    }), this.container.style.top = "0px", this.paneElement.appendChild(this.container), this.paneElement.classList.add("dragged-over"), this._register(On(() => {
      this.container.remove(), this.paneElement.classList.remove("dragged-over");
    })), this.overlay = wi(".pane-overlay-indicator"), this.container.appendChild(this.overlay), this.registerListeners(), this.updateStyles();
  }
  updateStyles() {
    this.overlay.style.backgroundColor = this.getColor(this.location === 1 ? ybs : oDi) || "";
    const e = this.getColor(xk);
    this.overlay.style.outlineColor = e || "", this.overlay.style.outlineOffset = e ? "-2px" : "", this.overlay.style.outlineStyle = e ? "dashed" : "", this.overlay.style.outlineWidth = e ? "2px" : "", this.overlay.style.borderColor = e || "", this.overlay.style.borderStyle = "solid", this.overlay.style.borderWidth = "0px";
  }
  registerListeners() {
    this._register(new loe(this.container, {
      onDragOver: e => {
        this.positionOverlay(e.offsetX, e.offsetY), this.cleanupOverlayScheduler.isScheduled() && this.cleanupOverlayScheduler.cancel();
      },
      onDragLeave: e => this.dispose(),
      onDragEnd: e => this.dispose(),
      onDrop: e => {
        this.dispose();
      }
    })), this._register(si(this.container, Mr.MOUSE_OVER, () => {
      this.cleanupOverlayScheduler.isScheduled() || this.cleanupOverlayScheduler.schedule();
    }));
  }
  positionOverlay(e, n) {
    const i = this.paneElement.clientWidth,
      r = this.paneElement.clientHeight,
      s = i / 2,
      o = r / 2;
    let a;
    switch (this.orientation === D_.VERTICAL ? n < o ? a = 0 : n >= o && (a = 1) : this.orientation === D_.HORIZONTAL && (e < s ? a = 2 : e >= s && (a = 3)), a) {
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
          let l = "0",
            c = "0",
            u = "100%",
            d = "100%";
          if (this.bounds) {
            const h = this.container.getBoundingClientRect();
            l = `${this.bounds.top - h.top}px`, c = `${this.bounds.left - h.left}px`, d = `${this.bounds.bottom - this.bounds.top}px`, u = `${this.bounds.right - this.bounds.left}px`;
          }
          this.doPositionOverlay({
            top: l,
            left: c,
            width: u,
            height: d
          });
        }
    }
    this.orientation === D_.VERTICAL && r <= 25 || this.orientation === D_.HORIZONTAL && i <= 25 ? this.doUpdateOverlayBorder(a) : this.doUpdateOverlayBorder(void 0), this.overlay.style.opacity = "1", setTimeout(() => this.overlay.classList.add("overlay-move-transition"), 0), this._currentDropOperation = a;
  }
  doUpdateOverlayBorder(e) {
    this.overlay.style.borderTopWidth = e === 0 ? "2px" : "0px", this.overlay.style.borderLeftWidth = e === 2 ? "2px" : "0px", this.overlay.style.borderBottomWidth = e === 1 ? "2px" : "0px", this.overlay.style.borderRightWidth = e === 3 ? "2px" : "0px";
  }
  doPositionOverlay(e) {
    this.container.style.height = "100%", this.overlay.style.top = e.top || "", this.overlay.style.left = e.left || "", this.overlay.style.bottom = e.bottom || "", this.overlay.style.right = e.right || "", this.overlay.style.width = e.width, this.overlay.style.height = e.height;
  }
  contains(e) {
    return e === this.container || e === this.overlay;
  }
  dispose() {
    super.dispose(), this._disposed = !0;
  }
};
Gkb.OVERLAY_ID = "monaco-pane-drop-overlay";
var GKs = Gkb,
  ajc = class extends TUn {
    constructor(t, e, n, i, r) {
      const s = i.createScoped(t);
      s.createKey("viewContainer", e.id);
      const o = s.createKey("viewContainerLocation", hVt(n.getViewContainerLocation(e)));
      super(Nt.ViewContainerTitle, Nt.ViewContainerTitleContext, {
        shouldForwardArgs: !0,
        renderShortTitle: !0
      }, s, r), this._register(s), this._register(sn.filter(n.onDidChangeContainerLocation, a => a.viewContainer === e)(() => o.set(hVt(n.getViewContainerLocation(e)))));
    }
  };
ajc = Ae([F(2, KS), F(3, Dr), F(4, Db)], ajc);
var Bpt = class extends dMi {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
    super(t, a, l), this.options = e, this.instantiationService = n, this.configurationService = i, this.layoutService = r, this.contextMenuService = s, this.extensionService = o, this.storageService = l, this.contextService = c, this.viewDescriptorService = u, this.logService = d, this.paneItems = [], this.visible = !1, this.areExtensionsReady = !1, this.didLayout = !1, this._onTitleAreaUpdate = this._register(new Ze()), this.onTitleAreaUpdate = this._onTitleAreaUpdate.event, this._onDidChangeVisibility = this._register(new Ze()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, this._onDidAddViews = this._register(new Ze()), this.onDidAddViews = this._onDidAddViews.event, this._onDidRemoveViews = this._register(new Ze()), this.onDidRemoveViews = this._onDidRemoveViews.event, this._onDidChangeViewVisibility = this._register(new Ze()), this.onDidChangeViewVisibility = this._onDidChangeViewVisibility.event, this._onDidFocusView = this._register(new Ze()), this.onDidFocusView = this._onDidFocusView.event, this._onDidBlurView = this._register(new Ze()), this.onDidBlurView = this._onDidBlurView.event;
    const h = this.viewDescriptorService.getViewContainerById(t);
    if (!h) throw new Error("Could not find container");
    this.viewContainer = h, this.visibleViewsStorageId = `${t}.numberOfVisibleViews`, this.visibleViewsCountFromCache = this.storageService.getNumber(this.visibleViewsStorageId, 1, void 0), this.viewContainerModel = this.viewDescriptorService.getViewContainerModel(h);
  }
  get onDidSashChange() {
    return Pd(this.paneview).onDidSashChange;
  }
  get panes() {
    return this.paneItems.map(t => t.pane);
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
  create(t) {
    const e = this.options;
    e.orientation = this.orientation, this.paneview = this._register(new nGE(t, this.options)), this._boundarySashes && this.paneview.setBoundarySashes(this._boundarySashes), this._register(this.paneview.onDidDrop(({
      from: a,
      to: l
    }) => this.movePane(a, l))), this._register(this.paneview.onDidScroll(a => this.onDidScrollPane())), this._register(this.paneview.onDidSashReset(a => this.onDidSashReset(a))), this._register(si(t, Mr.CONTEXT_MENU, a => this.showContextMenu(new rT(Qr(t), a)))), this._register(dM.addTarget(t)), this._register(si(t, m1.Contextmenu, a => this.showContextMenu(new rT(Qr(t), a)))), this._menuActions = this._register(this.instantiationService.createInstance(ajc, this.paneview.element, this.viewContainer)), this._register(this._menuActions.onDidChange(() => this.updateTitleArea()));
    let n;
    const i = () => {
        const a = t.getBoundingClientRect(),
          l = this.panes[this.panes.length - 1].element.getBoundingClientRect(),
          c = this.orientation === D_.VERTICAL ? l.bottom : a.top,
          u = this.orientation === D_.HORIZONTAL ? l.right : a.left;
        return {
          top: c,
          bottom: a.bottom,
          left: u,
          right: a.right
        };
      },
      r = (a, l) => l.x >= a.left && l.x <= a.right && l.y >= a.top && l.y <= a.bottom;
    let s;
    this._register(EVe.INSTANCE.registerTarget(t, {
      onDragEnter: a => {
        if (s = i(), n && n.disposed && (n = void 0), !n && r(s, a.eventData)) {
          const l = a.dragAndDropData.getData();
          if (l.type === "view") {
            const c = this.viewDescriptorService.getViewContainerByViewId(l.id),
              u = this.viewDescriptorService.getViewDescriptorById(l.id);
            if (c !== this.viewContainer && (!u || !u.canMoveView || this.viewContainer.rejectAddedViews)) return;
            n = new GKs(t, void 0, s, this.viewDescriptorService.getViewContainerLocation(this.viewContainer), this.themeService);
          }
          if (l.type === "composite" && l.id !== this.viewContainer.id) {
            const c = this.viewDescriptorService.getViewContainerById(l.id),
              u = this.viewDescriptorService.getViewContainerModel(c).allViewDescriptors;
            !u.some(d => !d.canMoveView) && u.length > 0 && (n = new GKs(t, void 0, s, this.viewDescriptorService.getViewContainerLocation(this.viewContainer), this.themeService));
          }
        }
      },
      onDragOver: a => {
        n && n.disposed && (n = void 0), n && !r(s, a.eventData) && (n.dispose(), n = void 0), r(s, a.eventData) && bXt(a.eventData.dataTransfer, "move", n !== void 0);
      },
      onDragLeave: a => {
        n?.dispose(), n = void 0;
      },
      onDrop: a => {
        if (n) {
          const l = a.dragAndDropData.getData(),
            c = [];
          if (l.type === "composite" && l.id !== this.viewContainer.id) {
            const d = this.viewDescriptorService.getViewContainerById(l.id),
              h = this.viewDescriptorService.getViewContainerModel(d).allViewDescriptors;
            h.some(p => !p.canMoveView) || c.push(...h);
          } else if (l.type === "view") {
            const d = this.viewDescriptorService.getViewContainerByViewId(l.id),
              h = this.viewDescriptorService.getViewDescriptorById(l.id);
            d !== this.viewContainer && h && h.canMoveView && this.viewDescriptorService.moveViewsToContainer([h], this.viewContainer, void 0, "dnd");
          }
          const u = this.panes.length;
          if (c.length > 0 && this.viewDescriptorService.moveViewsToContainer(c, this.viewContainer, void 0, "dnd"), u > 0) for (const d of c) {
            const h = this.panes.find(p => p.id === d.id);
            h && this.movePane(h, this.panes[this.panes.length - 1]);
          }
        }
        n?.dispose(), n = void 0;
      }
    })), this._register(this.onDidSashChange(() => this.saveViewSizes())), this._register(this.viewContainerModel.onDidAddVisibleViewDescriptors(a => this.onDidAddViewDescriptors(a))), this._register(this.viewContainerModel.onDidRemoveVisibleViewDescriptors(a => this.onDidRemoveViewDescriptors(a)));
    const o = this.viewContainerModel.visibleViewDescriptors.map((a, l) => {
      const c = this.viewContainerModel.getSize(a.id),
        u = this.viewContainerModel.isCollapsed(a.id);
      return {
        viewDescriptor: a,
        index: l,
        size: c,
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
    const t = this.viewContainerModel.title;
    if (this.isViewMergedWithContainer()) {
      const e = this.paneItems[0].pane.singleViewPaneContainerTitle;
      if (e) return e;
      const n = this.paneItems[0].pane.title;
      return t === n ? n : n ? `${n}` : t;
    }
    return t;
  }
  showContextMenu(t) {
    for (const e of this.paneItems) if (iI(t.target, e.pane.element)) return;
    t.stopPropagation(), t.preventDefault(), this.contextMenuService.showContextMenu({
      getAnchor: () => t,
      getActions: () => this.menuActions?.getContextMenuActions() ?? []
    });
  }
  getActionsContext() {
    if (this.isViewMergedWithContainer()) return this.panes[0].getActionsContext();
  }
  getActionViewItem(t, e) {
    return this.isViewMergedWithContainer() ? this.paneItems[0].pane.createActionViewItem(t, e) : vRe(this.instantiationService, t, e);
  }
  focus() {
    let t;
    if (this.lastFocusedPane) t = this.lastFocusedPane;else if (this.paneItems.length > 0) {
      for (const {
        pane: e
      } of this.paneItems) if (e.isExpanded()) {
        t = e;
        break;
      }
    }
    t && t.focus();
  }
  get orientation() {
    switch (this.viewDescriptorService.getViewContainerLocation(this.viewContainer)) {
      case 0:
      case 2:
        return D_.VERTICAL;
      case 1:
        return $4(this.layoutService.getPanelPosition()) ? D_.HORIZONTAL : D_.VERTICAL;
    }
    return D_.VERTICAL;
  }
  layout(t) {
    this.paneview && (this.paneview.orientation !== this.orientation && this.paneview.flipOrientation(t.height, t.width), this.paneview.layout(t.height, t.width)), this.dimension = t, this.didLayout ? this.saveViewSizes() : (this.didLayout = !0, this.restoreViewSizes());
  }
  setBoundarySashes(t) {
    this._boundarySashes = t, this.paneview?.setBoundarySashes(t);
  }
  getOptimalWidth() {
    return Math.max(...this.panes.map(n => n.getOptimalWidth() || 0)) + 16;
  }
  addPanes(t) {
    const e = this.isViewMergedWithContainer();
    for (const {
      pane: n,
      size: i,
      index: r,
      disposable: s
    } of t) this.addPane(n, i, s, r);
    this.updateViewHeaders(), this.isViewMergedWithContainer() !== e && this.updateTitleArea(), this._onDidAddViews.fire(t.map(({
      pane: n
    }) => n));
  }
  setVisible(t) {
    this.visible !== !!t && (this.visible = t, this._onDidChangeVisibility.fire(t)), this.panes.filter(e => e.isVisible() !== t).map(e => e.setVisible(t));
  }
  isVisible() {
    return this.visible;
  }
  updateTitleArea() {
    this._onTitleAreaUpdate.fire();
  }
  createView(t, e) {
    return this.instantiationService.createInstance(t.ctorDescriptor.ctor, ...(t.ctorDescriptor.staticArguments || []), e);
  }
  getView(t) {
    return this.panes.filter(e => e.id === t)[0];
  }
  saveViewSizes() {
    this.didLayout && this.viewContainerModel.setSizes(this.panes.map(t => ({
      id: t.id,
      size: this.getPaneSize(t)
    })));
  }
  restoreViewSizes() {
    if (this.didLayout) {
      let t;
      for (let e = 0; e < this.viewContainerModel.visibleViewDescriptors.length; e++) {
        const n = this.panes[e],
          i = this.viewContainerModel.visibleViewDescriptors[e],
          r = this.viewContainerModel.getSize(i.id);
        typeof r == "number" ? this.resizePane(n, r) : (t = t || this.computeInitialSizes(), this.resizePane(n, t.get(n.id) || 200));
      }
    }
  }
  computeInitialSizes() {
    const t = new Map();
    if (this.dimension) {
      const e = this.viewContainerModel.visibleViewDescriptors.reduce((n, {
        weight: i
      }) => n + (i || 20), 0);
      for (const n of this.viewContainerModel.visibleViewDescriptors) this.orientation === D_.VERTICAL ? t.set(n.id, this.dimension.height * (n.weight || 20) / e) : t.set(n.id, this.dimension.width * (n.weight || 20) / e);
    }
    return t;
  }
  saveState() {
    this.panes.forEach(t => t.saveState()), this.storageService.store(this.visibleViewsStorageId, this.length, 1, 1);
  }
  onContextMenu(t, e) {
    t.stopPropagation(), t.preventDefault();
    const n = e.menuActions.getContextMenuActions();
    this.contextMenuService.showContextMenu({
      getAnchor: () => t,
      getActions: () => n
    });
  }
  openView(t, e) {
    let n = this.getView(t);
    return n || this.toggleViewVisibility(t), n = this.getView(t), n && (n.setExpanded(!0), e && n.focus()), n;
  }
  onDidAddViewDescriptors(t) {
    const e = [];
    for (const {
      viewDescriptor: i,
      collapsed: r,
      index: s,
      size: o
    } of t) {
      const a = this.createView(i, {
        id: i.id,
        title: i.name.value,
        fromExtensionId: i.extensionId,
        expanded: !r,
        singleViewPaneContainerTitle: i.singleViewPaneContainerTitle
      });
      try {
        a.render();
      } catch (l) {
        this.logService.error(`Fail to render view ${i.id}`, l);
        continue;
      }
      if (a.draggableElement) {
        const l = si(a.draggableElement, "contextmenu", u => {
            u.stopPropagation(), u.preventDefault(), this.onContextMenu(new rT(Qr(a.draggableElement), u), a);
          }),
          c = sn.latch(sn.map(a.onDidChange, () => !a.isExpanded()))(u => {
            this.viewContainerModel.setCollapsed(i.id, u);
          });
        e.push({
          pane: a,
          size: o || a.minimumSize,
          index: s,
          disposable: bS(l, c)
        });
      }
    }
    this.addPanes(e), this.restoreViewSizes();
    const n = [];
    for (const {
      pane: i
    } of e) i.setVisible(this.isVisible()), n.push(i);
    return n;
  }
  onDidRemoveViewDescriptors(t) {
    t = t.sort((n, i) => i.index - n.index);
    const e = [];
    for (const {
      index: n
    } of t) this.paneItems[n] && e.push(this.paneItems[n].pane);
    if (e.length) {
      this.removePanes(e);
      for (const n of e) n.setVisible(!1);
    }
  }
  toggleViewVisibility(t) {
    if (this.viewContainerModel.activeViewDescriptors.some(e => e.id === t)) {
      const e = !this.viewContainerModel.isVisible(t);
      this.viewContainerModel.setVisible(t, e);
    }
  }
  addPane(t, e, n, i = this.paneItems.length - 1) {
    const r = t.onDidFocus(() => {
        this._onDidFocusView.fire(t), this.lastFocusedPane = t;
      }),
      s = t.onDidBlur(() => this._onDidBlurView.fire(t)),
      o = t.onDidChangeTitleArea(() => {
        this.isViewMergedWithContainer() && this.updateTitleArea();
      }),
      a = t.onDidChangeBodyVisibility(() => this._onDidChangeViewVisibility.fire(t)),
      l = t.onDidChange(() => {
        t === this.lastFocusedPane && !t.isExpanded() && (this.lastFocusedPane = void 0);
      }),
      c = this.viewDescriptorService.getViewContainerLocation(this.viewContainer) === 1;
    t.style({
      headerForeground: tl(c ? sng : fng),
      headerBackground: tl(c ? rng : mng),
      headerBorder: tl(c ? ong : Hxl),
      dropBackground: tl(c ? ybs : oDi),
      leftBorder: c ? tl(ang) : void 0
    });
    const u = new Pt();
    u.add(n), u.add(bS(t, r, s, o, l, a));
    const d = {
      pane: t,
      disposable: u
    };
    this.paneItems.splice(i, 0, d), Pd(this.paneview).addPane(t, e, i);
    let h;
    t.draggableElement && u.add(EVe.INSTANCE.registerDraggable(t.draggableElement, () => ({
      type: "view",
      id: t.id
    }), {})), u.add(EVe.INSTANCE.registerTarget(t.dropTargetElement, {
      onDragEnter: p => {
        if (!h) {
          const f = p.dragAndDropData.getData();
          if (f.type === "view" && f.id !== t.id) {
            const g = this.viewDescriptorService.getViewContainerByViewId(f.id),
              _ = this.viewDescriptorService.getViewDescriptorById(f.id);
            if (g !== this.viewContainer && (!_ || !_.canMoveView || this.viewContainer.rejectAddedViews)) return;
            h = new GKs(t.dropTargetElement, this.orientation ?? D_.VERTICAL, void 0, this.viewDescriptorService.getViewContainerLocation(this.viewContainer), this.themeService);
          }
          if (f.type === "composite" && f.id !== this.viewContainer.id && !this.viewContainer.rejectAddedViews) {
            const g = this.viewDescriptorService.getViewContainerById(f.id),
              _ = this.viewDescriptorService.getViewContainerModel(g).allViewDescriptors;
            !_.some(b => !b.canMoveView) && _.length > 0 && (h = new GKs(t.dropTargetElement, this.orientation ?? D_.VERTICAL, void 0, this.viewDescriptorService.getViewContainerLocation(this.viewContainer), this.themeService));
          }
        }
      },
      onDragOver: p => {
        bXt(p.eventData.dataTransfer, "move", h !== void 0);
      },
      onDragLeave: p => {
        h?.dispose(), h = void 0;
      },
      onDrop: p => {
        if (h) {
          const f = p.dragAndDropData.getData(),
            g = [];
          let _;
          if (f.type === "composite" && f.id !== this.viewContainer.id && !this.viewContainer.rejectAddedViews) {
            const b = this.viewDescriptorService.getViewContainerById(f.id),
              y = this.viewDescriptorService.getViewContainerModel(b).allViewDescriptors;
            y.length > 0 && !y.some(S => !S.canMoveView) && (g.push(...y), _ = y[0]);
          } else if (f.type === "view") {
            const b = this.viewDescriptorService.getViewContainerByViewId(f.id),
              y = this.viewDescriptorService.getViewDescriptorById(f.id);
            b !== this.viewContainer && y && y.canMoveView && !this.viewContainer.rejectAddedViews && g.push(y), y && (_ = y);
          }
          if (g && this.viewDescriptorService.moveViewsToContainer(g, this.viewContainer, void 0, "dnd"), _) {
            if (h.currentDropOperation === 1 || h.currentDropOperation === 3) {
              const b = this.panes.findIndex(S => S.id === _.id);
              let y = this.panes.findIndex(S => S.id === t.id);
              b >= 0 && y >= 0 && (b > y && y++, y < this.panes.length && y !== b && this.movePane(this.panes[b], this.panes[y]));
            }
            if (h.currentDropOperation === 0 || h.currentDropOperation === 2) {
              const b = this.panes.findIndex(S => S.id === _.id);
              let y = this.panes.findIndex(S => S.id === t.id);
              b >= 0 && y >= 0 && (b < y && y--, y >= 0 && y !== b && this.movePane(this.panes[b], this.panes[y]));
            }
            g.length > 1 && g.slice(1).forEach(b => {
              let y = this.panes.findIndex(k => k.id === _.id);
              const S = this.panes.findIndex(k => k.id === b.id);
              S >= 0 && y >= 0 && (S > y && y++, y < this.panes.length && y !== S && (this.movePane(this.panes[S], this.panes[y]), _ = b));
            });
          }
        }
        h?.dispose(), h = void 0;
      }
    }));
  }
  removePanes(t) {
    const e = this.isViewMergedWithContainer();
    t.forEach(n => this.removePane(n)), this.updateViewHeaders(), e !== this.isViewMergedWithContainer() && this.updateTitleArea(), this._onDidRemoveViews.fire(t);
  }
  removePane(t) {
    const e = this.paneItems.findIndex(i => i.pane === t);
    if (e === -1) return;
    this.lastFocusedPane === t && (this.lastFocusedPane = void 0), Pd(this.paneview).removePane(t);
    const [n] = this.paneItems.splice(e, 1);
    n.disposable.dispose();
  }
  movePane(t, e) {
    const n = this.paneItems.findIndex(a => a.pane === t),
      i = this.paneItems.findIndex(a => a.pane === e),
      r = this.viewContainerModel.visibleViewDescriptors[n],
      s = this.viewContainerModel.visibleViewDescriptors[i];
    if (n < 0 || n >= this.paneItems.length || i < 0 || i >= this.paneItems.length) return;
    const [o] = this.paneItems.splice(n, 1);
    this.paneItems.splice(i, 0, o), Pd(this.paneview).movePane(t, e), this.viewContainerModel.move(r.id, s.id), this.updateTitleArea();
  }
  resizePane(t, e) {
    Pd(this.paneview).resizePane(t, e);
  }
  getPaneSize(t) {
    return Pd(this.paneview).getPaneSize(t);
  }
  updateViewHeaders() {
    this.isViewMergedWithContainer() ? (this.paneItems[0].pane.isExpanded() ? this.lastMergedCollapsedPane = void 0 : (this.lastMergedCollapsedPane = this.paneItems[0].pane, this.paneItems[0].pane.setExpanded(!0)), this.paneItems[0].pane.headerVisible = !1, this.paneItems[0].pane.collapsible = !0) : (this.paneItems.length === 1 ? (this.paneItems[0].pane.headerVisible = !0, this.paneItems[0].pane === this.lastMergedCollapsedPane && this.paneItems[0].pane.setExpanded(!1), this.paneItems[0].pane.collapsible = !1) : this.paneItems.forEach(t => {
      t.pane.headerVisible = !0, t.pane.collapsible = !0, t.pane === this.lastMergedCollapsedPane && t.pane.setExpanded(!1);
    }), this.lastMergedCollapsedPane = void 0, this.paneItems.length === 1 ? this.paneItems[0].pane.setIsAlone(!0) : this.paneItems.length > 1 && this.paneItems.forEach(t => t.pane.setIsAlone(!1)));
  }
  isViewMergedWithContainer() {
    return !(this.options.mergeViewWithContainerWhenSingleView && this.paneItems.length === 1) || this.viewDescriptorService.getViewContainerLocation(this.viewContainer) === 0 && this.layoutService.activityBarDirection !== "vertical" ? !1 : this.areExtensionsReady ? !0 : this.visibleViewsCountFromCache === void 0 ? this.paneItems[0].pane.isExpanded() : this.paneItems[0].pane.isExpanded() ? !0 : this.visibleViewsCountFromCache === 1;
  }
  onDidScrollPane() {
    for (const t of this.panes) t.onDidScrollRoot();
  }
  onDidSashReset(t) {
    let e, n;
    for (let i = t; i >= 0; i--) if (this.paneItems[i].pane?.isVisible() && this.paneItems[i]?.pane.isExpanded()) {
      e = this.paneItems[i].pane;
      break;
    }
    for (let i = t + 1; i < this.paneItems.length; i++) if (this.paneItems[i].pane?.isVisible() && this.paneItems[i]?.pane.isExpanded()) {
      n = this.paneItems[i].pane;
      break;
    }
    if (e && n) {
      const i = this.getPaneSize(e),
        r = this.getPaneSize(n),
        s = Math.ceil((i + r) / 2),
        o = Math.floor((i + r) / 2);
      i > r ? (this.resizePane(e, s), this.resizePane(n, o)) : (this.resizePane(n, o), this.resizePane(e, s));
    }
  }
  dispose() {
    super.dispose(), this.paneItems.forEach(t => t.disposable.dispose()), this.paneview && this.paneview.dispose();
  }
};
Bpt = Ae([F(2, _n), F(3, fi), F(4, Td), F(5, Og), F(6, nd), F(7, Ul), F(8, yi), F(9, kr), F(10, KS), F(11, Ni)], Bpt);
var qkb = class extends ln {
    constructor(t) {
      super(t), this.desc = t;
    }
    run(t, ...e) {
      const n = t.get(bb).getActiveViewPaneContainerWithId(this.desc.viewPaneContainerId);
      if (n) return this.runInViewPaneContainer(t, n, ...e);
    }
  },
  qKs = class extends ln {
    constructor(t, e) {
      super(t), this.offset = e;
    }
    async run(t) {
      const e = t.get(KS),
        n = t.get(Dr),
        i = s7.getValue(n);
      if (i === void 0) return;
      const r = e.getViewContainerByViewId(i),
        s = e.getViewContainerModel(r),
        o = s.visibleViewDescriptors.find(c => c.id === i),
        a = s.visibleViewDescriptors.indexOf(o);
      if (a + this.offset < 0 || a + this.offset >= s.visibleViewDescriptors.length) return;
      const l = s.visibleViewDescriptors[a + this.offset];
      s.move(o.id, l.id);
    }
  };
Ht(class extends qKs {
  constructor() {
    super({
      id: "views.moveViewUp",
      title: D(4011, null),
      keybinding: {
        primary: Xl(wf, Xe.UpArrow),
        mac: {
          primary: Xl(ag, Xe.UpArrow)
        },
        weight: 201,
        when: s7.notEqualsTo("")
      }
    }, -1);
  }
}), Ht(class extends qKs {
  constructor() {
    super({
      id: "views.moveViewLeft",
      title: D(4012, null),
      keybinding: {
        primary: Xl(wf, Xe.LeftArrow),
        mac: {
          primary: Xl(ag, Xe.LeftArrow)
        },
        weight: 201,
        when: s7.notEqualsTo("")
      }
    }, -1);
  }
}), Ht(class extends qKs {
  constructor() {
    super({
      id: "views.moveViewDown",
      title: D(4013, null),
      keybinding: {
        primary: Xl(wf, Xe.DownArrow),
        mac: {
          primary: Xl(ag, Xe.DownArrow)
        },
        weight: 201,
        when: s7.notEqualsTo("")
      }
    }, 1);
  }
}), Ht(class extends qKs {
  constructor() {
    super({
      id: "views.moveViewRight",
      title: D(4014, null),
      keybinding: {
        primary: Xl(wf, Xe.RightArrow),
        mac: {
          primary: Xl(ag, Xe.RightArrow)
        },
        weight: 201,
        when: s7.notEqualsTo("")
      }
    }, 1);
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: "vscode.moveViews",
      title: D(4015, null)
    });
  }
  async run(e, n) {
    if (!Array.isArray(n?.viewIds) || typeof n?.destinationId != "string") return Promise.reject("Invalid arguments");
    const i = e.get(KS),
      r = i.getViewContainerById(n.destinationId);
    if (r) {
      for (const s of n.viewIds) {
        const o = i.getViewDescriptorById(s);
        o?.canMoveView && i.moveViewsToContainer([o], r, GTt.Default, this.desc.id);
      }
      await e.get(bb).openViewContainer(r.id, !0);
    }
  }
}), id(), E(), Lt(), qt(), Ip(), qn(), B3(), EZ(), Ve(), gu(), FT(), To(), nu(), wg(), jl(), na(), ur(), dk(), YT(), Vi(), Eo(), kt(), ss(), RC(), fQt(), kc(), Xnt(), w0e(), SXt(), VMi(), aB(), Xte(), Sn(), v_(), vs(), C0e(), E(), Xn(), qn(), Oa(), wg(), Ve(), Ip(), Lt(), kt(), h0i(), Vi(), vs(), nu(), LXr(), ss(), C0e(), RC(), MY(), qt(), pM();
var zkb = new Nt("menu.view.filter"),
  ljc = new Nt("submenu.view.filter");
Gi.appendMenuItem(zkb, {
  submenu: ljc,
  title: D(4005, null),
  group: "navigation",
  icon: yt.filter
});