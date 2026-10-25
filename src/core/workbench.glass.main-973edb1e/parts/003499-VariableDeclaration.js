var XoI = class extends fjn {},
  KRb = class extends zRb {
    constructor(t, e) {
      super({
        id: t,
        name: t,
        classNames: void 0
      }, e);
    }
    setActivity(t) {
      this.label = t.name;
    }
  },
  QoI = class extends VRb {
    constructor(t, e) {
      super({
        id: t,
        name: t,
        classNames: void 0
      }, e);
    }
    setCompositeBarActionItem(t) {
      this.label = t.name;
    }
  },
  hQ = (t => (t[t.TOP = 0] = "TOP", t[t.TITLE = 1] = "TITLE", t[t.BOTTOM = 2] = "BOTTOM", t))(hQ || {}),
  qsn = class extends WoI {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I) {
      let A = 0,
        P = cQe.Viewlets,
        M = Nt.SidebarTitle;
      t === "workbench.parts.panel" ? (A = 1, P = cQe.Panels, M = Nt.PanelTitle) : t === "workbench.parts.auxiliarybar" && (A = 2, P = cQe.Auxiliary, M = Nt.AuxiliaryBarTitle), super(c, u, d, h, p, f, g, _, Ui.as(P), n, b.getDefaultViewContainer(A)?.id || "", s, o, a, l, t, e), this.partId = t, this.activePaneContextKey = i, this.paneFocusContextKey = r, this.viewDescriptorService = b, this.contextKeyService = y, this.extensionService = S, this.menuService = k, this.analyticsService = w, this.experimentService = T, this.configurationService = I, this.onDidPaneCompositeClose = this.onDidCompositeClose.event, this.headerFooterCompositeBarDispoables = this._register(new Pt()), this.paneCompositeBar = this._register(new ei()), this.compositeBarPosition = void 0, this.pendingCompositeBarLayout = this._register(new ei()), this.blockOpening = !1, this.location = A, this.globalActions = this._register(this.instantiationService.createInstance(TUn, M, void 0, void 0)), this.registerListeners();
    }
    get snap() {
      return this.layoutService.isVisible(this.partId) || !!this.paneCompositeBar.value?.getVisiblePaneCompositeIds().length;
    }
    get onDidPaneCompositeOpen() {
      return sn.map(this.onDidCompositeOpen.event, t => t.composite);
    }
    registerListeners() {
      this._register(this.onDidPaneCompositeOpen(t => this.onDidOpen(t))), this._register(this.onDidPaneCompositeClose(this.onDidClose, this)), this._register(this.globalActions.onDidChange(() => this.updateGlobalToolbarActions())), this._register(this.registry.onDidDeregister(t => {
        const e = this.viewDescriptorService.getViewContainersByLocation(this.location).filter(n => this.viewDescriptorService.getViewContainerModel(n).activeViewDescriptors.length > 0);
        if (e.length && this.getActiveComposite()?.getId() === t.id) {
          const n = this.viewDescriptorService.getDefaultViewContainer(this.location)?.id,
            i = e.filter(r => r.id === n)[0] || e[0];
          this.doOpenPaneComposite(i.id);
        }
        this.removeComposite(t.id);
      })), this._register(this.extensionService.onDidRegisterExtensions(() => {
        this.layoutCompositeBar();
      }));
    }
    onDidOpen(t) {
      this.activePaneContextKey.set(t.getId());
    }
    onDidClose(t) {
      const e = t.getId();
      this.activePaneContextKey.get() === e && this.activePaneContextKey.reset();
    }
    showComposite(t) {
      super.showComposite(t), this.invalidateToolbarWidthCache(), this.layoutCompositeBar(), this.layoutEmptyMessage();
    }
    hideActiveComposite() {
      const t = super.hideActiveComposite();
      return this.invalidateToolbarWidthCache(), this.layoutCompositeBar(), this.layoutEmptyMessage(), t;
    }
    create(t) {
      this.element = t, this.element.classList.add("pane-composite-part"), super.create(t);
      const e = this.getContentArea();
      e && this.createEmptyPaneMessage(e), this.updateCompositeBar();
      const n = this._register(U3(t));
      this._register(n.onDidFocus(() => this.paneFocusContextKey.set(!0))), this._register(n.onDidBlur(() => this.paneFocusContextKey.set(!1)));
    }
    createEmptyPaneMessage(t) {
      this.emptyPaneMessageElement = wi(".empty-pane-message-area");
      const e = wi(".empty-pane-message");
      if (this.partId !== "workbench.parts.auxiliarybar") e.innerText = D(3876, null);else {
        this.emptyPaneMessageElement.style.display = "none", t.appendChild(this.emptyPaneMessageElement);
        return;
      }
      this.emptyPaneMessageElement.appendChild(e), t.appendChild(this.emptyPaneMessageElement);
      const n = i => {
        const r = !this.getActiveComposite() || !i,
          s = i && this.theme.getColor(xXt)?.toString() || "";
        this.titleContainer && r && (this.titleContainer.style.backgroundColor = s), this.headerFooterCompositeBarContainer && r && (this.headerFooterCompositeBarContainer.style.backgroundColor = s), this.emptyPaneMessageElement.style.backgroundColor = s;
      };
      this._register(EVe.INSTANCE.registerTarget(this.element, {
        onDragOver: i => {
          if (Md.stop(i.eventData, !0), this.paneCompositeBar.value) {
            const r = this.paneCompositeBar.value.dndHandler.onDragEnter(i.dragAndDropData, void 0, i.eventData);
            bXt(i.eventData.dataTransfer, "move", r);
          }
        },
        onDragEnter: i => {
          if (Md.stop(i.eventData, !0), this.paneCompositeBar.value) {
            const r = this.paneCompositeBar.value.dndHandler.onDragEnter(i.dragAndDropData, void 0, i.eventData);
            n(r);
          }
        },
        onDragLeave: i => {
          Md.stop(i.eventData, !0), n(!1);
        },
        onDragEnd: i => {
          Md.stop(i.eventData, !0), n(!1);
        },
        onDrop: i => {
          if (Md.stop(i.eventData, !0), n(!1), this.paneCompositeBar.value) this.paneCompositeBar.value.dndHandler.drop(i.dragAndDropData, void 0, i.eventData);else {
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
    createTitleArea(t) {
      const e = super.createTitleArea(t);
      this._register(si(e, Mr.CONTEXT_MENU, i => {
        this.onTitleAreaContextMenu(new rT(Qr(e), i));
      })), this._register(dM.addTarget(e)), this._register(si(e, m1.Contextmenu, i => {
        this.onTitleAreaContextMenu(new rT(Qr(e), i));
      }));
      const n = e.appendChild(wi(".global-actions"));
      return this.globalToolBar = this._register(this.instantiationService.createInstance(Soe, n, {
        actionViewItemProvider: (i, r) => this.actionViewItemProvider(i, r),
        orientation: hM.HORIZONTAL,
        getKeyBinding: i => this.keybindingService.lookupKeybinding(i.id),
        anchorAlignmentProvider: () => this.getTitleAreaDropDownAnchorAlignment(),
        toggleMenuTitle: D(3877, null),
        hoverDelegate: this.toolbarHoverDelegate,
        hiddenItemStrategy: -1
      })), this.updateGlobalToolbarActions(), e;
    }
    createTitleLabel(t) {
      this.titleContainer = t;
      const e = super.createTitleLabel(t);
      this.titleLabelElement.draggable = !0;
      const n = () => ({
        type: "composite",
        id: this.getActivePaneComposite().getId()
      });
      return this._register(EVe.INSTANCE.registerDraggable(this.titleLabelElement, n, {})), e;
    }
    updateCompositeBar(t = !1) {
      const e = this.compositeBarPosition !== void 0,
        n = this.shouldShowCompositeBar(),
        i = this.compositeBarPosition,
        r = n ? this.getCompositeBarPosition() : void 0;
      if (!t && i === r) return;
      if (e) {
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
        s.querySelectorAll(".composite-bar-container").forEach(a => a.remove()), s.classList.add("has-composite-bar"), this.paneCompositeBarContainer = eHe(s, wi(".composite-bar-container")), this.paneCompositeBar.value = this.createCompositeBar(), this.paneCompositeBar.value.create(this.paneCompositeBarContainer), r === 0 ? this.setHeaderArea(s) : r === 2 && this.setFooterArea(s);
      }
      this.compositeBarPosition = r, this.invalidateToolbarWidthCache(), t && this.layoutCompositeBar();
    }
    createHeaderArea() {
      const t = super.createHeaderArea();
      return this.createHeaderFooterCompositeBarArea(t);
    }
    createFooterArea() {
      const t = super.createFooterArea();
      return this.createHeaderFooterCompositeBarArea(t);
    }
    createHeaderFooterCompositeBarArea(t) {
      if (this.headerFooterCompositeBarContainer) throw new Error("Header or Footer composite bar already exists");
      return this.headerFooterCompositeBarContainer = t, this.headerFooterCompositeBarDispoables.add(si(t, Mr.CONTEXT_MENU, e => {
        this.onCompositeBarAreaContextMenu(new rT(Qr(t), e));
      })), this.headerFooterCompositeBarDispoables.add(dM.addTarget(t)), this.headerFooterCompositeBarDispoables.add(si(t, m1.Contextmenu, e => {
        this.onCompositeBarAreaContextMenu(new rT(Qr(t), e));
      })), t;
    }
    removeFooterHeaderArea(t) {
      this.headerFooterCompositeBarContainer = void 0, this.headerFooterCompositeBarDispoables.clear(), t ? this.removeHeaderArea() : this.removeFooterArea();
    }
    createCompositeBar() {
      return this.instantiationService.createInstance(fXs, this.getCompositeBarOptions(), this.partId, this);
    }
    onTitleAreaUpdate(t) {
      super.onTitleAreaUpdate(t), this.invalidateToolbarWidthCache(), this.pendingCompositeBarLayout.value || (this.pendingCompositeBarLayout.value = sT(Qr(this.element), () => {
        this.pendingCompositeBarLayout.clear(), this.layoutCompositeBar();
      }));
    }
    async openPaneComposite(t, e) {
      if (typeof t == "string" && this.getPaneComposite(t)) return this.doOpenPaneComposite(t, e);
      if (await this.extensionService.whenInstalledExtensionsRegistered(), typeof t == "string" && this.getPaneComposite(t)) return this.doOpenPaneComposite(t, e);
    }
    doOpenPaneComposite(t, e) {
      if (!this.blockOpening) {
        if (!this.layoutService.isVisible(this.partId)) try {
          this.blockOpening = !0, this.layoutService.setPartHidden(!1, this.partId);
        } finally {
          this.blockOpening = !1;
        }
        return this.openComposite(t, e);
      }
    }
    getPaneComposite(t) {
      return this.registry.getPaneComposite(t);
    }
    getPaneComposites() {
      return this.registry.getPaneComposites().sort((t, e) => typeof t.order != "number" ? 1 : typeof e.order != "number" ? -1 : t.order - e.order);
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
    layout(t, e, n, i) {
      this.layoutService.isVisible(this.partId) && (this.contentDimension = new ed(t, e), super.layout(this.contentDimension.width, this.contentDimension.height, n, i), this.layoutCompositeBar(), this.layoutEmptyMessage());
    }
    layoutCompositeBar() {
      if (this.contentDimension && this.dimension && this.paneCompositeBar.value) {
        const t = this.compositeBarPosition === 1 ? 16 : 8,
          e = this.partId === "workbench.parts.panel" ? 0 : 1;
        let n = this.contentDimension.width - t - e;
        const i = this.getToolbarWidth();
        n = Math.max(qsn.MIN_COMPOSITE_BAR_WIDTH, n - i), this.paneCompositeBar.value.layout(n, this.dimension.height);
      }
    }
    layoutEmptyMessage() {
      const t = !this.getActiveComposite();
      this.element.classList.toggle("empty", t), t && this.titleLabel?.updateTitle("", "");
    }
    updateGlobalToolbarActions() {
      const t = this.globalActions.getPrimaryActions(),
        e = this.globalActions.getSecondaryActions();
      this.globalToolBar?.setActions(phe(t), phe(e)), this.invalidateToolbarWidthCache();
    }
    invalidateToolbarWidthCache() {
      this.cachedToolbarWidth = void 0;
    }
    getToolbarWidth() {
      if (!this.toolBar || this.compositeBarPosition !== 1 || !this.getActivePaneComposite()) return 0;
      if (this.cachedToolbarWidth !== void 0) return this.cachedToolbarWidth;
      const e = this.toolBar.getItemsLength(),
        n = this.toolBar.getItemsWidth(),
        i = this.globalToolBar?.getItemsLength() ?? 0,
        r = this.globalToolBar?.getItemsWidth() ?? 0,
        s = n + e * 4,
        o = r + i * 4,
        a = o > 0 ? 40 : 0,
        l = s + o + 5 + a;
      return (e === 0 || n > 0) && (i === 0 || r > 0) && (this.cachedToolbarWidth = l), l;
    }
    onTitleAreaContextMenu(t) {
      if (this.shouldShowCompositeBar() && this.getCompositeBarPosition() === 1) return this.onCompositeBarContextMenu(t);
      {
        const e = this.getActivePaneComposite(),
          n = e ? e.getContextMenuActions() : [];
        n.length && this.contextMenuService.showContextMenu({
          getAnchor: () => t,
          getActions: () => n,
          getActionViewItem: (i, r) => this.actionViewItemProvider(i, r),
          actionRunner: e.getActionRunner(),
          skipTelemetry: !0
        });
      }
    }
    onCompositeBarAreaContextMenu(t) {
      return this.onCompositeBarContextMenu(t);
    }
    onCompositeBarContextMenu(t) {
      if (this.paneCompositeBar.value) {
        const e = [...this.paneCompositeBar.value.getContextMenuActions()];
        e.length && this.contextMenuService.showContextMenu({
          getAnchor: () => t,
          getActions: () => e,
          skipTelemetry: !0
        });
      }
    }
    getViewsSubmenuAction() {
      const t = this.getActivePaneComposite()?.getViewPaneContainer();
      if (t) {
        const e = new Pt(),
          n = e.add(this.contextKeyService.createScoped(this.element));
        n.createKey("viewContainer", t.viewContainer.id);
        const i = this.menuService.getMenuActions(WKs, n, {
            shouldForwardArgs: !0,
            renderShortTitle: !0
          }),
          r = znt(i, () => !0).primary;
        return e.dispose(), r.length > 1 && r.some(s => s.enabled) ? new yz("views", D(3878, null), r) : void 0;
      }
    }
  };
qsn.MIN_COMPOSITE_BAR_WIDTH = 50, qsn = Ae([F(9, $r), F(10, yi), F(11, Og), F(12, Td), F(13, Nl), F(14, iv), F(15, _n), F(16, Ul), F(17, KS), F(18, Dr), F(19, nd), F(20, Db), F(21, Zr), F(22, Pr), F(23, fi)], qsn);