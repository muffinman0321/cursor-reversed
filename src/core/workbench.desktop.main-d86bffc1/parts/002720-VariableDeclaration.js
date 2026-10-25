var C2S = class extends Ptn {},
  nfm = class extends efm {
    constructor(e, t) {
      super({
        id: e,
        name: e,
        classNames: void 0
      }, t);
    }
    setActivity(e) {
      this.label = e.name;
    }
  },
  T2S = class extends tfm {
    constructor(e, t) {
      super({
        id: e,
        name: e,
        classNames: void 0
      }, t);
    }
    setCompositeBarActionItem(e) {
      this.label = e.name;
    }
  },
  HH = (e => (e[e.TOP = 0] = "TOP", e[e.TITLE = 1] = "TITLE", e[e.BOTTOM = 2] = "BOTTOM", e))(HH || {}),
  QAt = class extends N2y {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D) {
      let L = 0,
        O = OIe.Viewlets,
        F = Le.SidebarTitle;
      e === "workbench.parts.panel" ? (L = 1, O = OIe.Panels, F = Le.PanelTitle) : e === "workbench.parts.auxiliarybar" && (L = 2, O = OIe.Auxiliary, F = Le.AuxiliaryBarTitle), super(l, u, h, p, g, f, v, b, yn.as(O), n, y.getDefaultViewContainer(L)?.id || "", s, o, a, c, e, t), this.partId = e, this.activePaneContextKey = i, this.paneFocusContextKey = r, this.viewDescriptorService = y, this.contextKeyService = w, this.extensionService = E, this.menuService = x, this.analyticsService = A, this.experimentService = M, this.configurationService = D, this.onDidPaneCompositeClose = this.onDidCompositeClose.event, this.headerFooterCompositeBarDispoables = this._register(new We()), this.paneCompositeBar = this._register(new on()), this.compositeBarPosition = void 0, this.pendingCompositeBarLayout = this._register(new on()), this.blockOpening = !1, this.location = L, this.globalActions = this._register(this.instantiationService.createInstance(een, F, void 0, void 0)), this.registerListeners();
    }
    get snap() {
      return this.layoutService.isVisible(this.partId) || !!this.paneCompositeBar.value?.getVisiblePaneCompositeIds().length;
    }
    get onDidPaneCompositeOpen() {
      return It.map(this.onDidCompositeOpen.event, e => e.composite);
    }
    registerListeners() {
      this._register(this.onDidPaneCompositeOpen(e => this.onDidOpen(e))), this._register(this.onDidPaneCompositeClose(this.onDidClose, this)), this._register(this.globalActions.onDidChange(() => this.updateGlobalToolbarActions())), this._register(this.registry.onDidDeregister(e => {
        const t = this.viewDescriptorService.getViewContainersByLocation(this.location).filter(n => this.viewDescriptorService.getViewContainerModel(n).activeViewDescriptors.length > 0);
        if (t.length && this.getActiveComposite()?.getId() === e.id) {
          const n = this.viewDescriptorService.getDefaultViewContainer(this.location)?.id,
            i = t.filter(r => r.id === n)[0] || t[0];
          this.doOpenPaneComposite(i.id);
        }
        this.removeComposite(e.id);
      })), this._register(this.extensionService.onDidRegisterExtensions(() => {
        this.layoutCompositeBar();
      }));
    }
    onDidOpen(e) {
      this.activePaneContextKey.set(e.getId());
    }
    onDidClose(e) {
      const t = e.getId();
      this.activePaneContextKey.get() === t && this.activePaneContextKey.reset();
    }
    showComposite(e) {
      super.showComposite(e), this.invalidateToolbarWidthCache(), this.layoutCompositeBar(), this.layoutEmptyMessage();
    }
    hideActiveComposite() {
      const e = super.hideActiveComposite();
      return this.invalidateToolbarWidthCache(), this.layoutCompositeBar(), this.layoutEmptyMessage(), e;
    }
    create(e) {
      this.element = e, this.element.classList.add("pane-composite-part"), super.create(e);
      const t = this.getContentArea();
      t && this.createEmptyPaneMessage(t), this.updateCompositeBar();
      const n = this._register(uw(e));
      this._register(n.onDidFocus(() => this.paneFocusContextKey.set(!0))), this._register(n.onDidBlur(() => this.paneFocusContextKey.set(!1)));
    }
    createEmptyPaneMessage(e) {
      this.emptyPaneMessageElement = ze(".empty-pane-message-area");
      const t = ze(".empty-pane-message");
      if (this.partId !== "workbench.parts.auxiliarybar") t.innerText = k(3876, null);else {
        this.emptyPaneMessageElement.style.display = "none", e.appendChild(this.emptyPaneMessageElement);
        return;
      }
      this.emptyPaneMessageElement.appendChild(t), e.appendChild(this.emptyPaneMessageElement);
      const n = i => {
        const r = !this.getActiveComposite() || !i,
          s = i && this.theme.getColor(EEt)?.toString() || "";
        this.titleContainer && r && (this.titleContainer.style.backgroundColor = s), this.headerFooterCompositeBarContainer && r && (this.headerFooterCompositeBarContainer.style.backgroundColor = s), this.emptyPaneMessageElement.style.backgroundColor = s;
      };
      this._register(tWe.INSTANCE.registerTarget(this.element, {
        onDragOver: i => {
          if (Xc.stop(i.eventData, !0), this.paneCompositeBar.value) {
            const r = this.paneCompositeBar.value.dndHandler.onDragEnter(i.dragAndDropData, void 0, i.eventData);
            zIt(i.eventData.dataTransfer, "move", r);
          }
        },
        onDragEnter: i => {
          if (Xc.stop(i.eventData, !0), this.paneCompositeBar.value) {
            const r = this.paneCompositeBar.value.dndHandler.onDragEnter(i.dragAndDropData, void 0, i.eventData);
            n(r);
          }
        },
        onDragLeave: i => {
          Xc.stop(i.eventData, !0), n(!1);
        },
        onDragEnd: i => {
          Xc.stop(i.eventData, !0), n(!1);
        },
        onDrop: i => {
          if (Xc.stop(i.eventData, !0), n(!1), this.paneCompositeBar.value) this.paneCompositeBar.value.dndHandler.drop(i.dragAndDropData, void 0, i.eventData);else {
            const r = i.dragAndDropData.getData();
            if (r.type === "composite") {
              const s = this.viewDescriptorService.getViewContainerById(r.id);
              this.viewDescriptorService.moveViewContainerToLocation(s, this.location, void 0, "dnd"), this.openPaneComposite(s.id, !0);
            } else if (r.type === "view") {
              const s = this.viewDescriptorService.getViewDescriptorById(r.id);
              if (s && s.canMoveView) {
                this.viewDescriptorService.moveViewToLocation(s, this.location, "dnd");
                const o = this.viewDescriptorService.getViewContainerByViewId(s.id);
                this.openPaneComposite(o.id, !0).then(a => {
                  a?.openView(s.id, !0);
                });
              }
            }
          }
        }
      }));
    }
    createTitleArea(e) {
      const t = super.createTitleArea(e);
      this._register(Yt(t, On.CONTEXT_MENU, i => {
        this.onTitleAreaContextMenu(new sb(Ii(t), i));
      })), this._register(ZT.addTarget(t)), this._register(Yt(t, sv.Contextmenu, i => {
        this.onTitleAreaContextMenu(new sb(Ii(t), i));
      }));
      const n = t.appendChild(ze(".global-actions"));
      return this.globalToolBar = this._register(this.instantiationService.createInstance(MI, n, {
        actionViewItemProvider: (i, r) => this.actionViewItemProvider(i, r),
        orientation: p1.HORIZONTAL,
        getKeyBinding: i => this.keybindingService.lookupKeybinding(i.id),
        anchorAlignmentProvider: () => this.getTitleAreaDropDownAnchorAlignment(),
        toggleMenuTitle: k(3877, null),
        hoverDelegate: this.toolbarHoverDelegate,
        hiddenItemStrategy: -1
      })), this.updateGlobalToolbarActions(), t;
    }
    createTitleLabel(e) {
      this.titleContainer = e;
      const t = super.createTitleLabel(e);
      this.titleLabelElement.draggable = !0;
      const n = () => ({
        type: "composite",
        id: this.getActivePaneComposite().getId()
      });
      return this._register(tWe.INSTANCE.registerDraggable(this.titleLabelElement, n, {})), t;
    }
    updateCompositeBar(e = !1) {
      const t = this.compositeBarPosition !== void 0,
        n = this.shouldShowCompositeBar(),
        i = this.compositeBarPosition,
        r = n ? this.getCompositeBarPosition() : void 0;
      if (!e && i === r) return;
      if (t) {
        const o = i === 1 ? this.titleContainer : this.headerFooterCompositeBarContainer;
        if (!this.paneCompositeBarContainer || !this.paneCompositeBar.value || !o) throw new Error("Composite bar containers should exist when removing the previous composite bar");
        this.paneCompositeBarContainer.remove(), this.paneCompositeBarContainer = void 0, this.paneCompositeBar.value = void 0, o.classList.remove("has-composite-bar"), i === 0 ? this.removeFooterHeaderArea(!0) : i === 2 && this.removeFooterHeaderArea(!1);
      }
      let s;
      switch (r) {
        case 0:
          s = this.createHeaderArea();
          break;
        case 1:
          s = this.titleContainer;
          break;
        case 2:
          s = this.createFooterArea();
          break;
      }
      if (n) {
        if (this.paneCompositeBarContainer || this.paneCompositeBar.value || !s) throw new Error("Invalid composite bar state when creating the new composite bar");
        s.querySelectorAll(".composite-bar-container").forEach(a => a.remove()), s.classList.add("has-composite-bar"), this.paneCompositeBarContainer = BCe(s, ze(".composite-bar-container")), this.paneCompositeBar.value = this.createCompositeBar(), this.paneCompositeBar.value.create(this.paneCompositeBarContainer), r === 0 ? this.setHeaderArea(s) : r === 2 && this.setFooterArea(s);
      }
      this.compositeBarPosition = r, this.invalidateToolbarWidthCache(), e && this.layoutCompositeBar();
    }
    createHeaderArea() {
      const e = super.createHeaderArea();
      return this.createHeaderFooterCompositeBarArea(e);
    }
    createFooterArea() {
      const e = super.createFooterArea();
      return this.createHeaderFooterCompositeBarArea(e);
    }
    createHeaderFooterCompositeBarArea(e) {
      if (this.headerFooterCompositeBarContainer) throw new Error("Header or Footer composite bar already exists");
      return this.headerFooterCompositeBarContainer = e, this.headerFooterCompositeBarDispoables.add(Yt(e, On.CONTEXT_MENU, t => {
        this.onCompositeBarAreaContextMenu(new sb(Ii(e), t));
      })), this.headerFooterCompositeBarDispoables.add(ZT.addTarget(e)), this.headerFooterCompositeBarDispoables.add(Yt(e, sv.Contextmenu, t => {
        this.onCompositeBarAreaContextMenu(new sb(Ii(e), t));
      })), e;
    }
    removeFooterHeaderArea(e) {
      this.headerFooterCompositeBarContainer = void 0, this.headerFooterCompositeBarDispoables.clear(), e ? this.removeHeaderArea() : this.removeFooterArea();
    }
    createCompositeBar() {
      return this.instantiationService.createInstance(QCr, this.getCompositeBarOptions(), this.partId, this);
    }
    onTitleAreaUpdate(e) {
      super.onTitleAreaUpdate(e), this.invalidateToolbarWidthCache(), this.pendingCompositeBarLayout.value || (this.pendingCompositeBarLayout.value = E_(Ii(this.element), () => {
        this.pendingCompositeBarLayout.clear(), this.layoutCompositeBar();
      }));
    }
    async openPaneComposite(e, t) {
      if (typeof e == "string" && this.getPaneComposite(e)) return this.doOpenPaneComposite(e, t);
      if (await this.extensionService.whenInstalledExtensionsRegistered(), typeof e == "string" && this.getPaneComposite(e)) return this.doOpenPaneComposite(e, t);
    }
    doOpenPaneComposite(e, t) {
      if (!this.blockOpening) {
        if (!this.layoutService.isVisible(this.partId)) try {
          this.blockOpening = !0, this.layoutService.setPartHidden(!1, this.partId);
        } finally {
          this.blockOpening = !1;
        }
        return this.openComposite(e, t);
      }
    }
    getPaneComposite(e) {
      return this.registry.getPaneComposite(e);
    }
    getPaneComposites() {
      return this.registry.getPaneComposites().sort((e, t) => typeof e.order != "number" ? 1 : typeof t.order != "number" ? -1 : e.order - t.order);
    }
    getPinnedPaneCompositeIds() {
      return this.paneCompositeBar.value?.getPinnedPaneCompositeIds() ?? [];
    }
    getVisiblePaneCompositeIds() {
      return this.paneCompositeBar.value?.getVisiblePaneCompositeIds() ?? [];
    }
    getPaneCompositeIds() {
      return this.paneCompositeBar.value?.getPaneCompositeIds() ?? [];
    }
    getActivePaneComposite() {
      return this.getActiveComposite();
    }
    getLastActivePaneCompositeId() {
      return this.getLastActiveCompositeId();
    }
    hideActivePaneComposite() {
      this.layoutService.isVisible(this.partId) && (this.partId === "workbench.parts.panel" && this.layoutService.isPanelMaximized() && this.layoutService.toggleMaximizedPanel(), this.layoutService.setPartHidden(!0, this.partId)), this.hideActiveComposite();
    }
    focusCompositeBar() {
      this.paneCompositeBar.value?.focus();
    }
    layout(e, t, n, i) {
      this.layoutService.isVisible(this.partId) && (this.contentDimension = new Pc(e, t), super.layout(this.contentDimension.width, this.contentDimension.height, n, i), this.layoutCompositeBar(), this.layoutEmptyMessage());
    }
    layoutCompositeBar() {
      if (this.contentDimension && this.dimension && this.paneCompositeBar.value) {
        const e = this.compositeBarPosition === 1 ? 16 : 8,
          t = this.partId === "workbench.parts.panel" ? 0 : 1;
        let n = this.contentDimension.width - e - t;
        const i = this.getToolbarWidth();
        n = Math.max(QAt.MIN_COMPOSITE_BAR_WIDTH, n - i), this.paneCompositeBar.value.layout(n, this.dimension.height);
      }
    }
    layoutEmptyMessage() {
      const e = !this.getActiveComposite();
      this.element.classList.toggle("empty", e), e && this.titleLabel?.updateTitle("", "");
    }
    updateGlobalToolbarActions() {
      const e = this.globalActions.getPrimaryActions(),
        t = this.globalActions.getSecondaryActions();
      this.globalToolBar?.setActions(OV(e), OV(t)), this.invalidateToolbarWidthCache();
    }
    invalidateToolbarWidthCache() {
      this.cachedToolbarWidth = void 0;
    }
    getToolbarWidth() {
      if (!this.toolBar || this.compositeBarPosition !== 1 || !this.getActivePaneComposite()) return 0;
      if (this.cachedToolbarWidth !== void 0) return this.cachedToolbarWidth;
      const t = this.toolBar.getItemsLength(),
        n = this.toolBar.getItemsWidth(),
        i = this.globalToolBar?.getItemsLength() ?? 0,
        r = this.globalToolBar?.getItemsWidth() ?? 0,
        s = n + t * 4,
        o = r + i * 4,
        a = o > 0 ? 40 : 0,
        c = s + o + 5 + a;
      return (t === 0 || n > 0) && (i === 0 || r > 0) && (this.cachedToolbarWidth = c), c;
    }
    onTitleAreaContextMenu(e) {
      if (this.shouldShowCompositeBar() && this.getCompositeBarPosition() === 1) return this.onCompositeBarContextMenu(e);
      {
        const t = this.getActivePaneComposite(),
          n = t ? t.getContextMenuActions() : [];
        n.length && this.contextMenuService.showContextMenu({
          getAnchor: () => e,
          getActions: () => n,
          getActionViewItem: (i, r) => this.actionViewItemProvider(i, r),
          actionRunner: t.getActionRunner(),
          skipTelemetry: !0
        });
      }
    }
    onCompositeBarAreaContextMenu(e) {
      return this.onCompositeBarContextMenu(e);
    }
    onCompositeBarContextMenu(e) {
      if (this.paneCompositeBar.value) {
        const t = [...this.paneCompositeBar.value.getContextMenuActions()];
        t.length && this.contextMenuService.showContextMenu({
          getAnchor: () => e,
          getActions: () => t,
          skipTelemetry: !0
        });
      }
    }
    getViewsSubmenuAction() {
      const e = this.getActivePaneComposite()?.getViewPaneContainer();
      if (e) {
        const t = new We(),
          n = t.add(this.contextKeyService.createScoped(this.element));
        n.createKey("viewContainer", e.viewContainer.id);
        const i = this.menuService.getMenuActions(njn, n, {
            shouldForwardArgs: !0,
            renderShortTitle: !0
          }),
          r = dN(i, () => !0).primary;
        return t.dispose(), r.length > 1 && r.some(s => s.enabled) ? new oN("views", k(3878, null), r) : void 0;
      }
    }
  };
QAt.MIN_COMPOSITE_BAR_WIDTH = 50, QAt = re([C(9, pi), C(10, _n), C(11, Jo), C(12, Vc), C(13, Yr), C(14, _a), C(15, wt), C(16, Gr), C(17, ah), C(18, Tn), C(19, Ua), C(20, hu), C(21, Yo), C(22, zr), C(23, qt)], QAt);